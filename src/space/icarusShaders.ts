/*
 * What the film of Icarus is drawn with (icarusScene.ts). Light is kept as strong as it is (HDR) until the last step,
 * which exposes it like a camera. Places are in screen points from the middle, up is up, towards us is forward, and we
 * stand EYE points in front of the middle.
 */
export const EYE = 1100;

const HEAD = `#version 300 es
precision highp float;
precision highp sampler2D;
`;
const HASH = `
float hash(vec2 p) { vec3 q = fract(p.xyx * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float noise(vec2 p) { vec2 i = floor(p), f = p - i; f = f * f * (3. - 2. * f);
  return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x), mix(hash(i + vec2(0., 1.)), hash(i + vec2(1., 1.)), f.x), f.y); }
`;
const LENS = `
uniform vec2 screen;
vec4 lens(vec3 p) { float w = ${EYE}. - p.z; return vec4(p.xy * ${EYE}. / screen, (w * 4020. - 160000.) / 3980., w); }
`;

/** The whole screen: \`uv\` across it, \`at\` in points */
export const SCREEN_V = `${HEAD}
layout(location = 0) in vec2 corner;
uniform vec2 screen;
out vec2 uv, at;
void main() { uv = corner * .5 + .5; at = corner * screen; gl_Position = vec4(corner, 0., 1.); }`;

/** The same for the Sun's own shader, which is of the older kind */
export const SUN_V = `
attribute vec2 corner;
uniform vec2 screen, middle;
varying vec2 at;
void main() { at = corner * screen - middle; gl_Position = vec4(corner, 0., 1.); }`;

export const BODY_V = `${HEAD}${LENS}
layout(location = 0) in vec4 point;   // place, and what it is: 0 skin, 1 cloth, 2 hair
layout(location = 1) in vec4 normal;
layout(location = 2) in uvec4 bone;
layout(location = 3) in vec4 weight;
uniform mat4 bones[53];
uniform mat3 turn;
uniform vec3 place, wind;
uniform float reach, size, time;
out vec3 n, spot, own;
flat out float part;
void main() {
  vec3 p = point.xyz * reach;
  part = floor(point.w * 32767. + .5);
  mat4 m = bones[bone.x] * weight.x + bones[bone.y] * weight.y + bones[bone.z] * weight.z + bones[bone.w] * weight.w;
  own = p;
  vec3 q = (m * vec4(p, 1.)).xyz;
  vec3 k = mat3(m) * normal.xyz;
  if (part == 1.) {
    // The cloth streams and snaps in the wind, more towards its hem
    float low = clamp((.1 - p.y) / .5, 0., 1.);
    float round = atan(p.x, p.z);
    float wave = sin(round * 5. + p.y * 12. + time * 7.) * .5 + sin(round * 3. - p.y * 9. - time * 5.1) * .5;
    q += k * (wave * .035 + .015) * low + wind * low * low * (.8 + .4 * wave);
    k = normalize(k + vec3(cos(round), 0., -sin(round)) * cos(round * 5. + p.y * 12. + time * 7.) * .9 * low);
  }
  n = turn * k;
  spot = turn * q * size + place;
  gl_Position = lens(spot);
}`;
export const BODY_F = `${HEAD}${HASH}
in vec3 n, spot, own;
flat in float part;
uniform vec3 sun;       // where it is, and how strong
uniform float power, glow, molten;
layout(location = 0) out vec4 c;
void main() {
  vec3 v = normalize(vec3(0., 0., ${EYE}.) - spot);
  // Nothing of him shows through the cloth
  if (part < .5 && own.y > -.12 && own.y < .1 && abs(own.x) < .24) discard;
  vec3 k = normalize(n);
  if (dot(k, v) < 0.) k = -k;
  float nv = max(dot(k, v), 0.);
  vec3 to = normalize(sun - spot);
  // The Sun is behind him: it reaches round his edges, and what comes back from the sky just tells his muscles
  float side = dot(k, to);
  float rim = pow(1. - nv, 3.) * smoothstep(-.35, .5, side);
  float skim = pow(max(0., side + .12), 1.6);
  float sky = .5 + .5 * k.y;
  vec3 skin = part < .5 ? vec3(.62, .33, .19) : part < 1.5 ? vec3(.8, .66, .47) : vec3(.2, .09, .04);
  vec3 col = skin * (vec3(.06, .03, .024) * (.2 + sky) + vec3(.09, .035, .012) * pow(1. - nv, 1.5));
  col += skin * vec3(1., .5, .2) * skim * power * .5;
  col += vec3(1., .62, .27) * rim * power * 2.4;
  // Light comes through cloth, and through hair at its edge
  if (part > .5 && part < 1.5) col += vec3(.9, .33, .08) * power * .07 * (.35 + .65 * nv) * (.5 + .5 * noise(own.xy * vec2(60., 9.)));
  if (part > 1.5) col += vec3(1., .42, .12) * power * .3 * pow(1. - nv, 1.5);
  // The harness, and later the glow of what burns on his arms
  float strap = min(abs(own.x * .8 - (own.y - .27) * .55), abs(own.x * .8 + (own.y - .27) * .55));
  if (part < .5 && own.y > .02 && own.y < .52 && abs(own.x) < .19) col = mix(vec3(.004) + vec3(1., .5, .2) * rim * power, col, smoothstep(.011, .016, strap));
  col += skin * vec3(1., .3, .05) * glow * smoothstep(.12, .6, abs(own.x)) * (.4 + .6 * max(0., k.y));
  c = vec4(col, 1.);
}`;

/** Feathers, all of them at once: each a strip that bends */
export const FEATHER_V = `${HEAD}${LENS}
layout(location = 0) in vec2 corner;
layout(location = 1) in vec3 foot;
layout(location = 2) in vec3 across;
layout(location = 3) in vec3 along;    // as long as the feather
layout(location = 4) in vec4 ways;     // kind, bend, how far burnt, luck
layout(location = 5) in vec2 light;    // how much lies over it, how hot its foot is
out vec2 uv, own;
out vec3 spot;
flat out vec4 way;
flat out vec2 lit;
void main() {
  float up = corner.y;
  float tall = length(along);
  vec3 out_ = cross(across, along / tall);
  float wide = light.x < 0. ? .14 : .085;   // the loose ones are broader, to be seen
  vec3 p = foot + across * corner.x * tall * wide + along * up;
  p += out_ * tall * (ways.y * up * up - .035 * corner.x * corner.x);
  p += across * tall * .1 * up * up;
  own = vec2(corner.x, up);
  uv = vec2((ways.x + corner.x * .5 + .5) / 3., 1. - mix(.17, 1., up));
  spot = p;
  way = ways;
  lit = light;
  gl_Position = lens(p);
}`;
export const FEATHER_F = `${HEAD}${HASH}
in vec2 uv, own;
in vec3 spot;
flat in vec4 way;
flat in vec2 lit;
uniform sampler2D map;
uniform vec3 sun;
uniform float power, radius, time;
layout(location = 0) out vec4 c;
void main() {
  vec4 t = texture(map, uv);
  // Sharp at every size: the edge is where it is half there
  float a = clamp((t.a - .5) / max(fwidth(t.a), .02) + .5, 0., 1.);
  if (a < .05) discard;
  vec3 skin = t.rgb / max(t.a, .01);
  float vane = dot(skin, vec3(.34));
  // Fire eats it from the tip and the edges in
  float rough = noise(uv * vec2(50., 16.) + way.w * 91.) * .5 + noise(uv * vec2(170., 60.) + way.w * 37.) * .3 + noise(uv * vec2(500., 170.)) * .2;
  float left = (1. - own.y) * .78 + (1. - abs(own.x)) * .14 + rough * .34 - way.z * 1.32 + .06;
  if (way.z > 0. && left < 0.) discard;
  vec3 to = sun - spot;
  float far = length(to.xy * ${EYE}. / (${EYE}. - spot.z)) / radius;
  // Seen against the Sun a vane is stained glass: gold where it is one feather thick, dark where many lie together
  float thin = smoothstep(.05, .95, own.y) * (1. - lit.x);
  float barb = .55 + .75 * smoothstep(.35, .75, vane);
  barb *= (.91 + .09 * sin(own.y * 190. - abs(own.x) * 26. + way.w * 9.)) * mix(.4, 1., smoothstep(.015, .06, abs(own.x)));
  float near_ = .16 + 1.25 * exp(-far * .85);
  vec3 col = mix(vec3(.75, .15, .02), vec3(1., .56, .2), thin) * barb * power * near_ * (.045 + .5 * thin * thin);
  col += vec3(1., .7, .38) * pow(abs(own.x), 9.) * power * .3 * near_;
  col += vec3(.02, .009, .006) * vane;
  // The wax at its foot, melting
  col += mix(vec3(1., .22, .02), vec3(1., .7, .3), lit.y) * lit.y * lit.y * exp(-own.y * 7.) * 5.;
  if (way.z > 0.) {
    col *= mix(.05, 1., smoothstep(.02, .3, left));
    float flick = .7 + .6 * noise(uv * 60. + time * 9.);
    col += vec3(1., .2, .02) * smoothstep(.2, .0, left) * 2.6 * flick + vec3(1., .62, .22) * smoothstep(.05, .0, left) * 11. * flick;
  }
  c = vec4(col, 1.) * a;
}`;

/** Embers, dust and drops: each knows where and when it was born, the rest follows */
export const EMBER_V = `${HEAD}${LENS}
layout(location = 0) in vec2 corner;
layout(location = 1) in vec4 born;     // place, moment
layout(location = 2) in vec4 luck;
layout(location = 3) in float kind;    // 0 ember, 1 dust in the light, 2 molten wax
uniform float time, unit;
uniform vec3 sun;
out vec2 own;
out vec3 col;
flat out float soft;
float wave(float a) { return sin(a) + .5 * sin(a * 2.3 + 1.7); }
vec3 at(float a) {
  vec3 p = born.xyz;
  if (kind > 1.5) return p + vec3((luck.x - .5) * 30. * a, 14. * a - 330. * a * a, 40. * a * luck.y) * unit;
  vec2 out_ = normalize(p.xy - sun.xy + vec2(.01, .02));
  float push = kind > .5 ? .4 : 1.;
  // The light itself seems to blow them: outwards, and at us
  p.xy += out_ * unit * push * (34. * a + 52. * luck.x * a * a);
  p.z += unit * push * (30. * a + (40. + 250. * luck.y * luck.y) * a * a);
  float s = 6.28 * luck.z;
  vec3 curl = vec3(wave(p.y / unit * .021 + a * 1.9 + s) + wave(a * 3.1 + s * 3.), wave(p.x / unit * .023 - a * 1.7 + s * 2.) + wave(a * 2.7 + s), wave(a * 2.2 + s * 5.));
  return p + curl * unit * (3. + 15. * min(a, 1.6)) * push;
}
void main() {
  float life = kind > 1.5 ? 1.6 : kind > .5 ? 5. : 1. + 2.9 * luck.w * luck.w;
  float a = time - born.w;
  if (kind > .5 && kind < 1.5) a = mod(a, life);
  gl_Position = vec4(2., 2., 2., 1.);
  own = corner; col = vec3(0.); soft = 0.;
  if (a <= 0. || a >= life) return;
  float q = a / life;
  vec3 p = at(a), was = at(max(0., a - .028));
  if (p.z > ${EYE - 70}.) return;
  float near_ = ${EYE}. / (${EYE}. - p.z);
  vec2 here = p.xy * near_, there = was.xy * ${EYE}. / (${EYE}. - was.z);
  vec2 way = here - there;
  float run = min(length(way), 60.);
  way = run > .01 ? normalize(way) : vec2(0., 1.);
  float big = (kind > 1.5 ? 1. + 1.5 * luck.w : kind > .5 ? .55 + .7 * luck.x : .65 + 1.7 * pow(luck.x, 3.)) * unit * near_;
  // Too near to be sharp
  soft = clamp((near_ - 1.9) / 2.2, 0., 1.);
  float wide = big * (1. + soft * 2.2) + .6;
  vec2 spot = here + (vec2(-way.y, way.x) * corner.x * wide + way * (corner.y * (wide + run * .5) - run * .5));
  gl_Position = vec4(spot / screen, 0., 1.);
  float heat = kind > 1.5 ? .75 : (1. - q) * (.75 + .5 * luck.z);
  vec3 fire = mix(vec3(1., .1, .01), vec3(1., .42, .08), smoothstep(.1, .5, heat));
  fire = mix(fire, vec3(1., .8, .45), smoothstep(.5, 1., heat));
  float blink = kind < .5 ? .65 + .35 * sin(time * (18. + 30. * luck.y) + luck.z * 40.) : 1.;
  float fade = smoothstep(0., .06, q) * smoothstep(1., .55, q) * blink;
  float much = kind > 1.5 ? 1.8 : kind > .5 ? .5 * exp(-length(here - sun.xy) / (150. * unit)) : 3.1 * heat * clamp(unit * .8, .3, 1.);   // as many of them on a small screen, so each is fainter
  col = fire * much * fade / (1. + soft * 9.) * (big / wide + .15);
}`;
export const EMBER_F = `${HEAD}
in vec2 own;
in vec3 col;
flat in float soft;
layout(location = 0) out vec4 c;
void main() {
  float d = length(own);
  float dot_ = mix(exp(-d * d * 3.6), smoothstep(1., .8, d) * (.7 + .3 * d), soft);
  c = vec4(col * dot_ * step(d, 1.), 0.);
}`;

/** The Sun and its crown in a black sky, with him in front */
export const STAGE_F = `${HEAD}${HASH}
in vec2 uv, at;
uniform sampler2D sunlight, him;
uniform vec2 middle;
uniform float radius, power, time, crown;
layout(location = 0) out vec4 c;
void main() {
  vec3 s = texture(sunlight, uv).rgb;
  vec2 p = (at - middle) / radius;
  float d = max(length(p), .001), up = max(0., d - 1.);
  // White hot, its grain only just seen, deepening to gold at the edge
  float hot = dot(s, vec3(.3, .5, .2));
  vec3 light = mix(vec3(1., .3, .05), vec3(1., .74, .42), smoothstep(.3, .8, hot)) * hot * hot * power * 1.6;
  // The great crown: streamers that reach across the sky and slowly breathe
  float round = atan(p.y, p.x);
  vec2 way = p / d;
  float r = noise(way * 2.6 + vec2(time * .03, 3.)) * .55 + noise(way * 7. + vec2(7., -time * .05) + up * .15) * .3 + noise(way * 21. + up * .3) * .15;
  float fine = noise(vec2(round * 38., d * .9 - time * .12)) * noise(vec2(round * 91. + 4., d * .5));
  float ray = pow(r * 1.55, 3.4) * (.75 + .9 * fine);
  float out_ = smoothstep(.985, 1.03, d);
  light += vec3(1., .56, .26) * ray * exp(-up * 1.5) * .3 * power * crown * out_;
  light += vec3(1., .46, .17) * (exp(-up * 6.) * .27 + exp(-up * 1.5) * .035) * power * crown * out_;
  light += vec3(.022, .009, .009) * exp(-up * .4) * crown;
  vec4 h = texture(him, uv);
  c = vec4(light * (1. - h.a) + h.rgb, 1.);
}`;

/** What is bright enough to throw shafts: the Sun where he does not cover it */
export const BRIGHT_F = `${HEAD}
in vec2 uv, at;
uniform sampler2D stage, him;
uniform vec2 middle;
uniform float radius;
layout(location = 0) out vec4 c;
void main() {
  vec3 s = texture(stage, uv).rgb * (1. - texture(him, uv).a);
  float d = length(at - middle) / radius;
  c = vec4(min(s, 6.) * smoothstep(1.14, 1., d), 1.);
}`;
/** Smeared away from the Sun, three times over, each time finer */
export const SHAFT_F = `${HEAD}
in vec2 uv;
uniform sampler2D from;
uniform vec2 sun;
uniform float step_;
layout(location = 0) out vec4 c;
void main() {
  vec2 d = (sun - uv) * step_;
  vec3 s = vec3(0.);
  float all = 0.;
  for (int i = 0; i < 8; i++) { float w = exp(-3.2 * float(i) * step_); s += texture(from, uv + d * float(i)).rgb * w; all += w; }
  c = vec4(s / all, 1.);
}`;
export const DOWN_F = `${HEAD}
in vec2 uv;
uniform sampler2D from;
uniform vec2 dot_;
layout(location = 0) out vec4 c;
void main() {
  vec3 s = texture(from, uv).rgb * 4.;
  s += texture(from, uv + dot_).rgb + texture(from, uv - dot_).rgb + texture(from, uv + vec2(dot_.x, -dot_.y)).rgb + texture(from, uv + vec2(-dot_.x, dot_.y)).rgb;
  c = vec4(min(s / 8., 30.), 1.);
}`;
export const UP_F = `${HEAD}
in vec2 uv;
uniform sampler2D from, over;
uniform vec2 dot_;
uniform float much;
layout(location = 0) out vec4 c;
void main() {
  vec3 s = vec3(0.);
  s += texture(from, uv + vec2(-2., 0.) * dot_).rgb + texture(from, uv + vec2(2., 0.) * dot_).rgb + texture(from, uv + vec2(0., 2.) * dot_).rgb + texture(from, uv + vec2(0., -2.) * dot_).rgb;
  s += 2. * (texture(from, uv + dot_).rgb + texture(from, uv - dot_).rgb + texture(from, uv + vec2(dot_.x, -dot_.y)).rgb + texture(from, uv + vec2(-dot_.x, dot_.y)).rgb);
  c = vec4(texture(over, uv).rgb + s / 12. * much, 1.);
}`;
/** The camera: light gathered, exposed and printed on film. \`cover\` is how much of the old picture is gone */
export const FILM_F = `${HEAD}${HASH}
in vec2 uv, at;
uniform sampler2D stage, shafts, bloom, him;
uniform vec2 screen;
uniform float expose, shaft, time, cover, white;
layout(location = 0) out vec4 c;
vec3 film(vec3 x) { return clamp((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14), 0., 1.); }
void main() {
  vec2 q = uv - .5;
  vec2 split = q * dot(q, q) * .006;
  vec3 s = vec3(texture(stage, uv + split).r, texture(stage, uv).g, texture(stage, uv - split).b);
  s += texture(shafts, uv).rgb * vec3(1., .62, .32) * shaft;
  s += texture(bloom, uv).rgb * .16;
  s *= expose * (1. - .5 * smoothstep(.35, 1.1, length(at) / length(screen)));
  s += white * vec3(1., .95, .85) * 6.;
  // What is far too bright goes white, as it does on film
  float much = max(s.r, max(s.g, s.b));
  s = mix(s, vec3(much), .8 * smoothstep(.9, 7., much));
  vec3 p = film(s);
  p = mix(p, p * p * (3. - 2. * p), .25);
  p += (hash(gl_FragCoord.xy + fract(time) * 311.) - .5) * .035 * (1. - .6 * p.g);
  float a = max(cover, texture(him, uv).a);
  c = vec4(clamp(p, 0., 1.) * a, a);
}`;
