import type { LanguagePronunciationCurriculum } from "./types";

export const TR_PRONUNCIATION: LanguagePronunciationCurriculum = {
  lang: "tr",
  nameAr: "التركية",
  nativeName: "Türkçe",
  flag: "🇹🇷",
  dir: "ltr",
  overviewAr:
    "منهج النطق التركي الكامل (A1–C2): الصوائت الثمانية وتناغمها الرباعي والثنائي، الحروف المركبة والخاصة (ç, ş, ğ, ı, ö, ü)، حرف الكاف المرقق مقابل المفخم، وتغيّر السواكن (Ünsüz Yumuşaması & Benzeşmesi).",
  rules: [
    {
      id: "tr-pron-a1-special-letters",
      level: "A1",
      categoryTagAr: "الحروف التركية",
      titleAr: "الحروف التركية الخاصة (c, ç, ş, j) والتمييز بين I و İ",
      titleTarget: "Özel Harfler (C, Ç, Ş, J, I, İ)",
      summaryAr: "حرف c يعني جيم عربية دائماً، و ç يعني تش، و ş يعني شين، و ı خالية النقطة تختلف تماماً عن i.",
      formulas: [
        { labelAr: "حروف مختلفة عن الإنجليزية", pattern: "c → /dʒ/ (جامي: cami) | ç → /tʃ/ (شاي: çay) | ş → /ʃ/ (شكر: şeker) | j → /ʒ/" },
        { labelAr: "فخ النقطة", pattern: "I / ı → /ɯ/ (صائت خلفي غير مدور) vs İ / i → /i/ (كسرة صافية)" },
      ],
      explanationAr: [
        "التركية تكتب حرفاً لكل صوت دون حروف مركبة معقدة: فـ (ş) تعوض sh، و(ç) تعوض ch، و(c) تنطق جيم معطّشة دائماً مثل (cuma جمعة، canım روحي).",
        "أهم قاعدة بصرية: الحرف (I) الكبير بدون نقطة يقابله الصغير (ı) بدون نقطة! والحرف (İ) الكبير بنقطة يقابله الصغير (i) بنقطة. وخلطهما يغير المعنى مثل (sıkılı محصور vs sikili) أو (ılık دافئ vs ilik نخاع).",
      ],
      soundCards: [
        { grapheme: "c vs ç", ipa: "/dʒ/ vs /tʃ/", arabicApprox: "ج vs تش", sampleWord: "cami", sampleMeaningAr: "جامع", contrastWord: "çay", contrastMeaningAr: "شاي" },
        { grapheme: "ı vs i", ipa: "/ɯ/ vs /i/", arabicApprox: "ياء خلفية غليظة vs كسرة رقيقة", sampleWord: "kız", sampleMeaningAr: "بنت" },
      ],
      examples: [
        { target: "Sıcak çay için çok teşekkür ederim.", phonetic: "/sɯˈdʒak tʃaj itʃin tʃok teʃekˈkyɾ edeɾim/", ar: "شكراً جزيلاً على الشاي الساخن." },
      ],
      mistakes: [
        { wrong: "نطق c في cami كالسين أو الكاف", right: "cami /ˈdʒaːmi/", whyAr: "الـ c التركية تُلفظ جيماً معطشة في كل موضع." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق الكلمة التركية çocuk (طفل)؟", options: ["/ˈkokuk/", "/tʃoˈdʒuk/", "/ʃoˈʃuk/", "/dʒoˈtʃuk/"], answerIndex: 1, explanationAr: "ç = تش و c = ج معطّشة." },
      ],
    },
    {
      id: "tr-pron-a1-yumusak-g-vowels",
      level: "A1",
      categoryTagAr: "المدّ الصامت",
      titleAr: "سر الغين الناعمة (Ğ — Yumuşak G) والصوائت الممالة (Ö, Ü)",
      titleTarget: "Yumuşak G (Ğ) ve İnce Yuvarlak Ünlüler (Ö, Ü)",
      summaryAr: "حرف (ğ) لا يُنطق غيناً أبداً في التركية القياسية، بل يمد الصائت قبله بصمت أو يتحول لياء خفيفة.",
      formulas: [
        { labelAr: "حرف Ğ", pattern: "صائت خلفي (a,ı,o,u) + ğ → إطالة الصائت (dağ=/daː/, soğuk=/so.uk/)" },
        { labelAr: "مع صائت أمامي", pattern: "e/i/ö/ü + ğ → تمديد أو انزلاق ياء لطيف (değil=/deˈjil/, öğle=/øːle/)" },
      ],
      explanationAr: [
        "حرف (ğ) لا يأتي في بداية أي كلمة تركية! وعندما تراه وسط الكلمة مثل (teşekkür değil أو yağmur مطر أو doğa طبيعة) اترك اللسان مسترخياً ومد الصوت السابق له فقط.",
        "أما (ü / ö) فتُخرج الشفتان مدوّرتين للأمام بينما اللسان ينطق (i / e).",
      ],
      soundCards: [
        { grapheme: "ğ", ipa: "/ː/ (صامت مطوِّل)", arabicApprox: "يمد الحركة قبله بلا غين", sampleWord: "yağmur", sampleMeaningAr: "مطر /jaːˈmuɾ/" },
        { grapheme: "ü / ö", ipa: "/y / ø/", arabicApprox: "ضمة أمامية خفيفة", sampleWord: "gül", sampleMeaningAr: "وردة" },
      ],
      examples: [
        { target: "Bugün yağmur yağıyor ama hava soğuk değil.", phonetic: "/buˈɟyn jaːˈmuɾ jaˈɯjoɾ ama haˈva soˈuk deˈjil/", ar: "اليوم تمطر لكن الجو ليس بارداً." },
      ],
      mistakes: [
        { wrong: "إظهار غين حلقية خشنة في Erdoğan أو yağmur", right: "Erdoğan /ˈɛɾdo.an/, yağmur /jaːˈmuɾ/", whyAr: "تركيا القياسية أسقطت الاحتكاك في ğ وحوّلته لمطول صائت." },
      ],
      quiz: [
        { promptAr: "ما الوظيفة الصوتية لحرف ğ في كلمة dağ (جبل)؟", options: ["نطقه غيناً مفخمة", "إطالة الصائت السابق (a) بصمت (/daː/)", "قلبه لقاف", "نطقه نوناً"], answerIndex: 1, explanationAr: "بعد a, ı, o, u تعمل ğ على مد الصائت السابق فقط." },
      ],
    },
    {
      id: "tr-pron-a2-vowel-harmony",
      level: "A2",
      categoryTagAr: "تناغم الصوائت",
      titleAr: "التناغم الصائتي الثنائي والرباعي في نطق اللواحق",
      titleTarget: "Büyük ve Küçük Ünlü Uyumu (Vowel Harmony)",
      summaryAr: "اللسان التركي لا يقفز فجأة بين الخلف والأمام؛ كل لاحقة تتشكل صوتياً على لون آخر صائت في الجذر!",
      formulas: [
        { labelAr: "التوافق الثنائي (e/a)", pattern: "خلفية (a,ı,o,u) → -lar/-da | أمامية (e,i,ö,ü) → -ler/-de" },
        { labelAr: "التوافق الرباعي (ı/i/u/ü)", pattern: "a/ı→ı | e/i→i | o/u→u | ö/ü→ü (kapı-m, ev-im, okul-um, göz-üm)" },
      ],
      explanationAr: [
        "تنقسم الصوائت الثمانية إلى 4 خلفية ثقيلة (a, ı, o, u) و 4 أمامية رقيقة (e, i, ö, ü). اللواحق في التركية تأخذ دائماً صوتاً من نفس العائلة!",
        "تذكّر الاستثناءات المستعارة من العربية والفرنسية مثل (saat → saatler, kalp → kalbi, hayal → hayali)؛ لأن آخر حرف فيها مرقق بالعادة التركية فتأخذ لاحقة أمامية!",
      ],
      soundCards: [
        { grapheme: "-lar / -ler", ipa: "Harmony", arabicApprox: "خلفي بـ a، أمامي بـ e", sampleWord: "evler / kitaplar", sampleMeaningAr: "بيوت / كتب" },
      ],
      examples: [
        { target: "Kitaplar masada, kalemler çantada, saatler evde.", phonetic: "ki-tap-lar ma-sa-da, ka-lem-ler çan-ta-da, sa-at-ler ev-de", ar: "الكتب على الطاولة، والأقلام في الحقيبة، والساعات في البيت." },
      ],
      mistakes: [
        { wrong: "إضافة -lar لكلمة saat", right: "saatler", whyAr: "كلمة saat و harf و kalp تُعامل بالترقيق الأخير في التركية فتأخذ -ler." },
      ],
      quiz: [
        { promptAr: "ما لاحقة الجمع الصحيحة لكلمة göz (عين)؟", options: ["gözlar", "gözler", "gözlır", "gözlor"], answerIndex: 1, explanationAr: "ö من الصوائت الأمامية فتجلب اللاحقة -ler." },
      ],
    },
    {
      id: "tr-pron-a2-softening-hardening",
      level: "A2",
      categoryTagAr: "تبدّل السواكن",
      titleAr: "تليين السواكن (p/ç/t/k → b/c/d/ğ) وتصليب اللواحق (Fıstıkçı Şahap)",
      titleTarget: "Ünsüz Yumuşaması ve Ünsüz Benzeşmesi",
      summaryAr: "عند اتصال لاحقة بصائت يلين الحرف الأخير (kitap → kitabı)، وعند التقاء مهموسين تتصلّب اللاحقة (kitap-ta).",
      formulas: [
        { labelAr: "التليين (أمام صائت)", pattern: "p→b | ç→c | t→d | k→ğ (kitap→kitabı, ağaç→ağacı, sokak→sokağı)" },
        { labelAr: "التصليب (Fıstıkçı Şahap)", pattern: "f, s, t, k, ç, ş, h, p + d/c/g → t/ç/k (ev-de vs sınıf-ta!)" },
      ],
      explanationAr: [
        "إذا انتهت كلمة متعددة المقاطع بأحد الحروف الأربعة (p, ç, t, k — كلمة ke-t-ç-a-p) وأضفت صائتاً، يتلين مباشرة: (ağaç شجرة ← ağacı، çocuk ← çocuğu).",
        "وعلى العكس: إذا انتهت الكلمة بأحد حروف الهمس الثمانية المجموعة في جملة (Fıstıkçı Şahap: f, s, t, k, ç, ş, h, p)، تصبح اللاحقة تبدأ بـ (t) بدل (d): (mutfak + da = mutfakta، iş + de = işte).",
      ],
      soundCards: [
        { grapheme: "p/ç/k + V", ipa: "b / c / ğ", arabicApprox: "تليين أمام الصوائت", sampleWord: "kitap → kitabı", sampleMeaningAr: "كتابه" },
        { grapheme: "f/s/t/k/ç/ş/h/p + da", ipa: "-ta / -te", arabicApprox: "تصليب التاء", sampleWord: "mutfakta", sampleMeaningAr: "في المطبخ" },
      ],
      examples: [
        { target: "Çocuğun kitabı mutfakta değil, sokakta.", phonetic: "/tʃodʒuˈɣuːn kitaˈbɯ mutfakˈta deˈjil sokakˈta/", ar: "كتاب الطفل ليس في المطبخ، بل في الشارع." },
      ],
      mistakes: [
        { wrong: "قول kitapı أو mutfakda", right: "kitabı, mutfakta", whyAr: "القاعدتان الصوتيتان هما عمود النطق والإملاء التركي." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق وتُكتب كلمة ağaç (شجرة) عند إضافة -a (إلى)؟", options: ["ağaça", "ağaca", "ağağa", "ağata"], answerIndex: 1, explanationAr: "تلين ç إلى c أمام الصائت a." },
      ],
    },
    {
      id: "tr-pron-b1-palatal-k-g-l",
      level: "B1",
      categoryTagAr: "الترقيق والقبعة",
      titleAr: "ترقيق (K, G, L) ودور الشدة المائلة (Şapka ^: kar vs kâr)",
      titleTarget: "İnce K/G/L ve Düzeltme İşareti (^)",
      summaryAr: "في الكلمات العربية والفارسية والأوروبية الدخيلة، تُرقق (k, g, l) مع a/u، وتحمل علامة (^) أحياناً لمنع الالتباس.",
      formulas: [
        { labelAr: "ترقيق K و L", pattern: "kâr /cɑːr/ (ربح — كاف رقيقة) vs kar /kaɾ/ (ثلج — كاف قاسية)" },
        { labelAr: "اللام المرققة", pattern: "hayal → اللام رقيقة [l] (لذا الجمع hayaller)، rüzgâr → g رقيقة [ɟ]" },
      ],
      explanationAr: [
        "الكاف والقاف العربيتان ظلتا متميزتين في النطق التركي الحديث! فكلمات مثل (kâğıt ورقة، rüzgâr ريح، dikkat انتباه، kâtip كاتب، dünya دنيا) تنطق الكاف والجيم واللام فيها مرققة تماماً للأمام [c, ɟ, l]، رغم كتابة a أو u بعدها!",
        "ولهذا تتغير اللاحقة معها: نقول (kalbim قلبي، saatler ساعات، hayaller أحلام).",
      ],
      soundCards: [
        { grapheme: "kâ vs ka", ipa: "/cɑː/ vs /ka/", arabicApprox: "كاف رقيقة vs قاسية", sampleWord: "kâr", sampleMeaningAr: "ربح", contrastWord: "kar", contrastMeaningAr: "ثلج" },
      ],
      examples: [
        { target: "Kışın kar yağarken rüzgâr kâğıtları uçurdu.", phonetic: "/kɯˈʃɯn kaɾ jaˈaɾcɛn ryzˈɟɑːɾ cɑːɯtlaˈɾɯ utʃuɾˈdu/", ar: "في الشتاء أثناء هطول الثلج طيّر الريح الأوراق." },
      ],
      mistakes: [
        { wrong: "تفخيم L في lale أو kalp أو K في kâğıt", right: "تحقيق الترقيق الأمامي الرشيق", whyAr: "الترقيق هنا سمة راسخة للنطق الإسطنبولي الفصيح." },
      ],
      quiz: [
        { promptAr: "ما الفارق الصوتي بين hala (عمة) و hâlâ (ما زال)؟", options: ["لا فرق", "الأولى قصيرة، والثانية مرققة اللام ممدودة الصوائت", "الثانية تُهمس", "الأولى منتهية بـ ğ"], answerIndex: 1, explanationAr: "وجود القبعة ^ في hâlâ يرقق اللام ويمد الـ a." },
      ],
    },
    {
      id: "tr-pron-b1-word-stress",
      level: "B1",
      categoryTagAr: "نبر الكلمات",
      titleAr: "النبر التركي المعتاد (آخر مقطع) وقواعد استثنائه المصيرية",
      titleTarget: "Türkçe Sözcük Vurgusu ve İstisnalar",
      summaryAr: "النبر التركي الأصلي يقع على آخر مقطع ويتنقل للأمام مع اللواحق، باستثناء مدن ولواحق النفي/الربط!",
      formulas: [
        { labelAr: "النبر المعتاد (آخر مقطع)", pattern: "o-da → o-da-LAR → o-da-lar-DA (يتبع آخر لاحقة!)" },
        { labelAr: "الاستثناءات القبلية", pattern: "النفي -ma/-me (GEL-me)، لاحقة السؤال mi، أدوات -ki/-de، والمدن (AN-ka-ra, İs-TAN-bul)" },
      ],
      explanationAr: [
        "عظَمَة القاعدة التركية أنك كلما أضفت لاحقة عادية تحرّك النبر إليها (göz → gözLÜK → gözlükÇÜ → gözlükçüLER).",
        "لكن لاحقة النفي (-ma/-me) ولاحقة الاستفهام (mı/mi) و(ile/iken/-ki/-dir) غير منبورة وتلقي بالنبر على المقطع الذي يسبقها مباشرة: (an-LA-mı-yo-rum، gel-DİN mi?).",
      ],
      soundCards: [
        { grapheme: "gel-ME vs gel-Dİ", ipa: "GELme vs gelDİ", arabicApprox: "النفي يسحب النبر للخلف", sampleWord: "gelme", sampleMeaningAr: "لا تأتِ" },
      ],
      examples: [
        { target: "Ankara'ya gitmedin mi?", phonetic: "/ˈaŋkaɾaja ˈɟitmedin mi/", ar: "ألم تذهب إلى أنقرة؟" },
      ],
      mistakes: [
        { wrong: "نطق İstanbul كـ إستان-بول بنبر النهاية", right: "İsTANbul", whyAr: "أسماء الأماكن التركية تنبر غالباً المقطع الأول أو قبل الأخير (قاعدة Sezer)." },
      ],
      quiz: [
        { promptAr: "أين يقع النبر في الفعل المنفي okumadım (لم أقرأ)؟", options: ["على -dım", "على -ma-", "على المقطع السابق للنفي (-ku-)", "على o-"], answerIndex: 2, explanationAr: "لاحقة النفي -ma/-me غير منبورة وتسحب النبر للمقطع قبلها فوراً." },
      ],
    },
    {
      id: "tr-pron-b2-spoken-yor-drop",
      level: "B2",
      categoryTagAr: "الحديث الإسطنبولي",
      titleAr: "سقوط الراء (r) في اللاحقة (-iyor) وتقريب الصائت (a/e → ı/i/u/ü)",
      titleTarget: "Konuşma Türkçesinde -yor Düşmesi ve Daralma",
      summaryAr: "في اللغة المحكية بإسطنبول غالباً تسقط راء (-iyor) مع المفرد والجمع، كما ينكمش آخر الفعل قبلها.",
      formulas: [
        { labelAr: "انكماش قبل -yor", pattern: "bekle- + yor → bekliyor | başla- + yor → başlıyor" },
        { labelAr: "الاختزال الشفهي", pattern: "geliyorum → geliyom (عامي) | geliyor → geliyo (محكي سريع)" },
      ],
      explanationAr: [
        "قانون التضييق (Ünlü Daralması): الأفعال المنتهية بـ (a/e) مثل (anla-, bekle-, söyle-) تنكمش إلى (ı, i, u, ü) عند لحاق (-yor): (anla → anlıyor، söyle → söylüyor).",
        "وهذه النقطة تقود في النطق غير الرسمي لسقوط رقيقة الراء (ne yapıyorsun → naapıyosun، gelmiyor → gelmiyo) — فهمها سماعياً أساسي في المسلسلات والحوارات اليومية.",
      ],
      soundCards: [
        { grapheme: "e/a + -yor", ipa: "i/ı/ü/u + yor", arabicApprox: "تضييق إجباري قبل -yor", sampleWord: "anlıyorum", sampleMeaningAr: "أفهم" },
      ],
      examples: [
        { target: "Ne bekliyorsun, şimdi başlıyor!", phonetic: "/ne becliˈjoɾsun | ʃimdi baʃˈlɯjoɾ/", ar: "ماذا تنتظر، إنه يبدأ الآن!" },
      ],
      mistakes: [
        { wrong: "قول bekleyor أو anlayorum", right: "bekliyor, anlıyorum", whyAr: "انكماش الصائت قبل -yor إجباري في الإملاء والنطق القياسي معاً." },
      ],
      quiz: [
        { promptAr: "كيف يُنطق ويُكتب الفعل söyle- (يقول) عند إضافة -yor؟", options: ["söyleyor", "söylüyor", "söyliyor", "söyluyor"], answerIndex: 1, explanationAr: "الـ e بعد ö تنكمش إلى ü أمام yor." },
      ],
    },
    {
      id: "tr-pron-b2-flapped-r-ulama",
      level: "B2",
      categoryTagAr: "الراء والوصل",
      titleAr: "الراء النهائية الهمسية (r) والوصل الصوتي في التركية (Ulama)",
      titleTarget: "Son R Sürtünmesi ve Ulama (Linking)",
      summaryAr: "الراء في آخر الكلمة التركية تُنطق بهمس خفيف ناعم، والساكن النهائي يُوصل بصائت الكلمة التالية.",
      formulas: [
        { labelAr: "الراء في الوقف", pattern: "-r نهاية الجملة → /ɾ̥/ (همس ناعم يشبه الراء مع نفخة هواء خفيفة: bir, gelir)" },
        { labelAr: "الوصل (Ulama)", pattern: "C# + #V → انتقال المقطع: bir elma → bi-rel-ma | dün akşam → dü-nak-şam" },
      ],
      explanationAr: [
        "احذر من نطق (bir، gelir، teşekkürler) براء عربية قارعة متكررة أو براء أمريكية مطوية؛ الراء في آخر الكلمة التركية همسية مرخاة تميل لصفير ناعم /ɾ̥/.",
        "وفي التركية ظاهرة (Ulama) وهي نقل الساكن الأخير لصائت الكلمة التالية داخل المجموعة النطقية (Mehmet Akif → Mehme-tAkif) دون فصل حنجري.",
      ],
      soundCards: [
        { grapheme: "-r (نهائي)", ipa: "/ɾ̥/", arabicApprox: "راء همسية ناعمة", sampleWord: "teşekkürler", sampleMeaningAr: "شكراً" },
        { grapheme: "Ulama", ipa: "C + V", arabicApprox: "وصل الساكن بالصائت التالي", sampleWord: "bir elma", sampleMeaningAr: "تفاحة واحدة /biɾelˈma/" },
      ],
      examples: [
        { target: "Dün akşam bir arkadaşım geldi.", phonetic: "/dyˈnakʃam biˈɾaɾkadaʃɯm ɟeldi/", ar: "جاء صديق لي مساء أمس." },
      ],
      mistakes: [
        { wrong: "تكرير الراء النهائية بخشونة في haber أو var", right: "var /vaɾ̥/", whyAr: "النطق التركي للراء الناعمة من أبرز سمات اللكنة الأصيلة." },
      ],
      quiz: [
        { promptAr: "ما ظاهرة Ulama في علم الأصوات التركي؟", options: ["حذف النون", "وصل ساكن آخر كلمة ببداية الكلمة التالية المبدوءة بصائت", "تبديل p إلى b", "مضاعفة الحرف"], answerIndex: 1, explanationAr: "تربط المقطع وتزيل الوقفة الحنجرية." },
      ],
    },
    {
      id: "tr-pron-c1-glottal-h-arabic-loans",
      level: "C1",
      categoryTagAr: "الهمزة والألفاظ التراثية",
      titleAr: "الهمزة الساكنة في القروض العربية (Kur'an, sanat, mesele) و(H) المزدوجة",
      titleTarget: "Arapça Kökenli Sözcüklerde Kesme ve Ünlü Uzaması",
      summaryAr: "فهم متى تبقى وقفة همزية أو طول صائت في آلاف الكلمات المشتركة مع العربية (müsaade, şair, tarih).",
      formulas: [
        { labelAr: "حذف العين مع المد", pattern: "ma'na → /maːˈnaː/ | sa'at → /saˈat/ | ta'rif → /taːˈɾif/" },
        { labelAr: "الهمزة المتبقية", pattern: "Kur'an /kuɾˈʔan/ | kıraat /kɯɾaˈʔat/" },
      ],
      explanationAr: [
        "المتحدث العربي كثيراً ما يلفظ (ممكن، حقيقة، تاريخ، احترام، قانون) بلهجته العربية في التركية مما يبدو غريباً؛ في التركية تُرقق العين لتصبح مداً صائتياً، وتُنطق القاف كافاً، والخاء هاءً: (hakikat, tarih, ihtiram, kanun).",
        "وفي الكلمات ذات المد التاريخي مثل (milli /milliː/, ciddi /dʒiddiː/, siyasi /sijaːˈsiː/) تبقى الإطالة في الصائت الأخير مع إضافة لاحقة ملائمة.",
      ],
      soundCards: [
        { grapheme: "Arapça Alıntılar", ipa: "حذف ع/ح/خ", arabicApprox: "تطويع للمخارج التركية", sampleWord: "tarih / kanun", sampleMeaningAr: "تاريخ / قانون" },
      ],
      examples: [
        { target: "Bu tarihi mesele hakkında ciddi bir müsaade bekliyoruz.", phonetic: "/bu taːɾiˈhiː meseˈle hakkɯnda dʒidˈdiː biɾ mysaːˈade/", ar: "ننتظر إذناً جدياً بخصوص هذه المسألة التاريخية." },
      ],
      mistakes: [
        { wrong: "إدخال أصوات الحاء والعين والقاف العربية الصريحة وسط حديث تركي", right: "حفظ القواعد الصوتية التركية (tarih بالهاء لا بالحاء)", whyAr: "الاستعارة الصوتية أصبحت نظاماً مستقراً للغة التركية المعاصرة." },
      ],
      quiz: [
        { promptAr: "كيف يُلفظ الحرف h في كلمة tarih داخل الجملة التركية الفصيحة؟", options: ["حاء عربية قوية", "هاء مهموسة خفيفة /h/", "صامت دائماً", "خاء"], answerIndex: 1, explanationAr: "الحاء والخاء العربيتان تُلفظان هاءً صافية في التركية." },
      ],
    },
    {
      id: "tr-pron-c1-emphatic-reduplication",
      level: "C1",
      categoryTagAr: "التقوية والنبر",
      titleAr: "نطق صفات التقوية (Pekiştirme: bembeyaz, kıpkırmızı, sapsarı)",
      titleTarget: "Pekiştirmeli Sıfatların Vurgusu (m-p-r-s)",
      summaryAr: "الصفات المؤكَّدة ببادئة (m, p, r, s) تأخذ نبراً إجبارياً على المقطع الأول خلافاً للأصل التركي!",
      formulas: [
        { labelAr: "القاعدة", pattern: "SA-p-sarı · BEM-beyaz · KIP-kırmızı · MAS-mavi · TER-temiz (النبر على أول مقطع!)" },
      ],
      explanationAr: [
        "رغم أن التركية تنبر آخر الكلمة في العادة، فإن كل الصفات المضاعفة للون أو الحالة (مسودّ تماماً simsiyah، أبيض ناصع bembeyaz، واضح جداً apaçık، فارغ تماماً bomboş) تحوّل النبر فوراً لبداية الكلمة!",
        "كذلك في الثنائيات التصويرية (m-reduplication مثل para mara، kapı mapı) ينبر الجزء الأول.",
      ],
      soundCards: [
        { grapheme: "BEMbeyaz / MASmavi", ipa: "الأول منبور", arabicApprox: "نبرة انفجارية في البداية", sampleWord: "tertemiz", sampleMeaningAr: "نظيف تماماً" },
      ],
      examples: [
        { target: "Gökyüzü masmavi, duvarlar bembeyaz ve oda tertemiz.", phonetic: "/ˈɟøcjyzy ˈmasmaːvi | duvaɾlaɾ ˈbɛmbejaz | oˈda ˈtɛɾtemiz/", ar: "السماء شديدة الزرقة والجدران ناصعة البياض والغرفة نظيفة تماماً." },
      ],
      mistakes: [
        { wrong: "نطق bembeyaz بنبر آخرها (bembeyAZ)", right: "BEMbeyaz", whyAr: "أثر البلاغة الصوتية هنا يتطلب ضرب المقطع التأكيدي الأول." },
      ],
      quiz: [
        { promptAr: "أين يقع النبر في صفة التوكيد kıpkırmızı (أحمر قانٍ)؟", options: ["على مقطع -zı", "على المقطع الأول kıp-", "على -mı-", "تتساوى المقاطع"], answerIndex: 1, explanationAr: "صفات التقوية (Pekiştirme) تنبر أول مقطع دائماً." },
      ],
    },
    {
      id: "tr-pron-c2-h-drop-elision",
      level: "C2",
      categoryTagAr: "الإدغام السريع",
      titleAr: "سقوط الهاء والضمير وتناغم الجملة الطويلة (h-Düşmesi ve Kaynaşma)",
      titleTarget: "Doğal Konuşmada H Düşmesi ve İleri Ses Olayları",
      summaryAr: "اندماج الكلمات السريع في التركية الرفيعة والمعاصرة مثل (ne haber → naber، kahvehane → kaave، bir şey → bi şey).",
      formulas: [
        { labelAr: "تليين H الوسطية", pattern: "hastane (من hasta+hane) | eczane | kahve → kaave | mehmet → meemet" },
        { labelAr: "حذف المزدوجات العامية", pattern: "ne haber → naber | ne oldu → noldu | bir tane → bi tane | değil mi → di mi" },
      ],
      explanationAr: [
        "لاحظ كيف تم حذف المقطع (ha-) من كلمات ذات أصل فارسي في الإملاء التركي الحديث نفسه: (hastahane → hastane، postahane → postane).",
        "أما في الفهم السماعي العالي C2، فمعرفة تحولات (değil mi → di mi?، bana → baa / sana → saa، bakalım → bakalıım) والتمييز بين إلقاء الخطيب الفصيح وإيقاع الشارع في إسطنبول هو علامة الإتقان التام.",
      ],
      soundCards: [
        { grapheme: "ne haber / değil mi", ipa: "naber / di mi", arabicApprox: "إدغام شفهي سريع", sampleWord: "değil mi?", sampleMeaningAr: "أليس كذلك؟" },
      ],
      examples: [
        { target: "Hastaneden sonra bir kahve içelim, değil mi?", phonetic: "/hastaːneˈdɛn sonɾa bi kaːˈve itʃelim ˈdi mi/", ar: "لنشرب قهوة بعد المستشفى، أليس كذلك؟" },
      ],
      mistakes: [
        { wrong: "التعثر عند سماع (bi şey / di mi / noldu) في الحوار الحي", right: "إدراك تطابقها الصوتي السريع مع الأصول الفصيحة", whyAr: "الإلمام بقوانين الاختزال التركية يفتح الإدراك السماعي الكامل." },
      ],
      quiz: [
        { promptAr: "ما الأصل التركي السريع وراء كلمة noldu في المحادثة اليومية؟", options: ["ne oluyor", "ne oldu", "nasıl oldu", "nerede oldu"], answerIndex: 1, explanationAr: "إدغام الصائت e مع o في ne oldu." },
      ],
    },
    {
      id: "tr-pron-c2-prosody-questions",
      level: "C2",
      categoryTagAr: "الإيقاع والتنغيم",
      titleAr: "موسيقى الجملة التركية وتنغيم البؤرة قبل الفعل (Odak Vurgusu)",
      titleTarget: "Türkçede Cümle Vurgusu, Odak ve Ezgi",
      summaryAr: "في التركية تقع الكلمة الأهم في الجملة قبل الفعل مباشرة وتحمل الذروة النغمية، بينما يهبط الفعل ويهداً!",
      formulas: [
        { labelAr: "قاعدة قبل الفعل", pattern: "Ben YARIN İstanbul'a gidiyorum. (المهم هو 'غداً' فيُنبر عالياً قبل الفعل)" },
        { labelAr: "أداة السؤال mi", pattern: "تسحب النبرة والارتفاع لـ: [الكلمة التي قبلها مباشرة] + mi (الاستفهام على المقصود لا على الفعل دوماً!)" },
      ],
      explanationAr: [
        "بما أن الفعل التركي في آخر الجملة، فإن البؤرة الحقيقية للكلام هي العنصر الموضوع مباشرة قبله، وهي التي ترتفع طبقتها الصوتية بينما يتنزل الفعل بهدوء في الخاتمة.",
        "وأداة (mı/mi) تتبع الكلمة التي تسأل عنها بالتحديد: (Sen mi geldin؟ هل أنت؟ vs Sen dün MÜ geldin؟ هل أمس جئت؟) مع وضع أعلى قمة نغمية قبل mi وهبوط نهائي.",
      ],
      soundCards: [
        { grapheme: "Odak + Fiil", ipa: "HIGH + low", arabicApprox: "قمة قبل الفعل وهبوط للفعل", sampleWord: "SEN mi?", sampleMeaningAr: "هل أنت؟" },
      ],
      examples: [
        { target: "Ben bu kitabı SANA değil, ARKADAŞIMA aldım.", phonetic: "/bɛn bu kitaˈbɯ SAˈNA deˈjil aɾkadaʃɯˈMA alˈdɯm/", ar: "اشتريت هذا الكتاب لصديقي لا لك." },
      ],
      mistakes: [
        { wrong: "رفع صوت الفعل الأخير دائماً كما في بعض اللغات", right: "إبراز البؤرة التي تسبق الفعل وتهدئة نغمة الفعل الختامي", whyAr: "ضبط بؤرة الجملة التركية يحول النطق من مفكك لطبيعي تماماً." },
      ],
      quiz: [
        { promptAr: "في جملة خبرية تركية محايدة، أين يقع أقوى تركيز نغمي غالباً؟", options: ["على الضمير في أول الجملة دائماً", "على المفعول أو العنصر الواقع قبل الفعل مباشرة", "على آخر حرف في الفعل", "على حرف العطف"], answerIndex: 1, explanationAr: "الموضع المباشر قبل الفعل هو موقع البؤرة (Focus) في التركية." },
      ],
    },
  ],
};
