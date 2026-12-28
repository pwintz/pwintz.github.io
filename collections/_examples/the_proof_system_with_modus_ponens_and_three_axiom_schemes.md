---
published: false
title: The proof system with modus ponens and three axiom schemes
level: undergraduate
detail: |-
  The only rule of inference is [modus ponens](/dictionary/examples/modus-ponens), and the logical axioms are all of the instances of the following formula schemes:

  1. $\alpha \implies (\beta \implies \alpha)$,
  2. $(\alpha \implies (\beta \implies \gamma)) \implies ((\alpha \implies \beta) \implies (\alpha \implies \gamma))$, and
  3. $(\neg \alpha \implies \neg \beta) \implies (\beta \implies \alpha)$.
description: |-
  This is a proof system for propositional logic with the connectives $\neg$ and $\implies$.
  The other connectives are abbreviations, such as $\varphi \lor \psi$ for $\neg \varphi \implies \psi$.
is: [
  proof_system,
  hilbert_system,
  sound_proof_system
]
is_not: [natural_deduction]
why:
  proof_system: >-
    The system with modus ponens and three axiom schemes is a proof system, because it consists of a set of logical axioms and a set of rules of inference.
  hilbert_system: >-
    The system with modus ponens and three axiom schemes is a Hilbert system, because each step of a deduction is a premise, an instance of an axiom scheme, or a formula inferred from two earlier formulas by modus ponens.
  sound_proof_system: >-
    The system with modus ponens and three axiom schemes is sound, because every instance of the three axiom schemes is a tautology and modus ponens is a sound rule of inference.
  natural_deduction: >-
    The system with modus ponens and three axiom schemes is not natural deduction, because no rule discharges a temporary assumption.
---
See [this example](/dictionary/examples/p-implies-p) for a deduction in this proof system.
