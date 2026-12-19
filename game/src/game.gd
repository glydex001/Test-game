extends Node
## Global game state (autoload "Game"): saved progress, settings, brand colours, screen changes.

const NAVY := Color("17283C")
const NAVY_DARK := Color("0e1a28")
const NAVY_MID := Color("1e3350")
const NAVY_LIGHT := Color("2a4a6e")
const GOLD := Color("D0B48C")
const GOLD_DARK := Color("846839")
const GOLD_MID := Color("b89550")
const OFFWHITE := Color("f8f6f0")
const GREEN := Color("4ae89e")
const RED := Color("e85a4a")

const SAVE_PATH := "user://save_v3.json"

var data: Dictionary = {}
var version := "3.0"
var font_bold: FontFile
var font_med: FontFile
var font_arabic: Font
var pending: Dictionary = {}       # what the next drive should be: {mode, event, ...}
var _dirty := false
var _save_t := 0.0

const DEFAULTS := {
	"car": "gt3",
	"paints": {},                 # car id -> paint index
	"stars": 0,
	"total_stars": 0,
	"km": 0.0,
	"time": "asr",
	"weather": "clear",
	"cam": 0,
	"steer": "wheel",             # wheel | arrows | tilt
	"assist": 1.0,                # 1 easy, 0.5 normal, 0 pro
	"gfx": 1,                     # 0 cool / battery, 1 balanced, 2 best
	"sound": true,
	"voice": true,
	"traffic": true,
	"show_dua": true,
	"haptics": true,
	"best": {},                   # event id -> best time / score
	"medals": {},                 # event id -> 1..3
	"found": [],                  # discovered place ids
	"stars_got": [],              # collected world star ids
	"deeds": {},                  # good-deed counters
	"runs": 0,
	"last_day": "",
	"streak": 0,
}


func _ready() -> void:
	process_mode = Node.PROCESS_MODE_ALWAYS
	font_bold = load("res://assets/fonts/Poppins-Bold.woff2")
	font_med = load("res://assets/fonts/Poppins-Medium.woff2")
	if ResourceLoader.exists("res://assets/fonts/Amiri-Bold.woff2"):
		font_arabic = load("res://assets/fonts/Amiri-Bold.woff2")
	if FileAccess.file_exists("res://version.txt"):
		version = FileAccess.get_file_as_string("res://version.txt").strip_edges()
	load_save()
	apply_gfx()


func _process(delta: float) -> void:
	if _dirty:
		_save_t += delta
		if _save_t > 2.0:
			write_save()


func _notification(what: int) -> void:
	if what == NOTIFICATION_APPLICATION_PAUSED or what == NOTIFICATION_WM_CLOSE_REQUEST or what == NOTIFICATION_WM_GO_BACK_REQUEST:
		if _dirty:
			write_save()


func load_save() -> void:
	data = DEFAULTS.duplicate(true)
	if FileAccess.file_exists(SAVE_PATH):
		var txt := FileAccess.get_file_as_string(SAVE_PATH)
		var parsed = JSON.parse_string(txt)
		if parsed is Dictionary:
			for k in parsed:
				data[k] = parsed[k]
	if CarDB.index_of(data.car) == 0 and data.car != CarDB.CARS[0].id:
		data.car = "gt3"


func write_save() -> void:
	_dirty = false
	_save_t = 0.0
	var f := FileAccess.open(SAVE_PATH, FileAccess.WRITE)
	if f:
		f.store_string(JSON.stringify(data))


func save_soon() -> void:
	_dirty = true


func set_opt(key: String, value) -> void:
	data[key] = value
	save_soon()


func add_stars(n: int) -> void:
	data.stars = int(data.stars) + n
	data.total_stars = int(data.total_stars) + n
	save_soon()


func paint_of(car_id: String) -> Dictionary:
	var idx := int(data.paints.get(car_id, -1))
	if idx < 0:
		var sp := CarDB.spec(car_id)
		return {"name": "Original", "col": sp.paint, "metal": 0.6, "rough": 0.27}
	return CarDB.PAINTS[idx % CarDB.PAINTS.size()]


func buzz(ms: int) -> void:
	if data.haptics:
		Input.vibrate_handheld(ms)


## Graphics presets. "Cool" keeps the phone from heating up; "Best" is for fast phones.
func apply_gfx() -> void:
	var q := int(data.gfx)
	var vp := get_viewport()
	if vp == null:
		return
	var scales: Array[float] = [0.6, 0.8, 1.0]
	var msaas: Array[int] = [Viewport.MSAA_DISABLED, Viewport.MSAA_2X, Viewport.MSAA_4X]
	var fpss: Array[int] = [30, 60, 0]
	var atlas: Array[int] = [1024, 2048, 4096]
	var soft: Array[int] = [RenderingServer.SHADOW_QUALITY_HARD, RenderingServer.SHADOW_QUALITY_SOFT_LOW, RenderingServer.SHADOW_QUALITY_SOFT_MEDIUM]
	vp.scaling_3d_mode = Viewport.SCALING_3D_MODE_BILINEAR
	vp.scaling_3d_scale = scales[q]
	vp.msaa_3d = msaas[q] as Viewport.MSAA
	Engine.max_fps = fpss[q]
	RenderingServer.directional_shadow_atlas_set_size(atlas[q], true)
	RenderingServer.directional_soft_shadow_filter_set_quality(soft[q] as RenderingServer.ShadowQuality)


func go(scene_script: String) -> void:
	# swap the running screen for a new one built from a script
	var tree := get_tree()
	var old := tree.current_scene
	var node: Node = load(scene_script).new()
	node.name = scene_script.get_file().get_basename()
	tree.root.add_child(node)
	tree.current_scene = node
	if old:
		old.queue_free()
	tree.paused = false


func today() -> String:
	var d := Time.get_date_dict_from_system()
	return "%04d-%02d-%02d" % [d.year, d.month, d.day]
