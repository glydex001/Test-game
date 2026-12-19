class_name Res
extends RefCounted
## Loads big assets (car models) without ever blocking the main thread.
## Blocking load() of a scene with many textures can lock up the engine on slow start-up, so heavy things always come through here.

static func load_async(tree: SceneTree, path: String) -> Resource:
	if ResourceLoader.has_cached(path):
		return ResourceLoader.load(path)
	var err := ResourceLoader.load_threaded_request(path, "", false)
	if err != OK:
		return null
	while true:
		var st := ResourceLoader.load_threaded_get_status(path)
		if st == ResourceLoader.THREAD_LOAD_LOADED:
			break
		if st != ResourceLoader.THREAD_LOAD_IN_PROGRESS:
			return null
		await tree.process_frame
	return ResourceLoader.load_threaded_get(path)
