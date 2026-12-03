# Checkout and Delivery Notes

## Current truth
The frontend is intentionally using placeholder checkout links.
No live Stripe product, checkout session, thank-you validation, or protected file delivery is active yet.

## Intended funnel
1. Sales page CTA
2. Stripe checkout
3. Thank-you page
4. Download/delivery page
5. Help/contact fallback

## Recommended Stripe wiring
### CTA targets
- Primary CTA: Stripe checkout URL or hosted payment link
- Secondary CTA: contact/support path for higher-ticket or custom implementation interest

### Thank-you behavior
After successful Stripe payment, route buyers to `/thank-you` with:
- order confirmation language
- what happens next
- download or access instructions
- support contact path

### Download behavior
Use `/download` for one of these models:
- direct file delivery for simple digital product
- gated member-area link
- onboarding instructions + asset access links
- manual fulfillment instructions for premium service offers

## Data the backend should eventually support
- Stripe product/price ids
- payment confirmation state
- purchaser email
- delivered asset/version
- support escalation state

## Guardrails
- do not imply checkout is live until it is
- do not expose raw protected asset URLs publicly
- do not promise instant access unless fulfillment is actually verified
- keep support expectations explicit on thank-you/download pages

## Founder decisions still needed later
- checkout model: one-time / subscription / multi-offer
- public support mailbox
- final delivery method
- refund/cancellation terms
- whether contact page is support-only or also sales-qualified
