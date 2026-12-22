---
published: false
layout: single
permalink: /style-guide/syllabus-designer/
title: Syllabus Designer Style Guide
excerpt: "How to write and arrange the questions of the Syllabus Designer: which kind of question to use for which kind of answer, how questions depend on each other, and how the words on the page are written."
toc: true
---

This page collects the rules for the questions of the [Syllabus Designer](/tools/syllabus_designer/).
The questions are defined in `assets/ts/src/syllabus/questions.ts`, and the page that shows them is `assets/ts/src/syllabus_designer.ts`.
For the look and behavior of buttons, boxes, and help buttons in general, see the [Interactive Elements Style Guide](/style-guide/interactive-elements/).

## Principles

### Questions are decisions; facts are copied

Most questions ask the instructor to choose a policy, and each choice changes the text of the syllabus.
A few questions only collect facts that already exist elsewhere, such as the course catalog, the schedule of classes, and the academic calendar.
Keep the two apart: a decision is a choice question, and a fact is a field.
Facts don't count toward the "decisions made" progress.

### An empty answer shows a placeholder, never a gap

When a field is left empty, the syllabus shows a highlighted placeholder (such as "Course number") that the instructor can fill in later.
When a field has a sensible default, give it a `defaultValue`, which the syllabus uses instead.
Never leave a sentence out because its field is empty.

### Every answer is stored by a global id

Field ids are global (`drop.hw`, `exam.dates`), so the document generators read them by id.
Option ids are read by other questions and by the generators, so don't rename an option id without searching for every use.
A stored answer whose format changes needs a migration in `migrate.ts`.

## Kinds of questions

Choose the kind of question by the kind of answer.

| Answer | Kind | Use for |
|---|---|---|
| Choose one | `single` | Mutually exclusive policies |
| Choose several | `multi` | Independent items, each adding its own block to the syllabus |
| One choice per row | `perRole` | The same choice repeated for several tasks or roles |
| Fill in | `fields` | Facts copied from elsewhere |
| A table of percentages | `weights` | Numbers that must add up |
| Choose a starting point, then edit | `scale` | A standard table that the instructor adjusts |

### Choose one (`single`)

The options are cards, each with a label, a summary, pros and cons, and follow-up fields.

- Use it when the policies exclude each other and each leads to different syllabus text.
- The title asks about the decision itself ("Drop the lowest scores?"), not about the wording of the syllabus.
- Give 2–5 options.
- When leaving the topic out is a real choice, include it as an option ("No drops"), so that silence is chosen on purpose.
- A follow-up field holds a parameter of its own option only (`drop.hw` under "Drop the lowest few").
  A parameter that every option needs goes in the question's `fields`.
- Add `custom: true` ("Write my own") whenever a sensible instructor could want a policy that isn't listed.
- Add `templates: true` when the answer should always be in the instructor's own voice, such as the welcome; the options are then drafts to start from.

### Choose several (`multi`)

The options are cards with check boxes.

- Use it when the items are independent and each chosen item adds its own block, such as classroom expectations or kinds of help.
- The title starts with "Which", and every combination of choices must make sense.
- Give the choice of nothing its own option with `exclusive: true` ("None"), so that choosing nothing is an answer and not an unanswered question.
- Pros and cons are needed only when the items compete with each other; otherwise, a summary of what the block adds is enough.
- Use `optionsFrom` when the options are the choices of an earlier `multi` question, such as the roles on the teaching team.

### One choice per row (`perRole`)

A table with one row for each role or task and one shared set of options, which are also shown as cards for their pros and cons.

- Use it when the same decision repeats for several items, such as who does each course management task.
- Every option must make sense for every row; a row that needs other options is a separate question.
- A row is shown only when it can be answered: take the rows from an earlier answer (`rolesFrom`) or give each row a `relevant` test.

### Fill in (`fields`)

A question with boxes and no options.

- Use it only for facts copied from elsewhere, where nothing is decided.
- The section intro says where the facts come from and that an empty box shows a placeholder.

### Percentages (`weights`) and starting points (`scale`)

- `weights` is the only table whose numbers must add up; reuse it rather than loose number fields if another total is ever needed.
- `scale` starts from a choice of presets that fills an editable table.
  Its `why` says "Choose a starting point, then edit …".

## Kinds of fields

Fields appear in `fields` questions and as the follow-up fields of options.

| Kind | Use for |
|---|---|
| `text` (the default) | One short value: a name, a link, a percentage |
| `textarea` | Prose in the instructor's voice, or a list with one part per line |
| `number` | Counts and amounts |
| `checkbox` | One on/off change to an option |
| `date` | One date |
| `dates` | Several dates without descriptions |
| `dateList` | Dates or ranges, each with a description |
| `rows` | A list of records with more than one part |
| `weekdays` | Days of the week |

### Lists of records are `rows`, never text with separators

A list whose lines have more than one part (a name, an email, and a section) is a `rows` field: one card of labeled boxes for each record, with an "Add …" button.
Never ask the instructor to type values separated by `|`.
A list with one part per line, such as the learning outcomes, stays a `textarea` with "(one per line)" in its label.

- Give each column a label and a realistic placeholder.
- Mark optional columns in their label ("Note (optional)").
- Use `span` for wide columns and `long` for a column of sentences.
- A column with a few fixed values, such as "Required or optional", is a drop-down (`options`).

A `rows` field is stored as one line per record, with the values separated by `|`, so the generators read it with the same `rows()` helper as before.

### Number boxes

Number boxes are text boxes that drop every character that can't be part of the number as it is typed or pasted (`keepNumberChars` from `common/number_input.ts`):

- Counts, such as days, drops, and absences, keep digits only (`wholeNumberChars`).
- Percentages in the grade weights and the grade scale keep digits and a decimal point (`decimalChars`), from 0 to 100.

Label a number with its unit ("Up to (days)"), and give it a `defaultValue` that matches its placeholder.
Don't use `<input type="number">`: browsers differ in what they accept, and a scroll wheel changes the value by accident.

### Check boxes

A check box changes one option; it never chooses between two policies, which is a `single` question.
Its label states what happens when it is checked, as a full claim ("The penalty lowers the maximum score …").
When the choice has a tradeoff, explain it in the help.

### Text boxes

- A `textarea` with default text has a label of the form "What X is for (leave empty to use default text)".
- A text box for a formatted value, such as a percentage, has a `pattern` and a `patternHint`.
- A text box whose answer can be drafted from other answers has fill buttons (`fills`), such as the typical week.
  A fill asks before it replaces something the instructor wrote.

## Dependencies between questions

A question depends on another when the other answer decides whether it (or some of its options or rows) is shown, when its notes mention the other answer, or when one of its values is filled in from the other answer.

### Kinds of dependency, strongest first

1. **Hide the question** (`relevant` with `hideIrrelevant`): only when the question would make no sense, such as homework questions in a course without homework.
2. **Dim the question** (`relevant` alone): when the question doesn't matter yet, but the instructor might change the answer it depends on.
   Its `irrelevantNote` names that answer and its section, such as "Only needed when quizzes are given in discussion sections (Coursework)."
3. **Hide options or rows** (`relevant` on an option or row, `rolesFrom`, `optionsFrom`): when a choice is impossible with another answer.
   The generators read answers that can be hidden through `shownChoice` and `shownMulti`, which ignore hidden choices.
4. **Context notes** (`CONTEXT_NOTES`): when a combination is allowed but worth a remark.
   A note changes nothing; its tone is `good`, `warn`, or `info`, and it names the other question or section.
5. **Filled-in values**: when one answer predicts another, such as the number of exams from the exam schedule.
   The instructor's own value replaces the filled-in one.

Class size (`SIZE_FITS`) and term (`TERM_NOTES`) add advice to options, but change nothing.

### Roles of questions

- **A source** (others depend on it) is asked early in its section or in an earlier section, and is phrased as a structural decision ("What kind of homework?").
  Its option ids are read elsewhere, so keep them stable.
- **A dependent** comes after every question it depends on.
- **A link in a chain** (both) is kept short: two steps at most.
  When the middle question is a judgment call, suggest an answer from its source, as "How are section quizzes graded?" does.

### Dependents come after their sources

A question comes after every question whose answer it reads.
The test `syllabus_dependencies.test.ts` finds the dependencies by running the `relevant` tests and the context notes, and fails when a dependent comes first.
The only allowed exception is a pair of questions whose notes mention each other, such as the exam versions and the exam room setup; the earlier note says nothing until the later question is answered.

### The "Affects" line is automatic

Below each question that other questions depend on, the page lists them in small text ("Affects: …"), with a link to each.
The list is computed from the same tests, so it needs no upkeep.
A dependent that is hidden by the current answers stays in the list, dimmed, because another answer here could show it.

## Words on the page

The reader is the instructor; "you" is the instructor, and "students" are the students.

- **Titles** are questions about the decision ("When are assignments due?").
- **The `why`** gives the reason the decision matters, with evidence when there is a source, and says what the syllabus will do with the answer.
- **Option labels** are short noun phrases or verb phrases that name the policy ("Drop the lowest few").
- **Summaries** say what students experience under the option.
- **Pros and cons** are one sentence each and about consequences; never restate the label.
- **Placeholders** are realistic examples, not instructions; instructions go in the help.
- **Help** ("?" buttons) explains what a field is for and what happens when it is left empty.
  A help text that lists options or values uses a bulleted list or a description list in a `<template>`, pointed to by `help: "#template-id"`.
- **References** to another part of the page are written in parentheses as a section title or a question title, such as "(Coursework)" or "(How are section quizzes graded?)", which become links.
  Prefer them to "the question above", which breaks when questions move.

Follow the writing tips of this site: "every" rather than "any" when every one is meant, no "respectively", and "if …, then …" with "then".

## Checklist for a new question

1. Choose the kind of question by the kind of answer, and the kinds of its fields.
2. Write the title, the `why`, the option labels, summaries, and pros and cons.
3. If it depends on other answers, choose the kind of dependency, write the `irrelevantNote` or context notes, and place it after the questions it depends on.
4. If other questions read its answers, read them through `shownChoice` and `shownMulti` when they can be hidden.
5. Use the answer in the generators (`generate.ts`, `team.ts`, `plan.ts`, or `quiz.ts`), and give each field a `defaultValue` or a placeholder in the syllabus.
6. Run `npm test`, which checks the order of dependent questions.
