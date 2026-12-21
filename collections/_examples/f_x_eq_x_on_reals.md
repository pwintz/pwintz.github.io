---
title: 'The function $f : \reals \to \reals$ defined by $f(x) = x$'
level: high-school
figure:
  widget: function-plot
  aspect: 1 / 1
  params:
    equal: true
    x: [-3, 3]
    y: [-3, 3]
    curves:
      - {"f": "x", "label": "f"}
  caption: |-
    The graph of $f(x) = x$.
  alt: "The graph of f(x) = x, a line through the origin with slope 1."
is: [
  identity_function,
  inclusion_map,
  odd_function
]
why:
  odd_function: >-
    The function $f : \reals \to \reals$ defined by $f(x) = x$ is odd, because $f(-x) = -x = -f(x)$ for every real number $x$.
  identity_function: >-
    The function $f : \reals \to \reals$ defined by $f(x) = x$ is the identity function on $\reals$, because $f$ sends each real number to itself, and its domain and codomain are both $\reals$.
  inclusion_map: >-
    The function $f : \reals \to \reals$ defined by $f(x) = x$ is the inclusion map of $\reals$ into itself, because $\reals$ is a subset of $\reals$ and $f$ sends each real number to itself.
---
