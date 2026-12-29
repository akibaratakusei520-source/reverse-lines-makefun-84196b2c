// Reverse the lines of a file, byte for byte.
// Only LF (0x0A) ends a line; every other byte belongs to its line.
// Reads the sole file in /input, writes /output/<id>.out.
import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const inputDir = "/input";
const outputDir = "/output";
const files = readdirSync(inputDir).filter((f) => f.endsWith(".in"));
if (files.length === 0) throw new Error("no input file");
const name = files[0];
const id = name.slice(0, -3);
const data: Buffer = readFileSync(`${inputDir}/${name}`);

function reversedLines(buf: Buffer): Buffer {
  if (buf.length === 0) return Buffer.alloc(0);
  const lines: Buffer[] = [];
  let start = 0;
  for (let i = 0; i < buf.length; i++) {
    if (buf[i] === 0x0a) {
      lines.push(buf.subarray(start, i));
      start = i + 1;
    }
  }
  // A trailing LF ends the last line; no empty line follows it.
  // A final line without LF is still a line.
  if (start < buf.length) lines.push(buf.subarray(start));
  lines.reverse();
  const lf = Buffer.from([0x0a]);
  const parts: Buffer[] = [];
  for (const line of lines) {
    parts.push(line, lf);
  }
  return Buffer.concat(parts);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(`${outputDir}/${id}.out`, reversedLines(data));
