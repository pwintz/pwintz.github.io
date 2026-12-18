---
published: false
title: Integrable Distribution
term: integrable distribution
applies_to: distributions on smooth manifolds
synonyms: [completely integrable distribution]
levels:
  graduate:
    text: |-
      Consider a regular [distribution](/dictionary/definitions/distribution-differential-geometry) $\Delta$ of rank $k$ on a [smooth](/dictionary/definitions/smooth) [manifold](/dictionary/definitions/manifold) $M$.
      The distribution $\Delta$ is _integrable_ if, through every point of $M$, there is an _integral manifold_ of $\Delta$: a $k$-dimensional submanifold $N$ of $M$ such that, at every point $\vect{y} \in N$,

      $$T_{\vect{y}} N = \Delta(\vect{y}).$$
properties:
  - |-
    The Frobenius theorem: a regular [distribution](/dictionary/definitions/distribution-differential-geometry) is integrable if and only if it is involutive, meaning that the [Lie bracket](/dictionary/definitions/lie-bracket) of every two [vector fields](/dictionary/definitions/vector-field) in $\Delta$ is in $\Delta$.
  - |-
    Every [distribution](/dictionary/definitions/distribution-differential-geometry) of rank $1$ is integrable: its integral [manifolds](/dictionary/definitions/manifold) are pieces of the [trajectories](/dictionary/definitions/trajectory) of a [vector field](/dictionary/definitions/vector-field) that spans it.
  - |-
    A [velocity](/dictionary/definitions/velocity) constraint $A(\vect{q}) \dot{\vect{q}} = \vect{0}$ is [holonomic](/dictionary/definitions/holonomic-constraint) if and only if the [distribution](/dictionary/definitions/distribution-differential-geometry) $\nullspaceOf{A(\vect{q})}$ of allowed velocities is integrable.
  - |-
    The integral [manifolds](/dictionary/definitions/manifold) of an integrable distribution fit together into a foliation of $M$, like the pages of a book.
---
### Integrable and nonintegrable distributions in control

If the [distribution](/dictionary/definitions/distribution-differential-geometry) spanned by the input [vector fields](/dictionary/definitions/vector-field) of a driftless system is integrable, then every solution stays in the integral manifold through its initial state, so the system is confined to a $k$-dimensional surface, and it is not [controllable](/dictionary/definitions/controllable) when $k < n$.
If the brackets of the input fields leave the distribution, the system can move off the surface by switching between inputs, which is how a car moves sideways when it is parallel parked.

### Terminology

"Integrable" comes from integrating the [Pfaffian constraints](/dictionary/definitions/pfaffian-constraint) that define the distribution: an integrable distribution is described by equations $h_1(\vect{x}) = c_1, \dots, h_{n - k}(\vect{x}) = c_{n - k}$ whose [level sets](/dictionary/definitions/level-set) are the integral [manifolds](/dictionary/definitions/manifold).
