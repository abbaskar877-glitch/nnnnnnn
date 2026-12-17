import type {
  GrammarExample,
  GrammarFormulaRow,
  GrammarLevelCode,
  GrammarMistake,
  GrammarRule,
} from "../types";

export interface GrammarSlotData {
  summaryAr: string;
  formulas: GrammarFormulaRow[];
  explanationAr?: string[];
  table?: {
    titleAr?: string;
    headers: string[];
    rows: string[][];
  };
  examples: GrammarExample[];
  wrong: GrammarMistake;
  quiz: {
    promptAr: string;
    correct: string;
    distractors: [string, string, string];
    explanationAr: string;
  };
}

export interface GrammarSupplementPack {
  lang: string;
  nameAr: string;
  // A1 (2 rules)
  pronounMatrix: GrammarSlotData;
  questionMatrix: GrammarSlotData;
  // A2 (2 rules)
  prepositionsMatrix: GrammarSlotData;
  adjectivesAdverbs: GrammarSlotData;
  // B1 (2 rules)
  aspectPastHabits: GrammarSlotData;
  quantifiersAgreement: GrammarSlotData;
  // B2 (2 rules)
  prepositionalVerbs: GrammarSlotData;
  adverbialClauses: GrammarSlotData;
  // C1 (2 rules)
  wishesConditionals: GrammarSlotData;
  verbPatternsEmphasis: GrammarSlotData;
  // C2 (2 rules)
  wordFormationMorphology: GrammarSlotData;
  punctuationMechanics: GrammarSlotData;
}

function makeGrammarSuppRule(
  lang: string,
  level: GrammarLevelCode,
  slug: string,
  titleAr: string,
  titleTarget: string,
  slot: GrammarSlotData,
  defaultExplanations: string[],
): GrammarRule {
  const [d1, d2, d3] = slot.quiz.distractors;
  const ex0 = slot.examples[0];
  const ex1 = slot.examples[1] ?? ex0;
  const ex2 = slot.examples[2] ?? ex1;

  const quiz = [
    {
      promptAr: slot.quiz.promptAr,
      options: [slot.quiz.correct, d1, d2, d3],
      answerIndex: 0,
      explanationAr: slot.quiz.explanationAr,
    },
  ];

  // Add second comprehension quiz if we have at least 3 distinct example translations
  const distinctArs = Array.from(new Set(slot.examples.map((e) => e.ar)));
  if (ex0 && distinctArs.length >= 3) {
    const distractorsAr = distinctArs.filter((a) => a !== ex0.ar).slice(0, 2);
    quiz.push({
      promptAr: `ما المعنى الصحيح للجملة/المثال "${ex0.target}"؟`,
      options: [
        ex0.ar,
        distractorsAr[0] ?? ex1.ar,
        distractorsAr[1] ?? ex2.ar,
        "لا يتعلق أي من الخيارات بهذه القاعدة",
      ],
      answerIndex: 0,
      explanationAr: `المعنى الصحيح: "${ex0.ar}".`,
    });
  }

  return {
    id: `supp-${lang}-${level.toLowerCase()}-${slug}`,
    level,
    titleAr,
    titleTarget,
    summaryAr: slot.summaryAr,
    formulas: slot.formulas,
    explanationAr: slot.explanationAr?.length ? slot.explanationAr : defaultExplanations,
    table: slot.table
      ? {
          titleAr: slot.table.titleAr ?? "جدول المقارنة والتطبيق",
          headers: slot.table.headers,
          rows: slot.table.rows,
        }
      : undefined,
    examples: slot.examples,
    mistakes: [slot.wrong],
    quiz,
  };
}

export function buildGrammarSupplements(pack: GrammarSupplementPack): GrammarRule[] {
  const { lang, nameAr } = pack;

  return [
    makeGrammarSuppRule(
      lang,
      "A1",
      "pronoun-matrix",
      `منظومة الضمائر الكاملة في ${nameAr} (الفاعل، المفعول، الملكية، والانعكاس)`,
      "Complete Pronoun Matrix (Subject, Object, Possessive, Reflexive & Indefinite)",
      pack.pronounMatrix,
      [
        `تغطي هذه القاعدة خريطة الضمائر الكاملة في ${nameAr}: ضمائر الفاعل والمفعول والملكية والضمائر الانعكاسية والنكرة.`,
        "اختيار شكل الضمير الصحيح يعتمد على موقعه الإعرابي في الجملة وما إذا كان الفعل يعود على الفاعل نفسه.",
      ],
    ),
    makeGrammarSuppRule(
      lang,
      "A1",
      "question-matrix",
      `قواعد الاستفهام الشاملة وأدوات السؤال من الألف إلى الياء في ${nameAr}`,
      "Complete Question Formation Matrix (Yes/No, Wh-Words & Tag Questions)",
      pack.questionMatrix,
      [
        `الاستفهام في ${nameAr} يشمل سؤال (نعم/لا)، وأدوات الاستفهام الأساسية والمركبة، وطريقة قلب الفعل أو استخدام أداة السؤال.`,
        "لاحظ تغيّر ترتيب الكلمات أو اللواحق الصوتية عند التحويل من جملة خبرية إلى سؤال مباشر أو تذييلي.",
      ],
    ),
    makeGrammarSuppRule(
      lang,
      "A2",
      "prepositions-matrix",
      `خريطة حروف الجر والاتجاهات والمكان والزمان الكاملة في ${nameAr}`,
      "Complete Prepositions & Postpositions of Place, Movement & Time",
      pack.prepositionsMatrix,
      [
        `الخلط في حروف الجر أو لواحق المكان والزمان من أكثر عثرات المتعلمين في ${nameAr}؛ تفرّق هذه القاعدة بين الموقع الثابت والحركة والمدة.`,
        "تعلّم كل حرف جر مع الاسم أو الفعل المصاحب له كوحدة متكاملة بدلاً من الترجمة الحرفية من العربية.",
      ],
    ),
    makeGrammarSuppRule(
      lang,
      "A2",
      "adjectives-adverbs-degree",
      `الصفات وترتيبها، اشتقاق الظروف، ومحددات الدرجة في ${nameAr}`,
      "Adjective Order, Adverb Formation & Degree Modifiers",
      pack.adjectivesAdverbs,
      [
        "تميّز القاعدة بين الصفة التي تصف الاسم والظرف الذي يصف الفعل أو الصفة نفسها، مع ترتيب الصفات المتتابعة.",
        "راجع أدوات الدرجة مثل (جداً، كثيراً جداً أكثر من اللازم، بما يكفي) وما يأتي بعدها نحوياً.",
      ],
    ),
    makeGrammarSuppRule(
      lang,
      "B1",
      "past-habits-time-anchors",
      `التعبير عن العادات الماضية والروابط الزمنية الدقيقة في ${nameAr}`,
      "Past Habits, Continuity & Precision Time Anchors",
      pack.aspectPastHabits,
      [
        "يختلف الفعل الذي وقع مرة واحدة في الماضي عن العادة المتكررة أو الحالة الممتدة نحو الحاضر.",
        "انتبه للفارق الدقيق بين أدوات تحديد بداية المدة، وطول المدة، والنقطة الزمنية المنقضية.",
      ],
    ),
    makeGrammarSuppRule(
      lang,
      "B1",
      "quantifiers-sv-agreement",
      `المعدود وغير المعدود، محددات الكمية الدقيقة، ومطابقة الفعل في ${nameAr}`,
      "Countability, Precision Quantifiers & Subject-Verb Agreement",
      pack.quantifiersAgreement,
      [
        "الفروق الدقيقة بين القلة الكافية والقلة غير الكافية وبين الشمول والإفراد تحدد نبرة الجملة بدقة.",
        "في الأسماء الجمعية أو التراكيب المركبة يتبع الفعل الفاعل الحقيقي أو التركيب الثابت في اللغة.",
      ],
    ),
    makeGrammarSuppRule(
      lang,
      "B2",
      "prepositional-verbs-collocations",
      `الأفعال المتلازمة مع حروف الجر والروابط الفعلية الثابتة في ${nameAr}`,
      "Prepositional Verbs, Case Governance & Fixed Collocations",
      pack.prepositionalVerbs,
      [
        `تتطلب أفعال محددة في ${nameAr} حرف جر بعينه أو حالة إعرابية ثابتة لا يمكن استبدالها بالقياس العربي.`,
        "حفظ الفعل مع حرفه الملازم يحمي كلامك وكتابتك من أخطاء الترجمة الحرفية الشائعة.",
      ],
    ),
    makeGrammarSuppRule(
      lang,
      "B2",
      "complex-adverbial-clauses",
      `جمل السبب والنتيجة والغاية والاستدراك المعقدة في ${nameAr}`,
      "Complex Adverbial Clauses (Reason, Purpose, Result & Concession)",
      pack.adverbialClauses,
      [
        "تنقل هذه الروابط جملتك من جمل قصيرة متقطعة إلى عبارات رصينة تربط السبب بالنتيجة أو الشرط بالاستدراك.",
        "تختلف الصيغة النحوية بعد الروابط بحسب كونها أدوات ربط لجملة كاملة أم حروف جر يتبعها اسم أو مصدر.",
      ],
    ),
    makeGrammarSuppRule(
      lang,
      "C1",
      "wishes-regrets-alt-conditionals",
      `التمني والندم والتفضيل وبدائل أدوات الشرط المتقدمة في ${nameAr}`,
      "Wishes, Regrets, Preferences & Advanced Conditional Markers",
      pack.wishesConditionals,
      [
        "يعتمد التعبير عن التمني والندم على إزاحة الزمن أو استعمال صيغ افتراضية خاصة لتمييز غير الواقع في الحاضر أو الماضي.",
        "بدائل الشرط الدقيقة تضيف شروطاً احترازية مثل (ما لم، بشرط أن، تحسباً لـ).",
      ],
    ),
    makeGrammarSuppRule(
      lang,
      "C1",
      "complementation-nuances",
      `تكملة الأفعال وتحوّلات المعنى والتقديم النحوي الدقيق في ${nameAr}`,
      "Verb Complementation Shifts, Clausal Reduction & Emphasis",
      pack.verbPatternsEmphasis,
      [
        "يتغيّر المعنى جذرياً عند بعض الأفعال بحسب نوع المكمل النحوي الذي يليها (مصدر مقابل اسم فعل أو صيغة فرعية).",
        "تسهم تراكيب الإبراز والاختزال المصدري في صياغة نصوص احترافية موجزة ومتماسكة.",
      ],
    ),
    makeGrammarSuppRule(
      lang,
      "C2",
      "word-formation-morphology",
      `علم الصرف والاشتقاق الكامل: السوابق واللواحق والنحت في ${nameAr}`,
      "Complete Word Formation & Derivational Morphology A–Z",
      pack.wordFormationMorphology,
      [
        `إدراك آليات السوابق واللواحق والاشتقاق في ${nameAr} يتيح لك فهم وتوليد مئات الكلمات الأكاديمية والأدبية قياسياً.`,
        "تتغير الفئة النحوية للكلمة (من فعل إلى اسم أو صفة أو حال) عبر لواحق قياسية منضبطة.",
      ],
    ),
    makeGrammarSuppRule(
      lang,
      "C2",
      "punctuation-orthography-mechanics",
      `قواعد الترقيم والتهجئة والضوابط الكتابية الكاملة من الألف إلى الياء في ${nameAr}`,
      "Complete Punctuation, Capitalization & Orthographic Mechanics A–Z",
      pack.punctuationMechanics,
      [
        "الكتابة المتقنة لا تكتمل إلا بإحكام علامات الترقيم والوصل والفصل والضوابط الإملائية التي تغير البنية النحوية للمعنى.",
        "الالتزام بمعايير الترقيم والتهجئة يرفع جودة رسائلك الأكاديمية وتقاريرك المهنية إلى مستوى أهل اللغة.",
      ],
    ),
  ];
}
