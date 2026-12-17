import type { LanguagePronunciationCurriculum } from "./types";

export const FR_PRONUNCIATION: LanguagePronunciationCurriculum = {
  lang: "fr",
  nameAr: "الفرنسية",
  nativeName: "Français",
  flag: "🇫🇷",
  dir: "ltr",
  overviewAr:
    "دليل النطق الفرنسي المتكامل (A1–C2): الحروف المركبة (ch, gn, ph, ill)، الصوائت المركبة (ou, au, eau, oi, ai)، الصوائت الأنفية، الحروف الصامتة النهائية، والربط الصوتي (Liaison & Enchaînement).",
  rules: [
    {
      id: "fr-pron-a1-digraphs",
      level: "A1",
      categoryTagAr: "الحروف المركبة",
      titleAr: "الحروف الصامتة المركبة (ch, ph, qu, gn, ill)",
      titleTarget: "Les digrammes consonantiques",
      summaryAr: "الفرنسية تستعمل حرفين لتصوير الشين والفاء والكاف والني المليّنة.",
      formulas: [
        { labelAr: "الشين والفاء", pattern: "ch → /ʃ/ (chat) | ph → /f/ (photo)" },
        { labelAr: "الكاف", pattern: "qu → /k/ (qui — u صامتة) | gu+e/i → /ɡ/" },
        { labelAr: "النون المليّنة", pattern: "gn → /ɲ/ (montagne)" },
      ],
      explanationAr: [
        "التركيب (ch) في الفرنسية ينطق شيناً خالصة /ʃ/ وليس (تش) مثل الإنجليزية!",
        "الحرفان (qu) ينطقان كافاً فقط و(u) بعدهما صامتة تماماً (qui = /ki/, quatre = /katʁ/).",
        "التركيب (gn) يمزج النون والياء معاً في صوت واحد (montagne, champagne).",
      ],
      soundCards: [
        { grapheme: "ch", ipa: "/ʃ/", arabicApprox: "ش صافية", sampleWord: "chat", sampleMeaningAr: "قط" },
        { grapheme: "qu", ipa: "/k/", arabicApprox: "ك", sampleWord: "qui", sampleMeaningAr: "مَن" },
        { grapheme: "gn", ipa: "/ɲ/", arabicApprox: "نيَ", sampleWord: "montagne", sampleMeaningAr: "جبل" },
        { grapheme: "ill (V+)", ipa: "/j/", arabicApprox: "ي خفيفة", sampleWord: "fille", sampleMeaningAr: "بنت" },
      ],
      examples: [
        { target: "Le chat cherche la photo dans la montagne.", phonetic: "/lə ʃa ʃɛʁʃ la foto dɑ̃ la mɔ̃taɲ/", ar: "القط يبحث عن الصورة في الجبل." },
      ],
      mistakes: [
        { wrong: "نطق ch كـ تش (تشا)", right: "chat /ʃa/", whyAr: "الفرنسية تخلو من /tʃ/ في كلمات ch الأصيلة." },
        { wrong: "نطق الـ u في qui", right: "qui /ki/", whyAr: "u بعد q صامتة دوماً في الفرنسية." },
      ],
      quiz: [
        { promptAr: "كيف يُنطق الحرفان ch في كلمة chocolat؟", options: ["/tʃ/", "/ʃ/", "/k/", "/ʒ/"], answerIndex: 1, explanationAr: "ينطق شيناً خالصة /ʃɔkɔla/." },
        { promptAr: "ما نطق qu في كلمة question؟", options: ["/kw/", "/k/", "/ɡ/", "/tʃ/"], answerIndex: 1, explanationAr: "u صامتة بعد q فتُقرأ كافاً صريحة /k/." },
      ],
    },
    {
      id: "fr-pron-a1-vowel-teams",
      level: "A1",
      categoryTagAr: "تراكيب الصوائت",
      titleAr: "الصوائت المركبة الأساسية (ou, au/eau, oi, ai/ei)",
      titleTarget: "Les voyelles composées (ou, eau, oi, ai)",
      summaryAr: "مجموعات صوائت فرنسية تنطق كل منها كصوت واحد ثابت وسهل الحفظ.",
      formulas: [
        { labelAr: "الضم", pattern: "ou → /u/ (nous) | au / eau → /o/ (eau, chaud)" },
        { labelAr: "الفتح والواو", pattern: "oi → /wa/ (moi, soir) | ai / ei → /ɛ/ أو /e/" },
        { labelAr: "الضم المدوّر", pattern: "u → /y/ (tu — أضم الشفتين وأنا أنطق ي)" },
      ],
      explanationAr: [
        "المجموعة (eau) الثلاثية تنطق كلها ببساطة /o/ صافية (eau = /o/, beau = /bo/).",
        "التركيب (oi) يُنطق دائماً /wa/ (وا): (moi, toi, trois, soirée).",
        "فرّق تماماً بين (ou /u/) وهي ضمة خالصة كالعربية (vous)، وبين (u /y/) بتدوير الشفتين ومحاولة قول (ي) (tu).",
      ],
      soundCards: [
        { grapheme: "ou", ipa: "/u/", arabicApprox: "و عادية", sampleWord: "vous", sampleMeaningAr: "أنتم", contrastWord: "vu", contrastMeaningAr: "مرئي /y/" },
        { grapheme: "au / eau", ipa: "/o/", arabicApprox: "أو مدورة", sampleWord: "beaucoup", sampleMeaningAr: "كثيراً" },
        { grapheme: "oi", ipa: "/wa/", arabicApprox: "وا", sampleWord: "trois", sampleMeaningAr: "ثلاثة" },
        { grapheme: "ai / ei", ipa: "/ɛ/", arabicApprox: "إي مفتوحة", sampleWord: "maison", sampleMeaningAr: "منزل" },
      ],
      examples: [
        { target: "Bonsoir, tu veux beaucoup d'eau ?", phonetic: "/bɔ̃swaʁ ty vø boku do/", ar: "مساء الخير، هل تريد الكثير من الماء؟" },
      ],
      mistakes: [
        { wrong: "نطق moi مثل موي", right: "moi /mwa/", whyAr: "التركيب oi ينطق دائماً وا (/wa/)." },
      ],
      quiz: [
        { promptAr: "ما نطق الكلمة eau (ماء)؟", options: ["/e-a-u/", "/o/", "/wa/", "/ju/"], answerIndex: 1, explanationAr: "تراكيب au و eau تُقرأ /o/ واحدة." },
      ],
    },
    {
      id: "fr-pron-a2-nasal-vowels",
      level: "A2",
      categoryTagAr: "الصوائت الأنفية",
      titleAr: "الصوائت الأنفية (an/en, in/ain, on, un)",
      titleTarget: "Les voyelles nasales",
      summaryAr: "عند انتهاء المقطع بـ n أو m، يخرج الصائت من الأنف وتسقط النون الصريحة.",
      formulas: [
        { labelAr: "الفتح الأنفي", pattern: "an / am / en / em → /ɑ̃/ (enfant, temps)" },
        { labelAr: "الضم الأنفي", pattern: "on / om → /ɔ̃/ (bon, nom)" },
        { labelAr: "الكسر الأنفي", pattern: "in / im / ain / ein / ien → /ɛ̃/ (matin, pain, bien)" },
      ],
      explanationAr: [
        "إذا تلا (n/m) صائتٌ آخر أو تكررت (nn/mm) يبطل النطق الأنفي ونلفظ النون عادية: (bon /bɔ̃/ مقابل bonne /bɔn/).",
        "لا تنطق نوناً بلسانك في آخر (bonjour) بل اجعل الضمة تهتز عبر الأنف فقط.",
      ],
      soundCards: [
        { grapheme: "an / en", ipa: "/ɑ̃/", arabicApprox: "آ أنفية بلا نون", sampleWord: "enfant", sampleMeaningAr: "طفل" },
        { grapheme: "on / om", ipa: "/ɔ̃/", arabicApprox: "أو أنفية", sampleWord: "bonjour", sampleMeaningAr: "صباح الخير", contrastWord: "bonne", contrastMeaningAr: "جيدة /bɔn/" },
        { grapheme: "in / ain", ipa: "/ɛ̃/", arabicApprox: "أَن ممالة أنفية", sampleWord: "pain", sampleMeaningAr: "خبز" },
      ],
      examples: [
        { target: "Un bon matin dans le jardin.", phonetic: "/œ̃ bɔ̃ matɛ̃ dɑ̃ lə ʒaʁdɛ̃/", ar: "صباح جميل في الحديقة." },
      ],
      mistakes: [
        { wrong: "نطق نون صريحة في bon", right: "bon /bɔ̃/", whyAr: "اللسان لا يلمس اللثة في الصائت الأنفي." },
      ],
      quiz: [
        { promptAr: "في أي كلمة تُنطق النون صريحة غير أنفية؟", options: ["matin", "pain", "bonne", "maison"], answerIndex: 2, explanationAr: "تكرير n في bonne يلغي الغنّة الأنفية وتُنطق النون واضحة." },
      ],
    },
    {
      id: "fr-pron-a2-silent-finals",
      level: "A2",
      categoryTagAr: "الحروف الصامتة",
      titleAr: "الحروف الصامتة في آخر الكلمة وقاعدة (CaReFuL)",
      titleTarget: "Les consonnes finales muettes",
      summaryAr: "معظم السواكن في نهاية الكلمة الفرنسية صامتة باستثناء الحروف (c, r, f, l) غالباً.",
      formulas: [
        { labelAr: "صامت غالباً", pattern: "-s, -t, -d, -p, -x, -z, -e, -ent (فعل)" },
        { labelAr: "ملفوظ غالباً", pattern: "C, R, F, L (sac, mer, chef, hôtel)" },
      ],
      explanationAr: [
        "حروف (-s, -t, -d, -p, -x, -z) في آخر الكلمة الفرنسية لا تُنطق (chat, grand, trois, beaucoup).",
        "أما حروف كلمة (CaReFuL) فغالباً تُسمع (parc, amour, actif, sel) — لكن انتبه أن (-er) في آخر المصادر (parler) يُنطق /e/ والراء صامتة!",
        "علامة جمع الفعل (-ent) في مثل (ils parlent) صامتة تماماً!",
      ],
      soundCards: [
        { grapheme: "-t/-s/-d", ipa: "Ø", arabicApprox: "صامتة في الوقف", sampleWord: "petit", sampleMeaningAr: "صغير /pəti/", contrastWord: "petite", contrastMeaningAr: "صغيرة /pətit/" },
        { grapheme: "-er (مصدر)", ipa: "/e/", arabicApprox: "إي (ر صامتة)", sampleWord: "parler", sampleMeaningAr: "يتكلم" },
        { grapheme: "-ent (فعل)", ipa: "Ø", arabicApprox: "صامتة تماماً", sampleWord: "ils parlent", sampleMeaningAr: "هم يتكلمون" },
      ],
      examples: [
        { target: "Les chats mangent beaucoup de fruits.", phonetic: "/le ʃa mɑ̃ʒ boku də fʁɥi/", ar: "القطط تأكل كثيراً من الفواكه." },
      ],
      mistakes: [
        { wrong: "نطق -ent في ils mangent", right: "ils mangent /il mɑ̃ʒ/", whyAr: "النهاية -ent في أفعال الجمع صامتة كلياً." },
      ],
      quiz: [
        { promptAr: "ما النطق الصحيح لجملة ils aiment؟", options: ["/ilz‿ɛmɑ̃/", "/ilz‿ɛm/", "/il‿ɛmɛnt/", "/ilz‿ɛmə/"], answerIndex: 1, explanationAr: "الـ s تُربط بـ aiment و -ent تسقط كلياً." },
      ],
    },
    {
      id: "fr-pron-b1-accents-c-g",
      level: "B1",
      categoryTagAr: "النبرات وتلين الحرف",
      titleAr: "تأثير النبرات (é / è / ê) والـ Ç السيديلا وتغير (C / G / S)",
      titleTarget: "Accents, Cédille (ç) & S/C/G Rules",
      summaryAr: "الحركات فوق الحروف تغيّر جرس الصوت، وتُليّن الـ ç و s بين صائتين.",
      formulas: [
        { labelAr: "حركات E", pattern: "é→/e/ مغلقة | è / ê→/ɛ/ مفتوحة | e ساكناً→/ə/ أو صامتة" },
        { labelAr: "S بين صائتين", pattern: "V + s + V → /z/ (maison) | ss → /s/ (poisson)" },
      ],
      explanationAr: [
        "النبرة الحادة (é) مغلقة حادة (café)، أما (è / ê) فمفتوحة متسعة (père, fenêtre).",
        "العلامة (ç) تُنطق دائماً /s/ حتى قبل (a, o, u) مثل (garçon, français).",
        "حرف (s) واحد بين صائتين يتحول إلى زاي /z/ (poison سم)، أما (ss) فتبقى سيناً /s/ (poisson سمك).",
      ],
      soundCards: [
        { grapheme: "é vs è", ipa: "/e/ vs /ɛ/", arabicApprox: "مغلقة مقابل مفتوحة", sampleWord: "été", sampleMeaningAr: "صيف" },
        { grapheme: "ç", ipa: "/s/", arabicApprox: "س", sampleWord: "français", sampleMeaningAr: "فرنسي" },
        { grapheme: "V+s+V", ipa: "/z/", arabicApprox: "ز", sampleWord: "maison", sampleMeaningAr: "منزل" },
      ],
      examples: [
        { target: "Le garçon français aime le poisson.", phonetic: "/lə ɡaʁsɔ̃ fʁɑ̃sɛ ɛm lə pwasɔ̃/", ar: "الفتى الفرنسي يحب السمك." },
      ],
      mistakes: [
        { wrong: "نطق s في maison كالسين", right: "maison /mɛzɔ̃/", whyAr: "الـ s المفردة بين صائتين دائماً /z/." },
      ],
      quiz: [
        { promptAr: "ما الفرق النطقي بين poison و poisson؟", options: ["لا فرق", "الأولى بـ /z/ والثانية بـ /s/", "الأولى أنفية", "الثانية بـ /z/"], answerIndex: 1, explanationAr: "s المفردة بين صائتين تُلفظ زاي /z/." },
      ],
    },
    {
      id: "fr-pron-b1-eu-oeu-ui",
      level: "B1",
      categoryTagAr: "صوائت مدوّرة",
      titleAr: "التمييز الدقيق بين (eu / œu / u / ui)",
      titleTarget: "Voyelles arrondies antérieures (eu, œu, ui)",
      summaryAr: "أصوات أمامية تُنطق بتدوير الشفتين كالضمة مع إمالة اللسان نحو الأمام.",
      formulas: [
        { labelAr: "مغلق مقابل مفتوح", pattern: "eu مغلقة → /ø/ (deux) | مفتوحة قبل ساكن → /œ/ (heure, sœur)" },
        { labelAr: "التركيب ui", pattern: "ui → /ɥi/ (nuit, huit, lui — انزلاق سريع من u إلى i)" },
      ],
      explanationAr: [
        "إذا انتهى المقطع بـ (eu) مثل (deux, bleu, je veux) فإنها مغلقة /ø/؛ وإذا تلاها ساكن منطوق مثل (heure, fleur, cœur) انفتحت إلى /œ/.",
        "التركيب (ui) في (nuit, cuisine, pluie) يبدأ بضم الشفتين ثم ينفلت فوراً لكسر صريح /ɥi/.",
      ],
      soundCards: [
        { grapheme: "eu (نهائي)", ipa: "/ø/", arabicApprox: "ضمة أمامية مغلقة", sampleWord: "deux", sampleMeaningAr: "اثنان" },
        { grapheme: "eu/œu + ساكن", ipa: "/œ/", arabicApprox: "ضمة أمامية مفتوحة", sampleWord: "sœur", sampleMeaningAr: "أخت" },
        { grapheme: "ui", ipa: "/ɥi/", arabicApprox: "وِي مشدودة", sampleWord: "nuit", sampleMeaningAr: "ليل" },
      ],
      examples: [
        { target: "Deux sœurs arrivent à huit heures de la nuit.", phonetic: "/dø sœʁ aʁiv a ɥit‿œʁ də la nɥi/", ar: "تصل أختان عند الثامنة ليلاً." },
      ],
      mistakes: [
        { wrong: "فصل ui إلى مقطعين (nu-i)", right: "nuit /nɥi/", whyAr: "الصوت /ɥi/ سريع متصل في مقطع واحد." },
      ],
      quiz: [
        { promptAr: "كيف ننطق كلمة bleu؟", options: ["/blɛ/", "/blø/", "/blu/", "/blwa/"], answerIndex: 1, explanationAr: "الـ eu في نهاية المقطع المفتوح تأتي مغلقة /ø/." },
      ],
    },
    {
      id: "fr-pron-b2-french-r",
      level: "B2",
      categoryTagAr: "الراء والانسياب",
      titleAr: "الراء الفرنسية الخلفية /ʁ/ والإيقاع المقطعي المتزن",
      titleTarget: "Le R uvulaire et le rythme syllabique",
      summaryAr: "الراء الفرنسية لهوية تشبه الغين اللطيفة، وكل مقاطع الجملة تتساوى زمناً تقريباً.",
      formulas: [
        { labelAr: "مخرج R", pattern: "r → /ʁ/ (من أقصى الحلق قرب مخرج الغين دون غلظة الخاء)" },
        { labelAr: "النبر الفرنسي", pattern: "النبر يقع دائماً على آخر مقطع في المجموعة النطقية" },
      ],
      explanationAr: [
        "بعكس الإنجليزية والعربية التي تنبر كلمات فردية، تنطق الفرنسية كل المقاطع بتوازن زمني متقارب، وترفع الطول قليلاً عند نهاية العبارة فقط.",
        "الراء المسبوقة بساكن مهموس (très, trois, prix) تخف حدتها وتميل للهمس /ʁ̥/ مما يجعل نطقها أنعم وأسهل.",
      ],
      soundCards: [
        { grapheme: "r / rr", ipa: "/ʁ/", arabicApprox: "غ خفيفة ناعمة", sampleWord: "rue", sampleMeaningAr: "شارع" },
        { grapheme: "tr / pr / cr", ipa: "/tʁ̥/", arabicApprox: "غ مهموسة سريعة", sampleWord: "très", sampleMeaningAr: "جداً" },
      ],
      examples: [
        { target: "Il fait très froid dans cette rue.", phonetic: "/il fɛ tʁɛ fʁwa dɑ̃ sɛt ʁy/", ar: "الجو بارد جداً في هذا الشارع." },
      ],
      mistakes: [
        { wrong: "تحويل R إلى خاء خشنة", right: "rue /ʁy/", whyAr: "اجعل الممر في اللهاة رقيقاً وليناً بلا حشرجة." },
      ],
      quiz: [
        { promptAr: "أين يقع النبر الأساسي في العبارة الفرنسية؟", options: ["على أول مقطع في كل كلمة", "على المقطع الأخير من المجموعة النطقية", "بالتناوب", "على حروف الجر"], answerIndex: 1, explanationAr: "الفرنسية ذات نبر ثابت على نهاية العبارة (groupe rythmique)." },
      ],
    },
    {
      id: "fr-pron-b2-liaison",
      level: "B2",
      categoryTagAr: "الربط الصوتي",
      titleAr: "الربط الإلزامي والممنوع (La Liaison)",
      titleTarget: "Liaison obligatoire, interdite et changements",
      summaryAr: "الساكن الصامت آخر الكلمة يبعث للحياة أمام صائت تالٍ وفق قواعد مضبوطة.",
      formulas: [
        { labelAr: "تحولات الربط", pattern: "-s/-x → /z/ | -d → /t/ | -f → /v/ | -n → /n/" },
        { labelAr: "ربط ممنوع", pattern: "بعد et (et_il ❌) وقبل h aspiré (les _ héros ❌)" },
      ],
      explanationAr: [
        "الربط إلزامي بين المحدد والاسم (les‿enfants = /lezɑ̃fɑ̃/) وبين الضمير والفعل (nous‿avons = /nuzavɔ̃/) وبين (très/en/dans + كلمة تالية).",
        "انتبه: الحرف d في الربط يتحول إلى /t/ (un grand‿ami = /œ̃ ɡʁɑ̃tami/) و s/x إلى /z/.",
        "يمنع الربط نهائياً بعد حرف العطف (et) وقبل الـ h الموقوفة (les halles, les haricots).",
      ],
      soundCards: [
        { grapheme: "-s + V", ipa: "/z/", arabicApprox: "ز وصل", sampleWord: "les amis", sampleMeaningAr: "الأصدقاء /lezami/" },
        { grapheme: "-d + V", ipa: "/t/", arabicApprox: "ت وصل", sampleWord: "grand homme", sampleMeaningAr: "رجل عظيم /ɡʁɑ̃tɔm/" },
        { grapheme: "et + V", ipa: "ممنوع", arabicApprox: "بلا ربط", sampleWord: "et alors", sampleMeaningAr: "ثم ماذا /e alɔʁ/" },
      ],
      examples: [
        { target: "Nous avons deux grands amis et un chat.", phonetic: "/nuzavɔ̃ dø ɡʁɑ̃zami e œ̃ ʃa/", ar: "لدينا صديقان كبيران وقط." },
      ],
      mistakes: [
        { wrong: "ربط الـ t في et (et‿un = etun)", right: "et un /e œ̃/", whyAr: "الربط بعد et خطأ نطقي شهير ممنوع تماماً." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق عبارة grand arbre عند الربط؟", options: ["/ɡʁɑ̃darbʁ/", "/ɡʁɑ̃tarbʁ/", "/ɡʁɑ̃arbʁ/", "/ɡʁɑ̃zarbʁ/"], answerIndex: 1, explanationAr: "تنقلب الـ d إلى /t/ في الربط الإلزامي." },
      ],
    },
    {
      id: "fr-pron-c1-e-muet",
      level: "C1",
      categoryTagAr: "حذف الحركات",
      titleAr: "سقوط E الوسطية وقانون السواكن الثلاثة (E Caduc)",
      titleTarget: "Chute du E caduc & Loi des trois consonnes",
      summaryAr: "الفرنسي المحترف يسقط (e) الصامتة في الحديث المتصل إلا إذا أدى سقوطها لتتابع ثلاثة سواكن.",
      formulas: [
        { labelAr: "حذف طبيعي", pattern: "je ne sais pas → j'sais pas /ʒənsɛpa/ → /ʃɛpa/" },
        { labelAr: "الإبقاء الإلزامي", pattern: "سواكن أكثر من اثنين ← نبقي /ə/ (un appartement)" },
      ],
      explanationAr: [
        "تحذف (e) في وسط الكلمة والجملة لتخفيف الإيقاع: (samedi → sam'di, médecin → méd'cin, je te le dis → j'te l'dis).",
        "نحتفظ بها إذا اجتمع بسبب حذفها 3 سواكن ثقيلة مثل (mercredi /mɛʁkʁədi/).",
      ],
      soundCards: [
        { grapheme: "e وسطية", ipa: "Ø / /ə/", arabicApprox: "تُحذف للتسريع", sampleWord: "samedi", sampleMeaningAr: "السبت /samdi/" },
      ],
      examples: [
        { target: "Je ne peux pas venir samedi matin.", phonetic: "/ʒən pø pa vniʁ samdi matɛ̃/", ar: "لا أستطيع المجيء صباح السبت." },
      ],
      mistakes: [
        { wrong: "إظهار كل e في حديث سريع", right: "petit café /pti kafe/", whyAr: "إسقاط e الخفيفة يجعل الكلام طبيعياً وانسيابياً." },
      ],
      quiz: [
        { promptAr: "لماذا نبقي الـ e في كلمة mercredi؟", options: ["لأنها منبورة", "لمنع تتابع سواكن ثقيلة (r-c-r-d)", "لأنها كلمة أجنبية", "بلا سبب"], answerIndex: 1, explanationAr: "قانون السواكن الثلاثة يوجب بقاء الشوا لمنع التعثر الصوتي." },
      ],
    },
    {
      id: "fr-pron-c1-denasalization",
      level: "C1",
      categoryTagAr: "زوال الغنّة",
      titleAr: "التمييز بين الغنّة وزوالها عند التأنيث والاشتقاق",
      titleTarget: "Dénasalisation & Liaison nasale",
      summaryAr: "تزول الغنّة الأنفية في المشتقات المؤنثة وتبقى أو تُنطق نوناً في حالات الربط.",
      formulas: [
        { labelAr: "تبدّل المشتق", pattern: "plein /plɛ̃/ → pleine /plɛn/ | fin /fɛ̃/ → fine /fin/" },
        { labelAr: "في الربط", pattern: "un‿ami → /œ̃nami/ | en‿été → /ɑ̃nete/" },
      ],
      explanationAr: [
        "الكلمة المنتهية بصائت أنفي تفقد غنّتها في المؤنث عند إضافة (e) وتظهر النون صافية: (américain /ɛ̃/ ← américaine /ɛn/).",
        "في بعض الروابط الشائعة تبقى الغنّة مع نون إضافية (un‿ami = /œ̃nami/) أو تخف إلى صائت عادي مثل (bon‿ami = /bɔnami/).",
      ],
      soundCards: [
        { grapheme: "in → ine", ipa: "/ɛ̃/ → /in/", arabicApprox: "تزول الغنّة في التأنيث", sampleWord: "fin / fine", sampleMeaningAr: "ناعم / ناعمة" },
      ],
      examples: [
        { target: "Mon ancien ami est citoyen canadien.", phonetic: "/mɔ̃nɑ̃sjɛnami ɛ sitwajɛ̃ kanadjɛ̃/", ar: "صديقي القديم مواطن كندي." },
      ],
      mistakes: [
        { wrong: "إبقاء الغنّة في américaine", right: "américaine /ameʁikɛn/", whyAr: "وجود صائت بعد n يلغي الغنّة." },
      ],
      quiz: [
        { promptAr: "ما النطق الصحيح لعبارة un bon ami؟", options: ["/œ̃ bɔ̃ ami/", "/œ̃ bɔnami/", "/yn bɔn ami/", "/œ̃n bɔ̃nami/"], answerIndex: 1, explanationAr: "يزول أنف bon في الربط إلى /bɔnami/." },
      ],
    },
    {
      id: "fr-pron-c2-plus-tous-exceptions",
      level: "C2",
      categoryTagAr: "دقائق الفصحى",
      titleAr: "نطق الكلمات الحساسة للسياق (plus, tous, six, dix, os)",
      titleTarget: "Prononciation contextuelle (plus, tous, chiffres)",
      summaryAr: "كلمات محورية يتغير نطق حرفها الأخير كلياً حسب معناها النحوي في الجملة.",
      formulas: [
        { labelAr: "حالات plus", pattern: "المزيد /plys/ | النفي /ply/ | التفضيل+صائت /plyz/" },
        { labelAr: "حالات tous", pattern: "ضمير منفصل /tus/ | قبل اسم جمع /tu/" },
      ],
      explanationAr: [
        "في (J'en veux plus = أريد المزيد) تنطق الـ s: /plys/. أما في (Je n'en veux plus = لم أعد أريد) فتسقط: /ply/!",
        "كلمة (tous): إذا جاءت ضميراً (Nous sommes tous là) تُنطق /tus/؛ وإذا تبِعها اسم (tous les jours) تسقط /tu/.",
        "الأرقام (six, dix): آخر الجملة تُلفظ /sis, dis/؛ قبل ساكن تسقط /si, di/؛ قبل صائت تُربط /siz, diz/.",
      ],
      soundCards: [
        { grapheme: "plus (المزيد)", ipa: "/plys/", arabicApprox: "بلوس", sampleWord: "encore plus", sampleMeaningAr: "أكثر" },
        { grapheme: "plus (نفي)", ipa: "/ply/", arabicApprox: "بلو", sampleWord: "ne... plus", sampleMeaningAr: "لم يعد" },
        { grapheme: "tous (ضمير)", ipa: "/tus/", arabicApprox: "توس", sampleWord: "tous ensemble", sampleMeaningAr: "الجميع معاً" },
      ],
      examples: [
        { target: "Ils sont tous venus, mais il n'y en a plus.", phonetic: "/il sɔ̃ tus vəny mɛ il njɑ̃na ply/", ar: "جاؤوا جميعاً، لكن لم يعد هناك المزيد." },
      ],
      mistakes: [
        { wrong: "الخلط بين s المنطوقة والصامتة في plus", right: "J'en veux plus (/plys/) vs Plus maintenant (/ply/)", whyAr: "المعنى ينقلب 180 درجة بالسين!" },
      ],
      quiz: [
        { promptAr: "كيف تُنطق plus في جملة J'ai plus d'argent maintenant (أريد قول: لم يعد لدي مال / مع s تعني لدي مال أكثر)؟", options: ["مع /s/ تعني لم يعد", "سقوطها /ply/ للنفي، وإظهار /plys/ للزيادة", "كلاهما بمعنى النفي", "تُنطق /plu/"], answerIndex: 1, explanationAr: "غياب s يدل على النفي، وظهورها يدل على الكثرة." },
      ],
    },
    {
      id: "fr-pron-c2-elision-register",
      level: "C2",
      categoryTagAr: "إيقاع أهل اللغة",
      titleAr: "البلاغة الصوتية والإيجاز الشفهي في الفرنسية المعاصرة",
      titleTarget: "Enchaînement, Élision & Registre Oral",
      summaryAr: "تمييز الإلقاء الخطابي الفصيح عن الإيجاز الطبيعي في المحادثة السريعة لدى الفرنسيين.",
      formulas: [
        { labelAr: "تسلسل صوتي", pattern: "il y a → /ja/ | il faut → /fo/ | tu as → /ta/" },
        { labelAr: "حذف ne", pattern: "في المحادثة: Je ne sais pas → Chais pas /ʃɛpa/" },
      ],
      explanationAr: [
        "الفرنسي يحافظ على وصل الصوامت الساكنة في نهاية الكلمة (comme elle → /kɔmɛl/) دون أي وقفة.",
        "في الفهم السماعي المتقدم (C2) ستسمع اختصارات مثل (il y a → y'a /ja/)، (c'est-à-dire)، وإسقاط (l) في (il/elle) قبل ساكن (il fait → i'fait).",
      ],
      soundCards: [
        { grapheme: "il y a", ipa: "/ilja / ja/", arabicApprox: "يَا (في السريع)", sampleWord: "il y a", sampleMeaningAr: "يوجد" },
        { grapheme: "je ne sais pas", ipa: "/ʃɛpa/", arabicApprox: "شَيْبا", sampleWord: "je ne sais pas", sampleMeaningAr: "لا أدري" },
      ],
      examples: [
        { target: "Il faut voir ce qu'il y a là-bas.", phonetic: "/il fo vwaʁ skilja laba/", ar: "يجب أن نرى ما هناك." },
      ],
      mistakes: [
        { wrong: "قراءة كل حرف مكتوب في الحوارات العفوية ببطء آلي", right: "التمييز بين التلفظ الأكاديمي والإيجاز الشفهي وفهم كليهما", whyAr: "الإدراك السماعي يتطلب معرفة القواعد السريعة." },
      ],
      quiz: [
        { promptAr: "ما معنى العبارة السريعة Y'a pas d'problème عند الاستماع؟", options: ["لا أفهمك", "Il n'y a pas de problème (لا مشكلة)", "أين المشكلة", "المشكلة كبيرة"], answerIndex: 1, explanationAr: "اختصار شفهي متكرر لعبارة Il n'y a pas de problème." },
      ],
    },
  ],
};
