---
published: false
title: Wedge Product
term: wedge product
applies_to: differential forms and alternating multilinear maps
synonyms: ['$\alpha \wedge \beta$', exterior product]
levels:
  undergraduate:
    context: differential forms
    text: |-
      Consider two [one-forms](/dictionary/definitions/one-form) $\alpha$ and $\beta$ on $\reals^n$, which assign to each vector a number.
      The _wedge product_ of $\alpha$ and $\beta$ is the two-form $\alpha \wedge \beta$ defined, for vectors $\vect{u}$ and $\vect{v}$, by

      $$(\alpha \wedge \beta)(\vect{u}, \vect{v}) = \alpha(\vect{u}) \, \beta(\vect{v}) - \alpha(\vect{v}) \, \beta(\vect{u}).$$

      For one-forms $\alpha_1, \dots, \alpha_k$, the _wedge product_ is the $k$-form

      $$(\alpha_1 \wedge \dots \wedge \alpha_k)(\vect{v}_1, \dots, \vect{v}_k) = \det \big[ \alpha_i(\vect{v}_j) \big],$$

      the [determinant](/dictionary/definitions/determinant) of the $k \times k$ [matrix](/dictionary/definitions/matrix) whose $(i, j)$ [entry](/dictionary/definitions/matrix-entry) is $\alpha_i(\vect{v}_j)$.
    figure:
      widget: form-calculator
      params:
        mode: wedge
        alpha: [1, 2]
        beta: [3, 1]
        u: [2, 1]
        v: [1, 3]
      alt: |-
        A calculator for the wedge product of two one-forms α and β on ℝ², with boxes for their coefficients and for the entries of two column vectors u and v.
        It simplifies α ∧ β step by step into a two-form: it distributes the wedge over the sums, drops dx₁ ∧ dx₁ = 0 and dx₂ ∧ dx₂ = 0, rewrites dx₂ ∧ dx₁ as −dx₁ ∧ dx₂, and collects the coefficient of dx₁ ∧ dx₂.
        Then it evaluates α ∧ β at u and v, through α(u), α(v), β(u), β(v), and (α ∧ β)(u, v) = α(u) β(v) − α(v) β(u).
properties:
  - |-
    The wedge product of one-forms is [alternating](/dictionary/definitions/alternating-map): $\alpha \wedge \beta = -\beta \wedge \alpha$, so $\alpha \wedge \alpha = 0$.
  - |-
    The value $(\dx_1 \wedge \dx_2)(\vect{u}, \vect{v}) = u_1 v_2 - u_2 v_1$ is the signed area of the parallelogram spanned by $\vect{u}$ and $\vect{v}$ in $\reals^2$.
---
