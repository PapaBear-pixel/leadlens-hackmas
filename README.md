# LeadLens — Website-to-Lead Audit for Agencies

New product built 20 Dec 2026 for **Hackmas** ($20k, 20 Dec 2026–20 Jan 2027). Paste a prospect URL → conversion audit score, gaps, brand context, and a ready-to-send outreach opener.

## Context.dev use (meaningful)
- `POST /v1/web/scrape` — homepage to Markdown (+ JSON-schema extraction of company/offer/CTA/proof/contact when keyed, 5 credits)
- `POST /v1/brand` — brand profile/styleguide by domain (10 credits, keyed)
- Roadmap: `GET /v1/web/urls` map, `/v1/monitors` change alerts for Agency tier
- Docs: https://docs.context.dev · Base: https://api.context.dev/v1 · Keyless scrape/search exist but rate-limited (observed 429 in testing)

## Run
```bash
npm test
CONTEXT_DEV_API_KEY=... npm start   # key from context.dev dashboard, server-side only, never commit
# no key: keyless scrape attempt + demo fallback in UI
```

## Pricing (planned, not yet charging)
Starter $19/mo · Agency $49/mo · Scale $99/mo

## Honest status / blockers
- **No sales yet, no fake revenue.** Checkout not connected.
- Payment: need Stripe/Polar/Dodo account (Peter KYC/payout) → then TrustMRR connection for Hackmas profit verification.
- Live audits need `CONTEXT_DEV_API_KEY` set on a server host (GitHub Pages is static demo only).
- Hackmas entry: @web3_emeka entered, product URL to add once deployed.
