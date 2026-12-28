---
published: false
layout: single
permalink: /style-guide/examples/
title: Examples Style Guide
excerpt: "How examples in the Dictionary of Fine Distinctions are written: their titles, values, verdicts, and explanations."
toc: true
---

This page collects the rules for writing examples in the [Dictionary of Fine Distinctions](/dictionary/).
The file format of an example (its fields and how they are rendered) is described in `collections/README.md`.
For the definitions that examples illustrate, see the [Definitions Style Guide](/style-guide/definitions/).

## Principles

### Each example stands on its own

An example's `title` and `description` must make sense on its own page and in a definition's list of examples, without the distinction that uses it.
Write "A gust of wind hitting a quadcopter drone," not "A gust of wind" under a note saying that every row is about a drone.

Each `why` must also stand on its own, because it can appear away from the example's title, such as in a definition's list of non-examples.

### Concise and clear

Write titles, values, and explanations to be both concise and clear.
The two goals often compete, so look for changes that improve one without hurting the other, and above all for changes that improve both, such as [naming the example with a symbol](#name-a-long-example-with-a-symbol).

### Make the concept the example, not its illustration

An example page is about an object that has a meaning and properties of its own, not about a picture or table that illustrates the object.
A truth table is an illustration: it shows how a logical connective or a formula works, and the only thing to say about the table itself is that it is a truth table.
So there is no page "The truth table of $p \land q$."
The example is the logical connective $\land$, and its page has

- a `description` that says what $\land$ means and when $p \land q$ is true,
- the truth table as the page's figure (the `truth-table` figure, with `editable: false`), and
- verdicts and values that compare $\land$ with other connectives and operations, such as whether $\land$ is commutative or associative, and its identity element.

To tell which one to use, ask what terms could go in the example's table.
If the only term is the name of the illustration, make the page about the illustrated object instead.

## Titles and descriptions

### Name the action

When an example is an action, such as appending, prepending, or inserting, the title says what is done: "Prepending $4$ to $(1, 2, 3)$ produces $(4, 1, 2, 3)$," not "$(1, 2, 3)$ and $4$ give $(4, 1, 2, 3)$."
Describe the action in plain words when its name would answer the question the example asks.

### Short titles for complicated setups

When an example needs a system, a cost, and constraints, the title names the kind of example in words, with no formulas, and the `description` gives the setup, starting with the system.
For example, the title "Linear model predictive control with input bound" has a description that starts "Consider the linear system $\vect{x}\_{k+1} = A \vect{x}\_k + B u\_k$ with a scalar input $u\_k$ and the input bound $\abs{u\_k} \leq 1$."
The title is not "Model predictive control of $\vect{x}\_{k+1} = A \vect{x}\_k + B u\_k$ with a quadratic cost and the input bound $\abs{u\_k} \leq 1$."

### Large objects go below the title

When the full object or statement is too large for the title, such as the entries of a matrix or the statement of a theorem, give the title a short name ("The $3 \times 4$ matrix of ones") and put the object in `detail`.
The detail is a statement in words, or a matrix as a display equation.
It is shown below the title on the example's page and in the by-example layout of distinctions.

### The figure shows what the example is

The figure on an example's page illustrates the example itself, not the terms in its table.
For example, the figure for "$\reals$ with the K-topology" shows its open sets, and the figures of the definitions, such as [regular space](/dictionary/definitions/regular-space), show how the space satisfies or fails each definition.
The figure comes below the description, and uses only symbols that the description, the detail, or the figure itself introduces.

### Name a long example with a symbol

When the example's name is long, give it a symbol in the `description`, with a sentence that says in words what the symbol stands for, such as "The set $S = \setdef{(x, 0) \suchthat x \in \reals} \cup \setdef{(0, 1)}$ is the union of the $x$-axis and the point $(0, 1)$."
The `why` entries then use the symbol: "The set $S$ is closed, because …" and "The convex hull of $S$ …," not "The union of the $x$-axis and the point $(0, 1)$ is closed, because …" in every entry.

If the object is short enough for the title, name it there instead, such as "The set $W = \setdef{(0, 0)}$, as a subset of $\reals^2$."
A definition's list of examples shows each `why` under the example's title, without its description or detail, so a symbol in the title is defined there too.

## Verdicts and levels

### List a non-example only when it may be mistaken for an instance

List a term in an example's `is_not` only when the example may be mistaken for an instance of the term, such as the perimeter of a rectangle, which is not its area, or the $2$ in $x^2$, which is not a coefficient.
Say why in `why`.

### Choose the level from the example itself

An example's `level` is the lowest level at which the example itself is appropriate.
Its `is`, `is_not`, and `values` entries may use terms from one level above the example's `level`, but not higher.
Each `why` entry is written at the level of the verdict it explains, so a `why` for a term from one level above uses that level's terms.
The rational numbers are a high-school example, even in a table with graduate terms, but the Cantor function is not an elementary example.

## Values

### Show what is calculated

Write each value as the name of the quantity being computed, then its result, such as `'$A \cup B = \setdef{1, 2, 3, 4}$'`, `'$\inf S = 0$'`, or `'$\lim_{n \to \infty} a_n$ does not exist'`, not just `'$\setdef{1, 2, 3, 4}$'`.
Name the object in the example's title (e.g., "$f(x, y) = (2x, 3y)$" or "The sequence $a_n = 1/n$") so that the values can refer to it.
A value may be plain prose when no standard notation fits (e.g., "Its four edges"), and it may start with a name in words that helps the reader (e.g., `'The closed upper half-plane $\setdef{(x, y) \suchthat y \geq 0}$'`).

### A value is only the answer

A value states only the answer, such as `'$d(p, q) = 1$'` or `'None'`, with its units if any.
Put reasons (e.g., "since $p \neq q$," "because $A$ is not square") in `why` under the same term, even when they are short.

A value has no intermediate steps, but it may give alternative forms of the answer, such as an exact value and its decimal approximation: `'$\sigma^2 = 1/150 \approx 0.0067$ m$^2$'`, not `'$\frac{0.1^2 + 0^2 + 0.1^2}{3} \approx 0.0067$ m$^2$'`.
Put the calculation in `why`, under the same term, as a display equation when it is long.

## Explanations (`why`)

### Explain one term in the example file

If an explanation is about one term alone (why this value or verdict holds), put it in the example file, under `why` and that term.
A distinction's per-example `why` is only for the contrast between the page's terms.

### Open a verdict with the example's name

For a verdict (`is` or `is_not`), open with a sentence that names the example and gives the verdict, not "It," "They," or "This": "A battery is not passive, because it supplies energy on its own," not "It supplies energy on its own."
Later sentences may use pronouns.

If the title says what kind of object the example is, such as "The sequence $a_n = (-1)^{n + 1}$," the sentence may name the example by that kind alone: "The sequence is bounded because all of its terms are between $-1$ and $1$," not "The sequence $1, -1, 1, -1, \dots$ is bounded because …."

### Do not restate a value

A `why` for a value explains the value without repeating it in other words, such as words instead of math.
If the value has a helpful name in words, put that name in the value (see [Show what is calculated](#show-what-is-calculated)), and start the `why` with the reason: "Each point $(x, y)$ such that $y \geq 0$ is the conic combination $(x, 0) + y (0, 1)$ of points of $S$, and …," not "The conical hull of $S$ is the closed upper half-plane of the points $(x, y)$ such that $y \geq 0$. Each such point …."
Otherwise, leave the restatement out.

## Lean

An example may end with a Lean section, which proves its verdicts and values in [Lean](https://lean-lang.org/).
The front matter is described in `collections/README.md`, and the rules for the Lean code in `lean/README.md`.

### Name the example's objects

When several statements use the same object, such as the example's function, define the object once in the `example` group, say how it matches the example, and name it in the statements: `¬ Continuous stepFunction`, not `¬ Continuous (fun x : ℝ ↦ if x < 0 then (0 : ℝ) else 1)`.

### Prove every verdict and value

Prove the `is_not` verdicts as well as the `is` verdicts and the values.
Where a verdict's `why` uses particular numbers or objects, use them in the proof too, and say so: "Its proof uses the numbers in the verdict above."
When Lean cannot state a verdict, give the term an entry with only a `text` that says why, as for a number that is not a subset of a set (Lean gives numbers and sets different types).

### Point out where Lean differs

Follow each statement with why it says the same thing as the verdict or value, and name every difference.
When Lean's version of the example differs from the example, as when Lean's division gives $\sin(0)/0 = 0$, say how, and whether it changes the verdict.

## Checklist for a new example

1. Do the title and description make sense on their own, without a distinction?
2. Is a long example named with a symbol in the description, and do the whys use the symbol?
3. Is each `is_not` term one that the example may be mistaken for?
4. Is the level the lowest at which the example and its verdicts are appropriate?
5. Does each value name what is calculated and give only the answer?
6. Does each verdict's `why` open with the example's name and the verdict, and does each value's `why` explain the value without restating it?
7. Can a title, value, or `why` be made more concise or clearer?
8. If the page has a Lean section, is every verdict and value proved or explained, with every difference from the example named?
