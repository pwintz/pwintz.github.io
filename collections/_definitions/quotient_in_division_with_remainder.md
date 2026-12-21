---
published: false
title: Quotient in Division with Remainder
term: quotient (division with remainder)
applies_to: numbers
levels:
  elementary:
    text: |-
      When one whole number is divided by another with a remainder, the _quotient_ is the number of whole times that the divisor fits into the dividend, and the _remainder_ is what is left over.
      Dividing $17$ by $5$ gives the quotient $3$ and the remainder $2$, because

      $$17 = 3 \cdot 5 + 2.$$
  high-school:
    text: |-
      Consider [integers](/dictionary/definitions/integer) $a$ and $b$ such that $b > 0$.
      The _quotient_ of $a$ by $b$ in division with remainder is the integer $q$ such that

      $$a = q b + r$$

      for an integer $r$ such that $0 \leq r < b$.
      The integer $r$ is called the _remainder_.
properties:
  - |-
    The quotient $q$ and the remainder $r$ are unique.
  - |-
    The quotient is the [quotient of numbers](/dictionary/definitions/quotient) $a / b$ rounded down:

    $$q = \left\lfloor \frac{a}{b} \right\rfloor.$$
  - |-
    The quotient $q$ is equal to $a / b$ if and only if the remainder $r$ is $0$.
---
Division with remainder is also called _Euclidean division_.
The remainder $r$ is often written $a \bmod b$.

### Negative dividends

For a negative dividend $a$, the remainder is still between $0$ and $b$, so the quotient is rounded down, not toward $0$.
Dividing $-7$ by $2$ gives the quotient $-4$ and the remainder $1$, because $-7 = (-4)(2) + 1$.
Many programming languages instead round the quotient toward $0$, which gives the quotient $-3$ and the remainder $-1$.

### Two meanings of "quotient"

The [quotient of numbers](/dictionary/definitions/quotient) $17 \div 5$ is $3.4$, but the quotient in division with remainder is $3$.
See [the meanings of "quotient"](/dictionary/distinctions/meanings-of-quotient).
