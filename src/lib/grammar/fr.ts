import type { LanguageGrammarCurriculum } from "./types";

export const FR_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "fr",
  nameAr: "الفرنسية",
  nativeName: "Français",
  flag: "🇫🇷",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الفرنسية الكامل من A1 إلى C2: الأدوات والمذكر والمؤنث، أزمنة الحاضر والماضي المركب والناقص، ضمائر المفعول والمكان y/en، صيغة الشرط والشك Subjonctif، والأساليب الأدبية.",
  rules: [
    // ==================== A1 ====================
    {
      id: "fr-a1-articles-gender",
      level: "A1",
      titleAr: "أدوات التعريف والتنكير والتجزئة",
      titleTarget: "Articles définis, indéfinis et partitifs",
      summaryAr: "تحديد جنس الاسم واختيار الأداة المناسبة للمعدود وغير المعدود.",
      formulas: [
        { labelAr: "التعريف", pattern: "le (مذكر) · la (مؤنث) · l' (قبل علة) · les (جمع)" },
        { labelAr: "التنكير", pattern: "un (مذكر) · une (مؤنث) · des (جمع)" },
        { labelAr: "التجزئة", pattern: "du · de la · de l' · des (تتحول إلى de بعد النفي)" },
      ],
      explanationAr: [
        "كل اسم في الفرنسية إما مذكر أو مؤنث، وتحذف (le/la) لتصبح (l') قبل حرف علة أو h صامتة (l'ami, l'hôtel).",
        "أدوات التجزئة (du, de la) تُستعمل مع الكميات غير المحددة كالطعام والشراب، وتتحول إلى (de / d') في الجملة المنفية (Je ne bois pas de café).",
      ],
      table: {
        titleAr: "جدول الأدوات الأساسية",
        headers: ["النوع", "التعريف", "التنكير", "التجزئة"],
        rows: [
          ["مذكر مفرد", "le livre", "un livre", "du pain"],
          ["مؤنث مفرد", "la table", "une table", "de la soupe"],
          ["مبدوء بعلة", "l'eau", "un ami / une amie", "de l'eau"],
          ["جمع", "les livres", "des amis", "des fruits"],
        ],
      },
      examples: [
        { target: "Je prends du thé, mais je ne prends pas de sucre.", ar: "أشرب بعض الشاي، لكني لا آخذ سكراً.", noteAr: "du تحولت إلى de بعد ne...pas" },
        { target: "L'hôtel est près de la gare.", ar: "الفندق قريب من المحطة." },
      ],
      mistakes: [
        { wrong: "Je ne mange pas du pain.", right: "Je ne mange pas de pain.", whyAr: "بعد النفي (ne...pas) تتحول أداة التجزئة والتنكير إلى de ما عدا مع فعل être." },
      ],
      quiz: [
        {
          promptAr: "اختر الأداة الصحيحة بعد النفي:",
          promptTarget: "Il n'a pas ___ voiture.",
          options: ["une", "de", "de la", "du"],
          answerIndex: 1,
          explanationAr: "في الجملة المنفية مع فعل غير être، تتحول un/une/des وdu/de la إلى de.",
        },
      ],
    },
    {
      id: "fr-a1-etre-avoir",
      level: "A1",
      titleAr: "فعلا الكينونة والملكية (Être و Avoir)",
      titleTarget: "Les verbes Être et Avoir",
      summaryAr: "أهم فعلين في الفرنسية لبناء الجملة الأساسية والتعبير عن العمر والمشاعر.",
      formulas: [
        { labelAr: "Être (يكون)", pattern: "je suis, tu es, il/elle est, nous sommes, vous êtes, ils/elles sont" },
        { labelAr: "Avoir (يملك)", pattern: "j'ai, tu as, il/elle a, nous avons, vous avez, ils/elles ont" },
      ],
      explanationAr: [
        "يُستعمل (être) للهوية، الجنسية، المهنة (بدون أداة تنكير: Il est médecin)، والصفات والموقع.",
        "يُستعمل (avoir) للملكية وللعمر والأحاسيس الجسدية خلافاً للإنجليزية والعربية: (J'ai 20 ans = عمري 20 سنة، J'ai faim = أنا جائع).",
      ],
      examples: [
        { target: "Nous sommes étudiants et nous avons un examen demain.", ar: "نحن طلاب ولدينا امتحان غداً." },
        { target: "Elle a froid, elle est fatiguée.", ar: "هي تشعر بالبرد، وهي متعبة." },
      ],
      mistakes: [
        { wrong: "Je suis 25 ans.", right: "J'ai 25 ans.", whyAr: "العمر في الفرنسية يأخذ فعل avoir دائماً وليس être." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف الصحيح للعمر:",
          promptTarget: "Mon frère ___ dix-huit ans.",
          options: ["est", "a", "es", "ont"],
          answerIndex: 1,
          explanationAr: "العمر يأخذ فعل avoir، ومع الضمير المفرد il يكون a.",
        },
      ],
    },
    {
      id: "fr-a1-present-er",
      level: "A1",
      titleAr: "المضارع البسيط (المجموعات الثلاث)",
      titleTarget: "Le présent de l'indicatif",
      summaryAr: "تصريف أفعال (-er) المنتظمة وأبرز أفعال المجموعتين الثانية والثالثة.",
      formulas: [
        { labelAr: "مجموعة -er (90% من الأفعال)", pattern: "-e, -es, -e, -ons, -ez, -ent" },
        { labelAr: "مجموعة -ir المنتظمة", pattern: "-is, -is, -it, -issons, -issez, -issent" },
      ],
      explanationAr: [
        "في أفعال (-er) مثل parler نحذف (-er) ونضيف النهايات؛ لاحظ أن نهايات (-e, -es, -e, -ent) لا تُنطق!",
        "أفعال المجموعة الثالثة غير منتظمة ويجب حفظ أشهرها: (aller: je vais, faire: je fais, venir: je viens, pouvoir: je peux, vouloir: je veux).",
      ],
      examples: [
        { target: "Ils parlent français mais ils préfèrent écrire en arabe.", ar: "هم يتحدثون الفرنسية لكنهم يفضلون الكتابة بالعربية." },
        { target: "Tu vas au marché et tu achètes des légumes.", ar: "أنت تذهب إلى السوق وتشتري خضاراً." },
      ],
      mistakes: [
        { wrong: "Ils parlentent vite.", right: "Ils parlent vite.", whyAr: "نهاية الغائب الجمع هي -ent ولا تُنطق، وليس -entent." },
      ],
      quiz: [
        {
          promptAr: "صرف الفعل مع nous:",
          promptTarget: "Nous (finir) ___ notre travail à cinq heures.",
          options: ["finons", "finissons", "finissez", "finissent"],
          answerIndex: 1,
          explanationAr: "finir من المجموعة الثانية وتأخذ -issons مع nous.",
        },
      ],
    },
    {
      id: "fr-a1-negation-questions",
      level: "A1",
      titleAr: "النفي وطرح السؤال البسيط",
      titleTarget: "La négation et l'interrogation",
      summaryAr: "طرق النفي حول الفعل المصرف وصياغة الأسئلة باللهجات الثلاث.",
      formulas: [
        { labelAr: "النفي الأساسي", pattern: "Sujet + ne (n') + Verbe + pas" },
        { labelAr: "أشكال السؤال", pattern: "1) النبرة  2) Est-ce que + جملة  3) قلب الفعل والفاعل" },
      ],
      explanationAr: [
        "تُحاصر أداتا النفي (ne...pas) الفعل المصرف فقط. وتصبح (ne) إلى (n') أمام حرف علة (Je n'aime pas).",
        "أسهل صيغة رسمية ومفهومة هي وضع (Est-ce que) في بداية الجملة الخبرية دون تغيير الترتيب.",
      ],
      examples: [
        { target: "Est-ce que vous habitez ici ? — Non, je n'habite pas ici.", ar: "هل تسكنون هنا؟ — لا، لا أسكن هنا." },
        { target: "Où allez-vous ce soir ?", ar: "إلى أين تذهبون هذا المساء؟" },
      ],
      mistakes: [
        { wrong: "Je ne pas comprends.", right: "Je ne comprends pas.", whyAr: "يوضع الفعل المصرف بين ne و pas." },
      ],
      quiz: [
        {
          promptAr: "اختر النفي الصحيح:",
          promptTarget: "Elle ___ aime ___ le café noir.",
          options: ["ne / pas", "n' / pas", "pas / ne", "ne / rien"],
          answerIndex: 1,
          explanationAr: "الفعل aime يبدأ بحرف علة فتُختصر ne إلى n'.",
        },
      ],
    },
    {
      id: "fr-a1-possessives-adjectives",
      level: "A1",
      titleAr: "صفات الملكية وتطابق الصفات",
      titleTarget: "Adjectifs possessifs et accord",
      summaryAr: "التعبير عن الملكية (mon/ma/mes) ومطابقة الصفة وموقعها.",
      formulas: [
        { labelAr: "الملكية", pattern: "mon/ma/mes · ton/ta/tes · son/sa/ses · notre/nos · votre/vos · leur/leurs" },
        { labelAr: "استثناء صوتي", pattern: "mon / ton / son تُستخدم قبل المؤنث المبدوء بعلة" },
      ],
      explanationAr: [
        "اختيار (son) أو (sa) يعتمد على جنس المملوك وليس المالك (عكس الإنجليزية!): كتابها = son livre (لأن livre مذكر).",
        "تأتي أغلب الصفات بعد الاسم (une voiture rouge)، لكن صفات الجمال والعمر والحجم والخير تأتي قبله (un grand jardin, une belle maison).",
      ],
      examples: [
        { target: "Voici mon amie Nadia et sa nouvelle voiture.", ar: "هذه صديقتي نادية وسيارتها الجديدة.", noteAr: "mon amie بدل ma amie لسهولة النطق" },
        { target: "Nos enfants sont très polis.", ar: "أطفالنا مهذبون جداً." },
      ],
      mistakes: [
        { wrong: "Ma amie est gentille.", right: "Mon amie est gentille.", whyAr: "الاسم المؤنث المبدوء بحرف علة يأخذ mon/ton/son منعاً لالتقاء العلتين." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول: مدرستها كبيرة؟",
          promptTarget: "___ école est grande. (école مؤنث)",
          options: ["Sa", "Son", "Ses", "Leur"],
          answerIndex: 1,
          explanationAr: "لأن école اسم مؤنث يبدأ بحرف علة، نستخدم son بدلاً من sa.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "fr-a2-passe-compose",
      level: "A2",
      titleAr: "الماضي المركب (Passé Composé)",
      titleTarget: "Le Passé Composé (avoir et être)",
      summaryAr: "الزمن الرئيسي لسرد أحداث منتهية في الماضي مع فعل مساعد واسم مفعول.",
      formulas: [
        { labelAr: "القاعدة", pattern: "avoir / être (في الحاضر) + Participe passé" },
        { labelAr: "أفعال être", pattern: "أفعال الحركة والبقاء (14 فعلاً: aller, venir, arriver, partir, naître, mourir...) + الأفعال الانعكاسية" },
      ],
      explanationAr: [
        "معظم الأفعال تأخذ (avoir) ولا يتطابق اسم المفعول مع الفاعل. أما أفعال الحركة الـ14 والأفعال الانعكاسية فتأخذ (être) ويتطابق اسم المفعول جنساً وعدداً مع الفاعل (Elle est partie, Ils sont venus).",
        "اسم المفعول المنتظم: (-er → -é)، (-ir → -i)، وبعض الشواذ المهمة: (faire → fait, voir → vu, prendre → pris, écrire → écrit).",
      ],
      table: {
        titleAr: "الفرق في التطابق بين avoir و être",
        headers: ["المساعد", "مثال مذكر", "مثال مؤنث", "مثال جمع مؤنث"],
        rows: [
          ["avoir", "Il a mangé", "Elle a mangé", "Elles ont mangé"],
          ["être", "Il est allé", "Elle est allée", "Elles sont allées"],
          ["انعكاسي", "Il s'est levé", "Elle s'est levée", "Elles se sont levées"],
        ],
      },
      examples: [
        { target: "Hier, nous sommes allés au cinéma et nous avons vu un film génial.", ar: "أمس ذهبنا إلى السينما وشاهدنا فيلماً رائعاً." },
        { target: "Marie est arrivée à l'heure.", ar: "وصلت ماري في الوقت المحدد." },
      ],
      mistakes: [
        { wrong: "J'ai allé à Paris.", right: "Je suis allé à Paris.", whyAr: "الفعل aller يأخذ المساعد être دائماً." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف الصحيح:",
          promptTarget: "Elles ___ tôt ce matin. (partir)",
          options: ["ont parti", "sont parti", "sont parties", "ont parties"],
          answerIndex: 2,
          explanationAr: "partir يأخذ être، ومع جمع المؤنث Elles نضيف -es ليصبح parties.",
        },
      ],
    },
    {
      id: "fr-a2-imparfait-vs-pc",
      level: "A2",
      titleAr: "الماضي الناقص مقابل الماضي المركب",
      titleTarget: "L'Imparfait vs Passé Composé",
      summaryAr: "التفريق بين العادة والوصف في الماضي مقابل الحدث المفاجئ المكتمل.",
      formulas: [
        { labelAr: "بناء Imparfait", pattern: "جذر الفعل مع nous في الحاضر + (-ais, -ais, -ait, -ions, -iez, -aient)" },
        { labelAr: "الاستعمال", pattern: "Imparfait (وصف/عادة/خلفية) + Passé composé (حدث قاطع محدد)" },
      ],
      explanationAr: [
        "الاستثناء الوحيد في جذر Imparfait هو فعل être: جذره (ét-) ليصبح (j'étais, nous étions).",
        "تخيّل Imparfait كخلفية المشهد (كان الجو ممطراً، كنت أقرأ) وPassé composé كالفعل الذي وقع فجأة (رنّ الهاتف).",
      ],
      examples: [
        { target: "Quand j'étais petit, je jouais au football tous les jours.", ar: "عندما كنت صغيراً، كنت ألعب كرة القدم كل يوم." },
        { target: "Il dormait quand le téléphone a sonné.", ar: "كان نائماً عندما رنّ الهاتف." },
      ],
      mistakes: [
        { wrong: "Hier, il faisait un accident à 10h.", right: "Hier, il a eu un accident à 10h.", whyAr: "الحدث المحدد بزمن منتهٍ يُصرف في Passé composé." },
      ],
      quiz: [
        {
          promptAr: "أكمل الحدث القاطع:",
          promptTarget: "Je regardais la télé quand tu ___.",
          options: ["entrais", "es entré", "entres", "entre"],
          answerIndex: 1,
          explanationAr: "الحدث الطويل الخلفي Imparfait والحدث القاطع المفاجئ Passé composé.",
        },
      ],
    },
    {
      id: "fr-a2-futur-proche-passe-recent",
      level: "A2",
      titleAr: "المستقبل القريب والماضي الحديث",
      titleTarget: "Futur proche et Passé récent",
      summaryAr: "التعبير السريع عن فعل سيحدث بعد قليل أو حدث للتو.",
      formulas: [
        { labelAr: "المستقبل القريب", pattern: "aller (حاضر) + Infinitif" },
        { labelAr: "الماضي الحديث", pattern: "venir (حاضر) + de + Infinitif" },
      ],
      explanationAr: [
        "نستخدم (aller + المصدر) لما تخطط له قريباً جداً (Je vais partir)، وهو شائع جداً في المحادثة اليومية.",
        "نستخدم (venir de + المصدر) لترجمة كلمة «للتو» (Il vient de sortir = خرج للتو).",
      ],
      examples: [
        { target: "Attention, le train va partir dans deux minutes !", ar: "انتبه، القطار سينطلق خلال دقيقتين!" },
        { target: "Nous venons de finir le dîner.", ar: "لقد انتهينا للتو من العشاء." },
      ],
      mistakes: [
        { wrong: "Je viens finir mon travail.", right: "Je viens de finir mon travail.", whyAr: "يجب وجود حرف الجر de بين venir والمصدر في الماضي الحديث." },
      ],
      quiz: [
        {
          promptAr: "كيف تعبّر عن «لقد وصل للتو»؟",
          promptTarget: "Il ___ d'arriver.",
          options: ["va", "vient", "est", "a"],
          answerIndex: 1,
          explanationAr: "صيغة الماضي الحديث هي venir de + infinitif.",
        },
      ],
    },
    {
      id: "fr-a2-pronoms-cod-coi",
      level: "A2",
      titleAr: "ضمائر المفعول المباشر وغير المباشر",
      titleTarget: "Les pronoms COD et COI",
      summaryAr: "تجنب تكرار الأسماء باستخدام (le, la, les) و (lui, leur).",
      formulas: [
        { labelAr: "المباشر (بدون حرف جر)", pattern: "me, te, le, la, l', nous, vous, les + Verbe" },
        { labelAr: "غير المباشر (مع à + عاقل)", pattern: "me, te, lui, nous, vous, leur + Verbe" },
      ],
      explanationAr: [
        "يوضع الضمير دائماً قبل الفعل المصرف (أو قبل المصدر إن وجد فعلان: Je vais le voir).",
        "إذا كان الفاعل مؤنثاً أو جمعاً والضمير المباشر قبله في Passé composé، يتطابق اسم المفعول معه: (Cette lettre ? Je l'ai écrite).",
      ],
      examples: [
        { target: "Tu vois Paul ? — Oui, je le vois et je lui parle.", ar: "هل ترى بول؟ — نعم، أراه وأتحدث إليه." },
        { target: "Mes parents ? Je leur téléphone chaque soir.", ar: "والداي؟ أتصل بهما كل مساء.", noteAr: "téléphoner à quelqu'un → leur للجمع" },
      ],
      mistakes: [
        { wrong: "Je le téléphone tous les jours.", right: "Je lui téléphone tous les jours.", whyAr: "الفعل téléphoner يأخذ حرف الجر à فنستخدم lui وليس le." },
      ],
      quiz: [
        {
          promptAr: "عوض عن (à mes amis):",
          promptTarget: "J'écris souvent à mes amis. → Je ___ écris souvent.",
          options: ["les", "leur", "leurs", "lui"],
          answerIndex: 1,
          explanationAr: "écrire à يأخذ مفعولاً غير مباشر، وضمير الجمع هو leur (بدون s).",
        },
      ],
    },
    {
      id: "fr-a2-comparatif-superlatif",
      level: "A2",
      titleAr: "المقارنة والتفضيل",
      titleTarget: "Le comparatif et le superlatif",
      summaryAr: "المقارنة بالصفات والظروف والأسماء والشواذ (meilleur / mieux).",
      formulas: [
        { labelAr: "الصفات", pattern: "plus / moins / aussi + Adjectif + que" },
        { labelAr: "التفضيل", pattern: "le / la / les + plus (أو moins) + Adjectif" },
      ],
      explanationAr: [
        "تذكّر الشواذ الذهبية: صفة (bon) تصبح (meilleur/e) وليس plus bon؛ وظرف (bien) يصبح (mieux) وليس plus bien.",
        "عند المقارنة في الكمية بالأسماء نضيف (de): (Il a plus de livres que moi).",
      ],
      examples: [
        { target: "Ce restaurant est meilleur que l'autre, et on y mange mieux.", ar: "هذا المطعم أفضل من الآخر، ونأكل فيه بشكل أفضل." },
        { target: "C'est la ville la plus ancienne du pays.", ar: "إنها أقدم مدينة في البلاد." },
      ],
      mistakes: [
        { wrong: "Ce gâteau est plus bon.", right: "Ce gâteau est meilleur.", whyAr: "الصفة bon في المقارنة تتحول إلى meilleur." },
      ],
      quiz: [
        {
          promptAr: "اختر الظرف الصحيح للمقارنة:",
          promptTarget: "Elle parle français ___ que l'année dernière.",
          options: ["meilleur", "mieux", "plus bon", "meilleure"],
          answerIndex: 1,
          explanationAr: "نحن نصف الفعل parle (ظرف) فنستخدم mieux بدل bien.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "fr-b1-pronoms-y-en",
      level: "B1",
      titleAr: "الضميران (Y) و (En)",
      titleTarget: "Les pronoms Y et EN",
      summaryAr: "استبدال الأماكن وحرف الجر (à) بـ (y)، والكميات وحرف الجر (de) بـ (en).",
      formulas: [
        { labelAr: "Y", pattern: "يحل محل مكان مسبوق بحرف جر، أو (à + شيء غير عاقل)" },
        { labelAr: "EN", pattern: "يحل محل (du/de la/des)، أو (de + شيء)، أو كمية بعد رقم" },
      ],
      explanationAr: [
        "للمكان: (Tu vas à Paris ? — Oui, j'y vais). وللفعل المتعدي بـ à مع غير العاقل: (Tu penses à ton projet ? — J'y pense).",
        "للكمية: (Tu as des frères ? — Oui, j'en ai deux). لاحظ أن الرقم يُذكر في نهاية الجملة و(en) يعوّض عن الاسم.",
      ],
      examples: [
        { target: "Tu es allé à la banque ? — Oui, j'en viens tout juste.", ar: "هل ذهبت إلى البنك؟ — نعم، لقد عدت منه للتو.", noteAr: "venir de → en / aller à → y" },
        { target: "Des pommes ? J'en veux trois kilos, s'il vous plaît.", ar: "تفاح؟ أريد منه ثلاثة كيلوغرامات من فضلك." },
      ],
      mistakes: [
        { wrong: "Tu penses à ton ami ? — Oui, j'y pense.", right: "Oui, je pense à lui.", whyAr: "مع العاقل بعد à نستخدم الضمائر المنفصلة (à lui/à elle) وليس y." },
      ],
      quiz: [
        {
          promptAr: "اختر الضمير المناسب:",
          promptTarget: "Tu bois du café ? — Oui, j'___ bois le matin.",
          options: ["y", "le", "en", "lui"],
          answerIndex: 2,
          explanationAr: "المفعول مسبوق بأداة التجزئة du، فيُعوض بالضمير en.",
        },
      ],
    },
    {
      id: "fr-b1-futur-simple-conditionnel",
      level: "B1",
      titleAr: "المستقبل البسيط والشرطي الحاضر",
      titleTarget: "Futur simple et Conditionnel présent",
      summaryAr: "الحديث عن المستقبل البعيد والوعود مقابل الطلب المهذب والأمنيات.",
      formulas: [
        { labelAr: "Futur simple", pattern: "المصدر + (-ai, -as, -a, -ons, -ez, -ont)" },
        { labelAr: "Conditionnel présent", pattern: "جذر المستقبل + نهايات الناقص (-ais, -ais, -ait, -ions, -iez, -aient)" },
      ],
      explanationAr: [
        "الزمنان يشتركان في نفس الجذور الشاذة مثل: (être → ser-, avoir → aur-, aller → ir-, faire → fer-, savoir → saur-, pouvoir → pourr-, vouloir → voudr-).",
        "الشرطي (Conditionnel) أداة التهذيب الأولى في الفرنسية (Je voudrais, Pourriez-vous) وأسلوب النصيحة (Tu devrais).",
      ],
      examples: [
        { target: "L'année prochaine, j'irai au Canada et j'apprendrai mieux.", ar: "العام المقبل سأذهب إلى كندا وسأتعلم بشكل أفضل." },
        { target: "Pourriez-vous m'aider ? Je voudrais un renseignement.", ar: "هل يمكنكم مساعدتي؟ أود استفساراً." },
      ],
      mistakes: [
        { wrong: "Si j'aurai du temps, je viendrai.", right: "Si j'ai du temps, je viendrai.", whyAr: "بعد Si الشرطية لا نستخدم المستقبل أو الشرطي أبداً، بل الحاضر أو الناقص." },
      ],
      quiz: [
        {
          promptAr: "اطلب بأسلوب مهذب:",
          promptTarget: "___-vous fermer la fenêtre, s'il vous plaît ?",
          options: ["Pouvez", "Pourriez", "Pourrez", "Pouviez"],
          answerIndex: 1,
          explanationAr: "الشرطي الحاضر (Pourriez) هو الصيغة المهذبة للطلب.",
        },
      ],
    },
    {
      id: "fr-b1-pronoms-relatifs",
      level: "B1",
      titleAr: "ضمائر الوصل (Qui, Que, Où, Dont)",
      titleTarget: "Les pronoms relatifs simples",
      summaryAr: "ربط الجمل دون تكرار حسب وظيفة الاسم الموصول.",
      formulas: [
        { labelAr: "Qui", pattern: "فاعل الجملة الثانية (يتبعه فعل)" },
        { labelAr: "Que (Qu')", pattern: "مفعول به مباشر (يتبعه فاعل + فعل)" },
        { labelAr: "Où / Dont", pattern: "Où (مكان/زمان) · Dont (يعوّض عن de)" },
      ],
      explanationAr: [
        "يعتمد اختيار (qui) أو (que) على وظيفة الكلمة في الجملة الثانية، وليس هل هي عاقل أم لا!",
        "ضمير (dont) يعوض أي تعبير يحتوي (de): مثل (parler de, avoir besoin de, être fier de, la voiture dont la couleur...).",
      ],
      examples: [
        { target: "Le livre que je lis raconte une histoire qui me touche.", ar: "الكتاب الذي أقرؤه يروي قصة تلامسني." },
        { target: "C'est le film dont tout le monde parle.", ar: "هذا هو الفيلم الذي يتحدث عنه الجميع.", noteAr: "parler de → dont" },
      ],
      mistakes: [
        { wrong: "La ville que j'habite est calme.", right: "La ville où j'habite est calme.", whyAr: "المكان يأخذ où (بمعنى حيث/فيها) ما دام الفعل يأخذ حرف جر مكانياً." },
      ],
      quiz: [
        {
          promptAr: "أكمل بضمير الوصل المناسب:",
          promptTarget: "Voici l'outil ___ j'ai besoin pour réparer la porte.",
          options: ["que", "qui", "où", "dont"],
          answerIndex: 3,
          explanationAr: "التعبير هو avoir besoin de، لذا نستخدم dont.",
        },
      ],
    },
    {
      id: "fr-b1-subjonctif-intro",
      level: "B1",
      titleAr: "مقدمة في صيغة الشك (Subjonctif présent)",
      titleTarget: "Le Subjonctif présent",
      summaryAr: "الصيغة المستخدمة بعد أفعال الرغبة والضرورة والمشاعر.",
      formulas: [
        { labelAr: "التكوين", pattern: "جذر ils في الحاضر + (-e, -es, -e, -ions, -iez, -ent)" },
        { labelAr: "القاعدة الذهبية", pattern: "Il faut que + فاعل مختلف + Subjonctif" },
      ],
      explanationAr: [
        "تُستخدم بعد: الرغبة (vouloir que)، الضرورة (il faut que)، المشاعر (être content que, avoir peur que)، والروابط مثل (bien que, pour que, avant que).",
        "الشواذ الكبرى يجب حفظها: (être → que je sois), (avoir → que j'aie), (aller → que j'aille), (faire → que je fasse), (savoir → que je sache), (pouvoir → que je puisse).",
      ],
      examples: [
        { target: "Il faut que tu finisses tes devoirs avant qu'il ne soit trop tard.", ar: "يجب أن تنهي واجباتك قبل فوات الأوان." },
        { target: "Je suis ravi que vous puissiez venir.", ar: "يسعدني أنكم تستطيعون الحضور." },
      ],
      mistakes: [
        { wrong: "Il faut que je vais chez le médecin.", right: "Il faut que j'aille chez le médecin.", whyAr: "بعد il faut que يجب استخدام Subjonctif (j'aille) وليس الحاضر." },
      ],
      quiz: [
        {
          promptAr: "صرف الفعل في Subjonctif:",
          promptTarget: "Je veux que tu ___ la vérité. (dire)",
          options: ["dis", "dises", "diras", "dirais"],
          answerIndex: 1,
          explanationAr: "جذر ils dis- مع النهاية -es في Subjonctif يعطي dises.",
        },
      ],
    },
    {
      id: "fr-b1-hypotheses-si",
      level: "B1",
      titleAr: "جمل الشرط الثلاث مع (Si)",
      titleTarget: "Les trois types d'hypothèse avec Si",
      summaryAr: "الشرط المحتمل في المستقبل، والخيالي في الحاضر، والندم في الماضي.",
      formulas: [
        { labelAr: "محتمل", pattern: "Si + Présent → Présent / Futur simple" },
        { labelAr: "خيالي (الآن)", pattern: "Si + Imparfait → Conditionnel présent" },
        { labelAr: "ماضٍ (ندم)", pattern: "Si + Plus-que-parfait → Conditionnel passé" },
      ],
      explanationAr: [
        "تُطوى (si) أمام (il / ils) فتصبح (s'il / s'ils)، ولا تُطوى أمام (elle / on).",
        "احذر أن تضع المستقبل أو الشرطي في جملة (si) مباشرة.",
      ],
      examples: [
        { target: "Si j'avais plus d'argent, je voyagerais autour du monde.", ar: "لو كان لدي مال أكثر، لسافرت حول العالم." },
        { target: "S'il fait beau demain, nous irons à la plage.", ar: "إذا كان الجو جميلاً غداً، سنذهب إلى الشاطئ." },
      ],
      mistakes: [
        { wrong: "Si je serais riche, j'achèterais cette maison.", right: "Si j'étais riche, j'achèterais cette maison.", whyAr: "في الشرط الخيالي نستخدم Imparfait بعد si." },
      ],
      quiz: [
        {
          promptAr: "أكمل الشرط الخيالي:",
          promptTarget: "Si tu ___ plus attention, tu ne ferais pas cette erreur.",
          options: ["fais", "faisais", "feras", "ferais"],
          answerIndex: 1,
          explanationAr: "جواب الشرط ferais (Conditionnel)، لذا فعل الشرط بعد si يكون Imparfait (faisais).",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "fr-b2-plus-que-parfait-anterieur",
      level: "B2",
      titleAr: "الماضي التام والمستقبل السابق",
      titleTarget: "Plus-que-parfait et Futur antérieur",
      summaryAr: "ترتيب الأسبقية الزمنية في الماضي والمستقبل بدقة.",
      formulas: [
        { labelAr: "Plus-que-parfait", pattern: "avoir/être (في Imparfait) + Participe passé" },
        { labelAr: "Futur antérieur", pattern: "avoir/être (في Futur simple) + Participe passé" },
      ],
      explanationAr: [
        "يُستعمل (Plus-que-parfait) لحدث وقع قبل حدث آخر في الماضي (Quand je suis arrivé, le film avait déjà commencé).",
        "يُستعمل (Futur antérieur) لحدث سيكتمل قبل نقطة مستقبلية، وغالباً بعد (quand / dès que / après que): (Quand j'aurai fini, je t'appellerai).",
      ],
      examples: [
        { target: "Elle a réussi parce qu'elle avait beaucoup travaillé.", ar: "نجحت لأنها كانت قد اجتهدت كثيراً قبل ذلك." },
        { target: "Dès que tu seras arrivé, envoie-moi un message.", ar: "بمجرد أن تصل (تكون قد وصلت)، أرسل لي رسالة." },
      ],
      mistakes: [
        { wrong: "Quand il est arrivé, j'avais déjà mangé hier.", right: "Quand il est arrivé, j'avais déjà mangé.", whyAr: "الأسبقية تُفهم من السياق دون تكرار ظرفي يشتت الحدثين." },
      ],
      quiz: [
        {
          promptAr: "اختر الزمن للأسبقية في الماضي:",
          promptTarget: "Il a perdu les clés qu'il ___ le matin.",
          options: ["a trouvées", "avait trouvées", "trouvait", "trouvera"],
          answerIndex: 1,
          explanationAr: "العثور على المفاتيح سبق ضياعها في الماضي، لذا نستخدم Plus-que-parfait.",
        },
      ],
    },
    {
      id: "fr-b2-discours-indirect",
      level: "B2",
      titleAr: "الكلام المنقول وتطابق الأزمنة",
      titleTarget: "Le discours rapporté et la concordance des temps",
      summaryAr: "نقل الأقوال والأسئلة مع تحويل الأزمنة والظروف عند النقل بالماضي.",
      formulas: [
        { labelAr: "خبر منقول", pattern: "Il a dit que + جملة" },
        { labelAr: "سؤال كلي / جزئي", pattern: "Il a demandé si... / ce que... / ce qui..." },
      ],
      explanationAr: [
        "إذا كان فعل القول ماضياً (Il a dit)، يتحول الحاضر إلى Imparfait، والماضي المركب إلى Plus-que-parfait، والمستقبل البسيط إلى Conditionnel présent.",
        "في السؤال المنقول تتحول (Qu'est-ce que) إلى (ce que)، و(Qu'est-ce qui) إلى (ce qui) دون قلب الفعل.",
      ],
      examples: [
        { target: "Il m'a dit : « Je viendrai demain. » → Il m'a dit qu'il viendrait le lendemain.", ar: "قال لي إنه سيأتي في اليوم التالي." },
        { target: "Elle m'a demandé ce que je voulais faire.", ar: "سألتني عمّا كنت أريد فعله." },
      ],
      mistakes: [
        { wrong: "Il m'a demandé qu'est-ce que je fais.", right: "Il m'a demandé ce que je faisais.", whyAr: "في السؤال المنقول نستخدم ce que وليس qu'est-ce que." },
      ],
      quiz: [
        {
          promptAr: "حوّل: Il a dit « Je suis fatigué »",
          promptTarget: "Il a dit qu'il ___ fatigué.",
          options: ["est", "était", "sera", "a été"],
          answerIndex: 1,
          explanationAr: "الحاضر suis يتحول إلى Imparfait (était) لأن فعل القول ماضٍ.",
        },
      ],
    },
    {
      id: "fr-b2-double-pronoms",
      level: "B2",
      titleAr: "تتابع ضميرين في الجملة والوصول المركب",
      titleTarget: "Les doubles pronoms et relatifs composés",
      summaryAr: "ترتيب الضمائر المتعددة أمام الفعل واستخدام (lequel / auquel / duquel).",
      formulas: [
        { labelAr: "ترتيب الضمائر", pattern: "me/te/se/nous/vous → le/la/les → lui/leur → y → en" },
        { labelAr: "الوصل المركب", pattern: "حرف جر + lequel / laquelle / lesquels / lesquelles" },
      ],
      explanationAr: [
        "لا يلتقي ضمير من المجموعة الأولى مع (lui/leur). عند اجتماع ضميرين يسبق (le/la/les) الضمير (lui/leur): (Je le lui donne = أعطيه إياه).",
        "بعد حروف الجر (avec, pour, sans, sur, dans) مع الأشياء نستخدم (lequel) وتندمج (à + lequel → auquel) و(de + lequel → duquel).",
      ],
      examples: [
        { target: "Ce livre ? Je te le prête avec plaisir.", ar: "هذا الكتاب؟ أُعيرك إياه بكل سرور." },
        { target: "C'est le projet auquel je travaille depuis six mois.", ar: "هذا هو المشروع الذي أعمل عليه منذ ستة أشهر." },
      ],
      mistakes: [
        { wrong: "Je lui le donne.", right: "Je le lui donne.", whyAr: "الضمير المباشر (le/la/les) يسبق دائماً ضمير الغائب غير المباشر (lui/leur)." },
      ],
      quiz: [
        {
          promptAr: "ادمج (à + laquelle):",
          promptTarget: "La réunion ___ j'ai assisté était utile.",
          options: ["à laquelle", "auquel", "duquel", "dans laquelle"],
          answerIndex: 0,
          explanationAr: "réunion مؤنث مفرد ومع à تصبح à laquelle (الدمج يحدث مع المذكر والمذكر الجمع والجمع فقط).",
        },
      ],
    },
    {
      id: "fr-b2-voix-passive-gerondif",
      level: "B2",
      titleAr: "المبني للمجهول و(Gérondif)",
      titleTarget: "La voix passive et le gérondif",
      summaryAr: "تشكيل المجهول واستخدام (en + -ant) للتعبير عن التزامن أو الطريقة.",
      formulas: [
        { labelAr: "المبني للمجهول", pattern: "être (بزمن الجملة) + Participe passé (يتطابق) + par/de" },
        { labelAr: "Gérondif", pattern: "en + جذر nous + -ant (بنفس الفاعل)" },
      ],
      explanationAr: [
        "نفضل الفرنسية الفاعل البديل (On) أو الأفعال الانعكاسية (Ce produit se vend bien) بدلاً من المجهول الثقيل.",
        "يصف Gérondif فعلين يحدثان معاً لنفس الفاعل أو يُظهر الوسيلة (En pratiquant chaque jour, tu progresseras).",
      ],
      examples: [
        { target: "La lettre a été signée par le directeur.", ar: "وُقّعت الرسالة من قبل المدير." },
        { target: "Il écoute de la musique en travaillant.", ar: "يستمع للموسيقى أثناء عمله." },
      ],
      mistakes: [
        { wrong: "En marchant dans la rue, la pluie a commencé.", right: "Pendant que je marchais dans la rue, il a commencé à pleuvoir.", whyAr: "يجب أن يكون فاعل Gérondif هو نفسه فاعل الجملة الرئيسية." },
      ],
      quiz: [
        {
          promptAr: "صغ Gérondif من الفعل (lire):",
          promptTarget: "On apprend beaucoup ___ des romans.",
          options: ["en lit", "en lisant", "lisant", "en lissant"],
          answerIndex: 1,
          explanationAr: "جذر nous في الحاضر هو lis-، وبإضافة -ant نحصل على en lisant.",
        },
      ],
    },
    {
      id: "fr-b2-subjonctif-vs-indicatif",
      level: "B2",
      titleAr: "Subjonctif أم Indicatif في الرأي والشك؟",
      titleTarget: "Subjonctif vs Indicatif (Opinion, doute, concession)",
      summaryAr: "تغيّر الصيغة بين الإثبات والنفي والاستفهام وحروف الربط السببية والغائية.",
      formulas: [
        { labelAr: "اليقين مثبتاً", pattern: "Je pense / crois / suis sûr que + Indicatif" },
        { labelAr: "منفياً أو سؤالاً", pattern: "Je ne pense pas que / Penses-tu que + Subjonctif" },
      ],
      explanationAr: [
        "أفعال الاعتقاد والرأي تأخذ Indicatif إذا كانت مثبتة (Je crois qu'il vient)، وتتحول إلى Subjonctif عند النفي أو الشك (Je ne crois pas qu'il vienne).",
        "الروابط الدائمة للشك: (bien que, quoique, pour que, afin que, à moins que, sans que, jusqu'à ce que) تأخذ Subjonctif، بينما (pendant que, parce que, puisque, après que) تأخذ Indicatif.",
      ],
      examples: [
        { target: "Je suis sûr qu'il réussira, mais je doute qu'il finisse tôt.", ar: "أنا متأكد أنه سينجح، لكني أشك أنه سينتهي مبكراً." },
        { target: "Bien qu'il soit tard, nous continuons à réviser.", ar: "رغم أن الوقت متأخر، نواصل المراجعة." },
      ],
      mistakes: [
        { wrong: "Bien qu'il fait froid, il sort.", right: "Bien qu'il fasse froid, il sort.", whyAr: "الرابط bien que يتطلب Subjonctif دائماً (fasse)." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة بعد الرأي المنفي:",
          promptTarget: "Je ne pense pas qu'elle ___ raison.",
          options: ["a", "ait", "aura", "avait"],
          answerIndex: 1,
          explanationAr: "النفي في فعل الرأي ينقل الجملة إلى الشك فنستخدم Subjonctif (ait).",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "fr-c1-participe-present-compose",
      level: "C1",
      titleAr: "اسم الفاعل والماضي المركب لاسم الفاعل",
      titleTarget: "Participe présent et Participe passé composé",
      summaryAr: "تقصير الجمل الموصولة والسببية بأسلوب كتابي راقٍ وموجز.",
      formulas: [
        { labelAr: "اسم الفاعل", pattern: "جذر nous + -ant (لا يتغير جنساً وعدداً، عكس الصفة الفعلية)" },
        { labelAr: "الماضي منه", pattern: "ayant / étant + Participe passé" },
      ],
      explanationAr: [
        "يحل (Participe présent) محل (qui + فعل) في الكتابة الرسمية (Les personnes parlant français = الذين يتكلمون الفرنسية).",
        "تُستخدم الصيغة المركبة (Ayant compris l'erreur...) للتعبير عن سبب سبق الفعل الرئيسي (بعد أن فهم الخطأ).",
      ],
      examples: [
        { target: "Ayant terminé ses études, elle a fondé sa propre entreprise.", ar: "بعد أن أنهت دراستها، أسست شركتها الخاصة." },
        { target: "Les candidats possédant une expérience solide seront prioritaires.", ar: "المرشحون الذين يمتلكون خبرة متينة سيكونون أولوية." },
      ],
      mistakes: [
        { wrong: "Une histoire passionnante et émouvante = نفس الشيء كـ Les filles parlantes.", right: "Les filles parlant deux langues...", whyAr: "اسم الفاعل الذي يليه مفعول لا يقبل علامة الجمع، أما الصفة الفعلية فتتطابق." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة لاسم الفاعل غير المتغير:",
          promptTarget: "Les étudiants ___ ce cours obtiendront un certificat.",
          options: ["suivants", "suivant", "suivis", "ayant suivi"],
          answerIndex: 1,
          explanationAr: "هنا اسم فاعل يليه مفعول به مباشر (ce cours) لذا يبقى ثابتاً بدون s.",
        },
      ],
    },
    {
      id: "fr-c1-subjonctif-passe-ne-expletif",
      level: "C1",
      titleAr: "الشك الماضي و(Ne explétif) الأدبية",
      titleTarget: "Subjonctif passé et Ne explétif",
      summaryAr: "التعبير عن أسف أو حكم على حدث منتهٍ، واستعمال (ne) التجميلية بدون نفي.",
      formulas: [
        { labelAr: "Subjonctif passé", pattern: "sois/aie (في Subjonctif) + Participe passé" },
        { labelAr: "Ne explétif", pattern: "تظهر بعد avant que / à moins que / de peur que / craindre que" },
      ],
      explanationAr: [
        "يُستعمل (Subjonctif passé) عندما يكون الفعل التابع منتهياً قبل فعل الرأي أو المشاعر (Je regrette qu'il n'ait pas pu venir).",
        "كلمة (ne) وحدها دون (pas) بعد (avant que / de peur que) لا تفيد النفي، بل هي أثر أسلوبي راقٍ في الكتابة الرسمية.",
      ],
      examples: [
        { target: "Je suis content qu'ils aient réussi leur projet.", ar: "يسعدني أنهم قد نجحوا في مشروعهم." },
        { target: "Agissons avant qu'il ne soit trop tard.", ar: "لنتصرف قبل فوات الأوان.", noteAr: "ne هنا غير نافية (explétif)" },
      ],
      mistakes: [
        { wrong: "Je doute qu'il vient hier.", right: "Je doute qu'il soit venu hier.", whyAr: "الحدث انتهى في الماضي داخل جملة الشك، لذا يلزم Subjonctif passé." },
      ],
      quiz: [
        {
          promptAr: "ما معنى (ne) في: Je crains qu'il ne pleuve ?",
          promptTarget: "اختر المعنى الدقيق:",
          options: ["أخشى ألا تمطر", "أخشى أن تمطر", "أنا متأكد أنها ستمطر", "لم تمطر بعد"],
          answerIndex: 1,
          explanationAr: "بعد فعل الخوف craindre تأتي ne explétif بدون pas ولا تفيد النفي.",
        },
      ],
    },
    {
      id: "fr-c1-cause-consequence-concession",
      level: "C1",
      titleAr: "الروابط المنطقية المتقدمة (السبب والنتيجة والاستدراك)",
      titleTarget: "Connecteurs logiques de haut niveau",
      summaryAr: "تجاوز (parce que / mais) إلى التراكيب الأكاديمية المقالية.",
      formulas: [
        { labelAr: "السبب", pattern: "étant donné que · vu que · faute de + اسم · sous prétexte que" },
        { labelAr: "الاستدراك", pattern: "malgré + اسم · bien que + Subjonctif · avoir beau + مصدر" },
      ],
      explanationAr: [
        "أسلوب (avoir beau + مصدر) بليغ جداً ويعني: مهما حاولت دون جدوى (Il a beau essayer, il n'y arrive pas).",
        "انتبه للتفريق الحرفي: (malgré + اسم مباشر) وليس jamais (malgré que)، و(en dépit de + اسم).",
      ],
      examples: [
        { target: "Il a beau répéter son argument, personne ne le croit.", ar: "مهما كرّر حجته، لا أحد يصدقه." },
        { target: "Faute de preuves suffisantes, le dossier a été clos.", ar: "نظراً لنقص الأدلة الكافية، أُغلق الملف." },
      ],
      mistakes: [
        { wrong: "Malgré qu'il soit malade, il travaille.", right: "Malgré sa maladie / Bien qu'il soit malade, il travaille.", whyAr: "لا يُستعمل رغم (malgré) مع que في الفرنسية الفصيحة، بل يتبعه اسم مباشرة." },
      ],
      quiz: [
        {
          promptAr: "أكمل بتركيب صحيح:",
          promptTarget: "___ les difficultés, l'équipe a terminé à temps.",
          options: ["Bien que", "Malgré", "Quoique", "Pourtant"],
          answerIndex: 1,
          explanationAr: "وجود اسم مباشر (les difficultés) يتطلب malgré وليس bien que.",
        },
      ],
    },
    {
      id: "fr-c1-mise-en-relief",
      level: "C1",
      titleAr: "أساليب التوكيد وإبراز العنصر (Mise en relief)",
      titleTarget: "La mise en relief et le clivage",
      summaryAr: "توجيه التركيز على الفاعل أو المفعول أو السبب ببراعة بلاغية.",
      formulas: [
        { labelAr: "التوكيد الكلي", pattern: "C'est ... qui / que" },
        { labelAr: "الافتتاحية", pattern: "Ce qui + فعل ... c'est / Ce que + فاعل+فعل ... c'est" },
      ],
      explanationAr: [
        "إذا كان المبرَز جمعاً يمكن القول رسمياً (Ce sont eux qui ont décidé) أو في المحادثة (C'est eux qui...).",
        "تركيب (Ce dont j'ai besoin, c'est de calme) يجعل الخطاب الإقناعي واضحاً ومركّزاً.",
      ],
      examples: [
        { target: "Ce qui m'impressionne le plus, c'est sa persévérance.", ar: "ما يبهرني أكثر هو مثابرته." },
        { target: "C'est précisément de cette méthode dont je voulais vous parler.", ar: "عن هذه الطريقة تحديداً أردت التحدث معكم." },
      ],
      mistakes: [
        { wrong: "Ce que m'intéresse, c'est l'art.", right: "Ce qui m'intéresse, c'est l'art.", whyAr: "الضمير هنا فاعل لفعل intéresser لذا نستخدم ce qui." },
      ],
      quiz: [
        {
          promptAr: "اختر الأداة الصحيحة:",
          promptTarget: "___ je préfère dans ce pays, c'est l'hospitalité.",
          options: ["Ce qui", "Ce que", "Ce dont", "C'est"],
          answerIndex: 1,
          explanationAr: "العنصر المبرَز مفعول به مباشر لفعل préférer (je préfère ...), لذا نستخدم ce que.",
        },
      ],
    },
    {
      id: "fr-c1-passe-simple-connaissance",
      level: "C1",
      titleAr: "الماضي البسيط السردي (Passé simple)",
      titleTarget: "Le Passé simple dans la littérature et la presse",
      summaryAr: "إدراك وقراءة زمن الروايات والتاريخ والصحافة الراقية.",
      formulas: [
        { labelAr: "-er", pattern: "-ai, -as, -a, -âmes, -âtes, -èrent" },
        { labelAr: "-ir / -re", pattern: "-is, -is, -it, -îmes, -îtes, -irent" },
        { labelAr: "-oir شاذ", pattern: "il fut (être), il eut (avoir), il fit (faire), il vint (venir)" },
      ],
      explanationAr: [
        "لا يُستخدم Passé simple في المحادثة اليومية مطلقاً، لكنه حتمي لقراءة الأدب الفرنسي وكتب التاريخ ومقالات الرأي الرفيعة.",
        "في السرد الروائي يظهر غالباً مع الضمير الثالث: (Il ouvrit la porte et entra).",
      ],
      examples: [
        { target: "En 1969, l'homme posa le pied sur la Lune.", ar: "في عام 1969، وطأت قدم الإنسان القمر." },
        { target: "Elle comprit aussitôt qu'il avait menti.", ar: "أدركت على الفور أنه كان قد كذب." },
      ],
      mistakes: [
        { wrong: "Hier au café, je pris un thé (في محادثة يومية).", right: "Hier au café, j'ai pris un thé.", whyAr: "المحادثة اليومية تستخدم Passé composé دائماً." },
      ],
      quiz: [
        {
          promptAr: "تعرّف على فعل (fut) في جملة أدبية:",
          promptTarget: "Ce jour-là fut inoubliable.",
          options: ["aller", "faire", "être", "avoir"],
          answerIndex: 2,
          explanationAr: "fut هو الماضي السردي (Passé simple) لفعل être مع الغائب المفرد.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "fr-c2-subjonctif-imparfait-plus-que",
      level: "C2",
      titleAr: "الشك الناقص والماضي الأدبي في التطابق الكلاسيكي",
      titleTarget: "Subjonctif imparfait et plus-que-parfait",
      summaryAr: "فهم الصيغ الكلاسيكية النادرة في الأدب والنصوص القانونية والدبلوماسية.",
      formulas: [
        { labelAr: "Subjonctif imparfait", pattern: "qu'il parlât, qu'il finît, qu'il fût, qu'il eût" },
        { labelAr: "البديل الكلاسيكي للندم", pattern: "Eût-il su cela, il n'aurait pas agi ainsi." },
      ],
      explanationAr: [
        "يظهر (Subjonctif imparfait) غالباً في صيغة الغائب المفرد (qu'il fût, qu'il eût) في الأدب الكلاسيكي وعبارات السخرية أو التأنق اللغوي.",
        "الشرط الماضي المقلوب (Conditionnel passé 2e forme) يستبدل (si + plus-que-parfait) ويعطي ثقلاً بلاغياً رفيعاً.",
      ],
      examples: [
        { target: "Je voulais qu'il comprît l'enjeu de cette décision.", ar: "أردت أن يدرك أبعاد هذا القرار (أسلوب أدبي)." },
        { target: "Eût-elle accepté l'offre, sa carrière eût pris un autre tournant.", ar: "لو أنها قبلت العرض، لاتخذت مسيرتها منعطفاً آخر." },
      ],
      mistakes: [
        { wrong: "Il fallait que nous parlâmes (في الحديث المعاصر).", right: "Il fallait que nous parlions.", whyAr: "الصيغة المعاصرة تستخدم Subjonctif présent، أما الناقص الكلاسيكي فمقتصر على الأدب الرفيع." },
      ],
      quiz: [
        {
          promptAr: "ماذا يعادل التعبير (Fût-ce) في النصوص الراقية؟",
          promptTarget: "Il viendra, fût-ce pour cinq minutes.",
          options: ["لأنه جاء", "ولو لخمس دقائق", "قبل خمس دقائق", "منذ خمس دقائق"],
          answerIndex: 1,
          explanationAr: "fût-ce تعبير اصطلاحي متجمد من Subjonctif imparfait يعني «ولو / حتى لو كان».",
        },
      ],
    },
    {
      id: "fr-c2-inversion-sujet-verbe",
      level: "C2",
      titleAr: "قلب الفاعل الإلزامي والأدبي بعد الظروف",
      titleTarget: "L'inversion obligatoire et stylistique",
      summaryAr: "إتقان قلب الفاعل بعد (ainsi, aussi, peut-être, encore, sans doute, à peine).",
      formulas: [
        { labelAr: "بعد الظرف الافتتاحي", pattern: "Peut-être + Verbe + Pronom / Ainsi + Verbe + Sujet" },
        { labelAr: "قلب مركب للاسم", pattern: "À peine le train eut-il démarré que..." },
      ],
      explanationAr: [
        "كلمة (Aussi) في بداية الجملة لا تعني «أيضاً»، بل تعني «لذلك / ومن ثم» وتتطلب قلب الفاعل (Aussi avons-nous décidé...).",
        "مع (À peine... que) يتبعها قلب الفاعل إلزامياً في الفصيح لتصوير سرعة وقوع الحدث.",
      ],
      examples: [
        { target: "À peine fut-il arrivé que la conférence débuta.", ar: "ما إن وصل حتى بدأ المؤتمر." },
        { target: "Sans doute faut-il nuancer cette affirmation.", ar: "لا شك أنه ينبغي تدقيق هذا التصريح." },
      ],
      mistakes: [
        { wrong: "Aussi il a refusé la proposition (بمعنى لذلك).", right: "Aussi a-t-il refusé la proposition.", whyAr: "aussi الاستنتاجية في الصدارة توجب قلب الفاعل والفعل." },
      ],
      quiz: [
        {
          promptAr: "اختر التركيب الفصيح بعد (À peine):",
          promptTarget: "À peine ___ qu'il se mit à pleuvoir.",
          options: ["nous sommes sortis", "sommes-nous sortis", "nous sortions", "sortons-nous"],
          answerIndex: 1,
          explanationAr: "تستوجب À peine في بداية الجملة قلب الفاعل والفعل (sommes-nous sortis).",
        },
      ],
    },
    {
      id: "fr-c2-nuances-modales-concession",
      level: "C2",
      titleAr: "دقائق الاستدراك والنفي اللطيف والظن",
      titleTarget: "Nuances modales, litote et concession fine",
      summaryAr: "صياغة الفرضيات الدقيقة والتعبير الدبلوماسي باستخدام التراكيب السلبية المزدوجة.",
      formulas: [
        { labelAr: "الاستدراك المشدد", pattern: "Tout + Adjectif + que + Indicatif/Subjonctif · Si + Adj + que" },
        { labelAr: "الظن الرسمي", pattern: "Il semblerait que (+ Subj) / Il semble que (+ Indic)" },
      ],
      explanationAr: [
        "بلاغة Litote (الإيحاء بالإيجاب عبر نفي الضد) أساسية في الفرنسية الراقية: (Ce n'est pas sans intérêt = هذا مثير للاهتمام جداً).",
        "بعد (tout... que) يُفضّل الأسلوب الكلاسيكي Indicatif، بينما مع (si... que / quelque... que) يلزم Subjonctif.",
      ],
      examples: [
        { target: "Si brillante que soit sa thèse, elle soulève des objections.", ar: "مهما كانت أطروحته بارعة، فإنها تثير اعتراضات." },
        { target: "Ce projet n'est pas dénué de pertinence.", ar: "هذا المشروع لا يخلو من وجاهة (تعبير مهذب عن إيجابيته)." },
      ],
      mistakes: [
        { wrong: "Quelque soit votre choix.", right: "Quel que soit votre choix.", whyAr: "قبل فعل être تكتب (quel que) منفصلة وتتطابق مع الاسم (quels que soient vos choix)." },
      ],
      quiz: [
        {
          promptAr: "اختر الكتابة الإملائية الصحيحة:",
          promptTarget: "___ soient les conséquences, nous assumerons.",
          options: ["Quelque", "Quelques", "Quelles que", "Quels que"],
          answerIndex: 2,
          explanationAr: "les conséquences مؤنث جمع وقبل فعل être تكتب منفصلة متطابقة: Quelles que.",
        },
      ],
    },
    {
      id: "fr-c2-style-nominal-syntaxe",
      level: "C2",
      titleAr: "الاسمية البلاغية وتكثيف الجملة الفرنسية",
      titleTarget: "Nominalisation et condensation syntaxique",
      summaryAr: "تحويل الجمل الفعلية إلى مركبات اسمية محكمة في التقارير والصحافة.",
      formulas: [
        { labelAr: "التكثيف الاسمي", pattern: "فعل + فاعل → مصدر اسمي + de + المضاف إليه" },
        { labelAr: "حذف أداة التنكير", pattern: "في تعداد متوازن أو بعد sans / avec: sans crainte ni reproche" },
      ],
      explanationAr: [
        "الصحافة الرصينة كـ Le Monde تعتمد على الأسماء المركبة لإيصال فكرة كاملة في عنوان موجز: (Le report du sommet suscite des interrogations).",
        "حذف الأداة في التراكيب المزدوجة أو المثلية يزيد الجملة إيقاعاً (Nuit et jour, sans peur ni hésitation).",
      ],
      examples: [
        { target: "La mise en œuvre immédiate de cette réforme s'avère indispensable.", ar: "يبدو التنفيذ الفوري لهذا الإصلاح ضرورياً لا غنى عنه." },
        { target: "Il a traversé cette épreuve sans crainte ni faiblesse.", ar: "اجتاز هذه المحنة دون خوف ولا ضعف." },
      ],
      mistakes: [
        { wrong: "Parce que la réforme a été retardée, cela cause des pertes.", right: "Le report de la réforme entraîne des pertes.", whyAr: "الأسلوب C2 يتجنب الترهل الإنشائي عبر التكثيف الاسمي الدقيق." },
      ],
      quiz: [
        {
          promptAr: "ما التركيب الاسمي الأدق لجملة: On a fermé l'usine brutalement ?",
          promptTarget: "اختر العنوان الصحفي:",
          options: ["La fermeture brutale de l'usine", "Le fermement brutal de l'usine", "Fermer brutal l'usine", "L'usine fermée par brutal"],
          answerIndex: 0,
          explanationAr: "الاسم من fermer هو la fermeture وتتبعه الصفة brutale.",
        },
      ],
    },
    {
      id: "fr-c2-accord-participe-subtil",
      level: "C2",
      titleAr: "دقائق مطابقة اسم المفعول (الأفعال الضميرية والسببية)",
      titleTarget: "Subtilités de l'accord du participe passé",
      summaryAr: "الحالات الشائكة للمطابقة مع (se)، والمصدر التابع، و(fait + infinitif).",
      formulas: [
        { labelAr: "مع مصدر", pattern: "يتطابق إذا كان الضمير المباشر فاعل المصدر، ولا يتطابق إذا كان مفعوله" },
        { labelAr: "Fait + مصدر", pattern: "La maison qu'il a fait construire → لا يتطابق fait أبداً" },
      ],
      explanationAr: [
        "لاحظ الفارق الدقيق: (La chanteuse que j'ai entendue chanter = سمعتها تغني، فهي الفاعلة) مقابل (La chanson que j'ai entendu chanter = الأغنية لم تغنِّ بل غُنيت، فلا تطابق!).",
        "في الأفعال الضميرية ذات المفعول غير المباشر مثل (se parler, se téléphoner, se plaire, se succéder) لا يتطابق اسم المفعول مطلقاً (Elles se sont téléphoné).",
      ],
      examples: [
        { target: "Elles se sont parlé longuement, puis elles se sont souri.", ar: "تحدثتا طويلاً، ثم ابتسمتا لبعضهما.", noteAr: "parler à و sourire à → لا تطابق" },
        { target: "Les décisions qu'il a fait appliquer étaient strictes.", ar: "القرارات التي أمر بتطبيقها كانت صارمة." },
      ],
      mistakes: [
        { wrong: "Elles se sont téléphonées hier.", right: "Elles se sont téléphoné hier.", whyAr: "الضمير se هنا بمعنى à elles (غير مباشر) لأننا نقول téléphoner à quelqu'un." },
      ],
      quiz: [
        {
          promptAr: "اختر المطابقة الصحيحة:",
          promptTarget: "Ces lettres, elles se les sont ___ pendant un an.",
          options: ["écrit", "écrite", "écrits", "écrites"],
          answerIndex: 3,
          explanationAr: "المفعول المباشر (les = ces lettres مؤنث جمع) يسبق الفعل المصرف بـ se، فيتطابق اسم المفعول: écrites.",
        },
      ],
    },
  ],
};
