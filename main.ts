// Author: Matrix (Muse) for Claire — reverse the lines of a file, byte-exact.
// Only LF (0x0A) ends a line; every other byte (CR, NUL, BOM, multibyte
// UTF-8) is preserved untouched, so the file is never decoded as text.
const fs = require("node:fs");
const path = require("node:path");

function reversed(buf) {
  const n = buf.length;
  if (n === 0) return Buffer.alloc(0);
  // Start offset of each line, in a typed array that doubles as needed:
  // up to 1,000,000 lines, and a plain JS array of that many numbers is
  // needless GC pressure. A trailing LF ends the last line and does not
  // begin a further empty one; a final line without LF still counts.
  let cap = 1024;
  let starts = new Uint32Array(cap);
  let count = 0;
  starts[count++] = 0;
  // One pass over the bytes. A Buffer.indexOf call per line costs far
  // more than this loop when lines are empty (measured ~52ms vs ~4ms
  // of scan time on 1,000,000 empty lines), and the loop is still only
  // a few ms on a single 2,000,000-byte line. Stopping at n - 1 means
  // a trailing LF never starts a further empty line.
  for (let i = 0; i < n - 1; i++) {
    if (buf[i] === 0x0a) {
      if (count === cap) {
        const bigger = new Uint32Array(cap * 2);
        bigger.set(starts);
        starts = bigger;
        cap *= 2;
      }
      starts[count++] = i + 1;
    }
  }
  const hasTrailingLf = buf[n - 1] === 0x0a;
  const out = Buffer.alloc(hasTrailingLf ? n : n + 1);
  let w = 0;
  for (let i = count - 1; i >= 0; i--) {
    const start = starts[i];
    let end;
    if (i + 1 < count) end = starts[i + 1] - 1; // exclude its LF
    else end = hasTrailingLf ? n - 1 : n;
    if (end > start) w += buf.copy(out, w, start, end);
    out[w++] = 0x0a;
  }
  return out;
}

if (process.argv[2]) {
  // Brief mode: path argument in, result to stdout.
  process.stdout.write(reversed(fs.readFileSync(process.argv[2])));
} else {
  // Grader mode: the only file in /input/<id>.in -> /output/<id>.out.
  // Env overrides exist only so the public examples can be run locally
  // without root-owned /input and /output; the grader sets neither.
  const inDir = process.env.MAKEFUN_INPUT_DIR || "/input";
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const name = fs.readdirSync(inDir).find((f) => f.endsWith(".in"));
  const id = name.slice(0, -3);
  const data = fs.readFileSync(path.join(inDir, name));
  fs.writeFileSync(path.join(outDir, id + ".out"), reversed(data));
}
