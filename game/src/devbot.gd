extends Node
## Test robot (autoload "Bot"). Does nothing unless the GX_BOT environment variable is set on a developer machine:
## it then presses buttons and saves screenshots so the game can be checked without a phone.
var cmds: PackedStringArray = []
var i := 0
var wait := 0
var holds: Array = []
var _ticks := 0

func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	if not OS.has_environment("GX_BOT"):
		set_process(false)
		return
	cmds = OS.get_environment("GX_BOT").split(";", false)
	DirAccess.make_dir_recursive_absolute("res://shots")

func _touch(pos: Vector2, pressed: bool, idx: int = 0) -> void:
	var ev := InputEventScreenTouch.new()
	ev.index = idx
	ev.position = pos
	ev.pressed = pressed
	Input.parse_input_event(ev)
	var mb := InputEventMouseButton.new()
	mb.button_index = MOUSE_BUTTON_LEFT
	mb.position = pos
	mb.global_position = pos
	mb.pressed = pressed
	Input.parse_input_event(mb)

func _process(_d: float) -> void:
	for h in holds:
		h.frames -= 1
		if h.frames <= 0:
			_touch(h.pos, false, h.idx)
	holds = holds.filter(func(h): return h.frames > 0)
	if wait > 0:
		wait -= 1
		return
	if i >= cmds.size():
		return
	var c := cmds[i].split(":")
	i += 1
	match c[0]:
		"wait": wait = int(c[1])
		"shot": get_viewport().get_texture().get_image().save_png("res://shots/%s.png" % c[1])
		"tap":
			var p := c[1].split(",")
			var pos := Vector2(float(p[0]), float(p[1]))
			_touch(pos, true, 0)
			holds.append({"pos": pos, "idx": 0, "frames": 3})
			wait = 5
		"hold":
			var p2 := c[1].split(",")
			var pos2 := Vector2(float(p2[0]), float(p2[1]))
			_touch(pos2, true, int(p2[3]) if p2.size() > 3 else 1)
			holds.append({"pos": pos2, "idx": int(p2[3]) if p2.size() > 3 else 1, "frames": int(p2[2])})
		"set":
			var kv := c[1].split("=")
			var val = str_to_var(kv[1])
			Game.data[kv[0]] = val if val != null else kv[1]
		"event":
			Game.pending = {"event": Events.get_event(c[1])} if c[1] != "free" else {}
			Game.go("res://src/drive.gd")
		"waitdrive":
			var cs := get_tree().current_scene
			if cs == null or not ("state" in cs) or cs.state == "loading":
				i -= 1
				wait = 5
		"print":
			var cs2 := get_tree().current_scene
			if cs2 and "car" in cs2 and cs2.car:
				print("BOT ", c[1] if c.size() > 1 else "", " state=", cs2.state, " kmh=", snappedf(cs2.car.kmh, 0.1), " pos=", cs2.car.global_position.snapped(Vector3.ONE), " gear=", cs2.car.gear, " fps=", Engine.get_frames_per_second(), " surf=", cs2.car.surface)
		"auto":
			var cs3 := get_tree().current_scene
			if cs3 and cs3.has_method("enable_autopilot"):
				if cs3.state == "dua":
					cs3._overlay.queue_free()
					cs3._begin()
				cs3.enable_autopilot()
		"traffic":
			var cs7 := get_tree().current_scene
			if cs7 and "traffic" in cs7 and cs7.traffic:
				var line := "BOT TRAFFIC n=%d" % cs7.traffic.cars.size()
				for ai in cs7.traffic.cars:
					line += " [%s %dkm/h %dm %s%s]" % [ai.car.spec.id, int(ai.car.kmh), int(ai.car.global_position.distance_to(cs7.car.global_position)), ai.car.surface, " UPSIDE" if ai.car.global_transform.basis.y.y < 0.3 else ""]
				print(line)
			else:
				print("BOT TRAFFIC none")
		"tnear":
			var cs8 := get_tree().current_scene
			if cs8 and "traffic" in cs8 and cs8.traffic:
				cs8.traffic.near = 20.0
				cs8.traffic.far = float(c[1])
		"arrive":
			# drop the car at the current objective and let it stop there
			var cs6 := get_tree().current_scene
			if cs6 and "mode" in cs6 and cs6.mode and "target" in cs6.mode:
				if cs6.state == "dua":
					cs6._overlay.queue_free()
					cs6._begin()
				var tg: Vector2 = cs6.mode.target
				cs6.car.place(cs6.world.rescue_pose(Vector3(tg.x, 0.0, tg.y), Vector3.FORWARD), 0.0)
				print("BOT arrive at ", tg, " car ", cs6.car.global_position)
		"waitstate":
			var cs4 := get_tree().current_scene
			if cs4 == null or not ("state" in cs4) or cs4.state != c[1]:
				i -= 1
				wait = 30
				_ticks += 1
				if _ticks % 20 == 0 and cs4 and "car" in cs4 and cs4.car:
					var extra := ""
					if "mode" in cs4 and cs4.mode and "progress" in cs4.mode:
						extra = " lap=%d prog=%d t=%.1f" % [cs4.mode.lap, int(cs4.mode.progress), cs4.mode.t]
					print("BOT.. kmh=", snappedf(cs4.car.kmh, 1.0), " pos=", cs4.car.global_position.snapped(Vector3.ONE), " surf=", cs4.car.surface, extra)
		"result":
			var cs5 := get_tree().current_scene
			if cs5 and "mode" in cs5 and cs5.mode:
				var md = cs5.mode
				print("BOT RESULT finish_pos=", md.get("finish_pos"), " t=", md.get("t"), " stars=", Game.data.stars)
		"quit": get_tree().quit()
