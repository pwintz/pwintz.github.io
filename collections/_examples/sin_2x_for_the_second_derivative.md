---
title: '$f(x) = \sin(2x)$, for the second derivative $f \mapsto f^{\prime\prime}$'
level: undergraduate
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [-3.2, 3.2]
    y: [-4.5, 4.5]
    curves:
      - { f: "sin(2x)", color: 0, key: 'f(x) = \sin(2x)' }
      - { f: "-4 sin(2x)", color: 1, key: 'f^{\prime\prime}(x) = -4 \sin(2x)' }
  alt: "The graphs of f(x) = sin(2x) and its second derivative −4 sin(2x), which is f turned upside down and stretched by the factor 4: at every x, it is −4 times f(x)."
values:
  eigenvalue: '$-4$'
is: [eigenfunction]
why:
  eigenvalue: >-
    The eigenvalue of $\sin(2x)$ for the second derivative is $-4$, because $(\sin(2x))^{\prime\prime} = -4 \sin(2x)$.
  eigenfunction: >-
    The function $\sin(2x)$ is an eigenfunction of the second derivative, because differentiating it twice gives $-4 \sin(2x)$, a multiple of $\sin(2x)$.
    It is also an eigenfunction of the second derivative on the functions on $[0, \pi]$ that are $0$ at both ends, because $\sin(0) = \sin(2 \pi) = 0$.
---
