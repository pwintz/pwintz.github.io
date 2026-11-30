---
published: false
title: 'Computing the motor torques that a robot arm needs to move its hand along a given path at a given speed'
level: undergraduate
is: [dynamics_mechanics]
is_not: [kinematics]
why:
  dynamics_mechanics: >-
    Computing the motor torques that a robot arm needs to follow a path is dynamics, called _inverse dynamics_, because the torques depend on the masses and inertias of the links, gravity, and the accelerations along the path.
  kinematics: >-
    Computing the motor torques that a robot arm needs is not kinematics, because torques are causes of motion, which kinematics leaves out.
    Kinematics does give the joint angles, velocities, and accelerations along the path, which inverse dynamics then uses.
---
