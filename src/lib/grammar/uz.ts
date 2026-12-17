import type { LanguageGrammarCurriculum } from "./types";

export const UZ_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "uz",
  nameAr: "الأوزبكية",
  nativeName: "Oʻzbekcha",
  flag: "🇺🇿",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الأوزبكية الكامل من A1 إلى C2: نظام الإلصاق بدون جنس أو أدوات تعريف وبدون توافق صائتي (على عكس التركية!)، ترتيب الفاعل-المفعول-الفعل (SOV)، الحالات الإعرابية الست (Kelishiklar)، التصريف في الحاضر-المستقبل والماضي المشهود وغير المشهود (-ibdi / -gan ekan)، الأفعال المساعدة المركبة (koʻmakchi feʼllar)، وأبنية الصفات الفعلية (-gan / -adigan).",
  rules: [
    // ==================== A1 ====================
    {
      id: "uz-a1-sov-no-gender-no-harmony",
      level: "A1",
      titleAr: "الترتيب SOV وغياب الجنس النحوي والتوافق الصائتي في الأوزبكية",
      titleTarget: "Gap qurilishi (SOV), jins yoʻqligi va agglyutinatsiya",
      summaryAr: "تختلف الأوزبكية عن شقيقتها التركية بعدم وجود التوافق الصائتي (Vowel Harmony)؛ فلواحقها ثابتة ذات شكل واحد تقريباً!",
      formulas: [
        { labelAr: "الترتيب الذهبي", pattern: "فاعل + مفعول / ظرف + فعل (Men kitob oʻqiyman = أنا أقرأ كتاباً)" },
        { labelAr: "الجمع الموحّد", pattern: "اسم + -lar (دائماً -lar لا -ler! kitab → kitoblar · uy → uylar)" },
      ],
      explanationAr: [
        "هذه بشرى رائعة للمتعلمين: في التركية تتغير اللاحقة إلى -lar/-ler، وفي الأوزبكية تأخذ كل الكلمات اللاحقة الثابتة (-lar) وحدها (talabalar = طلاب، uylar = بيوت)؛ كما أن الأوزبكية لا تميز بين مذكر ومؤنث في الضمائر ولا الأسماء (u = هو وهي معاً).",
        "لا توجد أدوات تعريف مثل (the)، وبوضع صفة قبل اسم نكتفي بالوضع المباشر: katta shahar (مدينة كبيرة / المدينة الكبيرة)، bir kitob (كتاب ما).",
      ],
      examples: [
        { target: "Men Toshkentda yashayman va oʻzbek tilini oʻrganaman.", ar: "أنا أعيش في طشقند وأتعلّم اللغة الأوزبكية." },
        { target: "Bu yangi maktablar juda chiroyli.", ar: "هذه المدارس الجديدة جميلة جداً." },
      ],
      mistakes: [
        { wrong: "uy + ler → uyler", right: "uylar", whyAr: "الأوزبكية الفصحى لا تطبق التوافق الصائتي؛ لاحقة الجمع دائماً -lar." },
      ],
      quiz: [
        {
          promptAr: "اختر جمع كلمة daftar (دفتر) والضمير المناسب لـ (هي):",
          options: ["daftarlar / u", "daftarler / o", "daftarlar / uya", "daftari / bu"],
          answerIndex: 0,
          explanationAr: "الجمع الثابت يكون بـ -lar، والضمير u يعبّر عن هو وهي معاً.",
        },
      ],
    },
    {
      id: "uz-a1-pronouns-copula-mas",
      level: "A1",
      titleAr: "الضمائر الشخصية ولواحق الكينونة (-man, -san) والنفي بـ Emas",
      titleTarget: "Kishilik olmoshlari va kesimlik qoʻshimchalari",
      summaryAr: "الجمل الاسمية والصفات لا تحتاج إلى فعل (يكون) منفصل؛ بل تلصق لاحقة الضمير آخر الخبر مباشرة.",
      formulas: [
        { labelAr: "اللواحق الإسنادية في الحاضر", pattern: "-man (أنا) · -san (أنت) · -dir / Ø (هو/هي) · -miz (نحن) · -siz (أنتم/حضرتك) · -lar" },
        { labelAr: "النفي الاسمي بـ emas", pattern: "خبر + emas + لاحقة الضمير (Men talaba emasman = أنا لستُ طالباً)" },
      ],
      explanationAr: [
        "للاحترام عند مخاطبة شخص واحد نستخدم (Siz + -siz): Siz oʻqituvchisiz (حضرتك معلم). ولاحظ أن الضمير الغائب (U) غالباً لا يأخذ أي لاحقة في المحادثة: U shifokor (هو طبيب)، وأحياناً يأخذ -dir للتقرير العلمي.",
        "في النفي، تنتقل اللاحقة الضميرية من الكلمة الخبرية إلى كلمة (emas): Biz uyda emasmiz (نحن لسنا في البيت).",
      ],
      table: {
        titleAr: "تصريف الجملة الاسمية (talaba = طالب)",
        headers: ["الضمير", "الإثبات", "النفي"],
        rows: [
          ["Men (أنا)", "talabaman", "talaba emasman"],
          ["Sen (أنتَ)", "talabasan", "talaba emassan"],
          ["U (هو/هي)", "talaba (dir)", "talaba emas"],
          ["Biz (نحن)", "talabamiz", "talaba emasmiz"],
          ["Siz (أنتم/حضرتك)", "talabasiz", "talaba emassiz"],
          ["Ular (هم)", "talabalar", "talaba emaslar"],
        ],
      },
      examples: [
        { target: "Men muhandisman, akam esa shifokor.", ar: "أنا مهندس، أما أخي الأكبر فطبيب." },
        { target: "Bugun havo sovuq emas, iliq.", ar: "الطقس اليوم ليس بارداً، إنه دافئ." },
      ],
      mistakes: [
        { wrong: "Men emas talabaman.", right: "Men talaba emasman.", whyAr: "كلمة النفي emas تأتي بعد الاسم/الصفة وتأخذ هي اللاحقة الشخصية (-man)." },
      ],
      quiz: [
        {
          promptAr: "اختر الإجابة الصحيحة لـ (أنتم لستم متعبين — charchagan = متعب):",
          options: ["Sizlar charchagan emassizlar (أو Siz charchagan emassiz)", "Siz emassiz charchagan", "Siz charchagan emaslar", "Sizlar charchaganman"],
          answerIndex: 0,
          explanationAr: "تقع emas بعد الصفة وتحمل لاحقة الضمير (-siz).",
        },
      ],
    },
    {
      id: "uz-a1-present-continuous-yap",
      level: "A1",
      titleAr: "الحاضر المستمر (-yap-) والنفي الفعلي بـ -ma-",
      titleTarget: "Hozirgi zamon davom feʼli (-yap-)",
      summaryAr: "تصريف الأفعال الجارية الآن بإلصاق اللاحقة الثابتة -yap على الجذر ثم لاحقة الضمير.",
      formulas: [
        { labelAr: "بعد ساكن", pattern: "جذر + -yap- + لاحقة ضمير (bor-moq → boryapman = أنا ذاهب الآن)" },
        { labelAr: "بعد حرف علة", pattern: "جذر + -yap- مباشرة (oʻqi-moq → oʻqiyapman = أنا أقرأ الآن)" },
        { labelAr: "النفي", pattern: "جذر + -ma- + -yap- + لاحقة (bormayapman = لا أذهب الآن)" },
      ],
      explanationAr: [
        "مصدر أي فعل في المعجم الأوزبكي ينتهي دائماً بـ (-moq) مثل bormoq (الذهاب) و yozmoq (الكتابة). بتجريده من -moq نحصل على الجذر النقي.",
        "اللاحقة (-yap-) تعادل صيغة (am doing) الآن في اللحظة الراهنة؛ ولاحظ أن الغائب المفرد يأخذ هنا اللاحقة (-ti) لتصبح (-yapti): U choy ichyapti (هو يشرب الشاي الآن).",
      ],
      examples: [
        { target: "Hozir biz restoranda palov yeyapmiz.", ar: "الآن نحن نأكل البلوف في المطعم." },
        { target: "Nega u menga qoʻngʻiroq qilmayapti?", ar: "لماذا لا يتصل بي الآن؟" },
      ],
      mistakes: [
        { wrong: "Men ishlamoqyapman.", right: "Men ishlayapman.", whyAr: "تُسقط علامة المصدر -moq قبل إضافة علامات الزمن." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة للمضارع المستمر مع الضمير (U = هو/هي) من الفعل yozmoq (يكتب):",
          options: ["yozyapti", "yozyapman", "yozmoqyapti", "yozdi"],
          answerIndex: 0,
          explanationAr: "مع الغائب المفرد تأخذ اللاحقة -yap الشكل -yapti.",
        },
      ],
    },
    {
      id: "uz-a1-questions-mi-interrogatives",
      level: "A1",
      titleAr: "الاستفهام بالأداة الملتصقة -mi وأدوات السؤال الأساسية",
      titleTarget: "Soʻroq yuklamasi '-mi' va soʻroq olmoshlari",
      summaryAr: "إلصاق -mi بآخر الفعل أو الكلمة المسئول عنها لصناعة سؤال (هل؟)، وأدوات الاستفهام (Kim, Nima, Qayerda).",
      formulas: [
        { labelAr: "سؤال هل (لا مسافة — تلتصق بالكلمة!)", pattern: "Siz talabamisiz? (لاحظ -mi- جاءت قبل -siz!) · Boryapsizmi? (مع الفعل تأتي في النهاية!)" },
        { labelAr: "أدوات الاستفهام", pattern: "Kim (من) · Nima (ماذا) · Qayerda (أين) · Qachon (متى) · Qancha (كم) · Qanday (كيف)" },
      ],
      explanationAr: [
        "انتبه لقاعدة الإلصاق الأنيقة: بخلاف التركية التي تضع (mi) منفصلة بمسافة، تكتب الأوزبكية (-mi) ملتصقة بالاسم أو الفعل! وفي الجملة الاسمية تدخل قبل لاحقة الضمير: Bu kitob qiziqmi? (هل هذا الكتاب ممتع؟)، Siz charchadingizmi? (هل تعبتُم؟).",
        "عند استخدام أداة استفهام مثل Nima أو Qayerda، لا نضع (-mi) إطلاقاً في الجملة: Siz qayerda yashaysiz? (أين تسكن؟).",
      ],
      examples: [
        { target: "Siz oʻzbekcha gapirasizmi?", ar: "هل تتحدث حضرتك الأوزبكية؟" },
        { target: "Bu bozor qachon ochiladi?", ar: "متى يُفتح هذا السوق؟" },
      ],
      mistakes: [
        { wrong: "Siz qayerda yashaysizmi?", right: "Siz qayerda yashaysiz?", whyAr: "لا تجتمع اللاحقة -mi (التي تعني هل) مع أداة استفهام صريحة مثل qayerda." },
      ],
      quiz: [
        {
          promptAr: "اختر الإملاء والترتيب الصحيح لـ (هل أنتَ طبيب؟ — shifokor، مخاطب مفرد sen):",
          options: ["Sen shifokormisan?", "Sen shifokorsanmi?", "Sen mi shifokorsan?", "Sen shifokor mi?"],
          answerIndex: 0,
          explanationAr: "تلتصق -mi بالخبر الاسمي قبل لاحقة الشخص (-san) في الأوزبكية: shifokormisan.",
        },
      ],
    },
    {
      id: "uz-a1-location-bor-yoq",
      level: "A1",
      titleAr: "ظرف المكان (-da / -ga / -dan) والتعبير عن الوجود والملكية بـ Bor و Yoʻq",
      titleTarget: "Oʻrin-payt kelishigi va 'bor / yoʻq'",
      summaryAr: "الثلاثية المكانية الثابتة (-da في، -ga إلى، -dan من) وبناء جملة الملكية الأوزبكية بـ (Menda ... bor).",
      formulas: [
        { labelAr: "في / عند (Oʻrin-payt)", pattern: "اسم + -da (uy → uyda · maktab → maktabda)" },
        { labelAr: "إلى (Joʻnalish)", pattern: "اسم + -ga (إذا انتهى بـ k/q تصبح -ka/-qa: bogʻ → boqqa · Toshkent → Toshkentga)" },
        { labelAr: "الملكية والوجود", pattern: "Menda kitob bor (لديّ كتاب) · Menda vaqt yoʻq (ليس لديّ وقت)" },
      ],
      explanationAr: [
        "نطق الحالات المكانية مريح للغاية لأنها لا تتبدل صائتياً: -da (في)، -ga (إلى)، -dan (من): Samarqanddan Toshkentga keldim (أتيتُ من سمرقند إلى طشقند).",
        "وللتعبير عن الامتلاك توجد صيغتان فصيحتان: (Menda vaqt bor = عندي وقت) أو باستخدام الإضافة (Mening vaqtim bor = وقتي موجود — والأخيرة أكثر فصاحة لغير الملموس أو العائلة مثل Mening ikki akam bor = لديّ أخوان).",
      ],
      examples: [
        { target: "Stol ustida ikkita daftar va qalam bor.", ar: "على الطاولة دفتران وقلم." },
        { target: "Bugun doʻkonda yangi non yoʻq ekan.", ar: "اتّضح أنه لا يوجد خبز طازج في المتجر اليوم." },
      ],
      mistakes: [
        { wrong: "Menda vaqt emas.", right: "Menda vaqt yoʻq.", whyAr: "نفي الوجود (bor) يكون بكلمة (yoʻq = لا يوجد)، بينما (emas) لنفي الصفة والاسم الخبري." },
      ],
      quiz: [
        {
          promptAr: "اختر التعبير السليم لمعنى (ليس لديّ نقود — pul):",
          options: ["Menda pul yoʻq.", "Men pul emas.", "Menda pul emas.", "Meni pul yoʻq."],
          answerIndex: 0,
          explanationAr: "ينفى الوجود والملكية (bor) باستعمال (yoʻq) مع المالك في حالة -da أو الملكية.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "uz-a2-six-cases-acc-gen",
      level: "A2",
      titleAr: "الحالات الإعرابية الست (Kelishiklar) والفرق الدقيق بين -ni (المفعول المعرّف) و -ning (المضاف)",
      titleTarget: "Tushum (-ni) va Qaratqich (-ning) kelishiklari",
      summaryAr: "إتقان جدول الحالات الست الأوزبكية والقاعدة الفاصلة لاستعمال علامة المفعول به (-ni) من عدمها.",
      formulas: [
        { labelAr: "المفعول به المعرّف (Tushum)", pattern: "اسم محدد + -ni (Men bu kitobni oʻqidim = قرأتُ هذا الكتاب) · غير محدد بدون -ni (Men kitob oʻqidim = قرأتُ كتاباً ما)" },
        { labelAr: "المضاف إليه (Qaratqich) + الإضافة (Izofa)", pattern: "المالك + -ning + المملوك + لاحقة ملكية (-i/-si): Toshkentning koʻchalari (شوارع طشقند)" },
      ],
      explanationAr: [
        "إذا ذكرتَ اسماً عاماً نكرة كمفعول به فلا تضع (-ni): Non oldim (اشتريتُ خبزاً). أما إذا أشرت إليه بـ (bu / oʻsha) أو كان اسم علم أو مملوكاً أو معرفة محددة في الذهن، فلابد من (-ni): Akamni koʻrdim (رأيتُ أخي الأكبر).",
        "تذكّر أن النون بين (-ning) و (-ni) تصنع الفارق كله! فـ (talabaning) تعني (خاص بالطالب)، بينما (talabani) تعني (الطالبَ كمفعول به) — وفي النطق السريع أحياناً يحذفها البعض شفهياً، أما في الفصحى الكتابية فالتمييز صارم!",
      ],
      table: {
        titleAr: "جدول الحالات الست الكامل لكلمة uy (بيت) و doʻst (صديق)",
        headers: ["الحالة", "اللاحقة", "مثال (uy)", "المعنى"],
        rows: [
          ["Bosh (الرفع)", "Ø", "uy", "بيت"],
          ["Qaratqich (المضاف)", "-ning", "uyning", "للبيتِ / خاص بالبيت"],
          ["Tushum (المفعول به)", "-ni", "uyni", "البيتَ"],
          ["Joʻnalish (الاتجاه)", "-ga", "uyga", "إلى البيت"],
          ["Oʻrin-payt (الموقع)", "-da", "uyda", "في البيت"],
          ["Chiqish (المصدر)", "-dan", "uydan", "من البيت"],
        ],
      },
      examples: [
        { target: "Men doʻstimning uyini tezda topdim.", ar: "وجدتُ بيتَ صديقي بسرعة." },
        { target: "Siz bugun qanday kitob sotib oldingiz?", ar: "أي نوع من الكتب اشتريتُم اليوم؟ (نكرة بدون -ni)" },
      ],
      mistakes: [
        { wrong: "Men u koʻrdim / Kitobning oʻqidim.", right: "Men uni koʻrdim / Kitobni oʻqidim.", whyAr: "الضمير أو المفعول به المباشر يأخذ اللاحقة -ni، بينما -ning مخصصة للمضاف إليه المالك." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال السليم للملكية (لون السماء — osmon + rang):",
          promptTarget: "___ rang___ juda tiniq.",
          options: ["osmonning / i", "osmonni / i", "osmonda / si", "osmonga / ing"],
          answerIndex: 0,
          explanationAr: "المالك يأخذ -ning، والمملوك rang ينتهي بساكن فيأخذ اللاحقة -i: osmonning rangi.",
        },
      ],
    },
    {
      id: "uz-a2-past-tense-definite-di",
      level: "A2",
      titleAr: "الماضي الشهودي القاطع (-di) وتنقل نهايات الضمير فيه",
      titleTarget: "Yaqin oʻtgan zamon (-di)",
      summaryAr: "تصريف الماضي الموثّق الذي شاهده المتكلم أو وقع يقيناً بإضافة -di + نهايات الضمائر القصيرة (-m, -ng, -k).",
      formulas: [
        { labelAr: "التصريف المثبت", pattern: "جذر + -di + (-m, -ng, Ø, -k, -ngiz, -lar): keldim, kelding, keldi, keldingiz, keldik, keldilar" },
        { labelAr: "النفي في الماضي", pattern: "جذر + -ma- + -di + لاحقة ضمير (kelmadim = لم آتِ)" },
      ],
      explanationAr: [
        "انتبه إلى التغير في لاحقة (نحن) هنا: بينما كانت في الحاضر (-miz)، تصبح في الماضي القصير (-k) فقط! فمثلاً: bordik (ذهبنا)، oʻqidik (قرأنا)، yozdik (كتبنا).",
        "وفي السؤال تلتصق (-mi) في آخر الصيغة: Siz choy ichdingizmi? (هل شربتم الشاي؟).",
      ],
      examples: [
        { target: "Kecha biz Samarqandga bordik va Registonni koʻrdik.", ar: "بالأمس ذهبنا إلى سمرقند وشاهدنا ساحة ريغستان." },
        { target: "U xatni yozdi, lekin hali yubormadi.", ar: "كتب الرسالة، لكنه لم يرسلها بعد." },
      ],
      mistakes: [
        { wrong: "Biz kecha keldimiz.", right: "Biz kecha keldik.", whyAr: "في الماضي بـ -di نستخدم نهاية الجمع المتكلم المختصرة (-k) لا (-miz)." },
      ],
      quiz: [
        {
          promptAr: "ما الصيغة الصحيحة لـ (نحن لم ننم جيداً — uxlamoq = نام)؟",
          options: ["Biz yaxshi uxlamadik.", "Biz yaxshi uxlamadi.", "Biz yaxshi uxlamadimiz.", "Biz yaxshi uxlamadingiz."],
          answerIndex: 0,
          explanationAr: "النفي -ma- قبل علامة الماضي -di مع نهاية الجمع المتكلم -k.",
        },
      ],
    },
    {
      id: "uz-a2-present-future-a-y",
      level: "A2",
      titleAr: "المضارع البسيط والمستقبل الاحتمالي/العادة (-a / -y)",
      titleTarget: "Kelasi / Hozirgi-kelasi zamon (-a / -y)",
      summaryAr: "الأكثر مرونة في الأوزبكية: يدل على العادات اليومية (أذهب كل يوم) وعلى المستقبل القريب والعزم (سأذهب غداً) معاً!",
      formulas: [
        { labelAr: "جذر ينتهي بساكن", pattern: "جذر + -a- + لاحقة ضمير (-man, -san, -di, -miz, -siz, -dilar): boraman (أذهبُ/سأذهب)" },
        { labelAr: "جذر ينتهي بعلة", pattern: "جذر + -y- + لاحقة ضمير: oʻqiyman · ishlayman · boshlaydi" },
        { labelAr: "النفي العجيب بـ -mas / -may-", pattern: "جذر + -may- + لاحقة: bormayman (لا أذهب / لن أذهب)" },
      ],
      explanationAr: [
        "في الغائب المفرد تأخذ اللاحقة هنا (-di): U har kuni maktabga boradi (يذهب كل يوم إلى المدرسة) و Ertaga yomgʻir yogʻadi (غداً ستهطل الأمطار). أما في الماضي كان يأخذ (-di) على الجذر مباشرة بدون -a- (bordi = ذهبَ).",
        "قارن الفرق الجليّ: Men yozaman (أكتبُ عادةً أو سأكتب غداً) مقابل Men yozyapman (أنا أكتب الآن في هذه اللحظة) مقابل Men yozdim (كتبتُ أمس).",
      ],
      examples: [
        { target: "Har kuni ertalab kofe ichaman, ertaga esa choy ichaman.", ar: "كل صباح أشرب القهوة، أما غداً فسأشرب الشاي." },
        { target: "Kechirasiz, men bu savolni tushunmayman.", ar: "عذراً، لا أفهم هذا السؤال." },
      ],
      mistakes: [
        { wrong: "Men hozir ishlayman. (بمعنى: أنا أعمل في هذه الثانية)", right: "Men hozir ishlayapman.", whyAr: "للحدث اللحظي الآني نستخدم -yap-؛ أما -a/-y فللعادة المستمرة أو المستقبل." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة للفعل oʻqimoq (يقرأ — ينتهي بعلة) مع الغائب المفرد في العادة والمستقبل:",
          promptTarget: "Malika bu universitetda ___ .",
          options: ["oʻqiydi", "oʻqiyadi", "oʻqidi", "oʻqiyapti (للآن فقط)"],
          answerIndex: 0,
          explanationAr: "الجذر ينتهي بعلة (i)، لذا نضيف -y- ثم نهاية الغائب -di فتصبح oʻqiydi.",
        },
      ],
    },
    {
      id: "uz-a2-postpositions-bilan-uchun",
      level: "A2",
      titleAr: "الظروف البعدية وحروف المعاني المضافة (Koʻmakchilar: bilan, uchun, kabi)",
      titleTarget: "Koʻmakchilar (bilan, uchun, haqida, kabi)",
      summaryAr: "في اللغات الإلصاقية تأتي حروف الجر بعد الاسم (Postpositions)، وبعضها يفرض حالة معينة قبله.",
      formulas: [
        { labelAr: "مع الحالة المجردة (أو -ning للضمائر!)", pattern: "bilan (بـ / مع) · uchun (لأجل) · haqida (عن) · kabi (مثل)" },
        { labelAr: "استثناء الضمائر الفاصل!", pattern: "mening bilan / men bilan (كلاهما) · siz uchun · uning haqida (أو u haqida)" },
        { labelAr: "الأسماء المكانية المضافة (Izofa)", pattern: "stol ustida (فوق الطاولة) · uy oldida (أمام البيت) · daraxt tagida (تحت الشجرة)" },
      ],
      explanationAr: [
        "للتعبير عن (على / تحت / أمام / خلف / داخل)، تستخدم الأوزبكية بنية الإضافة المكانية المذهلة: [الشيء + (ust/ost/old/orqa/ich) + لاحقة الملكية (-i) + الحالة المكانية (-da/-ga/-dan)]! مثال: uyning ichida = في داخل البيت.",
        "الضمير المسبوق بـ uchun أو bilan لا يأخذ -ni بل يبقى مجرداً أو بـ -ning في الفصحى القديمة: sen uchun (من أجلك).",
      ],
      examples: [
        { target: "Men poyezd bilan Buxoroga doʻstim uchun sovgʻa olib ketyapman.", ar: "أنا مسافر بالقطار إلى بخارى آخذاً هديةً لأجل صديقي." },
        { target: "Mushuk divanning orqasida uxlayapti.", ar: "القطة تنام خلف الأريكة." },
      ],
      mistakes: [
        { wrong: "uy ichda / uchun seni.", right: "uyning ichida / sen uchun.", whyAr: "الظرف البعدي يقع بعد الاسم؛ والأسماء المكانية مثل ich تأخذ لاحقة الملكية -i قبل -da." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول (في الحقيبة / داخل الحقيبة — sumka، داخل = ich):",
          options: ["sumkaning ichida (أو sumka ichida)", "ichida sumka", "sumkada ich", "sumkani ichida"],
          answerIndex: 0,
          explanationAr: "يقع الظرف المكاني ich بعد الاسم مع لاحقة الملكية (-i) وحرف الموقع (-da).",
        },
      ],
    },
    {
      id: "uz-a2-imperative-optative-polite",
      level: "A2",
      titleAr: "صيغ الأمر والطلب المهذب (-ing / -aylik) والتمني الفعلي",
      titleTarget: "Buyruq-istak mayli (keling, ayting, boraylik)",
      summaryAr: "تصريف الأمر من المخاطب البسيط إلى صيغة الاحترام (-ing / -ng) والاقتراح الجماعي (-aylik = هيا بنا!).",
      formulas: [
        { labelAr: "للمفرد العادي (sen)", pattern: "الجذر وحده: Kel! (تعالَ) · Oʻqi! (اقرأ) · Gapirma! (لا تتكلم)" },
        { labelAr: "للاحترام والجمع (siz)", pattern: "جذر + -ing (بعد ساكن: Keling! Ayting!) أو -ng (بعد علة: Oʻqing! Ishlang!)" },
        { labelAr: "اقتراح المتكلمين (نحن / biz)", pattern: "جذر + -aylik / -ylik (Boraylik! = هيا نذهب! · Ichaylik! = لنشرب!)" },
      ],
      explanationAr: [
        "لاحظ كيف تندمج صيغة الأمر المهذب (Marhamat, kiring! = تفضل بالدخول!) في اليوميات الأوزبكية، بل ويُضاف إليها أحياناً مقطع (-chi) للتشجيع اللطيف: Keling-chi, koʻraylik (تعالوا لنرَ معاً!).",
        "كما تصاغ رغبة المتكلم المفرد بـ (-ay / -y): Men yordam beraymi? (هل أساعدك؟ = ألا تأذن لي أن أساعد؟).",
      ],
      examples: [
        { target: "Iltimos, sekinroq gapiring va meni kuting.", ar: "من فضلك، تحدّث أبطأ قليلاً وانتظرني." },
        { target: "Bugun havo ajoyib, bogʻga sayr qilishga boraylik!", ar: "الطقس رائع اليوم، هيا نذهب للتنزه في الحديقة!" },
      ],
      mistakes: [
        { wrong: "Siz oʻqiying!", right: "Siz oʻqing!", whyAr: "إذا انتهى الجذر بحرف علة (oʻqi-) نضيف -ng مباشرة (oʻqing) بدون حرف i مكرر." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة السليمة للاقتراح (هيا نبدأ الدرس! — boshlamoq = بدأ):",
          options: ["Darsni boshlaylik!", "Darsni boshlang!", "Darsni boshlayman!", "Darsni boshlaysiz!"],
          answerIndex: 0,
          explanationAr: "اقتراح المتكلمين الجماعي ينتهي بـ -aylik/-ylik على الجذر: boshlaylik.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "uz-b1-modals-kerak-mumkin-shart",
      level: "B1",
      titleAr: "التعبير عن الوجوب والإمكانية والرغبة بـ Kerak, Shart, Mumkin, Zarur",
      titleTarget: "Modal soʻzlar: kerak, lozim, mumkin, shart",
      summaryAr: "القاعدة التركيبية التي تحوّل الضمير إلى المضاف إليه (-ning) وتُجبر الفعل على صورة المصدر (-ish / -moq)!",
      formulas: [
        { labelAr: "مع مصدر (-ish / -moq)", pattern: "Menga yordam kerak (أحتاج مساعدة) · Men borishim kerak (يجب أن أذهب — حرفياً: ذهابي لازم!)" },
        { labelAr: "النفي (ممنوع / لا يلزم)", pattern: "...mumkin emas (ممنوع/مستحيل) · ...shart emas (لا داعي أن...)" },
      ],
      explanationAr: [
        "بنية بالغة الأناقة: (لازم أن أذهب) لا تُقال بأداة مثل (أن) الأوروبية، بل بتحويل الفعل إلى اسم مصدري (-ish) ثم إسناده بضمير الملكية إلى الفاعل! مثال: Siz tezda ketishingiz kerak (يجب أن تذهبوا سريعاً — حرفياً: ذهابُكم لازم).",
        "وفي الماضي نضع (edi) في النهاية: Kecha koʻproq oʻqishim kerak edi (كان ينبغي أن أقرأ أكثر أمس).",
      ],
      examples: [
        { target: "Bu xonada chekish mumkin emas, tashqariga chiqishingiz kerak.", ar: "التدخين ممنوع في هذه الغرفة، يجب أن تخرجوا إلى الخارج." },
        { target: "Ertaga erta turishim shart emas, chunki dam olish kuni.", ar: "ليس لزاماً عليّ أن أستيقظ باكراً غداً، لأنه يوم عطلة." },
      ],
      mistakes: [
        { wrong: "Men boraman kerak.", right: "Men borishim kerak.", whyAr: "يجب تحويل الفعل بعد الفاعل إلى المصدر الاسمي -ish مع لاحقة الملكية (-im/-ing/-i...) قبل kerak." },
      ],
      quiz: [
        {
          promptAr: "اختر التركيب الصحيح لـ (يجب أن نتعلم الأوزبكية جيداً — biz):",
          promptTarget: "Biz oʻzbek tilini yaxshi ___ kerak.",
          options: ["oʻrganishimiz", "oʻrganamiz", "oʻrganmoq", "oʻrganishlar"],
          answerIndex: 0,
          explanationAr: "نشتق المصدر بـ -ish ← oʻrganish، ثم نلصق لاحقة الملكية للجمع المتكلم (-imiz).",
        },
      ],
    },
    {
      id: "uz-b1-past-gan-indirect-experience",
      level: "B1",
      titleAr: "الماضي العام والخبرة البعيدة (-gan) والفرق عن الماضي الشهودي (-di)",
      titleTarget: "Oʻtgan zamon sifatdosh shakli (-gan)",
      summaryAr: "متى تستخدم (-gan) بدلاً من (-di): للتجارب الحياتية السابقة أو الحقائق التي لم تشهدها بنفسك بل علمتها من أثرها.",
      formulas: [
        { labelAr: "التصريف في الماضي البعيد/العام", pattern: "جذر + -gan (-kan بعد k/g, -qan بعد q/gʻ) + لاحقة ضمير (-man, -san, Ø, -miz, -siz)" },
        { labelAr: "النفي بصيغتين", pattern: "bormaganman (لم أذهب قط) / borgan emasman (لم يسبق لي أن ذهبتُ بالتوكيد)" },
      ],
      explanationAr: [
        "لاحظ تغير الصوت القفاري لللاحقة (-gan): مع q/gʻ تصبح (-qan) مثل chiqqan (خرج)، ومع k/g تصبح (-kan) مثل ekkan (زرع) و tugagan ← tugagan.",
        "الفرق الدقيق: Men bu filmni kecha koʻrdim (شاهدتُ هذا الفيلم أمس — حدث محدد شهدتُه). أما Men bu filmni koʻrganman (سبق لي أن شاهدتُ هذا الفيلم في حياتي — تجربة وخبرة مثل المضارع التام!).",
      ],
      examples: [
        { target: "Siz ilgari Samarqandga borganmisiz?", ar: "هل سبق لك أن زرتَ سمرقند من قبل؟" },
        { target: "Bu bino XIX asrda qurilgan.", ar: "هذا المبنى بُنيَ في القرن التاسع عشر. (تقرير تاريخي عام بدون شهود عيان)" },
      ],
      mistakes: [
        { wrong: "Kecha soat uchda u kelgan. (في سرد شخصي حاضر)", right: "Kecha soat uchda u keldi.", whyAr: "الحدث المحدد المعايَن بزمن دقيق يفضّل صيغة الماضي الشهودي (-di)." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال الصحيح لخبرة سابقة (لقد قرأتُ هذا الكتاب من قبل):",
          promptTarget: "Men bu kitobni oldin ___ .",
          options: ["oʻqiganman", "oʻqidim", "oʻqiyman", "oʻqiyapman"],
          answerIndex: 0,
          explanationAr: "الخبرة السابقة غير المقيدة بزمن لحظي محدد تُعبّر عنها صيغة (-gan + ضمير): oʻqiganman.",
        },
      ],
    },
    {
      id: "uz-b1-participles-relative-clauses",
      level: "B1",
      titleAr: "تشكيل الجمل الموصولة بدون (الذي/التي): الصفات الفعلية (-gan / -ayotgan / -adigan)",
      titleTarget: "Sifatdoshlar (-gan, -ayotgan, -adigan)",
      summaryAr: "لا تحتاج الأوزبكية إلى كلمات مثل (who/which)؛ بل تحوّل جملة الصلة كلها إلى صفة فعلية توضع قبل الاسم!",
      formulas: [
        { labelAr: "في الماضي (الذي فعَلَ)", pattern: "جذر + -gan + اسم (kecha kelgan mehmon = الضيف الذي وصل أمس)" },
        { labelAr: "في الحاضر المستمر (الذي يفعل الآن)", pattern: "جذر + -ayotgan + اسم (hozir gapirayotgan odam = الرجل الذي يتكلم الآن)" },
        { labelAr: "في المستقبل والعادة (الذي سيفعل)", pattern: "جذر + -adigan / -ydigan + اسم (ertaga boʻladigan majlis = الاجتماع الذي سيُعقد غداً)" },
      ],
      explanationAr: [
        "إذا كان الاسم هو الذي وقع عليه الفعل (مثل: الكتابُ الذي اشتريتُه)، ينتقل الفاعل إلى حالة المضاف أو يُلصق ضمير ملكيته بالاسم الموصوف: Men sotib olgan kitob أو Mening sotib olgan kitobim!",
        "وبوضع لاحقة الجمع أو الحالة الإعرابية مباشرة على الصفة الفعلية نفسها، تصبح اسماً قائماً بذاته: Kelganlar bilan koʻrishdik (التقينا بالذين وصلوا).",
      ],
      examples: [
        { target: "Kecha men oʻqigan maqola juda foydali ekan.", ar: "المقال الذي قرأتُه أمس مفيدٌ جداً كما اتّضح." },
        { target: "Toshkentga boradigan poyezd soat beshda joʻnaydi.", ar: "القطار المتّجه إلى طشقند ينطلق في الساعة الخامسة." },
      ],
      mistakes: [
        { wrong: "Mehmon kim kecha keldi.", right: "Kecha kelgan mehmon.", whyAr: "كلمة kim ليست اسماً موصولاً في الأوزبكية الفصحى؛ الصفة الفعلية -gan تسبق الموصوف مباشرة." },
      ],
      quiz: [
        {
          promptAr: "ترجم عبارة (الطالب الذي يدرس الآن — oʻqimoq، ينتهي بعلة):",
          options: ["hozir oʻqiyotgan talaba", "hozir oʻqigan talaba", "hozir oʻqiydigan talaba", "talaba kim oʻqiyapti"],
          answerIndex: 0,
          explanationAr: "الوصف الموصول للحاضر المستمر يستعمل اللاحقة (-ayotgan / -yotgan): oʻqiyotgan.",
        },
      ],
    },
    {
      id: "uz-b1-auxiliary-compound-verbs",
      level: "B1",
      titleAr: "الأفعال المساعدة المكمّلة (Koʻmakchi feʼllar): -ib bermoq, -ib olmoq, -ib koʻrmoq, -a olmoq",
      titleTarget: "Koʻmakchi feʼllar (olmoq, bermoq, koʻrmoq, qolmoq)",
      summaryAr: "روح اللغة الأوزبكية: دمج حال الفعل (-ib/-a) مع فعل مساعد لتلوين الفعل بالمقدرة أو المحاولة أو المنفعة!",
      formulas: [
        { labelAr: "الاستطاعة (Can)", pattern: "جذر + -a / -y + olmoq (yozmoq → yoza olaman = أستطيع الكتابة · yozolmayman = لا أستطيع!)" },
        { labelAr: "لأجل الغير vs. لنفسه", pattern: "-ib bermoq (يفعل لغيره: aytib bering = أخبرني!) vs. -ib olmoq (يفعل لنفسه: sotib oldim)" },
        { labelAr: "المحاولة والاختبار", pattern: "-ib koʻrmoq (يجرّب الفعل: yeb koʻring = تذوّق/جرّب أكله!)" },
      ],
      explanationAr: [
        "انظر للجمال التعبيري: Oʻqib koʻring (جرّب أن تقرأه لترى)، Aytib bering (احكِ لنا من فضلك)، Qilib qoʻydim (أنجزتُه ووضعته جانباً)، Uxlab qoldim (غلبني النوم فجأةً!).",
        "انتبه للفرق في النفي داخل الاستطاعة: (-a olma-): Qila olmayman أو مختصرةً Qilolmayman (لا أستطيع فعله).",
      ],
      examples: [
        { target: "Bu matnni oʻzbek tiliga tarjima qilib bera olasizmi?", ar: "هل تستطيعون أن تترجموا لنا هذا النص إلى اللغة الأوزبكية؟" },
        { target: "Kechirasiz, bugun ertalab uxlab qolibman!", ar: "عذراً، لقد استغرقتُ في النوم صباح اليوم سهواً!" },
      ],
      mistakes: [
        { wrong: "Men suzib olaman. (بمعنى: أستطيع السباحة)", right: "Men suza olaman.", whyAr: "القدرة والاستطاعة تأخذان الحال بـ (-a/-y) قبل olmoq؛ أما (-ib olmoq) فتفيد أن الفعل يعود على فاعله كـ (sotib olmoq = يشتري)." },
      ],
      quiz: [
        {
          promptAr: "أي مركّب فعلي يعني (جرّب ارتداء هذا المعطف! — kiymoq = يرتدي)؟",
          options: ["Bu paltoni kiyib koʻring!", "Bu paltoni kiya oling!", "Bu paltoni kiyib keting!", "Bu paltoni kiydirib bering!"],
          answerIndex: 0,
          explanationAr: "المركّب (-ib koʻrmoq) يعبر عن التجربة والمحاولة.",
        },
      ],
    },
    {
      id: "uz-b1-conditionals-sa",
      level: "B1",
      titleAr: "الشرطية بـ -sa (Shart mayli) والتمني والاقتراح",
      titleTarget: "Shart mayli (-sa) va shart ergash gaplar",
      summaryAr: "تصريف أداة الشرط الملتصقة بالفعل (-sa + نهايات الماضي)، واستعمالها في الشروط الواقعية والخيالية والتمني.",
      formulas: [
        { labelAr: "الشرط الواقعي", pattern: "(Agar) + جذر + -sa + لاحقة (-m, -ng, Ø, -k, -ngiz, -lar) + جواب مستقبل" },
        { labelAr: "الشرط غير الواقعي / الندم", pattern: "جذر + -sa + edi، ... -gan boʻlar edi (أو -r edi)" },
        { labelAr: "الطلب فائق اللطف", pattern: "...mumkinmi? أو ...sangiz (هل لي أن... لو تفضلتم؟)" },
      ],
      explanationAr: [
        "بلاغة عالية واقتصاد تام: كلمة واحدة seperti (kelsangiz) تغني عن جملة (إذا أتيتم)، وإذا أضفنا كلمة (Agar = إذا) في الصدر فذلك لمجرد التوضيح والتأكيد.",
        "وفي جمل التنازل نضيف (-ham) بعد (-sa): Yomgʻir yogʻsa ham, biz sayrga chiqamiz (حتى لو أمطرت، سنخرج للتنزه). وعند وضع (boʻladimi) بعد -sa تعني (هل يصلح/يجوز أن...؟): Kirsam boʻladimi? (هل لي بالدخول؟).",
      ],
      examples: [
        { target: "Agar vaqtingiz boʻlsa, ertaga uchrashib gaplashamiz.", ar: "إذا كان لديكم وقت، نلتقي غداً ونتحدث." },
        { target: "Oʻshanda biroz ehtiyot boʻlganimda edi, bunday xato qilmas edim.", ar: "لو كنتُ أكثر حذراً آنذاك، لما ارتكبتُ مثل هذا الخطأ." },
      ],
      mistakes: [
        { wrong: "Agar ertaga yomgʻir yogʻadi, uyda qolamiz.", right: "Agar ertaga yomgʻir yogʻsa, uyda qolamiz.", whyAr: "يجب إلصاق لاحقة الشرط (-sa) بالفعل في جملة الشرط." },
      ],
      quiz: [
        {
          promptAr: "كيف تستأذن بأدب (هل يجوز لي أن أفتح النافذة؟ — ochmoq = يفتح):",
          options: ["Derazani ochsam boʻladimi?", "Derazani ochaman boʻladimi?", "Derazani ochib boʻladimi?", "Derazani ochsam kerakmi?"],
          answerIndex: 0,
          explanationAr: "الشرط الملتصق للمتكلم (-sam) متبوعاً بـ boʻladimi هو صيغة الاستئذان المهذبة القياسية.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "uz-b2-evidential-ibdi-gan-ekan",
      level: "B2",
      titleAr: "صيغتان للاستنتاج والسماع غير المشهود: (-ibdi) و (-gan ekan)",
      titleTarget: "Eshitilgan va kutilmagan oʻtgan zamon (-ibdi, ekan)",
      summaryAr: "من بدائع اللغات التركية: صيغة نحوية تفرق بين ما رأيتَه بعينك (-di) وما سمعته من الآخرين أو اكتشفته متفاجئاً (-ibdi / ekan)!",
      formulas: [
        { labelAr: "السماع والمفاجأة الآنية", pattern: "جذر + -ib + لاحقة ضمير (غائب: -ibdi / -pti · متكلم/مخاطب: -ibman, -ibsan!)" },
        { labelAr: "حقيقة مكتشفة للتو (ekan)", pattern: "جملة/فعل (-gan / -ayotgan) + ekan (اتضح أن... / طلع أن...)" },
      ],
      explanationAr: [
        "إذا نظرتَ من النافذة صباحاً ورأيتَ الشوارع مبللة (ولم ترَ المطر وهو ينزل ليلاً)، فلا تقل (Yomgʻir yogʻdi)، بل تقول بالصيغة الاستنتاجية المدهشة: Kechasi yomgʻir yogʻibdi! (يبدو / اتّضح أن المطر هطل ليلاً!).",
        "وتستعمل لاحقة (-ibman) مع المتكلم للتعجب من فعل لم ينتبه إليه الفاعل نفسه: Voy, sumkamni uyda unutibman! (يا إلهي، اتضح أنني نسيتُ حقيبتي في البيت!).",
      ],
      examples: [
        { target: "Bugun doʻkon yopiq ekan, ertaga kelishimizga toʻgʻri keladi.", ar: "اتّضح أن المتجر مغلق اليوم، سيضطرنا الأمر للمجيء غداً." },
        { target: "Ular allaqachon Toshkentga koʻchib ketishibdi.", ar: "بلغني (أو تبيّن لي) أنهم قد انتقلوا بالفعل للعيش في طشقند." },
      ],
      mistakes: [
        { wrong: "Men kecha soat 8 da uygʻonibman. (في تقرير يومي عادي واعٍ)", right: "Men kecha soat 8 da uygʻondim.", whyAr: "الاستعمال الطبيعي للحدث الواعي الذي تتذكره بوضوح هو الماضي الشهودي (-dim)؛ أما (-ibman) فللسهو أو الاكتشاف المفاجئ." },
      ],
      quiz: [
        {
          promptAr: "وصلتَ إلى المقهى فوجدتَ أن القهوة نفدت وأنت لم تعلم من قبل. أي صيغة تختار للمفاجأة؟",
          options: ["Qahva tugab qolibdi!", "Qahva tugadi.", "Qahva tugayapti.", "Qahva tugaydi."],
          answerIndex: 0,
          explanationAr: "اللاحقة (-ibdi) تعبّر بدقة عن استنتاج حقيقة أو اكتشافها مفاجأةً للتو.",
        },
      ],
    },
    {
      id: "uz-b2-voice-passive-causative",
      level: "B2",
      titleAr: "أبواب الفعل المشتقة: المبني للمجهول (-il/-in)، السببية (-tir/-dir)، والمشاركة (-ish)",
      titleTarget: "Feʼl nisbatlari (Majhul, Orttirma, Birgalik)",
      summaryAr: "توسيع معنى أي جذر أوزبكي بإضافة حروف صوتية مخصصة في وسط الفعل لتكوين السبب والتبادل والمجهول.",
      formulas: [
        { labelAr: "المبني للمجهول (Majhul)", pattern: "جذر + -il (بعد ساكن غير l) / -in (بعد l) / -l (بعد علة): yozilmoq (يُكتب) · oʻqilmoq · boshlanmoq" },
        { labelAr: "السببية (Orttirma)", pattern: "-tir / -dir / -t / -giz: yozdirmoq (يجعل فلاناً يكتب) · oʻqitmoq (يعلّم/يدرّس) · koʻrsatmoq (يُري)" },
        { labelAr: "المشاركة والتبادل (Birgalik)", pattern: "-ish / -sh: uchrashmoq (يلتقي بعضهم بعضاً) · yozishmoq (يتراسلان)" },
      ],
      explanationAr: [
        "انظر لقوة الإيجاز: كلمة (oʻqimoq = يقرأ/يدرس) تصبح بإضافة (-t-) واحدة (oʻqitmoq = يدرّس/يُقرئ غيره)، وبإضافة (-il-) تصبح (oʻqilmoq = يُقرأ)، بل ويمكن جمعها في كلمة واحدة: bu kitob oʻqitiladi (هذا الكتاب يُدرَّس!).",
        "انتبه: في المبني للمجهول مع ذكر الفاعل الفعلي في الجملة تستخدم الأداة (tomonidan = من قِبل): Qaror vazirlik tomonidan tasdiqlandi (تمت الموافقة على القرار من قِبل الوزارة).",
      ],
      examples: [
        { target: "Yangi qonun parlament tomonidan kecha qabul qilindi.", ar: "تم إقرار القانون الجديد أمس من قِبل البرلمان." },
        { target: "Biz har hafta internet orqali xat yozishamiz.", ar: "نحن نتراسل عبر الإنترنت كل أسبوع." },
      ],
      mistakes: [
        { wrong: "Xat doʻstim bilan yozildi. (بمعنى: كُتبت الرسالة من قِبل صديقي)", right: "Xat doʻstim tomonidan yozildi.", whyAr: "ذكر الفاعل الحقيقي في جملة المبني للمجهول يستعمل tomonidan، وليس bilan (بواسطة أداة)." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة السليمة للمبني للمجهول من الفعل olmoq (يأخذ — ينتهي بـ l!):",
          options: ["olinmoq", "olilmoq", "oldirmoq", "olishmoq"],
          answerIndex: 0,
          explanationAr: "الجذور المنتهية بـ l تأخذ في المبني للمجهول اللاحقة -in بدلاً من -il لتجنب ثقل (ll): olinmoq.",
        },
      ],
    },
    {
      id: "uz-b2-reported-speech-deb-ekanligi",
      level: "B2",
      titleAr: "الكلام المنقول الفعلي والمصدري بأداة Deb وبنية (-ganligini)",
      titleTarget: "Oʻzlashtirma gaplar ('deb' va -ganlik)",
      summaryAr: "النقل الحيّ للأفكار والوعود والأسباب عبر (deb — حرفياً: قائلاً) وعبر الجمل الاسمية المصدرية (-ganini / -ishini).",
      formulas: [
        { labelAr: "نقل القول أو الفكر أو الهدف", pattern: "الجملة المحكية + deb + aytdi / oʻyladi / vaʼda berdi" },
        { labelAr: "التحويل المصدري الرسمي (أنّ)", pattern: "جذر + -gan + ملكية + -ni + فعل الإدراك (Uning kelganini bildim = علمتُ أنه قد أتى)" },
        { labelAr: "نقل الطلب والأمر", pattern: "جذر + -ish + ملكية + -ni + soʻradi (U mendan yordam berishimni soʻradi = طلب مني أن أساعده)" },
      ],
      explanationAr: [
        "تحمل كلمة (deb) وهي حال من الفعل demoq (يقول) وزناً هائلاً في الأوزبكية؛ فهي ليست فقط للنقل (Ertaga kelaman, deb aytdi = قال: سآتي غداً)، بل وتُستعمل للتعليل الغائي: Sizni koʻray deb keldim (أتيتُ لكي أراك).",
        "وفي اللغة الرسمية والأخبار نفضّل الصيغة المصدرية الاسمية بـ (-gan + ملكية + ni): Prezident tashrif buyurganligini maʼlum qildi (أعلن أن الرئيس قد قام بزيارة).",
      ],
      examples: [
        { target: "U menga ertaga albatta qoʻngʻiroq qilaman deb vaʼda berdi.", ar: "وعدني قائلاً إنه سيتصل بي غداً بالتأكيد." },
        { target: "Oʻqituvchi talabalardan mashqni daftarlariga yozishlarini soʻradi.", ar: "طلب المعلم من الطلاب أن يكتبوا التمرين في دفاترهم." },
      ],
      mistakes: [
        { wrong: "U aytdiki men boraman...", right: "U ertaga borishini aytdi / U «ertaga boraman» deb aytdi.", whyAr: "الترتيب الأوزبكي الأصيل يضع القول المنقول قبل الفعل الناقل (aytdi) وليس بعده بـ -ki." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال الصحيح للمنقول المصدري (علمنا أنهم سافروا إلى طشقند — ketmoq):",
          promptTarget: "Biz ularning Toshkentga ___ eshitdik.",
          options: ["ketganliklarini (أو ketganini)", "ketgan deb", "ketibdilarini", "ketishlarini (للأمر المستقبلي)"],
          answerIndex: 0,
          explanationAr: "الإخبار عن حدث ماضٍ وقع بالفعل يستخدم الصفة الفعلية الماضية (-gan / -ganlik) مع ضمير الملكية وحالة -ni.",
        },
      ],
    },
    {
      id: "uz-b2-gerunds-converbs-ib-gach-guncha",
      level: "B2",
      titleAr: "الأحوال الفعلية الرابطة (Ravishdoshlar): -ib, -gach, -guncha, -masdan",
      titleTarget: "Ravishdoshlar (-ib, -gach, -guncha, -masdan)",
      summaryAr: "الربط الفائق السلاسة بين سلسلة أفعال متعاقبة أو مشروط نهايتها بوقت محدد، عبر لواحق مختصرة بدون أدوات ربط.",
      formulas: [
        { labelAr: "التتابع والاقتران (-ib / -b)", pattern: "Uygʻonib, yuvinib, choy ichib ishga ketdim (استيقظتُ فاغتسلتُ فشربتُ شاياً وذهبتُ للعمل!)" },
        { labelAr: "فور أن / بعد تمام (-gach / -kach / -qach)", pattern: "Dars tugagach, uyga qaytdik (فور انتهاء الدرس، عدنا للبيت)" },
        { labelAr: "حتى / إلى أن (-guncha)", pattern: "Men kelgunimcha shu yerda kuting (انتظر هنا ريثما آتي — لاحظ تغيّر الملكية قبل -cha!)" },
      ],
      explanationAr: [
        "بدلاً من ترديد (و... و...) بين خمسة أفعال في الماضي، تضع كل الأفعال الأولى بصيغة (-ib) وتصرف الفعل الأخير فقط، فيسري زمنُه وضمائرُه على الجميع تلقائياً!",
        "وعند النفي الحالى (بدون أن يفعل / قبل أن) تستخدم (-masdan) أو (-may): Xayrlashmasdan chiqib ketdi (خرج دون أن يودّع).",
      ],
      examples: [
        { target: "Ishdan qaytgach, biroz dam olib, keyin kitob oʻqidim.", ar: "بعدما عدتُ من العمل، ارتحتُ قليلاً ثم قرأتُ كتاباً." },
        { target: "Quyosh botguncha togʻ choʻqqisiga yetib olishimiz kerak.", ar: "يجب أن نصل إلى قمة الجبل قبل/ريثما تغرب الشمس." },
      ],
      mistakes: [
        { wrong: "Men keldim va oʻtirdim va gaplashdim. (أسلوب ركيك مترجم)", right: "Men kelib, oʻtirib gaplashdim.", whyAr: "العربية والإنجليزية تكرران (و/and)، أما الأوزبكية فتدمج سلسلة الأفعال المتعاقبة بـ (-ib)." },
      ],
      quiz: [
        {
          promptAr: "أي لاحقة تعني (بدون أن يسأل / دون أن يفعل كذا — soʻramoq = يسأل)؟",
          options: ["soʻramasdan (أو soʻramay)", "soʻragach", "soʻraguncha", "soʻrab"],
          answerIndex: 0,
          explanationAr: "اللاحقة (-masdan / -may) تفيد نفي وقوع الحال المصاحب للفعل.",
        },
      ],
    },
    {
      id: "uz-b2-edim-ekan-emish-past-copula",
      level: "B2",
      titleAr: "الأفعال الناقصة المساعدة (Toʻliqsiz feʼllar): Edi, Ekan, Emish مع سائر الأزمنة",
      titleTarget: "Toʻliqsiz feʼllar: edi, ekan, emish",
      summaryAr: "توليد الماضي التام المستمر والماضي الأسبق والنقل المشكوك فيه بتركيب edi / ekan / emish بعد أي زمن آخر.",
      formulas: [
        { labelAr: "الماضي المستمر الاعتيادي", pattern: "-ar / -r + edi (Har yili dengizga borar edik = كنا نذهب كل سنة إلى البحر)" },
        { labelAr: "الماضي الأسبق (Pluperfect)", pattern: "-gan + edi (Men kelganimda u ketgan edi = كان قد غادر بالفعل)" },
        { labelAr: "المسموع المتواتر (يُزعم أن)", pattern: "...emish (Qadim zamonda bir podsho boʻlgan emish = يُحكى أنه كان في قديم الزمان ملكٌ)" },
      ],
      explanationAr: [
        "تركيب (-ar edim) رائع للذكريات وعادات الطفولة في الماضي؛ ويمكن اختصاره بالمحكية إلى (-ardim): Yoshligimda koʻp sport bilan shugʻullanardim.",
        "بينما يحول (-gan edim) الحدث إلى زمن أسبق من الحدث الماضي المسرود (أو تجربة قديمة منقطعة)، وتضفي (emish) مسحة الأسطورة أو النقل غير الموثوق تماماً في القصص والصحافة.",
      ],
      examples: [
        { target: "Bolaligimda bu bogʻda soatlab oʻynar edik.", ar: "في طفولتي كنا نلعب في هذه الحديقة لساعات طوال." },
        { target: "Biz stansiyaga yetib borganimizda, poyezd allaqachon joʻnab ketgan edi.", ar: "عندما وصلنا إلى المحطة، كان القطار قد انطلق بالفعل." },
      ],
      mistakes: [
        { wrong: "Kecha men oʻqiyap edim.", right: "Kecha men oʻqiyotgan edim.", whyAr: "للتعبير عن (كنتُ أقرأ في لحظة ماضية) لا يلتقي edi مع -yap-، بل يستعمل الصفة الفعلية (-ayotgan edi)." },
      ],
      quiz: [
        {
          promptAr: "اختر التركيب الصحيح لـ (عندما اتصلتَ، كنتُ أتناول العشاء — yemoq = يأكل):",
          promptTarget: "Sen qoʻngʻiroq qilganingda, men ovqat ___ .",
          options: ["yeyotgan edim", "yeyap edim", "yedim edi", "yegan edim"],
          answerIndex: 0,
          explanationAr: "الماضي المستمر اللحظي يتكون من (-ayotgan / -yotgan) + edi المتصرفة.",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "uz-c1-complex-subordination-ki-chunki",
      level: "C1",
      titleAr: "الجمل التابعية التأثرية بالفارسية (-ki) مقابل الجمل التابعية التركية (-ganligi sababli)",
      titleTarget: "Ergash gaplar: bogʻlovchili (-ki) vs. bogʻlovchisiz sintaktik qoliplar",
      summaryAr: "إدراك التزاوج التاريخي بين البنية التركية الأصلية (تقديم الجملة التابعة بصيغة اسمية قبل الرئيسية) وأسلوب الربط بـ -ki / shundayki.",
      formulas: [
        { labelAr: "الأسلوب الإلصاقي الأصيل (فائق الرسمية)", pattern: "جملة السبب المصدَرَة بـ (-ganligi sababli / -ishi tufayli) + الجملة الرئيسية" },
        { labelAr: "الربط التأكيدي بـ -ki (النتيجة البالغة)", pattern: "Shunchalik + صفة + -ki, + جملة النتيجة (Shunchalik charchadimki, darrov uxlab qoldim)" },
      ],
      explanationAr: [
        "اللغة الأوزبكية الحديثة في الصحافة والأدب تتفنن في الصياغات المصدرية المركّبة لإيجاز جمل كاملة في مقطع تمهيدي واحد: Havo keskin sovib ketganligi bois, safar qoldirildi (نظراً لانخفاض الحرارة الحاد، أُجّلت الرحلة).",
        "بالمقابل، تمنح اللاحقة (-ki) الموروثة من التراث الفارسي-الجغتائي في وسط الجملة جرساً عاطفياً جميلاً للتعجب والنتيجة الحتمية: Shunday bir kitob oʻqidimki, hayotimga qarashim oʻzgardi.",
      ],
      examples: [
        { target: "Taqdimot shunchalik qiziqarli boʻldiki, tinglovchilar vaqt oʻtganini ham sezmadilar.", ar: "كان العرض التقديمي ممتعاً للغاية لدرجة أن المستمعين لم يشعروا حتى بمرور الوقت." },
        { target: "Loyiha muvaffaqiyatli yakunlanganligi munosabati bilan barcha xodimlar mukofotlandi.", ar: "بمناسبة اختتام المشروع بنجاح، كُوفئ جميع الموظفين." },
      ],
      mistakes: [
        { wrong: "Havo sovuq boʻlgani sababli uchun.", right: "Havo sovuq boʻlganligi sababli (أو boʻlgani uchun).", whyAr: "يستعمل اسم المصدر إما مع sababli/bois (المسبوق بـ -ligi) أو مع uchun، ولا تجتمع الأداتان معاً." },
      ],
      quiz: [
        {
          promptAr: "اختر العبارة الأكاديمية الأصيلة لمعنى (بفضل دعمكم للمشروع — qoʻllab-quvvatlamoq):",
          options: ["qoʻllab-quvvatlaganingiz tufayli", "qoʻllab-quvvatladingiz uchun", "qoʻllab-quvvatlab bois", "qoʻllab-quvvatlamoq tufayli"],
          answerIndex: 0,
          explanationAr: "تأخذ أداة التعليل الرسمية tufayli صيغة (-gan + لاحقة الملكية) قبلها.",
        },
      ],
    },
    {
      id: "uz-c1-double-causatives-aspect-nuances",
      level: "C1",
      titleAr: "الأفعال المساعدة الظلالية المتقدمة (-ib tashlamoq, -ib chiqmoq, -a boshlamoq) وتراكم السوابق",
      titleTarget: "Koʻmakchi feʼllarning nozik maʼno qatlamlari",
      summaryAr: "التمييز الدقيق لظلال الاكتمال الشامل والحسم والمباشرة عبر أكثر من 15 فعلاً مساعداً أوزبكياً.",
      formulas: [
        { labelAr: "البداية التدريجية", pattern: "-a / -y + boshlamoq (oʻqiy boshladi = بدأ يقرأ)" },
        { labelAr: "الاكتمال الشامل من الأول للآخر", pattern: "-ib chiqmoq (koʻrib chiqmoq = يراجع ويفحص بالكامل · oʻqib chiqmoq = يقرأ حتى النهاية)" },
        { labelAr: "الحسم والسرعة / أو العنف", pattern: "-ib tashlamoq (yozib tashladi = كتب بسرعة واندفاع) · -ib qoʻymoq (إنجاز احترازي)" },
      ],
      explanationAr: [
        "استبدال فعل بسيط مثل (koʻrmoq = يرى) بمركباته يغير دلالته تماماً في الفصحى: koʻrib chiqmoq (يدرس ويراجع ملفاً بتمعّن)، koʻrib qolmoq (يلمح مصادفة)، koʻra bilmoq (يحسن الرؤية والبصيرة).",
        "وكذلك التفرقة بين (-ib yubormoq = فعل مفاجئ انفعالي مثل yigʻlab yubordi = انفجر باكياً) و (-ib turmoq = استمرار مؤقت ريثما يقع أمر آخر مثل kutib turing).",
      ],
      examples: [
        { target: "Komissiya barcha hujjatlarni sinchiklab koʻrib chiqdi.", ar: "فحصت اللجنة جميع الوثائق وراجعتها بدقة متناهية." },
        { target: "Kutilmagan xabarni eshitib, u quvonchdan kulib yubordi.", ar: "عند سماع الخبر غير المتوقع، انفجر ضاحكاً من الفرح." },
      ],
      mistakes: [
        { wrong: "U yigʻlab boshladi.", right: "U yigʻlay boshladi / U yigʻlab yubordi.", whyAr: "الفعل المساعد boshlamoq (بدأ) يتطلب دائماً صيغة (-a/-y) لا (-ib)." },
      ],
      quiz: [
        {
          promptAr: "أي مركّب فعلي في الأوزبكية الرسمية يعني (مراجعة وفحص المقترح كاملاً بتمعّن)؟",
          options: ["koʻrib chiqmoq", "koʻrib yubormoq", "koʻra boshlamoq", "koʻrib ketmoq"],
          answerIndex: 0,
          explanationAr: "الفعل المساعد chiqmoq بعد -ib يفيد شمول الفحص أو القراءة من البداية إلى النهاية.",
        },
      ],
    },
    {
      id: "uz-c1-emphatic-clitics-chi-ku-axir-da",
      level: "C1",
      titleAr: "أدوات الخطاب والانفعال الملتصقة: -ku, -da, -chi, Axir, Nahotki",
      titleTarget: "Yuklamalar va modal soʻzlar (-ku, -da, -chi, axir)",
      summaryAr: "ضبط الإيقاع العاطفي والحجاجي للكلام: الاحتجاج بالبداهة (-ku / axir) والاستهجان المتعجب (nahotki).",
      formulas: [
        { labelAr: "التذكير البديهي (-ku)", pattern: "Men sizga aytdim-ku! (لقد أخبرتُكم بالفعل يا أخي!)" },
        { labelAr: "البديل الميسر / التأكيد اللطيف (-da)", pattern: "Albatta-da! (بالطبع وبكل تأكيد!) · Shunday qilamiz-da (حسناً نفعل هكذا إذاً)" },
        { labelAr: "الاستنكار الشديد", pattern: "Nahotki + فعل (+ -mi) (أمعقولٌ أن...؟! أيعقل؟!)" },
      ],
      explanationAr: [
        "تُلصق (-ku) و (-da) و (-chi) بواصلة (-) في الكتابة المعيارية في الأوزبكية اللاتينية!",
        "تضيف (-chi) معنى (ماذا عن...؟ / هلا فعلتَ...) في الحوار: Siz-chi? (وأنت، ما رأيك؟). أما (Axir) فتشبه (لكن يا أخي / ففي نهاية المطاف) لتبرير حجة منطقية.",
      ],
      examples: [
        { target: "Axir kecha kelishib olgan edik-ku, nega fikringizni oʻzgartirdingiz?", ar: "ولكننا اتفقنا بالأمس أصلاً (-ku)، فلماذا غيّرتم رأيكم؟" },
        { target: "Nahotki bu qadimiy qoʻlyozma shu paytgacha saqlanib qolgan boʻlsa?!", ar: "أيعقل أن هذه المخطوطة العتيقة قد بقيت محفوظةً حتى يومنا هذا؟!" },
      ],
      mistakes: [
        { wrong: "Men aytdimku / Siz chi?", right: "Men aytdim-ku / Siz-chi?", whyAr: "وفق قواعد الإملاء الأوزبكي المعتمد، تكتب اللواحق -ku, -chi, -da, -u/-yu بواصلة (chiziqcha)." },
      ],
      quiz: [
        {
          promptAr: "أي أداة تصاحب التعبير عن الدهشة والإنكار: (أيعقل أنه لم يصل بعد؟!)",
          options: ["Nahotki", "Chunki", "Garchi", "Balki"],
          answerIndex: 0,
          explanationAr: "تفتح أداة Nahotki السؤال التعجبي الاستنكاري.",
        },
      ],
    },
    {
      id: "uz-c1-izofa-arabic-persian-vs-turkic",
      level: "C1",
      titleAr: "التمييز الأسلوبي بين الإضافة التركية الأصيلة (-ning...-i) والإضافة الفارسية-العربية الموروثة (-i)",
      titleTarget: "Oʻzbekcha izofa va forscha-arabcha izofa birikmalari",
      summaryAr: "إدراك بنية المصطلحات الثقافية والأدبية الكلاسيكية ذات الجذور الفارسية والعربية (nuqtayi nazar، tarjimayi hol، dardi bedavo).",
      formulas: [
        { labelAr: "الإضافة الأوزبكية الحية", pattern: "الموصوف الأول مالك (-ning) + الثاني مملوك (-i/-si): adabiyot tarixi (تاريخ الأدب)" },
        { labelAr: "الإضافة التراثية الموروثة (المعكوسة!)", pattern: "الاسم الأول + -i/-yi + الاسم الثاني المضاف: nuqtayi nazar (وجهة نظر) · tarjimayi hol (سيرة ذاتية)" },
      ],
      explanationAr: [
        "مقارنة كاشفة: في التركيب الأوزبكي يأتي المضاف إليه أولاً ثم المضاف (Oʻzbekiston Respublikasi = جمهورية أوزبكستان)؛ أما في التعابير الفصيحة القديمة الموروثة من التراث الجغتائي-الفارسي فيتقدم المضاف مثل العربية وتدخل كسرة (-i / -yi) بينهما: ahli ilm (أهل العلم)، dardi dil (ألم القلب).",
        "لاحظ الإملاء المعتمد لعام 1995/2021: الكلمات المختومة بتاء مربوطة تاريخياً مثل nuqta و tarjima و dard تأخذ (yi) مدمجة أو (-i) بدون واصلة: nuqtayi nazar, tarjimayi hol, roʻyi rost.",
      ],
      examples: [
        { target: "Mening nuqtayi nazarimdan, bu asar adabiyot tarixida alohida oʻrin tutadi.", ar: "من وجهة نظري، يحتل هذا العمل مكانةً خاصة في تاريخ الأدب." },
        { target: "Har bir nomzod oʻz tarjimayi holini taqdim etishi shart.", ar: "يجب على كل مرشح تقديم سيرته الذاتية." },
      ],
      mistakes: [
        { wrong: "Nuqta-i nazar (بإملاء غير قياسي) أو خلط nazar nuqtasi.", right: "nuqtayi nazar", whyAr: "الاصطلاحات الفصيحة الموروثة تُحفظ بترتيبها وإملائها الموحد (nuqtayi nazar)." },
      ],
      quiz: [
        {
          promptAr: "أي عبارة تستعمل الإملاء الأوزبكي الرسمي المعاصر للمصطلح التراثي (سيرة ذاتية)؟",
          options: ["tarjimayi hol", "hol tarjima", "tarjima-i hol", "tarjimalar holi"],
          answerIndex: 0,
          explanationAr: "تُكتب الإضافة التراثية الموروثة للمنتهي بحرف علة متصلةً بـ -yi: tarjimayi hol.",
        },
      ],
    },
    {
      id: "uz-c1-academic-nominalizations-lik",
      level: "C1",
      titleAr: "بناء المصادر المجردة الرفيعة (-lik / -ganlik) وتوظيفها في الصحافة والقانون",
      titleTarget: "Mavhum otlar va sintaktik ixchamlik (-lik / -ganlik)",
      summaryAr: "إحكام الجمل الصحفية والإدارية عبر تحويل أية جملة خبرية إلى كتلة اسمية واحدة باللواحق (-lik / -ayotganlik).",
      formulas: [
        { labelAr: "تحويل الصفة لاسم مجرد", pattern: "yaxshi → yaxshilik (الخير) · mustaqil → mustaqillik (الاستقلال)" },
        { labelAr: "تحويل جملة فعلية لاسم فاعل/مضمون", pattern: "جذر + -gan + -lik + لاحقة ملكية (ishonchli ekanligi = كونه موثوقاً · kelmaganligi = عدم مجيئه)" },
      ],
      explanationAr: [
        "بواسطة إضافة (-lik) بعد (-gan) أو (-ayotgan) أو (ekan)، نتمكن من إدخال أي جملة فرعية تحت تأثير أي حرف معنى أو فعل دون الحاجة لـ (that/أنّ): Narxlarning oshayotganligi kuzatilmoqda (يُلاحَظ أن الأسعار آخذة في الارتفاع).",
        "لاحظ قاعدة الإملاء عند تلاقي الـ (l) المكررة: mustaqil + lik → mustaqillik (حرفان ll)، و qizil + lik → qizillik.",
      ],
      examples: [
        { target: "Muzokaralar samarali kechayotganligi tomonlar bayonotida taʼkidlandi.", ar: "أُكِّد في بيان الأطراف أن المفاوضات تجري بفاعلية." },
        { target: "Masʼuliyatlilik va halollik har bir mutaxassis uchun muhim fazilatdir.", ar: "إن تحمّل المسؤولية والنزاهة فضيلتان مهمتان لكل متخصص." },
      ],
      mistakes: [
        { wrong: "Narxlar oshmoqda ekanlik.", right: "Narxlar oshayotganligi.", whyAr: "اللاحقة -lik تلتصق بالصفات الفعلية (-gan / -ayotgan) أو كلمة (ekan) فقط لا بالأفعال المصرفة." },
      ],
      quiz: [
        {
          promptAr: "اختر التحويل الاسمي الرسمي الصحيح لعبارة (اتّضح أنه لا يعرف اللغة — bilmaydi):",
          promptTarget: "Uning tilni ___ maʼlum boʻldi.",
          options: ["bilmasligi (أو bilmaganligi)", "bilmaydi ekanlik", "bilmoqligi", "bilmayaptiligi"],
          answerIndex: 0,
          explanationAr: "لنفي الحالة الدائمة نستخدم الصفة الفعلية المنفية (-mas) + (-lik) + الملكية (-i): bilmasligi.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "uz-c2-high-literary-archaic-participles",
      level: "C2",
      titleAr: "الأساليب الأدبية والكلاسيكية الرفيعة: (-mish, -ajak, -gʻusi / -moqchi boʻlmoq)",
      titleTarget: "Badiiy va klassik uslub shakllari (-mish, -ajak, -moqda)",
      summaryAr: "تمييز الصيغ السردية والتراثية الرفيعة في الأدب الجغتائي والأوزبكي المعاصر والصحافة الرصينة.",
      formulas: [
        { labelAr: "الحاضر الإخباري الرفيع (-moqda)", pattern: "جذر + -moqda (+ ضمير): rivojlanmoqda (آخذٌ في التطور بنسق جاد)" },
        { labelAr: "المستقبل الحتمي البلاغي (-ajak / -yajak)", pattern: "boʻlajak (المنتظر/المقبل) · kelajak (المستقبل) · yaratilajak (الذي سيُبدَع)" },
        { labelAr: "السرد الأسطوري/التاريخي (-mish / -ar emish)", pattern: "emish / boʻlmish (المذكور/الذي كان)" },
      ],
      explanationAr: [
        "إذا كانت (-yap-) هي روح المحادثة اليومية، فإن (-moqda) هي نبرة الأخبار الجادة والتحليل الأكاديمي: Mamlakatimizda keng koʻlamli islohotlar amalga oshirilmoqda (تُنفَّذ في بلادنا إصلاحات واسعة النطاق). ولا تقتصر على الحاضر، بل تدل مع (edi) على ماضٍ كان يجري في تلك الحقبة التاريخية!",
        "تُستعمل (-ajak) في الخطابات الأدبية والاحتفالية لإبراز اليقين بالمستقبل أو الصفة المنتظرة: boʻlajak shifokorlar (أطباء المستقبل).",
      ],
      examples: [
        { target: "Yurtimizning porloq kelajagi yosh avlodning ilm-u maʼrifatiga bogʻliqdir.", ar: "إن المستقبل المشرق لوطننا مرتبطٌ بعلم الجيل الشاب ومعرفته." },
        { target: "Mazkur anjumanda dolzarb ekologik masalalar atroflicha muhokama qilinmoqda.", ar: "تُناقَش في هذا الملتقى قضايا بيئية مُلحّة بصورة شاملة." },
      ],
      mistakes: [
        { wrong: "استخدام صيغة المحكية السريعة -votti / -yapti داخل مرسوم رسمي أو مقال بحثي.", right: "استخدام -moqda / -ilmoqda في النصوص التحليلية والتقارير.", whyAr: "المستوى C2 يضبط التماسك الأسلوبي بين الحوار اليومي (yap/votti) والنثر الرفيع (-moqda)." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تنتمي إلى النثر الصحفي الأكاديمي الأرفع لوصف حدث جارٍ الآن؟",
          options: ["Xalqaro hamkorlik izchil kengaymoqda.", "Xalqaro hamkorlik kengayyapti.", "Xalqaro hamkorlik kengayibdi.", "Xalqaro hamkorlik kengayarmish."],
          answerIndex: 0,
          explanationAr: "اللاحقة (-moqda) هي علامة الفعل المضارع المستمر في الأسلوب الإعلامي والعلمي الرفيع.",
        },
      ],
    },
    {
      id: "uz-c2-concessive-counterfactual-garchi",
      level: "C2",
      titleAr: "البنية التنازلية المزدوجة بالشرط والتوكيد (Garchi...da / Boʻlsa-da / Qanchalik...masin)",
      titleTarget: "Murakkab toʻsiqsiz ergash gaplar (Garchi… -sa-da)",
      summaryAr: "إتقان التوازنات البلاغية العالية مثل (مهما حاولَ...) و (رغم أنّه كان...) بدون اللجوء للجمل المفككة.",
      formulas: [
        { labelAr: "التنازل الرصين بـ Garchi...-sa-da", pattern: "Garchi + جملة بـ -sa-da (أو -sa ham)، + النتيجة المناقضة" },
        { labelAr: "التعميم الشديد بالنفي البلاغي!", pattern: "Qanchalik + صفة + boʻlmasin (مهما يكن... — مع نفي -masin!) · Kim boʻlmasin (أياً كان)" },
      ],
      explanationAr: [
        "انتبه لهذه التركيبة العبقرية في اللغات التركية: صيغة الأمر/النهي الغائب (-masin) عند مجيئها مع كلمات الاستفهام (qancha, qayerda, nima, kim) تتحول من النفي إلى تعميم إيجابي مطلق! مثال: Qayerga bormasin, doʻstlar topadi (أينما ذهب، يجد أصدقاءً — حرفياً: لا يذهب إلى أي مكان إلا...).",
        "وتُعد (-sa-da) بواصلة بديلاً أرقى وأدبّاً وأوجز من (-sa ham) في المؤلفات الفكرية.",
      ],
      examples: [
        { target: "Garchi bu vazifa nihoyatda murakkab boʻlsa-da, uni sharaf bilan uddaladik.", ar: "على الرغم من أن هذه المهمة كانت بالغة التعقيد، فقد أنجزناها بشرف." },
        { target: "Sharoit qanchalik ogʻir boʻlmasin, u oʻz maqsadidan voz kechmadi.", ar: "مهما كانت الظروف قاسيةً، لم يتخلَّ عن هدفه." },
      ],
      mistakes: [
        { wrong: "Qanchalik qiyin boʻlsa, u taslim boʻlmadi. (تعبير مبتور غير مكتمل التنازل)", right: "Qanchalik qiyin boʻlmasin, u taslim boʻlmadi.", whyAr: "الربط التعميمي التنازلي مع (qanchalik) يتطلب إما (-masin) أو (-sa-da / -sa ham)." },
      ],
      quiz: [
        {
          promptAr: "ما المعنى البلاغي لعبارة (Nima demasin, haqiqat oʻzgarmaydi)?",
          options: ["مهما قيل / أياً ما قالَ، لن تتغير الحقيقة", "هو لم يقل شيئاً لأن الحقيقة واضحة", "ليته لا يقول الحقيقة", "متى سيقول الحقيقة؟"],
          answerIndex: 0,
          explanationAr: "أداة الاستفهام nima + النهي الغائب (-masin) يصنعان جملة شرطية تعميمية بمعنى (مهما فعل/قال).",
        },
      ],
    },
    {
      id: "uz-c2-paired-words-juft-sozlar",
      level: "C2",
      titleAr: "المركّبات المزدوجة والتكرارية (Juft va takroriy soʻzlar) وإيقاع البلاغة الأوزبكية",
      titleTarget: "Juft soʻzlar, takroriy soʻzlar va maqollar",
      summaryAr: "توليد المفاهيم الجمعية والمجردة من زوجين متقابلين أو مترادفين (ota-ona، baxt-saodat، asta-sekin) مع أحكام الإملاء بالواصلة أو بالربط (-u / -yu).",
      formulas: [
        { labelAr: "مزاوجة بالواصلة (تنتج مفهوماً أشمل)", pattern: "katta-kichik (الكبير والصغير = الجميع) · qozon-tovoq (أدوات المطبخ) · mehr-oqibat (المودة والوفاء)" },
        { labelAr: "الربط الإيقاعي القديم بـ (-u / -yu)", pattern: "kecha-yu kunduz (ليلاً ونهاراً) · ilm-u fan (العلم والمعرفة) · yer-u koʻk (الأرض والسماء)" },
        { labelAr: "التكرار التشديدي (أصوات وصفات)", pattern: "baland-baland (عالٍ جداً) · qip-qizil (شديد الحمرة) · oppoq (شديد البياض)" },
      ],
      explanationAr: [
        "البلاغة الأوزبكية تعشق المزاوجة الصوتية! فالزوج (kecha-yu kunduz) أو (yaxshi-yomon) يعطي إيقاعاً متوازناً ويختزل فئات كاملة دون تكرار الحالات الإعرابية: توضع اللاحقة الإعرابية مرة واحدة فقط على الشق الثاني: ota-onamga (لوالديّ).",
        "وفي الصفات تشتد الدرجة بتضعيف المقطع الأول مع إضافة ساكن (p, m, s) مثل: qora → qop-qora (حالك السواد)، toza → top-toza (شديد النظافة)، yangi → yap-yangi (جديد كلياً).",
      ],
      examples: [
        { target: "Ustozimiz kecha-yu kunduz tinimsiz mehnat qilib, yoshlarga ilm-u maʼrifat ulashmoqda.", ar: "يجدّ أستاذنا ليلاً ونهاراً دون كلل، ويبثّ العلم والمعرفة في الشباب." },
        { target: "Oppoq qor bilan qoplangan yap-yangi togʻ yoʻllari koʻzni quvontiradi.", ar: "طرق الجبال البكر المغطاة بالثلج الناصع البياض تسرّ الناظرين." },
      ],
      mistakes: [
        { wrong: "otamga-onamga (تكرار لاحقة الضمير والحالة على الكلمة الأولى في الزوج).", right: "ota-onamga", whyAr: "الاسمان المزدوجان (juft soʻz) يُعاملان ككلمة واحدة؛ فتُضاف اللواحق إلى نهايتهما فقط." },
      ],
      quiz: [
        {
          promptAr: "ما الصفة المبالغة التوكيدية القياسية لـ (toʻgʻri = مستقيم/صحيح، أو butun = كامل/صحيح)؟",
          options: ["toʻppa-toʻgʻri / butun-butun (أو butkul)", "juda toʻppa-toʻgʻri (حشو!)", "toʻgʻri-toʻgʻri (خفيف/جزئي)", "toʻgʻrilangan"],
          answerIndex: 0,
          explanationAr: "الوزن التوكيدي المضعّف (toʻppa-toʻgʻri) يفيد تمام الاستقامة والصحة ولا يسبقه juda.",
        },
      ],
    },
    {
      id: "uz-c2-lexical-register-arabic-persian-russian",
      level: "C2",
      titleAr: "توازن الطبقات المعجمية في النثر الأوزبكي (الموروث التركي vs. العربي-الفارسي vs. الدولي)",
      titleTarget: "Leksik qatlamlar va uslubiy sinonimiya",
      summaryAr: "الاختيار الدقيق بين المترادفات الثلاثية لنفس المعنى حسب المقام البلاغي (الألفة اليومية مقابل الوقار الفلسفي أو المصطلح التقني).",
      formulas: [
        { labelAr: "ثلاثيات متدرجة الأسلوب", pattern: "yurak (قلب حسي/تركي) ↔ qalb (فؤاد روحي) | til (لسان/لغة) ↔ lison (أدبي)" },
        { labelAr: "التوازن المزدوج", pattern: "yoʻl-yoʻriq (توجيه عملي) ↔ uslubiyat / metodologiya (أكاديمي)" },
      ],
      explanationAr: [
        "بسبب الثراء التاريخي لآسيا الوسطى، تزخر الأوزبكية بمترادفات تحمل فروقاً نفسية رفيعة: مثلاً (katta = كبير عام) مقابل (ulkan = هائل) و (buyuk = عظيم تاريخياً) و (azim = مهيب شعرياً). استخدام (katta shoir) يبدو طفولياً؛ الأصيل هو (buyuk shoir / ulugʻ mutafakkir).",
        "وكذلك التفرقة بين (yozuvchi = كاتب روائي عام) و (adib = أديب مرموق) و (muallif = مؤلف علمي/قانوني).",
      ],
      examples: [
        { target: "Alisher Navoiy — oʻzbek adabiyotining buyuk mutafakkiri va asoschisidir.", ar: "علي شير نوائي هو المفكر العظيم ومؤسس الأدب الأوزبكي." },
        { target: "Bemorning yuragi bir tekis urmoqda, ammo qalbi hamon bezovta.", ar: "قلبُ المريض العضلي (yuragi) ينبض بانتظام، لكن فؤاده (qalbi) ما زال قلقاً." },
      ],
      mistakes: [
        { wrong: "Katta mutafakkir va ulkan doʻstim (خلط الدلالات المجردة والمادية).", right: "Buyuk mutafakkir va qadrdon doʻstim.", whyAr: "buyuk للأشخاص العظماء والأثر التاريخي، بينما qadrdon للصداقة القريبة." },
      ],
      quiz: [
        {
          promptAr: "أي صفة تلائم الموصوف (mutafakkir = مفكر، أو alloma = عالم موسوعي)؟",
          options: ["buyuk / ulugʻ", "katta", "uzun", "semiz"],
          answerIndex: 0,
          explanationAr: "buyuk و ulugʻ هما الصفتان التقديريتان الرفيعتان للعظمة الفكرية والتاريخية.",
        },
      ],
    },
    {
      id: "uz-c2-syntax-inversion-rhetorical-focus",
      level: "C2",
      titleAr: "البؤرة البلاغية وقلب ترتيب الجملة في الشعر والخطابة (Inversiya va Mantiqiy urgʻu)",
      titleTarget: "Gap boʻlaklari tartibi, mantiqiy urgʻu va inversiya",
      summaryAr: "رغم ثبات قاعدة SOV نحوياً، يتحكم المتكلم المتمرس في بؤرة المعنى بتقديم العنصر الأهم قبل الفعل مباشرة، أو تأخيره بعده في الأدب!",
      formulas: [
        { labelAr: "موقع التوكيد المنطقي (البؤرة)", pattern: "العنصر الذي يسبق الفعل مباشرة هو محط النبر والتوكيد! (Kecha Toshkentga MEN bordim = أنا الذي ذهبتُ لا غيري)" },
        { labelAr: "التأخير البلاغي بعد الفعل (Inversiya)", pattern: "تأخير الفاعل أو الظرف بعد الفعل لإبراز الانفعال: Keldi bahor, uygʻondi tabiat! (أتى الربيعُ، استيقظتِ الطبيعة!)" },
      ],
      explanationAr: [
        "هذه قاعدة أساسية للذوق اللغوي: إذا سُئلتَ (متى وصلت؟) فأهم كلمة هي (أمس)، ولذا يجب وضع (kecha) قبل الفعل مباشرة: Men Toshkentdan KECHA keldim. وإذا سُئلتَ (من أين؟) ضع المكان قبل الفعل مباشرة: Men kecha TOSHKENTDAN keldim!",
        "في الشعر والأمثال والأسلوب الخطابي الحي، يكسر الأوزبكي صرامة نهاية الجملة بالفعل (inversiya) ليثير الشجن أو الفخر: Unutmaymiz sizni hech qachon! (لن ننساكم أبداً!).",
      ],
      examples: [
        { target: "Bu muhim qarorni kecha majlisda aynan direktoringiz qabul qildi.", ar: "في اجتماع الأمس اتّخذ هذا القرارَ المهم مديرُكم تحديداً. (بؤرة التركيز قبل الفعل)" },
        { target: "Boshlandi yangi kun, ochildi yangi imkoniyatlar eshigi!", ar: "بدأ يومٌ جديد، وفُتح بابُ الفرص الجديدة! (قلب خطابي مؤثر)" },
      ],
      mistakes: [
        { wrong: "إهمال موضع الإجابة الجديدة ووضعها في أول جملة طويلة معزولة عن الفعل في ردٍّ محدّد.", right: "تثبيت المعلومة الجديدة المحورية مباشرة قبل الفعل (Pre-verbal focus).", whyAr: "الخانة التي تسبق الفعل مباشرة في اللغات التركية هي موضع التركيز الإعلامي التلقائي." },
      ],
      quiz: [
        {
          promptAr: "إذا كان السؤال: (إلى أي مدينة سافر علي أمس؟)، أي جملة تبرز الإجابة (إلى بخارى) نحوياً بأفصح ترتيب؟",
          options: ["Ali kecha BUXOROGA ketdi.", "Buxoroga Ali kecha ketdi.", "Ketdi Ali kecha Buxoroga.", "Ali Buxoroga kecha ketdi."],
          answerIndex: 0,
          explanationAr: "وضع المعلومة الجديدة المطلوبة (Buxoroga) مباشرةً قبل الفعل ketdi يضع عليها البؤرة المنطقية.",
        },
      ],
    },
  ],
};
