extends SceneTree
func _init() -> void:
	var d := DirAccess.open("res://assets/cars")
	for f in d.get_files():
		if not f.ends_with(".glb"): continue
		var ps: PackedScene = load("res://assets/cars/" + f)
		var n := ps.instantiate()
		var stats := {}
		for mi: MeshInstance3D in n.find_children("*", "MeshInstance3D", true, false):
			var wheel := String(mi.name).begins_with("wheel") or String(mi.get_parent().name).begins_with("wheel")
			for s in mi.mesh.get_surface_count():
				var m := mi.mesh.surface_get_material(s) as BaseMaterial3D
				if m == null: continue
				var k := m.resource_name
				if not stats.has(k): stats[k] = {"v": 0, "w": 0, "c": m.albedo_color, "t": m.albedo_texture != null, "a": m.transparency}
				if wheel: stats[k].w += mi.mesh.surface_get_array_len(s)
				else: stats[k].v += mi.mesh.surface_get_array_len(s)
		var keys := stats.keys()
		keys.sort_custom(func(a, b): return stats[a].v > stats[b].v)
		var out := f.get_basename() + ": "
		for i in mini(keys.size(), 7):
			var st: Dictionary = stats[keys[i]]
			var c: Color = st.c
			out += "%s[%d,%s%s%s] " % [keys[i], st.v, c.to_html(false), ",T" if st.t else "", ",A" if st.a != 0 else ""]
		for k in keys:
			if k.begins_with("BODY_PAINT") and keys.find(k) >= 7:
				out += " ..%s[%d,w%d,%s]" % [k, stats[k].v, stats[k].w, stats[k].c.to_html(false)]
		print(out)
	quit()
