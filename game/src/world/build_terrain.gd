class_name BuildTerrain
extends RefCounted
## Height field: natural land, cut and filled so every road sits on it properly.

var net: RoadNet
var wd: WData
var nx: int
var nz: int
var hm := PackedFloat32Array()
var chunk := 32
var body: StaticBody3D


func _init(n: RoadNet) -> void:
	net = n
	wd = n.wd
	nx = int((WData.X1 - WData.X0) / WData.CELL) + 1
	nz = int((WData.Z1 - WData.Z0) / WData.CELL) + 1


func height_at(x: float, z: float) -> float:
	var fx := clampf((x - WData.X0) / WData.CELL, 0.0, nx - 1.001)
	var fz := clampf((z - WData.Z0) / WData.CELL, 0.0, nz - 1.001)
	var ix := int(fx)
	var iz := int(fz)
	var tx := fx - ix
	var tz := fz - iz
	var a := hm[iz * nx + ix]
	var b := hm[iz * nx + ix + 1]
	var c := hm[(iz + 1) * nx + ix]
	var d := hm[(iz + 1) * nx + ix + 1]
	return lerpf(lerpf(a, b, tx), lerpf(c, d, tx), tz)


func build_heights() -> void:
	hm.resize(nx * nz)
	for iz in nz:
		var z := WData.Z0 + iz * WData.CELL
		for ix in nx:
			hm[iz * nx + ix] = wd.h(WData.X0 + ix * WData.CELL, z)
	# mark the vertices near any road
	var near := PackedByteArray()
	near.resize(nx * nz)
	var reach := 8
	for r in net.roads:
		for i in range(0, r.n, 2):
			var cx := int(round((r.px[i] - WData.X0) / WData.CELL))
			var cz := int(round((r.pz[i] - WData.Z0) / WData.CELL))
			for dz in range(-reach, reach + 1):
				var zz := cz + dz
				if zz < 0 or zz >= nz:
					continue
				for dx in range(-reach, reach + 1):
					var xx := cx + dx
					if xx >= 0 and xx < nx:
						near[zz * nx + xx] = 1
	for iz in nz:
		var z := WData.Z0 + iz * WData.CELL
		for ix in nx:
			if near[iz * nx + ix] == 0:
				continue
			var x := WData.X0 + ix * WData.CELL
			var q := net.nearest(x, z, 78.0)
			if q.is_empty():
				continue
			var r: RoadNet.Road = q.road
			var hn := hm[iz * nx + ix]
			var bench: float = q.y - 0.5 - absf(q.bank) * r.outer
			var inner := r.outer + 6.5
			var blend := clampf(absf(hn - bench) * 1.25, 12.0, 60.0)
			var w := smoothstep(inner + blend, inner, q.d)
			if q.bridge:
				# under a bridge the land stays natural, but never pokes through the deck
				if hn > bench - 1.2 and q.d < inner:
					hm[iz * nx + ix] = bench - 1.2
				continue
			hm[iz * nx + ix] = lerpf(hn, bench, w)
	for nm in net.junctions:
		var j: RoadNet.Junction = net.junctions[nm]
		var rad := j.radius + 7.0
		var c0 := int(floor((j.pos.x - rad - 60.0 - WData.X0) / WData.CELL))
		var c1 := int(ceil((j.pos.x + rad + 60.0 - WData.X0) / WData.CELL))
		var r0 := int(floor((j.pos.y - rad - 60.0 - WData.Z0) / WData.CELL))
		var r1 := int(ceil((j.pos.y + rad + 60.0 - WData.Z0) / WData.CELL))
		for iz in range(maxi(r0, 0), mini(r1, nz - 1) + 1):
			for ix in range(maxi(c0, 0), mini(c1, nx - 1) + 1):
				var x := WData.X0 + ix * WData.CELL
				var z := WData.Z0 + iz * WData.CELL
				var d := Vector2(x, z).distance_to(j.pos)
				var hn := hm[iz * nx + ix]
				var bench := j.y - 0.5
				var blend := clampf(absf(hn - bench) * 1.25, 12.0, 60.0)
				var w := smoothstep(rad + blend, rad, d)
				if w > 0.0:
					hm[iz * nx + ix] = lerpf(hn, bench, w)


func _nrm(ix: int, iz: int) -> Vector3:
	var x0 := maxi(ix - 1, 0)
	var x1 := mini(ix + 1, nx - 1)
	var z0 := maxi(iz - 1, 0)
	var z1 := mini(iz + 1, nz - 1)
	var dx := (hm[iz * nx + x1] - hm[iz * nx + x0]) / ((x1 - x0) * WData.CELL)
	var dz := (hm[z1 * nx + ix] - hm[z0 * nx + ix]) / ((z1 - z0) * WData.CELL)
	return Vector3(-dx, 1.0, -dz).normalized()


func build_mesh(parent: Node3D, mat: Material) -> void:
	var cxn := int(ceil(float(nx - 1) / chunk))
	var czn := int(ceil(float(nz - 1) / chunk))
	for cz in czn:
		for cx in cxn:
			var x0 := cx * chunk
			var z0 := cz * chunk
			var w := mini(chunk, nx - 1 - x0)
			var hgt := mini(chunk, nz - 1 - z0)
			if w <= 0 or hgt <= 0:
				continue
			var v := PackedVector3Array()
			var n := PackedVector3Array()
			var col := PackedColorArray()
			var idx := PackedInt32Array()
			var above := false
			for iz in range(z0, z0 + hgt + 1):
				for ix in range(x0, x0 + w + 1):
					var x := WData.X0 + ix * WData.CELL
					var z := WData.Z0 + iz * WData.CELL
					var y := hm[iz * nx + ix]
					if y > -17.0:
						above = true
					var nr := _nrm(ix, iz)
					v.append(Vector3(x, y, z))
					n.append(nr)
					col.append(_splat(x, y, z, nr))
			if not above:
				continue
			for iz in hgt:
				for ix in w:
					var a := iz * (w + 1) + ix
					var bq := a + 1
					var c := a + w + 1
					var d := c + 1
					idx.append(a); idx.append(bq); idx.append(d)
					idx.append(a); idx.append(d); idx.append(c)
			var arr := []
			arr.resize(Mesh.ARRAY_MAX)
			arr[Mesh.ARRAY_VERTEX] = v
			arr[Mesh.ARRAY_NORMAL] = n
			arr[Mesh.ARRAY_COLOR] = col
			arr[Mesh.ARRAY_INDEX] = idx
			var am := ArrayMesh.new()
			am.add_surface_from_arrays(Mesh.PRIMITIVE_TRIANGLES, arr)
			am.surface_set_material(0, mat)
			var mi := MeshInstance3D.new()
			mi.mesh = am
			mi.name = "terrain_%d_%d" % [cx, cz]
			mi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
			parent.add_child(mi)
	# collision: one height field for the whole map
	var sh := HeightMapShape3D.new()
	sh.map_width = nx
	sh.map_depth = nz
	sh.map_data = hm
	body = StaticBody3D.new()
	body.name = "col_terrain"
	body.set_meta("surface", "grass")
	var cs := CollisionShape3D.new()
	cs.shape = sh
	cs.scale = Vector3(WData.CELL, 1.0, WData.CELL)
	cs.position = Vector3((WData.X0 + WData.X1) * 0.5, 0.0, (WData.Z0 + WData.Z1) * 0.5)
	body.add_child(cs)
	parent.add_child(body)


# vertex colour = ground mix: r rock, g sand, b dry earth, a snow
func _splat(x: float, y: float, z: float, nr: Vector3) -> Color:
	var slope := 1.0 - nr.y
	var rock := smoothstep(0.13, 0.3, slope)
	var d := wd.coast_z(x) - z
	var sand := 1.0 - smoothstep(55.0, 130.0, d)
	sand = maxf(sand, smoothstep(-1400.0, -1700.0, x) * (1.0 - smoothstep(-760.0, -1000.0, z)))
	if y < 1.2:
		sand = 1.0
	var mtn := smoothstep(-830.0, -1400.0, z)
	var dry := clampf(0.45 * mtn + 0.25 * wd.n_mid.get_noise_2d(x * 2.0, z * 2.0) + 0.2 * smoothstep(1420.0, 1900.0, x), 0.0, 1.0)
	var snow := smoothstep(168.0, 200.0, y + 14.0 * wd.n_det.get_noise_2d(x, z)) * (1.0 - rock * 0.6)
	return Color(rock, sand, dry, snow)
