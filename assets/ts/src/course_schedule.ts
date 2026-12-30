// ╭───────────────────────────────────────────────────────────────╮
// │                    Course Schedule page                       │
// ╰───────────────────────────────────────────────────────────────╯
// Edits a course's content (modules, topics, sub-topics, with hours, readings, practice problems,
// prerequisites, and skills), the sources its readings name, its term (the Syllabus Designer's answers for the same course), its delays, and its exam
// coverage, and shows the schedule for students (schedule/html.ts) beside the editor.
//
// The logic lives in schedule/*.ts; this file only builds the page. Structural changes (adding,
// deleting, moving, duplicating, merging) rebuild the editor and can be undone; typing only updates
// the saved state and the computed parts (dates under each topic, the summary, the diagram, the
// exams, and the preview).

import { enableDragReorder } from "./common/drag_reorder";
import { setupHelp } from "./common/help";
import { LINK_ICON, OPEN_ICON, PLUS_ICON, TRASH_ICON } from "./common/icons";
import { decimalChars, keepNumberChars, wholeNumberChars } from "./common/number_input";
import { setupPanels } from "./common/panels";
import { setupSplitPane } from "./common/split_pane";
import { loadJSON, saveJSON } from "./common/storage";
import { refreshCourseMenu, setupCourseMenu } from "./courses/menu";
import { activeCourse, addCourse, saveCourseList, scheduleKey, syllabusKey, updateAutoName } from "./courses/store";
import { Computed, compute } from "./schedule/compute";
import { exportBooks, importBooks } from "./schedule/books";
import { DropTarget, canMoveItem, dropItem, canDropItem, duplicateItem, mergeSubtopics, moveExamDate, moveItem, renameSource, replaceInReadings, sourceUses } from "./schedule/edit";
import { EXAMPLE_TERM_FIELDS, exampleSchedule } from "./schedule/examples";
import { ExamCoverage, cutoffDays } from "./schedule/exams";
import { dueText, escapeHtml, examPageHtml, examPageTitle, fmtHours, readingsHtml, readingsName, readingsTitle, scheduleHtml, sourceNameHtml } from "./schedule/html";
import { hrefOf, linkProblems, urlProblem, wholeLink, withLink } from "./schedule/links";
import { Module, Practice, SOURCE_COLORS, ScheduleState, Source, Topic, Unit, allIds, forgetNumbers, itemLabels, itemNumbers, keepNumbers, lines, moduleName, newId, practiceOf, reviewFirst, splitSource, topicHours, validSchedule } from "./schedule/model";
import { fixOrder, problems } from "./schedule/prereqs";
import { Searchable, searchItems } from "./schedule/search";
import { DEFAULT_MINUTES, datesOf, examDateProblems, isNoClass, midtermName, noClassCandidates, parseISO, readTerm, toISO } from "./schedule/term";
import { formatDateValue, setDateStyle } from "./syllabus/dates";
import { courseSiteUrl } from "./syllabus/links";
import { importantDateLine } from "./syllabus/important_dates";
import { WEEKDAYS } from "./syllabus/read";

const $ = <T extends HTMLElement = HTMLElement>(id: string) => document.getElementById(id) as T;

type Props<K extends keyof HTMLElementTagNameMap> = Omit<Partial<HTMLElementTagNameMap[K]>, "style"> & { style?: string } & Record<string, unknown>;
function el<K extends keyof HTMLElementTagNameMap>(tag: K, props: Props<K> = {} as Props<K>, ...children: (Node | string | null)[]): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(props)) {
    if (k.startsWith("data-") || k.startsWith("aria-") || k === "style" || k === "role") e.setAttribute(k, String(v));
    else (e as unknown as Record<string, unknown>)[k] = v;
  }
  for (const c of children) if (c !== null) e.append(c);
  return e;
}

// ⋘──────── Saved data ────────⋙

const courseSelect = $<HTMLSelectElement>("cs-course");
const courseList = setupCourseMenu(courseSelect);
const COURSE_ID = activeCourse(courseList).id;
const SYL_KEY = syllabusKey(COURSE_ID);
const SCHED_KEY = scheduleKey(COURSE_ID);

// The Syllabus Designer's answers: this page edits only the term fields and keeps everything else.
interface Syl { field: Record<string, string>; [key: string]: unknown }
function loadSyl(): Syl {
  const x = loadJSON<Record<string, unknown>>(SYL_KEY);
  const o = x && typeof x === "object" ? x : {};
  const field = o.field && typeof o.field === "object" ? o.field as Record<string, string> : {};
  return { choice: {}, multi: {}, ...o, field };
}
let syl = loadSyl();
let s: ScheduleState = validSchedule(loadJSON(SCHED_KEY));
let c: Computed = compute(s, syl.field);

function saveSyl(): void {
  saveJSON(SYL_KEY, syl);
  if (updateAutoName(courseList, COURSE_ID, syl.field)) refreshCourseMenu(courseSelect, courseList);
}
function save(): void {
  saveJSON(SCHED_KEY, s);
  pushBooks();
}
const field = (id: string) => (syl.field[id] ?? "").trim();
function setField(id: string, value: string): void {
  if (value.trim()) syl.field[id] = value;
  else delete syl.field[id];
  saveSyl();
}
setDateStyle(field("doc.dateFormat") || "long");

// ⋘──────── Books shared with the syllabus ────────⋙
// Listed sources are the rows of the Syllabus Designer's book list (see schedule/books.ts).
// `synced` is the sources as they were when the two were last the same.
let synced = JSON.stringify(s.sources);
// The sources' changes, written into the book list.
function pushBooks(): void {
  const now = JSON.stringify(s.sources);
  if (now === synced) return;
  const before = JSON.parse(synced) as Source[];
  synced = now;
  const text = syl.field["book.list"] ?? "";
  const next = exportBooks(text, before, s.sources);
  if (next !== text) setField("book.list", next);
}
// The book list's rows, read into the sources. True if a source changed.
function pullBooks(): boolean {
  const next = importBooks(s.sources, syl.field["book.list"] ?? "");
  const changed = JSON.stringify(next) !== JSON.stringify(s.sources);
  synced = JSON.stringify(next);
  if (changed) { s.sources = next; saveJSON(SCHED_KEY, s); }
  return changed;
}
pullBooks();

// Days without class once added on this page alone go into the syllabus's Important Dates, as
// holidays, where the days added now go.
if (s.extraNoClass.length) {
  setField("dates.list", [field("dates.list"), ...s.extraNoClass.map(d => importantDateLine({ spec: d.date, text: d.note || "No class", holiday: true }))].filter(Boolean).join("\n"));
  s.extraNoClass = [];
  save();
}

// ⋘──────── Undo ────────⋙

const undoStack: string[] = [];
const undoButton = el("button", { type: "button", textContent: "Undo", hidden: true });
$("cs-reset").after(undoButton);
function pushUndo(before = JSON.stringify(s)): void {
  undoStack.push(before);
  if (undoStack.length > 50) undoStack.shift();
  undoButton.hidden = false;
}
function undo(): void {
  const last = undoStack.pop();
  if (!last) return;
  s = validSchedule(JSON.parse(last));
  undoButton.hidden = !undoStack.length;
  save();
  renderAll();
}
undoButton.addEventListener("click", undo);

// Ctrl+Z (⌘Z on a Mac) undoes the last change to the topics, as the Undo button does. In a box
// typed in since it got the focus, it undoes the typing instead, as in any box.
const isTextBox = (x: EventTarget | null) => x instanceof HTMLTextAreaElement || (x instanceof HTMLInputElement && ["text", "number", "search", "email", "url"].includes(x.type));
let typedHere = false;
document.addEventListener("focusin", () => { typedHere = false; });
document.addEventListener("input", e => { if (isTextBox(e.target)) typedHere = true; });
document.addEventListener("keydown", e => {
  if (e.key.toLowerCase() !== "z" || !(e.ctrlKey || e.metaKey) || e.shiftKey || e.altKey) return;
  if ((isTextBox(e.target) && typedHere) || !undoStack.length) return;
  e.preventDefault();
  undo();
});

// ⋘──────── Formatting ────────⋙

const short = (iso: string) => formatDateValue(parseISO(iso)!, false, "medium");
const shortNoDay = (iso: string) => formatDateValue(parseISO(iso)!, false, "numeric");
const hoursText = (h: number) => `${Math.round(h * 10) / 10} h`;

// ⋘──────── Term ────────⋙
// A change in the Term section redraws only the parts that follow from it (the class lengths, the
// days without class), never the box being typed in. While a date is typed, each part typed (the
// month, the day, each digit of the year) changes the box's value, so replacing the box would end
// the typing.

function dateBox(id: string, label: string, props: { id?: string; onChange?: () => void } = {}): HTMLInputElement {
  const input = el("input", { type: "date", value: field(id), ...(props.id ? { id: props.id } : { "aria-label": label }) });
  input.addEventListener("change", () => {
    // The final exam's choices (topics added or taken off) are saved by its date.
    if (id === "course.finalDate") { moveExamDate(s, field(id), input.value); save(); }
    setField(id, input.value);
    props.onChange?.();
    refresh();
  });
  return input;
}
function dateInput(id: string, label: string, onChange?: () => void): HTMLLabelElement {
  return el("label", { className: "cs-field" }, el("span", { className: "cs-field-label", textContent: label }), dateBox(id, label, { onChange }));
}

function textBox(id: string, placeholder: string, onChange: () => void = () => refresh(), props: Record<string, string> = {}): HTMLInputElement {
  const input = el("input", { type: "text", value: field(id), placeholder, ...props });
  input.addEventListener("input", () => { setField(id, input.value); onChange(); });
  return input;
}
function textInput(id: string, label: string, placeholder: string, onChange: () => void = () => refresh()): HTMLLabelElement {
  return el("label", { className: "cs-field" }, el("span", { className: "cs-field-label", textContent: label }), textBox(id, placeholder, onChange));
}

function button(text: string, onClick: () => void, props: Record<string, string> = {}): HTMLButtonElement {
  const b = el("button", { type: "button", textContent: text, ...props });
  b.addEventListener("click", onClick);
  return b;
}

// A square button with an icon: a trash can that removes a row (red when pointed at, as in the
// Gmail link converter), or a + that adds one. The label says what it does.
function squareButton(icon: string, className: string, label: string, onClick: () => void): HTMLButtonElement {
  const b = el("button", { type: "button", className: `cs-square ${className}`, "aria-label": label, title: label });
  b.innerHTML = icon;
  b.addEventListener("click", onClick);
  return b;
}
const removeButton = (label: string, onClick: () => void) => squareButton(TRASH_ICON, "cs-remove", label, onClick);
const plusButton = (label: string, onClick: () => void) => squareButton(PLUS_ICON, "cs-plus", label, onClick);

// A button with nothing to do (Move up on the first topic, Include a topic when every topic is on
// the exam) is dimmed rather than disabled, so that it keeps the focus after the change that made
// it so, and its title says why. A click on it does nothing.
function unavailable<T extends HTMLElement>(b: T, why: string): T {
  if (why) {
    b.setAttribute("aria-disabled", "true");
    b.title = why;
    b.dataset.why = "";
  } else if (b.hasAttribute("aria-disabled")) {
    b.removeAttribute("aria-disabled");
    if ("why" in b.dataset) { b.removeAttribute("title"); delete b.dataset.why; }
  }
  return b;
}
document.addEventListener("click", e => {
  if ((e.target as Element).closest?.(".cs button[aria-disabled=true]")) { e.preventDefault(); e.stopImmediatePropagation(); }
}, true);

// ⋘──────── Links ────────⋙
// A link is a web address or a path on the course website, such as /assignments/12345, which is
// added to the end of the course website's address (the Syllabus Designer's Course website), as in
// the Syllabus Designer (see schedule/links.ts).

const siteUrl = () => courseSiteUrl(field("course.lms"));
// A phone's screen, where shorter hints fit the boxes.
const narrow = () => matchMedia("(max-width: 700px)").matches;

// A box whose links won't work is orange, and its title says how to fix them. The boxes are checked
// as they are typed in, and all of them again when the course website changes (see recheckLinks).
const linkCheckers = new WeakMap<Element, () => void>();
function checkLinks(input: HTMLInputElement | HTMLTextAreaElement, problemsOf: (value: string) => string[]): void {
  const update = () => {
    const found = problemsOf(input.value);
    input.classList.toggle("cs-bad-link", found.length > 0);
    if (found.length) {
      input.setAttribute("aria-invalid", "true");
      input.title = `To make the link work, ${found.join("; ")}.`;
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("title");
    }
  };
  input.dataset.linkCheck = "";
  linkCheckers.set(input, update);
  input.addEventListener("input", update);
  update();
}
function recheckLinks(): void {
  for (const x of document.querySelectorAll("[data-link-check]")) linkCheckers.get(x)?.();
}

// A button that opens the address in a box in a new tab, to check it, shown only when the address
// works. `address` reads the address from the box's text (the course website's box may hold a
// Markdown link).
function openButton(input: HTMLInputElement, address: (value: string) => string = v => v): HTMLAnchorElement {
  const a = el("a", { className: "cs-square cs-open", target: "_blank", rel: "noopener", "aria-label": "Open the link in a new tab", title: "Open the link in a new tab" });
  a.innerHTML = OPEN_ICON;
  const update = () => {
    const v = address(input.value).trim(), site = siteUrl();
    const href = v && !urlProblem(v, !!site) ? hrefOf(v, site) : "";
    a.hidden = !href;
    if (href) a.href = href; else a.removeAttribute("href");
  };
  input.addEventListener("input", update);
  a.dataset.linkCheck = "";
  linkCheckers.set(a, update);
  update();
  return a;
}

// A midterm or a day without class being added: "+ Midterm" and "+ Day or break" open a row of
// boxes to fill in. A midterm is saved once its date is whole; a day, with its Add button (or
// Enter). × drops either. The rows stay open while the Term section is redrawn.
let newMidterm: { date: string } | null = null;
let newDay: { start: string; end: string; note: string } | null = null;
// The box to focus once the Term section is redrawn.
let termFocus: string | null = null;
// Problems with the exam dates (see renderSummary), under them.
const examDatesNote = el("ul", { id: "cs-exam-dates-note", className: "cs-warnings cs-exam-dates-note", hidden: true });

// Add and × for a row being added. Enter in any of its boxes adds it; Escape drops it.
function newRowButtons(what: string, boxes: HTMLInputElement[], add: () => void, cancel: () => void): HTMLElement[] {
  for (const b of boxes) b.addEventListener("keydown", e => {
    if (e.key === "Enter") { e.preventDefault(); add(); } else if (e.key === "Escape") { e.preventDefault(); cancel(); }
  });
  return [button("Add", add), removeButton(`Don't add the ${what}`, cancel)];
}

function renderTerm(): void {
  const box = $("cs-term-fields");
  box.replaceChildren();
  // The days without class follow the first and last days.
  box.append(dateInput("course.start", "First day of instruction", () => renderDaysOff()), dateInput("course.end", "Last day of instruction", () => renderDaysOff()));

  // Meeting days
  const days = new Set(field("course.days").split(",").filter(Boolean));
  const toggles = el("div", { className: "cs-weekdays", role: "group" });
  for (const [id, name] of WEEKDAYS) {
    const box2 = el("input", { type: "checkbox", checked: days.has(id), "aria-label": name });
    box2.addEventListener("change", () => {
      if (box2.checked) days.add(id); else days.delete(id);
      setField("course.days", WEEKDAYS.map(([d]) => d).filter(d => days.has(d)).join(","));
      renderMinutes();
      refresh();
    });
    toggles.append(el("label", { className: "cs-weekday" }, box2, name.slice(0, 3)));
  }
  box.append(el("div", { className: "cs-field cs-field-wide" }, el("span", { className: "cs-field-label", textContent: "Class meeting days" }), toggles));

  // The class lengths (under Scheduling) follow the meeting times.
  box.append(textInput("course.meetings", "Meeting times", "9:20–10:25 am", () => { renderMinutes(); refresh(); }));

  // Midterms and the final exam, one under the other, with their boxes lined up. The midterms are
  // numbered in date order, as in the schedule.
  const midterms = field("exam.dates").split(/[;\n]/).map(x => x.trim()).filter(Boolean).sort();
  const saveMidterms = (list: string[]) => setField("exam.dates", list.filter(Boolean).sort().join("\n"));
  const exams = el("div", { className: "cs-exam-grid" });
  const examRow = (label: string, boxId: string, ...cells: Node[]) =>
    exams.append(label ? el("label", { className: "cs-exam-label", htmlFor: boxId, textContent: label }) : el("span"), el("div", { className: "cs-exam-cell" }, ...cells));
  midterms.forEach((d, i) => {
    const input = el("input", { type: "date", value: d, id: `cs-midterm-${i}` });
    input.addEventListener("change", () => {
      // The midterm's choices (topics added or taken off) are saved by its date.
      moveExamDate(s, midterms[i], input.value);
      save();
      midterms[i] = input.value;
      saveMidterms(midterms);
      refresh();
    });
    examRow(`Midterm ${i + 1}`, input.id, input, removeButton(`Remove midterm ${i + 1}`, () => {
      midterms.splice(i, 1);
      saveMidterms(midterms);
      termFocus = "cs-add-midterm";
      renderTerm();
      refresh();
    }));
  });
  if (newMidterm) {
    // The new midterm is saved once its date is whole, without an Add button; then its box goes on
    // as a midterm's, and leaving the row puts it in date order, with "+ Midterm" under it.
    const adding = newMidterm;
    let saved: string | null = null;
    const input = el("input", { type: "date", value: adding.date, id: "cs-new-midterm" });
    let settled = false;
    const settle = (focus: string | null) => {
      if (settled) return;
      settled = true;
      newMidterm = null;
      termFocus = focus;
      renderTerm();
      refresh();
    };
    input.addEventListener("input", () => { adding.date = input.value; });
    input.addEventListener("change", () => {
      if (!parseISO(input.value)) return;
      if (saved === null) midterms.push(input.value);
      else {
        moveExamDate(s, saved, input.value);
        save();
        midterms[midterms.indexOf(saved)] = input.value;
      }
      saved = input.value;
      saveMidterms(midterms);
      refresh();
    });
    const cancel = () => {
      if (saved !== null) { midterms.splice(midterms.indexOf(saved), 1); saveMidterms(midterms); }
      settle("cs-add-midterm");
    };
    input.addEventListener("keydown", e => {
      if (e.key === "Enter") { e.preventDefault(); if (saved !== null) settle("cs-add-midterm"); else input.focus(); }
      else if (e.key === "Escape") { e.preventDefault(); cancel(); }
    });
    const trash = removeButton("Remove this midterm", cancel);
    input.addEventListener("blur", e => {
      // The box the focus went to keeps it once the row is redrawn.
      if (saved !== null && e.relatedTarget !== trash) settle((e.relatedTarget as HTMLElement | null)?.id || null);
    });
    examRow(`Midterm ${midterms.length + 1}`, input.id, input, trash);
  } else {
    // "+ Midterm" is in the labels' column, under the midterms.
    exams.append(button("+ Midterm", () => { newMidterm = { date: "" }; termFocus = "cs-new-midterm"; renderTerm(); }, { id: "cs-add-midterm" }), el("span"));
  }
  examRow("Final exam", "cs-final-date", dateBox("course.finalDate", "Final exam", { id: "cs-final-date" }));
  examRow("Final exam time", "cs-final-time", textBox("course.finalTime", "8:00–11:00 am", () => refresh(), { id: "cs-final-time" }));
  // The final exam is in the lecture room unless it has its own place.
  examRow("Final exam location", "cs-final-place", textBox("course.finalLocation", field("course.location") || "The lecture room", () => refresh(), { id: "cs-final-place" }));
  box.append(el("div", { className: "cs-field cs-field-wide" },
    el("span", { className: "cs-field-label" }, el("span", { "data-help": "Midterms are in class, on class days, and take the whole class. The final exam has its own date and time, and it is in the lecture room (the Location in the Syllabus Designer) unless you give another place. The Syllabus Designer shows the same dates.", textContent: "Exams" })),
    exams, examDatesNote));

  // Days without class: the list, then "+ Day or break" or the day being added.
  const list = el("ul", { className: "cs-list" });
  const addDay = button("+ Day or break", () => {
    newDay = { start: "", end: "", note: "" };
    renderDaysOff();
    $("cs-new-day").focus();
  }, { id: "cs-add-day" });
  const addDayRow = el("div", { className: "cs-add-row" }, addDay);
  function renderDaysOff(): void {
    list.replaceChildren();
    // From the dates as they are now (the computed schedule catches up a frame later).
    const candidates = noClassCandidates(readTerm(syl.field));
    for (const cand of candidates) {
      const box3 = el("input", { type: "checkbox", checked: isNoClass(cand, s) });
      const ds = datesOf(cand.spec);
      const when = ds.length > 1 ? `${short(ds[0])} – ${short(ds[ds.length - 1])}` : short(ds[0]);
      const source = cand.source === "holiday" ? "US holiday" : "Important Dates";
      const li = el("li", { className: box3.checked ? "" : "cs-off" }, el("label", { className: "cs-check" }, box3, el("span", { className: "cs-day-text", textContent: `${when}: ${cand.text}` })), el("span", { className: "cs-tag", textContent: source }));
      box3.addEventListener("change", () => {
        s.noClass[cand.spec] = box3.checked;
        save();
        li.classList.toggle("cs-off", !box3.checked);
        refresh();
      });
      list.append(li);
    }
    if (!candidates.length && !newDay) list.append(el("li", { className: "cs-intro", textContent: "Enter the first and last days to see the holidays in the term." }));
    addDayRow.hidden = !!newDay;
    if (!newDay) return;
    // The day or break being added, as a row like the others.
    const adding = newDay;
    const start = el("input", { type: "date", value: adding.start, id: "cs-new-day", "aria-label": "First day without class" });
    const end = el("input", { type: "date", value: adding.end, "aria-label": "Last day without class (for a break)" });
    const note = el("input", { type: "text", value: adding.note, placeholder: "Conference travel", "aria-label": "Reason" });
    start.addEventListener("input", () => { adding.start = start.value; });
    end.addEventListener("input", () => { adding.end = end.value; });
    note.addEventListener("input", () => { adding.note = note.value; });
    const add = () => {
      if (!parseISO(start.value)) { start.focus(); return; }
      const spec = parseISO(end.value) && end.value > start.value ? `${start.value}..${end.value}` : start.value;
      // The day goes into the syllabus's Important Dates as a holiday, so it has no class here.
      setField("dates.list", [field("dates.list"), importantDateLine({ spec, text: note.value.trim() || "No class", holiday: true })].filter(Boolean).join("\n"));
      delete s.noClass[spec];
      save();
      newDay = null;
      renderDaysOff();
      addDay.focus();
      refresh();
    };
    const cancel = () => { newDay = null; renderDaysOff(); addDay.focus(); };
    list.append(el("li", {}, start, "to (optional)", end, note, ...newRowButtons("day", [start, end, note], add, cancel)));
  }
  renderDaysOff();
  box.append(el("div", { className: "cs-field cs-field-wide" },
    el("span", { className: "cs-field-label" }, el("span", { "data-help": "Checked days have no class. The list has the US holidays in the term and the syllabus's Important Dates. The US holidays that every campus observes, and the Important Dates marked as holidays in the Syllabus Designer, start checked. A day or break added here is added to the Important Dates as a holiday.", textContent: "Days without class" })),
    list, addDayRow));
  setupHelpIn(box);
  renderMinutes();
  if (termFocus) {
    const target = document.getElementById(termFocus);
    termFocus = null;
    target?.focus();
  }
}

// ⋘──────── Scheduling ────────⋙

// The minutes of each class on each meeting day, which the topics' hours fill: from the meeting
// times (under Term), unless a day's classes are a different length.
function renderMinutes(): void {
  const box = $("cs-minutes");
  box.replaceChildren();
  const days = new Set(field("course.days").split(",").filter(Boolean));
  const meetDays = WEEKDAYS.filter(([d]) => days.has(d));
  if (!meetDays.length) { box.append(el("span", { className: "cs-intro", textContent: "Choose the meeting days under Term first." })); return; }
  // From the meeting times as they are now (the computed schedule catches up a frame later).
  const fromTimes = String(readTerm(syl.field).defaultMinutes);
  for (const [id, name] of meetDays) {
    const input = el("input", { type: "text", inputMode: "numeric", value: s.classMinutes[id] ? String(s.classMinutes[id]) : "", placeholder: fromTimes, "aria-label": `${name} class length in minutes` });
    keepNumberChars(input, wholeNumberChars);
    input.addEventListener("input", () => {
      const n = Number(input.value);
      if (input.value && n > 0) s.classMinutes[id] = n; else delete s.classMinutes[id];
      save();
      refresh();
    });
    box.append(el("label", {}, name.slice(0, 3), input));
  }
}

// What the closed Scheduling section says: "50-minute classes · each topic starts where the last
// one ends".
const ROUNDING_NOTES: Record<ScheduleState["rounding"], string> = {
  none: "each topic starts where the last one ends",
  half: "topics start at the start or middle of a class",
  whole: "each topic starts a class",
};
function renderSchedulingNote(): void {
  const mins = [...new Set(c.meetings.map(m => m.minutes))].sort((a, b) => a - b);
  const length = !mins.length ? "" : mins.length === 1 ? `${mins[0]}-minute classes` : `${mins[0]}- to ${mins[mins.length - 1]}-minute classes`;
  $("cs-scheduling-note").textContent = [length, ROUNDING_NOTES[s.rounding]].filter(Boolean).join(" · ");
}

const roundingSelect = $<HTMLSelectElement>("cs-rounding");
roundingSelect.addEventListener("change", () => { s.rounding = roundingSelect.value as ScheduleState["rounding"]; save(); refresh(); });

// ⋘──────── Content editor ────────⋙

const openDetails = new Set<string>();
const totalEls = new Map<string, HTMLElement>();

// A unit's class time: a box with "h" after the number, so that it still says hours once the hint
// ("hours") is gone.
function hoursBox(u: Unit): HTMLElement {
  return el("span", { className: "cs-hours-box" }, hoursInput(u), el("span", { className: "cs-unit", "aria-hidden": "true", textContent: "h" }));
}
function hoursInput(u: Unit): HTMLInputElement {
  const input = el("input", { type: "text", inputMode: "decimal", value: u.hours === null ? "" : String(u.hours), placeholder: "hours", "aria-label": "Class time in hours", title: "Class time in hours (↑, ↓, Enter: the next topic's)", className: "cs-hours" });
  keepNumberChars(input, decimalChars);
  // ↑, ↓, and Enter go to the hours of the topic before or after, as in a spreadsheet column.
  input.addEventListener("keydown", e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    const dir = e.key === "ArrowDown" || e.key === "Enter" ? 1 : e.key === "ArrowUp" ? -1 : 0;
    const all = [...document.querySelectorAll<HTMLInputElement>("#cs-modules input.cs-hours")];
    const next = dir ? all[all.indexOf(input) + dir] : undefined;
    if (!next) return;
    e.preventDefault();
    next.focus();
    next.select();
  });
  input.addEventListener("input", () => {
    const n = parseFloat(input.value);
    u.hours = input.value.trim() && Number.isFinite(n) ? n : null;
    save();
    refresh();
  });
  return input;
}

// A title box. Alt+↑ and Alt+↓ move its module, topic, or sub-topic.
function titleInput(item: { id: string; title: string }, placeholder: string, label: string): HTMLInputElement {
  const input = el("input", { type: "text", value: item.title, placeholder, "aria-label": label });
  input.addEventListener("input", () => { item.title = input.value; save(); refresh(); });
  input.addEventListener("keydown", e => {
    if (!e.altKey || e.ctrlKey || e.metaKey || (e.key !== "ArrowUp" && e.key !== "ArrowDown")) return;
    e.preventDefault();
    structural(() => {
      const moved = moveItem(s, item.id, e.key === "ArrowUp" ? -1 : 1);
      if (moved) focusId = item.id;
      return moved;
    });
  });
  return input;
}

function iconButton(text: string, label: string, onClick: () => void): HTMLButtonElement {
  const b = el("button", { type: "button", className: "cs-icon", textContent: text, "aria-label": label, title: label });
  b.addEventListener("click", onClick);
  return b;
}

// A change that rebuilds the editor and can be undone. A change that returns false changed nothing.
function structural(change: () => void | boolean): void {
  const before = JSON.stringify(s);
  if (change() === false) return;
  // The review module stays first.
  reviewFirst(s.modules);
  // New and moved items get numbers to keep.
  if (s.output.keepNumbers) keepNumbers(s);
  // A change that changed nothing in the end (such as dragging Module A above the review module)
  // has nothing to undo.
  if (JSON.stringify(s) !== before) {
    pushUndo(before);
    save();
  }
  renderAll();
}

// A button in a topic's details that stays focused after the editor is rebuilt, so that pressing
// it again (such as Move up) repeats it.
let focusAction: string | null = null;
function actionButton(text: string, key: string, onClick: () => void, help?: string): HTMLButtonElement {
  const b = el("button", { type: "button", textContent: text, ...(help ? { "data-help": help } : {}) });
  // The rebuilt editor's button checks focusAction while onClick runs.
  b.addEventListener("click", () => { focusAction = key; onClick(); focusAction = null; });
  if (focusAction === key) requestAnimationFrame(() => b.focus());
  return b;
}

// ⋘──────── Readings, practice problems, and skills ────────⋙
// Each is a list of lines, edited as a row of boxes per line. A reading's or practice problem's row
// starts with a menu of the sources, so that only the rest ("Section 1.2") is typed; a line that
// doesn't start with a source's short name has "No source" and the whole line in its box. The
// menu's last choice adds a source (under Books and other sources). Enter adds a row below,
// Backspace in an empty row removes it, and the + under the last row adds one at the end. Under a
// practice problem are the skills it practices and a hint (see practiceMore).

type LineKey = "reading" | "practice" | "skills";
// An empty row's hint describes what goes in the box rather than showing an example, which could
// pass for a real entry. `bare` is the hint when the row has no source.
const LINE_KINDS: Record<LineKey, { label: string; one: string; placeholder: string; bare: string; sources: boolean }> = {
  reading: { label: "Reading", one: "reading", placeholder: "Section, chapter, or pages", bare: "Book and section, or a link", sources: true },
  practice: { label: "Practice", one: "practice problem", placeholder: "Exercises", bare: "Book and exercises", sources: true },
  skills: { label: "Skills", one: "skill", placeholder: "What students can do", bare: "What students can do", sources: false },
};

const getLines = (u: Unit, key: LineKey): string[] =>
  (key === "skills" ? [...u.skills] : key === "practice" ? u.practice.map(p => p.text).filter(Boolean) : lines(u.reading));

// "Lay" and "Section 1.2" make "Lay Section 1.2"; "3Blue1Brown" and ": Vectors" make "3Blue1Brown: Vectors".
const joinSource = (name: string, rest: string) => (/^[,:;.)]/.test(rest) ? `${name}${rest}` : `${name} ${rest}`);

const namedSources = () => s.sources.filter(x => x.short.trim());

// The source of the last reading (or practice problem) before a unit, for a new line's menu.
function sourceBefore(u: Unit, key: LineKey): string {
  let last = "";
  for (const m of s.modules) for (const t of m.topics) for (const x of [t as Unit, ...t.subtopics]) {
    if (x === u) return last || namedSources()[0]?.id || "";
    for (const l of getLines(x, key)) last = splitSource(l, s.sources).source?.id ?? last;
  }
  return last || namedSources()[0]?.id || "";
}

// The source menus' last choice, which adds a source (never a source's id).
const ADD_SOURCE = "+";
// A new source under Books and other sources, with the focus in its short name.
function addSource(): void {
  $<HTMLDetailsElement>("cs-sources-section").open = true;
  structural(() => {
    const id = newId(new Set(s.sources.map(x => x.id)));
    s.sources.push({ id, short: "", title: "", author: "", url: "" });
    focusId = id;
  });
}

// The line editors on the page, to redraw after their lines change elsewhere (see syncLines).
let lineEditors: { el: HTMLElement; render: () => void }[] = [];

function linesEditor(u: Unit, key: LineKey): HTMLElement {
  const kind = LINE_KINDS[key];
  const box = el("div", { className: `cs-lines cs-lines-${key}`, "data-unit": u.id, "data-key": key });
  const textOf = (row: HTMLElement) => row.querySelector<HTMLInputElement>(":scope > .cs-line-text")!;
  const linkOf = (row: HTMLElement) => row.querySelector<HTMLInputElement>(".cs-line-link")?.value ?? "";
  // A row's line: the line as saved until the row is changed, then its menu, box, and link put
  // together, joined as the saved line was ("3Blue1Brown: [Vectors](…)"), or else with a space.
  const lineOf = (row: HTMLElement): string => {
    if (row.dataset.saved !== undefined) return row.dataset.saved;
    const text = withLink(textOf(row).value, linkOf(row));
    const id = row.querySelector<HTMLSelectElement>(":scope > select")?.value;
    const src = id ? namedSources().find(x => x.id === id) : undefined;
    if (!src) return text;
    const name = src.short.trim(), sep = row.dataset.sep ?? "";
    return text ? (sep.trim() ? `${name}${sep}${text}` : joinSource(name, text)) : row.dataset.whole ? name : "";
  };
  const rows = () => [...box.querySelectorAll<HTMLElement>(":scope > .cs-line")];
  const isPractice = key === "practice";
  // A practice problem's skills or hint, as typed.
  const detailOf = (row: HTMLElement, which: "skills" | "hint") => row.querySelector<HTMLInputElement>(`.cs-practice-${which}`)?.value.trim() ?? "";
  const isEmpty = (row: HTMLElement) => !lineOf(row) && !(isPractice && (detailOf(row, "skills") || detailOf(row, "hint")));
  const store = () => {
    if (isPractice) u.practice = rows().map(r => practiceOf(lineOf(r), detailOf(r, "skills"), detailOf(r, "hint"))).filter(p => p.text || p.skills || p.hint);
    else if (key === "skills") u.skills = rows().map(lineOf).map(x => x.trim()).filter(Boolean);
    else u.reading = rows().map(lineOf).map(x => x.trim()).filter(Boolean).join("\n");
    save();
    refresh();
  };
  const focusText = (row: HTMLElement | undefined, atEnd = false) => {
    const input = row ? textOf(row) : null;
    if (!input) return;
    input.focus();
    if (atEnd) input.setSelectionRange(input.value.length, input.value.length);
  };
  // A new row below a row, with its source.
  const addAfter = (row: HTMLElement) => {
    const next = rowEl(null, row.querySelector<HTMLSelectElement>(":scope > select")?.value ?? "");
    row.after(next);
    focusText(next);
  };
  const enterAdds = (input: HTMLInputElement, row: HTMLElement) => input.addEventListener("keydown", e => {
    if (e.key === "Enter" && !e.altKey && !e.ctrlKey && !e.metaKey && !e.shiftKey) { e.preventDefault(); addAfter(row); }
  });
  // A labeled line under a row, with its box under the row's text box (see .cs-line-detail).
  const detailLine = (label: string, input: HTMLInputElement, ...buttons: HTMLElement[]) =>
    el("div", { className: "cs-line-detail" }, el("span", { className: "cs-detail-label", textContent: label }), input, ...buttons);
  // A row, with the sources as they are now: a source added or renamed since the editor was built
  // is in the menu. A reading's or practice problem's row has a link button, which opens its link's
  // line; a practice problem's has its skills and hint under it.
  const rowEl = (line: string | null, sourceId: string, practice?: Practice): HTMLElement => {
    const sources = kind.sources ? namedSources() : [];
    const split = line === null ? { source: null, rest: "" } : kind.sources ? splitSource(line, s.sources) : { source: null, rest: line };
    const row = el("div", { className: `cs-line${kind.sources ? "" : " cs-plain"}${isPractice ? " cs-practice-line" : ""}` });
    const handle = el("span", { className: "cs-handle cs-line-handle", textContent: "⠿", title: `Drag to reorder (or press Alt+↑ or Alt+↓ in the ${kind.one})`, "aria-hidden": "true" });
    handle.addEventListener("pointerdown", e => dragRow(row, e));
    row.append(handle);
    // What joins the source's name to the rest, such as the ": " of "3Blue1Brown: [Vectors](…)":
    // kept out of the box, and put back when the line is saved.
    const sep = split.source ? /^\s*[:,;.]?\s*/.exec(split.rest)![0] : "";
    row.dataset.sep = sep;
    if (line !== null) {
      row.dataset.saved = line;
      if (split.source && !split.rest.trim()) row.dataset.whole = "1";
    }
    // A rest that is one link ("[Section 1.1](https://…)") is its text in the box and its address in
    // the link's box.
    const rest = split.rest.slice(sep.length).trim();
    const whole = kind.sources ? wholeLink(rest) : null;
    const input = el("input", { type: "text", value: whole ? whole.text : rest, "aria-label": kind.label, className: "cs-line-text" });
    const changed = () => { delete row.dataset.saved; store(); };
    if (kind.sources) {
      const select = el("select", { "aria-label": `Source of the ${kind.one}` });
      select.append(...sources.map(x => new Option(x.short.trim(), x.id)), new Option("No source", ""), new Option("Add a source…", ADD_SOURCE));
      select.value = line === null ? (sources.some(x => x.id === sourceId) ? sourceId : "") : split.source?.id ?? "";
      let chosen = select.value;
      select.addEventListener("change", () => {
        if (select.value === ADD_SOURCE) { select.value = chosen; addSource(); return; }
        chosen = select.value;
        input.placeholder = chosen ? kind.placeholder : kind.bare;
        changed();
      });
      row.append(select);
    }
    input.placeholder = row.querySelector("select")?.value ? kind.placeholder : kind.bare;
    input.addEventListener("input", changed);
    enterAdds(input, row);
    input.addEventListener("keydown", e => {
      if (e.altKey && (e.key === "ArrowUp" || e.key === "ArrowDown")) {
        e.preventDefault();
        const all = rows(), j = all.indexOf(row) + (e.key === "ArrowUp" ? -1 : 1);
        if (j >= 0 && j < all.length) { moveRow(row, e.key === "ArrowUp" ? all[j] : all[j].nextElementSibling); input.focus(); }
        return;
      }
      // A row with a link, skills, or a hint isn't removed this way (its trash button removes it).
      if (e.key === "Backspace" && !input.value && rows().length > 1 && isEmpty(row)) {
        e.preventDefault();
        const all = rows(), i = all.indexOf(row);
        const prev = all[i - 1] ?? all[i + 1];
        row.remove();
        store();
        focusText(prev, true);
      }
    });
    row.append(input);
    checkLinks(input, v => linkProblems(v, !!siteUrl()));

    // The link: the link button opens its line, with the address, a button that opens it, and a
    // trash that removes it. A text with links of its own (written as [text](https://…)) has no link
    // button.
    const details: HTMLElement[] = [];
    if (kind.sources) {
      const link = el("input", { type: "text", value: whole?.url ?? "", placeholder: narrow() ? "https://… or /path" : "https://… or a course website path", "aria-label": `Link for this ${kind.one}`, className: "cs-line-link" });
      const open = openButton(link);
      const toggle = squareButton(LINK_ICON, "cs-link-toggle", `Link this ${kind.one} to a page, such as its section`, () => {
        show(true);
        link.focus();
      });
      const linkLine = detailLine("Link", link, open, removeButton("Remove the link", () => {
        if (link.value.trim()) pushUndo();
        link.value = "";
        link.dispatchEvent(new Event("input"));
        show(false);
        toggle.focus();
      }));
      const show = (on: boolean) => {
        linkLine.hidden = !on;
        toggle.setAttribute("aria-expanded", String(on));
      };
      // Text with a link of its own can't be one link as well.
      const ownLink = () => /\]\(/.test(input.value) && !link.value.trim();
      const updateToggle = () => { toggle.hidden = ownLink(); };
      show(!!whole?.url);
      updateToggle();
      input.addEventListener("input", updateToggle);
      link.addEventListener("input", () => { changed(); updateToggle(); });
      enterAdds(link, row);
      checkLinks(link, v => [urlProblem(v, !!siteUrl())].filter(Boolean));
      row.append(toggle);
      details.push(linkLine);
    }
    // A practice problem's skills and hint, each labeled, since a box's own hint is gone once
    // something is typed. A new row shows them once its box has text.
    if (isPractice) {
      const detail = (which: "skills" | "hint", label: string, placeholder: string) => {
        const x = el("input", { type: "text", value: practice?.[which] ?? "", placeholder, "aria-label": label, className: `cs-practice-${which}` });
        x.addEventListener("input", store);
        enterAdds(x, row);
        checkLinks(x, v => linkProblems(v, !!siteUrl()));
        return detailLine(label, x);
      };
      const lines = [detail("skills", "Skills practiced", "What the problems practice"), detail("hint", "Hint", "Optional")];
      const showLines = (on: boolean) => { for (const l of lines) l.hidden = !on; };
      showLines(!!practice || !!input.value);
      input.addEventListener("input", () => { if (input.value.trim()) showLines(true); });
      details.push(...lines);
    }
    row.append(removeButton(`Remove this ${kind.one}`, () => {
      const saved = !isEmpty(row);
      // The focus goes to the row that takes this one's place, or else to the one above it.
      const all = rows();
      let next: HTMLElement | undefined = all[all.indexOf(row) + 1] ?? all[all.indexOf(row) - 1];
      // Removing a saved line can be undone (Ctrl+Z); removing an empty row changes nothing.
      if (saved) pushUndo();
      row.remove();
      if (saved) store();
      // Without rows, readings and practice problems show only their +, and skills an empty row.
      if (!next && kind.sources) { foot.querySelector("button")?.focus(); return; }
      if (!next) box.prepend(next = rowEl(null, sourceBefore(u, key)));
      focusText(next);
    }), ...details);
    return row;
  };
  // A row moved before another row (or the +), as one change that can be undone.
  const moveRow = (row: HTMLElement, before: Element | null) => {
    if (before === row || before === row.nextElementSibling) return;
    const wasEmpty = isEmpty(row);
    if (!wasEmpty) pushUndo();
    box.insertBefore(row, before ?? foot);
    if (!wasEmpty) store();
  };
  // Dragging a row by its handle: the row follows the pointer up and down, a line shows where it
  // will go among the other rows, and it moves there when let go (Escape cancels).
  const dragRow = (row: HTMLElement, down: PointerEvent) => {
    if (down.button !== 0) return;
    down.preventDefault();
    const others = rows().filter(r => r !== row);
    if (!others.length) return;
    row.classList.add("cs-line-dragging");
    const line = el("div", { className: "cs-drop-line" });
    document.body.append(line);
    const startY = down.clientY, startScroll = scrollY;
    let before: Element | null = null;
    const move = (e: PointerEvent) => {
      row.style.transform = `translateY(${e.clientY - startY + scrollY - startScroll}px)`;
      const top = row.getBoundingClientRect().top;
      // The gap nearest the dragged row's top: above a row, or after the last one.
      const gaps = others.map((r, i) => ({ y: i ? (others[i - 1].getBoundingClientRect().bottom + r.getBoundingClientRect().top) / 2 : r.getBoundingClientRect().top - 2, before: r as Element }));
      gaps.push({ y: others[others.length - 1].getBoundingClientRect().bottom + 2, before: foot });
      const best = gaps.reduce((a, g) => (Math.abs(g.y - top) < Math.abs(a.y - top) ? g : a));
      before = best.before;
      const box2 = box.getBoundingClientRect();
      Object.assign(line.style, { left: `${box2.left}px`, top: `${best.y - 2}px`, width: `${box2.width}px` });
    };
    const end = (drop: boolean) => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", cancel);
      removeEventListener("keydown", key, true);
      line.remove();
      row.style.transform = "";
      row.classList.remove("cs-line-dragging");
      if (drop && before) moveRow(row, before);
    };
    const up = () => end(true);
    const cancel = () => end(false);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { e.preventDefault(); end(false); } };
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    addEventListener("pointercancel", cancel);
    addEventListener("keydown", key, true);
    move(down);
  };
  // The + under the last row adds a row at the end, with the last row's source.
  const foot = el("div", { className: "cs-line-foot" }, plusButton(`Add a ${kind.one}`, () => {
    const next = rowEl(null, rows().at(-1)?.querySelector<HTMLSelectElement>(":scope > select")?.value ?? sourceBefore(u, key));
    foot.before(next);
    focusText(next);
  }));
  const render = () => {
    const saved = isPractice ? u.practice.map(p => rowEl(p.text, "", p)) : getLines(u, key).map(l => rowEl(l, ""));
    // No readings or practice problems: only the +, as for a new topic. No skills: an empty row.
    box.replaceChildren(...(saved.length || kind.sources ? saved : [rowEl(null, sourceBefore(u, key))]), foot);
  };
  render();
  lineEditors.push({ el: box, render });
  return box;
}

// Shows the saved readings, practice problems, and skills again after a change to many of them (a
// source renamed, text replaced), without rebuilding the editor, and so without moving the focus.
function syncLines(): void {
  for (const x of lineEditors) if (x.el.isConnected && !x.el.contains(document.activeElement)) x.render();
}

// ⋘──────── Searchable menus ────────⋙
// A box that finds a topic as its number or title is typed, with the matches in a list under it (a
// combobox): ↑ and ↓ move through the matches, Enter or a click chooses one, and Escape closes the
// list. A click in the empty box lists every topic. `key` keeps the focus in the box after a choice
// rebuilds the editor, so that another can be chosen.
function searchPicker(opts: { items: Searchable[]; placeholder: string; label: string; key: string; choose: (id: string) => void }): HTMLElement {
  const listId = `cs-pick-${opts.key.replace(/[^\w-]/g, "-")}`;
  const input = el("input", { type: "text", role: "combobox", "aria-autocomplete": "list", "aria-expanded": "false", "aria-controls": listId, "aria-label": opts.label, placeholder: opts.placeholder, autocomplete: "off", spellcheck: false, className: "cs-pick-input" });
  const list = el("ul", { id: listId, role: "listbox", className: "cs-pick-list", "aria-label": opts.label, hidden: true });
  let matches: Searchable[] = [];
  let active = -1;
  const draw = () => {
    list.replaceChildren(...matches.map((x, i) => el("li", { id: `${listId}-${i}`, role: "option", "aria-selected": String(i === active), className: i === active ? "cs-active" : "" },
      x.label, x.note ? el("span", { className: "cs-pick-note" }, ` (${x.note})`) : "")));
    if (!matches.length) list.append(el("li", { className: "cs-pick-none", textContent: opts.items.length ? "No topic matches" : "No topics to choose from" }));
    if (active >= 0) {
      input.setAttribute("aria-activedescendant", `${listId}-${active}`);
      list.children[active]?.scrollIntoView({ block: "nearest" });
    } else input.removeAttribute("aria-activedescendant");
  };
  const open = () => {
    matches = searchItems(opts.items, input.value);
    // While typing, Enter chooses the best match.
    active = input.value.trim() && matches.length ? 0 : -1;
    list.hidden = false;
    input.setAttribute("aria-expanded", "true");
    draw();
  };
  const close = () => {
    list.hidden = true;
    active = -1;
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-activedescendant");
  };
  const pick = (i: number) => {
    const x = matches[i];
    if (!x) return;
    focusAction = opts.key;
    opts.choose(x.id);
    focusAction = null;
  };
  input.addEventListener("input", open);
  input.addEventListener("click", () => { if (list.hidden) open(); });
  input.addEventListener("blur", close);
  input.addEventListener("keydown", e => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (list.hidden) open();
      if (!matches.length) return;
      active = active < 0 ? 0 : Math.max(0, Math.min(matches.length - 1, active + (e.key === "ArrowDown" ? 1 : -1)));
      draw();
    } else if (e.key === "Enter" && !list.hidden && active >= 0) {
      e.preventDefault();
      pick(active);
    } else if (e.key === "Escape" && !list.hidden) {
      e.preventDefault();
      close();
    }
  });
  // A click on a match chooses it without taking the focus from the box first.
  list.addEventListener("mousedown", e => e.preventDefault());
  list.addEventListener("click", e => {
    const li = (e.target as HTMLElement).closest<HTMLElement>("li[role=option]");
    if (li) pick([...list.children].indexOf(li));
  });
  if (focusAction === opts.key) requestAnimationFrame(() => input.focus());
  return el("div", { className: "cs-pick" }, input, list);
}

// A unit's prerequisites: a chip for each (with a button that removes it), and under them a box
// that finds a topic to add by its number or title.
function prereqEditor(u: Unit, topic: Topic): HTMLElement {
  const labels = itemLabels(s);
  const mine = problems(s).filter(p => p.edge.to === u.id);
  const bad = new Set(mine.map(p => p.edge.from));
  const skippedPre = new Set(mine.filter(p => p.kind === "skipped").map(p => p.edge.from));
  const box = el("div", { className: "cs-prereqs" });
  if (u.prereqs.length) {
    const chips = el("div", { className: "cs-chips" });
    for (const p of u.prereqs) {
      const chip = el("span", { className: `cs-chip${bad.has(p) ? " cs-bad" : ""}`, title: skippedPre.has(p) ? "Skipped this term" : bad.has(p) ? "Comes after this topic, or is part of it" : "" }, `${labels.get(p) ?? "(deleted)"}${skippedPre.has(p) ? " (skipped)" : ""}`);
      chip.append(iconButton("×", `Remove the prerequisite ${labels.get(p) ?? ""}`, () => structural(() => { u.prereqs = u.prereqs.filter(x => x !== p); })));
      chips.append(chip);
    }
    box.append(chips);
  }
  const isSub = topic.subtopics.includes(u);
  // Not itself, its own sub-topics, or (for a sub-topic) its topic.
  const own = new Set([u.id, ...(isSub ? [topic.id] : topic.subtopics.map(x => x.id))]);
  const items: Searchable[] = [];
  for (const m of s.modules) for (const t of m.topics) for (const x of [t as Unit, ...t.subtopics]) {
    if (!own.has(x.id) && !u.prereqs.includes(x.id)) items.push({ id: x.id, label: labels.get(x.id) ?? "" });
  }
  box.append(searchPicker({
    items, key: `${u.id}:prereq`, label: "Add a prerequisite",
    // A phone's box has room for the shorter hint only.
    placeholder: narrow() ? "Type a number or title" : `${u.prereqs.length ? "Add another" : "Add a prerequisite"}: type a number or title`,
    choose: id => structural(() => { u.prereqs.push(id); }),
  }));
  return box;
}

// Under a unit's row: its readings, practice problems, skills, and prerequisites, each with a label
// (hidden by the "Under each topic" checkboxes, whose help explains them).
function unitLines(u: Unit, topic: Topic): HTMLElement {
  const box = el("div", { className: "cs-unit-lines" });
  const part = (kind: string, label: string, content: HTMLElement) =>
    box.append(el("span", { className: `cs-line-label cs-kind-${kind}`, textContent: label }), el("div", { className: `cs-line-content cs-kind-${kind}` }, content));
  part("reading", "Reading", linesEditor(u, "reading"));
  part("practice", "Practice", linesEditor(u, "practice"));
  // Not a topic (a review or a quiz): no skills of its own.
  if (!topic.activity || topic !== u) part("skills", "Skills", linesEditor(u, "skills"));
  part("prereqs", "Prerequisites", prereqEditor(u, topic));
  return box;
}

// The rest of a topic or sub-topic, under "More" at the bottom of it, where it opens: skipping,
// marking it as not a topic (a review or a quiz), its module, and splitting, merging, copying, and
// moving it.
function details(u: Unit, topic: Topic | null, module: Module | null): HTMLDetailsElement {
  const more = el("details", { className: "cs-more", open: openDetails.has(u.id) });
  more.addEventListener("toggle", () => { if (more.open) openDetails.add(u.id); else openDetails.delete(u.id); });
  const isTopic = !!topic && u === topic;
  more.append(el("summary", { textContent: "More", title: isTopic ? "Skip, split into sub-topics, duplicate, move, or change the module of this topic" : "Skip, duplicate, or move this sub-topic" }));
  const box = el("div", { className: "cs-details" });
  more.append(box);
  const labels = itemLabels(s);

  // The checkboxes, one under the other: skipping, and (for a topic) not a topic.
  const skip = el("input", { type: "checkbox", checked: !!u.skip });
  skip.addEventListener("change", () => structural(() => { if (skip.checked) u.skip = true; else delete u.skip; }));
  box.append(el("label", { className: "cs-check" }, skip,
    el("span", { "data-help": "Takes the topic out of the schedule but keeps it, with its number, in the list, as when the class drops a topic to catch up. The schedule lists the skipped topics. Uncheck to teach it again.", textContent: topic && u !== topic ? "Skip this sub-topic" : "Skip this topic" })));
  if (topic && u === topic) {
    const activity = el("input", { type: "checkbox", checked: !!topic.activity });
    activity.addEventListener("change", () => structural(() => { topic.activity = activity.checked; }));
    box.append(el("label", { className: "cs-check" }, activity, el("span", { "data-help": "For class time that isn't a topic, such as a review, a quiz, a demo, or project work. It's scheduled from its hours like a topic, with its readings and practice problems, but it has no number or skills, and no exam covers it.", textContent: "Not a topic (such as a review or a quiz)" })));
  }

  // Splitting, merging, copying, and moving, in a row
  const actions = el("div", { className: "cs-detail-actions" });
  if (topic && u === topic) {
    // A topic with sub-topics has "+ Sub-topic" under them instead.
    if (!topic.subtopics.length) actions.append(addSubButton(topic));
    if (topic.subtopics.length) {
      actions.append(actionButton("Merge the sub-topics", `${u.id}:merge`, () => structural(() => mergeSubtopics(s, topic)),
        "Makes the sub-topics part of the topic again: their hours add up, and their readings, practice problems, skills, and prerequisites join the topic's."));
    }
  }
  actions.append(
    actionButton("Duplicate", `${u.id}:copy`, () => structural(() => {
      focusId = duplicateItem(s, u.id);
      // A copy of a collapsed topic, right under it, is collapsed too.
      if (focusId && collapsed.has(u.id)) { collapsed.add(focusId); saveCollapsed(); }
    })),
    unavailable(actionButton("↑ Move up", `${u.id}:up`, () => structural(() => moveItem(s, u.id, -1))),
      canMoveItem(s, u.id, -1) ? "" : isTopic ? "It's the first topic" : "It's the first sub-topic of its topic"),
    unavailable(actionButton("↓ Move down", `${u.id}:down`, () => structural(() => moveItem(s, u.id, 1))),
      canMoveItem(s, u.id, 1) ? "" : isTopic ? "It's the last topic" : "It's the last sub-topic of its topic"));
  // A topic moves to the end of the module chosen, and its button keeps the focus there, which
  // brings it into view.
  if (topic && module && u === topic && s.modules.length < 2) {
    actions.append(unavailable(actionButton("Change module", `${topic.id}:module`, () => {}), "There is only one module"));
  } else if (topic && module && u === topic) {
    const key = `${topic.id}:module`;
    actions.append(menuButton("Change module", key, s.modules.map(m => ({
      label: labels.get(m.id) ?? "",
      current: m === module,
      choose: () => {
        focusAction = key;
        structural(() => {
          module.topics = module.topics.filter(t => t !== topic);
          delete topic.n;  // It takes the next number free in its new module.
          m.topics.push(topic);
        });
        focusAction = null;
      },
    }))));
  }
  box.append(actions);
  return more;
}

// A button that opens a menu of choices under it: ↑ and ↓ move through the choices, Enter or a
// click chooses one, and Escape closes the menu. The current choice is shown but can't be chosen.
function menuButton(text: string, key: string, choices: { label: string; current: boolean; choose: () => void }[]): HTMLElement {
  const wrap = el("span", { className: "cs-menu-wrap" });
  const menu = el("ul", { role: "menu", className: "cs-menu", "aria-label": text, hidden: true });
  const b = actionButton(`${text} ▾`, key, () => (menu.hidden ? open() : close()));
  b.setAttribute("aria-haspopup", "menu");
  b.setAttribute("aria-expanded", "false");
  const items = choices.map(x => {
    const li = el("li", { role: "menuitem", tabIndex: -1, textContent: x.current ? `${x.label} (current)` : x.label, ...(x.current ? { "aria-disabled": "true" } : {}) });
    li.addEventListener("click", () => { if (!x.current) { close(false); x.choose(); } });
    return li;
  });
  menu.append(...items);
  const choosable = () => items.filter((_, i) => !choices[i].current);
  const open = () => {
    menu.hidden = false;
    b.setAttribute("aria-expanded", "true");
    choosable()[0]?.focus();
  };
  const close = (focus = true) => {
    menu.hidden = true;
    b.setAttribute("aria-expanded", "false");
    if (focus) b.focus();
  };
  menu.addEventListener("keydown", e => {
    const list = choosable(), i = list.indexOf(document.activeElement as HTMLLIElement);
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      list[(i + (e.key === "ArrowDown" ? 1 : -1) + list.length) % list.length]?.focus();
    } else if (e.key === "Home" || e.key === "End") {
      e.preventDefault();
      (e.key === "Home" ? list[0] : list[list.length - 1])?.focus();
    } else if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      (document.activeElement as HTMLElement).click();
    } else if (e.key === "Escape") {
      e.preventDefault();
      close();
    } else if (e.key === "Tab") close(false);
  });
  // Clicking elsewhere closes it.
  wrap.addEventListener("focusout", e => { if (!wrap.contains(e.relatedTarget as Node | null)) close(false); });
  wrap.append(b, menu);
  return wrap;
}

// "Split into sub-topics" (under More), or "+ Sub-topic" under the sub-topics of a topic that has them.
function addSubButton(topic: Topic): HTMLButtonElement {
  const split = !topic.subtopics.length;
  const b = el("button", { type: "button", textContent: split ? "Split into sub-topics" : "+ Sub-topic" });
  b.addEventListener("click", () => addSubtopic(topic));
  return b;
}

// A new topic at the end of a module, with the focus in its title. It is collapsed if the topic
// above it is; its title still shows.
function addTopicTo(m: Module): void {
  structural(() => {
    const t: Topic = { id: newId(allIds(s)), title: "", hours: null, reading: "", practice: [], prereqs: [], skills: [], subtopics: [] };
    const above = m.topics.at(-1);
    m.topics.push(t);
    if (above && collapsed.has(above.id)) { collapsed.add(t.id); saveCollapsed(); }
    focusId = t.id;
  });
}

// A new sub-topic at the end of a topic's, with the focus in its title. A topic without sub-topics
// is split: its hours, practice problems, and skills go to its first sub-topic.
function addSubtopic(topic: Topic): void {
  const split = !topic.subtopics.length;
  structural(() => {
    const ids = allIds(s);
    if (!topic.subtopics.length) {
      // The topic's hours, practice problems, and skills move to its first sub-topic.
      topic.subtopics.push({ id: newId(ids), title: topic.title, hours: topic.hours, reading: "", practice: topic.practice, prereqs: [], skills: topic.skills });
      topic.practice = [];
      topic.skills = [];
      topic.hours = null;
    }
    const sub: Unit = { id: newId(ids), title: "", hours: null, reading: "", practice: [], prereqs: [], skills: [] };
    topic.subtopics.push(sub);
    if (split) openDetails.add(topic.id);
    focusId = sub.id;
  });
}

let focusId: string | null = null;

// An item of the editor: an <li> holding a body (.cs-body) with everything it shows. Dragging moves
// the body, never the <li>, whose box marks the item's place (see common/drag_reorder.ts).
// Collapsed modules show only their rows, and collapsed topics only their rows and their
// sub-topics' rows. Which are collapsed is saved for each course.
const COLLAPSED_KEY = `course-schedule-collapsed:${COURSE_ID}`;
const collapsed = new Set(loadJSON<string[]>(COLLAPSED_KEY) ?? []);
function saveCollapsed(): void {
  const ids = allIds(s);
  for (const id of collapsed) if (!ids.has(id)) collapsed.delete(id);
  saveJSON(COLLAPSED_KEY, [...collapsed]);
}
// The ▾ before a module's or topic's number, which collapses it (▸ expands it again).
function collapseButton(id: string, what: string): HTMLButtonElement {
  const b = el("button", { type: "button", className: "cs-collapse" });
  const show = () => {
    const on = collapsed.has(id);
    b.textContent = on ? "▸" : "▾";
    b.setAttribute("aria-expanded", String(!on));
    b.setAttribute("aria-label", `${on ? "Expand" : "Collapse"} ${what}`);
    b.title = on ? `Expand ${what}` : `Collapse ${what}`;
  };
  b.addEventListener("click", () => {
    if (collapsed.has(id)) collapsed.delete(id); else collapsed.add(id);
    saveCollapsed();
    show();
    b.closest("li")?.classList.toggle("cs-collapsed", collapsed.has(id));
  });
  show();
  return b;
}

function itemEl(className: string, ...children: Node[]): HTMLLIElement {
  return el("li", { className }, el("div", { className: "cs-body" }, ...children));
}
const bodyOf = (item: Element) => item.querySelector<HTMLElement>(":scope > .cs-body")!;

function unitRow(u: Unit, num: string, extra: { topic: Topic; module: Module; isTopic: boolean }): HTMLLIElement {
  const { topic, module, isTopic } = extra;
  const hasSubs = isTopic && topic.subtopics.length > 0;
  const hours: HTMLElement = hasSubs ? el("span", { className: "cs-total" }) : hoursBox(u);
  if (hasSubs) totalEls.set(u.id, hours);
  const flag = el("span", { className: "cs-flag", "data-flag": u.id });
  const last = !isTopic && topic.subtopics.length === 1;
  const remove = removeButton(isTopic ? "Delete this topic" : last ? "Delete this sub-topic (its hours, readings, and skills go back to the topic)" : "Delete this sub-topic", () => structural(() => {
    if (isTopic) module.topics = module.topics.filter(t => t !== topic);
    // The topic gets back what its last sub-topic had, as before it was split.
    else if (last) mergeSubtopics(s, topic);
    else topic.subtopics = topic.subtopics.filter(x => x !== u);
  }));
  const title = titleInput(u, isTopic ? (topic.activity ? "Review, quiz…" : "Topic") : "Sub-topic", isTopic ? "Topic title" : "Sub-topic title");
  title.classList.add("cs-title-input");
  // Enter in a title goes to the next topic's title (in the same module), or the next sub-topic's
  // (in the same topic). In the last one's, it adds a topic or sub-topic below it.
  title.addEventListener("keydown", e => {
    if (e.key !== "Enter" || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    const siblings: Unit[] = isTopic ? module.topics : topic.subtopics;
    const next = siblings[siblings.indexOf(u) + 1];
    if (next) {
      const box = document.querySelector<HTMLInputElement>(`#cs-modules li[data-id="${next.id}"] > .cs-body > .cs-row .cs-title-input`);
      box?.focus();
      box?.select();
    } else if (isTopic) addTopicTo(module);
    else addSubtopic(topic);
  });
  if (focusId === u.id) requestAnimationFrame(() => title.focus());
  // The editor doesn't show dates (the schedule does), only whether the unit is skipped.
  const skipped = !!u.skip || !!topic.skip;
  const note = el("span", { className: "cs-row-note", textContent: skipped ? "Skipped" : "" });
  // Not a topic (a review or a quiz): no number.
  const numEl = el("span", { className: "cs-num" }, isTopic ? collapseButton(u.id, "this topic") : null, num);
  if (isTopic && topic.activity) numEl.title = "Not a topic, so it has no number";
  const row = el("div", { className: "cs-row cs-unit-row" },
    el("span", { className: "cs-handle", textContent: "⠿", title: "Drag to reorder (or press Alt+↑ or Alt+↓ in the title)", "aria-hidden": "true" }),
    numEl, title, hours, note,
    el("span", { className: "cs-row-actions" }, flag, remove));
  // "More" at the bottom, directly above what it opens.
  return itemEl(`${isTopic ? `cs-topic${topic.activity ? " cs-activity" : ""}` : "cs-sub"}${u.skip ? " cs-skipped" : ""}${isTopic && collapsed.has(u.id) ? " cs-collapsed" : ""}`, row, unitLines(u, topic), details(u, topic, module));
}

function renderContent(): void {
  const nums = itemNumbers(s);
  // A new, moved, or copied topic or sub-topic to focus is shown: its module expands. Its topic
  // stays as it is, since a collapsed topic still shows its sub-topics' rows.
  if (focusId) for (const m of s.modules) {
    if (m.topics.some(t => [t, ...t.subtopics].some(u => u.id === focusId))) collapsed.delete(m.id);
  }
  const ul = $("cs-modules");
  ul.replaceChildren();
  totalEls.clear();
  lineEditors = [];
  s.modules.forEach((m, mi) => {
    const topics = el("ul", { className: "cs-topics" });
    m.topics.forEach(t => {
      const li = unitRow(t, t.activity ? "—" : nums.get(t.id) ?? "", { topic: t, module: m, isTopic: true });
      li.dataset.id = t.id;
      if (t.subtopics.length) {
        const subs = el("ul", { className: "cs-subs" });
        t.subtopics.forEach(u => {
          const sli = unitRow(u, nums.get(u.id) ?? "", { topic: t, module: m, isTopic: false });
          sli.dataset.id = u.id;
          subs.append(sli);
        });
        // "+ Sub-topic" ends the sub-topics, where the new sub-topic goes.
        bodyOf(li).append(subs, el("div", { className: "cs-add-row cs-sub-foot" }, addSubButton(t)));
        for (const sli of subs.children) dragUnit(sli as HTMLElement);
      }
      topics.append(li);
    });
    // "+ Topic" ends the module, where the new topic goes.
    const name = moduleName(m, nums);
    const addTopic = button("+ Topic", () => addTopicTo(m), { "aria-label": `Add a topic to ${m.review ? "the review module" : name}` });
    const removeModule = removeButton(m.review ? "Delete the review module and its topics" : "Delete this module and its topics", () => {
      if (m.topics.length && !confirm(`Delete ${itemLabels(s).get(m.id)} and its ${m.topics.length} topics? (Undo or Ctrl+Z brings them back.)`)) return;
      structural(() => { s.modules = s.modules.filter(x => x !== m); });
    });
    const total = el("span", { className: "cs-total" });
    totalEls.set(m.id, total);
    // The review module stays first, so it can't be dragged.
    const title = titleInput(m, m.review ? "What it reviews" : "Module title", m.review ? "Review module title" : "Module title");
    if (focusId === m.id) requestAnimationFrame(() => title.focus());
    const row = el("div", { className: "cs-row" },
      m.review ? el("span") : el("span", { className: "cs-handle", textContent: "⠿", title: "Drag to reorder (or press Alt+↑ or Alt+↓ in the title)", "aria-hidden": "true" }),
      el("span", { className: "cs-num" }, collapseButton(m.id, m.review ? "the review module" : name), name),
      title,
      el("span", { className: "cs-row-actions" }, total, removeModule));
    const li = itemEl(`cs-module${m.review ? " cs-review" : ""}${collapsed.has(m.id) ? " cs-collapsed" : ""}`, row, topics, el("div", { className: "cs-add-row cs-module-foot" }, addTopic));
    li.dataset.index = String(mi);
    li.dataset.id = m.id;
    ul.append(li);
    for (const tli of topics.children) dragUnit(tli as HTMLElement);
  });
  for (const mli of ul.children) dragList(ul, mli as HTMLElement, order => { s.modules = order.map(i => s.modules[i]); });
  if (!s.modules.length) ul.append(el("li", { className: "cs-intro", textContent: "No topics yet. Add a module, or open the example course to see how a finished schedule looks." }));
  // One review module at most.
  $("cs-review-add").hidden = s.modules.some(m => m.review);
  focusId = null;
  setupHelpIn(ul);
}

// Dragging a topic or sub-topic: its row follows the pointer, and a line shows where it will go,
// among a module's topics or among a topic's sub-topics: the place nearest the dragged row's top
// left corner, so that how far the row is indented picks between a topic and a sub-topic. A sub-topic dragged among the topics becomes a topic,
// and a topic dragged among a topic's sub-topics becomes a sub-topic (see dropItem). The page
// scrolls near the window's top and bottom edges; Escape cancels.
function dragUnit(item: HTMLElement): void {
  const handle = item.querySelector<HTMLElement>(":scope > .cs-body > .cs-row > .cs-handle");
  const id = item.dataset.id!;
  if (!handle) return;
  handle.addEventListener("pointerdown", down => {
    if (down.button !== 0) return;
    down.preventDefault();
    const body = bodyOf(item);
    item.classList.add("cs-dragging");
    const line = el("div", { className: "cs-drop-line", hidden: true });
    document.body.append(line);
    const startX = down.clientX, startY = down.clientY, startScroll = scrollY;
    let pointer = { x: down.clientX, y: down.clientY };
    let target: DropTarget | null = null;

    // The places it can go: between the items of each topic list and sub-topic list on screen.
    const places = () => {
      const out: { target: DropTarget; x: number; y: number; width: number }[] = [];
      for (const ul of $("cs-modules").querySelectorAll<HTMLElement>(".cs-topics, .cs-subs")) {
        if (!ul.offsetParent || item.contains(ul)) continue;
        const owner = ul.closest<HTMLElement>("li")!.dataset.id!;
        const kids = [...ul.children].filter(c => c !== item).map(c => c.getBoundingClientRect());
        const box = ul.getBoundingClientRect();
        const ys = kids.length ? [kids[0].top - 3, ...kids.slice(1).map((r, k) => (kids[k].bottom + r.top) / 2), kids[kids.length - 1].bottom + 3] : [box.top];
        ys.forEach((y, index) => {
          const t: DropTarget = ul.classList.contains("cs-topics") ? { module: owner, index } : { topic: owner, index };
          if (canDropItem(s, id, t)) out.push({ target: t, x: box.left, y, width: box.width });
        });
      }
      return out;
    };
    const update = () => {
      body.style.transform = `translate(${pointer.x - startX}px, ${pointer.y - startY + scrollY - startScroll}px)`;
      const r = body.getBoundingClientRect();
      let best: ReturnType<typeof places>[number] | null = null, bestDist = Infinity;
      for (const p of places()) {
        const d = Math.abs(r.top - p.y) + Math.abs(r.left - p.x);
        if (d < bestDist) { best = p; bestDist = d; }
      }
      target = best?.target ?? null;
      line.hidden = !best;
      if (best) Object.assign(line.style, { left: `${best.x}px`, top: `${best.y - 2}px`, width: `${best.width}px` });
    };
    // Scrolling near the edges, while the pointer is held there.
    let frame = requestAnimationFrame(function scroll() {
      const edge = 70, top = parseFloat(getComputedStyle($("cs-layout")).getPropertyValue("--cs-top")) || 0;
      const dy = pointer.y < top + edge ? -12 : pointer.y > innerHeight - edge ? 12 : 0;
      if (dy) { scrollBy(0, dy); update(); }
      frame = requestAnimationFrame(scroll);
    });
    const move = (e: PointerEvent) => { pointer = { x: e.clientX, y: e.clientY }; update(); };
    const end = (drop: boolean) => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerup", up);
      removeEventListener("pointercancel", cancel);
      removeEventListener("keydown", key, true);
      cancelAnimationFrame(frame);
      line.remove();
      body.style.transform = "";
      item.classList.remove("cs-dragging");
      if (drop && target) { const to = target; structural(() => dropItem(s, id, to)); }
    };
    const up = () => end(true);
    const cancel = () => end(false);
    const key = (e: KeyboardEvent) => { if (e.key === "Escape") { e.preventDefault(); end(false); } };
    addEventListener("pointermove", move);
    addEventListener("pointerup", up);
    addEventListener("pointercancel", cancel);
    addEventListener("keydown", key, true);
    update();
  });
}

function dragList(list: HTMLElement, item: HTMLElement, apply: (order: number[]) => void): void {
  const handle = item.querySelector<HTMLElement>(":scope > .cs-body > .cs-row > .cs-handle");
  if (!handle) return;
  enableDragReorder({
    list, item, handle, bodyOf, draggingClass: "cs-dragging",
    onEnd: (order, changed) => { if (changed) structural(() => apply(order)); },
  });
}

// Which parts show under each topic (the checkboxes above the topics), the same for every course.
const VIEW_KEY = "course-schedule-view";
const VIEW_PARTS: [string, string][] = [["reading", "cs-show-reading"], ["practice", "cs-show-practice"], ["skills", "cs-show-skills"], ["prereqs", "cs-show-prereqs"]];
const view = { reading: true, practice: true, skills: true, prereqs: true, ...(loadJSON<Record<string, boolean>>(VIEW_KEY) ?? {}) } as Record<string, boolean>;
function applyView(): void {
  for (const [part] of VIEW_PARTS) $("cs-modules").classList.toggle(`cs-hide-${part}`, !view[part]);
}
for (const [part, id] of VIEW_PARTS) {
  const box = $<HTMLInputElement>(id);
  box.checked = view[part];
  box.addEventListener("change", () => { view[part] = box.checked; saveJSON(VIEW_KEY, view); applyView(); });
}
applyView();

// Collapse all: every module (and topic) shows only its row. Expand all: everything shows.
$("cs-collapse-all").addEventListener("click", () => {
  for (const m of s.modules) { collapsed.add(m.id); for (const t of m.topics) collapsed.add(t.id); }
  saveCollapsed();
  renderContent();
  refresh();
});
$("cs-expand-all").addEventListener("click", () => {
  collapsed.clear();
  saveCollapsed();
  renderContent();
  refresh();
});

$("cs-add-module").addEventListener("click", () => structural(() => {
  const m: Module = { id: newId(allIds(s)), title: "", topics: [] };
  s.modules.push(m);
  focusId = m.id;
}));
// The review module goes before Module A.
$("cs-add-review").addEventListener("click", () => structural(() => {
  const m: Module = { id: newId(allIds(s)), title: "", topics: [], review: true };
  s.modules.unshift(m);
  focusId = m.id;
}));

// ⋘──────── Sources ────────⋙

// The Syllabus menu's choice for a source the syllabus doesn't list (never a kind of book).
const NOT_LISTED = "\u0000";

// Each source is a card: its name as students see it (in its color, with a line of that color
// down the card's left side), its trash, and its parts, each labeled.
function renderSources(): void {
  const list = $("cs-sources");
  list.replaceChildren();
  s.sources.forEach((src, i) => {
    const boxId = (key: string) => `cs-src-${src.id}-${key}`;
    const input = (key: "short" | "title" | "author" | "url" | "note", placeholder: string, onInput: () => void) => {
      const x = el("input", { type: "text", id: boxId(key), value: src[key] ?? "", placeholder, className: `cs-src-${key}` });
      x.addEventListener("input", () => { src[key] = x.value; save(); onInput(); });
      return x;
    };
    const card = el("li", { className: "cs-source" });
    // The name as students see it.
    const heading = el("span", { className: "cs-src-heading" });
    const showName = () => {
      if (src.short.trim()) {
        heading.innerHTML = sourceNameHtml(src, siteUrl());
        // A look, not a link.
        for (const a of heading.querySelectorAll("a")) { a.removeAttribute("href"); a.removeAttribute("title"); }
      } else heading.replaceChildren(el("span", { className: "cs-src-new", textContent: "New source" }));
      card.style.borderLeftColor = src.color ?? "";
    };

    // A new short name reaches the topics' source menus once the box is left (see "change").
    const short = input("short", "Such as Shores", () => { showName(); refresh(); });
    if (focusId === src.id) requestAnimationFrame(() => short.focus());
    // Once the new name is in, the readings that start with the old one start with the new one.
    let before = src.short;
    short.addEventListener("focus", () => { before = src.short; });
    short.addEventListener("change", () => {
      const snapshot = JSON.stringify({ ...s, sources: s.sources.map(x => (x === src ? { ...x, short: before } : x)) });
      const n = renameSource(s, before, src.short);
      before = src.short;
      // The source menus show the new name.
      syncLines();
      if (!n) return;
      pushUndo(snapshot);
      save();
      syncLines();
      refresh();
      $("cs-sources-status").textContent = `${n} ${n === 1 ? "reading or practice problem now starts" : "readings and practice problems now start"} with “${src.short.trim()}”.`;
    });
    const url = input("url", narrow() ? "https://… or /path" : "https://… or a course website path", () => { showName(); refresh(); });
    checkLinks(url, v => [urlProblem(v, !!siteUrl())].filter(Boolean));
    const color = el("select", { id: boxId("color"), className: "cs-src-color" });
    color.append(new Option("Link color", ""), ...SOURCE_COLORS.map(([name, c]) => new Option(name, c)));
    color.value = src.color ?? "";
    color.addEventListener("change", () => {
      if (color.value) src.color = color.value; else delete src.color;
      save();
      showName();
      refresh();
    });
    const label = (key: string, text: string, help?: string) =>
      el("label", { htmlFor: boxId(key) }, help ? el("span", { "data-help": help, textContent: text }) : text);
    // Whether the syllabus lists the source, and its note there, shown once it does.
    const note = input("note", "The main textbook for our class.", () => {});
    const listed = el("select", { id: boxId("syllabus"), className: "cs-src-syllabus" });
    const kinds = ["Required", "Optional"];
    if (src.syllabus !== undefined && !kinds.includes(src.syllabus)) kinds.push(src.syllabus);
    listed.append(...kinds.map(k => new Option(k || "Listed", k)), new Option("Not listed", NOT_LISTED));
    listed.value = src.syllabus ?? NOT_LISTED;
    const noteRow = [label("note", "Note", "A sentence about the book, such as what it's for. Only the syllabus shows it."), note];
    const showNote = () => { for (const x of noteRow) x.hidden = src.syllabus === undefined; };
    listed.addEventListener("change", () => {
      if (listed.value === NOT_LISTED) delete src.syllabus; else src.syllabus = listed.value;
      save();
      showNote();
    });

    // Removing a source that readings or practice problems name asks first, and says how many.
    const name = () => src.short.trim() || "this source";
    const warning = el("div", { className: "cs-src-warning", hidden: true });
    const remove = () => structural(() => { s.sources.splice(i, 1); });
    const trash = removeButton(`Remove ${name()}`, () => {
      const { readings, practice } = sourceUses(s, src);
      if (!readings && !practice) { remove(); return; }
      const count = (n: number, one: string, many: string) => (n ? `${n} ${n === 1 ? one : many}` : "");
      const what = [count(readings, "reading", "readings"), count(practice, "practice problem", "practice problems")].filter(Boolean).join(" and ");
      const keep = button("Keep it", () => { warning.hidden = true; trash.focus(); });
      const yes = button(`Remove ${name()}`, remove, { className: "cs-confirm" });
      warning.replaceChildren(
        el("p", {}, `${what} ${readings + practice === 1 ? "names" : "name"} ${name()}. Without the source, ${readings + practice === 1 ? "it keeps" : "they keep"} the name as plain text, with no link or color. Undo (or Ctrl+Z) brings the source back.`),
        el("div", { className: "cs-add-row" }, yes, keep));
      warning.hidden = false;
      yes.focus();
    });
    card.append(
      el("div", { className: "cs-src-head" }, heading, trash),
      el("div", { className: "cs-src-grid" },
        label("short", "Short name", "The name the readings and practice problems use, such as Shores. It can have an emoji in it, such as Ford 🛻. A new name changes the readings and practice problems that use the old one."),
        short,
        label("title", "Title"), input("title", "Such as Applied Linear Algebra and Matrix Analysis", () => refresh()),
        label("author", "Author"), input("author", "Such as Thomas S. Shores (2018)", () => refresh()),
        label("url", "Link", "Where the name links, wherever a reading or practice problem starts with it: a web address, or a path on the course website, such as /assignments/12345 (see Links)."), url, openButton(url),
        label("color", "Color", "The color of the name on the page of readings and practice problems. Each is dark enough to read."), color,
        label("syllabus", "Syllabus", "Whether the syllabus lists the source under Required Materials, as required or optional, with its title, author, link, and note. The Syllabus Designer's Books (under Materials) are the listed sources: a change on either page shows on the other."), listed,
        ...noteRow),
      warning);
    showName();
    showNote();
    list.append(card);
  });
  $("cs-sources-note").textContent = s.sources.length ? s.sources.map(x => x.short.trim()).filter(Boolean).join(", ") : "";
  setupHelpIn(list);
}

// Replacing text in every reading and practice problem, or in one module's.
const findBox = $<HTMLInputElement>("cs-find");
const replaceBox = $<HTMLInputElement>("cs-replace-with");
const scopeSelect = $<HTMLSelectElement>("cs-replace-scope");
function renderScope(): void {
  const labels = itemLabels(s);
  const value = scopeSelect.value;
  scopeSelect.replaceChildren(new Option("every module", ""), ...s.modules.map(m => new Option(labels.get(m.id) ?? "", m.id)));
  scopeSelect.value = s.modules.some(m => m.id === value) ? value : "";
}
function replaceAll(): void {
  const status = $("cs-replace-status");
  if (!findBox.value) { findBox.focus(); return; }
  const scope = s.modules.find(m => m.id === scopeSelect.value);
  let n = 0;
  structural(() => {
    n = replaceInReadings(scope ? { ...s, modules: [scope] } : s, findBox.value, replaceBox.value);
    return n > 0;
  });
  status.textContent = n ? `Changed ${n} ${n === 1 ? "line" : "lines"}.` : `No reading or practice problem${scope ? " in that module" : ""} has “${findBox.value}”.`;
}
$("cs-replace-button").addEventListener("click", replaceAll);
// Replace all is dimmed until there's text to replace.
const replaceReady = () => unavailable($("cs-replace-button"), findBox.value ? "" : "Type the text to replace first");
findBox.addEventListener("input", replaceReady);
replaceReady();
for (const box of [findBox, replaceBox]) box.addEventListener("keydown", e => { if (e.key === "Enter") { e.preventDefault(); replaceAll(); } });

$("cs-add-source").addEventListener("click", addSource);

// ⋘──────── Falling behind ────────⋙

function meetingSelect(value: string, label: string): HTMLSelectElement {
  const select = el("select", { "aria-label": label });
  for (const m of c.meetings) select.append(new Option(`${short(m.date)}${m.exam ? ` (${m.exam})` : ""}`, m.date, false, m.date === value));
  if (value && !c.meetings.some(m => m.date === value)) select.prepend(new Option(`${parseISO(value) ? short(value) : value} (no class)`, value, false, true));
  return select;
}

// The last class meeting on or before today, or the first one.
function recentMeeting(): string {
  const today = toISO(new Date());
  const past = c.meetings.filter(m => m.date <= today);
  return (past[past.length - 1] ?? c.meetings[0])?.date ?? today;
}

const FRACTIONS: [number, string][] = [[0.25, "a quarter of"], [0.5, "half of"], [0.75, "three quarters of"], [1, "all of"]];

function renderProgress(): void {
  const lost = $("cs-lost");
  lost.replaceChildren();
  s.lost.forEach((l, i) => {
    const date = meetingSelect(l.date, "Date");
    date.addEventListener("change", () => { l.date = date.value; save(); refresh(); });
    const minutes = el("input", { type: "text", inputMode: "numeric", value: l.minutes === null ? "" : String(l.minutes), placeholder: "whole class", "aria-label": "Minutes lost", style: "width:6.5rem" });
    keepNumberChars(minutes, wholeNumberChars);
    minutes.addEventListener("input", () => { l.minutes = minutes.value ? Number(minutes.value) : null; save(); refresh(); });
    const note = el("input", { type: "text", value: l.note, placeholder: "Class cancelled", "aria-label": "Note for students" });
    note.addEventListener("input", () => { l.note = note.value; save(); refresh(); });
    lost.append(el("li", {}, date, minutes, "min", note, removeButton("Remove this lost class time", () => structural(() => { s.lost.splice(i, 1); }))));
  });
  const labels = itemLabels(s);
  const cps = $("cs-checkpoints");
  cps.replaceChildren();
  s.checkpoints.forEach((cp, i) => {
    const date = meetingSelect(cp.date, "Date");
    date.addEventListener("change", () => { cp.date = date.value; save(); refresh(); });
    const fraction = el("select", { "aria-label": "How much" });
    for (const [f, text] of FRACTIONS) fraction.append(new Option(text, String(f), false, Math.abs(f - cp.fraction) < 0.01));
    fraction.addEventListener("change", () => { cp.fraction = Number(fraction.value); save(); refresh(); });
    const unit = el("select", { "aria-label": "Topic" });
    for (const pl of c.list) unit.append(new Option(labels.get(pl.unit.id) ?? "", pl.unit.id, false, pl.unit.id === cp.unit));
    unit.addEventListener("change", () => { cp.unit = unit.value; save(); refresh(); });
    cps.append(el("li", {}, "By the end of", date, "we had taught", fraction, unit, removeButton("Remove this entry of the progress log", () => structural(() => { s.checkpoints.splice(i, 1); }))));
  });
  const lostN = s.lost.length, logN = s.checkpoints.length;
  const parts = [lostN ? `${lostN} ${lostN === 1 ? "class" : "classes"} with lost time` : "", logN ? `${logN} ${logN === 1 ? "log entry" : "log entries"}` : ""];
  $("cs-progress-note").textContent = parts.filter(Boolean).join(", ");
}

$("cs-add-lost").addEventListener("click", () => structural(() => { s.lost.push({ date: recentMeeting(), minutes: null, note: "" }); }));
$("cs-add-checkpoint").addEventListener("click", () => structural(() => {
  // Starts from where the plan says the class is at the end of the most recent class.
  const date = recentMeeting();
  const m = c.meetings.findIndex(x => x.date === date);
  const segs = c.packing.segments.filter(x => x.meeting <= m);
  const last = segs[segs.length - 1];
  let unit = c.list[0]?.unit.id ?? "", fraction = 1;
  if (last) {
    const total = (c.list[last.unit].unit.hours ?? 0) * 60;
    const done = c.packing.segments.filter(x => x.unit === last.unit && x.meeting <= m).reduce((a, x) => a + x.end - x.start, 0);
    unit = c.list[last.unit].unit.id;
    fraction = total ? Math.min(1, Math.max(0.25, Math.round((done / total) * 4) / 4)) : 1;
  }
  s.checkpoints.push({ date, unit, fraction });
}));

// ⋘──────── Prerequisite diagram ────────⋙

const SVG = "http://www.w3.org/2000/svg";
function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>, text?: string): SVGElementTagNameMap[K] {
  const e = document.createElementNS(SVG, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  if (text !== undefined) e.textContent = text;
  return e;
}

function renderDiagram(): void {
  const box = $("cs-diagram");
  box.replaceChildren();
  const labels = itemLabels(s);
  const ps = problems(s);
  const order = ps.filter(p => p.kind === "order").length;
  $("cs-prereq-note").textContent = ps.length ? `${ps.length} to fix` : "";
  unavailable($("cs-fix-order"), order ? "" : "Every prerequisite already comes first");
  if (!c.list.length) return;
  // Rows: a module heading, then its topics, with sub-topics indented.
  const ROW = 20, GAP = 12, TOPIC_X = 10, SUB_X = 26, MAX_CHARS = 52;
  const rows: { y: number; x: number; unit?: number; text: string; module?: boolean }[] = [];
  let y = 16, lastModule = "";
  const unitY: number[] = [];
  const clip = (t: string) => t.length > MAX_CHARS ? `${t.slice(0, MAX_CHARS - 1).trimEnd()}…` : t;
  c.list.forEach((pl, i) => {
    if (pl.module.id !== lastModule) {
      if (lastModule) y += GAP;
      rows.push({ y, x: 0, text: clip(labels.get(pl.module.id) ?? ""), module: true });
      y += ROW;
      lastModule = pl.module.id;
    }
    rows.push({ y, x: pl.isSub ? SUB_X : TOPIC_X, unit: i, text: clip(labels.get(pl.unit.id) ?? "") });
    unitY[i] = y;
    y += ROW;
  });
  // The arcs start just right of the longest label (measured in the diagram's font, which works
  // while the section is closed).
  const font = getComputedStyle(box).fontFamily;
  const ctx = document.createElement("canvas").getContext("2d");
  const textWidth = (t: string, bold: boolean) => {
    if (!ctx) return t.length * 7.5;
    ctx.font = `${bold ? "700 " : ""}14px ${font}`;
    return ctx.measureText(t).width;
  };
  const LABEL = Math.ceil(Math.max(120, ...rows.map(r => r.x + textWidth(r.text, true)))) + 12;
  // Each item's first and last unit.
  const span = new Map<string, [number, number]>();
  c.list.forEach((pl, i) => {
    for (const id of [pl.unit.id, pl.topic.id]) { const o = span.get(id); span.set(id, o ? [o[0], i] : [i, i]); }
  });
  const arcs: { from: number; to: number; bad: boolean; ids: string[] }[] = [];
  for (const m of s.modules) for (const t of m.topics) for (const item of [t as Unit, ...t.subtopics]) {
    for (const p of item.prereqs) {
      const a = span.get(p), b = span.get(item.id);
      if (!a || !b) continue;
      arcs.push({ from: a[1], to: b[0], bad: a[1] >= b[0], ids: [p, item.id] });
    }
  }
  const width = (from: number, to: number) => 14 + 27 * Math.sqrt(Math.abs(unitY[to] - unitY[from]) / ROW);
  const maxW = arcs.reduce((w, a) => Math.max(w, width(a.from, a.to)), 0);
  const root = svg("svg", { width: LABEL + maxW + 20, height: y + 4, role: "img", "aria-label": `Prerequisite diagram: ${arcs.length} prerequisites, ${order} out of order` });
  const arcEls: { el: SVGPathElement; units: number[] }[] = [];
  for (const a of arcs) {
    const y1 = unitY[a.from] - 5, y2 = unitY[a.to] - 5, w = width(a.from, a.to);
    const x = LABEL;
    const path = svg("path", { d: `M ${x} ${y1} C ${x + w} ${y1}, ${x + w} ${y2}, ${x + 4} ${y2}`, class: `cs-arc${a.bad ? " cs-bad" : ""}` });
    path.append(svg("title", {}, `${labels.get(a.ids[0])} → ${labels.get(a.ids[1])}${a.bad ? " (out of order)" : ""}`));
    // An arrowhead at the topic that needs the prerequisite.
    const head = svg("path", { d: `M ${x + 4} ${y2} l 6 -3.5 l 0 7 z`, fill: a.bad ? "#D55E00" : "#0072B2" });
    root.append(path, head);
    const span1 = [a.from, a.to];
    arcEls.push({ el: path, units: span1 }, { el: head as SVGPathElement, units: span1 });
  }
  for (const r of rows) {
    const g = svg("g", { class: r.module ? "" : "cs-dg-row" });
    g.append(svg("text", { x: r.x, y: r.y, class: r.module ? "cs-mod" : "" }, r.text));
    if (r.unit !== undefined) {
      const i = r.unit;
      g.prepend(svg("rect", { x: 0, y: r.y - ROW + 5, width: LABEL, height: ROW, fill: "transparent" }));
      g.addEventListener("pointerenter", () => { for (const a of arcEls) a.el.classList.toggle("cs-dim", !a.units.includes(i)); });
      g.addEventListener("pointerleave", () => { for (const a of arcEls) a.el.classList.remove("cs-dim"); });
    }
    root.append(g);
  }
  box.append(root);
}

$("cs-fix-order").addEventListener("click", () => {
  const before = problems(s).filter(p => p.kind === "order").length;
  const result = fixOrder(s);
  const status = $("cs-fix-status");
  if (!before) { status.textContent = "Every prerequisite already comes first."; return; }
  structural(() => { s.modules = result.modules; });
  const after = problems(s).filter(p => p.kind === "order").length;
  const labels = itemLabels(s);
  const parts = [`Moved ${result.moved} ${result.moved === 1 ? "item" : "items"}.`];
  if (result.cycles.length) parts.push(`These go in a circle, each needing the next: ${result.cycles.map(cy => cy.map(id => labels.get(id)).join(" → ")).join("; ")}.`);
  if (after) parts.push(`${after} ${after === 1 ? "prerequisite still comes" : "prerequisites still come"} late; move those topics to another module (▸, Module).`);
  status.textContent = parts.join(" ");
});

// ⋘──────── Exams ────────⋙
// Every exam covers topics by the rule (the cutoff, and whether a topic counts once started or once
// finished), so its topics follow the schedule. Each exam's card says what the rule gives, with an
// alternative cutoff if the exam has one; for an exam that isn't cumulative, the topic it starts
// at; and the exceptions made for that exam: a topic included, or a topic excluded (it falls to the
// next exam). Changes to them can be undone.

// The days before an exam, from a menu: 0 to 21 (and a saved number outside that range).
function fillDays(select: HTMLSelectElement, value: number): void {
  const values = [...new Set([...Array.from({ length: 22 }, (_, i) => i), value])].sort((a, b) => a - b);
  select.replaceChildren(...values.map(n => new Option(String(n), String(n), false, n === value)));
}
const cutoffSelect = $<HTMLSelectElement>("cs-cutoff");
const cumulativeBox = $<HTMLInputElement>("cs-cumulative");
const partialSelect = $<HTMLSelectElement>("cs-partial");
cutoffSelect.addEventListener("change", () => { s.examCutoffDays = Number(cutoffSelect.value); save(); refresh(); });
cumulativeBox.addEventListener("change", () => { s.finalCumulative = cumulativeBox.checked; save(); refresh(); });
partialSelect.addEventListener("change", () => { s.includePartial = partialSelect.value === "started"; save(); refresh(); });

// The exception being added to an exam (a topic to include, or one to exclude), and the exams whose
// list of topics is open.
let examAdding: { date: string; kind: "add" | "off" } | null = null;
const openExamLists = new Set<string>();

// A change to an exam's exceptions: it can be undone, and the exams are redrawn at once (even with
// the focus in them, where refresh leaves them alone).
function examChange(change: () => void): void {
  pushUndo();
  change();
  save();
  c = compute(s, syl.field);
  renderExams();
  refresh();
}

// Topics by number: "B2(b) and B3", "A1, A3, and B1", or, for three or more in a row, "B2(b) through
// C1". `idx` are unit indices, in teaching order.
function topicRun(idx: number[]): string {
  const nums = itemNumbers(s);
  const taught = c.list.filter(pl => !pl.topic.activity);
  const names = idx.map(i => nums.get(c.list[i].unit.id) ?? "");
  const at = idx.map(i => taught.indexOf(c.list[i]));
  if (names.length > 2 && at[at.length - 1] - at[0] + 1 === at.length) return `${names[0]} through ${names[names.length - 1]}`;
  return names.length < 3 ? names.join(" and ") : `${names.slice(0, -1).join(", ")}, and ${names[names.length - 1]}`;
}

// Why the rule leaves a topic off the `k`th exam, shown beside it in the list of topics to include:
// it's on an earlier exam, it comes before the exam's first topic, or it's taught after the cutoff.
function leftOutBecause(e: ExamCoverage, k: number, i: number): string {
  const earlier = c.exams.slice(0, k).find(x => x.units.includes(i));
  if (earlier && !(e.final && s.finalCumulative) && (e.first === null || i < e.first)) return `on ${earlier.name}`;
  if (e.skipped.includes(i)) return "before the first topic";
  return `${s.includePartial ? "started" : "finished"} after the cutoff`;
}

function renderExams(): void {
  const box = $("cs-exams");
  box.replaceChildren();
  $("cs-exam-note").textContent = c.exams.map(e => `${e.name} ${shortNoDay(e.date)}: ${e.units.length}`).join(" · ");
  if (!c.exams.length) { box.append(el("p", { className: "cs-intro", textContent: "Add midterm dates or the final exam date under Term." })); return; }
  const labels = itemLabels(s), nums = itemNumbers(s);
  const taught = c.list.filter(pl => !pl.topic.activity);
  c.exams.forEach((e, k) => {
    const over = s.examOverrides[e.date] ?? {};
    const onIds = new Set(e.units.map(i => c.list[i].unit.id));
    const cumulative = e.final && s.finalCumulative;
    // Where a topic left off this exam goes: the next exam that covers it.
    const later = (i: number) => c.exams.slice(k + 1).find(x => x.units.includes(i)) ?? null;
    const card = el("div", { className: "cs-exam" });
    const grid = el("div", { className: "cs-exam-facts" });
    const fact = (label: string, help: string, ...content: (Node | string)[]) =>
      grid.append(el("span", { className: "cs-exam-fact", ...(help ? { "data-help": help } : {}) }, label), el("div", {}, ...content));
    card.append(el("div", { className: "cs-exam-head" },
      el("h4", {}, `${e.name}: ${short(e.date)}`),
      button("Show its page", () => showPage(e.date), { "aria-label": `Show the page of ${e.name}` })), grid);

    // The rule, for this exam, with its cutoff: the usual one and "+ Alternative cutoff", or its own,
    // in a menu that takes effect when a number is chosen (and keeps the focus when the exams are
    // redrawn; see the end), and "Use default", which goes back to the usual one.
    const days = cutoffDays(s, e.date);
    const firstPl = e.first === null ? null : c.list[e.first];
    const rest = cumulative ? ", from the whole course"
      : firstPl ? `, from ${nums.get((firstPl.firstOfTopic ? firstPl.topic : firstPl.unit).id)} on`
      : k > 0 ? " that no earlier exam covers" : "";
    const by = `Topics ${s.includePartial ? "started" : "finished"} by ${short(e.cutoff)}`;
    if (e.date in s.examCutoffOverride) {
      const menu = el("select", { className: "cs-days", "data-key": `${e.date}:cutoff`, "aria-label": `Alternative cutoff for ${e.name}, in days before the exam` });
      fillDays(menu, s.examCutoffOverride[e.date]);
      menu.addEventListener("change", () => {
        focusAction = `${e.date}:cutoff`;
        examChange(() => { s.examCutoffOverride[e.date] = Number(menu.value); });
        focusAction = null;
      });
      const usual = actionButton("Use default", `${e.date}:usual`, () => {
        focusAction = `${e.date}:cut`;
        examChange(() => { delete s.examCutoffOverride[e.date]; });
      });
      usual.title = `Use default cutoff for ${e.name}: ${s.examCutoffDays} ${s.examCutoffDays === 1 ? "day" : "days"} before`;
      usual.setAttribute("aria-label", usual.title);
      fact("Rule", "", el("div", { className: "cs-exam-rule" }, el("span", {}, `${by} (`, menu, ` ${days === 1 ? "day" : "days"} before, rather than ${s.examCutoffDays})${rest}`), usual));
    } else {
      fact("Rule", "", el("div", { className: "cs-exam-rule" }, el("span", {}, `${by} (${days} ${days === 1 ? "day" : "days"} before)${rest}`),
        actionButton("+ Alternative cutoff", `${e.date}:cut`, () => {
          focusAction = `${e.date}:cutoff`;
          examChange(() => { s.examCutoffOverride[e.date] = s.examCutoffDays; });
        })));
    }

    // The topic the exam starts at, for an exam that isn't cumulative: by default, the first that
    // no earlier exam covers; or one chosen from a menu, which takes effect at once (and keeps the
    // focus, as the cutoff's menu does). A topic is saved as the topic, rather than as its first
    // sub-topic, so that merging or splitting it keeps the choice. Under the menu, the topics the
    // choice leaves out that no earlier exam covers, and where they go.
    if (!cumulative) {
      const key = `${e.date}:first`;
      const menu = el("select", { className: "cs-first", "data-key": key, "aria-label": `First topic on ${e.name}` });
      const auto = e.autoFirst === null ? "" : `: ${labels.get(c.list[e.autoFirst].unit.id)}`;
      menu.append(new Option(`Default${auto}`, "", false, !firstPl), ...taught.map(pl => new Option(labels.get(pl.unit.id) ?? "", pl.unit.id, false, pl === firstPl)));
      menu.addEventListener("change", () => {
        focusAction = key;
        examChange(() => {
          const pl = taught.find(x => x.unit.id === menu.value);
          if (pl) s.examFirst[e.date] = pl.firstOfTopic ? pl.topic.id : pl.unit.id;
          else delete s.examFirst[e.date];
        });
        focusAction = null;
      });
      const content: (Node | string)[] = [menu];
      if (e.skipped.length) {
        const goes = [...new Set(e.skipped.map(later))];
        const them = e.skipped.length === 1 ? "it" : "they";
        content.push(el("div", { className: "cs-exam-note" }, goes.length === 1
          ? `Leaves out ${topicRun(e.skipped)}, which no earlier exam covers, so ${goes[0] ? `${them} fall${them === "it" ? "s" : ""} to ${goes[0].name}` : `no exam covers ${them === "it" ? "it" : "them"}`}.`
          : `Leaves out ${e.skipped.map(i => `${nums.get(c.list[i].unit.id)} (${later(i) ? `on ${later(i)!.name}` : "on no exam"})`).join(", ")}, which no earlier exam covers.`));
      }
      fact("First topic", "The topic the exam starts at. By default, it's the first topic that no earlier exam covers. If you choose another, then the exam covers the topics from it on, by the cutoff, even those on an earlier exam, and the topics before it that no earlier exam covers fall to the next exam.", ...content);
    }

    // What is on the exam: a count and a range ("A1 through B1"), and the list behind it.
    const idx = taught.map((pl, i) => (onIds.has(pl.unit.id) ? i : -1)).filter(i => i >= 0);
    const range = idx.length > 1 && idx[idx.length - 1] - idx[0] + 1 === idx.length ? `, ${nums.get(taught[idx[0]].unit.id)} through ${nums.get(taught[idx[idx.length - 1]].unit.id)}` : "";
    if (!idx.length) fact("On the exam", "", "No topics");
    else {
      const list = el("details", { className: "cs-exam-list", open: openExamLists.has(e.date) },
        el("summary", {}, `${idx.length} ${idx.length === 1 ? "topic" : "topics"}${range}`),
        el("ul", {}, ...idx.map(i => el("li", {}, `${labels.get(taught[i].unit.id)}${over[taught[i].unit.id] ? " (included)" : ""}`))));
      list.addEventListener("toggle", () => { if (list.open) openExamLists.add(e.date); else openExamLists.delete(e.date); });
      fact("On the exam", "", list);
    }

    // The exceptions: topics included, and topics excluded. One that the rule now agrees with (the
    // schedule changed since) says so; it's kept, since the schedule may change back.
    const items = el("ul", { className: "cs-list cs-exceptions" });
    const exception = (what: string, ...more: (Node | string)[]) => items.append(el("li", {}, el("strong", {}, what), ...more));
    c.list.forEach((pl, i) => {
      const forced = over[pl.unit.id];
      if (forced === undefined || pl.topic.activity) return;
      const unforce = removeButton("Remove this exception", () => examChange(() => {
        delete over[pl.unit.id];
        if (!Object.keys(over).length) delete s.examOverrides[e.date];
      }));
      const agrees = e.byRule.includes(i) === forced;
      const note = agrees ? el("span", { className: "cs-exception-note" }, forced ? "(the rule includes it now)" : "(the rule leaves it out now)") : "";
      if (forced) exception("Included:", ` ${labels.get(pl.unit.id)}`, note, unforce);
      else {
        const x = later(i);
        exception("Excluded:", ` ${labels.get(pl.unit.id)}, ${x ? `on ${x.name} instead` : "on no exam"}`, note, unforce);
      }
    });
    const exceptions: Node[] = [items.children.length ? items : el("span", { className: "cs-intro", textContent: "None" })];
    // A topic to include is one off the exam, with why the rule leaves it out; one to exclude, one
    // on it. Either way, not one with an exception already.
    const toInclude = c.list.flatMap((pl, i) => (!pl.topic.activity && !onIds.has(pl.unit.id) && over[pl.unit.id] === undefined
      ? [{ id: pl.unit.id, label: labels.get(pl.unit.id) ?? "", note: leftOutBecause(e, k, i) }] : []));
    const toExclude = taught.filter(pl => onIds.has(pl.unit.id) && over[pl.unit.id] === undefined).map(pl => ({ id: pl.unit.id, label: labels.get(pl.unit.id) ?? "" }));
    if (examAdding?.date === e.date) {
      // A topic to include or exclude, found by its number or title.
      const kind = examAdding.kind;
      const what = kind === "add" ? "Include a topic" : "Exclude a topic";
      const cancel = () => { examAdding = null; focusAction = `${e.date}:${kind}`; renderExams(); focusAction = null; };
      const picker = searchPicker({
        items: kind === "add" ? toInclude : toExclude,
        key: `${e.date}:pick`, label: `${what} ${kind === "add" ? "on" : "from"} ${e.name}`, placeholder: "Type a number or title",
        choose: id => {
          examAdding = null;
          focusAction = `${e.date}:${kind}`;
          examChange(() => { (s.examOverrides[e.date] ??= {})[id] = kind === "add"; });
        },
      });
      // Escape closes the list of matches first, then the row.
      picker.querySelector("input")!.addEventListener("keydown", ev => { if (ev.key === "Escape" && !ev.defaultPrevented) { ev.preventDefault(); cancel(); } });
      exceptions.push(el("div", { className: "cs-add-row cs-exam-adding" }, `${what}:`, picker, removeButton(`Don't ${what.toLowerCase()}`, cancel)));
    } else {
      const open = (kind: "add" | "off") => {
        examAdding = { date: e.date, kind };
        focusAction = `${e.date}:pick`;
        renderExams();
        focusAction = null;
      };
      // Dimmed when there's nothing to choose.
      const excepted = Object.keys(over).length > 0;
      exceptions.push(el("div", { className: "cs-add-row" },
        unavailable(actionButton("+ Include a topic", `${e.date}:add`, () => open("add")),
          toInclude.length ? "" : !taught.length ? "There are no topics yet" : `Every topic is on ${e.name}${excepted ? " or has an exception" : ""}`),
        unavailable(actionButton("+ Exclude a topic", `${e.date}:off`, () => open("off")),
          toExclude.length ? "" : !e.units.length ? `No topics are on ${e.name}` : `Every topic on ${e.name} has an exception`)));
    }
    fact("Exceptions", "", ...exceptions);
    box.append(card);
  });
  setupHelpIn(box);
  // A menu chosen from (the cutoff's, or the first topic's) keeps the focus at once, so that ↑ and
  // ↓ go on changing it.
  if (focusAction?.endsWith(":cutoff") || focusAction?.endsWith(":first")) box.querySelector<HTMLElement>(`[data-key="${focusAction}"]`)?.focus();
}

// ⋘──────── Links to pages ────────⋙
// The course website (the Syllabus Designer's answer), which paths are added to, and the pages of
// the exams and of the major assignments (the Syllabus Designer's major assignment dates), saved
// by name. The section is drawn again when the exams or the assignments change, unless the focus
// is in it.

let linksKey = "";
function renderLinks(force = false): void {
  const exams = c.exams.map(e => e.name);
  const due = [...new Set(c.term.majorDue.map(x => dueText(x.text)).filter(Boolean))];
  const key = JSON.stringify([exams, due]);
  renderLinksNote(exams, due);
  if (!force && (key === linksKey || $("cs-links-section").contains(document.activeElement))) return;
  linksKey = key;
  const box = $("cs-links");
  box.replaceChildren();
  const row = (label: Node | string, id: string, input: HTMLInputElement, address?: (value: string) => string) => {
    input.id = id;
    box.append(el("label", { htmlFor: id }, label), input, openButton(input, address));
  };
  const linkBox = (links: Record<string, string>, name: string) => {
    const input = el("input", { type: "text", value: links[name] ?? "", placeholder: narrow() ? "https://… or /path" : "https://… or a course website path" });
    input.addEventListener("input", () => {
      if (input.value.trim()) links[name] = input.value.trim(); else delete links[name];
      save();
      renderLinksNote(exams, due);
      refresh();
    });
    checkLinks(input, v => [urlProblem(v, !!siteUrl())].filter(Boolean));
    return input;
  };

  const site = el("input", { type: "text", value: field("course.lms"), placeholder: "https://…/courses/12345" });
  site.addEventListener("input", () => {
    setField("course.lms", site.value);
    // Paths everywhere depend on it.
    recheckLinks();
    renderLinksNote(exams, due);
    refresh();
  });
  checkLinks(site, v => (v.trim() && !courseSiteUrl(v) ? ["write the course website's full address, starting with https://"] : []));
  row(el("span", { "data-help": "The address of the course's page, such as https://canvas.example.edu/courses/12345. A path, such as /assignments/12345 or /pages/midterm-1, is added to the end of it. The Syllabus Designer's Course website is the same answer.", textContent: "Course website" }), "cs-link-site", site, v => courseSiteUrl(v));

  box.append(el("h4", {}, el("span", { "data-help": "The page of each exam, such as the Canvas page where you post its exam page (Show its page, under Exams). The schedule's link to the exam's topics goes to it.", textContent: "Exam pages" })));
  if (!exams.length) box.append(el("p", { className: "cs-intro", textContent: "Add the exam dates under Term." }));
  exams.forEach((name, i) => row(name, `cs-link-exam-${i}`, linkBox(s.examLinks, name)));

  box.append(el("h4", {}, el("span", { "data-help": "The page of each major assignment, such as its Canvas assignment. The schedule links the assignment's name to it. The major assignments and their due dates are the Syllabus Designer's Major assignment dates, under Schedule.", textContent: "Assignment pages" })));
  if (!due.length) box.append(el("p", { className: "cs-intro", textContent: "Add major assignments and their due dates in the Syllabus Designer (Major assignment dates, under Schedule)." }));
  due.forEach((name, i) => row(name, `cs-link-due-${i}`, linkBox(s.dueLinks, name)));
  setupHelpIn(box);
}

// What the closed Links section says: "Course website · 2 of 3 exam pages · 1 of 1 assignment page".
function renderLinksNote(exams: string[], due: string[]): void {
  const of = (names: string[], links: Record<string, string>, what: string) =>
    (names.length ? `${names.filter(n => links[n]).length} of ${names.length} ${what}${names.length === 1 ? "" : "s"}` : "");
  $("cs-links-note").textContent = [siteUrl() ? "Course website" : "", of(exams, s.examLinks, "exam page"), of(due, s.dueLinks, "assignment page")].filter(Boolean).join(" · ");
}

// ⋘──────── Summary and warnings ────────⋙

function renderSummary(): void {
  const box = $("cs-summary");
  const warnings = $("cs-warnings");
  warnings.replaceChildren();
  const warn = (text: string, action?: [string, () => void]) => {
    const li = el("li", {}, text);
    if (action) { const b = el("button", { type: "button", textContent: action[0] }); b.addEventListener("click", action[1]); li.append(b); }
    warnings.append(li);
  };
  const nums = itemNumbers(s), labels = itemLabels(s);
  const content = c.list.reduce((a, pl) => a + (pl.unit.hours ?? 0), 0);
  const free = c.meetings.reduce((a, m) => a + m.free, 0) / 60;
  box.className = "cs-summary";
  if (!c.term.start || !c.term.end || !c.term.days.length) {
    box.textContent = `Topics: ${hoursText(content)}. Enter the first and last days and the meeting days under Term to fit them into the term.`;
  } else if (c.packing.overflowMinutes > 1e-6) {
    const per = c.meetings.length ? c.meetings.reduce((a, m) => a + m.minutes, 0) / c.meetings.length : DEFAULT_MINUTES;
    const classes = Math.ceil(c.packing.overflowMinutes / per - 1e-6);
    box.classList.add("cs-over");
    box.textContent = `Topics: ${hoursText(content)}; class time: ${hoursText(free)} in ${c.meetings.length} classes. Runs over by ${fmtHours(c.packing.overflowMinutes / 60)} (about ${classes} ${classes === 1 ? "class" : "classes"}).`;
  } else {
    box.classList.add("cs-fits");
    box.textContent = `Topics: ${hoursText(content)}; class time: ${hoursText(free)} in ${c.meetings.length} classes. ${fmtHours(c.packing.slackMinutes / 60)} to spare.`;
  }
  const missing = c.list.filter(pl => pl.unit.hours === null);
  if (missing.length) warn(`${missing.length === 1 ? "A topic has" : `${missing.length} topics have`} no time estimate, so ${missing.length === 1 ? "it takes" : "they take"} no class time: ${missing.slice(0, 6).map(pl => nums.get(pl.unit.id) ?? labels.get(pl.unit.id)).join(", ")}${missing.length > 6 ? ", …" : ""}.`);
  // The topics that don't fit in the term (the editor shows no dates; the schedule lists these).
  const late = c.meetings.length ? c.list.map((pl, i) => ({ pl, i })).filter(x => c.packing.lastMeeting[x.i] === null) : [];
  if (late.length) warn(`${late.length === 1 ? "A topic falls" : `${late.length} topics fall`} after the last class: ${late.slice(0, 6).map(x => `${nums.get(x.pl.unit.id) ?? labels.get(x.pl.unit.id)}${c.packing.firstMeeting[x.i] !== null ? " (in part)" : ""}`).join(", ")}${late.length > 6 ? ", …" : ""}.`);
  for (const w of c.packing.warnings) warn(w);
  // The exam dates: in order and in the term (also under the exam dates, in the Term section).
  const dateProblems = examDateProblems(c.term, short);
  for (const p of dateProblems) warn(p);
  const examNote = $("cs-exam-dates-note");
  examNote.replaceChildren(...dateProblems.map(p => el("li", {}, p)));
  examNote.hidden = !dateProblems.length;
  // A midterm in the term on a day without class.
  for (const d of c.term.midterms) {
    const inTerm = (!c.term.start || d >= c.term.start) && (!c.term.end || d <= c.term.end);
    if (inTerm && !c.meetings.some(m => m.date === d)) warn(`${midtermName(c.term, d)} (${short(d)}) isn't on a class day, so it takes no class time.`);
  }
  const order = problems(s).filter(p => p.kind === "order" || p.kind === "self").length;
  const skippedNeeds = problems(s).filter(p => p.kind === "skipped");
  if (skippedNeeds.length) warn(`${skippedNeeds.length === 1 ? "A topic needs a skipped topic" : `${skippedNeeds.length} topics need skipped topics`}: ${skippedNeeds.slice(0, 4).map(p => `${nums.get(p.edge.to) ?? labels.get(p.edge.to)} needs ${nums.get(p.edge.from) ?? labels.get(p.edge.from)}`).join(", ")}${skippedNeeds.length > 4 ? ", …" : ""}.`);
  if (order) warn(`${order} ${order === 1 ? "prerequisite comes" : "prerequisites come"} after the topic that needs ${order === 1 ? "it" : "them"}.`, ["Show", () => { const d = $<HTMLDetailsElement>("cs-prereq-section"); d.open = true; d.scrollIntoView({ behavior: "smooth" }); }]);
  const bad = badLinks(nums);
  if (bad.length) warn(`${bad.length === 1 ? "A link won't work (its box is orange)" : `${bad.length} links won't work (their boxes are orange)`}: ${bad.slice(0, 3).join("; ")}${bad.length > 3 ? "; …" : ""}.`);

  // The hours of each module, and of each topic split into sub-topics.
  for (const m of s.modules) {
    const idx = c.list.map((pl, i) => (pl.module === m ? i : -1)).filter(i => i >= 0);
    const total = idx.reduce((a, i) => a + (c.list[i].unit.hours ?? 0), 0);
    const tEl = totalEls.get(m.id);
    if (tEl) tEl.textContent = idx.length ? hoursText(total) : "";
    for (const t of m.topics) {
      if (!t.subtopics.length) continue;
      const el2 = totalEls.get(t.id);
      if (el2) el2.textContent = topicHours(t) === null ? "—" : hoursText(topicHours(t)!);
    }
  }
  // Prerequisite flags on the rows.
  const flagged = new Set(problems(s).filter(p => p.kind !== "missing").map(p => p.edge.to));
  for (const f of document.querySelectorAll<HTMLElement>("[data-flag]")) {
    const bad = flagged.has(f.dataset.flag!);
    f.textContent = bad ? "⚠" : "";
    f.title = bad ? "A prerequisite comes after this topic (see its Prerequisites)" : "";
  }
  const meetDays = WEEKDAYS.filter(([d]) => c.term.days.includes(d)).map(([, n]) => n.slice(0, 3)).join(", ");
  $("cs-term-note").textContent = c.term.start && c.term.end ? `${short(c.term.start)} – ${short(c.term.end)} · ${meetDays || "no meeting days"} · ${c.meetings.length} classes` : "";
}

// The links that won't work, each with where it is and how to fix it: "A1's reading: take the
// spaces out of the address".
function badLinks(nums: Map<string, string>): string[] {
  const hasSite = !!siteUrl();
  const out: string[] = [];
  const text = (where: string, value: string) => { for (const p of linkProblems(value, hasSite)) out.push(`${where}: ${p}`); };
  const address = (where: string, value: string) => { const p = urlProblem(value, hasSite); if (p) out.push(`${where}: ${p}`); };
  // A reading's or practice problem's link is checked as an address, in its own box.
  const line = (where: string, value: string) => {
    const { source, rest } = splitSource(value, s.sources);
    const whole = wholeLink(source ? rest.replace(/^\s*[:,;.]?\s*/, "") : rest);
    if (whole) address(where, whole.url); else text(where, value);
  };
  for (const m of s.modules) for (const t of m.topics) for (const u of [t as Unit, ...t.subtopics]) {
    const name = nums.get(u.id) ?? (u.title || "A topic");
    for (const r of lines(u.reading)) line(`${name}'s reading`, r);
    for (const p of u.practice) {
      if (p.text) line(`${name}'s practice problems`, p.text);
      text(`${name}'s practice problems`, `${p.skills ?? ""} ${p.hint ?? ""}`);
    }
    for (const k of u.skills) text(`${name}'s skills`, k);
  }
  for (const x of s.sources) address(`${x.short.trim() || "A source"}'s link`, x.url);
  text("The introduction", s.output.intro);
  for (const [name, url] of Object.entries(s.examLinks)) address(`${name}'s page`, url);
  for (const [name, url] of Object.entries(s.dueLinks)) address(`${name}'s page`, url);
  return out;
}

// ⋘──────── Preview and exports ────────⋙

const titleBox = $<HTMLInputElement>("cs-title");
const layoutSelect = $<HTMLSelectElement>("cs-layout-select");
const numberingSelect = $<HTMLSelectElement>("cs-numbering");
const prefixBox = $<HTMLInputElement>("cs-prefix");
const firstWeekSelect = $<HTMLSelectElement>("cs-first-week");
const introBox = $<HTMLTextAreaElement>("cs-intro");
const keepBox = $<HTMLInputElement>("cs-keep-numbers");
keepBox.addEventListener("change", () => structural(() => {
  s.output.keepNumbers = keepBox.checked;
  if (keepBox.checked) keepNumbers(s); else forgetNumbers(s);
}));
$("cs-more-options").addEventListener("click", () => { $<HTMLDetailsElement>("cs-output-section").open = true; });
const OPTS: [keyof ScheduleState["output"], string][] = [["readings", "cs-opt-readings"], ["practice", "cs-opt-practice"], ["skills", "cs-opt-skills"], ["tentative", "cs-opt-tentative"], ["updated", "cs-opt-updated"]];
titleBox.addEventListener("input", () => { s.output.title = titleBox.value; save(); refresh(); });
layoutSelect.addEventListener("change", () => { s.output.layout = layoutSelect.value === "days" ? "days" : "table"; save(); refresh(); });
// Numbers change everywhere (the editor's rows and menus too), so the editor is rebuilt.
numberingSelect.addEventListener("change", () => {
  s.output.numbers = numberingSelect.value !== "none";
  save();
  renderAll();
});
prefixBox.addEventListener("change", () => { s.output.numberPrefix = prefixBox.value.trim(); save(); renderAll(); });
firstWeekSelect.addEventListener("change", () => { s.output.firstWeek = firstWeekSelect.value === "0" ? 0 : 1; save(); refresh(); });
introBox.addEventListener("input", () => { s.output.intro = introBox.value; save(); refresh(); });
checkLinks(introBox, v => linkProblems(v, !!siteUrl()));
for (const [key, id] of OPTS) $<HTMLInputElement>(id).addEventListener("change", e => { (s.output as unknown as Record<string, boolean>)[key] = (e.target as HTMLInputElement).checked; save(); refresh(); });

function defaultTitle(): string {
  const code = field("course.code"), term = field("course.term");
  return code ? `${code} Schedule${term ? `, ${term}` : ""}` : "Course Schedule";
}

// The page shown in the preview, which Export exports: "schedule", "readings" (the topics with their
// readings and practice problems), or an exam's page (named by the exam's date). The buttons above the preview choose it.
let previewPage = "schedule";
let html = "";
let pageTitle = "";
function showPage(page: string): void {
  previewPage = page;
  renderPreview();
  // On a narrow screen the preview is under the editor, out of view; on a wide one it is beside the
  // editor, in view.
  const wrap = document.querySelector<HTMLElement>(".cs-preview-wrap")!;
  const r = wrap.getBoundingClientRect();
  if (r.top >= innerHeight || r.bottom <= 0) wrap.scrollIntoView({ block: "start", behavior: "smooth" });
}
let pagesKey = "";
function renderPageButtons(): void {
  const group = $("cs-pages");
  // Without readings and practice problems (both unchecked under Show), their page has nothing to say.
  const readings = readingsName(s.output);
  const pages = [["schedule", "Schedule"], ...(readings ? [["readings", readings]] : []), ...c.exams.map(e => [e.date, e.name])];
  const key = JSON.stringify(pages);
  if (key !== pagesKey) {
    pagesKey = key;
    const buttons = pages.map(([page, text]) => {
      const b = el("button", { type: "button", textContent: text, "data-page": page });
      b.addEventListener("click", () => showPage(page));
      return b;
    });
    group.querySelectorAll("button[data-page]").forEach(b => b.remove());
    group.append(...buttons);
    group.hidden = pages.length < 2;
  }
  for (const b of group.querySelectorAll<HTMLElement>("button[data-page]")) b.setAttribute("aria-pressed", String(b.dataset.page === previewPage));
}
function renderPreview(): void {
  titleBox.placeholder = defaultTitle();
  if (!c.exams.some(e => e.date === previewPage) && !(previewPage === "readings" && readingsName(s.output))) previewPage = "schedule";
  renderPageButtons();
  const opt = {
    title: s.output.title.trim() || defaultTitle(), layout: s.output.layout, tentative: s.output.tentative, numbers: s.output.numbers,
    skills: s.output.skills, readings: s.output.readings, practice: s.output.practice, firstWeek: s.output.firstWeek, intro: s.output.intro,
    updated: s.output.updated ? toISO(new Date()) : null,
    site: siteUrl(), examLinks: s.examLinks, dueLinks: s.dueLinks,
  };
  const k = c.exams.findIndex(e => e.date === previewPage);
  // The title and the layout are the schedule's.
  $("cs-schedule-options").hidden = previewPage !== "schedule";
  if (k >= 0) {
    pageTitle = examPageTitle(field("course.code"), c.exams[k], s.output.skills);
    html = examPageHtml(s, c.term, c.meetings, c.exams, k, { ...opt, title: pageTitle });
  } else if (previewPage === "readings") {
    pageTitle = readingsTitle(field("course.code"), s.output);
    html = readingsHtml(s, { ...opt, title: pageTitle });
  } else {
    pageTitle = opt.title;
    html = scheduleHtml(s, c.term, c.meetings, c.packing, c.exams, opt);
  }
  const preview = $("cs-preview");
  // The readings don't depend on the term.
  if (!c.meetings.length && previewPage !== "readings") {
    preview.innerHTML = `<p class="cs-intro">The schedule appears here once the term has a first and last day and meeting days (under Term).</p>`;
    return;
  }
  preview.innerHTML = html;
}

const exportSelect = $<HTMLSelectElement>("cs-export");
const exportStatus = $("cs-export-status");
let statusTimer = 0;
function exportDone(text: string): void {
  exportStatus.textContent = text;
  clearTimeout(statusTimer);
  statusTimer = window.setTimeout(() => { exportStatus.textContent = ""; }, 2500);
}
const fileBase = () => pageTitle.replace(/[^\w-]+/g, "-").replace(/^-|-$/g, "") || "schedule";
exportSelect.addEventListener("change", async () => {
  const what = exportSelect.value;
  exportSelect.value = "";
  if (what === "html") {
    const doc = `<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n<title>${escapeHtml(pageTitle)}</title>\n</head>\n<body style="font-family:system-ui,sans-serif;max-width:64rem;margin:1rem auto;padding:0 1rem;line-height:1.45">\n${html}\n</body>\n</html>\n`;
    const a = el("a", { href: URL.createObjectURL(new Blob([doc], { type: "text/html" })), download: `${fileBase()}.html` });
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    exportDone("Downloaded");
  } else if (what === "source") {
    try { await navigator.clipboard.writeText(html); exportDone("Copied the HTML"); } catch { exportDone("Couldn't copy"); }
  } else if (what === "copy") {
    try {
      await navigator.clipboard.write([new ClipboardItem({
        "text/html": new Blob([html], { type: "text/html" }),
        "text/plain": new Blob([$("cs-preview").innerText], { type: "text/plain" }),
      })]);
      exportDone("Copied");
    } catch {
      // Older browsers: copy a selection of the rendered HTML.
      const holder = el("div", { className: "cs-copy-holder" });
      holder.innerHTML = html;
      document.body.append(holder);
      const range = document.createRange();
      range.selectNodeContents(holder);
      const sel = getSelection()!;
      sel.removeAllRanges();
      sel.addRange(range);
      const ok = document.execCommand("copy");
      sel.removeAllRanges();
      holder.remove();
      exportDone(ok ? "Copied" : "Couldn't copy");
    }
  }
});

// ⋘──────── Toolbar ────────⋙

$("cs-example").addEventListener("click", () => {
  const entry = addCourse(courseList, "Example: MATH 22, Fall 2026");
  saveJSON(syllabusKey(entry.id), { choice: {}, multi: {}, field: { ...EXAMPLE_TERM_FIELDS } });
  saveJSON(scheduleKey(entry.id), exampleSchedule());
  saveCourseList(courseList);
  location.reload();
});

const resetButton = $<HTMLButtonElement>("cs-reset");
let resetTimer = 0;
resetButton.addEventListener("click", () => {
  if (!resetButton.classList.contains("cs-confirm")) {
    resetButton.classList.add("cs-confirm");
    resetButton.textContent = "Click again to clear the topics";
    resetTimer = window.setTimeout(() => { resetButton.classList.remove("cs-confirm"); resetButton.textContent = "Clear the topics"; }, 4000);
    return;
  }
  clearTimeout(resetTimer);
  resetButton.classList.remove("cs-confirm");
  resetButton.textContent = "Clear the topics";
  structural(() => { s.modules = []; s.lost = []; s.checkpoints = []; s.examOverrides = {}; s.examFirst = {}; });
});

// ⋘──────── Rendering ────────⋙

let refreshQueued = false;
// Recomputes the schedule and updates everything that shows it (not the editor's inputs).
function refresh(): void {
  if (refreshQueued) return;
  refreshQueued = true;
  requestAnimationFrame(() => {
    refreshQueued = false;
    c = compute(s, syl.field);
    renderSummary();
    renderSchedulingNote();
    renderDiagram();
    if (!document.activeElement?.closest("#cs-exams")) renderExams();
    renderLinks();
    unavailable(resetButton, s.modules.length ? "" : "There are no topics to clear");
    // Replacing text in the readings, once there are some.
    $("cs-replace").hidden = !s.modules.some(m => m.topics.some(t => [t as Unit, ...t.subtopics].some(u => u.reading.trim() || u.practice.length)));
    renderPreview();
  });
}

function renderAll(): void {
  c = compute(s, syl.field);
  roundingSelect.value = s.rounding;
  fillDays(cutoffSelect, s.examCutoffDays);
  cumulativeBox.checked = s.finalCumulative;
  partialSelect.value = s.includePartial ? "started" : "finished";
  titleBox.value = s.output.title;
  layoutSelect.value = s.output.layout;
  numberingSelect.value = s.output.numbers ? "letters" : "none";
  prefixBox.value = s.output.numberPrefix;
  firstWeekSelect.value = String(s.output.firstWeek);
  introBox.value = s.output.intro;
  keepBox.checked = s.output.keepNumbers;
  for (const [key, id] of OPTS) $<HTMLInputElement>(id).checked = s.output[key] as boolean;
  renderTerm();
  renderSources();
  renderScope();
  renderContent();
  renderProgress();
  renderLinks(true);
  recheckLinks();
  refresh();
}

// A "?" button sits close to the label it explains, closer than to whatever comes after it: the
// two are kept together in a box, so that the space between the items of a row goes around them.
function pairHelp(root: ParentNode): void {
  for (const b of root.querySelectorAll<HTMLElement>(".cs-help")) {
    const label = b.previousElementSibling;
    if (!label || b.parentElement?.classList.contains("cs-helped")) continue;
    const pair = el("span", { className: "cs-helped" });
    label.before(pair);
    pair.append(label, b);
  }
}

// "?" buttons for labels added after the page loaded.
function setupHelpIn(root: HTMLElement): void {
  for (const label of root.querySelectorAll<HTMLElement>("[data-help]")) {
    if (label.nextElementSibling?.classList.contains("cs-help")) continue;
    const button = el("button", { type: "button", className: "cs-help", textContent: "?", "aria-label": `About ${label.textContent}`, "aria-expanded": "false" });
    button.addEventListener("click", e => {
      e.stopPropagation();
      const popup = $("cs-help-popup");
      const open = button.getAttribute("aria-expanded") === "true";
      for (const b of document.querySelectorAll(".cs-help[aria-expanded=true]")) b.setAttribute("aria-expanded", "false");
      if (open) { popup.hidden = true; return; }
      popup.textContent = label.dataset.help!;
      popup.hidden = false;
      button.setAttribute("aria-expanded", "true");
      const r = button.getBoundingClientRect();
      popup.style.left = `${Math.max(8, Math.min(r.left, document.documentElement.clientWidth - popup.offsetWidth - 8)) + window.scrollX}px`;
      popup.style.top = `${r.bottom + 6 + window.scrollY}px`;
    });
    label.after(button);
  }
  pairHelp(root);
}

// Another tab changed this course's syllabus answers (the term) or its schedule.
window.addEventListener("storage", e => {
  if (e.key === SYL_KEY) {
    syl = loadSyl();
    setDateStyle(field("doc.dateFormat") || "long");
    renderTerm();
    renderProgress();
    // The books may have changed.
    if (pullBooks()) { renderSources(); syncLines(); }
    // The course website may have changed.
    linksKey = "";
    recheckLinks();
    refresh();
  } else if (e.key === SCHED_KEY) {
    s = validSchedule(loadJSON(SCHED_KEY));
    synced = JSON.stringify(s.sources);
    renderAll();
  }
});

const panels = setupPanels("cs", () => updateStickyTop());
const panelEls = [...document.querySelectorAll<HTMLElement>(".cs-panel")];
function updateStickyTop(): void {
  const top = panelEls.filter(p => panels.isPinned(p)).reduce((sum, p) => sum + p.offsetHeight, 0);
  $("cs-layout").style.setProperty("--cs-top", `${top + 8}px`);
}
// Pinned on a wide screen; on a phone's, it would cover much of the page.
panels.setPinned(panelEls[0], !narrow());
updateStickyTop();
// The toolbar's height changes when it wraps (as when Undo appears on a narrow screen).
new ResizeObserver(updateStickyTop).observe(panelEls[0]);

// The boundary between the editor and the preview.
setupSplitPane({
  layout: $("cs-layout"), splitter: $("cs-splitter"), prefix: "cs", storageKey: "course-schedule-split",
  initial: 1.3 / 2.3, minLeft: 500, minRight: 320,
});

setupHelp("cs");
pairHelp(document);
renderAll();
