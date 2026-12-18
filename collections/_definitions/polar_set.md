---
published: false
title: Polar Set
term: polar set
applies_to: subsets of inner product spaces
synonyms: [polar, '$S^{\circ}$']
levels:
  undergraduate:
    text: |-
      Consider a set $S \subseteq \reals^n$.
      The _polar set_ of $S$ is the set

      $$S^{\circ} = \setdef{\vect{y} \in \reals^n \suchthat \ip{\vect{x}}{\vect{y}} \leq 1 \text{ for every } \vect{x} \in S}.$$
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-1.8, 1.8]
        y: [-1.8, 1.8]
        drag_hint: Drag the corners of S
        drag_within: [[-1.75, -1.75], [1.75, -1.75], [1.75, 1.2], [1.15, 1.2], [1.15, 1.75], [-1.75, 1.75]]
        shapes:
          - { polygon: [a, b, c, d], key: 'S' }
          - { hull: [a, b, c, d], kind: polar, color: 1, key: 'S^{\circ}' }
          - { point: [1, 1], name: a, drag: true }
          - { point: [-1, 1], name: b, drag: true }
          - { point: [-1, -1], name: c, drag: true }
          - { point: [1, -1], name: d, drag: true }
      alt: "A four-sided set S, whose corners the reader can drag, and its polar set S°, the points y such that ⟨x, y⟩ ≤ 1 for every x in S. At the start, S is the square with the corners (±1, ±1), and S° is the diamond with the corners (±1, 0) and (0, ±1), inside the square. Moving a corner of S outward shrinks S°, and S° is unbounded when the origin is not in the interior of the convex hull of S."
properties:
  - |-
    The polar set of every set is [closed](/dictionary/definitions/closed-set), [convex](/dictionary/definitions/convex-set), and contains $\vect{0}$.
  - |-
    If $S_1 \subseteq S_2$, then $S_2^{\circ} \subseteq S_1^{\circ}$.
  - |-
    The bipolar theorem: $S^{\circ \circ}$ is the closure of the [convex hull](/dictionary/definitions/convex-hull) of $S \cup \setdef{\vect{0}}$.
  - |-
    If $K$ is a [cone](/dictionary/definitions/cone), then its polar set is the cone

    $$K^{\circ} = \setdef{\vect{y} \suchthat \ip{\vect{x}}{\vect{y}} \leq 0 \text{ for every } \vect{x} \in K},$$

    which is the negative of the [dual cone](/dictionary/definitions/dual-cone) of $K$.
  - |-
    The polar set of the closed unit [ball](/dictionary/definitions/ball) of a [norm](/dictionary/definitions/norm) is the closed unit ball of the dual norm.
---
### The polar cone

For a [cone](/dictionary/definitions/cone) $K$, the condition $\ip{\vect{x}}{\vect{y}} \leq 1$ for every $\vect{x} \in K$ [forces](/dictionary/definitions/force) $\ip{\vect{x}}{\vect{y}} \leq 0$, because $K$ contains $t \vect{x}$ for every $t \geq 0$.
So the polar of a cone, called its _polar cone_, is given by the inequality $\ip{\vect{x}}{\vect{y}} \leq 0$.
Many authors define the polar cone directly by this inequality.
For a [convex set](/dictionary/definitions/convex-set) $C$, the polar cone of the [tangent cone](/dictionary/definitions/contingent-cone) at a point is the [normal cone](/dictionary/definitions/normal-cone) at that point.

### Notation

The polar set is written $S^{\circ}$, $S^{o}$, or $S^{\ast}$.
The notation $S^{\ast}$ is also used for the [dual cone](/dictionary/definitions/dual-cone), whose inequality points the other way, so check which set an author means.
