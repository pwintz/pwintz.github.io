---
published: false
title: 'Finding the delay between two microphones'' recordings of one sound'
level: undergraduate
is: [cross_correlation]
is_not: [matched_filter]
why:
  cross_correlation: >-
    Finding the delay between two microphones' recordings of one sound uses their cross-correlation, which peaks at the shift that lines up the two recordings.
  matched_filter: >-
    Finding the delay between two microphones' recordings of one sound does not use a matched filter, because neither recording is a known pulse: both are noisy recordings of a sound that is not known in advance.
---
The delay tells which direction the sound came from, which is how some microphone arrays and animals locate sounds.
