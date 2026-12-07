---
title: Homomorphism
term: homomorphism
applies_to: structure-preserving maps
levels:
  undergraduate:
    context: abstract algebra
    text: |-
      Consider two algebraic objects $A$ and $B$ of the same kind, such as two [groups](/dictionary/definitions/group) or two [vector spaces](/dictionary/definitions/vector-space).
      A _homomorphism_ from $A$ to $B$ is a map $f : A \to B$ that preserves each operation.
      For a [binary operation](/dictionary/definitions/binary-operation) $\ast$ of $A$ and the corresponding operation $\star$ of $B$, the map $f$ preserves the operation if

      $$f(a \ast b) = f(a) \star f(b)$$

      for all $a, b \in A$.
properties:
  - |-
    The [composition](/dictionary/definitions/function-composition) of two homomorphisms is a homomorphism.
  - |-
    A homomorphism from $A$ to $A$ is called an [endomorphism](/dictionary/definitions/endomorphism) of $A$.
---

### Homomorphisms of Groups

A homomorphism from a group $G$ to a group $H$ is a map $f : G \to H$ such that

$$f(ab) = f(a) f(b)$$

for all $a, b \in G$, where $ab$ is the product in $G$ and $f(a) f(b)$ is the product in $H$.
Every group homomorphism maps the [identity element](/dictionary/definitions/identity-element) of $G$ to the identity element of $H$.

### Homomorphisms of Vector Spaces

A homomorphism from a [vector space](/dictionary/definitions/vector-space) $V$ to a vector space $W$ is a [linear map](/dictionary/definitions/linear-map) $f : V \to W$ because a linear map preserves both vector addition and scalar multiplication:

$$
\begin{aligned}
f(\vect{u} + \vect{v}) &= f(\vect{u}) + f(\vect{v}), \\
f(c \vect{v}) &= c f(\vect{v})
\end{aligned}
$$

for all $\vect{u}, \vect{v} \in V$ and all scalars $c$.
