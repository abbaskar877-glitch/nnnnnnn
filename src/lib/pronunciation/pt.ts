import type { LanguagePronunciationCurriculum } from "./types";

export const PT_PRONUNCIATION: LanguagePronunciationCurriculum = {
  lang: "pt",
  nameAr: "البرتغالية",
  nativeName: "Português",
  flag: "🇧🇷",
  dir: "ltr",
  overviewAr:
    "منهج قواعد النطق البرتغالي (A1–C2): الصوائت الأنفية (ã, ão, õe, -m النهائية)، الحروف المركبة (lh, nh, ch, qu, gu)، تليين (t/d) قبل i في البرازيل، وصوت R الحلقي مقابل المنقور.",
  rules: [
    {
      id: "pt-pron-a1-digraphs",
      level: "A1",
      categoryTagAr: "الحروف المركبة",
      titleAr: "المركبات الأساسية (lh, nh, ch, qu, gu, ç)",
      titleTarget: "Dígrafos portugueses (lh, nh, ch, ç)",
      summaryAr: "التركيب ch يُلفظ شيناً، و lh لام مليّنة، و nh نون مليّنة، و ç سين صافية.",
      formulas: [
        { labelAr: "المركبات", pattern: "ch → /ʃ/ (chave) | lh → /ʎ/ (filho) | nh → /ɲ/ (vinho)" },
        { labelAr: "الـ Ç والـ Q", pattern: "ç → /s/ (coração) | qu+e/i → /k/ | qu+a/o → /kw/" },
      ],
      explanationAr: [
        "التركيب (ch) ينطق شيناً صافية كالفرنسية (chá = شاي، chuva = مطر) ولا ينطق (تش).",
        "التركيب (lh) يدمج اللام بالياء (mulher, trabalho)، و(nh) يدمج النون بالياء كـ ñ الإسبانية (manhã, dinheiro).",
        "الـ (ç) تضمن صوت /s/ قبل a, o, u ولا تأتي أبداً في بداية الكلمة.",
      ],
      soundCards: [
        { grapheme: "ch", ipa: "/ʃ/", arabicApprox: "ش", sampleWord: "chave", sampleMeaningAr: "مفتاح" },
        { grapheme: "lh", ipa: "/ʎ/", arabicApprox: "ليَ ناعمة", sampleWord: "filho", sampleMeaningAr: "ابن" },
        { grapheme: "nh", ipa: "/ɲ/", arabicApprox: "نيَ", sampleWord: "vinho", sampleMeaningAr: "نبيذ" },
        { grapheme: "ç", ipa: "/s/", arabicApprox: "س", sampleWord: "maçã", sampleMeaningAr: "تفاحة" },
      ],
      examples: [
        { target: "Meu filho trabalha de manhã com a chave.", phonetic: "/mew ˈfiʎu tɾaˈbaʎɐ dʒi mɐˈɲɐ̃ kõ ɐ ˈʃavi/", ar: "ابني يعمل صباحاً بالمفتاح." },
      ],
      mistakes: [
        { wrong: "نطق ch كـ تش", right: "chuva /ˈʃuvɐ/", whyAr: "التركيب ch دائماً /ʃ/ في البرتغالية." },
      ],
      quiz: [
        { promptAr: "ما يقابل التركيب nh في الإسبانية؟", options: ["ll", "ñ", "ch", "rr"], answerIndex: 1, explanationAr: "الـ nh البرتغالية تطابق ñ الإسبانية." },
      ],
    },
    {
      id: "pt-pron-a1-nasal-vowels",
      level: "A1",
      categoryTagAr: "الصوائت الأنفية",
      titleAr: "الغُنّة البرتغالية والمدّة (ã, ão, õe, -m / -n)",
      titleTarget: "Vogais e ditongos nasais (ã, ão, õe)",
      summaryAr: "المدّة (~) تحوّل الصائت لغنّة أنفية واضحة، والميم النهائية في (com, bem) لا تُغلق الشفتين!",
      formulas: [
        { labelAr: "الصوائت المموجة", pattern: "ão → /ɐ̃w̃/ (não, pão) | õe → /õj̃/ (corações) | ãe → /ɐ̃j̃/ (mãe)" },
        { labelAr: "الميم النهائية", pattern: "-am → /ɐ̃w̃/ | -em → /ẽj̃/ | -om → /õ/ (M صامتة شفاهياً!)" },
      ],
      explanationAr: [
        "الرمز (~) اسمه til ويجعل الصوت يخرج من الأنف: أشهرها (não لا، pão خبز، coração قلب).",
        "أكبر خدعة إملائية للمبتدئين: حرف (m) في آخر الكلمة (bom, sim, bem, falam) لا تنطبق عليه الشفتان أبداً؛ بل يحوّل الصائت السابق لأنفي ويسقط!",
      ],
      soundCards: [
        { grapheme: "ão", ipa: "/ɐ̃w̃/", arabicApprox: "آوْ أنفية", sampleWord: "não", sampleMeaningAr: "لا" },
        { grapheme: "õe / ãe", ipa: "/õj̃ / ɐ̃j̃/", arabicApprox: "أُوي / آي أنفية", sampleWord: "mãe", sampleMeaningAr: "أم" },
        { grapheme: "-m (نهائي)", ipa: "أنفي", arabicApprox: "بلا إطباق الشفتين", sampleWord: "bem", sampleMeaningAr: "بخير /bẽj̃/" },
      ],
      examples: [
        { target: "Minha mãe não come pão nem ontem.", phonetic: "/ˈmiɲɐ mɐ̃j̃ nɐ̃w̃ ˈkɔmi pɐ̃w̃ nẽj̃ ˈõtẽj̃/", ar: "أمي لا تأكل الخبز ولا حتى أمس." },
      ],
      mistakes: [
        { wrong: "إغلاق الشفتين بالميم في bom أو sim", right: "bom /bõ/, sim /sĩ/", whyAr: "m في آخر الكلمة علامة أنفية فقط وليست ميم شفهية." },
      ],
      quiz: [
        { promptAr: "ماذا يفعل حرف m في نهاية كلمة viagem؟", options: ["ينطق ميماً مشددة", "يجعل الصائت e أنفياً ويسقط نطقه الشفهي", "يحذف المقطع الأخير", "ينطق نوناً صريحة"], answerIndex: 1, explanationAr: "الميم في آخر الكلمات البرتغالية تجعل الصائت أنفياً." },
      ],
    },
    {
      id: "pt-pron-a2-ti-di-palatal",
      level: "A2",
      categoryTagAr: "تليين الصوامت",
      titleAr: "تليين (T / D) إلى (تش / دج) في البرازيل وتخفيف E/O النهائيتين",
      titleTarget: "Palatalização de T/D e redução final",
      summaryAr: "قبل صوت الياء (i أو e النهائية المخففة) تنقلب t و d في البرازيل إلى /tʃ/ و /dʒ/.",
      formulas: [
        { labelAr: "E و O نهائيتان", pattern: "-e غير منبورة → /i/ (leite) | -o غير منبورة → /u/ (livro)" },
        { labelAr: "التليين البرازيلي", pattern: "t + /i/ → /tʃi/ (noite, tia) | d + /i/ → /dʒi/ (dia, cidade)" },
      ],
      explanationAr: [
        "حرف (e) في آخر الكلمة إذا لم يكن منبوراً ينقلب لصوت كسرة خفيفة /i/، وحرف (o) ينقلب لضمة خفيفة /u/: فـ (menino) تُقرأ /meˈninu/.",
        "ولأن (-e) النهائية صارت /i/، تنقلب الـ t/d قبلها في معظم البرازيل تلقائياً: (noite = نُوي-تشي)، (dia = دجيا)، (cidade = سيدادجي)!",
      ],
      soundCards: [
        { grapheme: "di / -de", ipa: "/dʒi/", arabicApprox: "دجي", sampleWord: "dia", sampleMeaningAr: "يوم" },
        { grapheme: "ti / -te", ipa: "/tʃi/", arabicApprox: "تشي", sampleWord: "noite", sampleMeaningAr: "ليل" },
        { grapheme: "-o (نهائي)", ipa: "/u/", arabicApprox: "ضمة", sampleWord: "tudo", sampleMeaningAr: "كل شيء" },
      ],
      examples: [
        { target: "Bom dia! Tudo bem nesta cidade?", phonetic: "/bõ ˈdʒiɐ ˈtudu bẽj̃ ˈnɛstɐ siˈdadʒi/", ar: "صباح الخير! هل كل شيء بخير في هذه المدينة؟" },
      ],
      mistakes: [
        { wrong: "نطق tudo بفتح التاء والواو أو dia كـ ديا صلبة في البرازيلية", right: "tudo /ˈtudu/, dia /ˈdʒiɐ/", whyAr: "الـ o غير المنبورة تضُم والـ d قبل i تتعجّم." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق كلمة leite (حليب) في البرتغالية البرازيلية؟", options: ["/ˈlejte/", "/ˈlejtʃi/", "/ˈlejsi/", "/ˈlejti/"], answerIndex: 1, explanationAr: "e النهائية تقلب /i/ فتتحول t إلى /tʃ/." },
      ],
    },
    {
      id: "pt-pron-a2-r-variants",
      level: "A2",
      categoryTagAr: "تحولات الراء",
      titleAr: "أصوات الراء البرتغالية: الراء القوية (R/RR) مقابل الخفيفة",
      titleTarget: "R forte (gutural) vs R brando (/ɾ/)",
      summaryAr: "في أول الكلمة ومع RR تنطق الراء في البرتغالية من الحلق (مثل الغين/الهاء/الخاء اللطيفة)!",
      formulas: [
        { labelAr: "R القوية", pattern: "#r (rio) | rr (carro) | بعد l/n/s → /ʁ/ أو /h/ أو /x/" },
        { labelAr: "R الخفيفة", pattern: "V + r + V (caro) | عنقود Cr (prato) → /ɾ/ نقرة واحدة" },
      ],
      explanationAr: [
        "الفرق بين (caro غالي) و(carro سيارة) ضخم: الأولى راء منقورة باللسان كالإسبانية /ɾ/، والثانية تنطق من الحلق أو الهاء الاحتكاكية /x/ أو /h/ في البرازيل!",
        "لذلك كلمة (Rio) تُسمع في ريو دي جانيرو مثل (هيو/خيو الخفيفة) و(rua شارع) تبدأ بنفس الصوت الحلقي.",
      ],
      soundCards: [
        { grapheme: "r- / rr", ipa: "/x ~ h ~ ʁ/", arabicApprox: "خ خفيفة / هـ حلقية", sampleWord: "carro", sampleMeaningAr: "سيارة", contrastWord: "caro", contrastMeaningAr: "غالي /ɾ/" },
      ],
      examples: [
        { target: "O carro vermelho corre na rua do Rio.", phonetic: "/u ˈkahu veʁˈmeʎu ˈkɔhi nɐ ˈhuɐ du ˈhiu/", ar: "السيارة الحمراء تجري في شارع ريو." },
      ],
      mistakes: [
        { wrong: "نطق R في Rio كالراء العربية المكررة", right: "Rio /ˈhiu ~ ˈʁiu/", whyAr: "في بداية الكلمة ومع rr تتحول لصوت حلقي/لهاوي." },
      ],
      quiz: [
        { promptAr: "في أي كلمة تنطق الراء بنقرة واحدة للسان /ɾ/؟", options: ["rato", "carro", "barato", "rua"], answerIndex: 2, explanationAr: "لأن r المفردة واقعة بين صائتين (barato)." },
      ],
    },
    {
      id: "pt-pron-b1-l-vocalization-s",
      level: "B1",
      categoryTagAr: "تحولات السواكن",
      titleAr: "اللام الأخيرة (/w/) وتحولات حرف (S) وحرف (X)",
      titleTarget: "Vocalização do L final, S e X",
      summaryAr: "اللام آخر المقطع في البرازيل تنقلب واواً (Brasil = Braziw)، وحرف X له 4 أصوات.",
      formulas: [
        { labelAr: "L نهائي/قبل ساكن", pattern: "-l → /w/ في البرازيل (Brasil, sol, fácil, alto)" },
        { labelAr: "حالات X", pattern: "شين /ʃ/ (caixa) | زاي /z/ (exame) | كس /ks/ (táxi) | س /s/ (próximo)" },
      ],
      explanationAr: [
        "إذا انتهى المقطع بحرف (l) مثل (Brasil, azul, futebol, papel, animal) تنطق اللام في البرازيل واواً صريحة /w/: فكلمة (mal سيء) و(mau سيء) متساويتان نطقاً!",
        "حرف (s) بين صائتين يتحول إلى /z/ (casa, coisa)، وعند التلاقي مع ساكن مهموس يبقى /s/ (أو /ʃ/ في ريو ولشبونة).",
      ],
      soundCards: [
        { grapheme: "-l (آخر مقطع)", ipa: "/w/", arabicApprox: "و", sampleWord: "Brasil", sampleMeaningAr: "البرازيل /bɾaˈziw/" },
        { grapheme: "x (الأكثر شيوعاً)", ipa: "/ʃ/", arabicApprox: "ش", sampleWord: "abacaxi", sampleMeaningAr: "أناناس" },
        { grapheme: "ex + V", ipa: "/z/", arabicApprox: "ز", sampleWord: "exemplo", sampleMeaningAr: "مثال" },
      ],
      examples: [
        { target: "O futebol no Brasil é fácil de gostar.", phonetic: "/u futʃiˈbɔw nu bɾaˈziw ɛ ˈfasiw dʒi ɡosˈtaʁ/", ar: "كرة القدم في البرازيل سهلٌ أن تحبها." },
      ],
      mistakes: [
        { wrong: "نطق ex- في exemplo بصوت شين", right: "exemplo /eˈzẽplu/", whyAr: "التركيب ex متبوعاً بصائت يُنطق دائماً /z/." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق اللام في كلمة jornal باللهجة البرازيلية؟", options: ["لام مرققة", "كصوت واو /w/ (جورناو)", "لام صامتة", "نون"], answerIndex: 1, explanationAr: "تتحول كل L في نهاية المقطع بالبرازيل إلى /w/." },
      ],
    },
    {
      id: "pt-pron-b1-stress-accents",
      level: "B1",
      categoryTagAr: "النبر والنبرات",
      titleAr: "النبر المكتوب والفرق بين النبرة الحادة (´) والقبعة (^)",
      titleTarget: "Acentuação: agudo (´) vs circunflexo (^)",
      summaryAr: "علامة ´ تفتح الصائت، وعلامة ^ تغلقه، كما تحفظان موضع النبر في الكلمة.",
      formulas: [
        { labelAr: "حركات الصائت", pattern: "á/é/ó → مفتوح (/a, ɛ, ɔ/) | â/ê/ô → مغلق (/ɐ, e, o/)" },
        { labelAr: "قاعدة النبر", pattern: "منتهية بـ a,e,o,(s,m,ns) ← قبل الأخير | بـ i,u,r,l,z ← الأخير" },
      ],
      explanationAr: [
        "نبرة (^) اسمها circunflexo وتغلق الصائت وتقصره قليلاً: قارن بين (avó /aˈvɔ/ جدة المفتوحة) و(avô /aˈvo/ جدّ المغلق)!",
        "انتبه: النهاية (-am) في الأفعال تجعل النبر قبل الأخير (FA-lam = يتكلمون)، أما (-ão) فتنبر الأخير (fa-LÃO = سيتكلمون).",
      ],
      soundCards: [
        { grapheme: "ó vs ô", ipa: "/ɔ/ vs /o/", arabicApprox: "مفتوحة vs مغلقة", sampleWord: "avó", sampleMeaningAr: "جدة", contrastWord: "avô", contrastMeaningAr: "جد" },
      ],
      examples: [
        { target: "Meu avô e minha avó tomam café na estação.", phonetic: "/mew aˈvo i ˈmiɲɐ aˈvɔ ˈtomɐ̃w̃ kaˈfɛ nɐ istaˈsɐ̃w̃/", ar: "جدي وجدتي يشربان القهوة في المحطة." },
      ],
      mistakes: [
        { wrong: "نطق falaram و falarão بنفس النبر", right: "fa-LA-ram (تحدثوا) vs fa-la-RÃO (سيتحدثون)", whyAr: "فرق النبر يفصل الزمن الماضي عن المستقبل." },
      ],
      quiz: [
        { promptAr: "ما الفرق بين você و avó؟", options: ["ê مغلقة و ó مفتوحة", "كلاهما مفتوح", "كلاهما مغلق", "النبر مختلف"], answerIndex: 0, explanationAr: "القبعة ^ تدل على الإغلاق والـ ´ على الفتح." },
      ],
    },
    {
      id: "pt-pron-b2-br-vs-pt",
      level: "B2",
      categoryTagAr: "البرازيل والبرتغال",
      titleAr: "الفروق الكبرى بين البرتغالية البرازيلية والأوروبية",
      titleTarget: "Português Brasileiro vs Português Europeu",
      summaryAr: "الأوروبية تبتلع الصوائت غير المنبورة وتحوّل الـ s النهائية لـ ش، بينما البرازيلية تفتح المقاطع.",
      formulas: [
        { labelAr: "الأوروبية", pattern: "-e غير منبورة تسقط (/ɨ/ أو Ø) | s نهاية المقطع → /ʃ/ | l نهائية → /ɫ/" },
        { labelAr: "البرازيلية", pattern: "t+i/d+i → /tʃ, dʒ/ | صوائت مفتوحة واضحة | l نهائية → /w/" },
      ],
      explanationAr: [
        "في لشبونة قد تُسمع كلمة (telefone) قصيرة ومضغوطة لأن الصوائت غير المنبورة تذوب (telef'n)، أما في ساو باولو فتظهر المقاطع بوضوح إيقاعي.",
        "كذلك الـ s في آخر الكلمة أو قبل ساكن (festa, dois) تنطق /ʃ/ (أو /ʒ/ قبل مجهور) في البرتغال وفي ريو دي جانيرو.",
      ],
      soundCards: [
        { grapheme: "-s (أوروبا/ريو)", ipa: "/ʃ / ʒ/", arabicApprox: "ش / ج رخوة", sampleWord: "dois livros", sampleMeaningAr: "كتابان" },
      ],
      examples: [
        { target: "Os dois estudantes estão na escola.", phonetic: "/uʃ dojʃ iʃtuˈdɐ̃tʃiʃ iʃˈtɐ̃w̃ nɐ iʃˈkɔlɐ/", ar: "الطالبان الاثنان في المدرسة." },
      ],
      mistakes: [
        { wrong: "توقع أن البرازيلية والأوروبية لهجتان متطابقتان في السمع", right: "إتقان مفاتيح التحول بينهما سماعياً", whyAr: "التركيب الإملائي واحد لكن درجة اختزال الصوائت مختلفة جذرياً." },
      ],
      quiz: [
        { promptAr: "ماذا يحدث للحرف s في نهاية كلمة livros في البرتغال وريو دي جانيرو؟", options: ["يسقط كالفرنسية", "يتحول لصوت الشين /ʃ/", "يتحول لـ /z/", "ينطق ثاء"], answerIndex: 1, explanationAr: "الشفرة الصفيرية في الأوروبية واللهجة الكاريوكا تنطقها /ʃ/." },
      ],
    },
    {
      id: "pt-pron-b2-epenthesis",
      level: "B2",
      categoryTagAr: "فك التقاء السواكن",
      titleAr: "الصائت الوسيط الدخيل (Epêntese) في البرازيل (pneu, psicologia, internet)",
      titleTarget: "Epêntese vocálica no português brasileiro",
      summaryAr: "البرتغالية البرازيلية لا تقبل السواكن المقفلة آخر الكلمة فتضيف كسرة خفيفة /i/ نطقياً.",
      formulas: [
        { labelAr: "كسر التقاء الساكنين", pattern: "pneu → /piˈnew/ | advogado → /adʒivoˈɡadu/ | internet → /ĩteʁˈnɛtʃi/" },
      ],
      explanationAr: [
        "عند وجود حرف p, b, t, d, k, g ساكناً قبل ساكن آخر أو في آخر كلمة دخيلة، يدرج البرازيلي كسرة لطيفة /i/: (ritmo = هيتشيمو، laptop = لابيتوبي، pneu = بينيو).",
      ],
      soundCards: [
        { grapheme: "ps / pn / dv", ipa: "/pi / dʒi/", arabicApprox: "إضافة كسرة خفيفة", sampleWord: "advogado", sampleMeaningAr: "محامٍ" },
      ],
      examples: [
        { target: "O advogado usa a internet no laptop.", phonetic: "/u adʒivoˈɡadu ˈuzɐ ɐ ĩteʁˈnɛtʃi nu lapiˈtɔpi/", ar: "المحامي يستخدم الإنترنت على الحاسوب." },
      ],
      mistakes: [
        { wrong: "تعسّر نطق advogado بدون كسرة وسطية في البرازيل", right: "/adʒivoˈɡadu/", whyAr: "الكسر السلس قاعدة تلقائية في المنطوق البرازيلي." },
      ],
      quiz: [
        { promptAr: "كيف ينطق البرازيليون كلمة ritmo؟", options: ["/ˈʁitmo/", "/ˈhitʃimu/", "/ˈʁɪtm/", "/ˈritʃmo/"], answerIndex: 1, explanationAr: "إدراج الكسرة الخفيفة يحوّل t لقابل التليين /tʃi/." },
      ],
    },
    {
      id: "pt-pron-c1-sandhi-elision",
      level: "C1",
      categoryTagAr: "الربط المتصل",
      titleAr: "الوصل الخارجي واندماج الصوائت (Sândi Externo)",
      titleTarget: "Fusão vocálica e elisão entre palavras",
      summaryAr: "انصهار الصائت النهائي مع الصائت التالي وتلاشي صائت الأداة في الحديث الطبيعي.",
      formulas: [
        { labelAr: "إلغاء وتداخل", pattern: "a água → /ˈaɡwɐ/ | tudo isso → /ˈtudwisu/ | para o → pro" },
      ],
      explanationAr: [
        "حرف الجر (para) في المحادثة يختصر غالباً إلى (pra / pro) مثل (Vou pro trabalho).",
        "عندما تنتهي الكلمة بـ (a) غير منبورة وتليها (a/e/o) يحدث دمج سلس: (a amiga → /aˈmiɡɐ/, casa antiga → /kazɐ̃ˈtʃiɡɐ/).",
      ],
      soundCards: [
        { grapheme: "para + o/a", ipa: "pro / pra", arabicApprox: "برو / برا", sampleWord: "para a casa", sampleMeaningAr: "إلى البيت" },
      ],
      examples: [
        { target: "Eu vou pra casa agora com tudo isso.", phonetic: "/ew vow pɾɐ ˈkazɐ ˈɡɔɾɐ kõ ˈtudwisu/", ar: "أنا ذاهب للبيت الآن مع كل هذا." },
      ],
      mistakes: [
        { wrong: "التكلف بفصل para a ببطء في حوار يومي", right: "pra /pɾɐ/", whyAr: "الاختصار الشفهي قياسي في الحديث العادي." },
      ],
      quiz: [
        { promptAr: "ما الاختصار الصوتي المعتاد لعبارة para o؟", options: ["pau", "pro", "paro", "po"], answerIndex: 1, explanationAr: "تندمج إلى /pɾu/." },
      ],
    },
    {
      id: "pt-pron-c1-metaphony",
      level: "C1",
      categoryTagAr: "تغيّر الجذر",
      titleAr: "ظاهرة الميتافونيا: تغيّر (o) المغلقة لمفتوحة في الجمع والتأنيث",
      titleTarget: "Metafonia nominal (novo → novos / nova)",
      summaryAr: "كلمات كثيرة يتبدّل صوت الـ o فيها من مغلق /o/ في المفرد المذكر إلى مفتوح /ɔ/ في الجمع والمؤنث!",
      formulas: [
        { labelAr: "تبدل الميتافونيا", pattern: "novo /ˈnovu/ → nova /ˈnɔvɐ/ · novos /ˈnɔvus/" },
        { labelAr: "أمثلة أخرى", pattern: "olho (/o/) → olhos (/ɔ/) | ovo (/o/) → ovos (/ɔ/) | povo → povos" },
      ],
      explanationAr: [
        "هذه واحدة من أدق علامات الإتقان C1! في مفرد (o olho العين، o ovo البيضة، novo جديد) تُنطق o المنبورة مغلقة /o/.",
        "بمجرد وضع الكلمة في الجمع أو التأنيث تنفتح فجأة إلى /ɔ/: (os olhos = أوْلْيُوش، os ovos = أوفوش، novas = نوفاش)!",
      ],
      soundCards: [
        { grapheme: "o → ó (جمع)", ipa: "/o/ → /ɔ/", arabicApprox: "مغلقة بالمفرد، مفتوحة بالجمع", sampleWord: "novo", sampleMeaningAr: "جديد /o/", contrastWord: "novos", contrastMeaningAr: "جدد /ɔ/" },
      ],
      examples: [
        { target: "Comprei um ovo novo e dois ovos novos.", phonetic: "/kõˈpɾej ũ ˈovu ˈnovu i dojʃ ˈɔvus ˈnɔvus/", ar: "اشتريت بيضة جديدة وبيضتين جديدتين." },
      ],
      mistakes: [
        { wrong: "نطق novos بنفس الـ o المغلقة في novo", right: "novo /ˈnovu/ vs novos /ˈnɔvus/", whyAr: "الميتافونيا أساسية في التمييز الصوتي الطبيعي." },
      ],
      quiz: [
        { promptAr: "أي كلمة تحمل o مفتوحة /ɔ/؟", options: ["novo", "olho", "ovos", "fogo"], answerIndex: 2, explanationAr: "الجمع ovos تنفتح فيه o إلى /ˈɔvus/." },
      ],
    },
    {
      id: "pt-pron-c2-verb-contractions",
      level: "C2",
      categoryTagAr: "الاختزال الشفهي",
      titleAr: "الاختزالات الصوتية المتقدمة في المحادثة البرازيلية",
      titleTarget: "Contrações orais avançadas (tá, cê, tô)",
      summaryAr: "فهم اختصارات estar و você في النطق السريع (تَوْ، تا، سي، نُوم) عند الاستماع المتقدم.",
      formulas: [
        { labelAr: "estar", pattern: "estou → tô | está → tá | estamos → tamo" },
        { labelAr: "não + é / você", pattern: "você → cê | não é → né | vamos embora → vambora" },
      ],
      explanationAr: [
        "مليون متحدث في البرازيل يقول يومياً (Tô bem, cê tá aí?، و Tudo bem, né؟) بدلاً من الصيغة الكتابية الطويلة.",
        "كذلك حرف الجر (em) يندمج مع النكرة: (em um → num) و(em uma → numa).",
      ],
      soundCards: [
        { grapheme: "estou / está", ipa: "tô / tá", arabicApprox: "تُو / تا", sampleWord: "tá bom", sampleMeaningAr: "حسناً" },
      ],
      examples: [
        { target: "Você está indo? → Cê tá indo, né?", phonetic: "/se ta ˈĩdu nɛ/", ar: "أنت ذاهب، أليس كذلك؟" },
      ],
      mistakes: [
        { wrong: "العجز عن التقاط cê و tá في الأفلام والحوارات", right: "التمييز الدقيق بين الفصيح المكتوب والمختصر الشفهي", whyAr: "الإلمام بالاختصارات يفتح أبواب الفهم الطبيعي الكامل." },
      ],
      quiz: [
        { promptAr: "ماذا تختصر كلمة tá في الحديث البرازيلي السريع؟", options: ["também", "está", "tarde", "tanto"], answerIndex: 1, explanationAr: "تسقط المقطع الأول es- من está." },
      ],
    },
    {
      id: "pt-pron-c2-prosody",
      level: "C2",
      categoryTagAr: "التنغيم البرازيلي",
      titleAr: "الاستعلاء النغمي واللطف الموسيقي في البرتغالية",
      titleTarget: "Entoação musical, perguntas e redução estilística",
      summaryAr: "ضبط الموجة النغمية المميزة للبرتغالية في الأسئلة والتأكيد الإيقاعي.",
      formulas: [
        { labelAr: "السؤال", pattern: "ارتفاع ثم قفزة مميزة على المقطع الأخير المنبور" },
      ],
      explanationAr: [
        "السؤال الخالي من أداة استفهام (Você gosta?) يرتفع بوضوح في آخر كلمة؛ أما السؤال بأداة (Onde você mora?) فيهبط في النهاية مع إبقاء الأداة مرفوعة.",
        "تمنح الغُنّة وإيقاع الـ /dʒi/ والمدّة الطويلة للكلمة المنبورة لحناً متموجاً خاصاً للبرتغالية.",
      ],
      soundCards: [
        { grapheme: "Pergunta", ipa: "↗↘", arabicApprox: "موجة نغمية مرتفعة", sampleWord: "Sério?", sampleMeaningAr: "حقاً؟" },
      ],
      examples: [
        { target: "Onde você vai morar agora?", phonetic: "/ˈõdʒi voˈse vaj moˈɾaʁ aˈɡɔɾɐ/", ar: "أين ستعيش الآن؟" },
      ],
      mistakes: [
        { wrong: "التنغيم الجامد الموحد بلا موجة السؤال", right: "رفع ذروة النبرة في مواضع الاستفهام والاستغراب", whyAr: "النغمة الصادقة تكمل نطق الغنّة والتليين." },
      ],
      quiz: [
        { promptAr: "أين ترتفع الطبقة في سؤال يبدأ بـ Onde أو Como؟", options: ["على الأداة مع هبوط تدريجي للنهاية", "في الصمت بعد الجملة", "على آخر حرف ساكن", "لا فرق عن الخبر"], answerIndex: 0, explanationAr: "أسئلة الأدوات تبرز الأداة أولاً ثم تستقر هابطة." },
      ],
    },
  ],
};
