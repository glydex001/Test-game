class_name Route
extends RefCounted
## A drivable line through the road network: used by races, guidance and the rival drivers.

var pts := PackedVector3Array()
var dist := PackedFloat32Array()
var half := PackedFloat32Array()      # usable half width
var vmax := PackedFloat32Array()      # speed a good driver can carry here (m/s), before car limits
var length := 0.0
var closed := false
var nodes: Array = []


## Shortest way between two junctions (by distance). Returns a list of junction names.
static func find_path(net: RoadNet, a: String, b: String) -> Array:
	var dist_ := {a: 0.0}
	var prev := {}
	var open := [a]
	var done := {}
	while not open.is_empty():
		var best := 0
		for i in open.size():
			if dist_[open[i]] < dist_[open[best]]:
				best = i
		var cur: String = open[best]
		open.remove_at(best)
		if cur == b:
			break
		if done.has(cur):
			continue
		done[cur] = true
		var j: RoadNet.Junction = net.junctions[cur]
		for l in j.legs:
			var r: RoadNet.Road = net.roads[l.road]
			var other := r.b if l.end == 0 else r.a
			var nd: float = dist_[cur] + r.length + 20.0
			if not dist_.has(other) or nd < dist_[other]:
				dist_[other] = nd
				prev[other] = cur
				open.append(other)
	var out := [b]
	var c := b
	while prev.has(c):
		c = prev[c]
		out.push_front(c)
	return out if out[0] == a else []


static func nearest_node(net: RoadNet, p: Vector2) -> String:
	var best := ""
	var bd := 1e12
	for nm in net.junctions:
		var d := p.distance_squared_to(net.junctions[nm].pos)
		if d < bd:
			bd = d
			best = nm
	return best


## Build a route through a list of junction names. lane: metres to the left of the centre line (0 = middle).
static func through(net: RoadNet, names: Array, is_closed: bool = false, lane: float = 0.0) -> Route:
	var rt := Route.new()
	rt.nodes = names
	rt.closed = is_closed
	var raw := PackedVector3Array()
	var hw := PackedFloat32Array()
	for k in names.size() - 1:
		var a: String = names[k]
		var b: String = names[k + 1]
		var road: RoadNet.Road = null
		var fwd := true
		for r in net.roads:
			if r.a == a and r.b == b:
				road = r
				fwd = true
				break
			if r.a == b and r.b == a:
				road = r
				fwd = false
		if road == null:
			continue
		var n := road.n
		for i in n:
			var ii := i if fwd else n - 1 - i
			var off := -lane if fwd else lane
			raw.append(road.at(ii, off, 0.0))
			hw.append(road.hw - 0.6)
	if raw.size() < 4:
		return rt
	if is_closed:
		raw.append(raw[0])
		hw.append(hw[0])
	# smooth the joins at junctions
	for pass_ in 2:
		var sm := raw.duplicate()
		for i in range(1, raw.size() - 1):
			if raw[i].distance_to(raw[i + 1]) > 6.0 or raw[i].distance_to(raw[i - 1]) > 6.0:
				for q in range(maxi(i - 3, 1), mini(i + 4, raw.size() - 1)):
					sm[q] = (raw[q - 1] + raw[q] * 2.0 + raw[q + 1]) * 0.25
		raw = sm
	# resample every 4 m
	var cum := PackedFloat32Array()
	cum.resize(raw.size())
	cum[0] = 0.0
	for i in range(1, raw.size()):
		cum[i] = cum[i - 1] + raw[i].distance_to(raw[i - 1])
	var total := cum[cum.size() - 1]
	var cnt := int(total / 4.0) + 1
	var di := 0
	for i in cnt:
		var s := total * i / (cnt - 1)
		while di < raw.size() - 2 and cum[di + 1] < s:
			di += 1
		var f := clampf((s - cum[di]) / maxf(cum[di + 1] - cum[di], 0.001), 0.0, 1.0)
		rt.pts.append(raw[di].lerp(raw[di + 1], f))
		rt.half.append(lerpf(hw[di], hw[di + 1], f))
		rt.dist.append(s)
	rt.length = total
	rt._round_corners()
	rt._speeds()
	return rt


func _wrap(i: int) -> int:
	var n := pts.size()
	if closed:
		return posmod(i, n - 1)
	return clampi(i, 0, n - 1)


# Junction joins come out as sharp kinks; round them into drivable bends.
func _round_corners() -> void:
	var n := pts.size()
	var sharp := PackedByteArray()
	sharp.resize(n)
	for i in n:
		var a := pts[_wrap(i - 1)]
		var b := pts[i]
		var c := pts[_wrap(i + 1)]
		var d1 := Vector2(b.x - a.x, b.z - a.z)
		var d2 := Vector2(c.x - b.x, c.z - b.z)
		if d1.length() > 0.1 and d2.length() > 0.1 and absf(d1.angle_to(d2)) > 0.14:
			for k in range(-7, 8):
				sharp[_wrap(i + k)] = 1
	for pass_ in 10:
		var np := pts.duplicate()
		for i in n:
			if sharp[i] == 0:
				continue
			if not closed and (i == 0 or i == n - 1):
				continue
			np[i] = (pts[_wrap(i - 1)] + pts[i] * 2.0 + pts[_wrap(i + 1)]) * 0.25
		pts = np
	if closed:
		pts[n - 1] = pts[0]


func _speeds() -> void:
	var n := pts.size()
	vmax.resize(n)
	for i in n:
		var a := pts[_wrap(i - 3)]
		var b := pts[i]
		var c := pts[_wrap(i + 3)]
		var d1 := Vector2(b.x - a.x, b.z - a.z)
		var d2 := Vector2(c.x - b.x, c.z - b.z)
		var ang := absf(d1.angle_to(d2)) if d1.length() > 0.1 and d2.length() > 0.1 else 0.0
		var curv := ang / maxf(d1.length() + d2.length(), 1.0) * 2.0
		vmax[i] = clampf(sqrt(10.5 / maxf(curv, 0.00012)), 8.0, 130.0)
	# brake in time for what is coming
	for pass_ in 2:
		for i in range(n - 2, -1, -1):
			var ds := dist[i + 1] - dist[i]
			vmax[i] = minf(vmax[i], sqrt(vmax[i + 1] * vmax[i + 1] + 2.0 * 7.5 * ds))
		if closed:
			vmax[n - 1] = minf(vmax[n - 1], vmax[0])
			vmax[0] = vmax[n - 1]


## Index of the route point nearest to pos, searching forward from a known index.
func advance(idx: int, pos: Vector3, window: int = 30) -> int:
	var n := pts.size()
	var best := idx
	var bd := 1e12
	for k in range(-4, window):
		var i := idx + k
		if closed:
			i = posmod(i, n - 1)
		elif i < 0 or i >= n:
			continue
		var d := Vector2(pts[i].x - pos.x, pts[i].z - pos.z).length_squared()
		if d < bd:
			bd = d
			best = i
	return best


func closest(pos: Vector3) -> int:
	var best := 0
	var bd := 1e12
	for i in pts.size():
		var d := Vector2(pts[i].x - pos.x, pts[i].z - pos.z).length_squared()
		if d < bd:
			bd = d
			best = i
	return best


func at_dist(s: float) -> Vector3:
	var n := pts.size()
	if closed:
		s = fposmod(s, length)
	s = clampf(s, 0.0, length)
	var i := clampi(int(s / length * (n - 1)), 0, n - 2)
	var f := clampf((s - dist[i]) / maxf(dist[i + 1] - dist[i], 0.001), 0.0, 1.0)
	return pts[i].lerp(pts[i + 1], f)


func dir_at(i: int) -> Vector3:
	var n := pts.size()
	var a := pts[clampi(i, 0, n - 2)]
	var b := pts[clampi(i + 1, 1, n - 1)]
	return (b - a).normalized()


func pose_at(s: float, lat: float = 0.0) -> Transform3D:
	var p := at_dist(s)
	var i := clampi(int(s / length * (pts.size() - 1)), 0, pts.size() - 2)
	var f := dir_at(i)
	var right := f.cross(Vector3.UP).normalized()
	var up := right.cross(f).normalized()
	return Transform3D(Basis(right, up, -f), p + right * lat + Vector3(0, 0.06, 0))


func flat() -> PackedVector2Array:
	var o := PackedVector2Array()
	for i in range(0, pts.size(), 3):
		o.append(Vector2(pts[i].x, pts[i].z))
	return o
