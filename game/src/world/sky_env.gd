class_name SkyEnv
extends Node3D
## Sun, sky, fog and grading. Times of day follow the five daily prayers.

const PRESETS := {
	"fajr": {"label": "Fajr", "sub": "Dawn", "elev": 5.0, "azim": 100.0, "sun": Color(1.0, 0.62, 0.42), "energy": 0.85,
		"mid": Color(0.56, 0.60, 0.78), "top": Color(0.13, 0.2, 0.42), "hor": Color(0.98, 0.62, 0.48), "ground": Color(0.2, 0.2, 0.25), "amb": 0.75,
		"cloud_l": Color(1.0, 0.72, 0.62), "cloud_d": Color(0.42, 0.36, 0.5), "cover": 0.5, "stars": 0.15, "moon": 0.5,
		"fog": 0.0006, "night": 0.35, "exposure": 1.0},
	"dhuhr": {"label": "Dhuhr", "sub": "Midday", "elev": 58.0, "azim": 200.0, "sun": Color(1.0, 0.97, 0.9), "energy": 1.3,
		"mid": Color(0.50, 0.71, 0.93), "top": Color(0.06, 0.26, 0.72), "hor": Color(0.60, 0.76, 0.93), "ground": Color(0.32, 0.36, 0.38), "amb": 1.0,
		"cloud_l": Color(1.0, 1.0, 1.0), "cloud_d": Color(0.62, 0.68, 0.78), "cover": 0.42, "stars": 0.0, "moon": 0.0,
		"fog": 0.00028, "night": 0.0, "exposure": 1.0},
	"asr": {"label": "Asr", "sub": "Golden afternoon", "elev": 21.0, "azim": 255.0, "sun": Color(1.0, 0.86, 0.66), "energy": 1.25,
		"mid": Color(0.55, 0.72, 0.90), "top": Color(0.06, 0.25, 0.70), "hor": Color(1.0, 0.87, 0.64), "ground": Color(0.30, 0.31, 0.30), "amb": 0.85,
		"cloud_l": Color(1.0, 0.93, 0.8), "cloud_d": Color(0.6, 0.58, 0.66), "cover": 0.45, "stars": 0.0, "moon": 0.0,
		"fog": 0.00032, "night": 0.0, "exposure": 1.0},
	"maghrib": {"label": "Maghrib", "sub": "Sunset", "elev": 3.5, "azim": 262.0, "sun": Color(1.0, 0.5, 0.26), "energy": 0.9,
		"mid": Color(0.60, 0.48, 0.58), "top": Color(0.12, 0.14, 0.38), "hor": Color(1.0, 0.5, 0.26), "ground": Color(0.2, 0.17, 0.2), "amb": 0.7,
		"cloud_l": Color(1.0, 0.6, 0.42), "cloud_d": Color(0.36, 0.26, 0.42), "cover": 0.55, "stars": 0.2, "moon": 0.6,
		"fog": 0.0005, "night": 0.55, "exposure": 1.05},
	"isha": {"label": "Isha", "sub": "Night", "elev": 38.0, "azim": 150.0, "sun": Color(0.55, 0.66, 1.0), "energy": 0.34,
		"mid": Color(0.03, 0.05, 0.11), "top": Color(0.006, 0.012, 0.04), "hor": Color(0.05, 0.08, 0.16), "ground": Color(0.02, 0.025, 0.04), "amb": 0.9,
		"cloud_l": Color(0.16, 0.19, 0.28), "cloud_d": Color(0.03, 0.04, 0.07), "cover": 0.35, "stars": 1.0, "moon": 1.0,
		"fog": 0.0004, "night": 1.0, "exposure": 1.15},
}

var sun: DirectionalLight3D
var env: Environment
var sky_mat: ShaderMaterial
var night := 0.0
var preset := "asr"
var wet := 0.0


func _init() -> void:
	sun = DirectionalLight3D.new()
	sun.shadow_enabled = true
	sun.directional_shadow_mode = DirectionalLight3D.SHADOW_PARALLEL_4_SPLITS
	sun.directional_shadow_max_distance = 210.0
	sun.directional_shadow_blend_splits = true
	sun.shadow_bias = 0.06
	sun.shadow_normal_bias = 2.4
	sun.directional_shadow_fade_start = 0.85
	add_child(sun)
	env = Environment.new()
	env.background_mode = Environment.BG_SKY
	var sky := Sky.new()
	sky_mat = ShaderMaterial.new()
	sky_mat.shader = load("res://shaders/sky.gdshader")
	sky_mat.set_shader_parameter("noise_tex", load("res://assets/tex/noise.png"))
	sky.sky_material = sky_mat
	sky.radiance_size = Sky.RADIANCE_SIZE_128
	sky.process_mode = Sky.PROCESS_MODE_INCREMENTAL
	env.sky = sky
	env.ambient_light_source = Environment.AMBIENT_SOURCE_SKY
	env.ambient_light_sky_contribution = 0.55
	env.ambient_light_color = Color(0.78, 0.76, 0.74)
	env.reflected_light_source = Environment.REFLECTION_SOURCE_SKY
	env.tonemap_mode = Environment.TONE_MAPPER_FILMIC
	env.tonemap_white = 4.0
	env.glow_enabled = true
	env.glow_intensity = 0.55
	env.glow_bloom = 0.04
	env.glow_hdr_threshold = 1.05
	env.glow_blend_mode = Environment.GLOW_BLEND_MODE_SOFTLIGHT
	env.fog_enabled = true
	env.fog_aerial_perspective = 1.0
	env.fog_sky_affect = 0.0
	env.adjustment_enabled = true
	env.adjustment_contrast = 1.08
	env.adjustment_saturation = 1.2
	var we := WorldEnvironment.new()
	we.environment = env
	add_child(we)
	apply("asr")


func apply(name_: String) -> void:
	if not PRESETS.has(name_):
		name_ = "asr"
	preset = name_
	var p: Dictionary = PRESETS[name_]
	sun.rotation_degrees = Vector3(-p.elev, 180.0 - p.azim, 0.0)
	sun.light_color = p.sun
	sun.light_energy = p.energy
	night = p.night
	sky_mat.set_shader_parameter("top_color", p.top)
	sky_mat.set_shader_parameter("horizon_color", p.hor)
	sky_mat.set_shader_parameter("mid_color", p.mid)
	sky_mat.set_shader_parameter("ground_color", p.ground)
	sky_mat.set_shader_parameter("sun_tint", p.sun)
	sky_mat.set_shader_parameter("cloud_light", p.cloud_l)
	sky_mat.set_shader_parameter("cloud_dark", p.cloud_d)
	sky_mat.set_shader_parameter("cloud_cover", clampf(p.cover + wet * 0.5, 0.0, 1.0))
	sky_mat.set_shader_parameter("stars", p.stars)
	sky_mat.set_shader_parameter("moon", p.moon)
	sky_mat.set_shader_parameter("sun_disc", 0.0 if name_ == "isha" else 1.0 - wet * 0.8)
	sky_mat.set_shader_parameter("moon_dir", Vector3(-0.35, 0.42, -0.84))
	env.ambient_light_energy = p.amb * 1.35
	env.ambient_light_color = Color(0.78, 0.76, 0.74) if name_ != "isha" else Color(0.23, 0.28, 0.42)
	env.fog_density = p.fog * (1.0 + wet * 2.5)
	env.fog_light_color = Color(p.mid)
	env.fog_light_energy = 1.0 if name_ != "isha" else 0.6
	env.tonemap_exposure = p.exposure
