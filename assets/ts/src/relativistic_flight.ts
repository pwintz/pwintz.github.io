// Relativistic Flight: a time-trial race around a course of gates at close to the speed of light.
//
// The course, the stars, the grid, and the clocks are at rest relative to each other and define the
// "rest frame". The screen shows the world in the ship's instantaneous rest frame: for each object we
// find the event on its worldline that the ship considers simultaneous with now, then Lorentz
// transform that event into ship coordinates. This produces length contraction along the direction of
// travel, time dilation of the clocks on the course, and the relativity of simultaneity (clocks ahead
// of you read later than clocks behind you).
//
// Colors include the relativistic Doppler shift of the light that reaches the ship from each object.
// Every light source is modeled as a blackbody, because the Doppler shift turns a blackbody spectrum at
// temperature T into another blackbody spectrum at temperature D·T, where D is the Doppler factor.

import { setupPanels } from "./common/panels";
import { loadJSON, saveJSON } from "./common/storage";
import { setupHelp } from "./common/help";
import * as R from "./relativistic_flight/physics";
import {
  MAX_BETA, blackbodyRGB, formatScientific, formatTime, seededRandom, segmentHitsCircle, crossesGate,
  speedDigits, timeRateColor, wavelengthRGB,
} from "./relativistic_flight/physics";
import { DiskField, diskCellSize, stirStepScale, toneMap } from "./relativistic_flight/disk_field";
import { AmbientFlow, Bounds, CloudSample, GAS_KINDS, NebulaCloud, NebulaWake } from "./relativistic_flight/nebula";
import { NebulaRenderer } from "./relativistic_flight/nebula_gl";
import { DiskRenderer } from "./relativistic_flight/disk_gl";
import { Continuum, Line, Spectrum, SpectrumTable } from "./relativistic_flight/spectra";
import { smoothLoop } from "./relativistic_flight/course";
import {
  GhostSample, MAX_BEST_RUNS, Run, StoredGhost, decodeGhost, encodeGhost, GHOST_SEPARATOR, ghostKey,
  insertRun, sampleRunAt,
} from "./relativistic_flight/runs";
import { RunRecord, isWorthSaving, recordGate, recoverGateTimes, runDate } from "./relativistic_flight/history";
import { finishRun, historyKey, loadHistory, saveHistory, saveRunInProgress } from "./relativistic_flight/history_store";
import { ProgressCourse, setupProgressPanel } from "./relativistic_flight/progress_panel";

// ─── Constants ─────────────────────────────────────────────────────────────────────────────────────

/** The real speed of light, in world units per second. This fixes the size of a world unit: one unit
 *  is 299,792,458 / 300 meters, about 999 km. Every map is fixed in these units. */
const REAL_C = 300;
const REAL_C2 = REAL_C * REAL_C;
const METERS_PER_UNIT = 299792458 / REAL_C;
/** Speed of light, in world units per second. The player can change it with a slider, which changes
 *  only how fast light travels: the maps, sizes, and masses stay the same. */
const DEFAULT_C = REAL_C;
let C = DEFAULT_C;
let C2 = C * C;
/** How many seconds of ship time pass per second of real time. Turning, the crash animation, the
 *  trail, and the rewind after a crash are measured in real time, so the ship stays controllable. */
let gameSpeed = 1;
const GAME_SPEEDS = [0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100];
/** World units spanned by the longest side of the canvas when the ship is at rest. */
const VIEW_SPAN = 1500;
/** The fraction of the speed of light at which the engines cut out on the current map. */
function maxBeta(): number {
  return currentMap.maxBeta ?? MAX_BETA;
}

/** The largest proper speed γv, where the engines cut out. */
function maxU(): number {
  return R.maxProperSpeed(C, maxBeta());
}
/** Default proper acceleration of the engines, in units of c per second. */
const DEFAULT_THRUST = 1;
/** Turning rate, in radians per second of ship time. */
const TURN_RATE = 3.4;
const SHIP_RADIUS = 11;
/** Whether the device has a touch screen and no mouse, so the game shows on-screen buttons. */
const TOUCH_ONLY = window.matchMedia("(pointer: coarse)").matches;
const LAMP_EVERY = 5; // samples between lamps along the track edges
/** Largest radius of the posts at a gate's ends; the posts count as part of the gate. */
const POST_RADIUS = 7;
/** Radius of the posts at a gate's ends, for a track of the given width. */
const postRadius = (width: number) => Math.min(POST_RADIUS, width * 0.04);
const STAR_TILE = 2000;
const STARS_PER_TILE = 150;
const CLOCK_SPACING = 1000;
const CLOCK_RADIUS = 20;
/** Seconds of rest-frame time for one turn of a clock hand. */
const CLOCK_PERIOD = 10;
const GRID_SPACING = 250;
/** Ghosts are recorded every this many seconds of ship time. Ship time, unlike race time, passes at a
 *  bounded rate however fast the ship goes, which keeps recordings small enough to store. */
const GHOST_SAMPLE_INTERVAL = 0.1;
const GHOST_MARKER_COLOR = "#c3adff";
/** Best runs are saved under this prefix, per map (v2: maps and standard settings were added). */
const STORAGE_KEY = "relativistic-flight-v2";
const PIN_KEY = "relativistic_flight_pinned_panels";
const SETTINGS_KEY = "relativistic_flight_settings";

/** Settings remembered between visits. */
interface SavedSettings {
  map: string;
  c: number;
  thrust: number;
  gravity: boolean;
  lorentz: boolean;
  doppler: ColorMode;
  ghosts: boolean;
  clocks: boolean;
  grid: boolean;
  orbits: boolean;
  zoom: number;
  gameSpeed: number;
}

const TRAIL_TIME = 2.5; // seconds of real time shown in the trail
const TRAIL_INTERVAL = 0.03;
const CRASH_TIME = 1.5;
const MIN_ZOOM_FOR_LAMPS = 0.3;
const MIN_ZOOM_FOR_CLOCKS = 0.15;

/** How light sources are colored. "blackbody" (Realistic in the settings): each source glows like a
 *  hot object. "off": no Doppler shift. "vivid": each source emits a single wavelength, which the
 *  Doppler shift moves through the rainbow; it is disabled, so the settings don't offer it, and saved
 *  settings with it switch to "blackbody". */
type ColorMode = "vivid" | "blackbody" | "off";
let colorMode: ColorMode = "blackbody";
/** Whether light sources are colored as blackbodies: in the Realistic mode, and also with Doppler
 *  colors off, which shows the same colors without the shift. */
const blackbodyColors = () => colorMode !== "vivid";

/** A light source, with the temperature it has in blackbody mode (and with Doppler colors off) and
 *  the wavelength (nm) it emits in vivid mode. In blackbody mode its color is multiplied by `tint`
 *  (for sunlight reflected off a colored surface). */
interface Source {
  T: number;
  lambda: number;
  tint?: [number, number, number];
  /** The color (0–255 per channel) drawn when Doppler colors are off. Without it, its blackbody
   *  color at rest is drawn. */
  offColor?: [number, number, number];
}

const SOURCES = {
  trackLamp: { T: 4200, lambda: 575, offColor: [255, 255, 255] },
  gate: { T: 2300, lambda: 615 },
  start: { T: 6500, lambda: 530 },
  clock: { T: 11000, lambda: 495 },
  ghost: { T: 3000, lambda: 640 },
} satisfies Record<string, Source>;

// ─── Solar system ──────────────────────────────────────────────────────────────────────────────────

/** Kilometers per light-second. The world is scaled so that light crosses c world units per second,
 *  so one world unit is 299792.458 / c kilometers. */
const KM_PER_LIGHT_SECOND = 299792.458;

interface BodyData {
  name: string;
  radiusKm: number;
  /** Orbital radius, in kilometers (the semi-major axis; orbits are drawn as circles). */
  orbitKm: number;
  /** Mean longitude at J2000 (degrees) and its rate (degrees per Julian century), from JPL's
   *  approximate planetary elements. */
  L0: number;
  rate: number;
  src: Source;
}

const SUNLIGHT = 5800;
const PLANETS: BodyData[] = [
  { name: "Mercury", radiusKm: 2439.7, orbitKm: 57.909e6, L0: 252.25, rate: 149472.67, src: { T: SUNLIGHT, lambda: 590, tint: [0.7, 0.68, 0.65] } },
  { name: "Venus", radiusKm: 6051.8, orbitKm: 108.21e6, L0: 181.98, rate: 58517.82, src: { T: SUNLIGHT, lambda: 580, tint: [1, 0.9, 0.7] } },
  { name: "Earth", radiusKm: 6371, orbitKm: 149.598e6, L0: 100.46, rate: 35999.37, src: { T: SUNLIGHT, lambda: 470, tint: [0.35, 0.55, 1] } },
  { name: "Mars", radiusKm: 3389.5, orbitKm: 227.94e6, L0: -4.55, rate: 19140.3, src: { T: SUNLIGHT, lambda: 625, tint: [1, 0.5, 0.3] } },
  { name: "Jupiter", radiusKm: 69911, orbitKm: 778.48e6, L0: 34.4, rate: 3034.75, src: { T: SUNLIGHT, lambda: 597, tint: [0.9, 0.75, 0.6] } },
  { name: "Saturn", radiusKm: 58232, orbitKm: 1433.5e6, L0: 49.95, rate: 1222.49, src: { T: SUNLIGHT, lambda: 585, tint: [0.95, 0.85, 0.6] } },
  { name: "Uranus", radiusKm: 25362, orbitKm: 2872.5e6, L0: 313.24, rate: 428.48, src: { T: SUNLIGHT, lambda: 505, tint: [0.6, 0.9, 0.95] } },
  { name: "Neptune", radiusKm: 24622, orbitKm: 4495.1e6, L0: -55.12, rate: 218.46, src: { T: SUNLIGHT, lambda: 460, tint: [0.4, 0.55, 1] } },
];
const SUN = { name: "Sun", radiusKm: 695700, src: { T: SUNLIGHT, lambda: 565 } as Source };
const MOON = { name: "Moon", radiusKm: 1737.4, orbitKm: 384400, src: { T: SUNLIGHT, lambda: 560, tint: [0.75, 0.75, 0.75] } as Source };

/** A body placed in world coordinates, with the orbit it is drawn on. */
interface Body {
  name: string;
  x: number;
  y: number;
  /** Radius; for a black hole, the Schwarzschild radius (the event horizon). */
  r: number;
  src: Source;
  orbitX: number;
  orbitY: number;
  orbitR: number;
  /** Gravitational parameter GM, in world units³/s². Its Schwarzschild radius is 2GM/c². */
  GM: number;
  kind: "body" | "blackhole";
  glow?: boolean;
  /** Whether to draw the body's name (default true). */
  label?: boolean;
  /** For a body that moves, its straight path at constant speed: where it is at rest-frame time 0,
   *  and its velocity. Its x and y are then where it is drawn, which changes every frame (see
   *  placeMovingBodies). A moving body's gravity is worked out in its own frame (see
   *  R.movingMassAcceleration) and doesn't slow clocks. */
  motion?: { x0: number; y0: number; vx: number; vy: number };
}

/** Where a body is at rest-frame time t. */
function bodyAt(b: Body, t: number): { x: number; y: number } {
  return b.motion ? { x: b.motion.x0 + b.motion.vx * t, y: b.motion.y0 + b.motion.vy * t } : b;
}

/** Whether gravity (general relativity) is on. */
let gravityOn = true;
/** The bodies for the current settings, updated once per frame, and those of them that don't move. */
let currentBodies: Body[] = [];
let currentMasses: Body[] = [];

/** Gravitational parameters GM of the real bodies, in km³/s². */
const GM_KM3: Record<string, number> = {
  Sun: 1.32712440018e11, Mercury: 22031.8, Venus: 324858.6, Earth: 398600.4, Mars: 42828.4,
  Jupiter: 1.26686534e8, Saturn: 3.7931187e7, Uranus: 5.793939e6, Neptune: 6.836529e6, Moon: 4902.8,
};

/** Inner and outer radii of a black hole's accretion disk, in Schwarzschild radii. The inner edge is
 *  the innermost stable circular orbit. */
const DISK_INNER = 3;
const DISK_OUTER = 8;
/** The gas of a disk is kept on a grid that reaches from DISK_GAS_INNER to DISK_GAS_OUTER
 *  Schwarzschild radii, past both edges of the disk, so the eddies can carry gas past the edges. */
const DISK_GAS_INNER = 2;
const DISK_GAS_OUTER = 11;
/** The undisturbed amount of gas in a disk at radius r (in Schwarzschild radii), from 0 to 1: 1 in
 *  the body of the disk, fading out softly over at least `edge` Schwarzschild radii at the inner
 *  edge and over 1.5 at the outer edge, and 0 past the edges. */
function diskGas(r: number, edge = 0.25): number {
  if (r <= DISK_INNER || r >= DISK_OUTER) return 0;
  const innerFade = Math.min(1, (r - DISK_INNER) / edge);
  const outerFade = Math.min(1, (DISK_OUTER - r) / 1.5);
  return innerFade * outerFade * outerFade;
}
/** How brightly each unit of a disk's gas glows at radius r (in Schwarzschild radii), up to 1. A
 *  thin disk gives off light per area like r^(-3) (1 - √(r_in / r)), which is brightest at
 *  r = (49/36) r_in, and a floor keeps the dim outer gas, and gas stirred past the edges, visible. */
function diskBrightness(r: number): number {
  return 0.2 + 0.8 * diskEmission(Math.max(DISK_INNER, r)) / DISK_PEAK_EMISSION;
}

const diskEmission = (r: number) => Math.pow(r, -3) * (1 - Math.sqrt(DISK_INNER / r));
const DISK_PEAK_EMISSION = diskEmission((49 / 36) * DISK_INNER);

/** The viscosity parameter α of the disks. Heated gas cools by radiating on the thermal timescale
 *  1/(αΩ), a few orbits; gas pushed aside spreads back by viscosity on the much longer viscous
 *  timescale, about (r/h)² times as long, with the disk's thickness h about r/10. */
const DISK_ALPHA = 0.1;
const DISK_VISCOUS_SLOWDOWN = 100;
/** Fill of the ship and the ghosts: dark, so they show up against bright accretion disks. */
const SHIP_FILL = "#0a0f1c";
/** Standard deviation of the random density ripples a disk starts with, as a fraction of its density. */
const DISK_ROUGHNESS = 0.07;
/** Average number of random eddies that stir a disk per orbit of its inner edge, the most each one
 *  turns the gas at its center over its life (in radians), and the most it pushes the gas. */
const DISK_STIR_RATE = 20;
const DISK_SWIRL_TURN = 1.5;
const DISK_STIR_PUSH = 0.03;
/** Stirrings by each eddy per orbit of the disk's inner edge, on a disk drawn at least
 *  DISK_STIR_FULL_DETAIL_PX in radius. A smaller disk on screen is stirred less often, down to
 *  1/DISK_STIR_MAX_SCALE as often (see stirStepScale). */
const DISK_STIR_STEPS_PER_ORBIT = 40;
const DISK_STIR_FULL_DETAIL_PX = 300;
const DISK_STIR_MAX_SCALE = 8;
/** Orbits of its inner edge that a fresh disk is spun for before it is shown. */
const DISK_SETTLE_ORBITS = 40;
/** Each black hole's disk: its gas, the ship time and idle time it was last brought up to, the
 *  disk's own clock, and where the ship was then. */
const diskFields = new Map<Body, {
  field: DiskField; t: number; idle: number; clock: number; last: { x: number; y: number; t: number } | null;
  /** For each ghost's recording, the time in its run up to which it has disturbed the gas. */
  ghostT: Map<GhostSample[], number>;
  /** The turbulent eddies now stirring the gas. */
  eddies: Eddy[];
  /** The young parts of wakes, which are still widening. */
  wake: WakeBit[];
  /** Where the ship's wake and each ghost's leave their next eddies (see disturbDisk). */
  shipTrail: WakeTrail;
  ghostTrails: Map<GhostSample[], WakeTrail>;
}>();
/** Seconds the disks have spun while the ship waits at the start line, where ship time stands still. */
let diskIdleTime = 0;

/** Color (0–255 per channel) and brightness of a light source seen with Doppler factor D, like
 *  shiftedLight, but blended between neighboring table colors so that slowly changing colors show
 *  no steps. Written into `out` as [r, g, b, brightness]. */
function smoothShiftedLight(src: Source, D: number, out: number[]): void {
  let lo: [number, number, number];
  let hi: [number, number, number];
  let w: number;
  if (blackbodyColors()) {
    const T = src.T * D;
    const x = Math.min(BB_STEPS, Math.max(0, ((Math.log(Math.max(T, 300)) - BB_MIN_LOG) / (BB_MAX_LOG - BB_MIN_LOG)) * BB_STEPS));
    const i = Math.min(BB_STEPS - 1, Math.floor(x));
    lo = BB_TABLE[i];
    hi = BB_TABLE[i + 1];
    w = x - i;
    out[3] = Math.min(1, Math.max(0.07, Math.pow(Math.min(D, 1), 3)));
  } else {
    const l = src.lambda / D;
    const x = Math.min(760, Math.max(415, l)) - 415;
    const i = Math.min(WL_TABLE.length - 2, Math.floor(x));
    lo = WL_TABLE[i];
    hi = WL_TABLE[i + 1];
    w = x - i;
    out[3] = l < 380 ? Math.max(0.6, 1 - (380 - l) / 80) : l > 780 ? Math.max(0.45, 1 - (l - 780) / 150) : 1;
  }
  out[0] = lo[0] + (hi[0] - lo[0]) * w;
  out[1] = lo[1] + (hi[1] - lo[1]) * w;
  out[2] = lo[2] + (hi[2] - lo[2]) * w;
}

/** Reused for the light of each point of an accretion disk. */
const diskSrc: Source = { T: 0, lambda: 0 };
const diskLight = [0, 0, 0, 0];
/** Reused for the state of the gas at each point of an accretion disk. */
const gasState = { heat: 0, dens: 0 };
/** Offscreen canvas the accretion disk is drawn on, at low resolution, before being scaled up. */
let diskCanvas: HTMLCanvasElement | null = null;
/**
 * The disks' resolution adapts to how fast this device draws them. Drawing a disk takes time in
 * proportion to its number of cells, so the time per cell, averaged over recent frames, sets how many
 * cells fit in DISK_DRAW_MS each frame. The disks on screen share them in proportion to their areas
 * on screen, so every disk on screen is drawn with cells of the same size. Together they get at least
 * DISK_MIN_CELLS, so the resolution is never lower than the fixed resolution the disks used to have;
 * on a fast device it is higher. No cell is smaller than DISK_CELL_DETAIL Schwarzschild radii on
 * screen, about the spacing of the grid that holds the gas's state (see DiskField), since finer cells
 * would show no more detail.
 */
const DISK_DRAW_MS = 6;
const DISK_MIN_CELLS = 20000;
const DISK_MAX_CELLS = 400000;
const DISK_CELL_DETAIL = 0.025;
/** Average milliseconds to draw one cell; starts at a cautious guess. */
let diskMsPerCell = 2.5e-4;
/** Total screen area, in pixels, of the disks drawn in the last frame and so far in this one. */
let diskAreaLastFrame = 1;
let diskAreaThisFrame = 0;

/** The planet run: a wide course strewn with planets to dodge, a black hole in the corridor, and a
 *  star inside the loop. Sizes are fixed in world units. Each body's mass is given by its compactness
 *  r_s/R (Schwarzschild radius over radius) at the real speed of light, GM = (r_s/R)·R·c²/2. The masses
 *  stay fixed when the speed of light changes, so a slower speed of light makes every body more
 *  compact and every black hole's horizon larger. The layout is random but seeded, so it is the same
 *  on every visit and best times stay comparable. */
const PLANET_RUN_COUNT = 90;
/** Minimum gap between planets, so there is always room to fly between them. */
const PLANET_RUN_GAP = 250;
const PLANET_RUN_HOLE_RS = 50;

function placePlanetRunBodies(track: Track): Body[] {
  const n = track.cx.length;
  const rand = seededRandom(20261108);
  const bodies: Body[] = [];
  const hue = (lambda: number): [number, number, number] =>
    lambda < 490 ? [0.4, 0.55, 1] : lambda < 560 ? [0.5, 0.9, 0.6] : lambda < 600 ? [0.95, 0.85, 0.55] : [1, 0.5, 0.35];
  // Distance along the course, in samples, from sample i to the nearest gate or the start.
  const gateDistance = (i: number) => Math.min(...[...track.gates, n - 3].map(g => {
    const d = Math.abs(i - g);
    return Math.min(d, n - d);
  }));
  const spacing = track.length / n;
  const half = track.width / 2;
  const at = (i: number, lateral: number) => ({
    x: track.cx[i] + track.ty[i] * lateral,
    y: track.cy[i] - track.tx[i] * lateral,
  });

  // A black hole in the middle of the corridor, a little past halfway around.
  let holeI = Math.round(n * 0.55);
  while (gateDistance(holeI) * spacing < 900) holeI++;
  const hole = at(holeI, 0);
  bodies.push({
    name: "Black hole", x: hole.x, y: hole.y, r: (PLANET_RUN_HOLE_RS * REAL_C2) / C2, src: { T: 0, lambda: 0 }, kind: "blackhole",
    GM: (PLANET_RUN_HOLE_RS * REAL_C2) / 2, orbitX: 0, orbitY: 0, orbitR: 0,
  });

  for (let attempt = 0; attempt < 4000 && bodies.length < PLANET_RUN_COUNT + 1; attempt++) {
    const r = 60 * Math.pow(220 / 60, rand()); // radii from 60 to 220, more small than large
    const i = Math.floor(rand() * n);
    const lateral = (rand() * 2 - 1) * (half - 40);
    // Keep the gates, the start, and the black hole's surroundings clear.
    if (gateDistance(i) * spacing < r + 350) continue;
    const { x, y } = at(i, lateral);
    if (Math.hypot(x - hole.x, y - hole.y) < 900) continue;
    if (bodies.some(b => Math.hypot(x - b.x, y - b.y) < r + b.r + PLANET_RUN_GAP)) continue;
    const lambda = 440 + rand() * 220;
    const compactness = 0.05 + rand() * 0.1;
    bodies.push({
      name: `Planet ${bodies.length}`, x, y, r, kind: "body", label: false,
      src: { T: SUNLIGHT, lambda, tint: hue(lambda) }, GM: (compactness * r * REAL_C2) / 2,
      orbitX: 0, orbitY: 0, orbitR: 0,
    });
  }

  // A star in the middle of the loop, if it fits clear of the course.
  const mx = track.cx.reduce((a, b) => a + b, 0) / n;
  const my = track.cy.reduce((a, b) => a + b, 0) / n;
  const clear = Math.min(...track.cx.map((x, i) => Math.hypot(x - mx, track.cy[i] - my))) - half;
  if (clear > 900) {
    bodies.push({
      name: "Ember", x: mx, y: my, r: Math.min(700, clear - 300), src: { T: 4500, lambda: 600 }, kind: "body",
      GM: (0.02 * Math.min(700, clear - 300) * REAL_C2) / 2, orbitX: 0, orbitY: 0, orbitR: 0, glow: true,
    });
  }
  return bodies;
}

/** Days since the J2000 epoch, for placing the planets where they are today. */
const DAYS_SINCE_J2000 = (Date.now() - Date.UTC(2000, 0, 1, 12)) / 86400000;
/** The solar system tour places the planets where they were at the start of 2027, so its course
 *  stays the same and its best times stay comparable. */
const TOUR_DAYS = (Date.UTC(2027, 0, 1) - Date.UTC(2000, 0, 1, 12)) / 86400000;
/** World units per kilometer. */
const UNITS_PER_KM = REAL_C / KM_PER_LIGHT_SECOND;

/** A planet's position relative to the Sun, `days` days after the J2000 epoch, on a circular orbit. */
function planetPosition(b: BodyData, days: number): { x: number; y: number } {
  const L = ((b.L0 + (b.rate * days) / 36525) * Math.PI) / 180;
  return { x: b.orbitKm * UNITS_PER_KM * Math.cos(L), y: -b.orbitKm * UNITS_PER_KM * Math.sin(L) };
}

/** Places the Sun, planets, and Moon to scale, where they are `days` days after the J2000 epoch
 *  (by default, today), with the Earth at (ex, ey) and the Moon in the direction (dirX, dirY) from
 *  it. Planets are at rest in the rest frame: their orbital speeds are around 0.01% of the speed of
 *  light. */
function placeSolarSystem(ex: number, ey: number, dirX: number, dirY: number, days = DAYS_SINCE_J2000): Body[] {
  const k = UNITS_PER_KM;
  const lon = (b: BodyData) => ((b.L0 + (b.rate * days) / 36525) * Math.PI) / 180;
  const earth = PLANETS[2];
  const le = lon(earth);
  const sunX = ex - earth.orbitKm * k * Math.cos(le);
  const sunY = ey + earth.orbitKm * k * Math.sin(le);
  const bodies: Body[] = [
    {
      name: SUN.name, x: sunX, y: sunY, r: SUN.radiusKm * k, src: SUN.src, orbitX: 0, orbitY: 0, orbitR: 0,
      GM: GM_KM3.Sun * k ** 3, kind: "body", glow: true,
    },
  ];
  for (const b of PLANETS) {
    const L = lon(b);
    bodies.push({
      name: b.name,
      x: sunX + b.orbitKm * k * Math.cos(L),
      y: sunY - b.orbitKm * k * Math.sin(L),
      r: b.radiusKm * k, src: b.src,
      orbitX: sunX, orbitY: sunY, orbitR: b.orbitKm * k,
      GM: GM_KM3[b.name] * k ** 3, kind: "body",
    });
  }
  const md = MOON.orbitKm * k;
  bodies.push({
    name: MOON.name,
    x: ex + md * dirX,
    y: ey + md * dirY,
    r: MOON.radiusKm * k, src: MOON.src,
    orbitX: ex, orbitY: ey, orbitR: md,
    GM: GM_KM3.Moon * k ** 3, kind: "body",
  });
  return bodies;
}

// ─── Maps ──────────────────────────────────────────────────────────────────────────────────────────

/** The settings that count for a map's standard best times. */
interface Standard {
  /** Speed of light, in units per second. */
  c: number;
  /** Engine power, in c per second. */
  thrust: number;
  gravity: boolean;
}

interface MapDef {
  id: string;
  name: string;
  /** Control points of the course centerline, traversed in order. */
  points: [number, number][];
  trackWidth: number;
  /** Distance between centerline samples, and the number of samples between gates. */
  sampleSpacing: number;
  gateEvery: number;
  /** Distance along the spline from its first control point to the start line. */
  startOffset: number;
  laps: number;
  /** Zoom (log₁₀ of the magnification) to start the map at. */
  zoom: number;
  bodies: (track: Track) => Body[];
  standard: Standard;
  /** Whether a nebula fills the space around the course. */
  nebula?: boolean;
  /** Checkpoints to reach in order instead of gates: circles around bodies, which count when the
   *  ship comes within them from any direction. The first is the start and finish. The course is
   *  then only a suggested route. */
  zones?: Zone[];
  /** The fraction of the speed of light at which the engines cut out (default MAX_BETA). */
  maxBeta?: number;
  /** Where the ship starts, if not just behind the start of the course. */
  start?: { x: number; y: number };
  /** Whether the Lorentz contraction is turned on when the map is chosen (on unless this says no). */
  lorentz?: boolean;
  /** Whether the course runs one way, from its first control point to its last, instead of around a
   *  loop. The race then ends at the last checkpoint instead of back at the start. Only for a map
   *  with zones. */
  open?: boolean;
  /** The region the map of the course shows, if not just the course. */
  mapBounds?: Bounds;
  /** Whether the map is left out of the list of maps, while it is unfinished. */
  disabled?: boolean;
}

/** A checkpoint: a circle of radius r around the body named `name`, centered at (x, y). */
interface Zone {
  name: string;
  x: number;
  y: number;
  r: number;
}

/** The course of the nebula circuit. */
const NEBULA_CIRCUIT: [number, number][] = [
  [0, 0], [9000, 0], [11000, 1200], [11000, 3000], [9500, 4000], [6000, 3600], [4500, 5200],
  [6000, 7000], [10000, 7600], [11500, 9000], [10000, 10500], [2000, 10500], [-1000, 9000],
  [-1500, 5000], [-1000, 1500],
].map(([x, y]) => [x * 0.6, y * 0.6] as [number, number]);

/** Dense "giant" planets for the slalom: compactness r_s/R = 0.3, far beyond any real planet. */
function placeSlalomBodies(): Body[] {
  const giant = (name: string, x: number, y: number, r: number, compactness: number, src: Source): Body => ({
    name, x, y, r, src, kind: "body", GM: (compactness * r * REAL_C2) / 2, orbitX: 0, orbitY: 0, orbitR: 0,
  });
  return [
    giant("Atlas", 1500, -80, 300, 0.3, { T: SUNLIGHT, lambda: 610, tint: [1, 0.6, 0.35] }),
    giant("Boreas", 3000, -620, 300, 0.3, { T: SUNLIGHT, lambda: 480, tint: [0.45, 0.65, 1] }),
    giant("Cronus", 4500, -80, 300, 0.3, { T: SUNLIGHT, lambda: 560, tint: [0.8, 0.8, 0.6] }),
    giant("Dione", 6000, -620, 300, 0.3, { T: SUNLIGHT, lambda: 520, tint: [0.5, 0.95, 0.6] }),
    giant("Eos", 7500, -80, 300, 0.3, { T: SUNLIGHT, lambda: 640, tint: [1, 0.45, 0.4] }),
    giant("Helios", 4500, 1450, 600, 0.05, { T: 5000, lambda: 590 }),
  ];
}

/** The slingshot map: black holes in a row, SLINGSHOT_SPACING apart, with the course looping around
 *  each of them at distance SLINGSHOT_RADIUS. */
const SLINGSHOT_HOLES = 4;
const SLINGSHOT_SPACING = 1600;
const SLINGSHOT_RADIUS = 500;

/** The slingshot black holes, with very different masses, given by their Schwarzschild radii (which
 *  are proportional to mass). The course loops around each at SLINGSHOT_RADIUS = 500, which is 33
 *  horizon radii from Wisp but only 3.1 from Behemoth, just outside its innermost stable orbit. */
const SLINGSHOT_HOLE_SIZES: [string, number][] = [["Wisp", 15], ["Behemoth", 160], ["Sprite", 40], ["Titan", 100]];

function placeSlingshotBodies(): Body[] {
  return SLINGSHOT_HOLE_SIZES.slice(0, SLINGSHOT_HOLES).map(([name, rs], k) => ({
    name, x: k * SLINGSHOT_SPACING, y: 0, r: (rs * REAL_C2) / C2, src: { T: 0, lambda: 0 }, kind: "blackhole" as const,
    GM: (rs * REAL_C2) / 2, orbitX: 0, orbitY: 0, orbitR: 0,
  }));
}

/** A chain of figure eights through the black holes. The course goes out along the wave
 *  y = R cos(πx/D), passing below and above the holes in turn, wraps around the last hole, comes
 *  back along the mirror image y = −R cos(πx/D), and wraps around the first hole. The two waves
 *  cross between each pair of holes, so the course loops around each hole, alternating between
 *  clockwise and counterclockwise. Near each hole, the wave's radius of curvature, D²/(π²R), is
 *  close to R, so each loop is nearly a circle around its hole. */
function figureEightChain(): [number, number][] {
  const D = SLINGSHOT_SPACING;
  const R = SLINGSHOT_RADIUS;
  const end = (SLINGSHOT_HOLES - 1) * D;
  const points: [number, number][] = [];
  const steps = 8 * (SLINGSHOT_HOLES - 1);
  for (let i = 0; i < steps; i++) {
    const x = (end * i) / steps;
    points.push([x, R * Math.cos((Math.PI * x) / D)]);
  }
  // Around the last hole, from the outward wave to the return wave.
  const sign = Math.cos((Math.PI * end) / D); // +1 if the outward wave ends below the hole
  for (let i = 0; i < 8; i++) {
    const a = sign * (Math.PI / 2 - (Math.PI * i) / 8);
    points.push([end + R * Math.cos(a), R * Math.sin(a)]);
  }
  for (let i = 0; i < steps; i++) {
    const x = end - (end * i) / steps;
    points.push([x, -R * Math.cos((Math.PI * x) / D)]);
  }
  // Around the first hole, from the return wave back to the start of the outward wave.
  for (let i = 0; i < 8; i++) {
    const a = -Math.PI / 2 - (Math.PI * i) / 8;
    points.push([R * Math.cos(a), R * Math.sin(a)]);
  }
  return points;
}

/** A smooth figure eight around the Earth and Moon: a lemniscate of Bernoulli whose foci are the
 *  Earth, at (0, 0), and the Moon, 384 units away at (384, 0), stretched vertically by 1.5 to make its
 *  loops rounder. It passes no closer than 80 units to either body and crosses itself at right
 *  angles halfway between them. */
function lemniscatePoints(): [number, number][] {
  const a = 192; // half the distance between the foci
  const stretch = 1.5;
  const points: [number, number][] = [];
  const n = 48;
  for (let i = 0; i < n; i++) {
    const t = (2 * Math.PI * i) / n;
    const d = 1 + Math.sin(t) ** 2;
    points.push([a + (a * Math.SQRT2 * Math.cos(t)) / d, (stretch * a * Math.SQRT2 * Math.sin(t) * Math.cos(t)) / d]);
  }
  return points;
}

/** The solar system tour's stops, in order: out from the Earth past Mars and Jupiter to Uranus, and
 *  back past Saturn and the Sun. Mercury and Venus, near the Sun, and Neptune, far out beyond
 *  Uranus, are left out. */
const TOUR_STOPS = ["Earth", "Mars", "Jupiter", "Uranus", "Saturn", "Sun"];
/** The tour's checkpoints are circles of this radius around its stops. Its suggested route passes
 *  TOUR_PASS units from each stop, on the outside of the turn there, so it doesn't run into it. */
const TOUR_ZONE_RADIUS = 40000;
const TOUR_PASS = 5000;
/** The engines cut out at this fraction of the speed of light on the tour, where γ ≈ 2236. */
const TOUR_MAX_BETA = 0.9999999;

/** Where the tour's stops are, with the Sun at (0, 0). */
const TOUR_ZONES: Zone[] = TOUR_STOPS.map(name => {
  const planet = PLANETS.find(b => b.name === name);
  const { x, y } = planet ? planetPosition(planet, TOUR_DAYS) : { x: 0, y: 0 };
  return { name, x, y, r: TOUR_ZONE_RADIUS };
});

/** The ship starts the tour halfway between the Earth and the Moon. */
const TOUR_START = (() => {
  const earth = planetPosition(PLANETS[2], TOUR_DAYS);
  return { x: earth.x + (MOON.orbitKm * UNITS_PER_KM) / 2, y: earth.y };
})();

/** The tour's suggested route: a smooth loop with long, sweeping curves past each stop, starting
 *  where the ship starts. */
function solarTourRoute(): [number, number][] {
  const n = TOUR_ZONES.length;
  const waypoints = TOUR_ZONES.map((z, i) => {
    if (z.name === "Earth") return [TOUR_START.x, TOUR_START.y] as [number, number];
    // The inside of the turn at this stop is between the directions to the stops before and after.
    const a = TOUR_ZONES[(i - 1 + n) % n];
    const b = TOUR_ZONES[(i + 1) % n];
    const ax = (a.x - z.x) / Math.hypot(a.x - z.x, a.y - z.y);
    const ay = (a.y - z.y) / Math.hypot(a.x - z.x, a.y - z.y);
    const bx = (b.x - z.x) / Math.hypot(b.x - z.x, b.y - z.y);
    const by = (b.y - z.y) / Math.hypot(b.x - z.x, b.y - z.y);
    const len = Math.hypot(ax + bx, ay + by);
    return [z.x - ((ax + bx) / len) * TOUR_PASS, z.y - ((ay + by) / len) * TOUR_PASS] as [number, number];
  });
  return smoothLoop(waypoints, 20000);
}

/** The Sun, planets, and Moon for the solar system tour, with the Moon in the direction +x from the
 *  Earth. */
function placeTourBodies(): Body[] {
  const earth = planetPosition(PLANETS[2], TOUR_DAYS);
  return placeSolarSystem(earth.x, earth.y, 1, 0, TOUR_DAYS);
}

/** The black hole drag race: a star DRAG_DISTANCE units away, straight ahead, and a black hole,
 *  Runaway, that streaks past at DRAG_HOLE_BETA of the speed of light, toward the star, along a path
 *  DRAG_HOLE_OFFSET units to the side of the start. It passes closest to the start
 *  DRAG_HOLE_ARRIVAL seconds of rest-frame time after the race starts. */
const DRAG_DISTANCE = 16000;
const DRAG_HOLE_BETA = 0.6;
const DRAG_HOLE_OFFSET = 1200;
const DRAG_HOLE_ARRIVAL = 12;
/** Runaway's Schwarzschild radius at the real speed of light. */
const DRAG_HOLE_RS = 400;
const DRAG_STAR_RADIUS = 150;

const DRAG_ZONES: Zone[] = [
  { name: "Start", x: 0, y: 0, r: 300 },
  { name: "Beacon", x: DRAG_DISTANCE, y: 0, r: 500 },
];

/** The drag race's star, Beacon, and Runaway. Runaway's speed is a fraction of the current speed of
 *  light, so it can't outrun light when the speed of light is lowered. */
function placeDragRaceBodies(): Body[] {
  const vx = DRAG_HOLE_BETA * C;
  const x0 = -vx * DRAG_HOLE_ARRIVAL;
  return [
    {
      name: "Beacon", x: DRAG_DISTANCE, y: 0, r: DRAG_STAR_RADIUS, src: { T: 9500, lambda: 470 }, kind: "body",
      glow: true, GM: (1e-5 * DRAG_STAR_RADIUS * REAL_C2) / 2, orbitX: 0, orbitY: 0, orbitR: 0,
    },
    {
      name: "Runaway", x: x0, y: DRAG_HOLE_OFFSET, r: (DRAG_HOLE_RS * REAL_C2) / C2, src: { T: 0, lambda: 0 },
      kind: "blackhole", GM: (DRAG_HOLE_RS * REAL_C2) / 2, orbitX: 0, orbitY: 0, orbitR: 0,
      motion: { x0, y0: DRAG_HOLE_OFFSET, vx, vy: 0 },
    },
  ];
}

const MAPS: MapDef[] = ([
  {
    id: "earth-moon",
    name: "Earth and Moon",
    points: lemniscatePoints(),
    trackWidth: 70,
    sampleSpacing: 10,
    gateEvery: 20,
    startOffset: 120,
    laps: 3,
    zoom: 0.3,
    bodies: () => placeSolarSystem(0, 0, 1, 0),
    standard: { c: 300, thrust: 0.2, gravity: true },
  },
  {
    id: "nebula-circuit",
    name: "Nebula circuit",
    points: NEBULA_CIRCUIT,
    trackWidth: 420,
    sampleSpacing: 40,
    gateEvery: 30,
    startOffset: 1500,
    laps: 2,
    zoom: 0,
    bodies: () => [],
    standard: { c: 300, thrust: 1, gravity: true },
    nebula: true,
  },
  {
    id: "solar-tour",
    name: "Solar system tour",
    points: solarTourRoute(),
    trackWidth: 4000,
    sampleSpacing: 500,
    gateEvery: 2000,
    startOffset: 0,
    laps: 1,
    zoom: -0.6,
    bodies: placeTourBodies,
    standard: { c: 300, thrust: 2, gravity: true },
    zones: TOUR_ZONES,
    maxBeta: TOUR_MAX_BETA,
    start: TOUR_START,
    // At γ ≈ 2236, the contraction squeezes the whole solar system into a sliver.
    lorentz: false,
  },
  {
    id: "planet-run",
    name: "Planet run",
    // A wide, irregular loop with gates far apart.
    points: [[0, 0], [7000, -1500], [12000, 1000], [11000, 6000], [6000, 7500], [1500, 5000],
             [-2000, 6500], [-4500, 3000]].map(([x, y]) => [x * 0.65, y * 0.65] as [number, number]),
    trackWidth: 1400,
    sampleSpacing: 40,
    gateEvery: 63,
    startOffset: 600,
    laps: 2,
    zoom: -0.15,
    bodies: placePlanetRunBodies,
    standard: { c: 300, thrust: 1, gravity: true },
  },
  {
    id: "slingshot",
    name: "Black hole slingshot",
    points: figureEightChain(),
    trackWidth: 300,
    sampleSpacing: 40,
    gateEvery: 30,
    startOffset: 600,
    laps: 2,
    zoom: 0,
    bodies: placeSlingshotBodies,
    standard: { c: 300, thrust: 0.5, gravity: true },
  },
  {
    id: "slalom",
    name: "Giants' slalom (fantasy)",
    points: [[0, 0], [1500, -700], [3000, 0], [4500, -700], [6000, 0], [7500, -700], [9000, 0],
             [10200, 1200], [9000, 2600], [4500, 3000], [0, 2600], [-1200, 1200]],
    trackWidth: 300,
    sampleSpacing: 40,
    gateEvery: 30,
    startOffset: 300,
    laps: 2,
    zoom: 0,
    bodies: placeSlalomBodies,
    standard: { c: 300, thrust: 0.5, gravity: true },
  },
  {
    id: "drag-race",
    name: "Black hole drag race (fantasy)",
    // Unfinished, so left out of the list of maps for now.
    disabled: true,
    // A straight strip from the start to the star.
    points: [[-500, 0], [DRAG_DISTANCE, 0]],
    trackWidth: 1000,
    sampleSpacing: 40,
    gateEvery: 30,
    startOffset: 0,
    laps: 1,
    zoom: -0.5,
    bodies: placeDragRaceBodies,
    standard: { c: 300, thrust: 0.02, gravity: true },
    zones: DRAG_ZONES,
    start: { x: 0, y: 0 },
    open: true,
    // The strip, and Runaway's path from where it is when the race starts.
    mapBounds: {
      minX: -DRAG_HOLE_BETA * REAL_C * DRAG_HOLE_ARRIVAL - 600, maxX: DRAG_DISTANCE + 600,
      minY: -800, maxY: DRAG_HOLE_OFFSET + 600,
    },
  },
] satisfies MapDef[]).filter(m => !m.disabled);

let currentMap: MapDef = MAPS[0];
/** Engine power, in c per second. */
let thrustSetting = DEFAULT_THRUST;

let bodiesCache: { track: Track; c: number; map: MapDef; bodies: Body[] } | null = null;

function placeBodies(track: Track): Body[] {
  if (!bodiesCache || bodiesCache.track !== track || bodiesCache.c !== C || bodiesCache.map !== currentMap) {
    bodiesCache = { track, c: C, map: currentMap, bodies: currentMap.bodies(track) };
  }
  return bodiesCache.bodies;
}

/** Whether the current physics settings are the current map's standard ones. */
function isStandard(): boolean {
  const std = currentMap.standard;
  return C === std.c && thrustSetting === std.thrust && gravityOn === std.gravity && gameSpeed === 1;
}

interface Track {
  /** Centerline samples, evenly spaced by arclength. */
  cx: number[];
  cy: number[];
  /** Unit tangents. */
  tx: number[];
  ty: number[];
  lx: number[];
  ly: number[];
  rx: number[];
  ry: number[];
  /** Sample indices of the gates; gate 0 is the start/finish line. Unused on a map with zones. */
  gates: number[];
  /** The map's checkpoints, if it has them instead of gates (see MapDef.zones). */
  zones: Zone[] | null;
  /** Where the ship starts, if not just behind the start of the course. */
  start: { x: number; y: number } | null;
  length: number;
  width: number;
  laps: number;
  /** See MapDef.open. */
  open: boolean;
  /** The region the map of the course shows (see MapDef.mapBounds). */
  minX: number;
  maxX: number;
  minY: number;
  maxY: number;
}

/** The number of checkpoints per lap: gates, or zones on a map with zones. */
function checkpointCount(track: Track): number {
  return track.zones ? track.zones.length : track.gates.length;
}

/** The number of checkpoints passed when the race is over: every checkpoint of every lap, and the
 *  start again; or, on a course that runs one way, every checkpoint once. */
function finishCount(track: Track): number {
  return track.open ? checkpointCount(track) : track.laps * checkpointCount(track) + 1;
}

/** Where checkpoint k is: the middle of a gate, or the center of a zone. */
function checkpointAt(track: Track, k: number): { x: number; y: number } {
  if (track.zones) return track.zones[k];
  const gi = track.gates[k];
  return { x: track.cx[gi], y: track.cy[gi] };
}

function buildTrack(map: MapDef): Track {
  const points = map.points;
  const width = map.trackWidth;
  const open = map.open ?? false;
  // Catmull–Rom spline through the control points, densely sampled: closed, or on an open course,
  // from the first control point to the last, with the end points repeated to end the curve.
  const dense: [number, number][] = [];
  const n = points.length;
  const point = (i: number) => open ? points[Math.max(0, Math.min(n - 1, i))] : points[(i + n) % n];
  for (let i = 0; i < (open ? n - 1 : n); i++) {
    const p0 = point(i - 1);
    const p1 = point(i);
    const p2 = point(i + 1);
    const p3 = point(i + 2);
    for (let k = 0; k < 200; k++) {
      const t = k / 200;
      const t2 = t * t;
      const t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) =>
        0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      dense.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1])]);
    }
  }
  if (open) dense.push(points[n - 1]);
  // Resample evenly by arclength.
  const cum = [0];
  for (let i = 1; i < dense.length + (open ? 0 : 1); i++) {
    const a = dense[i - 1];
    const b = dense[i % dense.length];
    cum.push(cum[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1]));
  }
  const length = cum[cum.length - 1];
  // A loop has `count` samples, the last one spacing before the first; an open course has samples
  // at both ends.
  const count = open ? Math.max(2, Math.round(length / map.sampleSpacing) + 1)
    : Math.round(length / map.sampleSpacing / map.gateEvery) * map.gateEvery;
  const spacing = length / (open ? count - 1 : count);
  const startOffset = open ? 0 : map.startOffset;
  const cx: number[] = [];
  const cy: number[] = [];
  let j = 0;
  for (let i = 0; i < count; i++) {
    const s = open ? Math.min(i * spacing, length) : (i * spacing + startOffset) % length;
    if (cum[j] > s) j = 0; // wrapped around past the end of the loop
    while (j + 2 < cum.length && cum[j + 1] < s) j++;
    const f = (s - cum[j]) / (cum[j + 1] - cum[j]);
    const a = dense[j];
    const b = dense[(j + 1) % dense.length];
    cx.push(a[0] + f * (b[0] - a[0]));
    cy.push(a[1] + f * (b[1] - a[1]));
  }
  const tx: number[] = [], ty: number[] = [], lx: number[] = [], ly: number[] = [], rx: number[] = [], ry: number[] = [];
  for (let i = 0; i < count; i++) {
    // One-sided at the ends of an open course.
    const a = open ? Math.max(0, i - 1) : (i - 1 + count) % count;
    const b = open ? Math.min(count - 1, i + 1) : (i + 1) % count;
    const dx = cx[b] - cx[a];
    const dy = cy[b] - cy[a];
    const len = Math.hypot(dx, dy);
    tx.push(dx / len);
    ty.push(dy / len);
    // With y pointing down, (ty, -tx) points to the left of the direction of travel.
    lx.push(cx[i] + (dy / len) * width / 2);
    ly.push(cy[i] - (dx / len) * width / 2);
    rx.push(cx[i] - (dy / len) * width / 2);
    ry.push(cy[i] + (dx / len) * width / 2);
  }
  const gates: number[] = [];
  for (let i = 0; i < count; i += map.gateEvery) gates.push(i);
  return {
    cx, cy, tx, ty, lx, ly, rx, ry, gates, zones: map.zones ?? null, start: map.start ?? null, length, width, laps: map.laps, open,
    ...(map.mapBounds ?? {
      minX: Math.min(...lx, ...rx), maxX: Math.max(...lx, ...rx),
      minY: Math.min(...ly, ...ry), maxY: Math.max(...ly, ...ry),
    }),
  };
}

// ─── Small helpers ─────────────────────────────────────────────────────────────────────────────────

/** Relativistic velocity addition, with the current speed of light (see R.addVelocities). */
function addVelocities(vx: number, vy: number, wx: number, wy: number): { x: number; y: number } {
  return R.addVelocities(C, vx, vy, wx, wy);
}

// ─── Blackbody colors ──────────────────────────────────────────────────────────────────────────────

const BB_MIN_LOG = Math.log(300);
const BB_MAX_LOG = Math.log(400000);
const BB_STEPS = 400;

const BB_TABLE: [number, number, number][] = [];
for (let i = 0; i <= BB_STEPS; i++) {
  BB_TABLE.push(blackbodyRGB(Math.exp(BB_MIN_LOG + (i / BB_STEPS) * (BB_MAX_LOG - BB_MIN_LOG))));
}
const colorCache = new Map<string, string>();

/** Color (0–255 per channel) and brightness (0–1) of a light source seen with Doppler factor D
 *  (observed / emitted frequency), and a key naming the color. */
function shiftedLight(src: Source, D: number): { rgb: [number, number, number]; brightness: number; key: string } {
  if (colorMode === "off" && src.offColor) return { rgb: src.offColor, brightness: 1, key: `o${src.offColor.join()}` };
  if (blackbodyColors()) {
    // A blackbody at temperature T looks like a blackbody at temperature D·T. Below 1000 K the color
    // stops changing, but the light keeps getting dimmer, since its brightness falls like D⁴.
    const T = src.T * D;
    const idx = Math.round(((Math.log(Math.max(T, 300)) - BB_MIN_LOG) / (BB_MAX_LOG - BB_MIN_LOG)) * BB_STEPS);
    const i = Math.min(BB_STEPS, Math.max(0, idx));
    let rgb = BB_TABLE[i];
    if (src.tint) rgb = [rgb[0] * src.tint[0], rgb[1] * src.tint[1], rgb[2] * src.tint[2]];
    return { rgb, brightness: Math.min(1, Math.max(0.07, Math.pow(Math.min(D, 1), 3))), key: `b${i}` };
  }
  // A single wavelength λ is received as λ / D. Light shifted out of the visible range is drawn
  // as blue-violet (ultraviolet) or deep red (infrared), dimmer than visible light, so the course
  // stays visible.
  const l = Math.round(src.lambda / D);
  return {
    rgb: WL_TABLE[Math.min(760, Math.max(415, l)) - 415],
    brightness: l < 380 ? Math.max(0.6, 1 - (380 - l) / 80) : l > 780 ? Math.max(0.45, 1 - (l - 780) / 150) : 1,
    key: `w${Math.min(1000, Math.max(250, l))}`,
  };
}

/** wavelengthRGB for each whole wavelength from 415 to 760 nm. */
const WL_TABLE: [number, number, number][] = Array.from({ length: 760 - 415 + 1 }, (_, i) => wavelengthRGB(415 + i));

/** CSS color of a light source seen with Doppler factor D (observed / emitted frequency), with
 *  `alpha` scaling its opacity. `minBrightness` keeps a strongly redshifted source from fading below
 *  that brightness, and `lighten` mixes that fraction of white into the color, so dark shifted
 *  colors stay visible on the dark background. */
function sourceColor(src: Source, D: number, alpha = 1, minBrightness = 0, lighten = 0): string {
  let { rgb, brightness, key } = shiftedLight(src, D);
  if (lighten > 0) rgb = [rgb[0] + (255 - rgb[0]) * lighten, rgb[1] + (255 - rgb[1]) * lighten, rgb[2] + (255 - rgb[2]) * lighten];
  const a = Math.round(Math.min(1, alpha * Math.max(brightness, minBrightness)) * 40);
  key += `|${a}|${src.tint && blackbodyColors() ? src.tint.join() : ""}|${lighten}`;
  let str = colorCache.get(key);
  if (!str) {
    str = `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${a / 40})`;
    colorCache.set(key, str);
  }
  return str;
}

// ─── Game state ────────────────────────────────────────────────────────────────────────────────────

interface Ship {
  x: number;
  y: number;
  /** Proper velocity γv, in world units per second of ship time. */
  ux: number;
  uy: number;
  heading: number;
  /** Rest-frame time at the ship, measured from the start signal. */
  t: number;
  /** Ship's own clock, measured from the start signal. */
  tau: number;
}

/** "ready": waiting at the start line, with the clocks stopped, until the first thrust. */
type Phase = "ready" | "racing" | "finished";

interface State {
  ship: Ship;
  phase: Phase;
  /** Gates passed in order; the race ends after passing gate 0 for the (laps + 1)th time. */
  passed: number;
  thrusting: boolean;
  recording: GhostSample[];
  lastSampleTau: number;
  result: Run | null;
  /** Rank of the finished run among the best runs, or 0 if it didn't make the list. */
  newRank: number;
  /** Whether the speed of light, the system, or gravity changed during the race, which keeps the run
   *  from counting. */
  rulesChanged: boolean;
  /** The storage key for the settings at the start signal, where this run's time can be saved. */
  startKey: string;
  /** Whether the settings at the start signal were the map's standard ones. */
  standardAtStart: boolean;
  /** This run's gate times, for the history of every run; null until the race starts. */
  record: RunRecord | null;
  /** Whether the record has gate times that haven't been saved. */
  recordChanged: boolean;
  /** Whether a finished run with custom settings can still be saved. */
  awaitingSave: boolean;
  /** Ship time left before the ship reappears after a crash; zero when flying. */
  crashTimer: number;
  crashedInto: string;
  /** Recent positions, left at rest in the rest frame. */
  trail: { x: number; y: number; t: number; tau: number }[];
  lastTrailTau: number;
  /** Debris from a crash, at rest-frame positions. */
  sparks: { x: number; y: number; vx: number; vy: number; life: number }[];
  /** Ship time spent flying in the race, which excludes the returns after crashes. A crash rewinds
   *  it along with the ship. */
  flightTau: number;
  /** Snapshots of the ship throughout the race's flight, for rewinding after a crash. The whole race
   *  is kept, since back-to-back crashes can rewind further and further back. */
  history: Snapshot[];
  /** Snapshots taken at the start (index 0) and as the ship passed each gate (index = gates passed). */
  checkpoints: Snapshot[];
  /** The point a crash goes back to if it was at least REWIND_TIME seconds of flight earlier: the last
   *  gate passed, or the point the last crash went back to, whichever is more recent. */
  anchor: Snapshot;
  /** Where the ship crashed, and the snapshot it returns to. */
  crashFrom: { x: number; y: number; heading: number };
  restoreTo: Snapshot;
  /** Wall-clock time (performance.now(), in ms) at which each gate was last passed, by gate index, for
   *  the green flash that shows the gate was cleared. */
  gateFlashAt: Map<number, number>;
}

/** The ship's state at one moment of flight. Returning to a snapshot restores its velocity too, so a
 *  crash can't be used to shed speed. */
interface Snapshot {
  flightTau: number;
  x: number;
  y: number;
  ux: number;
  uy: number;
  heading: number;
  passed: number;
}

/** After a crash, the ship goes back to the last gate if it passed it at least this many seconds of
 *  flight earlier, and otherwise to where it was this many seconds before the crash. */
const REWIND_TIME = 2;
/** How long, in seconds of wall-clock time, a gate flashes green after the ship passes it. */
const GATE_FLASH_TIME = 0.8;
const GATE_FLASH_RGB = "70, 235, 130";
/** The dashed line along the path of a moving body. */
const MOVING_PATH_COLOR = "rgba(255, 207, 138, 0.4)";
/** Seconds of wall-clock time that a passed gate's posts stay hidden, and then take to fade back in. */
const GATE_POSTS_HIDDEN_TIME = 6;
const GATE_POSTS_FADE_IN_TIME = 3;
const HISTORY_INTERVAL = 0.05;

function snapshot(state: State): Snapshot {
  const ship = state.ship;
  return {
    flightTau: state.flightTau, x: ship.x, y: ship.y, ux: ship.ux, uy: ship.uy, heading: ship.heading,
    passed: state.passed,
  };
}

function newState(track: Track): State {
  const back = 3; // start a few samples behind the start line, unless the map says where
  const at = track.start ?? { x: track.cx[track.cx.length - back], y: track.cy[track.cx.length - back] };
  const start: Snapshot = {
    flightTau: 0, x: at.x, y: at.y, ux: 0, uy: 0, heading: Math.atan2(track.ty[0], track.tx[0]),
    passed: 0,
  };
  return {
    ship: {
      x: at.x, y: at.y, ux: 0, uy: 0,
      heading: Math.atan2(track.ty[0], track.tx[0]),
      t: 0, tau: 0,
    },
    phase: "ready",
    passed: 0,
    thrusting: false,
    recording: [],
    lastSampleTau: -Infinity,
    result: null,
    newRank: 0,
    rulesChanged: false,
    startKey: "",
    standardAtStart: true,
    record: null,
    recordChanged: false,
    awaitingSave: false,
    crashTimer: 0,
    crashedInto: "",
    trail: [],
    lastTrailTau: -Infinity,
    sparks: [],
    flightTau: 0,
    history: [],
    checkpoints: [start],
    anchor: start,
    crashFrom: { x: 0, y: 0, heading: 0 },
    restoreTo: start,
    gateFlashAt: new Map(),
  };
}

/** The masses that curve spacetime: the current bodies, or none with gravity off. Moving bodies
 *  pull on the ship (see step) but are left out here, so they don't slow clocks. */
function activeMasses(): Body[] {
  return gravityOn ? currentMasses : [];
}

/** See R.metricFactor. */
function metricFactor(x: number, y: number): number {
  return R.metricFactor(x, y, activeMasses(), C);
}

/** The ship's motion in curved spacetime (see R.kinematics). */
function kinematics(ship: Ship): R.Kinematics {
  return R.kinematics(ship, activeMasses(), C);
}

function gammaOf(ship: Ship): number {
  return kinematics(ship).g;
}

function velocityOf(ship: Ship): { vx: number; vy: number; g: number } {
  const { vx, vy, g } = kinematics(ship);
  return { vx, vy, g };
}

/** The key for the best runs of the current map with the current settings. Each map has one list
 *  for its standard settings, and a separate list for each combination of custom settings. */
function storageKey(): string {
  const base = `${STORAGE_KEY}-${currentMap.id}`;
  return isStandard() ? base
    : `${base}-custom-c${C}-e${thrustSetting}${gravityOn ? "" : "-nogravity"}${gameSpeed === 1 ? "" : `-x${gameSpeed}`}`;
}

// Each list of best runs is stored in two parts, so that a full storage can't cost a best time: the
// times themselves, which are tiny, under the list's key; and each run's ghost recording under its own
// key. If a recording doesn't fit, its run keeps its place on the list without a ghost.

function newRunId(): string {
  return `${Date.now().toString(36)}${Math.floor(Math.random() * 1e6).toString(36)}`;
}

/** Loads the best runs saved under `key`, fastest first, with their ghost recordings. (Earlier
 *  versions stored each run's recording inside the list; those are kept until the list is saved.) */
function loadBests(key: string): Run[] {
  const parsed = loadJSON<(Run & { samples?: GhostSample[] })[]>(key);
  if (!Array.isArray(parsed)) return [];
  return parsed
    .filter(r => typeof r?.t === "number" && typeof r?.tau === "number")
    .map(r => Array.isArray(r.samples)
      ? { ...r, id: r.id ?? newRunId() }
      : { id: r.id, t: r.t, tau: r.tau, samples: r.id ? decodeGhost(loadJSON<StoredGhost>(ghostKey(key, r.id))) : [] })
    .sort((a, b) => a.t - b.t);
}

/** Saves the best runs under `key`: the times first, then any ghost recordings not yet stored, and
 *  removes the recordings of runs that are no longer on the list. */
function saveBests(runs: Run[], key: string): void {
  for (const run of runs) run.id ??= newRunId();
  saveJSON(key, runs.map(r => ({ id: r.id, t: r.t, tau: r.tau })));
  const keep = new Set(runs.map(r => ghostKey(key, r.id!)));
  try {
    for (const run of runs) {
      const gk = ghostKey(key, run.id!);
      if (run.samples.length === 0 || localStorage.getItem(gk) !== null) continue;
      try {
        localStorage.setItem(gk, JSON.stringify(encodeGhost(run.samples)));
      } catch {
        // Storage is full: the run stays on the list without a ghost.
      }
    }
    const stale: string[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(`${key}${GHOST_SEPARATOR}`) && !keep.has(k)) stale.push(k);
    }
    stale.forEach(k => localStorage.removeItem(k));
  } catch {
    // Storage is unavailable.
  }
}

/** Maps renamed since best times were first saved under them: old id → new id. The nebula circuit's
 *  course was the grand loop's, which ran through the solar system. */
const RENAMED_MAPS: Record<string, string> = { "grand-loop": "nebula-circuit" };

/** The storage key that a key saved under a map's old id (a list of best runs or a ghost recording)
 *  now has. Other keys are unchanged. */
function renamedKey(key: string): string {
  for (const [from, to] of Object.entries(RENAMED_MAPS)) {
    const old = `${STORAGE_KEY}-${from}`;
    if (key === old || key.startsWith(`${old}-`) || key.startsWith(`${old}${GHOST_SEPARATOR}`)) {
      return `${STORAGE_KEY}-${to}${key.slice(old.length)}`;
    }
  }
  return key;
}

/** Copies the best runs saved under renamed maps' old ids, with their ghosts, to the new ids, into
 *  each list that is empty or missing. The old lists are kept, so a new list that is emptied (such
 *  as one cleared before its runs were copied) gets the old runs again on the next visit. */
function copyRenamedRuns(): void {
  try {
    const keys: string[] = [];
    for (let i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i)!);
    for (const key of keys) {
      if (key.includes(GHOST_SEPARATOR)) continue;
      const renamed = renamedKey(key);
      if (renamed === key) continue;
      const current = loadJSON<unknown[]>(renamed);
      if (Array.isArray(current) && current.length > 0) continue;
      localStorage.setItem(renamed, localStorage.getItem(key)!);
      for (const k of keys) {
        if (k.startsWith(`${key}${GHOST_SEPARATOR}`)) localStorage.setItem(renamedKey(k), localStorage.getItem(k)!);
      }
    }
  } catch {
    // Storage is unavailable or full.
  }
}

/** Best runs saved by the first version of the game, which had only the nebula circuit's course
 *  (then with the solar system beside it), by the id of the map they now belong to. Each key holds
 *  one run or a list of runs, with their ghost recordings. The lists for the "fantasy" solar system,
 *  which put planets on the course, are left out. */
const LEGACY_RUNS: Record<string, string[]> = {
  "nebula-circuit": ["relativistic-flight-best-v1-c300", "relativistic-flight-best-v1"],
};

/** Fills each map's empty list of best runs (for its standard settings) with its runs from the first
 *  version of the game, which are kept, so an emptied list gets them again on the next visit. */
function copyLegacyRuns(): void {
  for (const [id, keys] of Object.entries(LEGACY_RUNS)) {
    const key = `${STORAGE_KEY}-${id}`;
    if (loadBests(key).length > 0) continue;
    const runs: Run[] = [];
    for (const k of keys) {
      const saved = loadJSON<unknown>(k);
      for (const r of (Array.isArray(saved) ? saved : saved ? [saved] : []) as Partial<Run>[]) {
        if (typeof r?.t !== "number" || typeof r?.tau !== "number" || !Array.isArray(r.samples)) continue;
        if (runs.some(x => x.t === r.t && x.tau === r.tau)) continue;
        insertRun(runs, { t: r.t, tau: r.tau, samples: r.samples });
      }
    }
    if (runs.length > 0) saveBests(runs, key);
  }
}

/** Removes a list of best runs and its ghost recordings. */
function clearBests(key: string): void {
  saveBests([], key);
  try {
    localStorage.removeItem(key);
  } catch {
    // Nothing stored.
  }
}

/** Every saved list of best runs in this browser, by storage key. */
function allSavedLists(): Record<string, Run[]> {
  const lists: Record<string, Run[]> = {};
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (!key?.startsWith(`${STORAGE_KEY}-`) || key.includes(GHOST_SEPARATOR)) continue;
      const runs = loadBests(key);
      if (runs.length > 0) lists[key] = runs;
    }
  } catch {
    // Storage is unavailable.
  }
  return lists;
}

// ─── The history of every run ──────────────────────────────────────────────────────────────────────

/** The history's key for the map and settings of a list of best runs. */
function historyKeyFor(listKey: string): string {
  return historyKey(listKey.slice(STORAGE_KEY.length + 1));
}

/** The fraction of a segment at which it passes checkpoint k of a race (counting on through the laps),
 *  or null if it doesn't. */
function checkpointCrossing(track: Track, k: number, x0: number, y0: number, x1: number, y1: number): number | null {
  const i = k % checkpointCount(track);
  if (track.zones) {
    const z = track.zones[i];
    if (!segmentHitsCircle(x0, y0, x1, y1, z.x, z.y, z.r)) return null;
    // Where the segment enters the circle: the smaller root of |p₀ + f d − z|² = r².
    const [dx, dy, px, py] = [x1 - x0, y1 - y0, x0 - z.x, y0 - z.y];
    const c = px * px + py * py - z.r * z.r;
    if (c <= 0) return 0;
    const a = dx * dx + dy * dy;
    const b = px * dx + py * dy;
    return (-b - Math.sqrt(Math.max(0, b * b - a * c))) / a;
  }
  const g = track.gates[i];
  if (!crossesGate(x0, y0, x1, y1, track.cx[g], track.cy[g], track.tx[g], track.ty[g],
                   track.width / 2, postRadius(track.width))) return null;
  const s0 = (x0 - track.cx[g]) * track.tx[g] + (y0 - track.cy[g]) * track.ty[g];
  const s1 = (x1 - track.cx[g]) * track.tx[g] + (y1 - track.cy[g]) * track.ty[g];
  return s0 / (s0 - s1);
}

/** The history for the map and settings of a list of best runs. The first time it's opened, it starts
 *  with those best runs, with the gate times found from their ghosts. */
function openHistory(listKey: string): RunRecord[] {
  const key = historyKeyFor(listKey);
  const saved = loadHistory(key);
  if (saved) return saved;
  const bests = loadBests(listKey);
  const map = MAPS.find(m => listKey === `${STORAGE_KEY}-${m.id}` || listKey.startsWith(`${STORAGE_KEY}-${m.id}-custom-`));
  if (bests.length === 0 || !map) return [];
  const track = buildTrack(map);
  const n = finishCount(track);
  const now = Date.now();
  const runs = bests.map((run): RunRecord => ({
    id: run.id ?? newRunId(), at: runDate(run.id, now) ?? now, n,
    s: recoverGateTimes(run.samples, run.t, n, (k, x0, y0, x1, y1) => checkpointCrossing(track, k, x0, y0, x1, y1)),
  })).sort((a, b) => a.at - b.at);
  saveHistory(key, runs);
  return runs;
}

/** The names of a map's start, checkpoints, and finish, numbered as on the game's display. */
function progressCourse(map: MapDef): ProgressCourse {
  const track = buildTrack(map);
  const count = checkpointCount(track);
  const labels = ["Start"];
  for (let k = 0; k < finishCount(track) - 1; k++) {
    labels.push(track.zones ? track.zones[k % count].name
      : `Lap ${Math.floor(k / count) + 1}, gate ${(k % count) + 1}${k === 0 ? " (start line)" : ""}`);
  }
  labels.push("Finish");
  return { id: map.id, labels };
}

const TRANSFER_FORMAT = "relativistic-flight-best-times";

/** Merges the lists from a shared file into this browser's lists, keeping the fastest runs of each.
 *  Returns the number of runs added. */
function importLists(text: string): number {
  const data = JSON.parse(text) as { format?: string; lists?: Record<string, unknown> };
  if (data.format !== TRANSFER_FORMAT || typeof data.lists !== "object" || data.lists === null) {
    throw new Error("This file doesn't contain best times from this game.");
  }
  let added = 0;
  for (const [listKey, value] of Object.entries(data.lists)) {
    if (!listKey.startsWith(`${STORAGE_KEY}-`) || listKey.includes(GHOST_SEPARATOR) || !Array.isArray(value)) continue;
    // A file shared before a map was renamed has its runs under the map's old id.
    const key = renamedKey(listKey);
    // The history starts with this browser's best runs, so it must be started before others are added.
    if (openHistory(key).length === 0) saveHistory(historyKeyFor(key), []);
    const runs = loadBests(key);
    for (const run of value as Run[]) {
      const valid = typeof run?.t === "number" && typeof run?.tau === "number" && Array.isArray(run.samples);
      if (!valid || runs.some(r => r.t === run.t && r.tau === run.tau)) continue;
      if (insertRun(runs, run) > 0) added++;
    }
    saveBests(runs, key);
  }
  return added;
}

// ─── Physics update ────────────────────────────────────────────────────────────────────────────────

interface Controls {
  left: boolean;
  right: boolean;
  thrust: boolean;
  brake: boolean;
}

/** Full turns the ship spins while it returns to an earlier point after a crash. */
const CRASH_SPINS = 2;

/** Moves a crashed ship along its way back to the snapshot it returns to. Over CRASH_TIME seconds of
 *  ship time it moves back to the snapshot's position while its velocity grows to the snapshot's
 *  velocity. It spins fastest right after the crash, then slows down and settles at the snapshot's
 *  heading. */
function animateCrash(state: State): void {
  const ship = state.ship;
  const from = state.crashFrom;
  const to = state.restoreTo;
  const progress = 1 - Math.max(0, state.crashTimer) / CRASH_TIME;
  const e = progress * progress * (3 - 2 * progress); // ease in and out
  ship.x = from.x + (to.x - from.x) * e;
  ship.y = from.y + (to.y - from.y) * e;
  // The heading's offset from the final heading shrinks like (1 − progress)³: it starts at the
  // crash heading, plus CRASH_SPINS full turns, and comes to rest at the snapshot's heading.
  let turn = from.heading - to.heading;
  turn -= 2 * Math.PI * Math.floor(turn / (2 * Math.PI));
  ship.heading = to.heading + (turn + CRASH_SPINS * 2 * Math.PI) * (1 - progress) ** 3;
  ship.ux = to.ux * e;
  ship.uy = to.uy * e;
  if (state.crashTimer <= 0) {
    state.crashTimer = 0;
    ship.heading = to.heading;
    state.trail = [];
  }
}

/** Moves each moving body to where it is drawn: at the event on its path that the ship considers
 *  simultaneous with now. */
function placeMovingBodies(bodies: Body[], view: View): void {
  for (const b of bodies) {
    if (!b.motion) continue;
    const at = view.locateMoving(b.motion);
    b.x = at.x;
    b.y = at.y;
  }
}

/** Scratch space for the pull of a moving body. */
const movingPull: [number, number] = [0, 0];

/** Advances the ship by dτ seconds of ship time. Returns true when the race has just finished. */
function step(state: State, track: Track, bodies: Body[], controls: Controls, dtau: number, thrust: number): boolean {
  const ship = state.ship;
  /** The real time this step takes, for the effects that run in real time. */
  const realDt = dtau / gameSpeed;
  state.thrusting = false;
  for (const sp of state.sparks) {
    sp.x += sp.vx * realDt;
    sp.y += sp.vy * realDt;
    sp.life -= realDt;
  }
  state.sparks = state.sparks.filter(sp => sp.life > 0);
  const crashing = state.crashTimer > 0;
  if (crashing) {
    state.crashTimer -= realDt;
    animateCrash(state);
  }
  if (state.phase === "ready" && controls.thrust) {
    state.phase = "racing";
    state.startKey = storageKey();
    state.standardAtStart = isStandard();
    state.record = { id: newRunId(), at: Date.now(), n: finishCount(track), s: [] };
  }
  const canFly = state.crashTimer === 0;

  if (canFly) {
    if (controls.left) ship.heading -= TURN_RATE * realDt;
    if (controls.right) ship.heading += TURN_RATE * realDt;
    const g = gammaOf(ship);
    const uMag = Math.hypot(ship.ux, ship.uy);
    const nx = uMag > 0 ? ship.ux / uMag : 0;
    const ny = uMag > 0 ? ship.uy / uMag : 0;
    if (controls.thrust) {
      // A proper acceleration a' in the ship's frame changes the proper velocity by
      // (a'⊥ + γ a'∥) dτ, where ∥ and ⊥ are relative to the ship's velocity.
      state.thrusting = true;
      const ax = thrust * Math.cos(ship.heading) * dtau;
      const ay = thrust * Math.sin(ship.heading) * dtau;
      const par = ax * nx + ay * ny;
      ship.ux += ax + (g - 1) * par * nx;
      ship.uy += ay + (g - 1) * par * ny;
    }
    if (controls.brake && uMag > 0) {
      const newMag = Math.max(0, uMag - g * thrust * dtau);
      ship.ux = nx * newMag;
      ship.uy = ny * newMag;
    }
    // The engines cut out at the speed limit, though gravity can still speed the ship up.
    const u = Math.hypot(ship.ux, ship.uy);
    if (u > maxU() && u > uMag) {
      const target = Math.max(uMag, maxU());
      ship.ux *= target / u;
      ship.uy *= target / u;
    }
  }

  // Gravity. For a Schwarzschild geodesic, in terms of proper time and the map coordinates, the
  // acceleration toward the mass is (GM/r²)(1 + 3L²/(c²r²)), where L = r × u is the angular
  // momentum per unit mass. The second term is the general-relativistic correction that makes
  // orbits precess and lets a black hole capture fast-moving things. Fields of several bodies are
  // added together.
  if (gravityOn && state.phase !== "ready" && state.crashTimer === 0) {
    for (const b of bodies) {
      if (b.motion) {
        const at = bodyAt(b, ship.t);
        const r = R.movingMassAcceleration(C, b.GM, ship.x - at.x, ship.y - at.y, ship.ux, ship.uy,
                                           b.motion.vx, b.motion.vy, movingPull);
        if (r < b.r) continue;
        ship.ux += movingPull[0] * dtau;
        ship.uy += movingPull[1] * dtau;
        continue;
      }
      const dx = ship.x - b.x;
      const dy = ship.y - b.y;
      const r2 = dx * dx + dy * dy;
      if (r2 < b.r * b.r) continue;
      const r = Math.sqrt(r2);
      const L = dx * ship.uy - dy * ship.ux;
      const a = (b.GM / r2) * (1 + (3 * L * L) / (C2 * r2));
      ship.ux -= ((a * dx) / r) * dtau;
      ship.uy -= ((a * dy) / r) * dtau;
    }
  }

  const { tdot } = kinematics(ship);
  const x0 = ship.x;
  const y0 = ship.y;
  // While returning after a crash, the animation sets the position.
  if (!crashing) {
    ship.x += ship.ux * dtau;
    ship.y += ship.uy * dtau;
  }
  // The clocks start with the race.
  if (state.phase !== "ready") {
    ship.t += tdot * dtau;
    ship.tau += dtau;
  }

  // Crashing into the Sun, a planet, or the Moon, or falling into the black hole.
  if (state.crashTimer === 0 && (ship.x !== x0 || ship.y !== y0)) {
    for (const b of bodies) {
      const at = bodyAt(b, ship.t);
      if (!segmentHitsCircle(x0, y0, ship.x, ship.y, at.x, at.y, b.r)) continue;
      state.crashTimer = CRASH_TIME;
      state.crashedInto = b.kind === "blackhole" ? "Fell through the event horizon!"
        : `Crashed into ${b.name === "Sun" || b.name === "Moon" ? "the " : ""}${b.name}!`;
      state.crashFrom = { x: ship.x, y: ship.y, heading: ship.heading };
      // Go back to the anchor (the last gate, or where the last crash went back to) if it was at least
      // REWIND_TIME seconds of flight ago, and otherwise to where the ship was REWIND_TIME seconds ago
      // (which may be before the last gate). Back-to-back crashes so step back REWIND_TIME at a time,
      // rather than to a gate passed long ago.
      const anchor = state.anchor;
      const back = state.flightTau - REWIND_TIME * gameSpeed;
      const earlier = state.history.filter(h => h.flightTau <= back);
      const target = anchor.flightTau <= back ? anchor : earlier.length > 0 ? earlier[earlier.length - 1] : state.checkpoints[0];
      state.restoreTo = target;
      state.anchor = target;
      if (state.phase === "racing") {
        state.passed = target.passed;
        state.checkpoints.length = target.passed + 1;
      }
      state.flightTau = target.flightTau;
      state.history = state.history.filter(h => h.flightTau <= target.flightTau);
      ship.ux = 0;
      ship.uy = 0;
      for (let k = 0; k < 40; k++) {
        const dir = Math.random() * Math.PI * 2;
        const sp = 40 + Math.random() * 240;
        state.sparks.push({ x: ship.x, y: ship.y, vx: sp * Math.cos(dir), vy: sp * Math.sin(dir), life: 0.5 + Math.random() });
      }
      return false;
    }
  }

  // Flight time and snapshots for rewinding.
  if (state.phase === "racing" && state.crashTimer === 0) {
    state.flightTau += dtau;
    const last = state.history[state.history.length - 1];
    if (!last || state.flightTau - last.flightTau >= HISTORY_INTERVAL) state.history.push(snapshot(state));
  }

  // The trail: markers left at rest where the ship has been.
  if (state.crashTimer === 0 && ship.tau - state.lastTrailTau >= TRAIL_INTERVAL) {
    state.trail.push({ x: ship.x, y: ship.y, t: ship.t, tau: ship.tau });
    state.lastTrailTau = ship.tau;
    while (state.trail.length > 0 && state.trail[0].tau < ship.tau - TRAIL_TIME * gameSpeed) state.trail.shift();
  }

  let finished = false;
  if (state.phase === "racing") {
    // Gates count only when crossed in order and forward (at any angle), and not while the ship
    // returns to its checkpoint after a crash. Flying through a post counts. Zones count when the
    // ship comes within them in order, from any direction.
    const count = checkpointCount(track);
    const k = state.passed % count;
    const flying = !crashing && state.crashTimer === 0;
    let reached = false;
    if (track.zones) {
      const z = track.zones[k];
      reached = segmentHitsCircle(x0, y0, ship.x, ship.y, z.x, z.y, z.r);
    } else {
      const gi = track.gates[k];
      reached = crossesGate(x0, y0, ship.x, ship.y, track.cx[gi], track.cy[gi], track.tx[gi], track.ty[gi],
                            track.width / 2, postRadius(track.width));
    }
    if (flying && reached) {
      state.passed++;
      state.gateFlashAt.set((state.passed - 1) % count, performance.now());
      state.checkpoints.push(snapshot(state));
      state.anchor = state.checkpoints[state.checkpoints.length - 1];
      if (state.record && !state.rulesChanged) {
        recordGate(state.record, state.passed, ship.t);
        state.recordChanged = true;
      }
      if (state.passed === finishCount(track)) {
        state.phase = "finished";
        finished = true;
      }
    }
    if (ship.tau - state.lastSampleTau >= GHOST_SAMPLE_INTERVAL || finished) {
      const { vx, vy } = velocityOf(ship);
      state.recording.push({ t: ship.t, x: ship.x, y: ship.y, h: ship.heading, vx, vy, tau: ship.tau });
      state.lastSampleTau = ship.tau;
    }
  }
  return finished;
}

/** Material-angle offsets Ω(r)·t of the rows of a black hole's disk field at time t on the disk's clock. */
function diskOffsets(hole: Body, field: DiskField, t: number): Float64Array {
  const out = new Float64Array(field.nr);
  for (let i = 0; i < field.nr; i++) out[i] = (diskOmega(hole, field.rowRadius(i)) * t) % (Math.PI * 2);
  return out;
}

/** Orbital speed, as a fraction of c, of the gas at r Schwarzschild radii from a black hole,
 *  measured by an observer at rest there. */
function diskBeta(hole: Body, r: number): number {
  return Math.min(DISK_MAX_BETA, Math.sqrt(hole.GM / ((r - 1) * hole.r)) / C);
}
/** The fastest the gas of a disk orbits, as a fraction of c (see diskBeta). */
const DISK_MAX_BETA = 0.7;

/** Angular speed of the gas at r Schwarzschild radii from a black hole, in radians per second. */
function diskOmega(hole: Body, r: number): number {
  return (diskBeta(hole, r) * C) / (r * hole.r);
}

/**
 * Brings a black hole's disk up to date: the gas orbits, the heated gas cools, the displaced gas
 * slowly spreads back, and the ship and the ghosts of past runs disturb the gas along their paths
 * since the last update. The disk keeps its own clock, which runs with ship time and also while the
 * ship waits at the start line, so the disk spins before the race starts. Going back in ship time
 * (a restart or a rewind after a crash) starts the disk afresh, with new random ripples. Returns the
 * field and its row offsets for drawing. While shipDisturbs is false (the ship is flung back after a
 * crash), the ship passes through the gas without disturbing it. The disk is radiusPx pixels in
 * radius on screen; a smaller disk is stirred less often (see stirDisk).
 */
function updateDiskField(hole: Body, ship: Ship, view: { vx: number; vy: number },
                         ghosts: { samples: GhostSample[]; t: number }[], shipDisturbs: boolean, radiusPx: number):
    { field: DiskField; offsets: Float64Array } {
  for (const key of diskFields.keys()) if (!currentBodies.includes(key)) diskFields.delete(key);
  let entry = diskFields.get(hole);
  if (!entry) {
    entry = { field: newDiskField(), t: ship.t, idle: diskIdleTime, clock: 0, last: null,
              ghostT: new Map(), eddies: [], wake: [], shipTrail: { toNext: 0, side: 1 }, ghostTrails: new Map() };
    entry.clock = settleDisk(hole, entry.field, entry.eddies);
    diskFields.set(hole, entry);
  }
  const { field, eddies } = entry;
  const t = ship.t;
  const tPrev = entry.t;
  // The disk's own clock runs with ship time, and also while the ship waits at the start line.
  let dt = diskIdleTime - entry.idle;
  entry.idle = diskIdleTime;
  if (t < tPrev) {
    entry.clock = settleDisk(hole, field, eddies);
    entry.wake.length = 0;
    entry.last = null;
    entry.ghostT.clear();
    entry.shipTrail.toNext = 0;
    entry.ghostTrails.clear();
  } else {
    dt += t - tPrev;
  }
  if (dt > 0) {
    ageDisk(hole, field, dt);
    entry.clock += dt;
  }
  entry.t = t;
  const offsets = diskOffsets(hole, field, entry.clock);
  if (dt > 0) stirDisk(hole, entry, offsets, dt, stirStepScale(radiusPx, DISK_STIR_FULL_DETAIL_PX, DISK_STIR_MAX_SCALE));
  spreadWake(hole, entry, offsets);

  const here = { x: ship.x, y: ship.y, t };
  const from = entry.last && t - entry.last.t < 1 ? entry.last : here;
  entry.last = here;
  if (shipDisturbs) disturbDisk(hole, entry, offsets, from.x, from.y, here.x, here.y, view.vx, view.vy, entry.shipTrail);
  // Each ghost disturbs the gas along its path up to where it is drawn: the event on its worldline
  // that the ship considers simultaneous with now. With the Lorentz transformation on, that event
  // isn't at the ship's rest-frame time; a ghost ahead of a moving ship is drawn later in its run,
  // and a wake only brought up to the ship's time would lag behind it. When the ship's idea of now
  // moves back along a ghost's worldline (the ship turned), the gas already disturbed is left as it is.
  for (const { samples, t: tg } of ghosts) {
    if (samples.length === 0) continue;
    const prev = entry.ghostT.get(samples);
    if (prev === undefined || tg - prev >= 1) {
      entry.ghostT.set(samples, tg);
    } else if (tg > prev) {
      const a = sampleRunAt(samples, prev);
      const b = sampleRunAt(samples, tg);
      let trail = entry.ghostTrails.get(samples);
      if (!trail) entry.ghostTrails.set(samples, trail = { toNext: 0, side: 1 });
      disturbDisk(hole, entry, offsets, a.x, a.y, b.x, b.y, b.vx, b.vy, trail);
      entry.ghostT.set(samples, tg);
    }
  }
  return { field, offsets };
}

/** A disk's grid has rows DISK_GRID_DR Schwarzschild radii apart and DISK_GRID_COLUMNS columns around. */
const DISK_GRID_DR = 0.04;
const DISK_GRID_COLUMNS = 1200;

/** A disk's grid, from DISK_GAS_INNER to DISK_GAS_OUTER, and the undisturbed gas of the disk (diskGas). */
function newDiskField(): DiskField {
  const field = new DiskField(DISK_GAS_INNER, DISK_GAS_OUTER, Math.round((DISK_GAS_OUTER - DISK_GAS_INNER) / DISK_GRID_DR),
                              DISK_GRID_COLUMNS);
  for (let i = 0; i < field.nr; i++) field.base[i] = diskGas(field.rowRadius(i));
  return field;
}

/** Cools the heated gas of a black hole's disk and lets its displaced gas spread back, over dt seconds. */
function ageDisk(hole: Body, field: DiskField, dt: number): void {
  const heatF = new Float64Array(field.nr);
  const densF = new Float64Array(field.nr);
  for (let i = 0; i < field.nr; i++) {
    const rate = DISK_ALPHA * diskOmega(hole, field.rowRadius(i));
    heatF[i] = Math.exp(-dt * rate);
    densF[i] = Math.exp(-dt * rate / DISK_VISCOUS_SLOWDOWN);
  }
  field.decay(heatF, densF);
}

/** A turbulent eddy in an accretion disk, which rides along with the gas at its material angle phi. */
interface Eddy {
  r: number;
  phi: number;
  sigma: number;
  /** Total angle, in radians, that it turns the gas at its center over its life, and total push. */
  turn: number;
  push: number;
  age: number;
  life: number;
  /** Seconds on the disk's clock since it last stirred the gas. */
  wait: number;
  /** Stirring steps until it next stirs the gas: 1, except that it starts at a random fraction, so
   *  the eddies of a disk take turns instead of all stirring in the same frame. */
  due: number;
  /** Whether a ship or ghost left it in its wake: such an eddy stirs hardest when it is born and
   *  weakens over its life, rather than swelling and fading like the disk's own eddies. */
  wake?: boolean;
}

/**
 * Makes a fresh disk that looks as if it had been spinning for a long time: random ripples, then
 * DISK_SETTLE_ORBITS orbits of the inner edge of random stirring, shearing and cooling. To be quick,
 * it runs several orbits at a time and stirs each batch with fewer, stronger pushes (the same total
 * stirring, measured by its variance), with no heat, since heat from long ago has cooled. It ends
 * with a full set of eddies at random points in their lives, whose heat builds up smoothly once the
 * disk is shown. Returns the disk's clock at the end, so the shear carries on from there.
 */
function settleDisk(hole: Body, field: DiskField, eddies: Eddy[]): number {
  field.clear();
  field.roughen(DISK_ROUGHNESS, 16);
  const orbit = (Math.PI * 2) / diskOmega(hole, DISK_INNER);
  const batch = 4;
  const pushes = 8;
  const boost = Math.sqrt((DISK_STIR_RATE * batch) / pushes);
  let clock = 0;
  for (let n = 0; n + batch <= DISK_SETTLE_ORBITS; n += batch) {
    ageDisk(hole, field, batch * orbit);
    clock += batch * orbit;
    const offsets = diskOffsets(hole, field, clock);
    for (let k = 0; k < pushes; k++) {
      const e = newEddy(hole);
      field.splat(e.r, e.phi, offsets, e.sigma, 0, boost * e.push);
    }
  }
  // As many eddies as are alive at once on average: the rate they start times their average life.
  const candidates = Array.from({ length: 100 }, () => newEddy(hole));
  const meanLife = candidates.reduce((sum, e) => sum + e.life, 0) / candidates.length;
  eddies.length = 0;
  for (const e of candidates.slice(0, Math.round((DISK_STIR_RATE * meanLife) / orbit))) {
    e.age = Math.random() * e.life;
    eddies.push(e);
  }
  return clock;
}

/** A new eddy at a random place in a black hole's disk, spread evenly over the disk's area, lasting
 *  0.3 to 0.9 orbits of the gas where it is. */
function newEddy(hole: Body): Eddy {
  const r = Math.sqrt(DISK_INNER ** 2 + Math.random() * (DISK_OUTER ** 2 - DISK_INNER ** 2));
  return {
    r,
    phi: Math.random() * Math.PI * 2,
    sigma: 0.3 + Math.random() * 0.4,
    turn: DISK_SWIRL_TURN * (Math.random() * 2 - 1),
    push: DISK_STIR_PUSH * (Math.random() * 2 - 1),
    age: 0,
    life: ((0.3 + Math.random() * 0.6) * Math.PI * 2) / diskOmega(hole, r),
    wait: 0,
    due: Math.random(),
  };
}

/**
 * Stirs a black hole's disk for dt seconds, like the turbulence that churns real accretion disks:
 * eddies at random places in the disk swirl the gas around, carrying its heat and density along, and
 * push it a little, so the density keeps rippling and the heat wanders. The swirls only move heat;
 * they don't add any or take any away. New eddies start at a steady average rate per orbit of the
 * inner edge. Each eddy rides along with the gas, and its stirring swells and fades smoothly over its
 * life (in proportion to sin² of the fraction of its life gone), so nothing changes suddenly. To save
 * time, each eddy stirs once a step rather than every frame, with a step of 1/DISK_STIR_STEPS_PER_ORBIT
 * of an orbit of the inner edge, times stepScale (see stirStepScale); each step moves the gas much
 * less than a grid cell, or, on a disk small on screen, much less than a pixel, so the steps don't
 * show. The eddies take turns, so the work is spread over the frames.
 */
function stirDisk(hole: Body, entry: { field: DiskField; eddies: Eddy[] }, offsets: Float64Array, dt: number,
                  stepScale: number): void {
  const { field, eddies } = entry;
  const orbit = (Math.PI * 2) / diskOmega(hole, DISK_INNER);
  const step = (orbit / DISK_STIR_STEPS_PER_ORBIT) * stepScale;
  // Round the expected count up or down at random, so even short frames sometimes start an eddy.
  const count = Math.min(60, Math.floor((DISK_STIR_RATE * dt) / orbit + Math.random()));
  for (let n = 0; n < count; n++) eddies.push(newEddy(hole));
  let kept = 0;
  for (const e of eddies) {
    e.wait += dt;
    // An eddy at the end of its life finishes its stirring now. An eddy in a wake stirs every frame,
    // since it turns the gas fast enough that stirring in steps would make the gas jump.
    if (e.wake || e.wait >= e.due * step || e.age + e.wait >= e.life) {
      const a0 = e.age / e.life;
      e.age += e.wait;
      e.wait = 0;
      e.due = 1;
      const a1 = Math.min(1, e.age / e.life);
      // The fraction of the eddy's stirring done over this step: the integral of 2·sin²(π·u) from a0
      // to a1, or for an eddy in a wake, of 3(1 − u)².
      const share = e.wake ? (1 - a0) ** 3 - (1 - a1) ** 3
        : a1 - a0 - (Math.sin(2 * Math.PI * a1) - Math.sin(2 * Math.PI * a0)) / (2 * Math.PI);
      // The eddy's material angle, turned into a physical angle at its radius.
      const a = e.phi - offsets[fieldRow(field, e.r)];
      field.swirl(e.r, a, offsets, e.sigma, e.turn * share);
      field.splat(e.r, a, offsets, e.sigma, 0, e.push * share);
    }
    if (e.age < e.life) eddies[kept++] = e;
  }
  eddies.length = kept;
}

/** A bit of a wake: heat and push laid down at radius r and material angle phi at time `born` on
 *  the disk's clock, now spread over WAKE_SPREAD[stage] times the wake's starting width. */
interface WakeBit {
  r: number;
  phi: number;
  sigma: number;
  heat: number;
  push: number;
  born: number;
  stage: number;
}

/** How a wake widens: its width, as a multiple of its starting width, after each WAKE_STAGE_TIME
 *  seconds on the disk's clock. */
const WAKE_SPREAD = [1, 1.3, 1.6];
const WAKE_STAGE_TIME = 0.12;

/** The row of a disk field that radius r falls in. */
function fieldRow(field: DiskField, r: number): number {
  return Math.min(field.nr - 1, Math.max(0, Math.floor((r - field.rIn) / field.dr)));
}

/** The eddies a ship or ghost leaves in a disk's gas, as in a nebula (see WAKE_SPIN): their width as
 *  a multiple of the wake's starting width, the distance between them along the path and from the
 *  path, as multiples of their width, the most each turns the gas at its center over its life (in
 *  radians), reached at speeds relative to the gas of c/2 and above, and their life, in orbits of
 *  the gas where they are. */
const DISK_WAKE_EDDY_SIZE = 2.5;
/** How hard a ship or ghost pushes the gas aside along its path through a disk: the middle of the
 *  path loses about half this share of the gas there (see disturbDisk). */
const DISK_WAKE_PUSH = 1;
const DISK_WAKE_EDDY_SPACING = 1.8;
const DISK_WAKE_EDDY_OFFSET = 0.5;
const DISK_WAKE_EDDY_TURN = 4;
const DISK_WAKE_EDDY_LIFE = 0.4;

/**
 * Disturbs a black hole's disk along the straight path from (x0, y0) to (x1, y1) of something the
 * size of the ship moving at (vx, vy). It heats the gas and pushes it aside, more the faster it moves
 * relative to the gas, so something orbiting along with the gas barely disturbs it. The wake starts
 * about as wide as the ship and widens a little behind it (see `spreadWake`). It also leaves eddies
 * on alternating sides of its path, going on from where `trail` left off, which spin the way that
 * drags the gas on the path along with it, so the wake curls into swirls as in a nebula.
 */
function disturbDisk(hole: Body, entry: { field: DiskField; clock: number; wake: WakeBit[]; eddies: Eddy[] },
                     offsets: Float64Array, x0: number, y0: number, x1: number, y1: number, vx: number, vy: number,
                     trail: WakeTrail): void {
  const { field, eddies } = entry;
  const rs = hole.r;
  const fx = (x0 - hole.x) / rs;
  const fy = (y0 - hole.y) / rs;
  const hx = (x1 - hole.x) / rs;
  const hy = (y1 - hole.y) / rs;
  const r = Math.hypot(hx, hy);
  const rFrom = Math.hypot(fx, fy);
  // Nothing to disturb unless the path comes near the disk. The wake is never narrower than 0.1
  // Schwarzschild radii: narrower wakes would take more and more eddies and splats.
  const sigma = Math.min(1, Math.max(0.1, (1.2 * SHIP_RADIUS) / rs));
  const reach = 3 * sigma * WAKE_SPREAD[WAKE_SPREAD.length - 1];
  if (Math.min(r, rFrom) > DISK_OUTER + reach || Math.max(r, rFrom) < DISK_INNER - reach) return;
  const len = Math.hypot(hx - fx, hy - fy);
  if (len === 0) return;
  // Disturbance from the speed relative to the gas at the end of the path.
  const a = Math.atan2(hy, hx);
  const rc = Math.min(DISK_OUTER, Math.max(DISK_INNER + 0.01, r));
  const beta = diskBeta(hole, rc);
  const rel = Math.hypot(vx - beta * C * Math.sin(a), vy + beta * C * Math.cos(a)) / C;
  const strength = Math.min(1.5, 2 * rel);
  // Gaussians spaced ds apart along a line add up to √π·σ/ds times one Gaussian, so each splat is
  // scaled by ds/(√π·σ) to make an even streak whose height doesn't depend on the spacing. Each bit
  // keeps the same total as it widens, so the streak stays even.
  const n = Math.max(1, Math.ceil(len / (sigma / 3)));
  const ds = len / n;
  const w = ds / (Math.sqrt(Math.PI) * sigma);
  for (let k = 1; k <= n; k++) {
    const px = fx + ((hx - fx) * k) / n;
    const py = fy + ((hy - fy) * k) / n;
    const pr = Math.hypot(px, py);
    if (pr > DISK_OUTER + reach || pr < DISK_INNER - reach) continue;
    const pa = Math.atan2(py, px);
    const heat = strength * w;
    // The push spreads a share of the gas that is there out to the sides of the path, so a path
    // crossed again and again thins out more each time but is never cleared, and the ship pushes
    // little where there is little gas, such as past the edges of the disk.
    field.sample(pr, pa, offsets, gasState);
    const there = Math.min(1, Math.max(0, field.baseAt(pr) + gasState.dens));
    const push = DISK_WAKE_PUSH * Math.min(1, strength) * there * w;
    field.splat(pr, pa, offsets, sigma, heat, push);
    entry.wake.push({ r: pr, phi: pa + offsets[fieldRow(field, pr)], sigma, heat, push, born: entry.clock, stage: 0 });
  }
  // The eddies, every DISK_WAKE_EDDY_SPACING widths along the path, beside it. The direction of motion
  // through the gas sets which way each spins.
  const ux = vx - beta * C * Math.sin(a);
  const uy = vy + beta * C * Math.cos(a);
  const u = Math.hypot(ux, uy);
  const eddySigma = DISK_WAKE_EDDY_SIZE * sigma;
  const spacing = DISK_WAKE_EDDY_SPACING * eddySigma;
  // An eddy `offset` to the left of (x, y) (measured from the direction of motion) if side is +1,
  // or to its right if side is −1, spinning the way that drags the gas on the path along.
  const leave = (x: number, y: number, nx: number, ny: number, side: number, offset: number, size: number,
                 turn: number, life: number): void => {
    const px = x - side * ny * offset;
    const py = y + side * nx * offset;
    const pr = Math.hypot(px, py);
    if (pr > DISK_GAS_OUTER || pr < DISK_GAS_INNER) return;
    // Velocity at (x, y) from an eddy at p turning positively: ω·(−(y − py), x − px).
    const forward = -(y - py) * nx + (x - px) * ny;
    eddies.push({
      r: pr, phi: Math.atan2(py, px) + offsets[fieldRow(field, pr)], sigma: size,
      turn: (forward < 0 ? -1 : 1) * turn,
      push: 0, age: 0, life: (life * Math.PI * 2) / diskOmega(hole, pr), wait: 0, due: 0, wake: true,
    });
  };
  let s = trail.toNext;
  for (; s <= len; s += spacing * jitter(WAKE_SPACING_JITTER)) {
    if (u === 0 || strength < 0.05) continue;
    const nx = ux / u;
    const ny = uy / u;
    const x = fx + ((hx - fx) * s) / len;
    const y = fy + ((hy - fy) * s) / len;
    const size = eddySigma * jitter(0.3);
    const turn = DISK_WAKE_EDDY_TURN * Math.min(1, strength) * jitter(0.5);
    leave(x, y, nx, ny, trail.side, DISK_WAKE_EDDY_OFFSET * size * jitter(WAKE_OFFSET_JITTER), size, turn,
          DISK_WAKE_EDDY_LIFE * jitter(0.3));
    if (Math.random() < WAKE_SMALL_EDDY_CHANCE) {
      // A smaller eddy, a little behind and to a random side; it turns the gas as far in a shorter life.
      const back = (spacing * 0.5 * Math.random()) / len;
      leave(x - (hx - fx) * back, y - (hy - fy) * back, nx, ny, Math.random() < 0.5 ? 1 : -1, size * 1.2 * Math.random(),
            size * WAKE_SMALL_EDDY_SIZE * jitter(0.3), turn, DISK_WAKE_EDDY_LIFE * WAKE_SMALL_EDDY_LIFE);
    }
    trail.side = nextWakeSide(trail.side);
  }
  trail.toNext = s - len;
}

/**
 * Widens the young parts of a disk's wakes: each bit of a wake that has reached the next stage of its
 * life is taken out of the field at its old width (as much of it as hasn't cooled or spread back yet)
 * and put back at its new width, with the same total heat and push. The bits ride along with the gas.
 * A Gaussian's height falls as its width grows, so a widened bit also looks dimmer.
 */
function spreadWake(hole: Body, entry: { field: DiskField; clock: number; wake: WakeBit[] }, offsets: Float64Array): void {
  const { field, wake } = entry;
  let kept = 0;
  for (const b of wake) {
    const age = entry.clock - b.born;
    while (b.stage < WAKE_SPREAD.length - 1 && age >= (b.stage + 1) * WAKE_STAGE_TIME) {
      const rate = DISK_ALPHA * diskOmega(hole, Math.min(DISK_OUTER, Math.max(DISK_INNER, b.r)));
      const heat = b.heat * Math.exp(-age * rate);
      const push = b.push * Math.exp(-age * rate / DISK_VISCOUS_SLOWDOWN);
      const a = b.phi - offsets[fieldRow(field, b.r)];
      field.splat(b.r, a, offsets, b.sigma * WAKE_SPREAD[b.stage], -heat, -push);
      b.stage++;
      field.splat(b.r, a, offsets, b.sigma * WAKE_SPREAD[b.stage], heat, push);
    }
    if (b.stage < WAKE_SPREAD.length - 1) wake[kept++] = b;
  }
  wake.length = kept;
}

// ─── Nebula ────────────────────────────────────────────────────────────────────────────────────────

/** The nebula's still cloud has texels NEBULA_TEXEL units across. It is brightest over the course
 *  and NEBULA_CORE_MARGIN around it, and fades out over NEBULA_FADE units beyond that. */
const NEBULA_TEXEL = 16;
const NEBULA_CORE_MARGIN = 600;
const NEBULA_FADE = 3000;
/** Gentle currents carry each bit of the gas around a loop about NEBULA_DRIFT units across, once every
 *  NEBULA_DRIFT_PERIOD seconds, on a grid with cells NEBULA_DRIFT_CELL units across. */
const NEBULA_DRIFT = 90;
const NEBULA_DRIFT_PERIOD = 45;
const NEBULA_DRIFT_CELL = 100;
/** Cells of the grid that holds the ship's wake, in units, and the seconds its glow takes to fade to 1/e. */
const NEBULA_WAKE_CELL = 16;
const NEBULA_GLOW_LIFE = 2.5;
/** The eddies the ship leaves behind: their width and their life, in seconds. An eddy is left every
 *  WAKE_SPACING units along the ship's path, on alternate sides of it, WAKE_OFFSET·σ from it, far
 *  enough apart to swirl separately. When it is left,
 *  each eddy turns the gas at its center at WAKE_SPIN·v/σ radians per second, with v the ship's
 *  speed and σ the eddy's width, so the gas in the eddies moves at a fraction of the ship's speed. */
const WAKE_SIGMA = 55;
const WAKE_LIFE = 6;
const WAKE_SPACING = 100;
const WAKE_OFFSET = 0.5;
const WAKE_SPIN = 0.8;
/** Randomness in the eddies a wake leaves (in nebulas and disks), so the wake looks turbulent rather
 *  than like a row of copies: each gap between eddies is its average times 1 ± WAKE_SPACING_JITTER,
 *  each eddy is WAKE_OFFSET·σ times 1 ± WAKE_OFFSET_JITTER from the path, and the next eddy is on the
 *  same side with chance WAKE_SAME_SIDE_CHANCE. With chance WAKE_SMALL_EDDY_CHANCE, a smaller eddy,
 *  WAKE_SMALL_EDDY_SIZE times as wide and lasting WAKE_SMALL_EDDY_LIFE times as long, is left too,
 *  at a random place beside the path. */
const WAKE_SPACING_JITTER = 0.6;
const WAKE_OFFSET_JITTER = 0.7;
const WAKE_SAME_SIDE_CHANCE = 0.3;
const WAKE_SMALL_EDDY_CHANCE = 0.6;
const WAKE_SMALL_EDDY_SIZE = 0.45;
const WAKE_SMALL_EDDY_LIFE = 0.5;

/** A random number from 1 − spread to 1 + spread. */
function jitter(spread: number): number {
  return 1 + spread * (2 * Math.random() - 1);
}

/** The side of the path for the next eddy of a wake after one on `side` (see WAKE_SAME_SIDE_CHANCE). */
function nextWakeSide(side: number): number {
  return Math.random() < WAKE_SAME_SIDE_CHANCE ? side : -side;
}
/** The eddies spin far faster than real gas could be stirred, because their swirls look good. Their
 *  Doppler shift would then turn the wake into rainbow bands, so the shift takes the gas to move
 *  only WAKE_DOPPLER_SCALE times as fast as the eddies move it. (The gentle currents' velocity is
 *  used in full.) */
const WAKE_DOPPLER_SCALE = 0.2;
/** The Doppler shift of the gas leaves out eddies whose gas moves at most this fraction of c (after
 *  WAKE_DOPPLER_SCALE), which shift its colors by less than about 0.2%, and takes the gas to move at
 *  most NEBULA_MAX_GAS_BETA·c (√0.98, as on the GPU), which it reaches only with c turned far down. */
const WAKE_MOTION_MIN_BETA = 0.002;
const NEBULA_MAX_GAS_BETA = Math.sqrt(0.98);
/** Width and brightness of the glowing streak the ship leaves in the gas. */
const WAKE_GLOW_SIGMA = 18;
const WAKE_GLOW = 1.5;
/** How brightly a ghost lights the gas, as a fraction of how brightly the ship does. */
const GHOST_WAKE_GLOW = 0.4;
/** The nebula's colors, from its two kinds of gas (see NebulaCloud): the warm dusty clouds range from
 *  gold to orange-red, and the cool glow in the cavities between them from cyan to green. Each is a
 *  range of wavelengths, the gas's brightest emission line. */
const NEBULA_WARM_LAMBDA = [590, 635];
const NEBULA_COOL_LAMBDA = [486, 522];
/**
 * In the Realistic color mode, the gas's whole spectrum is shifted, from the ultraviolet to the far
 * infrared, so light from beyond the visible range shifts into view: infrared ahead of the ship and
 * ultraviolet behind it. Besides its brightest line, the glowing gas has the other lines of
 * hydrogen, helium, oxygen, and sulfur (NEBULA_GAS_KINDS), each kind spread out on its own over the
 * nebula (see GasMix in nebula.ts), the glow of hot ionized gas, and the faint X-ray glow of very
 * hot gas; the dust in the clouds scatters starlight and glows in the infrared, both warm (150 K)
 * and cold (35 K), with the infrared bands of carbon-rich molecules (PAHs). Hot dust, from 100 K to
 * 800 K (NEBULA_HOT_DUST_GLOWS), is mixed into both.
 */
const NEBULA_GAS_KINDS: Line[][] = [
  [ // Hydrogen
    { lambda: 102.6, strength: 0.4 }, // Lyman β
    { lambda: 121.6, strength: 3 }, // Lyman α
    { lambda: 410.2, strength: 0.03 }, // Hδ
    { lambda: 434.0, strength: 0.05 }, // Hγ
    { lambda: 656.3, strength: 0.1 }, // Hα
    { lambda: 1282, strength: 0.15 }, // Paschen β
    { lambda: 1875, strength: 0.35 }, // Paschen α
    { lambda: 4051, strength: 0.1 }, // Brackett α
  ],
  [ // Helium
    { lambda: 30.4, strength: 0.15 }, // He II
    { lambda: 58.4, strength: 0.3 }, // He I
    { lambda: 587.6, strength: 0.02 }, // He I
    { lambda: 1083, strength: 0.3 }, // He I
  ],
  [ // Oxygen
    { lambda: 372.7, strength: 0.5 }, // [O II]
    { lambda: 630.0, strength: 0.02 }, // [O I]
    { lambda: 51810, strength: 0.4 }, // [O III] 52 µm
    { lambda: 88360, strength: 0.3 }, // [O III] 88 µm
  ],
  [ // Sulfur
    { lambda: 671.6, strength: 0.04 }, // [S II]
    { lambda: 906.9, strength: 0.1 }, // [S III]
    { lambda: 953.1, strength: 0.25 }, // [S III]
    { lambda: 10510, strength: 0.15 }, // [S IV]
  ],
];
/** The lines of all the kinds of gas, each kind in its average amount. */
const NEBULA_GAS_LINES: Line[] = NEBULA_GAS_KINDS.flat();
/**
 * The glow of hot dust: grains heated by nearby stars, at temperatures spread from 100 K to 800 K.
 * At rest it is infrared and can't be seen, but ahead of the ship it shifts into view as an even
 * glow under the emission lines. Without it, ahead of the ship the lines and bands shifting through the
 * visible range one after another would show as bands of pure color.
 * HOT_DUST_STRENGTH sets how strong it is: larger values make the colors there more even.
 */
const HOT_DUST_STRENGTH = 1;
const NEBULA_HOT_DUST_GLOWS: Continuum[] = [100, 141, 200, 283, 400, 566, 800].map(T => ({ T, strength: HOT_DUST_STRENGTH }));
const NEBULA_GAS_GLOWS: Continuum[] = [
  { T: 10000, strength: 0.3 }, { T: 1e6, strength: 0.05 }, { T: 60, strength: 3 }, ...NEBULA_HOT_DUST_GLOWS,
];
const NEBULA_DUST_LINES: Line[] = [
  { lambda: 121.6, strength: 0.8 }, // Lyman α
  { lambda: 372.7, strength: 0.1 }, // [O II]
  { lambda: 656.3, strength: 0.05 }, // Hα
  // PAH bands, with their widths: the 3.3 µm band's as observed, the others' from the fits of Smith
  // et al. (2007, see Line). The 7.7 µm and 11.3 µm bands are each a blend of bands.
  { lambda: 3290, strength: 0.3, width: 40 },
  { lambda: 6220, strength: 0.6, width: 187 },
  { lambda: 7420, strength: 0.2, width: 935 },
  { lambda: 7600, strength: 0.45, width: 334 },
  { lambda: 7850, strength: 0.35, width: 416 },
  { lambda: 11230, strength: 0.2, width: 135 },
  { lambda: 11330, strength: 0.3, width: 363 },
];
const NEBULA_DUST_GLOWS: Continuum[] = [
  { T: 5000, strength: 0.15 }, { T: 150, strength: 1 }, { T: 35, strength: 8 }, { T: 1e6, strength: 0.02 },
  ...NEBULA_HOT_DUST_GLOWS,
];
/** The brightest lines of the warm clouds and the cool glow in the Realistic color mode, which shows
 *  the colors of single wavelengths differently from the Vivid mode: these give similar colors. */
const NEBULA_WARM_LINE = [578, 605];
const NEBULA_COOL_LINE = [490, 530];
/**
 * The infrared lines and bands (beyond 760 nm) are drawn this many times as strong as listed above.
 * They are seen only ahead of the ship, shifted into the visible range one after another, and at
 * their full strengths their colors are too saturated. Smaller values give paler colors there.
 */
const NEBULA_INFRARED_LINE_SCALE = 0.3;
/** The lines, with the infrared ones scaled by NEBULA_INFRARED_LINE_SCALE. */
function toneDownInfrared(lines: Line[]): Line[] {
  return lines.map(line => line.lambda > 760 ? { ...line, strength: line.strength * NEBULA_INFRARED_LINE_SCALE } : line);
}
/**
 * In the Realistic color mode, ahead of the ship, the gas's continuous glow is drawn at most about
 * NEBULA_GLOW_LIMIT times as bright as at rest, and the lines and bands on top of it as much brighter
 * than that as they are than the glow, up to NEBULA_MAX_LIGHT (see drawnBrightness in spectra.ts).
 */
const NEBULA_GLOW_LIMIT = 1.5;
const NEBULA_MAX_LIGHT = 2.5;
/** The number of tones of each kind of gas that the spectra are worked out for (see nebulaSpectra). */
const NEBULA_TONE_ROWS = 9;
let nebulaSpectraTable: SpectrumTable | null = null;

/**
 * The colors of the nebula's gas in the Realistic color mode, worked out the first time they are
 * needed, each for Doppler factors from 10^−2.5 to 10^2.5: NEBULA_TONE_ROWS rows of the warm clouds'
 * tones, the same of the cool glow's (its brightest line and its glows), one row of the glow of gas
 * lit up by passing ships, and one row for the lines of each kind of gas in the cool glow
 * (NEBULA_GAS_KINDS), drawn on top of the cool glow at its middle tone (see SpectrumTable).
 */
function nebulaSpectra(): SpectrumTable {
  if (!nebulaSpectraTable) {
    const tones = (range: number[]) => Array.from({ length: NEBULA_TONE_ROWS }, (_, k) =>
      range[0] + ((range[1] - range[0]) * k) / (NEBULA_TONE_ROWS - 1));
    const dustLines = toneDownInfrared(NEBULA_DUST_LINES);
    const gasLines = toneDownInfrared(NEBULA_GAS_LINES);
    const coolRows = tones(NEBULA_COOL_LINE).map(lambda => ({ lines: [{ lambda, strength: 1 }], continua: NEBULA_GAS_GLOWS }));
    const kindRows = NEBULA_GAS_KINDS.map(lines => ({ lines: toneDownInfrared(lines), continua: [] }));
    const rows: Spectrum[] = [
      ...tones(NEBULA_WARM_LINE).map(lambda => ({ lines: [{ lambda, strength: 1 }, ...dustLines], continua: NEBULA_DUST_GLOWS })),
      ...coolRows,
      { lines: [{ lambda: NEBULA_GLOW.lambda, strength: 1 }, ...gasLines], continua: NEBULA_GAS_GLOWS },
      ...kindRows,
    ];
    const middleCool = coolRows[(NEBULA_TONE_ROWS - 1) / 2];
    const references = rows.map((_, row) => row > 2 * NEBULA_TONE_ROWS ? middleCool : undefined);
    nebulaSpectraTable = new SpectrumTable(rows, -2.5, 2.5, 400, NEBULA_GLOW_LIMIT, NEBULA_MAX_LIGHT, references);
  }
  return nebulaSpectraTable;
}
/** The light of gas lit up by the ship: blue-violet, so that it still shows, shifted toward red,
 *  behind the moving ship. WAKE_GLOW_LIGHT is its brightness for each unit of glow. */
const NEBULA_GLOW: Source = { T: 25000, lambda: 440 };
const WAKE_GLOW_LIGHT = 0.3;
/** How bright the nebula is drawn, and the most it covers what is behind it. */
const NEBULA_BRIGHTNESS = 2.6;
/** How far the nebula's colors are softened toward gray, from 0 to 1. */
const NEBULA_SOFTEN = 0.1;
/** How strongly the warm clouds show, compared with the cool glow, so that the gold and orange
 *  don't overpower the rest. */
const NEBULA_WARM_WEIGHT = 0.6;
/** The nebula's brightness is its gas's light raised to this power, which darkens thin gas more than
 *  thick gas, so the clouds stand out from the dark gaps between them. */
const NEBULA_CONTRAST = 1.6;
const NEBULA_MAX_ALPHA = 0.8;
/**
 * The nebula's resolution adapts to how fast this device draws it, as the accretion disks' does: the
 * time per cell, averaged over recent frames, sets how many cells fit in NEBULA_DRAW_MS each frame,
 * between NEBULA_MIN_CELLS and NEBULA_MAX_CELLS. No cell is smaller than NEBULA_CELL_DETAIL units on
 * screen, about the size of the finest detail in the gas.
 */
const NEBULA_DRAW_MS = 5;
const NEBULA_MIN_CELLS = 6000;
const NEBULA_MAX_CELLS = 150000;
const NEBULA_CELL_DETAIL = 6;
let nebulaMsPerCell = 3e-4;
let nebulaCanvas: HTMLCanvasElement | null = null;
/** Draws the nebula on the GPU; false where WebGL 2 isn't available or stopped working. */
let nebulaRenderer: NebulaRenderer | null | false = null;
/** Draws the accretion disks on the GPU: null until first needed, and false where WebGL 2 isn't
 *  available, where the disks are drawn on the CPU. */
let diskRenderer: DiskRenderer | null | false = null;

/**
 * A map's nebula: its still cloud, its gentle currents, and the wake the ship stirs up. The gas keeps
 * its own clock, which runs with rest-frame time at the ship, like the clocks on the course, and also
 * while the ship waits at the start line. So at top speed, where clocks at rest run about 70 times as
 * fast as the ship's clock, the wake swirls and fades about 70 times as fast as it does at low speed.
 */
interface Nebula {
  map: MapDef;
  cloud: NebulaCloud;
  flow: AmbientFlow;
  wake: NebulaWake;
  /** The rest-frame time at the ship and the idle time that the gas was last brought up to, and the
   *  gas's clock. */
  t: number;
  idle: number;
  clock: number;
  /** The ship's wake: where it was in the gas at the last update. */
  last: { x: number; y: number } | null;
  ship: WakeTrail;
  /** The wakes of the ghosts, by their recordings: the rest-frame time each was last brought up to. */
  ghosts: Map<GhostSample[], WakeTrail & { t: number }>;
}

/** How a wake goes on: how much farther its maker must go to leave the next eddy, and the side of the
 *  path that eddy goes on (+1 or −1). */
interface WakeTrail {
  toNext: number;
  side: number;
}

let nebula: Nebula | null = null;

/** The current map's nebula, made the first time it is needed. */
function nebulaFor(track: Track): Nebula | null {
  if (!currentMap.nebula) return null;
  if (nebula?.map !== currentMap) {
    const m = NEBULA_CORE_MARGIN;
    const core: Bounds = { minX: track.minX - m, minY: track.minY - m, maxX: track.maxX + m, maxY: track.maxY + m };
    const f = NEBULA_FADE;
    const bounds: Bounds = { minX: core.minX - f, minY: core.minY - f, maxX: core.maxX + f, maxY: core.maxY + f };
    nebula = {
      map: currentMap,
      cloud: new NebulaCloud(bounds, NEBULA_TEXEL, core, NEBULA_FADE),
      flow: new AmbientFlow(bounds, NEBULA_DRIFT_CELL, NEBULA_DRIFT, NEBULA_DRIFT_PERIOD),
      wake: new NebulaWake(bounds, NEBULA_WAKE_CELL, NEBULA_GLOW_LIFE),
      t: 0, idle: diskIdleTime, clock: 0, last: null, ship: { toNext: 0, side: 1 }, ghosts: new Map(),
    };
  }
  return nebula;
}

/**
 * Brings the nebula up to date: the gas's clock moves on, the eddies turn the gas and fade, and the
 * ship, unless shipDisturbs is false (while it is flung back after a crash), lights up the gas along
 * its path since the last update and leaves eddies behind it. The ghosts shown leave eddies too, and
 * light the gas more faintly, along their paths up to where they are drawn (see updateDiskField). The
 * eddies spin harder the faster the ship or ghost moves through the gas. Going back in time (a
 * restart) calms the gas.
 */
function updateNebula(neb: Nebula, ship: Ship, view: View, ghosts: { samples: GhostSample[]; t: number }[],
                      shipDisturbs: boolean): void {
  let dt = diskIdleTime - neb.idle;
  neb.idle = diskIdleTime;
  if (ship.t < neb.t) {
    neb.wake.clear();
    neb.last = null;
    neb.ship.toNext = 0;
    neb.ghosts.clear();
  } else {
    dt += ship.t - neb.t;
  }
  neb.t = ship.t;
  neb.clock += dt;
  neb.wake.advance(dt);
  // Where a point is in the gas: the wakes move with the gentle currents (see nebula.ts).
  const drift = { x: 0, y: 0 };
  const inGas = (x: number, y: number) => {
    neb.flow.drift(x, y, neb.clock, drift);
    return { x: x - drift.x, y: y - drift.y };
  };
  if (shipDisturbs) {
    const here = inGas(ship.x, ship.y);
    disturbNebula(neb, neb.last ?? here, here, Math.hypot(view.vx, view.vy), 1, neb.ship);
    neb.last = here;
  } else {
    neb.last = null;
  }
  for (const { samples, t: tg } of ghosts) {
    if (samples.length === 0) continue;
    const trail = neb.ghosts.get(samples);
    if (!trail || tg - trail.t >= 1) {
      neb.ghosts.set(samples, { t: tg, toNext: 0, side: 1 });
    } else if (tg > trail.t) {
      const a = sampleRunAt(samples, trail.t);
      const b = sampleRunAt(samples, tg);
      disturbNebula(neb, inGas(a.x, a.y), inGas(b.x, b.y), Math.hypot(b.vx, b.vy), GHOST_WAKE_GLOW, trail);
      trail.t = tg;
    }
  }
  // The velocity of the gas the eddies move, for its Doppler shift.
  neb.wake.updateMotion((WAKE_MOTION_MIN_BETA * C) / WAKE_DOPPLER_SCALE);
}

/**
 * Disturbs the nebula's gas along a path from `from` to `to` (points in the gas) taken at `speed`:
 * lights up the gas along it, `glow` times as brightly as the ship does, and leaves eddies on
 * alternating sides every WAKE_SPACING units, going on from where `trail` left off.
 */
function disturbNebula(neb: Nebula, from: { x: number; y: number }, to: { x: number; y: number },
                       speed: number, glow: number, trail: WakeTrail): void {
  const len = Math.hypot(to.x - from.x, to.y - from.y);
  if (len === 0) return;
  const strength = Math.min(1, (2 * speed) / C);
  neb.wake.light(from.x, from.y, to.x, to.y, WAKE_GLOW_SIGMA, WAKE_GLOW * glow * strength);
  const nx = (to.x - from.x) / len;
  const ny = (to.y - from.y) / len;
  let s = trail.toNext;
  for (; s <= len; s += WAKE_SPACING * jitter(WAKE_SPACING_JITTER)) {
    if (strength < 0.05) continue;
    // Randomness in each eddy keeps the wake from looking like a row of copies.
    const x = from.x + nx * s;
    const y = from.y + ny * s;
    const sigma = WAKE_SIGMA * jitter(0.3);
    const life = WAKE_LIFE * jitter(0.3);
    // The spin at birth is 3·turn/life (see vortexSpin).
    const turn = (WAKE_SPIN * speed * life) / (3 * sigma) * jitter(0.5);
    neb.wake.shed(x, y, nx, ny, trail.side, WAKE_OFFSET * sigma * jitter(WAKE_OFFSET_JITTER), sigma, turn, life);
    if (Math.random() < WAKE_SMALL_EDDY_CHANCE) {
      const small = sigma * WAKE_SMALL_EDDY_SIZE * jitter(0.3);
      const smallLife = life * WAKE_SMALL_EDDY_LIFE;
      const back = WAKE_SPACING * 0.5 * Math.random();
      neb.wake.shed(x - nx * back, y - ny * back, nx, ny, Math.random() < 0.5 ? 1 : -1, sigma * 1.2 * Math.random(),
                    small, (WAKE_SPIN * speed * smallLife) / (3 * small) * jitter(0.5), smallLife);
    }
    trail.side = nextWakeSide(trail.side);
  }
  trail.toNext = s - len;
}

/**
 * Adds a polyline through the screen points pointAt(0), …, pointAt(n) to the current path, leaving out
 * the segments that are surely off a width × height screen. Near the speed of light, a circle at
 * rest can stretch to millions of pixels across, and dashing all of it would take far too long.
 */
function traceOnScreen(ctx: CanvasRenderingContext2D, n: number, width: number, height: number,
                       pointAt: (k: number) => [number, number]): void {
  const margin = 20;
  let [px, py] = pointAt(0);
  let penAt = false;
  for (let k = 1; k <= n; k++) {
    const [x, y] = pointAt(k);
    const visible = Math.max(px, x) > -margin && Math.min(px, x) < width + margin &&
      Math.max(py, y) > -margin && Math.min(py, y) < height + margin;
    if (visible) {
      if (!penAt) ctx.moveTo(px, py);
      ctx.lineTo(x, y);
    }
    penAt = visible;
    px = x;
    py = y;
  }
}

/** Reused for the light of the nebula's colors, and for the gas's state at each point. */
const nebulaWarmSrc: Source = { T: 0, lambda: 0 };
const nebulaCoolSrc: Source = { T: 0, lambda: 0 };
const nebulaWarm = [0, 0, 0, 0];
const nebulaCool = [0, 0, 0, 0];
const nebulaGlow = [0, 0, 0, 0];
const nebulaKind = [0, 0, 0, 0];
const nebulaMix = new Array<number>(GAS_KINDS).fill(1);
const nebulaGas: CloudSample = { warm: 0, cool: 0, warmTone: 0, coolTone: 0 };
const nebulaStir = { dx: 0, dy: 0, glow: 0 };
const nebulaDrift = { x: 0, y: 0 };
const nebulaFlowVel = { x: 0, y: 0 };
const nebulaWakeVel = { x: 0, y: 0 };

/**
 * Draws the nebula, which glows behind everything else. Like an accretion disk, it is drawn one cell
 * at a time on a low-resolution offscreen canvas, then scaled up smoothly. Each cell shows the gas at
 * the rest-frame point it covers (so the nebula is length contracted along the ship's velocity), in
 * its own colors, Doppler shifted by the motion of the ship and of the gas (which the gentle
 * currents and the ship's eddies move).
 */
function drawNebula(ctx: CanvasRenderingContext2D, neb: Nebula, ship: Ship, view: View, scale: number,
                    width: number, height: number, dpr: number): void {
  // On the GPU, where WebGL 2 is available, every pixel is worked out. The GPU's drawing leaves out
  // the gravitational part of the Doppler shift, so it is used only where nothing has gravity.
  if (nebulaRenderer !== false && activeMasses().length === 0) {
    nebulaRenderer ??= NebulaRenderer.create(WL_TABLE) ?? false;
    const phase = (2 * Math.PI * neb.clock) / NEBULA_DRIFT_PERIOD;
    if (nebulaRenderer && nebulaRenderer.draw(neb.cloud, neb.flow, neb.wake, {
      width, height, dpr, scale, shipX: ship.x, shipY: ship.y, dirX: view.nx, dirY: view.ny, k: view.k,
      ca: NEBULA_DRIFT * Math.cos(phase), sb: NEBULA_DRIFT * Math.sin(phase), glowFactor: neb.wake.glowFactor,
      doppler: view.doppler, gamma: view.g, betaX: view.vx / C, betaY: view.vy / C, c: C,
      wakeDopplerScale: WAKE_DOPPLER_SCALE,
      warmLambda: NEBULA_WARM_LAMBDA, coolLambda: NEBULA_COOL_LAMBDA, glowLambda: NEBULA_GLOW.lambda,
      wakeGlowLight: WAKE_GLOW_LIGHT, brightness: NEBULA_BRIGHTNESS, contrast: NEBULA_CONTRAST,
      soften: NEBULA_SOFTEN, warmWeight: NEBULA_WARM_WEIGHT, maxAlpha: NEBULA_MAX_ALPHA,
      spectra: blackbodyColors() ? nebulaSpectra() : null, toneRows: NEBULA_TONE_ROWS,
    })) {
      ctx.save();
      ctx.globalCompositeOperation = "lighter";
      ctx.drawImage(nebulaRenderer.canvas, 0, 0, width, height);
      ctx.restore();
      return;
    }
  }
  const area = width * height;
  const budget = Math.min(NEBULA_MAX_CELLS, Math.max(NEBULA_MIN_CELLS, NEBULA_DRAW_MS / nebulaMsPerCell));
  // The finest detail shrinks along the ship's velocity with the Lorentz contraction.
  const k = view.k;
  const cell = diskCellSize(area, budget, NEBULA_CELL_DETAIL * scale * k);
  const drawStart = performance.now();
  const nx = Math.ceil(width / cell);
  const ny = Math.ceil(height / cell);
  nebulaCanvas ??= document.createElement("canvas");
  if (nebulaCanvas.width <= nx || nebulaCanvas.height <= ny) {
    nebulaCanvas.width = Math.max(nebulaCanvas.width, nx + 1);
    nebulaCanvas.height = Math.max(nebulaCanvas.height, ny + 1);
  }
  const nctx = nebulaCanvas.getContext("2d")!;
  nctx.clearRect(0, 0, nx + 1, ny + 1);
  const img = nctx.createImageData(nx, ny);
  const data = img.data;
  // A cell covers cell/scale units across the ship's velocity and γ times that along it. The gas is
  // smoothed over a size in between, so it neither flickers nor blurs much as the ship speeds up.
  const footprint = cell / (scale * Math.pow(k, 0.7));
  const stretch = 1 / k - 1;
  const { nx: ux, ny: uy } = view;
  const phase = (2 * Math.PI * neb.clock) / NEBULA_DRIFT_PERIOD;
  const ca = NEBULA_DRIFT * Math.cos(phase);
  const sb = NEBULA_DRIFT * Math.sin(phase);
  const glowFactor = neb.wake.glowFactor;
  const spectra = blackbodyColors() ? nebulaSpectra() : null;
  const cx = width / 2;
  const cy = height / 2;
  for (let j = 0; j < ny; j++) {
    const sy = (j * cell + cell / 2 - cy) / scale;
    for (let i = 0; i < nx; i++) {
      const sx = (i * cell + cell / 2 - cx) / scale;
      // The rest-frame offset from the ship (see View.expand).
      const par = (sx * ux + sy * uy) * stretch;
      const rx = sx + par * ux;
      const ry = sy + par * uy;
      const wx = ship.x + rx;
      const wy = ship.y + ry;
      neb.flow.driftAt(wx, wy, ca, sb, nebulaDrift);
      const qx = wx - nebulaDrift.x;
      const qy = wy - nebulaDrift.y;
      neb.wake.sample(qx, qy, nebulaStir);
      neb.cloud.sample(qx - nebulaStir.dx, qy - nebulaStir.dy, footprint, nebulaGas);
      const glow = Math.max(0, nebulaStir.glow * glowFactor);
      if (nebulaGas.warm + nebulaGas.cool + glow < 0.004) continue;
      // The gas moves with the gentle currents and the eddies (whose part is scaled down by
      // WAKE_DOPPLER_SCALE), at most NEBULA_MAX_GAS_BETA·c.
      neb.flow.velocityAt(wx, wy, ca, sb, nebulaFlowVel);
      neb.wake.motion.sample(qx, qy, nebulaWakeVel);
      let gvx = nebulaFlowVel.x + WAKE_DOPPLER_SCALE * nebulaWakeVel.x;
      let gvy = nebulaFlowVel.y + WAKE_DOPPLER_SCALE * nebulaWakeVel.y;
      const gasSpeed = Math.hypot(gvx, gvy);
      if (gasSpeed > NEBULA_MAX_GAS_BETA * C) {
        gvx *= (NEBULA_MAX_GAS_BETA * C) / gasSpeed;
        gvy *= (NEBULA_MAX_GAS_BETA * C) / gasSpeed;
      }
      const D = view.dopplerFactor(rx, ry, gvx, gvy);
      const tw = nebulaGas.warmTone;
      const tc = nebulaGas.coolTone;
      if (spectra) {
        spectra.light(tw * (NEBULA_TONE_ROWS - 1), D, nebulaWarm);
        spectra.light(NEBULA_TONE_ROWS + tc * (NEBULA_TONE_ROWS - 1), D, nebulaCool);
      } else {
        nebulaWarmSrc.lambda = NEBULA_WARM_LAMBDA[0] + (NEBULA_WARM_LAMBDA[1] - NEBULA_WARM_LAMBDA[0]) * tw;
        nebulaCoolSrc.lambda = NEBULA_COOL_LAMBDA[0] + (NEBULA_COOL_LAMBDA[1] - NEBULA_COOL_LAMBDA[0]) * tc;
        smoothShiftedLight(nebulaWarmSrc, D, nebulaWarm);
        smoothShiftedLight(nebulaCoolSrc, D, nebulaCool);
      }
      // The light of each color, and of the glow of gas lit up by the ship, which also makes the gas
      // there glow brighter in its own colors.
      const stir = 1 + 1.5 * glow;
      const ww = NEBULA_WARM_WEIGHT * nebulaGas.warm * stir * nebulaWarm[3];
      const wc = nebulaGas.cool * stir * nebulaCool[3];
      // The lines of each kind of gas in the cool glow, in the amounts there.
      let wk = 0;
      let kr = 0;
      let kg = 0;
      let kb = 0;
      if (spectra && nebulaGas.cool > 0) {
        neb.cloud.sampleMix(qx - nebulaStir.dx, qy - nebulaStir.dy, nebulaMix);
        for (let kind = 0; kind < GAS_KINDS; kind++) {
          spectra.light(2 * NEBULA_TONE_ROWS + 1 + kind, D, nebulaKind);
          const w = nebulaGas.cool * stir * nebulaMix[kind] * nebulaKind[3];
          wk += w;
          kr += w * nebulaKind[0];
          kg += w * nebulaKind[1];
          kb += w * nebulaKind[2];
        }
      }
      let wg = 0;
      if (glow > 0.001) {
        if (spectra) spectra.light(2 * NEBULA_TONE_ROWS, D, nebulaGlow);
        else smoothShiftedLight(NEBULA_GLOW, D, nebulaGlow);
        wg = WAKE_GLOW_LIGHT * glow * nebulaGlow[3];
      }
      const total = ww + wc + wk + wg;
      if (total <= 0) continue;
      const light = NEBULA_BRIGHTNESS * Math.pow(total, NEBULA_CONTRAST);
      const p = (j * nx + i) * 4;
      const r = (ww * nebulaWarm[0] + wc * nebulaCool[0] + kr + wg * nebulaGlow[0]) / total;
      const g = (ww * nebulaWarm[1] + wc * nebulaCool[1] + kg + wg * nebulaGlow[1]) / total;
      const b = (ww * nebulaWarm[2] + wc * nebulaCool[2] + kb + wg * nebulaGlow[2]) / total;
      // Softened a little toward gray, like the gas in photographs of nebulae.
      const gray = NEBULA_SOFTEN * (r + g + b) / 3;
      data[p] = r * (1 - NEBULA_SOFTEN) + gray;
      data[p + 1] = g * (1 - NEBULA_SOFTEN) + gray;
      data[p + 2] = b * (1 - NEBULA_SOFTEN) + gray;
      data[p + 3] = 255 * NEBULA_MAX_ALPHA * toneMap(light);
    }
  }
  nctx.putImageData(img, 0, 0);
  const msPerCell = (performance.now() - drawStart) / (nx * ny);
  nebulaMsPerCell += 0.1 * (msPerCell - nebulaMsPerCell);
  ctx.save();
  // The gas glows, so its light adds to what is behind it.
  ctx.globalCompositeOperation = "lighter";
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(nebulaCanvas, 0, 0, nx, ny, 0, 0, nx * cell, ny * cell);
  ctx.restore();
}

// ─── View transform ────────────────────────────────────────────────────────────────────────────────

/** Maps rest-frame events to positions in the ship's frame. */
class View {
  /** Unit vector along the ship's velocity. */
  nx = 1;
  ny = 0;
  vx = 0;
  vy = 0;
  g = 1;
  lorentz = true;
  doppler = true;
  /** Metric factor at the ship. */
  fShip = 1;
  constructor(public ship: Ship) {}

  update(lorentz: boolean): void {
    this.lorentz = lorentz;
    this.doppler = colorMode !== "off";
    this.fShip = metricFactor(this.ship.x, this.ship.y);
    const { vx, vy, g } = velocityOf(this.ship);
    const v = Math.hypot(vx, vy);
    this.vx = vx;
    this.vy = vy;
    this.g = g;
    if (v > 0) {
      this.nx = vx / v;
      this.ny = vy / v;
    }
  }

  /** Contraction factor along the ship's velocity. */
  get k(): number {
    return this.lorentz ? 1 / this.g : 1;
  }

  /** Lengths along the ship's velocity shrink by 1/γ. */
  contract(dx: number, dy: number): { x: number; y: number } {
    const par = (dx * this.nx + dy * this.ny) * (1 - this.k);
    return { x: dx - par * this.nx, y: dy - par * this.ny };
  }

  expand(dx: number, dy: number): { x: number; y: number } {
    const par = (dx * this.nx + dy * this.ny) * (1 / this.k - 1);
    return { x: dx + par * this.nx, y: dy + par * this.ny };
  }

  /** The contraction as a canvas transform [a, b, c, d]. */
  matrix(): [number, number, number, number] {
    const f = 1 - this.k;
    return [1 - f * this.nx * this.nx, -f * this.nx * this.ny, -f * this.nx * this.ny, 1 - f * this.ny * this.ny];
  }

  /** For a point at rest at (x, y), its position in ship coordinates and the rest-frame time of the
   *  event there that the ship considers simultaneous with now: t = t₀ + v·Δx / c². */
  locateStatic(x: number, y: number): { sx: number; sy: number; t: number } {
    const dx = x - this.ship.x;
    const dy = y - this.ship.y;
    const p = this.contract(dx, dy);
    const dt = this.lorentz ? (this.vx * dx + this.vy * dy) / C2 : 0;
    return { sx: p.x, sy: p.y, t: this.ship.t + dt };
  }

  /** Doppler factor (observed / emitted frequency) of light from a source at rest-frame offset
   *  (dx, dy) moving with rest-frame velocity (sx, sy). With n the direction from the ship to the
   *  source, the kinematic part is D = γ_ship (1 + β_ship·n) / (γ_source (1 + β_source·n)). The
   *  gravitational part, √(f_source / f_ship), redshifts light climbing out of a gravity well and
   *  blueshifts light falling into one. */
  dopplerFactor(dx: number, dy: number, sx = 0, sy = 0): number {
    if (!this.doppler) return 1;
    const d = Math.hypot(dx, dy);
    if (d === 0) return 1;
    const nx = dx / d;
    const ny = dy / d;
    const gs = 1 / Math.sqrt(1 - Math.min(1 - 1e-12, (sx * sx + sy * sy) / C2));
    const kinematic = (this.g * (1 + (this.vx * nx + this.vy * ny) / C)) / (gs * (1 + (sx * nx + sy * ny) / C));
    const gravitational = gravityOn ? Math.sqrt(metricFactor(this.ship.x + dx, this.ship.y + dy) / this.fShip) : 1;
    return kinematic * gravitational;
  }

  /** Where a moving body is at the event on its path that the ship considers simultaneous with now,
   *  in the rest frame. */
  locateMoving(m: NonNullable<Body["motion"]>): { x: number; y: number } {
    const t = this.lorentz
      ? R.simultaneousTime(C, this.ship.t, this.ship.x, this.ship.y, this.vx, this.vy, m.x0, m.y0, m.vx, m.vy)
      : this.ship.t;
    return { x: m.x0 + m.vx * t, y: m.y0 + m.vy * t };
  }

  /** Finds the event on a recorded worldline that the ship considers simultaneous with now. */
  locateRun(samples: GhostSample[]): { sample: GhostSample; sx: number; sy: number } | null {
    if (samples.length === 0) return null;
    const at = (t: number) => sampleRunAt(samples, t);
    const t0 = this.ship.t;
    let sample: GhostSample;
    if (!this.lorentz) {
      sample = at(t0);
    } else {
      // f(t) = (t − t₀) − v·(X(t) − x₀)/c² increases with t, since nothing outruns light.
      const f = (t: number) => {
        const s = at(t);
        return t - t0 - (this.vx * (s.x - this.ship.x) + this.vy * (s.y - this.ship.y)) / C2;
      };
      // Anything far enough away to be off screen is outside this window.
      const span = 200000 / C + 10;
      let lo = t0 - span;
      let hi = t0 + span;
      if (f(lo) > 0 || f(hi) < 0) return null;
      for (let i = 0; i < 40; i++) {
        const mid = (lo + hi) / 2;
        if (f(mid) < 0) lo = mid;
        else hi = mid;
      }
      sample = at((lo + hi) / 2);
    }
    const p = this.contract(sample.x - this.ship.x, sample.y - this.ship.y);
    return { sample, sx: p.x, sy: p.y };
  }
}

// ─── Rendering ─────────────────────────────────────────────────────────────────────────────────────

interface Options {
  grid: boolean;
  clocks: boolean;
  ghost: boolean;
  orbits: boolean;
  zoom: number;
}

interface Stars {
  x: Float32Array;
  y: Float32Array;
  temp: Float32Array;
  lambda: Float32Array;
  b: Float32Array;
  s: Uint8Array;
}

function makeStars(): Stars {
  const rand = seededRandom(12345);
  const n = STARS_PER_TILE;
  const stars: Stars = {
    x: new Float32Array(n), y: new Float32Array(n), temp: new Float32Array(n), lambda: new Float32Array(n), b: new Float32Array(n), s: new Uint8Array(n),
  };
  for (let i = 0; i < n; i++) {
    stars.x[i] = rand() * STAR_TILE;
    stars.y[i] = rand() * STAR_TILE;
    stars.temp[i] = 2800 + 9000 * rand() ** 2;
    stars.lambda[i] = 420 + 260 * rand();
    stars.b[i] = 0.3 + 0.7 * rand() ** 2;
    stars.s[i] = rand() < 0.1 ? 2 : 1;
  }
  return stars;
}

const MONO = "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace";
const HUD = "#dfe8ff";

/** Distance from the ship to the surface of the nearest body, in light-travel time, or null if the
 *  map has no bodies. */
function nearestBodyLine(ship: Ship, bodies: Body[]): string | null {
  if (bodies.length === 0) return null;
  let best = bodies[0];
  let bestD = Infinity;
  for (const b of bodies) {
    const d = Math.hypot(b.x - ship.x, b.y - ship.y) - b.r;
    if (d < bestD) {
      bestD = d;
      best = b;
    }
  }
  const lightSeconds = Math.max(0, bestD) / C;
  const when = lightSeconds < 120 ? `${lightSeconds.toFixed(2)} light-s`
             : lightSeconds < 7200 ? `${(lightSeconds / 60).toFixed(1)} light-min`
             : `${(lightSeconds / 3600).toFixed(2)} light-h`;
  return `nearest: ${best.name}, ${when}`;
}

/** The speed of light in meters per second, and how it compares with the real value. */
function speedOfLightText(): { text: string; real: boolean } {
  const real = C === REAL_C;
  const text = `${formatScientific(C * METERS_PER_UNIT)} m/s`;
  return { text: real ? `${text} (real)` : `${text} (${(C / REAL_C).toFixed(2)}× real)`, real };
}

function render(ctx: CanvasRenderingContext2D, state: State, track: Track, bodies: Body[], stars: Stars,
                bests: Run[], view: View, opts: Options, width: number, height: number, dpr: number,
                overlay: string | null): void {
  const ship = state.ship;
  diskAreaLastFrame = Math.max(1, diskAreaThisFrame);
  diskAreaThisFrame = 0;
  /** Pixels per world unit at zoom 1; icons (the ships) keep this size at every zoom. */
  const baseScale = Math.max(width, height) / VIEW_SPAN;
  const scale = baseScale * opts.zoom;
  const cx = width / 2;
  const cy = height / 2;
  const halfW = cx / scale;
  const halfH = cy / scale;
  const [ma, mb, mc, md] = view.matrix();
  const toX = (sx: number) => cx + sx * scale;
  const toY = (sy: number) => cy + sy * scale;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.fillStyle = "#04060d";
  ctx.fillRect(0, 0, width, height);

  // Where each ghost is drawn on its recording. Ghosts disturb the gas of a nebula or an accretion
  // disk only while they are shown.
  const shownGhostPaths = (): { samples: GhostSample[]; t: number }[] => {
    const paths: { samples: GhostSample[]; t: number }[] = [];
    if (opts.ghost && state.phase !== "ready") {
      for (const run of bests) {
        const loc = view.locateRun(run.samples);
        if (loc) paths.push({ samples: run.samples, t: loc.sample.t });
      }
    }
    return paths;
  };

  // The nebula, behind everything else.
  const neb = nebulaFor(track);
  if (neb) {
    updateNebula(neb, ship, view, shownGhostPaths(), state.crashTimer === 0);
    drawNebula(ctx, neb, ship, view, scale, width, height, dpr);
  }

  const onScreen = (sx: number, sy: number, margin: number) =>
    Math.abs(sx) < halfW + margin && Math.abs(sy) < halfH + margin;

  // The rest-frame region (relative to the ship) that can appear on screen.
  const corners = [[-halfW, -halfH], [halfW, -halfH], [-halfW, halfH], [halfW, halfH]].map(([x, y]) => view.expand(x, y));
  const minX = Math.min(...corners.map(p => p.x)) - 100;
  const maxX = Math.max(...corners.map(p => p.x)) + 100;
  const minY = Math.min(...corners.map(p => p.y)) - 100;
  const maxY = Math.max(...corners.map(p => p.y)) + 100;
  const inRegion = (x: number, y: number) => {
    const dx = x - ship.x;
    const dy = y - ship.y;
    return dx > minX && dx < maxX && dy > minY && dy < maxY;
  };
  // Level of detail: when zoomed out, stars, grid lines, and clocks are spaced farther apart so the
  // number drawn stays manageable.
  const regionW = maxX - minX;
  const regionH = maxY - minY;
  const spacingFor = (base: number, maxCount: number) => {
    let sp = base;
    while ((regionW / sp) * (regionH / sp) > maxCount) sp *= 2;
    return sp;
  };
  let gridSpacing = GRID_SPACING;
  while (regionW / gridSpacing + regionH / gridSpacing > 120) gridSpacing *= 2;
  const clockSpacing = spacingFor(CLOCK_SPACING, 150);

  // Rest-frame grid: coordinate lines rather than physical objects, so no Doppler shift.
  if (opts.grid) {
    ctx.lineWidth = 1;
    const drawLines = (vertical: boolean) => {
      const base = vertical ? ship.x : ship.y;
      const lo = vertical ? minX : minY;
      const hi = vertical ? maxX : maxY;
      for (let k = Math.ceil((base + lo) / gridSpacing); k * gridSpacing <= base + hi; k++) {
        const off = k * gridSpacing - base;
        const a = vertical ? view.contract(off, minY) : view.contract(minX, off);
        const b = vertical ? view.contract(off, maxY) : view.contract(maxX, off);
        ctx.strokeStyle = ((k % 4) + 4) % 4 === 0 ? "rgba(90, 130, 220, 0.22)" : "rgba(90, 130, 220, 0.09)";
        ctx.beginPath();
        ctx.moveTo(toX(a.x), toY(a.y));
        ctx.lineTo(toX(b.x), toY(b.y));
        ctx.stroke();
      }
    };
    drawLines(true);
    drawLines(false);
  }

  // Stars in nested layers: layer k repeats the same pattern on tiles 2^k times as large, so every
  // star stays in place as the view grows. As the view stretches or zooms out, the densest layer
  // fades out gradually, which keeps the number of stars drawn manageable without stars jumping.
  const starSrc: Source = { T: 0, lambda: 0 };
  const starLevel = Math.max(0, 0.5 * Math.log2((regionW * regionH) / (30 * STAR_TILE * STAR_TILE)));
  const firstLayer = Math.floor(starLevel);
  for (let layer = firstLayer; layer < firstLayer + 3; layer++) {
    const tile = STAR_TILE * 2 ** layer;
    const tileScale = tile / STAR_TILE;
    const layerAlpha = layer === firstLayer ? 1 - (starLevel - firstLayer) : 1;
    for (let ti = Math.floor((ship.x + minX) / tile); ti * tile <= ship.x + maxX; ti++) {
      for (let tj = Math.floor((ship.y + minY) / tile); tj * tile <= ship.y + maxY; tj++) {
        for (let i = 0; i < STARS_PER_TILE; i++) {
          const dx = ti * tile + stars.x[i] * tileScale - ship.x;
          const dy = tj * tile + stars.y[i] * tileScale - ship.y;
          const p = view.contract(dx, dy);
          if (!onScreen(p.x, p.y, 2)) continue;
          const s = stars.s[i];
          starSrc.T = stars.temp[i];
          starSrc.lambda = stars.lambda[i];
          ctx.fillStyle = sourceColor(starSrc, view.dopplerFactor(dx, dy), stars.b[i] * layerAlpha);
          ctx.fillRect(toX(p.x) - s / 2, toY(p.y) - s / 2, s, s);
        }
      }
    }
  }

  // Clocks on a square lattice. Each reads the rest-frame race time of the event that the ship
  // considers simultaneous with now.
  if (opts.clocks && opts.zoom >= MIN_ZOOM_FOR_CLOCKS) {
    ctx.font = `11px ${MONO}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    // The lattice is offset by half the finest spacing, so each coarser lattice (used when zoomed out
    // or moving fast) is a subset of the finer ones and its clocks stay put.
    const half = CLOCK_SPACING / 2;
    for (let i = Math.ceil((ship.x + minX - half) / clockSpacing); i * clockSpacing + half <= ship.x + maxX; i++) {
      for (let j = Math.ceil((ship.y + minY - half) / clockSpacing); j * clockSpacing + half <= ship.y + maxY; j++) {
        const x = i * clockSpacing + half;
        const y = j * clockSpacing + half;
        const loc = view.locateStatic(x, y);
        if (!onScreen(loc.sx, loc.sy, CLOCK_RADIUS + 60 / scale)) continue;
        if (bodies.some(b => Math.hypot(x - b.x, y - b.y) < b.r + CLOCK_RADIUS)) continue;
        // A clock deep in a gravity well runs slow: it reads √f times the rest-frame time.
        const reading = loc.t * Math.sqrt(metricFactor(x, y));
        const color = sourceColor(SOURCES.clock, view.dopplerFactor(x - ship.x, y - ship.y));
        const px = toX(loc.sx);
        const py = toY(loc.sy);
        ctx.save();
        ctx.translate(px, py);
        ctx.transform(ma, mb, mc, md, 0, 0);
        ctx.scale(scale, scale);
        ctx.lineWidth = 1.5 / scale;
        ctx.strokeStyle = color;
        ctx.beginPath();
        ctx.arc(0, 0, CLOCK_RADIUS, 0, Math.PI * 2);
        ctx.stroke();
        for (let h = 0; h < 10; h++) {
          const a = (h / 10) * Math.PI * 2;
          ctx.beginPath();
          ctx.moveTo(Math.sin(a) * CLOCK_RADIUS * 0.8, -Math.cos(a) * CLOCK_RADIUS * 0.8);
          ctx.lineTo(Math.sin(a) * CLOCK_RADIUS, -Math.cos(a) * CLOCK_RADIUS);
          ctx.stroke();
        }
        const hand = (reading / CLOCK_PERIOD) * Math.PI * 2;
        ctx.lineWidth = 2.2 / scale;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.sin(hand) * CLOCK_RADIUS * 0.85, -Math.cos(hand) * CLOCK_RADIUS * 0.85);
        ctx.stroke();
        ctx.restore();
        ctx.fillStyle = color;
        ctx.fillText(`${reading.toFixed(1)} s`, px, py + CLOCK_RADIUS * scale + 4);
      }
    }
  }

  // Track edges, colored segment by segment because the Doppler factor depends on direction.
  const n = track.cx.length;
  ctx.lineWidth = 1.6;
  ctx.lineCap = "round";
  for (const [ex, ey] of [[track.lx, track.ly], [track.rx, track.ry]]) {
    let currentColor = "";
    let open = false;
    for (let i = 0; i < (track.open ? n - 1 : n); i++) {
      const j = (i + 1) % n;
      if (!inRegion(ex[i], ey[i]) && !inRegion(ex[j], ey[j])) {
        if (open) ctx.stroke();
        open = false;
        continue;
      }
      const mx = (ex[i] + ex[j]) / 2 - ship.x;
      const my = (ey[i] + ey[j]) / 2 - ship.y;
      const color = sourceColor(SOURCES.trackLamp, view.dopplerFactor(mx, my), 0.75);
      const a = view.contract(ex[i] - ship.x, ey[i] - ship.y);
      const b = view.contract(ex[j] - ship.x, ey[j] - ship.y);
      if (!open || color !== currentColor) {
        if (open) ctx.stroke();
        ctx.strokeStyle = color;
        currentColor = color;
        ctx.beginPath();
        ctx.moveTo(toX(a.x), toY(a.y));
        open = true;
      }
      ctx.lineTo(toX(b.x), toY(b.y));
    }
    if (open) ctx.stroke();
    // Lamps along the edge.
    for (let i = 0; i < (opts.zoom >= MIN_ZOOM_FOR_LAMPS ? n : 0); i += LAMP_EVERY) {
      if (!inRegion(ex[i], ey[i])) continue;
      const dx = ex[i] - ship.x;
      const dy = ey[i] - ship.y;
      const p = view.contract(dx, dy);
      if (!onScreen(p.x, p.y, 4)) continue;
      ctx.fillStyle = sourceColor(SOURCES.trackLamp, view.dopplerFactor(dx, dy));
      ctx.beginPath();
      ctx.arc(toX(p.x), toY(p.y), 2.6, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Gates. The next gate to pass is drawn across the track; the others show only their posts. Gates are
  // drawn in their rest colors at full brightness, without Doppler shifts, so they stay easy to see.
  const nextGate = state.phase === "finished" ? -1 : state.passed % checkpointCount(track);
  const pulse = 0.65 + 0.35 * Math.sin(performance.now() / 160);
  (track.zones ? [] : track.gates).forEach((gi, g) => {
    const isStart = g === 0;
    const src = isStart ? SOURCES.start : SOURCES.gate;
    const ends = [[track.lx[gi], track.ly[gi]], [track.rx[gi], track.ry[gi]]];
    if (!ends.some(([x, y]) => inRegion(x, y))) return;
    const pts = ends.map(([x, y]) => view.contract(x - ship.x, y - ship.y));
    // Seconds since the ship last passed this gate. A passed gate's posts vanish, then fade back in for
    // the next lap; the next gate's posts are always shown, such as after a crash rewinds past a gate.
    const flashAt = state.gateFlashAt.get(g);
    const age = flashAt === undefined ? Infinity : (performance.now() - flashAt) / 1000;
    const postsShown = g === nextGate ? 1 : Math.min(1, Math.max(0, (age - GATE_POSTS_HIDDEN_TIME) / GATE_POSTS_FADE_IN_TIME));
    if (g === nextGate || isStart) {
      ctx.strokeStyle = sourceColor(src, 1, g === nextGate ? pulse : 0.35);
      ctx.lineWidth = g === nextGate ? 3 : 2;
      ctx.setLineDash(isStart ? [10, 8] : []);
      ctx.beginPath();
      ctx.moveTo(toX(pts[0].x), toY(pts[0].y));
      ctx.lineTo(toX(pts[1].x), toY(pts[1].y));
      ctx.stroke();
      ctx.setLineDash([]);
    }
    if (postsShown > 0) ends.forEach((_, e) => {
      ctx.save();
      ctx.translate(toX(pts[e].x), toY(pts[e].y));
      ctx.transform(ma, mb, mc, md, 0, 0);
      ctx.scale(scale, scale);
      ctx.fillStyle = sourceColor(src, 1, (g === nextGate ? 1 : 0.7) * postsShown);
      ctx.beginPath();
      ctx.arc(0, 0, postRadius(track.width), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    // A green flash, fading out, across a gate that was just passed, while its posts shrink away.
    const flash = g === nextGate ? 0 : 1 - age / GATE_FLASH_TIME;
    if (flash > 0) {
      ctx.strokeStyle = `rgba(${GATE_FLASH_RGB}, ${flash})`;
      ctx.lineWidth = 3 + 5 * flash;
      ctx.beginPath();
      ctx.moveTo(toX(pts[0].x), toY(pts[0].y));
      ctx.lineTo(toX(pts[1].x), toY(pts[1].y));
      ctx.stroke();
      ends.forEach((_, e) => {
        ctx.save();
        ctx.translate(toX(pts[e].x), toY(pts[e].y));
        ctx.transform(ma, mb, mc, md, 0, 0);
        ctx.scale(scale, scale);
        ctx.fillStyle = `rgba(${GATE_FLASH_RGB}, ${flash})`;
        ctx.beginPath();
        ctx.arc(0, 0, postRadius(track.width) * flash, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
    }
  });

  // Zones: circles at rest, so ellipses in the ship's frame, drawn like the gates in their rest colors.
  // The next zone to reach pulses, the start and finish is dashed, and a zone just reached flashes green.
  track.zones?.forEach((z, g) => {
    const dx = z.x - ship.x;
    const dy = z.y - ship.y;
    if (dx + z.r < minX || dx - z.r > maxX || dy + z.r < minY || dy - z.r > maxY) return;
    const flashAt = state.gateFlashAt.get(g);
    const age = flashAt === undefined ? Infinity : (performance.now() - flashAt) / 1000;
    const flash = g === nextGate ? 0 : Math.max(0, 1 - age / GATE_FLASH_TIME);
    const src = g === 0 ? SOURCES.start : SOURCES.gate;
    ctx.beginPath();
    const segs = 512;
    traceOnScreen(ctx, segs, width, height, k => {
      const a = (2 * Math.PI * k) / segs;
      const p = view.contract(dx + z.r * Math.cos(a), dy + z.r * Math.sin(a));
      return [toX(p.x), toY(p.y)];
    });
    ctx.strokeStyle = sourceColor(src, 1, g === nextGate ? pulse : 0.35);
    ctx.lineWidth = g === nextGate ? 3 : 2;
    ctx.setLineDash(g === 0 ? [10, 8] : []);
    ctx.stroke();
    ctx.setLineDash([]);
    if (flash > 0) {
      ctx.strokeStyle = `rgba(${GATE_FLASH_RGB}, ${flash})`;
      ctx.lineWidth = 3 + 5 * flash;
      ctx.stroke();
    }
  });

  // Orbits: circles at rest in the rest frame, so ellipses in the ship's frame. Only the part of each
  // orbit near the view is drawn, since the outer orbits are millions of units across.
  const reach = Math.hypot(Math.max(-minX, maxX), Math.max(-minY, maxY));
  if (opts.orbits) {
    ctx.strokeStyle = "rgba(150, 175, 230, 0.35)";
    ctx.lineWidth = 1;
    ctx.setLineDash([6, 6]);
    for (const b of bodies) {
      if (b.orbitR === 0) continue;
      const ox = ship.x - b.orbitX;
      const oy = ship.y - b.orbitY;
      const d = Math.hypot(ox, oy);
      if (Math.abs(d - b.orbitR) > reach) continue;
      let a0 = 0;
      let a1 = Math.PI * 2;
      if (b.orbitR > reach && d > 0) {
        const mid = Math.atan2(oy, ox);
        const halfSpan = Math.min(Math.PI, 2 * Math.asin(Math.min(1, reach / b.orbitR)) + 0.01);
        a0 = mid - halfSpan;
        a1 = mid + halfSpan;
      }
      ctx.beginPath();
      const segs = 240;
      traceOnScreen(ctx, segs, width, height, k => {
        const a = a0 + ((a1 - a0) * k) / segs;
        const p = view.contract(b.orbitX + b.orbitR * Math.cos(a) - ship.x, b.orbitY + b.orbitR * Math.sin(a) - ship.y);
        return [toX(p.x), toY(p.y)];
      });
      ctx.stroke();
    }
    ctx.setLineDash([]);
  }

  // The paths of moving bodies: straight lines at rest, so straight lines in the ship's frame too.
  // Each is drawn across the whole view.
  ctx.strokeStyle = MOVING_PATH_COLOR;
  ctx.lineWidth = 1.2;
  ctx.setLineDash([3, 7]);
  for (const b of bodies) {
    if (!b.motion) continue;
    const V = Math.hypot(b.motion.vx, b.motion.vy);
    if (V === 0) continue;
    const nx = b.motion.vx / V;
    const ny = b.motion.vy / V;
    // From the point on the path nearest the ship, far enough each way to leave the view.
    const along = (ship.x - b.x) * nx + (ship.y - b.y) * ny;
    const span = (2 * reach) / view.k;
    const a = view.contract(b.x + (along - span) * nx - ship.x, b.y + (along - span) * ny - ship.y);
    const e = view.contract(b.x + (along + span) * nx - ship.x, b.y + (along + span) * ny - ship.y);
    ctx.beginPath();
    ctx.moveTo(toX(a.x), toY(a.y));
    ctx.lineTo(toX(e.x), toY(e.y));
    ctx.stroke();
  }
  ctx.setLineDash([]);

  /** A black hole's accretion disk. */
  const drawDisk = (b: Body) => {
    const rs = b.r;
    const ghostPaths = shownGhostPaths();
    // Gas can be stirred out to DISK_GAS_OUTER.
    const diskR = DISK_GAS_OUTER * rs;
    const { field: gas, offsets } = updateDiskField(b, ship, view, ghostPaths, state.crashTimer === 0, diskR * scale);
    // The disk is drawn one cell at a time on a low-resolution offscreen canvas, then scaled up
    // smoothly. Each cell takes the color of the gas it shows: its temperature, its Doppler shift
    // (the gas orbits at up to 0.7c, so the side moving toward the ship is blueshifted and
    // brighter), and its gravitational redshift.
    const center = view.contract(b.x - ship.x, b.y - ship.y);
    // The disk's outer edge is an ellipse in the ship's frame; this is its bounding box, on screen.
    const ex = diskR * Math.hypot(ma, mc) * scale;
    const ey = diskR * Math.hypot(mb, md) * scale;
    const x0 = Math.max(0, Math.floor(toX(center.x) - ex));
    const x1 = Math.min(width, Math.ceil(toX(center.x) + ex));
    const y0 = Math.max(0, Math.floor(toY(center.y) - ey));
    const y1 = Math.min(height, Math.ceil(toY(center.y) + ey));
    // On the GPU, where WebGL 2 is available, every pixel is worked out.
    if (x1 > x0 && y1 > y0 && diskRenderer !== false && blackbodyColors()) {
      diskRenderer ??= DiskRenderer.create(BB_TABLE, BB_MIN_LOG, BB_MAX_LOG) ?? false;
      const masses = activeMasses();
      if (diskRenderer && diskRenderer.draw(gas, offsets, {
        width, height, dpr, scale, x0, y0, x1, y1, dirX: view.nx, dirY: view.ny, k: view.k,
        holeX: b.x - ship.x, holeY: b.y - ship.y, rs, GM: b.GM, c: C,
        inner: DISK_INNER, outer: DISK_OUTER, peakEmission: DISK_PEAK_EMISSION, maxBeta: DISK_MAX_BETA,
        doppler: view.doppler, gamma: view.g, betaX: view.vx / C, betaY: view.vy / C,
        gravity: gravityOn, masses: masses.map(m => ({ x: m.x - ship.x, y: m.y - ship.y, r: m.r, GM: m.GM })),
        fShip: view.fShip,
      })) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        const d = diskRenderer.canvas.width / width;
        ctx.drawImage(diskRenderer.canvas, x0 * d, y0 * d, (x1 - x0) * d, (y1 - y0) * d, x0, y0, x1 - x0, y1 - y0);
        ctx.restore();
        return;
      }
    }
    if (x1 > x0 && y1 > y0) {
      // As many cells as this disk's share of the drawing time allows (see DISK_DRAW_MS).
      const area = (x1 - x0) * (y1 - y0);
      diskAreaThisFrame += area;
      const share = Math.min(1, area / diskAreaLastFrame);
      const budget = Math.min(DISK_MAX_CELLS, share * Math.max(DISK_MIN_CELLS, DISK_DRAW_MS / diskMsPerCell));
      // The finest detail shrinks along the ship's velocity with the Lorentz contraction.
      const cell = diskCellSize(area, budget, DISK_CELL_DETAIL * rs * scale * view.k);
      const drawStart = performance.now();
      const nx = Math.ceil((x1 - x0) / cell);
      const ny = Math.ceil((y1 - y0) / cell);
      diskCanvas ??= document.createElement("canvas");
      if (diskCanvas.width <= nx || diskCanvas.height <= ny) {
        diskCanvas.width = Math.max(diskCanvas.width, nx + 1);
        diskCanvas.height = Math.max(diskCanvas.height, ny + 1);
      }
      const dctx = diskCanvas.getContext("2d")!;
      // Smoothing reads one pixel past the cells drawn, so that pixel must be clear.
      dctx.clearRect(0, 0, nx + 1, ny + 1);
      const img = dctx.createImageData(nx, ny);
      const data = img.data;
      // The inner edge fades over at least about two cells, so it shows no stair steps.
      const edge = Math.max(0.25, (2 * cell) / (scale * rs));
      for (let j = 0; j < ny; j++) {
        for (let i = 0; i < nx; i++) {
          const rest = view.expand((x0 + (i + 0.5) * cell - cx) / scale, (y0 + (j + 0.5) * cell - cy) / scale);
          const gx = rest.x + ship.x - b.x;
          const gy = rest.y + ship.y - b.y;
          const r = Math.hypot(gx, gy) / rs;
          if (r <= DISK_GAS_INNER || r >= DISK_GAS_OUTER) continue;
          const a = Math.atan2(gy, gx);
          // The gas's state here: heated gas is hotter and brighter, and thinner gas is dimmer.
          // Gas stirred past the edges of the disk glows there too.
          gas.sample(r, a, offsets, gasState);
          const undisturbed = diskGas(r, edge);
          const glow = diskBrightness(r) * Math.max(0, undisturbed + gasState.dens);
          // Heated gas glows as brightly as the body of the disk would there, even where the ship
          // pushed the gas aside, so a hot wake shows as a bright streak rather than a dark gap.
          const heatGlow = diskBrightness(r) * Math.max(undisturbed, undisturbed + gasState.dens);
          if (glow === 0 && (heatGlow === 0 || gasState.heat <= 0)) continue;
          // Orbital speed of the gas, measured by an observer at rest there.
          const beta = diskBeta(b, r);
          // Heat raises the temperature less and less as it piles up, so the hottest gas still
          // shows a gradient instead of a flat patch of the hottest color.
          const heat = 1 - Math.exp(-Math.max(0, gasState.heat));
          // In a thin disk the temperature falls like r^(-3/4).
          const f = Math.pow(r / DISK_INNER, -0.75);
          diskSrc.T = 7500 * f * (1 + 1.6 * heat);
          diskSrc.lambda = (560 + 80 * (1 - f)) / (1 + 0.5 * heat);
          const D = view.dopplerFactor(rest.x, rest.y, beta * C * Math.sin(a), -beta * C * Math.cos(a));
          smoothShiftedLight(diskSrc, D, diskLight);
          const light = 0.8 * (glow + 1.8 * heat * Math.min(1, heatGlow * 4)) * diskLight[3];
          // Light too bright to show turns the color toward white, as in an overexposed photo,
          // and the brightness bends smoothly toward its limit instead of clipping.
          const white = Math.min(0.7, 0.5 * Math.max(0, light - 1));
          const k = (j * nx + i) * 4;
          data[k] = diskLight[0] + (255 - diskLight[0]) * white;
          data[k + 1] = diskLight[1] + (255 - diskLight[1]) * white;
          data[k + 2] = diskLight[2] + (255 - diskLight[2]) * white;
          data[k + 3] = 255 * toneMap(light);
        }
      }
      dctx.putImageData(img, 0, 0);
      // Small disks are mostly fixed costs, so only disks with enough cells update the average.
      if (nx * ny >= 2000) {
        const msPerCell = (performance.now() - drawStart) / (nx * ny);
        diskMsPerCell += 0.1 * (msPerCell - diskMsPerCell);
      }
      ctx.save();
      // The gas glows, so its light adds to what is behind it.
      ctx.globalCompositeOperation = "lighter";
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(diskCanvas, 0, 0, nx, ny, x0, y0, nx * cell, ny * cell);
      ctx.restore();
    }
  };

  /** A black hole: an accretion disk of gas orbiting from the innermost stable orbit (3 r_s) outward,
   *  the photon sphere (1.5 r_s), where light can orbit, and the black event horizon (r_s). */
  const drawBlackHole = (b: Body) => {
    const rs = b.r;
    // A moving black hole has left its gas behind, so it has no disk.
    if (!b.motion) drawDisk(b);
    const p = view.contract(b.x - ship.x, b.y - ship.y);
    ctx.save();
    ctx.translate(toX(p.x), toY(p.y));
    ctx.transform(ma, mb, mc, md, 0, 0);
    ctx.scale(scale, scale);
    const V = b.motion ? Math.hypot(b.motion.vx, b.motion.vy) : 0;
    if (V > 0 && view.lorentz) {
      // A moving black hole is round in its own frame, so in the rest frame it is contracted along
      // its motion by 1/Γ.
      const nx = b.motion!.vx / V;
      const ny = b.motion!.vy / V;
      const f = 1 - Math.sqrt(1 - (V * V) / C2);
      ctx.transform(1 - f * nx * nx, -f * nx * ny, -f * nx * ny, 1 - f * ny * ny, 0, 0);
    }
    ctx.lineWidth = 1.2 / scale;
    ctx.setLineDash([4 / scale, 4 / scale]);
    ctx.strokeStyle = "rgba(255, 230, 180, 0.5)";
    ctx.beginPath();
    ctx.arc(0, 0, 1.5 * rs, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#000";
    ctx.strokeStyle = "rgba(255, 255, 255, 0.45)";
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(rs, 2.5 / scale), 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  };

  // The Sun, planets, and Moon, to scale. Each is drawn at least a few pixels across so it can be
  // found, and labeled.
  ctx.font = "12px system-ui, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  // Labels are skipped where they would overlap a label already drawn.
  const labels: { x: number; y: number }[] = [];
  const priority = (b: Body) => ["Sun", "Earth", "Moon"].indexOf(b.name) >>> 0; // others last
  for (const b of [...bodies].sort((p, q) => priority(p) - priority(q))) {
    const dx = b.x - ship.x;
    const dy = b.y - ship.y;
    const p = view.contract(dx, dy);
    if (!onScreen(p.x, p.y, b.r * (b.kind === "blackhole" ? DISK_GAS_OUTER : 1) + 40 / scale)) continue;
    const rPx = b.r * scale;
    if (b.kind === "blackhole") {
      drawBlackHole(b);
    } else {
      const color = sourceColor(b.src, view.dopplerFactor(dx, dy));
      ctx.fillStyle = color;
      if (b.glow) {
        ctx.shadowColor = color;
        ctx.shadowBlur = 30;
      }
      ctx.save();
      ctx.translate(toX(p.x), toY(p.y));
      if (rPx >= 2.5) {
        ctx.transform(ma, mb, mc, md, 0, 0);
        ctx.beginPath();
        ctx.arc(0, 0, rPx, 0, Math.PI * 2);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, 2.5, 0, Math.PI * 2);
      }
      ctx.fill();
      ctx.restore();
      ctx.shadowBlur = 0;
    }
    if (b.label === false) continue;
    const lx = toX(p.x);
    const ly = toY(p.y) + Math.max(rPx, 2.5) + 4;
    if (labels.some(l => Math.abs(l.x - lx) < 50 && Math.abs(l.y - ly) < 14)) continue;
    labels.push({ x: lx, y: ly });
    ctx.fillStyle = "rgba(223, 232, 255, 0.75)";
    ctx.fillText(b.name, lx, ly);
  }

  // The trail, fading over the last few seconds of ship time. Its markers are at rest, so each is
  // shown only once the ship considers it to have been left behind.
  ctx.lineWidth = 2;
  for (let i = 1; i < state.trail.length; i++) {
    const a = state.trail[i - 1];
    const b = state.trail[i];
    const la = view.locateStatic(a.x, a.y);
    const lb = view.locateStatic(b.x, b.y);
    if (la.t < a.t || lb.t < b.t) continue;
    const age = (ship.tau - b.tau) / (TRAIL_TIME * gameSpeed);
    ctx.strokeStyle = `rgba(255, 111, 174, ${(0.7 * (1 - age)).toFixed(3)})`;
    ctx.beginPath();
    ctx.moveTo(toX(la.sx), toY(la.sy));
    ctx.lineTo(toX(lb.sx), toY(lb.sy));
    ctx.stroke();
  }

  // Where a ray from the center of the screen at angle `ang` meets a rectangle inset from the edges.
  const edgePoint = (ang: number, inset: number) => {
    const rx = cx - inset;
    const ry = cy - inset;
    const t = Math.min(rx / Math.abs(Math.cos(ang) || 1e-9), ry / Math.abs(Math.sin(ang) || 1e-9));
    return { x: cx + Math.cos(ang) * t, y: cy + Math.sin(ang) * t };
  };

  // Ghosts of the best runs, each shown at the event on its worldline that is simultaneous with now.
  // Ghosts off screen get a numbered marker on the edge of the screen pointing toward them; the
  // markers are drawn last, on top of the display panels.
  const ghostMarkers: { ang: number; rank: number }[] = [];
  if (opts.ghost && state.phase !== "ready") {
    bests.forEach((run, rank) => {
      const loc = view.locateRun(run.samples);
      if (!loc) return;
      if (!onScreen(loc.sx, loc.sy, 0)) {
        ghostMarkers.push({ ang: Math.atan2(loc.sy, loc.sx), rank });
        return;
      }
      const q = loc.sample;
      const D = view.dopplerFactor(q.x - ship.x, q.y - ship.y, q.vx, q.vy);
      // The Doppler shift changes the ghost's color, but the ghost stays bright enough to see.
      const color = sourceColor(SOURCES.ghost, D, 0.85, 0.75, 0.3);
      // The ghost is contracted along its velocity relative to the ship.
      const w = view.lorentz ? addVelocities(-view.vx, -view.vy, q.vx, q.vy) : { x: 0, y: 0 };
      const wMag = Math.hypot(w.x, w.y);
      ctx.save();
      ctx.translate(toX(loc.sx), toY(loc.sy));
      if (wMag > 1e-6) {
        const k = Math.sqrt(1 - Math.min(wMag * wMag / C2, 0.9999));
        const ux = w.x / wMag;
        const uy = w.y / wMag;
        const f = 1 - k;
        ctx.transform(1 - f * ux * ux, -f * ux * uy, -f * ux * uy, 1 - f * uy * uy, 0, 0);
      }
      ctx.rotate(q.h);
      const r = SHIP_RADIUS * baseScale;
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([3, 3]);
      ctx.beginPath();
      ctx.moveTo(r * 1.3, 0);
      ctx.lineTo(-r * 0.9, -r * 0.8);
      ctx.lineTo(-r * 0.55, 0);
      ctx.lineTo(-r * 0.9, r * 0.8);
      ctx.closePath();
      ctx.fillStyle = SHIP_FILL;
      ctx.globalAlpha = 0.8;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      ctx.fillStyle = color;
      ctx.font = `11px ${MONO}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "top";
      ctx.fillText(`#${rank + 1}  τ ${q.tau.toFixed(1)} s`, toX(loc.sx), toY(loc.sy) + 18);
    });
  }

  // Arrow toward the next gate (or the center of the next zone) when it is off screen.
  if (nextGate >= 0) {
    const next = checkpointAt(track, nextGate);
    const p = view.contract(next.x - ship.x, next.y - ship.y);
    if (!onScreen(p.x, p.y, -30 / scale)) {
      const ang = Math.atan2(p.y, p.x);
      const e = edgePoint(ang, 30);
      ctx.save();
      ctx.translate(e.x, e.y);
      ctx.rotate(ang);
      ctx.fillStyle = `rgba(255, 196, 120, ${pulse})`;
      ctx.beginPath();
      ctx.moveTo(14, 0);
      ctx.lineTo(-8, -9);
      ctx.lineTo(-8, 9);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }

  // The ship, at the center of its own frame.
  const { vx, vy } = velocityOf(ship);
  const beta = Math.hypot(vx, vy) / C;
  if (beta > 0.001) {
    const len = 18 + 70 * beta;
    ctx.strokeStyle = "rgba(255, 111, 174, 0.55)";
    ctx.lineWidth = 1.5;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + view.nx * len, cy + view.ny * len);
    ctx.stroke();
    ctx.setLineDash([]);
  }
  for (const sp of state.sparks) {
    const q = view.contract(sp.x - ship.x, sp.y - ship.y);
    ctx.fillStyle = `rgba(255, 190, 120, ${Math.min(1, sp.life).toFixed(3)})`;
    ctx.fillRect(toX(q.x) - 1.5, toY(q.y) - 1.5, 3, 3);
  }
  ctx.save();
  ctx.translate(cx, cy);
  ctx.rotate(ship.heading);
  ctx.globalAlpha = state.crashTimer > 0 ? 0.6 : 1;
  const s = SHIP_RADIUS * baseScale;
  if (state.thrusting) {
    ctx.fillStyle = "#ff9d3c";
    ctx.beginPath();
    ctx.moveTo(-s * 0.6, -s * 0.35);
    ctx.lineTo(-s * (1.1 + Math.random() * 0.6), 0);
    ctx.lineTo(-s * 0.6, s * 0.35);
    ctx.closePath();
    ctx.fill();
  }
  // A dark body inside a light outline stands out on bright gas as well as on dark space.
  ctx.strokeStyle = "#e8f1ff";
  ctx.fillStyle = SHIP_FILL;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(s * 1.3, 0);
  ctx.lineTo(-s * 0.9, -s * 0.8);
  ctx.lineTo(-s * 0.55, 0);
  ctx.lineTo(-s * 0.9, s * 0.8);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.restore();
  ctx.globalAlpha = 1;

  // Heads-up display.
  const g = gammaOf(ship);
  const gatesPerLap = checkpointCount(track);
  const lap = Math.min(track.laps, Math.max(1, Math.floor((state.passed - 1) / gatesPerLap) + 1));
  const gateInLap = state.passed === 0 ? 0 : ((state.passed - 1) % gatesPerLap) + 1;
  const progress = track.zones
    ? `reached ${gateInLap}/${gatesPerLap}   next: ${track.zones[state.passed % gatesPerLap].name}`
    : `lap ${lap}/${track.laps}   gate ${gateInLap}/${gatesPerLap}`;
  const lines = [
    // Enough digits to show the top speed: 4 for 0.9999, 7 for 0.9999999.
    `v = ${beta.toFixed(speedDigits(maxBeta()))} c   γ = ${g.toFixed(3)}`,
    state.phase === "finished" ? "finished" : progress,
    `c = ${speedOfLightText().text}`,
  ];
  const nearest = nearestBodyLine(ship, bodies);
  if (nearest) lines.push(nearest);
  if (gravityOn) lines.splice(1, 0, `clock rate dτ/dt = ${(1 / kinematics(ship).tdot).toFixed(4)}`);
  if (gameSpeed !== 1) lines.push(`game speed ${gameSpeed}× real time`);
  if (state.rulesChanged && state.phase !== "ready") lines.push("settings changed: run can't be saved");
  else if (!isStandard()) lines.push("custom settings");
  ctx.font = `13px ${MONO}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.fillStyle = "rgba(4, 6, 13, 0.65)";
  ctx.fillRect(8, 8, 300, 18 * lines.length + 22);
  ctx.fillStyle = HUD;
  lines.forEach((line, i) => {
    // A speed of light other than the real one, and a game speed other than 1×, are shown in orange.
    const unusual = (line.startsWith("c = ") && C !== REAL_C) || line.startsWith("game speed");
    ctx.fillStyle = unusual ? "#ffb86b" : HUD;
    ctx.fillText(line, 16, 15 + 18 * i);
  });
  const barW = 284 - 16;
  const barY = 15 + 18 * lines.length + 2;
  ctx.fillStyle = "rgba(255, 255, 255, 0.12)";
  ctx.fillRect(16, barY, barW, 5);
  ctx.fillStyle = "#ff6fae";
  ctx.fillRect(16, barY, barW * beta, 5);

  // Race clocks and best times, in the lower right.
  {
    const done = state.phase === "finished" && state.result;
    const raceT = done ? state.result!.t : ship.t;
    const raceTau = done ? state.result!.tau : ship.tau;
    const big = width < 560 ? 18 : width < 900 ? 22 : 28;
    const small = 12;
    // The best times are listed in two columns, each as wide as its longest time. The panel widens
    // to fit times of an hour or more.
    ctx.font = `${small}px ${MONO}`;
    const colW = (times: number[]) => Math.max(ctx.measureText("your clock").width, ...times.map(t => ctx.measureText(formatTime(t)).width));
    const tauColW = colW(bests.map(run => run.tau));
    const tColW = colW(bests.map(run => run.t));
    ctx.font = `bold ${big}px ${MONO}`;
    const raceW = ctx.measureText(formatTime(raceT)).width + 90;
    const listTitle = isStandard() ? "Best times" : "Best (custom)";
    ctx.font = `bold ${small}px system-ui, sans-serif`;
    const listW = ctx.measureText(listTitle).width + tColW + tauColW + 56;
    const panelW = Math.min(width - 24, Math.max(big * 11.5, raceW, listW));
    const listLines = Math.max(1, bests.length) + 1;
    const mid = Math.round(big * 0.6);
    const panelH = small * 1.5 * listLines + 10 + big * 1.6 + mid * 1.5 + 16;
    const px0 = width - panelW - 12;
    const py0 = height - panelH - 12;
    ctx.fillStyle = "rgba(4, 6, 13, 0.7)";
    ctx.fillRect(px0, py0, panelW, panelH);
    ctx.textBaseline = "top";
    let y = py0 + 8;
    ctx.font = `bold ${small}px system-ui, sans-serif`;
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(223, 232, 255, 0.7)";
    ctx.fillText(listTitle, px0 + 10, y);
    ctx.textAlign = "right";
    const tauRight = px0 + panelW - 10;
    const tRight = tauRight - tauColW - 16;
    ctx.fillText("your clock", tauRight, y);
    ctx.fillText("rest frame", tRight, y);
    y += small * 1.5;
    ctx.font = `${small}px ${MONO}`;
    if (bests.length === 0) {
      ctx.textAlign = "left";
      ctx.fillText("none yet", px0 + 10, y);
      y += small * 1.5;
    }
    bests.forEach((run, i) => {
      ctx.fillStyle = done && state.newRank === i + 1 ? "#ffd27a" : "rgba(223, 232, 255, 0.85)";
      ctx.textAlign = "left";
      ctx.fillText(`${i + 1}.`, px0 + 10, y);
      ctx.textAlign = "right";
      ctx.fillText(formatTime(run.t), tRight, y);
      ctx.fillText(formatTime(run.tau), tauRight, y);
      y += small * 1.5;
    });
    y += 6;
    ctx.strokeStyle = "rgba(223, 232, 255, 0.25)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px0 + 10, y);
    ctx.lineTo(px0 + panelW - 10, y);
    ctx.stroke();
    y += 8;
    // The race time is large and colored by how much faster it runs than your clock, dt/dτ.
    const rate = done ? 1 : kinematics(ship).tdot;
    const rateColor = timeRateColor(rate);
    ctx.textBaseline = "middle";
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(223, 232, 255, 0.7)";
    ctx.font = `${small}px system-ui, sans-serif`;
    ctx.fillText("race time", px0 + 10, y + big * 0.45);
    ctx.fillStyle = rateColor;
    ctx.font = `bold ${small}px ${MONO}`;
    ctx.fillText(`×${rate < 10 ? rate.toFixed(2) : rate.toFixed(1)}`, px0 + 10, y + big * 0.45 + small * 1.3);
    ctx.font = `bold ${big}px ${MONO}`;
    ctx.textAlign = "right";
    ctx.fillText(formatTime(raceT), px0 + panelW - 10, y + big * 0.7);
    y += big * 1.6;
    ctx.textAlign = "left";
    ctx.fillStyle = "rgba(223, 232, 255, 0.7)";
    ctx.font = `${small}px system-ui, sans-serif`;
    ctx.fillText("your clock τ", px0 + 10, y + mid * 0.6);
    ctx.font = `${mid}px ${MONO}`;
    ctx.textAlign = "right";
    ctx.fillText(formatTime(raceTau), px0 + panelW - 10, y + mid * 0.6);
    ctx.textBaseline = "top";
  }

  // Rest-frame map of the course.
  const mapW = Math.min(170, width * 0.28);
  const mapScale = mapW / (track.maxX - track.minX);
  const mapH = (track.maxY - track.minY) * mapScale;
  const mx0 = width - mapW - 14;
  const my0 = 46;
  const mapX = (x: number) => mx0 + (x - track.minX) * mapScale;
  const mapY = (y: number) => my0 + (y - track.minY) * mapScale;
  ctx.fillStyle = "rgba(4, 6, 13, 0.65)";
  ctx.fillRect(mx0 - 6, my0 - 6, mapW + 12, mapH + 12);
  ctx.strokeStyle = "rgba(223, 232, 255, 0.4)";
  ctx.lineWidth = Math.max(2, track.width * mapScale);
  ctx.lineJoin = "round";
  ctx.beginPath();
  for (let i = 0; i < (track.open ? n : n + 1); i++) {
    const k = i % n;
    if (i === 0) ctx.moveTo(mapX(track.cx[k]), mapY(track.cy[k]));
    else ctx.lineTo(mapX(track.cx[k]), mapY(track.cy[k]));
  }
  ctx.stroke();
  if (nextGate >= 0) {
    const next = checkpointAt(track, nextGate);
    ctx.fillStyle = "#ffc478";
    ctx.beginPath();
    ctx.arc(mapX(next.x), mapY(next.y), 3, 0, Math.PI * 2);
    ctx.fill();
  }
  for (const b of bodies) {
    // The map shows the rest frame at the ship's rest-frame time.
    const at = bodyAt(b, ship.t);
    const bx = mapX(at.x);
    const by = mapY(at.y);
    if (b.motion) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(mx0 - 6, my0 - 6, mapW + 12, mapH + 12);
      ctx.clip();
      const far = 2 * (track.maxX - track.minX + track.maxY - track.minY);
      const V = Math.hypot(b.motion.vx, b.motion.vy) || 1;
      ctx.beginPath();
      ctx.moveTo(mapX(at.x - (far * b.motion.vx) / V), mapY(at.y - (far * b.motion.vy) / V));
      ctx.lineTo(mapX(at.x + (far * b.motion.vx) / V), mapY(at.y + (far * b.motion.vy) / V));
      ctx.strokeStyle = MOVING_PATH_COLOR;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 3]);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }
    if (bx < mx0 - 6 || bx > mx0 + mapW + 6 || by < my0 - 6 || by > my0 + mapH + 6) continue;
    const r = Math.max(1.8, b.r * mapScale);
    ctx.beginPath();
    ctx.arc(bx, by, b.kind === "blackhole" ? Math.max(3, 3 * b.r * mapScale) : r, 0, Math.PI * 2);
    if (b.kind === "blackhole") {
      ctx.fillStyle = "#000";
      ctx.fill();
      ctx.strokeStyle = "#ffcf8a";
      ctx.lineWidth = 1.2;
      ctx.stroke();
    } else {
      const tint = b.src.tint ?? [1, 1, 1];
      ctx.fillStyle = `rgb(${tint.map(c => Math.round(220 * c)).join(", ")})`;
      ctx.fill();
    }
  }
  // Ghosts on the map, at the ship's current rest-frame time (the map shows the rest frame).
  if (opts.ghost && state.phase !== "ready") {
    ctx.font = `9px ${MONO}`;
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    bests.forEach((run, rank) => {
      const q = sampleRunAt(run.samples, ship.t);
      ctx.fillStyle = GHOST_MARKER_COLOR;
      ctx.beginPath();
      ctx.arc(mapX(q.x), mapY(q.y), 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText(String(rank + 1), mapX(q.x) + 4, mapY(q.y));
    });
  }
  ctx.fillStyle = "#ff6fae";
  ctx.beginPath();
  ctx.arc(mapX(ship.x), mapY(ship.y), 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Markers pointing toward off-screen ghosts. Markers that would overlap are spread along the edge.
  const placed: { x: number; y: number }[] = [];
  for (const { ang, rank } of ghostMarkers) {
    let e = edgePoint(ang, 22);
    for (let tries = 0; tries < 10 && placed.some(m => Math.hypot(m.x - e.x, m.y - e.y) < 22); tries++) {
      e = { x: e.x - Math.sin(ang) * 22, y: e.y + Math.cos(ang) * 22 };
    }
    placed.push(e);
    ctx.save();
    ctx.translate(e.x, e.y);
    ctx.fillStyle = GHOST_MARKER_COLOR;
    ctx.strokeStyle = GHOST_MARKER_COLOR;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(0, 0, 9, 0, Math.PI * 2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(Math.cos(ang) * 17, Math.sin(ang) * 17);
    ctx.lineTo(Math.cos(ang + 0.5) * 10.5, Math.sin(ang + 0.5) * 10.5);
    ctx.lineTo(Math.cos(ang - 0.5) * 10.5, Math.sin(ang - 0.5) * 10.5);
    ctx.closePath();
    ctx.fill();
    ctx.font = `bold 11px ${MONO}`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(String(rank + 1), 0, 0.5);
    ctx.restore();
  }

  // Countdown and results.
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  if (state.crashTimer > 0 && !overlay) {
    ctx.fillStyle = "#ffb86b";
    ctx.font = "bold 22px system-ui, sans-serif";
    ctx.fillText(state.crashedInto, cx, cy - 80);
  } else if (state.phase === "ready" && !overlay) {
    ctx.fillStyle = HUD;
    ctx.font = "bold 22px system-ui, sans-serif";
    ctx.fillText(TOUCH_ONLY ? "Press Thrust to start" : "Press ↑ to start", cx, cy - 80);
  } else if (state.phase === "racing" && ship.t < 1) {
    ctx.fillStyle = `rgba(223, 232, 255, ${1 - ship.t})`;
    ctx.font = "bold 64px system-ui, sans-serif";
    ctx.fillText("GO", cx, cy - 80);
  } else if (state.phase === "finished" && state.result && !overlay) {
    const by = cy + 20;
    const bw = Math.min(width - 24, 420);
    ctx.fillStyle = "rgba(4, 6, 13, 0.75)";
    ctx.fillRect(cx - bw / 2, by, bw, 64);
    ctx.fillStyle = HUD;
    ctx.font = "bold 17px system-ui, sans-serif";
    const list = state.standardAtStart ? "best times" : "best times for these custom settings";
    const heading = state.rulesChanged ? "Finished (settings changed during the race)"
      : state.awaitingSave ? "Finished with custom settings"
      : state.newRank === 1 ? `Finished — new #1 on your ${list}!`
      : state.newRank > 1 ? `Finished — #${state.newRank} on your ${list}`
      : "Finished";
    ctx.fillText(heading, cx, by + 20, bw - 16);
    ctx.font = `13px ${MONO}`;
    ctx.fillText(`rest frame ${formatTime(state.result.t)}   your clock ${formatTime(state.result.tau)}`, cx, by + 46, bw - 16);
  }

  if (overlay) {
    ctx.fillStyle = "rgba(4, 6, 13, 0.55)";
    ctx.fillRect(0, 0, width, height);
    ctx.fillStyle = HUD;
    const parts = overlay.split("\n");
    parts.forEach((line, i) => {
      ctx.font = i === 0 ? "bold 22px system-ui, sans-serif" : "15px system-ui, sans-serif";
      ctx.fillText(line, cx, cy + (i - (parts.length - 1) / 2) * 30);
    });
  }
}

// ─── Setup ─────────────────────────────────────────────────────────────────────────────────────────

function init(): void {
  copyRenamedRuns();
  copyLegacyRuns();
  const root = document.getElementById("rf-game");
  const canvas = document.getElementById("rf-canvas") as HTMLCanvasElement | null;
  if (!root || !canvas) return;
  const ctx = canvas.getContext("2d")!;
  const box = (id: string) => document.getElementById(id) as HTMLInputElement;
  const lorentzBox = box("rf-lorentz");
  const dopplerSelect = document.getElementById("rf-doppler") as HTMLSelectElement;
  const orbitsBox = box("rf-orbits");
  const mapSelect = document.getElementById("rf-map") as HTMLSelectElement;
  for (const m of MAPS) mapSelect.add(new Option(m.name, m.id));
  const gravityBox = box("rf-gravity");
  const warning = document.getElementById("rf-custom-warning") as HTMLElement;
  const standardBtn = document.getElementById("rf-standard") as HTMLButtonElement;
  const endBox = document.getElementById("rf-end") as HTMLElement;
  const endSave = document.getElementById("rf-end-save") as HTMLButtonElement;
  const endRestart = document.getElementById("rf-end-restart") as HTMLButtonElement;
  const zoomSlider = box("rf-zoom");
  const zoomOut = document.getElementById("rf-zoom-out") as HTMLOutputElement;
  const zoomValue = () => Math.pow(10, Number(zoomSlider.value));
  const showZoom = () => {
    const z = zoomValue();
    zoomOut.textContent = z >= 0.995 ? `${z.toFixed(z < 10 ? 1 : 0)}×`
      : z >= 0.1 ? `${z.toFixed(2)}×`
      : `1/${Math.round(1 / z).toLocaleString()}×`;
  };
  const setZoom = (log10: number) => {
    zoomSlider.value = String(Math.min(Number(zoomSlider.max), Math.max(Number(zoomSlider.min), log10)));
    showZoom();
  };
  zoomSlider.addEventListener("input", showZoom);
  zoomSlider.addEventListener("change", () => canvas.focus());
  showZoom();
  dopplerSelect.addEventListener("change", () => {
    colorMode = dopplerSelect.value as ColorMode;
    canvas.focus();
  });
  colorMode = dopplerSelect.value as ColorMode;
  const gridBox = box("rf-grid");
  const clocksBox = box("rf-clocks");
  const ghostBox = box("rf-ghost");
  const thrustSlider = box("rf-thrust");
  const thrustOut = document.getElementById("rf-thrust-out") as HTMLOutputElement;
  const thrustAccel = () => thrustSetting * C;
  const showThrust = () => { thrustOut.textContent = `${Number(thrustSlider.value).toFixed(2)} c/s`; };
  const cSlider = box("rf-c");
  const speedSlider = box("rf-speed");
  const speedOut = document.getElementById("rf-speed-out") as HTMLOutputElement;
  const cOut = document.getElementById("rf-c-out") as HTMLOutputElement;
  const restartBtn = document.getElementById("rf-restart") as HTMLButtonElement;
  const clearBtn = document.getElementById("rf-clear-best") as HTMLButtonElement;
  const exportBtn = document.getElementById("rf-export") as HTMLButtonElement;
  const importBtn = document.getElementById("rf-import") as HTMLButtonElement;
  const importFile = document.getElementById("rf-import-file") as HTMLInputElement;
  const transferStatus = document.getElementById("rf-transfer-status") as HTMLElement;

  let track = buildTrack(currentMap);
  const stars = makeStars();
  let bests = loadBests(storageKey());
  let state = newState(track);
  const progress = setupProgressPanel({
    onClear: () => {
      progress.setSaveFailed(!saveHistory(historyKeyFor(storageKey()), []));
      history = [];
      progress.setRuns(history);
      // A run under way isn't added back.
      if (state.startKey === storageKey()) state.record = null;
    },
  });
  /** The history shown: the one for the current map and settings. */
  let history: RunRecord[] = [];
  let courseShown = "";
  const showHistory = () => {
    history = openHistory(storageKey());
    if (courseShown !== currentMap.id) progress.setCourse(progressCourse(currentMap));
    courseShown = currentMap.id;
    progress.setRuns(history);
  };
  /** Saves the gate times of the run in progress, and shows them if they belong to the history shown. */
  const saveRecord = (over: boolean) => {
    const record = state.record;
    if (!record || !isWorthSaving(record) || !(state.recordChanged || over)) return;
    state.recordChanged = false;
    const key = historyKeyFor(state.startKey);
    const saved = saveRunInProgress(key, record);
    progress.setSaveFailed(!saved);
    if (over) {
      if (saved) finishRun(key, record);
      state.record = null;
    }
    if (state.startKey !== storageKey()) return;
    history = [...history.filter(r => r.id !== record.id), record];
    progress.setRuns(history);
  };
  let view = new View(state.ship);
  const controls: Controls = { left: false, right: false, thrust: false, brake: false };

  /** Shows the warning about custom settings when they differ from the map's standard ones. */
  const updateWarning = () => {
    warning.hidden = isStandard();
  };
  /** After a physics setting changes: a race in progress can no longer be saved, and the best times
   *  shown are the ones for the new settings. */
  const settingsChanged = () => {
    if (state.phase === "racing") state.rulesChanged = true;
    bests = loadBests(storageKey());
    showHistory();
    updateWarning();
  };

  /** Sets the speed of light. The ship keeps its ordinary speed (capped below the new c), so lowering
   *  c makes the same motion more relativistic. On a map measured in real distances, the course and
   *  the ship's position scale with c. */
  const setC = (c: number) => {
    const ship = state.ship;
    const { vx, vy } = velocityOf(ship);
    C = c;
    C2 = C * C;
    cSlider.value = String(C);
    const { text, real } = speedOfLightText();
    cOut.textContent = text;
    cOut.classList.toggle("rf-unreal", !real);
    const speed = Math.hypot(vx, vy);
    const capped = Math.min(speed, maxBeta() * C);
    const g = 1 / Math.sqrt(1 - (capped * capped) / C2);
    ship.ux = speed > 0 ? (vx / speed) * capped * g : 0;
    ship.uy = speed > 0 ? (vy / speed) * capped * g : 0;
  };
  const setGameSpeed = (speed: number) => {
    gameSpeed = speed;
    speedSlider.value = String(Math.max(0, GAME_SPEEDS.indexOf(speed)));
    speedSlider.max = String(GAME_SPEEDS.length - 1);
    speedOut.textContent = `${speed}×`;
    speedOut.classList.toggle("rf-unreal", speed !== 1);
  };
  const setThrust = (thrust: number) => {
    thrustSetting = thrust;
    thrustSlider.value = String(thrust);
    showThrust();
  };
  const setGravity = (on: boolean) => {
    gravityOn = on;
    gravityBox.checked = on;
  };
  const applyStandard = () => {
    const std = currentMap.standard;
    setC(std.c);
    setThrust(std.thrust);
    setGravity(std.gravity);
    setGameSpeed(1);
    settingsChanged();
  };

  cSlider.addEventListener("input", () => {
    setC(Number(cSlider.value));
    settingsChanged();
  });
  cSlider.addEventListener("change", () => canvas.focus());
  thrustSlider.addEventListener("input", () => {
    setThrust(Number(thrustSlider.value));
    settingsChanged();
  });
  thrustSlider.addEventListener("change", () => canvas.focus());
  speedSlider.addEventListener("input", () => {
    setGameSpeed(GAME_SPEEDS[Number(speedSlider.value)] ?? 1);
    settingsChanged();
  });
  speedSlider.addEventListener("change", () => canvas.focus());
  gravityBox.addEventListener("change", () => {
    setGravity(gravityBox.checked);
    settingsChanged();
    canvas.focus();
  });
  standardBtn.addEventListener("click", () => {
    applyStandard();
    canvas.focus();
  });
  for (const input of [cSlider, thrustSlider, speedSlider, gravityBox, lorentzBox, ghostBox, clocksBox, gridBox, orbitsBox,
                       zoomSlider, dopplerSelect, standardBtn]) {
    input.addEventListener(input === standardBtn ? "click" : "change", () => saveSettings());
  }
  /** Whether keystrokes reach the game. Read from the browser each frame, since the canvas can be
   *  focused before the focus listener is attached (when saved settings restart the race). */
  const hasFocus = () => document.activeElement === canvas && document.hasFocus();
  let paused = false;
  let started = false;

  let width = 0;
  let height = 0;
  let dpr = 1;
  const resize = () => {
    dpr = window.devicePixelRatio || 1;
    const isFull = document.fullscreenElement === root;
    width = canvas.parentElement!.clientWidth;
    height = isFull ? window.innerHeight - (root.querySelector(".rf-touch") as HTMLElement).offsetHeight
                    : Math.min(Math.round(width * 0.62), Math.round(window.innerHeight * 0.75));
    canvas.style.height = `${height}px`;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
  };
  new ResizeObserver(resize).observe(canvas.parentElement!);
  window.addEventListener("resize", resize);
  resize();

  /** Starts a new race; `focus` moves keyboard focus to the game (but not when the page loads). */
  const restart = (focus = true) => {
    saveRecord(true);
    track = buildTrack(currentMap);
    state = newState(track);
    view = new View(state.ship);
    paused = false;
    started = focus;
    if (focus) canvas.focus();
  };
  const saveSettings = () => saveJSON(SETTINGS_KEY, {
    map: currentMap.id, c: C, thrust: thrustSetting, gravity: gravityOn,
    lorentz: lorentzBox.checked, doppler: colorMode, ghosts: ghostBox.checked, clocks: clocksBox.checked,
    grid: gridBox.checked, orbits: orbitsBox.checked, zoom: Number(zoomSlider.value), gameSpeed,
  } satisfies SavedSettings);
  mapSelect.addEventListener("change", () => {
    currentMap = MAPS.find(m => m.id === mapSelect.value) ?? MAPS[0];
    lorentzBox.checked = currentMap.lorentz ?? true;
    applyStandard();
    setZoom(currentMap.zoom);
    restart();
    saveSettings();
  });

  // Restore the settings from the last visit, if any; otherwise start with the first map's standard
  // settings.
  const saved = loadJSON<Partial<SavedSettings>>(SETTINGS_KEY);
  const savedMap = typeof saved?.map === "string" ? RENAMED_MAPS[saved.map] ?? saved.map : undefined;
  currentMap = MAPS.find(m => m.id === savedMap) ?? MAPS[0];
  mapSelect.value = currentMap.id;
  applyStandard();
  setZoom(currentMap.zoom);
  if (saved) {
    const inRange = (input: HTMLInputElement, v: unknown) =>
      typeof v === "number" && v >= Number(input.min) && v <= Number(input.max);
    if (inRange(cSlider, saved.c)) setC(saved.c!);
    if (inRange(thrustSlider, saved.thrust)) setThrust(saved.thrust!);
    if (typeof saved.gravity === "boolean") setGravity(saved.gravity);
    lorentzBox.checked = typeof saved.lorentz === "boolean" ? saved.lorentz : currentMap.lorentz ?? true;
    if (typeof saved.ghosts === "boolean") ghostBox.checked = saved.ghosts;
    if (typeof saved.clocks === "boolean") clocksBox.checked = saved.clocks;
    if (typeof saved.grid === "boolean") gridBox.checked = saved.grid;
    if (typeof saved.orbits === "boolean") orbitsBox.checked = saved.orbits;
    if (saved.doppler === "vivid" || saved.doppler === "blackbody" || saved.doppler === "off") {
      colorMode = saved.doppler === "vivid" ? "blackbody" : saved.doppler;
      dopplerSelect.value = colorMode;
    }
    if (inRange(zoomSlider, saved.zoom)) setZoom(saved.zoom!);
    if (typeof saved.gameSpeed === "number" && GAME_SPEEDS.includes(saved.gameSpeed)) setGameSpeed(saved.gameSpeed);
    settingsChanged();
    restart(false);
  }

  // At the end of a run with custom settings, the run can be saved to the list for those settings.
  endSave.addEventListener("click", () => {
    if (!state.awaitingSave || !state.result) return;
    const runs = loadBests(state.startKey);
    state.newRank = insertRun(runs, state.result);
    if (state.newRank > 0) saveBests(runs, state.startKey);
    state.awaitingSave = false;
    bests = loadBests(storageKey());
    canvas.focus();
  });
  endRestart.addEventListener("click", () => restart());

  const keyMap: Record<string, keyof Controls> = {
    ArrowLeft: "left", KeyA: "left",
    ArrowRight: "right", KeyD: "right",
    ArrowUp: "thrust", KeyW: "thrust",
    ArrowDown: "brake", KeyS: "brake",
  };
  canvas.addEventListener("keydown", e => {
    const control = keyMap[e.code];
    if (control) {
      controls[control] = true;
      e.preventDefault();
    } else if (e.code === "KeyP" || e.code === "Escape") {
      paused = !paused;
      e.preventDefault();
    } else if (e.code === "KeyR" || (e.code === "Enter" && state.phase === "finished")) {
      restart();
      e.preventDefault();
    } else if (e.code === "KeyF") {
      // The same as the full-screen button on the game (see common/panels.ts).
      if (document.fullscreenElement) void document.exitFullscreen();
      else void root.requestFullscreen?.();
      e.preventDefault();
    } else if (e.code === "KeyL") {
      lorentzBox.checked = !lorentzBox.checked;
      saveSettings();
    } else if (e.code === "KeyC") {
      const modes: ColorMode[] = ["blackbody", "off"];
      colorMode = modes[(modes.indexOf(colorMode) + 1) % modes.length];
      dopplerSelect.value = colorMode;
      saveSettings();
    } else if (e.code === "Equal" || e.code === "NumpadAdd") {
      setZoom(Number(zoomSlider.value) + 0.1);
      saveSettings();
      e.preventDefault();
    } else if (e.code === "Minus" || e.code === "NumpadSubtract") {
      setZoom(Number(zoomSlider.value) - 0.1);
      saveSettings();
      e.preventDefault();
    } else if (e.code === "Space") {
      e.preventDefault();
    }
  });
  canvas.addEventListener("wheel", e => {
    e.preventDefault();
    setZoom(Number(zoomSlider.value) - e.deltaY * 0.002);
    saveSettings();
  }, { passive: false });
  canvas.addEventListener("keyup", e => {
    const control = keyMap[e.code];
    if (control) controls[control] = false;
  });
  canvas.addEventListener("focus", () => {
    started = true;
  });
  canvas.addEventListener("pointerdown", () => {
    started = true;
    canvas.focus();
  });
  canvas.addEventListener("blur", () => {
    for (const k of Object.keys(controls) as (keyof Controls)[]) controls[k] = false;
  });

  // On-screen buttons for touch screens.
  root.querySelectorAll<HTMLButtonElement>("[data-control]").forEach(btn => {
    const control = btn.dataset.control as keyof Controls;
    const set = (on: boolean) => (e: PointerEvent) => {
      e.preventDefault();
      controls[control] = on;
      btn.classList.toggle("rf-pressed", on);
      if (on) {
        started = true;
        paused = false;
        btn.setPointerCapture(e.pointerId);
      }
    };
    btn.addEventListener("pointerdown", set(true));
    btn.addEventListener("pointerup", set(false));
    btn.addEventListener("pointercancel", set(false));
    btn.addEventListener("contextmenu", e => e.preventDefault());
  });

  restartBtn.addEventListener("click", () => restart());
  clearBtn.addEventListener("click", () => {
    bests = [];
    clearBests(storageKey());
    canvas.focus();
  });
  // Sharing best times and ghosts: a JSON file with every saved list, shared through the device's
  // share sheet where available and downloaded otherwise; and loading such a file.
  const runsText = (n: number) => `${n} ${n === 1 ? "run" : "runs"}`;
  exportBtn.addEventListener("click", async () => {
    const lists = allSavedLists();
    const count = Object.values(lists).reduce((n, runs) => n + runs.length, 0);
    if (count === 0) {
      transferStatus.textContent = "No best times to share yet.";
      return;
    }
    const json = JSON.stringify({ format: TRANSFER_FORMAT, version: 2, exported: new Date().toISOString(), lists });
    const name = "relativistic-flight-best-times.json";
    const file = new File([json], name, { type: "application/json" });
    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: "Racing Near the Speed of Light: best times" });
        transferStatus.textContent = `Shared ${runsText(count)}.`;
        return;
      } catch (e) {
        if ((e as Error).name === "AbortError") return;
      }
    }
    const url = URL.createObjectURL(file);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    transferStatus.textContent = `Downloaded ${runsText(count)} as ${name}.`;
  });
  importBtn.addEventListener("click", () => importFile.click());
  importFile.addEventListener("change", async () => {
    const file = importFile.files?.[0];
    importFile.value = "";
    if (!file) return;
    try {
      const added = importLists(await file.text());
      bests = loadBests(storageKey());
      transferStatus.textContent = added === 0
        ? "Nothing added: these runs are already here or slower than your five best."
        : `Added ${runsText(added)}.`;
    } catch (e) {
      transferStatus.textContent = e instanceof SyntaxError ? "This file isn't a best-times file." : (e as Error).message;
    }
  });

  document.addEventListener("fullscreenchange", () => {
    resize();
    if (document.fullscreenElement === root) canvas.focus();
  });

  setupHelp("rf");

  // The game and the settings can be pinned, and the game shown full screen (see common/panels.ts).
  const panels = setupPanels("rf", () =>
    saveJSON(PIN_KEY, panels.list.map((panel, i) => (panels.isPinned(panel) ? i : -1)).filter(i => i >= 0)));
  const savedPins = loadJSON<number[]>(PIN_KEY);
  if (Array.isArray(savedPins)) {
    for (const i of savedPins) if (panels.list[i]) panels.setPinned(panels.list[i], true);
  }
  [lorentzBox, orbitsBox, gridBox, clocksBox, ghostBox].forEach(b => b.addEventListener("change", () => canvas.focus()));

  let last = performance.now();
  const frame = (now: number) => {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const running = started && !paused && (hasFocus() || TOUCH_ONLY) && !document.hidden;
    currentBodies = placeBodies(track);
    currentMasses = currentBodies.filter(b => !b.motion);
    if (running) {
      // Small steps of ship time keep gate crossings and orbits accurate at every game speed.
      const shipDt = dt * gameSpeed;
      const n = Math.ceil(shipDt / 0.004);
      for (let i = 0; i < n; i++) {
        if (step(state, track, currentBodies, controls, shipDt / n, thrustAccel())) {
          state.result = { t: state.ship.t, tau: state.ship.tau, samples: state.recording };
          saveRecord(true);
          if (state.rulesChanged) {
            // A run whose settings changed during the race isn't saved.
          } else if (state.standardAtStart) {
            state.newRank = insertRun(bests, state.result);
            if (state.newRank > 0) saveBests(bests, state.startKey);
          } else {
            state.awaitingSave = true;
          }
        }
      }
    }
    if (state.recordChanged) saveRecord(false);
    // The disks spin while the ship waits at the start line, but not while the game is paused.
    if ((running || !started) && state.phase === "ready" && !document.hidden) diskIdleTime += dt * gameSpeed;
    view.update(lorentzBox.checked);
    placeMovingBodies(currentBodies, view);
    endBox.hidden = state.phase !== "finished";
    endSave.hidden = !state.awaitingSave;

    let overlay: string | null = null;
    if (!started) overlay = TOUCH_ONLY ? "Tap a control to start" : "Click here to start\n↑ thrust · ↓ brake · ← → turn · + − zoom";
    else if (!running) overlay = TOUCH_ONLY || hasFocus() ? "Paused\nPress P to resume" : "Paused\nClick the game to resume";
    render(ctx, state, track, currentBodies, stars, bests, view,
           { grid: gridBox.checked, clocks: clocksBox.checked, ghost: ghostBox.checked, orbits: orbitsBox.checked, zoom: zoomValue() },
           width, height, dpr, overlay);
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

init();
