// ╭───────────────────────────────────────────────────────────────╮
// │      Course schedule: an example course                       │
// ╰───────────────────────────────────────────────────────────────╯
// A ten-week linear algebra course, for the Examples menu and the tests. The term facts are
// Syllabus Designer answers, which the example fills in only where the course has none.

import { Practice, ScheduleState, Topic, Unit, emptySchedule, lines, practiceOf } from "./model";

// Practice problems are given as lines of text, or with their skills and hints.
const unit = (id: string, title: string, hours: number, reading = "", prereqs: string[] = [], skills: string[] = [], practice: string | Practice[] = ""): Unit =>
  ({ id, title, hours, reading, practice: typeof practice === "string" ? lines(practice).map(x => practiceOf(x)) : practice, prereqs, skills });
const topic = (u: Unit, subtopics: Unit[] = [], activity = false): Topic => ({ ...u, subtopics, activity });

export const EXAMPLE_TERM_FIELDS: Record<string, string> = {
  "course.code": "MATH 22",
  "course.title": "Linear Algebra",
  "course.term": "Fall 2026",
  "course.start": "2026-09-24",
  "course.end": "2026-12-04",
  "course.days": "monday,wednesday,friday",
  "course.meetings": "10:00–10:50 am",
  "course.location": "Science Hall 101",
  "course.finalDate": "2026-12-09",
  "course.finalTime": "8:00–11:00 am",
  "exam.dates": "2026-10-21\n2026-11-16",
  "dates.list": "2026-11-26..2026-11-27 | Thanksgiving break | holiday\n2026-10-09 | Last day to drop | not a holiday",
  "schedule.major": "2026-11-06 | Project 1",
  // The listed sources of exampleSchedule (see books.ts).
  "book.list": "Required | Linear Algebra and Its Applications, 6th edition | David C. Lay, Steven R. Lay, and Judi J. McDonald\nOptional | Essence of Linear Algebra (videos) | | https://www.3blue1brown.com/topics/linear-algebra | Short videos that show the geometry behind the topics.",
};

export function exampleSchedule(): ScheduleState {
  const s = emptySchedule();
  s.sources = [
    { id: "lay", short: "Lay", title: "Linear Algebra and Its Applications, 6th edition", author: "David C. Lay, Steven R. Lay, and Judi J. McDonald", url: "", color: "#c71f23", syllabus: "Required" },
    { id: "3b1b", short: "3Blue1Brown", title: "Essence of Linear Algebra (videos)", author: "", url: "https://www.3blue1brown.com/topics/linear-algebra", color: "#0e68b3", syllabus: "Optional", note: "Short videos that show the geometry behind the topics." },
  ];
  s.output.intro = "Read the sections before class, and work the practice problems after class. Practice problems aren't collected; the answers to the odd exercises are at the back of the book.";
  s.modules = [
    {
      id: "m1", title: "Systems of linear equations", topics: [
        topic(unit("t11", "Systems of linear equations", 0.8, "Lay Section 1.1\n3Blue1Brown: [Vectors](https://www.3blue1brown.com/lessons/vectors)", [], ["Write a system of equations as an augmented matrix"], [
          practiceOf("Lay Section 1.1: odd exercises 1 through 17", "Writing a system as an augmented matrix, and solving it by elimination"),
          practiceOf("Lay Section 1.1: exercise 33 (harder)", "", "Row reduce the augmented matrix first, then look at its last row."),
        ])),
        topic(unit("t12", "Row reduction", 0, "Lay Section 1.2", ["t11"], []), [
          unit("t12a", "Elementary row operations", 0.8, "", [], ["Apply row operations"]),
          unit("t12b", "Echelon forms", 1, "", ["t12a"], ["Find the reduced echelon form", "Identify pivot positions"], [
            practiceOf("Lay Section 1.2: odd exercises 1 through 13", "Finding the reduced echelon form and the pivot positions"),
            practiceOf("[Row reduction practice](https://paulwintz.com/tools/gaussian_elimination_practice/)"),
          ]),
        ]),
        topic(unit("t13", "Vector equations", 1, "Lay Section 1.3\n3Blue1Brown: [Linear combinations, span, and basis vectors](https://www.3blue1brown.com/lessons/span)", ["t12"], ["Write a linear combination as a vector equation"], "Lay Section 1.3: odd exercises 1 through 21")),
        topic(unit("t14", "The matrix equation Ax = b", 1.2, "Lay Section 1.4", ["t13"], ["Decide whether Ax = b has a solution for every b"])),
        topic(unit("t15", "Solution sets", 0.8, "Lay Section 1.5", ["t14"], ["Write a solution set in parametric vector form"])),
      ],
    },
    {
      id: "m2", title: "Linear independence and transformations", topics: [
        topic(unit("t21", "Linear independence", 1.5, "Lay Section 1.7", ["t15"], ["Decide whether a set of vectors is linearly independent"], "Lay Section 1.7: odd exercises 1 through 19")),
        topic(unit("t22", "Linear transformations", 0, "Lay Sections 1.8 and 1.9", ["t14"], ["Recognize a linear transformation"]), [
          unit("t22a", "Matrix of a linear transformation", 1, "", [], ["Find the standard matrix of a transformation"]),
          unit("t22b", "One-to-one and onto", 0.8, "", ["t22a", "t21"], ["Decide whether a transformation is one-to-one or onto"]),
        ]),
        topic(unit("t23", "Review for Midterm 1", 0.8, ""), [], true),
      ],
    },
    {
      id: "m3", title: "Matrix algebra", topics: [
        topic(unit("t31", "Matrix operations", 1, "Lay Section 2.1", ["t22a"], ["Multiply matrices"])),
        topic(unit("t32", "The inverse of a matrix", 1.6, "Lay Sections 2.2 and 2.3", ["t31", "t22b"], ["Find the inverse of a matrix", "Use the invertible matrix theorem"])),
        topic(unit("t33", "Subspaces, column space, and null space", 1.6, "Lay Section 2.8", ["t21"], ["Find bases for the column space and null space"])),
        topic(unit("t34", "Dimension and rank", 1, "Lay Section 2.9", ["t33"], ["Use the rank theorem"])),
      ],
    },
    {
      id: "m4", title: "Determinants and eigenvalues", topics: [
        topic(unit("t41", "Determinants", 1.6, "Lay Sections 3.1 and 3.2\n3Blue1Brown: [The determinant](https://www.3blue1brown.com/lessons/determinant)", ["t32"], ["Compute a determinant by cofactor expansion and by row reduction"], "Lay Section 3.1: odd exercises 1 through 13\nLay Section 3.2: odd exercises 1 through 19")),
        topic(unit("t42", "Eigenvalues and eigenvectors", 0, "Lay Sections 5.1 and 5.2", ["t41"], []), [
          unit("t42a", "Eigenvectors", 0.8, "", [], ["Check whether a vector is an eigenvector"]),
          unit("t42b", "The characteristic equation", 1, "", ["t42a"], ["Find eigenvalues from the characteristic equation"]),
        ]),
        topic(unit("t43", "Diagonalization", 1.6, "Lay Section 5.3", ["t42", "t34"], ["Diagonalize a matrix"])),
        topic(unit("t44", "Review for the final exam", 0.8, ""), [], true),
      ],
    },
  ];
  // Topics with sub-topics take their hours from them.
  for (const m of s.modules) for (const t of m.topics) if (t.subtopics.length) t.hours = null;
  return s;
}
