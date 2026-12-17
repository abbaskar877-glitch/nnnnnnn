import type { LanguagePronunciationCurriculum } from "./types";

export const EN_PRONUNCIATION: LanguagePronunciationCurriculum = {
  lang: "en",
  nameAr: "الإنجليزية (الأمريكية)",
  nativeName: "English",
  flag: "🇺🇸",
  dir: "ltr",
  overviewAr:
    "منهج قواعد النطق الأمريكي من الصفر (A1) حتى إتقان أهل اللغة (C2): الحروف المركبة، الصوائت الطويلة والقصيرة، الحروف الصامتة، النبر، الترفيف (Flap T)، والوصل الصوتي.",
  rules: [
    {
      id: "en-pron-a1-digraphs",
      level: "A1",
      categoryTagAr: "الحروف المركبة",
      titleAr: "الحروف المركبة الأساسية (sh / ch / th / ph / wh)",
      titleTarget: "Core Digraphs (sh, ch, th, ph, wh)",
      summaryAr: "حرفان يجتمعان لصنع صوت جديد واحد يختلف عن نطق كل حرف منفرداً.",
      formulas: [
        { labelAr: "صوت الشين", pattern: "sh → /ʃ/ (ship, wash)" },
        { labelAr: "صوت تش", pattern: "ch → /tʃ/ (chair, watch)" },
        { labelAr: "الثاء والذال", pattern: "th → /θ/ (think) | /ð/ (this)" },
        { labelAr: "الفاء", pattern: "ph → /f/ (phone, photo)" },
      ],
      explanationAr: [
        "التركيب (sh) ينطق شيناً عربية واضحة في أول الكلمة ووسطها وآخرها.",
        "التركيب (ch) ينطق (تش) مع حبس الهواء ثم إطلاقه (تْش)، ولا يصح نطقه كالشين فقط.",
        "التركيب (th) له صوتان: مهموس كالثاء العربية (think, three)، ومجهور كالذال العربية (this, mother).",
        "التركيب (ph) في الكلمات ذات الأصل اليوناني ينطق فاءً صريحة مثل (f).",
      ],
      soundCards: [
        { grapheme: "sh", ipa: "/ʃ/", arabicApprox: "ش", sampleWord: "shoe", sampleMeaningAr: "حذاء", contrastWord: "chew", contrastMeaningAr: "يمضغ" },
        { grapheme: "ch", ipa: "/tʃ/", arabicApprox: "تش", sampleWord: "chair", sampleMeaningAr: "كرسي", contrastWord: "share", contrastMeaningAr: "يشارك" },
        { grapheme: "th (ث)", ipa: "/θ/", arabicApprox: "ث", sampleWord: "think", sampleMeaningAr: "يفكر", contrastWord: "sink", contrastMeaningAr: "يغرق" },
        { grapheme: "th (ذ)", ipa: "/ð/", arabicApprox: "ذ", sampleWord: "this", sampleMeaningAr: "هذا", contrastWord: "dis", contrastMeaningAr: "بادئة نفي" },
        { grapheme: "ph", ipa: "/f/", arabicApprox: "ف", sampleWord: "phone", sampleMeaningAr: "هاتف" },
      ],
      examples: [
        { target: "She bought three fresh chairs.", phonetic: "/ʃiː bɔːt θriː freʃ tʃerz/", ar: "اشترت ثلاثة كراسٍ جديدة.", noteAr: "تتابع sh و th و ch" },
        { target: "This photo shows the white whale.", phonetic: "/ðɪs ˈfoʊtoʊ ʃoʊz ðə waɪt weɪl/", ar: "هذه الصورة تُظهر الحوت الأبيض.", noteAr: "ph تنطق ف، و wh تنطق و" },
      ],
      mistakes: [
        { wrong: "sink (بدل think)", right: "think", whyAr: "إبدال الثاء سيناً يغيّر المعنى كلياً؛ أخرج طرف اللسان بين الأسنان." },
        { wrong: "share (بدل chair)", right: "chair", whyAr: "ترك صوت الـ t قبل الشين في ch يجعلها كلمة أخرى تماماً." },
      ],
      quiz: [
        { promptAr: "أي كلمة تبدأ بصوت /θ/ (ث)؟", options: ["this", "think", "they", "the"], answerIndex: 1, explanationAr: "think تُنطق بالثاء المهموسة /θ/ بينما البقية بالذال /ð/." },
        { promptAr: "كيف يُنطق التركيب ph في elephant؟", options: ["/p/", "/f/", "/v/", "صامت"], answerIndex: 1, explanationAr: "التركيب ph يُنطق دائماً مثل /f/." },
      ],
    },
    {
      id: "en-pron-a1-pv-contrast",
      level: "A1",
      categoryTagAr: "فروق الأصوات للعرب",
      titleAr: "الفرق الحاسم بين (P / B) و(F / V)",
      titleTarget: "Aspirated /p/ vs /b/ & /f/ vs /v/",
      summaryAr: "الأحرف p و v غير موجودة في الفصحى؛ إتقانها يمنع خلط مئات الكلمات.",
      formulas: [
        { labelAr: "الهمس والنفخ", pattern: "p → /pʰ/ (هواء قوي) vs b → /b/ (اهتزاز الحنجرة)" },
        { labelAr: "الأسنان والشفة", pattern: "f → /f/ (بلا اهتزاز) vs v → /v/ (اهتزاز قوي)" },
      ],
      explanationAr: [
        "حرف (p) في أول الكلمة يخرج معه دفعة هواء محسوسة (ضع ورقة أمام فمك وستتحرك)، بينما (b) تهتز فيه الحبال الصوتية بلا نفخة هواء قوية.",
        "حرف (v) يخرج بوضع الأسنان العليا على الشفة السفلى مع هز الحبال الصوتية (مثل صوت النحلة مع الفاء).",
        "أخطاء الخلط مثل (park/bark) أو (very/ferry) تغير معنى الجملة فوراً.",
      ],
      soundCards: [
        { grapheme: "p", ipa: "/pʰ/", arabicApprox: "ب مهموسة بهواء", sampleWord: "pen", sampleMeaningAr: "قلم", contrastWord: "ben", contrastMeaningAr: "اسم" },
        { grapheme: "b", ipa: "/b/", arabicApprox: "ب عادية", sampleWord: "big", sampleMeaningAr: "كبير", contrastWord: "pig", contrastMeaningAr: "خنزير" },
        { grapheme: "v", ipa: "/v/", arabicApprox: "ف مجهورة مهتزة", sampleWord: "very", sampleMeaningAr: "جداً", contrastWord: "ferry", contrastMeaningAr: "عبّارة" },
      ],
      examples: [
        { target: "Please park the van over there.", phonetic: "/pliːz pɑːrk ðə væn ˈoʊvər ðer/", ar: "من فضلك أوقف الشاحنة هناك.", noteAr: "نفخ هواء واضح مع p واهتزاز مع v" },
        { target: "I have five big blue pens.", phonetic: "/aɪ hæv faɪv bɪɡ bluː penz/", ar: "لديّ خمسة أقلام زرقاء كبيرة.", noteAr: "تمييز f/v و b/p في جملة واحدة" },
      ],
      mistakes: [
        { wrong: "bery (بدل very)", right: "very", whyAr: "إطباق الشفتين يعطي /b/، بينما /v/ يحتاج ملامسة الأسنان العليا للشفة السفلى." },
        { wrong: "bencil (بدل pencil)", right: "pencil", whyAr: "ابدأ بنفخة هواء خالية من اهتزاز الحنجرة في حرف p." },
      ],
      quiz: [
        { promptAr: "ما الفرق الأساسي بين /p/ و /b/؟", options: ["مكان اللسان", "نفخة الهواء في p واهتزاز الحنجرة في b", "طول الصائت", "لا فرق"], answerIndex: 1, explanationAr: "p مهموس منقوط بهواء، وb مجهور به اهتزاز." },
        { promptAr: "أي كلمة تحتوي على الصوت المهتز /v/؟", options: ["half", "save", "safe", "off"], answerIndex: 1, explanationAr: "save تنتهي بالصوت /v/ المجهور بخلاف safe." },
      ],
    },
    {
      id: "en-pron-a2-c-g-magic-e",
      level: "A2",
      categoryTagAr: "التركيبة والحرف السحري",
      titleAr: "القاعدة السحرية (Magic E) وتغيّر (C / G)",
      titleTarget: "Silent Magic E & Hard/Soft C and G",
      summaryAr: "وجود (e) صامتة في آخر الكلمة يطيل الصائت قبلها، و(e, i, y) تُليّن نطق c و g.",
      formulas: [
        { labelAr: "صائت قصير ← طويل", pattern: "CVC (cap /æ/) → CVCe (cape /eɪ/)" },
        { labelAr: "C اللينة والقوية", pattern: "c + e/i/y → /s/ | غيرها → /k/" },
        { labelAr: "G اللينة والقوية", pattern: "g + e/i/y → /dʒ/ | غيرها → /ɡ/" },
      ],
      explanationAr: [
        "حرف (e) في آخر الكلمة لا يُنطق غالباً، لكنه يجعل الصائت الذي قبله يُنطق باسمه الطويل (mad→made، bit→bite، hop→hope).",
        "حرف (c) ينطق /s/ قبل (e, i, y) مثل (city, center, cycle) وينطق /k/ في باقي المواضع مثل (cat, cup).",
        "حرف (g) ينطق غالباً /dʒ/ قبل (e, i, y) مثل (giant, page, gym)، مع استثناءات شائعة مثل (get, give, girl).",
      ],
      soundCards: [
        { grapheme: "a_e", ipa: "/eɪ/", arabicApprox: "إي ممدودة", sampleWord: "make", sampleMeaningAr: "يصنع", contrastWord: "mad", contrastMeaningAr: "غاضب" },
        { grapheme: "i_e", ipa: "/aɪ/", arabicApprox: "آي", sampleWord: "bite", sampleMeaningAr: "يعض", contrastWord: "bit", contrastMeaningAr: "قطعة صغيرة" },
        { grapheme: "ce / ci", ipa: "/s/", arabicApprox: "س", sampleWord: "city", sampleMeaningAr: "مدينة", contrastWord: "cat", contrastMeaningAr: "قطة" },
        { grapheme: "ge / gi", ipa: "/dʒ/", arabicApprox: "ج معطّشة", sampleWord: "page", sampleMeaningAr: "صفحة", contrastWord: "bag", contrastMeaningAr: "حقيبة" },
      ],
      examples: [
        { target: "Hope to see the nice giant city.", phonetic: "/hoʊp tə siː ðə naɪs ˈdʒaɪənt ˈsɪti/", ar: "آمل أن أرى المدينة العملاقة الجميلة.", noteAr: "hope و nice بـ magic e، و city بـ c لينة" },
        { target: "Cut the cute cube carefully.", phonetic: "/kʌt ðə kjuːt kjuːb ˈkerfəli/", ar: "اقطع المكعب اللطيف بعناية.", noteAr: "u القصيرة مقابل u_e الطويلة" },
      ],
      mistakes: [
        { wrong: "نطق e الأخيرة في make", right: "make /meɪk/", whyAr: "الـ e النهائية صامتة تماماً ووظيفتها تطويل الصائت قبلها فقط." },
        { wrong: "نطق c مثل k في center", right: "center /ˈsentər/", whyAr: "تليها e فتتحول إلى /s/." },
      ],
      quiz: [
        { promptAr: "كيف ينطق حرف c في كلمة cycle؟", options: ["الأولى /s/ والثانية /k/", "الاثنتان /k/", "الاثنتان /s/", "الأولى /k/ والثانية /s/"], answerIndex: 0, explanationAr: "الأولى تليها y فتُنطق /s/، والثانية تليها l فتُنطق /k/." },
        { promptAr: "ما أثر إضافة e لنهاية كلمة kit لتصبح kite؟", options: ["تغيير k إلى s", "نطق i كصوت /aɪ/ طويل", "نطق e في النهاية", "لا يتغير النطق"], answerIndex: 1, explanationAr: "Magic E تحوّل الصائت القصير /ɪ/ إلى المركب /aɪ/." },
      ],
    },
    {
      id: "en-pron-a2-silent-letters",
      level: "A2",
      categoryTagAr: "الحروف الصامتة",
      titleAr: "الحروف الصامتة الشائعة (kn, wr, mb, gh, l)",
      titleTarget: "Silent Letters (kn-, wr-, -mb, -gh, -alk)",
      summaryAr: "تراكيب إنجليزية ثابتة يُكتب فيها حرفان أو أكثر لكن أحدهما لا يُلفظ إطلاقاً.",
      formulas: [
        { labelAr: "بداية صامتة", pattern: "kn- → /n/ (know) | wr- → /r/ (write)" },
        { labelAr: "نهاية صامتة", pattern: "-mb → /m/ (climb) | -bt → /t/ (debt)" },
        { labelAr: "منتصف صامت", pattern: "-ight → /aɪt/ | -alk / -ould → l صامتة" },
      ],
      explanationAr: [
        "التركيب (kn-) في أول الكلمة يجعل حرف k صامتاً تماماً (knee, knife, know).",
        "التركيب (wr-) يجعل w صامتاً (write, wrong, wrist).",
        "حرف (b) يسقط لفظاً بعد (m) في آخر الكلمة (lamb, comb, bomb, thumb).",
        "حرفا (gh) بعد i في (-ight) صامتان دائماً (night, light, right)، بينما يُنطقان /f/ في كلمات قليلة مثل (laugh, enough, tough).",
      ],
      soundCards: [
        { grapheme: "kn-", ipa: "/n/", arabicApprox: "ن (k صامتة)", sampleWord: "knife", sampleMeaningAr: "سكين" },
        { grapheme: "wr-", ipa: "/r/", arabicApprox: "ر (w صامتة)", sampleWord: "write", sampleMeaningAr: "يكتب" },
        { grapheme: "-mb", ipa: "/m/", arabicApprox: "م (b صامتة)", sampleWord: "climb", sampleMeaningAr: "يتسلق" },
        { grapheme: "-igh", ipa: "/aɪ/", arabicApprox: "آي (gh صامتة)", sampleWord: "night", sampleMeaningAr: "ليل" },
        { grapheme: "-alk", ipa: "/ɔːk/", arabicApprox: "أوك (l صامتة)", sampleWord: "walk", sampleMeaningAr: "يمشي" },
      ],
      examples: [
        { target: "I know the right answer to write.", phonetic: "/aɪ noʊ ðə raɪt ˈænsər tə raɪt/", ar: "أعرف الإجابة الصحيحة لأكتبها.", noteAr: "k و gh و w الأولى في write كلها صامتة" },
        { target: "Should we walk and talk calmly?", phonetic: "/ʃʊd wiː wɔːk ənd tɔːk ˈkɑːmli/", ar: "هل نمشي ونتحدث بهدوء؟", noteAr: "حرف l صامت في should, walk, talk, calm" },
      ],
      mistakes: [
        { wrong: "كنايف /knaɪf/", right: "knife /naɪf/", whyAr: "k في التركيب kn- دائماً صامتة." },
        { wrong: "واك بلفظ اللام", right: "walk /wɔːk/", whyAr: "اللام في -alk و -ould و half/calm صامتة." },
      ],
      quiz: [
        { promptAr: "في أي كلمة يُنطق التركيب gh بصوت /f/؟", options: ["night", "though", "enough", "daughter"], answerIndex: 2, explanationAr: "enough تُنطق /ɪˈnʌf/ بينما البقية gh فيها صامتة." },
        { promptAr: "أي حرف صامت في كلمة plumber؟", options: ["p", "l", "b", "r"], answerIndex: 2, explanationAr: "b بعد m في جذر الكلمة plumb تبقى صامتة في plumber." },
      ],
    },
    {
      id: "en-pron-b1-vowels-diphthongs",
      level: "B1",
      categoryTagAr: "تراكيب الصوائت",
      titleAr: "تراكيب الصوائت المزدوجة (ee, ea, oa, oo, ou, ai)",
      titleTarget: "Vowel Teams & Diphthongs",
      summaryAr: "اجتماع حرفَي علّة ينتج صوتاً طويلاً أو مزدوجاً له قواعد قراءة شبه ثابتة.",
      formulas: [
        { labelAr: "ياء طويلة", pattern: "ee / ea → /iː/ (see, eat) — أحياناً ea → /e/ (head)" },
        { labelAr: "واو أو ضم", pattern: "oo → /uː/ (food) أو /ʊ/ (book)" },
        { labelAr: "صوائت مركبة", pattern: "ai/ay → /eɪ/ | oi/oy → /ɔɪ/ | ou/ow → /aʊ/ أو /oʊ/" },
      ],
      explanationAr: [
        "غالباً التركيب (ee) يعطي /iː/ طويلة ثابتة (meet, tree)، أما (ea) فتأتي /iː/ غالباً (read, tea) وتنكمش إلى /e/ قصيرة في كلمات معروفة (bread, head, weather).",
        "التركيب (oo) طويل في (moon, food, cool) وقصير قبل k أو d أحياناً مثل (book, look, good).",
        "التركيب (oa) و(ow) آخر الكلمة يعطيان غالباً /oʊ/ (boat, snow)، أما (ou) فأشهر نطق له /aʊ/ (house, sound).",
      ],
      soundCards: [
        { grapheme: "ee / ea", ipa: "/iː/", arabicApprox: "ي طويلة", sampleWord: "seat", sampleMeaningAr: "مقعد", contrastWord: "sit", contrastMeaningAr: "يجلس" },
        { grapheme: "oo (طويل)", ipa: "/uː/", arabicApprox: "و طويلة", sampleWord: "food", sampleMeaningAr: "طعام", contrastWord: "foot", contrastMeaningAr: "قدم" },
        { grapheme: "oi / oy", ipa: "/ɔɪ/", arabicApprox: "أُوي", sampleWord: "coin", sampleMeaningAr: "عملة" },
        { grapheme: "ou", ipa: "/aʊ/", arabicApprox: "آو", sampleWord: "house", sampleMeaningAr: "منزل" },
      ],
      examples: [
        { target: "Eat good food at the clean beach.", phonetic: "/iːt ɡʊd fuːd æt ðə kliːn biːtʃ/", ar: "تناول طعاماً جيداً على الشاطئ النظيف.", noteAr: "الفرق بين good القصيرة و food الطويلة" },
        { target: "Look out for the noisy boat.", phonetic: "/lʊk aʊt fər ðə ˈnɔɪzi boʊt/", ar: "انتبه للقارب الصاخب.", noteAr: "تتابع /ʊ/ و /aʊ/ و /ɔɪ/ و /oʊ/" },
      ],
      mistakes: [
        { wrong: "تساوي نطق sheep و ship", right: "sheep /ʃiːp/ vs ship /ʃɪp/", whyAr: "المد الطويل /iː/ في sheep يختلف جذرياً عن القَصْر /ɪ/ في ship." },
        { wrong: "نطق bread مثل breed", right: "bread /bred/", whyAr: "bread من استثناءات ea القصيرة." },
      ],
      quiz: [
        { promptAr: "أي كلمة تحتوي على /uː/ طويلة لا قصيرة؟", options: ["book", "cook", "moon", "foot"], answerIndex: 2, explanationAr: "moon تُنطق بالمد الطويل /muːn/." },
        { promptAr: "ما الصوت المشترك في coin و boy؟", options: ["/aʊ/", "/ɔɪ/", "/eɪ/", "/oʊ/"], answerIndex: 1, explanationAr: "كلاهما يحمل الصائت المزدوج /ɔɪ/." },
      ],
    },
    {
      id: "en-pron-b1-endings-ed-s",
      level: "B1",
      categoryTagAr: "نطق النهايات",
      titleAr: "نطق نهايات الجمع (-s/-es) والماضي (-ed) الثلاثي",
      titleTarget: "3 Ways to Pronounce -ed & -s/-es Endings",
      summaryAr: "لا يُنطق (-ed) كمقطع مستقل إلا بعد (t/d)، ويتبدّل صوت (-s) تبعاً للصوت السابق.",
      formulas: [
        { labelAr: "نهاية -ed", pattern: "بعد t/d → /ɪd/ | بعد مهموس → /t/ | بعد مجهور → /d/" },
        { labelAr: "نهاية -s", pattern: "بعد صفير → /ɪz/ | بعد مهموس → /s/ | بعد مجهور → /z/" },
      ],
      explanationAr: [
        "أشهر خطأ شائع هو نطق worked كأنها work-ed؛ الصحيح أن تضيف /t/ فقط فتصير /wɜːrkt/ في مقطع واحد.",
        "بعد الصوتين (t) أو (d) فقط يُفتح مقطع جديد /ɪd/ مثل (wanted, decided).",
        "بعد الأصوات المهموسة (p, k, f, θ, s, ʃ, tʃ) تنطق النهاية مهمة /t/ أو /s/ مثل (stopped, cats).",
        "بعد الصفير (s, z, ʃ, ʒ, tʃ, dʒ) تتحول -es إلى مقطع /ɪz/ مثل (watches, boxes).",
      ],
      soundCards: [
        { grapheme: "-ed → /t/", ipa: "/t/", arabicApprox: "ت خفيفة", sampleWord: "worked", sampleMeaningAr: "عملَ" },
        { grapheme: "-ed → /d/", ipa: "/d/", arabicApprox: "د", sampleWord: "played", sampleMeaningAr: "لعبَ" },
        { grapheme: "-ed → /ɪd/", ipa: "/ɪd/", arabicApprox: "إِد (مقطع كامل)", sampleWord: "wanted", sampleMeaningAr: "أرادَ" },
        { grapheme: "-s → /ɪz/", ipa: "/ɪz/", arabicApprox: "إِز", sampleWord: "watches", sampleMeaningAr: "يشاهد / ساعات" },
      ],
      examples: [
        { target: "He watched, cleaned, and painted the room.", phonetic: "/hiː wɑːtʃt kliːnd ənd ˈpeɪntɪd ðə ruːm/", ar: "شاهد ونظّف وطلى الغرفة.", noteAr: "الأحوال الثلاثة لـ -ed في جملة واحدة" },
        { target: "Three cats, two dogs, and five boxes.", phonetic: "/θriː kæts tuː dɔːɡz ənd faɪv ˈbɑːksɪz/", ar: "ثلاث قطط وكلبان وخمسة صناديق.", noteAr: "الأحوال الثلاثة لـ -s/-es" },
      ],
      mistakes: [
        { wrong: "work-ed بمقطعين", right: "worked /wɜːrkt/", whyAr: "الصوت k مهموس فتضاف /t/ بدون حركة قبلها." },
        { wrong: "dog-es بدل dogs", right: "dogs /dɔːɡz/", whyAr: "الـ g صوت مجهور فتتحول s إلى /z/ بدون إضافة مقطع." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق نهاية الفعل missed؟", options: ["/d/", "/t/", "/ɪd/", "صامتة"], answerIndex: 1, explanationAr: "ينتهي جذر miss بصوت /s/ المهموس لذا تُنطق -ed كصوت /t/." },
        { promptAr: "أي كلمة تزيد مقاطعها عند إضافة -es؟", options: ["cars", "books", "dishes", "pens"], answerIndex: 2, explanationAr: "dish تنتهي بصوت /ʃ/ الصفيري فتصبح dishes /ˈdɪʃɪz/." },
      ],
    },
    {
      id: "en-pron-b2-schwa-stress",
      level: "B2",
      categoryTagAr: "النبر والإيقاع",
      titleAr: "صوت الشوا /ə/ وتخفيف المقاطع غير المنبورة",
      titleTarget: "Word Stress & The Schwa /ə/",
      summaryAr: "الشوا هو أكثر صوت متكرر في الإنجليزية: أي صائت في مقطع ضعيف يذوب إلى همزة فتح خفيفة.",
      formulas: [
        { labelAr: "الشوا", pattern: "unstressed vowel (a, e, i, o, u) → /ə/" },
        { labelAr: "تغيّر المعنى بالنبر", pattern: "PREsent (اسم) vs preSENT (فعل)" },
      ],
      explanationAr: [
        "الإيقاع الإنجليزي يعتمد على إبراز مقطع واحد قوي (Stressed) وإرخاء باقي المقاطع إلى الشوا /ə/ مثل الحرفين a في (banana /bəˈnænə/).",
        "في الكلمات ذات المقطعين: الأسماء والصفات تُنبر غالباً على المقطع الأول (REcord, OBject)، والأفعال على الثاني (reCORD, obJECT).",
        "لا تنطق كل حرف علّة بوضوح تام في الكلام الطبيعي؛ مثلاً (chocolate) مقطعاها /ˈtʃɑːklət/ وليست أربعة.",
      ],
      soundCards: [
        { grapheme: "ə (a/e/o/u)", ipa: "/ə/", arabicApprox: "فتحة خفيفة سريعة", sampleWord: "about", sampleMeaningAr: "عن / حول" },
        { grapheme: "REcord (اسم)", ipa: "/ˈrekərd/", arabicApprox: "نبر على المقطع الأول", sampleWord: "record", sampleMeaningAr: "سجلّ", contrastWord: "reCORD", contrastMeaningAr: "يسجّل" },
      ],
      examples: [
        { target: "We need to record a new record.", phonetic: "/wiː niːd tə rɪˈkɔːrd ə njuː ˈrekərd/", ar: "نحتاج أن نسجل رقماً قياسياً جديداً.", noteAr: "انتقال النبر يغيّر التصنيف الصرفي" },
        { target: "A photograph of a photographer.", phonetic: "/ə ˈfoʊtəɡræf əv ə fəˈtɑːɡrəfər/", ar: "صورة لمصوّر فوتوغرافي.", noteAr: "تنتقل الشوا مع تحرك النبر" },
      ],
      mistakes: [
        { wrong: "كوم-فورت-أ-بل (4 مقاطع)", right: "comfortable /ˈkʌmftərbəl/", whyAr: "المقطع غير المنبور يُختصر ويُسقط الحرف أحياناً." },
        { wrong: "banana بنطق ثلاث ألفات ثقيلة", right: "/bəˈnænə/", whyAr: "الصوت القوي في الوسط فقط، والطرفان شوا خفيفة." },
      ],
      quiz: [
        { promptAr: "أين يقع النبر في الفعل to present (يقدّم)؟", options: ["على المقطع الأول PRE", "على المقطع الثاني SENT", "بالتساوي", "بدون نبر"], answerIndex: 1, explanationAr: "الفعل من مقطعين ينبر ثانيه (preSENT)، والاسم ينبر أوله (PREsent)." },
        { promptAr: "ما الصوت السائد في المقاطع الضعيفة بالإنجليزية؟", options: ["/iː/", "/ə/", "/aɪ/", "/ɔː/"], answerIndex: 1, explanationAr: "الشوا /ə/ هي العمود الفقري لتخفيف المقاطع غير المنبورة." },
      ],
    },
    {
      id: "en-pron-b2-r-controlled",
      level: "B2",
      categoryTagAr: "الراء والتفخيم",
      titleAr: "الراء الأمريكية والصوائت المتبوعة بـ R",
      titleTarget: "American Bunched /ɹ/ & R-Controlled Vowels",
      summaryAr: "الراء الإنجليزية لا تقرع اللسان ولا تتكرر كالعربية، وتحوّل شكل الصائت الذي يسبقها.",
      formulas: [
        { labelAr: "حرف R", pattern: "r → /ɹ/ (تقوس اللسان للخلف دون لمس سقف الفم)" },
        { labelAr: "تساوي التراكيب", pattern: "er / ir / ur → /ɜːr/ (her, bird, turn)" },
      ],
      explanationAr: [
        "بعكس الراء العربية المكررة (رَرَ)، الراء الإنجليزية تُنطق بسحب طرف اللسان قليلاً للخلف وللأعلى من غير أن يلمس اللثة.",
        "التراكيب (er) و(ir) و(ur) كلها متطابقة النطق تقريباً عندما تكون منبورة /ɜːr/: (her = bird = turn).",
        "التركيب (ar) يعطي /ɑːr/ مفتوحة مثل (car)، و(or) يعطي /ɔːr/ مثل (more) باستثناء بعد w مثل (work = /wɜːrk/).",
      ],
      soundCards: [
        { grapheme: "r / rr", ipa: "/ɹ/", arabicApprox: "راء ملساء بلا تكرار", sampleWord: "red", sampleMeaningAr: "أحمر" },
        { grapheme: "er / ir / ur", ipa: "/ɜːr/", arabicApprox: "أُر ملتوية", sampleWord: "bird", sampleMeaningAr: "طائر" },
        { grapheme: "wor-", ipa: "/wɜːr/", arabicApprox: "وُر (ليست وار)", sampleWord: "work", sampleMeaningAr: "عمل", contrastWord: "walk", contrastMeaningAr: "مشي" },
      ],
      examples: [
        { target: "Her first purple car parked early.", phonetic: "/hɜːr fɜːrst ˈpɜːrpəl kɑːr pɑːrkt ˈɜːrli/", ar: "سيارتها البنفسجية الأولى وقفت باكراً.", noteAr: "er, ir, ur, ear كلها /ɜːr/" },
        { target: "Don't worry about the hard work.", phonetic: "/doʊnt ˈwɜːri əˈbaʊt ðə hɑːrd wɜːrk/", ar: "لا تقلق بشأن العمل الشاق.", noteAr: "wor- تعطي /wɜːr/ وليس /wɔːr/" },
      ],
      mistakes: [
        { wrong: "تكرير الراء (ررر)", right: "red /ɹed/", whyAr: "الراء الإنجليزية ناعمة ولا يضرب اللسان سقف الحلق." },
        { wrong: "نطق work مثل wark", right: "work /wɜːrk/", whyAr: "or بعد w تنطق /ɜːr/ مثل word و world و work." },
      ],
      quiz: [
        { promptAr: "أي مجموعة كلمات تشترك في نفس صوت الصائت مع r؟", options: ["car, far, war", "bird, word, turn", "more, work, door", "star, her, sir"], answerIndex: 1, explanationAr: "bird و word و turn كلها بصوت /ɜːr/." },
        { promptAr: "ماذا يفعل اللسان عند نطق r الإنجليزية؟", options: ["يهتز عدة مرات على اللثة", "يرتفع قليلاً للخلف دون لمس سقف الفم", "يخرج بين الأسنان", "يغلق الشفتين"], answerIndex: 1, explanationAr: "هي صوت انزلاقي لا يحتك بسقف الفم." },
      ],
    },
    {
      id: "en-pron-c1-flap-glottal",
      level: "C1",
      categoryTagAr: "النطق الأمريكي السريع",
      titleAr: "ظاهرة الترفيف (Flap T) والهمزة الحنجرية (Glottal Stop)",
      titleTarget: "American Flap T /ɾ/ & Glottal Stop /ʔ/",
      summaryAr: "تتحوّل t إلى دال خاطفة خفيفة بين صائتين، وتتحول إلى وقفة حنجرية قبل n.",
      formulas: [
        { labelAr: "Flap T", pattern: "V + t/tt + unstressed V → /ɾ/ (water, better)" },
        { labelAr: "حذف t بعد n", pattern: "nt + V → /n/ (internet, center)" },
        { labelAr: "الوقفة الحنجرية", pattern: "-tən → /ʔn̩/ (button, mountain)" },
      ],
      explanationAr: [
        "في الأمريكية، عندما تقع (t) أو (tt) بين صائتين والثاني غير منبور، تصبح نقرة سريعة تشبه الراء الخاطفة أو الدال اللينة (water, city, better, get it).",
        "في كلمات مثل (mountain, button, written)، لا تنفجر الـ t بل تُحبس في الحنجرة (همزة ساكنة) ثم تنطلق للنون مباشرة.",
        "الـ (t) بعد (n) في المقطع غير المنبور تُحذف كثيراً في المحادثة السريعة: (twenty → tweny, internet → innernet).",
      ],
      soundCards: [
        { grapheme: "t بين صائتين", ipa: "/ɾ/", arabicApprox: "د خاطفة سريعة", sampleWord: "water", sampleMeaningAr: "ماء" },
        { grapheme: "-t + en/on", ipa: "/ʔn̩/", arabicApprox: "همزة مكتومة ثم ن", sampleWord: "button", sampleMeaningAr: "زر" },
        { grapheme: "nt في الوسط", ipa: "/n/", arabicApprox: "ن (ت مخففة)", sampleWord: "internet", sampleMeaningAr: "إنترنت" },
      ],
      examples: [
        { target: "Get a better bottle of water.", phonetic: "/ɡeɾə ˈbeɾər ˈbɑːɾəl əv ˈwɔːɾər/", ar: "احصل على زجاجة ماء أفضل.", noteAr: "سلسلة كاملة من Flap T" },
        { target: "That button on the mountain jacket.", phonetic: "/ðæt ˈbʌʔn̩ ɑːn ðə ˈmaʊnʔn̩ ˈdʒækɪt/", ar: "ذلك الزر على سترة الجبل.", noteAr: "وقفة حنجرية في button و mountain" },
      ],
      mistakes: [
        { wrong: "جعل Flap T دالاً ثقيلة بطيئة", right: "water /ˈwɔːɾər/", whyAr: "النقرة السريعة لا تحبس الهواء كالدال العربية الثقيلة." },
        { wrong: "نطق t في often أو listen", right: "listen /ˈlɪsən/", whyAr: "t صامتة في listen, castle, whistle, soften." },
      ],
      quiz: [
        { promptAr: "متى تتحوّل t إلى Flap /ɾ/ في الأمريكية؟", options: ["في بداية الكلمة دائماً", "بين صوتي علّة عندما يكون الثاني غير منبور", "في نهاية الجملة", "بعد حرف m"], answerIndex: 1, explanationAr: "مثل water و better و put it." },
        { promptAr: "أين نسمع الوقفة الحنجرية /ʔ/ عادة في الأمريكية؟", options: ["button / mountain", "table / time", "stop / start", "three / think"], answerIndex: 0, explanationAr: "قبل النهاية المقطعية -ən في button و mountain." },
      ],
    },
    {
      id: "en-pron-c1-linking-assimilation",
      level: "C1",
      categoryTagAr: "الوصل الصوتي",
      titleAr: "الوصل والإدغام وتغيّر الأصوات في الجملة السريعة",
      titleTarget: "Connected Speech: Linking & Assimilation",
      summaryAr: "أهل اللغة لا يفصلون الكلمات، بل يربطون الساكن بالعلّة ويدمجون t/d مع y.",
      formulas: [
        { labelAr: "وصل ساكن + علّة", pattern: "C + #V → CV (turn off → tur-noff)" },
        { labelAr: "دمج Yod", pattern: "t + y → /tʃ/ (what you) | d + y → /dʒ/ (did you)" },
      ],
      explanationAr: [
        "إذا انتهت كلمة بساكن وبدأت التالية بصائت، يُنقل الساكن لبداية الثانية: (pick it up = pi-ki-tup).",
        "التقاء (t) أو (d) مع (you / your) يتحول تلقائياً: (what you want = whatcha want)، (did you = didja)، (would you = woudja).",
        "عند تكرار نفس الساكن أو تقاربه (good day, black coffee)، نُطيل الأول أو ندمجهما في نطق واحد لا مرتين منفصلتين.",
      ],
      soundCards: [
        { grapheme: "C + V", ipa: "Linking", arabicApprox: "وصل الساكن بالصائت", sampleWord: "turn it off", sampleMeaningAr: "أطفئه" },
        { grapheme: "d + you", ipa: "/dʒə/", arabicApprox: "دجَ", sampleWord: "did you", sampleMeaningAr: "هل فعلت" },
        { grapheme: "t + you", ipa: "/tʃə/", arabicApprox: "تشَ", sampleWord: "got you", sampleMeaningAr: "فهمتك/أمسكتك" },
      ],
      examples: [
        { target: "Did you check out all of it?", phonetic: "/ˈdɪdʒə tʃeˈkaʊt ɔːləvɪt/", ar: "هل راجعت كل ذلك؟", noteAr: "دمج did you ووصل check out all of it" },
        { target: "I'll let you know as soon as I get in.", phonetic: "/aɪl ˈletʃə noʊ əz ˈsuːn əz aɪ ɡeˈɾɪn/", ar: "سأعلمك فور دخولي.", noteAr: "let you ← /letʃə/ و get in ← /ɡeɾɪn/" },
      ],
      mistakes: [
        { wrong: "التوقف بحمزات بين كل كلمة (pick - it - up)", right: "pick it up /pɪkɪɾʌp/", whyAr: "القطع المتكرر يجعل النطق آلياً ويصعّب الفهم على السمع الطبيعي." },
      ],
      quiz: [
        { promptAr: "كيف يُسمع التركيب would you في الحديث الطبيعي؟", options: ["/wʊd juː/", "/ˈwʊdʒə/", "/ˈwʊtʃə/", "/wʊl juː/"], answerIndex: 1, explanationAr: "اندماج d + y يُنتج الصوت /dʒ/." },
      ],
    },
    {
      id: "en-pron-c2-suffixes-tricky",
      level: "C2",
      categoryTagAr: "التركيبات المتقدمة",
      titleAr: "اللواحق المعقدة (-tion, -sion, -ough, -ture, -ous)",
      titleTarget: "Complex Suffixes & The -ough Mystery",
      summaryAr: "إتقان قراءة النهايات الأكاديمية الطويلة وتمييز القراءات الست للتركيب -ough.",
      formulas: [
        { labelAr: "نهايات ثابتة", pattern: "-tion → /ʃən/ | -sion (علّة) → /ʒən/ | -ture → /tʃər/" },
        { labelAr: "حالات -ough", pattern: "though /oʊ/ | through /uː/ | tough /ʌf/ | thought /ɔːt/" },
      ],
      explanationAr: [
        "اللاحقة (-tion) تنطق دائماً /ʃən/ (station, information)، بينما (-sion) تنطق /ʒən/ بعد صائت مثل (vision, decision) وتعود لـ /ʃən/ بعد ساكن مثل (mission).",
        "اللاحقة (-ture) تنطق /tʃər/ (future, nature, culture) وليس /tjuːr/ في الأمريكية.",
        "التركيب (-ough) له 6 أصوات تاريخية تحفظ كمجموعات: though (/oʊ/), through (/uː/), thought (/ɔːt/), tough/enough (/ʌf/), cough (/ɔːf/), drought (/aʊt/).",
      ],
      soundCards: [
        { grapheme: "-tion", ipa: "/ʃən/", arabicApprox: "شَن", sampleWord: "station", sampleMeaningAr: "محطة" },
        { grapheme: "-sion (V+)", ipa: "/ʒən/", arabicApprox: "جَن رخوة", sampleWord: "decision", sampleMeaningAr: "قرار" },
        { grapheme: "-ture", ipa: "/tʃər/", arabicApprox: "تشَر", sampleWord: "nature", sampleMeaningAr: "طبيعة" },
        { grapheme: "-ough", ipa: "/oʊ / uː / ʌf/", arabicApprox: "أو / أوو / أف", sampleWord: "through", sampleMeaningAr: "عبر" },
      ],
      examples: [
        { target: "Although the situation was tough, we made a decision.", phonetic: "/ɔːlˈðoʊ ðə sɪtʃuˈeɪʃən wəz tʌf wiː meɪd ə dɪˈsɪʒən/", ar: "رغم أن الوضع كان صعباً، اتخذنا قراراً.", noteAr: "دمج although و -tion و tough و -sion" },
      ],
      mistakes: [
        { wrong: "decision بصوت ش مثل station", right: "decision /dɪˈsɪʒən/", whyAr: "الـ s الواقعة بين صائتين في -sion تنطق /ʒ/." },
      ],
      quiz: [
        { promptAr: "ما النطق الصحيح لكلمة architecture في الأمريكية؟", options: ["/ˈɑːrkɪtektjʊr/", "/ˈɑːrkɪtektʃər/", "/ˈɑːrtʃɪtekʃər/", "/ˈɑːrkɪteksər/"], answerIndex: 1, explanationAr: "ch هنا /k/ و -ture تنطق /tʃər/." },
      ],
    },
    {
      id: "en-pron-c2-intonation-weakforms",
      level: "C2",
      categoryTagAr: "الإيقاع والتنغيم",
      titleAr: "الصيغ الضعيفة والتنغيم الدلالي (Weak Forms & Prosody)",
      titleTarget: "Weak Forms & Contrastive Intonation",
      summaryAr: "التمييز بين المعنى الصريح والضمني عبر تخفيف الأدوات ورفع النغمة على الكلمة المقصودة.",
      formulas: [
        { labelAr: "صيغ ضعيفة", pattern: "for→/fər/ | to→/tə/ | of→/əv/ | can→/kən/ | and→/ən/" },
        { labelAr: "نبرة التوكيد", pattern: "ارتفاع النغمة (Pitch Peak) على المعلومة الجديدة" },
      ],
      explanationAr: [
        "الكلمات الوظيفية (to, for, of, and, can, have, are) لا تأخذ نبرتها الكاملة إلا عند الوقف أو التضاد؛ في وسط الجملة تُختصر إلى /tə, fər, əv, ən, kən/.",
        "حركة النغمة تغيّر القصد الدلالي: الصعود في نهاية الجملة يطلب تأكيداً أو سؤال Yes/No، والهبوط يحسم الخبر وسؤال Wh-.",
        "توجيه النبر التبايني يحدد محور الجملة (I didn't say HE stole it ≠ I didn't say he STOLE it).",
      ],
      soundCards: [
        { grapheme: "can (ضعيفة)", ipa: "/kən/", arabicApprox: "كَن سريعة", sampleWord: "I can do it", sampleMeaningAr: "أستطيع فعلها", contrastWord: "can't /kænt/", contrastMeaningAr: "لا أستطيع" },
        { grapheme: "gonna / wanna", ipa: "/ˈɡʌnə / ˈwɑːnə/", arabicApprox: "اختصار شفهي", sampleWord: "going to", sampleMeaningAr: "سوف" },
      ],
      examples: [
        { target: "I'm going to have a cup of tea.", phonetic: "/aɪm ˈɡʌnə hæv ə kʌp ə tiː/", ar: "سأتناول كوباً من الشاي.", noteAr: "تخفيف of و going to" },
        { target: "You're coming, aren't you? (↘ vs ↗)", phonetic: "/jʊr ˈkʌmɪŋ ɑːrntʃuː/", ar: "أنت قادم، أليس كذلك؟", noteAr: "النغمة الهابطة تعني التوكيد والصاعدة تعني السؤال الحقيقي" },
      ],
      mistakes: [
        { wrong: "نطق can دائماً /kæn/ بقوة", right: "I can (/kən/) help", whyAr: "إبراز can كأنها منبورة يجعل المستمع يظنها أحياناً can't." },
      ],
      quiz: [
        { promptAr: "كيف نفرّق سريعاً بين I can go و I can't go في النطق الأمريكي؟", options: ["طول الصائت فقط", "can مخففة /kən/ بينما can't منبورة /kænt/ مع وقفة", "تغيير نطق go", "لا فرق"], answerIndex: 1, explanationAr: "النفي can't يحتفظ بنبر الصائت الكامل /æ/ بعكس الإثبات المخفف /kən/." },
      ],
    },
  ],
};
