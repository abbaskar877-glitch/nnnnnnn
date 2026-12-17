import type { LanguageGrammarCurriculum } from "./types";

export const IT_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "it",
  nameAr: "الإيطالية",
  nativeName: "Italiano",
  flag: "🇮🇹",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الإيطالية الكامل من A1 إلى C2: أدوات التعريف وتوافق الجنس والعدد، الأفعال النظامية والشاذة، الماضي القريب والناقص والبعيد، الضمائر المتصلة والمركبة، صيغة الشرط والشك Congiuntivo، والتراكيب الأدبية.",
  rules: [
    // ==================== A1 ====================
    {
      id: "it-a1-gender-number",
      level: "A1",
      titleAr: "جنس الأسماء وجمعها (-o / -a / -e)",
      titleTarget: "Genere e Numero dei Sostantivi",
      summaryAr: "معرفة المذكر والمؤنث والمفرد والجمع من الحرف الأخير للكلمة الإيطالية.",
      formulas: [
        { labelAr: "المذكر غالباً", pattern: "-o (مفرد: libro) ← -i (جمع: libri)" },
        { labelAr: "المؤنث غالباً", pattern: "-a (مفرد: casa) ← -e (جمع: case)" },
        { labelAr: "الأسماء المنتهية بـ -e", pattern: "-e (مفرد: fiore/chiave) ← -i (جمع: fiori/chiavi)" },
      ],
      explanationAr: [
        "تنتهي معظم الأسماء المذكرة بـ (-o) وتُجمع بـ (-i)، ومعظم المؤنثة بـ (-a) وتُجمع بـ (-e).",
        "الأسماء المنتهية بـ (-e) قد تكون مذكرة (il ristorante) أو مؤنثة (la notte)، لكن جمعها دائماً ينتهي بـ (-i).",
      ],
      examples: [
        { target: "Un ragazzo legge molti libri interessanti.", ar: "فتى يقرأ كتباً ممتعة كثيرة." },
        { target: "Le chiavi della macchina sono sul tavolo.", ar: "مفاتيح السيارة على الطاولة." },
      ],
      mistakes: [
        { wrong: "Due pizzas e due espressos.", right: "Due pizze e due espressi.", whyAr: "الجمع في الإيطالية يتغير فيه الحرف الأخير (-a→-e و -o→-i) وليس بإضافة s." },
      ],
      quiz: [
        {
          promptAr: "ما جمع كلمة (la città = المدينة) المنتهية بحرف عليه نبرة؟",
          promptTarget: "In Italia ci sono molte ___ antiche.",
          options: ["città", "citte", "citti", "cittàs"],
          answerIndex: 0,
          explanationAr: "الأسماء المنتهية بحرف صوتي منبور (à, è, ì, ò, ù) لا يتغير شكلها في الجمع.",
        },
      ],
    },
    {
      id: "it-a1-articles",
      level: "A1",
      titleAr: "أدوات التعريف والتنكير (il, lo, la, l')",
      titleTarget: "Articoli Determinativi e Indeterminativi",
      summaryAr: "اختيار الأداة الصحيحة بدقة حسب جنس الكلمة والحرف الأول الذي تبدأ به.",
      formulas: [
        { labelAr: "المذكر المفرد", pattern: "il (عادي) · l' (صوتي) · lo (s+ساكن، z، gn، ps، y، x)" },
        { labelAr: "جمع المذكر", pattern: "il → i  |  l' / lo → gli" },
        { labelAr: "المؤنث", pattern: "la / l' (مفرد) ← le (جمع دائماً)" },
      ],
      explanationAr: [
        "تأخذ الكلمة المذكرة المبدوءة بحرف (z) أو (s+ساكن) مثل (studente, zaino) الأداة (lo) في المفرد و(gli) في الجمع و(uno) للتنكير لتسهيل النطق.",
        "في المؤنث لا توجد أداة خاصة لـ (s+ساكن): تأخذ (la) أو (l') قبل الصوتي، وفي الجمع تأخذ (le) دائماً: (la studentessa / le studentesse).",
      ],
      table: {
        titleAr: "ملخص أدوات التعريف والتنكير",
        headers: ["الحالة", "تعريف مفرد", "تعريف جمع", "تنكير"],
        rows: [
          ["مذكر ساكن عادي", "il libro", "i libri", "un libro"],
          ["مذكر s+ساكن / z", "lo zaino / lo studente", "gli zaini / gli studenti", "uno zaino"],
          ["مذكر حرف صوتي", "l'amico", "gli amici", "un amico"],
          ["مؤنث ساكن / صوتي", "la casa / l'amica", "le case / le amiche", "una casa / un'amica"],
        ],
      },
      examples: [
        { target: "Lo studente ha un'idea brillante e gli amici la apprezzano.", ar: "لدى الطالب فكرة رائعة والأصدقاء يقدرونها." },
        { target: "Vorrei un caffè e una bottiglia d'acqua.", ar: "أود قهوة وزجاجة ماء." },
      ],
      mistakes: [
        { wrong: "Il studente / un amica.", right: "Lo studente / un'amica.", whyAr: "قبل s+ساكن للمذكر نستخدم lo، وقبل الصوتي للمؤنث النكرة نستخدم الفاصلة العليا un'." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة التعريف لجمع (lo zio = العم):",
          promptTarget: "___ zii vengono a cena stasera.",
          options: ["I", "Gli", "Le", "Li"],
          answerIndex: 1,
          explanationAr: "أداة lo تُجمع إلى gli دائماً.",
        },
      ],
    },
    {
      id: "it-a1-essere-avere",
      level: "A1",
      titleAr: "المضارع البسيط وفعلَا Essere و Avere",
      titleTarget: "Il Presente: Essere, Avere e -are/-ere/-ire",
      summaryAr: "تصريف أهم فعلين في الإيطالية والمجموعات الثلاث للأفعال المنتظمة.",
      formulas: [
        { labelAr: "Essere (يكون)", pattern: "sono, sei, è, siamo, siete, sono" },
        { labelAr: "Avere (يملك)", pattern: "ho, hai, ha, abbiamo, avete, hanno (h صامتة)" },
      ],
      explanationAr: [
        "لا يُشترط ذكر الضمير (io, tu, noi...) لأن نهاية الفعل في الإيطالية تحدد الفاعل بوضوح.",
        "الأفعال المنتظمة تنقسم إلى (-are مثل parlare)، و(-ere مثل prendere)، و(-ire مثل partire). وبعض أفعال -ire تأخذ المقطع (-isc-) في المفرد و(loro) مثل capisco / finisco.",
      ],
      examples: [
        { target: "Sono italiano, ho venticinque anni e parlo due lingue.", ar: "أنا إيطالي، عمري 25 عاماً وأتحدث لغتين." },
        { target: "Non capisco questa parola, puoi ripetere?", ar: "لا أفهم هذه الكلمة، هل يمكنك الإعادة؟" },
      ],
      mistakes: [
        { wrong: "Io sono 20 anni.", right: "Ho 20 anni.", whyAr: "العمر والجوع والعطش والحر في الإيطالية تأخذ فعل avere مثل الفرنسية." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف الصحيح للفعل (capire = يفهم) مع (noi = نحن):",
          promptTarget: "Noi ___ molto bene l'italiano.",
          options: ["capisciamo", "capiamo", "capiscono", "capisco"],
          answerIndex: 1,
          explanationAr: "المقطع (-isc-) لا يدخل في تصريف noi و voi إطلاقاً، لذا تصبح capiamo.",
        },
      ],
    },
    {
      id: "it-a1-prepositions-articulated",
      level: "A1",
      titleAr: "حروف الجر البسيطة والمدمجة (Preposizioni Articolate)",
      titleTarget: "Preposizioni Semplici e Articolate",
      summaryAr: "دمج حروف الجر الأساسية (di, a, da, in, su) مع أدوات التعريف تلقائياً.",
      formulas: [
        { labelAr: "di + أداة", pattern: "del, dello, dell', della, dei, degli, delle" },
        { labelAr: "in + أداة", pattern: "nel, nello, nell', nella, nei, negli, nelle" },
        { labelAr: "a / su + أداة", pattern: "al, alla, agli / sul, sulla, sugli" },
      ],
      explanationAr: [
        "إذا اجتمع حرف جر من (di, a, da, in, su) مع أداة تعريف، يجب دمجهما في كلمة واحدة: فـ (in + il) تصبح (nel)، و(a + la) تصبح (alla).",
        "نقول (in Italia / in ufficio) للمناطق أو التعابير الثابتة بدون أداة، لكن مع التخصيص ندمج الأداة: (nell'ufficio del direttore).",
      ],
      examples: [
        { target: "Vado al supermercato con la mia amica.", ar: "أذهب إلى السوبرماركت مع صديقتي." },
        { target: "Il gatto dorme sulla sedia nella cucina.", ar: "القطة تنام على الكرسي في المطبخ." },
      ],
      mistakes: [
        { wrong: "Vado a il lavoro.", right: "Vado al lavoro.", whyAr: "يجب دمج حرف الجر a مع أداة التعريف il لتصبح al." },
      ],
      quiz: [
        {
          promptAr: "ادمج (in + lo) أمام كلمة (zaino = حقيبة الظهر):",
          promptTarget: "Il quaderno è ___ zaino.",
          options: ["in lo", "nel", "nello", "allo"],
          answerIndex: 2,
          explanationAr: "التركيب الصحيح لـ in + lo هو nello.",
        },
      ],
    },
    {
      id: "it-a1-modal-verbs",
      level: "A1",
      titleAr: "الأفعال الناقصة (Volere, Potere, Dovere)",
      titleTarget: "Verbi Modali (+ Infinito)",
      summaryAr: "التعبير عن الرغبة، القدرة، والواجب يليها المصدر مباشرة بدون حرف جر.",
      formulas: [
        { labelAr: "القاعدة", pattern: "volere (أريد) / potere (أستطيع) / dovere (يجب أن) + مصدر" },
        { labelAr: "التهذيب", pattern: "Vorrei... (أودّ...) ألطف من Voglio... (أريد)" },
      ],
      explanationAr: [
        "الأفعال الناقصة الثلاثة غير منتظمة في التصريف لكنها سهلة الحفظ، ويتبعها المصدر مباشرة دون وضع حرف جر فاصل.",
        "في المطاعم والمتاجر يُفضل دوماً استخدام الصيغة الشرطية اللطيفة (Vorrei) بدل (Voglio).",
      ],
      examples: [
        { target: "Domani devo lavorare, non posso uscire.", ar: "غداً يجب أن أعمل، لا أستطيع الخروج." },
        { target: "Vorrei prenotare un tavolo per due persone.", ar: "أود حجز طاولة لشخصين." },
      ],
      mistakes: [
        { wrong: "Voglio di partire.", right: "Voglio partire.", whyAr: "لا يُفصل بين الفعل الناقص والمصدر بحرف الجر di." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف الصحيح: (أنتم تستطيعون الجلوس هنا):",
          promptTarget: "Voi ___ sedervi qui.",
          options: ["potete", "possono", "puoi", "possiamo"],
          answerIndex: 0,
          explanationAr: "تصريف potere مع voi هو potete.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "it-a2-passato-prossimo",
      level: "A2",
      titleAr: "الماضي القريب (Passato Prossimo)",
      titleTarget: "Il Passato Prossimo (Avere vs Essere)",
      summaryAr: "الزمن الأساسي لحكاية الأحداث المكتملة في الماضي باستخدام فعل مساعد واسم المفعول.",
      formulas: [
        { labelAr: "المتعدي (مع avere)", pattern: "avere (حاضر) + اسم المفعول (-ato/-uto/-ito) ← لا يتطابق" },
        { labelAr: "الحركة والانعكاسي (مع essere)", pattern: "essere (حاضر) + اسم المفعول ← يتطابق (-o/-a/-i/-e)" },
      ],
      explanationAr: [
        "أغلب الأفعال تأخذ (avere) ولا يتغير آخر اسم المفعول مع الفاعل: (Maria ha mangiato).",
        "أفعال الحركة والانتقال (andare, venire, arrivare, partire, uscire, tornare) والبقاء (stare, rimanere) والأفعال الانعكاسية تأخذ (essere)، وهنا يتغير آخر اسم المفعول ليطابق الفاعل جنساً وعدداً: (Maria è andata / Loro sono arrivati).",
      ],
      examples: [
        { target: "Ieri sera siamo andati al cinema e abbiamo visto un bel film.", ar: "أمس مساءً ذهبنا إلى السينما وشاهدنا فيلماً جميلاً." },
        { target: "Elena non è ancora tornata da Milano.", ar: "لم تعد إيلينا من ميلانو بعد." },
      ],
      mistakes: [
        { wrong: "Laura ha andato a Roma.", right: "Laura è andata a Roma.", whyAr: "فعل andare فعل حركة يأخذ المساعد essere، واسم المفعول يتطابق مع Laura المؤنثة (-a)." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة لجمع المؤنث (البنات وصلن):",
          promptTarget: "Le ragazze ___ arrivate in orario.",
          options: ["hanno", "sono", "siete", "è"],
          answerIndex: 1,
          explanationAr: "arrivate اسم مفعول جمع مؤنث مع فعل حركة، فيحتاج المساعد sono.",
        },
      ],
    },
    {
      id: "it-a2-imperfetto",
      level: "A2",
      titleAr: "الماضي المستمر والوصفي (Imperfetto)",
      titleTarget: "L'Imperfetto",
      summaryAr: "وصف العادات القديمة، المشاهد، العمر، الطقس، والخلفيات الزمنية في الماضي.",
      formulas: [
        { labelAr: "النهايات المنتظمة", pattern: "-vo, -vi, -va, -vamo, -vate, -vano" },
        { labelAr: "الفرق مع Passato Prossimo", pattern: "Imperfetto (خلفية مستمرة)  vs  Passato Prossimo (حدث قاطع مكتمل)" },
      ],
      explanationAr: [
        "تصريف Imperfetto سهل جداً وأشهر شواذه أربعة فقط: essere (ero), fare (facevo), dire (dicevo), bere (bevevo).",
        "عند اجتماع الفعلين: الحدث الطويل الذي كان جارياً يأخذ Imperfetto، والحدث المفاجئ الذي قاطعه يأخذ Passato Prossimo.",
      ],
      examples: [
        { target: "Quando ero piccolo, giocavo sempre in giardino.", ar: "عندما كنت صغيراً، كنت ألعب دائماً في الحديقة." },
        { target: "Mentre dormivo, è suonato il telefono.", ar: "بينما كنت نائماً، رنّ الهاتف." },
      ],
      mistakes: [
        { wrong: "Quando ho avuto 10 anni, vivevo a Napoli.", right: "Quando avevo 10 anni, vivevo a Napoli.", whyAr: "العمر والحالات المستمرة في الماضي تصف خلفية فتأخذ Imperfetto (avevo)." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف الصحيح: (كان الطقس جميلاً أمس):",
          promptTarget: "Ieri ___ molto bello e c'era il sole.",
          options: ["faceva", "ha fatto", "faccia", "farà"],
          answerIndex: 0,
          explanationAr: "وصف حالة الطقس في الماضي يأخذ Imperfetto: faceva.",
        },
      ],
    },
    {
      id: "it-a2-reflexive-verbs",
      level: "A2",
      titleAr: "الأفعال الانعكاسية (الروتين اليومي)",
      titleTarget: "Verbi Riflessivi (mi, ti, si, ci, vi, si)",
      summaryAr: "الأفعال التي يقع أثرها على الفاعل نفسه مثل الاستيقاظ وارتداء الملابس.",
      formulas: [
        { labelAr: "المضارع", pattern: "mi / ti / si / ci / vi / si + الفعل المصرف (Mi sveglio alle 7)" },
        { labelAr: "الماضي القريب", pattern: "تأخذ جميعها المساعد essere وجوباً (Mi sono svegliato/a)" },
      ],
      explanationAr: [
        "تنتهي الأفعال الانعكاسية في المصدر بـ (-si) مثل (alzarsi = ينهض، vestirsi = يلبس). عند التصريف يتحول (si) لضمير يسبق الفعل.",
        "في الماضي القريب تأخذ جميع الأفعال الانعكاسية المساعد (essere) ويتطابق اسم المفعول مع الفاعل.",
      ],
      examples: [
        { target: "Ogni mattina mi alzo presto e mi faccio una doccia.", ar: "كل صباح أنهض باكراً وآخذ حماماً." },
        { target: "Ci siamo divertiti molto alla festa.", ar: "استمتعنا كثيراً في الحفلة." },
      ],
      mistakes: [
        { wrong: "Mi ho alzato tardi.", right: "Mi sono alzato tardi.", whyAr: "كل فعل انعكاسي يأخذ essere في الماضي وليس avere." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة: (متى ستتقابلون؟ - incontrarsi):",
          promptTarget: "A che ora ___ voi due?",
          options: ["vi incontrate", "si incontrano", "ci incontriamo", "ti incontri"],
          answerIndex: 0,
          explanationAr: "الضمير الانعكاسي لـ (voi) هو vi.",
        },
      ],
    },
    {
      id: "it-a2-direct-object-pronouns",
      level: "A2",
      titleAr: "ضمائر المفعول به المباشر",
      titleTarget: "Pronomi Diretti (lo, la, li, le)",
      summaryAr: "تجنب تكرار الاسم باستبداله بضمير مفعول به مباشر قبل الفعل.",
      formulas: [
        { labelAr: "الضمائر", pattern: "mi (ني), ti (ك), lo (ه), la (ها), ci (نا), vi (كم), li (هم), le (هن)" },
        { labelAr: "الماضي القريب", pattern: "يتطابق اسم المفعول مع lo/la/li/le! (L'ho vista = رأيتُها)" },
      ],
      explanationAr: [
        "يأتي الضمير المباشر قبل الفعل المصرف: (Leggi il giornale? Sì, lo leggo).",
        "قاعدة مهمة جداً: إذا سبقت ضمائر الغائب (lo, la, li, le) فعلاً في الماضي القريب، يجب مطابقة آخر اسم المفعول مع الضمير (Li ho comprati = اشتريتُها للمذكر الجمع، Le ho viste = رأيتُهن).",
      ],
      examples: [
        { target: "Prendi questo caffè? Sì, lo bevo volentieri.", ar: "هل تأخذ هذه القهوة؟ نعم، أشربها بكل سرور." },
        { target: "Dove sono le mie scarpe? Le hai messe nell'armadio?", ar: "أين حذائي؟ هل وضعتَه في الخزانة؟" },
      ],
      mistakes: [
        { wrong: "Hai visto Maria? Sì, l'ho visto.", right: "Sì, l'ho vista.", whyAr: "عندما يُستبدل المفعول المؤنث بالضمير la، يتطابق اسم المفعول ليصبح vista." },
      ],
      quiz: [
        {
          promptAr: "استبدل (i fiori = الزهور، جمع مذكر):",
          promptTarget: "Compri i fiori? Sì, ___ compro subito.",
          options: ["li", "le", "lo", "gli"],
          answerIndex: 0,
          explanationAr: "جمع المذكر في المفعول المباشر هو li.",
        },
      ],
    },
    {
      id: "it-a2-possessive-family",
      level: "A2",
      titleAr: "صفات الملكية وأفراد العائلة",
      titleTarget: "Aggettivi Possessivi (il mio / mia madre)",
      summaryAr: "قواعد استخدام أداة التعريف قبل الملكية ومتى تُحذف مع الأقارب.",
      formulas: [
        { labelAr: "القاعدة العامة", pattern: "الأداة + ضمير الملكية + الاسم (il mio libro / la tua casa)" },
        { labelAr: "استثناء العائلة", pattern: "أقارب مفرد غير موصوف ← بدون أداة (mio fratello) | عدا loro (il loro padre)" },
      ],
      explanationAr: [
        "خلافاً للإنجليزية، تسبق أداة التعريف صفةَ الملكية دائماً في الإيطالية، وتتطابق الأداة والملكية مع المملوك لا المالك: (la sua macchina قد تعني سيارته أو سيارتها).",
        "تُحذف الأداة مع أفراد العائلة في المفرد المجرد فقط (mia sorella, tuo padre)، وتعود في الجمع (le mie sorelle) أو عند وجود تصغير أو صفة (la mia cara madre).",
      ],
      examples: [
        { target: "Mio fratello vive a Firenze con la sua famiglia.", ar: "أخي يعيش في فلورنسا مع عائلته." },
        { target: "I miei genitori arrivano domani.", ar: "والداي يصلان غداً." },
      ],
      mistakes: [
        { wrong: "La mia madre cucina bene.", right: "Mia madre cucina bene.", whyAr: "الوالدة مفرد قريب غير موصوف فتحذف الأداة قبل mia." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة بمعنى (أختهم):",
          promptTarget: "___ studia medicina.",
          options: ["Loro sorella", "La loro sorella", "Le loro sorella", "La sua sorella"],
          answerIndex: 1,
          explanationAr: "الضمير loro يحتفظ بأداة التعريف دائماً حتى مع أفراد العائلة المفردين.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "it-b1-future-simple",
      level: "B1",
      titleAr: "المستقبل البسيط والاحتمال (Futuro Semplice)",
      titleTarget: "Il Futuro Semplice",
      summaryAr: "الخطط المستقبلية والتخمينات الحالية باستخدام صيغة المستقبل.",
      formulas: [
        { labelAr: "النهايات", pattern: "-ò, -ai, -à, -emo, -ete, -anno" },
        { labelAr: "تغيير -are", pattern: "يتحول حرف a إلى e في الجذر (parlare → parlerò)" },
      ],
      explanationAr: [
        "يُشتق المستقبل بحذف (-e) من المصدر وإضافة النهايات مع تحويل -ar إلى -er في المجموعة الأولى، وتُحذف بعض الحروف في الشواذ: (andare→andrò, avere→avrò, fare→farò, venire→verrò).",
        "استعمال إيطالي أصيل: يُستعمل المستقبل للتعبير عن التخمين في الحاضر: (Che ore sono? Saranno le tre = لا بد أنها الساعة الثالثة الآن).",
      ],
      examples: [
        { target: "L'anno prossimo andremo in vacanza in Sicilia.", ar: "في العام القادم سنذهب في عطلة إلى صقلية." },
        { target: "Marco non risponde; forse sarà ancora in riunione.", ar: "ماركو لا يرد؛ ربما لا يزال في الاجتماع." },
      ],
      mistakes: [
        { wrong: "Domani parlarò con il direttore.", right: "Domani parlerò con il direttore.", whyAr: "أفعال (-are) تتحول إلى (-er-) في المستقبل والشرط." },
      ],
      quiz: [
        {
          promptAr: "صرّف الفعل (fare = يفعل) في المستقبل مع (io):",
          promptTarget: "Prometto che lo ___ domani.",
          options: ["farò", "ferò", "facerò", "farà"],
          answerIndex: 0,
          explanationAr: "جذر fare الشاذ في المستقبل هو far- فتصبح farò.",
        },
      ],
    },
    {
      id: "it-b1-indirect-pronouns",
      level: "B1",
      titleAr: "ضمائر المفعول غير المباشر و (Piacere)",
      titleTarget: "Pronomi Indiretti e il verbo Piacere",
      summaryAr: "الضمائر بمعنى (لي، له، لها) وكيفية عمل أفعال الإعجاب والشوق والاهتمام.",
      formulas: [
        { labelAr: "الضمائر", pattern: "mi (لي), ti (لك), gli (له/لهم), le (لها), ci (لنا), vi (لكم)" },
        { labelAr: "فعل Piacere", pattern: "ضمير غير مباشر + piace (مفرد/مصدر) أو piacciono (جمع)" },
      ],
      explanationAr: [
        "فعل (piacere = يعجب) يتبع الشيء المحبوب وليس الشخص: فإذا أحببتُ القهوة فـ (القهوة تُعجبني ← Mi piace il caffè)، وإذا أحببتُ الكلاب فـ (Mi piacciono i cani).",
        "لاحظ أن الضمير غير المباشر للمفرد المؤنث هو (le = لها) بينما للمذكر المفرد هو (gli = له)، وفي الحديث المعاصر تُستعمل (gli) للجمع أيضاً بدل (loro).",
      ],
      examples: [
        { target: "Le ho telefonato ieri per dirle la novità.", ar: "اتصلتُ بها أمس لأخبرها بالخبر الجديد." },
        { target: "Ti piacciono i film italiani?", ar: "هل تعجبك الأفلام الإيطالية؟" },
      ],
      mistakes: [
        { wrong: "Io piaccio molto la musica.", right: "Mi piace molto la musica.", whyAr: "الفاعل النحوي في piacere هو الشيء المحبوب (la musica) والمُحِب يُوضع كضمير غير مباشر (mi)." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة: (أعجبتني الكتب التي أهديتني إياها):",
          promptTarget: "I libri che mi hai regalato ___ molto.",
          options: ["mi piace", "mi piacciono", "li piaccio", "gli piace"],
          answerIndex: 1,
          explanationAr: "المحبوب جمع (i libri) لذا يُصرف الفعل في الجمع: piacciono.",
        },
      ],
    },
    {
      id: "it-b1-ci-and-ne",
      level: "B1",
      titleAr: "الضميران السحريان (ci و ne)",
      titleTarget: "Le Particelle Ci e Ne",
      summaryAr: "استبدال المكان بـ (ci) والكمية أو الموضوع المسبوق بـ di بـ (ne).",
      formulas: [
        { labelAr: "ci (المكان / إلى هناك)", pattern: "Vai a Roma? Sì, ci vado domani." },
        { labelAr: "ne (الكمية / منه / عنه)", pattern: "Quanti caffè bevi? Ne bevo due al giorno." },
      ],
      explanationAr: [
        "تختصر (ci) عبارة المكان السابقة مثل (لها/فيها/هناك)، كما تدخل في تعابير ثابتة مثل (c'è / ci sono = يوجد) و(volerci = يستغرق وقتاً).",
        "تختصر (ne) جزءاً من كمية (أو لا شيء منه: Non ne voglio!) أو موضوعاً يسبقه حرف الجر (di): (Parliamo del progetto → Ne parliamo).",
      ],
      examples: [
        { target: "Quante mele vuoi? Ne prendo quattro, grazie.", ar: "كم تفاحة تريد؟ سآخذ أربعاً (منها)، شكراً." },
        { target: "Quanto tempo ci vuole per arrivare in centro?", ar: "كم من الوقت يلزم للوصول إلى وسط المدينة؟" },
      ],
      mistakes: [
        { wrong: "Quanti fratelli hai? Ho due.", right: "Ne ho due.", whyAr: "عند ذكر العدد بدون تكرار الاسم المعدود في الإيطالية، يُلزم وجود الضمير ne." },
      ],
      quiz: [
        {
          promptAr: "اختر الضمير المناسب بمعنى (نذهب إلى هناك كل صيف):",
          promptTarget: "Amiamo la Sardegna e ___ andiamo ogni estate.",
          options: ["ci", "ne", "la", "le"],
          answerIndex: 0,
          explanationAr: "العودة على مكان جغرافي تأخذ الضمير ci.",
        },
      ],
    },
    {
      id: "it-b1-conditional-present",
      level: "B1",
      titleAr: "الشرطية التهذيبية والفرضية (Condizionale)",
      titleTarget: "Il Condizionale Presente",
      summaryAr: "الطلبات اللطيفة، النصائح، والتعبير عما تود فعله أو ما قد يحدث في فرضية.",
      formulas: [
        { labelAr: "النهايات", pattern: "-ei, -esti, -ebbe, -emmo, -este, -ebbero" },
        { labelAr: "الأشهر في التهذيب", pattern: "vorrei (أود) · potrei (هل يمكنني) · dovrei (ينبغي)" },
      ],
      explanationAr: [
        "يشترك Condizionale مع المستقبل في نفس الجذر (تحويل -ar إلى -er ونفس الجذور الشاذة مثل avr-, sar-, vorr-)، ولكن بنهايات مختلفة.",
        "يُستعمل لتوجيه نصيحة بلطف (Al tuo posto, studierei di più) أو لنقل خبر غير مؤكد في الصحافة.",
      ],
      examples: [
        { target: "Potrebbe abbassare un po' la voce, per favore?", ar: "هل يمكنك خفض صوتك قليلاً من فضلك؟" },
        { target: "Mi piacerebbe molto visitare Venezia.", ar: "يسعدني جداً أن أزور البندقية." },
      ],
      mistakes: [
        { wrong: "Io vorrebbe un tè caldo.", right: "Vorrei un tè caldo.", whyAr: "صيغة المتكلم (أنا) تنتهي بـ (-ei) بينما (-ebbe) للغائب المفرد." },
      ],
      quiz: [
        {
          promptAr: "كيف تنصح صديقك بلطف: (مكانك، سأقبل العرض)؟",
          promptTarget: "Al posto tuo, ___ l'offerta.",
          options: ["accetterei", "accetterò", "accetto", "accettavo"],
          answerIndex: 0,
          explanationAr: "النصيحة والافتراض الحاضر تأخذ Condizionale Presente: accetterei.",
        },
      ],
    },
    {
      id: "it-b1-comparatives-superlatives",
      level: "B1",
      titleAr: "المقارنة والتفضيل المطلق (-issimo)",
      titleTarget: "Comparativi e Superlativi",
      summaryAr: "المقارنة بين شيئين والاختيار بين (di و che) وصيغة التفضيل المطلق.",
      formulas: [
        { labelAr: "المقارنة", pattern: "più / meno + صفة + di (مع اسم/ضمير)  |  che (مع صفتين/فعلين/حرفي جر)" },
        { labelAr: "التفضيل المطلق", pattern: "الصفة + issimo/a/i/e (bellissimo = جميل جداً)" },
      ],
      explanationAr: [
        "أهم قاعدة في المقارنة: نستخدم (di) إذا قارنّا بين اسمين أو ضميرين (Roma è più grande di Milano)، ونستخدم (che) إذا قارنّا بين صفتين أو فعلين أو حرفي جر (È più facile leggere che scrivere).",
        "توجد صيغ شاذة أنيقة: buono ← migliore (أفضل) / ottimo (ممتاز)، cattivo ← peggiore (أسوأ) / pessimo.",
      ],
      examples: [
        { target: "Questo ristorante è più caro di quello vicino alla stazione.", ar: "هذا المطعم أغلى من ذلك القريب من المحطة." },
        { target: "È più divertente viaggiare in treno che guidare nel traffico.", ar: "السفر بالقطار أمتع من القيادة في الزحام." },
      ],
      mistakes: [
        { wrong: "Luca è più alto che Marco.", right: "Luca è più alto di Marco.", whyAr: "عند مقارنة شخصين أو اسمين بصفة واحدة نستخدم di لا che." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة المقارنة الصحيحة هنا: (الجو هنا أكثر برودة منه في الجنوب):",
          promptTarget: "Qui fa più freddo ___ al sud.",
          options: ["di", "che", "come", "quanto"],
          answerIndex: 1,
          explanationAr: "المقارنة بين ظرفين أو عبارتي جر (qui مقابل al sud) تأخذ che.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "it-b2-congiuntivo-presente",
      level: "B2",
      titleAr: "صيغة الشك والرأي (Congiuntivo Presente)",
      titleTarget: "Il Congiuntivo Presente",
      summaryAr: "الركيزة الكبرى للإيطالية الراقية بعد أفعال الرأي والأمل والشك والمشاعر.",
      formulas: [
        { labelAr: "تبديل النهايات", pattern: "-are ← -i, -i, -i, -iamo, -iate, -ino | -ere/-ire ← -a, -a, -a, -iamo, -iate, -ano" },
        { labelAr: "الاستعمال الإلزامي", pattern: "Penso che / Spero che / Credo che / Bisogna che + Congiuntivo" },
      ],
      explanationAr: [
        "متى تعبّر عن رأي شخصي (Penso che)، أو تمنٍّ (Spero che)، أو شك (Dubito che)، أو حاجة (È importante che) باختلاف الفاعل، يجب وضع الفعل بعد (che) في صيغة Congiuntivo.",
        "لاحظ أن أفعال (-are) تأخذ (i) في المفرد وأفعال (-ere/-ire) تأخذ (a)، ويكون تصريف io و tu و lui/lei متطابقاً تماماً، لذا يُنصح بذكر الضمير عند اللبس: (Credo che tu abbia ragione).",
      ],
      examples: [
        { target: "Penso che questo progetto sia molto utile per tutti.", ar: "أعتقد أن هذا المشروع مفيد جداً للجميع." },
        { target: "Spero che tu possa venire alla mia festa sabato.", ar: "آمل أن تتمكن من المجيء إلى حفلتي يوم السبت." },
      ],
      mistakes: [
        { wrong: "Penso che lui è bravo.", right: "Penso che lui sia bravo.", whyAr: "تعبير الرأي (Penso che) يتطلب Congiuntivo في الفصحى والعامية المهذبة." },
      ],
      quiz: [
        {
          promptAr: "صرّف (avere) في صيغة Congiuntivo:",
          promptTarget: "Credo che Maria ___ ragione.",
          options: ["ha", "abbia", "avrà", "aveva"],
          answerIndex: 1,
          explanationAr: "صيغة Congiuntivo للفعل avere مع المفرد هي abbia.",
        },
      ],
    },
    {
      id: "it-b2-combined-pronouns",
      level: "B2",
      titleAr: "الضمائر المركبة (Glielo, Me la, Te ne)",
      titleTarget: "Pronomi Combinati",
      summaryAr: "دمج ضمير الشخص (له/لي/لك) مع ضمير الشيء (ه/ها/منه) في تعبير واحد سلس.",
      formulas: [
        { labelAr: "تغيير الحرف i → e", pattern: "mi→me | ti→te | ci→ce | vi→ve  +  lo/la/li/le/ne" },
        { labelAr: "قاعدة gli / le", pattern: "gli و le كلاهما يتحول إلى glie- ويُكتب متصلاً (glielo, gliela, gliene)" },
      ],
      explanationAr: [
        "عندما يجتمع ضميران معاً (مثل: أعطيكَ إياه)، يأتي الضمير غير المباشر أولاً وينقلب آخره إلى (e): (Te lo do = أعطيكه).",
        "لاحظ أن (gli + lo) و(le + lo) تنصهران في كلمة واحدة: (glielo = له إياه أو لها إياه): (Glielo dico subito = سأقوله له/لها فوراً).",
      ],
      examples: [
        { target: "Mi presti la tua penna? Te la restituisco tra poco.", ar: "هل تعيرني قلمك؟ أعيده لك بعد قليل." },
        { target: "Quando vedi Paolo, diglielo da parte mia.", ar: "عندما ترى باولو، أخبره بذلك من طرفي." },
      ],
      mistakes: [
        { wrong: "Mi lo dai, per favore?", right: "Me lo dai, per favore?", whyAr: "يتحول الضمير mi إلى me أمام lo/la/li/le/ne." },
      ],
      quiz: [
        {
          promptAr: "ادمج (لها + إياهم جمع مذكر: le + li):",
          promptTarget: "Hai comprato i regali per Anna? Sì, ___ porto stasera.",
          options: ["glieli", "le li", "glili", "glie li"],
          answerIndex: 0,
          explanationAr: "تندمج gli/le مع li في كلمة واحدة متصلة: glieli.",
        },
      ],
    },
    {
      id: "it-b2-periodi-ipotetici",
      level: "B2",
      titleAr: "جمل الشرط الثلاث (Periodo Ipotetico)",
      titleTarget: "Il Periodo Ipotetico (1°, 2° e 3° tipo)",
      summaryAr: "بناء جمل الشرط الواقعية، والممكنة، والمستحيلة في الماضي بدقة صارمة.",
      formulas: [
        { labelAr: "النوع 1 (حقيقة)", pattern: "Se + مضارع/مستقبل , مضارع/مستقبل/أمر" },
        { labelAr: "النوع 2 (محتمل/خيالي الآن)", pattern: "Se + Congiuntivo Imperfetto (-ssi) , Condizionale Presente (-ei)" },
        { labelAr: "النوع 3 (مستحيل في الماضي)", pattern: "Se + Congiuntivo Trapassato (avessi/fossi) , Condizionale Passato" },
      ],
      explanationAr: [
        "النوع الثاني يصف واقعاً مغايراً للحظة الراهنة: (Se avessi tempo, viaggerei = لو كان لدي وقت لسافرتُ).",
        "تجنب أشهر خطأ شائع في الإيطالية وهو وضع (Condizionale) بعد (Se) مباشرة! بعد (Se) لا نضع -ei إطلاقاً بل -ssi.",
      ],
      examples: [
        { target: "Se fossi in te, accetterei subito questo lavoro.", ar: "لو كنت مكانك لقبلتُ هذا العمل فوراً." },
        { target: "Se avessimo studiato di più, avremmo superato l'esame.", ar: "لو كنا قد درسنا أكثر لاجتزنا الامتحان." },
      ],
      mistakes: [
        { wrong: "Se avrei soldi, comprerei una casa.", right: "Se avessi soldi, comprerei una casa.", whyAr: "ممنوع استخدام Condizionale (avrei) بعد كلمة الشرط Se؛ الصواب Congiuntivo Imperfetto (avessi)." },
      ],
      quiz: [
        {
          promptAr: "أكمل الشرط الثاني (لو علمتُ لساعدتُك):",
          promptTarget: "Se lo ___, ti aiuterei volentieri.",
          options: ["sapessi", "saprei", "so", "sapevo"],
          answerIndex: 0,
          explanationAr: "جواب الشرط في Condizionale (aiuterei) يفرض Congiuntivo Imperfetto (sapessi) بعد Se.",
        },
      ],
    },
    {
      id: "it-b2-passive-si-passivante",
      level: "B2",
      titleAr: "المبني للمجهول (Essere / Venire) وصيغة Si Impersonale",
      titleTarget: "Forma Passiva e Si Impersonale / Passivante",
      summaryAr: "التعبير عن الأفعال المجهولة الفاعل أو العادات العامة مثل (يُقال / يُباع).",
      formulas: [
        { labelAr: "المجهول القياسي", pattern: "essere / venire (في الأزمنة البسيطة) + اسم المفعول" },
        { labelAr: "Si للعموم والمجهول", pattern: "Si + فعل مفرد (للمفرد)  |  Si + فعل جمع (للجمع: Si vendono case)" },
      ],
      explanationAr: [
        "استخدام (venire) بدل (essere) في الأزمنة البسيطة يبرز الحدث نفسه لا الحالة الثابتة: (La porta viene chiusa alle 20 = يُغلَق الباب عند الثامنة).",
        "تُستخدم (si) للتعميم في اللوحات والأوصاف: (In Italia si mangia bene = يأكل الناس جيداً في إيطاليا، Qui si parlano molte lingue).",
      ],
      examples: [
        { target: "In questa città si vedono molti monumenti storici.", ar: "تُرى في هذه المدينة معالم تاريخية كثيرة." },
        { target: "I documenti verranno firmati dal direttore domani.", ar: "ستُوقَّع الوثائق من قِبَل المدير غداً." },
      ],
      mistakes: [
        { wrong: "In questa libreria si vende libri rari.", right: "In questa libreria si vendono libri rari.", whyAr: "بما أن نائب الفاعل جمع (libri rari)، يجب تصريف الفعل مع الجمع (vendono)." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة للوحة متجر (تُباع التذاكر هنا):",
          promptTarget: "Qui ___ i biglietti.",
          options: ["si vendono", "si vende", "vendono", "è venduto"],
          answerIndex: 0,
          explanationAr: "الجمع (i biglietti) يطابق الفعل مع si passivante في الجمع: si vendono.",
        },
      ],
    },
    {
      id: "it-b2-gerund-participle-connectors",
      level: "B2",
      titleAr: "اسم الحال (Gerundio) وأسماء الوصل المركبة (Cui / Il quale)",
      titleTarget: "Il Gerundio e i Pronomi Relativi (cui / il quale)",
      summaryAr: "دمج الأفعال للتعبير عن السبب والوسيلة واستخدام أسماء الوصل بعد حروف الجر.",
      formulas: [
        { labelAr: "Gerundio (بـ / أثناء / لأن)", pattern: "-ando (-are) | -endo (-ere/-ire) + (مع الضمائر في آخره: facendolo)" },
        { labelAr: "الاسم الموصول المجرور", pattern: "حرف جر + cui (لا يتغير)  أو  حرف جر مدمج + quale/i" },
      ],
      explanationAr: [
        "الضمير الموصول (che) لا يسبقه حرف جر أبداً! بعد أي حرف جر (con, per, in, a, di) نستخدم (cui) أو (il quale): (L'amico con cui parlo = الصديق الذي أتحدث معه).",
        "يختصر (Gerundio) جملة كاملة عن الوسيلة أو الشرط: (Leggendo impari molto = بالقراءة تتعلم كثيراً)، ويلتصق به الضمير في آخره (dicendomi = قائلاً لي).",
      ],
      examples: [
        { target: "La città in cui sono nato è molto tranquilla.", ar: "المدينة التي وُلدتُ فيها هادئة جداً." },
        { target: "Studiando con costanza, otterrai ottimi risultati.", ar: "بالدراسة المستمرة ستحقق نتائج ممتازة." },
      ],
      mistakes: [
        { wrong: "La persona con che lavoro è gentile.", right: "La persona con cui lavoro è gentile.", whyAr: "ممنوع مجيء che بعد حرف جر؛ يجب استعمال cui أو la quale." },
      ],
      quiz: [
        {
          promptAr: "اختر الضمير الموصول الصحيح: (السبب الذي لأجله اتصلتُ بك):",
          promptTarget: "Ecco il motivo per ___ ti ho chiamato.",
          options: ["che", "cui", "chi", "cosa"],
          answerIndex: 1,
          explanationAr: "بعد حرف الجر per يُستخدم الاسم الموصول cui.",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "it-c1-passato-remoto",
      level: "C1",
      titleAr: "الماضي البعيد والأدبي (Passato Remoto)",
      titleTarget: "Il Passato Remoto e il Trapassato Remoto",
      summaryAr: "الزمن المعتمد في الروايات والتاريخ والقصص المروية عن حقب منتهية.",
      formulas: [
        { labelAr: "الاستعمال", pattern: "أحداث تاريخية أو سرد روائي منقطع تماماً عن الحاضر (Dante scrisse la Divina Commedia)" },
        { labelAr: "الأشهر الشاذة (io / lui)", pattern: "essere: fui/fu | fare: feci/fece | dire: dissi/disse | scrivere: scrissi/scrisse" },
      ],
      explanationAr: [
        "في شمال إيطاليا تُحكى الحياة اليومية بـ Passato Prossimo، بينما يغلب Passato Remoto في الأدب والصحف التاريخية وفي محادثات الجنوب الإيطالي.",
        "العديد من الأفعال في هذا الزمن لها جذران: جذر شاذ لضمائر (io, lui/lei, loro) مثل (presi, prese, presero)، وجذر منتظم لضمائر (tu, noi, voi) مثل (prendesti, prendemmo, prendeste).",
      ],
      examples: [
        { target: "Nel 1861 l'Italia divenne un regno unito.", ar: "في عام 1861 أصبحت إيطاليا مملكة موحدة." },
        { target: "Appena ebbe letto la lettera, uscì di corsa.", ar: "ما إن فرغ من قراءة الرسالة حتى خرج مسرعاً." },
      ],
      mistakes: [
        { wrong: "Nel 1492 Colombo scoprì l'America... e stamattina vidi un film (خلط زمني في الشمال).", right: "Stamattina ho visto un film; nel 1492 Colombo scoprì l'America.", whyAr: "للحدث القريب المرتبط باليوم نستخدم Passato Prossimo، وللبعيد التاريخي نستخدم Passato Remoto." },
      ],
      quiz: [
        {
          promptAr: "اختر الماضي البعيد للفعل (nascere = يولد):",
          promptTarget: "Leonardo da Vinci ___ nel 1452.",
          options: ["nacque", "nasceva", "nascette", "è nato"],
          answerIndex: 0,
          explanationAr: "التصريف التاريخي القياسي لـ nascere في Passato Remoto للغائب المفرد هو nacque.",
        },
      ],
    },
    {
      id: "it-c1-concordanza-tempi-congiuntivo",
      level: "C1",
      titleAr: "تطابق الأزمنة في الشك (Concordanza dei Tempi)",
      titleTarget: "Concordanza dei Tempi al Congiuntivo",
      summaryAr: "الربط الدقيق بين زمن الفعل الرئيسي وزمن الجملة التابعة في صيغة Congiuntivo.",
      formulas: [
        { labelAr: "رئيسي مضارع + سابق", pattern: "Penso che lui sia già partito (Congiuntivo Passato)" },
        { labelAr: "رئيسي ماضي + معاصر", pattern: "Pensavo che lui fosse a casa (Congiuntivo Imperfetto)" },
        { labelAr: "رئيسي ماضي + أسبق", pattern: "Pensavo che lui fosse già uscito (Congiuntivo Trapassato)" },
      ],
      explanationAr: [
        "الاختيار بين أزمنة Congiuntivo الأربعة يعتمد على علاقتين: زمن الفعل الأول (حاضر أم ماضٍ)، وهل الحدث الثاني وقع قبله أم معه أم بعده.",
        "إذا كان الفعل الرئيسي في الماضي (Credevo che, Non sapevo che)، فلا نستخدم Congiuntivo Presente بل Imperfetto للتزامن وTrapassato للأسبقية.",
      ],
      examples: [
        { target: "Credevo che tu fossi già arrivato a casa.", ar: "ظننتُ أنك كنت قد وصلت إلى البيت بالفعل." },
        { target: "Nonostante avesse lavorato tutto il giorno, non sembrava stanco.", ar: "رغم أنه كان قد عمل طوال اليوم، لم يبدُ متعباً." },
      ],
      mistakes: [
        { wrong: "Pensavo che lui sia malato.", right: "Pensavo che lui fosse malato.", whyAr: "لأن الفعل الرئيسي ماضٍ (pensavo)، يلزم أن يكون التابع في Congiuntivo Imperfetto." },
      ],
      quiz: [
        {
          promptAr: "اختر الزمن الدقيق: (لم أكن أعتقد أنهم سيفهمون ذلك لاحقاً):",
          promptTarget: "Non credevo che loro lo ___ così presto.",
          options: ["avrebbero capito", "capissero", "capiscano", "abbiano capito"],
          answerIndex: 0,
          explanationAr: "للتعبير عن مستقبلٍ بالنسبة لنقطة في الماضي (مستقبل في الماضي)، نستخدم Condizionale Passato (avrebbero capito).",
        },
      ],
    },
    {
      id: "it-c1-concessive-final-clauses",
      level: "C1",
      titleAr: "الروابط الاستدراكية والشرطية المتقدمة (Benché, Purché, Affinché)",
      titleTarget: "Congiunzioni Subordinanti (con Congiuntivo)",
      summaryAr: "الروابط الأنيقة التي تفرض صيغة Congiuntivo وجوباً للتعبير عن التناقض والشرط والغاية.",
      formulas: [
        { labelAr: "رغم أن", pattern: "Benché / Sebbene / Nonostante / Malgrado + Congiuntivo" },
        { labelAr: "بشرط أن / قبل أن", pattern: "Purché / A condizione che / Prima che + Congiuntivo" },
        { labelAr: "لكي (مع اختلاف الفاعل)", pattern: "Affinché / Perché + Congiuntivo" },
      ],
      explanationAr: [
        "تحكم هذه الروابط صيغة Congiuntivo تلقائياً حتى لو بدت الحقيقة مؤكدة: (Benché piova, esco = رغم أن السماء تمطر، سأخرج).",
        "في حال تساوي الفاعل مع الغاية نستخدم (per + مصدر)، أما إذا اختلف الفاعل فنستخدم (affinché / perché + Congiuntivo): (Te lo spiego affinché tu capisca).",
      ],
      examples: [
        { target: "Sebbene avesse poche risorse, riuscì a completare la ricerca.", ar: "رغم امتلاكه موارد قليلة، نجح في إتمام البحث." },
        { target: "Ti presto il libro purché tu me lo restituisca venerdì.", ar: "أعيرك الكتاب بشرط أن تعيده لي يوم الجمعة." },
      ],
      mistakes: [
        { wrong: "Nonostante ha molta esperienza, è ancora umile.", right: "Nonostante abbia molta esperienza, è ancora umile.", whyAr: "تأخذ nonostante مع الفعل التابع صيغة Congiuntivo لا المضارع الإخباري." },
      ],
      quiz: [
        {
          promptAr: "اختر الرابط بمعنى (لكي) مع اختلاف الفاعل:",
          promptTarget: "Alzo la voce ___ tutti possano sentirmi.",
          options: ["affinché", "benché", "prima che", "nonostante"],
          answerIndex: 0,
          explanationAr: "الرابط affinché يعني (من أجل أن / لكي) ويتبعه Congiuntivo.",
        },
      ],
    },
    {
      id: "it-c1-causative-fare-lasciare",
      level: "C1",
      titleAr: "السببية بـ (Fare + المصدر) وموضع الضمير",
      titleTarget: "Costrutti Causativi (Fare / Lasciare + Infinito)",
      summaryAr: "صياغة (جعلتُه يفعل) وترتيب الضمائر معها بشكل سليم.",
      formulas: [
        { labelAr: "مفعول واحد", pattern: "Faccio riparare la macchina (أُصلح السيارة لدى مختص)" },
        { labelAr: "مع ذكر الفاعل المنفّذ", pattern: "Faccio riparare la macchina al meccanico (يتحول المنفذ لمجرور بـ a)" },
      ],
      explanationAr: [
        "عندما يقوم الفاعل بإيكال العمل لغيره نستخدم (fare + مصدر) بدون فاصل. إذا كان المصدر لازماً فيأخذ المنفذ مفعولاً مباشراً (Faccio ridere Marco).",
        "إذا كان المصدر متعدياً وله مفعول به، يصبح من نفّذ الفعل غير مباشر بـ (a) أو ضمير غير مباشر (gli/le): (Glielo faccio leggere = أجعله يقرأه).",
      ],
      examples: [
        { target: "Ho fatto tradurre il contratto da un esperto.", ar: "جعلتُ خبيراً يترجم العقد." },
        { target: "Lascia stare, ci penso io domani.", ar: "دع الأمر، سأتولى أنا الموضوع غداً." },
      ],
      mistakes: [
        { wrong: "Faccio il meccanico riparare l'auto.", right: "Faccio riparare l'auto al meccanico.", whyAr: "في الإيطالية لا يُفصل بين fare والمصدر بالاسم؛ بل يأتي المصدر ملاصقاً لـ fare دائماً." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة: (أجعل طلابي يقرؤون النص — جمع):",
          promptTarget: "Faccio leggere il testo ___.",
          options: ["ai miei studenti", "i miei studenti", "per i miei studenti", "con i miei studenti"],
          answerIndex: 0,
          explanationAr: "وجود مفعول به مباشر (il testo) يحوّل منفذ القراءة إلى مجرور بـ a (ai miei studenti).",
        },
      ],
    },
    {
      id: "it-c1-implicit-clauses",
      level: "C1",
      titleAr: "الجمل المختزلة الضمنية (Preposizione + Infinito / Participio)",
      titleTarget: "Proposizioni Implicite",
      summaryAr: "تحويل الجمل التابعة الطويلة إلى عبارات مختصرة بالمصدر الماضي واسم المفعول.",
      formulas: [
        { labelAr: "بعد أن... (سابقاً)", pattern: "Dopo aver / essere + اسم المفعول (Dopo aver finito, uscì)" },
        { labelAr: "باسم المفعول المطلق", pattern: "Arrivato a casa, si riposò (حين وصل إلى البيت، استراح)" },
      ],
      explanationAr: [
        "بدل تكرار الضمائر والزمن مع (dopo che)، نختصر الجملة عند وحدة الفاعل بـ (dopo + مصدر ماضٍ): (Dopo aver cenato = بعد أن تعشيت).",
        "كذلك في السرد الأنيق يُبدأ الجملة باسم المفعول مباشرة (Finita la lezione, tutti uscirono = ما إن انتهى الدرس حتى خرج الجميع).",
      ],
      examples: [
        { target: "Prima di prendere una decisione, conviene riflettere bene.", ar: "قبل اتخاذ قرار، يجدر التفكير جيداً." },
        { target: "Chiusa la porta, si rese conto di aver dimenticato le chiavi.", ar: "وما إن أُغلق الباب حتى أدرك أنه نسي المفاتيح." },
      ],
      mistakes: [
        { wrong: "Dopo mangiare, vado sempre a camminare.", right: "Dopo aver mangiato, vado sempre a camminare.", whyAr: "كلمة dopo تتطلب المصدر المركب (المصدر الماضي) وليس المصدر البسيط." },
      ],
      quiz: [
        {
          promptAr: "اختر الاختزال الصحيح بعد (dopo):",
          promptTarget: "___ a Roma, mi sono subito ambientato.",
          options: ["Dopo essere arrivato", "Dopo arrivare", "Dopo che arrivato", "Essendo arrivare"],
          answerIndex: 0,
          explanationAr: "فعل arrivare يأخذ المساعد essere، ومع dopo يصبح المصدر الماضي: dopo essere arrivato.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "it-c2-pleonastic-pronouns-emphasis",
      level: "C2",
      titleAr: "التقديم والتأخير وتكرار الضمير العفوي (Dislocazione)",
      titleTarget: "Dislocazione a Sinistra e a Destra",
      summaryAr: "التركيب البلاغي للتركيز على المفعول أو الموضوع عبر تكرار الضمير كما في لغة أهل البلاد.",
      formulas: [
        { labelAr: "التقديم التوكيدي", pattern: "المفعول به المقدَّم , الضمير العائد + الفعل (Il caffè, lo prendo amaro)" },
        { labelAr: "التوكيد المنقسم (Cleft)", pattern: "È + العنصر المراد إبرازه + che + بقية الجملة" },
      ],
      explanationAr: [
        "رغم تحذير الكتب المدرسية منها قديماً، أصبحت (Dislocazione a sinistra) سمة أصيلة للإيطالية الحية والأدب الحديث لإبراز المفعول في الصدارة متبوعاً بضميره: (I soldi, li ho già spediti).",
        "أما (Frase scissa) فتمنح حجة بليغة لتحديد المسؤولية أو التصحيح: (Non è lui che ha sbagliato, sei tu!).",
      ],
      examples: [
        { target: "Questo film, l'ho già visto almeno tre volte.", ar: "هذا الفيلم، لقد شاهدته ثلاث مرات على الأقل." },
        { target: "È proprio su questo punto che dobbiamo concentrarci.", ar: "إنها هذه النقطة بالذات التي يجب أن نركز عليها." },
      ],
      mistakes: [
        { wrong: "A me mi piace molto (تكرار زائد في الكتابة الرسمية).", right: "A me piace molto (رسمي) أو Mi piace.", whyAr: "رغم شيوع 'A me mi' في الحديث الدارج، يُعد تكراراً مرفوضاً في الكتابة الفصيحة بخلاف تقديم المفعول به المباشر." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تستخدم أسلوب التركيز المنقسم (Frase scissa) لتصحيح معلومة؟",
          promptTarget: "اختر الصياغة الإبلاغية:",
          options: ["È domani che parte il treno, non oggi.", "Il treno parte domani.", "Domani partirà il treno.", "Partirà il treno domani."],
          answerIndex: 0,
          explanationAr: "الصيغة (È ... che ...) تسلط الضوء الحصري على الزمان (غداً بالذات).",
        },
      ],
    },
    {
      id: "it-c2-enclitic-literary-pronouns",
      level: "C2",
      titleAr: "الضمائر اللاحقة الأدبية والربط الرسمي (Vendesi / Eccolo)",
      titleTarget: "Pronomi Enclitici e Forme Fisse",
      summaryAr: "أشكال الإلحاق الخاصة في اللوحات التجارية، النصوص القانونية، والنثر الكلاسيكي.",
      formulas: [
        { labelAr: "إعلانات البيع/الإيجار", pattern: "Vendesi (يُباع) · Affittasi (يُؤجّر) · Cercasi (مطلوب)" },
        { labelAr: "الأمر والاختصار", pattern: "Dimmi (قل لي) · Vacci (اذهب إلى هناك) · Dammelo (أعطنيه)" },
      ],
      explanationAr: [
        "تلاحظ في شوارع إيطاليا لافتات مثل (Affittasi) و(Vendesi)؛ وهي بقايا قديمة من التصاق (si) بآخر الفعل في الصدارة، وتقابلهما في الجمع (Vendonsi / Affittansi).",
        "كذلك في الأمر المختزل مع الأفعال ذات المقطع الواحد (da', di', fa', sta', va') يُضاعف الحرف الساكن للضمير الملحق باستثناء (gli): (dimmi, fammi, vacci, مقابل digli).",
      ],
      examples: [
        { target: "Affittasi luminoso bilocale in centro storico.", ar: "للإيجار شقة من غرفتين مضيئة في الوسط التاريخي." },
        { target: "Stammi a sentire, non fartene un cruccio.", ar: "اصغِ إليّ، ولا تجعل من ذلك همّاً." },
      ],
      mistakes: [
        { wrong: "Di' mi la verità.", right: "Dimmi la verità.", whyAr: "مع فعل الأمر أحادي المقطع (di')، يُضاعف الحرف الأول من الضمير المتصل (m → mm) باستثناء gli." },
      ],
      quiz: [
        {
          promptAr: "اختر الإملاء الصحيح لأمر (أعطِني - dare + mi):",
          promptTarget: "___ ancora un minuto di tempo.",
          options: ["Dammi", "Dami", "Da'mi", "Dagli"],
          answerIndex: 0,
          explanationAr: "يتضاعف حرف m بعد صيغة الأمر القصيرة da' ليصبح Dammi.",
        },
      ],
    },
    {
      id: "it-c2-stylistic-subjunctive-indefinite",
      level: "C2",
      titleAr: "صيغ العموم والشك الرفيع (Chiunque / Ovunque / Per quanto)",
      titleTarget: "Indefiniti e Concessive Assolute",
      summaryAr: "إتقان تراكيب (أيّاً كان، أينما، ومهما بلغ) التي تتطلب Congiuntivo.",
      formulas: [
        { labelAr: "أيّاً كان / أينما", pattern: "Chiunque / Qualunque cosa / Ovunque + Congiuntivo" },
        { labelAr: "مهما / بقدر ما", pattern: "Per quanto + صفة/ظرف + Congiuntivo" },
      ],
      explanationAr: [
        "ترتقي هذه التراكيب بالجملة إلى مستوى التعبير الأكاديمي والفلسفي الرفيع. لاحظ أن (chiunque) للمجهول من الناس و(qualunque/qualsiasi) تسبق الاسم.",
        "تعبير (Per quanto + صفة) يغني عن جملة تناقض طويلة: (Per quanto sia difficile, ci proverò = مهما كان صعباً، سأحاول).",
      ],
      examples: [
        { target: "Chiunque abbia partecipato al concorso riceverà un attestato.", ar: "كل من شارك في المسابقة، أيّاً كان، سيحصل على شهادة." },
        { target: "Per quanto si sforzasse, non riusciva a ricordare quel nome.", ar: "مهما بذل من جهد، لم يستطع تذكر ذلك الاسم." },
      ],
      mistakes: [
        { wrong: "Chiunque viene è il benvenuto.", right: "Chiunque venga è il benvenuto.", whyAr: "كلمات التعميم المجهول (chiunque, comunque, dovunque) تفرض Congiuntivo." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة الفصيحة: (مهما يكن صعباً، سننجزه):",
          promptTarget: "___ sia difficile, lo porteremo a termine.",
          options: ["Per quanto", "Benché", "Sebbene", "Purché"],
          answerIndex: 0,
          explanationAr: "الصيغة (Per quanto + صفة/ظرف + Congiuntivo) تعبر عن الدرجة القصوى (مهما كان).",
        },
      ],
    },
    {
      id: "it-c2-modal-nuances-dovere-sapere",
      level: "C2",
      titleAr: "الظلال المعنوية للأفعال (Dovere, Volerci, Riuscire, Sapere)",
      titleTarget: "Sfumature Semantiche e Modali Epistemici",
      summaryAr: "التمييز الدقيق بين المعرفة والقدرة، وبين الاستنتاج الماضي والمقدرة الفعليّة.",
      formulas: [
        { labelAr: "الاستنتاج (لا بد أنه)", pattern: "Deve / Dev'essere stato + اسم مفعول (المستوى المعرفي)" },
        { labelAr: "النجاح بعد جهد", pattern: "Riuscire a + مصدر  ≠  Potere (ممكن)  ≠  Sapere (مهارة مكتسبة)" },
      ],
      explanationAr: [
        "الخلط بين (potere, sapere, riuscire) يقع فيه المتعلمون بكثرة: (so nuotare = أجيد السباحة كمهارة)، (posso nuotare = المسبح مفتوح ويُسمح لي)، (riesco a nuotare = أتمكن من السباحة رغم التيار).",
        "استعمال (dovere) للتخمين القوي في الماضي: (Deve aver piovuto stanotte = لا بد أن المطر قد هطل الليلة الفائتة).",
      ],
      examples: [
        { target: "Non sono riuscito a finire il libro perché non potevo concentrarmi.", ar: "لم أتمكن من إنهاء الكتاب لأنني لم أستطع التركيز." },
        { target: "Ha lasciato la giacca qui; dev'essere uscito in fretta.", ar: "ترك معطفه هنا؛ لا بد أنه خرج على عجل." },
      ],
      mistakes: [
        { wrong: "Posso suonare il pianoforte (بمعنى: أعرف العزف).", right: "So suonare il pianoforte.", whyAr: "المهارات المكتسبة (السباحة، العزف، القيادة، اللغات) تأخذ فعل sapere لا potere." },
      ],
      quiz: [
        {
          promptAr: "اختر الفعل الأدق للمهارة المكتسبة: (هل تجيدين التزلج؟):",
          promptTarget: "___ sciare?",
          options: ["Sai", "Puoi", "Riesci", "Devi"],
          answerIndex: 0,
          explanationAr: "التزلج مهارة متعلَّمة، لذا يُسأل عنها بفعل sapere (Sai sciare?).",
        },
      ],
    },
    {
      id: "it-c2-bureaucratic-academic-italian",
      level: "C2",
      titleAr: "الأسلوب الإداري والأكاديمي (Qualora / Laddove / Ove)",
      titleTarget: "Italiano Formale, Giuridico e Accademico",
      summaryAr: "فهم وصياغة الرسائل الرسمية والعقود والأوراق الأكاديمية بإيطالية رصينة.",
      formulas: [
        { labelAr: "في حال (شرط رسمي)", pattern: "Qualora / Ove / Laddove + Congiuntivo" },
        { labelAr: "بحسب / وفقاً لـ", pattern: "Ai sensi di / In ottemperanza a / A prescindere da" },
      ],
      explanationAr: [
        "تستبدل الوثائق الرسمية كلمة (se) البسيطة بـ (qualora) أو (ove) متبوعة دائماً بصيغة (Congiuntivo Imperfetto/Presente) لتعزيز طابع الاحتياط القانوني.",
        "كذلك تُستبدل الأفعال المركبة البسيطة بصيغ اسمية مكثفة: بدل (se decidi di annullare) يُكتب (in caso di annullamento della prenotazione).",
      ],
      examples: [
        { target: "Qualora emergessero nuovi elementi, provvederemo ad informarLa tempestivamente.", ar: "في حال برزت معطيات جديدة، سنبادر بإبلاغ حضرتكم في الوقت المناسب." },
        { target: "A prescindere dalle difficoltà iniziali, il progetto ha raggiunto l'obiettivo.", ar: "بغض النظر عن الصعوبات الأولية، حقق المشروع هدفه." },
      ],
      mistakes: [
        { wrong: "Qualora avete bisogno, chiamateci.", right: "Qualora aveste (أو abbiate) bisogno, non esitate a contattarci.", whyAr: "كلمة qualora رسمية وتفرض دائماً Congiuntivo في الفعل الذي يليها." },
      ],
      quiz: [
        {
          promptAr: "ما المعادل الرسمي الرصين لكلمة (إذا / في حال) في العقود الإيطالية؟",
          promptTarget: "___ il candidato non si presenti, sarà escluso.",
          options: ["Qualora", "Siccome", "Giacché", "Poiché"],
          answerIndex: 0,
          explanationAr: "كلمة Qualora تفيد الشرطية الرسمية وتأخذ Congiuntivo، بينما البقية للتعليل.",
        },
      ],
    },
  ],
};
