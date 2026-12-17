import { getCoverPalette } from "../lib/communityStories";
import { cn } from "../lib/utils";

export const STORY_LEVEL_CODES = ["A1", "A2", "B1", "B2", "C1", "C2"];

const STORY_CARD_PALETTES = [
  {
    bg: "linear-gradient(180deg, #4B5B56 0%, #262F2C 100%)",
    border: "rgba(255, 255, 255, 0.12)",
  },
  {
    bg: "linear-gradient(180deg, #6B4256 0%, #341F29 100%)",
    border: "rgba(255, 255, 255, 0.12)",
  },
  {
    bg: "linear-gradient(180deg, #625A3F 0%, #302C1F 100%)",
    border: "rgba(255, 255, 255, 0.12)",
  },
  {
    bg: "linear-gradient(180deg, #334960 0%, #1B2633 100%)",
    border: "rgba(255, 255, 255, 0.12)",
  },
  {
    bg: "linear-gradient(180deg, #634B39 0%, #31251C 100%)",
    border: "rgba(255, 255, 255, 0.12)",
  },
  {
    bg: "linear-gradient(180deg, #36564B 0%, #1B2C26 100%)",
    border: "rgba(255, 255, 255, 0.12)",
  },
] as const;

const JA_ZH_KEYWORD_GLYPHS: Array<[RegExp, string]> = [
  [/morning|صباح|فجر|dawn/i, "朝"],
  [/cat|قطة|قط/i, "猫"],
  [/rain|مطر|ممطر/i, "雨"],
  [/station|train|محطة|قطار|طريق|way|road/i, "駅"],
  [/home|house|room|بيت|منزل|غرفة/i, "家"],
  [/night|evening|dark|مساء|ليل|مظلم/i, "夜"],
  [/book|library|كتاب|مكتبة|دفتر|notebook/i, "書"],
  [/sea|ocean|harbor|boat|بحر|ميناء|قارب/i, "海"],
  [/bread|dinner|kitchen|soup|tea|coffee|خبز|عشاء|مطبخ|شاي|قهوة/i, "食"],
  [/tree|forest|garden|leaf|شجرة|غابة|حديقة/i, "森"],
  [/flower|seed|bee|زهرة|بذور|نحل/i, "花"],
  [/star|sky|cloud|نجم|سماء|غيمة/i, "星"],
  [/clock|watch|time|minute|ساعة|وقت/i, "時"],
  [/school|class|lesson|teacher|مدرسة|صف|درس|معلم/i, "校"],
  [/music|piano|guitar|violin|موسيقى|بيانو|غيتار|كمان/i, "音"],
  [/friend|family|baby|grandma|صديق|أسرة|مولود|عائلة/i, "友"],
  [/snow|winter|ثلج|شتاء/i, "雪"],
  [/river|water|fountain|نهر|ماء|نافورة/i, "川"],
  [/mountain|hill|جبل|تل/i, "山"],
  [/bird|wing|عصفور|طائر|جناح/i, "鳥"],
  [/dog|كلب/i, "犬"],
  [/key|door|window|مفتاح|باب|نافذة/i, "鍵"],
  [/city|street|market|مدينة|شارع|سوق/i, "街"],
  [/letter|postcard|map|رسالة|خريطة|بطاقة/i, "文"],
  [/sun|light|lantern|شمس|ضوء|فانوس/i, "光"],
];

const KO_KEYWORD_GLYPHS: Array<[RegExp, string]> = [
  [/morning|صباح/i, "아침"],
  [/cat|قط/i, "고양이"],
  [/rain|مطر/i, "비"],
  [/station|train|محطة|قطار/i, "역"],
  [/home|house|بيت|منزل/i, "집"],
  [/night|evening|ليل|مساء/i, "밤"],
  [/book|كتاب|مكتبة/i, "책"],
  [/sea|ocean|بحر/i, "바다"],
  [/school|مدرسة|صف/i, "학교"],
  [/friend|صديق/i, "친구"],
];

const JA_FALLBACK_GLYPHS = ["話", "語", "心", "道", "風", "声", "夢", "旅", "窓", "灯"];
const KO_FALLBACK_GLYPHS = ["글", "말", "길", "꿈", "빛", "별", "봄", "집"];

function hashSeed(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = (h * 31 + seed.charCodeAt(i)) >>> 0;
  }
  return h;
}

function pickPalette(id: string, title: string, coverPreset?: string) {
  if (coverPreset) {
    const preset = getCoverPalette(coverPreset);
    return { bg: preset.bg, border: preset.border };
  }
  const num = Number(id);
  if (Number.isInteger(num) && num > 0) {
    return STORY_CARD_PALETTES[num % STORY_CARD_PALETTES.length];
  }
  return STORY_CARD_PALETTES[hashSeed(`${id}:${title}`) % STORY_CARD_PALETTES.length];
}

export function estimateStoryMinutes(wordCount?: number, parts?: number): number {
  if (wordCount && wordCount > 0) {
    return Math.max(2, Math.min(90, Math.round(wordCount / 110)));
  }
  if (parts && parts > 0) {
    return Math.max(2, Math.round(parts * 0.6));
  }
  return 5;
}

export function pickStoryGlyph(
  id: string,
  title: string,
  alt: string,
  lang = "en",
): { glyph: string; isLong: boolean } {
  const norm = lang.trim().toLowerCase().split("-")[0];
  const combined = `${title} ${alt}`.trim();

  if (norm === "ja" || norm === "zh" || norm === "yue") {
    const kanjiMatch = title.match(/[\u4e00-\u9faf]/);
    if (kanjiMatch) return { glyph: kanjiMatch[0], isLong: false };
    for (const [re, glyph] of JA_ZH_KEYWORD_GLYPHS) {
      if (re.test(combined)) return { glyph, isLong: false };
    }
    return {
      glyph: JA_FALLBACK_GLYPHS[hashSeed(`${id}:${title}`) % JA_FALLBACK_GLYPHS.length],
      isLong: false,
    };
  }

  if (norm === "ko") {
    const hangulMatch = title.match(/[\uac00-\ud7af]/);
    if (hangulMatch) return { glyph: hangulMatch[0], isLong: false };
    for (const [re, glyph] of KO_KEYWORD_GLYPHS) {
      if (re.test(combined)) return { glyph, isLong: glyph.length > 1 };
    }
    return {
      glyph: KO_FALLBACK_GLYPHS[hashSeed(`${id}:${title}`) % KO_FALLBACK_GLYPHS.length],
      isLong: false,
    };
  }

  if (
    norm === "ar" ||
    norm === "fa" ||
    norm === "ur" ||
    norm === "ps" ||
    norm === "hi" ||
    norm === "bn" ||
    norm === "th" ||
    norm === "am" ||
    norm === "ta" ||
    norm === "mr" ||
    norm === "te" ||
    norm === "ne" ||
    norm === "ka" ||
    norm === "gu" ||
    norm === "kn" ||
    norm === "my" ||
    norm === "ml" ||
    norm === "km" ||
    norm === "si"
  ) {
    const clean = title.replace(/[^\p{L}\s]/gu, "").trim();
    const firstWord = clean.split(/\s+/)[0] || "S";
    const chars = Array.from(firstWord);
    return { glyph: chars.slice(0, 2).join(""), isLong: chars.length > 1 };
  }

  const stopWords = new Set([
    "a", "an", "the", "le", "la", "les", "un", "une", "el", "los", "las", "der", "die", "das",
    "il", "lo", "bir", "on", "in", "at", "of", "to",
  ]);
  const words = title
    .replace(/[^\p{L}\p{N}\s'-]/gu, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const meaningful = words.filter((w) => !stopWords.has(w.toLowerCase()));
  const chosen = meaningful.length > 0 ? meaningful : words;
  if (chosen.length >= 2) {
    const mono = (chosen[0][0] + chosen[1][0]).toUpperCase();
    return { glyph: mono, isLong: true };
  }
  if (chosen.length === 1) {
    const letter = chosen[0].slice(0, 1).toUpperCase();
    return { glyph: letter, isLong: false };
  }
  return { glyph: "S", isLong: false };
}

interface StoryCoverProps {
  id: string;
  title: string;
  level: number;
  alt: string;
  lang?: string;
  wordCount?: number;
  parts?: number;
  variant?: "card" | "compact";
  size?: "sm" | "md";
  className?: string;
  showBadge?: boolean;
  coverType?: "preset" | "image";
  coverPreset?: string;
  coverImage?: string;
  coverShowTitle?: boolean;
  coverGlyph?: string;
  authorName?: string;
}

export function StoryCover({
  id,
  title,
  level,
  alt,
  lang = "en",
  wordCount,
  parts,
  variant = "card",
  size = "md",
  className,
  coverType = "preset",
  coverPreset,
  coverImage,
  coverShowTitle = true,
  coverGlyph,
  authorName,
}: StoryCoverProps) {
  const palette = pickPalette(id, title, coverPreset);
  const levelCode = STORY_LEVEL_CODES[level] ?? "A1";
  const minutes = estimateStoryMinutes(wordCount, parts);
  const computed = pickStoryGlyph(id, title, alt, lang);
  const glyph = coverGlyph?.trim() ? coverGlyph.trim() : computed.glyph;
  const isLong = coverGlyph?.trim() ? Array.from(coverGlyph.trim()).length > 1 : computed.isLong;
  const displayTitle = alt || title;
  const hasPhoto = coverType === "image" && Boolean(coverImage);

  if (variant === "compact") {
    return (
      <div
        className={cn(
          "relative flex aspect-[3/4] shrink-0 flex-col items-center justify-between overflow-hidden rounded-2xl p-2.5 text-white shadow-sm",
          className,
        )}
        style={{
          background: palette.bg,
          border: `1px solid ${palette.border}`,
        }}
      >
        {hasPhoto && coverImage && (
          <>
            <img
              src={coverImage}
              alt={displayTitle}
              className="absolute inset-0 size-full object-cover"
            />
            {coverShowTitle && (
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-black/30"
              />
            )}
          </>
        )}
        <span
          dir="ltr"
          className="relative z-10 self-end font-display text-[10px] font-bold tracking-wide text-white/85 drop-shadow-xs"
        >
          {levelCode}
        </span>
        {!hasPhoto && (
          <span
            dir="auto"
            className={cn(
              "relative z-10 font-display font-bold leading-none text-white/92 select-none",
              isLong ? "text-2xl tracking-tight" : "text-4xl",
            )}
          >
            {glyph}
          </span>
        )}
        <span className="relative z-10 h-1 w-5 rounded-full bg-white/30" />
      </div>
    );
  }

  const isSm = size === "sm";

  return (
    <div
      className={cn(
        "relative flex aspect-[3/4] shrink-0 flex-col justify-between overflow-hidden text-start text-white shadow-sm",
        isSm ? "rounded-xl p-2.5" : "rounded-2xl p-3.5",
        className,
      )}
      style={{
        background: palette.bg,
        border: `1px solid ${palette.border}`,
      }}
    >
      {hasPhoto && coverImage && (
        <>
          <img
            src={coverImage}
            alt={displayTitle}
            className="absolute inset-0 size-full object-cover"
          />
          {coverShowTitle && (
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/15"
            />
          )}
        </>
      )}

      <div className="relative z-10 flex items-start justify-start">
        {!hasPhoto && (
          <span
            dir="auto"
            className={cn(
              "font-display font-bold leading-none text-white/90 select-none",
              isSm
                ? isLong
                  ? "text-[1.45rem] tracking-tight"
                  : "text-[2rem]"
                : isLong
                  ? "text-[2.1rem] tracking-tight"
                  : "text-[2.85rem]",
            )}
          >
            {glyph}
          </span>
        )}
      </div>

      {(!hasPhoto || coverShowTitle) && (
        <div className="relative z-10 min-w-0">
          <p
            dir="auto"
            className={cn(
              "line-clamp-2 font-bold leading-snug text-white drop-shadow-xs",
              isSm ? "text-[11px]" : "text-[13px]",
            )}
          >
            {displayTitle}
          </p>
          <p
            className={cn(
              "mt-0.5 truncate font-medium text-white/80 tabular-nums",
              isSm ? "text-[9.5px]" : "text-[11px]",
            )}
          >
            {authorName ? `${authorName} · ${levelCode}` : `${levelCode} · ${minutes} دقائق`}
          </p>
        </div>
      )}
    </div>
  );
}
