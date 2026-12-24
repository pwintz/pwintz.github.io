// Draws a nebula on the GPU with WebGL 2, one pixel at a time, with the same steps as the slower
// drawing on the CPU in relativistic_flight.ts: each pixel is turned into a point in the rest frame,
// carried by the gentle currents and the wake to the gas it shows, and colored by that gas's light,
// Doppler shifted by the motion of both the ship and the gas. The still cloud, the currents, the wake,
// and the velocity of the gas the wake's eddies move are kept on the GPU as textures; only the parts
// of the wake and of that velocity that change are sent again each frame.

import { AmbientFlow, GAS_KINDS, NebulaCloud, NebulaWake, WAKE_TILE } from "./nebula";
import { SpectrumTable } from "./spectra";

/** One level of a texture's mipmap chain, with `channels` values per texel. */
export interface MipLevel {
  w: number;
  h: number;
  data: Float32Array;
}

/**
 * The mipmap chain of a w × h texture with `channels` values per texel, as WebGL expects it: each
 * level is half as wide and high as the one before, rounded down (but at least 1), down to 1 × 1,
 * and averages the 2 × 2 block of the level before under each of its texels. (Where the level before
 * has an odd size, its last row or column is left out.) The first level is `data` itself.
 */
export function mipChain(data: Float32Array, w: number, h: number, channels: number): MipLevel[] {
  const levels: MipLevel[] = [{ w, h, data }];
  while (w > 1 || h > 1) {
    const prev = levels[levels.length - 1];
    const nw = Math.max(1, Math.floor(prev.w / 2));
    const nh = Math.max(1, Math.floor(prev.h / 2));
    const out = new Float32Array(nw * nh * channels);
    for (let j = 0; j < nh; j++) {
      const j0 = Math.min(prev.h - 1, 2 * j);
      const j1 = Math.min(prev.h - 1, 2 * j + 1);
      for (let i = 0; i < nw; i++) {
        const i0 = Math.min(prev.w - 1, 2 * i);
        const i1 = Math.min(prev.w - 1, 2 * i + 1);
        for (let c = 0; c < channels; c++) {
          const at = (ii: number, jj: number) => prev.data[(jj * prev.w + ii) * channels + c];
          out[(j * nw + i) * channels + c] = (at(i0, j0) + at(i1, j0) + at(i0, j1) + at(i1, j1)) / 4;
        }
      }
    }
    levels.push({ w: nw, h: nh, data: out });
    w = nw;
    h = nh;
  }
  return levels;
}

/** A run of changed tiles in one row of a grid of tiles: row `tj`, tiles `ti0` to `ti1`. */
export interface TileRun {
  tj: number;
  ti0: number;
  ti1: number;
}

/** The runs of marked tiles in a tilesW × tilesH grid of flags, row by row; the flags are cleared. */
export function takeDirtyRuns(dirty: Uint8Array, tilesW: number, tilesH: number): TileRun[] {
  const runs: TileRun[] = [];
  for (let tj = 0; tj < tilesH; tj++) {
    let start = -1;
    for (let ti = 0; ti <= tilesW; ti++) {
      const marked = ti < tilesW && dirty[tj * tilesW + ti] === 1;
      if (marked && start < 0) start = ti;
      if (!marked && start >= 0) {
        runs.push({ tj, ti0: start, ti1: ti - 1 });
        start = -1;
      }
    }
  }
  dirty.fill(0);
  return runs;
}

/** What a frame of the nebula needs to know about the view, the ship, and the nebula's look. */
export interface NebulaFrame {
  /** Size of the picture in CSS pixels, device pixels per CSS pixel, and CSS pixels per world unit. */
  width: number;
  height: number;
  dpr: number;
  scale: number;
  /** The ship's position, the unit vector along its velocity, and the Lorentz contraction factor
   *  along it (1/γ, or 1 with the contraction turned off). */
  shipX: number;
  shipY: number;
  dirX: number;
  dirY: number;
  k: number;
  /** The gentle currents' amplitude times cos(ωt) and sin(ωt) (see AmbientFlow.driftAt). */
  ca: number;
  sb: number;
  /** Factor that turns the wake's stored glow into glow (see NebulaWake.glowFactor). */
  glowFactor: number;
  /** Doppler shift: whether colors shift, the ship's γ, its velocity as a fraction of c, and c, in
   *  world units per second (to turn the gas's velocity into a fraction of c). */
  doppler: boolean;
  gamma: number;
  betaX: number;
  betaY: number;
  c: number;
  /** The factor the eddies' velocity is scaled by for the Doppler shift (see WAKE_DOPPLER_SCALE in
   *  relativistic_flight.ts). */
  wakeDopplerScale: number;
  /** Wavelengths, in nm, of the warm clouds and the cool glow (each from tone 0 to tone 1), and of
   *  the glow of gas lit up by passing ships. */
  warmLambda: number[];
  coolLambda: number[];
  glowLambda: number;
  /** Brightness of the glow of lit-up gas per unit of glow, the overall brightness, the power the
   *  light is raised to, how far colors are softened toward gray, how strongly the warm clouds show
   *  compared with the cool glow, and the most the nebula covers. */
  wakeGlowLight: number;
  brightness: number;
  contrast: number;
  soften: number;
  warmWeight: number;
  /** For the Realistic color mode, the colors of the gas's whole spectra (see nebulaSpectra in
   *  relativistic_flight.ts): `toneRows` rows for the warm clouds' tones, as many for the cool
   *  glow's, one for the glow of lit-up gas, and one for the lines of each kind of gas in the cool
   *  glow (see GasMix in nebula.ts). Without it, each gas glows at a single wavelength. */
  spectra: SpectrumTable | null;
  toneRows: number;
  maxAlpha: number;
}

const VERTEX_SHADER = `#version 300 es
in vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;
uniform sampler2D uCloud;
uniform sampler2D uDetail;
uniform sampler2D uFlow;
uniform sampler2D uWake;
uniform sampler2D uMotion;
uniform sampler2D uMix;
uniform sampler2D uSpectrum;
uniform vec2 uCanvas;
uniform float uDpr;
uniform float uScale;
uniform vec2 uShip;
uniform vec2 uDir;
uniform float uStretch;
uniform float uFootprint;
// Each grid: its corner (minX, minY), the size of a cell in world units, and its size in cells.
uniform vec2 uCloudMin;
uniform vec2 uCloudSpan;
uniform float uCloudTexel;
uniform vec2 uMixSpan;
uniform float uDetailSpan;
uniform float uDetailTexel;
uniform float uDetailTop;
uniform vec2 uFlowMin;
uniform float uFlowCell;
uniform vec2 uFlowSize;
uniform float uCa;
uniform float uSb;
uniform float uFlowRate;
uniform vec2 uWakeMin;
uniform float uWakeCell;
uniform vec2 uWakeSize;
uniform float uMotionCell;
uniform vec2 uMotionSize;
uniform float uGlowFactor;
uniform float uDoppler;
uniform float uGamma;
uniform vec2 uBeta;
uniform float uInvC;
uniform float uWakeDopplerScale;
uniform vec2 uWarmLambda;
uniform vec2 uCoolLambda;
uniform float uGlowLambda;
uniform float uWakeGlowLight;
uniform float uBrightness;
uniform float uContrast;
uniform float uSoften;
uniform float uWarmWeight;
uniform sampler2D uSpectra;
uniform float uRealistic;
uniform vec3 uSpectraGrid;
uniform float uToneRows;
uniform float uSpectraRows;
uniform float uMaxAlpha;
out vec4 outColor;

// The color (0 to 1 per channel) and brightness of light emitted at wavelength lambda, seen with
// Doppler factor D, as smoothShiftedLight works them out in the Vivid color mode.
vec4 lineLight(float lambda, float D) {
  float l = lambda / D;
  float x = clamp(l, 415.0, 760.0) - 415.0;
  vec3 rgb = texture(uSpectrum, vec2((x + 0.5) / 346.0, 0.5)).rgb;
  float b = l < 380.0 ? max(0.6, 1.0 - (380.0 - l) / 80.0) : l > 780.0 ? max(0.45, 1.0 - (l - 780.0) / 150.0) : 1.0;
  return vec4(rgb, b);
}

// The color (0 to 1 per channel) and brightness of the gas whose spectrum is on the given row (which may
// fall between rows) of the spectra, seen with Doppler factor D.
vec4 spectrumLight(float row, float D) {
  // uSpectraGrid: log10 of the lowest D, log10 of the highest D, and the number of values of D.
  float x = clamp((log2(D) * 0.30103 - uSpectraGrid.x) / (uSpectraGrid.y - uSpectraGrid.x), 0.0, 1.0) * (uSpectraGrid.z - 1.0);
  vec4 c = texture(uSpectra, vec2((x + 0.5) / uSpectraGrid.z, (row + 0.5) / uSpectraRows));
  return vec4(c.rgb / 255.0, c.a);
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
  vec2 r = s + dot(s, uDir) * uStretch * uDir;
  vec2 w = uShip + r;
  // Carried by the gentle currents.
  vec2 drift = vec2(0.0);
  vec2 gasVel = vec2(0.0);
  vec2 fu = (w - uFlowMin) / uFlowCell;
  if (fu.x >= 0.0 && fu.y >= 0.0 && fu.x < uFlowSize.x - 1.0 && fu.y < uFlowSize.y - 1.0) {
    vec4 ab = texture(uFlow, (fu + 0.5) / uFlowSize);
    drift = uCa * ab.xy + uSb * ab.zw;
    gasVel = uFlowRate * (uCa * ab.zw - uSb * ab.xy);
  }
  vec2 q = w - drift;
  // Carried by the wake, which also glows.
  vec2 wu = (q - uWakeMin) / uWakeCell;
  vec3 stir = vec3(0.0);
  if (wu.x >= 0.5 && wu.y >= 0.5 && wu.x < uWakeSize.x - 0.5 && wu.y < uWakeSize.y - 0.5) {
    stir = texture(uWake, wu / uWakeSize).xyz;
  }
  vec2 m = q - stir.xy;
  // The still cloud, smoothed over about one pixel.
  vec2 cu = (m - uCloudMin) / uCloudSpan;
  float lod = log2(uFootprint / uCloudTexel);
  vec4 gas = vec4(0.0);
  if (cu.x > 0.0 && cu.y > 0.0 && cu.x < 1.0 && cu.y < 1.0) gas = textureLod(uCloud, cu, max(0.0, lod));
  float warm = gas.x;
  float cool = gas.y;
  float warmTone = warm > 0.0 ? clamp(gas.z / warm, 0.0, 1.0) : 0.0;
  float coolTone = cool > 0.0 ? clamp(gas.w / cool, 0.0, 1.0) : 0.0;
  float dl = log2(uFootprint / uDetailTexel);
  if (dl < uDetailTop) {
    float detail = textureLod(uDetail, m / uDetailSpan, max(0.0, dl)).r;
    warm *= detail;
    cool *= detail;
  }
  float glow = max(0.0, stir.z * uGlowFactor);
  if (warm + cool + glow < 0.004) {
    outColor = vec4(0.0);
    return;
  }
  // The Doppler factor, as View.dopplerFactor works it out, for gas moving with the currents and
  // the eddies.
  float dist = length(r);
  float D = 1.0;
  if (uDoppler > 0.5 && dist > 0.0) {
    vec2 mu = (q - uWakeMin) / uMotionCell;
    if (mu.x >= 0.5 && mu.y >= 0.5 && mu.x < uMotionSize.x - 0.5 && mu.y < uMotionSize.y - 0.5) {
      gasVel += uWakeDopplerScale * texture(uMotion, mu / uMotionSize).xy;
    }
    vec2 gasBeta = gasVel * uInvC;
    float b2 = min(dot(gasBeta, gasBeta), 0.98);
    vec2 n = r / dist;
    D = uGamma * (1.0 + dot(uBeta, n)) * sqrt(1.0 - b2) / (1.0 + dot(gasBeta, n));
  }
  bool realistic = uRealistic > 0.5;
  float last = uToneRows - 1.0;
  vec4 warmLight = realistic ? spectrumLight(warmTone * last, D) : lineLight(mix(uWarmLambda.x, uWarmLambda.y, warmTone), D);
  vec4 coolLight = realistic ? spectrumLight(uToneRows + coolTone * last, D) : lineLight(mix(uCoolLambda.x, uCoolLambda.y, coolTone), D);
  float stirred = 1.0 + 1.5 * glow;
  float ww = uWarmWeight * warm * stirred * warmLight.a;
  float wc = cool * stirred * coolLight.a;
  vec4 glowLight = vec4(0.0);
  float wg = 0.0;
  if (glow > 0.001) {
    glowLight = realistic ? spectrumLight(2.0 * uToneRows, D) : lineLight(uGlowLambda, D);
    wg = uWakeGlowLight * glow * glowLight.a;
  }
  // The lines of each kind of gas in the cool glow, in the amounts there.
  float wk = 0.0;
  vec3 kindRgb = vec3(0.0);
  if (realistic && cool > 0.0) {
    vec4 mixes = texture(uMix, (m - uCloudMin) / uMixSpan);
    for (int kind = 0; kind < ${GAS_KINDS}; kind++) {
      vec4 kindLight = spectrumLight(2.0 * uToneRows + 1.0 + float(kind), D);
      float w = cool * stirred * mixes[kind] * kindLight.a;
      wk += w;
      kindRgb += w * kindLight.rgb;
    }
  }
  float total = ww + wc + wk + wg;
  if (total <= 0.0) {
    outColor = vec4(0.0);
    return;
  }
  vec3 rgb = (ww * warmLight.rgb + wc * coolLight.rgb + kindRgb + wg * glowLight.rgb) / total;
  float gray = (rgb.r + rgb.g + rgb.b) / 3.0;
  rgb = rgb * (1.0 - uSoften) + uSoften * gray;
  float alpha = uMaxAlpha * toneMap(uBrightness * pow(total, uContrast));
  outColor = vec4(rgb * alpha, alpha);
}
`;

/** The textures for one nebula, and the scratch space for sending its wake. */
interface Uploaded {
  cloud: NebulaCloud;
  flow: AmbientFlow;
  wake: NebulaWake;
  cloudTex: WebGLTexture;
  detailTex: WebGLTexture;
  flowTex: WebGLTexture;
  wakeTex: WebGLTexture;
  motionTex: WebGLTexture;
  mixTex: WebGLTexture;
  detailLevels: number;
  scratch: Float32Array;
  motionScratch: Float32Array;
}

/** Draws nebulas with WebGL 2. Use `create`, which gives null where WebGL 2 isn't available. */
export class NebulaRenderer {
  readonly canvas: HTMLCanvasElement;
  private readonly gl: WebGL2RenderingContext;
  private readonly program: WebGLProgram;
  private readonly uniforms = new Map<string, WebGLUniformLocation | null>();
  private readonly spectrumTex: WebGLTexture;
  /** The spectra table of the Realistic color mode, once it has been sent, and its texture. */
  private readonly spectraTex: WebGLTexture;
  private spectraSent: SpectrumTable | null = null;
  private readonly noSpectra = { logMin: 0, logMax: 1, size: 1 };
  private uploaded: Uploaded | null = null;
  /** Set when the GPU takes the context away; from then on, `draw` does nothing. */
  lost = false;

  /** `spectrum` holds the color (0–255 per channel) of each wavelength from 415 to 760 nm. */
  static create(spectrum: [number, number, number][]): NebulaRenderer | null {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl2", { premultipliedAlpha: true, antialias: false, depth: false });
      if (!gl) return null;
      return new NebulaRenderer(canvas, gl, spectrum);
    } catch {
      return null;
    }
  }

  private constructor(canvas: HTMLCanvasElement, gl: WebGL2RenderingContext, spectrum: [number, number, number][]) {
    this.canvas = canvas;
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
    const rgba = new Uint8Array(spectrum.length * 4);
    spectrum.forEach(([r, g, b], i) => rgba.set([r, g, b, 255], 4 * i));
    this.spectrumTex = this.texture(gl.CLAMP_TO_EDGE, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, spectrum.length, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, rgba);
    this.spectraTex = this.texture(gl.CLAMP_TO_EDGE, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, 1, 1, 0, gl.RGBA, gl.FLOAT, new Float32Array(4));
  }

  /** A new texture, bound, with linear filtering (and mipmaps, with `mips`). */
  private texture(wrap: number, mips: boolean): WebGLTexture {
    const gl = this.gl;
    const tex = gl.createTexture()!;
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mips ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
    return tex;
  }

  /** Sends a texture with its mipmap chain, as 16-bit floats with `channels` values per texel. */
  private sendMips(levels: MipLevel[], channels: number): void {
    const gl = this.gl;
    const [internal, format] = channels === 1 ? [gl.R16F, gl.RED] : [gl.RGBA16F, gl.RGBA];
    levels.forEach((level, n) => gl.texImage2D(gl.TEXTURE_2D, n, internal, level.w, level.h, 0, format, gl.FLOAT, level.data));
  }

  /** Sends the still cloud, its fine detail, and the currents of a new nebula, and an empty wake. */
  private upload(cloud: NebulaCloud, flow: AmbientFlow, wake: NebulaWake): Uploaded {
    const gl = this.gl;
    if (this.uploaded) {
      const old = this.uploaded;
      for (const tex of [old.cloudTex, old.detailTex, old.flowTex, old.wakeTex, old.motionTex, old.mixTex]) gl.deleteTexture(tex);
    }
    // The cloud: warm and cool brightness, and each times its tone, so that blending texels (and
    // averaging them into coarser levels) weights each tone by its brightness.
    const base = cloud.levels[0];
    const texels = new Float32Array(base.w * base.h * 4);
    for (let n = 0; n < base.w * base.h; n++) {
      texels[4 * n] = base.warm[n];
      texels[4 * n + 1] = base.cool[n];
      texels[4 * n + 2] = base.warm[n] * base.warmTone[n];
      texels[4 * n + 3] = base.cool[n] * base.coolTone[n];
    }
    const cloudTex = this.texture(gl.CLAMP_TO_EDGE, true);
    this.sendMips(mipChain(texels, base.w, base.h, 4), 4);
    const tile = cloud.detailTile;
    const detailTex = this.texture(gl.REPEAT, true);
    this.sendMips(mipChain(tile.value, tile.w, tile.w, 1), 1);
    const mixTex = this.texture(gl.CLAMP_TO_EDGE, true);
    this.sendMips(mipChain(cloud.mix.data, cloud.mix.w, cloud.mix.h, GAS_KINDS), GAS_KINDS);
    const flowTex = this.texture(gl.CLAMP_TO_EDGE, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, flow.w, flow.h, 0, gl.RGBA, gl.FLOAT, flow.field);
    const wakeTex = this.texture(gl.CLAMP_TO_EDGE, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, wake.w, wake.h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    wake.dirty.fill(1);
    const motion = wake.motion;
    const motionTex = this.texture(gl.CLAMP_TO_EDGE, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RG16F, motion.w, motion.h, 0, gl.RG, gl.HALF_FLOAT, null);
    motion.dirty.fill(1);
    return {
      cloud, flow, wake, cloudTex, detailTex, flowTex, wakeTex, motionTex, mixTex, detailLevels: tile.levels,
      scratch: new Float32Array(wake.w * WAKE_TILE * 4), motionScratch: new Float32Array(motion.w * WAKE_TILE * 2),
    };
  }

  /** Sends the tiles of the wake, and of the velocity of its gas, that changed since the last frame. */
  private sendWake(up: Uploaded): void {
    const gl = this.gl;
    const wake = up.wake;
    gl.bindTexture(gl.TEXTURE_2D, up.wakeTex);
    for (const run of takeDirtyRuns(wake.dirty, wake.tilesW, wake.tilesH)) {
      const i0 = run.ti0 * WAKE_TILE;
      const j0 = run.tj * WAKE_TILE;
      const rw = Math.min(wake.w, (run.ti1 + 1) * WAKE_TILE) - i0;
      const rh = Math.min(wake.h, j0 + WAKE_TILE) - j0;
      const out = up.scratch;
      for (let j = 0; j < rh; j++) {
        for (let i = 0; i < rw; i++) {
          const k = (j0 + j) * wake.w + i0 + i;
          const o = 4 * (j * rw + i);
          out[o] = wake.dx[k];
          out[o + 1] = wake.dy[k];
          out[o + 2] = wake.glow[k];
          out[o + 3] = 0;
        }
      }
      gl.texSubImage2D(gl.TEXTURE_2D, 0, i0, j0, rw, rh, gl.RGBA, gl.FLOAT, out.subarray(0, rw * rh * 4));
    }
    const motion = wake.motion;
    gl.bindTexture(gl.TEXTURE_2D, up.motionTex);
    for (const run of takeDirtyRuns(motion.dirty, motion.tilesW, motion.tilesH)) {
      const i0 = run.ti0 * WAKE_TILE;
      const j0 = run.tj * WAKE_TILE;
      const rw = Math.min(motion.w, (run.ti1 + 1) * WAKE_TILE) - i0;
      const rh = Math.min(motion.h, j0 + WAKE_TILE) - j0;
      const out = up.motionScratch;
      for (let j = 0; j < rh; j++) {
        for (let i = 0; i < rw; i++) {
          const k = (j0 + j) * motion.w + i0 + i;
          out[2 * (j * rw + i)] = motion.vx[k];
          out[2 * (j * rw + i) + 1] = motion.vy[k];
        }
      }
      gl.texSubImage2D(gl.TEXTURE_2D, 0, i0, j0, rw, rh, gl.RG, gl.FLOAT, out.subarray(0, rw * rh * 2));
    }
  }

  private set1(name: string, value: number): void {
    this.gl.uniform1f(this.location(name), value);
  }

  private set3(name: string, x: number, y: number, z: number): void {
    this.gl.uniform3f(this.location(name), x, y, z);
  }

  private set2(name: string, x: number, y: number): void {
    this.gl.uniform2f(this.location(name), x, y);
  }

  private location(name: string): WebGLUniformLocation | null {
    if (!this.uniforms.has(name)) this.uniforms.set(name, this.gl.getUniformLocation(this.program, name));
    return this.uniforms.get(name)!;
  }

  /** Draws a frame of the nebula on `canvas`; false if it couldn't. */
  draw(cloud: NebulaCloud, flow: AmbientFlow, wake: NebulaWake, f: NebulaFrame): boolean {
    const gl = this.gl;
    if (this.lost || gl.isContextLost()) {
      this.lost = true;
      return false;
    }
    const up = this.uploaded?.cloud === cloud && this.uploaded.flow === flow && this.uploaded.wake === wake
      ? this.uploaded : (this.uploaded = this.upload(cloud, flow, wake));
    this.sendWake(up);
    if (f.spectra && f.spectra !== this.spectraSent) {
      gl.bindTexture(gl.TEXTURE_2D, this.spectraTex);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, f.spectra.size, f.spectra.rows.length, 0, gl.RGBA, gl.FLOAT, f.spectra.data);
      this.spectraSent = f.spectra;
    }
    const pw = Math.max(1, Math.round(f.width * f.dpr));
    const ph = Math.max(1, Math.round(f.height * f.dpr));
    if (this.canvas.width !== pw || this.canvas.height !== ph) {
      this.canvas.width = pw;
      this.canvas.height = ph;
    }
    gl.viewport(0, 0, pw, ph);
    gl.useProgram(this.program);
    const textures: [string, WebGLTexture][] = [
      ["uCloud", up.cloudTex], ["uDetail", up.detailTex], ["uFlow", up.flowTex], ["uWake", up.wakeTex],
      ["uMotion", up.motionTex], ["uMix", up.mixTex],
      ["uSpectrum", this.spectrumTex], ["uSpectra", this.spectraTex],
    ];
    textures.forEach(([name, tex], unit) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.uniform1i(this.location(name), unit);
    });
    const base = cloud.levels[0];
    const tile = cloud.detailTile;
    this.set2("uCanvas", pw, ph);
    this.set1("uDpr", pw / f.width);
    this.set1("uScale", f.scale);
    this.set2("uShip", f.shipX, f.shipY);
    this.set2("uDir", f.dirX, f.dirY);
    this.set1("uStretch", 1 / f.k - 1);
    // A pixel covers 1/(dpr·scale) units across the ship's velocity and γ times that along it. The
    // gas is smoothed over a size in between, as on the CPU.
    this.set1("uFootprint", 1 / ((pw / f.width) * f.scale * Math.pow(f.k, 0.7)));
    this.set2("uCloudMin", cloud.bounds.minX, cloud.bounds.minY);
    this.set2("uCloudSpan", base.w * base.texel, base.h * base.texel);
    this.set1("uCloudTexel", base.texel);
    this.set2("uMixSpan", cloud.mix.w * cloud.mix.texel, cloud.mix.h * cloud.mix.texel);
    this.set1("uDetailSpan", tile.w * tile.texel);
    this.set1("uDetailTexel", tile.texel);
    this.set1("uDetailTop", up.detailLevels - 1);
    this.set2("uFlowMin", flow.bounds.minX, flow.bounds.minY);
    this.set1("uFlowCell", flow.cell);
    this.set2("uFlowSize", flow.w, flow.h);
    this.set1("uCa", f.ca);
    this.set1("uSb", f.sb);
    this.set1("uFlowRate", flow.rate);
    this.set2("uWakeMin", wake.bounds.minX, wake.bounds.minY);
    this.set1("uWakeCell", wake.cell);
    this.set2("uWakeSize", wake.w, wake.h);
    this.set1("uMotionCell", wake.motion.cell);
    this.set2("uMotionSize", wake.motion.w, wake.motion.h);
    this.set1("uGlowFactor", f.glowFactor);
    this.set1("uDoppler", f.doppler ? 1 : 0);
    this.set1("uGamma", f.gamma);
    this.set2("uBeta", f.betaX, f.betaY);
    this.set1("uInvC", 1 / f.c);
    this.set1("uWakeDopplerScale", f.wakeDopplerScale);
    this.set2("uWarmLambda", f.warmLambda[0], f.warmLambda[1]);
    this.set2("uCoolLambda", f.coolLambda[0], f.coolLambda[1]);
    this.set1("uGlowLambda", f.glowLambda);
    this.set1("uWakeGlowLight", f.wakeGlowLight);
    this.set1("uBrightness", f.brightness);
    this.set1("uContrast", f.contrast);
    this.set1("uSoften", f.soften);
    this.set1("uWarmWeight", f.warmWeight);
    this.set1("uRealistic", f.spectra ? 1 : 0);
    this.set1("uToneRows", f.toneRows);
    this.set1("uSpectraRows", f.spectra ? f.spectra.rows.length : 1);
    const spectra = f.spectra ?? this.noSpectra;
    this.set3("uSpectraGrid", spectra.logMin, spectra.logMax, spectra.size);
    this.set1("uMaxAlpha", f.maxAlpha);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    return true;
  }
}
