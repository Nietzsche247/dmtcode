<!-- graph-handoff:start -->
## Graph Handoff

Read `docs/agent/README.md`, `docs/agent/OTIS_PROMPT.md`, and `docs/agent/GRAPH_REPORT.md` before architecture recommendations or code edits. Use graph files as a navigation map, then verify source.
<!-- graph-handoff:end -->

## Essence & Experience Audit

For product-level audits (content gaps, connectivity, tool QA, member experience), read `docs/agent/ESSENCE_AUDIT.md`. It is seeded with measured findings and must be re-measured, not trusted blindly, on resume.

## Observation resource architecture

- Keep optional digital resource data separate from KITS and gate React and edge output on both publication values, so placeholders never appear publicly.
- Mount signup chrome once inside the router with route-derived locale context, so all locale mirrors share dismissal and submit behavior.
- Save observations through the shared glyph-only client function; the existing glyph mirror trigger creates the sole atomic linked submission, so form and offline saves cannot create duplicate pairing paths.
- Quick records retain immutable sealed content; dated post-seal detail JSON on the same glyph is atomically mirrored to its submission and append-only annotations, so later detail never replaces the original drawing or hash.
- Quick capture owns its device draft and normalized timed stroke arrays; existing canvas and sign-in primitives accept optional presentation props so the full forms keep their behavior.
- Observation Pack links use a separate download-only kit selector, so adding paper variants does not change capture protocol validation.

## Commerce data boundary

## OAS Wildland playbook

- Keep the OAS binder as a standalone static HTML page at its existing address, with hash-selected sheets and selected-sheet print styles, so uploaded revisions stay isolated from research routes and sales PDFs exclude internal planning pages.

Keep supplier part numbers and self-assembly costs in internal kit data and supplier tooling only; never expose them on customer-facing pages or machine surfaces.

## Static translation and symbol surfaces

- Static translated bodies must match the English source hash and retain its href identifiers, so stale or truncated translations cannot replace complete pages.
- Pages that inspect translation availability must pass it into LocalizedBody and use English canonicals on fallback, so hydration agrees with crawler output.
- Keep the Symbols editorial body, record labels and CollectionPage metadata mirrored with the Deno prerender, because edge functions cannot import React source.
- Keep shared Field Guide presentation in FieldGuideCard, while publication data stays separate from KITS, so optional resources do not alter commerce identifiers.
- Store historical symbol plates under symbol-plates, not symbols, so the Symbols landing route does not collide with a static directory.



## Analysis page
- /analysis renders frozen run figures from public/analysis/<run>.json and only the live counts both React and prerender query with identical predicates, so crawler and hydrated numbers agree.

## Structured data ownership
- Use the shared one-time prerender JSON-LD hook to suppress matching client nodes by exact ID or root type, so crawler scripts remain unique after React runs while SPA navigation retains metadata.

## Bibliography relation definitions
- Keep relation vocabulary and exact definitions in the pure shared function module imported by triage and the Netlify data export, so model classification and machine descriptions cannot drift.

## Earth2 graph
- Before any Earth2 work run `python3 earth2/scorecard.py due` and settle everything it lists; while a question is overdue, `earth2/cascade.py`, `earth2/validate_graph.py` and `earth2/deepdives/merge_nodes.py` refuse to run, and no flag skips that.
- Questions live in `earth2/scorecard/questions.json` and are changed only through the CLI (`earth2/scorecard.py`), never by hand, so every lock hash stays valid.
- Odds move only through `earth2/cascade.py` on dated, sourced events; a hand edit to `odds_now` breaks the odds stamp and fails the validator.
- One writer at a time: pull first, and run `python3 earth2/validate_graph.py public/future/earth2/graph.json` before every push.
- A main event is a node of type END EVENT or with model_layer "board" (one definition: `is_main_event` in `earth2/scorecard.py`). New main events enter only through `earth2/deepdives/merge_nodes.py` with `earth2/templates/arm_template.json`, so each one arrives with a settlement test, judgment tags, a base rate, a kill condition and a question.
- Log any big real event the graph had no node for with `python3 earth2/scorecard.py miss add`.
- Full rules: `earth2/README.md`.
- Level corrections that are not news (base-rate review, test audit, a contradiction) go through `earth2/cascade.py --calibration --updates FILE` (zero hops, logged as kind calibration, one move per node per 30 days); never use it for news.
- The validator prints a CONTRADICTIONS list (a NECESSARY source under its target; a part above its whole in `meta.contains`). It warns and does not fail: fix every line at the next read.
- A main event 30 or more points from its base rate needs a written reason (`base_rate_reasons` in import-seed) or a calibration move. Every settlement test counts only events from its own start date.
