---
published: false
title: Compensator
term: compensator
applies_to: feedback control systems
levels:
  undergraduate:
    text: |-
      Consider a [feedback](/dictionary/definitions/feedback) loop around a plant.
      A _compensator_ is a dynamic system that is added to the loop, usually in [series](/dictionary/definitions/series-connection) with the plant, and whose [transfer function](/dictionary/definitions/transfer-function) is chosen to change the [closed loop](/dictionary/definitions/closed-loop)'s [stability](/dictionary/definitions/asymptotically-stable), its transient response, or its [steady-state error](/dictionary/definitions/steady-state-error).
    figure:
      widget: diagram
      aspect: 5 / 2
      params:
        choice_label: 'The compensator is'
        choices:
          - label: In series with the plant
            nodes:
              - { id: r, text: r, x: 0, y: 0, shape: text }
              - { id: sum, text: "", x: 1, y: 0, shape: circle }
              - { id: c, text: "compensator", x: 2.5, y: 0 }
              - { id: p, text: "plant", x: 4.3, y: 0 }
              - { id: y, text: y, x: 5.7, y: 0, shape: text }
            edges:
              - { from: r, to: sum, head: "+" }
              - { from: sum, to: c }
              - { from: c, to: p }
              - { from: p, to: y }
              - { from: p, to: sum, via: [[5.1, 0], [5.1, 1], [1, 1]], head: "−" }
          - label: In the feedback path
            nodes:
              - { id: r, text: r, x: 0, y: 0, shape: text }
              - { id: sum, text: "", x: 1, y: 0, shape: circle }
              - { id: p, text: "plant", x: 3.1, y: 0 }
              - { id: y, text: y, x: 5.7, y: 0, shape: text }
              - { id: c, text: "compensator", x: 3.1, y: 1 }
            edges:
              - { from: r, to: sum, head: "+" }
              - { from: sum, to: p }
              - { from: p, to: y }
              - { from: p, to: c, via: [[5.1, 0], [5.1, 1]] }
              - { from: c, to: sum, via: [[1, 1]], head: "−" }
      alt: "A feedback loop around a plant with a compensator, whose place the reader chooses. In series with the plant: the reference r minus the output y enters the compensator, whose output drives the plant, whose output is y. In the feedback path: the output y of the plant passes through the compensator, whose output is subtracted from r at the input of the plant."
  graduate:
    context: state-space design
    text: |-
      Consider a [linear](/dictionary/definitions/linear-system) plant $\dot{\vect{x}} = A \vect{x} + B \vect{u}$ with the [measured output](/dictionary/definitions/output-control-system) $\vect{y} = C \vect{x}$.
      A _compensator_ for the plant is the combination of an [observer](/dictionary/definitions/observer), which estimates the state $\hat{\vect{x}}$ from $\vect{y}$ and $\vect{u}$, and a [state feedback](/dictionary/definitions/state-feedback) law $\vect{u} = -K \hat{\vect{x}}$, which together form a dynamic [output feedback](/dictionary/definitions/output-feedback) [controller](/dictionary/definitions/controller) from $\vect{y}$ to $\vect{u}$.
properties:
  - |-
    Every compensator is a [controller](/dictionary/definitions/controller).
  - |-
    By the [separation principle](/dictionary/definitions/separation-principle), the [closed-loop](/dictionary/definitions/closed-loop) poles of an observer-based compensator are the [eigenvalues](/dictionary/definitions/eigenvalue) of $A - B K$ together with the eigenvalues of the observer's error dynamics.
---
### Kinds of compensators

[Lead compensators](/dictionary/definitions/lead-compensator) add [phase](/dictionary/definitions/phase-wave) near the crossover [frequency](/dictionary/definitions/frequency-oscillation) to improve the [phase margin](/dictionary/definitions/phase-margin) and speed up the response, [lag compensators](/dictionary/definitions/lag-compensator) raise the gain at low frequencies to reduce the [steady-state error](/dictionary/definitions/steady-state-error), and lead–lag compensators do both.
A [PID controller](/dictionary/definitions/pid-control) is also a compensator.

### Compensator vs. controller

"Compensator" emphasizes that the added dynamics compensate for an unwanted property of the plant, such as too little phase margin.
"[Controller](/dictionary/definitions/controller)" is the more general word, which also covers static gains, logic, and nonlinear feedback laws.
In classical control texts, the two words are often used interchangeably for the block $C(s)$ in the loop.
