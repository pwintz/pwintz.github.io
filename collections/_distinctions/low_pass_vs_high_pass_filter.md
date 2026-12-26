---
published: false
title: Low-Pass vs. High-Pass Filter
kind: siblings
areas: [control, physics]
summary: >
  A [filter](/dictionary/definitions/filter-signal-processing) passes the sinusoids of some frequencies and weakens others, and the name of the filter says which frequencies it passes.
  A [low-pass filter](/dictionary/definitions/low-pass-filter) passes the low frequencies, which are the slow changes of a signal, and weakens the high frequencies, so it smooths the signal.
  A [high-pass filter](/dictionary/definitions/high-pass-filter) passes the high frequencies, which are the fast changes of a signal, and weakens the low frequencies, so it removes slow drift and every constant offset.
terms:
  - low_pass_filter
  - high_pass_filter
figure:
  widget: filter-response
  params:
    type: [low-pass, high-pass]
  caption: |-
    The gain of a filter (orange) with cutoff frequency $f_c$, and the amplitudes of three sinusoids in a signal before (gray outlines) and after (blue bars) the filter; below, the signal before (gray) and after (blue) the filter.
    Choose the filter, and set $f_c$.
  alt: "The gain of a low-pass or a high-pass filter against frequency, and a signal made of sinusoids at 1, 4, and 16 hertz before and after the filter: the low-pass filter keeps the slow sinusoid, and the high-pass filter keeps the fast one. The type of filter and the cutoff frequency can be changed."
examples:
  - example: the_filter_h_s_eq_1_over_s_plus_1
  - example: the_filter_h_s_eq_s_over_s_plus_1
  - example: an_rc_circuit_with_the_output_across_the_capacitor
  - example: an_rc_circuit_with_the_output_across_the_resistor
    why: >-
      The same RC circuit is a low-pass filter when the output is the [voltage](/dictionary/definitions/voltage) across the capacitor and a high-pass filter when the output is the voltage across the resistor, because the two voltages add up to the input voltage.
  - example: a_7_day_moving_average_of_daily_temperatures
  - example: removing_slow_baseline_drift_from_an_ecg
see_also:
  - band_pass_vs_band_stop_filter
  - meanings_of_bandwidth
---
## Notes

- The names say what each filter passes, not what it removes, which is the opposite of how audio equipment often names them: a [low-pass filter](/dictionary/definitions/low-pass-filter) is a _high-cut_ filter, and a [high-pass filter](/dictionary/definitions/high-pass-filter) is a _low-cut_ filter.
- A low-pass filter and a high-pass filter in series, with the high-pass cutoff below the low-pass cutoff, make a [band-pass filter](/dictionary/definitions/band-pass-filter).
