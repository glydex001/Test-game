class_name ChaseCam
extends Camera3D
## Follow camera. Swings out in slides, pulls back and widens with speed, shakes on bumps.

var target: Vehicle
var mode := 0                 # 0 chase, 1 far chase, 2 bonnet, 3 low bumper
var yaw := 0.0
var pitch := 0.0
var shake := 0.0
var _t := 0.0
var _fov := 62.0
var _dist := 6.0
var look_back := false
var orbit := 0.0              # extra yaw for photo / garage orbits
var ground_fn: Callable

const MODES := [
	{"dist": 5.6, "h": 1.75, "look_h": 1.05, "fov": 60.0},
	{"dist": 8.2, "h": 2.7, "look_h": 1.0, "fov": 58.0},
	{"dist": -0.1, "h": 1.02, "look_h": 0.95, "fov": 68.0},
	{"dist": -1.9, "h": 0.55, "look_h": 0.5, "fov": 74.0},
]


func _ready() -> void:
	top_level = true
	near = 0.12
	far = 5000.0
	physics_interpolation_mode = Node.PHYSICS_INTERPOLATION_MODE_OFF


func snap() -> void:
	if target == null:
		return
	var t := target.global_transform
	var f := -t.basis.z
	yaw = atan2(-f.x, -f.z)
	pitch = 0.0
	_update(1.0, true)


func kick(amount: float) -> void:
	shake = maxf(shake, amount)


func _process(delta: float) -> void:
	_update(delta, false)


func _update(delta: float, hard: bool) -> void:
	if target == null or not is_instance_valid(target):
		return
	_t += delta
	var t := target.get_global_transform_interpolated()
	var f := -t.basis.z
	var m: Dictionary = MODES[mode]
	var sp := target.speed
	var sp_n := clampf(sp / maxf(target.top_ms, 30.0), 0.0, 1.0)
	var want_fov: float = m.fov + 15.0 * pow(sp_n, 0.8) + (7.0 if target.boosting else 0.0)
	_fov = lerpf(_fov, want_fov, clampf(delta * 3.0, 0.0, 1.0)) if not hard else want_fov
	fov = _fov
	if mode >= 2:
		# on-car cameras ride with the body
		var basis_ := t.basis
		var pos: Vector3 = t.origin + basis_.y * m.h + f * (target.visual.size.z * 0.5 * (0.18 if mode == 2 else 1.0) + (0.0 if mode == 2 else 0.25))
		if mode == 2:
			pos = t.origin + basis_.y * (target.visual.size.y * 0.78) + f * (target.visual.size.z * 0.08)
		global_position = pos
		var tgt := pos + (f if not look_back else -f) * 20.0 - basis_.y * 0.6
		look_at(tgt, basis_.y.lerp(Vector3.UP, 0.6).normalized())
		_apply_shake(delta, sp_n)
		return
	# heading: mostly where the nose points, partly where the car is really going
	var head := f
	var vel := target.linear_velocity
	if sp > 4.0:
		var vd := vel / sp
		if vd.dot(f) > 0.0:
			head = (f * 0.62 + vd * 0.38).normalized()
	var want_yaw := atan2(-head.x, -head.z)
	if look_back:
		want_yaw += PI
	want_yaw += orbit
	var want_pitch := asin(clampf(f.y, -0.5, 0.5)) * 0.55
	var k := clampf(delta * (5.5 + 3.0 * sp_n), 0.0, 1.0)
	if hard:
		k = 1.0
	yaw = lerp_angle(yaw, want_yaw, k)
	pitch = lerpf(pitch, want_pitch, clampf(delta * 3.0, 0.0, 1.0) if not hard else 1.0)
	var want_dist: float = m.dist + 1.3 * sp_n + (0.9 if target.boosting else 0.0) + target.visual.size.z * 0.12
	_dist = lerpf(_dist, want_dist, clampf(delta * 2.5, 0.0, 1.0)) if not hard else want_dist
	var dirv := Vector3(-sin(yaw), 0.0, -cos(yaw))
	var h: float = m.h + target.visual.size.y * 0.22
	var pos2 := t.origin - dirv * _dist * cos(pitch) + Vector3.UP * (h - sin(pitch) * _dist * 0.6)
	if ground_fn.is_valid():
		var gy: float = ground_fn.call(pos2.x, pos2.z)
		pos2.y = maxf(pos2.y, gy + 0.7)
	global_position = pos2
	look_at(t.origin + Vector3.UP * m.look_h + dirv * (2.5 + 3.0 * sp_n), Vector3.UP)
	_apply_shake(delta, sp_n)


func _apply_shake(delta: float, sp_n: float) -> void:
	shake = maxf(shake - delta * 2.2, 0.0)
	var rumble := 0.0
	if target.surface != "road" and target.grounded > 0:
		rumble = 0.12 * clampf(target.speed / 20.0, 0.0, 1.0)
	var a := shake * 0.5 + pow(sp_n, 3.0) * 0.05 + rumble + (0.06 if target.boosting else 0.0)
	if a > 0.001:
		h_offset = sin(_t * 47.0) * a * 0.05
		v_offset = sin(_t * 61.0 + 1.3) * a * 0.05
	else:
		h_offset = 0.0
		v_offset = 0.0
