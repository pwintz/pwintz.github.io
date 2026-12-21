---
title: Factorial
term: factorial
applies_to: whole numbers
synonyms: ['$n!$']
levels:
  high-school:
    text: |-
      For each positive [whole number](/dictionary/definitions/whole-numbers) $n$, the _factorial_ of $n$ is defined as 
      
      $$n! = 1 \cdot 2 \cdot 3 \cdots n.$$

      That is, $n!$ is the product of the [whole numbers](/dictionary/definitions/whole-numbers) from $1$ to $n$. 

      For example, $4! = 1 \cdot 2 \cdot 3 \cdot 4 = 24$.
    figure:
      widget: factorial
      params:
        n: 4
      alt: "n factorial, with a box to type n, and the calculation of n factorial as the product of the whole numbers from 1 to n, and its value."
  undergraduate:
    text: |-
      The _factorial_ $n!$ of a nonnegative [integer](/dictionary/definitions/integer) $n$ is defined recursively.
      The base case is

      $$0! = 1,$$

      and, for each integer $n \geq 1$,

      $$n! = n \cdot (n - 1)!.$$
properties:
  - |-
    The number of ways to put $n$ different objects in order is $n!$.
  - |-
    For every nonnegative [integer](/dictionary/definitions/integer) $n$, the [gamma function](/dictionary/definitions/gamma-function) satisfies

    $$\Gamma(n + 1) = n!.$$
  - |-
    Stirling's formula: as $n \to \infty$,

    $$n! \sim \sqrt{2 \pi n} \left( \frac{n}{e} \right)^n,$$

    which means that the ratio of the two sides tends to $1$.
  - |-
    For every number $c > 0$, the factorial $n!$ is larger than $c^n$ for every large enough $n$.
---
The value $0! = 1$ makes $n! = n \cdot (n - 1)!$ hold for $n = 1$, and it agrees with the convention that a product with no factors is $1$.
There is exactly one way to put zero objects in order: do nothing.

The notation $n!$ was introduced by Christian Kramp in [_Élémens d'arithmétique universelle_ (1808)](https://books.google.com/books?id=RyFkAAAAcAAJ).

The _double factorial_ $n!!$ is the product of the [positive integers](/dictionary/definitions/natural-numbers-from-one) from $1$ to $n$ that have the same parity as $n$, such as $7!! = 7 \cdot 5 \cdot 3 \cdot 1 = 105$; it is not the factorial of $n!$.
