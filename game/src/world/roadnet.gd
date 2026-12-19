class_name RoadNet
extends RefCounted
## Turns the road graph in WData into sampled centre lines, junction shapes and a spatial index.

class Road:
	var idx: int
	var type: String
	var t: Dictionary
	var tag: String
	var a: String
	var b: String
	var hw: float
	var outer: float                     # half width including pavement / shoulder
	var n: int
	var px := PackedFloat32Array()       # centre line x
	var py := PackedFloat32Array()       # centre line height
	var pz := PackedFloat32Array()
	var tx := PackedFloat32Array()       # unit tangent (x, z)
	var tz := PackedFloat32Array()
	var bank := PackedFloat32Array()     # cross slope: height change per metre to the right
	var dist := PackedFloat32Array()     # distance along from the start
	var bridge := PackedByteArray()
	var length: float

	func pos(i: int) -> Vector3:
		return Vector3(px[i], py[i], pz[i])

	func right(i: int) -> Vector3:
		return Vector3(-tz[i], 0.0, tx[i])

	## point at lateral offset s (metres to the right) with height offset dy
	func at(i: int, s: float, dy: float = 0.0) -> Vector3:
		return Vector3(px[i] - tz[i] * s, py[i] + dy - s * bank[i], pz[i] + tx[i] * s)

	func slope(i: int) -> float:
		var i0 := maxi(i - 1, 0)
		var i1 := mini(i + 1, n - 1)
		return (py[i1] - py[i0]) / maxf(dist[i1] - dist[i0], 0.01)

	func normal(i: int) -> Vector3:
		var t3 := Vector3(tx[i], slope(i), tz[i])
		var r3 := Vector3(-tz[i], -bank[i], tx[i])
		return r3.cross(t3).normalized()


class Junction:
	var name: String
	var pos: Vector2
	var y: float
	var radius: float
	var legs: Array = []          # sorted by angle: {road:int, end:int, dir:Vector2, hw:float, trim:float, curb:bool, walk:float, type:String}
	var poly := PackedVector2Array()
	var gaps: Array = []          # {pts:PackedVector2Array, curb:bool, walk0:float, walk1:float}


var wd: WData
var roads: Array[Road] = []
var junctions: Dictionary = {}       # name -> Junction
var grid: Dictionary = {}            # cell key -> PackedInt32Array of (road << 14 | sample)
const GCELL := 32.0


func _init(w: WData) -> void:
	wd = w


func build() -> void:
	var ctrl: Array = []
	for e in wd.edges:
		var c := PackedVector2Array()
		c.append(wd.nodes[e.a])
		c.append_array(e.via)
		c.append(wd.nodes[e.b])
		ctrl.append(c)
	# junction legs
	for nm in wd.nodes:
		var j := Junction.new()
		j.name = nm
		j.pos = wd.nodes[nm]
		junctions[nm] = j
	for ei in wd.edges.size():
		var e: Dictionary = wd.edges[ei]
		var c: PackedVector2Array = ctrl[ei]
		var t: Dictionary = WData.RT[e.type]
		var curb: bool = t.curb
		var walk: float = t.walk
		junctions[e.a].legs.append({"road": ei, "end": 0, "dir": (c[1] - c[0]).normalized(), "hw": t.hw, "trim": 0.0, "curb": curb, "walk": walk, "type": e.type})
		junctions[e.b].legs.append({"road": ei, "end": 1, "dir": (c[c.size() - 2] - c[c.size() - 1]).normalized(), "hw": t.hw, "trim": 0.0, "curb": curb, "walk": walk, "type": e.type})
	for nm in junctions:
		_shape_junction(junctions[nm])
	# roads
	for ei in wd.edges.size():
		roads.append(_build_road(ei, ctrl[ei]))
	for r in roads:
		_index(r)


func _cross(a: Vector2, b: Vector2) -> float:
	return a.x * b.y - a.y * b.x


func _shape_junction(j: Junction) -> void:
	var h := wd.h_design(j.pos.x, j.pos.y)
	for k in 6:
		var ang := k * TAU / 6.0
		h += wd.h_design(j.pos.x + cos(ang) * 18.0, j.pos.y + sin(ang) * 18.0)
	j.y = h / 7.0 + 0.3
	if wd.h(j.pos.x, j.pos.y) < 2.0:
		j.y = maxf(j.y, 9.0)
	j.legs.sort_custom(func(p, q): return p.dir.angle() < q.dir.angle())
	var n := j.legs.size()
	if n == 1:
		var l: Dictionary = j.legs[0]
		l.trim = 0.0
		var p := Vector2(-l.dir.y, l.dir.x)
		# turning circle
		var rad: float = l.hw + 3.0
		var a0 := p.angle()
		for k in 17:
			var ang := a0 + PI * k / 16.0
			j.poly.append(j.pos + Vector2(cos(ang), sin(ang)) * rad)
		var gp := PackedVector2Array()
		for k in 17:
			gp.append(j.poly[k])
		j.gaps.append({"pts": gp, "curb": l.curb, "walk0": l.walk, "walk1": l.walk})
		j.radius = rad + 4.0
		return
	var corners: Array = []      # per leg a: {c:Vector2, s:float, u:float, reflex:bool} for the gap a -> a+1
	for a in n:
		var la: Dictionary = j.legs[a]
		var lb: Dictionary = j.legs[(a + 1) % n]
		var da: Vector2 = la.dir
		var db: Vector2 = lb.dir
		var pa := Vector2(-da.y, da.x)
		var pb := Vector2(-db.y, db.x)
		var gap := fposmod(db.angle() - da.angle(), TAU)
		if n == 2 and a == 1:
			gap = TAU - fposmod(j.legs[1].dir.angle() - j.legs[0].dir.angle(), TAU)
		var sn := _cross(da, db)
		if gap > deg_to_rad(165.0) or absf(sn) < 0.08:
			corners.append({"c": j.pos + (pa * la.hw - pb * lb.hw) * 0.5, "s": 0.0, "u": 0.0, "reflex": true})
		else:
			var q: Vector2 = -pb * lb.hw - pa * la.hw
			var s := _cross(q, db) / sn
			var u := _cross(q, da) / sn
			corners.append({"c": j.pos + pa * la.hw + da * s, "s": maxf(s, 0.0), "u": maxf(u, 0.0), "reflex": false})
	var rmax := 0.0
	for a in n:
		var l: Dictionary = j.legs[a]
		var prev: Dictionary = corners[(a + n - 1) % n]
		var cur: Dictionary = corners[a]
		var fillet := 5.5 if l.curb else 4.0
		if l.type == "hwy":
			fillet = 9.0
		l.trim = maxf(maxf(cur.s, prev.u), 1.0) + fillet
		rmax = maxf(rmax, l.trim + l.hw + l.walk)
	j.radius = rmax + 3.0
	for a in n:
		var la: Dictionary = j.legs[a]
		var lb: Dictionary = j.legs[(a + 1) % n]
		var da: Vector2 = la.dir
		var db: Vector2 = lb.dir
		var pa := Vector2(-da.y, da.x)
		var pb := Vector2(-db.y, db.x)
		var ra: Vector2 = j.pos + da * la.trim - pa * la.hw      # left edge of leg a (as seen leaving the node)
		var rgt: Vector2 = j.pos + da * la.trim + pa * la.hw     # right edge of leg a
		var lft_b: Vector2 = j.pos + db * lb.trim - pb * lb.hw   # left edge of leg b
		j.poly.append(ra)
		j.poly.append(rgt)
		var gp := PackedVector2Array()
		gp.append(rgt)
		var cn: Dictionary = corners[a]
		if cn.reflex:
			var m0: Vector2 = j.pos + pa * la.hw
			var m1: Vector2 = j.pos - pb * lb.hw
			for k in range(1, 6):
				var tt := k / 6.0
				gp.append(_bez3(rgt, m0, m1, lft_b, tt))
		else:
			for k in range(1, 8):
				var tt := k / 8.0
				gp.append(rgt.lerp(cn.c, tt).lerp(Vector2(cn.c).lerp(lft_b, tt), tt))
		gp.append(lft_b)
		for k in range(1, gp.size() - 1):
			j.poly.append(gp[k])
		j.gaps.append({"pts": gp, "curb": la.curb and lb.curb, "walk0": la.walk, "walk1": lb.walk})


func _bez3(a: Vector2, b: Vector2, c: Vector2, d: Vector2, t: float) -> Vector2:
	var ab := a.lerp(b, t)
	var bc := b.lerp(c, t)
	var cd := c.lerp(d, t)
	return ab.lerp(bc, t).lerp(bc.lerp(cd, t), t)


func _cr(p0: Vector2, p1: Vector2, p2: Vector2, p3: Vector2, t: float) -> Vector2:
	# centripetal Catmull-Rom
	var t0 := 0.0
	var t1 := t0 + sqrt(maxf(p0.distance_to(p1), 0.001))
	var t2 := t1 + sqrt(maxf(p1.distance_to(p2), 0.001))
	var t3 := t2 + sqrt(maxf(p2.distance_to(p3), 0.001))
	var tt := lerpf(t1, t2, t)
	var a1 := p0 * ((t1 - tt) / (t1 - t0)) + p1 * ((tt - t0) / (t1 - t0))
	var a2 := p1 * ((t2 - tt) / (t2 - t1)) + p2 * ((tt - t1) / (t2 - t1))
	var a3 := p2 * ((t3 - tt) / (t3 - t2)) + p3 * ((tt - t2) / (t3 - t2))
	var b1 := a1 * ((t2 - tt) / (t2 - t0)) + a2 * ((tt - t0) / (t2 - t0))
	var b2 := a2 * ((t3 - tt) / (t3 - t1)) + a3 * ((tt - t1) / (t3 - t1))
	return b1 * ((t2 - tt) / (t2 - t1)) + b2 * ((tt - t1) / (t2 - t1))


func _leg(j: Junction, road: int, end: int) -> Dictionary:
	for l in j.legs:
		if l.road == road and l.end == end:
			return l
	return {}


func _build_road(ei: int, c: PackedVector2Array) -> Road:
	var e: Dictionary = wd.edges[ei]
	var r := Road.new()
	r.idx = ei
	r.type = e.type
	r.t = WData.RT[e.type]
	r.tag = e.tag
	r.a = e.a
	r.b = e.b
	r.hw = r.t.hw
	r.outer = r.hw + (r.t.walk + 0.8 if r.t.curb else 2.2)
	var ja: Junction = junctions[e.a]
	var jb: Junction = junctions[e.b]
	var la := _leg(ja, ei, 0)
	var lb := _leg(jb, ei, 1)
	var da: Vector2 = la.dir
	var db: Vector2 = lb.dir
	var pts := PackedVector2Array()
	pts.append(ja.pos + da * la.trim)
	for k in range(1, c.size() - 1):
		pts.append(c[k])
	pts.append(jb.pos + db * lb.trim)
	# phantom end points keep the road leaving each junction dead straight
	var ph0 := pts[0] - da * pts[0].distance_to(pts[1])
	var ph1 := pts[pts.size() - 1] - db * pts[pts.size() - 1].distance_to(pts[pts.size() - 2])
	var dense := PackedVector2Array()
	for k in pts.size() - 1:
		var p0 := ph0 if k == 0 else pts[k - 1]
		var p3 := ph1 if k == pts.size() - 2 else pts[k + 2]
		var seg := pts[k].distance_to(pts[k + 1])
		var sub := maxi(int(seg / 1.5), 2)
		for q in sub:
			dense.append(_cr(p0, pts[k], pts[k + 1], p3, float(q) / sub))
	dense.append(pts[pts.size() - 1])
	var cum := PackedFloat32Array()
	cum.resize(dense.size())
	cum[0] = 0.0
	for k in range(1, dense.size()):
		cum[k] = cum[k - 1] + dense[k].distance_to(dense[k - 1])
	var total := cum[cum.size() - 1]
	var step: float = r.t.step
	var n := maxi(int(round(total / step)), 2) + 1
	r.n = n
	r.length = total
	r.px.resize(n); r.py.resize(n); r.pz.resize(n); r.tx.resize(n); r.tz.resize(n)
	r.bank.resize(n); r.dist.resize(n); r.bridge.resize(n)
	var di := 0
	for i in n:
		var s := total * i / (n - 1)
		while di < dense.size() - 2 and cum[di + 1] < s:
			di += 1
		var f := clampf((s - cum[di]) / maxf(cum[di + 1] - cum[di], 0.0001), 0.0, 1.0)
		var p := dense[di].lerp(dense[di + 1], f)
		r.px[i] = p.x
		r.pz[i] = p.y
		r.dist[i] = s
	for i in n:
		var t: Vector2
		if i == 0:
			t = da
		elif i == n - 1:
			t = -db
		else:
			t = Vector2(r.px[i + 1] - r.px[i - 1], r.pz[i + 1] - r.pz[i - 1]).normalized()
		r.tx[i] = t.x
		r.tz[i] = t.y
	# --- height profile
	var tgt := PackedFloat32Array()
	tgt.resize(n)
	for i in n:
		var x := r.px[i]
		var z := r.pz[i]
		var hd := wd.h_design(x, z) + 0.3
		var wet := wd.h(x, z) < 1.6 or wd.river_mask(x, z) > 0.3
		r.bridge[i] = 1 if wet else 0
		if wet and hd < 40.0:
			hd = maxf(hd, 9.5)
		tgt[i] = hd
	# widen bridges a little so the deck starts on dry land
	var br := r.bridge.duplicate()
	for i in n:
		if br[i] == 1:
			for k in range(-2, 3):
				if i + k >= 0 and i + k < n:
					r.bridge[i + k] = 1
	var pin := 2
	var y := tgt.duplicate()
	var max_g := 0.10 if r.type == "mount" else (0.07 if r.type == "hwy" else 0.09)
	var win := 7 if r.type == "hwy" or r.type == "mount" else 5
	for pass_ in 12:
		for i in pin:
			y[i] = ja.y
			y[n - 1 - i] = jb.y
		var y2 := y.duplicate()
		for i in range(pin, n - pin):
			var acc := 0.0
			var cnt := 0
			for k in range(-win, win + 1):
				var q := clampi(i + k, 0, n - 1)
				acc += y[q]
				cnt += 1
			y2[i] = acc / cnt
			if br[i] == 1 and tgt[i] < 40.0:
				y2[i] = maxf(y2[i], 8.8)
		y = y2
		# keep every point reachable from both pinned ends at the steepest allowed grade
		for i in range(pin, n - pin):
			var sa := r.dist[i] - r.dist[pin - 1]
			var sb := r.dist[n - pin] - r.dist[i]
			y[i] = clampf(y[i], maxf(ja.y - max_g * sa, jb.y - max_g * sb), minf(ja.y + max_g * sa, jb.y + max_g * sb))
		for i in range(pin, n - pin):
			var ds := r.dist[i] - r.dist[i - 1]
			y[i] = clampf(y[i], y[i - 1] - max_g * ds, y[i - 1] + max_g * ds)
		for i in range(n - pin - 1, pin - 1, -1):
			var ds := r.dist[i + 1] - r.dist[i]
			y[i] = clampf(y[i], y[i + 1] - max_g * ds, y[i + 1] + max_g * ds)
	for i in pin:
		y[i] = ja.y
		y[n - 1 - i] = jb.y
	for i in n:
		r.py[i] = y[i]
	# --- banking from curvature
	var bk := PackedFloat32Array()
	bk.resize(n)
	var bank_k: float = r.t.bank
	for i in n:
		var i0 := maxi(i - 1, 0)
		var i1 := mini(i + 1, n - 1)
		var dtx := r.tx[i1] - r.tx[i0]
		var dtz := r.tz[i1] - r.tz[i0]
		var curv := (dtx * -r.tz[i] + dtz * r.tx[i]) / maxf(r.dist[i1] - r.dist[i0], 0.01)   # + = turning right
		var fade := smoothstep(0.0, 30.0, minf(r.dist[i], total - r.dist[i]))
		bk[i] = clampf(curv * 9.0 * bank_k, -0.075, 0.075) * fade
	for pass_ in 3:
		var b2 := bk.duplicate()
		for i in range(1, n - 1):
			b2[i] = (bk[i - 1] + bk[i] * 2.0 + bk[i + 1]) * 0.25
		bk = b2
	for i in n:
		r.bank[i] = bk[i]
	return r


func _key(cx: int, cz: int) -> int:
	return (cx + 512) * 2048 + (cz + 512)


func _index(r: Road) -> void:
	for i in r.n:
		var k := _key(int(floor(r.px[i] / GCELL)), int(floor(r.pz[i] / GCELL)))
		if not grid.has(k):
			grid[k] = PackedInt32Array()
		grid[k].append((r.idx << 14) | i)


## Nearest road to a point. Returns {} when nothing is within max_d, otherwise
## {road:Road, i:int, f:float, lat:float (signed, + right), d:float, y:float, bridge:bool}
func nearest(x: float, z: float, max_d: float = 40.0) -> Dictionary:
	var cx := int(floor(x / GCELL))
	var cz := int(floor(z / GCELL))
	var rng := int(ceil(max_d / GCELL))
	var best := max_d * max_d
	var br := -1
	var bi := -1
	for ix in range(cx - rng, cx + rng + 1):
		for iz in range(cz - rng, cz + rng + 1):
			var k := _key(ix, iz)
			if not grid.has(k):
				continue
			var arr: PackedInt32Array = grid[k]
			for v in arr:
				var r: Road = roads[v >> 14]
				var i := v & 16383
				var dx := r.px[i] - x
				var dz := r.pz[i] - z
				var d2 := dx * dx + dz * dz
				if d2 < best:
					best = d2
					br = v >> 14
					bi = i
	if br < 0:
		return {}
	var r: Road = roads[br]
	# refine on the neighbouring segments
	var out := {}
	var bd := 1e9
	for i in [bi - 1, bi]:
		if i < 0 or i >= r.n - 1:
			continue
		var ax := r.px[i]
		var az := r.pz[i]
		var bx := r.px[i + 1] - ax
		var bz := r.pz[i + 1] - az
		var f := clampf(((x - ax) * bx + (z - az) * bz) / maxf(bx * bx + bz * bz, 0.0001), 0.0, 1.0)
		var qx := ax + bx * f
		var qz := az + bz * f
		var d := sqrt((x - qx) * (x - qx) + (z - qz) * (z - qz))
		if d < bd:
			bd = d
			var lat := (x - qx) * -r.tz[i] + (z - qz) * r.tx[i]
			out = {"road": r, "i": i, "f": f, "lat": lat, "d": d, "y": lerpf(r.py[i], r.py[i + 1], f),
				"bridge": r.bridge[i] == 1 or r.bridge[i + 1] == 1, "bank": lerpf(r.bank[i], r.bank[i + 1], f)}
	return out


## Nearest junction whose area covers the point, or null.
func junction_at(x: float, z: float) -> Junction:
	for nm in junctions:
		var j: Junction = junctions[nm]
		if absf(j.pos.x - x) < j.radius and absf(j.pos.y - z) < j.radius:
			if Vector2(x, z).distance_to(j.pos) < j.radius:
				return j
	return null
