extends Node3D
# dev: build the world, take pictures from a list of views.
# args after --: preset then views "x,z,up,lookx,lookz[,lookup]" separated by spaces
var world: World
var cam: Camera3D
var views: Array = []
var preset := "asr"
var vi := -1
var frames := 0
var built := false
func _ready() -> void:
	var args := OS.get_cmdline_user_args()
	if args.size() > 0: preset = args[0]
	for i in range(1, args.size()):
		var p := args[i].split(",")
		var v := []
		for s in p: v.append(float(s))
		views.append(v)
	cam = Camera3D.new(); cam.fov = 62; cam.far = 6000; cam.near = 0.3; add_child(cam)
	world = World.new(); add_child(world)
	DirAccess.make_dir_recursive_absolute("res://shots")
	var t := Time.get_ticks_msec()
	await world.build()
	print("BUILD ms=", Time.get_ticks_msec() - t, " ", world.timings)
	var nv := 0
	for c in world.get_children():
		if c is MeshInstance3D and c.mesh is ArrayMesh:
			nv += c.mesh.surface_get_array_len(0)
	print("VERTS ", nv, " nodes ", world.get_child_count())
	world.sky.apply(preset)
	if has_method("_extra"): call("_extra")
	built = true
func _process(_d: float) -> void:
	if not built: return
	frames += 1
	if frames % 6 == 1:
		if vi >= 0:
			get_viewport().get_texture().get_image().save_png("res://shots/w%d.png" % vi)
		vi += 1
		if vi >= views.size():
			get_tree().quit(); return
		var v: Array = views[vi]
		var gy: float = world.ground_y(v[0], v[1])
		cam.position = Vector3(v[0], gy + v[2], v[1])
		var ly: float = world.ground_y(v[3], v[4]) + (float(v[5]) if v.size() > 5 else 1.0)
		cam.look_at(Vector3(v[3], ly, v[4]))
