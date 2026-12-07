---
title: Modulus of a Complex Number
term: modulus (complex number)
applies_to: complex numbers
synonyms: [modulus, absolute value of a complex number, magnitude of a complex number, '$\abs{z}$']
levels:
  high-school:
    text: |-
      Consider a [complex number](/dictionary/definitions/complex-number) $z = a + b i$, where $a$ and $b$ are [real numbers](/dictionary/definitions/real-number) and $i$ is the [imaginary unit](/dictionary/definitions/imaginary-unit).
      The _modulus_ of $z$ is the distance from $0$ to $z$ in the complex plane, which is

      $$\abs{z} = \sqrt{a^2 + b^2}.$$
    figure:
      widget: complex-point
      aspect: 1 / 1
      params:
        z: [3, 4]
        x: [-1, 4.5]
        y: [-1, 4.5]
      caption: |-
        The complex number $z = 3 + 4 i$ in the complex plane, with its real part $a$ (blue), its imaginary part $b$ (dark red), its modulus $\abs{z}$ (vermillion), and its [argument](/dictionary/definitions/complex-argument) $\theta$ (green), with an arrowhead showing the direction of rotation.
      alt: "An arrow from the origin to the point 3 + 4i, labeled with its length 5, dashed segments of lengths 3 and 4 along the real axis and up to the point, and a counterclockwise arc with an arrowhead from the real axis to the arrow, labeled theta."
properties:
  - |-
    The modulus of a [real number](/dictionary/definitions/real-number) $a$ is its absolute value, because $\sqrt{a^2 + 0^2} = \abs{a}$.
  - |-
    The modulus of a [complex number](/dictionary/definitions/complex-number) $z = a + b i$ is the [Euclidean norm](/dictionary/definitions/euclidean-norm) of the vector $(a, b)$ in $\reals^2$.
  - |-
    The modulus of every [complex number](/dictionary/definitions/complex-number) $z$ is nonnegative, and $\abs{z} = 0$ if and only if $z = 0$.
  - |-
    The product of a [complex number](/dictionary/definitions/complex-number) $z$ and its [complex conjugate](/dictionary/definitions/complex-conjugate) is the square of the modulus of $z$:

    $$z \conj{z} = \abs{z}^2.$$
  - |-
    The modulus of a product is the product of the moduli: $\abs{z w} = \abs{z} \abs{w}$.
  - |-
    The modulus satisfies the [triangle inequality](/dictionary/definitions/triangle-inequality):

    $$\abs{z + w} \le \abs{z} + \abs{w}.$$
  - |-
    The distance between two [complex numbers](/dictionary/definitions/complex-number) $z$ and $w$ in the complex plane is $\abs{z - w}$.
  - |-
    Each nonzero [complex number](/dictionary/definitions/complex-number) $z$ is determined by its modulus and its [argument](/dictionary/definitions/complex-argument) $\theta$:

    $$z = \abs{z} (\cos \theta + i \sin \theta).$$
---
"Absolute value" is a common synonym for "modulus", and engineering texts often say "magnitude."
The plural of "modulus" is "moduli."

The word "modulus" has other unrelated meanings, such as the number $n$ in arithmetic modulo $n$, and the elastic modulus of a material.
