---
title: Statistical Independence
term: statistical independence
applies_to: events and random variables
synonyms: [independent, independence, independent random variables, independent events]
levels:
  high-school:
    text: |-
      Consider two [events](/dictionary/definitions/event), such as "the first coin lands heads" and "the second coin lands heads."
      The events are _independent_ if the [probability](/dictionary/definitions/probability) of each event is the same whether or not the other event occurs.
    # TODO: These figures need workshopping.
    # figure:
    #   widget: probability-tree
    #   params:
    #     tree:
    #       - event: A
    #         p: 0.3
    #         children:
    #           - { event: B, p: 0.6 }
    #           - { event: B^c, p: 0.4 }
    #       - event: A^c
    #         p: 0.7
    #         children:
    #           - { event: B, p: 0.6 }
    #           - { event: B^c, p: 0.4 }
    #     queries:
    #       - { find: [B], given: [A] }
    #       - { find: [B] }
    #       - { find: [A, B] }
    #     branch_labels: both
    #     sliders:
    #       - [A, B]
    #       - [A^c, B]
    #     independence: [A, B]
    #   caption: |-
    #     A probability tree for two events $A$ and $B$, where $A^c$ and $B^c$ are their complements.
  undergraduate:
    context: events
    text: |-
      Consider a probability space $(\Omega, \mathcal{F}, P)$.
      Two [events](/dictionary/definitions/event) $A$ and $B$ are _independent_ if

      $$P(A \cap B) = P(A) \, P(B).$$
    # figure:
    #   widget: probability-tree
    #   params:
    #     tree:
    #       - event: A
    #         p: 0.3
    #         children:
    #           - { event: B, p: 0.6 }
    #           - { event: B^c, p: 0.4 }
    #       - event: A^c
    #         p: 0.7
    #         children:
    #           - { event: B, p: 0.6 }
    #           - { event: B^c, p: 0.4 }
    #     queries:
    #       - { find: [B], given: [A] }
    #       - { find: [B] }
    #       - { find: [A, B] }
    #     branch_labels: both
    #     sliders:
    #       - [A, B]
    #       - [A^c, B]
    #     independence: [A, B]
    #   caption: |-
    #     A probability tree for two events $A$ and $B$, where $A^c$ and $B^c$ are their complements.

  graduate:
    context: random variables
    text: |-
      Two [random variables](/dictionary/definitions/random-variable) $X$ and $Y$ are _independent_ if the events $\setdef{X \in A}$ and $\setdef{Y \in B}$ are independent for every pair of [Borel sets](/dictionary/definitions/borel-set) $A$ and $B$.

properties:
  - |-
    If $P(B) > 0$, then $A$ and $B$ are independent exactly when $P(A \mid B) = P(A)$.
  - |-
    If $X$ and $Y$ are independent and have finite [variances](/dictionary/definitions/variance), then $X$ and $Y$ are uncorrelated, but uncorrelated [random variables](/dictionary/definitions/random-variable) can be dependent: if $X$ is uniform on $[-1, 1]$ and $Y = X^2$, then $\operatorname{Cov}(X, Y) = 0$.
  - |-
    If $X$ and $Y$ are jointly [normal](/dictionary/definitions/normal-distribution), then $X$ and $Y$ are independent exactly when $X$ and $Y$ are uncorrelated.
  - |-
    Statistical independence of [random variables](/dictionary/definitions/random-variable) is different from [linear independence](/dictionary/definitions/linearly-independent) of vectors.
---
