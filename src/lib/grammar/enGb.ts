import { EN_GRAMMAR } from "./en";
import type { GrammarRule, LanguageGrammarCurriculum } from "./types";

const UK_SPECIFIC_RULES: GrammarRule[] = [
  {
    id: "engb-a1-have-got",
    level: "A1",
    titleAr: "الملكية بـ Have got مقابل Have (البريطانية)",
    titleTarget: "Have got vs Have (British Usage)",
    summaryAr: "تفضيل الإنجليزية البريطانية لصيغة have got في التملك اليومي.",
    formulas: [
      { labelAr: "الإثبات البريطاني", pattern: "Subject + have / has + got + Noun" },
      { labelAr: "النفي والسؤال", pattern: "haven't / hasn't got | Have / Has + Subject + got...?" },
    ],
    explanationAr: [
      "في اللهجة البريطانية يُكثر الناس من قول (I've got a flat) بدلاً من (I have a flat)، وتُنفى بـ (haven't got) دون الحاجة لـ (don't).",
      "لا نستخدم (have got) مع الأنشطة والوجبات مثل (have breakfast) أو (have a shower)، بل للملكية والعلاقات والملامح فقط.",
    ],
    examples: [
      { target: "I've got a flat near Regent's Park.", ar: "لديّ شقة قرب حديقة ريجنت.", noteAr: "flat = شقة في البريطانية" },
      { target: "Have you got any change for the bus?", ar: "هل معك فكّة للحافلة؟" },
      { target: "She hasn't got time for tea today.", ar: "ليس لديها وقت للشاي اليوم." },
    ],
    mistakes: [
      { wrong: "I haven't got breakfast at eight.", right: "I don't have breakfast at eight.", whyAr: "الوجبات والأنشطة تستخدم have دون got." },
    ],
    quiz: [
      {
        promptAr: "اختر النفي البريطاني القياسي للملكية:",
        promptTarget: "We ___ got a spare umbrella.",
        options: ["don't have", "haven't", "aren't", "didn't"],
        answerIndex: 1,
        explanationAr: "مع وجود got نستخدم haven't.",
      },
    ],
  },
  {
    id: "engb-a2-prepositions-spelling",
    level: "A2",
    titleAr: "حروف الجر والإملاء البريطاني في الحياة اليومية",
    titleTarget: "UK Prepositions (at the weekend / in hospital) & Spelling",
    summaryAr: "فروق دقيقة في حروف الجر وتصريف الأفعال والإملاء البريطاني القياسي.",
    formulas: [
      { labelAr: "نهاية الأسبوع", pattern: "at the weekend (UK) vs on the weekend (US)" },
      { labelAr: "الأماكن المؤسسية", pattern: "in hospital (مريض مقيم) · at university" },
      { labelAr: "الماضي البريطاني", pattern: "learnt, dreamt, burnt, spelt, spoilt" },
    ],
    explanationAr: [
      "في بريطانيا يُحذف التعريف (the) في (in hospital) عندما يكون الشخص مريضاً نزيلاً، وبالمثل (at university).",
      "كلمات بريطانية قياسية: colour, favour, centre, theatre, travelled, programme, cheque.",
    ],
    examples: [
      { target: "What are you doing at the weekend?", ar: "ماذا تفعل في عطلة نهاية الأسبوع؟" },
      { target: "My uncle is in hospital recovering from surgery.", ar: "عمي يرقد في المستشفى يتعافى من الجراحة." },
      { target: "I learnt British spelling at school.", ar: "تعلّمت الإملاء البريطاني في المدرسة." },
    ],
    mistakes: [
      { wrong: "I am going to the university (as a student saying where they study).", right: "I'm at university in Manchester.", whyAr: "للدلالة على الدراسة الجامعية تُحذف the في البريطانية." },
    ],
    quiz: [
      {
        promptAr: "أي تعبير بريطاني أصيل؟",
        options: ["on the weekend", "at the weekend", "in the weekend", "by the weekend"],
        answerIndex: 1,
        explanationAr: "الإملاء والاستخدام البريطاني يعتمد at the weekend.",
      },
    ],
  },
  {
    id: "engb-b1-present-perfect-strict",
    level: "B1",
    titleAr: "تشدد البريطانية في المضارع التام مع just/already/yet",
    titleTarget: "Strict Present Perfect with just, already & yet",
    summaryAr: "تفضيل المضارع التام للأحداث الحديثة بدلاً من الماضي البسيط الأمريكي.",
    formulas: [
      { labelAr: "البريطانية الصارمة", pattern: "Have you eaten yet? / I've just arrived." },
    ],
    explanationAr: [
      "بينما يقبل الأمريكيون (Did you eat yet? / I already saw it)، تلتزم الإنجليزية البريطانية القياسية بالمضارع التام مع (just, already, yet).",
      "كذلك يستخدم البريطانيون (got) بدلاً من (gotten) كتصريف ثالث لـ (get): (Your English has got much better).",
    ],
    examples: [
      { target: "I've just finished marking the papers.", ar: "أنهيت للتو تصحيح الأوراق." },
      { target: "Have you posted the letter yet?", ar: "هل أرسلت الرسالة بالبريد بعد؟" },
      { target: "The queue has got much shorter now.", ar: "أصبح الطابور أقصر بكثير الآن." },
    ],
    mistakes: [
      { wrong: "Your tea has gotten cold. (in UK formal writing)", right: "Your tea has got cold.", whyAr: "في البريطانية الحديثة التصريف الثالث هو got وليس gotten." },
    ],
    quiz: [
      {
        promptAr: "اختر الجملة البريطانية القياسية:",
        options: ["Did you check your post yet?", "Have you checked your post yet?", "Did you checked yet?", "You have check yet?"],
        answerIndex: 1,
        explanationAr: "مع yet في البريطانية نلتزم بالمضارع التام Have you checked.",
      },
    ],
  },
  {
    id: "engb-b2-collective-shall-neednt",
    level: "B2",
    titleAr: "أسماء الجمع و Shall و Needn't",
    titleTarget: "Collective Nouns (Plural Agreement), Shall & Needn't",
    summaryAr: "معاملة أسماء المجموعات كجمع، واستعمال shall وneedn't وأسئلة التأكيد البريطانية.",
    formulas: [
      { labelAr: "أسماء الجمع", pattern: "The team are playing well / The government have decided" },
      { labelAr: "العرض والاقتراح", pattern: "Shall I / Shall we + V1?" },
      { labelAr: "انعدام الضرورة", pattern: "You needn't worry = You don't need to worry" },
    ],
    explanationAr: [
      "في بريطانيا يمكن أن يأخذ الاسم الجماعي (team, government, family, staff, BBC) فعل جمع لأن التركيز على الأفراد داخل المجموعة.",
      "نستخدم (Shall I / Shall we) للاقتراح المهذب أكثر بكثير من الإنجليزية الأمريكية.",
      "(needn't) تأخذ مصدراً مجرداً دون to، أما في الماضي فـ (needn't have V3) تعني فعلت شيئاً لم يكن لازماً.",
    ],
    examples: [
      { target: "The government are reviewing the railway budget.", ar: "تراجع الحكومة ميزانية السكك الحديدية." },
      { target: "Shall we pop into that bookshop for a moment?", ar: "هل نمر على تلك المكتبة للحظة؟" },
      { target: "You needn't have brought an umbrella — the sun is out.", ar: "لم يكن ثمة داعٍ لإحضار مظلة — الشمس مشرقة." },
    ],
    mistakes: [
      { wrong: "You needn't to apologize.", right: "You needn't apologize / You don't need to apologize.", whyAr: "الفعل المساعد needn't لا يتبعه to." },
    ],
    quiz: [
      {
        promptAr: "اختر السؤال البريطاني المهذب للاقتراح:",
        options: ["Shall we take a cab?", "Will we should take?", "Do we shall take?", "Need we to take?"],
        answerIndex: 0,
        explanationAr: "Shall we + المصدر هي صيغة الاقتراح البريطانية الكلاسيكية.",
      },
    ],
  },
  {
    id: "engb-c1-should-subjunctive",
    level: "C1",
    titleAr: "التعبير بـ Should عن الاقتراح والتهذيب البريطاني",
    titleTarget: "British 'Should' Clauses & Polite Understatement",
    summaryAr: "استعمال should بعد أفعال التوصية والتهذيب البريطاني غير المباشر.",
    formulas: [
      { labelAr: "توصية بريطانية", pattern: "suggest / recommend / insist + that + S + should + V1" },
      { labelAr: "رد ذكي مهذب", pattern: "Not terribly convenient / Rather a shame / I'm afraid..." },
    ],
    explanationAr: [
      "حيث تكتفي الأمريكية بالصيغة المجردة (suggest he go)، تميل البريطانية كثيراً إلى إدخال (should): (suggest he should go).",
      "التحوط البريطاني (Understatement) يستخدم (rather, quite, slightly, a bit of a) لتخفيف النقد بكياسة.",
    ],
    examples: [
      { target: "The board recommended that the proposal should be revised.", ar: "أوصى المجلس بأن يُراجع المقترح." },
      { target: "I'm afraid that train is rather delayed.", ar: "يؤسفني القول إن ذلك القطار متأخر نوعاً ما." },
    ],
    mistakes: [
      { wrong: "I suggest you should to call first.", right: "I suggest you should call first.", whyAr: "بعد should يأتي الفعل مصدراً دون to." },
    ],
    quiz: [
      {
        promptAr: "اختر الأسلوب البريطاني الطبيعي:",
        promptTarget: "It is essential that every passenger ___ carry ID.",
        options: ["should", "must to", "is to be", "ought"],
        answerIndex: 0,
        explanationAr: "تُستخدم should بكثرة في الإنجليزية البريطانية بعد عبارات الضرورة.",
      },
    ],
  },
  {
    id: "engb-c2-tags-idiomatic",
    level: "C2",
    titleAr: "أسئلة التذييل (Question Tags) ودقائق الأسلوب البريطاني",
    titleTarget: "Nuanced Question Tags & British Conversational Syntax",
    summaryAr: "نبرة السؤال التأكيدي والحقيقي وبعض الصيغ الراقية في بريطانيا.",
    formulas: [
      { labelAr: "الإثبات → نفي", pattern: "It's a lovely morning, isn't it?" },
      { labelAr: "حالات خاصة", pattern: "Let's go, shall we? | I'm right, aren't I? | Nobody called, did they?" },
    ],
    explanationAr: [
      "عندما تنخفض النبرة في آخر التذييل فأنت تطلب تأكيداً وموافقة؛ وعندما ترتفع النبرة فأنت تسأل سؤالاً حقيقياً.",
      "التذييلات الشاذة الحتمية: (I'm..., aren't I?), (Let's..., shall we?), (Nothing happened, did it?), (Everyone knows, don't they?).",
      "صيغ مهذبة راقية: (Do you happen to know...?), (Might I trouble you for...?).",
    ],
    examples: [
      { target: "Let's settle the bill before the rush, shall we?", ar: "دعنا نسدّد الفاتورة قبل الزحام، حسناً؟" },
      { target: "Nobody had anticipated that outcome, had they?", ar: "لم يكن أحد ليتوقع تلك النتيجة، أليس كذلك؟" },
    ],
    mistakes: [
      { wrong: "Everyone arrived on time, isn't it?", right: "Everyone arrived on time, didn't they?", whyAr: "الفاعل Everyone يأخذ ضمير الجمع they في التذييل." },
    ],
    quiz: [
      {
        promptAr: "اختر التذييل الصحيح:",
        promptTarget: "I'm included in the shortlist, ___?",
        options: ["am not I", "aren't I", "isn't it", "don't I"],
        answerIndex: 1,
        explanationAr: "التذييل القياسي المنفي لـ I am هو aren't I.",
      },
    ],
  },
];

export const EN_GB_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "en-gb",
  nameAr: "اللهجة البريطانية",
  nativeName: "British English",
  flag: "🇬🇧",
  dir: "ltr",
  overviewAr:
    "الموسوعة الكاملة لقواعد الإنجليزية البريطانية (A1–C2): تشمل جميع الأسس الكاملة مع القواعد والأساليب البريطانية المميزة (have got، أسماء الجمع، shall، needn't، التذييلات، والتحوط البريطاني).",
  rules: [...UK_SPECIFIC_RULES, ...EN_GRAMMAR.rules].sort((a, b) => {
    const order = { A1: 0, A2: 1, B1: 2, B2: 3, C1: 4, C2: 5 };
    return order[a.level] - order[b.level];
  }),
};
