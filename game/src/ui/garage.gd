extends Node3D
## The garage: a Glyde-X showroom where you pick a car, its colour, the time of day, and what to do.

var car_idx := 0
var vis: CarVisual
var mirror: CarVisual
var turntable: Node3D
var cam: Camera3D
var ui: CanvasLayer
var root: Control
var name_label: Label
var tier_label: Label
var bars: Array = []
var swatches: HBoxContainer
var stars_label: Label
var time_row: HBoxContainer
var _spin := 0.6
var _drag := false
var _loading := false
var _overlay: Control
var _load_id := 0
var _m := Vector4(12, 8, 12, 8)
var _cam_t := 0.0


func _ready() -> void:
	car_idx = CarDB.index_of(Game.data.car)
	_make_room()
	ui = CanvasLayer.new()
	add_child(ui)
	root = Control.new()
	root.set_anchors_preset(Control.PRESET_FULL_RECT)
	root.mouse_filter = Control.MOUSE_FILTER_IGNORE
	ui.add_child(root)
	_m = UI.safe_margins(root)
	_make_ui()
	_load_car()
	_daily()


# ---------------------------------------------------------------- the room

func _make_room() -> void:
	var env := Environment.new()
	env.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	var sm := ShaderMaterial.new()
	sm.shader = load("res://shaders/studio_sky.gdshader")
	sky.sky_material = sm
	sky.radiance_size = Sky.RADIANCE_SIZE_256
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	env.ambient_light_energy = 0.9
	env.reflected_light_source = Environment.REFLECTION_SOURCE_SKY
	env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	env.tonemap_white = 5.0
	env.glow_enabled = true
	env.glow_intensity = 0.5
	env.glow_hdr_threshold = 1.2
	env.adjustment_enabled = true
	env.adjustment_contrast = 1.1
	env.adjustment_saturation = 1.1
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)
	var key := SpotLight3D.new()
	key.position = Vector3(3.5, 6.5, -5.0)
	key.look_at_from_position(key.position, Vector3(0, 0.5, 0))
	key.spot_range = 22.0
	key.spot_angle = 42.0
	key.light_energy = 9.0
	key.shadow_enabled = true
	add_child(key)
	var fill := SpotLight3D.new()
	fill.look_at_from_position(Vector3(-6.0, 4.0, 4.0), Vector3(0, 0.5, 0))
	fill.spot_range = 20.0
	fill.spot_angle = 50.0
	fill.light_energy = 3.5
	fill.light_color = Color(0.75, 0.85, 1.0)
	add_child(fill)
	# glossy floor you can see the car in
	var floor_ := MeshInstance3D.new()
	var pm := PlaneMesh.new()
	pm.size = Vector2(60, 60)
	floor_.mesh = pm
	var fm := StandardMaterial3D.new()
	fm.albedo_color = Color(0.035, 0.055, 0.085, 0.8)
	fm.transparency = BaseMaterial3D.TRANSPARENCY_ALPHA
	fm.roughness = 0.12
	fm.metallic = 0.2
	floor_.material_override = fm
	add_child(floor_)
	# gold ring on the floor and the brand wall
	var ring := MeshInstance3D.new()
	var tm := TorusMesh.new()
	tm.inner_radius = 3.55
	tm.outer_radius = 3.62
	tm.rings = 96
	tm.ring_segments = 6
	ring.mesh = tm
	var rm := StandardMaterial3D.new()
	rm.albedo_color = Game.GOLD
	rm.emission_enabled = true
	rm.emission = Game.GOLD
	rm.emission_energy_multiplier = 1.4
	ring.material_override = rm
	ring.position.y = 0.012
	ring.scale.y = 0.15
	add_child(ring)
	var wall := MeshInstance3D.new()
	var qm := QuadMesh.new()
	qm.size = Vector2(6.0, 2.26)
	wall.mesh = qm
	var wm := StandardMaterial3D.new()
	wm.albedo_texture = load("res://assets/tex/logo_plate.png")
	wm.roughness = 0.5
	wm.emission_enabled = true
	wm.emission_texture = wm.albedo_texture
	wm.emission_energy_multiplier = 0.35
	wall.material_override = wm
	# always square-on to the viewer, so the logo is never skewed
	wm.billboard_mode = BaseMaterial3D.BILLBOARD_ENABLED
	wm.billboard_keep_scale = true
	wall.position = Vector3(1.1, 3.55, 8.0)
	add_child(wall)
	var back := MeshInstance3D.new()
	var bq := QuadMesh.new()
	bq.size = Vector2(60, 14)
	back.mesh = bq
	var bm := StandardMaterial3D.new()
	bm.albedo_color = Game.NAVY
	bm.roughness = 0.7
	back.material_override = bm
	back.position = Vector3(0, 7, 9.3)
	back.rotation.y = PI
	add_child(back)
	turntable = Node3D.new()
	add_child(turntable)
	cam = Camera3D.new()
	cam.fov = 34.0
	add_child(cam)
	cam.current = true
	_place_cam(0.0)


func _place_cam(dt: float) -> void:
	_cam_t += dt
	var wide := get_viewport().get_visible_rect().size.aspect() > 1.9
	var p := Vector3(-0.9 + sin(_cam_t * 0.15) * 0.25, 1.75, -9.4 if not wide else -8.9)
	cam.position = p
	cam.look_at(Vector3(0.55, 0.62, 0.0))


func _process(delta: float) -> void:
	if not _drag:
		turntable.rotation.y += delta * _spin * 0.35
	if mirror:
		mirror.rotation = Vector3.ZERO
	_place_cam(delta)


func _unhandled_input(ev: InputEvent) -> void:
	if _overlay != null:
		return
	if ev is InputEventScreenTouch:
		_drag = ev.pressed
	elif ev is InputEventScreenDrag and _drag:
		turntable.rotation.y += ev.relative.x * 0.008


# ---------------------------------------------------------------- the car

func _load_car() -> void:
	_load_id += 1
	var my := _load_id
	_loading = true
	var spec: Dictionary = CarDB.CARS[car_idx]
	name_label.text = spec.name
	tier_label.text = "%s  ·  %d km/h  ·  %s" % [CarDB.TIER_NAMES[spec.tier].to_upper(), int(spec.top), {"F": "Front-wheel drive", "R": "Rear-wheel drive", "A": "All-wheel drive"}[spec.drive]]
	_set_bars(spec)
	var v: CarVisual = await CarVisual.create(get_tree(), spec.id, Game.paint_of(spec.id), true)
	if my != _load_id:
		v.free()
		return
	if vis:
		vis.queue_free()
	if mirror:
		mirror.queue_free()
	vis = v
	turntable.add_child(vis)
	vis.position = Vector3(-vis.center.x, 0.0, -vis.center.z)
	# a mirrored twin under the floor gives the glossy reflection
	mirror = CarVisual.new()
	mirror.build(v.scene_res, spec.id, Game.paint_of(spec.id), false)
	turntable.add_child(mirror)
	mirror.position = vis.position
	mirror.scale = Vector3(1, -1, 1)
	_fill_swatches()
	_loading = false
	Game.set_opt("car", spec.id)


func _set_bars(spec: Dictionary) -> void:
	var accel := clampf(float(spec.kw) / float(spec.mass) / 0.83, 0.05, 1.0)
	var vals := [clampf((float(spec.top) - 90.0) / 410.0, 0.05, 1.0), pow(accel, 0.6), clampf((float(spec.grip) - 0.85) / 0.52, 0.05, 1.0)]
	for i in 3:
		var tw := create_tween()
		tw.tween_property(bars[i], "custom_minimum_size:x", 190.0 * vals[i], 0.35).set_trans(Tween.TRANS_CUBIC).set_ease(Tween.EASE_OUT)


func _step(dir: int) -> void:
	car_idx = posmod(car_idx + dir, CarDB.CARS.size())
	Sfx.play("click")
	Game.buzz(10)
	_load_car()


func _fill_swatches() -> void:
	for c in swatches.get_children():
		c.queue_free()
	var spec: Dictionary = CarDB.CARS[car_idx]
	if not vis.paintable:
		swatches.add_child(UI.label("This car keeps its own livery", 15, Color(1, 1, 1, 0.5), false))
		return
	var cur := int(Game.data.paints.get(spec.id, -1))
	for i in range(-1, CarDB.PAINTS.size()):
		var col := Color(spec.paint) if i < 0 else Color(CarDB.PAINTS[i].col)
		var b := Button.new()
		b.focus_mode = Control.FOCUS_NONE
		b.custom_minimum_size = Vector2(38, 38)
		var sb := UI.box(col, 19, Game.GOLD if i == cur else Color(1, 1, 1, 0.35), 3 if i == cur else 1)
		for st in ["normal", "hover", "pressed", "focus"]:
			b.add_theme_stylebox_override(st, sb)
		swatches.add_child(b)
		b.pressed.connect(func():
			Game.data.paints[spec.id] = i
			Game.save_soon()
			var def := Game.paint_of(spec.id)
			vis.set_paint(def)
			mirror.set_paint(def)
			Sfx.play("click")
			_fill_swatches())


# ---------------------------------------------------------------- interface

func _make_ui() -> void:
	var s := get_viewport().get_visible_rect().size
	# top bar
	var lp := UI.logo_plate(58)
	lp.position = Vector2(_m.x + 6, _m.y + 6)
	root.add_child(lp)
	var top := UI.hbox(10)
	top.set_anchors_preset(Control.PRESET_TOP_RIGHT)
	top.grow_horizontal = Control.GROW_DIRECTION_BEGIN
	top.position = Vector2(-_m.z - 6, _m.y + 8)
	root.add_child(top)
	var sp := UI.panel(UI.glass(0.8, 22))
	stars_label = UI.label("★ %d" % int(Game.data.stars), 22, Color(1.0, 0.84, 0.3))
	sp.add_child(stars_label)
	top.add_child(sp)
	var setb := UI.button("SETTINGS", "ghost", 17)
	setb.custom_minimum_size = Vector2(0, 46)
	top.add_child(setb)
	setb.pressed.connect(_settings)
	# arrows
	for dir in [-1, 1]:
		var a := UI.button("‹" if dir < 0 else "›", "navy", 54)
		a.custom_minimum_size = Vector2(76, 120)
		a.set_anchors_preset(Control.PRESET_CENTER_LEFT if dir < 0 else Control.PRESET_CENTER_RIGHT)
		a.grow_vertical = Control.GROW_DIRECTION_BOTH
		if dir < 0:
			a.offset_left = _m.x + 6
			a.offset_right = _m.x + 82
		else:
			a.offset_left = -_m.z - 82
			a.offset_right = -_m.z - 6
		a.offset_top = -100
		a.offset_bottom = 20
		root.add_child(a)
		a.pressed.connect(_step.bind(dir))
	# car card (bottom left)
	var card := UI.panel(UI.glass(0.82, 22))
	card.set_anchors_preset(Control.PRESET_BOTTOM_LEFT)
	card.grow_vertical = Control.GROW_DIRECTION_BEGIN
	card.position = Vector2(_m.x + 6, -_m.w - 8)
	root.add_child(card)
	var cv := UI.vbox(6)
	card.add_child(cv)
	name_label = UI.label("", 30, Color.WHITE)
	cv.add_child(name_label)
	tier_label = UI.label("", 14, Game.GOLD, false)
	cv.add_child(tier_label)
	for nm in ["TOP SPEED", "POWER", "GRIP"]:
		var row := UI.hbox(10)
		var l := UI.label(nm, 13, Color(1, 1, 1, 0.6))
		l.custom_minimum_size = Vector2(88, 0)
		row.add_child(l)
		var bg := PanelContainer.new()
		bg.add_theme_stylebox_override("panel", UI.box(Color(1, 1, 1, 0.1), 5))
		bg.custom_minimum_size = Vector2(190, 10)
		bg.size_flags_vertical = Control.SIZE_SHRINK_CENTER
		row.add_child(bg)
		var fillc := Control.new()
		bg.add_child(fillc)
		var bar := Panel.new()
		bar.add_theme_stylebox_override("panel", UI.box(Game.GOLD, 5))
		bar.custom_minimum_size = Vector2(10, 10)
		bar.size = Vector2(10, 10)
		fillc.add_child(bar)
		bars.append(bar)
		cv.add_child(row)
	var sc := ScrollContainer.new()
	sc.custom_minimum_size = Vector2(300, 46)
	sc.vertical_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	swatches = UI.hbox(7)
	sc.add_child(swatches)
	cv.add_child(sc)
	# actions (bottom right)
	var act := UI.vbox(10)
	act.set_anchors_preset(Control.PRESET_BOTTOM_RIGHT)
	act.grow_vertical = Control.GROW_DIRECTION_BEGIN
	act.grow_horizontal = Control.GROW_DIRECTION_BEGIN
	act.position = Vector2(-_m.z - 6, -_m.w - 8)
	root.add_child(act)
	time_row = UI.hbox(6)
	act.add_child(time_row)
	_fill_times()
	var ev_row := UI.hbox(10)
	act.add_child(ev_row)
	var races := UI.button("RACES", "navy", 20)
	races.custom_minimum_size = Vector2(150, 58)
	races.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	ev_row.add_child(races)
	races.pressed.connect(_events.bind(["race", "trial"], "RACES"))
	var jobs := UI.button("DELIVERIES & GOOD DEEDS", "navy", 20)
	jobs.custom_minimum_size = Vector2(290, 58)
	ev_row.add_child(jobs)
	jobs.pressed.connect(_events.bind(["delivery", "deed", "tour"], "DELIVERIES & GOOD DEEDS"))
	var go := UI.button("FREE ROAM   ›", "gold", 30)
	go.custom_minimum_size = Vector2(450, 80)
	act.add_child(go)
	go.pressed.connect(func():
		Game.pending = {}
		_drive())
	var ver := UI.label("v" + Game.version, 12, Color(1, 1, 1, 0.35), false)
	ver.set_anchors_preset(Control.PRESET_BOTTOM_LEFT)
	ver.position = Vector2(s.x * 0.5 - 20, -22)
	root.add_child(ver)


func _fill_times() -> void:
	for c in time_row.get_children():
		c.queue_free()
	for k in ["fajr", "dhuhr", "asr", "maghrib", "isha"]:
		var p: Dictionary = SkyEnv.PRESETS[k]
		var b := UI.button(p.label, "on" if Game.data.time == k else "ghost", 16)
		b.custom_minimum_size = Vector2(84, 46)
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		time_row.add_child(b)
		b.pressed.connect(func():
			Game.set_opt("time", k)
			Sfx.play("click")
			_fill_times())


func _drive() -> void:
	if _loading:
		return
	Sfx.play("whoosh", -6.0)
	Game.write_save()
	Game.go("res://src/drive.gd")


func _sheet(title: String) -> VBoxContainer:
	var dim := ColorRect.new()
	dim.color = Color(Game.NAVY_DARK, 0.8)
	dim.set_anchors_preset(Control.PRESET_FULL_RECT)
	root.add_child(dim)
	_overlay = dim
	var p := UI.panel(UI.glass(0.96, 26))
	p.set_anchors_preset(Control.PRESET_FULL_RECT)
	p.offset_left = _m.x + 60
	p.offset_right = -_m.z - 60
	p.offset_top = 26
	p.offset_bottom = -26
	dim.add_child(p)
	var v := UI.vbox(12)
	p.add_child(v)
	var head := UI.hbox(12)
	v.add_child(head)
	var t := UI.label(title, 28, Game.GOLD)
	t.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	head.add_child(t)
	var x := UI.button("CLOSE", "ghost", 18)
	x.custom_minimum_size = Vector2(110, 46)
	head.add_child(x)
	x.pressed.connect(func():
		dim.queue_free()
		_overlay = null
		Sfx.play("click"))
	var sc := ScrollContainer.new()
	sc.size_flags_vertical = Control.SIZE_EXPAND_FILL
	sc.horizontal_scroll_mode = ScrollContainer.SCROLL_MODE_DISABLED
	v.add_child(sc)
	var body := UI.vbox(10)
	body.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	sc.add_child(body)
	return body


func _events(kinds: Array, title: String) -> void:
	Sfx.play("click")
	var body := _sheet(title)
	var grid := GridContainer.new()
	grid.columns = 2
	grid.add_theme_constant_override("h_separation", 12)
	grid.add_theme_constant_override("v_separation", 12)
	grid.size_flags_horizontal = Control.SIZE_EXPAND_FILL
	body.add_child(grid)
	for e in Events.of_kind(kinds):
		var b := Button.new()
		b.focus_mode = Control.FOCUS_NONE
		b.custom_minimum_size = Vector2(0, 108)
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		b.add_theme_stylebox_override("normal", UI.box(Color(Game.NAVY_MID, 0.9), 16, Color(1, 1, 1, 0.1), 1))
		b.add_theme_stylebox_override("hover", UI.box(Color(Game.NAVY_MID, 0.9), 16, Color(1, 1, 1, 0.1), 1))
		b.add_theme_stylebox_override("pressed", UI.box(Game.NAVY_LIGHT, 16, Game.GOLD, 2))
		grid.add_child(b)
		var v := UI.vbox(2)
		v.set_anchors_preset(Control.PRESET_FULL_RECT)
		v.offset_left = 18
		v.offset_top = 10
		v.offset_right = -18
		v.mouse_filter = Control.MOUSE_FILTER_IGNORE
		b.add_child(v)
		var row := UI.hbox(8)
		row.mouse_filter = Control.MOUSE_FILTER_IGNORE
		v.add_child(row)
		var nm := UI.label(e.name, 22, Color.WHITE)
		nm.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		nm.mouse_filter = Control.MOUSE_FILTER_IGNORE
		row.add_child(nm)
		var medal := int(Game.data.medals.get(e.id, 0))
		var ml := UI.label("★".repeat(medal) + "☆".repeat(3 - medal), 20, Color(1.0, 0.84, 0.3))
		ml.mouse_filter = Control.MOUSE_FILTER_IGNORE
		row.add_child(ml)
		var sub := UI.label(e.sub, 15, Color(1, 1, 1, 0.65), false)
		sub.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
		sub.mouse_filter = Control.MOUSE_FILTER_IGNORE
		v.add_child(sub)
		var extra: String = e.tag.to_upper()
		var best := float(Game.data.best.get(e.id, 0.0))
		if best > 0.0:
			extra += "   ·   BEST %d:%05.2f" % [int(best) / 60, fmod(best, 60.0)]
		var tg := UI.label(extra, 13, Game.GOLD)
		tg.mouse_filter = Control.MOUSE_FILTER_IGNORE
		v.add_child(tg)
		b.pressed.connect(func():
			Game.pending = {"event": e}
			_drive())


func _settings() -> void:
	Sfx.play("click")
	var body := _sheet("SETTINGS")
	_choice(body, "Steering", "steer", [["wheel", "Wheel"], ["arrows", "Arrows"], ["tilt", "Tilt"]])
	_choice(body, "Driving help", "assist", [[1.0, "Easy"], [0.5, "Normal"], [0.0, "Pro"]])
	_choice(body, "Graphics", "gfx", [[0, "Cool phone"], [1, "Balanced"], [2, "Best"]])
	_choice(body, "Weather", "weather", [["clear", "Clear"], ["rain", "Rain"]])
	_choice(body, "Other cars on the road", "traffic", [[true, "On"], [false, "Off"]])
	_choice(body, "Sound", "sound", [[true, "On"], [false, "Off"]])
	_choice(body, "Voice (duas)", "voice", [[true, "On"], [false, "Off"]])
	_choice(body, "Show the travel dua", "show_dua", [[true, "Every drive"], [false, "Off"]])
	_choice(body, "Vibration", "haptics", [[true, "On"], [false, "Off"]])
	var about := UI.label("Glyde-X Racing %s  ·  Glyde-X Recliners — Comfort in Motion  ·  glydex.co.za\nNo music. No people or animals shown. Car models used under CC-BY licences — see the project page for credits." % Game.version, 13, Color(1, 1, 1, 0.45), false)
	about.autowrap_mode = TextServer.AUTOWRAP_WORD_SMART
	body.add_child(about)


func _choice(body: VBoxContainer, title: String, key: String, opts: Array) -> void:
	var row := UI.hbox(8)
	body.add_child(row)
	var l := UI.label(title, 19, Color.WHITE, false)
	l.custom_minimum_size = Vector2(250, 0)
	row.add_child(l)
	var btns: Array = []
	for o in opts:
		var b := UI.button(o[1], "ghost", 17)
		b.custom_minimum_size = Vector2(0, 48)
		b.size_flags_horizontal = Control.SIZE_EXPAND_FILL
		row.add_child(b)
		btns.append(b)
	var paint := func():
		for i in opts.size():
			var on: bool = typeof(Game.data[key]) == typeof(opts[i][0]) and Game.data[key] == opts[i][0]
			if typeof(Game.data[key]) in [TYPE_FLOAT, TYPE_INT] and typeof(opts[i][0]) in [TYPE_FLOAT, TYPE_INT]:
				on = is_equal_approx(float(Game.data[key]), float(opts[i][0]))
			var src := UI.button("", "on" if on else "ghost", 17)
			for st in ["normal", "hover", "pressed"]:
				btns[i].add_theme_stylebox_override(st, src.get_theme_stylebox(st))
			btns[i].add_theme_color_override("font_color", Game.GOLD if on else Color.WHITE)
			src.free()
	paint.call()
	for i in opts.size():
		btns[i].pressed.connect(func():
			Game.set_opt(key, opts[i][0])
			if key == "gfx":
				Game.apply_gfx()
			Sfx.play("click")
			paint.call())


func _daily() -> void:
	var today := Game.today()
	if Game.data.last_day != today:
		Game.data.streak = int(Game.data.streak) + 1 if Game.data.last_day != "" else 1
		Game.data.last_day = today
		Game.add_stars(10)
		stars_label.text = "★ %d" % int(Game.data.stars)
		var t := UI.panel(UI.glass(0.9, 22))
		t.set_anchors_preset(Control.PRESET_CENTER_TOP)
		t.grow_horizontal = Control.GROW_DIRECTION_BOTH
		t.position.y = _m.y + 8
		var l := UI.label("Assalamu alaikum!  Welcome back  +10 ★", 20, Game.GOLD)
		t.add_child(l)
		root.add_child(t)
		var tw := create_tween()
		tw.tween_interval(3.5)
		tw.tween_property(t, "modulate:a", 0.0, 0.6)
		tw.tween_callback(t.queue_free)
