import type { GrammarLevelCode } from "../../grammar/types";
import type { PronunciationRule, SoundCardItem } from "../types";

export interface PronItem {
  grapheme: string;
  ipa: string;
  approxAr: string;
  word: string;
  meaningAr: string;
  contrastWord?: string;
  contrastMeaningAr?: string;
  noteAr?: string;
}

export interface PronunciationSupplementPack {
  lang: string;
  nameAr: string;
  nativeName?: string;
  scriptNameAr: string;
  // A1-1: Alphabet / Script Letters Part 1 (A-M / First Half)
  alphabetPart1: {
    summaryAr: string;
    items: PronItem[];
    wrong: { wrong: string; right: string; whyAr: string };
  };
  // A1-2: Alphabet / Script Letters Part 2 (N-Z / Second Half & Special Marks)
  alphabetPart2: {
    summaryAr: string;
    items: PronItem[];
    wrong: { wrong: string; right: string; whyAr: string };
  };
  // A2-1: Complete Vowel System & Contrastive Pairs
  vowelMatrix: {
    summaryAr: string;
    items: PronItem[];
    wrong: { wrong: string; right: string; whyAr: string };
  };
  // A2-2: Positional Consonants & Multi-Sound Letters
  positionalConsonants: {
    summaryAr: string;
    items: PronItem[];
    wrong: { wrong: string; right: string; whyAr: string };
  };
  // B1-1: Initial & Final Consonant Clusters & Avoiding Epenthesis
  clusters: {
    summaryAr: string;
    items: PronItem[];
    wrong: { wrong: string; right: string; whyAr: string };
  };
  // B1-2: Syllable Division, Gemination & Complete Silent Letters
  syllablesSilent: {
    summaryAr: string;
    items: PronItem[];
    wrong: { wrong: string; right: string; whyAr: string };
  };
  // B2-1: Derivational Suffix Stress Shifts / Tone Sandhi & Compounds
  suffixStress: {
    summaryAr: string;
    items: PronItem[];
    wrong: { wrong: string; right: string; whyAr: string };
  };
  // B2-2: Connected Speech, Assimilation, Weak Forms & Elision
  connectedSpeech: {
    summaryAr: string;
    items: PronItem[];
    wrong: { wrong: string; right: string; whyAr: string };
  };
  // C1-1: Sentence Intonation Curves & Focus Stress
  intonation: {
    summaryAr: string;
    items: PronItem[];
    wrong: { wrong: string; right: string; whyAr: string };
  };
  // C2-1: Spelling Exceptions, Homographs & Loanword Adaptation
  exceptionsLoanwords: {
    summaryAr: string;
    items: PronItem[];
    wrong: { wrong: string; right: string; whyAr: string };
  };
}

function toSoundCard(item: PronItem): SoundCardItem {
  return {
    grapheme: item.grapheme,
    ipa: item.ipa,
    arabicApprox: item.approxAr,
    sampleWord: item.word,
    sampleMeaningAr: item.meaningAr,
    contrastWord: item.contrastWord,
    contrastMeaningAr: item.contrastMeaningAr,
    noteAr: item.noteAr,
  };
}

function formatPronOption(item: PronItem): string {
  return `${item.approxAr} (/${item.ipa.replace(/^\/|\/$/g, "")}/)`;
}

const FALLBACK_PRON_DISTRACTORS = [
  "صوت صامت لا يُنطق إطلاقاً في أي سياق",
  "همزة قطع قصيرة تُضاف فقط في نهاية الجملة",
  "سكتة حنجرية ممدودة مع غنّة أنفية كاملة",
  "صوت احتكاكي مهموس يظهر حصراً في أول الكلمة",
];

function makePronRule(
  lang: string,
  level: GrammarLevelCode,
  slug: string,
  categoryTagAr: string,
  titleAr: string,
  titleTarget: string,
  summaryAr: string,
  items: PronItem[],
  explanationAr: string[],
  wrong: { wrong: string; right: string; whyAr: string },
  quizPromptAr: string,
): PronunciationRule {
  const safeItems = items;
  const first = safeItems[0];
  const correctOpt = formatPronOption(first);

  const optionSet = new Set<string>([correctOpt]);
  for (const candidate of safeItems.slice(1)) {
    if (optionSet.size >= 4) break;
    optionSet.add(formatPronOption(candidate));
  }
  for (const fallback of FALLBACK_PRON_DISTRACTORS) {
    if (optionSet.size >= 4) break;
    optionSet.add(fallback);
  }
  const options = Array.from(optionSet);

  return {
    id: `${lang}-pron-sup-${level.toLowerCase()}-${slug}`,
    level,
    categoryTagAr,
    titleAr,
    titleTarget,
    summaryAr,
    formulas: safeItems.slice(0, 4).map((it) => ({
      labelAr: `${it.grapheme} (${it.approxAr})`,
      pattern: `${it.word}  /${it.ipa.replace(/^\/|\/$/g, "")}/`,
    })),
    explanationAr,
    soundCards: safeItems.map(toSoundCard),
    examples: safeItems.map((it) => ({
      target: it.word,
      phonetic: `/${it.ipa.replace(/^\/|\/$/g, "")}/ — ${it.approxAr}`,
      ar: it.meaningAr,
      noteAr: it.noteAr,
    })),
    mistakes: [wrong],
    quiz: [
      {
        promptAr: quizPromptAr.replace("{WORD}", first.word).replace("{GRAPHEME}", first.grapheme),
        options,
        answerIndex: 0,
        explanationAr: `في "${first.word}" يُنطق الحرف/المقطع "${first.grapheme}" كـ ${first.approxAr} /${first.ipa.replace(/^\/|\/$/g, "")}/ (${first.meaningAr}).`,
      },
    ],
  };
}

export function buildPronunciationSupplements(
  pack: PronunciationSupplementPack,
): PronunciationRule[] {
  const { lang, nameAr, scriptNameAr } = pack;

  return [
    makePronRule(
      lang,
      "A1",
      "alphabet-map-1",
      "خريطة الحروف (١)",
      `خريطة أصوات حروف ${nameAr} الشاملة — الجزء الأول (${scriptNameAr})`,
      "Complete Alphabet & Script Phonetic Map — Part 1",
      pack.alphabetPart1.summaryAr,
      pack.alphabetPart1.items,
      [
        `إتقان النصف الأول من نظام كتابة ${nameAr} (${scriptNameAr}) منذ اليوم الأول يمنع ترسيخ أي نطق خاطئ من الحروف المشابهة في لغات أخرى.`,
        "تدرب على نطق كل حرف معزولاً ثم داخل الكلمة النموذجية بصوت واضح، وانتبه لمخرج اللسان والشفتين المذكور في بطاقات الصوت.",
      ],
      pack.alphabetPart1.wrong,
      `كيف يُنطق الرمز "{GRAPHEME}" في الكلمة "{WORD}"؟`,
    ),
    makePronRule(
      lang,
      "A1",
      "alphabet-map-2",
      "خريطة الحروف (٢)",
      `خريطة أصوات حروف ${nameAr} الشاملة — الجزء الثاني والعلامات الخاصة`,
      "Complete Alphabet & Script Phonetic Map — Part 2 & Diacritics",
      pack.alphabetPart2.summaryAr,
      pack.alphabetPart2.items,
      [
        `يستكمل هذا الجزء بقية حروف ${nameAr} مع الرموز الخاصة والعلامات الفارقة التي تميّز ${scriptNameAr}.`,
        "راقب أثر العلامات المضافة على ارتفاع النطق أو تفخيمه أو تغيير نوع الحركة، وكرّر المقابلة الصوتية إن وُجدت.",
      ],
      pack.alphabetPart2.wrong,
      `ما النطق الصحيح للرمز "{GRAPHEME}" كما يظهر في "{WORD}"؟`,
    ),
    makePronRule(
      lang,
      "A2",
      "complete-vowel-matrix",
      "نظام الصوائت الكامل",
      `مصفوفة الحركات والصوائت الكاملة والأزواج الصغرى في ${nameAr}`,
      "Complete Vowel Inventory & Minimal Pairs Matrix",
      pack.vowelMatrix.summaryAr,
      pack.vowelMatrix.items,
      [
        `تعتمد دقة الفهم في ${nameAr} على التفريق الواضح بين الصوائت القصيرة والطويلة أو المفتوحة والمغلقة؛ الخلط بينها يغيّر معنى الكلمة كلياً.`,
        "قارن بين كل كلمة ونظيرتها في البطاقة التالية، وحافظ على ثبات موضع اللسان والشفتين أثناء النطق.",
      ],
      pack.vowelMatrix.wrong,
      `ما الصوت الحركي الصحيح للمقطع "{GRAPHEME}" في "{WORD}"؟`,
    ),
    makePronRule(
      lang,
      "A2",
      "positional-consonants",
      "تغيّر السواكن بالموقع",
      `قواعد تغيّر نطق الحروف الساكنة حسب الموقع والجوار في ${nameAr}`,
      "Positional Consonant Alternations & Contextual Allophones",
      pack.positionalConsonants.summaryAr,
      pack.positionalConsonants.items,
      [
        "كثير من الحروف يتغيّر صوتها تماماً إذا جاءت أول الكلمة أو وسطها أو آخرها أو تلتها حركة معينة.",
        "احفظ السياق المجاور لكل قاعدة كي تستنتج النطق السليم لأي كلمة جديدة تصادفها قراءةً أو سماعاً.",
      ],
      pack.positionalConsonants.wrong,
      `ما القيمة الصوتية للحرف "{GRAPHEME}" في سياق كلمة "{WORD}"؟`,
    ),
    makePronRule(
      lang,
      "B1",
      "consonant-clusters",
      "تجمعات السواكن",
      `نطق التقاء السواكن في أول وآخر الكلمة ومنع الحركة الزائدة في ${nameAr}`,
      "Initial & Final Consonant Clusters & Anti-Epenthesis Rules",
      pack.clusters.summaryAr,
      pack.clusters.items,
      [
        "من أكثر أخطاء المتحدث العربي شيوعاً إدخال كسرة أو همزة قبل تجمع ساكنين أو بينهما؛ الهدف هو انزلاق الساكن الأول مباشرة نحو الثاني.",
        "ابدأ بنطق الساكن الثاني أولاً ثم ألصق به الساكن الأول تدريجياً دون إضافة أي حركة طفيلية.",
      ],
      pack.clusters.wrong,
      `كيف يُنطق التجمع الساكن "{GRAPHEME}" في كلمة "{WORD}" دون كسر أو إضافة؟`,
    ),
    makePronRule(
      lang,
      "B1",
      "syllables-gemination-silent",
      "المقاطع والتشديد والصوامت",
      `تقطيع المقاطع، التشديد/التضعيف، وخريطة الحروف الصامتة الكاملة في ${nameAr}`,
      "Syllable Division, Gemination & Complete Silent Letter Inventory",
      pack.syllablesSilent.summaryAr,
      pack.syllablesSilent.items,
      [
        "التفريق بين الحرف المخفف والمشدد أو معرفة متى يسقط الحرف مكتوباً ولا يُنطق يضبط إيقاع قراءتك كأهل اللغة.",
        "قسّم الكلمات الطويلة إلى مقاطع منتظمة واحترس من نطق الحروف التاريخية الصامتة الموضحة في الأمثلة.",
      ],
      pack.syllablesSilent.wrong,
      `ما الظاهرة الصوتية الممثّلة في "{GRAPHEME}" بكلمة "{WORD}"؟`,
    ),
    makePronRule(
      lang,
      "B2",
      "suffix-compound-stress",
      "نبر اللواحق والمركبات",
      `تحوّل النبر أو النغمة في اللواحق والأسماء المركبة في ${nameAr}`,
      "Derivational Suffix Stress Shifts & Compound Stress",
      pack.suffixStress.summaryAr,
      pack.suffixStress.items,
      [
        "إضافة لاحقة اشتقاقية أو تركيب كلمتين معاً قد يسحب موضع النبر الرئيسي أو يغيّر نغمة الجذر الأصلي.",
        "ميّز بدقة بين النبر الابتدائي واللاحقي حتى لا يختلط الفعل بالاسم أو يتشوه وقع الكلمة الطويلة.",
      ],
      pack.suffixStress.wrong,
      `أين يقع التركيز الصوتي في تركيب "{GRAPHEME}" كما في "{WORD}"؟`,
    ),
    makePronRule(
      lang,
      "B2",
      "connected-speech-flow",
      "الوصل الكلامي السريع",
      `الوصل الصوتي، الإدغام عبر حدود الكلمات، والصيغ المخففة في ${nameAr}`,
      "Connected Speech: Linking, Assimilation & Weak Forms",
      pack.connectedSpeech.summaryAr,
      pack.connectedSpeech.items,
      [
        "أهل اللغة لا يفصلون الكلمات بسكتات متقطعة؛ بل يربطون آخر كل كلمة ببداية التالية ويخففون الأدوات القصيرة.",
        "فهم هذا الإلصاق الصوتي يضاعف قدرتك على فهم الأفلام والحديث السريع كما يجعل نطقك طبيعياً غير متكلف.",
      ],
      pack.connectedSpeech.wrong,
      `ما التغيّر الصوتي الحاصل في "{GRAPHEME}" عند نطق "{WORD}"؟`,
    ),
    makePronRule(
      lang,
      "C1",
      "sentence-intonation-curves",
      "تنغيم الجمل والتركيز",
      `منحنيات التنغيم الكاملة: الخبر، السؤال بنعم/لا، الاستفهام، والتركيز التبايني في ${nameAr}`,
      "Sentence Intonation Curves & Contrastive Focus Prosody",
      pack.intonation.summaryAr,
      pack.intonation.items,
      [
        "النبرة اللحنية للجملة تنقل القصد الحقيقي (تأكيد، سؤال، تعجب، شك، أو إكمال القائمة) حتى قبل سماع الكلمة الأخيرة.",
        "تدرّب على رفع النبرة أو خفضها في نهاية العبارة وعلى تشديد الكلمة المحورية التي تحمل المعلومة الجديدة.",
      ],
      pack.intonation.wrong,
      `ما وظيفة التنغيم "{GRAPHEME}" في المثال "{WORD}"؟`,
    ),
    makePronRule(
      lang,
      "C2",
      "spelling-exceptions-loanwords",
      "الشواذ والدخيل اللغوي",
      `استثناءات التهجئة، المتشابهات الخطية، وتكييف الكلمات الدخيلة في ${nameAr}`,
      "Irregular Spelling-to-Sound Exceptions, Homographs & Loanwords",
      pack.exceptionsLoanwords.summaryAr,
      pack.exceptionsLoanwords.items,
      [
        "في المرحلة الاحترافية تبرز الكلمات الشاذة تاريخياً، والكلمات المتفقة كتابةً المختلفة نطقاً ومعنى، وطريقة نطق الدخيل الدولي.",
        "تثبيت هذه الحالات الخاصة يمنح قراءتك موثوقية عالية في الخطابة والإعلام والنصوص الأدبية.",
      ],
      pack.exceptionsLoanwords.wrong,
      `كيف يُنطق الاستثناء "{GRAPHEME}" في الكلمة "{WORD}"؟`,
    ),
  ];
}
