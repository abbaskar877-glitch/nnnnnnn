import type { PronunciationRule } from "../types";

export async function loadPronunciationSupplements(
  code: string,
): Promise<PronunciationRule[]> {
  switch (code) {
    case "en":
    case "en-gb":
    case "fr":
    case "es":
    case "de":
    case "it":
    case "pt":
      return (await import("./coreGlobalA")).CORE_GLOBAL_PRON_A[code] ?? [];
    case "ar":
    case "ru":
    case "tr":
    case "fa":
    case "ja":
    case "ko":
    case "zh":
      return (await import("./coreGlobalB")).CORE_GLOBAL_PRON_B[code] ?? [];
    case "nl":
    case "sv":
    case "da":
    case "no":
    case "fi":
    case "af":
    case "ro":
    case "el":
    case "sq":
      return (await import("./europeanNordic")).EUROPEAN_NORDIC_PRON_SUPP[code] ?? [];
    case "pl":
    case "uk":
    case "cs":
    case "sk":
    case "hu":
    case "sr":
    case "bg":
    case "hr":
    case "ka":
      return (await import("./slavicCaucasus")).SLAVIC_CAUCASUS_PRON_SUPP[code] ?? [];
    case "hi":
    case "ur":
    case "bn":
    case "mr":
    case "te":
    case "ta":
      return (await import("./southAsianA")).SOUTH_ASIAN_PRON_A[code] ?? [];
    case "gu":
    case "kn":
    case "ml":
    case "ne":
    case "si":
    case "ps":
      return (await import("./southAsianB")).SOUTH_ASIAN_PRON_B[code] ?? [];
    case "id":
    case "ms":
    case "vi":
    case "th":
    case "tl":
    case "my":
    case "km":
    case "yue":
      return (await import("./seAsianCantonese")).SE_ASIAN_CANTONESE_PRON_SUPP[code] ?? [];
    case "uz":
    case "az":
    case "kk":
    case "am":
    case "sw":
    case "zu":
    case "so":
    case "pcm":
      return (await import("./turkicAfrican")).TURKIC_AFRICAN_PRON_SUPP[code] ?? [];
    default:
      return [];
  }
}
