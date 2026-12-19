extends Node
# dev: load every script so parse errors show up fast
func _walk(dir: String, out: Array) -> void:
	var d := DirAccess.open(dir)
	if d == null: return
	for f in d.get_files():
		if f.ends_with(".gd") or f.ends_with(".gdshader"): out.append(dir + "/" + f)
	for s in d.get_directories():
		if s != ".godot" and s != "assets": _walk(dir + "/" + s, out)
func _ready() -> void:
	var files := []
	_walk("res://src", files); _walk("res://dev", files); _walk("res://shaders", files)
	files.append("res://main.gd")
	var bad := 0
	for f in files:
		if f.ends_with("check.gd"): continue
		var r = load(f)
		if r == null or (r is GDScript and not r.can_instantiate()):
			bad += 1
			print("BAD ", f)
	print("CHECKED ", files.size(), " bad=", bad)
	get_tree().quit()
