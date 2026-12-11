---
title: '$s \mapsto e^{-s}$'
level: graduate
figure:
  widget: function-plot
  params:
    x: [-1, 4]
    var: s
    curves:
      - {"f": "e^(-s)"}
  caption: |-
    The graph of $s \mapsto e^{-s}$.
  alt: "The graph of e to the minus s, which decreases toward 0 and passes through (0, 1)."
is: [class_L]
is_not: [
  class_K,
  positive_definite_function
]
why:
  class_L: >-
    $s \mapsto e^{-s}$ is of class $\mathcal{L}$, because it decreases to $0$.
  class_K: >-
    $s \mapsto e^{-s}$ is not of class $\mathcal{K}$, because $e^{0} = 1 \neq 0$.
  positive_definite_function: >-
    $s \mapsto e^{-s}$ is not positive definite, because its value at $0$ is $e^{0} = 1$, but a positive definite function is $0$ at $0$.
---
