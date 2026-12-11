---
published: false
title: 'Seating students so that every chair is used, with some students sharing a chair'
level: elementary
figure:
  widget: set-map
  aspect: 3 / 2
  params:
    domain: ['\text{Ana}', '\text{Ben}', '\text{Cal}', '\text{Dee}']
    codomain: ["1", "2", "3"]
    map: ["1", "1", "2", "3"]
    name: '\text{seat}'
    domain_name: '\text{Students}'
    codomain_name: '\text{Chairs}'
    check: [injective, surjective, bijective]
  caption: |-
    Four students, three chairs, and an arrow from each student to the chair that the student sits in.
  alt: "Four students, Ana, Ben, Cal, and Dee, with arrows to the chairs 1, 2, and 3. Ana and Ben share chair 1, so the seating is surjective but not injective or bijective."
description: >-
  The function sends each student to a chair.
is: [surjective]
is_not: [
  injective,
  bijective
]
why:
  surjective: >-
    Seating students so that every chair is used is surjective, because each chair gets at least one student.
  injective: >-
    Seating students so that every chair is used, with some students sharing a chair, is not injective, because two students get the same chair.
  bijective: >-
    Seating students so that every chair is used, with some students sharing a chair, is not bijective, because the seating is not injective: two students get the same chair.
---
