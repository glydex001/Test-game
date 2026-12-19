shader_type spatial;
render_mode unshaded, blend_add, cull_disabled, depth_draw_never, shadows_disabled;
// A soft column of gold light marking where to go.
void fragment() {
	float up = 1.0 - UV.y;
	float pulse = 0.75 + 0.25 * sin(TIME * 3.0 - UV.y * 14.0);
	ALBEDO = vec3(1.0, 0.8, 0.45) * pulse;
	ALPHA = pow(1.0 - up, 1.6) * 0.5 + 0.05 * (1.0 - up);
}
