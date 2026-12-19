extends SceneTree
func _init() -> void:
	var wd := WData.new()
	var net := RoadNet.new(wd)
	net.build()
	var total := 0.0
	for r in net.roads:
		total += r.length
		var i := 0
		while i < r.n - 1:
			if r.bridge[i] == 1:
				var j := i
				while j < r.n - 1 and r.bridge[j] == 1: j += 1
				print("bridge road ", r.idx, " ", r.a, "->", r.b, " ", r.type, " from (", int(r.px[i]), ",", int(r.pz[i]), ") to (", int(r.px[j]), ",", int(r.pz[j]), ") len ", int(r.dist[j] - r.dist[i]), " y ", snappedf(r.py[i], 0.1), "..", snappedf(r.py[(i+j)/2], 0.1))
				i = j
			i += 1
	print("total road km ", total / 1000.0)
	for nm in ["RN", "RNE", "MT", "C11", "T0"]:
		var j: RoadNet.Junction = net.junctions[nm]
		print(nm, " y=", snappedf(j.y, 0.1), " r=", snappedf(j.radius, 0.1), " legs=", j.legs.size())
	var r2: RoadNet.Road = net.roads[0]
	for rr in net.roads:
		if rr.a == "RN" and rr.b == "MT": r2 = rr
	var mx := 0.0
	for i in range(1, r2.n): mx = maxf(mx, absf(r2.py[i] - r2.py[i-1]) / (r2.dist[i] - r2.dist[i-1]))
	print("pass max grade ", mx, " top y ", r2.py[r2.n - 1], " len ", r2.length)
	quit()
