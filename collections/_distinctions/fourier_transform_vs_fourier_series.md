---
published: false
title: Fourier Transform vs. Fourier Series
kind: siblings
areas: [analysis]
summary: >
  The [Fourier series](/dictionary/definitions/fourier-series) and the [Fourier transform](/dictionary/definitions/fourier-transform) both break a signal into [waves](/dictionary/definitions/wave) of different frequencies.
  The Fourier series is for a [periodic](/dictionary/definitions/periodic) signal: it uses only the frequencies that are whole-number multiples of the signal's [frequency](/dictionary/definitions/frequency-oscillation), so its spectrum is a list of numbers $c_n$.
  The Fourier transform is for a signal on the whole real [line](/dictionary/definitions/line) whose integral $\int_{-\infty}^{\infty} \abs{f(t)} \dt$ is finite: it uses every frequency, so its spectrum is a function $\hat{f}(\omega)$.
figure:
  widget: fourier-spectrum
  params:
    period: 4
    terms: 5
  alt: "A rectangular pulse of width 1, either repeated with period T or alone. For the repeated pulses, the spectrum is a set of vertical lines at the frequencies 2πn/T, whose heights T c_n lie on the Fourier transform of one pulse, 2 sin(ω/2)/ω; as T grows, the lines crowd together under that curve. For one pulse, the spectrum is the curve itself. The period, the number of terms of the partial sum, and the kind of signal can be changed."
terms:
  - fourier_series
  - fourier_transform
examples_note: >-
  Each cell is the Fourier series or the Fourier transform of the signal in that row.
examples:
  - example: the_signal_f_t_eq_sin_t_plus_one_half_sin_3t
  - example: the_square_wave_f_t_eq_sgn_sin_t
  - example: the_rectangular_pulse_s_t_eq_1_for_0_leq_t_lt_1
  - example: f_t_eq_e_minus_t_for_all_t_in_reals
see_also:
  - fourier_series_vs_laurent_series
---
### From series to transform

Repeating a pulse $f$ with period $T$ gives a [periodic](/dictionary/definitions/periodic) signal, whose Fourier coefficients are samples of the [Fourier transform](/dictionary/definitions/fourier-transform) of the single pulse:

$$c_n = \frac{1}{T} \hat{f}\left( \frac{2 \pi n}{T} \right).$$

As $T$ grows, the frequencies $2 \pi n / T$ get closer together, and the [Fourier series](/dictionary/definitions/fourier-series) $\sum_n c_n e^{i 2 \pi n t / T}$ becomes the integral

$$f(t) = \frac{1}{2 \pi} \int_{-\infty}^{\infty} \hat{f}(\omega) \, e^{i \omega t} \diff{\omega},$$

which is the inverse Fourier transform.
The figure above shows the [lines](/dictionary/definitions/line) $T c_n$ filling in the curve $\hat{f}$.

### Periodic signals and impulses

The integral that defines the Fourier transform diverges for a periodic signal that is not $0$, such as $\sin t$.
In the theory of distributions, the Fourier transform of a periodic signal is defined anyway: it is a train of impulses, $2 \pi c_n \, \delta(\omega - n \omega_0)$, one at each [frequency](/dictionary/definitions/frequency-oscillation) of the Fourier series.

### Discrete versions

For signals sampled at discrete times, the corresponding tools are the discrete-time Fourier transform and, for finitely many samples, the discrete Fourier transform, which is computed by the fast Fourier transform.
