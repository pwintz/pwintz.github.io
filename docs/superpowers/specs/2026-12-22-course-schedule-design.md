# Course Schedule tool: design

## Intent

Instructors list the course content in teaching order, estimate the class time for each piece in hours, attach readings and prerequisites, and get an HTML schedule (dates, content, readings, exams).
The main goal is easy adjustment: when the class falls behind, mark it, and everything later moves.
The tool shares data with the Syllabus Designer so that term facts are entered once, and both tools work for several courses in one browser.

## Goals

- Content: Module → Topic → Sub-topic, numbered Module A, topic A2, sub-topic A2(a): letters for modules, so that topic numbers aren't mistaken for book chapters or sections. Hours, reading, and prerequisites on topics without sub-topics and on sub-topics (a topic with sub-topics shows their total). Skills attach to topics or sub-topics and never get hours. Class activities (review, demo) are topics with no skills.
- Editing content: under each topic and sub-topic, its readings, practice problems, skills, and prerequisites, each part hidden or shown for every topic at once. A reading or practice problem is a row with a menu of the sources and a box for the rest ("Section 1.2"), so a source is chosen, not typed. Drag reordering moves only an item's body, so the item's box always gives its slot. Every structural change, deleting a module included, can be undone with Undo or Ctrl+Z.
- Calendar: term dates, meeting days, class length per weekday, no-class days (suggested US holidays and Important Dates), midterms, final exam (date, time, and location, which is the lecture room unless given): the same fields as the Syllabus Designer, read and written in the shared course record. Each Important Date is marked as a holiday or not (`date | event | holiday` or `| not a holiday`; unmarked older lines are guessed from their words), in the Syllabus Designer's Holiday column; holidays start without class, and a day or break added on the Course Schedule goes into the Important Dates as a holiday.
- Packing: content fills class time in order (minutes), skipping no-class days and exam days. Optional rounding of topic starts to the next half or whole meeting.
- Delays: "lost class" (whole or partial meeting) and "we only got to X by date Y" checkpoints. Later content moves; warnings when content runs past the last day.
- Prerequisites: arc diagram in teaching order, violations flagged, a button that reorders (stable topological sort at each level: modules, topics in a module, sub-topics in a topic) keeping the current order where it can.
- Exams: coverage from what finished before a cutoff (N days before the exam; per-exam override). Final: cumulative or since the last midterm. Partly covered items go to the next exam unless a setting includes them. Per-item overrides. A topic's own skills go on the exam where the whole topic is finished.
- Output: HTML table (Week, Date, Content, Reading, Exams and due dates) with module headings, plus exam coverage lists with skills; Copy formatted and Download HTML. The Syllabus Designer's schedule table uses the tool's weekly summary when its own schedule rows are empty.
- Readable for students with ADHD or dyslexia, and for screen readers: bold (never italic) emphasis; new topics bold and continued ones starting with "Continued:"; real lists in cells; the week in every table row; exam summaries in words ("Topics A1 (Systems of linear equations) through B1 (Linear independence)"); coverage cells "Yes", "Part", or "No" with striped rows; deadlines in a callout without a doubled "due"; in the per-day layout, headings for weeks, dates, and topics, a "This week:" line with the week's exams and deadlines, and links from a continued topic to the class that lists its readings.
- Easy changes for an instructor who keeps changing their mind: duplicate a topic, merge sub-topics back (also when the last sub-topic is deleted), move items with Alt+↑/↓ or buttons (a topic crosses module boundaries), ↑/↓/Enter between hours boxes, find and replace in readings and practice problems (whole course or one module), renaming a source's short name updates the readings that use it, exam choices follow an exam to a new date, and "Keep numbers when topics move" so that F3 can be taught before F2.
- Exams, in detail: every exam follows the rule (cutoff, started or finished), and an exam's card lists only its exceptions: "Include a topic" and "Exclude a topic", from a searchable menu. The menu of topics to include says why the rule leaves each out (on Midterm 1, after the cutoff, before the first topic); an exception the rule now agrees with says so and is kept, since the schedule may change back. An exam may have an alternative cutoff ("+ Alternative cutoff" in the Rule line, "Use default" to go back). An exam that isn't cumulative may start at a chosen topic: it then covers the topics from that one on, by the cutoff, even those on an earlier exam, and the topics before it that no earlier exam covers fall to the next exam; the card names them. An exam's page lists, under "Not on this exam", the topics scheduled before it that no earlier exam covers but that are excluded or before its first topic.
- Exam dates are checked: a midterm outside the days of instruction, two midterms on one day, a final exam before the first day, before or on the last midterm's day, before the last day of instruction, or more than three weeks after it. The problems show under the exam dates and in the warnings. "+ Midterm" opens a date box that saves the midterm once its date is whole (no Add button); a day or break, with several boxes, keeps its Add button.
- Links: a link is a web address or a path on the course website (the Syllabus Designer's Course website), such as /assignments/12345, added to the end of its address. A reading or practice problem has a link button that opens a Link line under it; the link is stored as Markdown in the line ("Lay [Section 1.1](url)"). The Links section holds the course website, each exam's page (by exam name), and each major assignment's page (by assignment name); the schedule links "the topics and skills on Midterm 1" and each assignment's name. A link that won't work turns its box orange (#D55E00), says why in its title, and is listed in the warnings.
- Sources: each is a card headed by its short name as the schedule shows it, with a left border in its color (a palette of colors with at least 4.5:1 contrast). An emoji goes in the short name ("Ford 🛻"); there is no separate symbol. The schedule shows a source's name in its color, linked to the source, wherever the name starts a reading or practice problem and in the Reading sources list. Removing a source that readings or practice problems name first says how many, with Remove and Keep it; Undo brings it back. Replace (find and replace in the readings) is closed under its own heading, shown once there are readings.
- Practice problems: each has optional "Skills practiced" and "Hint" lines, lined up under its box; the schedule lists them under the problem.
- Buttons with nothing to do are dimmed (aria-disabled, still focusable, a title says why) rather than hidden: Include and Exclude with no topics to choose, Move up and Move down at the ends, Change module with one module, Fix the order with nothing to fix, Replace all with no text, Clear the topics with no topics. A topic's More pane has its checkboxes in one column at full size, and its actions in a row, with "Change module" as a menu button.
- Multiple courses: a shared course list (New, Rename, Duplicate, Delete) on both pages; switching on one page switches both. Existing Syllabus Designer answers become the first course. Each course exports and imports as a file.

## Non-goals

- Assignment scheduling beyond showing the Syllabus Designer's major assignment dates.
- Sync between browsers or computers (export and import a file instead).

## Approaches (chosen: A)

- A. Separate page sharing saved data with the Syllabus Designer. The editor gets room for dragging, the diagram, and delay controls; the Syllabus Designer stays manageable.
- B. Built into the Syllabus Designer's Schedule section and preview. One place, but a large editor in a question card, and weekly adjustments in a tool mostly used before the term.

## Calls made by the builder

- Storage: `course-list` (courses and the active course); per course `syllabus-designer-state:<id>` and `course-schedule:<id>`. Migration copies the old `syllabus-designer-state` into the first course and leaves the old key as a backup.
- Class length is parsed from "Meeting times" (such as 9:20–10:25 am → 65 minutes), else 50 minutes, and can be set per weekday.
- A checkpoint scales the content before it to fit exactly the meetings before it; content after packs as planned.
- Exam dates that fall on a meeting day take that whole meeting.
- Cutoff rule: an item is on an exam when its last class meeting is on or before the cutoff date.
- Kept numbers are stored per item (`n`, the position among its siblings), so the prefix still applies; a new or moved item takes the smallest number free among its siblings.
- Midterms are numbered and saved in date order. A Term change redraws only what follows from it (class lengths, days without class), never the box being typed in: Chrome changes a date box's value with each part typed. Dates before the year 1000 or that don't exist (February 30) are no dates, so a year being typed (0202) never makes a term of centuries.
- Merging a sub-topic's progress mark converts it to the share of the whole topic, rounded to a quarter (the shares the editor offers).
- The first topic of an exam is saved by exam date as a topic id when the chosen unit is a topic's first sub-topic (so merging or splitting keeps it), else as the sub-topic id; merging maps a sub-topic id to the topic. A skipped first topic starts the exam at the next topic taught; a deleted one means the default. A cumulative final exam ignores a saved first topic.
- Links in the Links section are keyed by exam and assignment name, so renaming an assignment in the Syllabus Designer drops its link.
- Mid-sentence mentions of a source in hints and skills are not linked or colored; only a line that starts with the source's short name is.
- On phones (700px wide or less), the toolbar isn't pinned, and boxes use shorter placeholders.
