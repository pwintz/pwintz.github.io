---
title: Domain of a Function
term: domain
applies_to: functions
levels:
  elementary:
    text: |-
      Think of a function as a machine that takes inputs and gives outputs.
      The _domain_ of the function is the set of inputs that it accepts.
    # If a function machine only accepts [whole numbers](/dictionary/definitions/whole-numbers), then its domain is the whole numbers.
  high-school:
    text: |-
      Consider a function $f$ given by a rule, such as a formula.
      The _domain_ of $f$ is the set of inputs $x$ for which $f(x)$ is defined.
    figure:
      widget: function-plot
      aspect: 4 / 3
      params:
        x: [-4, 4]
        y: [-2.5, 3.5]
        choice_label: '<i>f</i>(<i>x</i>) ='
        choices:
          - label: '√<i>x</i>'
            curves:
              - { f: "sqrt(x)", color: 0, key: 'y = \sqrt{x}' }
              - { f: "0", from: 0, ends: "[ ", color: 2, width: 5, key: '\text{domain: } x \geq 0' }
          - label: '1/<i>x</i>'
            curves:
              - { f: "1/x", color: 0, key: 'y = 1/x' }
              - { f: "0", to: 0, ends: " )", color: 2, width: 5, key: '\text{domain: } x \neq 0' }
              - { f: "0", from: 0, ends: "( ", color: 2, width: 5 }
          - label: '√(4 − <i>x</i>²)'
            curves:
              - { f: "sqrt(4 - x^2)", color: 0, key: 'y = \sqrt{4 - x^2}' }
              - { f: "0", from: -2, to: 2, ends: "[]", color: 2, width: 5, key: '\text{domain: } -2 \leq x \leq 2' }
          - label: '<i>x</i>²'
            curves:
              - { f: "x^2", color: 0, key: 'y = x^2' }
              - { f: "0", color: 2, width: 5, key: '\text{domain: every real number}' }
        probe:
          at: -1.5
          values:
            - { curve: 0, tex: 'f(x)' }
      alt: "The graph of a function f given by a formula, its domain drawn along the x-axis, and an input x that the reader drags along the axis, with f(x) worked out or marked as undefined. The reader chooses the formula: √x, whose domain is the numbers x ≥ 0; 1/x, defined at every x except 0; √(4 − x²), defined for −2 ≤ x ≤ 2; or x², defined at every real number. At x = −1.5, √x is undefined, so −1.5 is not in its domain."
    caveat: >-
      In high school, the domain is usually found as the largest set on which a formula makes sense.
      At higher levels, the domain is chosen as part of the definition of the function, and can be smaller than the set where the formula makes sense.
  undergraduate:
    text: |-
      Consider a function $f : X \to Y$.
      The _domain_ of $f$ is the set $X$.
---
