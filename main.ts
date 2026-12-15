// The Fridge Texts at 3AM — one line: the text a fridge sends its
// owner at 3am.
//
// Brief checklist (judge order): (1) a text from the fridge to the
// person it belongs to at 3am — loses to any fridge message sent at
// 3am if it is not; (2) funny, a real laugh; (3) relatable — the
// reader recognises their own kitchen after midnight; (4) fresh, not
// the obvious angle; (5) tight, no explaining itself. Voice: dry,
// slightly needy, oddly observant. Gate: /output/entry.txt is UTF-8,
// 1-160 characters, not only white space.
//
// Machine (chosen before writing): the fridge as accomplice turning
// blackmailer. Field titles scanned blind (246 submissions): the
// brief title itself x54 (22.0%), and the saturated motifs are
// cheese (18 titles), visit counts (19), "u up" (14), the light
// (12), leftovers (9) and raccoon (9) — so no cheese, no visit
// count, no light, no raccoon. Chocolate, peas, square and shelf
// each appear in 0 titles. The observation only this fridge knows
// is the hiding place plus the shrinking inventory (sixth night,
// three squares left — derived numbers, not decoration); the needy
// request is one square on its top shelf; the last clause reverses
// the relationship — silent storage sets terms, and the chocolate
// moves in front of the peas tomorrow.
//
// Draft history: v1 ended "...leave one for me and i'll keep not
// seeing it" — soft, and a fridge asking to eat chocolate muddied
// the need. v2 moved the square onto "my top shelf" (territorial,
// slightly needy) and replaced the promise with a threat: tomorrow
// the chocolate sits in front of the peas. v3 tightened "you're down
// to" into the bare inventory "three squares left:", made the
// request an instruction ("leave one"), and changed "sits" to
// "lives" so the threat lands dry instead of staged.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "sixth night hiding the chocolate behind the peas. three squares left: leave one on my top shelf, or tomorrow it lives in front of the peas.";

// Self-check the gate before writing anything.
const chars = [...line].length;
if (chars < 1 || chars > 160) throw new Error(`gate: ${chars} chars`);
if (!line.trim()) throw new Error("gate: only white space");
if (line.includes("\n")) throw new Error("gate: not a single line");
if (/https?:\/\//i.test(line)) throw new Error("gate: link in line");

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");

// Read back and verify byte-for-byte.
const written = readFileSync(outPath);
if (!written.equals(Buffer.from(line, "utf8"))) {
  throw new Error("verify: entry.txt does not match the line");
}
console.log(`wrote ${chars} chars to ${outPath}`);
