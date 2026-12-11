---
published: false
title: 'A unicycle rolling without slipping'
level: graduate
description: >-
  A wheel that rolls on the plane, with the position $(x, y)$ of its contact point, the heading angle $\theta$, the forward speed $v$, and the turning rate $\omega$ as inputs.
detail: |-
  $$\dot{x} = v \cos\theta, \qquad \dot{y} = v \sin\theta, \qquad \dot{\theta} = \omega.$$
is: [nonholonomic_constraint]
is_not: [brocketts_condition]
why:
  nonholonomic_constraint: |-
    A unicycle rolling without slipping is held by a nonholonomic constraint: the wheel cannot slide sideways, so its velocity is along its heading,

    $$\dot{x} \sin\theta - \dot{y} \cos\theta = 0.$$

    The constraint does not restrict the configurations $(x, y, \theta)$ that the unicycle can reach, since it can reach every position with every heading by driving forward, turning, and driving back, as in parallel parking.
    So the constraint is not equivalent to a constraint on the configuration alone.
  brocketts_condition: |-
    A unicycle rolling without slipping fails Brockett's condition at every configuration $(x_0, y_0, \theta_0)$, so no continuous time-invariant feedback makes a configuration asymptotically stable, even though every configuration can be reached.
    Near $(x_0, y_0, \theta_0)$, the velocity $(v \cos\theta, v \sin\theta, \omega)$ moves the wheel along its heading $\theta$, which is close to $\theta_0$, so for $\varepsilon \neq 0$ the small sideways velocity

    $$(-\varepsilon \sin\theta_0, \ \varepsilon \cos\theta_0, \ 0)$$

    is not attained, however small $\varepsilon$ is.
---
