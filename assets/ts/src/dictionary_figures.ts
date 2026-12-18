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
import { integral } from "./figures/integral";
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
import { planeFigure } from "./figures/plane_figure";
import { polynomialRoots } from "./figures/polynomial_roots";
import { primeSieve } from "./figures/prime_sieve";
import { probabilityTree } from "./figures/probability_tree";
import { quadcopter } from "./figures/quadcopter";
import { rotation } from "./figures/rotation";
import { selections } from "./figures/selections";
import { selfSimilar } from "./figures/self_similar";
import { setMap } from "./figures/set_map";
import { storageFunction } from "./figures/storage_function";
import { taylor } from "./figures/taylor";
import { venn } from "./figures/venn";
import { truthTable } from "./figures/truth_table";
import { weightedAverage } from "./figures/weighted_average";
import { eigenDrag } from "./figures/eigen_drag";
import { hyperbolicEquilibrium } from "./figures/hyperbolic_equilibrium";
import { hyperplane } from "./figures/hyperplane";
import { legendreTransform } from "./figures/legendre";
import { matrixFunction } from "./figures/matrix_function";
import { refraction } from "./figures/refraction";
import { regression } from "./figures/regression";
import { sequenceLimit } from "./figures/sequence_limit";
import { waveSum } from "./figures/wave_sum";
import { zetaWidget } from "./figures/zeta";
import { interpolation } from "./figures/interpolation";
import { localExtremum } from "./figures/local_extremum";
import { trackingRendezvous } from "./figures/tracking_rendezvous";
import { fractionQuotient } from "./figures/fraction_quotient";
import { fourierSpectrum } from "./figures/fourier_spectrum";
import { gammaFunction } from "./figures/gamma_function";
import { laurentFourier } from "./figures/laurent_fourier";
import { pfaffianConstraint } from "./figures/pfaffian_constraint";
import { transferProperness } from "./figures/transfer_properness";
import { FigureEnv, Widget } from "./figures/widget";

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
  "plane": planeFigure,
  "polynomial-roots": polynomialRoots,
  "prime-sieve": primeSieve,
  "probability-tree": probabilityTree,
  "quadcopter": quadcopter,
  "rotation": rotation,
  "selections": selections,
  "self-similar": selfSimilar,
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
  "sequence-limit": sequenceLimit,
  "wave-sum": waveSum,
  "weighted-average": weightedAverage,
  "zeta": zetaWidget,
  "interpolation": interpolation,
  "local-extremum": localExtremum,
  "tracking-rendezvous": trackingRendezvous,
  "fraction-quotient": fractionQuotient,
  "fourier-spectrum": fourierSpectrum,
  "gamma-function": gammaFunction,
  "laurent-fourier": laurentFourier,
  "pfaffian-constraint": pfaffianConstraint,
  "transfer-properness": transferProperness,
};

/** Fills the math labels of a figure's controls (mathLabel in ./figures/widget.ts) once MathJax can typeset them. */
function typesetMathLabels(figure: HTMLElement, redraw: () => void): void {
  figure.querySelectorAll<HTMLElement>(".dict-figure__math-label[data-tex]:not([data-done])").forEach(el => {
    el.innerHTML = mathHTML(el.dataset.tex ?? "", redraw);
    // Until MathJax is ready, mathHTML gives a hidden placeholder, and asks for a redraw once it is.
    if (!/visibility:hidden/.test(el.innerHTML)) el.dataset.done = "1";
  });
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
  draw = widget(env);
  new ResizeObserver(() => env.redraw()).observe(canvas);
  redrawOnMathLabels(env.redraw);
  env.redraw();
}

document.querySelectorAll<HTMLElement>(".dict-figure[data-widget]").forEach(setup);
