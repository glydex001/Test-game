class_name CarDB
extends RefCounted
## The garage. Specs are close to the real cars; the game turns them into physics.
## tier: 1 gentle ... 5 hypercar. eng: sound family. drive: F, R or A.

const CARS := [
	{"id": "kombi", "pm": ["kombi02blinn2SG1"], "name": "VW Kombi", "tier": 1, "mass": 1150, "kw": 44, "top": 118, "drive": "R", "eng": "flat4", "grip": 0.92, "paint": "#3FA7A0"},
	{"id": "beetle", "pm": [], "name": "VW Beetle", "tier": 1, "mass": 820, "kw": 40, "top": 128, "drive": "R", "eng": "flat4", "grip": 0.94, "paint": "#6FB7E6"},
	{"id": "kwid", "name": "Renault Kwid", "tier": 1, "mass": 780, "kw": 50, "top": 152, "drive": "F", "eng": "i4", "grip": 0.97, "paint": "#2C4BD8"},
	{"id": "corolla", "name": "Toyota Corolla", "tier": 1, "mass": 960, "kw": 70, "top": 172, "drive": "R", "eng": "i4", "grip": 0.98, "paint": "#D8DDE6"},
	{"id": "swift", "name": "Suzuki Swift", "tier": 1, "mass": 960, "kw": 82, "top": 184, "drive": "F", "eng": "i4", "grip": 1.02, "paint": "#8E1E32"},
	{"id": "polo", "name": "VW Polo", "tier": 2, "mass": 1130, "kw": 96, "top": 198, "drive": "F", "eng": "i4", "grip": 1.03, "paint": "#1E46B4"},
	{"id": "ranger", "name": "Ford Ranger", "tier": 2, "mass": 2250, "kw": 184, "top": 186, "drive": "A", "eng": "v6", "grip": 0.98, "paint": "#1C2A5A"},
	{"id": "peugeot3008", "pm": ["CarPaint_Flip1"], "name": "Peugeot 3008", "tier": 2, "mass": 1500, "kw": 133, "top": 206, "drive": "F", "eng": "i4", "grip": 1.0, "paint": "#8A8F98"},
	{"id": "lancia037", "pm": ["Meshpart3Mtl"], "name": "Lancia 037 Rally", "tier": 2, "mass": 1170, "kw": 153, "top": 222, "drive": "R", "eng": "i4", "grip": 1.08, "paint": "#E6E6E6"},
	{"id": "tesla3", "pm": ["BODY_PAINT", "BODY_PAINT_1"], "name": "Tesla Model 3", "tier": 3, "mass": 1850, "kw": 340, "top": 261, "drive": "A", "eng": "ev", "grip": 1.08, "paint": "#F2F2F2"},
	{"id": "cullinan", "pm": [], "name": "Rolls-Royce Cullinan", "tier": 3, "mass": 2660, "kw": 420, "top": 250, "drive": "A", "eng": "v12", "grip": 1.0, "paint": "#8C1420"},
	{"id": "porsche911", "hide": ["coat"], "name": "Porsche 911 Turbo", "tier": 3, "mass": 1335, "kw": 221, "top": 260, "drive": "R", "eng": "flat6", "grip": 1.1, "paint": "#141414"},
	{"id": "challenger", "pm": ["BODY_PAINT_1"], "name": "Dodge Challenger", "tier": 3, "mass": 1900, "kw": 362, "top": 290, "drive": "R", "eng": "v8", "grip": 1.04, "paint": "#3C3C3C"},
	{"id": "urus", "name": "Lamborghini Urus", "tier": 3, "mass": 2200, "kw": 478, "top": 305, "drive": "A", "eng": "v8", "grip": 1.1, "paint": "#E8B80C"},
	{"id": "gtr", "name": "Nissan GT-R", "tier": 4, "mass": 1750, "kw": 419, "top": 315, "drive": "A", "eng": "v6", "grip": 1.18, "paint": "#ECECEC"},
	{"id": "gt3", "pm": ["EXT_Carpaint.004"], "name": "Porsche 911 GT3 RS", "tier": 4, "mass": 1450, "kw": 386, "top": 312, "drive": "R", "eng": "flat6", "grip": 1.25, "paint": "#E86A10"},
	{"id": "ferrari458", "name": "Ferrari 458", "tier": 4, "mass": 1485, "kw": 419, "top": 325, "drive": "R", "eng": "v8", "grip": 1.2, "paint": "#C8101A"},
	{"id": "gt40", "pm": ["Paint1Mtl"], "name": "Ford GT40", "tier": 4, "mass": 1200, "kw": 362, "top": 330, "drive": "R", "eng": "v8", "grip": 1.16, "paint": "#2C7A8C"},
	{"id": "ferrari599", "name": "Ferrari 599 GTO", "tier": 4, "mass": 1605, "kw": 493, "top": 335, "drive": "R", "eng": "v12", "grip": 1.2, "paint": "#F0F0F0"},
	{"id": "aventador", "name": "Lamborghini Aventador", "tier": 4, "mass": 1575, "kw": 515, "top": 350, "drive": "A", "eng": "v12", "grip": 1.22, "paint": "#E8862C"},
	{"id": "valhalla", "pm": ["BODY_PAINT_1"], "name": "Aston Martin Valhalla", "tier": 5, "mass": 1550, "kw": 699, "top": 350, "drive": "A", "eng": "v8", "grip": 1.28, "paint": "#0E3B2E"},
	{"id": "huayra", "pm": ["BODY_PAINT", "PAG_HUAYRA_PAINT_2"], "name": "Pagani Huayra", "tier": 5, "mass": 1350, "kw": 537, "top": 383, "drive": "R", "eng": "v12", "grip": 1.26, "paint": "#3A3A40"},
	{"id": "roadster", "name": "Tesla Roadster", "tier": 5, "mass": 2000, "kw": 900, "top": 400, "drive": "A", "eng": "ev", "grip": 1.26, "paint": "#C2707A"},
	{"id": "chiron", "pm": ["BODY_PAINT", "Meshpart228Mtl"], "name": "Bugatti Chiron", "tier": 5, "mass": 1995, "kw": 1103, "top": 440, "drive": "A", "eng": "w16", "grip": 1.28, "paint": "#1A3C8C"},
	{"id": "jesko", "pm": [], "name": "Koenigsegg Jesko", "tier": 5, "mass": 1420, "kw": 1195, "top": 480, "drive": "R", "eng": "v8", "grip": 1.32, "paint": "#F4F4F4"},
	{"id": "bolide", "pm": ["BODY_PAINT_1"], "name": "Bugatti Bolide", "tier": 5, "mass": 1450, "kw": 1177, "top": 500, "drive": "A", "eng": "w16", "grip": 1.36, "paint": "#19C81E"},
]

const TIER_NAMES := ["", "Gentle", "Everyday", "Sporty", "Super", "Hyper"]

const PAINTS := [
	{"name": "Glyde-X Navy", "col": "#17283C", "metal": 0.75, "rough": 0.3},
	{"name": "Champagne Gold", "col": "#D0B48C", "metal": 0.9, "rough": 0.28},
	{"name": "Pearl White", "col": "#F2F1EC", "metal": 0.35, "rough": 0.25},
	{"name": "Jet Black", "col": "#0B0B0D", "metal": 0.6, "rough": 0.22},
	{"name": "Racing Red", "col": "#C2121C", "metal": 0.55, "rough": 0.25},
	{"name": "Ocean Blue", "col": "#1450C8", "metal": 0.7, "rough": 0.26},
	{"name": "Emerald", "col": "#0C6B43", "metal": 0.7, "rough": 0.27},
	{"name": "Sunset Orange", "col": "#F06A12", "metal": 0.6, "rough": 0.26},
	{"name": "Sunshine", "col": "#F2C40F", "metal": 0.5, "rough": 0.28},
	{"name": "Silver", "col": "#B9BEC6", "metal": 0.95, "rough": 0.24},
	{"name": "Sky", "col": "#58B6E8", "metal": 0.5, "rough": 0.28},
	{"name": "Purple", "col": "#6A2CC0", "metal": 0.7, "rough": 0.26},
	{"name": "Jacaranda", "col": "#B28CE0", "metal": 0.45, "rough": 0.3},
	{"name": "Teal", "col": "#12A5A0", "metal": 0.6, "rough": 0.27},
	{"name": "Desert Sand", "col": "#C9A56B", "metal": 0.3, "rough": 0.4},
	{"name": "Matte Grey", "col": "#4A4E55", "metal": 0.2, "rough": 0.7},
]


static func spec(id: String) -> Dictionary:
	for c in CARS:
		if c.id == id:
			return c
	return CARS[0]


static func index_of(id: String) -> int:
	for i in CARS.size():
		if CARS[i].id == id:
			return i
	return 0
