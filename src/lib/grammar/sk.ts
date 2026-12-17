import type { LanguageGrammarCurriculum } from "./types";

export const SK_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "sk",
  nameAr: "السلوفاكية",
  nativeName: "Slovenčina",
  flag: "🇸🇰",
  dir: "ltr",
  overviewAr:
    "منهج قواعد السلوفاكية (Slovenčina) الكامل من A1 إلى C2: نظام الأجناس الثلاثة وتمييز المذكر الحي في المفرد والجمع، الحالات الإعرابية الست الحية (Nominatív, Genitív, Datív, Akuzatív, Lokál, Inštrumentál)، القانون الإيقاعي السلوفاكي المميز (Rytmický zákon — منع توالي مقطعين طويلين)، تصريف الحاضر بإسقاط الضمير، صيغ الماضي والشرط (by som)، الهيئة التامة وغير التامة (Vid)، وقاعدة الموضع الثاني للواصق (sa, si, som, by).",
  rules: [
    // ==================== A1 ====================
    {
      id: "sk-a1-genders-and-demonstratives",
      level: "A1",
      titleAr: "الأجناس النحوية الثلاثة (ten / tá / to) وتمييز المذكر الحي عن الجماد",
      titleTarget: "Rod podstatných mien a ukazovacie zámená",
      summaryAr: "لا توجد أدوات تعريف في السلوفاكية؛ يحدد آخر الاسم جنسه (مذكر بساكن، مؤنث بـ -a، محايد بـ -o/-e/-ie)، مع تفرقة حاسمة للمذكر الحي في النصب والجمع.",
      formulas: [
        { labelAr: "المذكر الحي ↔ الجماد", pattern: "ten dobrý učiteľ (حي) · ten nový stôl / dom (جماد)" },
        { labelAr: "المؤنث والمحايد (لاحظ مد tá و toto!)", pattern: "tá dobrá kniha (مؤنث) · to nové auto / more / vysvedčenie (محايد)" },
      ],
      explanationAr: [
        "رغم التشابه الكبير مع التشيكية، لاحظ أول فارق جميل: اسم الإشارة المؤنث المرفوع في السلوفاكية طويل الصائت (tá kniha = ذلك/ذاك الكتاب — لا ta القصيرة!)، والجمع لكل الأجناس غير الحي هو (tie) بينما للمذكر الحي (tí): tí dobrí študenti ↔ tie dobré knihy.",
        "الصفات تتطابق فوراً مع الاسم: pekný dom (بيت جميل)، pekná záhrada (حديقة جميلة)، pekné mesto (مدينة جميلة).",
      ],
      table: {
        titleAr: "الأجناس والصفات في الرفع المفرد",
        headers: ["الجنس", "الإشارة", "الصفة (nový)", "مثال"],
        rows: [
          ["مذكر حي", "ten", "nový", "ten nový kolega"],
          ["مذكر جماد", "ten", "nový", "ten nový telefón"],
          ["مؤنث", "tá", "nová", "tá nová škola"],
          ["محايد", "to", "nové", "to nové slovo"],
        ],
      },
      examples: [
        { target: "Bratislava je pekné a pokojné mesto pri Dunaji.", ar: "براتيسلافا مدينة جميلة وهادئة على نهر الدانوب (mesto محايد ← pekné)." },
        { target: "Táto káva je veľmi dobrá, ale ten čaj je studený.", ar: "هذه القهوة لذيذة جداً، لكن ذلك الشاي بارد." },
      ],
      mistakes: [
        { wrong: "Ta nová kniha (إهمال المد في السلوفاكية).", right: "Tá nová kniha.", whyAr: "اسم الإشارة المؤنث المفرد المرفوع في السلوفاكية يكتب بطول الصائت: tá." },
      ],
      quiz: [
        {
          promptAr: "اختر التطابق الصحيح لعبارة (تلك المدينةُ الكبيرةُ — mesto محايد، veľký كبير):",
          options: ["to veľké mesto", "tá veľká mesto", "ten veľký mesto", "tá veľké mesto"],
          answerIndex: 0,
          explanationAr: "الاسم mesto محايد، فيأخذ الإشارة to والصفة المنتهية بـ -é: veľké.",
        },
      ],
    },
    {
      id: "sk-a1-present-byť-and-verbs-som-si-je",
      level: "A1",
      titleAr: "فعل الكينونة (byť) وتصريف الحاضر والنفي الموحد بـ (ne-)",
      titleTarget: "Sloveso «byť» a časovanie v prítomnom čase",
      summaryAr: "الفعل السلوفاكي للمتكلم والمخاطب ينتهي دوماً بـ (-m, -š, -me, -te)، ويسقط الضمير (ja, ty, my, vy)، بينما ينقلب (je) في النفي إلى (nie je)!",
      formulas: [
        { labelAr: "فعل být (أحفظه كالماء!)", pattern: "som (أنا) · si (أنت) · je (هو/هي) · sme (نحن) · ste (أنتم/حضرتك) · sú (هم)" },
        { labelAr: "النفي (فارقة سلوفاكية عن التشيكية!)", pattern: "nie som · nie si · nie je · nie sme · nie ste · nie sú (كلمة nie منفصلة مع být فقط!)" },
        { labelAr: "الأفعال الأخرى (البادئة ne- متصلة)", pattern: "robím → nerobím · rozumiem → nerozumiem · mám → nemám" },
      ],
      explanationAr: [
        "نقطة مقارنة ذهبية بين السلوفاكية والتشيكية: مع فعل الكينونة (byť)، تنفي السلوفاكية بكلمة (nie) *منفصلة* قبل الفعل: Nie som doma (لست في البيت)، To nie je pravda (هذا غير صحيح)! بينما في كل الأفعال الأخرى تلتصق (ne-) بأول الفعل: Nehovorím po nemecky (لا أتحدث الألمانية).",
        "لاحظ أيضاً أن فعل الكينونة مع (أنا) هو (som) دون حرف j، والمحاضر في الحاضر تأخذ جميعها (-m) مثل robím, bývam, píšem, pracujem, chcem (وليس *chci مثل التشيكية!).",
      ],
      examples: [
        { target: "Volám sa Adam, som študent a bývam v Košiciach.", ar: "اسمي آدم، أنا طالب وأسكن في كوشيتسه." },
        { target: "Prepáčte, dnes nie som v kancelárii a nemám pri sebe notebook.", ar: "عذراً، لستُ اليوم في المكتب (nie som منفصلة!) وليس معي حاسوبي المحمول (nemám متصلة!)." },
      ],
      mistakes: [
        { wrong: "Nesom doma / To neje dobré.", right: "Nie som doma / To nie je dobré.", whyAr: "ينفى الفعل byť في الحاضر بـ nie المنفصلة دائماً." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول بالسلوفاكية: (أختي ليست هنا الآن)؟",
          options: ["Moja sestra tu teraz nie je.", "Moja sestra tu teraz není.", "Moja sestra tu teraz neje.", "Moja sestra teraz nie som tu."],
          answerIndex: 0,
          explanationAr: "النفي الصحيح لـ je في السلوفاكية هو nie je (بعكس التشيكية není).",
        },
      ],
    },
    {
      id: "sk-a1-rhythmic-law-rytmicky-zakon",
      level: "A1",
      titleAr: "القانون الإيقاعي السلوفاكي (Rytmický zákon): سرُّ إملاء السلوفاكية ونطقها!",
      titleTarget: "Rytmický zákon (zákon o rytmickom krátení)",
      summaryAr: "لا يُسمح في الكلمة السلوفاكية الفصحى بتتابع مقطعين طويلين متلاصقين! إذا كان مقطع الجذر طويلاً (á, é, í, ó, ú, ô, ia, ie, iu)، تُقصّر اللاحقة بعده تلقائياً!",
      formulas: [
        { labelAr: "جذر قصير ← لاحقة طويلة", pattern: "pekný · pekná · pekné (لأن pek- قصيرة) · robím · hovorím · volám" },
        { labelAr: "جذر طويل ← لاحقة مُقصَّرة!", pattern: "krásny · krásna · krásne (لا *krásný!) · píšem · čítam · bývam · biela" },
        { labelAr: "الحروف الطويلة السلوفاكية", pattern: "á, é, í, ó, ú, ý + الحروف المضعفة الصوتية ia, ie, iu, ô + الراء واللام الممدودتان ŕ, ĺ" },
      ],
      explanationAr: [
        "هذا القانون المميز هو البصمة الخاصة للغة السلوفاكية التي تميزها عن كل اللغات السلافية الأخرى: تأمل (mladý muž = شاب، جذر mlad قصير ← -ý طويلة) مقابل (múdry muž = رجل حكيم، جذر múd طويل ← يجب تقصير -ý إلى -y)! ومثلها: krásna žena (لا *krásná)، biele auto (لأن ie مقطع طويل فتقصر -é إلى -e!).",
        "تحفظ بعض الاستثناءات المحدودة في مستوى B2–C1 (مثل النهايات -í/-ia في الجمع المعرب لـ pánsky/cudzí أو بعض الأسماء مثل lístia)، لكن في 95% من الصفات والأفعال هذا القانون ينجيك من أخطاء الإملاء!",
      ],
      examples: [
        { target: "Ten krásny biely dom má veľkú záhradu a čisté okná.", ar: "ذلك البيت الأبيض الجميل له حديقة كبيرة ونوافذ نظيفة (لاحظ krásny, biely بلا مد، مقابل veľkú و čisté!)." },
        { target: "Často čítam zaujímavé články o slovenskej kultúre.", ar: "غالباً ما أقرأ مقالات شيقة عن الثقافة السلوفاكية (čítam طويلة-قصيرة، zaujímavé ← a طويلة؟ لا zaují-m-a-vé مقطع -ma- قصير بينهما!)." },
      ],
      mistakes: [
        { wrong: "krásná žena / múdrý človek / biela káva → bielá.", right: "krásna žena / múdry človek / biela káva.", whyAr: "وفق القانون الإيقاعي السلوفاكي، المقطع الطويل (á / ú / ie) يُقصّر نهاية الصفة التي تليه فوراً." },
      ],
      quiz: [
        {
          promptAr: "طبق القانون الإيقاعي على الصفة المؤنثة من (rýchly = سريع — جذره ý طويل):",
          options: ["rýchla", "rýchlá", "rychlá", "rýchlú"],
          answerIndex: 0,
          explanationAr: "بما أن المقطع الأول rých- طويل (ý)، تقصّر لاحقة التأنيث لتصبح -a لا -á: rýchla.",
        },
      ],
    },
    {
      id: "sk-a1-accusative-case-4th-pad",
      level: "A1",
      titleAr: "حالة المفعول به (Akuzatív): المؤنث (-u) والمذكر الحي (-a) وثبات الجماد والمحايد",
      titleTarget: "Akuzatív (4. pád) v jednotnom čísle",
      summaryAr: "تؤدي الأسماء المؤنثة المنتهية بـ -a إلى النهاية (-u)، والمذكر الحي إلى (-a)، بينما يبقى الجماد والمحايد كما في الرفع!",
      formulas: [
        { labelAr: "المؤنث (-a → -u / الصفة -á/-a → -ú/-u)", pattern: "dobrá kniha → čítam dobrú knihu · krásna hudba → počúvam krásnu hudbu (قانون الإيقاع!)" },
        { labelAr: "المذكر الحي (+ -a)", pattern: "dobrý kamarát → poznám dobrého kamaráta · pán učiteľ → vidím pána učiteľa" },
        { labelAr: "الجماد والمحايد (بلا تغيير)", pattern: "mám nový telefón · kupujem nové auto" },
      ],
      explanationAr: [
        "انتبه إلى حرف الجر (na = على/لـ/من أجل) و (pre = لأجل) و (cez = عبر): كلها تفرض Akuzatív عند الحركة أو التخصيص! مثلاً: Idem na kávu (أذهب لشرب قهوة)، Darček pre mamu (هدية للأم).",
        "وفي ضمائر المخاطبة والغائب في النصب: ma / mňa (إيّاي)، ťa / teba (إيّاك)، ho / jeho (إيّاه)، ju (إيّاها)، nás، vás، ich (إيّاهم).",
      ],
      examples: [
        { target: "Kúpil som čerstvú zeleninu, dobrý chlieb a veľkú čokoládu pre sestru.", ar: "اشتريتُ خضاراً طازجة وخبزاً جيداً وشوكولاتة كبيرة لأختي." },
        { target: "Poznáš toho nového študenta? — Áno, stretol som ho včera.", ar: "هل تعرف ذلك الطالب الجديد؟ — نعم، التقيتُ به أمس." },
      ],
      mistakes: [
        { wrong: "Pijem horúca káva / Vidím môj brat.", right: "Pijem horúcu kávu / Vidím môjho brata.", whyAr: "كلاهما مفعول به في Akuzatív: المؤنث يتحول لـ -u، والمذكر الحي يأخذ -a." },
      ],
      quiz: [
        {
          promptAr: "اختر الإعراب السليم لجملة: (أقرأ مقالاً طويلاً = dlhý článok — جماد):",
          options: ["Čítam dlhý článok.", "Čítam dlhého článka.", "Čítam dlhú článok.", "Čítam dlhým článkom."],
          answerIndex: 0,
          explanationAr: "الاسم článok مذكر غير حي (جماد)، ولذا يتطابق في Akuzatív تماماً مع حالة الرفع.",
        },
      ],
    },
    {
      id: "sk-a1-clitics-second-position-sa-si-som",
      level: "A1",
      titleAr: "الموضع الثاني للواصق (Enklitiky: sa, si, som, si) واستخدام (po slovensky)",
      titleTarget: "Druhá pozícia príkloniek (sa, si, som) a príslovky jazyka",
      summaryAr: "لا تبدأ الجملة السلوفاكية أبداً بـ sa أو si أو som! بل تقف هذه اللواصق دائماً في الخانة الثانية من الجملة، تماماً كما في التشيكية.",
      formulas: [
        { labelAr: "الخانة الأولى + الخانة الثانية", pattern: "Volám sa Eva (الفعل أولاً + sa ثانياً) ↔ Ja sa volám Eva (الضمير أولاً + sa ثانياً)" },
        { labelAr: "لغات الحديث (po + ...)", pattern: "Hovorím po slovensky / po arabsky / po anglicky (بـ + -sky/-cky!)" },
      ],
      explanationAr: [
        "نقطة سلوفاكية ظريفة: السلوفاكيون يقولون دائماً (Hovorím po slovensky) بإضافة حرف الجر (po) قبل الظرف، ولا يكتفون في السائد بـ *Hovorím slovensky إلا نادراً.",
        "وفي ترتيب اللواصق في الموضع الثاني، يسبق الفعل المساعد للماضي (som / si / sme / ste) الضميرَ الانعكاسي (sa / si): Včera som sa učil po slovensky (أمس درستُ السلوفاكية — لاحظ: Včera ← som ← sa!).",
      ],
      examples: [
        { target: "Ako sa máte? — Ďakujem, mám sa veľmi dobre.", ar: "كيف حالكم؟ — شكراً، حالي بخير جداً." },
        { target: "Minulý rok sme sa presťahovali do Nitry.", ar: "في العام الماضي انتقلنا إلى نيترا (sme ← sa في الموضع الثاني)." },
      ],
      mistakes: [
        { wrong: "Sa učím po slovensky / Som bol v škole.", right: "Učím sa po slovensky / Bol som v škole.", whyAr: "يُمنع وقوع اللواصق الخفيفة sa و som في أول الجملة." },
      ],
      quiz: [
        {
          promptAr: "اختر الترتيب السليم للجملة السلوفاكية (اليوم التقيتُ بصديقي: dnes / som / sa / stretol / s kamarátom):",
          options: ["Dnes som sa stretol s kamarátom.", "Dnes sa som stretol s kamarátom.", "Som sa dnes stretol s kamarátom.", "Dnes stretol som sa s kamarátom."],
          answerIndex: 0,
          explanationAr: "الظرف Dnes أولاً، ثم المساعد som، ثم sa الانعكاسي في الموضع الثاني.",
        },
      ],
    },
    // ==================== A2 ====================
    {
      id: "sk-a2-past-tense-minuly-cas",
      level: "A2",
      titleAr: "الزمن الماضي (Minulý čas): اسم الفاعل (-l) ومطابقة الجمع الموحّدة (-li/-ly)!",
      titleTarget: "Minulý čas a zhoda príčastia",
      summaryAr: "السلوفاكية أسهل من التشيكية في إملاء الماضي! في الماضي الجمع نكتب (-li) مع جميع الأجناس في المعيار الفصيح (ولا وجود لـ -ly في الفعل الماضي!)، ويسقط المساعد في الغائب.",
      formulas: [
        { labelAr: "صيغة (-l) في المفرد", pattern: "robil (مذكر) · robila (مؤنث) · robilo (محايد) + som/si/Ø" },
        { labelAr: "الجمع الموحد (-li لكل الأجناس في السلوفاكية!)", pattern: "Chlapci robili · Ženy robili · Deti sa hrali (دائماً -li، بلا -ly!)" },
        { labelAr: "فعل být في الماضي", pattern: "bol som · bol si · bol/bola/bolo · boli sme · boli ste · boli (بلا je/sú في الغائب!)" },
      ],
      explanationAr: [
        "بشرى رائعة لمن يعرف التشيكية أو يخشى أخطاء i/y في الأفعال: في اللغة السلوفاكية المعيارية، جمع الماضي *دائماً* ينتهي بـ (-li) مهما كان جنس الفاعل (مذكر، مؤنث، أو محايد)! تقول: Muži išli, ženy išli, autá stáli!",
        "تذكر فقط حذف الفعل المساعد (som/si/sme/ste) مع الغائب (on, ona, ono, oni, ony): Včera nebol v práci (أمس لم يكن في العمل — النفي متصل بـ bol لـ nie? لا! في الماضي نكتب nebol، لا *nie bol!).",
      ],
      examples: [
        { target: "Kde ste boli v sobotu? — Boli sme v Tatrách a veľa sme chodili po horách.", ar: "أين كنتم يوم السبت؟ — كنا في جبال تاترا ومشينا كثيراً في الجبال." },
        { target: "Dievčatá si kúpili lístky a potom išli do kina.", ar: "اشترت الفتيات التذاكر وبعدها ذهبن إلى السينما (لاحظ kúpili و išli بـ -li!)." },
      ],
      mistakes: [
        { wrong: "Ženy kúpily novú knihu / On nie bol doma.", right: "Ženy kúpili novú knihu / On nebol doma.", whyAr: "النهاية الجمعية للفعل الماضي السلوفاكي دائماً -li، ونفي الماضي يدمج ne- مباشرة (nebol)." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة السلوفاكية السليمة (لم أكن أمس في المنزل):",
          options: ["Včera som nebol doma.", "Včera som nie bol doma.", "Včera nebol som doma.", "Včera bol som nie doma."],
          answerIndex: 0,
          explanationAr: "المساعد som يقف ثانياً بعد Včera، ونفي الماضي من byl/bol هو nebol.",
        },
      ],
    },
    {
      id: "sk-a2-genitive-and-locative-2nd-6th",
      level: "A2",
      titleAr: "المضاف إليه (Genitív) وحالة الموضع (Lokál) مع حروف الجر",
      titleTarget: "Genitív (2. pád) a Lokál (6. pád)",
      summaryAr: "إدارة حروف الجر الأساسية في السكون والحركة: do/z/od/u/bez تفرض Genitív، بينما v/na/o/po/pri في السكون تفرض Lokál (بميزة نهاياتها الخاصة في السلوفاكية!).",
      formulas: [
        { labelAr: "حروف Genitív (2. pád)", pattern: "z/zo (من) · do (إلى داخل) · od (من عند) · bez (بدون) · blízko (قرب) · vedľa (بجانب)" },
        { labelAr: "حروف Lokál (6. pád)", pattern: "v/vo (في) · na (على/في سكون) · o (عن) · po (بعد/في أرجاء) · pri (عند)" },
        { labelAr: "فارق سلوفاكي لافت في المؤنث بـ Lokál!", pattern: "المؤنث -a يأخذ -e بدون تليين k/h/ch/r مثل التشيكية! (Praha → v Prahe، لكن Bratislava → v Bratislave · ruka → v ruke!)" },
      ],
      explanationAr: [
        "بشرى ثانية مقارنة بالتشيكية: السلوفاكية في حالة Lokál المؤنث أبسط بكثير! لا تقلب الساكن k→c أو h→z أو r→ř في المؤنث؛ فتقول: v knihe (لا *v knize)، v ruke (في اليد، لا *v ruce)، na lúke (على المرج)!",
        "وفوق ذلك، تأخذ الصفات المؤنثة في كل من Genitív و Datív و Lokál و Inštrumentál نهاية موحدة سهلة: في Genitív هي (-ej)، وفي Datív/Lokál هي (-ej)! مثلاً: v novej škole (في المدرسة الجديدة)، bez dobrej kávy (بدون قهوة جيدة)!",
      ],
      examples: [
        { target: "Bývam v malej dedine blízko Banskej Bystrice a pracujem v starej nemocnici.", ar: "أسكن في قرية صغيرة قرب بانسكا بيستريتسا وأعمل في مستشفى قديم (لاحظ نهاية الصفة المؤنثة -ej!)." },
        { target: "Idem do obchodu kúpiť chlieb bez masla.", ar: "أذهب إلى المتجر لأشتري خبزاً بدون زبدة." },
      ],
      mistakes: [
        { wrong: "v nová kniha / v knize (تداخل تشيكي).", right: "v novej knihe.", whyAr: "الصفة المؤنثة في Lokál تنتهي بـ -ej، والاسم المؤنث الصلب في السلوفاكية يأخذ -e دون تليين h إلى z." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول بالسلوفاكية: (في مدينة كبيرة = veľké mesto / v + Lokál)؟",
          options: ["vo veľkom meste", "v veľkej meste", "v veľkom mesta", "vo veľkej mesta"],
          answerIndex: 0,
          explanationAr: "قبل الحرف v/f تنفتح v إلى vo، والصفة المحايدة في Lokál تأخذ -om والاسم -e: vo veľkom meste.",
        },
      ],
    },
    {
      id: "sk-a2-dative-and-instrumental-3rd-7th",
      level: "A2",
      titleAr: "حالة المجرور (Datív 3. pád) والآلة والمعية (Inštrumentál 7. pád)",
      titleTarget: "Datív (3. pád) a Inštrumentál (7. pád)",
      summaryAr: "الـ Datív للشخص المتلقي وبعد (k/ku, proti, kvôli, vďaka)؛ والـ Inštrumentál للمواصلات دون حرف جر، وبعد (s/so, pred, za, nad, pod, medzi).",
      formulas: [
        { labelAr: "Datív (3. pád)", pattern: "حي: -ovi (kamarátovi) · مؤنث: -e (mame, sestre) · محايد: -u (mestu) · صفة مؤنثة: -ej" },
        { labelAr: "Inštrumentál (7. pád)", pattern: "مذكر/محايد: -om (vlakom, autom) · مؤنث: -ou (električkou, dobrou kamarátkou)" },
      ],
      explanationAr: [
        "كما في اللغات السلافية الغربية، تأتي وسائل النقل والمهن في الحالة السابعة (Inštrumentál) بلا حرف جر: Cestujem vlakom (أسافر بالقطار)، Idem autobusom، Stal sa dobrým lekárom (أصبح طبيباً جيداً).",
        "وحرف الجر (s = مع) ينفتح إلى (so) أمام الكلمات المبدوءة بـ s/z/š/ž (مثل: so sestrou = مع الأخت، so záujmom = باهتمام)، وتأخذ كلمة (k = نحو) الشكل (ku) أمام k/g (مثل: ku kamarátovi).",
      ],
      examples: [
        { target: "Vďaka dobrej kolegyni som všetko stihol a poslal som správu riaditeľovi.", ar: "بفضل زميلتي الجيدة (3. pád: dobrej kolegyni) لحقت بكل شيء وأرسلت رسالة للمدير (riaditeľovi)." },
        { target: "Dnes pôjdem do práce pešo, lebo električkou som išiel včera.", ar: "اليوم سأذهب إلى العمل مشياً، لأنني ذهبتُ بالترام أمس." },
      ],
      mistakes: [
        { wrong: "Cestujem s autom.", right: "Cestujem autom.", whyAr: "وسائل النقل تُعرب في Inštrumentál مباشرة دون حرف الجر s." },
      ],
      quiz: [
        {
          promptAr: "اختر الإعراب السليم لعبارة: (مع أخي الأصغر = s + mladší brat في 7. pád):",
          options: ["s mladším bratom", "s mladšieho brata", "s mladšiemu bratovi", "so mladším bratom"],
          answerIndex: 0,
          explanationAr: "الصفة اللينة في Inštrumentál المذكر تأخذ -ím والاسم -om: s mladším bratom (ويطبق القانون الإيقاعي إن طُلبت!).",
        },
      ],
    },
    {
      id: "sk-a2-future-tense-budem-and-motion-verbs",
      level: "A2",
      titleAr: "الزمن المستقبل: (budem + مصدر) واستثناءات أفعال الحركة (pôjdem, pôjdeš)",
      titleTarget: "Budúci čas nedokonavých slovies a slovies pohybu",
      summaryAr: "تستخدم السلوفاكية (budem, budeš, bude, budeme, budete, budú) + المصدر، باستثناء أفعال الحركة وأفعال الإنجاز التامة التي تصنع مستقبلها بدون budem!",
      formulas: [
        { labelAr: "القاعدة العامة (غير التام)", pattern: "budem + مصدر (Budem pracovať · Nebudem doma)" },
        { labelAr: "أفعال الحركة الأساسية (لا budem!)", pattern: "ísť → pôjdem (سأذهب مشياً) · ísť autom/vlakom → pôjdem (في السلوفاكية pôjdem لكليهما أو poveziem sa!)" },
      ],
      explanationAr: [
        "انتبه لهذه الفارقة السلوفاكية اللطيفة: لا يُستعمل فعل (budem) قبل أفعال الحركة مثل (ísť = يمشي/يذهب، letieť = يطير، niesť = يحمل، bežať = يركض)؛ بل نضع البادئة (po- / pô-): Zajtra pôjdem do školy (غداً سأذهب إلى المدرسة)، V lete poletíme do Grécka (في الصيف سنطير إلى اليونان).",
        "لاحظ كيف تشمل (ísť / pôjdem) في السلوفاكية المعاصرة كل أنواع الذهاب (مشياً وبالمركبة: pôjdem vlakom) بمرونة أكبر من التقييد الصارم في اللغات السلافية الأخرى، وإن كان فعل (cestovať) يأخذ budem cestovať.",
      ],
      examples: [
        { target: "Na budúci týždeň budem mať voľno a pôjdem navštíviť rodinu.", ar: "في الأسبوع القادم سأكون في إجازة (budem mať) وسأذهب لزيارة العائلة (pôjdem)." },
        { target: "Večer nebudeme variť, objednáme si pizzu.", ar: "في المساء لن نطبخ (nebudeme variť)، سنطلب بيتزا (تامّ: objednáme)." },
      ],
      mistakes: [
        { wrong: "Zajtra budem ísť do Bratislavy.", right: "Zajtra pôjdem do Bratislavy.", whyAr: "مستقبل الفعل ísť يُصاغ بـ pôjdem ولا يُجمع مع الفعل المساعد budem." },
      ],
      quiz: [
        {
          promptAr: "كيف تنفي جملة: (غداً سأعمل = Zajtra budem pracovať)؟",
          options: ["Zajtra nebudem pracovať.", "Zajtra budem nepracovať.", "Zajtra nie budem pracovať.", "Zajtra som nepracoval."],
          answerIndex: 0,
          explanationAr: "يلتصق النفي ne- بالفعل المساعد budu/budem مباشرة لتصبح nebudem.",
        },
      ],
    },
    {
      id: "sk-a2-modal-verbs-musieť-môcť-smieť",
      level: "A2",
      titleAr: "الأفعال الناقصة (musieť, môcť, smieť, chcieť) وأفخاخ النفي",
      titleTarget: "Modálne slovesá a ich významové protiklady",
      summaryAr: "مقابل الوجوب (musieť)، يدل نفيه (nemusieť) على عدم اللزوم، بينما يدل (nesmieť) على المنع الحاسم!",
      formulas: [
        { labelAr: "musieť (يجب) ↔ nemusieť (لا يلزم)", pattern: "Musíš to napísať (يجب أن تكتبه) ↔ Nemusíš chodiť (لست مضطراً للحضور)" },
        { labelAr: "smieť (يُسمح) ↔ nesmieť (ممنوع!)", pattern: "Tu sa nesmie fotografovať (يُمنع التصوير هنا!)" },
        { labelAr: "تصريف môcť (يستطيع) و chcieť (يريد)", pattern: "môžem, môžeš, môže, môžeme, môžete, môžu · chcem, chceš, chce, chceme, chcete, chcú" },
      ],
      explanationAr: [
        "الفعل (môcť) يستعمل كثيراً للطلب اللطيف والإمكانية: Môžete mi pomôcť? (هل يمكنك مساعدتي؟)، بينما (smieť) يتخصص بالإذن الرسمي أو التحريم عند نفيه: Smiem si sadnúť? (هل يُسمح لي بالجلوس؟) و Nesmú sem vstupovať (ممنوع دخولهم هنا).",
        "وفي تصريف (chcieť = يريد) و (môcť = يستطيع)، لاحظ في الغائب الجمع النهاية السلوفاكية القصيرة (-ú) هنا أو الطويلة بعد مقطع قصير (-ú): chcú / môžu (ملاحظة: في môžu، الحرف ô طويل لذا تقصّر النهاية إلى -u في mohou لا؟ بل -u قصيرة: môžu! هذا تطبيق رائع للقانون الإيقاعي!).",
      ],
      examples: [
        { target: "V lietadle si musíte zapnúť pás a nesmiete fajčiť.", ar: "في الطائرة يجب عليكم ربط الحزام وممنوع عليكم التدخين (nesmiete)." },
        { target: "Dnes nemusíme skoro vstávať, môžeme spať dlhšie.", ar: "اليوم لسنا مضطرين للاستيقاظ باكراً، يمكننا النوم أطول." },
      ],
      mistakes: [
        { wrong: "Môžú prísť zajtra (مخالف للقانون الإيقاعي بسبب ô!).", right: "Môžu prísť zajtra.", whyAr: "بما أن الصائت ô (uo) يُعد صوتاً طويلاً، تقصّر النهاية بعده إلى u قصيرة: môžu." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تعبّر عن المنع القانوني التام (ممنوع الركن هنا)؟",
          options: ["Tu nesmiete parkovať.", "Tu nemusíte parkovať.", "Tu nemôžete chcieť parkovať.", "Tu nie smiete parkovať."],
          answerIndex: 0,
          explanationAr: "المنع والتحريم يعبر عنهما نفي الفعل smieť المتصل بـ ne-: nesmiete.",
        },
      ],
    },
    // ==================== B1 ====================
    {
      id: "sk-b1-verbal-aspect-vid-pairs",
      level: "B1",
      titleAr: "الهيئة الفعلية التامة وغير التامة (Slovesný vid) وتأثيرها في الحاضر والمستقبل",
      titleTarget: "Vid slovies: nedokonavé a dokonavé dvojice",
      summaryAr: "التمييز الأساسي في السلوفاكية بين الحدث المستمر/المتكرر (Nedokonavé: robiť, písať, kupovať) والحدث المكتمل في نتيجة واحدة (Dokonavé: urobiť, napísať, kúpiť).",
      formulas: [
        { labelAr: "حاضر الفعل التام = مستقبل تلقائي!", pattern: "Napíšem ti správu (سأكتب لك رسالة وأرسلها — بلا budem!)" },
        { labelAr: "الحاضر الفعلي الآن = غير تام فقط", pattern: "Práve píšem správu (أكتب الآن)" },
        { labelAr: "بعد أفعال البدء والتكرار والنهي الأبدي", pattern: "začať / prestať / pokračovať + غير تام حصراً (Začal čítať · لا *Začal prečítať!)" },
      ],
      explanationAr: [
        "نفس البنية العبقرية للغات السلافية: من الخطأ الجسيم إدخال (budem) قبل فعل تام مثل urobiť أو povedať أو kúpiť! قل: Kúpim to zajtra (سأشتريه غداً) وليس *Budem to kúpiť.",
        "وفي الأمر (Imperatív) يفضل السلوفاكيون الفعل غير التام للدعوة المهذبة أو التذكير المتكرر والنهي العام (Sadnite si تفضلوا بالجلوس — لكن لحظة: للجلوس كفعل واحد مستقر نقول Sadnite si التام أو Nefajčite غير التام في النهي العام!).",
      ],
      examples: [
        { target: "Celý večer som sa učil slovíčka a konečne som sa ich naučil.", ar: "طوال المساء كنت أذاكر المفردات (عملية غير تامة: učil som sa)، وأخيراً حفظتها وأتقنتها (نتيجة تامة: naučil som sa)." },
        { target: "Keď prídem domov, hneď ti zavolám.", ar: "عندما أصل إلى البيت، سأتصل بك فوراً (كلاهما تام يدل على المستقبل)." },
      ],
      mistakes: [
        { wrong: "Zajtra budem napísať úlohu / Začal napísať.", right: "Zajtra napíšem úlohu / Začal písať.", whyAr: "الفعل التام napísať يعبّر حاضره (napíšem) عن المستقبل دون budem، ولا يأتي بعد začať." },
      ],
      quiz: [
        {
          promptAr: "اختر الإجابة السليمة للجملة: (الأسبوع القادم سأنهي dokočiť المشروع — فعل تام):",
          options: ["Na budúci týždeň dokončím projekt.", "Na budúci týždeň budem dokončiť projekt.", "Práve dokončím projekt (بمعنى الآن).", "Začnem dokončiť projekt."],
          answerIndex: 0,
          explanationAr: "الفعل التام dokončiť يصرف مستقبله مباشرة بدون budem لتصبح dokončím.",
        },
      ],
    },
    {
      id: "sk-b1-conditional-by-som-and-keby",
      level: "B1",
      titleAr: "أسلوب الشرط السلوفاكي: (by som / by si / by) وأداة الشرط (keby)",
      titleTarget: "Podmieňovací spôsob (kondicionál) a spojka «keby»",
      summaryAr: "بعكس التشيكية التي تدمج (bych/bys)، تستخدم السلوفاكية كلمة ثابتة واحدة هي (by) وتتبعها بمساعد الماضي (som/si/sme/ste) مع الفعل في صيغة (-l)!",
      formulas: [
        { labelAr: "التركيبة السلوفاكية الشفافة", pattern: "by + som / si / Ø / sme / ste / Ø + فعل (-l) ← Chcel by som kávu (أودُّ قهوة)" },
        { labelAr: "جملة الشرط بـ keby (بدون تكرار by!)", pattern: "Keby som mal čas, išiel by som s tebou (لو كان لدي وقت لذهبتُ معك!)" },
        { labelAr: "مع sa/si الانعكاسية", pattern: "Išiel by som sa prejsť · Keby si sa ma spýtal (keby ← si ← sa ← فاعل!)" },
      ],
      explanationAr: [
        "نقطة مقارنة تثلج الصدر في بساطتها: في السلوفاكية لا تحفظ bych, bys, bychom, byste؛ بل تحفظ (by) واحدة ثابتة + (som / si / Ø / sme / ste / Ø)! وتنطق وتكتب منفصلةً دائماً: Boli by sme radi (لكنا سعداء).",
        "وفي جملة الشرط المبدوءة بـ (keby)، تجلس (som/si/sme/ste) في الخانة الثانية ولا تدخل (by) ثانية لأنها مدمجة في (keby): Keby sme to vedeli skôr, pomohli by sme vám.",
      ],
      examples: [
        { target: "Mohli by ste mi, prosím, ukázať cestu na stanicu?", ar: "هل لكم أن ترشدوني من فضلك إلى الطريق المؤدي للمحطة؟" },
        { target: "Keby dnes nepršalo, išli by sme na výlet do prírody.", ar: "لو لم تمطر السماء اليوم، لخرجنا في رحلة إلى الطبيعة." },
      ],
      mistakes: [
        { wrong: "Chcel bychom ísť / Keby by som mal peniaze.", right: "Chceli by sme ísť / Keby som mal peniaze.", whyAr: "السلوفاكية تستخدم by sme (لا *bychom)، وتُغني keby عن تكرار كلمة by داخل شطرها." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول بالسلوفاكية: (لو كانت أختي هنا، لكانت سعيدة šťastná)؟",
          options: ["Keby tu bola moja sestra, bola by šťastná.", "Keby by tu bola moja sestra, bola by šťastná.", "Keby tu je moja sestra, by bola šťastná.", "Keď tu bola moja sestra, bola šťastná."],
          answerIndex: 0,
          explanationAr: "keby تأتي مع صيغة (-l) بدون تكرار by (لأن الغائب المفرد لا يأخذ som/si)، وفي جواب الشرط تأتي bola by.",
        },
      ],
    },
    {
      id: "sk-b1-plural-cases-nominative-accusative-genitive",
      level: "B1",
      titleAr: "إعراب الجمع الأساسي والأرقام (2–4 مقابل 5+ والمعدود المضاف إليه)",
      titleTarget: "Množné číslo (1., 2., 4. pád) a počítanie",
      summaryAr: "يتغير إعراب المعدود مع الرقم 5 فما فوق (ويتحول الفعل إلى المفرد المحايد)، كما يتطابق المذكر الحي في الجمع بـ (-i/-ovia) وفي النصب بـ (-ov)!",
      formulas: [
        { labelAr: "الجمع الحي (1. pád ↔ 4. pád)", pattern: "tí dobrí študenti (رفع) ↔ tých dobrých študentov (نصب: مثل المضاف إليه!)" },
        { labelAr: "الأرقام 1 مقابل 2–4 مقابل 5+", pattern: "1 jeden študent · 2–4 dvaja študenti / dve knihy · 5+ päť študentov prišlo (فعل مفرد محايد -o!)" },
        { labelAr: "الجمع المضاف إليه للمؤنث والمحايد (Ø)", pattern: "kniha → päť kníh (تطويل داخل الكلمة!) · slovo → veľa slov · auto → sto áut (a→á)" },
      ],
      explanationAr: [
        "ظاهرة صوتية سلوفاكية رائعة في المضاف إليه الجمع للمؤنث والمحايد (2. pád pl.): عندما تسقط النهاية الصفرية (Ø)، يطول الصائت الأخير في الجذر تلقائياً إذا كان قصيراً! مثلاً: žena → päť žien (e تطول إلى ie!)، kniha → veľa kníh (i → í)، okno → desať okien، škola → veľa škôl (o → ô)!",
        "وبعد الأرقام 2–4 يأخذ المذكر العاقل صيغاً خاصة (dvaja, traja, štyria + جمع مرفوع): dvaja bratia (أخوان)، štyria učitelia، بينما لغير العاقل والمؤنث (dve, tri, štyri): dve autá, tri knihy.",
      ],
      examples: [
        { target: "V triede je šesť študentov a štyri študentky, ale na prednášku prišlo dvadsať ľudí.", ar: "في الصف ستة طلاب (študentov) وأربع طالبات (študentky)، ولكن حضر المحاضرة عشرون شخصاً (فعل مفرد محايد prišlo!)." },
        { target: "V meste je veľa nových škôl a zaujímavých múzeí.", ar: "في المدينة الكثير من المدارس الجديدة (škôl!) والمتاحف الشيقة." },
      ],
      mistakes: [
        { wrong: "Mám päť knihy / Päť priateľov prišli.", right: "Mám päť kníh / Päť priateľov prišlo.", whyAr: "من 5 فصاعداً يأخذ المعدود حالة Genitív الجمع، ويكون الفعل في المفرد المحايد (-o)." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة السليمة إملائياً لمعنى (مرّ ثماني سنوات = osem rokov / rok):",
          options: ["Prešlo osem rokov.", "Prešli osem rokov.", "Prešlo osem roky.", "Prešli osem roky."],
          answerIndex: 0,
          explanationAr: "الرقم 8 (osem) يأخذ Genitív الجمع (rokov) والفعل الماضي المفرد المحايد (Prešlo).",
        },
      ],
    },
    {
      id: "sk-b1-reflexive-possessive-svoj-and-relative-ktory",
      level: "B1",
      titleAr: "ضمير الملكية الانعكاسي (svoj) والاسم الموصول المتصرف (ktorý, čo)",
      titleTarget: "Zvratné zámeno «svoj» a vzťažné zámeno «ktorý»",
      summaryAr: "يعود (svoj/svoja/svoje) إلى فاعل الجملة أيّاً كان الشخص؛ بينما يتبع (ktorý) الاسم الموصوف في الجنس والعدد ويعرب حسب دوره في جملته.",
      formulas: [
        { labelAr: "ملكية الفاعل الانعكاسية (svoj)", pattern: "Martin hľadá svoju tašku (حقيبته هو) ↔ Martin hľadá jeho tašku (حقيبة شخص آخر!)" },
        { labelAr: "حكم ktorý الإعرابي", pattern: "Muž, s ktorým som hovoril (7. pád) · Mesto, v ktorom bývam (6. pád)" },
      ],
      explanationAr: [
        "كما في التشيكية، لا يجوز استعمال (jeho / jej / ich) عندما يكون المالك هو فاعل الجملة نفسه! يجب استخدام (svoj / svoja / svoje) مع كل الغائبين: Deti si upratali svoje izby (رتّب الأطفال غرفهم).",
        "وفي جملة الموصول، يمكن استعمال (čo) أحياناً في المحادثة كأداة موصولة غير متصرفة، لكن الفصحى المكتوبة تتطلب (ktorý/ktorá/ktoré) متصرفاً بدقة، أما (čo) فتبقى للجملة الكاملة السابقة (مثل český což): Prišiel načas, čo ma potešilo (جاء في الوقت المناسب، وهو ما سرّني).",
      ],
      examples: [
        { target: "Každý z nás má svoje sny a musí si ísť za svojím cieľom.", ar: "لكل منا أحلامه ويجب أن يسعى نحو هدفه (القانون الإيقاعي في svojím؟ لحظة oj قصير؛ بل svo-jím طويل!)." },
        { target: "Kolegyňa, ktorej som požičal tú knihu, mi ju dnes vrátila.", ar: "الزميلة التي أعرتُها ذلك الكتاب (3. pád: ktorej) أعادته لي اليوم." },
      ],
      mistakes: [
        { wrong: "Zuzana zabudla jej mobil doma (قاصداً هاتف زوزانا نفسه).", right: "Zuzana zabudla svoj mobil doma.", whyAr: "بما أن الهاتف يخص الفاعل Zuzana نفسه، نستخدم svůj/svoj." },
      ],
      quiz: [
        {
          promptAr: "اختر الإعراب السلوفاكي الصحيح: (الكتاب الذي أقرأ فيه = kniha, v ___ čítam):",
          options: ["ktorej", "ktorú", "ktorom", "ktorá"],
          answerIndex: 0,
          explanationAr: "كلمة kniha مؤنثة، وحرف الجر v للسكون يفرض Lokál؛ والصفة/الموصول المؤنث في Lokál ينتهي بـ -ej (ktorej).",
        },
      ],
    },
    {
      id: "sk-b1-purpose-aby-and-verbs-of-motion-prefixes",
      level: "B1",
      titleAr: "أداة الغرض (aby + ماضٍ -l!) وبادئات أفعال الحركة (prísť / odísť / vojsť)",
      titleTarget: "Účelové vety s «aby» a predpony slovies pohybu",
      summaryAr: "الرابط (aby = لكي / أن) يندمج مع مساعد الماضي (aby som / aby si) ويتبعه الفعل دائماً في صيغة (-l)، تماماً كالتشيكية مع اختلاف الضمير السلوفاكي!",
      formulas: [
        { labelAr: "تصريف aby السلوفاكي", pattern: "aby som · aby si · aby · aby sme · aby ste + فعل (-l) ← Chcem, aby si mi pomohol" },
        { labelAr: "بادئات أفعال الحركة الدقيقة", pattern: "prísť (يصل/يقدم) · odísť (يغادر) · vojsť (يدخل) · vyjsť (يخرج) · prejsť (يعبر) · zísť (ينزل)" },
      ],
      explanationAr: [
        "انتبه للفرق بين ísť في المضارع وبين صيغته مع البادئات: مع البادئات يصبح الفعل تاماً وحاضره يفيد المستقبل: Prídem o piatej (سأصل في الخامسة)، Odíde zajtra (سيغادر غداً).",
        "وفي جمل الغرض والطلب بعد (chcieť, prosiť, povedať, odporúčať): Sestra ma poprosila, aby som jej kúpil lístky (طلبت مني أختي أن أشتري لها التذاكر — لاحظ صيغة -l دائماً بعد aby!).",
      ],
      examples: [
        { target: "Zavrel okno, aby do izby nevošiel studený vzduch.", ar: "أغلق النافذة لكي لا يدخل الهواء البارد إلى الغرفة." },
        { target: "Povedzte mu, prosím, aby mi zavolal, hneď ako príde.", ar: "أخبروه من فضلكم أن يتصل بي فور وصوله." },
      ],
      mistakes: [
        { wrong: "Chcem, aby prídeš zajtra.", right: "Chcem, aby si zajtra prišiel.", whyAr: "الرابط aby يطلب المساعد الشخصي (si) وصيغة (-l) الماضية شكلاً (prišiel)." },
      ],
      quiz: [
        {
          promptAr: "اختر التكملة السلوفاكية الصحيحة: (Učím sa po slovensky, ___ získať lepšiu prácu أو ___ našiel lepšiu prácu):",
          options: ["aby som si našiel", "aby si nájdem", "aby našiel som", "by som našiel"],
          answerIndex: 0,
          explanationAr: "في الغرض نستخدم aby + som (موضع ثانٍ في الجملة الفرعية) + الفعل في صيغة (-l): našiel.",
        },
      ],
    },
    // ==================== B2 ====================
    {
      id: "sk-b2-passive-voice-and-impersonal-se-sa",
      level: "B2",
      titleAr: "المبني للمجهول (Trpný rod): الصيغة الانعكاسية (sa) والوصفية (byť + -ný/-tý)",
      titleTarget: "Opisný a zvratný trpný rod",
      summaryAr: "تستعمل السلوفاكية الانعكاسي (sa) للقواعد العامة والعمليات (Tu sa hovorí po slovensky)، والصيغة الوصفية (bol napísaný) للنتائج والأحداث؛ مع صيغة (-ný/-tý) لا المختصرة الجامدة!",
      formulas: [
        { labelAr: "المجهول الانعكاسي (Zvratný)", pattern: "Obchod sa otvára o ôsmej · Listy sa odosielajú každý deň" },
        { labelAr: "المجهول الوصفي (Opisný — يطابق الجنس والعدد!)", pattern: "List bol napísaný včera · Kniha bola preložená · Okno je otvorené" },
        { labelAr: "الفاعل في المجهول (الحالة السابعة أو od — جدل أسلوبي!)", pattern: "Kniha bola napísaná známym autorom (7. pád، الأفضل فصحى!)" },
      ],
      explanationAr: [
        "فارق واضح بين التشيكية والسلوفاكية: السلوفاكية المعاصرة تفضل في المبني للمجهول الوصفِي صيغة الصفة الكاملة الطويلة المتصرفة (-ný/-ná/-né، مثل bol zatvorený، bolo povedané، boli prijatí) على الصيغة الاسمية المختصرة التي تشيع في التشيكية (byl zavřen)!",
        "وعند ذكر القائم بالفعل في جملة رسمية، ضعه في الحالة السابعة (Inštrumentál) بدون حرف جر (Projekt bol schválený vládou)، رغم شيوع حرف الجر od في اللغة المتأثرة بالألمانية.",
      ],
      examples: [
        { target: "Tento hrad bol postavený v 15. storočí a v minulom roku bol kompletne zrekonštruovaný.", ar: "بُنيت هذه القلعة في القرن الخامس عشر ورُمّمت بالكامل في العام الماضي." },
        { target: "V tomto regióne sa vyrába tradičná keramika.", ar: "في هذه المنطقة يُصنع الخزف التقليدي." },
      ],
      mistakes: [
        { wrong: "Úloha bola splnená od našich študentov.", right: "Úloha bola splnená našimi študentmi.", whyAr: "الفاعل الحقيقي في المبني للمجهول الفصيح يُوضع في الحالة السابعة Inštrumentál." },
      ],
      quiz: [
        {
          promptAr: "اختر جملة المبني للمجهول السلوفاكية الأصح (كُتب التقرير správa من قبل الفريق tím أمس):",
          options: ["Správa bola včera napísaná tímom.", "Správa bol včera napísané od tímu.", "Správa sa napísal včera tímom.", "Správa bola včera napísať tím."],
          answerIndex: 0,
          explanationAr: "الفاعل المجهولي (správa) مؤنث مفرد ← bola napísaná، والقائم بالفعل tím في الحالة السابعة (tímom).",
        },
      ],
    },
    {
      id: "sk-b2-participles-prechodnik-and-active-adjectives",
      level: "B2",
      titleAr: "الصفات الفعلية (-úci/-iaci، -ný/-tý) والحال الفعلية السلوفاكية (-úc/-iac)",
      titleTarget: "Činné a trpné príčastia a prechodník",
      summaryAr: "صياغة الصفات الجارية من الأفعال (spiace dieťa = الطفل النائم، pracujúci ľudia = العاملون) والحال الفعلية الثابتة الموحّدة في السلوفاكية (-úc/-iac)!",
      formulas: [
        { labelAr: "اسم الفاعل كصفة (-úci/-iaci + مطابقة + قانون إيقاعي!)", pattern: "písať → píšuci študent · čítať → čítajúci · sedieť → sediaci (حرفيا يجري الآن)" },
        { labelAr: "الحال الفعلية (Prechodník — صيغة واحدة لا تتغير للجنس في السلوفاكية!)", pattern: "kráčajúc ulicou (وهو/وهي/وهم يمشون في الشارع) · hľadiac na more" },
      ],
      explanationAr: [
        "هنا أيضاً تبسيط سلوفاكي أنيق مقارنة بالتشيكية: اسم الحال (Prechodník) في السلوفاكية له شكل واحد غير متصرف للجنس والعدد (-úc / -iac / -vši)، ويدل على تزامن الحدث مع الفعل الرئيسي للفاعل نفسه: Pozerajúc z okna, premýšľal o budúcnosti.",
        "وفي الصفات الفعلية (-úci/-úca/-úce)، يتبع القانون الإيقاعي بدقة: vidieť → vidiaci (قصير+طويل)، ولكن svietiť → svietiaci (لا يطابق؟ بل ia صوت واحد طويل وبعده قصير! أما kŕmiť → kŕmiaci فقد شُذّبت بالجمع).",
      ],
      examples: [
        { target: "Prechádzajúc sa historickým centrom, obdivovali sme zrekonštruované paláce.", ar: "وبينما كنا نتنزه في المركز التاريخي، أُعجبنا بالقصور المرممة." },
        { target: "Rastúce ceny energií ovplyvňujú všetkých pracujúcich ľudí.", ar: "تؤثر أسعار الطاقة المتصاعدة (rastúce) على جميع العاملين (pracujúcich)." },
      ],
      mistakes: [
        { wrong: "Pozerajúca z okna, spievala (محاولة تأنيث prechodník كما في التشيكية/البولندية).", right: "Pozerajúc z okna, spievala.", whyAr: "الـ Prechodník في السلوفاكية صيغة ظرفية جامدة لا تتأثر بجنس الفاعل أو عدده." },
      ],
      quiz: [
        {
          promptAr: "اختر الصفة الفعلية السليمة لعبارة (القطار المغادر = odchádzať → المغادر الآني):",
          options: ["odchádzajúci vlak", "odchádzaný vlak", "odídený vlak", "odchádzajúc vlak"],
          answerIndex: 0,
          explanationAr: "الصفة الفعلية للحدث الجاري تُبنى من جذر الجمع الغائب (odchádzajú) + -ci → odchádzajúci.",
        },
      ],
    },
    {
      id: "sk-b2-verbal-nouns-nie-tie-and-diminutives",
      level: "B2",
      titleAr: "المصادر الصريحة المحايدة (-nie/-tie) والتصغير السلوفاكي (-ok/-ik/-ka/-ko)",
      titleTarget: "Slovesné podstatné mená a deminutíva",
      summaryAr: "تحويل أي فعل إلى اسم حدث محايد ينتهي بـ (-nie/-tie) مع احترام القانون الإيقاعي، واستعمال التصغير بكثرة للطف والدقة الدلالية.",
      formulas: [
        { labelAr: "المصدر الصريح (Slovesné podstatné meno)", pattern: "čítať → čítanie (القراءة — طويل+ia) · písať → písanie · rozhodnúť → rozhodnutie (القرار)" },
        { labelAr: "تصرّف -ie (جنس محايد بصيغة vysvedčenie)", pattern: "o čítaní (6. pád) · bez rozhodnutia (2. pád) · s nadšením (7. pád)" },
      ],
      explanationAr: [
        "المصادر المنتهية بـ (-ie) تتبع إعراب (vysvedčenie) المحايد، وفيها يُخرق القانون الإيقاعي ظاهرياً في الإعراب لأن المقطع (-ie-/-ia-/-í-) علامة صرفية خاصة في النهايات: písanie, čítanie (لكن لاحظ في الجمع المضاف إليه: bez nových rozhodnutí).",
        "وفي التصغير، تعكس السلوفاكية دفءً اجتماعياً قوياً: chvíľka (لحظة لطيفة)، kávička (قهيوة)، slniečko (شميسة)، maličký (صغنون)، وتغيّر أحياناً الجنس؟ كلا، بل تحافظ على جنس الكلمة الأصلية غالباً (dom → domček مذكر، kniha → knižka مؤنث، okno → okienko محايد).",
      ],
      examples: [
        { target: "Po skončení prednášky nasledovala živá diskusia o riešení problému.", ar: "عقب انتهاء المحاضرة تلتها مناقشة حية حول حل المشكلة." },
        { target: "Počkajte ešte chvíľočku, hneď vám prinesiem teplú polievočku.", ar: "انتظروا لحظة لطيفة، سأحضر لكم فوراً حساءً دافئاً." },
      ],
      mistakes: [
        { wrong: "Ďakujem za pochopenie → *za pochopenia.", right: "Ďakujem za pochopenie (4. pád).", whyAr: "حرف الجر za بمعنى (شكراً على / مقابل) يطلب حالة النصب Akuzatív (pochopenie لا تتغير عن الرفع)." },
      ],
      quiz: [
        {
          promptAr: "اختر الإعراب السلوفاكي الصحيح لعبارة: (خلال الكتابة = počas + písanie، حيث počas تفرض Genitív):",
          options: ["počas písania", "počas písanie", "počas písaní", "počas písaním"],
          answerIndex: 0,
          explanationAr: "حرف الجر počas (أثناء) يفرض حالة Genitív، ونموذج vysvedčenie يأخذ (-ia): počas písania.",
        },
      ],
    },
    {
      id: "sk-b2-plural-dative-locative-instrumental-and-rhythmic-exceptions",
      level: "B2",
      titleAr: "استكمال إعراب الجمع (3. -om/-ám، 6. -och/-ách، 7. -mi/-ami) وضبط الاستثناءات الإيقاعية",
      titleTarget: "Skloňovanie v množnom čísle (3., 6., 7. pád)",
      summaryAr: "السلوفاكية أوضح من التشيكية في حالة Lokál الجمع (تنتهي كلها غالباً بـ -och أو -ách/iach!) وفي Datív (-om / -ám / -iam).",
      formulas: [
        { labelAr: "نهايات المذكر والمحايد في الجمع (سلسة جداً!)", pattern: "3: -om (študentom, mestám لا! للمحايد -ám!) · 6: -och (v mestách للمحايد، v obchodoch للمذكر!) · 7: -mi / -ami" },
        { labelAr: "المؤنث في الجمع", pattern: "3: ženám / uliciam · 6: o ženách / na uliciach · 7: so ženami / s ulicami" },
      ],
      explanationAr: [
        "انتبه: الأسماء المحايدة مثل (mesto, slovo, auto) تأخذ في جمع 3. و 6. و 7. نهايات شبيهة بالمؤنث (-ám, -ách, -ami): v našich mestách (في مدننا)، k novým autám (نحو السيارات الجديدة)، pred veľkými oknami (أمام النوافذ الكبيرة)!",
        "وبحسب القانون الإيقاعي، عندما يسبق هذه النهايات مقطع طويل تصغر النهاية الطويلة إلى قصيرة (-ám → -am, -ách → -ach, -iami → -iam? مثلاً: krídlo → o krídlach، dáma → o dámach، záhrada → v záhradách لأن المقطع السابق ha قصير، لكن lúka → na lúkach بسبب ú الطويلة!).",
      ],
      examples: [
        { target: "Hovorili sme o krásnych slovenských horách, hlbokých dolinách a čistých riekach.", ar: "تحدثنا عن الجبال السلوفاكية الجميلة والوديان العميقة والأنهار النقية (لاحظ riekach بالقصيرة بعد ie، مقابل dolinách بالطويلة بعد i القصيرة!)." },
        { target: "Ďakujem všetkým svojim priateľom za pomoc v ťažkých časoch.", ar: "أشكر جميع أصدقائي (3. pád: priateľom) على المساعدة في الأوقات الصعبة (6. pád: v časoch)." },
      ],
      mistakes: [
        { wrong: "v novým mestoch.", right: "v nových mestách.", whyAr: "الجمع المحايد mesto يأخذ -ách في Lokál الجمع (على غرار المؤنث)، والصفة -ých." },
      ],
      quiz: [
        {
          promptAr: "طبّق القانون الإيقاعي على كلمة (hviezda = نجمة، جذرها ie طويل) في حالة Lokál الجمع (o = عن):",
          options: ["o hviezdach", "o hviezdách", "o hviezdoch", "o hviezdiami"],
          answerIndex: 0,
          explanationAr: "المقطع الأول hviezd- طويل (ie)، ولذلك تقصّر اللاحقة -ách إلى -ach: o hviezdach.",
        },
      ],
    },
    {
      id: "sk-b2-double-negation-and-indefinite-pronouns",
      level: "B2",
      titleAr: "تطابق النفي المتعدد (Nikto nikdy nič nepovedal) وأدوات الشمول (-koľvek / ni- / nie-)",
      titleTarget: "Viacnásobný zápor a neurčité zámená",
      summaryAr: "القاعدة الحديدية في السلوفاكية: كل الضمائر والظروف المبهمة تنقلب إلى صيغة النفي بـ (ni-/žiaden) بمجرد أن يكون الفعل منفياً!",
      formulas: [
        { labelAr: "تطابق النفي التام", pattern: "Nikto nikomu nikdy nič nepovedal (لم يقل أحد لأي أحد أي شيء أبداً)" },
        { labelAr: "التعميم (أيّاً كان: -koľvek)", pattern: "ktokoľvek (أي أحد) · čokoľvek (أي شيء) · kedykoľvek (في أي وقت) · kdekoľvek (في أي مكان)" },
      ],
      explanationAr: [
        "نفس السلوفاكية تحرّم اجتماع النفي في الفعل مع (niekto, niečo, niekedy, niekde): لا تقل *Nevidel som niekoho، بل وجوباً Nevidel som nikoho! وكذلك في الصفة (žiaden / žiadny = لا أيّ): Nemám žiadny čas (ليس لدي أي وقت).",
        "ويمكن استخدام الضمائر المعمّمة (-koľvek) في الإثبات والشرط لتعطي رحابة تعبيرية راقية: Môžete sa opýtať na čokoľvek (يمكنكم السؤال عن أي شيء على الإطلاق).",
      ],
      examples: [
        { target: "V tej tme nebolo nikde vidieť žiadne svetlo a nikto sa nepohol.", ar: "في ذلك الظلام لم يكن يُرى في أي مكان أيُّ ضوء ولم يتحرك أحد." },
        { target: "Ktokoľvek príde, bude vítaný, kedykoľvek sa zastaví.", ar: "أيّاً كان من يأتي، فسيكون مرحَّباً به متى ما توقف." },
      ],
      mistakes: [
        { wrong: "Nenašiel som nejakú chybu.", right: "Nenašiel som žiadnu chybu.", whyAr: "الضمير nejaký يتحول وجوباً إلى žiadny في الجملة المنفية." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة السلوفاكية السليمة لمعنى: (لم يذهب أحد إلى أي مكان):",
          options: ["Nikto nikam nešiel.", "Nikto niekam nešiel.", "Niekto nikam nešiel.", "Nikto nikde išiel."],
          answerIndex: 0,
          explanationAr: "تطابق جميع عناصر الجملة في النفي السلوفاكي يفرض nikto + nikam + nešiel.",
        },
      ],
    },
    // ==================== C1 ====================
    {
      id: "sk-c1-frequentative-verbs-and-past-conditional",
      level: "C1",
      titleAr: "الشرط الماضي (Minulý kondicionál: bol by som urobil) والأفعال التكرارية (-va-)",
      titleTarget: "Minulý kondicionál a opakovacie (frekventatívne) slovesá",
      summaryAr: "إدخال صيغة الماضي من فعل الكينونة (bol) في تركيبة الشرط يعيد الفرضية إلى الماضي المستحيل؛ بينما تضيف (-va-) بعداً زمنياً للحنين والتكرار.",
      formulas: [
        { labelAr: "الشرط الماضي (3 أجزاء + bol!)", pattern: "Bol by som to urobil (لكنتُ قد فعلتُ ذلك) · Keby som bol býval vedel (أو اختصاراً: Keby som to bol vedel)" },
        { labelAr: "الأفعال التكرارية (Násobené slovesá)", pattern: "byť → bývať · chodiť → chodievať · robiť → robievať · čítať → čítavať" },
      ],
      explanationAr: [
        "بما أن جملة (Keby som vedel) وحدها تحتمل الحاضر والماضي حسب السياق، فإن إدخال (bol / bola / boli) إلى الشرط يحسم دلالة الماضي المستحيل قطعاً: Keby sme boli odišli skôr, boli by sme stihli vlak (لو كنا قد غادرنا أبكر، لكنّا قد لحقنا بالقطار).",
        "وفي السلوفاكية، تأتي الأفعال التكرارية (chodieval som = اعتدتُ التردد على، mával som = اعتدتُ أن أملك) لنقل ذكريات الطفولة والعادات الغابرة بسلاسة أدبية.",
      ],
      examples: [
        { target: "Keby mi to bol včas povedal, nebol by som urobil takú chybu.", ar: "لو كان قد أخبرني بذلك في حينه، لما كنتُ قد ارتكبتُ مثل هذا الخطأ." },
        { target: "Ako deti sme každé leto chodievali k starým rodičom na Liptov.", ar: "كأطفال، اعتدنا كل صيف الذهاب إلى الأجداد في منطقة ليبتوف." },
      ],
      mistakes: [
        { wrong: "Keby som to budem vedieť (خلط budem في الشرط الماضي).", right: "Keby som to bol vedel.", whyAr: "الشرط الماضي يبنى بإضافة المساعد الماضي (bol/bola/boli) لا المستقبل (budem)." },
      ],
      quiz: [
        {
          promptAr: "أي خيار يعبّر عن الندم المستحيل في الماضي للمتكلّمة المؤنثة: (لكنتُ قد قبلتُ العرض prijať ponuku)؟",
          options: ["Bola by som tú ponuku prijala.", "Som by bola tú ponuku prijala.", "Prijala bych tú ponuku.", "Budem bola prijala ponuku."],
          answerIndex: 0,
          explanationAr: "المؤنثة تستخدم Bola في الشرط الماضي وتأتي by som بعدها: Bola by som ... prijala.",
        },
      ],
    },
    {
      id: "sk-c1-academic-connectors-and-prepositional-cases",
      level: "C1",
      titleAr: "الروابط الأكاديمية وحروف الجر المركّبة (vzhľadom na, napriek, na rozdiel od, hoci)",
      titleTarget: "Pokročilé spojky a predložkové väzby v odbornom štýle",
      summaryAr: "الفروق الدقيقة في الإعراب بعد حروف الجر المركّبة في المقالات القانونية والبحثية، وروابط الحجاج المتقدمة.",
      formulas: [
        { labelAr: "حروف مركبة + الحالة الإعرابية الصحيحة", pattern: "vzhľadom na + 4. pád (نظراً لـ) · napriek + 3. pád (رغم) · na rozdiel od + 2. pád (بخلاف) · v súlade s + 7. pád (وفقاً لـ)" },
        { labelAr: "الروابط الاستدلالية", pattern: "keďže / nakoľko (بما أن — ملاحظة: keďže أفصح في الكتابة!) · hoci / napriek tomu, že (رغم أن) · avšak / predsa (غير أن)" },
      ],
      explanationAr: [
        "نقطة لغوية ينبّه عليها المدققون السلوفاكيون في مستوى C1: يفضل استخدام (keďže) أو (pretože) للسبب بدلاً من الإفراط في (nakoľko) التي يجب أن تقتصر دلالتها على المدى الكمي (بقدر ما). وكذلك (kvôli + 3. pád) تُستعمل للأشخاص والغايات (kvôli tebe = لأجلك/بسببك)، أما للأسباب الموضوعية غير الشخصية فالأفصح (pre + 4. pád أو v dôsledku + 2. pád): pre zlé počasie!",
        "وفي حروف الجر: انتبه إلى (napriek + 3. pád Datív): napriek všetkým prekážkam (رغم كل العقبات)، وإلى (vzhľadom na + 4. pád): vzhľadom na aktuálnu situáciu.",
      ],
      examples: [
        { target: "Napriek nepriaznivému vývoju sa podarilo dosiahnuť vyrovnaný rozpočet v súlade s plánom.", ar: "رغم التطور غير المواتي (3. pád)، تمكّنا من تحقيق ميزانية متوازنة وفقاً للخطة (7. pád)." },
        { target: "Vzhľadom na nedostatok času sme rokovanie odložili, keďže išlo o zásadnú otázku.", ar: "نظراً لضيق الوقت (4. pád) أجّلنا المفاوضات، بما أن الأمر يتعلق بمسألة جوهرية." },
      ],
      mistakes: [
        { wrong: "Kvôli zlého počasia sme nešli (أسلوب إداري مشوب وتداخل حالتين).", right: "Pre zlé počasie sme nešli.", whyAr: "حرف الجر pre + Akuzatív هو الفصيح للسبب الموضوعي؛ أما kvôli فدلالته على الغاية ويطلب 3. pád Datív." },
      ],
      quiz: [
        {
          promptAr: "اختر الإعراب الفصيح بعد (napriek = على الرغم من) لكلمة (problémy = مشكلات، جماد):",
          options: ["napriek problémom", "napriek problémov", "napriek problémy", "napriek problémami"],
          answerIndex: 0,
          explanationAr: "حرف الجر napriek يفرض الحالة الثالثة (Datív)، ونهاية Datív الجمع للمذكر هي -om: problémom.",
        },
      ],
    },
    {
      id: "sk-c1-functional-word-order-and-particles",
      level: "C1",
      titleAr: "التنظيم الوظيفي للجملة (Slovosled) وجسيمات التعبير (však, totiž, predsa, vraj)",
      titleTarget: "Aktuálne členenie výpovede a modálne častice",
      summaryAr: "إدارة بؤرة الجملة (Jadro) في آخر السطر، وضبط موضع الجسيمات التي لا تبدأ الجملة مثل (totiž) و (však) و (vraj = يُقال).",
      formulas: [
        { labelAr: "جسيمات لا تقف في أول الجملة (تأتي ثانياً!)", pattern: "totiž (وذلك لأن) · však (إلا أن — بخلاف Avšak التي تبدأ الجملة!)" },
        { labelAr: "التبليغ غير المباشر والتحقّق", pattern: "vraj (يُشاع / قيل إن) · predsa len (مع ذلك في نهاية المطاف) · azda / snáď (لعلّ)" },
      ],
      explanationAr: [
        "فارق تحريري ثمين في السلوفاكية بين (však) و (avšak): كلمة (avšak) تبدأ الجملة وتُعادل (إلا أن)، أما (však) فتميل للجلوس في الموضع الثاني بعد أول عبارة: Táto metóda je účinná; má však aj určité obmedzenia.",
        "وكلمة (vraj) هي المقابل السلوفاكي تماماً للتشيكية (prý): Vraj sa to podarilo bez problémov (يُقال إن الأمر نجح بلا مشكلات).",
      ],
      examples: [
        { target: "Autor v článku pripustil isté nejasnosti; zdôraznil však, že hlavná téza ostáva platná.", ar: "أقرّ المؤلف في المقال بوجود بعض الالتباسات؛ غير أنه شدد على أن الأطروحة الرئيسية تظل سارية." },
        { target: "Tento rukopis je vraj jedným z najvzácnejších objavov posledného desaťročia.", ar: "تُعد هذه المخطوطة، كما يُقال، من أندر اكتشافات العقد الأخير." },
      ],
      mistakes: [
        { wrong: "Totiž sme nemali žiadne informácie.", right: "Nemali sme totiž žiadne informácie.", whyAr: "كلمة totiž في الفصحى السلوفاكية تأتي داخل الجملة (في الموضع الثاني غالباً) ولا تُفتتح بها الجملة." },
      ],
      quiz: [
        {
          promptAr: "أي كلمة سلوفاكية تفتتح الجملة بأسلوب رسمي بمعنى (إلا أن / غير أن) قبل أن نضع فاصلة أو بدونها؟",
          options: ["Avšak", "Totiž", "Vraj", "Lenže... (بأسلوب محكي أكثر)"],
          answerIndex: 0,
          explanationAr: "تقف Avšak في صدارة الجملة للاستدراك الرسمي، بينما تفضل však و totiž الموضع الثاني.",
        },
      ],
    },
    {
      id: "sk-c1-verbal-valence-genitive-and-instrumental-objects",
      level: "C1",
      titleAr: "الاقتران الفعلي المتقدم (Slovesná väzba): أفعال تطلب 2. و 3. و 7. pád بلا حرف جر",
      titleTarget: "Pokročilá slovesná rekcia",
      summaryAr: "رفع دقة الكتابة بضبط الحالات التي تفرضها أفعال خاصة مثل (čeliť + 3. pád، disponovať + 7. pád، vzdať sa + 2. pád، pýšiť sa + 7. pád).",
      formulas: [
        { labelAr: "أفعال تطلب Genitív (2. pád)", pattern: "zbaviť sa čoho (يتخلص من) · dočkať sa čoho (ينال بعد انتظار) · dotknúť sa čoho (يلمس) · zúčastniť sa na čom / čoho!" },
        { labelAr: "أفعال تطلب Inštrumentál (7. pád) أو Datív (3. pád)", pattern: "disponovať čím · oplývať čím · čeliť čomu (يواجه) · prispôsobiť sa čomu (يتكيف مع)" },
      ],
      explanationAr: [
        "نقطة سلوفاكية فصحى دقيقة حول (zúčastniť sa = يشارك في): تُقبل في السلوفاكية الفصحى حالتان معاً: إما بحرف الجر (na + 6. pád) مثل Zúčastnil sa na konferencii (وهذا الشائع والمفضل سلوفاكياً!)، أو بالـ Genitív المباشر مثل Zúčastnil sa konferencie!",
        "وعلى النقيض، تأتي (čelíme novým výzvam = نواجه تحديات جديدة) بـ 3. pád حصراً، و (disponujeme najmodernejšou technikou) بـ 7. pád حصراً.",
      ],
      examples: [
        { target: "Naša fakulta disponuje bohatou knižnicou a úspešne čelí súčasným akademickým výzvam.", ar: "تمتلك كليتنا مكتبة غنية وتواجه بنجاح التحديات الأكاديمية الراهنة." },
        { target: "Zúčastnili sme sa na medzinárodnom fóre, kde sme sa dotkli citlivých otázok.", ar: "شاركنا في المنتدى الدولي حيث تطرقنا إلى مسائل حساسة." },
      ],
      mistakes: [
        { wrong: "Mesto oplýva historické pamiatky (نصب خطأ بدل 7. pád).", right: "Mesto oplýva historickými pamiatkami.", whyAr: "الفعل oplývať (يزخر بـ) يفرض الحالة السابعة Inštrumentál." },
      ],
      quiz: [
        {
          promptAr: "اختر الإعراب السليم بعد الفعل (čeliť = يواجه) لـ (náročné prekážky = عقبات صعبة):",
          options: ["čeliť náročným prekážkam", "čeliť náročné prekážky", "čeliť náročných prekážok", "čeliť s náročnými prekážkami"],
          answerIndex: 0,
          explanationAr: "الفعل čeliť يتعدى عبر الحالة الثالثة Datív جمع: náročným prekážkam.",
        },
      ],
    },
    {
      id: "sk-c1-standard-slovak-vs-bohemisms-and-colloquialisms",
      level: "C1",
      titleAr: "نقاء السلوفاكية الفصحى (Spisovná slovenčina): تجنب الأخطاء الدارجة والمقترضات",
      titleTarget: "Jazyková kultúra a spisovná norma",
      summaryAr: "الوعي بالفروق المعيارية بين السلوفاكية الفصحى وبعض التعبيرات التشيكية الشائعة في المحادثة أو التركيبات المترجمة حرفياً.",
      formulas: [
        { labelAr: "معيارية سلوفاكية خالصة", pattern: "ďakujem pekne ↔ prosím · na základe + 2. pád · pokiaľ ide o (فيما يتعلق بـ — لا *čo sa týka؟ كلاهما مقبول)" },
        { labelAr: "أزواج يُنبَّه عليها في التدقيق اللغوي", pattern: "دارج/متداخل: chýba mi (سليم) · dvere sú otvorené ↔ *dvere sú dokorán / *má pravdu vs *má za pravdu" },
      ],
      explanationAr: [
        "من قواعد ثقافة اللغة السلوفاكية (Jazyková kultúra): استخدام (ďalší = التالي/الإضافي) بدلاً من الصيغة المقترضة العامية، وتمييز (byť si vedomý čoho = يدرك كذا، 2. pád) عن النصب العادي، واستعمال حروف الجر السلوفاكية الأصيلة مثل (voči + 3. pád = تجاه: byť spravodlivý voči všetkým).",
        "كذلك في أرقام التواريخ والساعات: السلوفاكية تقرأ (o ôsmej hodine = في الثامنة) بـ Lokál، و (dnes je dvadsiateho piateho mája = اليوم 25 مايو) في Genitív للتاريخ بلا حرف جر!",
      ],
      examples: [
        { target: "Stretnutie sa uskutoční dvadsiateho tretieho októbra o desiatej hodine dopoludnia.", ar: "سيُعقد الاجتماع في الثالث والعشرين من أكتوبر في الساعة العاشرة صباحاً." },
        { target: "Sme si plne vedomí všetkých rizík spojených s týmto krokom.", ar: "نحن مدركون تماماً لجميع المخاطر المرتبطة بهذه الخطوة (2. pád!)." },
      ],
      mistakes: [
        { wrong: "Dnes je dvadsaťtri október.", right: "Dnes je dvadsiateho tretieho októbra.", whyAr: "تُقرأ التواريخ اليومية في السلوفاكية في حالة Genitív للترتيبي والشهر معاً." },
      ],
      quiz: [
        {
          promptAr: "كيف تكتب وتقرأ عبارة (اليوم العاشر من أبريل = 10. apríl) بالسلوفاكية الفصحى؟",
          options: ["Dnes je desiateho apríla.", "Dnes je desať apríl.", "Dnes je desiaty apríl (في سياق 'ماذا اليوم؟' كاسم فقط، للتاريخ نعتمد Genitív).", "Dnes v desiatom apríle."],
          answerIndex: 0,
          explanationAr: "الإجابة المعيارية للتاريخ اليومي تأخذ حالة Genitív: desiateho apríla.",
        },
      ],
    },
    // ==================== C2 ====================
    {
      id: "sk-c2-modal-particles-and-rhetorical-nuance",
      level: "C2",
      titleAr: "بلاغة الحجاج والشك والتوكيد الرفيع (azda, bodaj, vari, akiste, predsa)",
      titleTarget: "Rétorika, modalita a štýlová jemnosť",
      summaryAr: "إتقان مستوى C2 في السلوفاكية يفتح لك دلالات جسيمات التمني والتهكم والترجيح التي تضفي حياة وثقافة أصيلة على التعبير.",
      formulas: [
        { labelAr: "الاستفهام الاستنكاري أو المتعجب", pattern: "Vari si na to zabudol? (أحقاً نسيت ذلك؟!) · Azda si nemyslíš, že... (ألعلك لا تظن أن...؟)" },
        { labelAr: "التمني القوي والأمل", pattern: "Bodaj by to vyšlo! (ليته ينجح يا رب!) · Kiežby sme sa ešte stretli! (يا ليتنا نلتقي مجدداً)" },
      ],
      explanationAr: [
        "الفارق الدقيق بين (keby) و (kiežby / bodaj by): تستعمل keby للشرط الواقع في جملتين، بينما (kiežby) و (bodaj by) أداتان بلاغيتان للتمني الحار المستقل بلا حاجة لجواب شرط!",
        "أما (akiste) و (zrejme) و (nepochybne) فتتدرج بها الحجة الأكاديمية في درجات اليقين من الاحتمال القوي إلى الجزم المهذب.",
      ],
      examples: [
        { target: "Kiežby sa všetky tieto ušľachtilé zámery podarilo premeniť na skutočnosť!", ar: "يا ليت جميع هذه المقاصد النبيلة تنجح في التحول إلى واقع!" },
        { target: "Vari nie je zrejmé, že bez dlhodobej stratégie sa výsledky nedostavia?", ar: "أليس من الجلي أنه بدون استراتيجية طويلة الأمد لن تتحقق النتائج؟" },
      ],
      mistakes: [
        { wrong: "Kiežby príde dnes večer (نسيان صيغة -l الشرطية بعد kiežby).", right: "Kiežby dnes večer prišiel!", whyAr: "الجسيم kiežby مركب مع by ويتطلب صيغة الماضي (-l) تماماً كـ keby." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تعبّر بأدبية سلوفاكية رفيعة عن سؤال استنكاري بمعنى (أحقاً تريد الرحيل بالفعل؟)؟",
          options: ["Vari chceš už naozaj odísť?", "Bodaj by si už odišiel?", "Totiž chceš už odísť?", "Keďže chceš už odísť?"],
          answerIndex: 0,
          explanationAr: "الجسيم vari في أول الاستفهام يصوغ الدهشة والاستنكار التساؤلي بأصالة سلوفاكية.",
        },
      ],
    },
    {
      id: "sk-c2-complex-nominal-chains-and-stylistic-concision",
      level: "C2",
      titleAr: "التكثيف الاسمي وبناء الجمل المحكمة (Zhustenie výrazu) وتلافي الترهل الإداري",
      titleTarget: "Syntaktická kondenzácia a vyvážený štýl",
      summaryAr: "القدرة على الموازنة بين الإيجاز العلمي بواسطة المصادر والصفات الفعلية وبين حيوية الفعل المباشر، مع تجنب سلاسل الإضافات الثقيلة.",
      formulas: [
        { labelAr: "ضغط سلوفاكي أنيق vs إطالة إدارية", pattern: "أسلوب ثقيل: uskutočniť realizáciu kontroly ↔ فصيح رشيق: vykonať kontrolu / skontrolovať" },
        { labelAr: "الحذف المتوازي (Elipsa) في المقارنات", pattern: "Jedni tvrdia jedno, druhí zas druhé (حذف الفعل tvrdia في الشطر الثاني بدقة!)" },
      ],
      explanationAr: [
        "يعاني الكتاب غير المتمرسين من (كثافة المضاف إليه المتتابع — Genitívna reťaz) مثل: riešenie otázky zlepšenia kvality výučby jazyka (خمسة أسماء متتابعة في 2. pád!). الحل في C2 هو كسر السلسلة بفعل أو بحرف جر: ako zlepšiť kvalitu jazykovej výučby.",
        "وفي الأسلوب الخطابي، يرفع الحذف المتناظر (Elipsa) وتكرار التوازي (Paralelizmus) من رصانة النص وإيقاعه.",
      ],
      examples: [
        { target: "Kým prvá časť štúdie skúma historické korene problému, druhá sa sústreďuje na jeho súčasné dôsledky.", ar: "بينما تفحص الجزء الأول من الدراسة الجذور التاريخية للمشكلة، يتركز الثاني على تداعياتها الراهنة." },
        { target: "Odporcovia návrhu poukazovali na finančné riziká, zástancovia na dlhodobý prínos.", ar: "أشار معارضو المقترح إلى المخاطر المالية، ومؤيدوه إلى المردود طويل الأمد (حذف الفعل لتأكيد التناظر)." },
      ],
      mistakes: [
        { wrong: "Problém riešenia otázky zníženia nezamestnanosti mladých ľudí.", right: "Otázka, ako znížiť nezamestnanosť medzi mladými ľuďmi.", whyAr: "كسر سلاسل Genitív الطويلة يمنح الجملة السلوفاكية وضوحاً ورشاقة فورية." },
      ],
      quiz: [
        {
          promptAr: "أي صياغة سلوفاكية تتجنب الترهل الإداري (Kancelarizmus) بأناقة؟",
          options: ["Komisia návrh dôkladne posúdila.", "Komisia uskutočnila realizáciu posúdenia návrhu.", "Komisiou bolo uskutočnené posúdenie.", "Posúdenie návrhu bolo uskutočňované zo strany komisie."],
          answerIndex: 0,
          explanationAr: "اختيار الفعل الدقيق المباشر (posúdila) يزيل الحشو الاسمي الزائد (uskutočniť realizáciu).",
        },
      ],
    },
    {
      id: "sk-c2-irregular-declensions-and-learned-nouns",
      level: "C2",
      titleAr: "إعراب الأسماء الدخيلة الكلاسيكية (-us, -os, -um, -ma) وأسماء الجمع فقط (Pomnožné)",
      titleTarget: "Skloňovanie cudzích slov a pomnožných podstatných mien",
      summaryAr: "إتقان إعراب الكلمات العلمية اللاتينية واليونانية (génius, múzeum, štúdium, téma) والأسماء الملازمة للجمع مثل ديار ومناطق سلوفاكيا (Košice, Tatry, dvere).",
      formulas: [
        { labelAr: "حذف النهاية اللاتينية (-us/-um) عند الإعراب", pattern: "štúdium → bez štúdia · múzeum → v múzeu · cyklus → bez cyklu · Kristus → Krista" },
        { labelAr: "كلمات (-ma) اليونانية ← تأنيث سلوفاكي!", pattern: "téma, dráma, schématická? → tá téma (مؤنثة في السلوفاكية لا محايدة كالتشيكية!): o tejto zaujímavej téme!" },
        { labelAr: "أسماء الجمع فقط (Pomnožné podstatné mená)", pattern: "Košice → v Košiciach · Tatry → v Tatrách · dvere → pri dverách · nohavice → bez nohavíc" },
      ],
      explanationAr: [
        "فارق سلوفاكي لطيف عن التشيكية: كلمات مثل (téma = موضوع، dráma = دراما، schéma = مخطط) في التشيكية محايدة (to téma)، أما في السلوفاكية فهي مؤنثة على وزن žena (tá téma ← o tejto téme، dve témy)!",
        "كذلك أسماء المدن والجبال والأشياء المزدوجة في السلوفاكية غالباً ما تكون جمعاً بلا مفرد (Pomnožné): Tatry, Košice, Piešťany, Michalovce, Vianoce (عيد الميلاد)، okuliare (نظارة)، hodiny (ساعة جدارية). وتعامل معاملة الجمع دائماً في الفعل والصفة: Vianoce sú tu!، Tie okuliare sú drahé.",
      ],
      examples: [
        { target: "Počas štúdia v Košiciach sme diskutovali o tejto náročnej téme a o ďalších vedeckých cykloch.", ar: "أثناء الدراسة في كوشيتسه (v Košiciach) ناقشنا هذا الموضوع المتطلب (مؤنث: tejto téme!) ودورات علمية أخرى." },
        { target: "Krásne Vysoké Tatry lákajú turistov počas celého roka.", ar: "جبال تاترا العالية الجميلة تجذب السياح طوال العام (فعل جمع: lákajú)." },
      ],
      mistakes: [
        { wrong: "To téma je veľmi zaujímavé (تداخل تشيكي).", right: "Táto téma je veľmi zaujímavá.", whyAr: "كلمة téma مؤنثة في السلوفاكية المعيارية وتتبعها الصفات والضمائر بالتأنيث." },
      ],
      quiz: [
        {
          promptAr: "اختر التطابق الصحيح لعبارة: (كانت النظارة okuliare — اسم جمع فقط — موضوعة على الطاولة):",
          options: ["Okuliare ležali na stole.", "Okuliare ležal na stole.", "Okuliare ležalo na stole.", "Okuliar ležal na stole."],
          answerIndex: 0,
          explanationAr: "بما أن okuliare اسم ملازم للجمع دائماً (Pomnožné)، يأخذ الفعل الماضي صيغة الجمع (-li): ležali.",
        },
      ],
    },
    {
      id: "sk-c2-dialect-awareness-vs-standard-orthoepy",
      level: "C2",
      titleAr: "النطق السلوفاكي الرفيع (Ortoepia) وقانون الإيقاع في الحالات الاستثنائية",
      titleTarget: "Výslovnostná norma a výnimky z rytmického zákona",
      summaryAr: "التمييز الصوتي والكتابي الدقيق في (ä, ô, ľ, dz, dž)، والتعامل الإملائي المنضبط مع المواضع الستة التي يُستثنى فيها القانون الإيقاعي.",
      formulas: [
        { labelAr: "حالات لا يُطبَّق فيها التقصر الإيقاعي", pattern: "1) نموذج páví (pávia, pávie — الصفات الحيوانية!) · 2) جمع Genitív -í (vysvedčení) · 3) الجمع المؤنث/المحايد -ia (píšu → píšu؟ بل kŕmia ← kŕmia!)" },
        { labelAr: "القاعدة الصوتية للنطق العالي", pattern: "التليين الصامت الإلزامي لـ d, t, n, l قبل i/í/e في الكلمات الأصيلة (deti = ďeťi، teraz = ťeraz مستثناة؛ بل deň = ďeň!)" },
      ],
      explanationAr: [
        "رغم بساطة القانون الإيقاعي عموماً، يحفظ متقنو C2 مواضعه الاستثنائية الدقيقة، وأشهرها: صيغة الغائب الجمع للأفعال اللينة (oni kŕmia = يُطعمون، chvália = يمدحون، حيث ia الطويلة تلي مقطعاً طويلاً!)، والمصدر الصريح (kŕmenie)، والصفات الحيوانية على وزن páví (líščí = ثعلبي، vtáčí = طيري).",
        "وفي النطق السلوفاكي المعياري (Spisovná výslovnosť)، يتميز حرف (ľ) و (ä) اللطيفان (مثل mäso, pamäť)، ويُحترس من إفراط غير الناطقين في تليين الكلمات الأجنبية (telefón لا تُنطق بـ ťeľefón؛ تظل قاسية).",
      ],
      examples: [
        { target: "Orlí zrak a vtáčie hniezdo predstavujú klasické výnimky z rytmického zákona.", ar: "يمثل تعبيرا (بصر النسور orlí) و(عش الطيور vtáčie) استثناءين كلاسيكيين من القانون الإيقاعي." },
        { target: "Rodičia s láskou kŕmia malé vtáčatá a trávia s nimi veľa času.", ar: "يطعم الوالدان بحب الفراخ الصغيرة (kŕmia!) ويقضيان معها وقتاً طويلاً." },
      ],
      mistakes: [
        { wrong: "vtáče hniezdo / kŕma (محاولة فرض القانون الإيقاعي على وزن páví وجمع -ia).", right: "vtáčie hniezdo / kŕmia.", whyAr: "نموذج الصفات الحيوانية (páví) ونهاية الجمع (-ia) في أفعال الفئة الرابعة يستثنيان من التقصير الإيقاعي." },
      ],
      quiz: [
        {
          promptAr: "أي خيار يمثّل كلمة خالفت القانون الإيقاعي (مقطعان طويلان متتاليان) مخالفةً صحيحة معيارياً؟",
          options: ["vtáčie (عائد للطير — نموذج páví)", "krásny", "rýchla", "biela"],
          answerIndex: 0,
          explanationAr: "تجمع كلمة vtáčie بين á الطويلة و ie الطويلة على وزن páví المستثنى قواعدياً.",
        },
      ],
    },
    {
      id: "sk-c2-nuanced-academic-synthesis-and-idioms",
      level: "C2",
      titleAr: "البلاغة البحثية والربط السببي-الاحتمالي والتعبيرات الاصطلاحية (Frazémy)",
      titleTarget: "Vedecký štýl, argumentačná presnosť a frazeológia",
      summaryAr: "إدارة الحجاج التحليلي بصيغ الترجيح العلمي (možno konštatovať, zdá sa) وتوظيف الأمثال والتراكيب السلوفاكية الأصيلة في موضعها.",
      formulas: [
        { labelAr: "التحوط والترجيح البحثي", pattern: "možno predpokladať, že... · nemožno vylúčiť · s najväčšou pravdepodobnosťou · v konečnom dôsledku" },
        { labelAr: "تراكيب اصطلاحية راسخة", pattern: "mať na mále (نجا بأعجوبة) · trafiť klinec po hlavičke (أصاب كبد الحقيقة) · brať niečo s rezervou" },
      ],
      explanationAr: [
        "استعمال كلمة (možno = يمكن) و (nemožno = لا يمكن) دون فعل كينونة (je) في الحاضر يعطي الكتابة الأكاديمية السلوفاكية رصانة وجزالة فورية: Možno konštatovať, že... (يمكن التقرير بأن...)؛ ولا يضاف (je) قبل možno إلا نادرًا لأن možno كلمة خبرية قائمة بذاتها!",
        "وعند ربط الأفكار المتقابلة في خاتمة بحث أو مقال رأي، تبرز عبارات مثل: na jednej strane ..., na druhej strane ...، و v konečnom dôsledku (في نهاية المطاف).",
      ],
      examples: [
        { target: "Hoci predbežné zistenia možno hodnotiť pozitívne, nemožno vylúčiť vplyv vedľajších faktorov.", ar: "رغم أنه يمكن تقييم النتائج الأولية إيجابياً (možno)، لا يمكن استبعاد (nemožno) تأثير عوامل جانبية." },
        { target: "Autor svojou poznámkou trafil klinec po hlavičke, hoci časť kritikov jeho názor brala s rezervou.", ar: "أصاب المؤلف بملاحظته كبد الحقيقة، وإن تعامل بعض النقاد مع رأيه بتحفظ." },
      ],
      mistakes: [
        { wrong: "Je možno povedať, že... (زيادة غير محبذة في السلوفاكية المعيارية).", right: "Možno povedať, že... / Dá sa povedať, že...", whyAr: "الكلمة الخبرية možno تستغني عن فعل الكينونة je في الزمن الحاضر." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة الأكاديمية السلوفاكية الأجزل لـ (يمكن افتراض وجود علاقة وثيقة بين الظاهرتين):",
          options: ["Možno predpokladať úzku súvislosť medzi oboma javmi.", "Je môžeme predpokladať súvislosť.", "Podľa mňa si myslím, že súvislosť existuje.", "Určite na sto percent je súvislosť."],
          answerIndex: 0,
          explanationAr: "التركيب غير الشخصي (Možno predpokladať + Akuzatív) هو ذروة الأسلوب العلمي السلوفاكي الرصين.",
        },
      ],
    },
  ],
};
