import type { LanguageGrammarCurriculum } from "./types";

export const VI_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "vi",
  nameAr: "الفيتنامية",
  nativeName: "Tiếng Việt",
  flag: "🇻🇳",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الفيتنامية الكامل من A1 إلى C2: نظام النغمات الست وأهميته الدلالية، الضمائر القرابية (xưng hô) حسب العمر، مؤشرات الزمن (đã, đang, sẽ)، أدوات التصنيف العددي (loại từ)، الأفعال الاتجاهية المكمّلة، والتراكيب الأدبية الصينية-الفيتنامية (Hán-Việt).",
  rules: [
    // ==================== A1 ====================
    {
      id: "vi-a1-svo-no-inflection",
      level: "A1",
      titleAr: "الجملة الأساسية (SVO) وفعل الكينونة (Là) مع الأسماء فقط",
      titleTarget: "Câu cơ bản & Động từ 'là'",
      summaryAr: "الفعل الفيتنامي ثابت لا يتغير أبداً، وكلمة là لا تُستخدم قبل الصفات!",
      formulas: [
        { labelAr: "مع اسم", pattern: "فاعل + là + اسم (Tôi là sinh viên = أنا طالب)" },
        { labelAr: "مع صفة (بدون là!)", pattern: "فاعل + (rất) + صفة (Cô ấy rất vui = هي سعيدة جداً)" },
      ],
      explanationAr: [
        "الفيتنامية لغة تحليلية صرفاً: الكلمات لا تتصرف أبداً حسب الشخص أو العدد أو الزمن.",
        "خطأ شهير للمبتدئين وضع (là) قبل الصفة! كلمة (là) تعادل (يكون) أمام الأسماء والتعريفات فقط (Hà Nội là thủ đô)، أما الصفات فتعمل كأفعال وصفية مباشرة: (Nhà này đẹp = هذا البيت جميل).",
      ],
      examples: [
        { target: "Tôi là bác sĩ. Hôm nay tôi rất bận.", ar: "أنا طبيب. اليوم أنا مشغول جداً." },
        { target: "Phở này ngon lắm!", ar: "حساء الفو هذا لذيذ جداً!" },
      ],
      mistakes: [
        { wrong: "Anh ấy là cao.", right: "Anh ấy cao (أو rất cao).", whyAr: "الصفات في الفيتنامية لا تُسبق بـ là." },
      ],
      quiz: [
        {
          promptAr: "اختر الترجمة السليمة لـ (الجو اليوم حار جداً — nóng = حار):",
          promptTarget: "Hôm nay trời ___.",
          options: ["rất nóng", "là rất nóng", "rất là nóng là", "nóng là"],
          answerIndex: 0,
          explanationAr: "الصفة nóng تُسبق بـ rất (جداً) دون وضع là قبلها.",
        },
      ],
    },
    {
      id: "vi-a1-kinship-pronouns",
      level: "A1",
      titleAr: "نظام الضمائر القرابية (Xưng hô) حسب العمر والمكانة",
      titleTarget: "Đại từ nhân xưng (Tôi, Anh, Chị, Em, Bác)",
      summaryAr: "اختيار الضمير الصحيح لنفسك وللمخاطَب بحسب الفارق العمري في المجتمع الفيتنامي.",
      formulas: [
        { labelAr: "مع الغرباء / رسمي", pattern: "tôi (أنا) · bạn (أنتَ للصديق المساوي في العمر)" },
        { labelAr: "القرابة الاجتماعية", pattern: "anh (أخ أكبر) · chị (أخت كبرى) · em (أصغر منك) · chú/cô (عم/عمة) · ông/bà (جد/جدة)" },
      ],
      explanationAr: [
        "نادر ما يستخدم الفيتناميون (tôi / bạn) مع المقربين أو الأكبر سناً؛ بل يخاطب الأصغرُ الأكبرَ بـ (anh/chị) ويسمي نفسه (em): (Em chào anh ạ! = مرحباً أخي الأكبر!).",
        "وللإشارة إلى الجمع (هم / نحن)، نضيف كلمة (các) قبل أسماء القرابة (các bạn = أنتم يا أصدقاء)، أو (chúng tôi = نحن حصرياً / chúng ta = نحن شاملة للمستمع).",
      ],
      table: {
        titleAr: "دليل اختيار الضمير حسب العمر",
        headers: ["الموقف", "كيف تسمي نفسك", "كيف تخاطب الطرف الآخر"],
        rows: [
          ["زميل مساوٍ بالعمر", "tôi / mình", "bạn"],
          ["شخص أكبر منك بقليل", "em", "anh (ذكر) / chị (أنثى)"],
          ["شخص أصغر منك", "anh / chị", "em"],
          ["رجل/امرأة في سن الوالدين", "cháu / con", "chú / cô (أو bác إذا أكبر من والديك)"],
        ],
      },
      examples: [
        { target: "Chào chị, em tên là Lan. Rất vui được gặp chị.", ar: "مرحباً أختي الكبرى، اسمي لان. سررت جداً بلقائك." },
        { target: "Chúng ta đi ăn trưa nhé!", ar: "لنذهب لتناول الغداء (نحن وأنت) حسناً!" },
      ],
      mistakes: [
        { wrong: "مناداة أستاذك أو شخص أكبر سناً بـ bạn.", right: "خاطبه بـ thầy/cô (للمعلم) أو anh/chị/chú/bác.", whyAr: "استعمال bạn مع الأكبر سناً يبدو غير مهذب في الثقافة الفيتنامية." },
      ],
      quiz: [
        {
          promptAr: "تتحدث شابة عمرها 20 عاماً مع رجل عمره 28 عاماً باحترام وود، فكيف تشير إلى نفسها؟",
          promptTarget: "___ muốn hỏi đường ra ga tàu ạ.",
          options: ["Em", "Anh", "Bác", "Chúng ta"],
          answerIndex: 0,
          explanationAr: "المتكلمة أصغر سناً فتسمي نفسها em وتخاطبه بـ anh.",
        },
      ],
    },
    {
      id: "vi-a1-time-markers",
      level: "A1",
      titleAr: "مؤشرات الزمن (Đã, Đang, Sẽ, Mới, Sắp)",
      titleTarget: "Phó từ chỉ thời gian (đã, đang, sẽ, sắp)",
      summaryAr: "الدلالة على الماضي والمستمر والمستقبل عبر كلمات تأتي مباشرة قبل الفعل.",
      formulas: [
        { labelAr: "الترتيب", pattern: "الفاعل + đã (ماضٍ) / đang (مستمر الآن) / sẽ (مستقبل) / sắp (على وشك) + الفعل" },
        { labelAr: "ملاحظة طبيعية", pattern: "إذا وُجد ظرف زمان واضح مثل (hôm qua = أمس، ngày mai = غداً)، يجوز حذف đã/sẽ!" },
      ],
      explanationAr: [
        "لا يفرض النحو الفيتنامي تكرار (đã) متى ذُكر زمن ماضٍ صريح كـ (hôm qua): فقول (Hôm qua tôi đi chợ) طبيعي تماماً ومعتاد أكثر من إضافة đã، أما (đã) وحدها فتؤكد أن الحدث قد وقع وتم.",
        "كلمة (mới = للتو) وكلمة (sắp = على وشك) تمنحان دقة زمنية فورية رائعة.",
      ],
      examples: [
        { target: "Tôi đã ăn cơm rồi, bây giờ tôi đang uống trà.", ar: "لقد تناولتُ الطعام بالفعل، والآن أشرب الشاي." },
        { target: "Trời sắp mưa rồi, chúng ta mau về nhà thôi.", ar: "السماء على وشك أن تمطر، لنعد للبيت سريعاً." },
      ],
      mistakes: [
        { wrong: "Tôi ăn đã cơm.", right: "Tôi đã ăn cơm.", whyAr: "مؤشرات الزمن (đã, đang, sẽ) تأتي دائماً قبل الفعل الرئيسي لا بعده." },
      ],
      quiz: [
        {
          promptAr: "اختر مؤشر الزمن المناسب لمعنى (القطار على وشك الانطلاق):",
          promptTarget: "Tàu ___ chạy rồi!",
          options: ["sắp", "đã", "đang", "từng"],
          answerIndex: 0,
          explanationAr: "sắp تعني (على وشك الحدوث خلال لحظات).",
        },
      ],
    },
    {
      id: "vi-a1-negation-khong-chua",
      level: "A1",
      titleAr: "أدوات النفي والاسئلة الختامية (Không, Chưa, Không phải)",
      titleTarget: "Phủ định và Câu hỏi Yes/No",
      summaryAr: "الفرق بين النفي المطلق (không) و(لم بعد chưa) ونفي الأسماء (không phải).",
      formulas: [
        { labelAr: "نفي الفعل/الصفة", pattern: "فاعل + không + فعل/صفة | للنفي الماضي/الانتظار: chưa (لم... بعد)" },
        { labelAr: "نفي الاسم", pattern: "فاعل + không phải (là) + اسم (Đây không phải sách của tôi)" },
        { labelAr: "سؤال هل...؟", pattern: "[جملة خبرية] + không?  أو  ... đã [فعل] chưa?" },
      ],
      explanationAr: [
        "سؤال (هل) في الفيتنامية يُصنع بإضافة (không?) في نهاية الجملة تماماً (Bạn có thích cà phê không? = هل تحب القهوة؟)، أو بإضافة (chưa?) للسؤال عما إذا كان الحدث قد تم بالفعل.",
        "جواب السؤال بـ (không?) يكون بـ (Có / Dạ có = نعم) أو (Không = لا)، بينما جواب السؤال بـ (chưa?) يكون بـ (Rồi = نعم/تم) أو (Chưa = ليس بعد).",
      ],
      examples: [
        { target: "Bạn đã làm bài tập chưa? Dạ, em chưa làm xong.", ar: "هل أنجزت الواجب بعد؟ لا (تأدباً)، لم أنهِه بعد." },
        { target: "Hôm nay trời không lạnh, cũng không nóng.", ar: "اليوم الطقس ليس بارداً، وليس حاراً أيضاً." },
      ],
      mistakes: [
        { wrong: "Tôi không bác sĩ.", right: "Tôi không phải là bác sĩ.", whyAr: "نفي الاسم بعد là يتطلب không phải (là) ولا يُكتفى بـ không وحدها." },
      ],
      quiz: [
        {
          promptAr: "اختر الختام الصحيح للسؤال بمعنى (هل وصلتم بالفعل أم لم تصلوا بعد؟):",
          promptTarget: "Các bạn đã đến nơi ___?",
          options: ["chưa", "không", "phải", "rồi"],
          answerIndex: 0,
          explanationAr: "الاقتران التلقائي في الأسئلة الزمنية المسبوقة بـ đã هو الختام بـ chưa.",
        },
      ],
    },
    {
      id: "vi-a1-classifiers-cua",
      level: "A1",
      titleAr: "أدوات التصنيف (Loại từ: cái, con, chiếc) والإضافة (Của)",
      titleTarget: "Loại từ và Sở hữu cách với 'của'",
      summaryAr: "وضع المصنف الإجباري بين العدد والاسم، وحرف الملكية của.",
      formulas: [
        { labelAr: "العدّ والتخصيص", pattern: "عدد/هذا + مصنّف (cái / con / quyển / người) + اسم (hai con mèo = قطتان)" },
        { labelAr: "الملكية", pattern: "المملوك + của + المالك (xe của bố = سيارة أبي — يجوز حذف của أحياناً)" },
      ],
      explanationAr: [
        "عند عدّ أي اسم في الفيتنامية أو تخصيصه بـ (này = هذا / kia = ذلك)، يدخل المصنّف بينهما: (con) للكائنات الحية (con chó, con cá)، و(cái) للأشياء الجامدة العامة، و(quyển/cuốn) للكتب، و(chiếc) للمركبات والقطع الفردية، و(người) للبشر.",
        "الصفات تأتي دائماً بعد الاسم الموصوف، وأسماء الإشارة (này / đó / kia) تأتي في آخر العبارة الاسمية: (cái bàn gỗ mới này = هذه الطاولة الخشبية الجديدة).",
      ],
      examples: [
        { target: "Tôi có một con mèo trắng và hai quyển sách tiếng Việt.", ar: "لديّ قطة بيضاء وكتابان للغة الفيتنامية." },
        { target: "Chiếc điện thoại mới của anh ấy rất đắt.", ar: "هاتفه الجديد غالي الثمن جداً." },
      ],
      mistakes: [
        { wrong: "Hai mèo (بدون مصنف).", right: "Hai con mèo.", whyAr: "الحيوانات المعدودة في الفيتنامية تستلزم المصنف con بين العدد والاسم." },
      ],
      quiz: [
        {
          promptAr: "اختر المصنف الصحيح لعدّ الكتب والدفاتر:",
          promptTarget: "Trên bàn có ba ___ từ điển.",
          options: ["quyển / cuốn", "con", "quả", "bức"],
          answerIndex: 0,
          explanationAr: "الكتب والدفاتر والقواميس تأخذ المصنف quyển أو cuốn.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "vi-a2-directional-verbs",
      level: "A2",
      titleAr: "الأفعال الاتجاهية المكمّلة (Ra, Vào, Lên, Xuống, Đi, Lại)",
      titleTarget: "Động từ chỉ hướng (đi, lại, ra, vào, lên, xuống)",
      summaryAr: "إضافة دلالات الحركة والنتيجة لنهاية الفعل عبر الأفعال الاتجاهية.",
      formulas: [
        { labelAr: "حركة + اتجاه", pattern: "đi vào (يدخل) · đi ra (يخرج) · đi lên (يصعد) · đi xuống (ينزل)" },
        { labelAr: "نتيجة / اكتمال بعد الفعل", pattern: "tìm ra (يجد/يكتشف) · nhớ ra (يتذكر فجأة) · mua về (يشتري ويعود به)" },
      ],
      explanationAr: [
        "من أروع سمات الفيتنامية استخدام أفعال الاتجاه كظروف ونتائج بعد الفعل الأساسي! فـ (nhìn = ينظر)، لكن (nhìn ra = يكتشف/يميز بالنظر، nhìn lên = ينظر لأعلى).",
        "أفعال الاتجاه تُنبه أيضاً لموضع المتكلم: (đi) ابتعاد عن المتكلم، و(đến/lại) اقتراب من المتكلم، و(về) عودة للموطن أو البيت.",
      ],
      examples: [
        { target: "Mời anh đi vào trong nhà và ngồi xuống đây.", ar: "تفضل بالدخول إلى داخل البيت واجلس هنا." },
        { target: "Tôi vừa mới nhớ ra tên của anh ấy!", ar: "لقد تذكرتُ اسمه للتو!" },
      ],
      mistakes: [
        { wrong: "Mời vào trong! بدون وضع xuống مع ngồi عندما تطلب الجلوس.", right: "Ngồi xuống (اجلس للأسفل) · Đứng lên (قف للأعلى).", whyAr: "الأفعال الحركية الأساسية تقترن بالاتجاه الفيزيائي لها (ngồi xuống / đứng lên) بشكل اصطلاحي." },
      ],
      quiz: [
        {
          promptAr: "اختر المكمل الاتجاهي الذي يمنح معنى (يتذكّر فجأة / يكتشف — tìm / nhớ):",
          promptTarget: "Cuối cùng cảnh sát đã tìm ___ manh mối quan trọng.",
          options: ["ra", "xuống", "vào", "qua"],
          answerIndex: 0,
          explanationAr: "tìm ra تعني يكتشف أو يعثر على الحل (بروز النتيجة للخارج).",
        },
      ],
    },
    {
      id: "vi-a2-passive-bi-duoc",
      level: "A2",
      titleAr: "المبني للمجهول العاطفي: الإيجابي (Được) والسلبي (Bị)",
      titleTarget: "Câu bị động với 'được' và 'bị'",
      summaryAr: "تمييز المجهول في الفيتنامية حسب أثر الحدث: هل هو مفيد وسار أم ضار ومزعج؟",
      formulas: [
        { labelAr: "مجهول إيجابي/مرغوب (được)", pattern: "المتأثر + được + (الفاعل) + الفعل (Tôi được khen = مُدحتُ / حصلتُ على مديح)" },
        { labelAr: "مجهول سلبي/مكروه (bị)", pattern: "المتأثر + bị + (الفاعل) + الفعل (Xe tôi bị hỏng = تعطلّت سيارتي)" },
      ],
      explanationAr: [
        "لا تستخدم الفيتنامية صيغة مجهول محايدة جامدة؛ بل تصنف الأثر العاطفي على الفاعل: فـ (được) تأتي مع النجاح، والهدية، والمدح، والشفاء، والفرصة، بينما (bị) تأتي مع المرض، والسرقة، والرسوب، والتأخر، والأمطار المزعجة!",
        "تُستخدم (được) و(bị) حتى مع أفعال لازمة: (Tôi bị ốm = مرضتُ)، (Tôi được nghỉ phép = حظيتُ بإجازة).",
      ],
      examples: [
        { target: "Hôm qua tôi bị mất ví trên xe buýt, nhưng may mắn được một người trả lại.", ar: "أمس فُقدت محفظتي في الحافلة، لكن لحسن الحظ أعادها لي أحدهم." },
        { target: "Anh ấy được công ty cử đi công tác ở Nhật Bản.", ar: "تم إيفاده من قِبل الشركة في مهمة عمل إلى اليابان." },
      ],
      mistakes: [
        { wrong: "Tôi bị nhận giải thưởng lớn.", right: "Tôi được nhận giải thưởng lớn.", whyAr: "استلام جائزة كبرى أمر إيجابي فيأخذ được لا bị." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة المجهول المناسبة لخبرٍ سيء (تعرضتُ للتوبيخ من المدير):",
          promptTarget: "Sáng nay Nam ___ sếp phê bình vì đi làm muộn.",
          options: ["bị", "được", "nên", "vì"],
          answerIndex: 0,
          explanationAr: "التوبيخ أمر سلبي فيأخذ أداة المجهول bị.",
        },
      ],
    },
    {
      id: "vi-a2-comparisons-hon-nhat",
      level: "A2",
      titleAr: "المقارنة والتفضيل والتساوي (Hơn, Nhất, Bằng)",
      titleTarget: "So sánh hơn, so sánh nhất và so sánh bằng",
      summaryAr: "بناء درجات المقارنة والتفوق دون تغيير الصفة عبر đặt hơn / nhất / như.",
      formulas: [
        { labelAr: "المساواة", pattern: "أ + صفة + bằng / như + ب (Tôi cao bằng anh = أنا بطولك)" },
        { labelAr: "المقارنة", pattern: "أ + صفة + hơn + ب (Hà Nội lạnh hơn Sài Gòn)" },
        { labelAr: "التفضيل الأعلى", pattern: "صفة + nhất + (trong...) (đẹp nhất = الأجمل)" },
      ],
      explanationAr: [
        "المقارنة بالفيتنامية في غاية الوضوح: ضع (hơn) بعد الصفة عند وجود طرفين، و(nhất) بعد الصفة للتفضيل الأعلى.",
        "كلمة (hơn) تقترن أحياناً بـ (nhiều = بكثير) أو (một chút = بقليل): (Mùa hè nóng hơn mùa đông nhiều).",
      ],
      examples: [
        { target: "Quyển sách này hay hơn nhiều so với quyển trước.", ar: "هذا الكتاب أفضل بكثير مقارنةً بالكتاب السابق." },
        { target: "Đây là nhà hàng nổi tiếng nhất trong thành phố.", ar: "هذا أشهر مطعم في المدينة." },
      ],
      mistakes: [
        { wrong: "Anh ấy là nhất cao.", right: "Anh ấy cao nhất.", whyAr: "تأتي word hơn و nhất بعد الصفة لا قبلها." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة للمقارنة بمعنى (القهوة الفيتنامية أقوى من الشاي):",
          promptTarget: "Cà phê Việt Nam ___ trà.",
          options: ["đậm hơn", "hơn đậm", "nhất đậm", "bằng đậm"],
          answerIndex: 0,
          explanationAr: "تأتي كلمة hơn بعد الصفة (đậm = ثقيل/قوي): đậm hơn.",
        },
      ],
    },
    {
      id: "vi-a2-modal-verbs-can-phai-nen",
      level: "A2",
      titleAr: "أفعال الإمكان والضرورة والنصيحة (Có thể, Phải, Nên, Cần)",
      titleTarget: "Động từ tình thái (có thể, phải, nên, được)",
      summaryAr: "التمييز الدقيق بين (có thể) قبل الفعل و(được) بعد الفعل للاستطاعة والإذن.",
      formulas: [
        { labelAr: "الإمكان والإذن", pattern: "có thể + فعل  |  فعل + được (Tôi nói được tiếng Việt = أستطيع التحدث بالفيتنامية)" },
        { labelAr: "الضرورة والنصيحة", pattern: "phải (يجب إجباراً) · cần (يحتاج) · nên (ينبغي نصيحةً)" },
      ],
      explanationAr: [
        "استعمال فيتنامي أصيل وعميق: كلمة (được) عندما تقع في آخر الفعل (فعل + được) تعني القدرة أو الإذن! والنفي هو وضع (không) قبل الفعل، أو (không ... được): (Tôi không ngủ được = لا أستطيع النوم الآن!).",
        "انظر الفرق بين (Không nên hút thuốc = يُنصح ألا تدخن) و(Không được hút thuốc = ممنوع منعاً باتاً أن تدخن هنا!).",
      ],
      examples: [
        { target: "Bạn nên nghỉ ngơi sớm vì ngày mai chúng ta phải dậy lúc năm giờ.", ar: "ينبغي أن تستريح باكراً لأننا غداً يجب أن نستيقظ في الخامسة." },
        { target: "Xin lỗi, ở đây không được chụp ảnh.", ar: "عذراً، ممنوع التقاط الصور هنا." },
      ],
      mistakes: [
        { wrong: "Bạn không phải hút thuốc (بمعنى: ممنوع التدخين!).", right: "Bạn không được hút thuốc (أو Cấm hút thuốc).", whyAr: "không phải + فعل تعني (لستَ مضطراً لـ — لا بأس إن لم تفعل)، أما المنع الصارم فهو không được!" },
      ],
      quiz: [
        {
          promptAr: "ماذا تعني جملة (Bạn không phải trả tiền đâu)؟",
          promptTarget: "اختر المعنى الصحيح لـ không phải:",
          options: ["لا داعي لأن تدفع المال (لستَ مضطراً)", "ممنوع منعاً باتاً أن تدفع", "يجب أن تدفع حالاً", "دفع المال متاح هنا"],
          answerIndex: 0,
          explanationAr: "نفي phải بـ không phải يعني انتفاء الإلزام (لا يجب عليك)، بخلاف không được التي تعني المنع.",
        },
      ],
    },
    {
      id: "vi-a2-cause-effect-contrast-connectors",
      level: "A2",
      titleAr: "الروابط المزدوجة للسبب والنتيجة والتناقض (Vì... nên / Tuy... nhưng)",
      titleTarget: "Cặp quan hệ từ (Vì... nên, Tuy... nhưng, Nếu... thì)",
      summaryAr: "السمة التركيبية للفيتنامية في إغلاق جملة السبب بـ nên وجملة التناقض بـ nhưng.",
      formulas: [
        { labelAr: "السبب والنتيجة", pattern: "Vì / Bởi vì [السبب] , nên [النتيجة]" },
        { labelAr: "التناقض", pattern: "Tuy / Mặc dù [المانع] , nhưng [الحاصل]" },
        { labelAr: "الشرط", pattern: "Nếu [الشرط] , thì [الجواب]" },
      ],
      explanationAr: [
        "خلافاً للإنجليزية (التي تمنع الجمع بين because و so أو although و but)، الفيتنامية ترحّب بشدة وتُفضّل استخدام الزوجين معاً! فقول (Tuy trời mưa nhưng tôi vẫn đi làm = رغم أن السماء تمطر لكنني ما زلت أذهب للعمل) هو الصياغة الفيتنامية القياسية الأنيقة.",
        "كذلك تتعاون (càng ... càng ...) في التناسب التصاعدي: (Càng học càng thấy hay = كلما درستُ أكثر وجدتُه أمتع).",
      ],
      examples: [
        { target: "Vì đường rất tắc nên tôi đến muộn mười lăm phút.", ar: "بسبب أن الطريق مزدحم جداً، لذا وصلتُ متأخراً خمس عشرة دقيقة." },
        { target: "Mặc dù công việc rất bận, nhưng cô ấy vẫn dành thời gian đọc sách.", ar: "على الرغم من أن العمل مزدحم جداً، إلا أنها لا تزال تخصص وقتاً للقراءة." },
      ],
      mistakes: [
        { wrong: "ترجمة النصوص بـ Nhưng... vì... بشكل مبعثر مع نسيان nên.", right: "احترام الترتيب الثنائي الثابت Vì ... nên و Tuy ... nhưng.", whyAr: "استخدام الشريكين يمنح الجملة الفيتنامية توازناً منطقياً واضحاً." },
      ],
      quiz: [
        {
          promptAr: "اختر الشريك المكمل للجملة المبدوءة بـ (Mặc dù = رغم أن):",
          promptTarget: "Mặc dù giá hơi cao, ___ chất lượng sản phẩm rất tốt.",
          options: ["nhưng", "nên", "thì", "mà"],
          answerIndex: 0,
          explanationAr: "الثنائية القياسية للتناقض في الفيتنامية هي Mặc dù / Tuy ... nhưng.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "vi-b1-relative-ma-clauses",
      level: "B1",
      titleAr: "الجمل الموصولة وأدوات الوصل والربط (Mà / Người mà / Nơi mà)",
      titleTarget: "Mệnh đề quan hệ với 'mà' và kết hợp loại từ",
      summaryAr: "التمييز بين الجملة النعتية المباشرة وإدخال كلمة mà لوصل المفعول به والظرف.",
      formulas: [
        { labelAr: "نعت مباشر (الفاعل هو الموصوف)", pattern: "المصنّف + الاسم + [الفعل/الصفة] (Người đàn ông đứng kia = الرجل الواقف هناك)" },
        { labelAr: "مع mà (مفعول به / مكان / زمن)", pattern: "الاسم + mà + فاعل + فعل (Cuốn sách mà tôi mới mua = الكتاب الذي اشتريتُه للتو)" },
      ],
      explanationAr: [
        "غالباً لا تحتاج الفيتنامية لأي أداة موصول (who/which) عندما يكون الاسم هو الفاعل! فقط ضع الفعل بعد الاسم مباشرة (Người nói tiếng Việt rất giỏi = الشخص الذي يتحدث الفيتنامية بارع جداً).",
        "تظهر (mà) عندما يختلف الفاعل في جملة الصلة (ما فعلتُه أنا / المكان الذي زرتُه)، كما تُستعمل (mà) أحياناً بمعنى (لكنه/بل) للاستدراك السريع في الوسط.",
      ],
      examples: [
        { target: "Quán cà phê mà chúng ta hay ngồi đã chuyển sang phố khác.", ar: "المقهى الذي اعتدنا الجلوس فيه انتقل إلى شارع آخر." },
        { target: "Cô gái mặc áo dài trắng là chị gái của tôi.", ar: "الفتاة التي ترتدي زيّ أو داي الأبيض هي أختي الكبرى." },
      ],
      mistakes: [
        { wrong: "الترجمة الحرفية بوضع ai أو cái gì كاسم موصول (Người ai đứng kia).", right: "Người (mà) đứng kia / Cuốn sách (mà) tôi đọc.", whyAr: "أدوات الاستفهام (ai, gì, đâu) لا تُستخدم كأسماء موصولة بالفيتنامية إلا في صيغ التعميم مثل ai cũng..." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة الموصولية الطبيعية بمعنى (المدينة التي وُلدتُ فيها):",
          promptTarget: "Thành phố ___ tôi sinh ra rất yên bình.",
          options: ["nơi (أو mà) ...", "ai", "cái gì", "thế nào"],
          answerIndex: 0,
          explanationAr: "لوصل المكان في الجملة الفيتنامية نستخدم nơi أو mà بعد الاسم.",
        },
      ],
    },
    {
      id: "vi-b1-aspect-resultative-complements",
      level: "B1",
      titleAr: "المكملات النتيجية والتمامية للفعل (Xong, Hết, Mất, Được, Lại)",
      titleTarget: "Bổ ngữ kết quả (xong, hết, mất, được, lại)",
      summaryAr: "تحديد مدى اكتمال الفعل أو فقدانه أو بقائه بوضع مكمل نتيجي غني الدلالة بعده.",
      formulas: [
        { labelAr: "xong / hết", pattern: "làm xong (أنهى عمله) · ăn hết (أكل كله ولم يبقَ شيء) · bán hết (نفدت البضاعة)" },
        { labelAr: "mất (فقدان/أسف) vs lại (استرداد/إبقاء)", pattern: "quên mất (نسي كلياً) · giữ lại (أبقى عنده) · viết lại (أعاد كتابته)" },
      ],
      explanationAr: [
        "استعمال مكمل النتيجة يعطي كلامك طابعاً فيتنامياً أصيلاً تماماً: لا يكفي أن تقول (Tôi đọc quyển sách)، بل (Tôi đọc xong quyển sách rồi = فرغتُ من قراءة الكتاب)، أو (Đọc hết = قرأه من الجلدة للجلدة).",
        "لاحظ فرق موضع المفعول به: يمكن أن يسبق المكملُ المفعولَ به غالباً: (làm xong bài tập) أو (làm bài tập xong).",
      ],
      examples: [
        { target: "Xin lỗi, tôi quên mất tên địa chỉ rồi; bạn viết lại giúp tôi nhé.", ar: "عذراً، لقد نسيتُ اسم العنوان تماماً؛ اكتبْه لي مجدداً من فضلك." },
        { target: "Bọn trẻ đã ăn hết đĩa bánh và uống sạch nước cam.", ar: "أكل الأطفال طبق الحلوى كله وشربوا عصير البرتقال عن آخره." },
      ],
      mistakes: [
        { wrong: "Tôi quên hết (لحدثٍ واحد بسيط كاسم).", right: "Tôi quên mất rồi (للفقد السريع/السهو)، بينما hết للكميات والمتعدد.", whyAr: "mất ترتبط بالضياع المفاجئ لشيء واحد، أما hết فلنفاد كمية أو سلسلة أشياء." },
      ],
      quiz: [
        {
          promptAr: "اختر المكمل الذي يفيد (أعاد النظر / فعل الشيء مجدداً أو أبقى):",
          promptTarget: "Câu này chưa rõ, bạn hãy sửa ___ một chút nhé.",
          options: ["lại", "hết", "mất", "ra"],
          answerIndex: 0,
          explanationAr: "المكمل lại يعني إعادة التعديل أو الإرجاع لحالة سابقة أو تصحيحها.",
        },
      ],
    },
    {
      id: "vi-b1-indefinite-universal-pronouns",
      level: "B1",
      titleAr: "أدوات التعميم والاستفهام الشامل (Ai cũng / Gì cũng / Đâu cũng)",
      titleTarget: "Đại từ phiếm chỉ với '...cũng' và '...nào cũng'",
      summaryAr: "تحويل كلمات السؤال (من، ماذا، أين، متى) إلى عبارات تعميم (الجميع، كل شيء، في كل مكان).",
      formulas: [
        { labelAr: "كل / أيّ (إثبات)", pattern: "كلمة استفهام (ai, gì, đâu, bao giờ) + cũng + فعل (Ai cũng biết = الجميع يعرفون)" },
        { labelAr: "لا أحد / لا شيء (نفي)", pattern: "كلمة استفهام + cũng không/chưa + فعل (Không ai biết / Ai cũng không biết)" },
        { labelAr: "لا يهم أين/متى", pattern: "Bất cứ + أين/متى/كيف + nào (Bất cứ lúc nào = في أي وقت)" },
      ],
      explanationAr: [
        "قاعدة ذهبية تحول كلمات السؤال المألوفة إلى معانٍ شاملة: ضع (cũng = أيضاً) مباشرة بعد (ai = من ← الجميع)، (cái gì ← كل شيء)، (ở đâu ← في كل مكان)، (lúc nào ← في كل وقت).",
        "وفي النفي، أبلغ طريقة لقول (لا أحد يفهم) هي تقديم (Không ai hiểu) أو (Chẳng ai hiểu)؛ وللتنويع (Tôi không đi đâu cả = لم أذهب إلى أي مكان على الإطلاق).",
      ],
      examples: [
        { target: "Ở đất nước này, đi đâu cũng thấy quán cà phê và cây xanh.", ar: "في هذا البلد، أينما ذهبت ترى المقاهي والأشجار الخضراء." },
        { target: "Ai cũng muốn có một cuộc sống bình yên và hạnh phúc.", ar: "الجميع يتمنى أن ينعم بحياة هادئة وسعيدة." },
      ],
      mistakes: [
        { wrong: "Mọi người ai biết điều đó.", right: "Mọi người đều biết (أو Ai cũng biết).", whyAr: "كلمة đều تأتي مع mọi người، بينما كلمة cũng تأتي مع أدوات الاستفهام (ai, gì, đâu)." },
      ],
      quiz: [
        {
          promptAr: "اختر العبارة السليمة لمعنى (أيُّ يومٍ يناسبني / كل الأيام جيدة):",
          promptTarget: "___ cũng được, tùy bạn chọn nhé.",
          options: ["Ngày nào", "Mấy ngày", "Bao nhiêu ngày", "Cả ngày"],
          answerIndex: 0,
          explanationAr: "تركيب (اسم + nào + cũng) يعطي معنى التعميم الشامل (أي يوم كان).",
        },
      ],
    },
    {
      id: "vi-b1-causative-lam-khien-bat",
      level: "B1",
      titleAr: "أفعال السببية والإلزام (Làm cho, Khiến, Bắt, Cho phép)",
      titleTarget: "Cấu trúc sai khiến (làm cho, khiến, bắt, bảo)",
      summaryAr: "الفروق الدلالية الدقيقة بين التسبب العاطفي (khiến/làm)، والإكراه (bắt)، والسماح (cho).",
      formulas: [
        { labelAr: "جعلَ / سبّبَ (نفسياً/نتيجةً)", pattern: "فاعل/سبب + làm (cho) / khiến + مفعول + صفة/فعل (Tin này làm tôi rất vui)" },
        { labelAr: "أجبرَ / أمرَ", pattern: "فاعل + bắt + شخص + فعل (Cô giáo bắt học sinh viết lại bài)" },
        { labelAr: "سمحَ / تركَ", pattern: "فاعل + cho (phép) / để + شخص + فعل" },
      ],
      explanationAr: [
        "نفرق بوضوح بين السببية التلقائية أو العاطفية (làm cho / khiến: مثل البرد يجعلني مريضاً)، وبين الإجبار الواعي (bắt: المدير أجبر الفريق على العمل الإضافي)، وبين الطلب المهذب (nhờ = استعان بـ/طلب بلطف: Tôi nhờ anh ấy sửa máy = طلبتُ منه إصلاح الجهاز).",
        "استعمال (khiến) أكثر رصانة وأدبية من (làm cho).",
      ],
      examples: [
        { target: "Áp lực công việc kéo dài khiến anh ấy cảm thấy kiệt sức.", ar: "ضغط العمل المتواصل جعله يشعر بالإنهاك التام." },
        { target: "Bác sĩ không cho phép bệnh nhân uống nước lạnh.", ar: "لم يسمح الطبيب للمريض بشرب الماء البارد." },
      ],
      mistakes: [
        { wrong: "Mưa lớn bắt đường ngập.", right: "Mưa lớn làm (cho) / khiến đường bị ngập.", whyAr: "الفعل bắt يدل على الإجبار الإرادي على عاقل، ولا يُسند لغير العاقل كالأمطار!" },
      ],
      quiz: [
        {
          promptAr: "اختر الفعل الأنسب لمعنى (أمر/أجبر المدرب اللاعبين على الجري):",
          promptTarget: "Huấn luyện viên ___ các cầu thủ chạy thêm năm vòng.",
          options: ["bắt", "khiến", "giúp", "cho phép"],
          answerIndex: 0,
          explanationAr: "الإلزام والفرض من صاحب سلطة يأخذ الفعل bắt.",
        },
      ],
    },
    {
      id: "vi-b1-modals-particles-nhi-nhe-a",
      level: "B1",
      titleAr: "جزيئات النهاية والتنغيم الحواري (Ạ, Nhé, Nha, Nhỉ, Đấy, Thôi)",
      titleTarget: "Tiểu từ tình thái cuối câu (ạ, nhé, nhỉ, đâu, thôi)",
      summaryAr: "مفتاح الفيتنامية الطبيعية: كيف تغيّر كلمةٌ في آخر الجملة مستوى التهذيب والألفة والمشاعر.",
      formulas: [
        { labelAr: "ạ (للاحترام التام)", pattern: "تُضاف في آخر كل جملة للأكبر سناً أو الغرباء (Em cảm ơn anh ạ)" },
        { labelAr: "nhé / nha", pattern: "اقتراح ودي أو طلب لطيف (Đợi mình một chút nhé! = انتظرني لحظة)" },
        { labelAr: "nhỉ / đấy / thôi", pattern: "nhỉ (أليس كذلك؟) · đấy (تنبيه/معلومة) · thôi (هيا / فحسب)" },
      ],
      explanationAr: [
        "كلمة (ạ) وحدها في نهاية الجملة تنقل كلامك فوراً إلى درجة الاحترام الراقي مع الأكبر سناً أو الزبائن أو الأساتذة (في الشمال تُقال ạ وفي الجنوب dạ قبل الجملة غالباً).",
        "جزيء (nhỉ?) يطلب مشاركة الرأي بحميمية: (Hôm nay mát mẻ nhỉ? = الجو منعش اليوم، أليس كذلك؟)، بينما (thôi) في الآخر تعني حسم الموقف (Đi ngủ thôi! = هيا للنوم خلاص).",
      ],
      examples: [
        { target: "Bác ơi, cho cháu mua hai cân cam ạ.", ar: "يا عمي (تأدباً)، أعطني كيلوغرامين من البرتقال من فضلك." },
        { target: "Cuối tuần này mình đi xem phim nhé? Bộ phim đó hay lắm nhỉ!", ar: "في عطلة نهاية هذا الأسبوع لنذهب لمشاهدة فيلم، حسناً؟ ذلك الفيلم رائع جداً أليس كذلك!" },
      ],
      mistakes: [
        { wrong: "مناداة المدير أو الأستاذ بجملة خالية من ạ أو dạ تماماً.", right: "ختم الجملة بـ ạ (أو الابتداء بـ Dạ) لإظهار الاحترام.", whyAr: "إغفال جزيئات التهذيب في الحديث مع الأكبر سناً قد يُفهم كجفاء أو قلة احترام." },
      ],
      quiz: [
        {
          promptAr: "أي جزيء نهائي يعبّر عن اقتراح ودي أو طلب اتفاق لطيف (لنعد إلى البيت، حسناً؟):",
          promptTarget: "Muộn rồi, chúng mình về nhà ___?",
          options: ["nhé", "ạ không", "đâu", "chứ lị"],
          answerIndex: 0,
          explanationAr: "تأتي nhé في آخر الجمل لاقتراح لطيف أو وعد مع المخاطَب.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "vi-b2-conditionals-even-if-provided",
      level: "B2",
      titleAr: "صيغ الشرط المركب والافتراض المستحيل (Giá mà / Huống hồ / Miễn là)",
      titleTarget: "Câu điều kiện giả định và nhượng bộ nâng cao",
      summaryAr: "التمييز بين الشرط الافتراضي الحاضر والندم الماضي (Giá như) وبشرط أن (Miễn là).",
      formulas: [
        { labelAr: "لو كان... (حسرة/فرضية)", pattern: "Giá mà / Giá như + جملة , thì + đã ... rồi (لو كنتُ فعلتُ لكان كذا)" },
        { labelAr: "بشرط أن / إلا إذا", pattern: "miễn là (بشرط أن) · trừ khi (إلا إذا) · cho dù ... đi nữa (حتى لو كان)" },
      ],
      explanationAr: [
        "رغم عدم وجود تصريف زمني في الفيتنامية، تُميز الشرط الخيالي عن الواقعي باختيار الأداة: (Nếu) للشرط العام، و(Giá mà / Giá như) للتمني والندم على ما لم يقع! وغالباً ما يُعزَّز جواب الشرط الخيالي بـ (thì đã ... rồi).",
        "تعبير (Cho dù ... thế nào đi nữa = مهما يكن الحال) يقوي التحدي والإصرار في المقالات.",
      ],
      examples: [
        { target: "Giá như tôi học tiếng Việt sớm hơn thì bây giờ đã nói lưu loát rồi.", ar: "ليتني تعلمتُ الفيتنامية أبكر، إذن لكنتُ الآن أتحدث بطلاقة." },
        { target: "Tôi đồng ý tham gia, miễn là kế hoạch được chuẩn bị chu đáo.", ar: "أوافق على المشاركة، شريطة أن تُعدّ الخطة بعناية." },
      ],
      mistakes: [
        { wrong: "Miễn là nếu bạn đến...", right: "Miễn là bạn đến đúng giờ.", whyAr: "عبارة miễn là تغني وحدها عن إذا (nếu)." },
      ],
      quiz: [
        {
          promptAr: "اختر الأداة السليمة لمعنى (إلا إذا هطلت أمطار غزيرة):",
          promptTarget: "Lễ hội ngoài trời vẫn sẽ diễn ra, ___ trời mưa quá to.",
          options: ["trừ khi", "miễn là", "giá mà", "cho nên"],
          answerIndex: 0,
          explanationAr: "trừ khi تفيد الاستثناء الشرطي بمعنى (ما لم / إلا إذا).",
        },
      ],
    },
    {
      id: "vi-b2-han-viet-compounding",
      level: "B2",
      titleAr: "تركيب المفردات الصينية-الفيتنامية (Từ Hán-Việt) وترتيبها المعكوس",
      titleTarget: "Cấu trúc từ ghép Hán-Việt (trật tự ngược so với thuần Việt)",
      summaryAr: "إدراك السر البنيوي الذي يفسر لماذا تُعكس الصفة والمضاف في الألفاظ الفصحى والأكاديمية!",
      formulas: [
        { labelAr: "فيتنامي أصيل (اسم + صفة)", pattern: "nhà lớn (بيت كبير) · nước sạch (ماء نقي) · máy bay (طائرة)" },
        { labelAr: "صيني-فيتنامي (صفة/معدل + اسم!)", pattern: "đại học (جامعة ← كبير+علم) · tân sinh viên (طالب مستجد) · phi cơ (طائرة)" },
      ],
      explanationAr: [
        "نحو 60–70% من مفردات الفيتنامية الرسمية والصحفية والقانونية هي كلمات (Hán-Việt) المشتقة من الصينية الكلاسيكية؛ والفرق النحوي الذهبي هو أن الكلمات الفيتنامية الأصيلة تتبع ترتيب (الشيء أولاً ثم الوصف)، بينما كلمات Hán-Việt تتبع الترتيب المعكوس (الوصف أو المضاف أولاً ثم الاسم)!",
        "تأمل الأمثلة: (bệnh viện = مستشفى [مرض+مبنى] عكس nhà thương)، (quốc gia = أمة/دولة)، (nhân dân = الشعب)، (bất hợp pháp = غير قانوني باستخدام البادئة bất = غير / vô = بلا).",
      ],
      examples: [
        { target: "Các tân sinh viên vừa nhập học đang tham dự lễ khai giảng trang trọng.", ar: "الطلاب المستجدون الملتحقون للتو يحضرون حفل الافتتاح الرسمي المهيب.", noteAr: "tân = جديد سبقت sinh viên في تركيب Hán-Việt" },
        { target: "Hành vi vi phạm quy định là hoàn toàn bất hợp pháp.", ar: "يُعد سلوك مخالفة اللوائح غير قانوني تماماً." },
      ],
      mistakes: [
        { wrong: "Sinh viên tân / Hợp pháp bất.", right: "Tân sinh viên / Bất hợp pháp.", whyAr: "عناصر Hán-Việt مثل tân (جديد)، cựu (سابق)، bất (غير)، phản (مضاد)، siêu (فائق) تسبق الاسم والصفة." },
      ],
      quiz: [
        {
          promptAr: "أي تركيب يستخدم البادئة الصينية-الفيتنامية بمعنى (طالب سابق / خريج قديم — cựu)؟",
          promptTarget: "Hội ___ tổ chức gặp mặt hằng năm.",
          options: ["cựu sinh viên", "sinh viên cựu", "sinh viên là cũ", "cũ sinh viên"],
          answerIndex: 0,
          explanationAr: "كلمة cựu من نظام Hán-Việt لذا تتقدم على الاسم: cựu sinh viên.",
        },
      ],
    },
    {
      id: "vi-b2-formal-connectors-written",
      level: "B2",
      titleAr: "أدوات الربط التحريري والمنطقي (Tuy nhiên, Do đó, Ngược lại, Đồng thời)",
      titleTarget: "Từ nối học thuật và báo chí",
      summaryAr: "الانتقال المتقن بين الجمل والفقرات في التقارير والمقالات الفيتنامية المعيارية.",
      formulas: [
        { labelAr: "الاستدراك الرسمي", pattern: "Tuy nhiên, ... (ومع ذلك) · Song, ... (غير أن) · Ngược lại, ... (على النقيض)" },
        { labelAr: "النتيجة والتزامن", pattern: "Do đó / Vì vậy, ... (لذلك) · Đồng thời, ... (وفي الوقت نفسه)" },
      ],
      explanationAr: [
        "على عكس المحادثة التي تستعمل (nhưng / vì thế)، تفضل الصحافة والأوراق الأكاديمية البدء بـ (Tuy nhiên, ...) أو (Song, ...) أو (Do đó, ...) مع التزام وضع الفاصلة بعدها.",
        "كذلك تحل (nhằm + فعل = بهدف أن) و(dựa trên = بناءً على) محل العبارات البسيطة (để / theo) لإضفاء وزن مهني.",
      ],
      examples: [
        { target: "Kinh tế tăng trưởng nhanh; tuy nhiên, khoảng cách thu nhập vẫn là thách thức lớn.", ar: "ينمو الاقتصاد سريعاً؛ ومع ذلك، لا تزال فجوة الدخل تحدياً كبيراً." },
        { target: "Chính sách mới được ban hành nhằm khuyến khích đổi mới sáng tạo.", ar: "صدرت السياسة الجديدة بهدف تشجيع الابتكار والإبداع." },
      ],
      mistakes: [
        { wrong: "Tuy nhiên nhưng kết quả vẫn chưa rõ.", right: "Tuy nhiên, kết quả vẫn chưa rõ.", whyAr: "تغني tuy nhiên عن nhưng ولا تجتمعان في مستهل الجملة نفسها." },
      ],
      quiz: [
        {
          promptAr: "اختر الرابط الرسمي بمعنى (بهدف أن / من أجل) في سياق إداري:",
          promptTarget: "Dự án được triển khai ___ nâng cao chất lượng giáo dục.",
          options: ["nhằm", "tuy nhiên", "ngược lại", "do đó"],
          answerIndex: 0,
          explanationAr: "أداة الغاية الرسمية في الوثائق والأخبار هي nhằm (+ فعل).",
        },
      ],
    },
    {
      id: "vi-b2-topic-comment-fronting",
      level: "B2",
      titleAr: "تقديم المفعول وبنية الموضوع والتعليق (Đưa tân ngữ lên đầu câu)",
      titleTarget: "Cấu trúc Chủ đề – Bình luận (Topic-Comment)",
      summaryAr: "السمة التركيبية للفيتنامية في تصدير الموضوع إلى أول الجملة بـ (Còn, Về, Đối với).",
      formulas: [
        { labelAr: "تقديم الموضوع", pattern: "Về / Đối với [الموضوع] , [التعليق الكامل]" },
        { labelAr: "التعليق المباشر بالملكية", pattern: "Thành phố này khí hậu rất dễ chịu (هذه المدينةُ مناخُها لطيف جداً!)" },
      ],
      explanationAr: [
        "الفيتنامية لغة (بارزة الموضوع = Topic-Prominent)؛ أي يمكن أن تبدأ بالموضوع العام للجملة حتى لو لم يكن فاعلاً للفعل، ثم تذكر الجملة المعلّقة عليه: (Sách này thì tôi đọc rồi = هذا الكتابُ، لقد قرأتُه أنا بالفعل — دون أن يكون مبنياً للمجهول!).",
        "غالباً ما تُفصل كلمة (thì) بين الموضوع المصدَّر والتعليق عليه لتثبيت التوازن الإيقاعي.",
      ],
      examples: [
        { target: "Đối với vấn đề môi trường, mỗi cá nhân đều cần có trách nhiệm.", ar: "فيما يتعلق بقضية البيئة، ينبغي لكل فرد أن يتحمل مسؤوليته." },
        { target: "Món ăn này thì ngon thật, nhưng hơi cay đối với tôi.", ar: "أمّا هذا الطبق فلذيذ حقاً، لكنه حار بعض الشيء بالنسبة لي." },
      ],
      mistakes: [
        { wrong: "ترجمة المبتدأ المصدّر (Sách này tôi đọc rồi) كمجهول أو خطأ في الترتيب.", right: "هذه بنية طبيعية وأصيلة في الفيتنامية لإبراز الموضوع (Topic-Comment).", whyAr: "تقديم المفعول كموضوع ثم إلحاق الفاعل والفعل أمر معياري فصيح في الفيتنامية." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تستخدم بنية الموضوع والتعليق (Topic-Comment) بشكل سليم وطبيعي؟",
          promptTarget: "اختر الإجابة الأدق:",
          options: ["Chuyện đó thì tôi đã nghe nói từ lâu rồi.", "Tôi đã nghe nói thì chuyện đó.", "Chuyện đó được tôi nghe nói bởi lâu.", "Từ lâu đã chuyện đó nghe nói."],
          answerIndex: 0,
          explanationAr: "تقديم Chuyện đó متبوعاً بفاصل الموضوع thì ثم التعليق الكامل سليم وأصيل.",
        },
      ],
    },
    {
      id: "vi-b2-reported-speech-tenses",
      level: "B2",
      titleAr: "الكلام المنقول غير المباشر والحفاظ على الزمن (Tường thuật gián tiếp)",
      titleTarget: "Câu tường thuật (nói rằng, hỏi xem liệu...)",
      summaryAr: "نقل الأقوال والأسئلة والالتماس عبر (rằng / bảo / hỏi xem) وتعديل الضمائر القرابية فقط.",
      formulas: [
        { labelAr: "نقل الخبر", pattern: "قائل + nói (rằng) / cho biết (أفاد أن) + [القول بتعديل الضمير والزمن المرجعي]" },
        { labelAr: "نقل سؤال (هل)", pattern: "قائل + hỏi (xem) + [الجملة] + có ... không / hay không" },
      ],
      explanationAr: [
        "بما أن الفيتنامية بلا تصريف زمني، لا تحتاج تغييرات مثل (am → was)! كل ما يلزمك هو الحرص على ضبط الضمائر القرابية (xưng hô) بدقة، وتحويل علامات الزمن النسبية (hôm nay → hôm đó = في ذلك اليوم، ngày mai → ngày hôm sau = في اليوم التالي).",
        "لنقل سؤال غير مباشر يبدأ بـ (ما إذا...)، نستخدم غالباً (hỏi xem liệu ... có ... hay không).",
      ],
      examples: [
        { target: "Cô giáo dặn chúng em rằng ngày hôm sau phải nộp bài đúng hạn.", ar: "أوصتنا المعلمة أنه في اليوم التالي يجب تسليم الواجب في الموعد." },
        { target: "Anh ấy hỏi tôi xem liệu cuộc họp có bị hoãn hay không.", ar: "سألني عما إذا كان الاجتماع قد يتأجل أم لا." },
      ],
      mistakes: [
        { wrong: "Anh ấy hỏi tôi có đi không? (بإبقاء الضمير الخاطئ أو بدون صياغة التبعية الواضحة).", right: "Anh ấy hỏi tôi (xem) tôi có đi không.", whyAr: "يجب توضيح المرجع الشخصي للمفعول والفاعل داخل السؤال المنقول لتلافي اللبس." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة النقل الصحفية الرسمية بمعنى (صرّح / أفاد أن...):",
          promptTarget: "Người phát ngôn ___ dự án sẽ hoàn thành đúng tiến độ.",
          options: ["cho biết", "hỏi xem", "cấm rằng", "bị nói"],
          answerIndex: 0,
          explanationAr: "تُستخدم عبارة cho biết (أو tuyên bố rằng) بكثرة في الإعلام لنقل التصريحات الرسمية.",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "vi-c1-reduplication-la-lay",
      level: "C1",
      titleAr: "المضعفات الصوتية البليغة (Từ láy) لتنويع حدة الصفة",
      titleTarget: "Từ láy và Sắc thái biểu cảm",
      summaryAr: "ثروة الفيتنامية الموسيقية في تلطيف أو تكثيف الصفات والأفعال عبر تكرار الحرف أو القافية.",
      formulas: [
        { labelAr: "تخفيف الصفة (قليلاً / مائل إلى...)", pattern: "đỏ→đo đỏ (محمرّ قليلاً) · xanh→xanh xanh · buồn→buồn buồn" },
        { labelAr: "تقوية ومضاعفة موسيقية", pattern: "lấp lánh (متلألئ) · lung linh (ساحر متموج) · rực rỡ (باهر الإشراق) · bâng khuâng (شجن هادئ)" },
      ],
      explanationAr: [
        "تملك الفيتنامية آلاف الكلمات المضعفة (Từ láy) التي تخدُم الأدب والوصف الحسي؛ ومن عجائبها قاعدة النغمة: مضاعفة الصفة بتغيير النغمة إلى نغمة عالية أو مسطحة غالباً ما تُلطِّف الحدة! فـ (đẹp = جميل ← đèm đẹp = جميل نوعاً ما)، و(trắng = أبيض ← trăng trắng = مبيضّ قليلاً).",
        "بينما التضعيف المتباين مثل (sạch sẽ = نظيف مرتب، gọn gàng = أنيق منظم) يرفع درجة الاتساق والكمال الوصفي.",
      ],
      examples: [
        { target: "Buổi chiều thu man mác buồn với những chiếc lá vàng khe khẽ rơi.", ar: "أمسية خريفية ذات حزن رقيق، مع أوراق صفراء تتساقط بهدوءٍ وهمس." },
        { target: "Căn phòng được sắp xếp gọn gàng và sạch sẽ.", ar: "رُتّبت الغرفة بنظام وأناقة ونظافة تامة." },
      ],
      mistakes: [
        { wrong: "جمع كلمة rất (جداً) مع الصفة المخففة بالتكرار (مثل: rất đo đỏ).", right: "إما đỏ rực / rất đỏ (أحمر قانٍ)، أو hơi đo đỏ (محمر قليلاً).", whyAr: "مضعفات التخفيف (đo đỏ, lành lạnh) تخفف الشدة، لذا يتناقض معها ظرف التشديد rất." },
      ],
      quiz: [
        {
          promptAr: "ماذا يفيد تحويل الصفة (lạnh = بارد) إلى الصيغة المضعفة (lành lạnh)؟",
          promptTarget: "Trời sáng nay ___ rất dễ chịu.",
          options: ["برودة لطيفة خفيفة (منعشة)", "صقيع قارس جداً", "حر شديد", "انعدام البرد تماماً"],
          answerIndex: 0,
          explanationAr: "تكرار الصفة بهذه النغمة (lành lạnh) يلطّف المعنى إلى (بارد نوعاً ما / منعش).",
        },
      ],
    },
    {
      id: "vi-c1-idiomatic-four-syllable-chengyu",
      level: "C1",
      titleAr: "الحِكم والتراكيب الرباعية الموروثة (Thành ngữ 4 tiếng)",
      titleTarget: "Thành ngữ bốn chữ và lối nói đối xứng",
      summaryAr: "استعمال العبارات الفيتنامية والصينية-الفيتنامية ذات المقاطع الأربعة المتوازنة في الخطاب الرفيع.",
      formulas: [
        { labelAr: "التوازن المقطعي (أ ب ج د)", pattern: "đồng tâm hiệp lực (متحدو القلوب والقوى) · bình tĩnh tự tin (هادئ واثق)" },
        { labelAr: "الحِكم الفيتنامية الأصيلة", pattern: "đi một ngày đàng, học một sàng khôn (سافر يوماً تتعلم ملء غربال من الحكمة)" },
      ],
      explanationAr: [
        "تُزيِّن الفيتناميةُ الفصحى حُججها بمركبات رباعية متقابلة الإيقاع (Thành ngữ bốn chữ)، بحيث يقابل المقطعان الأولان المقطعَين الأخيرين نحوياً ومعنوياً، مثل (bán tín bán nghi = نصف مصدق ونصف شاك)، و(có trước có sau = وفيٌّ يحفظ المعروف).",
        "أغلب هذه المركبات يجمع جذور Hán-Việt المتوازنة (tận tâm tận lực = بكل إخلاص وتفانٍ).",
      ],
      examples: [
        { target: "Toàn thể nhân viên đã đồng tâm hiệp lực vượt qua giai đoạn khó khăn.", ar: "تكاتف جميع الموظفين بقلب واحد لتجاوز المرحلة الصعبة." },
        { target: "Nghe tin đó, ai nấy đều bán tín bán nghi.", ar: "عند سماع ذلك الخبر، تردد الجميع بين التصديق والشك." },
      ],
      mistakes: [
        { wrong: "عكس ترتيب المقاطع داخل العبارة الرباعية الثابتة.", right: "حفظ التسلسل الإيقاعي الثابت كما ورد في المعجم.", whyAr: "المركبات الرباعية مقيدة بالإيقاع الصوتي الفيتنامي (bằng/trắc) ولا يجوز قلبها." },
      ],
      quiz: [
        {
          promptAr: "ما معنى العبارة الرباعية (bán tín bán nghi)؟",
          promptTarget: "اختر التفسير الدقيق:",
          options: ["متردد بين التصديق والشك", "مؤمن يقيناً دون ريب", "منكر تماماً", "سريع التصديق"],
          answerIndex: 0,
          explanationAr: "bán = نصف، tín = تصديق، nghi = شك؛ أي متردد بين الأمرين.",
        },
      ],
    },
    {
      id: "vi-c1-nuanced-conjunctions-chi-can-mien",
      level: "C1",
      titleAr: "أدوات التدرج والحصر والمقابلة الجدلية (Huống chi, Thậm chí, Đằng này)",
      titleTarget: "Cấu trúc lập luận và đối chiếu tinh tế",
      summaryAr: "بناء الحجة المقنعة عبر التدرج الصاعد والهابط (ناهيك عن / بينما في الواقع...).",
      formulas: [
        { labelAr: "ناهيك عن / فما بالك بـ", pattern: "أ + còn ... nữa là / huống chi + ب (Người lớn còn khó, huống chi trẻ em)" },
        { labelAr: "في حين أن (نقداً)", pattern: "đáng lẽ ... , đằng này lại ... (كان المفترض كذا، أما الواقع ففعل كذا!)" },
      ],
      explanationAr: [
        "أداتا (nữa là) و(huống chi) تُبرزان التفاوت البليغ في المناظرات: (Ngay cả chuyên gia còn lúng túng, huống chi người mới học = حتى الخبير يرتبك، فما بالك بالمبتدئ!).",
        "كما تبرز ثنائية (Đáng lẽ phải ... nhưng đằng này lại ...) نقداً لاذعاً للفجوة بين ما كان ينبغي فعله وما جرى فعلاً.",
      ],
      examples: [
        { target: "Đọc hiểu văn bản chuyên ngành đã khó, huống chi là dịch thuật văn học.", ar: "قراءة النصوص التخصصية صعبة أصلاً، فكيف بالترجمة الأدبية!" },
        { target: "Đáng lẽ phải xin lỗi, đằng này anh ta lại đổ lỗi cho người khác.", ar: "كان الأجدر أن يعتذر، غير أنه على العكس ألقى باللوم على الآخرين." },
      ],
      mistakes: [
        { wrong: "الخلط بين chẳng những (ليس فقط) و huống chi (فما بالك).", right: "chẳng những ... mà còn (تجمع وتضيف)، بينما còn ... huống chi (تُبرز استحالة أو صعوبة أشد).", whyAr: "التمييز الدقيق بين التراكم الإضافي والتدرج الحجاجي يصنع بلاغة مستوى C1." },
      ],
      quiz: [
        {
          promptAr: "اختر الرابط الحجاجي بمعنى (فما بالك بـ / ناهيك عن):",
          promptTarget: "Tôi đi bộ mười phút còn thấy mệt, ___ chạy suốt một tiếng.",
          options: ["huống chi", "miễn là", "tuy nhiên", "đồng thời"],
          answerIndex: 0,
          explanationAr: "huống chi تقابل (فما بالك بـ / بالأحرى) بعد عبارة أسهل منها.",
        },
      ],
    },
    {
      id: "vi-c1-nominalization-su-viec-noi",
      level: "C1",
      titleAr: "الاسمية التجريدية (Sự, Việc, Cuộc, Nỗi, Niềm)",
      titleTarget: "Danh từ hóa (sự, việc, cuộc, nỗi, niềm)",
      summaryAr: "اختيار البادئة الاسمية الصحيحة لتحويل الأفعال والصفات إلى أسماء مجردة بدقة وجدانية.",
      formulas: [
        { labelAr: "sự vs việc", pattern: "sự (مفهوم/جودة/حالة: sự phát triển, sự thật) · việc (فعل/مهمة/نشاط: việc học tập, việc làm)" },
        { labelAr: "nỗi / niềm (للمشاعر!)", pattern: "nỗi buồn / nỗi nhớ (شعور سلبي/حنين) · niềm vui / niềm tin (مشاعر إيجابية/ثقة)" },
        { labelAr: "cuộc (أحداث/عمليات ممتدة)", pattern: "cuộc họp (اجتماع) · cuộc sống (حياة) · cuộc thi (مسابقة)" },
      ],
      explanationAr: [
        "لا تُجمع جميع الأسماء المشتقة تحت كلمة واحدة في الفيتنامية! فالمشاعر السلبية والهموم تأخذ (nỗi: nỗi sợ = الخوف، nỗi đau = الألم)، بينما الإيجابية تأخذ (niềm: niềm hy vọng = الأمل، niềm tự hào = الفخر).",
        "أما (sự) فللحقائق والمفاهيم المجردة والعمليات الشاملة، و(việc) للإشارة إلى القيام بعمل محدد أو إجراء إداري.",
      ],
      examples: [
        { target: "Việc bảo vệ môi trường đòi hỏi sự chung tay của toàn xã hội.", ar: "إن مهمة حماية البيئة تتطلب تكاتف المجتمع بأسره." },
        { target: "Niềm tin vào tương lai đã giúp họ vượt qua nỗi lo âu.", ar: "الإيمان بالمستقبل ساعدهم على تجاوز القلق." },
      ],
      mistakes: [
        { wrong: "Sự vui / Việc buồn (لا تُناسب المشاعر).", right: "Niềm vui (الفرح) / Nỗi buồn (الحزن).", whyAr: "المشاعر الوجدانية تتوزع بدقة بين niềm (الإيجابي) و nỗi (السلبي/الشجن)." },
      ],
      quiz: [
        {
          promptAr: "اختر البادئة الاسمية الأنسب لكلمة (hy vọng = أمل / tự hào = فخر):",
          promptTarget: "Đây là ___ tự hào lớn nhất của gia đình.",
          options: ["niềm", "nỗi", "cuộc", "việc"],
          answerIndex: 0,
          explanationAr: "الفخر والأمل والبهجة مشاعر إيجابية تُصاغ بـ niềm.",
        },
      ],
    },
    {
      id: "vi-c1-pragmatic-register-kinh-gui",
      level: "C1",
      titleAr: "السجل الرسمي والرسائل الإدارية والقانونية (Văn phong hành chính)",
      titleTarget: "Văn phong hành chính và thư tín trang trọng",
      summaryAr: "تراكيب المخاطبة الرسمية والاعتذار والتوصية في المستندات المؤسسية الفيتنامية.",
      formulas: [
        { labelAr: "الافتتاح الرسمي", pattern: "Kính gửi: ... (الموجه إليه باحترام) · Trân trọng thông báo (نعلن بكل تقدير)" },
        { labelAr: "الإشارة إلى ما سبق", pattern: "nêu trên (المذكور أعلاه) · đính kèm (مرفق) · theo quy định hiện hành (وفقاً للوائح السارية)" },
      ],
      explanationAr: [
        "تحذف اللغة الإدارية الفيتنامية جزيئات العفوية (nhé, nha, lắm) وتعتمد أفعال التوقير (kính mời = ندعو بكل احترام، trân trọng cảm ơn = نشكر بجزيل التقدير، đề nghị = نقترح/نطلب رسمياً).",
        "عند الحديث عن الجهة المتكلمة، يُستخدم (chúng tôi) أو اسم المؤسسة مباشرة (Ban Tổ chức = اللجنة المنظمة) لإضفاء الموضوعية التامة.",
      ],
      examples: [
        { target: "Kính gửi Quý khách hàng, chúng tôi trân trọng thông báo lịch nghỉ lễ.", ar: "إلى عملائنا الكرام، نعلن بكل تقدير عن جدول عطلة العيد." },
        { target: "Mọi hồ sơ xin vui lòng gửi về phòng nhân sự theo đúng thời hạn nêu trên.", ar: "يرجى إرسال كافة الملفات إلى قسم الموارد البشرية وفق الموعد المحدد أعلاه." },
      ],
      mistakes: [
        { wrong: "Gửi sếp thân yêu, tuần sau mình nghỉ nhé! (في خطاب رسمي).", right: "Kính gửi Ban Giám đốc, tôi xin phép nghỉ vào tuần tới.", whyAr: "المخاطبات الرسمية تستخدم صيغ Kính gửi و xin phép لا nhé." },
      ],
      quiz: [
        {
          promptAr: "اختر الافتتاح المهذب السليم لرسالة رسمية إلى شركة أو عميد كلية:",
          promptTarget: "___ Ban Giám hiệu nhà trường,",
          options: ["Kính gửi", "Chào nhé", "Thân gửi bạn", "Này"],
          answerIndex: 0,
          explanationAr: "Kính gửi هي الصيغة المعيارية المعتمدة لمخاطبة الهيئات والمدراء باحترام.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "vi-c2-nuanced-modal-particles-co-ma",
      level: "C2",
      titleAr: "الفروق المعنوية الميكروية لجزيئات النبرة (Cơ mà, Đâu có, Chẳng qua)",
      titleTarget: "Sắc thái tinh vi: cơ mà, đâu có, chẳng qua, âu cũng",
      summaryAr: "إدراك الدلالات النفسية والجدلية لمركبات النبرة الفيتنامية الأصيلة في السرد والحوار.",
      formulas: [
        { labelAr: "التصحيح اللطيف / الاستنكار", pattern: "đâu có (ليس أبداً كما تظن!) · cơ mà (لكن الواقع هو كذا — في آخر الجملة)" },
        { labelAr: "التفسير المختزل", pattern: "chẳng qua là (ليس إلا / في جوهره فقط) · âu cũng là (ولعل هذا أيضاً نوع من القدر/الطبيعي)" },
      ],
      explanationAr: [
        "هذه الجزيئات لا تقابلها كلمة واحدة في كثير من اللغات؛ فـ (cơ mà) تأتي بنبرة تذكير حنونة أو مصحِّحة: (Anh đã hứa rồi cơ mà! = لقد وعدتَني بالفعل، فكيف نسيت؟!).",
        "أما (đâu có!) فتُكذّب افتراضاً ضمنياً بأدب وخفة: (Tôi đâu có giận anh = لم أغضب منك أصلاً!)، بينما (chẳng qua chỉ là...) تكشف الدافع الحقيقي وراء ظاهر الكلام.",
      ],
      examples: [
        { target: "Tôi đâu có phản đối ý kiến của bạn, chỉ là muốn bổ sung thêm vài chi tiết thôi.", ar: "أنا لم أعترض على فكرتك أصلاً، كل ما في الأمر أنني أردتُ إضافة بعض التفاصيل فحسب." },
        { target: "Thất bại lần này âu cũng là bài học quý giá cho tất cả chúng ta.", ar: "لعل هذا الإخفاق هذه المرة هو بدوره درس ثمين لنا جميعاً." },
      ],
      mistakes: [
        { wrong: "خلط đâu (أين؟) بـ đâu có! (نفي بلاغي قاطع).", right: "Anh ấy đâu có biết! = إنه لا يعلم إطلاقاً!", whyAr: "وجود đâu قبل có أو في نهاية النفي يحولها إلى أداة نفي بلاغي قوي." },
      ],
      quiz: [
        {
          promptAr: "ماذا تعبّر جملة (Anh nói là sẽ giúp em cơ mà!)؟",
          promptTarget: "حدد النبرة البلاغية لـ cơ mà:",
          options: ["عتاب وتذكير لطيف بوعد أو حقيقة سابقة", "سؤال عن المكان", "أمر قاطع لا يقبل النقاش", "إعلان عن رحيل قريب"],
          answerIndex: 0,
          explanationAr: "تأتي cơ mà في الختام لتذكير المستمع بواقع أو التزام سبق منه.",
        },
      ],
    },
    {
      id: "vi-c2-literary-classical-prose-thay-vi",
      level: "C2",
      titleAr: "الأسلوب الأدبي الكلاسيكي وبنى التوازن الشعري (Biền ngẫu و Lục bát)",
      titleTarget: "Nghệ thuật đối xứng và văn phong văn học",
      summaryAr: "قراءة وتحليل بنى التناظر النغمي والتكرار البلاغي (Điệp ngữ) في الأدب الفيتنامي.",
      formulas: [
        { labelAr: "توازي الأضداد", pattern: "Tài cao phận thấp (موهبة عالية وحظ متواضع) · Đắc ý vong ngôn" },
        { labelAr: "التكرار الشعري التصاعدي", pattern: "Càng nhìn càng thấy... / Bao nhiêu ... bấy nhiêu ... (بقدر ما... بقدره...)" },
      ],
      explanationAr: [
        "يعتمد النثر والشعر الفيتنامي الكلاسيكي على التوازن الصوتي للنغمات المستوية (Bằng: بدون نغمة و نغمة huyền) مقابل النغمات المائلة (Trắc: بقية النغمات الأربع).",
        "وتضفي صيغة التناسب المتقابلة (Bao nhiêu ... bấy nhiêu ... = بقدر ما يكون هذا... يكون ذاك) جمالية حكيمة في الخطب والروايات مثل (Thương người bao nhiêu, thương mình bấy nhiêu).",
      ],
      examples: [
        { target: "Cuộc đời có lúc thăng lúc trầm, lòng người vì thế cũng lắm đổi thay.", ar: "في الحياة لحظات صعود ولحظات هبوط، وقلوب الناس لذلك كثيرة التقلب أيضاً." },
        { target: "Núi cao bao nhiêu, lòng quyết tâm vượt qua cũng lớn lao bấy nhiêu.", ar: "بقدر ما يكون الجبل شاهقاً، يكون عزمُنا على اجتيازه عظيماً مثله." },
      ],
      mistakes: [
        { wrong: "اختلال أجزاء المقابلة (thăng بدون مقابلها trầm).", right: "احترام الأقطاب المتوازية (thăng-trầm, vui-buồn, trước-sau).", whyAr: "البلاغة الفيتنامية تقوم على التوازن التام بين المتقابلات." },
      ],
      quiz: [
        {
          promptAr: "أكمل المقابلة التوازنية القياسية (Bao nhiêu ... bấy nhiêu):",
          promptTarget: "Cây cối cần ánh sáng bao nhiêu, con người cũng cần tri thức ___.",
          options: ["bấy nhiêu", "nhiêu đó", "từng ấy", "hơn nữa"],
          answerIndex: 0,
          explanationAr: "الشريك المتوازن التراثي لـ bao nhiêu هو bấy nhiêu.",
        },
      ],
    },
    {
      id: "vi-c2-synonym-register-pure-vs-han",
      level: "C2",
      titleAr: "التفريق الدقيق بين الجذور الفيتنامية الأصيلة والصينية-الفيتنامية",
      titleTarget: "Đối chiếu từ thuần Việt và từ Hán-Việt trong ngữ cảnh",
      summaryAr: "الاختيار بين المرادف الوجداني الحميمي (Thuần Việt) والمرادف العلمي/الجليل (Hán-Việt).",
      formulas: [
        { labelAr: "حميمي/واقعي (Thuần Việt)", pattern: "cha mẹ (أب وأم) · quê hương / làng xóm · chết (مات) · vợ chồng" },
        { labelAr: "رسمي/أدبي/جليل (Hán-Việt)", pattern: "phụ mẫu (الوالدان) · tổ quốc / giang sơn · hy sinh / từ trần · phu thê" },
      ],
      explanationAr: [
        "جمال الفيتنامية في المستوى C2 يكمن في هذه الثنائية المذهلة: كل مفهوم كبير له كلمتان؛ (đất nước) تبعث دفئاً شعبياً، و(tổ quốc) تمنح مهابة وطنية؛ (người chết) خبر مادي، بينما (người quá cố / tử nạn / hy sinh) تعكس التكريم أو المأساة.",
        "كذلك في المصطلحات القانونية لا نستخدم الكلمات المحكية العادية: فـ (quyền lợi = حقوق ومصالح)، و(nghĩa vụ = واجب قانوني)، و(trách nhiệm = مسؤولية).",
      ],
      examples: [
        { target: "Cha mẹ luôn mong con cái lớn khôn, còn đối với tổ quốc thì thế hệ trẻ phải làm tròn nghĩa vụ công dân.", ar: "الأبوان يرجوان دائماً لأبنائهما الرشد، وأما تجاه الوطن فعلى الجيل الشاب أداء واجبه المدني كاملاً." },
        { target: "Lễ truy điệu những người anh hùng đã hy sinh diễn ra trong không khí trang nghiêm.", ar: "أُقيم حفل تأبين الأبطال الذين ضحوا بأرواحهم في أجواء مهيبة." },
      ],
      mistakes: [
        { wrong: "Nữ hoàng đã chết hôm qua (استعمال كلمة جافة لشخصية رفيعة في خبر رسمي).", right: "Nữ hoàng đã băng hà / qua đời hôm qua.", whyAr: "يتطلب السجل الرفيع والصحفي انتقاء الأفعال الجليلة الملائمة للمقام." },
      ],
      quiz: [
        {
          promptAr: "اختر المرادف الحميمي الدافئ (Thuần Việt) لكلمة (فو ثي = الزوجان) عند الحديث عن العائلة اليومية:",
          promptTarget: "Hai ___ trẻ mới chuyển đến khu phố này.",
          options: ["vợ chồng", "phu thê", "nhân khẩu", "thân nhân"],
          answerIndex: 0,
          explanationAr: "vợ chồng لفظ فيتنامي أصيل ومألوف للحياة اليومية، بينما phu thê أدبي وتاريخي.",
        },
      ],
    },
    {
      id: "vi-c2-dialect-grammar-north-south",
      level: "C2",
      titleAr: "الفروق النحوية والمعجمية بين لهجتي الشمال (هانوي) والجنوب (سايغون)",
      titleTarget: "Biến thể ngữ pháp Bắc – Nam (Hà Nội vs TP.HCM)",
      summaryAr: "إدراك التنوعات الإقليمية الرفيعة وفهمها بسلاسة دون خلط في السياق المكتوب.",
      formulas: [
        { labelAr: "البدائل الشائعة", pattern: "الشمال: thế à? / làm gì thế? / đắt / ngõ / vâng  ←→  الجنوب: vậy hả? / làm gì vậy? / mắc / hẻm / dạ" },
        { labelAr: "أدوات نهي/تركيبة خاصة بالجنوب", pattern: "đừng có (لا تفعل!) · giùm (بدل hộ: ساعدني بـ) · hỏng/hư · kiếm (بدل tìm)" },
      ],
      explanationAr: [
        "يمتاز المتقن بمستوى C2 بفهم تام لكل من الشمال والجنوب والوسط (هيوي) مع الإبقاء على المعيار الموحد في الكتابة الرسمية. مثلاً كلمة (bảo = يطلب/يقول في الشمال) تقابلها (kêu = ينادي/يقول في الجنوب).",
        "كذلك جزيء الاحترام (vâng) في الشمال يقابله (dạ) في الجنوب (مع ملاحظة أن dạ شاملة وأوسع استخداماً في الجنوب حتى في بداية أي رد)، وكلمة (không) في النفي الاستنكاري الجنوبي قد تقترن بـ (đâu có / không có đâu).",
      ],
      examples: [
        { target: "الشمال: Anh đi đâu thế? Vâng, tôi ra đầu ngõ mua chút đồ.", ar: "إلى أين تذهب هكذا؟ نعم، أخرج لرأس الزقاق لأشتري بعض الأغراض." },
        { target: "الجنوب: Anh đi đâu vậy? Dạ, tôi đi kiếm giùm bạn cuốn sách.", ar: "إلى أين تذهب؟ نعم، أذهب لأبحث لصديقي عن كتاب." },
      ],
      mistakes: [
        { wrong: "خلط الكلمات العامية الجنوبية (مثل mắc/kiếm/kêu/vậy hả) في خطاب قانوني فيتنامي موحد.", right: "التزام المعيار الكتابي (đắt, tìm, bảo, thế à) في النصوص الموحدة واحترام التنوع في المحادثة.", whyAr: "فهم اللهجات ضروري للاستماع والمحادثة، بينما تحافظ الكتابة على الفصحى الموحدة." },
      ],
      quiz: [
        {
          promptAr: "ما المقابل الجنوبي الشائع في هو تشي منه لكلمة (hộ = لأجلي / ساعدني بـ)؟",
          promptTarget: "Bạn cầm giỏ này ___ mình một chút nhé.",
          options: ["giùm", "hẻm", "vâng", "chứ"],
          answerIndex: 0,
          explanationAr: "تستعمل اللهجة الجنوبية giùm حيث تستعمل الشمالية hộ (بمعنى خدمةً لي).",
        },
      ],
    },
    {
      id: "vi-c2-ellipsis-anaphora-discourse",
      level: "C2",
      titleAr: "الحذف السياقي الممنهج والإحالة الضميرية في الروايات والحوار المتقدم",
      titleTarget: "Tỉnh lược chủ ngữ và liên kết diễn ngôn",
      summaryAr: "التمكن من حذف الفاعل والمفعول المعلومين سياقياً مثل أهل اللغة دون إحداث غموض.",
      formulas: [
        { labelAr: "الحذف الأنيق للمعلوم", pattern: "Ăn chưa? — Ăn rồi! (بدون ضمائر إطلاقاً عند تساوي المقام السياقي)" },
        { labelAr: "حذف الفاعل في العطف التبعي", pattern: "Về đến nhà, [Ø] liền mở cửa sổ ra đón gió. (ما إن وصل للبيت حتى فتح النافذة)" },
      ],
      explanationAr: [
        "الإكثار من تكرار الضمائر (Tôi... tôi... tôi...) في كل جملة يجعل النص الفيتنامي يبدو مترجماً آلياً أو ركيكاً! في العربية نُسند الضمير المستتر، وفي الفيتنامية نُحذف الفاعل كلياً بمجرد ثبوته في سياق الفقرة أو عبر عبارة افتتاحية!",
        "كذلك تُستبدل الأسماء الطويلة أحياناً بالإحالة الظرفية (như vậy = هكذا، điều đó = ذلك الأمر، việc ấy = تلك المسألة) لتحقيق تماسك نصي متدفق.",
      ],
      examples: [
        { target: "Bước chân vào phòng, nhận thấy ánh đèn còn sáng, anh liền khẽ gọi tên em.", ar: "ولما خطا داخل الغرفة وأحسّ أن الضوء لا يزال ساطعاً، نادى اسمها بهدوء فوراً." },
        { target: "Nghe vậy, mọi người đều gật đầu tán thành.", ar: "وعند سماع ذلك، أومأ الجميع برؤوسهم موافقين." },
      ],
      mistakes: [
        { wrong: "Khi anh ấy bước vào, anh ấy thấy, rồi anh ấy gọi... (تكرار مفرط).", right: "Khi bước vào, thấy đèn sáng, anh ấy liền gọi...", whyAr: "إسقاط الفاعل المتكرر في الجمل التابعة والمتتابعة سرّ سلاسة السرد الفيتنامي الرفيع." },
      ],
      quiz: [
        {
          promptAr: "أي أسلوب يبدو أكثر فصاحة وطبيعية في الرواية الفيتنامية؟",
          promptTarget: "اختر الصياغة الأدبية الأسلس:",
          options: ["Đọc xong bức thư, cô khẽ mỉm cười rồi đặt xuống bàn.", "Khi cô ấy đọc xong bức thư, cô ấy khẽ mỉm cười, rồi cô ấy đặt nó xuống bàn.", "Cô ấy đọc bức thư rồi, sau đó cô ấy cười, đặt cái bức thư.", "Việc cô ấy đọc xong làm cô ấy mỉm cười rồi cô ấy đặt."],
          answerIndex: 0,
          explanationAr: "الإيجاز بحذف الفاعل والمفعول المكررين في السلسلة الواحدة يمنح تدفقاً طبيعياً رفيعاً.",
        },
      ],
    },
  ],
};
