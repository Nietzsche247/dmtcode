# Roadmap

## OAS Wildland playbook

- [x] Replace the existing OAS page with the uploaded eight-page binder and retain branding and address rules
- [x] Add selected sales printing with small margins and section-aware page breaks
- [x] Verify all eight menu pages, desktop/mobile, five-page Letter sales PDF with 7mm margins and preview compilation
- [ ] Production update: waits for Netlify deployment from main

## Duties-paid shipping copy

- [x] Update Prepare EN/ES/DE, Shipping and FAQ packaging copies with matching prerender text
- [x] Verify six local crawler pages, four visible pages, automatic build, legal/kit/route drift and all 593 live machine parity checks
- [ ] Production copy requires Netlify deployment from main
- [ ] FAQ Spanish/German packaging translations require a pipeline refresh after deployment; existing source-hash checks provide English fallback

## Free Observation Pack PDFs

- [x] Preserve the six PDFs from commit 8276300 and add localized Record and Documents links
- [x] Mirror Documents crawler output and list the PDFs in llms.txt and sitemap
- [x] Verify 21 tests, route drift, UI/doc mirrors, desktop/mobile links, local EN/ES/DE prerender and automatic build
- [ ] Separate typecheck not run under the preview build workflow
- [ ] Deploy new links: main build succeeded on 8276300, but GitHub main still lacks the new link commits; generic PDF returns 200

## Sitewide structured-data deduplication

- [x] Remove duplicate body scripts while preserving prerender head nodes
- [x] Share one-time prerender detection across overlapping React metadata
- [x] Verify 36 raw and hydrated routes, three tests, typecheck, build, 593 machine checks and 56 hydration checks
- [ ] Production deduplication: waits for Netlify deployment from main

## Machine parity and future bibliography classification

- [x] Accept self-closing canonical links without changing site output
- [x] Share exact relation definitions and add approval-only, non-overwriting classification with high-risk review
- [x] Eight rule tests, Deno typecheck and automatic build passed; triage deployed without invocation; production parity all passed, including 280 of 280 classified and both locale canonicals

## Crawlable record links and main deployment

- [x] Make both hero record actions anchors and add the crawler homepage link
- [x] Add record to the sitemap with EN, ES and DE mirrors
- [x] Verify desktop/mobile anchors, crawler homepage, sitemap mirrors, route checks and automatic compilation
- [x] Identify DOI prebuild failure and register the fixed pre-registration DOI
- [ ] Production: Netlify retry failed because GitHub main still points to b69c36f; waits for repository synchronization before another main build

## Quick capture /record

- [x] Add stroke storage, kit protocols, private voice notes and owner-only post-seal details
- [x] Build localized draft, account-return sealing and optional detail/voice blocks
- [x] Wire new route and primary entry points without changing existing forms
- [x] Verify mobile, authenticated round trip, atomic pairing and remove test records
- [ ] Production route: waits for Netlify deployment from main

## Additive observation submission update

- [x] Extend the single glyph mirror, add observation fields and backfill linked exposure
- [x] Shared glyph-only save path, storage uploads and offline replay
- [x] Both forms: exposure, sober/null reports, stimulus photos and recording delay
- [x] Drawing-before-taxonomy ordering, catalogue flag and EN/ES/DE copy
- [x] Rule tests, authenticated route submission checks and deployment handoff
- [ ] Public stimulus bucket: blocked by workspace public-bucket policy; uploads work privately
- [ ] Production forms: waits for Netlify deployment from main

- [x] Migration: laser_protocol columns + CHECKs on retreats
- [x] Insert nine retreat centers (23 rows total, all 'No')
- [x] /retreats/laser-protocol page, routed before /retreats/:id
- [x] Prerender handler before UUID branch, spa-guard allowance, sitemap entry
- [x] Verified counts, CHECK rejection, UUID detail pages, build

## Coordinated observation resources update

- [x] 1. Protocol routing, sitemap and CI coverage
- [x] 2. Waitlist metadata, shared signup variants, footer, bar and admin
- [x] 3. Discovery release tracking and canonical attribution
- [x] 4. Build-your-own page, locale routing and resource links
- [x] 5. Quiet homepage kit link
- [x] 6. Gated Field Guide card and structured data
- [x] 7. Triad vendor wavelength note
- [x] 8. Prepare canonical attribution
- [x] 9. Drift checks, lint, automatic build, browser verification and deployment handoff
- [ ] Production verification: waits for Netlify deployment from main
- [x] Resource publication: Field Guide and build-your-own body supplied
- [ ] ES and DE bodies: waits for deployed English pages and the translation pipeline

## Symbols and locale coherence

- [x] A. Symbols landing page, plate relocation, route and crawler wiring
- [x] B. Homepage experiment answer and Decode destination
- [x] C. Translation currency, completeness and hydrated canonical fallback
- [x] D. Drift, rule tests, lint, automatic build and browser verification (existing lint failures remain)
- [ ] Post-deploy: Netlify main deployment, translation refresh and production parity suite
