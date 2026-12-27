/*
 * The Sun up close, for ball.ts. No picture is sharp enough to fly down to, so the graphics chip makes the surface:
 * the map only says which regions are bright, and filaments, spots and grains of boiling gas are worked out for every
 * point, finer ones coming in as they grow bigger than a pixel. Around it are flames and a crown of streamers.
 */
/** How far its light reaches, in its own radii */
export const SUN_REACH = 3;

export const SUN = `
precision highp float;
uniform sampler2D map;
uniform float radius, shown, mapped, pale, time;
uniform vec3 east, side, pole;
varying vec2 at;

float hash(vec3 p) { p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
vec3 hash3(vec3 p) { p = fract(p * vec3(.1031, .103, .0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float noise(vec3 p) {
  vec3 i = floor(p), f = p - i; f = f * f * (3. - 2. * f);
  vec2 o = vec2(0., 1.);
  return mix(mix(mix(hash(i), hash(i + o.yxx), f.x), mix(hash(i + o.xyx), hash(i + o.yyx), f.x), f.y),
             mix(mix(hash(i + o.xxy), hash(i + o.yxy), f.x), mix(hash(i + o.xyy), hash(i + o.yyy), f.x), f.y), f.z);
}
// Bright threads where the noise crosses its middle
float thread(vec3 p) { float n = 1. - abs(2. * noise(p) - 1.); return n * n; }
// Cells of rising gas: bright in the middle, dark along the lanes between them
float grains(vec3 p) {
  vec3 i = floor(p - .5);
  float a = 9., b = 9.;
  for (int x = 0; x < 2; x++) for (int y = 0; y < 2; y++) for (int z = 0; z < 2; z++) {
    vec3 c = i + vec3(float(x), float(y), float(z));
    vec3 r = c + .5 + .42 * sin(time * .5 + 6.2831 * hash3(c)) - p;
    float d = dot(r, r);
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  return smoothstep(-.04, .42, sqrt(b) - sqrt(a));
}
// How much of a pattern this fine can be seen, by the size of a pixel on it
float seen(float scale, float px) { return smoothstep(.55, .16, scale * px); }
vec3 heat(float h) {
  vec3 c = mix(vec3(.3, .03, .0), vec3(.93, .24, .015), smoothstep(0., .38, h));
  c = mix(c, vec3(1., .56, .08), smoothstep(.34, .64, h));
  c = mix(c, vec3(1., .86, .42), smoothstep(.6, .88, h));
  return mix(c, vec3(1., .985, .88), smoothstep(.86, 1.15, h));
}
// A group of spots: x, y, z of its middle and its size
float spot(vec3 b, vec3 c, float size, float ragged) {
  return length(b - normalize(c)) / size + ragged;
}

void main() {
  vec2 p = at / radius;
  float d = length(p), px = 1.1 / radius;
  float ball = smoothstep(1. + px, 1. - px, d);
  vec4 c = vec4(0.);
  if (ball > 0.) {
    vec3 n = vec3(p, sqrt(max(0., 1. - d * d)));
    vec3 skin = vec3(1., .953, .839);
    if (pale < 1.) {
      vec3 b = vec3(dot(n, east), dot(n, side), dot(n, pole));
      // Pixels cover more of the ball towards its edge
      float wide = px / max(.12, n.z);
      vec3 slow = vec3(0., 0., time * .012);
      vec3 bend = vec3(noise(b * 5. + slow), noise(b * 5. + 17. - slow), noise(b * 5. + 41. + slow)) - .5;
      vec3 q = b + bend * .16;
      float m = .5;
      if (mapped > 0.) {
        vec3 t = texture2D(map, vec2(atan(q.y, q.x) / 6.2831853 + .5, .5 - asin(clamp(q.z, -1., 1.)) / 3.14159265)).rgb;
        m = mix(.5, dot(t, vec3(.25, .6, .15)), mapped);
      }
      float cloud = noise(q * 9. + slow * 3.) * .6 + noise(q * 21. - slow * 5.) * .4;
      float h = .2 + m * .5 + (cloud - .5) * .34;
      vec3 r = q + (cloud - .5) * .05;
      h += (thread(r * 13. + slow * 4.) - .35) * .13;
      h += (thread(r * 31. - slow * 8.) - .35) * .13 * seen(31., wide);
      h += (noise(r * 74. + slow * 20.) - .5) * .2 * seen(74., wide);
      // Seen from close by, the gas boils
      float s = seen(95., wide);
      if (s > 0.) h += (grains(b * 95. + bend * 5.) - .62) * .24 * s * (1. - .85 * seen(240., wide));
      s = seen(240., wide);
      if (s > 0.) h += (grains(b * 240. + bend * 9.) - .62) * .24 * s * (1. - .7 * seen(560., wide));
      s = seen(620., wide);
      if (s > 0.) h += (noise(b * 620. + bend * 30. + time * .3) - .5) * .16 * s;
      // Spots, in the two belts where they come
      float ragged = (noise(b * 60.) - .5) * .5 + (noise(b * 170.) - .5) * .3 * seen(170., wide);
      float k = min(min(spot(b, vec3(.93, .1, .3), .052, ragged), spot(b, vec3(.9, .22, .31), .028, ragged)),
                min(spot(b, vec3(-.3, .9, -.27), .046, ragged), spot(b, vec3(-.42, .86, -.25), .024, ragged)));
      k = min(k, min(spot(b, vec3(-.8, -.5, .25), .05, ragged), spot(b, vec3(.35, -.88, -.3), .04, ragged)));
      h += .16 * smoothstep(3.6, 1.2, k);
      h = mix(h, .2 + .12 * thread(b * 90.), smoothstep(1.15, .8, k));
      h = mix(h, -.02, smoothstep(.62, .42, k));
      // Dimmer towards the edge, with a thin hot rim
      h = h * mix(.6, 1.04, pow(n.z, .55)) + .32 * pow(1. - n.z, 6.);
      skin = mix(heat(h), skin, pale);
    }
    c = vec4(skin, 1.) * ball;
  }
  if (ball < 1. && pale < 1.) {
    float up = max(0., d - 1.);
    vec2 way = p / max(d, .001);
    float slow = time * .03;
    vec2 off = way + vec2(3.37, 7.71);
    // Streamers: uneven round the edge, drawn out along the way up
    float ray = noise(vec3(off * 2.3, slow)) * .5 + noise(vec3(off.yx * 5.3 + off * 2.9, up * 1.2 - slow)) * .3 + noise(vec3(off * 13. + off.yx * 7., up * 2. - slow * 2.)) * .2;
    float edge = smoothstep(${SUN_REACH.toFixed(1)} - 1., .2, up);
    float crown = (exp(-up * 1.7) * .36 * pow(ray * 1.75, 2.2) + exp(-up * 7.) * .5) * edge * edge;
    // Flames that rise from the rim and lean over
    float lean = noise(vec3(off * 7., slow * 2.)) - .5;
    vec2 bent = off + vec2(-way.y, way.x) * lean * up * 5.;
    float tall = .015 + .11 * pow(noise(vec3(bent * 5., 3. + slow)), 3.) * 2.;
    float flame = smoothstep(tall, 0., up) * (.35 + .9 * thread(vec3(bent * 24., up * 16. - slow * 9.)));
    vec3 light = vec3(1., .6, .24) * crown + vec3(1., .3, .06) * flame;
    // Too fine a fade for the screen's steps, which would show as rings
    light += (hash(vec3(gl_FragCoord.xy, 1.)) - .5) / 200. * step(.004, crown);
    light = max(light, 0.) * (1. - pale) * (1. - ball);
    c += vec4(light, max(light.r, max(light.g, light.b)) * .75);
  }
  gl_FragColor = c * shown;
}`;
