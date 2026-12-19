class_name Vehicle
extends RigidBody3D
## A car: four suspension rays, a tyre model with a grip circle, engine + automatic gearbox,
## aero, brakes, nitro and driving assists. Used by the player and by the rival drivers.

signal shifted(gear: int, up: bool)
signal landed(impact: float)
signal bumped(impact: float)

# ---- inputs (set by a controller every frame)
var steer_in := 0.0          # -1 left .. +1 right
var throttle_in := 0.0
var brake_in := 0.0
var handbrake := false
var boost_in := false
var reverse := false
var assist := 1.0            # 1 = easy (full help), 0 = pro
var grip_scale := 1.0        # weather
var frozen := false          # held still (countdown, menus)

# ---- read-outs
var speed := 0.0             # m/s
var speed_fwd := 0.0
var kmh := 0.0
var rpm01 := 0.2
var gear := 1
var gear_count := 6
var boost := 1.0             # nitro tank 0..1
var boosting := false
var grounded := 0
var slide := 0.0             # 0..1 how much the tyres are sliding sideways
var spin := 0.0              # 0..1 wheel spin under power
var surface := "road"
var steer_angle := 0.0
var shifting := 0.0
var g_long := 0.0
var g_lat := 0.0
var airtime := 0.0
var top_ms := 50.0
var is_ev := false

# ---- set-up
var spec: Dictionary
var visual: CarVisual
var wheel_pos: Array[Vector3] = []
var wheel_r: Array[float] = []
var wheel_k: Array[float] = []
var wheel_c: Array[float] = []
var wheel_load: Array[float] = []
var comp: Array[float] = [0.0, 0.0, 0.0, 0.0]
var wheel_spin: Array[float] = [0.0, 0.0, 0.0, 0.0]
var wheel_omega: Array[float] = [0.0, 0.0, 0.0, 0.0]
var wheel_ground: Array[bool] = [false, false, false, false]
var wheel_slip: Array[float] = [0.0, 0.0, 0.0, 0.0]
var wheel_hit: Array[Vector3] = [Vector3.ZERO, Vector3.ZERO, Vector3.ZERO, Vector3.ZERO]
var wheel_surface: Array[String] = ["road", "road", "road", "road"]
var driven: Array[bool] = [false, false, true, true]
var wheelbase := 2.6
var track_w := 1.6
var com_local := Vector3(0, 0.4, 0)
var power_w := 100000.0
var k_drag := 0.5
var k_down := 0.0
var gear_top: Array[float] = []
var grip := 1.0
var yaw_inertia := 2000.0
var max_steer_now := 0.5
var brake_force := 0.0
var region_fn: Callable       # (x, z) -> surface name for bare ground

const TRAVEL_UP := 0.13
const TRAVEL_DN := 0.11
const SURF := {
	"road": {"mu": 1.0, "drag": 0.0, "rumble": 0.0},
	"rumble": {"mu": 0.95, "drag": 0.0, "rumble": 0.6},
	"gravel": {"mu": 0.72, "drag": 0.35, "rumble": 0.35},
	"grass": {"mu": 0.62, "drag": 0.55, "rumble": 0.25},
	"sand": {"mu": 0.55, "drag": 0.9, "rumble": 0.2},
	"wall": {"mu": 0.8, "drag": 0.0, "rumble": 0.0},
}

var _ray := PhysicsRayQueryParameters3D.new()
var _shift_cool := 0.0
var _prev_vel := Vector3.ZERO
var _was_air := false
var _flip_t := 0.0
var _last_contact_t := 0.0


func setup(sp: Dictionary, vis: CarVisual) -> void:
	spec = sp
	visual = vis
	add_child(vis)
	mass = sp.mass
	grip = sp.grip
	is_ev = sp.eng == "ev"
	# wheels: FL, FR, RL, RR
	wheel_pos = vis.wheel_rest.duplicate()
	wheel_r = vis.wheel_radius.duplicate()
	var zf := (wheel_pos[0].z + wheel_pos[1].z) * 0.5
	var zr := (wheel_pos[2].z + wheel_pos[3].z) * 0.5
	wheelbase = absf(zr - zf)
	track_w = absf(wheel_pos[1].x - wheel_pos[0].x)
	var front_w := 0.5
	if sp.drive == "F":
		front_w = 0.58
	elif sp.drive == "R" and sp.tier >= 4:
		front_w = 0.45
	var com_h := clampf(vis.size.y * 0.30, 0.34, 0.6)
	com_local = Vector3(0.0, com_h, lerpf(zr, zf, front_w))
	center_of_mass_mode = RigidBody3D.CENTER_OF_MASS_MODE_CUSTOM
	center_of_mass = com_local
	driven = [sp.drive != "R", sp.drive != "R", sp.drive != "F", sp.drive != "F"]
	var g := 9.81
	for i in 4:
		var share := front_w * 0.5 if i < 2 else (1.0 - front_w) * 0.5
		var load_ := mass * g * share
		wheel_load.append(load_)
		var k := load_ / TRAVEL_DN
		wheel_k.append(k)
		wheel_c.append(2.0 * 0.5 * sqrt(k * mass * share))
	# body collision: a box lifted off the ground so kerbs and bumps go under it
	var cs := CollisionShape3D.new()
	var box := BoxShape3D.new()
	var clear := 0.3
	box.size = Vector3(vis.size.x - 0.12, maxf(vis.size.y - clear - 0.05, 0.4), vis.size.z - 0.1)
	cs.shape = box
	cs.position = Vector3(0, clear + box.size.y * 0.5, vis.center.z)
	add_child(cs)
	collision_layer = 2
	collision_mask = 1 | 2
	var pm := PhysicsMaterial.new()
	pm.friction = 0.25
	pm.bounce = 0.05
	physics_material_override = pm
	contact_monitor = true
	max_contacts_reported = 4
	linear_damp_mode = RigidBody3D.DAMP_MODE_REPLACE
	angular_damp_mode = RigidBody3D.DAMP_MODE_REPLACE
	linear_damp = 0.0
	angular_damp = 0.05
	continuous_cd = true
	can_sleep = false
	# engine
	power_w = sp.kw * 1000.0 * 0.9
	top_ms = sp.top / 3.6
	gear_count = 1 if is_ev else (5 if sp.tier <= 2 else (6 if sp.tier <= 4 else 7))
	var roll := mass * g * 0.012
	k_drag = maxf((power_w / top_ms - roll) / (top_ms * top_ms), 0.05)
	gear_top.clear()
	var ratio := 1.36
	for i in gear_count:
		gear_top.append(top_ms * 1.04 * pow(ratio, float(i - (gear_count - 1))))
	# downforce: sporty cars are pressed into the road at speed
	var df_tab: Array[float] = [0.0, 0.05, 0.1, 0.25, 0.55, 0.9]      # in g at 250 km/h
	var df_g: float = df_tab[int(sp.tier)]
	k_down = mass * g * df_g / (69.4 * 69.4)
	brake_force = mass * g * (0.95 + 0.08 * sp.tier)
	yaw_inertia = mass * (wheelbase * wheelbase + track_w * track_w) / 12.0 * 1.6
	_ray.collision_mask = 1
	_ray.exclude = [get_rid()]
	body_entered.connect(_on_body_entered)


func _on_body_entered(_b: Node) -> void:
	var now := Time.get_ticks_msec() / 1000.0
	if now - _last_contact_t > 0.3:
		_last_contact_t = now
		bumped.emit(clampf((_prev_vel - linear_velocity).length() / 12.0, 0.05, 1.0))


func place(xf: Transform3D, forward_speed: float = 0.0) -> void:
	global_transform = xf
	linear_velocity = -xf.basis.z * forward_speed
	angular_velocity = Vector3.ZERO
	_prev_vel = linear_velocity
	for i in 4:
		comp[i] = TRAVEL_DN
	gear = 1
	reset_physics_interpolation()


func _power_frac(x: float) -> float:
	if is_ev:
		return 1.0 if x < 1.0 else 0.0
	if x > 1.0:
		return 0.0
	return clampf((0.36 + 1.12 * x - 0.46 * x * x) / 1.02, 0.0, 1.0)


func _curve(x: float) -> float:
	# tyre force vs slip: rises to a peak at x = 1 then eases off a little
	if x < 1.0:
		return x * (3.0 - x * x) * 0.5
	return 1.0 - 0.14 * smoothstep(1.0, 3.5, x)


func _physics_process(delta: float) -> void:
	var xf := global_transform
	var up := xf.basis.y
	var fwd := -xf.basis.z
	var right := xf.basis.x
	var vel := linear_velocity
	var com_g := xf * com_local
	speed = vel.length()
	speed_fwd = vel.dot(fwd)
	kmh = speed * 3.6
	var v_lat_body := vel.dot(right)
	var acc := (vel - _prev_vel) / delta
	_prev_vel = vel
	g_long = lerpf(g_long, acc.dot(fwd) / 9.81, 0.15)
	g_lat = lerpf(g_lat, acc.dot(right) / 9.81, 0.15)

	if frozen:
		throttle_in = 0.0
		brake_in = 1.0
		steer_in = 0.0

	# ---------- steering: never more lock than the tyres can use at this speed
	var a_max := 9.81 * grip * grip_scale * 1.05
	# the lock needed to corner at the grip limit, plus room for the tyres' slip angle
	var lim := atan(wheelbase * a_max / maxf(speed * speed, 1.0)) + lerpf(0.075, 0.05, assist)
	var max_steer := clampf(lim, deg_to_rad(2.5), deg_to_rad(34.0))
	max_steer_now = max_steer
	var target := steer_in * max_steer
	if assist > 0.0 and speed > 8.0 and grounded >= 2 and not handbrake:
		# help catch a slide: once the tail steps out, point the front wheels where the car is really going
		var beta := atan2(v_lat_body, maxf(absf(speed_fwd), 1.0))
		var dead := 0.07
		if absf(beta) > dead:
			target += clampf((beta - signf(beta) * dead) * 0.9 * assist, -deg_to_rad(10.0), deg_to_rad(10.0))
	var rate := lerpf(2.6, 1.3, clampf(speed / 70.0, 0.0, 1.0))
	if absf(target) < absf(steer_angle):
		rate *= 1.7
	steer_angle = move_toward(steer_angle, target, rate * delta)

	# ---------- engine and gearbox
	var dir := -1.0 if reverse else 1.0
	var v_drive := maxf(speed_fwd * dir, 0.0)
	_shift_cool = maxf(_shift_cool - delta, 0.0)
	shifting = maxf(shifting - delta, 0.0)
	var top_g: float = gear_top[gear - 1] if not reverse else 13.0
	if not reverse and gear_count > 1 and _shift_cool <= 0.0 and grounded >= 2:
		if v_drive > top_g * 0.955 and gear < gear_count and throttle_in > 0.2:
			gear += 1
			shifting = 0.16 if spec.tier <= 3 else 0.09
			_shift_cool = 0.45
			shifted.emit(gear, true)
		elif gear > 1 and v_drive < gear_top[gear - 2] * (0.62 + 0.22 * throttle_in):
			gear -= 1
			shifting = 0.1
			_shift_cool = 0.35
			shifted.emit(gear, false)
		top_g = gear_top[gear - 1]
	var x := clampf(v_drive / top_g, 0.0, 1.05)
	var rpm_t := lerpf(0.16, 1.0, x)
	if gear == 1 or reverse:
		rpm_t = maxf(rpm_t, 0.16 + 0.42 * throttle_in * (1.0 - clampf(v_drive / (top_g * 0.6), 0.0, 1.0)))
	if grounded == 0:
		rpm_t = maxf(rpm_t, 0.3 + 0.65 * throttle_in)
	rpm01 = lerpf(rpm01, rpm_t, clampf(delta * (18.0 if shifting <= 0.0 else 9.0), 0.0, 1.0))
	# nitro
	boosting = boost_in and boost > 0.02 and not reverse and throttle_in > 0.1
	if boosting:
		boost = maxf(boost - delta * 0.22, 0.0)
	else:
		boost = minf(boost + delta * (0.045 + 0.1 * slide), 1.0)
	var p := power_w * _power_frac(x) * throttle_in
	if boosting:
		p = p * 1.45 + power_w * 0.25
	if shifting > 0.0:
		p *= 0.15
	var f_drive_total := p / maxf(v_drive, 12.0 if is_ev else 5.5)
	if reverse:
		f_drive_total = minf(f_drive_total, mass * 4.0) if v_drive < 12.0 else 0.0
	var f_engine_brake := 0.0
	if throttle_in < 0.05 and absf(speed_fwd) > 1.0:
		f_engine_brake = mass * (0.5 + 0.9 * rpm01) * (0.35 if is_ev else 1.0)
	var n_driven := 0
	for i in 4:
		if driven[i]:
			n_driven += 1

	# ---------- wheels
	var space := get_world_3d().direct_space_state
	var ground_n := 0
	var slide_acc := 0.0
	var spin_acc := 0.0
	var surf_votes := {}
	var hold := throttle_in < 0.05 and speed < 1.2
	for i in 4:
		var front := i < 2
		var rest := wheel_pos[i]
		var r := wheel_r[i]
		var top := xf * (rest + Vector3(0, TRAVEL_UP, 0))
		var ray_len := TRAVEL_UP + TRAVEL_DN + r
		_ray.from = top
		_ray.to = top - up * ray_len
		var hit := space.intersect_ray(_ray)
		if hit.is_empty():
			wheel_ground[i] = false
			comp[i] = move_toward(comp[i], 0.0, delta * 1.5)
			wheel_omega[i] = lerpf(wheel_omega[i], (speed_fwd / r) if not driven[i] else wheel_omega[i] + throttle_in * 40.0 * delta, 0.05)
			wheel_slip[i] = 0.0
			continue
		ground_n += 1
		wheel_ground[i] = true
		var hp: Vector3 = hit.position
		var n: Vector3 = hit.normal
		if n.dot(up) < 0.2:
			n = up
		wheel_hit[i] = hp
		var sname: String = "road"
		var col: Object = hit.collider
		if col != null and col.has_meta("surface"):
			sname = col.get_meta("surface")
			if sname == "grass" and region_fn.is_valid():
				sname = region_fn.call(hp.x, hp.z)
		wheel_surface[i] = sname
		surf_votes[sname] = surf_votes.get(sname, 0) + 1
		var sf: Dictionary = SURF.get(sname, SURF["road"])
		var cx := clampf(ray_len - top.distance_to(hp), 0.0, TRAVEL_UP + TRAVEL_DN)
		var cdot := (cx - comp[i]) / delta
		comp[i] = cx
		var fs := wheel_k[i] * cx + wheel_c[i] * cdot * (1.0 if cdot > 0.0 else 1.5)
		var xmax := TRAVEL_UP + TRAVEL_DN
		if cx > xmax * 0.82:
			fs += (cx - xmax * 0.82) * wheel_k[i] * 7.0
		fs = clampf(fs, 0.0, wheel_load[i] * 5.0)
		apply_force(n * fs, hp - xf.origin)
		# tyre frame on the ground plane
		var wf := fwd
		if front:
			wf = fwd.rotated(up, -steer_angle)
		wf = (wf - n * wf.dot(n)).normalized()
		var ws := wf.cross(n)
		var vc := vel + angular_velocity.cross(hp - com_g)
		var vx := vc.dot(wf)
		var vy := vc.dot(ws)
		var load_ratio := fs / wheel_load[i]
		var mu: float = grip * grip_scale * sf.mu * clampf(1.08 - 0.08 * load_ratio, 0.8, 1.08)
		var fmax := mu * fs
		if fmax < 1.0:
			wheel_slip[i] = 0.0
			continue
		# longitudinal demand
		var fx := 0.0
		if driven[i] and n_driven > 0:
			fx += dir * f_drive_total / n_driven
			fx -= signf(vx) * f_engine_brake / n_driven
		var bshare := 0.31 if front else 0.19
		var fb := brake_in * brake_force * bshare
		var locked := false
		if handbrake and not front:
			fb = fmax
			locked = true
		if hold:
			fb = maxf(fb, fmax * 0.6)
		var m_w := mass * 0.25
		if fb > 0.0:
			fx -= clampf(vx * m_w / delta * 0.5, -fb, fb)
		fx -= vx * (mass * 0.012 * 9.81 / 4.0) / maxf(absf(vx), 3.0)
		fx -= vx * sf.drag * m_w * 0.16
		# lateral
		var slip_n := (absf(vy) / maxf(absf(vx), 3.0)) / 0.12
		var lat_max := fmax * (0.5 if locked else 1.0)
		var fy := -signf(vy) * lat_max * _curve(slip_n)
		var fy_cap := absf(vy) * m_w / delta * 0.55
		fy = clampf(fy, -fy_cap, fy_cap)
		# grip circle
		var spinning := absf(fx) > fmax * 1.25 and absf(vx) < 30.0
		fx = clampf(fx, -fmax, fmax)
		if assist > 0.3 and not locked:
			# traction control keeps enough grip in hand for cornering
			var room := sqrt(maxf(1.0 - pow(fy / fmax, 2.0) * 0.9, 0.05))
			var fx_tc := clampf(fx, -fmax * room, fmax * room)
			fx = lerpf(fx, fx_tc, assist)
		var l := sqrt(pow(fx / fmax, 2.0) + pow(fy / fmax, 2.0))
		if l > 1.0:
			fx /= l
			fy /= l
		var app := hp + up * (com_local.y * (0.3 + 0.3 * assist))
		apply_force(wf * fx + ws * fy, app - xf.origin)
		wheel_slip[i] = clampf((slip_n - 0.9) * 0.6, 0.0, 1.0) * clampf(speed / 8.0, 0.0, 1.0)
		if spinning and driven[i] and throttle_in > 0.5:
			spin_acc += 1.0
			wheel_omega[i] = lerpf(wheel_omega[i], (absf(vx) + 9.0) / r * dir, 0.2)
		elif locked or (brake_in > 0.9 and absf(vx) < 0.5):
			wheel_omega[i] = lerpf(wheel_omega[i], 0.0, 0.3)
		else:
			wheel_omega[i] = vx / r
		slide_acc += wheel_slip[i]
	grounded = ground_n
	slide = lerpf(slide, slide_acc / 4.0, 0.2)
	spin = lerpf(spin, spin_acc / maxf(n_driven, 1), 0.2)
	var best := 0
	for k in surf_votes:
		if surf_votes[k] > best:
			best = surf_votes[k]
			surface = k
	for i in 4:
		wheel_spin[i] = fmod(wheel_spin[i] + wheel_omega[i] * delta, TAU)

	# ---------- anti-roll bars
	for ax in 2:
		var li := ax * 2
		var ri := li + 1
		if wheel_ground[li] or wheel_ground[ri]:
			var f := (comp[li] - comp[ri]) * wheel_k[li] * (0.7 + 0.5 * assist)
			apply_force(up * f, xf.basis * wheel_pos[li])
			apply_force(-up * f, xf.basis * wheel_pos[ri])

	# ---------- aero
	if speed > 0.5:
		apply_central_force(-vel * speed * k_drag)
		if ground_n > 0:
			apply_force(-up * k_down * speed * speed, xf.basis * Vector3(0, 0, com_local.z + wheelbase * 0.05))
	if boosting:
		apply_central_force(fwd * mass * 2.2)

	# ---------- stability help (easy mode): nudge the car to follow the steering
	if assist > 0.0 and ground_n >= 3 and speed > 5.0 and not handbrake:
		var yaw_rate := angular_velocity.dot(up)
		var want := speed_fwd * tan(steer_angle) / wheelbase * -1.0
		var cap := a_max / maxf(speed, 5.0)
		want = clampf(want, -cap, cap)
		apply_torque(up * (want - yaw_rate) * yaw_inertia * 2.2 * assist)

	# ---------- in the air: keep the car level so jumps land on the wheels
	if ground_n == 0:
		airtime += delta
		var level := up.cross(Vector3.UP)
		apply_torque(level * mass * 3.0 - angular_velocity * mass * 0.9)
		_was_air = true
	else:
		if _was_air and airtime > 0.25:
			landed.emit(clampf(airtime, 0.0, 2.0))
		_was_air = false
		airtime = 0.0

	# ---------- upside down for a while? ask to be put back
	if up.y < 0.25 and speed < 6.0:
		_flip_t += delta
	else:
		_flip_t = 0.0

	if visual:
		visual.sync(self)


func needs_rescue() -> bool:
	return _flip_t > 1.6 or global_position.y < -6.0
