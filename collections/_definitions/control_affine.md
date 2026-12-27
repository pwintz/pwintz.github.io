---
title: Control-Affine System
term: control-affine
applies_to: control systems
synonyms: [input-affine, affine in the control]
levels:
  undergraduate:
    text: |-
      Consider a system $\dot{x} = F(x, u)$ with [state](/dictionary/definitions/state-control-system) $x$ and [input](/dictionary/definitions/input-control-system) $u$.
      The system is _control-affine_ if it depends [affinely](/dictionary/definitions/affine-function) on the input, but possibly [nonlinearly](/dictionary/definitions/linear-map) on the state:

      $$\dot{x} = f(x) + g(x) u.$$

  # TODO (Claude): Create a figure that shows the control input in the left plot with a draggable value for "u" and then shows the resulting vector field in the right plot with the current velocity shown based on the users selected u value.
---
