---
title: 'The function $f(x) = 2x + 1$ on $\reals$ under composition of functions'
level: high-school
figure:
  widget: function-plot
  aspect: 1 / 1
  params:
    equal: true
    x: [-3, 3]
    y: [-3, 3]
    curves:
      - {"f": "2x + 1", "label": "f"}
      - {"f": "(x - 1)/2", "label": 'f\invs'}
      - {"f": "x", "dash": true, "color": 5}
  caption: |-
    The graphs of $f(x) = 2x + 1$, its inverse $f\invs(x) = (x - 1)/2$, and the line $y = x$ (dashed).
  alt: "The graphs of f(x) = 2x + 1 and its inverse, which are reflections of each other across the line y = x."
is: [function_composition]
values:
  function_composition: '$(f \circ f\invs)(x) = (f\invs \circ f)(x) = x$'
  inverse_element: '$f\invs(x) = \frac{x - 1}{2}$'
why:
  function_composition: >-
    Composing $f(x) = 2x + 1$ with its inverse $f\invs(x) = (x - 1)/2$ in either order gives the identity function, because $f(f\invs(x)) = 2 \cdot (x - 1)/2 + 1 = x$ and $f\invs(f(x)) = ((2x + 1) - 1)/2 = x$.
  inverse_element: >-
    For composition of functions $\reals \to \reals$, the identity element is the identity function $x \mapsto x$, so the inverse element of $f(x) = 2x + 1$ is the inverse function $f\invs(x) = \frac{x - 1}{2}$, because $f(f\invs(x)) = f\invs(f(x)) = x$ for all $x$.
---
