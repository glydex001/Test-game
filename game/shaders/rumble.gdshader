shader_type spatial;
// Race-circuit kerb: navy and gold blocks.
uniform vec3 col_a : source_color = vec3(0.09, 0.157, 0.235);
uniform vec3 col_b : source_color = vec3(0.816, 0.706, 0.549);
void fragment() {
	float s = step(0.5, fract(UV.y / 4.0));
	ALBEDO = mix(col_a, col_b, s) * 0.9;
	ROUGHNESS = 0.6;
}
