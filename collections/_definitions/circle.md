---
title: Circle
term: circle
applies_to: sets of points
levels:
  elementary:
    text: |-
      A _circle_ is the round curve made of all the points at a given distance from a single point.
      The distance is called the _radius_ and the point at the middle is called the _center_.

      A circle is only the curve, not the region inside it.
  high-school:
    text: |-
      Consider a center $c$ in the plane and a radius $r > 0$.
      The _circle_ with center $c$ and radius $r$ is the set of points in the plane at distance $r$ from $c$.
      It is a [sphere](/dictionary/definitions/sphere) in $\reals^2$ (the $1$-sphere $S^1$).
  undergraduate:
    context: the plane with a norm
    text: |-
      Consider the plane $\reals^2$ with a [norm](/dictionary/definitions/norm) $\norm{\cdot}$, a center $\vect{c} \in \reals^2$, and a radius $r > 0$.
      The _circle_ with center $\vect{c}$ and radius $r$ is the set

      $$\setdef{\vect{x} \in \reals^2 \suchthat \norm{\vect{x} - \vect{c}} = r}.$$
  graduate:
    context: metric spaces
    text: |-
      Consider a [metric space](/dictionary/definitions/metric-space) $(X, d)$, a center $c \in X$, and a radius $r > 0$.
      The _circle_ with center $c$ and radius $r$ is the set

      $$\setdef{x \in X \suchthat d(x, c) = r},$$

      which is more often called the [sphere](/dictionary/definitions/sphere) with center $c$ and radius $r$.
properties:
  - |-
    For the Euclidean norm, the circle is the usual round circle.
    For the taxicab norm $\norm{\vect{x}}_1 = \abs{x_1} + \abs{x_2}$, the circle is a square with its corners on the axes through the center, and for the infinity norm $\norm{\vect{x}}_{\infty} = \max(\abs{x_1}, \abs{x_2})$, the circle is a square with its sides parallel to the axes.
---
The region inside a circle is a _disk_.
"Find the area of the circle" really means the area of the disk.
