---
published: false
title: Contingent Cone
term: contingent cone
applies_to: sets
synonyms: [Bouligand tangent cone, tangent cone (in Rockafellar and Wets)]
levels:
  graduate:
    context: set-valued analysis
    text: |-
      Consider a [closed set](/dictionary/definitions/closed-set) $S \subseteq \reals^n$ and a point $x \in S$.
      The _contingent cone_ $T_S(x)$ is the set of $v$ for which there exist $t_n \downarrow 0$ and $v_n \to v$ such that $x + t_n v_n \in S$.
properties:
  - |-
    $v \in T_S(x)$ if and only if there exist points $x_i \in S$ and numbers $\tau_i > 0$ such that $x_i \to x$, $\tau_i \to 0$, and

    $$v = \lim_{i \to \infty} \frac{x_i - x}{\tau_i}.$$
  - |-
    $v \in T_S(x)$ if and only if

    $$\liminf_{t \downarrow 0} \operatorname{dist}(x + t v, S) / t = 0.$$
  - |-
    $T_S(x)$ is a closed cone, but it need not be convex.
  - |-
    If $S$ is convex, then $T_S(x)$ is the closure of $\setdef{t (y - x) \suchthat y \in S, t \geq 0}$.
  - |-
    If $S = \setdef{y \in \reals^n \suchthat B(y) \leq 0}$ for a function $B$ that is [continuously differentiable](/dictionary/definitions/continuously-differentiable) near $x$, $B(x) = 0$, and $\nabla B(x) \neq 0$, then

    $$T_S(x) = \setdef{v \in \reals^n \suchthat \ip{\nabla B(x)}{v} \leq 0}.$$
  - |-
    If $S \subseteq L$, then $T_S(x) \subseteq T_L(x)$.
  - |-
    The contingent cone of a finite [union](/dictionary/definitions/set-union) is the union of the contingent cones of the sets that contain $x$:

    $$T_{S_1 \cup \cdots \cup S_k}(x) = \bigcup_{i \suchthat x \in S_i} T_{S_i}(x).$$
  - |-
    The contingent cone of an [intersection](/dictionary/definitions/set-intersection) is a [subset](/dictionary/definitions/subset) of the intersection of the contingent cones, and the two can differ:

    $$T_{S_1 \cap S_2}(x) \subseteq T_{S_1}(x) \cap T_{S_2}(x).$$
  - |-
    The contingent cone of a product is a [subset](/dictionary/definitions/subset) of the product of the contingent cones:

    $$T_{S_1 \times S_2}(x_1, x_2) \subseteq T_{S_1}(x_1) \times T_{S_2}(x_2).$$
  - |-
    If the [set-valued map](/dictionary/definitions/set-valued-map) $y \mapsto T_S(y)$ is [lower semicontinuous](/dictionary/definitions/lower-semicontinuous-setvalued) at $x$, then $S$ is called _sleek_ at $x$, and $T_S(x)$ equals the [Clarke tangent cone](/dictionary/definitions/clarke-tangent-cone) $C_S(x)$, so $T_S(x)$ is convex.
---
