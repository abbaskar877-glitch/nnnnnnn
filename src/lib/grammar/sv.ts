import type { LanguageGrammarCurriculum } from "./types";

export const SV_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "sv",
  nameAr: "السويدية",
  nativeName: "Svenska",
  flag: "🇸🇪",
  dir: "ltr",
  overviewAr:
    "منهج قواعد السويدية الكامل من A1 إلى C2: جنسا en و ett واللاحقة التعريفية في آخر الاسم، قاعدة الفعل الثاني V2، قاعدة BIFF في الجملة التابعة، الأزمنة الأربعة، المبني للمجهول بـ -s، والتراكيب البلاغية.",
  rules: [
    // ==================== A1 ====================
    {
      id: "sv-a1-en-ett-definite",
      level: "A1",
      titleAr: "جنسا الأسماء (En و Ett) والتعريف الملحق",
      titleTarget: "Substantiv: en/ett och bestämd form",
      summaryAr: "إلحاق أداة التعريف بنهاية الاسم السويدي مباشرة بدل وضعها قبله.",
      formulas: [
        { labelAr: "التنكير", pattern: "en (عام ~75%: en bok) · ett (محايد ~25%: ett hus)" },
        { labelAr: "التعريف", pattern: "en bok → boken  |  ett hus → huset  |  منتهٍ بصوتي: -n / -t (en flicka → flickan)" },
      ],
      explanationAr: [
        "في السويدية ليس هناك (the) قبل الاسم المفرد المجرد، بل تلتصق أداة التعريف (-en / -et) بنهاية الكلمة نفسها.",
        "تشير الكلمات الخاصة بالأشخاص والمهن والأيام في الغالب إلى (en)، ولا توجد قاعدة صارمة لـ (ett) لذلك تُحفظ الكلمة مع أداتها دائماً.",
      ],
      table: {
        titleAr: "أشكال الاسم السويدي في المفرد والجمع",
        headers: ["الجنس", "نكرة مفرد", "معرفة مفرد", "نكرة جمع", "معرفة جمع"],
        rows: [
          ["en (1: -a)", "en blomma", "blomman", "blommor", "blommorna"],
          ["en (2: -ar)", "en bil", "bilen", "bilar", "bilarna"],
          ["ett (بصوتي)", "ett äpple", "äpplet", "äpplen", "äpplena"],
          ["ett (بساكن)", "ett hus", "huset", "hus", "husen"],
        ],
      },
      examples: [
        { target: "Jag läser en bok. Boken ligger på bordet.", ar: "أقرأ كتاباً. الكتابُ موضوع على الطاولة." },
        { target: "Ett barn leker i rummet. Barnet är glatt.", ar: "طفلٌ يلعب في الغرفة. الطفل سعيد." },
      ],
      mistakes: [
        { wrong: "Den bok är ny.", right: "Boken är ny.", whyAr: "الاسم المعرف المجرد بدون صفة يأخذ اللاحقة في آخره (-en) ولا يسبق بـ den." },
      ],
      quiz: [
        {
          promptAr: "حوّل (ett kaffe / ett bord = طاولة) إلى المعرّف:",
          promptTarget: "Maten står på ___.",
          options: ["bordet", "borden", "det bord", "bord"],
          answerIndex: 0,
          explanationAr: "كلمة bord من جنس ett، لذا تصبح في المعرفة bordet.",
        },
      ],
    },
    {
      id: "sv-a1-present-tense",
      level: "A1",
      titleAr: "المضارع البسيط (ثبات التصريف مع كل الضمائر)",
      titleTarget: "Presens (-ar / -er / -r)",
      summaryAr: "أبسط ميزة في السويدية: شكل واحد للفعل في المضارع لجميع الضمائر!",
      formulas: [
        { labelAr: "الصيغ", pattern: "الفعل ثابت مع jag, du, han, vi, ni, de!" },
        { labelAr: "المجموعات", pattern: "مجموعة 1: -ar (talar) | مجموعة 2: -er (köper) | مجموعة 3: -r (bor)" },
      ],
      explanationAr: [
        "لا يتغير آخر الفعل السويدي أبداً بتغير الفاعل (jag pratar, vi pratar, de pratar = أتحدث، نتحدث، يتحدثون).",
        "أشهر أفعال المجموعة الشاذة مثل (vara → är = يكون، ha → har = يملك، göra → gör = يفعل) تلتزم أيضاً بشكل واحد لجميع الضمائر.",
      ],
      examples: [
        { target: "Jag bor i Stockholm och arbetar på ett sjukhus.", ar: "أسكن في ستوكهولم وأعمل في مستشفى." },
        { target: "Vi dricker kaffe och läser tidningen varje morgon.", ar: "نشرب القهوة ونقرأ الصحيفة كل صباح." },
      ],
      mistakes: [
        { wrong: "De bo i Göteborg.", right: "De bor i Göteborg.", whyAr: "لا تُحذف الـ -r في المضارع مع ضمائر الجمع (vi, ni, de)؛ صيغة bo وحدها هي المصدر أو الأمر." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف الصحيح لـ (vara = يكون) مع ضمير الجمع (de = هم):",
          promptTarget: "Mina vänner ___ väldigt snälla.",
          options: ["är", "vara", "varar", "äro"],
          answerIndex: 0,
          explanationAr: "فعل الكينونة في الحاضر هو är دائماً لكل الضمائر.",
        },
      ],
    },
    {
      id: "sv-a1-v2-word-order",
      level: "A1",
      titleAr: "قاعدة المركز الثاني للفعل (V2-regeln)",
      titleTarget: "Ordföljd: V2-regeln",
      summaryAr: "القاعدة الحديدية في الجمل الخبرية: الفعل المصرف يأتي ثانياً مهما بدأ به الكلام.",
      formulas: [
        { labelAr: "الترتيب القياسي", pattern: "الفاعل (1) + الفعل (2) + المفعول/الظرف" },
        { labelAr: "مع تقديم الظرف/المفعول", pattern: "الظرف (1) + الفعل (2) + الفاعل (3)" },
      ],
      explanationAr: [
        "إذا بدأت الجملة بزمان مثل (Idag = اليوم، På måndag = يوم الاثنين) أو بمكان، ينتقل الفاعل وجوباً لما بعد الفعل ليبقى الفعل ثانياً.",
        "في السؤال المبدوء بفعل (هل...) يحتل الفعل المركز الأول: (Talar du svenska?).",
      ],
      examples: [
        { target: "I morgon reser vi till Malmö med tåg.", ar: "غداً نسافر إلى مالمو بالقطار." },
        { target: "På vintern blir det mörkt tidigt i Sverige.", ar: "في الشتاء يحل الظلام باكراً في السويد." },
      ],
      mistakes: [
        { wrong: "Nu jag äter frukost.", right: "Nu äter jag frukost.", whyAr: "بعد تصدر الظرف Nu، يجب أن يحتل الفعل المصرف äter المركز الثاني مباشرة." },
      ],
      quiz: [
        {
          promptAr: "رتّب الجملة بعد كلمة (På kvällen = في المساء):",
          promptTarget: "På kvällen ___.",
          options: ["tittar han på tv", "han tittar på tv", "på tv tittar han", "titta han på tv"],
          answerIndex: 0,
          explanationAr: "الفعل المصرف tittar يأتي ثانياً قبل الفاعل han.",
        },
      ],
    },
    {
      id: "sv-a1-negation-inte",
      level: "A1",
      titleAr: "النفي بكلمة (Inte) وموضعها الدقيق",
      titleTarget: "Negation med inte",
      summaryAr: "مكان كلمة inte في الجملة الخبرية الرئيسية وفي السؤال.",
      formulas: [
        { labelAr: "الجملة الرئيسية", pattern: "فاعل + فعل + inte (Jag förstår inte)  |  عكس: الظرف + فعل + فاعل + inte" },
        { labelAr: "مع فعل مساعد", pattern: "فاعل + فعل مساعد + inte + مصدر (Jag kan inte komma)" },
      ],
      explanationAr: [
        "في الجملة الرئيسية تأتي (inte) مباشرة بعد الفعل المصرف الأول. فإذا بدأنا بظرف وتأخر الفاعل، تقف (inte) بعد الفاعل مباشرة: (Idag jobbar jag inte).",
        "بوجود فعل ناقص أو مساعد، تنفصل الكتلة الفعلية بوضع (inte) بين المصرف والمصدر.",
      ],
      examples: [
        { target: "Jag dricker inte kaffe på kvällen.", ar: "لا أشرب القهوة في المساء." },
        { target: "Tyvärr kan hon inte komma till mötet i dag.", ar: "للأسف لا تستطيع هي الحضور إلى الاجتماع اليوم." },
      ],
      mistakes: [
        { wrong: "Jag inte gillar fisk.", right: "Jag gillar inte fisk.", whyAr: "في الجملة الرئيسية تقف inte بعد الفعل المصرف لا قبله." },
      ],
      quiz: [
        {
          promptAr: "أين توضع inte في الجملة المعكوسة التالية؟",
          promptTarget: "I dag ___.",
          options: ["vill jag inte gå ut", "vill inte jag gå ut", "jag vill inte gå ut", "inte vill jag gå ut"],
          answerIndex: 0,
          explanationAr: "التسلسل السليم عند الانقلاب هو: ظرف + فعل + فاعل + inte + مصدر.",
        },
      ],
    },
    {
      id: "sv-a1-adjectives-indefinite",
      level: "A1",
      titleAr: "مطابقة الصفة مع الجنس والجمع (Stor / Stort / Stora)",
      titleTarget: "Adjektivets böjning (obestämd form)",
      summaryAr: "إضافة (-t) مع المحايد ett و (-a) مع الجمع والاسم المعرف.",
      formulas: [
        { labelAr: "مع en (مفرد)", pattern: "الصفة مجرّدة: en stor bil" },
        { labelAr: "مع ett (مفرد)", pattern: "الصفة + t: ett stort hus" },
        { labelAr: "في الجمع أو التعريف", pattern: "الصفة + a: stora bilar / den stora bilen" },
      ],
      explanationAr: [
        "تأخذ الصفة نفس التغيير سواء سبقت الاسم أو جاءت خبراً بعد (är): (Huset är stort، Bilarna är dyra).",
        "لاحظ بعض التغييرات الإملائية البسيطة عند إضافة (-t): كلمة (god → gott)، و(ny → nytt)، و(liten → litet / جمع små).",
      ],
      examples: [
        { target: "Vi har ett nytt bord och fyra bekväma stolar.", ar: "لدينا طاولة جديدة وأربعة كراسٍ مريحة." },
        { target: "Det lilla barnet har en röd boll.", ar: "الطفل الصغير لديه كرة حمراء." },
      ],
      mistakes: [
        { wrong: "Ett stor hus.", right: "Ett stort hus.", whyAr: "المفرد المحايد من جنس ett يفرض إضافة -t على الصفة." },
      ],
      quiz: [
        {
          promptAr: "اختر شكل الصفة الصحيح مع (ett äpple = تفاحة):",
          promptTarget: "Äpplet är ___ och gott.",
          options: ["rött", "röd", "röda", "röde"],
          answerIndex: 0,
          explanationAr: "äpplet مفرد من جنس ett، فتتغير röd إلى rött بتضعيف t.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "sv-a2-past-preteritum-supinum",
      level: "A2",
      titleAr: "الماضي البسيط (Preteritum) والماضي التام (Perfekt)",
      titleTarget: "Preteritum och Perfekt (har + supinum)",
      summaryAr: "التمييز بين الزمن المحدد في الماضي (أمس) والخبرة/الأثر المستمر (قد فعلت).",
      formulas: [
        { labelAr: "Preteritum (زمن منقضٍ محدد)", pattern: "-ade / -de / -te / شاذ (I går köpte jag...)" },
        { labelAr: "Perfekt (بدون تحديد وقت ماضٍ)", pattern: "har + supinum (-at / -t / -it) (Jag har varit i Paris)" },
      ],
      explanationAr: [
        "إذا ذُكر وقت منتهٍ (i går = أمس، förra veckan = الأسبوع الماضي، سنة 2019)، نستخدم Preteritum حتماً. وإذا تحدثنا عن خبرة في الحياة أو حدث ما زالت نتيجته في الحاضر، نستخدم (har + supinum).",
        "صيغة (Supinum) هي الشكل الخاص من الفعل الذي يأتي فقط بعد (har/hade) وتنتهي غالباً بـ (-at) أو (-t) أو (-it): (läst, skrivit, bott).",
      ],
      examples: [
        { target: "Förra sommaren reste vi till Italien, men vi har aldrig varit i Spanien.", ar: "في الصيف الماضي سافرنا إلى إيطاليا، لكننا لم نزر إسبانيا قط." },
        { target: "Jag har redan ätit frukost.", ar: "لقد تناولتُ الفطور بالفعل." },
      ],
      mistakes: [
        { wrong: "I går har jag träffat min vän.", right: "I går träffade jag min vän.", whyAr: "وجود ظرف ماضٍ محدد ومنقطع (i går) يمنع Perfekt ويستلزم Preteritum." },
      ],
      quiz: [
        {
          promptAr: "اختر الزمن السليم عند غياب الموعد الماضي المحدد (خبرة عامة):",
          promptTarget: "___ du någonsin provat svensk sill?",
          options: ["Har", "Var", "Är", "Hade"],
          answerIndex: 0,
          explanationAr: "السؤال عن الخبرة بـ någonsin (على الإطلاق) يتطلب Perfekt: Har + supinum.",
        },
      ],
    },
    {
      id: "sv-a2-double-definiteness",
      level: "A2",
      titleAr: "التعريف المزدوج مع الصفات (Den röda bilen)",
      titleTarget: "Dubbel bestämdhet",
      summaryAr: "السمة المميزة للسويدية: وضع أداة تعريف أمام الصفة وأخرى في آخر الاسم معاً!",
      formulas: [
        { labelAr: "جنس en", pattern: "den + [صفة+a] + [الاسم+en] (den nya boken)" },
        { labelAr: "جنس ett", pattern: "det + [صفة+a] + [الاسم+et] (det stora huset)" },
        { labelAr: "الجمع", pattern: "de + [صفة+a] + [الاسم المعرف] (de gamla husen)" },
      ],
      explanationAr: [
        "متى ما اجتمع اسم معرّف مع صفة أمامه، نضع الأداة الحرة (den/det/de) قبل الصفة، وتأخذ الصفة (-a)، ويبقى الاسم نفسه بنهايته التعريفية (-en/-et/-na) في وقت واحد!",
        "تُستعمل نفس بنية التعريف المزدوج مع أسماء الإشارة (den här, det där): (den här fina tröjan).",
      ],
      examples: [
        { target: "Jag tycker om den blåa jackan i skyltfönstret.", ar: "تعجبني السترة الزرقاء في واجهة المتجر." },
        { target: "Det nya museet öppnar klockan tio.", ar: "المتحف الجديد يفتح الساعة العاشرة." },
      ],
      mistakes: [
        { wrong: "Den ny bil är snabb.", right: "Den nya bilen är snabb.", whyAr: "يلزم التعريف المزدوج: den + الصفة بـ a + الاسم المعرف بـ en." },
      ],
      quiz: [
        {
          promptAr: "اختر التعريف المزدوج لـ (البيت الصغير - ett hus):",
          promptTarget: "Vi köpte ___.",
          options: ["det lilla huset", "det litet hus", "lilla huset", "den lilla huset"],
          answerIndex: 0,
          explanationAr: "التركيب المحايد المزدوج هو det + الصفة المعرفة lilla + huset.",
        },
      ],
    },
    {
      id: "sv-a2-future-forms",
      level: "A2",
      titleAr: "صيغ المستقبل الثلاث (Ska, Kommer att, Presens)",
      titleTarget: "Framtid: ska, kommer att och presens",
      summaryAr: "الفرق بين النية المخططة (ska) والتنبؤ الموضوعي (kommer att).",
      formulas: [
        { labelAr: "ska + مصدر", pattern: "قرار شخصي، خطة إرادية، أو وعد (Jag ska börja träna)" },
        { labelAr: "kommer att + مصدر", pattern: "توقّع لا يتحكم فيه الإنسان أو نتيجة منطقية (Det kommer att regna)" },
      ],
      explanationAr: [
        "تُستخدم (ska) عندما يكون الفاعل قادراً على اتخاذ القرار بنفسه، بينما تُستخدم (kommer att) للطقس والمستقبل الحتمي الذي لا يُسيطر عليه أحد.",
        "وفي المستقبل القريب المضمون مع وجود ظرف زمان، يكفي المضارع البسيط وحده: (Tåget går om fem minuter).",
      ],
      examples: [
        { target: "I sommar ska vi måla om köket.", ar: "في هذا الصيف سنعيد طلاء المطبخ (خطة)." },
        { target: "Priserna kommer att stiga nästa år.", ar: "سترتفع الأسعار في العام القادم (توقع)." },
      ],
      mistakes: [
        { wrong: "Det ska regna i kväll (كتنبؤ طقس).", right: "Det kommer att regna i kväll.", whyAr: "الطقس ليس قراراً إرادياً، لذا يأخذ kommer att لا ska." },
      ],
      quiz: [
        {
          promptAr: "أي صيغة تعبر عن قرارك الشخصي بدراسة الطب؟",
          promptTarget: "Efter gymnasiet ___ jag studera medicin.",
          options: ["ska", "kommer att", "brukar", "måste"],
          answerIndex: 0,
          explanationAr: "الخطط والقرارات الإرادية تأخذ ska.",
        },
      ],
    },
    {
      id: "sv-a2-possessives-sin-hans",
      level: "A2",
      titleAr: "ضمائر الملكية الانعكاسية (Sin / Sitt / Sina مقابل Hans / Hennes)",
      titleTarget: "Reflexiva possessiva pronomen (sin/sitt/sina)",
      summaryAr: "الفرق الحاسم الذي يميز السويدية: هل يملك الغائب شيئه الخاص أم شيئاً لغائب آخر؟",
      formulas: [
        { labelAr: "sin / sitt / sina", pattern: "تعود ملكيته على الفاعل نفسه في نفس الجملة فقط!" },
        { labelAr: "hans / hennes / deras", pattern: "تعود ملكيته على شخص آخر غير الفاعل (أو تُوضع في موضع الفاعل)" },
      ],
      explanationAr: [
        "جملة (Han älskar sin fru) تعني (هو يحب زوجتَه هو)، أما (Han älskar hans fru) فتعني (هو يحب زوجةَ رجلٍ آخر!).",
        "لا تقف (sin/sitt/sina) في موضع الفاعل أبداً! في الفاعل نستخدم (hans/hennes/deras): (Hans fru arbetar här). وتُطابق (sin/sitt/sina) المملوك في الجنس والعدد (sin bil, sitt hus, sina barn).",
      ],
      examples: [
        { target: "Sara hämtar sin son från skolan.", ar: "سارة تُحضر ابنَها (هي) من المدرسة." },
        { target: "Olle lånade hennes bil eftersom hans egen var på verkstaden.", ar: "استعار أوله سيارتَها لأن سيارته الخاصة كانت في الورشة." },
      ],
      mistakes: [
        { wrong: "Sin bil är röd.", right: "Hans (أو Hennes) bil är röd.", whyAr: "لا يجوز استخدام sin/sitt/sina للفاعل؛ بل فقط في موقع المفعول أو المجرور لتعود على الفاعل." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة بمعنى (إنهم يبحثون عن مفاتيحِهم الخاصة — جمع):",
          promptTarget: "De letar efter ___ nycklar.",
          options: ["sina", "deras", "sin", "sitt"],
          answerIndex: 0,
          explanationAr: "المالك هو الفاعل (De) والمملوك جمع (nycklar)، فنختار sina.",
        },
      ],
    },
    {
      id: "sv-a2-comparatives-superlatives",
      level: "A2",
      titleAr: "المقارنة والتفضيل (-are / -ast والصفات الشاذة)",
      titleTarget: "Komparativ och Superlativ",
      summaryAr: "مقارنة الصفات باللواحق أو بـ mer/mest وحالات الشذوذ الشهيرة.",
      formulas: [
        { labelAr: "القياس العام", pattern: "صفة + are (أكبر/أجمل)  |  صفة + ast / aste (الأكبر/الأجمل)" },
        { labelAr: "الصفات الطويلة / المشتقة", pattern: "mer + صفة  |  mest + صفة (mer intressant)" },
      ],
      explanationAr: [
        "الصفة في صيغة التفضيل تُضاف لها (-e) عندما تأتي مسبوقة بتعريف مزدوج: (den billigaste jackan)، لكنها تبقى (-ast) كخبر بعد (är): (Den här jackan är billigast).",
        "أهم الشواذ تتغير جذورها مع تغير الحرف الصوتي: (bra → bättre → bäst)، (dålig → sämre → sämst)، (stor → större → störst)، (gammal → äldre → äldst).",
      ],
      examples: [
        { target: "Min lägenhet är mindre än din, men den ligger närmare centrum.", ar: "شقتي أصغر من شقتك، لكنها أقرب إلى وسط المدينة." },
        { target: "Det här är den bästa restaurangen i hela staden.", ar: "هذا أفضل مطعم في المدينة كلها." },
      ],
      mistakes: [
        { wrong: "Den här filmen är mer bra än den förra.", right: "Den här filmen är bättre än den förra.", whyAr: "كلمة bra لها صيغة مقارنة شاذة وهي bättre لا mer bra." },
      ],
      quiz: [
        {
          promptAr: "اختر التفضيل الصحيح لكلمة (liten = صغير):",
          promptTarget: "Det här är det ___ rummet i huset.",
          options: ["minsta", "mindre", "litnaste", "småaste"],
          answerIndex: 0,
          explanationAr: "تدرج liten هو: liten – mindre – minst، ومع التعريف المزدوج تصبح minsta.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "sv-b1-biff-rule-subordinate",
      level: "B1",
      titleAr: "قاعدة BIFF في الجمل التابعة (ترتيب inte قبل الفعل!)",
      titleTarget: "Bisats och BIFF-regeln",
      summaryAr: "الفرق الجوهري في مكان (inte, alltid, ofta) بين الجملة الرئيسية والتابعة.",
      formulas: [
        { labelAr: "قاعدة BIFF", pattern: "I Bisats kommer Inte Före Första verbet (في التبعية تأتي inte قبل الفعل الأول!)" },
        { labelAr: "الصيغة", pattern: "رابط تبعي (att/om/eftersom/fastän) + فاعل + inte/alltid + فعل مصرف" },
      ],
      explanationAr: [
        "عكس الجملة الرئيسية تماماً (التي تضع inte بعد الفعل)، بمجرد دخولك جملة تابعة بعد (att, om, eftersom, när, som)، تقفز ظرفيات الجملة (inte, alltid, ofta, kanske, aldrig) لتسبق الفعل المصرف مباشرة!",
        "تذكر اختصار BIFF: (B = Bisats، I = Inte، F = Före، F = Första verbet). كذلك لا يحدث انقلاب V2 داخل الجملة التابعة، بل الفاعل يسبق الفعل دائماً.",
      ],
      examples: [
        { target: "Han sa att han inte kunde komma eftersom han var sjuk.", ar: "قال إنه لم يستطع المجيء لأنه كان مريضاً." },
        { target: "Jag frågade henne om hon alltid dricker te på morgonen.", ar: "سألتها إن كانت دائماً تشرب الشاي في الصباح." },
      ],
      mistakes: [
        { wrong: "Hon säger att hon kommer inte i dag.", right: "Hon säger att hon inte kommer i dag.", whyAr: "وفق قاعدة BIFF، في الجملة التابعة بعد att تأتي inte قبل الفعل kommer." },
      ],
      quiz: [
        {
          promptAr: "طبّق قاعدة BIFF على الجملة: (لأنهم لم يشتروا تذكرة):",
          promptTarget: "De fick inte gå in eftersom ___.",
          options: ["de inte hade köpt biljett", "de hade inte köpt biljett", "inte de hade köpt biljett", "hade de inte köpt biljett"],
          answerIndex: 0,
          explanationAr: "بعد eftersom التبعية يأتي الفاعل de، ثم inte، ثم الفعل المصرف hade.",
        },
      ],
    },
    {
      id: "sv-b1-relative-som-där-vars",
      level: "B1",
      titleAr: "الأسماء الموصولة (Som, Där, Vars)",
      titleTarget: "Relativa bisatser (som / där / vars)",
      summaryAr: "توظيف som للأشخاص والأشياء وdär للمكان وvars للملكية الموصولة.",
      formulas: [
        { labelAr: "som", pattern: "تُستعمل للفاعل والمفعول (عاقل وغير عاقل): Boken som jag läser" },
        { labelAr: "vars (الذي له/التي لها)", pattern: "تسبق اسماً نكرة بلا تعريف: Flickan vars bror bor i Paris" },
      ],
      explanationAr: [
        "كلمة (som) شاملة للمذكر والمؤنث والجمع والعاقل وغير العاقل، ولا تتغير أبداً! كما يجوز حذفها إذا كانت مفعولاً به فقط: (Filmen [som] vi såg var bra).",
        "بعد (som) تُطبق قاعدة BIFF أيضاً: (En vän som aldrig ljuger). أما مع المكان بمعنى (حيثُ) فنستخدم (där).",
      ],
      examples: [
        { target: "Det är författaren vars nya roman vann priset.", ar: "ذلك هو الكاتب الذي فازت روايته الجديدة بالجائزة." },
        { target: "Staden där jag växte upp är ganska liten.", ar: "المدينة التي نشأتُ فيها صغيرة نسبياً." },
      ],
      mistakes: [
        { wrong: "Kvinnan vars sonen är läkare.", right: "Kvinnan vars son är läkare.", whyAr: "بعد الاسم الموصول الملكي vars يأتي الاسم نكرة مجرّدة بدون لاحقة تعريف (-en)." },
      ],
      quiz: [
        {
          promptAr: "اختر الاسم الموصول الملكي (البيت الذي سقفه أحمر):",
          promptTarget: "Huset ___ tak är rött ska säljas.",
          options: ["vars", "som", "där", "vilket"],
          answerIndex: 0,
          explanationAr: "للتعبير عن ملكية موصولة (الذي سقفه) نستخدم vars متبوعاً بالاسم المجرد.",
        },
      ],
    },
    {
      id: "sv-b1-s-passive-and-bli-passive",
      level: "B1",
      titleAr: "المبني للمجهول (s-passiv و bli + اسم المفعول)",
      titleTarget: "Passiv form (-s och bli + perfekt particip)",
      summaryAr: "الطريقة السويدية السريعة بإلصاق حرف (-s) لآخر الفعل مقابل صيغة (bli).",
      formulas: [
        { labelAr: "s-passiv (الأشهر والعملية)", pattern: "المضارع: حذف r وإضافة s (öppnas) | الماضي: -ades / -des (byggdes)" },
        { labelAr: "bli-passiv (تغيّر مفاجئ)", pattern: "bli (مصرف) + اسم المفعول المطابق (Huset blev sålt)" },
      ],
      explanationAr: [
        "تمتاز السويدية بإمكانية تحويل أي فعل متعدٍّ لمبني للمجهول بمجرد وضع (-s) في نهايته: (Museet stängs klockan fem = يُغلق المتحف عند الخامسة، Huset byggdes 1990 = بُني البيت عام 1990).",
        "وتُستخدم صيغة (bli + اسم المفعول) أكثر عندما نركز على الحدث المفرد أو النتيجة الواقعة على شخص: (Han blev stoppad av polisen). ولا تنسَ أن أفعالاً مثل (hoppas, finnas, trivas) تنتهي بـ (-s) أصلاً وليست مجهولة (Deponens)!",
      ],
      examples: [
        { target: "Svenska talas av cirka tio miljoner människor.", ar: "يُتحدث بالسويدية من قِبل نحو عشرة ملايين شخص." },
        { target: "Brevet skickades i går och borde komma fram i morgon.", ar: "أُرسلت الرسالة أمس وينبغي أن تصل غداً." },
      ],
      mistakes: [
        { wrong: "Butiken öppnars klockan nio.", right: "Butiken öppnas klockan nio.", whyAr: "عند إضافة -s للمضارع المنتهي بـ -r، تُحذف الـ r أولاً ثم تُوضع s (öppnar → öppnas)." },
      ],
      quiz: [
        {
          promptAr: "اختر المبني للمجهول في المضارع للفعل (säljer = يبيع):",
          promptTarget: "Biljetterna ___ endast på nätet.",
          options: ["säljs", "säljes", "säljas", "såldes"],
          answerIndex: 0,
          explanationAr: "في أفعال المجموعة الثانية المنتهية بـ -er نحذف -er ونلصق -s في المضارع: säljs.",
        },
      ],
    },
    {
      id: "sv-b1-particle-verbs",
      level: "B1",
      titleAr: "الأفعال المركبة مع الجزيئات (Partikelverb) وتشديد النبرة",
      titleTarget: "Partikelverb (slå på, tycka om, lägga av)",
      summaryAr: "أفعال يتغير معناها جذرياً بوجود جزيء بعدها مثل tycka om و hälsa på.",
      formulas: [
        { labelAr: "قاعدة النبرة الحاسمة", pattern: "في Partikelverb يقع التشديد الصوتي على الجزيء (tycka OM) لا على الفعل!" },
        { labelAr: "انظر الفرق", pattern: "hälsa PÅ (يزور) ≠ HÄLSA på (يُلقي التحية على)" },
      ],
      explanationAr: [
        "الجزيئات (av, på, in, ut, upp, ner, om) تغيّر معنى الفعل كلياً، وتُوضَع قبل المفعول به المباشر حتى لو كان ضميراً! (عكس الإنجليزية تماماً: نقول Stäng av den! = أطفئه، ولا نقول Stäng den av!).",
        "إتقان موضع النطق (Stress) على الجزيء هو سر النطق الطبيعي في السويدية.",
      ],
      examples: [
        { target: "Kan du slå på lampan och ta av dig jackan?", ar: "هل يمكنك تشغيل المصباح وخلع سترتك؟" },
        { target: "Jag tycker verkligen om att hälsa på mina morföräldrar.", ar: "أحب حقاً زيارة جديّ." },
      ],
      mistakes: [
        { wrong: "Stäng den av!", right: "Stäng av den!", whyAr: "في السويدية يظل الجزيء ملاصقاً للفعل ويسبق ضمير المفعول به (den/det/mig)." },
      ],
      quiz: [
        {
          promptAr: "رتّب الجملة: (أطفِئْه — المفعول به هو التلفاز det/den):",
          promptTarget: "Det är sent; ___ nu.",
          options: ["stäng av den", "stäng den av", "avstäng den", "stängs av den"],
          answerIndex: 0,
          explanationAr: "الجزيء av يظل قبل الضمير den في الأفعال المركبة السويدية.",
        },
      ],
    },
    {
      id: "sv-b1-då-sedan-fastän-connectors",
      level: "B1",
      titleAr: "الفرق بين (Därför و Eftersom) و (Trots att و Trots)",
      titleTarget: "Sambandsord: orsak, verkan och motsättning",
      summaryAr: "توظيف أدوات السبب والنتيجة والتناقض بترتيب جملة سليم.",
      formulas: [
        { labelAr: "لأن (تبعية — BIFF)", pattern: "eftersom / därför att + جملة تابعة" },
        { labelAr: "لذلك (رئيسية — V2)", pattern: "därför + فعل + فاعل (Det regnade, därför stannade vi inne)" },
        { labelAr: "رغم", pattern: "trots + اسم (Trots regnet)  |  trots att / fastän + جملة كاملة" },
      ],
      explanationAr: [
        "الخلط بين (därför = لذلك) و(därför att = لأن) من أشهر أخطاء المتعلمين: فـ (därför) وحدها تبين النتيجة وتبدأ جملة رئيسية بالانقلاب V2، بينما إضافة (att) تحولها لرابط تعليل تبعي!",
        "وبالمثل، كلمة (trots = رغم) تتبع باسم فقط (Trots kylan)، ولا يدخلها فعل إلا بإضافة (att): (Trots att det var kallt).",
      ],
      examples: [
        { target: "Tåget var försenat; därför missade han anslutningen.", ar: "تأخر القطار؛ ولذلك فاته القطار المتصل." },
        { target: "Trots att vädret var dåligt gick vi en lång promenad.", ar: "على الرغم من سوء الطقس، خرجنا في نزهة طويلة سيراً." },
      ],
      mistakes: [
        { wrong: "Trots det regnade gick vi ut.", right: "Trots att det regnade gick vi ut.", whyAr: "وجود جملة كاملة بفعل يتطلب trots att أو fastän، لا trots وحدها." },
      ],
      quiz: [
        {
          promptAr: "اختر الأداة والترتيب السليم بمعنى (لذلك):",
          promptTarget: "Jag var jättetrött, ___ tidigt.",
          options: ["därför gick jag och lade mig", "därför jag gick och lade mig", "eftersom gick jag", "trots att gick jag"],
          answerIndex: 0,
          explanationAr: "أداة النتيجة därför تتطلب انقلاب الفعل على الفاعل (V2): gick jag.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "sv-b2-conditional-skulle-past-future",
      level: "B2",
      titleAr: "الشرطية الافتراضية (Skulle / Hade + Supinum)",
      titleTarget: "Konditionalis (Om jag hade vetat, skulle jag...)",
      summaryAr: "صياغة الفرضيات الحاضرة والندم الماضي وأدوات التمني.",
      formulas: [
        { labelAr: "الافتراض الحاضر", pattern: "Om + ماضٍ بسيط (Preteritum) , skulle + مصدر" },
        { labelAr: "الندم الماضي", pattern: "Om + hade + supinum , skulle + ha + supinum" },
      ],
      explanationAr: [
        "للتهذيب والفرضية في الحاضر نستخدم في جواب الشرط (skulle + مصدر)، أما في فعل الشرط بعد (om) فنستخدم الماضي البسيط (Preteritum)، ويجوز في النطق الرسمي والصحفي استخدام (vore = لو كان) بدل (var): (Om jag vore du).",
        "في الماضي المستحيل يُشاع أحياناً في المحادثة السويدية حذف (ha) بعد (skulle): (Om jag hade vetat det, skulle jag [ha] kommit).",
      ],
      examples: [
        { target: "Om jag hade mer ledig tid, skulle jag lära mig spela cello.", ar: "لو كان لديّ وقت فراغ أكثر، لتعلمتُ العزف على التشيلو." },
        { target: "Om vi hade åkt tidigare, skulle vi inte ha fastnat i kön.", ar: "لو كنا انطلقنا أبكر، لما علقنا في الطابور المروري." },
      ],
      mistakes: [
        { wrong: "Om jag skulle ha pengar, skulle jag köpa en båt.", right: "Om jag hade pengar, skulle jag köpa en båt.", whyAr: "ممنوع تكرار skulle بعد أداة الشرط om؛ الصواب وضع الماضي البسيط hade." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الراقية المخصصة لجملة (لو كنتُ مكانك):",
          promptTarget: "Om jag ___ du, skulle jag tacka ja till jobbet.",
          options: ["vore", "är", "skulle vara", "blir"],
          answerIndex: 0,
          explanationAr: "الصيغة البلاغية المحفوظة للشرط الافتراضي من vara هي vore (وتصح var أيضاً).",
        },
      ],
    },
    {
      id: "sv-b2-perfect-participle-as-adj",
      level: "B2",
      titleAr: "اسم المفعول كصفة وحالة (Vara/Bli + Perfekt Particip)",
      titleTarget: "Perfekt particip och Presens particip",
      summaryAr: "اشتقاق الصفات من الأفعال ومطابقتها للجنس والعدد مع التمييز عن Supinum.",
      formulas: [
        { labelAr: "Supinum (فعل بعد har/hade)", pattern: "لا يتطابق أبداً (skrivit, lagat, målat)" },
        { labelAr: "Perfekt Particip (صفة/مجهول)", pattern: "يتطابق! -ad/-at/-ade أو -en/-et/-na (en skriven bok / ett skrivet brev / skrivna böcker)" },
      ],
      explanationAr: [
        "هذا أحد أدق فوارق المستوى B2: في الماضي التام نستخدم (supinum) الثابت: (Jag har skrivit brevet). لكن عندما نُحوّل الفعل إلى صفة تصف الاسم نستخدم (perfekt particip) الذي يتغير آخره لـ (en/ett/جمع): (Ett välskrivet brev = رسالة مكتوبة بإتقان).",
        "أما اسم الفاعل (Presens particip) فينتهي بـ (-ande / -ende) ولا يتغير أبداً: (ett gråtande barn, leende människor).",
      ],
      examples: [
        { target: "De inbjudna gästerna satt redan vid det dukade bordet.", ar: "كان الضيوف المدعوون جالسين بالفعل إلى الطاولة المعدّة." },
        { target: "En välplanerad resa ger mindre stress.", ar: "الرحلة المخطط لها جيداً تسبب توتراً أقل." },
      ],
      mistakes: [
        { wrong: "Ett skrivit brev.", right: "Ett skrivet brev.", whyAr: "بعد أداة اسم أو كصفة نستخدم perfekt particip (skrivet)، بينما skrivit هي supinum تُستعمل بعد har/hade فقط." },
      ],
      quiz: [
        {
          promptAr: "اختر الصفة المشتقة الصحيحة لجمع الأسماء (مغلقة — stängd):",
          promptTarget: "Alla fönster är ___ på grund av stormen.",
          options: ["stängda", "stängt", "stängd", "stänger"],
          answerIndex: 0,
          explanationAr: "مع الفاعل الجمع (alla fönster)، تتطابق الصفة المشتقة في الجمع بإضافة -a: stängda.",
        },
      ],
    },
    {
      id: "sv-b2-det-dummy-subject-cleft",
      level: "B2",
      titleAr: "الفاعل الشكلي (Det) والجملة المقسمة (Emfatisk omskrivning)",
      titleTarget: "Formellt subjekt (Det) och emfatisk omskrivning",
      summaryAr: "تأخير الفاعل النكرة إلى ما بعد الفعل وتسليط الضوء على كلمة محددة في الجملة.",
      formulas: [
        { labelAr: "تأخير الفاعل", pattern: "Det + فعل (sitter/ligger/finns/kommer) + فاعل نكرة" },
        { labelAr: "التوكيد المنقسم", pattern: "Det är / var [العنصر المراد إبرازه] som ... (إنه فلان هو من...)" },
      ],
      explanationAr: [
        "تتجنب السويدية تماماً البدء بفاعل نكرة في الأوصاف! بدلاً من (En katt sitter på trappan) تقول السويدية (Det sitter en katt på trappan).",
        "وللتركيز على عنصر بعينه نضعه بين (Det är) و(som): (Det var i Stockholm som vi träffades = في ستوكهولم تحديداً التقينا)، وفي السؤال: (Vem var det som ringde?).",
      ],
      examples: [
        { target: "Det står en gammal cykel utanför porten.", ar: "ثمة دراجة قديمة متوقفة خارج البوابة." },
        { target: "Det är just den här detaljen som gör skillnaden.", ar: "هذا التفصيل بالذات هو ما يصنع الفارق." },
      ],
      mistakes: [
        { wrong: "Vem ringde det? (أو ترجمة حرفية لمن اتصل؟).", right: "Vem var det som ringde?", whyAr: "عندما تسأل بـ Vem/Vad كفاعل في الجملة المقسمة أو البسيطة، إما تقول Vem ringde? أو Vem var det som ringde?." },
      ],
      quiz: [
        {
          promptAr: "صُغ جملة سويدية طبيعية لمعنى (تقع قطة على الأريكة):",
          promptTarget: "اختر الجملة الأدق أسلوباً:",
          options: ["Det ligger en katt i soffan.", "En katt i soffan ligger.", "Det är ligger en katt i soffan.", "Finns en katt i soffan."],
          answerIndex: 0,
          explanationAr: "تأخذ الأوصاف الوجودية الفاعل الشكلي Det ثم فعل الوضعية (ligger/sitter/står) ثم الفاعل النكرة.",
        },
      ],
    },
    {
      id: "sv-b2-position-verbs-ligga-sitta-stå",
      level: "B2",
      titleAr: "أفعال الوضعية المكانية والحركية (Sitta/Stå/Ligga vs Sätta/Ställa/Lägga)",
      titleTarget: "Positionsverb och förflyttningsverb",
      summaryAr: "التمييز الدقيق بين حالة الثبات على سطح وبين فعل الوضع المتعدي.",
      formulas: [
        { labelAr: "وضع أفقي", pattern: "ligga (موضوع أفقياً — لازم)  ≠  lägga (يضع أفقياً — متعدٍّ)" },
        { labelAr: "وضع عمودي", pattern: "stå (واقف عمودياً — لازم)  ≠  ställa (يُوقف/يضع عمودياً — متعدٍّ)" },
        { labelAr: "جلوس/ثبات", pattern: "sitta (جالس/معلّق)  ≠  sätta (يُجلس/يُلصق)" },
      ],
      explanationAr: [
        "قليلاً ما يقول السويديون (är på bordet)! بل يحددون الشكل الهندسي للشيء: الكوب والزجاجة والكرسي لها قاعدة فتكون (står på bordet)، بينما الورقة والقلم والمفاتيح مسطحة فتكون (ligger på bordet)، واللوحة والمفتاح في القفل والسترة تكون (sitter).",
        "وعندما يقوم الشخص بوضع الشيء نختار الفعل المتعدي المقابل: (Jag ställer glaset på bordet = أضع الكوب واقفاً على الطاولة).",
      ],
      examples: [
        { target: "Jag lägger nycklarna på hyllan, så de ligger där när vi går.", ar: "سأضع المفاتيح أفقياً على الرف، كي تبقى موضوعة هناك عندما نخرج." },
        { target: "Tavlan sitter snett; vi måste sätta upp den rakt.", ar: "اللوحة معلّقة بشكل مائل؛ يجب أن نعلقها باستقامة." },
      ],
      mistakes: [
        { wrong: "Jag ligger boken på bordet.", right: "Jag lägger boken på bordet.", whyAr: "ligger لازم (الكتاب موضوع)، أما الفعل المتعدي (أنا أضع الكتاب) فهو lägger." },
      ],
      quiz: [
        {
          promptAr: "اختر الفعل الصحيح لوصف زجاجة ماء على الطاولة (لها قاعدة وتقف):",
          promptTarget: "Vattenflaskan ___ mitt på bordet.",
          options: ["står", "ställer", "lägger", "sitter"],
          answerIndex: 0,
          explanationAr: "الزجاجة تقف عمودياً على قاعدتها، والفعل اللازم لها هو står.",
        },
      ],
    },
    {
      id: "sv-b2-reported-speech-indirect-questions",
      level: "B2",
      titleAr: "الأسئلة غير المباشرة وإدخال (som) بعد الفاعل المجهول",
      titleTarget: "Indirekt tal och frågeord som subjekt (som)",
      summaryAr: "القاعدة الصارمة لإضافة (som) عندما يكون الاستفهام فاعلاً في السؤال غير المباشر.",
      formulas: [
        { labelAr: "السؤال عن المفعول", pattern: "Jag vet inte vad han sa (بدون som)" },
        { labelAr: "السؤال عن الفاعل (إلزامي)", pattern: "Jag vet inte vem SOM ringde / vad SOM hände!" },
      ],
      explanationAr: [
        "إذا سألتُ بشكل غير مباشر (لا أعرف من فعل ذلك) أو (لا أعرف ماذا حدث)، وكان الضمير (vem / vad / vilken) هو الفاعل داخل الجملة التابعة، يجب وضع كلمة (som) فوراً بعد أداة السؤال!",
        "تُطبق كذلك قاعدة BIFF داخل السؤال غير المباشر ويُلغى انقلاب السؤال المباشر: (Vet du när tåget går? لا när går tåget?).",
      ],
      examples: [
        { target: "Ingen vet exakt vad som hände under natten.", ar: "لا أحد يعرف بالضبط ما الذي حدث خلال الليل." },
        { target: "Kan du berätta vem som vann matchen i går?", ar: "هل يمكنك إخباري من الذي فاز بالمباراة أمس؟" },
      ],
      mistakes: [
        { wrong: "Jag undrar vad hände.", right: "Jag undrar vad som hände.", whyAr: "لأن vad هي فاعل الفعل hände في سؤال غير مباشر، يُشترط وضع som بعدها مباشرة." },
      ],
      quiz: [
        {
          promptAr: "أكمل السؤال غير المباشر (اسأله متى تغادر الحافلة):",
          promptTarget: "Fråga honom när ___.",
          options: ["bussen avgår", "avgår bussen", "som bussen avgår", "bussen som avgår"],
          answerIndex: 0,
          explanationAr: "السؤال غير المباشر جملة تابعة تخلو من انقلاب السؤال المباشر، وهنا när ظرف زمان لا فاعل فلا نحتاج som.",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "sv-c1-future-in-past-and-pluperfect",
      level: "C1",
      titleAr: "الأزمنة المركبة الدقيقة (Pluskvamperfekt و Futurum exaktum)",
      titleTarget: "Tempuskombinationer och tidsförhållanden",
      summaryAr: "التنسيق بين الماضي الأسبق والمستقبل التام وما يترتب على حذف (ha) في التابعة.",
      formulas: [
        { labelAr: "الماضي الأسبق", pattern: "hade + supinum (När vi kom fram hade tåget redan gått)" },
        { labelAr: "حذف ha الأنيق (Ha-strykning)", pattern: "في الجملة التابعة: ... eftersom han [hade] glömt nyckeln (يجوز حذف hade/har!)" },
      ],
      explanationAr: [
        "ميزة لغوية رفيعة في السويدية المكتوبة: داخل الجمل التابعة (بعد att, som, eftersom, om)، يُمكن حذف الفعل المساعد (har) أو (hade) والاكتفاء بصيغة (supinum) مباشرة لإكساب الجملة إيقاعاً أدبياً أنيقاً: (Boken som jag läst = الكتاب الذي قرأتُه).",
        "وللتعبير عن حدث سيكون قد اكتمل قبل نقطة مستقبلية نستخدم (kommer att ha + supinum).",
      ],
      examples: [
        { target: "Eftersom han inte sovit ordentligt på flera dagar var han helt slut.", ar: "نظراً لأنه لم يكن قد نام جيداً منذ عدة أيام، كان منهكاً تماماً.", noteAr: "حُذفت hade في التبعية لإيجاز أنيق" },
        { target: "I december nästa år kommer hon att ha arbetat här i tio år.", ar: "في ديسمبر من العام القادم ستكون قد عملت هنا لعشر سنوات." },
      ],
      mistakes: [
        { wrong: "Jag läst boken i går (حذف har في جملة رئيسية!).", right: "Jag har läst boken / Boken som jag läst.", whyAr: "يُسمح بحذف har/hade فقط في الجمل التابعة، أما الجملة الرئيسية فتحتاج فعلاً مصرفاً دوماً." },
      ],
      quiz: [
        {
          promptAr: "أين يصحّ حذف الفعل المساعد (hade/har) في السويدية الفصحى؟",
          promptTarget: "اختر الجملة السليمة أسلوبياً:",
          options: ["Det var det bästa beslut jag någonsin fattat.", "Jag fattat ett bra beslut i går.", "Har du någonsin fattat det? Ja, jag fattat.", "Beslutet fattat av chefen."],
          answerIndex: 0,
          explanationAr: "الجملة (التي اتخذتُها يوماً) جملة وصل تابعة محذوفة som، لذا يجوز حذف har/hade فيها.",
        },
      ],
    },
    {
      id: "sv-c1-clause-adverbials-placement",
      level: "C1",
      titleAr: "دقائق موضع ظروف الجملة (Satsadverbial) والتركيز",
      titleTarget: "Satsadverbialets placering och stilistik",
      summaryAr: "التحكم المتقدم بمواضع (väl, ju, nog, tydligen, egentligen) حسب نوع الجملة.",
      formulas: [
        { labelAr: "حالة الضمير المفعول الخفيف", pattern: "مع انقلاب: فاعل + ضمير مفعول + inte (أو ظرف) ← Jag såg honom inte!" },
        { labelAr: "أدوات التضمين النبري", pattern: "ju (كما هو معروف) · väl (على الأرجح / أليس كذلك) · nog (ربما بثقة)" },
      ],
      explanationAr: [
        "في جملة رئيسية فعلها مفرد بسيط وله مفعول به اسم، تقف (inte) قبل الاسم: (Jag såg inte mannen). لكن إذا استُبدل الاسم بضمير غير منبور (honom, den, det) يقفز الضمير ليتقدم على (inte): (Jag såg honom inte!).",
        "كذلك تضيف الجزيئات (ju, väl, nog) طبقات إقناع وحوار غير مترجمة حرفياً: (Det förstår du väl? = تفهم ذلك بالتأكيد، أليس كذلك؟).",
      ],
      examples: [
        { target: "Jag ringde dig flera gånger i går, men du hörde mig nog inte.", ar: "اتصلتُ بك عدة مرات أمس، لكنك على الأرجح لم تسمعني." },
        { target: "Vi måste ju ta hänsyn till budgeten, trots allt.", ar: "علينا طبعاً، كما تعلم، مراعاة الميزانية رغم كل شيء." },
      ],
      mistakes: [
        { wrong: "Jag såg inte honom.", right: "Jag såg honom inte.", whyAr: "الضمير غير المشدد يسبق inte في الفعل البسيط (بدون فعل مساعد)." },
      ],
      quiz: [
        {
          promptAr: "اختر الترتيب الطبيعي مع ضمير المفعول غير المنبور:",
          promptTarget: "Var är min penna? Jag hittar ___.",
          options: ["den inte", "inte den", "inte det", "den aldrig inte"],
          answerIndex: 0,
          explanationAr: "يتقدم الضمير غير المشدد den على كلمة النفي inte بعد الفعل الواحد.",
        },
      ],
    },
    {
      id: "sv-c1-complex-conjunctions-subordinators",
      level: "C1",
      titleAr: "الروابط الأكاديمية الدقيقة (Såvida, Huruvida, Med mindre)",
      titleTarget: "Formella subjunktioner i skrift",
      summaryAr: "صياغة الشروط السلبية والتساؤلات المحايدة والعلاقات المنطقية في الأبحاث والتقارير.",
      formulas: [
        { labelAr: "ما إذا كان (رسمي)", pattern: "huruvida + جملة تابعة (أرقى من om)" },
        { labelAr: "ما لم / إلا إذا", pattern: "såvida inte / med mindre + جملة تابعة" },
        { labelAr: "بما أن / حيث أن", pattern: "enär / alldenstund / i och med att" },
      ],
      explanationAr: [
        "تحل (huruvida) محل (om) في التقارير لتفادي الخلط بين (إذا الشرطية) و(ما إذا الاستفهامية): (Frågan gäller huruvida förslaget kan genomföras).",
        "تُستخدم (i och med att) بمعنى (نظراً لحصول هذا الشيء / وبمقتضى ذلك)، وهي شائعة جداً في اللغة القانونية والصحفية السويدية.",
      ],
      examples: [
        { target: "Utredningen ska pröva huruvida nuvarande lagstiftning är tillräcklig.", ar: "سيدرس التحقيق ما إذا كان التشريع الحالي كافياً." },
        { target: "Avtalet förlängs automatiskt, såvida det inte sägs upp tre månader i förväg.", ar: "يُمدد العقد تلقائياً ما لم يُفسخ قبل ثلاثة أشهر." },
      ],
      mistakes: [
        { wrong: "Jag undrar huruvida om han kommer.", right: "Jag undrar huruvida han kommer.", whyAr: "تغني huruvida عن om تماماً ولا تجتمعان معاً." },
      ],
      quiz: [
        {
          promptAr: "اختر الرابط الرسمي الأنسب لـ (ما إذا كان) في تقرير بحثي:",
          promptTarget: "Det är ännu oklart ___ åtgärden får avsedd effekt.",
          options: ["huruvida", "såvida", "eftersom", "trots"],
          answerIndex: 0,
          explanationAr: "huruvida تعني (ما إذا) وتزيل أي التباس مع الشرط.",
        },
      ],
    },
    {
      id: "sv-c1-compound-nouns-linking-s",
      level: "C1",
      titleAr: "الأسماء المركبة السويدية وقاعدة حرف الربط (Foge-s)",
      titleTarget: "Sammansatta ord och foge-s",
      summaryAr: "فك وتركيب الكلمات الطويلة في السويدية ومتى نضع حرف (-s-) بين أجزائها.",
      formulas: [
        { labelAr: "القاعدة الكبرى", pattern: "العنصر الأخير يحدد الجنس (en/ett) والجمع للكلمة كلها!" },
        { labelAr: "حرف الربط (Foge-s)", pattern: "إذا كان الجزء الأول نفسه مركباً من كلمتين ← نضع -s- قبل الجزء الثالث!" },
      ],
      explanationAr: [
        "في السويدية تُكتب الأسماء المركبة متصلة بلا مسافات (sjukhus + personal = sjukhuspersonal) ولا تُفكّك أبداً لأن الفصل يغير المعنى (en rökfri restaurang ≠ en rök fri restaurang!).",
        "متى نضيف (s) في الوسط؟ إذا كان المقطع الأول نفسه كلمة مركبة (مثل: fotboll ← fotbollsspelare)، أو بعد لواحق معينة مثل (-tion, -het, -skap): (säkerhetsbälte, informationsdisk).",
      ],
      examples: [
        { target: "Regeringen presenterade ett nytt utbildningspolitiskt förslag.", ar: "قدمت الحكومة مقترحاً جديداً للسياسة التعليمية." },
        { target: "Barnboksaffären ligger bredvid järnvägsstationen.", ar: "متجر كتب الأطفال يقع بجانب محطة السكك الحديدية.", noteAr: "järn+väg مركب أول فأخذ s قبل station" },
      ],
      mistakes: [
        { wrong: "Kaffe kopp / sjuk hus.", right: "Kaffekopp / sjukhus.", whyAr: "الاسم المركب في السويدية كلمة واحدة متصلة؛ فصلها خطأ إملائي شائع (Särskrivning)." },
      ],
      quiz: [
        {
          promptAr: "ما جنس الكلمة المركبة (ett sjukhus + en läkare = sjukhusläkare = طبيب مستشفى)؟",
          promptTarget: "اختر الأداة السليمة:",
          options: ["en sjukhusläkare", "ett sjukhusläkare", "sjukhusläkaret", "läkare sjukhus"],
          answerIndex: 0,
          explanationAr: "الجزء الأخير (läkare) من جنس en، فيمنح جنسه للكلمة المركبة بأكملها.",
        },
      ],
    },
    {
      id: "sv-c1-pseudo-coordination-aspect",
      level: "C1",
      titleAr: "التنسيق شبه الفعلي لإبراز الاستمرارية (Sitter och läser)",
      titleTarget: "Pseudosamordning (sitta/stå/ligga och + verb)",
      summaryAr: "الطريقة السويدية الأصيلة للتعبير عن الزمن المستمر الحاضر والماضي بأفعال الوضعية.",
      formulas: [
        { labelAr: "الصيغة المستمرة", pattern: "sitter / står / ligger / går + och + الفعل الثاني في نفس الزمن!" },
        { labelAr: "في الماضي", pattern: "Han satt och läste (كان جالساً يقرأ — كلا الفعلين في الماضي!)" },
      ],
      explanationAr: [
        "لا تمتلك السويدية صيغة (-ing) كالإنجليزية؛ لذا تعبّر عن استمرار الحدث الآن بإدخال فعل الوضعية مع (och): (Vad gör du? Jag sitter och jobbar = أنا منشغل بالعمل الآن جالساً).",
        "لاحظ تطابق الزمن في الفعلين دائماً: إذا كان الأول في الماضي (låg) فالثاني في الماضي أيضاً (läste).",
      ],
      examples: [
        { target: "De stod och pratade utanför dörren i nästan en timme.", ar: "بقوا واقفين يتحدثون خارج الباب لنحو ساعة." },
        { target: "Sluta gå omkring och oroa dig för småsaker!", ar: "توقف عن التجول والقلق بشأن الأمور الصغيرة!" },
      ],
      mistakes: [
        { wrong: "Han satt och läsa boken.", right: "Han satt och läste boken.", whyAr: "في هذا التركيب التنسقي يتطابق الفعلان في نفس الصيغة الزمنية (ماضٍ + ماضٍ)." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة المستمرة في الماضي (كنت مستلقياً أفكر في المستقبل):",
          promptTarget: "I går kväll låg jag och ___ på framtiden.",
          options: ["tänkte", "tänka", "tänker", "tänkt"],
          answerIndex: 0,
          explanationAr: "بما أن låg في الماضي البسيط، يجب أن يكون الفعل المعطوف بـ och في الماضي أيضاً: tänkte.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "sv-c2-subjunctive-remnants-optative",
      level: "C2",
      titleAr: "بقايا صيغة الشرط الأدبية والتمني (Konjunktiv)",
      titleTarget: "Konjunktiv och ålderdomliga stilformer",
      summaryAr: "إدراك وتوظيف صيغ الشرط والتمني التراثية والأدبية (vore, finge, ginge, må).",
      formulas: [
        { labelAr: "أشكال الماضي الشرطي", pattern: "vore (لو كان) · finge (لو نال) · ginge (لو جرى) · bleve (لو صار)" },
        { labelAr: "التمني والإلزام الرفيع", pattern: "Må det gå väl! | Varde ljus! | Leve friheten!" },
      ],
      explanationAr: [
        "احتفظت السويدية الأدبية والخطابية بأشكال خاصة لـ Konjunktiv غير موجودة في الحديث العابر، وعلى رأسها (vore) المستعملة حتى اليوم، و(finge, sluppe, sutte) في الكتابات الرفيعة.",
        "كذلك تستخدم النصوص الاحتفالية والقانونية صيغة المضارع التمنّي بانتهاء (-e): (Gud bevare oss / Tack vare / Må så vara).",
      ],
      examples: [
        { target: "Det vore önskvärt om parterna kunde enas före veckoslutet.", ar: "سيكون من المرغوب فيه لو تمكن الطرفان من الاتفاق قبل عطلة نهاية الأسبوع." },
        { target: "Må detta beslut leda till en långsiktig och rättvis lösning.", ar: "عسى أن يفضي هذا القرار إلى حل عادل وطويل الأمد." },
      ],
      mistakes: [
        { wrong: "استعمال finge أو sluppe في محادثة تسوق يومية.", right: "تُحفظ هذه الصيغ للنثر الأدبي أو الخطب، وتستعمل vore بمرونة في الحوار المهذب.", whyAr: "اختيار السجل الأسلوبي المناسب (Register) ركن أساس في إتقان C2." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تعبّر بأناقة رسمية رفيعة عن أمنية مهذبة؟",
          promptTarget: "اختر الصياغة الأدبية:",
          options: ["Det vore ytterst värdefullt om ni kunde delta.", "Det är blir jättebra om ni kommer.", "Det var vore bra att ni deltar.", "Ni ska komma vore bra."],
          answerIndex: 0,
          explanationAr: "تجمع vore ytterst värdefullt بين الشرط الأدبي والدقة المعيارية.",
        },
      ],
    },
    {
      id: "sv-c2-genitive-and-preposition-nuances",
      level: "C2",
      titleAr: "تراكيب الإضافة القانونية وأدوات التخصيص القديمة (-s / till + genitiv)",
      titleTarget: "Genitivkonstruktioner och prepositionsuttryck",
      summaryAr: "التعابير الثابتة المتوارثة من الإضافة القديمة مثل (till sängs, i somras, till freds).",
      formulas: [
        { labelAr: "till + بقايا الإضافة", pattern: "till fots (سيراً) · till sjöss (بحراً) · till bords (على المائدة) · till mods (نفسياً)" },
        { labelAr: "أزمان ماضية خاصة", pattern: "i våras (في الربيع الماضي) · i vintras · i somras · i morse (هذا الصباح)" },
      ],
      explanationAr: [
        "بعد حرف الجر (till) تحفظ السويدية صيغاً قديمة تنتهي بـ (-s) وأخرى تنتهي بـ (-a) من الإعراب التاريخي: (gå till väga = يتصرف/يُجري، vara till hands = متاح في متناول اليد).",
        "لاحِظْ الفرق الزمني المهم في المواسم: (i sommar = هذا الصيف القادم)، مقابل (i somras = في الصيف الماضي المنتهي)!",
      ],
      examples: [
        { target: "Vi tog oss dit till fots trots att det var långt.", ar: "توجهنا إلى هناك سيراً على الأقدام رغم بعد المسافة." },
        { target: "I fjol somras flyttade de till ett hus vid kusten.", ar: "في صيف العام الماضي انتقلوا إلى منزل عند الساحل." },
      ],
      mistakes: [
        { wrong: "I sommar reste vi till Grekland (عند الحديث عن الماضي).", right: "I somras reste vi till Grekland.", whyAr: "للدلالة على الصيف المنصرم نستخدم i somras (بالـ s الزمنية)، أما i sommar فللمستقبل القريب." },
      ],
      quiz: [
        {
          promptAr: "أي تعبير يدل على الشتاء الماضي المنصرم؟",
          promptTarget: "___ föll det ovanligt mycket snö.",
          options: ["I vintras", "I vinter", "Till vintern", "Om vintern"],
          answerIndex: 0,
          explanationAr: "النهاية (-as) بعد (i) تدل على الموسم الماضي الذي انقضى.",
        },
      ],
    },
    {
      id: "sv-c2-clause-condensation-nominalization",
      level: "C2",
      titleAr: "الاختزال الأسلوبي والتركيب الاسمي التحريري (Substantivsjuka vs Klarhet)",
      titleTarget: "Textbindning, nominalisering och klarspråk",
      summaryAr: "الموازنة الرفيعة بين التكثيف الرسمي والوضوح السويدي (Klarspråk).",
      formulas: [
        { labelAr: "التكثيف الرسمي", pattern: "Vid ankomst / I samband med ansökan / Med hänsyn tagen till..." },
        { labelAr: "أداة الربط المنطقية", pattern: "Följaktligen (وبالتالي) · Emellertid (غير أن) · Likväl (ومع ذلك)" },
      ],
      explanationAr: [
        "رغم وجود أسلوب التكثيف الاسمي البيروقراطي في السويدية (مثل: genomförande av utredningen)، تُشجّع قواعد اللغة السويدية الرفيعة الحديثة (Klarspråk) على تحويل الجمل المترهلة لأفعال واضحة مع الإبقاء على روابط الربط الرفيعة مثل (emellertid, dock, följaktligen).",
        "لاحظ أن كلمة (emellertid = غير أن) قد تقع في المركز الأول مع انقلاب أو بعد الفعل مباشرة في وسط الجملة دون فاصلة.",
      ],
      examples: [
        { target: "Rapporten visar på framsteg; likväl kvarstår flera avgörande brister.", ar: "يشير التقرير إلى تقدم؛ ومع ذلك لا تزال عدة أوجه قصور حاسمة قائمة." },
        { target: "Med beaktande av rådande omständigheter fattades beslutet enhälligt.", ar: "مع أخذ الظروف الراهنة بعين الاعتبار، اتُّخذ القرار بالإجماع." },
      ],
      mistakes: [
        { wrong: "استخدام 'dock' فقط في أول الجملة بدون انقلاب (Dock vi gjorde...).", right: "Dock gjorde vi detta / Vi gjorde dock detta.", whyAr: "عند وضع dock أو emellertid في الصدارة تفرض قاعدة V2 الانقلاب (الفعل أولاً)." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة الاستدراك التحريرية الرفيعة بمعنى (ومع ذلك / على أية حال):",
          promptTarget: "Argumentet är logiskt; ___ saknas avgörande bevis.",
          options: ["likväl", "följaktligen", "således", "därmed"],
          answerIndex: 0,
          explanationAr: "likväl / emellertid تفيدان الاستدراك، بينما البقية (följaktligen, således, därmed) للنتيجة.",
        },
      ],
    },
    {
      id: "sv-c2-inversion-conditionals-without-om",
      level: "C2",
      titleAr: "الشرطية الأدبية بدون أداة الشرط (V1-villkorssats)",
      titleTarget: "Villkorssats utan 'om' (Inverterad konditionalis)",
      summaryAr: "صياغة جمل شرطية راقية ببدء الجملة بالفعل مباشرة دون كلمة (om) متبوعة بـ (så).",
      formulas: [
        { labelAr: "حذف om بالانقلاب", pattern: "الفعل المصرف (1) + الفاعل (2) ... , (så) + الفعل الرئيسي + الفاعل" },
        { labelAr: "مثال", pattern: "Har man tid, (så) kan man läsa mer (= Om man har tid...)" },
      ],
      explanationAr: [
        "يشيع في القوانين والأمثال والنثر المتقن حذف (om) وبدء الجملة بالفعل الشرطي مباشرة؛ ولا نميزها عن السؤال إلا بغياب علامة الاستفهام ووجود جواب الشرط بعد الفاصلة!",
        "تُستخدم كلمة (så) اختيارياً في بداية جواب الشرط كجسر إيقاعي، وعند وجودها يأتي الفعل الرئيسي بعدها مباشرة.",
      ],
      examples: [
        { target: "Skulle problem uppstå, är ni välkomna att kontakta kundtjänst.", ar: "في حال نشوء أي مشكلات، نرحب بتواصلكم مع خدمة العملاء." },
        { target: "Hade jag bara vetat sanningen då, skulle allt ha blivit annorlunda.", ar: "لو كنتُ قد عرفت الحقيقة آنذاك فحسب، لكان كل شيء قد صار مختلفاً." },
      ],
      mistakes: [
        { wrong: "Skulle problem uppstå, ni kan kontakta oss.", right: "Skulle problem uppstå, kan ni (أو så kan ni) kontakta oss.", whyAr: "الجملة الشرطية الأولى كلها تحتل المركز الأول، فيلزم انقلاب الفعل قبل الفاعل في جواب الشرط." },
      ],
      quiz: [
        {
          promptAr: "حوّل (Om regnet upphör) إلى الصيغة الرسمية المختزلة بدون om:",
          promptTarget: "___ i eftermiddag, ger vi oss av direkt.",
          options: ["Upphör regnet", "Regnet upphör", "Om upphör regnet", "Upphöra regnet"],
          answerIndex: 0,
          explanationAr: "يُقدَّم الفعل الشرطي أولاً (Upphör) ثم الفاعل (regnet) للاستغناء عن om.",
        },
      ],
    },
    {
      id: "sv-c2-idiomatic-aspect-and-irony",
      level: "C2",
      titleAr: "جزيئات السخرية والنبرة والتركيب اللغوي الأصيل",
      titleTarget: "Stilmarkörer, ironi och idiomatiska konstruktioner",
      summaryAr: "إدراك الفروق الدقيقة لتركيبات مثل (lära / råka / komma att) والنبرة السويدية الضمنية.",
      formulas: [
        { labelAr: "حدث بالصدفة", pattern: "råka + مصدر (Jag råkade tappa koppen = أوقعتُ الفنجان عن غير قصد)" },
        { labelAr: "مصادفة مستقبلية", pattern: "komma att + مصدر (فعل لطيف محايد) | lära + مصدر (يُقال/لا بد أن)" },
        { labelAr: "تشابه متصاعد", pattern: "ju ... desto (كلما ... ازداد...)" },
      ],
      explanationAr: [
        "بناء (Ju + مقارنة ... desto + مقارنة) يتبع نظامين مختلفين تماماً في ترتيب الفعل! الشق الأول بعد (ju) جملة تابعة (فعل في الآخر)، بينما الشق الثاني بعد (desto) يتبع V2 (فعل قبل فاعل): (Ju mer man övar, desto bättre blir man!).",
        "أما الفعل (råka) فيغنيك عن إضافة (بالخطأ / عن غير قصد)، بينما الفعل (lära — في الحاضر lär) يعبّر عن رواية متداولة بأناقة: (Han lär vara en briljant talare = يُشاع أنه خطيب بارع).",
      ],
      examples: [
        { target: "Ju djupare man tränger in i ämnet, desto tydligare blir sambanden.", ar: "كلما تعمّق المرء في الموضوع، ازدادت الروابط وضوحاً." },
        { target: "Den boken lär vara slutsåld i hela landet.", ar: "يُقال إن ذلك الكتاب قد نفد من الأسواق في البلاد كلها." },
      ],
      mistakes: [
        { wrong: "Ju mer jag läser, desto mer jag lär mig.", right: "Ju mer jag läser, desto mer lär jag mig.", whyAr: "الشق الثاني بعد desto يطبق V2، لذلك يأتي الفعل lär قبل الفاعل jag." },
      ],
      quiz: [
        {
          promptAr: "أكمل صيغة التناسب (كلما تدربت أكثر، أصبحتَ أسرع):",
          promptTarget: "Ju mer du tränar, ___.",
          options: ["desto snabbare blir du", "desto snabbare du blir", "ju snabbare blir du", "desto du blir snabbare"],
          answerIndex: 0,
          explanationAr: "الصيغة القياسية هي ju ... desto + صفة مقارنة + فعل + فاعل.",
        },
      ],
    },
  ],
};
