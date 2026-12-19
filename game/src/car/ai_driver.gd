class_name AIDriver
extends Node
## Drives a Vehicle along a Route: looks ahead, slows for bends, keeps a lane, eases off when the player falls behind.

var car: Vehicle
var route: Route
var idx := 0
var lane := 0.0                 # metres right of the racing line it prefers
var skill := 1.0                # 0.8 gentle .. 1.05 quick
var lap := 0
var progress := 0.0             # metres raced (laps included)
var finished := false
var active := false
var pace := 1.0                 # adjusted by the race for fairness
var others: Array = []
var polite := false             # everyday traffic: waits behind others instead of darting round them
var speed_cap := 1000.0         # m/s
var _lane_now := 0.0
var _stuck := 0.0
var _last_idx := 0


func setup(v: Vehicle, r: Route, lane_: float, skill_: float) -> void:
	car = v
	route = r
	lane = lane_
	_lane_now = lane_
	skill = skill_
	idx = r.closest(v.global_position)
	_last_idx = idx


func _physics_process(delta: float) -> void:
	if car == null or route == null or route.pts.size() < 4:
		return
	if not active:
		car.throttle_in = 0.0
		car.brake_in = 1.0
		car.steer_in = 0.0
		return
	var n := route.pts.size()
	var pos := car.global_position
	idx = route.advance(idx, pos)
	if route.closed and idx < _last_idx - n / 2:
		lap += 1
	_last_idx = idx
	progress = lap * route.length + route.dist[idx]
	if not route.closed and idx >= n - 3:
		finished = true
	if finished and not route.closed:
		car.throttle_in = 0.0
		car.brake_in = 0.6
		car.steer_in = 0.0
		return
	var sp := car.speed
	# keep clear of a car just ahead in our lane
	var want_lane := lane
	var fwd := -car.global_transform.basis.z
	var right := car.global_transform.basis.x
	var slow := 1.0
	var follow := 1000.0
	for oo in others:
		if not is_instance_valid(oo) or oo == car:
			continue
		var o: Vehicle = oo
		var d := o.global_position - pos
		var ahead := d.dot(fwd)
		var side := d.dot(right)
		if polite:
			if ahead > 0.0 and ahead < 10.0 + sp * 1.3 and absf(side) < 2.1 + ahead * 0.04:
				# match the speed of whoever is in front, and stop a car's length behind
				var gap := ahead - 7.5
				follow = minf(follow, maxf(o.speed_fwd, 0.0) + gap * 0.6)
			continue
		if ahead > 0.0 and ahead < 9.0 + sp * 0.5 and absf(side) < 2.3:
			want_lane = lane + (2.6 if side < 0.0 else -2.6)
			if ahead < 6.0 and o.speed < sp:
				slow = 0.85
	var hw := route.half[idx]
	want_lane = clampf(want_lane, -hw + 1.2, hw - 1.2)
	_lane_now = move_toward(_lane_now, want_lane, delta * 2.2)
	# aim point
	var look := 7.0 + sp * 0.52
	var s := route.dist[idx] + look
	var tgt := route.at_dist(s)
	var ti := mini(idx + int(look / 4.0), n - 2)
	if route.closed:
		ti = posmod(idx + int(look / 4.0), n - 1)
	var tdir := route.dir_at(ti)
	var tright := tdir.cross(Vector3.UP).normalized()
	tgt += tright * _lane_now
	var to := tgt - pos
	to.y = 0.0
	var ld := maxf(to.length(), 1.0)
	var alpha := atan2(to.dot(right), to.dot(fwd))
	var delta_w := atan(2.0 * car.wheelbase * sin(alpha) / ld)
	car.steer_in = clampf(delta_w * 1.25 / maxf(car.max_steer_now, 0.02), -1.0, 1.0)
	# speed
	var vi := mini(idx + int(sp * 0.25 / 4.0) + 1, n - 1)
	if route.closed:
		vi = posmod(idx + int(sp * 0.25 / 4.0) + 1, n - 1)
	var grip_k := sqrt(car.grip * car.grip_scale)
	var vt := route.vmax[vi] * grip_k * skill * pace * slow
	vt = minf(vt, minf(speed_cap, maxf(follow, 0.0)))
	if polite and vt < 0.6:
		car.throttle_in = 0.0
		car.brake_in = 0.7
		car.boost_in = false
		_stuck = 0.0
		return
	if sp < vt - 0.8:
		car.throttle_in = clampf((vt - sp) * 0.5, 0.25, 1.0) * clampf(pace, 0.5, 1.0)
		car.brake_in = 0.0
	elif sp > vt + 1.5:
		car.throttle_in = 0.0
		car.brake_in = clampf((sp - vt) * 0.12, 0.1, 1.0)
	else:
		car.throttle_in = 0.25
		car.brake_in = 0.0
	car.boost_in = pace > 1.02 and sp > 20.0 and absf(car.steer_in) < 0.2
	# stuck? back onto the line
	if sp < 1.5:
		_stuck += delta
		if _stuck > 3.5:
			_stuck = 0.0
			car.place(route.pose_at(route.dist[idx], _lane_now), 6.0)
	else:
		_stuck = 0.0
	if car.needs_rescue():
		car.place(route.pose_at(route.dist[idx], _lane_now), 6.0)
