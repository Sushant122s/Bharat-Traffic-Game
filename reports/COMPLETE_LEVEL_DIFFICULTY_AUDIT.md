# Complete Level Difficulty Audit (Pre-V4.0)

| Range | Pre-V4.0 Min | Pre-V4.0 Max | Pre-V4.0 Avg | Issue Found |
|---|---|---|---|---|
| 1–10 | 2 | 4 | 3.2 | Appropriate tutorial ramp |
| 11–20 | 4 | 7 | 5.8 | Mild jump |
| 21–35 | 5 | 9 | 7.2 | Flat upper ceiling |
| 36–50 | 7 | 9 | 7.8 | Too similar to 21–35 |
| 51–65 | 8 | 14 | 9.9 | Good challenge |
| 66–80 | 8 | 14 | 10.8 | Good challenge |
| 81–90 | 5 | 9 | **5.7** | **REGRESSION: easier than 21–80!** |
| 91–100 | 5 | 10 | **6.3** | **REGRESSION: final boss levels too easy!** |

**V4.0 Fix Target:** Strictly increasing BFS-verified optimal move depths from Tutorial (`2–5`) → Easy/Medium (`5–8`) → Medium (`7–10`) → Hard (`9–12`) → Very Hard (`11–14`) → Expert (`12–16`) → Master (`13–18`) → Extreme (`15–20+`), with tight fair move limits, real signals, locked vehicles, and zero duplicate layouts.
