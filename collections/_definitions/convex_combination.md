---
title: Convex Combination
term: convex combination
applies_to: vectors
levels:
  undergraduate:
    context: vector spaces
    text: |-
      Consider [vectors](/dictionary/definitions/vector) $\vect{x}_1, \dots, \vect{x}_k$ in a real [vector space](/dictionary/definitions/vector-space) $V$.
      A _convex combination_ of $\vect{x}_1, \dots, \vect{x}_k$ is a vector of the form

      $$\theta_1 \vect{x}_1 + \theta_2 \vect{x}_2 + \cdots + \theta_k \vect{x}_k,$$

      where $\theta_1, \dots, \theta_k$ are [real numbers](/dictionary/definitions/real-number) such that $\theta_i \geq 0$ for every $i$ and $\theta_1 + \cdots + \theta_k = 1$.
    # TODO (Claude): ut the controls above the graph. Put the calculated equations below it. The sum of the thetas exceeds the box.
    figure:
      widget: convex-combination
      params:
        points: [[0, 0], [2, 4], [5, 1]]
        theta: [0.25, 0.25, 0.5]
      alt: "Three vectors x1 = (0, 0), x2 = (2, 4), and x3 = (5, 1) in the plane, and their convex combination y = θ1 x1 + θ2 x2 + θ3 x3, where the weights θ1, θ2, and θ3 are nonnegative and add up to 1. The reader sets the weights with sliders, drags y within the triangle of all convex combinations of the three vectors, or drags the vectors."
properties:
  - |-
    A convex combination is a [linear combination](/dictionary/definitions/linear-combination) whose coefficients are nonnegative and add up to $1$.
  - |-
    The convex combinations of two points $\vect{x}$ and $\vect{y}$ are the points $\theta \vect{x} + (1 - \theta) \vect{y}$ with $0 \leq \theta \leq 1$, which form the [line segment](/dictionary/definitions/line-segment) between $\vect{x}$ and $\vect{y}$.
  - |-
    A set is [convex](/dictionary/definitions/convex-set) if and only if it contains every convex combination of its points.
  - |-
    The set of all convex combinations of points of a set $S$ is the [convex hull](/dictionary/definitions/convex-hull) of $S$.
---
