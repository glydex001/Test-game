class_name BuildRoads
extends RefCounted
## Road, junction, bridge and guard-rail geometry.

var net: RoadNet
var wd: WData
var b: MeshBatch
var lamps: Array = []        # {pos:Vector3, dir:Vector3, kind:String}
var signs: Array = []
var terrain: BuildTerrain


func _init(n: RoadNet, batch: MeshBatch) -> void:
	net = n
	wd = n.wd
	b = batch


func build() -> void:
	for r in net.roads:
		_road(r)
	for nm in net.junctions:
		_junction(net.junctions[nm])


# One lengthways strip of a road between lateral offsets s0 and s1 (metres to the right).
# uvmode 0: uv = (lateral, along) in metres. 1: uv = (across 0..1, along).
func _strip(r: RoadNet.Road, mat: String, s0: float, dy0: float, s1: float, dy1: float, uvmode: int, col: Color, i_from: int, i_to: int, flip: bool = false) -> void:
	var prev: MeshBatch.Grp = null
	var base := -1
	var n2 := Vector2(-(dy1 - dy0), s1 - s0).normalized()
	if flip:
		n2 = -n2
	var mark: float = r.t.mark
	for i in range(i_from, i_to):
		var g := b.grp(mat, r.px[i], r.pz[i])
		if g != prev:
			base = _strip_verts(r, g, i, s0, dy0, s1, dy1, uvmode, col, n2, mark)
			prev = g
		var nb := _strip_verts(r, g, i + 1, s0, dy0, s1, dy1, uvmode, col, n2, mark)
		if flip:
			g.idx.append(base); g.idx.append(nb + 1); g.idx.append(nb)
			g.idx.append(base); g.idx.append(base + 1); g.idx.append(nb + 1)
		else:
			g.idx.append(base); g.idx.append(nb); g.idx.append(nb + 1)
			g.idx.append(base); g.idx.append(nb + 1); g.idx.append(base + 1)
		base = nb


func _strip_verts(r: RoadNet.Road, g: MeshBatch.Grp, i: int, s0: float, dy0: float, s1: float, dy1: float, uvmode: int, col: Color, n2: Vector2, mark: float) -> int:
	var rn := r.normal(i)
	var rt := r.right(i)
	var nrm := (rt * n2.x + rn * n2.y).normalized()
	var d := r.dist[i]
	var e := minf(d, r.length - d)
	var u0 := s0
	var u1 := s1
	if uvmode == 1:
		u0 = 0.0
		u1 = 1.0
	var p0 := r.at(i, s0, dy0)
	var p1 := r.at(i, s1, dy1)
	var c0 := col
	var c1 := col
	if g.mat == "verge":
		c0 = terrain._splat(p0.x, p0.y, p0.z, Vector3.UP)
		c1 = terrain._splat(p1.x, p1.y, p1.z, Vector3.UP)
	var i0 := b.vert(g, p0, nrm, Vector2(u0, d), c0, Vector2(e, mark))
	b.vert(g, p1, nrm, Vector2(u1, d), c1, Vector2(e, mark))
	return i0


func _road(r: RoadNet.Road) -> void:
	var hw := r.hw
	var city := 1.0 if (r.tag == "city" or r.type == "blvd") else 0.0
	var col := Color(hw / 20.0, city, 0.0, 1.0)
	var last := r.n - 1
	# split into runs of "on the ground" and "bridge"
	var i := 0
	while i < last:
		var j := i
		var is_bridge := r.bridge[i] == 1 and r.bridge[i + 1] == 1
		while j < last and ((r.bridge[j] == 1 and r.bridge[j + 1] == 1) == is_bridge):
			j += 1
		if is_bridge:
			_bridge_run(r, i, j, col)
		else:
			_ground_run(r, i, j, col)
		i = j
	# lamp posts
	if r.type in ["street", "blvd", "res", "hwy", "main"] and r.tag != "desert" and r.tag != "farm":
		var gap := 44.0 if r.type != "hwy" else 60.0
		var next := 14.0
		var side := 1.0
		for k in r.n:
			if r.dist[k] >= next and r.dist[k] < r.length - 10.0:
				next += gap
				var off := (hw + 1.0) if r.t.curb else (hw + 2.4)
				if r.bridge[k] == 1:
					off = hw + 0.75
				lamps.append({"pos": r.at(k, off * side, 0.15 if r.t.curb else 0.0), "dir": r.right(k) * -side, "kind": r.type})
				side = -side


func _ground_run(r: RoadNet.Road, i0: int, i1: int, col: Color) -> void:
	var hw := r.hw
	if r.type == "dirt":
		_strip(r, "dirtroad", -hw, 0.0, hw, 0.0, 0, col, i0, i1)
		for sd in [-1.0, 1.0]:
			_strip(r, "verge", sd * hw, 0.0, sd * (hw + 4.5), -1.3, 0, col, i0, i1, sd < 0.0)
		return
	_strip(r, "road", -hw, 0.0, hw, 0.0, 0, col, i0, i1)
	for sd in [-1.0, 1.0]:
		var fl: bool = sd < 0.0
		if r.t.curb:
			var wk: float = r.t.walk
			_strip(r, "kerb", sd * hw, 0.0, sd * hw, 0.16, 0, col, i0, i1, fl)
			_strip(r, "kerb", sd * hw, 0.16, sd * (hw + 0.28), 0.16, 0, col, i0, i1, fl)
			_strip(r, "walk", sd * (hw + 0.28), 0.16, sd * (hw + wk), 0.16, 0, col, i0, i1, fl)
			_strip(r, "walk", sd * (hw + wk), 0.16, sd * (hw + wk + 0.9), -0.75, 0, col, i0, i1, fl)
		elif r.type == "track":
			_strip(r, "rumble", sd * hw, 0.0, sd * (hw + 1.4), 0.03, 0, col, i0, i1, fl)
			_strip(r, "verge", sd * (hw + 1.4), 0.03, sd * (hw + 7.0), -0.9, 0, col, i0, i1, fl)
		else:
			_strip(r, "gravel", sd * hw, 0.0, sd * (hw + 1.7), -0.1, 0, col, i0, i1, fl)
			_strip(r, "verge", sd * (hw + 1.7), -0.1, sd * (hw + 6.0), -1.4, 0, col, i0, i1, fl)
		if r.t.rail and r.tag != "desert":
			if r.type == "mount":
				_rail(r, sd * (hw + 1.15), i0, i1)
			else:
				# highways: rails on the bends and beside bridges only, so you can still leave the road and explore
				var k := i0
				while k < i1:
					var need := absf(r.bank[k]) > 0.012 or (i0 > 0 and k - i0 < 6) or (i1 < r.n - 1 and i1 - k < 6)
					if not need:
						k += 1
						continue
					var k1 := k
					while k1 < i1 and (absf(r.bank[k1]) > 0.008 or (i0 > 0 and k1 - i0 < 6) or (i1 < r.n - 1 and i1 - k1 < 6)):
						k1 += 1
					if k1 - k >= 3:
						_rail(r, sd * (hw + 1.15), k, k1)
					k = k1 + 1


func _bridge_run(r: RoadNet.Road, i0: int, i1: int, col: Color) -> void:
	var hw := r.hw
	var ow := hw + 1.1
	_strip(r, "road", -hw, 0.0, hw, 0.0, 0, col, i0, i1)
	for sd in [-1.0, 1.0]:
		var fl: bool = sd < 0.0
		_strip(r, "kerb", sd * hw, 0.0, sd * hw, 0.18, 0, col, i0, i1, fl)
		_strip(r, "kerb", sd * hw, 0.18, sd * (ow - 0.35), 0.18, 0, col, i0, i1, fl)
		# parapet: inner face, top, outer face down to the deck soffit
		_strip(r, "concrete", sd * (ow - 0.35), 0.18, sd * (ow - 0.35), 1.05, 0, col, i0, i1, fl)
		_strip(r, "concrete", sd * (ow - 0.35), 1.05, sd * ow, 1.05, 0, col, i0, i1, fl)
		_strip(r, "concrete", sd * ow, 1.05, sd * ow, -1.3, 0, col, i0, i1, fl)
	# soffit
	_strip(r, "concrete", -ow, -1.3, ow, -1.3, 0, col, i0, i1, true)
	# piers
	var next := r.dist[i0] + 14.0
	for k in range(i0 + 1, i1):
		if r.dist[k] >= next:
			next += 34.0
			var p := r.pos(k)
			var ground := wd.h(p.x, p.z)
			var bot := minf(ground, 0.0) - 2.0
			var top := p.y - 1.3
			if top - bot < 1.0:
				continue
			var yaw := atan2(r.tx[k], r.tz[k])
			b.box("concrete", Vector3(p.x, (top + bot) * 0.5, p.z), Vector3(hw * 0.72, (top - bot) * 0.5, 1.1), yaw, Color.WHITE, Vector2.ZERO, false)
			b.box("concrete", Vector3(p.x, top - 0.5, p.z), Vector3(ow, 0.5, 1.6), yaw, Color.WHITE, Vector2.ZERO, false)
	# big bridges get pylons
	if r.dist[i1] - r.dist[i0] > 150.0:
		for sd in [-1.0, 1.0]:
			for frac in [0.3, 0.7]:
				var k := int(lerpf(i0, i1, frac))
				var p2 := r.at(k, sd * (ow + 0.9), 0.0)
				var ground2 := minf(wd.h(p2.x, p2.z), 0.0) - 2.0
				var yaw2 := atan2(r.tx[k], r.tz[k])
				var toph := 34.0
				b.box("pylon", Vector3(p2.x, (p2.y + toph + ground2) * 0.5, p2.z), Vector3(0.9, (p2.y + toph - ground2) * 0.5, 1.5), yaw2)
				# stay cables as thin boxes fanned along the deck
				for c in range(-5, 6):
					if c == 0:
						continue
					var kk := clampi(k + c * 3, i0, i1)
					var q := r.at(kk, sd * (ow - 0.1), 1.1)
					var top_p := Vector3(p2.x, p2.y + toph - 1.0 - absf(c) * 1.6, p2.z)
					_cable(top_p, q)


func _cable(a: Vector3, c: Vector3) -> void:
	var g := b.grp("cable", a.x, a.z)
	var d := (c - a).normalized()
	var side := d.cross(Vector3.UP).normalized() * 0.07
	var upv := side.cross(d).normalized() * 0.07
	b.quad(g, a - side, a + side, c + side, c - side, Vector2.ZERO, Vector2.ZERO, Vector2.ZERO, Vector2.ZERO)
	b.quad(g, a - upv, a + upv, c + upv, c - upv, Vector2.ZERO, Vector2.ZERO, Vector2.ZERO, Vector2.ZERO)


func _rail(r: RoadNet.Road, s: float, i0: int, i1: int) -> void:
	# W-beam: a 0.31 m band on posts; drawn double sided by its material
	_strip(r, "rail", s, 0.42, s, 0.75, 1, Color.WHITE, i0, i1, s < 0.0)
	for k in range(i0, i1 + 1, 3):
		var p := r.at(k, s + signf(s) * 0.08, 0.0)
		b.box("post", Vector3(p.x, p.y + 0.2, p.z), Vector3(0.05, 0.5, 0.05), 0.0, Color.WHITE, Vector2.ZERO, false)


func _junction(j: RoadNet.Junction) -> void:
	var g := b.grp("road", j.pos.x, j.pos.y)
	var c := Vector3(j.pos.x, j.y, j.pos.y)
	var col := Color(0.0, 0.0, 0.0, 1.0)
	var uv2 := Vector2(50.0, 5.0)
	var ci := b.vert(g, c, Vector3.UP, Vector2(j.pos.x, j.pos.y), col, uv2)
	var first := -1
	var prev := -1
	var np := j.poly.size()
	# the polygon runs with increasing angle (x towards z), which is clockwise seen from above
	for k in np:
		var p := j.poly[k]
		var vi := b.vert(g, Vector3(p.x, j.y, p.y), Vector3.UP, Vector2(p.x, p.y), col, uv2)
		if k == 0:
			first = vi
		else:
			b.tri(g, ci, prev, vi)
		prev = vi
	b.tri(g, ci, prev, first)
	for gp in j.gaps:
		_rim(j, gp)


# Edge of a junction between two legs: kerb + pavement, or gravel shoulder + verge.
func _rim(j: RoadNet.Junction, gp: Dictionary) -> void:
	var pts: PackedVector2Array = gp.pts
	var m := pts.size()
	var outs: Array[Vector2] = []
	for k in m:
		var t: Vector2
		if k == 0:
			t = pts[1] - pts[0]
		elif k == m - 1:
			t = pts[m - 1] - pts[m - 2]
		else:
			t = pts[k + 1] - pts[k - 1]
		t = t.normalized()
		# the polygon runs clockwise seen from above, so "outside" is to the left of travel
		outs.append(Vector2(t.y, -t.x))
	var profile: Array
	if gp.curb:
		profile = [["kerb", 0.0, 0.0, 0.0, 0.16], ["kerb", 0.0, 0.16, 0.28, 0.16], ["walk", 0.28, 0.16, -1.0, 0.16], ["walk", -1.0, 0.16, -2.0, -0.75]]
	else:
		profile = [["gravel", 0.0, 0.0, 1.7, -0.1], ["verge", 1.7, -0.1, 6.0, -1.4]]
	for st in profile:
		var mat: String = st[0]
		var g := b.grp(mat, j.pos.x, j.pos.y)
		var base := -1
		for k in m:
			var f := float(k) / (m - 1)
			var wk := lerpf(gp.walk0, gp.walk1, f)
			var o0: float = st[1]
			var o1: float = st[3]
			if o0 == -1.0: o0 = wk
			if o0 == -2.0: o0 = wk + 0.9
			if o1 == -1.0: o1 = wk
			if o1 == -2.0: o1 = wk + 0.9
			var p0 := pts[k] + outs[k] * o0
			var p1 := pts[k] + outs[k] * o1
			var dy0: float = st[2]
			var dy1: float = st[4]
			var n2 := Vector2(-(dy1 - dy0), o1 - o0).normalized()
			var nrm := Vector3(outs[k].x * n2.x, n2.y, outs[k].y * n2.x).normalized()
			var cc0 := Color.WHITE
			var cc1 := Color.WHITE
			if mat == "verge":
				cc0 = terrain._splat(p0.x, j.y, p0.y, Vector3.UP)
				cc1 = terrain._splat(p1.x, j.y, p1.y, Vector3.UP)
			var vi := b.vert(g, Vector3(p0.x, j.y + dy0, p0.y), nrm, Vector2(p0.x, p0.y), cc0)
			b.vert(g, Vector3(p1.x, j.y + dy1, p1.y), nrm, Vector2(p1.x, p1.y), cc1)
			if k > 0:
				# travelling clockwise with "outside" on the left: inner(base), inner(vi), outer(vi+1), outer(base+1)
				g.idx.append(base); g.idx.append(base + 1); g.idx.append(vi + 1)
				g.idx.append(base); g.idx.append(vi + 1); g.idx.append(vi)
			base = vi
