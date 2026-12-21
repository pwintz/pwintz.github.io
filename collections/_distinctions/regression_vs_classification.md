---
published: false
title: Regression vs. Classification
kind: siblings
areas: [statistics, computing]
summary: >
  [Regression](/dictionary/definitions/regression) and [classification](/dictionary/definitions/classification) are the two main problems of predicting an output from an input by learning from data of inputs paired with outputs.
  In regression, the output is a number, such as a price, and a prediction is judged by how far it is from the true number.
  In classification, the output is a category, such as "spam" or "not spam," and a prediction is either right or wrong.
terms:
  - regression
  - classification
examples:
  - example: predicting_the_price_of_a_house_from_its_floor_area
  - example: a_spam_filter_trained_on_emails_labeled_spam_or_not_spam
  - example: predicting_the_probability_that_an_email_is_spam
    why: >-
      Predicting the probability that an email is spam is regression, because a probability is a number.
      Choosing "spam" when the probability is at least $1/2$ turns the regression into a classifier, which is how [logistic regression](/dictionary/definitions/logistic-regression) is used for classification.
---
## Notes

- Despite its name, [logistic regression](/dictionary/definitions/logistic-regression) is mostly used for [classification](/dictionary/definitions/classification): it is [regression](/dictionary/definitions/regression) on the [probability](/dictionary/definitions/probability) of a class, followed by a choice of the more probable class.
- A number with only a few possible values, such as a rating from $1$ to $5$ stars, can be predicted either way: regression treats the ratings as numbers, so that predicting $4$ for a $5$ is a smaller error than predicting $1$, while classification treats them as categories, so that both predictions are simply wrong.
