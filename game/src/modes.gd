class_name Mode
extends Node
## Game modes. Each one is given the Drive scene (`d`) and runs the rules on top of it.

var d: Node                 # the Drive scene
var done := false


func setup() -> void:
	pass


func start() -> void:
	pass


func tick(_delta: float) -> void:
	pass


## Where to put the player back when they ask to be rescued. Returns null to use the nearest road.
func rescue() -> Variant:
	return null


func spawn_pose() -> Transform3D:
	var idx: int = d.world.find_road("C11", "C21")
	return d.world.road_pose(idx, 60.0, -3.3)


# ============================================================================ free roam

class FreeRoam extends Mode:
	var star_mm: MultiMesh
	var star_pos: Array[Vector3] = []
	var star_id: Array[String] = []
	var star_cells: Dictionary = {}
	var star_alive: PackedByteArray = PackedByteArray()
	var _district := ""
	var _best_kmh := 0.0
	var _session_stars := 0
	var _view_cool := 0.0

	func setup() -> void:
		_make_stars()

	func spawn_pose() -> Transform3D:
		var idx: int = d.world.find_road("C11", "C21")
		return d.world.road_pose(idx, 70.0, -3.3)

	func start() -> void:
		d.hud.toast("FREE ROAM", "Glyde Bay is yours to explore", Game.GOLD, 3.2)

	func _make_stars() -> void:
		var got: Array = Game.data.stars_got
		var got_set := {}
		for g in got:
			got_set[g] = true
		for r: RoadNet.Road in d.world.net.roads:
			var gap := 95.0 if r.type != "hwy" else 140.0
			var next := 30.0
			var k := 0
			for i in r.n:
				if r.dist[i] >= next and r.dist[i] < r.length - 20.0:
					next += gap
					k += 1
					var lat := (r.hw * 0.45) * (1.0 if k % 2 == 0 else -1.0)
					var p := r.at(i, lat, 1.15)
					var id := "s%d_%d" % [r.idx, k]
					if got_set.has(id):
						continue
					star_pos.append(p)
					star_id.append(id)
		star_alive.resize(star_pos.size())
		star_alive.fill(1)
		star_mm = MultiMesh.new()
		star_mm.transform_format = MultiMesh.TRANSFORM_3D
		star_mm.mesh = _star_mesh()
		star_mm.instance_count = star_pos.size()
		for i in star_pos.size():
			star_mm.set_instance_transform(i, Transform3D(Basis(), star_pos[i]))
			var key := _cell(star_pos[i])
			if not star_cells.has(key):
				star_cells[key] = PackedInt32Array()
			star_cells[key].append(i)
		var mmi := MultiMeshInstance3D.new()
		mmi.multimesh = star_mm
		mmi.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		mmi.visibility_range_end = 700.0
		d.world.add_child(mmi)

	func _cell(p: Vector3) -> int:
		return int(floor(p.x / 40.0)) * 4096 + int(floor(p.z / 40.0))

	func _star_mesh() -> ArrayMesh:
		var st := SurfaceTool.new()
		st.begin(Mesh.PRIMITIVE_TRIANGLES)
		var pts: Array[Vector2] = []
		for k in 10:
			var a := -PI * 0.5 + k * PI / 5.0
			var rr := 0.62 if k % 2 == 0 else 0.27
			pts.append(Vector2(cos(a), -sin(a)) * rr)
		for side: float in [-1.0, 1.0]:
			for k in 10:
				var a2 := pts[k]
				var b2 := pts[(k + 1) % 10]
				var vs := [Vector3(0, 0, 0.14 * side), Vector3(a2.x, a2.y, 0), Vector3(b2.x, b2.y, 0)]
				if side < 0.0:
					vs = [vs[0], vs[2], vs[1]]
				var n: Vector3 = ((vs[2] as Vector3) - (vs[0] as Vector3)).cross((vs[1] as Vector3) - (vs[0] as Vector3)).normalized()
				for v: Vector3 in vs:
					st.set_normal(n)
					st.add_vertex(v)
		var am := st.commit()
		var sm := ShaderMaterial.new()
		sm.shader = load("res://shaders/star.gdshader")
		am.surface_set_material(0, sm)
		return am

	func tick(delta: float) -> void:
		var car: Vehicle = d.car
		var p := car.global_position
		# pick up stars
		var cx := int(floor(p.x / 40.0))
		var cz := int(floor(p.z / 40.0))
		for ix in range(cx - 1, cx + 2):
			for iz in range(cz - 1, cz + 2):
				var key := ix * 4096 + iz
				if not star_cells.has(key):
					continue
				for i in star_cells[key]:
					if star_alive[i] == 1 and star_pos[i].distance_squared_to(p + Vector3(0, 0.6, 0)) < 12.0:
						star_alive[i] = 0
						star_mm.set_instance_transform(i, Transform3D(Basis().scaled(Vector3.ZERO), star_pos[i]))
						Game.data.stars_got.append(star_id[i])
						Game.add_stars(1)
						_session_stars += 1
						Sfx.play("pop", -6.0, 1.0 + (_session_stars % 5) * 0.06)
						Game.buzz(12)
						if _session_stars % 10 == 0:
							d.hud.toast("MASHA ALLAH!", "%d stars collected" % _session_stars)
							Sfx.say("mashaallah")
		# districts
		var name_: String = d.district_name(p.x, p.z)
		if name_ != _district:
			_district = name_
			if name_ != "":
				d.hud.show_place(name_)
		# discoveries
		_view_cool = maxf(_view_cool - delta, 0.0)
		for k in d.world.wd.places:
			var pl: Dictionary = d.world.wd.places[k]
			if Vector2(p.x, p.z).distance_to(pl.pos) < 85.0:
				if not (k in Game.data.found):
					Game.data.found.append(k)
					Game.add_stars(5)
					d.hud.toast("DISCOVERED", "%s   +5 stars" % pl.name, Game.GOLD, 3.4)
					Sfx.play("sparkle", -4.0)
				if pl.kind == "view" and _view_cool <= 0.0 and car.speed < 12.0:
					_view_cool = 120.0
					d.hud.show_caption("Subhan Allah — what a view", "سُبْحَانَ الله", 5.0)
					Sfx.say("subhanallah")
		if car.kmh > _best_kmh + 25.0 and car.kmh > 120.0:
			_best_kmh = car.kmh
			d.hud.toast("%d km/h" % int(car.kmh), "New top speed this drive", Color.WHITE, 2.0)
		var left := 0
		for a in star_alive:
			left += a
		d.hud.dyn_markers = _near_star_markers(p)

	func _near_star_markers(p: Vector3) -> Array:
		var out := []
		var cx := int(floor(p.x / 40.0))
		var cz := int(floor(p.z / 40.0))
		for ix in range(cx - 6, cx + 7):
			for iz in range(cz - 6, cz + 7):
				var key := ix * 4096 + iz
				if star_cells.has(key):
					for i in star_cells[key]:
						if star_alive[i] == 1:
							out.append({"pos": Vector2(star_pos[i].x, star_pos[i].z), "kind": "star"})
		return out


# ============================================================================ race / time trial

class Race extends Mode:
	var ev: Dictionary
	var route: Route
	var rivals: Array[AIDriver] = []
	var idx := 0
	var lap := 0
	var progress := 0.0
	var t := 0.0
	var phase := 0             # 0 grid, 1 countdown, 2 racing, 3 finished
	var cd := 0.0
	var last_cd := 4
	var laps := 1
	var wrong_t := 0.0
	var start_s := 46.0
	var finish_pos := 0
	var _last_idx := 0
	var gates: MultiMeshInstance3D

	func setup() -> void:
		ev = d.event
		laps = ev.get("laps", 1)
		route = Route.through(d.world.net, ev.nodes, ev.get("closed", false), 0.0)
		d.hud.route = route.flat()
		if route.closed:
			# line up on the run to the start line; crossing it begins lap 1
			start_s = route.length - 70.0
			lap = -1
		var n_riv: int = ev.get("rivals", 0)
		var tier: int = d.car.spec.tier
		var pool := []
		for c in CarDB.CARS:
			if absi(int(c.tier) - tier) <= (0 if tier >= 2 else 1) and c.id != d.car.spec.id:
				pool.append(c.id)
		if pool.size() < 2:
			for c in CarDB.CARS:
				if absi(int(c.tier) - tier) <= 1 and c.id != d.car.spec.id:
					pool.append(c.id)
		pool.shuffle()
		var all_cars: Array = [d.car]
		for k in n_riv:
			var id: String = pool[k % pool.size()]
			var paint: Dictionary = CarDB.PAINTS[(k * 5 + 3) % CarDB.PAINTS.size()]
			var vis: CarVisual = await CarVisual.create(d.get_tree(), id, paint, false)
			var v := Vehicle.new()
			d.add_child(v)
			v.setup(CarDB.spec(id), vis)
			v.region_fn = d.world.ground_surface
			v.assist = 1.0
			v.grip_scale = d.car.grip_scale
			var slot := k if k < 3 else k + 1          # the player takes slot 3 (second row)
			v.place(_grid_pose(slot))
			v.frozen = true
			var ai := AIDriver.new()
			v.add_child(ai)
			ai.setup(v, route, -2.4 if slot % 2 == 0 else 2.4, lerpf(1.0, 0.9, float(k) / maxf(n_riv - 1, 1)))
			ai.lap = lap
			rivals.append(ai)
			all_cars.append(v)
			vis.set_lights(d.world.sky.night > 0.3)
		for ai in rivals:
			ai.others = all_cars
		_make_gates()

	func _grid_pose(slot: int) -> Transform3D:
		var row := slot / 2
		var lat := -2.6 if slot % 2 == 0 else 2.6
		return route.pose_at(maxf(start_s - 8.0 - row * 9.0, 4.0), lat)

	func spawn_pose() -> Transform3D:
		return _grid_pose(3 if int(ev.get("rivals", 0)) > 0 else 0)

	func _make_gates() -> void:
		# gold chevrons along the route so the way is always obvious
		var st := SurfaceTool.new()
		st.begin(Mesh.PRIMITIVE_TRIANGLES)
		var vs := [Vector3(-1.1, 0, 0.5), Vector3(0, 0, -0.5), Vector3(1.1, 0, 0.5), Vector3(0.75, 0, 0.5), Vector3(0, 0, -0.05), Vector3(-0.75, 0, 0.5)]
		for tri in [[0, 1, 4], [0, 4, 5], [1, 2, 3], [1, 3, 4]]:
			for k: int in tri:
				st.set_normal(Vector3.UP)
				st.add_vertex(vs[k])
		var mesh := st.commit()
		var m := StandardMaterial3D.new()
		m.albedo_color = Color(Game.GOLD, 0.85)
		m.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		m.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
		m.cull_mode = BaseMaterial3D.CULL_DISABLED
		mesh.surface_set_material(0, m)
		var mm := MultiMesh.new()
		mm.transform_format = MultiMesh.TRANSFORM_3D
		mm.mesh = mesh
		var spots := []
		var s := 60.0
		while s < route.length - 10.0:
			spots.append(s)
			s += 70.0
		mm.instance_count = spots.size()
		for i in spots.size():
			var xf := route.pose_at(spots[i], 0.0)
			xf.origin += Vector3(0, 0.05, 0)
			mm.set_instance_transform(i, xf.scaled_local(Vector3(1.6, 1.0, 1.6)))
		gates = MultiMeshInstance3D.new()
		gates.multimesh = mm
		gates.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		gates.visibility_range_end = 260.0
		d.world.add_child(gates)

	func start() -> void:
		phase = 1
		cd = 3.999
		d.car.frozen = true
		idx = route.closest(d.car.global_position)
		_last_idx = idx
		d.hud.banner_text = ev.name
		d.hud.banner_sub = ""

	func rescue() -> Variant:
		return route.pose_at(route.dist[idx], 0.0)

	func tick(delta: float) -> void:
		var car: Vehicle = d.car
		if phase == 1:
			cd -= delta
			var n := int(ceil(cd))
			if n != last_cd and n >= 1 and n <= 3:
				last_cd = n
				d.hud.countdown(str(n))
				Sfx.play("beep", -4.0)
			if cd <= 0.0:
				phase = 2
				car.frozen = false
				for ai in rivals:
					ai.car.frozen = false
					ai.active = true
				d.hud.countdown("GO!")
				Sfx.play("beep_go", -2.0)
				Game.buzz(60)
			return
		if phase == 3:
			return
		t += delta
		var n_pts := route.pts.size()
		idx = route.advance(idx, car.global_position)
		if route.closed and idx < _last_idx - n_pts / 2:
			lap += 1
			if lap < laps:
				d.hud.toast("LAP %d" % (lap + 1), "", Color.WHITE, 1.6)
				Sfx.play("pop", -6.0)
		elif route.closed and idx > _last_idx + n_pts / 2:
			lap -= 1
		_last_idx = idx
		progress = lap * route.length + route.dist[idx]
		# wrong way?
		var dir := route.dir_at(idx)
		if car.speed > 6.0 and car.linear_velocity.normalized().dot(dir) < -0.4:
			wrong_t += delta
			if wrong_t > 1.5:
				wrong_t = -3.0
				d.hud.toast("TURN AROUND", "", Game.RED, 1.8)
		else:
			wrong_t = minf(wrong_t + delta, 0.0) if wrong_t < 0.0 else 0.0
		# positions and fair play: rivals wait a little for a slower player and push a faster one
		var pos := 1
		var mk := []
		for ai in rivals:
			if ai.progress > progress:
				pos += 1
			var gap := ai.progress - progress
			ai.pace = clampf(1.0 - gap * 0.0022, 0.8, 1.1)
			mk.append({"pos": Vector2(ai.car.global_position.x, ai.car.global_position.z), "kind": "rival"})
		d.hud.dyn_markers = mk
		var rc := {"time": t}
		if rivals.size() > 0:
			rc["pos"] = pos
			rc["total"] = rivals.size() + 1
		if laps > 1:
			rc["lap"] = clampi(lap + 1, 1, laps)
			rc["laps"] = laps
		d.hud.race = rc
		var total := route.length * laps
		var finished := false
		if route.closed:
			finished = lap >= laps
		else:
			finished = idx >= n_pts - 4
		if finished:
			phase = 3
			finish_pos = pos
			for ai in rivals:
				ai.pace = 0.85
			_finish()

	func _finish() -> void:
		var stars := 6
		var title := "FINISHED"
		var medal := 0
		if rivals.size() > 0:
			stars = [0, 30, 20, 12, 8, 6, 6, 6][clampi(finish_pos, 1, 7)]
			medal = 3 if finish_pos == 1 else (2 if finish_pos == 2 else (1 if finish_pos == 3 else 0))
			title = ["", "1st PLACE!", "2nd PLACE", "3rd PLACE", "4th", "5th", "6th", "7th"][clampi(finish_pos, 1, 7)]
		else:
			var ref: float = ev.get("ref", 25.0) * (0.75 + 0.1 * d.car.spec.tier)
			var gold := route.length * laps / ref
			if t <= gold:
				medal = 3
			elif t <= gold * 1.18:
				medal = 2
			elif t <= gold * 1.4:
				medal = 1
			stars = [8, 14, 22, 32][medal]
			title = ["WELL DRIVEN", "BRONZE TIME", "SILVER TIME", "GOLD TIME!"][medal]
		var best: float = Game.data.best.get(ev.id, 0.0)
		var new_best := best <= 0.0 or t < best
		if new_best:
			Game.data.best[ev.id] = t
		Game.data.medals[ev.id] = maxi(int(Game.data.medals.get(ev.id, 0)), medal)
		Game.add_stars(stars)
		var lines := ["Time  %s" % d.hud._fmt_time(t)]
		if new_best:
			lines.append("New personal best!")
		elif best > 0.0:
			lines.append("Your best  %s" % d.hud._fmt_time(best))
		d.finish(title, lines, stars, medal, "alhamdulillah" if medal > 0 else "inshaallah")


# ============================================================================ deliveries, good deeds, tours

class Delivery extends Mode:
	var ev: Dictionary
	var target := Vector2.ZERO
	var target_name := ""
	var pickup := Vector2.ZERO
	var has_pickup := false
	var loaded := true
	var comfort := 1.0
	var time_left := -1.0
	var t := 0.0
	var beacon: MeshInstance3D
	var _route_t := 0.0
	var stops: Array = []
	var visited: Array = []
	var _arrive_t := 0.0
	var is_delivery := false

	func _place_pos(key: String) -> Vector2:
		return d.world.wd.places[key].pos

	func _road_point(p: Vector2) -> Vector2:
		var q: Dictionary = d.world.net.nearest(p.x, p.y, 300.0)
		if q.is_empty():
			return p
		var r: RoadNet.Road = q.road
		var i: int = q.i
		var side := signf(q.lat) if absf(q.lat) > 0.5 else 1.0
		var pt := r.at(i, side * minf(r.hw * 0.55, 3.0))
		return Vector2(pt.x, pt.z)

	func setup() -> void:
		ev = d.event
		is_delivery = ev.kind == "delivery"
		if ev.kind == "tour":
			for s in ev.stops:
				stops.append({"key": s, "pos": _road_point(_place_pos(s)), "name": d.world.wd.places[s].name})
		else:
			if ev.has("to"):
				target = _road_point(_place_pos(ev.to))
				target_name = d.world.wd.places[ev.to].name
			else:
				target = _road_point(ev.to_pos)
				target_name = ev.get("to_name", "the destination")
			if ev.has("from"):
				pickup = _road_point(_place_pos(ev.from))
			elif ev.has("from_pos"):
				pickup = _road_point(ev.from_pos)
			has_pickup = ev.has("from") or ev.has("from_pos")
		time_left = ev.get("time", -1.0)
		beacon = MeshInstance3D.new()
		var cm := CylinderMesh.new()
		cm.top_radius = 5.0
		cm.bottom_radius = 5.0
		cm.height = 60.0
		cm.radial_segments = 20
		cm.cap_top = false
		cm.cap_bottom = false
		beacon.mesh = cm
		var m := ShaderMaterial.new()
		m.shader = load("res://shaders/beacon.gdshader")
		beacon.material_override = m
		beacon.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		d.world.add_child(beacon)

	func spawn_pose() -> Transform3D:
		var p := pickup
		if ev.kind == "tour":
			return super.spawn_pose()
		if ev.has("start"):
			p = d.world.net.junctions[ev.start].pos + Vector2(40, 0)
		var q: Dictionary = d.world.net.nearest(p.x, p.y, 300.0)
		if q.is_empty():
			return super.spawn_pose()
		var r: RoadNet.Road = q.road
		var di: float = clampf(r.dist[q.i], 14.0, r.length - 14.0)
		# face the way that leads towards the target
		var fwd := Vector2(r.tx[q.i], r.tz[q.i])
		var back := fwd.dot(target - p) < 0.0
		return d.world.road_pose(r.idx, di, -r.hw * 0.45 if not back else r.hw * 0.45, back)

	func start() -> void:
		if ev.kind == "tour":
			_next_stop()
			d.hud.toast(ev.name.to_upper(), ev.sub, Game.GOLD, 3.5)
			return
		loaded = true
		d.hud.toast(ev.name.to_upper(), ev.sub, Game.GOLD, 4.0)
		d.hud.banner_text = "Drive to " + target_name
		_set_target(target)
		if is_delivery:
			d.hud.meter = {"label": "COMFORT IN MOTION", "value": 1.0, "col": Game.GOLD}

	func _next_stop() -> void:
		var p := Vector2(d.car.global_position.x, d.car.global_position.z)
		var best := -1
		var bd := 1e12
		for i in stops.size():
			if stops[i].key in visited:
				continue
			var dd := p.distance_squared_to(stops[i].pos)
			if dd < bd:
				bd = dd
				best = i
		if best < 0:
			return
		target = stops[best].pos
		target_name = stops[best].name
		d.hud.banner_text = "Visit " + target_name
		d.hud.banner_sub = "%d / %d" % [visited.size(), stops.size()]
		_set_target(target)

	func _set_target(p: Vector2) -> void:
		var y: float = d.world.ground_y(p.x, p.y)
		beacon.position = Vector3(p.x, y + 30.0, p.y)
		d.hud.objective_pos = p
		_route_t = 0.0

	func _reroute() -> void:
		var net: RoadNet = d.world.net
		var p := Vector2(d.car.global_position.x, d.car.global_position.z)
		var a := Route.nearest_node(net, p)
		var b := Route.nearest_node(net, target)
		var names := Route.find_path(net, a, b)
		var flat := PackedVector2Array()
		if names.size() >= 2:
			var rt := Route.through(net, names, false, 0.0)
			flat = rt.flat()
			# start the line at the car, end it at the target
			var start_i := 0
			var bd := 1e12
			for i in flat.size():
				var dd := flat[i].distance_squared_to(p)
				if dd < bd:
					bd = dd
					start_i = i
			flat = flat.slice(start_i)
			var end_i := flat.size() - 1
			bd = 1e12
			for i in flat.size():
				var dd2 := flat[i].distance_squared_to(target)
				if dd2 < bd:
					bd = dd2
					end_i = i
			flat = flat.slice(0, end_i + 1)
		flat.insert(0, p)
		flat.append(target)
		d.hud.route = flat

	func tick(delta: float) -> void:
		if done:
			return
		var car: Vehicle = d.car
		t += delta
		_route_t -= delta
		if _route_t <= 0.0:
			_route_t = 2.0
			_reroute()
		var p := Vector2(car.global_position.x, car.global_position.z)
		var dist := p.distance_to(target)
		if ev.kind != "tour":
			d.hud.banner_sub = ("%d m" % int(dist)) if dist < 1000.0 else ("%.1f km" % (dist / 1000.0))
		if time_left > 0.0:
			time_left = maxf(time_left - delta, 0.0)
			d.hud.race = {"time": time_left}
		if is_delivery:
			# smooth driving keeps the recliner comfortable
			var rough := maxf(absf(car.g_lat) - 0.55, 0.0) * 0.5 + maxf(absf(car.g_long) - 0.65, 0.0) * 0.45
			if car.surface != "road" and car.grounded > 0 and car.speed > 5.0:
				rough += 0.12
			comfort = clampf(comfort - rough * delta * 0.35, 0.0, 1.0)
			d.hud.meter = {"label": "COMFORT IN MOTION", "value": comfort, "col": Game.GOLD if comfort > 0.5 else Game.RED}
		if dist < 17.0 and car.kmh < 14.0:
			_arrive_t += delta
			if _arrive_t > 0.5:
				_arrive_t = 0.0
				_arrived()
		else:
			_arrive_t = 0.0

	func _arrived() -> void:
		if ev.kind == "tour":
			for s in stops:
				if s.pos == target and not (s.key in visited):
					visited.append(s.key)
			Sfx.play("sparkle", -4.0)
			d.hud.toast("%d of %d" % [visited.size(), stops.size()], target_name, Game.GOLD, 2.6)
			if visited.size() >= stops.size():
				done = true
				Game.add_stars(40)
				d.finish("JOURNEY COMPLETE", ["You visited all four masjids", "Time  %s" % d.hud._fmt_time(t)], 40, 3, "alhamdulillah")
			else:
				_next_stop()
			return
		done = true
		var stars := 15
		var lines := []
		var medal := 2
		if is_delivery:
			stars = 10 + int(round(comfort * 25.0))
			medal = 3 if comfort > 0.8 else (2 if comfort > 0.5 else 1)
			lines.append("Comfort in Motion  %d%%" % int(comfort * 100.0))
			lines.append("The recliner arrived %s" % ("in perfect shape" if comfort > 0.8 else ("safely" if comfort > 0.5 else "a little shaken — drive gently next time")))
		else:
			var on_time := time_left != 0.0
			stars = 30 if on_time else 15
			medal = 3 if on_time else 1
			lines.append("Arrived on time, masha Allah" if on_time else "A little late — leave earlier next time, in sha Allah")
			Game.data.deeds[ev.id] = int(Game.data.deeds.get(ev.id, 0)) + 1
		Game.data.medals[ev.id] = maxi(int(Game.data.medals.get(ev.id, 0)), medal)
		Game.add_stars(stars)
		d.finish("JAZAK ALLAH KHAIR" if not is_delivery else "DELIVERED", lines, stars, medal, "jazakallah" if not is_delivery else "alhamdulillah")
