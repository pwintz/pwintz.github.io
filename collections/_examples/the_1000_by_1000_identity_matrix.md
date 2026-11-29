---
published: false
title: 'The $1000 \times 1000$ identity matrix'
detail: '$$\begin{bmatrix} 1 & 0 & \cdots & 0 \\ 0 & 1 & \cdots & 0 \\ \vdots & \vdots & \ddots & \vdots \\ 0 & 0 & \cdots & 1 \end{bmatrix}$$'
level: high-school
is: [
  sparse_matrix,
  row_echelon_form,
  reduced_row_echelon_form
]
why:
  row_echelon_form: >-
    The $1000 \times 1000$ identity matrix is in row echelon form, because it has no zero rows and the leading entry of each row $i$ is in column $i$, to the right of the leading entry of the row above it.
  reduced_row_echelon_form: >-
    The $1000 \times 1000$ identity matrix is in reduced row echelon form, because it is in row echelon form, every leading entry is $1$, and every entry above a leading entry is $0$.
---
