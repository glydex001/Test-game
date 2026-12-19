shader_type spatial;
// Tarmac with painted lines drawn by the shader, so they stay sharp at any distance.
// UV = (metres from the centre line, metres along). UV2 = (metres to the nearest junction, line style).
// COLOR.r = half width / 20, COLOR.g = 1 for city streets (zebra crossings, stop lines).
uniform sampler2D albedo_tex : source_color, repeat_enable, filter_linear_mipmap_anisotropic;
uniform sampler2D normal_tex : hint_normal, repeat_enable, filter_linear_mipmap_anisotropic;
uniform sampler2D noise_tex : repeat_enable, filter_linear_mipmap;
uniform float wet : hint_range(0.0, 1.0) = 0.0;
uniform vec3 tint : source_color = vec3(1.0);
varying vec3 wpos;

void vertex() {
	wpos = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	TANGENT = normalize(vec3(1.0, 0.0, 0.0) - NORMAL * NORMAL.x);
	BINORMAL = normalize(cross(TANGENT, NORMAL));
}

float ln(float x, float c, float hw, float aa) {
	return 1.0 - smoothstep(hw - aa, hw + aa, abs(x - c));
}

float dash(float along, float period, float on) {
	float m = mod(along, period);
	float aa = fwidth(along) + 0.01;
	return smoothstep(0.0, aa, m) * (1.0 - smoothstep(on - aa, on, m));
}

void fragment() {
	vec2 wuv = wpos.xz;
	vec3 base = texture(albedo_tex, wuv * 0.17).rgb;
	vec4 nz = texture(noise_tex, wuv * 0.012);
	vec4 nz2 = texture(noise_tex, wuv * 0.09 + 0.31);
	base *= mix(0.74, 1.12, nz.r) * mix(0.9, 1.08, nz2.g);
	float lat = UV.x;
	float along = UV.y;
	float endd = UV2.x;
	float mark = UV2.y;
	float hw = COLOR.r * 20.0;
	float city = COLOR.g;
	float aa = fwidth(lat) * 1.1 + 0.004;
	float lw = 0.075;
	float white = 0.0;
	float yellow = 0.0;
	float gate = smoothstep(1.0, 2.0, endd);
	if (mark < 0.5) {
		white += ln(lat, 0.0, lw, aa) * dash(along, 9.0, 3.0);
		gate = smoothstep(6.0, 7.0, endd);
	} else if (mark < 1.5) {
		white += ln(abs(lat), 0.14, lw, aa);
		white += ln(abs(lat), 3.2, lw, aa) * dash(along, 12.0, 4.0);
		yellow += ln(abs(lat), hw - 0.45, lw, aa) * (1.0 - city);
		gate = mix(smoothstep(1.0, 2.0, endd), smoothstep(6.0, 7.0, endd), city);
	} else if (mark < 2.5) {
		white += ln(abs(lat), 0.16, lw, aa);
		white += ln(abs(lat), 3.9, lw, aa) * dash(along, 12.0, 4.0);
		yellow += ln(abs(lat), hw - 0.9, lw * 1.2, aa);
	} else if (mark < 3.5) {
		white += ln(lat, 0.0, lw, aa);
		yellow += ln(abs(lat), hw - 0.4, lw, aa);
	} else if (mark < 4.5) {
		white += ln(abs(lat), hw - 0.3, lw * 1.4, aa);
	}
	white *= gate;
	yellow *= gate;
	// tyre-darkened wheel tracks
	if (mark < 4.5) {
		float lane = mark < 0.5 ? 1.75 : (mark < 2.5 ? 1.7 : 2.0);
		float tr = exp(-pow((abs(lat) - lane) * 1.1, 2.0)) + (mark > 0.5 && mark < 2.5 ? exp(-pow((abs(lat) - 5.4) * 1.1, 2.0)) : 0.0);
		base *= 1.0 - 0.13 * tr * smoothstep(0.2, 0.7, nz.b);
	}
	if (city > 0.5 && mark < 4.5) {
		// stop line and zebra crossing at the junction end
		float inside = 1.0 - smoothstep(hw - 0.35, hw - 0.25, abs(lat));
		float aae = fwidth(endd) + 0.01;
		float stop = smoothstep(5.6 - aae, 5.6, endd) * (1.0 - smoothstep(6.0, 6.0 + aae, endd));
		float zeb = smoothstep(1.4 - aae, 1.4, endd) * (1.0 - smoothstep(4.6, 4.6 + aae, endd));
		float st = mod(lat + 100.0, 1.2);
		zeb *= smoothstep(0.0, aa, st) * (1.0 - smoothstep(0.6 - aa, 0.6, st));
		white = max(white, max(stop, zeb) * inside);
	}
	float worn = smoothstep(0.18, 0.5, nz2.r + 0.22);
	white *= worn;
	yellow *= worn;
	vec3 colr = mix(base, vec3(0.80, 0.80, 0.78), white * 0.92);
	colr = mix(colr, vec3(0.85, 0.60, 0.10), yellow * 0.92);
	float puddle = wet * smoothstep(0.35, 0.62, nz.g);
	float paint = max(white, yellow);
	ALBEDO = colr * tint * mix(1.0, 0.5, wet);
	ROUGHNESS = mix(mix(0.88, 0.6, paint), 0.06, max(puddle, wet * 0.45));
	SPECULAR = 0.5;
	NORMAL_MAP = texture(normal_tex, wuv * 0.17).rgb;
	NORMAL_MAP_DEPTH = 0.7 * (1.0 - puddle);
}
