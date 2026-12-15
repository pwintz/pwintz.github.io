---
title: Reconstructible System
term: reconstructible
applies_to: control systems
synonyms: [constructible]
background: |-
  A [controller](/dictionary/definitions/controller) that steers a system often needs to know the system's current [state](/dictionary/definitions/state-control-system), but for most systems, sensors measure only some values, which are the system's [output](/dictionary/definitions/output-control-system).
  A system is [observable](/dictionary/definitions/observable) if its initial state can be found from the input and output that come after it, but a controller needs only the current state, which can sometimes be found even when the initial state cannot.
  For the sake of controlling a system, a weaker condition is sufficient: We need the system to be reconstructible, which only requires that the current state can be found from recordings of the past input and output.

levels:
  undergraduate:
    text: |-
      Consider a system with state, input, and output, observed up to the present time.
      The system is _reconstructible_ if its current state is uniquely determined by its past input and output over some finite time interval.
properties:
  - |-
    For continuous-time linear systems, reconstructibility and observability are equivalent.
  - |-
    For $x_{k+1} = A x_k + B u_k$, $y_k = C x_k$, observability implies reconstructibility.
    The converse fails when $A$ is [singular](/dictionary/definitions/singular-matrix): if $A = 0$, the current state is always $0$ after one step, even if nothing can be learned about the initial state.
---
