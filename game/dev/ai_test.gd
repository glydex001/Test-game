extends Node3D
# dev: one AI car alone on a route; logs how well it follows the line. args: event_id car_id
var world: World
var car: Vehicle
var ai: AIDriver
var route: Route
var t := 0.0
var maxerr := 0.0
var off := 0.0
var log_t := 0.0
var done := false
func _ready() -> void:
	var args := OS.get_cmdline_user_args()
	var ev := Events.get_event(args[0] if args.size() > 0 else "raceway")
	var car_id: String = args[1] if args.size() > 1 else "gt3"
	world = World.new(); add_child(world)
	await world.build()
	route = Route.through(world.net, ev.nodes, ev.get("closed", false), 0.0)
	var vm := Array(route.vmax)
	var slow := vm.filter(func(v): return v < 14.0).size()
	print("ROUTE len=", int(route.length), " pts=", route.pts.size(), " vmax min=", snappedf(vm.min(), 0.1), " max=", snappedf(vm.max(), 0.1), " pts<14m/s=", slow)
	var vis: CarVisual = await CarVisual.create(get_tree(), car_id, CarDB.PAINTS[0], false)
	car = Vehicle.new(); add_child(car)
	car.setup(CarDB.spec(car_id), vis)
	car.region_fn = world.ground_surface
	car.place(route.pose_at(route.length - 70.0 if route.closed else 20.0, 0.0))
	ai = AIDriver.new(); car.add_child(ai)
	ai.setup(car, route, 0.0, 1.0)
	ai.lap = -1 if route.closed else 0
	ai.active = true
	ai.others = [car]
func _physics_process(delta: float) -> void:
	if ai == null or done: return
	t += delta
	var p := car.global_position
	var q := route.pts[ai.idx]
	var d := route.dir_at(ai.idx)
	var err := absf((p - q).dot(d.cross(Vector3.UP).normalized()))
	maxerr = maxf(maxerr, err)
	if car.surface != "road" and car.surface != "rumble": off += delta
	log_t += delta
	if t > 2.9 and t < 7.0 and int(t * 60.0) % 15 == 0:
		var fw := -car.global_transform.basis.z
		var tg := route.at_dist(route.dist[ai.idx] + 7.0 + car.speed * 0.52)
		print("  dbg t=%.2f pos=%s fwd=(%.2f,%.2f) idx=%d rdir=(%.2f,%.2f) tgt=%s steer_in=%.2f steer_ang=%.3f v=%.1f yawrate=%.2f glat=%.2f err=%.1f vt=%.1f gnd=%d" % [t, str(p.snapped(Vector3.ONE*0.1)), fw.x, fw.z, ai.idx, d.x, d.z, str(tg.snapped(Vector3.ONE*0.1)), car.steer_in, car.steer_angle, car.speed, car.angular_velocity.y, car.g_lat, err, route.vmax[ai.idx], car.grounded])
	if log_t > 4.0:
		log_t = 0.0
		print("t=%5.1f lap=%d s=%4d v=%5.1f vt=%5.1f err=%4.1f steer=%5.2f thr=%.1f brk=%.1f surf=%s slide=%.2f" % [t, ai.lap, int(route.dist[ai.idx]), car.speed, route.vmax[ai.idx], err, car.steer_in, car.throttle_in, car.brake_in, car.surface, car.slide])
	var fin := (route.closed and ai.lap >= 1) or ai.finished or t > 200.0
	if fin:
		done = true
		print("DONE t=", snappedf(t, 0.1), " avg kmh=", snappedf(route.length / t * 3.6, 0.1), " max err=", snappedf(maxerr, 0.1), " off-road s=", snappedf(off, 0.1))
		get_tree().quit()
