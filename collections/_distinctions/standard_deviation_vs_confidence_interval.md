---
published: false
title: Standard Deviation vs. Confidence Interval
kind: siblings
areas: [statistics]
summary: >
  The [standard deviation](/dictionary/definitions/standard-deviation) and a [confidence interval](/dictionary/definitions/confidence-interval) both appear in reports of data as a "plus or minus" around a mean, such as "$170 \pm 10$ cm" or "$170 \pm 2$ cm."
  The standard deviation describes the spread of the data themselves: how far a typical value is from the mean.
  A confidence interval describes the uncertainty of an estimate, such as the mean of a whole population, so it shrinks as the sample grows, while the standard deviation of the data does not.
terms:
  - standard_deviation
  - confidence_interval
examples_note: >-
  Each cell is the standard deviation of the heights in that row, or a $95\%$ confidence interval for the mean height of the whole population.
examples:
  - example: heights_of_100_adults_with_mean_170_cm
  - example: heights_of_10000_adults_with_mean_170_cm
    why: >-
      With $10{,}000$ adults instead of $100$, the standard deviation of the heights is still about $10$ cm, because people vary as much as before.
      The confidence interval for the mean height is $10$ times narrower, because the mean of a larger sample is a more precise estimate.
see_also:
  - variance_vs_standard_deviation
  - frequentist_vs_bayesian
---
## Notes

- Error bars on a graph can show the standard deviation, the standard error $s / \sqrt{n}$, or a [confidence interval](/dictionary/definitions/confidence-interval), which give very different lengths.
  A graph should say which one it shows.
- About $95\%$ of the values of normally distributed data lie within two [standard deviations](/dictionary/definitions/standard-deviation) of the mean.
  This is a statement about single values, and a $95\%$ confidence interval is a statement about the estimate of the mean.
