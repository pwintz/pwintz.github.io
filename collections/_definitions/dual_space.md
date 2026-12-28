---
published: false
title: Dual Space
term: dual space
applies_to: vector spaces
synonyms: ['$V^{\ast}$', algebraic dual space]
levels:
  undergraduate:
    text: |-
      Consider a [vector space](/dictionary/definitions/vector-space) $V$ over a [field](/dictionary/definitions/field) $F$.
      The _dual space_ of $V$ is the set of [linear maps](/dictionary/definitions/linear-map) from $V$ to $F$:

      $$V^{\ast} = \setdef{\alpha : V \to F \suchthat \alpha \text{ is linear}}.$$

      The dual space $V^{\ast}$ is a vector space over $F$, where sums and multiples are defined such that, for all $\alpha$ and $\beta$ in $V^{\ast}$, each $c$ in $F$, and each $\vect{v}$ in $V$,

      $$(\alpha + \beta)(\vect{v}) = \alpha(\vect{v}) + \beta(\vect{v}) \quad \text{and} \quad (c \alpha)(\vect{v}) = c \, \alpha(\vect{v}).$$
properties:
  - |-
    Each element of the dual space $V^{\ast}$ is a [covector](/dictionary/definitions/covector) on $V$.
  - |-
    If $V$ has finite [dimension](/dictionary/definitions/dimension-vector-space), then $V^{\ast}$ has the same dimension as $V$.
---
### Dual Vectors as Row Vectors

Each [linear map](/dictionary/definitions/linear-map) $\alpha : \reals^n \to \reals$ is written

$$\alpha(\vect{v}) = a_1 v_1 + \dots + a_n v_n$$

for exactly one list of numbers $a_1, \dots, a_n$.
Thus, the elements of $(\reals^n)^{\ast}$ are often written as row vectors with $n$ entries, which act on column vectors by [matrix](/dictionary/definitions/matrix) multiplication.
See [this example](/dictionary/examples/the-row-vector-begin-bmatrix-1-2-3-end-bmatrix).

### Dual Bases

Consider a [basis](/dictionary/definitions/vector-basis) $\vect{b}_1, \dots, \vect{b}_n$ of $V$.
The _dual basis_ is the basis $\beta_1, \dots, \beta_n$ of $V^{\ast}$ such that, for all $i$ and $j$,

$$\beta_i(\vect{b}_j) = \begin{cases} 1 & \text{if } i = j, \\ 0 & \text{if } i \neq j. \end{cases}$$

The [covector](/dictionary/definitions/covector) $\beta_i$ gives the $i$th coordinate of a vector: if $\vect{v} = c_1 \vect{b}_1 + \dots + c_n \vect{b}_n$, then $\beta_i(\vect{v}) = c_i$.

### The Double Dual

The _double dual_ $V^{\ast\ast}$ is the dual space of $V^{\ast}$.
Each vector $\vect{v}$ in $V$ defines an element of $V^{\ast\ast}$, the linear map $\alpha \mapsto \alpha(\vect{v})$.
If $V$ has finite dimension, then every element of $V^{\ast\ast}$ is defined by exactly one vector in this way, so $V$ and $V^{\ast\ast}$ are [isomorphic](/dictionary/definitions/isomorphic).

### Continuous Dual Spaces

In functional analysis, the "dual space" of a [normed vector space](/dictionary/definitions/normed-space) $V$ usually means the _continuous dual space_ $V^{\prime}$, which contains only the [continuous](/dictionary/definitions/continuous) linear maps from $V$ to its scalars.
The set $V^{\ast}$ of all linear maps is then called the _algebraic dual space_.
Some texts write $V^{\ast}$ for the continuous dual space.

If $V$ has finite dimension, then every linear map from $V$ to its scalars is continuous, so $V^{\prime} = V^{\ast}$.
If $V$ has infinite dimension, then some linear maps from $V$ to its scalars are not continuous, so $V^{\prime}$ is a [proper subset](/dictionary/definitions/proper-subset) of $V^{\ast}$.
