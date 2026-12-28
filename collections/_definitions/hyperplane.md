---
title: Hyperplane
term: hyperplane
applies_to: subsets of vector spaces
levels:
  high-school:
    text: |-
      A _hyperplane_ in $n$-dimensional space is a flat set of dimension $n - 1$, which divides the space into two halves.

      For example, a hyperplane in the plane ($n = 2$) is a [line](/dictionary/definitions/line), and a hyperplane in three-dimensional space ($n = 3$) is a plane.
  undergraduate:
    text: |-
      Consider a nonzero [vector](/dictionary/definitions/vector) $\vect{a} \in \reals^n$ and a number $b$.
      The _hyperplane_ with [normal vector](/dictionary/definitions/normal-vector) $\vect{a}$ and offset $b$ is the set

      $$H = \setdef{\vect{x} \in \reals^n \suchthat \ip{\vect{a}}{\vect{x}} = b}.$$
    figure:
      widget: hyperplane
      params:
        a: [1, 2]
        b: 2
        x: [1.5, 2]
      alt: "The hyperplane H of the points x such that ⟨a, x⟩ = b in the plane: a line perpendicular to its normal vector a, at first for a = (1, 2) and b = 2. The reader drags a and a point x and sets b with a slider, and the values of a and b are shown above the plot, with H written as a set with these values below them. A box works out ⟨a, x⟩ as a row vector times a column vector, and the box and the label of x say whether x is in H, which happens exactly when ⟨a, x⟩ = b. If the reader drags a to 0, the box warns that a = 0."
  graduate:
    context: linear algebra and functional analysis
    text: |-
      Consider a [vector space](/dictionary/definitions/vector-space) $V$ over a [field](/dictionary/definitions/field) $\mathbb{F}$, a nonzero [linear functional](/dictionary/definitions/linear-functional) $\ell \colon V \to \mathbb{F}$, and a scalar $b \in \mathbb{F}$.
      The _hyperplane_ defined by $\ell$ and $b$ is the set

      $$H = \setdef{\vect{x} \in V \suchthat \ell(\vect{x}) = b}.$$
properties:
  - |-
    The vector $\vect{a}$ is a [normal vector](/dictionary/definitions/normal-vector) of the hyperplane $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} = b}$.
  - |-
    A hyperplane in $\reals^n$ is an [affine set](/dictionary/definitions/affine-set) of dimension $n - 1$.
  - |-
    A hyperplane is a [linear subspace](/dictionary/definitions/linear-subspace) if and only if $b = 0$.
  - |-
    The hyperplane $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} = b}$ is the common [boundary](/dictionary/definitions/boundary) of the two [closed](/dictionary/definitions/closed-set) [half-spaces](/dictionary/definitions/half-space) $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} \leq b}$ and $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} \geq b}$.
  - |-
    The [distance](/dictionary/definitions/distance-to-a-set) from a point $\vect{y}$ to the hyperplane $\setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} = b}$ is

    $$\frac{\abs{\ip{\vect{a}}{\vect{y}} - b}}{\norm{\vect{a}}}.$$
---
### The normal vector

The vector $\vect{a}$ is a [normal vector](/dictionary/definitions/normal-vector) of the hyperplane $H = \setdef{\vect{x} \suchthat \ip{\vect{a}}{\vect{x}} = b}$ because $\vect{a}$ is [orthogonal](/dictionary/definitions/orthogonal-vectors) to every vector that points from one point of $H$ to another.
To see this, consider two points $\vect{x}_1$ and $\vect{x}_2$ in $H$.
Since $\ip{\vect{a}}{\vect{x}_1} = b$ and $\ip{\vect{a}}{\vect{x}_2} = b$,

$$\ip{\vect{a}}{\vect{x}_2 - \vect{x}_1} = \ip{\vect{a}}{\vect{x}_2} - \ip{\vect{a}}{\vect{x}_1} = b - b = 0.$$

Because $H$ is flat, the vectors $\vect{x}_2 - \vect{x}_1$ for $\vect{x}_2 \in H$ are exactly the tangent vectors of $H$ at $\vect{x}_1$, so $\vect{a}$ is orthogonal to every tangent vector.

The vector $\vect{a}$ and the number $b$ are not unique: multiplying both by the same nonzero number gives the same hyperplane.

### Hyperplanes in general vector spaces

The graduate definition with $V = \reals^n$ is the same as the undergraduate definition, because for every [linear functional](/dictionary/definitions/linear-functional) $\ell$ on $\reals^n$, there exists a unique vector $\vect{a}$ such that $\ell(\vect{x}) = \ip{\vect{a}}{\vect{x}}$ for every $\vect{x} \in \reals^n$.
In a general [vector space](/dictionary/definitions/vector-space), there might be no [inner product](/dictionary/definitions/inner-product), so a hyperplane is defined by a linear functional instead of a normal vector.

A set $H \subseteq V$ is a hyperplane if and only if $H = \vect{x}_0 + W$ for some $\vect{x}_0 \in V$ and some [linear subspace](/dictionary/definitions/linear-subspace) $W$ of $V$ such that the quotient space $V / W$ has [dimension](/dictionary/definitions/dimension-vector-space) $1$.

In a [normed space](/dictionary/definitions/normed-space), the hyperplane defined by $\ell$ and $b$ is [closed](/dictionary/definitions/closed-set) if and only if $\ell$ is [continuous](/dictionary/definitions/continuous).
If $\ell$ is not continuous, which is possible only when the space is [infinite-dimensional](/dictionary/definitions/dimension-vector-space), then the hyperplane is [dense](/dictionary/definitions/dense-set) in the space.
