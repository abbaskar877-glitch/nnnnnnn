import type { LanguageGrammarCurriculum } from "./types";

export const NL_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "nl",
  nameAr: "الهولندية",
  nativeName: "Nederlands",
  flag: "🇳🇱",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الهولندية الكامل من A1 إلى C2: أداتا التعريف de و het، قاعدة V2 لترتيب الفعل، الأفعال المركبة القابلة للفصل، ضميرا er و daar، المبني للمجهول بـ worden، وأساليب التوكيد والكتابة الرسمية.",
  rules: [
    // ==================== A1 ====================
    {
      id: "nl-a1-de-het-articles",
      level: "A1",
      titleAr: "أداتا التعريف (De و Het) والتنكير",
      titleTarget: "De lidwoorden: de, het en een",
      summaryAr: "التمييز بين الأسماء المشتركة (de) والمحايدة (het) وكيفية جمعها.",
      formulas: [
        { labelAr: "المفرد", pattern: "de (المشترك: ~75%) · het (المحايد: ~25%) · een (نكرة للكل)" },
        { labelAr: "الجمع دائماً", pattern: "de + اسم الجمع (de huizen، حتى لو كان مفرده het huis!)" },
      ],
      explanationAr: [
        "تنقسم الأسماء الهولندية جنساً نحوياً إلى فئتين: أسماء تأخذ (de) وأخرى محايدة تأخذ (het). وفي الجمع تأخذ جميع الأسماء الأداة (de) بلا استثناء.",
        "كل اسم مصغّر ينتهي بـ (-je/-tje/-pje) يأخذ دائماً (het) في المفرد (het boekje)، وكذلك المصادر الفعلية المحولة لأسماء (het lezen).",
      ],
      table: {
        titleAr: "مقارنة أدوات التعريف والأسماء المصغرة",
        headers: ["النوع", "المفرد المعرّف", "الجمع", "المصغّر"],
        rows: [
          ["مشترك (de)", "de man / de tafel", "de mannen / de tafels", "het mannetje / het tafeltje"],
          ["محايد (het)", "het huis / het kind", "de huizen / de kinderen", "het huisje / het kindje"],
        ],
      },
      examples: [
        { target: "Het boek ligt op de tafel in de woonkamer.", ar: "الكتاب موضوع على الطاولة في غرفة المعيشة." },
        { target: "De huizen in deze straat zijn heel oud.", ar: "المنازل في هذا الشارع قديمة جداً." },
      ],
      mistakes: [
        { wrong: "Het huizen zijn mooi.", right: "De huizen zijn mooi.", whyAr: "الجمع في الهولندية يأخذ دائماً de حتى لو كان المفرد het huis." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة التعريف الصحيحة للاسم المصغّر (kopje = فنجان صغير):",
          promptTarget: "Mag ik ___ kopje koffie?",
          options: ["het", "de", "een", "die"],
          answerIndex: 0,
          explanationAr: "جميع الأسماء المصغّرة المنتهية بـ -je تأخذ الأداة het في المفرد.",
        },
      ],
    },
    {
      id: "nl-a1-present-tense",
      level: "A1",
      titleAr: "المضارع البسيط وقاعدة الجذر (+t)",
      titleTarget: "De tegenwoordige tijd (ik / jij / hij)",
      summaryAr: "تصريف الأفعال الهولندية في الحاضر وحالة الانعكاس عند تقديم الفعل على jij.",
      formulas: [
        { labelAr: "التصريف القياسي", pattern: "ik: الجذر (stam) | jij/hij/zij/u: stam + t | wij/jullie/zij: المصدر" },
        { labelAr: "قلب السؤال مع jij", pattern: "Loop jij? (تُسقط الـ t عندما يأتي jij بعد الفعل!)" },
      ],
      explanationAr: [
        "نحصل على الجذر بحذف (-en) من المصدر مع مراعاة قواعد الإملاء الهولندية: تبسيط الساكن المضعف (zitten→zit) وإطالة الصوتي الممدود (maken→maak، lopen→loop) وإرجاع v→f و z→s (lezen→lees).",
        "قاعدة ذهبية: إذا جاء الضمير (jij/je) بعد الفعل في السؤال أو عند تقديم الظرف، تُحذف الـ (-t) من الفعل: (Werk je vandaag? لا Werkt je!).",
      ],
      examples: [
        { target: "Ik woon in Amsterdam en mijn broer woont in Utrecht.", ar: "أنا أسكن في أمستردام وأخي يسكن في أوتريخت." },
        { target: "Spreek jij ook een beetje Nederlands?", ar: "هل تتحدث أنت أيضاً قليلاً من الهولندية؟", noteAr: "حُذفت t من spreekt لتقدم الفعل على jij" },
      ],
      mistakes: [
        { wrong: "Ik maak, hij maaken.", right: "Ik maak, hij maakt.", whyAr: "الغائب المفرد يأخذ stam + t وليس المصدر." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة في السؤال:",
          promptTarget: "Waar ___ jij vandaan?",
          options: ["kom", "komt", "komen", "koom"],
          answerIndex: 0,
          explanationAr: "عندما يأتي الضمير jij بعد الفعل مباشرة تُحذف الـ t فيصبح kom jij.",
        },
      ],
    },
    {
      id: "nl-a1-word-order-v2",
      level: "A1",
      titleAr: "قاعدة المرتبة الثانية للفعل (V2) والانقلاب",
      titleTarget: "De woordvolgorde (V2-regel en inversie)",
      summaryAr: "إلزامية بقاء الفعل المصرف في المركز الثاني في كل جملة خبرية.",
      formulas: [
        { labelAr: "ترتيب طبيعي", pattern: "الفاعل (1) + الفعل المصرف (2) + الزمان + المكان" },
        { labelAr: "الانقلاب (Inversie)", pattern: "الزمان/المكان (1) + الفعل المصرف (2) + الفاعل (3)" },
      ],
      explanationAr: [
        "في الهولندية، يحتل الفعل المصرف دائماً الموقع الثاني في الجملة الخبرية الرئيسية، بغض النظر عما تبدأ به الجملة.",
        "إذا بدأت الجملة بظرف زمان (Vandaag = اليوم) أو مكان، يتراجع الفاعل ليقف بعد الفعل مباشرة: (Vandaag werk ik thuis، لا Vandaag ik werk thuis!).",
      ],
      examples: [
        { target: "Morgen gaan wij samen naar het museum.", ar: "غداً سنذهب معاً إلى المتحف." },
        { target: "In de zomer schijnt de zon vaak.", ar: "في الصيف تشرق الشمس كثيراً." },
      ],
      mistakes: [
        { wrong: "Morgen wij gaan naar school.", right: "Morgen gaan wij naar school.", whyAr: "الفعل المصرف يجب أن يبقى في المركز الثاني وجوباً، مما يدفع الفاعل للمركز الثالث." },
      ],
      quiz: [
        {
          promptAr: "رتّب الجملة مبتدئاً بـ (Elke ochtend = كل صباح):",
          promptTarget: "Elke ochtend ___.",
          options: ["drinkt hij koffie", "hij drinkt koffie", "koffie drinkt hij", "drink hij koffie"],
          answerIndex: 0,
          explanationAr: "يأتي الفعل المصرف drinkt ثانياً ثم الفاعل hij ثالثاً.",
        },
      ],
    },
    {
      id: "nl-a1-negation-niet-geen",
      level: "A1",
      titleAr: "النفي باستخدام (Geen و Niet)",
      titleTarget: "Ontkenning: geen en niet",
      summaryAr: "متى تنفي الاسم النكرة بـ geen ومتى تنفي الجملة بـ niet وموضعها.",
      formulas: [
        { labelAr: "geen", pattern: "لنفي اسم نكرة أو غير معدود بدون أداة (Ik heb geen tijd / geen auto)" },
        { labelAr: "niet", pattern: "لنفي الفعل والصفة والظرف والاسم المعرّف (Ik werk niet / niet groot)" },
      ],
      explanationAr: [
        "تُستعمل (geen) لنفي الاسم المسبوق بـ (een) أو الاسم غير المسبوق بأداة مثل الجمع وغير المعدود: (Ik drink geen melk).",
        "أما (niet) فتُستعمل لبقية الحالات: وتقع قبل الصفة أو حرف الجر أو المصدر، وتقع في نهاية الجملة إذا نفت الفعل الرئيسي مباشرة: (Hij komt vandaag niet).",
      ],
      examples: [
        { target: "Ik heb geen broers, maar ik heb wel een zus.", ar: "ليس لديّ إخوة، لكن لديّ أخت." },
        { target: "Dat boek is niet moeilijk en ik lees het graag.", ar: "ذلك الكتاب ليس صعباً وأقرأه بسرور." },
      ],
      mistakes: [
        { wrong: "Ik heb niet een fiets.", right: "Ik heb geen fiets.", whyAr: "نفي الاسم النكرة المسبوق بـ een في الهولندية يكون بـ geen لا بـ niet een." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة النفي الصحيحة: (ليس لديّ وقت):",
          promptTarget: "Sorry, ik heb vandaag ___ tijd.",
          options: ["geen", "niet", "niets", "nooit"],
          answerIndex: 0,
          explanationAr: "كلمة tijd (وقت) اسم غير معدود نكرة يُنفى بـ geen.",
        },
      ],
    },
    {
      id: "nl-a1-plurals-adjectives",
      level: "A1",
      titleAr: "جمع الأسماء وتطابق الصفة (-e)",
      titleTarget: "Meervoud (-en / -s) en Bijvoeglijke naamwoorden",
      summaryAr: "تكوين الجمع وإضافة (-e) إلى نهاية الصفة أمام الاسم.",
      formulas: [
        { labelAr: "الجمع", pattern: "الأسماء عامة: -en (boeken) | بعد مقاطع غير منبورة (-el/-er/-en) أو صوتي: -s (tafels, auto's)" },
        { labelAr: "نهاية الصفة", pattern: "صفة + e قبل الاسم دائماً  |  بدون -e فقط بعد (een + اسم het في المفرد)" },
      ],
      explanationAr: [
        "تأخذ الصفة قبل الاسم حرف (-e) في كل الحالات تقريباً: (de grote man, een grote man, het grote huis, grote huizen).",
        "الاستثناء الوحيد هو: نكرة (een/geen) + مفرد محايد (het-woord) ← هنا تبقى الصفة بلا (-e): (een groot huis، لا een grote huis).",
      ],
      examples: [
        { target: "Zij wonen in een klein huis met een grote tuin.", ar: "هم يسكنون في بيت صغير ذي حديقة كبيرة." },
        { target: "Op de markt kopen wij verse appels en mooie bloemen.", ar: "في السوق نشتري تفاحاً طازجاً وأزهاراً جميلة." },
      ],
      mistakes: [
        { wrong: "Een grote kind (لكلمة het kind).", right: "Een groot kind.", whyAr: "كلمة kind محايدة (het kind) ومع أداة التنكير een تُحذف -e من الصفة." },
      ],
      quiz: [
        {
          promptAr: "اختر شكل الصفة الصحيح مع (het nieuwe boek = الكتاب الجديد، معرّف):",
          promptTarget: "Ik lees het ___ boek.",
          options: ["nieuwe", "nieuw", "nieuws", "nieuwen"],
          answerIndex: 0,
          explanationAr: "مع أداة التعريف het تأخذ الصفة -e؛ ولا تُحذف إلا مع أداة التنكير een.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "nl-a2-perfectum",
      level: "A2",
      titleAr: "الماضي التام المحكي (Perfectum) وقاعدة 't kofschip",
      titleTarget: "De voltooid tegenwoordige tijd (hebben / zijn)",
      summaryAr: "التعبير عن الماضي في المحادثة اليومية باختيار المساعد واسم المفعول.",
      formulas: [
        { labelAr: "الصيغة", pattern: "hebben / zijn (حاضر) + ... + اسم المفعول في نهاية الجملة" },
        { labelAr: "الأفعال الضعيفة", pattern: "ge + الجذر + t (بعد 't kofschip) أو d (للبقية)" },
      ],
      explanationAr: [
        "نضع (hebben) لمعظم الأفعال، ونضع (zijn) لأفعال التحول أو الانتقال من مكان لآخر (gaan, komen, vertrekken, aankomen, worden, zijn, blijven).",
        "قاعدة ('t kofschip / 't fokschaap): إذا انتهى الجذر الخام (قبل -en) بأحد الحروف (t, k, f, s, ch, p) نضيف (t) في اسم المفعول (werken → gewerkt)، وإلا نضيف (d) (wonen → gewoond).",
      ],
      examples: [
        { target: "Gisteren heb ik de hele dag gewerkt.", ar: "أمس عملتُ طوال اليوم." },
        { target: "Vorige week zijn wij naar Berlijn gevlogen.", ar: "في الأسبوع الماضي سافرنا جواً إلى برلين." },
      ],
      mistakes: [
        { wrong: "Ik heb naar huis gegaan.", right: "Ik ben naar huis gegaan.", whyAr: "فعل gaan يدل على انتقال لمكان جديد، لذا يأخذ المساعد zijn." },
      ],
      quiz: [
        {
          promptAr: "اختر اسم المفعول الصحيح للفعل (reizen = يسافر؛ جذره الخام ينتهي بـ z):",
          promptTarget: "Zij hebben veel ___.",
          options: ["gereisd", "gereist", "gereizen", "reisde"],
          answerIndex: 0,
          explanationAr: "الحرف الأصلي قبل -en هو z (ليس من 't kofschip) لذا يأخذ d مع تغيير z→s إملائياً: gereisd.",
        },
      ],
    },
    {
      id: "nl-a2-imperfectum",
      level: "A2",
      titleAr: "الماضي البسيط السردي (Imperfectum)",
      titleTarget: "De onvoltooid verleden tijd",
      summaryAr: "صياغة الماضي المستمر والسردي مع الأفعال الضعيفة والقوية.",
      formulas: [
        { labelAr: "الأفعال الضعيفة", pattern: "الجذر + te / ten (لـ 't kofschip)  أو  الجذر + de / den" },
        { labelAr: "المفرد / الجمع", pattern: "مفرد: -te / -de  |  جمع: -ten / -den" },
      ],
      explanationAr: [
        "يُستخدم Imperfectum في سرد القصص، ووصف الحالات الطويلة الماضية، ومع فعلَي (hebben: had) و(zijn: was/waren) والأفعال الناقصة باستمرار.",
        "أما الأفعال القوية (الشاذة) فيتغير حرفها الصوتي في الماضي وتُحفظ مثل: (spreken→sprak, zien→zag, schrijven→schreef).",
      ],
      examples: [
        { target: "Vroeger woonde ik in een klein dorp en fietste elke dag naar school.", ar: "سابقاً كنتُ أسكن في قرية صغيرة وأقود الدراجة يومياً إلى المدرسة." },
        { target: "Toen ik thuiskwam, sliepen de kinderen al.", ar: "عندما عدت إلى البيت، كان الأطفال نائمين بالفعل." },
      ],
      mistakes: [
        { wrong: "Gisteren wij werkden laat.", right: "Gisteren werkten wij laat.", whyAr: "جذر werk ينتهي بـ k (من 't kofschip) فيأخذ -ten، مع تطبيق الانقلاب V2 بعد gisteren." },
      ],
      quiz: [
        {
          promptAr: "صرّف (zijn) في الماضي مع الجمع (we):",
          promptTarget: "Gisteravond ___ we erg moe.",
          options: ["waren", "was", "hadden", "werden"],
          answerIndex: 0,
          explanationAr: "الجمع في الماضي من zijn هو waren.",
        },
      ],
    },
    {
      id: "nl-a2-separable-verbs",
      level: "A2",
      titleAr: "الأفعال المركبة القابلة للفصل (Scheidbare werkwoorden)",
      titleTarget: "Scheidbare Werkwoorden (opbellen, meenemen)",
      summaryAr: "متى تنفصل البادئة إلى آخر الجملة ومتى تلتحم بالفعل مرة أخرى.",
      formulas: [
        { labelAr: "في الجملة الرئيسية", pattern: "الفاعل + الفعل المصرف + ... + البادئة في النهاية (Ik bel je morgen op)" },
        { labelAr: "في اسم المفعول", pattern: "البادئة + ge + الفعل (opgebeld / meegenomen)" },
      ],
      explanationAr: [
        "الأفعال ذات البادئة المنبورة مثل (opbellen = يتصل، aankomen = يصل، schoonmaken = ينظف) تنفصل في المضارع والماضي البسيط بحيث تطير البادئة إلى نهاية الجملة.",
        "في الماضي التام يدخل مقطع (ge-) بين البادئة والفعل (opgebeld)، وإذا وُجد فعل ناقص مثل kan/wil يجتمع الفعل الأصلي متصلاً في النهاية (Ik wil je opbellen).",
      ],
      examples: [
        { target: "Kun je morgen je laptop meenemen? Ik neem mijn oplader ook mee.", ar: "هل يمكنك إحضار حاسوبك غداً؟ سأحضر شاحني أيضاً." },
        { target: "De trein is vijf minuten geleden aangekomen.", ar: "وصل القطار قبل خمس دقائق." },
      ],
      mistakes: [
        { wrong: "Ik opbel jou vanavond.", right: "Ik bel jou vanavond op.", whyAr: "في الجملة الرئيسية المستقلة يجب فصل البادئة op ووضعها في النهاية." },
      ],
      quiz: [
        {
          promptAr: "اختر اسم المفعول الصحيح للفعل (opruimen = يرتب):",
          promptTarget: "Heb je je kamer al ___?",
          options: ["opgeruimd", "geopruimd", "opruimd", "opgeruimt"],
          answerIndex: 0,
          explanationAr: "تدخل ge بين البادئة op والفعل ruimen (ينتهي بـ m فيأخذ d): opgeruimd.",
        },
      ],
    },
    {
      id: "nl-a2-modals-om-te",
      level: "A2",
      titleAr: "الأفعال الناقصة وحروف (te / om ... te) قبل المصدر",
      titleTarget: "Modale Werkwoorden en (om ... te) + Infinitief",
      summaryAr: "التمييز بين الأفعال التي تأخذ المصدر مجرداً والأفعال التي تأخذ (te) أو (om...te).",
      formulas: [
        { labelAr: "الأفعال الناقصة (بدون te)", pattern: "kunnen / moeten / mogen / willen / zullen + ... + مصدر في النهاية" },
        { labelAr: "لبيان الغاية (لكي)", pattern: "om + ... + te + مصدر" },
        { labelAr: "مع أفعال معينة (تأخذ te)", pattern: "proberen / vergeten / beginnen + ... + te + مصدر" },
      ],
      explanationAr: [
        "الأفعال الناقصة وأفعال الحواس والحركة (komen, gaan, blijven, zien, horen) تأخذ المصدر مباشرة في آخر الجملة بدون (te): (Ik moet gaan).",
        "أفعال مثل (proberen = يحاول، vergeten = ينسى، beginnen = يبدأ) تأخذ (te) قبل المصدر، وإذا عبّرنا عن الهدف (لكي) نضيف (om) في أول العبارة: (Ik studeer om Nederlands te leren).",
      ],
      examples: [
        { target: "Ik probeer elke dag een half uur te lezen.", ar: "أحاول أن أقرأ نصف ساعة كل يوم." },
        { target: "Wij gaan naar de winkel om vers brood te kopen.", ar: "نذهب إلى المتجر لكي نشتري خبزاً طازجاً." },
      ],
      mistakes: [
        { wrong: "Ik kan goed te zwemmen.", right: "Ik kan goed zwemmen.", whyAr: "الفعل الناقص kunnen يأخذ المصدر مجرداً بدون te." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة: (نسيتُ أن أغلق الباب):",
          promptTarget: "Ik ben vergeten de deur ___.",
          options: ["te sluiten", "sluiten", "om sluiten", "gesloten"],
          answerIndex: 0,
          explanationAr: "فعل vergeten يتبع بـ te + المصدر (te sluiten).",
        },
      ],
    },
    {
      id: "nl-a2-er-intro",
      level: "A2",
      titleAr: "استعمالات (Er) الأساسية (يوجد / هناك / العدد)",
      titleTarget: "De functies van 'Er' (basis)",
      summaryAr: "فهم الكلمة الأكثر شهرة في الهولندية لبيان الوجود والمكان والعدد.",
      formulas: [
        { labelAr: "يوجد (للموجود النكرة)", pattern: "Er is (مفرد) / Er zijn (جمع) + فاعل نكرة" },
        { labelAr: "مع العدد (منه/منها)", pattern: "Ik heb er twee (لديّ اثنان منها)" },
      ],
      explanationAr: [
        "عندما تبدأ الجملة بفاعل نكرة في الهولندية نبدأ بـ (Er): (Er zit een vogel in de boom = هناك عصفور على الشجرة).",
        "كما تُستعمل (er) لتعني (هناك) إذا كانت غير منبورة، أو لتحل محل الاسم الجمع/غير المعدود بعد عدد أو أداة كمية: (Hoeveel broers heb je? Ik heb er drie).",
      ],
      examples: [
        { target: "Er zijn veel mooie parken in deze stad.", ar: "توجد منتزهات جميلة كثيرة في هذه المدينة." },
        { target: "Wil je koekjes? Ja, ik neem er graag twee.", ar: "هل تريد بسكويت؟ نعم، آخذ اثنتين بسرور." },
      ],
      mistakes: [
        { wrong: "Hoeveel auto's heeft hij? Hij heeft twee.", right: "Hij heeft er twee.", whyAr: "العدد المنفرد بلا اسم معدود بعده يتطلب وجود er قبل العدد (أو بعد الفعل)." },
      ],
      quiz: [
        {
          promptAr: "أكمل: (كم قطة لديك؟ لديّ ثلاث):",
          promptTarget: "Hoeveel katten heb je? Ik heb ___ drie.",
          options: ["er", "het", "ze", "daar"],
          answerIndex: 0,
          explanationAr: "نستخدم er الإحالية بعد الفعل وقبل العدد للدلالة على الاسم المحذوف.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "nl-b1-subordinate-clauses",
      level: "B1",
      titleAr: "الجملة التابعة وتأخير الفعل للنهاية (Bijzin)",
      titleTarget: "De Bijzin (omdat, dat, als, toen, wanneer)",
      summaryAr: "القاعدة الأهم في مستوى B1: نقل الفعل المصرف إلى آخر الجملة بعد الروابط التبعية.",
      formulas: [
        { labelAr: "الترتيب بعد رابط تبعي", pattern: "رابط (dat/omdat/als/hoewel) + الفاعل + ... + الفعل المصرف في النهاية" },
        { labelAr: "للمقارنة", pattern: "want (رئيسية V2)  ≠  omdat (تبعية — الفعل في النهاية)" },
      ],
      explanationAr: [
        "روابط العطف البسيطة (en, maar, of, want, dus) تحفظ الترتيب العادي V2. أما الروابط التبعية (dat, omdat, als, toen, terwijl, hoewel, voordat, nadat) فتدفع الفعل المصرف إلى نهاية الجملة التابعة!",
        "في الأفعال القابلة للفصل يعود الفعل متصلاً من جديد في الجملة التابعة: (Ik weet dat hij mij morgen opbelt).",
      ],
      examples: [
        { target: "Ik blijf thuis omdat het vandaag heel hard regent.", ar: "سأبقى في البيت لأنها تمطر بغزارة اليوم." },
        { target: "Zij zei dat zij volgend jaar naar Nederland verhuist.", ar: "قالت إنها ستنتقل إلى هولندا العام القادم." },
      ],
      mistakes: [
        { wrong: "Hij is blij omdat hij heeft een nieuwe baan.", right: "Hij is blij omdat hij een nieuwe baan heeft.", whyAr: "الرابط omdat يُنشئ جملة تابعة فيرسل الفعل المصرف (heeft) إلى آخر الجملة." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة التابعة بالترتيب الصحيح:",
          promptTarget: "Ik denk dat Jan morgen ___.",
          options: ["met de trein komt", "komt met de trein", "met de trein komen", "kom met de trein"],
          answerIndex: 0,
          explanationAr: "بعد dat يذهب الفعل المصرف (komt) إلى نهاية الجملة.",
        },
      ],
    },
    {
      id: "nl-b1-relative-pronouns",
      level: "B1",
      titleAr: "الأسماء الموصولة (Die و Dat و Waar+حرف جر)",
      titleTarget: "Betrekkelijke Voornaamwoorden (die / dat / waar+prep)",
      summaryAr: "وصل الجمل بأسماء الأشخاص والأشياء وتفادي الخطأ الشائع مع het و waar.",
      formulas: [
        { labelAr: "اسم de أو جمع", pattern: "die (De man die daar staat / De boeken die ik lees)" },
        { labelAr: "اسم het مفرد", pattern: "dat (Het huis dat ik heb gekocht)" },
        { labelAr: "للأشياء مع حرف جر", pattern: "waar + حرف الجر (het boek waarover ik spreek)" },
      ],
      explanationAr: [
        "يرسل الاسم الموصول الفعلَ المصرف أيضاً إلى نهاية جملة الصلة كالجملة التابعة.",
        "ممنوع استخدام (die/dat) بعد حرف جر للإشارة إلى غير العاقل! بدلاً من (het mes met dat)، ندمج (waar + met ← waarmee)، أما للعاقل فنستخدم (wie): (de vriend met wie ik praat).",
      ],
      examples: [
        { target: "De collega die naast mij zit, spreekt vier talen.", ar: "الزميل الذي يجلس بجانبي يتحدث أربع لغات." },
        { target: "Het restaurant waar we gisteren hebben gegeten was fantastisch.", ar: "المطعم الذي أكلنا فيه أمس كان رائعاً." },
      ],
      mistakes: [
        { wrong: "Het project over dat we praten.", right: "Het project waarover we praten.", whyAr: "غير العاقل بعد حرف جر يُستبدل بمركب waar + حرف الجر." },
      ],
      quiz: [
        {
          promptAr: "اختر الاسم الموصول الصحيح لكلمة (het meisje = الفتاة، محايد het):",
          promptTarget: "Het meisje ___ daar fietst, is mijn nicht.",
          options: ["dat", "die", "wie", "wat"],
          answerIndex: 0,
          explanationAr: "لأن الكلمة المصغرة meisje تأخذ het، فاسمها الموصول النحوي هو dat.",
        },
      ],
    },
    {
      id: "nl-b1-pronominal-adverbs-er-daar",
      level: "B1",
      titleAr: "الظروف الضميرية (Er + حرف جر / Daar + حرف جر)",
      titleTarget: "Voornaamwoordelijke Bijwoorden (ermee / daarover)",
      summaryAr: "الإشارة إلى الأشياء والأفكار بعد حروف الجر بمركبات er/daar.",
      formulas: [
        { labelAr: "غير العاقل + حرف جر", pattern: "er / daar / hier + حرف الجر (ervan, daarmee, hierover)" },
        { labelAr: "انتبه لتحول met و tot", pattern: "met → mee (ermee) | tot → toe (ertoe)" },
      ],
      explanationAr: [
        "لا نقول في الهولندية (Ik denk aan het = أفكر فيه) ولا (Ik snijd met het)! بل نُحول (حرف الجر + het) إلى (er + حرف الجر): (Ik denk eraan)، مع إمكانية فصلها: (Ik denk er vaak aan).",
        "لاحظ تغيّر حرفَي جر فقط عند الالتصاق: (met) يصبح (mee) و(tot) يصبح (toe).",
      ],
      examples: [
        { target: "Heb je een pen? Ja, ik schrijf er nu mee.", ar: "هل معك قلم؟ نعم، أكتب به الآن." },
        { target: "Wat vind je ervan? Ik ben er heel blij mee!", ar: "ما رأيك بذلك؟ أنا سعيد جداً به!" },
      ],
      mistakes: [
        { wrong: "Ik wacht op het.", right: "Ik wacht erop.", whyAr: "لا يأتي الضمير het بعد حرف جر؛ يُستبدل بالمركب erop." },
      ],
      quiz: [
        {
          promptAr: "حول عبارة (met het = به) إلى التركيب السليم:",
          promptTarget: "Dit mes is scherp; wees voorzichtig ___.",
          options: ["ermee", "ermet", "met het", "daarmet"],
          answerIndex: 0,
          explanationAr: "ينقلب حرف الجر met إلى mee عند اتحاده بـ er أو daar أو waar.",
        },
      ],
    },
    {
      id: "nl-b1-passive-voice",
      level: "B1",
      titleAr: "المبني للمجهول (Worden و Zijn)",
      titleTarget: "De Lijdende Vorm (Passief)",
      summaryAr: "صياغة المبني للمجهول في الحاضر والماضي واختيار المساعد الصحيح.",
      formulas: [
        { labelAr: "المضارع المجهول", pattern: "worden (حاضر) + اسم المفعول (Het huis wordt gebouwd)" },
        { labelAr: "الماضي البسيط المجهول", pattern: "werd / werden + اسم المفعول (Het huis werd gebouwd)" },
        { labelAr: "الماضي التام المجهول", pattern: "is / zijn + اسم المفعول (يُحذف geworden! Het huis is gebouwd)" },
      ],
      explanationAr: [
        "يستخدم المبني للمجهول في الهولندية الفعل المساعد (worden = يصبح) في المضارع والماضي البسيط، ولكن في الماضي التام نستخدم (is/zijn) مباشرة بدون كلمة (geworden).",
        "إذا ذُكر الفاعل الحقيقي في الجملة نستخدم حرف الجر (door = من قِبَل): (De brief is door de manager geschreven).",
      ],
      examples: [
        { target: "De straten worden elke ochtend schoongemaakt.", ar: "تُنظَّف الشوارع كل صباح." },
        { target: "Dit kasteel is in de zeventiende eeuw gebouwd.", ar: "بُنيت هذه القلعة في القرن السابع عشر." },
      ],
      mistakes: [
        { wrong: "De brief is gisteren verstuurd geworden.", right: "De brief is gisteren verstuurd.", whyAr: "لا يُضاف geworden في نهاية الجملة المجهولة في الماضي التام بالهولندية." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة المجهولة في المضارع: (يُتحدَّث الهولندية هنا):",
          promptTarget: "Hier ___ Nederlands gesproken.",
          options: ["wordt", "is", "heeft", "werd"],
          answerIndex: 0,
          explanationAr: "الحقيقة الحالية في المبني للمجهول تأخذ wordt + اسم المفعول.",
        },
      ],
    },
    {
      id: "nl-b1-toen-als-wanneer",
      level: "B1",
      titleAr: "الفرق بين (Als و Wanneer و Toen)",
      titleTarget: "Wanneer gebruik je als, wanneer of toen?",
      summaryAr: "التمييز الدقيق بين أدوات (عندما / إذا) للماضي والحاضر والمستقبل والشرط.",
      formulas: [
        { labelAr: "Toen", pattern: "حدث مفرد أو حقبة محددة في الماضي فقط (Toen ik jong was...)" },
        { labelAr: "Als / Wanneer", pattern: "للحاضر والمستقبل والعادات المتكررة (حتى في الماضي: Als het regende...)" },
      ],
      explanationAr: [
        "لا تجتمع (toen) مع المضارع أو المستقبل أبداً؛ فهي حصرية للماضي المحدد أو الفترة الزمنية المنتهية. كما تُستعمل (toen) كظرف بمعنى (آنذاك / ثم).",
        "للشرط (إذا) نستخدم (als) دائماً (أو indien في النصوص الرسمية)، وللعادات المتكررة في الماضي (كلما) نستخدم (als/wanneer) لا (toen).",
      ],
      examples: [
        { target: "Toen wij gisteren aankwamen, begon het te sneeuwen.", ar: "عندما وصلنا أمس، بدأ الثلج بالتساقط." },
        { target: "Als je tijd hebt, kunnen we morgen koffiedrinken.", ar: "إذا كان لديك وقت، يمكننا شرب القهوة غداً." },
      ],
      mistakes: [
        { wrong: "Als ik gisteren thuiskwam, ging ik slapen.", right: "Toen ik gisteren thuiskwam, ging ik slapen.", whyAr: "الحدث المفرد المنفرد في الماضي يستلزم toen لا als." },
      ],
      quiz: [
        {
          promptAr: "اختر الأداة الصحيحة لحدثٍ وحيد في الماضي:",
          promptTarget: "___ hij zes jaar oud was, verhuisde het gezin naar Den Haag.",
          options: ["Toen", "Als", "Wanneer", "Indien"],
          answerIndex: 0,
          explanationAr: "الإشارة إلى عمر أو مرحلة محددة في الماضي تأخذ toen.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "nl-b2-zou-zouden-hypothetical",
      level: "B2",
      titleAr: "صيغة الشرط الافتراضي والتهذيب (Zou / Zouden)",
      titleTarget: "De voorwaardelijke wijs (zou / zouden)",
      summaryAr: "التعبير عن الافتراضات، الطلبات المهذبة، والتمني، والإشاعات الصحفية.",
      formulas: [
        { labelAr: "الافتراض الحاضر", pattern: "Als + ماضٍ بسيط , zou/zouden + مصدر في النهاية" },
        { labelAr: "الندم الماضي", pattern: "Als + ماضٍ تام (had/was) , zou/zouden + اسم مفعول + hebben/zijn" },
      ],
      explanationAr: [
        "يعمل الفعل (zou/zouden) مع المصدر مثل (would) في الإنجليزية للتعبير عن الطلب المهذب (Zou u mij kunnen helpen?) أو شرط خيالي (Als ik rijk was, zou ik een boot kopen).",
        "في الصحافة الهولندية يُستعمل (zou/zouden) لنقل كلام أو خبر غير مؤكد بعد: (De minister zou morgen aftreden = يُشاع أن الوزير سيستقيل غداً).",
      ],
      examples: [
        { target: "Als ik meer tijd had, zou ik vaker naar het theater gaan.", ar: "لو كان لديّ وقت أكثر لذهبتُ إلى المسرح أكثر." },
        { target: "Zou je het raam misschien even dicht kunnen doen?", ar: "هل يمكنك إغلاق النافذة لحظة من فضلك؟" },
      ],
      mistakes: [
        { wrong: "Als ik jou zou zijn, ik zou gaan.", right: "Als ik jou was, zou ik gaan.", whyAr: "في جملة الشرط بعد als نستخدم الماضي البسيط (was) وليس zou، وفي الجواب نطبق الانقلاب (zou ik)." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة الافتراضية: (لو فازوا باليانصيب لسافروا حول العالم):",
          promptTarget: "Als ze de loterij wonnen, ___ ze de wereld rondreizen.",
          options: ["zouden", "zou", "waren", "hadden"],
          answerIndex: 0,
          explanationAr: "الضمير الجمع ze يأخذ zouden.",
        },
      ],
    },
    {
      id: "nl-b2-two-verbs-end-order",
      level: "B2",
      titleAr: "ترتيب الأفعال المتتالية في آخر الجملة (Werkwoordelijke eindgroep)",
      titleTarget: "Volgorde van werkwoorden in de eindgroep",
      summaryAr: "كيفية ترتيب فعلين أو ثلاثة أفعال مجتمعة في نهاية الجملة التابعة أو المركبة.",
      formulas: [
        { labelAr: "جملة تابعة بزمن تام", pattern: "... dat ik het boek heb gelezen (أو gelezen heb)" },
        { labelAr: "سلسلة مصادر (IPP)", pattern: "... dat hij niet heeft kunnen komen (المساعد + الناقص كمصدر + المصدر)" },
      ],
      explanationAr: [
        "عندما يجتمع فعل ناقص مع فعل مساعد في الماضي (مثل: لم يتمكن من المجيء)، تتحول صيغة الناقص إلى المصدر بدل اسم المفعول (قاعدة IPP: heeft kunnen komen لا heeft gekund komen!).",
        "التسلسل الطبيعي المفضّل في اللغة المعيارية عند تعدد الأفعال هو وضع المساعد المصرف ثم الناقص ثم الرئيسي: (omdat wij niet hebben mogen meedoen).",
      ],
      examples: [
        { target: "Hij vertelde dat hij de vergadering niet heeft kunnen bijwonen.", ar: "أخبر أنه لم يتمكن من حضور الاجتماع." },
        { target: "Ik denk dat je het verslag vandaag zult moeten inleveren.", ar: "أعتقد أنه سيتوجب عليك تسليم التقرير اليوم." },
      ],
      mistakes: [
        { wrong: "Omdat ik niet heb gekund komen.", right: "Omdat ik niet heb kunnen komen.", whyAr: "عند اجتماع الفعل الناقص مع مصدر آخر في الماضي التام يتحول الناقص إلى مصدر (kunnen)." },
      ],
      quiz: [
        {
          promptAr: "اختر الترتيب السليم للجملة التابعة (لأنهم أرادوا البقاء):",
          promptTarget: "Ze bleven langer omdat ze nog niet ___.",
          options: ["wilden vertrekken", "vertrekken wilden", "gewild vertrekken", "te vertrekken wilden"],
          answerIndex: 0,
          explanationAr: "في الهولندية القياسية يتقدم الفعل المصرف الناقص (wilden) على المصدر (vertrekken) غالباً.",
        },
      ],
    },
    {
      id: "nl-b2-men-ze-je-impersonal",
      level: "B2",
      titleAr: "أساليب التعميم (Men, Ze, Je) وتراكيب (Er + passief)",
      titleTarget: "Onpersoonlijke constructies en Er + Passief",
      summaryAr: "التمييز بين التعميم الرسمي والعفوي، والمجهول اللازم مع (er).",
      formulas: [
        { labelAr: "التعميم", pattern: "Men (رسمي/كتابي) | Je (عموم يشمل المخاطب) | Ze (هم/الناس)" },
        { labelAr: "المجهول مع er (للازم)", pattern: "Er wordt + اسم مفعول مفرد (Er wordt gedanst = يُرقَص / هناك رقص)" },
      ],
      explanationAr: [
        "الضمير (Men) يأخذ دائماً فعلاً مفرداً ويظهر في القوانين والمقالات، بينما في المحادثة يفضل الهولنديون (je) للخبرات الإنسانية العامة أو (ze) للإشارة لجهات غير محددة.",
        "تمتلك الهولندية بناءً فريداً وهو مبني للمجهول حتى بدون مفعول به عبر (Er wordt + اسم المفعول): (Er wordt op de deur geklopt = ثمة من يطرق الباب).",
      ],
      examples: [
        { target: "Er wordt veel geklaagd over de hoge treinkaartjes.", ar: "يُشتكى كثيراً من ارتفاع أسعار تذاكر القطار." },
        { target: "In dit gebouw mag men nergens roken.", ar: "لا يُسمح للمرء بالتدخين في أي مكان داخل هذا المبنى." },
      ],
      mistakes: [
        { wrong: "Men zeggen dat het waar is.", right: "Men zegt dat het waar is.", whyAr: "الضمير العام men يعامَل نحوياً معاملة المفرد الغائب دائماً (zegt)." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة السليمة للمجهول اللازم (ثمة ضحك كثير هنا):",
          promptTarget: "Op het feest ___.",
          options: ["wordt er veel gelachen", "worden veel gelachen", "is er veel lachen", "wordt veel lachen"],
          answerIndex: 0,
          explanationAr: "المبني للمجهول اللازم يكون مفرداً دائماً مع er و wordt + اسم المفعول.",
        },
      ],
    },
    {
      id: "nl-b2-te-passive-infinitive",
      level: "B2",
      titleAr: "تركيب الإمكان والواجب بالمصدر (Te + Infinitief بعد Zijn و Vallen)",
      titleTarget: "Zijn / Blijven / Vallen + te + Infinitief",
      summaryAr: "تراكيب مكثفة تفيد معنى المجهول الممكن أو الواجب مثل (قابل للفهم / يجب حله).",
      formulas: [
        { labelAr: "قابل للـ / يمكن أن يُفعل", pattern: "zijn + te + مصدر (Dat is makkelijk te begrijpen)" },
        { labelAr: "لا يُحتمل / لا يُدرك", pattern: "Er valt niet mee te praten / Niet te geloven!" },
      ],
      explanationAr: [
        "تستبدل الصيغة (zijn + te + مصدر) جملة (يمكن أن يُفعَل) بتركيب أنيق: فبدل (Het probleem kan opgelost worden) نقول ببساطة (Het probleem is op te lossen).",
        "لاحظ أيضاً أن الأفعال القابلة للفصل ينحشر حرف (te) داخلها بين البادئة والفعل: (af te ronden, op te lossen, mee te nemen).",
      ],
      examples: [
        { target: "Die fout is helaas moeilijk te voorkomen.", ar: "ذلك الخطأ يصعب تلافيه للأسف." },
        { target: "Er valt over de prijs nog te onderhandelen.", ar: "ما زال بالإمكان التفاوض على السعر." },
      ],
      mistakes: [
        { wrong: "Het rapport is makkelijk te begrijpt.", right: "Het rapport is makkelijk te begrijpen.", whyAr: "بعد te يأتي المصدر الكامل المنتهي بـ -en دائماً، لا اسم المفعول ولا الصيغة المصرفة." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة بفعل قابل للفصل (aanraden = يوصي بـ):",
          promptTarget: "Dit boek is zeker ___!",
          options: ["aan te raden", "te aanraden", "aangeraden", "aanraden"],
          answerIndex: 0,
          explanationAr: "تدخل te بين البادئة aan والمصدر raden لتعني (يُنصح به جداً).",
        },
      ],
    },
    {
      id: "nl-b2-conjunctive-adverbs-linking",
      level: "B2",
      titleAr: "روابط الاستدراك والتسبيب المتقدمة (Hoewel, Desondanks, Aangezien)",
      titleTarget: "Geavanceerde voegwoorden en bijwoorden",
      summaryAr: "التمييز بين الروابط التبعية التي تُأخر الفعل وظروف الربط التي تفرض الانقلاب V2.",
      formulas: [
        { labelAr: "تفرض تأخير الفعل (Bijzin)", pattern: "hoewel (رغم أن) · aangezien (نظراً لأن) · mits (بشرط أن) · tenzij (إلا إذا)" },
        { labelAr: "تفرض الانقلاب V2 (Bijwoord)", pattern: "desondanks (ومع ذلك) · bovendien (علاوة على ذلك) · daardoor (نتيجةً لذلك)" },
      ],
      explanationAr: [
        "هذا أهم فرق أسلوبي في المستوى المتقدم: (hoewel) رابطة تبعية ترسل الفعل للنهاية، بينما (desondanks / toch) ظرف ربط يبقي الفعل في المركز الثاني ويقلب الفاعل بعده.",
        "كلمة (tenzij) تعني (ما لم / إلا إذا) وتغني عن (als ... niet): (We vertrekken om acht uur, tenzij het hard regent).",
      ],
      examples: [
        { target: "Hoewel de reis lang was, voelden we ons niet moe.", ar: "على الرغم من طول الرحلة، لم نشعر بالتعب." },
        { target: "Het regende de hele dag; desondanks gingen we wandelen.", ar: "أمطرت طوال اليوم؛ ومع ذلك ذهبنا للمشي." },
      ],
      mistakes: [
        { wrong: "Desondanks dat het regent, ik ga uit.", right: "Desondanks ga ik uit (أو Ondanks de regen ga ik uit).", whyAr: "desondanks ظرف جملة يقف في الصدارة ويليه الفعل مباشرة (ga ik)، ولا يتصل بـ dat." },
      ],
      quiz: [
        {
          promptAr: "اختر الرابط التبعي بمعنى (ما لم / إلا إذا):",
          promptTarget: "Ik ga akkoord, ___ je iets beters voorstelt.",
          options: ["tenzij", "mits", "hoewel", "desondanks"],
          answerIndex: 0,
          explanationAr: "tenzij تفيد الاستثناء الشرطي (إلا إذا اقترحت شيئاً أفضل).",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "nl-c1-participles-as-adjectives",
      level: "C1",
      titleAr: "توظيف اسم الفاعل واسم المفعول كصفات متوسعة",
      titleTarget: "Uitgebreide deelwoordconstructies",
      summaryAr: "تكثيف المعلومات الأكاديمية والصحفية بوضع عبارات وصفية كاملة قبل الاسم.",
      formulas: [
        { labelAr: "اسم الفاعل (-end)", pattern: "المصدر + d(e) (de snel groeiende economie = الاقتصاد سريع النمو)" },
        { labelAr: "توسعة ما قبل الاسم", pattern: "الأداة + ظرف/مجرور + اسم الفاعل/المفعول + الاسم الموصوف" },
      ],
      explanationAr: [
        "تشيع في الأخبار والتقارير الهولندية تراكيب مضغوطة تحل محل جملة وصل طويلة: فبدل (het rapport dat gisteren door de commissie is gepubliceerd) نقول (het gisteren door de commissie gepubliceerde rapport).",
        "تأخذ الصفة المشتقة نهاية (-e) حسب نفس قواعد الصفة العادية أمام الاسم.",
      ],
      examples: [
        { target: "De onlangs aangekondigde maatregelen treden volgende maand in werking.", ar: "الإجراءات المُعلَن عنها مؤخراً تدخل حيّز التنفيذ الشهر القادم." },
        { target: "De snel veranderende arbeidsmarkt vraagt om nieuwe vaardigheden.", ar: "سوق العمل سريع التغير يتطلب مهارات جديدة." },
      ],
      mistakes: [
        { wrong: "De lachend kinderen renden door de tuin.", right: "De lachende kinderen renden door de tuin.", whyAr: "قبل الاسم الجمع المعرّف بـ de يأخذ اسم الفاعل نهاية -e ليصبح lachende." },
      ],
      quiz: [
        {
          promptAr: "حول (المشكلات المتزايدة) إلى صفة فعلية سليمة قبل (de problemen):",
          promptTarget: "We bespreken de ___ problemen.",
          options: ["toenemende", "toegenomenen", "toeneemt", "toenemen"],
          answerIndex: 0,
          explanationAr: "اسم الفاعل من toenemen (يتزايد) مع نهاية الصفة هو toenemende.",
        },
      ],
    },
    {
      id: "nl-c1-er-combinations",
      level: "C1",
      titleAr: "اجتماع وظائف (Er) المتعددة في جملة واحدة",
      titleTarget: "Meervoudig gebruik van 'Er' en woordvolgorde",
      summaryAr: "الدمج المتقن بين er الوجودية وer المكانية وer مع حرف الجر دون تكرار مخلّ.",
      formulas: [
        { labelAr: "القاعدة الذهبية", pattern: "تظهر كلمة er مرة واحدة فقط غالباً حتى لو أدّت وظيفتين في آنٍ واحد!" },
        { labelAr: "الموقع", pattern: "مباشرة بعد الفعل المصرف (أو بعد الفاعل في الجملة التابعة)" },
      ],
      explanationAr: [
        "إذا اجتمع في الجملة سبب لوجود (er) الوجودية وسبب لوجود (er) الكمية أو المكانية، تندمجان في (er) واحدة ولا نقول (er er): مثال (Hoeveel mensen zijn er? Er zijn er vijf ← هنا يصح تكرارها بين بداية الجملة وبعد الفعل للعدد فقط!).",
        "أما بين (er) المكانية و(er) الحرفية فتُختزل في واحدة: (Ik woon er al jaren met plezier naast).",
      ],
      examples: [
        { target: "Hoeveel fouten zaten er in de tekst? Er zaten er gelukkig maar twee in.", ar: "كم خطأً كان في النص؟ لحسن الحظ لم يكن فيه إلا خطآن." },
        { target: "Er wordt al maandenlang intensief over gediscussieerd.", ar: "تجري مناقشة الأمر بكثافة منذ أشهر." },
      ],
      mistakes: [
        { wrong: "Er zijn vijf aanwezig (بدون er الثانية).", right: "Er zijn er vijf aanwezig.", whyAr: "في الجمل العددية بعد Er zijn يُلزم وجود er الثانية قبل العدد لتعويض الاسم المعدود." },
      ],
      quiz: [
        {
          promptAr: "اختر التركيب الطبيعي الصحيح:",
          promptTarget: "Zijn er nog vragen? Ja, ___.",
          options: ["er zijn er nog drie", "er zijn nog drie", "zijn er nog drie", "daar zijn nog drie"],
          answerIndex: 0,
          explanationAr: "تأخذ البداية er الوجودية، وتعود er الثانية قبل العدد drie لتمثيل كلمة vragen.",
        },
      ],
    },
    {
      id: "nl-c1-modal-particles",
      level: "C1",
      titleAr: "جزيئات النبرة والتخفيف (Toch, Wel, Maar, Eens, Even)",
      titleTarget: "Modale Partikels",
      summaryAr: "إضفاء الطابع الإنساني والدبلوماسي والطبيعي الهولندي على الطلبات والملاحظات.",
      formulas: [
        { labelAr: "لطف الطلب", pattern: "even / eens / maar (Kom maar even binnen = تفضل بالدخول لحظة)" },
        { labelAr: "التذكير والاستغراب", pattern: "toch (Je weet toch dat... = أنت تعلم طبعاً أن...) | wel (تأكيد لطيف)" },
      ],
      explanationAr: [
        "تبدو الجملة الهولندية بدون جزيئات النبرة جافة أو آمرة أحياناً: (Geef het zout!) تصبح دافئة بوضع (even): (Geef het zout even aan).",
        "لاحظ الفروق الدقيقة: (maar) تمنح الإذن أو التشجيع (Ga maar zitten)، و(toch) تفترض موافقة السامع أو تعبّر عن العجب، و(wel) تخفف حدة نفي أو تؤكد تفاؤلاً (Het komt wel goed = ستسير الأمور على ما يرام).",
      ],
      examples: [
        { target: "Kijk maar even of alles klopt, dan hoor ik het wel.", ar: "ألقِ نظرة سريعة لترى إن كان كل شيء سليماً، وسأنتظر خبرك." },
        { target: "Dat had je toch zelf ook wel kunnen bedenken!", ar: "كان بإمكانك طبعاً التفكير في ذلك بنفسك أيضاً!" },
      ],
      mistakes: [
        { wrong: "ترجمة maar بمعنى (لكن) داخل جملة الأمر.", right: "Ga maar! تعني (تفضل بالذهاب / لا بأس).", whyAr: "كلمة maar كجزيء نبرة وسط الجملة لا تعني الاستدراك بل الإذن والاطمئنان." },
      ],
      quiz: [
        {
          promptAr: "أي جزيء يخفف الأمر ويجعله دعوة دافئة؟",
          promptTarget: "Neem ___ nog een koekje!",
          options: ["gerust / maar", "toch", "niet", "slechts"],
          answerIndex: 0,
          explanationAr: "تُستعمل maar أو gerust لدعوة الضيف بأريحية ولطف.",
        },
      ],
    },
    {
      id: "nl-c1-fixed-preposition-verbs",
      level: "C1",
      titleAr: "تلازم الأفعال والصفات مع حروف الجر الثابتة",
      titleTarget: "Vaste voorzetsels bij werkwoorden en bijvoeglijke naamwoorden",
      summaryAr: "حفظ وإتقان حروف الجر الإلزامية التي يغيّر تغييرها معنى الفعل.",
      formulas: [
        { labelAr: "حروف شائعة", pattern: "wachten op (ينتظر) · denken aan (يفكر في) · houden van (يحب) · lijden aan (يعاني من)" },
        { labelAr: "تغيّر المعنى", pattern: "bestaan uit (يتكون من) ≠ bestaan in (يكمن في)" },
      ],
      explanationAr: [
        "ترجمة حرف الجر حرفياً من العربية أو الإنجليزية تسبب أخطاء شائعة؛ ففي الهولندية نقول (trots zijn op = فخور بـ)، و(bang zijn voor = خائف من)، و(geïnteresseerd in = مهتم بـ)، و(afhangen van = يعتمد على).",
        "عند إتباعها بجملة فعلية كاملة، ندخل الضمير الحرفي (er+حرف الجر) قبل (dat) أو (om te): (Ik reken erop dat je komt = أعوّل على أنك ستأتي).",
      ],
      examples: [
        { target: "Het succes van het team hangt af van een goede samenwerking.", ar: "نجاح الفريق يعتمد على التعاون الجيد." },
        { target: "Ik kijk er enorm naar uit om jullie weer te zien.", ar: "أتطلع بشوق كبير لرؤيتكم مجدداً." },
      ],
      mistakes: [
        { wrong: "Ik wacht voor de bus.", right: "Ik wacht op de bus.", whyAr: "فعل wachten يلازم حرف الجر op وليس voor." },
      ],
      quiz: [
        {
          promptAr: "اختر حرف الجر الملازم لـ (afhankelijk = معتمد على / خاضع لـ):",
          promptTarget: "De beslissing is afhankelijk ___ het budget.",
          options: ["van", "op", "aan", "met"],
          answerIndex: 0,
          explanationAr: "الصفة afhankelijk والفعل afhangen يأخذان دائماً حرف الجر van.",
        },
      ],
    },
    {
      id: "nl-c1-inversion-fronting-emphasis",
      level: "C1",
      titleAr: "التصدير البلاغي والتركيز على المفعول والموضوع",
      titleTarget: "Vooropplaatsing en nadruk (Focus)",
      summaryAr: "تحريك المفعول به أو الجملة التابعة إلى الصدارة لبناء خطاب جدلي مترابط.",
      formulas: [
        { labelAr: "تصدير المفعول", pattern: "Dat boek (1) + heb (2) + ik (3) + al gelezen" },
        { labelAr: "تصدير الجملة التابعة", pattern: "[الجملة التابعة كاملة] (1) + الفعل الرئيسي (2) + الفاعل (3)" },
      ],
      explanationAr: [
        "عندما تبدأ الجملة بجملة تابعة كاملة (Omdat het regent, ...), تُحسب تلك الجملة التابعة كلها كخانة واحدة (المركز 1)؛ لذا يقف الفعل الرئيسي المصرف مباشرة بعد الفاصلة (المركز 2) ثم الفاعل!",
        "وبنفس المنطق، لتعزيز الترابط النصي، يتصدر ضمير الإشارة (Dat, Die, Daarmee) الجملة الجديدة للربط بما قبلها.",
      ],
      examples: [
        { target: "Dat had ik eerlijk gezegd niet van hem verwacht.", ar: "بصراحة، لم أكن أتوقع ذلك منه." },
        { target: "Toen zij de uitslag hoorde, sprong zij een gat in de lucht.", ar: "عندما سمعت بالنتيجة، قفزت من شدة الفرح." },
      ],
      mistakes: [
        { wrong: "Omdat hij ziek was, hij kon niet komen.", right: "Omdat hij ziek was, kon hij niet komen.", whyAr: "الجملة التابعة كلها تحتل الموقع 1، فيكون الفعل الرئيسي kon في الموقع 2 قبل hij." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة بعد الصدارة التبعية: (حين سمع الخبرَ شعر بالارتياح):",
          promptTarget: "Toen hij het nieuws hoorde, ___.",
          options: ["voelde hij zich opgelucht", "hij voelde zich opgelucht", "zich opgelucht voelde hij", "voelde zich hij opgelucht"],
          answerIndex: 0,
          explanationAr: "لا بد من الانقلاب بعد الفاصلة: الفعل voelde أولاً ثم الفاعل hij.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "nl-c2-fossilized-subjunctive-genitive",
      level: "C2",
      titleAr: "التعابير المتحجرة والإعراب القديم (Naamvallen & Aanvoegende wijs)",
      titleTarget: "Versteende uitdrukkingen en oude naamvallen",
      summaryAr: "فهم وتوظيف العبارات الأدبية والقانونية التي تحتفظ بنهايات الإعراب القديمة وصيغة التمني.",
      formulas: [
        { labelAr: "الإعراب التاريخي الباقي", pattern: "in der daad → inderdaad | ten slotte | te allen tijde | uit hoofde van" },
        { labelAr: "صيغة التمني والتسليم", pattern: "Leve de koning! | Het zij zo | Men neme... (فليكن / ليأخذ المرء)" },
      ],
      explanationAr: [
        "رغم سقوط حالات الإعراب الأربع من الهولندية الحديثة، بقيت عشرات العبارات الرصينة تحتفظ بحالتي الجر والمضاف القديمتين مثل (ter zake = في صلب الموضوع، te goeder trouw = بحسن نية، 's avonds = مساءً).",
        "أما صيغة التمني (Aanvoegende wijs) فتظهر في الحِكم والخطب الرفيعة مثل (Het zij zo = ليكن كذلك) و(Koste wat het kost = مهما كلف الأمر).",
      ],
      examples: [
        { target: "De verklaring werd te goeder trouw afgelegd, maar bleek desalniettemin onvolledig.", ar: "أُدلي بالبيان عن حسن نية، غير أنه تبين مع ذلك أنه غير مكتمل." },
        { target: "Ter zake: we moeten te allen tijde transparant blijven.", ar: "في صلب الموضوع: يجب أن نظل شفافين في جميع الأوقات." },
      ],
      mistakes: [
        { wrong: "In goede trouw (بدل التعبير الاصطلاحي).", right: "Te goeder trouw.", whyAr: "التعابير القانونية الثابتة تُحفظ بصيغتها المتحجرة كما هي." },
      ],
      quiz: [
        {
          promptAr: "ما المعنى الدقيق للتعبير القانوني الرفيع (uit hoofde van zijn functie)؟",
          promptTarget: "Hij handelde uit hoofde van zijn functie.",
          options: ["بحكم منصبه / بصفته الوظيفية", "ضد مصلحة عمله", "قبل توليه المنصب", "رغماً عن وظيفته"],
          answerIndex: 0,
          explanationAr: "التعبير الرسمي uit hoofde van يعني (بحكم / بموجب صفة أو منصب).",
        },
      ],
    },
    {
      id: "nl-c2-schijnen-blijken-lijken",
      level: "C2",
      titleAr: "الظلال المعنوية لأفعال الدليل والظهور (Blijken, Lijken, Schijnen)",
      titleTarget: "Evidentiële werkwoorden: blijken, lijken, schijnen",
      summaryAr: "التمييز الدقيق بين الحقيقة المثبتة بالتجربة والانطباع الظاهري والخبر المنقول.",
      formulas: [
        { labelAr: "Blijken (تبيّن بالدليل القاطع)", pattern: "Het blijkt dat... / Hij blijkt gelijk te hebben" },
        { labelAr: "Lijken (يبدو للعين/الانطباع)", pattern: "Het lijkt erop dat... / Zij lijkt moe (te zijn)" },
        { labelAr: "Schijnen (يُقال / يُشاع)", pattern: "Het schijnt dat... / Hij schijnt te verhuizen" },
      ],
      explanationAr: [
        "يخلط كثيرون بين هذه الأفعال الثلاثة: (blijken) يفيد اليقين بعد تحقق وفحص، و(lijken) يعبر عن انطباع شخصي من الملاحظة، أما (schijnen) فيشير إلى سماعٍ من الغير أو ظن لم تتحقق منه بنفسك.",
        "جميعها تأخذ (te + مصدر) عندما تُربط بفعل مباشر دون (dat): (Het voorstel blijkt onhaalbaar te zijn).",
      ],
      examples: [
        { target: "Uit nieuw onderzoek blijkt dat de maatregel effectief is geweest.", ar: "يتبين من بحث جديد أن الإجراء كان فعالاً." },
        { target: "Hij schijnt jarenlang in Japan te hebben gewoond, al lijkt hij dat zelden te noemen.", ar: "يُقال إنه عاش سنوات في اليابان، وإن كان لا يبدو أنه يذكر ذلك إلا نادراً." },
      ],
      mistakes: [
        { wrong: "Uit de cijfers lijkt het dat de winst daalt.", right: "Uit de cijfers blijkt dat de winst daalt.", whyAr: "النتيجة المستخلصة من أرقام وإحصاءات تأخذ فعل التحقق blijkt لا lijkt." },
      ],
      quiz: [
        {
          promptAr: "اختر الفعل الأنسب للإشارة إلى شائعة أو خبر لم تتحقق منه بعد:",
          promptTarget: "Dat nieuwe restaurant ___ geweldig te zijn, heb ik gehoord.",
          options: ["schijnt", "blijkt", "heeft", "wordt"],
          answerIndex: 0,
          explanationAr: "وجود عبارة (سمعتُ أن...) يتوافق تماماً مع schijnen الخاص بالأخبار المنقولة.",
        },
      ],
    },
    {
      id: "nl-c2-nominalization-academic-style",
      level: "C2",
      titleAr: "الاسمية الأكاديمية وتكثيف الجمل (Nominalisering)",
      titleTarget: "Academische stijl en naamwoordstijl",
      summaryAr: "تحويل الجمل الفعلية إلى مركبات اسمية رصينة في التقارير والبحوث.",
      formulas: [
        { labelAr: "التحويل", pattern: "Omdat men de kosten verlaagt ← Door de verlaging van de kosten" },
        { labelAr: "روابط رسمية", pattern: "middels / naar aanleiding van / met het oog op / alvorens + te + مصدر" },
      ],
      explanationAr: [
        "تميل الكتابة الأكاديمية الهولندية لتحويل الأفعال إلى أسماء منتهية بـ (-ing / -tie / -heid / het + مصدر) مقترنة بحروف جر دقيقة مثل (ten behoeve van = لصالح، naar aanleiding van = استناداً إلى).",
        "كلمة (alvorens = قبل أن) رابط أدبي رفيع يأخذ (te + مصدر) عند وحدة الفاعل: (Alvorens een conclusie te trekken, bekijken we de data).",
      ],
      examples: [
        { target: "Naar aanleiding van uw verzoek gaan wij over tot herziening van het dossier.", ar: "بناءً على طلبكم نباشر بمراجعة الملف." },
        { target: "Alvorens definitieve beslissingen te nemen, dient men alle risico's te wegen.", ar: "قبل اتخاذ قرارات نهائية، ينبغي وزن جميع المخاطر." },
      ],
      mistakes: [
        { wrong: "Alvorens we beslissen, lezen we.", right: "Alvorens te beslissen, lezen we het rapport (أو Voordat we beslissen...).", whyAr: "الرابط الرسمي alvorens يتبعه عادة (te + مصدر) في الأسلوب المعياري الأنيق." },
      ],
      quiz: [
        {
          promptAr: "اختر المكافئ الأكاديمي الرصين لـ (من أجل / بهدف):",
          promptTarget: "Wij passen de regels aan ___ een eerlijkere verdeling.",
          options: ["met het oog op", "ondanks", "behalve", "krachtens"],
          answerIndex: 0,
          explanationAr: "met het oog op تعني (من أجل / واضعين نصب أعيننا الهدف التالي).",
        },
      ],
    },
    {
      id: "nl-c2-cleft-and-rhetorical-contrast",
      level: "C2",
      titleAr: "تراكيب التوكيد المقسمة والاستدراك البليغ (Het is ... die / Wat ... is)",
      titleTarget: "Kloofzinnen en retorisch contrast",
      summaryAr: "تسليط الضوء البلاغي على الفاعل أو القضية الجوهرية في المناظرات والمقالات.",
      formulas: [
        { labelAr: "المقسمة الشخصية", pattern: "Het is / was [الاسم] die / dat ... (إنما هو الذي...)" },
        { labelAr: "الموصولية التوكيدية", pattern: "Wat mij vooral opvalt, is dat ... (ما يلفت نظري خصوصاً هو أن...)" },
      ],
      explanationAr: [
        "تتيح صيغة (Wat + جملة فعلية + is dat) للكاتب والمناظر تأجيل الفكرة المحورية لرفع الترقب وإبرازها بوضوح تام.",
        "وفي التركيبة المقسمة (Het zijn niet de regels die falen, maar de handhaving ervan)، لاحظ أن الفعل (zijn) يتطابق مع الاسم الجمع بعده رغم بدء الجملة بـ (Het)!",
      ],
      examples: [
        { target: "Het zijn juist de kleine nuances die een betoog overtuigend maken.", ar: "إنها الفروق الدقيقة بالذات هي التي تجعل الحجة مقنعة." },
        { target: "Wat in deze discussie vaak over het hoofd wordt gezien, is de lange termijn.", ar: "ما يُغفَل غالباً في هذا النقاش هو المدى الطويل." },
      ],
      mistakes: [
        { wrong: "Het is de studenten die klagen.", right: "Het zijn de studenten die klagen.", whyAr: "في التركيبة المقسمة مع zijn يطابق الفعل الاسم الجمع الذي يليه (zijn de studenten)." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف السليم في التركيبة المقسمة:",
          promptTarget: "___ vooral onze eigen gewoonten die ons tegenhouden.",
          options: ["Het zijn", "Het is", "Er is", "Dat is"],
          answerIndex: 0,
          explanationAr: "لأن الاسم المحوري جمع (gewoonten)، يُصرف الفعل في الجمع: Het zijn.",
        },
      ],
    },
    {
      id: "nl-c2-nuanced-double-negation-litotes",
      level: "C2",
      titleAr: "البلاغة الهولندية والتهوين بالنفي المزدوج (Litotes) والإيقاع",
      titleTarget: "Litotes, stijlfiguren en idiomatische precisie",
      summaryAr: "إدراك دلالة النفي المزدوج المدروس والتعابير الاصطلاحية الرفيعة في النقد والأدب.",
      formulas: [
        { labelAr: "التهوين البليغ (Litotes)", pattern: "niet onverdienstelijk (= جدير بالثناء) | geenszins onbelangrijk (= بالغ الأهمية)" },
        { labelAr: "جزيئات التصغير النقدي", pattern: "niet bepaald (= ليس تماماً) · allerminst (= أبداً/إطلاقاً)" },
      ],
      explanationAr: [
        "يشتهر الأسلوب الهولندي الراقي بالتحفظ الذكي والابتعاد عن المبالغة الفجّة عبر النفي المزدوج: فقولهم (niet onaardig) قد يعني مدحاً حقيقياً رصيناً أو تحفظاً مهذباً حسب السياق.",
        "كلمات مثل (allerminst = أبداً على الإطلاق) و(geenszins = بأي حال من الأحوال) ترفع مستوى النفي إلى قمة الرصانة التحريرية.",
      ],
      examples: [
        { target: "De uitvoering van het stuk was geenszins onverdienstelijk, al bleef het slot wat mat.", ar: "كان أداء القطعة جديراً بالتقدير تماماً، وإن بدت الخاتمة باهتة بعض الشيء." },
        { target: "Deze verandering is allerminst vanzelfsprekend en vereist zorgvuldige afweging.", ar: "هذا التغيير ليس مسلَّماً به على الإطلاق ويتطلب موازنة دقيقة." },
      ],
      mistakes: [
        { wrong: "Het is allerminst geen probleem (نفيان متضادان).", right: "Het is geenszins een probleem / allerminst eenvoudig.", whyAr: "كلمتا allerminst و geenszins تفيدان النفي القاطع بذاتهما ولا تجتمعان مع geen لنفي بسيط." },
      ],
      quiz: [
        {
          promptAr: "ماذا يفيد التعبير (geenszins onbelangrijk) في مقال نقدي هولندي؟",
          promptTarget: "اختر التفسير الدقيق:",
          options: ["بالغ الأهمية (نفي النفي للتأكيد الرصين)", "غير مهم بتاتاً", "مشكوك في صحته", "سريع الزوال"],
          answerIndex: 0,
          explanationAr: "نفي (onbelangrijk = غير مهم) بـ (geenszins = ليس بأي حال) يؤكد أهميته الكبيرة بأسلوب رصين.",
        },
      ],
    },
  ],
};
