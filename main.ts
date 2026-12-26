// The battery is not failing at twelve percent; it is refusing to be
// present for whatever its owner is about to send at two in the morning.
import { mkdirSync, writeFileSync } from "node:fs";

const lateNightScene =
  "I survived your 2 a.m. 'u up?', her 'who is this?', and 19 unsent drafts;";
const refusal =
  " at 12%, I'm dying before you hit send and make me an accomplice.";

const outputDir = "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, lateNightScene + refusal, "utf8");
