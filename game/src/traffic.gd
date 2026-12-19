class_name Traffic
extends Node
## Everyday cars going about their business on the roads of Glyde Bay. They keep left, slow for bends,
## wait behind whoever is in front, and wander from junction to junction. Nobody is ever shown inside.

const CARS := ["kwid", "polo", "corolla", "beetle", "kombi", "cullinan", "swift"]
const GONE := 820.0          # taken away beyond this

var d: Node                  # the drive scene
var want := 5
var near := 170.0            # never appear closer than this
var far := 620.0             # appear within this
var cars: Array[AIDriver] = []
var enabled := true
var _cool := 2.0
var _busy := false
var _rng := RandomNumberGenerator.new()
var _k := 0


func setup(drive: Node) -> void:
	d = drive
	_rng.randomize()
	want = [3, 5, 7][clampi(int(Game.data.gfx), 0, 2)]


func _process(delta: float) -> void:
	if not enabled or d == null or d.car == null or d.state != "driving":
		return
	var pp: Vector3 = d.car.global_position
	for i in range(cars.size() - 1, -1, -1):
		var ai := cars[i]
		var v := ai.car
		var dist := v.global_position.distance_to(pp)
		if dist > GONE or v.global_position.y < -2.0:
			cars.remove_at(i)
			_share()
			v.queue_free()
			continue
		if ai.finished:
			_extend(ai)
	_cool -= delta
	if _cool <= 0.0 and cars.size() < want and not _busy:
		_cool = 1.2
		_spawn()


func _walk(start: String, prev: String, metres: float) -> Array:
	var net: RoadNet = d.world.net
	var names := [start]
	var cur := start
	var last := prev
	var total := 0.0
	while total < metres and names.size() < 14:
		var opts := []
		for leg in net.junctions[cur].legs:
			var r: RoadNet.Road = net.roads[leg.road]
			if r.type == "track" or r.type == "dirt":
				continue
			var other: String = r.b if r.a == cur else r.a
			if other == last or other in names:
				continue
			opts.append([other, r.length])
		if opts.is_empty():
			break
		var pick: Array = opts[_rng.randi() % opts.size()]
		last = cur
		cur = pick[0]
		names.append(cur)
		total += float(pick[1])
	return names


func _spawn() -> void:
	var net: RoadNet = d.world.net
	var pp: Vector3 = d.car.global_position
	var p2 := Vector2(pp.x, pp.z)
	var fwd3: Vector3 = -d.car.global_transform.basis.z
	var fwd := Vector2(fwd3.x, fwd3.z)
	var cands := []
	for nm: String in net.junctions:
		var jp: Vector2 = net.junctions[nm].pos
		var dd := jp.distance_to(p2)
		if dd > near and dd < far:
			# more of them where the player is heading
			var w := 3 if (jp - p2).dot(fwd) > 0.0 else 1
			for q in w:
				cands.append(nm)
	if cands.is_empty():
		return
	var start: String = cands[_rng.randi() % cands.size()]
	var names := _walk(start, "", 1600.0)
	if names.size() < 2:
		return
	var rt := Route.through(net, names, false, 2.1)
	if rt.pts.size() < 12:
		return
	var s0 := minf(26.0, rt.length * 0.3)
	var pose := rt.pose_at(s0, 0.0)
	if pose.origin.distance_to(pp) < near * 0.8:
		return
	for ai in cars:
		if ai.car.global_position.distance_to(pose.origin) < 30.0:
			return
	_busy = true
	_k += 1
	var id: String = CARS[_rng.randi() % CARS.size()]
	var paint: Dictionary = CarDB.PAINTS[_rng.randi() % CarDB.PAINTS.size()]
	var vis: CarVisual = await CarVisual.create(get_tree(), id, paint, false)
	_busy = false
	if not is_inside_tree() or d.car == null:
		vis.queue_free()
		return
	var v := Vehicle.new()
	d.add_child(v)
	v.setup(CarDB.spec(id), vis)
	v.region_fn = d.world.ground_surface
	v.assist = 1.0
	v.grip_scale = d.car.grip_scale
	v.place(pose, 8.0)
	vis.set_lights(d.world.sky.night > 0.3)
	var ai2 := AIDriver.new()
	v.add_child(ai2)
	ai2.setup(v, rt, 0.0, 0.92)
	ai2.polite = true
	ai2.speed_cap = _rng.randf_range(13.0, 21.0)
	ai2.pace = 0.8
	ai2.active = true
	cars.append(ai2)
	_share()


func _extend(ai: AIDriver) -> void:
	var nodes: Array = ai.route.nodes
	if nodes.size() < 2:
		return
	var names := _walk(nodes[nodes.size() - 1], nodes[nodes.size() - 2], 1600.0)
	if names.size() < 2:
		# dead end: turn round and go back the way it came
		names = _walk(nodes[nodes.size() - 1], "", 1600.0)
		if names.size() < 2:
			return
	var rt := Route.through(d.world.net, names, false, 2.1)
	if rt.pts.size() < 12:
		return
	ai.route = rt
	ai.idx = rt.closest(ai.car.global_position)
	ai._last_idx = ai.idx
	ai.finished = false


func _share() -> void:
	var all: Array = [d.car]
	for ai in cars:
		all.append(ai.car)
	for ai in cars:
		ai.others = all


## The player hooted: nearby cars hoot back and move along a little quicker.
func honk(from: Vector3) -> void:
	var k := 0
	for ai in cars:
		if ai.car.global_position.distance_to(from) < 45.0:
			ai.speed_cap = minf(ai.speed_cap + 4.0, 27.0)
			var tm := get_tree().create_timer(0.35 + 0.25 * k)
			var pitch := 1.12 + 0.1 * (k % 3)
			tm.timeout.connect(func() -> void: Sfx.play("horn", -9.0, pitch))
			k += 1
			if k >= 2:
				break


func positions() -> Array:
	var out := []
	for ai in cars:
		out.append(Vector2(ai.car.global_position.x, ai.car.global_position.z))
	return out
