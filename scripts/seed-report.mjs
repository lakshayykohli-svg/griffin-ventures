import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join(process.cwd(), "src", "data");
const warnOnly = process.argv.includes("--warn");

const tsFiles = fs
  .readdirSync(DATA_DIR)
  .filter((name) => name.endsWith(".ts"))
  .sort();

const items = [];

for (const file of tsFiles) {
  const fullPath = path.join(DATA_DIR, file);
  const content = fs.readFileSync(fullPath, "utf8");
  const lines = content.split(/\r?\n/);

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (/^\s*seed\s*:\s*true\b/.test(line)) {
      // Look backward up to the nearest opening brace `{` at the same or outer level
      let start = i;
      while (start > 0 && !/^\s*\{/.test(lines[start]) && !/^\s*export const /.test(lines[start])) {
        start -= 1;
      }
      const block = lines.slice(start, Math.min(lines.length, i + 5)).join("\n");
      const idMatch = block.match(/id\s*:\s*["']([^"']+)["']/);
      const labelMatch =
        block.match(/name\s*:\s*["']([^"']+)["']/) ||
        block.match(/title\s*:\s*["']([^"']+)["']/) ||
        block.match(/attribution\s*:\s*["']([^"']+)["']/) ||
        block.match(/label\s*:\s*["']([^"']+)["']/) ||
        block.match(/heading\s*:\s*["']([^"']+)["']/) ||
        block.match(/description\s*:\s*["']([^"']+)["']/);
      const sourceMatch = block.match(/source\s*:\s*["']([^"']+)["']/);

      items.push({
        file: `src/data/${file}`,
        line: i + 1,
        id: idMatch?.[1] ?? `line-${i + 1}`,
        label: labelMatch?.[1] ?? idMatch?.[1] ?? "Seed record",
        source: sourceMatch?.[1] ?? "Unspecified source",
      });
    }
  }
}

console.log(`\n=== Griffin Ventures Seed / Placeholder Content Audit ===`);
console.log(`Total seed/placeholder items found: ${items.length}\n`);

for (const item of items) {
  console.log(`- [${item.file}:${item.line}] (${item.id}) ${item.label} — ${item.source}`);
}

if (warnOnly && items.length > 0) {
  console.warn(
    `\nWARNING: ${items.length} seed/placeholder item(s) exist in /src/data. Replace before public launch.`
  );
}
console.log("");
