// The carved plaster wall, drawn on the GPU. Shapes are distance fields, so the cut edges
// stay sharp at any zoom, and every highlight and shadow comes from one moving lamp.

const VERT = `#version 300 es
in vec2 a; void main(){ gl_Position = vec4(a,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
out vec4 o;
uniform vec2 R, C, L;
uniform float D, Z, S, RIM;
uniform vec4 B[3];   // centre x, centre y, half width, half height
uniform vec2 Q[3];   // top radius, bottom radius
uniform float K[3];  // 0 solid wall, 1 fully carved
uniform sampler2D H;

float box(vec2 p, vec2 b, vec2 q){
  float r = p.y < 0. ? q.x : q.y;
  vec2 e = abs(p) - b + r;
  return min(max(e.x, e.y), 0.) + length(max(e, 0.)) - r;
}
float relief(vec2 p){ return texture(H, p / 760.).r; }
float sd(vec2 p){
  float d = 1e5;
  for (int i = 0; i < 3; i++) {
    float k = 1. - K[i];
    float rough = (texture(H, p / 210.).r - .5) * 60. * k * step(.001, K[i]);
    d = min(d, box(p - B[i].xy, B[i].zw, Q[i]) + k * (B[i].z + 14.) + rough);
  }
  return d;
}
void main(){
  vec2 s = vec2(gl_FragCoord.x, R.y * D - gl_FragCoord.y) / D;
  vec2 p = (s - C - vec2(S, 0.)) / Z + C;
  float px = 1. / (D * Z);
  float d = sd(p);
  vec2 to = L - p;
  float dist = length(to);
  vec2 l = to / max(dist, 1.) * smoothstep(0., 160., dist);

  // plaster surface
  float e = 1.6;
  vec2 g = vec2(relief(p + vec2(e, 0.)) - relief(p - vec2(e, 0.)), relief(p + vec2(0., e)) - relief(p - vec2(0., e)));
  float lamp = 1. / (1. + pow(dist / 820., 2.));
  float rake = dot(-g, l) * (.2 + .3 * lamp);
  vec3 clay = vec3(.792, .668, .563);
  vec3 wall = clay * (.80 + .27 * lamp + rake) + vec3(.05, .03, .01) * lamp;

  // direction of the nearest cut edge
  vec2 n = vec2(sd(p + vec2(1.5, 0.)) - sd(p - vec2(1.5, 0.)), sd(p + vec2(0., 1.5)) - sd(p - vec2(0., 1.5)));
  n /= max(length(n), 1e-4);
  float face = dot(-n, l);

  float lip = smoothstep(3.2, 0., d) * step(0., d);
  wall += lip * (.16 * dot(n, l) * -1. + .02);

  // the thickness of the wall
  float t = clamp(-d / RIM, 0., 1.);
  vec3 cut = clay * mix(vec3(.60, .49, .40), vec3(1.14, 1.12, 1.09), .5 + .5 * face) * (1. - .22 * t) + rake * .35;

  // shadow the wall throws on the room behind it
  float thrown = smoothstep(-RIM - 30., -RIM + 8., sd(p + l * 22.));
  float ao = smoothstep(-RIM - 16., -RIM, d);
  float sh = clamp(thrown * .56 + ao * .26, 0., .86);

  float inWall = smoothstep(-px, px, d);
  float inCut = smoothstep(-RIM - px, -RIM + px, d);
  vec3 solid = mix(cut, wall, inWall);
  vec4 room = vec4(vec3(.14, .07, .025) * sh, sh);
  o = mix(room, vec4(solid, 1.), inCut);
}`;

export type Niche = { x: number; y: number; w: number; h: number; top: number; bottom: number };
export type WallState = {
  zoom: number;
  shift: number;
  lx: number;
  ly: number;
  carve: [number, number, number];
};

export function createWall(canvas: HTMLCanvasElement, image: HTMLImageElement) {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return null;
  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(prog, sh);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    console.warn("KARW wall shader unavailable", gl.getProgramInfoLog(prog), gl.getAttachedShaders(prog)?.map((s) => gl.getShaderInfoLog(s)).join(" "));
    return null;
  }
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(a);
  gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, image);
  gl.generateMipmap(gl.TEXTURE_2D);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);

  const u = (n: string) => gl.getUniformLocation(prog, n);
  const loc = { R: u("R"), C: u("C"), L: u("L"), D: u("D"), Z: u("Z"), S: u("S"), RIM: u("RIM"), B: u("B"), Q: u("Q"), K: u("K") };

  return {
    resize(w: number, h: number, niches: Niche[], rim: number) {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(loc.R, w, h);
      gl.uniform1f(loc.D, dpr);
      gl.uniform1f(loc.RIM, rim);
      gl.uniform2f(loc.C, niches[0].x + niches[0].w / 2, h);
      gl.uniform4fv(loc.B, niches.flatMap((n) => [n.x + n.w / 2, n.y + n.h / 2, n.w / 2, n.h / 2]));
      gl.uniform2fv(loc.Q, niches.flatMap((n) => [n.top, n.bottom]));
    },
    draw(s: WallState) {
      gl.uniform1f(loc.Z, s.zoom);
      gl.uniform1f(loc.S, s.shift);
      gl.uniform2f(loc.L, s.lx, s.ly);
      gl.uniform1fv(loc.K, s.carve);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
    destroy() {
      gl.getExtension("WEBGL_lose_context");
      gl.deleteProgram(prog);
    },
  };
}
