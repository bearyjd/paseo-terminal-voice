import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Pressable, Text, View, type TextInput as NativeTextInput } from "react-native";
import { usePaseo, useWorkspaceLayout, type PluginButtonContentProps } from "@getpaseo/plugin/client";
import { ScrollView, TextInput } from "@getpaseo/plugin/client/ui";
import { pickTerminal, toTerminalText } from "./text";

type Terminal = { id: string; name: string };
type Theme = PluginButtonContentProps["theme"];

// Kept outside the component so closing the sheet by accident does not lose a dictated prompt.
const drafts = new Map<string, string>();
const lastUsed = new Map<string, string>();

// Focusing while the sheet is still sliding in can leave the keyboard closed on Android.
const FOCUS_DELAY_MS = 350;

function message(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}

function TerminalChoice(props: {
  terminal: Terminal;
  selected: boolean;
  theme: Theme;
  onSelect(id: string): void;
}) {
  const { terminal, selected, theme, onSelect } = props;
  const select = useCallback(() => onSelect(terminal.id), [onSelect, terminal.id]);
  const styles = useMemo(
    () => ({
      row: {
        paddingVertical: 10,
        paddingHorizontal: 12,
        borderRadius: 8,
        borderWidth: 1,
        borderColor: selected ? theme.colors.foreground : theme.colors.border,
      },
      text: { color: selected ? theme.colors.foreground : theme.colors.foregroundMuted },
    }),
    [selected, theme],
  );
  return (
    <Pressable
      accessibilityRole="radio"
      accessibilityState={{ checked: selected }}
      onPress={select}
      style={styles.row}
    >
      <Text style={styles.text} numberOfLines={1}>
        {terminal.name}
      </Text>
    </Pressable>
  );
}

export function VoiceDraft({ theme, workspaceId, close }: PluginButtonContentProps) {
  const paseo = usePaseo();
  const focused = useWorkspaceLayout(workspaceId, (state) => {
    const tab = state.tabs.find((entry) => entry.id === state.focusedTabId);
    const id = tab?.panelId === "paseo/terminal" ? tab.params.terminalId : null;
    return typeof id === "string" ? id : null;
  });
  const [terminals, setTerminals] = useState<Terminal[] | null>(null);
  const [chosen, setChosen] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [initialDraft] = useState(() => drafts.get(workspaceId) ?? "");
  const [hasText, setHasText] = useState(() => toTerminalText(initialDraft) !== "");
  const input = useRef<NativeTextInput>(null);
  const inserting = useRef(false);

  useEffect(() => {
    let live = true;
    paseo.terminals.list({ workspaceId }).then(
      ({ entries }) => {
        if (live) setTerminals(entries);
      },
      (cause) => {
        if (live) setError(message(cause));
      },
    );
    return () => {
      live = false;
    };
  }, [paseo, workspaceId]);

  useEffect(() => {
    const timer = setTimeout(() => input.current?.focus(), FOCUS_DELAY_MS);
    return () => clearTimeout(timer);
  }, []);

  const ids = terminals?.map((terminal) => terminal.id) ?? [];
  const target =
    chosen && ids.includes(chosen)
      ? chosen
      : pickTerminal(ids, focused, lastUsed.get(workspaceId));

  // The field is uncontrolled: writing the value back while a keyboard is still revising dictated
  // words can restart its composition.
  const changeDraft = useCallback(
    (text: string) => {
      drafts.set(workspaceId, text);
      setHasText(toTerminalText(text) !== "");
    },
    [workspaceId],
  );

  const insert = useCallback(async () => {
    const text = toTerminalText(drafts.get(workspaceId) ?? "");
    if (inserting.current || !target || !text) return;
    inserting.current = true;
    setBusy(true);
    setError(null);
    try {
      // Input to a closed terminal is dropped without an error, so check that it is still there.
      const { entries } = await paseo.terminals.list({ workspaceId });
      setTerminals(entries);
      if (!entries.some((terminal) => terminal.id === target)) {
        throw new Error("That terminal was closed. Your text is still here.");
      }
      paseo.terminals.ref(target).write(text);
      lastUsed.set(workspaceId, target);
      drafts.delete(workspaceId);
      close();
    } catch (cause) {
      setError(message(cause));
    } finally {
      inserting.current = false;
      setBusy(false);
    }
  }, [close, paseo, target, workspaceId]);

  const disabled = busy || !target || !hasText;
  const styles = useMemo(
    () => ({
      body: { padding: 16, gap: 12 },
      text: { color: theme.colors.foreground },
      muted: { color: theme.colors.foregroundMuted },
      field: {
        color: theme.colors.foreground,
        backgroundColor: theme.colors.surface1,
        borderColor: theme.colors.border,
        borderWidth: 1,
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        minHeight: 88,
        maxHeight: 160,
        textAlignVertical: "top" as const,
      },
      insert: {
        alignItems: "center" as const,
        borderRadius: 8,
        padding: 14,
        backgroundColor: theme.colors.foreground,
        opacity: disabled ? 0.4 : 1,
      },
      insertText: { color: theme.colors.surface0, fontSize: 16 },
      error: { color: theme.colors.statusDanger },
    }),
    [disabled, theme],
  );

  return (
    <ScrollView keyboardShouldPersistTaps="handled" contentContainerStyle={styles.body}>
      <TextInput
        ref={input}
        accessibilityLabel="Text for the terminal"
        placeholder="Tap the keyboard's mic and speak"
        placeholderTextColor={theme.colors.foregroundMuted}
        defaultValue={initialDraft}
        onChangeText={changeDraft}
        multiline
        style={styles.field}
        testID="terminal-voice-input"
      />
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ disabled }}
        disabled={disabled}
        onPress={insert}
        style={styles.insert}
        testID="terminal-voice-insert"
      >
        <Text style={styles.insertText}>Insert</Text>
      </Pressable>
      {error ? <Text style={styles.error}>{error}</Text> : null}
      {terminals?.length === 0 ? (
        <Text style={styles.text}>Open a terminal in this workspace first.</Text>
      ) : null}
      {terminals && terminals.length > 1 ? (
        <>
          <Text style={styles.muted}>{target ? "Insert into" : "Choose a terminal"}</Text>
          {terminals.map((terminal) => (
            <TerminalChoice
              key={terminal.id}
              terminal={terminal}
              selected={terminal.id === target}
              theme={theme}
              onSelect={setChosen}
            />
          ))}
        </>
      ) : null}
      <Text style={styles.muted}>
        Nothing runs until you press Enter. Your keyboard can learn from this field, so keep
        passwords out of it.
      </Text>
    </ScrollView>
  );
}
