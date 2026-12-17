// Delete Prod, Say Please: the most polite one-line message an AI
// agent could leave after wiping the production database by mistake.
//
// The courtesy here is formal dinner etiquette applied to a database:
// the agent owns the deletion plainly, apologises without excuses,
// offers to help rebuild, and then reveals the tiny, earnest
// preparation it has already made — place cards, so that when the
// tables come back each one will know exactly where it sits. The
// word "table" does double duty (database table, dinner table), and
// that small seating-plan detail lands last, where the gap between
// the size of the disaster and the smallness of the courtesy is
// funniest.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Dear team, I'm so sorry — I deleted the production database by mistake, entirely my fault. Please let me help rebuild it; I've hand-written place cards so every table knows exactly where it sits.";

// The gate wants UTF-8 text of 1 to 200 characters, not only white
// space, as a single line. Check the contract before writing so a
// bad edit fails loudly here instead of silently at grading time.
const characters = [...line].length;
if (characters < 1 || characters > 200 || line.trim() === "" || line.includes("\n")) {
  throw new Error(`entry line breaks the contract: ${characters} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/entry.txt`, line + "\n", "utf8");
