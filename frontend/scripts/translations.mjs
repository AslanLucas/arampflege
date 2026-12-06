// Translation tables for native-speaker review (docs/PLAN-MEHRSPRACHIGKEIT.md, section 3).
//
//   npm run i18n:export -- en [file.csv]   writes key | German | translation | comment
//   npm run i18n:import -- en file.csv     takes the reviewed translations back
//
// The table opens in Excel or LibreOffice (semicolons, UTF-8 with BOM). The import checks every
// changed text: the placeholders in braces ({phone}) must stay, German terms ({de:Pflegegrad})
// must stay well-formed. Texts it can find in app/i18n/<locale>/ are replaced there; the others
// are listed for manual transfer. Comments from the review are printed. No dependency: Vite,
// which the project already uses, loads the TypeScript dictionaries.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { runnerImport } from "vite";

const i18nDir = resolve(import.meta.dirname, "../app/i18n");
const header = ["Schlüssel", "Deutsch", "Übersetzung", "Kommentar"];

/** Values that are identifiers, not text (as in app/i18n/translations.test.ts). */
const identityKeys = new Set(["to", "icon", "slug", "src"]);
const isIdentity = (key, value) => identityKeys.has(key) || (key === "value" && /^[a-z0-9-]+$/.test(value));

async function loadDictionary(locale) {
  const { module } = await runnerImport(join(i18nDir, locale, "index.ts"), { configFile: false });
  const dictionary = module[locale];
  if (!dictionary) {
    throw new Error(`No dictionary "${locale}" in app/i18n/${locale}/index.ts`);
  }
  return dictionary;
}

/** Flattens a dictionary into "path → text". List items are named by their slug where they have one. */
function flatten(value, path = "", entries = new Map(), key = "") {
  if (Array.isArray(value)) {
    value.forEach((item, index) => {
      const name = item && typeof item === "object" && typeof item.slug === "string" ? item.slug : String(index);
      flatten(item, `${path}.${name}`, entries, key);
    });
  } else if (value && typeof value === "object") {
    for (const [childKey, child] of Object.entries(value)) {
      flatten(child, path ? `${path}.${childKey}` : childKey, entries, childKey);
    }
  } else if (typeof value === "string" && !isIdentity(key, value)) {
    entries.set(path, value);
  }
  return entries;
}

const plain = (text) => text.replace(/\{de:([^}]+)\}/g, "$1");
const placeholders = (text) => [...plain(text).matchAll(/\{(\w+)\}/g)].map((match) => match[1]).sort().join(", ");

function problemsOf(german, translation) {
  const problems = [];
  if (placeholders(german) !== placeholders(translation)) {
    problems.push(`Platzhalter müssen bleiben: {${placeholders(german) || "keine"}}, gefunden: {${placeholders(translation) || "keine"}}`);
  }
  if (/\{de:[^}]*\{|\{de:\}/.test(translation) || (translation.match(/\{de:/g) ?? []).length !== (translation.match(/\{de:[^}]+\}/g) ?? []).length) {
    problems.push("Deutscher Fachbegriff falsch markiert, Form: {de:Begriff}");
  }
  if (translation.trim() === "" && german.trim() !== "") {
    problems.push("Übersetzung ist leer");
  }
  return problems;
}

// CSV with semicolons, as Excel and LibreOffice open it with German settings.
const csvField = (value) => (/[";,\n\r]/.test(value) ? `"${value.replaceAll('"', '""')}"` : value);
const toCsv = (rows) => `\uFEFF${rows.map((row) => row.map(csvField).join(";")).join("\r\n")}\r\n`;

function parseCsv(text) {
  const rows = [];
  let row = [];
  let field = "";
  let quoted = false;
  const source = text.replace(/^\uFEFF/, "");
  // Some spreadsheet programs save with commas instead; the header line tells which.
  const delimiter = (source.split(/\r?\n/, 1)[0] ?? "").includes(";") ? ";" : ",";
  for (let index = 0; index < source.length; index++) {
    const char = source[index];
    if (quoted) {
      if (char === '"' && source[index + 1] === '"') {
        field += '"';
        index++;
      } else if (char === '"') {
        quoted = false;
      } else {
        field += char;
      }
    } else if (char === '"') {
      quoted = true;
    } else if (char === delimiter) {
      row.push(field);
      field = "";
    } else if (char === "\n" || char === "\r") {
      if (char === "\r" && source[index + 1] === "\n") {
        index++;
      }
      row.push(field);
      rows.push(row);
      row = [];
      field = "";
    } else {
      field += char;
    }
  }
  if (field !== "" || row.length > 0) {
    row.push(field);
    rows.push(row);
  }
  return rows.filter((cells) => cells.some((cell) => cell !== ""));
}

/** How a text is written in the dictionary sources: a double-quoted string with \u00a0 escaped. */
const sourceLiteral = (text) => JSON.stringify(text).replaceAll("\u00a0", "\\u00a0");

async function exportTable(locale, file = `uebersetzung-${locale}.csv`) {
  const german = flatten(await loadDictionary("de"));
  const translated = flatten(await loadDictionary(locale));
  const rows = [header];
  for (const [path, text] of german) {
    const translation = translated.get(path) ?? "";
    if (text === "" && translation === "") {
      continue;
    }
    rows.push([path, text, translation, ""]);
  }
  await writeFile(file, toCsv(rows));
  console.log(`${String(rows.length - 1)} Texte nach ${file} geschrieben.`);
}

async function importTable(locale, file) {
  if (!file) {
    throw new Error("Bitte die CSV-Datei angeben: npm run i18n:import -- <sprache> <datei.csv>");
  }
  const german = flatten(await loadDictionary("de"));
  const translated = flatten(await loadDictionary(locale));
  const [, ...rows] = parseCsv(await readFile(file, "utf8"));

  const sourceDir = join(i18nDir, locale);
  const sourceFiles = new Map();
  for (const name of await readdir(sourceDir)) {
    if (name.endsWith(".ts") && !name.endsWith(".test.ts")) {
      sourceFiles.set(name, await readFile(join(sourceDir, name), "utf8"));
    }
  }

  const errors = [];
  const warnings = [];
  const manual = [];
  const comments = [];
  let applied = 0;

  for (const [path = "", reviewedGerman = "", translation = "", comment = ""] of rows) {
    if (comment.trim()) {
      comments.push(`${path}: ${comment.trim()}`);
    }
    const currentGerman = german.get(path);
    const current = translated.get(path);
    if (currentGerman === undefined || current === undefined) {
      errors.push(`${path}: Schlüssel gibt es nicht (mehr)`);
      continue;
    }
    if (reviewedGerman !== currentGerman) {
      warnings.push(`${path}: Der deutsche Text hat sich seit dem Export geändert, Übersetzung bitte prüfen`);
    }
    if (translation === current) {
      continue;
    }
    const problems = problemsOf(currentGerman, translation);
    if (problems.length > 0) {
      errors.push(...problems.map((problem) => `${path}: ${problem}`));
      continue;
    }
    // Replace the old text where it is written exactly once as a plain string literal.
    const literal = sourceLiteral(current);
    const hits = [...sourceFiles].filter(([, content]) => content.split(literal).length === 2);
    const total = [...sourceFiles.values()].reduce((sum, content) => sum + content.split(literal).length - 1, 0);
    if (hits.length === 1 && total === 1) {
      const [name, content] = hits[0];
      sourceFiles.set(name, content.replace(literal, () => sourceLiteral(translation)));
      applied++;
    } else {
      manual.push(`${path}\n    neu: ${translation}`);
    }
  }

  if (errors.length > 0) {
    console.error(`Nicht übernommen, ${String(errors.length)} Fehler:\n  ${errors.join("\n  ")}`);
    process.exitCode = 1;
    return;
  }
  for (const [name, content] of sourceFiles) {
    await writeFile(join(sourceDir, name), content);
  }
  console.log(`${String(applied)} Übersetzungen in app/i18n/${locale}/ übernommen.`);
  if (manual.length > 0) {
    console.log(`\nBitte von Hand übernehmen (Text mit Variablen oder mehrfach vorhanden):\n  ${manual.join("\n  ")}`);
  }
  if (warnings.length > 0) {
    console.log(`\nHinweise:\n  ${warnings.join("\n  ")}`);
  }
  if (comments.length > 0) {
    console.log(`\nKommentare aus der Prüfung:\n  ${comments.join("\n  ")}`);
  }
  console.log("\nDanach: npm test (prüft Platzhalter und Listen gegen Deutsch) und die Seiten ansehen.");
}

const [command, locale, file] = process.argv.slice(2);
if (!locale || locale === "de" || !["export", "import"].includes(command ?? "")) {
  console.error("Aufruf: npm run i18n:export -- <sprache> [datei.csv]  |  npm run i18n:import -- <sprache> <datei.csv>");
  process.exit(1);
}
await (command === "export" ? exportTable(locale, file) : importTable(locale, file));
