extends Spatial
# Bharat Traffic Escape — Native Godot 3.6.3 LTS (v8.0.0 Complete Showcase Edition)
# Features:
# - Live 3D Showroom Garage Turntable (12 vehicles/paints across 7 Blender 5.3 .glb models)
# - Custom-drawn 8-slice rotating Lucky Spin Wheel + 7-Day Daily Rewards + 8 Achievements + XP Ranks
# - 25 supersampled anti-aliased icons wired across Menu, Modes, HUD, Power-ups & Modals
# - Fixed non-looping SFX + instant Music/SFX bus mute toggles (Settings & Pause)
# - Real in-app Update Modal with live download progress bar & SHA-256 verification
# - 150 BFS-verified levels, 5 isolated modes, Railway Phatak & Signal gates, Crane Lift, Free Green

const PuzzleCoreScript = preload("res://scripts/PuzzleCore.gd")
const RewardsData = preload("res://scripts/Rewards.gd")
const SpinWheelScript = preload("res://scripts/SpinWheel.gd")

const APP_VERSION_NAME = "8.3.0"
const APP_VERSION_CODE = 33
const UPDATE_MANIFEST_URL = "https://raw.githubusercontent.com/Sushant122s/Bharat-Traffic-Game/main/releases/latest.json"

const CELL = 1.28
const GRID = 6
const HALF = (GRID * CELL) / 2.0
const GARAGE_ORIGIN = Vector3(64.0, 0.0, 0.0)

# Design System Tokens
const COL_BG = Color("#070c16")
const COL_CARD = Color("#0e1729")
const COL_CARD_HI = Color("#16233b")
const COL_CARD_DEEP = Color("#0a1120")
const COL_GOLD = Color("#f5b942")
const COL_GOLD_SOFT = Color("#fde68a")
const COL_TEXT_DIM = Color("#94a3b8")
const COL_SAFFRON = Color("#f97316")
const COL_GREEN = Color("#10b981")
const COL_GREEN_BG = Color("#065f46")
const COL_RED = Color("#ef4444")
const COL_RED_BG = Color("#7f1d1d")
const COL_CYAN = Color("#38bdf8")

const MODEL_MAP = {
	"hero": "res://models/car_sedan.glb",
	"sedan": "res://models/car_sedan.glb",
	"hatch": "res://models/car_sedan.glb",
	"ev_car": "res://models/car_sedan.glb",
	"suv": "res://models/car_suv.glb",
	"premium_suv": "res://models/car_suv.glb",
	"police": "res://models/car_suv.glb",
	"auto": "res://models/vehicle_auto.glb",
	"e_rickshaw": "res://models/vehicle_auto.glb",
	"bus": "res://models/vehicle_bus.glb",
	"school_bus": "res://models/vehicle_bus.glb",
	"truck": "res://models/vehicle_truck.glb",
	"mini_truck": "res://models/vehicle_truck.glb",
	"fire_engine": "res://models/vehicle_truck.glb",
	"van": "res://models/vehicle_ambulance.glb",
	"ambulance": "res://models/vehicle_ambulance.glb",
	"tractor": "res://models/vehicle_tractor.glb",
	"bike": "res://models/vehicle_auto.glb",
	"scooter": "res://models/vehicle_auto.glb"
}

const SHOP_SIGNS = [
	"res://textures/signs/sign_bakery.png",
	"res://textures/signs/sign_utsav.png",
	"res://textures/signs/sign_medical.png",
	"res://textures/signs/sign_gupta.png",
	"res://textures/signs/sign_sweets.png"
]

const BLDG_DAY_TEX = [
	"res://textures/bldg_indian_bazaar_1.png",
	"res://textures/bldg_indian_bazaar_2.png",
	"res://textures/bldg_indian_bazaar_3.png",
	"res://textures/bldg_glass_modern.png"
]

const BLDG_NIGHT_TEX = [
	"res://textures/bldg_festival_night.png",
	"res://textures/bldg_glass_night.png",
	"res://textures/bldg_indian_bazaar_1.png",
	"res://textures/bldg_indian_bazaar_2.png"
]

const MODE_META = {
	"classic": {"icon": "res://ui/icons/ic_car.png", "en_sub": "150 stages • Easy to Master • Relaxed puzzles", "hi_sub": "150 levels • Easy se Master tak", "tag": "1x COINS"},
	"extreme": {"icon": "res://ui/icons/ic_flame.png", "en_sub": "30 tight jams • Optimal +1 moves • High skill", "hi_sub": "30 mushkil jams • Tight moves", "tag": "3x COINS"},
	"time_attack": {"icon": "res://ui/icons/ic_clock.png", "en_sub": "30 speed runs • Beat the countdown timer", "hi_sub": "30 fast levels • Timer challenge", "tag": "2x COINS"},
	"emergency": {"icon": "res://ui/icons/ic_rescue.png", "en_sub": "30 rescue missions • Red Signal & Phatak gates", "hi_sub": "30 rescue • Siren, Signal, Phatak", "tag": "2.2x COINS"},
	"monsoon_night": {"icon": "res://ui/icons/ic_rain.png", "en_sub": "30 night & rain stages • Wet reflections & glow", "hi_sub": "30 raat aur baarish ke levels", "tag": "2x COINS"}
}

const ENV_THEME = {
	"indian_city": {"sky_tex": "res://textures/sky_day.jpg", "road_alb": "res://textures/asphalt_tile_day.png", "sky": Color("#3b82f6"), "horizon": Color("#fde68a"), "fog": Color("#cfc5b2"), "ground": Color("#466e40"), "sun": Color("#fff5d6"), "sun_i": 1.08, "amb": Color("#cbd5e1"), "amb_i": 0.52, "exposure": 0.98, "curb": Color("#f59e0b"), "road": Color("#e5e7eb"), "road_rough": 0.88, "road_metal": 0.04, "night": false, "rain": false, "village": false, "festival": false},
	"mumbai_city": {"sky_tex": "res://textures/sky_day.jpg", "road_alb": "res://textures/asphalt_tile_day.png", "sky": Color("#0284c7"), "horizon": Color("#fed7aa"), "fog": Color("#d0bfa9"), "ground": Color("#435061"), "sun": Color("#ffedd5"), "sun_i": 1.06, "amb": Color("#cbd5e1"), "amb_i": 0.52, "exposure": 0.98, "curb": Color("#facc15"), "road": Color("#e2e8f0"), "road_rough": 0.86, "road_metal": 0.05, "night": false, "rain": false, "village": false, "festival": false},
	"delhi_city": {"sky_tex": "res://textures/sky_day.jpg", "road_alb": "res://textures/asphalt_tile_day.png", "sky": Color("#2563eb"), "horizon": Color("#fef08a"), "fog": Color("#cbd9ea"), "ground": Color("#4c7947"), "sun": Color("#fffbeb"), "sun_i": 1.08, "amb": Color("#dbeafe"), "amb_i": 0.54, "exposure": 0.98, "curb": Color("#16a34a"), "road": Color("#e5e7eb"), "road_rough": 0.88, "road_metal": 0.04, "night": false, "rain": false, "village": false, "festival": false},
	"highway": {"sky_tex": "res://textures/sky_sunset.jpg", "road_alb": "res://textures/asphalt_tile_highway.png", "sky": Color("#3730a3"), "horizon": Color("#fb923c"), "fog": Color("#c99978"), "ground": Color("#8e7245"), "sun": Color("#fdba74"), "sun_i": 1.10, "amb": Color("#fed7aa"), "amb_i": 0.50, "exposure": 0.98, "curb": Color("#facc15"), "road": Color("#e2e8f0"), "road_rough": 0.84, "road_metal": 0.05, "night": false, "rain": false, "village": false, "festival": false},
	"indian_village": {"sky_tex": "res://textures/sky_day.jpg", "road_alb": "res://textures/asphalt_tile_village.png", "sky": Color("#38bdf8"), "horizon": Color("#fef3c7"), "fog": Color("#c6d9c9"), "ground": Color("#558227"), "sun": Color("#fef9c3"), "sun_i": 1.08, "amb": Color("#e0f2fe"), "amb_i": 0.54, "exposure": 0.99, "curb": Color("#b45309"), "road": Color("#e5e7eb"), "road_rough": 0.90, "road_metal": 0.02, "night": false, "rain": false, "village": true, "festival": false},
	"rainy_city": {"sky_tex": "res://textures/sky_rain.jpg", "road_alb": "res://textures/asphalt_tile_rain.png", "sky": Color("#0f2238"), "horizon": Color("#4b6782"), "fog": Color("#1b2e44"), "ground": Color("#192634"), "sun": Color("#cbd5e1"), "sun_i": 1.04, "amb": Color("#94a3b8"), "amb_i": 0.62, "exposure": 1.04, "curb": Color("#38bdf8"), "road": Color("#cbd5e1"), "road_rough": 0.28, "road_metal": 0.22, "night": true, "rain": true, "village": false, "festival": false},
	"coastal_night": {"sky_tex": "res://textures/sky_night.jpg", "road_alb": "res://textures/asphalt_tile_night.png", "sky": Color("#070e26"), "horizon": Color("#1e3a6e"), "fog": Color("#0c1832"), "ground": Color("#0c1730"), "sun": Color("#cbd5e1"), "sun_i": 1.00, "amb": Color("#94a3b8"), "amb_i": 0.60, "exposure": 1.05, "curb": Color("#38bdf8"), "road": Color("#cbd5e1"), "road_rough": 0.36, "road_metal": 0.20, "night": true, "rain": false, "village": false, "festival": false},
	"festival_city": {"sky_tex": "res://textures/sky_festival.jpg", "road_alb": "res://textures/asphalt_tile_night.png", "sky": Color("#240b36"), "horizon": Color("#c2410c"), "fog": Color("#3f1612"), "ground": Color("#241932"), "sun": Color("#fde68a"), "sun_i": 1.04, "amb": Color("#e2e8f0"), "amb_i": 0.54, "exposure": 1.02, "curb": Color("#f97316"), "road": Color("#cbd5e1"), "road_rough": 0.44, "road_metal": 0.16, "night": true, "rain": false, "village": false, "festival": true}
}

const I18N = {
	"en": {
		"title_sub": "TRAFFIC ESCAPE", "play_now": "PLAY NOW", "classic_150": "Classic • 150 Levels",
		"spin": "Spin", "daily": "Daily", "garage": "Garage", "awards": "Awards",
		"select_mode": "GAME MODES", "back_menu": "Back to Menu", "back_modes": "Back to Modes", "back": "Done",
		"undo": "Undo", "reset": "Reset", "horn": "Horn", "hint": "Hint", "crane": "Crane", "free_green": "Free Green",
		"paused": "PAUSED", "resume": "Resume Game", "restart": "Restart Level", "main_menu": "Main Menu",
		"road_cleared": "ROAD CLEARED!", "level_failed": "OUT OF LUCK!", "fail_moves": "You ran out of moves.", "fail_time": "Time ran out!",
		"retry": "Try Again", "next_level": "Next Level", "replay": "Replay", "settings": "SETTINGS",
		"music": "Music", "sfx": "Sound FX", "on": "ON", "off": "OFF", "lang_btn": "Language: English",
		"check_update": "Check for Update", "checking_update": "Checking for updates...",
		"up_to_date": "Latest version installed (v8.3.0)!", "update_err": "Could not check updates. Check internet.",
		"garage_title": "3D SHOWROOM", "equipped": "EQUIPPED", "use": "EQUIP", "buy": "BUY",
		"spin_title": "LUCKY WHEEL", "daily_title": "DAILY REWARDS", "awards_title": "TROPHIES & STATS",
		"free_spin": "FREE SPIN!", "paid_spin": "SPIN • ₹50", "claim": "CLAIM", "claimed": "CLAIMED",
		"crane_tip": "Tap any blocking vehicle to lift!", "crane_empty": "No Crane Lifts left!", "crane_cancel": "Crane cancelled.",
		"crane_hero": "Cannot lift the hero car!", "crane_done": "Vehicle lifted!", "green_empty": "No Free Green left!",
		"green_open": "Signal & Gate are already OPEN!", "green_done": "Signal & Phatak OPEN!", "need_coins": "Not enough coins!",
		"gate_open": "GATE OPEN", "gate_shut": "GATE SHUT", "locked_toast": "Locked! Slide other vehicles first.",
		"phatak_toast_open": "Railway Phatak OPEN!", "phatak_toast_shut": "Railway Phatak CLOSED!",
		"sig_toast_red": "Signal is RED! Tap Signal button.",
		"mode_classic": "Classic Escape", "mode_extreme": "Extreme Jam", "mode_time_attack": "Time Attack",
		"mode_emergency": "Emergency Rescue", "mode_monsoon_night": "Monsoon & Night"
	},
	"hi": {
		"title_sub": "BHARAT • 3D PUZZLE", "play_now": "ABHI KHELEIN", "classic_150": "Classic • 150 Levels",
		"spin": "Spin", "daily": "Daily", "garage": "Garage", "awards": "Trophy",
		"select_mode": "GAME MODES", "back_menu": "Menu Par Wapas", "back_modes": "Modes Par Wapas", "back": "Theek Hai",
		"undo": "Undo", "reset": "Reset", "horn": "Horn", "hint": "Hint", "crane": "Crane", "free_green": "Free Green",
		"paused": "RUKA HUA", "resume": "Jaari Rakhein", "restart": "Phir Se Shuru", "main_menu": "Main Menu",
		"road_cleared": "RAASTA SAAF!", "level_failed": "KOI BAAT NAHI!", "fail_moves": "Moves khatam ho gaye.", "fail_time": "Time khatam ho gaya!",
		"retry": "Dobara Koshish", "next_level": "Agla Level", "replay": "Dobara Khelein", "settings": "SETTINGS",
		"music": "Sangeet", "sfx": "Sound FX", "on": "CHALU", "off": "BAND", "lang_btn": "Bhasha: Hinglish",
		"check_update": "Update Check Karein", "checking_update": "Update check ho raha hai...",
		"up_to_date": "Latest version hai (v8.3.0)!", "update_err": "Update check nahi hua. Internet check karein.",
		"garage_title": "3D SHOWROOM", "equipped": "LAGA HAI", "use": "CHUNEIN", "buy": "KHARIDEIN",
		"spin_title": "LUCKY WHEEL", "daily_title": "DAILY INAM", "awards_title": "TROPHIES & STATS",
		"free_spin": "FREE SPIN!", "paid_spin": "SPIN • ₹50", "claim": "LE LO", "claimed": "MIL GAYA",
		"crane_tip": "Hatane ke liye kisi gaadi par tap karein!", "crane_empty": "Crane Lift khatam!", "crane_cancel": "Crane band kiya.",
		"crane_hero": "Hero car nahi utha sakte!", "crane_done": "Gaadi hata di gayi!", "green_empty": "Free Green khatam!",
		"green_open": "Signal aur Phatak pehle se khule hain!", "green_done": "Signal aur Phatak KHULE!", "need_coins": "Coins kam hain!",
		"gate_open": "PHATAK KHULA", "gate_shut": "PHATAK BAND", "locked_toast": "Locked! Pehle dusri gaadi hilayein.",
		"phatak_toast_open": "Railway Phatak KHULA!", "phatak_toast_shut": "Railway Phatak BAND!",
		"sig_toast_red": "Signal LAAL hai! Signal button dabayein.",
		"mode_classic": "Classic Escape", "mode_extreme": "Extreme Jam", "mode_time_attack": "Time Attack",
		"mode_emergency": "Emergency Rescue", "mode_monsoon_night": "Monsoon & Night"
	}
}

var core = PuzzleCoreScript.new()
var model_cache = {}
var tex_cache = {}
var shadow_tex: ImageTexture = null

var font_title: DynamicFont
var font_subtitle: DynamicFont
var font_head: DynamicFont
var font_card_title: DynamicFont
var font_btn: DynamicFont
var font_btn_sm: DynamicFont
var font_pill: DynamicFont
var font_small: DynamicFont
var font_tiny: DynamicFont

var world_env: WorldEnvironment
var sun_light: DirectionalLight
var fill_light: DirectionalLight
var cam: Camera
var board_root: Spatial
var env_root: Spatial
var vehicles_root: Spatial
var traffic_root: Spatial
var garage_root: Spatial
var garage_turntable: Spatial
var garage_model_holder: Spatial
var rain_fx: CPUParticles
var confetti_fx: CPUParticles

var vehicle_nodes = {}
var outer_traffic = []
var boom_arm: Spatial = null
var sig_red_mat: SpatialMaterial = null
var sig_green_mat: SpatialMaterial = null
var hero_beacon: MeshInstance = null
var hint_group: Spatial = null
var current_env_id = ""
var bump_shake = 0.0

var screen_name = "menu"
var orbit_mode = true
var clock = 0.0
var combo_count = 0
var last_move_time = -10.0

var drag_vid = ""
var drag_bounds = null
var drag_start_world = Vector3.ZERO
var drag_start_grid = Vector2.ZERO
var drag_axis = "H"
var drag_guide: MeshInstance = null
var exit_chevrons = []
var exit_anim_t = -1.0
var exit_start_x = 0.0
var crane_mode = false
var garage_idx = 0
var last_spin_is_free = false

var update_http: HTTPRequest
var download_http: HTTPRequest
var update_manifest = null
var downloading_update = false
var update_apk_verified = false
var bte_updater = null

# UI references
var ui_layer: CanvasLayer
var panel_menu: Control
var panel_modes: Control
var panel_levels: Control
var panel_hud: Control
var panel_win: Control
var panel_fail: Control
var panel_pause: Control
var panel_settings: Control
var panel_garage: Control
var panel_spin: Control
var panel_daily: Control
var panel_awards: Control
var panel_update: Control
var spin_wheel: Control
var levels_mode_id = "classic"
var levels_title_lbl: Label
var levels_sub_lbl: Label
var toast_lbl: Label
var toast_timer = 0.0
var ui_refs = {}

var capture_active = false
var capture_dir = ""
var capture_step = 0
var capture_wait = 0

func _ready():
	_init_fonts()
	core.load_levels_json()
	_build_shadow_texture()
	_setup_world()
	_setup_garage_showroom()
	_setup_ui()

	update_http = HTTPRequest.new()
	update_http.timeout = 12
	add_child(update_http)
	update_http.connect("request_completed", self, "_on_update_manifest_response")

	download_http = HTTPRequest.new()
	download_http.timeout = 180
	download_http.max_redirects = 8
	download_http.download_file = "user://bte-update.apk"
	add_child(download_http)
	download_http.connect("request_completed", self, "_on_update_download_done")

	if Engine.has_singleton("BteUpdater"):
		bte_updater = Engine.get_singleton("BteUpdater")
		if bte_updater.has_signal("status_changed"):
			bte_updater.connect("status_changed", self, "_on_updater_status")
		if bte_updater.has_signal("permission_required"):
			bte_updater.connect("permission_required", self, "_on_updater_permission")
		if bte_updater.has_signal("install_error"):
			bte_updater.connect("install_error", self, "_on_updater_error")

	_load_stage_visuals("classic", 1, true)
	_apply_language()
	_show_screen("menu")

	var env_dir = OS.get_environment("BTE_CAPTURE_DIR")
	if env_dir != "":
		capture_active = true
		capture_dir = env_dir
		capture_step = 0
		capture_wait = 6

func _init_fonts():
	var fd_bold = load("res://ui/fonts/Poppins-Bold.ttf")
	var fd_semi = load("res://ui/fonts/Poppins-SemiBold.ttf")
	var fd_med = load("res://ui/fonts/Poppins-Medium.ttf")

	font_title = _make_font(fd_bold, 64, 4, Color(0.03, 0.06, 0.14, 0.96))
	font_subtitle = _make_font(fd_semi, 18, 2, Color(0.03, 0.06, 0.14, 0.95))
	font_head = _make_font(fd_bold, 27, 0, Color.transparent)
	font_card_title = _make_font(fd_bold, 21, 0, Color.transparent)
	font_btn = _make_font(fd_semi, 19, 0, Color.transparent)
	font_btn_sm = _make_font(fd_semi, 15, 0, Color.transparent)
	font_pill = _make_font(fd_bold, 16, 0, Color.transparent)
	font_small = _make_font(fd_med, 13, 0, Color.transparent)
	font_tiny = _make_font(fd_semi, 12, 0, Color.transparent)

func _make_font(font_data, sz, outline_sz = 0, outline_col = Color.black):
	var f = DynamicFont.new()
	f.font_data = font_data
	f.size = sz
	f.use_filter = true
	f.use_mipmaps = true
	if outline_sz > 0:
		f.outline_size = outline_sz
		f.outline_color = outline_col
	return f

func _tr(key):
	var lang = str(SaveManager.data.get("settings", {}).get("language", "en"))
	if not I18N.has(lang):
		lang = "en"
	return str(I18N[lang].get(key, I18N["en"].get(key, key)))

func _get_selected_entry():
	var sid = str(SaveManager.data.get("selected_skin", "saffron"))
	for e in RewardsData.GARAGE_CATALOG:
		if e["id"] == sid:
			return e
	return RewardsData.GARAGE_CATALOG[0]

func _get_hero_skin_color():
	return Color(_get_selected_entry()["color"])

func _haptic(ms = 18):
	if bool(SaveManager.data.get("settings", {}).get("sfx_enabled", true)):
		Input.vibrate_handheld(ms)

func _load_tex(path):
	if path == "" or path == null:
		return null
	if not tex_cache.has(path):
		if ResourceLoader.exists(path):
			var t = load(path)
			if t is Texture and ("asphalt_tile_" in path or "plaza_pavers_" in path or "terrain_grass" in path):
				t.flags = Texture.FLAG_REPEAT | Texture.FLAG_FILTER | Texture.FLAG_MIPMAPS
			tex_cache[path] = t
		else:
			tex_cache[path] = null
	return tex_cache[path]

func _make_icon(tex_path, sz = 26):
	var tr_node = TextureRect.new()
	tr_node.texture = _load_tex(tex_path)
	tr_node.expand = true
	tr_node.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	tr_node.rect_min_size = Vector2(sz, sz)
	tr_node.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return tr_node

func _build_shadow_texture():
	var S = 64
	var img = Image.new()
	img.create(S, S, false, Image.FORMAT_RGBA8)
	img.lock()
	for y in range(S):
		for x in range(S):
			var dx = (float(x) / (S - 1) - 0.5) * 2.0
			var dy = (float(y) / (S - 1) - 0.5) * 2.0
			var d = sqrt(dx * dx * 0.92 + dy * dy * 1.15)
			var a = clamp((1.0 - d) * 0.85, 0.0, 0.62)
			img.set_pixel(x, y, Color(0.02, 0.03, 0.07, a * a))
	img.unlock()
	shadow_tex = ImageTexture.new()
	shadow_tex.create_from_image(img)

func _setup_world():
	world_env = WorldEnvironment.new()
	var env = Environment.new()
	env.background_mode = Environment.BG_SKY
	env.background_sky = PanoramaSky.new()
	env.background_sky_rotation_degrees = Vector3(0, 35, 0)
	env.tonemap_mode = Environment.TONE_MAPPER_ACES
	env.tonemap_exposure = 1.05
	env.ambient_light_color = Color("#cbd5e1")
	env.ambient_light_energy = 0.62
	env.fog_enabled = true
	env.fog_depth_enabled = true
	env.fog_depth_begin = 20.0
	env.fog_depth_end = 70.0
	env.fog_depth_curve = 1.25
	env.fog_sun_amount = 0.14
	env.glow_enabled = false
	world_env.environment = env
	add_child(world_env)

	sun_light = DirectionalLight.new()
	sun_light.rotation_degrees = Vector3(-48, 36, 0)
	sun_light.light_energy = 1.24
	sun_light.shadow_enabled = true
	sun_light.shadow_bias = 0.25
	sun_light.shadow_color = Color(0.06, 0.10, 0.20)
	sun_light.directional_shadow_mode = DirectionalLight.SHADOW_ORTHOGONAL
	sun_light.directional_shadow_max_distance = 38.0
	add_child(sun_light)

	fill_light = DirectionalLight.new()
	fill_light.rotation_degrees = Vector3(-32, -142, 0)
	fill_light.light_color = Color("#bfdbfe")
	fill_light.light_energy = 0.36
	fill_light.shadow_enabled = false
	add_child(fill_light)

	cam = Camera.new()
	cam.fov = 39.0
	cam.near = 0.5
	cam.far = 140.0
	add_child(cam)
	_position_camera(true)

	env_root = Spatial.new()
	board_root = Spatial.new()
	vehicles_root = Spatial.new()
	traffic_root = Spatial.new()
	add_child(env_root)
	add_child(board_root)
	add_child(vehicles_root)
	add_child(traffic_root)

	rain_fx = CPUParticles.new()
	rain_fx.emitting = false
	rain_fx.amount = 160
	rain_fx.lifetime = 0.62
	rain_fx.emission_shape = CPUParticles.EMISSION_SHAPE_BOX
	rain_fx.emission_box_extents = Vector3(9.5, 0.5, 9.5)
	rain_fx.translation = Vector3(0, 11.0, 0)
	rain_fx.direction = Vector3(-0.16, -1.0, 0.04)
	rain_fx.spread = 2.5
	rain_fx.initial_velocity = 20.0
	rain_fx.gravity = Vector3.ZERO
	var drop_mesh = CubeMesh.new()
	drop_mesh.size = Vector3(0.012, 0.42, 0.012)
	var drop_mat = SpatialMaterial.new()
	drop_mat.flags_unshaded = true
	drop_mat.flags_transparent = true
	drop_mat.albedo_color = Color(0.84, 0.94, 1.0, 0.30)
	drop_mesh.material = drop_mat
	rain_fx.mesh = drop_mesh
	add_child(rain_fx)

	confetti_fx = CPUParticles.new()
	confetti_fx.emitting = false
	confetti_fx.one_shot = true
	confetti_fx.amount = 75
	confetti_fx.lifetime = 1.8
	confetti_fx.explosiveness = 0.86
	confetti_fx.emission_shape = CPUParticles.EMISSION_SHAPE_SPHERE
	confetti_fx.emission_sphere_radius = 1.1
	confetti_fx.translation = Vector3(HALF + 0.8, 2.2, (2 + 0.5) * CELL - HALF)
	confetti_fx.direction = Vector3(-0.2, 1.0, 0.0)
	confetti_fx.spread = 58.0
	confetti_fx.initial_velocity = 7.5
	confetti_fx.gravity = Vector3(0, -9.8, 0)
	var cmesh = CubeMesh.new()
	cmesh.size = Vector3(0.14, 0.04, 0.14)
	var cmat = SpatialMaterial.new()
	cmat.flags_unshaded = true
	cmat.vertex_color_use_as_albedo = true
	cmesh.material = cmat
	confetti_fx.mesh = cmesh
	var grad = Gradient.new()
	grad.colors = PoolColorArray([Color("#fbbf24"), Color("#f97316"), Color("#22c55e"), Color("#38bdf8")])
	grad.offsets = PoolRealArray([0.0, 0.33, 0.66, 1.0])
	confetti_fx.color_ramp = grad
	add_child(confetti_fx)

# ---- LIVE 3D SHOWROOM GARAGE TURNTABLE ----
func _setup_garage_showroom():
	garage_root = Spatial.new()
	garage_root.translation = GARAGE_ORIGIN
	add_child(garage_root)

	# Dark obsidian studio floor
	var fl = MeshInstance.new()
	var fpm = PlaneMesh.new()
	fpm.size = Vector2(28, 28)
	fl.mesh = fpm
	fl.material_override = _make_mat(Color("#09101f"), 0.30, 0.45)
	fl.translation = Vector3(0, -0.22, 0)
	garage_root.add_child(fl)

	# Curved dark backdrop cylinder
	var bg_wall = MeshInstance.new()
	var bgc = CylinderMesh.new()
	bgc.top_radius = 9.0; bgc.bottom_radius = 9.0; bgc.height = 12.0
	bg_wall.mesh = bgc
	var bgm = _make_mat(Color("#1e3a5f"), 0.85, 0.08, Color("#0f294a"), 0.45)
	bgm.params_cull_mode = SpatialMaterial.CULL_FRONT
	bg_wall.material_override = bgm
	bg_wall.translation = Vector3(0, 4.0, 0)
	garage_root.add_child(bg_wall)

	var floor_disc = MeshInstance.new()
	var fdc = CylinderMesh.new()
	fdc.top_radius = 8.8; fdc.bottom_radius = 8.8; fdc.height = 0.08
	floor_disc.mesh = fdc
	floor_disc.material_override = _make_mat(Color("#0c182c"), 0.32, 0.45)
	floor_disc.translation = Vector3(0, -0.28, 0)
	garage_root.add_child(floor_disc)

	# Rotating obsidian-and-gold pedestal turntable
	garage_turntable = Spatial.new()
	garage_root.add_child(garage_turntable)

	var disc = MeshInstance.new()
	var dc = CylinderMesh.new()
	dc.top_radius = 2.15; dc.bottom_radius = 2.35; dc.height = 0.24
	disc.mesh = dc
	disc.material_override = _make_mat(Color("#131f35"), 0.22, 0.62)
	disc.translation = Vector3(0, -0.12, 0)
	garage_turntable.add_child(disc)

	var rim = MeshInstance.new()
	var rc = CylinderMesh.new()
	rc.top_radius = 2.28; rc.bottom_radius = 2.34; rc.height = 0.08
	rim.mesh = rc
	rim.material_override = _make_mat(COL_GOLD, 0.28, 0.78, COL_GOLD, 0.75)
	rim.translation = Vector3(0, -0.04, 0)
	garage_turntable.add_child(rim)

	var inner = MeshInstance.new()
	var ic = CylinderMesh.new()
	ic.top_radius = 2.14; ic.bottom_radius = 2.14; ic.height = 0.09
	inner.mesh = ic
	inner.material_override = _make_mat(Color("#0f172a"), 0.55, 0.25)
	inner.translation = Vector3(0, -0.025, 0)
	garage_turntable.add_child(inner)

	garage_model_holder = Spatial.new()
	garage_turntable.add_child(garage_model_holder)

	# Warm golden key light + cool cyan rim light
	var l1 = OmniLight.new()
	l1.translation = Vector3(2.8, 3.6, 3.2)
	l1.light_color = Color("#fff3c4")
	l1.light_energy = 1.80
	l1.omni_range = 12.0
	garage_root.add_child(l1)

	var l2 = OmniLight.new()
	l2.translation = Vector3(-3.0, 2.4, -2.6)
	l2.light_color = Color("#38bdf8")
	l2.light_energy = 2.4
	l2.omni_range = 14.0
	garage_root.add_child(l2)

	var l3 = OmniLight.new()
	l3.translation = Vector3(0.0, 4.2, -4.2)
	l3.light_color = Color("#2563eb")
	l3.light_energy = 2.0
	l3.omni_range = 16.0
	garage_root.add_child(l3)

func _spawn_garage_preview():
	_clear_children(garage_model_holder)
	var item = RewardsData.GARAGE_CATALOG[garage_idx]
	var vtype = str(item["vtype"])
	var packed = _get_model_scene(vtype)
	if packed:
		var inst = packed.instance()
		var sc = 0.78 if vtype in ["bus", "truck"] else 1.04
		inst.scale = Vector3(sc, sc, sc)
		inst.translation = Vector3(0, 0.025, 0)
		_tint_body_recursive(inst, Color(item["color"]), vtype, vtype in ["police", "ambulance"], [])
		garage_model_holder.add_child(inst)

func _position_camera(is_menu):
	var vp = get_viewport().get_visible_rect().size
	var aspect = vp.x / max(1.0, vp.y)
	var zoom = clamp(0.5625 / max(0.32, aspect), 1.0, 1.48)
	if screen_name == "garage":
		cam.look_at_from_position(GARAGE_ORIGIN + Vector3(0.0, 3.35 * zoom, 8.8 * zoom), GARAGE_ORIGIN + Vector3(0.0, 0.05, 0.0), Vector3.UP)
		return
	var shake_x = sin(clock * 65.0) * bump_shake * 0.12 if bump_shake > 0.001 else 0.0
	if is_menu:
		var ang = sin(clock * 0.24) * 0.16
		cam.look_at_from_position(Vector3(-3.3 + sin(ang) * 0.85, 6.4 * zoom, 11.8 * zoom + cos(ang) * 0.45), Vector3(0.35, 0.55, -0.35), Vector3.UP)
	else:
		cam.look_at_from_position(Vector3(0.28 + shake_x, 19.6 * zoom, 15.2 * zoom), Vector3(0.28, -0.1, -0.15), Vector3.UP)

func _grid_to_world(gx, gy, vlen, dir):
	var sx = float(vlen) if dir == "H" else 1.0
	var sz = float(vlen) if dir == "V" else 1.0
	return Vector3((gx + sx * 0.5) * CELL - HALF, 0.0, (gy + sz * 0.5) * CELL - HALF)

func _clear_children(node):
	for c in node.get_children():
		node.remove_child(c)
		c.queue_free()

func _make_mat(color, rough = 0.5, metal = 0.1, emissive = null, em_i = 0.0, tex_path = "", uv_scale = Vector3(1, 1, 1)):
	var m = SpatialMaterial.new()
	m.albedo_color = color
	m.roughness = rough
	m.metallic = metal
	if tex_path != "":
		var t = _load_tex(tex_path)
		if t:
			m.albedo_texture = t
	if uv_scale != Vector3(1, 1, 1):
		m.uv1_scale = uv_scale
	if emissive != null:
		m.emission_enabled = true
		m.emission = emissive
		m.emission_energy = em_i
	return m

func _apply_environment(env_id):
	current_env_id = env_id
	var pal = ENV_THEME.get(env_id, ENV_THEME["indian_city"])
	var env = world_env.environment
	var sky_tex = _load_tex(pal["sky_tex"])
	if sky_tex:
		var psky = PanoramaSky.new()
		psky.panorama = sky_tex
		env.background_mode = Environment.BG_SKY
		env.background_sky = psky
	else:
		var fsky = ProceduralSky.new()
		fsky.sky_top_color = pal["sky"]
		fsky.sky_horizon_color = pal["horizon"]
		env.background_sky = fsky
	env.tonemap_exposure = float(pal["exposure"])
	env.ambient_light_color = pal["amb"]
	env.ambient_light_energy = pal["amb_i"]
	env.fog_color = pal["fog"]
	env.fog_depth_begin = 16.0 if pal["rain"] else 22.0
	env.fog_depth_end = 54.0 if pal["rain"] else 76.0
	sun_light.light_color = pal["sun"]
	sun_light.light_energy = pal["sun_i"]
	fill_light.light_color = Color("#38bdf8") if pal["night"] else Color("#bfdbfe")
	fill_light.light_energy = 0.42 if pal["night"] else 0.34
	rain_fx.emitting = bool(pal["rain"])
	AudioManager.set_environment_track(env_id)
	AudioManager.set_ambience(bool(pal["rain"]) and screen_name == "gameplay", (not pal["rain"] and env_id != "indian_village") and screen_name == "gameplay")

	_clear_children(board_root)
	_clear_children(env_root)
	_clear_children(traffic_root)
	outer_traffic.clear()
	exit_chevrons.clear()

	var g_mesh = MeshInstance.new()
	var gp = PlaneMesh.new()
	gp.size = Vector2(120, 120)
	g_mesh.mesh = gp
	g_mesh.cast_shadow = GeometryInstance.SHADOW_CASTING_SETTING_OFF
	var g_col = Color("#18212e") if pal["night"] else (Color("#89a868") if pal["village"] else Color("#6e8d62"))
	g_mesh.material_override = _make_mat(g_col, 0.94, 0.0, null, 0.0, "res://textures/terrain_grass.png", Vector3(18, 18, 1))
	g_mesh.translation = Vector3(0, -0.26, 0)
	env_root.add_child(g_mesh)

	var apron = MeshInstance.new()
	var am = CubeMesh.new()
	am.size = Vector3(GRID * CELL + 2.4, 0.24, GRID * CELL + 2.2)
	apron.mesh = am
	apron.material_override = _make_mat(Color("#232d3f") if pal["night"] else Color("#d9d2c5"), 0.85, 0.04)
	apron.translation = Vector3(0, -0.14, 0)
	board_root.add_child(apron)

	var apron_top = MeshInstance.new()
	var atp = PlaneMesh.new()
	atp.size = Vector2(GRID * CELL + 2.38, GRID * CELL + 2.18)
	apron_top.mesh = atp
	apron_top.cast_shadow = GeometryInstance.SHADOW_CASTING_SETTING_OFF
	var ap_col = Color("#4d5a6f") if pal["night"] else Color("#ddd6c8")
	apron_top.material_override = _make_mat(ap_col, 0.72 if pal["rain"] else 0.86, 0.08 if pal["rain"] else 0.02, null, 0.0, "res://textures/plaza_pavers_albedo.png")
	apron_top.translation = Vector3(0, -0.018, 0)
	board_root.add_child(apron_top)

	var road_base = MeshInstance.new()
	var rbm = CubeMesh.new()
	rbm.size = Vector3(GRID * CELL, 0.06, GRID * CELL)
	road_base.mesh = rbm
	road_base.cast_shadow = GeometryInstance.SHADOW_CASTING_SETTING_OFF
	road_base.material_override = _make_mat(Color("#1e293b"), 0.8, 0.1)
	road_base.translation = Vector3(0, -0.032, 0)
	board_root.add_child(road_base)

	var road_mat = _make_mat(pal["road"], float(pal["road_rough"]), float(pal["road_metal"]), null, 0.0, pal["road_alb"])
	var road_top = MeshInstance.new()
	var rtm = PlaneMesh.new()
	rtm.size = Vector2(GRID * CELL, GRID * CELL)
	road_top.mesh = rtm
	road_top.cast_shadow = GeometryInstance.SHADOW_CASTING_SETTING_OFF
	road_top.material_override = road_mat
	road_top.translation = Vector3(0, 0.0, 0)
	board_root.add_child(road_top)

	var line_mat = _make_mat(Color(0.55, 0.72, 0.92, 0.28) if pal["night"] else Color(1, 1, 1, 0.20), 0.7, 0.0)
	line_mat.flags_transparent = true
	for k in range(1, GRID):
		var p = -HALF + k * CELL
		_add_box(board_root, Vector3(p, 0.003, 0), Vector3(0.022, 0.004, GRID * CELL), line_mat)
		_add_box(board_root, Vector3(0, 0.003, p), Vector3(GRID * CELL, 0.004, 0.022), line_mat)

	var exit_z = (2 + 0.5) * CELL - HALF
	var dash_col = Color("#38bdf8") if pal["night"] else Color("#facc15")
	var dash_mat = _make_mat(dash_col, 0.35, 0.1, dash_col if pal["night"] else null, 1.1)
	for dc in range(GRID - 1):
		_add_box(board_root, Vector3(-HALF + (dc + 0.5) * CELL, 0.004, exit_z), Vector3(CELL * 0.54, 0.006, 0.075), dash_mat)
	for zi in range(4):
		_add_box(board_root, Vector3(HALF - 0.24, 0.004, exit_z - 0.42 + zi * 0.28), Vector3(0.32, 0.006, 0.15), _make_mat(Color("#f8fafc"), 0.65, 0.0))

	var ex_top = MeshInstance.new()
	var exm = PlaneMesh.new()
	exm.size = Vector2(9.0, CELL * 0.96)
	ex_top.mesh = exm
	ex_top.cast_shadow = GeometryInstance.SHADOW_CASTING_SETTING_OFF
	ex_top.material_override = road_mat
	ex_top.translation = Vector3(HALF + 4.5, -0.002, exit_z)
	board_root.add_child(ex_top)
	_add_box(board_root, Vector3(HALF + 4.5, -0.032, exit_z), Vector3(9.0, 0.056, CELL * 0.96), _make_mat(Color("#1e293b"), 0.8))

	# Pulsing glowing Exit Arrows showing exact escape direction!
	for ci in range(3):
		var ch = MeshInstance.new()
		var cm = CylinderMesh.new()
		cm.top_radius = 0.02; cm.bottom_radius = 0.24; cm.height = 0.36; cm.radial_segments = 4
		ch.mesh = cm
		var ccol = Color("#38bdf8") if pal["night"] else Color("#facc15")
		ch.material_override = _make_mat(ccol, 0.2, 0.2, ccol, 2.2)
		ch.rotation_degrees = Vector3(0.0, 45.0, -90.0)
		ch.scale = Vector3(0.28, 1.0, 1.0)
		ch.translation = Vector3(HALF + 1.15 + ci * 0.85, 0.035, exit_z)
		board_root.add_child(ch)
		exit_chevrons.append({"node": ch, "base_x": HALF + 1.15 + ci * 0.85, "mat": ch.material_override, "idx": ci})

	var cm_a = _make_mat(pal["curb"], 0.45, 0.08)
	var cm_b = _make_mat(Color("#f8fafc"), 0.45, 0.08)
	var seg = CELL * 0.5
	for i in range(GRID * 2):
		var mat = cm_a if (i % 2 == 0) else cm_b
		var pos = -HALF + seg * (i + 0.5)
		_add_box(board_root, Vector3(pos, 0.09, -HALF - 0.13), Vector3(seg - 0.02, 0.18, 0.24), mat)
		_add_box(board_root, Vector3(pos, 0.09, HALF + 0.13), Vector3(seg - 0.02, 0.18, 0.24), mat)
		_add_box(board_root, Vector3(-HALF - 0.13, 0.09, pos), Vector3(0.24, 0.18, seg - 0.02), mat)
		if i != 4 and i != 5:
			_add_box(board_root, Vector3(HALF + 0.13, 0.09, pos), Vector3(0.24, 0.18, seg - 0.02), mat)

	if pal["night"]:
		var stud_mat = _make_mat(Color("#38bdf8"), 0.2, 0.1, Color("#38bdf8"), 2.4)
		for i in range(GRID + 1):
			var sp = -HALF + i * CELL
			_add_box(board_root, Vector3(sp, 0.19, -HALF - 0.13), Vector3(0.10, 0.03, 0.08), stud_mat)
			_add_box(board_root, Vector3(sp, 0.19, HALF + 0.13), Vector3(0.10, 0.03, 0.08), stud_mat)

	var pil_mat = _make_mat(pal["curb"], 0.35, 0.28)
	_add_box(board_root, Vector3(HALF + 0.24, 1.25, exit_z - CELL * 0.58), Vector3(0.18, 2.50, 0.18), pil_mat)
	_add_box(board_root, Vector3(HALF + 0.24, 1.25, exit_z + CELL * 0.58), Vector3(0.18, 2.50, 0.18), pil_mat)
	_add_box(board_root, Vector3(HALF + 0.24, 2.48, exit_z), Vector3(0.18, 0.13, CELL * 1.32), pil_mat)
	_add_box(board_root, Vector3(HALF + 0.06, 2.74, exit_z), Vector3(1.26, 0.36, 0.10), _make_mat(Color("#0f172a"), 0.4, 0.3))
	var ex_sign = _make_sign_quad("res://textures/signs/sign_exit.png", Vector2(1.20, 0.32), pal["night"])
	ex_sign.translation = Vector3(HALF + 0.06, 2.74, exit_z + 0.065)
	board_root.add_child(ex_sign)

	boom_arm = Spatial.new()
	boom_arm.translation = Vector3(HALF + 0.24, 0.72, exit_z - CELL * 0.50)
	for bi in range(4):
		var bm = _make_mat(Color("#ef4444") if bi % 2 == 0 else Color("#ffffff"), 0.35)
		_add_box(boom_arm, Vector3(0, 0, 0.16 + bi * 0.30), Vector3(0.09, 0.11, 0.28), bm)
	board_root.add_child(boom_arm)

	_add_box(board_root, Vector3(HALF + 0.36, 1.05, exit_z + CELL * 0.88), Vector3(0.10, 2.1, 0.10), _make_mat(Color("#1f2937"), 0.4, 0.6))
	_add_box(board_root, Vector3(HALF + 0.36, 2.08, exit_z + CELL * 0.88), Vector3(0.26, 0.58, 0.22), _make_mat(Color("#0f172a"), 0.5))
	sig_red_mat = _make_mat(Color("#ef4444"), 0.2, 0.1, Color("#ef4444"), 0.15)
	sig_green_mat = _make_mat(Color("#22c55e"), 0.2, 0.1, Color("#22c55e"), 2.0)
	_add_sphere(board_root, Vector3(HALF + 0.36, 2.22, exit_z + CELL * 0.88 + 0.13), 0.08, sig_red_mat)
	_add_sphere(board_root, Vector3(HALF + 0.36, 1.94, exit_z + CELL * 0.88 + 0.13), 0.08, sig_green_mat)

	for lx in [-HALF - 0.62, HALF + 0.62]:
		for lz in [-HALF - 0.62, HALF + 0.62]:
			_add_street_lamp(Vector3(lx, 0, lz), pal["night"])

	var btex_list = BLDG_NIGHT_TEX if pal["night"] else BLDG_DAY_TEX
	if pal["village"]:
		btex_list = ["res://textures/bldg_village_cottage.png", "res://textures/bldg_village_cottage.png", "res://textures/bldg_indian_bazaar_1.png", "res://textures/bldg_village_cottage.png"]
	var wall_tints = [Color("#e4ccb8"), Color("#ced7e2"), Color("#dcd2c0"), Color("#c4d4d1")]
	if pal["night"]:
		wall_tints = [Color("#1d283b"), Color("#23223e"), Color("#192434"), Color("#182a36")]
	for i in range(4):
		var bx = -3.36 + i * 2.24
		var bh = (2.8 if pal["village"] else 3.5) + (i % 2) * 1.15
		_add_building(Vector3(bx, -0.14, -HALF - 2.55), Vector3(2.08, bh, 2.0), wall_tints[i], btex_list[i % btex_list.size()], SHOP_SIGNS[i % SHOP_SIGNS.size()], pal["night"], i)

	var sky_col = Color("#101d32") if pal["night"] else Color("#71839c")
	var sky_mat = _make_mat(sky_col, 0.92, 0.0)
	for t in [[-16, 8.5, 4.5], [-11.5, 12.0, 3.6], [-7.0, 9.2, 4.0], [-2.5, 14.0, 3.2], [2.2, 10.8, 3.8], [6.8, 13.0, 3.4], [11.5, 9.5, 4.2], [16.5, 11.2, 4.4]]:
		_add_box(env_root, Vector3(t[0], t[1] * 0.5 - 0.5, -18.5), Vector3(t[2], t[1], 3.0), sky_mat)

	_add_chai_tapri(Vector3(-HALF - 1.95, -0.02, HALF - 1.1), pal["night"])

	if pal["festival"] or pal["night"]:
		var f_cols = [Color("#fbbf24"), Color("#f97316"), Color("#38bdf8"), Color("#fb7185")]
		for fi in range(11):
			var fx = -HALF + fi * (GRID * CELL / 10.0)
			var fy = 2.75 - sin(float(fi) / 10.0 * PI) * 0.36
			var fc = f_cols[fi % f_cols.size()]
			_add_sphere(env_root, Vector3(fx, fy, -HALF - 1.15), 0.06, _make_mat(fc, 0.2, 0.0, fc, 2.2))

	var out_road = MeshInstance.new()
	var orm = PlaneMesh.new()
	orm.size = Vector2(46, 2.3)
	out_road.mesh = orm
	out_road.cast_shadow = GeometryInstance.SHADOW_CASTING_SETTING_OFF
	out_road.material_override = _make_mat(pal["road"], float(pal["road_rough"]), float(pal["road_metal"]), null, 0.0, pal["road_alb"], Vector3(12, 1, 1))
	out_road.translation = Vector3(0, -0.22, HALF + 2.45)
	env_root.add_child(out_road)
	for dx in range(-20, 21, 3):
		_add_box(env_root, Vector3(dx, -0.21, HALF + 2.45), Vector3(1.25, 0.01, 0.08), _make_mat(Color("#fde047"), 0.5))

	_spawn_outer_traffic()
	_add_tree(Vector3(-HALF - 1.65, -0.1, -HALF + 0.5))
	_add_tree(Vector3(HALF + 1.75, -0.1, -HALF + 0.8))
	_add_tree(Vector3(HALF + 1.85, -0.1, HALF - 0.5))

func _make_sign_quad(tex_path, sz, is_night):
	var mi = MeshInstance.new()
	var qm = QuadMesh.new()
	qm.size = sz
	mi.mesh = qm
	var m = SpatialMaterial.new()
	m.albedo_texture = _load_tex(tex_path)
	m.flags_unshaded = true
	if is_night:
		m.albedo_color = Color(1.0, 0.98, 0.92)
	mi.material_override = m
	return mi

func _add_box(parent, pos, sz, mat):
	var mi = MeshInstance.new()
	var bm = CubeMesh.new()
	bm.size = sz
	mi.mesh = bm
	mi.material_override = mat
	mi.translation = pos
	parent.add_child(mi)
	return mi

func _add_sphere(parent, pos, r, mat):
	var mi = MeshInstance.new()
	var sm = SphereMesh.new()
	sm.radius = r
	sm.height = r * 2.0
	mi.mesh = sm
	mi.material_override = mat
	mi.translation = pos
	parent.add_child(mi)
	return mi

func _add_street_lamp(pos, is_night):
	var pmat = _make_mat(Color("#334155"), 0.38, 0.72)
	_add_box(env_root, pos + Vector3(0, 1.25, 0), Vector3(0.08, 2.5, 0.08), pmat)
	_add_box(env_root, pos + Vector3(0, 2.5, 0), Vector3(0.32, 0.06, 0.32), pmat)
	var bmat = _make_mat(Color("#fef08a"), 0.1, 0.0, Color("#fbbf24"), 2.4 if is_night else 0.45)
	_add_sphere(env_root, pos + Vector3(0, 2.44, 0), 0.13, bmat)
	if is_night:
		var omni = OmniLight.new()
		omni.translation = pos + Vector3(0, 2.25, 0)
		omni.light_color = Color("#fbbf24")
		omni.light_energy = 1.7
		omni.omni_range = 5.4
		env_root.add_child(omni)

func _add_building(pos, sz, wall_col, tex_path, sign_path, is_night, idx):
	var bm = _make_mat(wall_col, 0.72, 0.08)
	_add_box(env_root, pos + Vector3(0, sz.y * 0.5, 0), sz, bm)
	var fac = MeshInstance.new()
	var fq = QuadMesh.new()
	fq.size = Vector2(sz.x - 0.06, sz.y - 0.12)
	fac.mesh = fq
	var fm = SpatialMaterial.new()
	fm.albedo_texture = _load_tex(tex_path)
	fm.roughness = 0.68
	fm.albedo_color = Color(0.56, 0.64, 0.78) if is_night else Color(0.84, 0.84, 0.88)
	if is_night:
		fm.emission_enabled = true
		fm.emission = Color("#fde68a")
		fm.emission_texture = _load_tex(tex_path)
		fm.emission_energy = 0.22
	fac.material_override = fm
	fac.translation = pos + Vector3(0, sz.y * 0.5, sz.z * 0.5 + 0.015)
	env_root.add_child(fac)

	_add_box(env_root, pos + Vector3(0, sz.y + 0.14, 0), Vector3(sz.x + 0.12, 0.24, sz.z + 0.12), _make_mat(Color("#3b485c"), 0.80))
	var tank = MeshInstance.new()
	var cyl = CylinderMesh.new()
	cyl.top_radius = 0.24; cyl.bottom_radius = 0.24; cyl.height = 0.48
	tank.mesh = cyl
	tank.material_override = _make_mat(Color("#0f172a") if idx % 2 == 0 else Color("#1e40af"), 0.45, 0.1)
	tank.translation = pos + Vector3(sz.x * 0.26, sz.y + 0.44, -sz.z * 0.16)
	env_root.add_child(tank)
	_add_box(env_root, pos + Vector3(-sz.x * 0.24, sz.y + 0.32, 0.0), Vector3(0.42, 0.28, 0.26), _make_mat(Color("#cbd5e1"), 0.5, 0.3))

	var awn = _add_box(env_root, pos + Vector3(0, 0.90, sz.z * 0.5 + 0.30), Vector3(sz.x * 0.88, 0.08, 0.58), _make_mat(Color("#991b1b") if idx % 2 == 0 else Color("#0f766e"), 0.8))
	awn.rotation_degrees.x = 18.0
	_add_box(env_root, pos + Vector3(0, 1.46, sz.z * 0.5 + 0.13), Vector3(sz.x * 0.88, 0.44, 0.09), _make_mat(Color("#0f172a"), 0.4))
	var sq = _make_sign_quad(sign_path, Vector2(sz.x * 0.84, 0.38), is_night)
	sq.translation = pos + Vector3(0, 1.46, sz.z * 0.5 + 0.185)
	env_root.add_child(sq)

func _add_chai_tapri(pos, is_night):
	var wood = _make_mat(Color("#78350f"), 0.82)
	_add_box(env_root, pos + Vector3(0, 0.45, 0), Vector3(1.55, 0.90, 0.88), wood)
	_add_box(env_root, pos + Vector3(0, 0.92, 0.05), Vector3(1.66, 0.08, 0.98), _make_mat(Color("#92400e"), 0.6))
	for px in [-0.70, 0.70]:
		for pz in [-0.36, 0.36]:
			_add_box(env_root, pos + Vector3(px, 1.25, pz), Vector3(0.07, 1.4, 0.07), wood)
	var roof = _add_box(env_root, pos + Vector3(0, 1.98, 0.04), Vector3(1.88, 0.07, 1.25), _make_mat(Color("#c2410c"), 0.68))
	roof.rotation_degrees.x = 12.0
	var csign = _make_sign_quad("res://textures/signs/sign_chai.png", Vector2(1.56, 0.40), is_night)
	csign.translation = pos + Vector3(0, 2.26, 0.32)
	env_root.add_child(csign)
	_add_sphere(env_root, pos + Vector3(-0.35, 1.06, 0.10), 0.12, _make_mat(Color("#e2e8f0"), 0.22, 0.88))
	_add_sphere(env_root, pos + Vector3(0.0, 1.66, 0.16), 0.085, _make_mat(Color("#fef08a"), 0.1, 0.0, Color("#fbbf24"), 2.8 if is_night else 0.8))
	if is_night:
		var cl = OmniLight.new()
		cl.translation = pos + Vector3(0.0, 1.55, 0.45)
		cl.light_color = Color("#fdba74")
		cl.light_energy = 2.0
		cl.omni_range = 4.6
		env_root.add_child(cl)

func _add_tree(pos):
	_add_box(env_root, pos + Vector3(0, 0.58, 0), Vector3(0.22, 1.16, 0.22), _make_mat(Color("#6d3f18"), 0.92))
	_add_sphere(env_root, pos + Vector3(0, 1.42, 0), 0.60, _make_mat(Color("#15803d"), 0.74))
	_add_sphere(env_root, pos + Vector3(0.36, 1.28, 0.18), 0.42, _make_mat(Color("#16a34a"), 0.72))
	_add_sphere(env_root, pos + Vector3(-0.28, 1.60, -0.15), 0.38, _make_mat(Color("#4ade80"), 0.68))

func _spawn_outer_traffic():
	for sp in [
		{"t": "sedan", "col": "#38bdf8", "x": -10.0, "z": HALF + 1.95, "dir": 1, "spd": 3.4},
		{"t": "auto", "col": "#16a34a", "x": 4.0, "z": HALF + 1.95, "dir": 1, "spd": 2.4},
		{"t": "suv", "col": "#f43f5e", "x": 11.0, "z": HALF + 2.95, "dir": -1, "spd": 3.0},
		{"t": "bus", "col": "#facc15", "x": -4.0, "z": HALF + 2.95, "dir": -1, "spd": 2.2}
	]:
		var packed = _get_model_scene(sp["t"])
		if not packed:
			continue
		var inst = packed.instance()
		inst.scale = Vector3(0.76, 0.76, 0.76)
		inst.translation = Vector3(sp["x"], -0.22, sp["z"])
		if sp["dir"] < 0:
			inst.rotation_degrees.y = 180.0
		_tint_body_recursive(inst, Color(sp["col"]), sp["t"], false)
		traffic_root.add_child(inst)
		outer_traffic.append({"root": inst, "speed": float(sp["spd"]), "dir": int(sp["dir"]), "z": float(sp["z"])})

func _get_model_scene(vtype):
	var path = MODEL_MAP.get(vtype, MODEL_MAP["sedan"])
	if not model_cache.has(path):
		if ResourceLoader.exists(path):
			model_cache[path] = load(path)
	return model_cache.get(path, null)

func _tint_body_recursive(node, col, vtype = "sedan", collect_strobes = false, strobe_list = [], is_night = false, is_hero = false):
	if node is MeshInstance and node.mesh:
		for s in range(node.mesh.get_surface_count()):
			var mat = node.get_active_material(s)
			if mat is SpatialMaterial:
				var rn = mat.resource_name
				if "BodyPaint" in rn:
					var copy = mat.duplicate() as SpatialMaterial
					copy.albedo_color = col if is_night else col.darkened(0.06)
					copy.roughness = 0.36
					copy.metallic = 0.14
					if is_night:
						copy.emission_enabled = true
						copy.emission = col
						copy.emission_energy = 0.30 if is_hero else 0.18
					node.set_surface_material(s, copy)
				elif "Accent" in rn:
					var acopy = mat.duplicate() as SpatialMaterial
					if vtype in ["truck", "mini_truck"]:
						acopy.albedo_color = Color("#1e3a5f")
					elif vtype == "fire_engine":
						acopy.albedo_color = Color("#cbd5e1")
					elif vtype in ["auto", "e_rickshaw"]:
						acopy.albedo_color = Color("#eab308")
					elif vtype in ["bus", "school_bus"]:
						acopy.albedo_color = Color("#f3e2b8")
					elif vtype == "ambulance":
						acopy.albedo_color = Color("#b91c1c")
					else:
						acopy.albedo_color = col.lightened(0.16)
					acopy.roughness = 0.50
					acopy.metallic = 0.08
					if is_night:
						acopy.emission_enabled = true
						acopy.emission = acopy.albedo_color
						acopy.emission_energy = 0.12
					node.set_surface_material(s, acopy)
				elif "Glass" in rn:
					var gcopy = mat.duplicate() as SpatialMaterial
					gcopy.albedo_color = Color("#0b1220")
					gcopy.roughness = 0.14
					gcopy.metallic = 0.45
					node.set_surface_material(s, gcopy)
				elif "Chrome" in rn:
					var ccopy = mat.duplicate() as SpatialMaterial
					ccopy.albedo_color = Color("#cbd5e1")
					ccopy.roughness = 0.24
					ccopy.metallic = 0.85
					node.set_surface_material(s, ccopy)
				elif "DarkTrim" in rn:
					var dcopy = mat.duplicate() as SpatialMaterial
					dcopy.albedo_color = Color("#1e293b")
					dcopy.roughness = 0.72
					dcopy.metallic = 0.10
					node.set_surface_material(s, dcopy)
				elif "Rubber" in rn or "Tire" in rn:
					var tcopy = mat.duplicate() as SpatialMaterial
					tcopy.albedo_color = Color("#0d111a")
					tcopy.roughness = 0.96
					tcopy.metallic = 0.0
					node.set_surface_material(s, tcopy)
				elif collect_strobes and ("StrobeRed" in rn or "StrobeBlue" in rn):
					var scopy = mat.duplicate() as SpatialMaterial
					scopy.emission_enabled = true
					node.set_surface_material(s, scopy)
					strobe_list.append({"mat": scopy, "is_red": "StrobeRed" in rn})
	for c in node.get_children():
		_tint_body_recursive(c, col, vtype, collect_strobes, strobe_list, is_night, is_hero)

func _spawn_vehicles():
	_clear_children(vehicles_root)
	vehicle_nodes.clear()
	hero_beacon = null
	_clear_hint()
	var is_night = bool(ENV_THEME.get(current_env_id, ENV_THEME["indian_city"])["night"])

	for v in core.vehicles:
		var vid = str(v["id"])
		var is_hero = bool(v.get("isTarget", false))
		var vtype = "hero" if is_hero and not v.has("type") else str(v.get("type", "sedan"))
		var root = Spatial.new()
		root.translation = _grid_to_world(int(v["x"]), int(v["y"]), int(v["len"]), str(v["dir"]))
		var strobe_list = []
		var strobe_light = null

		var packed = _get_model_scene(vtype)
		if packed:
			var inst = packed.instance()
			if str(v["dir"]) == "V":
				inst.rotation_degrees.y = -90.0
			var col = _get_hero_skin_color() if is_hero else Color(str(v.get("color", "#3b82f6")))
			if not is_hero:
				if vtype == "school_bus": col = Color("#eab308")
				elif vtype == "police": col = Color("#1d4ed8")
				elif vtype == "fire_engine": col = Color("#dc2626")
				elif vtype in ["auto", "e_rickshaw"]: col = Color("#16a34a")
				elif vtype == "ambulance": col = Color("#f8fafc")
			var is_emerg = vtype in ["ambulance", "police", "fire_engine"]
			_tint_body_recursive(inst, col, vtype, is_emerg, strobe_list, is_night, is_hero)
			root.add_child(inst)

			if is_emerg and is_night:
				strobe_light = OmniLight.new()
				strobe_light.translation = Vector3(0, 1.35, 0)
				strobe_light.omni_range = 3.8
				strobe_light.light_energy = 1.6
				strobe_light.light_color = Color("#ef4444")
				root.add_child(strobe_light)

		var sh = MeshInstance.new()
		var sp = PlaneMesh.new()
		sp.size = Vector2(int(v["len"]) * CELL - 0.06, 1.04)
		sh.mesh = sp
		var sh_mat = SpatialMaterial.new()
		sh_mat.albedo_texture = shadow_tex
		sh_mat.flags_transparent = true
		sh_mat.flags_unshaded = true
		sh.material_override = sh_mat
		sh.translation = Vector3(0, 0.012, 0)
		if str(v["dir"]) == "V":
			sh.rotation_degrees.y = -90.0
		root.add_child(sh)

		if is_hero:
			var b = MeshInstance.new()
			var cone = CylinderMesh.new()
			cone.top_radius = 0.02; cone.bottom_radius = 0.24; cone.height = 0.38
			b.mesh = cone
			b.material_override = _make_mat(Color("#fde047"), 0.18, 0.35, Color("#f59e0b"), 2.2)
			b.rotation_degrees.x = 180.0
			b.translation = Vector3(0, 1.54, 0)
			hero_beacon = b
			root.add_child(b)

			var ring = MeshInstance.new()
			var rc = CylinderMesh.new()
			rc.top_radius = 1.08; rc.bottom_radius = 1.08; rc.height = 0.015
			ring.mesh = rc
			var rmat = _make_mat(Color(0.98, 0.80, 0.08, 0.30), 0.3, 0.0, Color("#f59e0b"), 1.0)
			rmat.flags_transparent = true
			ring.material_override = rmat
			ring.translation = Vector3(0, 0.018, 0)
			ring.scale = Vector3(1.18, 1.0, 0.56)
			root.add_child(ring)

			# Cinematic warm headlight beam cones in Night & Monsoon modes!
			if is_night:
				for hz in [-0.26, 0.26]:
					var beam = MeshInstance.new()
					var bm_mesh = CylinderMesh.new()
					bm_mesh.top_radius = 0.06; bm_mesh.bottom_radius = 0.34; bm_mesh.height = 1.65; bm_mesh.radial_segments = 10
					beam.mesh = bm_mesh
					var bmat = SpatialMaterial.new()
					bmat.albedo_color = Color(1.0, 0.96, 0.78, 0.11)
					bmat.emission_enabled = true
					bmat.emission = Color("#fef3c7")
					bmat.emission_energy = 0.85
					bmat.flags_transparent = true
					bmat.flags_unshaded = true
					bmat.params_blend_mode = SpatialMaterial.BLEND_MODE_ADD
					beam.material_override = bmat
					beam.rotation_degrees.z = 90.0
					beam.translation = Vector3(int(v["len"]) * CELL * 0.46 + 0.82, 0.22, hz)
					root.add_child(beam)
				var hlight = OmniLight.new()
				hlight.translation = Vector3(int(v["len"]) * CELL * 0.48 + 1.15, 0.45, 0.0)
				hlight.light_color = Color("#fef08a")
				hlight.light_energy = 1.45
				hlight.omni_range = 3.8
				root.add_child(hlight)

		vehicles_root.add_child(root)
		vehicle_nodes[vid] = {"root": root, "target": root.translation, "data": v, "strobes": strobe_list, "strobe_light": strobe_light}

func _load_stage_visuals(mode_id, stage_num, keep_orbit = false):
	if not core.start_stage(mode_id, stage_num):
		return
	_apply_environment(str(core.current_level.get("environment", "indian_city")))
	_spawn_vehicles()
	_sync_signal_and_phatak()
	orbit_mode = keep_orbit
	exit_anim_t = -1.0
	combo_count = 0
	crane_mode = false
	_update_hud()

func _sync_signal_and_phatak():
	if sig_red_mat and sig_green_mat:
		sig_red_mat.emission_energy = 0.12 if core.signal_open else 2.6
		sig_green_mat.emission_energy = 2.6 if core.signal_open else 0.12

func _process(delta):
	clock += delta
	if bump_shake > 0.0:
		bump_shake = max(0.0, bump_shake - delta * 4.5)
	if toast_timer > 0.0:
		toast_timer -= delta
		if toast_timer <= 0.0 and toast_lbl:
			toast_lbl.visible = false

	if screen_name == "garage" and garage_turntable:
		garage_turntable.rotation.y += delta * 0.72

	_position_camera(orbit_mode)

	for t in outer_traffic:
		t["root"].translation.x += t["speed"] * t["dir"] * delta
		if t["dir"] > 0 and t["root"].translation.x > 20.0:
			t["root"].translation.x = -20.0
		elif t["dir"] < 0 and t["root"].translation.x < -20.0:
			t["root"].translation.x = 20.0

	if screen_name == "gameplay" and core.state == "playing":
		if core.tick_timer(delta):
			AudioManager.play_sfx("fail")
			_show_fail("time")

	if downloading_update and download_http:
		var tot = download_http.get_body_size()
		var got = download_http.get_downloaded_bytes()
		var pb = ui_refs.get("upd_bar") as ProgressBar
		var st = ui_refs.get("upd_status") as Label
		if pb and tot > 0:
			pb.value = clamp(float(got) * 100.0 / float(tot), 0.0, 100.0)
			if st:
				st.text = "Downloading: %.1f / %.1f MB (%d%%)" % [got / 1048576.0, tot / 1048576.0, int(pb.value)]

	var lf = min(1.0, delta * 18.0)
	var strobe_phase = int(floor(clock * 6.5)) % 2 == 0
	for vid in vehicle_nodes.keys():
		var e = vehicle_nodes[vid]
		if vid != drag_vid and not (exit_anim_t >= 0.0 and e["data"].get("isTarget", false)):
			e["root"].translation = e["root"].translation.linear_interpolate(e["target"], lf)
		for sm in e["strobes"]:
			var on = strobe_phase if sm["is_red"] else (not strobe_phase)
			sm["mat"].emission_energy = 4.2 if on else 0.25
		if e["strobe_light"]:
			e["strobe_light"].light_color = Color("#ef4444") if strobe_phase else Color("#3b82f6")

	if boom_arm:
		boom_arm.rotation.x = lerp(boom_arm.rotation.x, -1.38 if (not core.has_phatak or core.phatak_open) else -0.04, min(1.0, delta * 8.0))
	if hero_beacon:
		hero_beacon.translation.y = 1.54 + sin(clock * 4.8) * 0.12
		hero_beacon.rotation.y += delta * 2.4
	if hint_group:
		hint_group.translation.y = sin(clock * 6.0) * 0.10
	for ch in exit_chevrons:
		var pulse = 0.5 + 0.5 * sin(clock * 5.2 - float(ch["idx"]) * 1.1)
		ch["mat"].emission_energy = 1.2 + pulse * 2.2
		ch["node"].translation.x = float(ch["base_x"]) + pulse * 0.16

	if exit_anim_t >= 0.0:
		exit_anim_t += delta
		var p = min(1.0, exit_anim_t / 0.95)
		for vid in vehicle_nodes.keys():
			var e = vehicle_nodes[vid]
			if e["data"].get("isTarget", false):
				e["root"].translation.x = exit_start_x + (p * p) * 9.5
		if p >= 1.0:
			exit_anim_t = -1.0
			var res = core.finalize_win()
			AudioManager.play_sfx("win")
			confetti_fx.restart()
			confetti_fx.emitting = true
			_show_win(res)

	if capture_active:
		_tick_capture()

func _tick_capture():
	if capture_wait > 0:
		capture_wait -= 1
		return
	var vp_img = get_viewport().get_texture().get_data()
	vp_img.flip_y()
	match capture_step:
		0:
			vp_img.save_png(capture_dir + "/shot_01_menu.png")
			_open_modes()
			capture_step = 1; capture_wait = 4
		1:
			vp_img.save_png(capture_dir + "/shot_02_modes.png")
			_open_garage()
			capture_step = 2; capture_wait = 8
		2:
			vp_img.save_png(capture_dir + "/shot_03_garage3d.png")
			_open_spin()
			capture_step = 3; capture_wait = 4
		3:
			vp_img.save_png(capture_dir + "/shot_04_spin.png")
			_open_daily()
			capture_step = 4; capture_wait = 4
		4:
			vp_img.save_png(capture_dir + "/shot_05_daily.png")
			_open_awards()
			capture_step = 5; capture_wait = 4
		5:
			vp_img.save_png(capture_dir + "/shot_06_awards.png")
			_start_level("emergency", 5)
			capture_step = 6; capture_wait = 6
		6:
			vp_img.save_png(capture_dir + "/shot_07_gameplay.png")
			_start_level("monsoon_night", 1)
			capture_step = 7; capture_wait = 6
		7:
			vp_img.save_png(capture_dir + "/shot_08_monsoon.png")
			_open_settings()
			capture_step = 8; capture_wait = 4
		8:
			vp_img.save_png(capture_dir + "/shot_09_settings.png")
			capture_active = false
			get_tree().quit(0)

func _unhandled_input(event):
	if screen_name != "gameplay" or core.state != "playing":
		return
	if event is InputEventMouseButton and event.button_index == BUTTON_LEFT:
		if event.pressed: _begin_drag(event.position)
		else: _end_drag()
	elif event is InputEventMouseMotion and drag_vid != "":
		_move_drag(event.position)

func _ray_to_ground(screen_pos):
	var orig = cam.project_ray_origin(screen_pos)
	var dir = cam.project_ray_normal(screen_pos)
	return Plane(Vector3.UP, 0.0).intersects_ray(orig, dir)

func _begin_drag(screen_pos):
	var hit = _ray_to_ground(screen_pos)
	if hit == null: return
	var gx = int(floor((hit.x + HALF) / CELL))
	var gy = int(floor((hit.z + HALF) / CELL))
	if gx < 0 or gx >= GRID or gy < 0 or gy >= GRID: return
	var occ = core.build_occupancy(core.vehicles, GRID)
	var vid = occ[gy * GRID + gx]
	if vid == null: return
	if crane_mode:
		var lr = core.crane_lift_vehicle(str(vid))
		if not lr.get("ok", false):
			bump_shake = 0.8; _haptic(28)
			AudioManager.play_sfx("bump")
			_show_toast(_tr("crane_hero"))
			return
		crane_mode = false
		SaveManager.consume_powerup("crane_lifts")
		if vehicle_nodes.has(str(vid)):
			vehicle_nodes[str(vid)]["root"].queue_free()
			vehicle_nodes.erase(str(vid))
		_clear_hint(); _haptic(24)
		AudioManager.play_sfx("unlock", 1.15)
		_show_toast(_tr("crane_done"))
		if lr.get("won", false): _trigger_exit()
		elif lr.get("blocked_phatak", false): _show_toast(_tr("phatak_toast_shut"))
		elif lr.get("blocked_signal", false): _show_toast(_tr("sig_toast_red"))
		_update_hud()
		return
	if core.is_locked(vid):
		bump_shake = 1.0; _haptic(30)
		AudioManager.play_sfx("bump")
		_show_toast(_tr("locked_toast"))
		return
	drag_vid = str(vid)
	var v = core.get_vehicle(drag_vid)
	drag_bounds = core.get_slide_bounds(drag_vid)
	drag_axis = str(v["dir"])
	drag_start_world = hit
	drag_start_grid = Vector2(float(v["x"]), float(v["y"]))
	_show_drag_guide(v, drag_bounds)

func _show_drag_guide(v, bounds):
	_clear_drag_guide()
	var span_cells = float(bounds["max"] - bounds["min"] + int(v["len"]))
	var mid = (float(bounds["min"]) + float(bounds["max"]) + float(v["len"])) * 0.5
	var pos = Vector3(mid * CELL - HALF, 0.016, (float(v["y"]) + 0.5) * CELL - HALF) if drag_axis == "H" else Vector3((float(v["x"]) + 0.5) * CELL - HALF, 0.016, mid * CELL - HALF)
	drag_guide = MeshInstance.new()
	var pm = PlaneMesh.new()
	pm.size = Vector2(span_cells * CELL - 0.14, CELL * 0.80) if drag_axis == "H" else Vector2(CELL * 0.80, span_cells * CELL - 0.14)
	drag_guide.mesh = pm
	var gmat = SpatialMaterial.new()
	gmat.albedo_color = Color(0.22, 0.74, 0.97, 0.28)
	gmat.emission_enabled = true
	gmat.emission = Color("#38bdf8")
	gmat.emission_energy = 1.2
	gmat.flags_transparent = true
	gmat.flags_unshaded = true
	drag_guide.material_override = gmat
	drag_guide.translation = pos
	board_root.add_child(drag_guide)

func _clear_drag_guide():
	if drag_guide:
		drag_guide.queue_free()
		drag_guide = null

func _move_drag(screen_pos):
	if drag_vid == "" or not vehicle_nodes.has(drag_vid): return
	var hit = _ray_to_ground(screen_pos)
	if hit == null: return
	var v = core.get_vehicle(drag_vid)
	var delta_g = (hit.x - drag_start_world.x) / CELL if drag_axis == "H" else (hit.z - drag_start_world.z) / CELL
	var base_p = drag_start_grid.x if drag_axis == "H" else drag_start_grid.y
	var clamped = clamp(base_p + delta_g, float(drag_bounds["min"]), float(drag_bounds["max"]))
	var p = _grid_to_world(clamped if drag_axis == "H" else drag_start_grid.x, drag_start_grid.y if drag_axis == "H" else clamped, int(v["len"]), drag_axis)
	p.y = 0.055
	vehicle_nodes[drag_vid]["root"].translation = p

func _end_drag():
	if drag_vid == "": return
	var vid = drag_vid
	drag_vid = ""
	_clear_drag_guide()
	var v = core.get_vehicle(vid)
	if v == null or not vehicle_nodes.has(vid): return
	var pos = vehicle_nodes[vid]["root"].translation
	var sx = float(v["len"]) if drag_axis == "H" else 1.0
	var sz = float(v["len"]) if drag_axis == "V" else 1.0
	var snapped = int(round((pos.x + HALF) / CELL - sx * 0.5)) if drag_axis == "H" else int(round((pos.z + HALF) / CELL - sz * 0.5))
	var r = core.move_vehicle(vid, snapped if drag_axis == "H" else int(v["x"]), int(v["y"]) if drag_axis == "H" else snapped)
	_sync_all_targets()
	if r.get("moved", false):
		_clear_hint(); _haptic(14)
		combo_count = min(8, combo_count + 1) if (clock - last_move_time < 4.5) else 1
		last_move_time = clock
		AudioManager.play_sfx("coin", 0.9 + combo_count * 0.08)
		if r.get("unlocked", false):
			AudioManager.play_sfx("unlock")
			_show_toast("Vehicle Unlocked!")
		if r.get("phatak_toggled", false):
			_show_toast(_tr("phatak_toast_open") if core.phatak_open else _tr("phatak_toast_shut"))
	elif r.get("hit_boundary", false):
		bump_shake = 0.8; _haptic(25)
		AudioManager.play_sfx("bump")

	if r.get("blocked_phatak", false): _show_toast(_tr("phatak_toast_shut"))
	elif r.get("blocked_signal", false): _show_toast(_tr("sig_toast_red"))
	elif r.get("won", false): _trigger_exit()
	elif r.get("failed", false):
		AudioManager.play_sfx("fail")
		_show_fail("moves")
	_update_hud()

func _sync_all_targets():
	for v in core.vehicles:
		var vid = str(v["id"])
		if vehicle_nodes.has(vid):
			vehicle_nodes[vid]["target"] = _grid_to_world(int(v["x"]), int(v["y"]), int(v["len"]), str(v["dir"]))

func _trigger_exit():
	AudioManager.play_horn_for("hero")
	exit_anim_t = 0.0
	for vid in vehicle_nodes.keys():
		if vehicle_nodes[vid]["data"].get("isTarget", false):
			exit_start_x = vehicle_nodes[vid]["root"].translation.x

func _clear_hint():
	if hint_group:
		hint_group.queue_free()
		hint_group = null

# ================= PROFESSIONAL ICON + DARK NAVY & GOLD UI =================

func _style_box(bg, border = null, radius = 14, bw = 1, pad_x = 12, pad_y = 6):
	var sb = StyleBoxFlat.new()
	sb.bg_color = bg
	sb.corner_radius_top_left = radius
	sb.corner_radius_top_right = radius
	sb.corner_radius_bottom_left = radius
	sb.corner_radius_bottom_right = radius
	sb.content_margin_left = pad_x
	sb.content_margin_right = pad_x
	sb.content_margin_top = pad_y
	sb.content_margin_bottom = pad_y
	if border != null:
		sb.border_color = border
		sb.border_width_left = bw
		sb.border_width_right = bw
		sb.border_width_top = bw
		sb.border_width_bottom = bw
	return sb

func _make_btn(text, bg, fg = Color.white, radius = 14, h = 54, font = null, pad_x = 12, border_col = null, bw = 1, icon_path = ""):
	var b = Button.new()
	b.text = text
	b.rect_min_size = Vector2(0, h)
	b.add_font_override("font", font if font else font_btn)
	if icon_path != "":
		b.icon = _load_tex(icon_path)
		b.expand_icon = true
	var bc = border_col if border_col != null else Color(1, 1, 1, 0.14)
	b.add_stylebox_override("normal", _style_box(bg, bc, radius, bw, pad_x, 6))
	b.add_stylebox_override("hover", _style_box(bg.lightened(0.08), COL_GOLD, radius, max(1, bw), pad_x, 6))
	b.add_stylebox_override("pressed", _style_box(bg.darkened(0.10), COL_GOLD_SOFT, radius, 2, pad_x, 6))
	b.add_stylebox_override("disabled", _style_box(Color("#0f172a"), Color(1, 1, 1, 0.05), radius, 1, pad_x, 6))
	b.add_stylebox_override("focus", StyleBoxEmpty.new())
	b.add_color_override("font_color", fg)
	b.add_color_override("font_color_hover", fg)
	b.add_color_override("font_color_pressed", fg)
	b.add_color_override("font_color_disabled", Color(1, 1, 1, 0.36))
	return b

func _make_lbl(txt, font, col = Color.white, align = Label.ALIGN_CENTER):
	var l = Label.new()
	l.text = txt
	l.align = align
	l.add_font_override("font", font)
	l.add_color_override("font_color", col)
	return l

func _make_full_control():
	var c = Control.new()
	c.anchor_right = 1.0; c.anchor_bottom = 1.0
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return c

func _make_icon_pill(icon_path, txt, border = null):
	var pc = PanelContainer.new()
	pc.add_stylebox_override("panel", _style_box(Color(0.04, 0.07, 0.14, 0.92), border if border else Color(0.96, 0.72, 0.26, 0.55), 14, 1, 12, 6))
	var hb = HBoxContainer.new()
	hb.add_constant_override("separation", 6)
	hb.alignment = BoxContainer.ALIGN_CENTER
	hb.add_child(_make_icon(icon_path, 22))
	var l = _make_lbl(txt, font_pill, COL_GOLD_SOFT)
	l.name = "Val"
	hb.add_child(l)
	pc.add_child(hb)
	return pc

func _make_dock_btn(icon_path, label_txt, cb_method, accent_col = null):
	var wrap = VBoxContainer.new()
	wrap.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	wrap.alignment = BoxContainer.ALIGN_CENTER
	wrap.add_constant_override("separation", 5)
	var holder = CenterContainer.new()
	holder.mouse_filter = Control.MOUSE_FILTER_PASS
	var b = Button.new()
	b.rect_min_size = Vector2(60, 60)
	var rim = accent_col if accent_col != null else Color(0.96, 0.72, 0.26, 0.62)
	b.add_stylebox_override("normal", _style_box(Color(0.06, 0.12, 0.25, 0.88), rim, 20, 2, 0, 0))
	b.add_stylebox_override("hover", _style_box(Color(0.11, 0.20, 0.38, 0.96), COL_GOLD_SOFT, 20, 2, 0, 0))
	b.add_stylebox_override("pressed", _style_box(Color(0.04, 0.08, 0.16, 0.96), COL_GOLD, 20, 2, 0, 0))
	b.add_stylebox_override("focus", StyleBoxEmpty.new())
	b.connect("pressed", self, cb_method)
	var ic_c = CenterContainer.new()
	ic_c.anchor_right = 1.0; ic_c.anchor_bottom = 1.0
	ic_c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	ic_c.add_child(_make_icon(icon_path, 32))
	b.add_child(ic_c)

	# Rounded red notification dot (toggled dynamically)
	var dot = Panel.new()
	dot.name = "BadgeDot"
	dot.add_stylebox_override("panel", _style_box(Color("#ef4444"), Color("#fee2e2"), 7, 1, 0, 0))
	dot.anchor_left = 1.0; dot.anchor_right = 1.0; dot.anchor_top = 0.0; dot.anchor_bottom = 0.0
	dot.margin_left = -14; dot.margin_right = 0; dot.margin_top = -1; dot.margin_bottom = 13
	dot.visible = false
	dot.mouse_filter = Control.MOUSE_FILTER_IGNORE
	b.add_child(dot)

	holder.add_child(b)
	var lbl = _make_lbl(label_txt, font_tiny, Color("#f1f5f9"))
	lbl.name = "Lbl"
	lbl.add_color_override("font_color_shadow", Color(0, 0, 0, 0.85))
	lbl.add_constant_override("shadow_offset_y", 2)
	lbl.mouse_filter = Control.MOUSE_FILTER_IGNORE
	wrap.add_child(holder)
	wrap.add_child(lbl)
	return wrap

func _make_modal_panel(title, a_top = 0.12, a_bot = 0.88, fill_height = false):
	var back = ColorRect.new()
	back.color = Color(0.02, 0.04, 0.09, 0.84)
	back.anchor_right = 1.0; back.anchor_bottom = 1.0
	var card = PanelContainer.new()
	card.name = "Card"
	if fill_height:
		card.anchor_left = 0.04; card.anchor_right = 0.96; card.anchor_top = a_top; card.anchor_bottom = a_bot
		card.margin_left = 0; card.margin_right = 0; card.margin_top = 0; card.margin_bottom = 0
	else:
		card.anchor_left = 0.04; card.anchor_right = 0.96; card.anchor_top = 0.5; card.anchor_bottom = 0.5
		card.margin_left = 0; card.margin_right = 0; card.margin_top = 0; card.margin_bottom = 0
		card.grow_vertical = Control.GROW_DIRECTION_BOTH
	card.add_stylebox_override("panel", _style_box(COL_CARD, COL_GOLD, 22, 2, 14, 16))
	var vb = VBoxContainer.new()
	vb.name = "VBox"
	vb.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	vb.add_constant_override("separation", 11)
	var t = _make_lbl(title, font_head, COL_GOLD)
	t.name = "Title"
	t.autowrap = true
	vb.add_child(t)
	card.add_child(vb)
	back.add_child(card)
	return back

func _setup_ui():
	ui_layer = CanvasLayer.new()
	add_child(ui_layer)

	# ---------------- 1. AAA MOVIE-POSTER MAIN MENU ----------------
	panel_menu = _make_full_control()
	var top_vig = TextureRect.new()
	top_vig.texture = _load_tex("res://ui/menu_top_fade.png")
	top_vig.expand = true; top_vig.stretch_mode = TextureRect.STRETCH_SCALE
	top_vig.anchor_right = 1.0; top_vig.anchor_bottom = 0.44
	top_vig.mouse_filter = Control.MOUSE_FILTER_IGNORE
	panel_menu.add_child(top_vig)

	var bot_vig = TextureRect.new()
	bot_vig.texture = _load_tex("res://ui/menu_bot_fade.png")
	bot_vig.expand = true; bot_vig.stretch_mode = TextureRect.STRETCH_SCALE
	bot_vig.anchor_top = 0.62; bot_vig.anchor_right = 1.0; bot_vig.anchor_bottom = 1.0
	bot_vig.mouse_filter = Control.MOUSE_FILTER_IGNORE
	panel_menu.add_child(bot_vig)

	# Minimal floating top glass bar
	var m_top = HBoxContainer.new()
	m_top.anchor_left = 0.035; m_top.anchor_right = 0.965; m_top.anchor_top = 0.024
	m_top.add_constant_override("separation", 8)
	var m_coins = _make_icon_pill("res://ui/icons/ic_coin.png", "120", Color(0.96, 0.72, 0.26, 0.60))
	m_top.add_child(m_coins)
	var m_stars = _make_icon_pill("res://ui/icons/ic_star.png", "0/450", Color(1, 1, 1, 0.22))
	m_top.add_child(m_stars)
	var m_sp = Control.new(); m_sp.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	m_top.add_child(m_sp)
	var b_qmute = _make_btn("", Color(0.05, 0.10, 0.22, 0.84), Color.white, 23, 46, font_btn_sm, 8, Color(1, 1, 1, 0.24), 1, "res://ui/icons/ic_sound_on.png")
	b_qmute.rect_min_size = Vector2(46, 46)
	b_qmute.connect("pressed", self, "_toggle_all_audio")
	var b_qset = _make_btn("", Color(0.05, 0.10, 0.22, 0.84), COL_GOLD, 23, 46, font_btn_sm, 8, Color(0.96, 0.72, 0.26, 0.55), 1, "res://ui/icons/ic_gear.png")
	b_qset.rect_min_size = Vector2(46, 46)
	b_qset.connect("pressed", self, "_open_settings")
	m_top.add_child(b_qmute); m_top.add_child(b_qset)
	panel_menu.add_child(m_top)

	# Custom 3D metallic wordmark emblem + sleek floating XP rank pill!
	var title_box = VBoxContainer.new()
	title_box.anchor_left = 0.03; title_box.anchor_right = 0.97; title_box.anchor_top = 0.088
	title_box.add_constant_override("separation", 6)
	var emb_wrap = CenterContainer.new()
	var emb = TextureRect.new()
	emb.texture = _load_tex("res://ui/title_emblem.png")
	emb.expand = true; emb.stretch_mode = TextureRect.STRETCH_KEEP_ASPECT_CENTERED
	emb.rect_min_size = Vector2(358, 127)
	emb.mouse_filter = Control.MOUSE_FILTER_IGNORE
	emb_wrap.add_child(emb)
	title_box.add_child(emb_wrap)

	var rk_wrap = CenterContainer.new()
	var rk_pc = PanelContainer.new()
	rk_pc.add_stylebox_override("panel", _style_box(Color(0.04, 0.08, 0.18, 0.82), Color(0.96, 0.72, 0.26, 0.35), 16, 1, 12, 4))
	var rk_hb = HBoxContainer.new()
	rk_hb.add_constant_override("separation", 7)
	rk_hb.add_child(_make_icon("res://ui/icons/ic_crown.png", 17))
	var rk_lbl = _make_lbl("Street Rookie", font_tiny, COL_GOLD_SOFT)
	var rk_bar = ProgressBar.new()
	rk_bar.rect_min_size = Vector2(92, 7)
	rk_bar.percent_visible = false
	rk_bar.add_stylebox_override("bg", _style_box(Color("#1e293b"), null, 4, 0, 0, 0))
	rk_bar.add_stylebox_override("fg", _style_box(COL_GOLD, null, 4, 0, 0, 0))
	var rk_xp = _make_lbl("0 XP", font_tiny, Color("#cbd5e1"))
	rk_hb.add_child(rk_lbl); rk_hb.add_child(rk_bar); rk_hb.add_child(rk_xp)
	rk_pc.add_child(rk_hb)
	rk_wrap.add_child(rk_pc)
	title_box.add_child(rk_wrap)
	panel_menu.add_child(title_box)

	# Floating ZERO-BOX bottom action zone: 3D glossy PLAY button + 4 circular glass medallions!
	var m_bot = VBoxContainer.new()
	m_bot.anchor_left = 0.04; m_bot.anchor_right = 0.96; m_bot.anchor_top = 1.0; m_bot.anchor_bottom = 1.0
	m_bot.margin_left = 0; m_bot.margin_right = 0; m_bot.margin_top = -224; m_bot.margin_bottom = -14
	m_bot.add_constant_override("separation", 16)

	var play_wrap = CenterContainer.new()
	var btn_play = TextureButton.new()
	btn_play.texture_normal = _load_tex("res://ui/play_btn_bg.png")
	btn_play.expand = true; btn_play.stretch_mode = TextureButton.STRETCH_KEEP_ASPECT_CENTERED
	btn_play.rect_min_size = Vector2(316, 72)
	var pb_hb = HBoxContainer.new()
	pb_hb.anchor_right = 1.0; pb_hb.anchor_bottom = 0.90
	pb_hb.alignment = BoxContainer.ALIGN_CENTER
	pb_hb.add_constant_override("separation", 10)
	pb_hb.mouse_filter = Control.MOUSE_FILTER_IGNORE
	pb_hb.add_child(_make_icon("res://ui/icons/ic_play.png", 26))
	var pb_lbl = _make_lbl(_tr("play_now"), font_head, Color.white)
	pb_lbl.name = "PlayLbl"
	pb_lbl.add_color_override("font_color_shadow", Color(0.35, 0.12, 0.0, 0.85))
	pb_lbl.add_constant_override("shadow_offset_y", 3)
	pb_lbl.mouse_filter = Control.MOUSE_FILTER_IGNORE
	pb_hb.add_child(pb_lbl)
	btn_play.add_child(pb_hb)
	btn_play.connect("pressed", self, "_open_modes")
	play_wrap.add_child(btn_play)

	var dock = HBoxContainer.new()
	dock.add_constant_override("separation", 8)
	var d_spin = _make_dock_btn("res://ui/icons/ic_wheel.png", _tr("spin"), "_open_spin", Color("#f97316"))
	var d_daily = _make_dock_btn("res://ui/icons/ic_gift.png", _tr("daily"), "_open_daily", Color("#f43f5e"))
	var d_gar = _make_dock_btn("res://ui/icons/ic_car.png", _tr("garage"), "_open_garage", Color("#38bdf8"))
	var d_aw = _make_dock_btn("res://ui/icons/ic_trophy.png", _tr("awards"), "_open_awards", Color("#f5b942"))
	dock.add_child(d_spin); dock.add_child(d_daily); dock.add_child(d_gar); dock.add_child(d_aw)

	var wm = _make_lbl("Sushant Pandey  •  v" + APP_VERSION_NAME, font_tiny, Color(1, 1, 1, 0.48))
	m_bot.add_child(play_wrap)
	m_bot.add_child(dock)
	m_bot.add_child(wm)
	panel_menu.add_child(m_bot)
	ui_layer.add_child(panel_menu)

	ui_refs["menu_coins"] = m_coins.find_node("Val", true, false)
	ui_refs["menu_stars"] = m_stars.find_node("Val", true, false)
	ui_refs["quick_mute"] = b_qmute
	ui_refs["title_sub"] = null
	ui_refs["play_btn"] = pb_lbl
	ui_refs["rank_lbl"] = rk_lbl
	ui_refs["rank_bar"] = rk_bar
	ui_refs["rank_xp"] = rk_xp
	ui_refs["dock_spin"] = d_spin
	ui_refs["dock_daily"] = d_daily
	ui_refs["dock_gar"] = d_gar
	ui_refs["dock_aw"] = d_aw

	# ---------------- 2. FULL-SCREEN TALL AAA GAME MODES ----------------
	panel_modes = ColorRect.new()
	panel_modes.color = Color(0.03, 0.05, 0.10, 0.96)
	panel_modes.anchor_right = 1.0; panel_modes.anchor_bottom = 1.0
	var mode_root = VBoxContainer.new()
	mode_root.anchor_left = 0.04; mode_root.anchor_right = 0.96; mode_root.anchor_top = 0.028; mode_root.anchor_bottom = 0.970
	mode_root.add_constant_override("separation", 10)
	var md_hdr = HBoxContainer.new()
	md_hdr.add_constant_override("separation", 10)
	var md_back = _make_btn("", COL_CARD_HI, Color.white, 14, 48, font_head, 10, Color(1, 1, 1, 0.16), 1, "res://ui/icons/ic_back.png")
	md_back.rect_min_size = Vector2(52, 48)
	md_back.connect("pressed", self, "_show_screen", ["menu"])
	var md_title = _make_lbl(_tr("select_mode"), font_head, COL_GOLD)
	md_title.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	var md_coins = _make_icon_pill("res://ui/icons/ic_coin.png", "120")
	md_hdr.add_child(md_back); md_hdr.add_child(md_title); md_hdr.add_child(md_coins)
	mode_root.add_child(md_hdr)
	var md_list = VBoxContainer.new()
	md_list.name = "ModeCards"
	md_list.size_flags_vertical = Control.SIZE_EXPAND_FILL
	md_list.add_constant_override("separation", 10)
	mode_root.add_child(md_list)
	var md_foot = _make_btn(_tr("back_menu"), COL_CARD, Color("#cbd5e1"), 14, 48, font_btn_sm)
	md_foot.connect("pressed", self, "_show_screen", ["menu"])
	mode_root.add_child(md_foot)
	panel_modes.add_child(mode_root)
	ui_layer.add_child(panel_modes)
	ui_refs["modes_title"] = md_title
	ui_refs["modes_back"] = md_foot
	ui_refs["modes_coins"] = md_coins.find_node("Val", true, false)

	# ---------------- 3. LEVELS GRID ----------------
	panel_levels = ColorRect.new()
	panel_levels.color = Color(0.03, 0.05, 0.10, 0.96)
	panel_levels.anchor_right = 1.0; panel_levels.anchor_bottom = 1.0
	var lv_root = VBoxContainer.new()
	lv_root.anchor_left = 0.04; lv_root.anchor_right = 0.96; lv_root.anchor_top = 0.028; lv_root.anchor_bottom = 0.970
	lv_root.add_constant_override("separation", 10)
	var lv_hdr = HBoxContainer.new()
	lv_hdr.add_constant_override("separation", 10)
	var lv_bk = _make_btn("", COL_CARD_HI, Color.white, 14, 48, font_head, 10, Color(1, 1, 1, 0.16), 1, "res://ui/icons/ic_back.png")
	lv_bk.rect_min_size = Vector2(52, 48)
	lv_bk.connect("pressed", self, "_show_screen", ["modes"])
	var lv_tb = VBoxContainer.new(); lv_tb.size_flags_horizontal = Control.SIZE_EXPAND_FILL; lv_tb.add_constant_override("separation", -2)
	levels_title_lbl = _make_lbl("CLASSIC ESCAPE", font_head, COL_GOLD)
	levels_sub_lbl = _make_lbl("Completed 0 / 150", font_small, COL_TEXT_DIM)
	lv_tb.add_child(levels_title_lbl); lv_tb.add_child(levels_sub_lbl)
	lv_hdr.add_child(lv_bk); lv_hdr.add_child(lv_tb)
	lv_root.add_child(lv_hdr)
	var scroll = ScrollContainer.new(); scroll.size_flags_vertical = Control.SIZE_EXPAND_FILL; scroll.scroll_horizontal_enabled = false
	var grid = GridContainer.new(); grid.name = "Grid"; grid.columns = 5; grid.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	grid.add_constant_override("hseparation", 10); grid.add_constant_override("vseparation", 10)
	scroll.add_child(grid); lv_root.add_child(scroll)
	var l_back = _make_btn(_tr("back_modes"), COL_CARD, Color("#cbd5e1"), 14, 48, font_btn_sm)
	l_back.connect("pressed", self, "_show_screen", ["modes"])
	lv_root.add_child(l_back)
	panel_levels.add_child(lv_root)
	ui_layer.add_child(panel_levels)
	ui_refs["levels_back"] = l_back

	# ---------------- 4. LIVE 3D SHOWROOM GARAGE ----------------
	panel_garage = _make_full_control()
	var g_top = HBoxContainer.new()
	g_top.anchor_left = 0.04; g_top.anchor_right = 0.96; g_top.anchor_top = 0.028
	g_top.add_constant_override("separation", 10)
	var g_bk = _make_btn("", Color(0.04, 0.07, 0.14, 0.92), Color.white, 14, 48, font_head, 10, COL_GOLD, 1, "res://ui/icons/ic_back.png")
	g_bk.rect_min_size = Vector2(52, 48)
	g_bk.connect("pressed", self, "_back_to_menu")
	var g_title = _make_lbl(_tr("garage_title"), font_head, COL_GOLD)
	g_title.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	var g_coins = _make_icon_pill("res://ui/icons/ic_coin.png", "120")
	g_top.add_child(g_bk); g_top.add_child(g_title); g_top.add_child(g_coins)
	panel_garage.add_child(g_top)

	var g_bot_card = PanelContainer.new()
	g_bot_card.anchor_left = 0.04; g_bot_card.anchor_right = 0.96; g_bot_card.anchor_top = 1.0; g_bot_card.anchor_bottom = 1.0
	g_bot_card.margin_left = 0; g_bot_card.margin_right = 0; g_bot_card.margin_top = -222; g_bot_card.margin_bottom = -18
	g_bot_card.add_stylebox_override("panel", _style_box(Color(0.04, 0.07, 0.14, 0.94), COL_GOLD, 20, 2, 12, 12))
	var g_vb = VBoxContainer.new()
	g_vb.add_constant_override("separation", 9)
	var g_nav = HBoxContainer.new()
	g_nav.add_constant_override("separation", 8)
	var g_prev = _make_btn("<", COL_CARD_HI, Color.white, 12, 46, font_btn, 10, COL_GOLD, 1)
	g_prev.rect_min_size = Vector2(44, 46)
	g_prev.connect("pressed", self, "_garage_step", [-1])
	var g_info = VBoxContainer.new(); g_info.size_flags_horizontal = Control.SIZE_EXPAND_FILL; g_info.alignment = BoxContainer.ALIGN_CENTER; g_info.rect_clip_content = true; g_info.add_constant_override("separation", 2)
	var g_name = _make_lbl("Bharat Sedan • Saffron", font_btn, Color.white); g_name.clip_text = true
	var g_cls = _make_lbl("Hero Sedan  •  1 / 12", font_tiny, COL_GOLD_SOFT)
	var g_rar_wrap = CenterContainer.new()
	var g_rarity = _make_lbl("COMMON", font_tiny, Color.white)
	g_rarity.add_stylebox_override("normal", _style_box(Color("#334155"), Color("#94a3b8"), 8, 1, 10, 1))
	g_rar_wrap.add_child(g_rarity)
	g_info.add_child(g_name); g_info.add_child(g_cls); g_info.add_child(g_rar_wrap)
	var g_next = _make_btn(">", COL_CARD_HI, Color.white, 12, 46, font_btn, 10, COL_GOLD, 1)
	g_next.rect_min_size = Vector2(44, 46)
	g_next.connect("pressed", self, "_garage_step", [1])
	g_nav.add_child(g_prev); g_nav.add_child(g_info); g_nav.add_child(g_next)
	var g_act = _make_btn("EQUIPPED", COL_GREEN_BG, Color.white, 14, 52, font_btn, 12, COL_GREEN, 2)
	g_act.connect("pressed", self, "_garage_action")
	var g_done = _make_btn(_tr("back_menu"), COL_CARD_HI, COL_TEXT_DIM, 14, 44, font_btn_sm)
	g_done.connect("pressed", self, "_back_to_menu")
	g_vb.add_child(g_nav); g_vb.add_child(g_act); g_vb.add_child(g_done)
	g_bot_card.add_child(g_vb)
	panel_garage.add_child(g_bot_card)
	ui_layer.add_child(panel_garage)
	ui_refs["garage_title"] = g_title
	ui_refs["garage_coins"] = g_coins.find_node("Val", true, false)
	ui_refs["garage_name"] = g_name
	ui_refs["garage_cls"] = g_cls
	ui_refs["garage_rarity"] = g_rarity
	ui_refs["garage_act"] = g_act
	ui_refs["garage_back"] = g_done

	# ---------------- 5. LUCKY SPIN WHEEL MODAL ----------------
	panel_spin = _make_modal_panel(_tr("spin_title"), 0.09, 0.91)
	var sp_v = panel_spin.get_node("Card/VBox")
	var sp_wrap = CenterContainer.new()
	sp_wrap.size_flags_vertical = Control.SIZE_EXPAND_FILL
	spin_wheel = SpinWheelScript.new()
	spin_wheel.rect_min_size = Vector2(304, 304)
	spin_wheel.set_label_font(font_tiny)
	spin_wheel.connect("spin_finished", self, "_on_spin_finished")
	sp_wrap.add_child(spin_wheel)
	sp_v.add_child(sp_wrap)
	var sp_res = _make_lbl("Spin daily for Coins, Crane & Free Green!", font_small, COL_GOLD_SOFT)
	sp_res.autowrap = true
	var sp_btn = _make_btn(_tr("free_spin"), COL_SAFFRON, Color.white, 16, 58, font_btn, 14, COL_GOLD_SOFT, 2, "res://ui/icons/ic_wheel.png")
	sp_btn.connect("pressed", self, "_on_spin_press")
	var sp_close = _make_btn(_tr("back"), COL_CARD_HI, Color.white, 14, 48, font_btn_sm)
	sp_close.connect("pressed", self, "_show_screen", ["menu"])
	sp_v.add_child(sp_res); sp_v.add_child(sp_btn); sp_v.add_child(sp_close)
	ui_layer.add_child(panel_spin)
	ui_refs["spin_title"] = panel_spin.get_node("Card/VBox/Title")
	ui_refs["spin_res"] = sp_res
	ui_refs["spin_btn"] = sp_btn
	ui_refs["spin_close"] = sp_close

	# ---------------- 6. 7-DAY DAILY REWARDS MODAL ----------------
	panel_daily = _make_modal_panel(_tr("daily_title"), 0.11, 0.89)
	var dl_v = panel_daily.get_node("Card/VBox")
	var dl_grid = GridContainer.new(); dl_grid.name = "DailyGrid"; dl_grid.columns = 3
	dl_grid.add_constant_override("hseparation", 6); dl_grid.add_constant_override("vseparation", 8)
	dl_v.add_child(dl_grid)
	var dl_day7 = PanelContainer.new(); dl_day7.name = "Day7Banner"
	dl_v.add_child(dl_day7)
	var dl_claim = _make_btn(_tr("claim"), COL_GREEN_BG, Color.white, 16, 58, font_btn, 14, COL_GOLD_SOFT, 2, "res://ui/icons/ic_gift.png")
	dl_claim.connect("pressed", self, "_on_claim_daily")
	var dl_close = _make_btn(_tr("back"), COL_CARD_HI, Color.white, 14, 48, font_btn_sm)
	dl_close.connect("pressed", self, "_show_screen", ["menu"])
	dl_v.add_child(dl_claim); dl_v.add_child(dl_close)
	ui_layer.add_child(panel_daily)
	ui_refs["daily_title"] = panel_daily.get_node("Card/VBox/Title")
	ui_refs["daily_grid"] = dl_grid
	ui_refs["daily_day7"] = dl_day7
	ui_refs["daily_claim"] = dl_claim
	ui_refs["daily_close"] = dl_close

	# ---------------- 7. ACHIEVEMENTS & STATS MODAL ----------------
	panel_awards = _make_modal_panel(_tr("awards_title"), 0.06, 0.94, true)
	var aw_v = panel_awards.get_node("Card/VBox")
	var aw_stats = _make_lbl("Wins: 0 • Stars: 0 • Moves: 0 • Spins: 0", font_tiny, COL_GOLD_SOFT)
	aw_stats.autowrap = true
	aw_v.add_child(aw_stats)
	var aw_scr = ScrollContainer.new(); aw_scr.size_flags_vertical = Control.SIZE_EXPAND_FILL; aw_scr.scroll_horizontal_enabled = false
	var aw_list = VBoxContainer.new(); aw_list.size_flags_horizontal = Control.SIZE_EXPAND_FILL; aw_list.add_constant_override("separation", 10)
	aw_scr.add_child(aw_list); aw_v.add_child(aw_scr)
	var aw_close = _make_btn(_tr("back"), COL_CARD_HI, Color.white, 14, 48, font_btn_sm)
	aw_close.connect("pressed", self, "_show_screen", ["menu"])
	aw_v.add_child(aw_close)
	ui_layer.add_child(panel_awards)
	ui_refs["awards_title"] = panel_awards.get_node("Card/VBox/Title")
	ui_refs["awards_stats"] = aw_stats
	ui_refs["awards_list"] = aw_list
	ui_refs["awards_close"] = aw_close

	# ---------------- 8. GAMEPLAY HUD (with crisp icons!) ----------------
	panel_hud = _make_full_control()
	var h_top = HBoxContainer.new()
	h_top.anchor_left = 0.03; h_top.anchor_right = 0.97; h_top.anchor_top = 0.024
	h_top.add_constant_override("separation", 8)
	var b_pause = _make_btn("", Color(0.04, 0.07, 0.14, 0.92), Color.white, 14, 48, font_btn, 10, Color(0.96, 0.72, 0.26, 0.45), 1, "res://ui/icons/ic_pause.png")
	b_pause.rect_min_size = Vector2(52, 48)
	b_pause.connect("pressed", self, "_open_pause")
	var h_info = _make_lbl("L1  •  0 / 7", font_pill, COL_GOLD_SOFT)
	h_info.name = "HudInfo"; h_info.valign = Label.VALIGN_CENTER
	h_info.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	h_info.add_stylebox_override("normal", _style_box(Color(0.04, 0.07, 0.14, 0.92), Color(0.96, 0.72, 0.26, 0.50), 14, 1, 12, 6))
	var h_coins = _make_icon_pill("res://ui/icons/ic_coin.png", "120")
	h_top.add_child(b_pause); h_top.add_child(h_info); h_top.add_child(h_coins)
	panel_hud.add_child(h_top)

	var h_pow = HBoxContainer.new()
	h_pow.anchor_left = 0.04; h_pow.anchor_right = 0.96; h_pow.anchor_top = 1.0; h_pow.anchor_bottom = 1.0
	h_pow.margin_left = 0; h_pow.margin_right = 0; h_pow.margin_top = -132; h_pow.margin_bottom = -84
	h_pow.alignment = BoxContainer.ALIGN_CENTER; h_pow.add_constant_override("separation", 10)
	var b_crane = _make_btn("Crane (2)", Color(0.06, 0.10, 0.18, 0.94), COL_GOLD_SOFT, 14, 46, font_btn_sm, 12, Color(0.96, 0.72, 0.26, 0.55), 1, "res://ui/icons/ic_crane.png")
	b_crane.rect_min_size = Vector2(158, 46); b_crane.connect("pressed", self, "_on_crane_toggle")
	var b_green = _make_btn("Free Green (2)", Color(0.05, 0.20, 0.14, 0.94), Color("#86efac"), 14, 46, font_btn_sm, 12, Color(0.13, 0.77, 0.37, 0.65), 1, "res://ui/icons/ic_signal.png")
	b_green.rect_min_size = Vector2(175, 46); b_green.connect("pressed", self, "_on_free_green")
	h_pow.add_child(b_crane); h_pow.add_child(b_green)
	panel_hud.add_child(h_pow)
	ui_refs["btn_crane"] = b_crane
	ui_refs["btn_green"] = b_green
	ui_refs["hud_coins"] = h_coins.find_node("Val", true, false)

	var h_bot = HBoxContainer.new()
	h_bot.anchor_left = 0.025; h_bot.anchor_right = 0.975; h_bot.anchor_top = 1.0; h_bot.anchor_bottom = 1.0
	h_bot.margin_left = 0; h_bot.margin_right = 0; h_bot.margin_top = -76; h_bot.margin_bottom = -18
	h_bot.add_constant_override("separation", 5)
	var b_undo = _make_btn(_tr("undo"), COL_CARD_HI, Color.white, 13, 56, font_tiny, 4, Color(1, 1, 1, 0.16), 1, "res://ui/icons/ic_undo.png"); b_undo.size_flags_horizontal = Control.SIZE_EXPAND_FILL; b_undo.connect("pressed", self, "_on_undo")
	var b_reset = _make_btn(_tr("reset"), COL_CARD_HI, Color.white, 13, 56, font_tiny, 4, Color(1, 1, 1, 0.16), 1, "res://ui/icons/ic_reset.png"); b_reset.size_flags_horizontal = Control.SIZE_EXPAND_FILL; b_reset.connect("pressed", self, "_on_reset")
	var b_horn = _make_btn(_tr("horn"), Color("#451a03"), Color("#fde047"), 13, 56, font_tiny, 4, Color("#f59e0b"), 1, "res://ui/icons/ic_horn.png"); b_horn.size_flags_horizontal = Control.SIZE_EXPAND_FILL; b_horn.connect("pressed", self, "_on_horn")
	var b_sig = _make_btn("RED", Color("#991b1b"), Color.white, 13, 56, font_tiny, 4, Color("#f87171"), 2, "res://ui/icons/ic_signal.png"); b_sig.size_flags_horizontal = Control.SIZE_EXPAND_FILL; b_sig.name = "BtnSig"; b_sig.connect("pressed", self, "_on_signal")
	var b_hint = _make_btn(_tr("hint"), COL_GREEN_BG, Color("#d1fae5"), 13, 56, font_tiny, 4, COL_GREEN, 2, "res://ui/icons/ic_hint.png"); b_hint.size_flags_horizontal = Control.SIZE_EXPAND_FILL; b_hint.connect("pressed", self, "_on_hint")
	h_bot.add_child(b_undo); h_bot.add_child(b_reset); h_bot.add_child(b_horn); h_bot.add_child(b_sig); h_bot.add_child(b_hint)
	panel_hud.add_child(h_bot)
	ui_layer.add_child(panel_hud)
	ui_refs["btn_undo"] = b_undo; ui_refs["btn_reset"] = b_reset; ui_refs["btn_horn"] = b_horn; ui_refs["btn_hint"] = b_hint

	# ---------------- 9. PAUSE / WIN / FAIL ----------------
	panel_pause = _make_modal_panel(_tr("paused"), 0.16, 0.84)
	var pv = panel_pause.get_node("Card/VBox")
	var p_aud = HBoxContainer.new(); p_aud.add_constant_override("separation", 10)
	var p_mus = _make_btn("Music: ON", COL_GREEN_BG, Color.white, 14, 50, font_btn_sm, 10, COL_GREEN, 2); p_mus.size_flags_horizontal = Control.SIZE_EXPAND_FILL; p_mus.connect("pressed", self, "_toggle_music")
	var p_sfx = _make_btn("SFX: ON", COL_GREEN_BG, Color.white, 14, 50, font_btn_sm, 10, COL_GREEN, 2); p_sfx.size_flags_horizontal = Control.SIZE_EXPAND_FILL; p_sfx.connect("pressed", self, "_toggle_sfx")
	p_aud.add_child(p_mus); p_aud.add_child(p_sfx)
	var b_res = _make_btn(_tr("resume"), COL_SAFFRON, Color.white, 14, 58, font_btn, 14, COL_GOLD_SOFT, 1); b_res.connect("pressed", self, "_show_screen", ["gameplay"])
	var b_prs = _make_btn(_tr("restart"), COL_CARD_HI, Color.white, 14, 52, font_btn_sm); b_prs.connect("pressed", self, "_on_reset")
	var b_pm = _make_btn(_tr("main_menu"), COL_CARD_DEEP, COL_TEXT_DIM, 14, 50, font_btn_sm); b_pm.connect("pressed", self, "_back_to_menu")
	pv.add_child(p_aud); pv.add_child(b_res); pv.add_child(b_prs); pv.add_child(b_pm)
	ui_refs["pause_title"] = panel_pause.get_node("Card/VBox/Title"); ui_refs["pause_mus"] = p_mus; ui_refs["pause_sfx"] = p_sfx
	ui_refs["pause_res"] = b_res; ui_refs["pause_prs"] = b_prs; ui_refs["pause_menu"] = b_pm
	ui_layer.add_child(panel_pause)

	panel_win = _make_modal_panel(_tr("road_cleared"), 0.20, 0.80)
	var wv = panel_win.get_node("Card/VBox")
	var wl = _make_lbl("", font_btn, COL_GOLD_SOFT); wl.name = "WinStats"; wv.add_child(wl)
	var b_next = _make_btn(_tr("next_level"), COL_GREEN_BG, Color.white, 14, 60, font_btn, 14, COL_GREEN, 2); b_next.connect("pressed", self, "_on_next_level")
	var b_rep = _make_btn(_tr("replay"), COL_CARD_HI, Color.white, 14, 50, font_btn_sm); b_rep.connect("pressed", self, "_on_reset")
	var b_wm = _make_btn(_tr("main_menu"), COL_CARD_DEEP, COL_TEXT_DIM, 14, 48, font_btn_sm); b_wm.connect("pressed", self, "_back_to_menu")
	wv.add_child(b_next); wv.add_child(b_rep); wv.add_child(b_wm)
	ui_refs["win_title"] = panel_win.get_node("Card/VBox/Title"); ui_refs["win_next"] = b_next; ui_refs["win_rep"] = b_rep; ui_refs["win_menu"] = b_wm
	ui_layer.add_child(panel_win)

	panel_fail = _make_modal_panel(_tr("level_failed"), 0.24, 0.76)
	var fv = panel_fail.get_node("Card/VBox")
	var fl = _make_lbl(_tr("fail_moves"), font_btn, Color("#fca5a5")); fl.autowrap = true; fv.add_child(fl)
	var f_ret = _make_btn(_tr("retry"), COL_SAFFRON, Color.white, 14, 58, font_btn, 14, COL_GOLD_SOFT, 1); f_ret.connect("pressed", self, "_on_reset")
	var f_mm = _make_btn(_tr("main_menu"), COL_CARD_DEEP, COL_TEXT_DIM, 14, 50, font_btn_sm); f_mm.connect("pressed", self, "_back_to_menu")
	fv.add_child(f_ret); fv.add_child(f_mm)
	ui_refs["fail_title"] = panel_fail.get_node("Card/VBox/Title"); ui_refs["fail_reason"] = fl; ui_refs["fail_retry"] = f_ret; ui_refs["fail_menu"] = f_mm
	ui_layer.add_child(panel_fail)

	# ---------------- 10. SETTINGS MODAL ----------------
	panel_settings = _make_modal_panel(_tr("settings"), 0.14, 0.86)
	var sv = panel_settings.get_node("Card/VBox")
	var bm = _make_btn("Music: ON", COL_GREEN_BG, Color.white, 14, 54, font_btn, 14, COL_GREEN, 2); bm.connect("pressed", self, "_toggle_music")
	var bs = _make_btn("Sound FX: ON", COL_GREEN_BG, Color.white, 14, 54, font_btn, 14, COL_GREEN, 2); bs.connect("pressed", self, "_toggle_sfx")
	var bl = _make_btn(_tr("lang_btn"), Color("#0c4a6e"), Color.white, 14, 54, font_btn, 14, COL_CYAN, 1); bl.connect("pressed", self, "_toggle_language")
	var bu = _make_btn(_tr("check_update"), Color("#134e4a"), Color("#99f6e4"), 14, 54, font_btn, 14, COL_GREEN, 1, "res://ui/icons/ic_update.png"); bu.connect("pressed", self, "_check_for_updates")
	var vl = _make_lbl("Bharat Traffic Escape  •  v" + APP_VERSION_NAME + " (Build " + str(APP_VERSION_CODE) + ")", font_small, COL_TEXT_DIM)
	var sbk = _make_btn(_tr("back"), COL_SAFFRON, Color.white, 14, 54, font_btn, 14, COL_GOLD_SOFT, 1); sbk.connect("pressed", self, "_show_screen", ["menu"])
	sv.add_child(bm); sv.add_child(bs); sv.add_child(bl); sv.add_child(bu); sv.add_child(vl); sv.add_child(sbk)
	ui_refs["settings_title"] = panel_settings.get_node("Card/VBox/Title"); ui_refs["settings_back"] = sbk
	ui_refs["btn_music"] = bm; ui_refs["btn_sfx"] = bs; ui_refs["btn_lang"] = bl; ui_refs["btn_update"] = bu
	ui_layer.add_child(panel_settings)

	# ---------------- 11. IN-APP UPDATE PROGRESS & SHA-256 VERIFIER MODAL ----------------
	panel_update = _make_modal_panel("UPDATE AVAILABLE", 0.18, 0.82)
	var uv = panel_update.get_node("Card/VBox")
	var u_title = _make_lbl("v8.0.0", font_card_title, Color.white); u_title.autowrap = true
	var u_notes = _make_lbl("", font_small, COL_TEXT_DIM); u_notes.autowrap = true
	var u_bar = ProgressBar.new(); u_bar.rect_min_size = Vector2(0, 18); u_bar.max_value = 100.0; u_bar.percent_visible = false
	u_bar.add_stylebox_override("bg", _style_box(Color("#1e293b"), null, 8, 0, 0, 0))
	u_bar.add_stylebox_override("fg", _style_box(COL_GREEN, null, 8, 0, 0, 0))
	var u_status = _make_lbl("Ready to download & verify SHA-256", font_small, COL_GOLD_SOFT); u_status.autowrap = true
	var u_dl = _make_btn("Download & Verify", COL_GREEN_BG, Color.white, 14, 56, font_btn, 14, COL_GREEN, 2, "res://ui/icons/ic_update.png")
	u_dl.connect("pressed", self, "_start_inapp_download")
	var u_close = _make_btn("Later", COL_CARD_HI, COL_TEXT_DIM, 14, 48, font_btn_sm)
	u_close.connect("pressed", self, "_close_update_modal")
	uv.add_child(u_title); uv.add_child(u_notes); uv.add_child(u_bar); uv.add_child(u_status); uv.add_child(u_dl); uv.add_child(u_close)
	ui_refs["upd_title"] = u_title; ui_refs["upd_notes"] = u_notes; ui_refs["upd_bar"] = u_bar
	ui_refs["upd_status"] = u_status; ui_refs["upd_btn"] = u_dl
	ui_layer.add_child(panel_update)

	toast_lbl = _make_lbl("", font_btn_sm, COL_GOLD_SOFT)
	toast_lbl.visible = false
	toast_lbl.anchor_left = 0.06; toast_lbl.anchor_right = 0.94; toast_lbl.anchor_top = 1.0; toast_lbl.anchor_bottom = 1.0
	toast_lbl.margin_left = 0; toast_lbl.margin_right = 0; toast_lbl.margin_top = -194; toast_lbl.margin_bottom = -146
	toast_lbl.add_stylebox_override("normal", _style_box(Color(0.04, 0.07, 0.14, 0.96), COL_GOLD, 14, 1, 14, 8))
	ui_layer.add_child(toast_lbl)

func _show_screen(name):
	screen_name = name
	panel_menu.visible = (name == "menu")
	panel_modes.visible = (name == "modes")
	panel_levels.visible = (name == "levels")
	panel_garage.visible = (name == "garage")
	panel_spin.visible = (name == "spin")
	panel_daily.visible = (name == "daily")
	panel_awards.visible = (name == "awards")
	panel_hud.visible = (name == "gameplay")
	panel_pause.visible = (name == "pause")
	panel_win.visible = (name == "win")
	panel_fail.visible = (name == "fail")
	panel_settings.visible = (name == "settings")
	panel_update.visible = (name == "update")
	orbit_mode = (name == "menu")
	if core.current_level:
		var env_id = str(core.current_level.get("environment", "indian_city"))
		var is_rain = env_id == "rainy_city"
		AudioManager.set_ambience(is_rain and name == "gameplay", (not is_rain and env_id != "indian_village") and name == "gameplay")
	_update_hud()

# ---- MODE CARDS ----
func _rebuild_mode_cards():
	var list = panel_modes.find_node("ModeCards", true, false) as VBoxContainer
	if not list: return
	_clear_children(list)
	var lang = str(SaveManager.data.get("settings", {}).get("language", "en"))
	for m in PuzzleCoreScript.MODES:
		var mid = str(m["id"])
		var mp = SaveManager.get_mode_progress(mid)
		var accent = m["color"] as Color
		var meta = MODE_META.get(mid, MODE_META["classic"])
		var card = Button.new()
		card.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		card.size_flags_vertical = Control.SIZE_EXPAND_FILL
		card.rect_min_size = Vector2(0, 88)
		card.add_stylebox_override("normal", _style_box(COL_CARD, Color(accent.r, accent.g, accent.b, 0.58), 18, 2, 0, 0))
		card.add_stylebox_override("hover", _style_box(COL_CARD_HI, accent, 18, 2, 0, 0))
		card.add_stylebox_override("pressed", _style_box(COL_CARD_DEEP, COL_GOLD, 18, 2, 0, 0))
		card.add_stylebox_override("focus", StyleBoxEmpty.new())
		card.connect("pressed", self, "_open_levels", [mid])

		var row = HBoxContainer.new()
		row.anchor_right = 1.0; row.anchor_bottom = 1.0
		row.margin_left = 12; row.margin_right = -14; row.margin_top = 10; row.margin_bottom = -10
		row.add_constant_override("separation", 12); row.mouse_filter = Control.MOUSE_FILTER_IGNORE
		var bar = ColorRect.new(); bar.color = accent; bar.rect_min_size = Vector2(7, 0); bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
		row.add_child(bar)
		row.add_child(_make_icon(meta["icon"], 38))
		var col_box = VBoxContainer.new(); col_box.size_flags_horizontal = Control.SIZE_EXPAND_FILL; col_box.alignment = BoxContainer.ALIGN_CENTER; col_box.add_constant_override("separation", 3); col_box.mouse_filter = Control.MOUSE_FILTER_IGNORE
		var t_lbl = _make_lbl(_tr("mode_" + mid), font_card_title, Color.white, Label.ALIGN_LEFT); t_lbl.mouse_filter = Control.MOUSE_FILTER_IGNORE
		var s_lbl = _make_lbl(meta["hi_sub"] if lang == "hi" else meta["en_sub"], font_small, COL_TEXT_DIM, Label.ALIGN_LEFT); s_lbl.autowrap = true; s_lbl.mouse_filter = Control.MOUSE_FILTER_IGNORE
		col_box.add_child(t_lbl); col_box.add_child(s_lbl)
		row.add_child(col_box)
		var right_box = VBoxContainer.new(); right_box.alignment = BoxContainer.ALIGN_CENTER; right_box.add_constant_override("separation", 5); right_box.mouse_filter = Control.MOUSE_FILTER_IGNORE
		var p_lbl = _make_lbl(str(mp["completed"].size()) + "/" + str(int(mp["total"])), font_pill, COL_GOLD_SOFT)
		p_lbl.add_stylebox_override("normal", _style_box(Color(0.04, 0.07, 0.14, 0.90), Color(accent.r, accent.g, accent.b, 0.72), 12, 1, 10, 4))
		p_lbl.mouse_filter = Control.MOUSE_FILTER_IGNORE
		var tag_lbl = _make_lbl(meta["tag"], font_tiny, accent.lightened(0.28)); tag_lbl.mouse_filter = Control.MOUSE_FILTER_IGNORE
		right_box.add_child(p_lbl); right_box.add_child(tag_lbl)
		row.add_child(right_box)
		card.add_child(row)
		list.add_child(card)

# ---- 3D GARAGE ----
func _open_garage():
	AudioManager.play_sfx("click")
	var sid = str(SaveManager.data.get("selected_skin", "saffron"))
	garage_idx = 0
	for i in range(RewardsData.GARAGE_CATALOG.size()):
		if RewardsData.GARAGE_CATALOG[i]["id"] == sid:
			garage_idx = i
	if garage_turntable:
		garage_turntable.rotation_degrees.y = -32.0
	_refresh_garage_ui()
	_show_screen("garage")

func _garage_step(dir):
	AudioManager.play_sfx("click", 1.05 if dir > 0 else 0.95)
	var n = RewardsData.GARAGE_CATALOG.size()
	garage_idx = (garage_idx + dir + n) % n
	_refresh_garage_ui()

func _refresh_garage_ui():
	_spawn_garage_preview()
	var item = RewardsData.GARAGE_CATALOG[garage_idx]
	ui_refs["garage_name"].text = item["name"]
	ui_refs["garage_cls"].text = item["class"] + "  •  " + str(garage_idx + 1) + " / " + str(RewardsData.GARAGE_CATALOG.size())
	var cost = int(item["cost"])
	var rar_lbl = ui_refs.get("garage_rarity") as Label
	if rar_lbl:
		if cost >= 320:
			rar_lbl.text = "VIP SHOWPIECE"
			rar_lbl.add_stylebox_override("normal", _style_box(Color("#78350f"), COL_GOLD_SOFT, 8, 1, 10, 1))
		elif cost >= 240:
			rar_lbl.text = "EPIC"
			rar_lbl.add_stylebox_override("normal", _style_box(Color("#4c1d95"), Color("#c084fc"), 8, 1, 10, 1))
		elif cost >= 160:
			rar_lbl.text = "RARE"
			rar_lbl.add_stylebox_override("normal", _style_box(Color("#0c4a6e"), COL_CYAN, 8, 1, 10, 1))
		else:
			rar_lbl.text = "CLASSIC"
			rar_lbl.add_stylebox_override("normal", _style_box(Color("#334155"), Color("#cbd5e1"), 8, 1, 10, 1))
	var unlocked = SaveManager.data.get("unlocked_skins", ["saffron"])
	var selected = str(SaveManager.data.get("selected_skin", "saffron"))
	var act = ui_refs["garage_act"] as Button
	if item["id"] == selected:
		act.text = _tr("equipped")
		act.add_stylebox_override("normal", _style_box(COL_GREEN_BG, COL_GOLD_SOFT, 14, 2, 14, 6))
	elif item["id"] in unlocked:
		act.text = _tr("use")
		act.add_stylebox_override("normal", _style_box(COL_CARD_HI, COL_GOLD, 14, 2, 14, 6))
	else:
		act.text = _tr("buy") + " • ₹" + str(item["cost"])
		act.add_stylebox_override("normal", _style_box(COL_SAFFRON, COL_GOLD_SOFT, 14, 2, 14, 6))
	ui_refs["garage_coins"].text = str(SaveManager.data.get("coins", 0))

func _garage_action():
	var item = RewardsData.GARAGE_CATALOG[garage_idx]
	var res = SaveManager.select_or_buy_skin(item["id"], int(item["cost"]))
	if not res.get("ok", false):
		_haptic(28); AudioManager.play_sfx("bump")
		_show_toast(_tr("need_coins"))
		return
	AudioManager.play_sfx("unlock" if res.get("bought", false) else "click")
	_spawn_vehicles()
	_refresh_garage_ui()
	_update_hud()

# ---- LUCKY SPIN WHEEL ----
func _open_spin():
	AudioManager.play_sfx("click")
	_refresh_spin_ui()
	_show_screen("spin")

func _refresh_spin_ui():
	var is_free = SaveManager.can_free_spin(RewardsData.today_key())
	var btn = ui_refs["spin_btn"] as Button
	btn.disabled = spin_wheel.spinning
	btn.text = _tr("free_spin") if is_free else _tr("paid_spin")

func _on_spin_press():
	if spin_wheel.spinning: return
	var today = RewardsData.today_key()
	var is_free = SaveManager.can_free_spin(today)
	if not is_free and int(SaveManager.data.get("coins", 0)) < 50:
		AudioManager.play_sfx("bump")
		_show_toast(_tr("need_coins"))
		return
	last_spin_is_free = is_free
	var rng = RandomNumberGenerator.new(); rng.randomize()
	var idx = rng.randi_range(0, RewardsData.SPIN_SLICES.size() - 1)
	AudioManager.play_sfx("click", 1.2)
	ui_refs["spin_btn"].disabled = true
	ui_refs["spin_res"].text = "Spinning..."
	spin_wheel.start_spin(idx)

func _on_spin_finished(slice_idx):
	var sl = RewardsData.SPIN_SLICES[slice_idx]
	SaveManager.apply_spin_reward(RewardsData.today_key(), last_spin_is_free, sl)
	AudioManager.play_sfx("win" if sl["coins"] >= 120 or sl["crane"] > 0 or sl["green"] > 0 else "coin")
	_haptic(25)
	ui_refs["spin_res"].text = "Won: " + str(sl["label"]) + "!"
	_refresh_spin_ui()
	_update_hud()

# ---- 7-DAY DAILY REWARDS ----
func _open_daily():
	AudioManager.play_sfx("click")
	_refresh_daily_ui()
	_show_screen("daily")

func _refresh_daily_ui():
	var grid = ui_refs["daily_grid"] as GridContainer
	_clear_children(grid)
	var today = RewardsData.today_key()
	var can_claim = SaveManager.can_claim_daily(today)
	var streak = int(SaveManager.data.get("daily_streak", 0))
	var next_day = (streak % 7) + 1
	for i in range(6):
		var rw = RewardsData.DAILY_REWARDS[i]
		var day_num = int(rw["day"])
		var done = (day_num <= streak) and (not can_claim or streak < 7)
		var is_today = can_claim and day_num == next_day
		var pc = PanelContainer.new()
		pc.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		var bg = COL_GREEN_BG if done else (Color("#7c2d12") if is_today else COL_CARD_HI)
		var bd = COL_GREEN if done else (COL_GOLD_SOFT if is_today else Color(1, 1, 1, 0.12))
		pc.add_stylebox_override("panel", _style_box(bg, bd, 14, 2 if is_today else 1, 5, 10))
		var vb = VBoxContainer.new(); vb.alignment = BoxContainer.ALIGN_CENTER; vb.add_constant_override("separation", 4)
		vb.add_child(_make_lbl("DAY " + str(day_num), font_tiny, COL_GOLD_SOFT if not done else Color("#a7f3d0")))
		var icw = CenterContainer.new(); icw.add_child(_make_icon("res://ui/icons/ic_gift.png" if rw["crane"] > 0 or rw["green"] > 0 else "res://ui/icons/ic_coin.png", 26))
		vb.add_child(icw)
		var l_rw = _make_lbl("CLAIMED" if done else rw["label"].replace(" + ", "\n+"), font_tiny, Color.white)
		vb.add_child(l_rw)
		pc.add_child(vb)
		grid.add_child(pc)

	var rw7 = RewardsData.DAILY_REWARDS[6]
	var d7 = ui_refs["daily_day7"] as PanelContainer
	_clear_children(d7)
	var d7_today = can_claim and next_day == 7
	d7.add_stylebox_override("panel", _style_box(Color("#451a03") if d7_today else Color("#1e1b2e"), COL_GOLD, 14, 2, 10, 10))
	var hb7 = HBoxContainer.new(); hb7.add_constant_override("separation", 8); hb7.alignment = BoxContainer.ALIGN_CENTER
	hb7.add_child(_make_icon("res://ui/icons/ic_crown.png", 26))
	hb7.add_child(_make_lbl("DAY 7 MEGA • " + rw7["label"], font_btn_sm, COL_GOLD_SOFT))
	d7.add_child(hb7)

	var cb = ui_refs["daily_claim"] as Button
	cb.disabled = not can_claim
	cb.text = (_tr("claim") + " • " + RewardsData.DAILY_REWARDS[next_day - 1]["label"]) if can_claim else _tr("claimed")

func _on_claim_daily():
	var today = RewardsData.today_key()
	if not SaveManager.can_claim_daily(today): return
	var next_day = (int(SaveManager.data.get("daily_streak", 0)) % 7) + 1
	var rw = RewardsData.DAILY_REWARDS[next_day - 1]
	SaveManager.claim_daily_reward(today, rw)
	AudioManager.play_sfx("win"); _haptic(26)
	_show_toast("Day " + str(next_day) + " claimed: " + rw["label"] + "!")
	_refresh_daily_ui()
	_update_hud()

# ---- ACHIEVEMENTS & STATS ----
func _open_awards():
	AudioManager.play_sfx("click")
	_refresh_awards_ui()
	_show_screen("awards")

func _refresh_awards_ui():
	var st = SaveManager.data.get("stats", {})
	ui_refs["awards_stats"].text = "Wins: %d • Stars: %d • Moves: %d • Spins: %d" % [
		int(st.get("total_wins", 0)), SaveManager.get_total_stars(), int(st.get("total_moves", 0)), int(st.get("total_spins", 0))
	]
	var list = ui_refs["awards_list"] as VBoxContainer
	_clear_children(list)
	var claimed = SaveManager.data.get("claimed_achievements", [])
	for ach in RewardsData.ACHIEVEMENTS:
		var prog = SaveManager.get_achievement_progress(ach["stat"])
		var goal = int(ach["goal"])
		var is_claimed = ach["id"] in claimed
		var ready = (prog >= goal) and not is_claimed
		var pc = PanelContainer.new()
		pc.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		pc.add_stylebox_override("panel", _style_box(COL_CARD_HI if not ready else Color("#064e3b"), COL_GOLD if ready else Color(1, 1, 1, 0.12), 14, 2 if ready else 1, 10, 9))
		var hb = HBoxContainer.new(); hb.add_constant_override("separation", 8)
		hb.add_child(_make_icon("res://ui/icons/ic_trophy.png" if not is_claimed else "res://ui/icons/ic_star.png", 26))
		var vb = VBoxContainer.new(); vb.size_flags_horizontal = Control.SIZE_EXPAND_FILL; vb.add_constant_override("separation", 2); vb.rect_clip_content = true
		var tl = _make_lbl(ach["title"], font_btn_sm, Color.white, Label.ALIGN_LEFT); tl.clip_text = true
		var dl = _make_lbl(ach["desc"] + " (%d/%d)" % [min(prog, goal), goal], font_tiny, COL_TEXT_DIM, Label.ALIGN_LEFT); dl.autowrap = true
		vb.add_child(tl)
		vb.add_child(dl)
		var pb = ProgressBar.new(); pb.rect_min_size = Vector2(0, 7); pb.max_value = goal; pb.value = min(prog, goal); pb.percent_visible = false
		pb.add_stylebox_override("bg", _style_box(Color("#0f172a"), null, 4, 0, 0, 0))
		pb.add_stylebox_override("fg", _style_box(COL_GREEN if ready or is_claimed else COL_GOLD, null, 4, 0, 0, 0))
		vb.add_child(pb)
		hb.add_child(vb)
		if is_claimed:
			hb.add_child(_make_lbl("DONE", font_tiny, Color("#6ee7b7")))
		elif ready:
			var cb = _make_btn("+₹" + str(ach["reward"]), COL_SAFFRON, Color.white, 10, 40, font_tiny, 10, COL_GOLD_SOFT, 1)
			cb.connect("pressed", self, "_on_claim_ach", [ach["id"], int(ach["reward"])])
			hb.add_child(cb)
		else:
			hb.add_child(_make_lbl("₹" + str(ach["reward"]), font_tiny, COL_GOLD_SOFT))
		pc.add_child(hb)
		list.add_child(pc)

func _on_claim_ach(ach_id, reward_coins):
	if SaveManager.claim_achievement(ach_id, reward_coins):
		AudioManager.play_sfx("win"); _haptic(22)
		_show_toast("+" + str(reward_coins) + " Coins & +60 XP!")
		_refresh_awards_ui()
		_update_hud()

# ---- STANDARD NAVIGATION & CONTROLS ----
func _open_modes():
	AudioManager.play_sfx("click"); _rebuild_mode_cards(); _show_screen("modes")

func _open_pause():
	AudioManager.play_sfx("click"); _sync_audio_buttons(); _show_screen("pause")

func _open_settings():
	AudioManager.play_sfx("click"); _apply_language(); _show_screen("settings")

func _open_levels(mode_id):
	AudioManager.play_sfx("click")
	levels_mode_id = mode_id
	var mp = SaveManager.get_mode_progress(mode_id)
	var total = int(mp["total"]); var unl = int(mp["unlocked"]); var comp = mp["completed"]
	levels_title_lbl.text = _tr("mode_" + mode_id).to_upper()
	levels_sub_lbl.text = "Completed " + str(comp.size()) + " / " + str(total) + "   •   Unlocked #" + str(unl)
	var grid = panel_levels.find_node("Grid", true, false) as GridContainer
	_clear_children(grid)
	for i in range(1, total + 1):
		var done = comp.has(str(i)); var locked = i > unl
		var col = COL_GREEN_BG if done else (COL_SAFFRON if i == unl else Color("#111a2b"))
		var bc = COL_GREEN if done else (COL_GOLD_SOFT if i == unl else Color(1, 1, 1, 0.08))
		var b = _make_btn(str(i) + (" ★" if done else ""), col, Color.white if not locked else Color(1, 1, 1, 0.42), 13, 62, font_btn, 4, bc, 2 if i == unl else 1)
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL; b.disabled = locked
		b.connect("pressed", self, "_start_level", [mode_id, i])
		grid.add_child(b)
	_show_screen("levels")

func _start_level(mode_id, stage_num):
	AudioManager.play_sfx("click"); _load_stage_visuals(mode_id, stage_num, false); _show_screen("gameplay")

func _back_to_menu():
	AudioManager.play_sfx("click"); _load_stage_visuals("classic", 1, true); _show_screen("menu")

func _on_undo():
	if core.undo():
		AudioManager.play_sfx("click")
		_sync_all_targets()
		_update_hud()
	else:
		AudioManager.play_sfx("bump")

func _on_reset():
	AudioManager.play_sfx("click"); _load_stage_visuals(core.active_mode["id"], int(core.current_level["id"]), false); _show_screen("gameplay")

func _on_horn():
	AudioManager.play_horn_for("sedan"); _haptic(18)

func _on_signal():
	if core.toggle_signal():
		AudioManager.play_sfx("click"); _sync_signal_and_phatak(); _update_hud()
		if core.try_signal_exit(): _trigger_exit()

func _on_crane_toggle():
	if core.state != "playing": return
	if int(SaveManager.data.get("crane_lifts", 0)) <= 0:
		AudioManager.play_sfx("bump"); _show_toast(_tr("crane_empty")); return
	crane_mode = not crane_mode
	AudioManager.play_sfx("click")
	_show_toast(_tr("crane_tip") if crane_mode else _tr("crane_cancel"))
	_update_hud()

func _on_free_green():
	if core.state != "playing": return
	if int(SaveManager.data.get("free_greens", 0)) <= 0:
		AudioManager.play_sfx("bump"); _show_toast(_tr("green_empty")); return
	var r = core.use_free_green()
	if not r.get("changed", false) and not r.get("won", false):
		_show_toast(_tr("green_open")); return
	SaveManager.consume_powerup("free_greens")
	AudioManager.play_sfx("unlock", 1.2); _sync_signal_and_phatak(); _show_toast(_tr("green_done"))
	if r.get("won", false): _trigger_exit()
	_update_hud()

func _on_hint():
	var h = core.solve_hint()
	if h == null: _show_toast("Try Undo or Reset!"); return
	AudioManager.play_sfx("unlock"); _clear_hint()
	var v = core.get_vehicle(h["id"])
	if v:
		hint_group = Spatial.new()
		var target_pos = _grid_to_world(int(h["to_x"]), int(h["to_y"]), int(v["len"]), str(v["dir"]))
		var pad = MeshInstance.new(); var pm = PlaneMesh.new()
		pm.size = Vector2(int(v["len"]) * CELL - 0.14, CELL * 0.78); pad.mesh = pm
		var pmat = _make_mat(Color(0.13, 0.77, 0.37, 0.62), 0.3, 0.0, Color("#22c55e"), 1.6); pmat.flags_transparent = true
		pad.material_override = pmat; pad.translation = target_pos + Vector3(0, 0.02, 0)
		if str(v["dir"]) == "V": pad.rotation_degrees.y = -90.0
		hint_group.add_child(pad)
		var chev = MeshInstance.new(); var cm = CylinderMesh.new(); cm.top_radius = 0.02; cm.bottom_radius = 0.24; cm.height = 0.42
		chev.mesh = cm; chev.material_override = _make_mat(Color("#4ade80"), 0.2, 0.2, Color("#22c55e"), 2.2)
		chev.rotation_degrees.x = 180.0; chev.translation = target_pos + Vector3(0, 1.48, 0)
		hint_group.add_child(chev); add_child(hint_group)
	_show_toast("Slide " + str(h["id"]) + " to green pad!")

func _on_next_level():
	var nxt = int(core.current_level["id"]) + 1
	if nxt <= (150 if core.active_mode["id"] == "classic" else 30):
		_start_level(core.active_mode["id"], nxt)
	else:
		_open_modes()

func _style_toggle_btn(btn, label_txt, is_on):
	if not btn: return
	btn.text = label_txt + ": " + (_tr("on") if is_on else _tr("off"))
	var bg = COL_GREEN_BG if is_on else COL_RED_BG
	var bd = COL_GREEN if is_on else COL_RED
	btn.add_stylebox_override("normal", _style_box(bg, bd, 14, 2, 12, 6))
	btn.add_stylebox_override("hover", _style_box(bg.lightened(0.08), COL_GOLD_SOFT, 14, 2, 12, 6))
	btn.add_stylebox_override("pressed", _style_box(bg.darkened(0.10), COL_GOLD, 14, 2, 12, 6))

func _sync_audio_buttons():
	var s = SaveManager.data["settings"]
	var m_on = bool(s.get("music_enabled", true)); var s_on = bool(s.get("sfx_enabled", true))
	_style_toggle_btn(ui_refs.get("btn_music"), _tr("music"), m_on)
	_style_toggle_btn(ui_refs.get("btn_sfx"), _tr("sfx"), s_on)
	_style_toggle_btn(ui_refs.get("pause_mus"), _tr("music"), m_on)
	_style_toggle_btn(ui_refs.get("pause_sfx"), _tr("sfx"), s_on)
	var qm = ui_refs.get("quick_mute") as Button
	if qm:
		qm.icon = _load_tex("res://ui/icons/ic_sound_on.png" if (m_on or s_on) else "res://ui/icons/ic_sound_off.png")

func _toggle_all_audio():
	var s = SaveManager.data["settings"]
	var any_on = bool(s.get("music_enabled", true)) or bool(s.get("sfx_enabled", true))
	s["music_enabled"] = not any_on
	s["sfx_enabled"] = not any_on
	SaveManager.save_data(); AudioManager.apply_settings()
	if not any_on: AudioManager.play_sfx("click")
	_sync_audio_buttons()

func _toggle_music():
	var s = SaveManager.data["settings"]
	s["music_enabled"] = not bool(s.get("music_enabled", true))
	SaveManager.save_data(); AudioManager.apply_settings()
	if bool(s["music_enabled"]): AudioManager.play_sfx("click")
	_sync_audio_buttons()

func _toggle_sfx():
	var s = SaveManager.data["settings"]
	s["sfx_enabled"] = not bool(s.get("sfx_enabled", true))
	SaveManager.save_data(); AudioManager.apply_settings()
	if bool(s["sfx_enabled"]): AudioManager.play_sfx("click")
	_sync_audio_buttons()

func _toggle_language():
	var s = SaveManager.data["settings"]
	s["language"] = "hi" if str(s.get("language", "en")) == "en" else "en"
	SaveManager.save_data(); AudioManager.play_sfx("click")
	_apply_language(); _rebuild_mode_cards()

func _apply_language():
	if ui_refs.get("title_sub"):
		ui_refs["title_sub"].text = "  " + _tr("title_sub") + "  "
	ui_refs["play_btn"].text = _tr("play_now")
	ui_refs["dock_spin"].find_node("Lbl", true, false).text = _tr("spin")
	ui_refs["dock_daily"].find_node("Lbl", true, false).text = _tr("daily")
	ui_refs["dock_gar"].find_node("Lbl", true, false).text = _tr("garage")
	ui_refs["dock_aw"].find_node("Lbl", true, false).text = _tr("awards")
	ui_refs["modes_title"].text = _tr("select_mode"); ui_refs["modes_back"].text = _tr("back_menu")
	ui_refs["levels_back"].text = _tr("back_modes")
	ui_refs["garage_title"].text = _tr("garage_title"); ui_refs["garage_back"].text = _tr("back_menu")
	ui_refs["spin_title"].text = _tr("spin_title"); ui_refs["spin_close"].text = _tr("back")
	ui_refs["daily_title"].text = _tr("daily_title"); ui_refs["daily_close"].text = _tr("back")
	ui_refs["awards_title"].text = _tr("awards_title"); ui_refs["awards_close"].text = _tr("back")
	ui_refs["btn_undo"].text = _tr("undo"); ui_refs["btn_reset"].text = _tr("reset")
	ui_refs["btn_horn"].text = _tr("horn"); ui_refs["btn_hint"].text = _tr("hint")
	ui_refs["pause_title"].text = _tr("paused"); ui_refs["pause_res"].text = _tr("resume")
	ui_refs["pause_prs"].text = _tr("restart"); ui_refs["pause_menu"].text = _tr("main_menu")
	ui_refs["win_title"].text = _tr("road_cleared"); ui_refs["win_next"].text = _tr("next_level")
	ui_refs["win_rep"].text = _tr("replay"); ui_refs["win_menu"].text = _tr("main_menu")
	ui_refs["fail_title"].text = _tr("level_failed"); ui_refs["fail_retry"].text = _tr("retry"); ui_refs["fail_menu"].text = _tr("main_menu")
	ui_refs["settings_title"].text = _tr("settings"); ui_refs["settings_back"].text = _tr("back")
	ui_refs["btn_lang"].text = _tr("lang_btn"); ui_refs["btn_update"].text = _tr("check_update")
	_sync_audio_buttons(); _update_hud()

func _show_win(res):
	panel_win.get_node("Card/VBox/WinStats").text = "Moves: " + str(res["moves"]) + " / Par " + str(res["par"]) + "\n" + "★".repeat(int(res["stars"])) + "\n+" + str(res["coins"]) + " Coins  •  +" + str(55 + int(res["stars"]) * 20) + " XP"
	_show_screen("win")

func _show_fail(reason):
	ui_refs["fail_reason"].text = (_tr("fail_time") if reason == "time" else _tr("fail_moves")) + "\nMoves: " + str(core.moves) + " / " + str(core.move_limit)
	_show_screen("fail")

func _update_hud():
	var coins_s = str(SaveManager.data.get("coins", 0))
	if ui_refs.get("menu_coins"): ui_refs["menu_coins"].text = coins_s
	if ui_refs.get("hud_coins"): ui_refs["hud_coins"].text = coins_s
	if ui_refs.get("modes_coins"): ui_refs["modes_coins"].text = coins_s
	if ui_refs.get("garage_coins"): ui_refs["garage_coins"].text = coins_s
	if ui_refs.get("menu_stars"): ui_refs["menu_stars"].text = str(SaveManager.get_total_stars()) + "/450"

	# Live XP rank bar
	var rk = RewardsData.get_rank_info(int(SaveManager.data.get("xp", 0)))
	if ui_refs.get("rank_lbl"): ui_refs["rank_lbl"].text = rk["title"]
	if ui_refs.get("rank_bar"): ui_refs["rank_bar"].value = rk["pct"] * 100.0
	if ui_refs.get("rank_xp"): ui_refs["rank_xp"].text = str(rk["xp"]) + " XP"

	# Red notification dots on Spin / Daily / Awards
	var today = RewardsData.today_key()
	if ui_refs.get("dock_spin"): ui_refs["dock_spin"].find_node("BadgeDot", true, false).visible = SaveManager.can_free_spin(today)
	if ui_refs.get("dock_daily"): ui_refs["dock_daily"].find_node("BadgeDot", true, false).visible = SaveManager.can_claim_daily(today)
	var has_ach = false
	var claimed = SaveManager.data.get("claimed_achievements", [])
	for ach in RewardsData.ACHIEVEMENTS:
		if not (ach["id"] in claimed) and SaveManager.get_achievement_progress(ach["stat"]) >= int(ach["goal"]):
			has_ach = true; break
	if ui_refs.get("dock_aw"): ui_refs["dock_aw"].find_node("BadgeDot", true, false).visible = has_ach

	var hi = panel_hud.find_node("HudInfo", true, false) as Label
	if hi and core.current_level:
		var opt = int(core.current_level.get("optimalMoves", 8))
		var par3 = opt + 2
		var t_str = (" • " + str(int(ceil(core.time_remaining))) + "s") if int(core.active_mode["time_sec"]) > 0 else (" • PAR:" + str(par3))
		var p_str = (" • " + (_tr("gate_open") if core.phatak_open else _tr("gate_shut"))) if core.has_phatak else ""
		hi.text = "L" + str(core.current_level["id"]) + " • " + str(core.moves) + "/" + str(core.move_limit) + (p_str if core.has_phatak else t_str)
		hi.add_color_override("font_color", Color("#fca5a5") if (core.move_limit < 999 and (core.move_limit - core.moves) <= 2) else COL_GOLD_SOFT)

	var bc = ui_refs.get("btn_crane") as Button
	if bc:
		bc.text = _tr("crane") + " (" + str(SaveManager.data.get("crane_lifts", 0)) + ")"
		bc.add_stylebox_override("normal", _style_box(Color("#b45309") if crane_mode else Color(0.06, 0.10, 0.18, 0.94), Color("#fde047") if crane_mode else Color(0.96, 0.72, 0.26, 0.55), 14, 2 if crane_mode else 1, 12, 6))

	var bg_btn = ui_refs.get("btn_green") as Button
	if bg_btn:
		bg_btn.text = _tr("free_green") + " (" + str(SaveManager.data.get("free_greens", 0)) + ")"
		bg_btn.visible = core.current_level != null and (bool(core.current_level.get("hasSignal", false)) or core.has_phatak)

	var bs = panel_hud.find_node("BtnSig", true, false) as Button
	if bs and core.current_level:
		bs.visible = bool(core.current_level.get("hasSignal", false))
		bs.text = "GREEN" if core.signal_open else "RED"
		bs.add_stylebox_override("normal", _style_box(COL_GREEN_BG if core.signal_open else Color("#991b1b"), COL_GREEN if core.signal_open else Color("#f87171"), 14, 2, 6, 6))

# ---- IN-APP UPDATE CHECK, PROGRESS BAR & SHA-256 VERIFIER ----
func _check_for_updates():
	if not update_http: return
	AudioManager.play_sfx("click")
	_show_toast(_tr("checking_update"))
	if update_http.request(UPDATE_MANIFEST_URL, ["User-Agent: BharatTrafficEscape/" + APP_VERSION_NAME], true) != OK:
		_show_toast(_tr("update_err"))

func _is_allowed_apk_url(u):
	var s = str(u)
	if not s.begins_with("https://") or not s.to_lower().ends_with(".apk"): return false
	return s.begins_with("https://github.com/Sushant122s/Bharat-Traffic-Game/") or s.begins_with("https://objects.githubusercontent.com/") or s.begins_with("https://release-assets.githubusercontent.com/")

func _on_update_manifest_response(result, response_code, _headers, body):
	if result != HTTPRequest.RESULT_SUCCESS or response_code != 200:
		_show_toast(_tr("update_err")); return
	var parsed = JSON.parse(body.get_string_from_utf8())
	if parsed.error != OK or typeof(parsed.result) != TYPE_DICTIONARY:
		_show_toast(_tr("update_err")); return
	var m = parsed.result
	if str(m.get("packageName", "")) != "com.bharattrafficescape.game":
		_show_toast(_tr("update_err")); return
	var remote_code = int(m.get("versionCode", 0))
	var apk_url = str(m.get("apkUrl", ""))
	if remote_code > APP_VERSION_CODE and _is_allowed_apk_url(apk_url):
		update_manifest = m
		update_apk_verified = false
		var mb = float(m.get("apkSize", 0)) / 1048576.0
		ui_refs["upd_title"].text = str(m.get("title", "v" + str(m.get("versionName", ""))))
		ui_refs["upd_notes"].text = str(m.get("releaseNotes", "")) + ("\nSize: %.1f MB" % mb)
		ui_refs["upd_bar"].value = 0.0
		ui_refs["upd_status"].text = "Ready to download & auto-install in-app"
		ui_refs["upd_btn"].disabled = false
		ui_refs["upd_btn"].text = "Download & Install (%.1f MB)" % mb
		_show_screen("update")
	else:
		_show_toast(_tr("up_to_date"))

func _start_inapp_download():
	if not update_manifest or downloading_update: return
	if update_apk_verified and File.new().file_exists("user://bte-update.apk"):
		_launch_native_installer()
		return
	downloading_update = true
	update_apk_verified = false
	ui_refs["upd_btn"].disabled = true
	ui_refs["upd_bar"].value = 0.0
	ui_refs["upd_status"].text = "Starting secure HTTPS download..."
	if download_http.request(str(update_manifest["apkUrl"]), ["User-Agent: BharatTrafficEscape/" + APP_VERSION_NAME], true) != OK:
		downloading_update = false
		ui_refs["upd_btn"].disabled = false
		ui_refs["upd_status"].text = "Download failed to start."

func _on_update_download_done(result, response_code, _headers, _body):
	downloading_update = false
	ui_refs["upd_btn"].disabled = false
	if result != HTTPRequest.RESULT_SUCCESS or response_code != 200:
		ui_refs["upd_status"].text = "Download interrupted (HTTP %d). Retry." % response_code
		return
	var f = File.new()
	var actual_sha = f.get_sha256("user://bte-update.apk").to_lower()
	var expect_sha = str(update_manifest.get("sha256", "")).to_lower()
	if expect_sha != "" and actual_sha != expect_sha:
		Directory.new().remove("user://bte-update.apk")
		update_apk_verified = false
		ui_refs["upd_status"].text = "SHA-256 mismatch! File deleted safely."
		return
	update_apk_verified = true
	ui_refs["upd_bar"].value = 100.0
	ui_refs["upd_btn"].text = "Install Verified Update"
	_launch_native_installer()

func _launch_native_installer():
	if bte_updater != null:
		ui_refs["upd_status"].text = "SHA-256 Verified! Opening Android installer..."
		bte_updater.installApk(ProjectSettings.globalize_path("user://bte-update.apk"))
	else:
		ui_refs["upd_status"].text = "Verified! Native Android installer unavailable on this device."

func _on_updater_status(msg):
	if ui_refs.get("upd_status"):
		ui_refs["upd_status"].text = str(msg)

func _on_updater_permission(msg):
	if ui_refs.get("upd_status"):
		ui_refs["upd_status"].text = str(msg)
	if ui_refs.get("upd_btn"):
		ui_refs["upd_btn"].disabled = false
		ui_refs["upd_btn"].text = "Install Verified Update"

func _on_updater_error(msg):
	if ui_refs.get("upd_status"):
		ui_refs["upd_status"].text = str(msg)
	if ui_refs.get("upd_btn"):
		ui_refs["upd_btn"].disabled = false

func _close_update_modal():
	if downloading_update and download_http:
		download_http.cancel_request()
		downloading_update = false
	_show_screen("settings")

func _show_toast(msg):
	if toast_lbl:
		toast_lbl.text = msg
		toast_lbl.visible = true
		toast_timer = 2.4
