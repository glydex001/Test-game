class_name WData
extends RefCounted
## World definition: the terrain height function, the regions, and the road graph of "Glyde Bay".
## x = east, z = south, y = up. Everything in metres. Sea level is y = 0.

const SEA := 0.0
const X0 := -2300.0
const X1 := 2300.0
const Z0 := -2300.0
const Z1 := 1900.0
const CELL := 10.0

enum Reg { SEA, BEACH, PLAIN, CITY, SUBURB, INDUSTRIAL, FARM, DESERT, MOUNTAIN, CIRCUIT }

# Road types. hw = half width of the tarmac, mark = line-marking style used by the road shader.
const RT := {
	"hwy": {"hw": 8.4, "mark": 2.0, "curb": false, "walk": 0.0, "rail": true, "speed": 36.0, "step": 5.0, "bank": 1.0, "lanes": 2},
	"main": {"hw": 6.6, "mark": 1.0, "curb": false, "walk": 0.0, "rail": false, "speed": 25.0, "step": 4.0, "bank": 0.5, "lanes": 2},
	"blvd": {"hw": 6.6, "mark": 1.0, "curb": true, "walk": 3.4, "rail": false, "speed": 19.0, "step": 4.0, "bank": 0.0, "lanes": 2},
	"street": {"hw": 4.6, "mark": 0.0, "curb": true, "walk": 3.0, "rail": false, "speed": 15.0, "step": 4.0, "bank": 0.0, "lanes": 1},
	"res": {"hw": 3.9, "mark": 0.0, "curb": true, "walk": 2.0, "rail": false, "speed": 12.0, "step": 4.0, "bank": 0.0, "lanes": 1},
	"mount": {"hw": 4.5, "mark": 3.0, "curb": false, "walk": 0.0, "rail": true, "speed": 20.0, "step": 4.0, "bank": 0.7, "lanes": 1},
	"dirt": {"hw": 3.6, "mark": 6.0, "curb": false, "walk": 0.0, "rail": false, "speed": 17.0, "step": 4.0, "bank": 0.4, "lanes": 1},
	"track": {"hw": 7.0, "mark": 4.0, "curb": false, "walk": 0.0, "rail": false, "speed": 40.0, "step": 4.0, "bank": 0.8, "lanes": 2},
}

var n_lo := FastNoiseLite.new()
var n_mid := FastNoiseLite.new()
var n_ridge := FastNoiseLite.new()
var n_dune := FastNoiseLite.new()
var n_det := FastNoiseLite.new()

var river := PackedVector2Array([
	Vector2(905, -2300), Vector2(880, -1500), Vector2(850, -1250), Vector2(820, -900), Vector2(790, -400),
	Vector2(800, 0), Vector2(830, 400), Vector2(785, 800), Vector2(800, 1150), Vector2(805, 1320), Vector2(810, 1700)])

var nodes: Dictionary = {}   # name -> Vector2(x, z)
var edges: Array = []        # each: {a, b, type, via:PackedVector2Array, tag}
var places: Dictionary = {}  # name -> {pos:Vector2, ...} points of interest

# flat pads: Vector4(x, z, radius, height) — areas forced level (city, circuit, big sites)
var pads: Array[Vector4] = []


func _init() -> void:
	_noise(n_lo, 11, 0.0011, 3)
	_noise(n_mid, 23, 0.0026, 4)
	_noise(n_ridge, 37, 0.0017, 4)
	_noise(n_dune, 41, 0.006, 2)
	_noise(n_det, 53, 0.02, 2)
	_define_graph()


func _noise(n: FastNoiseLite, seed_: int, freq: float, oct: int) -> void:
	n.seed = seed_
	n.noise_type = FastNoiseLite.TYPE_SIMPLEX
	n.frequency = freq
	n.fractal_type = FastNoiseLite.FRACTAL_FBM
	n.fractal_octaves = oct


func coast_z(x: float) -> float:
	return 1400.0 + 60.0 * sin(x / 700.0 + 1.0) + 30.0 * sin(x / 230.0)


func river_dist(x: float, z: float) -> float:
	if x < 560.0 or x > 1150.0:
		return 999.0
	var best := 1e9
	var p := Vector2(x, z)
	for i in river.size() - 1:
		var a := river[i]
		var b := river[i + 1]
		var ab := b - a
		var t := clampf((p - a).dot(ab) / ab.length_squared(), 0.0, 1.0)
		var d := p.distance_squared_to(a + ab * t)
		if d < best:
			best = d
	return sqrt(best)


## 0..1 — how much of a river / gorge there is at this spot
func river_mask(x: float, z: float) -> float:
	var dr := river_dist(x, z)
	if dr > 200.0:
		return 0.0
	var w := 20.0 + 26.0 * smoothstep(-700.0, 900.0, z) + 90.0 * smoothstep(1120.0, 1330.0, z)
	return smoothstep(w * 2.3, w * 0.55, dr)


## Natural ground height with no river and no flat pads.
func h_land(x: float, z: float) -> float:
	var d := coast_z(x) - z
	if d < 0.0:
		return maxf(-18.0, d * 0.075)
	var plain := 12.5 + 3.0 * n_lo.get_noise_2d(x, z) + 0.5 * n_det.get_noise_2d(x, z)
	var h := lerpf(3.4 * smoothstep(0.0, 48.0, d), plain, smoothstep(48.0, 250.0, d))
	# mountains in the north
	var m := smoothstep(-830.0, -2000.0, z)
	if m > 0.0:
		var ridge := 1.0 - absf(n_ridge.get_noise_2d(x, z))
		var crag := 1.0 - absf(n_mid.get_noise_2d(x * 2.2 + 300.0, z * 2.2))
		var mp := pow(m, 1.45)
		h += mp * (175.0 + 150.0 * ridge * ridge + 38.0 * crag * crag) + m * 16.0 * n_mid.get_noise_2d(x, z) + mp * 9.0 * n_det.get_noise_2d(x * 0.5, z * 0.5)
		# the pass: a saddle the road can climb through
		var saddle := exp(-pow((x + 80.0) / 420.0, 2.0)) * smoothstep(-1500.0, -1800.0, z)
		h -= saddle * mp * 85.0
	# rolling hills in the east
	var e := smoothstep(1420.0, 2000.0, x) * (1.0 - m)
	if e > 0.0:
		h += e * (20.0 + 24.0 * n_mid.get_noise_2d(x + 500.0, z))
	# dunes in the west
	var w := smoothstep(-1400.0, -1720.0, x) * (1.0 - m)
	if w > 0.0:
		var dn := 1.0 - absf(n_dune.get_noise_2d(x, z * 1.6))
		h += w * (7.0 * dn * dn + 3.0 * n_mid.get_noise_2d(x, z + 900.0) - 2.0)
	# rim of the world: tall ground east, west and north so nobody drives off the map
	var rim := maxf(smoothstep(2060.0, 2290.0, absf(x)), smoothstep(-2080.0, -2290.0, z))
	if rim > 0.0 and d > 120.0:
		h += rim * rim * 190.0 * smoothstep(120.0, 400.0, d)
	return h


## Ground height the roads are designed on (flat pads applied, river ignored).
func h_design(x: float, z: float) -> float:
	var h := h_land(x, z)
	for p in pads:
		var dd := Vector2(x - p.x, z - p.y).length()
		if dd < p.z * 1.6:
			h = lerpf(h, p.w, smoothstep(p.z * 1.6, p.z, dd))
	return h


## Final natural terrain height (before the roads cut into it).
func h(x: float, z: float) -> float:
	var hh := h_design(x, z)
	var rm := river_mask(x, z)
	if rm > 0.0:
		var bottom := -4.0 if hh < 34.0 else hh - 20.0
		if hh >= 26.0 and hh < 34.0:
			bottom = lerpf(-4.0, hh - 20.0, (hh - 26.0) / 8.0)
		hh = lerpf(hh, bottom, rm)
	return hh


func region(x: float, z: float) -> int:
	var d := coast_z(x) - z
	if d < 0.0:
		return Reg.SEA
	if d < 60.0:
		return Reg.BEACH
	if z < -900.0 and smoothstep(-830.0, -2000.0, z) > 0.1:
		return Reg.MOUNTAIN
	if x < -1560.0:
		return Reg.DESERT
	if absf(x) < 400.0 and z > 60.0 and z < 700.0:
		return Reg.CITY
	if x > -940.0 and x < -120.0 and z > -640.0 and z < 20.0:
		return Reg.SUBURB
	if x > 180.0 and x < 760.0 and z > -330.0 and z < 110.0:
		return Reg.INDUSTRIAL
	if Vector2(x + 720.0, z - 820.0).length() < 380.0:
		return Reg.CIRCUIT
	if x > 1420.0:
		return Reg.FARM
	return Reg.PLAIN


# ---------------------------------------------------------------- graph

func _n(name: String, x: float, z: float) -> void:
	nodes[name] = Vector2(x, z)


func _e(a: String, b: String, type: String, via: Array = [], tag: String = "") -> void:
	var pv := PackedVector2Array()
	for v in via:
		pv.append(v)
	edges.append({"a": a, "b": b, "type": type, "via": pv, "tag": tag})


func _define_graph() -> void:
	pads.append(Vector4(0, 380, 470, 14.0))        # the city
	pads.append(Vector4(-720, 820, 330, 11.5))     # Glyde-X Raceway
	pads.append(Vector4(470, -110, 230, 15.0))     # Eikenhof industrial
	pads.append(Vector4(-1660, 130, 110, 9.0))     # desert oasis
	pads.append(Vector4(-520, -300, 330, 16.0))    # suburb
	pads.append(Vector4(-380, 1350, 36, 4.6))      # coast masjid
	pads.append(Vector4(-1600, 130, 60, 9.0))      # oasis masjid

	# --- ring expressway
	_n("RN", 0, -700); _n("RNE", 1150, -620); _n("RE", 1350, 300); _n("RSE", 1150, 1180)
	_n("RS", 0, 1262); _n("RSW", -1100, 1180); _n("RW", -1300, 300); _n("RNW", -1100, -620)
	_e("RN", "RNE", "hwy", [Vector2(420, -765), Vector2(820, -745)], "ring")
	_e("RNE", "RE", "hwy", [Vector2(1330, -340), Vector2(1385, 0)], "ring")
	_e("RE", "RSE", "hwy", [Vector2(1385, 620), Vector2(1310, 960)], "ring")
	_e("RSE", "RS", "hwy", [Vector2(800, 1285), Vector2(400, 1296)], "coast")
	_e("RS", "RSW", "hwy", [Vector2(-400, 1296), Vector2(-800, 1268)], "coast")
	_e("RSW", "RW", "hwy", [Vector2(-1310, 960), Vector2(-1365, 620)], "ring")
	_e("RW", "RNW", "hwy", [Vector2(-1365, 0), Vector2(-1310, -350)], "ring")
	_e("RNW", "RN", "hwy", [Vector2(-800, -745), Vector2(-400, -752)], "ring")

	# --- city grid
	var xs := [-300.0, -150.0, 0.0, 150.0, 300.0]
	var zs := [150.0, 300.0, 450.0, 600.0]
	for i in xs.size():
		for j in zs.size():
			_n("C%d%d" % [i, j], xs[i], zs[j])
	for i in xs.size():
		for j in zs.size():
			if i < xs.size() - 1:
				_e("C%d%d" % [i, j], "C%d%d" % [i + 1, j], "blvd" if j == 1 else "street", [], "city")
			if j < zs.size() - 1:
				_e("C%d%d" % [i, j], "C%d%d" % [i, j + 1], "blvd" if i == 2 else "street", [], "city")

	# --- radials
	_n("NA1", 8, -120); _n("NA2", -22, -430)
	_e("C20", "NA1", "blvd", [], "city")
	_e("NA1", "NA2", "main", [], "suburb")
	_e("NA2", "RN", "main", [], "")
	_e("C23", "RS", "main", [Vector2(28, 820), Vector2(-18, 1060)], "")
	_n("WA1", -610, 285); _n("WA2", -960, 325)
	_e("C01", "WA1", "main", [], "")
	_e("WA1", "WA2", "main", [], "")
	_e("WA2", "RW", "main", [], "")
	_e("C41", "RE", "main", [Vector2(600, 312), Vector2(1050, 282)], "")

	# --- suburb (An-Noor)
	_n("S1", -300, -95); _n("S2", -600, -150); _n("S3", -800, -350); _n("S4", -590, -530); _n("S5", -300, -455)
	_e("NA1", "S1", "res", [Vector2(-150, -130)], "suburb")
	_e("S1", "S2", "res", [Vector2(-450, -85)], "suburb")
	_e("S2", "S3", "res", [Vector2(-740, -220)], "suburb")
	_e("S3", "S4", "res", [Vector2(-740, -480)], "suburb")
	_e("S4", "S5", "res", [Vector2(-440, -535)], "suburb")
	_e("S5", "NA2", "res", [Vector2(-160, -420)], "suburb")
	_e("S1", "S5", "res", [Vector2(-335, -275)], "suburb")
	_e("S2", "S4", "res", [Vector2(-555, -340)], "suburb")
	_e("S2", "WA1", "street", [Vector2(-660, 60)], "")

	# --- Eikenhof industrial (the Glyde-X factory)
	_n("I1", 350, -150); _n("I2", 650, -115); _n("I3", 640, 140)
	_e("NA1", "I1", "street", [], "ind")
	_e("I1", "I2", "street", [], "ind")
	_e("I2", "I3", "street", [], "ind")
	_e("I3", "C40", "street", [Vector2(470, 160)], "ind")

	# --- Glyde-X Raceway (closed circuit) and its gate road
	_n("T0", -450, 985); _n("T1", -925, 675)
	_e("T0", "T1", "track", [Vector2(-395, 900), Vector2(-455, 790), Vector2(-610, 765), Vector2(-690, 650), Vector2(-815, 600)], "circuit")
	_e("T1", "T0", "track", [Vector2(-965, 770), Vector2(-865, 830), Vector2(-960, 900), Vector2(-1030, 975), Vector2(-960, 1030), Vector2(-700, 1022)], "circuit")
	_e("C03", "T0", "street", [Vector2(-330, 800), Vector2(-385, 950)], "")

	# --- mountain pass
	_n("MT", -80, -1830)
	_e("RN", "MT", "mount", [Vector2(-150, -950), Vector2(-420, -1080), Vector2(-300, -1280), Vector2(-560, -1400), Vector2(-480, -1620), Vector2(-250, -1710)], "pass")
	_e("MT", "RNE", "mount", [Vector2(250, -1700), Vector2(500, -1850), Vector2(780, -1700), Vector2(700, -1400), Vector2(950, -1200), Vector2(1060, -900)], "pass")

	# --- desert (the Speed Strip) and the oasis
	_n("DN", -1900, -800); _n("DM", -1900, 130); _n("DS", -1900, 1000); _n("OAS", -1640, 130)
	_e("RNW", "DN", "hwy", [Vector2(-1500, -790)], "desert")
	_e("DN", "DM", "hwy", [], "desert")
	_e("DM", "DS", "hwy", [], "desert")
	_e("DS", "RSW", "hwy", [Vector2(-1600, 1190)], "desert")
	_e("DM", "OAS", "main", [], "desert")

	# --- east: farms and the gravel rally road
	_n("F1", 1750, 150); _n("F2", 2000, -300); _n("F3", 1700, -650); _n("G1", 1900, 600)
	_e("RE", "F1", "main", [Vector2(1550, 265)], "farm")
	_e("F1", "F2", "main", [Vector2(1950, -50)], "farm")
	_e("F2", "F3", "main", [Vector2(1950, -520)], "farm")
	_e("F3", "RNE", "main", [Vector2(1400, -705)], "farm")
	_e("F1", "G1", "dirt", [Vector2(1950, 380)], "rally")
	_e("G1", "RSE", "dirt", [Vector2(1750, 900), Vector2(1420, 1040)], "rally")

	# --- points of interest (used for buildings, missions and the map)
	places = {
		"grand_masjid": {"pos": Vector2(75, 375), "name": "Grand Masjid", "kind": "masjid"},
		"noor_masjid": {"pos": Vector2(-470, -235), "name": "Masjid An-Noor", "kind": "masjid"},
		"oasis_masjid": {"pos": Vector2(-1588, 130), "name": "Masjid Al-Falah", "kind": "masjid"},
		"coast_masjid": {"pos": Vector2(-380, 1352), "name": "Masjid As-Salaam", "kind": "masjid"},
		"summit": {"pos": Vector2(-80, -1830), "name": "Summit Viewpoint", "kind": "view"},
		"showroom": {"pos": Vector2(-75, 375), "name": "Glyde-X Showroom", "kind": "glydex"},
		"factory": {"pos": Vector2(500, -60), "name": "Glyde-X Factory", "kind": "glydex"},
		"raceway": {"pos": Vector2(-720, 820), "name": "Glyde-X Raceway", "kind": "race"},
		"lighthouse": {"pos": Vector2(310, 1445), "name": "Lighthouse Point", "kind": "view"},
	}
