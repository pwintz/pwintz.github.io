---
title: Aperiodic
term: aperiodic
applies_to: "functions, signals, and events"
levels:
  elementary:
    text: |-
      We say that something occurs _aperiodically_ if the length of time between each time it happens is not always the same.
    # Something is _aperiodic_ if it does not repeat on a regular schedule.
  high-school:
    text: |-
      A function, signal, or sequence of [events](/dictionary/definitions/event) is _aperiodic_ if the time it takes to repeat varies, so that a shift by every fixed time $T > 0$ changes it.
  undergraduate:
    context: functions and real-time systems
    text: |-
      A function $f$ of time $t$ is called _aperiodic_ if, for every $T > 0$, there is a time $t$ such that

      $$f(t + T) \neq f(t).$$

      In real-time systems, a sequence of times $t_1$, $t_2$, $t_3$, ... (such as the times at which a task is released) is called _aperiodic_ if, for every constant $P > 0$, there is an index $i$ such that

      $$t_{i + 1} - t_{i} \neq P.$$

    # _Aperiodic_ events (or tasks) can occur at any time, with no guaranteed minimum separation between occurrences.
---
