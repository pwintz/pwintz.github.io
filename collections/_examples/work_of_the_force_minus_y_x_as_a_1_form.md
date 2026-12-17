---
published: false
title: 'The work done by the force $\vect{F}(x, y) = (-y, x)$ as a differential $1$-form'
level: high-school
description: |-
  Consider the force $\vect{F}(x, y) = (-y, x)$, in newtons, on the plane, with distances in meters.
  The force $\vect{F}$ turns counterclockwise around the origin.
  The work done by $\vect{F}$ over a small step $\vect{v} = (v_1, v_2)$ from the point $(x, y)$ is $\ip{\vect{F}(x, y)}{\vect{v}} = -y \, v_1 + x \, v_2$.
  An object moves once around the unit circle, counterclockwise.
is: [differential_form]
values:
  differential_form: '$\omega = -y \dx + x \dy$'
  work: '$W = 2 \pi$ J $\approx 6.28$ J'
why:
  differential_form: |-
    The work done by $\vect{F}(x, y) = (-y, x)$ is the differential $1$-form $\omega = -y \dx + x \dy$, because $\omega$ assigns to each point $(x, y)$ and each step $\vect{v} = (v_1, v_2)$ the work over that step,

    $$\omega_{(x, y)}(\vect{v}) = -y \, v_1 + x \, v_2.$$

    For example, at the point $(1, 0)$, the step $\vect{v} = (0, 0.1)$ m gets $\omega_{(1, 0)}(\vect{v}) = (0)(0) + (1)(0.1) = 0.1$ J, and the step $(0.1, 0)$ m gets $0$ J, because it is perpendicular to $\vect{F}(1, 0) = (0, 1)$.
  work: |-
    The work done by $\vect{F}(x, y) = (-y, x)$ around the unit circle, counterclockwise, is the integral of $\omega = -y \dx + x \dy$ along the circle.
    Along the circle $(x, y) = (\cos t, \sin t)$ for $0 \leq t \leq 2 \pi$, the steps are $\dx = -\sin t \dt$ and $\dy = \cos t \dt$, so

    $$W = \int_0^{2 \pi} \big( (-\sin t)(-\sin t) + (\cos t)(\cos t) \big) \dt = \int_0^{2 \pi} 1 \dt = 2 \pi \text{ J}.$$
---
