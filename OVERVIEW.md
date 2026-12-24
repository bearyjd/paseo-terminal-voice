Dictate into any Paseo terminal, such as Claude Code, Codex or a shell, with your keyboard's own microphone.

Paseo's Android terminal asks keyboards not to learn what you type, and Gboard turns its microphone off in response. This plugin gives you a separate text field to dictate into, then puts the text in the terminal. The terminal's own protection stays on.

## Use

Open **Voice to terminal** from the workspace `···` menu on a phone, or from the microphone button in the header on a wide screen. Speak, fix any mistakes, and tap **Insert**.

- Text is inserted on one line without Enter, so nothing runs until you submit it.
- It goes to the terminal you were looking at. With several open, you can choose another.
- Closing the sheet keeps your draft until the app closes.

## Setup

There is nothing to configure. It needs Paseo 0.22.1 or later and a keyboard with voice typing. It has been tested with Gboard on Android. iOS and other keyboards have not been tested.

## Data and access

- The plugin does no speech recognition and makes no network requests of its own. Your keyboard handles speech under its own privacy terms.
- It lists the terminals in a workspace and writes your text to the one you choose. It does not read terminal output.
- Drafts stay in memory and are not saved to disk.
- Your keyboard may learn from this text field, so do not dictate passwords into it.
