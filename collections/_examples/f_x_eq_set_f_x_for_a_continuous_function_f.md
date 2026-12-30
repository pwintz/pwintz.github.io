---
published: false
title: '$F(x) = \setdef{f(x)}$ for a continuous function $f$'
level: graduate
is: [
  set_valued_map,
  outer_semicontinuous,
  upper_semicontinuous_setvalued,
  inner_semicontinuous,
  lower_semicontinuous_setvalued,
  continuous_setvalued_upper_lower,
  continuous_setvalued_inner_outer
]
values:
  inner_limit_setvalued: '$\liminf_{y \to x} F(y) = \setdef{f(x)}$'
  outer_limit_setvalued: '$\limsup_{y \to x} F(y) = \setdef{f(x)}$'
why:
  inner_limit_setvalued: >-
    The only point of $F(y_n)$ is $f(y_n)$, and $f(y_n) \to f(x)$ for every sequence $y_n \to x$, because $f$ is continuous.
  outer_limit_setvalued: >-
    The only point of $F(y_n)$ is $f(y_n)$, and $f(y_n) \to f(x)$ for every sequence $y_n \to x$, because $f$ is continuous.
  outer_semicontinuous: >-
    $F(x) = \setdef{f(x)}$ is outer semicontinuous, because the graph of the continuous function $f$ is closed.
  upper_semicontinuous_setvalued: >-
    $F(x) = \setdef{f(x)}$ is upper semicontinuous, because for single-valued maps, upper semicontinuity is the same as continuity.
  inner_semicontinuous: >-
    $F(x) = \setdef{f(x)}$ is inner semicontinuous, because $f(y_n) \to f(x)$ for every sequence $y_n \to x$.
  lower_semicontinuous_setvalued: >-
    $F(x) = \setdef{f(x)}$ is lower semicontinuous, because for single-valued maps, lower semicontinuity is the same as continuity.
  continuous_setvalued_upper_lower: >-
    $F(x) = \setdef{f(x)}$ is continuous in the upper–lower sense, because $F$ is upper semicontinuous and lower semicontinuous.
  continuous_setvalued_inner_outer: >-
    $F(x) = \setdef{f(x)}$ is continuous in the inner–outer sense, because $F$ is inner semicontinuous and outer semicontinuous.
---
