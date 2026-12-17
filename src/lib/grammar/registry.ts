import type { GrammarLevelCode, GrammarRule, LanguageGrammarCurriculum } from "./types";
import { loadGrammarSupplements } from "./supplements";

export interface GrammarLanguageMeta {
  code: string;
  nameAr: string;
  nativeName: string;
  flag: string;
  dir: "ltr" | "rtl";
}

export const GRAMMAR_LANGUAGES: GrammarLanguageMeta[] = [
  { code: "en", nameAr: "الإنجليزية (الأمريكية)", nativeName: "English", flag: "🇺🇸", dir: "ltr" },
  { code: "en-gb", nameAr: "اللهجة البريطانية", nativeName: "British English", flag: "🇬🇧", dir: "ltr" },
  { code: "zh", nameAr: "الصينية", nativeName: "中文", flag: "🇨🇳", dir: "ltr" },
  { code: "hi", nameAr: "الهندية", nativeName: "हिन्दी", flag: "🇮🇳", dir: "ltr" },
  { code: "es", nameAr: "الإسبانية", nativeName: "Español", flag: "🇪🇸", dir: "ltr" },
  { code: "fr", nameAr: "الفرنسية", nativeName: "Français", flag: "🇫🇷", dir: "ltr" },
  { code: "ar", nameAr: "العربية", nativeName: "العربية", flag: "🇸🇦", dir: "rtl" },
  { code: "bn", nameAr: "البنغالية", nativeName: "বাংলা", flag: "🇧🇩", dir: "ltr" },
  { code: "pt", nameAr: "البرتغالية", nativeName: "Português", flag: "🇧🇷", dir: "ltr" },
  { code: "ru", nameAr: "الروسية", nativeName: "Русский", flag: "🇷🇺", dir: "ltr" },
  { code: "ur", nameAr: "الأردية", nativeName: "اردو", flag: "🇵🇰", dir: "rtl" },
  { code: "id", nameAr: "الإندونيسية", nativeName: "Bahasa Indonesia", flag: "🇮🇩", dir: "ltr" },
  { code: "de", nameAr: "الألمانية", nativeName: "Deutsch", flag: "🇩🇪", dir: "ltr" },
  { code: "ja", nameAr: "اليابانية", nativeName: "日本語", flag: "🇯🇵", dir: "ltr" },
  { code: "pcm", nameAr: "البيدجن النيجيرية", nativeName: "Naijá", flag: "🇳🇬", dir: "ltr" },
  { code: "mr", nameAr: "الماراثية", nativeName: "मराठी", flag: "🇮🇳", dir: "ltr" },
  { code: "te", nameAr: "التيلوغوية", nativeName: "తెలుగు", flag: "🇮🇳", dir: "ltr" },
  { code: "tr", nameAr: "التركية", nativeName: "Türkçe", flag: "🇹🇷", dir: "ltr" },
  { code: "ta", nameAr: "التاميلية", nativeName: "தமிழ்", flag: "🇮🇳", dir: "ltr" },
  { code: "yue", nameAr: "الكانتونية", nativeName: "粵語", flag: "🇭🇰", dir: "ltr" },
  { code: "vi", nameAr: "الفيتنامية", nativeName: "Tiếng Việt", flag: "🇻🇳", dir: "ltr" },
  { code: "sw", nameAr: "السواحيلية", nativeName: "Kiswahili", flag: "🇰🇪", dir: "ltr" },
  { code: "tl", nameAr: "التاغالوغية", nativeName: "Tagalog", flag: "🇵🇭", dir: "ltr" },
  { code: "ko", nameAr: "الكورية", nativeName: "한국어", flag: "🇰🇷", dir: "ltr" },
  { code: "fa", nameAr: "الفارسية", nativeName: "فارسی", flag: "🇮🇷", dir: "rtl" },
  { code: "it", nameAr: "الإيطالية", nativeName: "Italiano", flag: "🇮🇹", dir: "ltr" },
  { code: "th", nameAr: "التايلاندية", nativeName: "ไทย", flag: "🇹🇭", dir: "ltr" },
  { code: "pl", nameAr: "البولندية", nativeName: "Polski", flag: "🇵🇱", dir: "ltr" },
  { code: "uk", nameAr: "الأوكرانية", nativeName: "Українська", flag: "🇺🇦", dir: "ltr" },
  { code: "ro", nameAr: "الرومانية", nativeName: "Română", flag: "🇷🇴", dir: "ltr" },
  { code: "nl", nameAr: "الهولندية", nativeName: "Nederlands", flag: "🇳🇱", dir: "ltr" },
  { code: "sv", nameAr: "السويدية", nativeName: "Svenska", flag: "🇸🇪", dir: "ltr" },
  { code: "el", nameAr: "اليونانية", nativeName: "Ελληνικά", flag: "🇬🇷", dir: "ltr" },
  { code: "ms", nameAr: "الملايوية", nativeName: "Bahasa Melayu", flag: "🇲🇾", dir: "ltr" },
  { code: "ps", nameAr: "البشتوية", nativeName: "پښتو", flag: "🇦🇫", dir: "rtl" },
  { code: "am", nameAr: "الأمهرية", nativeName: "አማርኛ", flag: "🇪🇹", dir: "ltr" },
  { code: "uz", nameAr: "الأوزبكية", nativeName: "Oʻzbekcha", flag: "🇺🇿", dir: "ltr" },
  { code: "az", nameAr: "الأذربيجانية", nativeName: "Azərbaycan dili", flag: "🇦🇿", dir: "ltr" },
  { code: "kk", nameAr: "الكازاخية", nativeName: "Қазақша", flag: "🇰🇿", dir: "ltr" },
  { code: "hu", nameAr: "المجرية", nativeName: "Magyar", flag: "🇭🇺", dir: "ltr" },
  { code: "cs", nameAr: "التشيكية", nativeName: "Čeština", flag: "🇨🇿", dir: "ltr" },
  { code: "da", nameAr: "الدنماركية", nativeName: "Dansk", flag: "🇩🇰", dir: "ltr" },
  { code: "no", nameAr: "النرويجية", nativeName: "Norsk", flag: "🇳🇴", dir: "ltr" },
  { code: "fi", nameAr: "الفنلندية", nativeName: "Suomi", flag: "🇫🇮", dir: "ltr" },
  { code: "ne", nameAr: "النيبالية", nativeName: "नेपाली", flag: "🇳🇵", dir: "ltr" },
  { code: "zu", nameAr: "الزولو", nativeName: "isiZulu", flag: "🇿🇦", dir: "ltr" },
  { code: "so", nameAr: "الصومالية", nativeName: "Soomaali", flag: "🇸🇴", dir: "ltr" },
  { code: "af", nameAr: "الأفريكانية", nativeName: "Afrikaans", flag: "🇿🇦", dir: "ltr" },
  { code: "sr", nameAr: "الصربية", nativeName: "Српски", flag: "🇷🇸", dir: "ltr" },
  { code: "bg", nameAr: "البلغارية", nativeName: "Български", flag: "🇧🇬", dir: "ltr" },
  { code: "sq", nameAr: "الألبانية", nativeName: "Shqip", flag: "🇦🇱", dir: "ltr" },
  { code: "sk", nameAr: "السلوفاكية", nativeName: "Slovenčina", flag: "🇸🇰", dir: "ltr" },
  { code: "ka", nameAr: "الجورجية", nativeName: "ქართული", flag: "🇬🇪", dir: "ltr" },
  { code: "gu", nameAr: "الغوجاراتية", nativeName: "ગુજરાતી", flag: "🇮🇳", dir: "ltr" },
  { code: "kn", nameAr: "الكنادية", nativeName: "ಕನ್ನಡ", flag: "🇮🇳", dir: "ltr" },
  { code: "my", nameAr: "البورمية", nativeName: "မြန်မာစာ", flag: "🇲🇲", dir: "ltr" },
  { code: "ml", nameAr: "الماليالامية", nativeName: "മലയാളം", flag: "🇮🇳", dir: "ltr" },
  { code: "km", nameAr: "الخميرية", nativeName: "ភាសាខ្មែរ", flag: "🇰🇭", dir: "ltr" },
  { code: "si", nameAr: "السنهالية", nativeName: "සිංහල", flag: "🇱🇰", dir: "ltr" },
  { code: "hr", nameAr: "الكرواتية", nativeName: "Hrvatski", flag: "🇭🇷", dir: "ltr" },
];

export function isGrammarLanguageSupported(code: string): boolean {
  return GRAMMAR_LANGUAGES.some((l) => l.code === code);
}

export function resolveGrammarLanguage(code: string): string {
  return isGrammarLanguageSupported(code) ? code : "en";
}

const LEVEL_ORDER: Record<GrammarLevelCode, number> = {
  A1: 0,
  A2: 1,
  B1: 2,
  B2: 3,
  C1: 4,
  C2: 5,
};

function mergeGrammarRules(
  baseRules: GrammarRule[],
  supplementRules: GrammarRule[],
): GrammarRule[] {
  const seenIds = new Set<string>();
  const combined: Array<{ rule: GrammarRule; index: number }> = [];

  for (const rule of [...baseRules, ...supplementRules]) {
    if (seenIds.has(rule.id)) continue;
    seenIds.add(rule.id);
    combined.push({ rule, index: combined.length });
  }

  combined.sort((a, b) => {
    const levelDiff = LEVEL_ORDER[a.rule.level] - LEVEL_ORDER[b.rule.level];
    return levelDiff !== 0 ? levelDiff : a.index - b.index;
  });

  return combined.map((item) => item.rule);
}

const cache = new Map<string, LanguageGrammarCurriculum>();

export async function loadLanguageGrammar(code: string): Promise<LanguageGrammarCurriculum> {
  const safeCode = resolveGrammarLanguage(code);
  const hit = cache.get(safeCode);
  if (hit) return hit;

  let loaded: LanguageGrammarCurriculum;
  switch (safeCode) {
    case "en":
      loaded = (await import("./en")).EN_GRAMMAR;
      break;
    case "en-gb":
      loaded = (await import("./enGb")).EN_GB_GRAMMAR;
      break;
    case "zh":
      loaded = (await import("./zh")).ZH_GRAMMAR;
      break;
    case "hi":
      loaded = (await import("./hi")).HI_GRAMMAR;
      break;
    case "es":
      loaded = (await import("./es")).ES_GRAMMAR;
      break;
    case "fr":
      loaded = (await import("./fr")).FR_GRAMMAR;
      break;
    case "ar":
      loaded = (await import("./ar")).AR_GRAMMAR;
      break;
    case "bn":
      loaded = (await import("./bn")).BN_GRAMMAR;
      break;
    case "pt":
      loaded = (await import("./pt")).PT_GRAMMAR;
      break;
    case "ru":
      loaded = (await import("./ru")).RU_GRAMMAR;
      break;
    case "ur":
      loaded = (await import("./ur")).UR_GRAMMAR;
      break;
    case "id":
      loaded = (await import("./id")).ID_GRAMMAR;
      break;
    case "de":
      loaded = (await import("./de")).DE_GRAMMAR;
      break;
    case "ja":
      loaded = (await import("./ja")).JA_GRAMMAR;
      break;
    case "pcm":
      loaded = (await import("./pcm")).PCM_GRAMMAR;
      break;
    case "mr":
      loaded = (await import("./mr")).MR_GRAMMAR;
      break;
    case "te":
      loaded = (await import("./te")).TE_GRAMMAR;
      break;
    case "tr":
      loaded = (await import("./tr")).TR_GRAMMAR;
      break;
    case "ta":
      loaded = (await import("./ta")).TA_GRAMMAR;
      break;
    case "yue":
      loaded = (await import("./yue")).YUE_GRAMMAR;
      break;
    case "vi":
      loaded = (await import("./vi")).VI_GRAMMAR;
      break;
    case "sw":
      loaded = (await import("./sw")).SW_GRAMMAR;
      break;
    case "tl":
      loaded = (await import("./tl")).TL_GRAMMAR;
      break;
    case "ko":
      loaded = (await import("./ko")).KO_GRAMMAR;
      break;
    case "fa":
      loaded = (await import("./fa")).FA_GRAMMAR;
      break;
    case "it":
      loaded = (await import("./it")).IT_GRAMMAR;
      break;
    case "th":
      loaded = (await import("./th")).TH_GRAMMAR;
      break;
    case "pl":
      loaded = (await import("./pl")).PL_GRAMMAR;
      break;
    case "uk":
      loaded = (await import("./uk")).UK_GRAMMAR;
      break;
    case "ro":
      loaded = (await import("./ro")).RO_GRAMMAR;
      break;
    case "nl":
      loaded = (await import("./nl")).NL_GRAMMAR;
      break;
    case "sv":
      loaded = (await import("./sv")).SV_GRAMMAR;
      break;
    case "el":
      loaded = (await import("./el")).EL_GRAMMAR;
      break;
    case "ms":
      loaded = (await import("./ms")).MS_GRAMMAR;
      break;
    case "ps":
      loaded = (await import("./ps")).PS_GRAMMAR;
      break;
    case "am":
      loaded = (await import("./am")).AM_GRAMMAR;
      break;
    case "uz":
      loaded = (await import("./uz")).UZ_GRAMMAR;
      break;
    case "az":
      loaded = (await import("./az")).AZ_GRAMMAR;
      break;
    case "kk":
      loaded = (await import("./kk")).KK_GRAMMAR;
      break;
    case "hu":
      loaded = (await import("./hu")).HU_GRAMMAR;
      break;
    case "cs":
      loaded = (await import("./cs")).CS_GRAMMAR;
      break;
    case "da":
      loaded = (await import("./da")).DA_GRAMMAR;
      break;
    case "no":
      loaded = (await import("./no")).NO_GRAMMAR;
      break;
    case "fi":
      loaded = (await import("./fi")).FI_GRAMMAR;
      break;
    case "ne":
      loaded = (await import("./ne")).NE_GRAMMAR;
      break;
    case "zu":
      loaded = (await import("./zu")).ZU_GRAMMAR;
      break;
    case "so":
      loaded = (await import("./so")).SO_GRAMMAR;
      break;
    case "af":
      loaded = (await import("./af")).AF_GRAMMAR;
      break;
    case "sr":
      loaded = (await import("./sr")).SR_GRAMMAR;
      break;
    case "bg":
      loaded = (await import("./bg")).BG_GRAMMAR;
      break;
    case "sq":
      loaded = (await import("./sq")).SQ_GRAMMAR;
      break;
    case "sk":
      loaded = (await import("./sk")).SK_GRAMMAR;
      break;
    case "ka":
      loaded = (await import("./ka")).KA_GRAMMAR;
      break;
    case "gu":
      loaded = (await import("./gu")).GU_GRAMMAR;
      break;
    case "kn":
      loaded = (await import("./kn")).KN_GRAMMAR;
      break;
    case "my":
      loaded = (await import("./my")).MY_GRAMMAR;
      break;
    case "ml":
      loaded = (await import("./ml")).ML_GRAMMAR;
      break;
    case "km":
      loaded = (await import("./km")).KM_GRAMMAR;
      break;
    case "si":
      loaded = (await import("./si")).SI_GRAMMAR;
      break;
    case "hr":
      loaded = (await import("./hr")).HR_GRAMMAR;
      break;
    default:
      loaded = (await import("./en")).EN_GRAMMAR;
  }

  const supplements = await loadGrammarSupplements(safeCode);
  const merged: LanguageGrammarCurriculum = {
    ...loaded,
    rules: mergeGrammarRules(loaded.rules, supplements),
  };

  cache.set(safeCode, merged);
  return merged;
}
