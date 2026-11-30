---
title: Right Limit
term: right limit
applies_to: functions of a real variable
synonyms: [right-hand limit, limit from the right, '$\lim_{x \to a^{+}} f(x)$']
levels:
  high-school:
    text: |-
      Consider a function $f$ and a number $a$, and let $x$ move toward $a$ through numbers greater than $a$, from the right of $a$ on the number line.
      If $f(x)$ gets as close as we like to a number $L$ once $x$ is close enough to $a$ (and greater than $a$), then $L$ is the _right limit_ of $f$ at $a$, written

      $$\lim_{x \to a^{+}} f(x) = L.$$

      The value $f(a)$ does not affect the right limit, and $f$ need not be defined at $a$.
  undergraduate:
    text: |-
      Consider a function $f$ defined on an interval to the right of $a$.
      We write $\lim_{x \to a^{+}} f(x) = L$, and call $L$ the _right limit_ of $f$ at $a$, if for every $\varepsilon > 0$ there is a $\delta > 0$ such that

      $$\abs{f(x) - L} < \varepsilon \quad \text{whenever } a < x < a + \delta.$$
---
