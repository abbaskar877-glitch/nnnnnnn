import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { primary4Resources, primary5Resources } from "./school-resources/primary45.mjs";
import { primary6Resources } from "./school-resources/primary6.mjs";
import { inter1Resources, inter2Resources } from "./school-resources/inter12.mjs";
import { inter3Resources } from "./school-resources/inter3.mjs";
import { prep4Resources, prep5Resources } from "./school-resources/prep45.mjs";
import { prep6Resources } from "./school-resources/prep6.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CURRICULUM_PATH = path.join(__dirname, "..", "data", "school-curriculum.json");
const OUT_DIR = path.join(__dirname, "..", "data", "school-resources");

const BANNED_SIXTH_PREP_TERMS = [
  "zaid tariq",
  "زيد طارق",
  "katherine mansfield",
  "كاثرين مانسفيلد",
  "mohammed khudhair",
  "محمد خضير",
  "the canary",
  "الكناري",
  "the swing",
  "الأرجوحة",
];

const ALL_RESOURCES = [
  primary4Resources,
  primary5Resources,
  primary6Resources,
  inter1Resources,
  inter2Resources,
  inter3Resources,
  prep4Resources,
  prep5Resources,
  prep6Resources,
];

const curriculum = JSON.parse(fs.readFileSync(CURRICULUM_PATH, "utf8"));
const gradeMap = new Map(curriculum.grades.map((g) => [g.id, g]));

fs.mkdirSync(OUT_DIR, { recursive: true });

const errors = [];
const warnings = [];
const summary = {};

for (const res of ALL_RESOURCES) {
  const grade = gradeMap.get(res.gradeId);
  if (!grade) {
    errors.push(`Grade not found in school-curriculum.json: ${res.gradeId}`);
    continue;
  }

  const lessonSet = new Set();
  for (const unit of grade.units) {
    for (const lesson of unit.lessons) {
      lessonSet.add(lesson.id);
    }
  }

  // Validate sixth-preparatory banned terms
  if (res.gradeId === "sixth-preparatory") {
    const serialized = JSON.stringify(res).toLowerCase();
    for (const term of BANNED_SIXTH_PREP_TERMS) {
      if (serialized.includes(term.toLowerCase())) {
        errors.push(`Banned legacy term "${term}" found in sixth-preparatory resources!`);
      }
    }
  }

  for (const essay of res.essays) {
    if (!essay.paragraphs?.length) {
      errors.push(`Essay ${essay.id} has no paragraphs`);
    }
    if (essay.lessonId && !lessonSet.has(essay.lessonId)) {
      warnings.push(`Essay ${essay.id} (${res.gradeId}) references missing lessonId: ${essay.lessonId}`);
    }
  }

  for (const ps of res.passagesAndStories) {
    if (!ps.paragraphs?.length) {
      errors.push(`Passage/Story ${ps.id} has no paragraphs`);
    }
    if (!ps.bookletQAs || ps.bookletQAs.length < 20) {
      errors.push(
        `Passage/Story ${ps.id} (${res.gradeId}) has only ${ps.bookletQAs?.length ?? 0} bookletQAs (minimum 20 required)`,
      );
    }
    if (ps.lessonId && !lessonSet.has(ps.lessonId)) {
      warnings.push(`Passage/Story ${ps.id} (${res.gradeId}) references missing lessonId: ${ps.lessonId}`);
    }
  }

  for (const abUnit of res.activityUnits) {
    if (!abUnit.exercises?.length) {
      errors.push(`Activity unit ${abUnit.id} (${res.gradeId}) has no exercises`);
    }
  }

  const outFile = path.join(OUT_DIR, `${res.gradeId}.json`);
  fs.writeFileSync(outFile, JSON.stringify(res, null, 2), "utf8");

  const totalBookletQAs = res.passagesAndStories.reduce((s, p) => s + p.bookletQAs.length, 0);
  const totalActivityItems = res.activityUnits.reduce(
    (s, u) => s + u.exercises.reduce((es, ex) => es + ex.items.length, 0),
    0,
  );

  summary[res.gradeId] = {
    gradeId: res.gradeId,
    essayCount: res.essays.length,
    passageStoryCount: res.passagesAndStories.length,
    totalBookletQAs,
    activityUnitCount: res.activityUnits.length,
    totalActivityItems,
    essayIds: res.essays.map((e) => e.id),
    passageStoryIds: res.passagesAndStories.map((p) => p.id),
    activityUnitIds: res.activityUnits.map((a) => a.id),
  };

  console.log(
    `[OK] ${res.gradeId}: ${res.essays.length} essays, ${res.passagesAndStories.length} passages/stories (${totalBookletQAs} QAs), ${res.activityUnits.length} activity units (${totalActivityItems} items)`,
  );
}

fs.writeFileSync(path.join(OUT_DIR, "summary.json"), JSON.stringify(summary, null, 2), "utf8");

if (warnings.length > 0) {
  console.warn("\nWARNINGS:");
  warnings.forEach((w) => console.warn("  -", w));
}

if (errors.length > 0) {
  console.error("\nERRORS:");
  errors.forEach((e) => console.error("  -", e));
  process.exit(1);
}

console.log("\nAll school resources built and validated cleanly.");
