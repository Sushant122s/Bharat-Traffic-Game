extends Spatial
# Bharat Traffic Escape — Native Godot 3.6.3 LTS (v7.1.0 Professional UI/UX Edition)
# Real Blender 5.3 sculpted .glb vehicles, 150 BFS-verified levels, 5 tall AAA mode cards,
# working Music/SFX bus toggles, Fail/Retry modal, Hero Garage (6 skins), Crane Lift,
# Free Green, English/Hinglish toggle, in-app OTA Update Check & crisp 3D Bazaar framing.

const PuzzleCoreScript = preload("res://scripts/PuzzleCore.gd")

const APP_VERSION_NAME = "7.1.0"
const APP_VERSION_CODE = 27
const UPDATE_MANIFEST_URL = "https://raw.githubusercontent.com/Sushant122s/Bharat-Traffic-Game/main/releases/latest.json"

const CELL = 1.28
const GRID = 6
const HALF = (GRID * CELL) / 2.0

# Luxury Dark Navy / Graphite / Metallic Gold Design System
const COL_BG_DARK = Color("#080e1a")
const COL_CARD = Color("#0e1729")
const COL_CARD_HI = Color("#162238")
const COL_CARD_DEEP = Color("#0b1220")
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
	"classic": {"en_sub": "150 stages • Easy to Master • Relaxed puzzles", "hi_sub": "150 levels • Easy se Master tak • Classic puzzle", "tag": "1x COINS"},
	"extreme": {"en_sub": "30 tight jams • Optimal +1 moves • High skill", "hi_sub": "30 mushkil jams • Tight moves limit", "tag": "3x COINS"},
	"time_attack": {"en_sub": "30 speed runs • Beat the countdown timer", "hi_sub": "30 fast levels • Timer khatam hone se pehle", "tag": "2x COINS"},
	"emergency": {"en_sub": "30 rescue missions • Red Signal & Phatak gates", "hi_sub": "30 rescue levels • Siren, Signal aur Phatak", "tag": "2.2x COINS"},
	"monsoon_night": {"en_sub": "30 night & rain stages • Wet reflections & glow", "hi_sub": "30 raat aur baarish ke levels • Neon glow", "tag": "2x COINS"}
}

const ENV_THEME = {
	"indian_city": {
		"sky_tex": "res://textures/sky_day.jpg", "road_alb": "res://textures/asphalt_tile_day.png",
		"sky": Color("#3b82f6"), "horizon": Color("#fde68a"), "fog": Color("#cfc5b2"), "ground": Color("#466e40"),
		"sun": Color("#fff5d6"), "sun_i": 1.24, "amb": Color("#cbd5e1"), "amb_i": 0.62, "exposure": 1.05,
		"curb": Color("#f59e0b"), "road": Color("#ffffff"), "road_rough": 0.84, "road_metal": 0.04,
		"night": false, "rain": false, "village": false, "festival": false
	},
	"mumbai_city": {
		"sky_tex": "res://textures/sky_day.jpg", "road_alb": "res://textures/asphalt_tile_day.png",
		"sky": Color("#0284c7"), "horizon": Color("#fed7aa"), "fog": Color("#d0bfa9"), "ground": Color("#435061"),
		"sun": Color("#ffedd5"), "sun_i": 1.20, "amb": Color("#cbd5e1"), "amb_i": 0.60, "exposure": 1.04,
		"curb": Color("#facc15"), "road": Color("#f1f5f9"), "road_rough": 0.82, "road_metal": 0.05,
		"night": false, "rain": false, "village": false, "festival": false
	},
	"delhi_city": {
		"sky_tex": "res://textures/sky_day.jpg", "road_alb": "res://textures/asphalt_tile_day.png",
		"sky": Color("#2563eb"), "horizon": Color("#fef08a"), "fog": Color("#cbd9ea"), "ground": Color("#4c7947"),
		"sun": Color("#fffbeb"), "sun_i": 1.22, "amb": Color("#dbeafe"), "amb_i": 0.64, "exposure": 1.05,
		"curb": Color("#16a34a"), "road": Color("#ffffff"), "road_rough": 0.84, "road_metal": 0.04,
		"night": false, "rain": false, "village": false, "festival": false
	},
	"highway": {
		"sky_tex": "res://textures/sky_sunset.jpg", "road_alb": "res://textures/asphalt_tile_highway.png",
		"sky": Color("#3730a3"), "horizon": Color("#fb923c"), "fog": Color("#c99978"), "ground": Color("#8e7245"),
		"sun": Color("#fdba74"), "sun_i": 1.24, "amb": Color("#fed7aa"), "amb_i": 0.56, "exposure": 1.04,
		"curb": Color("#facc15"), "road": Color("#f8fafc"), "road_rough": 0.80, "road_metal": 0.05,
		"night": false, "rain": false, "village": false, "festival": false
	},
	"indian_village": {
		"sky_tex": "res://textures/sky_day.jpg", "road_alb": "res://textures/asphalt_tile_village.png",
		"sky": Color("#38bdf8"), "horizon": Color("#fef3c7"), "fog": Color("#c6d9c9"), "ground": Color("#558227"),
		"sun": Color("#fef9c3"), "sun_i": 1.22, "amb": Color("#e0f2fe"), "amb_i": 0.64, "exposure": 1.06,
		"curb": Color("#b45309"), "road": Color("#ffffff"), "road_rough": 0.90, "road_metal": 0.02,
		"night": false, "rain": false, "village": true, "festival": false
	},
	"rainy_city": {
		"sky_tex": "res://textures/sky_rain.jpg", "road_alb": "res://textures/asphalt_tile_rain.png",
		"sky": Color("#0f2238"), "horizon": Color("#4b6782"), "fog": Color("#1b2e44"), "ground": Color("#192634"),
		"sun": Color("#93c5fd"), "sun_i": 0.94, "amb": Color("#60a5fa"), "amb_i": 0.56, "exposure": 1.08,
		"curb": Color("#38bdf8"), "road": Color("#dbeafe"), "road_rough": 0.26, "road_metal": 0.24,
		"night": true, "rain": true, "village": false, "festival": false
	},
	"coastal_night": {
		"sky_tex": "res://textures/sky_night.jpg", "road_alb": "res://textures/asphalt_tile_night.png",
		"sky": Color("#070e26"), "horizon": Color("#1e3a6e"), "fog": Color("#0c1832"), "ground": Color("#0c1730"),
		"sun": Color("#93c5fd"), "sun_i": 0.88, "amb": Color("#3b82f6"), "amb_i": 0.54, "exposure": 1.10,
		"curb": Color("#38bdf8"), "road": Color("#cbd5e1"), "road_rough": 0.36, "road_metal": 0.20,
		"night": true, "rain": false, "village": false, "festival": false
	},
	"festival_city": {
		"sky_tex": "res://textures/sky_festival.jpg", "road_alb": "res://textures/asphalt_tile_night.png",
		"sky": Color("#240b36"), "horizon": Color("#c2410c"), "fog": Color("#3f1612"), "ground": Color("#241932"),
		"sun": Color("#fcd34d"), "sun_i": 1.02, "amb": Color("#f59e0b"), "amb_i": 0.52, "exposure": 1.08,
		"curb": Color("#f97316"), "road": Color("#e2e8f0"), "road_rough": 0.44, "road_metal": 0.16,
		"night": true, "rain": false, "village": false, "festival": true
	}
}

const HERO_SKINS = [
	{"id": "saffron", "en": "Saffron Blaze", "hi": "Kesariya Blaze", "color": "#f97316", "cost": 0},
	{"id": "royal_blue", "en": "Royal Blue", "hi": "Royal Neela", "color": "#2563eb", "cost": 100},
	{"id": "emerald", "en": "Emerald Mint", "hi": "Panna Hara", "color": "#10b981", "cost": 150},
	{"id": "crimson", "en": "Crimson Red", "hi": "Gahra Laal", "color": "#dc2626", "cost": 200},
	{"id": "pearl", "en": "Pearl White", "hi": "Moti Safed", "color": "#f1f5f9", "cost": 250},
	{"id": "gold", "en": "Maharaja Gold", "hi": "Maharaja Gold", "color": "#eab308", "cost": 300}
]

const I18N = {
	"en": {
		"title_sub": "TRAFFIC ESCAPE",
		"play_now": "PLAY NOW",
		"classic_150": "Classic • 150 Levels",
		"garage": "GARAGE",
		"set": "SETTINGS",
		"select_mode": "GAME MODES",
		"back_menu": "Back to Menu",
		"back_modes": "Back to Modes",
		"back": "Done",
		"undo": "Undo",
		"reset": "Reset",
		"horn": "Horn",
		"hint": "Hint",
		"crane": "Crane",
		"free_green": "Free Green",
		"paused": "PAUSED",
		"resume": "Resume Game",
		"restart": "Restart Level",
		"main_menu": "Main Menu",
		"road_cleared": "ROAD CLEARED!",
		"level_failed": "OUT OF LUCK!",
		"fail_moves": "You ran out of moves.",
		"fail_time": "Time ran out!",
		"retry": "Try Again",
		"next_level": "Next Level",
		"replay": "Replay",
		"settings": "SETTINGS",
		"music": "Music",
		"sfx": "Sound FX",
		"on": "ON",
		"off": "OFF",
		"lang_btn": "Language: English",
		"check_update": "Check for Update",
		"checking_update": "Checking for updates...",
		"up_to_date": "Latest version installed (v7.1.0)!",
		"update_found": "New update found! Opening download...",
		"update_err": "Could not check updates. Check internet.",
		"garage_title": "HERO GARAGE",
		"equipped": "EQUIPPED",
		"use": "SELECT",
		"crane_tip": "Tap any blocking vehicle to lift!",
		"crane_empty": "No Crane Lifts left!",
		"crane_cancel": "Crane cancelled.",
		"crane_hero": "Cannot lift the hero car!",
		"crane_done": "Vehicle lifted!",
		"green_empty": "No Free Green left!",
		"green_open": "Signal & Gate are already OPEN!",
		"green_done": "Signal & Phatak OPEN!",
		"need_coins": "Not enough coins!",
		"gate_open": "GATE OPEN",
		"gate_shut": "GATE SHUT",
		"locked_toast": "Locked! Slide other vehicles first.",
		"phatak_toast_open": "Railway Phatak OPEN!",
		"phatak_toast_shut": "Railway Phatak CLOSED!",
		"sig_toast_red": "Signal is RED! Tap Signal button.",
		"mode_classic": "Classic Escape",
		"mode_extreme": "Extreme Jam",
		"mode_time_attack": "Time Attack",
		"mode_emergency": "Emergency Rescue",
		"mode_monsoon_night": "Monsoon & Night"
	},
	"hi": {
		"title_sub": "BHARAT • 3D PUZZLE",
		"play_now": "ABHI KHELEIN",
		"classic_150": "Classic • 150 Levels",
		"garage": "GARAGE",
		"set": "SETTING",
		"select_mode": "GAME MODES",
		"back_menu": "Menu Par Wapas",
		"back_modes": "Modes Par Wapas",
		"back": "Theek Hai",
		"undo": "Undo",
		"reset": "Reset",
		"horn": "Horn",
		"hint": "Hint",
		"crane": "Crane",
		"free_green": "Free Green",
		"paused": "RUKA HUA",
		"resume": "Jaari Rakhein",
		"restart": "Phir Se Shuru",
		"main_menu": "Main Menu",
		"road_cleared": "RAASTA SAAF!",
		"level_failed": "KOI BAAT NAHI!",
		"fail_moves": "Moves khatam ho gaye.",
		"fail_time": "Time khatam ho gaya!",
		"retry": "Dobara Koshish",
		"next_level": "Agla Level",
		"replay": "Dobara Khelein",
		"settings": "SETTINGS",
		"music": "Sangeet",
		"sfx": "Sound FX",
		"on": "CHALU",
		"off": "BAND",
		"lang_btn": "Bhasha: Hinglish",
		"check_update": "Update Check Karein",
		"checking_update": "Update check ho raha hai...",
		"up_to_date": "Latest version hai (v7.1.0)!",
		"update_found": "Naya update mila! Download khul raha hai...",
		"update_err": "Update check nahi hua. Internet check karein.",
		"garage_title": "HERO GARAGE",
		"equipped": "LAGA HAI",
		"use": "CHUNEIN",
		"crane_tip": "Hatane ke liye kisi gaadi par tap karein!",
		"crane_empty": "Crane Lift khatam!",
		"crane_cancel": "Crane band kiya.",
		"crane_hero": "Hero car nahi utha sakte!",
		"crane_done": "Gaadi hata di gayi!",
		"green_empty": "Free Green khatam!",
		"green_open": "Signal aur Phatak pehle se khule hain!",
		"green_done": "Signal aur Phatak KHULE!",
		"need_coins": "Coins kam hain!",
		"gate_open": "PHATAK KHULA",
		"gate_shut": "PHATAK BAND",
		"locked_toast": "Locked! Pehle dusri gaadi hilayein.",
		"phatak_toast_open": "Railway Phatak KHULA!",
		"phatak_toast_shut": "Railway Phatak BAND!",
		"sig_toast_red": "Signal LAAL hai! Signal button dabayein.",
		"mode_classic": "Classic Escape",
		"mode_extreme": "Extreme Jam",
		"mode_time_attack": "Time Attack",
		"mode_emergency": "Emergency Rescue",
		"mode_monsoon_night": "Monsoon & Night"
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

var world_env: WorldEnvironment
var sun_light: DirectionalLight
var fill_light: DirectionalLight
var cam: Camera
var board_root: Spatial
var env_root: Spatial
var vehicles_root: Spatial
var traffic_root: Spatial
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
var exit_anim_t = -1.0
var exit_start_x = 0.0
var crane_mode = false
var update_http: HTTPRequest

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
var levels_mode_id = "classic"
var levels_title_lbl: Label
var levels_sub_lbl: Label
var toast_lbl: Label
var toast_timer = 0.0
var ui_refs = {}

# Automated screenshot capture (active only when BTE_CAPTURE_DIR is set)
var capture_active = false
var capture_dir = ""
var capture_step = 0
var capture_wait = 0

func _ready():
	_init_fonts()
	core.load_levels_json()
	_build_shadow_texture()
	_setup_world()
	_setup_ui()

	update_http = HTTPRequest.new()
	update_http.timeout = 12
	add_child(update_http)
	update_http.connect("request_completed", self, "_on_update_response")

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

	font_title = _make_font(fd_bold, 62, 4, Color(0.03, 0.06, 0.14, 0.96))
	font_subtitle = _make_font(fd_semi, 19, 2, Color(0.03, 0.06, 0.14, 0.95))
	font_head = _make_font(fd_bold, 28, 0, Color.transparent)
	font_card_title = _make_font(fd_bold, 22, 0, Color.transparent)
	font_btn = _make_font(fd_semi, 20, 0, Color.transparent)
	font_btn_sm = _make_font(fd_semi, 16, 0, Color.transparent)
	font_pill = _make_font(fd_bold, 17, 0, Color.transparent)
	font_small = _make_font(fd_med, 14, 0, Color.transparent)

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

func _get_hero_skin_color():
	var sid = str(SaveManager.data.get("selected_skin", "saffron"))
	for sk in HERO_SKINS:
		if sk["id"] == sid:
			return Color(sk["color"])
	return Color("#f97316")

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
	confetti_fx.amount = 70
	confetti_fx.lifetime = 1.8
	confetti_fx.explosiveness = 0.85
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

func _position_camera(is_menu):
	var shake_x = sin(clock * 65.0) * bump_shake * 0.12 if bump_shake > 0.001 else 0.0
	if is_menu:
		var ang = sin(clock * 0.22) * 0.14
		cam.look_at_from_position(Vector3(-1.3 + sin(ang) * 0.8, 10.6, 18.8 + cos(ang) * 0.4), Vector3(0.18, 0.2, -0.5), Vector3.UP)
	else:
		# Framed slightly wider so ALL 4 Bazaar shops, EXIT gate & signal are 100% unclipped!
		cam.look_at_from_position(Vector3(0.28 + shake_x, 19.6, 15.2), Vector3(0.28, -0.1, -0.15), Vector3.UP)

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

	# Textured surrounding grass / terrain
	var g_mesh = MeshInstance.new()
	var gp = PlaneMesh.new()
	gp.size = Vector2(120, 120)
	g_mesh.mesh = gp
	g_mesh.cast_shadow = GeometryInstance.SHADOW_CASTING_SETTING_OFF
	var g_col = Color("#18212e") if pal["night"] else (Color("#89a868") if pal["village"] else Color("#6e8d62"))
	g_mesh.material_override = _make_mat(g_col, 0.94, 0.0, null, 0.0, "res://textures/terrain_grass.png", Vector3(18, 18, 1))
	g_mesh.translation = Vector3(0, -0.26, 0)
	env_root.add_child(g_mesh)

	# Sidewalk plaza apron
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

	# Asphalt board base slab + seamless top PlaneMesh (exact y = 0.0)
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

	# Subtle crisp grid lines
	var line_mat = _make_mat(Color(0.55, 0.72, 0.92, 0.28) if pal["night"] else Color(1, 1, 1, 0.20), 0.7, 0.0)
	line_mat.flags_transparent = true
	for k in range(1, GRID):
		var p = -HALF + k * CELL
		_add_box(board_root, Vector3(p, 0.003, 0), Vector3(0.022, 0.004, GRID * CELL), line_mat)
		_add_box(board_root, Vector3(0, 0.003, p), Vector3(GRID * CELL, 0.004, 0.022), line_mat)

	# EXIT row dashes + Zebra crossing
	var exit_z = (2 + 0.5) * CELL - HALF
	var dash_col = Color("#38bdf8") if pal["night"] else Color("#facc15")
	var dash_mat = _make_mat(dash_col, 0.35, 0.1, dash_col if pal["night"] else null, 1.1)
	for dc in range(GRID - 1):
		_add_box(board_root, Vector3(-HALF + (dc + 0.5) * CELL, 0.004, exit_z), Vector3(CELL * 0.54, 0.006, 0.075), dash_mat)
	for zi in range(4):
		_add_box(board_root, Vector3(HALF - 0.24, 0.004, exit_z - 0.42 + zi * 0.28), Vector3(0.32, 0.006, 0.15), _make_mat(Color("#f8fafc"), 0.65, 0.0))

	# Exit lane road extension
	var ex_top = MeshInstance.new()
	var exm = PlaneMesh.new()
	exm.size = Vector2(9.0, CELL * 0.96)
	ex_top.mesh = exm
	ex_top.cast_shadow = GeometryInstance.SHADOW_CASTING_SETTING_OFF
	ex_top.material_override = road_mat
	ex_top.translation = Vector3(HALF + 4.5, -0.002, exit_z)
	board_root.add_child(ex_top)
	_add_box(board_root, Vector3(HALF + 4.5, -0.032, exit_z), Vector3(9.0, 0.056, CELL * 0.96), _make_mat(Color("#1e293b"), 0.8))

	# Alternating curb stones (open at EXIT row 2 right edge!)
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

	# LED cat-eye studs along perimeter curb in night/rain modes
	if pal["night"]:
		var stud_mat = _make_mat(Color("#38bdf8"), 0.2, 0.1, Color("#38bdf8"), 2.4)
		for i in range(GRID + 1):
			var sp = -HALF + i * CELL
			_add_box(board_root, Vector3(sp, 0.19, -HALF - 0.13), Vector3(0.10, 0.03, 0.08), stud_mat)
			_add_box(board_root, Vector3(sp, 0.19, HALF + 0.13), Vector3(0.10, 0.03, 0.08), stud_mat)

	# EXIT Archway pulled slightly inward so "EXIT ->" is 100% unclipped on 9:16 portrait phones!
	var pil_mat = _make_mat(pal["curb"], 0.35, 0.28)
	_add_box(board_root, Vector3(HALF + 0.24, 1.25, exit_z - CELL * 0.58), Vector3(0.18, 2.50, 0.18), pil_mat)
	_add_box(board_root, Vector3(HALF + 0.24, 1.25, exit_z + CELL * 0.58), Vector3(0.18, 2.50, 0.18), pil_mat)
	_add_box(board_root, Vector3(HALF + 0.24, 2.48, exit_z), Vector3(0.18, 0.13, CELL * 1.32), pil_mat)
	_add_box(board_root, Vector3(HALF + 0.06, 2.74, exit_z), Vector3(1.26, 0.36, 0.10), _make_mat(Color("#0f172a"), 0.4, 0.3))
	var ex_sign = _make_sign_quad("res://textures/signs/sign_exit.png", Vector2(1.20, 0.32), pal["night"])
	ex_sign.translation = Vector3(HALF + 0.06, 2.74, exit_z + 0.065)
	board_root.add_child(ex_sign)

	# Railway Phatak Boom Gate
	boom_arm = Spatial.new()
	boom_arm.translation = Vector3(HALF + 0.24, 0.72, exit_z - CELL * 0.50)
	for bi in range(4):
		var bm = _make_mat(Color("#ef4444") if bi % 2 == 0 else Color("#ffffff"), 0.35)
		_add_box(boom_arm, Vector3(0, 0, 0.16 + bi * 0.30), Vector3(0.09, 0.11, 0.28), bm)
	board_root.add_child(boom_arm)

	# Traffic Signal Pole
	_add_box(board_root, Vector3(HALF + 0.36, 1.05, exit_z + CELL * 0.88), Vector3(0.10, 2.1, 0.10), _make_mat(Color("#1f2937"), 0.4, 0.6))
	_add_box(board_root, Vector3(HALF + 0.36, 2.08, exit_z + CELL * 0.88), Vector3(0.26, 0.58, 0.22), _make_mat(Color("#0f172a"), 0.5))
	sig_red_mat = _make_mat(Color("#ef4444"), 0.2, 0.1, Color("#ef4444"), 0.15)
	sig_green_mat = _make_mat(Color("#22c55e"), 0.2, 0.1, Color("#22c55e"), 2.0)
	_add_sphere(board_root, Vector3(HALF + 0.36, 2.22, exit_z + CELL * 0.88 + 0.13), 0.08, sig_red_mat)
	_add_sphere(board_root, Vector3(HALF + 0.36, 1.94, exit_z + CELL * 0.88 + 0.13), 0.08, sig_green_mat)

	# Corner streetlamps
	for lx in [-HALF - 0.62, HALF + 0.62]:
		for lz in [-HALF - 0.62, HALF + 0.62]:
			_add_street_lamp(Vector3(lx, 0, lz), pal["night"])

	# Background Indian Bazaar Buildings — tighter spacing so ALL 4 shop names fit cleanly unclipped!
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

	# Distant Indian City Skyline Silhouettes
	var sky_col = Color("#101d32") if pal["night"] else Color("#71839c")
	var sky_mat = _make_mat(sky_col, 0.92, 0.0)
	var towers = [
		[-16, 8.5, 4.5], [-11.5, 12.0, 3.6], [-7.0, 9.2, 4.0], [-2.5, 14.0, 3.2],
		[2.2, 10.8, 3.8], [6.8, 13.0, 3.4], [11.5, 9.5, 4.2], [16.5, 11.2, 4.4]
	]
	for t in towers:
		_add_box(env_root, Vector3(t[0], t[1] * 0.5 - 0.5, -18.5), Vector3(t[2], t[1], 3.0), sky_mat)

	# Iconic CHAI TAPRI Stall
	_add_chai_tapri(Vector3(-HALF - 1.95, -0.02, HALF - 1.1), pal["night"])

	# Festival string lights
	if pal["festival"] or pal["night"]:
		var f_cols = [Color("#fbbf24"), Color("#f97316"), Color("#38bdf8"), Color("#fb7185")]
		for fi in range(11):
			var fx = -HALF + fi * (GRID * CELL / 10.0)
			var fy = 2.75 - sin(float(fi) / 10.0 * PI) * 0.36
			var fc = f_cols[fi % f_cols.size()]
			_add_sphere(env_root, Vector3(fx, fy, -HALF - 1.15), 0.06, _make_mat(fc, 0.2, 0.0, fc, 2.2))

	# Outer Avenue + Moving Traffic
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

	var awn_col = Color("#991b1b") if idx % 2 == 0 else Color("#0f766e")
	var awn = _add_box(env_root, pos + Vector3(0, 0.90, sz.z * 0.5 + 0.30), Vector3(sz.x * 0.88, 0.08, 0.58), _make_mat(awn_col, 0.8))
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
	_add_sphere(env_root, pos + Vector3(0.0, 1.66, 0.16), 0.085, _make_mat(Color("#fef08a"), 0.1, 0.0, Color("#fbbf24"), 2.6 if is_night else 0.8))
	if is_night:
		var l = OmniLight.new()
		l.translation = pos + Vector3(0, 1.5, 0.25)
		l.light_color = Color("#fb923c")
		l.light_energy = 1.9
		l.omni_range = 4.2
		env_root.add_child(l)

func _add_tree(pos):
	_add_box(env_root, pos + Vector3(0, 0.58, 0), Vector3(0.22, 1.16, 0.22), _make_mat(Color("#6d3f18"), 0.92))
	_add_sphere(env_root, pos + Vector3(0, 1.42, 0), 0.60, _make_mat(Color("#15803d"), 0.74))
	_add_sphere(env_root, pos + Vector3(0.36, 1.28, 0.18), 0.42, _make_mat(Color("#16a34a"), 0.72))
	_add_sphere(env_root, pos + Vector3(-0.28, 1.60, -0.15), 0.38, _make_mat(Color("#4ade80"), 0.68))

func _spawn_outer_traffic():
	var specs = [
		{"t": "sedan", "col": "#38bdf8", "x": -10.0, "z": HALF + 1.95, "dir": 1, "spd": 3.4},
		{"t": "auto", "col": "#16a34a", "x": 4.0, "z": HALF + 1.95, "dir": 1, "spd": 2.4},
		{"t": "suv", "col": "#f43f5e", "x": 11.0, "z": HALF + 2.95, "dir": -1, "spd": 3.0},
		{"t": "bus", "col": "#facc15", "x": -4.0, "z": HALF + 2.95, "dir": -1, "spd": 2.2}
	]
	for sp in specs:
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

func _tint_body_recursive(node, col, vtype = "sedan", collect_strobes = false, strobe_list = []):
	if node is MeshInstance and node.mesh:
		for s in range(node.mesh.get_surface_count()):
			var mat = node.get_active_material(s)
			if mat is SpatialMaterial:
				var rn = mat.resource_name
				if "BodyPaint" in rn:
					var copy = mat.duplicate() as SpatialMaterial
					copy.albedo_color = col
					copy.roughness = 0.22
					copy.metallic = 0.16
					node.set_surface_material(s, copy)
				elif "Accent" in rn:
					# Fix salmon-pink default roof/tarp accent clash across trucks/autos/buses!
					var acopy = mat.duplicate() as SpatialMaterial
					if vtype in ["truck", "mini_truck"]:
						acopy.albedo_color = Color("#1e3a5f") # Clean canvas tarpaulin navy
					elif vtype == "fire_engine":
						acopy.albedo_color = Color("#f8fafc")
					elif vtype in ["auto", "e_rickshaw"]:
						acopy.albedo_color = Color("#facc15") # Classic yellow Indian auto hood
					elif vtype in ["bus", "school_bus"]:
						acopy.albedo_color = Color("#fef3c7") # Crisp cream bus trim
					elif vtype == "ambulance":
						acopy.albedo_color = Color("#dc2626") # Red medical cross
					else:
						acopy.albedo_color = col.lightened(0.25)
					acopy.roughness = 0.42
					acopy.metallic = 0.08
					node.set_surface_material(s, acopy)
				elif collect_strobes and ("StrobeRed" in rn or "StrobeBlue" in rn):
					var scopy = mat.duplicate() as SpatialMaterial
					scopy.emission_enabled = true
					node.set_surface_material(s, scopy)
					strobe_list.append({"mat": scopy, "is_red": "StrobeRed" in rn})
	for c in node.get_children():
		_tint_body_recursive(c, col, vtype, collect_strobes, strobe_list)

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
				if vtype == "school_bus":
					col = Color("#eab308")
				elif vtype == "police":
					col = Color("#1d4ed8")
				elif vtype == "fire_engine":
					col = Color("#dc2626")
				elif vtype in ["auto", "e_rickshaw"]:
					col = Color("#16a34a")
				elif vtype == "ambulance":
					col = Color("#f8fafc")
			var is_emerg = vtype in ["ambulance", "police", "fire_engine"]
			_tint_body_recursive(inst, col, vtype, is_emerg, strobe_list)
			root.add_child(inst)

			if is_emerg and is_night:
				strobe_light = OmniLight.new()
				strobe_light.translation = Vector3(0, 1.35, 0)
				strobe_light.omni_range = 3.8
				strobe_light.light_energy = 1.6
				strobe_light.light_color = Color("#ef4444")
				root.add_child(strobe_light)
		else:
			var fb = _add_box(root, Vector3(0, 0.4, 0), Vector3(int(v["len"]) * CELL - 0.4, 0.65, 0.72), _make_mat(_get_hero_skin_color() if is_hero else Color(str(v.get("color", "#3b82f6"))), 0.25, 0.3))
			if str(v["dir"]) == "V":
				fb.rotation_degrees.y = -90.0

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

		vehicles_root.add_child(root)
		vehicle_nodes[vid] = {"root": root, "target": root.translation, "data": v, "strobes": strobe_list, "strobe_light": strobe_light}

func _load_stage_visuals(mode_id, stage_num, keep_orbit = false):
	if not core.start_stage(mode_id, stage_num):
		return
	var env_id = str(core.current_level.get("environment", "indian_city"))
	_apply_environment(env_id)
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
		var target_rx = -1.38 if (not core.has_phatak or core.phatak_open) else -0.04
		boom_arm.rotation.x = lerp(boom_arm.rotation.x, target_rx, min(1.0, delta * 8.0))

	if hero_beacon:
		hero_beacon.translation.y = 1.54 + sin(clock * 4.8) * 0.12
		hero_beacon.rotation.y += delta * 2.4

	if hint_group:
		hint_group.translation.y = sin(clock * 6.0) * 0.10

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
			_start_level("classic", 1)
			capture_step = 1; capture_wait = 6
		1:
			vp_img.save_png(capture_dir + "/shot_02_classic_l1.png")
			_start_level("monsoon_night", 1)
			capture_step = 2; capture_wait = 8
		2:
			vp_img.save_png(capture_dir + "/shot_03_monsoon_night.png")
			_start_level("emergency", 5)
			capture_step = 3; capture_wait = 6
		3:
			vp_img.save_png(capture_dir + "/shot_04_emergency_l5.png")
			_open_modes()
			capture_step = 4; capture_wait = 4
		4:
			vp_img.save_png(capture_dir + "/shot_05_modes.png")
			_open_levels("classic")
			capture_step = 5; capture_wait = 4
		5:
			vp_img.save_png(capture_dir + "/shot_06_levels.png")
			_open_garage()
			capture_step = 6; capture_wait = 4
		6:
			vp_img.save_png(capture_dir + "/shot_07_garage.png")
			_open_settings()
			capture_step = 7; capture_wait = 4
		7:
			vp_img.save_png(capture_dir + "/shot_08_settings.png")
			_show_fail("moves")
			capture_step = 8; capture_wait = 4
		8:
			vp_img.save_png(capture_dir + "/shot_09_fail.png")
			capture_active = false
			get_tree().quit(0)

# Use _unhandled_input so tapping UI buttons (Pause/Undo/Crane/etc.) NEVER drags a vehicle behind them!
func _unhandled_input(event):
	if screen_name != "gameplay" or core.state != "playing":
		return
	if event is InputEventMouseButton and event.button_index == BUTTON_LEFT:
		if event.pressed:
			_begin_drag(event.position)
		else:
			_end_drag()
	elif event is InputEventMouseMotion and drag_vid != "":
		_move_drag(event.position)

func _ray_to_ground(screen_pos):
	var orig = cam.project_ray_origin(screen_pos)
	var dir = cam.project_ray_normal(screen_pos)
	return Plane(Vector3.UP, 0.0).intersects_ray(orig, dir)

func _begin_drag(screen_pos):
	var hit = _ray_to_ground(screen_pos)
	if hit == null:
		return
	var gx = int(floor((hit.x + HALF) / CELL))
	var gy = int(floor((hit.z + HALF) / CELL))
	if gx < 0 or gx >= GRID or gy < 0 or gy >= GRID:
		return
	var occ = core.build_occupancy(core.vehicles, GRID)
	var vid = occ[gy * GRID + gx]
	if vid == null:
		return
	if crane_mode:
		var lr = core.crane_lift_vehicle(str(vid))
		if not lr.get("ok", false):
			bump_shake = 0.8
			AudioManager.play_sfx("bump")
			_show_toast(_tr("crane_hero"))
			return
		crane_mode = false
		SaveManager.consume_powerup("crane_lifts")
		if vehicle_nodes.has(str(vid)):
			vehicle_nodes[str(vid)]["root"].queue_free()
			vehicle_nodes.erase(str(vid))
		_clear_hint()
		AudioManager.play_sfx("unlock", 1.15)
		_show_toast(_tr("crane_done"))
		if lr.get("won", false):
			_trigger_exit()
		elif lr.get("blocked_phatak", false):
			_show_toast(_tr("phatak_toast_shut"))
		elif lr.get("blocked_signal", false):
			_show_toast(_tr("sig_toast_red"))
		_update_hud()
		return
	if core.is_locked(vid):
		bump_shake = 1.0
		AudioManager.play_sfx("bump")
		_show_toast(_tr("locked_toast"))
		return
	drag_vid = str(vid)
	var v = core.get_vehicle(drag_vid)
	drag_bounds = core.get_slide_bounds(drag_vid)
	drag_axis = str(v["dir"])
	drag_start_world = hit
	drag_start_grid = Vector2(float(v["x"]), float(v["y"]))

func _move_drag(screen_pos):
	if drag_vid == "" or not vehicle_nodes.has(drag_vid):
		return
	var hit = _ray_to_ground(screen_pos)
	if hit == null:
		return
	var v = core.get_vehicle(drag_vid)
	var delta_g = (hit.x - drag_start_world.x) / CELL if drag_axis == "H" else (hit.z - drag_start_world.z) / CELL
	var base_p = drag_start_grid.x if drag_axis == "H" else drag_start_grid.y
	var clamped = clamp(base_p + delta_g, float(drag_bounds["min"]), float(drag_bounds["max"]))
	var nx = clamped if drag_axis == "H" else drag_start_grid.x
	var ny = drag_start_grid.y if drag_axis == "H" else clamped
	vehicle_nodes[drag_vid]["root"].translation = _grid_to_world(nx, ny, int(v["len"]), drag_axis)

func _end_drag():
	if drag_vid == "":
		return
	var vid = drag_vid
	drag_vid = ""
	var v = core.get_vehicle(vid)
	if v == null or not vehicle_nodes.has(vid):
		return
	var pos = vehicle_nodes[vid]["root"].translation
	var sx = float(v["len"]) if drag_axis == "H" else 1.0
	var sz = float(v["len"]) if drag_axis == "V" else 1.0
	var snapped = int(round((pos.x + HALF) / CELL - sx * 0.5)) if drag_axis == "H" else int(round((pos.z + HALF) / CELL - sz * 0.5))
	var fx = snapped if drag_axis == "H" else int(v["x"])
	var fy = int(v["y"]) if drag_axis == "H" else snapped
	var r = core.move_vehicle(vid, fx, fy)
	_sync_all_targets()
	if r.get("moved", false):
		_clear_hint()
		var now = clock
		combo_count = min(8, combo_count + 1) if (now - last_move_time < 4.5) else 1
		last_move_time = now
		AudioManager.play_sfx("coin", 0.9 + combo_count * 0.08)
		if r.get("unlocked", false):
			AudioManager.play_sfx("unlock")
			_show_toast("Vehicle Unlocked!")
		if r.get("phatak_toggled", false):
			_show_toast(_tr("phatak_toast_open") if core.phatak_open else _tr("phatak_toast_shut"))
	elif r.get("hit_boundary", false):
		bump_shake = 0.8
		AudioManager.play_sfx("bump")

	if r.get("blocked_phatak", false):
		_show_toast(_tr("phatak_toast_shut"))
	elif r.get("blocked_signal", false):
		_show_toast(_tr("sig_toast_red"))
	elif r.get("won", false):
		_trigger_exit()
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

# ================= PROFESSIONAL DARK NAVY & GOLD UI SYSTEM =================

func _style_box(bg, border = null, radius = 14, bw = 1, pad_x = 14, pad_y = 8):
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

func _make_btn(text, bg, fg = Color.white, radius = 14, h = 56, font = null, pad_x = 14, border_col = null, bw = 1):
	var b = Button.new()
	b.text = text
	b.rect_min_size = Vector2(0, h)
	b.add_font_override("font", font if font else font_btn)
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

func _pill(txt, border = null):
	var l = _make_lbl(txt, font_pill, COL_GOLD_SOFT)
	l.valign = Label.VALIGN_CENTER
	l.rect_min_size = Vector2(102, 48)
	l.add_stylebox_override("normal", _style_box(Color(0.04, 0.07, 0.14, 0.92), border if border else Color(0.96, 0.72, 0.26, 0.55), 14, 1, 14, 6))
	return l

func _setup_ui():
	ui_layer = CanvasLayer.new()
	add_child(ui_layer)

	# ---------------- 1. MAIN MENU (Clean Framed Luxury Showcase) ----------------
	panel_menu = _make_full_control()
	var top_vig = TextureRect.new()
	top_vig.texture = _load_tex("res://ui/top_vignette.png")
	top_vig.expand = true
	top_vig.stretch_mode = TextureRect.STRETCH_SCALE
	top_vig.anchor_right = 1.0; top_vig.anchor_bottom = 0.36
	top_vig.mouse_filter = Control.MOUSE_FILTER_IGNORE
	panel_menu.add_child(top_vig)

	var bot_vig = TextureRect.new()
	bot_vig.texture = _load_tex("res://ui/top_vignette.png")
	bot_vig.expand = true
	bot_vig.flip_v = true
	bot_vig.stretch_mode = TextureRect.STRETCH_SCALE
	bot_vig.anchor_top = 0.72; bot_vig.anchor_right = 1.0; bot_vig.anchor_bottom = 1.0
	bot_vig.mouse_filter = Control.MOUSE_FILTER_IGNORE
	panel_menu.add_child(bot_vig)

	var m_top = HBoxContainer.new()
	m_top.anchor_left = 0.04; m_top.anchor_right = 0.96; m_top.anchor_top = 0.028
	m_top.add_constant_override("separation", 8)
	var m_coins = _pill("₹ 120")
	m_coins.name = "MenuCoins"
	m_top.add_child(m_coins)
	var sp = Control.new(); sp.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	m_top.add_child(sp)
	var m_gar = _make_btn(_tr("garage"), Color(0.05, 0.08, 0.16, 0.92), COL_GOLD_SOFT, 14, 48, font_btn_sm, 14, Color(0.96, 0.72, 0.26, 0.45), 1)
	m_gar.connect("pressed", self, "_open_garage")
	var m_set = _make_btn(_tr("set"), Color(0.05, 0.08, 0.16, 0.92), COL_GOLD, 14, 48, font_btn_sm, 14, Color(0.96, 0.72, 0.26, 0.45), 1)
	m_set.connect("pressed", self, "_open_settings")
	m_top.add_child(m_gar); m_top.add_child(m_set)
	panel_menu.add_child(m_top)

	var title_box = VBoxContainer.new()
	title_box.anchor_left = 0.05; title_box.anchor_right = 0.95; title_box.anchor_top = 0.095
	title_box.add_constant_override("separation", -6)
	title_box.add_child(_make_lbl("BHARAT", font_title, Color.white))
	var badge_wrap = CenterContainer.new()
	var lbl_sub = _make_lbl("  " + _tr("title_sub") + "  ", font_subtitle, COL_GOLD_SOFT)
	lbl_sub.add_stylebox_override("normal", _style_box(Color(0.04, 0.07, 0.14, 0.88), COL_GOLD, 20, 1, 16, 4))
	badge_wrap.add_child(lbl_sub)
	title_box.add_child(badge_wrap)
	panel_menu.add_child(title_box)

	var m_bot_card = PanelContainer.new()
	m_bot_card.anchor_left = 0.05; m_bot_card.anchor_right = 0.95; m_bot_card.anchor_top = 0.742; m_bot_card.anchor_bottom = 0.968
	m_bot_card.add_stylebox_override("panel", _style_box(Color(0.03, 0.06, 0.12, 0.88), Color(0.96, 0.72, 0.26, 0.35), 22, 1, 18, 14))
	var m_bot = VBoxContainer.new()
	m_bot.add_constant_override("separation", 10)
	var btn_play = _make_btn(_tr("play_now"), COL_SAFFRON, Color.white, 16, 66, font_head, 16, Color("#fde68a"), 2)
	btn_play.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	btn_play.connect("pressed", self, "_open_modes")
	var btn_lvl = _make_btn(_tr("classic_150"), COL_CARD_HI, COL_GOLD_SOFT, 14, 48, font_btn, 14, Color(1, 1, 1, 0.16), 1)
	btn_lvl.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	btn_lvl.connect("pressed", self, "_open_levels", ["classic"])
	var wm = _make_lbl("Created by Sushant Pandey  •  v" + APP_VERSION_NAME, font_small, Color(1, 1, 1, 0.62))
	m_bot.add_child(btn_play); m_bot.add_child(btn_lvl); m_bot.add_child(wm)
	m_bot_card.add_child(m_bot)
	panel_menu.add_child(m_bot_card)
	ui_layer.add_child(panel_menu)
	ui_refs["garage_btn"] = m_gar
	ui_refs["set_btn"] = m_set
	ui_refs["title_sub"] = lbl_sub
	ui_refs["play_btn"] = btn_play
	ui_refs["classic_btn"] = btn_lvl

	# ---------------- 2. FULL-SCREEN TALL AAA GAME MODE CARDS ----------------
	panel_modes = ColorRect.new()
	panel_modes.color = Color(0.03, 0.05, 0.10, 0.96)
	panel_modes.anchor_right = 1.0; panel_modes.anchor_bottom = 1.0
	var mode_root = VBoxContainer.new()
	mode_root.anchor_left = 0.045; mode_root.anchor_right = 0.955; mode_root.anchor_top = 0.030; mode_root.anchor_bottom = 0.968
	mode_root.add_constant_override("separation", 10)

	var md_hdr = HBoxContainer.new()
	md_hdr.add_constant_override("separation", 10)
	var md_back = _make_btn("<", COL_CARD_HI, Color.white, 14, 50, font_head, 14, Color(1, 1, 1, 0.18), 1)
	md_back.rect_min_size = Vector2(56, 50)
	md_back.connect("pressed", self, "_show_screen", ["menu"])
	var md_title = _make_lbl(_tr("select_mode"), font_head, COL_GOLD)
	md_title.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	var md_coins = _pill("₹ 120")
	md_coins.name = "ModesCoins"
	md_hdr.add_child(md_back); md_hdr.add_child(md_title); md_hdr.add_child(md_coins)
	mode_root.add_child(md_hdr)

	var md_list = VBoxContainer.new()
	md_list.name = "ModeCards"
	md_list.size_flags_vertical = Control.SIZE_EXPAND_FILL
	md_list.add_constant_override("separation", 10)
	mode_root.add_child(md_list)

	var md_foot = _make_btn(_tr("back_menu"), COL_CARD, Color("#cbd5e1"), 14, 50, font_btn_sm)
	md_foot.connect("pressed", self, "_show_screen", ["menu"])
	mode_root.add_child(md_foot)
	panel_modes.add_child(mode_root)
	ui_layer.add_child(panel_modes)
	ui_refs["modes_title"] = md_title
	ui_refs["modes_back"] = md_foot
	ui_refs["modes_coins"] = md_coins

	# ---------------- 3. LEVELS GRID PANEL (Full-height spacious grid) ----------------
	panel_levels = ColorRect.new()
	panel_levels.color = Color(0.03, 0.05, 0.10, 0.96)
	panel_levels.anchor_right = 1.0; panel_levels.anchor_bottom = 1.0
	var lv_root = VBoxContainer.new()
	lv_root.anchor_left = 0.045; lv_root.anchor_right = 0.955; lv_root.anchor_top = 0.035; lv_root.anchor_bottom = 0.965
	lv_root.add_constant_override("separation", 12)

	var lv_hdr = HBoxContainer.new()
	lv_hdr.add_constant_override("separation", 10)
	var lv_back_top = _make_btn("<", COL_CARD_HI, Color.white, 14, 50, font_head, 14, Color(1, 1, 1, 0.18), 1)
	lv_back_top.rect_min_size = Vector2(56, 50)
	lv_back_top.connect("pressed", self, "_show_screen", ["modes"])
	var lv_tbox = VBoxContainer.new()
	lv_tbox.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	lv_tbox.add_constant_override("separation", -2)
	levels_title_lbl = _make_lbl("CLASSIC ESCAPE", font_head, COL_GOLD)
	levels_sub_lbl = _make_lbl("Unlocked 1 / 150", font_small, COL_TEXT_DIM)
	lv_tbox.add_child(levels_title_lbl); lv_tbox.add_child(levels_sub_lbl)
	lv_hdr.add_child(lv_back_top); lv_hdr.add_child(lv_tbox)
	lv_root.add_child(lv_hdr)

	var scroll = ScrollContainer.new()
	scroll.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	scroll.size_flags_vertical = Control.SIZE_EXPAND_FILL
	scroll.scroll_horizontal_enabled = false
	var grid = GridContainer.new()
	grid.name = "Grid"
	grid.columns = 5
	grid.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	grid.add_constant_override("hseparation", 10)
	grid.add_constant_override("vseparation", 10)
	scroll.add_child(grid)
	lv_root.add_child(scroll)

	var l_back = _make_btn(_tr("back_modes"), COL_CARD, Color("#cbd5e1"), 14, 52, font_btn_sm)
	l_back.connect("pressed", self, "_show_screen", ["modes"])
	lv_root.add_child(l_back)
	panel_levels.add_child(lv_root)
	ui_layer.add_child(panel_levels)
	ui_refs["levels_back"] = l_back

	# ---------------- 4. GAMEPLAY HUD (Sleek Graphite Capsules) ----------------
	panel_hud = _make_full_control()
	var h_top = HBoxContainer.new()
	h_top.anchor_left = 0.03; h_top.anchor_right = 0.97; h_top.anchor_top = 0.024
	h_top.add_constant_override("separation", 8)
	var b_pause = _make_btn("II", Color(0.04, 0.07, 0.14, 0.92), Color.white, 14, 52, font_btn, 12, Color(0.96, 0.72, 0.26, 0.45), 1)
	b_pause.rect_min_size = Vector2(54, 52)
	b_pause.connect("pressed", self, "_open_pause")
	var h_info = _pill("L1  •  0 / 7")
	h_info.name = "HudInfo"
	h_info.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	var h_coins = _pill("₹ 120")
	h_coins.name = "HudCoins"
	h_top.add_child(b_pause); h_top.add_child(h_info); h_top.add_child(h_coins)
	panel_hud.add_child(h_top)

	var h_pow = HBoxContainer.new()
	h_pow.anchor_left = 0.04; h_pow.anchor_right = 0.96; h_pow.anchor_top = 0.816; h_pow.anchor_bottom = 0.878
	h_pow.alignment = BoxContainer.ALIGN_CENTER
	h_pow.add_constant_override("separation", 10)
	var b_crane = _make_btn("Crane (2)", Color(0.06, 0.10, 0.18, 0.94), COL_GOLD_SOFT, 14, 46, font_btn_sm, 12, Color(0.96, 0.72, 0.26, 0.55), 1)
	b_crane.rect_min_size = Vector2(150, 46)
	b_crane.connect("pressed", self, "_on_crane_toggle")
	var b_green = _make_btn("Free Green (2)", Color(0.05, 0.20, 0.14, 0.94), Color("#86efac"), 14, 46, font_btn_sm, 12, Color(0.13, 0.77, 0.37, 0.65), 1)
	b_green.rect_min_size = Vector2(165, 46)
	b_green.connect("pressed", self, "_on_free_green")
	h_pow.add_child(b_crane); h_pow.add_child(b_green)
	panel_hud.add_child(h_pow)
	ui_refs["btn_crane"] = b_crane
	ui_refs["btn_green"] = b_green

	var h_bot = HBoxContainer.new()
	h_bot.anchor_left = 0.03; h_bot.anchor_right = 0.97; h_bot.anchor_top = 0.892; h_bot.anchor_bottom = 0.972
	h_bot.add_constant_override("separation", 8)
	var b_undo = _make_btn(_tr("undo"), COL_CARD_HI, Color.white, 14, 58, font_btn_sm, 10, Color(1, 1, 1, 0.16), 1); b_undo.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	b_undo.connect("pressed", self, "_on_undo")
	var b_reset = _make_btn(_tr("reset"), COL_CARD_HI, Color.white, 14, 58, font_btn_sm, 10, Color(1, 1, 1, 0.16), 1); b_reset.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	b_reset.connect("pressed", self, "_on_reset")
	var b_horn = _make_btn(_tr("horn"), Color("#451a03"), Color("#fde047"), 14, 58, font_btn_sm, 10, Color("#f59e0b"), 1); b_horn.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	b_horn.connect("pressed", self, "_on_horn")
	var b_sig = _make_btn("RED", Color("#991b1b"), Color.white, 14, 58, font_btn_sm, 10, Color("#f87171"), 2); b_sig.size_flags_horizontal = Control.SIZE_EXPAND_FILL; b_sig.name = "BtnSig"
	b_sig.connect("pressed", self, "_on_signal")
	var b_hint = _make_btn(_tr("hint"), COL_GREEN_BG, Color("#d1fae5"), 14, 58, font_btn_sm, 10, COL_GREEN, 2); b_hint.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	b_hint.connect("pressed", self, "_on_hint")
	h_bot.add_child(b_undo); h_bot.add_child(b_reset); h_bot.add_child(b_horn); h_bot.add_child(b_sig); h_bot.add_child(b_hint)
	panel_hud.add_child(h_bot)
	ui_layer.add_child(panel_hud)
	ui_refs["btn_undo"] = b_undo
	ui_refs["btn_reset"] = b_reset
	ui_refs["btn_horn"] = b_horn
	ui_refs["btn_hint"] = b_hint

	# ---------------- 5. PAUSE MODAL (with Quick Music & SFX toggles!) ----------------
	panel_pause = _make_modal_panel(_tr("paused"), 0.16, 0.84)
	var pv = panel_pause.get_node("Card/VBox")
	var p_aud = HBoxContainer.new()
	p_aud.add_constant_override("separation", 10)
	var p_mus = _make_btn("Music: ON", COL_GREEN_BG, Color.white, 14, 52, font_btn_sm, 10, COL_GREEN, 2); p_mus.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	p_mus.connect("pressed", self, "_toggle_music")
	var p_sfx = _make_btn("SFX: ON", COL_GREEN_BG, Color.white, 14, 52, font_btn_sm, 10, COL_GREEN, 2); p_sfx.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	p_sfx.connect("pressed", self, "_toggle_sfx")
	p_aud.add_child(p_mus); p_aud.add_child(p_sfx)
	var b_res = _make_btn(_tr("resume"), COL_SAFFRON, Color.white, 14, 60, font_btn, 14, COL_GOLD_SOFT, 1)
	b_res.connect("pressed", self, "_show_screen", ["gameplay"])
	var b_prs = _make_btn(_tr("restart"), COL_CARD_HI, Color.white, 14, 54, font_btn_sm)
	b_prs.connect("pressed", self, "_on_reset")
	var b_pm = _make_btn(_tr("main_menu"), COL_CARD_DEEP, COL_TEXT_DIM, 14, 52, font_btn_sm)
	b_pm.connect("pressed", self, "_back_to_menu")
	pv.add_child(p_aud); pv.add_child(b_res); pv.add_child(b_prs); pv.add_child(b_pm)
	ui_refs["pause_title"] = panel_pause.get_node("Card/VBox/Title")
	ui_refs["pause_mus"] = p_mus
	ui_refs["pause_sfx"] = p_sfx
	ui_refs["pause_res"] = b_res
	ui_refs["pause_prs"] = b_prs
	ui_refs["pause_menu"] = b_pm
	ui_layer.add_child(panel_pause)

	# ---------------- 6. WIN MODAL ----------------
	panel_win = _make_modal_panel(_tr("road_cleared"), 0.20, 0.80)
	var wv = panel_win.get_node("Card/VBox")
	var wl = _make_lbl("", font_btn, COL_GOLD_SOFT)
	wl.name = "WinStats"
	wv.add_child(wl)
	var b_next = _make_btn(_tr("next_level"), COL_GREEN_BG, Color.white, 14, 62, font_btn, 14, COL_GREEN, 2)
	b_next.connect("pressed", self, "_on_next_level")
	var b_rep = _make_btn(_tr("replay"), COL_CARD_HI, Color.white, 14, 52, font_btn_sm)
	b_rep.connect("pressed", self, "_on_reset")
	var b_wm = _make_btn(_tr("main_menu"), COL_CARD_DEEP, COL_TEXT_DIM, 14, 50, font_btn_sm)
	b_wm.connect("pressed", self, "_back_to_menu")
	wv.add_child(b_next); wv.add_child(b_rep); wv.add_child(b_wm)
	ui_refs["win_title"] = panel_win.get_node("Card/VBox/Title")
	ui_refs["win_next"] = b_next
	ui_refs["win_rep"] = b_rep
	ui_refs["win_menu"] = b_wm
	ui_layer.add_child(panel_win)

	# ---------------- 7. FAIL MODAL (Previously missing!) ----------------
	panel_fail = _make_modal_panel(_tr("level_failed"), 0.24, 0.76)
	var fv = panel_fail.get_node("Card/VBox")
	var fl = _make_lbl(_tr("fail_moves"), font_btn, Color("#fca5a5"))
	fl.name = "FailReason"
	fl.autowrap = true
	fv.add_child(fl)
	var f_ret = _make_btn(_tr("retry"), COL_SAFFRON, Color.white, 14, 60, font_btn, 14, COL_GOLD_SOFT, 1)
	f_ret.connect("pressed", self, "_on_reset")
	var f_mm = _make_btn(_tr("main_menu"), COL_CARD_DEEP, COL_TEXT_DIM, 14, 52, font_btn_sm)
	f_mm.connect("pressed", self, "_back_to_menu")
	fv.add_child(f_ret); fv.add_child(f_mm)
	ui_refs["fail_title"] = panel_fail.get_node("Card/VBox/Title")
	ui_refs["fail_reason"] = fl
	ui_refs["fail_retry"] = f_ret
	ui_refs["fail_menu"] = f_mm
	ui_layer.add_child(panel_fail)

	# ---------------- 8. SETTINGS MODAL (Color-coded ON/OFF toggles!) ----------------
	panel_settings = _make_modal_panel(_tr("settings"), 0.14, 0.86)
	var sv = panel_settings.get_node("Card/VBox")
	var bm = _make_btn("Music: ON", COL_GREEN_BG, Color.white, 14, 56, font_btn, 14, COL_GREEN, 2)
	bm.connect("pressed", self, "_toggle_music")
	var bs = _make_btn("Sound FX: ON", COL_GREEN_BG, Color.white, 14, 56, font_btn, 14, COL_GREEN, 2)
	bs.connect("pressed", self, "_toggle_sfx")
	var bl = _make_btn(_tr("lang_btn"), Color("#0c4a6e"), Color.white, 14, 56, font_btn, 14, COL_CYAN, 1)
	bl.connect("pressed", self, "_toggle_language")
	var bu = _make_btn(_tr("check_update"), Color("#134e4a"), Color("#99f6e4"), 14, 56, font_btn, 14, COL_GREEN, 1)
	bu.connect("pressed", self, "_check_for_updates")
	var vl = _make_lbl("Bharat Traffic Escape  •  v" + APP_VERSION_NAME + " (Build " + str(APP_VERSION_CODE) + ")", font_small, COL_TEXT_DIM)
	var sbk = _make_btn(_tr("back"), COL_SAFFRON, Color.white, 14, 56, font_btn, 14, COL_GOLD_SOFT, 1)
	sbk.connect("pressed", self, "_show_screen", ["menu"])
	sv.add_child(bm); sv.add_child(bs); sv.add_child(bl); sv.add_child(bu); sv.add_child(vl); sv.add_child(sbk)
	ui_refs["settings_title"] = panel_settings.get_node("Card/VBox/Title")
	ui_refs["settings_back"] = sbk
	ui_refs["btn_music"] = bm
	ui_refs["btn_sfx"] = bs
	ui_refs["btn_lang"] = bl
	ui_refs["btn_update"] = bu
	ui_layer.add_child(panel_settings)

	# ---------------- 9. HERO GARAGE MODAL ----------------
	panel_garage = _make_modal_panel(_tr("garage_title"), 0.11, 0.89)
	var gv = panel_garage.get_node("Card/VBox")
	var g_list = VBoxContainer.new()
	g_list.name = "SkinList"
	g_list.add_constant_override("separation", 10)
	gv.add_child(g_list)
	var g_back = _make_btn(_tr("back_menu"), COL_CARD_HI, Color("#e2e8f0"), 14, 52, font_btn_sm)
	g_back.connect("pressed", self, "_show_screen", ["menu"])
	gv.add_child(g_back)
	ui_refs["garage_title"] = panel_garage.get_node("Card/VBox/Title")
	ui_refs["garage_back"] = g_back
	ui_layer.add_child(panel_garage)

	# ---------------- TOAST ----------------
	toast_lbl = _make_lbl("", font_btn_sm, COL_GOLD_SOFT)
	toast_lbl.visible = false
	toast_lbl.anchor_left = 0.08; toast_lbl.anchor_right = 0.92; toast_lbl.anchor_top = 0.748; toast_lbl.margin_bottom = 48
	toast_lbl.add_stylebox_override("normal", _style_box(Color(0.04, 0.07, 0.14, 0.96), COL_GOLD, 14, 1, 14, 8))
	ui_layer.add_child(toast_lbl)

func _make_modal_panel(title, a_top = 0.14, a_bot = 0.86):
	var back = ColorRect.new()
	back.color = Color(0.02, 0.04, 0.09, 0.82)
	back.anchor_right = 1.0; back.anchor_bottom = 1.0
	var card = PanelContainer.new()
	card.name = "Card"
	card.anchor_left = 0.05; card.anchor_right = 0.95; card.anchor_top = a_top; card.anchor_bottom = a_bot
	card.margin_left = 0; card.margin_right = 0; card.margin_top = 0; card.margin_bottom = 0
	card.add_stylebox_override("panel", _style_box(COL_CARD, COL_GOLD, 24, 2, 22, 22))
	var vb = VBoxContainer.new()
	vb.name = "VBox"
	vb.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	vb.add_constant_override("separation", 14)
	var t = _make_lbl(title, font_head, COL_GOLD)
	t.name = "Title"
	t.autowrap = true
	vb.add_child(t)
	card.add_child(vb)
	back.add_child(card)
	return back

func _show_screen(name):
	screen_name = name
	panel_menu.visible = (name == "menu")
	panel_modes.visible = (name == "modes")
	panel_levels.visible = (name == "levels")
	panel_hud.visible = (name == "gameplay")
	panel_pause.visible = (name == "pause")
	panel_win.visible = (name == "win")
	panel_fail.visible = (name == "fail")
	panel_settings.visible = (name == "settings")
	panel_garage.visible = (name == "garage")
	orbit_mode = (name == "menu")
	if core.current_level:
		var env_id = str(core.current_level.get("environment", "indian_city"))
		var is_rain = env_id == "rainy_city"
		AudioManager.set_ambience(is_rain and name == "gameplay", (not is_rain and env_id != "indian_village") and name == "gameplay")
	_update_hud()

func _rebuild_mode_cards():
	var list = panel_modes.find_node("ModeCards", true, false) as VBoxContainer
	if not list:
		return
	_clear_children(list)
	var lang = str(SaveManager.data.get("settings", {}).get("language", "en"))
	for m in PuzzleCoreScript.MODES:
		var mid = str(m["id"])
		var mp = SaveManager.get_mode_progress(mid)
		var done_cnt = mp["completed"].size()
		var total_cnt = int(mp["total"])
		var accent = m["color"] as Color
		var meta = MODE_META.get(mid, MODE_META["classic"])

		var card = Button.new()
		card.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		card.size_flags_vertical = Control.SIZE_EXPAND_FILL
		card.rect_min_size = Vector2(0, 88)
		card.add_stylebox_override("normal", _style_box(COL_CARD, Color(accent.r, accent.g, accent.b, 0.55), 18, 2, 0, 0))
		card.add_stylebox_override("hover", _style_box(COL_CARD_HI, accent, 18, 2, 0, 0))
		card.add_stylebox_override("pressed", _style_box(COL_CARD_DEEP, COL_GOLD, 18, 2, 0, 0))
		card.add_stylebox_override("focus", StyleBoxEmpty.new())
		card.connect("pressed", self, "_open_levels", [mid])

		var row = HBoxContainer.new()
		row.anchor_right = 1.0; row.anchor_bottom = 1.0
		row.margin_left = 14; row.margin_right = -16; row.margin_top = 12; row.margin_bottom = -12
		row.add_constant_override("separation", 14)
		row.mouse_filter = Control.MOUSE_FILTER_IGNORE

		# Crisp left accent color bar
		var bar = ColorRect.new()
		bar.color = accent
		bar.rect_min_size = Vector2(8, 0)
		bar.mouse_filter = Control.MOUSE_FILTER_IGNORE
		row.add_child(bar)

		var col_box = VBoxContainer.new()
		col_box.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		col_box.alignment = BoxContainer.ALIGN_CENTER
		col_box.add_constant_override("separation", 4)
		col_box.mouse_filter = Control.MOUSE_FILTER_IGNORE
		var t_lbl = _make_lbl(_tr("mode_" + mid), font_card_title, Color.white, Label.ALIGN_LEFT)
		t_lbl.mouse_filter = Control.MOUSE_FILTER_IGNORE
		var s_lbl = _make_lbl(meta["hi_sub"] if lang == "hi" else meta["en_sub"], font_small, COL_TEXT_DIM, Label.ALIGN_LEFT)
		s_lbl.autowrap = true
		s_lbl.mouse_filter = Control.MOUSE_FILTER_IGNORE
		col_box.add_child(t_lbl); col_box.add_child(s_lbl)
		row.add_child(col_box)

		var right_box = VBoxContainer.new()
		right_box.alignment = BoxContainer.ALIGN_CENTER
		right_box.add_constant_override("separation", 6)
		right_box.mouse_filter = Control.MOUSE_FILTER_IGNORE
		var p_lbl = _make_lbl(str(done_cnt) + "/" + str(total_cnt), font_pill, COL_GOLD_SOFT)
		p_lbl.add_stylebox_override("normal", _style_box(Color(0.04, 0.07, 0.14, 0.90), Color(accent.r, accent.g, accent.b, 0.70), 12, 1, 12, 4))
		p_lbl.mouse_filter = Control.MOUSE_FILTER_IGNORE
		var tag_lbl = _make_lbl(meta["tag"], font_small, accent.lightened(0.28))
		tag_lbl.mouse_filter = Control.MOUSE_FILTER_IGNORE
		right_box.add_child(p_lbl); right_box.add_child(tag_lbl)
		row.add_child(right_box)

		card.add_child(row)
		list.add_child(card)

func _open_modes():
	AudioManager.play_sfx("click")
	_rebuild_mode_cards()
	_show_screen("modes")

func _open_pause():
	AudioManager.play_sfx("click")
	_sync_audio_buttons()
	_show_screen("pause")

func _open_settings():
	AudioManager.play_sfx("click")
	_apply_language()
	_show_screen("settings")

func _open_garage():
	AudioManager.play_sfx("click")
	_rebuild_garage()
	_show_screen("garage")

func _rebuild_garage():
	var gl = panel_garage.find_node("SkinList", true, false) as VBoxContainer
	if not gl:
		return
	_clear_children(gl)
	var lang = str(SaveManager.data.get("settings", {}).get("language", "en"))
	var unlocked = SaveManager.data.get("unlocked_skins", ["saffron"])
	var selected = str(SaveManager.data.get("selected_skin", "saffron"))
	for sk in HERO_SKINS:
		var owned = sk["id"] in unlocked
		var eq = (sk["id"] == selected)
		var label_name = sk["hi"] if lang == "hi" else sk["en"]
		var badge = _tr("equipped") if eq else (_tr("use") if owned else ("₹ " + str(sk["cost"])))
		var fg = Color("#0f172a") if sk["id"] == "pearl" else Color.white
		var b_col = Color(sk["color"]) if (eq or sk["id"] == "pearl") else Color(sk["color"]).darkened(0.22)
		var b = _make_btn(label_name + "   •   " + badge, b_col, fg, 14, 58, font_btn_sm, 16, COL_GOLD_SOFT if eq else Color(1, 1, 1, 0.16), 3 if eq else 1)
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		b.connect("pressed", self, "_on_pick_skin", [sk["id"], int(sk["cost"])])
		gl.add_child(b)

func _on_pick_skin(skin_id, cost):
	var res = SaveManager.select_or_buy_skin(skin_id, cost)
	if not res.get("ok", false):
		bump_shake = 0.6
		AudioManager.play_sfx("bump")
		_show_toast(_tr("need_coins"))
		return
	AudioManager.play_sfx("unlock" if res.get("bought", false) else "click")
	_spawn_vehicles()
	_rebuild_garage()
	_update_hud()

func _open_levels(mode_id):
	AudioManager.play_sfx("click")
	levels_mode_id = mode_id
	var mp = SaveManager.get_mode_progress(mode_id)
	var total = int(mp["total"])
	var unl = int(mp["unlocked"])
	var comp = mp["completed"]
	if levels_title_lbl:
		levels_title_lbl.text = _tr("mode_" + mode_id).to_upper()
	if levels_sub_lbl:
		levels_sub_lbl.text = "Completed " + str(comp.size()) + " / " + str(total) + "   •   Unlocked #" + str(unl)
	var grid = panel_levels.find_node("Grid", true, false) as GridContainer
	_clear_children(grid)
	for i in range(1, total + 1):
		var done = comp.has(str(i))
		var locked = i > unl
		var col = COL_GREEN_BG if done else (COL_SAFFRON if i == unl else Color("#111a2b"))
		var bc = COL_GREEN if done else (COL_GOLD_SOFT if i == unl else Color(1, 1, 1, 0.08))
		var b = _make_btn(str(i) + (" ★" if done else ""), col, Color.white if not locked else Color(1, 1, 1, 0.42), 12, 56, font_btn_sm, 4, bc, 2 if i == unl else 1)
		b.rect_min_size = Vector2(0, 56)
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		b.disabled = locked
		b.connect("pressed", self, "_start_level", [mode_id, i])
		grid.add_child(b)
	_show_screen("levels")

func _start_level(mode_id, stage_num):
	AudioManager.play_sfx("click")
	_load_stage_visuals(mode_id, stage_num, false)
	_show_screen("gameplay")

func _back_to_menu():
	AudioManager.play_sfx("click")
	_load_stage_visuals("classic", 1, true)
	_show_screen("menu")

func _on_undo():
	if core.undo():
		AudioManager.play_sfx("click")
		_sync_all_targets()
		_update_hud()
	else:
		AudioManager.play_sfx("bump")

func _on_reset():
	AudioManager.play_sfx("click")
	_load_stage_visuals(core.active_mode["id"], int(core.current_level["id"]), false)
	_show_screen("gameplay")

func _on_horn():
	AudioManager.play_horn_for("sedan")

func _on_signal():
	if core.toggle_signal():
		AudioManager.play_sfx("click")
		_sync_signal_and_phatak()
		_update_hud()
		if core.try_signal_exit():
			_trigger_exit()

func _on_crane_toggle():
	if core.state != "playing":
		return
	if int(SaveManager.data.get("crane_lifts", 0)) <= 0:
		AudioManager.play_sfx("bump")
		_show_toast(_tr("crane_empty"))
		return
	crane_mode = not crane_mode
	AudioManager.play_sfx("click")
	_show_toast(_tr("crane_tip") if crane_mode else _tr("crane_cancel"))
	_update_hud()

func _on_free_green():
	if core.state != "playing":
		return
	if int(SaveManager.data.get("free_greens", 0)) <= 0:
		AudioManager.play_sfx("bump")
		_show_toast(_tr("green_empty"))
		return
	var r = core.use_free_green()
	if not r.get("changed", false) and not r.get("won", false):
		_show_toast(_tr("green_open"))
		return
	SaveManager.consume_powerup("free_greens")
	AudioManager.play_sfx("unlock", 1.2)
	_sync_signal_and_phatak()
	_show_toast(_tr("green_done"))
	if r.get("won", false):
		_trigger_exit()
	_update_hud()

func _on_hint():
	var h = core.solve_hint()
	if h == null:
		_show_toast("Try Undo or Reset!")
		return
	AudioManager.play_sfx("unlock")
	_clear_hint()
	var v = core.get_vehicle(h["id"])
	if v:
		hint_group = Spatial.new()
		var target_pos = _grid_to_world(int(h["to_x"]), int(h["to_y"]), int(v["len"]), str(v["dir"]))
		var pad = MeshInstance.new()
		var pm = PlaneMesh.new()
		pm.size = Vector2(int(v["len"]) * CELL - 0.14, CELL * 0.78)
		pad.mesh = pm
		var pmat = _make_mat(Color(0.13, 0.77, 0.37, 0.62), 0.3, 0.0, Color("#22c55e"), 1.6)
		pmat.flags_transparent = true
		pad.material_override = pmat
		pad.translation = target_pos + Vector3(0, 0.02, 0)
		if str(v["dir"]) == "V":
			pad.rotation_degrees.y = -90.0
		hint_group.add_child(pad)

		var chev = MeshInstance.new()
		var cm = CylinderMesh.new()
		cm.top_radius = 0.02; cm.bottom_radius = 0.24; cm.height = 0.42
		chev.mesh = cm
		chev.material_override = _make_mat(Color("#4ade80"), 0.2, 0.2, Color("#22c55e"), 2.2)
		chev.rotation_degrees.x = 180.0
		chev.translation = target_pos + Vector3(0, 1.48, 0)
		hint_group.add_child(chev)
		add_child(hint_group)
	_show_toast("Slide " + str(h["id"]) + " to green pad!")

func _on_next_level():
	var nxt = int(core.current_level["id"]) + 1
	var max_n = 150 if core.active_mode["id"] == "classic" else 30
	if nxt <= max_n:
		_start_level(core.active_mode["id"], nxt)
	else:
		_open_modes()

func _style_toggle_btn(btn, label_txt, is_on):
	if not btn:
		return
	btn.text = label_txt + ": " + (_tr("on") if is_on else _tr("off"))
	var bg = COL_GREEN_BG if is_on else COL_RED_BG
	var bd = COL_GREEN if is_on else COL_RED
	btn.add_stylebox_override("normal", _style_box(bg, bd, 14, 2, 12, 6))
	btn.add_stylebox_override("hover", _style_box(bg.lightened(0.08), COL_GOLD_SOFT, 14, 2, 12, 6))
	btn.add_stylebox_override("pressed", _style_box(bg.darkened(0.10), COL_GOLD, 14, 2, 12, 6))

func _sync_audio_buttons():
	var s = SaveManager.data["settings"]
	var m_on = bool(s.get("music_enabled", true))
	var s_on = bool(s.get("sfx_enabled", true))
	_style_toggle_btn(ui_refs.get("btn_music"), _tr("music"), m_on)
	_style_toggle_btn(ui_refs.get("btn_sfx"), _tr("sfx"), s_on)
	_style_toggle_btn(ui_refs.get("pause_mus"), _tr("music"), m_on)
	_style_toggle_btn(ui_refs.get("pause_sfx"), _tr("sfx"), s_on)

func _toggle_music():
	var s = SaveManager.data["settings"]
	s["music_enabled"] = not bool(s.get("music_enabled", true))
	SaveManager.save_data()
	AudioManager.apply_settings()
	if bool(s["music_enabled"]):
		AudioManager.play_sfx("click")
	_sync_audio_buttons()

func _toggle_sfx():
	var s = SaveManager.data["settings"]
	s["sfx_enabled"] = not bool(s.get("sfx_enabled", true))
	SaveManager.save_data()
	AudioManager.apply_settings()
	if bool(s["sfx_enabled"]):
		AudioManager.play_sfx("click")
	_sync_audio_buttons()

func _toggle_language():
	var s = SaveManager.data["settings"]
	s["language"] = "hi" if str(s.get("language", "en")) == "en" else "en"
	SaveManager.save_data()
	AudioManager.play_sfx("click")
	_apply_language()
	_rebuild_mode_cards()
	_rebuild_garage()

func _apply_language():
	ui_refs["garage_btn"].text = _tr("garage")
	ui_refs["set_btn"].text = _tr("set")
	ui_refs["title_sub"].text = "  " + _tr("title_sub") + "  "
	ui_refs["play_btn"].text = _tr("play_now")
	ui_refs["classic_btn"].text = _tr("classic_150")
	ui_refs["modes_title"].text = _tr("select_mode")
	ui_refs["modes_back"].text = _tr("back_menu")
	ui_refs["levels_back"].text = _tr("back_modes")
	ui_refs["btn_undo"].text = _tr("undo")
	ui_refs["btn_reset"].text = _tr("reset")
	ui_refs["btn_horn"].text = _tr("horn")
	ui_refs["btn_hint"].text = _tr("hint")
	ui_refs["pause_title"].text = _tr("paused")
	ui_refs["pause_res"].text = _tr("resume")
	ui_refs["pause_prs"].text = _tr("restart")
	ui_refs["pause_menu"].text = _tr("main_menu")
	ui_refs["win_title"].text = _tr("road_cleared")
	ui_refs["win_next"].text = _tr("next_level")
	ui_refs["win_rep"].text = _tr("replay")
	ui_refs["win_menu"].text = _tr("main_menu")
	ui_refs["fail_title"].text = _tr("level_failed")
	ui_refs["fail_retry"].text = _tr("retry")
	ui_refs["fail_menu"].text = _tr("main_menu")
	ui_refs["settings_title"].text = _tr("settings")
	ui_refs["settings_back"].text = _tr("back")
	ui_refs["btn_lang"].text = _tr("lang_btn")
	ui_refs["btn_update"].text = _tr("check_update")
	ui_refs["garage_title"].text = _tr("garage_title")
	ui_refs["garage_back"].text = _tr("back_menu")
	_sync_audio_buttons()
	_update_hud()

func _show_win(res):
	var wl = panel_win.get_node("Card/VBox/WinStats") as Label
	wl.text = "Moves: " + str(res["moves"]) + " / Par " + str(res["par"]) + "\n" + "★".repeat(int(res["stars"])) + "\n+" + str(res["coins"]) + " Coins"
	_show_screen("win")

func _show_fail(reason):
	var fl = ui_refs.get("fail_reason") as Label
	if fl:
		fl.text = (_tr("fail_time") if reason == "time" else _tr("fail_moves")) + "\nMoves: " + str(core.moves) + " / " + str(core.move_limit)
	_show_screen("fail")

func _update_hud():
	var coins_txt = "₹ " + str(SaveManager.data.get("coins", 0))
	var mc = panel_menu.find_node("MenuCoins", true, false)
	if mc: mc.text = coins_txt
	var hc = panel_hud.find_node("HudCoins", true, false)
	if hc: hc.text = coins_txt
	var mdc = ui_refs.get("modes_coins") as Label
	if mdc: mdc.text = coins_txt

	var hi = panel_hud.find_node("HudInfo", true, false) as Label
	if hi and core.current_level:
		var t_str = (" • " + str(int(ceil(core.time_remaining))) + "s") if int(core.active_mode["time_sec"]) > 0 else ""
		var p_str = (" • " + (_tr("gate_open") if core.phatak_open else _tr("gate_shut"))) if core.has_phatak else ""
		hi.text = "L" + str(core.current_level["id"]) + " • " + str(core.moves) + "/" + str(core.move_limit) + t_str + p_str
		var rem = core.move_limit - core.moves
		var urgent = (core.move_limit < 999 and rem <= 2)
		hi.add_color_override("font_color", Color("#fca5a5") if urgent else COL_GOLD_SOFT)

	var bc = ui_refs.get("btn_crane") as Button
	if bc:
		bc.text = _tr("crane") + " (" + str(SaveManager.data.get("crane_lifts", 0)) + ")"
		var bg = Color("#b45309") if crane_mode else Color(0.06, 0.10, 0.18, 0.94)
		var bd = Color("#fde047") if crane_mode else Color(0.96, 0.72, 0.26, 0.55)
		bc.add_stylebox_override("normal", _style_box(bg, bd, 14, 2 if crane_mode else 1, 18, 6))

	var bg_btn = ui_refs.get("btn_green") as Button
	if bg_btn:
		bg_btn.text = _tr("free_green") + " (" + str(SaveManager.data.get("free_greens", 0)) + ")"
		bg_btn.visible = core.current_level != null and (bool(core.current_level.get("hasSignal", false)) or core.has_phatak)

	var bs = panel_hud.find_node("BtnSig", true, false) as Button
	if bs and core.current_level:
		bs.visible = bool(core.current_level.get("hasSignal", false))
		bs.text = "GREEN" if core.signal_open else "RED"
		bs.add_stylebox_override("normal", _style_box(COL_GREEN_BG if core.signal_open else Color("#991b1b"), COL_GREEN if core.signal_open else Color("#f87171"), 14, 2, 10, 6))

func _check_for_updates():
	if not update_http:
		return
	AudioManager.play_sfx("click")
	_show_toast(_tr("checking_update"))
	var err = update_http.request(UPDATE_MANIFEST_URL, ["User-Agent: BharatTrafficEscape/" + APP_VERSION_NAME], true)
	if err != OK:
		_show_toast(_tr("update_err"))

func _is_allowed_apk_url(u):
	var s = str(u)
	if not s.begins_with("https://") or not s.to_lower().ends_with(".apk"):
		return false
	return s.begins_with("https://github.com/Sushant122s/Bharat-Traffic-Game/") or s.begins_with("https://objects.githubusercontent.com/") or s.begins_with("https://release-assets.githubusercontent.com/")

func _on_update_response(result, response_code, _headers, body):
	if result != HTTPRequest.RESULT_SUCCESS or response_code != 200:
		_show_toast(_tr("update_err"))
		return
	var parsed = JSON.parse(body.get_string_from_utf8())
	if parsed.error != OK or typeof(parsed.result) != TYPE_DICTIONARY:
		_show_toast(_tr("update_err"))
		return
	var m = parsed.result
	if str(m.get("packageName", "")) != "com.bharattrafficescape.game":
		_show_toast(_tr("update_err"))
		return
	var remote_code = int(m.get("versionCode", 0))
	var apk_url = str(m.get("apkUrl", ""))
	if remote_code > APP_VERSION_CODE and _is_allowed_apk_url(apk_url):
		_show_toast(_tr("update_found") + " (v" + str(m.get("versionName", "")) + ")")
		OS.shell_open(apk_url)
	else:
		_show_toast(_tr("up_to_date"))

func _show_toast(msg):
	if toast_lbl:
		toast_lbl.text = msg
		toast_lbl.visible = true
		toast_timer = 2.4
