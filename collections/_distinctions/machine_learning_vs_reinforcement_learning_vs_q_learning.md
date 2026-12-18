---
published: false
title: Machine Learning vs. Reinforcement Learning vs. Q-Learning
kind: hierarchy
areas: [computing, control]
summary: >
  Machine learning, reinforcement learning, and Q-learning are nested: each is a special case of the one before it.
  [Machine learning](/dictionary/definitions/machine-learning) is the use of data, instead of rules written by a programmer, to choose how a program performs a task.
  [Reinforcement learning](/dictionary/definitions/reinforcement-learning) is the part of machine learning in which a program learns how to act from rewards that it receives for its actions, without being told the correct actions.
  [Q-learning](/dictionary/definitions/q-learning) is one reinforcement learning algorithm, which estimates the value $Q(s, a)$ of each action $a$ in each state $s$.
relation: Q-learning ⊂ reinforcement learning ⊂ machine learning
terms:
  - machine_learning
  - reinforcement_learning
  - q_learning
examples:
  - example: a_thermostat_that_turns_a_heater_on_below_19_c_and_off_above_21_c
  - example: a_spam_filter_trained_on_emails_labeled_spam_or_not_spam
  - example: a_robot_that_learns_to_walk_by_policy_gradient
  - example: a_program_that_learns_tic_tac_toe_by_q_learning
---
## The three kinds of machine learning

[Machine learning](/dictionary/definitions/machine-learning) is often split into three kinds, by the data that the program learns from.

- In _supervised learning_, the data are examples with the correct answers, such as emails labeled as spam or not spam.
- In _unsupervised learning_, the data have no answers, and the program finds structure in them, such as groups of similar customers.
- In _reinforcement learning_, the program collects its own data by acting, and the only feedback is a reward, which says how good the outcome was but not which action would have been best.

## Reinforcement learning and control

[Reinforcement learning](/dictionary/definitions/reinforcement-learning) solves the same problem as [optimal control](/dictionary/definitions/optimal-control) of a [Markov decision process](/dictionary/definitions/markov-decision-process), but without a [model](/dictionary/definitions/model-control-system) of the transition probabilities and rewards.
