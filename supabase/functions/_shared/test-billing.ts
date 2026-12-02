import Stripe from "npm:stripe@18.5.0";
import { createClient } from "npm:@supabase/supabase-js@2.57.4";

export const plans = {
  mana28: 1499,
  self: 3999,
  support: 7999,
  coaching: 16999,
} as const;

export type Plan = keyof typeof plans;

export function isPlan(value: unknown): value is Plan {
  return typeof value === "string" && Object.hasOwn(plans, value);
}

export function priceId(plan: Plan) {
  return Deno.env.get("STRIPE_TEST_PRICE_" + plan.toUpperCase());
}

export function createTestStripe() {
  const key = Deno.env.get("STRIPE_TEST_SECRET_KEY");
  if (!key?.startsWith("sk_test_")) throw new Error("Stripe test secret required.");
  return new Stripe(key);
}

export function testDatabase() {
  const url = Deno.env.get("SUPABASE_URL");
  const key = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !key) throw new Error("Test Supabase project is not configured.");
  const allowedHost = Deno.env.get("MANA_TEST_SUPABASE_HOST");
  if (new URL(url).hostname !== allowedHost || allowedHost === "gdlhmzwntiyoeqnyghro.supabase.co") {
    throw new Error("An isolated Supabase test project is required.");
  }
  return createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
}
