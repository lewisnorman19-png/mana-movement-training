# Mana Stripe test checkout

Use a dedicated preview origin and a separate Supabase test project with test users and the app's existing authentication schema. The test endpoints reject the current production Supabase project, and checkout rejects the production frontend hosts. The existing production checkout function and subscription table remain separate.

Create four active, monthly AUD recurring Prices in the same Stripe sandbox.

| Plan | Amount | Edge Function secret name |
| --- | ---: | --- |
| Mana 28 | $14.99 | `STRIPE_TEST_PRICE_MANA28` |
| Strength Self-Guided | $39.99 | `STRIPE_TEST_PRICE_SELF` |
| Strength Coach Support | $79.99 | `STRIPE_TEST_PRICE_SUPPORT` |
| Strength Personal Coaching | $169.99 | `STRIPE_TEST_PRICE_COACHING` |

Apply the migration to the test project and deploy `mana-test-checkout` and `mana-test-stripe-webhook` from this directory's parent. Set `STRIPE_TEST_SECRET_KEY`, `MANA_TEST_SUPABASE_HOST` (the hostname only), and `MANA_TEST_SITE_URL` (the full preview URL) through Supabase secrets. Set the price IDs listed above as secrets too.

In the Stripe sandbox, register the `mana-test-stripe-webhook` endpoint for `customer.subscription.created`, `customer.subscription.updated`, and `customer.subscription.deleted`. Store its signing secret as `STRIPE_TEST_WEBHOOK_SECRET`.

On the preview only, point `MANA_CONFIG` to the test Supabase URL and publishable key and set `billingTest: true`. Sign in as a test user and open a paid program card. Verify a completed checkout grants the selected plan after Stripe confirmation, a cancelled checkout grants nothing, and cancelling the Stripe subscription updates the stored status and revokes the test checkout screen's access to that plan. The return URL is informational. Access on the checkout screen is based on the verified subscription record.

This is a sandbox checkout and confirmation flow. Production access enforcement across all app entry points, subscription management, and Coach Hub billing are separate integration steps.
