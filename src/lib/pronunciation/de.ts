import type { LanguagePronunciationCurriculum } from "./types";

export const DE_PRONUNCIATION: LanguagePronunciationCurriculum = {
  lang: "de",
  nameAr: "الألمانية",
  nativeName: "Deutsch",
  flag: "🇩🇪",
  dir: "ltr",
  overviewAr:
    "منهج قواعد النطق الألماني (A1–C2): الحروف المركبة (sch, ch, tsch, sp, st)، الإمالات (ä, ö, ü)، تطويل الحركات بالـ h و ie، همزة البداية (Knacklaut)، وفقدان الجهر النهائي (Auslautverhärtung).",
  rules: [
    {
      id: "de-pron-a1-digraphs",
      level: "A1",
      categoryTagAr: "الحروف المركبة",
      titleAr: "الحروف المركبة الألمانية (sch, ch, tsch, st, sp, z)",
      titleTarget: "Deutsche Konsonantenverbindungen",
      summaryAr: "التركيب sch يعني شيناً دائماً، و sp/st في أول الكلمة تنقلب شيناً، وحرف z يعني تس.",
      formulas: [
        { labelAr: "الشين والـ تش", pattern: "sch → /ʃ/ (Schule) | tsch → /tʃ/ (Deutsch)" },
        { labelAr: "أول الكلمة", pattern: "sp- → /ʃp/ (Sport) | st- → /ʃt/ (Stadt)" },
        { labelAr: "الـ Z و CK", pattern: "z → /ts/ (Zeit) | ck → /k/ (Bäcker)" },
      ],
      explanationAr: [
        "الحروف الثلاثة (sch) تعطي صوت شين صريحة /ʃ/ في أي موقع، وعند إضافة (t) قبلها تصير (tsch) مثل كلمة (Deutsch).",
        "في بداية الكلمة أو بداية الجذر فقط، ينطق التركيبان (sp) و(st) كـ (شْب) و(شْت): (sprechen, Straße).",
        "حرف (z) في الألمانية ينطق دائماً /ts/ (تْس) وليس زاي؛ أما حرف (s) قبل صائت في بداية الكلمة فينطق /z/ (زاي) مثل (Sonne).",
      ],
      soundCards: [
        { grapheme: "sch", ipa: "/ʃ/", arabicApprox: "ش", sampleWord: "Schule", sampleMeaningAr: "مدرسة" },
        { grapheme: "st- / sp-", ipa: "/ʃt / ʃp/", arabicApprox: "شت / شب", sampleWord: "Stadt", sampleMeaningAr: "مدينة" },
        { grapheme: "z / tz", ipa: "/ts/", arabicApprox: "تس", sampleWord: "Zeit", sampleMeaningAr: "وقت" },
        { grapheme: "s + V", ipa: "/z/", arabicApprox: "ز", sampleWord: "Sonne", sampleMeaningAr: "شمس" },
      ],
      examples: [
        { target: "Die deutsche Schule ist in dieser Stadt.", phonetic: "/diː ˈdɔɪtʃə ˈʃuːlə ɪst ɪn ˈdiːzɐ ʃtat/", ar: "المدرسة الألمانية في هذه المدينة." },
      ],
      mistakes: [
        { wrong: "نطق Sport بالسين (سبورت)", right: "Sport /ʃpɔʁt/", whyAr: "sp و st في بداية الكلمة أو المقطع تبدأ بالشين." },
      ],
      quiz: [
        { promptAr: "كيف يُنطق حرف z في كلمة Zug (قطار)؟", options: ["/z/", "/ts/", "/ʒ/", "/s/"], answerIndex: 1, explanationAr: "z الألمانية تُلفظ دائماً /ts/." },
      ],
    },
    {
      id: "de-pron-a1-v-w-j",
      level: "A1",
      categoryTagAr: "تبدّل الحروف",
      titleAr: "الفرق الصارم بين (V / W / F / J) و(ß)",
      titleTarget: "Aussprache von V, W, J und ß",
      summaryAr: "الـ W في الألمانية تعادل V الإنجليزية، بينما V الأصلية تُلفظ فاءً، و J تعادل ياءً.",
      formulas: [
        { labelAr: "التبديل", pattern: "w → /v/ (Wasser) | v → /f/ (Vater) | j → /j/ (ja)" },
        { labelAr: "الحرف ß", pattern: "ß (Eszett) → /s/ مهمة بعد صائت طويل (Straße)" },
      ],
      explanationAr: [
        "لا تنطق (w) واواً إنجليزية أبداً، بل ضع الأسنان العليا على الشفة السفلى وقل /v/ مثل (Wasser, Wien, wir).",
        "حرف (v) في الكلمات الألمانية الأصيلة ينطق فاءً /f/ (Vater, vier, Vogel)، وفي الدخيلة ينطق /v/ (Vase).",
        "حرف (j) دائماً ياء (ja, Jahr, Juni)، وحرف (ß) سين صافية بعد مد طويل.",
      ],
      soundCards: [
        { grapheme: "w", ipa: "/v/", arabicApprox: "ف مهتزة", sampleWord: "Wasser", sampleMeaningAr: "ماء" },
        { grapheme: "v (أصلي)", ipa: "/f/", arabicApprox: "ف", sampleWord: "Vater", sampleMeaningAr: "أب" },
        { grapheme: "j", ipa: "/j/", arabicApprox: "ي", sampleWord: "Jahr", sampleMeaningAr: "سنة" },
        { grapheme: "ß", ipa: "/s/", arabicApprox: "س", sampleWord: "Straße", sampleMeaningAr: "شارع" },
      ],
      examples: [
        { target: "Mein Vater trinkt vier Gläser Wasser im Jahr.", phonetic: "/maɪn ˈfaːtɐ tʁɪŋkt fiːɐ ˈɡlɛːzɐ ˈvasɐ ɪm jaːɐ/", ar: "أبي يشرب أربعة أكواب ماء في السنة." },
      ],
      mistakes: [
        { wrong: "نطق wir بضم الشفتين كالواو", right: "wir /viːɐ/", whyAr: "w في الألمانية صوت شفوي أسناني /v/." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق كلمة Vogel (طائر)؟", options: ["/ˈvoːɡəl/", "/ˈfoːɡəl/", "/ˈdʒoːɡəl/", "/ˈwoːɡəl/"], answerIndex: 1, explanationAr: "v في الكلمات الألمانية الأصلية تُلفظ /f/." },
      ],
    },
    {
      id: "de-pron-a2-ich-ach",
      level: "A2",
      categoryTagAr: "حرف CH المزدوج",
      titleAr: "قاعدة CH الشهيرة: صوت القطة (Ich-Laut) مقابل الخاء (Ach-Laut)",
      titleTarget: "Ich-Laut /ç/ vs Ach-Laut /x/",
      summaryAr: "التركيب ch يتبدّل نطقه تماماً تبعاً للصائت الذي يسبقه.",
      formulas: [
        { labelAr: "خلفية (خاء)", pattern: "a, o, u, au + ch → /x/ (Buch, Nacht, doch, auch)" },
        { labelAr: "أمامية (همس حلقي)", pattern: "i, e, ä, ö, ü, ei, eu, l, r, n + ch → /ç/ (ich, recht, Milch)" },
      ],
      explanationAr: [
        "بعد الصوائت الخلفية الأربعة (a, o, u, au) ينطق التركيب (ch) خاءً قريبة جداً من الخاء العربية (Bach, kochen, Buch, Bauch).",
        "في باقي المواضع وبعد الحروف الساكنة (ich, sprechen, Mädchen, durch, Milch)، يُنطق (ch) بهمس رقيق في وسط سقف الفم /ç/ — انطق كلمة (هي) بهمس قوي لتحصل عليه بدقة.",
        "كما أن التركيب (ch) في أول الكلمة قد ينطق /k/ (Chor, Chaos) أو /ç/ (Chemie, China).",
      ],
      soundCards: [
        { grapheme: "a/o/u/au + ch", ipa: "/x/", arabicApprox: "خ", sampleWord: "Buch", sampleMeaningAr: "كتاب" },
        { grapheme: "i/e/ä/ö/ü + ch", ipa: "/ç/", arabicApprox: "ش-خ همسية رقيقة", sampleWord: "ich", sampleMeaningAr: "أنا" },
        { grapheme: "-ig (نهائي)", ipa: "/ɪç/", arabicApprox: "إيخ رقيقة", sampleWord: "richtig", sampleMeaningAr: "صحيح" },
      ],
      examples: [
        { target: "Ich möchte noch ein Buch über Chemie.", phonetic: "/ɪç ˈmœçtə nɔx aɪn buːx ˈyːbɐ çeˈmiː/", ar: "أريد كتاباً آخر عن الكيمياء." },
      ],
      mistakes: [
        { wrong: "نطق ich كـ إِخ أو إِش", right: "ich /ɪç/", whyAr: "الـ /ç/ بين الشين والخاء، واللسان مرتفع الوسط دون تفخيم." },
      ],
      quiz: [
        { promptAr: "أي كلمة تحتوي على صوت الخاء /x/؟", options: ["ich", "Milch", "Nacht", "Bücher"], answerIndex: 2, explanationAr: "لأن ch جاءت بعد حرف a في Nacht؛ بينما في Bücher جاءت بعد ü فتعود إلى /ç/." },
      ],
    },
    {
      id: "de-pron-a2-umlauts",
      level: "A2",
      categoryTagAr: "الإمالات والمركبات",
      titleAr: "الحروف الممالة (Ä, Ö, Ü) والصوائت المزدوجة (ei / ie / eu / äu)",
      titleTarget: "Umlaute (ä, ö, ü) & Diphthonge (ei, ie, eu)",
      summaryAr: "إتقان النطق الدقيق للـ ö و ü والتمييز الحاسم بين ei (/aɪ/) و ie (/iː/).",
      formulas: [
        { labelAr: "ie vs ei", pattern: "ie → /iː/ (تُمد الياء: Bier) | ei → /aɪ/ (آي: Wein)" },
        { labelAr: "eu / äu", pattern: "eu / äu → /ɔɪ/ (أُوي: neu, Häuser)" },
        { labelAr: "الأوملاوت", pattern: "ä → /ɛː/ | ö → /øː/ /œ/ | ü → /yː/ /ʏ/" },
      ],
      explanationAr: [
        "القاعدة الذهبية: يُنطق الحرف الثاني في (ie / ei) تقريباً: فـ (ie) تُقرأ كياء طويلة (Liebe, sie, vier)، أما (ei) فتُقرأ (آي) مثل (mein, eins, Zeit).",
        "لنطق (ü): ضم شفتيك للضمة ثم انطق كسرة طويلة (ي) دون تحريك الشفتين (für, Tür, über).",
        "لنطق (ö): ضم شفتيك للضمة ثم حاول قول (إيه) (schön, öffnen).",
      ],
      soundCards: [
        { grapheme: "ie", ipa: "/iː/", arabicApprox: "ي طويلة", sampleWord: "Liebe", sampleMeaningAr: "حب" },
        { grapheme: "ei", ipa: "/aɪ/", arabicApprox: "آي", sampleWord: "mein", sampleMeaningAr: "لي" },
        { grapheme: "eu / äu", ipa: "/ɔɪ/", arabicApprox: "أوي", sampleWord: "deutsch", sampleMeaningAr: "ألماني" },
        { grapheme: "ü", ipa: "/yː/", arabicApprox: "ضمة شفاه + ي", sampleWord: "Tür", sampleMeaningAr: "باب" },
      ],
      examples: [
        { target: "Vier neue Häuser für meine Familie.", phonetic: "/fiːɐ ˈnɔɪə ˈhɔɪzɐ fyːɐ ˈmaɪnə faˈmiːliə/", ar: "أربعة منازل جديدة لعائلتي." },
      ],
      mistakes: [
        { wrong: "عكس ie و ei في القراءة", right: "Wien /viːn/ vs Wein /vaɪn/", whyAr: "قلبها يقلب فيينا إلى نبيذ!" },
      ],
      quiz: [
        { promptAr: "ما النطق الصحيح لكلمة Freunde؟", options: ["/ˈfʁuːndə/", "/ˈfʁɔɪndə/", "/ˈfʁaɪndə/", "/ˈfʁiːndə/"], answerIndex: 1, explanationAr: "التركيب eu ينطق دائماً /ɔɪ/." },
      ],
    },
    {
      id: "de-pron-b1-vowel-length",
      level: "B1",
      categoryTagAr: "طول الصائت",
      titleAr: "الفرق بين الصائت الطويل والقصير وقاعدة التضعيف و H الصامتة",
      titleTarget: "Vokallänge: Dehnungs-h & Doppelkonsonanten",
      summaryAr: "طول الصائت يغيّر المعنى في الألمانية؛ الساكن المشدد يقصّر الصائت، و h تمدّه بصمت.",
      formulas: [
        { labelAr: "مد طويل", pattern: "V + h (Bahn) | VV (Staat) | V + ساكن مفرد (Weg)" },
        { labelAr: "صائت قصير", pattern: "V + ساكن مكرر (mm, nn, tt, ck, tz) → قَصْرٌ فوري (Mutter, Stadt)" },
      ],
      explanationAr: [
        "حرف (h) بعد صائت لا يُنطق إطلاقاً بل يمدّ الصائت الذي يسبقه (gehen, nehmen, Uhr, Jahr) — وهو ما يسمى Dehnungs-h.",
        "وجود ساكن مزدوج مثل (ss, tt, mm, ck) يعني فوراً أن الصائت الذي قبله قصير جداً وحاد.",
        "الفرق الصوتي: (Staat /ʃtaːt/ دولة) طويلة، و(Stadt /ʃtat/ مدينة) قصيرة!",
      ],
      soundCards: [
        { grapheme: "Vh (صامتة)", ipa: "/Vː/", arabicApprox: "مد طويل وحذف h", sampleWord: "Bahnhof", sampleMeaningAr: "محطة قطار" },
        { grapheme: "V + CC", ipa: "/V/", arabicApprox: "حركة قصيرة خاطفة", sampleWord: "Sonne", sampleMeaningAr: "شمس" },
      ],
      examples: [
        { target: "Wir fahren um acht Uhr zum Bahnhof.", phonetic: "/viːɐ ˈfaːʁən ʊm axt uːɐ tsum ˈbaːnhoːf/", ar: "نسافر الساعة الثامنة إلى محطة القطار." },
      ],
      mistakes: [
        { wrong: "نطق h في sehen أو fahren", right: "fahren /ˈfaːʁən/", whyAr: "الـ h بعد الصائت صامتة للمد فقط." },
      ],
      quiz: [
        { promptAr: "أيهما يحتوي على صائت طويل؟", options: ["Bett", "Mutter", "Boot", "Kopf"], answerIndex: 2, explanationAr: "تكرير الصائت oo في Boot يجعلها طويلة، بينما البقية متبوعة بساكنين فتقصر." },
      ],
    },
    {
      id: "de-pron-b1-final-devoicing",
      level: "B1",
      categoryTagAr: "قانون النهايات",
      titleAr: "تصلّب السواكن النهائية (Auslautverhärtung) والنهاية -ig",
      titleTarget: "Auslautverhärtung & die Endung -ig",
      summaryAr: "في نهاية الكلمة أو المقطع تنقلب (b, d, g) تلقائياً إلى (p, t, k).",
      formulas: [
        { labelAr: "فقدان الجهر", pattern: "-b → /p/ (lieb) | -d → /t/ (Hund) | -g → /k/ (Tag)" },
        { labelAr: "اللاحقة -ig", pattern: "-ig → /ɪç/ (König, wichtig) إلا قبل -lich أو صائت" },
      ],
      explanationAr: [
        "الألماني لا ينطق (b, d, g) مجهورة في آخر الكلمة: فتُقرأ (Hund) مثل /hʊnt/ و(Tag) مثل /taːk/ و(ab) مثل /ap/.",
        "وعندما يضاف حرف علّة للجمع يعود الجهر فوراً: (Hund /t/ ← Hunde /d/، Tag /k/ ← Tage /ɡ/).",
        "استثناء شهير: اللاحقة (-ig) في آخر الكلمة تنطق /ɪç/ مثل ich (wichtig, lustig, zwanzig).",
      ],
      soundCards: [
        { grapheme: "-d / -b / -g", ipa: "/t / p / k/", arabicApprox: "ت / ب مهمة / ك", sampleWord: "Hund", sampleMeaningAr: "كلب /hʊnt/", contrastWord: "Hunde", contrastMeaningAr: "كلاب /hʊndə/" },
        { grapheme: "-ig", ipa: "/ɪç/", arabicApprox: "إِخ رقيقة", sampleWord: "fertig", sampleMeaningAr: "جاهز" },
      ],
      examples: [
        { target: "Guten Tag, mein Freund ist zwanzig Jahre alt.", phonetic: "/ˈɡuːtn̩ taːk maɪn fʁɔɪnt ɪst ˈtsvantsɪç ˈjaːʁə alt/", ar: "طاب يومك، صديقي عمره عشرون عاماً." },
      ],
      mistakes: [
        { wrong: "ختم Tag بصوت جيم مصرية قوية", right: "Tag /taːk/", whyAr: "الـ g النهائية تهمس فتصير كافاً خالصة." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق نهاية كلمة Kind (طفل)؟", options: ["/d/", "/t/", "/ð/", "صامتة"], answerIndex: 1, explanationAr: "تنطبق قاعدة Auslautverhärtung فتصير /kɪnt/." },
      ],
    },
    {
      id: "de-pron-b2-glottal-stop",
      level: "B2",
      categoryTagAr: "الوقفة الحنجرية",
      titleAr: "همزة القطع الألمانية (Knacklaut / Glottal Stop)",
      titleTarget: "Der Knacklaut (/ʔ/) vor Vokalanlaut",
      summaryAr: "كل كلمة أو جذر ألماني يبدأ بصائت يُسبق بهمزة قطع صريحة، لا يُربط بما قبله.",
      formulas: [
        { labelAr: "الفصل بالهمزة", pattern: "#V أو بادئة + V → /ʔV/ (beachten = be-ʔachten)" },
      ],
      explanationAr: [
        "بعكس الفرنسية والإنجليزية اللتين تربطان الساكن بالصائت التالي، تحرص الألمانية على همزة قطع /ʔ/ واضحة قبل كل جذر يبدأ بحرف علّة.",
        "لذلك (eine alte Uhr) تنطق بهمزات فاصلة واضحة: /ˈaɪnə ˈʔaltə ˈʔuːɐ/، و(Theater) /teˈʔaːtɐ/.",
      ],
      soundCards: [
        { grapheme: "#V (صائت ابتدائي)", ipa: "/ʔ/", arabicApprox: "همزة قطع واضحة", sampleWord: "beantworten", sampleMeaningAr: "يجيب" },
      ],
      examples: [
        { target: "Er arbeitet an einem alten Projekt.", phonetic: "/eːɐ ˈʔaʁbaɪtət ʔan ˈʔaɪnəm ˈʔaltn̩ pʁoˈjɛkt/", ar: "يعمل على مشروع قديم." },
      ],
      mistakes: [
        { wrong: "وصل ver- مع antworten بدون فصل", right: "verantwortlich /fɛɐˈʔantvɔʁtlɪç/", whyAr: "غياب همزة القطع يخلط حدود البادئات والأفعال المركبة." },
      ],
      quiz: [
        { promptAr: "بماذا تختلف الألمانية عن الفرنسية عند التقاء ساكن بصائت؟", options: ["تدغم الصائتين", "تفصل الصائت الابتدائي بهمزة قطع واضحة", "تحذف الساكن", "لا فرق"], answerIndex: 1, explanationAr: "همزة القطع (Knacklaut) تحفظ حدود الكلمة والجذر." },
      ],
    },
    {
      id: "de-pron-b2-prefixes-stress",
      level: "B2",
      categoryTagAr: "نبر البادئات",
      titleAr: "النبر في الأفعال المنفصلة وغير المنفصلة ونهاية -er",
      titleTarget: "Betonung der Präfixe & Vokalisierung von R",
      summaryAr: "موضع النبر يحدد هل البادئة منفصلة أم متصلة، والـ R آخر المقطع تنقلب ألفاً خفيفة.",
      formulas: [
        { labelAr: "منفصلة (منبورة)", pattern: "ANrufen, AUFstehen, MITkommen (النبر على البادئة)" },
        { labelAr: "متصلة (غير منبورة)", pattern: "verSTEHEN, beKOMMEN, erKLÄREN (النبر على الجذر)" },
        { labelAr: "تليين -er", pattern: "-er نهائي → /ɐ/ (Vater /ˈfaːtɐ/, besser /ˈbɛsɐ/)" },
      ],
      explanationAr: [
        "البادئات المنفصلة (an-, auf-, aus-, ein-, mit-, vor-, zurück-) تحمل النبر الرئيسي دائماً؛ أما (be-, emp-, ent-, er-, ge-, ver-, zer-) فلا تُنبر أبداً.",
        "بل إن نفس البادئة قد تختلف معنىً بالنبر: (ÜMfahren يصدم/منفصل vs umFAHREN يلتف حول/متصل).",
        "النهاية (-er) مثل (Lehrer, Sommer, wir) تذوب راؤها إلى فتحة وسطى /ɐ/ غير مكررة.",
      ],
      soundCards: [
        { grapheme: "-er (نهاية)", ipa: "/ɐ/", arabicApprox: "فتحة مائلة بدون راء", sampleWord: "Lehrer", sampleMeaningAr: "معلم" },
        { grapheme: "ver- / be-", ipa: "غير منبورة", arabicApprox: "بلا تشديد — النبر على الجذر", sampleWord: "verstehen", sampleMeaningAr: "يفهم" },
      ],
      examples: [
        { target: "Mein Bruder muss früh aufstehen und alles erklären.", phonetic: "/maɪn ˈbʁuːdɐ mʊs fʁyː ˈaʊfʃteːən ʊnt ˈaləs ɛɐˈklɛːʁən/", ar: "أخي يجب أن يستيقظ باكراً ويشرح كل شيء." },
      ],
      mistakes: [
        { wrong: "نبر ver- في verstehen", right: "verSTEHEN /fɛɐˈʃteːən/", whyAr: "ver- بادئة غير منفصلة ولا تُنبر أبداً." },
      ],
      quiz: [
        { promptAr: "أي كلمة نبرها على المقطع الأول؟", options: ["verstehen", "bekommen", "ankommen", "erzählen"], answerIndex: 2, explanationAr: "an- بادئة منفصلة تأخذ النبر الرئيسي." },
      ],
    },
    {
      id: "de-pron-c1-clusters-pf-qu",
      level: "C1",
      categoryTagAr: "عناقيد السواكن",
      titleAr: "تجمعات السواكن الثقيلة (pf, qu, chs, ng, nk)",
      titleTarget: "Konsonantencluster (pf, qu, chs, ng/nk)",
      summaryAr: "نطق العناقيد الألمانية بدون إدخال حركات دخيلة بين الساكنين.",
      formulas: [
        { labelAr: "PF و QU", pattern: "pf → /pf/ (Pferd) | qu → /kv/ (Quelle)" },
        { labelAr: "CHS و NG", pattern: "chs → /ks/ (sechs) | ng → /ŋ/ (سقوط g في lang)" },
      ],
      explanationAr: [
        "لا تنطق (pf) كفاء منفردة ولا تضف حركة بينهما، بل اطبق الشفتين لـ p ثم افتحها فوراً على احتكاك f (Apfel, Kopf, Pferd).",
        "التركيب (qu) ينطق /kv/ وليس /kw/ كما في الإنجليزية (Qualität, bequem).",
        "في (chs) الأصلية ينطق التركيب /ks/ مثل (sechs, wachsen, Fuchs) ما لم تكن الـ s لاحقة إضافة!",
      ],
      soundCards: [
        { grapheme: "pf", ipa: "/pf/", arabicApprox: "ب-ف متلاصقتان", sampleWord: "Apfel", sampleMeaningAr: "تفاحة" },
        { grapheme: "qu", ipa: "/kv/", arabicApprox: "كف مهتزة", sampleWord: "Quelle", sampleMeaningAr: "مصدر" },
        { grapheme: "chs", ipa: "/ks/", arabicApprox: "كس", sampleWord: "sechs", sampleMeaningAr: "ستة" },
      ],
      examples: [
        { target: "Sechs Pferde springen über die Quelle.", phonetic: "/zɛks ˈpfeːɐdə ˈʃpʁɪŋən ˈyːbɐ diː ˈkvɛlə/", ar: "ستة أحصنة تقفز فوق النبع." },
      ],
      mistakes: [
        { wrong: "إظهار g بعد ng مثل fing-ger", right: "Finger /ˈfɪŋɐ/", whyAr: "في الألمانية ng صوت أنفي واحد /ŋ/ بلا /ɡ/ صريحة." },
      ],
      quiz: [
        { promptAr: "كيف يُنطق الحرفان qu في كلمة Qualität؟", options: ["/kw/", "/kv/", "/k/", "/tʃ/"], answerIndex: 1, explanationAr: "u بعد q في الألمانية تتحول لصوت /v/." },
      ],
    },
    {
      id: "de-pron-c1-syllabic-nasals",
      level: "C1",
      categoryTagAr: "الاختصار المقطعي",
      titleAr: "النون والميم المقطعيتان وإدغام نهاية (-en / -em)",
      titleTarget: "Silbische Nasale & Assimilation bei -en",
      summaryAr: "تسقط (e) في (-en) ويحتفظ النون بوظيفة المقطع مع تكيّفه لمخرج الساكن السابق.",
      formulas: [
        { labelAr: "سقوط e في -en", pattern: "leben → /ˈleːbm̩/ | sagen → /ˈzaːɡŋ̩/ | machen → /ˈmaxn̩/" },
      ],
      explanationAr: [
        "في الحديث الألماني الطبيعي لا يُنطق (haben) كـ ha-ben بوضوح، بل تسقط الـ e وتتحول النون بعد الباء إلى ميم مقطعيا /ˈhaːbm̩/!",
        "وبعد (k/g) تتحول النون إلى أنفية خلفية /ŋ̩/ مثل (trinken → /ˈtʁɪŋkŋ̩/).",
      ],
      soundCards: [
        { grapheme: "-ben / -pen", ipa: "/bm̩ / pm̩/", arabicApprox: "بْم / بْم مهمة", sampleWord: "haben", sampleMeaningAr: "يملك" },
        { grapheme: "-gen / -ken", ipa: "/ɡŋ̩ / kŋ̩/", arabicApprox: "غنغ / كنغ", sampleWord: "sagen", sampleMeaningAr: "يقول" },
      ],
      examples: [
        { target: "Wir haben heute viel zu machen und zu sagen.", phonetic: "/viːɐ ˈhaːbm̩ ˈhɔɪtə fiːl tsuː ˈmaxn̩ ʊnt tsuː ˈzaːɡŋ̩/", ar: "لدينا الكثير لنفعله ونقوله اليوم." },
      ],
      mistakes: [
        { wrong: "إبراز الفتحة e في كل نهايات -en", right: "essen /ˈʔɛsn̩/", whyAr: "تحوّل النهاية لساكن مقطعي هو سمة الألمانية السليمة." },
      ],
      quiz: [
        { promptAr: "إلى ماذا تنقلب نون -en غالباً في الحديث السريع لكلمة geben؟", options: ["/n/", "/m̩/", "/l/", "تسقط تماماً"], answerIndex: 1, explanationAr: "التقاء b الشفوية مع n يحوّلها لميم /ˈɡeːbm̩/." },
      ],
    },
    {
      id: "de-pron-c2-loanwords-french-latin",
      level: "C2",
      categoryTagAr: "الكلمات الدخيلة",
      titleAr: "الكلمات الفرنسية واللاتينية والأكاديمية (-tion, -eur, g/j)",
      titleTarget: "Fremdwörter im Deutschen (Nation, Ingenieur, Garage)",
      summaryAr: "تحتفظ الكلمات الأكاديمية والدخيلة بنطقها الفرنسي أو اللاتيني مع نبر ألماني محدد.",
      formulas: [
        { labelAr: "نهايات أكاديمية", pattern: "-tion → /ˈtsjoːn/ (Nation) | -age → /ˈaːʒə/ (Garage)" },
        { labelAr: "الفرنسية المدمجة", pattern: "-eur → /ˈøːɐ/ (Ingenieur) | Ch- → /ʃ/ (Chef, Chance)" },
      ],
      explanationAr: [
        "الكلمات المنتهية بـ (-tion) تنطق /ˈtsjoːn/ وليس شين مثل الإنجليزية: (Information /ɪnfɔʁmaˈtsjoːn/).",
        "حرف (g) في (-age) وفي كلمات مثل (Ingenieur, Regie) ينطق جيماً فرنسية رخوة /ʒ/.",
        "النبر في الكلمات المنتهية بـ (-ieren, -tion, -tät, -ie) يقع على المقطع الأخير أو اللاحقة نفسها.",
      ],
      soundCards: [
        { grapheme: "-tion", ipa: "/ˈtsjoːn/", arabicApprox: "تسيون", sampleWord: "Information", sampleMeaningAr: "معلومة" },
        { grapheme: "-age", ipa: "/ˈaːʒə/", arabicApprox: "آجَه رخوة", sampleWord: "Garage", sampleMeaningAr: "مرآب" },
      ],
      examples: [
        { target: "Der Ingenieur prüft die Information in der Garage.", phonetic: "/deːɐ ɪnʒeˈnjøːɐ pʁyːft diː ɪnfɔʁmaˈtsjoːn ɪn deːɐ ɡaˈʁaːʒə/", ar: "المهندس يفحص المعلومة في المرآب." },
      ],
      mistakes: [
        { wrong: "نطق Information مثل الإنجليزية", right: "/ɪnfɔʁmaˈtsjoːn/", whyAr: "الألمانية تستخدم /ts/ في اللواحق اللاتينية -tion." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق -tion في كلمة Station بالألمانية؟", options: ["/ʃən/", "/ˈtsjoːn/", "/tiːɔn/", "/ʒən/"], answerIndex: 1, explanationAr: "تأخذ صوت /tsjoːn/ والنبر عليها." },
      ],
    },
    {
      id: "de-pron-c2-intonation-focus",
      level: "C2",
      categoryTagAr: "إيقاع الجملة",
      titleAr: "تنغيم الجملة المتعددة الفواصل والتركيز على أدوات التأكيد",
      titleTarget: "Satzmelodie, Modalpartikeln & Fokusakzent",
      summaryAr: "الارتفاع اللطيف عند الفواصل قبل الفعل النهائي وضبط نبرة الجسيمات الشعورية (doch, mal, ja).",
      formulas: [
        { labelAr: "جملة ثانوية", pattern: "ارتفاع عند الفاصلة (↗) ← هبوط حاسم على الفعل النهائي (↘)" },
        { labelAr: "doch المنبورة", pattern: "doch منبورة = بل بلى (تحدٍّ) vs doch مخففة = تلطيف" },
      ],
      explanationAr: [
        "في الألمانية، تنفصل أجزاء الفعل أو يرحل الفعل لآخر الجملة، لذا تبقي النغمة معلّقة صاعدة قليلاً قبل الفاصلة حتى يصل الفعل الأخير ويهبط الصوت.",
        "تحديد معنى جسيمات مثل (doch, schon, ja) يعتمد مباشرة على نبرتها: قول 'Das ist DOCH wahr' يرفض النفي، بينما غير المنبورة تليّن الكلام.",
      ],
      soundCards: [
        { grapheme: "doch (منبورة)", ipa: "ˈdɔx", arabicApprox: "نبرة حاسمة", sampleWord: "Doch!", sampleMeaningAr: "بلى!" },
      ],
      examples: [
        { target: "Wenn du willst ↗, können wir das doch machen ↘.", phonetic: "/vɛn duː vɪlst ˈkœnən viːɐ das dɔx ˈmaxn̩/", ar: "إذا أردت، يمكننا فعل ذلك بكل تأكيد." },
      ],
      mistakes: [
        { wrong: "إسقاط النغمة منتصف الجملة قبل وصول الفعل النهائي", right: "تعليق النغمة حتى ختام القوس النحوي", whyAr: "يحتاج المستمع الألماني لإشارة نغمية بأن الفعل لم يأتِ بعد." },
      ],
      quiz: [
        { promptAr: "متى تعني doch الرد بـ (بلى!) لإبطال جملة منفية؟", options: ["عندما تُهمس بسرعة", "عندما تحمل نبرة قوية واضحة", "فقط في الأسئلة", "لا يتغير معناها بالنبر"], answerIndex: 1, explanationAr: "النبرة القوية تحول doch من أداة تلطيف لأداة إثبات عكسي." },
      ],
    },
  ],
};
