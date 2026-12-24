<div align="center">

<img src="assets/icon.png" width="112" alt="">

# Terminal voice typing

**Dictate into any [Paseo](https://paseo.sh) terminal with your keyboard's own microphone.**

Works with Claude Code, Codex, or a plain shell.

[![CI](https://github.com/bearyjd/paseo-terminal-voice/actions/workflows/ci.yml/badge.svg)](https://github.com/bearyjd/paseo-terminal-voice/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-34d399.svg)](LICENSE)

[Quick start](#quick-start) · [Use](#use) · [Privacy](#privacy) · [Troubleshooting](docs/troubleshooting.md) · [How it works](docs/how-it-works.md)

</div>

![On a phone: open the workspace menu, dictate and tap Insert, and the text appears at the terminal prompt](assets/screenshot.png)

## Why

Paseo's Android terminal asks keyboards not to learn what you type, which keeps things like `sudo` passwords out of their suggestions. Gboard responds by turning its microphone off ([getpaseo/paseo#10854](https://github.com/getpaseo/paseo/issues/10854)).

This plugin gives you a separate text field to dictate into, then puts the text in the terminal. The terminal's own protection stays on.

## Quick start

You need Paseo 0.22.1 or later.

1. In Paseo, turn on **Settings → Plugins → Enable plugins**.
2. On the machine that runs Paseo, run:

   ```sh
   paseo plugin add git:bearyjd/paseo-terminal-voice
   ```

3. Open Paseo on your phone. If it asks to allow the plugin, choose **Allow**. Each device asks separately.
4. Open a workspace with a terminal, then tap **`···` → Voice to terminal**.

> [!NOTE]
> Paseo plugins run unsandboxed. Read the code before you install it. This one is a few short files in [`client/`](client).

## Use

1. Tap your keyboard's microphone and speak.
2. Fix any mistakes in the text field.
3. Tap **Insert**, then press Enter in the terminal when you're ready.

- **Nothing runs by itself.** Text is inserted on one line, without Enter.
- **It picks the terminal you were looking at.** With several open, you can choose another.
- **Closing the sheet keeps your draft** until the app closes.

On a wide screen, the plugin is a microphone button in the workspace header:

![The microphone button and dictation panel on a wide screen](assets/wide.png)

## Privacy

- The plugin has no speech recognition, no server code and no network requests of its own. Your keyboard turns speech into text, under its own privacy terms.
- Your keyboard may learn from this text field. **Don't dictate passwords into it.**
- Drafts stay in memory and are never saved to disk.

## Tested with

| Setup | Status |
| --- | --- |
| Pixel 10 Pro Fold with Gboard | Voice typing works |
| Web app in Chromium, phone and wide layouts | Text entry and insert work |
| Gboard's Rambler mode, iOS, other keyboards | Not tested yet |

If you try one of these, please [open an issue](https://github.com/bearyjd/paseo-terminal-voice/issues) and say how it went.

## Update or remove

```sh
paseo plugin update terminal-voice
paseo plugin remove terminal-voice
```

## Develop

```sh
npm install
npm run typecheck
npm test
paseo plugin add "$(pwd)"
paseo plugin reload terminal-voice   # after each change
```

## License

[MIT](LICENSE)
