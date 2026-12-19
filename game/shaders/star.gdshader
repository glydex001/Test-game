shader_type spatial;
render_mode cull_disabled;
// Collectable stars: spin and bob on the graphics card, glow gold.
void vertex() {
	vec3 w = (MODEL_MATRIX * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
	float a = TIME * 2.2 + w.x * 0.37 + w.z * 0.21;
	float c = cos(a);
	float s = sin(a);
	VERTEX = vec3(VERTEX.x * c + VERTEX.z * s, VERTEX.y + sin(TIME * 2.0 + w.x) * 0.12, -VERTEX.x * s + VERTEX.z * c);
	NORMAL = vec3(NORMAL.x * c + NORMAL.z * s, NORMAL.y, -NORMAL.x * s + NORMAL.z * c);
}
void fragment() {
	ALBEDO = vec3(1.0, 0.78, 0.2);
	METALLIC = 0.8;
	ROUGHNESS = 0.25;
	EMISSION = vec3(1.0, 0.7, 0.15) * 0.9;
}
