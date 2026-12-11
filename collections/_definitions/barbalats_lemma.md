---
published: false
title: Barbalat's Lemma
term: Barbalat's lemma
applies_to: functions of time
levels:
  undergraduate:
    text: |-
      Consider a function $f : [0, \infty) \to \reals$.
      _Barbalat's lemma_ is the theorem that if $f$ is [uniformly continuous](/dictionary/definitions/uniformly-continuous) and the limit

      $$\lim_{t \to \infty} \int_0^t f(\tau) \diff{\tau}$$

      exists and is finite, then

      $$\lim_{t \to \infty} f(t) = 0.$$
properties:
  - |-
    Uniform continuity cannot be dropped: a function made of spikes of a fixed height whose widths shrink fast enough has a finite integral, but it does not converge to $0$.
  - |-
    A [differentiable](/dictionary/definitions/differentiable) function whose derivative is [bounded](/dictionary/definitions/bounded) is [uniformly continuous](/dictionary/definitions/uniformly-continuous), so Barbalat's lemma applies to $f$ if $\dot{f}$ is bounded.
  - |-
    _Lyapunov-like lemma:_ If $V(t)$ is [bounded](/dictionary/definitions/bounded) below, $\dot{V}(t) \leq 0$, and $\ddot{V}(t)$ is bounded, then

    $$\lim_{t \to \infty} \dot{V}(t) = 0.$$

    This is how Barbalat's lemma is used in [adaptive control](/dictionary/definitions/adaptive-control), where $\dot{V}$ is only negative semidefinite and the system is time-varying, so [LaSalle's invariance principle](/dictionary/definitions/lasalle-invariance-principle) does not apply.
  - |-
    If $f$ and $\dot{f}$ are [bounded](/dictionary/definitions/bounded) and $\int_0^{\infty} f(t)^2 \dt$ is finite, then $f(t) \to 0$ as $t \to \infty$.
---
Some books state the lemma for nonnegative functions, $f : [0, \infty) \to [0, \infty)$, with the condition $\int_0^{\infty} f(t) \dt < \infty$.
For a function that changes sign, the condition is that the integral converges.

The lemma is named after Ion Barbălat, who published it in 1959.
