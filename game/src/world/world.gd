class_name World
extends Node3D
## Builds and owns the whole open world.

signal stage(fraction: float, label: String)

var wd: WData
var net: RoadNet
var terrain: BuildTerrain
var roads: BuildRoads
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
	batch.commit(self, mats, {"road": "road", "walk": "road", "kerb": "road", "gravel": "gravel", "verge": "grass",
		"dirtroad": "gravel", "rumble": "rumble", "concrete": "wall", "rail": "wall", "pylon": "wall"})
	t = _t("roads", t)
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
