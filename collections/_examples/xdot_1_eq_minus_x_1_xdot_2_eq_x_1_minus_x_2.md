---
published: false
title: '$\dot{x}_1 = -x_1$, $\dot{x}_2 = x_1 - x_2$'
level: graduate
description: >-
  The solution from $(a, 0)$ is $x_1(t) = a e^{-t}$ and $x_2(t) = a t e^{-t}$.
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [0, 6]
    y: [0, 1]
    var: t
    y_var: x_2
    curves:
      - { f: "2 t exp(-t)", from: 0, color: 1, label: 'a = 2', label_at: 2.6 }
      - { f: "t exp(-t)", from: 0, color: 0, label: 'a = 1', label_at: 2.6 }
  alt: "The second coordinate x2(t) = a t e to the −t of the solutions from (1, 0) and from (2, 0). Each rises and then falls back toward 0, and the curve for a = 2 stays above the curve for a = 1."
is: [monotone_system]
why:
  monotone_system: >-
    The system $\dot{x}_1 = -x_1$, $\dot{x}_2 = x_1 - x_2$ is monotone, because the off-diagonal entries $0$ and $1$ of its matrix $\begin{bmatrix} -1 & 0 \\ 1 & -1 \end{bmatrix}$ are nonnegative.
    Its solutions are not monotonic functions of time, though: from $(1, 0)$, the coordinate $x_2(t) = t e^{-t}$ rises until $t = 1$ and then falls.
---
