---
published: false
title: 'A lead compensator $C(s) = \frac{s + 1}{s + 10}$'
level: undergraduate
is: [dynamic_feedback]
is_not: [static_feedback]
why:
  dynamic_feedback: >-
    The lead compensator is dynamic feedback because its transfer function is not constant, so it has an internal state.
  static_feedback: >-
    The lead compensator is not static feedback, because its output depends on the history of its input: in the time domain, its output $u$ and its input $e$ satisfy $\dot{u} + 10 u = \dot{e} + e$, so $u(t)$ depends on past values of $e$.
    The phase lead that the compensator is used for also needs dynamics: the frequency response $C(i \omega)$ has a positive phase, which is largest, about $55^\circ$, at $\omega = \sqrt{10}$ rad/s, but a static gain $k$ has the phase $0^\circ$ (or $180^\circ$) at every frequency, so no static controller adds phase lead.
---
