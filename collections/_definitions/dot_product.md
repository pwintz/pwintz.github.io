---
title: Dot Product
term: dot product
applies_to: vectors in $\reals^n$
synonyms: [scalar product, "$\\vect{x} \\cdot \\vect{y}$"]
levels:
  high-school:
    text: |-
      Consider two [vectors](/dictionary/definitions/vector) $\vect{x} = (x_1, x_2)$ and $\vect{y} = (y_1, y_2)$ in the plane $\reals^2$.
      The _dot product_ of $\vect{x}$ and $\vect{y}$ is

      $$\vect{x} \cdot \vect{y} = x_1 y_1 + x_2 y_2.$$
    figure:
      widget: dot-product
      params:
        x: [3, 1]
        y: [1, 2]
        snap: 0.1
        vectors: true
        angle: false
        coordinates: true
      caption: |-
        The dot product of $\vect{x}$ and $\vect{y}$. Drag the tips of $\vect{x}$ and $\vect{y}$.
  undergraduate:
    text: |-
      Consider two [vectors](/dictionary/definitions/vector) $\vect{x} = (x_1, \dots, x_n)$ and $\vect{y} = (y_1, \dots, y_n)$ in $\reals^n$.
      The _dot product_ is the standard [inner product](/dictionary/definitions/inner-product) on $\reals^n$,

      $$\vect{x} \cdot \vect{y} = \vect{x}\trans \vect{y} = x_1 y_1 + x_2 y_2 + \dots + x_n y_n.$$
    figure:
      widget: dot-product
      params:
        x: [3, 1]
        y: [1, 2]
        snap: 0.1
        vectors: true
        angle: false
        coordinates: true
      caption: |-
        The dot product of $\vect{x}$ and $\vect{y}$. Drag the tips of $\vect{x}$ and $\vect{y}$.
properties:
  - text: |-
      $\vect{x} \cdot \vect{y} = \norm{\vect{x}} \norm{\vect{y}} \cos \theta$, where $\theta$ is the angle between $\vect{x}$ and $\vect{y}$.
      In particular, $\vect{x} \cdot \vect{y} = 0$ exactly when $\vect{x}$ and $\vect{y}$ are perpendicular (or one of them is zero).
    figure:
      widget: dot-product
      params:
        x: [3, 1]
        y: [1, 2]
        snap: 0.1
        vectors: true
        coordinates: true
      caption: |-
        The angle $\theta$ between $\vect{x}$ and $\vect{y}$. Drag the tips of $\vect{x}$ and $\vect{y}$.
---
