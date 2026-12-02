import { createTestStripe, isPlan, plans, priceId, testDatabase } from "../_shared/test-billing.ts";

Deno.serve(async request => {
  const site = Deno.env.get("MANA_TEST_SITE_URL");
  if (!site) return new Response("Test site is not configured.", { status: 503 });

  const siteUrl = new URL(site);
  if (["lewisnorman19-png.github.io", "calm-forest-aed7.lewisnorman19.workers.dev"].includes(siteUrl.hostname) ||
      request.headers.get("origin") !== siteUrl.origin) {
    return new Response(null, { status: 403 });
  }

  const headers = {
    "Access-Control-Allow-Origin": siteUrl.origin,
    "Access-Control-Allow-Headers": "authorization, apikey, content-type, x-client-info",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Cache-Control": "no-store",
    "Vary": "Origin",
  };
  const json = (body: object, status = 200) => Response.json(body, { status, headers });
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
  if (request.method !== "POST") return json({ error: "Method not allowed." }, 405);

  try {
    const token = request.headers.get("authorization")?.match(/^Bearer (\S+)$/i)?.[1];
    if (!token) return json({ error: "Sign in to test checkout." }, 401);

    const db = testDatabase();
    const { data: { user }, error: authError } = await db.auth.getUser(token);
    if (authError || !user) return json({ error: "Sign in to test checkout." }, 401);

    const payload: { plan?: unknown; action?: unknown } | null = await request.json().catch(() => null);
    const plan = payload?.plan;
    if (!isPlan(plan)) return json({ error: "Unknown membership plan." }, 400);
    const action = payload?.action;
    if (action !== "checkout" && action !== "status") {
      return json({ error: "Unknown checkout action." }, 400);
    }

    const { data: active, error } = await db.from("mana_test_subscriptions")
      .select("plan")
      .eq("user_id", user.id)
      .in("status", ["active", "trialing"])
      .gt("current_period_end", new Date().toISOString());
    if (error) throw error;

    if (active.some(row => row.plan === plan)) return json({ active: true });
    if (action === "status") return json({ active: false });
    if (active.length) return json({ error: "Cancel the existing test membership before choosing another." }, 409);

    const stripe = createTestStripe();
    const id = priceId(plan);
    if (!id) return json({ error: "This test price is not configured yet." }, 503);

    const price = await stripe.prices.retrieve(id);
    if (price.livemode || !price.active || price.currency !== "aud" ||
        price.unit_amount !== plans[plan] || price.recurring?.interval !== "month" ||
        price.recurring.interval_count !== 1) {
      return json({ error: "The configured Stripe price does not match this test membership." }, 503);
    }

    const success = new URL(siteUrl);
    success.searchParams.set("payment", "test-success");
    success.searchParams.set("plan", plan);
    const cancel = new URL(siteUrl);
    cancel.searchParams.set("payment", "test-cancelled");
    const metadata = { supabase_user_id: user.id, mana_plan: plan };
    const checkout = await stripe.checkout.sessions.create({
      mode: "subscription",
      payment_method_types: ["card"],
      client_reference_id: user.id,
      customer_email: user.email,
      metadata,
      subscription_data: { metadata },
      line_items: [{ price: id, quantity: 1 }],
      success_url: success.href,
      cancel_url: cancel.href,
    }, { idempotencyKey: `mana-test-${user.id}-${plan}-${Math.floor(Date.now() / 1_800_000)}` });

    if (!checkout.url || checkout.livemode) throw new Error("Stripe test session unavailable.");
    return json({ url: checkout.url });
  } catch (error) {
    console.error("Test checkout failed", error instanceof Error ? error.name : "database error");
    return json({ error: "Test checkout is temporarily unavailable." }, 503);
  }
});
