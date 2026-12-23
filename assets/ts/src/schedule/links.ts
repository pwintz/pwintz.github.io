// ╭───────────────────────────────────────────────────────────────╮
// │      Course schedule: links in the text                       │
// ╰───────────────────────────────────────────────────────────────╯
// Readings, practice problems (with their skills and hints), skills, and the introduction can have
// links, written as in Markdown: [Chapter 1](https://…). A reading or practice problem that is one
// link, such as [Section 1.1](https://…) after its source's name, is edited as its text and a
// link (see wholeLink). A source's link, an exam's page, and an assignment's page are addresses.
//
// An address is a web address (https://…) or a path on the course website, such as
// /assignments/12345, which is added to the end of the course website's address (the Syllabus
// Designer's Course website, such as https://canvas.example.edu/courses/12345), as in the
// Syllabus Designer's course links. Text that looks like a link but isn't one (an address without
// https://, a missing parenthesis, an address on its own, a path without a course website) would
// be plain text or a broken link in the schedule, so the editor says how to fix it.

import { isRelativePath, resolveLink } from "../syllabus/links";

// A link: [text](address). The address may contain one level of parentheses, as in Wikipedia's.
export const LINK = /\[([^\]]+)\]\(((?:https?:\/\/|\/)(?:[^()\s]|\([^()\s]*\))*)\)/g;
// What an address must look like.
export const LINKABLE = /^(?:https?:\/\/|\/)\S*$/;

const START = "start the address with https:// (or with / for a page on the course website)";
export const NO_SITE = "give the course website's address under Links, since a path such as /assignments/12345 is added to the end of it";

// The address to link to: a web address as it is, or a path added to the end of the course
// website's address. "" for text that isn't an address.
export function hrefOf(url: string, site: string): string {
  const u = url.trim();
  return LINKABLE.test(u) ? resolveLink(u, site) : "";
}

// How to fix each link in a text that won't work (none when every link works). `hasSite`: the
// course website has an address, for paths.
export function linkProblems(text: string, hasSite = true): string[] {
  const blank = (m: string) => " ".repeat(m.length);
  const out: string[] = [];
  for (const m of text.matchAll(LINK)) if (!hasSite && isRelativePath(m[2])) out.push(NO_SITE);
  const rest = text.replace(LINK, blank);
  // Something written as a link: "[text](address)", perhaps without its ")". With a space before
  // the "(", only when an address follows, since "[1–5] (odd)" isn't a link.
  const tries = /\[([^\]\n]*)\](\s*)\(([^)\n]*)(\)?)/g;
  for (const m of rest.matchAll(tries)) {
    const [, label, space, address, close] = m;
    const url = address.trim();
    if (space && !/^(?:https?:|www\.|\/)/i.test(url)) continue;
    if (space) out.push("take out the space between ] and (");
    else if (!label.trim()) out.push("put the link's text between [ and ]");
    else if (!close) out.push("end the address with )");
    else if (/\s/.test(url)) out.push("take the spaces out of the address");
    else if (!LINKABLE.test(url)) out.push(START);
    else out.push("check the parentheses in the address");
  }
  // An address on its own isn't a link.
  if (/(?:https?:\/\/|\bwww\.)\S/i.test(rest.replace(tries, blank))) out.push("write the address as a link: [text](https://…)");
  return [...new Set(out)];
}

// How to fix an address ("" when it works, or when there is none).
export function urlProblem(url: string, hasSite = true): string {
  const u = url.trim();
  if (!u) return "";
  if (/\s/.test(u)) return "take the spaces out of the address";
  if (!LINKABLE.test(u)) return START;
  return !hasSite && isRelativePath(u) ? NO_SITE : "";
}

// A text that is one link, as its text and its address: "[Section 1.1](https://…)" is "Section
// 1.1" and "https://…". The address may be mistyped (with spaces, say), so that it can be fixed in
// its own box. null for other text.
export function wholeLink(text: string): { text: string; url: string } | null {
  const m = /^\[([^\]]*)\]\(([^[\]]*)\)$/.exec(text.trim());
  return m ? { text: m[1].trim(), url: m[2].trim() } : null;
}

// A text and an address as one link (the address alone, as its own text, without a text).
export function withLink(text: string, url: string): string {
  const t = text.trim(), u = url.trim();
  return u ? `[${t || u}](${u})` : t;
}
