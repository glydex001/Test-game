shader_type spatial;
render_mode blend_mix, cull_back, depth_draw_never;
// Sea and river: two scrolling wave normal layers, sky reflection, soft see-through shallows and a foam line.
uniform sampler2D normal_tex : hint_normal, repeat_enable, filter_linear_mipmap_anisotropic;
uniform sampler2D noise_tex : repeat_enable, filter_linear_mipmap;
uniform sampler2D depth_tex : hint_depth_texture, repeat_disable, filter_nearest;
uniform vec3 deep : source_color = vec3(0.03, 0.24, 0.34);
uniform vec3 shallow : source_color = vec3(0.10, 0.50, 0.52);
varying vec3 wpos;

void vertex() {
	wpos = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	TANGENT = vec3(1.0, 0.0, 0.0);
	BINORMAL = vec3(0.0, 0.0, 1.0);
}

void fragment() {
	vec2 uv = wpos.xz;
	float t = TIME;
	vec3 n1 = texture(normal_tex, uv * 0.027 + vec2(t * 0.012, t * 0.006)).rgb;
	vec3 n2 = texture(normal_tex, vec2(uv.y, -uv.x) * 0.083 + vec2(-t * 0.021, t * 0.013)).rgb;
	vec3 nm = normalize((n1 - 0.5) * 2.0 + (n2 - 0.5) * vec3(1.2, 1.2, 2.0));
	float dist = length(VERTEX);
	float flat_far = smoothstep(60.0, 500.0, dist);
	nm = normalize(mix(nm, vec3(0.0, 0.0, 1.0), flat_far * 0.85));
	NORMAL_MAP = nm * 0.5 + 0.5;
	NORMAL_MAP_DEPTH = 0.3;
	// how deep is the water in front of the scenery behind it
	float d = texture(depth_tex, SCREEN_UV).r;
	vec4 up = INV_PROJECTION_MATRIX * vec4(SCREEN_UV * 2.0 - 1.0, d, 1.0);
	float scene_z = -up.z / up.w;
	float water_z = -VERTEX.z;
	float thick = max(scene_z - water_z, 0.0);
	float shal = exp(-thick * 0.22);
	float foam_n = texture(noise_tex, uv * 0.11 + vec2(t * 0.02, 0.0)).r;
	float foam = (1.0 - smoothstep(0.0, 0.9, thick)) * smoothstep(0.3, 0.6, foam_n + 0.25 * sin(t * 1.3 + uv.x * 0.2));
	vec3 col = mix(deep, shallow, shal);
	ALBEDO = mix(col, vec3(0.95), foam * 0.8);
	ALPHA = clamp(smoothstep(0.0, 0.35, thick) * mix(0.78, 0.97, 1.0 - shal) + foam, 0.0, 1.0);
	ROUGHNESS = mix(0.14, 0.5, foam);
	SPECULAR = 0.55;
	METALLIC = 0.0;
}
