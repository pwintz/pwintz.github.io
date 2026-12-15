---
published: false
title: Input Strictly Passive System
term: input strictly passive
applies_to: input-output systems
levels:
  graduate:
    context: nonlinear control
    text: |-
      Consider a system with input $\vect{u}$, output $\vect{y}$, and a storage function $V$.
      The system is _input strictly passive_ if

      $$\vect{u}\trans \vect{y} \geq \dot{V} + \vect{u}\trans \varphi(\vect{u})$$

      for some function $\varphi$ such that $\vect{u}\trans \varphi(\vect{u}) > 0$ for all $\vect{u} \neq \vect{0}$.
      If only $\vect{u}\trans \vect{y} \geq \dot{V} + \vect{u}\trans \varphi(\vect{u})$ holds, without the sign condition, then the system is _input-feedforward passive_.
---
