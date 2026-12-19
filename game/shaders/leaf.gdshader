shader_type spatial;
render_mode cull_disabled, depth_draw_opaque, shadows_disabled;
// Tree leaves: alpha-cut cards with soft "round canopy" shading and a gentle sway.
uniform sampler2D leaf_tex : source_color, filter_linear_mipmap, repeat_disable;
uniform float cutoff = 0.42;
uniform float sway = 1.0;

void vertex() {
	vec3 w = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	float s = sin(TIME * 1.3 + w.x * 0.21 + w.z * 0.17) + 0.5 * sin(TIME * 2.9 + w.x * 0.6);
	VERTEX.x += s * 0.035 * sway * COLOR.a * VERTEX.y * 0.12;
	VERTEX.z += s * 0.02 * sway * COLOR.a * VERTEX.y * 0.12;
}

void fragment() {
	vec4 t = texture(leaf_tex, UV);
	float lum = dot(t.rgb, vec3(0.3, 0.6, 0.1));
	float purple = step(1.5, COLOR.b / max(COLOR.g, 0.001));
	vec3 green = mix(t.rgb, vec3(lum) * vec3(0.75, 1.0, 0.42) * 1.5, 0.45) * COLOR.rgb * 1.35;
	ALBEDO = mix(green, vec3(lum) * vec3(1.9, 1.2, 2.9) * COLOR.g, purple);
	ALPHA = t.a;
	ALPHA_SCISSOR_THRESHOLD = cutoff;
	ROUGHNESS = 0.8;
	SPECULAR = 0.15;
	BACKLIGHT = vec3(0.3, 0.36, 0.12);
}
