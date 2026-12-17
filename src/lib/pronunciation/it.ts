import type { LanguagePronunciationCurriculum } from "./types";

export const IT_PRONUNCIATION: LanguagePronunciationCurriculum = {
  lang: "it",
  nameAr: "الإيطالية",
  nativeName: "Italiano",
  flag: "🇮🇹",
  dir: "ltr",
  overviewAr:
    "منهج قواعد النطق الإيطالي (A1–C2): أسرار حرف H الفاصل في (ch/gh) و(ci/gi)، التراكيب (gl, gn, sc)، تشديد الحروف المضعّفة (Doppie)، الصوائت المفتوحة والمغلقة، والربط المشدد (Raddoppiamento).",
  rules: [
    {
      id: "it-pron-a1-c-g-h",
      level: "A1",
      categoryTagAr: "الحروف المركبة",
      titleAr: "قاعدة C و G الذهبية ودور حرف H الفاصل (ch, gh, ci, gi)",
      titleTarget: "C e G dolci/dure e il ruolo dell'H",
      summaryAr: "إدخال حرف (h) بين c/g و(e, i) يمنع تليينهما ويُبقيهما قويتين (/k/, /ɡ/).",
      formulas: [
        { labelAr: "C اللينة والقوية", pattern: "ce/ci → /tʃ/ (ciao) | ca/co/cu/che/chi → /k/ (chiave)" },
        { labelAr: "G اللينة والقوية", pattern: "ge/gi → /dʒ/ (gelato) | ga/go/gu/ghe/ghi → /ɡ/ (spaghetti)" },
      ],
      explanationAr: [
        "حرف (h) في الإيطالية لا يُلفظ أبداً وحده، بل يعمل درعاً بعد c/g: فكلمة (ciao) تنطق /ˈtʃaːo/، بينما (chi) تُقرأ /ki/!",
        "كذلك (giro) تُنطق جيم معطّشة /ˈdʒiːro/، أما (ghiro) فجيم مصرية صلبة /ˈɡiːro/.",
        "وفي (cia, cio, ciu) و(gia, gio, giu)، حرف (i) صامت وظيفته تليين الحرف فقط: (ciao = /ˈtʃaːo/, giorno = /ˈdʒorno/).",
      ],
      soundCards: [
        { grapheme: "ce / ci", ipa: "/tʃ/", arabicApprox: "تش", sampleWord: "ciao", sampleMeaningAr: "مرحباً", contrastWord: "chiave", contrastMeaningAr: "مفتاح /k/" },
        { grapheme: "che / chi", ipa: "/k/", arabicApprox: "ك", sampleWord: "chi", sampleMeaningAr: "مَن" },
        { grapheme: "ge / gi", ipa: "/dʒ/", arabicApprox: "ج معطشة", sampleWord: "gelato", sampleMeaningAr: "آيس كريم" },
        { grapheme: "ghe / ghi", ipa: "/ɡ/", arabicApprox: "غ/گ صلبة", sampleWord: "spaghetti", sampleMeaningAr: "سباغيتي" },
      ],
      examples: [
        { target: "Ciao amici, chi mangia gli spaghetti oggi?", phonetic: "/ˈtʃaːo aˈmiːtʃi ki ˈmandʒa ʎi spaˈɡetti ˈɔddʒi/", ar: "مرحباً يا أصدقاء، من يأكل السباغيتي اليوم؟" },
      ],
      mistakes: [
        { wrong: "نطق chi مثل تشي أو برشيتا بدل bruschetta", right: "bruschetta /brusˈketta/", whyAr: "التركيب ch دائماً /k/ في الإيطالية!" },
      ],
      quiz: [
        { promptAr: "كيف تُنطق كلمة bruschetta الإيطالية؟", options: ["/bruˈʃetta/", "/brusˈketta/", "/bruˈtʃetta/", "/bruˈzetta/"], answerIndex: 1, explanationAr: "ch قبل e تنطق دائماً /k/." },
      ],
    },
    {
      id: "it-pron-a1-gl-gn-sc",
      level: "A1",
      categoryTagAr: "الحروف المركبة",
      titleAr: "المركبات الشهيرة (sc, gl, gn, qu)",
      titleTarget: "Digrammi SC, GL, GN e QU",
      summaryAr: "التركيب sc يلد الشين، و gl تعطي لاماً مليّنة بالياء، و gn تعطي نوناً مليّنة.",
      formulas: [
        { labelAr: "SC", pattern: "sce / sci → /ʃ/ (pesce) | sca / sco / scu / sche → /sk/ (scuola)" },
        { labelAr: "GL و GN", pattern: "gli → /ʎ/ (famiglia) | gn → /ɲ/ (bagno) | qu → /kw/ (quattro)" },
      ],
      explanationAr: [
        "التركيب (sc) قبل (e, i) ينطق شيناً صافية /ʃ/ مثل (pesce سمكة, uscire يخرج)؛ أما قبل (a, o, u, h) فيعود لـ /sk/ (scuola, scherzo).",
        "التركيب (gli) يجمع اللام مع الياء في صوت رخو فريد /ʎ/ (figlio, famiglia, sbagliato).",
        "التركيب (qu) ينطق فيها حرف u كواو كاملة /kw/ بعكس الفرنسية والإسبانية!",
      ],
      soundCards: [
        { grapheme: "sce / sci", ipa: "/ʃ/", arabicApprox: "ش", sampleWord: "pesce", sampleMeaningAr: "سمكة" },
        { grapheme: "gli", ipa: "/ʎ/", arabicApprox: "ليَ ناعمة", sampleWord: "famiglia", sampleMeaningAr: "عائلة" },
        { grapheme: "gn", ipa: "/ɲ/", arabicApprox: "نيَ", sampleWord: "bagno", sampleMeaningAr: "حمام" },
        { grapheme: "qu", ipa: "/kw/", arabicApprox: "كو", sampleWord: "quattro", sampleMeaningAr: "أربعة" },
      ],
      examples: [
        { target: "La mia famiglia mangia pesce al ristorante.", phonetic: "/la ˈmiːa faˈmiʎʎa ˈmandʒa ˈpeʃʃe al ristoˈrante/", ar: "عائلتي تأكل السمك في المطعم." },
      ],
      mistakes: [
        { wrong: "نطق gli كـ گلي صلبة في famiglia", right: "famiglia /faˈmiʎʎa/", whyAr: "الـ g في gli تذوب ولا تُلفظ كالجيم الصلبة." },
      ],
      quiz: [
        { promptAr: "في أي كلمة يُنطق التركيب sc بصوت /sk/ لا /ʃ/؟", options: ["pesce", "scienza", "scuola", "lasciare"], answerIndex: 2, explanationAr: "تليها u فتُنطق /skwɔːla/." },
      ],
    },
    {
      id: "it-pron-a2-doppie",
      level: "A2",
      categoryTagAr: "الشدّة الإيطالية",
      titleAr: "الساكن المضعّف (Le Doppie) وتغيّر المعنى",
      titleTarget: "Consonanti doppie (geminazione)",
      summaryAr: "الشدة في الإيطالية كالعربية تماماً: تضعيف الحرف يطيل مدة الوقف أو الاحتكاك ويغيّر المعنى.",
      formulas: [
        { labelAr: "التشديد", pattern: "C vs CC: nono (تاسع) vs nonno (جد) | caro vs carro" },
      ],
      explanationAr: [
        "نطق العربية للشدة يمنحك ميزة كبرى هنا! عند رؤية حرفين مكررين (tt, pp, ll, nn, ss, zz) احبس الصوت أو مدّه لحظة واضحة قبل الانتقال للحركة.",
        "الخلط بين المخفف والمشدد ينتج كلمات محرجة أحياناً مثل (pena عقوبة مقابل penna قلم، و capello شعر رأس مقابل cappello قبعة).",
      ],
      soundCards: [
        { grapheme: "n vs nn", ipa: "/n/ vs /nn/", arabicApprox: "مخفف مقابل مشدّد", sampleWord: "nono", sampleMeaningAr: "تاسع", contrastWord: "nonno", contrastMeaningAr: "جدّ" },
        { grapheme: "t vs tt", ipa: "/t/ vs /tt/", arabicApprox: "ت مقابل تّ", sampleWord: "note", sampleMeaningAr: "ملاحظات", contrastWord: "notte", contrastMeaningAr: "ليل" },
      ],
      examples: [
        { target: "Il nonno porta un cappello nero nella notte.", phonetic: "/il ˈnɔnno ˈpɔrta uŋ kapˈpɛllo ˈneːro ˈnella ˈnɔtte/", ar: "الجد يرتدي قبعة سوداء في الليل." },
      ],
      mistakes: [
        { wrong: "تخفيف pizza أو cappuccino", right: "pizza /ˈpittsa/, cappuccino /kapputˈtʃiːno/", whyAr: "تشديد zz و pp و cc هو روح النطق الإيطالي." },
      ],
      quiz: [
        { promptAr: "ما الفرق بين pala و palla؟", options: ["نفس النطق", "الأولى مجرفة بلام خفيفة والثانية كرة بلام مشددة", "الأولى صامتة", "تغير النبر فقط"], answerIndex: 1, explanationAr: "اللام المشددة في palla تحدد المعنى كلياً." },
      ],
    },
    {
      id: "it-pron-a2-s-z",
      level: "A2",
      categoryTagAr: "حرفا S و Z",
      titleAr: "أصوات حرف (S) وحرف (Z) المهموس والمجهور",
      titleTarget: "S e Z sorde e sonore (/s, z/ e /ts, dz/)",
      summaryAr: "الـ Z ليست زاي أبداً بل /ts/ أو /dz/، والـ S تنقلب زاي بين صائتين في الشمال.",
      formulas: [
        { labelAr: "حرف Z", pattern: "z/zz → /ts/ (pizza, stazione) أو /dz/ (zero, zaino)" },
        { labelAr: "حرف S", pattern: "s + ساكن مجهور (b,d,g,l,m,n,r,v) → /z/ (sbaglio) | s+علّة بين صائتين → /z/ (casa)" },
      ],
      explanationAr: [
        "حرف (z) في الإيطالية يعني إما /ts/ (تْس) كما في (grazie, pizza, lezione) أو /dz/ (دْز) كما في (zero, azzurro, pranzo).",
        "لاحظ كيف تتحول الـ s إلى زاي /z/ قبل (b, d, g, l, m, n, r, v): (sbaglio, sveglia, musica, rosa).",
      ],
      soundCards: [
        { grapheme: "z / zz (/ts/)", ipa: "/ts/", arabicApprox: "تس", sampleWord: "grazie", sampleMeaningAr: "شكراً" },
        { grapheme: "z / zz (/dz/)", ipa: "/dz/", arabicApprox: "دز", sampleWord: "zero", sampleMeaningAr: "صفر" },
        { grapheme: "s + m/v/b", ipa: "/z/", arabicApprox: "ز", sampleWord: "sbaglio", sampleMeaningAr: "خطأ" },
      ],
      examples: [
        { target: "Grazie per la musica e la pizza azzurra.", phonetic: "/ˈɡrattsje per la ˈmuːzika e la ˈpittsa adˈdzurra/", ar: "شكراً على الموسيقى والبيتزا الزرقاء." },
      ],
      mistakes: [
        { wrong: "نطق grazie كـ غرازي", right: "grazie /ˈɡrattsje/", whyAr: "الـ z هنا تنطق /tts/ وليس زاي." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق الـ s في كلمة sbaglio؟", options: ["/s/", "/z/", "/ʃ/", "صامتة"], answerIndex: 1, explanationAr: "لأنها متبوعة بـ b المجهور." },
      ],
    },
    {
      id: "it-pron-b1-open-closed-eo",
      level: "B1",
      categoryTagAr: "الفتح والإغلاق",
      titleAr: "الفرق بين الفتح والإغلاق في E و O (è/é و ò/ó)",
      titleTarget: "Vocali E ed O aperte e chiuse",
      summaryAr: "الإيطالية القياسية تملك 7 صوائت لأن e و o تنقسمان لصوت مغلق وآخر مفتوح في المقاطع المنبورة.",
      formulas: [
        { labelAr: "E مغلقة vs مفتوحة", pattern: "e مغلقة /e/ (perché) vs مفتوحة /ɛ/ (caffè, è)" },
        { labelAr: "O مغلقة vs مفتوحة", pattern: "o مغلقة /o/ (sole) vs مفتوحة /ɔ/ (cuore, però)" },
      ],
      explanationAr: [
        "النبرات المكتوبة على آخر حرف تشير للفرق: النبرة الحادة (´) تعني صوتاً مغلقاً مثل (perché, ventitré)، والمنخفضة (`) تعني مفتوحاً مثل (caffè, città, cioè, però).",
        "أحياناً يفرق الفتح والإغلاق بين كلمتين: (pesca /ˈpeska/ صيد السمك مقابل pèsca /ˈpɛska/ خوخ).",
      ],
      soundCards: [
        { grapheme: "é vs è", ipa: "/e/ vs /ɛ/", arabicApprox: "إي مغلقة مقابل مفتوحة", sampleWord: "perché", sampleMeaningAr: "لماذا", contrastWord: "caffè", contrastMeaningAr: "قهوة" },
        { grapheme: "ó vs ò", ipa: "/o/ vs /ɔ/", arabicApprox: "أو مغلقة مقابل مفتوحة", sampleWord: "sole", sampleMeaningAr: "شمس" },
      ],
      examples: [
        { target: "Perché bevi il caffè senza zucchero?", phonetic: "/perˈke ˈbeːvi il kafˈfɛ ˈsentsa ˈtsukkero/", ar: "لماذا تشرب القهوة بدون سكر؟" },
      ],
      mistakes: [
        { wrong: "كتابة أو نطق perche بفتحة واسعة", right: "perché /perˈke/", whyAr: "اللاحقة -ché تأخذ دائماً e مغلقة ونبرة حادة." },
      ],
      quiz: [
        { promptAr: "ما نوع الـ e في كلمة caffè؟", options: ["مغلقة /e/", "مفتوحة /ɛ/", "شوا /ə/", "صامتة"], answerIndex: 1, explanationAr: "تحمل النبرة المفتوحة è فتُنطق /ɛ/." },
      ],
    },
    {
      id: "it-pron-b1-word-stress",
      level: "B1",
      categoryTagAr: "نبر الكلمات",
      titleAr: "أوزان النبر الثلاثة (Piana, Tronca, Sdrucciola)",
      titleTarget: "Accento tonico: parole piane, tronche e sdrucciole",
      summaryAr: "معظم الكلمات تنبر قبل الأخير، وبعضها الثالث من الآخر، بينما المنبورة في النهاية تأخذ علامة.",
      formulas: [
        { labelAr: "الأكثر شيوعاً", pattern: "Piana: قبل الأخير (a-MI-co, pa-RO-la)" },
        { labelAr: "الثالث من الآخر", pattern: "Sdrucciola: الثالث من الآخر (TE-le-fo-no, ME-di-co, MA-cchina)" },
        { labelAr: "الأخير (بعلامة)", pattern: "Tronca: الأخير وعليه حركة (cit-TÀ, vir-TÙ)" },
      ],
      explanationAr: [
        "نحو 80% من كلمات الإيطالية تُنبر على المقطع قبل الأخير (Piana) مثل (bambino, lavorare).",
        "غير أن الكثير من الصفات وأسماء العلم وأفعال الجمع الثالث (parlano, studiano) تنبر على المقطع الثالث من الآخر (Sdrucciola).",
        "أفراد أفعال الجمع (parlano = يتكلمون) يُنبرون دائماً في البداية (PAR-la-no) وليس قبل الأخير!",
      ],
      soundCards: [
        { grapheme: "Sdrucciola", ipa: "الثالث من الآخر", arabicApprox: "نبر مبكر", sampleWord: "telefono", sampleMeaningAr: "هاتف" },
        { grapheme: "-ano / -ono", ipa: "المقطع قبل اللاحقة", arabicApprox: "نبر على الجذر", sampleWord: "parlano", sampleMeaningAr: "هم يتكلمون" },
      ],
      examples: [
        { target: "I medici parlano al telefono nella città.", phonetic: "/i ˈmɛːditʃi ˈparlano al teˈlɛːfono nella tʃitˈta/", ar: "الأطباء يتحدثون على الهاتف في المدينة." },
      ],
      mistakes: [
        { wrong: "نطق parlano مثل par-LA-no", right: "PARlano /ˈparlano/", whyAr: "ضمير الجمع الغائب -ano/-ono لا يأخذ النبر في الإيطالية." },
      ],
      quiz: [
        { promptAr: "أين يقع النبر في الفعل studiano (هم يدرسون)؟", options: ["على المقطع الأخير", "على المقطع الأول STU", "على dia", "على no"], answerIndex: 1, explanationAr: "الفعل من نوع sdrucciola ينبر جذره: STU-dia-no." },
      ],
    },
    {
      id: "it-pron-b2-vowel-length-accent",
      level: "B2",
      categoryTagAr: "الإطالة التلقائية",
      titleAr: "إطالة الصائت المنبور في المقطع المفتوح",
      titleTarget: "Allungamento vocalico in sillaba aperta",
      summaryAr: "الصائت المنبور يطول تلقائياً إذا تلاه ساكن واحد فقط، ويقصر إذا تلاه ساكن مضعّف.",
      formulas: [
        { labelAr: "مقطع مفتوح", pattern: "ca-sa → /ˈkaːza/ (مد طويل في a الأولى)" },
        { labelAr: "مقطع مغلق", pattern: "cas-sa → /ˈkassa/ (a قصيرة أمام ss المشددة)" },
      ],
      explanationAr: [
        "هذا هو سر الموسيقى الغنائية الإيطالية! عندما يأتي الصائت منبوراً ومتبوعاً بساكن واحد فقط داخل الكلمة (amore, casa, pane) يمتد قليلاً بطبيعة الحال.",
        "وعندما يتبعه ساكن مشدد أو عنقود ساكن (palla, porta, pasta) ينقبض الصائت ليمنح المدة الزمنية للساكن المضعف.",
      ],
      soundCards: [
        { grapheme: "V منبورة مفتوحة", ipa: "/Vː/", arabicApprox: "إطالة موسيقية", sampleWord: "amore", sampleMeaningAr: "حب" },
      ],
      examples: [
        { target: "Questa casa ha una bella vista sul mare.", phonetic: "/ˈkwesta ˈkaːza a ˈuːna ˈbɛlla ˈvista sul ˈmaːre/", ar: "هذا المنزل له إطلالة جميلة على البحر." },
      ],
      mistakes: [
        { wrong: "تقليص كل الصوائت المنبورة لشدتها كالإسبانية", right: "تمديد الصائت المنبور في المقطع المفتوح", whyAr: "الطول النسبي يعطي الجرس الإيطالي المميز." },
      ],
      quiz: [
        { promptAr: "في أي كلمة يطول الصائت المنبور تلقائياً؟", options: ["notte", "fatto", "pane", "palla"], answerIndex: 2, explanationAr: "pane /ˈpaːne/ مقطع منبور مفتوح غير متبوع بتشديد." },
      ],
    },
    {
      id: "it-pron-b2-diphthongs-glide",
      level: "B2",
      categoryTagAr: "شبه الصوائت",
      titleAr: "الانزلاق الصوتي في (ia, ie, io, iu) و(ua, ue, ui, uo)",
      titleTarget: "Semivocali /j/ e /w/ nei dittonghi",
      summaryAr: "التمييز بين انزلاق i و u كأصوات سريعة وبين فصلهما عند النبر مثل (mio, zio).",
      formulas: [
        { labelAr: "انزلاق متصل", pattern: "piano /ˈpjaːno/ | cuore /ˈkwɔːre/ | buono /ˈbwɔːno/" },
        { labelAr: "انفصال منبور", pattern: "mi-o /ˈmiːo/ | vi-a /ˈviːa/ | pa-u-ra /paˈuːra/" },
      ],
      explanationAr: [
        "في (ieri, piano, uomo, acqua, guerra)، تنزلق i و u بسرعة لتصبحا /j/ و /w/ في نفس المقطع.",
        "أما في (mio, tuo, zio, farmacia) فالنبر يقع على الـ i أو u نفسها فتطول وتنفصل عن الصائت الذي يليها.",
      ],
      soundCards: [
        { grapheme: "uo / ue", ipa: "/wɔ / we/", arabicApprox: "وو / وي متصلة", sampleWord: "buono", sampleMeaningAr: "طيب" },
      ],
      examples: [
        { target: "Mio zio suona il piano ogni giorno.", phonetic: "/ˈmiːo ˈdziːo ˈswɔːna il ˈpjaːno ˈoɲɲi ˈdʒorno/", ar: "عمي يعزف البيانو كل يوم." },
      ],
      mistakes: [
        { wrong: "نطق buono كـ بو-أو-نو بثلاث مقاطع", right: "buono /ˈbwɔːno/", whyAr: "الأولى منزلقة /bwɔ/ في مقطع واحد." },
      ],
      quiz: [
        { promptAr: "كم مقطعاً في كلمة cuore (قلب)؟", options: ["ثلاثة", "مقطعان (cuo-re)", "أربعة", "مقطع واحد"], answerIndex: 1, explanationAr: "uo انزلاق واحد /kwɔ/." },
      ],
    },
    {
      id: "it-pron-c1-raddoppiamento",
      level: "C1",
      categoryTagAr: "تشديد الوصل",
      titleAr: "ظاهرة التضعيف التركيبي (Raddoppiamento Fonosintattico)",
      titleTarget: "Raddoppiamento fonosintattico",
      summaryAr: "كلمات قصيرة (a, e, o, ma, da, che, è, più) تشدّد الحرف الأول من الكلمة التي تليها!",
      formulas: [
        { labelAr: "تشديد الوصل", pattern: "a casa → /akˈkaːza/ | che fai → /kefˈfai/ | è vero → /ɛvˈveːro/" },
      ],
      explanationAr: [
        "في الإيطالية القياسية، حروف الجر والعطف أحادية المقطع (a, da, su, e, o, ma, se, che, tra, fra) والكلمات المنتهية بنبرة (città, è, più, così) تُضاعف ساكن الكلمة التالية نطقاً!",
        "لذلك تسمع الإيطالي يقول (a Roma = ar-Roma، و Vado a casa = Vado ak-kasa، و Come va? — Tutto bene? → È vero = Ev-vero).",
      ],
      soundCards: [
        { grapheme: "a / è / che + C", ipa: "CC", arabicApprox: "شدة على أول الكلمة التالية", sampleWord: "a casa", sampleMeaningAr: "إلى البيت /akˈkaːza/" },
      ],
      examples: [
        { target: "È vero che va a casa così presto?", phonetic: "/ɛvˈveːro kevˈva akˈkaːza koˈzipˈprɛsto/", ar: "هل صحيح أنه ذاهب للبيت مبكراً هكذا؟" },
      ],
      mistakes: [
        { wrong: "إهمال التضعيف في العبارات الشائعة جداً مثل a casa و va bene", right: "va bene /vabˈbɛːne/", whyAr: "فهم وتطبيق هذا التضعيف يعطي طلاقة أهل الوسط والجنوب." },
      ],
      quiz: [
        { promptAr: "ماذا يحدث لنطق الكلمة بعد حرف الجر a في عبارة a Milano؟", options: ["تسقط الـ a", "يُشدد الميم ليصبح /ammiˈlaːno/", "ينطق m بصمت", "تضاف همزة قطع"], answerIndex: 1, explanationAr: "القاعدة الصوتية تشدد الساكن الأول بعد a." },
      ],
    },
    {
      id: "it-pron-c1-homographs-e-o",
      level: "C1",
      categoryTagAr: "دقائق المعنى",
      titleAr: "المتجانسات الكتابية المختلفة بالفتح والإغلاق و S/Z",
      titleTarget: "Omografi differenziati da timbro e sonorità",
      summaryAr: "كلمات متطابقة في الكتابة يفرّق بينها المتكلم المتقن بدرجة فتح الصائت فقط.",
      formulas: [
        { labelAr: "ثنائيات شهيرة", pattern: "venti (/ˈventi/ عشرون vs /ˈvɛnti/ رياح) | botte (/ˈbotte/ برميل vs /ˈbɔtte/ ضربات)" },
      ],
      explanationAr: [
        "رغم عدم وضع حركات داخل الكلمة، يعرف السامع فرق المعنى من النبرة والفتح: (legge /ˈleddʒe/ قانون مقابل /ˈlɛddʒe/ يقرأ).",
        "وكذلك (razza /ˈrattsa/ عرق/جنس مقابل /ˈraddza/ سمك الراي) و(foro /ˈfoːro/ ثقب مقابل /ˈfɔːro/ منتدى).",
      ],
      soundCards: [
        { grapheme: "venti", ipa: "/e/ vs /ɛ/", arabicApprox: "مغلقة (20) vs مفتوحة (رياح)", sampleWord: "venti", sampleMeaningAr: "عشرون / رياح" },
      ],
      examples: [
        { target: "La legge non legge i venti forti.", phonetic: "/la ˈleddʒe non ˈlɛddʒe i ˈvɛnti ˈfɔrti/", ar: "القانون لا يقرأ الرياح القوية." },
      ],
      mistakes: [
        { wrong: "نطق è (فعل يكون) و e (حرف العطف و) بنفس الصوت", right: "è /ɛ/ vs e /e/", whyAr: "أداة العطف e مغلقة دائماً بينما الفعل è مفتوح." },
      ],
      quiz: [
        { promptAr: "ما الفرق الصوتي بين e (و) و è (يكون)؟", options: ["الأولى مغلقة /e/ والثانية مفتوحة /ɛ/", "كلاهما نفس الصوت", "الأولى صامتة", "الثانية تُشدد مع التاء"], answerIndex: 0, explanationAr: "تطابق هذه القاعدة نطق الفعل المفتوح مقابل العطف المغلق." },
      ],
    },
    {
      id: "it-pron-c2-elision-truncation",
      level: "C2",
      categoryTagAr: "الترخيم والوصل",
      titleAr: "الترخيم والاختزال الصوتي (Elisione e Troncamento)",
      titleTarget: "Elisione, troncamento e fluidità naturale",
      summaryAr: "حذف الصائت الأخير قبل كلمات أو أسماء معينة لحفظ انسياب الجملة الإيطالية الراقية.",
      formulas: [
        { labelAr: "إسقاط صائت", pattern: "un bel giorno (بدل bello) | dottor Rossi (بدل dottore) | c'è / l'amico" },
      ],
      explanationAr: [
        "الإيطالي يتجنب التوقف أو تعارض المقاطع بإسقاط صائت النهاية أحياناً بدون حتى فاصلة علوية (Troncamento): (signor Marco, un buon caffè, andar via, voler bene).",
        "تعرّفك على متى تسقط النهاية في الكلام السريع (farcela, andarsene, un'altra volta) يحسّن النطق والإدراك السمعي بمستوى C2.",
      ],
      soundCards: [
        { grapheme: "bel / buon", ipa: "Troncamento", arabicApprox: "إسقاط o/lo الأخيرة", sampleWord: "buon giorno", sampleMeaningAr: "صباح الخير" },
      ],
      examples: [
        { target: "Il signor Rossi ha preso un buon caffè prima di andar via.", phonetic: "/il siɲˈɲor ˈrossi a ˈpreːzo um ˈbwɔŋ kafˈfɛ ˈpriːma di anˈdar ˈviːa/", ar: "السيد روسي شرب قهوة طيبة قبل أن يرحل." },
      ],
      mistakes: [
        { wrong: "تثبيت bello و grande و signore في كل المواضع", right: "bel libro, gran caldo, signor Marco", whyAr: "الاختزال يجعل التركيب أنيقاً وطبيعياً." },
      ],
      quiz: [
        { promptAr: "ما الظاهرة في قول signor Paolo بدل signore Paolo؟", options: ["تشديد", "Troncamento (ترخيم/حذف الصائت النهائي)", "إمالة", "سكتة"], answerIndex: 1, explanationAr: "حذف الصائت النهائي دون أبوستروف بعد l, n, r." },
      ],
    },
    {
      id: "it-pron-c2-prosody-melody",
      level: "C2",
      categoryTagAr: "الموسيقى الإيطالية",
      titleAr: "النغمة الغنائية الإيطالية والضغط العاطفي في العبارة",
      titleTarget: "Prosodia italiana e modulazione espressiva",
      summaryAr: "إتقان المدى النغمي الصاعد والهابط للإيطالية وتمييز نبرة الاستفهام المنفي والتعجب.",
      formulas: [
        { labelAr: "سؤال إيطالي", pattern: "صعود تدريجي نحو نهاية الفعل أو المعلومة ثم ارتفاع أو هبوط مميز" },
      ],
      explanationAr: [
        "الإيطالية من أكثر اللغات تعبيراً بالتنغيم؛ فالكلمة النهائية لا تذوب في همس كالأمريكية بل تظل واضحة الحركة (a, e, i, o).",
        "في الأسئلة بدون أداة مثل (Non vieni con noi?) تبدأ الطبقة متوسطة ثم ترتفع بانسياب على آخر مقطع منبور ثم النهاية.",
      ],
      soundCards: [
        { grapheme: "Final Vowel", ipa: "واضح دائماً", arabicApprox: "بلا تلاشي في النهاية", sampleWord: "Davvero?", sampleMeaningAr: "حقاً؟" },
      ],
      examples: [
        { target: "Ma davvero non vieni con noi stasera?", phonetic: "/ma davˈveːro nom ˈvjɛːni kon ˈnoi staˈseːra/", ar: "أحقاً لن تأتي معنا الليلة؟" },
      ],
      mistakes: [
        { wrong: "بلع الصوائت الأخيرة في casa أو notte إلى شوا", right: "إظهار الفتحة والكسرة الأخيرة بصفاء تام", whyAr: "الصائت الأخير يحمل علامة الإفراد والجمع والمذكر والمؤنث." },
      ],
      quiz: [
        { promptAr: "ما الخطأ الأكثر شيوعاً لدى المتعلم في آخر الكلمة الإيطالية؟", options: ["إطالتها جداً", "تحويل الصائت الأخير لشوا مبهمة كالإنجليزية", "إبداله بنون", "تشديده"], answerIndex: 1, explanationAr: "الصائت الأخير يجب أن يبقى صافياً لدلالته النحوية (o/a/i/e)." },
      ],
    },
  ],
};
