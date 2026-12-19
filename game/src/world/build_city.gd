class_name BuildCity
extends RefCounted
## Buildings: downtown blocks, shops, houses, factory sheds — placed along the roads without ever overlapping one.

var net: RoadNet
var wd: WData
var b: MeshBatch
var geo: Geo
var rng := RandomNumberGenerator.new()
var lots: Array = []            # placed footprints: {c:Vector2, ax:Vector2, hx:float, hz:float}
var reserved: Array = []        # {c:Vector2, r:float} circles kept free (masjids, parks, landmarks)
var tree_spots: Array = []      # {pos:Vector3, kind:String} garden and street trees wanted by buildings
var labels: Array = []          # {pos:Vector3, text:String, yaw:float, size:float, col:Color}

const WALLS := [Color(0.80, 0.76, 0.70), Color(0.70, 0.68, 0.66), Color(0.62, 0.50, 0.42), Color(0.84, 0.80, 0.72), Color(0.55, 0.57, 0.60), Color(0.74, 0.62, 0.50), Color(0.88, 0.86, 0.82)]
const GLASS := [Color(0.20, 0.30, 0.40), Color(0.16, 0.26, 0.30), Color(0.28, 0.33, 0.40), Color(0.12, 0.18, 0.28)]
const HOUSE := [Color(0.93, 0.90, 0.82), Color(0.86, 0.76, 0.62), Color(0.90, 0.84, 0.74), Color(0.78, 0.80, 0.82), Color(0.82, 0.66, 0.54), Color(0.95, 0.94, 0.90), Color(0.70, 0.76, 0.72)]
const ROOFS := [Color(0.62, 0.34, 0.25), Color(0.46, 0.30, 0.25), Color(0.36, 0.36, 0.38), Color(0.55, 0.42, 0.32)]
const SHOPS := ["Bismillah Bakery", "Zam-Zam Cafe", "Baraka Books", "Al-Amin Motors", "Noor Pharmacy", "Madina Spices", "Halaal Grill", "Sabr Hardware", "Iman Toys", "Salaam Sweets", "Tayyib Fresh", "Rahma Fabrics"]


func _init(n: RoadNet, batch: MeshBatch) -> void:
	net = n
	wd = n.wd
	b = batch
	geo = Geo.new(batch)
	rng.seed = 786


func reserve(c: Vector2, r: float) -> void:
	reserved.append({"c": c, "r": r})


func _free(c: Vector2, ax: Vector2, hx: float, hz: float, own_road: int) -> bool:
	for rz in reserved:
		if c.distance_to(rz.c) < rz.r + maxf(hx, hz):
			return false
	var az := Vector2(-ax.y, ax.x)
	# corners and edge mid points must be clear of every other road
	for sx: float in [-1.0, 0.0, 1.0]:
		for sz: float in [-1.0, 0.0, 1.0]:
			var p := c + ax * hx * sx + az * hz * sz
			var q := net.nearest(p.x, p.y, 30.0)
			if not q.is_empty():
				var r: RoadNet.Road = q.road
				if r.idx != own_road and q.d < r.outer + 1.0:
					return false
			var j := net.junction_at(p.x, p.y)
			if j != null:
				return false
			if wd.h(p.x, p.y) < 2.5:
				return false
	var rad := sqrt(hx * hx + hz * hz)
	for l in lots:
		if c.distance_to(l.c) > rad + sqrt(l.hx * l.hx + l.hz * l.hz):
			continue
		if _overlap(c, ax, hx, hz, l.c, l.ax, l.hx, l.hz):
			return false
	return true


func _overlap(c1: Vector2, a1: Vector2, hx1: float, hz1: float, c2: Vector2, a2: Vector2, hx2: float, hz2: float) -> bool:
	var axes := [a1, Vector2(-a1.y, a1.x), a2, Vector2(-a2.y, a2.x)]
	var d := c2 - c1
	for ax in axes:
		var r1: float = absf(ax.dot(a1)) * hx1 + absf(ax.dot(Vector2(-a1.y, a1.x))) * hz1
		var r2: float = absf(ax.dot(a2)) * hx2 + absf(ax.dot(Vector2(-a2.y, a2.x))) * hz2
		if absf(d.dot(ax)) > r1 + r2:
			return false
	return true


## Paved ground inside the downtown blocks so no bare grass shows between towers.
func block_floors() -> void:
	var xs := [-300.0, -150.0, 0.0, 150.0, 300.0]
	var zs := [150.0, 300.0, 450.0, 600.0]
	for i in 4:
		for j in 3:
			var x0: float = xs[i] + (9.9 if i == 2 else 7.5)
			var x1: float = xs[i + 1] - (9.9 if i + 1 == 2 else 7.5)
			var z0: float = zs[j] + (9.9 if j == 1 else 7.5)
			var z1: float = zs[j + 1] - (9.9 if j + 1 == 1 else 7.5)
			var c := Vector2((x0 + x1) * 0.5, (z0 + z1) * 0.5)
			var skip := false
			for rz in reserved:
				if c.distance_to(rz.c) < 30.0 and rz.r > 55.0:
					skip = true
			if skip:
				continue
			geo.slab("plaza", Vector3(c.x, 14.45, c.y), (x1 - x0) * 0.5, (z1 - z0) * 0.5, 0.0, Color(0.92, 0.92, 0.92))


## Walk along both sides of every tagged road and offer lots to `maker`.
func build() -> void:
	block_floors()
	for r in net.roads:
		if r.tag == "city" or r.type == "blvd":
			_along(r, "city")
		elif r.tag == "suburb" and r.type == "res":
			_along(r, "house")
		elif r.tag == "ind":
			_along(r, "shed")
		elif r.tag == "suburb" and r.type == "main":
			_along(r, "shop")


func _along(r: RoadNet.Road, kind: String) -> void:
	for side: float in [-1.0, 1.0]:
		var s := 6.0
		while s < r.length - 6.0:
			var w := 0.0
			var d := 0.0
			var setback := 0.0
			match kind:
				"city":
					w = rng.randf_range(22.0, 38.0); d = rng.randf_range(22.0, 30.0); setback = 0.6
				"shop":
					w = rng.randf_range(14.0, 22.0); d = 14.0; setback = 3.0
				"house":
					w = rng.randf_range(21.0, 27.0); d = rng.randf_range(24.0, 30.0); setback = 0.5
				"shed":
					w = rng.randf_range(38.0, 60.0); d = rng.randf_range(34.0, 50.0); setback = 9.0
			var sc := s + w * 0.5
			if sc + w * 0.5 > r.length - 4.0:
				break
			var i := 0
			while i < r.n - 2 and r.dist[i + 1] < sc:
				i += 1
			var edge: float = r.hw + (float(r.t.walk) if r.t.curb else 2.5) + setback
			var cen := r.at(i, side * (edge + d * 0.5))
			var tan := Vector2(r.tx[i], r.tz[i])
			var c2 := Vector2(cen.x, cen.z)
			# straightness: skip lots on tight bends
			var i2 := mini(i + int(w / 4.0), r.n - 1)
			var bend := absf(tan.angle_to(Vector2(r.tx[i2], r.tz[i2])))
			if bend < 0.35 and _free(c2, tan, w * 0.5 - 0.4, d * 0.5, r.idx):
				lots.append({"c": c2, "ax": tan, "hx": w * 0.5, "hz": d * 0.5})
				# front direction: towards the road
				var front := Vector2(-tan.y, tan.x) * -side
				var base_y: float = r.py[i] + (0.16 if r.t.curb else 0.0)
				match kind:
					"city": _city_building(c2, tan, front, w, d, base_y)
					"shop": _shop(c2, tan, front, w, d, base_y)
					"house": _house(c2, tan, front, w, d, base_y)
					"shed": _shed(c2, tan, front, w, d, base_y, false)
				s += w + (0.0 if kind == "city" else rng.randf_range(0.0, 3.0))
			else:
				s += 6.0


func _yaw(ax: Vector2) -> float:
	# yaw such that the box local +x runs along ax (x, z)
	return atan2(-ax.y, ax.x)


func _plinth(c: Vector2, ax: Vector2, w: float, d: float, y: float, mat: String = "plaza") -> void:
	geo.slab(mat, Vector3(c.x, y + 0.01, c.y), w * 0.5 + 0.5, d * 0.5 + 0.7, _yaw(ax))
	# skirt so the lot never floats above the land
	b.box("concrete", Vector3(c.x, y - 1.5, c.y), Vector3(w * 0.5 + 0.5, 1.5, d * 0.5 + 0.7), _yaw(ax), Color(0.8, 0.8, 0.8), Vector2.ZERO, false)


func _city_building(c: Vector2, ax: Vector2, front: Vector2, w: float, d: float, y: float) -> void:
	_plinth(c, ax, w, d, y)
	var core := c.distance_to(Vector2(0, 375))
	var tall := clampf(1.0 - core / 330.0, 0.0, 1.0)
	var floors := int(lerpf(3.0, 26.0, pow(tall, 1.4)) * rng.randf_range(0.6, 1.25)) + 2
	var glass := rng.randf() < 0.25 + tall * 0.5
	var h := floors * 3.5
	var yaw := _yaw(ax)
	var seed_ := rng.randf()
	var bw := w - rng.randf_range(0.6, 2.0)
	var bd := d - rng.randf_range(1.0, 4.0)
	var cc := c + front * ((d - bd) * 0.5 - 0.3)
	if glass:
		var col: Color = GLASS[rng.randi() % GLASS.size()]
		col.a = 0.0
		# podium + tower with a setback
		var ph := minf(h, 10.5)
		b.box("facade", Vector3(cc.x, y + ph * 0.5, cc.y), Vector3(bw * 0.5, ph * 0.5, bd * 0.5), yaw, Color(0.6, 0.6, 0.62, 0.25), Vector2(seed_, 1.0), true, "roof")
		if h > ph + 4.0:
			var inset := rng.randf_range(1.5, 4.0)
			b.box("facade", Vector3(cc.x, y + ph + (h - ph) * 0.5, cc.y), Vector3(bw * 0.5 - inset, (h - ph) * 0.5, bd * 0.5 - inset), yaw, col, Vector2(seed_, 0.0), true, "roof")
			_roof_kit(cc, yaw, bw * 0.5 - inset, bd * 0.5 - inset, y + h)
			if tall > 0.6 and rng.randf() < 0.5:
				# crown
				b.box("facade", Vector3(cc.x, y + h + 3.0, cc.y), Vector3(bw * 0.3, 3.0, bd * 0.3), yaw, col, Vector2(seed_, 0.0), true, "roof")
				geo.cyl("post", Vector3(cc.x, y + h + 6.0, cc.y), 0.18, 0.06, 9.0, 5)
	else:
		var col2: Color = WALLS[rng.randi() % WALLS.size()]
		col2.a = 0.25
		b.box("facade", Vector3(cc.x, y + h * 0.5, cc.y), Vector3(bw * 0.5, h * 0.5, bd * 0.5), yaw, col2, Vector2(seed_, 1.0), true, "roof")
		# parapet
		b.box("trim", Vector3(cc.x, y + h + 0.35, cc.y), Vector3(bw * 0.5 + 0.12, 0.35, bd * 0.5 + 0.12), yaw, Color(col2.r * 0.8, col2.g * 0.8, col2.b * 0.8), Vector2.ZERO, false)
		_roof_kit(cc, yaw, bw * 0.5, bd * 0.5, y + h)
	# a shop sign on some ground floors
	if rng.randf() < 0.3:
		var sp := cc + front * (bd * 0.5 + 0.12)
		labels.append({"pos": Vector3(sp.x, y + 3.05, sp.y), "text": SHOPS[rng.randi() % SHOPS.size()], "yaw": atan2(front.x, front.y), "size": 0.55, "col": Color(0.97, 0.96, 0.94)})


func _roof_kit(c: Vector2, yaw: float, hx: float, hz: float, y: float) -> void:
	# air-conditioning boxes and a lift room so roofs are not bare
	var n := rng.randi_range(1, 3)
	for k in n:
		var o := Vector2(rng.randf_range(-hx * 0.6, hx * 0.6), rng.randf_range(-hz * 0.6, hz * 0.6)).rotated(-yaw)
		var s := rng.randf_range(1.0, 2.4)
		b.box("trim", Vector3(c.x + o.x, y + s * 0.5, c.y + o.y), Vector3(s, s * 0.5, s * 0.8), yaw, Color(0.62, 0.63, 0.65), Vector2.ZERO)


func _shop(c: Vector2, ax: Vector2, front: Vector2, w: float, d: float, y: float) -> void:
	_plinth(c, ax, w, d, y)
	var yaw := _yaw(ax)
	var col: Color = HOUSE[rng.randi() % HOUSE.size()]
	col.a = 0.25
	var h := 7.0 if rng.randf() < 0.5 else 4.2
	b.box("facade", Vector3(c.x, y + h * 0.5, c.y), Vector3(w * 0.5 - 0.3, h * 0.5, d * 0.5 - 1.0), yaw, col, Vector2(rng.randf(), 1.0), true, "roof")
	# awning
	var ac := c + front * (d * 0.5 - 0.2)
	var acol: Color = [Color(0.09, 0.157, 0.235), Color(0.6, 0.15, 0.12), Color(0.12, 0.4, 0.32), Color(0.82, 0.71, 0.55)][rng.randi() % 4]
	b.box("trim", Vector3(ac.x, y + 3.25, ac.y), Vector3(w * 0.5 - 0.5, 0.08, 1.1), yaw, acol, Vector2.ZERO)
	var sp := c + front * (d * 0.5 - 0.85)
	labels.append({"pos": Vector3(sp.x, y + 3.75, sp.y), "text": SHOPS[rng.randi() % SHOPS.size()], "yaw": atan2(front.x, front.y), "size": 0.5, "col": Color(0.15, 0.15, 0.18)})


func _house(c: Vector2, ax: Vector2, front: Vector2, w: float, d: float, y: float) -> void:
	var yaw := _yaw(ax)
	var col: Color = HOUSE[rng.randi() % HOUSE.size()]
	col.a = 0.5
	var two := rng.randf() < 0.38
	var hx := rng.randf_range(5.5, 7.2)
	var hz := rng.randf_range(4.2, 5.4)
	var hc := c - front * 2.0 + ax * rng.randf_range(-2.0, 2.0)
	var gy: float = y - 0.1
	var h := 6.0 if two else 3.1
	var seed_ := rng.randf()
	# yard: paving up to the house and a low base
	b.box("concrete", Vector3(hc.x, gy - 0.6, hc.y), Vector3(hx + 0.4, 0.75, hz + 0.4), yaw, Color(0.75, 0.74, 0.72), Vector2.ZERO)
	b.box("facade", Vector3(hc.x, gy + 0.15 + h * 0.5, hc.y), Vector3(hx, h * 0.5, hz), yaw, col, Vector2(seed_, 0.0), false)
	var rc: Color = ROOFS[rng.randi() % ROOFS.size()]
	geo.hip_roof("rooftile", Vector3(hc.x, gy + 0.15 + h, hc.y), hx, hz, rng.randf_range(1.6, 2.3), yaw, 0.55, rc)
	# garage wing
	if rng.randf() < 0.7:
		var gc := hc + ax * (hx + 2.4) * (1.0 if rng.randf() < 0.5 else -1.0) + front * 0.6
		b.box("facade", Vector3(gc.x, gy + 0.15 + 1.4, gc.y), Vector3(2.6, 1.4, 3.2), yaw, Color(col.r, col.g, col.b, 0.75), Vector2(seed_, 0.0), false)
		geo.hip_roof("rooftile", Vector3(gc.x, gy + 0.15 + 2.8, gc.y), 2.6, 3.2, 1.0, yaw, 0.4, rc)
		var dp := gc + front * 3.23
		geo.panel("garagedoor", Vector3(dp.x, gy + 0.15 + 1.1, dp.y), 4.2, 2.2, atan2(front.x, front.y), false, Color(0.9, 0.9, 0.88))
		# driveway
		var dc := gc + front * (3.2 + (d * 0.5 - 3.8) * 0.5 + 1.0)
		geo.slab("plaza", Vector3(dc.x, gy + 0.03, dc.y), 2.4, (d * 0.5 - 2.0) * 0.5 + 1.2, yaw, Color(0.8, 0.78, 0.74))
	# front door
	var fd := hc + front * (hz + 0.03)
	geo.panel("door", Vector3(fd.x, gy + 0.15 + 1.05, fd.y), 1.0, 2.1, atan2(front.x, front.y), false, Color(0.45, 0.28, 0.18))
	# boundary wall along the street
	var wc := c + front * (d * 0.5 - 0.3)
	var wallcol := Color(0.86, 0.85, 0.82)
	for sgn: float in [-1.0, 1.0]:
		var seg := wc + ax * sgn * (w * 0.25 + 1.6)
		b.box("yardwall", Vector3(seg.x, gy + 0.9, seg.y), Vector3(w * 0.25 - 1.6, 0.95, 0.09), yaw, wallcol, Vector2.ZERO)
	# garden trees
	for k in rng.randi_range(1, 3):
		var tp := c + ax * rng.randf_range(-w * 0.42, w * 0.42) + front * rng.randf_range(-d * 0.45, d * 0.25)
		if tp.distance_to(hc) > hx + 3.0:
			tree_spots.append({"pos": Vector3(tp.x, gy, tp.y), "kind": ["jacaranda", "oak", "bush", "cypress"][rng.randi() % 4]})


func _shed(c: Vector2, ax: Vector2, front: Vector2, w: float, d: float, y: float, glydex: bool) -> void:
	var yaw := _yaw(ax)
	var cols := [Color(0.72, 0.74, 0.76), Color(0.60, 0.66, 0.70), Color(0.80, 0.78, 0.72), Color(0.55, 0.60, 0.56)]
	var col: Color = cols[rng.randi() % cols.size()]
	if glydex:
		col = Color(0.95, 0.94, 0.91)
	col.a = 0.75
	var h := rng.randf_range(7.5, 10.5)
	var hx := w * 0.5 - 2.0
	var hz := d * 0.5 - 6.0
	var bc := c - front * 4.0
	var gy := y - 0.05
	# apron in front
	geo.slab("plaza", Vector3(c.x, gy + 0.02, c.y), w * 0.5, d * 0.5, yaw, Color(0.72, 0.72, 0.72))
	b.box("concrete", Vector3(c.x, gy - 1.5, c.y), Vector3(w * 0.5, 1.5, d * 0.5), yaw, Color(0.8, 0.8, 0.8), Vector2.ZERO, false)
	b.box("facade", Vector3(bc.x, gy + h * 0.5, bc.y), Vector3(hx, h * 0.5, hz), yaw, col, Vector2(rng.randf(), 0.0), false)
	geo.hip_roof("roofmetal", Vector3(bc.x, gy + h, bc.y), hx, hz, 1.6, yaw, 0.3, Color(0.6, 0.62, 0.65))
	# roller doors
	var n := int(w / 14.0)
	for k in n:
		var off := (k - (n - 1) * 0.5) * 11.0
		var dp := bc + front * (hz + 0.04) + ax * off
		geo.panel("garagedoor", Vector3(dp.x, gy + 2.4, dp.y), 5.2, 4.8, atan2(front.x, front.y), false, Color(0.09, 0.157, 0.235) if glydex else Color(0.5, 0.52, 0.55))
	if glydex:
		# gold band and the sign
		var bp := bc + front * (hz + 0.05)
		geo.panel("gold", Vector3(bp.x, gy + h - 1.3, bp.y), hx * 2.0, 0.35, atan2(front.x, front.y), false)
		geo.panel("logo", Vector3(bp.x, gy + h - 3.4, bp.y) + Vector3(front.x, 0, front.y) * 0.03, 12.0, 4.52, atan2(front.x, front.y), false)
