import type { LanguageGrammarCurriculum } from "./types";

export const AZ_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "az",
  nameAr: "الأذربيجانية",
  nativeName: "Azərbaycan dili",
  flag: "🇦🇿",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الأذربيجانية الكامل من A1 إلى C2: نظام التوافق الصائتي الثنائي والرباعي (Ahəng qanunu) وتأثير الحرف ə الفريد، الحالات الإعرابية الست (İsmin halları)، الفارق الدقيق في تصريف المضارع الحقيقي (-ir/-ır) مقابل الاعتيادي (-ar/-ər) والماضي الشهودي/السماعي (-di vs. -miş)، البنى السببية والمجهولة، والجمل المركبة بـ -dik- و -ki.",
  rules: [
    // ==================== A1 ====================
    {
      id: "az-a1-vowel-harmony-ahang",
      level: "A1",
      titleAr: "قانون التوافق الصائتي (Ahəng qanunu) ودور الحرف ə الفريد",
      titleTarget: "Ahəng qanunu (2-li və 4-lü ahəng)",
      summaryAr: "انسجام الحروف الصوتية داخل الكلمة ولواحقها (الجمع -lar/-lər واللواحق الثنائية والرباعية)، دون جنس أو أدوات تعريف.",
      formulas: [
        { labelAr: "حروف التوافق الثقيلة (Qalın)", pattern: "a, ı, o, u ← لاحقة ثنائية (-a/-lar) · لاحقة رباعية (-ı/-u)" },
        { labelAr: "حروف التوافق الخفيفة (İncə)", pattern: "e, ə, i, ö, ü ← لاحقة ثنائية (-ə/-lər) · لاحقة رباعية (-i/-ü)" },
        { labelAr: "الحرف المميز (ə)", pattern: "صوت فتحة منفتحة واضحة (مثل كتاب = kitab → kitaba, لكن şəhər → şəhərə / şəhərlər)" },
      ],
      explanationAr: [
        "تشبه الأذربيجانية التركية في أن اللواحق تتبع آخر حرف علة في الجذر، ولكن في الأذربيجانية يُقابل الحرف (e) التركي الحرف المفتوح (ə) في كل اللواحق الثنائية! فالجمع هو (-lar / -lər)، ولاحقة المكان هي (-da / -də)، وحرف الاتجاه (-a / -ə)!",
        "تذكر انقسام الحروف التسعة: 4 ثقيلة (a, ı, o, u) و 5 خفيفة (e, ə, i, ö, ü). أما اللواحق الرباعية فتختار بين (ı, i, u, ü) تبعاً لتدوير الشفتين.",
      ],
      table: {
        titleAr: "دليل اختيار اللاحقة الرباعية والثنائية",
        headers: ["آخر حرف علة في الجذر", "ثنائية (مثل الجمع)", "رباعية (مثل المفعول المعرف)"],
        rows: [
          ["a / ı", "-lar / -da / -a", "-ı / -nı (kitab → kitabı)"],
          ["e / ə / i", "-lər / -də / -ə", "-i / -ni (ev → evi · şəhər → şəhəri)"],
          ["o / u", "-lar / -da / -a", "-u / -nu (yol → yolu)"],
          ["ö / ü", "-lər / -də / -ə", "-ü / -nü (göz → gözü)"],
        ],
      },
      examples: [
        { target: "Bu böyük şəhərlərdə yeni məktəblər və parklar var.", ar: "في هذه المدن الكبيرة توجد مدارسُ جديدةٌ وحدائق." },
        { target: "Gözəl günlər bizi gözləyir.", ar: "أيامٌ جميلةٌ بانتظارنا." },
      ],
      mistakes: [
        { wrong: "evlar / şəhərda", right: "evlər / şəhərdə", whyAr: "كلا الجذرين يحويان حروفاً خفيفة (e, ə)، لذا تأخذان (-lər و -də) بالانسجام." },
      ],
      quiz: [
        {
          promptAr: "اختر صيغة الجمع السليمة لكلمة (dəftər = دفتر) و (gün = يوم):",
          options: ["dəftərlər / günlər", "dəftərlar / günlar", "dəftərlər / günlar", "dəftərelər / günelər"],
          answerIndex: 0,
          explanationAr: "كل من ə و ü من الحروف الخفيفة (incə)، لذا يأخذان اللاحقة -lər.",
        },
      ],
    },
    {
      id: "az-a1-pronouns-copula",
      level: "A1",
      titleAr: "الضمائر الشخصية وإسناد الجملة الاسمية (-am/-əm) والنفي بـ Deyil",
      titleTarget: "Şəxs əvəzlikləri və xəbərlik şəkilçiləri",
      summaryAr: "إلصاق الضمير بنهاية الاسم أو الصفة في الحاضر، مع الحرف المميز للمتكلم (Mən) وللغائب (O) والنفي بـ deyil.",
      formulas: [
        { labelAr: "الضمائر الستة", pattern: "Mən · Sən · O · Biz · Siz · Onlar (تذكر: O تعبر عن هو وهي معاً!)" },
        { labelAr: "اللواحق الإسنادية", pattern: "-am/-əm (أنا) · -san/-sən (أنت) · -dır/-dir/-dur/-dür (هو) · -ıq/-ik/-uq/-ük (نحن) · -sınız/-siniz... · -dırlar" },
        { labelAr: "النفي", pattern: "اسم/صفة + deyil + لاحقة ضمير (Mən həkim deyiləm = أنا لستُ طبيباً)" },
      ],
      explanationAr: [
        "انتبه للفارق الجميل عن التركية: لاحقة المتكلم المفرد في الأذربيجانية تبدأ بفتحة ثنائية (-am / -əm) دائماً لا بكسرة رباعية (-im)! مثال: Mən tələbəyəm (أنا طالب — مع حرف الوقاية y) و Mən müəlliməm (أنا معلم).",
        "بينما لاحقة الجمع المتكلم (نحن = Biz) تأخذ صائتاً رباعياً (-ıq/-ik/-uq/-ük): Biz tələbəyik (نحن طلاب)، Biz azərbaycanlıyıq!",
      ],
      examples: [
        { target: "Mən Bakıdanam, bəs siz haralısınız?", ar: "أنا من باكو، وأما حضرتكم فمن أين أنتم؟" },
        { target: "Bu otaq soyuq deyil, əksinə çox istidir.", ar: "هذه الغرفة ليست باردة، بل على العكس دافئة جداً." },
      ],
      mistakes: [
        { wrong: "Mən tələbəyim / Mən deyiləm həkim.", right: "Mən tələbəyəm / Mən həkim deyiləm.", whyAr: "المتكلم المفرد يأخذ (-am/-əm) وليس -im، وتأتي كلمة النفي deyil بعد الخبر." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال الصحيح لـ (نحن أصدقاء — dost، خالي من آخر علة مدورة):",
          promptTarget: "Biz ___ .",
          options: ["dostuq", "dostam", "dostıq", "dostik"],
          answerIndex: 0,
          explanationAr: "آخر حرف علة في dost هو (o) الثقيل المدور، لذا تأخذ لاحقة نحن الرباعية الشكل (-uq): dostuq.",
        },
      ],
    },
    {
      id: "az-a1-present-tense-ir",
      level: "A1",
      titleAr: "الزمن الحاضر (-ir / -ır / -ur / -ür) وبساطته المطلقة بدون -yor!",
      titleTarget: "İndiki zaman (-ır, -ir, -ur, -ür)",
      summaryAr: "تصريف المضارع الأذربيجاني أسهل من التركية! مجرد حرف علة رباعي + r ثم لاحقة الشخص بدون مقطع -yo-!",
      formulas: [
        { labelAr: "بعد ساكن", pattern: "جذر + -ır/-ir/-ur/-ür + (-am/-əm, -san/-sən, Ø, -ıq/-ik..., -sınız..., -lar)" },
        { labelAr: "بعد حرف علة", pattern: "تلتصق -y- ويسقط أحد الحرفين أو يندمج: oxu- + y + ur → oxuyur (يقرأ) · işlə- + y + ir → işləyir" },
        { labelAr: "النفي الساحر!", pattern: "تسقط صائتة النفي (-ma/-mə) فتبقى -m- فقط قبل -ir! (yaz-m-ır-am = لا أكتب · oxu-m-ur-am = لا أقرأ)" },
      ],
      explanationAr: [
        "شاهد مدى رقة النفي الأذربيجاني: الفعل gəlmək (يأتي) يصبح في الحاضر gəlirəm (آتي). عند النفي نضع (-m-) مباشرة قبل (-ir-) فيصير gəlmirəm (لا آتي)! وبالمثل: bilmirəm (لا أعرف)، istəmirəm (لا أريد).",
        "ثلاثة أفعال أحادية المقطع تنتهي بـ t وتنقلب فيها t إلى d بين الصوائت: getmək → gedirəm (أذهب)، etmək → edirəm (أفعل)، و güdmək.",
      ],
      examples: [
        { target: "Mən hər gün Azərbaycan dilini öyrənirəm.", ar: "أتعلم اللغة الأذربيجانية كل يوم." },
        { target: "O, indi ofisdə işləyir, amma axşam evə gedir.", ar: "هو يعمل الآن في المكتب، لكنه في المساء يذهب إلى البيت." },
      ],
      mistakes: [
        { wrong: "Mən getmək istəməyirəm / gediyirəm.", right: "Mən getmək istəmirəm / gedirəm.", whyAr: "علامة النفي في الحاضر تختصر (-mə + i-) إلى (-mi-)، وتتحول t إلى d في gedirəm." },
      ],
      quiz: [
        {
          promptAr: "اختر النفي الصحيح في الحاضر للفعل (olmaq = يكون/يحدث) مع الضمير (O = هو):",
          options: ["olmur", "olmayır", "olmaır", "olmor"],
          answerIndex: 0,
          explanationAr: "يسقط الصائت في (-ma-) وتدخل (-m-) قبل علامة الحاضر (-ur) الملائمة لـ o: olmur.",
        },
      ],
    },
    {
      id: "az-a1-questions-mi-interrogatives",
      level: "A1",
      titleAr: "الاستفهام الملتصق بـ (-mı / -mi / -mu / -mü) وأدوات السؤال",
      titleTarget: "Sual ədatı (-mı, -mi, -mu, -mü) və sual əvəzlikləri",
      summaryAr: "إلصاق لاحقة الاستفهام المتوافقة صوتياً بآخر الفعل أو الكلمة بدون مسافة، وعبارات السؤال اليومية.",
      formulas: [
        { labelAr: "القاعدة الإملائية", pattern: "ملتصقة تماماً بدون مسافة! (Gəlirsinizmi? = هل أنتم قادمون؟ · Bu kitabdır mı ❌ → Bu kitabdırmı? ✅)" },
        { labelAr: "الاستفهام مع الخبر الاسمي", pattern: "تقع (-mı/-mi) غالباً في النهاية أو قبل لاحقة الشخص حسب النبرة: Siz həkimsinizmi? (أشهر) / Sən yorğunsanmı?" },
      ],
      explanationAr: [
        "انتبه: عكس اللغة التركية التي تكتب (mi) منفصلة تماماً بمسافة، تكتب الأذربيجانية أداة الاستفهام (-mı, -mi, -mu, -mü) ملتصقة بالكلمة في آخرها، وبعدها مباشرة علامة الاستفهام (؟).",
        "وفي الجمل المحتوية على أدوات سؤال مثل (Kim = من؟, Nə = ماذا؟, Harada = أين؟, Necə = كيف؟, Nə vaxt = متى؟)، نكتفي بالأداة ولا نضيف (-mı) مطلقاً.",
      ],
      examples: [
        { target: "Siz bu gün axşam evdəsinizmi?", ar: "هل حضرتكم في المنزل مساء اليوم؟" },
        { target: "Bağışlayın, metro stansiyası harada yerləşir?", ar: "عفواً، أين تقع محطة المترو؟" },
      ],
      mistakes: [
        { wrong: "Siz Azərbaycan dilini bilirsiniz mi? (بمسافة)", right: "Siz Azərbaycan dilini bilirsinizmi?", whyAr: "اللاحقة الاستفهامية في الإملاء الأذربيجاني المعاصر تكتب متصلة دائماً." },
      ],
      quiz: [
        {
          promptAr: "اختر الإملاء السليم لسؤال (هل هذا قهوة تركية؟ — qəhvə = قهوة):",
          options: ["Bu türk qəhvəsidirmi?", "Bu türk qəhvəsi dir mi?", "Bu türk qəhvəsimi?", "Bu türk qəhvəsidir mu?"],
          answerIndex: 0,
          explanationAr: "تأخذ اللاحقة -mi التوافق الرباعي بعد الحرف (-i-) في -dir، وتلتصق بالخبر مباشرة.",
        },
      ],
    },
    {
      id: "az-a1-var-yox-location",
      level: "A1",
      titleAr: "المكان (-da/-də, -a/-ə, -dan/-dən) والوجود والملكية بـ Var و Yox",
      titleTarget: "Məkan halları və 'var / yox'",
      summaryAr: "الانتقال والسكون في المكان، وتكوين جملة الامتلاك (عندي / ليس عندي) بإضافة المالك (-ım/-im).",
      formulas: [
        { labelAr: "الوجود والمكان", pattern: "Məktəbdə yeni kitabxana var (في المدرسة توجد مكتبة جديدة) · Yoxdur (لا يوجد)" },
        { labelAr: "الملكية القياسية", pattern: "(Mənim) kitabım var (لديّ كتاب) · (Sənin) vaxtın yoxdur (ليس لديك وقت)" },
      ],
      explanationAr: [
        "إذا انتهت الكلمة بحرف علة وتريد إضافة حرف الاتجاه (-a/-ə) أو المفعول به (-ı/-i)، نُدخل حرف الوقاية (y) في الأذربيجانية لا (s): Bakı + y + a → Bakıya (إلى باكو)، masa + y + a → masaya (إلى الطاولة)!",
        "تختلف طريقة التعبير عن الملكية عن الأوزبكية قليلاً وتطابق التركية: تُبنى بضمير المالك (-im) + المملوك + لاحقة الملكية + var/yox. مثال: Mənim iki qardaşım var.",
      ],
      examples: [
        { target: "Sabah mən Gəncədən Bakıya qatarla gedəcəyəm.", ar: "غداً سأذهب من كنجة إلى باكو بالقطار." },
        { target: "Təəssüf ki, hazırda mənim boş vaxtım yoxdur.", ar: "للأسف، ليس لديّ وقت فراغ في الوقت الحالي." },
      ],
      mistakes: [
        { wrong: "Məndə kitab var. (مقبول للموقع المادي المؤقت أي الكتاب معي في جيبي الآن، لا للملكية العامة!)", right: "Mənim kitabım var.", whyAr: "في الأذربيجانية المعيارية، المالك يأخذ حالة المضاف إليه (Mənim... -ım var) للتعبير عن الامتلاك، أما Məndə فتعني (في حوزتي/لديّ الآن)." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال الصحيح لـ (سأدخل إلى الحجرة — otaq → لاحظ تبدّل q إلى ğ بين الصوائت!):",
          promptTarget: "Mən ___ daxil oluram.",
          options: ["otağa", "otaqa", "otaka", "otaqya"],
          answerIndex: 0,
          explanationAr: "يتليّن القاف الممدود (q → ğ) والكاف (k → y) في نهاية الجذر عند لحوق حرف علة مثل (-a/-ə): otağa.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "az-a2-six-cases-consonant-softening",
      level: "A2",
      titleAr: "الحالات الإعرابية الست وتليين الصوامت (q → ğ, k → y) في الأذربيجانية",
      titleTarget: "İsmin halları və samit əvəzlənməsi (q/ğ, k/y)",
      summaryAr: "تصريف الأسماء في الحالات الست وحماية الإملاء بتحول (k → y) و (q → ğ) لا كالتركية.",
      formulas: [
        { labelAr: "حالة المضاف إليه (Yiyəlik)", pattern: "-(n)ın / -(n)in / -(n)un / -(n)ün (qapının = للباب · dostun = للصديق)" },
        { labelAr: "حالة المفعول به المعرف (Təsirlik)", pattern: "-(n)ı / -(n)i / -(n)u / -(n)ü (Mən bu filmi gördüm = شاهدتُ هذا الفيلم)" },
        { labelAr: "تليين k → y و q → ğ", pattern: "çörək (خبز) → çörəyi (مفعول) / çörəyə (إلى) · uşaq (طفل) → uşağı (الطفلَ)" },
      ],
      explanationAr: [
        "هذه لؤلؤة النطق الأذربيجاني: الكلمات التي تنتهي بـ (k) خفيف مثل çörək و ürək و bilik يتحول فيها حرف k عند إضافة صائت إلى (y) خفيفة لا (ğ): ürəyim (قلبي)، çörəyi (الخبزَ). بينما الكلمات الثقيلة المختومة بـ (q) مثل otaq و uşaq و qonaq يتحول فيها إلى (ğ): qonağı (الضيفَ)!",
        "لاحظ أن أذربيجان لا تستخدم تشديد الصوامت الثقيلة في المكان والمصدر كما في التركية (-ta/-tan)؛ في الأذربيجانية تكون اللاحقة دائماً (-da/-də) و (-dan/-dən) حتى بعد (t, k, p, s)! مثال: Bakıda، məktəbdə، dostdan (لا məktəbtə أبداً!).",
      ],
      table: {
        titleAr: "الحالات الست لكلمة şəhər (مدينة) و qonaq (ضيف)",
        headers: ["الحالة", "الوظيفة", "şəhər (خفيف)", "qonaq (ثقيل + talyin)"],
        rows: [
          ["Adlıq (الرفع)", "مبتدأ / نكرة", "şəhər", "qonaq"],
          ["Yiyəlik (المضاف)", "المالك (-ın/-in)", "şəhərin", "qonağın"],
          ["Yönlük (إلى/لـ)", "الوجهة (-a/-ə)", "şəhərə", "qonağa"],
          ["Təsirlik (المفعول)", "مفعول محدد (-ı/-i)", "şəhəri", "qonağı"],
          ["Yerlik (في)", "المكان (-da/-də)", "şəhərdə", "qonaqda"],
          ["Çıxışlıq (من)", "المصدر (-dan/-dən)", "şəhərdən", "qonaqdan"],
        ],
      },
      examples: [
        { target: "Uşaqlar həyətdə oynayır, qonaqlar isə otaqda çay içirlər.", ar: "الأطفال يلعبون في الفناء، أما الضيوف فيشربون الشاي في الغرفة." },
        { target: "Bu çörəyi təzə açılmış mağazadan aldım.", ar: "اشتريتُ هذا الخبز من المتجر المفتتح حديثاً." },
      ],
      mistakes: [
        { wrong: "məktəbtə / çörəği / uşaktan", right: "məktəbdə / çörəyi / uşaqdan", whyAr: "اللاحقتان -da/-dan لا تنقلبان إلى t أبداً في الإملاء الأذربيجاني، وحرف k يتلين إلى y." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف الصحيح لكلمة (köynək = قميص) في حالة المفعول المعرف (أريد هذا القميص):",
          promptTarget: "Bu ___ almaq istəyirəm.",
          options: ["köynəyi", "köynəki", "köynəği", "köynəgi"],
          answerIndex: 0,
          explanationAr: "الحرف k في آخر الكلمات متعددة المقاطع يتليّن إلى y عند إضافة صائت (-i): köynəyi.",
        },
      ],
    },
    {
      id: "az-a2-past-tenses-di-mis",
      level: "A2",
      titleAr: "الماضي الشهودي القاطع (-dı/-di) مقابل الماضي غير الشهودي (-mış/-ıb)",
      titleTarget: "Şühudi keçmiş (-dı) vs. Nəqli keçmiş (-mış / -ıb)",
      summaryAr: "الفرق بين حدث عاينتَه (-dim) وحدث سمعتَه أو أدركتَ نتيجته (-mişəm / -ıbsan)!",
      formulas: [
        { labelAr: "الماضي الشهودي", pattern: "جذر + -dı/-di/-du/-dü + (-m, -n, Ø, -q/-k, -nız/-niz, -lar): yazdım, yazdın, yazdı, yazdıq" },
        { labelAr: "الماضي النقلي / السماعي", pattern: "جذر + -mış/-miş/-muş/-müş + لاحقة (Mən gəlmişəm) أو (-ıb/-ib/-ub/-üb في السرد للغائب والمخاطب: O gəlib!)" },
      ],
      explanationAr: [
        "نقطة مضيئة في الأذربيجانية: في الماضي النقلي للغائب والمخاطب، تستعمل الأذربيجانية الحية والفصيحة كثيراً اللاحقة (-ıb/-ib/-ub/-üb): O artıq evə gedib (لقد ذهب إلى البيت بالفعل — دون أن يكون المتكلم شاهداً على لحظة خروجه)، Sən çox dəyişibsən! (لقد تغيرتَ كثيراً!).",
        "أما مع المتكلم المفرد (أنا) والجمع (نحن)، فتُستخدم (-mış/-miş) دائماً لا (-ıb): Mən bu filmi görmüşəm (سبق أن شاهدتُ هذا الفيلم).",
      ],
      examples: [
        { target: "Dünən dostumla görüşdük və kinoya getdik.", ar: "أمس التقيتُ بصديقي وذهبنا إلى السينما. (حدث شهودي عشته بنفسي)" },
        { target: "Köhnə şəhər xeyli gözəlləşib, çoxlu yeni binalar tikilibdir.", ar: "ازدادتِ المدينة القديمة جمالاً كثيراً، وقد بُنيت مبانٍ جديدة عديدة." },
      ],
      mistakes: [
        { wrong: "Mən bu kitabı oxuyubam.", right: "Mən bu kitabı oxumuşam.", whyAr: "الصيغة (-ıb/-ib) تُستخدم للمخاطب والغائب فقط (Sən, O, Siz, Onlar) لا للمتكلم (Mən, Biz)." },
      ],
      quiz: [
        {
          promptAr: "أي جملة أذربيجانية سليمة وتصف خبراً قرأتَه في الجريدة عن فوز الفريق؟",
          options: ["Komandamız qalib gəlib.", "Komandamız qalib gəlirəm.", "Komandamız qalib gəlibəm.", "Komandamız qalib gəlmişəm."],
          answerIndex: 0,
          explanationAr: "للغائب في الماضي غير المشهود تستعمل اللاحقة (-ıb/-ib) بسلاسة: gəlib (أو gəlmişdir).",
        },
      ],
    },
    {
      id: "az-a2-future-definite-vs-indefinite",
      level: "A2",
      titleAr: "صيغتا المستقبل في الأذربيجانية: الحتمي (-acaq/-əcək) والاحتمالي/الاعتيادي (-ar/-ər)",
      titleTarget: "Qəti gələcək (-acaq) vs. Qeyri-qəti gələcək (-ar)",
      summaryAr: "التمييز بين التخطيط المؤكد والعزم القاطع (-acağam) وبين التوقع أو الوعد العام أو الاحتمال (-aram).",
      formulas: [
        { labelAr: "المستقبل القاطع (المؤكد)", pattern: "جذر + -(y)acaq / -(y)əcək + لاحقة ضمير (تليين q→ğ و k→y: gələcəyəm = سآتي حتماً · baxacağam)" },
        { labelAr: "المستقبل غير القاطع (الاحتمالي)", pattern: "جذر + -(y)ar / -(y)ər (أو -ır للرباعي) + لاحقة (نفيه الفريد: -maram / -məz!)" },
      ],
      explanationAr: [
        "شاهد كيف يتلين آخر المستقبل القاطع مع أنا ونحن: yazacaq + am → yazacağam (سأكتب بالتأكيد)، görəcək + ik → görəcəyik (سنرى بالتأكيد).",
        "أما المستقبل الاحتمالي (-ar/-ər) فهو أسلوب التطمين والوعود والاحتمال (Bəlkə sabah gedərik = ربما نذهب غداً)، وحالته المنفية فريدة جداً حيث تتحول الـ r إلى z في الغائب: O gəlməz (لن يأتي أبداً / مستحيل أن يأتي)، و Mən demərəm (لن أقول).",
      ],
      examples: [
        { target: "Sabah saat doqquzda iclas başlayacaq və biz yeni layihəni müzakirə edəcəyik.", ar: "غداً في التاسعة تماماً سيبدأ الاجتماع وسنناقش المشروع الجديد. (موعد مؤكد)" },
        { target: "Narahat olmayın, hər şey yaxşı olar!", ar: "لا تقلقوا، سيكون كل شيء على ما يرام بإذن الله! (تفاؤل احتمالي)" },
      ],
      mistakes: [
        { wrong: "O heç vaxt getməyər. (نفي خاطئ للمستقبل الاحتمالي)", right: "O heç vaxt getməz.", whyAr: "نفي المستقبل غير القاطع في الغائب المفرد يستخدم دائماً (-maz / -məz)." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة السليمة للمستقبل القاطع من الفعل (oxumaq = يقرأ/يدرس) مع الضمير (Mən = أنا):",
          options: ["oxuyacağam", "oxuyacam (مقبولة محكية لا إملاءً معيارياً)", "oxumaqacağam", "oxuyəcəyəm"],
          answerIndex: 0,
          explanationAr: "الإملاء الفصيح للمتكلم المفرد يحافظ على ğ الممدودة من q في (-acaq): oxuyacağam.",
        },
      ],
    },
    {
      id: "az-a2-izofa-possessive-chains",
      level: "A2",
      titleAr: "سلاسل الإضافة والملكية (Təyini söz birləşmələri): شهر باكو وكتاب الأستاذ",
      titleTarget: "İsmin mənsubiyyət şəkilçiləri və təyini söz birləşmələri",
      summaryAr: "التفريق بين الإضافة العامة غير المحددة (نوع من: Bakı şəhəri) والإضافة المعرفة المحددة (müəllimin kitabı).",
      formulas: [
        { labelAr: "الإضافة غير المعرفة (النوع 2: صلة نوعية)", pattern: "اسم 1 (بدون -ın) + اسم 2 + -(s)ı/-(s)i: Azərbaycan dili (اللغة الأذربيجانية) · çay stəkanı" },
        { labelAr: "الإضافة المحددة المملوكة (النوع 3)", pattern: "اسم 1 + -(n)ın/-(n)in + اسم 2 + -(s)ı/-(s)i: müəllimin kitabı (كتابُ المعلم)" },
      ],
      explanationAr: [
        "ننتبه لحرف الحماية الفاصل في حالة المفعول به أو الموقع بعد لاحقة الملكية للغائب (-ı / -sı): دائماً يدخل الحرف (n) الواقي! مثال: Bakı şəhərində (في مدينة باكو — şəhər + i + n + də)، قارنها مع Bakıda (بدون n).",
        "يسمح التركيب الثلاثي ببناء سلاسل مدهشة: Mənim dostumun atasının evi (بيتُ والدِ صديقي!).",
      ],
      examples: [
        { target: "Azərbaycan Dövlət Universitetinin kitabxanası şəhərin mərkəzindədir.", ar: "تقع مكتبةُ جامعة أذربيجان الحكومية في وسط المدينة." },
        { target: "Mən dostumun maşınını qarajda gördüm.", ar: "رأيتُ سيارةَ صديقي في المرآب." },
      ],
      mistakes: [
        { wrong: "Şəhərin mərkəzidə / Azərbaycanın dil.", right: "Şəhərin mərkəzində / Azərbaycan dili.", whyAr: "لاحقة الغائب (-i) تأخذ حرف الوقاية (-n-) قبل -də، واللغات والجنسيات تأتي بنوع الإضافة الثاني بدون (-ın)." },
      ],
      quiz: [
        {
          promptAr: "اختر الإضافة السليمة لمعنى (في غرفة أخي — qardaşım + otaq + في):",
          promptTarget: "qardaşımın ___",
          options: ["otağında", "otaqında", "otaqında? → otaqda", "otağıda"],
          answerIndex: 0,
          explanationAr: "يتلين q إلى ğ مع الملكية (otağı)، ثم يدخل حرف الحماية (-n-) قبل حرف الموقع (-da): otağında.",
        },
      ],
    },
    {
      id: "az-a2-imperative-optative-moods",
      level: "A2",
      titleAr: "أسلوب الأمر (Əmr şəkli) والتمني والرجاء (-aq/-ək و -malı/-məli)",
      titleTarget: "Əmr, arzu və vacib şəkilləri",
      summaryAr: "تصريف الأمر لجميع الأشخاص (من المبادرة الفردية إلى الطلب المهذب) وصيغة الوجوب (-malı/-məli).",
      formulas: [
        { labelAr: "الأمر والاقتراح", pattern: "مخاطب: Gəl! / Gəlin! (من فضلكم) · متكلم مفرد: Gəlim (دعني آتِ) · متكلم جمع: Gələk! (هيا نأتِ!) · غائب: Gəlsin! (ليأتِ)" },
        { labelAr: "الوجوب واللزوم (Must)", pattern: "جذر + -malı / -məli + لاحقة ضمير (Mən getməliyəm = يجب أن أذهب)" },
      ],
      explanationAr: [
        "الأذربيجانية توفر صيغة أمر/تشجيع للمتكلم المفرد والجمع في كلمة واحدة مباشرة دون فعل مساعد! فقولك (Başlayaq!) يعني (هيا نبدأ!)، و (Mən açım?) يعني (هل أفتحُ أنا؟).",
        "وفي صيغة التهذيب للأمر (أنتم/حضرتك)، تكتفي بإضافة -(y)ın / -(y)in / -(y)un / -(y)ün (أو بالجمع الكامل -ınız للتوقير الأقصى): Zəhmət olmasa, oturun! (تفضلوا بالجلوس، من فضلكم!).",
      ],
      examples: [
        { target: "Zəhmət olmasa, qapını bağlayın, içəri soyuqdur.", ar: "من فضلكم، أغلقوا الباب، الداخل بارد." },
        { target: "Biz bu layihəni cümə gününə qədər bitirməliyik.", ar: "يجب علينا أن ننهي هذا المشروع بحلول يوم الجمعة." },
      ],
      mistakes: [
        { wrong: "Gəl biz gedirik! (خلط خبر مع دعوة)", right: "Gəl gedək! / Gəlin gedək!", whyAr: "الاقتراح المشترك يستعمل صيغة الأمر للجمع المتكلم (-aq/-ək)." },
      ],
      quiz: [
        {
          promptAr: "اختر صيغة الوجوب (يجب عليكم أن تقرؤوا هذا الكتاب — oxumaq):",
          promptTarget: "Siz bu kitabı ___ .",
          options: ["oxumalısınız", "oxuməlisiniz", "oxuyursunuz", "oxuyacaqsınız"],
          answerIndex: 0,
          explanationAr: "جذر oxu- ثقيل، لذا يأخذ لاحقة الوجوب (-malı) مع ضمير siz: oxumalısınız.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "az-b1-modals-bilmek-lazim",
      level: "B1",
      titleAr: "الاستطاعة الفريدة (-a bilmək) مقابل عدم الاستطاعة المفاجئ (-a bilməmək / -əmmək)",
      titleTarget: "Bacarıq və imkan: -a/-ə bilmək",
      summaryAr: "تكوين فعل القدرة والإذن المستقل باستخدام الفعل المساعد المستقل bilmək بعد صائت (-a/-ə).",
      formulas: [
        { labelAr: "الإثبات", pattern: "جذر1 + -(y)a/-(y)ə + مسافة + bilmək متصرفاً في أي زمن! (gələ bilərəm = أستطيع المجيء)" },
        { labelAr: "النفي القياسي", pattern: "جذر1 + -(y)a/-(y)ə + bilməmək (yaza bilmirəm = لا أستطيع الكتابة — لاحظ بقاء المقطع الثاني مستقلاً عن النفي)" },
      ],
      explanationAr: [
        "هنا نقطة تفصل الأذربيجانية تماماً عن التركية: في التركية تندمج (-a bil-) ككلمة واحدة ويسقط bil- في النفي (yapamıyorum)، أما في الأذربيجانية الفصحى فيبقى الفعلان منفصلين بمسافة دائماً، وينفى الفعل الثاني (bilməmək) بالكامل: Bunu edə bilmirəm (لا أستطيع فعل هذا) / Gələ bilmədim (لم أستطع الحضور).",
        "وفي المحادثة السريعة فقط تُدمج أحياناً إلى (gələmmədim)، لكن الفصحى الكتابية تلتزم التام بالانفصال (gələ bilmədim)!",
      ],
      examples: [
        { target: "Bağışlayın, sualınızı bir daha təkrar edə bilərsinizmi?", ar: "عفواً، هل تستطيعون إعادة سؤالكم مرةً أخرى؟" },
        { target: "Vaxt az olduğu üçün görüşə vaxtında çata bilmədik.", ar: "بسبب ضيق الوقت لم نتمكن من الوصول إلى اللقاء في الموعد." },
      ],
      mistakes: [
        { wrong: "Mən gedəbilmirəm / Mən gedəmirəm.", right: "Mən gedə bilmirəm.", whyAr: "القاعدة الإملائية الصارمة في الأذربيجانية تكتب الفعلين منفصلين مع نفي الفعل bilmək." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة القياسية لمعنى (لا يستطيعون التحدث جيداً — danışmaq = يتحدث):",
          options: ["danışa bilmirlər", "danışabilmirlər", "danışmırlar bilər", "danışır bilmirlər"],
          answerIndex: 0,
          explanationAr: "تأخذ danışmaq حرف -(a) وتنفصل بمسافة عن نفي الفعل المساعد bilmirlər.",
        },
      ],
    },
    {
      id: "az-b1-participles-relative-clauses",
      level: "B1",
      titleAr: "الصفات الفعلية وبناء الجملة الموصولة: (-an/-ən, -mış, -dıq, -acaq)",
      titleTarget: "Feli sifətlər (-an, -mış, -dıq, -acaq)",
      summaryAr: "التمييز الدقيق بين الموصول الفاعلي (-an = الذي يفعل) والموصول المفعولي بضمير ملكي (-dığım = الذي فعلتُه).",
      formulas: [
        { labelAr: "الاسم الموصوف هو الفاعل", pattern: "جذر + -(y)an / -(y)ən (الحاضر والماضي) أو -acaq (المستقبل) + اسم: oxuyan tələbə (الطالب الذي يقرأ)" },
        { labelAr: "الاسم الموصوف هو المفعول", pattern: "جذر + -dıq/-dik + ضمير ملكية الفاعل + اسم (أو -acaq+ملكية): oxuduğum kitab (الكتاب الذي قرأتُه)" },
      ],
      explanationAr: [
        "شاهد البساطة والعمق في آن: إذا كان الاسم الموصوف هو الفاعل (القادم، الجالس، المُنير) نستعمل (-an/-ən): Bakıdan gələn qonaq (الضيف القادم من باكو).",
        "أما إذا قلتَ (الرسالة التي كتبتُها = أنا الفاعل والرسالة المفعول)، فنلصق اللاحقة (-dıq/-dik) مع تليين q/k وإضافة ضمير الفاعل: (mənim) yazdığım məktub، или (sənin) gördüyün film (الفيلم الذي شاهدتَه)!",
      ],
      examples: [
        { target: "Dünən aldığım yeni lüğət mənə çox kömək edir.", ar: "القاموس الجديد الذي اشتريتُه أمس يساعدني كثيراً." },
        { target: "Bu şəhərdə yaşayan insanlar çox qonaqpərvərdirlər.", ar: "الناس الذين يعيشون في هذه المدينة مضيافون جداً." },
      ],
      mistakes: [
        { wrong: "Mən dünən oxuyan kitab.", right: "Dünən oxuduğum kitab.", whyAr: "بما أن الكتاب وقع عليه الفعل (مفعول به لفعلي أنا)، نستعمل (-dıq + ملكية المتكلم): oxuduğum." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة لمعنى (المكان الذي سنسافر إليه غداً — biz = نحن، getmək = يذهب):",
          promptTarget: "Sabah ___ yer...",
          options: ["gedəcəyimiz", "gedən", "getdiyimiz (للماضي)", "getmək"],
          answerIndex: 0,
          explanationAr: "الموصول المفعولي/المكاني للمستقبل يستخدم -(y)əcək + لاحقة ملكية الفاعل (-imiz) مع تليين k→y: gedəcəyimiz.",
        },
      ],
    },
    {
      id: "az-b1-conditionals-sa-se",
      level: "B1",
      titleAr: "الشرطية بأقسامها الثلاثة بـ (-sa/-sə) واللاحقة المساعدة (-sa da = حتى لو)",
      titleTarget: "Şərt şəkli (-sa, -sə) və şərt budaq cümləsi",
      summaryAr: "تصريف الشرط الواقعي والمستحيل وإدخال (Əgər = إذا) للتوكيد، والفارق مع حالة التنازل (-sa da).",
      formulas: [
        { labelAr: "الشرط المحتمل (في الحاضر/المستقبل)", pattern: "(Əgər) + جذر + -sa/-sə + (-m, -n, Ø, -q/-k, -nız/-niz, -lar) + جواب شرط" },
        { labelAr: "الشرط التخيّلي / الندم (في الماضي)", pattern: "جذر + -sa/-sə + idi (أو -saydı) ... -(y)ardı / -(y)acaqdı" },
        { labelAr: "التنازل", pattern: "فعل + -sa da (حتى لو...): Yağış yağsa da, çıxacağıq" },
      ],
      explanationAr: [
        "نلاحظ أن اللاحقة (-sa/-sə) تصرف بنفس نهايات الماضي القصير (-m, -n, Ø, -q/-k, -nız, -lar): bilsəm (لو عرفتُ)، gəlsəniz (لو جئتم).",
        "وفي التعبير التمني أو التوصية اللطيفة ترد عبارة (kaş + فعل -sa/-sə + idi): Kaş ki tez gələydin! (أو Kaş tez gəlsəydin = يا ليتك جئتَ سريعاً!).",
      ],
      examples: [
        { target: "Əgər vaxtınız çatsa, muzeyə də baş çəkin.", ar: "إذا أسعفكم الوقت، فقموا بزيارة المتحف أيضاً." },
        { target: "Çox çalışsaq da, işi bu gün tamamlaya bilmədik.", ar: "على الرغم من أننا اجتهدنا كثيراً، لم نتمكن من إتمام العمل اليوم." },
      ],
      mistakes: [
        { wrong: "Əgər mən zəngin olsam, dünən alardım.", right: "Əgər mən zəngin olsaydım (olsa idim), dünən alardım.", whyAr: "الشرط التخيلي أو الماضي غير المحقق يستلزم إضافة (idi / -ydı) إلى (-sa): olsaydım." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال الصحيح لشرط واقعي: (إذا درستم بجد فستنجحون — oxumaq، siz = أنتم):",
          promptTarget: "Çox ___ , uğur qazanacaqsınız.",
          options: ["oxusanız", "oxusunuz", "oxuyursunuzsa", "oxudunuz"],
          answerIndex: 0,
          explanationAr: "الشرط الأساسي لـ siz يأخذ -sa + -nız مباشرة على الجذر: oxusanız.",
        },
      ],
    },
    {
      id: "az-b1-voice-passive-causative-reciprocal",
      level: "B1",
      titleAr: "مشتقات الفعل الأذربيجاني: المجهول (-ıl/-ın) والسببي (-dır/-t) والمتبادل (-ış)",
      titleTarget: "Feʼlin qrammatik məna növləri (Məchul, İcbar, Qarşılıq)",
      summaryAr: "توليد أفعال جديدة من الجذر الواحد بدقة صارمة: من بنى → بُنيَ → جعله يبني → تراسلا.",
      formulas: [
        { labelAr: "المبني للمجهول (Məchul)", pattern: "جذر + -ıl/-il/-ul/-ül (وبعد l أو علة: -ın/-in أو -n): açılmaq (يُفتح) · başlanmaq (يُبدأ) · yuyulmaq" },
        { labelAr: "السببي (İcbar)", pattern: "-dır/-dir/-dur/-dür (yoxdur→ yazdır-maq) · -t (oxutmaq) · -ır (bişirmək = يطبخ/يُطهي)" },
        { labelAr: "المشاركة والتبادل (Qarşılıq)", pattern: "-ış/-iş/-uş/-üş (görüşmək = يلتقيان · yazışmaq = يتراسلان · gülüşmək)" },
      ],
      explanationAr: [
        "ننتبه لاستعمال صيغة الإيجاز في المبني للمجهول إذا أريد ذكر الفاعل الإنساني: تستخدم الفصحى الأذربيجانية كلمة (tərəfindən = من قِبل) بعد الاسم المضاف: Sərgi nazirlik tərəfindən açıldı (افْتُتِح المعرضُ من قِبل الوزارة).",
        "وفي السببية: إذا كانت الجملة أصلاً متعدية وجعلتَ شخصاً ثانياً يقوم بها، فإن المنفّذ الوسيط يأخذ حالة الاتجاه (-a/-ə)! مثال: Saçımı ustaya kəsdirdim (جعلتُ الحلاقَ يقصّ شعري).",
      ],
      examples: [
        { target: "Bu əsər gənc tərcüməçi tərəfindən böyük məharətlə tərcümə edilmişdir.", ar: "تُرجم هذا العملُ ببراعةٍ كبيرة من قِبل مترجمٍ شاب." },
        { target: "Biz sabah şəhərin mərkəzində görüşüb bütün detalları müzakirə edəcəyik.", ar: "غداً سنلتقي في وسط المدينة ونناقش كل التفاصيل." },
      ],
      mistakes: [
        { wrong: "Kitab müəllif ilə yazıldı. (استخدام ilə للفاعل البشري)", right: "Kitab müəllif tərəfindən yazıldı.", whyAr: "الفاعل المنفذ في المبني للمجهول يقترن بـ tərəfindən." },
      ],
      quiz: [
        {
          promptAr: "اختر المفعول الصحيح للوسيط المنفِّذ في الجملة السببية (جعلتُ أخي يكتب الرسالة — qardaşım):",
          promptTarget: "Mən məktubu ___ yazdırdım.",
          options: ["qardaşıma", "qardaşımı", "qardaşımda", "qardaşımdan"],
          answerIndex: 0,
          explanationAr: "عند إضافة السببية على فعل متعدٍّ (yazmaq)، يأخذ الشخص المكلّف بالفعل حالة الاتجاه (-a/-ə): qardaşıma.",
        },
      ],
    },
    {
      id: "az-b1-gerunds-ib-madam-anda",
      level: "B1",
      titleAr: "الظروف الفعلية البليغة (Feʼli bağlamalar): -ıb, -araq, -anda, -madan, -dıqca",
      titleTarget: "Feʼli bağlamalar (-ıb, -araq, -anda, -madan)",
      summaryAr: "اختصار الجمل المتلاحقة والمتزامنة والسببية في كلمة واحدة بدون حروف عطف طويلة.",
      formulas: [
        { labelAr: "التتابع والسببية الخفيفة", pattern: "-ıb/-ib/-ub/-üb · -araq/-ərək (Məktubu oxuyaraq gülümsədi = ابتسم وهو يقرأ الرسالة)" },
        { labelAr: "الزمن (عندما)", pattern: "جذر + -anda/-əndə (Mən evə gələndə yağış yağırdı = عندما وصلتُ إلى البيت كان المطر يهطل)" },
        { labelAr: "الاستمرار التصاعدي", pattern: "-dıqca/-dikcə (Oxuduqca daha çox öyrənirsən = كلما قرأتَ أكثر تتعلم أكثر)" },
      ],
      explanationAr: [
        "هذه اللواحق الأذربيجانية تختزل عشرات الكلمات! لاحظ الفرق الدقيق بين (-anda = عندما لمرة أو عامة) و (-dıqda = في حال ما إذا / عند حدوث كذا رسمياً) و (-arkən = أثناء/بينما تماماً).",
        "أما لنفي الكيفية (دون أن يفعل) فلديك (-madan/-mədən) أو (-mayaraq): Düşünmədən cavab verdi (أجاب دون أن يفكر).",
      ],
      examples: [
        { target: "Səhər oyananda pəncərədən gözəl bir mənzərə gördüm.", ar: "عندما استيقظتُ صباحاً رأيتُ من النافذة منظراً جميلاً." },
        { target: "Heç kimlə məsləhətləşmədən qərar qəbul etmək düzgün deyil.", ar: "ليس من الصواب اتخاذ قرارٍ دون استشارة أحد." },
      ],
      mistakes: [
        { wrong: "Nə vaxt mən gəldim, o yatırdı. (ترجمة ركيكة لأداة الاستفهام)", right: "Mən gələndə o yatırdı.", whyAr: "كلمة nə vaxt للسؤال فقط؛ أما بمعنى (عندما) فتستخدم اللاحقة (-anda/-əndə) أو (gəldiyim zaman)." },
      ],
      quiz: [
        {
          promptAr: "اختر الظرف الفعلي السليم للمعنى (كلما تقدمتَ أكثر — irəliləmək):",
          options: ["irəlilədikcə", "irəliləmədən", "irəliləyib", "irəliləyəndə"],
          answerIndex: 0,
          explanationAr: "التلازم التصاعدي (كلما... كلما...) يبنى باللاحقة (-dıqca / -dikcə).",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "az-b2-compound-past-idi-imis",
      level: "B2",
      titleAr: "الأزمنة المركبة مع (idi / imiş / isə): الماضي الاستمراري والماضي الأسبق",
      titleTarget: "İdi, imiş, isə hissəcikləri və mürəkkəb zamanlar",
      summaryAr: "توليد الفروق السردية العميقة مثل (كنتُ أعلم — bilirdim) و (كان قد سافر — getmişdi) بدمج idi/imiş.",
      formulas: [
        { labelAr: "الماضي المستمر الاعتيادي", pattern: "-ır/-ir + idi (دمج: yazırdım = كنتُ أكتب) · أو -ar/-ər + idi (gələrdi = كان يعتاد أن يأتي)" },
        { labelAr: "الماضي الأسبق (قبل حدث آخر)", pattern: "-mış/-miş + idi (دمج: getmişdi = كان قد ذهب بالفعل)" },
        { labelAr: "النقل الاستنتاجي في الاستمرار", pattern: "-ır/-ir + imiş (O burada yaşayırmış! = اتضح أنه كان يعيش هنا!)" },
      ],
      explanationAr: [
        "تنصهر (idi) في الكتابة مع الفعل غالباً بحذف (i-) فتتحول إلى (-dı/-di) بعد ساكن أو (-ydı/-ydi) بعد علة: gəlir idi → gəlirdi، tələbə idi → tələbəydi! ولكن عند فصلها تظل (idi) سليمة كما في النثر الرسمي.",
        "أما الجزيء (isə) فهو أداة مقابلة واستدراك بديعة: Mən çay içirəm, qardaşım isə qəhvə içir (أنا أشرب شاياً، وأما أخي فيشرب قهوة).",
      ],
      examples: [
        { target: "Biz vağzala çatanda qatar artıq yola düşmüşdü.", ar: "عندما وصلنا إلى المحطة كان القطار قد انطلق بالفعل." },
        { target: "Uşaqlıqda yay tətillərini kənddə keçirərdik.", ar: "في الطفولة كنا نقضي عطلات الصيف في القرية." },
      ],
      mistakes: [
        { wrong: "O yaxşı insan isə. (وضع isə لإنهاء جملة منفردة)", right: "O yaxşı insandır; amma qardaşı isə...", whyAr: "اللاحقة isə أداة ربط ومقابلة تفتح شطراً شرطياً أو تقارن بين طرفين ولا تختم خبراً وحيداً." },
      ],
      quiz: [
        {
          promptAr: "أي صيغة تعبّر عن (كان قد قرأ الكتاب من قبل — الماضي الأسبق من oxumaq)؟",
          options: ["oxumuşdu (oxumuş idi)", "oxuyurdu", "oxuyub", "oxuyacaqdı"],
          answerIndex: 0,
          explanationAr: "دمج (-mış + idi) يصنع الماضي الأسبق: oxumuşdu.",
        },
      ],
    },
    {
      id: "az-b2-reported-speech-ki-deye",
      level: "B2",
      titleAr: "نقل الكلام غير المباشر: أسلوب (-ki) الفارسي-الأذربيجاني مقابل (-dığını / deyə)",
      titleTarget: "Vasitəsiz və vasitəli nitq (-ki, -dığını, deyə)",
      summaryAr: "الفرق الأسلوبي الفريد لأذربيجان: بينما تحظر التركية المعاصرة تقريباً ربط القول بـ (dedi ki...)، تستعمله الأذربيجانية بكثافة بجانب الأسلوب المصدري!",
      formulas: [
        { labelAr: "الربط بـ ki (شائع وحي جداً)", pattern: "O dedi ki, sabah gələcək (قال إنه سيأتي غداً — لاحظ أن الجملة الثانية تحتفظ بأدواتها)" },
        { labelAr: "الأسلوب المصدري المكثف", pattern: "O, sabah gələcəyini bildirdi (أفاد بأنه سيأتي غداً — الفعل المصدري قبل فعل القول)" },
        { labelAr: "التعليل الداخلي بـ deyə", pattern: "Sizi narahat etməyim deyə zəng vurmadım (لم أتصل لئلا أزعجكم)" },
      ],
      explanationAr: [
        "إتقان الطريقتين ميزة للمتكلم في المستوى B2: الجمل الموصولة بـ (dedi ki...) ممتازة في الحوارات والسرد المرن، مع الانتباه لوضع الفاصلة بعد ki! أما الجمل المصدرية المختومة بـ (-dığını / -əcəyini / -masını) فهي عماد الصحافة والتحرير القانوني.",
        "وفي نقل السؤال بـ (هل) مع (soruşdu ki...) يظل الاستفهام بـ (-mı/-mi) في الجملة الثانية: Məndən soruşdu ki, bu kitabı oxumuşammı.",
      ],
      examples: [
        { target: "Müəllim bildirdi ki, imtahan gələn həftə keçiriləcək.", ar: "أعلن المعلم أن الامتحان سيُعقد الأسبوع المقبل." },
        { target: "Həkim xəstəyə tez sağalması üçün daha çox istirahət etməsini tövsiyə etdi.", ar: "أوصى الطبيب المريضَ بأن يستريح أكثر لكي يتعافى سريعاً." },
      ],
      mistakes: [
        { wrong: "O dedi ki, sabah gələcəyini.", right: "O dedi ki, sabah gələcək / O, sabah gələcəyini dedi.", whyAr: "بعد الأداة ki تأتي جملة كاملة بفعل مصرف؛ أما الصيغة المصدرية (-əcəyini) فتأتي بدون ki وقبل الفعل." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة السليمة لنقل طلب بالطريقة المصدرية: (طلب المديرُ منا أن نعدّ التقرير — hazırlamaq):",
          promptTarget: "Rəhbər bizdən hesabatı ___ xahiş etdi.",
          options: ["hazırlamağımızı", "hazırlayaq", "hazırlayırıq ki", "hazırladığımız"],
          answerIndex: 0,
          explanationAr: "الطلب والأمر المنقول مصدرياً يستعمل المصدر (-maq/-mək) + ملكية الفاعل (-ımız) + المفعول (-ı).",
        },
      ],
    },
    {
      id: "az-b2-verbal-nouns-maq-is",
      level: "B2",
      titleAr: "الفروق الدقيقة بين صيغ المصدر الثلاث (-maq, -ma, -ış) في التركيب",
      titleTarget: "Məsdər (-maq) və feli isimlər (-ma, -ış)",
      summaryAr: "متى يبقى المصدر مجرداً (-maq)، ومتى يتحول لاسم فعل متصرف بالملكية والحالات (-mağım / -mam / -ış)?",
      formulas: [
        { labelAr: "المصدر الأساسي (-maq/-mək)", pattern: "مع istəmək, lazımdır, başlamaq, məqsədi: Öyrənmək üçün oxuyuram (ويميل لعدم أخذ لاحقة الملكية في بعض المواضع)" },
        { labelAr: "المصدر المسنَد بالملكية (-ma/-mə أو -maq+ملكية!)", pattern: "الأذربيجانية تستخدم بكثرة (gəlməyim = مجيئي) وكذلك (yazmağım = كتابتي)!" },
        { labelAr: "صيغة الكيفية (-ış/-iş/-uş/-üş)", pattern: "baxış (نظرة) · gülüş (ضحكة) · yeriş (طريقة المشي)" },
      ],
      explanationAr: [
        "انتبه لهذه الفارقة الرائعة عن التركية: في الأذربيجانية المعيارية يجوز بل ويشيع إلحاق ضمائر الملكية بـ (-maq/-mək) مباشرة مع تليين q→ğ و k→y! فتقول: Sənin bura gəlməyin (أو gəlmən) bizi sevindirdi، و Oxumağım lazımdır (لازم أن أدرس).",
        "ولكن عند النفي، تُستعمل (-ma + مفعول/ملكية) حصراً لا (-mamaq + ملكية)! فنقول: Onun gəlməməsi (عدم مجيئه) وليس *gəlməməyi*.",
      ],
      examples: [
        { target: "Sizin bu tədbirdə iştirak etməyiniz bizim üçün böyük şərəfdir.", ar: "إن مشاركتكم في هذا الحدث شرفٌ كبير لنا." },
        { target: "Onun baxışlarından və sakit yerişindən peşəkarlığı hiss olunurdu.", ar: "من نظراته ومشيته الهادئة كانت تُلمَس مهنيتُه." },
      ],
      mistakes: [
        { wrong: "Gəlmək lazımdır mənə. (غامض الفاعل عندما يُقصد التعيين)", right: "Gəlməyim lazımdır / Gəlməliyəm.", whyAr: "إسناد الوجوب لشخص محدد يتطلب إضافة لاحقة الملكية على المصدر." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال السليم لـ (سررتُ برؤيتكم — görmək، أنتم = siz):",
          promptTarget: "Sizi ___ çox şadam.",
          options: ["görməyimə (رؤيتي لكم) / görməyinizə (بحسب المعنى، هنا: لرؤيتي أنا)", "görməkmə", "gördüyümə (للماضي: بأنني رأيتُ)", "görməkə"],
          answerIndex: 0,
          explanationAr: "عندما يلي المصدر (-mək) لاحقةُ ملكية وحالة اتجاه (-ə) يتلين k→y: görməyimə (بأن أراكم).",
        },
      ],
    },
    {
      id: "az-b2-complex-postpositions-gore-baxmayaraq",
      level: "B2",
      titleAr: "الظروف البعدية ذات الحالات المخصصة (Qoşmalar: görə, aid, dair, baxmayaraq, əvvəl)",
      titleTarget: "Hallara qoşulan qoşmalar (görə, baxmayaraq, əvvəl)",
      summaryAr: "الربط الدقيق لأدوات التعليل والتنازل والزمان مع الحالة الإعرابية الصحيحة التي تفرضها كل أداة.",
      formulas: [
        { labelAr: "تأخذ حالة الاتجاه (Yönlük: -a/-ə)", pattern: "görə (بسبب / وفقاً لـ) · baxmayaraq (على الرغم من) · aid (متعلق بـ) · dair (بشأن)" },
        { labelAr: "تأخذ حالة المصدر (Çıxışlıq: -dan/-dən)", pattern: "əvvəl / qabaq (قبل) · sonra (بعد) · başqa / savayı (ما عدا/باستثناء) · bəri (منذ)" },
      ],
      explanationAr: [
        "الفرق الحرج في الموضع الإعرابي: أداتا (üçün / ötrü) تختلفان في الحالة! فـ (üçün) تأخذ الصيغة المجردة للأسماء (iş üçün)، بينما (görə = بسبب/طبقاً لـ) تأخذ الاتجاه -a/-ə (qaydalara görə = وفقاً للقواعد)، و (ötrü = لأجل/بسبب) تأخذ -dan/-dən (səndən ötrü = لأجلك)!",
        "كذلك تتبع عبارة (baxmayaraq = رغم) جملةً مصدريةً في حالة الاتجاه: Yağışın yağmasına baxmayaraq, yarış keçirildi (على الرغم من هطول المطر، أُقيمت المسابقة).",
      ],
      examples: [
        { target: "Bütün çətinliklərə baxmayaraq, ekspedisiya uğurla başa çatdı.", ar: "على الرغم من جميع الصعوبات، تكلّلتِ البعثةُ بالنجاح." },
        { target: "Məruzədən sonra bu məsələyə dair geniş fikir mübadiləsi aparıldı.", ar: "بعد التقرير، جرى تبادلٌ واسعٌ للآراء بشأن هذه المسألة." },
      ],
      mistakes: [
        { wrong: "Çətinlikləri baxmayaraq / Qaydalardan görə.", right: "Çətinliklərə baxmayaraq / Qaydalara görə.", whyAr: "كلا الأداتين baxmayaraq و görə تفرضان حالة الاتجاه Yönlük (-a/-ə)." },
      ],
      quiz: [
        {
          promptAr: "اختر الإعراب السليم قبل الظرف البعدي (başqa = باستثناء / عدا):",
          promptTarget: "___ heç kim gəlmədi. (عدا فريد — Fərid)",
          options: ["Fəriddən başqa", "Fəridə başqa", "Fəridi başqa", "Fəridin başqa"],
          answerIndex: 0,
          explanationAr: "الأداة başqa (ما عدا) تطلب حالة المصدر Çıxışlıq (-dan/-dən): Fəriddən başqa.",
        },
      ],
    },
    {
      id: "az-b2-diminutives-intensifiers-adjectives",
      level: "B2",
      titleAr: "المقارنة والتشديد الصرفي والتلطيف في الصفات (-raq, -sov, qıp-qırmızı)",
      titleTarget: "Sifətin dərəcələri (azaltma və çoxaltma)",
      summaryAr: "إثراء الوصف الأذربيجاني بدرجات التقليل والتقريب (شبه أحمر، مائل للحلاوة) والتشديد الإيقاعي المورفولوجي.",
      formulas: [
        { labelAr: "درجة التقليل (Azaltma)", pattern: "-ımtıl / -sov / -raq / açıq- / ala- (ağımtıl = ضارب للبياض · uzunov = مستطيل · yaxşıca)" },
        { labelAr: "درجة التشديد (Çoxaltma)", pattern: "تضعيف المقطع الأول + (m, p, r, s): qara → qapqara · ağ → ağappaq · yaşıl → yamyaşıl · təmiz → tərtəmiz" },
      ],
      explanationAr: [
        "تحظى الصفات اللونية والحسية في الأذربيجانية بنظامين تجميليين بارعين: أولهما التلطيف بـ (-ımtıl / -sov / -şın): sarışın (أشقر)، göyümtül (مائل للزرقة)، şirintəhər (مائل للحلاوة قليلاً).",
        "وثانيهما التشديد الصرفي الذي يغني عن تكرار كلمة (çox): dümdüz (مستقيم تماماً)، bomboş (خاوٍ على عروشه)، gömgöy (شديد الزرقة). وهي تُكتب متصلةً في كلمة واحدة (خلافا للتكرار غير المشدد بالواصلة مثل: qırmızı-qırmızı)!",
      ],
      examples: [
        { target: "Baharda çəmənlər yamyaşıl olur, səma isə gömgöy görünür.", ar: "في الربيع تصير المروج خضراءَ يانعة، وتبدو السماءُ زرقاءَ صافية تماماً." },
        { target: "Bu şorba biraz turştəhərdir, amma yenə də dadlıdır.", ar: "هذا الحساء مائلٌ إلى الحموضة قليلاً، لكنه لذيذ مع ذلك." },
      ],
      mistakes: [
        { wrong: "Çox yamyaşıl / yam-yaşıl (تشديد مكرر أو وضع واصلة).", right: "yamyaşıl", whyAr: "الصفات المشددة بأسلوب (m/p/r/s) تحمل معنى (جداً) في ذاتها وتُكتب كلمةً واحدة متصلة." },
      ],
      quiz: [
        {
          promptAr: "أي صفة تعبّر عن درجة التقليل (مائل للملوحة قليلاً — duzlu = مالح)؟",
          options: ["duztəhər (أو azca duzlu)", "dupduzlu", "ən duzlu", "lap duzlu"],
          answerIndex: 0,
          explanationAr: "اللاحقة (-təhər) تخفف الصفة وتجعلها بمعنى (مائل إلى كذا قليلاً).",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "az-c1-syntactic-nominalization-dik-acak",
      level: "C1",
      titleAr: "التعقيد التركيبي للجمل الاسمية: دمج (-dıq / -acaq) بالملكية والجر لإنشاء جمل تقريرية",
      titleTarget: "Feli sifət tərkibləri ilə mürəkkəb cümlələrin yığılması",
      summaryAr: "إعادة صياغة الفقرات الصحفية والقانونية الأنيقة بتحويل جمل (لأن / عندما / بما أن) إلى كتل اسمية محكمة.",
      formulas: [
        { labelAr: "التعليل الرسمي", pattern: "جذر + -dığı üçün / -dığına görə / -ması səbəbindən" },
        { labelAr: "في ضوء أن / بالنظر إلى أن", pattern: "...olduğunu nəzərə alaraq · ...etdiyinə baxmayaraq" },
      ],
      explanationAr: [
        "القارئ والكاتب في C1 يستطيع دمج سببين ونتيجة في جملة واحدة شديدة التماسك بتحويل الجمل التابعة إلى مكونات اسمية قبل الفعل الرئيسي: Səhər tezdən qalxıb hazırlaşdığımıza görə avtobusa gecikmədik.",
        "انتبه لضبط مطابقة الفاعل: إذا كان الفاعل داخل التركيب اسماً صريحاً، فغالباً يأخذ حالة المضاف (-ın/-in) مثل: Direktorun təsdiq etdiyi layihə (المشروع الذي صادق عليه المدير) — ويسمى هذا في النحو الأذربيجاني (İkinci dərəcəli üzvlərin ixtisarı).",
      ],
      examples: [
        { target: "Hava şəraitinin kəskin pisləşdiyini nəzərə alaraq, uçuşlar təxirə salındı.", ar: "بالنظر إلى التدهور الحاد في الأحوال الجوية، أُجّلت الرحلات." },
        { target: "Müəssisənin yeni texnologiyaları tətbiq etməsi məhsuldarlığı xeyli artırdı.", ar: "أدّى تطبيقُ المؤسسة للتقنيات الجديدة إلى زيادة الإنتاجية بشكل ملحوظ." },
      ],
      mistakes: [
        { wrong: "Hava pisləşdiyi üçün görə.", right: "Hava pisləşdiyinə görə / pisləşdiyi üçün.", whyAr: "يجب اختيار إما (-dığı üçün) في الحالة المجردة وإما (-dığına görə) في حالة الاتجاه دون مزجهما." },
      ],
      quiz: [
        {
          promptAr: "اختر الصياغة التحريرية الأنيقة لمعنى (عقب علمِنا بأنكم وصلتم سالمين):",
          promptTarget: "Sizin sağ-salamat ___ eşidib sevindik.",
          options: ["çatdığınızı", "çatdınız ki", "çatıbsınız", "çatmaq"],
          answerIndex: 0,
          explanationAr: "الماضي الفعلي الموصول بحالة المفعول به بعد فعل الإدراك (eşidib) يأخذ (-dıq + ملكية أنتم + المفعول به): çatdığınızı.",
        },
      ],
    },
    {
      id: "az-c1-stylistic-registers-standard-baku",
      level: "C1",
      titleAr: "نقاء الفصحى الأذربيجانية: تباين الأسلوب الأكاديمي مقابل اختزالات المحكية (-ır / -eyir / -acaq)",
      titleTarget: "Ədəbi dil normaları və danışıq üslubu fərqləri",
      summaryAr: "التمييز الصارم بين اختصارات الشارع الشائعة في باكو (gələcəm, gediriy, gəlmisən) والضوابط المعيارية للكتابة الرسمية.",
      formulas: [
        { labelAr: "المحكية السريعة (تُتجنب في الكتابة!)", pattern: "gələcəm ❌ → gələcəyəm ✅ · gəliriy ❌ → gəlirik ✅ · neynirsən ❌ → nə edirsən ✅" },
        { labelAr: "التخفيف في الحاضر للـ (-a/-ə)", pattern: "في المحكية: başdıyır ❌ → başlayır ✅ · işdiyir ❌ → işləyir ✅ (لاحظ قاعدة عدم قلب l→d بعد ş!)" },
      ],
      explanationAr: [
        "في الشارع الأذربيجاني، كثيراً ما يتماثل الصوتان في كلام الناس: sözləri → sözdəri، başlayır → başdıyır، ويسقط الحرف ğ من gələcəyəm لتُلفظ gələcəm.",
        "في المستوى C1 عليك أن تفهم العامية بسلاسة، ولكن عند الكتابة أو التحدث الرسمي تُظهر التزاماً تاماً بالمعيار الفصيح (Ədəbi dil) في كتابة (-acağam/-əcəyəm) والحفاظ على الجذور الأصلية مثل başlayır و gözləyir.",
      ],
      examples: [
        { target: "Rəsmi çıxışda: «Biz gələn ay yeni mərkəzi istifadəyə verəcəyik.»", ar: "في الخطاب الرسمي: «سنفتتح المركز الجديد للاستخدام الشهر المقبل»." },
        { target: "Mütəxəssislər bu məsələni diqqətlə izləyirlər.", ar: "يتابع المتخصصون هذه المسألة بعناية. (izləyirlər لا izliyirlər!)" },
      ],
      mistakes: [
        { wrong: "Mən sizə sabah zəng edəcəm və deyəcəm ki...", right: "Mən sizə sabah zəng edəcəyəm və deyəcəyəm ki...", whyAr: "الكتابة المعيارية تشترط الحفاظ على (-əcəyəm) كاملة غير مختزلة." },
      ],
      quiz: [
        {
          promptAr: "أي جملة مكتوبة بالمعيار الفصيح السليم بالكامل؟",
          options: ["Onlar yeni proqram üzərində işləyirlər.", "Onlar yeni proqram üzərində işdiyirlər.", "Mən bunu sabah öyrənəcəm.", "Biz evə gediriy."],
          answerIndex: 0,
          explanationAr: "الجملة الأولى تحفظ الجذر (işlə-) والمضارع (yir) والضمير (lər) حسب الفصحى القياسية.",
        },
      ],
    },
    {
      id: "az-c1-idiomatic-compound-verbs-etmek",
      level: "C1",
      titleAr: "التمييز الدلالي في الأفعال المركبة: Etmək vs. Eləmək vs. Olmaq vs. Qılmaq",
      titleTarget: "Tərkibi feʼllər (etmək, eləmək, olmaq, qılmaq)",
      summaryAr: "الاختيار الأسلوبي السليم للفعل المساعد مع الكلمات العربية والفارسية والأجنبية في الأسلوب الصحفي والعلمي.",
      formulas: [
        { labelAr: "etmək (فصحى معيارية)", pattern: "təşkil etmək (ينظّم) · təsdiq etmək (يصادق) · davam etmək (يواصل)" },
        { labelAr: "eləmək (أكثر دفئاً ومحكية)", pattern: "kömək eləmək (يساعد) · söhbət eləmək (يتسامر)" },
        { labelAr: "qılmaq (عتيق/ديني/احتفالي)", pattern: "namaz qılmaq (يؤدي الصلاة) · qərar qəbul etmək (لا qərar qılmaq!)" },
      ],
      explanationAr: [
        "نحو 40% من أفعال الفكر والإدارة في الأذربيجانية مركبة من اسم + (etmək / olmaq / edilmək للمجهول). لاحظ القاعدة الذهبية للمبني للمجهول: يحلّ (edilmək أو olunmaq) محل etmək! مثال: təşkil etmək → təşkil edilmək / təşkil olunmaq (يُنَظَّم).",
        "انتبه للمتلازمات الحتمية (Kollokasiyalar): karar → qəbul etmək (يتخذ قراراً)، diqqət → yetirmək (يولي اهتماماً)، ziyan → vurmaq (يلحق ضرراً).",
      ],
      examples: [
        { target: "Tədbir çərçivəsində bir sıra mühüm sənədlər imzalandı və təsdiq edildi.", ar: "في إطار الفعالية وُقّعت وصودق على جملة من الوثائق المهمة." },
        { target: "Bu mövzuya xüsusi diqqət yetirməyimiz zəruridir.", ar: "من الضروري أن نولي لهذا الموضوع اهتماماً خاصاً." },
      ],
      mistakes: [
        { wrong: "Qərar etdik / Ziyan etdik (بدل المتلازم الصحيح).", right: "Qərar qəbul etdik / Ziyan vurduq.", whyAr: "الارتباط اللفظي القياسي يفرض qərar qəbul etmək و ziyan vurmaq." },
      ],
      quiz: [
        {
          promptAr: "ما صيغة المبني للمجهول المعيارية للفعل المركب (təşkil etmək = ينظّم)؟",
          options: ["təşkil olunmaq / təşkil edilmək", "təşkil etilmək", "təşkil elənmək", "təşkil qılmaq"],
          answerIndex: 0,
          explanationAr: "عند تحويل الفعل المركب بـ etmək للمبني للمجهول نبدل etmək إلى edilmək أو olunmaq.",
        },
      ],
    },
    {
      id: "az-c1-emphatic-particles-axir-ki-meqer",
      level: "C1",
      titleAr: "أدوات الحجاج والشك والاستدراك الرفيعة: Məgər, Axı, Guya, Halbuki, Hətta",
      titleTarget: "Modal sözlər və ədatlar (məgər, axı, guya, halbuki)",
      summaryAr: "نقل التشكيك الساخر، والحجة البديهية، والتناقض الخفي بأدوات الربط البلاغية الدقيقة.",
      formulas: [
        { labelAr: "التساؤل الاستنكاري", pattern: "Məgər + جملة (+ -mı/-mi)؟ (أحقاً لم تعلم؟!)" },
        { labelAr: "التذكير القاطع الدافئ", pattern: "Axı + جملة (يا أخي/ففي نهاية الأمر، كما تعلم جيداً!)" },
        { labelAr: "الادعاء المشكوك فيه", pattern: "Guya + جملة (زَعَموا / على أساس أنّ... — يفيد عدم تصديق المتكلم!)" },
      ],
      explanationAr: [
        "قارن الفرق الجوهري بين (Halbuki = والحال أنّه...، لإبراز تناقض موضوعي بين كلام شخص والواقع) و (Guya = زاعماً/مدعياً، للتهكم أو الشك في صدق الخبر).",
        "وكلمة (Axı) تشبه (przecież / ведь) في اللغات الأخرى: تأتي للتنبيه الودي أو الاحتجاج العاطفي على حقيقة لا يجب تجاهلها: Axı mən sənə xəbərdarlıq etmişdim! (ولكنني حذّرتُك يا أخي!).",
      ],
      examples: [
        { target: "O, guya vaxtının olmadığını deyirdi, halbuki bütün gün parkda gəzirdi.", ar: "كان يدّعي (بزعمه) أنه لا يملك وقتاً، والحال أنه كان يتجول في الحديقة طوال اليوم." },
        { target: "Məgər bu barədə sizə əvvəlcədən məlumat verilməmişdir?", ar: "أولم يُبلَّغ لحضرتكم بهذا الشأن مسبقاً؟!" },
      ],
      mistakes: [
        { wrong: "Guya ki, mütləq doğrudur! (استعمال guya لتأكيد حقيقة موثوقة)", right: "Şübhəsiz ki, doğrudur!", whyAr: "كلمة guya تحمل دائماً نبرة التشكيك في المعلومة (المزعوم أن)." },
      ],
      quiz: [
        {
          promptAr: "أي رابط حجاجي ينقل التناقض الصارخ بمعنى (والحال أنّه...) في جملة (يدعي البراءة، والحال أنه ارتكب الخطأ)؟",
          options: ["halbuki", "axı", "məgər", "çünki"],
          answerIndex: 0,
          explanationAr: "الرابط halbuki يقابل حقيقة مناقضة لما قيل أو افتُرض.",
        },
      ],
    },
    {
      id: "az-c1-concessive-double-negation-syntax",
      level: "C1",
      titleAr: "التعميم التنازلي والشرط المطلق بـ النهي البلاغي: Nə qədər...-sa da / Kim olursa-olsun",
      titleTarget: "Ümumiləşdirici və qarşılaşdırma konstruksiyaları",
      summaryAr: "تركيب عبارات الإطلاق مثل (مهما كانت الصعوبة) و (أينما ذهب) باستخدام الشرط المضاعف والضمائر التعميمية.",
      formulas: [
        { labelAr: "التكرار الشرطي (أياً كان / مهما يكن)", pattern: "Kim olursa-olsun (أياً كان) · Nə qədər çətin olsa da / olursa-olsun" },
        { labelAr: "صيغة الاستثناء المزدوج بـ Nə...nə də", pattern: "Nə gəldi, nə də zəng etdi (يجوز معها فعل مثبت في الفصحى الأذربيجانية! مثل لا جاء ولا اتصل)" },
      ],
      explanationAr: [
        "انتبه لقاعدة بالغة الأهمية في الفصحى الأذربيجانية مع (nə...nə də = لا... ولا...): في المعيار الأدبي الأذربيجاني الرفيع يُستحسن أن يبقى الفعل بعد (nə...nə də) مثبتاً لا منفياً منعاً لتضارب النفيين! مثال: Mən nə kitab aldım, nə də dəftər aldım (أفصح من *almadım*، وإن كان النفي شائعاً في المحكية).",
        "وفي جمل الإطلاق مثل (Kim nə deyir desin = ليقل من يشاء ما يشاء!) تتكرر صيغة المضارع مع صيغة الأمر الغائب (-sin) بجمال بلاغي أصيل!",
      ],
      examples: [
        { target: "Kim nə deyirsə desin, biz öz yolumuzla irəliləməyə davam edəcəyik.", ar: "ليقل من يشاء ما يشاء، سنواصل التقدم في طريقنا." },
        { target: "Bu qərar nə qədər çətin görünsə də, gələcək üçün zəruri idi.", ar: "مهما بدا هذا القرار صعباً، فقد كان ضرورياً للمستقبل." },
      ],
      mistakes: [
        { wrong: "Nə sənə, nə də ona heç nə demədim? (حشو نفي في النثر الفصيح العالي)", right: "Nə sənə, nə də ona bir söz dedim.", whyAr: "تفضّل البلاغة الفصحى الأذربيجانية وضع الفعل مثبتاً مع أداة النفي الموزعة (nə...nə də)." },
      ],
      quiz: [
        {
          promptAr: "اختر الأسلوب الفصيح الأدق عند استعمال (nə...nə də):",
          options: ["Nə yazdı, nə də zəng etdi.", "Nə yazmadı, nə də zəng etmədi.", "Nə yazdı, və zəng etmədi.", "Heç nə yazdı, nə zəng etdi."],
          answerIndex: 0,
          explanationAr: "أداة (nə...nə də) تتكفل بالنفي، فيُصاغ الفعل بعدها مثبتاً في المعيار الأدبي الأذربيجاني.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "az-c2-classical-suffixes-archaic-poetic",
      level: "C2",
      titleAr: "الصيغ التراثية والأدبية الأذربيجانية: (-mışdır, -ar/-məz, -ası, -malı, -acaq)",
      titleTarget: "Bədii və elmi üslubun arxaik və yüksək formaları",
      summaryAr: "إدراك دلالة اللاحقة الخبرية (-dır/-dir) في اختتام المقالات والوثائق الرسمية، وصيغ الاستحالة والمستحق (-ası/-əsi).",
      formulas: [
        { labelAr: "الحسم التوثيقي (-mışdır / -ilmişdir)", pattern: "ثابتة في النصوص العلمية والتاريخية: Tədqiqatlar göstərmişdir ki... (أثبتت الأبحاث أن...)" },
        { labelAr: "الاستحقاق والأهمية (-ası/-əsi)", pattern: "görülməsi gərəkən → görüləsi işlər (أعمال ينبغي إنجازها / جديرة بالإنجاز) · oxunası kitab" },
      ],
      explanationAr: [
        "إذا أسقطنا (-dır) من آخر (yazılıb), بدت الجملة خبرية حوارية؛ أما بكتابة (yazılmışdır) فتتحول فوراً إلى أسلوب وثائقي وقانوني وعلمي رصين، مثل لغة الدساتير والأوراق البحثية.",
        "كما تثري الصيغة الوجدانية (-ası/-əsi) النثر الأدبي بظلال مثل: Unudulası xatirə deyil (ليست ذكرى يمكن/يليق أن تُنسى)، və ya deyiləsi sözlər çoxdur (ثمة كلمات كثيرة تستحق أن تُقال).",
      ],
      examples: [
        { target: "Xalqımızın əsrlər boyu yaratdığı mənəvi irs heç vaxt unudulası deyil.", ar: "إن التراث المعنوي الذي أبدعه شعبنا عبر القرون ليس مما يمكن أن يُنسى أبداً." },
        { target: "Qeyd edilən faktlar mənbələrlə tam şəkildə təsdiq olunmuşdur.", ar: "إن الحقائق المذكورة قد تأكّدت بالمصادر على نحوٍ تام." },
      ],
      mistakes: [
        { wrong: "Bu çox oxunmalı kitabdır — في موضع وصف شاعري مستحق بدلاً من الوجوب.", right: "Bu çox oxunası kitabdır.", whyAr: "اللاحقة (-ası/-əsi) تبرز الأهلية والجدارة الشعورية (جدير بالقراءة/ممتع) أكثر من الإلزام الصارم (-malı)." },
      ],
      quiz: [
        {
          promptAr: "أي تعبير يصف عملاً (تستحق المشاهدة / جديرة بأن تُشاهد) في النقد الأدبي؟",
          options: ["baxılası bir film", "baxılmışdır film", "baxsa film", "baxıb film"],
          answerIndex: 0,
          explanationAr: "تشتق (-ası/-əsi) الصفة الفعلية الدالة على الجدارة والملاءمة في السياق الأدبي.",
        },
      ],
    },
    {
      id: "az-c2-arabic-persian-stylistic-doublets",
      level: "C2",
      titleAr: "البراعة الأسلوبية في الترادف الثلاثي (التركي والعربي والفارسي) داخل الأدب الأذربيجاني",
      titleTarget: "Üslubi sinonimlər və leksik təbəqələr",
      summaryAr: "الانتقال الدقيق بين الكلمات التركية الدافئة والمفردات العربية-الفارسية الكلاسيكية حسب السجل الأدبي أو الصحفي.",
      formulas: [
        { labelAr: "التدرج بين العفوية والرفعة", pattern: "ürək (تركي حسي) ↔ qəlb / könül (روحي/صوفي) | söz (كلمة) ↔ kəlmə / kəlam (بلاغي)" },
        { labelAr: "مصطلحات الفكر والإدارة", pattern: "düşüncə ↔ təfəkkür · ölkə ↔ məmləkət / diyar · böyük ↔ əzəmətli / möhtəşəm" },
      ],
      explanationAr: [
        "شعر فضولي ونظامي وصابر بنى وجدان الأذربيجانية على حوار رائع بين ثلاث طبقات معجمية؛ فـ (könül) لا تعادل مجرد (ürək) التشريحية، بل تعني الوجدان والنفس الشاعرة: Könlüm səni arzulayır.",
        "وفي النثر التحريري الحديث، يجيد الكاتب C2 التمييز بين المتقاربات الدقيقة مثل (səbəb = سبب محايد) مقابل (bəhanə = ذريعة) و (amili = عامل مؤثر)، أو (tələb = مطلب) مقابل (iddia = ادعاء).",
      ],
      examples: [
        { target: "Şairin ilhamı təkcə könlünün səsindən deyil, xalqının taleyindən qaynaqlanır.", ar: "لا ينبع إلهام الشاعر من صوت وجدانه (könlünün) فحسب، بل من مصير شعبه أيضاً." },
        { target: "Bu əsərdə insan təfəkkürünün dərin qatları ustalıqla işıqlandırılır.", ar: "تُسلَّط الأضواء ببراعة في هذا العمل على الطبقات العميقة للفكر الإنساني." },
      ],
      mistakes: [
        { wrong: "Kardioloq xəstənin könlünü müayinə etdi. (استعمال كلمة وجدانية لعضو طبي)", right: "Kardioloq xəstənin ürəyini müayinə etdi.", whyAr: "الطب والفيزياء يستخدمان الكلمة التركية الدقيقة (ürək)، بينما يُترك (könül/qəlb) للأدب والمشاعر." },
      ],
      quiz: [
        {
          promptAr: "أي مفردة تناسب السياق الطبي التشريحي (جراحة القلب)؟",
          options: ["ürək əməliyyatı", "könül əməliyyatı", "əzəmət əməliyyatı", "kəlam əməliyyatı"],
          answerIndex: 0,
          explanationAr: "تستعمل ürək للعضو التشريحي الحسي، بينما könül خاصة بالمجال العاطفي والروحي.",
        },
      ],
    },
    {
      id: "az-c2-inversion-poetic-syntactic-focus",
      level: "C2",
      titleAr: "البؤرة المنطقية والقلب الشعري البليغ (İnversiya və Məntiqi vurğu)",
      titleTarget: "Cümlədə söz sırası, məntiqi vurğu və inversiya",
      summaryAr: "كسر رتابة SOV في النثر الإبداعي والخطب المؤثرة عبر تأخير الفاعل أو المفعول بعد الفعل وتقديم البؤرة.",
      formulas: [
        { labelAr: "البؤرة قبل الفعل", pattern: "المعلومة الجديدة المؤكدة تُحشر مباشرةً قبل الفعل: Mən Bakıya DÜNƏN gəlmişəm (الأمس تحديداً!)" },
        { labelAr: "القلب الشعري والخطابي (İnversiya)", pattern: "تقديم الفعل لصدر الجملة للشدة العاطفية: Yaşasın azadlıq! · Çatdıq nəhayət doğma yurda!" },
      ],
      explanationAr: [
        "في أذربيجان يُسمى العنصر المقدم بعد الفعل في جملة مقلوبة (əlavə / inversiya). ورغم أن الورقة الأكاديمية تلتزم صرامة (الفاعل أولاً والفعل آخراً)، فإن القصيدة والخطبة والرواية تستمد طاقتها الإيقاعية من تقديم الفعل في الصدر: Eşidirsənmi məni, ey dağlar?",
        "لاحظ أن أداة النبر الصوتي في النطق تقع على الكلمة التي تسبق الفعل مباشرةً إذا أبقيتَ الترتيب الطبيعي، فتغير معنى السؤال الضمني تماماً.",
      ],
      examples: [
        { target: "Bu əlyazmanı arxivdən məhz professor Əliyev tapıb üzə çıxardı.", ar: "لقد عثر على هذه المخطوطة في الأرشيف وأخرجها للعلن البروفيسور علييف تحديداً." },
        { target: "Unudulmaz o günlər, qalar əbədi yaddaşlarda!", ar: "لن تُنسى تلك الأيام، وستبقى خالدةً في الذاكرة إلى الأبد! (أسلوب شعري مقلوب)" },
      ],
      mistakes: [
        { wrong: "استخدام القلب الشعري (Gəldim mən evə) داخل نص قانوني أو عقد بيع.", right: "قصر القلب البلاغي على الشعر والخطابة والحوار الانفعالي، وحفظ SOV في الوثائق.", whyAr: "السجل الرسمي الأذربيجاني يلتزم بنهاية الجملة بالفعل." },
      ],
      quiz: [
        {
          promptAr: "إذا أردتَ تأكيد أن (أخاك هو من اشترى الهدية لا شخص آخر)، أين تضع كلمة qardaşım؟",
          options: ["Hədiyyəni dünən QARDAŞIM aldı.", "Qardaşım hədiyyəni dünən aldı.", "Aldı qardaşım hədiyyəni dünən.", "Dünən hədiyyəni qardaşım deyil aldı."],
          answerIndex: 0,
          explanationAr: "الموضع الذي يسبق الفعل مباشرة (قبل aldı) هو موقع البؤرة المنطقية المؤكَّدة في التركيب الأذربيجاني.",
        },
      ],
    },
    {
      id: "az-c2-idioms-frazeoloji-birlesmeler",
      level: "C2",
      titleAr: "التعابير الاصطلاحية الثابتة والأمثال الفلسفية (Frazeoloji birləşmələr və atalar sözləri)",
      titleTarget: "Frazeologiya və atalar sözlərinin sintaksisi",
      summaryAr: "إثراء الكلام والمقال بالكنايات الفعلية المركبة غير القابلة للترجمة الحرفية وتجنب تفكيكها النحوي.",
      formulas: [
        { labelAr: "كنايات فعلية شائعة", pattern: "gözə gəlmək (يُصاب بالعين) · ürəyi yerinə gəlmək (يطمئن باله) · dilə gəlmək (ينطق أخيراً)" },
        { labelAr: "حكم شعبية بليغة", pattern: "Dəmiri isti-isti döyərlər (اطرق الحديد وهو ساخن) · Yeddi ölç, bir biç (قِس سبع مرات واقطع مرة)" },
      ],
      explanationAr: [
        "الكنايات الاصطلاحية (Frazeologizmlər) في الأذربيجانية وحدات معنوية مغلقة لا يجوز إبدال مفردتها بمرادف! مثلاً تقول (ağzına su alıb oturmaq = صمت صمتاً مطبقاً)، ولا يجوز أن تبدل su بـ çay أو şirə وإلا ضاع المعنى المجازي تماماً!",
        "كثير منها يعتمد على أفعال الحواس (baş, göz, əl, ürək, dil) مثل: əldən düşmək (يخور قواه من التعب)، göz yummaq (يغضّ الطرف متساهلاً)، başa düşmək (يفهم).",
      ],
      examples: [
        { target: "Xəbəri eşidən kimi ana rahat nəfəs aldı və ürəyi yerinə gəldi.", ar: "فور سماع الخبر تنفّستِ الأمُّ الصعداءَ واطمأنّ قلبُها." },
        { target: "Bu kiçik nöqsanlara göz yummaq olmaz, məsələni kökündən həll etmək lazımdır.", ar: "لا ينبغي غضّ الطرف عن هذه النواقص الصغيرة، بل يجب حل المسألة من جذورها." },
      ],
      mistakes: [
        { wrong: "Gözünü qapamaq (ترجمة حرفية للإغلاق بدل غض الطرف).", right: "Göz yummaq (إغماض/غض الطرف مجازياً).", whyAr: "التعبير الاصطلاحي يستعمل حصراً الفعل yummaq لا qapamaq." },
      ],
      quiz: [
        {
          promptAr: "ما المعنى المجازي للعبارة الأذربيجانية الأصيلة (əldən düşmək — سقط من اليد)؟",
          options: ["أُنهك تماماً وخارت قواه", "أضاع مفاتيحه في الشارع", "أصبح غنياً فجأة", "غضب وصرخ بصوت عالٍ"],
          answerIndex: 0,
          explanationAr: "العبارة الاصطلاحية əldən düşmək تعني الإعياء والإرهاق الشديد.",
        },
      ],
    },
    {
      id: "az-c2-nuanced-conjunctions-correlatives",
      level: "C2",
      titleAr: "التناظر الدقيق للروابط الثنائية العالية: Həm...həm də, İstər...istərsə də, Nəinki...hətta",
      titleTarget: "Mürəkkəb bağlayıcılar və üslubi balans",
      summaryAr: "بناء الحجج المتوازنة والتدرج التصاعدي في النصوص القانونية والنقدية بالروابط المزدوجة المتقنة.",
      formulas: [
        { labelAr: "سواءً... أم...", pattern: "istər + عنصر1، istərsə də + عنصر2 (İstər elm, istərsə də incəsənət sahəsində)" },
        { labelAr: "ليس فقط... بل حتى...", pattern: "nəinki + عنصر1، hətta / həm də + عنصر2" },
        { labelAr: "ما دام / طالما أن", pattern: "madam ki... · bir halda ki... (حيث إنّه/بما أن)" },
      ],
      explanationAr: [
        "ننتبه عند الربط بـ (nəinki... həm də) إلى أن الفعل يتطابق مع العنصر الأقرب إليه أو يجمع الطرفين، وإذا كان التدرج سلبياً فلا نجمع أداتي نفي خاطئتين؛ مثلاً: Bu nəinki kömək etdi, əksinə vəziyyəti daha da çətinləşdirdi.",
        "كما يعشق الأسلوب الخطابي التناظر بـ (bir tərəfdən..., digər tərəfdən isə...) لوزن الإيجابيات والسلبيات بميزان موضوعي رفيع.",
      ],
      examples: [
        { target: "İstər yerli mütəxəssislər, istərsə də xarici ekspertlər bu təşəbbüsü yüksək qiymətləndirdilər.", ar: "سواء المختصون المحليون أم الخبراء الأجانب، قدّر الجميع هذه المبادرة تقديراً عالياً." },
        { target: "Bir halda ki bütün şərtlər razılaşdırılıb, sazişi imzalaya bilərik.", ar: "وبما أن جميع الشروط قد تم الاتفاق عليها، فيمكننا توقيع الاتفاقية." },
      ],
      mistakes: [
        { wrong: "İstər yazda, və istərsə də qışda. (حشر حرف العطف və مع istər)", right: "İstər yazda, istərsə də qışda.", whyAr: "الرابط المتناظر (istər... istərsə də) يربط الطرفين مباشرة بفاصلة ولا يتوسطه حرف العطف və." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال التناظري السليم لجملة (ليس هذا المقال مفيداً فحسب، بل هو شائق أيضاً):",
          promptTarget: "Bu məqalə ___ faydalıdır, ___ çox maraqlıdır.",
          options: ["nəinki / həm də", "istər / həm", "nə / nə də", "madam / amma"],
          answerIndex: 0,
          explanationAr: "الاقتران التصاعدي (ليس فحسب... بل أيضاً) يُركَّب بـ nəinki ... həm də (أو təkcə ... deyil, həm də).",
        },
      ],
    },
  ],
};
