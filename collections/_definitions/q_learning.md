---
published: false
title: Q-Learning
term: Q-learning
applies_to: reinforcement learning algorithms
levels:
  undergraduate:
    text: |-
      Consider a [Markov decision process](/dictionary/definitions/markov-decision-process) with finitely many states and actions, rewards $r$, and a discount factor $\gamma$ such that $0 \leq \gamma < 1$.
      _Q-learning_ is a [reinforcement learning](/dictionary/definitions/reinforcement-learning) algorithm that keeps an estimate $Q(s, a)$ of the value of taking each action $a$ in each state $s$, and, after each observed step from the state $s$ with the action $a$ to the state $s^{\prime}$ with the reward $r$, updates the estimate by

      $$Q(s, a) \leftarrow Q(s, a) + \alpha \left( r + \gamma \max_{a^{\prime}} Q(s^{\prime}, a^{\prime}) - Q(s, a) \right),$$

      where $\alpha \in (0, 1]$ is a step size, called the _learning rate_.
properties:
  - |-
    Q-learning is model-free: it does not use or estimate the transition probabilities of the [Markov decision process](/dictionary/definitions/markov-decision-process).
  - |-
    Q-learning is off-policy: it learns the values of the optimal policy while following another policy, such as one that sometimes explores at random.
  - |-
    If every state-action pair is visited infinitely often and the learning rates decrease suitably, then the estimates $Q(s, a)$ converge with [probability](/dictionary/definitions/probability) $1$ to the optimal action values $Q^{\ast}(s, a)$.
  - |-
    The policy that chooses $\operatorname{argmax}_a Q^{\ast}(s, a)$ in each state $s$ is optimal.
---
### The optimal action values

The optimal action value $Q^{\ast}(s, a)$ is the expected total discounted reward from taking action $a$ in state $s$ and acting optimally afterward.
It satisfies the Bellman equation

$$Q^{\ast}(s, a) = \mathbb{E}\left[ r + \gamma \max_{a^{\prime}} Q^{\ast}(s^{\prime}, a^{\prime}) \right],$$

and the Q-learning update moves $Q(s, a)$ toward a sample of the right-hand side.

### Deep Q-learning

For problems with too many states to list, such as video games played from the pixels on the screen, _deep Q-networks_ replace the table $Q(s, a)$ with a neural network.

### The name

The "Q" is the letter that is traditionally used for the action-value function, as $V$ is used for the [value function](/dictionary/definitions/value-function) of states.
