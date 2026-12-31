extends Node
# Hardened Multi-track stereo OGG AudioManager for Godot 3.6 LTS.
# Fixes:
# - Forces loop=false on ALL one-shot SFX streams (Godot 3.6 defaults OGG imports to loop=true!)
# - Uses dedicated Music & SFX audio buses for instant, guaranteed mute/unmute
# - Tracks and immediately stops all active SFX players when SFX is toggled OFF
# - Caps simultaneous SFX players to prevent Android WebView/OpenSL distortion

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

const BUS_MUSIC = "Music"
const BUS_SFX = "SFX"
const MAX_ACTIVE_SFX = 6

var music_player: AudioStreamPlayer
var rain_player: AudioStreamPlayer
var city_player: AudioStreamPlayer
var sfx_streams = {}
var active_sfx = []
var current_track = ""
var rain_active = false
var city_active = false

func _ensure_bus(bus_name):
	var idx = AudioServer.get_bus_index(bus_name)
	if idx == -1:
		idx = AudioServer.bus_count
		AudioServer.add_bus(idx)
		AudioServer.set_bus_name(idx, bus_name)
		AudioServer.set_bus_send(idx, "Master")
	return idx

func _ready():
	_ensure_bus(BUS_MUSIC)
	_ensure_bus(BUS_SFX)

	music_player = AudioStreamPlayer.new()
	music_player.bus = BUS_MUSIC
	rain_player = AudioStreamPlayer.new()
	rain_player.bus = BUS_SFX
	city_player = AudioStreamPlayer.new()
	city_player.bus = BUS_SFX
	add_child(music_player)
	add_child(rain_player)
	add_child(city_player)

	for k in SFX_PATHS.keys():
		if ResourceLoader.exists(SFX_PATHS[k]):
			var st = load(SFX_PATHS[k])
			if st is AudioStreamOGGVorbis:
				st = st.duplicate()
				st.loop = false
			sfx_streams[k] = st

	if ResourceLoader.exists("res://audio/amb_rain_stereo.ogg"):
		var rs = load("res://audio/amb_rain_stereo.ogg")
		if rs is AudioStreamOGGVorbis:
			rs = rs.duplicate()
			rs.loop = true
		rain_player.stream = rs

	if ResourceLoader.exists("res://audio/amb_city_traffic.ogg"):
		var cs = load("res://audio/amb_city_traffic.ogg")
		if cs is AudioStreamOGGVorbis:
			cs = cs.duplicate()
			cs.loop = true
		city_player.stream = cs

	set_environment_track("indian_city")
	apply_settings()

func _vol_to_db(v):
	if v <= 0.005:
		return -80.0
	return linear2db(clamp(v, 0.0, 1.0))

func stop_all_sfx():
	for p in active_sfx:
		if is_instance_valid(p):
			p.stop()
			p.queue_free()
	active_sfx.clear()

func apply_settings():
	var s = SaveManager.data.get("settings", {})
	var m_on = bool(s.get("music_enabled", true))
	var m_vol = float(s.get("music_volume", 0.45))
	var s_on = bool(s.get("sfx_enabled", true))
	var s_vol = float(s.get("sfx_volume", 0.85))

	var m_idx = AudioServer.get_bus_index(BUS_MUSIC)
	if m_idx != -1:
		AudioServer.set_bus_mute(m_idx, not m_on)
		AudioServer.set_bus_volume_db(m_idx, _vol_to_db(m_vol if m_on else 0.0))

	var s_idx = AudioServer.get_bus_index(BUS_SFX)
	if s_idx != -1:
		AudioServer.set_bus_mute(s_idx, not s_on)
		AudioServer.set_bus_volume_db(s_idx, _vol_to_db(s_vol if s_on else 0.0))

	music_player.volume_db = 0.0
	if m_on and music_player.stream:
		if not music_player.playing:
			music_player.play()
	else:
		music_player.stop()

	if not s_on:
		rain_player.stop()
		city_player.stop()
		stop_all_sfx()
		return

	rain_player.volume_db = _vol_to_db(0.42 if rain_active else 0.0)
	if rain_active and rain_player.stream:
		if not rain_player.playing:
			rain_player.play()
	else:
		rain_player.stop()

	var play_city = city_active and not rain_active
	city_player.volume_db = _vol_to_db(0.20 if play_city else 0.0)
	if play_city and city_player.stream:
		if not city_player.playing:
			city_player.play()
	else:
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
			st = st.duplicate()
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
	# Prune finished players & cap polyphony
	var alive = []
	for old_p in active_sfx:
		if is_instance_valid(old_p) and old_p.playing:
			alive.append(old_p)
		elif is_instance_valid(old_p):
			old_p.queue_free()
	active_sfx = alive
	while active_sfx.size() >= MAX_ACTIVE_SFX:
		var oldest = active_sfx.pop_front()
		if is_instance_valid(oldest):
			oldest.stop()
			oldest.queue_free()

	var p = AudioStreamPlayer.new()
	p.bus = BUS_SFX
	p.stream = sfx_streams[name_key]
	p.pitch_scale = pitch
	p.volume_db = 0.0
	add_child(p)
	active_sfx.append(p)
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
