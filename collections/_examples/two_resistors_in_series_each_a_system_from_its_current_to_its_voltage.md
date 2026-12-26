---
published: false
title: 'Two resistors in series, each a system from its current to its voltage'
level: undergraduate
description: >-
  Two resistors with resistances $R_1$ and $R_2$ are connected in series in an electric circuit, so the same current $i$ flows through both resistors.
  Each resistor is a system whose input is the current through the resistor and whose output is the voltage across the resistor, with the transfer function $R_1$ or $R_2$.
is: [parallel_connection]
is_not: [series_connection]
why:
  series_connection: >-
    Two resistors in series, each a system from its current to its voltage, are not a series connection of the two systems, despite the name, because the output of the first resistor, a voltage, is not the input of the second resistor, which is the current.
  parallel_connection: >-
    Two resistors in series, each a system from its current to its voltage, are a parallel connection of the two systems, because both resistors receive the same input, the current $i$, and the voltage across the pair is the sum $R_1 i + R_2 i$ of their outputs.
    So the resistances add, like the transfer functions of a parallel connection.
---
