class_name BuildNature
extends RefCounted
## Trees and bushes: a handful of hand-built species, scattered by region and drawn as instanced crowds.

var net: RoadNet
var wd: WData
var terrain: BuildTerrain
var rng := RandomNumberGenerator.new()
var meshes: Dictionary = {}        # kind -> ArrayMesh
var spots: Dictionary = {}         # "kind|cx|cz" -> Array[Transform3D]
var blocked: Array = []            # {c:Vector2, r:float}
var lots: Array = []
var mat_bark: StandardMaterial3D
var mat_leaf: Dictionary = {}
const CELL := 380.0


func _init(n: RoadNet, t: BuildTerrain) -> void:
	net = n
	wd = n.wd
	terrain = t
	rng.seed = 313
	mat_bark = StandardMaterial3D.new()
	mat_bark.albedo_color = Color(0.3, 0.24, 0.19)
	mat_bark.roughness = 0.95
	mat_bark.vertex_color_use_as_albedo = true
	_leaf_mat("oak", "leaf_oak.webp", 0.42)
	_leaf_mat("pine", "leaf_pine.webp", 0.4)
	_leaf_mat("frond", "frond.png", 0.4)


func _leaf_mat(name_: String, tex: String, cut: float) -> void:
	var m := ShaderMaterial.new()
	m.shader = load("res://shaders/leaf.gdshader")
	m.set_shader_parameter("leaf_tex", load("res://assets/tex/" + tex))
	m.set_shader_parameter("cutoff", cut)
	mat_leaf[name_] = m


# ---------------------------------------------------------------- tree models

func _trunk(st: SurfaceTool, h: float, r0: float, r1: float, lean: Vector2, sides: int = 6) -> void:
	var rings := 4
	for j in rings:
		var t0 := float(j) / rings
		var t1 := float(j + 1) / rings
		for i in sides:
			var a0 := TAU * i / sides
			var a1 := TAU * (i + 1) / sides
			var pts := []
			for tt: float in [t0, t1]:
				for aa: float in [a0, a1]:
					var rr := lerpf(r0, r1, tt) * (1.25 if tt == 0.0 else 1.0)
					var off := Vector3(lean.x, 0, lean.y) * tt * tt
					pts.append([Vector3(cos(aa) * rr, tt * h, sin(aa) * rr) + off, Vector3(cos(aa), 0.1, sin(aa)).normalized()])
			# quad p00 (t0,a0), p01 (t0,a1), p10 (t1,a0), p11 (t1,a1); outside view: a increases to the left
			var col := Color(1, 1, 1) * lerpf(0.75, 1.0, t0)
			for q in [[1, 3, 2], [1, 2, 0]]:
				for k: int in q:
					st.set_color(col)
					st.set_normal(pts[k][1])
					st.set_uv(Vector2(0, 0))
					st.add_vertex(pts[k][0])


func _cards(st: SurfaceTool, blobs: Array, count: int, size: float, tint: Color, flat: float = 0.0) -> void:
	# blobs: [Vector3 centre, Vector3 radii]
	var ctr := Vector3.ZERO
	for bl in blobs:
		ctr += bl[0]
	ctr /= blobs.size()
	for k in count:
		var bl: Array = blobs[k % blobs.size()]
		var c: Vector3 = bl[0]
		var rad: Vector3 = bl[1]
		var dir := Vector3(rng.randf_range(-1, 1), rng.randf_range(-0.55, 1.0), rng.randf_range(-1, 1)).normalized()
		var p := c + dir * rad * rng.randf_range(0.72, 1.0)
		var nrm := ((p - ctr).normalized() * 0.7 + Vector3.UP * 0.5).normalized()
		# card plane: faces mostly outward, randomly rolled
		var face := (dir + Vector3(rng.randf_range(-0.5, 0.5), rng.randf_range(-0.2, 0.6) + flat, rng.randf_range(-0.5, 0.5))).normalized()
		var side := face.cross(Vector3.UP)
		if side.length() < 0.1:
			side = Vector3.RIGHT
		side = side.normalized().rotated(face, rng.randf_range(0, TAU))
		var upv := face.cross(side).normalized()
		var s := size * rng.randf_range(0.75, 1.2)
		var shade := lerpf(0.55, 1.08, clampf((p.y - (c.y - rad.y)) / (rad.y * 2.0), 0.0, 1.0)) * rng.randf_range(0.88, 1.08)
		var col := Color(tint.r * shade, tint.g * shade, tint.b * shade, clampf(p.y * 0.25, 0.0, 1.0))
		var corners := [p - side * s - upv * s * 0.62, p - side * s + upv * s * 0.62, p + side * s + upv * s * 0.62, p + side * s - upv * s * 0.62]
		var uvs := [Vector2(0, 1), Vector2(0, 0), Vector2(1, 0), Vector2(1, 1)]
		for q: int in [0, 1, 2, 0, 2, 3]:
			st.set_color(col)
			st.set_normal(nrm)
			st.set_uv(uvs[q])
			st.add_vertex(corners[q])


func _finish(kind: String, trunk: SurfaceTool, leaves: SurfaceTool, leaf_mat: String) -> void:
	var am := ArrayMesh.new()
	if trunk != null:
		trunk.commit(am)
		am.surface_set_material(am.get_surface_count() - 1, mat_bark)
	if leaves != null:
		leaves.commit(am)
		am.surface_set_material(am.get_surface_count() - 1, mat_leaf[leaf_mat])
	meshes[kind] = am


func _st() -> SurfaceTool:
	var st := SurfaceTool.new()
	st.begin(Mesh.PRIMITIVE_TRIANGLES)
	return st


func make_meshes() -> void:
	# oak
	var t := _st(); var l := _st()
	_trunk(t, 3.2, 0.3, 0.17, Vector2(0.2, 0.1))
	_cards(l, [[Vector3(0.2, 4.6, 0.1), Vector3(2.3, 1.7, 2.3)], [Vector3(-1.2, 4.0, 0.6), Vector3(1.7, 1.3, 1.7)], [Vector3(1.3, 4.1, -0.7), Vector3(1.7, 1.3, 1.7)], [Vector3(0.1, 5.5, 0.0), Vector3(1.6, 1.1, 1.6)]], 44, 1.5, Color(0.62, 0.74, 0.42))
	_finish("oak", t, l, "oak")
	# jacaranda: broad and purple
	t = _st(); l = _st()
	_trunk(t, 3.0, 0.27, 0.15, Vector2(-0.3, 0.2))
	_cards(l, [[Vector3(0, 4.3, 0), Vector3(3.2, 1.3, 3.2)], [Vector3(-1.8, 3.9, 1.0), Vector3(1.9, 1.1, 1.9)], [Vector3(1.9, 4.0, -1.0), Vector3(1.9, 1.1, 1.9)], [Vector3(0.3, 5.0, 0.2), Vector3(2.0, 0.9, 2.0)]], 50, 1.55, Color(1.35, 0.95, 2.1))
	_finish("jacaranda", t, l, "oak")
	# acacia: flat umbrella
	t = _st(); l = _st()
	_trunk(t, 3.8, 0.22, 0.12, Vector2(0.5, -0.3))
	_cards(l, [[Vector3(0.5, 4.5, -0.3), Vector3(3.6, 0.6, 3.6)], [Vector3(-0.8, 4.3, 0.9), Vector3(2.4, 0.5, 2.4)]], 40, 1.5, Color(0.5, 0.6, 0.3), 0.9)
	_finish("acacia", t, l, "oak")
	# pine
	t = _st(); l = _st()
	_trunk(t, 8.5, 0.24, 0.06, Vector2.ZERO, 5)
	var blobs := []
	for k in 6:
		var f := float(k) / 5.0
		blobs.append([Vector3(0, 2.4 + f * 6.2, 0), Vector3(lerpf(2.3, 0.5, f), 0.5, lerpf(2.3, 0.5, f))])
	_cards(l, blobs, 42, 1.25, Color(0.55, 0.7, 0.5), -0.5)
	_finish("pine", t, l, "pine")
	# cypress: a tall dark column
	t = _st(); l = _st()
	_trunk(t, 1.2, 0.16, 0.12, Vector2.ZERO, 5)
	blobs = []
	for k in 5:
		var f2 := float(k) / 4.0
		blobs.append([Vector3(0, 1.4 + f2 * 5.4, 0), Vector3(lerpf(0.9, 0.35, f2), 1.0, lerpf(0.9, 0.35, f2))])
	_cards(l, blobs, 34, 0.85, Color(0.36, 0.5, 0.3), 0.3)
	_finish("cypress", t, l, "oak")
	# palm
	t = _st(); l = _st()
	_trunk(t, 8.0, 0.24, 0.17, Vector2(0.7, 0.3), 6)
	var top := Vector3(0.7, 8.0, 0.3)
	for k in 11:
		var a := TAU * k / 11.0 + rng.randf_range(-0.2, 0.2)
		var out := Vector3(cos(a), 0, sin(a))
		var droop := rng.randf_range(0.25, 0.6)
		var segs := 3
		var prev := top
		var len := rng.randf_range(3.4, 4.2)
		for sg in segs:
			var f3 := float(sg + 1) / segs
			var nxt := top + out * len * f3 + Vector3.UP * (0.9 * sin(f3 * PI * 0.8) - droop * f3 * f3 * 3.2)
			var side := out.cross(Vector3.UP).normalized() * 0.75
			var c0 := prev - side
			var c1 := prev + side
			var c2 := nxt + side
			var c3 := nxt - side
			var u0 := float(sg) / segs
			var u1 := f3
			var cols := Color(0.8, 0.95, 0.7, 0.5 + f3 * 0.5)
			var vv := [c0, c1, c2, c0, c2, c3]
			var uu := [Vector2(u0, 0), Vector2(u0, 1), Vector2(u1, 1), Vector2(u0, 0), Vector2(u1, 1), Vector2(u1, 0)]
			for q in 6:
				l.set_color(cols)
				l.set_normal(Vector3.UP)
				l.set_uv(uu[q])
				l.add_vertex(vv[q])
			prev = nxt
	_finish("palm", t, l, "frond")
	# bush
	l = _st()
	_cards(l, [[Vector3(0, 0.75, 0), Vector3(1.0, 0.7, 1.0)], [Vector3(0.5, 0.6, 0.3), Vector3(0.7, 0.5, 0.7)]], 16, 0.75, Color(0.5, 0.66, 0.38))
	_finish("bush", null, l, "oak")


# ---------------------------------------------------------------- placing

func add(kind: String, pos: Vector3, scale_: float = -1.0) -> void:
	var s := scale_ if scale_ > 0.0 else rng.randf_range(0.82, 1.3)
	var xf := Transform3D(Basis(Vector3.UP, rng.randf_range(0, TAU)).scaled(Vector3(s, s * rng.randf_range(0.9, 1.12), s)), pos - Vector3(0, 0.15, 0))
	var k := "%s|%d|%d" % [kind, int(floor(pos.x / CELL)), int(floor(pos.z / CELL))]
	if not spots.has(k):
		spots[k] = []
	spots[k].append(xf)


func _clear_of_roads(x: float, z: float, margin: float) -> bool:
	var q := net.nearest(x, z, 40.0)
	if not q.is_empty():
		var r: RoadNet.Road = q.road
		if q.d < r.outer + margin:
			return false
	if net.junction_at(x, z) != null:
		return false
	return true


func _clear_of_lots(p: Vector2) -> bool:
	for bz in blocked:
		if p.distance_to(bz.c) < bz.r:
			return false
	for l in lots:
		var d: Vector2 = p - l.c
		var ax: Vector2 = l.ax
		if absf(d.dot(ax)) < l.hx + 1.5 and absf(d.dot(Vector2(-ax.y, ax.x))) < l.hz + 1.5:
			return false
	return true


func scatter() -> void:
	var step := 15.0
	var x := WData.X0 + 60.0
	while x < WData.X1 - 60.0:
		var z := WData.Z0 + 60.0
		while z < WData.Z1 - 60.0:
			var px := x + rng.randf_range(-step, step) * 0.5
			var pz := z + rng.randf_range(-step, step) * 0.5
			z += step
			var reg := wd.region(px, pz)
			if reg == WData.Reg.SEA or reg == WData.Reg.CITY or reg == WData.Reg.CIRCUIT:
				continue
			var dens := wd.n_mid.get_noise_2d(px * 1.7 + 900.0, pz * 1.7) * 0.5 + 0.5
			var kind := ""
			var roll := rng.randf()
			match reg:
				WData.Reg.PLAIN:
					if dens > 0.56 and roll < 0.55: kind = "acacia" if rng.randf() < 0.45 else "oak"
					elif roll < 0.035: kind = "bush" if rng.randf() < 0.5 else "acacia"
				WData.Reg.MOUNTAIN:
					if dens > 0.42 and roll < 0.75: kind = "pine"
				WData.Reg.FARM:
					if dens > 0.64 and roll < 0.6: kind = "oak"
					elif roll < 0.03: kind = "cypress"
				WData.Reg.DESERT:
					if roll < 0.012: kind = "acacia"
					elif roll < 0.03: kind = "bush"
				WData.Reg.BEACH:
					if roll < 0.14: kind = "palm"
				WData.Reg.SUBURB:
					if roll < 0.1: kind = "jacaranda" if rng.randf() < 0.5 else "oak"
				WData.Reg.INDUSTRIAL:
					if roll < 0.04: kind = "bush"
			if kind == "":
				continue
			var y := terrain.height_at(px, pz)
			if y < 2.2 or y > 150.0:
				continue
			var sl := absf(terrain.height_at(px + 4.0, pz) - y) + absf(terrain.height_at(px, pz + 4.0) - y)
			if sl > 3.4:
				continue
			if kind == "pine" and y < 22.0:
				continue
			if not _clear_of_roads(px, pz, 5.0):
				continue
			if not _clear_of_lots(Vector2(px, pz)):
				continue
			add(kind, Vector3(px, y, pz))
		x += step


## Avenue trees along a road: `kind` every `gap` metres, `off` metres beyond the tarmac edge.
func line(r: RoadNet.Road, kind: String, gap: float, off: float, from_d: float = 12.0) -> void:
	var next := from_d
	var side := 1.0
	for i in r.n:
		if r.dist[i] >= next and r.dist[i] < r.length - 10.0:
			next += gap
			if r.bridge[i] == 1:
				continue
			for sd: float in [-1.0, 1.0]:
				var p := r.at(i, sd * (r.hw + off))
				var y := p.y + (0.16 if r.t.curb else 0.0)
				if not r.t.curb:
					y = terrain.height_at(p.x, p.z)
				if _clear_of_lots(Vector2(p.x, p.z)) and net.junction_at(p.x, p.z) == null:
					add(kind, Vector3(p.x, y, p.z), rng.randf_range(0.85, 1.1))
			side = -side


func commit(parent: Node3D) -> void:
	for k in spots:
		var parts: PackedStringArray = k.split("|")
		var arr: Array = spots[k]
		var mm := MultiMesh.new()
		mm.transform_format = MultiMesh.TRANSFORM_3D
		mm.mesh = meshes[parts[0]]
		mm.instance_count = arr.size()
		for i in arr.size():
			mm.set_instance_transform(i, arr[i])
		var mmi := MultiMeshInstance3D.new()
		mmi.multimesh = mm
		mmi.name = "trees_" + k.replace("|", "_")
		mmi.visibility_range_end = 520.0
		mmi.visibility_range_end_margin = 40.0
		mmi.visibility_range_fade_mode = GeometryInstance3D.VISIBILITY_RANGE_FADE_SELF
		mmi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_ON
		parent.add_child(mmi)
