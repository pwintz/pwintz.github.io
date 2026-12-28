---
published: false
title: Autocorrelation vs. Cross-Correlation vs. Matched Filter
kind: family
areas: [control, statistics]
summary: >
  Correlating two signals measures how much one signal looks like a shifted copy of the other, and is used to find patterns and delays.
  The [cross-correlation](/dictionary/definitions/cross-correlation) $R_{xy}(\tau)$ compares a signal $x$ with a signal $y$ shifted by $\tau$, for every shift $\tau$, and the [autocorrelation](/dictionary/definitions/autocorrelation) $R_s$ is the cross-correlation of a signal $s$ with itself.
  A [matched filter](/dictionary/definitions/matched-filter) is a linear filter built from a known pulse $s$: its output is the cross-correlation of the received signal with $s$, so it peaks when the pulse arrives; when the received signal is the pulse alone, the output is the autocorrelation of $s$.
relation:
  - context: 'For a pulse $s$:'
    relation: '$R_s = R_{ss}$'
  - context: 'For a received signal $r$ and the output $y$ of the matched filter for a pulse $s$ of length $T$:'
    relation: '$y(t) = R_{sr}(t - T)$'
terms:
  - autocorrelation
  - cross_correlation
  - matched_filter
examples:
  - example: the_rectangular_pulse_s_t_eq_1_for_0_leq_t_lt_1
  - example: the_7_chip_barker_code
  - example: finding_the_period_of_a_noisy_heartbeat_signal_from_its_autocorrelation
  - example: finding_the_delay_between_two_microphones_recordings_of_one_sound
  - example: a_radar_finding_the_delay_of_an_echo
see_also:
  - correlation_vs_causation_vs_independence
---
## Notes

- The [autocorrelation](/dictionary/definitions/autocorrelation) and the [cross-correlation](/dictionary/definitions/cross-correlation) are functions of the shift $\tau$, while a [matched filter](/dictionary/definitions/matched-filter) is a system that turns one signal into another.
- The autocorrelation of the pulse decides how well a matched filter can tell the delay: a pulse whose autocorrelation has one narrow peak, such as a chirp or a Barker code, gives a sharp peak in the matched filter's output.
- In statistics, the [correlation](/dictionary/definitions/correlation) of two [random variables](/dictionary/definitions/random-variable) is a single number between $-1$ and $1$, while the autocorrelation and the cross-correlation of signals are functions of the shift and are not normalized.
