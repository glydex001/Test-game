shader_type canvas_item;
// Sense of speed: the edges of the picture streak towards the centre and darken a little.
uniform sampler2D screen_tex : hint_screen_texture, repeat_disable, filter_linear;
uniform float amount : hint_range(0.0, 1.0) = 0.0;
void fragment() {
	vec2 uv = SCREEN_UV;
	vec2 d = uv - vec2(0.5, 0.54);
	float r = length(d);
	float k = amount * smoothstep(0.16, 0.75, r) * 0.07;
	vec3 col = vec3(0.0);
	for (int i = 0; i < 6; i++) {
		col += texture(screen_tex, uv - d * k * float(i) / 5.0).rgb;
	}
	col /= 6.0;
	col *= 1.0 - amount * 0.22 * smoothstep(0.42, 0.95, r);
	COLOR = vec4(col, 1.0);
}
