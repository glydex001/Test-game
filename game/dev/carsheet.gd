extends Node3D
# dev: renders every car on a plain studio floor -> user-chosen folder, prints structure
var ids: Array = []
var idx := -1
var frame := 0
var cur: CarVisual
var cam: Camera3D
var busy := false
func _ready() -> void:
	print("READY")
	var d := DirAccess.open("res://assets/cars")
	for f in d.get_files():
		if f.ends_with(".glb"): ids.append(f.get_basename())
	ids.sort()
	cam = Camera3D.new(); cam.fov = 32; add_child(cam)
	var l := DirectionalLight3D.new(); l.rotation_degrees = Vector3(-50, 40, 0); l.shadow_enabled = true; l.light_energy = 1.4; add_child(l)
	var we := WorldEnvironment.new(); var e := Environment.new(); e.background_mode = Environment.BG_SKY
	var s := Sky.new(); var pm := ProceduralSkyMaterial.new(); pm.sky_top_color = Color(0.25, 0.45, 0.8); pm.ground_bottom_color = Color(0.3, 0.3, 0.3); pm.ground_horizon_color = Color(0.7, 0.7, 0.7); s.sky_material = pm; e.sky = s
	e.tonemap_mode = Environment.TONE_MAPPER_FILMIC; e.ambient_light_source = Environment.AMBIENT_SOURCE_SKY; we.environment = e; add_child(we)
	var g := MeshInstance3D.new(); var p := PlaneMesh.new(); p.size = Vector2(60, 60); g.mesh = p
	var gm := StandardMaterial3D.new(); gm.albedo_color = Color(0.35, 0.36, 0.38); gm.roughness = 0.6; g.material_override = gm; add_child(g)
	DirAccess.make_dir_recursive_absolute("res://shots")
func dump(n: Node, depth: int) -> void:
	if depth > 2: return
	var extra := ""
	if n is MeshInstance3D: extra = " mesh surfaces=%d" % n.mesh.get_surface_count()
	if n is Node3D: extra += " pos=%s" % str(n.position.snapped(Vector3.ONE * 0.01))
	print("  ".repeat(depth), n.name, " [", n.get_class(), "]", extra)
	for c in n.get_children(): dump(c, depth + 1)
func _process(_d: float) -> void:
	if busy: return
	frame += 1
	if frame < 3: print("FRAME ", frame)
	if frame % 4 == 1:
		if cur:
			var img := get_viewport().get_texture().get_image()
			img.save_png("res://shots/car_%s.png" % ids[idx])
			cur.queue_free(); cur = null
		idx += 1
		if idx >= ids.size(): get_tree().quit(); return
		busy = true
		cur = await CarVisual.create(get_tree(), ids[idx], {"col": "#ff00c8", "metal": 0.6, "rough": 0.3})
		add_child(cur)
		busy = false
		var aabb := AABB(); var first := true
		for m in cur.find_children("*", "MeshInstance3D", true, false):
			var a: AABB = m.global_transform * m.get_aabb()
			if String(m.name).begins_with("wheel"): continue
			if first: aabb = a; first = false
			else: aabb = aabb.merge(a)
		print("CAR ", ids[idx], " aabb pos=", aabb.position.snapped(Vector3.ONE * 0.01), " size=", aabb.size.snapped(Vector3.ONE * 0.01))
		var c := aabb.get_center()
		cam.position = c + (Vector3(-5.2, 1.6, -7.5) if not OS.has_environment("REAR") else Vector3(4.6, 1.9, 7.2)); cam.look_at(c + Vector3(0, -0.1, 0))
