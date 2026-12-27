---
published: false
title: Coarsest Topology
term: coarsest topology
applies_to: collections of topologies on a set
synonyms: [smallest topology, weakest topology]
levels:
  undergraduate:
    context: topological spaces
    text: |-
      Consider a set $X$ and a collection $\mathcal{C}$ of [topologies](/dictionary/definitions/topology) on $X$, such as all of the topologies on $X$ that satisfy some condition.
      A topology $\mathcal{T}$ in $\mathcal{C}$ is the _coarsest topology_ in $\mathcal{C}$ if $\mathcal{T}$ is a [subset](/dictionary/definitions/subset) of every topology in $\mathcal{C}$:

      $$\mathcal{T} \subseteq \mathcal{S} \quad \text{for all } \mathcal{S} \in \mathcal{C}.$$

      That is, every set that is [open](/dictionary/definitions/open-set) in $\mathcal{T}$ is open in every topology in $\mathcal{C}$.
properties:
  - |-
    A collection of [topologies](/dictionary/definitions/topology) has at most one coarsest topology.
  - |-
    The coarsest of all of the [topologies](/dictionary/definitions/topology) on $X$ is $\setdef{\emptyset, X}$.
  - |-
    For every collection $\mathcal{A}$ of [subsets](/dictionary/definitions/subset) of $X$, there is a coarsest topology on $X$ that contains $\mathcal{A}$.
---
For two [topologies](/dictionary/definitions/topology) $\mathcal{T}$ and $\mathcal{S}$ on the same set, $\mathcal{T}$ is _coarser_ than $\mathcal{S}$, and $\mathcal{S}$ is _finer_ than $\mathcal{T}$, if $\mathcal{T} \subseteq \mathcal{S}$.
The _finest topology_ in a collection is the topology that contains every topology in the collection.
The finest of all of the topologies on $X$ is the collection of all [subsets](/dictionary/definitions/subset) of $X$.

Some authors write "weaker" for "coarser" and "stronger" for "finer," but other authors use "weaker" and "stronger" the other way around.

### Existence

A collection of topologies might have no coarsest topology.
For example, neither of the topologies $\setdef{\emptyset, \setdef{0}, \setdef{0, 1}}$ and $\setdef{\emptyset, \setdef{1}, \setdef{0, 1}}$ on $\setdef{0, 1}$ is a subset of the other, so the collection of these two topologies has no coarsest topology.

The [intersection](/dictionary/definitions/set-intersection) of the topologies in a nonempty collection $\mathcal{C}$ is a topology.
If the intersection is in $\mathcal{C}$, then the intersection is the coarsest topology in $\mathcal{C}$; otherwise, $\mathcal{C}$ has no coarsest topology.

### Topologies that make functions continuous

Many topologies are defined as the coarsest topology such that some given functions are [continuous](/dictionary/definitions/continuous).
For example, the [subspace topology](/dictionary/definitions/subspace-topology) on a subset $A$ of a [topological space](/dictionary/definitions/topological-space) is the coarsest topology on $A$ such that the [inclusion map](/dictionary/definitions/inclusion-map) is continuous.
Such a topology has only the [open sets](/dictionary/definitions/open-set) that continuity requires.
