class_name BuildPlaces
extends RefCounted
## Landmarks: the masjids, the Glyde-X showroom and factory, the raceway, the lighthouse, street lamps, signs.

var net: RoadNet
var wd: WData
var b: MeshBatch
var geo: Geo
var city: BuildCity
var nature: BuildNature
var terrain: BuildTerrain
var rng := RandomNumberGenerator.new()
var masjids: Array = []            # {name, pos:Vector3, radius}
var lamp_heads: Array = []         # Vector3 world positions of lamp lights (for night light pools)

const NAVY := Color(0.09, 0.157, 0.235)
const GOLD := Color(0.816, 0.706, 0.549)
const OFFWHITE := Color(0.97, 0.965, 0.94)
const STONE := Color(0.93, 0.91, 0.86)


func _init(n: RoadNet, batch: MeshBatch, c: BuildCity, nat: BuildNature, t: BuildTerrain) -> void:
	net = n
	wd = n.wd
	b = batch
	geo = Geo.new(batch)
	city = c
	nature = nat
	terrain = t
	rng.seed = 99


func reserve_all() -> void:
	city.reserve(Vector2(75, 375), 62.0)        # Grand Masjid block
	city.reserve(Vector2(-75, 375), 50.0)       # Glyde-X showroom
	city.reserve(Vector2(-225, 525), 62.0)      # city park
	city.reserve(Vector2(-470, -235), 44.0)     # Masjid An-Noor
	city.reserve(Vector2(500, -45), 60.0)       # Glyde-X factory
	for rz in city.reserved:
		nature.blocked.append({"c": rz.c, "r": rz.r - 4.0})
	nature.blocked.append({"c": Vector2(-1640, 130), "r": 26.0})
	nature.blocked.append({"c": Vector2(-380, 1352), "r": 30.0})
	nature.blocked.append({"c": Vector2(310, 1445), "r": 14.0})
	nature.blocked.append({"c": Vector2(-720, 820), "r": 330.0})


func _gy(x: float, z: float) -> float:
	return terrain.height_at(x, z)


func _platform(c: Vector2, hx: float, hz: float, y: float, mat: String = "plaza", col: Color = Color.WHITE) -> void:
	b.box("stone", Vector3(c.x, y - 1.4, c.y), Vector3(hx, 1.4, hz), 0.0, Color(0.82, 0.8, 0.76), Vector2.ZERO, false)
	geo.slab(mat, Vector3(c.x, y + 0.005, c.y), hx, hz, 0.0, col)


# ---------------------------------------------------------------- masjid

func _finial(top: Vector3, s: float) -> void:
	geo.cyl("goldm", top, 0.07 * s, 0.03 * s, 1.5 * s, 5, Color.WHITE, false)
	geo.lathe("goldm", top + Vector3(0, 0.35 * s, 0), [Vector2(0.001, 0.0), Vector2(0.2 * s, 0.2 * s), Vector2(0.001, 0.4 * s)], 6)
	geo.panel("crescent", top + Vector3(0, 1.75 * s, 0), 0.9 * s, 0.9 * s, PI * 0.5, true)


func _minaret(base: Vector3, h: float, s: float, dome_mat: String) -> void:
	# square foot, eight-sided shaft, two balconies, lantern, small dome, crescent
	b.box("stone", base + Vector3(0, h * 0.09, 0), Vector3(1.5 * s, h * 0.09, 1.5 * s), 0.0, STONE, Vector2.ZERO)
	var y0 := h * 0.18
	geo.lathe("stone", base, [Vector2(1.25 * s, y0), Vector2(1.1 * s, h * 0.6)], 8, STONE)
	geo.lathe("stone", base, [Vector2(1.1 * s, h * 0.6), Vector2(1.85 * s, h * 0.63), Vector2(1.85 * s, h * 0.655), Vector2(0.95 * s, h * 0.655)], 8, STONE)
	geo.lathe("lattice", base, [Vector2(1.8 * s, h * 0.655), Vector2(1.8 * s, h * 0.685)], 8)
	geo.lathe("stone", base, [Vector2(0.95 * s, h * 0.655), Vector2(0.85 * s, h * 0.82)], 8, STONE)
	geo.lathe("stone", base, [Vector2(0.85 * s, h * 0.82), Vector2(1.4 * s, h * 0.84), Vector2(1.4 * s, h * 0.855), Vector2(0.7 * s, h * 0.855)], 8, STONE)
	geo.lathe("glowgreen", base, [Vector2(1.42 * s, h * 0.626), Vector2(1.42 * s, h * 0.634)], 8)
	geo.lathe("lattice", base, [Vector2(0.7 * s, h * 0.855), Vector2(0.7 * s, h * 0.92)], 8)
	geo.lathe("stone", base, [Vector2(0.95 * s, h * 0.92), Vector2(0.95 * s, h * 0.935)], 8, STONE)
	geo.dome(dome_mat, base + Vector3(0, h * 0.935, 0), 0.9 * s, 1.25, 0.12, 10)
	_finial(base + Vector3(0, h * 0.935 + 0.9 * s * 1.4, 0), 0.75 * s)


func masjid(nm: String, c: Vector2, s: float, minarets: int, dome_mat: String, courtyard: bool) -> void:
	# Front (entrance) faces south (+z); the qibla wall is on the north side, as it is in South Africa.
	var y := _gy(c.x, c.y) + 0.5
	var hx := 15.0 * s
	var hz := 11.0 * s
	var wh := 9.0 * s
	var pad_z := hz + (17.0 * s if courtyard else 5.0 * s)
	_platform(Vector2(c.x, c.y + (pad_z - hz) * 0.5 - 2.0 * s), hx + 7.0 * s, (pad_z + hz) * 0.5 + 4.0 * s, y)
	var hall := Vector3(c.x, y, c.y - 2.0 * s)
	b.box("stone", hall + Vector3(0, wh * 0.5, 0), Vector3(hx, wh * 0.5, hz), 0.0, STONE, Vector2.ZERO, true)
	# cornice and a patterned band
	b.box("stone", hall + Vector3(0, wh + 0.3, 0), Vector3(hx + 0.3, 0.3, hz + 0.3), 0.0, Color(0.86, 0.83, 0.76), Vector2.ZERO)
	for face in 4:
		var yaw := face * PI * 0.5
		var half := hz if face % 2 == 0 else hx
		var wide := hx if face % 2 == 0 else hz
		var nrm := Vector3(sin(yaw), 0, cos(yaw))
		geo.panel("girih", hall + nrm * (half + 0.03) + Vector3(0, wh - 1.0 * s, 0), wide * 2.0, 1.1 * s, yaw, false, Color.WHITE, Rect2(0, 0, wide * 2.0 / (1.1 * s), 1))
		# arched windows
		var n := int(wide * 2.0 / (4.2 * s))
		for k in n:
			var off := (k - (n - 1) * 0.5) * (wide * 2.0 / n)
			if face == 0 and absf(off) < 4.5 * s:
				continue
			var ax := Vector3(cos(yaw), 0, -sin(yaw))
			var foot := hall + nrm * half + ax * off + Vector3(0, 1.3 * s, 0)
			geo.arch("goldm", foot - Vector3(0, 0.12 * s, 0), 2.15 * s, 5.0 * s, yaw, Color.WHITE, 0.03)
			geo.arch("window", foot, 1.8 * s, 4.7 * s, yaw, Color.WHITE, 0.06)
	# entrance portal
	var portal := hall + Vector3(0, 0, hz + 1.0 * s)
	b.box("stone", portal + Vector3(0, wh * 0.68, 0), Vector3(4.6 * s, wh * 0.68, 1.0 * s), 0.0, Color(0.96, 0.94, 0.9), Vector2.ZERO)
	geo.arch("goldm", portal + Vector3(0, 0, 1.0 * s), 6.2 * s, wh * 1.2, 0.0, Color.WHITE, 0.03)
	geo.arch("girih", portal + Vector3(0, 0, 1.0 * s), 5.7 * s, wh * 1.15, 0.0, Color.WHITE, 0.06)
	geo.arch("door", portal + Vector3(0, 0, 1.0 * s), 3.0 * s, 4.4 * s, 0.0, Color(0.32, 0.2, 0.12), 0.09)
	# main dome on a drum, four little domes
	var drum_r := 6.6 * s
	geo.lathe("stone", hall + Vector3(0, wh + 0.6, 0), [Vector2(drum_r + 0.5 * s, 0.0), Vector2(drum_r + 0.5 * s, 0.6 * s), Vector2(drum_r, 0.6 * s), Vector2(drum_r, 3.0 * s)], 16, STONE)
	geo.lathe("window", hall + Vector3(0, wh + 0.6 + 1.1 * s, 0), [Vector2(drum_r + 0.02, 0.0), Vector2(drum_r + 0.02, 1.4 * s)], 16)
	geo.dome(dome_mat, hall + Vector3(0, wh + 0.6 + 3.0 * s, 0), drum_r, 1.05, 0.1, 24)
	_finial(hall + Vector3(0, wh + 0.6 + 3.0 * s + drum_r * 1.2, 0), 1.6 * s)
	for sx: float in [-1.0, 1.0]:
		for sz: float in [-1.0, 1.0]:
			var dc := hall + Vector3(sx * (hx - 3.2 * s), wh + 0.6, sz * (hz - 3.2 * s))
			geo.lathe("stone", dc, [Vector2(2.3 * s, 0.0), Vector2(2.3 * s, 0.9 * s)], 10, STONE)
			geo.dome(dome_mat, dc + Vector3(0, 0.9 * s, 0), 2.2 * s, 1.0, 0.08, 12)
	# minarets
	var mh := (30.0 if minarets >= 4 else 24.0) * s
	var spots := [Vector3(-hx - 1.2 * s, 0, hz + 0.5 * s), Vector3(hx + 1.2 * s, 0, hz + 0.5 * s), Vector3(-hx - 1.2 * s, 0, -hz - 0.5 * s), Vector3(hx + 1.2 * s, 0, -hz - 0.5 * s)]
	for k in mini(minarets, 4):
		_minaret(hall + spots[k], mh, s, dome_mat)
	if courtyard:
		# open court with an arcade and a wudu fountain pavilion
		var cz := hall.z + hz + 13.0 * s
		var cc := Vector3(c.x, y, cz)
		for sx2: float in [-1.0, 1.0]:
			var wallc := cc + Vector3(sx2 * (hx + 1.0 * s), 2.6 * s, 0)
			b.box("stone", wallc, Vector3(0.45 * s, 2.6 * s, 11.0 * s), 0.0, STONE, Vector2.ZERO)
			for k in 5:
				var az := (k - 2) * 4.2 * s
				geo.arch("window", cc + Vector3(sx2 * (hx + 1.0 * s) - sx2 * 0.45 * s, 0.2, az), 2.6 * s, 4.2 * s, -sx2 * PI * 0.5, Color(0.5, 0.5, 0.5), 0.03)
		for k in 8:
			var a := TAU * k / 8.0
			geo.cyl("stone", cc + Vector3(cos(a) * 2.6 * s, 0, sin(a) * 2.6 * s), 0.22 * s, 0.2 * s, 3.0 * s, 6, STONE, false)
		geo.lathe("stone", cc + Vector3(0, 3.0 * s, 0), [Vector2(3.2 * s, 0.0), Vector2(3.2 * s, 0.45 * s), Vector2(2.4 * s, 0.45 * s)], 8, STONE)
		geo.dome(dome_mat, cc + Vector3(0, 3.45 * s, 0), 2.4 * s, 0.9, 0.06, 12)
		geo.cyl("stone", cc, 1.3 * s, 1.3 * s, 0.7 * s, 8, Color(0.8, 0.86, 0.88))
		# cypress trees framing the court
		for sx3: float in [-1.0, 1.0]:
			for k in 4:
				nature.add("cypress", Vector3(c.x + sx3 * (hx + 4.5 * s), y, cz - 9.0 * s + k * 6.0 * s), 1.2)
	else:
		for sx4: float in [-1.0, 1.0]:
			nature.add("palm", Vector3(c.x + sx4 * (hx + 4.0 * s), y, hall.z + hz + 3.0 * s), 1.0)
	city.labels.append({"pos": portal + Vector3(0, wh * 1.36 + 0.5 * s, 1.05 * s), "text": nm.to_upper(), "yaw": 0.0, "size": 0.9 * s, "col": Color(0.52, 0.42, 0.24)})
	masjids.append({"name": nm, "pos": Vector3(c.x, y, c.y), "radius": 95.0 * maxf(s, 0.7)})


# ---------------------------------------------------------------- Glyde-X

func showroom(c: Vector2) -> void:
	var y := _gy(c.x, c.y) + 0.5
	_platform(c, 42.0, 42.0, y)
	var bc := Vector3(c.x, y, c.y + 4.0)
	# glass hall under a floating navy roof with a gold edge
	b.box("facade", bc + Vector3(0, 4.0, 0), Vector3(26.0, 4.0, 15.0), 0.0, Color(0.18, 0.26, 0.34, 0.0), Vector2(0.37, 0.0), false)
	b.box("navy", bc + Vector3(0, 8.6, 0), Vector3(29.0, 0.6, 18.0), 0.0, NAVY, Vector2.ZERO)
	b.box("goldm", bc + Vector3(0, 7.9, 0), Vector3(29.1, 0.1, 18.1), 0.0, GOLD, Vector2.ZERO, false)
	# the name board: navy logo on an off-white board, as the brand rules ask
	for yaw: float in [0.0, PI]:
		var nrm := Vector3(sin(yaw), 0, cos(yaw))
		b.box("offwhite", bc + nrm * 18.05 + Vector3(0, 11.4, 0), Vector3(5.6, 2.2, 0.25), 0.0, OFFWHITE, Vector2.ZERO)
		geo.panel("logo", bc + nrm * 18.32 + Vector3(0, 11.4, 0), 10.4, 3.92, yaw, false)
	# totem by the road
	var tp := Vector3(c.x + 34.0, y, c.y + 36.0)
	b.box("navy", tp + Vector3(0, 5.0, 0), Vector3(1.6, 5.0, 0.35), 0.0, NAVY, Vector2.ZERO)
	geo.panel("logo", tp + Vector3(0, 8.2, 0.37), 3.0, 1.13, 0.0, false)
	geo.panel("logo", tp + Vector3(0, 8.2, -0.37), 3.0, 1.13, PI, false)
	city.labels.append({"pos": tp + Vector3(0, 6.6, 0.37), "text": "SHOWROOM", "yaw": 0.0, "size": 0.5, "col": GOLD})
	city.labels.append({"pos": tp + Vector3(0, 5.9, 0.37), "text": "Comfort in Motion", "yaw": 0.0, "size": 0.3, "col": Color(1, 1, 1)})
	for k in 6:
		nature.add("palm", Vector3(c.x - 36.0 + k * 14.4, y, c.y + 37.0), 0.95)


func factory(c: Vector2) -> void:
	var y := _gy(c.x, c.y) + 0.4
	city._shed(c, Vector2(1, 0), Vector2(0, -1), 96.0, 70.0, y, true)
	city.labels.append({"pos": Vector3(c.x, y + 3.2, c.y - 33.0), "text": "FACTORY · UNIT 1B LOUIS INDUSTRIAL RD", "yaw": PI, "size": 0.7, "col": NAVY})


# ---------------------------------------------------------------- raceway

func raceway() -> void:
	var idx := -1
	for r in net.roads:
		if r.a == "T1" and r.b == "T0":
			idx = r.idx
	if idx < 0:
		return
	var r: RoadNet.Road = net.roads[idx]
	# the long straight is the end of this edge (running east along z ~ 1025)
	var gi := r.n - 26
	var p := r.pos(gi)
	var yaw := atan2(r.tx[gi], r.tz[gi])
	var rt := r.right(gi)
	# start gantry
	for sd: float in [-1.0, 1.0]:
		var foot := p + rt * sd * (r.hw + 2.2)
		b.box("navy", foot + Vector3(0, 3.6, 0), Vector3(0.45, 3.6, 0.45), yaw, NAVY, Vector2.ZERO)
	b.box("navy", p + Vector3(0, 7.6, 0), Vector3(0.8, 0.9, r.hw + 2.7), atan2(rt.x, rt.z), NAVY, Vector2.ZERO)
	var fwd := Vector3(r.tx[gi], 0, r.tz[gi])
	geo.panel("banner", p + Vector3(0, 7.6, 0) - fwd * 0.82, (r.hw + 2.5) * 2.0, 1.5, atan2(-fwd.x, -fwd.z), false)
	geo.panel("banner", p + Vector3(0, 7.6, 0) + fwd * 0.82, (r.hw + 2.5) * 2.0, 1.5, atan2(fwd.x, fwd.z), false)
	# chequered line
	geo.slab("chequer", p + Vector3(0, 0.02, 0), 0.9, r.hw, atan2(rt.x, rt.z))
	# pit building and grandstand either side of the straight
	var mid := r.pos(gi - 12)
	var pit := mid + rt * (r.hw + 22.0)
	b.box("facade", pit + Vector3(0, 3.6, 0), Vector3(7.0, 3.6, 40.0), yaw, Color(0.9, 0.9, 0.88, 0.25), Vector2(0.21, 0.0), true, "roof")
	b.box("navy", pit + Vector3(0, 7.5, 0), Vector3(8.0, 0.3, 41.0), yaw, NAVY, Vector2.ZERO)
	var gs := mid - rt * (r.hw + 20.0)
	for k in 7:
		b.box("concrete", gs - rt * (k * 1.6) + Vector3(0, 0.6 + k * 0.55, 0), Vector3(0.8, 0.6 + k * 0.55, 44.0), yaw, Color(0.78, 0.78, 0.8), Vector2.ZERO)
	b.box("navy", gs - rt * 5.5 + Vector3(0, 10.5, 0), Vector3(7.5, 0.2, 45.0), yaw, NAVY, Vector2.ZERO)
	for k in 6:
		var pp := gs - rt * 11.5 + fwd * ((k - 2.5) * 17.0)
		geo.cyl("post", pp, 0.2, 0.2, 10.4, 6)
	city.labels.append({"pos": pit + Vector3(0, 8.6, 0) - rt * 8.05, "text": "GLYDE-X RACEWAY", "yaw": atan2(-rt.x, -rt.z), "size": 1.6, "col": GOLD})
	# tyre walls and boards on the outside of the bends
	for rr in net.roads:
		if rr.tag != "circuit":
			continue
		for i in range(4, rr.n - 4, 2):
			var curv := absf(rr.bank[i])
			if curv > 0.02:
				var sd2 := -signf(rr.bank[i])
				var q := rr.at(i, sd2 * (rr.hw + 12.0))
				b.box("tyres", Vector3(q.x, q.y - 0.45, q.z), Vector3(0.4, 0.5, 1.95), atan2(rr.tx[i], rr.tz[i]), Color(0.12, 0.12, 0.13) if (i / 2) % 2 == 0 else Color(0.82, 0.71, 0.55), Vector2.ZERO)


# ---------------------------------------------------------------- small things

func lighthouse(c: Vector2) -> void:
	var y := _gy(c.x, c.y)
	var base := Vector3(c.x, y - 0.5, c.y)
	geo.lathe("stone", base, [Vector2(4.6, 0.0), Vector2(4.6, 1.6), Vector2(3.4, 1.6), Vector2(2.2, 22.0), Vector2(3.0, 22.4), Vector2(3.0, 22.9), Vector2(1.9, 22.9)], 14, Color(0.96, 0.96, 0.94))
	geo.lathe("navy", base, [Vector2(3.05, 6.0), Vector2(2.72, 11.0)], 14, NAVY)
	geo.lathe("lampglow", base, [Vector2(1.7, 22.9), Vector2(1.7, 25.4)], 10)
	geo.lathe("navy", base, [Vector2(2.2, 25.4), Vector2(0.001, 27.4)], 10, NAVY)


func summit(c: Vector2) -> void:
	var y := _gy(c.x + 16.0, c.y) + 0.2
	var pc := Vector3(c.x + 20.0, y, c.y)
	# a small open prayer pavilion at the top of the pass
	for sx: float in [-1.0, 1.0]:
		for sz: float in [-1.0, 1.0]:
			geo.cyl("stone", pc + Vector3(sx * 2.4, 0, sz * 2.4), 0.3, 0.26, 3.4, 8, STONE, false)
	b.box("stone", pc + Vector3(0, 3.7, 0), Vector3(3.1, 0.3, 3.1), 0.0, STONE, Vector2.ZERO)
	geo.dome("dome_gold", pc + Vector3(0, 4.0, 0), 2.4, 1.0, 0.08, 14)
	_finial(pc + Vector3(0, 4.0 + 2.9, 0), 0.7)
	b.box("stone", pc + Vector3(0, -0.6, 0), Vector3(4.2, 0.7, 4.2), 0.0, Color(0.8, 0.78, 0.74), Vector2.ZERO)
	city.labels.append({"pos": pc + Vector3(0, 3.7, 3.12), "text": "SUMMIT MUSALLAH", "yaw": 0.0, "size": 0.32, "col": Color(0.5, 0.4, 0.22)})


func lamps(list: Array) -> void:
	for l in list:
		var p: Vector3 = l.pos
		var d: Vector3 = l.dir
		var tall := 9.5 if l.kind == "hwy" else 7.2
		geo.cyl("post", p, 0.11, 0.07, tall, 5, Color.WHITE, false)
		var arm := p + Vector3(0, tall, 0) + d * 1.1
		b.box("post", p + Vector3(0, tall, 0) + d * 0.55, Vector3(0.05, 0.05, 0.6), atan2(d.x, d.z), Color.WHITE, Vector2.ZERO)
		b.box("lampglow", arm + Vector3(0, -0.08, 0), Vector3(0.16, 0.06, 0.42), atan2(d.x, d.z), Color.WHITE, Vector2.ZERO)
		lamp_heads.append(arm + d * 0.4)


func billboards() -> void:
	var picks := [["RN", "RNE", 0.55, 1], ["RNE", "RE", 0.4, -1], ["RE", "RSE", 0.6, 1], ["RS", "RSW", 0.3, -1], ["RSW", "RW", 0.5, 1], ["RW", "RNW", 0.45, -1],
		["RNW", "RN", 0.5, 1], ["DN", "DM", 0.5, 1], ["DM", "DS", 0.55, -1], ["C23", "RS", 0.5, 1], ["C41", "RE", 0.75, -1], ["NA2", "RN", 0.5, 1], ["RE", "F1", 0.5, 1], ["RSE", "RS", 0.85, -1]]
	var n := 0
	for pk in picks:
		for r in net.roads:
			if not ((r.a == pk[0] and r.b == pk[1]) or (r.a == pk[1] and r.b == pk[0])):
				continue
			var i := int(r.n * float(pk[2]))
			if r.bridge[i] == 1:
				continue
			var sd: float = pk[3]
			var q := r.at(i, sd * (r.hw + 13.0))
			var gy := _gy(q.x, q.z)
			var yaw := atan2(-r.tx[i], -r.tz[i])
			var ax := Vector3(cos(yaw), 0, -sin(yaw))
			for s2: float in [-1.0, 1.0]:
				geo.cyl("post", Vector3(q.x, gy - 1.0, q.z) + ax * s2 * 3.6, 0.22, 0.2, 7.5, 6, Color.WHITE, false)
			var mat := "bb%d" % (n % 6 + 1)
			var cpos := Vector3(q.x, gy + 9.0, q.z)
			b.box("post", cpos, Vector3(6.3, 3.2, 0.18), yaw, Color.WHITE, Vector2.ZERO)
			geo.panel(mat, cpos + Vector3(sin(yaw), 0, cos(yaw)) * 0.2, 12.0, 6.0, yaw, false)
			geo.panel(mat, cpos - Vector3(sin(yaw), 0, cos(yaw)) * 0.2, 12.0, 6.0, yaw + PI, false)
			n += 1


func city_park(c: Vector2) -> void:
	var y := _gy(c.x, c.y) + 0.5
	b.box("stone", Vector3(c.x, y - 1.4, c.y), Vector3(60.0, 1.4, 60.0), 0.0, Color(0.82, 0.8, 0.76), Vector2.ZERO, false)
	var g := b.grp("lawn", c.x, c.y)
	var col := Color(0.0, 0.0, 0.05, 0.0)
	b.quad(g, Vector3(c.x - 60, y, c.y - 60), Vector3(c.x + 60, y, c.y - 60), Vector3(c.x + 60, y, c.y + 60), Vector3(c.x - 60, y, c.y + 60), Vector2.ZERO, Vector2.ZERO, Vector2.ZERO, Vector2.ZERO, col)
	# cross paths and a round fountain basin (water only, no figures)
	geo.slab("plaza", Vector3(c.x, y + 0.02, c.y), 60.0, 2.2, 0.0)
	geo.slab("plaza", Vector3(c.x, y + 0.02, c.y), 2.2, 60.0, 0.0)
	geo.lathe("stone", Vector3(c.x, y, c.y), [Vector2(7.0, 0.0), Vector2(7.0, 0.7), Vector2(6.4, 0.7), Vector2(6.4, 0.35)], 20, STONE)
	geo.lathe("poolwater", Vector3(c.x, y + 0.45, c.y), [Vector2(6.4, 0.0), Vector2(0.001, 0.0)], 20)
	geo.cyl("stone", Vector3(c.x, y, c.y), 0.9, 0.6, 1.8, 10, STONE)
	for k in 46:
		var px := c.x + rng.randf_range(-55, 55)
		var pz := c.y + rng.randf_range(-55, 55)
		if absf(px - c.x) < 5.0 or absf(pz - c.y) < 5.0 or Vector2(px - c.x, pz - c.y).length() < 11.0:
			continue
		nature.add(["jacaranda", "oak", "oak", "cypress", "bush", "palm"][rng.randi() % 6], Vector3(px, y, pz))
