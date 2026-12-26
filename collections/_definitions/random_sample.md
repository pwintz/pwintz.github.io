---
title: Random Sample
term: random sample
applies_to: probability distributions and populations
synonyms: [i.i.d. sample]
levels:
  high-school:
    text: |-
      Consider a large population, such as all the voters in a country.
      A _random sample_ is a group of members chosen from the population by chance, such that each member is equally likely to be chosen.
    figure:
      widget: random-sample
      alt: "A population of 300 members and a sample of them, which are marked. The reader sets the size of the sample with a slider, draws a new sample with a button, and chooses whether the sample comes from the whole population or from one corner only. A box gives the chance of being chosen: from the whole population, the same for each member, such as 20 out of 300, about 6.7 percent, which makes the sample a random sample; from one corner, 20 out of 100 for the 100 members in the corner and 0 for the rest, so the sample is not a random sample of the population."
  undergraduate:
    context: statistics
    text: |-
      Consider a [probability distribution](/dictionary/definitions/probability-distribution) $\mu$ and a positive [integer](/dictionary/definitions/integer) $n$.
      A _random sample_ of size $n$ from $\mu$ is a list of [random variables](/dictionary/definitions/random-variable) $X_1, \dots, X_n$ that are [independent](/dictionary/definitions/statistical-independence) and such that each $X_i$ has the distribution $\mu$.
    figure:
      widget: random-sample
      params:
        view: distribution
      alt: "The density of a distribution μ, which is normal, uniform, or exponential, as the reader chooses, and the values of a random sample X1, …, Xn from μ, with their histogram. The reader sets the size n with a slider and draws a new sample with a button; as n grows, the histogram comes closer to the density. A box gives the first values of the sample."
properties:
  - |-
    The values that a random sample takes are the data from which an [estimator](/dictionary/definitions/estimator) computes an estimate.
---
