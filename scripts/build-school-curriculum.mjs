import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { primary45Grades } from "./school/grade-primary-4-5.mjs";
import { primary6Grade } from "./school/grade-primary-6.mjs";
import { intermediate12Grades } from "./school/grade-inter-1-2.mjs";
import { intermediate3Grade } from "./school/grade-inter-3.mjs";
import { preparatory45Grades } from "./school/grade-prep-4-5.mjs";
import { preparatory6Grade } from "./school/grade-prep-6.mjs";
import { grammarAZGrades } from "./school/grammar-az.mjs";
import { extraQuestionsPrep } from "./school/extra-questions-prep.mjs";
import { extraQuestionsInter } from "./school/extra-questions-inter.mjs";
import { extraQuestionsPrimaryAZ } from "./school/extra-questions-primary-az.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_PATH = path.join(__dirname, "..", "data", "school-curriculum.json");

const HAS_ARABIC_RE = /[\u0600-\u06FF]/;
const HAS_LATIN_RE = /[A-Za-z]/;

function findSafeColonSplit(text) {
  for (let i = 0; i < text.length; i++) {
    if (text[i] === ":") {
      const prev = text[i - 1] ?? "";
      const next = text[i + 1] ?? "";
      if (/\d/.test(prev) && /\d/.test(next)) continue;
      if (i > 1) return i;
    }
  }
  return -1;
}

/**
 * Splits a mixed line cleanly ONLY at safe structural boundaries:
 * 1) Pipe-separated bilingual segments (`A | B`) when segments mix Arabic and English clauses
 * 2) `Arabic label: Pure English formula/examples`
 * 3) Arabic explanation followed by trailing parenthesized pure English examples `(11:10 -> It's eleven ten).`
 * Never rips inline single tokens like `he/she/it` or `o'clock` out of Arabic prose.
 */
function splitSingleSegment(seg, prefix, subIndent) {
  const trimmed = seg.trim();
  if (!trimmed) return [];
  const hasAr = HAS_ARABIC_RE.test(trimmed);
  const hasEn = HAS_LATIN_RE.test(trimmed);
  if (!hasAr || !hasEn) return [`${prefix}${trimmed}`];

  // 1) Arabic label followed by pure English right side after colon (pick rightmost safe colon whose right side has English & no Arabic)
  for (let i = trimmed.length - 1; i >= 2; i--) {
    if (trimmed[i] !== ":") continue;
    const prev = trimmed[i - 1] ?? "";
    const next = trimmed[i + 1] ?? "";
    if (/\d/.test(prev) && /\d/.test(next)) continue;
    const left = trimmed.slice(0, i).trim();
    const right = trimmed.slice(i + 1).trim();
    if (left && right && HAS_ARABIC_RE.test(left) && HAS_LATIN_RE.test(right) && !HAS_ARABIC_RE.test(right)) {
      return [`${prefix}${left}:`, `${subIndent}${right}`];
    }
  }

  // 2) Trailing parenthesized pure English formula or example list at the end of an Arabic explanation
  const trailingParenMatch = trimmed.match(/^(.*[\u0600-\u06FF][^()]*?)\s*\(([^()]*[A-Za-z][^()]*)\)\.?$/);
  if (trailingParenMatch) {
    const arHead = trailingParenMatch[1].trim().replace(/[:،]+$/, "").trim();
    const enTail = trailingParenMatch[2].trim();
    if (arHead && enTail && !HAS_ARABIC_RE.test(enTail) && enTail.length >= 4) {
      return [`${prefix}${arHead}`, `${subIndent}${enTail}`];
    }
  }

  return [`${prefix}${trimmed}`];
}

function splitMixedBodyLine(rawLine, baseIndent = "  ") {
  const trimmed = rawLine.trim();
  if (!trimmed) return [];

  const hasAr = HAS_ARABIC_RE.test(trimmed);
  const hasEn = HAS_LATIN_RE.test(trimmed);
  if (!hasAr || !hasEn) return [`${baseIndent}${trimmed}`];

  const isBullet = trimmed.startsWith("- ");
  const content = isBullet ? trimmed.slice(2).trim() : trimmed;
  const prefix = isBullet ? `${baseIndent}- ` : baseIndent;
  const subIndent = `${baseIndent}  `;

  // Extract trailing parenthesized pure English examples before splitting pipes so balanced parens don't break
  const outerTrailing = splitSingleSegment(content, prefix, subIndent);
  if (outerTrailing.length > 1) {
    // Check if the extracted English line has pipes that should become clean individual example lines
    const arPart = outerTrailing[0];
    const enPart = outerTrailing[1].trim();
    const enPipes = enPart.split(/\s*\|\s*/g).map((s) => s.trim()).filter(Boolean);
    return [arPart, ...enPipes.map((p) => `${subIndent}${p}`)];
  }

  // Split pipe segments if the line mixes Arabic clauses and English across `|`
  const pipeParts = content.split(/\s*\|\s*/g).map((s) => s.trim()).filter(Boolean);
  if (pipeParts.length >= 2) {
    const arSegmentCount = pipeParts.filter((p) => HAS_ARABIC_RE.test(p)).length;
    const enSegmentCount = pipeParts.filter((p) => HAS_LATIN_RE.test(p)).length;
    // Only split pipe parts into separate sub-lines if multiple segments contain Arabic (not a pure English option list after `in:`)
    if (arSegmentCount >= 2 || (arSegmentCount >= 1 && enSegmentCount >= 2 && findSafeColonSplit(pipeParts[0]) > 0)) {
      const result = [];
      for (const part of pipeParts) {
        result.push(...splitSingleSegment(part, prefix, subIndent));
      }
      return result;
    }
  }

  return outerTrailing;
}

function normalizeBilingualGrammar(grammar) {
  const lines = grammar.split("\n");
  const out = [];

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      if (out.length > 0 && out[out.length - 1] !== "") out.push("");
      continue;
    }

    if (trimmed.startsWith("• ")) {
      const body = trimmed.slice(2).trim();
      const colonIdx = findSafeColonSplit(body);
      if (colonIdx > 1 && colonIdx < 80) {
        const heading = body.slice(0, colonIdx).trim();
        const rest = body.slice(colonIdx + 1).trim();
        if (!rest) {
          out.push(`• ${heading}:`);
        } else if (HAS_LATIN_RE.test(rest) && !HAS_ARABIC_RE.test(rest)) {
          out.push(`• ${heading}:`);
          out.push(`  ${rest}`);
        } else if (HAS_ARABIC_RE.test(rest) && HAS_LATIN_RE.test(rest)) {
          out.push(`• ${heading}:`);
          out.push(...splitMixedBodyLine(rest, "  "));
        } else {
          out.push(`• ${heading}: ${rest}`);
        }
      } else {
        out.push(...splitSingleSegment(body, "• ", "  "));
      }
    } else {
      const indent = rawLine.startsWith("    ") ? "    " : "  ";
      out.push(...splitMixedBodyLine(trimmed, indent));
    }
  }

  return out.join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

const extraQuestionsMap = {
  ...extraQuestionsPrep,
  ...extraQuestionsInter,
  ...extraQuestionsPrimaryAZ,
};

const grades = [
  ...primary45Grades,
  primary6Grade,
  ...intermediate12Grades,
  intermediate3Grade,
  ...preparatory45Grades,
  preparatory6Grade,
  ...grammarAZGrades,
];

const seenGradeIds = new Set();
const seenLessonIds = new Set();
let totalUnits = 0;
let totalLessons = 0;
let totalQuestions = 0;
let totalVocab = 0;
let minQuestions = Infinity;
let minLessonId = "";

const BANNED_SIXTH_PREP_TERMS = [
  "zaid tariq",
  "زيد طارق",
  "katherine mansfield",
  "mohammed khudhair",
];

for (const grade of grades) {
  if (!grade.id || !grade.nameAr || !grade.nameEn) {
    throw new Error(`Invalid grade metadata: ${JSON.stringify(grade)}`);
  }
  if (seenGradeIds.has(grade.id)) {
    throw new Error(`Duplicate grade ID found: ${grade.id}`);
  }
  seenGradeIds.add(grade.id);

  const seenUnitNums = new Set();
  for (const unit of grade.units) {
    if (seenUnitNums.has(unit.unitNumber)) {
      throw new Error(`Duplicate unitNumber ${unit.unitNumber} in grade ${grade.id}`);
    }
    seenUnitNums.add(unit.unitNumber);
    totalUnits++;
    for (const lesson of unit.lessons) {
      totalLessons++;
      if (!lesson.id || !lesson.titleAr) {
        throw new Error(`Missing id or titleAr in grade ${grade.id} unit ${unit.unitNumber}`);
      }
      if (seenLessonIds.has(lesson.id)) {
        throw new Error(`Duplicate lesson ID found: ${lesson.id}`);
      }
      seenLessonIds.add(lesson.id);

      lesson.grammar = normalizeBilingualGrammar(lesson.grammar);
      if (!lesson.grammar || lesson.grammar.trim().length < 20) {
        throw new Error(`Lesson ${lesson.id} has insufficient grammar explanation.`);
      }
      if (!Array.isArray(lesson.vocab) || lesson.vocab.length === 0) {
        throw new Error(`Lesson ${lesson.id} has no vocab items.`);
      }

      const extraQs = extraQuestionsMap[lesson.id] ?? [];
      const seenPrompts = new Set();
      const mergedQuestions = [];
      for (const q of [...(lesson.questions ?? []), ...extraQs]) {
        const key = q.question.trim().toLowerCase().replace(/\s+/g, " ");
        if (seenPrompts.has(key)) continue;
        seenPrompts.add(key);
        mergedQuestions.push(q);
      }
      lesson.questions = mergedQuestions;

      if (lesson.questions.length < 16) {
        throw new Error(`Lesson ${lesson.id} has fewer than 16 questions (${lesson.questions.length}).`);
      }
      if (lesson.questions.length < minQuestions) {
        minQuestions = lesson.questions.length;
        minLessonId = lesson.id;
      }

      if (grade.id === "sixth-preparatory") {
        const serialized = JSON.stringify(lesson).toLowerCase();
        for (const banned of BANNED_SIXTH_PREP_TERMS) {
          if (serialized.includes(banned)) {
            throw new Error(`Outdated curriculum term "${banned}" found in sixth-preparatory lesson ${lesson.id}`);
          }
        }
      }

      totalVocab += lesson.vocab.length;
      for (const [qIdx, q] of lesson.questions.entries()) {
        totalQuestions++;
        if (!q.question || !q.explanation) {
          throw new Error(`Missing question or explanation in ${lesson.id} #${qIdx + 1}`);
        }
        if (q.type === "mcq") {
          if (!Array.isArray(q.options) || q.options.length < 2) {
            throw new Error(`Invalid MCQ options in ${lesson.id} #${qIdx + 1}`);
          }
          if (!q.options.includes(q.answer)) {
            throw new Error(`MCQ answer "${q.answer}" not in options [${q.options.join(", ")}] in ${lesson.id} #${qIdx + 1}`);
          }
        } else if (q.type === "truefalse") {
          if (typeof q.answer !== "boolean") {
            throw new Error(`True/False answer must be boolean in ${lesson.id} #${qIdx + 1}`);
          }
        } else {
          throw new Error(`Unknown question type "${q.type}" in ${lesson.id} #${qIdx + 1}`);
        }
      }
    }
  }
}

fs.writeFileSync(OUT_PATH, JSON.stringify({ grades }, null, 2), "utf8");
console.log(
  `Built school-curriculum.json successfully: ${grades.length} grades, ${totalUnits} units, ${totalLessons} lessons, ${totalVocab} vocab items, ${totalQuestions} questions (min=${minQuestions} in ${minLessonId}).`
);
