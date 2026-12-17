import type { LanguageGrammarCurriculum } from "./types";

export const HU_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "hu",
  nameAr: "المجرية",
  nativeName: "Magyar",
  flag: "🇭🇺",
  dir: "ltr",
  overviewAr:
    "منهج قواعد المجرية (Magyar) الكامل من A1 إلى C2: لغة أورالية إلصاقية بلا جنس نحوي، تتميز بالتوافق الصائتي الثلاثي (خلفي، أمامي غير مدوّر، أمامي مدوّر)، وحذف فعل الكينونة (van) في الغائب الاسمي، ونظام التصريف المزدوج الفريد للفعل (التصريف النكرة Indefinite مقابل التصريف المعرّف Definite: látok egy házat ↔ látom a házat)، والحالات الـ18 والامتزاج في (-val/-vel)، وسوابق الفعل المتحركة (Igekötők) وبنية التركيز (Fókusz).",
  rules: [
    // ==================== A1 ====================
    {
      id: "hu-a1-no-gender-articles-vowel-harmony",
      level: "A1",
      titleAr: "غياب الجنس النحوي، وأدوات التعريف (a/az/egy)، والتوافق الصائتي الثلاثي",
      titleTarget: "Magánhangzó-harmónia és névelők",
      summaryAr: "لا تفرق المجرية بين مذكر ومؤنث (ő = هو/هي)، وتعتمد في لواحقها على توافق الحروف الصائتة الخلفية والأمامية والمدوّرة.",
      formulas: [
        { labelAr: "أدوات التعريف والتنكير", pattern: "a + ساكن (a ház = البيت) · az + علة (az alma = التفاحة) · egy (واحد/نكرة)" },
        { labelAr: "التوافق الصائتي (3 مجموعات)", pattern: "خلفي (a,á,o,ó,u,ú): -ban/-nak · أمامي غير مدور (e,é,i,í): -ben/-nek · أمامي مدور (ö,ő,ü,ű): -höz/-ön" },
      ],
      explanationAr: [
        "بما أن المجرية لغة إلصاقية، تمتلك كل لاحقة نسختين أو ثلاثاً: مثلاً لاحقة (في) تكون (-ban) للخلفية مثل Budapest → Budapesten، és ház → házban، وتكون (-ben) للأمامية مثل kert → kertben.",
        "وفي اللواحق ثلاثية الشكل مثل (-hoz / -hez / -höz = إلى عند)، يختار الصائت الأمامي المدوّر (ö, ő, ü, ű) نسخة (-höz): török → törökhöz، ismerős → ismerőshöz.",
      ],
      examples: [
        { target: "Az egyetem a város központjában van.", ar: "الجامعة تقع في وسط المدينة." },
        { target: "Ő egy nagyon jó barát, és Budapesten él.", ar: "هو/هي صديق جيد جداً ويعيش في بودابست." },
      ],
      mistakes: [
        { wrong: "a egyetem / az ház", right: "az egyetem / a ház", whyAr: "قبل الحرف الصائت تُستعمل az (az egyetem)، وقبل الحرف الساكن تُستعمل a (a ház)." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة التعريف واللاحقة المكانية الصحيحة لـ (iskola = مدرسة، بمعنى في المدرسة):",
          options: ["az iskolában", "a iskolában", "az iskoláben", "az iskolának"],
          answerIndex: 0,
          explanationAr: "تبدأ iskola بـ i (صائت) فتأخذ az، وتنتهي بـ a القصيرة التي تطول قبل اللاحقة إلى á، ومع وجود o/a تأخذ الخلفية -ban: az iskolában.",
        },
      ],
    },
    {
      id: "hu-a1-van-copula-zero-in-third-person",
      level: "A1",
      titleAr: "تصريف فعل الكينونة (lenni) وحذف (van) العجيب في الغائب!",
      titleTarget: "A létige (van) és elhagyása kijelentő mondatban",
      summaryAr: "قاعدة ذهبية مفاجئة: إذا كان الخبر اسماً أو صفة والفاعل غائباً (هو/هي/هم)، يُحذف فعل الكينونة (van / vannak) تماماً!",
      formulas: [
        { labelAr: "المتكلم والمخاطب (يُذكر دائماً)", pattern: "vagyok (أنا) · vagy (أنت) · vagyunk (نحن) · vagytok (أنتم)" },
        { labelAr: "الغائب مع صفة/اسم (محذوف Ø!)", pattern: "Péter orvos Ø. (بيتر طبيب) · A kávé finom Ø. (القهوة لذيذة) · Ők diákok Ø." },
        { labelAr: "الغائب مع مكان أو ملكية (يُذكر van!)", pattern: "Péter itt van (بيتر هنا!) · A könyv az asztalon van · Nincs itt (ليس هنا — نفي van هو nincs!)" },
      ],
      explanationAr: [
        "انتبه لهذه القاعدة الفارقة: في المتكلم والمخاطب تقول (Én diák vagyok = أنا طالب)، ولكن في الغائب تقول (Ő diák = هو طالب) ولا يجوز أبداً إضافة *van مع الاسم أو الصفة في الحاضر!",
        "تُستبقى (van) و (vannak) في الغائب في حالتين فقط: المكان/الوجود (Az asztalon van egy alma = على الطاولة تفاحة)، والملكية (Van egy kutyám = عندي كلب). ونفيهما هو (nincs / nincsenek) بينما نفي الاسم والصفة هو (nem)! نقول: Ő nem diák (هو ليس طالباً) ↔ Ő nincs itt (هو ليس هنا).",
      ],
      examples: [
        { target: "Magyar vagyok, de a barátom egyiptomi, és most Szegeden van.", ar: "أنا مجري، لكن صديقي مصري (بلا van!)، وهو الآن في سيغيد (مع مكان ← van!)." },
        { target: "Az idő sajnos nem jó, és sajnos senki nincs az irodában.", ar: "الطقس للأسف ليس جيداً (nem)، وللأسف لا أحد في المكتب (nincs)." },
      ],
      mistakes: [
        { wrong: "A ház nagyon szép van. / Ő nem van otthon.", right: "A ház nagyon szép. / Ő nincs otthon.", whyAr: "تُسقط van في الوصف والاسم بالغائب، ونفي الوجود المكاني لـ van هو nincs دائماً (لا *nem van)." },
      ],
      quiz: [
        {
          promptAr: "أي جملة مجرية صحيحة قواعدياً لـ (أختي معلمة، وهي الآن في المدرسة)؟",
          options: ["A nővérem tanár, és most az iskolában van.", "A nővérem tanár van, és most az iskolában.", "A nővérem tanár van, és most az iskolában van.", "A nővérem nem van tanár."],
          answerIndex: 0,
          explanationAr: "يُحذف van مع الخبر الاسمي (tanár)، ويُذكر وجوباً مع الظرف المكاني (az iskolában van).",
        },
      ],
    },
    {
      id: "hu-a1-accusative-t-and-plural-k",
      level: "A1",
      titleAr: "الجمع (-k) والمفعول به (-t) وتمديد الصائت القصير (a→á, e→é)",
      titleTarget: "Többes szám (-k) és tárgyeset (-t)",
      summaryAr: "علامة الجمع في المجرية هي (-k)، وعلامة المفعول به المباشر هي (-t)؛ وإذا انتهت الكلمة بـ a أو e القصيرتين تطولان قبل أي لاحقة!",
      formulas: [
        { labelAr: "تطويل آخر الكلمة (a → á، e → é)", pattern: "alma → almák (تفاح) / almát (مفعولاً) · kávé (طويلة أصلاً) → kávék / kávét" },
        { labelAr: "حرف الوصل بعد الساكن", pattern: "könyv → könyvek (كتب) / könyvet · ház → házak / házat · fiú → fiúk / fiút" },
        { labelAr: "مطابقة الصفة كخبر فقط لا قبل الاسم!", pattern: "a szép házak (البيوت الجميلة — بلا جمع على الصفة!) ↔ A házak szépek (البيوتُ جميلةٌ)" },
      ],
      explanationAr: [
        "بشرى رائعة في المجرية: الصفة عندما تسبق الاسم لا تأخذ لا جمعاً ولا علامة إعراب على الإطلاق! نقول: Látok két szép nagy házat (أرى بيتين كبيرين جميلين — لاحظ فقط házat أخذت -t والعدد két فرض المفرد على ház!).",
        "تذكّر قاعدة الأعداد المجرية المطابقة للتركية: بعد أي رقم أو كلمة كمية (két, öt, sok)، يبقى الاسم مفرداً دائماً! نقول két alma (تفاحتان) لا *két almák.",
      ],
      examples: [
        { target: "Veszek három piros almát és egy friss kenyeret.", ar: "أشتري ثلاث تفاحات حمراء وخبزاً طازجاً (بعد három يأتي المفرد المفعول almát)." },
        { target: "Ezek a régi épületek nagyon érdekesek.", ar: "هذه المباني القديمة مثيرة للاهتمام جداً (الخبر الجمع يطابق بالجمع: érdekesek)." },
      ],
      mistakes: [
        { wrong: "Látok pirosat almákat.", right: "Látok piros almákat.", whyAr: "الصفة الواقعة قبل الاسم لا تتغير نهائياً في العدد أو الإعراب." },
      ],
      quiz: [
        {
          promptAr: "ما الجمع والمفعول به لكلمة (kutya = كلب، لاحظ النهاية -a القصيرة)؟",
          options: ["kutyák / kutyát", "kutyak / kutyat", "kutyák / kutyáket", "kutyok / kutyot"],
          answerIndex: 0,
          explanationAr: "الحرف الأخير a القصير يطول وجوباً إلى á قبل لاحقة الجمع (-k) والمفعول (-t).",
        },
      ],
    },
    {
      id: "hu-a1-present-indefinite-conjugation",
      level: "A1",
      titleAr: "تصريف الحاضر النكرة (Alanyi ragozás) والأفعال الشاذة -ik",
      titleTarget: "Jelen idő: általános (alanyi) ragozás",
      summaryAr: "يُستعمل التصريف العام مع الأفعال اللازمة أو عند وجود مفعول نكرة (مثل: أقرأ كتاباً)، وهو الأساس في الحاضر.",
      formulas: [
        { labelAr: "النهايات العامة في الحاضر", pattern: "-ok/-ek/-ök (én) · -sz/-l (te) · Ø (ő) · -unk/-ünk (mi) · -tok/-tek/-tök (ti) · -nak/-nek (ők)" },
        { labelAr: "الأفعال المختومة بـ -ik (في الغائب)", pattern: "dolgozik (يعمل) · lakik (يسكن) · eszik (يأكل) · iszik (يشرب) · alszik (ينام)" },
      ],
      explanationAr: [
        "بما أن النهاية تحدد الشخص بوضوح (tanulok = أتعلم، tanulsz = تتعلم، tanul = يتعلم، tanulunk = نتعلم، tanultok = تتعلمون، tanulnak = يتعلمون)، يسقط الضمير المنفصل عادةً إلا عند المقابلة والتوكيد.",
        "وللأفعال المنتهية بـ s/sz/z/dz (مثل olvas = يقرأ، néz = ينظر)، تأخذ في المخاطب (te) اللاحقة (-ol/-el/-öl) بدلاً من (-sz) لتفادي ثقل النطق: olvasol (أنت تقرأ) لا *olvassz!",
      ],
      examples: [
        { target: "Budapesten lakom és egyetemre járok.", ar: "أسكن في بودابست وأذهب إلى الجامعة." },
        { target: "Mit csináltok este? — Olvasunk és zenét hallgatunk.", ar: "ماذا تفعلون في المساء؟ — نقرأ ونستمع إلى الموسيقى." },
      ],
      mistakes: [
        { wrong: "Te olvassz egy könyvet.", right: "Te olvasol egy könyvet.", whyAr: "الجذر المنتهي بـ s/sz/z يأخذ -ol/-el/-öl في المخاطب المفرد بدلاً من -sz." },
      ],
      quiz: [
        {
          promptAr: "ما تصريف الفعل (beszél = يتحدث، صائت أمامي é) مع الضمير mi (نحن)؟",
          options: ["beszélünk", "beszélunk", "beszélnek", "beszélek"],
          answerIndex: 0,
          explanationAr: "مع الحرف الأمامي é نختار اللاحقة الأمامية للمتكلمين: -ünk → beszélünk.",
        },
      ],
    },
    {
      id: "hu-a1-three-way-spatial-cases-overview",
      level: "A1",
      titleAr: "هندسة المكان الثلاثية (أين؟ إلى أين؟ من أين؟): نظام الـ 9 لواحق المكانية",
      titleTarget: "Helyhatározói ragok háromirányú rendszere",
      summaryAr: "المجرية تقسّم المكان كالمكعب إلى ثلاث دوائر (الداخل، السطح، الجوار)، ولكل منها ثلاث جهات (سكون، دخول، خروج) = 9 لواحق!",
      formulas: [
        { labelAr: "1. داخل حيز مغلق (في/إلى/من)", pattern: "-ban/-ben (في الداخل) · -ba/-be (إلى الداخل) · -ból/-ből (من الداخل)" },
        { labelAr: "2. على السطح (وأغلب مدن المجر!)", pattern: "-on/-en/-ön (على) · -ra/-re (إلى على) · -ról/-ről (من على)" },
        { labelAr: "3. عند شخص أو مبنى (جوار)", pattern: "-nál/-nél (عند) · -hoz/-hez/-höz (إلى عند) · -tól/-től (من عند)" },
      ],
      explanationAr: [
        "احفظ القاعدة المجرية الظريفة للمدن والدول: كل الدول الأجنبية ومعظم المدن خارج المجر تأخذ لاحقة الداخل (Egyiptomban, Londonban, Párizsban)، بينما *غالبية المدن داخل المجر* (مثل Budapesten, Szegeden, Debrecenben — استثناء!) تأخذ لاحقة السطح (-on/-en/-ön) باستثناء بعضها مثل Egerben و Győrben!",
        "وبما أن لاحقة (-ba/-be = إلى) غير (-ban/-ben = في)، احرص على التفرقة بين السكون والحركة: A szobában vagyok (أنا في الغرفة) ↔ Bemegyek a szobába (أدخل إلى الغرفة).",
      ],
      table: {
        titleAr: "نظام اللواحق المكانية التسع",
        headers: ["العلاقة", "أين؟ (Hol?)", "إلى أين؟ (Hová?)", "من أين؟ (Honnan?)"],
        rows: [
          ["داخل الحيز", "-ban / -ben", "-ba / -be", "-ból / -ből"],
          ["على السطح", "-on / -en / -ön / -n", "-ra / -re", "-ról / -ről"],
          ["بجوار / عند", "-nál / -nél", "-hoz / -hez / -höz", "-tól / -től"],
        ],
      },
      examples: [
        { target: "Kiveszem a kulcsot a táskából, és leteszem az asztalra.", ar: "أُخرج المفتاح من الحقيبة (-ból) وأضعه على الطاولة (-ra)." },
        { target: "Ma orvoshoz megyek, aztán hazautazom Szegedről.", ar: "اليوم أذهب إلى الطبيب (-hoz)، ثم أسافر عائداً من سيغيد (-ről)." },
      ],
      mistakes: [
        { wrong: "Megyek az egyetemben.", right: "Megyek az egyetemre.", whyAr: "الفعل megyek (أذهب) يدل على الحركة لوجهة، والجامعة كالسطح المفتوح تأخذ -ra/-re (وحتى في الداخل تكون -ba/-be لا -ban/-ben!)." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول: (أذهب إلى برلين Berlin)؟",
          options: ["Berlinbe megyek.", "Berlinben megyek.", "Berlinből megyek.", "Berlinnál megyek."],
          answerIndex: 0,
          explanationAr: "الذهاب لوجهة داخل مدينة أجنبية يأخذ لاحقة الحركة إلى الداخل: -be (بسبب الصائت الأمامي i/e).",
        },
      ],
    },
    // ==================== A2 ====================
    {
      id: "hu-a2-definite-conjugation-alanyi-vs-targyas",
      level: "A2",
      titleAr: "العبقرية المجرية: التصريف المزدوج للفعل (المعرّف Tárgyas مقابل النكرة Alanyi)",
      titleTarget: "Határozott (tárgyas) és határozatlan (alanyi) ragozás",
      summaryAr: "لا يتغير الفعل في المجرية بحسب الفاعل فحسب، بل يغيّر نهايته كلياً حسب *تعريف المفعول به*! (Olvasok egy könyvet ↔ Olvasom a könyvet).",
      formulas: [
        { labelAr: "التصريف المعرّف (Tárgyas) عندما يكون المفعول:", pattern: "1) بأداة تعريف (a/az) · 2) اسم علم (Pétert) · 3) إشارة (ezt/azt) · 4) مملوكاً (a házamat) · 5) غائباً محذوفاً (Látom = أراه)" },
        { labelAr: "نهايات المعرّف في الحاضر", pattern: "-om/-em/-öm (én) · -od/-ed/-öd (te) · -ja/-i (ő) · -juk/-jük (mi) · -játok/-itek (ti) · -ják/-ik (ők)" },
      ],
      explanationAr: [
        "نقطة فارقة تهتدي بها في كل جملة متعدية مجرية: هل المفعول به نكرة (egy könyvet, sokat, valamit, semmit, kit?) أم لا يوجد مفعول أصلاً؟ ← استعمل التصريف النكرة (látok, látsz, lát, látunk).",
        "هل المفعول به معرّف (a könyvet, ezt a filmet, Annát, őt, őket، أو جملة أن/أنّ bahwa/hogy)؟ ← استعمل التصريف المعرّف (látom, látod, látja, látjuk, látjátok, látják)! تحذير: مع ضمائر المخاطب والمتكلم كمفعول به (engem = إيّاي، téged = إيّاك)، نستخدم التصريف *النكرة* (Ő lát engem) — إلا أنا لـ أنت فيكون (-lak/-lek): Szeretlek (أحبك أنت!).",
      ],
      examples: [
        { target: "Kérek egy kávét, de nem kérem a cukrot.", ar: "أطلب قهوةً (نكرة ← kérek)، لكنني لا أطلب السكرَ (معرّف ← kérem)." },
        { target: "Nagyon szeretem ezt a várost, és jól ismerem a történelmét.", ar: "أحب هذه المدينة كثيراً (ezt ← szeretem)، وأعرف تاريخها جيداً (مملوك ← ismerem)." },
      ],
      mistakes: [
        { wrong: "Olvasok a könyvet.", right: "Olvasom a könyvet.", whyAr: "بوجود أداة التعريف (a) على المفعول، يجب استخدام التصريف المعرّف (olvasom) لا النكرة (olvasok)." },
      ],
      quiz: [
        {
          promptAr: "اختر الفعل الصحيح للمفعول المعرّف: Ők nagyon jól ___ (ismer = يعرف) Budapestet.",
          options: ["ismerik", "ismernek", "ismerjük", "ismeri"],
          answerIndex: 0,
          explanationAr: "اسم العلم (Budapestet) مفعول معرّف، وصيغة (ők) مع صائت أمامي في التصريف المعرّف هي -ik: ismerik.",
        },
      ],
    },
    {
      id: "hu-a2-past-tense-t-and-tt",
      level: "A2",
      titleAr: "الزمن الماضي (Múlt idő: -t / -tt) في التصريفين النكرة والمعرّف",
      titleTarget: "Múlt idő képzése és ragozása",
      summaryAr: "يُصاغ الماضي بعلامة (-t-) أو (-tt-) موحدة، ثم تلحق به نهايات الشخصين في التصريف النكرة والمعرّف.",
      formulas: [
        { labelAr: "علامة الماضي", pattern: "-t (بعد j, l, ly, n, ny, r: tanultam) · -ott/-ett/-ött (بعد ساكنين أو -t: játszottam, értettem) · -t / -tt في الغائب" },
        { labelAr: "نهايات الماضي (نكرة ↔ معرّف)", pattern: "én: -am/-em | te: -ál/-él ↔ -ad/-ed | ő: -t/-ott ↔ -ta/-te | mi: -unk/-ünk ↔ -tuk/-tük" },
      ],
      explanationAr: [
        "ليس في المجرية إلا زمن ماضٍ واحد في الاستخدام المعاصر (يدل على الماضي البسيط والتام معاً)!",
        "تذكّر أن فعل الكينونة في الماضي (volt) يتصرف ببساطة دون حذف في الغائب! voltam (كنتُ)، voltál (كنتَ)، volt (كان/كانت)، voltunk، voltatok، voltak. ونفيه بـ nem مباشرة: Nem volt otthon (لم يكن في البيت).",
      ],
      examples: [
        { target: "Tegnap megnéztem a filmet, amelyről korábban beszéltél.", ar: "أمس شاهدتُ الفيلم (معرف ← megnéztem) الذي تحدثتَ عنه سابقاً (نكرة ← beszéltél)." },
        { target: "Tavaly nyáron nem voltunk külföldön, hanem itthon pihentünk.", ar: "في الصيف الماضي لم نكن في الخارج (nem voltunk)، بل استرحنا في الوطن." },
      ],
      mistakes: [
        { wrong: "Tegnap ő nem nincs itt.", right: "Tegnap ő nem volt itt.", whyAr: "كلمة nincs تخص الحاضر فقط؛ أما نفي الكينونة/الوجود في الماضي فهو nem volt." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول: (هل قرأتَ الكتابَ a könyvet؟) باستخدام olvas (قرأ) في الماضي المعرّف؟",
          options: ["Elolvastad a könyvet?", "Elolvastál a könyvet?", "Elolvastalak a könyvet?", "Olvasod a könyvet tegnap?"],
          answerIndex: 0,
          explanationAr: "المخاطب (te) في الماضي المعرّف يأخذ (-tad/-ted): Elolvastad.",
        },
      ],
    },
    {
      id: "hu-a2-possession-nekem-van-and-suffixes",
      level: "A2",
      titleAr: "نظام الملكية المجري (Birtoklás): اللواحق على المملوك وتركيب (Nekem van)",
      titleTarget: "Birtokos személyjelek és a «nekem van» szerkezet",
      summaryAr: "لا تملك المجرية فعلاً بمعنى (يملك have)؛ بل تقول (لديّ يوجد...) وتلصق لاحقة المالك بآخر الشيء المملوك نفسه!",
      formulas: [
        { labelAr: "لواحق الملكية على الاسم المفرد", pattern: "-m (لي) · -d (لك) · -a/-e/-ja/-je (له/لها) · -nk (لنا) · -tok/-tek/-tök (لكم) · -uk/-ük/-juk/-jük (لهم)" },
        { labelAr: "صياغة جملة التملك", pattern: "(Nekem) van egy autóm / (Péternek) van két gyereke (لاحظ: المالك بـ -nak/-nek!)" },
      ],
      explanationAr: [
        "بما أن اللواحق توضّح المالك (autóm = سيارتي، autód = سيارتك، autója = سيارته)، لا يُذكر الضمير (az én) إلا للتوكيد!",
        "وعندما يكون المملوكُ جمعاً، يدخل الحرف (-i-) قبل لاحقة الملكية! مثلاً: könyvem (كتابي) ↔ könyveim (كتبي)، barátja (صديقه) ↔ barátai (أصدقاؤه). ولا نستخدم أبداً علامة الجمع (-k) مع لاحقة الملكية!",
      ],
      examples: [
        { target: "Van egy új telefonom, de a régi barátaim még a másik számomat hívják.", ar: "لدي هاتف جديد (telefonom)، لكن أصدقائي القدامى (barátaim: -i- للجمع لا -k!) ما زالوا يتصلون برقمي الآخر." },
        { target: "Annak a lánynak nagyon szép hangja van.", ar: "لتلك الفتاة (lánynak) صوتٌ جميل جداً (hangja)." },
      ],
      mistakes: [
        { wrong: "A könyvkem / A barátkaim.", right: "A könyveim / A barátaim.", whyAr: "جمع المملوك يُصاغ بعلامة الملكية الجمع (-i- / -ai- / -ei-) ولا يجتمع أبداً مع جمع (-k)." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول: (لديهم بيت nagy ház كبير؟ أو فقط بيتهم هم) باستخدام ház ولاحقة (ők = هم)؟",
          options: ["a házuk", "a házjukuk", "az ők házak", "a házunk"],
          answerIndex: 0,
          explanationAr: "لاحقة الملكية لـ (ők = هم) في المفرد الخلفي هي -uk (أو -juk بعد صوت معين): a házuk.",
        },
      ],
    },
    {
      id: "hu-a2-instrumental-val-vel-assimilation",
      level: "A2",
      titleAr: "إعراب الأداة والمعية (-val/-vel) وقانون الإدغام الساحر!",
      titleTarget: "Eszköz- és társhatározó (-val/-vel) és hasonulás",
      summaryAr: "اللاحقة (-val/-vel = مع / بواسطة) تغيّر حرف (v) ليطابق الحرف الساكن الأخير في الكلمة فيصبح حرفاً مشدداً!",
      formulas: [
        { labelAr: "بعد حرف علة (يبقى v)", pattern: "autó + val = autóval (بالسيارة) · kávé + val = kávéval (مع قهوة)" },
        { labelAr: "بعد حرف ساكن (ينقلب v إلى نفس الساكن!)", pattern: "vonat + val = vonattal (بالقطار) · kéz + vel = kézzel (باليد) · Péter + vel = Péterrel" },
      ],
      explanationAr: [
        "نفس قاعدة الإدغام الكامل هذه تنطبق على لاحقة (حتى / كـ) (-vá/-vé): مثلاً: vízzé válik (يتحول إلى ماء)، boldoggá tesz (يجعله سعيداً).",
        "وفي الحرفين المركبين (sz, zs, cs, gy, ny, ty) عند الإدغام في المجرية، يُضاعف فقط الحرف الأول من الزوج! مثلاً: busszal (من busz + val = بالحافلة)، barátsággal (من barátság + val)، narancs + val = naranccsal!",
      ],
      examples: [
        { target: "Mindennap busszal és villamossal járok dolgozni a kollégámmal.", ar: "كل يوم أذهب للعمل بالحافلة والترام مع زميلي (busz→busszal، villamos→villamossal، kolléga→kollégámmal!)." },
        { target: "Tejjel és mézzel iszom a teát.", ar: "أشرب الشاي بالحليب والعسل (tej→tejjel، méz→mézzel)." },
      ],
      mistakes: [
        { wrong: "buszval / buszzal / vonatval", right: "busszal / vonattal", whyAr: "يجب إدغام v في الساكن السابق؛ وتشديد الحرف المركب sz في الإملاء المجري يكتب ssz لا szsz." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة السليمة لمعنى: (بقلم toll = tol-l + val؟ انتبه يوجد ll مسبقاً فلا نكتب ثلاثة l!):",
          options: ["tollal", "tolllal", "tollval", "tollel"],
          answerIndex: 0,
          explanationAr: "عندما ينتهي الاسم أصلاً بحرف مضعّف مثل toll، تُضاف -al فقط لتجنب تتابع ثلاثة حروف ساكنة متطابقة: tollal.",
        },
      ],
    },
    {
      id: "hu-a2-verbal-prefixes-igekotok-separation",
      level: "A2",
      titleAr: "سوابق الفعل المتحركة (Igekötők: meg-, ki-, be-, fel-, le-, el-) وقانون انفصالها",
      titleTarget: "Igekötők használata és elválása",
      summaryAr: "تحدد السابقة اتجاه الفعل أو تمامه (tanul = يدرس ↔ megtanul = يتعلم ويتقن)، ولكنها تنفصل وتقفز خلف الفعل في النفي والأمر والتركيز!",
      formulas: [
        { labelAr: "حالة التلاصق (جملة عادية)", pattern: "Befejezem a munkát (أُنهي العمل) · Megérkezett a vonat" },
        { labelAr: "حالة الانفصال (نفي / سؤال استفهامي / أمر / فوكوس!)", pattern: "Nem fejezem be · Mikor érkezett meg? · Ne menj el! · A barátom hívott fel (توكيد على الفاعل!)" },
        { labelAr: "في الوسط مع فعل ناقص/مستقبل", pattern: "Be akarok menni · Meg fogom nézni (السابقة ← الناقص ← المصدر!)" },
      ],
      explanationAr: [
        "هذه من أروع قواعد المجرية دلالة: إذا قلت (Péter hívott fel = بيتر تحديداً هو الذي اتصل)، فإن قفز (fel) خلف الفعل يكشف أن المعلومة المؤكدة هي الكلمة الواقعة قبل الفعل مباشرة (الفوكوس / Fókusz).",
        "وفي المستقبل مع (fog) والأفعال الناقصة (akar, tud, szeretne, kell)، تدخل كلمة الوسط بين السابقة والفعل: Meg fogjuk oldani (سوف نحلّها).",
      ],
      examples: [
        { target: "Felhívtam a nővéremet, de nem vette fel a telefont.", ar: "اتصلتُ بأختي (felhívtam متصلة)، لكنها لم تردّ على الهاتف (بسبب nem انفصلت fel لتأتي خلف الفعل!)." },
        { target: "Ki kell nyitnunk az ablakot, mert meleg van.", ar: "يجب أن نفتح النافذة (تتوسط kell بين ki والمصدر kinyitnunk؟ بل ki + kell + nyitnunk)." },
      ],
      mistakes: [
        { wrong: "Nem felhívtam őt.", right: "Nem hívtam fel őt.", whyAr: "وجود أداة النفي nem أو أي أداة استفهام أو فوكوس يفرض انفصال السابقة وانتقالها إلى ما بعد الفعل المصرف." },
      ],
      quiz: [
        {
          promptAr: "اختر الترتيب السليم في المستقبل مع (fog) والسابقة (meg) لفعل (vesz = يشتري): (سأشتريه):",
          options: ["Meg fogom venni.", "Fogom megvenni.", "Megvenni fogom.", "Nem meg fogom venni."],
          answerIndex: 0,
          explanationAr: "السابقة (Meg) تسبق الفعل المساعد (fogom)، ويأتي المصدر مجرداً (venni) في النهاية.",
        },
      ],
    },
    // ==================== B1 ====================
    {
      id: "hu-b1-conditional-na-ne-nak-nek",
      level: "B1",
      titleAr: "صيغة الشرط والطلب اللطيف (Feltételes mód: -na / -ne / -ná / -né)",
      titleTarget: "Feltételes mód jelen időben és a «ha» kötőszó",
      summaryAr: "تُصاغ الفرضية والطلب المهذب في التصريفين النكرة والمعرّف بإدراج (-na/-ne/-ná/-né) قبل نهايات الضمائر، مع وجود الفعل (lenne) لـ van.",
      formulas: [
        { labelAr: "التصريف النكرة (Alanyi)", pattern: "-nék (أنا — لاحظ é دائماً حتى للخلفي!) · -nál/-nél · -na/-ne · -nánk/-nénk · -nátok/-nétek · -nának/-nének" },
        { labelAr: "التصريف المعرّف (Tárgyas)", pattern: "-nám/-ném · -nád/-néd · -ná/-né · -nánk/-nénk · -nátok/-nétek · -nák/-nék" },
      ],
      explanationAr: [
        "سرّ مهم للتمييز في المتكلم المفرد: (várnék = كنتُ سأنتظر شيئاً ما — نكرة) مقابل (várnám = كنت سأنتظره — معرّف)! لاحظ أن (-nék) في المتكلم المفرد النكرة تأخذ é الأمامية مع كل الأفعال (مثل: tudnék, mennék, szeretnék) بلا استثناء للتوافق الصائتي، وذلك لعدم التباسها بـ (-nák) للجمع المعرّف!",
        "وفي الجملة الشرطية (Ha = لو)، تستخدم المجرية صيغة الشرط في كل من فعل الشرط وجوابه: Ha sok pénzem lenne, utaznék (لو كان معي مال كثير لسافرتُ).",
      ],
      examples: [
        { target: "Szeretnék egy jegyet venni, és szívesen megnézném a várost is.", ar: "أود شراء تذكرة (نكرة: szeretnék)، ويسعدني مشاهدة المدينة أيضاً (معرف: megnézném)." },
        { target: "Ha több időnk volna / lenne, gyakrabban találkoznánk.", ar: "لو كان لدينا وقت أكثر، لالتقينا بتكرار أكبر." },
      ],
      mistakes: [
        { wrong: "Ha van időm, elmennék.", right: "Ha lenne időm, elmennék.", whyAr: "الشرط الافتراضي يتطلب صيغة الشرط (lenne / volna) في شطري الشرط والجواب معاً." },
      ],
      quiz: [
        {
          promptAr: "أي صيغة للمتكلم المفرد صحيحة لطلب فنجان قهوة مهذب (أودُّ / szeret-)؟",
          options: ["Szeretnék egy kávét kérni.", "Szeretném egy kávét kérni.", "Szeretnám egy kávét kérni.", "Szeretne egy kávét kérni."],
          answerIndex: 0,
          explanationAr: "المفعول به (egy kávét) نكرة، لذا نختار التصريف النكرة للمتكلم المفرد: szeretnék.",
        },
      ],
    },
    {
      id: "hu-b1-imperative-subjunctive-j-mode",
      level: "B1",
      titleAr: "صيغة الأمر والالتماس (Felszólító mód: -j-) وموقع الضمير بعد hogy",
      titleTarget: "Felszólító mód (-j-) és a «hogy» célhatározói használata",
      summaryAr: "لا تقتصر صيغة (-j-) على الأمر المباشر فقط؛ بل هي نفسها صيغة الالتماس بعد (hogy = لكي / أن) مع جميع الضمائر!",
      formulas: [
        { labelAr: "التكوين الأساسي (+ -j- وإدغامه)", pattern: "vár → várj! (انتظر) · néz → nézz! · olvas → olvass! · megy → menj! · lesz → légy!" },
        { labelAr: "تأثير s/sz/z/t بعد -j-", pattern: "s+j → ss · sz+j → ssz (tesz→tegyél) · t بعد ساكن + j → ts (tart→tarts!) · t بعد صائت + j → ss (mutat→mutass!)" },
        { labelAr: "النهي والأمر في الغائب والمتكلم", pattern: "Ne menj el! (لا تذهب) · Menjünk! (لنذهب!) · Kérem, hogy várjon! (أرجو أن تنتظر حضرتك)" },
      ],
      explanationAr: [
        "كما في التشيكية (aby) والإسبانية (subjuntivo)، إذا طلبت أو نصحت أو أردت أن يفعل شخص آخر شيئاً، يجب استخدام صيغة Felszólító mód بعد (hogy)! نقول: Azt akarom, hogy gyere ide (أريدك أن تأتي إلى هنا — لا *hogy jössz!).",
        "وتذكّر أن أداة النهي والالتماس المنفي هي دائماً (ne)، وليست (nem)! فتقول: Ne felejtsd el! (لا تنسَهُ — لاحظ وجود السابقة el بعد الفعل المنهي!).",
      ],
      examples: [
        { target: "Kérlek, mondd el az igazat, és ne haragudj rám!", ar: "أرجوك، قل الحقيقة (mondd معرّفة للمفعول الحقيقة)، ولا تغضب مني (ne + أمر)!" },
        { target: "Fontos, hogy időben megérkezzünk az állomásra.", ar: "من المهم أن نصل في الموعد إلى المحطة." },
      ],
      mistakes: [
        { wrong: "Nem menj oda! / Azt kérem, hogy segítesz nekem.", right: "Ne menj oda! / Azt kérem, hogy segíts nekem.", whyAr: "النهي يستعمل ne دائماً، والطلب بعد hogy يفرض صيغة Felszólító mód (segíts لا segítesz)." },
      ],
      quiz: [
        {
          promptAr: "كيف تنهى شخصاً بأسلوب الجمع أو الاحترام: (لا تشربوا هذا الماء! — iszik ← igyál / igyon / igyatok)؟",
          options: ["Ne igyák meg ezt a vizet! / Ne igyatok!", "Nem isztok ezt a vizet!", "Ne iszik ezt a vizet!", "Nem igyatok ezt a vizet!"],
          answerIndex: 0,
          explanationAr: "في الأمر والنهي يُستخدم ne + صيغة Felszólító mód (للجمع igyatok أو للاحترام المعرف igyák).",
        },
      ],
    },
    {
      id: "hu-b1-postpositions-nevutok-and-personal-pronouns",
      level: "B1",
      titleAr: "الظروف المؤخرة (Névutók: alatt, előtt, után, mellett) وتصريفها مع الضمائر",
      titleTarget: "Névutók és személyragozott névutók",
      summaryAr: "تقع حروف الجر المجرية *بعد* الاسم (az asztal alatt = تحت الطاولة)، لكنها عندما تتصل بالضمائر تصطبغ بلواحق الملكية (alattam = تحتي)!",
      formulas: [
        { labelAr: "أشهر Névutók ثلاثية الحركة", pattern: "alatt / alá / alól (تحت) · fölött / fölé / fölül (فوق) · előtt / elé / elől (أمام) · mögött / mögé / mögül (خلف)" },
        { labelAr: "مع الضمائر الشخصية (تلحق به لاحقة الملكية!)", pattern: "mellettem (بجانبي) · előtted (أمامك) · utána (بعده) · nélkülünk (بدوننا) · miattatok (بسببكم)" },
      ],
      explanationAr: [
        "لا تقبل اللغات الفصحى قول *én alatt (تحتي أنا)! بل يجب إلصاق نهاية الملكية على الظرف نفسه: (én) alattam، (te) melletted، (ő) mögötte، (mi) közöttünk (بيننا).",
        "وكذلك الحال مع اللواحق الإعرابية نفسها عندما تجتمع بالضمائر! فلا يوجد *én-ban بل: bennem (فيّ)، benned (فيك)، benne (فيه)؛ و rajtam (عليّ)، velem (معي)، tőlem (مني)، nekem (لي)، rólam (عني)!",
      ],
      examples: [
        { target: "A kutya az asztal alól kifutott, és leült mellettem.", ar: "ركض الكلب من تحت الطاولة (alól) وجلس بجانبي (mellettem)." },
        { target: "Velem jössz, vagy nélkülem mész moziba?", ar: "هل تأتي معي أم تذهب إلى السينما بدوني؟" },
      ],
      mistakes: [
        { wrong: "Én mellett ülsz / Én-vel jössz.", right: "Mellettem ülsz / Velem jössz.", whyAr: "الظروف المؤخرة واللواحق الإعرابية تأخذ لواحق الملكية عند دخولها على الضمائر الشخصية." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول: (أنتظر أمامك! أمام = előtt)؟",
          options: ["Előtted várok.", "Te előtt várok.", "Előttben várok.", "Teelőtt várok."],
          answerIndex: 0,
          explanationAr: "تلحق لاحقة المخاطب (-ed) بالظرف المؤخر előtt لتصبح előtted.",
        },
      ],
    },
    {
      id: "hu-b1-modal-infinitive-kell-lehet-hat-het",
      level: "B1",
      titleAr: "القدرة والإذن (-hat/-het) وتركيب الوجوب (kell + مصدر بلاحقة شخصية)",
      titleTarget: "Hatórag (-hat/-het) és a «kell» személyragozott főnévi igeneve",
      summaryAr: "تصنع المجرية فعل الاستطاعة والإذن بإدراج (-hat/-het) داخل الفعل نفسه، وتصرّف المصدر بعد (kell = يجب) بلواحق الملكية!",
      formulas: [
        { labelAr: "لاحقة الإمكانية/الإذن (-hat/-het)", pattern: "bemegyek → bemehetek (هل يمكنني الدخول؟) · olvashatod (يمكنك قراءته)" },
        { labelAr: "الوجوب مع فاعل محدد (-nom/-nod/-nia/-nunk/-notok/-niuk)", pattern: "(Nekem) mennem kell (يجب أن أذهب) · (Neked) tanulnod kell (يجب أن تدرس)" },
      ],
      explanationAr: [
        "ميزة رائعة وفريدة للمجرية: بدلاً من فعلين مثل can go، تدمج (-hat/-het) داخل جذر الفعل ليصبح فعلاً واحداً قابل التصريف في الحاضر والماضي والشرط: Mehetek? (هل يُسمح لي بالذهاب؟)، Nem ehetünk itt (لا يُسمح لنا بالأكل هنا)، Segíthetnél! (كان بإمكانك المساعدة!).",
        "ومع كلمة الوجوب الجامدة (kell) أو التقييم (szabad, tilos, érdemes, jó)، تضع المالك في حالة (-nak/-nek) وتصرّف *المصدر* نفسه بعلامات الشخص (-nom, -nod, -nia, -nunk, -notok, -niuk): Nekünk indulnunk kell!",
      ],
      examples: [
        { target: "Bocsánat, bejöhetek? Sajnos most azonnal el kell mennem.", ar: "عذراً، هل يمكنني الدخول (bejöhetek)؟ للأسف يجب أن أغادر فوراً (el kell mennem)." },
        { target: "Holnap korán kell kelnünk, mert nyolckor kezdődik az előadás.", ar: "غداً يجب أن نستيقظ مبكراً (kelnünk)، لأن المحاضرة تبدأ في الثامنة." },
      ],
      mistakes: [
        { wrong: "Én kell menni most.", right: "(Nekem) most mennem kell.", whyAr: "كلمة kell تبقى جامدة في المفرد الغائب، والشخص الواجب عليه الفعل يظهر على المصدر (-nem) أو بضمير (-nak/-nek)." },
      ],
      quiz: [
        {
          promptAr: "اختر الصياغة الصحيحة لمعنى: (يجب عليهم الانتظار várni قليلاً):",
          options: ["(Nekik) várniuk kell egy kicsit.", "Ők kellenek várni egy kicsit.", "Ők várni kell egy kicsit.", "Nekik várniok kellettek."],
          answerIndex: 0,
          explanationAr: "مع الضمير ők نضع المالك (Nekik) ونصرف المصدر بلاحقة الجمع (-niuk): várniuk kell.",
        },
      ],
    },
    {
      id: "hu-b1-relative-clauses-aki-ami-amely",
      level: "B1",
      titleAr: "الأسماء الموصولة (aki, ami, amely) والربط المزدوج بـ (az..., aki...)",
      titleTarget: "Vonatkozó névmások (aki, ami, amely)",
      summaryAr: "تفصل المجرية بوضوح بين العاقل (aki) وغير العاقل غير المحدد أو الجملة (ami) والشيء المحدد المعرّف (amely)، مع الإشارة إليه في الرئيسية بـ (az).",
      formulas: [
        { labelAr: "الاختيار الدقيق", pattern: "aki (مَن / الذي للعاقل) · ami (ما / الذي لغير العاقل العام أو الجملة) · amely / amelyik (الذي لاسم بعينه في الفصحى)" },
        { labelAr: "تطابق الإعراب والإشارة المسبقة", pattern: "Az a fiú, akit láttál (ذاك الصبي الذي رأيتَه) · Arról beszélek, amit mondtál (أتحدث عما قلتَه)" },
      ],
      explanationAr: [
        "انتبه لهذه القاعدة المجرية المتقنة: إذا كان الاسم الموصول معرفاً بضمير أو متضمناً داخل حرف جر في الجملة الرئيسية، تضعه المجرية في صيغة إشارة مقابلة في الرئيسية (az, azt, arról, annak): Azokat a könyveket olvasom, amelyek az asztalon vannak.",
        "وفي الحديث العادي كثيراً ما ينوب (ami) عن (amely) للأشياء الملموسة، لكن في الكتابة الرسمية والأدبية يُعد (amely) أدق بكثير عند الرجوع إلى اسم معين واضح، بينما يُترك (ami) للجمل والأفكار والمجهول (Minden, ami jó).",
      ],
      examples: [
        { target: "Az az ember, akivel tegnap találkoztam, kiváló mérnök.", ar: "ذلك الشخص الذي التقيتُ به أمس (akivel)، مهندس ممتاز." },
        { target: "Ez az a város, amelyről annyi szépet hallottam.", ar: "هذه هي تلك المدينة التي سمعتُ عنها الكثير من الجمال." },
      ],
      mistakes: [
        { wrong: "A könyv, akit vettem, nagyon jó.", right: "A könyv, amelyet / amit vettem, nagyon jó.", whyAr: "الاسم الموصول aki مخصص حصراً للأشخاص العاقلين؛ للأشياء نستخدم amely أو ami." },
      ],
      quiz: [
        {
          promptAr: "اختر الاسم الموصول المعرَب الصحيح: (الفتاة التي أعطيتُها الزهرة = a lány, ___ odaadtam a virágot):",
          options: ["akinek", "akit", "amelynek", "amelyiket"],
          answerIndex: 0,
          explanationAr: "الفتاة عاقلة والمجرور لـ (إلى) يتطلب حالة Dativ (-nek): akinek.",
        },
      ],
    },
    // ==================== B2 ====================
    {
      id: "hu-b2-causative-tat-tet-and-reflexive-passive",
      level: "B2",
      titleAr: "الأفعال السببية (-tat/-tet) والأفعال المطاوعة غير المباشرة (-ódik / -va van)",
      titleTarget: "Műveltető igék (-tat/-tet) és a szenvedő kifejezése",
      summaryAr: "كيف تعبّر عن أنك جعلت شخصاً آخر ينجز لك العمل (مثل: حلقتُ شعري عند الحلاق = hajat vágattam) وكيف تصوغ المبني للمجهول المعاصر!",
      formulas: [
        { labelAr: "الفعل السببي (Műveltetés)", pattern: "جذر + -at/-et (أو -tat/-tet بعد صائت أو t/ساكنين) | javít → javíttatok (أجعلهم يصلحونه)" },
        { labelAr: "حالة الشخص المنفّذ", pattern: "الفعل اللازم ← مفعول (-t) · الفعل المتعدي ← (-val/-vel): megírattam vele a levelet" },
        { labelAr: "المبني للمجهول المعاصر", pattern: "غائب جمع محايد (Megírták a levelet) · أو حالة النتيجة: A levél meg van írva (-va/-ve + van)" },
      ],
      explanationAr: [
        "بما أن المجرية المعاصرة قد هجرت تقريباً صيغة المجهول الكلاسيكية (-tatik/-tetik) إلا في التعبيرات المحفوظة (születik وُلد، adatik يُعطى)، فإنها تعوض عنه بثلاث طرق عبقرية: 1) وضع الفعل في الغائب الجمع دون فاعل (Ellopták az autómat = سُرقت سيارتي)، 2) أفعال المطاوعة بـ (-ódik/-ődik) مثل Az ajtó kinyílik / bezáródik، 3) صيغة الحال الناتجة (-va/-ve + van): Az ablak nyitva van / A számla ki van fizetve.",
        "وفي الفعل السببي (-tat/-tet)، تذكّر الفارق بين (mostam a kocsit = غسلتُ السيارة بنفسي) و (mosattam a kocsit = أرسلتُ السيارة لتُغسل عند المغسلة!).",
      ],
      examples: [
        { target: "Tegnap levágattam a hajamat, és megjavíttattam a biciklimet a szerelővel.", ar: "أمس قصصتُ شعري (لدى الحلاق) وأصلحتُ دراجتي لدى المصلّح (-val!)." },
        { target: "A múzeum már zárva van, de a kiállítás holnap megtekinthető lesz.", ar: "المتحف مغلق بالفعل الآن (zárva van)، لكن المعرض سيكون متاحاً للمشاهدة غداً." },
      ],
      mistakes: [
        { wrong: "A ház építve volt 1990-ben általuk (ترجمة حرفية للإنجليزية).", right: "A házat 1990-ben építették.", whyAr: "لوصف الحدث نفسه في الماضي تفضل المجرية الغائب الجمع المجهول الفاعل (építették) لا تركيب (-va volt) الذي يصف الحالة الناتجة الدائمة." },
      ],
      quiz: [
        {
          promptAr: "ما المعنى الدقيق للجملة: (Új ruhát varratok a szabóval)؟",
          options: ["أخيطُ ثوباً جديداً عند الخيّاط (أجعله يخيطه لي)", "أخيط ثوباً جديداً بيدي بنفسي", "أبيع ثوباً جديداً للخياط", "الخياط يشتري ثوباً مني"],
          answerIndex: 0,
          explanationAr: "اللاحقة (-at/-tat) في varratok تصنع الفعل السببي (أجعل الخياط يخيطه).",
        },
      ],
    },
    {
      id: "hu-b2-adverbial-participle-va-ve-and-participles",
      level: "B2",
      titleAr: "الصفات الفعلية (-ó/-ő, -ott/-ett, -andó/-endő) والحال الفعلية (-va/-ve)",
      titleTarget: "Igenevek: melléknévi (ó/ő, t/tt, andó/endő) és határozói (-va/-ve)",
      summaryAr: "أربعة أشكال مختصرة تغنيك عن جمل (الذي) و(بينما) في المجرية: الفاعل الآن (-ó)، المفعول التام (-t/-tt)، المستقبل الواجب (-andó)، والحال (-va/-ve).",
      formulas: [
        { labelAr: "حاضر (-ó/-ő): من يفعل الآن", pattern: "az alvó gyerek (الطفل النائم) · a gyorsan fejlődő város" },
        { labelAr: "ماضٍ (-t/-tt): المنجز/الواقع عليه", pattern: "a tegnap írt levél (الرسالة المكتوبة أمس) · az elveszett kulcs" },
        { labelAr: "حتمية مستقبلة (-andó/-endő)", pattern: "a megoldandó feladat (المهمة الواجب حلّها!) · követendő példa (قدوة تُحتذى)" },
      ],
      explanationAr: [
        "ترتيب الجملة داخل الصفة الفعلية في المجرية معاكس للعربية والإنجليزية: كل المفعولات والظروف تأتي *قبل* الصفة الفعلية مباشرة ثم الاسم في الأخير! نقول: (a tegnap az asztalon talált régi könyv = الكتاب القديم الموجود أمس على الطاولة).",
        "أما الحال الفعلية (-va/-ve) فتصف الكيفية المصاحبة للفعل دون تغيير نهايتها: Mosolyogva lépett be (دخل مبتسماً)، Fáradtan, sietve ment haza.",
      ],
      examples: [
        { target: "A múlt héten átadott épületben hamarosan új kiállítás nyílik.", ar: "في المبنى الذي سُلّم الأسبوع الماضي سيُفتتح قريباً معرض جديد." },
        { target: "Énekelve főzte a vacsorát, miközben a megírandó jelentésen gondolkodott.", ar: "كانت تطبخ العشاء وهي تغني (énekelve)، بينما تفكر في التقرير الواجب كتابته (megírandó)." },
      ],
      mistakes: [
        { wrong: "A levél írt tegnap.", right: "A tegnap írt levél.", whyAr: "الصفة الفعلية وكل ما يتعلق بها يجب أن تسبق الاسم الموصوف وتوضع بين أداة التعريف (a) والاسم." },
      ],
      quiz: [
        {
          promptAr: "أي صفة فعلية تعني: (المشكلة التي يجب حلها مستقبلاً) من الفعل megold (يحل)؟",
          options: ["megoldandó probléma", "megoldó probléma", "megoldott probléma", "megoldva probléma"],
          answerIndex: 0,
          explanationAr: "اللاحقة (-andó/-endő) تفيد اللزوم والاستحقاق المستقبلي للوقوع على الشيء (to be solved).",
        },
      ],
    },
    {
      id: "hu-b2-focus-and-word-order-syntax",
      level: "B2",
      titleAr: "بنية الجملة المجرية المنطقية: الموضوع (Topik) والتركيز (Fókusz)",
      titleTarget: "A magyar szórend: topik és fókusz",
      summaryAr: "رغم مرونة المجرية، يوجد قانون حديدي لا ينكسر: العنصر المُركَّز عليه (الإجابة، أداة الاستفهام، النفي، csak، mindig) يحتل الخانة التي تسبق الفعل المصرف مباشرة!",
      formulas: [
        { labelAr: "قانون الفوكوس المجرى", pattern: "[الموضوع] + [خانة الفوكوس] + [الفعل المصرف] + [السابقة المنفصلة إذا وجدت + باقي الجملة]" },
        { labelAr: "تغيّر المعنى بتغير الجار المباشر للفعل", pattern: "TEGNAP mentem el (أمس تحديداً خرجتُ) ↔ ÉN mentem el tegnap (أنا تحديداً من خرج أمس!)" },
      ],
      explanationAr: [
        "هذه الخانة الواقعة قبل الفعل مباشرة تُسمى (Fókuszpozíció)، وهي سر الفصاحة المجرية الحقيقية: فأداة الاستفهام (Ki? Hol? Mikor?)، وكلمة النفي (nem)، وحصر المعنى (csak = فقط) تقتحم جميعاً هذه الخانة فتدفع بالسابقة الفعلية (igekötő) خلف الفعل فوراً!",
        "تأمل الفرق بين (Tegnap elmentem a boltba = أمس ذهبتُ للمتجر — حكاية متزنة بسابقة متصلة)، وبين (Tegnap mentem el a boltba = إنما ذهبتُ إلى المتجر *أمس* لا اليوم! — تركيز على Tegnap بانفصال el!).",
      ],
      examples: [
        { target: "Csak a legfontosabb dokumentumokat vittem magammal az útra.", ar: "لم آخذ معي في الرحلة إلا أهم الوثائق فقط (انفصال في السياق التوكيدي لوجود csak!)." },
        { target: "Ki nézte meg ezt a filmet múlt szombaton?", ar: "مَن الذي شاهد هذا الفيلم السبت الماضي؟ (فصل meg إلى ما بعد الفعل لأن Ki تحتل الفوكوس)." },
      ],
      mistakes: [
        { wrong: "Csak két napot maradtam ott → Csak két napot elutaztam.", right: "Csak két napra utaztam el.", whyAr: "الكلمة المسبوقة بـ csak تحتل خانة الفوكوس، فلا يجوز بقاء السابقة el متصلة قبل utaztam." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تسلّط الضوء التوكيدي الحصري على كلمة (Budapestre = إلى بودابست تحديداً لا غيرها)؟",
          options: ["Budapestre utaztam el tegnap.", "Tegnap elutaztam Budapestre.", "Elutaztam Budapestre tegnap.", "Tegnap Budapestre elutaztam."],
          answerIndex: 0,
          explanationAr: "وضع Budapestre مباشرة أمام الفعل وفصل السابقة el يؤكد حصرياً أن الوجهة كانت بودابست.",
        },
      ],
    },
    {
      id: "hu-b2-past-conditional-volna",
      level: "B2",
      titleAr: "الشرط الماضي المستحيل بـ (volna) والتعبير عن الندم والاحتمال الفائت",
      titleTarget: "Múlt idejű feltételes mód (múlt idő + volna)",
      summaryAr: "أبسط ما في الشرط الماضي المجري أنه لا يصرف صيغة جديدة للفعل: فقط ضع الفعل في الماضي العادي وأتبعه بكلمة (volna) الثابتة!",
      formulas: [
        { labelAr: "القاعدة الشاملة", pattern: "الفعل في الماضي العادي (نكرة أو معرّف!) + volna (لا تتغير أبداً!)" },
        { labelAr: "مع النفي والسابقة", pattern: "Nem mentem volna el · Megnéztem volna (ترتد السابقة لفوق الماضي و volna تقع آخر العنقود)" },
      ],
      explanationAr: [
        "إذا حفظت الماضي البسيط، فقد أتقنتَ الشرط الماضي في دقيقة واحدة! نقول: Láttam volna a barátomat (كنتُ سأرى صديقي)، Elmentünk volna (كنا سنذهب)، Nem mondtam volna meg neki (ما كنتُ لأخبره).",
        "وفي الجملة الشرطية غير المتحققة: Ha szóltál volna időben, segítettem volna neked (لو كنتَ أخبرتني في الوقت المناسب، لساعدتُك).",
      ],
      examples: [
        { target: "Ha nem késte volna le a vonatot, már régen itt lett volna.", ar: "لو لم يفته القطار (le késte → lekéste volna!) لكان هنا منذ زمن طويل (lett volna من lesz)." },
        { target: "Szívesebben maradtam volna még egy napot, de sajnos dolgoznom kellett.", ar: "كنت سأفضل البقاء يوماً آخر، لكن للأسف كان عليّ أن أعمل." },
      ],
      mistakes: [
        { wrong: "Ha tudnám volna, nem tettem volna.", right: "Ha tudtam volna, nem tettem volna.", whyAr: "كلمة volna لا تجتمع مع الشرط الحاضر (-nám) بل تأتي بعد صيغة *الماضي* الإخباري (tudtam)." },
      ],
      quiz: [
        {
          promptAr: "كيف تترجم: (لو كانوا قد دعونا meghívtak volna، لكنّا قد ذهبنا elmentünk volna)؟",
          options: ["Ha meghívtak volna minket, elmentünk volna.", "Ha meghívnának volna minket, elmennénk volna.", "Ha meghívtak lennének, elmentünk.", "Ha meghívtak volna, megyünk volna."],
          answerIndex: 0,
          explanationAr: "يُبنى الشرط الماضي من صيغة الماضي + volna الثابتة في شطري الشرط.",
        },
      ],
    },
    {
      id: "hu-b2-double-possessive-and-possessive-plural",
      level: "B2",
      titleAr: "المضاف والمضاف إليه (-nak a ...) وبناء السلاسل الملكية والجمع (-é / -éi)",
      titleTarget: "Birtokos jelzős szerkezetek és birtokjel (-é, -éi)",
      summaryAr: "تحكّم كامل في إضافة المضاف إليه (a város központja أو a városnak a központja) وضمير الملكية المستقل (-é = خاص بـ).",
      formulas: [
        { labelAr: "الإضافة البسيطة (بلا لاحقة على المالك)", pattern: "a fiú könyve (كتاب الصبي) · a ház teteje (سقف البيت)" },
        { labelAr: "الإضافة المعلَّمة بـ (-nak/-nek + a)", pattern: "a fiúnak a könyve (عند الفصل أو السلسلة الطويلة: a barátom nővérének a kutyája)" },
        { labelAr: "اللاحقة (-é / -éi = هذا لـ فلان)", pattern: "Ez a táska Péteré (هذه الحقيبة لبيتر) · Ezek az almák a szomszédéi (تلك التفاحات تخص الجار!)" },
      ],
      explanationAr: [
        "إذا كان عندك مضاف إليه طويل من ثلاثة أسماء (مثلاً: عنوانُ كتابِ صديقي)، تحسّن القراءة وضع (-nak/-nek) على الأقل قبل الاسم الأخير: a barátom könyvének a címe.",
        "أما اللاحقة (-é) للمفرد و (-éi) للجمع فتحل محل الاسم المملوك المفهوم من السياق مثل الإنجليزية ('s / mine): Az én autóm piros, a bátyámé kék (سيارتي حمراء، و[سيارة] أخي زرقاء).",
      ],
      examples: [
        { target: "Kinek a kabátja ez? — Szerintem az egyik vendégünké.", ar: "معطف مَن هذا (kinek a)? — أظنه لأحد ضيوفنا (vendégünké)." },
        { target: "A cég új igazgatójának a döntése mindenkit meglepett.", ar: "فاجأ قرار المدير الجديد للشركة الجميعَ." },
      ],
      mistakes: [
        { wrong: "Kinek kabát ez?", right: "Kinek a kabátja ez?", whyAr: "بعد المالك المنصوب بـ -nak/-nek لا بد من أداة التعريف (a/az) ولاحقة الملكية (-ja/-a) على المملوك." },
      ],
      quiz: [
        {
          promptAr: "اختر الإجابة الطبيعية لسؤال: (أي مفاتيح هذه — المفرد kulcs والجمع kulcsok؟ مفاتيح مريم Mária):",
          options: ["Ezek Máriáéi.", "Ezek Máriáé.", "Ez Máriának.", "Ezek Máriái."],
          answerIndex: 0,
          explanationAr: "عندما يكون الشيء المملوك المفهوم جمعاً (المفاتيح)، نضيف -éi (Máriáéi، مع تطويل a → á).",
        },
      ],
    },
    // ==================== C1 ====================
    {
      id: "hu-c1-demonstratives-ez-az-case-agreement",
      level: "C1",
      titleAr: "تطابق اسم الإشارة (ez/az) في جميع الحالات الإعرابية وأساليب الإحالة الجملية",
      titleTarget: "Mutató névmások egyeztetése és utalószók",
      summaryAr: "في المجرية يأخذ اسم الإشارة (ez / az) *نفس اللاحقة الإعرابية* التي يأخذها الاسم بعده؛ وعند الإحالة على جملة تالية يتبنى لاحقة الفعل نفسه!",
      formulas: [
        { labelAr: "التطابق الإجباري (ولا يُنطق z أمام بعض الحروف بل يُدغم!)", pattern: "ebben a házban (في هذا البيت: z+b→bb!) · arról a könyvről (z+r→rr!) · ezzel a vonattal (z+v→zz!)" },
        { labelAr: "الحل مع الظروف المؤخرة", pattern: "ez alatt a fa alatt / emellett az épület mellett (لا تتغير ez مع بعض الظروف أو تتحد مثل emellett!)" },
        { labelAr: "كلمة الإحالة لجملة تالية (Utalószó)", pattern: "Attól félek, hogy... (أخشى أن...) · Arra gondoltam, hogy... · Azzal érvelt, hogy..." },
      ],
      explanationAr: [
        "نقطة فارقة في المستوى المتقدم: كثير من الأفعال المجرية تتعدى بحرف/لاحقة ثابتة (مثل: fél vmitől = يخاف من، gondol vmire = يفكر في، beszél vmiről = يتحدث عن، örül vminek = يفرح بـ). عندما يكون المفعول جملة كاملة تبدأ بـ (hogy)، تضع المجرية قبل الفاصلة كلمة الإحالة (az) حاملةً لتلك اللاحقة نفسها! مثلاً: Örülök annak, hogy itt vagy (يسعدني أنك هنا — لأن örül تأخذ -nak/-nek!).",
        "وتذكر إدغام حرف z في (ez/az) مع الحروف الساكنة: ebbe, ebben, ebből, ehhez, erről, ettól → ettől, ezzel، بينما مع -t تبقى: ezt / azt.",
      ],
      examples: [
        { target: "Arra törekszünk, hogy minél pontosabb válaszokat adjunk ezekre a kérdésekre.", ar: "نسعى إلى تقديم أدق الإجابات عن هذه الأسئلة (törekszik vmire → Arra ... ezekre a kérdésekre)." },
        { target: "Ettől a pillanattól kezdve minden más megvilágításba került.", ar: "انطلاقاً من هذه اللحظة فصاعداً وُضع كل شيء في ضوء مختلف." },
      ],
      mistakes: [
        { wrong: "Ez a házban lakom / Örülök hogy jöttél (بلا تطابق أو افتقار لإحالة أنيقة).", right: "Ebben a házban lakom / Örülök (annak), hogy jöttél.", whyAr: "اسم الإشارة المتبوع بأداة تعريف (a/az) يجب أن يطابق الاسم في اللاحقة الإعرابية (ebben a házban)." },
      ],
      quiz: [
        {
          promptAr: "اختر كلمة الإشارة المتطابقة لـ (في هذه الغرفة = ___ a szobában) و (عبر هذه المدن = ___ a városokon át):",
          options: ["ebben / ezeken", "ez / ezek", "ebben / ezek", "ezben / ezekben"],
          answerIndex: 0,
          explanationAr: "تندغم ez + ben إلى ebben، وتأخذ az الجمع ez + ek + en إلى ezeken لمطابقة városokon.",
        },
      ],
    },
    {
      id: "hu-c1-ik-verbs-and-archaic-polite-subjunctive",
      level: "C1",
      titleAr: "دقائق أفعال (-ik) الكلاسيكية والتخاطب الرفيع (Ön / Önök / Tetszik)",
      titleTarget: "Az ikes ragozás és a udvariassági szintek",
      summaryAr: "إدراك تصريف أفعال (-ik) الفصيح (-om/-em/-öm في النكرة مثل eszem, iszom, alszom) وإدارة درجات الاحترام الأربعة في المجرية.",
      formulas: [
        { labelAr: "التصريف الفصيح لأفعال -ik في المفرد النكرة", pattern: "iszik → iszom (أشرب، لا *iszok في الفصحى!) · alszik → alszom · dolgozik → dolgozom" },
        { labelAr: "درجات الاحترام الرسمية", pattern: "Ön / Önök (رسمي راقٍ + فعل غائب) · Maga / Maguk (رسمي جاف أحياناً) · Tetszik + مصدر (للكبار جداً: Hogy tetszik lenni?)" },
      ],
      explanationAr: [
        "ظاهرة لافتة في أفعال (-ik) مثل (alszik, eszik, iszik, dolgozik, játszik, utazik): في المتكلم المفرد النكرة تأخذ اللاحقة (-om/-em/-öm) المشابهة شكلاً للمعرّف رغم كونها جملة نكرة! مثلاً: Egy almát eszem (آكل تفاحة — نكرة مع -em!) ومثلها Eszem az almát (آكل التفاحة — معرّف). وفي صيغة الأمر الغائبة الفصحى تحافظ على (-ék) الأدبية مثل (ne essék bántódása).",
        "وفي الخطاب المهني والمراسلات الرسمية، يُستعمل الضمير (Ön / Önök) بحرف كبير O في بدايته دوماً مع تصريف الغائب (Ön mit gondol erről? = ما رأي حضرتك في هذا؟).",
      ],
      examples: [
        { target: "Mindig korán lefekszem, és nyolc órát alszom.", ar: "أخلد إلى النوم مبكراً دائماً وأنام ثماني ساعات (تفضيل -em/-om الفصيح على -ek/-ok العامي)." },
        { target: "Tisztelt Igazgató Úr! Tájékoztatom Önt arról, hogy a jelentést elküldtük.", ar: "حضرة السيد المدير المحترم! أبلغ حضرتكم بأننا أرسلنا التقرير." },
      ],
      mistakes: [
        { wrong: "Tegeződés (استعمال te) مع مدير أو في رسالة حكومية مجرية.", right: "Magázódás / Önözés (استعمال Ön + فعل الغائب) حتى يُتفق على المخاطبة الودية.", whyAr: "الانتقال من Ön إلى te في المجرية خطوة اجتماعية مقصودة ولا يجوز القفز إليها في المراسلات الرسمية." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تلتزم بالأسلوب الفصيح الكلاسيكي لفعل (-ik) مثل (játszik = يلعب)؟",
          options: ["Minden délután zongorán játszom.", "Minden délután zongorán játszikok.", "Ön minden délután játszol.", "Minden délután zongorát játszatok."],
          answerIndex: 0,
          explanationAr: "الفعل játszik يأخذ في الفصحى المجرية -om للمتكلم المفرد حتى في السياق اللازم: játszom.",
        },
      ],
    },
    {
      id: "hu-c1-complex-postpositions-and-case-government",
      level: "C1",
      titleAr: "الظروف المؤخرة المقترنة بحالات إعرابية (Névutók vonzattal)",
      titleTarget: "Vonzatos névutók (át, kívül, belül, szemben, képest)",
      summaryAr: "نوع ثانٍ متقدم من الظروف المؤخرة في المجرية لا يتصل بالاسم المجرد؛ بل يفرض على الاسم قبله لاحقة إعرابية محددة!",
      formulas: [
        { labelAr: "تفرض حالة السطح (-on/-en/-ön)", pattern: "át (عبر/طوال: az úton át · két héten át) · kívül (خارج/عدا) · belül (داخل) · túl (وراء/بعد)" },
        { labelAr: "تفرض حالة (-val/-vel) أو (-hoz/-hez) أو (-ra/-re)", pattern: "szemben (مقابل: velem szemben) · képest (مقارنة بـ: ahhoz képest) · nézve (بالنسبة لـ: rám nézve)" },
      ],
      explanationAr: [
        "بما أن (alatt, előtt, mellett) تتصل مباشرة بالاسم (az asztal alatt)، يخلط الكثيرون ويحذفون اللاحقة الإعرابية أمام (át, kívül, belül, együtt, szemben)! ولكن يجب أن تقول: A hídon át (عبر الجسر — لاحظ -on)، A határon kívül (خارج الحدود)، A tervhez képest (مقارنة بالخطة — لاحظ -hez!).",
        "وإذا دخلت الضمائر الشخصية على هذه المجموعة، فإنها لا تلتصق بها كما في alattam، بل يأخذ الضمير نفسه اللاحقة المطلوبة قبله: rajtam kívül (ما عداي)، hozzám képest (مقارنة بي)، veled együtt (معك).",
      ],
      examples: [
        { target: "A nehézségek ellenére, és a várakozásokhoz képest, a folyamat zökkenőmentesen zajlott.", ar: "رغم الصعوبات (ellenére بلا لاحقة مسبقة)، ومقارنة بالتوقعات (-hoz képest)، جرت العملية بسلاسة." },
        { target: "Rajtad kívül senki sem tudott erről a tervről.", ar: "باستثنائك (rajtad kívül) لم يعلم أحد بهذه الخطة." },
      ],
      mistakes: [
        { wrong: "A híd át sétáltunk / Az egyetem kívül.", right: "A hídon át sétáltunk / Az egyetemen kívül.", whyAr: "الظروف át و kívül تفرض لاحقة السطح (-on/-en/-ön) على الاسم السابق." },
      ],
      quiz: [
        {
          promptAr: "اختر الإعراب الصحيح قبل (szemben = مقابل/في مواجهة) لعبارة (مواجهة التحديات = kihívások):",
          options: ["a kihívásokkal szemben", "a kihívások szemben", "a kihívásokon szemben", "a kihívásokhoz szemben"],
          answerIndex: 0,
          explanationAr: "الظرف المؤخر szemben يفرض حالة (-val/-vel) مع الإدغام: kihívásokkal szemben.",
        },
      ],
    },
    {
      id: "hu-c1-complex-connectors-and-concessive",
      level: "C1",
      titleAr: "الروابط الحجاجية الرفيعة وصيغ التنازل والتفريع (bár, jóllehet, holott, ugyanis)",
      titleTarget: "Összetett mondatok és akadémiai kötőszók",
      summaryAr: "التمييز الدقيق بين الروابط الاستدراكية (pedig, holott, jóllehet) والتعليلية التفسيرية (ugyanis, hiszen, mivel) وضبط فواصلها.",
      formulas: [
        { labelAr: "التفسير المتأخر vs السبب المبدئي", pattern: "mivel / minthogy (بما أن — في البداية) ↔ ugyanis (وذلك لأن — وسط الجملة الثانية!) · hiszen (فقد/كما تعلم)" },
        { labelAr: "التنازل والمفارقة القوية", pattern: "bár / habár / noha / jóllehet (رغم أن) · holott (في حين أن / مع أن الواقع عكسه!)" },
      ],
      explanationAr: [
        "رابطا المفاجأة الدلالية في المجرية هما (holott) و (ugyanis): الأول (holott) يكشف تناقضاً صارخاً مع ما قيل (Állította, hogy ott volt, holott egész nap otthon maradt = ادّعى أنه كان هناك، في حين أنه بقي في البيت طوال اليوم!)، والثاني (ugyanis) يقدم التفسير بعد النتيجة ويقع عادة داخل الجملة الثانية لا في بدايتها إلا نادراً.",
        "وفي المجرية تُوضع فاصلة دائماً قبل كل أداة ربط فرعية (بما في ذلك hogy، mert، amikor، ha، mivel، bár) — نظام الترقيم المجري صارم للغاية!",
      ],
      examples: [
        { target: "Jóllehet a kutatás még kezdeti stádiumban van, az eddigi eredmények biztatóak.", ar: "على الرغم من أن البحث لا يزال في مرحلة أولية، فإن النتائج حتى الآن مشجعة." },
        { target: "A javaslatot elvetették; a költségek ugyanis jelentősen meghaladták a keretet.", ar: "رُفض المقترح؛ وذلك لأن التكاليف تجاوزت الميزانية المحددة بشكل كبير." },
      ],
      mistakes: [
        { wrong: "Tudom hogy igazad van (نسيان الفاصلة قبل hogy).", right: "Tudom, hogy igazad van.", whyAr: "يجب وضع فاصلة قبل أدوات الربط الفرعية مثل hogy دائماً في الإملاء المجري." },
      ],
      quiz: [
        {
          promptAr: "أي رابط مجري يُستخدم لفضح تناقض حقيقي مع الادعاء السابق بمعنى (في حين أن الواقع خلاف ذلك)؟",
          options: ["holott", "hiszen", "ugyanis", "tehát"],
          answerIndex: 0,
          explanationAr: "الرابط holott يبرز مفارقة أو تناقضاً واقعياً حاداً تجاه الجملة السابقة.",
        },
      ],
    },
    {
      id: "hu-c1-double-negation-se-sem-semmi",
      level: "C1",
      titleAr: "النفي المضاعف، وأدوات (sem / se) وتركيب (nemcsak..., hanem... is)",
      titleTarget: "Többszörös tagadás és a «sem» rendszere",
      summaryAr: "عندما تنفي في المجرية بـ senki أو semmi، فإن اختيار بين (nem) و (sem) يخضع لموقع الضمير قبل الفعل أو بعده!",
      formulas: [
        { labelAr: "الضمير النافي *قبل* الفعل ← يأخذ nem أو sem", pattern: "Senki nem / sem tudja (لا أحد يعرف) · Semmit nem láttam" },
        { labelAr: "الضمير النافي *بعد* الفعل ← الفعل يأخذ nem وجوباً!", pattern: "Nem tudja senki! · Nem láttam semmit! (لا *Sem láttam semmit!)" },
        { labelAr: "أسلوب sem في (ولا... أيضاً)", pattern: "Én sem megyek (أنا أيضاً لن أذهب — ولا تقل *Én is nem megyek أبداً!)" },
      ],
      explanationAr: [
        "تحذير حاسم: إياك أن تجمع بين (is = أيضاً) و (nem = لا) في المجرية! عبارة (أنا أيضاً لا أفهم) هي دائماً (Én sem értem) وليس *Én is nem értem!",
        "وعندما يتقدم ضمير النفي (soha = أبداً، sehol = في أي مكان) على الفعل مباشرة، يمكنك إما استخدام (nem) أو (sem) للتوكيد القوي (Soha nem felejtem el / Soha sem felejtem el)، أما إذا تأخر عن الفعل فلا تصح إلا (nem) أمام الفعل.",
      ],
      examples: [
        { target: "Nemcsak a helyiek, hanem a külföldi látogatók is nagyra értékelték a kiállítást.", ar: "لم يقدّر المعرضَ السكانُ المحليون فحسب، بل الزوار الأجانب أيضاً." },
        { target: "Soha senkinek semmit nem mondtam erről, és ma sem fogok.", ar: "لم أقل أبداً لأي أحد أي شيء عن هذا، واليوم أيضاً لن أفعل (ma sem!)." },
      ],
      mistakes: [
        { wrong: "Ő is nem akar jönni.", right: "Ő sem akar jönni.", whyAr: "النفي مع (أيضاً) يُدمج في كلمة sem (أو se محكياً) بدلاً من is + nem." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة المجرية السليمة لمعنى: (أخي أيضاً لم يشاهد هذا الفيلم):",
          options: ["A bátyám sem látta ezt a filmet.", "A bátyám is nem látta ezt a filmet.", "A bátyám nem látta is ezt a filmet.", "A bátyám nem sem látta filmet."],
          answerIndex: 0,
          explanationAr: "يحول النفي كلمة (أيضاً is) إلى (sem) فوراً ويأخذ تصريف المعرّف (látta).",
        },
      ],
    },
    // ==================== C2 ====================
    {
      id: "hu-c2-preverb-reduplication-and-aspectual-nuance",
      level: "C2",
      titleAr: "دقائق السوابق الفعلية: التكرار (ki-be)، والاتجاه المعاكس، والمعاني المجازية للزمن",
      titleTarget: "Igekötők haladó szemantikája és megkettőzése",
      summaryAr: "استخدام تكرار السابقة (meg-megáll = يتوقف بين الفينة والأخرى) والمقارنة بين المعنى التام والمعنى المستمر عبر ترتيب السابقة.",
      formulas: [
        { labelAr: "التكرار المتقطع (إشارة أدبية راقية)", pattern: "meg-megáll (يتوقف كل حين) · fel-felnéz (يرفع نظره مراراً) · ki-kinéz (يطل بين لحظة وأخرى)" },
        { labelAr: "الحركتان المتقابلتان", pattern: "ki-be járkál (يدخل ويخرج ذهاباً وإياباً) · fel-le sétál (يمشي صعوداً ونزولاً)" },
        { labelAr: "تركيز الكلمة السابقة مقابل الحدث الجاري", pattern: "Éppen mentem ki, amikor... (كنت في طور الخروج للتو عندما... — فصل السابقة لبيان الحدث الجاري لا تمامه!)" },
      ],
      explanationAr: [
        "نكتة نحوية عجيبة لا يتقنها إلا متمرسو C2: بما أن السابقة المتصلة بالفعل (kimentem) تدل على اكتمال الفعل (خرجتُ وصرتُ في الخارج)، فإن المجري إذا أراد أن يعبّر عن حدث كان *قيد الوقوع ولم يكتمل* (Progressive aspect مثل: كنتُ أخرج حين رن الهاتف)، يفصل السابقة خلف الفعل مباشرة رغم غياب النفي: Éppen léptem ki az ajtón, amikor megszólalt a telefon!",
        "وتضفي مضاعفة السابقة بالشرطة (meg-megáll) إيقاعاً حكائياً رفيعاً يكثر في الروايات والوصف الدقيق.",
      ],
      examples: [
        { target: "A szélben meg-megrezdültek a fák levelei, miközben az utasok fel-alá járkáltak a peronon.", ar: "في الريح كانت أوراق الأشجار ترتجف بين الحين والآخر، بينما كان المسافرون يروحون ويجيئون على الرصيف." },
        { target: "Már éppen írtam alá a szerződést, amikor észrevettem egy apró hibát.", ar: "كنتُ في تلك اللحظة أوقّع العقد (írtam alá — فصل alá لإظهار التلبّس بالحدث قبل اكتماله!) عندما لاحظتُ خطأً صغيراً." },
      ],
      mistakes: [
        { wrong: "Éppen aláírtam a szerződést, amikor közbeszólt (يوحي بأن التوقيع قد اكتمل قبيل مقاطعته).", right: "Éppen írtam alá a szerződést, amikor közbeszólt.", whyAr: "انفصال السابقة عن الفعل الخبري يُستخدم عمداً للدلالة على استمرار الفعل قبل تمامه." },
      ],
      quiz: [
        {
          promptAr: "ماذا يفيد تكرار السابقة في الجملة الأدبية: (Az öregember néha meg-megpihent a padon)؟",
          options: ["كان الرجل المسن يستريح بين الفينة والأخرى لفترة وجيزة على المقعد", "استراح الرجل مرة واحدة نهائياً", "لم يستطع الاستراحة على الإطلاق", "رقد في المقعد طوال اليوم بلا انقطاع"],
          answerIndex: 0,
          explanationAr: "تضعيف السابقة (meg-meg-) مع شرطة وسطى يدل على التقطع والتكرار اللطيف للحدث.",
        },
      ],
    },
    {
      id: "hu-c2-archaic-passive-and-derivational-morphology",
      level: "C2",
      titleAr: "مشتقات الفصحى العالية (-hatatlan/-hetetlen، -ság، -at/-et) وبقايا المجهول الكلاسيكي",
      titleTarget: "Szóképzés és irodalmi passzívum",
      summaryAr: "القدرة على توليد الصفات المستحيلة والممكنة (megérthetetlen = غير قابل للفهم، felejthetetlen = لا يُنسى) وقراءة المجهول الكلاسيكي في النصوص التراثية.",
      formulas: [
        { labelAr: "الإمكانية والاستحالة المشتقة", pattern: "látható (مرئي) ↔ láthatatlan (غير مرئي) · megbízható (موثوق) ↔ pótolhatatlan (لا يُعوض)" },
        { labelAr: "بقايا المجهول التراثي (-atik / -etik)", pattern: "adatik (يُعطى) · közhírré tétetik (يُعلن للعموم) · megmérettetik (يُوزن/يُختبر)" },
      ],
      explanationAr: [
        "بتركيب اللاحقتين (-hat/-het + -atlan/-etlen) نصنع عدداً لا متناهياً من الصفات المركزة: elképzelhetetlen (لا يُتصور)، kiszámíthatatlan (لا يمكن التنبؤ به)، nélkülözhetetlen (لا غنى عنه).",
        "ورغم اندثار صيغة (-tatik/-tetik) من الحديث اليومي، تقف عليها كثيراً في الإنجيل والأمثال والقانون والسخرية الصحفية الرفيعة (مثل: Aki keres, annak adatik).",
      ],
      examples: [
        { target: "A kutatócsoport nélkülözhetetlen munkát végzett, amelynek hatása felbecsülhetetlen.", ar: "أنجز الفريق البحثي عملاً لا غنى عنه (nélkülözhetetlen)، وأثره لا يُقدّر بثمن (felbecsülhetetlen)." },
        { target: "Sokáig úgy tűnt, hogy a kérésük nem hallgattatik meg, végül azonban kedvező döntés született.", ar: "بدا طويلاً أن طلبهم لن يُصغى إليه (أسلوب أدبي رصين)، غير أنه في النهاية صدر قرار مواتٍ." },
      ],
      mistakes: [
        { wrong: "nem lehetett megérteni + szavakat بشكل مطوّل حين تطلب الجملة صفة مكثفة.", right: "megérthetetlen szavak / felfoghatatlan jelenség.", whyAr: "الإتقان المعجمي والصرفي يوظف (-hatatlan/-hetetlen) لتكثيف العبارة بأناقة مجرية أصيلة." },
      ],
      quiz: [
        {
          promptAr: "ما المعنى الدقيق للصفة المشتقة (megbocsáthatatlan) من الفعل megbocsát (يسامح)؟",
          options: ["لا يُغتفر / لا يمكن مسامحته", "سهل المسامحة جداً", "تمت مسامحته بالفعل", "متسامح بطبعه"],
          answerIndex: 0,
          explanationAr: "(-hat = يمكن) + (-atlan = بلا/غير) تساوي: غير قابل للمغفرة / لا يُغتفر.",
        },
      ],
    },
    {
      id: "hu-c2-double-person-marking-lak-lek-and-clausal-links",
      level: "C2",
      titleAr: "الضمائر المتداخلة (-lak/-lek) والتناظر المزدوج في العبارة المعقدة",
      titleTarget: "A -lak/-lek rag és többszörösen összetett mondatok",
      summaryAr: "اللاحقة الساحرة (-lak/-lek) عندما يكون الفاعل (أنا) والمفعول (أنت/أنتم)، والتعامل المحكم مع تراكب الجمل المعطوفة والتابعة.",
      formulas: [
        { labelAr: "فاعل (én) ← مفعول (téged / titeket)", pattern: "حاضر: látlak · szeretlek · segítelek | ماضٍ: láttalak | شرط: szeretnélek | أمر: hadd lássalak!" },
        { labelAr: "تنبيه صارم", pattern: "لا تُستعمل (-lak/-lek) إذا كان الفاعل (mi = نحن)! فنقول: Mi látunk téged (نحن نراك)." },
      ],
      explanationAr: [
        "اللاحقة المدمجة (-lak/-lek) توحد الفاعل والمفعول في نهاية واحدة وتشمل أيضاً الخطاب لأكثر من شخص (أراكم جميعاً = Látlak titeket)! وهي تحضر في كل الأزمنة والصيغ: Megkérhetlek arra, hogy...? (هل لي أن أطلب منك أن...؟).",
        "وفي الجمل المعقدة جداً (Többszörösen összetett mondatok)، يجب مطابقة أدوات الإحالة (azt, arról, úgy) عبر مستويات التبعية المتدرجة دون خلط بين المعرّف والنكرة عند تعدد المفعولات.",
      ],
      examples: [
        { target: "Megkérhetlek arra, hogy ha megérkezel, azonnal értesíts?", ar: "هل لي أن أطلب منك (megkérhetlek) أنه حينما تصل تبلغني فوراً؟" },
        { target: "Bár úgy tűnt, hogy nem foglak többé viszontlátni, végül mégis összefutottunk.", ar: "رغم أنه بدا أنني لن أراك مجدداً (foglak)، فقد التقينا مصادفةً في نهاية المطاف." },
      ],
      mistakes: [
        { wrong: "Én látom téged / Mi látlak téged.", right: "Látlak (téged) / Mi látunk téged.", whyAr: "فاعل أنا + مفعول أنت/أنتم يفرض (-lak/-lek) وجوباً؛ أما فاعل نحن فيأخذ التصريف النكرة (-unk/-ünk)." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول: (كنتُ سأساعدك segít في الماضي المستحيل، لو طلبتَ مني)؟",
          options: ["Segítettelek volna, ha kértél volna.", "Segítettem volna téged (أقل أصالة).", "Segítelek volna, ha kérnél.", "Segítettünk volna téged."],
          answerIndex: 0,
          explanationAr: "الماضي مع (-lak/-lek) هو segítettelek يليه volna مباشرة للشرط الماضي.",
        },
      ],
    },
    {
      id: "hu-c2-nuanced-particles-ugye-vajon-aligha-bezzeg",
      level: "C2",
      titleAr: "الجسيمات التعبيرية العليا (ugye, vajon, aligha, bezzeg, hadd, bárcsak)",
      titleTarget: "Modális partikulák és finom jelentésárnyalatok",
      summaryAr: "أسرار النبرة المجرية الأصيلة: الشك الفلسفي (vajon)، النفي شبه المؤكد (aligha)، اللوم المقارن (bezzeg)، والتمني المستحيل (bárcsak).",
      formulas: [
        { labelAr: "vajon (أتساءل يا ترى؟) / aligha (قلّما / لا يكاد يُظن)", pattern: "Vajon sikerül-e? · Aligha valószínű, hogy eljön (من المستبعد جداً أن يأتي!)" },
        { labelAr: "bárcsak (ليت!) / bezzeg (أما هو فـ — بمقارنة متهكمة)", pattern: "Bárcsak itt lennél! (ليتك هنا!) · Bezzeg régen minden más volt!" },
      ],
      explanationAr: [
        "كلمة (aligha) ليست كلمة نفي عادية تأخذ senki أو nem، بل تفيد نفي الاحتمال بأسلوب راقٍ بمعنى (يصعب جداً تصديق أن / من المستبعد): Ezt aligha lehet véletlennek nevezni (لا يكاد يمكن تسمية هذا مصادفة!).",
        "أما (ugye) فتُستعمل للتحقق الودود (أليس كذلك؟ — Ugye tudod?)؛ بينما (hadd + صيغة الأمر -j-) تعبر عن السماح أو التحدي: Hadd csinálja! (دعه يفعلها!)، Hadd nézzem meg! (دعني ألقِ نظرة!).",
      ],
      examples: [
        { target: "Aligha kétséges, hogy ez a döntés hosszú távon meghatározza az ország jövőjét.", ar: "مما لا يكاد يعتريه شك أن هذا القرار سيحدد مستقبل البلاد على المدى الطويل." },
        { target: "Bárcsak korábban felismertük volna ennek a felfedezésnek a jelentőségét!", ar: "ليتنا أدركنا أهمية هذا الاكتشاف في وقت أبكر!" },
      ],
      mistakes: [
        { wrong: "Aligha nem jön el.", right: "Aligha jön el.", whyAr: "كلمة aligha تحمل النفي الاحتمالي في ذاتها؛ إدخال nem معها يقلب المعنى إلى إثبات متردد!" },
      ],
      quiz: [
        {
          promptAr: "أي جسيم مجري يدخل على جملة الشرط للتمني العاطفي بمعنى (يا ليت!)؟",
          options: ["bárcsak", "vajon", "ugyanis", "aligha"],
          answerIndex: 0,
          explanationAr: "bárcsak + صيغة الشرط الحاضر أو الماضي تساوي تماماً أداة التمني (يا ليت).",
        },
      ],
    },
    {
      id: "hu-c2-academic-register-and-stylistic-inversion",
      level: "C2",
      titleAr: "الأسلوب العلمي الرفيع والحياد الموضوعي (Tudományos stílus) والتناظر البلاغي",
      titleTarget: "Tudományos szaknyelv, személytelenség és retorikai egyensúly",
      summaryAr: "إنتاج نصوص علمية ومقالات نقدية مجرية متماسكة باستخدام الموضوعية غير الشخصية، وأفعال الإسناد التحليلي، والروابط المتوازنة.",
      formulas: [
        { labelAr: "التعبير العلمي غير الشخصي", pattern: "megállapítható, hogy... (يمكن التثبت من أن...) · felvetődik a kérdés · hangsúlyozandó, hogy..." },
        { labelAr: "المقابلة البلاغية الثنائية", pattern: "egyrészt ..., másrészt ... (من جهة ... ومن جهة أخرى) · mindazonáltal (ومع ذلك كله)" },
      ],
      explanationAr: [
        "في الكتابة الأكاديمية المجرية، يُفضّل تجنب تكديس الضمير (én) واللجوء إلى التراكيب القابلة للبرهنة مثل: A vizsgálat eredményei arra engednek következtetni, hogy... (تتيح نتائج الفحص الاستنتاج بأن...).",
        "كما يكثر استعمال (-andó/-endő) في الخبر لإفادة الواجب العلمي (kiemelendő = جدير بالإبراز)، و (feltételezhető = يُفترض)، و (mindazonáltal = على الرغم من ذلك كله) لإضفاء تماسك استدلالي صارم.",
      ],
      examples: [
        { target: "Az adatok elemzése alapján megállapítható, hogy a két jelenség között szoros összefüggés mutatható ki.", ar: "بناءً على تحليل البيانات يمكن الجزم بإمكانية رصد ترابط وثيق بين الظاهرتين." },
        { target: "Mindazonáltal hangsúlyozandó, hogy a minta korlátozott mérete óvatosságra int az általánosítás terén.", ar: "ومع ذلك كله ينبغي التأكيد على أن محدودية حجم العينة تدعو إلى الحذر في التعميم." },
      ],
      mistakes: [
        { wrong: "Én szerintem (جمع حرفين للملكية: én + -em!).", right: "Véleményem szerint / Álláspontom szerint / Szerintem.", whyAr: "कلمة szerintem تعني أصلاً (حسب رأيي أنا)؛ لا يجوز دمج *én szerintem بل إما szerintem وحدها أو az én véleményem szerint." },
      ],
      quiz: [
        {
          promptAr: "أي تعبير مجري سليم 100% ومكافئ علمياً لعبارة (وفقاً لوجهة نظري/أو من جانب آخر يمكن استنتاج...)؟",
          options: ["Megállapítható, hogy az eredmények további vizsgálatot igényelnek.", "Én szerintem az eredmények jók.", "Bizonyítva van általam hogy ez igaz.", "Vajon az eredmények kell vizsgálni."],
          answerIndex: 0,
          explanationAr: "الصيغة (Megállapítható, hogy...) تمثل أسلوب الحياد الأكاديمي القياسي في المجرية.",
        },
      ],
    },
  ],
};
