---
published: false
title: Prime Number
term: prime number
applies_to: natural numbers
synonyms: [prime]
levels:
  elementary:
    text: |-
      A _prime number_ is a whole number greater than $1$ that can be divided evenly only by $1$ and by itself.
      For example, $7$ is prime, but $6$ is not prime, because $6 = 2 \times 3$.
    figure:
      widget: prime-sieve
      caption: |-
        The sieve of Eratosthenes: crossing out the multiples of $2$, $3$, $5$, and $7$ leaves the prime numbers up to $100$ (blue).
        Move the slider to take the steps, and point at a number to see its prime factors.
      alt: "The numbers from 1 to 100 in a grid. Step by step, the multiples of 2, 3, 5, and 7 (other than those numbers) are crossed out; the numbers left, other than 1, are the 25 prime numbers up to 100. Pointing at a number shows its prime factorization."
  high-school:
    text: |-
      A _prime number_ is a [natural number](/dictionary/definitions/natural-numbers-from-one) $p > 1$ such that the only positive [integers](/dictionary/definitions/integer) that divide $p$ are $1$ and $p$.
properties:
  - |-
    A natural number $n > 1$ that is not prime is called _composite_: $n = a b$ for some natural numbers $a$ and $b$ such that $1 < a < n$ and $1 < b < n$.
    The number $1$ is neither prime nor composite; for example, see [the number $1$](/dictionary/examples/one).
  - |-
    (The fundamental theorem of arithmetic.)
    Every natural number $n > 1$ is a product of prime numbers, in exactly one way apart from the order of the factors.
  - |-
    (Euclid's theorem.)
    There are infinitely many prime numbers.
  - |-
    (Euclid's lemma.)
    If a prime number $p$ divides a product $a b$ of [integers](/dictionary/definitions/integer), then $p$ divides $a$ or $p$ divides $b$.
  - |-
    (The prime number theorem.)
    The number $\pi(x)$ of prime numbers up to $x$ satisfies $\pi(x) \ln(x) / x \to 1$ as $x \to \infty$.
---
The number $1$ is not called prime so that the factorization of each natural number into primes is unique; otherwise $6 = 2 \times 3 = 1 \times 2 \times 3$ would be two factorizations.

In [ring](/dictionary/definitions/ring) theory, Euclid's lemma becomes the definition: a _prime element_ of a commutative ring is a nonzero element $p$ that is not a unit, such that whenever $p$ divides $a b$, $p$ divides $a$ or $b$.
In the [integers](/dictionary/definitions/integer), the prime elements are the prime numbers and their negatives, such as $-7$.
