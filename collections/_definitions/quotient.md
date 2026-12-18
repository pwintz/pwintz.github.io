---
published: false
title: Quotient of Numbers
term: quotient
applies_to: numbers
levels:
  elementary:
    text: |-
      When one number is divided by another, the _quotient_ is the result of the [division](/dictionary/definitions/division).
      In $12 \div 3 = 4$, the quotient is $4$.
  high-school:
    text: |-
      Consider two numbers $a$ and $b$ such that $b \neq 0$.
      The _quotient_ of $a$ by $b$ is the number $q$ such that

      $$q b = a.$$

      The quotient is written $a \div b$ or $a / b$.
      The number $a$ is called the _dividend_, and the number $b$ is called the _divisor_.
    figure:
      widget: fraction-quotient
      params:
        a: 6
        b: 4
      alt: "The fraction a/b drawn on a number line as a parts, each 1/b long, and below it a different fraction with the same value, such as 6/4 and 3/2. Both end at the same point, the quotient a ÷ b. The numerator a and the denominator b can be changed."
  undergraduate:
    context: fields
    text: |-
      Let $F$ be a [field](/dictionary/definitions/field), and let $a$ and $b$ be elements of $F$ such that $b \neq 0$.
      The _quotient_ of $a$ by $b$ is the element

      $$a b\invs$$

      of $F$, where $b\invs$ is the multiplicative [inverse](/dictionary/definitions/inverse-element) of $b$.
properties:
  - |-
    The quotient of $a$ by $b$ is unique: if $q b = a$ and $r b = a$, then $q = r$.
  - |-
    Division by $0$ is undefined: if $a \neq 0$, then no number $q$ satisfies $q \cdot 0 = a$.
  - |-
    Multiplying the dividend and the divisor by the same nonzero number $c$ does not change the quotient:

    $$\frac{c a}{c b} = \frac{a}{b}.$$
---
### Quotient in division with remainder

In arithmetic with [whole numbers](/dictionary/definitions/whole-numbers), "quotient" also names the whole-number part of a division with a remainder (also called _Euclidean division_).
Dividing $17$ by $5$ gives the quotient $3$ and the remainder $2$, because

$$17 = 3 \cdot 5 + 2.$$

For [integers](/dictionary/definitions/integer) $a$ and $b$ such that $b > 0$, this quotient $q$ and the remainder $r$ are the unique integers such that $a = q b + r$ and $0 \leq r < b$.
The quotient $q$ in this sense is equal to the quotient $a / b$ on this page only when the remainder $r$ is $0$.

### Other meanings of "quotient"

In algebra and [topology](/dictionary/definitions/topology), a _quotient_ is also a set of [equivalence classes](/dictionary/definitions/equivalence-class), such as a [quotient set](/dictionary/definitions/quotient-set), a quotient group, or a quotient space.
See [equivalence class vs. quotient set](/dictionary/distinctions/equivalence-class-vs-quotient-set).
