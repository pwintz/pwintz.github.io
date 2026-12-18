---
published: false
title: 'The annulus $1/2 \leq r \leq 2$, for $\dot{r} = r (1 - r^2)$, $\dot{\theta} = 1$, and its limit cycle $r = 1$'
level: undergraduate
description: >-
  In polar coordinates $(r, \theta)$, solutions turn counterclockwise around the origin, and their distance $r$ from the origin moves toward $1$.
  The circle $r = 1$ is a [limit cycle](/dictionary/definitions/limit-cycle) that attracts every solution except the equilibrium at the origin.
figure:
  widget: plane
  aspect: 1 / 1
  params:
    x: [-2.4, 2.4]
    y: [-2.4, 2.4]
    field: ["x (1 - x^2 - y^2) - y", "y (1 - x^2 - y^2) + x"]
    drag_hint: Drag the start of a solution
    shapes:
      - { disk: [0, 0, 2], hole: 0.5, color: 0, name: D, label: 'D', label_at: [1.45, 1.45] }
      - { circle: [0, 0, 1], color: 1, label: 'r = 1', label_at: [0.71, -0.71], label_side: "se" }
      - { trajectory: s1, t: 8, color: 2 }
      - { trajectory: s2, t: 8, color: 2 }
      - { point: [0.5, 0], name: s1, drag: true, within: D, color: 2 }
      - { point: [-2, 0], name: s2, drag: true, within: D, color: 2 }
  alt: "The vector field of the system and the annulus D of points at distance between one half and 2 from the origin. At first, two solutions start on the inner and outer boundary circles of D, and they spiral toward the limit cycle r = 1 without leaving D. The reader can drag the starts of the solutions within D."
is: [trapping_region]
is_not: [basin_of_attraction]
why:
  trapping_region: >-
    The annulus $1/2 \leq r \leq 2$ is a trapping region of $\dot{r} = r (1 - r^2)$, $\dot{\theta} = 1$, because it is closed and bounded, and at its boundary the flow points into it: $\dot{r} = 3/8 > 0$ on the inner circle $r = 1/2$ and $\dot{r} = -6 < 0$ on the outer circle $r = 2$.
  basin_of_attraction: >-
    The annulus $1/2 \leq r \leq 2$ is not the basin of attraction of the limit cycle $r = 1$ of $\dot{r} = r (1 - r^2)$, $\dot{\theta} = 1$, because the solution from every point other than the origin converges to the limit cycle, so the basin is the whole plane without the origin.
---
