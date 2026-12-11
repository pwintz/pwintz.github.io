---
published: false
title: 'The convolution of the lists $(1, 2)$ and $(1, 3)$'
level: high-school
figure:
  widget: list-convolution
  params:
    a: [1, 2]
    b: [1, 3]
    k: 1
    polynomials: true
    fixed: true
  caption: |-
    The calculation of the convolution of the lists $(1, 2)$ and $(1, 3)$.
is: [convolution]
values:
  convolution: '$(1, 2) \ast (1, 3) = (1, 5, 6)$'
why:
  convolution: |-
    The convolution of $(1, 2)$ and $(1, 3)$ has the entries

    $$c_0 = (1)(1) = 1, \quad c_1 = (1)(3) + (2)(1) = 5, \quad c_2 = (2)(3) = 6.$$

    These are the coefficients of the product of the polynomials with coefficients $(1, 2)$ and $(1, 3)$: $(1 + 2x)(1 + 3x) = 1 + 5x + 6x^2$.
---
