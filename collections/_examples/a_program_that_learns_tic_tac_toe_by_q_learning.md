---
published: false
title: 'A program that learns to play tic-tac-toe with the Q-learning update, from the reward $+1$ for a win and $-1$ for a loss'
level: undergraduate
description: >-
  The program keeps a table of values $Q(s, a)$, one for each board $s$ and each empty square $a$, plays many games, and updates the value of each move after it sees the next board and the reward.
is: [
  machine_learning,
  reinforcement_learning,
  q_learning
]
why:
  machine_learning: >-
    A program that learns tic-tac-toe with the Q-learning update is machine learning, because it improves its play by using the data from the games that it plays, not by rules that a programmer wrote.
  reinforcement_learning: >-
    A program that learns tic-tac-toe with the Q-learning update is reinforcement learning, because it learns which moves to make only from the boards it sees and the rewards it receives for winning and losing.
  q_learning: >-
    A program that learns tic-tac-toe with the Q-learning update uses Q-learning, because it estimates the value $Q(s, a)$ of each move $a$ on each board $s$ and updates it toward the reward plus the best value on the next board.
---
