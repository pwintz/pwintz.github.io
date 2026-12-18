---
published: false
title: Positive Limit Point
term: positive limit point
applies_to: solutions of dynamical systems
synonyms: [ω-limit point, omega-limit point]
levels:
  undergraduate:
    text: |-
      Consider a dynamical system $\dot{\vect{x}} = f(\vect{x})$ and a solution $\vect{x}(t)$ that is defined for every $t \geq 0$.
      A point $\vect{p}$ is a _positive limit point_ of $\vect{x}(t)$ if there is a [sequence](/dictionary/definitions/sequence) of times $t_1, t_2, \dots$ such that $t_n \to \infty$ and

      $$\vect{x}(t_n) \to \vect{p}.$$
    figure:
      widget: plane
      aspect: 1 / 1
      params:
        x: [-1.4, 1.4]
        y: [-1.4, 1.4]
        grid: false
        field: ["0.1 x (1 - x^2 - y^2) - y", "0.1 y (1 - x^2 - y^2) + x"]
        shapes:
          - { circle: [0, 0, 1], color: 6, dash: true }
          - { trajectory: [0.3, 0], t: 32 }
          - { point: [0, 0.345], color: 1, label: '\vect{x}(t_1)', label_side: "s" }
          - { point: [0, 0.568], color: 1 }
          - { point: [0, 0.791], color: 1 }
          - { point: [0, 0.924], color: 1 }
          - { point: [0, 1], label: '\vect{p}', label_side: "n" }
      alt: "A solution x(t) that spirals outward toward a circle, and a point p on the circle. At the times t_1, t_2, … at which the solution crosses the segment from the center to p, its points x(t_1), x(t_2), … approach p, so p is a positive limit point of the solution. Every point of the circle is a positive limit point of the solution in the same way."
properties:
  - |-
    The set of all positive limit points of a solution is its _positive limit set_, also called its [ω-limit set](/dictionary/definitions/omega-limit-set).
  - |-
    Every [bounded](/dictionary/definitions/bounded) solution has at least one positive limit point.
  - |-
    If $\vect{x}(t) \to \vect{p}$ as $t \to \infty$, then $\vect{p}$ is the only positive limit point of $\vect{x}(t)$.
  - |-
    Every point of a [periodic orbit](/dictionary/definitions/periodic-orbit) is a positive limit point of the [periodic](/dictionary/definitions/periodic) solution that traces it.
---
A positive limit point need not be a limit of the solution: the solution can return close to $\vect{p}$ again and again without converging to $\vect{p}$.
The word "positive" refers to time going forward, $t_n \to +\infty$.
A _negative limit point_, or α-limit point, is defined the same way with $t_n \to -\infty$.
