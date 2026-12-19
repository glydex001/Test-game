shader_type spatial;
// Building walls drawn by maths: windows, frames, shop fronts and lit rooms at night.
// UV = metres (along the wall, up from the pavement). COLOR.rgb = wall colour, COLOR.a = style:
//   0.0 glass tower, 0.25 office / flats with punched windows, 0.5 house, 0.75 plain shed. UV2.x = random seed, UV2.y = 1 for a shop floor.
uniform sampler2D noise_tex : repeat_enable, filter_linear_mipmap;
uniform float night : hint_range(0.0, 1.0) = 0.0;
uniform float wet : hint_range(0.0, 1.0) = 0.0;
varying vec3 wpos;

float h21(vec2 p) {
	p = fract(p * vec2(123.34, 456.21));
	p += dot(p, p + 45.32);
	return fract(p.x * p.y);
}

float box(vec2 f, vec2 lo, vec2 hi, vec2 aa) {
	vec2 s = smoothstep(lo - aa, lo + aa, f) * (1.0 - smoothstep(hi - aa, hi + aa, f));
	return s.x * s.y;
}

void vertex() {
	wpos = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
}

void fragment() {
	float style = COLOR.a;
	float seed = UV2.x;
	vec3 wall = COLOR.rgb;
	float n1 = texture(noise_tex, vec2(UV.x, UV.y) * 0.04 + seed).r;
	float n2 = texture(noise_tex, vec2(UV.x, UV.y) * 0.5 + seed * 3.0).g;
	float floor_h = style < 0.4 ? 3.5 : 3.0;
	float bay = style < 0.12 ? 1.6 : (style < 0.4 ? 3.2 : 4.4);
	bay *= 0.85 + 0.3 * fract(seed * 7.3);
	vec2 cell = vec2(UV.x / bay, UV.y / floor_h);
	vec2 id = floor(cell);
	vec2 f = fract(cell);
	vec2 aa = fwidth(cell) * 0.75 + 0.002;
	float glass = 0.0;
	float frame = 0.0;
	float sign = 0.0;
	vec3 sign_col = vec3(0.0);
	bool shop = UV2.y > 0.5 && id.y < 0.5;
	if (style > 0.62) {
		// shed: ribbed sheeting and a stripe
		float rib = 0.5 + 0.5 * sin(UV.x * 31.0);
		wall *= 0.9 + 0.1 * rib;
		wall = mix(wall, wall * 0.55, box(vec2(0.5, UV.y), vec2(0.0, 0.0), vec2(1.0, 0.9), vec2(0.01)));
	} else if (shop) {
		vec2 sc = vec2(UV.x / (bay * 2.0), UV.y / floor_h);
		vec2 sf = fract(sc);
		vec2 saa = fwidth(sc) + 0.002;
		glass = box(sf, vec2(0.05, 0.06), vec2(0.95, 0.72), saa);
		frame = box(sf, vec2(0.03, 0.04), vec2(0.97, 0.74), saa) - glass;
		sign = box(sf, vec2(0.03, 0.78), vec2(0.97, 0.97), saa);
		float hs = h21(vec2(floor(sc.x), seed * 91.0));
		sign_col = hs < 0.25 ? vec3(0.09, 0.157, 0.235) : (hs < 0.5 ? vec3(0.82, 0.71, 0.55) : (hs < 0.75 ? vec3(0.55, 0.12, 0.1) : vec3(0.1, 0.35, 0.3)));
	} else if (style < 0.12) {
		// curtain wall: glass with thin mullions and a spandrel band each floor
		glass = box(f, vec2(0.04, 0.2), vec2(0.96, 0.97), aa);
		frame = 1.0 - box(f, vec2(0.02, 0.0), vec2(0.98, 1.0), aa);
		wall = mix(wall * 0.5, wall, 0.4);
	} else if (style < 0.4) {
		float wide = 0.2 + 0.12 * fract(seed * 3.1);
		glass = box(f, vec2(wide, 0.28), vec2(1.0 - wide, 0.82), aa);
		frame = box(f, vec2(wide - 0.025, 0.25), vec2(1.0 - wide + 0.025, 0.85), aa) - glass;
		// floor line
		wall *= 1.0 - 0.18 * (1.0 - smoothstep(0.0, 0.035, f.y));
	} else {
		// house: fewer, smaller windows
		float has = step(0.3, h21(id + seed * 13.0));
		glass = box(f, vec2(0.3, 0.32), vec2(0.7, 0.78), aa) * has;
		frame = (box(f, vec2(0.27, 0.29), vec2(0.73, 0.81), aa) - glass) * has;
	}
	glass = clamp(glass, 0.0, 1.0);
	frame = clamp(frame, 0.0, 1.0);
	// weathering: streaks and a darker base
	wall *= mix(0.82, 1.06, n1) * mix(0.94, 1.04, n2);
	wall *= 1.0 - 0.28 * (1.0 - smoothstep(0.0, 1.4, UV.y));
	// rooms
	float room = h21((shop ? vec2(floor(UV.x / (bay * 2.0)), 7.0) : id) + vec2(seed * 57.0, seed * 11.0));
	float lit = step(1.0 - (shop ? 0.7 : 0.42), room) * night * (shop ? 0.55 : 1.0);
	vec3 warm = mix(vec3(1.0, 0.78, 0.45), vec3(0.85, 0.92, 1.0), step(0.8, h21(id * 1.7 + seed)));
	vec3 gcol = mix(vec3(0.035, 0.05, 0.07), vec3(0.12, 0.13, 0.13), step(0.6, room) * 0.6);
	vec3 col = wall;
	col = mix(col, vec3(0.16, 0.16, 0.17), frame * (style < 0.12 ? 0.9 : 0.75));
	if (style > 0.4 && style < 0.62) {
		col = mix(col, vec3(0.9, 0.9, 0.88), frame);
	}
	col = mix(col, gcol, glass);
	col = mix(col, sign_col, sign);
	ALBEDO = col * mix(1.0, 0.8, wet);
	ROUGHNESS = mix(mix(0.88, 0.45, wet * 0.5), 0.06, glass);
	METALLIC = glass * 0.35;
	SPECULAR = mix(0.35, 0.9, glass);
	EMISSION = warm * lit * glass * (0.7 + 0.6 * room) * 1.6 + sign_col * sign * night * 0.8;
}
