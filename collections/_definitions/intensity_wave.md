---
published: false
title: Intensity (of a Wave)
term: intensity (of a wave)
applies_to: waves
synonyms: ['$I$']
levels:
  high-school:
    text: |-
      Consider a [wave](/dictionary/definitions/wave), such as sound or light, that carries [energy](/dictionary/definitions/energy) as the wave travels, and a small flat surface that faces the direction in which the wave travels.
      The _intensity_ of the wave is the power that the wave carries through the surface, divided by the area of the surface:

      $$I = \frac{P}{A}.$$

      Intensity is measured in watts per square meter (W/m²).
  undergraduate:
    text: |-
      Consider a [wave](/dictionary/definitions/wave) whose [energy](/dictionary/definitions/energy) flux density at a point is $\vect{S}(t)$, which is the power per unit area carried by the wave, in the direction in which the energy flows (such as the Poynting vector of an electromagnetic wave).
      The _intensity_ of the wave at the point is the time average of the magnitude of the energy flux density:

      $$I = \langle \norm{\vect{S}(t)} \rangle.$$
properties:
  - |-
    The intensity of a [wave](/dictionary/definitions/wave) is proportional to the square of its [amplitude](/dictionary/definitions/amplitude).
  - |-
    The intensity of a [wave](/dictionary/definitions/wave) that spreads out equally in all directions from a point source with power $P$ falls with the square of the distance $r$ from the source (the inverse-square law):

    $$I = \frac{P}{4 \pi r^2}.$$
  - |-
    The intensity of a sound [wave](/dictionary/definitions/wave) with root-mean-square pressure $p_{\mathrm{rms}}$, in a medium with density $\rho$ and [wave speed](/dictionary/definitions/wave-speed) $c$, is $I = p_{\mathrm{rms}}^2 / (\rho c)$.
  - |-
    The loudness of sound is often given by its _sound intensity level_, in decibels:

    $$L = 10 \log_{10} \frac{I}{I_0} \text{ dB},$$

    where $I_0 = 10^{-12}$ W/m² is about the quietest sound that people can hear.
---
In optics and radiometry, "intensity" has several meanings.
The power per unit area defined here is called _irradiance_ in radiometry, and _radiant intensity_ means the power per unit solid angle emitted by a source, in watts per steradian.
