---
published: false
title: Bode Form
term: Bode form
applies_to: transfer functions
synonyms: [time-constant form]
levels:
  undergraduate:
    text: |-
      Consider a rational [transfer function](/dictionary/definitions/transfer-function) $G(s)$ with real [poles](/dictionary/definitions/pole) and [zeros](/dictionary/definitions/transmission-zero).
      The _Bode form_ of $G$ writes $G$ as a constant gain times a power of $s$ times factors of the form $\tau s + 1$:

      $$G(s) = K_0 \, s^{k} \, \frac{(\tau_1 s + 1)(\tau_2 s + 1) \cdots (\tau_m s + 1)}{(\tau_a s + 1)(\tau_b s + 1) \cdots (\tau_n s + 1)},$$

      where $K_0$ is a real number, $k$ is an [integer](/dictionary/definitions/integer), and the time constants $\tau_i$ are nonzero [real numbers](/dictionary/definitions/real-number).
      Complex pairs of poles or zeros appear as quadratic factors $(s / \omega_n)^2 + 2 \zeta (s / \omega_n) + 1$.
properties:
  - |-
    Each factor of the Bode form, other than $K_0$ and $s^k$, equals $1$ at $s = 0$.
  - |-
    If $k = 0$, then $K_0$ is the DC gain $G(0)$.
  - |-
    The breakpoints of the asymptotes of the [Bode plot](/dictionary/definitions/bode-plot) are at the frequencies $\omega = 1 / \abs{\tau_i}$.
---
### Why the Bode form

The Bode form makes each factor's [frequency response](/dictionary/definitions/frequency-response) easy to sketch: $\tau s + 1$ is about $1$ for $\omega \ll 1/\abs{\tau}$ and about $\tau s$ for $\omega \gg 1/\abs{\tau}$.
On the log-log axes of a Bode magnitude plot, the factors add, and $K_0 s^k$ is a [straight line](/dictionary/definitions/line) through $\abs{K_0}$ at $\omega = 1$ with slope $20 k$ dB per decade.

### Bode form vs. pole-zero form

The _pole-zero form_ (or root-locus form) writes the same [transfer function](/dictionary/definitions/transfer-function) with monic factors:

$$G(s) = K \frac{(s - z_1) \cdots (s - z_m)}{(s - p_1) \cdots (s - p_n)}.$$

The two gains differ: for a pole $p = -1/\tau$ and a zero $z = -1/\tau_1$, $(s - z)/(s - p) = (\tau / \tau_1) (\tau_1 s + 1)/(\tau s + 1)$.
The pole-zero form suits the [root locus](/dictionary/definitions/root-locus), and the Bode form suits the [Bode plot](/dictionary/definitions/bode-plot).
