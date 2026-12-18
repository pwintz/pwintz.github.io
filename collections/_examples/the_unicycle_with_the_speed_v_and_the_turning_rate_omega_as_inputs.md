---
published: false
title: 'The unicycle $\dot{x} = v \cos \theta$, $\dot{y} = v \sin \theta$, $\dot{\theta} = \omega$, with the speed $v$ and the turning rate $\omega$ as inputs'
level: graduate
description: >-
  The state $(x, y, \theta)$ is the position $(x, y)$ in the plane and the heading angle $\theta$.
is: [
  control_affine,
  dynamic_feedback_linearizable
]
is_not: [feedback_linearizable]
why:
  control_affine: |-
    The unicycle with the inputs $v$ and $\omega$ is control affine, because its dynamics are

    $$\begin{bmatrix} \dot{x} \\ \dot{y} \\ \dot{\theta} \end{bmatrix} = v \begin{bmatrix} \cos \theta \\ \sin \theta \\ 0 \end{bmatrix} + \omega \begin{bmatrix} 0 \\ 0 \\ 1 \end{bmatrix},$$

    which is affine in $(v, \omega)$, with zero drift.
  feedback_linearizable: >-
    The unicycle with the inputs $v$ and $\omega$ is not feedback linearizable by static state feedback, because the Lie bracket of its input fields $(\cos \theta, \sin \theta, 0)$ and $(0, 0, 1)$ is $(\sin \theta, -\cos \theta, 0)$, which is not in their span, so the distribution spanned by the input fields is not involutive.
  dynamic_feedback_linearizable: |-
    The unicycle with the inputs $v$ and $\omega$ is dynamic feedback linearizable where $v \neq 0$.
    Adding $v$ as a state with $\dot{v} = a$ gives

    $$\begin{bmatrix} \ddot{x} \\ \ddot{y} \end{bmatrix} = \begin{bmatrix} \cos \theta & -v \sin \theta \\ \sin \theta & v \cos \theta \end{bmatrix} \begin{bmatrix} a \\ \omega \end{bmatrix},$$

    and the matrix has determinant $v$, so, where $v \neq 0$, the feedback that solves for $(a, \omega)$ makes $\ddot{x}$ and $\ddot{y}$ new inputs.
---
