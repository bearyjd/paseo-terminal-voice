/**
 * One line of plain text. A line break would submit a half-finished prompt, and other control
 * characters are terminal commands.
 */
export function toTerminalText(draft: string): string {
  return draft.replace(/[\p{Cc}\u2028\u2029]+/gu, " ").trim();
}

/** The terminal on screen, else the last one chosen, else the only one. Null asks the user. */
export function pickTerminal(
  ids: readonly string[],
  focused: string | null,
  lastUsed: string | undefined,
): string | null {
  if (focused && ids.includes(focused)) return focused;
  if (lastUsed && ids.includes(lastUsed)) return lastUsed;
  return ids.length === 1 ? ids[0]! : null;
}
