import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_PATH = path.join(__dirname, "..", "data", "movie-clips.json");

const COMMON_PRON = new Map([
  ["the", "ذَ"], ["a", "أَ"], ["an", "أن"], ["is", "إز"], ["are", "آر"],
  ["was", "ووز"], ["were", "وير"], ["am", "آم"], ["be", "بي"], ["been", "بين"],
  ["in", "إن"], ["on", "أون"], ["at", "أت"], ["to", "تو"], ["for", "فور"],
  ["of", "أوڤ"], ["with", "وِذ"], ["and", "أند"], ["or", "أور"], ["but", "بات"],
  ["from", "فروم"], ["by", "باي"], ["you", "يو"], ["your", "يور"], ["we", "وي"],
  ["they", "ذاي"], ["he", "هي"], ["she", "شي"], ["it", "إت"], ["i", "آي"],
  ["me", "مي"], ["my", "ماي"], ["this", "ذِس"], ["that", "ذات"], ["what", "وات"],
  ["where", "وير"], ["when", "وين"], ["who", "هو"], ["why", "واي"], ["how", "هاو"],
  ["not", "نوت"], ["no", "نو"], ["yes", "يس"], ["here", "هير"], ["there", "ذير"],
  ["have", "هاڤ"], ["has", "هاز"], ["do", "دو"], ["does", "داز"], ["did", "ديد"],
  ["will", "ويل"], ["can", "كان"], ["could", "كود"], ["would", "وود"], ["should", "شود"],
  ["go", "گو"], ["come", "كام"], ["get", "گيت"], ["know", "نو"], ["think", "ثينك"],
  ["look", "لوك"], ["see", "سي"], ["want", "وانت"], ["need", "نيد"], ["good", "گود"],
  ["great", "گريت"], ["time", "تايم"], ["right", "رايت"], ["now", "ناو"], ["all", "أول"],
  ["one", "وان"], ["two", "تو"], ["three", "ثري"], ["let's", "ليتس"], ["i'm", "آيم"],
  ["don't", "دونت"], ["can't", "كانت"], ["won't", "وونت"], ["it's", "إتس"],
  ["that's", "ذاتس"], ["what's", "واتس"], ["you're", "يور"], ["we're", "وير"],
  ["they're", "ذير"], ["okay", "أوكي"], ["hey", "هاي"], ["oh", "أوه"],
]);

function wordToArabicPron(rawWord) {
  const clean = rawWord.replace(/[^a-zA-Z0-9'-]/g, "");
  if (!clean) return "";
  const lower = clean.toLowerCase();
  if (COMMON_PRON.has(lower)) return COMMON_PRON.get(lower);
  const stripped = lower.replace(/^'+|'+$/g, "");
  if (!stripped) return "";
  if (COMMON_PRON.has(stripped)) return COMMON_PRON.get(stripped);
  if (stripped.includes("-")) {
    return stripped.split("-").map((p) => wordToArabicPron(p)).filter(Boolean).join(" ");
  }

  let w = stripped
    .replace(/'s$/, "ز")
    .replace(/'t$/, "ت")
    .replace(/'re$/, "ر")
    .replace(/'ll$/, "ل")
    .replace(/'ve$/, "ڤ")
    .replace(/^kn/, "ن")
    .replace(/^wr/, "ر")
    .replace(/tion$/, "شن")
    .replace(/sion$/, "جن")
    .replace(/ment$/, "منت")
    .replace(/ness$/, "نس")
    .replace(/able$/, "يبل")
    .replace(/ing$/, "ينگ")
    .replace(/ght/, "ت");

  const digraphs = [
    ["sch", "سك"], ["tch", "تش"], ["ph", "ف"], ["sh", "ش"], ["ch", "تش"],
    ["th", "ث"], ["wh", "و"], ["qu", "كو"], ["ck", "ك"], ["ng", "نگ"],
    ["oo", "و"], ["ee", "ي"], ["ea", "ي"], ["ai", "اي"], ["ay", "اي"],
    ["oa", "و"], ["ou", "او"], ["ow", "او"],
  ];

  let out = "";
  let i = 0;
  while (i < w.length) {
    const ch = w[i];
    if (/[\u0600-\u06FF]/.test(ch)) {
      out += ch;
      i++;
      continue;
    }
    let matched = false;
    for (const [dg, ar] of digraphs) {
      if (w.startsWith(dg, i)) {
        out += ar;
        i += dg.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;
    const next = w[i + 1] ?? "";
    if (ch === "c") out += /[eiy]/.test(next) ? "س" : "ك";
    else if (ch === "g") out += /[eiy]/.test(next) ? "ج" : "گ";
    else if (ch === "a") out += i === 0 ? "أ" : "ا";
    else if (ch === "e") out += i === w.length - 1 ? "" : "ي";
    else if (ch === "i") out += "ي";
    else if (ch === "o") out += "و";
    else if (ch === "u") out += "و";
    else if (ch === "y") out += "ي";
    else if (ch === "p" || ch === "b") out += "ب";
    else if (ch === "t") out += "ت";
    else if (ch === "d") out += "د";
    else if (ch === "f") out += "ف";
    else if (ch === "v") out += "ڤ";
    else if (ch === "k" || ch === "q") out += "ك";
    else if (ch === "l") out += "ل";
    else if (ch === "m") out += "م";
    else if (ch === "n") out += "ن";
    else if (ch === "r") out += "ر";
    else if (ch === "s") out += "س";
    else if (ch === "z") out += "ز";
    else if (ch === "h") out += "هـ";
    else if (ch === "j") out += "ج";
    else if (ch === "w") out += "و";
    else if (ch === "x") out += "كس";
    else if (/[0-9]/.test(ch)) out += ch;
    i++;
  }
  return out;
}

function toArabicPron(text) {
  return text.split(/\s+/).map((tok) => wordToArabicPron(tok)).filter(Boolean).join(" ");
}

const STOPWORDS = new Set([
  "the", "and", "that", "this", "with", "from", "your", "have", "they", "will",
  "what", "when", "where", "which", "there", "their", "about", "would", "could",
  "should", "been", "were", "just", "like", "know", "think", "going", "right",
  "here", "well", "some", "them", "then", "than", "into", "over", "only", "very",
  "make", "good", "time", "look", "come", "want", "said", "says", "tell", "told",
  "dont", "cant", "wont", "didnt", "isnt", "arent", "wasnt", "youre", "theyre",
  "thats", "whats", "heres", "theres", "nothing", "something", "anything",
]);

function parseTimestamp(ts) {
  const clean = ts.trim().split(/\s+/)[0];
  const parts = clean.replace(",", ".").split(":");
  if (parts.length === 3) {
    return Number(parts[0]) * 3600 + Number(parts[1]) * 60 + Number(parts[2]);
  }
  if (parts.length === 2) {
    return Number(parts[0]) * 60 + Number(parts[1]);
  }
  return 0;
}

const BAD_PATTERNS =
  /\b(fuck|shit|bitch|bastard|damn|hell|sex|nude|naked|kissing|bed|bedroom|kill yourself|suicide|drunk|whiskey|beer|wine|vodka|cocaine|heroin|murderer)\b/i;

function cleanCueText(raw) {
  return raw
    .replace(/<[^>]+>/g, " ")
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/\{[^}]*\}/g, " ")
    .replace(/[♪♫★☆]/g, " ")
    .replace(/^\s*[A-Z][a-zA-Z\s]{1,18}:\s*/g, "")
    .replace(/^\s*[-–—]+\s*/, "")
    .replace(/\s*[-–—]+\s+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function parseSubtitles(rawText) {
  const normalized = rawText.replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");
  const blocks = normalized.split(/\n\s*\n/);
  const cues = [];
  for (const b of blocks) {
    const lines = b.split("\n").map((l) => l.trim()).filter(Boolean);
    if (lines.length === 0) continue;
    const tsIdx = lines.findIndex((l) => l.includes("-->"));
    if (tsIdx === -1) continue;
    const [sRaw, eRaw] = lines[tsIdx].split("-->");
    const startSec = Math.round(parseTimestamp(sRaw) * 100) / 100;
    const endSec = Math.round(parseTimestamp(eRaw) * 100) / 100;
    if (!(endSec > startSec) || endSec - startSec > 18 || endSec - startSec < 0.7) continue;

    const text = cleanCueText(lines.slice(tsIdx + 1).join(" "));
    if (!text) continue;
    if (text.length < 8 || text.length > 180) continue;
    if (!/[a-zA-Z]{2,}/.test(text)) continue;
    if (/^(music|applause|laughter|cheering|intro|outro|the end|subtitles|synced|encoded)/i.test(text)) continue;
    if (BAD_PATTERNS.test(text)) continue;

    const words = text.split(/\s+/).filter(Boolean);
    if (words.length < 2) continue;
    cues.push({ startSec, endSec, en: text });
  }
  return cues;
}

function inferLevel(lines) {
  const avgWords =
    lines.reduce((sum, l) => sum + l.en.split(/\s+/).length, 0) / Math.max(1, lines.length);
  if (avgWords <= 6) return "A1";
  if (avgWords <= 8.5) return "A2";
  if (avgWords <= 11.5) return "B1";
  if (avgWords <= 15) return "B2";
  return "C1";
}

function formatDuration(sec) {
  const s = Math.max(4, Math.round(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, "0")}`;
}

function extractKeyVocab(lines) {
  const seen = new Set();
  const vocab = [];
  for (const l of lines) {
    const tokens = l.en.split(/\s+/);
    for (const raw of tokens) {
      const clean = raw.replace(/[^a-zA-Z'-]/g, "");
      const lower = clean.toLowerCase();
      if (clean.length < 5 || STOPWORDS.has(lower) || seen.has(lower)) continue;
      if (/^[A-Z]/.test(clean) && l.en.indexOf(clean) > 0) continue;
      seen.add(lower);
      vocab.push({
        word: clean,
        meaningAr: "",
        pron: wordToArabicPron(clean),
        exampleEn: l.en,
      });
      if (vocab.length >= 3) return vocab;
    }
  }
  return vocab;
}

// ONLY verified H.264 MP4 classics with REAL HUMAN-AUTHORED .srt / .vtt subtitles (NO .asr.srt!)
const HUMAN_SUB_MOVIES = [
  // ================= MALE SECTION =================
  {
    gender: "male",
    movieId: "captain-kidd-1945",
    identifier: "captain-kidd-1945_202502",
    mp4: "Captain Kidd (1945).ia.mp4",
    sub: "Captain.Kidd.1945.1080p.x264.AAC-[Mr.Linton].eng.srt",
    movieTitle: "Captain Kidd",
    movieTitleAr: "الكابتن كيد",
    year: 1945,
    genre: "action",
    genreAr: "مغامرة بحرية",
    speaker: "Captain Kidd",
  },
  {
    gender: "male",
    movieId: "the-39-steps-1935",
    identifier: "youtube-RmSdum4BMqI",
    mp4: "RmSdum4BMqI.mp4",
    sub: "RmSdum4BMqI.en.vtt",
    movieTitle: "The 39 Steps",
    movieTitleAr: "الخطوات الـ 39 (هتشكوك)",
    year: 1935,
    genre: "action",
    genreAr: "غموض وتشويق",
    speaker: "Richard Hannay",
  },
  {
    gender: "male",
    movieId: "the-time-machine-1960",
    identifier: "the-time-machine-1960_202309",
    mp4: "The Time Machine (1960).ia.mp4",
    sub: "The.Time.Machine.1960.720p.BluRay.x264-HD4U-HI.srt",
    movieTitle: "The Time Machine",
    movieTitleAr: "آلة الزمن",
    year: 1960,
    genre: "scifi",
    genreAr: "خيال علمي",
    speaker: "George Wells",
  },
  {
    gender: "male",
    movieId: "snows-of-kilimanjaro-1952",
    identifier: "the.-snows.-of.-kilimanjaro.-1952.720p.-webrip.x-264.-aac-yts.-mx",
    mp4: "The Snows Of Kilimanjaro 1952 HD.mp4",
    sub: "The.Snows.of.Kilimanjaro.1952.720p.AAC.x264.-[ReelVideo's].eng.srt",
    movieTitle: "The Snows of Kilimanjaro",
    movieTitleAr: "ثلوج كليمنجارو",
    year: 1952,
    genre: "drama",
    genreAr: "دراما ومغامرة",
    speaker: "Harry Street",
  },
  {
    gender: "male",
    movieId: "voice-of-the-whistler-1945",
    identifier: "voice-of-the-whistler-1945",
    mp4: "Voice Of The Whistler 1945.mp4",
    sub: "Voice.of.the.Whistler.1945.1080p.BluRay.x264.AAC-[ReelVideo's].eng.srt",
    movieTitle: "Voice of the Whistler",
    movieTitleAr: "صوت الصافرة",
    year: 1945,
    genre: "drama",
    genreAr: "غموض كلاسيكي",
    speaker: "John Sinclair",
  },
  {
    gender: "male",
    movieId: "ghost-sierra-cobre-1964",
    identifier: "the-ghost-of-sierra-de-cobre-1964",
    mp4: "The Ghost Of Sierra de Cobre 1964.ia.mp4",
    sub: "The.Ghost.Of.Sierra.de.Cobre.1964.720p.BluRay.x264.AAC-[Mr.Linton].eng.srt",
    movieTitle: "The Ghost of Sierra de Cobre",
    movieTitleAr: "لغز سييرا دي كوبري",
    year: 1964,
    genre: "action",
    genreAr: "غموض وتحقيق",
    speaker: "Nelson Orion",
  },

  // ================= FEMALE SECTION =================
  {
    gender: "female",
    movieId: "roman-holiday-1953",
    identifier: "roman-holiday_202501",
    mp4: "Roman Holiday.ia.mp4",
    sub: "Roman.Holiday.1953.en.srt",
    movieTitle: "Roman Holiday",
    movieTitleAr: "عطلة في روما (أودري هيبورن)",
    year: 1953,
    genre: "comedy",
    genreAr: "كوميديا كلاسيكية",
    speaker: "Princess Ann",
  },
  {
    gender: "female",
    movieId: "charade-1963",
    identifier: "charade_fhd",
    mp4: "charade_fhd.ia.mp4",
    sub: "charade_fhd.srt",
    movieTitle: "Charade",
    movieTitleAr: "الأحجية (أودري هيبورن)",
    year: 1963,
    genre: "drama",
    genreAr: "تشويق وكلاسيك",
    speaker: "Regina Lampert",
  },
  {
    gender: "female",
    movieId: "little-lord-1936",
    identifier: "little-lord-fauntleroy-1936_202406",
    mp4: "Little Lord Fauntleroy 1936.ia.mp4",
    sub: "little.lord.fauntleroy.1936.720p.bluray.x264.AAC-[Mrs.Linton's.Husband].eng.srt",
    movieTitle: "Little Lord Fauntleroy",
    movieTitleAr: "اللورد الصغير",
    year: 1936,
    genre: "drama",
    genreAr: "دراما عائلية",
    speaker: "Dearest Errol",
  },
  {
    gender: "female",
    movieId: "arsenic-old-lace-1944",
    identifier: "arsenic.and.-old.-lace.-1944.",
    mp4: "Arsenic.and.Old.Lace.1944.1080p.BluRay.x265-RARBG.ia.mp4",
    sub: "2_English.srt",
    movieTitle: "Arsenic and Old Lace",
    movieTitleAr: "كلاسيكيات الكوميديا العائلية",
    year: 1944,
    genre: "comedy",
    genreAr: "كوميديا كلاسيكية",
    speaker: "Abby & Elaine",
  },
  {
    gender: "female",
    movieId: "miracle-34th-1947",
    identifier: "miracle-on-34th-street-1947_20251215",
    mp4: "Miracle On 34th Street 1947.mp4",
    sub: "Miracle.On.34th.Street.1947.720p.BluRay.x264.AAC -[ReelVideos].eng.srt",
    movieTitle: "Miracle on 34th Street",
    movieTitleAr: "معجزة في الشارع 34",
    year: 1947,
    genre: "drama",
    genreAr: "دراما عائلية",
    speaker: "Doris & Susan",
  },
  {
    gender: "female",
    movieId: "royal-wedding-1951",
    identifier: "royal-wedding-1951_202507",
    mp4: "Royal Wedding 1951.mp4",
    sub: "Royal.Wedding.1951.720p.WEB-DL.AAC-[ReelVideos].eng.srt",
    movieTitle: "Royal Wedding",
    movieTitleAr: "الزفاف الملكي",
    year: 1951,
    genre: "comedy",
    genreAr: "كوميديا كلاسيكية",
    speaker: "Ellen Bowen",
  },
  {
    gender: "female",
    movieId: "black-angel-1946",
    identifier: "black-angel-1946_202406",
    mp4: "Black Angel 1946.mp4",
    sub: "black.angel.1946.1080.bluray.-[Mrs.Lintons.Husband].SDH.eng.srt",
    movieTitle: "Black Angel",
    movieTitleAr: "الملاك الأسود",
    year: 1946,
    genre: "drama",
    genreAr: "غموض ودراما",
    speaker: "Catherine",
  },
];

async function fetchSubtitle(identifier, fileName) {
  const encodedPath = fileName.split("/").map((p) => encodeURIComponent(p)).join("/");
  const url = `https://archive.org/download/${identifier}/${encodedPath}`;
  const r = await fetch(url, { signal: AbortSignal.timeout(25000) });
  if (!r.ok) throw new Error(`HTTP ${r.status} for ${url}`);
  return await r.text();
}

function buildMovieClipsFromCues(movie, cues, targetCount) {
  const clips = [];
  if (cues.length < 4) return clips;
  const encodedMp4 = movie.mp4.split("/").map((p) => encodeURIComponent(p)).join("/");
  const mp4Url = `https://archive.org/download/${movie.identifier}/${encodedMp4}`;
  const posterUrl = `https://archive.org/services/img/${movie.identifier}`;

  const LINES_PER_CLIP = 3;
  // Build non-overlapping or overlapping stride depending on targetCount
  const stride = cues.length >= targetCount * 2.5 ? 3 : cues.length >= targetCount * 1.5 ? 2 : 1;

  let sceneIdx = 1;
  for (let i = 0; i + LINES_PER_CLIP <= cues.length && clips.length < targetCount; i += stride) {
    const slice = cues.slice(i, i + LINES_PER_CLIP);
    // Reject any clip where silence gap > 14s between cues (keeps clips snappy and strictly aligned)
    const hasBigGap = slice.some((c, idx) => idx > 0 && c.startSec - slice[idx - 1].endSec > 14);
    if (hasBigGap) continue;

    // Exact start/end anchored cleanly to the spoken lines
    const startSec = Math.max(0, Math.round((slice[0].startSec - 0.15) * 100) / 100);
    const endSec = Math.round((slice[slice.length - 1].endSec + 0.3) * 100) / 100;
    const dur = endSec - startSec;
    if (dur < 3.5 || dur > 35) continue;

    const lines = slice.map((c) => ({
      speaker: movie.speaker,
      en: c.en,
      ar: "",
      pron: toArabicPron(c.en),
      startSec: c.startSec,
      endSec: c.endSec,
    }));

    const prefix = movie.gender === "male" ? "m" : "f";
    clips.push({
      id: `${prefix}-${movie.movieId}-${String(sceneIdx).padStart(4, "0")}`,
      gender: movie.gender,
      sourceType: "archive_mp4",
      movieId: movie.movieId,
      movieTitle: movie.movieTitle,
      movieTitleAr: movie.movieTitleAr,
      sceneTitle: `Scene ${sceneIdx}`,
      sceneTitleAr: `المشهد ${sceneIdx}`,
      year: movie.year,
      level: inferLevel(lines),
      genre: movie.genre,
      genreAr: movie.genreAr,
      speaker: movie.speaker,
      youtubeId: "",
      mp4Url,
      posterUrl,
      startSec,
      endSec,
      durationLabel: formatDuration(dur),
      sceneContextAr: `مشهد حقيقي متزامن بالصوت والترجمة من فيلم «${movie.movieTitleAr}» (${movie.year}).`,
      lines,
      keyVocab: extractKeyVocab(lines),
    });
    sceneIdx++;
  }
  return clips;
}

function interleaveMovies(clips) {
  const buckets = new Map();
  for (const c of clips) {
    if (!buckets.has(c.movieId)) buckets.set(c.movieId, []);
    buckets.get(c.movieId).push(c);
  }
  const lists = [...buckets.values()];
  const out = [];
  let idx = 0;
  const CHUNK = 4;
  let added = true;
  while (added) {
    added = false;
    for (const arr of lists) {
      const slice = arr.slice(idx, idx + CHUNK);
      if (slice.length > 0) {
        out.push(...slice);
        added = true;
      }
    }
    idx += CHUNK;
  }
  return out;
}

async function run() {
  const TARGET_PER_GENDER = 2520;
  const clipsByGender = { male: [], female: [] };

  for (const gender of ["male", "female"]) {
    const movies = HUMAN_SUB_MOVIES.filter((m) => m.gender === gender);
    const parsedByMovie = [];
    for (const m of movies) {
      try {
        const raw = await fetchSubtitle(m.identifier, m.sub);
        const cues = parseSubtitles(raw);
        console.log(`[${gender}] ${m.movieTitle}: ${cues.length} real human cues`);
        if (cues.length >= 40) {
          parsedByMovie.push({ movie: m, cues });
        }
      } catch (e) {
        console.warn(`[${gender}] Failed ${m.movieTitle}: ${e.message}`);
      }
    }

    const totalCues = parsedByMovie.reduce((acc, x) => acc + x.cues.length, 0);
    console.log(`[${gender}] TOTAL HUMAN CUES = ${totalCues}`);

    for (const { movie, cues } of parsedByMovie) {
      const share = Math.ceil((cues.length / Math.max(1, totalCues)) * TARGET_PER_GENDER * 1.15);
      const built = buildMovieClipsFromCues(movie, cues, share);
      clipsByGender[gender].push(...built);
    }

    if (clipsByGender[gender].length > TARGET_PER_GENDER) {
      clipsByGender[gender] = clipsByGender[gender].slice(0, TARGET_PER_GENDER);
    }
    console.log(`[${gender}] final clips = ${clipsByGender[gender].length}`);
  }

  const finalClips = [
    ...interleaveMovies(clipsByGender.male),
    ...interleaveMovies(clipsByGender.female),
  ];

  const maleTotal = finalClips.filter((c) => c.gender === "male").length;
  const femaleTotal = finalClips.filter((c) => c.gender === "female").length;

  const outObj = {
    version: 3,
    generatedAt: new Date().toISOString(),
    totalClips: finalClips.length,
    counts: { male: maleTotal, female: femaleTotal },
    clips: finalClips,
  };

  fs.writeFileSync(DATA_PATH, JSON.stringify(outObj));
  const sizeMb = (fs.statSync(DATA_PATH).size / (1024 * 1024)).toFixed(2);
  console.log(`DONE! Total clips = ${finalClips.length} (male=${maleTotal}, female=${femaleTotal}), size=${sizeMb} MB`);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
