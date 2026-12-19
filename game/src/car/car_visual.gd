class_name CarVisual
extends Node3D
## The look of a car: the model, its paint, tinted glass, lights and turning wheels.

var id: String
var scene_res: PackedScene
var model: Node3D
var size := Vector3(1.9, 1.3, 4.5)
var center := Vector3.ZERO
var wheel_rest: Array[Vector3] = []      # FL, FR, RL, RR axle centres
var wheel_radius: Array[float] = []
var pivots: Array[Node3D] = []
var spinners: Array[Node3D] = []
var spin_base: Array[Basis] = []
var paint: StandardMaterial3D
var tail_mats: Array[StandardMaterial3D] = []
var head_mats: Array[StandardMaterial3D] = []
var headlights: Array[SpotLight3D] = []
var pool: MeshInstance3D
var lights_on := false
var paintable := false
var _brake := 0.0

const WHEELS := ["wheel_FL", "wheel_FR", "wheel_RL", "wheel_RR"]
static var _glass: StandardMaterial3D


static var _hidden: StandardMaterial3D


static func hidden_material() -> StandardMaterial3D:
	if _hidden == null:
		_hidden = StandardMaterial3D.new()
		_hidden.albedo_color = Color(0, 0, 0, 0)
		_hidden.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA_SCISSOR
		_hidden.alpha_scissor_threshold = 0.5
	return _hidden


static func glass_material() -> StandardMaterial3D:
	if _glass == null:
		_glass = StandardMaterial3D.new()
		_glass.albedo_color = Color(0.015, 0.02, 0.03, 0.94)
		_glass.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
		_glass.roughness = 0.04
		_glass.metallic = 0.2
		_glass.metallic_specular = 0.9
		_glass.cull_mode = BaseMaterial3D.CULL_DISABLED
	return _glass


## Loads the model in the background and returns a finished car look.
static func create(tree: SceneTree, car_id: String, paint_def: Dictionary, with_lights: bool = false) -> CarVisual:
	var ps: PackedScene = await Res.load_async(tree, "res://assets/cars/%s.glb" % car_id)
	var v := CarVisual.new()
	v.scene_res = ps
	v.build(ps, car_id, paint_def, with_lights)
	return v


func build(ps: PackedScene, car_id: String, paint_def: Dictionary, with_lights: bool = false) -> void:
	id = car_id
	model = ps.instantiate()
	add_child(model)
	paint = StandardMaterial3D.new()
	paint.clearcoat_enabled = true
	paint.clearcoat = 1.0
	paint.clearcoat_roughness = 0.04
	set_paint(paint_def)
	var paint_names: Array = CarDB.spec(car_id).get("pm", ["BODY_PAINT"])
	var hide_names: Array = CarDB.spec(car_id).get("hide", [])
	var aabb := AABB()
	var first := true
	var lamp_re := RegEx.create_from_string("(?i)light|lamp|led|lens|phare|projector|lichter|reflector|indicator|blink|signal")
	var tail_re := RegEx.create_from_string("(?i)tail|brake|rear.?light|back.?light|stop|red_?glass|lights_?red")
	var glass_re := RegEx.create_from_string("(?i)glass|window|windshield|windscreen|vitre|verre|scheibe")
	var lamp_cands: Array = []
	var person_re := RegEx.create_from_string("(?i)driver|pilot|person|human|character|figure|mannequin|passenger")
	for mi: MeshInstance3D in model.find_children("*", "MeshInstance3D", true, false):
		if person_re.search(mi.name) != null:
			mi.queue_free()
			continue
		var a: AABB = _to_local(mi) * mi.get_aabb()
		if first:
			aabb = a
			first = false
		else:
			aabb = aabb.merge(a)
		mi.gi_mode = GeometryInstance3D.GI_MODE_DISABLED
		for s in mi.mesh.get_surface_count():
			var m := mi.mesh.surface_get_material(s) as BaseMaterial3D
			if m == null:
				continue
			var nm := m.resource_name
			if person_re.search(nm) != null:
				mi.set_surface_override_material(s, glass_material())
			elif nm in hide_names:
				mi.set_surface_override_material(s, hidden_material())
			elif nm in paint_names:
				mi.set_surface_override_material(s, paint)
				paintable = true
			elif tail_re.search(nm) != null and nm.findn("front") < 0:
				var d: StandardMaterial3D = _dup(m)
				d.emission_enabled = true
				d.emission = Color(1.0, 0.1, 0.05)
				d.emission_energy_multiplier = 0.25
				tail_mats.append(d)
				mi.set_surface_override_material(s, d)
			elif lamp_re.search(nm) != null:
				# front or back? decided below, once the whole car has been measured
				var d2: StandardMaterial3D = _dup(m)
				mi.set_surface_override_material(s, d2)
				lamp_cands.append({"m": d2, "z": _z_range(mi, s)})
			elif glass_re.search(nm) != null or (m.transparency != BaseMaterial3D.TRANSPARENCY_DISABLED and m.albedo_color.a < 0.85):
				mi.set_surface_override_material(s, glass_material())
	size = aabb.size
	center = aabb.get_center()
	# wheels on steering / suspension pivots
	for w in WHEELS:
		var node := model.find_child(w, true, false) as Node3D
		var pivot := Node3D.new()
		pivot.name = "pivot_" + w
		add_child(pivot)
		if node == null:
			wheel_rest.append(Vector3.ZERO)
			wheel_radius.append(0.33)
			pivots.append(pivot)
			spinners.append(null)
			spin_base.append(Basis.IDENTITY)
			continue
		var gp := _to_local(node)
		var rad := 0.33
		var wa := AABB()
		var f2 := true
		for mi2: MeshInstance3D in node.find_children("*", "MeshInstance3D", true, false):
			var a2: AABB = _to_local(mi2) * mi2.get_aabb()
			if f2:
				wa = a2
				f2 = false
			else:
				wa = wa.merge(a2)
		if node is MeshInstance3D:
			var a3: AABB = gp * (node as MeshInstance3D).get_aabb()
			wa = a3 if f2 else wa.merge(a3)
			f2 = false
		var rest := gp.origin
		if not f2:
			rad = clampf(maxf(wa.size.y, wa.size.z) * 0.5, 0.24, 0.52)
			rest = wa.get_center()
		wheel_rest.append(rest)
		wheel_radius.append(rad)
		pivot.position = rest
		node.get_parent().remove_child(node)
		node.owner = null
		pivot.add_child(node)
		node.transform = Transform3D(gp.basis, gp.origin - rest)
		pivots.append(pivot)
		spinners.append(node)
		spin_base.append(node.transform.basis)
	# lamps: anything wholly in the back half glows red, wholly in the front half glows white
	for lc in lamp_cands:
		var zr: Vector2 = lc.z
		var lm: StandardMaterial3D = lc.m
		if zr.x > center.z + size.z * 0.12:
			lm.emission_enabled = true
			lm.emission = Color(1.0, 0.1, 0.05)
			lm.emission_energy_multiplier = 0.25
			tail_mats.append(lm)
		elif zr.y < center.z - size.z * 0.12:
			lm.emission_enabled = true
			lm.emission = Color(1.0, 0.95, 0.82)
			lm.emission_energy_multiplier = 0.0
			head_mats.append(lm)
	if with_lights:
		# a soft pool of light on the road ahead (a real beam at this low angle barely shows on tarmac)
		pool = MeshInstance3D.new()
		var qm := QuadMesh.new()
		qm.size = Vector2(9.0, 26.0)
		qm.orientation = PlaneMesh.FACE_Y
		pool.mesh = qm
		var pmat := StandardMaterial3D.new()
		pmat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
		pmat.blend_mode = BaseMaterial3D.BLEND_MODE_ADD
		pmat.albedo_texture = load("res://assets/tex/glow.png")
		pmat.albedo_color = Color(1.0, 0.93, 0.78, 0.0)
		pmat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
		pmat.cull_mode = BaseMaterial3D.CULL_DISABLED
		pmat.disable_receive_shadows = true
		pmat.render_priority = 1
		pool.material_override = pmat
		pool.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
		pool.position = Vector3(0.0, 0.07, center.z - size.z * 0.5 - 11.5)
		pool.visible = false
		add_child(pool)
		for sx in [-1.0, 1.0]:
			var sl := SpotLight3D.new()
			sl.position = Vector3(sx * size.x * 0.32, 0.62, center.z - size.z * 0.5 + 0.2)
			sl.rotation_degrees = Vector3(-7.0, 0.0, 0.0)
			sl.spot_range = 60.0
			sl.spot_angle = 36.0
			sl.spot_attenuation = 0.9
			sl.light_energy = 0.0
			sl.light_color = Color(1.0, 0.95, 0.85)
			sl.shadow_enabled = false
			add_child(sl)
			headlights.append(sl)


## Front-to-back extent (min z, max z) of one surface, in this visual's space. Forward is -z.
func _z_range(mi: MeshInstance3D, surface: int) -> Vector2:
	var arr := mi.mesh.surface_get_arrays(surface)
	var vs: PackedVector3Array = arr[Mesh.ARRAY_VERTEX]
	if vs.is_empty():
		return Vector2(0, 0)
	var t := _to_local(mi)
	var step := maxi(1, vs.size() / 160)
	var lo := 1e9
	var hi := -1e9
	var i := 0
	while i < vs.size():
		var z := (t * vs[i]).z
		lo = minf(lo, z)
		hi = maxf(hi, z)
		i += step
	return Vector2(lo, hi)


func _dup(m: BaseMaterial3D) -> StandardMaterial3D:
	return m.duplicate() as StandardMaterial3D


func _to_local(n: Node3D) -> Transform3D:
	# transform of n relative to this visual (works before the node is in the tree)
	var t := n.transform
	var p := n.get_parent()
	while p != null and p != self:
		if p is Node3D:
			t = (p as Node3D).transform * t
		p = p.get_parent()
	return t


func set_paint(def: Dictionary) -> void:
	paint.albedo_color = Color(def.get("col", "#17283C"))
	paint.metallic = def.get("metal", 0.6)
	paint.roughness = def.get("rough", 0.28)
	paint.metallic_specular = 0.6


func set_lights(on: bool) -> void:
	lights_on = on
	for m in head_mats:
		m.emission_energy_multiplier = 3.0 if on else 0.0
	for l in headlights:
		l.light_energy = 9.0 if on else 0.0
	if pool:
		pool.visible = on
		(pool.material_override as StandardMaterial3D).albedo_color.a = 0.5 if on else 0.0
	_apply_tail()


func _apply_tail() -> void:
	var e := (0.9 if lights_on else 0.15) + _brake * 3.2
	for m in tail_mats:
		m.emission_energy_multiplier = e


func sync(v: Vehicle) -> void:
	for i in 4:
		var pv := pivots[i]
		pv.position = Vector3(wheel_rest[i].x, wheel_rest[i].y + (v.comp[i] - Vehicle.TRAVEL_DN), wheel_rest[i].z)
		pv.rotation.y = -v.steer_angle if i < 2 else 0.0
		var sp := spinners[i]
		if sp != null:
			sp.transform.basis = Basis(Vector3.RIGHT, -v.wheel_spin[i]) * spin_base[i]
	var b := 1.0 if (v.brake_in > 0.05 or v.handbrake) else 0.0
	if b != _brake:
		_brake = b
		_apply_tail()
