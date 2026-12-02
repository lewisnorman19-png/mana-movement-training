import { createTestStripe, isPlan, priceId, testDatabase } from "../_shared/test-billing.ts";

const subscriptionEvents = new Set([
  "customer.subscription.created",
  "customer.subscription.updated",
  "customer.subscription.deleted",
]);

Deno.serve(async request => {
  if (request.method !== "POST") return new Response(null, { status: 405 });

  const signature = request.headers.get("stripe-signature");
  const signingSecret = Deno.env.get("STRIPE_TEST_WEBHOOK_SECRET");
  if (!signature || !signingSecret) return new Response(null, { status: 400 });

  try {
    const stripe = createTestStripe();
    const raw = await request.text();
    let event;
    try {
      event = await stripe.webhooks.constructEventAsync(raw, signature, signingSecret);
    } catch {
      return new Response("Invalid signature.", { status: 400 });
    }

    if (event.livemode) return new Response("Test events only.", { status: 400 });
    if (!subscriptionEvents.has(event.type)) return new Response(null, { status: 204 });

    const object = event.data.object;
    const id = "id" in object ? object.id : null;
    if (typeof id !== "string" || !id.startsWith("sub_")) {
      return new Response(null, { status: 400 });
    }

    // Fetch current state so Stripe retries and out-of-order deliveries converge.
    const db = testDatabase();
    const observedAt = new Date().toISOString();
    const subscription = await stripe.subscriptions.retrieve(id);
    const { supabase_user_id: userId, mana_plan: plan } = subscription.metadata;
    const item = subscription.items.data[0];
    if (subscription.livemode || !userId || !isPlan(plan) ||
        subscription.items.data.length !== 1 || !item || item.price.id !== priceId(plan)) {
      return new Response(null, { status: 204 });
    }

    const { error } = await db.rpc("record_mana_test_subscription", {
      subscription_id: subscription.id,
      account_id: userId,
      membership_plan: plan,
      membership_status: subscription.status,
      period_end: new Date(item.current_period_end * 1000).toISOString(),
      snapshot_time: observedAt,
    });
    if (error) throw error;
    return new Response(null, { status: 204 });
  } catch (error) {
    console.error("Test webhook failed", error instanceof Error ? error.name : "database error");
    return new Response(null, { status: 503 });
  }
});
