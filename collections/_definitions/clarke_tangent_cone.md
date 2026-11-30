---
published: false
title: Clarke Tangent Cone
term: Clarke tangent cone
applies_to: sets
synonyms: [circatangent cone, regular tangent cone (in Rockafellar and Wets)]
levels:
  graduate:
    context: set-valued analysis
    text: |-
      Consider a [closed set](/dictionary/definitions/closed-set) $S \subseteq \reals^n$ and a point $x \in S$.
      The _Clarke tangent cone_ $C_S(x)$ is the set of $v$ such that for all [sequences](/dictionary/definitions/sequence) $x_n \to x$ in $S$ and $t_n \downarrow 0$, there exist $v_n \to v$ such that $x_n + t_n v_n \in S$.
properties:
  - |-
    $v \in C_S(x)$ if and only if

    $$\lim_{h \downarrow 0,\ y \to x,\ y \in S} \frac{\operatorname{dist}(y + h v, S)}{h} = 0.$$
  - |-
    $v \in C_S(x)$ if and only if $d_S^{\circ}(x; v) = 0$, where $d_S^{\circ}$ is the [Clarke generalized directional derivative](/dictionary/definitions/clarke-generalized-directional-derivative) of the distance function $d_S(y) = \operatorname{dist}(y, S)$.
  - |-
    $C_S(x)$ is closed and convex.
  - |-
    $C_S(x) \subseteq T_S(x)$, where $T_S(x)$ is the [contingent cone](/dictionary/definitions/contingent-cone), with equality when $S$ is convex.
  - |-
    If $S$ is sleek at $x$ (the map $y \mapsto T_S(y)$ is [lower semicontinuous](/dictionary/definitions/lower-semicontinuous-setvalued) at $x$), then $C_S(x) = T_S(x)$.
---
