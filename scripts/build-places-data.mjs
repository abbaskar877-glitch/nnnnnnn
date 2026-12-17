import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";
import { fileURLToPath } from "node:url";
import {
  PLACES_TAXONOMY,
  CURATED_PLACE_WORDS,
  CURATED_PLACE_SENTENCES,
  PLACE_MATCH_RULES,
} from "./placesCuratedData.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

function readBr(relPath) {
  const buf = fs.readFileSync(path.join(ROOT, relPath));
  return JSON.parse(zlib.brotliDecompressSync(buf).toString("utf8"));
}

function normWord(w) {
  return String(w || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, " ");
}

function normSentence(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}

const UNSAFE_SENTENCE_RE =
  /\b(racist|misogynist|jailed|murder|murdered|murderer|suicide|rape|raped|nazi|hitler|terrorist|terrorism|prostitute|cocaine|heroin|fuck|fucking|shit|bastard|bitch|slut|whore|torture|genocide|massacre|assassinate|uyghur|execution|executed|hang himself|shoot himself|kill himself|kill herself|kill yourself|drunkard|porn|pornography|incest|pedophile|slavery|lynch|behead|beheaded|bombing|detonate)\b/i;

const TEMPLATE_SENTENCE_RE =
  /(according to global standards|documented in the official register|before final approval|strictly audited|compliance protocol|standard operating procedure)/i;

function isCleanWord(word, meaningAr) {
  const w = String(word || "").trim();
  const m = String(meaningAr || "").trim();
  if (w.length < 2 || w.length > 36) return false;
  if (m.length < 2 || m.length > 100) return false;
  if (!/^[a-zA-Z][a-zA-Z\s'-]*[a-zA-Z]$/.test(w)) return false;
  if (w.split(/\s+/).length > 4) return false;
  if (/[\d@#\$%\^&\*\(\)\[\]\{\}_=<>/\\]/.test(w)) return false;
  if (!/[\u0600-\u06FF]/.test(m)) return false;
  if (/^[A-Z]{5,}$/.test(w)) return false;
  if (UNSAFE_SENTENCE_RE.test(w)) return false;
  return true;
}

function isCleanSentence(en, ar) {
  const e = String(en || "").trim().replace(/\s+/g, " ");
  const a = String(ar || "").trim().replace(/\s+/g, " ");
  if (e.length < 14 || e.length > 120) return false;
  if (a.length < 6 || a.length > 160) return false;
  if (!/^[A-Z]/.test(e)) return false;
  if (!/[\u0600-\u06FF]/.test(a)) return false;
  if (/(http|www\.|@|\[|\]|\{|\}|<|>|_|#|\\)/i.test(e)) return false;
  if (UNSAFE_SENTENCE_RE.test(e) || TEMPLATE_SENTENCE_RE.test(e)) return false;
  if ((e.match(/\d/g) || []).length > 4) return false;
  if (/^(Tom|Mary|Sami|Layla|John|Jane|Bob|Alice|Ken|Lisa|Dan|Yousif|Ziri|Taro|Kenji|Muiriel|Sami's|Tom's|Mary's)\b/i.test(e)) return false;
  const wordCount = e.split(/\s+/).length;
  if (wordCount < 3 || wordCount > 22) return false;
  return true;
}

function singularCandidates(w) {
  const s = w.toLowerCase();
  const out = [];
  if (s.endsWith("ies") && s.length > 4) out.push(s.slice(0, -3) + "y");
  if (s.endsWith("ves") && s.length > 4) out.push(s.slice(0, -3) + "f", s.slice(0, -3) + "fe");
  if (s.endsWith("es") && s.length > 4) out.push(s.slice(0, -2));
  if (s.endsWith("s") && !s.endsWith("ss") && !s.endsWith("us") && !s.endsWith("is") && s.length > 3) {
    out.push(s.slice(0, -1));
  }
  return out;
}

function stemVariants(word) {
  const w = word.toLowerCase();
  const out = [w];
  if (w.endsWith("ies") && w.length > 4) out.push(w.slice(0, -3) + "y");
  if (w.endsWith("ves") && w.length > 4) out.push(w.slice(0, -3) + "f", w.slice(0, -3) + "fe");
  if (w.endsWith("ing") && w.length > 5) out.push(w.slice(0, -3), w.slice(0, -3) + "e");
  if (w.endsWith("ed") && w.length > 4) out.push(w.slice(0, -2), w.slice(0, -1));
  if (w.endsWith("es") && w.length > 4) out.push(w.slice(0, -2));
  if (w.endsWith("s") && !w.endsWith("ss") && w.length > 3) out.push(w.slice(0, -1));
  if (w.endsWith("er") && w.length > 5) out.push(w.slice(0, -2), w.slice(0, -1));
  if (w.endsWith("al") && w.length > 5) out.push(w.slice(0, -2));
  if (w.endsWith("ity") && w.length > 6) out.push(w.slice(0, -3), w.slice(0, -3) + "e");
  if (w.endsWith("ness") && w.length > 6) out.push(w.slice(0, -4));
  if (w.endsWith("less") && w.length > 6) out.push(w.slice(0, -4));
  if (w.endsWith("ful") && w.length > 5) out.push(w.slice(0, -3));
  if (w.endsWith("ment") && w.length > 6) out.push(w.slice(0, -4));
  if (w.endsWith("tion") && w.length > 6) out.push(w.slice(0, -4), w.slice(0, -3) + "e");
  return out;
}

// Build exact-boundary Arabic token regex from each zone's Arabic list (skipping ambiguous stems)
const AMBIGUOUS_AR = /^(شعر|أنف|أرض|باب|عين|فم|يد|رأس|دم|ماء|نار|خبز|بيت|دار|غرف|طرق|عمل|مال|لعب|لون|صوت|ضوء|نور|حمام|حساب|قانون|نظام|حركة|إدارة|مكتب|كتاب|شخص|مركز|دولة|حياة|طبيعة|وقت|ساعة|مادة|قطعة|جهاز|أداة|أدوات|شركة|سوق|فريق|برنامج|مشروع|معلومات|تقرير|رسالة|طلب|دفع|سعر|قيمة|خطة|خدمة|علاج|فحص|درس|صف|مقعد|مفتاح|قفل|إطار|لوحة|ورقة|كيس|علبة|صندوق)$/;

function buildStrictArabicRegex(arRegex) {
  const raw = arRegex.source.replace(/^\(/, "").replace(/\)$/, "");
  const parts = raw
    .split("|")
    .map((p) => p.trim())
    .filter((p) => p.length >= 4 && !AMBIGUOUS_AR.test(p));
  if (!parts.length) return null;
  return new RegExp(`(?:^|[\\s/،؛\\-()])(?:ال)?(?:${parts.join("|")})(?:$|[\\s/،؛\\-()])`);
}

// Pre-compile rules
const COMPILED_RULES = [];
for (const place of PLACES_TAXONOMY) {
  const zoneRules = PLACE_MATCH_RULES[place.id] || {};
  for (const zone of place.zones) {
    const rule = zoneRules[zone.id];
    if (!rule) continue;
    COMPILED_RULES.push({
      placeId: place.id,
      zoneId: zone.id,
      en: rule.en,
      enGlobal: new RegExp(rule.en.source, "gi"),
      ar: rule.ar,
      arStrict: buildStrictArabicRegex(rule.ar),
      arGlobal: new RegExp(rule.ar.source, "g"),
    });
  }
}

// Strict word matcher: requires English match OR unambiguous exact-token Arabic match (ZERO substring false positives!)
function scoreWordMatch(word, meaningAr, allowStrictArabicOnly = true) {
  const variants = stemVariants(word);
  let best = null;
  let bestScore = 0;

  for (const r of COMPILED_RULES) {
    let enScore = 0;
    if (r.en.test(word)) {
      enScore = 6;
    } else {
      for (let i = 1; i < variants.length; i++) {
        if (r.en.test(variants[i])) {
          enScore = 4;
          break;
        }
      }
    }

    let arScore = 0;
    if (r.arStrict && r.arStrict.test(meaningAr)) {
      arScore = 3;
    } else if (enScore > 0 && r.ar.test(meaningAr)) {
      arScore = 2;
    }

    if (enScore === 0 && (!allowStrictArabicOnly || arScore < 3)) continue;

    const total = enScore + arScore;
    if (total > bestScore) {
      bestScore = total;
      best = r;
    }
  }
  return best ? { placeId: best.placeId, zoneId: best.zoneId, score: bestScore } : null;
}

// Sentence matcher: requires English keyword match (score >= 3) + optional Arabic reinforcement
function scoreSentenceMatch(en, ar) {
  let best = null;
  let bestScore = 0;

  for (const r of COMPILED_RULES) {
    const enMatches = en.match(r.enGlobal);
    if (!enMatches || enMatches.length === 0) continue;
    const uniqueEn = new Set(enMatches.map((m) => m.toLowerCase()));
    let score = Math.min(uniqueEn.size, 3) * 3;
    if (r.arStrict && r.arStrict.test(ar)) {
      score += 2;
    } else if (r.ar.test(ar)) {
      score += 1;
    }
    if (score >= 3 && score > bestScore) {
      bestScore = score;
      best = r;
    }
  }
  return best ? { placeId: best.placeId, zoneId: best.zoneId, score: bestScore } : null;
}

const DAILY_CAT_FALLBACK = {
  restaurant: ["restaurant", "meals"],
  shopping: ["supermarket", "checkout"],
  transport: ["street", "transit"],
  travel: ["airport", "travel"],
  health: ["hospital", "symptoms"],
  work: ["office", "meetings"],
  services: ["city", "services"],
  phone: ["tech", "phone"],
  daily: ["home", "rooms"],
};

function extractDailyPhrases() {
  const out = [];
  const filePath = path.join(ROOT, "server/dailyPhrasesData.ts");
  if (!fs.existsSync(filePath)) return out;
  const src = fs.readFileSync(filePath, "utf8");
  const objRe = /cat:\s*"([^"]+)"[\s\S]{0,120}?en:\s*"([^"\\]+)"[\s\S]{0,120}?ar:\s*"([^"\\]+)"/g;
  let m;
  while ((m = objRe.exec(src))) {
    out.push({ cat: m[1], en: m[2], ar: m[3] });
  }
  const tupleRe = /\[\s*"([a-z]+)"\s*,\s*"([A-Z][^"\\]{10,115})"\s*,\s*"([^"\\]*[\u0600-\u06FF][^"\\]{4,140})"/g;
  while ((m = tupleRe.exec(src))) {
    out.push({ cat: m[1], en: m[2], ar: m[3] });
  }
  return out;
}

const placeBuckets = {};
for (const p of PLACES_TAXONOMY) {
  placeBuckets[p.id] = {
    meta: p,
    words: [],
    sentences: [],
    openings: new Map(),
  };
}

const seenWords = new Set();
const seenSentences = new Set();

function addWord(placeId, zoneId, word, pronAr, meaningAr, prio, lvl = 0, skipPluralDup = true) {
  const w = String(word || "").trim().replace(/\s+/g, " ");
  const m = String(meaningAr || "").trim().replace(/\s+/g, " ");
  const p = String(pronAr || "").trim();
  if (!isCleanWord(w, m)) return false;
  const key = normWord(w);
  if (seenWords.has(key)) return false;
  if (skipPluralDup && !key.includes(" ")) {
    for (const sing of singularCandidates(key)) {
      if (seenWords.has(sing)) return false;
    }
  }
  const bucket = placeBuckets[placeId];
  if (!bucket) return false;
  seenWords.add(key);
  bucket.words.push({ w, p, m, z: zoneId, prio, lvl });
  return true;
}

function addSentence(placeId, zoneId, en, ar, prio, score = 10) {
  const e = String(en || "").trim().replace(/\s+/g, " ");
  const a = String(ar || "").trim().replace(/\s+/g, " ");
  if (!isCleanSentence(e, a)) return false;
  const key = normSentence(e);
  if (key.length < 10 || seenSentences.has(key)) return false;
  const bucket = placeBuckets[placeId];
  if (!bucket) return false;

  if (prio > 0) {
    const opening = key.split(" ").slice(0, 3).join(" ");
    const prev = bucket.openings.get(opening) || 0;
    if (prev >= 8) return false;
    bucket.openings.set(opening, prev + 1);
  }

  seenSentences.add(key);
  bucket.sentences.push({ e, a, z: zoneId, prio, score });
  return true;
}

// 1) Curated Core Words & Sentences (Priority 0)
let curatedWordsAdded = 0;
for (const [placeId, list] of Object.entries(CURATED_PLACE_WORDS)) {
  for (const [w, pron, ar, zoneId] of list) {
    if (addWord(placeId, zoneId, w, pron, ar, 0, 0, false)) curatedWordsAdded++;
  }
}

let curatedSentencesAdded = 0;
for (const [placeId, list] of Object.entries(CURATED_PLACE_SENTENCES)) {
  for (const [en, ar, zoneId] of list) {
    if (addSentence(placeId, zoneId, en, ar, 0, 99)) curatedSentencesAdded++;
  }
}

// 2) Oxford 5000 Words, Collocations & Authentic Examples (Priority 1)
const ox = readBr("data/oxford-5000.json.br");
let oxWordsAdded = 0;
let oxSentencesAdded = 0;
for (let li = 0; li < ox.levels.length; li++) {
  const level = ox.levels[li];
  for (const unit of level.units || []) {
    for (const item of unit.words || []) {
      const w = item.target;
      const pron = item.pronAr || "";
      const ar = item.meaningAr || "";
      const match = scoreWordMatch(w, ar, true);
      if (match) {
        if (addWord(match.placeId, match.zoneId, w, pron, ar, 1, li)) oxWordsAdded++;
      }
      for (const col of item.collocations || []) {
        if (col.en && col.ar) {
          const cm = scoreWordMatch(col.en, col.ar, false);
          if (cm) {
            if (addWord(cm.placeId, cm.zoneId, col.en, "", col.ar, 1, li + 1)) oxWordsAdded++;
          }
        }
      }
      for (const [e, a] of [
        [item.exampleEn, item.exampleAr],
        [item.example2En, item.example2Ar],
      ]) {
        if (e && a) {
          const sm = scoreSentenceMatch(e, a);
          if (sm) {
            if (addSentence(sm.placeId, sm.zoneId, e, a, 1, sm.score)) oxSentencesAdded++;
          }
        }
      }
    }
  }
}

// 3) Daily Phrases (Priority 1)
let dailySentAdded = 0;
for (const item of extractDailyPhrases()) {
  const sm = scoreSentenceMatch(item.en, item.ar);
  if (sm) {
    if (addSentence(sm.placeId, sm.zoneId, item.en, item.ar, 1, sm.score + 2)) dailySentAdded++;
  } else if (DAILY_CAT_FALLBACK[item.cat]) {
    const [pid, zid] = DAILY_CAT_FALLBACK[item.cat];
    if (addSentence(pid, zid, item.en, item.ar, 1, 5)) dailySentAdded++;
  }
}

// 4) School Curriculum Vocab & Examples (Priority 1)
let schoolWordsAdded = 0;
let schoolSentAdded = 0;
const sc = readBr("data/school-curriculum.json.br");
for (const g of sc.grades || []) {
  for (const u of g.units || []) {
    for (const l of u.lessons || []) {
      for (const v of l.vocab || []) {
        const w = v.en || v.word || "";
        const ar = v.ar || v.meaning || "";
        const pron = v.pron || v.pronAr || "";
        const m = scoreWordMatch(w, ar, true);
        if (m) {
          if (addWord(m.placeId, m.zoneId, w, pron, ar, 1, 1)) schoolWordsAdded++;
        }
      }
      for (const ex of l.examples || []) {
        const e = ex.en || "";
        const a = ex.ar || "";
        const sm = scoreSentenceMatch(e, a);
        if (sm) {
          if (addSentence(sm.placeId, sm.zoneId, e, a, 1, sm.score)) schoolSentAdded++;
        }
      }
    }
  }
}

// 5) Aligned Natural Story Sentences from stories-full.json.br (Priority 2)
let storySentAdded = 0;
const storiesData = readBr("data/stories-full.json.br");
for (const s of Object.values(storiesData.stories || {})) {
  const enLines = s.version?.lines || [];
  const arLines = s.arabic?.lines || [];
  for (let i = 0; i < Math.min(enLines.length, arLines.length); i++) {
    const es = String(enLines[i]).split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter(Boolean);
    const as = String(arLines[i]).split(/(?<=[.!?؟])\s+/).map((x) => x.trim()).filter(Boolean);
    if (es.length === as.length) {
      for (let j = 0; j < es.length; j++) {
        const sm = scoreSentenceMatch(es[j], as[j]);
        if (sm) {
          if (addSentence(sm.placeId, sm.zoneId, es[j], as[j], 2, sm.score)) storySentAdded++;
        }
      }
    }
  }
}

// 6) en-words.json.br (44,607 verified words with Arabic phonetics, Priority 2)
const enWords = readBr("data/en-words.json.br");
let enWordsAdded = 0;
const sortedEnWords = [...enWords].sort((a, b) => (a[3] || 0) - (b[3] || 0) || a[0].length - b[0].length);
for (const tuple of sortedEnWords) {
  const [w, pron, ar, lvl] = tuple;
  const match = scoreWordMatch(w, ar, true);
  if (match) {
    if (addWord(match.placeId, match.zoneId, w, pron, ar, 2, lvl || 0)) enWordsAdded++;
  }
}

// 7) extended-en-words.json.br (48,186 verified dictionary words, Priority 3)
// Keep clean everyday words (length <= 14, skip obscure Latin/chemical/taxonomy jargon)
const OBSCURE_SCI_RE =
  /(chlorine|dialysis|hemispheric|spinatus|programmed|mycosis|gnathae|phyton|localisation|naturalization|approachability|diagnostic|parallelogram|spectroscopy|botanist|pathology|pathologist|aceae$|idae$|saurus$|ectomy$|scopy$|metry$|phobia$|phyte$|morph$|^(palaeo|paleo|ethno|phyto|infra|micro|macro|electro|hydro|pseudo|thermo|neuro|cardio|gastro|dermato|osteo|hemo|immuno|biochem|radiol|oncol))/i;

const extWords = readBr("data/extended-en-words.json.br");
let extWordsAdded = 0;
const sortedExtWords = [...extWords].sort((a, b) => a[0].length - b[0].length);
for (const tuple of sortedExtWords) {
  const [w, pron, ar, lvl] = tuple;
  if (!w || w.length > 14 || OBSCURE_SCI_RE.test(w)) continue;
  const match = scoreWordMatch(w, ar, true);
  if (match) {
    if (addWord(match.placeId, match.zoneId, w, pron, ar, 3, lvl || 3)) extWordsAdded++;
  }
}

// 8) sentences-full.json.br (14,673 verified natural human sentences, Priority 2)
const fullSentences = readBr("data/sentences-full.json.br");
let fullSentAdded = 0;
const sortedFullSent = [...fullSentences].sort((a, b) => (a.level || 0) - (b.level || 0));
for (const s of sortedFullSent) {
  if (!s.text || !s.meaning) continue;
  const sm = scoreSentenceMatch(s.text, s.meaning);
  if (sm) {
    if (addSentence(sm.placeId, sm.zoneId, s.text, s.meaning, 2, sm.score)) fullSentAdded++;
  }
}

// 9) Handcrafted opening sentences ONLY (index 0..3, non-template) from everyday specialties
let specWordsAdded = 0;
let specSentAdded = 0;
const EVERYDAY_SPECS = [
  "culinary-bakery-arts",
  "tourism-hospitality",
  "fitness-sports-science",
  "real-estate-property",
  "education-pedagogy",
  "general-medicine",
  "pharmacy",
  "economics-banking",
  "business-management",
  "agriculture-veterinary",
  "architecture-engineering",
  "nutrition-dietetics",
  "dentistry",
  "journalism-media",
  "accounting-finance",
  "environmental-geology",
  "civil-engineering",
  "railway-transport-eng",
];
const specDir = path.join(ROOT, "data/specialties");
if (fs.existsSync(specDir)) {
  for (const slug of EVERYDAY_SPECS) {
    const filePath = path.join(specDir, `${slug}.json.br`);
    if (!fs.existsSync(filePath)) continue;
    let data;
    try {
      data = readBr(`data/specialties/${slug}.json.br`);
    } catch {
      continue;
    }
    for (const st of (data.sentences || []).slice(0, 4)) {
      if (!Array.isArray(st) || st.length < 3) continue;
      const [en, , ar] = st;
      const sm = scoreSentenceMatch(en, ar);
      if (sm) {
        if (addSentence(sm.placeId, sm.zoneId, en, ar, 2, sm.score)) specSentAdded++;
      }
    }
  }
}

// Finalize and sort
const outputPlaces = [];
let totalWords = 0;
let totalSentences = 0;

for (const place of PLACES_TAXONOMY) {
  const b = placeBuckets[place.id];
  b.words.sort((a, c) => a.prio - c.prio || a.lvl - c.lvl || a.w.length - c.w.length);
  b.sentences.sort((a, c) => a.prio - c.prio || c.score - a.score || a.e.length - c.e.length);

  const zoneWordCounts = {};
  const zoneSentCounts = {};
  for (const z of place.zones) {
    zoneWordCounts[z.id] = 0;
    zoneSentCounts[z.id] = 0;
  }
  const compactWords = b.words.map((x) => {
    zoneWordCounts[x.z] = (zoneWordCounts[x.z] || 0) + 1;
    return [x.w, x.p, x.m, x.z];
  });
  const compactSentences = b.sentences.map((x) => {
    zoneSentCounts[x.z] = (zoneSentCounts[x.z] || 0) + 1;
    return [x.e, x.a, x.z];
  });

  totalWords += compactWords.length;
  totalSentences += compactSentences.length;

  outputPlaces.push({
    id: place.id,
    nameAr: place.nameAr,
    shortAr: place.shortAr,
    icon: place.icon,
    zones: place.zones.map((z) => ({
      id: z.id,
      labelAr: z.labelAr,
      wordCount: zoneWordCounts[z.id] || 0,
      sentenceCount: zoneSentCounts[z.id] || 0,
    })),
    words: compactWords,
    sentences: compactSentences,
  });
}

const payload = {
  version: 2,
  totalWords,
  totalSentences,
  places: outputPlaces,
};

const jsonStr = JSON.stringify(payload);
const compressed = zlib.brotliCompressSync(Buffer.from(jsonStr, "utf8"), {
  params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 9 },
});
const outPath = path.join(ROOT, "data/places-vocab.json.br");
fs.writeFileSync(outPath, compressed);

console.log("=== PLACES DATASET V2 BUILT ===");
console.log(
  `Total Words:     ${totalWords} (curated=${curatedWordsAdded}, oxford=${oxWordsAdded}, school=${schoolWordsAdded}, en=${enWordsAdded}, ext=${extWordsAdded}, spec=${specWordsAdded})`
);
console.log(
  `Total Sentences: ${totalSentences} (curated=${curatedSentencesAdded}, oxford=${oxSentencesAdded}, daily=${dailySentAdded}, school=${schoolSentAdded}, stories=${storySentAdded}, full=${fullSentAdded}, spec=${specSentAdded})`
);
console.log(`JSON size: ${(jsonStr.length / 1024).toFixed(1)} KB -> Brotli: ${(compressed.length / 1024).toFixed(1)} KB`);
console.log("\nPer-place breakdown:");
for (const p of outputPlaces) {
  console.log(
    `  ${p.id.padEnd(14)} words=${String(p.words.length).padStart(4)}  sents=${String(p.sentences.length).padStart(4)}  zones=[${p.zones.map((z) => `${z.id}:${z.wordCount}/${z.sentenceCount}`).join(", ")}]`
  );
}
console.log("\nQuality Audit (random mid & tail slices):");
for (const pid of ["home", "kitchen", "bathroom", "airport", "hospital", "garden"]) {
  const p = outputPlaces.find((x) => x.id === pid);
  const midW = Math.floor(p.words.length / 2);
  const tailW = Math.max(0, p.words.length - 4);
  console.log(`\n[${pid}] top:`, p.words.slice(0, 4).map((x) => `${x[0]}=${x[2]}`).join(" | "));
  console.log(`[${pid}] mid:`, p.words.slice(midW, midW + 4).map((x) => `${x[0]}=${x[2]}`).join(" | "));
  console.log(`[${pid}] tail:`, p.words.slice(tailW, tailW + 4).map((x) => `${x[0]}=${x[2]}`).join(" | "));
  const midS = Math.floor(p.sentences.length / 2);
  console.log(`[${pid}] sents mid:`, p.sentences.slice(midS, midS + 2).map((x) => `${x[0]} => ${x[1]}`).join(" || "));
}
