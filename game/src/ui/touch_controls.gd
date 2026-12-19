class_name TouchControls
extends Control
## On-screen driving controls, drawn by hand: steering wheel (or arrows), GO and STOP pedals,
## boost on the left so the right thumb can stay on GO, plus pause / camera / back-on-road.

signal pause_pressed
signal camera_pressed
signal rescue_pressed
signal horn_pressed

var steer := 0.0
var throttle := 0.0
var brake := 0.0
var boost := false
var handbrake := false
var reverse := false
var mode := "wheel"           # wheel | arrows | tilt
var boost_level := 1.0
var show_handbrake := false
var enabled := true

var _touch: Dictionary = {}    # finger index -> widget name
var _wheel_ang := 0.0
var _wheel_last := 0.0
var _arrow := 0.0
var _rects: Dictionary = {}
var _m := Vector4(12, 8, 12, 8)
var _press: Dictionary = {}
var _t := 0.0


func _ready() -> void:
	set_anchors_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	_layout()
	get_viewport().size_changed.connect(_layout)


func _layout() -> void:
	_m = UI.safe_margins(self)
	var s := get_viewport_rect().size
	var L := _m.x
	var R := s.x - _m.z
	var B := s.y - _m.w
	_rects = {
		"wheel": Rect2(L + 18, B - 248, 236, 236),
		"left": Rect2(L + 14, B - 168, 132, 150),
		"right": Rect2(L + 160, B - 168, 132, 150),
		"boost": Rect2(L + (276 if mode == "wheel" else 316), B - 128, 104, 104),
		"go": Rect2(R - 150, B - 250, 136, 236),
		"stop": Rect2(R - 290, B - 178, 126, 164),
		"gear": Rect2(R - 284, B - 262, 76, 70),
		"hand": Rect2(R - 196, B - 262, 76 if show_handbrake else 0, 70),
		"pause": Rect2(R - 66, _m.y + 6, 60, 60),
		"cam": Rect2(R - 136, _m.y + 6, 60, 60),
		"rescue": Rect2(R - 206, _m.y + 6, 60, 60),
		"horn": Rect2(L + (276 if mode == "wheel" else 316), B - 236, 92, 92),
	}
	queue_redraw()


func set_mode(m: String) -> void:
	mode = m
	_layout()


func _hit(p: Vector2) -> String:
	var order := ["pause", "cam", "rescue", "gear", "hand", "horn", "boost", "go", "stop"]
	if mode == "wheel":
		order.append("wheel")
	elif mode == "arrows":
		order.append_array(["left", "right"])
	for k in order:
		var r: Rect2 = _rects[k]
		if r.size.x > 0 and r.grow(10).has_point(p):
			return k
	return ""


func _input(ev: InputEvent) -> void:
	if not enabled:
		return
	if ev is InputEventScreenTouch:
		var t := ev as InputEventScreenTouch
		if t.pressed:
			var w := _hit(t.position)
			if w != "":
				_touch[t.index] = w
				_down(w, t.position)
				get_viewport().set_input_as_handled()
		elif _touch.has(t.index):
			_up(_touch[t.index])
			_touch.erase(t.index)
			get_viewport().set_input_as_handled()
	elif ev is InputEventScreenDrag:
		var d := ev as InputEventScreenDrag
		if _touch.get(d.index, "") == "wheel":
			_wheel_drag(d.position)
			get_viewport().set_input_as_handled()
		elif _touch.get(d.index, "") in ["left", "right"]:
			# slide between the two arrows without lifting
			var w2 := _hit(d.position)
			if w2 in ["left", "right"] and w2 != _touch[d.index]:
				_up(_touch[d.index])
				_touch[d.index] = w2
				_down(w2, d.position)


func _down(w: String, p: Vector2) -> void:
	_press[w] = true
	match w:
		"wheel":
			var c: Vector2 = (_rects["wheel"] as Rect2).get_center()
			_wheel_last = (p - c).angle()
		"left": _arrow = -1.0
		"right": _arrow = 1.0
		"go": throttle = 1.0
		"stop": brake = 1.0
		"boost": boost = true
		"hand": handbrake = true
		"gear":
			reverse = not reverse
			Game.buzz(20)
		"horn": horn_pressed.emit()
		"pause": pause_pressed.emit()
		"cam": camera_pressed.emit()
		"rescue": rescue_pressed.emit()
	queue_redraw()


func _up(w: String) -> void:
	_press.erase(w)
	match w:
		"left", "right": _arrow = 0.0
		"go": throttle = 0.0
		"stop": brake = 0.0
		"boost": boost = false
		"hand": handbrake = false
	queue_redraw()


func _wheel_drag(p: Vector2) -> void:
	var c: Vector2 = (_rects["wheel"] as Rect2).get_center()
	if p.distance_to(c) < 22.0:
		return
	var a := (p - c).angle()
	_wheel_ang = clampf(_wheel_ang + wrapf(a - _wheel_last, -PI, PI), -1.9, 1.9)
	_wheel_last = a


func release_all() -> void:
	for k in _touch.values():
		_up(k)
	_touch.clear()
	throttle = 0.0
	brake = 0.0
	boost = false
	handbrake = false


func _process(delta: float) -> void:
	_t += delta
	var kb := Input.get_axis("ui_left", "ui_right")
	var pad := Input.get_joy_axis(0, JOY_AXIS_LEFT_X)
	if absf(pad) < 0.12:
		pad = 0.0
	if mode == "wheel":
		if not _press.has("wheel"):
			_wheel_ang = move_toward(_wheel_ang, 0.0, delta * 7.0)
		steer = clampf(_wheel_ang / 1.45, -1.0, 1.0)
	elif mode == "arrows":
		steer = move_toward(steer, _arrow, delta * (3.2 if _arrow != 0.0 else 5.0))
	else:
		var acc := Input.get_accelerometer()
		var o := DisplayServer.screen_get_orientation()
		var tilt := acc.y if acc.length() > 1.0 else 0.0
		if o == DisplayServer.SCREEN_REVERSE_LANDSCAPE:
			tilt = -tilt
		steer = lerpf(steer, clampf(-tilt / 4.2, -1.0, 1.0), clampf(delta * 10.0, 0.0, 1.0))
	if kb != 0.0 or pad != 0.0:
		steer = clampf(kb + pad, -1.0, 1.0)
	# keyboard / gamepad for testing and for Bluetooth controllers
	var kt := 1.0 if (Input.is_key_pressed(KEY_UP) or Input.is_key_pressed(KEY_W)) else Input.get_joy_axis(0, JOY_AXIS_TRIGGER_RIGHT)
	var kbr := 1.0 if (Input.is_key_pressed(KEY_DOWN) or Input.is_key_pressed(KEY_S)) else Input.get_joy_axis(0, JOY_AXIS_TRIGGER_LEFT)
	if not _press.has("go"):
		throttle = kt if kt > 0.05 else 0.0
	if not _press.has("stop"):
		brake = kbr if kbr > 0.05 else 0.0
	if not _press.has("boost"):
		boost = Input.is_key_pressed(KEY_SHIFT) or Input.is_joy_button_pressed(0, JOY_BUTTON_A)
	if not _press.has("hand"):
		handbrake = Input.is_key_pressed(KEY_SPACE) or Input.is_joy_button_pressed(0, JOY_BUTTON_X)
	queue_redraw()


func _unhandled_key_input(ev: InputEvent) -> void:
	if ev is InputEventKey and ev.pressed and not ev.echo:
		match (ev as InputEventKey).keycode:
			KEY_R: reverse = not reverse
			KEY_C: camera_pressed.emit()
			KEY_H: horn_pressed.emit()
			KEY_ESCAPE, KEY_P: pause_pressed.emit()
			KEY_BACKSPACE: rescue_pressed.emit()


# ---------------------------------------------------------------- drawing

func _disc(c: Vector2, r: float, col: Color) -> void:
	draw_circle(c, r, col)


func _ring(c: Vector2, r: float, col: Color, w: float = 2.0) -> void:
	draw_arc(c, r, 0.0, TAU, 48, col, w, true)


func _rrect(r: Rect2, col: Color, rad: float, border: Color = Color(0, 0, 0, 0), bw: float = 0.0) -> void:
	var sb := StyleBoxFlat.new()
	sb.bg_color = col
	sb.set_corner_radius_all(int(rad))
	sb.border_color = border
	sb.set_border_width_all(int(bw))
	sb.anti_aliasing = true
	draw_style_box(sb, r)


func _text(p: Vector2, s: String, size: int, col: Color, center: bool = true) -> void:
	var f := Game.font_bold
	var w := f.get_string_size(s, HORIZONTAL_ALIGNMENT_LEFT, -1, size).x
	draw_string(f, p - Vector2(w * 0.5 if center else 0.0, -size * 0.36), s, HORIZONTAL_ALIGNMENT_LEFT, -1, size, col)


func _draw() -> void:
	if not enabled:
		return
	var navy := Color(Game.NAVY_DARK, 0.62)
	var rim := Color(1, 1, 1, 0.22)
	var gold := Game.GOLD
	# ---- steering
	if mode == "wheel":
		var wr: Rect2 = _rects["wheel"]
		var c := wr.get_center()
		var r := wr.size.x * 0.5
		_disc(c, r, Color(Game.NAVY_DARK, 0.35))
		draw_arc(c, r - 12.0, 0, TAU, 64, Color(0.07, 0.09, 0.12, 0.92), 22.0, true)
		draw_arc(c, r - 1.5, 0, TAU, 64, Color(1, 1, 1, 0.18), 2.0, true)
		draw_arc(c, r - 23.0, 0, TAU, 64, Color(Game.GOLD, 0.5), 1.5, true)
		var a := _wheel_ang
		for sp: float in [-PI * 0.5 + 1.92, -PI * 0.5 - 1.92, PI * 0.5]:
			var d := Vector2(cos(sp + a), sin(sp + a))
			draw_line(c + d * 28.0, c + d * (r - 22.0), Color(0.16, 0.19, 0.24, 0.95), 15.0, true)
		_disc(c, 34.0, Color(0.1, 0.13, 0.18, 0.98))
		_ring(c, 34.0, Color(Game.GOLD, 0.7), 2.0)
		_disc(c, 13.0, gold)
		# top marker
		var top := Vector2(cos(-PI * 0.5 + a), sin(-PI * 0.5 + a))
		draw_line(c + top * (r - 22.0), c + top * (r - 2.0), gold, 7.0, true)
	elif mode == "arrows":
		for k in ["left", "right"]:
			var rr: Rect2 = _rects[k]
			var on: bool = _press.has(k)
			_rrect(rr, Color(Game.GOLD, 0.3) if on else navy, 26, gold if on else rim, 2)
			var cc := rr.get_center()
			var sgn := -1.0 if k == "left" else 1.0
			draw_colored_polygon(PackedVector2Array([cc + Vector2(sgn * 30, 0), cc + Vector2(-sgn * 18, -34), cc + Vector2(-sgn * 18, 34)]), Color(1, 1, 1, 0.95))
	else:
		_text(Vector2(_m.x + 120, size.y - 60), "TILT TO STEER", 18, Color(1, 1, 1, 0.5))
	# ---- boost
	var br: Rect2 = _rects["boost"]
	var bc := br.get_center()
	var bon := boost and boost_level > 0.02
	_disc(bc, 50.0, Color(0.16, 0.1, 0.3, 0.85) if not bon else Color(0.4, 0.25, 0.9, 0.95))
	draw_arc(bc, 46.0, -PI * 0.5, -PI * 0.5 + TAU * boost_level, 48, Color(0.62, 0.5, 1.0) if boost_level > 0.2 else Color(0.5, 0.5, 0.6), 6.0, true)
	draw_colored_polygon(PackedVector2Array([bc + Vector2(6, -28), bc + Vector2(-16, 4), bc + Vector2(-2, 4), bc + Vector2(-8, 28), bc + Vector2(16, -6), bc + Vector2(2, -6)]), Color(1, 0.92, 0.5))
	# ---- horn
	var hnr: Rect2 = _rects["horn"]
	var hc := hnr.get_center()
	var hon: bool = _press.has("horn")
	_disc(hc, 44.0, Color(Game.GOLD, 0.45) if hon else navy)
	_ring(hc, 44.0, gold if hon else rim, 2.0)
	draw_colored_polygon(PackedVector2Array([hc + Vector2(-22, -8), hc + Vector2(-10, -8), hc + Vector2(6, -20), hc + Vector2(6, 20), hc + Vector2(-10, 8), hc + Vector2(-22, 8)]), Color(1, 1, 1, 0.95))
	draw_arc(hc + Vector2(6, 0), 12.0, -0.8, 0.8, 12, Color(1, 1, 1, 0.9), 3.0, true)
	draw_arc(hc + Vector2(6, 0), 21.0, -0.8, 0.8, 14, Color(1, 1, 1, 0.7), 3.0, true)
	# ---- pedals
	var gr: Rect2 = _rects["go"]
	var gon: bool = _press.has("go") or throttle > 0.1
	_rrect(gr, Color(0.08, 0.36, 0.2, 0.9) if not gon else Color(0.15, 0.62, 0.34, 0.98), 24, Color(0.4, 0.95, 0.6, 0.9), 3)
	for k in 6:
		var yy := gr.position.y + 24 + k * 26.0
		draw_line(Vector2(gr.position.x + 22, yy), Vector2(gr.end.x - 22, yy), Color(1, 1, 1, 0.16), 5.0, true)
	_text(Vector2(gr.get_center().x, gr.end.y - 34), "GO" if not reverse else "BACK", 30, Color.WHITE)
	var sr: Rect2 = _rects["stop"]
	var son: bool = _press.has("stop") or brake > 0.1
	_rrect(sr, Color(0.42, 0.1, 0.09, 0.9) if not son else Color(0.78, 0.18, 0.15, 0.98), 22, Color(1.0, 0.5, 0.45, 0.9), 3)
	for k in 4:
		var yy2 := sr.position.y + 22 + k * 24.0
		draw_line(Vector2(sr.position.x + 20, yy2), Vector2(sr.end.x - 20, yy2), Color(1, 1, 1, 0.16), 5.0, true)
	_text(Vector2(sr.get_center().x, sr.end.y - 30), "STOP", 26, Color.WHITE)
	# ---- gear
	var ger: Rect2 = _rects["gear"]
	_rrect(ger, Color(0.55, 0.12, 0.1, 0.92) if reverse else navy, 16, Color(1, 0.6, 0.5) if reverse else rim, 2)
	_text(ger.get_center(), "R" if reverse else "D", 30, Color.WHITE)
	if show_handbrake:
		var hr: Rect2 = _rects["hand"]
		_rrect(hr, Color(Game.GOLD, 0.35) if handbrake else navy, 16, gold if handbrake else rim, 2)
		_text(hr.get_center(), "DRIFT", 17, Color.WHITE)
	# ---- top buttons
	for k in ["pause", "cam", "rescue"]:
		var tr: Rect2 = _rects[k]
		_rrect(tr, navy, 16, rim, 1.5)
		var tc := tr.get_center()
		match k:
			"pause":
				draw_rect(Rect2(tc + Vector2(-11, -13), Vector2(8, 26)), Color.WHITE)
				draw_rect(Rect2(tc + Vector2(3, -13), Vector2(8, 26)), Color.WHITE)
			"cam":
				_rrect(Rect2(tc + Vector2(-17, -10), Vector2(26, 20)), Color.WHITE, 4)
				draw_colored_polygon(PackedVector2Array([tc + Vector2(9, -2), tc + Vector2(19, -10), tc + Vector2(19, 10), tc + Vector2(9, 2)]), Color.WHITE)
			"rescue":
				# a road with an arrow back onto it
				draw_line(tc + Vector2(-14, 14), tc + Vector2(-6, -14), Color.WHITE, 3.0, true)
				draw_line(tc + Vector2(14, 14), tc + Vector2(6, -14), Color.WHITE, 3.0, true)
				draw_colored_polygon(PackedVector2Array([tc + Vector2(0, -8), tc + Vector2(-7, 3), tc + Vector2(7, 3)]), gold)
				draw_rect(Rect2(tc + Vector2(-2.5, 3), Vector2(5, 9)), gold)
