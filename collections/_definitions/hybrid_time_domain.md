---
published: false
title: Hybrid Time Domain
term: hybrid time domain
applies_to: solutions of hybrid systems
synonyms: [htd]
levels:
  graduate:
    context: "the framework of Goebel, Sanfelice, and Teel"
    # TODO: Revise based on Ricardo's recent revision to the definition of a hybrid time domain.
    text: |-
      A _compact hybrid time domain_ is a set $E \subset [0, \infty) \times \setdef{0, 1, 2, \dots}$ of the form

      $$E = \bigcup_{j = 0}^{J - 1} \bigl([t_j, t_{j + 1}] \times \setdef{j}\bigr)$$

      for some finite sequence of times $0 = t_0 \leq t_1 \leq t_2 \leq \cdots \leq t_J$.
      A _hybrid time domain_ is a set $E \subset [0, \infty) \times \setdef{0, 1, 2, \dots}$ such that, for every $(T, J) \in E$, the set

      $$E \cap \bigl([0, T] \times \setdef{0, 1, \dots, J}\bigr)$$

      is a [compact](/dictionary/definitions/compact) hybrid time domain.
      In a point $(t, j)$ of a hybrid time domain, $t$ is the ordinary time, and $j$ is the number of jumps so far.
    figure:
      widget: function-plot
      params:
        var: t
        y_var: j
        x: [-0.4, 4.6]
        y: [-0.5, 3.7]
        curves:
          - { f: "0", from: 0, to: 1, ends: "[]" }
          - { f: "1", from: 1, to: 2.5, ends: "[]", same: true }
          - { f: "3", from: 2.5, to: 4.6, ends: "[ ", same: true }
        points:
          - { at: [2.5, 2] }
        segments:
          - { from: [1, 0], to: [1, 1], color: 7, dash: true }
          - { from: [2.5, 1], to: [2.5, 2], color: 7, dash: true }
          - { from: [2.5, 2], to: [2.5, 3], color: 7, dash: true }
      caption: |-
        The hybrid time domain $E = \bigl([0, 1] \times \setdef{0}\bigr) \cup \bigl([1, 2.5] \times \setdef{1}\bigr) \cup \bigl(\setdef{2.5} \times \setdef{2}\bigr) \cup \bigl([2.5, \infty) \times \setdef{3}\bigr)$, with dashed segments at the jumps.
      alt: "A hybrid time domain: the times from 0 to 1 with no jumps, the times from 1 to 2.5 after one jump, the single time 2.5 after two jumps, and every time from 2.5 on after three jumps."
properties:
  - |-
    Every hybrid time domain $E$ is the [union](/dictionary/definitions/set-union) of the sets $I^j \times \setdef{j}$, where

    $$I^j = \setdef{t \suchthat (t, j) \in E}.$$

    Each nonempty $I^j$ is an interval $[t_j, t_{j + 1}]$ that starts where the previous one ends, except that the last one, if there is a last one, can also be of the form $[t_j, T)$ with $T$ finite, or $[t_j, \infty)$.
  - |-
    Several jumps can happen at the same ordinary time: if $t_j = t_{j + 1}$, then $I^j$ is the single point $t_j$.
  - |-
    If $(t, j)$ and $(t^{\prime}, j^{\prime})$ are points of a hybrid time domain and $j < j^{\prime}$, then $t \leq t^{\prime}$.
    So the points of a hybrid time domain are [totally ordered](/dictionary/definitions/ordered-set) by setting $(t, j) \preceq (t^{\prime}, j^{\prime})$ if $t \leq t^{\prime}$ and $j \leq j^{\prime}$.
  - |-
    The domain of every [hybrid arc](/dictionary/definitions/hybrid-arc), and so of every [solution of a hybrid system](/dictionary/definitions/solution-hybrid-system), is a hybrid time domain.
---
### Related terms

For a hybrid time domain $E$:

- a point $(t, j) \in E$ is a _jump time_ if $(t, j + 1) \in E$,
- if $I^j$ contains at least two points, then $I^j \times \setdef{j}$ is an _interval of flow_, and
- the _length_ of $E$ is

  $$\operatorname{length}(E) = \sup_t E + \sup_j E,$$

  where $\sup_t E = \sup \setdef{t \suchthat (t, j) \in E}$ and $\sup_j E = \sup \setdef{j \suchthat (t, j) \in E}$.

The length adds a time to a number of jumps, which have different units, but the length is used only to tell whether a domain is [bounded](/dictionary/definitions/bounded) and to compare domains as their lengths go to $0$ or to $\infty$.

### Terminology

Hybrid time domains and the notation $(t, j)$ are from Goebel, Sanfelice, and Teel, _Hybrid Dynamical Systems_ (2012).
In papers on [hybrid systems](/dictionary/definitions/hybrid-system), "htd" abbreviates "hybrid time domain."
