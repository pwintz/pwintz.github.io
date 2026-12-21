---
title: '$x \mapsto \tan(x)$ on $(-\pi/2, \pi/2)$'
level: high-school
figure:
  widget: function-plot
  params:
    x: [-2, 2]
    y: [-6, 6]
    curves:
      - {"f": "tan x", "from": -1.5707963, "to": 1.5707963}
  caption: |-
    The graph of $x \mapsto \tan(x)$ on $(-\pi/2, \pi/2)$.
  alt: "The graph of y = tan(x), which passes through the origin, goes to minus infinity toward -pi/2, and goes to infinity toward pi/2."
is: [
  odd_function,
  continuous
]
is_not: [uniformly_continuous]
why:
  odd_function: >-
    The function $x \mapsto \tan(x)$ on $(-\pi/2, \pi/2)$ is odd, because the interval is symmetric about $0$ and $\tan(-x) = \sin(-x)/\cos(-x) = -\sin x/\cos x = -\tan x$.
  continuous: >-
    The function $\tan$ is continuous on $(-\pi/2, \pi/2)$, because $\tan x = \sin x/\cos x$ is a quotient of continuous functions, and $\cos x \neq 0$ on $(-\pi/2, \pi/2)$.
  uniformly_continuous: >-
    $\tan$ is not uniformly continuous there, because its graph gets steeper without bound near the ends of the interval.
---
