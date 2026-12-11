---
published: false
title: Tracking vs. Source Seeking
kind: siblings
areas: [control]
summary: >
  Tracking and source seeking are control problems in which a system must be brought to a target.
  In [tracking](/dictionary/definitions/tracking), the target is a reference $r(t)$ that is given to the controller, so the controller can compute the error between the output and the reference and act to make it small.
  In [source seeking](/dictionary/definitions/source-seeking), the target is the location of the source of a signal, such as a gas leak, that the controller does not know; the controller measures only the strength of the signal where the vehicle is, so it must search for the source.
terms:
  - tracking
  - source_seeking
examples:
  - example: a_drone_following_a_car_whose_gps_position_it_receives
  - example: a_robot_arm_following_a_moving_conveyor_belt
  - example: a_robot_finding_a_gas_leak_by_measuring_gas_concentration
  - example: a_bacterium_swimming_toward_food_by_sensing_the_foods_concentration
  - example: a_drone_following_a_moving_radio_beacon_by_its_signal_strength
    why: >-
      A drone following a moving radio beacon by its signal strength has the goal of tracking, to stay with a moving target, but the information of source seeking: the drone measures only the signal strength, not the beacon's position, so it cannot compute its tracking error and must keep searching.
see_also:
  - regulation_vs_tracking_vs_stabilization
  - tracking_vs_rendezvous
  - optimization_problem_vs_extremum_seeking_control
---
## Notes

- [Source seeking](/dictionary/definitions/source-seeking) is often solved by [extremum seeking control](/dictionary/definitions/extremum-seeking-control), with the vehicle's position as the input and the measured signal strength as the output to maximize.
- "Tracking" appears in the names of some problems that are not tracking in the sense of control theory.
  For example, see [maximum power point tracking of a solar panel by perturb and observe](/dictionary/examples/maximum-power-point-tracking-of-a-solar-panel-by-perturb-and-observe), which searches for an unknown maximum, like source seeking.
- In estimation, _target tracking_ means estimating the position of a moving target from measurements, such as radar returns, without controlling anything.
