// ╭───────────────────────────────────────────────────────────────╮
// │      Icons for buttons, shared by the tool pages              │
// ╰───────────────────────────────────────────────────────────────╯
// Line icons drawn with the current text color: a page styles them with
//   svg { width: 1.1em; height: 1.1em; fill: none; stroke: currentColor; stroke-width: 2;
//         stroke-linecap: round; stroke-linejoin: round; }
// Buttons that show one give it an aria-label, since the icon itself is hidden from screen readers.

// Removes a row (the Gmail link converter's accounts, the Course Schedule's rows).
export const TRASH_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/></svg>`;

// Adds a row.
export const PLUS_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`;

// Links a row to a page (a chain's two links).
export const LINK_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/></svg>`;

// Opens a link in a new tab (an arrow out of a box).
export const OPEN_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>`;
