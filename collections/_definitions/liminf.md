---
title: Limit Inferior
term: limit inferior
applies_to: sequences and functions
synonyms: [$\liminf$]
levels:
  high-school:
    text: |-
      Consider a [sequence](/dictionary/definitions/sequence) $(a_n)$ of [real numbers](/dictionary/definitions/real-number).
      The _limit inferior_ of $(a_n)$ is

      $$\liminf_{n \to \infty} a_n = \lim_{n \to \infty} \inf_{k \geq n} a_k.$$
    figure:
      widget: limit-inferior
      alt: "The terms of a sequence, such as (−1)ⁿ(1 + 1/n), with a line from n on at the infimum of the terms from the nth on, and a line at the limit inferior, which is −1. The reader chooses one of five sequences and sets n with a slider: as n grows, the infimum rises, or stays the same, and approaches the limit inferior. For the sequence n, the infimum grows without bound, so the limit inferior is infinity."
  undergraduate:
    context: functions on $\reals^n$
    text: |-
      Consider a [function](/dictionary/definitions/function) $f : \reals^n \to \reals$ and a point $\vect{a} \in \reals^n$.
      The _limit inferior_ of $f$ at $\vect{a}$ is

      $$\liminf_{\vect{x} \to \vect{a}} f(\vect{x}) = \lim_{\delta \to 0^+} \, \inf \setdef{f(\vect{x}) \suchthat 0 < \norm{\vect{x} - \vect{a}} < \delta}.$$
  graduate:
    context: functions into complete lattices, along a filter base
    text: |-
      Consider a [function](/dictionary/definitions/function) $f$ from a set $X$ to a [complete lattice](/dictionary/definitions/lattice-order-theory#complete-lattices), such as the extended [real numbers](/dictionary/definitions/real-number) $[-\infty, \infty]$.
      Let $\mathcal{B}$ be a [filter base](/dictionary/definitions/filter-order-theory#filter-bases) on $X$.
      The _limit inferior_ of $f$ along $\mathcal{B}$ is

      $$\liminf_{\mathcal{B}} f = \sup_{B \in \mathcal{B}} \, \inf_{x \in B} f(x).$$
properties:
  - |-
    The limit inferior is at most the [limit superior](/dictionary/definitions/limsup), and a [sequence](/dictionary/definitions/sequence) converges exactly when they are equal and finite.
  - |-
    The limit inferior of a [sequence](/dictionary/definitions/sequence) of [real numbers](/dictionary/definitions/real-number) is the smallest value that a subsequence converges or diverges to, allowing $\pm \infty$.
---
### Whether the point itself counts

The limit inferior of $f$ at $\vect{a}$ does not depend on $f(\vect{a})$, because $0 < \norm{\vect{x} - \vect{a}}$ leaves out $\vect{x} = \vect{a}$.
Some authors, especially in optimization, include $\vect{x} = \vect{a}$, which can make the limit inferior smaller.

### Special cases of the general definition

The filter base $\mathcal{B}$ says where the limit is taken:

- **Sequences:** For a sequence $(a_n)$ of [real numbers](/dictionary/definitions/real-number), let $f(n) = a_n$, and let $\mathcal{B}$ be the collection of the tails $\setdef{n, n + 1, n + 2, \dots}$.
  Then, $\liminf_{\mathcal{B}} f = \sup_n \, \inf_{k \geq n} a_k$, which equals $\lim_{n \to \infty} \inf_{k \geq n} a_k$ because $\inf_{k \geq n} a_k$ is nondecreasing in $n$.
- **[Functions at a point](/dictionary/definitions/liminf-function):** For a function $f : \reals^n \to \reals$ and a point $\vect{a} \in \reals^n$, let $\mathcal{B}$ be the collection of the sets $\setdef{\vect{x} \suchthat 0 < \norm{\vect{x} - \vect{a}} < \delta}$ for $\delta > 0$.
  Then, $\liminf_{\mathcal{B}} f = \liminf_{\vect{x} \to \vect{a}} f(\vect{x})$.
- **[Sequences of sets](/dictionary/definitions/liminf-sets):** The [subsets](/dictionary/definitions/subset) of a set, ordered by $\subseteq$, form a [complete lattice](/dictionary/definitions/lattice-order-theory#complete-lattices), so a sequence $(S_n)$ of sets has the limit inferior $\bigcup_{n} \bigcap_{k \geq n} S_k$, which is the set of points that belong to $S_n$ for every $n$ large enough.
  This set can differ from the [lower limit](/dictionary/definitions/lower-limit-sets), which depends on a [topology](/dictionary/definitions/topology).
