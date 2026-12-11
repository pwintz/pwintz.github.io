---
published: false
title: Meanings of "Measurable"
kind: conflicting
areas: [language, analysis, control]
summary: >
  "Measurable" has unrelated meanings in control theory and in measure theory.
  In control theory, a [measurable signal](/dictionary/definitions/measurable-signal) is one whose value sensors report to the controller while the system runs.
  In measure theory, a [measurable set](/dictionary/definitions/measurable-set) is one that belongs to a [σ-algebra](/dictionary/definitions/sigma-algebra), so that a measure, such as length or [probability](/dictionary/definitions/probability), can assign it a size, and a [measurable function](/dictionary/definitions/measurable-map) is one such that the [preimage](/dictionary/definitions/preimage) of every measurable set is measurable.
terms:
  - measurable_signal
  - measurable_set
  - measurable_map
examples:
  - example: the_temperature_of_a_room_measured_by_a_thermostat
  - example: the_temperature_at_the_center_of_a_steel_ingot_in_a_furnace
  - example: a_vitali_set
  - example: indicator_of_rationals_borel
see_also:
  - meanings_of_bandwidth
---
## Notes

- In control theory, both meanings appear together: the input $u$ of $\dot{x} = f(x, u)$ is often required to be a Lebesgue [measurable function](/dictionary/definitions/measurable-map) of time, so that the solutions exist in the sense of Carathéodory.
  This requirement says nothing about whether a sensor can measure $u$.
- In physics, a quantity is _measurable_ if an experiment can determine its value, and in quantum mechanics a measurable quantity is called an _observable_.
- In set theory, a _measurable cardinal_ is a large infinite [cardinal number](/dictionary/definitions/cardinal-number) with a special kind of measure on its [subsets](/dictionary/definitions/subset), another meaning still.
