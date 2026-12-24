# Troubleshooting

## I can't find Voice to terminal

- On a phone, it is inside the workspace `···` menu, not in the header.
- Check that the plugin is running: `paseo plugin ls`.
- Paseo asks each device to allow a plugin. If you dismissed the prompt, check **Settings → Plugins** on that device.

## The microphone is crossed out

Tap inside the plugin's text field first. If the terminal still has focus, Gboard keeps its microphone off.

If it is crossed out in the plugin's field too, check that voice typing is on in your keyboard's settings and that the keyboard has microphone permission.

## Insert is greyed out

Insert needs some text and a terminal. If the workspace has several terminals and none is selected, choose one under **Choose a terminal**.

## Two terminals have the same name

The list shows terminal names only, so two called "Claude Code" look the same. Open the terminal you want before you open **Voice to terminal**. It will be selected for you.

## "That terminal was closed"

The terminal ended while you were dictating. Your text is still in the field. Choose another terminal and tap **Insert** again.

## Something else

Look at `paseo plugin logs terminal-voice`, then [open an issue](https://github.com/bearyjd/paseo-terminal-voice/issues) with your device, keyboard and Paseo version. Remove anything private from the logs first.
