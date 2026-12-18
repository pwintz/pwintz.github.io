---
published: false
title: '$\reals \setdiff \rationals$, as a subset of $\reals$'
level: undergraduate
is: [
  dense_set,
  almost_everywhere,
  full_measure
]
is_not: [
  nowhere_dense,
  meager_set
]
why:
  dense_set: >-
    $\reals \setdiff \rationals$ is dense because every interval contains an irrational number.
    It contains almost every real number because its complement $\rationals$ has measure zero.
  full_measure: >-
    $\reals \setdiff \rationals$ has full measure in $\reals$, because its complement $\rationals$ is countable and so has measure zero.
  nowhere_dense: >-
    The set $\reals \setdiff \rationals$ of irrational numbers is not nowhere dense, because its closure is $\reals$, whose interior is $\reals$.
  meager_set: >-
    The set $\reals \setdiff \rationals$ of irrational numbers is not meager, because the rational numbers form a meager set, and if the irrational numbers did too, then $\reals$ would be a union of two meager sets, which is meager, against the Baire category theorem.
---
