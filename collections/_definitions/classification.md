---
published: false
title: Classification
term: classification
applies_to: data
synonyms: [classifier, statistical classification]
levels:
  high-school:
    text: |-
      Consider data in which each input has a label from a short list of categories, called classes, such as emails labeled "spam" or "not spam."
      _Classification_ is the problem of using the data to predict the class of each new input.
  undergraduate:
    context: statistics
    text: |-
      Consider data $(x_1, y_1), \dots, (x_n, y_n)$, where each input $x_i$ is in a set $X$ and each label $y_i$ is in a finite set $K$ of classes.
      _Classification_ is the problem of using the data to choose a function $g : X \to K$, called a _classifier_, such that $g(x)$ predicts the class of each new input $x$.
properties:
  - |-
    Classification with two classes is called binary classification.
  - |-
    A classifier is often built from a model of the [probability](/dictionary/definitions/probability) of each class given the input, by predicting the class with the largest probability.
  - |-
    A classifier is judged by how often its predictions are wrong, not by how far they are from the true labels.
---
[Logistic regression](/dictionary/definitions/logistic-regression) is a method for binary classification: it models the [probability](/dictionary/definitions/probability) of one class and predicts that class when the probability is at least $1/2$.
