---
published: false
layout: single
permalink: /style-guide/definitions/
title: Definitions Style Guide
excerpt: "How definitions in the Dictionary of Fine Distinctions are written: the defining sentence, its levels, and what goes in the properties, notes, and background."
toc: true
---

This page collects the rules for writing definitions in the [Dictionary of Fine Distinctions](/dictionary/).
The file format of a definition (its fields and how they are rendered) is described in `collections/README.md`, and what the reader knows at each level is described in `collections/LEVELS.md`.
For the examples listed on a definition's page, see the [Examples Style Guide](/style-guide/examples/).

## Levels

### Levels of one definition agree

Each definition has up to four levels: elementary, high school, undergraduate, and graduate.
Levels of one definition must agree wherever they both apply.
A higher level may be more rigorous or more general, but must not contradict a lower level.
Rival definitions (e.g., whether the natural numbers include $0$) go in separate files, compared on a distinction page of kind "conflicting."

### Leave out a level that would be vague

A definition does not need every level.
If the only way to state a definition at a lower level is to make it vague, leave the level out.
For example, "the largest value that the terms keep coming back close to forever" is harder to understand than the formula for the [limit superior](/dictionary/definitions/limsup), so that page starts at the undergraduate level.

A lower level is worth adding when at least one of these holds:

- The setting can be simplified, such as $\reals$ instead of $\reals^n$ or a vector space $V$.
- Edge cases can be left out of the definition and mentioned only in a `caveat`.
- Difficult notation can be replaced by simpler notation or by words, without losing precision.
- A picture or a calculation determines the idea exactly, such as slope as rise over run.
- An equivalent condition is easier to state or to check, such as "$ad - bc \neq 0$" for an invertible 2-by-2 matrix.
- Readers at that level already meet the term, such as "function" or "limit" in a high school course.

As a test, a reader who knows only the lower level should be able to decide whether a simple example fits the definition, or find its value.

## The defining sentence

### Each level names the term

Each level's `text` is a complete sentence that names the term being defined, in italics.
Write "An _expression_ is a combination of …," not "A combination of …."
Use `_term_` for italics, or `*term*` when the term contains math (e.g., `*class-$\mathcal{K}$*`).

### Set up the object first only when the term is about something else

If the term is a property, part, quantity, or relation of some other object (compact, stable, the domain of a function, the rank of a matrix, the Jacobian determinant of $f$), first set up that object, then define the term: "Consider a function $f(x, y)$ that maps each point of the $xy$-plane to a new point in the plane.
The _Jacobian determinant_ of $f$ is …."

If the term names a new kind of object (matrix, set, sequence, group, polynomial, metric space), define it directly: "A _matrix_ is a rectangular grid of numbers …."
A setup would just be the definition itself, leaving the second sentence to say "A _matrix_ is such a grid."

Set up one object, not a class: write "Consider a function $f$ from $\reals$ to $\reals$ whose graph is a straight line," not "Consider functions from $\reals$ to $\reals$ whose graphs are straight lines."
The setup gives only the object's basic, unsurprising features; the defining condition comes in the next sentence.

Use a "Consider" sentence only if it names the objects with symbols, such as "Consider a function $f$," or describes an object or situation that is too complicated for the defining sentence.
For example, [BIBO stable](/dictionary/definitions/bibo-stable) starts with "Consider an input-output system that starts from the zero initial state," and then calls it "the system."
[Globally asymptotically stable](/dictionary/definitions/globally-asymptotically-stable) starts with "Consider a system with an equilibrium," because the definition is about both the equilibrium and the solutions of the system.
If the "Consider" sentence would only introduce a noun, put the noun in the defining sentence: write "A _logical axiom_ of a proof system is a formula $\varphi$ such that …," not "Consider a proof system.
A _logical axiom_ of the proof system is …."

### Give the general definition before its special cases

When special cases of the term already have names of their own, start with the general definition, then give the special cases as examples in a paragraph of their own.
Write "A _hyperplane_ in $n$-dimensional space is a flat set of dimension $n - 1$ ….
For example, a hyperplane in the plane ($n = 2$) is a line, and a hyperplane in three-dimensional space ($n = 3$) is a plane."
Do not start with "A _hyperplane_ in the plane is a line": the reader wonders how a hyperplane is different from a line.

Say how each special case fits the general definition, such as "($n = 2$)".

### Name objects instead of using pronouns

When a definition names an object, refer to it by name, not by "it," "its," or "they."
Write "A square matrix $A$ is called _symmetric_ if $A$ is equal to its transpose," not "A square matrix is called _symmetric_ if it is equal to its transpose."
A pronoun is fine only when its antecedent is the nearest noun and cannot be mistaken (e.g., "its transpose" right after "$A$").

### Give objects of the same kind matching names

When a text names two or more objects of the same kind, such as two points of a set, use letters from the same part of the alphabet ($\vect{x}$ and $\vect{y}$) or one letter with subscripts ($\vect{x}_1$ and $\vect{x}_2$).
Write "consider two points $\vect{x}_1$ and $\vect{x}_2$ in $H$," not "consider two points $\vect{p}$ and $\vect{x}$ in $H$."
Objects with different roles can have different letters, such as a normal vector $\vect{a}$ and a point $\vect{x}$.

This rule applies to the properties, the notes, and examples too.

### Display the defining equation

Put the defining equation or condition in a display equation (its own paragraph, `$$...$$`), even if it would fit inline.
For example, "The _infinity norm_ of $x$ is the largest absolute value of its entries:" is followed by the display `$$\norm{x}_{\infty} = \max_i \abs{x_i}.$$`

When the display restates the preceding words in symbols, end the words with a colon ("…the largest absolute value of its entries:").
When the display continues the sentence, such as the condition after "if, for all $x$,", use a comma.
Keep minor or illustrative equations inline, such as "as in $\dot{x} = f(x)$."

### List two or more conditions

When a definition has two or more conditions, list them as a numbered list, one condition per item, ending all but the last with a comma and the second-to-last with ", and".

## What goes where

### A level holds only the definition

A level's `text` contains only the definition, plus remarks that clarify how to read it (e.g., "the choice of $\delta$ may depend on $x$").
Analogies that explain the idea ("like the slope of a hill in the direction you walk") and notation (as in $\dot{x} = f(x)$) are fine.
Particular instances of the term ("For example, $\sqrt{2}$ is algebraic …," "such as a bowling ball") belong in example files, with the level of the definition they illustrate.
The exception is familiar special cases in an elementary or high school level, such as lines and planes for [hyperplane](/dictionary/definitions/hyperplane) (see [above](#give-the-general-definition-before-its-special-cases)).

### Properties are short, basic facts

Basic facts about the term go in the `properties` list, one fact per item: the main theorems, consequences, and equivalent characterizations ("Equivalently, …").
For example, "real symmetric matrices have real eigenvalues" is a property of symmetric matrices, not part of their definition.
State each property briefly, without its explanation: reasons, setups, and worked consequences go in the notes.

Properties do not describe or link examples: an example whose `is` (or `is_not`) names the term is already listed on the term's page.

### Other facts go in the notes

The Markdown body holds the notes: terminology, conflicting usages, and conventions, as well as facts that are not basic enough for the properties.
These include special cases and named variants (such as particular methods of a family), related terms (such as state feedback on the page for state), discrete-time or other versions, deeper or more specialized theorems, and applications and software.

The layout puts the body under a "Notes" heading, so the body does not start with its own "## Notes" heading.
When the notes have several substantial sections, separate them with `###` subheadings, such as "### Adjoints of unbounded operators" and "### Other meanings of "adjoint"".

### Link to an example instead of describing it

When a note needs an instance, link to an example file instead of writing out the example's details: "See [this example](/dictionary/examples/f-x-eq-e-minus-1-x-for-x-gt-0-f-x-eq-0-for-x-leq-0), whose Taylor series at $0$ is $0$."
Do not put the example's full title in the link text: write "See [this example](…).", optionally followed by a short clause with the one fact the sentence needs.
The reasoning goes in the example's `why`.
If no example file exists yet, create one (with the term in its `is` or `values`, and a `why`) and link to it.

### Link the examples that a lower level mentions

When an elementary or high school level mentions an example that has its own page, link the example's name to that page, so that readers can find more details.
For example, the high school level of [rule of inference](/dictionary/definitions/rule-of-inference) says "the rule called [_modus ponens_](/dictionary/examples/modus-ponens) says that …."

## Background

A definition may have a `background`, shown above the levels at every level.
Add one only when the purpose of the term, or the vocabulary around it, is not clear from the lowest level's text.

The background says what problem the term is for and describes the related, usually simpler, terms that the definition relies on or extends.
It does not define the page's own term.

- Describe each related term in one plain sentence, link it to its page, and introduce the terms in the order the story needs them, from basic to advanced.
  A variant's background describes its parent term and the limitation the variant addresses (the unscented Kalman filter's background describes the Kalman filter).
- A good shape: a familiar situation, the related terms it brings in, the obstacle, and then the page's term, named as the answer.
  Keep it to a paragraph, or two at most.
- Write for the page's lowest level, without notation or new symbols; readers at every level see it.
- Every claim must be true as stated: give its conditions in plain words ("for linear systems with Gaussian noise"), or leave the claim to a property.
- Do not repeat the other parts of the page: the definition goes in the levels, facts in the properties, variants and history in the notes, and comparisons on a distinction page (link it).

## Links

### Link the first mention of other terms

In the `background`, each level's `text` and `caveat`, each property, and the notes, link the first mention of another defined term to its page, e.g., `[metric space](/dictionary/definitions/metric-space)`.
The URL is the file name, lowercased, with underscores replaced by hyphens.
The background is its own unit for linking: a term mentioned in both the background and a level is linked in each.

Do not link a term when it is used in an everyday sense (e.g., "a group of objects") or inside a longer term (e.g., "ball" inside "open ball").

`python3 scripts/link_dictionary_terms.py` lists the first unlinked mentions of defined terms in definitions and distinctions, and `--write` links them.
It skips math, existing links, italics, terms inside longer terms, and words that are often used in an everyday sense (its `AMBIGUOUS` list), so link those by hand.

## Lean

A definition may end with a Lean section, which states each level in [Lean](https://lean-lang.org/), a language in which a computer checks every proof.
The front matter is described in `collections/README.md`, and the rules for the Lean code in `lean/README.md`.

### Use Mathlib's definition when it exists

When Mathlib defines the term at some level, use Mathlib's definition at that level, and prove that each simpler level agrees with it or is a special case of it.
A theorem that links two levels goes under the more general level, as `isCommutativeOperationOnReals_iff` does under the undergraduate level of [commutative](/dictionary/definitions/commutative#lean).

### Explain why each statement matches the text

Follow each statement with why it says the same thing as the level's text, and name every difference, such as a function that Lean defines on all of $\reals$ or a set that Lean makes a type.
Do not explain the proof: the page shows the statements only.

### Say why a level has no statement

When a level cannot be stated in Lean, such as a picture ("draw the graph without lifting your pencil") or an idea without a precise meaning ("gets close to"), give the level an entry with only a `text` that says why and names the level that states the idea precisely.

## Checklist for a new definition

1. Does each level's `text` name the term in italics in a complete sentence?
2. Does the setup come first only if the term is about some other object, and does each "Consider" sentence name its objects or describe something complicated?
3. Does the general definition come before any special cases that have names of their own?
4. Are named objects referred to by name, not by pronouns, and do objects of the same kind have matching names?
5. Is the defining equation in a display, and are two or more conditions in a numbered list?
6. Is each level precise enough to decide a simple example, with vague levels left out?
7. Do the levels agree with each other, and does each fit its reader as described in `collections/LEVELS.md`?
8. Are instances in example files, basic facts in the properties, and everything else in the notes?
9. Is the first mention of each other defined term linked, in the background and in each level, and does each example mentioned in a lower level link to its page, if it has one?
10. If the page has a Lean section, is each statement followed by why it matches its level, with every difference named?
