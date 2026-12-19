extends Node3D
## The driving scene: builds the world, puts the player in a car, runs the chosen mode.

var world: World
var car: Vehicle
var cam: ChaseCam
var hud: Hud
var controls: TouchControls
var mode: Mode
var event: Dictionary = {}
var ui: CanvasLayer
var state := "loading"
var _loading: Control
var _bar: ColorRect
var _load_label: Label
var _overlay: Control
var _masjid_cool: Dictionary = {}
var _fx: Dictionary = {}
var _rain: GPUParticles3D
var _km_acc := 0.0
var _speed_fx: ColorRect
var _auto_rescue := 0.0
var _started := false
var autopilot: AIDriver
var traffic: Traffic
var _fps_t := 0.0
var _fps_n := 0

const TIPS := [
	"Say Bismillah before you set off.",
	"Glyde-X Recliners — Comfort in Motion.",
	"Smooth hands, smooth drive. Gentle on the wheel.",
	"Lost? Tap the little road button to get back on the tarmac.",
	"Hold the purple bolt for a burst of speed.",
	"Stars are hidden on every road in Glyde Bay.",
	"Slow down before the bend, speed up after it.",
	"Visit every masjid to complete the Four Masjids journey.",
]


func _ready() -> void:
	event = Game.pending.get("event", {})
	ui = CanvasLayer.new()
	ui.layer = 5
	add_child(ui)
	_make_loading()
	_build.call_deferred()


# ---------------------------------------------------------------- loading

func _make_loading() -> void:
	_loading = ColorRect.new()
	(_loading as ColorRect).color = Game.NAVY_DARK
	_loading.set_anchors_preset(Control.PRESET_FULL_RECT)
	ui.add_child(_loading)
	var v := UI.vbox(22)
	v.set_anchors_preset(Control.PRESET_CENTER)
	v.grow_horizontal = Control.GROW_DIRECTION_BOTH
	v.grow_vertical = Control.GROW_DIRECTION_BOTH
	v.alignment = BoxContainer.ALIGNMENT_CENTER
	_loading.add_child(v)
	var lp := UI.logo_plate(96)
	lp.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	v.add_child(lp)
	var title := UI.label(event.get("name", "FREE ROAM").to_upper(), 34, Color.WHITE)
	title.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(title)
	var bar_bg := ColorRect.new()
	bar_bg.color = Color(1, 1, 1, 0.1)
	bar_bg.custom_minimum_size = Vector2(460, 6)
	bar_bg.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	v.add_child(bar_bg)
	_bar = ColorRect.new()
	_bar.color = Game.GOLD
	_bar.size = Vector2(0, 6)
	bar_bg.add_child(_bar)
	_load_label = UI.label("Getting ready", 18, Color(1, 1, 1, 0.6), false)
	_load_label.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(_load_label)
	var tip := UI.label(TIPS[randi() % TIPS.size()], 20, Game.GOLD, false)
	tip.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(tip)


func _on_stage(f: float, label: String) -> void:
	_bar.size.x = 460.0 * f * 0.86
	_load_label.text = label


func _build() -> void:
	await get_tree().process_frame
	world = World.new()
	add_child(world)
	world.stage.connect(_on_stage)
	await world.build()
	world.set_time(Game.data.time)
	var wet := 1.0 if Game.data.weather == "rain" else 0.0
	world.set_wet(wet)
	_load_label.text = "Warming up the engine"
	_bar.size.x = 460.0 * 0.9
	await get_tree().process_frame
	var vis: CarVisual = await CarVisual.create(get_tree(), Game.data.car, Game.paint_of(Game.data.car), true)
	car = Vehicle.new()
	add_child(car)
	car.setup(CarDB.spec(Game.data.car), vis)
	car.region_fn = world.ground_surface
	car.assist = float(Game.data.assist)
	car.grip_scale = 0.82 if wet > 0.5 else 1.0
	vis.set_lights(world.sky.night > 0.3)
	# mode
	var kind: String = event.get("kind", "free")
	match kind:
		"race", "trial": mode = Mode.Race.new()
		"delivery", "deed", "tour": mode = Mode.Delivery.new()
		_: mode = Mode.FreeRoam.new()
	mode.d = self
	add_child(mode)
	hud = Hud.new()
	hud.setup(world, car)
	hud.stars = int(Game.data.stars)
	await mode.setup()
	car.place(mode.spawn_pose())
	cam = ChaseCam.new()
	add_child(cam)
	cam.target = car
	cam.mode = int(Game.data.cam)
	cam.ground_fn = world.terrain.height_at
	cam.current = true
	cam.snap()
	ui.add_child(hud)
	controls = TouchControls.new()
	controls.mode = Game.data.steer
	controls.show_handbrake = float(Game.data.assist) < 0.9
	ui.add_child(controls)
	controls.pause_pressed.connect(_pause)
	controls.camera_pressed.connect(_next_cam)
	controls.rescue_pressed.connect(_rescue)
	controls.horn_pressed.connect(_horn)
	if Game.data.traffic and kind in ["free", "delivery", "deed", "tour"]:
		traffic = Traffic.new()
		add_child(traffic)
		traffic.setup(self)
	_make_fx()
	if wet > 0.5:
		_make_rain()
	_make_speed_fx()
	Sfx.attach(car)
	_bar.size.x = 460.0
	# let the first frames draw (and the shaders warm up) behind the loading screen
	for i in 4:
		await get_tree().process_frame
	var tw := create_tween()
	tw.tween_property(_loading, "modulate:a", 0.0, 0.5)
	tw.tween_callback(_loading.queue_free)
	Game.data.runs = int(Game.data.runs) + 1
	Game.save_soon()
	if Game.data.show_dua:
		_show_dua()
	else:
		_begin()


# ---------------------------------------------------------------- the travelling dua

func _show_dua() -> void:
	state = "dua"
	hud.hide_all = true
	controls.enabled = false
	car.frozen = true
	var dim := ColorRect.new()
	dim.color = Color(Game.NAVY_DARK, 0.72)
	dim.set_anchors_preset(Control.PRESET_FULL_RECT)
	ui.add_child(dim)
	_overlay = dim
	var p := UI.panel(UI.glass(0.92, 26))
	p.set_anchors_preset(Control.PRESET_CENTER)
	p.grow_horizontal = Control.GROW_DIRECTION_BOTH
	p.grow_vertical = Control.GROW_DIRECTION_BOTH
	p.custom_minimum_size = Vector2(860, 0)
	dim.add_child(p)
	var v := UI.vbox(12)
	v.alignment = BoxContainer.ALIGNMENT_CENTER
	p.add_child(v)
	var head := UI.label("DUA FOR TRAVELLING", 20, Game.GOLD)
	head.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(head)
	if Game.font_arabic:
		var ar := Label.new()
		ar.text = "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ\nوَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ"
		ar.add_theme_font_override("font", Game.font_arabic)
		ar.add_theme_font_size_override("font_size", 40)
		ar.add_theme_color_override("font_color", Color.WHITE)
		ar.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		ar.text_direction = Control.TEXT_DIRECTION_RTL
		ar.language = "ar"
		v.add_child(ar)
	var tr := UI.label("Subhanalladhi sakh-khara lana hadha wa ma kunna lahu muqrineen,\nwa inna ila Rabbina lamunqaliboon", 20, Color(1, 1, 1, 0.92), false)
	tr.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(tr)
	var mean := UI.label("Glory to the One who placed this at our service — we could never have done it ourselves —\nand to our Lord we will surely return.", 17, Color(1, 1, 1, 0.6), false)
	mean.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(mean)
	var b := UI.button("BISMILLAH  —  DRIVE", "gold", 26)
	b.custom_minimum_size = Vector2(340, 68)
	b.size_flags_horizontal = Control.SIZE_SHRINK_CENTER
	v.add_child(b)
	b.pressed.connect(func():
		Sfx.play("click")
		dim.queue_free()
		_overlay = null
		_begin())
	Sfx.say("dua")


func _begin() -> void:
	state = "driving"
	hud.hide_all = false
	controls.enabled = true
	car.frozen = false
	_started = true
	mode.start()


# ---------------------------------------------------------------- per frame

func _process(delta: float) -> void:
	if state != "driving" or car == null:
		return
	if autopilot == null:
		car.steer_in = controls.steer
		car.throttle_in = controls.throttle
		car.brake_in = controls.brake
		car.boost_in = controls.boost
		car.handbrake = controls.handbrake
		car.reverse = controls.reverse
	# a phone that cannot keep up gets a lighter graphics level by itself, so it never stays choppy
	_fps_t += delta
	_fps_n += 1
	if _fps_t >= 6.0:
		var fps := _fps_n / _fps_t
		_fps_t = 0.0
		_fps_n = 0
		if fps < 23.0 and int(Game.data.gfx) > 0 and not OS.has_environment("GX_BOT"):
			Game.set_opt("gfx", int(Game.data.gfx) - 1)
			Game.apply_gfx()
			if traffic:
				traffic.want = [3, 5, 7][int(Game.data.gfx)]
			hud.toast("SMOOTHER GRAPHICS", "Lowered one level to suit this phone", Game.GOLD, 3.0)
	controls.boost_level = car.boost
	hud.stars = int(Game.data.stars)
	mode.tick(delta)
	_masjids(delta)
	_update_fx(delta)
	_km_acc += car.speed * delta
	if _km_acc > 200.0:
		Game.data.km = float(Game.data.km) + _km_acc / 1000.0
		_km_acc = 0.0
		Game.save_soon()
	# never leave a child stuck: upside down or in the sea → back on the road
	if car.needs_rescue():
		_auto_rescue += delta
		if _auto_rescue > 0.4:
			_rescue()
	else:
		_auto_rescue = 0.0
	if car.global_position.y < 0.2 and world.wd.region(car.global_position.x, car.global_position.z) == WData.Reg.SEA and car.speed < 20.0:
		hud.toast("SPLASH!", "Back to dry land", Color(0.6, 0.85, 1.0), 1.8)
		_rescue()
	Sfx.ambience("sea", clampf(1.0 - (world.wd.coast_z(car.global_position.x) - car.global_position.z) / 260.0, 0.0, 1.0) * 0.35)
	Sfx.ambience("rain", 0.4 if Game.data.weather == "rain" else 0.0)


func _masjids(delta: float) -> void:
	var p := car.global_position
	for m in world.places.masjids:
		var nm: String = m.name
		_masjid_cool[nm] = maxf(_masjid_cool.get(nm, 0.0) - delta, 0.0)
		var mp: Vector3 = m.pos
		if _masjid_cool[nm] <= 0.0 and Vector2(p.x - mp.x, p.z - mp.z).length() < m.radius and car.speed > 1.0:
			_masjid_cool[nm] = 150.0
			hud.show_place(nm)
			hud.show_caption("Sallallahu alaihi wasallam", "صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ", 6.0)
			Sfx.say("durood")


func district_name(x: float, z: float) -> String:
	match world.wd.region(x, z):
		WData.Reg.CITY: return "Downtown Glyde Bay"
		WData.Reg.SUBURB: return "An-Noor"
		WData.Reg.INDUSTRIAL: return "Eikenhof Industrial"
		WData.Reg.CIRCUIT: return "Glyde-X Raceway"
		WData.Reg.DESERT: return "The Dune Sea"
		WData.Reg.MOUNTAIN: return "Skyline Pass"
		WData.Reg.FARM: return "The Farmlands"
		WData.Reg.BEACH: return "Marina Coast"
	return ""


# ---------------------------------------------------------------- effects

func _puff(col: Color, amount: int, size: float) -> GPUParticles3D:
	var gp := GPUParticles3D.new()
	gp.amount = amount
	gp.lifetime = 1.1
	gp.emitting = false
	gp.local_coords = false
	var pm := ParticleProcessMaterial.new()
	pm.direction = Vector3(0, 1, 0.6)
	pm.spread = 35.0
	pm.initial_velocity_min = 0.6
	pm.initial_velocity_max = 2.2
	pm.gravity = Vector3(0, 0.8, 0)
	pm.scale_min = size * 0.6
	pm.scale_max = size * 1.3
	var curve := Curve.new()
	curve.add_point(Vector2(0, 0.35))
	curve.add_point(Vector2(1, 1.6))
	var ct := CurveTexture.new()
	ct.curve = curve
	pm.scale_curve = ct
	var grad := Gradient.new()
	grad.set_color(0, Color(col.r, col.g, col.b, col.a))
	grad.set_color(1, Color(col.r, col.g, col.b, 0.0))
	var gt := GradientTexture1D.new()
	gt.gradient = grad
	pm.color_ramp = gt
	gp.process_material = pm
	var qm := QuadMesh.new()
	qm.size = Vector2(1, 1)
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.vertex_color_use_as_albedo = true
	mat.albedo_texture = load("res://assets/tex/glow.png")
	mat.billboard_mode = BaseMaterial3D.BILLBOARD_PARTICLES
	mat.billboard_keep_scale = true
	qm.material = mat
	gp.draw_pass_1 = qm
	gp.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	return gp


func _make_fx() -> void:
	for i in [2, 3]:
		var smoke := _puff(Color(0.92, 0.92, 0.95, 0.5), 40, 1.3)
		car.add_child(smoke)
		smoke.position = car.wheel_pos[i] - Vector3(0, car.wheel_r[i] * 0.8, 0)
		_fx["smoke%d" % i] = smoke
		var dust := _puff(Color(0.72, 0.6, 0.42, 0.55), 36, 1.5)
		car.add_child(dust)
		dust.position = smoke.position
		_fx["dust%d" % i] = dust
	var flame := _puff(Color(0.55, 0.45, 1.0, 0.9), 50, 0.55)
	flame.lifetime = 0.35
	(flame.process_material as ParticleProcessMaterial).direction = Vector3(0, 0, 1)
	(flame.process_material as ParticleProcessMaterial).initial_velocity_min = 6.0
	(flame.process_material as ParticleProcessMaterial).initial_velocity_max = 10.0
	(flame.process_material as ParticleProcessMaterial).gravity = Vector3.ZERO
	(flame.process_material as ParticleProcessMaterial).spread = 8.0
	((flame.draw_pass_1 as QuadMesh).material as StandardMaterial3D).blend_mode = BaseMaterial3D.BLEND_MODE_ADD
	flame.local_coords = true
	car.add_child(flame)
	flame.position = Vector3(0, 0.4, car.visual.center.z + car.visual.size.z * 0.5)
	_fx["flame"] = flame


func _update_fx(_delta: float) -> void:
	var road := car.surface == "road" or car.surface == "rumble"
	for i in [2, 3]:
		var on_ground: bool = car.wheel_ground[i]
		(_fx["smoke%d" % i] as GPUParticles3D).emitting = on_ground and road and (car.wheel_slip[i] > 0.35 or (car.spin > 0.5 and car.driven[i]) or (car.handbrake and car.speed > 8.0))
		(_fx["dust%d" % i] as GPUParticles3D).emitting = on_ground and not road and car.speed > 6.0
	(_fx["flame"] as GPUParticles3D).emitting = car.boosting
	if _speed_fx:
		var k := clampf((car.speed / maxf(car.top_ms, 40.0) - 0.55) * 2.0, 0.0, 1.0)
		if car.boosting:
			k = maxf(k, 0.75)
		(_speed_fx.material as ShaderMaterial).set_shader_parameter("amount", lerpf((_speed_fx.material as ShaderMaterial).get_shader_parameter("amount"), k, 0.1))
	if _rain:
		_rain.global_position = cam.global_position + Vector3(0, 9, 0) - cam.global_transform.basis.z * 6.0


func _make_rain() -> void:
	_rain = GPUParticles3D.new()
	_rain.amount = 900
	_rain.lifetime = 0.8
	_rain.local_coords = false
	var pm := ParticleProcessMaterial.new()
	pm.emission_shape = ParticleProcessMaterial.EMISSION_SHAPE_BOX
	pm.emission_box_extents = Vector3(16, 1, 16)
	pm.direction = Vector3(0.1, -1, 0)
	pm.spread = 3.0
	pm.initial_velocity_min = 22.0
	pm.initial_velocity_max = 26.0
	pm.gravity = Vector3(0, -8, 0)
	_rain.process_material = pm
	var qm := QuadMesh.new()
	qm.size = Vector2(0.025, 0.8)
	var mat := StandardMaterial3D.new()
	mat.shading_mode = BaseMaterial3D.SHADING_MODE_UNSHADED
	mat.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	mat.albedo_color = Color(0.8, 0.86, 0.95, 0.4)
	mat.billboard_mode = BaseMaterial3D.BILLBOARD_FIXED_Y
	qm.material = mat
	_rain.draw_pass_1 = qm
	_rain.cast_shadow = GeometryInstance3D.SHADOW_CASTING_SETTING_OFF
	add_child(_rain)


func _make_speed_fx() -> void:
	if int(Game.data.gfx) == 0:
		return
	_speed_fx = ColorRect.new()
	_speed_fx.set_anchors_preset(Control.PRESET_FULL_RECT)
	_speed_fx.mouse_filter = Control.MOUSE_FILTER_IGNORE
	var sm := ShaderMaterial.new()
	sm.shader = load("res://shaders/speed.gdshader")
	sm.set_shader_parameter("amount", 0.0)
	_speed_fx.material = sm
	var layer := CanvasLayer.new()
	layer.layer = 1
	add_child(layer)
	layer.add_child(_speed_fx)


## Lets the game drive the player's car along the current route (used by the test robot).
func enable_autopilot() -> void:
	if "route" in mode and mode.route != null:
		autopilot = AIDriver.new()
		car.add_child(autopilot)
		autopilot.setup(car, mode.route, 0.0, 1.0)
		autopilot.active = true


# ---------------------------------------------------------------- buttons

func _horn() -> void:
	Sfx.play("horn", -3.0)
	Game.buzz(25)
	if traffic:
		traffic.honk(car.global_position)


func _next_cam() -> void:
	cam.mode = (cam.mode + 1) % ChaseCam.MODES.size()
	Game.set_opt("cam", cam.mode)
	Sfx.play("click")


func _rescue() -> void:
	if car == null:
		return
	_auto_rescue = 0.0
	var pose = mode.rescue()
	if pose == null:
		pose = world.rescue_pose(car.global_position, -car.global_transform.basis.z)
	car.place(pose, 0.0)
	cam.snap()
	Sfx.play("whoosh", -8.0)


func _pause() -> void:
	if state != "driving":
		return
	state = "paused"
	get_tree().paused = true
	controls.release_all()
	controls.enabled = false
	Sfx.play("click")
	var dim := ColorRect.new()
	dim.color = Color(Game.NAVY_DARK, 0.78)
	dim.set_anchors_preset(Control.PRESET_FULL_RECT)
	dim.process_mode = Node.PROCESS_MODE_ALWAYS
	ui.add_child(dim)
	_overlay = dim
	var p := UI.panel(UI.glass(0.95, 26))
	p.set_anchors_preset(Control.PRESET_CENTER)
	p.grow_horizontal = Control.GROW_DIRECTION_BOTH
	p.grow_vertical = Control.GROW_DIRECTION_BOTH
	p.custom_minimum_size = Vector2(520, 0)
	dim.add_child(p)
	var v := UI.vbox(12)
	p.add_child(v)
	var t := UI.label("PAUSED", 30, Game.GOLD)
	t.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(t)
	var resume := UI.button("RESUME", "gold", 26)
	resume.custom_minimum_size = Vector2(0, 64)
	v.add_child(resume)
	resume.pressed.connect(_resume)
	# steering style
	var row := UI.hbox(8)
	v.add_child(row)
	for opt in [["wheel", "WHEEL"], ["arrows", "ARROWS"], ["tilt", "TILT"]]:
		var b := UI.button(opt[1], "on" if Game.data.steer == opt[0] else "ghost", 18)
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		b.custom_minimum_size = Vector2(0, 52)
		row.add_child(b)
		b.pressed.connect(func():
			Game.set_opt("steer", opt[0])
			controls.set_mode(opt[0])
			_resume()
			_pause())
	var row2 := UI.hbox(8)
	v.add_child(row2)
	for opt in [[1.0, "EASY"], [0.5, "NORMAL"], [0.0, "PRO"]]:
		var b2 := UI.button(opt[1], "on" if is_equal_approx(float(Game.data.assist), opt[0]) else "ghost", 18)
		b2.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		b2.custom_minimum_size = Vector2(0, 52)
		row2.add_child(b2)
		b2.pressed.connect(func():
			Game.set_opt("assist", opt[0])
			car.assist = opt[0]
			controls.show_handbrake = opt[0] < 0.9
			controls.set_mode(Game.data.steer)
			_resume()
			_pause())
	var back := UI.button("BACK ON THE ROAD", "navy", 20)
	back.custom_minimum_size = Vector2(0, 54)
	v.add_child(back)
	back.pressed.connect(func():
		_resume()
		_rescue())
	if not event.is_empty():
		var again := UI.button("START AGAIN", "navy", 20)
		again.custom_minimum_size = Vector2(0, 54)
		v.add_child(again)
		again.pressed.connect(func():
			get_tree().paused = false
			Game.go("res://src/drive.gd"))
	var quit := UI.button("GARAGE", "ghost", 20)
	quit.custom_minimum_size = Vector2(0, 54)
	v.add_child(quit)
	quit.pressed.connect(_to_garage)


func _resume() -> void:
	if _overlay:
		_overlay.queue_free()
		_overlay = null
	get_tree().paused = false
	state = "driving"
	controls.enabled = true


func _to_garage() -> void:
	get_tree().paused = false
	Sfx.attach(null)
	Game.write_save()
	Game.go("res://src/ui/garage.gd")


func _notification(what: int) -> void:
	if what == NOTIFICATION_APPLICATION_PAUSED or what == NOTIFICATION_APPLICATION_FOCUS_OUT:
		if state == "driving":
			_pause()
	elif what == NOTIFICATION_WM_GO_BACK_REQUEST:
		if state == "driving":
			_pause()
		elif state == "paused":
			_resume()


## Called by the mode when the event is over.
func finish(title: String, lines: Array, stars: int, medal: int, voice: String) -> void:
	state = "results"
	controls.release_all()
	controls.enabled = false
	car.throttle_in = 0.0
	car.brake_in = 0.6
	car.steer_in = 0.0
	hud.banner_text = ""
	hud.race = {}
	hud.meter = {}
	Sfx.play("sparkle", -2.0)
	Sfx.say(voice)
	Game.buzz(80)
	Game.write_save()
	await get_tree().create_timer(1.2).timeout
	var dim := ColorRect.new()
	dim.color = Color(Game.NAVY_DARK, 0.7)
	dim.set_anchors_preset(Control.PRESET_FULL_RECT)
	ui.add_child(dim)
	_overlay = dim
	var p := UI.panel(UI.glass(0.95, 26))
	p.set_anchors_preset(Control.PRESET_CENTER)
	p.grow_horizontal = Control.GROW_DIRECTION_BOTH
	p.grow_vertical = Control.GROW_DIRECTION_BOTH
	p.custom_minimum_size = Vector2(600, 0)
	dim.add_child(p)
	var v := UI.vbox(10)
	p.add_child(v)
	var praise := "Alhamdulillah" if medal > 0 else "Well tried — next time, in sha Allah"
	var pl := UI.label(praise, 20, Game.GOLD, false)
	pl.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(pl)
	var t := UI.label(title, 44, Color.WHITE)
	t.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(t)
	var medals := UI.label("★".repeat(medal) + "☆".repeat(3 - medal), 44, Color(1.0, 0.84, 0.3))
	medals.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(medals)
	for ln in lines:
		var l := UI.label(str(ln), 20, Color(1, 1, 1, 0.85), false)
		l.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
		v.add_child(l)
	var st := UI.label("+%d stars" % stars, 26, Color(1.0, 0.84, 0.3))
	st.horizontal_alignment = HORIZONTAL_ALIGNMENT_CENTER
	v.add_child(st)
	var row := UI.hbox(12)
	v.add_child(row)
	var again := UI.button("AGAIN", "navy", 22)
	again.custom_minimum_size = Vector2(0, 62)
	again.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	row.add_child(again)
	again.pressed.connect(func(): Game.go("res://src/drive.gd"))
	var roam := UI.button("FREE ROAM", "navy", 22)
	roam.custom_minimum_size = Vector2(0, 62)
	roam.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	row.add_child(roam)
	roam.pressed.connect(func():
		Game.pending = {}
		Game.go("res://src/drive.gd"))
	var ok := UI.button("GARAGE", "gold", 22)
	ok.custom_minimum_size = Vector2(0, 62)
	ok.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	row.add_child(ok)
	ok.pressed.connect(_to_garage)
