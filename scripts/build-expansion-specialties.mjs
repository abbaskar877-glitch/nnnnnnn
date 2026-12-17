import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EXPANSION_SPECS_A } from "./specialties-expansion-a.mjs";
import { EXPANSION_SPECS_B } from "./specialties-expansion-b.mjs";
import { EXPANSION_MATH_PHYSICS } from "./specialties-math-physics.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SPECIALTIES_DIR = path.join(__dirname, "..", "data", "specialties");
const SERVER_CATALOG_PATH = path.join(__dirname, "..", "server", "specialtiesExpansionCatalog.json");
const TARGET_COUNT = 5000;

function main() {
  fs.mkdirSync(SPECIALTIES_DIR, { recursive: true });
  const ALL_NEW = [...EXPANSION_SPECS_A, ...EXPANSION_SPECS_B, ...EXPANSION_MATH_PHYSICS];
  const newIds = new Set(ALL_NEW.map((s) => s.id));

  // Remove any previously written huge expanded JSONs so disk stays light & fast
  let removedCount = 0;
  for (const id of newIds) {
    const filePath = path.join(SPECIALTIES_DIR, `${id}.json`);
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
      removedCount++;
    }
  }

  // Write compact catalog (~300 KB) for server-side on-demand expansion
  const catalog = ALL_NEW.map((spec) => ({
    meta: {
      id: spec.id,
      domain: spec.domain,
      nameAr: spec.nameAr,
      nameEn: spec.nameEn,
      taglineAr: spec.taglineAr,
      categories: spec.categories,
      wordCount: TARGET_COUNT,
      sentenceCount: TARGET_COUNT,
      totalCount: TARGET_COUNT * 2,
    },
    terms: spec.terms,
    directSentences: spec.directSentences,
  }));

  fs.writeFileSync(SERVER_CATALOG_PATH, JSON.stringify(catalog));

  // Merge with existing index.json cleanly ordered by domain
  const existingIndex = JSON.parse(
    fs.readFileSync(path.join(SPECIALTIES_DIR, "index.json"), "utf8"),
  );
  const byId = new Map();
  for (const item of existingIndex) byId.set(item.id, item);
  for (const entry of catalog) byId.set(entry.meta.id, entry.meta);

  const domainOrder = ["medical", "engineering", "tech", "business", "sciences"];
  const ordered = [];
  for (const d of domainOrder) {
    for (const item of byId.values()) {
      if ((item.domain || "medical") === d) {
        ordered.push(item);
      }
    }
  }

  fs.writeFileSync(
    path.join(SPECIALTIES_DIR, "index.json"),
    JSON.stringify(ordered, null, 2),
  );

  const counts = {};
  for (const item of ordered) {
    counts[item.domain] = (counts[item.domain] || 0) + 1;
  }
  console.log(
    `Compact catalog saved (${(fs.statSync(SERVER_CATALOG_PATH).size / 1024).toFixed(1)} KB). Removed ${removedCount} heavy files.`,
  );
  console.log(`Total specialties in index.json: ${ordered.length}`, counts);
}

main();
