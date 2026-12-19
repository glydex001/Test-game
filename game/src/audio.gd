extends Node
## Sound (autoload "Sfx"): engine, tyres, wind, clicks and the spoken duas. There is no music anywhere in the game.

const REDLINE := {"i4": 6800.0, "flat4": 5200.0, "v6": 7000.0, "flat6": 8600.0, "v8": 7000.0, "v12": 8700.0, "w16": 6800.0, "ev": 9000.0}

var car: Vehicle
var _lo: AudioStreamPlayer
var _hi: AudioStreamPlayer
var _loops: Dictionary = {}
var _cache: Dictionary = {}
var _eng := ""
var _voice: AudioStreamPlayer
var _lp: AudioEffectLowPassFilter
var enabled := true
var _blip := 0.0


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	# an "Engine" bus with a low-pass that opens with the throttle
	AudioServer.add_bus()
	var bi := AudioServer.bus_count - 1
	AudioServer.set_bus_name(bi, "Engine")
	_lp = AudioEffectLowPassFilter.new()
	_lp.cutoff_hz = 2500.0
	AudioServer.add_bus_effect(bi, _lp)
	_lo = _player("Engine")
	_hi = _player("Engine")
	for nm in ["squeal", "wind", "gravel", "offroad", "boost", "rain", "sea"]:
		var p := _player("Master")
		p.stream = _stream(nm, true)
		p.volume_db = -80.0
		_loops[nm] = p
	_voice = _player("Master")


func _player(bus: String) -> AudioStreamPlayer:
	var p := AudioStreamPlayer.new()
	p.bus = bus
	add_child(p)
	return p


func _stream(nm: String, loop: bool = false) -> AudioStream:
	var key := nm + ("_L" if loop else "")
	if _cache.has(key):
		return _cache[key]
	var path := "res://assets/audio/%s.wav" % nm
	if not ResourceLoader.exists(path):
		return null
	var s: AudioStreamWAV = (load(path) as AudioStreamWAV).duplicate()
	if loop:
		s.loop_mode = AudioStreamWAV.LOOP_FORWARD
		s.loop_begin = 0
		var bytes_per := 2 if s.format == AudioStreamWAV.FORMAT_16_BITS else 1
		s.loop_end = int(s.data.size() / bytes_per / (2 if s.stereo else 1))
	_cache[key] = s
	return s


func play(nm: String, vol_db: float = 0.0, pitch: float = 1.0) -> void:
	if not enabled or not Game.data.sound:
		return
	var s := _stream(nm)
	if s == null:
		return
	var p := AudioStreamPlayer.new()
	p.stream = s
	p.volume_db = vol_db
	p.pitch_scale = pitch
	add_child(p)
	p.finished.connect(p.queue_free)
	p.play()


func attach(v: Vehicle) -> void:
	car = v
	if v == null:
		stop_all()
		return
	_eng = v.spec.eng
	_lo.stream = _stream("eng_%s_lo" % _eng, true)
	_hi.stream = _stream("eng_%s_hi" % _eng, true)
	_lo.volume_db = -80.0
	_hi.volume_db = -80.0
	_lo.play()
	_hi.play()
	for k in _loops:
		(_loops[k] as AudioStreamPlayer).play()
	if not v.shifted.is_connected(_on_shift):
		v.shifted.connect(_on_shift)
		v.bumped.connect(_on_bump)
		v.landed.connect(_on_land)


func stop_all() -> void:
	_lo.stop()
	_hi.stop()
	for k in _loops:
		(_loops[k] as AudioStreamPlayer).stop()


func _on_shift(_g: int, up: bool) -> void:
	play("shift", -9.0, 1.0 if up else 0.8)
	_blip = 0.12 if up else 0.0


func _on_bump(f: float) -> void:
	play("thud", lerpf(-16.0, -2.0, f), randf_range(0.85, 1.15))
	Game.buzz(int(lerpf(15.0, 70.0, f)))


func _on_land(a: float) -> void:
	play("thud", lerpf(-14.0, -4.0, clampf(a, 0.0, 1.0)), 0.8)


func _db(x: float) -> float:
	return linear_to_db(maxf(x, 0.0001))


func _process(delta: float) -> void:
	var on: bool = enabled and Game.data.sound and car != null and is_instance_valid(car) and not get_tree().paused
	if not on:
		_lo.volume_db = -80.0
		_hi.volume_db = -80.0
		for k in _loops:
			(_loops[k] as AudioStreamPlayer).volume_db = -80.0
		return
	var red: float = REDLINE.get(_eng, 7000.0)
	var rpm: float = lerpf(850.0, red, car.rpm01)
	var thr := car.throttle_in
	_blip = maxf(_blip - delta, 0.0)
	var load_ := clampf(0.35 + 0.65 * thr, 0.0, 1.0) * (0.6 if _blip > 0.0 else 1.0)
	var x := smoothstep(1700.0, 4300.0, rpm)
	if _eng == "ev":
		_lo.pitch_scale = clampf(0.5 + car.speed / 28.0, 0.5, 3.6)
		_hi.pitch_scale = clampf(0.4 + car.speed / 50.0, 0.4, 2.6)
		_lo.volume_db = _db(0.18 * (0.3 + thr) * (1.0 - x * 0.5))
		_hi.volume_db = _db(0.14 * (0.2 + thr) * clampf(car.speed / 30.0, 0.0, 1.0))
	else:
		_lo.pitch_scale = clampf(rpm / 1500.0, 0.5, 3.0)
		_hi.pitch_scale = clampf(rpm / 5000.0, 0.35, 2.2)
		_lo.volume_db = _db(0.55 * (1.0 - x) * load_ + 0.06)
		_hi.volume_db = _db(0.62 * x * load_)
	_lp.cutoff_hz = lerpf(_lp.cutoff_hz, lerpf(1400.0, 9000.0, thr * (0.5 + 0.5 * car.rpm01)), clampf(delta * 10.0, 0.0, 1.0))
	var sp := car.speed
	_loop("squeal", clampf(maxf(car.slide * 1.6, car.spin * 0.8) - 0.12, 0.0, 1.0) * 0.5 * (1.0 if car.surface == "road" or car.surface == "rumble" else 0.0), 0.85 + car.slide * 0.3, delta)
	_loop("wind", clampf(sp / 70.0, 0.0, 1.0) * 0.5, 0.7 + sp / 90.0, delta)
	var off: float = 0.0
	var grav: float = 0.0
	if car.grounded > 0:
		if car.surface == "gravel":
			grav = clampf(sp / 18.0, 0.0, 1.0) * 0.5
		elif car.surface == "grass" or car.surface == "sand":
			off = clampf(sp / 16.0, 0.0, 1.0) * 0.55
		elif car.surface == "rumble":
			off = clampf(sp / 20.0, 0.0, 1.0) * 0.4
	_loop("gravel", grav, 0.8 + sp / 60.0, delta)
	_loop("offroad", off, 0.8 + sp / 50.0, delta)
	_loop("boost", 0.6 if car.boosting else 0.0, 1.0 + car.rpm01 * 0.3, delta)


func _loop(nm: String, vol: float, pitch: float, delta: float) -> void:
	var p: AudioStreamPlayer = _loops[nm]
	var cur := db_to_linear(p.volume_db)
	p.volume_db = _db(lerpf(cur, vol, clampf(delta * 8.0, 0.0, 1.0)))
	p.pitch_scale = clampf(pitch, 0.4, 3.0)


func ambience(nm: String, vol: float) -> void:
	if _loops.has(nm):
		(_loops[nm] as AudioStreamPlayer).volume_db = _db(vol if (enabled and Game.data.sound) else 0.0)


# ---------------------------------------------------------------- voice

const LINES := {
	"dua": "Subhanalladhi sakh-khara lana hadha, wa ma kunna lahu muqrineen, wa inna ila Rabbina lamunqaliboon.",
	"durood": "Sallallahu alaihi wasallam.",
	"bismillah": "Bismillah.",
	"alhamdulillah": "Alhamdulillah!",
	"mashaallah": "Masha Allah!",
	"subhanallah": "Subhan Allah!",
	"inshaallah": "Next time, in sha Allah.",
	"jazakallah": "Jazak Allah khair!",
	"salaam": "Assalamu alaikum.",
}


const ARABIC := {
	"dua": "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَٰذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَىٰ رَبِّنَا لَمُنقَلِبُونَ",
	"durood": "صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ",
	"bismillah": "بِسْمِ اللَّه",
	"alhamdulillah": "الْحَمْدُ لِلَّه",
	"mashaallah": "مَا شَاءَ اللَّه",
	"subhanallah": "سُبْحَانَ اللَّه",
	"jazakallah": "جَزَاكَ اللَّهُ خَيْرًا",
	"salaam": "السَّلَامُ عَلَيْكُمْ",
}


## Says a line. A real recording in assets/audio/voice/<key>.mp3 always wins. Without one the phone's
## own voice reads it: in Arabic when the phone has an Arabic voice, otherwise in its English voice.
func say(key: String) -> void:
	if not Game.data.voice:
		return
	var path := "res://assets/audio/voice/%s.mp3" % key
	if ResourceLoader.exists(path):
		_voice.stream = load(path)
		_voice.volume_db = 2.0
		_voice.play()
		return
	if not LINES.has(key) or not OS.has_feature("mobile") or not DisplayServer.has_feature(DisplayServer.FEATURE_TEXT_TO_SPEECH):
		return
	var text: String = LINES[key]
	var voices := PackedStringArray()
	if ARABIC.has(key):
		voices = DisplayServer.tts_get_voices_for_language("ar")
		if voices.size() > 0:
			text = ARABIC[key]
	if voices.is_empty():
		voices = DisplayServer.tts_get_voices_for_language("en")
	if voices.size() > 0:
		DisplayServer.tts_stop()
		DisplayServer.tts_speak(text, voices[0], 80, 1.0, 0.9)


func voice_busy() -> bool:
	return _voice.playing or (OS.has_feature("mobile") and DisplayServer.has_feature(DisplayServer.FEATURE_TEXT_TO_SPEECH) and DisplayServer.tts_is_speaking())
