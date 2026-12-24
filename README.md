# Terminal voice typing

A [Paseo](https://paseo.sh) plugin for dictating into terminals (Claude Code, Codex, a shell) with your keyboard's own microphone, such as Gboard's on Android.

Paseo's Android terminal asks keyboards not to learn what you type. Gboard turns its microphone off when an app asks for that ([getpaseo/paseo#10854](https://github.com/getpaseo/paseo/issues/10854)). This plugin gives you a separate text field to dictate into, then puts the text in the terminal. The terminal's own protection stays on.

## Install

Needs Paseo 0.22.1 or later. Plugins run unsandboxed, so read the code first. Turn on **Settings → Plugins → Enable plugins**, then run this on the machine that runs Paseo:

```sh
paseo plugin add git:bearyjd/paseo-terminal-voice
```

If Paseo asks to allow the plugin in the app, choose **Allow**. Each device asks separately.

## Use

1. Open a workspace with a terminal.
2. Open **Voice to terminal**. On a phone it is in the workspace `···` menu. On a wide screen it is a microphone button in the header.
3. Tap your keyboard's microphone, speak, fix any mistakes, and tap **Insert**.

The text goes to the terminal you were looking at, or you can pick another. It is inserted on one line without Enter, so nothing runs until you submit it.

## Limits

- Your keyboard may learn from this text field. Do not dictate passwords into it.
- The plugin does no speech recognition. Your keyboard does, under its own privacy terms.
- Drafts are kept in memory only and are lost when the app closes.

## Develop

```sh
npm install
npm run typecheck
npm test
```

## License

MIT
