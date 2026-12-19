shader_type sky;
// Hand-tuned sky: gradient, sun glow, drifting clouds, stars and a crescent moon, far hills on the horizon.
uniform vec3 top_color : source_color = vec3(0.16, 0.38, 0.8);
uniform vec3 horizon_color : source_color = vec3(0.62, 0.78, 0.95);
uniform vec3 mid_color : source_color = vec3(0.5, 0.7, 0.92);
uniform vec3 ground_color : source_color = vec3(0.3, 0.33, 0.36);
uniform vec3 sun_tint : source_color = vec3(1.0, 0.9, 0.75);
uniform vec3 cloud_light : source_color = vec3(1.0);
uniform vec3 cloud_dark : source_color = vec3(0.55, 0.6, 0.7);
uniform float cloud_cover : hint_range(0.0, 1.0) = 0.45;
uniform float stars : hint_range(0.0, 1.0) = 0.0;
uniform float sun_disc : hint_range(0.0, 1.0) = 1.0;
uniform vec3 moon_dir = vec3(0.3, 0.5, -0.8);
uniform float moon : hint_range(0.0, 1.0) = 0.0;
uniform sampler2D noise_tex : repeat_enable, filter_linear_mipmap;

float hash(vec2 p) {
	p = fract(p * vec2(123.34, 456.21));
	p += dot(p, p + 45.32);
	return fract(p.x * p.y);
}

void sky() {
	vec3 d = normalize(EYEDIR);
	float h = d.y;
	float hc = clamp(h, 0.0, 1.0);
	vec3 col = mix(mid_color, top_color, pow(hc, 0.55));
	float sunward = 0.0;
	if (LIGHT0_ENABLED) {
		sunward = pow(max(dot(normalize(d.xz + vec2(0.0001)), normalize(LIGHT0_DIRECTION.xz + vec2(0.0001))), 0.0), 2.0);
	}
	col = mix(col, horizon_color, exp(-hc * 9.0) * (0.3 + 0.7 * sunward));
	float mu = LIGHT0_ENABLED ? max(dot(d, LIGHT0_DIRECTION), 0.0) : 0.0;
	// warm glow around the sun, strongest near the horizon
	col += sun_tint * (pow(mu, 8.0) * 0.14 + pow(mu, 60.0) * 0.3) * sun_disc * (1.0 - 0.5 * clamp(h, 0.0, 1.0));
	// stars
	if (stars > 0.01 && h > 0.0) {
		vec2 sp = d.xz / (h + 0.35) * 110.0;
		vec2 cell = floor(sp);
		float s = hash(cell);
		float tw = 0.75 + 0.25 * sin(TIME * (1.0 + s * 3.0) + s * 40.0);
		float dd = length(fract(sp) - 0.5 - (vec2(hash(cell + 3.1), hash(cell + 7.7)) - 0.5) * 0.6);
		col += vec3(0.9, 0.95, 1.0) * step(0.965, s) * smoothstep(0.09, 0.0, dd) * stars * tw * smoothstep(0.0, 0.2, h) * 1.6;
	}
	// crescent moon (hilal)
	if (moon > 0.01) {
		vec3 md = normalize(moon_dir);
		float m1 = smoothstep(0.9993, 0.9995, dot(d, md));
		vec3 off = normalize(md + vec3(0.012, 0.006, 0.0));
		float m2 = smoothstep(0.99925, 0.99945, dot(d, off));
		col += vec3(1.0, 0.97, 0.85) * clamp(m1 - m2, 0.0, 1.0) * moon * 2.2;
		col += vec3(0.5, 0.55, 0.7) * pow(max(dot(d, md), 0.0), 600.0) * 0.12 * moon;
	}
	// clouds on a flat layer
	if (h > 0.0) {
		vec2 cuv = d.xz / (h + 0.14);
		float t = AT_CUBEMAP_PASS ? 0.0 : TIME * 0.0018;
		float n = texture(noise_tex, cuv * 0.045 + vec2(t, t * 0.4)).r * 0.62 + texture(noise_tex, cuv * 0.13 - vec2(t * 1.5, 0.0)).g * 0.28 + texture(noise_tex, cuv * 0.37).b * 0.12;
		float cov = smoothstep(1.0 - cloud_cover * 0.75, 1.08 - cloud_cover * 0.55, n + 0.12);
		float shade = smoothstep(0.45, 0.95, n);
		vec3 cc = mix(cloud_light, cloud_dark, shade * 0.7);
		cc += sun_tint * pow(mu, 5.0) * 0.5 * sun_disc;
		col = mix(col, cc, cov * smoothstep(0.0, 0.12, h) * 0.92);
	}
	// sun disc
	if (LIGHT0_ENABLED && sun_disc > 0.0) {
		float ang = acos(clamp(dot(d, LIGHT0_DIRECTION), -1.0, 1.0));
		col += LIGHT0_COLOR * sun_disc * smoothstep(0.024, 0.017, ang) * 4.0;
	}
	// far hills and haze on the horizon
	float az = atan(d.x, d.z);
	float ridge = 0.018 + 0.028 * texture(noise_tex, vec2(az * 0.32, 0.4)).r + 0.012 * texture(noise_tex, vec2(az * 1.3, 0.7)).g;
	vec3 hill = mix(mid_color, ground_color, 0.5);
	col = mix(col, hill, smoothstep(ridge + 0.004, ridge - 0.004, h) * step(-0.01, h));
	col = mix(col, mix(ground_color, mid_color, 0.35), smoothstep(0.0, -0.06, h));
	col = mix(col, mix(mid_color, horizon_color, 0.3 + 0.7 * sunward), (1.0 - smoothstep(0.0, 0.04, abs(h))) * 0.5);
	COLOR = col;
}
