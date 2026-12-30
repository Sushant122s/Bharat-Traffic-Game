extends Node
# Multi-track stereo OGG AudioManager (music, rain ambience, city traffic ambience & SFX).

const TRACKS = {
	"city": "res://audio/bgm_indian_lounge.ogg",
	"highway": "res://audio/bgm_highway_drive.ogg",
	"night": "res://audio/bgm_monsoon_night.ogg"
}

const SFX_PATHS = {
	"click": "res://audio/sfx_click.ogg",
	"bump": "res://audio/sfx_bump.ogg",
	"coin": "res://audio/sfx_coin.ogg",
	"win": "res://audio/sfx_win.ogg",
	"fail": "res://audio/sfx_fail.ogg",
	"unlock": "res://audio/sfx_unlock.ogg",
	"horn_car": "res://audio/sfx_horn_car.ogg",
	"horn_truck": "res://audio/sfx_horn_truck.ogg",
	"horn_auto": "res://audio/sfx_horn_auto.ogg",
	"siren": "res://audio/sfx_siren.ogg"
}

var music_player: AudioStreamPlayer
var rain_player: AudioStreamPlayer
var city_player: AudioStreamPlayer
var sfx_streams = {}
var current_track = ""
var rain_active = false
var city_active = false

func _ready():
	music_player = AudioStreamPlayer.new()
	rain_player = AudioStreamPlayer.new()
	city_player = AudioStreamPlayer.new()
	add_child(music_player)
	add_child(rain_player)
	add_child(city_player)

	for k in SFX_PATHS.keys():
		if ResourceLoader.exists(SFX_PATHS[k]):
			sfx_streams[k] = load(SFX_PATHS[k])

	if ResourceLoader.exists("res://audio/amb_rain_stereo.ogg"):
		var rs = load("res://audio/amb_rain_stereo.ogg")
		if rs is AudioStreamOGGVorbis:
			rs.loop = true
		rain_player.stream = rs

	if ResourceLoader.exists("res://audio/amb_city_traffic.ogg"):
		var cs = load("res://audio/amb_city_traffic.ogg")
		if cs is AudioStreamOGGVorbis:
			cs.loop = true
		city_player.stream = cs

	set_environment_track("indian_city")
	apply_settings()

func _vol_to_db(v):
	if v <= 0.005:
		return -80.0
	return linear2db(clamp(v, 0.0, 1.0))

func apply_settings():
	var s = SaveManager.data.get("settings", {})
	var m_on = bool(s.get("music_enabled", true))
	var m_vol = float(s.get("music_volume", 0.45))
	var s_on = bool(s.get("sfx_enabled", true))
	var s_vol = float(s.get("sfx_volume", 0.85))

	music_player.volume_db = _vol_to_db(m_vol if m_on else 0.0)
	if m_on and music_player.stream and not music_player.playing:
		music_player.play()
	elif not m_on:
		music_player.stop()

	rain_player.volume_db = _vol_to_db(s_vol * 0.45 if (s_on and rain_active) else 0.0)
	if s_on and rain_active and rain_player.stream and not rain_player.playing:
		rain_player.play()
	elif not (s_on and rain_active):
		rain_player.stop()

	var play_city = s_on and city_active and not rain_active
	city_player.volume_db = _vol_to_db(s_vol * 0.22 if play_city else 0.0)
	if play_city and city_player.stream and not city_player.playing:
		city_player.play()
	elif not play_city:
		city_player.stop()

func set_environment_track(env_id):
	var key = "city"
	if env_id == "highway":
		key = "highway"
	elif env_id == "rainy_city" or env_id == "coastal_night" or env_id == "festival_city":
		key = "night"
	if key == current_track and music_player.stream != null:
		return
	current_track = key
	var path = TRACKS[key]
	if ResourceLoader.exists(path):
		var st = load(path)
		if st is AudioStreamOGGVorbis:
			st.loop = true
		music_player.stream = st
		apply_settings()

func set_ambience(rain_on, city_on):
	rain_active = rain_on
	city_active = city_on
	apply_settings()

func play_sfx(name_key, pitch = 1.0):
	var s = SaveManager.data.get("settings", {})
	if not bool(s.get("sfx_enabled", true)):
		return
	if not sfx_streams.has(name_key):
		return
	var p = AudioStreamPlayer.new()
	p.stream = sfx_streams[name_key]
	p.pitch_scale = pitch
	p.volume_db = _vol_to_db(float(s.get("sfx_volume", 0.85)))
	add_child(p)
	p.connect("finished", p, "queue_free")
	p.play()

func play_horn_for(vtype):
	if vtype in ["bus", "school_bus", "truck", "fire_engine"]:
		play_sfx("horn_truck")
	elif vtype in ["ambulance", "police"]:
		play_sfx("siren")
	elif vtype in ["auto", "e_rickshaw", "bike", "scooter"]:
		play_sfx("horn_auto")
	else:
		play_sfx("horn_car")
