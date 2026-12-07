---
title: Endomorphism
term: endomorphism
applies_to: structure-preserving maps
levels:
  undergraduate:
    context: abstract algebra
    text: |-
      Consider an algebraic object $A$, such as a [group](/dictionary/definitions/group) or a [vector space](/dictionary/definitions/vector-space).
      An _endomorphism_ of $A$ is a map $f : A \to A$ that preserves each operation of $A$.
      For a [binary operation](/dictionary/definitions/binary-operation) $\ast$ of $A$, the map $f$ preserves $\ast$ if

      $$f(a \ast b) = f(a) \ast f(b)$$

      for all $a, b \in A$.
properties:
  - |-
    An endomorphism of $A$ is a [homomorphism](/dictionary/definitions/homomorphism) from $A$ to $A$.
---

### Endomorphisms of Groups

An endomorphism of a group $G$ is a map $f : G \to G$ such that

$$f(ab) = f(a) f(b)$$

for all $a, b \in G$.

### Endomorphisms of Vector Spaces

An endomorphism of a [vector space](/dictionary/definitions/vector-space) $V$ is a [linear map](/dictionary/definitions/linear-map) $f : V \to V$ because a linear map preserves both vector addition and scalar multiplication:

$$
\begin{aligned}
f(\vect{u} + \vect{v}) &= f(\vect{u}) + f(\vect{v}), \\
f(c \vect{v}) &= c f(\vect{v})
\end{aligned}
$$

for all $\vect{u}, \vect{v} \in V$ and all scalars $c$.
