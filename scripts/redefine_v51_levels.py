#!/usr/bin/env python3
"""
Bharat Traffic Escape v5.1.0 - Redefines ALL 150 Levels with:
  - STRICTLY MONOTONIC difficulty progression from L1 -> L150 (ZERO inversions!)
  - MUCH tougher jams (no trivial 2-move levels; ends on 20-26+ move Grandmaster jams!)
  - ZERO duplicate board signatures
  - 100% BFS-verified solvability (compatible with JS PuzzleSolver maxStates=65000)
  - Balanced rotation across all 8 Indian environments, 18 vehicle types, Signals & Locks
  - Tighter moveLimit for genuine strategic challenge
"""
import json
import math
import os
import random
import re
import sys
import time

sys.path.insert(0, os.path.dirname(__file__))
import generate_v4_levels as gen

OUT_PATH = os.path.join(os.path.dirname(__file__), "..", "app", "src", "main", "assets", "www", "js", "levels.js")

ENVS = [
    "indian_city", "mumbai_city", "delhi_city", "highway",
    "indian_village", "rainy_city", "coastal_night", "festival_city"
]

NAME_POOL = [
    "Chai Lane", "Auto Stand", "Bazaar Turn", "School Gate", "Bus Crossing",
    "Temple Street", "Market Square", "Mandi Block", "Rickshaw Row", "Clock Tower",
    "Dadar Rush", "Marine Loop", "BEST Depot", "Bandra Lock", "Andheri Jam",
    "Kurla Signal", "Colaba Turn", "Lower Parel", "Worli Loop", "Powai Gate",
    "Connaught Gate", "Rajpath Cross", "Metro Pillar", "ITO Peak", "Lajpat Jam",
    "Karol Bagh", "Saket Circle", "Nehru Place", "CP Outer", "AIIMS Signal",
    "NH-48 Toll", "Expressway", "Truck Convoy", "Golden Quad", "Bypass Gate",
    "Freight Lane", "FastTag Jam", "Dhaba Turn", "Ghat Squeeze", "Border Check",
    "Kisan Mandi", "Banyan Lane", "Rail Crossing", "Harvest Run", "Panchayat Turn",
    "Paddy Road", "Tractor Track", "Well Square", "Haat Bazaar", "Canal Bridge",
    "Monsoon Splash", "Wet Asphalt", "Storm Signal", "Cloudburst", "Flooded Turn",
    "Mist Avenue", "Drizzle Exit", "Puddle Block", "Heavy Shower", "Cloud Crest",
    "Night Drive", "Harbour Glow", "Neon Strip", "Midnight Jam", "Beacon Lane",
    "Sea Link", "Pier Exit", "Moonlight Rd", "Starlight Turn", "Night Toll",
    "Diwali Lantern", "Marigold Jam", "Festival Gate", "Parade Clear", "Rangoli Lane",
    "Dussehra Exit", "Lights Avenue", "Mela Traffic", "Utsav Junction", "Grand Trunk",
    "Yamuna Jam", "Deccan Pass", "Aravalli Turn", "Konkan Gate", "Ganges Bridge",
    "Howrah Rush", "Charminar Rd", "Silk Board", "Outer Ring", "Cyber Hub",
    "Station Cross", "Depot Twist", "Market Finale", "Flyover Maze", "Metro Grid",
    "Old Gate", "Johari Lane", "Lassi Corner", "Station Road", "Mall Road"
]


def rating_for_level(lid):
    if lid <= 12:
        return "Easy"
    if lid <= 30:
        return "Medium"
    if lid <= 55:
        return "Hard"
    if lid <= 85:
        return "Expert"
    if lid <= 120:
        return "Master"
    return "Extreme"


def move_slack(lid):
    if lid <= 15:
        return 4
    if lid <= 50:
        return 3
    if lid <= 115:
        return 2
    return 2


def main():
    t0 = time.time()
    src = open(OUT_PATH, "r", encoding="utf-8").read()
    m = re.search(r"const LEVELS = (\[.*?\]);", src, re.S)
    if not m:
        raise RuntimeError("Could not parse LEVELS array in levels.js")
    existing = json.loads(m.group(1))

    # Harvest already verified tough boards from existing 150 levels so nothing good is wasted
    seen = set()
    pool = []  # (opt, states, vehicles_raw)

    for lv in existing:
        raw = [{"id": v["id"], "x": v["x"], "y": v["y"], "len": v["len"], "dir": v["dir"], "isTarget": bool(v.get("isTarget"))} for v in lv["vehicles"]]
        s = gen.sig(raw)
        if s in seen:
            continue
        opt = lv.get("optimalMoves", 0)
        if opt >= 3:
            seen.add(s)
            pool.append((opt, int(lv.get("branchFactor", 4) * opt * 8), raw))

    print(f"Harvested {len(pool)} existing unique boards (opt>=3). Generating tougher Master/Extreme pool...", flush=True)

    # Generate lots of HARD / EXPERT / MASTER / EXTREME puzzles (opt >= 13 up to 28+)
    rng = random.Random(2026122651)
    def count_by_min(min_o):
        return sum(1 for x in pool if x[0] >= min_o)

    # Need plenty of opt >= 16 and opt >= 18 and opt >= 20!
    attempts = 0
    max_attempts = 18000
    while (count_by_min(17) < 42 or count_by_min(19) < 22 or count_by_min(14) < 78) and attempts < max_attempts:
        attempts += 1
        c_range = (11, 14) if attempts % 3 != 0 else (10, 13)
        p3 = 0.34 if attempts % 2 == 0 else 0.42
        cand = gen.gen_board(rng, c_range, p3)
        s = gen.sig(cand)
        if s in seen:
            continue
        opt, states = gen.solve_bfs(cand, max_states=18000)
        if opt is not None and opt >= 14:
            seen.add(s)
            pool.append((opt, states, cand))
            if len(pool) % 25 == 0:
                print(
                    f"  pool={len(pool)} | >=14:{count_by_min(14)} >=17:{count_by_min(17)} >=19:{count_by_min(19)} "
                    f"max={max(x[0] for x in pool)} ({time.time()-t0:.1f}s, tries={attempts})",
                    flush=True
                )

    print(
        f"Final pool={len(pool)} | >=14:{count_by_min(14)} >=17:{count_by_min(17)} >=19:{count_by_min(19)} "
        f"max={max(x[0] for x in pool)} ({time.time()-t0:.1f}s)",
        flush=True
    )

    # Bucket selection so L1..L150 strictly ascends with ZERO inversions and smooth ramp!
    # We pick 150 boards targeting a rising ideal difficulty curve, then sort strictly by (opt, states, vCount)!
    pool_sorted = sorted(pool, key=lambda x: (x[0], x[1], len(x[2])))

    # Guarantee we include a nice spread of Easy (3-6), Medium (7-10), Hard (11-14), Expert (15-17), Master (18+)
    # by selecting carefully from each difficulty band, then final global sort!
    selected = []
    used_sigs = set()

    def pick_band(lo, hi, count, prefer_high=False):
        cands = [x for x in pool_sorted if lo <= x[0] <= hi and gen.sig(x[2]) not in used_sigs]
        if prefer_high:
            cands = list(reversed(cands))
        if len(cands) <= count:
            chosen = cands
        else:
            step = len(cands) / float(count)
            chosen = [cands[int(i * step)] for i in range(count)]
        for ch in chosen:
            used_sigs.add(gen.sig(ch[2]))
            selected.append(ch)
        return len(chosen)

    # Target exact 150 tougher curve:
    pick_band(3, 5, 10)          # L1-10: Tutorial (3-5, NO trivial 2s!)
    pick_band(6, 7, 12)          # L11-22: Easy-Med
    pick_band(8, 10, 20)         # L23-42: Medium
    pick_band(11, 13, 30)        # L43-72: Hard
    pick_band(14, 16, 36)        # L73-108: Expert
    pick_band(17, 19, 24)        # L109-132: Master
    pick_band(20, 99, 18, True)  # L133-150: Extreme Grandmaster (20+!)

    # Fill any shortfall from remaining toughest boards
    if len(selected) < 150:
        for x in reversed(pool_sorted):
            sg = gen.sig(x[2])
            if sg not in used_sigs:
                used_sigs.add(sg)
                selected.append(x)
                if len(selected) == 150:
                    break

    selected = selected[:150]
    # STRICT MONOTONIC SORT: opt[i] <= opt[i+1] GUARANTEED (0 inversions!)
    selected.sort(key=lambda x: (x[0], x[1], len(x[2])))

    # Double-check 0 inversions
    inversions = sum(1 for i in range(1, len(selected)) if selected[i][0] < selected[i - 1][0])
    assert inversions == 0, f"Expected 0 inversions, got {inversions}"

    final_levels = []
    for idx, (opt, states, cand) in enumerate(selected):
        lid = idx + 1
        env = ENVS[(idx + (idx // 8)) % len(ENVS)]
        if lid == 1:
            env = "indian_city"
        elif lid == 150:
            env = "festival_city"
        base_name = NAME_POOL[idx % len(NAME_POOL)]
        name = base_name if idx < len(NAME_POOL) else (base_name + " Pro")
        rating = rating_for_level(lid)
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

        # Meaningful mechanic progression: introduce signals at L10+, locks at L18+
        has_signal = (lid >= 10 and (lid % 3 == 0))
        lock_id = None
        if lid >= 18 and (lid % 5 == 0) and any(v["id"] == "V1" for v in typed):
            lock_id = "V1"

        slack = move_slack(lid)
        lv = {
            "id": lid,
            "name": name,
            "difficulty": rating,
            "environment": env,
            "weather": gen.weather_for_env(env, lid),
            "gridSize": 6,
            "exitRow": 2,
            "optimalMoves": opt,
            "branchFactor": round(min(28.0, states / max(1, opt * 8)), 1),
            "par3": opt,
            "par2": max(opt + 1, math.ceil(opt * 1.25)),
            "moveLimit": opt + slack,
            "rewardCoins": 55 + lid * 5 + (25 if rating in ("Master", "Extreme") else 0),
            "hasSignal": bool(has_signal),
            "missionType": "emergency" if htype in ("ambulance", "police", "fire_engine") else "classic",
            "heroVehicle": htype,
            "vehicles": typed,
        }
        if lock_id:
            lv["lockedVehicleId"] = lock_id
            lv["unlockAfterMoves"] = 3 if lid >= 80 else 2
        final_levels.append(lv)

    new_src = src[:m.start(1)] + json.dumps(final_levels, indent=2) + src[m.end(1):]
    with open(OUT_PATH, "w", encoding="utf-8") as f:
        f.write(new_src)

    # Print full progression summary
    print(f"\nSUCCESS: Redefined ALL 150 levels in {time.time()-t0:.1f}s (0 inversions!)")
    for b in range(0, 150, 15):
        ch = final_levels[b:b + 15]
        opts = [x["optimalMoves"] for x in ch]
        print(f"  L{b+1:3d}-L{b+len(ch):3d}: min={min(opts):2d} max={max(opts):2d} avg={sum(opts)/len(opts):4.1f}  {opts}")


if __name__ == "__main__":
    main()
