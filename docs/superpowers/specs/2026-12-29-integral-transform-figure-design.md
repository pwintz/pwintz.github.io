# A figure for integral transforms: design

Date: 2026-12-29.
Status: approved by the user on 2026-12-29 ("Yes, build it"); implemented the same day, not yet committed.
Prototype (throwaway, not in the repository): `~/Downloads/integral_transform_layers.html`.

## Intent

An integral transform turns a function $f$ into another function by integrating $f$ times a kernel.
The figure shows how each part of $f$ contributes to the output, so that a reader sees why the output has its shape.
It goes on the undergraduate level of three definitions: Weierstrass transform, convolution, and Laplace transform.

The one idea to get across: **the area swept in a color, in the plot of the integrand, is the thickness of that color's layer in the output.**

## Decided by the user

- The output is drawn as colored layers, one for each part A, B, and C of $f$.
- The reader drags the heights and the edges of the blocks A, B, and C.
- The reader chooses a value of $x$ in the output plot, which starts a sweep that accumulates area under the integrand.
- The sweep covers the whole axis shown, since the limits of the integral are $\pm\infty$.
- The integral is written with the chosen $x$ (or $t$, or $s$) as a number, an upper limit that increases with the sweep, and the kernel's formula substituted in.
- The upper limit is labeled $b$.
- A constant factor goes in front of the integral.
- In the integral, $f$ is replaced by the letter A, B, or C, in its color, not by the height's value.
- The reader chooses $f$ from several functions, one of which is the blocks.
- Fourier transforms are left out: a chain of arrows in the complex plane was too abstract.

## Approaches

1. **One new widget with a `transform` param (recommended).** The three pages share the plots, the sweep, and the integral, and differ only in a small table of kernels. Each page shows only its own transform.
2. **Extend `function-plot`.** It already draws graphs and areas, but it has no integrals, layers, or linked plots, and its file is already about 900 lines.
3. **One widget with buttons for all three transforms**, as in the prototype. Good for comparing transforms, but each definition page would show notation that its text doesn't use. It could go on "Types of Transforms" later.

## The figure

From top to bottom, following "Settings above, the drawing, then the calculations" in the Interactive Elements Style Guide:

```
┌──────────────────────────────────────────────────────────┐
│ f(τ)  [Blocks] [1, τ ≥ 0] [e^−τ, τ ≥ 0] [e^−τ²] [sin² τ]  │
│ g(t) = e^−t for t ≥ 0, and 0 for t < 0          [Sweep]  │
├──────────────────────────────────────────────────────────┤
│ f(τ)        A ┌──↕──┐       C ┌──↕──┐                    │
│           ────┤     ├──↕──────┤     ├─────────────── τ   │
│ f(τ) g(t − τ)      ▓▓▓▓▓▓▓│ b = 0.30                     │
│           ────────────────┴───────────────────────── τ   │
│ (f ∗ g)(t)      layers A, B, C, with a column at t       │
│           ─────────────────────●──────────────────── t   │
├──────────────────────────────────────────────────────────┤
│ ∫ A e^−(2.00 − τ) dτ  from −3 to −1            ≈ 0.04    │
│ ∫ B e^−(2.00 − τ) dτ  from −1 to 0.30          ≈ 0.07    │
│ C: not reached yet                               0.00    │
│ ∫ f(τ) g(2.00 − τ) dτ from −∞ to 0.30          ≈ 0.11    │
└──────────────────────────────────────────────────────────┘
```

### Settings

- Buttons choose $f$: the blocks, a step ($1$), an exponential ($e^{-\tau}$), a bell curve ($e^{-\tau^2}$), and a wave ($\sin^2 \tau$). The step and the exponential are $0$ for negative inputs.
- Every choice is at least $0$, so the top of the stack of layers is exactly the output.
- The convolution's settings also have a choice of $g$: $e^{-t}$ for $t \geq 0$, $1$ for $0 \leq t \leq 1$, or $e^{-t^2}$. The other two kernels are in the definition.
- "Sweep" plays the sweep, "Pause" pauses it.

### Plots

Each plot has a centered, bold header: "Function", "Integrand", and "Transform" ("Convolution" on that page).

1. **$f$**, cut into A (blue), B (orange), and C (bluish green). For the blocks, the reader drags each height from $0$ to $1.5$ and all four edges. For the other functions, the reader drags only the two edges between the parts, and A and C extend as far as $f$ does.
2. **The integrand** at the chosen $x$, with the kernel dashed. The area up to $b$ is filled darker than the rest. The line at $b$ is violet and can be dragged.
3. **The output**, as three layers under a black curve. At the chosen $x$, a column of solid color climbs through the layers as $b$ increases, and stops at the curve.

For the Weierstrass transform and convolution, the input and the output share an axis, so the plots line up and a dotted line joins $x$ in the output to $x$ in the integrand.
The Laplace transform's axes are different, so it has no such line.

The output's vertical axis fits its highest value, so that a low output still fills the plot.
While the reader drags $f$, the axis only grows. It shrinks to fit once they let go.

Axes: $[-6, 6]$ for the Weierstrass transform, $[-4, 8]$ for convolution, and $t \in [0, 4]$ for the Laplace transform.

### The sweep

- It starts when the reader lets go of $x$, chooses another $f$, or presses "Sweep".
- It crosses the axis in about 8 seconds. Then $b$ increases from the end of the axis to $\infty$ in about 1 second, so that the column reaches the curve even when $f$ extends past the plot.
- While the reader drags $x$, the whole area is shown, and everything updates live.
- Heights and edges can be dragged during the sweep.
- The figure starts with the sweep finished. With reduced motion, it stays finished, and the reader can still drag $b$.

### The integral

- First the whole integral up to $b$, then "=" and the sum of the integrals over the three parts, and then their values and the total.
- Each part's integral has the block's letter, or the formula of $f$, in the part's color. A part that $b$ hasn't reached is $0$.
- The sum is on one line where it fits, and otherwise has a line for each part.
- $b$ is violet, like its line in the plot.
- In convolution, $g(t - \tau) = 0$ for $\tau > t$, so the limit of a block's integral stops at $t$ even as $b$ increases.
- The number of lines doesn't change while the reader drags or the sweep plays.
- Once nothing more can be added, the last line ends with "≈ $(f \ast g)(2.00)$".
- Values are written with "≈", since the rounded parts don't always add up to the rounded total.

### Laplace transform: real $s$, and divergence

- The figure uses only real $s$, from $-0.5$ to $4$, and labels the axis "$s$ (real)".
- For the step and the wave, the integral diverges for $s \leq 0$. That part of the output plot is hatched, and choosing an $s$ in it shows the warning "⚠ The integral diverges, so $F(s)$ is undefined."
- Values above the plot are cut off at its top, with an arrow beside the number.

## Notation

Each page's figure uses only its definition's notation: $F(x)$ and $f(y)$ with the kernel written out, not $K(x, y)$; $(f \ast g)(t)$ and $g(t - \tau)$; $F(s)$ and $e^{-st}$.

## Pages

| Page | Now | Change |
|---|---|---|
| Weierstrass transform (unpublished) | A graph of one block and its transform | Replaced by the new figure, starting with the blocks |
| Convolution, undergraduate (unpublished) | No figure | New figure, starting with the blocks |
| Laplace transform, undergraduate (published) | No figure | New figure, starting with the step |

No captions. Each page gets alt text that says what the figure shows and what the reader can change.
The drag hints go beside their targets.

## For the builder

- New widget `integral-transform` in `assets/ts/src/figures/integral_transform.ts`, registered in `dictionary_figures.ts`, with params `transform` (`weierstrass`, `convolution`, `laplace`), `fn`, and `at` (the first value of $x$). Add its row to the table in `collections/README.md`.
- Use the existing helpers: `Plot2D`, `enableDrag`, `controlsAbove`, `addControlGroup`, `addChoices`, `showCalc`, and `OKABE_ITO`.
- `addAnimation` runs without stopping, so the sweep needs its own frame loop or an `addAnimation` that can stop.
- Compute the integrals numerically, split at the edges, at $\tau = t$, and where the integrand becomes negligible. Gauss–Legendre with 5 nodes on pieces of width at most $0.75$ was within $3 \times 10^{-9}$ of the exact transforms in the prototype.
- Keep the layers' curves until $f$ changes; only the column depends on $b$.
- Typeset only the lines that change, at most about 15 times per second if MathJax can't keep up.
- Blocks keep a minimum width that is easy to grab, and edges can't cross.
- The figure is narrower than the prototype (about 34rem), so check the integrals' lines at that width and on a phone.

Tests (`npm test`): each transform of each function against its closed form; the layers add up to the output; the area up to $b = \infty$ equals the output; divergence for $s \leq 0$; edges stay in order; the integral's lines before A, inside each block, past $\tau = t$, and at $b = \infty$.
Then check the three pages in a browser, in Firefox and Chrome.

## Not included

- Fourier transforms, and Laplace transforms at complex $s$.
- Functions with negative values, since the layers would overlap.
- Typing a formula for $f$ or $g$.
- A page that compares the three transforms side by side.
