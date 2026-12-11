---
published: false
title: Bandwidth (Data Rate)
term: bandwidth (data rate)
applies_to: communication links
synonyms: [data rate, bit rate]
levels:
  high-school:
    context: computing
    text: |-
      In computing, the _bandwidth_ of a connection, such as an internet connection, is the largest amount of data that the connection can carry each second, measured in bits per second.
properties:
  - |-
    (The Shannon–Hartley theorem.)
    A channel with [bandwidth](/dictionary/definitions/bandwidth-signal) $B$ (in hertz) and signal-to-noise ratio $S/N$ can carry at most

    $$C = B \log_2 \left(1 + \frac{S}{N}\right)$$

    bits per second without errors, which links this meaning of "bandwidth" to the meaning in signal processing.
---
The rate that a connection achieves in practice is called its _throughput_, which is at most its bandwidth.

This meaning grew out of the signal-processing meaning: a channel that carries a wider band of frequencies can carry more bits per second.
