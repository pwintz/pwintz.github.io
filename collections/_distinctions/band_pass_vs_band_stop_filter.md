---
published: false
title: Band-Pass vs. Band-Stop Filter
kind: siblings
areas: [control, physics]
summary: >
  A band filter treats a band of frequencies, between a lower [frequency](/dictionary/definitions/frequency-oscillation) $f_1$ and an upper frequency $f_2$, differently from the frequencies outside the band.
  A [band-pass filter](/dictionary/definitions/band-pass-filter) passes the frequencies in the band and weakens the frequencies outside it, as a radio does to pick out one station.
  A [band-stop filter](/dictionary/definitions/band-stop-filter) weakens the frequencies in the band and passes the frequencies outside it, as a notch filter does to remove a hum.
terms:
  - band_pass_filter
  - band_stop_filter
figure:
  widget: filter-response
  params:
    type: [band-pass, band-stop]
    bandwidth: true
  caption: |-
    The gain of a filter (orange) with center frequency $f_0$, with its band shaded, and the amplitudes of three sinusoids in a signal before (gray outlines) and after (blue bars) the filter; below, the signal before (gray) and after (blue) the filter.
    Choose the filter, and set $f_0$ and the width $B$ of the band.
  alt: "The gain of a band-pass or a band-stop filter against frequency, with the band marked, and a signal made of sinusoids at 1, 4, and 16 hertz before and after the filter: the band-pass filter keeps the sinusoid in the band, and the band-stop filter removes it. The type of filter, the center frequency, and the width of the band can be changed."
examples:
  - example: a_radio_receiver_tuned_to_one_station
  - example: a_telephone_channel_passing_300_to_3400_hz
  - example: a_60_hz_notch_filter_on_an_ecg
  - example: the_filter_h_s_eq_s_over_s_squared_plus_s_plus_1
  - example: the_filter_h_s_eq_s_squared_plus_1_over_s_squared_plus_s_plus_1
    why: >-
      The transfer function $(s^2 + 1)/(s^2 + s + 1)$ is $1$ minus the transfer function $s/(s^2 + s + 1)$, so this band-stop filter removes exactly what the band-pass filter with the same center frequency and the same band keeps.
see_also:
  - low_pass_vs_high_pass_filter
  - meanings_of_bandwidth
---
## Notes

- A [band-pass filter](/dictionary/definitions/band-pass-filter) can be made from a [high-pass filter](/dictionary/definitions/high-pass-filter) with cutoff $f_1$ followed by a [low-pass filter](/dictionary/definitions/low-pass-filter) with cutoff $f_2 > f_1$, and a [band-stop filter](/dictionary/definitions/band-stop-filter) can be made by adding the outputs of a low-pass filter with cutoff $f_1$ and a high-pass filter with cutoff $f_2 > f_1$.
- A band-stop filter with a narrow band is called a _notch filter_.
- The width $f_2 - f_1$ of the band of a band-pass filter is its [bandwidth](/dictionary/definitions/bandwidth-system).
