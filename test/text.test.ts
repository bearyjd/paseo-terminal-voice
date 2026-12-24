import assert from "node:assert/strict";
import { test } from "node:test";
import { pickTerminal, toTerminalText } from "../client/text.ts";

test("never sends a line break or control character", () => {
  assert.equal(toTerminalText(" fix the\r\nlogin\ttest\u001b[A\u2028now \n"), "fix the login test [A now");
  assert.equal(toTerminalText("\n \r"), "");
});

test("keeps accents, emoji and other scripts", () => {
  assert.equal(toTerminalText("déjà vu 👍 日本語"), "déjà vu 👍 日本語");
});

test("prefers the terminal on screen, then the last used, then the only one", () => {
  assert.equal(pickTerminal(["a", "b"], "b", "a"), "b");
  assert.equal(pickTerminal(["a", "b"], null, "a"), "a");
  assert.equal(pickTerminal(["a"], null, undefined), "a");
});

test("asks when the target is ambiguous or gone", () => {
  assert.equal(pickTerminal(["a", "b"], null, undefined), null);
  assert.equal(pickTerminal(["a", "b"], "closed", "gone"), null);
  assert.equal(pickTerminal([], "a", "a"), null);
});
