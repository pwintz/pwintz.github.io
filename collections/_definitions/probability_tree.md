---
published: false
title: Probability Tree
term: probability tree
applies_to: random experiments
synonyms: [tree diagram]
levels:
  high-school:
    text: |-
      A _probability tree_ is a diagram of a random experiment that happens in stages, drawn as branches that split at each stage.
      Each branch is labeled with an event and the [conditional probability](/dictionary/definitions/conditional-probability) of that event, given the events on the branches that lead to it.
      Each path from the start of the tree to the end of a branch is one way that the experiment can turn out.
    figure:
      widget: probability-tree
      params:
        tree:
          - event: A
            p: 0.3
            children:
              - { event: B, p: 0.9 }
              - { event: B^c, p: 0.1 }
          - event: A^c
            p: 0.7
            children:
              - { event: B, p: 0.2 }
              - { event: B^c, p: 0.8 }
        branch_labels: symbols
        show: none
      caption: |-
        A probability tree for two events $A$ and $B$, where $A^c$ and $B^c$ are their complements.
        Choose a probability to calculate, or click a leaf.
      alt: "A probability tree that splits into A and not A, and then each branch splits into B and not B. Each branch is labeled with its conditional probability, such as P of B given A, and each leaf with the probability of its path."
properties:
  - |-
    The probabilities of the branches that leave one point of a probability tree add up to $1$, because exactly one of those events occurs.
  - |-
    The [probability](/dictionary/definitions/probability) of a path is the product of the probabilities along the path, by the multiplication rule for [conditional probability](/dictionary/definitions/conditional-probability).
  - |-
    The [probability](/dictionary/definitions/probability) of an [event](/dictionary/definitions/event) is the sum of the probabilities of the paths on which the event occurs, because the paths are [mutually exclusive](/dictionary/definitions/mutually-exclusive).
  - |-
    The probabilities of the paths of a probability tree add up to $1$.
---
A probability tree lists the stages in one order, such as "has the disease" and then "tests positive."
To find a [conditional probability](/dictionary/definitions/conditional-probability) in the other order, such as "has the disease, given a positive test," add up the paths in which the condition occurs and divide, which is Bayes' rule.
