When you change a command's synopsis in the `usage` help text (`src/commands.ts`), re-pad it so its description still starts in the shared column (column 34) with the other entries; check with `./skill-atlas help`.

**Why:** Adding `-p` lengthened `serve [-p <n> | --port <n>]` but kept the old 3-space gap, so its description sat two columns left of the others. Review caught it; `tests/web.test.ts` now checks the `serve` line.
**Source:** https://github.com/v-goncharov/ai-workshop-start/pull/30#discussion_r5002054612
