extends Control
# Crisp custom-drawn 8-slice Jewel-Toned Lucky Spin Wheel with metallic gold rim & live easing.

const RewardsRef = preload("res://scripts/Rewards.gd")

signal spin_finished(slice_idx)

var angle_rad = 0.0
var spinning = false
var spin_t = 0.0
var spin_dur = 3.2
var start_angle = 0.0
var target_angle = 0.0
var target_idx = 0
var font_label: DynamicFont

func _ready():
	rect_min_size = Vector2(304, 304)
	mouse_filter = Control.MOUSE_FILTER_IGNORE

func set_label_font(f):
	font_label = f
	update()

func start_spin(result_idx):
	if spinning:
		return
	target_idx = int(result_idx) % RewardsRef.SPIN_SLICES.size()
	var n = RewardsRef.SPIN_SLICES.size()
	var slice_a = (PI * 2.0) / float(n)
	# Pointer sits at TOP (-PI/2); align center of target_idx slice with top pointer
	var desired = -PI * 0.5 - (float(target_idx) + 0.5) * slice_a
	start_angle = fposmod(angle_rad, PI * 2.0)
	var extra_turns = 5.0 * PI * 2.0
	var delta_a = fposmod(desired - start_angle, PI * 2.0)
	target_angle = start_angle + extra_turns + delta_a
	spin_t = 0.0
	spinning = true
	set_process(true)

func _process(delta):
	if not spinning:
		return
	spin_t += delta
	var p = clamp(spin_t / spin_dur, 0.0, 1.0)
	# Smooth cubic ease-out
	var eased = 1.0 - pow(1.0 - p, 3.2)
	angle_rad = lerp(start_angle, target_angle, eased)
	update()
	if p >= 1.0:
		spinning = false
		emit_signal("spin_finished", target_idx)

func _draw():
	var sz = rect_size
	var center = sz * 0.5
	var r = min(sz.x, sz.y) * 0.44
	var slices = RewardsRef.SPIN_SLICES
	var n = slices.size()
	var step = (PI * 2.0) / float(n)

	# Outer soft dark shadow ring
	draw_circle(center + Vector2(0, 6), r + 16, Color(0, 0, 0, 0.45))
	# Outer metallic gold bezel
	draw_circle(center, r + 12, Color("#d9a547"))
	draw_circle(center, r + 6, Color("#0b1222"))

	# Draw 8 jewel-toned slices
	for i in range(n):
		var a0 = angle_rad + float(i) * step
		var a1 = a0 + step
		var pts = PoolVector2Array([center])
		var segs = 12
		for s in range(segs + 1):
			var a = lerp(a0, a1, float(s) / float(segs))
			pts.append(center + Vector2(cos(a), sin(a)) * r)
		draw_colored_polygon(pts, slices[i]["color"])
		draw_line(center, center + Vector2(cos(a0), sin(a0)) * r, Color("#0b1222"), 3.0, true)

		# Slice text rotated neatly along wedge bisector
		if font_label:
			var mid = (a0 + a1) * 0.5
			var tx = center + Vector2(cos(mid), sin(mid)) * (r * 0.62)
			var txt = str(slices[i]["label"])
			var ts = font_label.get_string_size(txt)
			draw_string(font_label, tx - Vector2(ts.x * 0.5, -ts.y * 0.30), txt, Color.white)

	# Gold studs around rim
	for i in range(16):
		var ga = angle_rad + float(i) * (PI * 2.0 / 16.0)
		var gp = center + Vector2(cos(ga), sin(ga)) * (r + 9)
		draw_circle(gp, 3.8, Color("#fde68a"))

	# Center metallic hub cap
	draw_circle(center, 28, Color("#0b1222"))
	draw_circle(center, 22, Color("#f5b942"))
	draw_circle(center, 15, Color("#0f172a"))
	draw_circle(center, 7, Color("#fde68a"))

	# Top golden pointer pin (fixed!)
	var tip = center + Vector2(0, -r + 6)
	var p_pts = PoolVector2Array([
		tip,
		center + Vector2(-15, -r - 22),
		center + Vector2(15, -r - 22)
	])
	draw_colored_polygon(p_pts, Color("#fde047"))
	draw_line(p_pts[0], p_pts[1], Color("#0b1222"), 2.5, true)
	draw_line(p_pts[1], p_pts[2], Color("#0b1222"), 2.5, true)
	draw_line(p_pts[2], p_pts[0], Color("#0b1222"), 2.5, true)
