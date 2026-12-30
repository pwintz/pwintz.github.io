---
published: false
title: Law of Large Numbers vs. Law of Truly Large Numbers
kind: siblings
areas: [statistics]
summary: >
  The [law of large numbers](/dictionary/definitions/law-of-large-numbers) and the [law of truly large numbers](/dictionary/definitions/law-of-truly-large-numbers) describe what happens if a random experiment is repeated many times.
  The law of large numbers is about the average of all of the results, which approaches the [expected value](/dictionary/definitions/expected-value).
  The law of truly large numbers is about a single unlikely result, which is almost certain to happen at least once.
relation:
  context: 'For independent trials of an event that has the same positive probability in each trial:'
  relation: law of large numbers ⇒ law of truly large numbers
terms:
  - law_of_large_numbers
  - law_of_truly_large_numbers
examples_note: >-
  Each cell is what the law says about the example in that row.
examples:
  - example: one_million_lottery_tickets_that_each_have_a_1_in_1000_chance_to_win
    why: >-
      By the law of large numbers, about $1000$ of the one million tickets win.
      By the law of truly large numbers, at least one ticket is almost certain to win, even though a win is unlikely for each ticket.
  - example: rolling_a_fair_die_repeatedly
    why: >-
      If a fair die is rolled many times, then the average roll is close to $3.5$, and at least one roll is almost certain to be a six.
  - example: being_dealt_a_royal_flush_in_n_poker_hands
    why: >-
      In a large enough number of poker hands, at least one royal flush is almost certain, but royal flushes are still only a tiny fraction of the hands, about one in $649\,740$.
  - example: one_flip_of_a_fair_coin_reported_by_n_people
    why: >-
      Neither law applies to $n$ reports of the same coin flip, because the reports are not independent.
      For every $n$, the average of the reports is $0$ or $1$, and the probability of at least one report of heads is $1/2$.
see_also:
  - law_of_large_numbers_vs_central_limit_theorem
---
## Unlikely events happen, but not often

The two laws do not contradict each other.
For example, an event that has a probability of one in a million in each trial is almost certain to happen in one billion [independent](/dictionary/definitions/statistical-independence) trials.
The event happens about $1000$ times, which is still only about one in a million of the trials.

## Why the first law implies the second

Consider an [event](/dictionary/definitions/event) that has [probability](/dictionary/definitions/probability) $p > 0$ in each of $n$ independent trials.
By the [law of large numbers](/dictionary/definitions/law-of-large-numbers), the fraction of the trials in which the event happens approaches $p$.
If the fraction is close to $p$, then the fraction is positive, so the event happens at least once.

## Mistakes that the laws correct

- **The gambler's fallacy:**
  After many losses, a win is not more likely.
  The law of large numbers does not say that later results make up for earlier results, only that the effect of the earlier results on the average shrinks as $n$ grows.
- **Seeing a special cause in a coincidence:**
  A coincidence that is very unlikely for one person on one day is almost certain to happen to someone at some time, because there are so many people and so many days.
  For example, if a person dreams about an event that then happens, the coincidence does not show that the person can predict the future.

## Names

The law of large numbers is a theorem of probability theory.
The [law of truly large numbers](/dictionary/definitions/law-of-truly-large-numbers) is a saying about how to judge coincidences, and its name is a play on the name of the theorem.
