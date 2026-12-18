---
published: false
title: Machine Learning
term: machine learning
applies_to: algorithms
synonyms: [ML]
levels:
  high-school:
    text: |-
      _Machine learning_ is the design of computer programs that improve at a task by using data, instead of following rules that a programmer wrote for the task.
      For example, a spam filter can learn to recognize spam from a collection of emails that people have labeled as spam or not spam.
  undergraduate:
    text: |-
      _Machine learning_ is the study and use of algorithms that choose a function from a family of functions, called a _model_, by optimizing a measure of performance on data, so that the chosen function performs well on new data from the same source.
properties:
  - |-
    Machine learning is usually divided into supervised learning, unsupervised learning, and [reinforcement learning](/dictionary/definitions/reinforcement-learning).
  - |-
    Fitting a model by [linear regression](/dictionary/definitions/linear-regression) or [logistic regression](/dictionary/definitions/logistic-regression) is supervised learning.
---
### Kinds of machine learning

- In _supervised learning_, the data are pairs of inputs and the desired outputs, called labels, and the algorithm learns a function from inputs to outputs, as in classification and [regression](/dictionary/definitions/regression).
- In _unsupervised learning_, the data have no labels, and the algorithm finds structure in them, such as clusters or a low-dimensional description.
- In [_reinforcement learning_](/dictionary/definitions/reinforcement-learning), an agent learns by acting in an environment and receiving rewards, and the data depend on the agent's own actions.

### Generalization

The goal of machine learning is good performance on data that the algorithm has not seen.
A model that fits its training data closely but performs poorly on new data is said to _overfit_.
Data are often split into a training set, which chooses the model, and a test set, which measures how well it generalizes.

### Machine learning and statistics

Machine learning overlaps with statistics, which also fits models to data.
Statistics emphasizes inference about the process that produced the data, such as [confidence intervals](/dictionary/definitions/confidence-interval) for [parameters](/dictionary/definitions/parameter-of-distribution), while machine learning emphasizes accurate predictions.
