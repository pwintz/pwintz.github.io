---
published: false
title: Lie Derivative of a Differential Form
term: Lie derivative of a differential form
applies_to: differential forms along vector fields
synonyms: ['$L_{\vect{f}} \omega$']
levels:
  graduate:
    context: differential geometry
    text: |-
      Consider a smooth [manifold](/dictionary/definitions/manifold) $M$ and a smooth [vector field](/dictionary/definitions/vector-field) $\vect{f}$ on $M$, where $\phi_t$ is the [flow](/dictionary/definitions/flow) of $\vect{f}$.
      For each point $\vect{x}$ in $M$, let ${\diff{\phi_t}}_{\vect{x}}$ be the [differential](/dictionary/definitions/differential) of $\phi_t$ at $\vect{x}$, which maps the [tangent space](/dictionary/definitions/tangent-space) $T_{\vect{x}} M$ to $T_{\phi_t(\vect{x})} M$.
      The _Lie derivative_ of a smooth [differential $k$-form](/dictionary/definitions/differential-form) $\omega$ on $M$ along $\vect{f}$ is the $k$-form $L_{\vect{f}} \omega$ defined, for tangent vectors $\vect{v}_1, \dots, \vect{v}_k$ in $T_{\vect{x}} M$, by

      $$(L_{\vect{f}} \omega)_{\vect{x}}(\vect{v}_1, \dots, \vect{v}_k) = \frac{\diff{}}{\dt} \omega_{\phi_t(\vect{x})} \big( {\diff{\phi_t}}_{\vect{x}}(\vect{v}_1), \dots, {\diff{\phi_t}}_{\vect{x}}(\vect{v}_k) \big) \big\rvert_{t = 0}.$$
properties:
  - |-
    For a $0$-form, which is a smooth function $V : M \to \reals$, the Lie derivative $L_{\vect{f}} V$ is the [Lie derivative](/dictionary/definitions/lie-derivative) of $V$ along $\vect{f}$.
  - |-
    The Lie derivative of a differential form $\omega$ satisfies _Cartan's formula_,

    $$L_{\vect{f}} \omega = \diff{(\iota_{\vect{f}} \omega)} + \iota_{\vect{f}} \diff{\omega},$$

    where $\diff{}$ is the [exterior derivative](/dictionary/definitions/exterior-derivative) and $\iota_{\vect{f}}$ is the interior product with $\vect{f}$.
---
