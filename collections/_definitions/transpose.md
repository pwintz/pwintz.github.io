---
title: Transpose
term: transpose
applies_to: matrices
synonyms: ['$A^{\top}$', '$A^T$']
levels:

  high-school:
    text: |-
      Consider an $m \times n$ [matrix](/dictionary/definitions/matrix) $A$.
      The _transpose_ of $A$ is the $n \times m$ matrix $A\trans$ such that each row $i$ in $A\trans$ contains the same entries as column $i$ of $A$.

  undergraduate:
    text: |-
      Consider an $m \times n$ [matrix](/dictionary/definitions/matrix) $A = [a_{ij}]$.
      The _transpose_ of $A$ is the $n \times m$ matrix $A\trans$ whose rows are the columns of $A$:

      $$(A\trans)_{ij} = a_{ji}.$$
properties:
  - |-
    The transpose of a product is the product of the transposes in the reverse order:

    $$(A B)\trans = B\trans A\trans.$$
  - |-
    Transposing twice gives the original matrix: $(A\trans)\trans = A$.
  - |-
    For real column vectors $\vect{x}, \vect{y} \in \reals^n$, the [dot product](/dictionary/definitions/dot-product) is $\vect{x} \cdot \vect{y} = \vect{x}\trans \vect{y}$.
---
