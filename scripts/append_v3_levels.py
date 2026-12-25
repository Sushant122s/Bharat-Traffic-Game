#!/usr/bin/env python3
"""
Appends 20 verified v3.0 Showcase Levels (Levels 81-100) to js/levels.js
WITHOUT modifying or breaking existing Levels 1-80!
Covers new Indian environments (mumbai_city, delhi_city, indian_village,
rainy_city, festival_city), special hero vehicles (ambulance, police,
fire_engine, school_bus, ev_car, tractor), traffic signals, construction
barriers, and locked-vehicle puzzles.
"""
from collections import deque
import json
import math
import os
import random
import re

GRID = 6
EXIT_ROW = 2
LEVELS_JS = os.path.join(os.path.dirname(__file__), "..", "app", "src", "main", "assets", "www", "js", "levels.js")


def solve_bfs(vehicles, max_states=18000):
    n = len(vehicles)
    dirs = [v["dir"] == "H" for v in vehicles]
    lens = [v["len"] for v in vehicles]
    ti = next(i for i, v in enumerate(vehicles) if v.get("isTarget"))
    gx = GRID - lens[ti]
    fixed = [v["y"] if dirs[i] else v["x"] for i, v in enumerate(vehicles)]
    start = tuple(v["x"] if dirs[i] else v["y"] for i, v in enumerate(vehicles))

    def mask_of(state):
        m = 0
        for i in range(n):
            p, f, L = state[i], fixed[i], lens[i]
            if dirs[i]:
                for k in range(L):
                    m |= 1 << (f * GRID + p + k)
            else:
                for k in range(L):
                    m |= 1 << ((p + k) * GRID + f)
        return m

    if start[ti] == gx:
        return 0
    vis = {start}
    q = deque([(start, 0)])
    st = 0
    while q:
        state, d = q.popleft()
        st += 1
        if st > max_states:
            return None
        mask = mask_of(state)
        tp, tf, tl = state[ti], fixed[ti], lens[ti]
        if all(not (mask & (1 << (tf * GRID + x))) for x in range(tp + tl, GRID)):
            return d + 1
        for i in range(n):
            p, f, L = state[i], fixed[i], lens[i]
            if dirs[i]:
                np = p - 1
                while np >= 0 and not (mask & (1 << (f * GRID + np))):
                    ns = state[:i] + (np,) + state[i + 1 :]
                    if ns not in vis:
                        vis.add(ns); q.append((ns, d + 1))
                    np -= 1
                np = p + 1
                while np + L <= GRID and not (mask & (1 << (f * GRID + np + L - 1))):
                    ns = state[:i] + (np,) + state[i + 1 :]
                    if ns not in vis:
                        vis.add(ns); q.append((ns, d + 1))
                    np += 1
            else:
                np = p - 1
                while np >= 0 and not (mask & (1 << (np * GRID + f))):
                    ns = state[:i] + (np,) + state[i + 1 :]
                    if ns not in vis:
                        vis.add(ns); q.append((ns, d + 1))
                    np -= 1
                np = p + 1
                while np + L <= GRID and not (mask & (1 << ((np + L - 1) * GRID + f))):
                    ns = state[:i] + (np,) + state[i + 1 :]
                    if ns not in vis:
                        vis.add(ns); q.append((ns, d + 1))
                    np += 1
    return None


def gen_board(rng, count_range):
    occ = [[False] * GRID for _ in range(GRID)]
    vs = []
    hx = rng.randint(0, 2)
    occ[EXIT_ROW][hx] = occ[EXIT_ROW][hx + 1] = True
    vs.append({"id": "HERO", "x": hx, "y": EXIT_ROW, "len": 2, "dir": "H", "isTarget": True})
    bx = rng.randint(hx + 2, GRID - 1)
    bl = 3 if rng.random() < 0.35 else 2
    by = rng.choice([y for y in range(GRID - bl + 1) if y <= EXIT_ROW <= y + bl - 1])
    for k in range(bl):
        occ[by + k][bx] = True
    vs.append({"id": "V1", "x": bx, "y": by, "len": bl, "dir": "V", "isTarget": False})
    goal = rng.randint(*count_range)
    att = 0
    while len(vs) < goal and att < 140:
        att += 1
        d = rng.choice(["H", "V"])
        L = 3 if rng.random() < 0.25 else 2
        if d == "H":
            x, y = rng.randint(0, GRID - L), rng.randint(0, GRID - 1)
            if y == EXIT_ROW or any(occ[y][x + k] for k in range(L)):
                continue
            for k in range(L): occ[y][x + k] = True
        else:
            x, y = rng.randint(0, GRID - 1), rng.randint(0, GRID - L)
            if any(occ[y + k][x] for k in range(L)):
                continue
            for k in range(L): occ[y + k][x] = True
        vs.append({"id": f"V{len(vs)}", "x": x, "y": y, "len": L, "dir": d, "isTarget": False})
    return vs


def sig(vs):
    return tuple(sorted((v["x"], v["y"], v["len"], v["dir"], bool(v.get("isTarget"))) for v in vs))


SHOWCASE_SPECS = [
    (81, "Mumbai Dadar Rush", "mumbai_city", "ambulance", "Expert", True, None, "emergency"),
    (82, "Marine Flyover Clear", "mumbai_city", "police", "Expert", False, "V1", "police"),
    (83, "BEST Bus Depot Turn", "mumbai_city", "school_bus", "Expert", True, None, "school"),
    (84, "Bandra Worli Breeze", "mumbai_city", "ev_car", "Expert", False, None, "classic"),
    (85, "Connaught Signal Gate", "delhi_city", "fire_engine", "Expert", True, None, "fire"),
    (86, "Rajpath Crossing", "delhi_city", "police", "Expert", True, "V1", "police"),
    (87, "Delhi Metro Junction", "delhi_city", "premium_suv", "Expert", False, None, "classic"),
    (88, "ITO Peak Traffic", "delhi_city", "ambulance", "Expert", True, None, "emergency"),
    (89, "Kisan Mandi Road", "indian_village", "tractor", "Expert", False, None, "tractor"),
    (90, "Banyan Tree Lane", "indian_village", "e_rickshaw", "Expert", False, None, "classic"),
    (91, "Village Rail Crossing", "indian_village", "tractor", "Expert", True, None, "railway"),
    (92, "Harvest Convoy", "indian_village", "mini_truck", "Expert", False, "V2", "classic"),
    (93, "Monsoon Street Splash", "rainy_city", "ambulance", "Expert", True, None, "emergency"),
    (94, "Wet Asphalt Drift", "rainy_city", "ev_car", "Expert", False, None, "classic"),
    (95, "Rainy School Drop", "rainy_city", "school_bus", "Expert", True, None, "school"),
    (96, "Storm Signal Switch", "rainy_city", "fire_engine", "Boss", True, "V1", "fire"),
    (97, "Diwali Lantern Lane", "festival_city", "premium_suv", "Boss", False, None, "festival"),
    (98, "Marigold Bazaar Jam", "festival_city", "police", "Boss", True, None, "police"),
    (99, "Grand Festival Parade", "festival_city", "ambulance", "Boss", True, "V1", "emergency"),
    (100, "Bharat Grand Finale", "festival_city", "fire_engine", "Boss", True, None, "fire"),
]

NEW_TYPES_2 = ["hatch", "sedan", "suv", "premium_suv", "ev_car", "auto", "e_rickshaw", "van", "mini_truck", "tractor", "ambulance", "police", "bike", "scooter"]
NEW_TYPES_3 = ["bus", "school_bus", "truck", "fire_engine"]
COLORS = ["#2563eb", "#0ea5e9", "#ec4899", "#10b981", "#f43f5e", "#8b5cf6", "#14b8a6", "#f59e0b", "#334155", "#dc2626"]


def main():
    with open(LEVELS_JS, "r", encoding="utf-8") as f:
        text = f.read()

    m = re.search(r"const LEVELS = (\[.*?\]);", text, flags=re.S)
    if not m:
        raise RuntimeError("Could not parse existing LEVELS array in levels.js")
    existing = json.loads(m.group(1))
    if len(existing) >= 100:
        print("Already at 100 levels; skipping append.")
        return

    seen = {sig(l["vehicles"]) for l in existing}
    rng = random.Random(20261225100)
    added = []

    for (lid, name, env, hero_type, diff, has_sig, lock_id, mission) in SHOWCASE_SPECS:
        if any(l["id"] == lid for l in existing):
            continue
        best = None
        for _ in range(1800):
            cand = gen_board(rng, (6, 9))
            s = sig(cand)
            if s in seen:
                continue
            opt = solve_bfs(cand)
            if opt is not None and 5 <= opt <= 14:
                best = (cand, opt, s)
                break
        if best is None:
            raise RuntimeError(f"Could not generate L{lid}")
        cand, opt, s = best
        seen.add(s)
        typed = []
        for i, v in enumerate(cand):
            nv = dict(v)
            if nv.get("isTarget"):
                nv["type"] = hero_type
                nv["color"] = "#f97316"
            elif nv["len"] == 3:
                nv["type"] = NEW_TYPES_3[(i + lid) % len(NEW_TYPES_3)]
                nv["color"] = COLORS[(i + lid) % len(COLORS)]
            else:
                nv["type"] = NEW_TYPES_2[(i * 3 + lid) % len(NEW_TYPES_2)]
                nv["color"] = COLORS[(i * 2 + lid) % len(COLORS)]
            typed.append(nv)

        lv_obj = {
            "id": lid,
            "name": name,
            "difficulty": diff,
            "environment": env,
            "gridSize": GRID,
            "exitRow": EXIT_ROW,
            "optimalMoves": opt,
            "par3": opt,
            "par2": max(opt + 2, math.ceil(opt * 1.45)),
            "moveLimit": opt + (16 if diff == "Expert" else 18),
            "rewardCoins": 260 + (lid - 80) * 15,
            "hasSignal": bool(has_sig),
            "missionType": mission,
            "heroVehicle": hero_type,
            "vehicles": typed,
        }
        if lock_id and any(v["id"] == lock_id for v in typed):
            lv_obj["lockedVehicleId"] = lock_id
            lv_obj["unlockAfterMoves"] = 2
        if mission == "railway":
            lv_obj["hasBarrier"] = True
        added.append(lv_obj)

    combined = existing + added
    new_json = json.dumps(combined, indent=2)
    updated = text[:m.start(1)] + new_json + text[m.end(1):]
    with open(LEVELS_JS, "w", encoding="utf-8") as f:
        f.write(updated)
    print(f"SUCCESS: Appended {len(added)} showcase levels -> total {len(combined)} BFS-verified levels in levels.js!")


if __name__ == "__main__":
    main()
