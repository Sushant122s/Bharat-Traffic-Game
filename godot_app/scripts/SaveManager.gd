extends Node
# Crash-safe atomic local SaveManager with backup (.bak) recovery & strict per-mode progression.

const SAVE_PATH = "user://bte_save_v1.json"
const BAK_PATH = "user://bte_save_v1.json.bak"
const TMP_PATH = "user://bte_save_v1.json.tmp"

var data = {}

func _ready():
	load_save()

func default_save():
	return {
		"schema": 1,
		"coins": 120,
		"free_hints": 3,
		"crane_lifts": 2,
		"free_greens": 2,
		"selected_skin": "saffron",
		"unlocked_skins": ["saffron"],
		"unlocked_level": 1,
		"completed_levels": {},
		"mode_progress": {
			"extreme": {"unlocked": 1, "completed": {}},
			"time_attack": {"unlocked": 1, "completed": {}},
			"emergency": {"unlocked": 1, "completed": {}},
			"monsoon_night": {"unlocked": 1, "completed": {}}
		},
		"xp": 0,
		"daily_streak": 0,
		"last_daily_date": "",
		"last_free_spin_date": "",
		"claimed_achievements": [],
		"settings": {
			"music_enabled": true,
			"music_volume": 0.45,
			"sfx_enabled": true,
			"sfx_volume": 0.85,
			"language": "en",
			"quality": "medium"
		},
		"stats": {
			"total_moves": 0,
			"total_wins": 0,
			"total_coins": 120,
			"total_spins": 0
		}
	}

func can_claim_daily(today):
	return str(data.get("last_daily_date", "")) != today

func claim_daily_reward(today, reward_info):
	if not can_claim_daily(today):
		return {"ok": false}
	var streak = int(data.get("daily_streak", 0))
	streak = (streak % 7) + 1
	data["daily_streak"] = streak
	data["last_daily_date"] = today
	data["coins"] = int(data.get("coins", 0)) + int(reward_info["coins"])
	data["stats"]["total_coins"] = int(data["stats"].get("total_coins", 0)) + int(reward_info["coins"])
	data["crane_lifts"] = int(data.get("crane_lifts", 0)) + int(reward_info["crane"])
	data["free_greens"] = int(data.get("free_greens", 0)) + int(reward_info["green"])
	data["xp"] = int(data.get("xp", 0)) + 40
	save_data()
	return {"ok": true, "day": streak}

func can_free_spin(today):
	return str(data.get("last_free_spin_date", "")) != today

func apply_spin_reward(today, is_free, slice_info):
	if is_free:
		data["last_free_spin_date"] = today
	else:
		var c = int(data.get("coins", 0))
		if c < 50:
			return {"ok": false}
		data["coins"] = c - 50
	data["coins"] = int(data.get("coins", 0)) + int(slice_info["coins"])
	data["stats"]["total_coins"] = int(data["stats"].get("total_coins", 0)) + int(slice_info["coins"])
	data["crane_lifts"] = int(data.get("crane_lifts", 0)) + int(slice_info["crane"])
	data["free_greens"] = int(data.get("free_greens", 0)) + int(slice_info["green"])
	data["stats"]["total_spins"] = int(data["stats"].get("total_spins", 0)) + 1
	data["xp"] = int(data.get("xp", 0)) + 25
	save_data()
	return {"ok": true}

func get_achievement_progress(stat_key):
	if stat_key == "wins":
		return int(data.get("stats", {}).get("total_wins", 0))
	elif stat_key == "moves":
		return int(data.get("stats", {}).get("total_moves", 0))
	elif stat_key == "stars":
		return get_total_stars()
	elif stat_key == "coins":
		return int(data.get("stats", {}).get("total_coins", 0))
	elif stat_key == "skins":
		return data.get("unlocked_skins", ["saffron"]).size()
	elif stat_key == "spins":
		return int(data.get("stats", {}).get("total_spins", 0))
	return 0

func claim_achievement(ach_id, reward_coins):
	var claimed = data.get("claimed_achievements", [])
	if ach_id in claimed:
		return false
	claimed.append(ach_id)
	data["claimed_achievements"] = claimed
	data["coins"] = int(data.get("coins", 0)) + int(reward_coins)
	data["stats"]["total_coins"] = int(data["stats"].get("total_coins", 0)) + int(reward_coins)
	data["xp"] = int(data.get("xp", 0)) + 60
	save_data()
	return true

func select_or_buy_skin(skin_id, cost):
	var unlocked = data.get("unlocked_skins", ["saffron"])
	if skin_id in unlocked:
		data["selected_skin"] = skin_id
		save_data()
		return {"ok": true, "bought": false}
	var coins = int(data.get("coins", 0))
	if coins < cost:
		return {"ok": false, "reason": "coins"}
	data["coins"] = coins - cost
	unlocked.append(skin_id)
	data["unlocked_skins"] = unlocked
	data["selected_skin"] = skin_id
	save_data()
	return {"ok": true, "bought": true}

func consume_powerup(key):
	var cur = int(data.get(key, 0))
	if cur <= 0:
		return false
	data[key] = cur - 1
	save_data()
	return true

func load_save():
	var loaded = _read_json(SAVE_PATH)
	if loaded == null:
		loaded = _read_json(BAK_PATH)
	if loaded == null or typeof(loaded) != TYPE_DICTIONARY:
		data = default_save()
		save_data()
		return
	var def = default_save()
	for k in def.keys():
		if not loaded.has(k):
			loaded[k] = def[k]
	# Ensure strict progression cannot skip locked stages
	var cl = loaded.get("completed_levels", {})
	var u = 1
	while u < 150 and cl.has(str(u)):
		u += 1
	loaded["unlocked_level"] = u
	for mid in ["extreme", "time_attack", "emergency", "monsoon_night"]:
		if not loaded["mode_progress"].has(mid):
			loaded["mode_progress"][mid] = {"unlocked": 1, "completed": {}}
		var mc = loaded["mode_progress"][mid].get("completed", {})
		var mu = 1
		while mu < 30 and mc.has(str(mu)):
			mu += 1
		loaded["mode_progress"][mid]["unlocked"] = mu
	data = loaded

func save_data():
	var json_str = JSON.print(data)
	var f = File.new()
	if f.open(TMP_PATH, File.WRITE) == OK:
		f.store_string(json_str)
		f.close()
	var dir = Directory.new()
	if dir.file_exists(SAVE_PATH):
		dir.copy(SAVE_PATH, BAK_PATH)
	var err = dir.rename(TMP_PATH, SAVE_PATH)
	if err != OK:
		var f2 = File.new()
		if f2.open(SAVE_PATH, File.WRITE) == OK:
			f2.store_string(json_str)
			f2.close()

func _read_json(path):
	var f = File.new()
	if not f.file_exists(path):
		return null
	if f.open(path, File.READ) != OK:
		return null
	var txt = f.get_as_text()
	f.close()
	var res = JSON.parse(txt)
	if res.error != OK:
		return null
	return res.result

func get_total_stars():
	var total = 0
	var cl = data.get("completed_levels", {})
	for k in cl.keys():
		total += int(cl[k].get("stars", 0))
	return total

func get_mode_progress(mode_id):
	if mode_id == "classic" or mode_id == "":
		return {
			"unlocked": int(data.get("unlocked_level", 1)),
			"completed": data.get("completed_levels", {}),
			"total": 150
		}
	var mp = data["mode_progress"].get(mode_id, {"unlocked": 1, "completed": {}})
	return {
		"unlocked": int(mp.get("unlocked", 1)),
		"completed": mp.get("completed", {}),
		"total": 30
	}

func record_win(mode_id, level_id, moves, stars, coins_earned):
	var key = str(level_id)
	data["coins"] = int(data.get("coins", 0)) + coins_earned
	data["xp"] = int(data.get("xp", 0)) + 55 + stars * 20
	data["stats"]["total_wins"] = int(data["stats"].get("total_wins", 0)) + 1
	data["stats"]["total_coins"] = int(data["stats"].get("total_coins", 0)) + coins_earned
	if mode_id == "classic":
		var cl = data["completed_levels"]
		var prev = cl.get(key, null)
		cl[key] = {
			"stars": max(stars, int(prev["stars"]) if prev else 0),
			"best_moves": min(moves, int(prev["best_moves"]) if prev else moves)
		}
		var u = 1
		while u < 150 and cl.has(str(u)):
			u += 1
		data["unlocked_level"] = u
	else:
		var mp = data["mode_progress"][mode_id]
		var prev2 = mp["completed"].get(key, null)
		mp["completed"][key] = {
			"stars": max(stars, int(prev2["stars"]) if prev2 else 0),
			"best_moves": min(moves, int(prev2["best_moves"]) if prev2 else moves)
		}
		var mu = 1
		while mu < 30 and mp["completed"].has(str(mu)):
			mu += 1
		mp["unlocked"] = mu
	save_data()
