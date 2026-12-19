shader_type spatial;
// Generic world-mapped surface for pavements, gravel, concrete: one texture, tint, optional noise break-up.
uniform sampler2D albedo_tex : source_color, repeat_enable, filter_linear_mipmap_anisotropic;
uniform sampler2D noise_tex : repeat_enable, filter_linear_mipmap;
uniform vec3 tint : source_color = vec3(1.0);
uniform float tex_scale = 0.25;
uniform float rough = 0.85;
uniform float variation = 0.25;
uniform float wet : hint_range(0.0, 1.0) = 0.0;
varying vec3 wpos;
varying vec3 wnrm;

void vertex() {
	wpos = (MODEL_MATRIX * vec4(VERTEX, 1.0)).xyz;
	wnrm = normalize((MODEL_MATRIX * vec4(NORMAL, 0.0)).xyz);
}

void fragment() {
	vec3 an = abs(wnrm);
	vec2 uv = an.y > 0.6 ? wpos.xz : (an.x > an.z ? wpos.zy : wpos.xy);
	vec3 c = texture(albedo_tex, uv * tex_scale).rgb;
	float n = texture(noise_tex, wpos.xz * 0.02).r;
	c *= mix(1.0 - variation, 1.0 + variation * 0.6, n);
	ALBEDO = c * tint * mix(1.0, 0.6, wet);
	ROUGHNESS = mix(rough, 0.25, wet * 0.7);
	SPECULAR = 0.4;
}
