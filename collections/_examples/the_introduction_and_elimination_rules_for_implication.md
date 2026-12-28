---
published: false
title: The introduction and elimination rules for $\implies$
level: undergraduate
detail: |-
  $$\frac{\begin{matrix} [\varphi] \\ \vdots \\ \psi \end{matrix}}{\varphi \implies \psi} \qquad \text{and} \qquad \frac{\varphi \qquad \varphi \implies \psi}{\psi}$$
description: |-
  Consider the proof system that has only these two rules and no logical axioms, for formulas built from propositional variables with $\implies$.
  The introduction rule, on the left, says that if $\psi$ is deduced from the temporary assumption $\varphi$, then $\varphi \implies \psi$ may be inferred without the assumption.
  The elimination rule, on the right, is [modus ponens](/dictionary/examples/modus-ponens).
is: [natural_deduction]
is_not: [hilbert_system]
why:
  natural_deduction: >-
    The proof system with the introduction and elimination rules for $\implies$ is natural deduction, because the introduction rule discharges the temporary assumption $\varphi$.
  hilbert_system: >-
    The proof system with the introduction and elimination rules for $\implies$ is not a Hilbert system, because the introduction rule uses a whole deduction of $\psi$ from $\varphi$, not only formulas in earlier steps.
---
See [this example](/dictionary/examples/p-implies-p) for a deduction that uses the introduction rule.
