#!/usr/bin/env python3
"""
Appends 50 brand-new Grandmaster / Extreme levels (L101-L150) to js/levels.js
while preserving ALL existing L1-L100 layouts untouched!
Uses fast precomputed bitmask BFS so every level is unique & verified solvable.
"""
import json
import math
import os
import random
import re
import time
import sys

sys.path.insert(0, os.path.dirname(__file__))
import generate_v4_levels as gen

OUT_PATH = os.path.join(os.path.dirname(__file__), "..", "app", "src", "main", "assets", "www", "js", "levels.js")
ENV_ROT = ["mumbai_city", "delhi_city", "highway", "indian_village", "rainy_city", "coastal_night", "festival_city", "indian_city"]
TITLES = [
    "Grand Trunk", "Yamuna Jam", "Marine Loop", "Bandra Lock", "Deccan Pass",
    "Aravalli Turn", "Konkan Gate", "Ganges Bridge", "Howrah Rush", "Charminar Rd",
    "Silk Board", "Outer Ring", "Cyber Hub", "Toll Plaza", "Mandi Express",
    "Station Cross", "Depot Twist", "Market Finale", "Flyover Maze", "Metro Grid",
    "Monsoon Crest", "Cloud Avenue", "Neon Harbour", "Lantern Cross", "Diwali Gate"
]


def main():
    t0 = time.time()
    src = open(OUT_PATH, "r", encoding="utf-8").read()
    m = re.search(r"const LEVELS = (\[.*?\]);", src, re.S)
    if not m:
        raise RuntimeError("Could not parse LEVELS array")
    levels = json.loads(m.group(1))
    if len(levels) >= 150:
        print("Already has >=150 levels:", len(levels))
        return

    seen = {gen.sig(lv["vehicles"]) for lv in levels}
    rng = random.Random(2026122650)

    for idx in range(50):
        lid = 101 + idx
        env = ENV_ROT[idx % len(ENV_ROT)]
        title = TITLES[idx % len(TITLES)] + (" II" if idx >= 25 else "")
        rating = "Extreme" if lid >= 126 else "Master"
        min_o = 13 if lid >= 126 else 11
        best = None
        for _ in range(240):
            cand = gen.gen_board(rng, (10, 14), 0.36)
            s = gen.sig(cand)
            if s in seen:
                continue
            opt, states = gen.solve_bfs(cand, max_states=10000)
            if opt is not None and opt >= 10:
                if opt >= min_o:
                    best = (cand, opt, states, s)
                    break
                if best is None or opt > best[1]:
                    best = (cand, opt, states, s)
        if best is None:
            for _ in range(200):
                cand = gen.gen_board(rng, (9, 12), 0.30)
                s = gen.sig(cand)
                if s in seen:
                    continue
                opt, states = gen.solve_bfs(cand, max_states=12000)
                if opt is not None and opt >= 8:
                    best = (cand, opt, states, s)
                    break
        cand, opt, states, s = best
        seen.add(s)

        htype = gen.hero_for_level(lid, env)
        typed = []
        for i, v in enumerate(cand):
            nv = dict(v)
            if nv.get("isTarget"):
                nv["type"] = htype
                nv["color"] = "#f97316"
            elif nv["len"] == 3:
                nv["type"] = gen.VEH_3[(i + lid) % len(gen.VEH_3)]
                nv["color"] = gen.COLORS[(i + lid) % len(gen.COLORS)]
            else:
                nv["type"] = gen.VEH_2[(i * 3 + lid) % len(gen.VEH_2)]
                nv["color"] = gen.COLORS[(i * 2 + lid) % len(gen.COLORS)]
            typed.append(nv)

        has_signal = (lid % 3 == 0)
        lock_id = "V1" if (lid % 5 == 0 and any(v["id"] == "V1" for v in typed)) else None
        lv = {
            "id": lid,
            "name": title,
            "difficulty": rating,
            "environment": env,
            "weather": gen.weather_for_env(env, lid),
            "gridSize": 6,
            "exitRow": 2,
            "optimalMoves": opt,
            "branchFactor": round(min(24.0, states / max(1, opt * 8)), 1),
            "par3": opt,
            "par2": max(opt + 1, math.ceil(opt * 1.35)),
            "moveLimit": opt + 5,
            "rewardCoins": 60 + lid * 6,
            "hasSignal": bool(has_signal),
            "missionType": "emergency" if htype in ("ambulance", "police", "fire_engine") else "classic",
            "heroVehicle": htype,
            "vehicles": typed,
        }
        if lock_id:
            lv["lockedVehicleId"] = lock_id
            lv["unlockAfterMoves"] = 3
        levels.append(lv)
        if (idx + 1) % 10 == 0:
            print(f"  appended up to L{lid} ({time.time() - t0:.1f}s), last opt={opt}", flush=True)

    new_src = src[:m.start(1)] + json.dumps(levels, indent=2) + src[m.end(1):]
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        f.write(new_src)
    print(f"SUCCESS: Total {len(levels)} BFS-verified levels in levels.js ({time.time() - t0:.1f}s)")


if __name__ == "__main__":
    main()
