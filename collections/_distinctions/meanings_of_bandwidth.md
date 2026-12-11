---
published: false
title: Meanings of "Bandwidth"
kind: conflicting
areas: [computing, control, statistics]
summary: >
  "Bandwidth" names a width in several fields, and the widths are of different things.
  In computing, the [bandwidth](/dictionary/definitions/bandwidth-data-rate) of a connection is the largest amount of data it can carry per second.
  In signal processing, the [bandwidth of a signal](/dictionary/definitions/bandwidth-signal) is the width of the band of frequencies that the signal contains, and the [bandwidth of a system](/dictionary/definitions/bandwidth-system), such as a filter, is the width of the band of frequencies that the system passes.
  In statistics, the [bandwidth](/dictionary/definitions/bandwidth-kernel) of a kernel density estimate is the width of the bump placed at each data point.
terms:
  - bandwidth_data_rate
  - bandwidth_signal
  - bandwidth_system
  - bandwidth_kernel
examples:
  - example: a_wi_fi_link_using_a_20_mhz_channel_at_72_mbit_s
  - example: a_telephone_channel_passing_300_to_3400_hz
  - example: the_filter_h_s_eq_1_over_s_plus_1
  - example: the_filter_h_s_eq_s_over_s_squared_plus_s_plus_1
  - example: a_kernel_density_estimate_with_a_normal_kernel_and_h_eq_0_5
see_also:
  - low_pass_vs_high_pass_filter
  - band_pass_vs_band_stop_filter
---
## Notes

- The computing meaning grew out of the signal-processing meaning: by the Shannon–Hartley theorem, a channel that carries a wider band of frequencies can carry more bits per second.
- The bandwidth of a signal and the bandwidth of a system are both measured in hertz (or radians per second), and a signal passes through a system undistorted only if the signal's band fits inside the system's band.
- A larger kernel bandwidth in statistics smooths more, which, in signal-processing terms, passes a narrower band of frequencies.
