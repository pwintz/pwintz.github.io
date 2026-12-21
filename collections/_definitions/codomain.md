---
title: Codomain of a Function
term: codomain
applies_to: functions
synonyms: [target]
levels:
  high-school:
    text: |-
      Consider a function.
      The _codomain_ of the function is the set of values that its outputs are allowed to be.
      It can be larger than the set of outputs that actually occur: for $f(x) = x^2$ with real outputs, the codomain is all [real numbers](/dictionary/definitions/real-number), but only nonnegative numbers occur.
    figure:
      widget: set-map
      aspect: 16 / 9
      params:
        domain: ["1", "2", "3", "4"]
        codomain: ["5", "6", "7", "8"]
        codomains: [["5", "6", "7"], ["5", "6", "7", "8"], ["5", "6", "7", "8", "9"]]
        map: ["5", "6", "6", "7"]
        show: choose
        show_options: [codomain, range]
      alt: "A function f from the inputs 1 to 4 to its codomain Y, with a menu to choose Y and buttons that highlight the codomain or the set of outputs that occur. The outputs 5, 6, and 7 occur whichever Y is chosen. With Y = {5, 6, 7}, the codomain is the set of outputs; with Y = {5, 6, 7, 8} or {5, 6, 7, 8, 9}, it is larger, and no input maps to 8 or 9."
  undergraduate:
    text: |-
      Consider a function $f : X \to Y$.
      The _codomain_ of $f$ is the set $Y$.
      Every output is in $Y$, but not every element of $Y$ needs to be an output.
---
The codomain is part of the definition of a function.
For example, $x \mapsto x^2$ as a function $\reals \to \reals$ is not [surjective](/dictionary/definitions/surjective), but as a function $\reals \to [0, \infty)$ it is.
