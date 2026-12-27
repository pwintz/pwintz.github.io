---
title: T1 Space
term: T₁
applies_to: topological spaces
synonyms: [Fréchet space (in some texts), accessible space]
levels:
  graduate:
    context: topology
    text: |-
      Consider a topological space $X$.
      The space $X$ is _T₁_ if, for every point $x \in X$, the set $\setdef{x}$ is [closed](/dictionary/definitions/closed-set).
    # TODO: This figure needs workshopping before it is ready to publish. Right now it is not easy to understand.
    # figure:
    #   widget: separation-axioms
    #   aspect: 16 / 9
    #   params:
    #     axiom: t1
    #     choice_label: "Topological Space:"
    #     choices_framed: true
    #     choices:
    #       - label: "Euclidean plane"
    #         description: 'The space $X$ is $\reals^2$ with the standard topology.'
    #         space: plane
    #       - label: "Sierpiński space"
    #         description: 'The space $X$ is $\setdef{0, 1}$, and its open sets are $\emptyset$, $\setdef{1}$, and $\setdef{0, 1}$.'
    #         space: sierpinski
    #   alt: "Two points x and y in the plane, and an open set V that contains y and does not contain x, for every position of x and y. In the Sierpiński space, the points are 0 and 1, and the open sets are the empty set, {1}, and {0, 1}. The reader chooses x: the set {0} is closed, because its complement {1} is open, and the set {1} is not closed, because its complement {0} is not open."
properties:
  - |-
    A space is T₁ if and only if, for every two distinct points, each has a [neighborhood](/dictionary/definitions/neighborhood) that does not contain the other.
---
