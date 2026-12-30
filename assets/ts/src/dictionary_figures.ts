// ╭───────────────────────────────────────────────────────────────╮
// │        Illustrations in the Dictionary of Fine Distinctions    │
// ╰───────────────────────────────────────────────────────────────╯
// A definition level or an example can have a `figure` in its front matter:
//
//   figure:
//     widget: neighborhood          # a key of WIDGETS below
//     params: { set: open }         # passed to the widget
//     caption: |-                   # Markdown, below the figure
//       ...
//     alt: ...                      # a description of the picture, for screen readers
//
// _includes/dictionary-figure.html turns it into a <figure> with a canvas, and this script draws
// each one with its widget (in ./figures/), using the plotting code of the tools (common/scene3d.ts).
// A figure is redrawn when its size changes, which includes when a hidden definition level is shown.
//
// Every widget takes `choices`: versions of the figure, chosen with buttons above the canvas, such as an object that
// fits the definition and one that doesn't. Each choice has a `label` (HTML) for its button and its own params, which
// replace the figure's params of the same names; `choice_label` (HTML, with math between $ signs) goes before the buttons, and `choice` (a number,
// from 0) is the one shown first (default 0):
//
//   params:
//     x: [-3, 3]                                   # shared by the versions
//     choice_label: "$f$ is"
//     choices:
//       - { label: "Nondecreasing", curves: [{ f: "x + 1" }] }
//       - { label: "Not monotonic", curves: [{ f: "x^2 - 1" }] }
//
// With `choices_full_size: true`, the label and the buttons are as large as the figure's other text, and the label
// stays on the line of the first buttons.
//
// With `choices_framed: true`, the buttons go inside the figure's frame, on a line of their own below the label, so that
// they are clearly part of the figure and not of the text above it.
//
// A choice can have a `description` (HTML, with math between $ signs), shown below the buttons while it is chosen.
//
// Each version is set up the first time it is chosen, with its own controls and its own dragging, which are put away
// while another version is shown.

import { mathHTML } from "./common/mathjax";
import { Scene, redrawOnMathLabels } from "./common/scene3d";
import { angle } from "./figures/angle";
import { arensFort } from "./figures/arens_fort";
import { binomialCoefficientWidget } from "./figures/binomial_coefficient";
import { connected } from "./figures/connected";
import { disjointUnionFigure } from "./figures/disjoint_union";
import { correlationCloud } from "./figures/correlation_cloud";
import { dataSummary } from "./figures/data_summary";
import { geometricScaling } from "./figures/geometric_scaling";
import { meanPoints } from "./figures/mean_points";
import { decimalExpansion } from "./figures/decimal_expansion";
import { density } from "./figures/density";
import { dotProduct } from "./figures/dot_product";
import { determinant } from "./figures/determinant";
import { diagram } from "./figures/diagram";
import { distances } from "./figures/distances";
import { discreteDistribution } from "./figures/discrete_distribution";
import { complexPoint } from "./figures/complex_point";
import { eulerMethod } from "./figures/euler_method";
import { extremumSeeking } from "./figures/extremum_seeking";
import { filterResponse } from "./figures/filter_response";
import { frequencyPlots } from "./figures/frequency_plots";
import { rungeKutta } from "./figures/runge_kutta";
import { regulation } from "./figures/regulation";
import { functionGraph } from "./figures/function_graph";
import { functionLimit } from "./figures/function_limit";
import { kernelMap } from "./figures/kernel_map";
import { functionPlot } from "./figures/function_plot";
import { integralTransform } from "./figures/integral_transform";
import { integral } from "./figures/integral";
import { improperIntegral } from "./figures/improper_integral";
import { lebesgueIntegral } from "./figures/lebesgue_integral";
import { kSelection } from "./figures/k_selection";
import { listConvolution } from "./figures/list_convolution";
import { matchedFilter } from "./figures/matched_filter";
import { lyapunov } from "./figures/lyapunov";
import { lieDerivativeFigure } from "./figures/lie_derivative";
import { lieBracketLoop } from "./figures/lie_bracket_loop";
import { oneFormWalk } from "./figures/one_form_walk";
import { formCalculator } from "./figures/form_calculator";
import { neighborhood } from "./figures/neighborhood";
import { neighborhoodBasis } from "./figures/neighborhood_basis";
import { operationTable } from "./figures/operation_table";
import { permutationCountWidget } from "./figures/permutation_count";
import { factorialWidget } from "./figures/factorial";
import { planeFigure } from "./figures/plane_figure";
import { polynomialRoots } from "./figures/polynomial_roots";
import { primeSieve } from "./figures/prime_sieve";
import { probabilityTree } from "./figures/probability_tree";
import { quadcopter } from "./figures/quadcopter";
import { rotation } from "./figures/rotation";
import { selections } from "./figures/selections";
import { selfSimilar } from "./figures/self_similar";
import { separationAxioms } from "./figures/separation_axioms";
import { setMap } from "./figures/set_map";
import { storageFunction } from "./figures/storage_function";
import { taylor } from "./figures/taylor";
import { venn } from "./figures/venn";
import { truthTable } from "./figures/truth_table";
import { balance } from "./figures/balance";
import { weightedAverageFunction } from "./figures/weighted_average_function";
import { weightedAverage } from "./figures/weighted_average";
import { eigenDrag } from "./figures/eigen_drag";
import { hyperbolicEquilibrium } from "./figures/hyperbolic_equilibrium";
import { hyperplane } from "./figures/hyperplane";
import { legendreTransform } from "./figures/legendre";
import { matrixFunction } from "./figures/matrix_function";
import { refraction } from "./figures/refraction";
import { regression } from "./figures/regression";
import { relativeInterior } from "./figures/relative_interior";
import { limitInferior, limitSuperior } from "./figures/limit_inferior";
import { sequenceLimit } from "./figures/sequence_limit";
import { waveSum } from "./figures/wave_sum";
import { oscillationFrequency } from "./figures/oscillation_frequency";
import { zetaWidget } from "./figures/zeta";
import { interpolation } from "./figures/interpolation";
import { localExtremum } from "./figures/local_extremum";
import { trackingRendezvous } from "./figures/tracking_rendezvous";
import { fractionQuotient } from "./figures/fraction_quotient";
import { fractionValue } from "./figures/fraction_value";
import { fourierSpectrum } from "./figures/fourier_spectrum";
import { gammaFunction } from "./figures/gamma_function";
import { laurentFourier } from "./figures/laurent_fourier";
import { pfaffianConstraint } from "./figures/pfaffian_constraint";
import { transferProperness } from "./figures/transfer_properness";
import { symmetricFunction } from "./figures/symmetric_function";
import { hybridDomain } from "./figures/hybrid_domain";
import { contraction } from "./figures/contraction";
import { monotonicity } from "./figures/monotonicity";
import { quasiconvex } from "./figures/quasiconvex";
import { extremum } from "./figures/extremum";
import { optimum } from "./figures/optimum";
import { pointwiseConvergence } from "./figures/pointwise_convergence";
import { weakInvariance } from "./figures/weak_invariance";
import { poincareMap } from "./figures/poincare_map";
import { expectedValueBars, expectedValueDensity } from "./figures/expected_value";
import { gradientDescent } from "./figures/gradient_descent";
import { lineSegment } from "./figures/line_segment";
import { triangleInequality } from "./figures/triangle_inequality";
import { secantTangent } from "./figures/secant_tangent";
import { normalSample } from "./figures/normal_sample";
import { nyquistCriterion } from "./figures/nyquist_criterion";
import { reciprocals } from "./figures/reciprocals";
import { randomSample } from "./figures/random_sample";
import { rationalPairs } from "./figures/rational_pairs";
import { electricCurrent } from "./figures/electric_current";
import { circuitVoltage } from "./figures/circuit_voltage";
import { samplePaths } from "./figures/sample_paths";
import { linearProgram } from "./figures/linear_program";
import { convexCombination } from "./figures/convex_combination";
import { convexSet } from "./figures/convex_set";
import { sinusoidResponse } from "./figures/sinusoid_response";
import { logisticRegression } from "./figures/logistic_regression";
import { poissonArrivals } from "./figures/poisson_arrivals";
import { poissonProcess } from "./figures/poisson_process";
import { ChoiceSpec, FigureEnv, Widget, addChoices, choiceParams, firstChoice, texHTML, withMathLabels } from "./figures/widget";

const WIDGETS: Record<string, Widget> = {
  "angle": angle,
  "arens-fort": arensFort,
  "binomial-coefficient": binomialCoefficientWidget,
  "connected": connected,
  "disjoint-union": disjointUnionFigure,
  "correlation-cloud": correlationCloud,
  "data-summary": dataSummary,
  "mean-points": meanPoints,
  "geometric-scaling": geometricScaling,
  "decimal-expansion": decimalExpansion,
  "density": density,
  "determinant": determinant,
  "diagram": diagram,
  "discrete-distribution": discreteDistribution,
  "distances": distances,
  "dot-product": dotProduct,
  "euler-method": eulerMethod,
  "extremum-seeking": extremumSeeking,
  "filter-response": filterResponse,
  "frequency-plots": frequencyPlots,
  "runge-kutta": rungeKutta,
  "regulation": regulation,
  "complex-point": complexPoint,
  "function-graph": functionGraph,
  "function-limit": functionLimit,
  "kernel-map": kernelMap,
  "function-plot": functionPlot,
  "integral": integral,
  "improper-integral": improperIntegral,
  "lebesgue-integral": lebesgueIntegral,
  "k-selection": kSelection,
  "list-convolution": listConvolution,
  "matched-filter": matchedFilter,
  "lyapunov": lyapunov,
  "lie-derivative": lieDerivativeFigure,
  "lie-bracket-loop": lieBracketLoop,
  "one-form-walk": oneFormWalk,
  "form-calculator": formCalculator,
  "neighborhood": neighborhood,
  "neighborhood-basis": neighborhoodBasis,
  "operation-table": operationTable,
  "permutation-count": permutationCountWidget,
  factorial: factorialWidget,
  "plane": planeFigure,
  "polynomial-roots": polynomialRoots,
  "prime-sieve": primeSieve,
  "probability-tree": probabilityTree,
  "quadcopter": quadcopter,
  "rotation": rotation,
  "selections": selections,
  "self-similar": selfSimilar,
  "separation-axioms": separationAxioms,
  "set-map": setMap,
  "storage-function": storageFunction,
  "taylor": taylor,
  "truth-table": truthTable,
  "venn": venn,
  "eigen-drag": eigenDrag,
  "hyperbolic-equilibrium": hyperbolicEquilibrium,
  "hyperplane": hyperplane,
  "legendre-transform": legendreTransform,
  "matrix-function": matrixFunction,
  "refraction": refraction,
  "regression": regression,
  "relative-interior": relativeInterior,
  "limit-inferior": limitInferior,
  "limit-superior": limitSuperior,
  "sequence-limit": sequenceLimit,
  "wave-sum": waveSum,
  "oscillation-frequency": oscillationFrequency,
  "weighted-average": weightedAverage,
  "balance": balance,
  "weighted-average-function": weightedAverageFunction,
  "zeta": zetaWidget,
  "interpolation": interpolation,
  "local-extremum": localExtremum,
  "tracking-rendezvous": trackingRendezvous,
  "fraction-quotient": fractionQuotient,
  "fraction-value": fractionValue,
  "fourier-spectrum": fourierSpectrum,
  "gamma-function": gammaFunction,
  "laurent-fourier": laurentFourier,
  "pfaffian-constraint": pfaffianConstraint,
  "transfer-properness": transferProperness,
  "symmetric-function": symmetricFunction,
  "hybrid-domain": hybridDomain,
  "contraction": contraction,
  "quasiconvex": quasiconvex,
  "monotonicity": monotonicity,
  "extremum": extremum,
  "optimum": optimum,
  "pointwise-convergence": pointwiseConvergence,
  "weak-invariance": weakInvariance,
  "poincare-map": poincareMap,
  "expected-value-bars": expectedValueBars,
  "expected-value-density": expectedValueDensity,
  "gradient-descent": gradientDescent,
  "line-segment": lineSegment,
  "triangle-inequality": triangleInequality,
  "secant-tangent": secantTangent,
  "normal-sample": normalSample,
  "sample-paths": samplePaths,
  "linear-program": linearProgram,
  "convex-combination": convexCombination,
  "convex-set": convexSet,
  "sinusoid-response": sinusoidResponse,
  "integral-transform": integralTransform,
  "logistic-regression": logisticRegression,
  "poisson-arrivals": poissonArrivals,
  "poisson-process": poissonProcess,
  "nyquist-criterion": nyquistCriterion,
  "random-sample": randomSample,
  "reciprocals": reciprocals,
  "rational-pairs": rationalPairs,
  "electric-current": electricCurrent,
  "circuit-voltage": circuitVoltage,
};

/** Fills the math labels of a figure's controls (mathLabel in ./figures/widget.ts) once MathJax can typeset them. */
function typesetMathLabels(figure: HTMLElement, redraw: () => void): void {
  figure.querySelectorAll<HTMLElement>(".dict-figure__math-label[data-tex]:not([data-done])").forEach(el => {
    el.innerHTML = mathHTML(el.dataset.tex ?? "", redraw);
    // Until MathJax is ready, mathHTML gives a hidden placeholder, and asks for a redraw once it is.
    if (!/visibility:hidden/.test(el.innerHTML)) el.dataset.done = "1";
  });
}

/**
 * A figure with `choices` (see the header): buttons above the canvas, and the version chosen, drawn by `widget` with
 * that version's params. A version is set up when it is first chosen. Its pointer handlers on the canvas act only while
 * it is shown, and what it adds to the figure (controls in the panel, boxes over the canvas) is taken out of the page
 * while another version is shown (so that a panel without controls goes away). The boxes that all versions share
 * (calculations, key, readout) are hidden at each change, until the version shown fills them again.
 */
function chooseVersion(env: FigureEnv, widget: Widget): () => void {
  const choices = env.params.choices as ChoiceSpec[];
  let chosen = firstChoice(env.params, choices.length);
  const { canvas, figure } = env;
  type Owned = { el: Element; parent: Element; before: Node | null };
  const versions = new Map<number, { draw: () => void; own: Owned[]; touchAction: string }>();
  const shared = new Set<Element>([env.readout, env.calc, env.key]);
  const holders = () => [figure, figure.querySelector<HTMLElement>(".dict-figure__choices"), figure.querySelector<HTMLElement>(".dict-figure__body"), canvas.parentElement, env.controls].filter((h): h is HTMLElement => h !== null);
  const children = () => holders().flatMap(h => [...h.children]);

  const build = (i: number) => {
    const before = new Set(children());
    canvas.style.touchAction = "";
    // While the version is set up, the handlers that it adds to the canvas are wrapped so that they act only while it is shown.
    const add = canvas.addEventListener;
    canvas.addEventListener = ((type: string, listener: EventListenerOrEventListenerObject | null, options?: boolean | AddEventListenerOptions) => {
      if (!listener) return;
      const gated = (e: Event) => {
        if (chosen !== i) return;
        if (typeof listener === "function") listener.call(canvas, e); else listener.handleEvent(e);
      };
      add.call(canvas, type, gated, options);
    }) as typeof canvas.addEventListener;
    let draw: () => void;
    try {
      draw = widget({ ...env, params: choiceParams(env.params, choices[i]) });
    } finally {
      Reflect.deleteProperty(canvas, "addEventListener");
    }
    const added = children().filter(el => !before.has(el) && !shared.has(el));
    // Where each added element goes back: before the next element that isn't the version's own.
    const own = added.map(el => {
      let next = el.nextSibling;
      while (next && added.includes(next as Element)) next = next.nextSibling;
      return { el, parent: el.parentElement!, before: next };
    });
    return { draw, own, touchAction: canvas.style.touchAction };
  };

  const row = addChoices(env, withMathLabels(String(env.params.choice_label ?? "")), choices.map((c, i): [string, string] => [String(i), c.label]), String(chosen), v => {
    chosen = Number(v);
    env.calc.hidden = env.key.hidden = env.readout.hidden = true;
    canvas.style.cursor = "";
  });
  if (env.params.choices_full_size === true) row.classList.add("dict-figure__choices--full-size", "dict-figure__choices--inline");
  if (env.params.choices_framed === true) row.classList.add("dict-figure__choices--full-size", "dict-figure__choices--framed");

  // The descriptions share one place, as tall as the longest, so that the drawing doesn't move when the choice changes.
  const descriptions = choices.some(c => c.description) ? document.createElement("div") : null;
  const cells = descriptions ? choices.map(() => descriptions.appendChild(document.createElement("div"))) : [];
  if (descriptions) {
    descriptions.className = "dict-figure__choices-description";
    row.append(descriptions);
  }
  const describe = () => cells.forEach((cell, i) => {
    cell.style.visibility = i === chosen ? "" : "hidden";
    const html = (choices[i].description ?? "").split("$").map((part, k) => (k % 2 ? texHTML(env, part) : part)).join("");
    if (cell.dataset.html !== html) {
      cell.dataset.html = html;
      cell.innerHTML = html;
    }
  });

  return () => {
    describe();
    for (const [i, v] of versions) if (i !== chosen) for (const o of v.own) o.el.remove();
    let version = versions.get(chosen);
    if (!version) {
      version = build(chosen);
      versions.set(chosen, version);
    }
    for (const o of version.own) {
      if (o.el.parentElement !== o.parent) o.parent.insertBefore(o.el, o.before?.parentNode === o.parent ? o.before : null);
    }
    canvas.style.touchAction = version.touchAction;
    version.draw();
  };
}

function setup(figure: HTMLElement): void {
  const name = figure.dataset.widget ?? "";
  const widget = WIDGETS[name];
  const canvas = figure.querySelector<HTMLCanvasElement>(".dict-figure__canvas");
  if (!widget || !canvas) {
    console.warn(`Dictionary figure: no widget named "${name}".`);
    return;
  }
  let params: Record<string, unknown> = {};
  try {
    params = JSON.parse(figure.dataset.params || "null") ?? {};
  } catch {
    console.warn(`Dictionary figure "${name}": params aren't valid JSON.`);
  }
  let frame = 0;
  let draw = () => {};
  const env: FigureEnv = {
    figure,
    canvas,
    scene: new Scene(),
    controls: figure.querySelector<HTMLElement>(".dict-figure__controls")!,
    readout: figure.querySelector<HTMLElement>(".dict-figure__readout")!,
    calc: figure.querySelector<HTMLElement>(".dict-figure__calc")!,
    key: figure.querySelector<HTMLElement>(".dict-figure__key")!,
    params,
    redraw: () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        // A figure in a hidden definition level has no size; it is drawn when it is shown.
        if (canvas.clientWidth === 0) return;
        // The figure's text matches the page's text around it (whose size can change with the window's width).
        const style = getComputedStyle(figure);
        env.scene.pageText = { size: parseFloat(style.fontSize), family: style.fontFamily };
        // Math labels as HTML over the canvas, typeset like the math in the text.
        env.scene.htmlLayer = canvas.parentElement;
        typesetMathLabels(figure, env.redraw);
        draw();
      });
    },
  };
  draw = Array.isArray(params.choices) && params.choices.length > 0 ? chooseVersion(env, widget) : widget(env);
  new ResizeObserver(() => env.redraw()).observe(canvas);
  redrawOnMathLabels(env.redraw);
  env.redraw();
}

document.querySelectorAll<HTMLElement>(".dict-figure[data-widget]").forEach(setup);
