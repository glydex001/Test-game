class_name Hud
extends Control
## Heads-up display: speed and revs, mini-map, objective, race position, messages.

var car: Vehicle
var world: World
var map_roads: Array = []          # [{pts:PackedVector2Array, w:float, col:Color}]
var markers: Array = []            # [{pos:Vector2, kind:String}] fixed places
var dyn_markers: Array = []        # set every frame by the mode: [{pos:Vector2, kind:String}]
var objective_pos = null           # Vector2 or null
var route: PackedVector2Array = PackedVector2Array()
var banner_text := ""
var banner_sub := ""
var stars := 0
var race: Dictionary = {}          # {pos, total, lap, laps, time, best}
var meter: Dictionary = {}         # {label, value 0..1, col}
var place_text := ""
var _place_t := 0.0
var _toasts: Array = []
var _count := ""
var _count_t := 0.0
var _m := Vector4(12, 8, 12, 8)
var _speed_disp := 0.0
var _rpm_disp := 0.2
var hide_all := false
var caption := ""
var caption_ar := ""
var _caption_t := 0.0


func _ready() -> void:
	set_anchors_preset(Control.PRESET_FULL_RECT)
	mouse_filter = Control.MOUSE_FILTER_IGNORE
	_m = UI.safe_margins(self)
	get_viewport().size_changed.connect(func(): _m = UI.safe_margins(self))


func setup(w: World, v: Vehicle) -> void:
	world = w
	car = v
	map_roads.clear()
	for r in w.net.roads:
		var pts := PackedVector2Array()
		for i in range(0, r.n, 2):
			pts.append(Vector2(r.px[i], r.pz[i]))
		pts.append(Vector2(r.px[r.n - 1], r.pz[r.n - 1]))
		var ja: RoadNet.Junction = w.net.junctions[r.a]
		var jb: RoadNet.Junction = w.net.junctions[r.b]
		pts.insert(0, ja.pos)
		pts.append(jb.pos)
		var col := Color(1, 1, 1, 0.85)
		if r.type == "dirt":
			col = Color(0.78, 0.66, 0.48, 0.85)
		elif r.type == "track":
			col = Color(Game.GOLD, 0.95)
		map_roads.append({"pts": pts, "w": clampf(r.hw * 0.42, 1.6, 3.6), "col": col, "c": Vector2((r.px[0] + r.px[r.n - 1]) * 0.5, (r.pz[0] + r.pz[r.n - 1]) * 0.5), "rad": r.length * 0.6 + 40.0})
	markers.clear()
	for k in w.wd.places:
		var p: Dictionary = w.wd.places[k]
		markers.append({"pos": p.pos, "kind": p.kind, "name": p.name})


func toast(title: String, sub: String = "", col: Color = Game.GOLD, dur: float = 2.6) -> void:
	_toasts.append({"title": title, "sub": sub, "col": col, "t": 0.0, "dur": dur})
	if _toasts.size() > 3:
		_toasts.pop_front()


func countdown(s: String) -> void:
	_count = s
	_count_t = 0.0


func show_place(nm: String) -> void:
	place_text = nm
	_place_t = 4.0


func show_caption(text: String, arabic: String = "", dur: float = 5.0) -> void:
	caption = text
	caption_ar = arabic
	_caption_t = dur


func _process(delta: float) -> void:
	for t in _toasts:
		t.t += delta
	_toasts = _toasts.filter(func(t): return t.t < t.dur)
	_count_t += delta
	_place_t = maxf(_place_t - delta, 0.0)
	_caption_t = maxf(_caption_t - delta, 0.0)
	if car:
		_speed_disp = lerpf(_speed_disp, car.kmh, clampf(delta * 14.0, 0.0, 1.0))
		_rpm_disp = lerpf(_rpm_disp, car.rpm01, clampf(delta * 16.0, 0.0, 1.0))
	queue_redraw()


func _text(p: Vector2, s: String, sz: int, col: Color, align: int = 0, font: Font = null, outline: bool = true) -> float:
	# align: -1 left, 0 centre, 1 right. Returns the width.
	var f: Font = font if font else Game.font_bold
	var w := f.get_string_size(s, HORIZONTAL_ALIGNMENT_LEFT, -1, sz).x
	var x := p.x - (w * 0.5 if align == 0 else (w if align == 1 else 0.0))
	var base := Vector2(x, p.y + sz * 0.36)
	if outline:
		draw_string_outline(f, base, s, HORIZONTAL_ALIGNMENT_LEFT, -1, sz, maxi(sz / 7, 3), Color(0.02, 0.05, 0.09, 0.75))
	draw_string(f, base, s, HORIZONTAL_ALIGNMENT_LEFT, -1, sz, col)
	return w


func _pill(r: Rect2, col: Color, border: Color = Color(1, 1, 1, 0.12)) -> void:
	var sb := StyleBoxFlat.new()
	sb.bg_color = col
	sb.set_corner_radius_all(int(r.size.y * 0.5))
	sb.border_color = border
	sb.set_border_width_all(1)
	sb.anti_aliasing = true
	draw_style_box(sb, r)


func _draw() -> void:
	if hide_all or car == null:
		return
	var s := get_viewport_rect().size
	_draw_speedo(Vector2(s.x * 0.5, s.y - _m.w - 78.0))
	_draw_map(Vector2(_m.x + 98.0, _m.y + 98.0), 88.0)
	_draw_top(s)
	_draw_toasts(s)


func _draw_speedo(c: Vector2) -> void:
	var r := 66.0
	var a0 := PI * 0.78
	var a1 := PI * 2.22
	draw_circle(c, r + 14.0, Color(Game.NAVY_DARK, 0.5))
	draw_arc(c, r, a0, a1, 64, Color(1, 1, 1, 0.14), 9.0, true)
	var red0 := lerpf(a0, a1, 0.88)
	draw_arc(c, r, red0, a1, 12, Color(Game.RED, 0.75), 9.0, true)
	var rp := clampf(_rpm_disp, 0.0, 1.0)
	var col := Game.GOLD if rp < 0.88 else Game.RED
	if car.is_ev:
		col = Color(0.45, 0.85, 1.0)
	draw_arc(c, r, a0, lerpf(a0, a1, rp), 48, col, 9.0, true)
	# tick marks
	for k in 9:
		var a := lerpf(a0, a1, k / 8.0)
		var d := Vector2(cos(a), sin(a))
		draw_line(c + d * (r - 12.0), c + d * (r - 6.0), Color(1, 1, 1, 0.35), 2.0, true)
	_text(c + Vector2(0, -8), str(int(round(_speed_disp))), 46, Color.WHITE)
	_text(c + Vector2(0, 24), "km/h", 13, Color(1, 1, 1, 0.6))
	# gear
	var gtxt := "R" if car.reverse else (str(car.gear) if not car.is_ev else "D")
	var gr := Rect2(c + Vector2(-17, 36), Vector2(34, 27))
	_pill(gr, Color(Game.NAVY_DARK, 0.85), Color(Game.GOLD, 0.6))
	_text(gr.get_center(), gtxt, 20, Game.GOLD, 0, null, false)
	# boost bar
	var bw := 150.0
	var br := Rect2(c + Vector2(-bw * 0.5, 72), Vector2(bw, 7))
	_pill(br, Color(1, 1, 1, 0.12), Color(0, 0, 0, 0))
	if car.boost > 0.01:
		_pill(Rect2(br.position, Vector2(bw * car.boost, 8)), Color(0.62, 0.5, 1.0) if not car.boosting else Color(0.9, 0.8, 1.0), Color(0, 0, 0, 0))


func _draw_map(c: Vector2, r: float) -> void:
	draw_circle(c, r + 5.0, Color(Game.NAVY_DARK, 0.72))
	var pos := Vector2(car.global_position.x, car.global_position.z)
	var f := -car.global_transform.basis.z
	var yaw := atan2(f.x, -f.z)          # heading: 0 = north (-z)
	var sc := 0.36
	var ca := cos(-yaw)
	var sa := sin(-yaw)
	var reach := r / sc
	for rd in map_roads:
		if pos.distance_to(rd.c) > rd.rad + reach:
			continue
		var pts: PackedVector2Array = rd.pts
		var seg := PackedVector2Array()
		for p in pts:
			var d: Vector2 = p - pos
			var q := Vector2(d.x * ca - d.y * sa, d.x * sa + d.y * ca) * sc
			if q.length() > r:
				if seg.size() > 0:
					# end the visible run at the rim
					seg.append(q.normalized() * r)
					if seg.size() > 1:
						draw_polyline(_shift(seg, c), rd.col, rd.w)
					seg = PackedVector2Array()
				continue
			seg.append(q)
		if seg.size() > 1:
			draw_polyline(_shift(seg, c), rd.col, rd.w)
	# route line to the objective
	if route.size() > 1:
		var rs := PackedVector2Array()
		for p in route:
			var d2: Vector2 = p - pos
			var q2 := Vector2(d2.x * ca - d2.y * sa, d2.x * sa + d2.y * ca) * sc
			if q2.length() <= r:
				rs.append(q2)
			elif rs.size() > 0:
				break
		if rs.size() > 1:
			draw_polyline(_shift(rs, c), Game.GOLD, 4.0)
	for m in markers + dyn_markers:
		var d3: Vector2 = m.pos - pos
		var q3 := Vector2(d3.x * ca - d3.y * sa, d3.x * sa + d3.y * ca) * sc
		var off := q3.length() > r - 6.0
		if off and m.kind != "goal":
			continue
		if off:
			q3 = q3.normalized() * (r - 4.0)
		_marker(c + q3, m.kind)
	draw_arc(c, r + 4.0, 0, TAU, 64, Color(Game.GOLD, 0.8), 2.5, true)
	# the player
	draw_colored_polygon(PackedVector2Array([c + Vector2(0, -11), c + Vector2(-8, 8), c + Vector2(0, 4), c + Vector2(8, 8)]), Color.WHITE)
	draw_polyline(PackedVector2Array([c + Vector2(0, -11), c + Vector2(-8, 8), c + Vector2(0, 4), c + Vector2(8, 8), c + Vector2(0, -11)]), Game.NAVY_DARK, 1.5, true)
	# north tick
	var n := Vector2(0 * ca - (-1) * sa, 0 * sa + (-1) * ca)
	_text(c + n * (r - 12.0), "N", 13, Color(1, 1, 1, 0.75), 0, null, false)


func _shift(a: PackedVector2Array, c: Vector2) -> PackedVector2Array:
	var o := PackedVector2Array()
	o.resize(a.size())
	for i in a.size():
		o[i] = a[i] + c
	return o


func _marker(p: Vector2, kind: String) -> void:
	match kind:
		"masjid":
			draw_circle(p, 7.0, Color(0.1, 0.55, 0.36))
			draw_arc(p, 7.0, 0, TAU, 20, Color.WHITE, 1.5, true)
			draw_arc(p + Vector2(-0.5, 0), 3.4, PI * 0.35, PI * 1.65, 10, Color.WHITE, 1.8, true)
		"glydex":
			draw_circle(p, 6.5, Game.GOLD)
			draw_arc(p, 6.5, 0, TAU, 20, Game.NAVY_DARK, 1.5, true)
		"goal":
			draw_colored_polygon(PackedVector2Array([p + Vector2(0, -11), p + Vector2(9, 0), p + Vector2(0, 11), p + Vector2(-9, 0)]), Game.GOLD)
			draw_polyline(PackedVector2Array([p + Vector2(0, -11), p + Vector2(9, 0), p + Vector2(0, 11), p + Vector2(-9, 0), p + Vector2(0, -11)]), Color.WHITE, 2.0, true)
		"rival":
			draw_circle(p, 5.0, Game.RED)
			draw_arc(p, 5.0, 0, TAU, 16, Color.WHITE, 1.2, true)
		"star":
			draw_circle(p, 3.0, Color(1.0, 0.86, 0.3))
		"race":
			draw_circle(p, 6.5, Color.WHITE)
			draw_rect(Rect2(p - Vector2(3.5, 3.5), Vector2(3.5, 3.5)), Game.NAVY_DARK)
			draw_rect(Rect2(p, Vector2(3.5, 3.5)), Game.NAVY_DARK)
		_:
			draw_circle(p, 4.5, Color(0.6, 0.85, 1.0))


func _fmt_time(t: float) -> String:
	var m := int(t) / 60
	var sec := fmod(t, 60.0)
	return "%d:%05.2f" % [m, sec]


func _draw_top(s: Vector2) -> void:
	var cx := s.x * 0.5
	var y := _m.y + 30.0
	# stars
	var sx := _m.x + 212.0
	_pill(Rect2(sx, _m.y + 8, 104, 40), Color(Game.NAVY_DARK, 0.7))
	_star(Vector2(sx + 24, _m.y + 28), 12.0, Color(1.0, 0.84, 0.3))
	_text(Vector2(sx + 44, _m.y + 28), str(stars), 22, Color.WHITE, -1, null, false)
	if banner_text != "":
		var f := Game.font_bold
		var w := f.get_string_size(banner_text, HORIZONTAL_ALIGNMENT_LEFT, -1, 22).x
		var w2 := 0.0
		if banner_sub != "":
			w2 = f.get_string_size(banner_sub, HORIZONTAL_ALIGNMENT_LEFT, -1, 22).x + 22.0
		var tw := w + w2 + 56.0
		var pr := Rect2(cx - tw * 0.5, y - 22, tw, 46)
		_pill(pr, Color(Game.NAVY_DARK, 0.78), Color(Game.GOLD, 0.55))
		_text(Vector2(pr.position.x + 28, y + 1), banner_text, 22, Color.WHITE, -1, null, false)
		if banner_sub != "":
			_text(Vector2(pr.end.x - 26, y + 1), banner_sub, 22, Game.GOLD, 1, null, false)
		y += 54.0
	if not race.is_empty():
		var rr := Rect2(cx - 190, y - 20, 380, 42)
		_pill(rr, Color(Game.NAVY_DARK, 0.7))
		var parts := []
		if race.has("pos"):
			parts.append("%d / %d" % [race.pos, race.total])
		if race.has("lap"):
			parts.append("LAP %d/%d" % [race.lap, race.laps])
		if race.has("time"):
			parts.append(_fmt_time(race.time))
		var n := parts.size()
		for i in n:
			_text(Vector2(rr.position.x + rr.size.x * (i + 0.5) / n, y + 1), parts[i], 21, Game.GOLD if i == 0 and race.has("pos") else Color.WHITE, 0, null, false)
		y += 50.0
	if not meter.is_empty():
		var mr := Rect2(cx - 150, y - 12, 300, 26)
		_pill(mr, Color(Game.NAVY_DARK, 0.7))
		var v: float = clampf(meter.value, 0.0, 1.0)
		if v > 0.03:
			_pill(Rect2(mr.position + Vector2(3, 3), Vector2((mr.size.x - 6) * v, 20)), meter.get("col", Game.GREEN), Color(0, 0, 0, 0))
		_text(mr.get_center() + Vector2(0, 1), meter.label, 14, Color.WHITE, 0, null, true)
		y += 34.0
	if _place_t > 0.0 and place_text != "":
		var a := clampf(_place_t, 0.0, 1.0)
		_text(Vector2(cx, s.y * 0.17 + 40.0), place_text, 30, Color(1, 1, 1, a))
	if _caption_t > 0.0:
		var a2 := clampf(_caption_t, 0.0, 1.0)
		var cy := s.y * 0.17 + 118.0
		var f2 := Game.font_bold
		var cw := maxf(f2.get_string_size(caption, HORIZONTAL_ALIGNMENT_LEFT, -1, 22).x, 240.0) + 60.0
		var has_ar := caption_ar != "" and Game.font_arabic != null
		var ch := 86.0 if has_ar else 48.0
		_pill(Rect2(cx - cw * 0.5, cy - ch * 0.5, cw, ch), Color(Game.NAVY_DARK, 0.8 * a2), Color(Game.GOLD, 0.6 * a2))
		if has_ar:
			_text(Vector2(cx, cy - 16), caption_ar, 30, Color(Game.GOLD, a2), 0, Game.font_arabic, false)
			_text(Vector2(cx, cy + 22), caption, 19, Color(1, 1, 1, a2), 0, null, false)
		else:
			_text(Vector2(cx, cy + 1), caption, 22, Color(1, 1, 1, a2), 0, null, false)


func _star(c: Vector2, r: float, col: Color) -> void:
	var pts := PackedVector2Array()
	for k in 10:
		var a := -PI * 0.5 + k * PI / 5.0
		var rr := r if k % 2 == 0 else r * 0.45
		pts.append(c + Vector2(cos(a), sin(a)) * rr)
	draw_colored_polygon(pts, col)


func _draw_toasts(s: Vector2) -> void:
	var cx := s.x * 0.5
	var y := s.y * 0.3
	for t in _toasts:
		var k: float = t.t / t.dur
		var a := clampf(minf(t.t * 5.0, (t.dur - t.t) * 2.5), 0.0, 1.0)
		var pop := 1.0 + 0.25 * maxf(0.0, 1.0 - t.t * 5.0)
		var col: Color = t.col
		_text(Vector2(cx, y - k * 14.0), t.title, int(44 * pop), Color(col.r, col.g, col.b, a))
		if t.sub != "":
			_text(Vector2(cx, y + 40.0 - k * 14.0), t.sub, 22, Color(1, 1, 1, a))
		y += 96.0
	if _count != "" and _count_t < 1.0:
		var a2 := clampf(1.0 - _count_t, 0.0, 1.0)
		var sz := int(lerpf(150.0, 110.0, clampf(_count_t * 3.0, 0.0, 1.0)))
		_text(Vector2(cx, s.y * 0.4), _count, sz, Color(1, 1, 1, a2) if _count != "GO!" else Color(Game.GREEN, a2))
