extends Node3D
# dev: physics numbers for one car (run with --headless --fixed-fps 60), or pictures while it drives.
# args: car_id [shots]
var world: World
var car: Vehicle
var cam: ChaseCam
var t := 0.0
var phase := 0
var marks := {}
var car_id := "gt3"
var shots := false
var log_t := 0.0
var shot_i := 0
var max_lat := 0.0
func _ready() -> void:
	var args := OS.get_cmdline_user_args()
	if args.size() > 0: car_id = args[0]
	shots = args.size() > 1
	world = World.new(); add_child(world)
	await world.build()
	var vis: CarVisual = await CarVisual.create(get_tree(), car_id, CarDB.PAINTS[0], true)
	car = Vehicle.new()
	add_child(car)
	car.setup(CarDB.spec(car_id), vis)
	car.region_fn = world.ground_surface
	# start on the desert speed strip, heading south
	var idx := world.find_road("DN", "DM")
	car.place(world.road_pose(idx, 40.0, -3.0))
	cam = ChaseCam.new(); add_child(cam); cam.target = car; cam.ground_fn = world.terrain.height_at; cam.snap(); cam.current = true
	print("CAR ", car_id, " mass ", car.mass, " wb ", snappedf(car.wheelbase, 0.01), " track ", snappedf(car.track_w, 0.01), " r ", car.wheel_r, " size ", car.visual.size.snapped(Vector3.ONE * 0.01), " gears ", car.gear_top.map(func(g): return int(g * 3.6)))
	print("wheel rest ", car.wheel_pos)
	DirAccess.make_dir_recursive_absolute("res://shots")
	phase = 1
func _physics_process(delta: float) -> void:
	if phase == 0: return
	t += delta
	var v := car.kmh
	match phase:
		1:  # settle
			if t > 1.0: phase = 2; t = 0.0; print("settled y=", snappedf(car.global_position.y, 0.01), " comp=", car.comp.map(func(c): return snappedf(c, 0.001)), " up.y=", snappedf(car.global_transform.basis.y.y, 0.001))
		2:  # full throttle
			car.throttle_in = 1.0
			for m in [60, 100, 160, 200, 300]:
				if v >= m and not marks.has(m):
					marks[m] = t
					print("0-", m, " km/h: ", snappedf(t, 0.01), " s  gear ", car.gear, " dist ", int(car.global_position.z))
			if t > 26.0 or car.global_position.z > 700.0:
				print("top after ", snappedf(t, 0.1), "s: ", snappedf(v, 0.1), " km/h (spec ", car.spec.top, ") gear ", car.gear, " z=", int(car.global_position.z))
				phase = 3; t = 0.0; marks["bz"] = car.global_position; marks["bv"] = v
		3:  # brake to a stop
			car.throttle_in = 0.0; car.brake_in = 1.0
			if v < 1.0:
				print("braking from ", snappedf(marks["bv"], 0.1), " km/h: ", snappedf(car.global_position.distance_to(marks["bz"]), 0.1), " m in ", snappedf(t, 0.01), " s")
				phase = 4; t = 0.0
		4:  # steady circle: hold 80 km/h-ish with full lock, measure lateral g
			car.brake_in = 0.0
			car.throttle_in = 1.0 if v < 90.0 else 0.2
			car.steer_in = 1.0 if t > 4.0 else 0.0
			if t > 5.5: max_lat = maxf(max_lat, absf(car.g_lat))
			if t > 12.0:
				print("cornering: max lateral g ", snappedf(max_lat, 0.01), " at ", snappedf(v, 0.1), " km/h, slide ", snappedf(car.slide, 0.01), " up.y ", snappedf(car.global_transform.basis.y.y, 0.01))
				phase = 5; t = 0.0
		5:
			car.steer_in = 0.0; car.throttle_in = 0.0; car.brake_in = 1.0
			if t > 3.0:
				print("END pos ", car.global_position.snapped(Vector3.ONE), " surface ", car.surface)
				get_tree().quit()
	log_t += delta
	if shots and log_t > 2.0:
		log_t = 0.0
		get_viewport().get_texture().get_image().save_png("res://shots/d%02d.png" % shot_i)
		shot_i += 1
