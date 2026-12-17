import type { LanguageGrammarCurriculum } from "./types";

export const RO_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "ro",
  nameAr: "الرومانية",
  nativeName: "Română",
  flag: "🇷🇴",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الرومانية الكامل من A1 إلى C2: الأجناس الثلاثة والنوع المحايد الفريد (مذكر مفرد/مؤنث جمع)، أداة التعريف الملتصقة بآخر الاسم (articol hotărât enclitic)، الحالات الإعرابية الباقية من اللاتينية (Genitiv-Dativ مع al/a/ai/ale)، صيغة المنصوب بـ să (conjunctivul)، مضاعفة المفعول به بضمير شخصي + pe، والمستقبل والمبني للمجهول.",
  rules: [
    // ==================== A1 ====================
    {
      id: "ro-a1-three-genders-neuter",
      level: "A1",
      titleAr: "الأجناس الثلاثة في الرومانية والسر الفريد للجنس المحايد (Neutru)",
      titleTarget: "Genul substantivelor (masculin, feminin, neutru)",
      summaryAr: "تحتفظ الرومانية بجنس محايد فريد يتصرف كمذكر في المفرد وكمؤنث في الجمع!",
      formulas: [
        { labelAr: "المذكر (Masculin)", pattern: "مفرد: un băiat (ولد) ← جمع: doi băieți (ولدان) · صفات: bun / buni" },
        { labelAr: "المؤنث (Feminin)", pattern: "مفرد: o casă (بيت) ← جمع: două case (بيتان) · صفات: bună / bune" },
        { labelAr: "المحايد (Neutru)", pattern: "مفرد كمذكر: un caiet (دفتر) ← جمع كمؤنث: două caiete! (صفاته: bun / bune)" },
      ],
      explanationAr: [
        "ليس للمحايد نهايات مستقلة عن المذكر والمؤنث؛ بل يُعدّ (هجيناً ذكياً): تقول un tren bun (قطار جيد — مثل المذكر تماماً)، ثم في الجمع تقول două trenuri bune (قطاران جيدان — مثل المؤنث تماماً!).",
        "معظم أسماء الأشياء غير الحية المنتهية بساكن (scaun, birou, oraș, telefon) تنتمي إلى المحايد وجمعها غالباً بـ -e أو -uri.",
      ],
      examples: [
        { target: "Am un apartament nou și două birouri mari.", ar: "لديّ شقةٌ جديدة (محايد مفرد: un...nou) ومكتبان كبيران (محايد جمع: două...mari)." },
        { target: "Această carte este foarte interesantă.", ar: "هذا الكتابُ (مؤنث في الرومانية) ممتعٌ جداً." },
      ],
      mistakes: [
        { wrong: "Doi trenuri / două băieți.", right: "Două trenuri / doi băieți.", whyAr: "العدد 2 في الرومانية هو doi للمذكر، و două للمؤنث وكذلك للجمع المحايد!" },
      ],
      quiz: [
        {
          promptAr: "إذا كان الاسم (muzeu = متحف) محايداً وجمعه muzee، فكيف تقول (متحفان جميلان — frumos)؟",
          options: ["două muzee frumoase", "doi muzee frumoși", "două muzee frumos", "doi muzee frumoase"],
          answerIndex: 0,
          explanationAr: "المحايد يُعامل في الجمع معاملة المؤنث: يأخذ două والصفة المؤنثة الجمع frumoase.",
        },
      ],
    },
    {
      id: "ro-a1-enclitic-definite-article",
      level: "A1",
      titleAr: "أداة التعريف الملتصقة بنهاية الاسم (Articolul hotărât)",
      titleTarget: "Articolul hotărât enclitic (-ul, -a, -le, -i)",
      summaryAr: "بعكس اللغات اللاتينية الأخرى (el/la/le)، تلصق الرومانية (الـ التعريف) في آخر الاسم مباشرة كالبلغارية والألبانية!",
      formulas: [
        { labelAr: "المذكر والمحايد المفرد", pattern: "-ul / -le (băiat → băiatul = الولد · frate → fratele = الأخ · telefon → telefonul)" },
        { labelAr: "المؤنث المفرد", pattern: "-a / -ua (casă → casa = البيت · carte → cartea = الكتاب · cafea → cafeaua)" },
        { labelAr: "الجمع المعرف", pattern: "مذكر: -i إضافية (băieți → băieții) · مؤنث ومحايد: -le (case → casele · trenuri → trenurile)" },
      ],
      explanationAr: [
        "ملاحظة مريحة للمتعلمين: في المؤنث تسقط (-ă) أو تنقلب مع (-e) لتصبح (-a / -ea): o fată ← fata (الفتاة)، o floare ← floarea (الزهرة).",
        "وفي بعض الأسماء الشائعة بعد حروف الجر التي لا تأخذ صفة (مثل în casă = في البيت، pe masă = على الطاولة)، تُسقَط أداة التعريف نهائياً في الرومانية ما لم يوصَف الاسم بصفة!",
      ],
      table: {
        titleAr: "النكرة مقابل المعرفة الملتصقة",
        headers: ["الجنس", "نكرة مفرد", "معرفة مفرد", "معرفة جمع"],
        rows: [
          ["مذكر", "un student", "studentul", "studenții"],
          ["مذكر (-e)", "un munte (جبل)", "muntele", "munții"],
          ["مؤنث (-ă)", "o masă (طاولة)", "masa", "mesele"],
          ["محايد", "un oraș (مدينة)", "orașul", "orașele"],
        ],
      },
      examples: [
        { target: "Studentul citește cartea pe terasa cafenelei.", ar: "يقرأ الطالبُ الكتابَ على شرفة المقهى." },
        { target: "Telefonul este pe masă (بدون -a بعد حرف الجر).", ar: "الهاتف موضوع على الطاولة." },
      ],
      mistakes: [
        { wrong: "Telefonul este pe masa. (بدون أي وصف أو تحديد إضافي)", right: "Telefonul este pe masă.", whyAr: "معظم حروف الجر (pe, în, la, sub) تطلب الاسم مجرداً من أداة التعريف ما لم يتبعه نعت أو مضاف إليه." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة السليمة لمعنى (الكتبُ على الطاولة — cărți جمع مؤنث):",
          options: ["Cărțile sunt pe masă.", "Cărți sunt pe masa.", "Le cărți sunt pe masă.", "Cărțile sunt pe masa."],
          answerIndex: 0,
          explanationAr: "الجمع المؤنث المعرف يأخذ -le فيصبح Cărțile، والمفعول بعد حرف الجر بدون نعت يبقى نكرة: pe masă.",
        },
      ],
    },
    {
      id: "ro-a1-pronouns-a-fi-a-avea",
      level: "A1",
      titleAr: "الضمائر الشخصية وفِعلا الكينونة والملكية (A fi و A avea)",
      titleTarget: "Pronumele și verbele 'a fi', 'a avea'",
      summaryAr: "حفظ تصريف أهم فعلين في اللغة في المضارع، وإمكانية الاستغناء عن الضمير الشخصي.",
      formulas: [
        { labelAr: "a fi (يكون)", pattern: "sunt, ești, este (e), suntem, sunteți, sunt" },
        { labelAr: "a avea (يملك)", pattern: "am, ai, are, avem, aveți, au" },
      ],
      explanationAr: [
        "نطق الضمائر (eu, el, ea, ei, ele) يبدأ بصوت [je-] وليس [e-]: eu تُلفظ [يِو]، و este تُلفظ [يِستي] وتُختصر كثيراً في المحكية إلى (e).",
        "انتبه للمشتركين: sunt تعني (أنا أكون) وأيضاً (هم يكونون)! والسياق والصفة المصاحبة يحددان المعنى فوراً.",
      ],
      examples: [
        { target: "Eu sunt din București și am doi frați.", ar: "أنا من بوخارست ولديّ أخوان." },
        { target: "Ei sunt foarte ocupați astăzi, nu au timp.", ar: "هم مشغولون جداً اليوم، ليس لديهم وقت." },
      ],
      mistakes: [
        { wrong: "El are 20 de ani? ❌ El este 20 de ani.", right: "El are douăzeci de ani.", whyAr: "العمر في الرومانية يأخذ الفعل a avea (يملك)، مثل الفرنسية والإسبانية." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف الصحيح: (Voi ___ mulți prieteni = أنتم لديكم أصدقاء كثر):",
          options: ["aveți", "avem", "au", "ai"],
          answerIndex: 0,
          explanationAr: "ضمير الجمع المخاطب voi يأخذ النهاية -eți مع a avea ← aveți.",
        },
      ],
    },
    {
      id: "ro-a1-present-verb-classes",
      level: "A1",
      titleAr: "تصريف الأفعال في المضارع (الأبواب الأربعة واللاحقة -ez / -esc)",
      titleTarget: "Conjugarea verbelor la prezent",
      summaryAr: "تنقسم الأفعال الرومانية بحسب نهاية المصدر (-a, -ea, -e, -i/-î)، وبعضها يأخذ امتداداً (-ez- / -esc-) في المفرد والجمع الثالث.",
      formulas: [
        { labelAr: "أفعال -a بدون/مع -ez-", pattern: "cânta: cânt, cânți, cântă | lucra (يعمل): lucrez, lucrezi, lucrează, lucrăm, lucrați, lucrează" },
        { labelAr: "أفعال -i بدون/مع -esc-", pattern: "dormi: dorm, dormi, doarme | vorbi (يتحدث): vorbesc, vorbești, vorbește, vorbim, vorbiți, vorbesc" },
      ],
      explanationAr: [
        "انتبه للتطابق البديع في باب -a: في الغائب المفرد والغائب الجمع الصيغة واحدة تماماً! (el lucrează / ei lucrează = يعمل / يعملون)، بينما في باب -i/-e تتطابق صيغة المتكلم المفرد والغائب الجمع (eu vorbesc / ei vorbesc)!",
        "أما أفعال المخاطبة في المفرد فتنتهي دائماً بنصف حرف (i) الذي يليّن الصامت السابق أحياناً: t → ț (tu cânți)، s → ș (vorbești).",
      ],
      examples: [
        { target: "Lucrez la birou și vorbesc zilnic cu clienții.", ar: "أعمل في المكتب وأتحدث يومياً مع العملاء." },
        { target: "Noi mâncăm acasă, dar ei mănâncă la restaurant.", ar: "نحن نأكل في المنزل، لكنهم يأكلون في المطعم." },
      ],
      mistakes: [
        { wrong: "Eu lucrez și ei lucrezesc.", right: "Eu lucrez și ei lucrează.", whyAr: "أفعال -a مع اللاحقة -ez- تنتهي في الغائب المفرد والجمع بـ -ează." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف السليم للفعل a citi (يقرأ — مع -esc-) مع الضمير ei (هم):",
          options: ["citesc", "citim", "citești", "citează"],
          answerIndex: 0,
          explanationAr: "في أفعال -i مع اللاحقة -esc-، تتطابق صيغة الغائب الجمع (ei) مع المتكلم المفرد: citesc.",
        },
      ],
    },
    {
      id: "ro-a1-politeness-dumneavoastra",
      level: "A1",
      titleAr: "أسلوب الاحترام والمخاطبة المهذبة (Dumneavoastră / Dumneata)",
      titleTarget: "Pronumele de politețe",
      summaryAr: "استخدام ضمائر التبجيل الثابتة في المحادثة المهذبة وطلبات التهذيب الأساسية.",
      formulas: [
        { labelAr: "الاحترام الرسمي التام", pattern: "Dumneavoastră (تختصر Dvs.) + فعل مصرف مع voi (أنتم) دائماً!" },
        { labelAr: "الاحترام الدافئ غير الرسمي", pattern: "Dumneata + فعل مصرف مع tu (أنتَ)" },
      ],
      explanationAr: [
        "يُصرَّف الفعل بعد Dumneavoastră مع ضمير الجمع voi (نهاية -ți) حتى عند مخاطبة شخص واحد فقط: Dumneavoastră sunteți profesor? (هل حضرتك أستاذ؟).",
        "ولكن الصفة المصاحبة تطابق الشخص المخاطب في عدده وجنسه! إذا خاطبت رجلاً واحداً تقول: Dumneavoastră sunteți obosit? (بدون جمع الصفة!)، وإذا خاطبت امرأةً: sunteți obosită?.",
      ],
      examples: [
        { target: "Dumneavoastră vorbiți foarte bine limba română, doamnă.", ar: "حضرتكِ تتحدثين اللغة الرومانية بشكل ممتاز جداً يا سيدتي." },
        { target: "Sunteți foarte amabil, domnule doctor!", ar: "حضرتك لطيف جداً يا سيدي الطبيب!" },
      ],
      mistakes: [
        { wrong: "Dumneavoastră sunteți amabili, domnule!", right: "Dumneavoastră sunteți amabil, domnule!", whyAr: "الفعل يُجمع مع Dumneavoastră (sunteți)، لكن الصفة تبقى مفردةً مطابقةً لجنس الشخص المخاطب (amabil)." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة لمخاطبة امرأة رسمياً (هل حضرتكِ متعبة؟ — obosit):",
          options: ["Dumneavoastră sunteți obosită?", "Dumneavoastră ești obosită?", "Dumneavoastră sunteți obosiți?", "Dumneavoastră este obosită?"],
          answerIndex: 0,
          explanationAr: "الفعل يأتي بصيغة voi (sunteți)، والصفة تأتي مفردة مؤنثة (obosită).",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "ro-a2-past-perfect-compus",
      level: "A2",
      titleAr: "الماضي التام المركب (Perfectul compus)",
      titleTarget: "Perfectul compus (am + participiu)",
      summaryAr: "الزمن الماضي السردي الرئيسي في الرومانية: سهل البناء جداً لأنه يتكون من (a avea المختصر) + اسم المفعول الثابت.",
      formulas: [
        { labelAr: "المساعد الثابت", pattern: "am, ai, a, am, ați, au (لاحظ أن نحن أم و أنا أم تطابقان!، و الغائب مفرد هي a وليس are)" },
        { labelAr: "اسم المفعول (Participiul)", pattern: "-at (lucrat) · -ut (văzut) · -it (vorbit) · -s/-t (scris, făcut) — لا يتطابق مع الفاعل أبداً!" },
      ],
      explanationAr: [
        "من أروع مزايا Perfectul compus أنه لا يطلب مطابقة اسم المفعول مع الفاعل أو الجنس، تماماً مثل have + past participle في الإنجليزية.",
        "فالفارق الوحيد عن تصريف a avea في الحاضر يظهر في ضميري الغائب (a لأجل هو/هي بدل are) والجمع الأول (am لأجل نحن بدل avem) والجمع الثاني (ați لأجل أنتم بدل aveți).",
      ],
      examples: [
        { target: "Ieri am vizitat Castelul Bran și am făcut multe fotografii.", ar: "أمس زرتُ قلعة بران والتقطتُ صوراً كثيرة." },
        { target: "Unde ați fost în vacanță vara trecută?", ar: "أين ذهبتم في الإجازة الصيف الماضي؟" },
      ],
      mistakes: [
        { wrong: "Ea are cumpărat o rochie.", right: "Ea a cumpărat o rochie.", whyAr: "المساعد في الماضي المركب للغائب المفرد هو (a) وليس (are)." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول (لقد كتبنا رسالة أمس — a scrie → scris)؟",
          options: ["Noi am scris o scrisoare ieri.", "Noi avem scris o scrisoare ieri.", "Noi a scris o scrisoare ieri.", "Noi am scriat o scrisoare ieri."],
          answerIndex: 0,
          explanationAr: "المساعد للجمع المتكلم في الماضي المركب هو am، واسم المفعول من a scrie هو scris.",
        },
      ],
    },
    {
      id: "ro-a2-future-tense-forms",
      level: "A2",
      titleAr: "صيغ المستقبل الثلاث: الرسمية (voi) والمحكية (o să) والشعبية (am să)",
      titleTarget: "Viitorul (voi + inf. / o să + conj.)",
      summaryAr: "التمييز بين مستقبل اللغة المكتوبة الرفيع ومستقبل المحادثة اليومية السريعة.",
      formulas: [
        { labelAr: "المستقبل المعياري الرسمي", pattern: "voi, vei, va, vom, veți, vor + مصدر بدون a (voi merge = سأذهب)" },
        { labelAr: "المستقبل المحكي اليومي (الأكثر تداولاً)", pattern: "o să + تصريف الحاضر للـ conjunctiv (o să merg / o să meargă)" },
        { labelAr: "المستقبل العزمي (am să)", pattern: "am, ai, are, avem... + să + فعل (سأفعل بالتأكيد)" },
      ],
      explanationAr: [
        "في الشارع الروماني تسمع (o să) في 80% من المحادثات اليومية؛ والمدهش أن (o) فيها جامدة لا تتغير مع أي ضمير! فتقول: Eu o să plec (سأغادر)، Tu o să pleci، Ei o să plece.",
        "أما صيغة (voi/vei/va...) فتستعمل في الأخبار، والمقالات، والعقود، والأدب.",
      ],
      examples: [
        { target: "Mâine o să mergem la munte dacă vremea va fi frumoasă.", ar: "غداً سنذهب إلى الجبال إذا كان الطقس جميلاً." },
        { target: "Președintele va susține un discurs oficial la ora zece.", ar: "سيلقي الرئيس خطاباً رسمياً في الساعة العاشرة." },
      ],
      mistakes: [
        { wrong: "El va să meargă / Eu voi a merge.", right: "El va merge / El o să meargă.", whyAr: "المساعد voi/va يتبعه المصدر مجرداً من (a) ومن (să)." },
      ],
      quiz: [
        {
          promptAr: "حوّل جملة (Eu o să citesc cartea) إلى المستقبل المعياري الرسمي:",
          options: ["Eu voi citi cartea.", "Eu voi citesc cartea.", "Eu voi să citesc cartea.", "Eu am citi cartea."],
          answerIndex: 0,
          explanationAr: "المستقبل المعياري يستعمل voi + المصدر المجرد citi.",
        },
      ],
    },
    {
      id: "ro-a2-conjunctiv-sa-structure",
      level: "A2",
      titleAr: "صيغة النصب البلقانية الفريدة (Conjunctivul) بأداة Să",
      titleTarget: "Modul conjunctiv (să + verb)",
      summaryAr: "تفضّل الرومانية (مثل اليونانية والبلغارية) استخدام să + فعل مصرف محل المصدر بعد الأفعال الرغبية (أريد أن، أستطيع أن)!",
      formulas: [
        { labelAr: "التكوين الأساسي", pattern: "فعل أول (vreau, pot, trebuie) + să + فعل ثانٍ مصرف" },
        { labelAr: "التغيير في الغائب فقط (el/ea/ei/ele)", pattern: "-ă ↔ -e! (el lucrează → să lucreze · el vorbește → să vorbească · el merge → să meargă)" },
      ],
      explanationAr: [
        "الأداة السحرية here هي أن الفعل (a putea = يستطيع) هو الاستثناء الوحيد الذي يجيز المصدر المجرد بعده (Pot merge)، أما بقية الأفعال الرومانية تقريباً مثل vreau (أريد)، trebuie (يجب)، încep (أبدأ) فتتبعها حتماً بنية să: Vreau să învăț română.",
        "في صيغ أنا وأنتَ ونحن وأنتم، شكل الفعل بعد să يطابق الحاضر تماماً! فقط في الغائب (هو/هي/هم) ينقلب حرف العلة النهائي (-ă إلى -e، و -e إلى -ă/-ea)، مع شواذ صغيرة مثل a fi → să fie / a avea → să aibă.",
      ],
      examples: [
        { target: "Vreau să vorbesc cu managerul și trebuie să plec devreme.", ar: "أريد أن أتحدث مع المدير ويجب أن أغادر باكراً." },
        { target: "El nu poate să vină azi, dar sper să fie liber mâine.", ar: "لا يستطيع أن يأتي اليوم، لكنني آمل أن يكون متفرغاً غداً." },
      ],
      mistakes: [
        { wrong: "Vreau a bea apă / Trebuie să merge.", right: "Vreau să beau apă / Trebuie să meargă.", whyAr: "بعد vreau نستخدم să وليس المصدر a، وفي الغائب يتحول merge إلى meargă." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة بعد să للغائب المفرد من الفعل a lucra (يعمل — الحاضر: el lucrează):",
          promptTarget: "Trebuie ca el să ___ mai mult.",
          options: ["lucreze", "lucrează", "lucra", "lucrat"],
          answerIndex: 0,
          explanationAr: "تتبدل النهاية -ază في الحاضر إلى -eze في صيغة النصب conjunctiv للغائب.",
        },
      ],
    },
    {
      id: "ro-a2-genitive-dative-nouns",
      level: "A2",
      titleAr: "حالة المضاف والمفعول غير المباشر للأسماء (Genitiv-Dativ): -lui / -ei",
      titleTarget: "Genitivul și Dativul substantivelor",
      summaryAr: "نظام واحد في الرومانية يخدم الملكية (لـِ) والمستلم (أعطيتُ لـِ)، مع القاعدة المحورية لتغيير المؤنث المفرد.",
      formulas: [
        { labelAr: "المذكر والمحايد المفرد", pattern: "أداة التعريف تتحول إلى -lui: băiat → băiatului · profesor → profesorului · tren → trenului" },
        { labelAr: "المؤنث المفرد (قاعدة السحر!)", pattern: "اجمع الاسم أولاً + ألصق -i: o fată (جمع: fete) → fetei (للفتاة) · o carte (جمع: cărți) → cărții" },
        { labelAr: "الجمع لجميع الأجناس", pattern: "جمع نكرة + -lor: băieților · fetelor · orașelor" },
      ],
      explanationAr: [
        "انظر إلى جمال القاعدة للمؤنث: تأخذ صيغة الجمع النكرة للاسم المؤنث (مثل casă ← جمعها case، و cafenea ← cafenele، و mașină ← mașini) ثم تلصق بها (-i) فتصبح مباشرةً: casei، cafenelei، mașinii!",
        "أما أسماء الأشخاص الذكور أو الأسماء المؤنثة التي لا تتصرف، فتوضع قبلها الأداة المنفصلة (lui): cartea lui Andrei (كتاب أندري)، i-am dat lui Mihai (أعطيتُ لميهاي).",
      ],
      examples: [
        { target: "I-am oferit flori colegei mele și directorului.", ar: "قدمتُ زهوراً لزميلتي وللمدير." },
        { target: "Ușa apartamentului este deschisă.", ar: "باب الشقة مفتوح." },
      ],
      mistakes: [
        { wrong: "Cartea Mariei vs. Cartea lui Maria / Casa lui fata.", right: "Casa fetei / Cartea Mariei (أو lui Andrei).", whyAr: "الأسماء العامة المؤنثة لا تأخذ lui قبلها (بل -ei في الآخر)، وتستعمل lui قبل أسماء العلم المذكرة." },
      ],
      quiz: [
        {
          promptAr: "اختر صيغة Genitiv-Dativ المعرفة الصحيحة لكلمة (școală = مدرسة، جمعها școli):",
          promptTarget: "Curtea ___ este mare. (ساحة المدرسة كبيرة)",
          options: ["școlii", "școalei", "școalului", "școlilor"],
          answerIndex: 0,
          explanationAr: "جمع școală هو școli، وبإضافة -i التعريفية نحصل على școlii.",
        },
      ],
    },
    {
      id: "ro-a2-possessive-adjectives",
      level: "A2",
      titleAr: "ضمائر الملكية (Meu, Mea, Mei, Mele) وأداة الملكية Al / A / Ai / Ale",
      titleTarget: "Adjectivele și pronumele posesive + articolul genitival",
      summaryAr: "تطابق صفات الملكية مع المملوك لا مع المالك، واشتراط الأداة (al/a/ai/ale) عندما ينفصل المالك عن الاسم.",
      formulas: [
        { labelAr: "مع اسم معرف مباشر", pattern: "fratele meu (أخي) · sora mea (أختي) · frații mei (إخوتي) · surorile mele (أخواتي)" },
        { labelAr: "عند وجود فاصل أو نكرة (al, a, ai, ale)", pattern: "un prieten al meu (صديق لي) · cartea aceasta este a mea (هذا الكتاب لي)" },
      ],
      explanationAr: [
        "انتبه: مثل الإسبانية والفرنسية، يتطابق ضمير الملكية في الجنس والعدد مع الشيء المملوك، باستثناء (lui = له، ei = لها، lor = لهم) التي تظل ثابتة لا تتغير!",
        "تأتي أداة الملكية (al للمذكر المفرد، a للمؤنث المفرد، ai للجمع المذكر، ale للجمع المؤنث/المحايد) في موضعين إجباريين: (1) بعد اسم نكرة أو موصوف بصفة (un coleg de-al meu / rochia nouă a fetei)، (2) في الخبر بعد a fi (Geanta este a ei).",
      ],
      examples: [
        { target: "Părinții noștri locuiesc într-un oraș frumos al României.", ar: "يسكن والدانا في مدينة جميلة من مدن رومانيا." },
        { target: "Acest stilou este al colegului meu, nu al tău.", ar: "هذا القلم لزميلي، وليس لك." },
      ],
      mistakes: [
        { wrong: "O prietenă mea.", right: "O prietenă a mea.", whyAr: "الاسم المسبوق بنكرة (o prietenă) أو بفاصل يتطلب أداة الملكية (a) قبل ضمير الملكية." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال الصحيح (هذا المنزل الجديد لوالدَيّ — casa nouă مؤنث):",
          promptTarget: "Casa nouă ___ părinților mei.",
          options: ["a", "al", "ai", "ale"],
          answerIndex: 0,
          explanationAr: "أداة الملكية تتطابق مع المملوك (Casa = مفرد مؤنث) رغم وجود صفة nouă بينهما، فتكون (a).",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "ro-b1-clitic-doubling-pe",
      level: "B1",
      titleAr: "تضعيف المفعول به (Dublarea complementului) وحرف الجر Pe للعاقل",
      titleTarget: "Dublarea complementului direct și indirect (pe + clitic)",
      summaryAr: "السمة الأيقونية للرومانية: الأشخاص المباشرون يُسبقون بـ pe، ويُكررون بضمير متصل قصير قبل الفعل!",
      formulas: [
        { labelAr: "المفعول المباشر العاقل", pattern: "(ضمير مفعول: îl, o, îi, le) + فعل + pe + اسم علم أو شخص معرف" },
        { labelAr: "المفعول غير المباشر (Dativ)", pattern: "îmi, îți, îi, ne, vă, le + فعل + المضاف إليه-Dativ (Îi dau lui Andrei)" },
      ],
      explanationAr: [
        "إذا رأيت شخصاً محدداً أو خاطبته في المفعول به المباشر، تستخدم علامة المفعول البشري (pe) وتُضيف الضمير المتصل المناسب في آن واحد: Îl văd pe Ion (أراهُ ليون = أرى يون)! وأمام ضمير الملكية أو الأعلام لا بد من pe: Pe tine te caut (عنك أنت أبحث).",
        "وفي المفعول غير المباشر، لا يكتفي الروماني باسم المستلم، بل يسبق الفعل حتماً بالضمير المتصل القصير (îmi / îți / îi / le): Le-am spus studenților adevărul (أخبرتُهم للطلاب بالحقيقة!).",
      ],
      examples: [
        { target: "O cunosc foarte bine pe profesoara ta de pian.", ar: "أعرف معلمةَ البيانو الخاصة بكِ جيداً جداً." },
        { target: "I-am trimis deja mesajul colegului nostru.", ar: "لقد أرسلتُ الرسالة بالفعل لزميلنا." },
      ],
      mistakes: [
        { wrong: "Am dat cartea prietenului meu. (بدون ضمير التضعيف قبل الفعل)", right: "I-am dat cartea prietenului meu.", whyAr: "وجود مفعول غير مباشر صريح بعد الفعل يستلزم عادةً استباقَه بضمير التضعيف المتصل (îi → i-am dat)." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة السليمة لمعنى (هل تعرفين أختي؟ — sora mea مفرد مؤنث):",
          options: ["O cunoști pe sora mea?", "Cunoști sora mea?", "Îl cunoști pe sora mea?", "Cunoști pe sora mea?"],
          answerIndex: 0,
          explanationAr: "مع المفعول البشري المعرّف المؤنث نستخدم ضمير التضعيف (O) وحرف العلامة (pe).",
        },
      ],
    },
    {
      id: "ro-b1-imperfect-past",
      level: "B1",
      titleAr: "الماضي الناقص والاعتيادي (Imperfectul) واستخداماته السردية",
      titleTarget: "Imperfectul (-am, -eam)",
      summaryAr: "تشكيل السهولة المطلقة في الماضي المستمر والاعتيادي ووصف الخلفيات، مع تساوي صيغة أنا مع صيغة هم؟ بل انتبه!",
      formulas: [
        { labelAr: "نهايات التصريف الأول (-a)", pattern: "-am, -ai, -a, -am, -ați, -au (lucram, lucrai, lucra, lucram, lucrați, lucrau)" },
        { labelAr: "نهايات التصريف الثاني/الثالث/الرابع (-ea / -e / -i)", pattern: "-eam, -eai, -ea, -eam, -eați, -eau (mergeam · vorbeam · eram شاذ قليلاً)" },
      ],
      explanationAr: [
        "تصريف Imperfectul منتظم بالكامل ما عدا أربعة أفعال قصيرة جداً (a fi → eram · a da → dădeam · a sta → stăteam · a ști → știam).",
        "لاحظ أن صيغة المتكلم المفرد (eu lucram = كنتُ أعمل) مطابقة لصيغة الجمع (noi lucram = كنا نعمل)، بينما يختص الغائب الجمع بـ (-au).",
        "نستخدمه للعادة المتكررة في الطفولة، أو لوصف مشهد في الخلفية بينما قاطعه حدث مفاجئ في Perfectul compus: Citeam când a sunat telefonul.",
      ],
      examples: [
        { target: "Când eram copil, mergeam în fiecare vară la bunici.", ar: "عندما كنتُ طفلاً، كنتُ أذهب كل صيف إلى الأجداد." },
        { target: "Afară ploua încet, iar noi beam ceai cald în bucătărie.", ar: "في الخارج كان المطر يهطل بهدوء، بينما كنا نشرب شاياً دافئاً في المطبخ." },
      ],
      mistakes: [
        { wrong: "Când am fost copil, am mers zilnic la școală pe jos. (ممكن للمنتهي، لكن للعادة الوصفية أفضل Imperfect)", right: "Când eram copil, mergeam zilnic la școală pe jos.", whyAr: "الخبرات الممتدة والخلفيات الزمنية في السرد تطلب Imperfectul." },
      ],
      quiz: [
        {
          promptAr: "اختر صيغة الماضي الناقص للفعل (a dormi = ينام) مع الضمير ei (هم):",
          options: ["dormeau", "dormau", "dormiseră", "au dormit"],
          answerIndex: 0,
          explanationAr: "أفعال باب -i تأخذ اللاحقة -eau في الغائب الجمع للماضي الناقص: dormeau.",
        },
      ],
    },
    {
      id: "ro-b1-conditional-optative",
      level: "B1",
      titleAr: "صيغة الشرط والتمني (Condițional-optativ) والجمل الشرطية بـ Dacă",
      titleTarget: "Condiționalul-optativ și propozițiile condiționale",
      summaryAr: "الطلب المهذب والتخيّل بـ (aș, ai, ar, am, ați, ar + مصدر)، وقاعدة منع تكرار الشرط داخل جملة dacă!",
      formulas: [
        { labelAr: "الحاضر الشرطي", pattern: "aș, ai, ar, am, ați, ar + مصدر بدون a (aș dori = أودّ · ar fi bine = سيكون من الجيد)" },
        { labelAr: "الماضي الشرطي (الندم)", pattern: "aș fi + اسم المفعول (aș fi mers = لكنتُ قد ذهبتُ)" },
        { labelAr: "التسلسل الشرطي", pattern: "Dacă + شرطي حاضر، شرطي حاضر | Dacă + شرطي ماضٍ، شرطي ماضٍ (متطابقان!)" },
      ],
      explanationAr: [
        "بعكس الإنجليزية أو الفرنسية اللتين تضعان الماضي البسيط في جملة (if/si)، فإن الرومانية تضع صيغة Condițional في كلا شطري الجملة الشرطية الافتراضية! مثال: Dacă aș avea timp, aș călători mai mult (لو كان معي وقت، لسافرتُ أكثر).",
        "وفي الماضي التخيلي غير الواقعي: Dacă ai fi studiat mai mult, ai fi luat examenul (لو كنتَ درستَ أكثر، لاجتزتَ الامتحان).",
      ],
      examples: [
        { target: "Aș vrea să rezerv o masă pentru două persoane diseară.", ar: "أودّ أن أحجز طاولةً لشخصين هذا المساء." },
        { target: "Dacă nu ar fi plouat atât de tare, am fi plecat în excursie.", ar: "لو لم تمطر بهذه الغزارة، لكنّا قد انطلقنا في الرحلة." },
      ],
      mistakes: [
        { wrong: "Dacă aveam timp, aș veni. (مقبول في المحكية العامية جداً أحياناً كأثر ماضٍ، لكنه غير قياسي للشرط الحاضر)", right: "Dacă aș avea timp, aș veni.", whyAr: "الشرط الافتراضي القياسي يستخدم Condițional-optativ في جملة dacă وفي جواب الشرط معاً." },
      ],
      quiz: [
        {
          promptAr: "أكمل جملة التخيّل في الماضي (لو كنتُ عرفتُ، لما قلتُ ذلك — a ști → știut، a spune → spus):",
          promptTarget: "Dacă ___ , nu aș fi spus asta.",
          options: ["aș fi știut", "am știut", "aș ști", "știam"],
          answerIndex: 0,
          explanationAr: "الشرط الافتراضي في الماضي يأخذ aș fi + اسم المفعول في جملة dacă أيضاً.",
        },
      ],
    },
    {
      id: "ro-b1-reflexive-verbs-se-isi",
      level: "B1",
      titleAr: "الأفعال الانعكاسية بضمير المفعول (Se) وبضمير Dativ (Își) ومعانيها المبنية للمجهول",
      titleTarget: "Verbele reflexive (se / își) și pasivul reflexiv",
      summaryAr: "التمييز الدقيق بين الانعكاس المباشر (a se spăla) والانعكاس الشخصي الداخلي بـ Dativ (a-și aminti = يتذكر).",
      formulas: [
        { labelAr: "أفعال مع se (Acuzativ)", pattern: "mă, te, se, ne, vă, se (mă trezesc = أستيقظ · se numește = يُدعى)" },
        { labelAr: "أفعال مع își (Dativ)", pattern: "îmi, îți, își, ne, vă, își (îmi amintesc = أتذكر · își cumpără = يشتري لنفسه)" },
      ],
      explanationAr: [
        "بعض الأفعال الذهنية في الرومانية تأخذ حصراً ضمير Dativ الانعكاسي: a-și aminti (يتذكر)، a-și imagina (يتخيل)، a-și dori (يتمنى بشغف لنفسه): Îmi doresc să reușesc.",
        "وفي الأسواق واللافتات يغلب البناء للمجهول بضمير se اللاشخصي: Aici se vorbește românește (هنا يُتحدَّث بالرومانية)، Se vinde casă (منزل للبيع).",
      ],
      examples: [
        { target: "Nu îmi amintesc unde mi-am pus ochelarii.", ar: "لا أتذكر أين وضعتُ نظارتي." },
        { target: "Biletele se cumpără online sau de la ghișeu.", ar: "تُشترى التذاكر عبر الإنترنت أو من الشباك." },
      ],
      mistakes: [
        { wrong: "Mă amintesc numele lui.", right: "Îmi amintesc numele lui / Îmi aduc aminte de el.", whyAr: "الفعل a-și aminti يتطلب ضمائر Dativ (îmi/îți/își) وليس Acuzativ (mă/te/se)." },
      ],
      quiz: [
        {
          promptAr: "اختر الضمير الصحيح للفعل (a-și imagina = يتخيل) مع الضمير ei (هم):",
          promptTarget: "Ei nu ___ pot imagina viața fără telefon.",
          options: ["își", "se", "le", "îi"],
          answerIndex: 0,
          explanationAr: "الفعل انعكاسي في حالة Dativ، فيبقى الضمير الانعكاسي للغائب الجمع هو își.",
        },
      ],
    },
    {
      id: "ro-b1-relative-care-pe-care",
      level: "B1",
      titleAr: "الاسم الموصول Care وصيغته الدقيقة (Pe care / Căruia / Căreia)",
      titleTarget: "Pronumele relativ 'care' (pe care, căruia)",
      summaryAr: "الأمر الحاسم الذي يميز المتحدث المتقن للرومانية: متى نضع (pe care) مع ضمير العائد المتصل بعده!",
      formulas: [
        { labelAr: "فاعل الصلة", pattern: "care بدون pe: Omul care vorbește (الرجل الذي يتكلم)" },
        { labelAr: "مفعول به في الصلة (جامداً كان أو بشراً!)", pattern: "pe care + ضمير متصل يعود على الاسم! (Cartea pe care o citesc = الكتاب الذي أقرأه)" },
        { labelAr: "الصلة في Genitiv-Dativ", pattern: "căruia (مذكر) · căreia (مؤنث) · cărora (جمع) — بدون pe!" },
      ],
      explanationAr: [
        "هذه واحدة من أهم القواعد الذهبية في الرومانية القياسية: حتى لو كان المفعول به غير عاقل (مثل كتاب، سيارة، فيلم)، إذا وقع مفعولاً به لجملة الصلة فيجب أن تقول: Filmul pe care l-am văzut (لا تقل Filmul care am văzut!). وتنسخ معه ضمير المفعول المتصل (l-, o, i-, le)!",
        "وبالمثل مع Dativ: Prietena căreia i-am scris (الصديقة التي كتبتُ لها) — يطابق căreia جنس الموصوف ويحتفظ بالضمير التوكيدي i-.",
      ],
      examples: [
        { target: "Apartamentul pe care l-am închiriat este foarte luminos.", ar: "الشقة (مفرد محايد → l-am) التي استأجرناها مشرقة جداً." },
        { target: "Colegul căruia i-am împrumutat laptopul lucrează acum de acasă.", ar: "الزميل الذي أعرتُه الحاسوب المحمول يعمل الآن من البيت." },
      ],
      mistakes: [
        { wrong: "Fata care am văzut-o ieri. / Cartea care o citesc.", right: "Fata pe care am văzut-o ieri. / Cartea pe care o citesc.", whyAr: "عندما تكون care مفعولاً به مباشراً في جملة الصلة، لا بد من سبقها بـ pe." },
      ],
      quiz: [
        {
          promptAr: "اختر جملة الصلة القياسية السليمة لمعنى (الأغنية التي أسمعها — melodia مؤنث مفرد):",
          options: ["Melodia pe care o ascult", "Melodia care ascult", "Melodia pe care îl ascult", "Melodia căreia o ascult"],
          answerIndex: 0,
          explanationAr: "المفعول به المؤنث المفرد في جملة الصلة يتطلب pe care والضمير العائد o.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "ro-b2-clitic-clusters-hyphens",
      level: "B2",
      titleAr: "التحام الضمائر المزدوجة بالواصلات (Cratima): Mi-l, I-am, Ți-o",
      titleTarget: "Pronumele clitice compuse și folosirea cratimei",
      summaryAr: "كيفية دمج ضمير المستلم (Dativ) مع ضمير المفعول به (Acuzativ) أو مع الفعل المساعد بواصلة (cratimă).",
      formulas: [
        { labelAr: "الترتيب الدائم", pattern: "Dativ أولاً (mi, ți, i, ni, vi, li) + واصلة + Acuzativ ثانياً (l, o, i, le)" },
        { labelAr: "مع الماضي المركب", pattern: "mi-am · ți-ai · i-a · mi l-am · i-o dau (سأعطيها له/لها)" },
      ],
      explanationAr: [
        "تحذف الواصلة (cratima) حرف (î) البادئ ليمتزج الضميران في مقطع صوتي واحد سلس: îmi + îl → mi-l (تُقرأ كمقطع واحد!). مثال: Mi-l dai? (هل تعطينيه؟).",
        "وفي الماضي المؤنث للمفعول المفرد (o)، يظل الضمير (o) محافظاً على القاعدة الفريدة بالانتقال إلى نهاية الفعل بعد الواصلة في الماضي المركب: Am citit-o (قرأتُها)، أو Mi-a trimis-o (أرسلها لي) — باستثناء الجمل المدمجة حيث يعود أحياناً أو يبقى في الذيل.",
      ],
      examples: [
        { target: "Cartea a fost excelentă, ți-o recomand cu mare drag!", ar: "الكتاب (مؤنث: o) كان ممتازاً، أوصيكِ به بكل سرور!" },
        { target: "Dacă ai nevoie de dicționar, pot să ți-l împrumut mâine.", ar: "إن احتجتَ إلى القاموس (مذكر: îl)، يمكنني أن أعيرَك إياه غداً." },
      ],
      mistakes: [
        { wrong: "Am o văzut ieri.", right: "Am văzut-o ieri.", whyAr: "الضمير المؤنث المفرد (o) يتأخر وجوباً لنهاية الفعل في الماضي المركب Perfectul compus ويرتبط بواصلة." },
      ],
      quiz: [
        {
          promptAr: "كيف تدمج (أعطيتُه إياها = i + a + dat + o، القلم/الرسالة مؤنث: o)؟",
          options: ["I-am dat-o.", "I-o am dat.", "Am dat-i-o.", "Îi am dat-o."],
          answerIndex: 0,
          explanationAr: "يندمج ضمير Dativ (i) مع am بواصلة، وينتقل المفعول المؤنث (o) إلى ذيل اسم المفعول: I-am dat-o.",
        },
      ],
    },
    {
      id: "ro-b2-pluperfect-mai-mult-ca-perfect",
      level: "B2",
      titleAr: "الماضي الأسبق البسيط (Mai mult ca perfectul): -sem / -sesem",
      titleTarget: "Mai mult ca perfectul",
      summaryAr: "الزمن السردي الذي يدل على حدث وقع قبل حدث ماضٍ آخر، ويُبنى في كلمة واحدة بدون فعل مساعد!",
      formulas: [
        { labelAr: "التكوين (في كلمة واحدة)", pattern: "جذر اسم المفعول التام / الماضي البسيط + -se- + نهايات الشخص (-m, -și, —, -răm, -răți, -ră)" },
        { labelAr: "أمثلة شائعة", pattern: "lucrasem (كنتُ قد عملتُ) · văzusem (كنتُ قد رأيتُ) · scrisesem · fusesem (كنتُ قد ذهبت/كنتُ)" },
      ],
      explanationAr: [
        "رغم أن الفرنسية والإسبانية تبنيان هذا الزمن بفعل مساعد (avais fait / había hecho)، تحافظ الرومانية على زمن واحد مركب باللاحقة (-se-) معبرة عن التقدم الزمني بوضوح فائق.",
        "وفي الجمع تأتي المقطع (-ră-) قبل نهايات الشخص: Noi plecaserăm deja când a început ploaia (كنا قد غادرنا بالفعل عندما بدأ المطر).",
      ],
      examples: [
        { target: "Când am ajuns la gară, trenul plecase deja de cinci minute.", ar: "عندما وصلتُ إلى المحطة، كان القطار قد غادر بالفعل قبل خمس دقائق." },
        { target: "Nu mai fusesem niciodată în Maramureș până în acel an.", ar: "لم أكن قد زرتُ ماراموريش قط حتى ذلك العام." },
      ],
      mistakes: [
        { wrong: "Trenul am fost plecat deja.", right: "Trenul plecase deja.", whyAr: "الماضي الأسبق المعياري في الرومانية زمن بسيط (في كلمة واحدة) يُصاغ بـ -se-." },
      ],
      quiz: [
        {
          promptAr: "اختر صيغة Mai mult ca perfectul لـ (ei = هم) من الفعل a termina (أنهى — جذر الماضي termina-):",
          options: ["terminaseră", "terminasem", "au terminat", "terminaserăți"],
          answerIndex: 0,
          explanationAr: "يأخذ الغائب الجمع اللاحقة -seră فتصبح terminaseră.",
        },
      ],
    },
    {
      id: "ro-b2-passive-voice-future-perfect",
      level: "B2",
      titleAr: "المبني للمجهول (Diateza pasivă) والمستقبل التام (Viitorul anterior)",
      titleTarget: "Diateza pasivă și viitorul anterior",
      summaryAr: "بناء المبني للمجهول مع تطابق اسم المفعول وذكر الفاعل بـ de către، والتعبير عن حدث سيتم قبل نقطة مستقبلية.",
      formulas: [
        { labelAr: "المبني للمجهول", pattern: "a fi (في أي زمن) + اسم المفعول المتطابق جنساً وعدداً + (de / de către + الفاعل)" },
        { labelAr: "المستقبل التام", pattern: "voi fi + اسم المفعول الثابت (Până mâine voi fi terminat totul)" },
      ],
      explanationAr: [
        "بمجرد اقتران اسم المفعول بفعل a fi للمبني للمجهول، يتصرف كصفة تتبع الفاعل في الجنس والعدد: Scrisoarea a fost scrisă، Rapoartele au fost trimise.",
        "لتعيين الفاعل الإنساني أو المؤسسي في المبني للمجهول تستخدم الرومانية الأداة المزدوجة (de către) على نحو أنيق: Proiectul a fost aprobat de către comisie.",
      ],
      examples: [
        { target: "Muzeul a fost renovat complet de către o echipă de specialiști.", ar: "تم ترميم المتحف بالكامل من قِبل فريق من المتخصصين." },
        { target: "Până la sfârșitul lunii, voi fi terminat deja acest curs.", ar: "بحلول نهاية الشهر، سأكون قد أنهيتُ هذه الدورة بالفعل." },
      ],
      mistakes: [
        { wrong: "Cărțile au fost tradus în română.", right: "Cărțile au fost traduse în română.", whyAr: "في المبني للمجهول مع a fi يتطابق اسم المفعول مع الموصوف (cărțile جمع مؤنث → traduse)." },
      ],
      quiz: [
        {
          promptAr: "أكمل جملة المبني للمجهول (تم بناء الجسور العام الماضي — poduri محايد جمع):",
          promptTarget: "Podurile au fost ___ anul trecut.",
          options: ["construite", "construit", "construiți", "construitei"],
          answerIndex: 0,
          explanationAr: "الجمع المحايد يأخذ صيغة المؤنث الجمع لاسم المفعول: construite.",
        },
      ],
    },
    {
      id: "ro-b2-presumptive-mood-o-fi",
      level: "B2",
      titleAr: "صيغة الظن والتخمين الفريدة (Modul prezumtiv): O fi / Ar fi + Gerunziu",
      titleTarget: "Modul prezumtiv (o fi, va fi + gerunziu / participiu)",
      summaryAr: "من أجمل ميزات الرومانية: صيغة فعلية مخصصة للتعبير عن الاحتمال والتخمين الحاضر أو الماضي (ربما هو نائم الآن / لعلّه قد وصل).",
      formulas: [
        { labelAr: "الظن في الحاضر (استمرار)", pattern: "o / oi / oți + fi + صيغة الحال (-ând / -ind): O fi dormind acum (لعله نائم الآن)" },
        { labelAr: "الظن في الماضي (إتمام)", pattern: "o fi + اسم المفعول: O fi plecat deja (لعله قد غادر بالفعل)" },
      ],
      explanationAr: [
        "إذا طرق أحدهم الباب فخمنتَ أنه ساعي البريد تقول ببساطة: O fi poștașul! (لعله ساعي البريد!). وإذا اتصلتَ بصديق ولم يرد، تقول: O fi lucrând acum (ربما هو منشغل بالعمل الآن).",
        "وفي الصياغة الأكثر تأدباً أو كتابةً يُستبدل المساعد المحكي (oi/o/om...) بصيغة المستقبل المعياري (va fi știind / ar fi ajuns).",
      ],
      examples: [
        { target: "Nu răspunde la telefon; o fi uitat să și-l ia cu el.", ar: "لا يردّ على الهاتف؛ لعلّه نسي أن يأخذه معه." },
        { target: "Ce-o fi făcând Maria la ora asta târzie?", ar: "ماذا عسى ماريا أن تكون تفعله في هذه الساعة المتأخرة؟" },
      ],
      mistakes: [
        { wrong: "O fi doarme acum.", right: "O fi dormind acum.", whyAr: "صيغة الظن في الحاضر تستخدم الحال الفعلي (gerunziu: -ind/-ând) بعد (o fi) وليس الفعل المصرف." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تنقل تخميناً عن الحاضر (ربما هم يتناولون الغداء الآن — a mânca → mâncând)؟",
          options: ["Or fi mâncând acum.", "Or fi mâncat ieri.", "Să mănânce acum.", "Au mâncat acum."],
          answerIndex: 0,
          explanationAr: "التخمين المتعلق باللحظة الراهنة يستعمل المساعد التخمييني + gerunziu: Or fi mâncând.",
        },
      ],
    },
    {
      id: "ro-b2-supine-de-pentru",
      level: "B2",
      titleAr: "المصدر الخلفي (Supinul: de + participiu) ومواضعه بعد trebuie و greu",
      titleTarget: "Supinul (de făcut, de citit, greu de înțeles)",
      summaryAr: "صيغة اقتصادية رفيعة تستخدم (حرف جر + اسم مفعول مفرد مذكر ثابت) للتعبير عن الغرض أو إمكانية الفهم والوجوب.",
      formulas: [
        { labelAr: "مع حرف الجر de", pattern: "am mult de lucru (أو de lucrat) · ușor de înțeles (سهل الفهم) · bun de mâncat (صالح للأكل)" },
        { labelAr: "مع الآلات والأغراض (pentru / la)", pattern: "mașină de spălat (غسالة) · ochelari de citit (نظارة قراءة)" },
        { labelAr: "مع التزام لاشخصي", pattern: "Este de reținut că... (من الجدير بالذكر/الحفظ أن...)" },
      ],
      explanationAr: [
        "انتبه: صيغة Supin هي (de + اسم المفعول المفرد المذكر الجامد دائماً) مهما كان جنس الموصوف! فتقول: O lecție greu de învățat (درسٌ صعب التعلّم — تبقى învățat مذكرة جامدة ولا تُجمع ولا تُؤنث).",
        "لاحظ أيضاً أن الصيغة بعد (trebuie) تنقل واجباً عاماً: Mai este mult de făcut (لا يزال هناك الكثير مما ينبغي عمله).",
      ],
      examples: [
        { target: "Această teorie este destul de dificil de explicat în câteva cuvinte.", ar: "هذه النظرية صعبة الشرح نوعاً ما في بضع كلمات." },
        { target: "Avem multe detalii de discutat înainte de conferință.", ar: "لدينا تفاصيل كثيرة لمناقشتها قبل المؤتمر." },
      ],
      mistakes: [
        { wrong: "O carte greu de citită.", right: "O carte greu de citit.", whyAr: "الـ Supin بعد de ثابت دائماً بصيغة المذكر المفرد الجامد (citit) ولا يطابق كلمة carte." },
      ],
      quiz: [
        {
          promptAr: "اختر التركيب الصحيح لـ (قهوة لذيذة الشرب / صالحة للشرب — a bea → băut):",
          options: ["bună de băut", "bună de băută", "bună să bea", "bun de băut"],
          answerIndex: 0,
          explanationAr: "الصفة (bună) تطابق الاسم المؤنث، بينما يبقى الـ Supin بعد de جامداً (de băut).",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "ro-c1-gerunziu-agreement-syntax",
      level: "C1",
      titleAr: "صيغة الحال الفعلي (Gerunziul: -ând / -ind) وإلحاق الضمائر بها",
      titleTarget: "Modul gerunziu și pronominalizarea sa",
      summaryAr: "تلخيص الأحداث السببية والمتزامنة بـ -ând/-ind مع قواعد إلحاق الضمائر المتصلة في الذيل دون الصدر.",
      formulas: [
        { labelAr: "الاشتقاق", pattern: "حذف نهاية المصدر: a lucra → lucrând · a merge → mergând · a scrie → scriind · a fi → fiind" },
        { labelAr: "التقاء الضمائر في ذيل الحال", pattern: "văzându-l (وهو يراه) · dându-mi-o (وهو يعطيني إياها) · amintindu-și" },
      ],
      explanationAr: [
        "لا تتقدم الضمائر المتصلة (mă, îl, îi, se) على Gerunziu أبداً، بل تلتصق بنهايته مع إضافة حرف الوصل الصوتي (-u-): spunându-mi (قائلاً لي)، neputându-se (غير قادر على...).",
        "كما يجوز نفي الـ Gerunziu بوضع السابقة الملتصقة (ne-) في أوله مباشرة دون مسافة: neștiind ce să facă (إذ لم يكن يعرف ماذا يفعل)، neavând timp (لعدم امتلاكه وقتاً).",
      ],
      examples: [
        { target: "Neavând altă soluție, a acceptat propunerea fără ezitare.", ar: "إذ لم يكن لديه حلٌّ آخر، قبلَ العرض دون تردد." },
        { target: "Citindu-i mesajul cu atenție, am înțeles gravitatea situației.", ar: "بإمعاني قراءة رسالته، أدركتُ خطورة الموقف." },
      ],
      mistakes: [
        { wrong: "Nu știind răspunsul / Îl văzând.", right: "Neștiind răspunsul / Văzându-l.", whyAr: "يُنفى الحال بالسابقة الملتصقة ne-، وتُلصق الضمائر في نهايته عبر (-u-)." },
      ],
      quiz: [
        {
          promptAr: "ما الصيغة السليمة لـ (دون أن أقول له شيئاً — a nu spune + îi):",
          options: ["nespunându-i nimic", "nu spunând lui nimic", "îi nespunând nimic", "nespunând-i nimic"],
          answerIndex: 0,
          explanationAr: "النفي بـ ne- مدمجة في الأول، مع حرف الوصل u قبل الضمير المتصل (-i) في الآخر: nespunându-i.",
        },
      ],
    },
    {
      id: "ro-c1-cel-ce-cel-care-demonstratives",
      level: "C1",
      titleAr: "أداة التعريف الصفاتية والتفضيلية (Cel, Cea, Cei, Cele) والتفريق عن Al",
      titleTarget: "Articolul demonstrativ 'cel' și structurile relative",
      summaryAr: "استعمالات cel الأسلوبية في التفضيل المطلق، والربط الصفة، وتكوين الأسماء الموصولة المجردة (cel ce / cei care).",
      formulas: [
        { labelAr: "التفضيل المطلق (Superlativ relativ)", pattern: "cel mai / cea mai / cei mai / cele mai + صفة/ظرف (في الجر: celui mai / celei mai / celor mai!)" },
        { labelAr: "مع الأرقام والصفات المؤخرة", pattern: "Ștefan cel Mare (شتيفان الكبير) · cei trei muschetari (الفرسان الثلاثة)" },
        { labelAr: "الموصول المجرد (مَن / الذي)", pattern: "cel ce / cel care (ذاك الذي) · ceea ce (الأمر الذي / ما — محايد جملة)" },
      ],
      explanationAr: [
        "تنتبه في حالة Genitiv-Dativ إلى أن الأداة cel نفسها تتغير فتغدو (celui / celei / celor) بينما تبقى الصفة بعدها غير متغيرة: I-am dat premiul celui mai bun elev (منحتُ الجائزة لأفضل تلميذ).",
        "ولا تخلط أبداً بين (ceea ce = الأمر الذي يصف جملة سابقة كاملة، مثل which في الإنجليزية) و (care = الاسم الموصول لاسم عاقل أو غير عاقل محدد)!",
      ],
      examples: [
        { target: "A reușit din prima încercare, ceea ce ne-a surprins pe toți.", ar: "نجح من المحاولة الأولى، الأمر الذي فاجأنا جميعاً." },
        { target: "Sprijinul acordat celor mai vulnerabili membri ai societății este esențial.", ar: "إن الدعم الممنوح لأشدّ أفراد المجتمع هشاشةً جوهري." },
      ],
      mistakes: [
        { wrong: "A întârziat din nou, care mă enervează.", right: "A întârziat din nou, ceea ce mă enervează.", whyAr: "إذا عاد الضمير الموصول على مضمون الجملة السابقة بأكملها، وجب استعمال (ceea ce) وليس (care)." },
      ],
      quiz: [
        {
          promptAr: "أكمل في حالة Dativ لـ (منحنا المكافأة لأكثر الباحثات اجتهاداً — cercetătoare مفرد مؤنث):",
          promptTarget: "Am acordat bursa ___ mai harnice cercetătoare.",
          options: ["celei", "cea", "celui", "ceea"],
          answerIndex: 0,
          explanationAr: "تتصرف أداة التفضيل المفرد المؤنث cea في حالة Dativ-Genitiv فتصبح celei.",
        },
      ],
    },
    {
      id: "ro-c1-concessive-structures-desi-oricat",
      level: "C1",
      titleAr: "التراكيب التنازلية والشرط التعميمي: Deși, Cu toate că, Oricât de, Oricum",
      titleTarget: "Propozițiile concesive (deși, cu toate că, oricât)",
      summaryAr: "تجاوز أداة (dar) البسيطة إلى صيغ الاستدراك والتسليم المعقدة مع توازن الأزمنة والـ conjunctiv.",
      formulas: [
        { labelAr: "مع الصيغة الإخبارية (Indicativ)", pattern: "Deși / Cu toate că / Măcar că + فعل خبري (على الرغم من أن...)" },
        { labelAr: "الشرط التعميمي غير المحدود", pattern: "Oricât de + صفة + ar fi / este (مهما يكن صعباً...) · Indiferent de / Oriunde ar merge" },
      ],
      explanationAr: [
        "على عكس بعض اللغات الرومانسية التي تفرض النصب (subjonctif) بعد (quoique/aunque)، تستعمل الرومانية الفعل الإخباري العادي بعد Deși و Cu toate că: Deși a plouat mult, am continuat drumul.",
        "بينما تستدعي عبارات (مهما يكن / أياً كان) مثل Oricât de greu ar părea أو Chiar dacă ar insista صيغة الشرط (ar + مصدر) أو النصب (să) لإبراز الطابع التعميمي.",
      ],
      examples: [
        { target: "Cu toate că bugetul era limitat, echipa a obținut rezultate remarcabile.", ar: "على الرغم من أن الميزانية كانت محدودة، حقق الفريق نتائج لافتة." },
        { target: "Oricât de complicate ar părea aceste reguli, ele au o logică clară.", ar: "مهما بدت هذه القواعد معقدةً، فإن لها منطقاً واضحاً." },
      ],
      mistakes: [
        { wrong: "Deși că era târziu, am rămas.", right: "Deși era târziu, am rămas / Cu toate că era târziu, am rămas.", whyAr: "كلمة Deși لا تتبعها (că) أبداً؛ أما (cu toate) فتستلزم (că) حتماً." },
      ],
      quiz: [
        {
          promptAr: "اختر التركيب المعياري السليم للمعنى (مهما كان الثمن غالياً — scump):",
          options: ["Oricât de scump ar fi", "Deși de scump ar fi", "Cu toate de scump este", "Cât scump să fie"],
          answerIndex: 0,
          explanationAr: "بنية التصعيد التعميمي الصحيحة هي Oricât de + صفة + ar fi.",
        },
      ],
    },
    {
      id: "ro-c1-infinitive-long-abstract-nouns",
      level: "C1",
      titleAr: "المصدر الطويل اللاتيني (-re) كاسم مجرد والتفريق عنه في السياقات القانونية",
      titleTarget: "Infinitivul lung și nominalizarea (-re)",
      summaryAr: "تحول المصدر اللاتيني الأصلي في الرومانية إلى أسماء مؤنثة مجردة (iubire, plecare, hotărâre) ذات إعراب كامل.",
      formulas: [
        { labelAr: "الاشتقاق المنتظم", pattern: "المصدر القصير (a citi, a lucra, a vedea) + -re → citire (القراءة), lucrare (العمل), vedere (الرؤية)" },
        { labelAr: "الجنس والجمع", pattern: "مؤنث مفرد دائماً! جمعه بـ -ri (hotărâre → hotărâri = قرارات · întrebare → întrebări = أسئلة)" },
      ],
      explanationAr: [
        "إذا كان الفعل a scrie ينجب المصدر القصير (سريعاً بعد a putea)، فإن إلحاق -re يصنع منه اسماً مؤنثاً خالصاً يتصرف مع أداة التعريف (scrierea = الكتابة) و Genitiv-Dativ (scrierii)!",
        "تنبّه للفروق الإملائية عند الاشتقاق والجمع: a crea → creare (خلق/إنشاء)، a agrea → agreare، أما المصدر بعد a avea أو în vederea فيطلب المضاف إليه لما بعده: în vederea rezolvării problemei (بغية حل المشكلة).",
      ],
      examples: [
        { target: "Implementarea acestei măsuri a dus la îmbunătățirea semnificativă a serviciilor.", ar: "أدّى تنفيذُ هذا الإجراء إلى التحسن الملحوظ في الخدمات." },
        { target: "Înainte de semnarea contractului, verificați cu atenție toate clauzele.", ar: "قبل توقيع العقد، تحقّقوا بعناية من جميع البنود." },
      ],
      mistakes: [
        { wrong: "În vederea rezolva problema.", right: "În vederea rezolvării problemei.", whyAr: "التعبير الرسمي în vederea يتطلب المصدر الطويل الاسمي في حالة Genitiv متبوعاً بـ Genitiv المفعول." },
      ],
      quiz: [
        {
          promptAr: "اختر الاسم المصدري المعرف السليم في حالة Genitiv لـ (تطوير المدينة — dezvoltare + oraș):",
          promptTarget: "strategia ___ orașului",
          options: ["dezvoltării", "dezvoltarea", "dezvoltatul", "dezvolta"],
          answerIndex: 0,
          explanationAr: "المصدر الطويل dezvoltare اسم مؤنث، وبجمعها (dezvoltări) + (-i) تصبح dezvoltării.",
        },
      ],
    },
    {
      id: "ro-c1-prepositions-genitive-dative",
      level: "C1",
      titleAr: "حروف الجر المعقدة الطالبة لحالة Genitiv أو Dativ في الأسلوب الرسمي",
      titleTarget: "Prepoziții și locuțiuni prepoziționale cu Genitiv și Dativ",
      summaryAr: "خروج حروف الجر الرسمية المركبة (împotriva, în ciuda, datorită, din cauza) من حالة المفعول به التقليدية إلى Genitiv أو Dativ.",
      formulas: [
        { labelAr: "تأخذ Genitiv (بنهاية -a / -ul)", pattern: "împotriva (ضد) · asupra (على/تجاه) · în ciuda (رغم) · în jurul (حول) · din cauza (بسبب سلبي)" },
        { labelAr: "تأخذ Dativ فقط (3 حروف مميزة)", pattern: "datorită (بفضل، إيجابي غالباً!) · grație (بفضل) · mulțumită (بفضل)" },
        { labelAr: "تحوّل الضمائر مع حروف Genitiv!", pattern: "împotriva mea (لا împotriva lui meu!) · în fața noastră · deasupra ta" },
      ],
      explanationAr: [
        "انتبه للانزياح البديع في الضمائر: رغم أن حروف الجر مثل împotriva و în fața تطلب حالة Genitiv للأسماء (în fața casei)، فإنها مع الضمائر الشخصية (أنا/أنتَ/نحن/أنتم) تأخذ ضمير الملكية المؤنث المفرد: în fața mea (أمامي)، împotriva noastră (ضدنا)! بينما مع الغائب تأخذ lui/ei/lor.",
        "وفي الكتابة الأنيقة يجب التفريق بين (datorită + Dativ لنتيجة محمودة) و (din cauza + Genitiv لسبب سلبي أو محايد).",
      ],
      examples: [
        { target: "Datorită implicării tale, am reușit să finalizăm proiectul la timp.", ar: "بفضل مشاركتك، تمكنّا من إنجاز المشروع في الموعد." },
        { target: "În ciuda avertismentelor repetate, decizia a fost luată împotriva voinței noastre.", ar: "على الرغم من التحذيرات المتكررة، اتُّخذ القرار ضد إرادتنا." },
      ],
      mistakes: [
        { wrong: "Din cauza ajutorului tău am câștigat premiul.", right: "Datorită ajutorului tău am câștigat premiul.", whyAr: "للفوز والنجاح نستخدم datorită أو grație (بفضل) وليس din cauza (بسبب سلبي)." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول (أمامنا جميعاً — în fața + noi) بالرومانية القياسية؟",
          options: ["în fața noastră", "în fața nouă", "în fața ne", "în fața a noastră"],
          answerIndex: 0,
          explanationAr: "العبارات الجرّية المختومة بأداة مؤنثة (fața) تأخذ صفة الملكية المؤنثة noastră.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "ro-c2-simple-perfect-literary",
      level: "C2",
      titleAr: "الماضي البسيط الأدبي (Perfectul simplu) ودلالاته الأسلوبية والإقليمية",
      titleTarget: "Perfectul simplu (utilizare literară și regională)",
      summaryAr: "إتقان الزمن السردي الكلاسيكي للرواية والصحافة الأدبية في رومانيا (zise, făcu, merse)، مع تمييز وظيفته في إقليم أولتينيا.",
      formulas: [
        { labelAr: "النهايات", pattern: "-i, -și, -Ø/-ă/-e, -răm, -răți, -ră (للمقارنة مع اسم المفعول)" },
        { labelAr: "أمثلة أدبية شهيرة", pattern: "spuse (قالَ) · zise · văzu (رأى) · veni (أتى) · fu (كان)" },
      ],
      explanationAr: [
        "مثل (Passé simple) في الفرنسية، لم يعد Perfectul simplu مستعملاً في الخطاب اليومي في بوخارست أو ترانسيلفانيا؛ غير أنه أداة أساسية لكل قارئ وكاتب للقصص والروايات والحوارات الأدبية الرشيقة: — Unde pleci? întrebă el surprins. (أين تذهب؟ سألَ مندهشاً).",
        "ومن الطريف اللغوي أن منطقة Oltenia ما زالت تستخدمه يومياً في المحكية للدلالة على حدث وقع في اليوم نفسه (حدث قريب جداً)، بديلاً عن Perfectul compus!",
      ],
      examples: [
        { target: "Bătrânul privi lung spre orizont, zâmbi trist și nu mai spuse niciun cuvânt.", ar: "تأمل الشيخُ الأفقَ طويلاً، ابتسمَ بحزنٍ ولم ينطقْ بكلمةٍ أخرى." },
        { target: "Într-o clipă, furtuna se dezlănțui cu o forță neașteptată.", ar: "في لحظةٍ، اندلعتِ العاصفةُ بقوةٍ غير متوقعة." },
      ],
      mistakes: [
        { wrong: "Am fost foarte obosit ieri, așa că mă culcai devreme. (خلط متنافر في الحوار العادي في بوخارست)", right: "Am fost foarte obosit ieri, așa că m-am culcat devreme.", whyAr: "لا يُستعمل Perfectul simplu داخل السرد الشفهي العادي خارج السياق الأدبي أو أولتينيا." },
      ],
      quiz: [
        {
          promptAr: "أي صيغة تعبر عن السرد الروائي الكلاسيكي لمعنى (أجابَ بهدوء — a răspunde → الماضي البسيط)؟",
          options: ["răspunse liniștit", "a răspuns liniștit", "răspundea liniștit", "va răspunde liniștit"],
          answerIndex: 0,
          explanationAr: "الصيغة البسيطة الأدبية لـ a răspunde في الغائب المفرد هي răspunse.",
        },
      ],
    },
    {
      id: "ro-c2-inversion-literary-auxiliaries",
      level: "C2",
      titleAr: "القلب الشعري والبلاغي بين الفعل المساعد والاسم/المصدر (Inversiunea)",
      titleTarget: "Inversiunea poetică și emfatică (Vedea-te-aș / Spusu-mi-ai)",
      summaryAr: "بنية رفيعة في الأدب والأمثال والدعاء: تقديم المصدر أو اسم المفعول على الفعل المساعد وربطهما بالواصلة!",
      formulas: [
        { labelAr: "قلب الشرط أو المستقبل", pattern: "Aș vedea + te → Vedea-te-aș sănătos! (ليتني أراك معافى!) · Aștepta-te-voi" },
        { labelAr: "قلب الماضي المركب", pattern: "Mi-ai spus → Spusu-mi-ai! · Fost-ai tu acolo? (أكنتَ هناك؟)" },
      ],
      explanationAr: [
        "يعطي هذا التقديم التراثي للأفعال في الشعر والخطابة الرومانية شحنة انفعالية أو احتفالية عظيمة، مثل العبارة الشهيرة في الحنين والشتائم الفلكلورية أو الأدعية: Bată-te norocul! (دعاؤهم المحبب: أصابك الحظ!) أو Duce-m-aș și tot m-aș duce.",
        "يلاحظ فيه ظهور الحرف (-u-) الصوتي عند ربط اسم المفعول بالضمير أو المساعد مثل: Datu-i-am (لقد أعطيتُه)، Făcut-a (لقد فعلَ).",
      ],
      examples: [
        { target: "Fost-au vremuri grele, dar le-am depășit cu demnitate.", ar: "لقد كانت أوقاتاً عصيبة، غير أننا تجاوزناها بكرامة." },
        { target: "Vedea-v-aș fericiți și împliniți în tot ceea ce faceți!", ar: "أرجو أن أراكم سعداء وموفقين في كل ما تصنعون!" },
      ],
      mistakes: [
        { wrong: "Spus mi-ai. (بدون الحرف الصوتي الربطي -u- أو الواصلة)", right: "Spusu-mi-ai.", whyAr: "في القلب التوكيدي للماضي يظهر حرف الوصل -u- لربط اسم المفعول بالضمير الملحق." },
      ],
      quiz: [
        {
          promptAr: "ما الصياغة البلاغية العادية (غير المقلوبة) للعبارة الأدبية (Datu-mi-a)?",
          options: ["Mi-a dat", "Mi-ar da", "Îmi va da", "Dându-mi"],
          answerIndex: 0,
          explanationAr: "في التركيب المقلوب تقدّم اسم المفعول dat + u ثم الضمير المتصل mi ثم المساعد a.",
        },
      ],
    },
    {
      id: "ro-c2-nuanced-discourse-markers",
      level: "C2",
      titleAr: "مفاصل الخطاب الحجاجي الرصين: Întrucât, Or, Totuși, Prin urmare, Bunăoară",
      titleTarget: "Conectori pragmatici și argumentativi elevați",
      summaryAr: "إثراء المقالات الأكاديمية والمناظرات بروابط دقيقة تفصل بين المقدمة المنطقية والاستدراك الفلسفي.",
      formulas: [
        { labelAr: "بما أن / حيث أن", pattern: "întrucât · dat fiind faptul că · având în vedere că" },
        { labelAr: "بينما / والحال أن (استدراك منطقي نادر!)", pattern: "or (تُكتب بدون واصلة، في صدر الجملة لتفنيد حجة سابقة: Or, lucrurile stau altfel!)" },
        { labelAr: "التوضيح والمثال", pattern: "bunăoară (على سبيل المثال) · cu alte cuvinte · mai precis" },
      ],
      explanationAr: [
        "الرابط الصغير (Or,) الموروث من الفرنسية في لغة الفلسفة والقانون الروماني ذو أثر بليغ للغاية: يأتي في بداية جملة جديدة متبوعاً بفاصلة ليواجه الفرضية السابقة بالواقع الملموس: «Or, din datele statistice rezultă contrariul».",
        "كما يفرق الكاتب المتمرس بين (de altfel = فضلاً عن ذلك/بالمناسبة لتأكيد الفكرة) و (pe de altă parte = من ناحية أخرى للموازنة بين طرفين).",
      ],
      examples: [
        { target: "Or, tocmai această ipoteză inițială a fost infirmată de cercetările recente.", ar: "والحال أن هذه الفرضية الأولية تحديداً هي التي دحضتها الأبحاث الحديثة." },
        { target: "Întrucât termenul-limită a expirat, propunerea nu mai poate fi luată în considerare.", ar: "بما أن الموعد النهائي قد انقضى، لم يعد بالإمكان أخذ المقترح في الحسبان." },
      ],
      mistakes: [
        { wrong: "خلط الرابط الحجاجي (Or,) مع أداة العطف أو الاختيار الإنجليزية (or = sau/ori).", right: "استعمال ori للاختيار، وحصر Or, في الاستئناف الجدلي الرسمي فقط.", whyAr: "كلمة ori بحرف i تعني (أو)، بينما Or, بحرفين هي رابط جدلي رفيع." },
      ],
      quiz: [
        {
          promptAr: "أي أداة منطقية توضع في بداية الجملة لتعني (بما أن / حيث إن — سببية أكاديمية)؟",
          options: ["Întrucât", "Bunăoară", "Ori", "Totuși"],
          answerIndex: 0,
          explanationAr: "Întrucât تربط السبب المبرَّر رسمياً بالنتيجة.",
        },
      ],
    },
    {
      id: "ro-c2-lexical-doublets-latin-slavic",
      level: "C2",
      titleAr: "الثنائيات الأسلوبية بين الجذور اللاتينية والسلافية والفرنسية (Dublete stilistice)",
      titleTarget: "Registre lexicale și dublete etimologice",
      summaryAr: "الوعي الاستثنائي في C2 بكيفية التنقل بين الأسلوب الحميم الدافئ (السلافي/الشعبي غالباً) والأسلوب العلمي الراقي (اللاتيني/الفرنسي).",
      formulas: [
        { labelAr: "ثنائيات التعبير", pattern: "vreme (طقس/زمن شعبي) ↔ timp (زمن علمي) · nădejde ↔ speranță · taină (سر صوفي) ↔ secret" },
        { labelAr: "أفعال المشاعر والفكر", pattern: "a iubi / a îndrăgi ↔ a adora · a bănui (يشتبه/يظن) ↔ a suspecta" },
      ],
      explanationAr: [
        "اللغة الرومانية فسيفساء تاريخية؛ فغالباً ما تمتلك كلمتين للمفهوم نفسه: إحداهما من التراث الشعبي القديم/السلافي المشحونة بالدفء والشعرية (مثل dor، prieten، izvor، trudă، veac)، والأخرى مستعادة من اللاتينية أو الفرنسية في القرن التاسع عشر للمجال العلمي والقانوني (amic، sursă، efort، secol).",
        "استبدال كلمة amic بـ prieten أو veac بـ secol في سياق خاطئ قد يبدو متكلفاً أو بارداً؛ فالكاتب المتقن يوظف كل طبقة في مقامها البلاغي الدقيق.",
      ],
      examples: [
        { target: "Cu multă trudă și nădejde, țăranii au înfruntat vremurile de restriște. (أدبي حميم)", ar: "بكدٍّ كثير وأملٍ عريض، واجه الفلاحون أوقات المحنة." },
        { target: "Efortul susținut al cercetătorilor a garantat succesul proiectului. (علمي رسمي)", ar: "ضمنَ الجهدُ المتواصل للباحثين نجاحَ المشروع." },
      ],
      mistakes: [
        { wrong: "اكتظاظ تقرير علمي تقني بكلمات عتيقة مثل (izbândă، nădejde، trudă).", right: "استخدام (succes، speranță، efort) في التقارير الرسمية، وترك المفردات التراثية للأدب.", whyAr: "ضبط السجل اللغوي (Regisru) هو المعيار الأساس للاتقان C2." },
      ],
      quiz: [
        {
          promptAr: "أي مفردة من الثنائي (veac / secol) تناسب مقالاً تاريخياً أكاديمياً رصيناً؟",
          options: ["secol (في السياق الأكاديمي)", "veac (مقتصر على الشعر والفلكلور غالباً)", "vreme (للطقس أو الحقبة الشعبية)", "taină (بمعنى السر)"],
          answerIndex: 0,
          explanationAr: "تستعمل الكتابات التاريخية والأكاديمية الرصينة كلمة secol بانتظام.",
        },
      ],
    },
    {
      id: "ro-c2-accent-homographs-agreement-attractions",
      level: "C2",
      titleAr: "المتجانسات ذات النبر الفارق ومزالق التطابق النحوي (Acordul prin atracție & Omografe)",
      titleTarget: "Omografe accentuale și subtilități de acord",
      summaryAr: "التمييز الصوتي والدلالي بين كلمات مثل cópii / copíi و véselă / vesélă، وحلّ إشكالات التطابق الفعلي في النصوص المعقدة.",
      formulas: [
        { labelAr: "متجانسات النبر الحر", pattern: "cópii (نُسَخ) vs. copíi (أطفال) | véselă (أوانٍ) vs. vesélă (سعيدة) | háină (سترة) vs. haínă (قاسية)" },
        { labelAr: "إشكالية التطابق بعد (o serie de / majoritatea)", pattern: "Majoritatea studenților au venit / a venit (كلاهما مقبول بحسب المعنى؛ لكن o mulțime de oameni + جمع دائماً!)" },
        { labelAr: "الضبط الصارم للصفات مع (decât)", pattern: "Nu am decât un singur scop (دائماً مع نفي nu! مقابل Doar un scop بدون نفي!)" },
      ],
      explanationAr: [
        "من أرفع النقاط النحوية الصارمة في الرومانية: التمييز الحتمي بين (decât) التي لا تأتي إلا في جملة منفية (Nu am decât cinci lei = ليس معي سوى خمسة ليو)، و (doar / numai) التي تأتي في الجملة المثبتة (Am doar cinci lei). الخلط بينهما بقول *Am decât* يعد خطأً فادحاً لدى المدققين اللغويين!",
        "وبالمثل تحظر القواعد المعيارية الخطأ الشائع *datorită faptului că* في الحوادث السلبية، وتصرّ على صياغة *ca și* التوضيحية بحذر كي لا تشوش معنى (بصفتي) عند عدم وجود التباس.",
      ],
      examples: [
        { target: "Am făcut două cópii ale documentului pentru copíii înscriși la concurs.", ar: "أعددتُ نسختين (cópii) من الوثيقة للأطفال (copíii) المسجلين في المسابقة." },
        { target: "Nu avem decât două zile la dispoziție; avem doar două zile!", ar: "ليس أمامنا سوى يومين فقط؛ لدينا يومان فقط! (لاحظ decât مع النفي و doar مع الإثبات)" },
      ],
      mistakes: [
        { wrong: "Am decât doi prieteni aici.", right: "Nu am decât doi prieteni aici / Am doar doi prieteni aici.", whyAr: "كلمة decât حصرية للجمل المنفية بـ nu؛ وفي الجملة المثبتة نستخدم doar أو numai." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة السليمة مئة بالمئة وفق قواعد الأكاديمية الرومانية:",
          options: ["Nu beau decât apă minerală.", "Beau decât apă minerală.", "Nu beau doar și decât apă.", "Am decât zece minute."],
          answerIndex: 0,
          explanationAr: "تلتزم الجملة الأولى بشرط النفي الإلزامي (Nu...) مع أداة الحصر (decât).",
        },
      ],
    },
  ],
};
