---
title: 'The complex number $3 + 4 i$'
level: high-school
figure:
  widget: complex-point
  aspect: 1 / 1
  params:
    z: [3, 4]
    x: [-1, 4.5]
    y: [-1, 4.5]
    drag: false
  caption: |-
    The complex number $3 + 4 i$ in the complex plane, with its real part $3$, its imaginary part $4$, its modulus $5$, and its argument $\theta$.
  alt: "The complex number 3 + 4i as an arrow from the origin of the complex plane with length 5, its real part 3 along the real axis, its imaginary part 4, and its argument theta, about 53 degrees from the positive real axis."
is: [
  complex_number,
  quaternion
]
values:
  complex_modulus: '$\abs{3 + 4 i} = 5$'
  complex_argument: '$\arg(3 + 4 i) = \arctan(4/3) \approx 0.927$'
why:
  complex_number: >-
    The number $3 + 4 i$ is a complex number with real part $3$ and imaginary part $4$.
  quaternion: >-
    The complex number $3 + 4 i$ is the quaternion $3 + 4 \, \mathbf{i} + 0 \, \mathbf{j} + 0 \, \mathbf{k}$, because each complex number $a + b i$ is the quaternion $a + b \, \mathbf{i}$ (with $\mathbf{i}$ in the role of $i$).
  complex_modulus: |-
    The modulus of $3 + 4 i$ is $5$, because

    $$\abs{3 + 4 i} = \sqrt{3^2 + 4^2} = \sqrt{25} = 5.$$
  complex_argument: >-
    The argument of $3 + 4 i$ is $\arctan(4/3) \approx 0.927$ (about $53.1^\circ$), because $3 + 4 i$ is in the first quadrant of the complex plane, where the tangent of the angle from the positive real axis is the imaginary part divided by the real part.
---
