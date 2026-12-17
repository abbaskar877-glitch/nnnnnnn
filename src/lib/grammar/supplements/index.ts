import type { GrammarRule } from "../types";

export async function loadGrammarSupplements(code: string): Promise<GrammarRule[]> {
  switch (code) {
    case "en":
    case "en-gb":
    case "fr":
    case "es":
    case "de":
    case "it":
    case "pt":
      return (await import("./coreGlobalA")).CORE_GLOBAL_GRAMMAR_A[code] ?? [];
    case "ar":
    case "ru":
    case "tr":
    case "fa":
    case "ja":
    case "ko":
    case "zh":
      return (await import("./coreGlobalB")).CORE_GLOBAL_GRAMMAR_B[code] ?? [];
    case "nl":
    case "sv":
    case "da":
    case "no":
    case "fi":
      return (await import("./europeanNordicA")).EUROPEAN_NORDIC_GRAMMAR_A[code] ?? [];
    case "af":
    case "ro":
    case "el":
    case "sq":
      return (await import("./europeanNordicB")).EUROPEAN_NORDIC_GRAMMAR_B[code] ?? [];
    case "pl":
    case "uk":
    case "cs":
    case "sk":
    case "hu":
      return (await import("./slavicCaucasusA")).SLAVIC_CAUCASUS_GRAMMAR_A[code] ?? [];
    case "sr":
    case "bg":
    case "hr":
    case "ka":
      return (await import("./slavicCaucasusB")).SLAVIC_CAUCASUS_GRAMMAR_B[code] ?? [];
    case "hi":
    case "ur":
    case "bn":
    case "mr":
      return (await import("./southAsianA")).SOUTH_ASIAN_GRAMMAR_A[code] ?? [];
    case "te":
    case "ta":
    case "gu":
    case "kn":
      return (await import("./southAsianB")).SOUTH_ASIAN_GRAMMAR_B[code] ?? [];
    case "ml":
    case "ne":
    case "si":
    case "ps":
      return (await import("./southAsianC")).SOUTH_ASIAN_GRAMMAR_C[code] ?? [];
    case "id":
    case "ms":
    case "vi":
    case "th":
      return (await import("./seAsianCantoneseA")).SE_ASIAN_CANTONESE_GRAMMAR_A[code] ?? [];
    case "tl":
    case "my":
    case "km":
    case "yue":
      return (await import("./seAsianCantoneseB")).SE_ASIAN_CANTONESE_GRAMMAR_B[code] ?? [];
    case "uz":
    case "az":
    case "kk":
    case "am":
      return (await import("./turkicAfricanA")).TURKIC_AFRICAN_GRAMMAR_A[code] ?? [];
    case "sw":
    case "zu":
    case "so":
    case "pcm":
      return (await import("./turkicAfricanB")).TURKIC_AFRICAN_GRAMMAR_B[code] ?? [];
    default:
      return [];
  }
}
