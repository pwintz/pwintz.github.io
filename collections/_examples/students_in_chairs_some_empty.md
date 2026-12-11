---
published: false
title: 'Seating students so that no two share a chair, with some chairs left empty'
level: elementary
figure:
  widget: set-map
  aspect: 3 / 2
  params:
    domain: ['\text{Ana}', '\text{Ben}', '\text{Cal}']
    codomain: ["1", "2", "3", "4"]
    map: ["1", "2", "4"]
    name: '\text{seat}'
    domain_name: '\text{Students}'
    codomain_name: '\text{Chairs}'
    check: [injective, surjective, bijective]
  caption: |-
    Three students, four chairs, and an arrow from each student to the chair that the student sits in.
  alt: "Three students, Ana, Ben, and Cal, each with an arrow to a different one of the chairs 1, 2, and 4. Chair 3 gets no student, so the seating is injective but not surjective or bijective."
description: >-
  The function sends each student to a chair.
is: [injective]
is_not: [
  surjective,
  bijective
]
why:
  injective: >-
    Seating students so that no two share a chair is injective, because each chair gets at most one student.
  surjective: >-
    Seating students so that no two share a chair, with some chairs left empty, is not surjective, because some chairs get no student.
  bijective: >-
    Seating students so that no two share a chair, with some chairs left empty, is not bijective, because the seating is not surjective: some chairs get no student.
---
