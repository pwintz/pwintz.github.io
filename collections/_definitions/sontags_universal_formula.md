---
published: false
title: Sontag's Universal Formula
term: Sontag's universal formula
applies_to: control Lyapunov functions
synonyms: [Sontag's formula]
levels:
  graduate:
    text: |-
      Consider a [control-affine](/dictionary/definitions/control-affine) system $\dot{\vect{x}} = f(\vect{x}) + g(\vect{x}) \vect{u}$ with $\vect{u} \in \reals^m$, and a [control Lyapunov function](/dictionary/definitions/control-lyapunov-function) $V$.
      Let $a(\vect{x}) = L_f V(\vect{x})$ and $\vect{b}(\vect{x}) = \bigl(L_g V(\vect{x})\bigr)\trans$ be the [Lie derivatives](/dictionary/definitions/lie-derivative) of $V$.
      _Sontag's universal formula_ is the feedback

      $$\vect{u}(\vect{x}) = \begin{cases} -\frac{a + \sqrt{a^2 + \norm{\vect{b}}^4}}{\norm{\vect{b}}^2} \vect{b}, & \text{if } \vect{b} \neq \vect{0}, \\ \vect{0}, & \text{if } \vect{b} = \vect{0}. \end{cases}$$
properties:
  - |-
    Along the solutions of the [closed loop](/dictionary/definitions/closed-loop),

    $$\dot{V} = a + \vect{b} \cdot \vect{u} = -\sqrt{a^2 + \norm{\vect{b}}^4},$$

    which is negative at every $\vect{x} \neq \vect{0}$, because $V$ is a [control Lyapunov function](/dictionary/definitions/control-lyapunov-function).
    So the feedback makes $\vect{0}$ [asymptotically stable](/dictionary/definitions/asymptotically-stable), and [globally](/dictionary/definitions/globally-asymptotically-stable) so if $V$ is radially unbounded.
  - |-
    The feedback is smooth away from $\vect{0}$ if $f$, $g$, and $V$ are smooth.
    The feedback is [continuous](/dictionary/definitions/continuous) at $\vect{0}$ if and only if $V$ satisfies the _small control property_: for every $\varepsilon > 0$, there is $\delta > 0$ such that every $\vect{x} \neq \vect{0}$ with $\norm{\vect{x}} < \delta$ has an input $\vect{u}$ with $\norm{\vect{u}} < \varepsilon$ and $a(\vect{x}) + \vect{b}(\vect{x}) \cdot \vect{u} < 0$.
  - |-
    For a system with one input, the formula is

    $$u = -\frac{L_f V + \sqrt{(L_f V)^2 + (L_g V)^4}}{L_g V} \quad \text{if } L_g V \neq 0.$$
  - |-
    Sontag's formula proves _Artstein's theorem_: a system has a [control Lyapunov function](/dictionary/definitions/control-lyapunov-function) if and only if it has a stabilizing feedback that is smooth away from the origin.
---
Eduardo Sontag published the formula in 1989.
It is called universal because the same formula turns every [control Lyapunov function](/dictionary/definitions/control-lyapunov-function) into a stabilizing feedback.
