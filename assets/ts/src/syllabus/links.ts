// ⋘──────── Links relative to the course website ────────⋙
// A course link may be a path such as "/external_tools/6825", which is appended to the address of
// the course website (the "course.lms" field), such as https://canvas.example.edu/courses/12345.

// The address of the course website, from its Markdown link or a bare address; "" if it has none.
export function courseSiteUrl(lms: string): string {
  const value = lms.trim();
  const url = /\]\(([^)\s]+)\)/.exec(value)?.[1] ?? (/^(https?:\/\/|www\.)\S+$/i.test(value) ? value : "");
  if (!/^(https?:\/\/|www\.)/i.test(url)) return "";
  return /^www\./i.test(url) ? `https://${url}` : url;
}

// A path that starts with one "/", such as "/external_tools/6825".
export function isRelativePath(url: string): boolean {
  return /^\/(?!\/)\S*$/.test(url);
}

// The path appended to the course website's address, or the address unchanged if it isn't a path
// or the course website has no address.
export function resolveLink(url: string, site: string): string {
  if (!site || !isRelativePath(url)) return url;
  return site.replace(/\/+$/, "") + url;
}

// A link field's value with its address resolved: the whole value, if it is a path, or the
// addresses of its Markdown links.
export function resolveLinkText(value: string, site: string): string {
  if (!site) return value;
  const trimmed = value.trim();
  if (isRelativePath(trimmed)) return resolveLink(trimmed, site);
  return value.replace(/(\[[^\]]+\]\()(\/[^)\s]*)\)/g, (m, start: string, path: string) => (isRelativePath(path) ? `${start}${resolveLink(path, site)})` : m));
}

// The answers with the paths in the given link fields appended to the course website's address.
export function withCourseLinks<S extends { field: Record<string, string> }>(s: S, ids: readonly string[]): S {
  const site = courseSiteUrl(s.field["course.lms"] ?? "");
  if (!site) return s;
  const field = { ...s.field };
  for (const id of ids) if (field[id]) field[id] = resolveLinkText(field[id], site);
  return { ...s, field };
}
