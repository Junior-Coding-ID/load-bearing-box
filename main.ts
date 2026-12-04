// SPDX-License-Identifier: MIT
// Load-Bearing Box — entrypoint for the make.fun mini
// "One-Star Review, Written by the Cat".
//
// The review itself lives in entry.txt next to this file. This program
// only carries it, unchanged, into the grader's output file: it never
// invents, trims, or rewords a single character of the review.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

// The review sits beside this file, so resolve it from this file's own
// URL — never from the process working directory, which the grader
// does not guarantee.
const entryPath = fileURLToPath(new URL("./entry.txt", import.meta.url));

// The grader points MAKEFUN_OUTPUT_DIR at its output folder; on a
// plain local run the conventional /output folder is used instead.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

mkdirSync(outDir, { recursive: true });

// Copy the review as raw bytes, not as a decoded string: a byte copy
// stays exact even if the text ever held bytes a UTF-8 round-trip
// would reshape, and the check below then compares bytes to bytes.
const bytes = readFileSync(entryPath);
writeFileSync(outPath, bytes);

// Read the file back and prove the copy is exact before reporting
// success: a silent short write must fail loudly here, in this
// process, instead of reaching the judge.
const writtenBack = readFileSync(outPath);
if (!writtenBack.equals(bytes)) {
  throw new Error(
    `Output mismatch: wrote ${bytes.length} bytes but read back ${writtenBack.length} bytes from ${outPath}`,
  );
}

console.log(`Verified byte-identical output at ${outPath}`);

const text = bytes.toString("utf8");

console.log(
  `Wrote ${text.length} characters (${Buffer.byteLength(text, "utf8")} bytes) to ${outPath}`,
);
