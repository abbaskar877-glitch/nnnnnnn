import type { LanguagePronunciationCurriculum, PronunciationRule } from "./types";
import type { GrammarLevelCode } from "../grammar/types";
import { resolveGrammarLanguage } from "../grammar/registry";
import { loadPronunciationSupplements } from "./supplements";

const LEVEL_ORDER: Record<GrammarLevelCode, number> = {
  A1: 0,
  A2: 1,
  B1: 2,
  B2: 3,
  C1: 4,
  C2: 5,
};

function mergePronunciationRules(
  baseRules: PronunciationRule[],
  supplementRules: PronunciationRule[],
): PronunciationRule[] {
  const seenIds = new Set<string>();
  const combined: Array<{ rule: PronunciationRule; index: number }> = [];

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

const cache = new Map<string, LanguagePronunciationCurriculum>();

export async function loadLanguagePronunciation(
  code: string,
): Promise<LanguagePronunciationCurriculum> {
  const safeCode = resolveGrammarLanguage(code);
  const hit = cache.get(safeCode);
  if (hit) return hit;

  let loaded: LanguagePronunciationCurriculum;
  switch (safeCode) {
    case "en":
      loaded = (await import("./en")).EN_PRONUNCIATION;
      break;
    case "en-gb":
      loaded = (await import("./enGb")).EN_GB_PRONUNCIATION;
      break;
    case "fr":
      loaded = (await import("./fr")).FR_PRONUNCIATION;
      break;
    case "de":
      loaded = (await import("./de")).DE_PRONUNCIATION;
      break;
    case "es":
      loaded = (await import("./es")).ES_PRONUNCIATION;
      break;
    case "it":
      loaded = (await import("./it")).IT_PRONUNCIATION;
      break;
    case "pt":
      loaded = (await import("./pt")).PT_PRONUNCIATION;
      break;
    case "ru":
      loaded = (await import("./ru")).RU_PRONUNCIATION;
      break;
    case "ar":
      loaded = (await import("./ar")).AR_PRONUNCIATION;
      break;
    case "ja":
      loaded = (await import("./ja")).JA_PRONUNCIATION;
      break;
    case "ko":
      loaded = (await import("./ko")).KO_PRONUNCIATION;
      break;
    case "zh":
      loaded = (await import("./zh")).ZH_PRONUNCIATION;
      break;
    case "tr":
      loaded = (await import("./tr")).TR_PRONUNCIATION;
      break;
    case "fa":
      loaded = (await import("./fa")).FA_PRONUNCIATION;
      break;
    case "hi":
    case "bn":
    case "mr":
    case "te":
    case "ta":
    case "ne":
    case "gu":
    case "kn":
    case "ml":
    case "si":
      loaded = (await import("./groupSouthAsian")).SOUTH_ASIAN_PRONUNCIATION[safeCode];
      break;
    case "vi":
    case "th":
    case "id":
    case "ms":
    case "tl":
    case "my":
    case "km":
    case "yue":
      loaded = (await import("./groupSoutheastAsian")).SOUTHEAST_ASIAN_PRONUNCIATION[safeCode];
      break;
    case "nl":
    case "sv":
    case "da":
    case "no":
    case "fi":
    case "af":
    case "ro":
    case "el":
    case "sq":
      loaded = (await import("./groupEuropeanNordic")).EUROPEAN_NORDIC_PRONUNCIATION[safeCode];
      break;
    case "pl":
    case "uk":
    case "cs":
    case "sk":
    case "hu":
    case "sr":
    case "bg":
    case "hr":
    case "ka":
      loaded = (await import("./groupSlavicUralic")).SLAVIC_URALIC_PRONUNCIATION[safeCode];
      break;
    case "ur":
    case "ps":
    case "uz":
    case "az":
    case "kk":
    case "am":
    case "sw":
    case "zu":
    case "so":
    case "pcm":
      loaded = (await import("./groupIranianTurkicAfrican")).IRANIAN_TURKIC_AFRICAN_PRONUNCIATION[safeCode];
      break;
    default:
      loaded = (await import("./en")).EN_PRONUNCIATION;
  }

  const supplements = await loadPronunciationSupplements(safeCode);
  const merged: LanguagePronunciationCurriculum = {
    ...loaded,
    rules: mergePronunciationRules(loaded.rules, supplements),
  };

  cache.set(safeCode, merged);
  return merged;
}
