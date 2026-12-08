---
title: Preimage
term: preimage
applies_to: functions and sets
synonyms: [inverse image, "$f^{-1}$"]
levels:
  high-school:
    text: |-
      Consider a function $f$ and a set $B$ of possible outputs.
      The _preimage_ of $B$ under $f$ is the set of all inputs $x$ whose output $f(x)$ is in $B$.
    figure:
      widget: set-map
      aspect: 16 / 9
      params:
        domain: ["1", "2", "3", "4"]
        codomain: ["5", "6", "7", "8"]
        map: ["5", "6", "6", "7"]
        show: preimage
        edit: true
        b: ["6", "8"]
      caption: |-
        A function $f$, a set $B$ of possible outputs, and the preimage $f^{-1}(B)$.
      alt: "A function from the inputs 1 to 4 to the outputs 5 to 8. The set B contains the outputs 6 and 8, and its preimage is the inputs 2 and 3, which map to 6."
  undergraduate:
    text: |-
      Consider a function $f : X \to Y$ and a set $B \subseteq Y$.
      The _preimage_ of $B$ is

      $$f^{-1}(B) = \setdef{x \in X \suchthat f(x) \in B}.$$
properties:
  - |-
    For a function $f : X \to \reals$, the $c$-[level set](/dictionary/definitions/level-set) of $f$ is the preimage $f^{-1}(\setdef{c})$ of a single point, and the $c$-[sublevel set](/dictionary/definitions/sublevel-set) of $f$ is the preimage $f^{-1}((-\infty, c])$ of an interval.
  - |-
    Preimages preserve [unions](/dictionary/definitions/set-union), [intersections](/dictionary/definitions/set-intersection), and complements: $f^{-1}(A \cup B) = f^{-1}(A) \cup f^{-1}(B)$, $f^{-1}(A \cap B) = f^{-1}(A) \cap f^{-1}(B)$, and $f^{-1}(Y \setdiff B) = X \setdiff f^{-1}(B)$.
    [Images](/dictionary/definitions/image) preserve unions, but not always intersections or complements.
---
The preimage is always defined, even for functions with no inverse.