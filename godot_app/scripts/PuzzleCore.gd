class_name PuzzleCore
extends Reference
# Complete GDScript port of Bharat Traffic Escape puzzle rules, 5 isolated modes,
# Railway Phatak fairness guard, traffic signal gate, locked vehicles & exact BFS hint solver.

const MODES = [
	{"id": "classic", "name": "Classic Escape", "badge": "150 STAGES", "count": 150, "color": Color("#f97316"), "coin_mult": 1.0, "undo_limit": 0, "time_sec": 0, "move_mode": "normal"},
	{"id": "extreme", "name": "Extreme Jam", "badge": "30 STAGES", "count": 30, "color": Color("#dc2626"), "coin_mult": 3.0, "undo_limit": 2, "time_sec": 0, "move_mode": "plus1"},
	{"id": "time_attack", "name": "Time Attack", "badge": "30 STAGES", "count": 30, "color": Color("#ef4444"), "coin_mult": 2.0, "undo_limit": 4, "time_sec": 45, "move_mode": "normal"},
	{"id": "emergency", "name": "Emergency Rescue", "badge": "30 STAGES", "count": 30, "color": Color("#e11d48"), "coin_mult": 2.2, "undo_limit": 4, "time_sec": 0, "move_mode": "normal"},
	{"id": "monsoon_night", "name": "Monsoon & Night", "badge": "30 STAGES", "count": 30, "color": Color("#0284c7"), "coin_mult": 2.0, "undo_limit": 4, "time_sec": 0, "move_mode": "normal"}
]

const EMERGENCY_HEROES = ["ambulance", "police", "fire_engine"]

var all_levels = []
var active_mode = MODES[0]
var current_level = null
var vehicles = []
var history = []
var moves = 0
var move_limit = 99
var state = "idle" # idle | playing | exiting | won | failed
var fail_reason = "moves"
var time_remaining = 0.0
var signal_open = true
var has_phatak = false
var phatak_open = true
var lock_moves_left = 0
var undos_used = 0
var undo_limit = 0
var active_hint = null

func load_levels_json(path = "res://data/levels.json"):
	var f = File.new()
	if f.open(path, File.READ) != OK:
		push_error("Failed to open levels.json")
		return false
	var res = JSON.parse(f.get_as_text())
	f.close()
	if res.error != OK or typeof(res.result) != TYPE_ARRAY:
		push_error("Invalid levels.json")
		return false
	all_levels = res.result
	return true

func get_mode_info(mode_id):
	for m in MODES:
		if m["id"] == mode_id:
			return m
	return MODES[0]

func build_mode_stage(mode_id, stage_num):
	if all_levels.empty():
		return null
	var idx = int(clamp(stage_num, 1, 150 if mode_id == "classic" else 30))
	if mode_id == "classic":
		return all_levels[idx - 1].duplicate(true)

	var src_id = idx
	var env_ov = null
	var weather_ov = null
	var force_sig = false
	var emerg_hero = null
	var prefix = "Stage"

	if mode_id == "extreme":
		src_id = min(all_levels.size(), 120 + idx)
		prefix = "Extreme"
	elif mode_id == "time_attack":
		src_id = min(all_levels.size(), 18 + idx * 3)
		prefix = "Timer"
	elif mode_id == "emergency":
		src_id = min(all_levels.size(), 12 + idx * 4)
		force_sig = true
		emerg_hero = EMERGENCY_HEROES[(idx - 1) % EMERGENCY_HEROES.size()]
		prefix = "Rescue"
	elif mode_id == "monsoon_night":
		src_id = min(all_levels.size(), 16 + idx * 4)
		env_ov = "rainy_city" if (idx % 2 == 1) else "coastal_night"
		weather_ov = "heavy_rain" if (idx % 2 == 1) else "clear"
		prefix = "Monsoon" if (idx % 2 == 1) else "Night"

	var lv = all_levels[src_id - 1].duplicate(true)
	lv["id"] = idx
	lv["modeId"] = mode_id
	lv["name"] = prefix + " #" + str(idx) + " • " + str(lv.get("name", ""))
	if env_ov != null:
		lv["environment"] = env_ov
	if weather_ov != null:
		lv["weather"] = weather_ov
	if force_sig:
		lv["hasSignal"] = true
	if emerg_hero != null:
		for v in lv["vehicles"]:
			if v.get("isTarget", false):
				v["type"] = emerg_hero
				v["color"] = "#dc2626" if emerg_hero == "fire_engine" else ("#1d4ed8" if emerg_hero == "police" else "#f8fafc")
	return lv

func start_stage(mode_id, stage_num):
	active_mode = get_mode_info(mode_id)
	current_level = build_mode_stage(mode_id, stage_num)
	if current_level == null:
		return false
	vehicles = []
	for v in current_level["vehicles"]:
		vehicles.append(v.duplicate(true))
	history = []
	moves = 0
	undos_used = 0
	active_hint = null
	state = "playing"
	fail_reason = "moves"
	signal_open = not bool(current_level.get("hasSignal", false))
	has_phatak = (int(current_level["id"]) % 10 == 0) or ((mode_id == "extreme" or mode_id == "emergency") and int(current_level["id"]) % 5 == 0)
	phatak_open = not has_phatak

	var opt = int(current_level.get("optimalMoves", 6))
	if active_mode["move_mode"] == "plus1":
		move_limit = opt + 1
	else:
		move_limit = int(current_level.get("moveLimit", opt + 6))
	if has_phatak and move_limit < 999:
		move_limit = max(move_limit, opt + 3)

	if int(active_mode["undo_limit"]) > 0:
		undo_limit = int(active_mode["undo_limit"])
	else:
		var d = str(current_level.get("difficulty", "Easy"))
		undo_limit = 3 if d == "Extreme" else (4 if (d == "Master" or d == "Expert") else (5 if d == "Hard" else 0))

	lock_moves_left = int(current_level.get("unlockAfterMoves", 2)) if current_level.has("lockedVehicleId") and current_level["lockedVehicleId"] != null else 0
	time_remaining = max(float(active_mode["time_sec"]), min(110.0, float(opt) * 4.0)) if int(active_mode["time_sec"]) > 0 else 0.0
	return true

func get_vehicle(vid):
	for v in vehicles:
		if v["id"] == vid:
			return v
	return null

func is_locked(vid):
	return current_level != null and current_level.get("lockedVehicleId", null) == vid and lock_moves_left > 0

func build_occupancy(vs, grid_size):
	var occ = []
	occ.resize(grid_size * grid_size)
	for i in range(occ.size()):
		occ[i] = null
	for v in vs:
		var L = int(v["len"])
		var vx = int(v["x"])
		var vy = int(v["y"])
		for k in range(L):
			var cx = vx + (k if v["dir"] == "H" else 0)
			var cy = vy + (k if v["dir"] == "V" else 0)
			occ[cy * grid_size + cx] = v["id"]
	return occ

func get_slide_bounds(vid):
	if current_level == null:
		return null
	var v = get_vehicle(vid)
	if v == null:
		return null
	var G = int(current_level.get("gridSize", 6))
	var occ = build_occupancy(vehicles, G)
	var vx = int(v["x"])
	var vy = int(v["y"])
	var L = int(v["len"])
	var min_p = vx if v["dir"] == "H" else vy
	var max_p = min_p
	if v["dir"] == "H":
		while min_p - 1 >= 0 and occ[vy * G + (min_p - 1)] == null:
			min_p -= 1
		while max_p + L < G and occ[vy * G + (max_p + L)] == null:
			max_p += 1
	else:
		while min_p - 1 >= 0 and occ[(min_p - 1) * G + vx] == null:
			min_p -= 1
		while max_p + L < G and occ[(max_p + L) * G + vx] == null:
			max_p += 1
	return {"min": min_p, "max": max_p, "axis": v["dir"]}

func can_target_exit(vs = null, G = 6, exit_row = 2):
	var list = vs if vs != null else vehicles
	var hero = null
	for v in list:
		if v.get("isTarget", false):
			hero = v
			break
	if hero == null:
		return false
	var occ = build_occupancy(list, G)
	for x in range(int(hero["x"]) + int(hero["len"]), G):
		if occ[exit_row * G + x] != null:
			return false
	return true

func move_vehicle(vid, new_x, new_y):
	if state != "playing" or current_level == null:
		return {"ok": false, "moved": false}
	if is_locked(vid):
		return {"ok": true, "moved": false, "locked": true}
	var v = get_vehicle(vid)
	if v == null:
		return {"ok": false, "moved": false}
	var G = int(current_level.get("gridSize", 6))
	var b = get_slide_bounds(vid)
	var wanted = int(round(new_x)) if v["dir"] == "H" else int(round(new_y))
	var hit_boundary = wanted < b["min"] or wanted > b["max"]
	var clamped = int(clamp(wanted, b["min"], b["max"]))
	var prev = int(v["x"]) if v["dir"] == "H" else int(v["y"])
	if clamped == prev:
		return {"ok": true, "moved": false, "hit_boundary": hit_boundary}

	history.append({"id": vid, "fx": int(v["x"]), "fy": int(v["y"])})
	if v["dir"] == "H":
		v["x"] = clamped
	else:
		v["y"] = clamped
	moves += 1
	active_hint = null
	SaveManager.data["stats"]["total_moves"] = int(SaveManager.data["stats"].get("total_moves", 0)) + 1

	var phatak_toggled = false
	if has_phatak and (moves % 3 == 0):
		phatak_open = not phatak_open
		phatak_toggled = true

	var unlocked = false
	if lock_moves_left > 0:
		lock_moves_left -= 1
		if lock_moves_left == 0:
			unlocked = true

	var exit_clear = can_target_exit(vehicles, G, int(current_level.get("exitRow", 2)))
	if exit_clear and has_phatak and not phatak_open:
		return {"ok": true, "moved": true, "blocked_phatak": true, "phatak_toggled": phatak_toggled, "unlocked": unlocked}
	if exit_clear and not signal_open:
		if move_limit < 999 and moves >= move_limit:
			state = "failed"
			fail_reason = "moves"
			return {"ok": true, "moved": true, "blocked_signal": true, "failed": true}
		return {"ok": true, "moved": true, "blocked_signal": true, "unlocked": unlocked}
	if exit_clear:
		state = "exiting"
		return {"ok": true, "moved": true, "won": true, "unlocked": unlocked}

	if move_limit < 999 and moves >= move_limit:
		state = "failed"
		fail_reason = "moves"
		return {"ok": true, "moved": true, "failed": true}

	return {"ok": true, "moved": true, "phatak_toggled": phatak_toggled, "unlocked": unlocked}

func toggle_signal():
	if current_level == null or not bool(current_level.get("hasSignal", false)):
		return false
	signal_open = not signal_open
	return true

func try_signal_exit():
	if state != "playing" or not signal_open:
		return false
	if has_phatak and not phatak_open:
		return false
	if not can_target_exit(vehicles, int(current_level.get("gridSize", 6)), int(current_level.get("exitRow", 2))):
		return false
	state = "exiting"
	return true

func crane_lift_vehicle(vid):
	if state != "playing" or current_level == null:
		return {"ok": false, "lifted": false}
	var idx = -1
	var target = null
	for i in range(vehicles.size()):
		if str(vehicles[i]["id"]) == str(vid):
			idx = i
			target = vehicles[i]
			break
	if idx == -1 or bool(target.get("isTarget", false)):
		return {"ok": false, "lifted": false, "reason": "hero"}
	vehicles.remove(idx)
	history = []
	active_hint = null
	if current_level.get("lockedVehicleId", null) == vid:
		lock_moves_left = 0
	var G = int(current_level.get("gridSize", 6))
	var exit_clear = can_target_exit(vehicles, G, int(current_level.get("exitRow", 2)))
	if exit_clear and has_phatak and not phatak_open:
		return {"ok": true, "lifted": true, "blocked_phatak": true}
	if exit_clear and not signal_open:
		return {"ok": true, "lifted": true, "blocked_signal": true}
	if exit_clear:
		state = "exiting"
		return {"ok": true, "lifted": true, "won": true}
	return {"ok": true, "lifted": true}

func use_free_green():
	if state != "playing" or current_level == null:
		return {"ok": false, "changed": false}
	var changed = false
	if not signal_open:
		signal_open = true
		changed = true
	if has_phatak and not phatak_open:
		phatak_open = true
		changed = true
	var G = int(current_level.get("gridSize", 6))
	if can_target_exit(vehicles, G, int(current_level.get("exitRow", 2))):
		state = "exiting"
		return {"ok": true, "changed": true, "won": true}
	return {"ok": true, "changed": changed, "won": false}

func undo():
	if history.empty() or state != "playing":
		return false
	if undo_limit > 0 and undos_used >= undo_limit:
		return false
	var last = history.pop_back()
	var v = get_vehicle(last["id"])
	if v == null:
		return false
	v["x"] = last["fx"]
	v["y"] = last["fy"]
	moves = max(0, moves - 1)
	undos_used += 1
	active_hint = null
	return true

func tick_timer(dt):
	if state != "playing" or int(active_mode["time_sec"]) <= 0:
		return false
	time_remaining = max(0.0, time_remaining - dt)
	if time_remaining <= 0.0:
		state = "failed"
		fail_reason = "time"
		return true
	return false

func compute_stars():
	var par3 = int(current_level.get("par3", current_level.get("optimalMoves", moves)))
	var par2 = int(current_level.get("par2", int(ceil(par3 * 1.45))))
	if moves <= par3 + 1:
		return 3
	if moves <= par2 + 1:
		return 2
	return 1

func finalize_win():
	var stars = compute_stars()
	var base = int(current_level.get("rewardCoins", 60))
	var bonus = 40 if stars == 3 else (20 if stars == 2 else 5)
	var coins = int(max(15, round((base + bonus) * float(active_mode["coin_mult"]))))
	SaveManager.record_win(active_mode["id"], int(current_level["id"]), moves, stars, coins)
	state = "won"
	return {"stars": stars, "coins": coins, "moves": moves, "par": max(1, int(current_level.get("optimalMoves", 2)) - 1)}

# Compact exact BFS Hint Solver
func solve_hint(max_states = 18000):
	if current_level == null:
		return null
	var G = int(current_level.get("gridSize", 6))
	var exit_row = int(current_level.get("exitRow", 2))
	var n = vehicles.size()
	var is_h = []
	var lens = []
	var fixed = []
	var ids = []
	var start = []
	var t_idx = -1
	for i in range(n):
		var v = vehicles[i]
		ids.append(v["id"])
		var h = (v["dir"] == "H")
		is_h.append(h)
		lens.append(int(v["len"]))
		fixed.append(int(v["y"]) if h else int(v["x"]))
		start.append(int(v["x"]) if h else int(v["y"]))
		if v.get("isTarget", false):
			t_idx = i
	if t_idx == -1:
		return null

	var visited = {}
	var start_key = str(start)
	visited[start_key] = true
	var q_state = [start]
	var q_fi = [-1]
	var q_fp = [-1]
	var head = 0
	var occ = []
	occ.resize(G * G)

	while head < q_state.size() and head < max_states:
		var st = q_state[head]
		var fi = q_fi[head]
		var fp = q_fp[head]
		head += 1

		for idx in range(G * G):
			occ[idx] = 0
		for i in range(n):
			var p = st[i]
			var f = fixed[i]
			var L = lens[i]
			if is_h[i]:
				for k in range(L):
					occ[f * G + p + k] = 1
			else:
				for k in range(L):
					occ[(p + k) * G + f] = 1

		var clear = true
		for x in range(st[t_idx] + lens[t_idx], G):
			if occ[exit_row * G + x] != 0:
				clear = false
				break
		if clear:
			var mi = t_idx if fi == -1 else fi
			var mp = (G - lens[t_idx]) if fi == -1 else fp
			return {
				"id": ids[mi],
				"to_x": mp if is_h[mi] else fixed[mi],
				"to_y": fixed[mi] if is_h[mi] else mp
			}

		for i in range(n):
			var p = st[i]
			var f = fixed[i]
			var L = lens[i]
			if is_h[i]:
				var np = p - 1
				while np >= 0 and occ[f * G + np] == 0:
					var ns = st.duplicate()
					ns[i] = np
					var key = str(ns)
					if not visited.has(key):
						visited[key] = true
						q_state.append(ns)
						q_fi.append(i if fi == -1 else fi)
						q_fp.append(np if fi == -1 else fp)
					np -= 1
				np = p + 1
				while np + L <= G and occ[f * G + np + L - 1] == 0:
					var ns2 = st.duplicate()
					ns2[i] = np
					var key2 = str(ns2)
					if not visited.has(key2):
						visited[key2] = true
						q_state.append(ns2)
						q_fi.append(i if fi == -1 else fi)
						q_fp.append(np if fi == -1 else fp)
					np += 1
			else:
				var np3 = p - 1
				while np3 >= 0 and occ[np3 * G + f] == 0:
					var ns3 = st.duplicate()
					ns3[i] = np3
					var key3 = str(ns3)
					if not visited.has(key3):
						visited[key3] = true
						q_state.append(ns3)
						q_fi.append(i if fi == -1 else fi)
						q_fp.append(np3 if fi == -1 else fp)
					np3 -= 1
				np3 = p + 1
				while np3 + L <= G and occ[(np3 + L - 1) * G + f] == 0:
					var ns4 = st.duplicate()
					ns4[i] = np3
					var key4 = str(ns4)
					if not visited.has(key4):
						visited[key4] = true
						q_state.append(ns4)
						q_fi.append(i if fi == -1 else fi)
						q_fp.append(np3 if fi == -1 else fp)
					np3 += 1
	return null
