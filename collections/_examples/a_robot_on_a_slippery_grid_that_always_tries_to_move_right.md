---
published: false
title: 'A robot on a slippery grid that tries to move right at every step'
level: high-school
description: >-
  When the robot tries to move right, the robot moves right with probability $0.8$ and slips up or down with probability $0.1$ each.
is: [markov_chain]
is_not: [markov_decision_process]
why:
  markov_chain: >-
    A robot on a slippery grid that tries to move right at every step is a Markov chain, because the robot follows a fixed rule, so the probabilities of the next square depend only on the current square.
  markov_decision_process: >-
    A robot on a slippery grid that tries to move right at every step is not a Markov decision process, because the robot makes no choices: its rule fixes the same action at every step.
---
