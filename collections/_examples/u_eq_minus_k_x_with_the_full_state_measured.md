---
title: '$u = -K x$, with the full state measured'
level: high-school
is: [state_feedback]
is_not: [output_feedback]
why:
  state_feedback: >-
    The controller $u = -K x$ is state feedback, because the input uses the whole state $x$.
    For a controllable system, $K$ can place the closed-loop eigenvalues anywhere.
  output_feedback: >-
    The controller $u = -K x$, with the full state measured, is not output feedback in the usual sense, because the controller uses the whole state $x$, not a measured output $y$ that is only part of the state.
---
