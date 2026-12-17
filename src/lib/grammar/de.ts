import type { LanguageGrammarCurriculum } from "./types";

export const DE_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "de",
  nameAr: "الألمانية",
  nativeName: "Deutsch",
  flag: "🇩🇪",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الألمانية الكامل من A1 إلى C2: الأجناس الثلاثة والحالات الإعرابية الأربع (Nominativ, Akkusativ, Dativ, Genitiv)، ترتيب الفعل V2 ونهاية الجملة، الأفعال المنفصلة، الماضي، والمجهول وصيغة Konjunktiv.",
  rules: [
    // ==================== A1 ====================
    {
      id: "de-a1-gender-articles",
      level: "A1",
      titleAr: "الأجناس الثلاثة وأدوات التعريف والتنكير",
      titleTarget: "Genus und Artikel (der, die, das)",
      summaryAr: "النظام الأساسي للأسماء في الألمانية: مذكر، مؤنث، ومحايد مع حرف كبير دائماً.",
      formulas: [
        { labelAr: "التعريف", pattern: "der (مذكر) · die (مؤنث) · das (محايد) · die (جمع)" },
        { labelAr: "التنكير / النفي", pattern: "ein / kein (مذكر ومحايد) · eine / keine (مؤنث) · keine (جمع)" },
      ],
      explanationAr: [
        "كل الأسماء في الألمانية تُكتب بحرف استهلالي كبير دائماً (der Tisch, die Zeit, das Buch).",
        "احفظ أدلة النهايات: (-ung, -heit, -keit, -schaft, -tät) مؤنثة دائماً؛ و(-chen, -lein) محايدة؛ و(-er, -ling, -ismus) غالباً مذكرة.",
      ],
      table: {
        titleAr: "الأدوات في حالة الرفع (Nominativ)",
        headers: ["الجنس", "التعريف", "التنكير", "نفي الاسم"],
        rows: [
          ["مذكر", "der Mann", "ein Mann", "kein Mann"],
          ["مؤنث", "die Frau", "eine Frau", "keine Frau"],
          ["محايد", "das Kind", "ein Kind", "kein Kind"],
          ["الجمع", "die Kinder", "— (بدون أداة)", "keine Kinder"],
        ],
      },
      examples: [
        { target: "Das Buch ist neu, aber der Tisch ist alt.", ar: "الكتاب جديد، لكن الطاولة قديمة." },
        { target: "Ich habe keine Zeit.", ar: "ليس لدي وقت.", noteAr: "نفي الأسماء يكون بـ kein وليس nicht" },
      ],
      mistakes: [
        { wrong: "Ich habe nicht Zeit.", right: "Ich habe keine Zeit.", whyAr: "نفي الاسم غير المعرف يكون بـ kein/keine وليس nicht." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة التعريف لكلمة (Wohnung):",
          promptTarget: "___ Wohnung ist sehr groß.",
          options: ["der", "die", "das", "ein"],
          answerIndex: 1,
          explanationAr: "كل الأسماء المنتهية بـ -ung مؤنثة دائماً فتأخذ die.",
        },
      ],
    },
    {
      id: "de-a1-present-v2-rule",
      level: "A1",
      titleAr: "تصريف المضارع وقاعدة الفعل في الموقع الثاني (V2)",
      titleTarget: "Präsens und die V2-Wortstellung",
      summaryAr: "تصريف الأفعال المنتظمة والقاعدة الذهبية لثبات الفعل المصرف ثانياً.",
      formulas: [
        { labelAr: "نهايات المضارع", pattern: "ich -e · du -st · er/sie/es -t · wir -en · ihr -t · sie/Sie -en" },
        { labelAr: "قاعدة V2", pattern: "عنصر 1 (فاعل أو زمان/مكان) + الفعل المصرف (2) + الفاعل (إن لم يكن أولاً) + البقية" },
      ],
      explanationAr: [
        "في الجملة الخبرية، يحتل الفعل المصرف دائماً الموقع رقم 2 حتى لو بدأت الجملة بالزمان أو المكان (Heute lerne ich Deutsch — وليس Heute ich lerne).",
        "تذكّر فعلي الأساس: (sein: ich bin, du bist, er ist, wir sind) و(haben: ich habe, du hast, er hat, wir haben).",
      ],
      examples: [
        { target: "Morgen fahren wir nach Berlin.", ar: "غداً نسافر إلى برلين.", noteAr: "Morgen=1، fahren=2، wir=3" },
        { target: "Er spricht sehr gut Deutsch.", ar: "هو يتحدث الألمانية جيداً جداً." },
      ],
      mistakes: [
        { wrong: "Heute ich gehe zur Arbeit.", right: "Heute gehe ich zur Arbeit.", whyAr: "يجب أن يبقى الفعل المصرف في المركز الثاني تماماً." },
      ],
      quiz: [
        {
          promptAr: "رتّب الجملة مبتدئاً بـ Am Abend:",
          promptTarget: "Am Abend ___.",
          options: ["ich lese ein Buch", "lese ich ein Buch", "ein Buch ich lese", "lesen ich ein Buch"],
          answerIndex: 1,
          explanationAr: "Am Abend يشغل الموقع الأول، فيأتي الفعل lese في الموقع الثاني ثم الفاعل ich.",
        },
      ],
    },
    {
      id: "de-a1-akkusativ",
      level: "A1",
      titleAr: "حالة المفعول المباشر (Akkusativ)",
      titleTarget: "Der Akkusativ",
      summaryAr: "تغيّر أداة المذكر فقط عند وقوعه مفعولاً به مباشراً.",
      formulas: [
        { labelAr: "التغيير الوحيد", pattern: "der → den · ein → einen · kein → keinen" },
        { labelAr: "ضمائر Akkusativ", pattern: "mich, dich, ihn, sie, es, uns, euch, sie, Sie" },
      ],
      explanationAr: [
        "في حالة المفعول به المباشر لا يتغير المؤنث (die) ولا المحايد (das) ولا الجمع (die)؛ التغيير يطال المذكر المفرد فقط!",
        "أفعال شهيرة تطلب دائماً Akkusativ: (haben, brauchen, suchen, kaufen, sehen, lieben, essen, trinken, es gibt).",
      ],
      examples: [
        { target: "Ich kaufe einen Laptop und eine Tasche.", ar: "أشتري حاسوباً محمولاً وحقيبة.", noteAr: "der Laptop → einen Laptop" },
        { target: "Siehst du den Mann dort? Ich kenne ihn.", ar: "هل ترى الرجل هناك؟ أنا أعرفه." },
      ],
      mistakes: [
        { wrong: "Ich habe ein Bruder.", right: "Ich habe einen Bruder.", whyAr: "Bruder مذكر ومفعول به لـ haben، لذا يأخذ Akkusativ: einen." },
      ],
      quiz: [
        {
          promptAr: "أكمل بـ Akkusativ:",
          promptTarget: "Es gibt hier ___ Park.",
          options: ["ein", "einen", "einem", "eine"],
          answerIndex: 1,
          explanationAr: "التعبير es gibt يطلب دائماً Akkusativ، وكلمة Park مذكرة (der Park) فتأخذ einen.",
        },
      ],
    },
    {
      id: "de-a1-trennbare-modal",
      level: "A1",
      titleAr: "الأفعال المنفصلة والأفعال الناقصة (قوس الجملة)",
      titleTarget: "Trennbare Verben und Modalverben",
      summaryAr: "بناء قوس الجملة الألماني بإرسال البادئة أو المصدر إلى آخر الجملة.",
      formulas: [
        { labelAr: "الأفعال المنفصلة", pattern: "الفاعل + الجزء الأساسي (2) + ... + البادئة (في النهاية)" },
        { labelAr: "الأفعال الناقصة", pattern: "الفاعل + können/müssen/wollen/möchten (2) + ... + Infinitif (في النهاية)" },
      ],
      explanationAr: [
        "البادئات (an-, auf-, aus-, ein-, mit-, vor-, zu-, zurück-) تنفصل في المضارع وتذهب إلى نهاية الجملة: (anrufen → Ich rufe dich an).",
        "مع الأفعال الناقصة (Modalverben) مثل (kann, muss, will) يصرف الفعل الناقص في المركز الثاني، ويوضع الفعل الأصلي مصدراً في النهاية.",
      ],
      examples: [
        { target: "Der Zug fährt um 8 Uhr ab.", ar: "ينطلق القطار في الساعة الثامنة." },
        { target: "Ich muss heute früh aufstehen.", ar: "يجب أن أستيقظ باكراً اليوم." },
      ],
      mistakes: [
        { wrong: "Ich muss aufstehen früh.", right: "Ich muss früh aufstehen.", whyAr: "الفعل الثاني في المصدر يوضع دائماً في نهاية الجملة وليس بعد الناقص مباشرة." },
      ],
      quiz: [
        {
          promptAr: "أين توضع البادئة (ein) من الفعل einkaufen؟",
          promptTarget: "Wir kaufen im Supermarkt ___.",
          options: ["قبل kaufen", "بعد wir", "في نهاية الجملة", "تحذف"],
          answerIndex: 2,
          explanationAr: "في الجملة الخبرية، تنتقل البادئة المنفصلة إلى نهاية الجملة تماماً.",
        },
      ],
    },
    {
      id: "de-a1-negation-questions",
      level: "A1",
      titleAr: "النفي (nicht / kein) وصيغة الأمر والأسئلة",
      titleTarget: "Negation (nicht / kein) und W-Fragen",
      summaryAr: "الفرق بين nicht و kein، وصيغة الإيجاب بعد السؤال المنفي (Doch).",
      formulas: [
        { labelAr: "kein vs nicht", pattern: "kein (للأسماء النكرة) · nicht (للفعل والصفة والظرف والمعرف)" },
        { labelAr: "Doch", pattern: "إثبات سؤال منفي: Sprichst du kein Deutsch? — Doch!" },
      ],
      explanationAr: [
        "لتأكيد النفي على الفعل الكامل، يوضع (nicht) في نهاية الجملة غالباً؛ أما قبل الصفة أو حرف الجر فيوضع قبلها مباشرة (Das ist nicht gut).",
        "كلمة (Doch) سحر ألماني مهم: تعني «بلى» للرد بالإيجاب على سؤال أو جملة منفية.",
      ],
      examples: [
        { target: "Kommst du heute nicht? — Doch, ich komme gern!", ar: "ألن تأتي اليوم؟ — بلى، سآتي بكل سرور!" },
        { target: "Wann beginnt der Unterricht?", ar: "متى يبدأ الدرس؟" },
      ],
      mistakes: [
        { wrong: "Trinkst du keinen Kaffee? — Ja, ich trinke Kaffee.", right: "Doch, ich trinke Kaffee.", whyAr: "الرد الإيجابي على سؤال منفي يكون بـ Doch وليس Ja." },
      ],
      quiz: [
        {
          promptAr: "رد بالإيجاب على السؤال المنفي:",
          promptTarget: "Hast du keine Geschwister? — ___, ich habe eine Schwester.",
          options: ["Ja", "Nein", "Doch", "Nicht"],
          answerIndex: 2,
          explanationAr: "لنقض سؤال منفي نستخدم Doch دائماً.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "de-a2-dativ",
      level: "A2",
      titleAr: "حالة المفعول غير المباشر (Dativ)",
      titleTarget: "Der Dativ",
      summaryAr: "تغير جميع الأدوات وحروف الجر والأفعال الدائمة لـ Dativ.",
      formulas: [
        { labelAr: "تغير الأدوات", pattern: "der/das → dem · die (مؤنث) → der · die (جمع) → den (+ n في آخر الاسم)" },
        { labelAr: "ضمائر Dativ", pattern: "mir, dir, ihm, ihr, ihm, uns, euch, ihnen, Ihnen" },
      ],
      explanationAr: [
        "حروف الجر الثابتة لـ Dativ: (aus, bei, mit, nach, seit, von, zu, gegenüber). احفظها بهذا الترتيب!",
        "أفعال تطلب Dativ مباشرة رغم أنها قد تبدو في العربية متعددة بنفسها: (helfen, danken, gehören, gefallen, schmecken, passen, gratulieren).",
      ],
      table: {
        titleAr: "مقارنة Nominativ و Akkusativ و Dativ",
        headers: ["الحالة", "مذكر", "مؤنث", "محايد", "جمع"],
        rows: [
          ["Nominativ", "der / ein", "die / eine", "das / ein", "die / —"],
          ["Akkusativ", "den / einen", "die / eine", "das / ein", "die / —"],
          ["Dativ", "dem / einem", "der / einer", "dem / einem", "den (+n) / —"],
        ],
      },
      examples: [
        { target: "Ich helfe meinem Bruder bei den Hausaufgaben.", ar: "أساعد أخي في الواجبات المنزلية.", noteAr: "helfen + Dativ / bei + Dativ جمع" },
        { target: "Das Geschenk gefällt ihr sehr.", ar: "الهدية تعجبها كثيراً." },
      ],
      mistakes: [
        { wrong: "Ich danke dich für deine Hilfe.", right: "Ich danke dir für deine Hilfe.", whyAr: "الفعل danken يطلب Dativ دائماً (dir) وليس Akkusativ (dich)." },
      ],
      quiz: [
        {
          promptAr: "اختر الضمير الصحيح مع helfen:",
          promptTarget: "Können Sie ___ bitte helfen?",
          options: ["mich", "mir", "ich", "mein"],
          answerIndex: 1,
          explanationAr: "الفعل helfen يأخذ Dativ، وضمير المتكلم في Dativ هو mir.",
        },
      ],
    },
    {
      id: "de-a2-wechselpraepositionen",
      level: "A2",
      titleAr: "حروف الجر المكانية المتغيرة (Akkusativ أم Dativ؟)",
      titleTarget: "Wechselpräpositionen (Wohin vs Wo)",
      summaryAr: "التفريق بين الحركة نحو مكان (Wohin) والموقع الثابت فيه (Wo).",
      formulas: [
        { labelAr: "الحروف التسعة", pattern: "in, an, auf, über, unter, vor, hinter, neben, zwischen" },
        { labelAr: "القاعدة", pattern: "حركة واتجاه (Wohin?) → Akkusativ · موقع وسكون (Wo?) → Dativ" },
      ],
      explanationAr: [
        "راقب أزواج الأفعال المتقابلة: (stellen/stehen يضع عمودياً/يقف)، (legen/liegen يضع أفقياً/يستلقي)، (setzen/sitzen يُجلس/يجلس).",
        "دمج الحروف الشائع: (in + das → ins), (in + dem → im), (an + dem → am), (an + das → ans).",
      ],
      examples: [
        { target: "Ich stelle die Tasse auf den Tisch. Jetzt steht sie auf dem Tisch.", ar: "أضع الكوب على الطاولة. الآن هو موضوع على الطاولة." },
        { target: "Wir gehen ins Kino. — Wir sind im Kino.", ar: "نحن ذاهبون إلى السينما. — نحن في السينما." },
      ],
      mistakes: [
        { wrong: "Ich bin in die Schule (بمعنى موقع ثابت).", right: "Ich bin in der Schule.", whyAr: "السكون والموقع (Wo?) يتطلب Dativ؛ ولأن Schule مؤنث تصبح der." },
      ],
      quiz: [
        {
          promptAr: "اختر الحالة الصحيحة:",
          promptTarget: "Das Bild hängt an ___ Wand. (die Wand)",
          options: ["die", "der", "den", "dem"],
          answerIndex: 1,
          explanationAr: "الفعل hängt يصف موقعاً ثابتاً (Wo?) فيأخذ Dativ، وdie Wand تصبح der Wand.",
        },
      ],
    },
    {
      id: "de-a2-perfekt",
      level: "A2",
      titleAr: "الماضي المركب في المحادثة (Das Perfekt)",
      titleTarget: "Das Perfekt (haben und sein)",
      summaryAr: "الزمن الرئيسي للحديث عن الماضي في الحياة اليومية.",
      formulas: [
        { labelAr: "التركيب", pattern: "haben / sein (في المركز 2) + ... + Partizip II (في النهاية)" },
        { labelAr: "متى sein؟", pattern: "حركة انتقال من مكان لآخر (gehen, fahren, fliegen) + تغير حالة (aufwachen, sterben) + sein/bleiben/werden" },
      ],
      explanationAr: [
        "الأفعال المنتظمة تأخذ (ge- + جذر + -t) مثل (machen → gemacht)؛ والمنفصلة يدخل (ge-) في الوسط (einkaufen → eingekauft).",
        "الأفعال المنتهية بـ (-ieren) أو المبدوءة ببادئة غير منفصلة (be-, er-, ver-, ent-, emp-) لا تأخذ (ge-) مطلقاً (studieren → studiert, besuchen → besucht).",
      ],
      examples: [
        { target: "Am Wochenende habe ich meine Freunde besucht.", ar: "في عطلة نهاية الأسبوع زرت أصدقائي.", noteAr: "besuchen لا يأخذ ge-" },
        { target: "Gestern sind wir nach München gefahren.", ar: "أمس سافرنا إلى ميونخ." },
      ],
      mistakes: [
        { wrong: "Ich habe nach Hause gegangen.", right: "Ich bin nach Hause gegangen.", whyAr: "gehen فعل حركة انتقالية فيأخذ المساعد sein." },
      ],
      quiz: [
        {
          promptAr: "ما اسم المفعول الصحيح لـ (studieren)؟",
          promptTarget: "Sie hat in Berlin Medizin ___.",
          options: ["gestudiert", "studiert", "gestudieren", "studierte"],
          answerIndex: 1,
          explanationAr: "الأفعال المنتهية بـ -ieren لا تأخذ البادئة ge-.",
        },
      ],
    },
    {
      id: "de-a2-nebensaetze-weil-dass",
      level: "A2",
      titleAr: "الجمل الفرعية (weil, dass, wenn) — الفعل في النهاية",
      titleTarget: "Nebensätze mit weil, dass, wenn",
      summaryAr: "رحيل الفعل المصرف إلى آخر الجملة عند استخدام أدوات الربط الفرعية.",
      formulas: [
        { labelAr: "قاعدة Nebensatz", pattern: "الأداة (weil/dass/wenn/ob) + الفاعل + ... + الفعل المصرف (في النهاية)" },
        { labelAr: "فاصلة إلزامية", pattern: "توضع فاصلة (,) دائماً قبل أداة الربط" },
      ],
      explanationAr: [
        "الفرق عن (denn): أداة (denn = لأن) تترك الفعل في المركز الثاني، أما (weil) فترسل الفعل المصرف إلى نهاية الجملة.",
        "إذا بدأت بالجملة الفرعية أولاً (Weil es regnet, ...), يأتي الفعل المصرف للجملة الرئيسية مباشرة بعد الفاصلة (..., bleibe ich zu Hause).",
      ],
      examples: [
        { target: "Ich lerne Deutsch, weil ich in Deutschland arbeiten möchte.", ar: "أتعلم الألمانية لأنني أريد العمل في ألمانيا." },
        { target: "Wenn du Zeit hast, können wir uns treffen.", ar: "عندما يكون لديك وقت، يمكننا أن نلتقي." },
      ],
      mistakes: [
        { wrong: "Ich komme nicht, weil ich habe keine Zeit.", right: "Ich komme nicht, weil ich keine Zeit habe.", whyAr: "weil أداة جملة فرعية ترسل الفعل المصرف habe إلى نهاية الجملة." },
      ],
      quiz: [
        {
          promptAr: "اختر الترتيب الصحيح:",
          promptTarget: "Er sagt, dass er morgen ___.",
          options: ["kommt zurück", "zurückkommt", "zurück kommt", "kommen zurück"],
          answerIndex: 1,
          explanationAr: "في الجملة الفرعية يلتحم الفعل المنفصل ببادئته ويوضع في نهاية الجملة: zurückkommt.",
        },
      ],
    },
    {
      id: "de-a2-reflexive-comparative",
      level: "A2",
      titleAr: "الأفعال الانعكاسية والمقارنة البسيطة",
      titleTarget: "Reflexive Verben und Komparativ",
      summaryAr: "التعبير عن الروتين والمشاعر بالضمائر الانعكاسية والمقارنة بـ als و wie.",
      formulas: [
        { labelAr: "الضمير الانعكاسي", pattern: "mich, dich, sich, uns, euch, sich (وفي Dativ: mir, dir... عند وجود مفعول)" },
        { labelAr: "المقارنة", pattern: "الصفة + -er + als (من) · so + الصفة + wie (مثل)" },
      ],
      explanationAr: [
        "شواذ المقارنة والتفضيل: (gut → besser → am besten)، (viel → mehr → am meisten)، (gern → lieber → am liebsten).",
        "لاحظ التفضيل مع المفعول أو الرفع: (am + صفة + -sten) كظرف في النهاية، أما قبل الاسم فيأخذ نهايات الصفة (der beste Film).",
      ],
      examples: [
        { target: "Ich freue mich auf das Wochenende, aber ich wasche mir die Hände.", ar: "أتطلع بشوق لعطلة نهاية الأسبوع، وأغسل يديّ." },
        { target: "Der Zug ist schneller als das Auto, aber genauso teuer wie das Flugzeug.", ar: "القطار أسرع من السيارة، لكنه غالٍ مثل الطائرة." },
      ],
      mistakes: [
        { wrong: "Mein Bruder ist älter wie ich.", right: "Mein Bruder ist älter als ich.", whyAr: "مع صيغة التفاضل (-er) نستخدم als وليس wie؛ وwie للتساوي فقط." },
      ],
      quiz: [
        {
          promptAr: "أكمل جملة التساوي:",
          promptTarget: "Heute ist es ___ kalt ___ gestern.",
          options: ["so / als", "mehr / wie", "so / wie", "als / wie"],
          answerIndex: 2,
          explanationAr: "صيغة التساوي في الألمانية هي so + الصفة + wie.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "de-b1-adjektivdeklination",
      level: "B1",
      titleAr: "تصريف الصفات قبل الأسماء (Adjektivdeklination)",
      titleTarget: "Adjektivdeklination nach Artikel",
      summaryAr: "إضافة (-e / -en / -er / -es) للصفات حسب الأداة والحالة الإعرابية.",
      formulas: [
        { labelAr: "بعد der/die/das", pattern: "-e (مفرد رفع + مؤنث/محايد نصب) · -en (الباقي كله بما فيه Dativ والجمع!)" },
        { labelAr: "بعد ein/kein", pattern: "تأخذ الصفة علامة الأداة الغائبة في Nominativ/Akkusativ، و -en في Dativ" },
      ],
      explanationAr: [
        "قاعدة سهلة جداً: في حالة (Dativ) و(Genitiv) وكل الجمع بعد أداة، تأخذ الصفة دائماً (-en)!",
        "تظهر (-er / -es) مع (ein) لأنها أداة ناقصة لا تكشف الجنس: (ein neuer Tisch مذكر)، (ein neues Buch محايد).",
      ],
      table: {
        titleAr: "نهايات الصفة المختصرة",
        headers: ["الحالة", "مذكر", "مؤنث", "محايد", "جمع"],
        rows: [
          ["مع der/die/das (Nom)", "der gute", "die gute", "das gute", "die guten"],
          ["مع der/die/das (Akk)", "den guten", "die gute", "das gute", "die guten"],
          ["مع ein/kein (Nom)", "ein guter", "eine gute", "ein gutes", "keine guten"],
          ["مع ein/kein (Akk)", "einen guten", "eine gute", "ein gutes", "keine guten"],
        ],
      },
      examples: [
        { target: "Ich trinke einen heißen Kaffee in einem ruhigen Café.", ar: "أشرب قهوة ساخنة في مقهى هادئ." },
        { target: "Die neuen Kollegen sind sehr hilfsbereit.", ar: "الزملاء الجدد متعاونون جداً." },
      ],
      mistakes: [
        { wrong: "Ich habe ein altes Auto mit ein neuen Motor.", right: "Ich habe ein altes Auto mit einem neuen Motor.", whyAr: "mit تأخذ Dativ دائماً والصفة تأخذ -en." },
      ],
      quiz: [
        {
          promptAr: "اختر النهاية الصحيحة للفة:",
          promptTarget: "Wir wohnen in einer ___ Wohnung. (groß)",
          options: ["große", "großen", "großer", "großes"],
          answerIndex: 1,
          explanationAr: "in + موقع = Dativ، وفي Dativ تأخذ الصفة المسبوقة بأداة (einer) النهاية -en دائماً.",
        },
      ],
    },
    {
      id: "de-b1-praeteritum-passiv",
      level: "B1",
      titleAr: "الماضي الكتابي (Präteritum) والمبني للمجهول (Passiv)",
      titleTarget: "Präteritum und Passiv",
      summaryAr: "الماضي في الكتب ومع sein/haben/Modal، وبناء المجهول بـ werden.",
      formulas: [
        { labelAr: "Passiv الحاضر", pattern: "werden (مصرف) + ... + Partizip II" },
        { labelAr: "Passiv الماضي", pattern: "wurden (مصرف) + ... + Partizip II" },
      ],
      explanationAr: [
        "رغم أن المحادثة تفضل Perfekt، فإن أفعال (war, hatte, konnte, musste, wollte, durfte, gab) تُستخدم في الكلام بـ Präteritum لخفتها.",
        "في المبني للمجهول يُذكر الفاعل الحقيقي إن وُجد بـ (von + Dativ) إذا كان شخصاً، وبـ (durch + Akkusativ) إذا كان وسيلة.",
      ],
      examples: [
        { target: "Als Kind war ich oft bei meiner Oma und hatte viel Spaß.", ar: "عندما كنت طفلاً، كنت كثيراً عند جدتي واستمتعت جداً." },
        { target: "Die Brücke wird gerade von Ingenieuren gebaut.", ar: "الجسر يُبنى الآن من قِبل مهندسين." },
      ],
      mistakes: [
        { wrong: "Das Haus ist gebaut von Arbeitern (لحدث مستمر).", right: "Das Haus wird von Arbeitern gebaut.", whyAr: "فعل العملية (Vorgangspassiv) يتطلب werden وليس sein." },
      ],
      quiz: [
        {
          promptAr: "حوّل للمجهول في الماضي:",
          promptTarget: "Das Problem ___ gestern schnell gelöst.",
          options: ["wird", "wurde", "hat", "war"],
          answerIndex: 1,
          explanationAr: "المجهول في الماضي البسيط يستخدم wurde + Partizip II.",
        },
      ],
    },
    {
      id: "de-b1-relativsaetze-genitiv",
      level: "B1",
      titleAr: "جمل الوصل وحالة المضاف إليه (Genitiv)",
      titleTarget: "Relativsätze und der Genitiv",
      summaryAr: "ربط الجمل بضمائر الوصل حسب إعرابها في الجملة الثانوية، والتعبير عن الملكية بـ Genitiv.",
      formulas: [
        { labelAr: "المضاف إليه Genitiv", pattern: "des / eines (+ s/es في آخر المذكر والمحايد) · der / einer (مؤنث وجمع)" },
        { labelAr: "الفرق في الوصل", pattern: "جنس الضمير من الجملة الأولى، وإعرابه من الجملة الثانية!" },
      ],
      explanationAr: [
        "حروف جر تطلب Genitiv: (während أثناء، wegen بسبب، trotz رغم، statt بدلاً من). وفي الضمائر الوصلية يختلف Dativ الجمع عن الأداة العادية ليصبح (denen)، وGenitiv يصبح (dessen / deren).",
        "أرسل الفعل المصرف دائماً لنهاية جملة الوصل.",
      ],
      examples: [
        { target: "Das ist der Freund, dem ich gestern geholfen habe.", ar: "هذا هو الصديق الذي ساعدته أمس.", noteAr: "der Freund مذكر، لكن helfen يأخذ Dativ → dem" },
        { target: "Trotz des schlechten Wetters sind wir spazieren gegangen.", ar: "رغم الطقس السيئ ذهبنا للتنزه." },
      ],
      mistakes: [
        { wrong: "Der Mann, wer dort steht, ist mein Lehrer.", right: "Der Mann, der dort steht, ist mein Lehrer.", whyAr: "ضمير الوصل بعد اسم محدد هو der/die/das وليس wer أبداً." },
      ],
      quiz: [
        {
          promptAr: "اختر ضمير الوصل لـ (die Kinder) مع فعل (danken + Dativ):",
          promptTarget: "Die Kinder, ___ ich danke, freuen sich.",
          options: ["die", "denen", "deren", "dem"],
          answerIndex: 1,
          explanationAr: "ضمير الوصل في حالة Dativ الجمع هو denen.",
        },
      ],
    },
    {
      id: "de-b1-infinitiv-zu-final",
      level: "B1",
      titleAr: "جمل المصدر مع (zu) والتعليل (um...zu / damit)",
      titleTarget: "Infinitivsätze (zu, um...zu, ohne...zu)",
      summaryAr: "متى نضيف (zu) قبل المصدر والفرق بين فاعل واحد وفاعلين في الغاية.",
      formulas: [
        { labelAr: "مع فعل منفصل", pattern: "البادئة + zu + الفعل (einzukaufen, aufzustehen)" },
        { labelAr: "الغاية", pattern: "um ... zu + مصدر (نفس الفاعل) · damit + جملة فرعية (فاعلان مختلفان)" },
      ],
      explanationAr: [
        "لا نضع (zu) بعد الأفعال الناقصة (kann/muss) ولا أفعال الحركة والحواس (gehen, sehen, hören, lassen).",
        "بعد تعبيرات مثل (Ich habe vor / Es ist wichtig / Ich vergesse) يلزم وضع (zu) قبل المصدر في النهاية.",
      ],
      examples: [
        { target: "Ich lerne Deutsch, um in Wien zu studieren.", ar: "أتعلم الألمانية لكي أدرس في فيينا." },
        { target: "Sie spricht langsam, damit alle sie verstehen.", ar: "تتحدث ببطء لكي يفهمها الجميع." },
      ],
      mistakes: [
        { wrong: "Ich vergesse immer zu anrufen.", right: "Ich vergesse immer anzurufen.", whyAr: "في الفعل المنفصل تدخل zu بين البادئة والفعل وتُكتب كلمة واحدة." },
      ],
      quiz: [
        {
          promptAr: "اختر للفاعلين المختلفين:",
          promptTarget: "Ich erkläre es noch einmal, ___ du es besser verstehst.",
          options: ["um", "damit", "zu", "weil"],
          answerIndex: 1,
          explanationAr: "الفاعل الأول ich والثاني du؛ عند اختلاف الفاعلين نستخدم damit وتنتهي الجملة بالفعل المصرف.",
        },
      ],
    },
    {
      id: "de-b1-konjunktiv-2-intro",
      level: "B1",
      titleAr: "صيغة التمني والتهذيب (Konjunktiv II الحاضر)",
      titleTarget: "Konjunktiv II der Gegenwart",
      summaryAr: "الطلب اللطيف، النصائح، والتمني الخيالي باستخدام (würde / wäre / hätte / könnte).",
      formulas: [
        { labelAr: "معظم الأفعال", pattern: "würde + ... + Infinitif" },
        { labelAr: "الأفعال الخاصة", pattern: "wäre (sein) · hätte (haben) · könnte · müsste · sollte · dürfte" },
      ],
      explanationAr: [
        "لا نستخدم (würde) مع (sein, haben, Modalverben) بل نستخدم صيغها المباشرة (Ich wäre gern dort، وليس Ich würde dort sein).",
        "لتقديم نصيحة مهذبة نستخدم (sollte): (Du solltest mehr schlafen).",
      ],
      examples: [
        { target: "Wenn ich mehr Zeit hätte, würde ich Japanisch lernen.", ar: "لو كان لدي وقت أكثر، لتعلمت اليابانية." },
        { target: "Könnten Sie das bitte wiederholen?", ar: "هل يمكنك تكرار ذلك من فضلك؟" },
      ],
      mistakes: [
        { wrong: "Wenn ich reich würde sein...", right: "Wenn ich reich wäre...", whyAr: "فعل sein يأخذ صيغته الأصلية wäre في Konjunktiv II." },
      ],
      quiz: [
        {
          promptAr: "أكمل الأمنية غير الواقعية:",
          promptTarget: "Ich ___ jetzt am liebsten am Meer.",
          options: ["bin", "war", "wäre", "würde"],
          answerIndex: 2,
          explanationAr: "أمنية خيالية في الحاضر بفعل sein تصبح wäre.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "de-b2-konjunktiv-2-past-irreal",
      level: "B2",
      titleAr: "الندم والفرضيات الماضية (Konjunktiv II الماضي)",
      titleTarget: "Konjunktiv II der Vergangenheit",
      summaryAr: "التعبير عما كان يمكن أن يحدث في الماضي ولم يحدث.",
      formulas: [
        { labelAr: "التركيب", pattern: "hätte / wäre + ... + Partizip II" },
        { labelAr: "مع الناقص", pattern: "hätte + مصدر + فعل ناقص بالمصدر (hätte machen können)" },
      ],
      explanationAr: [
        "ينطبق اختيار (hätte) أو (wäre) تماماً كما في Perfekt. (Ich wäre früher gekommen = لكنت أتيت باكراً).",
        "لاحظ الجمل الشرطية دون (wenn): نضع (Hätte / Wäre) في بداية الجملة مباشرة! (Hätte ich das gewusst, ...).",
      ],
      examples: [
        { target: "Wenn er aufgepasst hätte, wäre der Unfall nicht passiert.", ar: "لو أنه انتبه، لما وقع الحادث." },
        { target: "Das hättest du mir früher sagen sollen!", ar: "كان ينبغي أن تخبرني بهذا في وقت أبكر!" },
      ],
      mistakes: [
        { wrong: "Wenn ich Zeit gehabt würde...", right: "Wenn ich Zeit gehabt hätte...", whyAr: "الماضي الخيالي لا يأخذ würde أبداً بل hätte أو wäre." },
      ],
      quiz: [
        {
          promptAr: "اختر صيغة الماضي الخيالي مع (fahren):",
          promptTarget: "Ohne dein Ticket ___ wir nicht nach Wien ___.",
          options: ["hätten / gefahren", "wären / gefahren", "würden / fahren", "sind / gefahren"],
          answerIndex: 1,
          explanationAr: "fahren فعل حركة يأخذ sein، وفي Konjunktiv II الماضي يصبح wäre + gefahren.",
        },
      ],
    },
    {
      id: "de-b2-n-deklination",
      level: "B2",
      titleAr: "الأسماء المذكرة الضعيفة (N-Deklination)",
      titleTarget: "Die N-Deklination",
      summaryAr: "قائمة الأسماء المذكرة التي تضيف (-n / -en) في كل الحالات ما عدا Nominativ المفرد.",
      formulas: [
        { labelAr: "القاعدة", pattern: "Nominativ المفرد بدون إضافة · Akk/Dat/Gen المفرد والجمع + (-n / -en)" },
        { labelAr: "أشهرها", pattern: "der Mensch, der Junge, der Kollege, der Kunde, der Student, der Nachbar, der Name (+ ns في Genitiv)" },
      ],
      explanationAr: [
        "تنطبق هذه القاعدة غالباً على المذكر العاقل المنتهي بـ (-e)، وعلى الألقاب المهنية اليونانية واللاتينية المنتهية بـ (-ant, -ent, -ist, -oge, -at).",
        "الأسماء المحايدة لا تدخل هذه القاعدة سوى كلمة واحدة مشهورة: (das Herz → des Herzens, dem Herzen).",
      ],
      examples: [
        { target: "Ich habe gestern meinen neuen Kollegen im Büro getroffen.", ar: "قابلت أمس زميلي الجديد في المكتب." },
        { target: "Der Arzt spricht mit dem Patienten.", ar: "يتحدث الطبيب مع المريض." },
      ],
      mistakes: [
        { wrong: "Ich kenne diesen Student gut.", right: "Ich kenne diesen Studenten gut.", whyAr: "Student من أسماء N-Deklination فتأخذ -en في Akkusativ وDativ." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة في حالة Dativ:",
          promptTarget: "Sie hilft dem ___ (der Nachbar).",
          options: ["Nachbar", "Nachbarn", "Nachbars", "Nachbaren"],
          answerIndex: 1,
          explanationAr: "der Nachbar يأخذ -n فقط في حالات N-Deklination.",
        },
      ],
    },
    {
      id: "de-b2-zweiteilige-konnektoren",
      level: "B2",
      titleAr: "الروابط المزدوجة (Zweiteilige Konnektoren)",
      titleTarget: "Zweiteilige Konnektoren",
      summaryAr: "إثراء الحجاج والمقارنات بالروابط الثنائية الدقيقة.",
      formulas: [
        { labelAr: "الجمع والتأكيد", pattern: "sowohl ... als auch (كلاهما) · nicht nur ... sondern auch" },
        { labelAr: "التخيير والنفي", pattern: "entweder ... oder (إما...أو) · weder ... noch (لا...ولا) · zwar ... aber" },
        { labelAr: "التناسب", pattern: "je + صفة مقارنة ... desto/umso + صفة مقارنة (كلما... كلما)" },
      ],
      explanationAr: [
        "في جملة (je ... desto): الأولى جملة فرعية (الفعل في النهاية)، والثانية الفعل يأتي بعد (desto + الصفة) مباشرة!",
        "تذكّر أن (weder ... noch) تنفي بذاتها فلا نضيف (nicht) في الجملة.",
      ],
      examples: [
        { target: "Je mehr man übt, desto sicherer spricht man.", ar: "كلما تدرب المرء أكثر، تحدث بثقة أكبر." },
        { target: "Das Angebot ist zwar teuer, aber die Qualität überzeugt.", ar: "العرض باهظ الثمن حقاً، لكن الجودة مقنعة." },
      ],
      mistakes: [
        { wrong: "Je mehr ich lerne, desto besser ich verstehe.", right: "Je mehr ich lerne, desto besser verstehe ich.", whyAr: "في نصف desto يكون الفعل مباشرة بعد (desto + الصفة) وقبل الفاعل." },
      ],
      quiz: [
        {
          promptAr: "اختر لنفي الأمرين معاً:",
          promptTarget: "Er trinkt ___ Kaffee ___ Tee.",
          options: ["entweder / oder", "sowohl / als auch", "weder / noch", "nicht nur / sondern"],
          answerIndex: 2,
          explanationAr: "weder ... noch تعني لا هذا ولا ذاك.",
        },
      ],
    },
    {
      id: "de-b2-subjektive-modalverben",
      level: "B2",
      titleAr: "الاستنتاج والاحتمال عبر الأفعال الناقصة (Subjektive Modalität)",
      titleTarget: "Subjektiver Gebrauch der Modalverben",
      summaryAr: "التعبير عن درجات اليقين ونقل الإشاعات بـ (müssen, dürften, können, sollen, wollen).",
      formulas: [
        { labelAr: "اليقين والاستبعاد", pattern: "muss (شبه مؤكد) · dürfte (محتمل جداً) · kann/könnte (ممكن) · kann nicht (مستحيل)" },
        { labelAr: "في الماضي", pattern: "Modalverb (حاضر) + Partizip II + haben/sein" },
      ],
      explanationAr: [
        "استعمال مميز للألمانية: (sollen) تعني «يُقال إن...» (Er soll sehr reich sein)، أما (wollen) فتعني «يزعم بنفسه أنه...» مع التشكيك في كلامه!",
        "في الماضي نضع المصدر التام بعد الفعل الناقص: (Er muss den Zug verpasst haben = لا بد أنه فاته القطار).",
      ],
      examples: [
        { target: "Das Licht ist aus; sie müssen schon schlafen.", ar: "الضوء مطفأ؛ لا بد أنهم نائمون بالفعل." },
        { target: "Er will zehn Sprachen sprechen, aber ich glaube ihm nicht.", ar: "هو يزعم أنه يتحدث عشر لغات، لكني لا أصدقه." },
      ],
      mistakes: [
        { wrong: "Er musste gestern zu Hause gewesen sein (للاستنتاج).", right: "Er muss gestern zu Hause gewesen sein.", whyAr: "في الاستنتاج عن الماضي نُبقي الفعل الناقص في الحاضر وننقل الزمن إلى المصدر التام." },
      ],
      quiz: [
        {
          promptAr: "ماذا يعني: Sie soll eine neue Stelle bekommen haben ؟",
          promptTarget: "اختر التفسير الدقيق:",
          options: ["يجب أن تحصل على وظيفة", "يُقال إنها حصلت على وظيفة جديدة", "تزعم هي ذلك", "تريد وظيفة"],
          answerIndex: 1,
          explanationAr: "soll هنا تفيد نقل الخبر عن الآخرين (يُقال إن).",
        },
      ],
    },
    {
      id: "de-b2-partizip-als-adjektiv",
      level: "B2",
      titleAr: "اسم الفاعل والمفعول كصفات مطوّلة",
      titleTarget: "Partizip I und II als Adjektiv (Linksattribut)",
      summaryAr: "التمييز بين الصفة الفاعلة (-end) والمفعولة، وضغط الجمل الوصلية.",
      formulas: [
        { labelAr: "Partizip I (فاعل مستمر)", pattern: "المصدر + d + نهاية الصفة (das lachende Kind)" },
        { labelAr: "Partizip II (مفعول مكتمل)", pattern: "Partizip II + نهاية الصفة (das reparierte Auto)" },
      ],
      explanationAr: [
        "تسمح الألمانية بوضع شرح طويل بين الأداة والاسم (Linksattribut): (das gestern von mir gekaufte Buch = الكتاب الذي اشتريته أمس).",
        "استخدم Partizip I للقيام بالفعل الآن، وPartizip II لما تم فعله أو ما اكتمل أثره.",
      ],
      examples: [
        { target: "Die im Garten spielenden Kinder sind sehr laut.", ar: "الأطفال الذين يلعبون في الحديقة صاخبون جداً." },
        { target: "Ein gut geschriebener Artikel überzeugt schnell.", ar: "المقال المكتوب جيداً يقنع بسرعة." },
      ],
      mistakes: [
        { wrong: "Die geschlafenen Kinder (بمعنى النائمون الآن).", right: "Die schlafenden Kinder.", whyAr: "فعل غير متعدٍ مستمر الآن يأخذ Partizip I (schlafend) وليس II." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة للمبني للمجهول المكتمل:",
          promptTarget: "Wir lesen den gestern ___ Brief.",
          options: ["ankommenden", "angekommenen", "ankommt", "gekommen"],
          answerIndex: 1,
          explanationAr: "الرسالة وصلت أمس واكتمل الحدث، وankommen يأخذ sein فيصح استعمال Partizip II كصفة (angekommen) مع نهاية Akkusativ المذكر -en.",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "de-c1-konjunktiv-1-indirekte-rede",
      level: "C1",
      titleAr: "الخطاب الصحفي المنقول (Konjunktiv I)",
      titleTarget: "Konjunktiv I in der indirekten Rede",
      summaryAr: "الحياد الصحفي والأكاديمي في نقل التصريحات دون تبنّي صحتها.",
      formulas: [
        { labelAr: "التكوين", pattern: "جذر المصدر + (-e, -est, -e, -en, -et, -en) · وsein: sei, seiest, sei, seien" },
        { labelAr: "قاعدة الاستبدال", pattern: "إذا تطابق Konjunktiv I مع المضارع العادي (مثل wir/sie)، نستعير Konjunktiv II (hätten/würden)" },
      ],
      explanationAr: [
        "نقرأ هذه الصيغة يومياً في نشرات الأخبار الألمانية (Tagesschau) لأنها تشير بوضوح: هذا ما قاله المتحدث، لا بالضرورة حقيقة مطلقة.",
        "في الماضي نستخدم (habe / sei + Partizip II): (Der Minister sagte, er habe den Vertrag unterschrieben).",
      ],
      examples: [
        { target: "Die Sprecherin betonte, das Land sei auf die Krise vorbereitet.", ar: "أكدت المتحدثة أن البلاد (بحسب قولها) مستعدة للأزمة." },
        { target: "Zeugen berichteten, sie hätten einen lauten Knall gehört.", ar: "أفاد شهود أنهم سمعوا دويّاً قوياً.", noteAr: "استعملنا hätten لتطابق haben مع الحاضر" },
      ],
      mistakes: [
        { wrong: "Er sagte, er ist unschuldig (في أسلوب صحفي رسمي).", right: "Er sagte, er sei unschuldig.", whyAr: "الخبر الصحفي الرسمي يتطلب Konjunktiv I (sei)." },
      ],
      quiz: [
        {
          promptAr: "حوّل لنقل صحفي رسمي: «Ich habe keine Informationen»",
          promptTarget: "Der Sprecher erklärte, er ___ keine Informationen.",
          options: ["hat", "habe", "hatte", "hätten"],
          answerIndex: 1,
          explanationAr: "Konjunktiv I من haben للغائب المفرد هو habe، وهو يختلف عن hat فُيعتمد مباشرة.",
        },
      ],
    },
    {
      id: "de-c1-nominalisierung-funktionsverben",
      level: "C1",
      titleAr: "الأسلبة الاسمية وأفعال الوظيفة (Funktionsverbgefüge)",
      titleTarget: "Nominalstil und Funktionsverbgefüge",
      summaryAr: "لغة العقود والبحوث والإدارة عبر تراكيب (اسم + فعل عام).",
      formulas: [
        { labelAr: "تراكيب قياسية", pattern: "eine Entscheidung treffen (يقرر) · in Betracht ziehen (يضع بالحسبان) · zur Verfügung stehen (يتوفر)" },
        { labelAr: "التحويل الاسمي", pattern: "weil/obwohl/während → wegen / trotz / während + اسم بـ Genitiv" },
      ],
      explanationAr: [
        "تحويل الجمل الفعلية (Verbalstil) إلى جمل اسمية مكثفة (Nominalstil) مهارة أساسية في امتحانات TestDaF وC1: (Obwohl es regnet → Trotz des Regens).",
        "تأخذ هذه التراكيب أفعالاً محددة ثابتة كـ (treffen, stellen, nehmen, bringen) ولا يجوز تبديلها عشوائياً.",
      ],
      examples: [
        { target: "Aufgrund des hohen Andrangs musste die Veranstaltung verlegt werden.", ar: "نظراً للإقبال الكبير، توجب نقل الفعالية." },
        { target: "Wir müssen alle Risiken in Betracht ziehen, bevor wir Maßnahmen ergreifen.", ar: "علينا أخذ جميع المخاطر بالاعتبار قبل اتخاذ الإجراءات." },
      ],
      mistakes: [
        { wrong: "Eine Entscheidung machen.", right: "Eine Entscheidung treffen.", whyAr: "الفعل الاصطلاحي الصحيح مع Entscheidung هو treffen وليس machen." },
      ],
      quiz: [
        {
          promptAr: "حوّل للـ Nominalstil: Während man das Gebäude sanierte...",
          promptTarget: "___ der Sanierung des Gebäudes...",
          options: ["Trotz", "Wegen", "Während", "Bei"],
          answerIndex: 2,
          explanationAr: "حرف الجر Während يطلب Genitiv ويترجم «أثناء» مباشرة.",
        },
      ],
    },
    {
      id: "de-c1-passiversatzformen",
      level: "C1",
      titleAr: "بدائل المبني للمجهول (Passiversatzformen)",
      titleTarget: "Alternativen zum Passiv",
      summaryAr: "التعبير عن الإمكانية والإلزام دون تكرار (werden + können/müssen).",
      formulas: [
        { labelAr: "الإمكانية (-bar / lassen)", pattern: "sich lassen + Infinitif · sein + zu + Infinitif · صفة (-bar/-lich)" },
        { labelAr: "الإلزام", pattern: "sein + zu + Infinitif (Die Regeln sind einzuhalten = يجب الالتزام بالقواعد)" },
      ],
      explanationAr: [
        "صيغة (sein + zu + المصدر) تحمل معنيين حسب السياق: الإمكانية أو الوجوب (Das Problem ist leicht zu lösen = يمكن حله بسهولة؛ هذه التعليمات واجبة الاتباع).",
        "صيغة (sich lassen + المصدر) تعني دائماً «يمكن أن يُفعل»: (Die Tür lässt sich nicht öffnen = لا يمكن فتح الباب).",
      ],
      examples: [
        { target: "Diese These lässt sich empirisch kaum belegen.", ar: "هذه الفرضية يصعب إثباتها تجريبياً." },
        { target: "Alle Unterlagen sind bis Freitag einzureichen.", ar: "يجب تسليم كافة الوثائق بحلول يوم الجمعة." },
      ],
      mistakes: [
        { wrong: "Das Gerät lässt leicht bedienen.", right: "Das Gerät lässt sich leicht bedienen.", whyAr: "البديل المجهولي بـ lassen يتطلب الضمير sich دائماً." },
      ],
      quiz: [
        {
          promptAr: "اختر بديل: Man kann diesen Fehler vermeiden.",
          promptTarget: "Dieser Fehler ist ___.",
          options: ["vermeiden", "vermeidbar", "zu vermieden", "vermeidend"],
          answerIndex: 1,
          explanationAr: "اللاحقة -bar على جذر الفعل المتعدي تعني القابلية للفعل (قابل للتجنب).",
        },
      ],
    },
    {
      id: "de-c1-weiterfuehrende-relativsaetze",
      level: "C1",
      titleAr: "جمل الوصل الشاملة لجملة كاملة (was / wobei / worauf)",
      titleTarget: "Weiterführende Relativsätze mit was und wo(r)-",
      summaryAr: "التعليق على جملة سابقة بأكملها دون الحاجة لتكرار الفكرة.",
      formulas: [
        { labelAr: "بدون حرف جر", pattern: "..., was + (الفعل في النهاية)" },
        { labelAr: "مع حرف جر", pattern: "..., wo(r) + حرف الجر (womit, wodurch, worüber, wobei)" },
      ],
      explanationAr: [
        "تُرجع (was) أو (worüber) إلى مضمون الجملة الأولى كلها وليس إلى كلمة واحدة: (Er hat abgesagt, was mich sehr überrascht hat).",
        "إذا بدأ حرف الجر بحرف علة نضيف (r) بين (wo) والحرف: (wo + über → worüber)، (wo + auf → worauf).",
      ],
      examples: [
        { target: "Die Studie wurde verschoben, worüber sich viele Forschende ärgerten.", ar: "أُجّلت الدراسة، وهو ما أثار استياء كثير من الباحثين." },
        { target: "Sie arbeitet effizient, wodurch das Team viel Zeit spart.", ar: "تعمل بكفاءة، مما يوفر للفريق وقتاً كثيراً." },
      ],
      mistakes: [
        { wrong: "Er hat gewonnen, das mich freut.", right: "Er hat gewonnen, was mich freut.", whyAr: "ضمير الوصل العائد على جملة كاملة هو was وليس das." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة الربط المناسبة لـ (auf etwas warten):",
          promptTarget: "Endlich kam die Antwort, ___ wir lange gewartet hatten.",
          options: ["auf was", "worauf", "auf das", "womit"],
          answerIndex: 1,
          explanationAr: "بدل (auf was) ندمج حرف الجر مع wo(r) لنحصل على worauf؛ (أو على الكلمة المؤنثة die Antwort فيصح هنا أيضاً auf die لكن للحدث الكلي worauf).",
        },
      ],
    },
    {
      id: "de-c1-partikeln-modal",
      level: "C1",
      titleAr: "أدوات التلوين العاطفي (Modalpartikeln)",
      titleTarget: "Abtönungspartikeln (doch, ja, halt, eben, wohl)",
      summaryAr: "الكلمات الصغيرة التي تمنح الألمانية روحها الطبيعية ونبرتها الخفية.",
      formulas: [
        { labelAr: "doch", pattern: "للتذكير بشيء يعرفه السامع أو تخفيف الأمر (Komm doch rein!)" },
        { labelAr: "ja / eben / wohl", pattern: "ja (مفاجأة) · eben/halt (قبول أمر واقع لا مفر منه) · wohl (تخمين)" },
      ],
      explanationAr: [
        "لا تُترجم هذه الأدوات حرفياً لكنها تحدد نبرة الجملة: (Das ist ja toll! = كم هذا رائع لم أتوقعه!).",
        "في وسط الجملة تظل غير منبورة وتوضع غالباً بعد الفعل والضمائر وقبل الأسماء الجديدة.",
      ],
      examples: [
        { target: "Du weißt doch, dass ich morgen verreise!", ar: "أنت تعلم بلا شك (كما اتفقنا) أنني أسافر غداً!" },
        { target: "Der Zug ist weg. Da kann man eben nichts machen.", ar: "فات القطار. لا حيلة لنا في هذا الأمر إذن." },
      ],
      mistakes: [
        { wrong: "Doch weißt du das! (بمعنى Modalpartikel).", right: "Du weißt das doch!", whyAr: "تقع أداة التلوين داخل الجملة (Mittelfeld) وليس في صدارتها." },
      ],
      quiz: [
        {
          promptAr: "ما النبرة التي تضيفها (ja) في: Du bist ja schon hier! ؟",
          promptTarget: "اختر الإحساس الدقيق:",
          options: ["غضب ورفض", "دهشة وسرور غير متوقع", "أمر صارم", "نفي قطعي"],
          answerIndex: 1,
          explanationAr: "ja وسط الجملة الخبرية تُظهر المفاجأة أو إدراك أمر واضح.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "de-c2-partizipialkonstruktionen-komplex",
      level: "C2",
      titleAr: "المُركّبات الصفية المتداخلة والقراءة الأكاديمية",
      titleTarget: "Erweiterte Partizipialattribute & Schachtelsätze",
      summaryAr: "تفكيك وبناء الجمل الألمانية الأكاديمية ذات الأقواس الممتدة.",
      formulas: [
        { labelAr: "هيكل القوس", pattern: "الأداة + [الزمان + السبب/المكان + الفاعل/المفعول + Partizip + نهاية] + الاسم" },
        { labelAr: "Gerundiv", pattern: "zu + Partizip I (ein kaum zu lösendes Problem = مشكلة يكاد يستحيل حلها)" },
      ],
      explanationAr: [
        "تركيب (zu + Partizip I) قمة في الإيجاز الفصيح، ويعادل (ein Problem, das kaum gelöst werden kann).",
        "عند قراءة جملة طويلة في نصوص فلسفية أو قانونية، حدد الأداة ثم اقفز إلى الاسم في نهاية التركيب ثم اقرأ من اليمين إلى اليسار.",
      ],
      examples: [
        { target: "Die vom Ausschuss erst gestern einstimmig verabschiedete Reform tritt in Kraft.", ar: "الإصلاح الذي أقرّته اللجنة بالإجماع أمس فقط يدخل حيز التنفيذ." },
        { target: "Es handelt sich um eine nicht zu unterschätzende Herausforderung.", ar: "يتعلق الأمر بتحدٍّ لا يُستهان به." },
      ],
      mistakes: [
        { wrong: "Ein zu lösend Problem.", right: "Ein zu lösendes Problem.", whyAr: "Gerundiv يُعامل كصفة قبل الاسم فيجب تصريفه بنهاية الجنس والحالة (-es)." },
      ],
      quiz: [
        {
          promptAr: "ما معنى (die noch zu klärenden Fragen)؟",
          promptTarget: "اختر المعنى الدقيق:",
          options: ["الأسئلة التي تم توضيحها", "الأسئلة التي لا تزال بحاجة إلى توضيح", "الأسئلة غير القابلة للحل", "الأسئلة التي طرحناها"],
          answerIndex: 1,
          explanationAr: "zu + Partizip I يعبر هنا عن وجوب/حتمية مستقبلية لم تتحقق بعد.",
        },
      ],
    },
    {
      id: "de-c2-vorfeld-topologie-fokus",
      level: "C2",
      titleAr: "طوبولوجيا الجملة الألمانية وتقديم البؤرة الدلالية",
      titleTarget: "Topologisches Feldermodell & Informationsstruktur",
      summaryAr: "الاستفادة البلاغية من Vorfeld و Mittelfeld و Nachfeld لقيادة انتباه القارئ.",
      formulas: [
        { labelAr: "ترتيب الحقول", pattern: "Vorfeld | Linke Satzklammer | Mittelfeld | Rechte Satzklammer | Nachfeld" },
        { labelAr: "قاعدة Mittelfeld", pattern: "المعروف (الضمائر) أولاً ← الجديد (الأسماء المنكرة) آخراً · Te-Ka-Mo-Lo" },
      ],
      explanationAr: [
        "إخراج المقارنة أو الجمل الطويلة إلى (Nachfeld) بعد الفعل الأخير يخفف الجملة ويزيد وقعها: (Er hat schneller reagiert, als alle erwartet hatten).",
        "تقديم المفعول به في (Vorfeld) يكسر الرتابة ويبرز التباين (Diesen Punkt muss man betonen).",
      ],
      examples: [
        { target: "Den ersten Entwurf haben wir abgelehnt; den zweiten hingegen befürwortet.", ar: "المسودة الأولى رفضناها؛ أما الثانية فأيدناها." },
        { target: "Es wurde länger über die Folgen diskutiert als über die Ursachen.", ar: "نوقشت النتائج وقتاً أطول مما نوقشت الأسباب." },
      ],
      mistakes: [
        { wrong: "Gestern hat gegeben meinem Bruder ein Freund das Buch.", right: "Gestern hat ihm ein Freund das Buch gegeben.", whyAr: "الضمائر في Mittelfeld تسبق الأسماء الكاملة دائماً، والفعل الثاني يذهب للقوس الأيمن." },
      ],
      quiz: [
        {
          promptAr: "لماذا توضع مقارنة (als ...) أحياناً في Nachfeld بعد الفعل؟",
          promptTarget: "اختر السبب الأسلوبي:",
          options: ["لأنها خطأ شائع", "لتفادي ثقل القوس الفعلي وتسهيل الفهم", "لتحويل الجملة إلى سؤال", "لإلغاء حالة Dativ"],
          answerIndex: 1,
          explanationAr: "الـ Ausklammerung (إخراج العبارة بعد القوس الأيمن) مبدأ أسلوبي معتمد مع المقارنات والحشو الطويل.",
        },
      ],
    },
    {
      id: "de-c2-irrealis-ohne-wenn-konditional",
      level: "C2",
      titleAr: "الشرط المقلوب والتنازل الراقي في الخُطب",
      titleTarget: "Uneingeleitete Konditional- und Konzessivsätze",
      summaryAr: "حذف (wenn) وقلب الفعل في الصدارة لبناء أسلوب رصين متماسك.",
      formulas: [
        { labelAr: "شرط بدون wenn", pattern: "Hätte/Wäre/Sollte/Käme + الفاعل + ..., (so) + الجملة الثانية" },
        { labelAr: "تنازل متقدم", pattern: "Mag + فاعل + noch so + صفة + sein · Und sei es auch nur..." },
      ],
      explanationAr: [
        "يضفي استخدام (Sollte + فاعل + مصدر) نغمة دبلوماسية وقانونية رفيعة لاحتمالات المستقبل: (Sollte es zu Verzögerungen kommen, informieren wir Sie).",
        "تركيب (Mag die Kritik noch so berechtigt sein...) يعادل: مهما يكن النقد محقاً...",
      ],
      examples: [
        { target: "Sollten weitere Fragen auftreten, stehen wir Ihnen jederzeit gern zur Verfügung.", ar: "في حال طرأت أسئلة إضافية، نبقى دوماً تحت تصرفكم بكل سرور." },
        { target: "Mag dieser Ansatz noch so vielversprechend klingen, bleibt er doch riskant.", ar: "مهما بدا هذا النهج واعداً، فإنه يظل محفوفاً بالمخاطر." },
      ],
      mistakes: [
        { wrong: "Sollte es kommt zu Problemen...", right: "Sollte es zu Problemen kommen...", whyAr: "بعد الفعل الناقص المقلوب Sollte يأتي الفعل الأصلي مصدراً في نهاية الشق الأول." },
      ],
      quiz: [
        {
          promptAr: "اختر التنازل الألماني الفصيح:",
          promptTarget: "___ diese Aufgabe auch noch so schwierig erscheinen, wir lösen sie.",
          options: ["Darf", "Mag", "Muss", "Will"],
          answerIndex: 1,
          explanationAr: "تركيب التنازل المعياري هو Mag ... auch noch so + صفة + مصدر.",
        },
      ],
    },
    {
      id: "de-c2-es-platzhalter-korrelat",
      level: "C2",
      titleAr: "الاستعمالات المتقدمة لـ (es) (Vorfeld-es و Korrelat-es)",
      titleTarget: "Funktionen von 'es' als Platzhalter und Korrelat",
      summaryAr: "التمييز الدقيق بين (es) الصورية التي تختفي عند قلب الجملة، و(es) الثابتة.",
      formulas: [
        { labelAr: "Vorfeld-es", pattern: "Es kamen viele Gäste. → Viele Gäste kamen. (تختفي es إذا تقدم غيرها)" },
        { labelAr: "Korrelat-es", pattern: "Ich begrüße es, dass... · Es hängt davon ab, ob... (تعود على جملة dass/zu)" },
      ],
      explanationAr: [
        "احذر! مع (Vorfeld-es) يتطابق الفعل مع الفاعل الحقيقي جمعاً أو مفرداً (Es stehen drei Punkte auf der Tagesordnung)، وتختفي (es) فوراً إذا بدأت بـ (Auf der Tagesordnung...).",
        "أما (es) الدالة على الأفعال غير الشخصية (Es regnet, Es geht um) فلا تختفي أبداً عند تغيير الترتيب.",
      ],
      examples: [
        { target: "Es bleibt abzuwarten, ob sich diese These bewahrheitet.", ar: "يبقى علينا الانتظار لنرى ما إذا كانت هذه الفرضية ستثبت صحتها." },
        { target: "Gestern kamen viele Gäste (بدون es!).", ar: "أمس حضر كثير من الضيوف." },
      ],
      mistakes: [
        { wrong: "Gestern kamen es viele Gäste.", right: "Gestern kamen viele Gäste.", whyAr: "Vorfeld-es تُملأ بها خانة الصدارة فقط وتُحذف تماماً إذا شغلها ظرف مثل gestern." },
      ],
      quiz: [
        {
          promptAr: "أي جملة صحيحة عند تقديم (Heute)؟",
          promptTarget: "الأصل: Es werden heute neue Gesetze beschlossen.",
          options: ["Heute werden es neue Gesetze beschlossen.", "Heute werden neue Gesetze beschlossen.", "Heute es werden neue Gesetze beschlossen.", "Heute beschlossen werden neue Gesetze."],
          answerIndex: 1,
          explanationAr: "في المجهول بدون فاعل محدد هنا توجد Vorfeld-es في البداية وتختفي عند وضع Heute في Vorfeld.",
        },
      ],
    },
    {
      id: "de-c2-register-archaisch-recht",
      level: "C2",
      titleAr: "دقائق الأسلوب الرفيع والانحرافات الدلالية الدقيقة",
      titleTarget: "Stilebenen, Präfixsemantik und Genitiv-Präpositionen",
      summaryAr: "التمييز الدقيق بين البادئات الدلالية المتقاربة وحروف الجر القانونية والفلسفية.",
      formulas: [
        { labelAr: "حروف جر متخصصة", pattern: "angesichts · anhand · kraft · mittels · ungeachtet · zugunsten (+ Genitiv)" },
        { labelAr: "بادئات دقيقة", pattern: "ver- (خطأ/استهلاك/تغيير) · zer- (تفتيت) · miss- (إساءة/فشل) · ent- (إزالة/نشوء)" },
      ],
      explanationAr: [
        "فهم البادئات يكشف مئات الكلمات الجديدة في C2: فكلمة (verfahren) تعني يضل/يتصرف وفق إجراء، و(zerbrechen) يتحطم شظايا، و(entkräften) يفنّد حجة ويسلب قوتها.",
        "حروف الجر النخبوية مثل (angesichts = بالنظر إلى/إزاء) و(ungeachtet = بغض النظر عن) تمنح المقالات التحليلية رصانة فورية.",
      ],
      examples: [
        { target: "Angesichts der jüngsten Entwicklungen bedarf es einer umfassenden Neubewertung.", ar: "إزاء التطورات الأخيرة، ثمة حاجة إلى إعادة تقييم شاملة." },
        { target: "Ungeachtet aller Bedenken wurde der Beschluss kraft des Gesetzes umgesetzt.", ar: "بغض النظر عن كافة التحفظات، نُفذ القرار بموجب القانون." },
      ],
      mistakes: [
        { wrong: "Er hat das Buch verlesen (بمعنى قرأه كاملاً).", right: "Er hat das Buch durchgelesen (بينما verlesen تعني أخطأ في القراءة أو تلا رسمياً).", whyAr: "تبديل البادئة يقلب الدلالة في الألمانية تماماً." },
      ],
      quiz: [
        {
          promptAr: "ما المعنى الدقيق لـ (Die Verhandlungen sind gescheitert) مع استخدام (angesichts)؟",
          promptTarget: "___ der unüberbrückbaren Differenzen scheiterten die Verhandlungen.",
          options: ["Angesichts", "Entgegen", "Dank", "Zufolge"],
          answerIndex: 0,
          explanationAr: "Angesichts + Genitiv تعني «إزاء / نظراً لـ» وتناسب السياق التحليلي.",
        },
      ],
    },
  ],
};
