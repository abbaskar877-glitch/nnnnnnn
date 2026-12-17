import type { LanguageGrammarCurriculum } from "./types";

export const MS_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "ms",
  nameAr: "الملايوية",
  nativeName: "Bahasa Melayu",
  flag: "🇲🇾",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الملايوية (تاتاباهاسا - Tatabahasa) الكامل من A1 إلى C2: نظام الضمائر الملكية والبلاط، الجمل الأساسية والمبني للمجهول بأنواعه، الزوائد الصرفية (Imbuhan meN-, ber-, ter-, di-, peN-, ke-...-an)، حروف الجر القياسية، وقواعد الإنشاء الرفيع.",
  rules: [
    // ==================== A1 ====================
    {
      id: "ms-a1-basic-sentence-kopula",
      level: "A1",
      titleAr: "الجملة الأساسية وأداتا الربط (Ialah و Adalah)",
      titleTarget: "Ayat Dasar dan Kata Pemeri (ialah / adalah)",
      summaryAr: "بناء الجمل الاسمية والفعلية في الملايوية والتمييز الدقيق بين ialah و adalah.",
      formulas: [
        { labelAr: "الجملة البسيطة", pattern: "الفاعل + الفعل/الصفة/المكان (Saya pelajar / Rumah ini cantik)" },
        { labelAr: "Kata Pemeri (توضيح رسمي)", pattern: "ialah + اسم (معادلة)  |  adalah + صفة / حرف جر (وصف/علاقة)" },
      ],
      explanationAr: [
        "لا تتطلب الملايوية تصريف الفعل بحسب الفاعل أو الزمن ولا تحتوي على تذكير وتأنيث نحوي.",
        "قاعدة ماليزية صارمة: في الجمل الرسمية تأتي (ialah) قبل الاسم فقط (Kuala Lumpur ialah ibu negara Malaysia)، بينما تأتي (adalah) قبل الصفة أو عبارة الجر فقط (Hadiah ini adalah untuk ibu).",
      ],
      examples: [
        { target: "Nama saya Ahmad dan saya berasal dari Melaka.", ar: "اسمي أحمد وأنا أنحدر من ملقا." },
        { target: "Encik Ali ialah guru besar, dan jawapan itu adalah tepat.", ar: "السيد علي هو مدير المدرسة، وتلك الإجابة صحيحة." },
      ],
      mistakes: [
        { wrong: "Kucing itu adalah haiwan kesayangan (حرفياً).", right: "Kucing itu ialah haiwan kesayangan.", whyAr: "بما أن الخبر (haiwan = حيوان) اسم، فيلزم استخدام ialah لا adalah وفق قواعد Tatabahasa Dewan." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة الربط الرسمية الصحيحة قبل عبارة الجر (untuk semua):",
          promptTarget: "Program ini ___ untuk semua pelajar.",
          options: ["adalah", "ialah", "merupakan", "iaitu"],
          answerIndex: 0,
          explanationAr: "تسبق adalah عبارات الجر والصفات، بينما ialah للأسماء فقط.",
        },
      ],
    },
    {
      id: "ms-a1-pronouns-social-register",
      level: "A1",
      titleAr: "الضمائر الشخصية ومستويات الاحترام (Saya, Aku, Anda, Beliau)",
      titleTarget: "Kata Ganti Nama Diri (Saya, Awak, Anda, Beliau)",
      summaryAr: "استخدام الضمير الملائم للسياق الاجتماعي والتمييز بين kita و kami و beliau.",
      formulas: [
        { labelAr: "المتكلم", pattern: "saya (مهذب للكل) · aku (للأصدقاء المقربين والدعاء)" },
        { labelAr: "المخاطب", pattern: "anda (رسمي/إعلامي) · awak / kamu (ألفة/طلاب) · tuan / puan (للتوقير)" },
        { labelAr: "الغائب المحترم", pattern: "beliau (للشخصيات المرموقة والوالدين والمعلمين) · dia / ia" },
      ],
      explanationAr: [
        "الضمير (beliau) خاص بالغائب المفرد ذي المكانة والاحترام كالمعلم أو القاضي أو الوالدين؛ ولا يُستعمل للمجرمين ولا للأطفال ولا لغير العاقل!",
        "تُميّز الملايوية بدقة بين (kita = أنا وأنت والمستمعون معاً) و(kami = مجموعتنا بدون المستمع).",
      ],
      examples: [
        { target: "Pengetua sekolah kami sangat rajin; beliau sentiasa tiba awal.", ar: "مدير مدرستنا مجتهد جداً؛ وهو (حفظه الله) يصل مبكراً دائماً." },
        { target: "Mari kita minum teh tarik bersama-sama!", ar: "هيا بنا (نحن وأنت) نشرب شاي تاريك معاً!" },
      ],
      mistakes: [
        { wrong: "Pencuri itu ditangkap dan beliau dibawa ke balai polis.", right: "Pencuri itu ditangkap dan dia dibawa ke balai polis.", whyAr: "الضمير beliau مخصص للتوقير والاحترام فقط؛ مع اللص نستخدم dia." },
      ],
      quiz: [
        {
          promptAr: "اختر الضمير الأنسب عند التحدث باحترام عن أستاذك الغائب:",
          promptTarget: "Profesor Hamid tiada hari ini kerana ___ menghadiri seminar.",
          options: ["beliau", "ia", "mereka", "awak"],
          answerIndex: 0,
          explanationAr: "لذكر الأستاذ أو المسؤول باحترام يُستعمل beliau.",
        },
      ],
    },
    {
      id: "ms-a1-negation-tidak-bukan",
      level: "A1",
      titleAr: "النفي بـ (Tidak و Bukan) والنهي بـ (Jangan / Usah)",
      titleTarget: "Kata Nafi: tidak, bukan, jangan",
      summaryAr: "متى تنفي بـ tidak ومتى تنفي بـ bukan، مع انتباه خاص لحالات الاستثناء.",
      formulas: [
        { labelAr: "tidak", pattern: "ينفي الأفعال والصفات (Saya tidak faham / Baju ini tidak mahal)" },
        { labelAr: "bukan", pattern: "ينفي الأسماء وعبارات الجر (Ini bukan pen saya / Dia bukan dari Kedah)" },
      ],
      explanationAr: [
        "بخلاف العفوية أحياناً، القاعدة الملايوية المعيارية تضع (bukan) قبل الأسماء وقبل حروف الجر: (Hadiah ini bukan untuk Ali).",
        "يجوز استخدام (bukan) لنفي فعل أو صفة فقط إذا أردت إثبات نقيضه بـ (tetapi / melainkan): (Dia bukan malas, tetapi kurang sihat = هو ليس كسولاً، بل مريض قليلاً).",
      ],
      examples: [
        { target: "Ini bukan bas ke lapangan terbang; jangan naik bas ini.", ar: "هذه ليست الحافلة المتجهة للمطار؛ لا تركب هذه الحافلة." },
        { target: "Cuaca hari ini tidak terlalu panas.", ar: "الطقس اليوم ليس حاراً جداً." },
      ],
      mistakes: [
        { wrong: "Dia tidak abang saya.", right: "Dia bukan abang saya.", whyAr: "كلمة abang (أخ) اسم، ونفي الاسم يكون بـ bukan دائماً." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة النفي قبل عبارة الجر (dari Malaysia):",
          promptTarget: "Pelancong itu ___ dari Malaysia, tetapi dari Singapura.",
          options: ["bukan", "tidak", "jangan", "belum"],
          answerIndex: 0,
          explanationAr: "عبارة الجر (dari Malaysia) تُنفى بـ bukan وفق قواعد الملايوية القياسية.",
        },
      ],
    },
    {
      id: "ms-a1-time-aspect-kata-bantu",
      level: "A1",
      titleAr: "الأفعال المساعدة للزمن والضرورة (Kata Bantu Aspek & Ragam)",
      titleTarget: "Kata Bantu (sudah, sedang, akan, boleh, mesti)",
      summaryAr: "تحديد الزمن (قد، الآن، سوف) والإمكانية والوجوب قبل الفعل دون تغيير جذره.",
      formulas: [
        { labelAr: "مساعدات الزمن (Aspek)", pattern: "telah / sudah (قد) · pernah (سبق أن) · sedang (الآن) · akan (سوف) · belum (لم بعد)" },
        { labelAr: "مساعدات المودال (Ragam)", pattern: "hendak / mahu (يريد) · boleh (مسموح) · dapat (قادر) · mesti / harus (يجب)" },
      ],
      explanationAr: [
        "تمييز لطيف في الملايوية بين (boleh) و(dapat): كلمة (boleh) تعني الإذن والسماح (Boleh saya masuk? = هل يُسمح لي بالدخول؟)، بينما (dapat) تعني القدرة الفعلية أو التمكن (Dia dapat berlari pantas = يستطيع الركض بسرعة).",
        "كلمة (telah) أكثر رسمية من (sudah) وكلاهما يفيد تحقق الفعل في الماضي.",
      ],
      examples: [
        { target: "Saya sudah makan, tetapi adik masih belum makan.", ar: "لقد أكلتُ بالفعل، لكن أخي الصغير لم يأكل بعد." },
        { target: "Boleh saya duduk di sini? Maaf, anda mesti menunggu giliran.", ar: "هل لي أن أجلس هنا؟ عذراً، يجب عليك انتظار دورك." },
      ],
      mistakes: [
        { wrong: "Sudahkan awak ke Pulau Pinang? (للسؤال عن الخبرة الحياتية).", right: "Pernahkah awak pergi ke Pulau Pinang?", whyAr: "السؤال عن تجربة سابقة في العمر يستعمل pernah لا sudah." },
      ],
      quiz: [
        {
          promptAr: "أي كلمة مساعدة تسأل عن الإذن المهذب (هل يُسمح لي بالسؤال؟):",
          promptTarget: "___ saya bertanya sesuatu, cikgu?",
          options: ["Boleh", "Sedang", "Pernah", "Telah"],
          answerIndex: 0,
          explanationAr: "طلب الإذن والترخيص يُصاغ بـ Boleh.",
        },
      ],
    },
    {
      id: "ms-a1-classifiers-penjodoh-bilangan",
      level: "A1",
      titleAr: "أدوات التصنيف العددي (Penjodoh Bilangan) وقانون DM",
      titleTarget: "Penjodoh Bilangan (buah, ekor, orang, helai, batang)",
      summaryAr: "الاقتران الإلزامي بين العدد واسم التصنيف المناسب لشكل المعدود وطبيعته.",
      formulas: [
        { labelAr: "البنية", pattern: "العدد + المصنّف (Penjodoh Bilangan) + الاسم (tiga buah kereta)" },
        { labelAr: "أبرز المصنفات", pattern: "orang (أشخاص) · ekor (حيوانات) · buah (مبانٍ/كتب/سيارات) · helai (ورق/ملابس) · batang (أقلام/طرق)" },
      ],
      explanationAr: [
        "في الملايوية الفصحى، لا نقول (dua kereta) مباشرة بل (dua buah kereta). وإذا كان العدد واحداً نختصره بالسابقة (se-): (seorang doktor، seekor kucing، sebuah buku).",
        "تأتي كلمة (beberapa = عدة) بنفس القاعدة متبوعة بمصنّف: (beberapa helai kertas = عدة أوراق).",
      ],
      examples: [
        { target: "Ibu membeli lima helai baju dan dua batang pen.", ar: "اشترت أمي خمسة قمصان وقلمين." },
        { target: "Beberapa orang murid sedang membaca di kantin.", ar: "عدة تلاميذ يقرؤون في المقصف." },
      ],
      mistakes: [
        { wrong: "Dua buah kucing dan tiga ekor buku.", right: "Dua ekor kucing dan tiga buah buku.", whyAr: "الحيوانات تأخذ ekor والأشياء الكبيرة والكتب تأخذ buah (أو naskhah للكتب/المجلات)." },
      ],
      quiz: [
        {
          promptAr: "اختر المصنّف السليم لقطعة قماش أو ورقة أو منشفة:",
          promptTarget: "Tolong berikan saya se___ tisu.",
          options: ["helai", "ekor", "batang", "orang"],
          answerIndex: 0,
          explanationAr: "الأشياء المسطحة الرقيقة كالأوراق والملابس والمناديل تأخذ helai.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "ms-a2-prepositions-di-ke-pada",
      level: "A2",
      titleAr: "الفرق الصارم بين حروف الجر (Di vs Pada و Ke vs Kepada و Dari vs Daripada)",
      titleTarget: "Kata Sendi Nama (di/pada, ke/kepada, dari/daripada)",
      summaryAr: "ضبط حروف الجر حسب طبيعة ما بعدها: مكان ملموس، زمان/شخص، أو مصدر مادي/معنوي.",
      formulas: [
        { labelAr: "في/عند", pattern: "di + مكان مادي (di sekolah)  |  pada + زمان أو كائن حي أو مجرد (pada pukul 8 / pada pendapat saya)" },
        { labelAr: "إلى", pattern: "ke + مكان أو زمان (ke pasar / dari pagi ke petang)  |  kepada + إنسان أو منظمة (kepada ibu)" },
        { labelAr: "من", pattern: "dari + مكان أو زمان أو اتجاه (dari Ipoh)  |  daripada + شخص، مقارنة، أو مادة خام (daripada kayu)" },
      ],
      explanationAr: [
        "هذا أحد أشهر اختبارات النحو الماليزي! تذكر أن (di) و(ke) و(dari) للمكان الملموس والزمان أحياناً؛ بينما (pada) للوقت المحدد والضمير البشري (ada pada saya = عندي)، و(kepada) للشخص المرسَل إليه، و(daripada) للأشخاص، والمادة المصنوع منها (meja daripada kaca)، والمقارنة (lebih tinggi daripada saya).",
        "لا تخلط بين كتابة حرف الجر (di) منفصلاً (di kedai) وبين بادئة المبني للمجهول (di-) المتصلة (dibeli).",
      ],
      table: {
        titleAr: "الاستعمال الصحيح لأزواج حروف الجر الملايوية",
        headers: ["المعنى", "للمكان والزمن المادي", "للشخص / المعنوي / المقارنة"],
        rows: [
          ["في / على", "di (di Johor, di meja)", "pada (pada hari Isnin, pada saya)"],
          ["إلى", "ke (ke pejabat, ke utara)", "kepada (kepada guru, kepada rakan)"],
          ["من", "dari (dari rumah, dari pagi)", "daripada (daripada Ahmad, daripada emas, lebih... daripada)"],
        ],
      },
      examples: [
        { target: "Saya menerima surat daripada kawan saya pada pukul sembilan pagi.", ar: "تسلمتُ رسالة من صديقي في الساعة التاسعة صباحاً." },
        { target: "Hadiah ini saya berikan kepada adik; kerusi itu diperbuat daripada kayu jati.", ar: "هذه الهدية أهديتها لأخي الصغير؛ وذلك الكرسي مصنوع من خشب الساج." },
      ],
      mistakes: [
        { wrong: "Saya menerima hadiah dari ayah saya.", right: "Saya menerima hadiah daripada ayah saya.", whyAr: "أخذ شيء من شخص يفرض استخدام daripada لا dari." },
      ],
      quiz: [
        {
          promptAr: "اختر حرف الجر القياسي قبل التوقيت أو اليوم (pada يوم الاثنين):",
          promptTarget: "Mesyuarat itu akan diadakan ___ hari Isnin.",
          options: ["pada", "di", "ke", "kepada"],
          answerIndex: 0,
          explanationAr: "الأزمنة والأيام والساعات تأخذ pada دائماً وليس di.",
        },
      ],
    },
    {
      id: "ms-a2-men-and-ber-prefixes",
      level: "A2",
      titleAr: "البادئتان الفعليتان (MeN- للمتعدي و Ber- للازم)",
      titleTarget: "Imbuhan Awalan MeN- dan Ber-",
      summaryAr: "التمييز بين الفعل المتعدي المبني للمعلوم وقوانين الإدغام، والفعل اللازم (ber-).",
      formulas: [
        { labelAr: "إدغام meN- (تسقط k, p, t, s)", pattern: "karang→mengarang · pilih→memilih · tolong→menolong · susun→menyusun" },
        { labelAr: "المضاعفة/مقطع واحد", pattern: "جذر مقطع واحد يأخذ menge-: mengecat (يدهن) · mengelap (يمسح) · mengetip" },
      ],
      explanationAr: [
        "البادئة (meN-) تشير لعمل موجه نحو مفعول به، مع إدغام الحروف الأربعة (k, p, t, s) في الصوت الأنفي الملائم. ميزة إملائية مهمة في الملايوية: الجذور ذات المقطع الواحد (مثل cat = دهان، bom = قنبلة، pos = بريد) تأخذ (menge-): (mengepos، mengebom)!",
        "أما (ber-) فتؤدي معنى الحركة الذاتية أو الملكية أو التبادل: (berjalan = يمشي، berkumpul = يجتمع، berbuah = يُثمر).",
      ],
      examples: [
        { target: "Pekerja itu sedang mengecat dinding manakala rakan sekerjanya berehat.", ar: "العامل يدهن الجدار الآن بينما زميله يستريح." },
        { target: "Kami menolong nenek menyusun bunga di halaman rumah.", ar: "نساعد الجدة في تنسيق الزهور في فناء المنزل." },
      ],
      mistakes: [
        { wrong: "Dia mencat pintu rumah.", right: "Dia mengecat pintu rumah.", whyAr: "الجذر cat أحادي المقطع، لذا يأخذ البادئة menge- ليصبح mengecat." },
      ],
      quiz: [
        {
          promptAr: "صُغ الفعل المتعدي الصحيح من الجذر (sapu = يكنس):",
          promptTarget: "Kakak sedang ___ lantai ruang tamu.",
          options: ["menyapu", "mensapu", "mesapu", "mengsapu"],
          answerIndex: 0,
          explanationAr: "يسقط حرف s الأول وتتحول البادئة إلى meny-: menyapu.",
        },
      ],
    },
    {
      id: "ms-a2-passive-type1-type2",
      level: "A2",
      titleAr: "المبني للمجهول للغائب (di-) وللمتكلم والمخاطَب (Ayat Pasif Diri Pertama/Kedua)",
      titleTarget: "Ayat Pasif (Kata Ganti Pertama, Kedua & Ketiga)",
      summaryAr: "قواعد بناء الجملة المجهولة حسب رتبة الضمير الفاعل دون الخلط بين الصيغتين.",
      formulas: [
        { labelAr: "الغائب (النوع 1: dia / beliau / اسم)", pattern: "مفعول + di + جذر + (oleh الفاعل) ← Bola itu ditendang oleh Ali" },
        { labelAr: "المتكلم والمخاطب (النوع 2: saya/kami/kita/awak/anda)", pattern: "مفعول + الضمير + جذر الفعل مباشرة! ← Bola itu saya tendang" },
      ],
      explanationAr: [
        "الخطأ رقم 1 في الملايوية هو وضع (di-) أو (oleh) مع ضمائر المتكلم والمخاطب: ممنوع تماماً قول (Buku itu dibaca oleh saya) أو (akan saya membacanya).",
        "الصواب: في ضمائر المتكلم والمخاطب يقف الضمير ملاصقاً للجذر المجرد بدون (di-) وبدون (meN-): (Surat itu telah kami hantar)، وإذا وُجد فعل مساعد (akan / mesti / telah) يقف قبل الضمير! (Kerja ini mesti anda siapkan).",
      ],
      examples: [
        { target: "Laporan tahunan itu telah disemak oleh pengurus pagi tadi.", ar: "تمت مراجعة التقرير السنوي من قِبل المدير صباح اليوم." },
        { target: "Semua syarat dalam kontrak itu telah saya baca dengan teliti.", ar: "جميع الشروط في ذلك العقد قد قرأتُها أنا بعناية." },
      ],
      mistakes: [
        { wrong: "Baju itu mesti dicuci oleh kamu (أو kamu mesti cuci).", right: "Baju itu mesti kamu cuci.", whyAr: "بما أن الفاعل مخاطَب (kamu)، يُحظر di- ويأتي المساعد mesti قبل الضمير مباشرة." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة المجهولة القياسية السليمة للفاعل (kami = نحن):",
          promptTarget: "اختر الصياغة المعيارية:",
          options: ["Masalah itu akan kami selesaikan segera.", "Masalah itu akan diselesaikan oleh kami.", "Masalah itu kami akan selesaikan.", "Masalah itu akan kami menyelesaikan."],
          answerIndex: 0,
          explanationAr: "المساعد akan يسبق الضمير kami ثم يأتي الجذر والمزيج الفعلي (selesaikan) بدون di- ولا meN-.",
        },
      ],
    },
    {
      id: "ms-a2-comparatives-superlatives",
      level: "A2",
      titleAr: "المقارنة والتفضيل والمبالغة (Lebih... daripada / Paling / Ter- / Amat)",
      titleTarget: "Kata Penguat dan Perbandingan",
      summaryAr: "ضبط أدوات التوكيد (amat, sangat, sungguh, sekali) ومعرفة ما يجتمع مع (-nya/ter-) وما لا يجتمع.",
      formulas: [
        { labelAr: "التقوية (Kata Penguat)", pattern: "أمامية (terlalu, paling, agak) · خلفية (sekali, benar, nian) · حرة (amat, sangat, sungguh)" },
        { labelAr: "انتبه للممنوع", pattern: "لا تجتمع paling أو ter- مع sekali! (خطأ: paling cantik sekali)" },
      ],
      explanationAr: [
        "تحكم الملايوية القياسية قانوناً دقيقاً لأدوات تقوية الصفة: فكلمات (paling / ter-) تأتي للتفضيل ولا تُتبع بـ (sekali) أبداً. أما الكلمات الحرة (amat, sangat, sungguh) فيجوز اجتماعها مع (sekali): (Cantik sungguh / Sangat cantik sekali — تجيزها الفصحى للمبالغة مع الحرة فقط، والأفصح الاكتفاء بواحدة).",
        "في المقارنة بين طرفين استخدم (daripada) دائماً: (Kereta ini lebih laju daripada kereta itu).",
      ],
      examples: [
        { target: "Menara ini paling tinggi di bandar raya, dan pemandangannya amat indah.", ar: "هذا البرج هو الأعلى في المدينة، ومنظره رائع جداً." },
        { target: "Soalan matematik kali ini lebih sukar daripada minggu lepas.", ar: "سؤال الرياضيات هذه المرة أصعب من الأسبوع الماضي." },
      ],
      mistakes: [
        { wrong: "Dialah murid yang terpandai sekali.", right: "Dialah murid yang terpandai (أو paling pandai).", whyAr: "الجمع بين علامتي تفضيل قصوى (ter- و sekali) حشو مخالف لقواعد اللغة الملايوية." },
      ],
      quiz: [
        {
          promptAr: "أي عبارة صحيحة نحوياً وفق قواعد التفضيل المعياري؟",
          promptTarget: "اختر العبارة السليمة:",
          options: ["Dialah pelari terpantas dalam acara ini.", "Dialah pelari paling terpantas.", "Dialah pelari terpantas sekali.", "Dialah pelari paling pantas sekali."],
          answerIndex: 0,
          explanationAr: "علامة التفضيل الواحد terpantas أو paling pantas كافية دون تكرار علامة أخرى.",
        },
      ],
    },
    {
      id: "ms-a2-imperative-ayat-perintah",
      level: "A2",
      titleAr: "صيغ الطلب والأمر والدعوة والنهي (Sila, Tolong, Minta, Jemput, Jangan)",
      titleTarget: "Ayat Perintah (Suruhan, Larangan, Silaan, Permintaan)",
      summaryAr: "التمييز بين درجات الأدب في الجملة الطلبية الملايوية ولاحقة (-lah).",
      formulas: [
        { labelAr: "الدعوة بلطف (Silaan)", pattern: "Sila / Jemput + الجذر (+ lah): Sila duduk / Jemput makan" },
        { labelAr: "الطلب والمساعدة (Permintaan)", pattern: "Tolong (ساعدني في...) / Minta (يرجى/أطلب): Tolong tutup pintu" },
        { labelAr: "النهي (Larangan)", pattern: "Jangan / Usah (+ lah): Jangan bising!" },
      ],
      explanationAr: [
        "رغم تشابه الترجمة العربية (من فضلك)، تفرّق الملايوية بوضوح بين (Sila/Jemput) عندما تدعو شخصاً لفعل شيء لصالحه أو لراحته (Sila masuk = تفضل بالدخول)، وبين (Tolong/Minta) عندما تطلب منه خدمة لصالحك أو للمصلحة العامة (Tolong ambilkan buku itu).",
        "عند إضافة اللاحقة (-lah) تلطف الطلب، ويُحذف معمولاً حرف (meN-) من الفعل ليصبح جذراً أو بصيغة (-kan/-i): (Tolong belikan, لا Tolong membelikan في الفصحى!).",
      ],
      examples: [
        { target: "Sila ambil tempat duduk anda dan jangan lupa mematikan telefon bimbit.", ar: "يرجى أخذ مقعدكم ولا تنسوا إطفاء الهاتف المحمول." },
        { target: "Tolong hantarkan dokumen ini ke bilik mesyuarat.", ar: "من فضلك أوصل هذه الوثيقة إلى قاعة الاجتماعات." },
      ],
      mistakes: [
        { wrong: "Tolong jangan bising (متعارضة دلالياً: tolong للطلب الإيجابي لا للنهي!).", right: "Harap jangan bising (أو Janganlah bising).", whyAr: "لا تجتمع كلمة tolong (التي تعني ساعدني) مع أداة النهي jangan في الفصحى الملايوية." },
      ],
      quiz: [
        {
          promptAr: "أي أداة أنسب لدعوة ضيفك لتناول الطعام في منزلك؟",
          promptTarget: "___ jamu selera, semua makanan sudah siap.",
          options: ["Jemput / Sila", "Jangan", "Usah", "Harap jangan"],
          answerIndex: 0,
          explanationAr: "دعوة الضيوف للراحة أو الطعام تستعمل Jemput أو Sila.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "ms-b1-kan-vs-i-transitive",
      level: "B1",
      titleAr: "الفرق النحوي بين (-kan و -i) في الأفعال المتعدية",
      titleTarget: "Akhiran -kan dan -i (Kausatif vs Lokatif)",
      summaryAr: "قاعدة ترتيب المفعول به الأول والثاني مع اللواحق (-kan) و(-i).",
      formulas: [
        { labelAr: "مع -kan (مفعول متحرك/سبب)", pattern: "جذر + kan + [الشيء] + kepada/untuk + [الشخص]: Ibu menghadiahkan jam kepada ayah" },
        { labelAr: "مع -i (مفعول مستقبل/مكان)", pattern: "جذر + i + [الشخص/المكان] + [الشيء]: Ibu menghadiahi ayah seutas jam" },
      ],
      explanationAr: [
        "انتبه لهذه القاعدة الذهبية التي تضمن صحة جملتك الملايوية: مع (-kan) يأتي المفعول به المتحرك أولاً (الهدية/الرسالة)، ولا بد من حرف الجر (kepada/untuk) قبل الشخص! أما مع (-i) فيأتي المستلِم أو المكان مباشرة بعد الفعل بلا حرف جر!",
        "تأمل الأمثلة: (Hakim menjatuhkan hukuman kepada pesalah) مقابل (Hakim menjatuhi pesalah hukuman). كذلك (memasukkan barang ke kotak) مقابل (memasuki bilik).",
      ],
      examples: [
        { target: "Saya mengirimkan sekeping poskad kepada rakan di London.", ar: "أرسلتُ بطاقة بريدية إلى صديق في لندن." },
        { target: "Saya mengirimi rakan di London sekeping poskad.", ar: "أرسلتُ لصديقي في لندن بطاقة بريدية." },
      ],
      mistakes: [
        { wrong: "Ayah menghadiahkan adik sebuah basikal.", right: "Ayah menghadiahi adik sebuah basikal (أو menghadiahkan sebuah basikal kepada adik).", whyAr: "عندما يأتي الشخص (adik) مباشرة بعد الفعل يكون المستلِم موقعاً، فيتطلب اللاحقة -i لا -kan." },
      ],
      quiz: [
        {
          promptAr: "اختر الفعل السليم في التركيب التالي (وضع المتلقي بعد الفعل مباشرة):",
          promptTarget: "Baginda telah ___ pahlawan itu pingat keberanian.",
          options: ["menganugerahi", "menganugerahkan", "beranugerah", "dianugerahkan"],
          answerIndex: 0,
          explanationAr: "تأخر الهدية وتقدم الشخص المستلم (pahlawan itu) يفرض اللاحقة -i: menganugerahi.",
        },
      ],
    },
    {
      id: "ms-b1-pe-an-and-ke-an-derivation",
      level: "B1",
      titleAr: "الأسماء المشتقة والمصادر (Kata Nama Terbitan: peN-...-an / ke-...-an)",
      titleTarget: "Imbuhan Apitan Kata Nama (peN-...-an, ke-...-an, per-...-an)",
      summaryAr: "التمييز الدقيق بين اسم العملية (pem-), واسم المكان/النظام (per-), والصفة المجردة (ke-).",
      formulas: [
        { labelAr: "peN-...-an (من أفعال meN-)", pattern: "tulis→penulisan (فعل الكتابة) · laksana→pelaksanaan (عملية التنفيذ)" },
        { labelAr: "per-...-an (من أفعال ber- / عام)", pattern: "kumpul→perkumpulan (تجمع/جمعية) · dagang→perdagangan (التجارة) · jalan→perjalanan (الرحلة)" },
        { labelAr: "ke-...-an (حالة مجردة)", pattern: "maju→kemajuan (التقدم) · bersih→kebersihan (النظافة)" },
      ],
      explanationAr: [
        "للحصول على اسم الممارسة الإجرائية نستخدم (peN-...-an) المرتبطة بفعل (meN-)، مثل (pemeliharaan = عملية الصيانة من memelihara)، بينما (per-...-an) تشتق من أفعال (ber-) أو تشير لمنشأة/مجال مثل (perubatan = مجال الطب، perkahwinan = الزواج، perpustakaan = المكتبة).",
        "لاحظ الفارق الدقيق في التهجئة: من الجذر (latih = يدرّب): (latihan = تمرين)، (pelatih = المدرِّب)، (pelatihan = عملية التدريب)!",
      ],
      examples: [
        { target: "Pelaksanaan dasar baharu itu membawa kemajuan kepada sektor perdagangan.", ar: "تنفيذ السياسة الجديدة يجلب التقدم لقطاع التجارة." },
        { target: "Perjalanan kami ke utara mengambil masa selama lima jam.", ar: "استغرقت رحلتنا إلى الشمال خمس ساعات." },
      ],
      mistakes: [
        { wrong: "Pemjalanan (خلط الجذر jalan ذي البادئة ber- مع peN-).", right: "Perjalanan.", whyAr: "الجذر jalan يأخذ الفعل اللازم berjalan فيُشتق اسمه بـ per-...-an: perjalanan." },
      ],
      quiz: [
        {
          promptAr: "اختر الاسم المشتق المناسب لمعنى (اجتماع / لقاء — berjumpa):",
          promptTarget: "___ antara kedua-dua pemimpin itu berlangsung selama sejam.",
          options: ["Perjumpaan", "Penjumpaan", "Kejumpaan", "Jumperan"],
          answerIndex: 0,
          explanationAr: "بما أن الفعل أصلاً berjumpa (تلاقي)، فالاسم المشتق يأخذ per-...-an: Perjumpaan.",
        },
      ],
    },
    {
      id: "ms-b1-relative-and-complement-clauses",
      level: "B1",
      titleAr: "الجمل المركبة: الموصولة (Yang) والمصدرية (Bahawa / Untuk)",
      titleTarget: "Ayat Majmuk Pancangan (Relatif & Komplemen)",
      summaryAr: "توظيف (bahawa = أنَّ) و(yang) لبناء جمل معقدة مترابطة الخبر والوصف.",
      formulas: [
        { labelAr: "الكلام المصدري (Komplemen)", pattern: "فعل معرفي (mengetahui, menyedari, menyatakan) + bahawa + جملة تامة" },
        { labelAr: "جملة الصلة", pattern: "اسم + yang + جملة نعتية (Pelajar yang memenangi hadiah itu)" },
      ],
      explanationAr: [
        "في الملايوية المعيارية، تأتي أداة التكميل (bahawa = أنَّ) بعد أفعال القول والمعرفة واليقين لتصل الجملة الفرعية بجملة رئيسية: (Beliau menyatakan bahawa projek itu akan diteruskan).",
        "لاحظ عدم استخدام (bahawa) في نهاية الجملة بل قبل الجملة المتممة فقط، وبالمثل لا يُستبدل (yang) بـ (apa) لوصل الأسماء! (خطأ ترجمة what: Saya tahu apa yang dia buat ← يجوز مع yang هنا، أما الموصول للاسم فيقتصر على yang فقط).",
      ],
      examples: [
        { target: "Mereka menyedari bahawa kerjasama merupakan faktor utama kejayaan.", ar: "أدركوا أن التعاون يمثل العامل الرئيسي للنجاح." },
        { target: "Kereta yang dipandu oleh abang saya itu baru dibeli semalam.", ar: "السيارة التي يقودها أخي اشتُريت بالأمس فقط." },
      ],
      mistakes: [
        { wrong: "Dia berkata yang dia sakit (استخدام yang العامي بدل bahawa).", right: "Dia berkata bahawa dia sakit.", whyAr: "في اللغة المكتوبة والفصحى يُستخدم bahawa للوصل المصدري بعد القول والعلم، لا yang." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة الوصل المصدري القياسية بعد الفعل (mengesahkan = يؤكد):",
          promptTarget: "Laporan perubatan mengesahkan ___ pesakit semakin pulih.",
          options: ["bahawa", "yang", "jika", "kerana"],
          answerIndex: 0,
          explanationAr: "الجمل الإخبارية المكملة لأفعال التأكيد والقول تأخذ bahawa.",
        },
      ],
    },
    {
      id: "ms-b1-ter-and-ke-an-accidental",
      level: "B1",
      titleAr: "التعبير عن غير المقصود والتعرض لحدث (Ter- و Ke-...-an)",
      titleTarget: "Bentuk Ter- dan Ke-...-an (Tidak Sengaja / Terkena)",
      summaryAr: "الفرق في التركيب والمبني للمجهول غير الإرادي عند وقوع أمر دون قصد أو بتعبير عفوي.",
      formulas: [
        { labelAr: "ter- (فعل لا إرادي / إمكان)", pattern: "Saya terpijak kaca (دستُ على زجاج بالخطأ) | Batu besar itu tidak terangkat (لا يُرفع)" },
        { labelAr: "ke-...-an (تعرض لموقف/طقس)", pattern: "kehujanan (تبلل بالمطر) · kecurian (سُرق) · kesesatan (ضل طريقه)" },
      ],
      explanationAr: [
        "في الصيغ المجهولة مع (ter-) عندما يُذكر الفاعل المسبب دون قصد، يجب وضع حرف الجر (oleh): (Buku itu terbawa oleh adik = أُخذ الكتاب سهواً بواسطة أخي الصغير).",
        "لاحظ أن أفعال (ter-) في دلالة الإمكان والنفي تصف أن القدرة موجودة أو منعدمة على المفعول: (Suara penyanyi itu terdengar dari jauh = صوت المغني مسموع من بعيد).",
      ],
      examples: [
        { target: "Maaf, saya terambil kunci bilik awak secara tidak sengaja.", ar: "عذراً، أخذتُ مفتاح غرفتك بالخطأ دون قصد." },
        { target: "Rumah mereka sering kebanjiran apabila hujan lebat turun.", ar: "كثيراً ما يتعرض منزلهم للغمر بالفيضان عندما تهطل أمطار غزيرة." },
      ],
      mistakes: [
        { wrong: "Batu itu tidak diangkat oleh saya (بمعنى: لا أقدر على رفعه).", right: "Batu itu tidak terangkat oleh saya.", whyAr: "النفي مع عدم الاستطاعة الجسدية الطبيعية يأخذ ter- (tidak terangkat) لا di-." },
      ],
      quiz: [
        {
          promptAr: "اختر الفعل الدال على السهو وعدم القصد (أسقطتُ الكوب سهواً — jatuh):",
          promptTarget: "Gelas kaca itu ___ dari tangannya lalu pecah.",
          options: ["terjatuh", "dijatuhkan", "menjatuhkan", "kejatuhan"],
          answerIndex: 0,
          explanationAr: "السقوط المفاجئ غير المقصود يأخذ terjatuh (بينما kejatuhan تعني سقط فوقه شيء!).",
        },
      ],
    },
    {
      id: "ms-b1-reduplication-kata-ganda",
      level: "B1",
      titleAr: "أقسام التكرار والجمع والمقابلة (Kata Ganda Penuh, Separa, Berentak)",
      titleTarget: "Kata Ganda (Penuh, Separa, Berimbuhan, Berentak)",
      summaryAr: "إدراك أنواع التضعيف الأربعة في الملايوية وتجنب الحشو مع الأعداد.",
      formulas: [
        { labelAr: "التكرار التام (Penuh)", pattern: "meja-meja (طاولات) · kadang-kadang (أحياناً)" },
        { labelAr: "التكرار الجزئي (Separa)", pattern: "تخفيف المقطع الأول: bola→bebola · daun→dedaun · laki→lelaki" },
        { labelAr: "التكرار الإيقاعي (Berentak)", pattern: "sayur-mayur (خضروات متنوعة) · gunung-ganang (سلاسل جبال) · gotong-royong (تعاون جماعي)" },
      ],
      explanationAr: [
        "التكرار الجزئي (Kata Ganda Separa) سمة ملايوية بارزة لا تستخدم واصلة: (tetamu = ضيوف، sesiku = مثلث هندسي، jejari = نصف قطر، lelabah = عنكبوت).",
        "وكقاعدة لا تقبل التهاون في الامتحانات الماليزية: الاسم الدال على جمع (جميع، كثير، ثلاثة...) مثل (semua, banyak, segala, pelbagai, lima) لا يُتبع باسم مكرر! نقول (pelbagai jenis bunga لا pelbagai bunga-bunga).",
      ],
      examples: [
        { target: "Penduduk kampung mengadakan aktiviti gotong-royong membersihkan sungai.", ar: "أقام سكان القرية نشاط عمل تطوعي مشترك لتنظيف النهر." },
        { target: "Dedaun kering gugur ditiup angin pada waktu petang.", ar: "الأوراق الجافة تتساقط بتأثير الرياح في وقت العصر." },
      ],
      mistakes: [
        { wrong: "Semua pelajar-pelajar diminta beratur.", right: "Semua pelajar diminta beratur.", whyAr: "كلمة semua تفيد الشمول والجمع، فلا يُكرر الاسم pelajar بعدها." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة الخالية من خطأ التكرار الزائد:",
          promptTarget: "اختر الصياغة المعيارية:",
          options: ["Pelbagai aktiviti menarik telah dirancangkan.", "Pelbagai aktiviti-aktiviti menarik dirancangkan.", "Banyak buah-buah buahan dijual.", "Antara faktor-faktor utama ialah masa."],
          answerIndex: 0,
          explanationAr: "كلمات pelbagai و banyak و antara تمنع تكرار الاسم بعدها؛ في الخيار الأول استخدمت aktiviti مفردة بذكاء.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "ms-b2-diper-and-memper-affixes",
      level: "B2",
      titleAr: "ضبط المشتقات المعقدة (Memper-, Memper-...-kan, Diper-)",
      titleTarget: "Imbuhan Memper-, Memper-...-kan dan Diper-",
      summaryAr: "القانون الصارم لعدم خلط (-kan) مع الصفات المسبوقة بـ (memper-/diper-) واستثناءاتها.",
      formulas: [
        { labelAr: "مع صفة (بدون -kan!)", pattern: "memperbesar / diperbesar (يُكبَّر) · memperindah · mempercepat · memperdalam" },
        { labelAr: "مع اسم أو فعل (تأخذ -kan)", pattern: "mempertahankan (يدافع عن) · memperjuangkan (يناضل لأجل) · memperkenalkan (يعرّف بـ)" },
      ],
      explanationAr: [
        "هذا أدق قانون في الملايوية الفصحى: كلما اشتُق الفعل من صفة وأُدخلت (memper- / diper-) يُمنع إلحاق (-kan) أو (-i)؛ لأن (memper-) تؤدي بنفسها معنى (جعله أشد صفة). لذا نقول (memperdalam ilmu لا memperdalamkan).",
        "وعلى العكس: إذا كان الجذر اسماً أو فعلاً لازماً، احتاجت (memper-) لمساعدة (-kan) أو (-i) لإتمام التعدية: (memperhambakan, memperisteri, memperingati).",
      ],
      examples: [
        { target: "Kementerian berusaha mempercepat proses kelulusan permohonan.", ar: "تسعى الوزارة إلى تسريع إجراءات اعتماد الطلبات." },
        { target: "Kita mesti mempertahankan kedaulatan dan memperjuangkan keadilan.", ar: "يجب أن ندافع عن السيادة ونناضل من أجل العدالة." },
      ],
      mistakes: [
        { wrong: "Kerajaan akan memperluaskan jaringan jalan raya.", right: "Kerajaan akan memperluas jaringan jalan raya.", whyAr: "الجذر luas صفة، ومع memper- تُمنع اللاحقة -kan تماماً." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة المشتقة من الصفة (indah = جميل — بمعنى يُجمِّل):",
          promptTarget: "Majlis perbandaran ingin ___ kawasan pantai itu.",
          options: ["memperindah", "memperindahkan", "mengindahi", "diperindahkan"],
          answerIndex: 0,
          explanationAr: "indah صفة، فتأخذ memper- وحدها بدون -kan: memperindah.",
        },
      ],
    },
    {
      id: "ms-b2-penanda-wacana-academic",
      level: "B2",
      titleAr: "روابط الخطاب الأكاديمي (Penanda Wacana)",
      titleTarget: "Penanda Wacana dalam Penulisan",
      summaryAr: "ربط الفقرات والانتقال المنطقي بين الأفكار المتتالية والمتعارضة في الإنشاء الملايوي.",
      formulas: [
        { labelAr: "الإضافة والتأكيد", pattern: "Selain itu, ... · Di samping itu, ... · Tambahan pula, ..." },
        { labelAr: "الاستدراك والنتيجة", pattern: "Namun begitu, ... · Sebaliknya, ... · Oleh hal yang demikian, ..." },
        { labelAr: "الختام والاستنتاج", pattern: "Kesimpulannya, ... · Tuntasnya, ... · Akhir kata, ..." },
      ],
      explanationAr: [
        "يعتمد الإنشاء الرسمي الماليزي على البدء بالرابط المنطقي متبوعاً دائماً بفاصلة (،). ولا يجوز في اللغة الفصحى كتابة (Oleh sebab itu) ككلمة طويلة غير دقيقة، بل يُفضّل: (Oleh hal yang demikian, ...) أو (Sehubungan dengan itu, ...).",
        "لاحظ أيضاً أن كلمة (Sehubungan itu) خاطئة عند المدققين؛ الصواب إضافة حرف الجر: (Sehubungan dengan itu, ... = وبناءً على صلة بذلك).",
      ],
      examples: [
        { target: "Tambahan pula, teknologi hijau dapat mengurangkan pencemaran alam. Sehubungan dengan itu, pelaburan perlu ditingkatkan.", ar: "وعلاوة على ذلك، تستطيع التكنولوجيا الخضراء تقليص تلوث البيئة. وبناءً على ذلك، ينبغي زيادة الاستثمار." },
        { target: "Tuntasnya, kesedaran masyarakat merupakan kunci penyelesaian isu ini.", ar: "وخلاصة القول، فإن وعي المجتمع يمثل مفتاح حل هذه القضية." },
      ],
      mistakes: [
        { wrong: "Selain daripada itu... / Sehubungan itu... (صيغ غير قياسية أحياناً).", right: "Selain itu, ... / Sehubungan dengan itu, ...", whyAr: "Selain itu أدق وأقصر لأن selain تشمل معنى من، و Sehubungan تتطلب dengan." },
      ],
      quiz: [
        {
          promptAr: "اختر الرابط الافتتاحي القياسي لبدء فقرة تربط بما سبق:",
          promptTarget: "___, pihak sekolah akan melancarkan kempen membaca.",
          options: ["Sehubungan dengan itu", "Sehubungan itu", "Oleh itu kerana", "Tambahan dengan"],
          answerIndex: 0,
          explanationAr: "الصيغة المعيارية المعتمدة هي Sehubungan dengan itu.",
        },
      ],
    },
    {
      id: "ms-b2-kata-majmuk-mantap",
      level: "B2",
      titleAr: "المركبات الاسمية الثابتة وقاعدة الفصل والوصل في الملايوية (Kata Majmuk)",
      titleTarget: "Kata Majmuk: Terpisah vs Mantap (15 Bentuk)",
      summaryAr: "قانون كتابة الكلمات المركبة منفصلة، واستثناءات الكلمات الخمس عشرة المتصلة والجمع.",
      formulas: [
        { labelAr: "القاعدة العامة (مفصولة!)", pattern: "terima kasih · gambar rajah · bandar raya · tengah hari · alat tulis" },
        { labelAr: "المستثنيات المتصلة (15 كلمة فقط!)", pattern: "antarabangsa · kerjasama · olahraga · tandatangan · tanggungjawab · matahari · setiausaha · warganegara..." },
        { labelAr: "في الجمع (مضاعفة الجزء الأول فقط)", pattern: "guru-guru besar · alat-alat tulis (لا guru besar-guru besar!)" },
      ],
      explanationAr: [
        "قاعدة إملائية ذهبية: كل المركبات الاسمية في الملايوية تُكتب كلمتين منفصلتين (مثل: tengah hari، ibu bapa، kereta api)، باستثناء 15 كلمة محددة صُهرت عبر التاريخ (Kata Majmuk Mantap مثل kerjasama, beritahu, bumiputera, jawatankuasa, kakitangan, sukarela, suruhanjaya).",
        "وإذا دخلت على أي مركب منفصل لاحقة وبادئة معاً (apitan)، ينصهر في كلمة واحدة: (kemas kini ← mengemaskinikan، ambil alih ← pengambilalihan).",
      ],
      examples: [
        { target: "Jawatankuasa kerjasama antarabangsa itu telah menandatangani perjanjian.", ar: "وقّعت لجنة التعاون الدولي تلك على الاتفاقية." },
        { target: "Semua guru-guru... عفواً: Semua guru besar dan alat-alat tulis telah disiapkan.", ar: "جرى تجهيز جميع مدراء المدارس (خطأ semua مع مكرر: Guru-guru besar بدون semua) والأدوات المكتبية." },
      ],
      mistakes: [
        { wrong: "ibubapa / tengahari / keretapi / ulangkaji.", right: "ibu bapa / tengah hari / kereta api / ulang kaji.", whyAr: "هذه المركبات ليست ضمن القائمة الـ15 المتصلة، لذا تظل منفصلة بمسافة." },
      ],
      quiz: [
        {
          promptAr: "أي كلمة مركبة تكتب متصلة دائماً لأنها من القائمة الـ15 المستقرة (Mantap)؟",
          promptTarget: "اختر الإملاء القياسي الصحيح:",
          options: ["tanggungjawab", "tengahhari", "terimakasih", "bandaraya"],
          answerIndex: 0,
          explanationAr: "كلمة tanggungjawab و tandatangan و kerjasama من الكلمات المستقرة المتصلة دائماً، بينما البقية منفصلة.",
        },
      ],
    },
    {
      id: "ms-b2-passive-kena-and-ber-passive",
      level: "B2",
      titleAr: "صيغ المجهول البديلة (Kena + فعل و Ber- بمعنى المفعولية)",
      titleTarget: "Ayat Pasif dengan 'kena' dan Awalan 'ber-'",
      summaryAr: "تراكيب غير رسمية ورسمية خاصة للمبني للمجهول مثل (Surat belum berbalas / Dia kena tipu).",
      formulas: [
        { labelAr: "صيغة kena (وقع عليه حدث سلبي)", pattern: "الفاعل المتأثر + kena + جذر الفعل (Dia kena marah / Pencuri itu kena tangkap)" },
        { labelAr: "صيغة ber- المجهولة التامة", pattern: "الشيء + belum/sudah + ber + جذر (Baju itu belum berjahit = لم يُخَط الثوب بعد)" },
      ],
      explanationAr: [
        "رغم بساطتها، تقبل الفصحى الحديثة صيغة (kena) للمجهول ذي الأثر غير السار دون ذكر الفاعل: (Budak itu kena denda = عُوقب الطفل، لا kena didenda!).",
        "أما استعمال (ber-) بمعنى (مفعول به ثابت/منجز) فيأتي بأناقة خاصة في النفي بـ (belum/tidak): (Surat itu belum berbalas = تلك الرسالة لم يُرَدّ عليها بعد، أي belum dibalas).",
      ],
      examples: [
        { target: "Pelajar yang datang lewat telah kena tegur oleh pengawas.", ar: "تلقى الطالب الذي وصل متأخراً توبيخاً من المشرف." },
        { target: "Meja makan masih belum berlap walaupun tetamu hampir tiba.", ar: "طاولة الطعام ما زالت غير ممسوحة رغم اقتراب وصول الضيوف." },
      ],
      mistakes: [
        { wrong: "Dia kena ditipu.", right: "Dia kena tipu (أو Dia telah ditipu).", whyAr: "ممنوع الجمع بين kena وبادئة المجهول di-؛ يتلو kena الجذر المجرد فقط." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تستخدم صيغة ber- المجهولة السليمة بمعنى (لم يُغسَل بعد — cuci)؟",
          promptTarget: "Pinggan mangkuk di sinki itu ___.",
          options: ["belum bercuci", "sudah kena dicuci", "tidak mencuci", "terbercuci"],
          answerIndex: 0,
          explanationAr: "تصلح صيغة belum ber- + جذر لتأدية المجهول المنفي المختزل.",
        },
      ],
    },
    {
      id: "ms-b2-kata-hubung-berpasangan",
      level: "B2",
      titleAr: "الروابط الثنائية المتلازمة (Kata Hubung Berpasangan)",
      titleTarget: "Kata Hubung Berpasangan (bukan sahaja... malah, sama ada... atau)",
      summaryAr: "إتقان الأزواج الثابتة في الجمل الجدلية والشرطية دون كسر التوازن.",
      formulas: [
        { labelAr: "ليس فقط... بل أيضاً", pattern: "bukan sahaja ... bahkan juga / malah (tidak sahaja ...)" },
        { labelAr: "سواء... أم / لا... ولا", pattern: "sama ada ... ataupun / atau  |  entah ... entah (للحيرة والشك)" },
        { labelAr: "كلما... ازداد", pattern: "kian / makin / semakin ... kian / semakin ..." },
      ],
      explanationAr: [
        "تؤدي هذه الأزواج دوراً محورياً في الجمل المتوازنة: انتبه أن الشق الذي يلي (bukan sahaja) يجب أن يوازي نحوياً الشق الذي يلي (malah/bahkan juga): اسم مع اسم أو فعل مع فعل!",
        "كذلك في الخيار الاستفهامي والمصدري: نستخدم (sama ada ... atau ...) ولا نستخدم (kalau ... atau ...).",
      ],
      examples: [
        { target: "Beliau bukan sahaja bijak dalam bidang sains, malah aktif dalam sukan.", ar: "إنه ليس بارعاً في مجال العلوم فحسب، بل نشيط في الرياضة أيضاً." },
        { target: "Saya belum pasti sama ada mesyuarat itu akan diteruskan atau ditangguhkan.", ar: "لستُ متأكداً بعد ما إذا كان الاجتماع سيُواصل أم سيُؤجّل." },
      ],
      mistakes: [
        { wrong: "Saya tidak tahu kalau dia akan datang atau tidak.", right: "Saya tidak tahu sama ada dia akan datang atau tidak.", whyAr: "في الفصحى يُصاغ الشك بين احتمالين بـ (sama ada ... atau ...) لا بـ kalau." },
      ],
      quiz: [
        {
          promptAr: "اختر البديل المعياري الملايوي لمعنى (لا أدري ما إذا كان سينجح أم لا):",
          promptTarget: "Belum dapat dipastikan ___ usaha itu akan berjaya atau gagal.",
          options: ["sama ada", "jika", "jikalau", "sekiranya"],
          answerIndex: 0,
          explanationAr: "الزوج المتلازم الثابت في الملايوية للاستفهام الثنائي غير المباشر هو sama ada ... atau.",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "ms-c1-ayat-songsang-pendepanan",
      level: "C1",
      titleAr: "الجملة المقلوبة وأساليب التقديم (Ayat Songsang)",
      titleTarget: "Ayat Songsang dan Pendepanan Predikat",
      summaryAr: "تحويل الجملة الطبيعية (فاعل + خبر) إلى جملة مقلوبة بليغة (خبر + فاعل) للتركيز الأسلوبي.",
      formulas: [
        { labelAr: "قلب الخبر كاملاً", pattern: "Sudah pergi dia! (لقد ذهب هو!) · Sangat rajin pelajar itu (مجتهد جداً ذلك الطالب!)" },
        { labelAr: "قلب جزء من الخبر", pattern: "فعل/ظرف (1) + فاعل (2) + بقية (Ke sekolah dia pagi tadi = إلى المدرسة ذهب هذا الصباح)" },
      ],
      explanationAr: [
        "الجملة المقلوبة (Ayat Songsang) ركن مهم في اختبارات النحو المتقدم وبلاغة الخطاب الملايوي. وهي تتم إما بتقديم الخبر كاملاً أمام الفاعل (Sangat merdu suara penyanyi itu)، أو بتقديم الفعل/حرف الجر قبل الفاعل.",
        "لا تنسَ أن التقديم يبرز الشحنة العاطفية أو التشديدية للخبر دون تغيير المعنى المنطقي، مع حفظ فاصل النطق الصغير عند البدء بعبارة طويلة.",
      ],
      examples: [
        { target: "Amat mendalam kesan kata-kata nasihat itu terhadap jiwanya.", ar: "عميقٌ جداً أثرُ كلمات النصيحة تلك في نفسه." },
        { target: "Sedang membaca buku di ruang tamu ayah saya ketika kami pulang.", ar: "كان يقرأ كتاباً في غرفة الضيوف أبي عندما عدنا." },
      ],
      mistakes: [
        { wrong: "الخلط بين الجملة المقلوبة والجملة المجهولة في الفاعل.", right: "البناء المقلوب يظل مبنياً للمعلوم إن بدأ بـ meN- أو صفة، وفقط يُغيّر موضع المسند والمسند إليه.", whyAr: "تغيير الترتيب إلى predikat + subjek لا يغير بناء الفعل من معلوم لمجهول." },
      ],
      quiz: [
        {
          promptAr: "حوّل الجملة (Pelajar baharu itu sangat bijak) إلى Ayat Songsang (تقديم الخبر):",
          promptTarget: "اختر التحويل الصحيح:",
          options: ["Sangat bijak pelajar baharu itu.", "Baharu pelajar itu sangat bijak.", "Itu pelajar baharu sangat bijak.", "Bijak sangat pelajar baharu ialah."],
          answerIndex: 0,
          explanationAr: "يُقدَّم الخبر كاملاً (Sangat bijak) أمام الفاعل (pelajar baharu itu).",
        },
      ],
    },
    {
      id: "ms-c1-bahasa-istana-royalty",
      level: "C1",
      titleAr: "لغة البلاط الملكي والمفردات التشريفية (Bahasa Istana)",
      titleTarget: "Bahasa Istana (Patik, Tuanku, Santap, Berangkat)",
      summaryAr: "إتقان المفردات والضمائر الخاصة بالملوك والسلاطين في الخطاب الرسمي والتقارير الماليزية.",
      formulas: [
        { labelAr: "الضمائر", pattern: "Beta (أنا للملك) · Patik (أنا من الرعية للملك) · Tuanku (جلالتكم) · Baginda (هو الملك)" },
        { labelAr: "الأفعال الملكية", pattern: "santap (يأكل) · beradu (ينام) · bersiram (يستحم) · berangkat (يرحل) · bertitah (يأمر/يتكلم) · gering (يمرض) · mangkat (يتوفى)" },
      ],
      explanationAr: [
        "بما أن ماليزيا مملكة دستورية، تتكرر لغة البلاط (Bahasa Istana) يومياً في نشرات الأخبار والخطابات الرسمية والحفلات الملكية. استخدام كلمة مألوفة (makan / tidur / sakit) بحق السلطان يُعد خطأ فادحاً في السجل الثقافي!",
        "تُستخدم صيغ الأفعال الملكية مع الزوائد القياسية أيضاً: (bersantap = يتناول الطعام، menitahkan = يأمر بـ، keberangkatan = رحيل جلالته).",
      ],
      examples: [
        { target: "Sultan berangkat ke majlis perasmian lalu bertitah di hadapan rakyat.", ar: "توجّه السلطان إلى حفل الافتتاح ثم ألقى خطابه السامي أمام الشعب." },
        { target: "Patik menjunjung kasih atas kurniaan pingat tersebut, Tuanku.", ar: "يتقدم عبدكم/خادمكم بالشكر الجزيل على منحكم ذلك الوسام يا صاحب الجلالة." },
      ],
      mistakes: [
        { wrong: "Baginda sedang makan malam di istana.", right: "Baginda sedang bersantap malam di istana.", whyAr: "للأسرة الملكية والسلطان يُستعمل الفعل bersantap بدل makan." },
      ],
      quiz: [
        {
          promptAr: "ما الفعل الملكي الخاص في الملايوية بمعنى (يرقد / ينام الملك)؟",
          promptTarget: "Tuanku sedang ___ di kamar diraja.",
          options: ["beradu", "bersiram", "santap", "bertitah"],
          answerIndex: 0,
          explanationAr: "beradu تعني ينام للملك، بينما bersiram يستحم، وsantap يأكل.",
        },
      ],
    },
    {
      id: "ms-c1-kesalahan-umum-tatabahasa",
      level: "C1",
      titleAr: "تصحيح الأخطاء النحوية الشائعة في الصحافة (Kesalahan Tatabahasa)",
      titleTarget: "Ketepatan Tatabahasa: Mengelak Kesilapan Lazim",
      summaryAr: "التمييز بين الصيغ المغلوطة شائعاً والصيغ المعيارية (oleh kerana, demi untuk, saling bantu-membantu).",
      formulas: [
        { labelAr: "خطأ الحشو", pattern: "خطأ: saling bantu-membantu ← الصواب: saling membantu أو bantu-membantu!" },
        { labelAr: "خطأ حرف الجر", pattern: "خطأ: oleh kerana / di dalam usaha / pada masa kini ← الصواب: oleh sebab / dalam usaha / kini" },
        { labelAr: "اختلاف أصل الفعل", pattern: "خطأ: membincangkan tentang isu ← الصواب: membincangkan isu (متعدٍ مباشر بلا tentang!)" },
      ],
      explanationAr: [
        "أشهر ثلاثة مطبات في الملايوية المتقدمة: (1) كلمة (kerana) حرف عطف لا يسبقه (oleh)؛ المسبوق بـ (oleh) هو الاسم (sebab): (oleh sebab = بسبب)! (2) كلمات التبادل مثل (saling) لا تجتمع مع التكرار الفعلي (خطأ: saling tolong-menolong؛ الصواب: saling menolong أو tolong-menolong).",
        "(3) أفعال مثل (membincangkan, membahaskan, meneliti, mengharungi) متعدية بنفسها فلا يدخلها حرف جر (tentang / mengenai) بعدها!",
      ],
      examples: [
        { target: "Mereka saling menghormati dan membincangkan strategi baharu secara terbuka.", ar: "هم يحترمون بعضهم بعضاً ويناقشون الاستراتيجية الجديدة بصراحة." },
        { target: "Oleh sebab kesuntukan masa, acara itu ditangguhkan.", ar: "نظراً لضيق الوقت، تأجلت الفعالية." },
      ],
      mistakes: [
        { wrong: "Oleh kerana hujan, kami gagal menghadiri majlis.", right: "Oleh sebab hujan, kami gagal menghadiri majlis (أو Kerana hujan...).", whyAr: "الاسم sebab هو الذي يصح وقوعه بعد حرف الجر oleh، وليس أداة الربط kerana." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة الخالية تماماً من أخطاء الحشو وحروف الجر:",
          promptTarget: "اختر الصيغة القياسية:",
          options: ["Mereka membincangkan isu ekonomi secara mendalam.", "Mereka membincangkan tentang isu ekonomi.", "Oleh kerana sakit, dia tidak hadir.", "Kita perlu saling hormat-menghormati."],
          answerIndex: 0,
          explanationAr: "الفعل membincangkan متعدٍ مباشر فلا يأخذ tentang، وتخلو الجملة من oleh kerana و saling المكرر.",
        },
      ],
    },
    {
      id: "ms-c1-peribahasa-similes-idioms",
      level: "C1",
      titleAr: "التركيب المجازي والأمثال الملايوية (Peribahasa و Simpulan Bahasa)",
      titleTarget: "Peribahasa, Simpulan Bahasa dan Gaya Bahasa",
      summaryAr: "توظيف التراكيب التشبيهية والأمثال التراثية في المواضع الحجاجية المناسبة.",
      formulas: [
        { labelAr: "التشبيه التقليدي (Bagaikan / Umpama)", pattern: "bagai aur dengan tebing (كالخيزران وضفة النهر = تعاون وثيق)" },
        { labelAr: "المركبات المجازية (Simpulan Bahasa)", pattern: "kaki ayam (حافي القدمين) · ringan tulang (مجتهد) · buah tangan (هدية زيارة)" },
      ],
      explanationAr: [
        "تحفظ الأمثال الملايوية (Peribahasa) قيماً مجتمعية دقيقة وبنى مختزلة جميلة تُثري المقالات والخطب، وغالباً ما تستخدم كلمات مثل (bagai, laksana, ibarat, bak = مثل/كأنّ).",
        "من الأخطاء المتقدمة إقحام المثل في غير موضعه الدقيق أو تحريف مفردته الثابتة.",
      ],
      examples: [
        { target: "Penduduk desa hidup bagai aur dengan tebing demi kesejahteraan bersama.", ar: "يعيش أهل القرية متكاتفين (كالخيزران والضفة) من أجل رفاه الجميع." },
        { target: "Jangan pulang dengan tangan kosong; bawalah sedikit buah tangan untuk tuan rumah.", ar: "لا تعد فارغ اليدين؛ احمل بعض الهدايا التذكارية لرب المنزل." },
      ],
      mistakes: [
        { wrong: "الخلط بين ringan tulang (نشيط) و berat tulang (كسول).", right: "ringan tulang = مجتهد نشيط، berat tulang = كسول متقاعس.", whyAr: "الذاكرة الدلالية لـ Simpulan Bahasa تعتمد على التضاد الرمزي الثابت." },
      ],
      quiz: [
        {
          promptAr: "ما المقصود بالمثل (di mana bumi dipijak, di situ langit dijunjung)؟",
          promptTarget: "اختر التفسير الأدق:",
          options: ["احترام قوانين وعادات المكان الذي تقيم فيه", "البناء فوق الجبال العالية", "السفر المتواصل دون استقرار", "تحدي القوانين المحلية"],
          answerIndex: 0,
          explanationAr: "المعنى (حيثما تطأ الأرض، ارفع السماء هناك) أي التزم بعادات وأنظمة البلد الذي تسكنه.",
        },
      ],
    },
    {
      id: "ms-c1-partikel-lah-kah-tah-and-penekanan",
      level: "C1",
      titleAr: "الضمائر الكلاسيكية والتوكيد بـ (-lah, -kah, -tah, -nya)",
      titleTarget: "Partikel Penegas (-lah, -kah, -tah) dan Penggandaan",
      summaryAr: "إدراك وظيفة (-tah) للتعجب والحيرة وبناء الأسئلة البلاغية والتوكيد في الصدارة.",
      formulas: [
        { labelAr: "التوزيع المعياري", pattern: "-kah (للاستفهام) · -lah (للتوكيد والأمر) · -tah (للسؤال الاستنكاري أو التعجب الداخلي!)" },
        { labelAr: "القاعدة الحاسمة", pattern: "لا تأتي (-lah / -kah / -tah) إلا على الجزء المقدَّم في بداية الجملة!" },
      ],
      explanationAr: [
        "لاحظ القاعدة الحاسمة لـ (-kah): لا يجوز إلصاق (-kah) في نهاية الجملة المألوفة (خطأ: Kamu hendak pergi ke manakah?)! بل يجب تقديم كلمة السؤال أو العنصر المراد تأكيده للصدارة ثم لصق (-kah) به: (Ke manakah kamu hendak pergi?).",
        "أما (-tah) فنادرة ومخصصة للتعبير عن التساؤل الحائر أو التعجب العميق في الخطاب الرفيع: (Apatah daya? = وما الحيلة؟، Bilatah agaknya? = متى يا ترى؟).",
      ],
      examples: [
        { target: "Siapakah yang bertanggungjawab atas kejayaan projek besar ini?", ar: "مَن هو المسؤول تحديداً عن نجاح هذا المشروع الكبير؟" },
        { target: "Apatah lagi yang dapat kami lakukan selain bersabar dan berusaha?", ar: "وما عسانا أن نفعل أكثر من الصبر والسعي؟" },
      ],
      mistakes: [
        { wrong: "Anda datang dari manakah?", right: "Dari manakah anda datang? (أو Anda datang dari mana?).", whyAr: "اللاحقة -kah تتطلب تقديم العنصر المستفهَم عنه إلى بداية الجملة (Ayat Tanya Songsang)." },
      ],
      quiz: [
        {
          promptAr: "اختر السؤال الصحيح الملتزم بقاعدة (-kah):",
          promptTarget: "اختر الصياغة المعيارية:",
          options: ["Bilakah majlis perasmian itu akan bermula?", "Majlis perasmian itu akan bermula bilakah?", "Adakah bilakah majlis itu bermula?", "Majlis bilakah akan bermula itu?"],
          answerIndex: 0,
          explanationAr: "عند إضافة -kah يُقدَّم الظرف (Bila) إلى صدارة السؤال: Bilakah...",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "ms-c2-syntactic-ambiguity-punctuation",
      level: "C2",
      titleAr: "رفع الالتباس التركيبي وفنون الترقيم التحريري الدقيق",
      titleTarget: "Ketaksaan Ayat (Ambiguiti) dan Kesatuan Makna",
      summaryAr: "تحليل الجمل ذات القراءتين المتداخلتين ومعالجة التركيب الهرمي بذكاء تحريري.",
      formulas: [
        { labelAr: "رفع لبس الوصف", pattern: "Anak pengarah yang cantik itu (من الجميلة: البنت أم المديرة؟) ← فصل بـ yang أو تعديل التركيب" },
        { labelAr: "وحدة الصدر والعجز", pattern: "تجنب الجمل المعلقة (Ayat Tergantung) التي تخلو من فاعل أو مسند حقيقي!" },
      ],
      explanationAr: [
        "من أخطر عيوب الجمل الأكاديمية في الملايوية وجود (Ayat Tergantung = جملة مبتورة)، مثل البدء بحرف جر أو رابط (Dalam mesyuarat itu telah memutuskan...)؛ فلا يوجد فاعل هنا لأن (Dalam mesyuarat itu) شبه جملة مجرور! التصحيح: (Mesyuarat itu telah memutuskan... أو Dalam mesyuarat itu, ahli lembaga telah memutuskan...).",
        "كما يعالج مستوى C2 التباس المعطوف والموصول بإعادة ترتيب الإضافات أو استعمال الفواصل الصحيحة.",
      ],
      examples: [
        { target: "Dalam artikel ini, penulis menghuraikan punca utama perubahan iklim.", ar: "في هذا المقال، يشرح الكاتبُ السببَ الرئيسي لتغير المناخ.", noteAr: "وجود الفاعل الصريح penulis يمنع بتر الجملة" },
        { target: "Buku cerita kanak-kanak tulisan sasterawan terkenal itu laris di pasaran.", ar: "راجَ كتاب قصص الأطفال الذي ألّفه ذلك الأديب الشهير في الأسواق." },
      ],
      mistakes: [
        { wrong: "Untuk berjaya dalam ujian ini memerlukan ketekunan (جملة مبتورة الفاعل بـ untuk).", right: "Kejayaan dalam ujian ini memerlukan ketekunan.", whyAr: "لا يصلح شبه الجملة (Untuk berjaya...) فاعلاً مباشراً للفعل memerlukan؛ نحوله إلى مصدر/اسم (Kejayaan)." },
      ],
      quiz: [
        {
          promptAr: "أي جملة كاملة الأركان وتخلو من خطأ الجملة المعلقة (Ayat Tergantung)؟",
          promptTarget: "اختر الجملة الصحيحة:",
          options: ["Kajian ini membuktikan bahawa tidur yang cukup meningkatkan fokus.", "Melalui kajian ini membuktikan bahawa tidur cukup baik.", "Dengan kajian ini telah membuktikan fokus meningkat.", "Untuk mengkaji ini membuktikan fokus."],
          answerIndex: 0,
          explanationAr: "الفاعل الصريح Kajian ini بدون حرف جر يسبق الفعل membuktikan يعطي جملة سليمة الأركان.",
        },
      ],
    },
    {
      id: "ms-c2-classical-hikayat-syntax",
      level: "C2",
      titleAr: "نحو الملايوية الكلاسيكية وتحويلها إلى المعاصرة (Bahasa Melayu Klasik)",
      titleTarget: "Struktur Bahasa Melayu Klasik (Hatta, Arakian, Kalakian)",
      summaryAr: "قراءة وتحليل بنى المخطوطات الكلاسيكية كـ Sejarah Melayu وتحويلها للملايوية المعيارية.",
      formulas: [
        { labelAr: "روابط الحقبة الكلاسيكية", pattern: "Maka · Hatta · Syahdan · Arakian · Alkisah · Adapun" },
        { labelAr: "أسلوب السرد المقلوب بالكلاسيكية", pattern: "Maka + فعل + lah + فاعل (Maka berjalanlah baginda masuk ke kota)" },
        { labelAr: "لواحق قديمة", pattern: "pun ... lah (فكانت تلك البداية: Hari pun malamlah = وحلّ المساء)" },
      ],
      explanationAr: [
        "في النصوص التراثية الملايوية (المعتمدة في امتحانات SPM/STPM)، يتصدر السرد بـ (Maka) و(Hatta) متبوعة بفعل ملحق بـ (-lah) ثم الفاعل، وتظهر ثنائية (pun ... lah) لإيقاع روائي سلس مثل: (Hatta berapa lamanya, maka sampailah ia ke negeri itu).",
        "عند التحويل إلى الملايوية المعاصرة، تُحذف أدوات الافتتاح المتكررة وتُرتب الجملة لـ (فاعل + فعل) مع تحديث الألفاظ مثل (gerangan / tiada / sebermula).",
      ],
      examples: [
        { target: "كلاسيكي: Setelah didengar oleh baginda sembah itu, maka baginda pun tersenyumlah.", ar: "ولما سمع جلالته ذلك العرض، تبسم الملك." },
        { target: "معاصر مكافئ: Apabila mendengar sembah itu, baginda pun tersenyum.", ar: "عندما سمع ذلك العرض، ابتسم جلالته." },
      ],
      mistakes: [
        { wrong: "إبقاء pun ... lah المزدوجة في تقارير الصحف الحديثة أو المذكرات الإدارية.", right: "تقتصر فإن هذه التراكيب على السرد التراثي والقصص التاريخية.", whyAr: "يميز المتقن بدقة بين بنية Hikayat التراثية وبنية Bahasa Melayu Moden." },
      ],
      quiz: [
        {
          promptAr: "حوّل الجملة الكلاسيكية (Maka pergilah Hang Tuah ke negeri Siam) إلى لغة معاصرة سليمة:",
          promptTarget: "اختر التحويل المعاصر الأدق:",
          options: ["Hang Tuah pun pergi ke negara Thailand (Siam).", "Maka pergilah adalah Hang Tuah.", "Hang Tuah ke Siam lah pergi.", "Adalah Hang Tuah pergi maka."],
          answerIndex: 0,
          explanationAr: "تُحذف maka و -lah التراثية ويُعاد ترتيب الفاعل Hang Tuah أولاً.",
        },
      ],
    },
    {
      id: "ms-c2-nuanced-arabic-sanskrit-register",
      level: "C2",
      titleAr: "الطبقات المعجمية (السنسكريتية والعربية والإنكليزية المعربة) في الأسلوب الرفيع",
      titleTarget: "Variasi Leksikal dan Retorik Bahasa Melayu Tinggi",
      summaryAr: "الاختيار الواعي بين الألفاظ الأصيلة والمقترضة علمياً وفلسفياً حسب السجل الأدبي أو الشرعي.",
      formulas: [
        { labelAr: "ثلاثيات التدرج الرفيع", pattern: "mati (مات) · meninggal dunia (توفي مهذباً) · wafat (الأنبياء/القادة) · mangkat (السلاطين)" },
        { labelAr: "التعريب القياسي الحديث", pattern: "إدخال المفردات التقنية بضبط التهجئة والزوائد: mengimplimentasikan / keobjektifan / rasionaliti" },
      ],
      explanationAr: [
        "يعكس اختيار اللفظ العربي-الملايوي أو السنسكريتي-الملايوي في الفصحى الماليزية مستوىً عالياً من الرقي والتخصص: فـ (syarikat, musyawarah, hikmah, muafakat, adab, iktibar) تمنح رصانة أخلاقية وقانونية عالية.",
        "كذلك تتبع الألفاظ الأجنبية الحديثة في المصطلحات العلمية قواعد إملائية صارمة لـ Dewan Bahasa dan Pustaka (DBP): مثلاً (kualiti لا quality، fokus لا focus، struktur لا structure، مع مراعاة عدم إسقاط الحرف في العنقود الساكن مثل menstabilkan).",
      ],
      examples: [
        { target: "Keputusan itu dicapai melalui muafakat yang berteraskan hikmah dan keadilan.", ar: "تم التوصل إلى ذلك القرار عبر توافق يرتكز على الحكمة والعدالة." },
        { target: "Keobjektifan analisis merupakan syarat mutlak dalam wacana ilmiah.", ar: "موضوعية التحليل شرط مطلق في الخطاب العلمي." },
      ],
      mistakes: [
        { wrong: "المزج العشوائي بالكلمات الإنجليزية غير المعرّبة (Bahasa Rojak) في النثر الرفيع.", right: "استعمال المقابل الملايوي المعياري (مثل: maklum balas بدل feedback).", whyAr: "يرفض المستوى الرفيع C2 خلط اللغات (Bahasa Rojak) ويحرص على نقاء الصياغة المعيارية." },
      ],
      quiz: [
        {
          promptAr: "أي تعبير يلتزم بسجل Bahasa Melayu Tinggi الخالي من خلط اللغات (Bahasa Rojak)؟",
          promptTarget: "اختر الصياغة الرفيعة:",
          options: ["Kami amat menghargai maklum balas pihak tuan.", "Kami appreciate sangat feedback daripada pihak tuan.", "Pihak tuan punya feedback kami sangat hargai.", "So, kami perlukan feedback segera."],
          answerIndex: 0,
          explanationAr: "تستبدل مكافئ (maklum balas) بـ feedback وتحافظ على بنية ملايوية خالصة.",
        },
      ],
    },
    {
      id: "ms-c2-complex-noun-clauses-bahawa-yang",
      level: "C2",
      titleAr: "تراكيب الاسمية الفاعلة والوصف المتداخل (Ayat Majmuk Campuran)",
      titleTarget: "Ayat Majmuk Campuran dan Klausa Nomina Kompleks",
      summaryAr: "إدارة الجمل المركبة متعددة الطبقات (وصل + تعليل + تكميل) بتوازن نحوي لا ينقطع.",
      formulas: [
        { labelAr: "جملة تكميلية فاعلاً", pattern: "Bahawa [جملة كاملة] + tidak dapat dinafikan (أن كذا... أمر لا يُنكر)" },
        { labelAr: "التداخل المزدوج", pattern: "[الموضوع] + yang [صلة 1] + [فعل رئيسي] + bahawa [متممة] + kerana [سبب]" },
      ],
      explanationAr: [
        "في التقارير الدستورية والرسائل الجامعية، يمكن أن تتصدر الجملة عبارة مصدرية مبدوءة بـ (Bahawa + جملة تامة) بوصفها الفاعل كله! وغالباً ما تُستتبع بـ (adalah jelas / merupakan fakta).",
        "عند تشعب الجمل داخل فقرة واحدة، احرص على وحدة زمنية ومنطقية مترابطة، وعلى وضوح الضمير العائد لئلا يتشتت المرجع.",
      ],
      examples: [
        { target: "Bahawa pendidikan berkualiti mampu mengubah nasib sesuatu generasi merupakan hakikat yang tidak dapat disangkal lagi.", ar: "إن كون التعليم الجيد قادراً على تغيير مصير جيلٍ ما يمثل حقيقةً لم تعد قابلةً للإنكار." },
        { target: "Penyelidik yang mengkaji fenomena tersebut mendapati bahawa perubahan suhu berlaku lebih pantas daripada yang dijangkakan.", ar: "وجد الباحث الذي يدرس تلك الظاهرة أن تغير الحرارة يحدث أسرع مما كان متوقعاً." },
      ],
      mistakes: [
        { wrong: "نسيان الفعل الرئيسي في جملة طويلة بدأت بـ yang.", right: "تأكد أن كل مبتدأ يتبعه predikat صريح مكتمل بعد إغلاق جملة الصلة.", whyAr: "تطويل جملة الصلة يؤدي أحياناً إلى نسيان الخبر، وهو ما يُفسد تمام الجملة." },
      ],
      quiz: [
        {
          promptAr: "في جملة: (Hakikat bahawa usaha gigih membawa kejayaan tidak boleh dinafikan)، ما وظيفة العبارة المبدوءة بـ bahawa؟",
          promptTarget: "حدد الوظيفة النحوية:",
          options: ["متمّمة توضيحية للاسم Hakikat (جملة تكملية اسمية)", "حرف جر مكاني", "فعل مبني للمجهول", "صيغة أمر مهذبة"],
          answerIndex: 0,
          explanationAr: "العبارة بعد bahawa تشرح وتكمل مضمون الاسم المجرد Hakikat.",
        },
      ],
    },
    {
      id: "ms-c2-nuanced-semantic-precision-kata",
      level: "C2",
      titleAr: "الفروق الدلالية الدقيقة بين المترادفات الظاهرة (Dari segi vs Dalam segi / Iaitu vs Yakni)",
      titleTarget: "Ketepatan Diksi dan Sinonim Kontekstual",
      summaryAr: "حسم الفوارق الدقيقة التي تميز المحرر الخبير في اختيار الحرف أو الفعل المطابق للسياق.",
      formulas: [
        { labelAr: "التعاريف والتوضيح", pattern: "iaitu (لشرح عنصر مذكور إجمالاً)  |  yakni (لتكافؤ دقيق أكثر)" },
        { labelAr: "من حيث / في مجال", pattern: "dari segi (من ناحية كذا — وليس dalam segi!)" },
        { labelAr: "فروق أفعال الإبصار والقول", pattern: "menonton (مشاهدة فيلم/عرض) ≠ melihat (رؤية عامة) ≠ memerhati (مراقبة دقيقة)" },
      ],
      explanationAr: [
        "الاختيار الدقيق للكلمة (Diksi) في C2 يفصل بين العادي والمتقن: فنقول (dari segi kualiti = من حيث الجودة، لا pada segi ولا dalam segi)، ونقول (berdasarkan maklumat = بناءً على المعلومات، لا berdasarkan kepada).",
        "كما ننتبه للتمييز بين (pedalaman = المناطق الداخلية النائية في البلاد، مقابل pendalaman = تعميق نهر أو حفر)، وبين (ganti rugi = تعويض مالي، مقابل gantirugi المتصلة الخطأ).",
      ],
      examples: [
        { target: "Dari segi struktur, projek ini melibatkan dua fasa utama, iaitu perancangan dan pelaksanaan.", ar: "من حيث الهيكلية، يتضمن هذا المشروع مرحلتين رئيسيتين، ألا وهما التخطيط والتنفيذ." },
        { target: "Projek pendalaman sungai itu amat penting bagi penduduk di kawasan pedalaman.", ar: "مشروع تعميق ذلك النهر بالغ الأهمية للسكان في المناطق الداخلية النائية." },
      ],
      mistakes: [
        { wrong: "Penduduk di kawasan pendalaman.", right: "Penduduk di kawasan pedalaman.", whyAr: "المناطق الداخلية هي pedalaman (بدون نون الأنفية)، أما pendalaman فتعني التعميق." },
      ],
      quiz: [
        {
          promptAr: "اختر الكلمة الصحيحة بمعنى (المناطق الريفية الداخلية النائية):",
          promptTarget: "Kerajaan sedang memperluas capaian internet ke kawasan ___.",
          options: ["pedalaman", "pendalaman", "mendalam", "kedalaman"],
          answerIndex: 0,
          explanationAr: "pedalaman تشير للمناطق الداخلية النائية؛ بينما pendalaman مصدر عملية التعميق، وkedalaman معناها العُمق.",
        },
      ],
    },
  ],
};
