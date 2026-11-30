---
title: Fourier Transform
term: Fourier transform
applies_to: functions
synonyms: ["$\\hat{f}$", "$\\mathcal{F}f$"]
levels:
  high-school:
    text: |-
      Consider a signal, such as a sound.
      The _Fourier transform_ of the signal breaks it into sine waves of different frequencies, and finds how much of each frequency it contains.
    figure:
      widget: function-plot
      aspect: 2 / 1
      params:
        x: [0, 12.57]
        y: [-1.6, 1.6]
        var: t
        curves:
          - { f: "sin(t) + 0.5 sin(3t)", key: "f(t) = \\sin t + \\tfrac{1}{2} \\sin 3t" }
          - { f: "sin(t)", dash: true, key: "\\sin t" }
          - { f: "0.5 sin(3t)", dash: true, key: "\\tfrac{1}{2} \\sin 3t" }
      caption: |-
        A signal $f(t) = \sin t + \tfrac{1}{2} \sin 3t$ and the two sine waves that add up to it, with frequencies in the ratio $1 : 3$.
      alt: A wavy curve, and two dashed sine waves, one slow with height 1 and one three times as fast with height one half, which add up to the wavy curve.
  undergraduate:
    text: |-
      Consider an integrable function $f : \reals \to \complexes$.
      The _Fourier transform_ of $f$ is

      $$\hat{f}(\omega) = \int_{-\infty}^{\infty} f(t) e^{-i \omega t} \dt.$$
---
Conventions differ in where the factor of $2\pi$ goes: some authors use $e^{-2\pi i \xi t}$, and others put $\frac{1}{\sqrt{2\pi}}$ in front.
