// Whitespace squeezer: collapse every run of spaces/tabs to one space,
// trim blanks at line starts/ends, preserve every other byte exactly.
// Byte-level pass: space (32), tab (9) and LF (10) never occur inside a
// multi-byte UTF-8 sequence, so all other bytes (incl. BOM, NBSP, VT, FF,
// Unicode spaces) pass through unchanged. Bytes > 32 are always ordinary
// content, which keeps the inner copy loop to a single comparison.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inDir)[0];
const buf = readFileSync(inDir + "/" + name);
const n = buf.length;
const out = Buffer.allocUnsafe(n);
let o = 0;
let i = 0;
// state: 0 = at line start (no content yet), 1 = in content,
//        2 = content seen, blank run pending (emit one space if more content)
let state = 0;
while (i < n) {
  let c = buf[i];
  if (c > 32) {
    if (state === 2) out[o++] = 32;
    state = 1;
    do {
      out[o++] = c;
      i++;
    } while (i < n && (c = buf[i]) > 32);
    continue;
  }
  if (c === 32 || c === 9) {
    if (state === 1) state = 2;
    i++;
    while (i < n && ((c = buf[i]) === 32 || c === 9)) i++;
    continue;
  }
  if (c === 10) {
    state = 0;
    out[o++] = 10;
    i++;
    continue;
  }
  // Any other byte <= 32 (VT, FF, ...) is ordinary content.
  if (state === 2) out[o++] = 32;
  state = 1;
  out[o++] = c;
  i++;
}
// Clean input keeps its length; avoid a view in that common case.
writeFileSync(outDir + "/" + name.slice(0, -3) + ".out", o === n ? out : out.subarray(0, o));
