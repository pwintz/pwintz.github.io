---
published: false
layout: single
permalink: /style-guide/teaching-tools/
title: Teaching Tools Style Guide
excerpt: "How the tool pages that teach (practice tools and explainers) are laid out, what they show the student and when, and which shared code they use."
toc: true
---

This page collects the rules for the tool pages on this website that teach.
There are two kinds:

- **Practice tools** give the student problems to work in checked steps, such as [Eigenvalues and Eigenvectors](/tools/eigenvalues/), [Determinants](/tools/determinants/), and the other tools on [Linear Algebra Practice Tools](/tools/linear_algebra_practice/).
- **Explainers** let the reader change a setup and watch what happens, with text that explains what they see, such as [How Distributed Acoustic Sensing Works](/tools/das_sensing/), [Measuring Distance with the Phase of Light](/tools/phase_distance/), and [Vector Span, Linear Independence, Column Space, and Null Space](/tools/vector_span/).

This page covers what a teaching tool shows and in what order.
For the look and behavior of its sliders, buttons, menus, and boxes, see the [Interactive Elements Style Guide](/style-guide/interactive-elements/), and for its colors, see the [Color Style Guide](/style-guide/color/).

## Principles

### The student does the math on paper

The practice tools train calculations that the student will do by hand on an exam.
The page checks each step; it doesn't replace the work.
Every practice tool includes the reminder `{% raw %}{% include by-hand-note.html %}{% endraw %}` above its steps, and the instructions say to keep paper in front of the student.

### One problem, shown everywhere

When a practice tool has a picture (a visualizer), the picture and the steps show the **same** problem.
Never give the visualizer and the practice section separate problems.
In Guided Learning, the page chooses the problem and the visualizer's entries are locked.
In "Design your own problems," the student makes the problem with the visualizer's controls or entries, and the steps follow it.

### Support fades from a worked example to the whole problem

Each practice tool has support levels, shown as "Support":

- At the first level ("Full"), the page works every step, as a worked example.
- At each later level, the page works fewer steps and the student works more.
- At the last level ("None"), the student works the whole problem by hand and enters only the answers.
  The other steps stay hidden until the answers are finished, and then the page shows them, worked.

A level that would only repeat the last level for a problem (for example, a problem with one step) is hidden for that problem.

### Answers stay hidden until the student finishes

The picture is drawn at every support level, so that the student can see the problem.
Values that would give away an answer (readouts, labels with eigenvalues, the full solution) stay hidden until the steps are finished.

### Difficulty climbs in small levels

Problems come in difficulty levels (shown as "Level 1", "Level 2", …, under "Difficulty"), from the first idea to the full problem.
An early level checks one idea, such as whether a given vector is an eigenvector, before a later level asks the student to find one.
Each level makes random problems of one kind, with small integers chosen so that the arithmetic stays short and the answers come out clean.

A level can be split into sublevels, such as Level 2.1, Level 2.2, and Level 2.3, so that one skill gets harder in steps.
The sublevels of a level practice the same skill, and each sublevel makes the numbers or the setup harder than the one before.
For example, a level for finding eigenvalues could start with integer eigenvalues (2.1), then have fractions as eigenvalues (2.2), and then have irrational eigenvalues (2.3).
A new skill gets a new level, not a new sublevel.
In the code, a sublevel is a stage with a `sublevel` number (1, 2, …) in `common/practice.ts`, next to the other sublevels of its level.
The first sublevel keeps the level's old stage id, so saved progress still counts, and the address names a sublevel by its label (`&st=4.2`), with `&st=4` meaning Level 4.1.

After two problems at a level with no hints, the page suggests the next level.
After enough problems with no hints at one support level (two or three, depending on the tool), and when it has no next difficulty level to suggest, the page suggests less support.
The student can also move between levels freely.

### Hints are counted honestly

The page counts the hints used for each problem, and a problem with no hints counts as "clean."
A shown answer counts as a hint, and so does a wrong check, so the count says how much help the student needed.
Checking the same wrong answer again doesn't count twice, and an entry that the box can't read (such as "2/") is marked without counting as a wrong check.

### The student is never stuck

Every step has a "Hint" button (clicking it again gives a more specific hint, as "Next hint") and a "Show" button that fills in the answer.
The student can always reach the end of a problem, at the cost of a counted hint.

### Every problem can be reloaded and shared

The problem is saved in the page's address, so reloading the page or sharing the link brings back the same problem.
The student's entries, hints, and checks are saved in this browser for that problem.
On a page with more than one part that saves its state in the address (such as a visualizer and the steps), each part replaces only its own parameters (`replaceQuery` in `assets/ts/src/common/query.ts`).
Explainers save their settings in the address too, when a reader might want to share a setup.

### Explainers start with something worth seeing

An explainer starts in a setup that shows its main idea before the reader touches anything.
Its text explains what the reader sees, and each control that the text mentions is named the same way on the page and in the text.

## Layout of a practice tool

From top to bottom (following [Inputs come before what they change](/style-guide/interactive-elements/#inputs-come-before-what-they-change)):

1. **Introduction.**
   One or two sentences that define the main term of the tool, such as "An _eigenvector_ of a square matrix $A$ is a nonzero vector $\mathbf{x}$ that $A$ stretches … without turning it off its line," and say what the page lets the student practice.
2. **Related pages.**
   Links to the tools that practice a skill this one uses (such as Gaussian elimination for eigenvectors) and to the dictionary definitions of the terms the tool uses (the `related_terms` loop on `eigenvalues.html`, which skips terms that have no definition page).
3. **Notation note.**
   On a page whose math uses the notation macros, `{% raw %}{% include notation-note.html examples="vectors" %}{% endraw %}` says that the notation follows the reader's notation settings.
4. **Instructions**, in a closed `<details>` box with the summary "Instructions," in this order:
   - the method, as a numbered list of steps;
   - Guided Learning and Design your own problems;
   - Support, level by level;
   - what the picture shows, and what it hides until the steps are finished;
   - how to enter answers, and what counts as right;
   - Check, Hint, and Show, and how hints are counted;
   - that the problem is saved in the address.
5. **Practice settings** (a pinnable panel): the way to choose problems, Difficulty, and Support, then the controls for designing a problem.
6. **Problem** (a pinnable panel): the problem statement, with "← Previous problem" and "Next problem →".
7. **Picture** (a pinnable panel), if the tool has one, with its view options in a toolbar.
8. **Solution**: the hint count, the by-hand reminder, and the steps.
   Later steps appear once the steps they use are right or shown.
9. **The finished message**, with "Next problem" and the suggestion of the next level.
10. **Full solution**, hidden until the steps are finished.
11. **Your progress**: a table of the levels and a log of recent problems, with "Continue where you left off" and "Reset progress."

A new practice tool also gets a section on [Linear Algebra Practice Tools](/tools/linear_algebra_practice/) (or the matching page for its subject), with a pitch, the skills it trains, and screenshots.

## Layout of an explainer

1. **Introduction**: what the reader will see and why it matters, in a short paragraph.
2. **Settings** in a pinnable panel, as a toolbar: menus and actions on the left (including an "Examples" menu of presets), view options and playback on the right, then sliders and entries below a divider.
3. **Plots**, each with a centered bold title above it in the page's font.
4. **Text sections** (`<h2>`) that explain what the plots show, each followed by its own panel when it needs its own controls.

## Words on the page

Use the same words on every teaching tool, so that a student who learned one tool knows them all.

| Word on the page | Meaning |
|------------------|---------|
| Guided Learning | The page chooses the problems, level by level |
| Design your own problems | The student chooses the kind of problem and its entries |
| Difficulty, Level 1, Level 2, … | How hard the problems are (called a "stage" in the code) |
| Level 2.1, Level 2.2, … | Sublevels: one skill, with harder problems at each sublevel |
| Support: Full, Partial, …, None | How much of each problem the page works (called a "level" in the code) |
| Problem | One problem, worked in steps (not "exercise" or "question") |
| Step 1, Step 2, … | One checked part of a problem |
| Check, Hint, Next hint, Show | The buttons of a step |
| Mastered | A difficulty level with enough clean problems (two on most tools) |
| Examples | The menu of presets on an explainer |

The code calls a difficulty level a "stage" and a support level a "level" for historical reasons; only the words on the page changed, so saved progress still loads.

Buttons and messages speak to the student ("Ready to work some steps yourself?"), and the instructions use "you."

## Entering and checking answers

- Every box that takes a number uses `keepNumberChars` from `assets/ts/src/common/number_input.ts`, so typing a letter does nothing.
- Boxes accept integers, decimals, and fractions such as `-3`, `0.5`, and `1/2`, and the instructions say so.
- Enter checks the step, and Tab moves between the boxes and the buttons (MathJax formulas are taken out of the Tab order).
- Every right answer is accepted: eigenvalues in any order, every nonzero multiple of an eigenvector, every basis of an eigenspace.
  When several answers are right, the step says so after it is shown, such as "(other multiples are right too)."
- A wrong check marks each box as right or wrong, and says "Not quite." with a message that names the mistake when the page can recognize it, such as "Multiply the diagonal entries; don't add them."
- Right, wrong, and shown values use the interface colors (green, red, and amber) with a second cue, as in [Interface colors on tool pages](/style-guide/color/#interface-colors-on-tool-pages).
- An empty or unreadable entry is written as "?" in every calculation that uses it, and the calculation stays on screen.

## Help

Every setting whose meaning isn't obvious has a "?" button (`setupHelp` in `assets/ts/src/common/help.ts`).
The explanation says what the setting does, what changing it shows, and typical values (on explainers, real-world values, such as the gauge length of a fiber).
An explanation of a list of options (such as the support levels) is a description list, with each option's name in bold, written in a `<template>`.

## Shared code

A new teaching tool builds on the shared modules instead of writing its own.

| Module | What it does |
|--------|--------------|
| `common/step_practice.ts` | Problems worked in checked steps, with support levels, hints, and saved work; ties into a visualizer with `onLoad`, `onStatus`, and `show` |
| `common/practice.ts` | Guided Learning, difficulty levels, the suggestion of the next level, and the progress section |
| `common/panels.ts` | Pin and full-screen buttons on panels (`setupPanels`) |
| `common/help.ts` | "?" buttons with explanations |
| `common/number_input.ts` | Number-only boxes |
| `common/storage.ts` | Settings and progress saved in this browser, failing quietly when storage is blocked |
| `common/query.ts` | Each part of a page saving its own parameters in the address |
| `common/mathjax.ts` | Typesetting math that the page writes |
| `common/scene3d.ts` | 3D pictures, and the `OKABE_ITO` colors |

The modules are in `assets/ts/src/`.
The styles of the practice tools are in `_includes/practice-styles.html` and `_includes/step-practice-styles.html`.
A page's element ids and classes start with a short prefix, such as `ev-` on the eigenvalues page, which the shared modules use to find them.

The math of a tool (making problems, checking answers, working steps) goes in a module without page code, such as `assets/ts/src/eigen/`, with unit tests in `assets/ts/test/` (run `npm test`).

Front matter for a new tool:

```yaml
published: false
layout: single
permalink: /tools/<name>/
title: <Title>
excerpt: "<What the student practices or sees, and how.>"
tool_categories: [<Main category>, <Other categories>]
full_width: true
date_added: <YYYY-MM-DD>
```

The first category in `tool_categories` is the one the [Tools](/tools/) page groups the tool under.

## Checklist for a new teaching tool

1. Does a practice tool show one problem in both the picture and the steps?
2. Does the first support level work every step, and does the last ask only for the answers?
3. Do the picture and the full solution keep the answers hidden until the steps are finished?
4. Can every step be finished with Hint and Show, and do Show and wrong checks count as hints?
5. Does reloading the page bring back the same problem, with the student's entries?
6. Are the instructions in a closed "Instructions" box, in the order above?
7. Do the words on the page match the table of words above?
8. Does every number box take only numbers, and does every right answer count as right?
9. Does every setting whose meaning isn't obvious have a "?" button?
10. Are the panels pinnable, and does the page follow the [Interactive Elements Style Guide](/style-guide/interactive-elements/) and the [Color Style Guide](/style-guide/color/)?
11. Does the math have unit tests, and does `npm test` pass?
