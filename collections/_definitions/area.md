---
title: Area
term: area
applies_to: regions and surfaces
levels:
  elementary:
    text: |-
      The _area_ of a rectangle is the product of its base times its height.
    # Think of a rectangle drawn on paper, with a base and a height.

    # The _area_ of other shapes is the amount of flat surface it covers, measured in square units.
  high-school:
    text: |-
      Consider a region in the plane, or a surface in space.
      Its _area_ is its two-dimensional size.
      The area of a surface in space, such as a [sphere](/dictionary/definitions/sphere), is called its _surface area_.
  undergraduate:
    context: regions in the plane
    text: |-
      Consider a bounded region $R$ in the plane.
      The _area_ of $R$ is the double integral of the constant function $1$ over $R$:

      $$\operatorname{area}(R) = \iint_R 1 \diff{A}.$$
    caveat: >-
      The double integral exists for regions with reasonable boundaries, such as polygons and regions bounded by smooth curves.
      The Lebesgue measure assigns an area to many more sets.
properties:
  - |-
    The area of the region between the graph of a nonnegative function $f$ and the $x$-axis, from $x = a$ to $x = b$, is the integral

    $$\int_a^b f(x) \dx.$$
  - |-
    The area of a surface in $\reals^3$ given by a parametrization $\vect{r}(u, v)$ for $(u, v)$ in a region $D$ is

    $$\iint_D \norm{\vect{r}_u \times \vect{r}_v} \diff{u} \diff{v},$$

    where $\vect{r}_u$ and $\vect{r}_v$ are the partial derivatives of $\vect{r}$.
---
