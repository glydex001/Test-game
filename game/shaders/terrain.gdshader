shader_type spatial;
// Land: grass, dry earth, sand, rock and snow. Vertex colour gives the broad mix (g sand, b dry, a snow);
// rock comes from the real slope per pixel so cliff edges stay crisp.
uniform sampler2D grass_tex : source_color, repeat_enable, filter_linear_mipmap_anisotropic;
uniform sampler2D sand_tex : source_color, repeat_enable, filter_linear_mipmap_anisotropic;
uniform sampler2D noise_tex : repeat_enable, filter_linear_mipmap;
uniform float wet : hint_range(0.0, 1.0) = 0.0;
varying vec3 wpos;
varying vec3 wnrm;

void vertex() {
	wpos = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	wnrm = normalize((MODEL_MATRIX * vec4(NORMAL, 0.0)).xyz);
}

void fragment() {
	vec2 wuv = wpos.xz;
	vec4 n1 = texture(noise_tex, wuv * 0.0037);
	vec4 n2 = texture(noise_tex, wuv * 0.031 + 0.17);
	vec4 n3 = texture(noise_tex, wuv * 0.27);
	float dist = length(VERTEX);
	float far = smoothstep(30.0, 220.0, dist);
	vec3 g_near = texture(grass_tex, wuv * 0.16).rgb;
	vec3 g_far = texture(grass_tex, wuv * 0.021).rgb;
	vec3 grass = mix(g_near, g_far, far * 0.85) * vec3(0.50, 0.58, 0.34);
	// patches of lush, dry and worn grass
	grass = mix(grass, grass * vec3(1.45, 1.22, 0.62), smoothstep(0.38, 0.72, n1.r));
	grass = mix(grass, grass * vec3(0.72, 0.9, 0.8), smoothstep(0.55, 0.8, n1.g) * 0.7);
	grass *= mix(0.7, 1.15, n2.g) * mix(0.88, 1.1, n3.r);
	vec3 dry = mix(vec3(0.36, 0.29, 0.17), vec3(0.56, 0.48, 0.29), n2.r) * mix(0.85, 1.1, n3.g);
	vec3 sand = texture(sand_tex, wuv * 0.09).rgb * mix(0.86, 1.06, n1.g) * vec3(1.0, 0.94, 0.84);
	float strata = texture(noise_tex, vec2(wpos.y * 0.03 + n1.b * 0.5, wuv.x * 0.003 + wuv.y * 0.002)).g;
	vec3 rock = mix(vec3(0.21, 0.20, 0.19), vec3(0.47, 0.43, 0.38), strata) * mix(0.7, 1.2, n3.b) * mix(0.85, 1.1, n2.b);
	float w_dry = clamp(COLOR.b + (n2.b - 0.5) * 0.5, 0.0, 1.0);
	vec3 c = mix(grass, dry, w_dry * 0.8);
	float w_sand = smoothstep(0.35, 0.65, COLOR.g + (n2.r - 0.5) * 0.3);
	c = mix(c, sand, w_sand);
	float slope = 1.0 - normalize(wnrm).y;
	float w_rock = smoothstep(0.17, 0.3, slope + (n3.g - 0.5) * 0.12 + (n2.a - 0.5) * 0.08) * (1.0 - w_sand * 0.7);
	c = mix(c, rock, w_rock);
	float w_snow = smoothstep(0.35, 0.6, COLOR.a + (n3.g - 0.5) * 0.35) * (1.0 - smoothstep(0.42, 0.62, slope));
	c = mix(c, vec3(0.92, 0.94, 0.98), w_snow);
	float shore = (1.0 - smoothstep(0.2, 1.6, wpos.y)) * w_sand;
	c *= mix(1.0, 0.62, shore);
	ALBEDO = c * mix(1.0, 0.72, wet);
	ROUGHNESS = mix(mix(0.95, 0.5, w_snow), 0.3, max(shore, wet * 0.4));
	SPECULAR = 0.25;
	// fine bumps so the ground catches the light
	vec2 e = vec2(0.6, 0.0);
	float h0 = texture(noise_tex, wuv * 0.21).r;
	float hx = texture(noise_tex, (wuv + e.xy) * 0.21).r;
	float hz = texture(noise_tex, (wuv + e.yx) * 0.21).r;
	float bump = mix(0.9, 2.6, w_rock) * (1.0 - far * 0.7);
	vec3 bn = normalize(wnrm + vec3(h0 - hx, 0.0, h0 - hz) * bump);
	NORMAL = normalize((VIEW_MATRIX * vec4(bn, 0.0)).xyz);
}
