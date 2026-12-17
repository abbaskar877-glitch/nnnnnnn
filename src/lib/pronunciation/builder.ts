import type { GrammarLevelCode } from "../grammar/types";
import type {
  LanguagePronunciationCurriculum,
  PronunciationRule,
  SoundCardItem,
} from "./types";

export interface CompactRuleSpec {
  slug: string;
  level: GrammarLevelCode;
  cat: string;
  titleAr: string;
  titleTarget: string;
  summaryAr: string;
  formulas: Array<[string, string]>;
  explain: string[];
  cards: SoundCardItem[];
  ex: { target: string; phonetic: string; ar: string; noteAr?: string };
  mistake: { wrong: string; right: string; whyAr: string };
  quiz: { promptAr: string; options: string[]; answerIndex: number; explanationAr: string };
}

export interface CompactLangSpec {
  lang: string;
  nameAr: string;
  nativeName: string;
  flag: string;
  dir: "ltr" | "rtl";
  overviewAr: string;
  rules: CompactRuleSpec[];
}

export function buildCurriculum(spec: CompactLangSpec): LanguagePronunciationCurriculum {
  const rules: PronunciationRule[] = spec.rules.map((r) => ({
    id: `${spec.lang}-pron-${r.level.toLowerCase()}-${r.slug}`,
    level: r.level,
    categoryTagAr: r.cat,
    titleAr: r.titleAr,
    titleTarget: r.titleTarget,
    summaryAr: r.summaryAr,
    formulas: r.formulas.map(([labelAr, pattern]) => ({ labelAr, pattern })),
    explanationAr: r.explain,
    soundCards: r.cards,
    examples: [r.ex],
    mistakes: [r.mistake],
    quiz: [r.quiz],
  }));

  return {
    lang: spec.lang,
    nameAr: spec.nameAr,
    nativeName: spec.nativeName,
    flag: spec.flag,
    dir: spec.dir,
    overviewAr: spec.overviewAr,
    rules,
  };
}
