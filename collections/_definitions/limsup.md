---
title: Limit Superior
term: limit superior
applies_to: sequences and functions
synonyms: [$\limsup$]
levels:
  high-school:
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $(a_n)$ of [real numbers](/dictionary/definitions/real-number).
      The _limit superior_ of $(a_n)$ is

      $$\limsup_{n \to \infty} a_n = \lim_{n \to \infty} \sup_{k \geq n} a_k.$$
    figure:
      widget: limit-superior
      alt: "The terms of a sequence, such as (−1)ⁿ(1 + 1/n), with a line from n on at the supremum of the terms from the nth on, and a line at the limit superior, which is 1. The reader chooses one of six sequences and sets n with a slider: as n grows, the supremum falls, or stays the same, and approaches the limit superior. For the sequence n, the supremum is infinity for every n, so the limit superior is infinity."
  undergraduate:
    context: functions on $\reals^n$
    text: |-
      Consider a [function](/dictionary/definitions/function) $f : \reals^n \to \reals$ and a point $\vect{a} \in \reals^n$.
      The _limit superior_ of $f$ at $\vect{a}$ is

      $$\limsup_{\vect{x} \to \vect{a}} f(\vect{x}) = \lim_{\delta \to 0^+} \, \sup \setdef{f(\vect{x}) \suchthat 0 < \norm{\vect{x} - \vect{a}} < \delta}.$$
  graduate:
    context: functions into complete lattices, along a filter base
    text: |-
      Consider a [function](/dictionary/definitions/function) $f$ from a set $X$ to a [complete lattice](/dictionary/definitions/lattice-order-theory#complete-lattices), such as the extended [real numbers](/dictionary/definitions/real-number) $[-\infty, \infty]$.
      Let $\mathcal{B}$ be a [filter base](/dictionary/definitions/filter-order-theory#filter-bases) on $X$.
      The _limit superior_ of $f$ along $\mathcal{B}$ is

      $$\limsup_{\mathcal{B}} f = \inf_{B \in \mathcal{B}} \, \sup_{x \in B} f(x).$$
properties:
  - |-
    Every sequence of [real numbers](/dictionary/definitions/real-number) has a limit superior in the extended real numbers, even if the sequence has no limit.
  - |-
    The limit superior of a [sequence](/dictionary/definitions/sequence) of [real numbers](/dictionary/definitions/real-number) is the largest value that a subsequence converges or diverges to, allowing $\pm \infty$.
---
### Whether the point itself counts

The limit superior of $f$ at $\vect{a}$ does not depend on $f(\vect{a})$, because $0 < \norm{\vect{x} - \vect{a}}$ leaves out $\vect{x} = \vect{a}$.
Some authors, especially in optimization, include $\vect{x} = \vect{a}$, which can make the limit superior larger.

### Special cases of the general definition

The filter base $\mathcal{B}$ says where the limit is taken:

- **Sequences:** For a sequence $(a_n)$ of [real numbers](/dictionary/definitions/real-number), let $f(n) = a_n$, and let $\mathcal{B}$ be the collection of the tails $\setdef{n, n + 1, n + 2, \dots}$.
  Then, $\limsup_{\mathcal{B}} f = \inf_n \, \sup_{k \geq n} a_k$, which equals $\lim_{n \to \infty} \sup_{k \geq n} a_k$ because $\sup_{k \geq n} a_k$ is nonincreasing in $n$.
- **[Functions at a point](/dictionary/definitions/limsup-function):** For a function $f : \reals^n \to \reals$ and a point $\vect{a} \in \reals^n$, let $\mathcal{B}$ be the collection of the sets $\setdef{\vect{x} \suchthat 0 < \norm{\vect{x} - \vect{a}} < \delta}$ for $\delta > 0$.
  Then, $\limsup_{\mathcal{B}} f = \limsup_{\vect{x} \to \vect{a}} f(\vect{x})$.
- **[Sequences of sets](/dictionary/definitions/limsup-sets):** The [subsets](/dictionary/definitions/subset) of a set, ordered by $\subseteq$, form a [complete lattice](/dictionary/definitions/lattice-order-theory#complete-lattices), so a sequence $(S_n)$ of sets has the limit superior $\bigcap_{n} \bigcup_{k \geq n} S_k$, which is the set of points that belong to infinitely many of the sets $S_n$.
  This set can differ from the [upper limit](/dictionary/definitions/upper-limit-sets), which depends on a [topology](/dictionary/definitions/topology).
