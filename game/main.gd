extends Node
## Entry point: straight to the garage.

func _ready() -> void:
	await get_tree().process_frame
	Game.go("res://src/ui/garage.gd")
