import type { LanguageGrammarCurriculum } from "./types";

export const DA_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "da",
  nameAr: "الدنماركية",
  nativeName: "Dansk",
  flag: "🇩🇰",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الدنماركية الكامل من A1 إلى C2: الجنسان النحويان (Fælleskøn: en و Intetkøn: et)، أداة التعريف الملحقة، قاعدة V2 وحصر موضع الفعل، الفروق الدنماركية الحاسمة عن النرويجية (عدم وجود تعريف مزدوج، واستخدام både ... og، وموقع ikke المشدد، وتركيب være med til / komme til)، التصريف الزمني، المبني للمجهول بـ -s و blive، والظروف الجهية ذات البُعد الصوتي الدقيق (ind/inde، ud/ude).",
  rules: [
    // ==================== A1 ====================
    {
      id: "da-a1-two-genders-en-et",
      level: "A1",
      titleAr: "الجنسان النحويان وأدوات التعريف الملحقة (en / et)",
      titleTarget: "Substantivernes køn og bestemthed (en / et)",
      summaryAr: "بعكس النرويجية التي تضم ثلاثة أجناس، تملك الدنماركية المعيارية جنسين فقط: الجنس المشترك (en) والمحايد (et).",
      formulas: [
        { labelAr: "الجنس المشترك (Fælleskøn - ~75%)", pattern: "en bil (سيارة) ← bilen (السيارة) ← biler (سيارات) ← bilerne (السيارات)" },
        { labelAr: "الجنس المحايد (Intetkøn - ~25%)", pattern: "et hus (بيت) ← huset (البيت) ← huse (بيوت) ← husene (البيوت)" },
      ],
      explanationAr: [
        "نحو ثلاثة أرباع الأسماء في الدنماركية تنتمي إلى الجنس المشترك (en)، ويكون جمعها غالباً بإضافة (-er) أو (-e)، وجمعها المعرف يأخذ (-ne) أو (-ene).",
        "بعض الأسماء المحايدة ذات المقطع الواحد مثل (et barn → børn / børnene، et år → år / årene) أو (et ord → ord) لها جمع غير قياسي أو بدون لاحقة نكرة.",
      ],
      table: {
        titleAr: "جدول تصريف الأسماء الدنماركية",
        headers: ["الجنس", "نكرة مفرد", "معرفة مفرد", "نكرة جمع", "معرفة جمع"],
        rows: [
          ["مشترك (en)", "en bog", "bogen", "bøger", "bøgerne"],
          ["مشترك (en)", "en dreng", "drengen", "drenge", "drengene"],
          ["محايد (et)", "et æble", "æblet", "æbler", "æblerne"],
          ["محايد شاذ", "et barn", "barnet", "børn", "børnene"],
        ],
      },
      examples: [
        { target: "Bogen ligger på bordet i stuen.", ar: "الكتاب موضوع على الطاولة في غرفة المعيشة." },
        { target: "Børnene leger i haven.", ar: "الأطفال يلعبون في الحديقة." },
      ],
      mistakes: [
        { wrong: "et barn → barner / barnerne", right: "børn / børnene", whyAr: "جمع et barn في الدنماركية غير قياسي: børn (أطفال) و børnene (الأطفال)." },
      ],
      quiz: [
        {
          promptAr: "ما صيغة المعرفة الجمع الصحيحة من كلمة en bil (سيارة)؟",
          options: ["bilerne", "bilene", "biler", "bilen"],
          answerIndex: 0,
          explanationAr: "تأخذ الدنماركية (-erne) في جمع المعرفة بعد (-er)، بخلاف النرويجية (-ene).",
        },
      ],
    },
    {
      id: "da-a1-v2-word-order",
      level: "A1",
      titleAr: "قاعدة V2 (الفعل المصرف ثانياً في الجملة الخبرية)",
      titleTarget: "Helsetningers ordstilling (V2-reglen)",
      summaryAr: "الخانة الثانية في الجملة الرئيسية الدنماركية مخصصة دوماً للفعل المصرف، سواء بدأت بالفاعل أم بالزمان أم المكان.",
      formulas: [
        { labelAr: "الترتيب المستقيم", pattern: "فاعل + فعل مصرف + باقي الجملة (Jeg bor i København)" },
        { labelAr: "القلب عند تقديم ظرف (Inversion)", pattern: "ظرف / مفعول + فعل مصرف + فاعل + باقي الجملة (I dag bor jeg i København)" },
      ],
      explanationAr: [
        "إذا بدأت جملتك بـ I morgen (غداً) أو Her (هنا) أو Nu (الآن)، يجب أن يقف الفعل المصرف مباشرة في الخانة الثانية ثم يأتي الفاعل بعده.",
        "هذه القاعدة لا تتغير أبداً في الجمل الخبرية البسيطة، وخرقها يجعل الجملة تبدو مكسورة رغم فهم المستمع لها.",
      ],
      examples: [
        { target: "Om morgenen drikker jeg altid kaffe.", ar: "في الصباح أشربُ القهوة دائماً." },
        { target: "Nu skal vi gå hjem.", ar: "الآن يجب أن نذهب إلى البيت." },
      ],
      mistakes: [
        { wrong: "I morgen jeg skal på arbejde.", right: "I morgen skal jeg på arbejde.", whyAr: "يجب قلب skal (الفعل المصرف) ليأتي قبل jeg عند البدء بالظرف I morgen." },
      ],
      quiz: [
        {
          promptAr: "رتّب الكلمات لتبدأ بـ (Her = هنا): her / bor / vi",
          options: ["Her bor vi.", "Her vi bor.", "Bor vi her.", "Vi her bor."],
          answerIndex: 0,
          explanationAr: "الظرف Her أولاً، الفعل bor ثانياً، الفاعل vi ثالثاً.",
        },
      ],
    },
    {
      id: "da-a1-present-tense-and-infinitive",
      level: "A1",
      titleAr: "المصدر بـ (at) والزمن الحاضر الموحّد (-r)",
      titleTarget: "Infinitiv og nutid (præsens)",
      summaryAr: "أداة المصدر في الدنماركية هي (at)، وتُحذف عند التحويل إلى الحاضر مع إضافة (-r) موحدة لجميع الضمائر.",
      formulas: [
        { labelAr: "الحاضر القياسي", pattern: "at tale → taler · at spise → spiser · at bo → bor" },
        { labelAr: "الأفعال الشاذة الأساسية", pattern: "at være → er · at gøre → gør · at vide → ved · at sige → siger" },
      ],
      explanationAr: [
        "لا يتغير الفعل في الحاضر مع اختلاف الضمائر أبداً: jeg taler, du taler, hun taler, vi taler, I taler, de taler.",
        "يلاحظ أن حرف الضمير المخاطب للجمع هو (I) بحرف كبير دوماً حتى وسط الجملة لتمييزه عن حرف الجر (i = في)! نقول: Hvad laver I i dag? (ماذا تفعلون اليوم؟).",
      ],
      examples: [
        { target: "Hvad laver I i weekenden?", ar: "ماذا تفعلون في عطلة نهاية الأسبوع؟" },
        { target: "Han ved godt, hvor stationen ligger.", ar: "هو يعرف جيداً أين تقع المحطة." },
      ],
      mistakes: [
        { wrong: "Hvor bor i?", right: "Hvor bor I?", whyAr: "ضمير الجمع المخاطب (أنتم) يُكتب دائماً بحرف I كبير في الدنماركية." },
      ],
      quiz: [
        {
          promptAr: "ما حاضر الفعل (at vide = يعرف) في الدنماركية؟",
          options: ["ved", "vider", "viste", "vet"],
          answerIndex: 0,
          explanationAr: "الفعل الدنماركي at vide يصبح ved في الحاضر (بينما vet هي الصيغة النرويجية/السويدية).",
        },
      ],
    },
    {
      id: "da-a1-negation-ikke-and-centraladverbier",
      level: "A1",
      titleAr: "النفي بـ (ikke) وضمائر الفاعل والمفعول",
      titleTarget: "Nægtelse med «ikke» og personlige pronominer",
      summaryAr: "تقع ikke في الخانة الوسطى بعد الفعل المصرف (أو بعد الفاعل إذا تقدّم ظرف)، وتعرف بظرف الجملة المركزي.",
      formulas: [
        { labelAr: "النفي البسيط", pattern: "Jeg forstår det ikke. (انتبه لوقوع الضمير det قبل ikke أحياناً!)" },
        { labelAr: "النفي مع اسم ظاهر", pattern: "Jeg spiser ikke kød. (الاسم يقع بعد ikke)" },
      ],
      explanationAr: [
        "لاحظ هذه الميزة الساحرة في الدنماركية: إذا كان المفعول به ضميراً خفيفاً مثل (det / ham / hende / dem) مع فعل واحد فقط بدون فعل مساعد، قفز الضمير ليجلس قبل (ikke): Jeg kender ham ikke (أنا لا أعرفه)؛ وهذا يُسمى (Tryksvagt objekt).",
        "أما إذا كان المفعول اسماً ظاهراً أو وُجد فعل مساعد، بقيت (ikke) في موقعها الطبيعي: Jeg har ikke set ham.",
      ],
      examples: [
        { target: "Jeg forstår ikke spørgsmålet, men jeg kender det ikke fra bogen.", ar: "لا أفهم السؤال، ولا أعرفه من الكتاب." },
        { target: "Desværre kan vi ikke komme på fredag.", ar: "للأسف لا نستطيع المجيء يوم الجمعة." },
      ],
      mistakes: [
        { wrong: "Jeg kender ikke ham (بلهجة غير متزنة/غريبة عند عدم التوكيد).", right: "Jeg kender ham ikke.", whyAr: "الضمير الخفيف (ham) في جملة بفعل واحد يقفز قبل ikke." },
      ],
      quiz: [
        {
          promptAr: "اختر الصياغة الطبيعية لـ (أنا لا أحبها) إذا كانت hun → hende:",
          options: ["Jeg kan ikke lide hende (أو Jeg kender hende ikke).", "Jeg hende kender ikke.", "Ikke jeg kender hende.", "Kender jeg hende ikke."],
          answerIndex: 0,
          explanationAr: "عند وجود فعلين (kan lide) يظل الضمير hende في آخر الجملة بعد الفعل الرئيسي lide؛ ومع فعل واحد (kender) يسبق ikke.",
        },
      ],
    },
    {
      id: "da-a1-questions-and-hv-words",
      level: "A1",
      titleAr: "أدوات الاستفهام (Hv-ord) والسؤال بـ (هل)",
      titleTarget: "Spørgsmål og spørgeord",
      summaryAr: "يُصاغ السؤال بتقديم الفعل المصرف على الفاعل، وكثير من أدوات الاستفهام يبدأ بـ hv- مع اختلاف النطق.",
      formulas: [
        { labelAr: "سؤال نعم/لا", pattern: "فعل مصرف + فاعل + ...؟ (Talte du med ham?)" },
        { labelAr: "أبرز أدوات الاستفهام", pattern: "hvad (ماذا) · hvem (من) · hvor (أين) · hvornår (متى!) · hvordan (كيف) · hvorfor (لماذا)" },
      ],
      explanationAr: [
        "لاحظ أن كلمة (متى) في الدنماركية هي (hvornår)، بخلاف النرويجية (når) والسويدية (när)!",
        "وبعد أداة الاستفهام يأتي الفعل المصرف مباشرة، إلا إذا كانت (hvem) أو (hvad) هي الفاعل نفسه فتلحقها صيغة الفعل مباشرة أو يُضاف (der): Hvem bor her? (من يسكن هنا؟).",
      ],
      examples: [
        { target: "Hvornår starter danskkurset?", ar: "متى تبدأ دورة اللغة الدنماركية؟" },
        { target: "Hvilken by kommer du fra?", ar: "من أي مدينة أنت؟" },
      ],
      mistakes: [
        { wrong: "Når begynder filmen? (تداخل نرويجي)", right: "Hvornår begynder filmen?", whyAr: "أداة الاستفهام عن الوقت في الدنماركية هي hvornår وليس når (التي تعني 'عندما' كرابط)." },
      ],
      quiz: [
        {
          promptAr: "ما أداة الاستفهام الصحيحة للسؤال: (متى يفتح المتحف؟)",
          options: ["Hvornår", "Når", "Hvor", "Hvordan"],
          answerIndex: 0,
          explanationAr: "في الدنماركية يُستخدم hvornår للسؤال المباشر عن الزمن، بينما تُترك når للربط (عندما).",
        },
      ],
    },
    // ==================== A2 ====================
    {
      id: "da-a2-no-double-definiteness",
      level: "A2",
      titleAr: "تصرّف الصفة وإسقاط التعريف المزدوج (عكس النرويجية والسويدية!)",
      titleTarget: "Adjektivernes bøjning i ubestemt og bestemt form",
      summaryAr: "أهم فارق في الإسكندنافية: في الدنماركية، إذا سبقت الاسمَ أداةُ تعريف الصفة (den/det/de) تُحذف لاحقة التعريف من آخر الاسم!",
      formulas: [
        { labelAr: "النكرة", pattern: "en stor bil · et stort hus · store biler (تأخذ -t للمحايد و -e للجمع)" },
        { labelAr: "التعريف الدنماركي (بدون تكرار)", pattern: "den store bil · det store hus · de store huse (بلا -en أو -et على الاسم!)" },
      ],
      explanationAr: [
        "في النرويجية نقول (den store bilen)، أما في الدنماركية فهذا خطأ جلي! في الدنماركية بمجرد دخول (den / det / de) أو اسم الإشارة (denne / dette / disse) أو الملكية (min / Peters) قبل الصفة والاسم، يفقد الاسم لاحقته المعرفة تماماً ويصبح نكرة الشكل: det store hus.",
        "بالمقابل، إذا استُعملت denne/dette بلا صفة، يظل الاسم نكرة أيضاً: denne bog (هذا الكتاب) لا *denne bogen.",
      ],
      examples: [
        { target: "Jeg bor i det gule hus ved siden af den gamle kirke.", ar: "أسكن في البيت الأصفر بجانب الكنيسة القديمة." },
        { target: "Denne nye telefon er meget hurtig.", ar: "هذا الهاتف الجديد سريع جداً." },
      ],
      mistakes: [
        { wrong: "det store huset", right: "det store hus", whyAr: "لا تجمع الدنماركية بين أداة التعريف المسبقة det وبين اللاحقة -et في الاسم." },
      ],
      quiz: [
        {
          promptAr: "كيف تترجم (الكتب الجديدة) إذا كانت ny (جديد) و bog/bøger (كتب)؟",
          options: ["de nye bøger", "de nye bøgerne", "den nye bøger", "nye bøgerne"],
          answerIndex: 0,
          explanationAr: "مع أداة الجمع de + الصفة (-e) يبقى الاسم bøger بدون لاحقة تعريفية (-ne).",
        },
      ],
    },
    {
      id: "da-a2-past-datid-and-perfect",
      level: "A2",
      titleAr: "الماضي (Datid) والمضارع التام (Førnutid) بـ har أو er",
      titleTarget: "Datid (præteritum) og førnutid (perfektum)",
      summaryAr: "بخلاف النرويجية التي تستخدم har فقط، تستخدم الدنماركية أحياناً (er) مع أفعال الحركة وتغير الحالة مثل at gå / at komme / at blive!",
      formulas: [
        { labelAr: "الماضي القياسي (Datid)", pattern: "المجموعة 1: -ede (arbejde → arbejdede) · المجموعة 2: -te (spise → spiste)" },
        { labelAr: "المضارع التام بـ har أو er", pattern: "Jeg har læst bogen ↔ Hun er rejst til Aarhus (حركة/انتقال) · Han er blevet læge" },
      ],
      explanationAr: [
        "الأفعال القياسية في المجموعة الأولى تأخذ (-ede) في الماضي و (-et) في اسم المفعول (har arbejdet) — لا (-et) في الماضي البسيط مثل النرويجية!",
        "تأخذ الأفعال الدالة على الانتقال من مكان لمكان أو التحول (komme, gå, flytte, rejse, tage af sted, blive, ske) الفعل المساعد (er) في المضارع التام: Toget er kørt (لقد غادر القطار). ومع ذلك إذا قصدت النشاط الحركي بلا وجهة محددة تأخذ har: Jeg har gået i to timer (مشيت لساعتين).",
      ],
      examples: [
        { target: "Jeg arbejdede hele dagen i går og kom sent hjem.", ar: "عملتُ طوال اليوم أمس وعدتُ إلى البيت متأخراً." },
        { target: "Gæsterne er allerede ankommet.", ar: "لقد وصل الضيوف بالفعل." },
      ],
      mistakes: [
        { wrong: "Jeg arbeidet i går (كتابة نرويجية).", right: "Jeg arbejdede i går.", whyAr: "الماضي القياسي في الدنماركية للمجموعة الأولى ينتهي بـ -ede وليس -et." },
      ],
      quiz: [
        {
          promptAr: "اختر الفعل المساعد الصحيح للانتقال النهائي: Min søster ___ flyttet til Odense.",
          options: ["er", "har", "vil", "skal"],
          answerIndex: 0,
          explanationAr: "فعل الانتقال من مكان لمكان (flytte til...) يأخذ الفعل المساعد er في المضارع التام.",
        },
      ],
    },
    {
      id: "da-a2-possessives-preposed",
      level: "A2",
      titleAr: "ضمائر الملكية والفرق عن الموقع بعد الاسم",
      titleTarget: "Ejestedord (possessive pronominer)",
      summaryAr: "توضع ضمائر الملكية في الدنماركية دائماً قبل الاسم (min bil)، بعكس النرويجية التي تؤخرها بعد الاسم.",
      formulas: [
        { labelAr: "الصيغة الوحيدة في الدنماركية", pattern: "min/mit/mine + اسم نكرة (min bog · mit hus · mine bøger)" },
        { labelAr: "باقي الضمائر", pattern: "din/dit/dine · vores (لا يتغير!) · jeres (لا يتغير!) · deres (لا يتغير!)" },
      ],
      explanationAr: [
        "في الدنماركية لا نقول *bogen min أبداً في الفصحى؛ بل نقول min bog دائماً.",
        "ولاحظ أن (vores = لنا) و (jeres = لكم) و (deres = لهم) لا تتغير نهاياتها مع المحايد أو الجمع: vores hus (بيتنا)، vores børn (أطفالنا).",
      ],
      examples: [
        { target: "Vores lejlighed ligger tæt på jeres skole.", ar: "شقتنا تقع بالقرب من مدرستكم." },
        { target: "Jeg har glemt mine nøgler i bilen.", ar: "نسيتُ مفاتيحي في السيارة." },
      ],
      mistakes: [
        { wrong: "Jeg har glemt nøglerne mine.", right: "Jeg har glemt mine nøgler.", whyAr: "في الدنماركية المعيارية يسبق ضمير الملكية الاسمَ النكرة دائماً." },
      ],
      quiz: [
        {
          promptAr: "كيف نقول: (سيارتنا) إذا كانت bil ذات جنس مشترك و vores للمتكلمين؟",
          options: ["vores bil", "bilen vores", "vort bil", "vore bil"],
          answerIndex: 0,
          explanationAr: "في الدنماركية المعاصرة تُستخدم vores قبل الاسم لجميع الأجناس والأعداد.",
        },
      ],
    },
    {
      id: "da-a2-directional-vs-static-adverbs",
      level: "A2",
      titleAr: "الظروف المكانية بين الحركة والسكون (hjem / hjemme، ind / inde)",
      titleTarget: "Korte og lange stedsadverbier (bevægelse vs. stilstand)",
      summaryAr: "تميّز الدنماركية بصرامة بين الظرف القصير (للحركة والوجهة) والظرف الطويل المنتهي بـ -e (للسكون والمكان الثابت).",
      formulas: [
        { labelAr: "حركة إلى الوجهة (القصير)", pattern: "ind (إلى الداخل) · ud (إلى الخارج) · op (أعلى) · ned (أسفل) · hjem (إلى البيت)" },
        { labelAr: "سكون في المكان (الطويل + e)", pattern: "inde · ude · oppe · nede · hjemme" },
      ],
      explanationAr: [
        "تأمل الفارق الجوهري: jeg går hjem (أنا ذاهب إلى البيت — حركة)، بينما jeg er hjemme (أنا موجود في البيت — سكون).",
        "ينطبق النظام نفسه على her/der: kom herind! (تعال إلى هنا داخل الغرفة) مقابل jeg sidder herinde (أنا جالس هنا في الداخل).",
      ],
      examples: [
        { target: "Børnene løber ud i haven, og nu leger de ude.", ar: "يركض الأطفال إلى خارج الحديقة، والآن هم يلعبون في الخارج." },
        { target: "Gå op på anden sal! Din chef venter oppe.", ar: "اصعد إلى الطابق الثاني! مديرك ينتظر في الأعلى." },
      ],
      mistakes: [
        { wrong: "Jeg bliver hjem hele dagen.", right: "Jeg bliver hjemme hele dagen.", whyAr: "البقاء (at blive) حالة سكون في المكان لذا يتطلب الصيغة الطويلة hjemme." },
      ],
      quiz: [
        {
          promptAr: "اختر الظرف المناسب للحركة: Vi skal køre ___ til sommerhuset i aften.",
          options: ["ud", "ude", "hjemme", "inde"],
          answerIndex: 0,
          explanationAr: "الفعل køre يدل على حركة باتجاه وجهة، لذا نختار الصيغة القصيرة ud.",
        },
      ],
    },
    {
      id: "da-a2-ligge-vs-laegge-and-modal-verbs",
      level: "A2",
      titleAr: "أفعال الوضعية والحركة والأفعال الناقصة (må / skal / vil / kan / bør)",
      titleTarget: "Modalverber og positionsverber",
      summaryAr: "الفرق بين må (مسموح لي / يجب) و må ikke (ممنوع)، مع دقة استخدام stå/ligge/sidde مقابل stille/lægge/sætte.",
      formulas: [
        { labelAr: "فروق må الدنماركية الدقيقة", pattern: "Må jeg låne din pen? (هل يُسمح لي؟) ↔ Du må skynde dig (يجب أن تسرع)" },
        { labelAr: "نفي الضرورة vs المنع", pattern: "behøver ikke (لا يلزم) ↔ må ikke (ممنوع منعاً باتاً)" },
      ],
      explanationAr: [
        "نقطة دنماركية بالغة الأهمية: الفعل (må) يفيد السماح اللطيف عند السؤال (Må jeg gå nu? = هل يُسمح لي بالانصراف؟)، ويفيد الوجوب عند الإثبات (Jeg må gå nu = لا بد أن أنصرف)، ويفيد التحريم التام عند النفي (Du må ikke parkere her).",
        "وكما في أخواتها الإسكندنافية، تحذف الدنماركية (at) بعد الأفعال الناقصة: Jeg kan tale dansk.",
      ],
      examples: [
        { target: "Må man tage billeder inde på museet? Nej, det må man ikke.", ar: "هل يُسمح بالتقاط الصور داخل المتحف؟ لا، هذا ممنوع." },
        { target: "Jeg lagde telefonen på bordet, og nu ligger den der endnu.", ar: "وضعتُ الهاتف على الطاولة، وما زال موضوعاً هناك." },
      ],
      mistakes: [
        { wrong: "Du må ikke at spise her.", right: "Du må ikke spise her.", whyAr: "تُسقط أداة المصدر at بعد الأفعال الناقصة، وتقع ikke بعد الفعل الناقص مباشرة." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تعني (أنت لست مضطراً لحمل جواز السفر معك)؟",
          options: ["Du behøver ikke tage dit pas med.", "Du må ikke tage dit pas med.", "Du skal ikke tage dit pas med?", "Du vil ikke tage pas."],
          answerIndex: 0,
          explanationAr: "انتفاء الضرورة في الدنماركية يُصاغ بـ behøver ikke (بعكس må ikke الذي يعني المنع).",
        },
      ],
    },
    // ==================== B1 ====================
    {
      id: "da-b1-reflexive-sin-sit-sine",
      level: "B1",
      titleAr: "الضمير الانعكاسي sin / sit / sine مقابل hans / hennes (hendes) / deres",
      titleTarget: "Refleksive possessiver: sin / sit / sine",
      summaryAr: "قواعد استخدام sin/sit/sine إذا عاد المالك إلى الفاعل المفرد نفسه، وderes للفاعل الجمع (قاعدة دنماركية فارقة عن النرويجية!).",
      formulas: [
        { labelAr: "الفاعل مفرد (han / hun / Mads)", pattern: "Mads elsker sin kone (زوجته هو) · Børnene elsker deres forældre (انتبه!)" },
        { labelAr: "الفاعل جمع (de / børnene)", pattern: "تأخذ الدنماركية الفصحى (deres) للفاعل الجمع، لا sine!" },
      ],
      explanationAr: [
        "تحذير مهم جداً لمن يتعلم اللغتين: في النرويجية والسويدية يعود sin/sine للفاعل الجمع والمفرد معاً؛ أما في الدنماركية المعيارية فلا يعود (sin/sit/sine) إلا لفاعل مفرد (han / hun / den / det / man)، بينما يستخدم الفاعل الجمع (de / vi) ضميرهم الأصلي (deres): De tager deres jakker på!",
        "ويتطابق sin (للمشترك)، sit (للمحايد)، sine (للجمع) مع المملوك نفسه.",
      ],
      examples: [
        { target: "Han hentede sit barn i børnehaven.", ar: "اصطحب (هو) طفله من الروضة." },
        { target: "Pigerne glemte deres tasker i bussen.", ar: "نسيت الفتيات حقائبهن في الحافلة (استعمال deres للفاعل الجمع)." },
      ],
      mistakes: [
        { wrong: "Forældrene passer sine børn.", right: "Forældrene passer deres børn.", whyAr: "في الدنماركية القياسية يُستخدم deres مع الفاعل الجمع؛ يقتصر sin/sit/sine على الفاعل المفرد الغائب." },
      ],
      quiz: [
        {
          promptAr: "اختر الكلمة الصحيحة في الدنماركية المعيارية: Anna besøgte ___ bedsteforældre i går.",
          options: ["sine", "hendes", "sit", "deres"],
          answerIndex: 0,
          explanationAr: "بما أن الفاعل Anna مفرد والمملوك bedsteforældre جمع، نستخدم sine.",
        },
      ],
    },
    {
      id: "da-b1-ledsætning-ikke-before-verb",
      level: "B1",
      titleAr: "نظام الجملة الفرعية (Ledsætning) وموقع ikke والفاصلة الدنماركية",
      titleTarget: "Ledsætningens ordstilling og kommatering",
      summaryAr: "في الجمل الفرعية بعد at, fordi, hvis, når, da, selvom, som، تسبق ikke الفعلَ المصرف مباشرة؛ وتُفصل الجملة الفرعية بفاصلة.",
      formulas: [
        { labelAr: "قالب الجملة الفرعية", pattern: "أداة ربط + فاعل + (ikke / altid / aldrig) + فعل مصرف + ..." },
        { labelAr: "عندما تبدأ الجملة بفرعية", pattern: "Hvis det regner, bliver vi hjemme. (لاحظ الفعل bliver بعد الفاصلة مباشرة)" },
      ],
      explanationAr: [
        "تذكر الفارق الدنماركي بين (da) و (når): نستخدم da للحدث المفرد في الماضي (Da jeg var barn = عندما كنت طفلاً)، ونستخدم når للحاضر والمستقبل أو التكرار في الماضي (Når solen skinner = كلما/عندما تشرق الشمس).",
        "وفي الترقيم الدنماركي التقليدي (أو الجديد)، يُستحب وضع فاصلة دائماً بعد الجملة الفرعية التي تسبق الرئيسية لفصل القراءتين.",
      ],
      examples: [
        { target: "Jeg ved, at han ikke kan komme i aften.", ar: "أعلم أنه لا يستطيع الحضور هذا المساء." },
        { target: "Da jeg flyttede til Danmark, kendte jeg ikke nogen.", ar: "عندما انتقلتُ إلى الدنمارك، لم أكن أعرف أحداً." },
      ],
      mistakes: [
        { wrong: "Når jeg var i Paris sidste år, så jeg Eiffeltårnet.", right: "Da jeg var i Paris sidste år, så jeg Eiffeltårnet.", whyAr: "الحدث الماضي غير المتكرر يأخذ da وليس når." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة الفرعية: Jeg bliver glad, hvis du ___ ringer så sent.",
          options: ["ikke", "du ikke", "ikke at", "aldrig gør"],
          answerIndex: 0,
          explanationAr: "في الجملة الفرعية تقف ikke بين الفاعل du والفعل ringer.",
        },
      ],
    },
    {
      id: "da-b1-som-and-der-relative",
      level: "B1",
      titleAr: "الأسماء الموصولة som و der والتمييز الصارم بينهما",
      titleTarget: "Relativpronomen: som vs. der",
      summaryAr: "تنفرد الدنماركية بأنها تستخدم (der) أو (som) إذا كان الموصول فاعلاً، وتُقصر (som) وحدها (أو تحذفها) إذا كان مفعولاً!",
      formulas: [
        { labelAr: "الموصول فاعل (لا يُحذف)", pattern: "Manden, der / som bor her, er læge." },
        { labelAr: "الموصول مفعول أو مجرور (يُسمح بالحذف، ولا يُستعمل der!)", pattern: "Bogen, (som) jeg læser, er god. / Det hus, (som) vi bor i." },
      ],
      explanationAr: [
        "إذا حار المتعلم بين (der) و (som): تذكر أن (som) صالحة في الحالتين (فاعلاً ومفعولاً)، بينما (der) لا تصح أبداً إذا جاء بعدها فاعل جديد!",
        "تكثر كلمة (der) كذلك مع (hvem der / hvad der) في الجمل الاستفهامية غير المباشرة عندما يكون السؤال عن الفاعل: Jeg ved ikke, hvem der ringer (لا أعرف مَن الذي يتصل — لاحظ وجود der وجوباً هنا!).",
      ],
      examples: [
        { target: "Kvinden, der sidder ved vinduet, er min underviser.", ar: "السيدة التي تجلس عند النافذة هي مدرستي." },
        { target: "Ved du, hvad der skete i går?", ar: "هل تعرف ما الذي حدث أمس؟" },
      ],
      mistakes: [
        { wrong: "Bilen, der jeg købte i går, er rød.", right: "Bilen, (som) jeg købte i går, er rød.", whyAr: "هنا يوجد فاعل (jeg)، فالموصول مفعول به؛ ولا يجوز استعمال der إلا عندما يكون الموصول فاعلاً." },
      ],
      quiz: [
        {
          promptAr: "أكمل السؤال غير المباشر الصحيح: Kan du fortælle mig, hvem ___ vandt kampen?",
          options: ["der", "som at", "det", "at"],
          answerIndex: 0,
          explanationAr: "في الاستفهام غير المباشر عن الفاعل (hvem/hvad/hvilken)، تُضاف der وجوباً بعد أداة السؤال.",
        },
      ],
    },
    {
      id: "da-b1-det-vs-der-dummy-subjects",
      level: "B1",
      titleAr: "الفاعل الصوري المزدوج: متى نستخدم Det ومتى نستخدم Der؟",
      titleTarget: "Formelt subjekt: «der» vs. «det»",
      summaryAr: "الفرق الذهبي الذي يفصل الدنماركية عن النرويجية: تستخدم الدنماركية (Der) للوجود والأحداث (Der er / Der sker)، و(Det) للوصف والطقس والتعريف!",
      formulas: [
        { labelAr: "الوجود والمكان والحدث (Der)", pattern: "Der er kaffe på kanden · Der bor fem millioner i Danmark · Der sker noget" },
        { labelAr: "الطقس والصفة والمصدر (Det)", pattern: "Det regner · Det er vigtigt at øve sig · Det er min bog" },
      ],
      explanationAr: [
        "إذا أردت ترجمة (There is / There are) أو (يوجد) فالدنماركية تقول دائماً: (Der er) أو (Der ligger/står/sidder/findes)، وليس *Det er! مثلاً: Der er mange mennesker i bussen.",
        "أما (Det er) فتصف حالة أو تُقدّم شيئاً أو تُحيل على مصدر: Det er sjovt at lære dansk (من الممتع تعلم الدنماركية).",
      ],
      examples: [
        { target: "Der ligger en god boghandel på hjørnet.", ar: "توجد مكتبة جيدة على الزاوية." },
        { target: "Det blæser meget i dag, så det er koldt.", ar: "تهب الرياح بقوة اليوم، لذا الجو بارد." },
      ],
      mistakes: [
        { wrong: "Det er mange biler på gaden (تأثير نرويجي/سويدي).", right: "Der er mange biler på gaden.", whyAr: "الوجود المكاني والمادي في الدنماركية يبدأ دائماً بالفاعل الصوري der." },
      ],
      quiz: [
        {
          promptAr: "اختر الفاعل الصوري الصحيح: ___ bor en venlig nabo ovenpå.",
          options: ["Der", "Det", "Den", "De"],
          answerIndex: 0,
          explanationAr: "التقديم المكاني لوجود شخص نكرة (en venlig nabo) يتطلب الفاعل الصوري der.",
        },
      ],
    },
    {
      id: "da-b1-bade-og-entene-eller-hverken-eller",
      level: "B1",
      titleAr: "الروابط المزدوجة: både...og / enten...eller / hverken...eller",
      titleTarget: "Parvis konjunktioner og jo...desto",
      summaryAr: "ربط فكرتين بالتوازي والتعادل أو الاختيار أو النفي المزدوج بأسلوب واضح ومنظم.",
      formulas: [
        { labelAr: "الإثبات المزدوج", pattern: "både ... og (كلّ من ... و ...)" },
        { labelAr: "التخيير أو النفي المزدوج", pattern: "enten ... eller (إما ... أو) · hverken ... eller (لا ... ولا)" },
        { labelAr: "التناسب الطردي (كلما ... كلما)", pattern: "jo + مقارنة (+ جملة فرعية)، desto / jo + مقارنة + فعل + فاعل" },
      ],
      explanationAr: [
        "بما أن (hverken ... eller) تحمل معنى النفي في ذاتها، فلا يُسمح بإضافة (ikke) معها في الدنماركية (تجنب النفي المزدوج!). نقول: Han drikker hverken kaffe eller te.",
        "وفي تركيب (Jo ... desto/jo ...) تأخذ الجملة الثانية قلباً (V2): Jo mere du øver dig, desto bedre bliver du.",
      ],
      examples: [
        { target: "Jeg kan tale både arabisk, engelsk og lidt dansk.", ar: "أستطيع التحدث بالعربية والإنجليزية وقليل من الدنماركية (لا تقتصر både...og على اثنين فقط!)." },
        { target: "Jo hurtigere vi går, desto tidligere når vi frem.", ar: "كلما سرنا أسرع، وصلنا أبكر." },
      ],
      mistakes: [
        { wrong: "Jeg kan ikke lide hverken fisk eller skaldyr.", right: "Jeg kan hverken lide fisk eller skaldyr.", whyAr: "كلمة hverken نافية بذاتها؛ إضافة ikke خطأ لغوي." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة: Jo mere man læser, ___ større bliver ordforrådet.",
          options: ["desto", "at", "hvor", "som"],
          answerIndex: 0,
          explanationAr: "العلاقة الطردية تُستكمل بـ desto (أو jo) متبوعة بالصفة المقارنة.",
        },
      ],
    },
    // ==================== B2 ====================
    {
      id: "da-b2-passive-s-and-blive",
      level: "B2",
      titleAr: "المبني للمجهول الدنماركي: s-passiv مقابل blive-passiv",
      titleTarget: "Passiv: s-passiv og blive-passiv",
      summaryAr: "تحكّم دقيق في بناء المجهول الدنماركي، مع ملاحظة الأفعال ذات الشكل المبني للمجهول الدائم (Deponente verber) مثل at synes / at findes.",
      formulas: [
        { labelAr: "s-passiv (الحقائق، القوانين، الأفعال الناقصة)", pattern: "Bøgerne lånes gratis · Brevet skal sendes i dag" },
        { labelAr: "blive-passiv (الأحداث الفعلية، المستقبل، الماضي المحدد)", pattern: "Mødet blev aflyst · Døren bliver åbnet af vagten" },
      ],
      explanationAr: [
        "هناك مجموعة من الأفعال الدنماركية تنتهي دائماً بـ -s لكنها مبنية للمعلوم في معناها (Deponente verber)، مثل: jeg synes (أرى/أعتقد)، det findes (يوجد)، de mødes (يلتقون)، vi ses (نلتقي لاحقاً)، det lykkes (ينجح الأمر).",
        "وفي المجهول الحقيقي، عندما يتبع الفعل الناقصُ اسمُ المفعول أو عندما تركز على الفعل الجاري/الحدث الواحد في الماضي، تُستخدم (blive) أو (blev): Cyklen blev stjålet i nat (سُرقت الدراجة الليلة الماضية).",
      ],
      examples: [
        { target: "Der serveres frokost mellem kl. 12 og 13, men mødelokalet blev rengjort i morges.", ar: "يُقدَّم الغداء بين 12 و1، أما قاعة الاجتماعات فقد نُظّفت صباح اليوم." },
        { target: "Vi mødes kl. 10 foran rådhuset — vi ses!", ar: "نلتقي الساعة العاشرة أمام مبنى البلدية — إلى اللقاء!" },
      ],
      mistakes: [
        { wrong: "Jeg synes at det er koldt → Jeg syn (محاولة تجريد -s).", right: "Jeg synes, at det er koldt.", whyAr: "الفعل synes فعل ملازم لصيغة -s ولا يوجد له حاضر بدونها بمعنى 'يعتقد'." },
      ],
      quiz: [
        {
          promptAr: "أي صيغة للمجهول هي الأنسب لحدث مفرد انتهى في الماضي: (أُرسل الطرد أمس)؟",
          options: ["Pakken blev sendt i går.", "Pakken sendes i går.", "Pakken er sendt i går.", "Pakken har sendtes i går."],
          answerIndex: 0,
          explanationAr: "للحدث الماضي المحدد زمنياً (i går)، نستخدم blive في الماضي (blev) + اسم المفعول sendt.",
        },
      ],
    },
    {
      id: "da-b2-future-and-komme-til-at",
      level: "B2",
      titleAr: "التعبير عن المستقبل وفرق komme til at عن skal و vil",
      titleTarget: "Fremtidsudtryk: præsens, skal, vil og komme til at",
      summaryAr: "تشترك الدنماركية مع النرويجية في التفريق الدقيق بين الإرادة الشخصية (skal) والتوقع غير الإرادي (komme til at / vil).",
      formulas: [
        { labelAr: "حاضر بسيط + ظرف مستقبل", pattern: "Jeg tager toget til Odense i morgen." },
        { labelAr: "نية وقرار إرادي", pattern: "Jeg skal flytte til sommer." },
        { labelAr: "نتيجة متوقعة لا إرادية", pattern: "Du kommer til at fortryde det! (سوف تندم على ذلك!)" },
      ],
      explanationAr: [
        "الفعل (vil) وحده في الدنماركية يعني (يريد) في الغالب إذا أُسند لإنسان، لذا إذا قلت *Jeg vil rejse i morgen فغالباً يُفهم منه الرغبة أكثر من الجزم؛ أما للتنبؤات المحايدة في الخطاب الرسمي والصحافة فتُستخدم (vil) بمعنى سوف: Priserne vil stige næste år.",
        "وفي المحادثة اليومية، كل ما يتعلق بمشاعر غير مقصودة أو أحداث عفوية يأخذ (komme til at): Jeg kom til at slette filen (لقد حذفتُ الملف عن غير قصد!).",
      ],
      examples: [
        { target: "Ups, jeg kom til at spilde kaffe på bordet!", ar: "أوه، لقد سكبتُ القهوة على الطاولة عن غير قصد!" },
        { target: "Rapporten vil blive offentliggjort på mandag.", ar: "سيُنشر التقرير يوم الاثنين (توقع رسمي محايد)." },
      ],
      mistakes: [
        { wrong: "Du skal elske denne film!", right: "Du kommer til at elske denne film!", whyAr: "المشاعر لا تخضع للتخطيط الإرادي بـ skal؛ نستخدم komme til at." },
      ],
      quiz: [
        {
          promptAr: "ماذا تعني جملة: (Jeg kom til at glemme din fødselsdag)؟",
          options: ["نسيتُ عيد ميلادك سهواً دون قصد", "خططتُ لنسيان عيد ميلادك", "جئتُ لأحتفل بعيد ميلادك", "سأنسى عيد ميلادك غداً"],
          answerIndex: 0,
          explanationAr: "kom til at + مصدر في الماضي تفيد حدوث الفعل سهواً أو دون قصد.",
        },
      ],
    },
    {
      id: "da-b2-compound-nouns-and-fuge-s",
      level: "B2",
      titleAr: "الأسماء المركبة (Sammensatte ord) والربط بـ (-s-) أو (-e-)",
      titleTarget: "Sammensætninger i dansk",
      summaryAr: "تدمج الدنماركية الكلمات الموصوفة في كلمة واحدة متصلّة، ويحدد الجنس الأخير الكلمة كلها.",
      formulas: [
        { labelAr: "بلا فواصل أبداً", pattern: "køkken + bord = et køkkenbord · rød + vin = rødvin" },
        { labelAr: "مفاصل الربط (Fugeelementer)", pattern: "-s-: ungdomsuddannelse · arbejdsmarked · -e-: børnehave · juletræ" },
      ],
      explanationAr: [
        "قاعدة صارمة في الدنماركية: كلما نُطقت العبارة بنبرة رئيسية أولى على المقطع الأول دون نبرة قوية على الثاني، فهي كلمة واحدة متصلة! مثلاً: en engelsk lærer (معلم جنسيته إنجليزي) ↔ en engelsklærer (معلم مادة الإنجليزية).",
        "عند إضافة حرف وصل مثل (-s-)، تذكر أنه يقع في نهاية المكون الأول إذا كان المكون الأول نفسه اسماً مركباً أو منتهياً بـ -hed/-skab/-tion/-ing.",
      ],
      examples: [
        { target: "Vi har købt et nyt spisebord til sommerhuset.", ar: "اشترينا طاولة طعام جديدة لبيت الصيف." },
        { target: "Ansøgningsfristen til uddannelsen er den 1. maj.", ar: "الموعد النهائي للتقديم على البرنامج الدراسي هو الأول من مايو." },
      ],
      mistakes: [
        { wrong: "en fodbold spiller", right: "en fodboldspiller", whyAr: "ترك المسافة بين أجزاء الاسم المركب (Særskrivning) خطأ إملائي شائع." },
      ],
      quiz: [
        {
          promptAr: "ما الفرق بين (en kold krig) و (Den Kolde Krig) مقابل كلمة واحدة مثل (et koldkrigstraume)؟",
          options: ["المركبة الاسمية تُكتب متصلة وتأخذ جنس الجزء الأخير", "المركبة تُكتب منفصلة دائماً", "الجزء الأول يحدد جنس المركب", "تُفصل بشرطة دائماً"],
          answerIndex: 0,
          explanationAr: "الأسماء المركبة تُكتب كلمة واحدة وجنسها يتبع الاسم الأخير (traume → et).",
        },
      ],
    },
    {
      id: "da-b2-conditionals-and-unreal-past",
      level: "B2",
      titleAr: "الجمل الشرطية الافتراضية والماضي التام (Pluskvamperfektum)",
      titleTarget: "Betingelsessætninger og førdatid (pluskvamperfektum)",
      summaryAr: "صياغة الفرضيات في الحاضر والماضي مع hvis أو om أو قلب الشرط المباشر بدون أداة.",
      formulas: [
        { labelAr: "شرط افتراضي في الحاضر", pattern: "Hvis jeg havde flere penge, ville jeg rejse verden rundt." },
        { labelAr: "شرط افتراضي مستحيل في الماضي", pattern: "Hvis du var kommet før, havde du mødt ham." },
        { labelAr: "حذف hvis بقلب الشرط", pattern: "Var jeg dig, ville jeg sige ja. (لو كنت مكانك لوافقت)" },
      ],
      explanationAr: [
        "انتبه للمساعد (var) مقابل (havde) في الماضي التام للشرط: إذا كان الفعل الرئيسي فعل حركة أو انتقال مثل komme أو tage af sted، نستخدم (var kommet / var taget) لا (havde kommet)!",
        "وبعد الفعل الناقص (ville / kunne / skulle) يجوز ذكر (have) أو الاكتفاء بتكرار (ville/hadde): ville jeg have gjort det أو havde jeg gjort det.",
      ],
      examples: [
        { target: "Hvis toget ikke var blevet forsinket, havde jeg nået mødet.", ar: "لو لم يتأخر القطار، لكنتُ قد لحقتُ بالاجتماع." },
        { target: "Skulle der opstå problemer, må du endelig kontakte os.", ar: "إذا ما طرأت أي مشكلات، فلا تتردد في التواصل معنا." },
      ],
      mistakes: [
        { wrong: "Hvis jeg havde taget til Paris før, ville jeg set det.", right: "Hvis jeg var taget til Paris før, ville jeg have set det.", whyAr: "الفعل tage til (يسافر إلى) يأخذ var في التام؛ كما يلزم وجود المصدر have قبل اسم المفعول set بعد ville." },
      ],
      quiz: [
        {
          promptAr: "أي جملة شرطية بلا أداة (hvis) صحيحة قواعدياً؟",
          options: ["Havde jeg vidst det, ville jeg have ringet.", "Jeg havde vidst det, ville jeg ringet.", "Hvis havde jeg vidst det, ringede jeg.", "Vidst jeg det havde, ville ringe."],
          answerIndex: 0,
          explanationAr: "حذف hvis يتطلب البدء بالفعل المصرف Havde ثم الفاعل jeg في جملة الشرط.",
        },
      ],
    },
    {
      id: "da-b2-participles-active-passive",
      level: "B2",
      titleAr: "استعمالات اسم الفاعل (-ende) واسم المفعول في الوصف الدنماركي",
      titleTarget: "Lang tillægsmåde (-ende) og kort tillægsmåde som adjektiv",
      summaryAr: "تتحول صيغة -ende إلى صفة ثابتة غير متصرفة أو ظرف حال، بينما ينحني اسم المفعول للتعريف والجمع حسب جنسه.",
      formulas: [
        { labelAr: "اسم الفاعل (-ende) — غير متغير", pattern: "et smilende barn · de ventende passagerer · Han kom gående" },
        { labelAr: "اسم المفعول كصفة متصرفة", pattern: "en lukket dør · et lukket vindue ↔ den lukkede dør / de lukkede døre" },
      ],
      explanationAr: [
        "لاحظ قاعدة إملائية لطيفة عند تصريف اسم المفعول المنتهي بـ -et مثل (åbnet / lukket / skrevet): عند إضافة نهاية التعريف أو الجمع يتحول حرف t إلى d: den åbnede dør (الباب المفتوح)، de skrevne regler (القواعد المكتوبة)!",
        "تأتي صيغة -ende أيضاً مع الفعل blive لتفيد الاستمرار في الوضعية: Han blev siddende ved bordet hele aftenen.",
      ],
      examples: [
        { target: "Den nyindkøbte bil kørte lydløst gennem byen.", ar: "سارت السيارة المشتراة حديثاً بصمت عبر المدينة." },
        { target: "Et aflyst møde betyder tid til andre opgaver — de aflyste møder flyttes til næste uge.", ar: "الاجتماع الملغى يعني وقتاً لمهام أخرى — وتُنقل الاجتماعات الملغاة للأسبوع المقبل." },
      ],
      mistakes: [
        { wrong: "de lukkete døre", right: "de lukkede døre", whyAr: "اسم المفعول المنتهي بـ -et يتحول إلى -ede عند أخذ علامة الجمع أو التعريف." },
      ],
      quiz: [
        {
          promptAr: "كيف تصف (النوافذ المفتوحة) باستخدام åben أو اسم المفعول åbnet؟",
          options: ["de åbnede vinduer", "de åbnete vinduer", "de åbnet vinduer", "det åbnede vinduer"],
          answerIndex: 0,
          explanationAr: "عند إضافة علامة الجمع/التعريف إلى åbnet يتبدل الحرف t إلى d فتصبح åbnede.",
        },
      ],
    },
    // ==================== C1 ====================
    {
      id: "da-c1-modal-particles-jo-vel-nok-da",
      level: "C1",
      titleAr: "ظروف الخطاب واللباقة الدنماركية: jo, vel, nok, da, skam, vist",
      titleTarget: "Modale partikler og dansk sprogtone",
      summaryAr: "السر الحقيقي وراء إتقان النغمة الدنماركية الطبيعية التي توازن بين اللباقة والتواضع والتوكيد: جسيمات الخطاب المدمجة وسط الجملة.",
      formulas: [
        { labelAr: "jo / da (تأكيد ودّي للمعلوم)", pattern: "Det er jo rigtigt! · Kom da indenfor!" },
        { labelAr: "nok / vist (تخمين مهذب / سماع)", pattern: "Det skal nok gå · Hun er vist taget hjem" },
        { labelAr: "skam (توكيد دافئ مطمئن)", pattern: "Det er skam helt i orden! (حقاً لا بأس بهذا أبداً!)" },
      ],
      explanationAr: [
        "انتبه للفرق الإملائي والدلالي بين (vist = على ما يبدو، قيل لي) وبين (vidst = اسم المفعول من الفعل at vide بمعنى عرف)! نقول: Hun har vist allerede vidst det (يبدو أنها قد علمت بذلك بالفعل).",
        "تقع كل هذه الظروف في موضع الظرف المركزي (نفس خانة ikke): بعد الفعل المصرف في الرئيسية، وقبل الفعل في الفرعية: Jeg tror, at han nok skal klare det.",
      ],
      examples: [
        { target: "Du må endelig sige til, hvis der opstår spørgsmål.", ar: "لا تتردد إطلاقاً في إبلاغنا إذا ظهرت أي أسئلة (أسلوب لبق رفيع باستخدام endelig)." },
        { target: "Jeg ved skam godt, at opgaven er krævende.", ar: "أعلم حقاً تمام العلم أن المهمة متطلبة." },
      ],
      mistakes: [
        { wrong: "Hun har vidst travlt i dag (بمعنى يبدو أنها مشغولة).", right: "Hun har vist travlt i dag.", whyAr: "الظرف الذي يعني 'يبدو / على الأرجح' يُكتب vist بدون حرف d؛ أما vidst ففعل من at vide." },
      ],
      quiz: [
        {
          promptAr: "ما الجسيم الدنماركي الذي يعزز الطلب بصيغة 'من فضلك حتماً لا تتردد' في الأمر؟",
          options: ["endelig", "hverken", "jo ikke", "skam ikke"],
          answerIndex: 0,
          explanationAr: "في جملة الأمر (Tag endelig et stykke kage!) تفيد endelig الترحيب الحار وعدم التردد.",
        },
      ],
    },
    {
      id: "da-c1-cleft-and-extraposition",
      level: "C1",
      titleAr: "الجملة المشطورة (Kløvning) وتأخير المفعول الثقيل (Sætningsvægt)",
      titleTarget: "Kløvning og vægtprincippet",
      summaryAr: "تعتمد الدنماركية مبدأ الوزن النحوي (Vægtprincippet): الفاعل الطويل أو المصدري يُؤخّر بعد (Det) ويُمهد له بعنصر خفيف.",
      formulas: [
        { labelAr: "الجملة المشطورة للتأكيد", pattern: "Det var på grund af vejret, (at) vi aflyste turen." },
        { labelAr: "تأخير الفاعل المصدري", pattern: "Det kræver stor tålmodighed at mestre udtalen (أفصح من البداية بـ At mestre udtalen...)" },
      ],
      explanationAr: [
        "في الشطر الدنماركي يُستعمل (der/som) إذا كان المشطور اسماً فاعلاً أو مفعولاً (Det er hende, der bestemmer)، بينما يُستعمل (at) أو يُترك بلا أداة إذا كان المشطور ظرف مكان أو زمان أو سبب (Det var i går, vi mødtes).",
        "ومبدأ الوزن (Bagvægt) يفضل أن تأتي الفكرة الجديدة والثقيلة نحويّاً في نهاية الجملة لا في بدايتها.",
      ],
      examples: [
        { target: "Det var netop denne detalje, som gjorde udslaget i forhandlingerne.", ar: "لقد كانت هذه التفصيلة تحديداً هي التي حسمت المفاوضات." },
        { target: "Det viste sig senere, at rapporten byggede på forældede tal.", ar: "تبيّن لاحقاً أن التقرير استند إلى أرقام قديمة." },
      ],
      mistakes: [
        { wrong: "Det var ham at hjalp mig.", right: "Det var ham, der / som hjalp mig.", whyAr: "عند شطر الفاعل العاقل نستخدم der أو som لا at؛ ولاحظ أن الضمير يأتي غالباً في حالة النصب ham في الدنماركية الحديثة." },
      ],
      quiz: [
        {
          promptAr: "أي خيار يتبع مبدأ الوزن والتماسك الدنماركي السليم؟",
          options: ["Det er afgørende for projektet, at alle parter inddrages.", "At alle parter i projektet på tværs af afdelinger inddrages er vigtigt.", "Det er som afgørende at inddrage.", "Vigtigt er at alle inddrages det."],
          answerIndex: 0,
          explanationAr: "تأخير الجملة المصدرية الطويلة بعد Det er afgørende... يحقق التوازن والوضوح في الدنماركية.",
        },
      ],
    },
    {
      id: "da-c1-complex-connectors-and-subjunctions",
      level: "C1",
      titleAr: "الروابط المركبة في المقالات الأكاديمية والحجاج",
      titleTarget: "Konjunktioner og tekstsammenhæng på akademisk niveau",
      summaryAr: "التمييز الدقيق بين حروف الجر المركبة التي يتبعها اسم (på trods af) والروابط التي تتبعها جملة (selvom / idet / såfremt).",
      formulas: [
        { labelAr: "مع الاسم", pattern: "på trods af + اسم · på grund af + اسم · i henhold til + اسم (وفقاً لـ)" },
        { labelAr: "مع جملة فرعية", pattern: "idet (حيث إن/بينما) · såfremt (بشرط أن) · uanset om (سواء أكان)" },
      ],
      explanationAr: [
        "الرابط (idet) أداة راقية جداً في الدنماركية المكتوبة تجمع بين السببية المباشرة والآنية (بما أن / في حين أن): Han afviste forslaget, idet han pegede på budgettet.",
        "أما (såfremt) فهي بديل قانوني وأكاديمي رفيع لـ (hvis)؛ وعند التنازل والربط بين الفقرات تُستعمل ظروف الجملة الرابطة مثل: imidlertid (إلا أن)، derimod (بالمقابل)، desuden (إضافة إلى ذلك)، således (وهكذا).",
      ],
      examples: [
        { target: "På trods af den økonomiske afmatning fastholdt virksomheden sit investeringsniveau.", ar: "على الرغم من التباطؤ الاقتصادي، حافظت الشركة على مستوى استثماراتها." },
        { target: "Tilskuddet ydes kun, såfremt ansøgeren opfylder samtlige kriterier.", ar: "لا تُمنح الإعانة إلا شريطة أن يستوفي المتقدم جميع المعايير." },
      ],
      mistakes: [
        { wrong: "På trods af det regnede, gik vi en tur.", right: "På trods af at det regnede, gik vi en tur.", whyAr: "يلزم إضافة at بعد på trods af قبل الجملة الكاملة." },
      ],
      quiz: [
        {
          promptAr: "اختر الرابط الأنسب للجملة الأكاديمية: Ansøgningen skal indsendes digitalt, ___ intet andet er aftalt.",
          options: ["medmindre", "på trods af", "fordi", "hverken"],
          answerIndex: 0,
          explanationAr: "medmindre تعني (ما لم / إلا إذا) وتُعد من أدق الروابط الشرطية الاستثنائية في المستوى المتقدم.",
        },
      ],
    },
    {
      id: "da-c1-genitive-and-analytic-possession",
      level: "C1",
      titleAr: "أسلوب الإضافة بـ -s وحالات التبسيط بحروف الجر في الدنماركية",
      titleTarget: "Genitiv (-s) og præpositionsomskrivning",
      summaryAr: "إلى جانب إضافة (-s) بلا فاصلة عليا، تستخدم الدنماركية حروف الجر لتكوين إضافات طبيعية خالية من التكلّف.",
      formulas: [
        { labelAr: "إضافة -s (دون فاصلة)", pattern: "Danmarks økonomi · byens centrum · verdens største" },
        { labelAr: "فاصلة عليا أو -es", pattern: "بعد s/x/z: Jens' cykel أو المجموعات العبارية: kongen af Danmarks slot" },
      ],
      explanationAr: [
        "انتبه لظاهرة (المضاف إليه الجماعي / Gruppegenitiv) في الدنماركية: إذا كان المالك عبارة طويلة، تلصق (-s) بآخر كلمة في العبارة وليس بالاسم الأول! نقول: manden på hjørnets butik (متجر الرجل الذي على الزاوية).",
        "وفي الكتابة الأنيقة نلجأ أحياناً للإضافة بحرف جر (til / af / i / på) إذا كانت (-s) ستنتج سلسلة معقدة من الإضافات المتتابعة.",
      ],
      examples: [
        { target: "Undersøgelsens konklusioner stemmer overens med tidligere analyser.", ar: "تتفق استنتاجات الدراسة مع التحليلات السابقة." },
        { target: "Det er min gode ven fra studiets nye firma.", ar: "هذه الشركة الجديدة لصديقي المقرب من أيام الدراسة." },
      ],
      mistakes: [
        { wrong: "Danmark's befolkning.", right: "Danmarks befolkning.", whyAr: "تُلصق علامة الإضافة -s مباشرة بالاسم دون فاصلة عليا، إلا عند انتهائه بـ s/x/z." },
      ],
      quiz: [
        {
          promptAr: "أين توضع علامة الإضافة (-s) في العبارة الطويلة: (كتاب الصبي الذي بالقميص الأزرق)؟",
          options: ["drengen i den blå skjortes bog", "drengens i den blå skjorte bog", "drengen i den blå skjorte's bog", "den blå skjorte drengens bog"],
          answerIndex: 0,
          explanationAr: "في Gruppegenitiv الدنماركية، تلحق (-s) نهاية العبارة المضافة بأكملها (skjortes).",
        },
      ],
    },
    {
      id: "da-c1-verb-constructions-double-infinitive",
      level: "C1",
      titleAr: "الاستنتاج والعتاب الماضي بتركيب ثلاثة أفعال (måtte have glemt)",
      titleTarget: "Sammensatte modalverber og epistemisk betydning",
      summaryAr: "استخدام الأفعال الناقصة معرفياً (للاحتمال والشك والاستنتاج في الماضي) بدلاً من دلالتها الحرفية على الإلزام والقدرة.",
      formulas: [
        { labelAr: "استنتاج قوي في الماضي", pattern: "Han må have glemt mødet (لا بد أنه نسي الاجتماع)" },
        { labelAr: "انتقاد أو تمنٍّ بعد فوات الأوان", pattern: "Du burde have tjekket tallene før (كان عليك مراجعة الأرقام من قبل)" },
        { labelAr: "إشاعة أو ادعاء منسوب", pattern: "Han skulle angiveligt have boet i Paris (يُزعم أنه عاش في باريس)" },
      ],
      explanationAr: [
        "استعمال (skulle + have + اسم مفعول) لنقل خبر غير مؤكد أو مزعوم دون تبنّي صحته أداة صحفية وقانونية مشهورة في الدنماركية (Høresagn / Epistemisk skulle).",
        "وكذلك (kunne have gjort) للفرص الضائعة: Vi kunne have vundet, hvis vi havde spillet bedre.",
      ],
      examples: [
        { target: "Den forsvundne kunstskat skal angiveligt være blevet set i et privat galleri.", ar: "يُشاع أن الكنز الفني المفقود قد شوهد في معرض خاص." },
        { target: "De burde have inddraget medarbejderne langt tidligere i processen.", ar: "كان ينبغي عليهم إشراك الموظفين في وقت أبكر بكثير من العملية." },
      ],
      mistakes: [
        { wrong: "Du burde at have læst kontrakten.", right: "Du burde have læst kontrakten.", whyAr: "تسقط at وجوباً بعد الفعل الناقص burde." },
      ],
      quiz: [
        {
          promptAr: "ماذا يفيد التعبير الصحفي: (Ministeren skulle have kendt til problemet)?",
          options: ["يُقال/يُزعم أن الوزير كان على علم بالمشكلة (دون تأكيد المؤلف)", "الوزير مجبر على معرفة المشكلة", "كان الوزير يريد معرفة المشكلة", "الوزير سيعرف المشكلة غداً"],
          answerIndex: 0,
          explanationAr: "الاستعمال المعرفي لـ skulle مع التام يفيد نسبة الخبر أو الادعاء لمصدر آخر دون الجزم به.",
        },
      ],
    },
    // ==================== C2 ====================
    {
      id: "da-c2-stød-and-morphophonemic-links",
      level: "C2",
      titleAr: "البُعد الصرفي-الصوتي (Stød) وتمييز الصيغ والتجنيس الدلالي",
      titleTarget: "Stødet som morfologisk markør og betydningsadskiller",
      summaryAr: "إتقان مستوى C2 في الدنماركية يكشف لك أن النبرة الحلقية الخفيفة (Stød) ليست عشوائية بل تميز الأفعال عن الأسماء والمفرد عن الجمع!",
      formulas: [
        { labelAr: "أزواج تفرّقها النبرة (Stød)", pattern: "hun (هي - بلا stød) ↔ hund (كلب - مع stød) · maler (يرسم - مع stød) ↔ maler (رسّام - بلا stød)" },
        { labelAr: "أثرها في الأمر والمفرد", pattern: "gå! / spis! (تأخذ stød قوية) ↔ at spise (بلا stød)" },
      ],
      explanationAr: [
        "رغم أن النحو المكتوب لا يرسم علامة على (Stød)، إلا أن المتحدث في مستوى C2 يدرك أن القاعدة الصوتية الدنماركية تُسقط الـ stød في صيغ الجمع المنتهية بـ -er للأسماء غالباً، بينما تُبقيها في حاضر بعض الأفعال أحادية المقطع أو المشتقات.",
        "كذلك في الكلمات المركبة كثيراً ما تسقط الـ stød عن الجزء الأول ليبدو كوحدة لحنية واحدة (Tryktab på første led): مثلاً gå على حدة بها stød، أما gå ud (يخرج) فتفقدها وتنقل النبر إلى ud!",
      ],
      examples: [
        { target: "Jeg kan se en maler, der maler huset hvidt.", ar: "أستطيع رؤية رسّام يدهن البيت باللون الأبيض (نطقان مختلفان لكلمة maler!)." },
        { target: "Hun køber en hund med det samme.", ar: "هي تشتري كلباً في الحال (تمييز hun عن hund)." },
      ],
      mistakes: [
        { wrong: "قراءة الفعل المركب بنبرتين متساويتين في النطق المتصل (Jeg går // ud).", right: "تخفيف الفعل الأول ونبر الظرف المحدد: Jeg går UD.", whyAr: "إلغاء النبرة الأولى (Tryktab) في الأفعال العبارية ضروري لإظهار المعنى الدنماركي السليم." },
      ],
      quiz: [
        {
          promptAr: "في الجملة (Han går UD)، على أي كلمة يقع النبر الرئيسي في النطق الدنماركي الطبيعي؟",
          options: ["على الظرف UD (وينخفض نبر الفعل går)", "على الضمير Han", "على الفعل går فقط", "بالتساوي على Han و går"],
          answerIndex: 0,
          explanationAr: "عند تلازم الفعل مع ظرف الحركة الاتجاهي، ينتقل النبر (og trykket) إلى الظرف ud ويفقد الفعل الأول ثقله.",
        },
      ],
    },
    {
      id: "da-c2-unmarked-subjunctive-and-concessive",
      level: "C2",
      titleAr: "آثار التمني والدعاء وصيغ التنازل البلاغي (Hvor ... end / Uanset)",
      titleTarget: "Konjunktiv (ønskemåde) og indrømmelsessætninger",
      summaryAr: "التعبيرات التراثية الثابتة بصيغة التمني المجردة وبناء التراكيب التنازلية المعقدة بـ (hvor ... end) و (om så).",
      formulas: [
        { labelAr: "التمني الثابت (Optativ/Konjunktiv)", pattern: "Længe leve demokratiet! · Gud forbyde det! · Koste hvad det vil!" },
        { labelAr: "التنازل العام الرفيع", pattern: "Hvor mærkeligt det end kan lyde, ... / Om det så tager hele natten, ..." },
      ],
      explanationAr: [
        "لا تقبل الدنماركية العطفية الصارمة نسيان كلمة (end) في التراكيب التنازلية بـ (Hvor + صفة/ظرف + فاعل + end + فعل): Hvor svært det end er (مهما كان صعباً).",
        "كما يتيح التعبير (om så) تكثيف التحدي والشرط: Vi gennemfører planen, om vi så skal arbejde hele weekenden (سننفذ الخطة حتى لو اضطررنا للعمل طوال عطلة نهاية الأسبوع).",
      ],
      examples: [
        { target: "Koste hvad det vil, må denne kulturarv bevares for eftertiden.", ar: "مهما كلف الأمر، يجب حفظ هذا التراث الثقافي للأجيال القادمة." },
        { target: "Hvor velbegrundet kritikken end forekommer, afvises forslaget.", ar: "مهما بدا النقد وجيهاً ومعللاً، فإن المقترح مرفوض." },
      ],
      mistakes: [
        { wrong: "Hvor svært det er, prøver jeg (قصد: مهما كان صعباً).", right: "Hvor svært det end er, prøver jeg.", whyAr: "بدون كلمة (end) تصبح الجملة استفهاماً تعجبياً (ما أصعبه!) لا تنازلاً بمعنى (مهما كان)." },
      ],
      quiz: [
        {
          promptAr: "أي كلمة تجعل الجملة (Hvor sent det ___ bliver) تعني (مهما تأخر الوقت)؟",
          options: ["end", "som", "vel", "da"],
          answerIndex: 0,
          explanationAr: "أداة التنازل الحتمية في هذا القالب هي end وتقع بين الفاعل det والفعل bliver.",
        },
      ],
    },
    {
      id: "da-c2-phrasal-verbs-pronoun-placement",
      level: "C2",
      titleAr: "الأفعال العبارية (Partikelverber) ونقل الضمير وموضع الاسم",
      titleTarget: "Partikelverber: adskilt og sammensat brug",
      summaryAr: "قواعد وضع الاسم أو الضمير في الأفعال المقترنة بظرف، والفرق الدلالي الدقيق بين فصل البادئة ووصلها بالفعل.",
      formulas: [
        { labelAr: "مع الضمير (حتمي قبل الظرف!)", pattern: "Tag den på! · Luk det op! · Sluk det nu (مع الظرف)" },
        { labelAr: "مع الاسم (يفضّل بعد الظرف أو قبله)", pattern: "Han tog frakken af (يفصل أحياناً) · Han slukkede for lyset" },
        { labelAr: "المعنى الحرفي مقابل المجازي", pattern: "stå under (تحت المطر حرفياً) ↔ understå sig (يتجرأ!)" },
      ],
      explanationAr: [
        "انتبه للتفاوت الخفي بين (التعبير المفصول) و(الفعل المدمج ببادئة): فالمعنى الحرفي أو الملموس يميل للفصل (han brød ind i huset = اقتحم البيت)، بينما يميل المعنى المجازي أو الرسمي إلى الدمج (han indbrød i... لا، بل han oversatte bogen ترجم، han understregede شدّد على!).",
        "ومع الأفعال ذات الظرف المتحرك (tage på / sætte ned / smide ud)، فإن الضمير الشخصي ينزلق دائماً بين الفعل والظرف: Hun smed det ud (رمته خارجاً).",
      ],
      examples: [
        { target: "Hun satte prisen ned, men kunden takkede alligevel nej til den og lagde den fra sig.", ar: "خفّضت السعر، لكن الزبون رفضها مع ذلك ووضعها جانباً." },
        { target: "Undersøgelsen underbygger tesen om, at tidlig indsats betaler sig.", ar: "تدعم الدراسة الأطروحة القائلة بأن التدخل المبكر يؤتي ثماره." },
      ],
      mistakes: [
        { wrong: "Jeg tager på den (قصد: أرتدي المعطف).", right: "Jeg tager den på.", whyAr: "الضمير الخفيف (den/det/dem) يسبق ظرف الفعل العباري (på) وجوباً." },
      ],
      quiz: [
        {
          promptAr: "اختر الترتيب الصحيح لـ (اكتبه في الملاحظات!) باستخدام skrive ned و det:",
          options: ["Skriv det ned!", "Skriv ned det!", "Det skriv ned!", "Nedskriv det på!"],
          answerIndex: 0,
          explanationAr: "الضمير det يسبق الظرف ned ليصبح التركيب Skriv det ned!.",
        },
      ],
    },
    {
      id: "da-c2-syntactic-ellipsis-and-stylistic-inversion",
      level: "C2",
      titleAr: "الاقتصاد اللغوي (Ellipse) وتكافؤ الرتب في العطف والصحافة الرفيعة",
      titleTarget: "Ellipse, sætningsknude og stilistisk balance",
      summaryAr: "تفادي فخ خرق قاعدة V2 في الجمل المعطوفة (Samordning af inversion) واستخدام عقدة الجملة (Sætningsknude) بدقة طبيعية.",
      formulas: [
        { labelAr: "شرط حذف الفاعل في العطف", pattern: "يُحذف الفاعل الثاني فقط إذا لم يكن معكوساً! (I dag går han i skole og lærer dansk = خطأ في الدقة إذا قصدت العطف البعيد؟ لا، هنا كلاهما بعد الظرف!)" },
        { labelAr: "عقدة الجملة (Sætningsknude)", pattern: "Det ved jeg ikke, hvornår vi når (لا أعرف متى سنصل إلى ذلك!)" },
      ],
      explanationAr: [
        "من دقائق الدنماركية التي تختبر مستوى C2 ما يُعرف بـ (Sætningsknude / استخراج عنصر من الجملة الفرعية إلى صدر الجملة الرئيسية): بدلاً من 'Jeg ved ikke, hvad hun mener om det'، يقول الدنماركي بطلاقة مدهشة: 'Det ved jeg ikke, hvad hun mener om!' أو 'Ham tror jeg ikke, vi kan stole på'.",
        "وكذلك انتبه عند العطف بـ og: إذا بدأت جملة بـ 'I går besøgte jeg min ven'، وأردت إضافة فعل ثانٍ لـ jeg دون تكرار الظرف، فإذا حذفتَ jeg صار الظرفُ i går سارياً على الفعل الثاني أيضاً؛ وإذا تغير الزمن أو الفاعل فلا بد من ذكر الفاعل وتطبيق V2.",
      ],
      examples: [
        { target: "Den beslutning tvivler jeg på, at bestyrelsen vil bakke op om.", ar: "ذلك القرار أشك في أن مجلس الإدارة سيدعمه (عقدة جملة رفيعة)." },
        { target: "I fjor rejste hun til Rom og oplevede byen for første gang.", ar: "في العام الماضي سافرتْ إلى روما وخبرت المدينة لأول مرة." },
      ],
      mistakes: [
        { wrong: "I går tog jeg toget og jeg så en film (ثقيلة/تكرار غير مبرر إذا اشترك الظرف والفاعل).", right: "I går tog jeg toget og så en film.", whyAr: "اشتراك الفاعل والظرف يسمح بالاقتصاد وحذف الفاعل المتكرر بسلاسة." },
      ],
      quiz: [
        {
          promptAr: "أي جملة توظّف (Sætningsknude / تقديم مفعول الجملة الفرعية للصدر) بنجاح دنماركي أصيل؟",
          options: ["Det tror jeg ikke, at han har lyst til.", "Jeg tror ikke at det han har lyst til.", "Har han ikke lyst til det tror jeg.", "Tror jeg ikke at han har lyst til det."],
          answerIndex: 0,
          explanationAr: "تقديم الضمير (Det) إلى الصدر مع قلب الفعل والفاعل (tror jeg) يمثل Sætningsknude الأصيلة.",
        },
      ],
    },
    {
      id: "da-c2-nuanced-academic-hedging-and-register",
      level: "C2",
      titleAr: "الدقة البحثية والتحوّط الأكاديمي (Akademisk sprogbrug)",
      titleTarget: "Præcision, nuancering og akademisk register",
      summaryAr: "إدارة الحجاج والحياد العلمي في النصوص الدنماركية العليا عبر توظيف أفعال الإحالة الدقيقة والتراكيب غير الشخصية.",
      formulas: [
        { labelAr: "التحوط والترجيح العلمي", pattern: "pårøbes at · peger i retning af · alt andet lige · i vid udstrækning" },
        { labelAr: "التراكيب المبنية للمجهول غير الشخصية", pattern: "Det må antages, at... · Det kan næppe udelukkes, at..." },
      ],
      explanationAr: [
        "يمتاز النثر الدنماركي الرصين بتفضيل المبني للمجهول غير الشخصي وصيغ الاحتمال المتزنة: (Det synes at fremgå af undersøgelsen) بدلاً من الضمائر الشخصية (Jeg mener) في الأبحاث الأكاديمية.",
        "كما تُستعمل عبارات الربط المنطقي من قبيل: (hvorfor = وهو ما يفسر لماذا — انتبه! في وسط الجملة الرسمية تأتي hvorfor بمعنى 'ولذلك' متبوعة بجملة فرعية لا استفهامية)، و (hvilket = الأمر الذي).",
      ],
      examples: [
        { target: "Datagrundlaget peger i retning af en markant forskydning, hvilket bør undersøges nærmere.", ar: "تشير قاعدة البيانات إلى تحوّل ملحوظ، الأمر الذي ينبغي تقصّيه عن كثب." },
        { target: "Det kan næppe udelukkes, at eksterne faktorer har spillet en afgørende rolle.", ar: "لا يكاد يمكن استبعاد أن تكون عوامل خارجية قد لعبت دوراً حاسماً." },
      ],
      mistakes: [
        { wrong: "Jeg ved med 100% sikkerhed, at tallene beviser dette (أسلوب غير بحثي).", right: "Resultaterne giver belæg for at antage, at der er en sammenhæng.", whyAr: "استعمال عبارات مثل giver belæg for at antage يوازن الحجة بأسلوب علمي رصين." },
      ],
      quiz: [
        {
          promptAr: "في الكتابة الأكاديمية: Forsøget mislykkedes, ___ projektet blev udskudt. أي كلمة تعني (الأمر الذي أدى إلى)؟",
          options: ["hvorfor", "fordi", "sådan", "hvornår"],
          answerIndex: 0,
          explanationAr: "تأتي hvorfor كضمير ربط نسبي في النصوص الرفيعة بمعنى (ولذلك السبب / وهو ما أدى إلى)، وتُتبع بترتيب الجملة الرئيسية أو الفرعية بحسب السياق الدنماركي المعاصر (هنا الفاعل ثم الفعل).",
        },
      ],
    },
  ],
};
