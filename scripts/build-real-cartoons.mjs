import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.join(__dirname, "..", "data", "real-cartoons.json");
const MAX_TOTAL_EPISODES = 15000;
const PRETRANSLATE_EPISODES = 64;

const COMMON_PRON = new Map([
  ["the", "ذَ"],
  ["a", "أَ"],
  ["an", "أن"],
  ["is", "إز"],
  ["are", "آر"],
  ["was", "ووز"],
  ["were", "وير"],
  ["am", "آم"],
  ["be", "بي"],
  ["been", "بين"],
  ["in", "إن"],
  ["on", "أون"],
  ["at", "أت"],
  ["to", "تو"],
  ["for", "فور"],
  ["of", "أوڤ"],
  ["with", "وِذ"],
  ["and", "أند"],
  ["or", "أور"],
  ["but", "بات"],
  ["from", "فروم"],
  ["by", "باي"],
  ["you", "يو"],
  ["your", "يور"],
  ["we", "وي"],
  ["they", "ذاي"],
  ["he", "هي"],
  ["she", "شي"],
  ["it", "إت"],
  ["i", "آي"],
  ["me", "مي"],
  ["my", "ماي"],
  ["this", "ذِس"],
  ["that", "ذات"],
  ["what", "وات"],
  ["where", "وير"],
  ["when", "وين"],
  ["who", "هو"],
  ["why", "واي"],
  ["how", "هاو"],
  ["not", "نوت"],
  ["no", "نو"],
  ["yes", "يس"],
  ["here", "هير"],
  ["there", "ذير"],
  ["have", "هاڤ"],
  ["has", "هاز"],
  ["do", "دو"],
  ["does", "داز"],
  ["did", "ديد"],
  ["will", "ويل"],
  ["can", "كان"],
  ["could", "كود"],
  ["would", "وود"],
  ["should", "شود"],
  ["go", "گو"],
  ["come", "كام"],
  ["get", "گيت"],
  ["know", "نو"],
  ["think", "ثينك"],
  ["look", "لوك"],
  ["see", "سي"],
  ["want", "وانت"],
  ["need", "نيد"],
  ["good", "گود"],
  ["great", "گريت"],
  ["time", "تايم"],
  ["right", "رايت"],
  ["now", "ناو"],
  ["all", "أول"],
  ["one", "وان"],
  ["two", "تو"],
  ["three", "ثري"],
  ["let's", "ليتس"],
  ["i'm", "آيم"],
  ["don't", "دونت"],
  ["can't", "كانت"],
  ["won't", "وونت"],
  ["it's", "إتس"],
  ["that's", "ذاتس"],
  ["what's", "واتس"],
  ["you're", "يور"],
  ["we're", "وير"],
  ["they're", "ذير"],
  ["okay", "أوكي"],
  ["hey", "هاي"],
  ["oh", "أوه"],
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
    return stripped
      .split("-")
      .map((p) => wordToArabicPron(p))
      .filter(Boolean)
      .join(" ");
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
    ["sch", "سك"],
    ["tch", "تش"],
    ["ph", "ف"],
    ["sh", "ش"],
    ["ch", "تش"],
    ["th", "ث"],
    ["wh", "و"],
    ["qu", "كو"],
    ["ck", "ك"],
    ["ng", "نگ"],
    ["oo", "و"],
    ["ee", "ي"],
    ["ea", "ي"],
    ["ai", "اي"],
    ["ay", "اي"],
    ["oa", "و"],
    ["ou", "او"],
    ["ow", "او"],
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
    else if (ch === "p") out += "ب";
    else if (ch === "b") out += "ب";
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
  return text
    .split(/\s+/)
    .map((tok) => wordToArabicPron(tok))
    .filter(Boolean)
    .join(" ");
}

// Strict wholesome, music-free, family-friendly cartoon sources
const SERIES_SOURCES = [
  {
    seriesId: "spongebob",
    seriesAr: "سبونج بوب سكوير بانتس",
    seriesEn: "SpongeBob SquarePants",
    taglineAr: "حوارات ومغامرات كرتونية عائلية خالية من المشاهد الموسيقية",
    seriesBias: 0.0,
    identifiers: [
      "sbsp-s-1-d-1",
      "spongebob-disc-2_202506",
      "spongebob-third-100-disc-01",
      "spongebob-first-100-disc-06",
      "spongebob-next-100-disc-01",
      "spongebob-complete-fifth-season",
      "spongebob-christmas_202501",
      "spongebob-squarepants-1",
      "sbsp-friend-or-foe",
      "spongebob-fear_202606",
      "spongebob-pineapple_202610",
      "tales-from-the-deep-iso",
    ],
    matchMode: "dvd-disc",
  },
  {
    seriesId: "arthur",
    seriesAr: "آرثر",
    seriesEn: "Arthur",
    taglineAr: "مواقف مدرسية وعائلية محتشمة بإنجليزية واضحة ومناسبة للجميع",
    seriesBias: -0.1,
    identifiers: [
      "arthur-season-16-hd",
      "arthur-season-17",
      "arthur-season-18-20",
      "arthur-season-21-24",
      "11-05-baby-kate-and-the-imaginary-mystery-strangers-on-a-train",
      "13-03-arthurs-numbers-nightmare-brain-gets-hooked",
      "14-06-follow-the-bouncing-ball-buster-baxter-the-letter-from-the-sea",
    ],
    matchMode: "stem",
  },
  {
    seriesId: "ducktales",
    seriesAr: "قصص بطوطية (دَك تيلز)",
    seriesEn: "DuckTales",
    taglineAr: "مغامرات العم دهب وأبناء أخيه هيوي وديوي ولوي",
    seriesBias: 0.35,
    identifiers: ["ducktales-2017-complete-tv-series"],
    matchMode: "stem",
  },
  {
    seriesId: "magic-school-bus",
    seriesAr: "حافلة المدرسة العجيبة",
    seriesEn: "The Magic School Bus",
    taglineAr: "رحلات علمية وتعليمية ممتعة بإنجليزية سلسة ومحتشمة",
    seriesBias: 0.45,
    identifiers: [
      "the-magic-school-bus-1994-PBS",
      "msbraseason3",
      "magic-school-bus-lost-in-space",
    ],
    matchMode: "mixed",
  },
  {
    seriesId: "transformers",
    seriesAr: "المتحولون (ترانسفورمرز)",
    seriesEn: "Transformers: Beast Wars & Machines",
    taglineAr: "حوارات الروبوتات المتحولة ومغامرات الخيال العلمي النظيفة",
    seriesBias: 0.85,
    identifiers: [
      "beast-wars-transformers.-s-03-e-12",
      "Beast-Machines-1080p-Als-Replay",
      "transformers-energon-omega-supreme",
    ],
    matchMode: "mixed",
  },
  {
    seriesId: "berenstain-bears",
    seriesAr: "عائلة الدببة بيرنشتاين",
    seriesEn: "The Berenstain Bears",
    taglineAr: "قصص عائلية دافئة ولغة إنجليزية سهلة للمبتدئين",
    seriesBias: -0.45,
    identifiers: [
      "the-berenstain-bears-1985",
      "berenstain-bears-halloween-treats_202509",
    ],
    matchMode: "mixed",
  },
  {
    seriesId: "thomas",
    seriesAr: "توماس والأصدقاء",
    seriesEn: "Thomas & Friends",
    taglineAr: "مغامرات القطارات والعمل الجماعي بسرد بريطاني وإنجليزي واضح",
    seriesBias: -0.35,
    identifiers: [
      "TTTE-S8_kabillion",
      "the-greatest-stories-disc-1",
      "thomas-and-friends-wobbly-wheels-and-whistles",
      "sodor-celebration",
      "thomas-come-ride-the-rails-01",
      "thomas-tales-from-the-tracks-02",
      "thomaspbs_202404",
      "1.-best-of-thomas-us-dvd-2001_202311",
      "15a.-thomas-and-his-friends-get-along-us-dvd-anchor-bay-2004_202304",
    ],
    matchMode: "mixed",
  },
  {
    seriesId: "sonic-prime",
    seriesAr: "سونيك برايم",
    seriesEn: "Sonic Prime",
    taglineAr: "مغامرات سونيك وتيلز وناكلز عبر العوالم الموازية",
    seriesBias: 0.65,
    identifiers: ["sonic-prime-complete-series-netflix-rip-in-mkv-format_202312"],
    matchMode: "episode-code",
  },
  {
    seriesId: "avatar",
    seriesAr: "أفاتار: أسطورة آنج",
    seriesEn: "Avatar: The Last Airbender",
    taglineAr: "مغامرات العناصر الأربعة المنتقاة بعناية دون مشاهد مخالفة",
    seriesBias: 0.75,
    identifiers: ["avatar-water-1", "avatar-earth-1", "avatar-fire-1"],
    matchMode: "dvd-disc",
  },
  {
    seriesId: "talespin",
    seriesAr: "مغامرات بالو (تيل سبين)",
    seriesEn: "TaleSpin",
    taglineAr: "مغامرات الطيران والشحن في الأجواء الكلاسيكية بلغة ممتعة",
    seriesBias: 0.25,
    identifiers: ["tale-spin-1990-complete-series"],
    matchMode: "mixed",
  },
  {
    seriesId: "jackie-chan",
    seriesAr: "مغامرات جاكي شان",
    seriesEn: "Jackie Chan Adventures",
    taglineAr: "مغامرات البحث عن التمائم ومواقف الحركة النظيفة",
    seriesBias: 0.55,
    identifiers: ["jackie-chan-adventures_202503"],
    matchMode: "mixed",
  },
  {
    seriesId: "superman",
    seriesAr: "سوبرمان (سلسلة الرسوم المتحركة)",
    seriesEn: "Superman: The Animated Series",
    taglineAr: "قصص الشجاعة وإنقاذ مدينة متروبوليس بإنجليزية واضحة",
    seriesBias: 0.6,
    identifiers: ["superman-s-01-e-01-the-last-son-of-krypton-part-i"],
    matchMode: "mixed",
  },
  {
    seriesId: "wordgirl",
    seriesAr: "فتاة الكلمات (وورد غيرل)",
    seriesEn: "WordGirl",
    taglineAr: "حلقات تعليمية مصممة لتنمية المفردات الإنجليزية بأسلوب مشوق",
    seriesBias: 0.2,
    identifiers: ["wordgirl-earthdaygirl"],
    matchMode: "mixed",
  },
  {
    seriesId: "pbj-otter",
    seriesAr: "عائلة القضاعة المرحة",
    seriesEn: "PB&J Otter",
    taglineAr: "حكايات عائلية بسيطة ومشاهد حوارية واضحة للمبتدئين",
    seriesBias: -0.5,
    identifiers: ["pbj-otter-2013"],
    matchMode: "mixed",
  },
  {
    seriesId: "hot-wheels",
    seriesAr: "هوت ويلز السريع",
    seriesEn: "Hot Wheels AcceleRacers",
    taglineAr: "منافسات السباقات والعمل الجماعي بإنجليزية حماسية",
    seriesBias: 0.5,
    identifiers: [
      "hot-wheels-world-race",
      "hot-wheels-acceleracers-ignition",
      "acceleracers-speed-of-silence",
    ],
    matchMode: "mixed",
  },
  {
    seriesId: "curious-george",
    seriesAr: "جورج الفضولي",
    seriesEn: "Curious George",
    taglineAr: "حكايات لطيفة وتعلّم الاستكشاف للمبتدئين",
    seriesBias: -0.65,
    identifiers: ["tape-1_202512"],
    matchMode: "mixed",
  },
  {
    seriesId: "franklin",
    seriesAr: "فرانكلين السلحفاة",
    seriesEn: "Franklin",
    taglineAr: "قصص الصداقة والتعلّم اليومي في الغابة الهادئة",
    seriesBias: -0.6,
    identifiers: ["dvdirect-disc-00100002948_202304"],
    matchMode: "dvd-disc",
  },
  {
    seriesId: "blues-room",
    seriesAr: "عالم بلو التفاعلي",
    seriesEn: "Blue's Room",
    taglineAr: "ألغاز ومحادثات تأسيسية سهلة جداً لمستوى البداية",
    seriesBias: -0.7,
    identifiers: ["bluesroom-meet-blues-baby-bro-us"],
    matchMode: "mixed",
  },
  {
    seriesId: "pokemon",
    seriesAr: "بوكيمون",
    seriesEn: "Pokémon",
    taglineAr: "انطلاقة آش وبيكاتشو ومبارزات البوكيمون الحماسية",
    seriesBias: 0.35,
    identifiers: ["pokemon-i-choose-you-remastered-eng", "pokemonupnpremiere"],
    matchMode: "mixed",
  },
  {
    seriesId: "cyberchase",
    seriesAr: "سايبر تشيس",
    seriesEn: "Cyberchase",
    taglineAr: "ألغاز الذكاء والرياضيات بالإنجليزية",
    seriesBias: 0.4,
    identifiers: ["CyberchaseHannaScienceandHodie"],
    matchMode: "dvd-disc",
  },
  {
    seriesId: "smurfs",
    seriesAr: "السنافر الكلاسيكية",
    seriesEn: "The Smurfs",
    taglineAr: "مغامرات قرية السنافر الكلاسيكية بلغة واضحة",
    seriesBias: -0.25,
    identifiers: ["01-the-black-smurfs"],
    matchMode: "stem",
  },
];

// Strict Music & Singing Filters
const MUSIC_SYMBOL_RE = /[♪♫♬♩🎵🎶¶]/;
const MUSIC_TAG_RE =
  /(\[|\()[^\]\)]*\b(music|musical|sing|sings|singing|sang|song|songs|hum|humming|hummed|whistl|guitar|piano|drums|violin|trumpet|sax|saxophone|flute|organ|band|orchestra|choir|chorus|chant|rap|beat|tune|melody|jingle|theme song|intro music|outro music|fanfare|upbeat|lullaby|opera|karaoke|concert|instrument|accordion|banjo|ukulele)\b[^\]\)]*(\]|\))/i;
const MUSIC_TEXT_RE =
  /\b(sing|sings|sang|singing|song|songs|lyric|lyrics|melody|tune|chorus|humming|hummed|whistling|karaoke|concert|orchestra|symphony|opera|choir|guitar|piano|violin|drums|trumpet|saxophone|flute|accordion|ukulele|banjo|hip-hop|disco|rock and roll|lullaby|noodle dance|la la|tra la|doo wop|fa la|cha cha|cha-cha)\b/i;

// Strict Modesty / Revealing Clothing / Romance Filters
const IMMODEST_TEXT_RE =
  /\b(bikini|bikinis|swimsuit|swimsuits|swimwear|bathing suit|sunbathe|sunbathing|tanning|goo lagoon|beach|beaches|poolside|mermaid|mermaids|underwear|underpants|undies|ripped pants|lingerie|bra|panties|naked|nude|nudity|undress|undressing|strip|stripping|topless|shirtless|cleavage|skimpy|sexy|hottie|babe|supermodel|runway|beauty pageant|pageant|prom|cheerleader|cheerleading|ballerina|ballet|tutu|miniskirt|lipstick|mascara|makeup|makeover|manicure|pedicure|salon|spa|massage|locker room|changing room|shower|bathtub|bathrobe|towel|pajamas|nightgown|girlfriend|boyfriend|kiss|kisses|kissing|smooch|romance|romantic|valentine|crush|flirt|flirting|dating|date night|belly dance|ember island|cave of two lovers|serpent's pass)\b/i;

// Episode titles to exclude outright
const BANNED_TITLE_RE =
  /\b(musical|sing|singing|song|concert|band geeks|jellyfish jam|karaoke|choir|symphony|opera|rock band|dance party|noodle dance|headband|prom|ballet|ballerina|tutu|pageant|beauty|fashion|makeover|slumber party|girl's night|girls night|girlfriend|boyfriend|valentine|kiss|romance|dating|crush|wedding|bride|beach|goo lagoon|ripped pants|musclebob|lifeguard|mermaid|swim|pool|sun|bikini|ember island|tales of ba sing se|cave of two lovers|painted lady|the fortune teller|rouge)\b/i;

function archiveUrl(identifier, filePath) {
  const encodedPath = filePath
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");
  return `https://archive.org/download/${encodeURIComponent(identifier)}/${encodedPath}`;
}

function parseSrtTimestamp(raw) {
  const m = raw.trim().match(/^(\d+):(\d+):(\d+)[,.](\d+)$/);
  if (!m) return NaN;
  const h = Number(m[1]);
  const min = Number(m[2]);
  const s = Number(m[3]);
  const ms = Number(m[4].padEnd(3, "0").slice(0, 3));
  return h * 3600 + min * 60 + s + ms / 1000;
}

function inspectAndCleanCue(rawLines) {
  const rawJoined = rawLines
    .join(" ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\{\\[^}]+\}/g, " ")
    .trim();

  const isMusic = MUSIC_SYMBOL_RE.test(rawJoined) || MUSIC_TAG_RE.test(rawJoined);
  const isRawImmodest = IMMODEST_TEXT_RE.test(rawJoined);

  let txt = rawJoined
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[♪♫♬♩🎵🎶¶■►★☆•]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  txt = txt.replace(/^[A-Z0-9 .'-]{2,18}:\s+/, "").trim();
  txt = txt.replace(/^[-–—]\s*/, "").trim();

  if (!txt || !/[a-zA-Z]{2,}/.test(txt) || txt.length < 4) {
    return { flagged: isMusic || isRawImmodest, text: "" };
  }
  if (/subtitles|synced by|encoded by|rip by|www\.|http|\.com/i.test(txt)) {
    return { flagged: isMusic || isRawImmodest, text: "" };
  }

  const letters = txt.replace(/[^a-zA-Z]/g, "");
  if (letters.length >= 6 && letters === letters.toUpperCase()) {
    txt = txt.charAt(0).toUpperCase() + txt.slice(1).toLowerCase();
    txt = txt.replace(/\bi\b/g, "I").replace(/\bi'([a-z])/g, "I'$1");
  }

  const cueFlagged =
    isMusic ||
    isRawImmodest ||
    MUSIC_TEXT_RE.test(txt) ||
    IMMODEST_TEXT_RE.test(txt);

  return {
    flagged: cueFlagged,
    text: cueFlagged ? "" : txt,
  };
}

function parseSrt(srtText) {
  const blocks = srtText.replace(/^\uFEFF/, "").split(/\r?\n\r?\n+/);
  const cleanCues = [];
  const hazardZones = [];

  for (const block of blocks) {
    const lines = block.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (lines.length < 2) continue;
    const timeLineIdx = lines.findIndex((l) => l.includes("-->"));
    if (timeLineIdx === -1) continue;
    const [startRaw, endRaw] = lines[timeLineIdx].split("-->");
    const startSec = parseSrtTimestamp(startRaw);
    const endSec = parseSrtTimestamp((endRaw || "").trim().split(/\s+/)[0]);
    if (!Number.isFinite(startSec) || !Number.isFinite(endSec) || endSec <= startSec) {
      continue;
    }

    const { flagged, text } = inspectAndCleanCue(lines.slice(timeLineIdx + 1));
    if (flagged) {
      hazardZones.push([Math.max(0, startSec - 2.0), endSec + 2.0]);
      continue;
    }
    if (!text) continue;

    cleanCues.push({
      startSec: Number(startSec.toFixed(2)),
      endSec: Number(Math.min(startSec + 8.5, endSec).toFixed(2)),
      en: text,
    });
  }

  const merged = [];
  for (const c of cleanCues) {
    const prev = merged[merged.length - 1];
    if (prev && prev.en === c.en && c.startSec - prev.endSec < 1.2) {
      prev.endSec = c.endSec;
      continue;
    }
    merged.push(c);
  }
  return { cleanCues: merged, hazardZones };
}

function overlapsHazard(wStart, wEnd, hazardZones) {
  for (let i = 0; i < hazardZones.length; i++) {
    const [hs, he] = hazardZones[i];
    if (hs < wEnd && he > wStart) return true;
  }
  return false;
}

/**
 * Extracts crisp, strictly non-overlapping, music-free, modest 6–10s dialogue clips
 * across each clean episode, then groups every 10 clips into one chapter pack.
 */
function buildChronological10ClipChapters(cleanCues, hazardZones, episodeDurSec) {
  if (cleanCues.length < 18) return [];
  const introMargin = episodeDurSec >= 520 ? 55 : 38;
  const outroMargin = episodeDurSec >= 520 ? 45 : 30;

  const safeStart = Math.max(introMargin, cleanCues[0].startSec);
  const safeEnd = Math.min(
    episodeDurSec - outroMargin,
    cleanCues[cleanCues.length - 1].endSec,
  );
  if (safeEnd - safeStart < 110) return [];

  const allClips = [];
  let cursor = safeStart;
  let cueIdx = 0;

  while (cursor + 4.8 <= safeEnd) {
    while (cueIdx < cleanCues.length && cleanCues[cueIdx].endSec <= cursor + 0.15) {
      cueIdx++;
    }
    if (cueIdx >= cleanCues.length) break;

    const anchorCue = cleanCues[cueIdx];
    const wStart = Number(Math.max(cursor, anchorCue.startSec - 0.3).toFixed(2));
    if (wStart + 4.6 > safeEnd) break;

    // 5.2s .. 6.85s target clip duration -> compact focused spoken English exchanges
    const targetDur = 5.2 + (allClips.length % 4) * 0.55;
    const hardMaxEnd = Math.min(safeEnd, wStart + targetDur);

    const inside = [];
    for (let k = cueIdx; k < cleanCues.length; k++) {
      const c = cleanCues[k];
      if (c.startSec >= hardMaxEnd - 0.2) break;
      if (c.endSec > wStart + 0.15) {
        inside.push(c);
      }
      if (inside.length >= 5) break;
    }

    if (inside.length === 0) {
      cursor = Math.max(cursor + 3.5, anchorCue.endSec + 0.25);
      continue;
    }

    const lastLineEnd = inside[inside.length - 1].endSec;
    const wEnd = Number(
      Math.min(hardMaxEnd, Math.max(wStart + 4.6, lastLineEnd + 0.35)).toFixed(2),
    );
    const clipDur = Number((wEnd - wStart).toFixed(1));

    if (clipDur < 4.5 || overlapsHazard(wStart, wEnd, hazardZones)) {
      cursor = wStart + 3.5;
      continue;
    }

    const trimmedLines = inside
      .map((c) => ({
        startSec: Number(Math.max(wStart, c.startSec).toFixed(2)),
        endSec: Number(Math.min(wEnd, Math.max(wStart + 0.55, c.endSec)).toFixed(2)),
        en: c.en,
      }))
      .filter((c) => c.endSec - c.startSec >= 0.3 && c.en.length >= 4);

    const totalWords = trimmedLines.reduce(
      (sum, l) => sum + l.en.split(/\s+/).length,
      0,
    );

    if (trimmedLines.length >= 1 && totalWords >= 3) {
      allClips.push({
        startSec: wStart,
        endSec: wEnd,
        durationSec: clipDur,
        lines: trimmedLines,
      });
      cursor = wEnd + 0.25; // strictly non-overlapping advance
    } else {
      cursor = wStart + 3.5;
    }
  }

  const chapters = [];
  const totalChapters = Math.floor(allClips.length / 10);
  for (let ch = 0; ch < totalChapters; ch++) {
    const slice = allClips.slice(ch * 10, (ch + 1) * 10).map((clip, i) => ({
      partNumber: i + 1,
      partTitleAr: `المشهد ${i + 1}`,
      partTitleEn: `Clip ${i + 1}`,
      ...clip,
    }));
    chapters.push({
      chapterIndex: ch + 1,
      totalChapters,
      parts: slice,
    });
  }
  return chapters;
}

function computeComplexityScore(parts, seriesBias) {
  let totalWords = 0;
  let totalChars = 0;
  let totalCues = 0;
  let longWords = 0;
  let totalDur = 0;

  for (const p of parts) {
    totalDur += Math.max(1, p.durationSec);
    for (const l of p.lines) {
      totalCues++;
      const tokens = l.en.trim().split(/\s+/).filter(Boolean);
      totalWords += tokens.length;
      for (const tok of tokens) {
        const cleanLen = tok.replace(/[^a-zA-Z]/g, "").length;
        totalChars += cleanLen;
        if (cleanLen >= 7) longWords++;
      }
    }
  }

  const avgWordsPerCue = totalWords / Math.max(1, totalCues);
  const avgWordLen = totalChars / Math.max(1, totalWords);
  const longWordRatio = longWords / Math.max(1, totalWords);
  const wordsPerSec = totalWords / Math.max(1, totalDur);

  return (
    avgWordsPerCue * 0.45 +
    avgWordLen * 1.4 +
    longWordRatio * 8.0 +
    wordsPerSec * 1.15 +
    seriesBias
  );
}

function cleanEpisodeTitle(rawName) {
  let s = path.basename(rawName, path.extname(rawName));
  s = s.replace(/\.ia$/, "");
  s = s.replace(/\s*\(1080p.*?\)/i, "");
  s = s.replace(/\s*\(720p.*?\)/i, "");
  s = s.replace(/\s*\(480p.*?\)/i, "");
  s = s.replace(/\s*\(HD\)/i, "");
  s = s.replace(/1080p\.BluRay\.x265-RARBG/i, "");
  s = s.replace(/-b0uVtS7nrCA/i, "");
  s = s.replace(/\s*-\s*Full Episode/i, "");
  s = s.replace(/_/g, " ");
  s = s.replace(/\s+/g, " ").trim();
  return s;
}

function normalizeSrtStem(name) {
  return name
    .replace(/(\.eng(?:\([^)]*\))?|\.en|\.CC1)*\.srt$/i, "")
    .replace(/\s*\[Without Arthur Easter Egg\]$/i, "")
    .replace(/\s*\[With Arthur Easter Egg\]$/i, "")
    .trim();
}

function formatRank(fmt) {
  if (fmt === "h.264 IA") return 3;
  if (fmt === "h.264") return 2;
  return 1;
}

function findMatchedPairs(identifier, files, matchMode) {
  const mp4s = files.filter(
    (f) =>
      /\.mp4$/i.test(f.name || "") &&
      Number(f.length) >= 240 &&
      Number(f.length) <= 7500 &&
      !/^TH\d+~1/i.test(path.basename(f.name || "")) &&
      !/thumbs\//i.test(f.name || ""),
  );

  const bestMp4Map = new Map();
  for (const f of mp4s) {
    const stem = f.name.replace(/\.ia\.mp4$/i, ".mp4");
    const existing = bestMp4Map.get(stem);
    if (!existing || formatRank(f.format) > formatRank(existing.format)) {
      bestMp4Map.set(stem, f);
    }
  }
  const uniqueMp4s = [...bestMp4Map.values()];

  const srts = files.filter(
    (f) =>
      /\.srt$/i.test(f.name || "") &&
      Number(f.size) > 350 &&
      !/\.asr\./i.test(f.name || "") &&
      !/\[With Arthur Easter Egg\]/i.test(f.name || "") &&
      !/^TH[A-Z0-9]+~1/i.test(path.basename(f.name || "")) &&
      !/\.(ar|es|fr|de|ru|zh|ja|pt|it|ko|pl|tr|cs|nl|sv)\./i.test(f.name || ""),
  );

  const pairs = [];
  const pairedVidNames = new Set();

  const tryDvdDisc = () => {
    for (const srt of srts) {
      const m = srt.name.match(/^(.*)\.disc(\d*)\.srt$/i);
      if (!m) continue;
      const prefix = m[1];
      const trackNum = m[2];
      if (!trackNum) {
        const hasNumbered = srts.some(
          (other) =>
            other.name.toLowerCase().startsWith(`${prefix.toLowerCase()}.disc`) &&
            /\.disc\d+\.srt$/i.test(other.name),
        );
        if (hasNumbered) continue;
      }
      const targetName = trackNum ? `${prefix}${trackNum}.mp4` : `${prefix}.mp4`;
      const vid = uniqueMp4s.find(
        (v) =>
          v.name.replace(/\.ia\.mp4$/i, ".mp4").toLowerCase() ===
          targetName.toLowerCase(),
      );
      if (vid && !pairedVidNames.has(vid.name)) {
        pairedVidNames.add(vid.name);
        pairs.push({
          vid,
          srt,
          rawTitle: trackNum
            ? `${cleanEpisodeTitle(vid.name)} (Part ${trackNum})`
            : cleanEpisodeTitle(vid.name),
        });
      }
    }
  };

  const tryStem = () => {
    for (const vid of uniqueMp4s) {
      if (pairedVidNames.has(vid.name)) continue;
      const cleanPath = vid.name.replace(/\.ia\.mp4$/i, "").replace(/\.mp4$/i, "");
      const srt = srts.find((s) => normalizeSrtStem(s.name) === cleanPath);
      if (srt) {
        pairedVidNames.add(vid.name);
        pairs.push({ vid, srt, rawTitle: cleanEpisodeTitle(vid.name) });
      }
    }
  };

  if (matchMode === "dvd-disc") {
    tryDvdDisc();
  } else if (matchMode === "episode-code") {
    const sorted = [...uniqueMp4s].sort(
      (a, b) =>
        (/English Only Files/i.test(b.name) ? 1 : 0) -
        (/English Only Files/i.test(a.name) ? 1 : 0),
    );
    const seenCodes = new Set();
    for (const vid of sorted) {
      const m = vid.name.match(/(S\d{2}E\d{2})/i);
      if (!m) continue;
      const code = m[1].toUpperCase();
      if (seenCodes.has(code)) continue;
      const srt = srts.find((s) => s.name.toUpperCase().includes(code));
      if (srt) {
        seenCodes.add(code);
        pairedVidNames.add(vid.name);
        pairs.push({ vid, srt, rawTitle: cleanEpisodeTitle(vid.name) });
      }
    }
  } else if (matchMode === "mixed") {
    tryStem();
    tryDvdDisc();
  } else {
    tryStem();
  }

  const thumbFiles = files.filter((f) => /\.thumbs\/.*\.jpg$/i.test(f.name || ""));
  return pairs.map((p) => {
    const stem = path
      .basename(p.vid.name)
      .replace(/\.ia\.mp4$/i, "")
      .replace(/\.mp4$/i, "");
    const foundThumb = thumbFiles.find((t) => t.name.includes(`/${stem}_`));
    const posterUrl = foundThumb
      ? archiveUrl(identifier, foundThumb.name)
      : `https://archive.org/services/img/${encodeURIComponent(identifier)}`;
    return { ...p, posterUrl };
  });
}

const translationCache = new Map();

async function translateChunkPost(slice) {
  const joined = slice.map((line) => line.replace(/\r?\n/g, " ")).join("\n");
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const r = await fetch(
        "https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=ar&dt=t",
        {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
          body: new URLSearchParams({ q: joined }),
          signal: AbortSignal.timeout(9000),
        },
      );
      if (r.status === 429) {
        await new Promise((res) => setTimeout(res, 1000 * (attempt + 1)));
        continue;
      }
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      const data = await r.json();
      const translatedFull = (data?.[0] || []).map((seg) => seg[0] || "").join("");
      const splitLines = translatedFull.split(/\r?\n/);
      if (splitLines.length === slice.length) {
        return splitLines.map((l, idx) => l.trim() || slice[idx]);
      }
      if (slice.length > 1) {
        const mid = Math.ceil(slice.length / 2);
        const left = await translateChunkPost(slice.slice(0, mid));
        const right = await translateChunkPost(slice.slice(mid));
        return [...left, ...right];
      }
      return [translatedFull.trim() || slice[0]];
    } catch {
      if (attempt === 1) return slice;
    }
  }
  return slice;
}

async function translateBatchToArabic(texts) {
  const results = new Array(texts.length).fill("");
  const missingIndices = [];
  const missingTexts = [];

  for (let i = 0; i < texts.length; i++) {
    const t = texts[i].trim();
    if (!t) continue;
    if (translationCache.has(t)) {
      results[i] = translationCache.get(t);
    } else {
      missingIndices.push(i);
      missingTexts.push(t);
    }
  }

  if (missingTexts.length === 0) return results;

  const CHUNK = 30;
  const jobs = [];
  for (let off = 0; off < missingTexts.length; off += CHUNK) {
    jobs.push({ off, slice: missingTexts.slice(off, off + CHUNK) });
  }

  const WORKERS = 8;
  let nextJob = 0;
  await Promise.all(
    Array.from({ length: WORKERS }, async () => {
      while (nextJob < jobs.length) {
        const job = jobs[nextJob++];
        const translated = await translateChunkPost(job.slice);
        for (let k = 0; k < job.slice.length; k++) {
          const ar = translated[k] || job.slice[k];
          translationCache.set(job.slice[k], ar);
          results[missingIndices[job.off + k]] = ar;
        }
      }
    }),
  );

  return results;
}

async function run() {
  console.log("Fetching verified modest, music-free real cartoons from Archive.org...");
  const collectedChapters = [];
  const seenSourceKeys = new Set();

  for (const series of SERIES_SOURCES) {
    let seriesChapterCount = 0;
    let rejectedByFilter = 0;

    for (const id of series.identifiers) {
      try {
        const meta = await fetch(`https://archive.org/metadata/${id}`, {
          signal: AbortSignal.timeout(12000),
        }).then((r) => r.json());
        const files = meta.files || [];
        const pairs = findMatchedPairs(id, files, series.matchMode);
        console.log(`  [${series.seriesId}] ${id}: ${pairs.length} candidate files`);

        for (let i = 0; i < pairs.length; i += 20) {
          const batch = pairs.slice(i, i + 20);
          const builtBatch = await Promise.all(
            batch.map(async (pair) => {
              try {
                if (BANNED_TITLE_RE.test(pair.rawTitle)) {
                  rejectedByFilter++;
                  return [];
                }
                const dedupKey = `${series.seriesId}:${pair.rawTitle.toLowerCase()}:${Math.round((Number(pair.vid.length) || 0) / 10)}`;
                if (seenSourceKeys.has(dedupKey)) return [];
                seenSourceKeys.add(dedupKey);

                const srtUrl = archiveUrl(id, pair.srt.name);
                const srtText = await fetch(srtUrl, {
                  signal: AbortSignal.timeout(6500),
                }).then((r) => (r.ok ? r.text() : ""));
                if (!srtText || srtText.length < 400) return [];

                const { cleanCues, hazardZones } = parseSrt(srtText);
                const epDur = Number(pair.vid.length) || 600;
                const lastCueTime = cleanCues[cleanCues.length - 1]?.endSec ?? 0;
                if (lastCueTime > epDur + 25 || lastCueTime < epDur * 0.25) {
                  return [];
                }
                if (hazardZones.length > cleanCues.length * 0.45) {
                  rejectedByFilter++;
                  return [];
                }

                const chapters = buildChronological10ClipChapters(
                  cleanCues,
                  hazardZones,
                  epDur,
                );
                if (!chapters.length) return [];

                return chapters.map((ch) => ({
                  series,
                  identifier: id,
                  vidName: pair.vid.name,
                  rawTitle:
                    ch.totalChapters > 1
                      ? `${pair.rawTitle} — Part ${ch.chapterIndex}/${ch.totalChapters}`
                      : pair.rawTitle,
                  baseTitle: pair.rawTitle,
                  chapterIndex: ch.chapterIndex,
                  totalChapters: ch.totalChapters,
                  epDur: Math.round(epDur),
                  posterUrl: pair.posterUrl,
                  parts: ch.parts,
                  score: computeComplexityScore(ch.parts, series.seriesBias),
                }));
              } catch {
                return [];
              }
            }),
          );

          for (const chapters of builtBatch) {
            for (const item of chapters) {
              seriesChapterCount++;
              collectedChapters.push(item);
            }
          }
        }
      } catch (err) {
        console.log(`  WARN ${id}:`, err.message);
      }
    }
    console.log(
      `-> Series ${series.seriesId}: ${seriesChapterCount} clean 10-clip episodes (${seriesChapterCount * 10} clips, filtered ${rejectedByFilter} musical/immodest)`,
    );
  }

  console.log(
    `\nTotal clean modest, music-free 10-clip chapters found: ${collectedChapters.length} (${collectedChapters.length * 10} clips)`,
  );

  // Select up to MAX_TOTAL_EPISODES balanced across series first
  const bySeriesAll = new Map();
  for (const ep of collectedChapters) {
    if (!bySeriesAll.has(ep.series.seriesId)) bySeriesAll.set(ep.series.seriesId, []);
    bySeriesAll.get(ep.series.seriesId).push(ep);
  }
  for (const list of bySeriesAll.values()) {
    list.sort((a, b) => a.score - b.score);
  }

  let selectedPool = [];
  if (collectedChapters.length <= MAX_TOTAL_EPISODES) {
    selectedPool = collectedChapters;
  } else {
    // Round-robin balanced pull from series preserving full difficulty spread
    const seriesCursors = new Map([...bySeriesAll.keys()].map((k) => [k, 0]));
    while (selectedPool.length < MAX_TOTAL_EPISODES) {
      let added = false;
      for (const s of SERIES_SOURCES) {
        const list = bySeriesAll.get(s.seriesId);
        if (!list) continue;
        const pos = seriesCursors.get(s.seriesId) || 0;
        if (pos < list.length) {
          selectedPool.push(list[pos]);
          seriesCursors.set(s.seriesId, pos + 1);
          added = true;
          if (selectedPool.length >= MAX_TOTAL_EPISODES) break;
        }
      }
      if (!added) break;
    }
  }

  // Sort globally by linguistic complexity score and grade evenly into the 4 levels (A1 -> A2 -> B1 -> B2)
  selectedPool.sort((a, b) => a.score - b.score);
  const N = selectedPool.length;
  const levelBuckets = [[], [], [], []];
  for (let i = 0; i < N; i++) {
    const lvl = Math.min(3, Math.floor((i * 4) / N));
    selectedPool[i].level = lvl;
    levelBuckets[lvl].push(selectedPool[i]);
  }

  // Within each of the 4 levels (A1, A2, B1, B2), interleave cleanly across series while preserving progressive difficulty!
  const orderedFinal = [];
  for (let lvl = 0; lvl < 4; lvl++) {
    const bucket = levelBuckets[lvl];
    const perSeries = new Map();
    for (const item of bucket) {
      const sid = item.series.seriesId;
      if (!perSeries.has(sid)) perSeries.set(sid, []);
      perSeries.get(sid).push(item);
    }
    let round = 0;
    while (true) {
      let addedInRound = false;
      for (const s of SERIES_SOURCES) {
        const arr = perSeries.get(s.seriesId);
        if (arr && round < arr.length) {
          orderedFinal.push(arr[round]);
          addedInRound = true;
        }
      }
      if (!addedInRound) break;
      round++;
    }
  }

  const lvlCounts = [
    levelBuckets[0].length,
    levelBuckets[1].length,
    levelBuckets[2].length,
    levelBuckets[3].length,
  ];
  console.log(
    `Selected & graded ${orderedFinal.length} episodes (${orderedFinal.length * 10} clips). Level distribution: A1=${lvlCounts[0]}, A2=${lvlCounts[1]}, B1=${lvlCounts[2]}, B2=${lvlCounts[3]}`,
  );
  console.log("Translating unique titles to Arabic...");

  const uniqueBaseTitles = [...new Set(orderedFinal.map((e) => e.baseTitle))];
  const translatedUniqueTitles = await translateBatchToArabic(uniqueBaseTitles);
  const titleMap = new Map(
    uniqueBaseTitles.map((t, i) => [t, translatedUniqueTitles[i] || t]),
  );

  const finalEpisodes = new Array(orderedFinal.length);
  for (let i = 0; i < orderedFinal.length; i++) {
    const ep = orderedFinal[i];
    const epNum = i + 1;
    const translatedBase = titleMap.get(ep.baseTitle) || ep.baseTitle;
    const arabicTitle =
      ep.totalChapters > 1
        ? `${ep.series.seriesAr}: ${translatedBase} (الجزء ${ep.chapterIndex} من ${ep.totalChapters})`
        : `${ep.series.seriesAr}: ${translatedBase}`;

    const enrichedParts = ep.parts.map((p) => ({
      ...p,
      partTitleAr: `${ep.series.seriesAr} · المشهد ${p.partNumber}`,
      lines: p.lines.map((l) => ({
        ...l,
        ar: "",
        pron: toArabicPron(l.en),
      })),
    }));

    const totalClipDurationSec = Math.round(
      enrichedParts.reduce((sum, p) => sum + p.durationSec, 0),
    );

    finalEpisodes[i] = {
      id: `real-${String(epNum).padStart(5, "0")}`,
      index: epNum,
      seriesId: ep.series.seriesId,
      seriesAr: ep.series.seriesAr,
      seriesEn: ep.series.seriesEn,
      level: ep.level,
      title: ep.rawTitle,
      arabicTitle,
      descriptionAr: `${ep.series.taglineAr} — ١٠ مشاهد منتقاة خالية من الموسيقى (${totalClipDurationSec} ثانية).`,
      videoUrl: archiveUrl(ep.identifier, ep.vidName),
      posterUrl: ep.posterUrl,
      totalClipDurationSec,
      fullEpisodeDurationSec: ep.epDur,
      partCount: 10,
      parts: enrichedParts,
    };
  }

  // Pre-translate top PRETRANSLATE_EPISODES across A1 + sample of A2, B1, B2
  const preIndices = [];
  for (let i = 0; i < Math.min(32, finalEpisodes.length); i++) preIndices.push(i);
  for (const lvlStart of [lvlCounts[0], lvlCounts[0] + lvlCounts[1], lvlCounts[0] + lvlCounts[1] + lvlCounts[2]]) {
    for (let k = 0; k < 10; k++) {
      if (lvlStart + k < finalEpisodes.length) preIndices.push(lvlStart + k);
    }
  }
  const uniquePre = [...new Set(preIndices)].slice(0, PRETRANSLATE_EPISODES);
  console.log(`Pre-translating lines for ${uniquePre.length} showcase episodes across all 4 levels...`);

  for (let i = 0; i < uniquePre.length; i += 8) {
    const batchIdxs = uniquePre.slice(i, i + 8);
    await Promise.all(
      batchIdxs.map(async (epIdx) => {
        const ep = finalEpisodes[epIdx];
        const cueTexts = [];
        for (const p of ep.parts) {
          for (const l of p.lines) cueTexts.push(l.en);
        }
        const translated = await translateBatchToArabic(cueTexts);
        let cursor = 0;
        for (const p of ep.parts) {
          for (const l of p.lines) {
            l.ar = translated[cursor++] || "";
          }
        }
      }),
    );
  }

  const seriesMeta = SERIES_SOURCES.map((s) => {
    const count = finalEpisodes.filter((e) => e.seriesId === s.seriesId).length;
    return {
      id: s.seriesId,
      nameAr: s.seriesAr,
      nameEn: s.seriesEn,
      taglineAr: s.taglineAr,
      episodeCount: count,
    };
  }).filter((s) => s.episodeCount > 0);

  const payload = {
    generatedAt: new Date().toISOString(),
    totalEpisodes: finalEpisodes.length,
    totalClips: finalEpisodes.length * 10,
    levelCounts: lvlCounts,
    series: seriesMeta,
    episodes: finalEpisodes,
  };

  fs.writeFileSync(OUT_FILE, JSON.stringify(payload), "utf8");
  console.log(
    `\nSaved ${finalEpisodes.length} clean real cartoon episodes (${finalEpisodes.length * 10} clips) to ${OUT_FILE}`,
  );
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
