---
published: false
title: Argument of a Complex Number
term: argument (complex number)
applies_to: complex numbers
synonyms: [phase of a complex number, angle of a complex number, '$\arg z$']
levels:
  high-school:
    text: |-
      Consider a nonzero [complex number](/dictionary/definitions/complex-number) $z = a + b i$, where $a$ and $b$ are [real numbers](/dictionary/definitions/real-number) and $i$ is the [imaginary unit](/dictionary/definitions/imaginary-unit).
      The _argument_ of $z$, written $\arg z$, is the [angle](/dictionary/definitions/angular-measure) $\theta$ from the positive real axis to $z$ in the complex plane, measured counterclockwise, so that

      $$z = \abs{z} (\cos \theta + i \sin \theta),$$

      where $\abs{z}$ is the [modulus](/dictionary/definitions/complex-modulus) of $z$.
      The argument is determined only up to adding a multiple of $2 \pi$ (a full turn).
    figure:
      widget: complex-point
      aspect: 1 / 1
      params:
        z: [-2, 2]
        x: [-3.5, 3.5]
        y: [-3.5, 3.5]
        argument: pi
        negative: true
        parts: false
        calc: false
      caption: |-
        The complex number $z$ in the complex plane, with its modulus $\abs{z}$ (the arrow) and two of its arguments $\theta$ (the arcs): one counterclockwise and one clockwise, with arrowheads showing the directions of rotation.
        Drag $z$.
      alt: "An arrow from the origin to a point z that can be dragged, starting at -2 + 2i, and two arcs with arrowheads from the positive real axis to the arrow, one counterclockwise and one clockwise, each labeled with its argument theta as a multiple of pi, such as theta = 3 pi / 4 and theta = -5 pi / 4."
  undergraduate:
    context: complex analysis
    text: |-
      Consider a nonzero [complex number](/dictionary/definitions/complex-number) $z$.
      An _argument_ of $z$ is a [real number](/dictionary/definitions/real-number) $\theta$ such that

      $$z = \abs{z} e^{i \theta}.$$

      The notation $\arg z$ denotes either the set of arguments of $z$ or one chosen argument of $z$.
properties:
  - |-
    If $\theta_0$ is an argument of a nonzero [complex number](/dictionary/definitions/complex-number) $z$, then the arguments of $z$ are the numbers $\theta_0 + 2 \pi k$ such that $k$ is an [integer](/dictionary/definitions/integer).
  - |-
    The _principal argument_ $\operatorname{Arg} z$ of a nonzero [complex number](/dictionary/definitions/complex-number) $z$ is the argument of $z$ in the interval $(-\pi, \pi]$.
    It is the [signed angle](/dictionary/definitions/signed-angle) from the vector $(1, 0)$ to the vector $(a, b)$, and programming languages compute it with the two-argument arctangent:

    $$\operatorname{Arg} z = \operatorname{atan2}(b, a).$$
  - |-
    If $a > 0$, then $\theta = \arctan(b / a)$ is an argument of $z = a + b i$.
  - |-
    The arguments of a positive [real number](/dictionary/definitions/real-number) are the multiples of $2 \pi$, including $0$, and the arguments of a negative real number are $\pi + 2 \pi k$ for [integers](/dictionary/definitions/integer) $k$.
  - |-
    The number $0$ has no argument, because $0 = 0 (\cos \theta + i \sin \theta)$ for every [angle](/dictionary/definitions/angular-measure) $\theta$.
  - |-
    If $\theta$ is an argument of a nonzero [complex number](/dictionary/definitions/complex-number) $z$ and $\varphi$ is an argument of a nonzero complex number $w$, then $\theta + \varphi$ is an argument of $z w$, because

    $$z w = \abs{z} \abs{w} e^{i (\theta + \varphi)}.$$

    So multiplying by $w$ rotates the complex plane by $\arg w$ about $0$ and scales it by $\abs{w}$.
  - |-
    The arguments of the [complex conjugate](/dictionary/definitions/complex-conjugate) $\conj{z}$ are the negatives of the arguments of $z$.
---
### Notation

Many complex-analysis texts write $\arg z$ for the set of all arguments of $z$ and $\operatorname{Arg} z$ for the principal argument, but other texts use $\arg z$ for the principal argument, or for an argument in $[0, 2 \pi)$.

### Other names and meanings

Physics and engineering texts often call the argument of a [complex number](/dictionary/definitions/complex-number) its _phase_ or _angle_, such as the [phase](/dictionary/definitions/phase-wave) of a [phasor](/dictionary/definitions/phasor), and write $\angle z$.

The word "argument" also means an input of a function, as in "the argument of $\sin x$ is $x$," and, in logic, a list of [premises](/dictionary/definitions/premise) together with a [conclusion](/dictionary/definitions/conclusion) (a [logical argument](/dictionary/definitions/argument-logic)).
