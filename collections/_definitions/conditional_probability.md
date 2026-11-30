---
published: false
title: Conditional Probability
term: conditional probability
applies_to: events
synonyms: ['$P(A \mid B)$']
levels:
  high-school:
    text: |-
      Consider two [events](/dictionary/definitions/event) $A$ and $B$ of a random experiment such that the [probability](/dictionary/definitions/probability) of $B$ is greater than $0$.
      The _conditional probability_ of $A$ given $B$ is the probability that $A$ occurs when $B$ is known to occur.
      The conditional probability is the fraction of the probability of $B$ that also belongs to $A$:

      $$P(A \mid B) = \frac{P(A \cap B)}{P(B)}.$$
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
        queries:
          - { find: [A], given: [B] }
          - { find: [B] }
        branch_labels: both
      caption: |-
        A probability tree for two events $A$ and $B$, where $A^c$ and $B^c$ are their complements.
        Choose a probability to calculate, or click a leaf.
      alt: A tree that splits into A with probability 0.3 and not A with probability 0.7, and then each branch splits into B and not B. The leaves show the probabilities of the four paths, 0.27, 0.03, 0.14, and 0.56.
  undergraduate:
    context: probability
    text: |-
      Consider a probability space $(\Omega, \mathcal{F}, P)$ and an event $B \in \mathcal{F}$ such that $P(B) > 0$.
      The _conditional probability_ given $B$ is the [probability measure](/dictionary/definitions/probability-measure) $P(\cdot \mid B)$ on $\mathcal{F}$ defined by

      $$P(A \mid B) = \frac{P(A \cap B)}{P(B)}$$

      for each event $A \in \mathcal{F}$.
properties:
  - |-
    The [probability](/dictionary/definitions/probability) that $A$ and $B$ both occur is the probability of $A$ times the conditional probability of $B$ given $A$ (the multiplication rule):

    $$P(A \cap B) = P(A) \, P(B \mid A).$$

    In a [probability tree](/dictionary/definitions/probability-tree), the probability of a path is the product of the conditional probabilities along the path.
  - |-
    If $0 < P(A) < 1$, then the [probability](/dictionary/definitions/probability) of $B$ is the sum of the probabilities of the paths through $A$ and through its [complement](/dictionary/definitions/complement-of-set) $A^c$ (the law of total probability):

    $$P(B) = P(A) \, P(B \mid A) + P(A^c) \, P(B \mid A^c).$$
  - |-
    If $P(A) > 0$ and $P(B) > 0$, then the conditional probabilities of $A$ given $B$ and of $B$ given $A$ are related by Bayes' rule:

    $$P(A \mid B) = \frac{P(B \mid A) \, P(A)}{P(B)}.$$
  - |-
    If $P(B) > 0$, then $A$ and $B$ are [independent](/dictionary/definitions/statistical-independence) exactly when $P(A \mid B) = P(A)$.
---
The conditional probability $P(A \mid B)$ and the conditional probability $P(B \mid A)$ are different numbers.
For a rare disease and an accurate test, the [probability](/dictionary/definitions/probability) of a positive test given the disease is high, but the probability of the disease given a positive test can be low.
Confusing the two is called the _confusion of the inverse_, or, in court, the _prosecutor's fallacy_.
