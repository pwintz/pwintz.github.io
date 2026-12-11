---
title: 'A quadcopter pointing north'
level: high-school
description: >-
  A quadcopter drone hovers with its rotors level and its nose pointing north, and the reference directions are north, east, and down.
is_not: [rotation]
values:
  heading: 'Heading $\psi = 0^\circ$ (north)'
  orientation_rigid_body: 'Aligned with the reference directions: yaw $0^\circ$, pitch $0^\circ$, roll $0^\circ$'
why:
  heading: >-
    The heading of a drone whose nose points north is $0^\circ$, because the heading is measured clockwise from north to the direction of the nose.
  orientation_rigid_body: >-
    The orientation of a level drone pointing north is aligned with the reference directions, because its nose points north, its right side points east, and its bottom points down.
    So the rotation matrix that describes its orientation is the identity matrix, and its yaw, pitch, and roll are all $0^\circ$.
  rotation: >-
    A quadcopter pointing north is not a rotation, because the quadcopter is not turning: its orientation describes how it sits, not a motion.
---
