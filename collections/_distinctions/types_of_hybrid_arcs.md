---
published: false
title: Types of Hybrid Arcs
kind: family
areas: [dynamics, control]
summary: >
  A [hybrid arc](/dictionary/definitions/hybrid-arc) flows in ordinary time $t$ and jumps, which increases the jump counter $j$, and its kind depends only on the shape of its [hybrid time domain](/dictionary/definitions/hybrid-time-domain).
  A [continuous](/dictionary/definitions/continuous-hybrid-arc) arc never jumps, and a [discrete](/dictionary/definitions/discrete-hybrid-arc) arc never flows.
  An [eventually continuous](/dictionary/definitions/eventually-continuous-hybrid-arc) arc has finitely many jumps and flows after the last one, and an [eventually discrete](/dictionary/definitions/eventually-discrete-hybrid-arc) arc has [bounded](/dictionary/definitions/bounded) ordinary time and jumps at the final ordinary time.
  A [complete](/dictionary/definitions/complete-solution) arc has an unbounded domain, a [Zeno](/dictionary/definitions/zeno-solution) arc is complete with bounded ordinary time, and a [genuinely Zeno](/dictionary/definitions/genuinely-zeno-hybrid-arc) arc is a Zeno arc whose ordinary time only approaches its final value.
relation:
  - relation: 'continuous ⇒ eventually continuous'
  - relation: 'discrete ⇒ eventually discrete'
  - relation: 'genuinely Zeno ⇒ Zeno ⇒ complete'
  - context: 'For a complete arc, exactly one of these holds:'
    relation: 'eventually continuous with unbounded ordinary time, eventually discrete, genuinely Zeno, or infinitely many jumps and unbounded ordinary time'
terms:
  - complete_solution
  - continuous_hybrid_arc
  - discrete_hybrid_arc
  - eventually_continuous_hybrid_arc
  - eventually_discrete_hybrid_arc
  - zeno_solution
  - genuinely_zeno_hybrid_arc
examples_note: >-
  Each row is a hybrid arc, described by its hybrid time domain or by the system it solves.
examples:
  - example: a_hybrid_arc_on_0_1_times_0
  - example: a_hybrid_arc_on_0_infinity_times_0
  - example: a_hybrid_arc_that_jumps_once_at_t_eq_1_and_then_flows_forever
  - example: a_hybrid_arc_on_0_times_0_1_2
  - example: a_hybrid_arc_that_flows_until_t_eq_1_and_then_jumps_forever
  - example: a_solution_of_the_bouncing_ball_with_a
  - example: a_solution_of_the_timer_dot_tau_eq_1_on_c_eq_0_1
see_also:
  - complete_vs_maximal_solutions
---
## Zeno and genuinely Zeno

A [Zeno](/dictionary/definitions/zeno-solution) arc that reaches its final ordinary time $T$ jumps over and over at $T$, so it is [eventually discrete](/dictionary/definitions/eventually-discrete-hybrid-arc), and a [model](/dictionary/definitions/model-control-system) can often rule out this behavior by checking the jump map alone.
A [genuinely Zeno](/dictionary/definitions/genuinely-zeno-hybrid-arc) arc, such as the bouncing ball's solution, flows for shorter and shorter intervals whose lengths add up to a finite total, and ruling it out needs both the flow and the jumps.
