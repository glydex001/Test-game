extends Node3D
# dev: put a car on roads and photograph it. args: car preset then "A,B,dist,lat,cammode,orbitdeg[,speed]" ...
var world: World
var car: Vehicle
var cam: ChaseCam
var views: Array = []
var vi := -1
var frames := 0
var ready_ := false
func _ready() -> void:
	var args := OS.get_cmdline_user_args()
	var car_id: String = args[0] if args.size() > 0 else "gt3"
	var preset: String = args[1] if args.size() > 1 else "asr"
	for i in range(2, args.size()): views.append(args[i].split(","))
	world = World.new(); add_child(world)
	await world.build()
	world.sky.apply(preset)
	if world.has_method("set_night"): world.call("set_night", world.sky.night)
	var vis: CarVisual = await CarVisual.create(get_tree(), car_id, CarDB.PAINTS[int(OS.get_environment("PAINT")) if OS.has_environment("PAINT") else 0], true)
	car = Vehicle.new(); add_child(car)
	car.setup(CarDB.spec(car_id), vis)
	car.region_fn = world.ground_surface
	vis.set_lights(world.sky.night > 0.3)
	cam = ChaseCam.new(); add_child(cam); cam.target = car; cam.ground_fn = world.terrain.height_at; cam.current = true
	DirAccess.make_dir_recursive_absolute("res://shots")
	ready_ = true
func _process(_d: float) -> void:
	if not ready_: return
	frames += 1
	if frames % 24 == 1:
		if vi >= 0: get_viewport().get_texture().get_image().save_png("res://shots/c%d.png" % vi)
		vi += 1
		if vi >= views.size(): get_tree().quit(); return
		var v: PackedStringArray = views[vi]
		var idx := world.find_road(v[0], v[1])
		var sp := float(v[6]) / 3.6 if v.size() > 6 else 0.0
		car.place(world.road_pose(idx, float(v[2]), float(v[3])), sp)
		car.throttle_in = 0.6 if sp > 0.0 else 0.0
		cam.mode = int(v[4]); cam.orbit = deg_to_rad(float(v[5])); cam.snap()
