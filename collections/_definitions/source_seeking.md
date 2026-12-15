---
published: false
title: Source Seeking
term: source seeking
applies_to: control problems
levels:
  high-school:
    text: |-
      Consider a robot with a sensor for a signal that spreads out from a source and gets weaker farther from the source, such as the smell of a gas leak.
      _Source seeking_ is the problem of steering the robot to the source using only the robot's own measurements of the signal's strength, without knowing where the source is.
  undergraduate:
    context: control theory
    text: |-
      Consider a vehicle with position $\vect{p}(t) \in \reals^n$, and a field $J : \reals^n \to \reals$, such as the concentration of a chemical, with its maximum at a point $\vect{p}^{\ast}$, called the source.
      _Source seeking_ is the control problem of driving $\vect{p}(t)$ to $\vect{p}^{\ast}$ when the controller measures only the value $J(\vect{p}(t))$ of the field at the vehicle's current position, and knows neither $\vect{p}^{\ast}$ nor the [gradient](/dictionary/definitions/gradient) of $J$.
    figure:
      widget: plane
      aspect: 4 / 3
      params:
        x: [-3.2, 3.6]
        y: [-2.4, 2.8]
        grid: false
        shapes:
          - { circle: [1.5, 1, 0.6], color: 6, dash: true }
          - { circle: [1.5, 1, 1.3], color: 6, dash: true }
          - { circle: [1.5, 1, 2.1], color: 6, dash: true }
          - { circle: [1.5, 1, 3.0], color: 6, dash: true }
          - { curve: ["-2.6 + 4.1 t + 0.14 sin(8 pi t) (1 - t)", "-1.8 + 2.8 t - 0.2 sin(8 pi t) (1 - t)"], t: [0, 1], arrow: true }
          - { point: [-2.6, -1.8], label: "p(0)" }
          - { point: [1.5, 1], color: 1, label: "p^{\\ast}" }
      caption: |-
        Level curves of a field $J$ (gray), the source $\vect{p}^{\ast}$ (orange), where $J$ is largest, and the path of a vehicle that seeks the source (blue).
      alt: "Level curves of a field, which are circles around the source, and the winding path of a vehicle from a starting point p(0) to the source p*."
properties:
  - |-
    [Extremum seeking control](/dictionary/definitions/extremum-seeking-control) solves source seeking, with the vehicle's position as the input $\theta$ and the measured field strength as the output $y = J(\theta)$.
  - |-
    Many animals solve source seeking.
    For example, see [a bacterium swimming toward food by sensing the food's concentration](/dictionary/examples/a-bacterium-swimming-toward-food-by-sensing-the-foods-concentration).
---
Source seeking differs from [tracking](/dictionary/definitions/tracking), in which the controller is given the target and can compute its error from it.
In source seeking, the controller is never told where the source is, so it must search: the vehicle moves to find out how the measured strength changes, and so which way the source lies.

When the source moves, the problem is called _seeking_ (or _tracking_) _a moving source_.
