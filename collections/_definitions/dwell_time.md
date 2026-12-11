---
published: false
title: Dwell Time
term: dwell time
applies_to: switching signals
levels:
  graduate:
    text: |-
      Consider a [switched system](/dictionary/definitions/switched-system) $\dot{\vect{x}} = f_{\sigma(t)}(\vect{x})$ whose switching signal $\sigma$ switches at the times $t_1 < t_2 < \cdots$.
      The switching signal has _dwell time_ $\delta_D > 0$ if consecutive switching times are at least $\delta_D$ apart:

      $$t_{i + 1} - t_i \geq \delta_D \quad \text{for every } i.$$
properties:
  - |-
    If every subsystem $\dot{\vect{x}} = A_p \vect{x}$ of a linear [switched system](/dictionary/definitions/switched-system) is [Hurwitz](/dictionary/definitions/hurwitz-matrix), then the switched system is [exponentially stable](/dictionary/definitions/exponentially-stable) for every switching signal with a long enough dwell time.
    If $\norm{e^{A_p t}} \leq c e^{-\lambda t}$ for every $p$ and every $t \geq 0$, then every dwell time $\delta_D > \ln(c)/\lambda$ is long enough.
  - |-
    A switching signal with a dwell time switches finitely many times in every [bounded](/dictionary/definitions/bounded) interval of time, so it has no [Zeno](/dictionary/definitions/zeno-solution) behavior.
  - |-
    A switching signal has _average dwell time_ $\tau_a > 0$ if there is a number $N_0$ such that the number $N(s, t)$ of switches in every interval $(s, t)$ satisfies

    $$N(s, t) \leq N_0 + \frac{t - s}{\tau_a}.$$

    Average dwell time allows occasional bursts of fast switching (Hespanha and Morse, 1999).
  - |-
    A switching signal has _persistent dwell time_ $\delta_D$ with the _period of persistence_ $T > 0$ if it has infinitely many intervals of length at least $\delta_D$ without switches, and consecutive such intervals are separated by at most $T$.
  - |-
    In a [hybrid system](/dictionary/definitions/hybrid-system), a dwell time is enforced by a timer $\tau$ with $\dot{\tau} = 1$ that is reset to $0$ at each switch, where switches are allowed only when $\tau \geq \delta_D$.
---
The symbol $\delta_D$ is used here; other books use $\tau_D$ or $\tau_d$.
