/** AgX tone mapping keeps bright things from burning out but leaves them pale: some depth and colour put back (GLSL) */
export const PUNCH = `gl_FragColor.rgb = pow(max(gl_FragColor.rgb, 0.), vec3(1.22));
  gl_FragColor.rgb = max(mix(vec3(dot(gl_FragColor.rgb, vec3(.2126, .7152, .0722))), gl_FragColor.rgb, 1.22), 0.);`
