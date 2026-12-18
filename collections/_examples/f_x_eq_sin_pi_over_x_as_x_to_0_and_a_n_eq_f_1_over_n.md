---
published: false
title: 'The function $f(x) = \sin(\pi/x)$ as $x \to 0$, and the sequence $a_n = f(1/n) = \sin(n \pi)$'
level: undergraduate
figure:
  widget: function-plot
  aspect: 4 / 3
  params:
    x: [0, 1.05]
    y: [-1.3, 1.3]
    curves:
      - { f: "sin(pi/x)", from: 0.004, to: 1.05, color: 0, label: 'f(x) = \sin(\pi / x)', label_at: 0.75 }
    points:
      - { at: [1, 0], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.5, 0], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.3333, 0], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.25, 0], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.2, 0], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.1667, 0], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.1429, 0], color: 1, key: 'a_n = f(1/n)' }
      - { at: [0.125, 0], color: 1, key: 'a_n = f(1/n)' }
  alt: "The graph of f(x) = sin(π/x) for x between 0 and 1, which oscillates between −1 and 1 faster and faster as x approaches 0, and the points (1/n, f(1/n)) for n from 1 to 8, which all lie on the x-axis because sin(nπ) = 0."
values:
  limit_of_sequence: '$\lim_{n \to \infty} \sin(n \pi) = 0$'
  limit_of_function: 'Does not exist'
why:
  limit_of_sequence: >-
    The limit of the sequence $a_n = \sin(n \pi)$ is $0$, because every term is $0$.
  limit_of_function: >-
    The limit of $f(x) = \sin(\pi/x)$ as $x \to 0$ does not exist, because $f$ takes both values $1$ and $-1$ at points as close to $0$ as we like, such as $f(2/(4k + 1)) = 1$ and $f(2/(4k + 3)) = -1$ for each positive integer $k$.
---
