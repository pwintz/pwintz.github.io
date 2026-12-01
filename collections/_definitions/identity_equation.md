---
title: Identity (Equation)
term: identity
applies_to: equations
synonyms: [$\equiv$]
levels:
  high-school:
    text: |-
      Consider an equation with variables in it.
      The equation is an _identity_ if it is true for every value of its variables.
  undergraduate:
    text: |-
      Consider expressions $f(x)$ and $g(x)$ in a variable $x$, or a tuple of variables $x = (x_1, \dots, x_n)$, and a set $D$ on which $f(x)$ and $g(x)$ are defined for every $x \in D$.
      
      The equation $f(x) = g(x)$ is an _identity on $D$_ if

      $$\forall x \in D,\ f(x) = g(x).$$

      An identity is often written $f(x) \equiv g(x)$.
properties:
  - |-
    An equation $f(x) = g(x)$ is an identity on $D$ if and only if the [solution set](/dictionary/definitions/solution-set) of the equation is all of $D$.
  - |-
    An equation $f(x) = g(x)$ is an identity on $D$ if and only if the functions $x \mapsto f(x)$ and $x \mapsto g(x)$, with domain $D$, are equal.
  - |-
    Whether an equation is an identity depends on $D$.
    For example, $\sqrt{x^2} = x$ is an identity on $[0, \infty)$, but not on $\reals$, because $\sqrt{(-1)^2} = 1$.
---
