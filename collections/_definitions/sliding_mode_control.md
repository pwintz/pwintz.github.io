---
published: false
title: Sliding Mode Control
term: sliding mode control
applies_to: control laws
synonyms: [SMC, variable structure control]
levels:
  undergraduate:
    context: nonlinear control
    text: |-
      Consider a control system $\dot{\vect{x}} = f(\vect{x}) + g(\vect{x}) u$ with state $\vect{x} \in \reals^n$ and a scalar input $u$, and a function $\sigma : \reals^n \to \reals$, called the _sliding variable_, such that every solution that stays in the _sliding surface_

      $$S = \setdef{\vect{x} \in \reals^n \suchthat \sigma(\vect{x}) = 0}$$

      converges to the desired [equilibrium](/dictionary/definitions/equilibrium).
      _Sliding mode control_ is a feedback law $u = k(\vect{x})$ that is discontinuous on $S$ and such that, for a constant $\eta > 0$, every solution satisfies the _reaching condition_

      $$\sigma \dot{\sigma} \leq -\eta \abs{\sigma} \quad \text{whenever } \sigma \neq 0.$$

      The reaching condition makes $\sigma$ reach $0$ by the time $\abs{\sigma(\vect{x}(0))} / \eta$, after which the state slides along $S$ to the equilibrium.
properties:
  - |-
    Sliding mode control rejects [bounded](/dictionary/definitions/bounded) _matched_ [disturbances](/dictionary/definitions/disturbance), which enter the system through the same channel as the input.
  - |-
    Because the feedback is discontinuous, solutions in the sliding surface are defined in the sense of Filippov.
  - |-
    Sliding mode control is not a [linear controller](/dictionary/definitions/linear-controller).
---
Sliding mode control was developed in the Soviet Union from the 1950s to the 1970s, by Emelyanov, Utkin, and others (see [Utkin's 1977 survey](https://doi.org/10.1109/TAC.1977.1101446)), as part of the theory of _variable structure systems_, whose feedback switches between different [control laws](/dictionary/definitions/controller).

### Equivalent Control

A common sliding mode controller is $u = u_{\mathrm{eq}}(\vect{x}) - k \operatorname{sgn}(\sigma(\vect{x}))$, where the _equivalent control_ $u_{\mathrm{eq}}$ makes $\dot{\sigma} = 0$ and the constant $k > 0$ drives $\sigma$ toward $0$.

### Matched Disturbances

A matched [disturbance](/dictionary/definitions/disturbance) $d$ enters as in $\dot{\vect{x}} = f(\vect{x}) + g(\vect{x}) (u + d)$.
If $\abs{d} \leq D$ and the switching gain is larger than $D$, then the reaching condition still holds, and the motion along $S$ does not depend on $d$.

### Chattering

In practice, delays and sampling make the input switch at a high but finite rate near $S$ (_chattering_), which can excite unmodeled dynamics and wear out actuators.
Replacing $\operatorname{sgn}(\sigma)$ by a continuous saturation function in a thin _boundary layer_ around $S$ reduces [chattering](/dictionary/definitions/chattering), but then the state only stays near $S$.
