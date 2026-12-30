extends Spatial
# Bharat Traffic Escape — Native Godot 3.6 LTS Edition
# Real Blender 5.3 sculpted .glb vehicles, 150 BFS-verified levels, 5 isolated modes,
# PBR textured roads/plaza/bazaar, 2K panoramic skyboxes, live outer traffic, CHAI TAPRI,
# stereo OGG audio, atomic local saves & crisp Poppins OFL Dark Navy / Metallic-Gold UI.

const PuzzleCoreScript = preload("res://scripts/PuzzleCore.gd")

const APP_VERSION_NAME = "7.0.0"
const APP_VERSION_CODE = 26
const UPDATE_MANIFEST_URL = "https://raw.githubusercontent.com/Sushant122s/Bharat-Traffic-Game/main/releases/latest.json"

const CELL = 1.28
const GRID = 6
const HALF = (GRID * CELL) / 2.0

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

const ENV_THEME = {
	"indian_city": {
		"sky_tex": "res://textures/sky_day.jpg", "road_alb": "res://textures/asphalt_tile_day.png", "road_nrm": "res://textures/asphalt_tile_normal.png",
		"sky": Color("#3b82f6"), "horizon": Color("#fde68a"), "fog": Color("#d8ccb8"), "ground": Color("#4d7c46"),
		"sun": Color("#fff5d6"), "sun_i": 1.24, "amb": Color("#cbd5e1"), "amb_i": 0.62, "exposure": 1.06,
		"curb": Color("#f59e0b"), "road": Color("#ffffff"), "road_rough": 0.84, "road_metal": 0.04,
		"night": false, "rain": false, "village": false, "festival": false
	},
	"mumbai_city": {
		"sky_tex": "res://textures/sky_day.jpg", "road_alb": "res://textures/asphalt_tile_day.png", "road_nrm": "res://textures/asphalt_tile_normal.png",
		"sky": Color("#0284c7"), "horizon": Color("#fed7aa"), "fog": Color("#d8c6b2"), "ground": Color("#475569"),
		"sun": Color("#ffedd5"), "sun_i": 1.18, "amb": Color("#cbd5e1"), "amb_i": 0.60, "exposure": 1.05,
		"curb": Color("#facc15"), "road": Color("#f1f5f9"), "road_rough": 0.82, "road_metal": 0.05,
		"night": false, "rain": false, "village": false, "festival": false
	},
	"delhi_city": {
		"sky_tex": "res://textures/sky_day.jpg", "road_alb": "res://textures/asphalt_tile_day.png", "road_nrm": "res://textures/asphalt_tile_normal.png",
		"sky": Color("#2563eb"), "horizon": Color("#fef08a"), "fog": Color("#d4e2f2"), "ground": Color("#54854d"),
		"sun": Color("#fffbeb"), "sun_i": 1.22, "amb": Color("#dbeafe"), "amb_i": 0.64, "exposure": 1.05,
		"curb": Color("#16a34a"), "road": Color("#ffffff"), "road_rough": 0.84, "road_metal": 0.04,
		"night": false, "rain": false, "village": false, "festival": false
	},
	"highway": {
		"sky_tex": "res://textures/sky_sunset.jpg", "road_alb": "res://textures/asphalt_tile_highway.png", "road_nrm": "res://textures/asphalt_tile_normal.png",
		"sky": Color("#3730a3"), "horizon": Color("#fb923c"), "fog": Color("#cfa07d"), "ground": Color("#9c7e4c"),
		"sun": Color("#fdba74"), "sun_i": 1.26, "amb": Color("#fed7aa"), "amb_i": 0.56, "exposure": 1.04,
		"curb": Color("#facc15"), "road": Color("#f8fafc"), "road_rough": 0.80, "road_metal": 0.05,
		"night": false, "rain": false, "village": false, "festival": false
	},
	"indian_village": {
		"sky_tex": "res://textures/sky_day.jpg", "road_alb": "res://textures/asphalt_tile_village.png", "road_nrm": "res://textures/asphalt_tile_normal.png",
		"sky": Color("#38bdf8"), "horizon": Color("#fef3c7"), "fog": Color("#cde0d0"), "ground": Color("#5e8f2a"),
		"sun": Color("#fef9c3"), "sun_i": 1.22, "amb": Color("#e0f2fe"), "amb_i": 0.64, "exposure": 1.06,
		"curb": Color("#b45309"), "road": Color("#ffffff"), "road_rough": 0.90, "road_metal": 0.02,
		"night": false, "rain": false, "village": true, "festival": false
	},
	"rainy_city": {
		"sky_tex": "res://textures/sky_rain.jpg", "road_alb": "res://textures/asphalt_tile_rain.png", "road_nrm": "res://textures/asphalt_tile_normal.png",
		"sky": Color("#0f2238"), "horizon": Color("#4b6782"), "fog": Color("#1d3249"), "ground": Color("#1e2d3d"),
		"sun": Color("#93c5fd"), "sun_i": 0.92, "amb": Color("#60a5fa"), "amb_i": 0.58, "exposure": 1.08,
		"curb": Color("#38bdf8"), "road": Color("#dbeafe"), "road_rough": 0.28, "road_metal": 0.22,
		"night": true, "rain": true, "village": false, "festival": false
	},
	"coastal_night": {
		"sky_tex": "res://textures/sky_night.jpg", "road_alb": "res://textures/asphalt_tile_night.png", "road_nrm": "res://textures/asphalt_tile_normal.png",
		"sky": Color("#070e26"), "horizon": Color("#1e3a6e"), "fog": Color("#0c1a36"), "ground": Color("#0c1730"),
		"sun": Color("#93c5fd"), "sun_i": 0.85, "amb": Color("#3b82f6"), "amb_i": 0.54, "exposure": 1.10,
		"curb": Color("#38bdf8"), "road": Color("#cbd5e1"), "road_rough": 0.36, "road_metal": 0.20,
		"night": true, "rain": false, "village": false, "festival": false
	},
	"festival_city": {
		"sky_tex": "res://textures/sky_festival.jpg", "road_alb": "res://textures/asphalt_tile_night.png", "road_nrm": "res://textures/asphalt_tile_normal.png",
		"sky": Color("#240b36"), "horizon": Color("#c2410c"), "fog": Color("#451814"), "ground": Color("#271c36"),
		"sun": Color("#fcd34d"), "sun_i": 1.02, "amb": Color("#f59e0b"), "amb_i": 0.52, "exposure": 1.08,
		"curb": Color("#f97316"), "road": Color("#e2e8f0"), "road_rough": 0.44, "road_metal": 0.16,
		"night": true, "rain": false, "village": false, "festival": true
	}
}

var core = PuzzleCoreScript.new()
var model_cache = {}
var tex_cache = {}
var shadow_tex: ImageTexture = null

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
		"play_modes": "PLAY MODES",
		"classic_150": "150 CLASSIC LEVELS",
		"garage": "GARAGE",
		"set": "SET",
		"select_mode": "SELECT MODE",
		"back_menu": "Back to Menu",
		"back_modes": "Back to Modes",
		"back": "Back",
		"undo": "Undo",
		"reset": "Reset",
		"horn": "Horn",
		"hint": "Hint",
		"crane": "Crane",
		"free_green": "Free Green",
		"paused": "PAUSED",
		"resume": "Resume",
		"restart": "Restart Level",
		"main_menu": "Main Menu",
		"road_cleared": "ROAD CLEARED!",
		"next_level": "Next Level",
		"replay": "Replay",
		"settings": "SETTINGS",
		"music": "Music",
		"sfx": "SFX",
		"on": "ON",
		"off": "OFF",
		"lang_btn": "Language: English",
		"check_update": "Check for Update",
		"checking_update": "Checking...",
		"up_to_date": "You're up to date (v7.0.0)!",
		"update_found": "New update found! Opening download...",
		"update_err": "Could not check updates. Check internet.",
		"garage_title": "HERO GARAGE",
		"equipped": "EQUIPPED",
		"use": "USE",
		"crane_tip": "Tap any blocking vehicle to lift!",
		"crane_empty": "No Crane Lifts left!",
		"crane_cancel": "Crane cancelled.",
		"crane_hero": "Cannot lift the hero car!",
		"crane_done": "Vehicle lifted!",
		"green_empty": "No Free Green left!",
		"green_open": "Signal & Gate are already OPEN!",
		"green_done": "Signal & Phatak OPEN!",
		"need_coins": "Not enough coins!",
		"gate_open": "OPEN",
		"gate_shut": "SHUT",
		"mode_classic": "Classic Escape",
		"mode_extreme": "Extreme Jam",
		"mode_time_attack": "Time Attack",
		"mode_emergency": "Emergency Rescue",
		"mode_monsoon_night": "Monsoon & Night"
	},
	"hi": {
		"title_sub": "TRAFFIC ESCAPE • BHARAT",
		"play_modes": "MODES CHUNEIN",
		"classic_150": "150 CLASSIC LEVELS",
		"garage": "GARAGE",
		"set": "SETTING",
		"select_mode": "GAME MODE CHUNEIN",
		"back_menu": "Menu Par Wapas",
		"back_modes": "Modes Par Wapas",
		"back": "Wapas",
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
		"next_level": "Agla Level",
		"replay": "Dobara Khelein",
		"settings": "SETTINGS",
		"music": "Sangeet",
		"sfx": "Sound FX",
		"on": "CHALU",
		"off": "BAND",
		"lang_btn": "Bhasha: Hinglish",
		"check_update": "Update Check Karein",
		"checking_update": "Check kar rahe hain...",
		"up_to_date": "Latest version hai (v7.0.0)!",
		"update_found": "Naya update mila! Download khul raha hai...",
		"update_err": "Update check nahi hua. Internet check karein.",
		"garage_title": "HERO GARAGE",
		"equipped": "LAGA HAI",
		"use": "CHUNEIN",
		"crane_tip": "Hatane ke liye gaadi par tap karein!",
		"crane_empty": "Crane Lift khatam!",
		"crane_cancel": "Crane band kiya.",
		"crane_hero": "Hero car nahi utha sakte!",
		"crane_done": "Gaadi hata di gayi!",
		"green_empty": "Free Green khatam!",
		"green_open": "Signal aur Phatak pehle se khule hain!",
		"green_done": "Signal aur Phatak KHULE!",
		"need_coins": "Coins kam hain!",
		"gate_open": "KHULA",
		"gate_shut": "BAND",
		"mode_classic": "Classic Escape",
		"mode_extreme": "Extreme Jam",
		"mode_time_attack": "Time Attack",
		"mode_emergency": "Emergency Rescue",
		"mode_monsoon_night": "Monsoon & Night"
	}
}

var font_deva_data: DynamicFontData
var crane_mode = false
var update_http: HTTPRequest
var pending_update_url = ""
var font_title: DynamicFont
var font_subtitle: DynamicFont
var font_head: DynamicFont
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

var vehicle_nodes = {} # vid -> {root, target, data, strobe_mats, strobe_light}
var outer_traffic = [] # {root, speed, dir, z}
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

# UI references
var ui_layer: CanvasLayer
var panel_menu: Control
var panel_modes: Control
var panel_levels: Control
var panel_hud: Control
var panel_win: Control
var panel_pause: Control
var panel_settings: Control
var panel_garage: Control
var levels_mode_id = "classic"
var levels_title_lbl: Label
var toast_lbl: Label
var toast_timer = 0.0
var ui_refs = {}

# Automated screenshot capture (only active when --capture-shots is passed)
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
	if ResourceLoader.exists("res://ui/fonts/NotoSansDevanagari-Bold.ttf"):
		font_deva_data = load("res://ui/fonts/NotoSansDevanagari-Bold.ttf")

	font_title = _make_font(fd_bold, 58, 3, Color(0.05, 0.08, 0.16, 0.92))
	font_subtitle = _make_font(fd_semi, 21, 2, Color(0.05, 0.08, 0.16, 0.92))
	font_head = _make_font(fd_bold, 28, 0, Color.transparent)
	font_btn = _make_font(fd_semi, 21, 0, Color.transparent)
	font_btn_sm = _make_font(fd_semi, 17, 0, Color.transparent)
	font_pill = _make_font(fd_semi, 18, 0, Color.transparent)
	font_small = _make_font(fd_med, 14, 1, Color(0, 0, 0, 0.65))

func _make_font(font_data, sz, outline_sz = 0, outline_col = Color.black):
	var f = DynamicFont.new()
	f.font_data = font_data
	if font_deva_data:
		f.add_fallback(font_deva_data)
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
			var a = clamp((1.0 - d) * 0.85, 0.0, 0.64)
			img.set_pixel(x, y, Color(0.02, 0.03, 0.07, a * a))
	img.unlock()
	shadow_tex = ImageTexture.new()
	shadow_tex.create_from_image(img)

func _setup_world():
	world_env = WorldEnvironment.new()
	var env = Environment.new()
	env.background_mode = Environment.BG_SKY
	var sky = PanoramaSky.new()
	env.background_sky = sky
	env.background_sky_rotation_degrees = Vector3(0, 35, 0)
	env.tonemap_mode = Environment.TONE_MAPPER_ACES
	env.tonemap_exposure = 1.06
	env.ambient_light_color = Color("#cbd5e1")
	env.ambient_light_energy = 0.62
	env.fog_enabled = true
	env.fog_depth_enabled = true
	env.fog_depth_begin = 18.0
	env.fog_depth_end = 68.0
	env.fog_depth_curve = 1.25
	env.fog_transmit_enabled = false
	env.fog_sun_amount = 0.14
	env.glow_enabled = false # GLES2 safe on Sandy Bridge & low-end phones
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

	# Cool subtle opposite fill light for crisp 3D vehicle shading (no shadow cost)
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

	# Fine diagonal monsoon rain streaks (GLES2-safe)
	rain_fx = CPUParticles.new()
	rain_fx.emitting = false
	rain_fx.amount = 180
	rain_fx.lifetime = 0.62
	rain_fx.emission_shape = CPUParticles.EMISSION_SHAPE_BOX
	rain_fx.emission_box_extents = Vector3(9.5, 0.5, 9.5)
	rain_fx.translation = Vector3(0, 11.0, 0)
	rain_fx.direction = Vector3(-0.16, -1.0, 0.04)
	rain_fx.spread = 2.5
	rain_fx.initial_velocity = 20.0
	rain_fx.gravity = Vector3.ZERO
	var drop_mesh = CubeMesh.new()
	drop_mesh.size = Vector3(0.012, 0.44, 0.012)
	var drop_mat = SpatialMaterial.new()
	drop_mat.flags_unshaded = true
	drop_mat.flags_transparent = true
	drop_mat.albedo_color = Color(0.84, 0.94, 1.0, 0.34)
	drop_mesh.material = drop_mat
	rain_fx.mesh = drop_mesh
	add_child(rain_fx)

	# Subtle celebration confetti burst on win
	confetti_fx = CPUParticles.new()
	confetti_fx.emitting = false
	confetti_fx.one_shot = true
	confetti_fx.amount = 70
	confetti_fx.lifetime = 1.8
	confetti_fx.explosiveness = 0.85
	confetti_fx.emission_shape = CPUParticles.EMISSION_SHAPE_SPHERE
	confetti_fx.emission_sphere_radius = 1.1
	confetti_fx.translation = Vector3(HALF + 1.2, 2.2, (2 + 0.5) * CELL - HALF)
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
		var ang = sin(clock * 0.24) * 0.16
		cam.look_at_from_position(Vector3(-2.1 + sin(ang) * 0.9, 9.8, 17.6 + cos(ang) * 0.4), Vector3(0.35, 0.35, -0.6), Vector3.UP)
	else:
		cam.look_at_from_position(Vector3(0.45 + shake_x, 18.6, 14.5), Vector3(0.45, -0.05, -0.1), Vector3.UP)

func _grid_to_world(gx, gy, vlen, dir):
	var sx = float(vlen) if dir == "H" else 1.0
	var sz = float(vlen) if dir == "V" else 1.0
	return Vector3((gx + sx * 0.5) * CELL - HALF, 0.0, (gy + sz * 0.5) * CELL - HALF)

func _clear_children(node):
	for c in node.get_children():
		node.remove_child(c)
		c.queue_free()

func _make_mat(color, rough = 0.5, metal = 0.1, emissive = null, em_i = 0.0, tex_path = "", nrm_path = "", uv_scale = Vector3(1, 1, 1)):
	var m = SpatialMaterial.new()
	m.albedo_color = color
	m.roughness = rough
	m.metallic = metal
	if tex_path != "":
		var t = _load_tex(tex_path)
		if t:
			m.albedo_texture = t
	if nrm_path != "":
		var nt = _load_tex(nrm_path)
		if nt:
			m.normal_enabled = true
			m.normal_texture = nt
			m.normal_scale = 0.32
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
	env.fog_depth_begin = 14.0 if pal["rain"] else 20.0
	env.fog_depth_end = 50.0 if pal["rain"] else 72.0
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

	# Textured surrounding grass / urban terrain
	var g_mesh = MeshInstance.new()
	var gp = PlaneMesh.new()
	gp.size = Vector2(120, 120)
	g_mesh.mesh = gp
	g_mesh.cast_shadow = GeometryInstance.SHADOW_CASTING_SETTING_OFF
	var g_col = Color("#1c2635") if pal["night"] else (Color("#94b572") if pal["village"] else Color("#7b9c6e"))
	g_mesh.material_override = _make_mat(g_col, 0.94, 0.0, null, 0.0, "res://textures/terrain_grass.png", "", Vector3(18, 18, 1))
	g_mesh.translation = Vector3(0, -0.26, 0)
	env_root.add_child(g_mesh)

	# Textured sidewalk plaza apron
	var apron = MeshInstance.new()
	var am = CubeMesh.new()
	am.size = Vector3(GRID * CELL + 2.4, 0.24, GRID * CELL + 2.2)
	apron.mesh = am
	apron.material_override = _make_mat(Color("#273244") if pal["night"] else Color("#dfd8cb"), 0.85, 0.04)
	apron.translation = Vector3(0, -0.14, 0)
	board_root.add_child(apron)

	var apron_top = MeshInstance.new()
	var atp = PlaneMesh.new()
	atp.size = Vector2(GRID * CELL + 2.38, GRID * CELL + 2.18)
	apron_top.mesh = atp
	apron_top.cast_shadow = GeometryInstance.SHADOW_CASTING_SETTING_OFF
	var ap_col = Color("#5d6b80") if pal["night"] else Color("#e5dfd3")
	apron_top.material_override = _make_mat(ap_col, 0.72 if pal["rain"] else 0.86, 0.08 if pal["rain"] else 0.02, null, 0.0, "res://textures/plaza_pavers_albedo.png", "", Vector3(1, 1, 1))
	apron_top.translation = Vector3(0, -0.018, 0)
	board_root.add_child(apron_top)

	# Asphalt board base slab + crisp top-facing PBR PlaneMesh (exact y = 0.0!)
	var road_base = MeshInstance.new()
	var rbm = CubeMesh.new()
	rbm.size = Vector3(GRID * CELL, 0.06, GRID * CELL)
	road_base.mesh = rbm
	road_base.cast_shadow = GeometryInstance.SHADOW_CASTING_SETTING_OFF
	road_base.material_override = _make_mat(Color("#1e293b"), 0.8, 0.1)
	road_base.translation = Vector3(0, -0.032, 0)
	board_root.add_child(road_base)

	var road_mat = _make_mat(pal["road"], float(pal["road_rough"]), float(pal["road_metal"]), null, 0.0, pal["road_alb"], "", Vector3(1, 1, 1))
	var road_top = MeshInstance.new()
	var rtm = PlaneMesh.new()
	rtm.size = Vector2(GRID * CELL, GRID * CELL)
	road_top.mesh = rtm
	road_top.cast_shadow = GeometryInstance.SHADOW_CASTING_SETTING_OFF
	road_top.material_override = road_mat
	road_top.translation = Vector3(0, 0.0, 0)
	board_root.add_child(road_top)

	# Crisp subtle grid lines (y = 0.004)
	var line_mat = _make_mat(Color(0.55, 0.72, 0.92, 0.34) if pal["night"] else Color(1, 1, 1, 0.25), 0.7, 0.0)
	line_mat.flags_transparent = true
	for k in range(1, GRID):
		var p = -HALF + k * CELL
		_add_box(board_root, Vector3(p, 0.003, 0), Vector3(0.026, 0.004, GRID * CELL), line_mat)
		_add_box(board_root, Vector3(0, 0.003, p), Vector3(GRID * CELL, 0.004, 0.026), line_mat)

	# EXIT row grid-snapped golden/cyan lane dashes + Zebra crossing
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
	ex_top.material_override = road_mat
	ex_top.translation = Vector3(HALF + 4.5, -0.002, exit_z)
	board_root.add_child(ex_top)
	_add_box(board_root, Vector3(HALF + 4.5, -0.032, exit_z), Vector3(9.0, 0.056, CELL * 0.96), _make_mat(Color("#1e293b"), 0.8))

	# Alternating curb stones (open cleanly at EXIT row 2 right edge!)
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

	# EXIT Archway with crisp readable EXIT signboard cleanly centered & unobstructed
	var pil_mat = _make_mat(pal["curb"], 0.35, 0.28)
	_add_box(board_root, Vector3(HALF + 0.35, 1.25, exit_z - CELL * 0.58), Vector3(0.20, 2.50, 0.20), pil_mat)
	_add_box(board_root, Vector3(HALF + 0.35, 1.25, exit_z + CELL * 0.58), Vector3(0.20, 2.50, 0.20), pil_mat)
	_add_box(board_root, Vector3(HALF + 0.35, 2.48, exit_z), Vector3(0.20, 0.14, CELL * 1.32), pil_mat)
	_add_box(board_root, Vector3(HALF + 0.35, 2.78, exit_z), Vector3(1.56, 0.44, 0.12), _make_mat(Color("#0f172a"), 0.4, 0.3))
	var ex_sign = _make_sign_quad("res://textures/signs/sign_exit.png", Vector2(1.48, 0.38), pal["night"])
	ex_sign.translation = Vector3(HALF + 0.35, 2.78, exit_z + 0.075)
	board_root.add_child(ex_sign)

	# Railway Phatak Boom Gate
	boom_arm = Spatial.new()
	boom_arm.translation = Vector3(HALF + 0.35, 0.72, exit_z - CELL * 0.50)
	for bi in range(4):
		var bm = _make_mat(Color("#ef4444") if bi % 2 == 0 else Color("#ffffff"), 0.35)
		_add_box(boom_arm, Vector3(0, 0, 0.16 + bi * 0.30), Vector3(0.09, 0.11, 0.28), bm)
	board_root.add_child(boom_arm)

	# Traffic Signal Pole
	_add_box(board_root, Vector3(HALF + 0.58, 1.05, exit_z + CELL * 0.88), Vector3(0.11, 2.1, 0.11), _make_mat(Color("#1f2937"), 0.4, 0.6))
	_add_box(board_root, Vector3(HALF + 0.58, 2.08, exit_z + CELL * 0.88), Vector3(0.28, 0.62, 0.24), _make_mat(Color("#0f172a"), 0.5))
	sig_red_mat = _make_mat(Color("#ef4444"), 0.2, 0.1, Color("#ef4444"), 0.15)
	sig_green_mat = _make_mat(Color("#22c55e"), 0.2, 0.1, Color("#22c55e"), 2.0)
	_add_sphere(board_root, Vector3(HALF + 0.58, 2.22, exit_z + CELL * 0.88 + 0.14), 0.085, sig_red_mat)
	_add_sphere(board_root, Vector3(HALF + 0.58, 1.94, exit_z + CELL * 0.88 + 0.14), 0.085, sig_green_mat)

	# Corner streetlamps
	for lx in [-HALF - 0.68, HALF + 0.68]:
		for lz in [-HALF - 0.68, HALF + 0.68]:
			_add_street_lamp(Vector3(lx, 0, lz), pal["night"])

	# Background Indian Bazaar Buildings (textured facades, parapets, Sintex tanks, awnings & crisp unique signboards!)
	var btex_list = BLDG_NIGHT_TEX if pal["night"] else BLDG_DAY_TEX
	if pal["village"]:
		btex_list = ["res://textures/bldg_village_cottage.png", "res://textures/bldg_village_cottage.png", "res://textures/bldg_indian_bazaar_1.png", "res://textures/bldg_village_cottage.png"]
	var wall_tints = [Color("#f2d5be"), Color("#dbe4ee"), Color("#e9dec9"), Color("#d2e2df")]
	if pal["night"]:
		wall_tints = [Color("#243044"), Color("#2c2a4a"), Color("#1f2c3f"), Color("#1e3442")]
	for i in range(4):
		var bx = -4.35 + i * 2.9
		var bh = (2.8 if pal["village"] else 3.6) + (i % 2) * 1.45
		_add_building(Vector3(bx, -0.14, -HALF - 2.65), Vector3(2.45, bh, 2.1), wall_tints[i], btex_list[i % btex_list.size()], SHOP_SIGNS[i % SHOP_SIGNS.size()], pal["night"], i)

	# Distant Indian City Skyline Silhouettes for depth
	var sky_col = Color("#132238") if pal["night"] else Color("#7d8ea6")
	var sky_mat = _make_mat(sky_col, 0.92, 0.0)
	var towers = [
		[-16, 8.5, 4.5], [-11.5, 12.0, 3.6], [-7.0, 9.2, 4.0], [-2.5, 14.5, 3.2],
		[2.2, 10.8, 3.8], [6.8, 13.0, 3.4], [11.5, 9.5, 4.2], [16.5, 11.2, 4.4]
	]
	for t in towers:
		_add_box(env_root, Vector3(t[0], t[1] * 0.5 - 0.5, -18.5), Vector3(t[2], t[1], 3.0), sky_mat)

	# Iconic CHAI TAPRI Stall beside left front corner
	_add_chai_tapri(Vector3(-HALF - 1.95, -0.02, HALF - 1.1), pal["night"])

	# Festival warm string lights across top edge in festival/monsoon nights
	if pal["festival"] or pal["night"]:
		var f_cols = [Color("#fbbf24"), Color("#f97316"), Color("#38bdf8"), Color("#fb7185")]
		for fi in range(11):
			var fx = -HALF + fi * (GRID * CELL / 10.0)
			var fy = 2.75 - sin(float(fi) / 10.0 * PI) * 0.38
			var fc = f_cols[fi % f_cols.size()]
			_add_sphere(env_root, Vector3(fx, fy, -HALF - 1.15), 0.065, _make_mat(fc, 0.2, 0.0, fc, 2.2))

	# Outer Avenue + Moving Blender Traffic
	var out_road = MeshInstance.new()
	var orm = PlaneMesh.new()
	orm.size = Vector2(46, 2.3)
	out_road.mesh = orm
	out_road.cast_shadow = GeometryInstance.SHADOW_CASTING_SETTING_OFF
	out_road.material_override = _make_mat(pal["road"], float(pal["road_rough"]), float(pal["road_metal"]), null, 0.0, pal["road_alb"], "", Vector3(12, 1, 1))
	out_road.translation = Vector3(0, -0.22, HALF + 2.45)
	env_root.add_child(out_road)
	for dx in range(-20, 21, 3):
		_add_box(env_root, Vector3(dx, -0.21, HALF + 2.45), Vector3(1.25, 0.01, 0.08), _make_mat(Color("#fde047"), 0.5))

	_spawn_outer_traffic()

	# Layered Indian trees framing corners
	_add_tree(Vector3(-HALF - 1.75, -0.1, -HALF + 0.5))
	_add_tree(Vector3(HALF + 1.85, -0.1, -HALF + 0.8))
	_add_tree(Vector3(HALF + 1.95, -0.1, HALF - 0.5))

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
		omni.light_energy = 1.8
		omni.omni_range = 5.4
		env_root.add_child(omni)

func _add_building(pos, sz, wall_col, tex_path, sign_path, is_night, idx):
	var bm = _make_mat(wall_col, 0.72, 0.08)
	_add_box(env_root, pos + Vector3(0, sz.y * 0.5, 0), sz, bm)

	# Crisp front facade texture quad (never stretched!)
	var fac = MeshInstance.new()
	var fq = QuadMesh.new()
	fq.size = Vector2(sz.x - 0.06, sz.y - 0.12)
	fac.mesh = fq
	var fm = SpatialMaterial.new()
	fm.albedo_texture = _load_tex(tex_path)
	fm.roughness = 0.65
	if is_night:
		fm.albedo_color = Color(0.68, 0.74, 0.86)
		fm.emission_enabled = true
		fm.emission = Color("#fde68a")
		fm.emission_texture = _load_tex(tex_path)
		fm.emission_energy = 0.20
	fac.material_override = fm
	fac.translation = pos + Vector3(0, sz.y * 0.5, sz.z * 0.5 + 0.015)
	env_root.add_child(fac)

	# Raised parapet roof + Sintex tank + AC unit
	_add_box(env_root, pos + Vector3(0, sz.y + 0.14, 0), Vector3(sz.x + 0.14, 0.24, sz.z + 0.14), _make_mat(Color("#475569"), 0.80))
	var tank = MeshInstance.new()
	var cyl = CylinderMesh.new()
	cyl.top_radius = 0.26; cyl.bottom_radius = 0.26; cyl.height = 0.52
	tank.mesh = cyl
	tank.material_override = _make_mat(Color("#0f172a") if idx % 2 == 0 else Color("#1e40af"), 0.45, 0.1)
	tank.translation = pos + Vector3(sz.x * 0.26, sz.y + 0.46, -sz.z * 0.16)
	env_root.add_child(tank)
	_add_box(env_root, pos + Vector3(-sz.x * 0.24, sz.y + 0.34, 0.0), Vector3(0.46, 0.30, 0.28), _make_mat(Color("#cbd5e1"), 0.5, 0.3))

	# Striped cloth awning placed cleanly BELOW the signboard (zero overlap!)
	var awn_col = Color("#b91c1c") if idx % 2 == 0 else Color("#0f766e")
	var awn = _add_box(env_root, pos + Vector3(0, 0.92, sz.z * 0.5 + 0.34), Vector3(sz.x * 0.88, 0.08, 0.64), _make_mat(awn_col, 0.8))
	awn.rotation_degrees.x = 18.0

	# Crisp Pillow signboard cleanly ABOVE the awning
	_add_box(env_root, pos + Vector3(0, 1.48, sz.z * 0.5 + 0.14), Vector3(sz.x * 0.86, 0.48, 0.10), _make_mat(Color("#0f172a"), 0.4))
	var sq = _make_sign_quad(sign_path, Vector2(sz.x * 0.82, 0.42), is_night)
	sq.translation = pos + Vector3(0, 1.48, sz.z * 0.5 + 0.20)
	env_root.add_child(sq)

func _add_chai_tapri(pos, is_night):
	var wood = _make_mat(Color("#78350f"), 0.82)
	_add_box(env_root, pos + Vector3(0, 0.45, 0), Vector3(1.55, 0.90, 0.88), wood)
	_add_box(env_root, pos + Vector3(0, 0.92, 0.05), Vector3(1.66, 0.08, 0.98), _make_mat(Color("#92400e"), 0.6))
	# Corner bamboo posts
	for px in [-0.70, 0.70]:
		for pz in [-0.36, 0.36]:
			_add_box(env_root, pos + Vector3(px, 1.25, pz), Vector3(0.07, 1.4, 0.07), wood)
	# Sloped corrugated orange awning
	var roof = _add_box(env_root, pos + Vector3(0, 1.98, 0.04), Vector3(1.88, 0.07, 1.25), _make_mat(Color("#c2410c"), 0.68))
	roof.rotation_degrees.x = 12.0
	# Crisp CHAI TAPRI signboard
	var csign = _make_sign_quad("res://textures/signs/sign_chai.png", Vector2(1.56, 0.40), is_night)
	csign.translation = pos + Vector3(0, 2.26, 0.32)
	env_root.add_child(csign)
	# Stainless kettle & warm hanging bulb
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
	_add_sphere(env_root, pos + Vector3(0, 1.42, 0), 0.62, _make_mat(Color("#15803d"), 0.74))
	_add_sphere(env_root, pos + Vector3(0.38, 1.28, 0.18), 0.44, _make_mat(Color("#16a34a"), 0.72))
	_add_sphere(env_root, pos + Vector3(-0.30, 1.62, -0.15), 0.40, _make_mat(Color("#4ade80"), 0.68))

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
		if sp["t"] != "auto":
			_tint_body_recursive(inst, Color(sp["col"]), false)
		traffic_root.add_child(inst)
		outer_traffic.append({"root": inst, "speed": float(sp["spd"]), "dir": int(sp["dir"]), "z": float(sp["z"])})

func _get_model_scene(vtype):
	var path = MODEL_MAP.get(vtype, MODEL_MAP["sedan"])
	if not model_cache.has(path):
		if ResourceLoader.exists(path):
			model_cache[path] = load(path)
	return model_cache.get(path, null)

func _tint_body_recursive(node, col, collect_strobes = false, strobe_list = []):
	if node is MeshInstance and node.mesh:
		for s in range(node.mesh.get_surface_count()):
			var mat = node.get_active_material(s)
			if mat is SpatialMaterial:
				var rn = mat.resource_name
				if "BodyPaint" in rn:
					var copy = mat.duplicate() as SpatialMaterial
					copy.albedo_color = col
					copy.roughness = 0.24
					copy.metallic = 0.16
					node.set_surface_material(s, copy)
				elif collect_strobes and ("StrobeRed" in rn or "StrobeBlue" in rn):
					var scopy = mat.duplicate() as SpatialMaterial
					scopy.emission_enabled = true
					node.set_surface_material(s, scopy)
					strobe_list.append({"mat": scopy, "is_red": "StrobeRed" in rn})
	for c in node.get_children():
		_tint_body_recursive(c, col, collect_strobes, strobe_list)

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
					col = Color("#facc15")
				elif vtype == "police":
					col = Color("#1e3a8a")
				elif vtype == "fire_engine":
					col = Color("#dc2626")
			var is_emerg = vtype in ["ambulance", "police", "fire_engine"]
			if vtype != "auto" and vtype != "ambulance":
				_tint_body_recursive(inst, col, is_emerg, strobe_list)
			elif is_emerg:
				_tint_body_recursive(inst, Color("#f8fafc"), true, strobe_list)
			root.add_child(inst)

			if is_emerg and is_night:
				strobe_light = OmniLight.new()
				strobe_light.translation = Vector3(0, 1.35, 0)
				strobe_light.omni_range = 3.8
				strobe_light.light_energy = 1.6
				strobe_light.light_color = Color("#ef4444")
				root.add_child(strobe_light)
		else:
			var fb = _add_box(root, Vector3(0, 0.4, 0), Vector3(int(v["len"]) * CELL - 0.4, 0.65, 0.72), _make_mat(Color(str(v.get("color", "#f97316"))), 0.25, 0.3))
			if str(v["dir"]) == "V":
				fb.rotation_degrees.y = -90.0

		# Soft grounded contact shadow flush at y = 0.012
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
			cone.top_radius = 0.02
			cone.bottom_radius = 0.26
			cone.height = 0.42
			b.mesh = cone
			b.material_override = _make_mat(Color("#fde047"), 0.18, 0.35, Color("#f59e0b"), 2.2)
			b.rotation_degrees.x = 180.0
			b.translation = Vector3(0, 1.56, 0)
			hero_beacon = b
			root.add_child(b)

			var ring = MeshInstance.new()
			var rc = CylinderMesh.new()
			rc.top_radius = 1.08; rc.bottom_radius = 1.08; rc.height = 0.015
			ring.mesh = rc
			var rmat = _make_mat(Color(0.98, 0.80, 0.08, 0.28), 0.3, 0.0, Color("#f59e0b"), 1.0)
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

	# Animate outer-road traffic continuously
	for t in outer_traffic:
		t["root"].translation.x += t["speed"] * t["dir"] * delta
		if t["dir"] > 0 and t["root"].translation.x > 20.0:
			t["root"].translation.x = -20.0
		elif t["dir"] < 0 and t["root"].translation.x < -20.0:
			t["root"].translation.x = 20.0

	if screen_name == "gameplay" and core.state == "playing":
		if core.tick_timer(delta):
			AudioManager.play_sfx("fail")
			_show_toast("Time Up! Tap Reset.")
			_update_hud()

	# Smooth vehicle slide interpolation + flashing emergency strobes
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

	# Smooth Railway Phatak boom arm
	if boom_arm:
		var target_rx = -1.38 if (not core.has_phatak or core.phatak_open) else -0.04
		boom_arm.rotation.x = lerp(boom_arm.rotation.x, target_rx, min(1.0, delta * 8.0))

	# Bobbing hero golden beacon
	if hero_beacon:
		hero_beacon.translation.y = 1.56 + sin(clock * 4.8) * 0.12
		hero_beacon.rotation.y += delta * 2.4

	if hint_group:
		hint_group.translation.y = sin(clock * 6.0) * 0.10

	# Exit turbo celebration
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
			SaveManager.data["settings"]["language"] = "hi"
			_apply_language()
			_show_screen("menu")
			capture_step = 7; capture_wait = 5
		7:
			vp_img.save_png(capture_dir + "/shot_08_hindi_menu.png")
			SaveManager.data["settings"]["language"] = "en"
			SaveManager.save_data()
			_open_settings()
			capture_step = 8; capture_wait = 4
		8:
			vp_img.save_png(capture_dir + "/shot_09_settings.png")
			capture_active = false
			get_tree().quit(0)

func _input(event):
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
			_show_toast("Phatak CLOSED! Keep sliding to open.")
		elif lr.get("blocked_signal", false):
			_show_toast("Signal RED! Tap Signal button.")
		_update_hud()
		return
	if core.is_locked(vid):
		bump_shake = 1.0
		AudioManager.play_sfx("bump")
		_show_toast("Locked! Slide " + str(core.lock_moves_left) + " other vehicle(s).")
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
			_show_toast("Railway Phatak OPEN!" if core.phatak_open else "Railway Phatak CLOSED!")
	elif r.get("hit_boundary", false):
		bump_shake = 0.8
		AudioManager.play_sfx("bump")

	if r.get("blocked_phatak", false):
		_show_toast("Phatak CLOSED! Keep sliding to open.")
	elif r.get("blocked_signal", false):
		_show_toast("Signal RED! Tap Signal button.")
	elif r.get("won", false):
		_trigger_exit()
	elif r.get("failed", false):
		AudioManager.play_sfx("fail")
		_show_toast("Out of moves! Tap Reset.")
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

# ---------------- UI BUILDER (Sleek Dark Navy & Metallic-Gold Poppins Theme) ----------------

func _style_box(bg, border = null, radius = 14, bw = 1):
	var sb = StyleBoxFlat.new()
	sb.bg_color = bg
	sb.corner_radius_top_left = radius
	sb.corner_radius_top_right = radius
	sb.corner_radius_bottom_left = radius
	sb.corner_radius_bottom_right = radius
	sb.content_margin_left = 12
	sb.content_margin_right = 12
	sb.content_margin_top = 6
	sb.content_margin_bottom = 6
	if border != null:
		sb.border_color = border
		sb.border_width_left = bw
		sb.border_width_right = bw
		sb.border_width_top = bw
		sb.border_width_bottom = bw
	return sb

func _make_btn(text, bg, fg = Color.white, radius = 14, h = 58, font = null, pad_x = 10):
	var b = Button.new()
	b.text = text
	b.rect_min_size = Vector2(0, h)
	b.add_font_override("font", font if font else font_btn)
	var sbn = _style_box(bg, Color(1, 1, 1, 0.16), radius, 1)
	sbn.content_margin_left = pad_x; sbn.content_margin_right = pad_x
	var sbh = _style_box(bg.lightened(0.10), Color("#f59e0b"), radius, 1)
	sbh.content_margin_left = pad_x; sbh.content_margin_right = pad_x
	var sbp = _style_box(bg.darkened(0.12), Color("#fbbf24"), radius, 2)
	sbp.content_margin_left = pad_x; sbp.content_margin_right = pad_x
	var sbd = _style_box(Color("#111827"), Color(1, 1, 1, 0.06), radius, 1)
	sbd.content_margin_left = pad_x; sbd.content_margin_right = pad_x
	b.add_stylebox_override("normal", sbn)
	b.add_stylebox_override("hover", sbh)
	b.add_stylebox_override("pressed", sbp)
	b.add_stylebox_override("disabled", sbd)
	b.add_color_override("font_color", fg)
	b.add_color_override("font_color_hover", Color.white)
	b.add_color_override("font_color_disabled", Color(1, 1, 1, 0.30))
	return b

func _make_lbl(txt, font, col = Color.white, align = Label.ALIGN_CENTER):
	var l = Label.new()
	l.text = txt
	l.align = align
	l.add_font_override("font", font)
	l.add_color_override("font_color", col)
	return l

func _setup_ui():
	ui_layer = CanvasLayer.new()
	add_child(ui_layer)

	# MAIN MENU
	panel_menu = _make_full_control()
	var vig = TextureRect.new()
	vig.texture = _load_tex("res://ui/top_vignette.png")
	vig.expand = true
	vig.stretch_mode = TextureRect.STRETCH_SCALE
	vig.anchor_left = 0.0; vig.anchor_right = 1.0; vig.anchor_top = 0.0; vig.anchor_bottom = 0.34
	vig.mouse_filter = Control.MOUSE_FILTER_IGNORE
	panel_menu.add_child(vig)
	var m_top = HBoxContainer.new()
	m_top.anchor_left = 0.04; m_top.anchor_right = 0.96; m_top.anchor_top = 0.03; m_top.margin_bottom = 58
	var m_coins = _pill("₹ 120")
	m_coins.name = "MenuCoins"
	m_top.add_child(m_coins)
	var sp = Control.new(); sp.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	m_top.add_child(sp)
	var m_gar = _make_btn("GARAGE", Color("#0b1222"), Color("#fde68a"), 14, 52, font_btn_sm, 12)
	m_gar.name = "BtnGarage"
	m_gar.connect("pressed", self, "_open_garage")
	m_top.add_child(m_gar)
	var m_sp2 = Control.new(); m_sp2.rect_min_size = Vector2(8, 0)
	m_top.add_child(m_sp2)
	var m_set = _make_btn("SET", Color("#0b1222"), Color("#fbbf24"), 14, 52, font_btn_sm, 12)
	m_set.name = "BtnSet"
	m_set.rect_min_size = Vector2(78, 52)
	m_set.connect("pressed", self, "_open_settings")
	m_top.add_child(m_set)
	panel_menu.add_child(m_top)

	var title_box = VBoxContainer.new()
	title_box.anchor_left = 0.06; title_box.anchor_right = 0.94; title_box.anchor_top = 0.095
	title_box.add_constant_override("separation", -4)
	title_box.add_child(_make_lbl("BHARAT", font_title, Color.white))
	var lbl_sub = _make_lbl(_tr("title_sub"), font_subtitle, Color("#fbbf24"))
	lbl_sub.name = "TitleSub"
	title_box.add_child(lbl_sub)
	panel_menu.add_child(title_box)

	var m_bot = VBoxContainer.new()
	m_bot.anchor_left = 0.08; m_bot.anchor_right = 0.92; m_bot.anchor_top = 0.77; m_bot.anchor_bottom = 0.955
	m_bot.add_constant_override("separation", 12)
	var btn_play = _make_btn(_tr("play_modes"), Color("#ea580c"), Color.white, 18, 68, font_head)
	btn_play.name = "BtnPlayModes"
	btn_play.connect("pressed", self, "_open_modes")
	var btn_lvl = _make_btn(_tr("classic_150"), Color(0.04, 0.07, 0.14, 0.92), Color("#fde68a"), 14, 54, font_btn)
	btn_lvl.name = "BtnClassic150"
	btn_lvl.connect("pressed", self, "_open_levels", ["classic"])
	var wm = _make_lbl("Created by Sushant Pandey", font_small, Color(1, 1, 1, 0.78))
	m_bot.add_child(btn_play); m_bot.add_child(btn_lvl); m_bot.add_child(wm)
	panel_menu.add_child(m_bot)
	ui_layer.add_child(panel_menu)
	ui_refs["garage_btn"] = m_gar
	ui_refs["set_btn"] = m_set
	ui_refs["title_sub"] = lbl_sub
	ui_refs["play_btn"] = btn_play
	ui_refs["classic_btn"] = btn_lvl

	# MODES PANEL
	panel_modes = _make_modal_panel(_tr("select_mode"))
	var mv = panel_modes.get_node("Card/VBox")
	ui_refs["modes_title"] = panel_modes.get_node("Card/VBox/Title")
	ui_refs["mode_btns"] = {}
	for m in PuzzleCoreScript.MODES:
		var mb = _make_btn(_tr("mode_" + m["id"]) + " • " + m["badge"].replace(" STAGES", ""), m["color"], Color.white, 14, 62, font_btn_sm)
		mb.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		mb.clip_text = true
		mb.connect("pressed", self, "_open_levels", [m["id"]])
		mv.add_child(mb)
		ui_refs["mode_btns"][m["id"]] = mb
	var m_back = _make_btn(_tr("back_menu"), Color("#1e293b"), Color("#e2e8f0"), 14, 52, font_btn_sm)
	m_back.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	m_back.connect("pressed", self, "_show_screen", ["menu"])
	mv.add_child(m_back)
	ui_refs["modes_back"] = m_back
	ui_layer.add_child(panel_modes)

	# LEVELS GRID PANEL
	panel_levels = _make_modal_panel("SELECT LEVEL")
	levels_title_lbl = panel_levels.get_node("Card/VBox/Title") as Label
	var lv_box = panel_levels.get_node("Card/VBox")
	var scroll = ScrollContainer.new()
	scroll.rect_min_size = Vector2(0, 580)
	scroll.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	scroll.size_flags_vertical = Control.SIZE_EXPAND_FILL
	scroll.scroll_horizontal_enabled = false
	var grid = GridContainer.new()
	grid.name = "Grid"
	grid.columns = 5
	grid.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	grid.add_constant_override("hseparation", 8)
	grid.add_constant_override("vseparation", 8)
	scroll.add_child(grid)
	lv_box.add_child(scroll)
	var l_back = _make_btn(_tr("back_modes"), Color("#1e293b"), Color("#e2e8f0"), 14, 52, font_btn_sm)
	l_back.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	l_back.connect("pressed", self, "_show_screen", ["modes"])
	lv_box.add_child(l_back)
	ui_refs["levels_back"] = l_back
	ui_layer.add_child(panel_levels)

	# GAMEPLAY HUD
	panel_hud = _make_full_control()
	var h_top = HBoxContainer.new()
	h_top.anchor_left = 0.03; h_top.anchor_right = 0.97; h_top.anchor_top = 0.025
	h_top.add_constant_override("separation", 8)
	var b_pause = _make_btn("||", Color(0.04, 0.07, 0.14, 0.92), Color.white, 14, 52, font_btn)
	b_pause.rect_min_size = Vector2(58, 52)
	b_pause.connect("pressed", self, "_show_screen", ["pause"])
	var h_info = _pill("L1 • 0/7")
	h_info.name = "HudInfo"
	h_info.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	var h_coins = _pill("₹ 120")
	h_coins.name = "HudCoins"
	h_top.add_child(b_pause); h_top.add_child(h_info); h_top.add_child(h_coins)
	panel_hud.add_child(h_top)

	# Slim power-up strip cleanly above bottom action bar
	var h_pow = HBoxContainer.new()
	h_pow.name = "PowBar"
	h_pow.anchor_left = 0.12; h_pow.anchor_right = 0.88; h_pow.anchor_top = 0.822; h_pow.anchor_bottom = 0.880
	h_pow.alignment = BoxContainer.ALIGN_CENTER
	h_pow.add_constant_override("separation", 10)
	var b_crane = _make_btn("Crane (2)", Color(0.09, 0.14, 0.24, 0.92), Color("#fde68a"), 12, 44, font_small, 16)
	b_crane.name = "BtnCrane"
	b_crane.rect_min_size = Vector2(180, 44)
	b_crane.connect("pressed", self, "_on_crane_toggle")
	var b_green = _make_btn("Free Green (2)", Color(0.06, 0.22, 0.16, 0.92), Color("#86efac"), 12, 44, font_small, 16)
	b_green.name = "BtnFreeGreen"
	b_green.rect_min_size = Vector2(190, 44)
	b_green.connect("pressed", self, "_on_free_green")
	h_pow.add_child(b_crane); h_pow.add_child(b_green)
	panel_hud.add_child(h_pow)
	ui_refs["btn_crane"] = b_crane
	ui_refs["btn_green"] = b_green

	var h_bot = HBoxContainer.new()
	h_bot.anchor_left = 0.03; h_bot.anchor_right = 0.97; h_bot.anchor_top = 0.895; h_bot.anchor_bottom = 0.972
	h_bot.add_constant_override("separation", 8)
	var b_undo = _make_btn(_tr("undo"), Color("#1e293b"), Color.white, 14, 58, font_btn_sm); b_undo.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	b_undo.connect("pressed", self, "_on_undo")
	var b_reset = _make_btn(_tr("reset"), Color("#1e293b"), Color.white, 14, 58, font_btn_sm); b_reset.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	b_reset.connect("pressed", self, "_on_reset")
	var b_horn = _make_btn(_tr("horn"), Color("#92400e"), Color("#fef08a"), 14, 58, font_btn_sm); b_horn.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	b_horn.connect("pressed", self, "_on_horn")
	var b_sig = _make_btn("RED", Color("#dc2626"), Color.white, 14, 58, font_btn_sm); b_sig.size_flags_horizontal = Control.SIZE_EXPAND_FILL; b_sig.name = "BtnSig"
	b_sig.connect("pressed", self, "_on_signal")
	var b_hint = _make_btn(_tr("hint"), Color("#059669"), Color.white, 14, 58, font_btn_sm); b_hint.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	b_hint.connect("pressed", self, "_on_hint")
	h_bot.add_child(b_undo); h_bot.add_child(b_reset); h_bot.add_child(b_horn); h_bot.add_child(b_sig); h_bot.add_child(b_hint)
	panel_hud.add_child(h_bot)
	ui_refs["btn_undo"] = b_undo
	ui_refs["btn_reset"] = b_reset
	ui_refs["btn_horn"] = b_horn
	ui_refs["btn_hint"] = b_hint
	ui_layer.add_child(panel_hud)

	# PAUSE MODAL
	panel_pause = _make_modal_panel(_tr("paused"))
	var pv = panel_pause.get_node("Card/VBox")
	var b_res = _make_btn(_tr("resume"), Color("#ea580c"), Color.white, 14, 58, font_btn)
	b_res.connect("pressed", self, "_show_screen", ["gameplay"])
	var b_prs = _make_btn(_tr("restart"), Color("#1e293b"), Color.white, 14, 52, font_btn_sm)
	b_prs.connect("pressed", self, "_on_reset")
	var b_pm = _make_btn(_tr("main_menu"), Color("#0f172a"), Color("#94a3b8"), 14, 50, font_btn_sm)
	b_pm.connect("pressed", self, "_back_to_menu")
	pv.add_child(b_res); pv.add_child(b_prs); pv.add_child(b_pm)
	ui_refs["pause_title"] = panel_pause.get_node("Card/VBox/Title")
	ui_refs["pause_res"] = b_res
	ui_refs["pause_prs"] = b_prs
	ui_refs["pause_menu"] = b_pm
	ui_layer.add_child(panel_pause)

	# WIN MODAL
	panel_win = _make_modal_panel(_tr("road_cleared"))
	var wv = panel_win.get_node("Card/VBox")
	var wl = _make_lbl("", font_btn, Color("#fde68a"))
	wl.name = "WinStats"
	wv.add_child(wl)
	var b_next = _make_btn(_tr("next_level"), Color("#16a34a"), Color.white, 14, 60, font_btn)
	b_next.connect("pressed", self, "_on_next_level")
	var b_rep = _make_btn(_tr("replay"), Color("#1e293b"), Color.white, 14, 52, font_btn_sm)
	b_rep.connect("pressed", self, "_on_reset")
	var b_wm = _make_btn(_tr("main_menu"), Color("#0f172a"), Color("#94a3b8"), 14, 50, font_btn_sm)
	b_wm.connect("pressed", self, "_back_to_menu")
	wv.add_child(b_next); wv.add_child(b_rep); wv.add_child(b_wm)
	ui_refs["win_title"] = panel_win.get_node("Card/VBox/Title")
	ui_refs["win_next"] = b_next
	ui_refs["win_rep"] = b_rep
	ui_refs["win_menu"] = b_wm
	ui_layer.add_child(panel_win)

	# SETTINGS MODAL
	panel_settings = _make_modal_panel(_tr("settings"))
	var sv = panel_settings.get_node("Card/VBox")
	var bm = _make_btn("Music: ON", Color("#1e293b"), Color.white, 14, 54, font_btn); bm.name = "BtnMusic"
	bm.connect("pressed", self, "_toggle_music")
	var bs = _make_btn("SFX: ON", Color("#1e293b"), Color.white, 14, 54, font_btn); bs.name = "BtnSfx"
	bs.connect("pressed", self, "_toggle_sfx")
	var bl = _make_btn(_tr("lang_btn"), Color("#0369a1"), Color.white, 14, 54, font_btn); bl.name = "BtnLang"
	bl.connect("pressed", self, "_toggle_language")
	var bu = _make_btn(_tr("check_update"), Color("#0f766e"), Color.white, 14, 54, font_btn); bu.name = "BtnUpdate"
	bu.connect("pressed", self, "_check_for_updates")
	var vl = _make_lbl("v" + APP_VERSION_NAME + " (Build " + str(APP_VERSION_CODE) + ")", font_small, Color("#94a3b8"))
	vl.name = "VerLbl"
	var sbk = _make_btn(_tr("back"), Color("#ea580c"), Color.white, 14, 54, font_btn)
	sbk.connect("pressed", self, "_show_screen", ["menu"])
	sv.add_child(bm); sv.add_child(bs); sv.add_child(bl); sv.add_child(bu); sv.add_child(vl); sv.add_child(sbk)
	ui_refs["settings_title"] = panel_settings.get_node("Card/VBox/Title")
	ui_refs["settings_back"] = sbk
	ui_refs["btn_music"] = bm
	ui_refs["btn_sfx"] = bs
	ui_refs["btn_lang"] = bl
	ui_refs["btn_update"] = bu
	ui_layer.add_child(panel_settings)

	# GARAGE MODAL
	panel_garage = _make_modal_panel(_tr("garage_title"))
	var gv = panel_garage.get_node("Card/VBox")
	var g_list = VBoxContainer.new()
	g_list.name = "SkinList"
	g_list.add_constant_override("separation", 10)
	gv.add_child(g_list)
	var g_back = _make_btn(_tr("back_menu"), Color("#1e293b"), Color("#e2e8f0"), 14, 52, font_btn_sm)
	g_back.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	g_back.connect("pressed", self, "_show_screen", ["menu"])
	gv.add_child(g_back)
	ui_refs["garage_title"] = panel_garage.get_node("Card/VBox/Title")
	ui_refs["garage_back"] = g_back
	ui_layer.add_child(panel_garage)

	# TOAST
	toast_lbl = _make_lbl("", font_btn_sm, Color("#fef08a"))
	toast_lbl.visible = false
	toast_lbl.anchor_left = 0.08; toast_lbl.anchor_right = 0.92; toast_lbl.anchor_top = 0.752; toast_lbl.margin_bottom = 48
	toast_lbl.add_stylebox_override("normal", _style_box(Color(0.05, 0.08, 0.16, 0.94), Color("#f59e0b"), 14, 1))
	ui_layer.add_child(toast_lbl)

func _make_full_control():
	var c = Control.new()
	c.anchor_right = 1.0; c.anchor_bottom = 1.0
	c.mouse_filter = Control.MOUSE_FILTER_IGNORE
	return c

func _pill(txt):
	var l = _make_lbl(txt, font_pill, Color("#fde68a"))
	l.valign = Label.VALIGN_CENTER
	l.rect_min_size = Vector2(106, 52)
	l.add_stylebox_override("normal", _style_box(Color(0.04, 0.07, 0.14, 0.90), Color(1, 0.78, 0.25, 0.50), 14, 1))
	return l

func _make_modal_panel(title):
	var back = ColorRect.new()
	back.color = Color(0.02, 0.04, 0.09, 0.78)
	back.anchor_right = 1.0; back.anchor_bottom = 1.0
	var card = PanelContainer.new()
	card.name = "Card"
	card.anchor_left = 0.05; card.anchor_right = 0.95; card.anchor_top = 0.14; card.anchor_bottom = 0.86
	card.margin_left = 0; card.margin_right = 0; card.margin_top = 0; card.margin_bottom = 0
	var sb = _style_box(Color("#0b1222"), Color("#d9a547"), 22, 2)
	sb.content_margin_left = 18; sb.content_margin_right = 18; sb.content_margin_top = 20; sb.content_margin_bottom = 20
	card.add_stylebox_override("panel", sb)
	var vb = VBoxContainer.new()
	vb.name = "VBox"
	vb.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	vb.add_constant_override("separation", 12)
	var t = _make_lbl(title, font_head, Color("#fbbf24"))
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
	panel_settings.visible = (name == "settings")
	panel_garage.visible = (name == "garage")
	orbit_mode = (name == "menu")
	if core.current_level:
		var env_id = str(core.current_level.get("environment", "indian_city"))
		var is_rain = env_id == "rainy_city"
		AudioManager.set_ambience(is_rain and name == "gameplay", (not is_rain and env_id != "indian_village") and name == "gameplay")
	_update_hud()

func _open_modes():
	AudioManager.play_sfx("click")
	_show_screen("modes")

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
		var b = _make_btn(label_name + "   •   " + badge, b_col, fg, 14, 58, font_btn_sm)
		b.add_color_override("font_color_hover", fg)
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		if eq:
			var sbx = _style_box(b_col, Color("#fde047"), 14, 3)
			b.add_stylebox_override("normal", sbx)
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

func _toggle_language():
	var s = SaveManager.data["settings"]
	s["language"] = "hi" if str(s.get("language", "en")) == "en" else "en"
	SaveManager.save_data()
	AudioManager.play_sfx("click")
	_apply_language()
	_rebuild_garage()

func _apply_language():
	var s = SaveManager.data["settings"]
	ui_refs["garage_btn"].text = _tr("garage")
	ui_refs["set_btn"].text = _tr("set")
	ui_refs["title_sub"].text = _tr("title_sub")
	ui_refs["play_btn"].text = _tr("play_modes")
	ui_refs["classic_btn"].text = _tr("classic_150")
	ui_refs["modes_title"].text = _tr("select_mode")
	for m in PuzzleCoreScript.MODES:
		ui_refs["mode_btns"][m["id"]].text = _tr("mode_" + m["id"]) + " • " + m["badge"].replace(" STAGES", "")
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
	ui_refs["settings_title"].text = _tr("settings")
	ui_refs["settings_back"].text = _tr("back")
	ui_refs["btn_music"].text = _tr("music") + ": " + (_tr("on") if s["music_enabled"] else _tr("off"))
	ui_refs["btn_sfx"].text = _tr("sfx") + ": " + (_tr("on") if s["sfx_enabled"] else _tr("off"))
	ui_refs["btn_lang"].text = _tr("lang_btn")
	ui_refs["btn_update"].text = _tr("check_update")
	ui_refs["garage_title"].text = _tr("garage_title")
	ui_refs["garage_back"].text = _tr("back_menu")
	_update_hud()

func _open_levels(mode_id):
	AudioManager.play_sfx("click")
	levels_mode_id = mode_id
	if levels_title_lbl:
		levels_title_lbl.text = core.get_mode_info(mode_id)["name"].to_upper()
	var grid = panel_levels.find_node("Grid", true, false) as GridContainer
	_clear_children(grid)
	var mp = SaveManager.get_mode_progress(mode_id)
	var total = int(mp["total"])
	var unl = int(mp["unlocked"])
	var comp = mp["completed"]
	for i in range(1, total + 1):
		var done = comp.has(str(i))
		var locked = i > unl
		var col = Color("#15803d") if done else (Color("#ea580c") if i == unl else Color("#1e293b"))
		var b = _make_btn(str(i) + (" ★" if done else ""), col, Color.white if not locked else Color(1, 1, 1, 0.35), 10, 52, font_btn_sm, 4)
		b.rect_min_size = Vector2(0, 52)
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
		var cm = PrismMesh.new()
		cm.size = Vector3(0.46, 0.42, 0.46)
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

func _toggle_music():
	var s = SaveManager.data["settings"]
	s["music_enabled"] = not bool(s["music_enabled"])
	SaveManager.save_data()
	AudioManager.apply_settings()
	_apply_language()

func _toggle_sfx():
	var s = SaveManager.data["settings"]
	s["sfx_enabled"] = not bool(s["sfx_enabled"])
	SaveManager.save_data()
	AudioManager.apply_settings()
	_apply_language()

func _show_win(res):
	var wl = panel_win.get_node("Card/VBox/WinStats") as Label
	wl.text = "Moves: " + str(res["moves"]) + " / Par " + str(res["par"]) + "\nStars: " + "★".repeat(int(res["stars"])) + "\n+" + str(res["coins"]) + " Coins"
	_show_screen("win")

func _update_hud():
	var coins_txt = "₹ " + str(SaveManager.data.get("coins", 0))
	var mc = panel_menu.find_node("MenuCoins", true, false)
	if mc:
		mc.text = coins_txt
	var hc = panel_hud.find_node("HudCoins", true, false)
	if hc:
		hc.text = coins_txt
	var hi = panel_hud.find_node("HudInfo", true, false)
	if hi and core.current_level:
		var t_str = (" • " + str(int(ceil(core.time_remaining))) + "s") if int(core.active_mode["time_sec"]) > 0 else ""
		var p_str = (" • " + (_tr("gate_open") if core.phatak_open else _tr("gate_shut"))) if core.has_phatak else ""
		hi.text = "L" + str(core.current_level["id"]) + " • " + str(core.moves) + "/" + str(core.move_limit) + t_str + p_str
	var bc = ui_refs.get("btn_crane", null) as Button
	if bc:
		bc.text = _tr("crane") + " (" + str(SaveManager.data.get("crane_lifts", 0)) + ")"
		bc.add_stylebox_override("normal", _style_box(Color("#b45309") if crane_mode else Color(0.09, 0.14, 0.24, 0.92), Color("#fde047") if crane_mode else Color(1, 1, 1, 0.22), 12, 2 if crane_mode else 1))
	var bg = ui_refs.get("btn_green", null) as Button
	if bg:
		bg.text = _tr("free_green") + " (" + str(SaveManager.data.get("free_greens", 0)) + ")"
		bg.visible = core.current_level != null and (bool(core.current_level.get("hasSignal", false)) or core.has_phatak)
	var bs = panel_hud.find_node("BtnSig", true, false) as Button
	if bs and core.current_level:
		bs.visible = bool(core.current_level.get("hasSignal", false))
		bs.text = "GREEN" if core.signal_open else "RED"
		bs.add_stylebox_override("normal", _style_box(Color("#16a34a") if core.signal_open else Color("#dc2626"), Color.white, 14, 1))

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
		pending_update_url = apk_url
		_show_toast(_tr("update_found") + " (v" + str(m.get("versionName", "")) + ")")
		OS.shell_open(apk_url)
	else:
		_show_toast(_tr("up_to_date"))

func _show_toast(msg):
	if toast_lbl:
		toast_lbl.text = msg
		toast_lbl.visible = true
		toast_timer = 2.2
