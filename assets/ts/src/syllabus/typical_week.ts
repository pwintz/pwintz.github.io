// ╭───────────────────────────────────────────────────────────────╮
// │      Syllabus designer: starting text for a typical week      │
// ╰───────────────────────────────────────────────────────────────╯
// The "A typical week" box (Schedule) offers buttons that fill it in, one line per item as
// "when | what happens", from the class meeting days and the other answers.

type Answers = { choice: Record<string, string>; multi: Record<string, string[]>; field: Record<string, string> };

const DAY_NAMES: [string, string][] = [["monday", "Monday"], ["tuesday", "Tuesday"], ["wednesday", "Wednesday"], ["thursday", "Thursday"], ["friday", "Friday"], ["saturday", "Saturday"], ["sunday", "Sunday"]];

export interface WeekTemplate { id: string; label: string }

export const WEEK_TEMPLATES: WeekTemplate[] = [
  { id: "lecture", label: "Lectures" },
  { id: "practiceDay", label: "Lectures and a practice day" },
  { id: "flipped", label: "Flipped class" },
];

const andJoin = (items: string[]) => (items.length <= 2 ? items.join(" and ") : `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`);

// The class meeting days (Course basics), as names in week order.
export function meetingDayNames(s: Answers): string[] {
  const days = (s.field["course.days"] ?? "").split(",");
  return DAY_NAMES.filter(([id]) => days.includes(id)).map(([, name]) => name);
}

// The text for a template: one line per item, "when | what happens". `ch` reads an answer; the
// questions pass one that ignores the answers of hidden questions (shownChoice).
export function typicalWeek(template: string, s: Answers, ch: (q: string) => string = q => s.choice[q] ?? ""): string {
  const days = meetingDayNames(s);
  const all = days.length ? andJoin(days) : "Class days";
  const lines: string[] = [];
  switch (template) {
    case "lecture":
      lines.push(`${all} | New material in lecture`);
      break;
    case "practiceDay":
      if (days.length >= 2) lines.push(`${andJoin(days.slice(0, -1))} | New material in lecture`, `${days[days.length - 1]} | Practice problems in groups`);
      else lines.push(`${all} | New material in lecture, then practice problems in groups`);
      break;
    case "flipped":
      lines.push(`Before ${days.length ? andJoin(days) : "each class"} | Watch the videos or do the reading`, `${all} | Practice problems in class, with help from the teaching team`);
      break;
    default:
      return "";
  }
  // Items from the other answers.
  if (s.choice.quizzes === "lecture") lines.push(`${days[0] ?? "One class each week"} | Short quiz in lecture on the previous week's material`);
  if (s.choice.discussion === "required" || s.choice.discussion === "optional") {
    lines.push(`Discussion section | Practice problems with a TA${s.choice.quizzes === "section" ? ", and a quiz" : ""}`);
  }
  const hwDay = DAY_NAMES.find(([id]) => id === ch("hwDay"))?.[1];
  if (hwDay) {
    const time = ({ midnight: ", 11:59 pm", evening: `, ${(s.field["due.time"] ?? "").trim() || "6:00 pm"}`, beforeClass: ", before class" } as Record<string, string>)[ch("dueTime")] ?? "";
    lines.push(s.choice.homework === "quizzes" ? `${hwDay} | Homework quiz` : `${hwDay}${time} | Homework due`);
  }
  return lines.join("\n");
}
