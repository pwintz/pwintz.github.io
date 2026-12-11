---
published: false
title: 'Seating students so that every chair gets exactly one student'
level: elementary
figure:
  widget: set-map
  aspect: 3 / 2
  params:
    domain: ['\text{Ana}', '\text{Ben}', '\text{Cal}']
    codomain: ["1", "2", "3"]
    map: ["1", "2", "3"]
    name: '\text{seat}'
    domain_name: '\text{Students}'
    codomain_name: '\text{Chairs}'
    check: [injective, surjective, bijective]
  caption: |-
    Three students, three chairs, and an arrow from each student to the chair that the student sits in.
  alt: "Three students, Ana, Ben, and Cal, each with an arrow to a different one of the chairs 1, 2, and 3. Every chair gets exactly one student, so the seating is injective, surjective, and bijective."
description: >-
  The function sends each student to a chair.
is: [
  bijective,
  injective,
  surjective
]
why:
  bijective: >-
    Seating students so that every chair gets exactly one student is bijective, because the seating is both injective and surjective.
  injective: >-
    Seating students so that every chair gets exactly one student is injective, because no two students share a chair.
  surjective: >-
    Seating students so that every chair gets exactly one student is surjective, because each chair gets a student.
---
