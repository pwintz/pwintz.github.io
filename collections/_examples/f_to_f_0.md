---
title: '$f \mapsto f(0)$'
level: undergraduate
figure:
  widget: function-plot
  aspect: 16 / 9
  params:
    x: [-3, 3]
    y: [-2.2, 2.2]
    curves:
      - { f: "cos(x) + 0.5", label: f, label_at: -1.6 }
      - { f: "x/2 - 1", label: g }
    points:
      - { at: [0, 1.5], color: 0, label: 'f(0)', label_side: nw }
      - { at: [0, -1], color: 1, label: 'g(0)', label_side: se }
  alt: "The graphs of two functions f and g, with the numbers f(0) = 1.5 and g(0) = -1 marked where the graphs cross the y-axis."
is: [
  function,
  functional,
  covector
]
is_not: [operator]
why:
  functional: >-
    The map $f \mapsto f(0)$ is a functional, because $f \mapsto f(0)$ takes a function and returns a number.
  function: >-
    The map $f \mapsto f(0)$ is a function, because $f \mapsto f(0)$ assigns one number to each input function.
  covector: >-
    The map $f \mapsto f(0)$ on a vector space of real functions is a covector (usually called a linear functional), because $f \mapsto f(0)$ returns a number and is linear: for functions $f$ and $g$ and numbers $a$ and $b$, $(a f + b g)(0) = a f(0) + b g(0)$.
  operator: >-
    The map $f \mapsto f(0)$ is not an operator, because $f \mapsto f(0)$ returns a number, but an operator returns a function or a vector of the same kind as its input.
---
