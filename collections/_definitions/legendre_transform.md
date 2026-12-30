---
published: false
title: Legendre Transform
term: Legendre transform
applies_to: convex functions
synonyms: [Legendre transformation, Legendre–Fenchel transform, convex conjugate, '$f^{\ast}$']
levels:
  undergraduate:
    text: |-
      Consider a [differentiable](/dictionary/definitions/differentiable) function $f : \reals \to \reals$ whose derivative $f^{\prime}$ is [strictly increasing](/dictionary/definitions/strictly-increasing-function).
      The _Legendre transform_ of $f$ is the function $f^{\ast}$ whose value at each number $p$ in the [range](/dictionary/definitions/range-image) of $f^{\prime}$ is

      $$f^{\ast}(p) = p x - f(x),$$

      where $x$ is the point such that $f^{\prime}(x) = p$.
    figure:
      widget: legendre-transform
      aspect: 4 / 3
      alt: "On the left, the graph of a convex function f, chosen by the reader from x², eˣ, and x⁴/4, and its tangent line with the slope p, which touches the graph at the point x where f′(x) = p and crosses the vertical axis at −f*(p). On the right, the graph of the Legendre transform f*, with the point (p, f*(p)). The reader sets p with a slider or by dragging either point, and a box gives x and f*(p)."
  graduate:
    text: |-
      Consider a function $f : \reals^n \to \reals \cup \setdef{+\infty}$ that is finite at some point.
      The _Legendre–Fenchel transform_ (or _convex conjugate_) of $f$ is the function $f^{\ast} : \reals^n \to \reals \cup \setdef{+\infty}$ defined by

      $$f^{\ast}(\vect{p}) = \sup_{\vect{x} \in \reals^n} \big( \ip{\vect{p}}{\vect{x}} - f(\vect{x}) \big).$$
properties:
  - |-
    The derivative of $f^{\ast}$ is the [inverse function](/dictionary/definitions/inverse-function) of $f^{\prime}$: $(f^{\ast})^{\prime}(p) = x$ when $f^{\prime}(x) = p$.
  - |-
    The Legendre–Fenchel transform $f^{\ast}$ is [convex](/dictionary/definitions/convex-function) and [lower semicontinuous](/dictionary/definitions/lower-semicontinuous), even when $f$ is not.
  - |-
    The Fenchel–Young inequality: $f(\vect{x}) + f^{\ast}(\vect{p}) \geq \ip{\vect{p}}{\vect{x}}$ for all $\vect{x}$ and $\vect{p}$.
  - |-
    The Fenchel–Moreau theorem: if $f$ is convex and lower semicontinuous, then $f^{\ast \ast} = f$.
---
### Tangent lines

The tangent line to the graph of $f$ with the slope $p$ touches the graph at the point $x_0$ where $f^{\prime}(x_0) = p$, so it is the line

$$y = f(x_0) + p (x - x_0) = p x - f^{\ast}(p),$$

which crosses the vertical axis at $-f^{\ast}(p)$.
So $f^{\ast}$ describes $f$ by its tangent lines instead of by the points of its graph.
The graph of a [convex function](/dictionary/definitions/convex-function) lies above each of its tangent lines and touches one of them at each point, so $f(x)$ is the largest value of its tangent lines at $x$, and the transform can be undone.

### The two levels

For a function $f$ as at the undergraduate level, the function $x \mapsto p x - f(x)$ is largest where its derivative $p - f^{\prime}(x)$ is $0$, which is at the point $x$ such that $f^{\prime}(x) = p$.
So the two levels give the same value $f^{\ast}(p)$ for each $p$ in the range of $f^{\prime}$.
At the graduate level, $f^{\ast}(p)$ is also defined for the other numbers $p$, where it can be $+\infty$.

### In mechanics

The [Hamiltonian](/dictionary/definitions/hamiltonian) of a mechanical system is the Legendre transform of its [Lagrangian](/dictionary/definitions/lagrangian) in the velocities, with the [conjugate momenta](/dictionary/definitions/conjugate-momentum) as the new [variables](/dictionary/definitions/variable).
