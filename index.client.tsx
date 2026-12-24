import type { PluginClientContext } from "@getpaseo/plugin/client";
import { startVoiceButtons } from "./client/voice-buttons";

export default function contribute(client: PluginClientContext) {
  return startVoiceButtons(client);
}
