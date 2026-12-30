---
published: false
title: Law of Truly Large Numbers
term: law of truly large numbers
applies_to: unlikely events
levels:
  elementary:
    text: |-
      The _law of truly large numbers_ says that if something has enough chances to happen, then it will probably happen at least once, even if it is very unlikely each time.

      For example, a lottery ticket that has a $1$ in $1000$ chance to win will probably lose, but if there are [one million of these tickets](/dictionary/examples/one-million-lottery-tickets-that-each-have-a-1-in-1000-chance-to-win), then at least one ticket is almost certain to win.
  high-school:
    text: |-
      Consider an [event](/dictionary/definitions/event) that has the same [probability](/dictionary/definitions/probability) $p > 0$ in each of $n$ [independent](/dictionary/definitions/statistical-independence) trials.
      The _law of truly large numbers_ is the statement that, if $n$ is large enough, then the event is almost certain to happen in at least one of the trials, even if $p$ is very small.
      That is,

      $$P(\text{the event happens at least once}) = 1 - (1 - p)^n \to 1 \quad \text{as } n \to \infty.$$
properties:
  - |-
    The [expected](/dictionary/definitions/expected-value) number of times that the event happens in $n$ trials is $n p$.
  - |-
    The [probability](/dictionary/definitions/probability) that the event happens at least once is at least $1 - e^{-n p}$.
  - |-
    If $n \geq 0.7 / p$, then the [probability](/dictionary/definitions/probability) that the event happens at least once is greater than $1/2$.
  - |-
    In an infinite sequence of independent trials, the event happens infinitely many times with [probability](/dictionary/definitions/probability) $1$.
---
### Coincidences

A surprising event is not, by itself, evidence of a special cause, because surprising events have so many chances to happen.
For example, if an event has a [probability](/dictionary/definitions/probability) of one in a million for each person on each day, then it happens to about $8000$ people per day in a population of $8$ billion people.

### The name

The name is a play on the [law of large numbers](/dictionary/definitions/law-of-large-numbers), which is a different statement.
See [Law of Large Numbers vs. Law of Truly Large Numbers](/dictionary/distinctions/law-of-large-numbers-vs-law-of-truly-large-numbers).
The law of truly large numbers is a saying about how to judge unlikely events, not a named theorem of probability theory, and the high school level gives the calculation behind the saying.

<!-- TODO: Add a verified reference: Diaconis and Mosteller, "Methods for Studying Coincidences" (1989), https://doi.org/10.1080/01621459.1989.10478847.
Diaconis and Mosteller named the law in a 1989 paper about coincidences. -->

### Trials that are not independent

The formula $1 - (1 - p)^n$ is correct only if the trials are [independent](/dictionary/definitions/statistical-independence).
If the trials are not independent, then the event might not become more likely as $n$ grows.
See [this example](/dictionary/examples/one-flip-of-a-fair-coin-reported-by-n-people).
