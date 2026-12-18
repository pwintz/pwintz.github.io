---
published: false
title: Trapping Region
term: trapping region
applies_to: sets and dynamical systems
synonyms: [trapping set]
levels:
  undergraduate:
    text: |-
      Consider a dynamical system $\dot{\vect{x}} = f(\vect{x})$ on $\reals^n$.
      A _trapping region_ of the system is a [closed](/dictionary/definitions/closed-set), [bounded](/dictionary/definitions/bounded) set $D$ such that, at every point of the [boundary](/dictionary/definitions/boundary) of $D$, the vector $f(\vect{x})$ points into the [interior](/dictionary/definitions/interior) of $D$.
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-2, 2]
        y: [-2, 2]
        grid: false
        field: ["-0.5 x - y", "x - 0.5 y"]
        drag_hint: Drag the start of the solution
        shapes:
          - { disk: [0, 0, 1.5], name: D, label: 'D', label_at: [-1.15, 1.15], label_side: "nw" }
          - { trajectory: start, t: 10, color: 1 }
          - { point: [1.5, 0], name: start, drag: true, within: D, color: 1 }
      alt: "The vector field of a system whose solutions spiral in toward the origin, and a disk D around the origin that is a trapping region: at every point of the boundary of D, the field points into D, and a solution that starts in D spirals inward without leaving D. At first, the solution starts on the boundary of D, and the reader can drag its start within D."
  graduate:
    text: |-
      Consider a dynamical system with the flow $\varphi_t$ on $\reals^n$.
      A _trapping region_ of the system is a [compact](/dictionary/definitions/compact) set $D$ such that, for every time $t > 0$,

      $$\varphi_t(D) \subset \operatorname{int} D.$$
properties:
  - |-
    Every trapping region is [forward invariant](/dictionary/definitions/forward-invariant).
  - |-
    If $D$ is a trapping region, then the [omega-limit set](/dictionary/definitions/omega-limit-set) of every point of $D$ is a nonempty [subset](/dictionary/definitions/subset) of $D$.
  - |-
    If $D$ is a trapping region, then the set $\bigcap_{t \geq 0} \varphi_t(D)$ is a nonempty, [compact](/dictionary/definitions/compact), [attracting](/dictionary/definitions/attractive) set.
  - |-
    The Poincaré–Bendixson theorem: a trapping region in the plane that contains no [equilibrium](/dictionary/definitions/equilibrium) contains a [periodic orbit](/dictionary/definitions/periodic-orbit).
---
### Checking a trapping region

To check that a set $D$ with a smooth boundary is a trapping region, compute the outward [normal vector](/dictionary/definitions/normal-vector) $\vect{n}(\vect{x})$ at each point $\vect{x}$ of the boundary and check that

$$\ip{f(\vect{x})}{\vect{n}(\vect{x})} < 0.$$

If $D = \setdef{\vect{x} \suchthat V(\vect{x}) \leq c}$ is a [sublevel set](/dictionary/definitions/sublevel-set) of a function $V$, the check becomes $\ip{\nabla V(\vect{x})}{f(\vect{x})} < 0$ wherever $V(\vect{x}) = c$.

### Terminology

Some authors require only that no solution leaves $D$, which is [forward invariance](/dictionary/definitions/forward-invariant) of a [compact](/dictionary/definitions/compact) set.
The strict condition, with $f$ pointing strictly inward, makes a trapping region robust: small changes of $f$ leave it a trapping region.
