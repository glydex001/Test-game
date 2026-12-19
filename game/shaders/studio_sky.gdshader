shader_type sky;
// Showroom lighting: a dark navy room with long soft light boxes overhead, so car paint gets clean reflections.
uniform vec3 base : source_color = vec3(0.03, 0.05, 0.08);
uniform vec3 glow : source_color = vec3(0.82, 0.71, 0.55);
void sky() {
	vec3 d = normalize(EYEDIR);
	vec3 col = mix(base * 1.6, base * 0.5, clamp(d.y * 0.5 + 0.5, 0.0, 1.0));
	if (d.y > 0.05) {
		vec2 p = d.xz / d.y;
		// three long light boxes running front to back, and two across
		float bars = 0.0;
		for (int i = -1; i <= 1; i++) {
			float x = p.x - float(i) * 1.25;
			bars += smoothstep(0.3, 0.2, abs(x)) * smoothstep(3.4, 2.8, abs(p.y));
		}
		bars += smoothstep(0.22, 0.14, abs(abs(p.y) - 4.3)) * smoothstep(3.0, 2.4, abs(p.x)) * 0.8;
		col += vec3(1.0, 0.98, 0.94) * clamp(bars, 0.0, 1.0) * 5.5;
	}
	// a warm line of light round the walls
	col += glow * smoothstep(0.035, 0.0, abs(d.y - 0.06)) * 1.6;
	col += vec3(0.12, 0.18, 0.28) * smoothstep(0.5, 0.0, abs(d.y)) * 0.35;
	COLOR = col;
}
