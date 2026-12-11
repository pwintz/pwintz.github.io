---
published: false
title: "Predicting a student's exam score, out of $100$, from the number of hours the student studied"
level: high-school
is: [
  regression,
  linear_regression
]
is_not: [
  logistic_regression,
  interpolation
]
why:
  regression: >-
    Predicting a student's exam score from the hours the student studied is regression, because the scores of students who studied the same number of hours vary, so the prediction comes from a function fitted to the data that averages out that variation, not from a function through every data point.
  linear_regression: >-
    Predicting an exam score from hours studied is a problem for linear regression, because the score is a number that can be modeled as a linear function of the hours plus an error.
  logistic_regression: >-
    Predicting an exam score from hours studied is not a problem for logistic regression, because the score is a number on a scale, not a yes-or-no outcome.
  interpolation: >-
    Predicting a student's exam score from the hours the student studied is not interpolation, because students who studied the same number of hours got different scores, so no curve passes through all of the data points.
---
