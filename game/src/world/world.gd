class_name World
extends Node3D
## Builds and owns the whole open world.

signal stage(fraction: float, label: String)

var wd: WData
var net: RoadNet
var terrain: BuildTerrain
var roads: BuildRoads
var city: BuildCity
var nature: BuildNature
var places: BuildPlaces
var sky: SkyEnv
var mats: Dictionary = {}
var timings: Dictionary = {}
var ready_done := false


func _ground(tex: String, tint: Color, scale_: float, rough: float, variation: float = 0.25) -> ShaderMaterial:
	var m := ShaderMaterial.new()
	m.shader = load("res://shaders/ground.gdshader")
	m.set_shader_parameter("albedo_tex", load("res://assets/tex/" + tex))
	m.set_shader_parameter("noise_tex", load("res://assets/tex/noise.png"))
	m.set_shader_parameter("tint", tint)
	m.set_shader_parameter("tex_scale", scale_)
	m.set_shader_parameter("rough", rough)
	m.set_shader_parameter("variation", variation)
	return m


func _std(col: Color, rough: float, metal: float = 0.0) -> StandardMaterial3D:
	var m := StandardMaterial3D.new()
	m.albedo_color = col
	m.roughness = rough
	m.metallic = metal
	return m


func make_materials() -> void:
	var noise: Texture2D = load("res://assets/tex/noise.png")
	var road := ShaderMaterial.new()
	road.shader = load("res://shaders/road.gdshader")
	road.set_shader_parameter("albedo_tex", load("res://assets/tex/asphalt.webp"))
	road.set_shader_parameter("normal_tex", load("res://assets/tex/asphalt_n.webp"))
	road.set_shader_parameter("noise_tex", noise)
	mats["road"] = road
	mats["walk"] = _ground("pavement.webp", Color(0.74, 0.72, 0.69), 0.42, 0.85, 0.2)
	mats["kerb"] = _ground("pavement.webp", Color(0.86, 0.85, 0.82), 1.7, 0.8, 0.15)
	mats["gravel"] = _ground("asphalt.webp", Color(1.75, 1.66, 1.52), 0.5, 0.95, 0.3)
	mats["dirtroad"] = _ground("sand.webp", Color(0.6, 0.47, 0.33), 0.22, 0.95, 0.35)
	mats["concrete"] = _ground("pavement.webp", Color(0.7, 0.7, 0.69), 0.13, 0.85, 0.3)
	mats["plaza"] = _ground("pavement.webp", Color(0.8, 0.77, 0.72), 0.3, 0.8, 0.2)
	mats["pylon"] = _std(Color(0.92, 0.92, 0.9), 0.6)
	mats["cable"] = _std(Color(0.85, 0.86, 0.88), 0.5, 0.3)
	var rail := _std(Color(0.72, 0.74, 0.77), 0.38, 0.85)
	rail.cull_mode = BaseMaterial3D.CULL_DISABLED
	mats["rail"] = rail
	mats["post"] = _std(Color(0.3, 0.31, 0.33), 0.6, 0.5)
	var rum := ShaderMaterial.new()
	rum.shader = load("res://shaders/rumble.gdshader")
	mats["rumble"] = rum
	var ter := ShaderMaterial.new()
	ter.shader = load("res://shaders/terrain.gdshader")
	ter.set_shader_parameter("grass_tex", load("res://assets/tex/grass.webp"))
	ter.set_shader_parameter("sand_tex", load("res://assets/tex/sand.webp"))
	ter.set_shader_parameter("noise_tex", noise)
	mats["terrain"] = ter
	mats["verge"] = ter
	mats["lawn"] = ter
	var fac := ShaderMaterial.new()
	fac.shader = load("res://shaders/facade.gdshader")
	fac.set_shader_parameter("noise_tex", noise)
	mats["facade"] = fac
	mats["roof"] = _std(Color(0.27, 0.27, 0.29), 0.9)
	for nm in ["trim", "stone", "navy", "offwhite", "door", "garagedoor", "tyres"]:
		var vm := _std(Color.WHITE, 0.55 if nm == "stone" else 0.8)
		vm.vertex_color_use_as_albedo = true
		mats[nm] = vm
	mats["navy"].roughness = 0.45
	var rt := _std(Color.WHITE, 0.8)
	rt.albedo_texture = load("res://assets/tex/roof_tiles.webp")
	rt.vertex_color_use_as_albedo = true
	rt.uv1_scale = Vector3(0.45, 0.45, 1.0)
	mats["rooftile"] = rt
	mats["roofmetal"] = _std(Color(0.62, 0.64, 0.67), 0.45, 0.6)
	var yw := _std(Color(0.9, 0.9, 0.88), 0.9)
	yw.albedo_texture = load("res://assets/tex/precast_wall.webp")
	yw.uv1_scale = Vector3(0.5, 0.52, 1.0)
	mats["yardwall"] = yw
	mats["goldm"] = _std(Color(0.83, 0.68, 0.4), 0.3, 0.95)
	mats["gold"] = mats["goldm"]
	mats["dome_gold"] = _std(Color(0.86, 0.7, 0.42), 0.26, 1.0)
	mats["dome_teal"] = _std(Color(0.1, 0.5, 0.52), 0.3, 0.55)
	mats["dome_white"] = _std(Color(0.95, 0.95, 0.93), 0.32, 0.1)
	mats["dome_green"] = _std(Color(0.1, 0.42, 0.26), 0.32, 0.5)
	var logo := _std(Color.WHITE, 0.6)
	logo.albedo_texture = load("res://assets/tex/logo_plate.png")
	mats["logo"] = logo
	var gir := _std(Color.WHITE, 0.5, 0.2)
	gir.albedo_texture = load("res://assets/tex/girih.png")
	gir.uv1_scale = Vector3(1.0, 1.0, 1.0)
	mats["girih"] = gir
	var lat := _std(Color.WHITE, 0.5, 0.2)
	lat.albedo_texture = load("res://assets/tex/girih.png")
	lat.uv1_scale = Vector3(0.8, 2.0, 1.0)
	mats["lattice"] = lat
	var win := _std(Color(0.05, 0.16, 0.17), 0.12, 0.3)
	win.emission_enabled = true
	win.emission = Color(1.0, 0.8, 0.45)
	win.emission_energy_multiplier = 0.0
	mats["window"] = win
	var gg := _std(Color(0.1, 0.3, 0.16), 0.4)
	gg.emission_enabled = true
	gg.emission = Color(0.2, 1.0, 0.45)
	gg.emission_energy_multiplier = 0.0
	mats["glowgreen"] = gg
	var lg := _std(Color(0.85, 0.85, 0.8), 0.4)
	lg.emission_enabled = true
	lg.emission = Color(1.0, 0.86, 0.6)
	lg.emission_energy_multiplier = 0.0
	mats["lampglow"] = lg
	var cres := _std(Color.WHITE, 0.3, 0.9)
	cres.albedo_texture = load("res://assets/tex/crescent.png")
	cres.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR
	cres.cull_mode = BaseMaterial3D.CULL_DISABLED
	mats["crescent"] = cres
	var ban := _std(Color.WHITE, 0.6)
	ban.albedo_texture = load("res://assets/tex/banner_wide.png")
	mats["banner"] = ban
	var chq := _std(Color.WHITE, 0.7)
	chq.albedo_texture = load("res://assets/tex/chequer.png")
	chq.uv1_scale = Vector3(0.25, 0.25, 1.0)
	chq.texture_filter = BaseMaterial3D.TEXTURE_FILTER_NEAREST_WITH_MIPMAPS
	mats["chequer"] = chq
	mats["poolwater"] = _std(Color(0.1, 0.42, 0.5), 0.05, 0.2)
	for k in range(1, 7):
		var bb := _std(Color.WHITE, 0.55)
		bb.albedo_texture = load("res://assets/tex/billboard%d.webp" % k)
		bb.emission_enabled = true
		bb.emission_texture = bb.albedo_texture
		bb.emission_energy_multiplier = 0.0
		mats["bb%d" % k] = bb
	var wat := ShaderMaterial.new()
	wat.shader = load("res://shaders/water.gdshader")
	wat.set_shader_parameter("noise_tex", noise)
	wat.set_shader_parameter("normal_tex", load("res://assets/tex/water_n.png"))
	mats["water"] = wat


func _t(label: String, t0: int) -> int:
	var now := Time.get_ticks_msec()
	timings[label] = now - t0
	return now


func build() -> void:
	var t := Time.get_ticks_msec()
	sky = SkyEnv.new()
	add_child(sky)
	make_materials()
	wd = WData.new()
	net = RoadNet.new(wd)
	stage.emit(0.05, "Planning the roads")
	await get_tree().process_frame
	net.build()
	t = _t("roadnet", t)
	stage.emit(0.2, "Shaping the land")
	await get_tree().process_frame
	terrain = BuildTerrain.new(net)
	terrain.build_heights()
	t = _t("heights", t)
	stage.emit(0.45, "Laying the land")
	await get_tree().process_frame
	terrain.build_mesh(self, mats["terrain"])
	t = _t("terrain_mesh", t)
	stage.emit(0.6, "Paving the roads")
	await get_tree().process_frame
	var batch := MeshBatch.new()
	roads = BuildRoads.new(net, batch)
	roads.terrain = terrain
	roads.build()
	t = _t("roads", t)
	stage.emit(0.7, "Raising the city")
	await get_tree().process_frame
	city = BuildCity.new(net, batch)
	nature = BuildNature.new(net, terrain)
	places = BuildPlaces.new(net, batch, city, nature, terrain)
	places.reserve_all()
	nature.make_meshes()
	city.build()
	places.masjid("Grand Masjid", Vector2(75, 360), 1.3, 4, "dome_gold", true)
	places.masjid("Masjid An-Noor", Vector2(-470, -240), 0.72, 2, "dome_green", false)
	places.masjid("Masjid Al-Falah", Vector2(-1588, 130), 0.8, 2, "dome_teal", false)
	places.masjid("Masjid As-Salaam", Vector2(-380, 1350), 0.7, 2, "dome_white", false)
	places.showroom(Vector2(-75, 375))
	places.factory(Vector2(500, -45))
	places.city_park(Vector2(-225, 525))
	places.raceway()
	places.lighthouse(Vector2(310, 1445))
	places.summit(Vector2(-80, -1830))
	places.lamps(roads.lamps)
	places.billboards()
	t = _t("city", t)
	stage.emit(0.85, "Planting trees")
	await get_tree().process_frame
	nature.lots = city.lots
	nature.scatter()
	for r in net.roads:
		if r.type == "blvd":
			nature.line(r, "jacaranda", 24.0, 1.6)
		elif r.type == "res":
			nature.line(r, "jacaranda", 30.0, 1.1, 16.0)
		elif r.tag == "coast":
			nature.line(r, "palm", 30.0, 7.5)
		elif r.tag == "desert" and r.type == "main":
			nature.line(r, "palm", 18.0, 4.5)
		elif r.type == "street" and r.tag == "city":
			nature.line(r, "oak", 36.0, 1.3, 20.0)
	for ts in city.tree_spots:
		nature.add(ts.kind, ts.pos)
	nature.commit(self)
	t = _t("nature", t)
	batch.commit(self, mats, {"road": "road", "walk": "road", "kerb": "road", "gravel": "gravel", "verge": "grass",
		"dirtroad": "gravel", "rumble": "rumble", "concrete": "wall", "rail": "wall", "pylon": "wall", "plaza": "road",
		"facade": "wall", "stone": "wall", "navy": "wall", "yardwall": "wall", "tyres": "wall", "trim": "wall", "lawn": "grass",
		"chequer": "road"},
		{"trim": 420.0, "post": 380.0, "lampglow": 900.0, "yardwall": 380.0, "door": 260.0, "garagedoor": 420.0, "crescent": 500.0,
		"window": 700.0, "lattice": 500.0, "tyres": 420.0, "cable": 900.0, "kerb": 520.0, "rail": 700.0, "gravel": 900.0})
	for lb in city.labels:
		var l3 := Label3D.new()
		l3.text = lb.text
		l3.font = load("res://assets/fonts/Poppins-Bold.woff2")
		l3.font_size = 96
		l3.pixel_size = lb.size / 96.0
		l3.modulate = lb.col
		l3.outline_size = 0
		l3.position = lb.pos
		l3.rotation.y = lb.yaw
		l3.visibility_range_end = 260.0
		l3.double_sided = false
		add_child(l3)
	t = _t("commit", t)
	set_night(sky.night)
	# the sea
	var sea := MeshInstance3D.new()
	var pm := PlaneMesh.new()
	pm.size = Vector2(9000, 9000)
	sea.mesh = pm
	sea.material_override = mats["water"]
	sea.position = Vector3(0, WData.SEA, 0)
	sea.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(sea)
	stage.emit(1.0, "Ready")
	ready_done = true


func ground_y(x: float, z: float) -> float:
	var q := net.nearest(x, z, 30.0)
	if not q.is_empty() and q.d < q.road.hw + 0.5:
		return q.y
	return terrain.height_at(x, z)


## Surface name for bare ground at a spot (the terrain collider only knows "grass").
func ground_surface(x: float, z: float) -> String:
	var reg := wd.region(x, z)
	if reg == WData.Reg.DESERT or reg == WData.Reg.BEACH or reg == WData.Reg.SEA:
		return "sand"
	return "grass"


## A pose on a road: `dist` metres along road `idx`, `lat` metres to the right of the centre line.
func road_pose(idx: int, dist: float, lat: float = 0.0, backwards: bool = false) -> Transform3D:
	var r: RoadNet.Road = net.roads[idx]
	var i := 0
	while i < r.n - 2 and r.dist[i + 1] < dist:
		i += 1
	var p := r.at(i, lat, 0.05)
	var f := Vector3(r.tx[i], r.slope(i), r.tz[i]).normalized()
	if backwards:
		f = -f
	var up := r.normal(i)
	var right := f.cross(up).normalized()
	up = right.cross(f).normalized()
	return Transform3D(Basis(right, up, -f), p)


func find_road(a: String, b: String) -> int:
	for r in net.roads:
		if (r.a == a and r.b == b) or (r.a == b and r.b == a):
			return r.idx
	return 0


## Nearest safe place on a road to put a car back (used by the "back on the road" button).
func rescue_pose(pos: Vector3, heading: Vector3) -> Transform3D:
	var q := net.nearest(pos.x, pos.z, 400.0)
	if q.is_empty():
		return road_pose(0, 50.0)
	var r: RoadNet.Road = q.road
	var i: int = clampi(q.i, 2, r.n - 3)
	var back := Vector3(r.tx[i], 0, r.tz[i]).dot(heading) < 0.0
	var lane := -r.hw * 0.45 if not back else r.hw * 0.45
	return road_pose(r.idx, r.dist[i], lane, back)


## Switches the world between day and night looks (0 = day, 1 = full night).
func set_night(n: float) -> void:
	var on := smoothstep(0.25, 0.6, n)
	mats["facade"].set_shader_parameter("night", on)
	mats["lampglow"].emission_energy_multiplier = 6.0 * on
	mats["glowgreen"].emission_energy_multiplier = 4.0 * on
	mats["window"].emission_energy_multiplier = 1.6 * on
	for k in range(1, 7):
		mats["bb%d" % k].emission_energy_multiplier = 0.9 * on


func set_time(preset: String) -> void:
	sky.apply(preset)
	set_night(sky.night)


func set_wet(w: float) -> void:
	sky.wet = w
	sky.apply(sky.preset)
	for nm in ["road", "terrain", "facade", "walk", "kerb", "gravel", "concrete", "plaza"]:
		mats[nm].set_shader_parameter("wet", w)
