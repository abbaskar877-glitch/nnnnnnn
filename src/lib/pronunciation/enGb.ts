import type { LanguagePronunciationCurriculum } from "./types";

export const EN_GB_PRONUNCIATION: LanguagePronunciationCurriculum = {
  lang: "en-gb",
  nameAr: "اللهجة البريطانية",
  nativeName: "British English (RP)",
  flag: "🇬🇧",
  dir: "ltr",
  overviewAr:
    "منهج النطق البريطاني القياسي (RP) من A1 إلى C2: إسقاط الراء غير المتبوعة بصائت، الـ T الواضحة، نظام الصوائت البريطاني الدقيق، وربط الراء (Linking & Intrusive R).",
  rules: [
    {
      id: "engb-pron-a1-digraphs",
      level: "A1",
      categoryTagAr: "الحروف المركبة",
      titleAr: "الحروف المركبة والأحرف الصامتة في البريطانية",
      titleTarget: "Core Digraphs in RP (sh, ch, th, wh)",
      summaryAr: "إتقان الحروف المركبة مع وضوح الصوامت في النطق البريطاني القياسي.",
      formulas: [
        { labelAr: "المركبات", pattern: "sh→/ʃ/ | ch→/tʃ/ | th→/θ, ð/ | wh→/w/" },
        { labelAr: "الفرق في you/new", pattern: "Yod retention: new → /njuː/ | tune → /tjuːn/" },
      ],
      explanationAr: [
        "تشترك البريطانية مع الأمريكية في الحروف المركبة (sh, ch, th, ph)، غير أنها تحتفظ بصوت الياء /j/ بعد (t, d, n) في مثل (new /njuː/, Tuesday /ˈtjuːzdeɪ/).",
        "التفريق الدقيق بين /θ/ و /ð/ في (think / this) أساسي منذ المستوى الأول.",
      ],
      soundCards: [
        { grapheme: "th (ث/ذ)", ipa: "/θ/ /ð/", arabicApprox: "ث / ذ", sampleWord: "theatre", sampleMeaningAr: "مسرح" },
        { grapheme: "new / tune", ipa: "/njuː / tjuːn/", arabicApprox: "نيو / تيون", sampleWord: "new", sampleMeaningAr: "جديد" },
      ],
      examples: [
        { target: "This Tuesday is a new theatre show.", phonetic: "/ðɪs ˈtjuːzdeɪ ɪz ə njuː ˈθɪətə ʃəʊ/", ar: "هذا الثلاثاء يوجد عرض مسرحي جديد." },
      ],
      mistakes: [
        { wrong: "nu بدون ياء في RP", right: "new /njuː/", whyAr: "النطق البريطاني القياسي يثبت الياء /j/ في new و student و duty." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق كلمة student في البريطانية القياسية؟", options: ["/ˈstuːdənt/", "/ˈstjuːdənt/", "/ˈʃtuːdənt/", "/ˈstʌdənt/"], answerIndex: 1, explanationAr: "RP تحتفظ بالياء /j/ فتصبح /ˈstjuːdənt/." },
      ],
    },
    {
      id: "engb-pron-a1-non-rhotic",
      level: "A1",
      categoryTagAr: "قاعدة الراء",
      titleAr: "الراء الصامتة في النهاية وقبل الساكن (Non-Rhotic R)",
      titleTarget: "Non-Rhotic R: Dropped Final & Pre-Consonant R",
      summaryAr: "السمة الأبرز في البريطانية: لا تُنطق (r) إلا إذا تلاها حرف علّة منطوق.",
      formulas: [
        { labelAr: "R لا تُنطق", pattern: "r + ساكن أو نهاية ← صامتة ويُمد الصائت (car → /kɑː/)" },
        { labelAr: "R تُنطق", pattern: "r + صائت ← /r/ (red, sorry, far away)" },
      ],
      explanationAr: [
        "إذا جاءت (r) في آخر الكلمة مثل (car, teacher, door) أو قبل ساكن مثل (park, bird, morning) فإنها تختفي تماماً في RP.",
        "عوضاً عن الراء الساقطة، يُمد الصائت الذي قبلها أو يتحول لشوا: (car → /kɑː/, door → /dɔː/, better → /ˈbetə/).",
      ],
      soundCards: [
        { grapheme: "-ar / -or", ipa: "/ɑː / ɔː/", arabicApprox: "آ / أو بدون راء", sampleWord: "car", sampleMeaningAr: "سيارة" },
        { grapheme: "-er / -or (نهائي)", ipa: "/ə/", arabicApprox: "فتحة خفيفة بلا راء", sampleWord: "teacher", sampleMeaningAr: "معلم" },
      ],
      examples: [
        { target: "Park the car near the door.", phonetic: "/pɑːk ðə kɑː nɪə ðə dɔː/", ar: "أوقف السيارة قرب الباب." },
      ],
      mistakes: [
        { wrong: "إبراز r في park و door", right: "park /pɑːk/, door /dɔː/", whyAr: "البريطانية القياسية تسقط الراء قبل الساكن وفي الوقف." },
      ],
      quiz: [
        { promptAr: "في أي كلمة تُنطق الراء في البريطانية؟", options: ["water", "hard", "sorry", "more"], answerIndex: 2, explanationAr: "sorry تتبعها y (صوت صائت /i/) لذا تُنطق الراء." },
      ],
    },
    {
      id: "engb-pron-a2-trap-bath",
      level: "A2",
      categoryTagAr: "الفتح والتفخيم",
      titleAr: "الفتح الطويل /ɑː/ بدل /æ/ (TRAP–BATH Split)",
      titleTarget: "Broad A /ɑː/ in Bath, Can't, Fast, Ask",
      summaryAr: "نحو 150 كلمة شائعة تنقلب فيها (a) القصيرة إلى ألف مفتوحة عميقة /ɑː/.",
      formulas: [
        { labelAr: "أمثلة القاعدة", pattern: "a + f/s/th/ns/nt → /ɑː/ (bath, fast, ask, dance, can't)" },
      ],
      explanationAr: [
        "في كلمات مثل (bath, path, class, glass, fast, last, ask, task, dance, chance, can't) لا تُرقق الـ a بل تُفخم وتُمد عميقاً /ɑː/.",
        "كلمات مثل (cat, man, bad, happy) تبقى على الأصل /æ/ المرقق.",
      ],
      soundCards: [
        { grapheme: "a (BATH)", ipa: "/ɑː/", arabicApprox: "آ مفخمة طويلة", sampleWord: "bath", sampleMeaningAr: "حمام", contrastWord: "bad", contrastMeaningAr: "سيء /æ/" },
        { grapheme: "can't", ipa: "/kɑːnt/", arabicApprox: "كآنت", sampleWord: "can't", sampleMeaningAr: "لا يستطيع" },
      ],
      examples: [
        { target: "I can't ask for a glass of water after class.", phonetic: "/aɪ kɑːnt ɑːsk fər ə ɡlɑːs əv ˈwɔːtə ˈɑːftə klɑːs/", ar: "لا أستطيع طلب كوب ماء بعد الدرس." },
      ],
      mistakes: [
        { wrong: "نطق can't بـ /æ/ على الطريقة الأمريكية", right: "can't /kɑːnt/", whyAr: "في RP تُنطق can't بالفتح العميق /ɑː/ مما يميزها فوراً عن can." },
      ],
      quiz: [
        { promptAr: "أي كلمة تُنطق بـ /ɑː/ في البريطانية؟", options: ["cat", "apple", "ask", "map"], answerIndex: 2, explanationAr: "ask من مجموعة BATH فتُنطق /ɑːsk/." },
      ],
    },
    {
      id: "engb-pron-a2-lot-o",
      level: "A2",
      categoryTagAr: "الصائت القصير",
      titleAr: "تدوير الشفتين في /ɒ/ مقابل /ɔː/ (Lot, Hot, Water)",
      titleTarget: "Rounded Short /ɒ/ & Long /ɔː/",
      summaryAr: "حرف (o) القصير في البريطانية مضموم الشفتين /ɒ/ وليس مفتوحاً كالأمريكية.",
      formulas: [
        { labelAr: "ضم قصير", pattern: "o → /ɒ/ (hot, dog, coffee, box)" },
        { labelAr: "ضم طويل", pattern: "aw / au / al / or → /ɔː/ (law, caught, walk, door)" },
      ],
      explanationAr: [
        "الأمريكي ينطق (hot, coffee, stop) أقرب إلى /ɑː/، أما البريطاني فيضم الشفتين قليلاً لينتج /ɒ/ القصيرة.",
        "كذلك تحافظ البريطانية على الفرق التام بين (cot /ɒ/) و(caught /ɔː/).",
      ],
      soundCards: [
        { grapheme: "o (LOT)", ipa: "/ɒ/", arabicApprox: "ضمة قصيرة مفتوحة", sampleWord: "hot", sampleMeaningAr: "حار", contrastWord: "hall", contrastMeaningAr: "قاعة /ɔː/" },
      ],
      examples: [
        { target: "A hot pot of coffee in the shop.", phonetic: "/ə hɒt pɒt əv ˈkɒfi ɪn ðə ʃɒp/", ar: "إبريق قهوة ساخن في المتجر." },
      ],
      mistakes: [
        { wrong: "خلط cot و caught", right: "cot /kɒt/ vs caught /kɔːt/", whyAr: "الثانية أطول وأكثر إغلاقاً من الأولى في RP." },
      ],
      quiz: [
        { promptAr: "أيهما أطول في النطق البريطاني؟", options: ["pot", "port", "متساويان", "hot"], answerIndex: 1, explanationAr: "port /pɔːt/ بصوت /ɔː/ طويل بخلاف pot /pɒt/." },
      ],
    },
    {
      id: "engb-pron-b1-crisp-t",
      level: "B1",
      categoryTagAr: "وضوح الصوامت",
      titleAr: "وضوح التاء البريطانية (Crisp /t/) مقابل الخاطفة",
      titleTarget: "Aspirated Crisp /t/ vs American Flap",
      summaryAr: "الحفاظ على التاء صافية حادة بين الصوائت (water, better, city) بلا قلبها لدال.",
      formulas: [
        { labelAr: "الوضوح", pattern: "V + t/tt + V → /t/ واضحة في RP (water → /ˈwɔːtə/)" },
      ],
      explanationAr: [
        "من أوضح علامات اللهجة البريطانية المحترمة نطق (t) الواقعة بين صائتين تاءً صافية (better, city, little, bottle) مع لمسة هواء خفيفة.",
        "تجنّب قلبها لدال خاطفة إذا كنت تستهدف نطق RP القياسي.",
      ],
      soundCards: [
        { grapheme: "t / tt", ipa: "/t/", arabicApprox: "ت صافية", sampleWord: "better", sampleMeaningAr: "أفضل" },
        { grapheme: "-tle", ipa: "/təl/", arabicApprox: "تِل", sampleWord: "bottle", sampleMeaningAr: "زجاجة" },
      ],
      examples: [
        { target: "A little bit of butter is better.", phonetic: "/ə ˈlɪtl bɪt əv ˈbʌtər ɪz ˈbetə/", ar: "القليل من الزبدة أفضل." },
      ],
      mistakes: [
        { wrong: "budder في RP", right: "butter /ˈbʌtə/", whyAr: "الترفيف سمة أمريكية، أما RP فتُظهر /t/ بوضوح." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق better في RP البريطانية؟", options: ["/ˈbeɾər/", "/ˈbetə/", "/ˈbedə/", "/ˈbeʔə/"], answerIndex: 1, explanationAr: "تاء واضحة في الوسط مع سقوط الراء في النهاية." },
      ],
    },
    {
      id: "engb-pron-b1-diphthongs",
      level: "B1",
      categoryTagAr: "الصوائت المركزة",
      titleAr: "الصوائت المركزية و/əʊ/ البريطانية (goat, near, square)",
      titleTarget: "Centring Diphthongs & /əʊ/",
      summaryAr: "صوائت البريطانية الثلاثة المنتهية بشوا بسبب سقوط الراء، وصوت /əʊ/ المميز.",
      formulas: [
        { labelAr: "الشوا النهائية", pattern: "ear→/ɪə/ | air→/eə/ | oor/ure→/ʊə/" },
        { labelAr: "الصوت /əʊ/", pattern: "o_e / oa / ow → /əʊ/ (home, go, boat)" },
      ],
      explanationAr: [
        "بدلاً من الراء، تنزلق الصوائت في (here, near, beer) إلى /ɪə/، وفي (hair, care, there) إلى /eə/ (أو /ɛː/ حديثاً).",
        "الصوت /əʊ/ في (go, home, know) يبدأ من شوا في منتصف الفم ثم ينزلق لضم خفيف، خلافاً لـ /oʊ/ الأمريكية.",
      ],
      soundCards: [
        { grapheme: "ear / ere", ipa: "/ɪə/", arabicApprox: "إيَ", sampleWord: "here", sampleMeaningAr: "هنا" },
        { grapheme: "air / are", ipa: "/eə/", arabicApprox: "إيَ مفتوحة", sampleWord: "care", sampleMeaningAr: "اهتمام" },
        { grapheme: "oa / o_e", ipa: "/əʊ/", arabicApprox: "أُو ناعمة", sampleWord: "home", sampleMeaningAr: "بيت" },
      ],
      examples: [
        { target: "Go home and sit near the chair.", phonetic: "/ɡəʊ həʊm ənd sɪt nɪə ðə tʃeə/", ar: "اذهب للبيت واجلس قرب الكرسي." },
      ],
      mistakes: [
        { wrong: "مد hair براء ظاهرة", right: "hair /heə/", whyAr: "تتحول الراء الساقطة لانزلاق نحو الشوا." },
      ],
      quiz: [
        { promptAr: "ما الصائت البريطاني في كلمة go؟", options: ["/oʊ/", "/əʊ/", "/ɔː/", "/uː/"], answerIndex: 1, explanationAr: "ينطلق من الشوا الوسطية /ə/ إلى /ʊ/." },
      ],
    },
    {
      id: "engb-pron-b2-linking-r",
      level: "B2",
      categoryTagAr: "الوصل بالراء",
      titleAr: "وصل الراء والراء الدخيلة (Linking & Intrusive R)",
      titleTarget: "Linking R & Intrusive R",
      summaryAr: "الراء الصامتة في آخر الكلمة تعود فوراً إذا بدأت الكلمة التالية بصائت.",
      formulas: [
        { labelAr: "Linking R", pattern: "far (/fɑː/) + away → far away /fɑːr əˈweɪ/" },
        { labelAr: "Intrusive R", pattern: "law and order → /lɔː r ənd ˈɔːdə/" },
      ],
      explanationAr: [
        "رغم أن (car) بلا راء، عند قول (the car is here) تعود الراء جسراً لمنع التقاء الصائتين.",
        "بل قد يضيف البريطاني راءً صوتية لطيفة بين صائتين حتى لو لم تُكتب (the idea of → /ði aɪˈdɪər əv/).",
      ],
      soundCards: [
        { grapheme: "-r + V", ipa: "/r/", arabicApprox: "راء وصلٍ", sampleWord: "for example", sampleMeaningAr: "مثلاً" },
        { grapheme: "V + V", ipa: "/(r)/", arabicApprox: "راء فاصلة لطيفة", sampleWord: "law and order", sampleMeaningAr: "القانون والنظام" },
      ],
      examples: [
        { target: "Far away, her uncle saw a car.", phonetic: "/fɑːr əˈweɪ hɜːr ˈʌŋkl sɔːr ə kɑː/", ar: "بعيداً، رأى عمها سيارة." },
      ],
      mistakes: [
        { wrong: "فصل far عن away بوقفة حنجرية", right: "far away /fɑːrəˈweɪ/", whyAr: "استعمال Linking R يجعل الوصل سلساً كأهل اللغة." },
      ],
      quiz: [
        { promptAr: "في أي عبارة تظهر Linking R؟", options: ["car park", "car engine", "four books", "her bag"], answerIndex: 1, explanationAr: "لأن engine تبدأ بصوت علّة /e/." },
      ],
    },
    {
      id: "engb-pron-b2-stress-reduction",
      level: "B2",
      categoryTagAr: "اختصار المقاطع",
      titleAr: "اختصار اللاحقتين -ary و -ory في البريطانية",
      titleTarget: "Reduced Suffixes: -ary, -ory, -berry",
      summaryAr: "البريطانية تسقط صائت اللاحقة -ary/-ory وتحمل الكلمة نبراً واحداً فقط.",
      formulas: [
        { labelAr: "الاختصار", pattern: "dictionary → /ˈdɪkʃənri/ | laboratory → /ləˈbɒrətri/" },
      ],
      explanationAr: [
        "الأمريكية تنبر -ary نبرة ثانوية (SE-cre-TA-ry)، بينما البريطانية تختزلها في نبرة واحدة سريعة (/ˈsekrətri/).",
        "ينطبق ذلك على: library, necessary, military, category, strawberry.",
      ],
      soundCards: [
        { grapheme: "-ary/-ory", ipa: "/ri/", arabicApprox: "ري قصيرة مباشرة", sampleWord: "secretary", sampleMeaningAr: "سكرتير" },
      ],
      examples: [
        { target: "It's necessary to visit the laboratory library.", phonetic: "/ɪts ˈnesəsri tə ˈvɪzɪt ðə ləˈbɒrətri ˈlaɪbri/", ar: "من الضروري زيارة مكتبة المختبر." },
      ],
      mistakes: [
        { wrong: "نطق secondary كـ secon-DAIR-y", right: "secondary /ˈsekəndri/", whyAr: "اللاحقة تذوب في نبرة المقطع الأول." },
      ],
      quiz: [
        { promptAr: "كم مقاطع كلمة secretary في النطق البريطاني السريع؟", options: ["4 مقاطع", "3 مقاطع (/ˈsekrətri/)", "5 مقاطع", "مقطعان"], answerIndex: 1, explanationAr: "يسقط الصائت في -ary فتغدو 3 مقاطع فقط." },
      ],
    },
    {
      id: "engb-pron-c1-dark-l-glottal",
      level: "C1",
      categoryTagAr: "تفخيم اللام",
      titleAr: "اللام المرققة والمفخمة والتاء الحنجرية المحدودة",
      titleTarget: "Clear vs Dark L & Modern Glottalization",
      summaryAr: "تحوّل اللام إلى مفخمة في نهاية الكلمة، ومتى يظهر الحبس الحنجري في اللهجة المعاصرة.",
      formulas: [
        { labelAr: "اللام", pattern: "l + V → مرققة /l/ (light) | V + l → مفخمة /ɫ/ (feel)" },
      ],
      explanationAr: [
        "قبل الصوائت تأتي اللام مرققة تماماً (look, believe)، أما في نهاية المقطع فترتفع مؤخرة اللسان فتفخم مثل لام لفظ الجلالة أحياناً (feel, milk, world).",
        "يسمح النطق البريطاني الحديث بحبس الـ t حنجرياً قبل ساكن آخر (football, Gatwick) وليس بين صائتين في الأسلوب الرسمي.",
      ],
      soundCards: [
        { grapheme: "l (بداية)", ipa: "/l/", arabicApprox: "ل مرققة", sampleWord: "light", sampleMeaningAr: "ضوء" },
        { grapheme: "l (نهاية)", ipa: "/ɫ/", arabicApprox: "ل مفخمة", sampleWord: "feel", sampleMeaningAr: "يشعر" },
      ],
      examples: [
        { target: "Little football players feel well.", phonetic: "/ˈlɪtl ˈfʊʔbɔːl ˈpleɪəz fiːɫ weɫ/", ar: "لاعبو كرة القدم الصغار يشعرون بخير." },
      ],
      mistakes: [
        { wrong: "نطق feel بلام أمامية رقيقة جداً", right: "feel /fiːɫ/", whyAr: "المؤخرة ترتفع في Dark L بعد الصائت." },
      ],
      quiz: [
        { promptAr: "في أي موضع تأتي اللام مفخمة (Dark L)؟", options: ["love", "milk", "blue", "listen"], answerIndex: 1, explanationAr: "لأنها جاءت في نهاية المقطع قبل ساكن (milk)." },
      ],
    },
    {
      id: "engb-pron-c1-assimilation",
      level: "C1",
      categoryTagAr: "الوصل المتقدم",
      titleAr: "دمج الياء والإدغام الشفهي (Coalescence)",
      titleTarget: "Yod Coalescence & Place Assimilation",
      summaryAr: "تكيّف الأصوات المتجاورة في النطق البريطاني المتصل السريع.",
      formulas: [
        { labelAr: "الدمج", pattern: "t+j→/tʃ/ (Tuesday/what you) | d+j→/dʒ/ (education/did you)" },
      ],
      explanationAr: [
        "في الكلمات ذاتها مثل (education, picture, nature) وحتى بين الكلمات (did you, let you) يتحول التقاء t/d + j إلى /tʃ/ أو /dʒ/.",
        "كما تتأثر النون بالباء والميم بعدها: (ten boys → tem boys, good boy → goob boy).",
      ],
      soundCards: [
        { grapheme: "t+y", ipa: "/tʃ/", arabicApprox: "تش", sampleWord: "last year", sampleMeaningAr: "العام الماضي" },
        { grapheme: "n + b/p", ipa: "/m/", arabicApprox: "م", sampleWord: "green park", sampleMeaningAr: "حديقة خضراء" },
      ],
      examples: [
        { target: "Did you go to Green Park last year?", phonetic: "/ˈdɪdʒə ɡəʊ tə ɡriːm pɑːk lɑːstʃɪə/", ar: "هل ذهبت إلى غرين بارك العام الماضي؟" },
      ],
      mistakes: [
        { wrong: "فصل last عن year بوقفة صلبة", right: "last year /lɑːstʃɪə/", whyAr: "الدمج السلس يعطي طبيعية النطق البريطاني." },
      ],
      quiz: [
        { promptAr: "تتحول نون ten في ten pounds غالباً إلى:", options: ["/n/", "/m/", "/ŋ/", "صامتة"], answerIndex: 1, explanationAr: "بسبب مجاورة الباء الشفوية /p/." },
      ],
    },
    {
      id: "engb-pron-c2-place-names",
      level: "C2",
      categoryTagAr: "شواذ الإملاء",
      titleAr: "أسماء الأماكن والكلمات البريطانية الخادعة إملائياً",
      titleTarget: "Tricky British Spellings & Place Names",
      summaryAr: "قواعد نطق أشهر المدن والكلمات ذات الرسم التاريخي القديم في بريطانيا.",
      formulas: [
        { labelAr: "-cester", pattern: "cester → /stə/ (Leicester→Lester, Worcester→Wooster)" },
        { labelAr: "-wich / -shire", pattern: "Greenwich → /ˈɡrenɪtʃ/ | -shire → /ʃə/" },
      ],
      explanationAr: [
        "أسماء مثل Leicester و Gloucester و Worcester تُحذف مقاطعها الوسطى بالكامل: (/ˈlestə/, /ˈɡlɒstə/, /ˈwʊstə/).",
        "كلمات مثل (schedule /ˈʃedjuːl/, lieutenant /lefˈtenənt/, leisure /ˈleʒə/, clerk /klɑːk/) تنفرد بنطق بريطاني متميز.",
      ],
      soundCards: [
        { grapheme: "Leicester", ipa: "/ˈlestə/", arabicApprox: "ليستَر", sampleWord: "Leicester", sampleMeaningAr: "ليستر" },
        { grapheme: "schedule", ipa: "/ˈʃedjuːl/", arabicApprox: "شيديول", sampleWord: "schedule", sampleMeaningAr: "جدول" },
      ],
      examples: [
        { target: "The clerk checked the Greenwich train schedule.", phonetic: "/ðə klɑːk tʃekt ðə ˈɡrenɪtʃ treɪn ˈʃedjuːl/", ar: "راجع الموظف جدول قطار غرينتش." },
      ],
      mistakes: [
        { wrong: "لي-سي-ستير", right: "Leicester /ˈlestə/", whyAr: "مقطع ce صامت تاريخياً في كل أسماء -cester." },
      ],
      quiz: [
        { promptAr: "كيف ينطق البريطانيون كلمة Worcester؟", options: ["/ˈwɔːrsestər/", "/ˈwʊstə/", "/ˈwɜːrkestə/", "/ˈwɒrɪstə/"], answerIndex: 1, explanationAr: "تختصر بالكامل إلى /ˈwʊstə/." },
      ],
    },
    {
      id: "engb-pron-c2-prosody",
      level: "C2",
      categoryTagAr: "التنغيم المتقن",
      titleAr: "التنغيم التنازلي الصاعد واللباقة الصوتية في RP",
      titleTarget: "Fall-Rise Intonation & Polite Pragmatics",
      summaryAr: "استعمال النغمة الهابطة-الصاعدة للتلميح أو التحفظ المهذب في الحوار المتقدم.",
      formulas: [
        { labelAr: "التنغيم", pattern: "Fall-Rise (↘↗) → تحفظ مهذب / استدراك ضمني" },
      ],
      explanationAr: [
        "تمتاز البريطانية الراقية باتساع مدى النغمة الموسيقية (Pitch Range)، وبخاصة نغمة Fall-Rise (↘↗) عندما تقول عبارة إيجابية تقصد بها استثناءً ضمنياً.",
        "قول 'I liked the food ↘↗' بنغمة هابطة ثم صاعدة يوحي فوراً بوجود (لكن...) تالية حول الخدمة أو السعر.",
      ],
      soundCards: [
        { grapheme: "↘↗", ipa: "Fall-Rise", arabicApprox: "هبوط ثم صعود لطيف", sampleWord: "Well...", sampleMeaningAr: "حسناً (بتحفظ)" },
      ],
      examples: [
        { target: "The presentation was interesting ↘↗ (but too long).", phonetic: "/ðə prezənˈteɪʃn wəz ˈɪntrəstɪŋ/", ar: "كان العرض مثيراً للاهتمام (لكنه طويل)." },
      ],
      mistakes: [
        { wrong: "النبرة المسطحة الموحدة", right: "تشكيل ذروة نغمية واضحة على المعلومة المحورية", whyAr: "النغمة المسطحة قد تبدو فاترة أو صارمة في المحادثة البريطانية." },
      ],
      quiz: [
        { promptAr: "ماذا توحي نغمة الهبوط ثم الصعود ↘↗ في نهاية جملة خبرية؟", options: ["غضب حاد", "تحفظ مهذب أو استدراك غير معلن", "عدم فهم السؤال", "أمر مباشر"], answerIndex: 1, explanationAr: "تُستخدم للتلميح المهذب بأن هناك إضافة أو استثناء." },
      ],
    },
  ],
};
