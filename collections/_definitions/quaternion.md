---
title: Quaternion
term: quaternion
applies_to: numbers
synonyms: ['$\mathbb{H}$']
levels:
  undergraduate:
    text: |-
      A _quaternion_ is a number of the form

      $$q = a + b \, \mathbf{i} + c \, \mathbf{j} + d \, \mathbf{k},$$

      where $a$, $b$, $c$, and $d$ are [real numbers](/dictionary/definitions/real-number), and $\mathbf{i}$, $\mathbf{j}$, and $\mathbf{k}$ are symbols with products defined by the following rule:

      $$\mathbf{i}^2 = \mathbf{j}^2 = \mathbf{k}^2 = \mathbf{i} \mathbf{j} \mathbf{k} = -1.$$

      Quaternions are added term by term and multiplied by distributing, using this rule.
properties:
  - |-
    Multiplication of quaternions is not [commutative](/dictionary/definitions/commutative): $\mathbf{i} \mathbf{j} = \mathbf{k}$, but $\mathbf{j} \mathbf{i} = -\mathbf{k}$.
  - |-
    Every nonzero quaternion $q$ has a multiplicative inverse

    $$q^{-1} = \frac{\conj{q}}{\norm{q}^2},$$

    where $\conj{q} = a - b \, \mathbf{i} - c \, \mathbf{j} - d \, \mathbf{k}$ is the conjugate of $q$ and $\norm{q}^2 = a^2 + b^2 + c^2 + d^2$.
    So the quaternions form a division [ring](/dictionary/definitions/ring), but not a field.
  - |-
    The [norm](/dictionary/definitions/norm) of quaternions is multiplicative: $\norm{p q} = \norm{p} \norm{q}$.
  - |-
    The quaternions $a + b \, \mathbf{i}$ (with $c = d = 0$) multiply like the [complex numbers](/dictionary/definitions/complex-number) $a + b i$, so the complex numbers are part of the quaternions.
  - |-
    The [unit quaternions](/dictionary/definitions/unit-quaternion), which have [norm](/dictionary/definitions/norm) $1$, represent the [rotations](/dictionary/definitions/rotation) of $\reals^3$.
---
The quaternions were found by William Rowan Hamilton in 1843, who carved the rule $\mathbf{i}^2 = \mathbf{j}^2 = \mathbf{k}^2 = \mathbf{i} \mathbf{j} \mathbf{k} = -1$ into Broom Bridge in Dublin.

A quaternion is often written as a scalar part $a$ and a vector part $\vect{v} = (b, c, d) \in \reals^3$, as $q = (a, \vect{v})$.
Then the product is

$$(a, \vect{v})(b, \vect{w}) = (a b - \vect{v} \cdot \vect{w}, \; a \vect{w} + b \vect{v} + \vect{v} \times \vect{w}),$$

in which the cross product $\vect{v} \times \vect{w}$ is the term that makes the multiplication not [commutative](/dictionary/definitions/commutative).
