---
published: false
title: Dense vs. Nowhere Dense vs. Meager
kind: family
areas: [topology, analysis]
summary: >
  Density and its opposites describe how a set $A$ is spread through a space such as $\reals$.
  A [dense](/dictionary/definitions/dense-set) set meets every [open interval](/dictionary/definitions/open-interval) (every nonempty [open set](/dictionary/definitions/open-set)), so it is everywhere in the space.
  A [nowhere dense](/dictionary/definitions/nowhere-dense) set is dense in no open interval: every open interval contains a smaller open interval that misses the set.
  A [meager](/dictionary/definitions/meager-set) set, also called a set [of the first category](/dictionary/definitions/first-category-set), is a [countable](/dictionary/definitions/countable) [union](/dictionary/definitions/set-union) of nowhere dense sets, which is small in a weaker sense.
  "Not dense" is much weaker than "nowhere dense": the interval $[0, 1]$ is neither dense nor nowhere dense in $\reals$.
relation:
  - context: 'For subsets of every topological space:'
    relation: 'nowhere dense ⇒ meager'
  - context: 'For subsets of $\reals^n$:'
    relation: 'nowhere dense ⇒ not dense'
terms:
  - dense_set
  - nowhere_dense
  - meager_set
examples_note: >-
  Each row is a subset of $\reals$.
examples:
  - example: closed_unit_interval
  - example: the_cantor_set
  - example: rationals
  - example: reals_minus_rationals_as_a_subset_of_reals
see_also:
  - types_of_set_sparsity
---
## Dense and meager at once

The [rational numbers](/dictionary/definitions/rational-number) are [dense](/dictionary/definitions/dense-set) in $\reals$ and also meager, because they are a [countable](/dictionary/definitions/countable) [union](/dictionary/definitions/set-union) of one-point sets, each of which is [nowhere dense](/dictionary/definitions/nowhere-dense).
So a [meager set](/dictionary/definitions/meager-set) can be dense, but a nowhere dense set cannot be dense in a nonempty [open set](/dictionary/definitions/open-set).

## The Baire category theorem

The Baire category theorem says that a nonempty open [subset](/dictionary/definitions/subset) of a complete [metric space](/dictionary/definitions/metric-space), such as $\reals^n$, is not meager.
So the [complement](/dictionary/definitions/complement-of-set) of a meager subset of $\reals^n$ is dense, and it is called _comeager_ or _residual_.
The [irrational numbers](/dictionary/definitions/irrational-number) are comeager in $\reals$, because their complement, the rational numbers, is meager.
