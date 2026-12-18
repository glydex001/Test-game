extends Node3D
func _ready() -> void:
	var cam := Camera3D.new(); cam.position = Vector3(0, 2, 6); add_child(cam); cam.look_at(Vector3.ZERO)
	var l := DirectionalLight3D.new(); l.rotation_degrees = Vector3(-45, 30, 0); l.shadow_enabled = true; add_child(l)
	var m := MeshInstance3D.new(); m.mesh = SphereMesh.new(); add_child(m)
	var lab := Label.new(); lab.text = "Glyde-X Racing 3 — build test"; add_child(lab)
