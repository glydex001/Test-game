class_name Geo
extends RefCounted
## Shape helpers that write into a MeshBatch: round things, roofs, arches, signs.

var b: MeshBatch


func _init(batch: MeshBatch) -> void:
	b = batch


## Surface of revolution around the vertical axis. profile = [Vector2(radius, height), ...] bottom to top.
func lathe(mat: String, base: Vector3, profile: Array, sides: int, col: Color = Color.WHITE, uv2: Vector2 = Vector2.ZERO, phase: float = 0.0) -> void:
	var g := b.grp(mat, base.x, base.z)
	var m := profile.size()
	var start := g.v.size()
	var vacc := 0.0
	for j in m:
		var p: Vector2 = profile[j]
		var t: Vector2
		if j == 0:
			t = profile[1] - profile[0]
		elif j == m - 1:
			t = profile[m - 1] - profile[m - 2]
		else:
			t = profile[j + 1] - profile[j - 1]
		var n2 := Vector2(t.y, -t.x).normalized()
		if j > 0:
			vacc += (profile[j] - profile[j - 1]).length()
		for i in sides + 1:
			var a := phase + TAU * i / sides
			var ca := cos(a)
			var sa := sin(a)
			b.vert(g, base + Vector3(ca * p.x, p.y, sa * p.x), Vector3(ca * n2.x, n2.y, sa * n2.x).normalized(), Vector2(float(i) / sides * maxf(p.x, 0.5) * TAU, vacc), col, uv2)
	for j in m - 1:
		for i in sides:
			var a0 := start + j * (sides + 1) + i
			var b0 := a0 + 1
			var c0 := b0 + sides + 1
			var d0 := a0 + sides + 1
			g.idx.append(b0); g.idx.append(c0); g.idx.append(d0)
			g.idx.append(b0); g.idx.append(d0); g.idx.append(a0)


func cyl(mat: String, base: Vector3, r0: float, r1: float, h: float, sides: int, col: Color = Color.WHITE, cap: bool = true) -> void:
	var prof := [Vector2(r0, 0.0), Vector2(r1, h)]
	if cap:
		prof.append(Vector2(0.001, h))
	lathe(mat, base, prof, sides, col)


## A pointed dome (slightly onion shaped when bulge > 0). Radius r at its base, height about r * tall.
func dome(mat: String, base: Vector3, r: float, tall: float = 1.05, bulge: float = 0.08, sides: int = 20, col: Color = Color.WHITE) -> void:
	var prof := []
	var steps := 10
	for k in steps + 1:
		var t := float(k) / steps
		var ang := t * PI * 0.5
		var rr := cos(ang) * r * (1.0 + bulge * sin(t * PI) * 1.6)
		var yy := sin(ang) * r * tall + pow(t, 6.0) * r * 0.18
		prof.append(Vector2(maxf(rr, 0.001), yy))
	lathe(mat, base, prof, sides, col)


## Hip roof over a rectangle (half sizes hx, hz), ridge along the longer side.
func hip_roof(mat: String, c: Vector3, hx: float, hz: float, h: float, yaw: float, over: float = 0.5, col: Color = Color.WHITE) -> void:
	var g := b.grp(mat, c.x, c.z)
	var ax := Vector3(cos(yaw), 0, -sin(yaw))
	var az := Vector3(sin(yaw), 0, cos(yaw))
	var ex := hx + over
	var ez := hz + over
	var p0 := c - ax * ex - az * ez
	var p1 := c + ax * ex - az * ez
	var p2 := c + ax * ex + az * ez
	var p3 := c - ax * ex + az * ez
	var up := Vector3(0, h, 0)
	var r0: Vector3
	var r1: Vector3
	if hx >= hz:
		var rl := maxf(hx - hz, 0.0) * 0.9
		r0 = c - ax * rl + up
		r1 = c + ax * rl + up
		_roof_quad(g, p0, p1, r1, r0, col)      # -z slope
		_roof_quad(g, p2, p3, r0, r1, col)      # +z slope
		_roof_tri(g, p1, p2, r1, col)
		_roof_tri(g, p3, p0, r0, col)
	else:
		var rl2 := maxf(hz - hx, 0.0) * 0.9
		r0 = c - az * rl2 + up
		r1 = c + az * rl2 + up
		_roof_quad(g, p1, p2, r1, r0, col)
		_roof_quad(g, p3, p0, r0, r1, col)
		_roof_tri(g, p0, p1, r0, col)
		_roof_tri(g, p2, p3, r1, col)
	# soffit so you cannot see up into the roof
	b.quad(g, p0, p3, p2, p1, Vector2.ZERO, Vector2.ZERO, Vector2.ZERO, Vector2.ZERO, col * 0.5)


func _roof_quad(g: MeshBatch.Grp, a: Vector3, bb: Vector3, c: Vector3, d: Vector3, col: Color) -> void:
	# a, bb on the eave; c, d on the ridge. Seen from outside: a (left), bb (right) is not guaranteed, so fix the winding by the normal.
	var n := (c - a).cross(bb - a)
	var w := a.distance_to(bb)
	var hgt := a.distance_to(d)
	if n.y < 0.0:
		b.quad(g, a, d, c, bb, Vector2(0, 0), Vector2(0, hgt), Vector2(w, hgt), Vector2(w, 0), col)
	else:
		b.quad(g, a, bb, c, d, Vector2(0, 0), Vector2(w, 0), Vector2(w, hgt), Vector2(0, hgt), col)


func _roof_tri(g: MeshBatch.Grp, a: Vector3, bb: Vector3, c: Vector3, col: Color) -> void:
	var n := (c - a).cross(bb - a)
	var w := a.distance_to(bb)
	var hgt := ((a + bb) * 0.5).distance_to(c)
	if n.y < 0.0:
		var t := a
		a = bb
		bb = t
		n = -n
	n = n.normalized()
	var i0 := b.vert(g, a, n, Vector2(0, 0), col)
	b.vert(g, bb, n, Vector2(w, 0), col)
	b.vert(g, c, n, Vector2(w * 0.5, hgt), col)
	b.tri(g, i0, i0 + 1, i0 + 2)


## Flat panel facing `normal_yaw` (0 = facing +z), centred at c, w wide, h tall. uv covers 0..1. Both sides when two = true.
func panel(mat: String, c: Vector3, w: float, h: float, yaw: float, two: bool = false, col: Color = Color.WHITE, uv_rect: Rect2 = Rect2(0, 0, 1, 1)) -> void:
	var g := b.grp(mat, c.x, c.z)
	var ax := Vector3(cos(yaw), 0, -sin(yaw)) * w * 0.5
	var up := Vector3(0, h * 0.5, 0)
	var u0 := uv_rect.position.x
	var u1 := uv_rect.end.x
	var v0 := uv_rect.position.y
	var v1 := uv_rect.end.y
	# seen from the front (+z side when yaw = 0): left is -ax
	b.quad(g, c - ax - up, c - ax + up, c + ax + up, c + ax - up, Vector2(u0, v1), Vector2(u0, v0), Vector2(u1, v0), Vector2(u1, v1), col)
	if two:
		b.quad(g, c + ax - up, c + ax + up, c - ax + up, c - ax - up, Vector2(u0, v1), Vector2(u0, v0), Vector2(u1, v0), Vector2(u1, v1), col)


## Horizontal rectangle (clockwise from above), uv in metres.
func slab(mat: String, c: Vector3, hx: float, hz: float, yaw: float, col: Color = Color.WHITE) -> void:
	var g := b.grp(mat, c.x, c.z)
	var ax := Vector3(cos(yaw), 0, -sin(yaw)) * hx
	var az := Vector3(sin(yaw), 0, cos(yaw)) * hz
	b.quad(g, c - ax - az, c + ax - az, c + ax + az, c - ax + az, Vector2(0, 0), Vector2(hx * 2, 0), Vector2(hx * 2, hz * 2), Vector2(0, hz * 2), col)


## A filled pointed arch standing on `foot` (bottom centre), facing yaw (0 = +z). Used as doors, windows and niches.
func arch(mat: String, foot: Vector3, w: float, h: float, yaw: float, col: Color = Color.WHITE, out: float = 0.04, uv2: Vector2 = Vector2.ZERO) -> void:
	var g := b.grp(mat, foot.x, foot.z)
	var ax := Vector3(cos(yaw), 0, -sin(yaw))
	var nz := Vector3(sin(yaw), 0, cos(yaw))
	var base := foot + nz * out
	var steps := 7
	var spring := maxf(h - w * 0.68, h * 0.35)
	var pts: Array[Vector2] = [Vector2(-w * 0.5, 0.0)]
	for k in steps + 1:
		var t := float(k) / steps
		pts.append(Vector2(-w * 0.5 * cos(t * PI * 0.5), spring + (h - spring) * pow(sin(t * PI * 0.5), 0.8)))
	for k in range(steps - 1, -1, -1):
		var q := pts[1 + k]
		pts.append(Vector2(-q.x, q.y))
	pts.append(Vector2(w * 0.5, 0.0))
	var ci := b.vert(g, base + Vector3(0, h * 0.4, 0), nz, Vector2(0.5, 0.6), col, uv2)
	var prev := -1
	for k in pts.size():
		var p2 := pts[k]
		var vi := b.vert(g, base + ax * p2.x + Vector3(0, p2.y, 0), nz, Vector2(p2.x / w + 0.5, 1.0 - p2.y / h), col, uv2)
		if k > 0:
			b.tri(g, ci, prev, vi)
		prev = vi
