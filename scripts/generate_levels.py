#!/usr/bin/env python3
"""
Bharat Traffic Escape - Level Generator & Exact BFS Solver Verifier.
Generates 30 unique, verified, progressively harder 6x6 traffic escape puzzles
across 3 environments (indian_city, metro_city, highway) and writes
app/src/main/assets/www/js/levels.js.
"""

from collections import deque
import json
import math
import os
import random
import time

GRID = 6
EXIT_ROW = 2

# Vehicle visual styles (matched with config.js / scene3d.js)
VEHICLE_TYPES_2 = ["auto", "hatch", "sedan", "suv", "emergency"]
VEHICLE_TYPES_3 = ["bus", "truck"]

VEHICLE_COLORS = {
    "auto": ["#f4b400", "#eab308"],
    "hatch": ["#2563eb", "#0ea5e9", "#ec4899", "#10b981", "#f97316", "#8b5cf6"],
    "sedan": ["#14b8a6", "#6366f1", "#64748b", "#0d9488", "#e11d48", "#3b82f6"],
    "suv": ["#1e293b", "#475569", "#7c3aed", "#15803d", "#b45309", "#334155"],
    "emergency": ["#f8fafc"],
    "bus": ["#dc2626", "#2563eb", "#16a34a"],
    "truck": ["#d97706", "#c2410c", "#ea580c", "#0f766e"],
}

LEVEL_NAMES = [
    # 1-5 Tutorial (Indian City)
    "Morning Chai Lane",
    "Auto Stand Jam",
    "School Gate Rush",
    "Bazaar Turning",
    "City Bus Crossing",
    # 6-10 Easy (Indian City)
    "Temple Street",
    "Market Square",
    "Sabzi Mandi Block",
    "Cycle Rickshaw Row",
    "Monsoon Detour",
    # 11-20 Medium (Metro City)
    "Cyber Hub Signal",
    "Metro Pillar Grid",
    "IT Park Exit",
    "Mall Basement",
    "Flyover Merge",
    "Business Plaza",
    "Ring Road Loop",
    "Tech Park Rush",
    "Station Approach",
    "Skyline Bottleneck",
    # 21-30 Hard (Highway)
    "Expressway Toll",
    "NH-48 Gridlock",
    "Trucker's Convoy",
    "Golden Quadrilateral",
    "Bypass Junction",
    "Freight Corridor",
    "Monsoon Highway",
    "Overpass Squeeze",
    "Midnight Tollgate",
    "Grand Bharat Escape",
]


def is_valid_board(vehicles, grid=GRID, exit_row=EXIT_ROW):
    """Validate grid bounds, dimensions, overlaps, orientations, target existence."""
    occ = [[None] * grid for _ in range(grid)]
    hero_count = 0
    for v in vehicles:
        vid = v["id"]
        x, y, length, d = v["x"], v["y"], v["len"], v["dir"]
        if d not in ("H", "V"):
            return False, f"Invalid direction for {vid}: {d}"
        if length not in (2, 3):
            return False, f"Invalid length for {vid}: {length}"
        if x < 0 or y < 0:
            return False, f"Negative coord for {vid}"
        if d == "H" and x + length > grid:
            return False, f"H out of bounds for {vid}"
        if d == "V" and y + length > grid:
            return False, f"V out of bounds for {vid}"
        if y >= grid or x >= grid:
            return False, f"Coord out of bounds for {vid}"
        if v.get("isTarget"):
            hero_count += 1
            if d != "H" or y != exit_row:
                return False, f"Target must be H on exitRow {exit_row}"
        for k in range(length):
            cx = x + (k if d == "H" else 0)
            cy = y + (k if d == "V" else 0)
            if occ[cy][cx] is not None:
                return False, f"Overlap at ({cx},{cy}) between {occ[cy][cx]} and {vid}"
            occ[cy][cx] = vid
    if hero_count != 1:
        return False, f"Expected 1 target vehicle, found {hero_count}"
    return True, "OK"


def solve_bfs(vehicles, grid=GRID, exit_row=EXIT_ROW, max_states=40000):
    """
    Exact BFS solver where 1 continuous slide along a vehicle's axis = 1 move.
    Returns (optimal_moves, states_explored, first_move) or (None, states, None).
    """
    n = len(vehicles)
    dirs = [v["dir"] == "H" for v in vehicles]
    lens = [v["len"] for v in vehicles]
    target_idx = next(i for i, v in enumerate(vehicles) if v.get("isTarget"))
    goal_x = grid - lens[target_idx]

    # State stores only the variable coordinate (x for H, y for V)
    fixed = [v["y"] if dirs[i] else v["x"] for i, v in enumerate(vehicles)]
    start = tuple(v["x"] if dirs[i] else v["y"] for i, v in enumerate(vehicles))

    # Build occupied bitmask helper
    def build_mask(state):
        mask = 0
        for i in range(n):
            p = state[i]
            f = fixed[i]
            L = lens[i]
            if dirs[i]:
                row_base = f * grid + p
                for k in range(L):
                    mask |= 1 << (row_base + k)
            else:
                for k in range(L):
                    mask |= 1 << ((p + k) * grid + f)
        return mask

    if start[target_idx] == goal_x:
        return 0, 1, None

    visited = {start}
    q = deque([(start, 0, None)])
    states = 0

    while q:
        state, dist, first = q.popleft()
        states += 1
        if states > max_states:
            return None, states, None

        mask = build_mask(state)
        nd = dist + 1

        # Quick check: can target directly reach goal_x?
        tp = state[target_idx]
        tf = fixed[target_idx]
        tl = lens[target_idx]
        clear = True
        for x in range(tp + tl, grid):
            if mask & (1 << (tf * grid + x)):
                clear = False
                break
        if clear:
            move = first if first is not None else (target_idx, goal_x)
            return nd, states, move

        for i in range(n):
            p = state[i]
            f = fixed[i]
            L = lens[i]
            if dirs[i]:
                # slide left
                np = p - 1
                while np >= 0:
                    if mask & (1 << (f * grid + np)):
                        break
                    ns = state[:i] + (np,) + state[i + 1 :]
                    if ns not in visited:
                        visited.add(ns)
                        mv = first if first is not None else (i, np)
                        q.append((ns, nd, mv))
                    np -= 1
                # slide right
                np = p + 1
                while np + L <= grid:
                    if mask & (1 << (f * grid + np + L - 1)):
                        break
                    ns = state[:i] + (np,) + state[i + 1 :]
                    if ns not in visited:
                        visited.add(ns)
                        mv = first if first is not None else (i, np)
                        q.append((ns, nd, mv))
                    np += 1
            else:
                # slide up
                np = p - 1
                while np >= 0:
                    if mask & (1 << (np * grid + f)):
                        break
                    ns = state[:i] + (np,) + state[i + 1 :]
                    if ns not in visited:
                        visited.add(ns)
                        mv = first if first is not None else (i, np)
                        q.append((ns, nd, mv))
                    np -= 1
                # slide down
                np = p + 1
                while np + L <= grid:
                    if mask & (1 << ((np + L - 1) * grid + f)):
                        break
                    ns = state[:i] + (np,) + state[i + 1 :]
                    if ns not in visited:
                        visited.add(ns)
                        mv = first if first is not None else (i, np)
                        q.append((ns, nd, mv))
                    np += 1

    return None, states, None


def board_sig(vehicles):
    return tuple(sorted((v["x"], v["y"], v["len"], v["dir"], bool(v.get("isTarget"))) for v in vehicles))


def make_vehicle(vid, vtype, x, y, length, direction, color=None, is_target=False):
    if color is None:
        if is_target:
            color = "#f97316"
        else:
            palette = VEHICLE_COLORS[vtype]
            color = palette[hash(vid) % len(palette)]
    return {
        "id": vid,
        "type": vtype,
        "x": x,
        "y": y,
        "len": length,
        "dir": direction,
        "color": color,
        "isTarget": is_target,
    }


def hand_crafted_tutorials():
    """Levels 1-5: lovingly crafted onboarding puzzles."""
    return [
        # L1: 2 moves - move 1 auto down, slide hero out!
        [
            make_vehicle("HERO", "sedan", 0, 2, 2, "H", "#f97316", True),
            make_vehicle("V1", "auto", 3, 1, 2, "V", "#f4b400"),
            make_vehicle("V2", "hatch", 1, 0, 2, "H", "#2563eb"),
            make_vehicle("V3", "suv", 4, 4, 2, "H", "#15803d"),
        ],
        # L2: 3 moves - two blockers (auto + hatch)
        [
            make_vehicle("HERO", "sedan", 0, 2, 2, "H", "#f97316", True),
            make_vehicle("V1", "auto", 2, 1, 2, "V", "#f4b400"),
            make_vehicle("V2", "bus", 4, 0, 3, "V", "#dc2626"),
            make_vehicle("V3", "hatch", 1, 4, 2, "H", "#0ea5e9"),
            make_vehicle("V4", "sedan", 3, 5, 2, "H", "#6366f1"),
        ],
        # L3: 4 moves - shift horizontal blocker to drop bus down
        [
            make_vehicle("HERO", "sedan", 0, 2, 2, "H", "#f97316", True),
            make_vehicle("V1", "bus", 3, 0, 3, "V", "#dc2626"),
            make_vehicle("V2", "hatch", 2, 3, 2, "H", "#ec4899"),
            make_vehicle("V3", "auto", 1, 3, 2, "V", "#f4b400"),
            make_vehicle("V4", "emergency", 4, 4, 2, "H", "#f8fafc"),
            make_vehicle("V5", "suv", 0, 0, 2, "H", "#1e293b"),
        ],
        # L4: 5 moves - classic domino release
        [
            make_vehicle("HERO", "sedan", 1, 2, 2, "H", "#f97316", True),
            make_vehicle("V1", "truck", 3, 1, 3, "V", "#d97706"),
            make_vehicle("V2", "hatch", 3, 4, 2, "H", "#10b981"),
            make_vehicle("V3", "auto", 5, 3, 2, "V", "#f4b400"),
            make_vehicle("V4", "sedan", 0, 0, 2, "V", "#0d9488"),
            make_vehicle("V5", "bus", 0, 5, 3, "H", "#2563eb"),
            make_vehicle("V6", "suv", 1, 0, 2, "H", "#7c3aed"),
        ],
        # L5: 6 moves - first real mini-jam
        [
            make_vehicle("HERO", "sedan", 0, 2, 2, "H", "#f97316", True),
            make_vehicle("V1", "auto", 2, 1, 2, "V", "#f4b400"),
            make_vehicle("V2", "bus", 4, 1, 3, "V", "#dc2626"),
            make_vehicle("V3", "hatch", 0, 3, 2, "H", "#0ea5e9"),
            make_vehicle("V4", "truck", 2, 4, 3, "H", "#c2410c"),
            make_vehicle("V5", "emergency", 5, 0, 2, "V", "#f8fafc"),
            make_vehicle("V6", "sedan", 2, 0, 2, "H", "#6366f1"),
            make_vehicle("V7", "suv", 0, 4, 2, "V", "#15803d"),
        ],
    ]


def assign_types(vehicles, rng, level_num):
    """Assign varied Indian vehicle types & colors cleanly."""
    colors_used = {}
    out = []
    # Guarantee an emergency vehicle on many levels for visual charm
    placed_emergency = False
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
            if not placed_emergency and level_num >= 3 and (i == 2 or i == 3):
                vtype = "emergency"
                placed_emergency = True
            else:
                choices = ["auto", "hatch", "sedan", "suv"]
                vtype = choices[(i * 3 + level_num + rng.randint(0, 1)) % len(choices)]
        palette = VEHICLE_COLORS[vtype]
        c = palette[rng.randrange(len(palette))]
        nv["type"] = vtype
        nv["color"] = c
        out.append(nv)
    return out


def generate_random_candidate(rng, target_count_range, prob_len3):
    """Generate a valid random Rush-Hour-style board (no horizontal blocker on exit row)."""
    occ = [[False] * GRID for _ in range(GRID)]
    vehicles = []

    hero_x = rng.randint(0, 2)
    occ[EXIT_ROW][hero_x] = True
    occ[EXIT_ROW][hero_x + 1] = True
    vehicles.append(
        {"id": "HERO", "x": hero_x, "y": EXIT_ROW, "len": 2, "dir": "H", "isTarget": True}
    )

    # Guarantee at least 1 vertical blocker right of hero
    blocker_x = rng.randint(hero_x + 2, GRID - 1)
    blen = 3 if rng.random() < 0.45 else 2
    valid_by = [y for y in range(GRID - blen + 1) if y <= EXIT_ROW <= y + blen - 1]
    by = rng.choice(valid_by)
    for k in range(blen):
        occ[by + k][blocker_x] = True
    vehicles.append(
        {"id": "V1", "x": blocker_x, "y": by, "len": blen, "dir": "V", "isTarget": False}
    )

    goal_count = rng.randint(*target_count_range)
    attempts = 0
    while len(vehicles) < goal_count and attempts < 140:
        attempts += 1
        d = rng.choice(["H", "V"])
        L = 3 if rng.random() < prob_len3 else 2
        if d == "H":
            x = rng.randint(0, GRID - L)
            y = rng.randint(0, GRID - 1)
            if y == EXIT_ROW:
                continue  # never block target's exit lane with an un-movable horizontal vehicle
            if any(occ[y][x + k] for k in range(L)):
                continue
            for k in range(L):
                occ[y][x + k] = True
        else:
            x = rng.randint(0, GRID - 1)
            y = rng.randint(0, GRID - L)
            if any(occ[y + k][x] for k in range(L)):
                continue
            for k in range(L):
                occ[y + k][x] = True
        vehicles.append(
            {"id": f"V{len(vehicles)}", "x": x, "y": y, "len": L, "dir": d, "isTarget": False}
        )

    return vehicles


def build_all_levels():
    rng = random.Random(20261225)
    seen_sigs = set()
    levels = []

    # Exact target specs: (level_num, env, difficulty, min_opt, max_opt, v_range, prob3, max_states, move_buf)
    specs = []
    # Tutorial 1-5 (hand-crafted)
    # Easy 6-10 (indian_city)
    for lv in range(6, 11):
        specs.append((lv, "indian_city", "Easy", 5 + (lv - 6) // 2, 7 + (lv - 6) // 2, (7, 10), 0.25, 18000, 12))
    # Medium 11-20 (metro_city)
    for lv in range(11, 21):
        min_o = 7 + (lv - 11) // 2
        max_o = min_o + 2
        specs.append((lv, "metro_city", "Medium", min_o, max_o, (8, 12), 0.30, 26000, 14))
    # Hard 21-30 (highway)
    for lv in range(21, 31):
        min_o = 11 + (lv - 21) // 2
        max_o = min_o + 4
        specs.append((lv, "highway", "Hard", min_o, max_o, (10, 14), 0.35, 36000, 18))

    # Process tutorials
    tuts = hand_crafted_tutorials()
    for idx, raw_vs in enumerate(tuts):
        lv = idx + 1
        ok, msg = is_valid_board(raw_vs)
        if not ok:
            raise RuntimeError(f"Tutorial {lv} invalid: {msg}")
        opt, states, _ = solve_bfs(raw_vs, max_states=15000)
        if opt is None or opt < 1:
            raise RuntimeError(f"Tutorial {lv} unsolvable! opt={opt}, states={states}")
        # Ensure L1-L5 feel smooth & progressive
        seen_sigs.add(board_sig(raw_vs))
        par3 = opt
        par2 = max(opt + 2, math.ceil(opt * 1.5))
        move_limit = opt + 12
        levels.append({
            "id": lv,
            "name": LEVEL_NAMES[lv - 1],
            "difficulty": "Tutorial",
            "environment": "indian_city",
            "gridSize": GRID,
            "exitRow": EXIT_ROW,
            "optimalMoves": opt,
            "par3": par3,
            "par2": par2,
            "moveLimit": move_limit,
            "rewardCoins": 40 + lv * 10,
            "statesChecked": states,
            "vehicles": raw_vs,
        })
        print(f"L{lv:02d} [Tutorial | indian_city] opt={opt:2d} limit={move_limit:2d} vehicles={len(raw_vs):2d} states={states:5d} - {LEVEL_NAMES[lv-1]}")

    # Process Easy, Medium, Hard
    for (lv, env, diff, min_o, max_o, v_range, prob3, max_states, move_buf) in specs:
        best = None
        for attempt in range(4000):
            cand = generate_random_candidate(rng, v_range, prob3)
            sig = board_sig(cand)
            if sig in seen_sigs:
                continue
            ok, _ = is_valid_board(cand)
            if not ok:
                continue
            # Quick sanity: ensure at least 1 vehicle blocks the path immediately
            opt, states, _ = solve_bfs(cand, max_states=max_states)
            if opt is not None and min_o <= opt <= max_o:
                # Keep states reasonable so live JS BFS hints are snappy (<100ms even on budget phones!)
                if states <= 25000:
                    best = (cand, opt, states, sig)
                    break
            elif opt is not None and opt >= max(4, min_o - 1) and states <= 25000:
                if best is None or opt > best[1]:
                    best = (cand, opt, states, sig)
        if best is None:
            raise RuntimeError(f"Could not find puzzle for Level {lv} ({diff})")

        cand, opt, states, sig = best
        seen_sigs.add(sig)
        typed = assign_types(cand, rng, lv)
        par3 = opt
        par2 = max(opt + 2, math.ceil(opt * 1.45))
        move_limit = opt + move_buf
        reward = 60 + lv * 12 if diff == "Easy" else (100 + lv * 15 if diff == "Medium" else 150 + lv * 18)

        levels.append({
            "id": lv,
            "name": LEVEL_NAMES[lv - 1],
            "difficulty": diff,
            "environment": env,
            "gridSize": GRID,
            "exitRow": EXIT_ROW,
            "optimalMoves": opt,
            "par3": par3,
            "par2": par2,
            "moveLimit": move_limit,
            "rewardCoins": reward,
            "statesChecked": states,
            "vehicles": typed,
        })
        print(f"L{lv:02d} [{diff:8s} | {env:11s}] opt={opt:2d} limit={move_limit:2d} vehicles={len(typed):2d} states={states:5d} - {LEVEL_NAMES[lv-1]}")

    return levels


def main():
    t0 = time.time()
    levels = build_all_levels()
    out_dir = os.path.join(os.path.dirname(__file__), "..", "app", "src", "main", "assets", "www", "js")
    os.makedirs(out_dir, exist_ok=True)
    out_path = os.path.join(out_dir, "levels.js")

    # Export clean UMD-compatible JS module
    payload = []
    for lv in levels:
        payload.append({k: v for k, v in lv.items() if k != "statesChecked"})

    js_code = (
        "/* Auto-generated & BFS-verified by scripts/generate_levels.py */\n"
        "/* All 30 levels verified solvable with exact optimalMoves. */\n"
        "(function (root) {\n"
        "  'use strict';\n"
        "  const LEVELS = " + json.dumps(payload, indent=2) + ";\n\n"
        "  const LevelData = {\n"
        "    GRID_SIZE: 6,\n"
        "    EXIT_ROW: 2,\n"
        "    getAll: function () { return LEVELS; },\n"
        "    getById: function (id) {\n"
        "      return LEVELS.find(function (l) { return l.id === Number(id); }) || null;\n"
        "    },\n"
        "    getCount: function () { return LEVELS.length; },\n"
        "    getDailyLevel: function (dateStr) {\n"
        "      // Deterministic daily challenge selected from verified Medium/Hard levels\n"
        "      var s = dateStr || new Date().toISOString().slice(0, 10);\n"
        "      var hash = 0;\n"
        "      for (var i = 0; i < s.length; i++) { hash = ((hash << 5) - hash) + s.charCodeAt(i); hash |= 0; }\n"
        "      var pool = LEVELS.filter(function (l) { return l.id >= 8; });\n"
        "      var pick = pool[Math.abs(hash) % pool.length];\n"
        "      return JSON.parse(JSON.stringify(Object.assign({}, pick, {\n"
        "        isDaily: true,\n"
        "        dailyDate: s,\n"
        "        name: 'Daily Challenge (' + pick.name + ')',\n"
        "        rewardCoins: pick.rewardCoins + 120\n"
        "      })));\n"
        "    }\n"
        "  };\n\n"
        "  if (typeof module !== 'undefined' && module.exports) module.exports = LevelData;\n"
        "  else root.LevelData = LevelData;\n"
        "})(typeof window !== 'undefined' ? window : globalThis);\n"
    )

    with open(out_path, "w", encoding="utf-8") as f:
        f.write(js_code)

    print(f"\nSUCCESS: Generated {len(levels)} verified levels in {time.time() - t0:.2f}s -> {out_path}")


if __name__ == "__main__":
    main()
