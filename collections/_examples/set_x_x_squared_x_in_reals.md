---
title: 'The parabola $\setdef{(x, x^2) \suchthat x \in \reals}$'
level: high-school
figure:
  widget: function-plot
  aspect: 1 / 1
  params:
    equal: true
    x: [-2, 2]
    y: [-0.4, 3.6]
    curves:
      - {"f": "x^2"}
  caption: |-
    The set $\setdef{(x, x^2) \suchthat x \in \reals}$.
  alt: "The graph of y = x squared, a parabola with its minimum at the origin."
is: [
  graph_of_function,
  curve
]
is_not: [
  # function,
  graph_network,
  graph_chart
]
why:
  # This is actually a formal way to define a function f := {(x, y) | y = f(x)} = {(x, y) | y = x^2}
  # function: >-
  #   $\setdef{(x, x^2) \suchthat x \in \reals}$ is not a function itself, because it is a set of points, not a rule.
  graph_chart: >-
    The set $\setdef{(x, x^2) \suchthat x \in \reals}$ is not a chart, because the set is a set of points, not a picture; the set is the graph of the function $x \mapsto x^2$.
  graph_of_function: >-
    $\setdef{(x, x^2) \suchthat x \in \reals}$ is the graph of the function $x \mapsto x^2$, because it is the set of its input-output pairs.
  curve: >-
    $\setdef{(x, x^2) \suchthat x \in \reals}$ is a curve, the parabola, because it is a one-dimensional set in the plane.
  graph_network: >-
    The set $\setdef{(x, x^2) \suchthat x \in \reals}$ is not a graph in the sense of a network, because the set has no vertices and edges: the set is the graph of the function $x \mapsto x^2$.
---
