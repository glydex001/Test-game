class_name Events
extends RefCounted
## Everything there is to do besides free roaming.

const RING := ["RN", "RNE", "RE", "RSE", "RS", "RSW", "RW", "RNW", "RN"]

const LIST := [
	{"id": "raceway", "kind": "race", "name": "Glyde-X Raceway", "sub": "3 laps of the circuit", "nodes": ["T0", "T1", "T0"], "closed": true, "laps": 3, "rivals": 5, "tag": "Circuit"},
	{"id": "city", "kind": "race", "name": "Downtown Dash", "sub": "2 laps round the city blocks", "nodes": ["C00", "C10", "C20", "C30", "C40", "C41", "C42", "C43", "C33", "C23", "C13", "C03", "C02", "C01", "C00"], "closed": true, "laps": 2, "rivals": 5, "tag": "Street"},
	{"id": "coast", "kind": "race", "name": "Coastal Run", "sub": "Sea-side highway and the long bridge", "nodes": ["RSW", "RS", "RSE"], "closed": false, "laps": 1, "rivals": 5, "tag": "Highway"},
	{"id": "pass", "kind": "race", "name": "Mountain Pass", "sub": "Up and over the summit", "nodes": ["RN", "MT", "RNE"], "closed": false, "laps": 1, "rivals": 4, "tag": "Mountain"},
	{"id": "ring", "kind": "race", "name": "Ring Road Grand Tour", "sub": "One full lap of Glyde Bay", "nodes": RING, "closed": true, "laps": 1, "rivals": 5, "tag": "Endurance"},
	{"id": "strip", "kind": "race", "name": "Desert Speed Strip", "sub": "Flat out through the dunes", "nodes": ["DN", "DM", "DS"], "closed": false, "laps": 1, "rivals": 5, "tag": "Top speed"},
	{"id": "rally", "kind": "trial", "name": "Gravel Rally", "sub": "Against the clock on the farm tracks", "nodes": ["F1", "G1", "RSE"], "closed": false, "laps": 1, "rivals": 0, "tag": "Time trial", "ref": 19.0},
	{"id": "hotlap", "kind": "trial", "name": "Raceway Hot Lap", "sub": "One perfect lap", "nodes": ["T0", "T1", "T0"], "closed": true, "laps": 1, "rivals": 0, "tag": "Time trial", "ref": 30.0},
	{"id": "del_showroom", "kind": "delivery", "name": "Showroom Delivery", "sub": "Carry a recliner from the factory to the showroom — gently", "from": "factory", "to": "showroom", "tag": "Glyde-X"},
	{"id": "del_home", "kind": "delivery", "name": "Home Delivery", "sub": "A family in An-Noor is waiting for their recliner", "from": "factory", "to_pos": Vector2(-590, -520), "to_name": "the family home", "tag": "Glyde-X"},
	{"id": "del_farm", "kind": "delivery", "name": "Farm Delivery", "sub": "Out past the river to the farms", "from": "factory", "to_pos": Vector2(2000, -300), "to_name": "the farm", "tag": "Glyde-X"},
	{"id": "sadaqah", "kind": "deed", "name": "Sadaqah Run", "sub": "Take food parcels from the city to Masjid An-Noor", "from_pos": Vector2(150, 450), "from_name": "the shop", "to": "noor_masjid", "time": 150.0, "tag": "Good deed", "load": "food parcels"},
	{"id": "jumuah", "kind": "deed", "name": "Jumu'ah on Time", "sub": "Leave early and reach the Grand Masjid before the khutbah", "start": "S3", "to": "grand_masjid", "time": 120.0, "tag": "Good deed"},
	{"id": "water", "kind": "deed", "name": "Water for the Travellers", "sub": "Bring water from the oasis to the coast masjid", "from": "oasis_masjid", "to": "coast_masjid", "time": 240.0, "tag": "Good deed", "load": "water"},
	{"id": "tour", "kind": "tour", "name": "The Four Masjids", "sub": "Visit every masjid in Glyde Bay", "stops": ["grand_masjid", "noor_masjid", "coast_masjid", "oasis_masjid"], "tag": "Journey"},
]


static func get_event(id: String) -> Dictionary:
	for e in LIST:
		if e.id == id:
			return e
	return {}


static func of_kind(kinds: Array) -> Array:
	var out := []
	for e in LIST:
		if e.kind in kinds:
			out.append(e)
	return out
