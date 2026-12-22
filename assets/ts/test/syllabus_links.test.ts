import { test } from "node:test";
import assert from "node:assert/strict";
import { State, generate } from "../src/syllabus/generate";
import { courseSiteUrl, isRelativePath, resolveLink, resolveLinkText, withCourseLinks } from "../src/syllabus/links";
import { RELATIVE_LINK_IDS } from "../src/syllabus/questions";

const SITE = "https://canvas.example.edu/courses/12345";

test("courseSiteUrl reads the course website's Markdown link or bare address", () => {
  assert.equal(courseSiteUrl(`[Canvas](${SITE})`), SITE);
  assert.equal(courseSiteUrl(SITE), SITE);
  assert.equal(courseSiteUrl("www.example.edu/course"), "https://www.example.edu/course");
  assert.equal(courseSiteUrl("Canvas"), "");
  assert.equal(courseSiteUrl(""), "");
});

test("isRelativePath accepts paths that start with one slash", () => {
  assert.ok(isRelativePath("/external_tools/6825"));
  assert.ok(!isRelativePath("//cdn.example.edu/x"));
  assert.ok(!isRelativePath("https://example.edu/x"));
  assert.ok(!isRelativePath("/has space"));
});

test("resolveLink appends a path to the course website's address", () => {
  assert.equal(resolveLink("/external_tools/6825", SITE), `${SITE}/external_tools/6825`);
  assert.equal(resolveLink("/external_tools/6825", `${SITE}/`), `${SITE}/external_tools/6825`);
  assert.equal(resolveLink("https://other.edu/x", SITE), "https://other.edu/x");
  assert.equal(resolveLink("/external_tools/6825", ""), "/external_tools/6825");
});

test("resolveLinkText resolves a whole path or the paths in Markdown links", () => {
  assert.equal(resolveLinkText(" /modules ", SITE), `${SITE}/modules`);
  assert.equal(resolveLinkText("[Ed](/external_tools/1)", SITE), `[Ed](${SITE}/external_tools/1)`);
  assert.equal(resolveLinkText("[Ed](https://edstem.org/x)", SITE), "[Ed](https://edstem.org/x)");
});

test("withCourseLinks changes only the given fields, and nothing without a course website address", () => {
  const s = { field: { "course.lms": `[Canvas](${SITE})`, "lms.link.notes": "/modules", "other": "/modules" } };
  const r = withCourseLinks(s, ["lms.link.notes"]);
  assert.equal(r.field["lms.link.notes"], `${SITE}/modules`);
  assert.equal(r.field.other, "/modules");
  assert.equal(s.field["lms.link.notes"], "/modules");
  assert.equal(withCourseLinks({ field: { "course.lms": "Canvas", "lms.link.notes": "/modules" } }, ["lms.link.notes"]).field["lms.link.notes"], "/modules");
});

test("the course links, but not the course website itself, may be relative", () => {
  assert.ok(RELATIVE_LINK_IDS.includes("lms.link.notes"));
  assert.ok(!RELATIVE_LINK_IDS.includes("course.lms"));
});

test("the syllabus links to a course page given as a path on the course website", () => {
  const s: State = {
    choice: {}, multi: { lmsUses: ["notes"] }, weights: [], scale: [],
    field: { "course.lms": `[Canvas](${SITE})`, "lms.link.notes": "/external_tools/6825" },
  };
  const all = JSON.stringify(generate(s));
  assert.ok(all.includes(`[Class notes](${SITE}/external_tools/6825)`));
});
