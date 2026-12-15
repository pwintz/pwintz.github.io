---
published: false
title: Output Strictly Passive System
term: output strictly passive
applies_to: input-output systems
levels:
  graduate:
    context: nonlinear control
    text: |-
      Consider a system with input $\vect{u}$, output $\vect{y}$, and a storage function $V$.
      The system is _output strictly passive_ if

      $$\vect{u}\trans \vect{y} \geq \dot{V} + \vect{y}\trans \rho(\vect{y})$$

      for some function $\rho$ such that $\vect{y}\trans \rho(\vect{y}) > 0$ for all $\vect{y} \neq \vect{0}$.
      If only $\vect{u}\trans \vect{y} \geq \dot{V} + \vect{y}\trans \rho(\vect{y})$ holds, without the sign condition, then the system is _output-feedback passive_.
---
