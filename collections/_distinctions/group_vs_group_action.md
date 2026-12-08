---
published: false
title: Group vs. Group Action
kind: siblings
areas: [algebra, geometry]
summary: >
  Groups and group actions both describe symmetries and other ways of moving objects that can be undone.
  A [group](/dictionary/definitions/group) $G$ is one set with one operation, which combines two elements of $G$ into a third element of $G$, as when two [rotations](/dictionary/definitions/rotation) of a square are composed into one rotation.
  A [group action](/dictionary/definitions/group-action) of $G$ on a set $X$ uses a second set: the action combines an element $g$ of $G$ with a point $x$ of $X$ into a point $g \cdot x$ of $X$, as when a rotation moves a corner of the square to another corner.
  A group action is built on a group, but a group action is not a group.
terms:
  - group
  - group_action
examples:
  - example: integers_with_addition
  - example: rotations_of_a_square_with_composition
  - example: rotations_of_a_square_acting_on_its_corners
    why: >-
      The rotations of a square acting on the corners of the square use the group of four rotations, but the action also needs the set of corners and the rule for where each rotation moves each corner.
  - example: integers_acting_on_reals_by_translation
  - example: integers_acting_on_themselves_by_addition
    why: >-
      In the action of $\integers$ on itself by $n \cdot m = n + m$, the formula is the group operation of $\integers$ with addition, but the two inputs play different roles: $n$ is an element of the group that does the moving, and $m$ is a point that is moved.
  - example: integers_acting_on_reals_by_n_squared
see_also:
  - group_vs_ring_vs_field
---
## Notes

- Mathematicians often name a group by the objects that it moves, as in "the symmetry group of the square," and then say that the group acts on the square.
  The group is the set of symmetries with composition, and the action is the rule $(g, x) \mapsto g \cdot x$ that applies each symmetry $g$ to each point $x$ of the square.
- One group can act on many sets, and one group can act on one set in several ways.
  For example, the group $\integers$ with addition acts on $\reals$ by $n \cdot x = x + n$ and also by $n \cdot x = x + 2n$.
- When a group is defined as a set of [bijections](/dictionary/definitions/bijective) from a set $X$ to $X$, with [composition](/dictionary/definitions/function-composition), the group comes with an action on $X$: $g \cdot x = g(x)$.
