// Draws a black hole's accretion disk on the GPU with WebGL 2, one pixel at a time, with the same
// steps as the slower drawing on the CPU in relativistic_flight.ts (see drawDisk there): each pixel
// is turned into a point in the rest frame, and colored by the gas orbiting there: its temperature,
// its heat and density (from the disk's DiskField, kept on the GPU as a texture and sent again each
// frame), its Doppler shift from the ship's motion and its own orbit, and its gravitational redshift.

import { DiskField } from "./disk_field";

/** At most this many masses can shift the disk's light by their gravity; with more, `draw` refuses. */
export const DISK_MAX_MASSES = 16;

/** A mass whose gravity shifts light, at (x, y) from the ship in the rest frame, with radius r. */
export interface DiskMass {
  x: number;
  y: number;
  r: number;
  GM: number;
}

/** What a frame of one disk needs to know about the view, the ship, and the black hole. */
export interface DiskFrame {
  /** Size of the picture in CSS pixels, device pixels per CSS pixel, and CSS pixels per world unit. */
  width: number;
  height: number;
  dpr: number;
  scale: number;
  /** The box on screen, in CSS pixels, that holds the disk. */
  x0: number;
  y0: number;
  x1: number;
  y1: number;
  /** The unit vector along the ship's velocity, and the Lorentz contraction factor along it (1/γ, or
   *  1 with the contraction turned off). */
  dirX: number;
  dirY: number;
  k: number;
  /** The black hole, from the ship, in the rest frame; its Schwarzschild radius and GM; and the
   *  speed of light. */
  holeX: number;
  holeY: number;
  rs: number;
  GM: number;
  c: number;
  /** The disk's inner and outer radii, in Schwarzschild radii (its gas can be stirred past them, as
   *  far as its DiskField reaches), the light given off per area at its brightest radius (see
   *  diskBrightness in relativistic_flight.ts), and the fastest its gas orbits, as a fraction of c. */
  inner: number;
  outer: number;
  peakEmission: number;
  maxBeta: number;
  /** Doppler shift: whether colors shift, the ship's γ, and its velocity as a fraction of c. */
  doppler: boolean;
  gamma: number;
  betaX: number;
  betaY: number;
  /** Gravitational redshift: whether gravity is on, the masses, and the metric factor at the ship. */
  gravity: boolean;
  masses: DiskMass[];
  fShip: number;
}

const VERTEX_SHADER = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform sampler2D uField;
uniform sampler2D uOffsets;
uniform sampler2D uBlackbody;
uniform vec2 uCanvas;
uniform float uDpr;
uniform float uScale;
uniform vec2 uDir;
uniform float uStretch;
uniform vec2 uHole;
uniform float uRs;
uniform float uGM;
uniform float uC;
uniform float uInner;
uniform float uOuter;
uniform float uPeak;
uniform float uMaxBeta;
uniform float uEdge;
// The disk's grid: its inner and outer radii, in Schwarzschild radii, and its rows and columns.
uniform vec2 uGridR;
uniform vec2 uGridN;
uniform float uDoppler;
uniform float uGamma;
uniform vec2 uBeta;
uniform float uGravity;
uniform int uMassCount;
uniform vec4 uMasses[${DISK_MAX_MASSES}];
uniform float uFShip;
// The blackbody table: log of its lowest and highest temperatures, and its number of steps.
uniform vec3 uBB;
out vec4 outColor;

const float TAU = 6.283185307179586;

float emission(float r) {
  return pow(r, -3.0) * (1.0 - sqrt(uInner / r));
}

// diskGas in relativistic_flight.ts: the undisturbed amount of gas at r.
float diskGas(float r) {
  if (r <= uInner || r >= uOuter) return 0.0;
  float innerFade = min(1.0, (r - uInner) / uEdge);
  float outerFade = min(1.0, (uOuter - r) / 1.5);
  return innerFade * outerFade * outerFade;
}

// diskBrightness in relativistic_flight.ts: how brightly each unit of gas glows at r.
float diskBrightness(float r) {
  return 0.2 + 0.8 * emission(max(uInner, r)) / uPeak;
}

// One row of the grid at physical angle a: its material angle is a plus the row's offset, and its
// stored heat and density change are multiplied by the row's factors (DiskField.heatScale, densScale).
vec2 fieldRow(float row, float a) {
  vec4 o = texelFetch(uOffsets, ivec2(int(row), 0), 0);
  float y = (a + o.r) / (TAU / uGridN.y);
  return textureLod(uField, vec2((y + 0.5) / uGridN.y, (row + 0.5) / uGridN.x), 0.0).rg * o.gb;
}

// DiskField.sample: the heat and density change at radius r and angle a.
vec2 fieldAt(float r, float a) {
  if (r < uGridR.x || r > uGridR.y) return vec2(0.0);
  float dr = (uGridR.y - uGridR.x) / uGridN.x;
  float x = clamp((r - uGridR.x) / dr - 0.5, 0.0, uGridN.x - 1.0);
  float i = min(uGridN.x - 2.0, floor(x));
  float fr = x - i;
  return fieldRow(i, a) * (1.0 - fr) + fieldRow(i + 1.0, a) * fr;
}

// R.metricFactor at p, from the ship, in the rest frame.
float metricFactor(vec2 p) {
  float sum = 0.0;
  for (int k = 0; k < ${DISK_MAX_MASSES}; k++) {
    if (k >= uMassCount) break;
    vec4 m = uMasses[k];
    sum += m.w / max(length(p - m.xy), m.z);
  }
  return max(1e-4, 1.0 - sum);
}

float toneMap(float x) {
  const float knee = 0.6;
  if (x <= knee) return x;
  float room = 1.0 - knee;
  return knee + room * (1.0 - exp(-(x - knee) / room));
}

void main() {
  // The pixel's offset from the ship in the ship's frame, and then in the rest frame.
  vec2 css = vec2(gl_FragCoord.x, uCanvas.y - gl_FragCoord.y) / uDpr;
  vec2 s = (css - 0.5 * uCanvas / uDpr) / uScale;
  vec2 rest = s + dot(s, uDir) * uStretch * uDir;
  vec2 g = rest - uHole;
  float r = length(g) / uRs;
  if (r <= uGridR.x || r >= uGridR.y) {
    outColor = vec4(0.0);
    return;
  }
  float a = atan(g.y, g.x);
  // Gas stirred past the edges of the disk glows there too.
  vec2 gas = fieldAt(r, a);
  float undisturbed = diskGas(r);
  float glow = diskBrightness(r) * max(0.0, undisturbed + gas.y);
  // Heated gas glows as brightly as the body of the disk would there, even where the ship pushed
  // the gas aside, so a hot wake shows as a bright streak rather than a dark gap.
  float heatGlow = diskBrightness(r) * max(undisturbed, undisturbed + gas.y);
  if (glow <= 0.0 && (heatGlow <= 0.0 || gas.x <= 0.0)) {
    outColor = vec4(0.0);
    return;
  }
  // Orbital speed of the gas, measured by an observer at rest there (diskBeta).
  float beta = min(uMaxBeta, sqrt(uGM / ((r - 1.0) * uRs)) / uC);
  float heat = 1.0 - exp(-max(0.0, gas.x));
  float f = pow(r / uInner, -0.75);
  float T = 7500.0 * f * (1.0 + 1.6 * heat);
  // View.dopplerFactor for gas orbiting with velocity beta·c·(sin a, −cos a).
  float D = 1.0;
  float dist = length(rest);
  if (uDoppler > 0.5 && dist > 0.0) {
    vec2 n = rest / dist;
    vec2 gasBeta = beta * vec2(sin(a), -cos(a));
    float gs = 1.0 / sqrt(1.0 - beta * beta);
    D = uGamma * (1.0 + dot(uBeta, n)) / (gs * (1.0 + dot(gasBeta, n)));
    if (uGravity > 0.5) D *= sqrt(metricFactor(rest) / uFShip);
  }
  // smoothShiftedLight with blackbody colors.
  float x = clamp((log(max(T * D, 300.0)) - uBB.x) / (uBB.y - uBB.x) * uBB.z, 0.0, uBB.z);
  vec3 rgb = texture(uBlackbody, vec2((x + 0.5) / (uBB.z + 1.0), 0.5)).rgb;
  float bright = min(1.0, max(0.07, pow(min(D, 1.0), 3.0)));
  float light = 0.8 * (glow + 1.8 * heat * min(1.0, heatGlow * 4.0)) * bright;
  // Light too bright to show turns the color toward white.
  float white = min(0.7, 0.5 * max(0.0, light - 1.0));
  rgb += (1.0 - rgb) * white;
  float alpha = toneMap(light);
  outColor = vec4(rgb * alpha, alpha);
}
`;

/** Draws accretion disks with WebGL 2. Use `create`, which gives null where WebGL 2 isn't available. */
export class DiskRenderer {
  readonly canvas: HTMLCanvasElement;
  private readonly gl: WebGL2RenderingContext;
  private readonly program: WebGLProgram;
  private readonly uniforms = new Map<string, WebGLUniformLocation | null>();
  private readonly blackbodyTex: WebGLTexture;
  private readonly offsetsTex: WebGLTexture;
  /** Each disk's grid texture, and the scratch space its values are sent from. */
  private readonly fields = new WeakMap<DiskField, { tex: WebGLTexture; scratch: Float32Array }>();
  private readonly offsetsScratch: Float32Array[] = [];
  private readonly massData = new Float32Array(DISK_MAX_MASSES * 4);
  /** Set when the GPU takes the context away; from then on, `draw` does nothing. */
  lost = false;

  /** `blackbody` holds the color (0–255 per channel) of a blackbody at each of `steps` + 1
   *  temperatures spaced evenly in log T from e^logMin to e^logMax. */
  static create(blackbody: [number, number, number][], logMin: number, logMax: number): DiskRenderer | null {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: false, depth: false });
      if (!gl) return null;
      return new DiskRenderer(canvas, gl, blackbody, logMin, logMax);
    } catch {
      return null;
    }
  }

  private readonly steps: number;

  private constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, blackbody: [number, number, number][],
                      private readonly logMin: number, private readonly logMax: number) {
    this.canvas = canvas;
    this.steps = blackbody.length - 1;
    this.gl = gl;
    canvas.addEventListener("webglcontextlost", () => { this.lost = true; });
    const compile = (type: number, source: string) => {
      const shader = gl.createShader(type)!;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(shader) ?? "shader");
      return shader;
    };
    const program = gl.createProgram()!;
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERTEX_SHADER));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program) ?? "program");
    this.program = program;
    gl.useProgram(program);
    // One triangle that covers the whole picture.
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    const rgba = new Uint8Array(blackbody.length * 4);
    blackbody.forEach(([r, g, b], i) => rgba.set([r, g, b, 255], 4 * i));
    this.blackbodyTex = this.texture(gl.LINEAR, gl.CLAMP_TO_EDGE);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, blackbody.length, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, rgba);
    this.offsetsTex = this.texture(gl.NEAREST, gl.CLAMP_TO_EDGE);
  }

  /** A new texture, bound, with the given filtering, and wrapping across (S) as given. */
  private texture(filter: number, wrapS: number): WebGLTexture {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrapS);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    return tex;
  }

  /**
   * Sends a disk's grid: its rows are radii, and its columns, which wrap around, material angles.
   * Only the rows that changed since it was last sent are sent again, in runs of neighboring rows.
   */
  private sendField(field: DiskField): WebGLTexture {
    const gl = this.gl;
    let entry = this.fields.get(field);
    const fresh = !entry;
    if (!entry) {
      const tex = this.texture(gl.LINEAR, gl.REPEAT);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, field.nphi, field.nr, 0, gl.RG, gl.HALF_FLOAT, null);
      entry = { tex, scratch: new Float32Array(field.nr * field.nphi * 2) };
      this.fields.set(field, entry);
    }
    const out = entry.scratch;
    const w = field.nphi;
    gl.bindTexture(gl.TEXTURE_2D, entry.tex);
    let i = 0;
    while (i < field.nr) {
      if (!fresh && !field.dirty[i]) {
        i++;
        continue;
      }
      const i0 = i;
      while (i < field.nr && (fresh || field.dirty[i])) i++;
      for (let n = i0 * w; n < i * w; n++) {
        out[2 * n] = field.heat[n];
        out[2 * n + 1] = field.dens[n];
      }
      gl.texSubImage2D(gl.TEXTURE_2D, 0, 0, i0, w, i - i0, gl.RG, gl.FLOAT, out.subarray(2 * i0 * w, 2 * i * w));
    }
    field.clearDirty();
    return entry.tex;
  }

  private set1(name: string, value: number): void {
    this.gl.uniform1f(this.location(name), value);
  }

  private set2(name: string, x: number, y: number): void {
    this.gl.uniform2f(this.location(name), x, y);
  }

  private location(name: string): WebGLUniformLocation | null {
    if (!this.uniforms.has(name)) this.uniforms.set(name, this.gl.getUniformLocation(this.program, name));
    return this.uniforms.get(name)!;
  }

  /**
   * Draws a disk on `canvas`, which is the size of the whole picture, inside the disk's box, and
   * clears the rest of the box; false if it couldn't. `field` is the disk's gas, read with each row's
   * material-angle offset in `offsets` (see DiskField.sample). Copy the box to the picture before
   * drawing the next disk.
   */
  draw(field: DiskField, offsets: ArrayLike<number>, f: DiskFrame): boolean {
    const gl = this.gl;
    if (this.lost || gl.isContextLost()) {
      this.lost = true;
      return false;
    }
    if (f.gravity && f.masses.length > DISK_MAX_MASSES) return false;
    const pw = Math.max(1, Math.round(f.width * f.dpr));
    const ph = Math.max(1, Math.round(f.height * f.dpr));
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      this.canvas.width = pw;
      this.canvas.height = ph;
    }
    const dpr = pw / f.width;
    const fieldTex = this.sendField(field);
    // Each row's offset and its factors for the stored heat and density change.
    let offs = this.offsetsScratch[field.nr];
    if (!offs) offs = this.offsetsScratch[field.nr] = new Float32Array(4 * field.nr);
    for (let i = 0; i < field.nr; i++) {
      offs[4 * i] = offsets[i];
      offs[4 * i + 1] = field.heatScale[i];
      offs[4 * i + 2] = field.densScale[i];
    }
    gl.bindTexture(gl.TEXTURE_2D, this.offsetsTex);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA32F, field.nr, 1, 0, gl.RGBA, gl.FLOAT, offs);
    gl.viewport(0, 0, pw, ph);
    // Only the disk's box is drawn. WebGL counts rows from the bottom.
    const bx0 = Math.max(0, Math.floor(f.x0 * dpr));
    const bx1 = Math.min(pw, Math.ceil(f.x1 * dpr));
    const by0 = Math.max(0, Math.floor(f.y0 * dpr));
    const by1 = Math.min(ph, Math.ceil(f.y1 * dpr));
    if (bx1 <= bx0 || by1 <= by0) return true;
    gl.enable(gl.SCISSOR_TEST);
    gl.scissor(bx0, ph - by1, bx1 - bx0, by1 - by0);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.useProgram(this.program);
    const textures: [string, WebGLTexture][] = [["uField", fieldTex], ["uOffsets", this.offsetsTex], ["uBlackbody", this.blackbodyTex]];
    textures.forEach(([name, tex], unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(this.location(name), unit);
    });
    this.set2("uCanvas", pw, ph);
    this.set1("uDpr", dpr);
    this.set1("uScale", f.scale);
    this.set2("uDir", f.dirX, f.dirY);
    this.set1("uStretch", 1 / f.k - 1);
    this.set2("uHole", f.holeX, f.holeY);
    this.set1("uRs", f.rs);
    this.set1("uGM", f.GM);
    this.set1("uC", f.c);
    this.set1("uInner", f.inner);
    this.set1("uOuter", f.outer);
    this.set1("uPeak", f.peakEmission);
    this.set1("uMaxBeta", f.maxBeta);
    // The inner edge fades over at least about two pixels, so it shows no stair steps.
    this.set1("uEdge", Math.max(0.25, 2 / (dpr * f.scale * f.rs)));
    this.set2("uGridR", field.rIn, field.rOut);
    this.set2("uGridN", field.nr, field.nphi);
    this.set1("uDoppler", f.doppler ? 1 : 0);
    this.set1("uGamma", f.gamma);
    this.set2("uBeta", f.betaX, f.betaY);
    this.set1("uGravity", f.gravity ? 1 : 0);
    const count = f.gravity ? f.masses.length : 0;
    f.masses.slice(0, count).forEach((m, k) => this.massData.set([m.x, m.y, m.r, (2 * m.GM) / (f.c * f.c)], 4 * k));
    gl.uniform1i(this.location("uMassCount"), count);
    gl.uniform4fv(this.location("uMasses"), this.massData);
    this.set1("uFShip", f.fShip);
    gl.uniform3f(this.location("uBB"), this.logMin, this.logMax, this.steps);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.disable(gl.SCISSOR_TEST);
    return true;
  }
}
