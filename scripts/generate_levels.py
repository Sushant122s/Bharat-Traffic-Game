#!/usr/bin/env python3
"""
Bharat Traffic Escape v2.0 - 80 Clean, Less-Congested, BFS-Verified Levels Generator.
Creates 80 unique 6x6 traffic puzzles across 4 difficulty tiers & 5 rich environments:
  - Levels 1-10:  Tutorial / Easy (indian_city)   [4-7 vehicles, ultra clean]
  - Levels 11-25: Easy / Classic  (indian_city)   [6-8 vehicles]
  - Levels 26-45: Medium          (metro_city)    [6-9 vehicles]
  - Levels 46-65: Hard            (highway)       [7-10 vehicles]
  - Levels 66-80: Master / Night  (coastal_night) [7-11 vehicles]

Deliberately caps vehicle density so boards feel crisp, spacious, and readable
(NO cluttered "hochpoch" 14-car gridlocks!).
"""

from collections import deque
import json
import math
import os
import random
import time

GRID = 6
EXIT_ROW = 2

VEHICLE_COLORS = {
    "auto": ["#facc15"],
    "hatch": ["#2563eb", "#0ea5e9", "#ec4899", "#10b981", "#f43f5e", "#8b5cf6"],
    "sedan": ["#14b8a6", "#6366f1", "#cbd5e1", "#0d9488", "#e11d48", "#3b82f6"],
    "suv": ["#334155", "#475569", "#7c3aed", "#15803d", "#b45309", "#1e293b"],
    "emergency": ["#f8fafc"],
    "bus": ["#dc2626", "#2563eb", "#16a34a"],
    "truck": ["#ea580c", "#d97706", "#0f766e", "#c2410c"],
}

NAME_POOLS = {
    "indian_city": [
        "Morning Chai Lane", "Auto Stand Jam", "School Gate Rush", "Bazaar Turning",
        "City Bus Crossing", "Temple Street", "Market Square", "Sabzi Mandi Block",
        "Rickshaw Row", "Monsoon Detour", "Haweli Corner", "Chowk Signal",
        "Lassi Corner", "Station Road", "Clock Tower", "Old Delhi Gate",
        "Johari Bazaar", "Charminar Lane", "Connaught Outer", "Gandhi Marg",
        "Park Street", "College Road", "Jodhpur Blue Lane", "Mall Road Twist", "Hawa Mahal Path"
    ],
    "metro_city": [
        "Cyber Hub Signal", "Metro Pillar Grid", "IT Park Exit", "Mall Basement",
        "Flyover Merge", "Business Plaza", "Ring Road Loop", "Tech Park Rush",
        "Station Approach", "Skyline Gate", "Glass Tower Turn", "Express Metro",
        "BKC Crossing", "Hitec Avenue", "Whitefield Jam", "Indiranagar Curve",
        "MG Road Rush", "Bandra Link", "Noida Sector 18", "Cyber City Loop"
    ],
    "highway": [
        "Expressway Toll", "NH-48 Gridlock", "Trucker's Convoy", "Golden Quad",
        "Bypass Junction", "Freight Corridor", "Monsoon Highway", "Overpass Squeeze",
        "Sunset Tollgate", "Yamuna Express", "Mumbai-Pune Exit", "Ghat Turn",
        "FastTag Lane", "Highway Dhaba", "Outer Ring Exit", "Container Depot",
        "State Border Gate", "NH-44 Stretch", "Bridge Approach", "Grand Trunk Jam"
    ],
    "coastal_night": [
        "Marine Drive Night", "Gateway Harbour", "Bandra Sea Link", "Neon Promenade",
        "Midnight Ferry", "Colaba Causeway", "Juhu Beach Lane", "Kochi Backwaters",
        "Goa Shacks Turn", "Vizag Coastline", "Puducherry Grid", "Lighthouse Curve",
        "Harbour Lights", "Moonlight Drive", "Grand Bharat Finale"
    ]
}


def is_valid_board(vehicles, grid=GRID, exit_row=EXIT_ROW):
    occ = [[None] * grid for _ in range(grid)]
    hero_count = 0
    for v in vehicles:
        vid = v["id"]
        x, y, L, d = v["x"], v["y"], v["len"], v["dir"]
        if d not in ("H", "V") or L not in (2, 3):
            return False
        if x < 0 or y < 0 or (x + L > grid if d == "H" else x >= grid) or (y + L > grid if d == "V" else y >= grid):
            return False
        if v.get("isTarget"):
            hero_count += 1
            if d != "H" or y != exit_row:
                return False
        for k in range(L):
            cx = x + (k if d == "H" else 0)
            cy = y + (k if d == "V" else 0)
            if occ[cy][cx] is not None:
                return False
            occ[cy][cx] = vid
    return hero_count == 1


def solve_bfs(vehicles, grid=GRID, exit_row=EXIT_ROW, max_states=32000):
    n = len(vehicles)
    dirs = [v["dir"] == "H" for v in vehicles]
    lens = [v["len"] for v in vehicles]
    target_idx = next(i for i, v in enumerate(vehicles) if v.get("isTarget"))
    goal_x = grid - lens[target_idx]
    fixed = [v["y"] if dirs[i] else v["x"] for i, v in enumerate(vehicles)]
    start = tuple(v["x"] if dirs[i] else v["y"] for i, v in enumerate(vehicles))

    def build_mask(state):
        mask = 0
        for i in range(n):
            p, f, L = state[i], fixed[i], lens[i]
            if dirs[i]:
                base = f * grid + p
                for k in range(L):
                    mask |= 1 << (base + k)
            else:
                for k in range(L):
                    mask |= 1 << ((p + k) * grid + f)
        return mask

    if start[target_idx] == goal_x:
        return 0, 1

    visited = {start}
    q = deque([(start, 0)])
    states = 0
    while q:
        state, dist = q.popleft()
        states += 1
        if states > max_states:
            return None, states
        mask = build_mask(state)
        nd = dist + 1

        tp, tf, tl = state[target_idx], fixed[target_idx], lens[target_idx]
        clear = True
        for x in range(tp + tl, grid):
            if mask & (1 << (tf * grid + x)):
                clear = False
                break
        if clear:
            return nd, states

        for i in range(n):
            p, f, L = state[i], fixed[i], lens[i]
            if dirs[i]:
                np = p - 1
                while np >= 0 and not (mask & (1 << (f * grid + np))):
                    ns = state[:i] + (np,) + state[i + 1 :]
                    if ns not in visited:
                        visited.add(ns); q.append((ns, nd))
                    np -= 1
                np = p + 1
                while np + L <= grid and not (mask & (1 << (f * grid + np + L - 1))):
                    ns = state[:i] + (np,) + state[i + 1 :]
                    if ns not in visited:
                        visited.add(ns); q.append((ns, nd))
                    np += 1
            else:
                np = p - 1
                while np >= 0 and not (mask & (1 << (np * grid + f))):
                    ns = state[:i] + (np,) + state[i + 1 :]
                    if ns not in visited:
                        visited.add(ns); q.append((ns, nd))
                    np -= 1
                np = p + 1
                while np + L <= grid and not (mask & (1 << ((np + L - 1) * grid + f))):
                    ns = state[:i] + (np,) + state[i + 1 :]
                    if ns not in visited:
                        visited.add(ns); q.append((ns, nd))
                    np += 1
    return None, states


def board_sig(vehicles):
    return tuple(sorted((v["x"], v["y"], v["len"], v["dir"], bool(v.get("isTarget"))) for v in vehicles))


def assign_types(vehicles, rng, level_num):
    out = []
    placed_em = False
    for i, v in enumerate(vehicles):
        nv = dict(v)
        if nv.get("isTarget"):
            nv["type"] = "hero"
            nv["color"] = "#f97316"
            out.append(nv)
            continue
        if nv["len"] == 3:
            vtype = "bus" if (i + level_num) % 2 == 0 else "truck"
        else:
            if not placed_em and level_num >= 3 and (i == 2 or i == 3):
                vtype = "emergency"
                placed_em = True
            else:
                choices = ["auto", "hatch", "sedan", "suv"]
                vtype = choices[(i * 3 + level_num + rng.randint(0, 1)) % len(choices)]
        palette = VEHICLE_COLORS[vtype]
        nv["type"] = vtype
        nv["color"] = palette[rng.randrange(len(palette))]
        out.append(nv)
    return out


def gen_candidate(rng, count_range, prob_len3):
    occ = [[False] * GRID for _ in range(GRID)]
    vehicles = []
    hero_x = rng.randint(0, 2)
    occ[EXIT_ROW][hero_x] = occ[EXIT_ROW][hero_x + 1] = True
    vehicles.append({"id": "HERO", "x": hero_x, "y": EXIT_ROW, "len": 2, "dir": "H", "isTarget": True})

    bx = rng.randint(hero_x + 2, GRID - 1)
    blen = 3 if rng.random() < 0.4 else 2
    valid_by = [y for y in range(GRID - blen + 1) if y <= EXIT_ROW <= y + blen - 1]
    by = rng.choice(valid_by)
    for k in range(blen):
        occ[by + k][bx] = True
    vehicles.append({"id": "V1", "x": bx, "y": by, "len": blen, "dir": "V", "isTarget": False})

    goal = rng.randint(*count_range)
    attempts = 0
    while len(vehicles) < goal and attempts < 140:
        attempts += 1
        d = rng.choice(["H", "V"])
        L = 3 if rng.random() < prob_len3 else 2
        if d == "H":
            x, y = rng.randint(0, GRID - L), rng.randint(0, GRID - 1)
            if y == EXIT_ROW or any(occ[y][x + k] for k in range(L)):
                continue
            for k in range(L):
                occ[y][x + k] = True
        else:
            x, y = rng.randint(0, GRID - 1), rng.randint(0, GRID - L)
            if any(occ[y + k][x] for k in range(L)):
                continue
            for k in range(L):
                occ[y + k][x] = True
        vehicles.append({"id": f"V{len(vehicles)}", "x": x, "y": y, "len": L, "dir": d, "isTarget": False})
    return vehicles


def build_all_80():
    rng = random.Random(2026122580)
    seen = set()
    levels = []
    name_idx = {k: 0 for k in NAME_POOLS}

    def next_name(env):
        pool = NAME_POOLS[env]
        idx = name_idx[env]
        name_idx[env] += 1
        return pool[idx % len(pool)]

    # Hand-crafted ultra-clean onboarding levels 1-3
    crafted = [
        [
            {"id": "HERO", "type": "hero", "x": 0, "y": 2, "len": 2, "dir": "H", "color": "#f97316", "isTarget": True},
            {"id": "V1", "type": "auto", "x": 3, "y": 1, "len": 2, "dir": "V", "color": "#facc15", "isTarget": False},
            {"id": "V2", "type": "hatch", "x": 1, "y": 0, "len": 2, "dir": "H", "color": "#2563eb", "isTarget": False},
            {"id": "V3", "type": "suv", "x": 4, "y": 4, "len": 2, "dir": "H", "color": "#15803d", "isTarget": False},
        ],
        [
            {"id": "HERO", "type": "hero", "x": 0, "y": 2, "len": 2, "dir": "H", "color": "#f97316", "isTarget": True},
            {"id": "V1", "type": "auto", "x": 2, "y": 1, "len": 2, "dir": "V", "color": "#facc15", "isTarget": False},
            {"id": "V2", "type": "bus", "x": 4, "y": 0, "len": 3, "dir": "V", "color": "#dc2626", "isTarget": False},
            {"id": "V3", "type": "hatch", "x": 1, "y": 4, "len": 2, "dir": "H", "color": "#0ea5e9", "isTarget": False},
        ],
        [
            {"id": "HERO", "type": "hero", "x": 0, "y": 2, "len": 2, "dir": "H", "color": "#f97316", "isTarget": True},
            {"id": "V1", "type": "bus", "x": 3, "y": 0, "len": 3, "dir": "V", "color": "#dc2626", "isTarget": False},
            {"id": "V2", "type": "hatch", "x": 2, "y": 3, "len": 2, "dir": "H", "color": "#ec4899", "isTarget": False},
            {"id": "V3", "type": "auto", "x": 1, "y": 3, "len": 2, "dir": "V", "color": "#facc15", "isTarget": False},
            {"id": "V4", "type": "emergency", "x": 4, "y": 4, "len": 2, "dir": "H", "color": "#f8fafc", "isTarget": False},
        ],
    ]

    for idx, vs in enumerate(crafted):
        lv = idx + 1
        opt, _ = solve_bfs(vs)
        seen.add(board_sig(vs))
        levels.append({
            "id": lv,
            "name": next_name("indian_city"),
            "difficulty": "Tutorial",
            "environment": "indian_city",
            "gridSize": GRID,
            "exitRow": EXIT_ROW,
            "optimalMoves": opt,
            "par3": opt,
            "par2": max(opt + 2, math.ceil(opt * 1.5)),
            "moveLimit": opt + 14,
            "rewardCoins": 50 + lv * 10,
            "vehicles": vs,
        })

    # Clean, non-cluttered difficulty curve for Levels 4-80!
    specs = []
    for lv in range(4, 26):
        diff = "Tutorial" if lv <= 5 else "Easy"
        min_o = 3 + (lv - 4) // 5
        max_o = min_o + 3
        specs.append((lv, "indian_city", diff, min_o, max_o, (5, 8), 0.22, 14))
    for lv in range(26, 46):
        min_o = 5 + (lv - 26) // 5
        max_o = min_o + 4
        specs.append((lv, "metro_city", "Medium", min_o, max_o, (6, 9), 0.26, 15))
    for lv in range(46, 66):
        min_o = 7 + (lv - 46) // 5
        max_o = min_o + 4
        specs.append((lv, "highway", "Hard", min_o, max_o, (7, 10), 0.28, 17))
    for lv in range(66, 81):
        min_o = 8 + (lv - 66) // 4
        max_o = min_o + 5
        specs.append((lv, "coastal_night", "Master", min_o, max_o, (7, 11), 0.30, 19))

    for (lv, env, diff, min_o, max_o, c_range, p3, mbuf) in specs:
        best = None
        for _ in range(1800):
            cand = gen_candidate(rng, c_range, p3)
            sig = board_sig(cand)
            if sig in seen or not is_valid_board(cand):
                continue
            opt, states = solve_bfs(cand, max_states=18000)
            if opt is not None and opt >= 2 and states <= 16000:
                if min_o <= opt <= max_o:
                    best = (cand, opt, states, sig)
                    break
                if best is None or abs(opt - (min_o + max_o) / 2) < abs(best[1] - (min_o + max_o) / 2):
                    best = (cand, opt, states, sig)
        if best is None:
            raise RuntimeError(f"Failed generating L{lv}")
        cand, opt, states, sig = best
        seen.add(sig)
        typed = assign_types(cand, rng, lv)
        par2 = max(opt + 2, math.ceil(opt * 1.45))
        reward = 60 + lv * 8 if diff in ("Tutorial", "Easy") else (100 + lv * 10 if diff == "Medium" else 140 + lv * 12)
        levels.append({
            "id": lv,
            "name": next_name(env),
            "difficulty": diff,
            "environment": env,
            "gridSize": GRID,
            "exitRow": EXIT_ROW,
            "optimalMoves": opt,
            "par3": opt,
            "par2": par2,
            "moveLimit": opt + mbuf,
            "rewardCoins": reward,
            "vehicles": typed,
        })

    return levels


def main():
    t0 = time.time()
    levels = build_all_80()
    out_path = os.path.join(os.path.dirname(__file__), "..", "app", "src", "main", "assets", "www", "js", "levels.js")

    js_code = (
        "/* Auto-generated & BFS-verified by scripts/generate_levels.py (v2.0 - 80 Clean Levels) */\n"
        "(function (root) {\n"
        "  'use strict';\n"
        "  const LEVELS = " + json.dumps(levels, indent=2) + ";\n\n"
        "  const LevelData = {\n"
        "    GRID_SIZE: 6,\n"
        "    EXIT_ROW: 2,\n"
        "    getAll: function () { return LEVELS; },\n"
        "    getById: function (id) {\n"
        "      return LEVELS.find(function (l) { return l.id === Number(id); }) || null;\n"
        "    },\n"
        "    getCount: function () { return LEVELS.length; },\n"
        "    getByDifficulty: function (diff) {\n"
        "      return LEVELS.filter(function (l) { return l.difficulty === diff; });\n"
        "    },\n"
        "    getByEnvironment: function (env) {\n"
        "      return LEVELS.filter(function (l) { return l.environment === env; });\n"
        "    },\n"
        "    getDailyLevel: function (dateStr) {\n"
        "      var s = dateStr || new Date().toISOString().slice(0, 10);\n"
        "      var hash = 0;\n"
        "      for (var i = 0; i < s.length; i++) { hash = ((hash << 5) - hash) + s.charCodeAt(i); hash |= 0; }\n"
        "      var pool = LEVELS.filter(function (l) { return l.id >= 10; });\n"
        "      var pick = pool[Math.abs(hash) % pool.length];\n"
        "      return JSON.parse(JSON.stringify(Object.assign({}, pick, {\n"
        "        isDaily: true,\n"
        "        dailyDate: s,\n"
        "        name: 'Daily Challenge (' + pick.name + ')',\n"
        "        rewardCoins: pick.rewardCoins + 150\n"
        "      })));\n"
        "    }\n"
        "  };\n\n"
        "  if (typeof module !== 'undefined' && module.exports) module.exports = LevelData;\n"
        "  else root.LevelData = LevelData;\n"
        "})(typeof window !== 'undefined' ? window : globalThis);\n"
    )

    with open(out_path, "w", encoding="utf-8") as f:
        f.write(js_code)

    envs = {}
    max_v = 0
    for l in levels:
        envs[l["environment"]] = envs.get(l["environment"], 0) + 1
        max_v = max(max_v, len(l["vehicles"]))
    print(f"SUCCESS: Generated {len(levels)} clean verified levels in {time.time() - t0:.2f}s! Max vehicles/board={max_v}, Envs={envs}")


if __name__ == "__main__":
    main()
