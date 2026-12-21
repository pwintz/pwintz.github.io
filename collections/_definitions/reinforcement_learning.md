---
published: false
title: Reinforcement Learning
term: reinforcement learning
applies_to: algorithms
synonyms: [RL]
levels:
  high-school:
    text: |-
      _Reinforcement learning_ is a kind of [machine learning](/dictionary/definitions/machine-learning) in which a program, called an _agent_, learns how to act by trying actions in an environment and receiving rewards or penalties, with the goal of collecting as much reward as possible over time.
    figure:
      widget: diagram
      aspect: 2 / 1
      params:
        choice_label: 'Kind of learning:'
        choices:
          - label: Reinforcement learning
            nodes:
              - { id: agent, text: "agent", x: 0, y: 0 }
              - { id: env, text: "environment", x: 3, y: 0 }
            edges:
              - { from: agent, to: env, via: [[0, -1], [3, -1]], text: "action" }
              - { from: env, to: agent, via: [[3, 1], [0, 1]], text: "new state and reward" }
          - label: Supervised learning
            nodes:
              - { id: data, text: "examples, each\nwith its right answer", x: 0, y: 0 }
              - { id: program, text: "program", x: 3, y: 0 }
            edges:
              - { from: data, to: program, text: "learns from" }
      alt: "Two kinds of machine learning, chosen by the reader. Reinforcement learning is a loop: the agent chooses an action, and the environment responds with a new state and a reward, from which the agent learns. Supervised learning, which is not reinforcement learning, has no actions, environment, or rewards: a program learns from examples that come with their right answers."
  undergraduate:
    text: |-
      Consider an agent that interacts with an environment over time, modeled as a [Markov decision process](/dictionary/definitions/markov-decision-process) whose transition probabilities and rewards the agent does not know.
      _Reinforcement learning_ is the problem of finding a policy, a rule that chooses an action in each state, that maximizes the expected total discounted reward, using only the states, actions, and rewards that the agent observes while acting.
properties:
  - |-
    Reinforcement learning is a kind of [machine learning](/dictionary/definitions/machine-learning).
  - |-
    A reinforcement learning agent must balance _exploration_, trying actions to learn about them, with _exploitation_, choosing the actions that look best so far.
---
### Model-free and model-based methods

- _Model-free_ methods, such as [Q-learning](/dictionary/definitions/q-learning) and policy [gradient](/dictionary/definitions/gradient) methods, learn a [value function](/dictionary/definitions/value-function) or a policy directly from experience.
- _Model-based_ methods learn a [model](/dictionary/definitions/model-control-system) of the transitions and rewards and then plan with it, for example by [dynamic programming](/dictionary/definitions/dynamic-programming).

### Reinforcement learning and optimal control

Reinforcement learning and [optimal control](/dictionary/definitions/optimal-control) solve the same kind of problem: choose actions over time to optimize a total reward or cost.
Optimal control usually starts from a known model of the system, such as a [differential equation](/dictionary/definitions/differential-equation), while reinforcement learning learns from samples of the system's behavior.
The reward in reinforcement learning plays the role of the negative of the cost in optimal control, and the [Bellman equation](/dictionary/definitions/dynamic-programming) is central to both.
