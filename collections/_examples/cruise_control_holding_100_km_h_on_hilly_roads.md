---
title: 'Cruise control holding 100 km/h on hilly roads'
level: elementary
is: [regulation]
is_not: [
  tracking,
  extremum_seeking_control,
  optimization_problem
]
why:
  regulation: >-
    Cruise control holding $100$ km/h on hilly roads is regulation, because the set point is constant, and the hills act as disturbances.
  tracking: >-
    Cruise control holding $100$ km/h on hilly roads is not tracking, because the reference does not change.
  extremum_seeking_control: >-
    Cruise control holding $100$ km/h is not extremum seeking control, because the target speed is given to the controller, which does not search for an unknown speed that makes some quantity largest or smallest.
  optimization_problem: >-
    Cruise control holding $100$ km/h on hilly roads is not an optimization problem, because the controller holds a given speed, instead of searching for an input that makes some quantity as small or as large as possible.
---
