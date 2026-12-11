---
published: false
title: Incrementally Stable System
term: incrementally stable
applies_to: dynamical systems
synonyms: [incremental stability, incrementally globally asymptotically stable, δGAS]
levels:
  graduate:
    text: |-
      Consider a system $\dot{\vect{x}} = f(\vect{x})$ on $\reals^n$.
      The system is _incrementally stable_ (or _incrementally globally asymptotically stable_) if there is a [class-$\mathcal{KL}$](/dictionary/definitions/class-kl) function $\beta$ such that every two solutions $\vect{x}(t)$ and $\vect{z}(t)$ satisfy

      $$\norm{\vect{x}(t) - \vect{z}(t)} \leq \beta\bigl(\norm{\vect{x}(0) - \vect{z}(0)}, t\bigr) \quad \text{for every } t \geq 0.$$
properties:
  - |-
    If an incrementally stable system has an [equilibrium](/dictionary/definitions/equilibrium), then the equilibrium is [globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable), which follows by taking the equilibrium as the solution $\vect{z}(t)$.
  - |-
    Every [contracting system](/dictionary/definitions/contracting-system) is incrementally stable, with $\beta(r, t) = e^{-c t} r$.
  - |-
    In an incrementally stable system, every solution forgets its initial state, which is useful for designing [observers](/dictionary/definitions/observer), synchronizing systems, and [tracking](/dictionary/definitions/tracking) references.
  - |-
    For a system $\dot{\vect{x}} = f(\vect{x}, \vect{u})$ with an input, _incremental input-to-state stability_ (δISS) asks for a class-$\mathcal{K}$ function $\gamma$ such that the solutions for every two inputs $\vect{u}$ and $\vect{v}$ satisfy

    $$\norm{\vect{x}(t) - \vect{z}(t)} \leq \beta\bigl(\norm{\vect{x}(0) - \vect{z}(0)}, t\bigr) + \gamma\Bigl(\sup_{\tau \geq 0} \norm{\vect{u}(\tau) - \vect{v}(\tau)}\Bigr).$$
---
Incremental stability properties were studied with [Lyapunov functions](/dictionary/definitions/lyapunov-function) by David Angeli (2002).
