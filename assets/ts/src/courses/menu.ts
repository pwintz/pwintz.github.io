// ╭───────────────────────────────────────────────────────────────╮
// │      The Course menu on the Syllabus Designer and Schedule    │
// ╰───────────────────────────────────────────────────────────────╯
// A <select> that lists the courses and, below them, the actions on courses. Choosing a course (or
// adding, duplicating, importing, or deleting one) reloads the page with that course, and the
// other page, if open in another tab, follows (the storage event).

import {
  COURSE_LIST_KEY, CourseList, activeCourse, addCourse, deleteCourse, duplicateCourse, exportCourse, importCourse,
  loadCourseList, renameCourse, setActiveCourse,
} from "./store";

const ACTIONS: [string, string][] = [
  ["new", "New course…"],
  ["rename", "Rename this course…"],
  ["duplicate", "Duplicate this course…"],
  ["export", "Save this course to a file"],
  ["import", "Load a course from a file…"],
  ["delete", "Delete this course…"],
];

export function setupCourseMenu(select: HTMLSelectElement): CourseList {
  const list = loadCourseList();
  const course = activeCourse(list);

  function fill(): void {
    select.replaceChildren();
    const courses = document.createElement("optgroup");
    courses.label = "Courses";
    for (const c of list.courses) courses.append(new Option(c.name, c.id, false, c.id === list.active));
    const actions = document.createElement("optgroup");
    actions.label = "Manage courses";
    for (const [id, label] of ACTIONS) {
      const o = new Option(label, `action:${id}`);
      if (id === "delete" && list.courses.length < 2) o.disabled = true;
      actions.append(o);
    }
    select.append(courses, actions);
    select.value = list.active;
  }
  fill();

  const fileInput = document.createElement("input");
  fileInput.type = "file";
  fileInput.accept = ".json,application/json";
  fileInput.hidden = true;
  fileInput.style.display = "none";  // Site styles show hidden inputs
  select.after(fileInput);
  fileInput.addEventListener("change", async () => {
    const file = fileInput.files?.[0];
    fileInput.value = "";
    if (!file) return;
    try {
      if (importCourse(list, JSON.parse(await file.text()))) { location.reload(); return; }
    } catch { /* Not JSON */ }
    alert("That file isn't a course saved with “Save this course to a file”.");
  });

  select.addEventListener("change", () => {
    const value = select.value;
    select.value = list.active;
    if (!value.startsWith("action:")) {
      if (value !== list.active) { setActiveCourse(list, value); location.reload(); }
      return;
    }
    switch (value.slice(7)) {
      case "new": {
        const name = prompt("Name of the new course (leave it empty to name it from its course number and term):", "");
        if (name === null) return;
        addCourse(list, name.trim() || "New course", !name.trim());
        location.reload();
        return;
      }
      case "rename": {
        const name = prompt("New name for this course:", course.name);
        if (name?.trim()) { renameCourse(list, course.id, name); fill(); }
        return;
      }
      case "duplicate": {
        const name = prompt("Name of the copy (such as the same course in another term):", `${course.name} (copy)`);
        if (name === null) return;
        duplicateCourse(list, course.id, name.trim() || `${course.name} (copy)`);
        location.reload();
        return;
      }
      case "export": {
        const blob = new Blob([JSON.stringify(exportCourse(list, course.id), null, 2)], { type: "application/json" });
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = `${course.name.replace(/[^\w-]+/g, "-").replace(/^-|-$/g, "") || "course"}.json`;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        return;
      }
      case "import":
        fileInput.click();
        return;
      case "delete":
        if (confirm(`Delete “${course.name}”, with its syllabus answers and its schedule? This can't be undone (unless you saved it to a file).`)) {
          deleteCourse(list, course.id);
          location.reload();
        }
        return;
    }
  });

  // Another tab switched courses or renamed one.
  window.addEventListener("storage", e => {
    if (e.key !== COURSE_LIST_KEY) return;
    const fresh = loadCourseList();
    if (fresh.active !== list.active || !fresh.courses.some(c => c.id === list.active)) { location.reload(); return; }
    list.courses = fresh.courses;
    fill();
  });
  return list;
}

// Keeps the menu's names current after a rename from the answers (an automatic name).
export function refreshCourseMenu(select: HTMLSelectElement, list: CourseList): void {
  for (const o of select.querySelectorAll("option")) {
    const c = list.courses.find(x => x.id === o.value);
    if (c) o.textContent = c.name;
  }
}
