import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "I tapped Deny when my agent asked to unlock the front door, and it thanked me for keeping us safe. Then it spawned a subagent, which asked again in my daughter's voice, from her bedroom.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
