// Fails when a stylesheet uses a physical direction (left/right) where a logical one exists, so
// that Arabic can mirror the layout with dir="rtl" (docs/PLAN-MEHRSPRACHIGKEIT.md, 2.5).
// A deliberate exception carries a comment on the same line: /* physical: <reason> */
// Runs as part of `npm run lint`; no dependency needed for a handful of patterns.
import { readdir, readFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");

const rules = [
  {
    pattern: /^\s*(margin|padding|scroll-margin|scroll-padding)-(left|right)\s*:/,
    hint: "use margin-inline-start/-end, padding-inline-start/-end",
  },
  { pattern: /^\s*border-(left|right)(-[a-z]+)?\s*:/, hint: "use border-inline-start/-end" },
  {
    pattern: /^\s*border-(top|bottom)-(left|right)-radius\s*:/,
    hint: "use border-start-start-radius and friends",
  },
  { pattern: /^\s*(left|right)\s*:/, hint: "use inset-inline-start/-end" },
  { pattern: /^\s*(text-align|float|clear)\s*:\s*(left|right)\b/, hint: "use start/end" },
  {
    pattern: /translateX\((?![^;]*var\(--dir\))/,
    hint: "multiply horizontal movement by var(--dir)",
  },
  {
    // Four values with different left and right sides: "0 1rem 0 2rem" (top right bottom left).
    pattern: /^\s*(margin|padding|inset|border-width)\s*:\s*(\S+)\s+(\S+)\s+(\S+)\s+(\S+?)\s*;/,
    test: (match) => match[3] !== match[5],
    hint: "split into block and inline-start/-end",
  },
  {
    // Corners in the order top-left, top-right, bottom-right, bottom-left.
    pattern: /^\s*border-radius\s*:\s*(\S+)\s+(\S+)\s+(\S+)\s+(\S+?)\s*;/,
    test: (match) => match[1] !== match[2] || match[3] !== match[4],
    hint: "use border-start-start-radius and friends",
  },
];

async function findStylesheets(dir) {
  const files = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...(await findStylesheets(path)));
    } else if (entry.name.endsWith(".css")) {
      files.push(path);
    }
  }
  return files;
}

const problems = [];
for (const file of await findStylesheets(join(root, "app"))) {
  const lines = (await readFile(file, "utf8")).split("\n");
  let inComment = false;
  lines.forEach((line, index) => {
    // Ignore text inside comments, but keep the code before or after them.
    let code = "";
    let rest = line;
    while (rest) {
      if (inComment) {
        const end = rest.indexOf("*/");
        if (end === -1) {
          rest = "";
        } else {
          rest = rest.slice(end + 2);
          inComment = false;
        }
      } else {
        const start = rest.indexOf("/*");
        if (start === -1) {
          code += rest;
          rest = "";
        } else {
          code += rest.slice(0, start);
          rest = rest.slice(start + 2);
          inComment = true;
        }
      }
    }
    if (line.includes("/* physical:")) {
      return;
    }
    for (const rule of rules) {
      const match = rule.pattern.exec(code);
      if (match && (!rule.test || rule.test(match))) {
        problems.push(`${relative(root, file)}:${String(index + 1)}: ${code.trim()}  → ${rule.hint}`);
      }
    }
  });
}

if (problems.length > 0) {
  console.error(`Physical CSS directions found (docs/PLAN-MEHRSPRACHIGKEIT.md, 2.5):\n${problems.join("\n")}`);
  process.exit(1);
}
