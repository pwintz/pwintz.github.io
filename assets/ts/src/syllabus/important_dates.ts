// ╭───────────────────────────────────────────────────────────────╮
// │      Syllabus designer: important dates and holidays          │
// ╰───────────────────────────────────────────────────────────────╯
// The Important Dates are stored one per line: the date (or a range), the event, and whether it is
// a holiday (no class), as in
//   2026-11-26..2026-11-27 | Thanksgiving break | holiday
//   2026-10-09 | Last day to drop | not a holiday
// Lines saved before holidays were marked have no mark: such a line is a holiday when its event
// sounds like one ("Spring break", "Veterans Day"). The Syllabus Designer and the Course Schedule
// read the lines the same way, so a day is a holiday in both or in neither.

export interface ImportantDate {
  spec: string;      // "2026-10-09", or a range, "2026-11-26..2026-11-27"
  text: string;      // The event
  holiday: boolean;  // No class
}

const MARKS = new Map([["holiday", true], ["not a holiday", false]]);

// Words that make an unmarked event a holiday.
const HOLIDAY_WORDS = /\b(holidays?|break|recess|no class(es)?|closed|closure|observ\w*|vacation|day off|thanksgiving|labor day|veterans|memorial day|juneteenth|king)\b/i;
export const soundsLikeHoliday = (text: string): boolean => HOLIDAY_WORDS.test(text);

export function parseImportantDate(line: string): ImportantDate {
  const cells = line.split("|").map(c => c.trim());
  const mark = cells.length > 2 ? MARKS.get(cells[cells.length - 1].toLowerCase()) : undefined;
  const text = cells.slice(1, mark === undefined ? undefined : -1).join(" | ");
  return { spec: cells[0], text, holiday: mark ?? soundsLikeHoliday(text) };
}

export const parseImportantDates = (value: string): ImportantDate[] =>
  value.split("\n").map(l => l.trim()).filter(Boolean).map(parseImportantDate);

export const importantDateLine = (d: ImportantDate): string => `${d.spec} | ${d.text} | ${d.holiday ? "holiday" : "not a holiday"}`;
