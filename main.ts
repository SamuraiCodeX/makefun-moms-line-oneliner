// Your Mom's Most Repeated Line (make.fun bounty
// u-jackxyz72-your-mom-s-most-repeated-line-a870f5c7).
//
// The entry is one line: the sentence your mom has repeated ten thousand
// times, word for word the way she says it. This program writes that line
// to /output/entry.txt. Standard library only, deterministic, no network,
// no wall clock, no randomness. Gate: 1-200 characters;
// this line is 118 characters. Authenticity comes from the exact detail
// only this family would know (nasi di meja, lauk di kulkas), not from
// a generic line about moms being caring.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Udah makan belum? Nasinya udah di meja, lauknya di kulkas — taruh dulu HP-nya, jangan main terus, nanti matanya rusak!";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
