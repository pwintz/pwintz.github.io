---
published: false
title: 'The truth table of the disjunction $p \lor q$'
level: high-school
detail: |-
  $$\begin{array}{cc|c}
  p & q & p \lor q \\ \hline
  \text{true} & \text{true} & \text{true} \\
  \text{true} & \text{false} & \text{true} \\
  \text{false} & \text{true} & \text{true} \\
  \text{false} & \text{false} & \text{false}
  \end{array}$$
is: [truth_table]
why:
  truth_table: >-
    The truth table of $p \lor q$ is a truth table, because the table has one row for each of the four truth assignments on $p$ and $q$ and lists the truth value of $p \lor q$ in each row.
---
The disjunction $p \lor q$ ("$p$ or $q$") is false only when $p$ and $q$ are both false.
In particular, $p \lor q$ is true when $p$ and $q$ are both true, so "or" in logic is the inclusive "or."
