---
published: false
title: Interception vs. Rendezvous
kind: hierarchy
areas: [control]
summary: >
  Interception and rendezvous are control problems of steering a vehicle to meet a moving target at some final time $t_f$.
  In [interception](/dictionary/definitions/interception), the vehicle must reach the target's position, $p(t_f) = p_{\mathrm{T}}(t_f)$, at any [velocity](/dictionary/definitions/velocity), so the vehicle usually meets the target at a nonzero relative velocity.
  In [rendezvous](/dictionary/definitions/rendezvous), the vehicle must also match the target's velocity, $v(t_f) = v_{\mathrm{T}}(t_f)$, so that the vehicle and the target stay together after $t_f$.
relation: rendezvous ⊂ interception
figure:
  widget: tracking-rendezvous
  params:
    show: [rendezvous, interception]
  caption: |-
    A moving target (gray), a vehicle that meets it with its velocity at time $t_f$ (orange), and a vehicle that reaches its position at time $t_f$ (green), at the meeting point (dashed circle), with their velocities (arrows); below, the distance from each vehicle to the target.
  alt: "An animation of a target moving along a curved path and two vehicles that start at rest away from it. Both vehicles reach the target's position at the final time t_f. The rendezvous vehicle arrives with the target's velocity and stays with the target, so its distance to the target stays zero after t_f. The intercepting vehicle arrives with a different velocity and moves on past the target, so its distance grows again after t_f."
terms:
  - interception
  - rendezvous
examples:
  - example: an_outfielder_running_to_catch_a_fly_ball
  - example: a_spacecraft_docking_with_a_space_station
    why: >-
      A spacecraft docking with a space station solves a rendezvous problem, and so an interception problem too, because the spacecraft must reach the station's position with the station's velocity; reaching the position at a different velocity would be a collision.
see_also:
  - tracking_vs_rendezvous
---
## Notes

- Every [rendezvous](/dictionary/definitions/rendezvous) [trajectory](/dictionary/definitions/trajectory) is an [interception](/dictionary/definitions/interception) trajectory, because a rendezvous reaches the target's position at $t_f$.
  In practice, "interception" usually means that the velocities are not matched, such as a missile that hits its target at a high relative speed.
- Rendezvous needs more control than interception: the condition on the [velocity](/dictionary/definitions/velocity) at $t_f$ adds as many conditions as the condition on the position does, so a rendezvous usually takes more effort (such as fuel) than an interception at the same time $t_f$.
- An interception can be the first phase of a rendezvous: the vehicle first closes in on the target and then, near it, matches the target's velocity.
