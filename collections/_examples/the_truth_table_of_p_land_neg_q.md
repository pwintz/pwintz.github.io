---
title: 'The truth table of $p \land \neg q$'
level: high-school
detail: |-
  $$\begin{array}{cc|c}
  p & q & p \land \neg q \\ \hline
  \text{true} & \text{true} & \text{false} \\
  \text{true} & \text{false} & \text{true} \\
  \text{false} & \text{true} & \text{false} \\
  \text{false} & \text{false} & \text{false}
  \end{array}$$
is: [truth_table]
is_not: [truth_assignment]
why:
  truth_table: >-
    The truth table of $p \land \neg q$ is a truth table, because the table has one row for each of the four truth assignments on $p$ and $q$ and lists the truth value of $p \land \neg q$ in each row.
  truth_assignment: |-
    The truth table of $p \land \neg q$ is not a truth assignment, because the truth table lists all four truth assignments on $p$ and $q$, one in each row, together with the truth value of $p \land \neg q$ under each one.
    A single truth assignment is one row of the table, such as $p$ true and $q$ false.
---
