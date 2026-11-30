"""One-time fix to the front end of O1's date curve (odds_by), Nov 29, 2026.

Why: the curve read 23.9 by Jan 19 and 34.8 by Feb 19, 2027, while listed options (BNO Jan 15 call
spreads on the rolling ICE Brent front month, Nov 27 closing quotes, curve read Nov 30 02:33 UTC)
imply a touch of $100 of about 46 by Jan 19 (band 41 to 51), 49 by Jan 28 and 53 by Feb 19. The
May reading (62) already agreed. Option-implied touch odds are risk-neutral, so about 4 points are
taken off: 42 by Jan 19 and 49 by Feb 19. odds_now and every later curve point are untouched, so
the odds stamp does not change. Structure only; run once.

Usage: python3 earth2/views/2026-11-29/o1_curve_front_end.py public/future/earth2/graph.json
"""
import json
import sys

NEW = {"2027-01-19": 42.0, "2027-02-19": 49.0}
path = sys.argv[1]
g = json.load(open(path, encoding="utf-8"))
n = next(x for x in g["nodes"] if x["id"] == "O1")
old = dict(n["odds_by"])
for day, value in NEW.items():
    if day not in n["odds_by"]:
        sys.exit(f"O1 has no curve point at {day}; nothing changed")
    n["odds_by"][day] = value
points = [n["odds_by"][d] for d in sorted(n["odds_by"])]
if points != sorted(points):
    sys.exit("the curve would fall over time; nothing changed")
n.setdefault("odds_by_history", []).append({
    "date": "2026-11-29", "old": old,
    "reason": "Front end raised to match option-implied touch odds less a risk-neutral allowance "
              "(Jan 19: 23.9 to 42; Feb 19: 34.8 to 49). Later points and odds_now unchanged.",
    "source": "BNO Jan 15, 2027 call spreads (Nov 27 close, OPRA via TradingView) on the ICE Brent curve; "
              "WTI Feb options as a cross-check"})
json.dump(g, open(path, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("O1 odds_by", old, "->", n["odds_by"])
