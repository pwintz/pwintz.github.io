---
title: Multilinear Map
term: multilinear map
applies_to: functions of several vectors
synonyms: [multilinear function, $k$-linear map]
levels:
  undergraduate:
    text: |-
      Consider [real](/dictionary/definitions/real-number) [vector spaces](/dictionary/definitions/vector-space) $V_1, \dots, V_k$ and $W$.
      A function $T : V_1 \times \dots \times V_k \to W$ is _multilinear_ if $T$ is [linear](/dictionary/definitions/linear-map) in each argument when the other arguments are held fixed.
      That is, for each $i$, all vectors $\vect{v}_1, \dots, \vect{v}_k$, all vectors $\vect{u}$ in $V_i$, and all real numbers $a$ and $b$,

      $$T(\vect{v}_1, \dots, a \vect{u} + b \vect{v}_i, \dots, \vect{v}_k) = a \, T(\vect{v}_1, \dots, \vect{u}, \dots, \vect{v}_k) + b \, T(\vect{v}_1, \dots, \vect{v}_i, \dots, \vect{v}_k).$$
  graduate:
    text: |-
      Consider [vector spaces](/dictionary/definitions/vector-space) $V_1, \dots, V_k$ and $W$ over a [field](/dictionary/definitions/field) $F$.
      A function $T : V_1 \times \dots \times V_k \to W$ is called _multilinear_ if $T$ is [linear](/dictionary/definitions/linear-map) in each argument when the other arguments are held fixed.
      That is, for each $i$, all vectors $\vect{v}_1, \dots, \vect{v}_k$, all vectors $\vect{u}$ in $V_i$, and all scalars $a$ and $b$ in $F$,

      $$T(\vect{v}_1, \dots, a \vect{u} + b \vect{v}_i, \dots, \vect{v}_k) = a \, T(\vect{v}_1, \dots, \vect{u}, \dots, \vect{v}_k) + b \, T(\vect{v}_1, \dots, \vect{v}_i, \dots, \vect{v}_k).$$
properties:
  - |-
    A multilinear map with $k = 2$ is called _bilinear_.
  - |-
    A multilinear map is called a _multilinear form_ if the [target](/dictionary/definitions/codomain) is the field of scalars of the vector space, such as $W = \reals$ for real vector spaces.
  - |-
    The [determinant](/dictionary/definitions/determinant) of an $n \times n$ matrix is a multilinear function of its $n$ columns.
---
