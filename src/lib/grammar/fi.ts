import type { LanguageGrammarCurriculum } from "./types";

export const FI_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "fi",
  nameAr: "الفنلندية",
  nativeName: "Suomi",
  flag: "🇫🇮",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الفنلندية الكامل من A1 إلى C2: لغة إلصاقية فينيقية-أوغرية فريدة بلا جنس نحوي وبلا أدوات تعريف، تقوم على التوافق الصائتي (Vokaaliharmonia)، وتدرّج الصوامت (Astevaihtelu: k-p-t)، ونظام الحالات الخمس عشرة (الجزئية Partitiivi، والمكانية الداخلية والخارجية -ssa/-sta/-Vn و -lla/-lta/-lle)، وفعل النفي المتصرف (en/et/ei)، وأنواع الأفعال الستة، والصيغ الشرطية والاحتمالية والمصادر المختزلة (Lauseenvastikkeet).",
  rules: [
    // ==================== A1 ====================
    {
      id: "fi-a1-no-gender-no-articles-vowel-harmony",
      level: "A1",
      titleAr: "غياب الجنس وأدوات التعريف والتوافق الصائتي (Vokaaliharmonia)",
      titleTarget: "Vokaaliharmonia ja sukupuolettomuus",
      summaryAr: "لا تفرّق الفنلندية بين مذكر ومؤنث (hän = هو/هي)، وتفرض توافق الحروف الصائتة داخل الكلمة ولواحقها.",
      formulas: [
        { labelAr: "حروف خلفية (taka)", pattern: "a, o, u ← تأخذ لاحقة خلفية: talo + ssa = talossa (في البيت)" },
        { labelAr: "حروف أمامية (etu)", pattern: "ä, ö, y ← تأخذ لاحقة أمامية: kylä + ssä = kylässä (في القرية)" },
        { labelAr: "حروف محايدة (neutraalit)", pattern: "e, i ← إذا كانت الكلمة كلها محايدة تأخذ أمامية: meri + ssä = meressä" },
      ],
      explanationAr: [
        "هذه القاعدة الصوتية أساسية في الفنلندية: إذا احتوى جذر الكلمة على أيّ من (a, o, u) فكل لواحقه يجب أن تستخدم (a, o, u) ولا يجوز أن يدخلها (ä, ö, y). أما الحرفان (e, i) فهما محايدان؛ ينضمّان للخلفية إن وُجد حرف خلفي (auto + ssa)، ويأخذان الأمامية إن خلت الكلمة من الخلفية (tie + llä).",
        "ولا توجد أي أداة تعريف (the/a) ولا جنس نحوي؛ الضمير (hän) يشمل (هو) و(هي)، والأسماء غير مقسمة لمذكر ومؤنث.",
      ],
      examples: [
        { target: "Hän asuu suuressa talossa Helsingissä.", ar: "هو/هي يسكن في بيت كبير في هلسنكي (لاحظ ssä في هلسنكي لأنها i+e فقط!)." },
        { target: "Oletko sinä opiskelija vai opettaja?", ar: "هل أنت طالب أم معلم؟" },
      ],
      mistakes: [
        { wrong: "Helsingissa", right: "Helsingissä", whyAr: "كلمة Helsinki لا تحوي a/o/u؛ كل حروفها e/i المحايدة، لذا تأخذ اللاحقة الأمامية -ssä." },
      ],
      quiz: [
        {
          promptAr: "أي لاحقة صحيحة لكلمة metsä (غابة) بمعنى (في الغابة)؟",
          options: ["metsässä", "metsassa", "metsäsä", "metsasta"],
          answerIndex: 0,
          explanationAr: "الكلمة تحوي الصائت الأمامي ä، لذا تأخذ اللاحقة الأمامية -ssä.",
        },
      ],
    },
    {
      id: "fi-a1-personal-pronouns-verb-type1",
      level: "A1",
      titleAr: "الضمائر الشخصية وتصريف الحاضر (النوع الأول) وحذف الضمير",
      titleTarget: "Persoonapronominit ja verbityyppi 1",
      summaryAr: "الفعل الفنلندي يتصرف بست نهايات شخصية واضحة، ما يغني غالباً عن كتابة ضمائر المتكلم والمخاطب (minä, sinä, me, te).",
      formulas: [
        { labelAr: "النهايات الشخصية", pattern: "-n (minä) · -t (sinä) · تطويل الصائت (hän) · -mme (me) · -tte (te) · -vat/-vät (he)" },
        { labelAr: "فعل النوع الأول (ينتهي بصائتين)", pattern: "asua (يسكن) ← جذر asu- ← asun, asut, asuu, asumme, asutte, asuvat" },
      ],
      explanationAr: [
        "بما أن النهايات (-n / -t / -mme / -tte) فريدة ولا تلتبس أبداً، يحذف الفنلنديون الضمير غالباً في المتكلم والمخاطب: Puhun suomea (أتحدث الفنلندية) بدلاً من Minä puhun suomea إلا عند التوكيد.",
        "أما الغائب (hän) والغائب الجمع (he) فيُذكر ضميرهما عادةً: Hän puhuu arabiaa (هو/هي يتحدث العربية)، He puhuvat suomea.",
      ],
      table: {
        titleAr: "تصريف الحاضر: puhua (يتحدث) و olla (يكون)",
        headers: ["الضمير", "puhua", "olla (شاذ قليلاً في الغائب)"],
        rows: [
          ["minä (أنا)", "puhun", "olen"],
          ["sinä (أنت)", "puhut", "olet"],
          ["hän (هو/هي)", "puhuu", "on"],
          ["me (نحن)", "puhumme", "olemme"],
          ["te (أنتم/حضرتك)", "puhutte", "olette"],
          ["he (هم/هن)", "puhuvat", "ovat"],
        ],
      },
      examples: [
        { target: "Asumme Suomessa ja opiskelemme suomea.", ar: "نسكن في فنلندا وندرس الفنلندية." },
        { target: "Te olette hyvin ystävällisiä.", ar: "أنتم / حضرتكم لطفاء جداً." },
      ],
      mistakes: [
        { wrong: "Hän asu Helsingissä.", right: "Hän asuu Helsingissä.", whyAr: "في الغائب المفرد (hän) نطيل الحرف الصائت الأخير في الجذر: asu → asuu." },
      ],
      quiz: [
        {
          promptAr: "ما التصريف الصحيح للفعل tietää (يعرف — لاحظ الصائت الأمامي ä) مع he (هم)؟",
          options: ["tietävät", "tietavat", "tietäät", "tietämät"],
          answerIndex: 0,
          explanationAr: "بسبب التوافق الصائتي الأمامي (ä) تأخذ النهاية -vät لتصبح tietävät.",
        },
      ],
    },
    {
      id: "fi-a1-negative-verb-en-et-ei",
      level: "A1",
      titleAr: "فعل النفي المتصرف (en, et, ei, emme, ette, eivät)",
      titleTarget: "Kieltoverbi preesensissä",
      summaryAr: "النفي في الفنلندية ليس ظرفاً بل فعل حقيقي يتصرف بالضمائر، بينما يفقد الفعل الأصلي نهاياته الشخصية تماماً!",
      formulas: [
        { labelAr: "قالب النفي في الحاضر", pattern: "en/et/ei/emme/ette/eivät + الجذر الضعيف للفعل بلا لاحقة" },
        { labelAr: "أمثلة فورية", pattern: "asun → en asu · puhut → et puhu · on → ei ole · puhuvat → eivät puhu" },
      ],
      explanationAr: [
        "انتبه لهذه الفكرة العبقرية: التصريف الشخصي ينتقل بالكامل إلى كلمة النفي (en أنا لا، et أنت لا، ei هو/هي لا، emme نحن لا، ette أنتم لا، eivät هم لا)، بينما يقف الفعل الأصلي عارياً من أي لاحقة شخصية (مثل asu أو ole).",
        "وإذا جاء فعل النفي مع أداة السؤال (-ko/-kö) يُلصق به مباشرة: Etkö puhu englantia? (ألا تتحدث الإنجليزية؟).",
      ],
      examples: [
        { target: "En ymmärrä vielä kaikkea, mutta yritän kovasti.", ar: "لا أفهم كل شيء بعد، لكنني أحاول بجد." },
        { target: "He eivät ole tänään kotona.", ar: "هم ليسوا في البيت اليوم." },
      ],
      mistakes: [
        { wrong: "En asun täällä.", right: "En asu täällä.", whyAr: "النهاية -n حملها فعل النفي en؛ لذا يجب إسقاط -n عن الفعل asu." },
      ],
      quiz: [
        {
          promptAr: "كيف تنفي جملة: (Me olemme valmiit = نحن مستعدون)؟",
          options: ["Me emme ole valmiit.", "Me ei olemme valmiit.", "Me emme olemme valmiit.", "Me en ole valmiit."],
          answerIndex: 0,
          explanationAr: "للمتكلمين me نستخدم emme ثم جذر olla وهو ole بدون لاحقة.",
        },
      ],
    },
    {
      id: "fi-a1-questions-ko-and-question-words",
      level: "A1",
      titleAr: "السؤال بلاحقة (-ko / -kö) وأدوات الاستفهام",
      titleTarget: "Kysymyslauseet (-ko/-kö) ja kysymyssanat",
      summaryAr: "تتحول الجملة إلى سؤال (هل) بنقل الكلمة المسؤولة عن السؤال إلى الصدارة وإلصاق اللاحقة (-ko/-kö) بها!",
      formulas: [
        { labelAr: "سؤال هل (في الصدارة + -ko/-kö)", pattern: "Puhut + ko = Puhutko suomea? · On + ko = Onko sinulla aikaa?" },
        { labelAr: "توكيد كلمة أخرى في السؤال", pattern: "Suomeako sinä puhut? (أبالفنلندية تحديداً تتحدث؟)" },
      ],
      explanationAr: [
        "لاحظ التوافق الصائتي حتى في أداة السؤال: -ko للخلفية (Asutko) و -kö للأمامية والمحايدة (Tiedätkö / Oletko — مهلاً olet تحوي o لذلك تأخذ -ko: Oletko!).",
        "أشهر أدوات الاستفهام: mikä/mitä (ما/ماذا)، kuka (مَن)، missä (أين)، mistä (من أين)، mihin/minne (إلى أين)، milloin (متى)، miksi (لماذا)، kuinka/miten (كيف).",
      ],
      examples: [
        { target: "Puhutko arabiaa vai englantia?", ar: "هل تتحدث العربية أم الإنجليزية؟" },
        { target: "Missä lähin metroasema on?", ar: "أين تقع أقرب محطة مترو؟" },
      ],
      mistakes: [
        { wrong: "Sinä puhutko suomea?", right: "Puhutko (sinä) suomea?", whyAr: "الكلمة الملحق بها -ko/-kö يجب أن تحتل الموضع الأول في السؤال." },
      ],
      quiz: [
        {
          promptAr: "كيف تسأل: (هل أنت سعيد؟) باستخدام olet و iloinen؟",
          options: ["Oletko iloinen?", "Oletkö iloinen?", "Sinä oletko iloinen?", "Ko olet iloinen?"],
          answerIndex: 0,
          explanationAr: "توضع olet أولاً، ولأنها تحوي الصائت الخلفي o تأخذ -ko فتصبح Oletko iloinen?.",
        },
      ],
    },
    {
      id: "fi-a1-partitive-intro-and-possession-minulla-on",
      level: "A1",
      titleAr: "التملك بـ (Minulla on) ومقدمة الحالة الجزئية (Partitiivi)",
      titleTarget: "Omistusrakenne (minulla on) ja partitiivin alkeet",
      summaryAr: "لا تملك الفنلندية فعلاً مستقلاً بمعنى (يملك have)؛ بل تقول حرفياً (على عندي يوجد... Minulla on)، كما تعدّ حالة Partitiivi أساس المفعول والكميات.",
      formulas: [
        { labelAr: "التعبير عن الملكية", pattern: "مالك + -lla/-llä + on + المملوك (Minulla on kissa = لدي قطة) ↔ Minulla ei ole kissaa (النفي يضع المملوك في Partitiivi!)" },
        { labelAr: "نهايات Partitiivi الأساسية", pattern: "-a/-ä (taloa, kirjaa) · -ta/-tä (maata, teetä) · -tta/-ttä (perhettä)" },
      ],
      explanationAr: [
        "بمجرد دخول النفي على جملة التملك أو الفعل المتعدي، يتحول الاسم فوراً إلى حالة الجزئية (Partitiivi): Minulla on auto (لدي سيارة) ↔ Minulla ei ole autoa (ليس لدي سيارة).",
        "كما تُستخدم حالة Partitiivi بعد الأرقام من 2 فصاعداً (kaksi kirjaa = كتابان — مفرد في Partitiivi لا جمع!) وبعد الكلمات الدالة على الكمية غير المحدودة: Juon kahvia (أشرب قهوة).",
      ],
      examples: [
        { target: "Sinulla on kaunis koti, mutta minulla ei ole vielä asuntoa.", ar: "لديك منزل جميل، ولكن ليس لدي شقة بعد." },
        { target: "Haluaisin kaksi kuppia teetä, kiitos.", ar: "أود كوبين من الشاي، من فضلك." },
      ],
      mistakes: [
        { wrong: "Minulla on kaksi kirjat.", right: "Minulla on kaksi kirjaa.", whyAr: "الرقم فوق الواحد (kaksi فما فوق) يتبعه الاسم في المفرد بحالة Partitiivi لا الجمع." },
      ],
      quiz: [
        {
          promptAr: "أكمل النفي الصحيح: Hänellä ei ole ___ (aika = وقت).",
          options: ["aikaa", "aika", "ajat", "ajassa"],
          answerIndex: 0,
          explanationAr: "الشيء غير المملوك في نفي الملكية يأخذ حالة Partitiivi فتصبح aika → aikaa.",
        },
      ],
    },
    // ==================== A2 ====================
    {
      id: "fi-a2-consonant-gradation-kpt",
      level: "A2",
      titleAr: "تدرج الصوامت (Astevaihtelu): تناوب k-p-t بين القوي والضعيف",
      titleTarget: "Konsonanttivaihtelu (k-p-t-vaihtelu)",
      summaryAr: "عندما يُغلق المقطع بإضافة لاحقة مثل -n أو -ssa، تضعف الصوامت المشددة والمفردة (kk→k, pp→p, tt→t, k→Ø, p→v, t→d).",
      formulas: [
        { labelAr: "تضعيف المشدد", pattern: "kk → k (kukka → kukan) · pp → p (kauppa → kaupassa) · tt → t (tyttö → tytön)" },
        { labelAr: "تضعيف المفرد", pattern: "k → Ø (joki → joen) · p → v (leipä → leivän) · t → d (katu → kadulla)" },
        { labelAr: "تليين المجموعات", pattern: "nk → ng (Helsinki → Helsingissä) · nt → nn · mp → mm · lt → ll · rt → rr" },
      ],
      explanationAr: [
        "لماذا تتغير وسط الكلمة في الفنلندية؟ القاعدة الصوتية: المقطع المفتوح (ينتهي بحرف علة حر مثل kau-pa-) قوي، والمقطع المغلق بحرف ساكن (kau-pas-sa) يضغط الصوت فيضعف الصامت (pp → p).",
        "في الأفعال من النوع 1 مثل nukkua (ينام)، الجذر في (hän nukkuu) قوي، أما مع اللواحق المغلقة (-n / -t / -mme / -tte) فيضعف: nukun, nukut, nukumme, nukutte، ويعود قوياً في he nukkuvat!",
      ],
      examples: [
        { target: "Olen kaupassa ostamassa leipää ja kukkia.", ar: "أنا في المتجر أشتري خبزاً وزهوراً (kauppa → kaupassa)." },
        { target: "Minä nukun kahdeksan tuntia, mutta hän nukkuu yhdeksän.", ar: "أنام ثماني ساعات، بينما هو ينام تسع ساعات." },
      ],
      mistakes: [
        { wrong: "Olen kauppalla / kauppassa.", right: "Olen kaupassa.", whyAr: "اللاحقة -ssa تغلق المقطع فتضعف pp إلى p (التدرج السليم)." },
      ],
      quiz: [
        {
          promptAr: "ما الصيغة الصحيحة لكلمة pankki (بنك) مع لاحقة (-ssa = في البنك)؟",
          options: ["pankissa", "pankkissa", "pangissa", "pankissä"],
          answerIndex: 0,
          explanationAr: "المشدد kk يضعف إلى k واحدة عند إضافة -ssa فيصبح pankissa.",
        },
      ],
    },
    {
      id: "fi-a2-verb-types-1-to-6",
      level: "A2",
      titleAr: "أنواع الأفعال الستة في الفنلندية (Verbityypit 1–6)",
      titleTarget: "Verbityypit 1–6 ja taivutusvartalot",
      summaryAr: "تصنيف كل أفعال الفنلندية حسب نهاية المصدر الأساسية يتيح لك تصريف أي فعل جديد بسهولة تامة.",
      formulas: [
        { labelAr: "النوع 2 (-da/-dä) و 3 (-lla/-nna/-rra/-sta)", pattern: "juoda → juon (بلا تطويل في hän juo!) · opiskella → opiskelen · mennä → menen" },
        { labelAr: "النوع 4 (-ata/-ota/-uta) و 5 (-ita)", pattern: "haluta → haluan (يريد، تقوى الصوامت!) · tarvita → tarvitsen (يحتاج: +tse-)" },
        { labelAr: "النوع 6 (-eta/-etä)", pattern: "vanheta → vanhenen (يشيخ: +ne-)" },
      ],
      explanationAr: [
        "في النوع 3 و4 انتبه لتدرج الصوامت العكسي (Käänteinen astevaihtelu): الجذر المصدري يكون ضعيفاً ويقوى عند التصريف! مثلاً: tavata (يلتقي) ← ميناء قوي: minä tapaan (حرف v يقوى إلى p)، ajatella (يفكر) ← minä ajattelen (t تقوى إلى tt).",
        "أشهر أفعال النوع 2: syödä (يأكل)، juoda (يشرب)، tehdä (يفعل — شاذ قليلاً: teen, teet, tekee)، nähdä (يرى: näen, näet, näkee).",
      ],
      examples: [
        { target: "Haluan juoda kahvia ja tavata ystäväni.", ar: "أريد شرب القهوة ومقابلة صديقي." },
        { target: "Mitä sinä tarvitset matkalle?", ar: "ماذا تحتاج للرحلة؟" },
      ],
      mistakes: [
        { wrong: "Minä halun / hän halu.", right: "Minä haluan / hän haluaa.", whyAr: "أفعال النوع الرابع المنتهية بـ -uta تحول t إلى a فتكوّن جذراً ينتهي بـ -ua: halua + n." },
      ],
      quiz: [
        {
          promptAr: "ما تصريف الفعل tavata (يلتقي — النوع 4) مع minä (أنا)؟",
          options: ["tapaan", "tavaan", "tavan", "tapatsen"],
          answerIndex: 0,
          explanationAr: "النوع الرابع يشهد تدرجاً عكسياً من الضعيف v إلى القوي p فتصبح tapaan.",
        },
      ],
    },
    {
      id: "fi-a2-six-local-cases-in-and-on",
      level: "A2",
      titleAr: "الحالات المكانية الست (في/من/إلى الداخل والخارج)",
      titleTarget: "Paikallissijat (sisä- ja ulkopaikallissijat)",
      summaryAr: "بدلاً من حروف الجر الإنجليزية (in, from, into, on, off, onto)، تلحق الفنلندية ست نهايات مكانية مذهلة الدقة بالاسم.",
      formulas: [
        { labelAr: "الداخلية (داخل حيز مغلق/مدينة)", pattern: "أين: -ssa/-ssä (talossa) · من: -sta/-stä (talosta) · إلى: -Vn/-seen/-hin (taloon)" },
        { labelAr: "الخارجية (على السطح/مفتوح/شخص)", pattern: "أين: -lla/-llä (pöydällä) · من: -lta/-ltä (pöydältä) · إلى: -lle (pöydälle)" },
      ],
      explanationAr: [
        "للتعبير عن الدخول إلى داخل مكان (Illatiivi)، نكرر الصائت الأخير ونضيف (-n): kauppa → kauppaan (إلى المتجر)، koti → kotiin (إلى البيت)، لكن بعد حرفين صائتين مختلفين نستخدم (-h + صائت + n): työ → työhön، وبعد طويل من مقطعين -seen: huone → huoneeseen.",
        "المدن الفنلندية تأخذ عموماً الحالات الداخلية (Helsingissä, Turussa)، مع استثناءات تاريخية مثل Tampere (Tampereella / Tampereelle).",
      ],
      table: {
        titleAr: "الحالات المكانية الست في الفنلندية",
        headers: ["السؤال", "الحالات الداخلية (في)", "الحالات الخارجية (على/عند)"],
        rows: [
          ["Missä? (أين؟)", "-ssa / -ssä (talossa)", "-lla / -llä (pöydällä)"],
          ["Mistä? (من أين؟)", "-sta / -stä (talosta)", "-lta / -ltä (pöydältä)"],
          ["Mihin? (إلى أين؟)", "-Vn / -hVn / -seen (taloon)", "-lle (pöydälle)"],
        ],
      },
      examples: [
        { target: "Lähden kotoa aamulla ja menen töihin bussilla.", ar: "أغادر البيت صباحاً وأذهب إلى العمل بالحافلة (-lla تعبر عن وسيلة النقل أيضاً!)." },
        { target: "Laita kirja pöydälle, älä lattialle!", ar: "ضع الكتاب على الطاولة، لا على الأرض!" },
      ],
      mistakes: [
        { wrong: "Menen kouluun bussissa.", right: "Menen kouluun bussilla.", whyAr: "وسائل المواصلات والأدوات تأخذ الحالة الخارجية -lla/-llä (بواسطة الحافلة)." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول: (أخرج من الغرفة huone) إذا كانت الغرفة huone- → huonee-؟",
          options: ["huoneesta", "huoneella", "huoneeseen", "huoneessa"],
          answerIndex: 0,
          explanationAr: "السؤال (من أين داخل مكان؟) يُجاب عنه بالحالة الداخلية للخروج -sta/-stä فتصبح huoneesta.",
        },
      ],
    },
    {
      id: "fi-a2-past-tense-imperfekti",
      level: "A2",
      titleAr: "الماضي البسيط (Imperfekti) وعلامته السحرية (-i-)",
      titleTarget: "Mennyt aika (imperfekti) ja i-tunnus",
      summaryAr: "يتشكل الماضي في الفنلندية بإدخال الحرف (-i-) قبل النهايات الشخصية، مع بعض التغييرات الصوتية المتوقعة.",
      formulas: [
        { labelAr: "القاعدة الأساسية", pattern: "جذر الفعل + -i- + النهاية الشخصية (asun → asuin · sanon → sanoin · istun → istuin)" },
        { labelAr: "حذف الصائت في الجذر", pattern: "-e- أو -ä- أو -i- تسقط قبل -i- الماضي (olen → olin · luen → luin · etsin → etsin!)" },
        { labelAr: "النوع 4 (تغيير t → si)", pattern: "haluta → halusin · tavata → tapasin" },
      ],
      explanationAr: [
        "انتبه إلى ضمير الغائب (hän) في الماضي: لا يأخذ تطويلاً، بل ينتهي مباشرة بـ (-i): hän asui, hän oli, hän luki, hän halusi.",
        "كما أن حرف (-a-) في أفعال النوع الأول ذات المقطعين يتحول إما إلى (-o-) قبل (-i-) إذا كان الصائت الأول a/e/i (antaa → antoi)، أو يسقط إذا كان الصائت الأول o/u (ostaa → osti).",
      ],
      examples: [
        { target: "Eilen satoi vettä, joten jäin kotiin ja luin kirjaa.", ar: "أمس أمطرت السماء، لذا بقيتُ في البيت وقرأتُ كتاباً." },
        { target: "Tapasimme ystävät kahvilassa viime viikolla.", ar: "قابلنا الأصدقاء في المقهى الأسبوع الماضي." },
      ],
      mistakes: [
        { wrong: "Hän olii eilen väsynyt.", right: "Hän oli eilen väsynyt.", whyAr: "صيغة الماضي مع hän تنتهي بـ i مفردة (oli) دون تطويل." },
      ],
      quiz: [
        {
          promptAr: "ما الماضي الصحيح للفعل ostaa (يشتري) مع minä؟",
          options: ["ostin", "ostoin", "ostasin", "ostaain"],
          answerIndex: 0,
          explanationAr: "الفعل ostaa يحتوي على o في المقطع الأول فتسقط a قبل لاحقة الماضي i لتصبح ostin.",
        },
      ],
    },
    {
      id: "fi-a2-negative-past-and-perfect",
      level: "A2",
      titleAr: "نفي الماضي والزمن التام (en tehnyt / olen tehnyt)",
      titleTarget: "Imperfektin kielto ja perfekti (-nut/-nyt)",
      summaryAr: "لنفي الماضي نستخدم نفس فعل النفي (en/et/ei) مع اسم المفعول الفعلي (-nut/-nyt، وفي الجمع -neet)!",
      formulas: [
        { labelAr: "نفي الماضي", pattern: "en/et/ei + اسم المفعول مفرد (-nut/-nyt) · emme/ette/eivät + جمع (-neet)" },
        { labelAr: "المضارع التام (Perfekti)", pattern: "olen/olet/on + اسم المفعول (-nut/-nyt) ↔ olemme/olette/ovat + (-neet)" },
      ],
      explanationAr: [
        "لاحظ كيف يتفق شكل اسم المفعول مع عدد الفاعل! للمفرد نضيف -nut/-nyt (أو -lut/-sut/-rut مع النوع 3 مثل ollut, mennyt, pessyt)، وللجمع نغيّر النهاية إلى -neet: En käynyt eilen (لم أزر أمس) ↔ Emme käyneet eilen (لم نزر أمس).",
        "ويُكوَّن المضارع التام بسهولة بوضع (olla) في الحاضر قبل اسم المفعول نفسه: Oletko koskaan käynyt Lapissa? (هل زرت لابلاند من قبل؟).",
      ],
      examples: [
        { target: "En ehtinyt syödä aamiaista tänä aamuna.", ar: "لم ألحق بتناول الإفطار هذا الصباح." },
        { target: "He eivät ole vielä palanneet matkalta.", ar: "هم لم يعودوا من الرحلة بعد." },
      ],
      mistakes: [
        { wrong: "He eivät käynyt kaupassa.", right: "He eivät käyneet kaupassa.", whyAr: "الفاعل الجمع he يتطلب صيغة الجمع لاسم المفعول (-neet) لا المفرد (-nyt)." },
      ],
      quiz: [
        {
          promptAr: "أكمل نفي الماضي للجمع: Me emme ___ sitä elokuvaa (nähdä = يرى ← nähnyt).",
          options: ["nähneet", "nähnyt", "näimme", "näe"],
          answerIndex: 0,
          explanationAr: "في نفي الماضي الجمع تأخذ الكلمة لاحقة الجمع -neet: nähneet.",
        },
      ],
    },
    // ==================== B1 ====================
    {
      id: "fi-b1-object-cases-partitive-vs-total",
      level: "B1",
      titleAr: "إعراب المفعول به: الصراع بين الجزئية (Partitiivi) والكلّي (Totaaliobjekti)",
      titleTarget: "Objektin sijanvalinta: partitiivi vs. genetiivi/nominatiivi",
      summaryAr: "القلب النابض لقواعد الفنلندية: المفعول يتلون إعرابياً حسب تمام الفعل (هل اكتمل الحدث أم ما زال مستمراً؟ وهل الجملة منفية؟).",
      formulas: [
        { labelAr: "1. النفي دائماً ← Partitiivi", pattern: "En lue kirjaa · En ostanut autoa" },
        { labelAr: "2. الحدث المستمر / غير المكتمل / الكمية غير المحددة ← Partitiivi", pattern: "Luen kirjaa juuri nyt (أقرأ في الكتاب حالياً، لم أُنهِه)" },
        { labelAr: "3. الحدث المكتمل والمحدد (Totaaliobjekti)", pattern: "Luin kirjan (قرأت الكتاب كاملاً: -n) · Osta kirja! (الأمر يأخذ Nominatiivi!) · Luin kirjat (الجمع يأخذ -t)" },
      ],
      explanationAr: [
        "هذه القاعدة تحل محل الأزمنة المستمرة والتامة في لغات أخرى! الفرق بين (Rakensin taloa = كنت أبني بيتاً ولم أفرغ بعد) و (Rakensin talon = بنيت البيت وأنجزته بالكامل) هائل الدلالة.",
        "متى يكون المفعول الكلّي في حالة الرفع (Nominatiivi بدون -n) بدلاً من (-n)؟ في ثلاث حالات: 1) في صيغة الأمر (Osta tämä talo!)، 2) في المبني للمجهول (Talo ostettiin)، 3) في التراكيب اللازمة مثل Täytyy ostaa talo (يجب شراء بيت).",
      ],
      examples: [
        { target: "Kirjoitan raporttia koko iltapäivän, ja huomenna lähetän valmiin raportin.", ar: "سأكون منكباً على كتابة التقرير طوال الظهيرة (partitiivi)، وغداً أرسل التقرير المنجز (genetiivi -n)." },
        { target: "Ota sateenvarjo mukaan! Ulkona sataa.", ar: "خذ المظلة معك! في الخارج تمطر (أمر ← رفع بلا -n)." },
      ],
      mistakes: [
        { wrong: "Osta kirjan! (في الأمر للمخاطب).", right: "Osta kirja!", whyAr: "المفعول الكلي مع فعل الأمر المفرد لا يأخذ -n بل يبقى في حالة Nominatiivi." },
      ],
      quiz: [
        {
          promptAr: "اختر المفعول الصحيح للدلالة على أنك (أكلتَ التفاحة omena كلها بالكامل في الماضي):",
          options: ["Söin omenan.", "Söin omenaa.", "En syönyt omenan.", "Syö omenan!"],
          answerIndex: 0,
          explanationAr: "الفعل المكتمل المثبت مع مفعول مفرد معدود يأخذ حالة المفعول الكلي المنتهية بـ -n (omenan).",
        },
      ],
    },
    {
      id: "fi-b1-passive-passiivi-and-spoken-me-form",
      level: "B1",
      titleAr: "المبني للمجهول الفنلندي (Passiivi) واستخدامه الشائع لـ (نحن نـ...)",
      titleTarget: "Passiivi (nykyaika ja menneisyys) sekä puhekielen me-muoto",
      summaryAr: "لا يُذكر الفاعل الصريح مع المبني للمجهول في الفنلندية، وتُستعمل هذه الصيغة في الحديث اليومي لتحل محل صيغة (Me + فعل)!",
      formulas: [
        { labelAr: "حاضر المجهول (-taan/-tään / -daan/-dään / -llaan)", pattern: "puhutaan · syödään · mennään · ostetaan" },
        { labelAr: "ماضي المجهول (-ttiin / -tiin)", pattern: "puhuttiin · syötiin · mentiin · ostettiin" },
        { labelAr: "التام والنفي في المجهول", pattern: "on puhuttu · ei puhuta (حاضر) · ei puhuttu (ماضٍ)" },
      ],
      explanationAr: [
        "بما أن الفنلندية تمنع ذكر فاعل (بواسطة فلان by...) مع المبني للمجهول (تقول فقط 'نُشر الكتاب' ولا تقول 'نُشر الكتاب من قِبل المؤلف')، فإن المجهول يدل دائماً على فاعل بشري مجهول أو عام (الناس).",
        "وفي اللغة المحكية اليومية في هلسنكي وكل فنلندا، يستخدم الفنلنديون المجهول مع الضمير (Me = نحن): Me mennään! (هيا نذهب)، Me syötiin pizzaa (أكلنا بيتزا)، Me ei puhuta (نحن لا نتكلم).",
      ],
      examples: [
        { target: "Suomessa juodaan paljon kahvia ja mennään usein saunaan.", ar: "في فنلندا يُشرب الكثير من القهوة ويُذهب كثيراً إلى الساونا." },
        { target: "Tätä kysymystä ei käsitelty eilisen kokouksessa.", ar: "لم تُناقش هذه المسألة في اجتماع الأمس." },
      ],
      mistakes: [
        { wrong: "Kirja kirjoitettiin Minnan toimesta (ترجمة حرفية للإنجليزية).", right: "Minna kirjoitti kirjan.", whyAr: "تفضل الفنلندية الأصيلة الجملة المعلومة إذا كان الفاعل معروفاً ومذكوراً." },
      ],
      quiz: [
        {
          promptAr: "كيف تُنفي جملة المجهول في الحاضر: (Tehdään työ = يُنجز العمل)؟",
          options: ["Työtä ei tehdä.", "Työ ei tehdään.", "Työ ei tehtiin.", "Työ ei ole tehnyt."],
          answerIndex: 0,
          explanationAr: "نفي حاضر المجهول يُسقط النهاية (-än) فيبقى ei tehdä، كما يتحول المفعول työ إلى جزئي työtä.",
        },
      ],
    },
    {
      id: "fi-b1-conditional-isi",
      level: "B1",
      titleAr: "صيغة الشرط والطلب اللطيف (-isi- / Konditionaali)",
      titleTarget: "Konditionaali (-isi-)",
      summaryAr: "إدراج المقطع (-isi-) قبل النهاية الشخصية يحول أي فعل إلى صيغة الطلب المؤدب أو الشرط الافتراضي.",
      formulas: [
        { labelAr: "الصياغة", pattern: "الجذر القوي للحاضر + -isi- + نهاية الضمير (haluaisin · tulisin · hän olisi)" },
        { labelAr: "حذف الصائت", pattern: "صائت -e-/-i- يسقط قبل -isi- (olisin, menisin)، و -a-/-ä- يبقيان (antaisin)!" },
      ],
      explanationAr: [
        "بعكس الماضي الذي يسبب تدرجاً ضعيفاً ويغيّر -a- إلى -o-، فإن المقطع (-isi-) يأخذ الجذر القوي دائماً ويُبقي (-a-/-ä-) سليمتين: antaa ← antaisin (كنتُ سأعطي)، لكن olisin (من olla).",
        "وفي الجملة الشرطية (Jos) تضع الفنلندية (-isi-) في شطري الشرط وجواب الشرط معاً، عكس الإنجليزية! نقول: Jos minulla olisi aikaa, matkustaisin enemmän (لو كان لدي وقت، لسافرتُ أكثر).",
      ],
      examples: [
        { target: "Voisitko auttaa minua tämän lomakkeen täyttämisessä?", ar: "هل لك أن تساعدني في ملء هذه الاستمارة؟ (طلب في غاية اللطف)." },
        { target: "Jos en olisi ollut sairas, olisin tullut juhliin.", ar: "لو لم أكن مريضاً، لكنتُ قد حضرت الحفل." },
      ],
      mistakes: [
        { wrong: "Jos minulla oli aikaa, matkustaisin.", right: "Jos minulla olisi aikaa, matkustaisin.", whyAr: "يجب وضع الفعل في صيغة Konditionaali (-isi-) في كل من جملة jos وجواب الشرط." },
      ],
      quiz: [
        {
          promptAr: "ما صيغة Konditionaali الصحيحة للفعل haluta (يريد) مع الضمير hän (لاحظ حذف النهاية الشخصية مع hän!)؟",
          options: ["haluaisi", "haluaisii", "halusisi", "haluisi"],
          answerIndex: 0,
          explanationAr: "جذر halua + isi → haluaisi، وضمير الغائب hän في الشرط ينتهي بـ -isi بلا نهاية إضافية.",
        },
      ],
    },
    {
      id: "fi-b1-necessity-täytyy-and-genitive-subject",
      level: "B1",
      titleAr: "أفعال الوجوب واللزوم (täytyy / pitää / on pakko) مع الفاعل المضاف (-n)",
      titleTarget: "Nesessiivirakenteet ja genetiivisubjekti",
      summaryAr: "تأخذ جمل الوجوب في الفنلندية فاعلاً في حالة المضاف إليه (-n) ويبقى الفعل جامداً في صيغة الغائب المفرد دائماً!",
      formulas: [
        { labelAr: "القالب الأساسي", pattern: "فاعل(-n) + täytyy / pitää / on pakko + مصدر (Minun täytyy opiskella)" },
        { labelAr: "النفي (عدم الوجوب!)", pattern: "Minun ei tarvitse opiskella (ولا نستخدم täytyy في النفي أبداً!)" },
      ],
      explanationAr: [
        "نقطة فارقة مهمة: لا يجوز في الفنلندية الفصحى نفي الفعل täytyy (لا تقل *Minun ei täydy)! لنفي الضرورة استبدل الفعل فوراً بـ (ei tarvitse = لا يلزم)، وللتحريم والمنع قل (Minun ei saa... = لا يجوز لي).",
        "وتذكر كذلك قاعدة المفعول مع هذا التركيب: إذا لم يسبقه نفي، فالمفعول المفرد يكون في Nominatiivi (بلا -n) لأن الفاعل نفسه قد استهلك المضاف إليه! نقول: Minun täytyy ostaa uusi auto (وليس *uuden auton).",
      ],
      examples: [
        { target: "Sinun täytyy lähettää hakemus ennen perjantaita.", ar: "يجب عليك إرسال الطلب قبل يوم الجمعة." },
        { target: "Meidän ei tarvitse kiirehtiä, juna lähtee vasta tunnin kuluttua.", ar: "لا يلزمنا الاستعجال، القطار لن يغادر إلا بعد ساعة." },
      ],
      mistakes: [
        { wrong: "Minä täytyyn ostaa uuden tietokoneen.", right: "Minun täytyy ostaa uusi tietokone.", whyAr: "الفاعل هنا في المضاف إليه (Minun)، والفعل جامد (täytyy)، والمفعول الكلي المفرد بدون -n (uusi tietokone)." },
      ],
      quiz: [
        {
          promptAr: "كيف تنفي الضرورة في جملة: (Sinun täytyy maksaa nyt = يجب أن تدفع الآن)؟",
          options: ["Sinun ei tarvitse maksaa nyt.", "Sinun ei täytyy maksaa nyt.", "Sinä et täydy maksaa nyt.", "Sinun täytyy ei maksaa nyt."],
          answerIndex: 0,
          explanationAr: "نفي الوجوب يستخدم ei tarvitse دائماً مع إبقاء الفاعل في حالة المضاف إليه Sinun.",
        },
      ],
    },
    {
      id: "fi-b1-ma-infinitive-menen-syömään",
      level: "B1",
      titleAr: "المصدر الثالث (MA-infinitiivi: -maan/-mään, -massa/-mässä)",
      titleTarget: "Kolmas infinitiivi (MA-infinitiivi)",
      summaryAr: "المصدر المختوم بـ (-ma/-mä) يقبل اللواحق المكانية ليعبر عن الذهاب لفعل شيء أو التلبس بفعله حالياً أو الامتناع عنه.",
      formulas: [
        { labelAr: "أذهب لـ... (Illatiivi -maan/-mään)", pattern: "Menen nukkumaan · Opin puhumaan · Aloitan opiskelemaan" },
        { labelAr: "حالة الانشغال الآني (-massa/-mässä)", pattern: "Olen syömässä (أنا أتغدى/في وسط الأكل الآن)" },
        { labelAr: "العائد أو الممتنع (-masta/-mästä / -matta/-mättä)", pattern: "Tulen uimasta (قادم من السباحة) · jäin tulematta (لم أحضر)" },
      ],
      explanationAr: [
        "لصياغة المصدر الثالث، نأخذ جذر الضمير الجمع الغائب (he) دون نهاية -vat: he opiskelevat ← opiskele- + maan = opiskelemaan.",
        "كما أن لاحقة (-matta / -mättä = بدون فعل كذا) مفيدة جداً في B1 فما فوق: Lähdin kotoa syömättä aamiaista (غادرت البيت دون تناول الإفطار).",
      ],
      examples: [
        { target: "Kaverini jäi katsomaan elokuvaa, kun minä menin jo nukkumaan.", ar: "بقي صديقي يشاهد الفيلم، بينما ذهبتُ أنا إلى النوم." },
        { target: "Älä lähde sanomatta hyvästi!", ar: "لا تغادر دون أن تقول وداعاً!" },
      ],
      mistakes: [
        { wrong: "Menen nukkua.", right: "Menen nukkumaan.", whyAr: "أفعال الحركة والذهاب والبدء تتطلب المصدر الثالث -maan/-mään." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول: (أنا جالس في المقهى أدرس الآن) باستخدام opiskella (← he opiskelevat)؟",
          options: ["Olen kahvilassa opiskelemassa.", "Olen kahvilassa opiskelemaan.", "Olen kahvilassa opiskella.", "Olen kahvilassa opiskelemasta."],
          answerIndex: 0,
          explanationAr: "للتعبير عن الوجود في حالة فعل مستمر حالياً نستخدم حالة Inessiivi للمصدر الثالث: -massa/-mässä.",
        },
      ],
    },
    // ==================== B2 ====================
    {
      id: "fi-b2-plural-cases-partitive-genitive-illative",
      level: "B2",
      titleAr: "إعراب الجمع المركّب: (-i- / -j-) في الجزئي والمضاف إليه الجمع",
      titleTarget: "Monikon taivutus (monikon partitiivi ja genetiivi)",
      summaryAr: "أهم تحدٍّ في مستوى B2 هو صياغة الجمع في الحالات غير المرفوعة باستخدام علامة الجمع (-i- أو -j-) قبل اللاحقة.",
      formulas: [
        { labelAr: "الجمع الجزئي (Monikon partitiivi)", pattern: "kirja + i + a → kirjoja · talo + j + a → taloja · kieli → kieliä" },
        { labelAr: "المضاف إليه الجمع (Monikon genetiivi)", pattern: "-ien / -jen / -iden / -ten (talojen · maiden · opiskelijoiden · lasten)" },
        { labelAr: "الاستعمالات الأساسية", pattern: "paljon ystäviä (كثير من الأصدقاء) · suomalaisia kaupunkeja · lasten lelut" },
      ],
      explanationAr: [
        "بما أن الكلمات الدالة على الكثرة (paljon, monta) والصفات الخبرية للأجناس أو المجموعات تأخذ الجمع الجزئي، فلا غنى لمتعلم B2 عنه: Nämä kirjat ovat hyviä (هذه الكتب جيدة — نكرة الصفة الجمع تأخذ partitiivi غالباً!).",
        "وتذكّر أن حرف (-j-) يظهر بين حرفي علة في الجمع الجزئي لثلاثي المقاطع أو الكلمات المنتهية بـ o/u/y/ö: talo → taloja، بينما تنقلب (-a-) إلى (-o-) أحياناً مع كلمات مثل kirja → kirjoja، أو تسقط في كلمات من باب kissa → kissoja مقابل koira → koiria.",
      ],
      examples: [
        { target: "Minulla on paljon hyviä ystäviä eri maista.", ar: "لدي الكثير من الأصدقاء الطيبين من دول مختلفة." },
        { target: "Suomen suurimpien kaupunkien väkiluku kasvaa.", ar: "يتزايد عدد سكان أكبر المدن الفنلندية (مضاف إليه جمع!)." },
      ],
      mistakes: [
        { wrong: "Omena on kalliit (وصف الجمع بالرفع دون تمييز الصنف).", right: "Omenat ovat kalliita.", whyAr: "الاسم الجمع غير القابل للعدّ ككتلة متماسكة (أو الصفات الوصفية للأصناف العامة) يأخذ جمع Partitiivi للخبر: kalliita." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة للجمع الجزئي في جملة: Kaupassa oli paljon ___ (uusi auto).",
          options: ["uusia autoja", "uudet autot", "uusien autojen", "uusia autossa"],
          answerIndex: 0,
          explanationAr: "بعد paljon يأتي الجمع في حالة Partitiivi المتطابقة بين الصفة والموصوف: uusia autoja.",
        },
      ],
    },
    {
      id: "fi-b2-possessive-suffixes-omistusliitteet",
      level: "B2",
      titleAr: "لواحق الملكية (-ni, -si, -nsa, -mme, -nne) وقواعد حذف الضمير",
      titleTarget: "Omistusliitteet (possessiivisuffiksit)",
      summaryAr: "في الفنلندية الفصحى، لا يُكتفى بـ Minun auto بل تُلحق نهاية الملكية بالاسم نفسه (Minun autoni)، وغالباً يُستغنى عن Minun أصلاً!",
      formulas: [
        { labelAr: "اللواحق الست", pattern: "-ni (لي) · -si (لك) · -nsa/-nsä أو تطويل+n (له/لهم) · -mme (لنا) · -nne (لكم)" },
        { labelAr: "متى يُحذف الضمير المضاف (Minun)?", pattern: "في الجمل غير التوكيدية (يصبح autoni = سيارتي) · وعند الغائب فقط إذا عاد للفاعل نفسه!" },
      ],
      explanationAr: [
        "هنا نقطة بالغة الدقة: مع ضمير الغائب (hän / he)، إذا أردت أن تقول (سيارته هو — عائدة للفاعل) تحذف hänen وتترك اللاحقة على الاسم: Hän pesee autonsa. أما إذا كانت سيارة شخص آخر، فتستعمل hänen فقط بدون اللاحقة -nsa على الاسم؟ لا، في الفصحى تظل hänen autonsa وتُعرف بالسياق، لكن عند الإحالة لنفس الفاعل تُحذف hänen تماماً!",
        "لاحظ أيضاً أن لاحقة الملكية تلحق الاسم *بعد* لاحقة الحالة الإعرابية (وتحذف -n و -t النهائية للجمع والمضاف إليه): talo + ssa + ni = talossani (في بيتي).",
      ],
      examples: [
        { target: "Unohdin avaimeni kotiin, mutta ystäväni toi omansa.", ar: "نسيتُ مفاتيحي في البيت، لكن صديقي أحضر مفاتيحه (هو)." },
        { target: "Hän rakastaa työtään ja kollegoitaan.", ar: "هو يحب عمله وزملاءه (-nsä أو إطالة الصائت + n بعد الحالات المنتهية بصائت!)." },
      ],
      mistakes: [
        { wrong: "Minun auto on rikki (في الكتابة الفصحى الرسمية).", right: "(Minun) autoni on rikki.", whyAr: "في الفنلندية الفصحى المكتوبة يتطلب ضمير الملكية Minun وجود لاحقة الملكية -ni على الاسم." },
      ],
      quiz: [
        {
          promptAr: "كيف تكتب (في مدينتنا) باستخدام kaupunki → kaupungissa و (-mme)؟",
          options: ["kaupungissamme", "kaupungimme", "meidän kaupungissa", "kaupunkissamme"],
          answerIndex: 0,
          explanationAr: "تُلصق لاحقة الملكية (-mme) بعد لاحقة الحالة المكانية (-ssa) التي تفرض التدرج الضعيف (nk → ng): kaupungissamme.",
        },
      ],
    },
    {
      id: "fi-b2-participles-va-nut-tu-ma",
      level: "B2",
      titleAr: "أسماء الفاعل والمفعول الأربعة (-va, -nut, -tu, -ma) كصفات قبل الاسم",
      titleTarget: "Partisiipit (VA, NUT, TU, MA) adjektiiveina",
      summaryAr: "تستغني الفنلندية المتقدمة عن جمل (الذي/التي) الطويلة بتحويل الفعل إلى صفة تسبق الاسم مباشرة وتتطابق معه إعرابياً!",
      formulas: [
        { labelAr: "اسم فاعل حاضر (-va/-vä)", pattern: "nukkuva lapsi (الطفل النائم) · tuleva viikko (الأسبوع القادم)" },
        { labelAr: "اسم فاعل ماضٍ (-nut/-nyt) / اسم مفعول ماضٍ (-tu/-ty / -ttu)", pattern: "saapunut kirje (الرسالة الواصلة) · korjattu auto (السيارة المصلَحة)" },
        { labelAr: "اسم المفعول ذو الفاعل (Agenttipartisiippi: -ma/-mä)", pattern: "äidin leipoma kakku (الكعكة التي خبزتها الأم!)" },
      ],
      explanationAr: [
        "اسم المفعول ذو الفاعل (-ma/-mä) من روائع الفنلندية: إذا أردت أن تذكر *مَن* فعل الشيء داخل عبارة اسمية مدمجة، تضع الفاعل في حالة المضاف إليه (-n) وتلصق (-ma/-mä) بجذر الفعل: Pekan kirjoittama kirja (الكتاب الذي كتبه بيكّا)!",
        "تتصرف كل هذه المشتقات كصفات عادية وتتطابق مع الاسم الموصوف في الحالة والعدد: luin Pekan kirjoittaman kirjan.",
      ],
      examples: [
        { target: "Kuvassa näkyvä rakennus on valmistunut viime vuonna.", ar: "المبنى الظاهر في الصورة اكتمل بناؤه العام الماضي." },
        { target: "Tarjoamme asiakkaiden toivomia palveluita.", ar: "نقدم الخدمات التي يرغبها العملاء (مفعول جمع جزئي ← toivomia)." },
      ],
      mistakes: [
        { wrong: "Pekka kirjoittama kirja.", right: "Pekan kirjoittama kirja.", whyAr: "الفاعل داخل عبارة Agenttipartisiippi يجب أن يكون في حالة المضاف إليه (-n)." },
      ],
      quiz: [
        {
          promptAr: "كيف تختصر (الرسالة التي أرسلَتها لي سارة Sara) بصيغة Agenttipartisiippi إذا كان lähettää (يرسل)؟",
          options: ["Saran lähettämä kirje", "Sara lähettämä kirje", "Saran lähettänyt kirje", "Saran lähetetty kirje"],
          answerIndex: 0,
          explanationAr: "نضع الفاعل في المضاف إليه (Saran) ثم الجذر القوي + -mä (lähettämä).",
        },
      ],
    },
    {
      id: "fi-b2-translative-and-essive-ksi-na",
      level: "B2",
      titleAr: "حالتا التحوّل والوظيفة (Translatiivi -ksi) والصفة المؤقتة (Essiivi -na)",
      titleTarget: "Translatiivi (-ksi) ja essiivi (-na/-nä)",
      summaryAr: "الفرق الجوهري بين ما أصبحتَ عليه أو صرتَ إليه (-ksi) وما تكونه أو تعمل به بصفة مؤقتة أو ظرفية (-na/-nä).",
      formulas: [
        { labelAr: "Translatiivi (-ksi): تحوّل / غاية / لغة / وقت محدد", pattern: "Hän opiskelee lääkäriksi (يدرس ليصبح طبيباً) · Käännä suomeksi! · ensi viikoksi" },
        { labelAr: "Essiivi (-na/-nä): دور / حالة مؤقتة / أيام وأعياد", pattern: "Työskentelen opettajana (أعمل معلماً) · Lapsena asuin maalla · maanantaina" },
      ],
      explanationAr: [
        "مع أفعال التغير والتحول والظن (tulla, muuttua, kasvaa, luulla, kutsua)، نستخدم حالة التحول (-ksi): Sää muuttui kylmäksi (أصبح الطقس بارداً — مع تطابق الصفة والاسم!).",
        "ومع أيام الأسبوع والمواسم وحالة الشخص وقت الفعل نستخدم Essiivi (-na/-nä): Ostin asunnon opiskelijana (اشتريتُ الشقة حين كنت طالباً). ملاحظة مهمة: لاحقة -ksi تأخذ الجذر الضعيف، بينما -na/-nä تأخذ الجذر القوي!",
      ],
      examples: [
        { target: "Valmistuttuani insinööriksi työskentelin aluksi suunnittelijana.", ar: "بعد تخرجي مهندساً (-ksi) عملتُ في البداية مصمماً (-na)." },
        { target: "Voitko sanoa sen vielä kerran hitaammin suomeksi?", ar: "هل يمكنك قول ذلك مرة أخرى ببطء أكثر باللغة الفنلندية؟" },
      ],
      mistakes: [
        { wrong: "Haluan tulla opettajana.", right: "Haluan tulla opettajaksi.", whyAr: "الفعل tulla (يصبح) يدل على تحول لشيء جديد، لذا يتطلب Translatiivi (-ksi)." },
      ],
      quiz: [
        {
          promptAr: "اختر الحالة الصحيحة لجملة: (تغيّر الماءُ tila إلى جليد jää):",
          options: ["Vesi muuttui jääksi.", "Vesi muuttui jäänä.", "Vesi muuttui jäässä.", "Vesi muuttui jäätä."],
          answerIndex: 0,
          explanationAr: "التحول من حالة إلى أخرى مع الفعل muuttua يتطلب الحالة -ksi (jääksi).",
        },
      ],
    },
    {
      id: "fi-b2-comparison-adjectives-adverbs",
      level: "B2",
      titleAr: "صيغ المقارنة والتفضيل في الصفات والأحوال (-mpi / -in / -mmin)",
      titleTarget: "Komparatiivi ja superlatiivi",
      summaryAr: "تصريف المقارنة والتفضيل عبر كل الحالات الإعرابية، وتحول النهاية -mpi إلى -mpa-/-mma- داخل التصريف!",
      formulas: [
        { labelAr: "مقارنة الصفات", pattern: "الجذر + -mpi (iso → isompi) · الحالات الأخرى: جذر + mpa-/mma- (isommassa talossa)" },
        { labelAr: "التفضيل (Superlatiivi)", pattern: "جذر + -in (iso → isoin · pieni → pienin · pitkä → pisin · hyvä → paras)" },
        { labelAr: "مقارنة الأحوال (Adverbit)", pattern: "nopeasti → nopeammin (أسرع) → nopeimmin (الأسرع)" },
      ],
      explanationAr: [
        "انتبه للتغيير الصائتي الطريف عند إضافة -mpi إلى صفة من مقطعين تنتهي بـ -a/-ä: فالحرف -a/-ä يتحول إلى -e-! مثل: vanha → vanhempi (أكبر سناً)، kylmä → kylmempi (أبرد).",
        "وفي التصريف الإعرابي تنقلب -mp- إلى -mm- عندما يُغلق المقطع (تدرج الصوامت!): isompi → isomman (مضاف إليه) → isommassa (في الأكبر).",
      ],
      examples: [
        { target: "Tämä ratkaisu on huomattavasti parempi kuin edellinen.", ar: "هذا الحل أفضل بمراحل من الحل السابق." },
        { target: "Yritän puhua selkeämmin ja huolellisemmin.", ar: "أحاول التحدث بوضوح أكبر وعناية أكثر." },
      ],
      mistakes: [
        { wrong: "vanhampi mies", right: "vanhempi mies", whyAr: "الصفة ذات المقطعين المنتهية بـ -a/-ä تقلب آخرها إلى e قبل علامة المقارنة -mpi." },
      ],
      quiz: [
        {
          promptAr: "كيف نقول (في البيت الأكبر) باستخدام iso (كبير)؟",
          options: ["isommassa talossa", "isompissa talossa", "isoimmassa talossa", "isossa talossa"],
          answerIndex: 0,
          explanationAr: "مقارنة iso هي isompi، وجذرها التصريفي المغلق مع -ssa هو isommassa.",
        },
      ],
    },
    // ==================== C1 ====================
    {
      id: "fi-c1-lauseenvastikkeet-temporal-referative",
      level: "C1",
      titleAr: "المصادر المختزلة (Lauseenvastikkeet): البدائل الرفيعة للجمل الفرعية",
      titleTarget: "Lauseenvastikkeet (aika-, referatiivi- ja finaalirakenne)",
      summaryAr: "سمة الأسلوب الأكاديمي والصحفي في الفنلندية: ضغط جمل (عندما / بعد أن / قال إن) في عبارة مصدرية موجزة بلاحقة ملكية!",
      formulas: [
        { labelAr: "آنية الحدث (-essa/-essä = بينما/عندما)", pattern: "Tullessani kotiin (= Kun tulin kotiin) näin kirjeen." },
        { labelAr: "سبقية الحدث (-tua/-tyä + ملكية = بعد أن)", pattern: "Syötyämme (= Kun olimme syöneet) lähdimme kävelylle." },
        { labelAr: "القول والعلم (Referatiivirakenne)", pattern: "Tiedän hänen asuvan täällä (= Tiedän, että hän asuu täällä)." },
      ],
      explanationAr: [
        "إذا كان الفاعل في الزمنيّة هو نفسه فاعل الجملة الرئيسية، يُوضع بصيغة لاحقة الملكية (-ni, -si, -nsa, -mme): Herätessäni join kahvia (حين استيقظتُ شربتُ قهوة). وإذا كان فاعلاً مختلفاً وُضع قبله في حالة المضاف إليه (-n): Auringon laskiessa ilma viilenee (مع غروب الشمس يبرد الهواء).",
        "أما التركيب التقريري (Referatiivirakenne) فيستبدل (että + جملة) بالمضاف إليه + المصدر المختوم بـ (-van/-vän) للحاضر و (-neen) للماضي: Luulin sinun jo lähteneen (ظننتُ أنك قد غادرتَ بالفعل!).",
      ],
      examples: [
        { target: "Tutkimuksen valmistuttua tulokset julkaistiin tieteellisessä lehdessä.", ar: "بعد اكتمال البحث، نُشرت النتائج في مجلة علمية." },
        { target: "Hän kertoi opiskelleensa arkkitehtuuria Aalto-yliopistossa.", ar: "أخبر أنه قد درس الهندسة المعمارية في جامعة آلتو (لاحظ -nsa عند تطابق الفاعل!)." },
      ],
      mistakes: [
        { wrong: "Tullessa kotiin, näin hänet (بلا لاحقة ملكية!).", right: "Tullessani kotiin näin hänet.", whyAr: "بما أن الفاعل هو المتكلم (أنا)، يجب إلصاق لاحقة الملكية -ni بالمصدر الزمني للدلالة على الفاعل." },
      ],
      quiz: [
        {
          promptAr: "اختر المكافئ المدمج للجملة: (Uskon, että hän voittaa kilpailun = أعتقد أنه سيفوز).",
          options: ["Uskon hänen voittavan kilpailun.", "Uskon hän voittavan kilpailun.", "Uskon hänen voittaessa kilpailun.", "Uskon voittaneen hänet."],
          answerIndex: 0,
          explanationAr: "التكافؤ التقريري لـ että + حاضر يأخذ المضاف إليه (hänen) + اسم الفاعل بعلامة -n (voittavan).",
        },
      ],
    },
    {
      id: "fi-c1-rare-cases-abessive-comitative-instructive",
      level: "C1",
      titleAr: "الحالات النادرة والأدبية: الحرمان (-tta) والمعية (-ine-) والأداة (-in)",
      titleTarget: "Harvinaiset sijat: abessiivi, komitatiivi ja instruktiivi",
      summaryAr: "استكمال الحالات الخمس عشرة الفنلندية بالتعبيرات الجامدة والأدبية الأصيلة في النثر والقانون والأمثال.",
      formulas: [
        { labelAr: "Abessiivi (-tta/-ttä = بدون)", pattern: "rahalla ja rahatta (بالمال وبدون مال) · syyttä suotta (بلا أدنى سبب)" },
        { labelAr: "Komitatiivi (-ine- + ملكية = بصحبة/مع)", pattern: "Hän saapui perheineen (وصل مع عائلته) · kaikkine kuluineen" },
        { labelAr: "Instruktiivi (-in = بواسطة/بكيفية)", pattern: "omin silmin (بأم عيني) · paljain käsin (باليدين العاريتين) · kaikin puolin (من كل النواحي)" },
      ],
      explanationAr: [
        "رغم ندرة هذه الحالات الثلاث مع الأسماء العادية مقارنة بالحالات المكانية، فإنها تحضر يومياً في الصحافة والفصحى والتعبيرات البلاغية الرفيعة؛ مثل (ilman rahaa أو rahatta).",
        "لاحظ أن Komitatiivi يكون جمع الشكل دائماً (-ine-) ويلزمه غالباً لاحقة ملكية إذا عاد لأشخاص: Ministeri avustajineen (الوزير مع مساعديه)، وتفهم المفرد أو الجمع من السياق!",
      ],
      examples: [
        { target: "Näin tilanteen omin silmin, joten voin vahvistaa asian epäilyksettä.", ar: "رأيت الموقف بأم عيني، لذا يمكنني تأكيد الأمر بلا أدنى شك." },
        { target: "Vanha talo puutarhoineen myytiin ennätysajassa.", ar: "بيع البيت القديم مع حديقته في وقت قياسي." },
      ],
      mistakes: [
        { wrong: "Hän tuli perheine (نسيان لاحقة الملكية مع Komitatiivi للمضاف البشري).", right: "Hän tuli perheineen.", whyAr: "الاسم في حالة Komitatiivi يأخذ لاحقة الملكية المناسبة للفاعل (هنا -en)." },
      ],
      quiz: [
        {
          promptAr: "ماذا تعني العبارة الأدبية الفنلندية: (kaikin tavoin)؟",
          options: ["بكل السبل / من كل الوجوه", "بدون أي طريقة", "مع عائلاتهم", "في جميع الطرقات"],
          answerIndex: 0,
          explanationAr: "tapa → tavoin (Instruktiivi الجمع من tapa) تعني 'بكل الطرق / بكل السبل'.",
        },
      ],
    },
    {
      id: "fi-c1-potential-mood-ne",
      level: "C1",
      titleAr: "صيغة الاحتمال الفعلي (Potentiaali: -ne-) في الخطاب الرسمي والصحافة",
      titleTarget: "Potentiaali (-ne-) todennäköisyyden ilmaisijana",
      summaryAr: "صيغة فعلية مستقلة في الفنلندية تعبّر عن الترجيح أو الاحتمال القوي بمعنى (ربما / على الأرجح / من المرجح أن).",
      formulas: [
        { labelAr: "القاعدة (-ne-)", pattern: "الجذر + -ne- + نهاية الشخص (puhu + ne + e = puhunee = ربما يتحدث)" },
        { labelAr: "الفعل الشاذ الأكثر شيوعاً (olla → lie-)", pattern: "lienen, lienet, lienee (من المرجح أن يكون), lienemme, lienevät" },
      ],
      explanationAr: [
        "رغم أن الحديث اليومي يفضل كلمة (ehkä = ربما) أو (varmaan = بالتأكيد)، فإن الإعلام الفنلندي والتقارير القانونية والأبحاث تستعمل صيغة Potentiaali بكثرة لأنها تضفي رصانة وموضوعية فورية: Hinta noussee ensi vuonna (من المرجح أن يرتفع السعر العام المقبل).",
        "وتتغير (-ne-) صوتياً عند التقائها بجذور النوع 3 (مثل l/r/s) عبر التماثل: tulla → tullee (للمحتمل قدومه)، mennä → mennee، nousta → noussee.",
      ],
      examples: [
        { target: "Tämä lienee yksi aikamme keskeisimmistä kysymyksistä.", ar: "لعل هذا يعد واحداً من أبرز أسئلة عصرنا." },
        { target: "Kokous pidettäneen ensi viikon tiistaina.", ar: "من المرجح أن يُعقد الاجتماع يوم الثلاثاء المقبل (صيغة مجهول محتمل!)." },
      ],
      mistakes: [
        { wrong: "Hän olenee kotona.", right: "Hän lienee kotona.", whyAr: "صيغة الاحتمال من الفعل olla شاذة وتُبنى من الجذر القديم lie-: lienee." },
      ],
      quiz: [
        {
          promptAr: "ما معنى الفعل (lienee) في الصحافة الفنلندية؟",
          options: ["من المرجح أنه / ربما يكون", "يجب أن يكون حتماً", "كان في الماضي البعيد", "لن يكون أبداً"],
          answerIndex: 0,
          explanationAr: "lienee هي صيغة Potentiaali للفعل olla وتعبر عن احتمال راجح.",
        },
      ],
    },
    {
      id: "fi-c1-clitics-kin-kaan-pa-han",
      level: "C1",
      titleAr: "اللواحق الخطابية المتصلة (-kin, -kaan, -pa, -han, -s): الروح الداخلية للجملة",
      titleTarget: "Liitepartikkelit (-kin, -kaan/-kään, -pa/-pä, -han/-hän)",
      summaryAr: "تلتصق جسيمات دقيقة بنهاية الكلمة في الفنلندية لتضيف نبرة التوكيد، المفاجأة، التذكير، أو التلطف دون حاجة لكلمات طويلة.",
      formulas: [
        { labelAr: "-kin (أيضاً / بالفعل) ↔ -kaan/-kään (لا ... حتى في النفي/السؤال)", pattern: "Minäkin tulen ↔ Minäkään en tule · Onko sekään totta?" },
        { labelAr: "-han/-hän (طبعاً، كما تعلم، تلطيف)", pattern: "Sehän on selvää! · Katsohan tänne! (انظر هنا من فضلك)" },
        { labelAr: "-pa/-pä (تعجب / تمنٍّ / إصرار)", pattern: "Onpa kaunis päivä! (يا له من يوم جميل!)" },
      ],
      explanationAr: [
        "انتبه لقاعدة لا غنى عنها: في الجمل المنفية لا يُسمح باستعمال (-kin) على الإطلاق! بل يجب قلبها فوراً إلى (-kaan / -kään): Eilenkin satoi (أمس أيضاً أمطرت) ↔ Eilenkään ei satanut (أمس أيضاً لم تمطر!).",
        "وتُلحق (-han/-hän) بأول كلمة في الجملة لإضفاء نغمة التذكير الودود (كما تعلم!) أو في الأسئلة لإزالة الحدة: Kuka hän oikeastaan on? ↔ Kukahan siellä on? (أتساءل مَن هناك بالباب؟).",
      ],
      examples: [
        { target: "Eihän meillä ollut siitä mitään tietoa, eikä kukaan muukaan tiennyt.", ar: "لم يكن لدينا أي علم بذلك بالطبع، ولم يعرف أي شخص آخر أيضاً." },
        { target: "Olipas se yllättävä käänne!", ar: "يا له حقاً من منعطف مفاجئ!" },
      ],
      mistakes: [
        { wrong: "Minäkin en tiedä.", right: "Minäkään en tiedä.", whyAr: "في السياق المنفي تتحول لاحقة التوكيد والإضافة (-kin) وجوباً إلى (-kaan / -kään)." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة الصحيحة لمعنى (هو أيضاً لم يحضر):",
          options: ["Hänkään ei tullut.", "Hänkin ei tullut.", "Hänhän ei tullut?", "Ei hänkäänkin tullut."],
          answerIndex: 0,
          explanationAr: "بما أن الجملة منفية (ei tullut) تتحول لاحقة (أيضاً) إلى (-kään) لتتوافق صائتياً مع hän.",
        },
      ],
    },
    {
      id: "fi-c1-postpositions-and-prepositions",
      level: "C1",
      titleAr: "حروف الإضافة المؤخرة (Postpositiot) وحروف الجر المتقدمة",
      titleTarget: "Postpositiot ja prepositiot (sijavaatimukset)",
      summaryAr: "تفضّل الفنلندية وضع ظرف المكان أو العلاقة *بعد* الاسم المضاف إليه (-n) مثل: talon takana (خلف البيت)، بينما يسبق عدد قليل منها الاسم بحالة Partitiivi.",
      formulas: [
        { labelAr: "Postpositiot (بعد الاسم في Genetiivi -n)", pattern: "pöydän alla (تحت الطاولة) · talon edessä (أمام) · kesän aikana (خلال) · sinun kanssasi (معك!)" },
        { labelAr: "Prepositiot (قبل الاسم في Partitiivi)", pattern: "ilman rahaa (بدون مال) · ennen lomaa (قبل العطلة) · keskellä yötä (في منتصف الليل)" },
      ],
      explanationAr: [
        "انتبه للتنسيق مع الضمائر في Postpositiot مثل (kanssa = مع، takana = خلف، edessä = أمام): تلزمها لاحقة الملكية دائماً في الفصحى: minun kanssani (أو اختصاراً: kanssani = معي)، sinun takanasi (خلفك).",
        "وكثير من حروف الإضافة المؤخرة يقبل التصرّف عبر الحالات الثلاث (السكون/الحركة من/الحركة إلى): pöydän alla (تحت الطاولة)، pöydän alta (من تحت الطاولة)، pöydän alle (إلى تحت الطاولة).",
      ],
      examples: [
        { target: "Kissa juoksi sohvan alta suoraan sängyn alle.", ar: "ركضت القطة من تحت الأريكة مباشرة إلى تحت السرير." },
        { target: "Keskustelimme aiheesta perusteellisesti ennen kokouksen alkua.", ar: "ناقشنا الموضوع بتعمق قبل بداية الاجتماع." },
      ],
      mistakes: [
        { wrong: "Kissa on pöytä alla.", right: "Kissa on pöydän alla.", whyAr: "الاسم الذي يسبق Postpositio يجب أن يوضع في حالة المضاف إليه (-n) مع تطبيق تدرج الصوامت (pöytä → pöydän)." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول: (ذهبتُ إلى المقهى مع صديقي ystävä) في الفصحى؟",
          options: ["Menin kahvilaan ystäväni kanssa.", "Menin kahvilaan kanssa ystäväni.", "Menin kahvilaan ystävää kanssa.", "Menin kahvilaan ystävä kanssa."],
          answerIndex: 0,
          explanationAr: "تأتي kanssa بعد المضاف إليه (ystäväni)، وتُلصق لاحقة الملكية -ni للدلالة على (صديقي).",
        },
      ],
    },
    // ==================== C2 ====================
    {
      id: "fi-c2-deep-syntactic-word-order-focus",
      level: "C2",
      titleAr: "حرية ترتيب الجملة الفنلندية ودورها البلاغي (Teema–Reema) والتنكير بالتأخير",
      titleTarget: "Sanajärjestys ja informaatiostruktuuri (teema–reema)",
      summaryAr: "نظراً لعدم وجود أدوات تعريف في الفنلندية، يقوم *ترتيب الكلمات* بمهمة أداة التعريف (a مقابل the)!",
      formulas: [
        { labelAr: "المعروف أولاً (The + فاعل)", pattern: "Kissa on pöydällä (القطةُ المعروفةُ على الطاولة)" },
        { labelAr: "الجديد مؤخراً (There is a ... + فاعل مؤخر)", pattern: "Pöydällä on kissa (على الطاولة قطةٌ نكرةٌ جديدة)" },
      ],
      explanationAr: [
        "هذه واحدة من أعمق خصائص الفنلندية في مستوى C2: تغير موضع الكلمة يغير تعريفها تماماً دون وجود كلمة a أو the! إذا قلتَ (Auto on pihalla) فالمعنى (السيارة في الفناء)، أما (Pihalla on auto) فالمعنى (في الفناء سيارة ما).",
        "وفي التركيب الوجودي (Eksistentiaalilause) عندما يكون الفاعل المؤخّر غير معدود أو جمعاً، يتحول هذا الفاعل من الرفع إلى حالة الجزئية (Partitiivi) ويبقى الفعل مفرداً دائماً: Pöydällä on kirjoja (على الطاولة كتبٌ — لاحظ on لا ovat!).",
      ],
      examples: [
        { target: "Huoneessa vallitsi syvä hiljaisuus, kun uudet tiedot tulivat julki.", ar: "ساد الغرفةَ صمتٌ عميق (تقديم المكان لتنكير الفاعل المؤخر وتفخيمه) حين ظهرت المعلومات الجديدة." },
        { target: "Koulutuksessa käsiteltiin muun muassa tekoälyn eettisiä kysymyksiä.", ar: "عولجت في التدريب جملةُ أمور من بينها القضايا الأخلاقية للذكاء الاصطناعي (بناء موضوعي محايد)." },
      ],
      mistakes: [
        { wrong: "Pöydällä ovat kirjoja.", right: "Pöydällä on kirjoja.", whyAr: "في الجملة الوجودية مع فاعل جمع في حالة Partitiivi، يلزم الفعل المفرد (on) دائماً ولا يطابق الجمع." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تعبّر بدقة عن (ثمة مشكلات كثيرة في النظام — نكرة وجودية)؟",
          options: ["Järjestelmässä on paljon ongelmia.", "Järjestelmässä ovat paljon ongelmia.", "Paljon ongelmia ovat järjestelmässä.", "Ongelmat on järjestelmässä paljon."],
          answerIndex: 0,
          explanationAr: "في الجملة الوجودية يسبق المكانُ الفعلَ المفرد (on) ويأتي الفاعل الجمع في Partitiivi.",
        },
      ],
    },
    {
      id: "fi-c2-fourth-and-fifth-infinitives",
      level: "C2",
      titleAr: "المصدران الرابع (-minen) والخامس (-maisillaan): الدقة الزمنية الفائقة",
      titleTarget: "Neljäs ja viides infinitiivi",
      summaryAr: "تحويل أي فعل إلى اسم حدث قياسي (-minen) أو التعبير عن اللحظة التي تسبق وقوع الفعل بثوانٍ (-maisillaan).",
      formulas: [
        { labelAr: "اسم الحدث المشتق (المصدر الرابع)", pattern: "جذر الغائب الجمع + -minen (lukeminen = القراءة · uiminen = السباحة)" },
        { labelAr: "على وشك الحدوث (المصدر الخامس)", pattern: "جذر + -maisillaan/-mäisillään + ملكية (Olin juuri lähtemäisilläni = كنتُ على وشك المغادرة لتوّي!)" },
      ],
      explanationAr: [
        "تُعامل صيغة (-minen) كاسم خالص يقبل كل الحالات الإعرابية: Pidän lukemisesta (أحب القراءة — تأخذ Elatiivi)، Keskustelemisella päästään ratkaisuun (بالحوار يُتوصل إلى حل).",
        "أما المصدر الخامس (-maisillaan) فهو جوهرة بلاغية تعبر عن حافة الحدث: Juna oli lähtemäisillään (كان القطار يهم بالانطلاق في تلك الثانية).",
      ],
      examples: [
        { target: "Pitkäaikainen suunnitteleminen tuottaa vihdoin tulosta.", ar: "إن التخطيط طويل الأمد يؤتي ثماره أخيراً." },
        { target: "Aurinko oli juuri laskemaisillaan horisontin taa, kun saavuimme rantaan.", ar: "كانت الشمس توشك تماماً على الغروب خلف الأفق عندما وصلنا إلى الشاطئ." },
      ],
      mistakes: [
        { wrong: "Olin lähtemäisillään kotiin (نسيان لاحقة الملكية للمتكلم).", right: "Olin lähtemäisilläni kotiin.", whyAr: "المصدر الخامس يتطلب حتماً لاحقة الملكية المطابقة للفاعل (-ni مع minä)." },
      ],
      quiz: [
        {
          promptAr: "ماذا تعني جملة: (Hän oli nukahtamaisillaan luennolla)?",
          options: ["كان على وشك أن يغفو أثناء المحاضرة", "كان نائماً منذ ساعة في المحاضرة", "منع نفسه تماماً من النوم", "استيقظ فجأة من المحاضرة"],
          answerIndex: 0,
          explanationAr: "صيغة المصدر الخامس (-maisillaan) تدل على الشروع المباشر أو القرب الحرج من وقوع الفعل.",
        },
      ],
    },
    {
      id: "fi-c2-kirjakieli-vs-puhekieli-mastery",
      level: "C2",
      titleAr: "الازدواجية الفصيحة والمحكية (Kirjakieli vs. Puhekieli) وإدارتها الأسلوبيّة",
      titleTarget: "Kirjakielen ja puhekielen tyyliero ja hallinta",
      summaryAr: "في الفنلندية مسافة واضحة بين اللغة المكتوبة الرسمية واللغة المحكية اليومية؛ والتمكن C2 يعني عدم خلط السجلين عشوائياً.",
      formulas: [
        { labelAr: "الضمائر والأرقام", pattern: "فصحى: minä, sinä, hän, me, he / kahdeksan ↔ محكية: mä, sä, se, me, ne / kaheksan" },
        { labelAr: "إسقاط الصوائت والنهايات في المحكية", pattern: "onko sinulla → onks sulla · olen menossa → oon menos · me menemme → me mennään" },
      ],
      explanationAr: [
        "يعرف المتعلم الخبير أن بعض الكلمات في المحكية (مثل se للإنسان بدلاً من hän، و mä tullut بدلاً من minä olen tullut، و -i الساقطة في loppu-i مثل tulis بدلاً من tulisi) طبيعية جداً في المقهى مع الأصدقاء، لكنها مرفوضة تماماً في خطاب جامعي أو بريد رسمي.",
        "وبالعكس، استخدام (Minun autoni / Me olemme) بلهجة متصلبة في محادثة عائلية يبدو متكلفاً؛ أما الحوار الأدبي والروائي المعاصر فيمزج ببراعة بين السرد الفصيح والحوار المحكي لإبراز الشخصيات.",
      ],
      examples: [
        { target: "فصحى: En ole vielä ehtinyt perehtyä kyseiseen asiakirjaan.", ar: "فصحى: لم يتح لي الوقت بعد للاطلاع على الوثيقة المعنية." },
        { target: "محكية: Mä en oo viel kerenny kattoo sitä paperii.", ar: "محكية: لسه ما لحقت أشوف هالورقة." },
      ],
      mistakes: [
        { wrong: "كتابة mä oon و me mennään في تقرير أكاديمي أو رسالة رسمية.", right: "استعمال minä olen و me menemme ولواحق الملكية الكاملة في الكتابة الرسمية.", whyAr: "الخلط العشوائي بين Kirjakieli و Puhekieli يكسر التجانس الأسلوبي." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تنتمي بامتياز إلى الفصحى المكتوبة الرصينة (Kirjakieli)؟",
          options: ["Emme ole vielä tehneet lopullista päätöstä asiassa.", "Me ei olla viel tehty lopullist päätöst täs asias.", "Me emme oo tehny lopullist päätöstä.", "Sä et varmaan tuu huomenna."],
          answerIndex: 0,
          explanationAr: "احتفاظها بتصريف Emme ole tehneet والتوافق الإعرابي الكامل يضعها في السجل الفصيح الصحيح.",
        },
      ],
    },
    {
      id: "fi-c2-nuanced-conjunctive-and-concessive",
      level: "C2",
      titleAr: "الروابط الأكاديمية الدقيقة وصيغ التنازل والتوكيد (vaikka / siitä huolimatta / olipa ... mikä hyvänsä)",
      titleTarget: "Myönnytysrakenteet ja akateeminen sidosteisuus",
      summaryAr: "إدارة الحجاج المعقد عبر التنازل القوي بـ (vaikkakin / joskin / siitä huolimatta että) وتركيب التعميم (olipa ... tahansa).",
      formulas: [
        { labelAr: "التعميم الشرطي الأنيق", pattern: "Olipa tilanne mikä tahansa / hyvänsä, ... (مهما كان الموقف...)" },
        { labelAr: "الاستدراك المتوازن في الحجاج", pattern: "... , joskin (مع أنه / ولو أنه) · siitä huolimatta, että ... · sikäli kuin ... (بقدر ما)" },
      ],
      explanationAr: [
        "استعمال (joskin) بدلاً من تكرار (mutta) يرفع مستوى المقال العلمي مباشرة؛ مثلاً: Tulos on lupaava, joskin aineisto on vielä rajallinen (النتيجة واعدة، وإن كانت العينة لا تزال محدودة).",
        "وللتعبير عن التحدي أو الشمول (مهما يكن)، تستهل الفصحى الفعل بصيغة الأمر التنازلي (Oli / Olkoon / Olipa): Tulkoon mitä tulee (ليأتِ ما يأتي) أو Mitä tahansa tapahtuukin (مهما حدث).",
      ],
      examples: [
        { target: "Uudistus on tarpeellinen, joskin sen käytännön toteutus vaatii huolellista valmistelua.", ar: "الإصلاح ضروري، وإن كان تنفيذه العملي يتطلب تحضيراً دقيقاً." },
        { target: "Olipa kyseessä kuinka monimutkainen ongelma tahansa, ratkaisu on löydettävissä.", ar: "مهما كانت المشكلة المعنية معقدة، فإن الحل قابل للإيجاد." },
      ],
      mistakes: [
        { wrong: "Huolimatta siitä että + ترتيب خطأ بعد حرف جر دون että.", right: "Huolimatta siitä, että... أو اسم في Elatiivi + huolimatta (Sateesta huolimatta).", whyAr: "كلمة huolimatta تأتي مع الاسم في حالة Elatiivi (-sta/-stä) قبلها، ومع الجملة عبر siitä, että." },
      ],
      quiz: [
        {
          promptAr: "أي تركيب صحيح لـ (على الرغم من الصعوبات vaikeudet)؟",
          options: ["vaikeuksista huolimatta", "vaikeudet huolimatta", "huolimatta vaikeuksia", "vaikeuksiin huolimatta"],
          answerIndex: 0,
          explanationAr: "تفرض huolimatta على الاسم السابق لها أن يكون في حالة Elatiivi (-sta/-stä): vaikeuksista huolimatta.",
        },
      ],
    },
    {
      id: "fi-c2-passive-participles-and-evaluative-idioms",
      level: "C2",
      titleAr: "البناءات المشتقة للالتزام والإمكانية (-ttava / -ttavissa) والتعبيرات الاصطلاحية",
      titleTarget: "Passiivin VA-partisiippi ja idiomaattiset rakenteet",
      summaryAr: "صيغتا (-ttava = ينبغي فعله / قابل للفعل) و (-ttavissa = متاح لـ) تختصران تعبيرات قانونية وإدارية كاملة في كلمة واحدة.",
      formulas: [
        { labelAr: "الوجوب بصيغة المجهول المستقبلي (-ttava/-tävä)", pattern: "Tämä on tehtävä (هذا يجب أن يُفعل) · Minun on mentävä (لا بد لي أن أذهب!)" },
        { labelAr: "القابلية والإمكانية (-ttavissa/-tävissä)", pattern: "Kirja on lainattavissa (الكتاب متاح للاستعارة) · Se on nähtävissä (يمكن رؤيته)" },
      ],
      explanationAr: [
        "تركيب (فاعل -n + on + اسم مفعول حاضر -tava/-ttävä مثل Minun on lähdettävä = يجب أن أغادر فوراً) يُعد أرفع وأبلغ من (Minun täytyy lähteä) في الفنلندية الفصحى.",
        "أما صيغة الجمع المكاني (-ttavissa = في متناول الفعل) فتُستخدم بكثرة لوصف الإتاحة أو الممكنات التقنية والعلمية: Tieto on helposti tarkistettavissa (المعلومة قابلة للتحقق منها بسهولة).",
      ],
      examples: [
        { target: "Meidän on otettava huomioon kaikki asiaan vaikuttavat tekijät.", ar: "يتعيّن علينا أخذ جميع العوامل المؤثرة في الأمر بعين الاعتبار." },
        { target: "Ratkaisu ei valitettavasti ole toteutettavissa nykyisellä budjetilla.", ar: "الحل للأسف غير قابل للتنفيذ بالميزانية الحالية." },
      ],
      mistakes: [
        { wrong: "Minun on mennä nyt (تداخل مع التركيب الإنجليزي).", right: "Minun on mentävä nyt.", whyAr: "التعبير عن الوجوب مع فعل الكينونة (on) يتطلب صيغة المجهول -tava/-tävä (mentävä)." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة بمعنى (البيانات متاحة للتحميل — من الفعل ladata → ladattava):",
          options: ["Tiedot ovat ladattavissa.", "Tiedot ovat ladata.", "Tiedot on ladannut.", "Tiedot ovat lataamassa."],
          answerIndex: 0,
          explanationAr: "الإمكانية والجاهزية للفعل تُصاغان بالصيغة (-ttavissa/-tävissä): ladattavissa.",
        },
      ],
    },
  ],
};
