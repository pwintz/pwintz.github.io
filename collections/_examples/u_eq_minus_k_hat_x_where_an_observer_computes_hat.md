---
title: '$u = -K \hat{x}$, where an observer computes $\hat{x}$ from $y$'
level: undergraduate
is: [output_feedback]
is_not: [state_feedback]
why:
  output_feedback: >-
    $u = -K \hat{x}$ is output feedback because the observer's estimate $\hat{x}$ is computed from the output $y$, not from the state.
  state_feedback: >-
    The controller $u = -K \hat{x}$, where an observer computes $\hat{x}$ from $y$, is not state feedback, because the controller uses the estimate $\hat{x}$, computed from the measured output $y$, not the state $x$ itself.
    By the separation principle, a stabilizing state feedback combined with a converging observer still stabilizes the system.
---
