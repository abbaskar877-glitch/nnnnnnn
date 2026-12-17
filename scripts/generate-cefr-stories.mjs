import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { STORIES_A1 } from "./stories/a1.mjs";
import { STORIES_A2 } from "./stories/a2.mjs";
import { STORIES_B1 } from "./stories/b1.mjs";
import { STORIES_B2 } from "./stories/b2.mjs";
import { STORIES_C1 } from "./stories/c1.mjs";
import { STORIES_C2 } from "./stories/c2.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT_DIR = path.join(__dirname, "..");
const STORIES_PATH = path.join(ROOT_DIR, "data", "stories-full.json");
const LANG_CACHE_DIR = path.join(ROOT_DIR, "data", "lang-cache");

const KEEP_GENUINE_IDS = new Set([
  "0052",
  "0072",
  "0262",
  "1001",
  "1021",
  "1042",
]);

function countWords(text) {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function buildStoryEntry(item) {
  const enLines = item.parts.map(([en]) => en.trim());
  const arLines = item.parts.map(([, ar]) => ar.trim());
  const wordCount = enLines.reduce((sum, l) => sum + countWords(l), 0);
  const arWordCount = arLines.reduce((sum, l) => sum + countWords(l), 0);

  return {
    summary: {
      id: item.id,
      level: item.level,
      title: item.title,
      arabicTitle: item.arabicTitle,
      wordCount,
      parts: enLines.length,
    },
    full: {
      id: item.id,
      level: item.level,
      version: {
        title: item.title,
        lines: enLines,
        pron: enLines.map(() => ""),
        wordCount,
        author: "فريق تحرير نيرفا",
        translator: "فريق تحرير نيرفا",
        illustrator: "",
        license: "Original",
        source: "nearfa-original-library",
      },
      arabic: {
        title: item.arabicTitle,
        lines: arLines,
        pron: arLines.map(() => ""),
        wordCount: arWordCount,
        author: "فريق تحرير نيرفا",
        translator: "فريق تحرير نيرفا",
        illustrator: "",
        license: "Original",
        source: "nearfa-original-library",
      },
    },
  };
}

function purgeStaleLangStoryCaches() {
  if (!fs.existsSync(LANG_CACHE_DIR)) return;
  for (const entry of fs.readdirSync(LANG_CACHE_DIR, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const langDir = path.join(LANG_CACHE_DIR, entry.name);
    const titlesFile = path.join(langDir, "story-titles.json");
    const storiesSubdir = path.join(langDir, "stories");
    if (fs.existsSync(titlesFile)) fs.rmSync(titlesFile, { force: true });
    if (fs.existsSync(storiesSubdir)) fs.rmSync(storiesSubdir, { recursive: true, force: true });
  }
}

function main() {
  const existing = JSON.parse(fs.readFileSync(STORIES_PATH, "utf8"));
  const keptList = existing.list.filter((s) => KEEP_GENUINE_IDS.has(s.id));
  const keptStories = existing.stories.filter((s) => KEEP_GENUINE_IDS.has(s.id));

  const handcrafted = [
    ...STORIES_A1,
    ...STORIES_A2,
    ...STORIES_B1,
    ...STORIES_B2,
    ...STORIES_C1,
    ...STORIES_C2,
  ];

  const builtSummaries = [];
  const builtFulls = [];
  for (const item of handcrafted) {
    const { summary, full } = buildStoryEntry(item);
    builtSummaries.push(summary);
    builtFulls.push(full);
  }

  const allSummaries = [...keptList, ...builtSummaries].sort(
    (a, b) => a.level - b.level || Number(a.id) - Number(b.id),
  );
  const fullById = new Map([...keptStories, ...builtFulls].map((s) => [s.id, s]));
  const allFulls = allSummaries.map((s) => fullById.get(s.id));

  // Strict uniqueness audit
  const seenIds = new Set();
  const seenTitles = new Set();
  const seenOpenings = new Set();
  const seenParagraphs = new Set();

  for (const full of allFulls) {
    if (seenIds.has(full.id)) throw new Error(`Duplicate ID: ${full.id}`);
    seenIds.add(full.id);

    const tKey = full.version.title.toLowerCase();
    if (seenTitles.has(tKey)) throw new Error(`Duplicate title: ${full.version.title}`);
    seenTitles.add(tKey);

    const openKey = full.version.lines[0].slice(0, 45).toLowerCase();
    if (seenOpenings.has(openKey)) {
      throw new Error(`Duplicate opening in ${full.id} (${full.version.title}): ${openKey}`);
    }
    seenOpenings.add(openKey);

    for (const para of full.version.lines) {
      const norm = para.toLowerCase().replace(/\s+/g, " ").trim();
      if (seenParagraphs.has(norm)) {
        throw new Error(`Duplicate paragraph in ${full.id}: ${norm.slice(0, 80)}`);
      }
      seenParagraphs.add(norm);
    }
  }

  fs.writeFileSync(
    STORIES_PATH,
    JSON.stringify({ list: allSummaries, stories: allFulls }),
    "utf8",
  );
  purgeStaleLangStoryCaches();

  const byLevel = {};
  for (const s of allSummaries) byLevel[s.level] = (byLevel[s.level] || 0) + 1;
  console.log(`Generated ${allSummaries.length} 100%-unique stories! Counts by level:`, byLevel);
  console.log(`Unique openings: ${seenOpenings.size}/${allFulls.length}, unique paragraphs: ${seenParagraphs.size}`);
}

main();
