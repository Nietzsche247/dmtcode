# Base rate rebuild and Monday items, worker session of Sun Nov 29, 2026 (evening, Phoenix)

Structure only. No odds moved. Applied with `scorecard.py import-seed earth2/views/2026-11-29/seed_base_rates_rebuild.json`. Odds stamp unchanged (49e784e5). Three research helpers built the numbers; the 29-5 count was also run in the main session (`base_rate_29-5_count.py`) and matched.

## What changed

| Node | Odds now | Base rate, old to new | Gap | Handling |
|---|---|---|---|---|
| B2 | 68 | 82 to 69 | 1 | None needed |
| D2 | 55 (Kalshi 57) | 63 to 9 | 46 | Written reason: a liquid like-for-like market |
| 28-3 | 46 | 55 to 8 | 38 | Written reason; review the level when the lock ends (Dec 29) |
| 29-1 | 69 | 50 to 15 | 54 | Written reason; review the level when the lock ends (Dec 29) |
| 29-5 | 33 | 4 to 2 | 31 | Written reason; waits on the owner's ruling on the bar and the Dec 27 unlock |
| M55 | 35 | 57 to 4 | 31 | NO reason written, on purpose: none exists on the tested measure. The validator lists it until the Dec 29 unlock |

M55's settlement test was also repaired (source only): NCHS archived the quarterly provisional mortality dashboard on Nov 18, 2026 and moved provisional rates to ViSER. Threshold, dates and measure are unchanged; the old text is in `settlement_test_history`.

## How each number was built

- B2 (69). Fund-quarters at BCRED, OCIC and OTIC from inception to Q3 2026, from EDGAR (`base_rate_B2_fund_quarters.csv`). A leg was met in 6 of 63 fund-quarters, all of them leg (a), a quarterly NAV drop of 2% or more. Legs (b) and (c) have never been met: every offer has been 5% or more, and the lowest share of tendered stock bought is 12.8% (OTIC, Q3 2026) against the 10% line. Two-quarter spans with a hit: 5 of 22 unconditional (25). Entered already prorated: 1 of 1 for the three funds; with BREIT and SREIT in 2023 to 2024 as the wider class, 8 of 11, shown as 69. SREIT supplies 5 of the 8 hits. Once a fund was already prorating it has not itself met a leg again (0 of 5 fund-quarters).
- D2 (9). All 262 scheduled FOMC meetings since Feb 1994, from the Fed's tables (`base_rate_D2_cases.json`). The Fed held straight after a hike 20 times. It hiked at the next meeting in 12, and at both of the next two in 1 (held Dec 21, 1999; hiked Feb 2 and Mar 21, 2000). The 2026 path, read from each statement: holds through Jul 29, a 25 bp hike on Sep 16 to 3.75 to 4.00%, a hold on Oct 28 (10 to 2, Cook and Hammack for a hike). 8 of the 20 cases are 2017 to 2018, when hikes came only at press-conference meetings.
- 28-3 (8). Jan 2010 to Nov 2026: no event met either leg as written. 0 of 11 non-overlapping 18-month windows, shown as 8. One borderline case is left out: ICBC Financial Services, Nov 8 to 9, 2023 (a G-SIB's US broker-dealer lost Treasury clearing for days; ICBC said the bank itself was unaffected). Counting it gives 15. Largest bank theft on record: Bangladesh Bank, $81M.
- 29-1 (15). Jan 2010 to Nov 2026: one qualifying official confirmation, the May 10, 2022 attribution of the Viasat KA-SAT attack. 1 of 11 windows, shown as 15. No government has described an attack with a physical effect or a nationwide outage as run mainly by AI agents. Counting on-record remarks that military satellites are being jammed (Apr 2018, Nov 2021, Sep and Oct 2025) would give 38.
- 29-5 (2). FRED USINFO, USFIRE, USPBS and PAYEMS, Jan 1940 to Oct 2026, revised data. The test was met in 0 of 1,042 months, 0 of 1,025 rolling 18-month windows and 0 of 57 non-overlapping ones, at 750,000 and also at 400,000 and 500,000. Largest fall with the rest of payrolls rising: 360,000 (1.0%) in April 2024. The three sectors fell 2% or more in 53 months, every one with the rest of payrolls falling. As first printed (ALFRED vintages, 2003 on) the largest was 203,000 in the April 2026 report. A 400,000 bar read as a share (1.16%) gives 3: `seed_base_rate_29-5_bar400_NOT_APPLIED.json`.
- M55 (4). Age-adjusted suicide rate: record 14.2 (2018 and 2022), 13.7 in 2024, provisional 13.6 for 2025 and 13.2 for the 12 months ending Jul 2026 (ViSER, Nov 18, 2026). A figure above 14.2 needs a rise of 1.1 within a year; the largest one-year rise in the annual record is 0.6 (2021) and the largest 12-month rise in the monthly series is 0.8. 0 of 25, shown as 4.

## Open points for the owner

- 28-3: say whether a G-SIB subsidiary's clearing outage counts. That one call moves the base rate from 8 to 15.
- 29-1: say whether on-record jamming remarks count as official confirmation. If they do, the base rate is nearer 38 and the test needs tightening.
- M55: the label is a broad mental health crisis, the test is one statistic that is falling. Either re-test it on a measure that fits the label or cut the odds to about 5 at the Dec 29 unlock.
- 28-3 and 29-1 sit 38 and 54 points above their base rates. Suggested levels at the Dec 29 unlock: 28-3 about 25, 29-1 about 45.
- W3's base rate uses revised data; as printed, only the April 2026 report met its 200,000 test with total payrolls up.

## Monday items, checked Mon Nov 30, 2026, about 03:50 UTC (none had happened yet)

- Japan's intervention total: due 19:00 Tokyo on Nov 30, covering Oct 29 to Nov 26. It cannot settle J1 (J1 counts operations from Nov 28; the first release that can is Dec 30). 2026 totals so far: 11,734.9bn yen (Apr 28 to May 27) and 15,399.3bn yen (Jul 30 to Aug 26), zero in every other period. Last confirmed operation: Aug 3, 2026.
- Brent roll: January 2027 expires Nov 30. Friday Nov 27 settles: January $95.44, February $90.84, so the front month drops about $4.60. The first settle inside O1's window is the Nov 30 one, January's last. No move: the roll was known when O1 and O2 were set. The helper's optional cuts (O1 62 to 59, O2 34 to 32) were not applied: `helper_monday_proposed_updates_NOT_APPLIED.json`.
- Congress: no stopgap text, no AI or NDAA text, no referral on Nvidia, nothing on the debt limit or export curbs. Shutdown market: Kalshi 26, Polymarket 25.5; D5 is 21. No dated event, no move.

## Rulings applied the same evening (the owner's rulings file of Nov 29, 2026; structure only, no odds moved)

- C, 29-5: the bar is lowered from 750,000 to 400,000 in the test (`seed_rulings_C_D_F.json`). The base rate is recounted at 400,000 and stays 2 (never met in levels; once, Aug 1983, read as a share). The odds stay 33 until the calibration lock ends: SET 29-5 TO 22 ON OR AFTER DEC 27, 2026 with `cascade.py --calibration`.
- D, R5: the counting rule is written into the test (a final tariff in legal effect counts when its annex names the metal lines, even inside an all-goods action; a proposal never counts). R5 stays 60.
- E, strengths above their ceiling: 20 before, 5 after (`link_caps_ruling_E.json`, applied with the new `keep_estimate` row key in `link_strengths.py apply`). The 12 estimates were capped so that firing the source takes the target to 90 and they stay estimates. The 8 sourced ones were reviewed by hand: FC2 to 28-1 and FC9 to 29-3 were re-derived from their trigger-tree lift of 25 points at today's source odds (0.7812 to 0.4166, 0.8333 to 0.3571); RM4 to 29-1 was capped (0.7 to 0.2916) because 29-1's test no longer counts espionage breaches, which is what RM4 describes; five are kept as they are because the source firing settles the target by definition (F2 and F4 to 27-4, B1 to 28-2, FD03 and FD04 to WF8), so the validator still lists those five.
- F, 28-4: the bar moves from 7.0% to 6.5%. Checked against the New York Fed file first: 6.5% or higher in 40 of 441 months since 1990, all in 2009 to 2011 and April 2020 to March 2021; from a start like today's it was reached within 9 to 21 months in 4 of 75 cases, the same count as at 7.0%. So 6.5% is still a deep-downturn level and the base rate stays 6. A 6.0% bar would read 13 of 75 (17). The odds (25) were calibrated on Nov 29 and are locked until Dec 29.
- A and B (HYG and APLD) are orders the owner places by hand; nothing in the graph. The ticket guard timing check on the HYG legs, run from a private file outside the repo, came back OK on all three readings (March leg on B1, March leg on B2, June leg on B2).
- JB1 is still open and was not touched.

Not verified: ICE's own settlement file; the WFE top-10 list (no qualifying halt was found at any large exchange); every SREIT month (sampled); the DIA report of Oct 26, 2026; the cause of the Aug 1983 payroll dip.
