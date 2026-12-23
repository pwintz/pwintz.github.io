// ╭───────────────────────────────────────────────────────────────╮
// │      Courses shared by the Syllabus Designer and Schedule     │
// ╰───────────────────────────────────────────────────────────────╯
// Both tools work on one course at a time, chosen from a list shared by the two pages. The list
// and the active course are saved under COURSE_LIST_KEY; each course's syllabus answers and
// schedule are saved under their own keys. Switching the course on one page switches it on the
// other (the pages listen for the storage event).
//
// Answers saved before courses existed (under the old single key) become the first course; the
// old key is kept as a backup.

import { loadJSON, removeSaved, saveJSON } from "../common/storage";

export const COURSE_LIST_KEY = "course-list";
export const LEGACY_SYLLABUS_KEY = "syllabus-designer-state";

// `auto`: the name follows the course number and term in the syllabus answers until it is renamed.
export interface CourseEntry { id: string; name: string; auto?: boolean }
export interface CourseList { courses: CourseEntry[]; active: string }

export const syllabusKey = (id: string) => `syllabus-designer-state:${id}`;
export const scheduleKey = (id: string) => `course-schedule:${id}`;

// A course's name from its syllabus answers ("MATH 110, Fall 2026"), or a fallback.
export function nameFromFields(field: Record<string, string> | undefined, fallback = "My course"): string {
  const code = (field?.["course.code"] ?? "").trim();
  const term = (field?.["course.term"] ?? "").trim();
  return [code, term].filter(Boolean).join(", ") || fallback;
}

export function newCourseId(existing: CourseEntry[]): string {
  let n = existing.length + 1;
  while (existing.some(c => c.id === `c${n}`)) n++;
  return `c${n}`;
}

function valid(x: unknown): CourseList | null {
  if (!x || typeof x !== "object") return null;
  const l = x as Partial<CourseList>;
  if (!Array.isArray(l.courses)) return null;
  const courses = l.courses.filter(c => c && typeof c.id === "string" && typeof c.name === "string");
  if (!courses.length) return null;
  const active = courses.some(c => c.id === l.active) ? l.active! : courses[0].id;
  return { courses, active };
}

// The course list, created (and the old answers moved into the first course) on first use.
export function loadCourseList(): CourseList {
  const saved = valid(loadJSON(COURSE_LIST_KEY));
  if (saved) return saved;
  const legacy = loadJSON<{ field?: Record<string, string> }>(LEGACY_SYLLABUS_KEY);
  const first: CourseEntry = { id: "c1", name: nameFromFields(legacy?.field), auto: true };
  if (legacy) saveJSON(syllabusKey(first.id), legacy);
  const list = { courses: [first], active: first.id };
  saveJSON(COURSE_LIST_KEY, list);
  return list;
}

export function saveCourseList(list: CourseList): void {
  saveJSON(COURSE_LIST_KEY, list);
}

export function activeCourse(list: CourseList): CourseEntry {
  return list.courses.find(c => c.id === list.active) ?? list.courses[0];
}

export function addCourse(list: CourseList, name: string, auto = false): CourseEntry {
  const entry: CourseEntry = { id: newCourseId(list.courses), name, auto };
  list.courses.push(entry);
  list.active = entry.id;
  saveCourseList(list);
  return entry;
}

// A copy of a course (its syllabus answers and its schedule), made the active course.
export function duplicateCourse(list: CourseList, id: string, name: string): CourseEntry {
  const entry = addCourse(list, name);
  const syl = loadJSON(syllabusKey(id));
  const sched = loadJSON(scheduleKey(id));
  if (syl) saveJSON(syllabusKey(entry.id), syl);
  if (sched) saveJSON(scheduleKey(entry.id), sched);
  return entry;
}

// Deletes a course and its saved data. The last course can't be deleted.
export function deleteCourse(list: CourseList, id: string): boolean {
  if (list.courses.length <= 1) return false;
  list.courses = list.courses.filter(c => c.id !== id);
  if (list.active === id) list.active = list.courses[0].id;
  removeSaved(syllabusKey(id));
  removeSaved(scheduleKey(id));
  saveCourseList(list);
  return true;
}

export function renameCourse(list: CourseList, id: string, name: string): void {
  const c = list.courses.find(x => x.id === id);
  if (c && name.trim()) { c.name = name.trim(); c.auto = false; saveCourseList(list); }
}

// Keeps an automatic name in step with the course number and term. Returns whether it changed.
export function updateAutoName(list: CourseList, id: string, field: Record<string, string> | undefined): boolean {
  const c = list.courses.find(x => x.id === id);
  if (!c?.auto) return false;
  const name = nameFromFields(field, c.name);
  if (name === c.name) return false;
  c.name = name;
  saveCourseList(list);
  return true;
}

export function setActiveCourse(list: CourseList, id: string): void {
  if (list.courses.some(c => c.id === id)) { list.active = id; saveCourseList(list); }
}

// A whole course as one file: its name, syllabus answers, and schedule.
export interface CourseFile { kind: "course"; name: string; syllabus: unknown; schedule: unknown }

export function exportCourse(list: CourseList, id: string): CourseFile {
  const c = list.courses.find(x => x.id === id);
  return { kind: "course", name: c?.name ?? "Course", syllabus: loadJSON(syllabusKey(id)), schedule: loadJSON(scheduleKey(id)) };
}

// Adds a course from a file, as a new course (never replacing one), and makes it active.
export function importCourse(list: CourseList, file: unknown): CourseEntry | null {
  const f = file as Partial<CourseFile> | null;
  if (!f || f.kind !== "course") return null;
  const entry = addCourse(list, typeof f.name === "string" && f.name.trim() ? f.name.trim() : "Imported course");
  if (f.syllabus) saveJSON(syllabusKey(entry.id), f.syllabus);
  if (f.schedule) saveJSON(scheduleKey(entry.id), f.schedule);
  return entry;
}
