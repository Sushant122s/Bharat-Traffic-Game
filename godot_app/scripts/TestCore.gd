extends SceneTree
# Headless verification script for Bharat Traffic Escape (Godot 3.6.3 LTS)

func _init():
	print("=== BTE GODOT HEADLESS VERIFICATION ===")
	var failures = 0

	# 1. Load PuzzleCore directly (no dependency on autoload scene nodes)
	var PuzzleCoreScript = load("res://scripts/PuzzleCore.gd")
	var core = PuzzleCoreScript.new()
	if not core.load_levels_json("res://data/levels.json"):
		print("FAIL: Could not load levels.json")
		quit(1)
		return
	print("OK: Loaded %d levels" % core.all_levels.size())
	if core.all_levels.size() != 150:
		print("FAIL: Expected 150 levels, got %d" % core.all_levels.size())
		failures += 1

	# 2. Validate ALL 150 levels geometry & bounds
	for lv in core.all_levels:
		var G = int(lv.get("gridSize", 6))
		var occ = {}
		var has_hero = false
		var exit_row = int(lv.get("exitRow", 2))
		for v in lv["vehicles"]:
			var vid = str(v["id"])
			var vx = int(v["x"])
			var vy = int(v["y"])
			var L = int(v["len"])
			if v.get("isTarget", false):
				has_hero = true
				if vy != exit_row or v["dir"] != "H":
					print("FAIL: L%s hero misaligned" % str(lv["id"]))
					failures += 1
			for k in range(L):
				var cx = vx + (k if v["dir"] == "H" else 0)
				var cy = vy + (k if v["dir"] == "V" else 0)
				if cx < 0 or cx >= G or cy < 0 or cy >= G:
					print("FAIL: L%s %s out of bounds (%d,%d)" % [str(lv["id"]), vid, cx, cy])
					failures += 1
				var key = "%d,%d" % [cx, cy]
				if occ.has(key):
					print("FAIL: L%s overlap at %s (%s & %s)" % [str(lv["id"]), key, occ[key], vid])
					failures += 1
				occ[key] = vid
		if not has_hero:
			print("FAIL: L%s missing hero" % str(lv["id"]))
			failures += 1
	print("OK: All 150 levels validated (failures=%d)" % failures)

	# 3. Validate 5 modes + Phatak fairness + Signal gate
	for m in PuzzleCoreScript.MODES:
		if not core.start_stage(m["id"], 1):
			print("FAIL: Mode %s stage 1 failed" % m["id"])
			failures += 1
		else:
			print("OK: Mode %s L1 '%s' opt=%d limit=%d" % [m["id"], core.current_level["name"], int(core.current_level["optimalMoves"]), core.move_limit])

	core.start_stage("classic", 10)
	if not core.has_phatak or core.move_limit < int(core.current_level["optimalMoves"]) + 3:
		print("FAIL: L10 Phatak fairness check failed (has=%s limit=%d opt=%d)" % [str(core.has_phatak), core.move_limit, int(core.current_level["optimalMoves"])])
		failures += 1
	else:
		print("OK: L10 Phatak fairness verified (limit=%d opt=%d)" % [core.move_limit, int(core.current_level["optimalMoves"])])

	core.start_stage("emergency", 5)
	if core.signal_open or not core.has_phatak:
		print("FAIL: Emergency L5 signal/phatak check failed")
		failures += 1
	else:
		core.toggle_signal()
		if not core.signal_open:
			print("FAIL: Emergency L5 signal toggle failed")
			failures += 1
		else:
			print("OK: Emergency L5 signal & phatak verified")

	# 4. Validate BFS hint solver on L1, L10, L25, L50
	for lid in [1, 10, 25, 50]:
		core.start_stage("classic", lid)
		var h = core.solve_hint(20000)
		if h == null:
			print("WARN: BFS hint hit limit on L%d" % lid)
		else:
			print("OK: BFS hint L%d -> slide %s to (%d,%d)" % [lid, str(h["id"]), int(h["to_x"]), int(h["to_y"])])

	# 5. Validate all 7 Blender GLB models & inspect material names
	var models = [
		"car_sedan.glb", "car_suv.glb", "vehicle_auto.glb",
		"vehicle_bus.glb", "vehicle_truck.glb", "vehicle_ambulance.glb", "vehicle_tractor.glb"
	]
	for mn in models:
		var path = "res://models/" + mn
		var packed = load(path)
		if packed == null:
			print("FAIL: Could not load %s" % path)
			failures += 1
			continue
		var inst = packed.instance()
		var mats = {}
		_collect_mats(inst, mats)
		var names = mats.keys()
		names.sort()
		print("OK: %s mats=%s" % [mn, str(names)])
		inst.free()

	# 6. Validate SaveManager logic, Garage skin & power-ups in memory
	var SaveScript = load("res://scripts/SaveManager.gd")
	var sm = SaveScript.new()
	sm.data = sm.default_save()
	var prev_unlocked = int(sm.data["unlocked_level"])
	if prev_unlocked != 1 or int(sm.data["coins"]) != 120 or int(sm.data["crane_lifts"]) != 2 or int(sm.data["free_greens"]) != 2:
		print("FAIL: SaveManager default_save unexpected state")
		failures += 1
	else:
		print("OK: SaveManager default_save verified (unlocked=1 coins=120 crane=2 green=2)")
	sm.free()

	# 6b. Validate Crane Lift & Free Green power-ups
	core.start_stage("emergency", 5)
	var pre_n = core.vehicles.size()
	var non_hero = ""
	for v in core.vehicles:
		if not bool(v.get("isTarget", false)):
			non_hero = str(v["id"])
			break
	var lr = core.crane_lift_vehicle(non_hero)
	if not lr.get("lifted", false) or core.vehicles.size() != pre_n - 1:
		print("FAIL: crane_lift_vehicle failed")
		failures += 1
	else:
		print("OK: crane_lift_vehicle removed %s (%d->%d)" % [non_hero, pre_n, core.vehicles.size()])
	var gr = core.use_free_green()
	if not core.signal_open or not core.phatak_open or not gr.get("changed", false):
		print("FAIL: use_free_green failed")
		failures += 1
	else:
		print("OK: use_free_green opened signal & phatak")

	# 6c. Verify all SFX .ogg imports are non-looping (critical audio toggle fix!)
	var sfx_files = [
		"sfx_click.ogg", "sfx_bump.ogg", "sfx_coin.ogg", "sfx_win.ogg", "sfx_fail.ogg",
		"sfx_unlock.ogg", "sfx_horn_car.ogg", "sfx_horn_truck.ogg", "sfx_horn_auto.ogg", "sfx_siren.ogg"
	]
	for sf in sfx_files:
		var imp = File.new()
		if imp.open("res://audio/" + sf + ".import", File.READ) == OK:
			var itxt = imp.get_as_text()
			imp.close()
			if "loop=true" in itxt:
				print("FAIL: SFX %s still has loop=true!" % sf)
				failures += 1
	print("OK: Checked %d SFX import loop flags" % sfx_files.size())

	# 6d. Validate RewardsData, SpinWheel & SaveManager v8.0.0 progression
	var RewardsScript = load("res://scripts/Rewards.gd")
	if RewardsScript == null or RewardsScript.GARAGE_CATALOG.size() != 12 or RewardsScript.SPIN_SLICES.size() != 8 or RewardsScript.DAILY_REWARDS.size() != 7 or RewardsScript.ACHIEVEMENTS.size() != 8:
		print("FAIL: Rewards.gd catalog size mismatch")
		failures += 1
	else:
		var rk = RewardsScript.get_rank_info(300)
		print("OK: Rewards.gd verified (12 garage, 8 slices, 7 daily, 8 ach, 300xp='%s')" % str(rk["title"]))

	var SpinScript = load("res://scripts/SpinWheel.gd")
	if SpinScript == null:
		print("FAIL: Could not load SpinWheel.gd")
		failures += 1
	else:
		print("OK: SpinWheel.gd loaded cleanly")

	var sm8 = SaveScript.new()
	sm8.data = sm8.default_save()
	var d_res = sm8.claim_daily_reward("2026-12-31", RewardsScript.DAILY_REWARDS[0])
	var s_res = sm8.apply_spin_reward("2026-12-31", true, RewardsScript.SPIN_SLICES[0])
	var a_ok = sm8.claim_achievement("first_win", 50)
	if not d_res.get("ok", false) or sm8.can_claim_daily("2026-12-31") or not s_res.get("ok", false) or sm8.can_free_spin("2026-12-31") or not a_ok:
		print("FAIL: SaveManager v8.0.0 daily/spin/achievement check failed")
		failures += 1
	else:
		print("OK: SaveManager v8.0.0 daily/spin/achievement verified (coins=%d xp=%d spins=%d)" % [int(sm8.data["coins"]), int(sm8.data["xp"]), int(sm8.data["stats"]["total_spins"])])
	sm8.free()
	var td = Directory.new()
	td.remove("user://bte_save_v1.json")
	td.remove("user://bte_save_v1.json.bak")
	td.remove("user://bte_save_v1.json.tmp")

	# 6e. Verify File.get_sha256 works in Godot 3.6.3
	var hf = File.new()
	var h_val = hf.get_sha256("res://data/levels.json")
	if h_val.length() != 64:
		print("FAIL: File.get_sha256 returned unexpected value: %s" % str(h_val))
		failures += 1
	else:
		print("OK: File.get_sha256 verified (%s...)" % h_val.substr(0, 12))

	# 6f. Verify all 25 supersampled UI icons exist
	var ui_icons = [
		"ic_coin.png", "ic_star.png", "ic_wheel.png", "ic_gift.png", "ic_trophy.png",
		"ic_car.png", "ic_gear.png", "ic_crown.png", "ic_sound_on.png", "ic_sound_off.png",
		"ic_play.png", "ic_pause.png", "ic_back.png", "ic_undo.png", "ic_reset.png",
		"ic_horn.png", "ic_hint.png", "ic_crane.png", "ic_signal.png", "ic_flame.png",
		"ic_clock.png", "ic_rescue.png", "ic_rain.png", "ic_update.png", "ic_lock.png"
	]
	for ic in ui_icons:
		if not ResourceLoader.exists("res://ui/icons/" + ic):
			print("FAIL: Missing icon res://ui/icons/%s" % ic)
			failures += 1
	print("OK: Checked %d UI icons presence" % ui_icons.size())

	# 7. Validate Main.tscn parses & loads cleanly
	var main_packed = load("res://scenes/Main.tscn")
	if main_packed == null:
		print("FAIL: Could not load res://scenes/Main.tscn")
		failures += 1
	else:
		print("OK: res://scenes/Main.tscn loaded cleanly")

	# 8. Check key textures & fonts exist as loadable resources
	for res_p in [
		"res://ui/title_emblem.png",
		"res://ui/play_btn_bg.png",
		"res://ui/menu_top_fade.png",
		"res://ui/menu_bot_fade.png",
		"res://ui/fonts/Poppins-Bold.ttf",
		"res://ui/fonts/Poppins-SemiBold.ttf",
		"res://ui/fonts/Poppins-Medium.ttf",
		"res://textures/asphalt_tile_day.png",
		"res://textures/asphalt_tile_normal.png",
		"res://textures/asphalt_tile_rain.png",
		"res://textures/plaza_pavers_albedo.png",
		"res://textures/terrain_grass.png",
		"res://textures/bldg_indian_bazaar_1.png",
		"res://textures/bldg_indian_bazaar_2.png",
		"res://textures/bldg_indian_bazaar_3.png",
		"res://textures/bldg_festival_night.png",
		"res://textures/bldg_village_cottage.png"
	]:
		if not ResourceLoader.exists(res_p):
			print("FAIL: Missing resource %s" % res_p)
			failures += 1
	print("OK: Core fonts/textures presence checked")

	print("=== TOTAL FAILURES: %d ===" % failures)
	quit(failures)

func _collect_mats(node, mats):
	if node is MeshInstance and node.mesh:
		for s in range(node.mesh.get_surface_count()):
			var m = node.get_active_material(s)
			if m:
				mats[m.resource_name] = true
	for c in node.get_children():
		_collect_mats(c, mats)
