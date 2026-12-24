# How it works

Paseo's Android terminal sets `IME_FLAG_NO_PERSONALIZED_LEARNING` on its input. Gboard treats that as incognito typing and disables its microphone. A plugin cannot change that flag, so this one offers an ordinary text field instead.

1. `client/voice-buttons.ts` adds a **Voice to terminal** button to every workspace, and follows workspaces as they come and go.
2. `client/voice-draft.tsx` shows the text field and lists the workspace's terminals.
3. `client/text.ts` turns the draft into one line of plain text and picks the default terminal: the one on screen, then the last one used, then the only one.
4. **Insert** checks that the terminal still exists and writes the text to it.

## Choices worth knowing

- **Line breaks become spaces.** In a terminal, a line break could submit a half-finished prompt. Other control characters are replaced for the same reason.
- **The text field is uncontrolled.** Voice typing rewrites earlier words as it goes. Setting the field's value from code during that can interrupt it.
- **Terminals are listed again on Insert.** Paseo drops input to a closed terminal without an error, so the plugin checks first and keeps your text.
