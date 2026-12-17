import type { LanguageGrammarCurriculum } from "./types";

export const PL_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "pl",
  nameAr: "البولندية",
  nativeName: "Polski",
  flag: "🇵🇱",
  dir: "ltr",
  overviewAr:
    "منهج قواعد البولندية الكامل من A1 إلى C2: نظام الحالات الإعرابية السبع (7 Przypadków)، الأجناس الثلاثة والتمييز الفريد للجمع المذكر الشخصي (Męskoosobowy)، تصريف الأفعال في المضارع والماضي المتطابق مع الجنس، الأزواج الفعلية للتام والناقص (Aspekt)، الحالات الإعرابية المتقدمة، والأسلوب الرسمي البولندي (Pan/Pani).",
  rules: [
    // ==================== A1 ====================
    {
      id: "pl-a1-gender-no-articles",
      level: "A1",
      titleAr: "أجناس الأسماء الثلاثة وغياب أدوات التعريف والتنكير",
      titleTarget: "Rodzaj gramatyczny rzeczowników",
      summaryAr: "لا توجد في البولندية كلمات تقابل (the / a)، ويُحدَّد جنس الاسم من حرفه الأخير غالباً.",
      formulas: [
        { labelAr: "المذكر (Rodzaj męski)", pattern: "ينتهي بحرف ساكن غالباً: dom (بيت), kot (قط)" },
        { labelAr: "المؤنث (Rodzaj żeński)", pattern: "ينتهي بـ -a: książka (كتاب), kawa (قهوة)" },
        { labelAr: "المحايد (Rodzaj nijaki)", pattern: "ينتهي بـ -o أو -e أو -ę: okno (نافذة), imię (اسم)" },
      ],
      explanationAr: [
        "رغم أن معظم الأسماء المنتهية بـ -a مؤنثة، فإن هناك أسماء مهنية مذكرة تنتهي بـ -a مثل mężczyzna (رجل) و dentysta (طبيب أسنان).",
        "يحدّد جنسُ الاسم شكلَ الصفة المصاحبة له (nowy dom / nowa książka / nowe okno).",
      ],
      examples: [
        { target: "To jest nowy dom i duża ulica.", ar: "هذا بيتٌ جديد وشارعٌ كبير." },
        { target: "Moje mieszkanie jest bardzo jasne.", ar: "شقتي (المحايدة) مشرقة جداً." },
      ],
      mistakes: [
        { wrong: "To jest jeden duży książka.", right: "To jest duża książka.", whyAr: "كتاب (książka) مؤنث في البولندية ولا نحتاج لوضع jeden كأداة تنكير." },
      ],
      quiz: [
        {
          promptAr: "ما جنس كلمة (okno = نافذة) والصفة الصحيحة معها (جديد = nowy)؟",
          options: ["محايد — nowe okno", "مذكر — nowy okno", "مؤنث — nowa okno", "جمع — nowi okno"],
          answerIndex: 0,
          explanationAr: "النهاية -o تدل على المحايد، وتأخذ الصفة معه النهاية -e.",
        },
      ],
    },
    {
      id: "pl-a1-pronouns-byc",
      level: "A1",
      titleAr: "الضمائر الشخصية وفعل الكينونة Być في المضارع",
      titleTarget: "Zaimki osobowe i czasownik 'być'",
      summaryAr: "تصريف الفعل (يكون) وإسقاط الضمير الفاعل اختيارياً كما في العربية والإسبانية.",
      formulas: [
        { labelAr: "المفرد", pattern: "ja jestem · ty jesteś · on/ona/ono jest" },
        { labelAr: "الجمع", pattern: "my jesteśmy · wy jesteście · oni/one są" },
      ],
      explanationAr: [
        "يُحذف الضمير غالباً لأن نهاية الفعل تحدد الفاعل بوضوح: Jestem z Polski (أنا من بولندا).",
        "تذكر الصيغة التقديمية الموحدة (To jest... = هذا/هذه يكون...)، والتي لا يتغير معها الاسم عن حالة الرفع، على عكس jestem الذي يطلب الحالة الآلية (Narzędnik) للمهن والجنسيات!",
      ],
      table: {
        titleAr: "تصريف فعل być (يكون)",
        headers: ["الضمير", "التصريف", "مثال مختصر"],
        rows: [
          ["ja (أنا)", "jestem", "Jestem zmęczony."],
          ["ty (أنت)", "jesteś", "Jesteś w domu?"],
          ["on / ona / ono", "jest", "Ona jest miła."],
          ["my (نحن)", "jesteśmy", "Jesteśmy gotowi."],
          ["wy (أنتم)", "jesteście", "Gdzie jesteście?"],
          ["oni / one (هم/هن)", "są", "Oni są w pracy."],
        ],
      },
      examples: [
        { target: "Cześć, jestem Marek. A kim ty jesteś?", ar: "مرحباً، أنا ماريك. ومن أنت؟" },
        { target: "My jesteśmy studentami w Warszawie.", ar: "نحن طلاب في وارسو." },
      ],
      mistakes: [
        { wrong: "On są tutaj.", right: "On jest tutaj.", whyAr: "są مخصصة للجمع (oni/one) فقط." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف الصحيح: (Gdzie ___? = أين أنتم؟):",
          options: ["jesteście", "jesteśmy", "jesteś", "są"],
          answerIndex: 0,
          explanationAr: "الضمير wy (أنتم) يأخذ النهاية -cie: jesteście.",
        },
      ],
    },
    {
      id: "pl-a1-present-conjugations",
      level: "A1",
      titleAr: "تصريف الأفعال في المضارع (أربع مجموعات أساسية)",
      titleTarget: "Czas teraźniejszy (koniugacje)",
      summaryAr: "التعرف على أوزان المضارع البولندي الأربعة من نهايات (أنا / أنتَ) لسهولة تصريف أي فعل.",
      formulas: [
        { labelAr: "مجموعة -ę / -esz", pattern: "pisać → piszę, piszesz, pisze, piszemy, piszecie, piszą" },
        { labelAr: "مجموعة -ę / -isz/-ysz", pattern: "mówić → mówię, mówisz, mówi, mówimy, mówicie, mówią" },
        { labelAr: "مجموعة -am / -asz", pattern: "czytać → czytam, czytasz, czyta, czytamy, czytacie, czytają" },
      ],
      explanationAr: [
        "على عكس اللغات التي يُعرف تصريفها من المصدر فقط، يجدر في البولندية حفظ صيغتي (ja) و (ty) معاً؛ فمعرفة (czytam / czytasz) أو (robię / robisz) تكشف فوراً بقية الضمائر الستة.",
        "النهاية الأولى للجمع دائماً (-my) والثانية دائماً (-cie)، بينما تتغير النهاية الثالثة للجمع بين (-ą) و (-ją).",
      ],
      examples: [
        { target: "Mówię po polsku, ale jeszcze mało rozumiem.", ar: "أتحدث البولندية، لكني ما زلتُ أفهم القليل." },
        { target: "Oni codziennie czytają gazety.", ar: "هم يقرؤون الصحف يومياً." },
      ],
      mistakes: [
        { wrong: "Ja czytać książkę.", right: "Ja czytam książkę.", whyAr: "يجب تصريف الفعل بدلاً من تركه في المصدر." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة للفعل mieszkać (يسكن — من باب -am/-asz) مع الضمير (my = نحن):",
          options: ["mieszkamy", "mieszkaćmy", "mieszkają", "mieszkałmy"],
          answerIndex: 0,
          explanationAr: "في باب -am/-asz نضيف -my للجذر mieszka- ليصبح mieszkamy.",
        },
      ],
    },
    {
      id: "pl-a1-accusative-biernik",
      level: "A1",
      titleAr: "حالة المفعول به المباشر (Biernik): متى يتغير الاسم؟",
      titleTarget: "Biernik (kogo? co?)",
      summaryAr: "تظهر علامة المفعول به بوضوح على المؤنث (-ę) وعلى المذكر الحيّ (الكائنات الحية -a).",
      formulas: [
        { labelAr: "المؤنث (-a → -ę)", pattern: "kawa → Piję gorącą kawę (أشرب قهوة ساخنة)" },
        { labelAr: "المذكر الحي (أشخاص/حيوانات)", pattern: "brat → Widzę brata · kot → Mam kota" },
        { labelAr: "المذكر غير الحي والمحايد", pattern: "لا يتغير عن الرفع! (Kupuję nowy stół i okno)" },
      ],
      explanationAr: [
        "هذه أول قاعدة حاسمة في الحالات السبع: بعد أفعال مثل mieć (يملك)، lubić (يحب)، pić (يشرب)، widzieć (يرى)، تتحول نهاية المؤنث -a إلى -ę والصفة المصاحبة إلى -ą.",
        "أما المذكر فينقسم: الحيّ (انسان/حيوان) يأخذ (-a)، والجماد يبقى كما هو! وتنبه أن حالة النفي بـ (nie) لا تبقى في Biernik بل تتحول إلى المضاف إليه (Dopełniacz)!",
      ],
      examples: [
        { target: "Lubię dobrą muzykę i zieloną herbatę.", ar: "أحب الموسيقى الجيدة والشاي الأخضر." },
        { target: "Mam psa i młodszego brata.", ar: "لدي كلبٌ وأخٌ أصغر." },
      ],
      mistakes: [
        { wrong: "Piję czarna kawa.", right: "Piję czarną kawę.", whyAr: "في المفعول به المؤنث تتحول الصفة إلى -ą والاسم إلى -ę." },
      ],
      quiz: [
        {
          promptAr: "أكمل في حالة المفعول به (أقرأ كتاباً ممتعاً — ciekawa książka):",
          promptTarget: "Czytam ___.",
          options: ["ciekawą książkę", "ciekawa książka", "ciekawej książki", "ciekawym książką"],
          answerIndex: 0,
          explanationAr: "المفعول به المؤنث يأخذ النهاية -ą للصفة و -ę للاسم.",
        },
      ],
    },
    {
      id: "pl-a1-pan-pani-politeness",
      level: "A1",
      titleAr: "المخاطبة المهذبة الرسمية: Pan / Pani / Państwo",
      titleTarget: "Formy grzecznościowe (Pan, Pani, Państwo)",
      summaryAr: "تُخاطَب الشخصيات الرسمية والغرباء بصيغة الغائب المفرد مع كلمات التبجيل (السيد / السيدة) وليس بـ ty.",
      formulas: [
        { labelAr: "لمخاطبة رجل", pattern: "Czy Pan mówi po polsku? (هل تتحدث يا سيدي...؟ — فعل مفرد غائب!)" },
        { labelAr: "لمخاطبة امرأة", pattern: "Gdzie Pani mieszka? (أين تسكنين يا سيدتي؟)" },
        { labelAr: "لمجموعة رسمية", pattern: "Co Państwo zamawiają? (ماذا تطلبون حضراتكم؟ — فعل جمع غائب)" },
      ],
      explanationAr: [
        "بعكس العربية التي تقول (أنتَ) أو الفرنسية التي تستعمل (vous = أنتم)، فإن البولندية تخاطب الغريب بلقبه بصيغة الغائب (هو/هي): Jak się Pan nazywa? (ما اسم حضرتك؟).",
        "وتُعد مخاطبة شخص غريب بـ (ty) قلة تهذيب ما لم تتفقا أولاً على الانتقال للأسلوب الودي (Przejście na ty).",
      ],
      examples: [
        { target: "Przepraszam, czy wie Pani, która jest godzina?", ar: "عفواً، هل تعرفين يا سيدتي كم الساعة؟" },
        { target: "Proszę bardzo, co Pan sobie życzy?", ar: "تفضل يا سيدي، ماذا تطلب؟" },
      ],
      mistakes: [
        { wrong: "Czy Pan mówisz po angielsku?", right: "Czy Pan mówi po angielsku?", whyAr: "كلمة Pan/Pani تأخذ دائماً تصريف الغائب المفرد (on/ona) وليس أنت (ty)." },
      ],
      quiz: [
        {
          promptAr: "كيف تسأل سيدة رسمياً (هل لديكِ وقت؟ — mieć = يملك):",
          options: ["Czy Pani ma czas?", "Czy Pani masz czas?", "Czy wy macie czas Pani?", "Czy ty Pani ma czas?"],
          answerIndex: 0,
          explanationAr: "Pani يُعامل نحوياً معاملة الضمير ona فيأخذ الفعل ma.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "pl-a2-instrumental-narzednik",
      level: "A2",
      titleAr: "الحالة الآلية (Narzędnik): المهن، وسائل النقل، والمرافقة بـ z",
      titleTarget: "Narzędnik (kim? czym?)",
      summaryAr: "الحالة الأسهل قاعدةً والأكثر استخداماً: مع فعل być للمهن، ومع حرف الجر z (مع)، ووسائل المواصلات.",
      formulas: [
        { labelAr: "المذكر والمحايد المفرد", pattern: "صفة -ym / -im + اسم -em / -iem (dobrym lekarzem)" },
        { labelAr: "المؤنث المفرد", pattern: "صفة -ą + اسم -ą (dobrą lekarką)" },
        { labelAr: "كل الأجناس في الجمع", pattern: "صفة -ymi/-imi + اسم -ami (polskimi studentami)" },
      ],
      explanationAr: [
        "انتبه للقاعدة الفريدة في البولندية: بعد فعل الكينونة (jestem / jesteś / jest + اسم وظيفة أو جنسية أو علاقة)، يجب أن يوضع الاسم في حالة Narzędnik وليس حالة الرفع! مثال: Jestem inżynierem (أنا مهندس).",
        "كما نستخدمها لوسائل المواصلات بدون حرف جر: Jadę pociągiem (أسافر بالقطار)، ومع حرف الجر z (مع): kawa z mlekiem (قهوة بالحليب).",
      ],
      examples: [
        { target: "Mój brat jest świetnym architektem.", ar: "أخي مهندسٌ معماري بارع." },
        { target: "Rozmawiam z moją nową sąsiadką.", ar: "أتحدث مع جارتي الجديدة." },
      ],
      mistakes: [
        { wrong: "Jestem student.", right: "Jestem studentem.", whyAr: "الخبر الاسمي بعد być يجب أن يأخذ الحالة الآلية (-em للمذكر / -ą للمؤنث)." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة السليمة: (أمي طبيبة — lekarka):",
          promptTarget: "Moja mama jest ___.",
          options: ["lekarką", "lekarka", "lekarkę", "lekarki"],
          answerIndex: 0,
          explanationAr: "الخبر الاسمي المؤنث بعد jest يأخذ نهاية الحالة الآلية -ą.",
        },
      ],
    },
    {
      id: "pl-a2-genitive-dopelniacz-negation",
      level: "A2",
      titleAr: "حالة المضاف إليه والنفي (Dopełniacz): قاعدة النفي التلقائية",
      titleTarget: "Dopełniacz (kogo? czego?) i negacja",
      summaryAr: "أهم قاعدة إعرابية في البولندية: أي مفعول به في جملة منفية بـ nie ينقلب من Biernik إلى Dopełniacz فوراً.",
      formulas: [
        { labelAr: "النفي", pattern: "Mam czas (مفعول به) ← Nie mam czasu (مضاف إليه!)" },
        { labelAr: "المؤنث المفرد", pattern: "-a → -y / -i (kawa → nie piję kawy · Polska → z Polski)" },
        { labelAr: "المذكر والمحايد المفرد", pattern: "مذكر حي: -a · جماد: -a أو -u · محايد: -a (okna)" },
      ],
      explanationAr: [
        "نستعمل Dopełniacz في خمسة مواضع يومية: (1) بعد النفي مع nie، (2) للملكية: telefon Anny (هاتف آنا)، (3) بعد عبارة nie ma (لا يوجد)، (4) بعد الكميات (dużo, mało, litr)، (5) مع حروف الجر (z, do, od, bez, dla).",
        "مثال سحري: Nie ma problemu (لا توجد مشكلة — هنا problemu في حالة Dopełniacz لأن nie ma تنفي الوجود).",
      ],
      examples: [
        { target: "Nie lubię zimnej pogody i nie mam parasola.", ar: "لا أحب الطقس البارد وليس لدي مظلة." },
        { target: "Idę do sklepu po butelkę wody mineralnej.", ar: "أنا ذاهب إلى المتجر لشراء زجاجة ماء معدني." },
      ],
      mistakes: [
        { wrong: "Nie mam czas / Nie piję kawę.", right: "Nie mam czasu / Nie piję kawy.", whyAr: "النفي بـ nie يحوّل المفعول به المباشر إلى حالة Dopełniacz حتماً." },
      ],
      quiz: [
        {
          promptAr: "حوّل جملة (Mam nową książkę) إلى النفي:",
          options: ["Nie mam nowej książki.", "Nie mam nową książkę.", "Nie mam nowa książka.", "Nie mam nową książką."],
          answerIndex: 0,
          explanationAr: "بعد النفي بـ nie تتحول الصفة إلى -ej والاسم المؤنث إلى -i/-y (حالة Dopełniacz).",
        },
      ],
    },
    {
      id: "pl-a2-past-tense-gender",
      level: "A2",
      titleAr: "الزمن الماضي (Czas przeszły) ومطابقة الجنس في المفرد والجمع",
      titleTarget: "Czas przeszły i rodzaj gramatyczny",
      summaryAr: "في البولندية يختار المتكلم نهاية الماضي بناءً على جنسه هو! (مذكر -łem مقابل مؤنث -łam).",
      formulas: [
        { labelAr: "قاعدة الصياغة (من المصدر -ć)", pattern: "حذف -ć ← إضافة لاحقة الجنس (-ł / -ła / -ło / -li / -ły) + لاحقة الشخص" },
        { labelAr: "المتكلم والمخاطب", pattern: "أنا (رجل): robiłem · أنا (امرأة): robiłam | أنتَ: robiłeś · أنتِ: robiłaś" },
        { labelAr: "الجمع الشخصي المذكر vs غيره", pattern: "مجموعة فيها رجل على الأقل: robiliśmy / robili | نساء أو أشياء فقط: robiłyśmy / robiły" },
      ],
      explanationAr: [
        "نبر الصوت في الماضي يقع دائماً على المقطع الثالث من الآخر في صيغ الجمع (-liśmy/-łyśmy): ro-BI-li-śmy (وليس robi-LI-śmy).",
        "كما تنتبه الأفعال الشاذة مثل iść → szedłem / szłam (ذهبتُ) و jeść → jadłem / jadłam (أكلتُ).",
      ],
      table: {
        titleAr: "تصريف الماضي للفعل czytać (قرأ)",
        headers: ["الضمير", "مذكر (Męski)", "مؤنث (Żeński)"],
        rows: [
          ["ja (أنا)", "czytałem", "czytałam"],
          ["ty (أنت)", "czytałeś", "czytałaś"],
          ["on / ona", "czytał", "czytała"],
          ["my (نحن)", "czytaliśmy (مختلط/ذكور)", "czytałyśmy (إناث فقط)"],
          ["wy (أنتم)", "czytaliście", "czytałyście"],
          ["oni / one", "czytali", "czytały"],
        ],
      },
      examples: [
        { target: "Wczoraj byłam w kinie i oglądałam polski film.", ar: "بالأمس كنتُ (متحدثة) في السينما وشاهدتُ فيلماً بولندياً." },
        { target: "Wszyscy studenci dobrze napisali egzamin.", ar: "جميع الطلاب أدّوا الامتحان بشكل جيد." },
      ],
      mistakes: [
        { wrong: "Kobieta mówi: Wczoraj byłem w pracy.", right: "Kobieta mówi: Wczoraj byłam w pracy.", whyAr: "المتحدثة المؤنثة تستخدم النهاية -łam و -łaś وليس -łem." },
      ],
      quiz: [
        {
          promptAr: "ماذا تقول امرأتان عن أنفسهما بالماضي؟ (نحن كنا في وارسو):",
          options: ["Byłyśmy w Warszawie.", "Byliśmy w Warszawie.", "Byłam w Warszawie.", "Byli w Warszawie."],
          answerIndex: 0,
          explanationAr: "جمع الإناث الخالص يأخذ -łyśmy في الماضي: byłyśmy.",
        },
      ],
    },
    {
      id: "pl-a2-locative-miejscownik",
      level: "A2",
      titleAr: "حالة المكان (Miejscownik) وتبدّلات الحروف الصامتة مع w, na, o, po",
      titleTarget: "Miejscownik (o kim? o czym? gdzie?)",
      summaryAr: "لا تأتي حالة المكان أبداً دون حرف جر (w, na, o, po, przy)، وتحدث معها تغيرات صوتية منتظمة.",
      formulas: [
        { labelAr: "حروف الجر الخمسة الحصرية", pattern: "w (في داخل) · na (على/في حدث) · o (عن/في الساعة) · po (بعد) · przy (بجوار)" },
        { labelAr: "المذكر والمحايد", pattern: "-e (مع تليين الحرف الأخير: stół → na stole · biurko → na biurku)" },
        { labelAr: "المؤنث", pattern: "-e أو -i/-y (Polska → w Polsce · Warszawa → w Warszawie · szkoła → w szkole)" },
      ],
      explanationAr: [
        "تحوّلات الحروف الصامتة قبل النهاية (-e) في Miejscownik منتظمة وجميلة: t → cie (uniwersytet → na uniwersytecie)، d → dzie، r → rze، k → ce (المؤنث فقط مثل apteka → w aptece)، ł → le.",
        "أما الكلمات المنتهية بـ k, g, ch في المذكر والمحايد فتأخذ (-u) بدلاً من (-e) دون تغيير الساكن: park → w parku، okno لكن bank → w banku.",
      ],
      examples: [
        { target: "Mieszkam w Krakowie i pracuję na uniwersytecie.", ar: "أسكن في كراكوف وأعمل في الجامعة." },
        { target: "Rozmawiamy o naszym nowym projekcie.", ar: "نتحدث عن مشروعنا الجديد." },
      ],
      mistakes: [
        { wrong: "Jestem w Polska.", right: "Jestem w Polsce.", whyAr: "حرف الجر w (للثبات المكاني) يتطلب Miejscownik وتتحول k إلى c قبل e." },
      ],
      quiz: [
        {
          promptAr: "اختر الشكل الصحيح بعد حرف الجر w (في الحديقة — park):",
          options: ["w parku", "w parkie", "w parka", "w parkiem"],
          answerIndex: 0,
          explanationAr: "الأسماء المذكرة المنتهية بـ k/g/ch تأخذ النهاية -u في Miejscownik.",
        },
      ],
    },
    {
      id: "pl-a2-future-tense",
      level: "A2",
      titleAr: "الزمن المستقبل المركب والبسيط (Czas przyszły)",
      titleTarget: "Czas przyszły złożony i prosty",
      summaryAr: "طريقتان لتكوين المستقبل للأفعال الناقصة باستخدام (będę)، مقابل المستقبل التلقائي للأفعال التامة.",
      formulas: [
        { labelAr: "المستقبل المركب (أفعال ناقصة)", pattern: "będę / będziesz / będzie... + مصدر الفعل أو صيغة الماضي -ł/-ła" },
        { labelAr: "المستقبل التام (فعل تام فقط)", pattern: "تصريف المضارع للفعل التام يعطي معنى المستقبل مباشرة! (zrobię = سأفعل وأتمّ)" },
      ],
      explanationAr: [
        "يمكنك القول: Będę czytać أو Będę czytał (للمذكر) / Będę czytała (للمؤنث)؛ والصيغة مع (-ł/-ła) هي الأكثر تداولاً في المحكية البولندية لأنها أقصر سلاسة، بينما مع المصدر تفيد الاستمرار العمومي.",
        "قاعدة بالغة الأهمية: الأفعال التامة (مثل napisać, zrobić, kupić) ليس لها مضارع حقيقي؛ فإذا صرّفتها كما تصرف المضارع (napiszę, kupię) فمعناها المستقبل التام الحتمي!",
      ],
      examples: [
        { target: "Jutro będę pracować w domu cały dzień.", ar: "غداً سأعمل في البيت طوال اليوم." },
        { target: "Wieczorem napiszę do ciebie długiego maila.", ar: "في المساء سأكتب إليك رسالة بريد إلكتروني طويلة (تامة)." },
      ],
      mistakes: [
        { wrong: "Jutro będę zrobić zadanie.", right: "Jutro będę robić zadanie / Jutro zrobię zadanie.", whyAr: "الفعل المساعد będę لا يقترن أبداً بمصدر تام (zrobić)، بل بالمصدر الناقص (robić) فقط." },
      ],
      quiz: [
        {
          promptAr: "أي جملة خاطئة نحوياً لأنها تجمع będę مع فعل تام؟",
          options: ["Będę kupić nowy samochód.", "Kupię nowy samochód.", "Będę kupować prezenty.", "Będziemy rozmawiać jutro."],
          answerIndex: 0,
          explanationAr: "الفعل kupić تام، لذا يأتي مستقبله بتصريفه مباشرة (kupię) ولا يسبقه będę.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "pl-b1-aspect-imperfective-perfective",
      level: "B1",
      titleAr: "ثنائية الصيغة الفعلية: الناقص والتام (Aspekt niedokonany i dokonany)",
      titleTarget: "Aspekt czasownika (niedokonany vs. dokonany)",
      summaryAr: "العمود الفقري للفعل البولندي: كل معنى في الذهن له فعلان؛ واحد للعملية والعادة، وآخر للإنجاز والنتيجة.",
      formulas: [
        { labelAr: "بالسوابق (الأكثر شيوعاً)", pattern: "pisać → napisać (كتب/أتمّ الكتابة) · czytać → przeczytać · robić → zrobić" },
        { labelAr: "بتغيير الجذر/اللاحقة", pattern: "kupować → kupić · mówić → powiedzieć · brać → wziąć" },
      ],
      explanationAr: [
        "نختار الفعل الناقص (niedokonany) عند الحديث عن: حدث مستمر (Czytałem książkę)، أو عادة متكررة (Zawsze kupuję chleb)، أو بعد będę.",
        "ونختار الفعل التام (dokonany) عند التركيز على النتيجة النهائية المكتملة أو حدث لمرة واحدة في الماضي أو المستقبل: Przeczytałem całą książkę (قرأت الكتاب كله وأنهيته).",
      ],
      examples: [
        { target: "Długo pisałem ten raport, ale w końcu go napisałem!", ar: "ظللتُ أكتب هذا التقرير طويلاً، لكنني في النهاية أتممتُ كتابته!" },
        { target: "Kiedy będziesz wracać, kup proszę trochę mleka.", ar: "عندما تكون عائداً (عملية مستمرة)، اشترِ (نتيجة واحدة) بعض الحليب من فضلك." },
      ],
      mistakes: [
        { wrong: "Zawsze przeczytałem gazetę rano.", right: "Zawsze czytałem gazetę rano.", whyAr: "ظرف التكرار zawsze (دائماً) يستوجب الفعل الناقص (czytałem)." },
      ],
      quiz: [
        {
          promptAr: "اختر الفعل التام المناسب للنتيجة النهائية: (لقد طبختُ العشاء وأصبح جاهزاً الآن — gotować / ugotować):",
          promptTarget: "Już ___ kolację, możemy jeść.",
          options: ["ugotowałem", "gotowałem", "będę gotować", "gotuję"],
          answerIndex: 0,
          explanationAr: "كلمة już (بالفعل) واكتمال النتيجة يستدعيان الصيغة التامة ugotowałem.",
        },
      ],
    },
    {
      id: "pl-b1-dative-celownik",
      level: "B1",
      titleAr: "حالة المفعول غير المباشر والإحساس الشخصي (Celownik)",
      titleTarget: "Celownik (komu? czemu?)",
      summaryAr: "تُستخدم مع أفعال الإعطاء والشكر والمساعدة، وكذلك في العبارات اللاشخصية للإحساس (بردان، ممل).",
      formulas: [
        { labelAr: "المذكر والمحايد", pattern: "مذكر: غالباً -owi (brat → bratu شاذ قصير، ولكن dyrektor → dyrektorowi) | محايد: -u" },
        { labelAr: "المؤنث المفرد", pattern: "-e (مع تليين مثل Miejscownik: mama → mamie) أو -i/-y" },
        { labelAr: "الجمع الموحّد", pattern: "للصفات: -ym/-im · للأسماء: -om (wszystkim studentom)" },
      ],
      explanationAr: [
        "هناك ثلة من الكلمات المذكرة القصيرة الشائعة تأخذ (-u) في Celownik بدل (-owi)، مثل: panu, bratu, ojcu, psu, kotu, chłopcu.",
        "وفي التعابير اللاشخصية التي تصف شعور الشخص، يكون المجرب في حالة Celownik: Zimno mi (أشعر بالبرد — حرفياً: باردٌ لي)، Podoba mi się ten film (يعجبني هذا الفيلم).",
      ],
      examples: [
        { target: "Dziękuję panu bardzo za szybką pomoc.", ar: "أشكرك جداً يا سيدي على المساعدة السريعة." },
        { target: "Jest mi bardzo gorąco, otwórz proszę okno.", ar: "أشعر بحرّ شديد، افتح النافذة من فضلك." },
      ],
      mistakes: [
        { wrong: "Pomagam mojego brata.", right: "Pomagam mojemu bratu.", whyAr: "الفعل pomagać (يساعد) يتطلب حالة Celownik وليس Biernik." },
      ],
      quiz: [
        {
          promptAr: "اختر الضمير الصحيح في حالة Celownik لعبارة (يعجبني هذا المكان):",
          promptTarget: "Podoba ___ się to miejsce.",
          options: ["mi", "mnie (كصيغة غير مؤكدة بعد الفعل)", "mną", "ja"],
          answerIndex: 0,
          explanationAr: "بعد الفعل نستخدم الصيغة القصيرة غير المؤكدة mi (وأمام حرف جر أو في الصدر mnie).",
        },
      ],
    },
    {
      id: "pl-b1-verbs-of-motion",
      level: "B1",
      titleAr: "أفعال الحركة الدقيقة: المحددة (iść / jechać) مقابل المعتادة (chodzić / jeździć)",
      titleTarget: "Czasowniki ruchu: iść/chodzić, jechać/jeździć",
      summaryAr: "التمييز الدقيق في البولندية بين السير على الأقدام والذهاب بمركبة، وبين الرحلة المفردة والذهاب المتكرر.",
      formulas: [
        { labelAr: "سيراً على الأقدام", pattern: "iść (ذاهب الآن في اتجاه واحد) ↔ chodzić (أذهب عادةً / ذهاباً وإياباً)" },
        { labelAr: "بركوب وسيلة نقل", pattern: "jechać (ذاهب الآن بمركبة) ↔ jeździć (أسافر عادةً)" },
        { labelAr: "التام المفرد", pattern: "pójść (سيراً) · pojechać (بمركبة)" },
      ],
      explanationAr: [
        "لا تستخدم iść عندما تقصد سفراً بالقطار أو السيارة إلى مدينة أخرى! بل استعمل jechać/pojechać.",
        "وإذا كنت تقصد عادة أسبوعية أو هواية (أذهب إلى المسبح كل سبت)، تستعمل صيغة التكرار (chodzę na basen)، حتى ولو ذكرت وجهة محددة.",
      ],
      examples: [
        { target: "Teraz idę do pracy piechotą, ale zwykle jeżdżę tramwajem.", ar: "الآن أسير إلى العمل على قدميّ، لكنني عادةً أستقل الترام." },
        { target: "W przyszłym roku pojedziemy nad morze.", ar: "في العام المقبل سنذهب (بمركبة) إلى شاطئ البحر." },
      ],
      mistakes: [
        { wrong: "W sobotę idę pociągiem do Gdańska.", right: "W sobotę jadę pociągiem do Gdańska.", whyAr: "استخدام القطار يقتضي أفعال الركوب (jechać) لا المشي (iść)." },
      ],
      quiz: [
        {
          promptAr: "أي فعل يصف رحلتك المتكررة بالسيارة كل صيف إلى الجبال؟",
          promptTarget: "Co roku ___ w góry samochodem.",
          options: ["jeździmy", "idziemy", "jedziemy", "chodzimy"],
          answerIndex: 0,
          explanationAr: "التكرار (co roku) مع وسيلة نقل يستعمل jeździmy.",
        },
      ],
    },
    {
      id: "pl-b1-conditionals-by",
      level: "B1",
      titleAr: "صيغة الشرط والتهذيب (Tryb przypuszczający): اللاحقة المتحركة -by-",
      titleTarget: "Tryb przypuszczający (-by-)",
      summaryAr: "بناء جمل التمني والفرضية (لو كنتُ...) والطلبات المهذبة باستخدام الماضي + الأداة المتحركة by.",
      formulas: [
        { labelAr: "التكوين الأساسي", pattern: "صيغة الغائب الماضي (-ł/-ła/-li) + by + نهاية الشخص (m, ś, —, śmy, ście)" },
        { labelAr: "عند وجود أداة ربط (Gdyby / Żeby)", pattern: "gdyby + شخص (gdybym / gdybyś) ... فعل ماضٍ (-ł/-ła)" },
      ],
      explanationAr: [
        "يمكن أن تلتصق (by + النهاية) بالفعل: Chciałbym (أودّ — مذكر) / Chciałabym (أودّ — مؤنث)، أو تتحرك للأمام وتلتصق بأداة الشرط gdyby لتصبح Gdybym miał czas, pojechałbym (لو كان معي وقت لسافرت).",
        "تذكر أن النبر يبقى قبل (-by-)، فتنطق po-JE-chał-bym وليس poje-CHAŁ-bym.",
      ],
      examples: [
        { target: "Chciałabym zamówić zupę pomidorową i wodę.", ar: "أودّ (متحدثة) طلب حساء الطماطم والماء." },
        { target: "Gdybyśmy wyjechali wcześniej, nie stalibyśmy w korku.", ar: "لو انطلقنا أبكر، لما علقنا في الزحام." },
      ],
      mistakes: [
        { wrong: "Gdybym miałbym więcej pieniędzy...", right: "Gdybym miał więcej pieniędzy...", whyAr: "لا يتكرر المقطع by مرتين في الشطر نفسه؛ ما دام التصق بـ gdy في البداية يكتفى بعدها بصيغة الماضي miał." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة لجملة الشرط (لو كان لديك وقت، لساعدتَني — ty = مذكر):",
          promptTarget: "___ czas, pomógłbyś mi.",
          options: ["Gdybyś miał", "Gdybyś miałbyś", "Gdyby masz", "Jeżeli miałbyś"],
          answerIndex: 0,
          explanationAr: "أداة الشرط تأخذ byś فتصبح Gdybyś، والفعل بعدها في صيغة الماضي miał.",
        },
      ],
    },
    {
      id: "pl-b1-imperative-tryb-rozkazujacy",
      level: "B1",
      titleAr: "صيغة الأمر (Tryb rozkazujący) ودور الأسبكت التام في الطلبات",
      titleTarget: "Tryb rozkazujący (Proszę + / صيغ الأمر)",
      summaryAr: "كيف تصيغ الأمر لـ (أنتَ/نحن/أنتم)، ومتى تستخدم الأمر الناقص للنهي والتوجيه المستمر.",
      formulas: [
        { labelAr: "من صيغة (هم) في المضارع", pattern: "أزل النهاية -ą (-ają → -aj · -ią/-ą → جذر طري): czytaj! · mów! · pisz!" },
        { labelAr: "مع نحن / أنتم", pattern: "أضف -my / -cie لصيغة المفرد: czytajmy! / czytajcie!" },
        { labelAr: "مع Pan/Pani", pattern: "Niech Pan/Pani + مضارع الغائب (Niech pani wejdzie = تفضلي بالدخول)" },
      ],
      explanationAr: [
        "عندما تطلب فعلاً واحداً محدداً: Zrób to! (افعل ذلك — فعل تام)؛ لكن عند النهي بـ (Nie) نستخدم الفعل الناقص دائماً تقريباً: Nie rób tego! (لا تفعل هذا!) وليس Nie zrób.",
        "وفي الدعوة المهذبة العامة (من فضلك)، يكفي وضع Proszę + مصدر الفعل: Proszę usiąść (تفضل بالجلوس).",
      ],
      examples: [
        { target: "Otwórz okno i posprzątaj pokój, proszę.", ar: "افتح النافذة ورتّب الغرفة، من فضلك." },
        { target: "Nie martw się, wszystko będzie dobrze!", ar: "لا تقلق، كل شيء سيكون على ما يرام!" },
      ],
      mistakes: [
        { wrong: "Nie otwórz drzwi!", right: "Nie otwieraj drzwi!", whyAr: "النهي العادي بـ Nie يفضّل الأمر من الفعل الناقص (otwieraj) وليس التام." },
      ],
      quiz: [
        {
          promptAr: "ما صيغة الأمر التامة الصحيحة من napisać (يكتب رسالة وينهيها — هم: napiszą)؟",
          options: ["Napisz!", "Napiszaj!", "Pisz!", "Napisać!"],
          answerIndex: 0,
          explanationAr: "بحذف النهاية -ą من صيغة napiszą نحصل على الأمر التام Napisz!",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "pl-b2-passive-voice-zostac-byc",
      level: "B2",
      titleAr: "المبني للمجهول (Strona bierna): الفرق بين Być و Zostać واللاصق Się",
      titleTarget: "Strona bierna: być vs. zostać vs. się",
      summaryAr: "التمييز الدقيق بين وصف حالة قائمة (jest zamknięty) وحدوث فعل تحولي (został zamknięty).",
      formulas: [
        { labelAr: "العملية أو الحالة (فعل ناقص)", pattern: "być + اسم المفعول (-ny / -ty) → List jest pisany (الرسالة تُكتَب)" },
        { labelAr: "الحدث المنجز (فعل تام)", pattern: "zostać + اسم المفعول التام → Most został zbudowany (تم بناء الجسر)" },
        { labelAr: "المبني للمجهول بالضمير się", pattern: "Tutaj mówi się po polsku (هنا يُتحدَّث بالبولندية)" },
      ],
      explanationAr: [
        "استعمل zostać (في الماضي został/została/zostali أو المستقبل zostanie) مع اسم المفعول التام للإشارة إلى إجراء وقع وانتهى؛ بينما استعمل być (był/jest) إما مع فعل ناقص للعملية المستمرة أو لوصف الحالة النهائية الناتجة: Sklep jest już otwarty (المتجر مفتوح الآن).",
        "أما ذكر الفاعل الحقيقي في المبني للمجهول فيسبق بحرف الجر przez + حالة المفعول به Biernik: Książka została napisana przez znanego autora.",
      ],
      examples: [
        { target: "Lot został odwołany z powodu gęstej mgły.", ar: "تم إلغاء الرحلة الجوية بسبب الضباب الكثيف." },
        { target: "W tej kawiarni podaje się najlepszą szarlotkę.", ar: "في هذا المقهى تُقدَّم أفضل فطيرة تفاح." },
      ],
      mistakes: [
        { wrong: "Książka była napisana przez Mickiewicza w 1834 roku.", right: "Książka została napisana przez Mickiewicza w 1834 roku.", whyAr: "الحدث التاريخي المكتمل المنسوب لفاعل محدد يستعمل zostać (تم تأليفها) لا być." },
      ],
      quiz: [
        {
          promptAr: "اختر المساعد الصحيح لوصف حدث منجز بالماضي (تم قبول القرار أمس):",
          promptTarget: "Decyzja ___ podjęta wczoraj.",
          options: ["została", "była", "się", "jest"],
          answerIndex: 0,
          explanationAr: "الحدث المنجز في زمن محدد يتطلب zostać → została.",
        },
      ],
    },
    {
      id: "pl-b2-impersonal-no-to",
      level: "B2",
      titleAr: "الصيغة اللاشخصية في الماضي (-no / -to) والأخبار الصحفية",
      titleTarget: "Formy bezosobowe: -no, -to",
      summaryAr: "صيغة رشيقة شائعة في الأخبار والتاريخ تعادل (قيلَ، بُنيَ، كُتبَ) دون ذكر الفاعل ولا تصريف!",
      formulas: [
        { labelAr: "من اسم المفعول بإضافة -o", pattern: "zbudowany → zbudowano (بُنيَ) · zamknięty → zamknięto (أُغلقَ) · powiedzieć → powiedziano" },
        { labelAr: "المفعول به يبقى في Biernik", pattern: "Otwarto nowe muzeum (فُتح متحفٌ جديد — وليست حالة الرفع إذا وُضع في موقع مفعول!)" },
      ],
      explanationAr: [
        "تحلّ صيغة (-no / -to) محل المبني للمجهول عندما يكون الفاعل بشراً غير محدد أو غير مهم: W mieście zbudowano nowy park (بُنِيَت في المدينة حديقة جديدة).",
        "لاحظ أن المفعول به بعد صيغة -no/-to يظل في حالة المفعول به Biernik (أو Dopełniacz مع النفي) وليس في حالة الرفع! مثال: Kupiono nową kamerę.",
      ],
      examples: [
        { target: "Wczoraj ogłoszono wyniki konkursu literackiego.", ar: "أُعلِنت أمس نتائج المسابقة الأدبية." },
        { target: "Nie podjęto jeszcze ostatecznej decyzji.", ar: "لم يُتّخَذ قرارٌ نهائي بعد." },
      ],
      mistakes: [
        { wrong: "Otworzono nowa szkoła.", right: "Otwarto nową szkołę / Otworzono nową szkołę.", whyAr: "الاسم الذي وقع عليه الفعل مع -no/-to يأخذ حالة المفعول به Biernik (nową szkołę)." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال السليم في صيغة -no/-to: (عُثرَ على وثيقةٍ مهمةٍ):",
          promptTarget: "Znaleziono ___.",
          options: ["ważny dokument", "ważnego dokumentu", "ważnym dokumentem", "ważnemu dokumentowi"],
          answerIndex: 0,
          explanationAr: "dokument مذكر غير حيّ، فحالة المفعول به Biernik له تطابق صيغته الأساسية ważny dokument.",
        },
      ],
    },
    {
      id: "pl-b2-numerals-agreement",
      level: "B2",
      titleAr: "أحكام الأعداد المعقدة: 1 مقابل 2–4 مقابل 5 فأكثر مع Dopełniacz",
      titleTarget: "Składnia liczebników (1, 2–4, 5+)",
      summaryAr: "نظام فريد يغيّر حالة الاسم والفعل بناءً على الرقم: من 5 فما فوق يتغير المفعول إلى جمع المضاف إليه والفعل إلى المفرد المحايد!",
      formulas: [
        { labelAr: "2, 3, 4 (ومضاعفاتها: 22, 23, 24)", pattern: "الاسم: جمع الرفع (trzy książki) + فعل في صيغة الجمع" },
        { labelAr: "5 إلى 21 (وكذلك 25–31 إلخ)", pattern: "الاسم: جمع المضاف إليه Dopełniacz (pięć książek) + الفعل مفرد محايد في الماضي (pięć osób przyszło!)" },
      ],
      explanationAr: [
        "انتبه لهذه القاعدة البولندية الأصيلة: مع العدد 2–4 نقول Cztery studentki przyszły (4 طالبات حضرن — جمع). أما مع العدد 5+ فنقول Pięć studentek przyszło (5 طالبات حضرَ [محايد مفرد]!).",
        "كما أن للأشخاص الذكور (أو المجموعات المختلطة) صيغة عددية خاصة لـ 2–4 فصاعداً مثل dwaj / trzech / pięciu studentów (وتأخذ pięciu جمع المضاف إليه مع فعل محايد!).",
      ],
      examples: [
        { target: "W pokoju stoją trzy krzesła, ale na korytarzu stoi dziesięć krzeseł.", ar: "توجد في الغرفة ثلاثة كراسٍ، لكن في الممر تقف عشرة كراسٍ." },
        { target: "Na spotkanie przyszło dwudziestu pięciu pracowników.", ar: "حضر إلى الاجتماع خمسة وعشرون موظفاً." },
      ],
      mistakes: [
        { wrong: "Mam pięć koty / Pięć osób przyszli.", right: "Mam pięć kotów / Pięć osób przyszło.", whyAr: "من العدد 5 فأكثر يُجمع الاسم في Dopełniacz ويُصرّف الفعل في المفرد المحايد (-o)." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال الصحيح للجملة (سبعة طلاب ذكور أتمّوا المشروع — 7 = siedmiu):",
          promptTarget: "Siedmiu studentów ___ projekt.",
          options: ["skończyło", "skończyli", "skończyły", "skończył"],
          answerIndex: 0,
          explanationAr: "مع العدد 5+ (siedmiu studentów) في حالة الرفع التركيبي يأتي الفعل في صيغة المفرد المحايد (skończyło).",
        },
      ],
    },
    {
      id: "pl-b2-relative-clauses-ktory",
      level: "B2",
      titleAr: "الأسماء الموصولة Który وإعرابها وحروف الجر السابقة لها",
      titleTarget: "Zdania przydawkowe z zaimkiem 'który'",
      summaryAr: "تطابق który في الجنس والعدد مع الاسم الذي تصفه، بينما تأخذ حالتها الإعرابية من وظيفتها داخل الجملة التابعة!",
      formulas: [
        { labelAr: "القاعدة المزدوجة", pattern: "الجنس والعدد ← من الكلمة الموصوفة | الحالة الإعرابية (Przypadek) ← من الفعل داخل الصلة" },
        { labelAr: "الجمع المذكر الشخصي", pattern: "ludzie, którzy... (أشخاص الذين) vs. książki, które... (كتب التي)" },
      ],
      explanationAr: [
        "دائماً تسبق أداة الصلة الذي/التي في البولندية فاصلة (przecinek)! مثلاً: Znam kolegę, któremu pomogłeś (أعرف الزميل الذي ساعدتَه — الزميل مذكر مفرد، والفعل pomagać طلب Celownik فأصبحت któremu).",
        "ومع حروف الجر يسبق حرف الجر كلمة który: Miasto, w którym mieszkam (المدينة التي أسكن فيها — miasto محايد + w تطلب Miejscownik فتصبح w którym).",
      ],
      examples: [
        { target: "To jest kobieta, o której rozmawialiśmy wczoraj.", ar: "هذه هي المرأة التي تحدثنا عنها أمس." },
        { target: "Dokumenty, których szukasz, leżą na biurku.", ar: "الوثائق التي تبحث عنها موضوعة على المكتب. (szukać يطلب Dopełniacz)" },
      ],
      mistakes: [
        { wrong: "Książka, którą czytam ją jest ciekawa.", right: "Książka, którą czytam, jest ciekawa.", whyAr: "الضمير الموصول którą يغني عن تكرار ضمير العائد (ją)، ولا بد من فاصلتين قبل الصلة وبعدها." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة: (الأصدقاء الذين التقيتُ بهم — spotykać się z + Narzędnik، الأصدقاء = przyjaciele):",
          promptTarget: "Przyjaciele, z ___ się spotkałem...",
          options: ["którymi", "których", "którym", "którzy"],
          answerIndex: 0,
          explanationAr: "حرف الجر z (بمعنى مع) يطلب الحالة الآلية Narzędnik في الجمع: którymi.",
        },
      ],
    },
    {
      id: "pl-b2-reported-speech-tense",
      level: "B2",
      titleAr: "الكلام المنقول غير المباشر وقاعدة الحفاظ على الزمن الأصلي",
      titleTarget: "Mowa zależna i zgodność czasów",
      summaryAr: "خلافاً للإنجليزية، تحافظ البولندية في الكلام المنقول على الزمن الذي نطق به المتكلم الأصلي نفسه!",
      formulas: [
        { labelAr: "مضارع في الأصل", pattern: "Powiedział, że jest chory (قال إنه مريض [حالياً وقت كلامه])" },
        { labelAr: "مستقبل في الأصل", pattern: "Obiecała, że przyjdzie jutro (وعدت أنها ستأتي غداً)" },
        { labelAr: "طلب أو أمر منقول", pattern: "Poprosił, żebym / abyśmy + فعل ماضٍ (-ł/-ła)!" },
      ],
      explanationAr: [
        "إذا قال ماريك: (أنا متعب)، وتنقل كلامه بعد ساعة أو سنة، تقول: Marek powiedział, że jest zmęczony (لا تحوّل jest إلى był كما في الإنجليزية، إلا إذا تغير المعنى إلى حدث سابق لقوله).",
        "أما نقل الأوامر والرجاء (قال لي أن أفعل كذا) فيستعمل أداة الربط żeby (متبوعة بضمير الشخص) والفعل بصيغة الماضي (-ł): Lekarz powiedział, żebym dużo odpoczywał.",
      ],
      examples: [
        { target: "Zapytała mnie, czy rozumiem treść tego artykułu.", ar: "سألتني عمّا إذا كنتُ أفهم مضمون هذا المقال." },
        { target: "Szef poprosił, żebyśmy wysłali raport przed piątkiem.", ar: "طلب المدير أن نرسل التقرير قبل يوم الجمعة." },
      ],
      mistakes: [
        { wrong: "Lekarz powiedział, żeby biorę ten lek.", right: "Lekarz powiedział, żebym brał / żebym brała ten lek.", whyAr: "بعد żeby (و aby) في الكلام المنقول يأتي الفعل في صيغة الماضي (-ł/-ła) وتلصق علامة الشخص بـ żeby." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال الصحيح لنقل طلب (طلب مني أن أفتح النافذة — أنا مذكر):",
          promptTarget: "Poprosił mnie, ___ okno.",
          options: ["żebym otworzył", "żeby otwieram", "że otworzę", "abym otworzyć"],
          answerIndex: 0,
          explanationAr: "نقل الطلب يستخدم żebym + صيغة الماضي -ł للفاعل الفردي المذكر.",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "pl-c1-virile-plural-męskoosobowy",
      level: "C1",
      titleAr: "دقائق الجمع المذكر الشخصي (Rodzaj męskoosobowy) وتليين الصوامت",
      titleTarget: "Rodzaj męskoosobowy i niemęskoosobowy",
      summaryAr: "إتقان النظام الصوتي العالي الذي يميّز جمع الذكور العقلاء عن بقية الجموع في الرفع والمفعول والصفة.",
      formulas: [
        { labelAr: "التليينات في الجمع الشخصي (-i / -y)", pattern: "k → cy (Polak → Polacy) · r → rzy (dobry → dobrzy) · t → ci (student → studenci)" },
        { labelAr: "التحول الصوتي الصارم", pattern: "ch → si (cichy → cisi) · g → dzy (drogi → drodzy) · ł → li (mały → mali)" },
        { labelAr: "نهايات الأسماء المهنية", pattern: "-owie (panowie, profesorowie) · -e (nauczyciele) · -y (aktorzy)" },
      ],
      explanationAr: [
        "يكفي وجود رجل واحد وسط ألف امرأة ليتحول الجمع النحوي بأكمله إلى Męskoosobowy في الصفات والأفعال والضمائر (ci dobrzy studenci przyszli).",
        "وفي حالة المفعول به (Biernik)، يتطابق جمع الذكور العقلاء مع المضاف إليه (Dopełniacz): Widzę dobrych studentów، بخلاف جمع النساء والأشياء الذي يتطابق مع الرفع: Widzę dobre książki.",
      ],
      table: {
        titleAr: "أشهر تبدّلات الحروف الصامتة في صفات الجمع المذكر الشخصي",
        headers: ["الحرف الأخير للصفة", "مفرد مذكر", "جمع شخصي مذكر (Męskoosobowy)"],
        rows: [
          ["-r", "dobry (جيد)", "dobrzy"],
          ["-k / -g", "wysoki / drogi", "wysocy / drodzy"],
          ["-ł / -st", "miły / prosty", "mili / prości"],
          ["-ch / -sz / -ż", "cichy / starszy / duży", "cisi / starsi / duzi"],
        ],
      },
      examples: [
        { target: "Nasi nowi sąsiedzi okazali się niezwykle pomocni.", ar: "تبيّن أن جيراننا الجدد متعاونون على نحوٍ استثنائي." },
        { target: "Znam wielu wybitnych polskich lekarzy i profesorów.", ar: "أعرف العديد من الأطباء والأساتذة البولنديين المرموقين." },
      ],
      mistakes: [
        { wrong: "Te młode lekarze są bardzo dobrzy.", right: "Ci młodzi lekarze są bardzo dobrzy.", whyAr: "يجب تطابق اسم الإشارة (ci) والصفة (młodzi) والخبر (dobrzy) في الجمع الشخصي المذكر." },
      ],
      quiz: [
        {
          promptAr: "ما صيغة الجمع الشخصي المذكر الصحيحة للوصف (ci + młody + Polak)?",
          options: ["ci młodzi Polacy", "te młode Polaki", "ci młode Polacy", "te młodzi Polaków"],
          answerIndex: 0,
          explanationAr: "تتغير d → dzi في młody، وتتحول k → cy في Polak، مع اسم الإشارة ci.",
        },
      ],
    },
    {
      id: "pl-c1-participles-imieslowy",
      level: "C1",
      titleAr: "أسماء الفاعل والمفعول والحال (Imiesłowy przymiotnikowe i przysłówkowe)",
      titleTarget: "Imiesłowy: -ący, -ąc, -wszy / -łszy",
      summaryAr: "دمج جملتين باختصار أنيق في النصوص الأكاديمية والأدبية مع اشتراط وحدة الفاعل في الحال الفعلي.",
      formulas: [
        { labelAr: "اسم الفاعل (-ący)", pattern: "czytać → czytający (القارئُ / الذي يقرأ — يعرب كالصفة)" },
        { labelAr: "حال التزامن (-ąc)", pattern: "مضارع (هم) بدون -ą + -ąc: czytając gazetę (بينما كان يقرأ الجريدة)" },
        { labelAr: "حال السبق التام (-wszy / -łszy)", pattern: "ماضٍ تام + -wszy/-łszy: przeczytawszy list (بعد أن أتمّ قراءة الرسالة)" },
      ],
      explanationAr: [
        "الشرط الحديدي لحال التزامن (-ąc) وحال السبق (-wszy/-łszy): يجب أن يكون الفاعل في الجملة الحالية والجملة الرئيسية واحداً بعينه!",
        "تُكتب (-wszy) بعد حروف العلة (zrobiwszy, wróciwszy) و (-łszy) بعد السواكن (wszedłszy, zjadłszy)، وهي لا تتصرف ولا تتغير حسب الجنس أو العدد.",
      ],
      examples: [
        { target: "Wychodząc z domu, zapomniałem zamknąć okna na piętrze.", ar: "أثناء خروجي من المنزل، نسيتُ إغلاق نوافذ الطابق العلوي." },
        { target: "Ukończywszy studia medyczne, wyjechała na staż za granicę.", ar: "بعد أن أتمّت دراستها الطبية، سافرت للتدريب في الخارج." },
      ],
      mistakes: [
        { wrong: "Idąc ulicą, spadł deszcz. (فاعل idąc هو أنا، وفاعل spadł هو المطر!)", right: "Kiedy szedłem ulicą, zaczął padać deszcz.", whyAr: "انعدام وحدة الفاعل يُبطل استعمال Imiesłów przysłówkowy ويعدّ لحناً نحوياً صارخاً." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تحترم شرط وحدة الفاعل مع صيغة (-ąc)؟",
          options: ["Siedząc w pociągu, słuchałem muzyki.", "Siedząc w pociągu, zadzwonił telefon.", "Siedząc w kawiarni, czas minął szybko.", "Idąc do sklepu, spadł śnieg."],
          answerIndex: 0,
          explanationAr: "في الجملة الأولى الفاعل في الشطرين هو المتكلم نفسه (أنا الذي أجلس وأنا الذي أسمع).",
        },
      ],
    },
    {
      id: "pl-c1-verbal-nouns-odslowne",
      level: "C1",
      titleAr: "المصادر الاسمية من الأفعال (Rzeczowniki odczasownikowe -nie / -cie)",
      titleTarget: "Rzeczownik odczasownikowy (-nie, -cie)",
      summaryAr: "صياغة الأسماء المجردة المحايدة من أي فعل مع احتفاظها بالتمييز الدلالي بين التام والناقص!",
      formulas: [
        { labelAr: "القالب العام", pattern: "من اسم المفعول: czytany → czytanie (القراءة) · pisany → pisanie · bity → bicie" },
        { labelAr: "حالة الاسم التابع للمصدر", pattern: "يتحول المفعول به إلى Dopełniacz: czytać książkę ← czytanie książki" },
      ],
      explanationAr: [
        "رغم أنه اسم محايد يُعرب في الحالات السبع كأي اسم عادي، فإنه يحتفظ بـ się إذا كان الفعل انعكاسياً (uczenie się języków = تعلّم اللغات)، كما يحتفظ بفرق الأسبكت بين الناقص (pisanie = عملية الكتابة) والتام (napisanie = إنجاز الكتابة).",
        "ومع النفي تلتصق (nie) مباشرة بالمصدر: niepalenie (عدم التدخين)، nieprzeczytanie (عدم إتمام القراءة).",
      ],
      examples: [
        { target: "Zrozumienie gramatyki wymaga systematycznego ćwiczenia.", ar: "يتطلب فهمُ القواعدِ التدرُّبَ المنتظم." },
        { target: "Dziękujemy za szybkie rozpatrzenie naszego wniosku.", ar: "نشكركم على النظر السريع في طلبنا." },
      ],
      mistakes: [
        { wrong: "Czytanie książkę jest ważne.", right: "Czytanie książki jest ważne.", whyAr: "المصدر الاسمي يتبع مفعوله في حالة المضاف إليه (Dopełniacz) لا المفعول به." },
      ],
      quiz: [
        {
          promptAr: "ما المصدر الاسمي السليم المشتق من الفعل التام wypić (شربَ بالكامل)؟",
          options: ["wypicie", "wypijanie", "wypićnie", "wypienie"],
          answerIndex: 0,
          explanationAr: "الأفعال الجذرية القصيرة مثل pić / myć تأخذ اللاحقة -cie → wypicie.",
        },
      ],
    },
    {
      id: "pl-c1-prepositions-complex-cases",
      level: "C1",
      titleAr: "حروف الجر ذات الحالتين الإعرابيتين وحروف الجر الرسمية (Wobec, Wskutek, Dzięki)",
      titleTarget: "Przyimki dwukierunkowe i złożone",
      summaryAr: "التحكم الكامل في حروف الجر التي يتغير إعراب ما بعدها بين الحركة والمكان (na, w, pod, nad, przed, za, między).",
      formulas: [
        { labelAr: "حركة واتجاه (Dokąd? إلامَ؟)", pattern: "Biernik: kładę na stół · idę pod drzewo · wyjeżdżam za granicę" },
        { labelAr: "ثبات وموقع (Gdzie? أين؟)", pattern: "Miejscownik (w/na) أو Narzędnik (pod/nad/przed/za/między)" },
        { labelAr: "حروف رسمية", pattern: "dzięki (+ Celownik) · wbrew (+ Celownik) · mimo / pomimo / wskutek (+ Dopełniacz)" },
      ],
      explanationAr: [
        "انتبه للانقسام البولندي الأنيق: حرفا الجر (w, na) يتأرجحان بين Biernik و Miejscownik؛ أما مجموعة (pod, nad, przed, za, między) فتتأرجح بين Biernik (حركة) و Narzędnik (سكون)! مثال: Kot wszedł pod stół (حركة) مقابل Kot śpi pod stołem (ثبات).",
        "وفي الأسلوب الرسمي، تُحفظ حروف مثل dzięki (بفضل + Celownik إيجابي) مقابل z powodu (بسبب + Dopełniacz لسبب محايد أو سلبي غالباً).",
      ],
      examples: [
        { target: "Mimo ogromnego zmęczenia ukończył bieg w znakomitym czasie.", ar: "على الرغم من الإرهاق الشديد، أنهى السباق في وقت رائع." },
        { target: "Położyłem teczkę za szafą, a potem przeniosłem ją na biurko.", ar: "وضعتُ الحقيبة خلف الخزانة (حيث كانت/استقرت)، ثم نقلتُها إلى سطح المكتب." },
      ],
      mistakes: [
        { wrong: "Dzięki złej pogodzie odwołano koncert.", right: "Z powodu złej pogody odwołano koncert.", whyAr: "كلمة dzięki تُستعمل للنتائج الإيجابية المحمودة فقط، وتأخذ Celownik لا Dopełniacz." },
      ],
      quiz: [
        {
          promptAr: "اختر الإعراب السليم لـ (التصرف على خلاف المنطق — wbrew يأخذ Celownik، القاعدة/المنطق = logika):",
          promptTarget: "Postąpił wbrew ___.",
          options: ["logice", "logiki", "logikę", "logiką"],
          answerIndex: 0,
          explanationAr: "حرف الجر wbrew (على خلاف) يطلب Celownik، وفي المؤنث تتحول -ka إلى -ce: logice.",
        },
      ],
    },
    {
      id: "pl-c1-emphatic-particles-przeciez-dopiero",
      level: "C1",
      titleAr: "أدوات الحجاج والتأكيد الدقيق: Przecież, Właśnie, Dopiero, Zaledwie, Bynajmniej",
      titleTarget: "Partykuły dyskursywne i argumentacyjne",
      summaryAr: "تمكين المتكلم من ضبط نبرة الإقناع والاعتراض والمفاجأة الزمنية دون تطويل.",
      formulas: [
        { labelAr: "Przecież", pattern: "ولكن يا أخي / كما تعلم جيداً أصلاً (استنكار حقيقة واضحة)" },
        { labelAr: "Dopiero vs. Już", pattern: "dopiero (تأخر عن المتوقع: فقط الآن!) · zaledwie (بالكاد / لا يتجاوز)" },
        { labelAr: "Bynajmniej", pattern: "ليس البتة / على الإطلاق (لا بد من اقترانها بنفي nie!)" },
      ],
      explanationAr: [
        "الفرق الزمني الدقيق بين (już o ósmej = مبكراً منذ الثامنة!) و (dopiero o ósmej = لم يصل إلا عند الثامنة، متأخراً!).",
        "خطأ شائع حتى لدى البولنديين الخلط في استعمال Bynajmniej كبديل لـ (بالطبع)؛ فالصواب أنها أداة نفي وتوكيد سلبي تعني (بتاتاً)، ولا بد أن يصحبها نفي صريح: Bynajmniej nie twierdzę, że...",
      ],
      examples: [
        { target: "Przecież mówiłem ci wczoraj, że pociąg odjeżdża z trzeciego peronu!", ar: "ولكنني أخبرتك أمس بالفعل أن القطار ينطلق من الرصيف الثالث!" },
        { target: "Dopiero po latach zrozumiałem, jak mądre były jej słowa.", ar: "فقط بعد مرور سنوات (متأخراً) أدركتُ مدى حكمة كلامها." },
      ],
      mistakes: [
        { wrong: "Czy podoba ci się film? — Bynajmniej! (بمعنى: نعم بالتأكيد)", right: "Bynajmniej, wcale mi się nie podoba! / Oczywiście, że tak!", whyAr: "كلمة bynajmniej تعني النفي القاطع (ليس أبداً) وليس التوكيد الإيجابي." },
      ],
      quiz: [
        {
          promptAr: "أي أداة تبرز أن المبلغ أقل مما يظنه المستمع (يقتصر على 50 زلوتي فقط)?",
          promptTarget: "Kosztuje to ___ pięćdziesiąt złotych.",
          options: ["zaledwie", "przecież", "bynajmniej", "akurat"],
          answerIndex: 0,
          explanationAr: "zaledwie تعني (بالكاد / لا يتعدى) لتقليل الكمية أو الزمن.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "pl-c2-vocative-wolacz-register",
      level: "C2",
      titleAr: "الحالة السابعة: النداء (Wołacz) والتمييز الأسلوبي في الأسماء والألقاب",
      titleTarget: "Wołacz i niuanse stylu oficjalnego",
      summaryAr: "إحياء الحالة السابعة المهملة في الكتب المختصرة؛ فهي واجبة تماماً مع الألقاب والأدب والتودد بالأسماء المصغّرة.",
      formulas: [
        { labelAr: "الأسماء المذكرة", pattern: "Panie dyrektorze! · Drogi przyjacielu! · Tomku! (التصغير يأخذ -u)" },
        { labelAr: "الأسماء المؤنثة", pattern: "-a → -o (Mamo! Anno!) · الأسماء المدلّلة بـ -sia/-nia/-la → -u (Kasiu! Basiu!)" },
        { labelAr: "المضاف في الخطابات", pattern: "Szanowna Pani Profesor! (اللقب العلمي يظل في الرفع غالباً مع لقب السيدة)" },
      ],
      explanationAr: [
        "رغم تساهل المحكية أحياناً باستعمال الرفع مع أسماء العلم الصريحة (Ania!)، فإن التخاطب بالصفة أو اللقب أو الاسم المصغّر بالرفع يُعد فجاً جداً: يجب القول Cześć Kasiu! أو Szanowny Panie Doktorze!",
        "تؤدي حالة النداء دوراً عاطفياً عميقاً في البولندية (Droga Ojczyzno!) وفي التحيات الرسمية البليغة.",
      ],
      examples: [
        { target: "Szanowny Panie Profesorze, dziękujemy za inspirujący wykład.", ar: "حضرة الأستاذ الدكتور المحترم، نشكركم على المحاضرة الملهمة." },
        { target: "Kasiu, czy mogłabyś podać mi ten segregator?", ar: "يا كاشا، هل يمكنكِ مناولتي هذا الملف؟" },
      ],
      mistakes: [
        { wrong: "Dzień dobry, Pani Doktorze! (تذكير لقب مخاطبة أنثى)", right: "Dzień dobry, Pani Doktor!", whyAr: "الألقاب المهنية للمرأة في البولندية (doktor, profesor, dyrektor) لا تتغير في النداء وتظل في صيغتها المرفوعة!" },
      ],
      quiz: [
        {
          promptAr: "اختر صيغة النداء الصحيحة عند مناداة أستاذ جامعي ذكر (pan profesor):",
          options: ["Panie Profesorze!", "Pan Profesor!", "Panu Profesorowi!", "Panie Profesoru!"],
          answerIndex: 0,
          explanationAr: "Pan يتغير إلى Panie، و profesor (المذكر غير المنتهي بـ k/g) يأخذ -e مع تليين r → rze.",
        },
      ],
    },
    {
      id: "pl-c2-diminutives-augmentatives",
      level: "C2",
      titleAr: "توليد صيغ التصغير والتفخيم العاطفية (Zdrobnienia i Zgrubienia)",
      titleTarget: "Słowotwórstwo ekspresywne: zdrobnienia i zgrubienia",
      summaryAr: "القدرة العالية على تغيير الظل النفسي للأسماء والصفات والظروف بلواحق التصغير (الحب/التهوين) والتكبير (السخرية/الضخامة).",
      formulas: [
        { labelAr: "تصغير الأسماء", pattern: "-ek / -ik / -ka / -ko (kot → kotek → koteczek · kawa → kawka · okno → okienko)" },
        { labelAr: "تصغير الصفات والظروف", pattern: "malutki / maleńki (صغنون) · cichutko (بهمس لطيف) · szybciutko (بسرعة خفيفة)" },
        { labelAr: "التكبير / التضخيم (Zgrubienia)", pattern: "psisko (كلب ضخم/شرس) · kocisko · babsko (تهكمي)" },
      ],
      explanationAr: [
        "لا يقتصر التصغير في البولندية على الحجم الفيزيائي، بل يعبّر عن المودة أو طلب خدمة بلطف شديد: Zaparzyć ci herbatkę? (أأعدُّ لك كوباً لطيفاً من الشاي؟).",
        "أحياناً يبتعد معنى التصغير ليصبح كلمة مستقلة تماماً مثل: zamek (قلعة/قفل) ← zameczek، أو ręka (يد) ← rączka (مقبض/يد صغيرة)، أو chleb (خبز) ← chlebek.",
      ],
      examples: [
        { target: "Poczekaj chwileczkę, zaraz przyjdę i napijemy się kawusi.", ar: "انتظر لحظةً قصيرة جداً، سآتي حالاً ونحتسي قهوةً لذيذة." },
        { target: "Z tego małego pieska wyrosło ogromne psisko.", ar: "من هذا الجرو الصغير نشأ كلبٌ ضخم مهيب." },
      ],
      mistakes: [
        { wrong: "إفراط الكاتب في التصغيرات داخل عقد قانوني أو مقال علمي.", right: "حصر التصغيرات في السياق الحميمي والأدبي واليومي.", whyAr: "الوعي السياقي C2 يحظر التصغيرات الانفعالية في الوثائق الرسمية." },
      ],
      quiz: [
        {
          promptAr: "أي كلمة تمثل صيغة (التفخيم/التضخيم - Zgrubienie) لكلمة dom (بيت)؟",
          options: ["domisko", "domek", "domeczek", "domowy"],
          answerIndex: 0,
          explanationAr: "اللاحقة -isko تشتق صيغ التكبير أو التضخيم الانفعالي للأسماء.",
        },
      ],
    },
    {
      id: "pl-c2-genitive-u-vs-a-masculine",
      level: "C2",
      titleAr: "لغز المذكر غير الحيّ في Dopełniacz: متى نختار (-a) ومتى (-u)؟",
      titleTarget: "Końcówki dopełniacza -a vs. -u w rodzaju męskim nieżywotnym",
      summaryAr: "رغم وجود حالات سماعية، هناك خريطة دلالية واضحة تحكم اختيار (-a) أو (-u) في الأسماء المذكرة الجامدة.",
      formulas: [
        { labelAr: "تأخذ (-a) غالباً", pattern: "الأشياء الملموسة المعدودة وأجزاء الجسم والأدوات والشهور وأيام الأسبوع: noża, stołu (شاذ!), poniedziałku (شاذ!), palca, banana" },
        { labelAr: "تأخذ (-u) غالباً", pattern: "المفاهيم المجردة والمواد غير المعدودة والأماكن والسوائل والأيام: czasu, cukru, miodu, hotelu, wiatru, wtorku" },
      ],
      explanationAr: [
        "المثير للإعجاب أن تغيير النهاية يفرّق أحياناً بين معنيين للكلمة الواحدة! مثال شهير: zamek بمعنى القصر/القلعة ← zamku، أما zamek بمعنى السحّاب/القفل ← zamka!",
        "وبالمثل كلمة świat (العالم) ← świata، و wieczór ← wieczoru (أو wieczora عند التحية: dobrego wieczoru vs. do późnego wieczora).",
      ],
      examples: [
        { target: "Z powodu silnego wiatru nie widać końca tego lasu.", ar: "بسبب الريح الشديدة لا يُرى آخر هذه الغابة." },
        { target: "W podziemiach zamku znaleziono klucz do starego zamka.", ar: "في أقبية القلعة (zamku) عُثر على مفتاح القفل (zamka) القديم." },
      ],
      mistakes: [
        { wrong: "Nie mam czasa / Piję herbatę bez cukra.", right: "Nie mam czasu / Piję herbatę bez cukru.", whyAr: "الزمن (czas) والمواد السائبة مثل السكر (cukier) تأخذ حتماً النهاية -u." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تلتزم بالاختيار الصوتي الدلالي السليم في Dopełniacz؟",
          options: ["Szukam uniwersytetu i dobrego słownika.", "Szukam uniwersyteta i dobrego słowniku.", "Nie lubię zimnego deszczu i śniega.", "Brakuje mi powietrza i snu, a także stola."],
          answerIndex: 0,
          explanationAr: "المؤسسات (uniwersytet → -u) والأدوات المعدودة الملموسة (słownik → -a) تطابق القاعدة المعيارية.",
        },
      ],
    },
    {
      id: "pl-c2-iterative-verbs-modality",
      level: "C2",
      titleAr: "الأفعال التردّدية المعتادة (-ywać/-awać) والتعبيرات الحصرية بالـ się",
      titleTarget: "Czasowniki wielokrotne i konstrukcje modalne",
      summaryAr: "التعبير الدقيق عن العادة المتكررة في الماضي (كان يعتاد أن...) وعن الجهد العاطفي بضمير się.",
      formulas: [
        { labelAr: "الأفعال الترددية (معتاد)", pattern: "być → bywać (يتردد) · czytać → czytywać · pisać → pisywać · mówić → mawiać" },
        { labelAr: "تعبير الرغبة اللاإرادية", pattern: "celownik + się + فعل مفرد محايد: Nie chce mi się pracować (لا مزاج لي للعمل)" },
      ],
      explanationAr: [
        "الأفعال الترددية مثل (mawiać = دأب على القول) و (widywać = اعتاد أن يلتقي بـ) تختصر في كلمة واحدة عبارة (used to) الإنجليزية: Często bywałem w teatrze (كثيراً ما كنت أتردد على المسرح).",
        "وفي التعبير عن الحالة المزاجية أو الفسيولوجية اللاإرادية، تتركب الجملة من Celownik + się + الفعل في المحايد المفرد: Dobrze mi się tu śpi (ينام لي جيداً هنا = نومي مريح هنا).",
      ],
      examples: [
        { target: "Mój dziadek mawiał, że cierpliwość zawsze popłaca.", ar: "كان جدي يردّد دائماً أن الصبر يؤتي ثماره في النهاية." },
        { target: "Po tak ciężkim dniu naprawdę nie chce mi się nigdzie wychodzić.", ar: "بعد يوم شاق كهذا لا أجد في نفسي أي رغبة في الخروج إلى أي مكان." },
      ],
      mistakes: [
        { wrong: "Dobrze śpię mi się w tym pokoju.", right: "Dobrze mi się śpi w tym pokoju.", whyAr: "الفاعل المنطقي في هذه البنية يأخذ حالة Celownik (mi)، والفعل يظل جامداً في صيغة الغائب المفرد (śpi)." },
      ],
      quiz: [
        {
          promptAr: "كيف تعبّر بصياغة طبيعية عن (كم هو رائع أن يكتب المرء بهذا القلم! — pisze się):",
          promptTarget: "Jak dobrze ___ tym piórem!",
          options: ["pisze mi się", "piszę się", "piszę mnie", "pisany mi się"],
          answerIndex: 0,
          explanationAr: "البنية اللاشخصية الانفعالية تضع الفعل في الغائب المفرد (pisze się) والمجرب في Celownik (mi).",
        },
      ],
    },
    {
      id: "pl-c2-rhetorical-cohesion-connectors",
      level: "C2",
      titleAr: "البلاغة الأكاديمية والربط المنطقي العالي: Tym niemniej, Bądź co bądź, Co więcej",
      titleTarget: "Spójność tekstu i frazeologia wysokiego rejestru",
      summaryAr: "أدوات الانتقال الفكري الرصينة التي تحوّل النص البولندي إلى قطعة مقال أدبي أو أكاديمي رفيع.",
      formulas: [
        { labelAr: "الاستدراك المهيب", pattern: "tym niemniej / niemniej jednak (ومع ذلك كله) · bądź co bądź (مهما يكن من أمر)" },
        { labelAr: "التصعيد الحجاجي", pattern: "co więcej (والأدهى/الأكثر من ذلك) · co gorsza (والأسوأ من ذلك) · skądinąd (من جهة أخرى معروفة)" },
        { labelAr: "التشبيه الفرضي", pattern: "jak gdyby / jakby + ماضٍ (كأنّه كان...)" },
      ],
      explanationAr: [
        "في الكتابة الرفيعة تُستعمل الروابط التمهيدية الدقيقة لتنويع الإيقاع وتفادي تكرار (ale) و (też)؛ ومن الضروري التمييز بين (ponadto = علاوةً على ذلك) و (zresztą = وبالمناسبة / على أية حال، لتدعيم الحجة بمعلومة إضافية).",
        "كما تبرز التراكيب الإدراجية التي تنسب الرأي بدقة مثل: zdaniem ekspertów (في رأي الخبراء — بلا według، أو w opinii... — مع ملاحظة خطأ (moim zdaniem = صحيح، لكن nie według mojego zdania!).",
      ],
      examples: [
        { target: "Argumenty te brzmią przekonująco, niemniej jednak wymagają weryfikacji.", ar: "تبدو هذه الحجج مقنعة، ومع ذلك كله فإنها تتطلب التحقق منها." },
        { target: "Bądź co bądź, była to decyzja niezwykle odważna, a co więcej — skuteczna.", ar: "مهما يكن من أمر، فقد كان ذلك قراراً شجاعاً للغاية، والأكثر من ذلك: فعالاً." },
      ],
      mistakes: [
        { wrong: "Według mojego zdania to błąd.", right: "Moim zdaniem / Według mnie to błąd.", whyAr: "عبارة moim zdaniem تأتي وحدها في Narzędnik ولا يسبقها حرف الجر według أبداً." },
      ],
      quiz: [
        {
          promptAr: "اختر التركيب الفصيح الوحيد السليم لمعنى (في رأيي الشخصي):",
          options: ["Moim zdaniem", "Według mojego zdania", "W moim zdaniu", "Dla mojego zdania"],
          answerIndex: 0,
          explanationAr: "التعبير الاصطلاحي المعياري هو Moim zdaniem (بحالة Narzędnik مباشرة) أو Według mnie.",
        },
      ],
    },
  ],
};
