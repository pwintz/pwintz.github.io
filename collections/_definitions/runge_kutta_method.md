---
published: false
title: Runge–Kutta Method
term: Runge–Kutta method
applies_to: differential equations
synonyms: [RK method]
levels:
  high-school:
    text: |-
      Consider a quantity $x$ that changes with time $t$, whose rate of change is given by a formula $f(t, x)$, and whose value $x_0$ at the time $t_0$ is known.
      A _Runge–Kutta method_ approximates the values of $x$ at the times $t_1 = t_0 + h$, $t_2 = t_0 + 2h$, and so on, for a small time step $h$.
      Each step computes the rate of change at several trial points within the step, and then moves along a [straight line](/dictionary/definitions/line) whose slope is a [weighted average](/dictionary/definitions/weighted-average) of these rates of change.
    figure:
      widget: runge-kutta
      params:
        view: step
        method: rk4
        methods: [euler, midpoint, rk4]
        h: 1
      caption: |-
        One step of a Runge–Kutta method for $x^{\prime} = x \cos t$ with $x(0) = 1$, whose solution is $x(t) = e^{\sin t}$.
        Choose the method and set $h$.
      alt: "One step of size h of the forward Euler method, the midpoint method, or the classical Runge–Kutta method for x′ = x cos t from x(0) = 1: the slopes k₁ to k₄ computed at the trial points, the step to x₁ along a weighted average of the slopes, and the exact value x(h). The method and h can be changed."
  undergraduate:
    text: |-
      Consider the initial value problem

      $$x^{\prime}(t) = f(t, x(t)), \quad x(t_0) = x_0,$$

      where $x(t) \in \reals^d$, and a step size $h > 0$ with the times $t_n = t_0 + n h$.
      An $s$-stage _Runge–Kutta method_ is given by coefficients $a_{ij}$, $b_i$, and $c_i$ for $i, j \in \setdef{1, \dots, s}$.
      The method approximates $x(t_n)$ by the sequence $x_0, x_1, x_2, \dots$ defined by

      $$x_{n+1} = x_n + h \sum_{i=1}^{s} b_i k_i,$$

      where the _stages_ $k_1, \dots, k_s \in \reals^d$ are slopes such that, for each $i \in \setdef{1, \dots, s}$,

      $$k_i = f\Big(t_n + c_i h,\ x_n + h \sum_{j=1}^{s} a_{ij} k_j\Big).$$
    figure:
      widget: runge-kutta
      params:
        view: values
        methods: [euler, midpoint, rk4]
        h: 0.5
      caption: |-
        The forward Euler method, the midpoint method, and the classical Runge–Kutta method for $x^{\prime} = x \cos t$ with $x(0) = 1$, and the solution $x(t) = e^{\sin t}$.
        Set $h$.
      alt: "The values of the forward Euler method, the midpoint method, and the classical Runge–Kutta method for x′ = x cos t with x(0) = 1 from t = 0 to 2π, compared with the solution e^(sin t), and the largest error of each method. The step size h can be changed."
properties:
  - |-
    A Runge–Kutta method is _explicit_ if $a_{ij} = 0$ for every $j \geq i$, so that each slope $k_i$ is computed directly from $k_1, \dots, k_{i-1}$.
    Otherwise, the method is _implicit_, and each step solves a system of equations for the slopes $k_1, \dots, k_s$.
  - |-
    The [forward Euler method](/dictionary/definitions/forward-euler-method) is the explicit Runge–Kutta method with one stage, $c_1 = 0$, $a_{11} = 0$, and $b_1 = 1$.
  - |-
    The [backward Euler method](/dictionary/definitions/backward-euler-method) is the implicit Runge–Kutta method with one stage and $a_{11} = b_1 = c_1 = 1$.
  - |-
    The _classical Runge–Kutta method_ (RK4) is the explicit method with four stages

    $$\begin{aligned}
    k_1 &= f(t_n, x_n), \\
    k_2 &= f\big(t_n + \tfrac{h}{2},\ x_n + \tfrac{h}{2} k_1\big), \\
    k_3 &= f\big(t_n + \tfrac{h}{2},\ x_n + \tfrac{h}{2} k_2\big), \\
    k_4 &= f(t_n + h,\ x_n + h k_3),
    \end{aligned}$$

    and the update

    $$x_{n+1} = x_n + \frac{h}{6} (k_1 + 2 k_2 + 2 k_3 + k_4).$$

    For example, see [one classical Runge–Kutta step of size $h = 0.1$ for $x^{\prime} = -x$, starting from $x(0) = 1$](/dictionary/examples/one-classical-runge-kutta-step-of-size-0-1-for-x-prime-eq-minus-x).
  - |-
    A Runge–Kutta method has _order_ $p$ if, for every smooth $f$, the error $\abs{x_n - x(t_n)}$ at a fixed time $t_n$ is at most a constant times $h^p$.
    The [forward Euler method](/dictionary/definitions/forward-euler-method) has order $1$, the midpoint method, which moves along the slope $k_2$ at the trial point $x_n + (h/2) k_1$ at the time $t_n + h/2$, has order $2$, and the classical Runge–Kutta method has order $4$.
  - |-
    If $f$ is [Lipschitz continuous](/dictionary/definitions/lipschitz-continuous), then a Runge–Kutta method is [convergent](/dictionary/definitions/convergent-scheme) if and only if

    $$\sum_{i=1}^{s} b_i = 1.$$
  - |-
    An explicit Runge–Kutta method of order $p$ has at least $p$ stages.
    If $p \geq 5$, then an explicit Runge–Kutta method of order $p$ has at least $p + 1$ stages.
  - |-
    For the test equation $x^{\prime} = \lambda x$, each step of a Runge–Kutta method multiplies $x_n$ by a factor $R(h \lambda)$, where $R$ is called the _stability function_ of the method.
    For the classical Runge–Kutta method,

    $$R(z) = 1 + z + \frac{z^2}{2} + \frac{z^3}{6} + \frac{z^4}{24}.$$
  - |-
    The stability function of an explicit Runge–Kutta method is a [polynomial](/dictionary/definitions/polynomial), so $\abs{R(z)} > 1$ for large $\abs{z}$.
    So no explicit Runge–Kutta method is A-stable, and explicit methods need small steps for stiff equations.
  - |-
    An _embedded pair_ is two Runge–Kutta methods of different orders that share their slopes $k_1, \dots, k_s$.
    The difference between their values $x_{n+1}$ estimates the error of the step, which an adaptive solver uses to choose each step size.
    For example, MATLAB's `ode45` and SciPy's `solve_ivp` use the Dormand–Prince pair, of orders $4$ and $5$.
figures:
  order:
    widget: runge-kutta
    params:
      view: error
      methods: [euler, midpoint, rk4]
      h: 0.1
    caption: |-
      The error at $t = 2$ against the step size $h$ for $x^{\prime} = x \cos t$ with $x(0) = 1$, on logarithmic axes.
      Set $h$.
    alt: "The error at t = 2 of the forward Euler method, the midpoint method, and the classical Runge–Kutta method for x′ = x cos t with x(0) = 1, against the step size h from 0.01 to 1, on logarithmic axes. The errors lie on lines of slopes 1, 2, and 4. For the chosen h, the error of each method and the factor by which halving h divides it are given."
---
### Order of Accuracy

The figure below shows the error of three Runge–Kutta methods at $t = 2$ against the step size $h$, on logarithmic axes.
The error of a method of order $p$ is about $C h^p$ for a constant $C$, so its graph on logarithmic axes is close to a [line](/dictionary/definitions/line) of slope $p$.
Halving $h$ divides the error by about $2^p$: by about $2$ for the [forward Euler method](/dictionary/definitions/forward-euler-method), by about $4$ for the midpoint method, and by about $16$ for the classical Runge–Kutta method.

{% include dictionary-figure.html name="order" %}

Each step of an explicit $s$-stage method evaluates $f$ a total of $s$ times, so a step of the classical method costs about as much as four forward Euler steps.
The higher order more than pays for the extra evaluations.
With $80$ evaluations of $f$ for the equation in the figure, the forward Euler method ($80$ steps) has error $0.019$ at $t = 2$, the midpoint method ($40$ steps) has error $1.8 \times 10^{-4}$, and the classical method ($20$ steps) has error $1.1 \times 10^{-6}$.

### Butcher Tableau

The coefficients of a Runge–Kutta method are often listed in a table called its _Butcher tableau_:

$$\begin{array}{c|ccc}
c_1 & a_{11} & \cdots & a_{1s} \\
\vdots & \vdots & & \vdots \\
c_s & a_{s1} & \cdots & a_{ss} \\
\hline
 & b_1 & \cdots & b_s
\end{array}$$

The Butcher tableau of the classical Runge–Kutta method is

$$\begin{array}{c|cccc}
0 & & & & \\
1/2 & 1/2 & & & \\
1/2 & 0 & 1/2 & & \\
1 & 0 & 0 & 1 & \\
\hline
 & 1/6 & 1/3 & 1/3 & 1/6
\end{array}$$

The entries left blank are zero.
In an explicit method, every entry on or above the diagonal of the matrix $[a_{ij}]$ is zero, so those entries are left blank.
