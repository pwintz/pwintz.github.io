---
title: 'A point under rotation of a circle by the angle $2\pi\sqrt{2}$'
level: graduate
description: >-
  The rotation of the circle by the angle $2\pi\sqrt{2}$ moves each point of the circle at the angle $\theta$ to the angle $\theta + 2\pi\sqrt{2}$.
  Repeating the rotation moves a point through the angles $\theta, \theta + 2\pi\sqrt{2}, \theta + 4\pi\sqrt{2}, \dots$, which make up the orbit of the point.
is: [recurrent]
is_not: [periodic]
why:
  recurrent: >-
    A point under rotation of the circle by $2\pi\sqrt{2}$ is recurrent, because its orbit comes back as close as we like to where it started.
    After $n$ rotations, the point has turned $n \sqrt{2}$ full turns, and for every $\varepsilon > 0$ there is an $n \geq 1$ such that $n\sqrt{2}$ is within $\varepsilon$ of a whole number (Dirichlet's approximation theorem), so the point is within an angle of $2\pi\varepsilon$ of where it started.
  periodic: >-
    A point under rotation of the circle by $2\pi\sqrt{2}$ is not periodic, because returning exactly after $n$ rotations would need $n\sqrt{2}$ to be a whole number $m$, which would make $\sqrt{2} = m / n$ rational.
---
