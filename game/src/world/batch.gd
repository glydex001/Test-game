class_name MeshBatch
extends RefCounted
## Collects static world geometry into a few big meshes per map cell and material,
## so the phone draws the whole world in a small number of draw calls.

class Grp:
	var mat: String
	var cx: int
	var cz: int
	var v := PackedVector3Array()
	var n := PackedVector3Array()
	var uv := PackedVector2Array()
	var uv2 := PackedVector2Array()
	var col := PackedColorArray()
	var idx := PackedInt32Array()

var cell := 320.0
var groups: Dictionary = {}


func grp(mat: String, x: float, z: float) -> Grp:
	var cx := int(floor(x / cell))
	var cz := int(floor(z / cell))
	var k := "%s|%d|%d" % [mat, cx, cz]
	var g: Grp = groups.get(k)
	if g == null:
		g = Grp.new()
		g.mat = mat
		g.cx = cx
		g.cz = cz
		groups[k] = g
	return g


func vert(g: Grp, p: Vector3, nrm: Vector3, uv: Vector2, col: Color = Color.WHITE, uv2: Vector2 = Vector2.ZERO) -> int:
	g.v.append(p)
	g.n.append(nrm)
	g.uv.append(uv)
	g.uv2.append(uv2)
	g.col.append(col)
	return g.v.size() - 1


func tri(g: Grp, a: int, b: int, c: int) -> void:
	g.idx.append(a)
	g.idx.append(b)
	g.idx.append(c)


## Quad a-b-c-d, clockwise as seen from the front (Godot's front face), one flat normal.
func quad(g: Grp, a: Vector3, b: Vector3, c: Vector3, d: Vector3, uva: Vector2, uvb: Vector2, uvc: Vector2, uvd: Vector2, col: Color = Color.WHITE, uv2: Vector2 = Vector2.ZERO) -> void:
	var nrm := (c - a).cross(b - a).normalized()
	var i0 := vert(g, a, nrm, uva, col, uv2)
	vert(g, b, nrm, uvb, col, uv2)
	vert(g, c, nrm, uvc, col, uv2)
	vert(g, d, nrm, uvd, col, uv2)
	g.idx.append(i0); g.idx.append(i0 + 1); g.idx.append(i0 + 2)
	g.idx.append(i0); g.idx.append(i0 + 2); g.idx.append(i0 + 3)


## Axis-aligned-in-its-own-frame box: centre c, half sizes h, rotated by yaw. uv in metres. Skips the bottom.
func box(mat: String, c: Vector3, h: Vector3, yaw: float, col: Color = Color.WHITE, uv2: Vector2 = Vector2.ZERO, top: bool = true, top_mat: String = "") -> void:
	var g := grp(mat, c.x, c.z)
	var bx := Vector3(cos(yaw), 0, -sin(yaw)) * h.x
	var bz := Vector3(sin(yaw), 0, cos(yaw)) * h.z
	var up := Vector3(0, h.y, 0)
	var p := [c - bx - bz, c + bx - bz, c + bx + bz, c - bx + bz]
	var w := [h.x * 2.0, h.z * 2.0, h.x * 2.0, h.z * 2.0]
	var acc := 0.0
	for k in 4:
		var a: Vector3 = p[(k + 3) % 4]
		var b: Vector3 = p[k]
		# wall from a to b, outward
		var ww: float = w[k]
		quad(g, a - up, b - up, b + up, a + up, Vector2(acc, 0), Vector2(acc + ww, 0), Vector2(acc + ww, h.y * 2.0), Vector2(acc, h.y * 2.0), col, uv2)
		acc += ww
	if top:
		var gt := g if top_mat == "" else grp(top_mat, c.x, c.z)
		quad(gt, p[0] + up, p[1] + up, p[2] + up, p[3] + up, Vector2(0, 0), Vector2(h.x * 2.0, 0), Vector2(h.x * 2.0, h.z * 2.0), Vector2(0, h.z * 2.0), col, uv2)


## Builds the mesh instances. mats: name -> Material. solid: material names that get collision
## (value = surface name the cars read: "road", "gravel", "grass", "wall").
func commit(parent: Node3D, mats: Dictionary, solid: Dictionary, vis_range: Dictionary = {}) -> void:
	for k in groups:
		var g: Grp = groups[k]
		if g.idx.is_empty():
			continue
		var arr := []
		arr.resize(Mesh.ARRAY_MAX)
		arr[Mesh.ARRAY_VERTEX] = g.v
		arr[Mesh.ARRAY_NORMAL] = g.n
		arr[Mesh.ARRAY_TEX_UV] = g.uv
		arr[Mesh.ARRAY_TEX_UV2] = g.uv2
		arr[Mesh.ARRAY_COLOR] = g.col
		arr[Mesh.ARRAY_INDEX] = g.idx
		var am := ArrayMesh.new()
		am.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arr)
		if mats.has(g.mat):
			am.surface_set_material(0, mats[g.mat])
		var mi := MeshInstance3D.new()
		mi.mesh = am
		mi.name = "%s_%d_%d" % [g.mat, g.cx, g.cz]
		if vis_range.has(g.mat):
			mi.visibility_range_end = vis_range[g.mat]
			mi.visibility_range_end_margin = 30.0
			mi.visibility_range_fade_mode = GeometryInstance3D.VISIBILITY_RANGE_FADE_DISABLED
		if g.mat in ["road", "walk", "gravel", "dirtroad", "terrain", "rumble", "plaza", "verge", "water"]:
			mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		parent.add_child(mi)
		if solid.has(g.mat):
			var faces := PackedVector3Array()
			faces.resize(g.idx.size())
			for i in g.idx.size():
				faces[i] = g.v[g.idx[i]]
			var sh := ConcavePolygonShape3D.new()
			sh.backface_collision = true
			sh.set_faces(faces)
			var body := StaticBody3D.new()
			body.name = "col_" + mi.name
			body.set_meta("surface", solid[g.mat])
			var cs := CollisionShape3D.new()
			cs.shape = sh
			body.add_child(cs)
			parent.add_child(body)
	groups.clear()
