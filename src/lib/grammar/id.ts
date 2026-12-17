import type { LanguageGrammarCurriculum } from "./types";

export const ID_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "id",
  nameAr: "الإندونيسية",
  nativeName: "Bahasa Indonesia",
  flag: "🇮🇩",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الإندونيسية الكامل من A1 إلى C2: غياب التصريف الزمني والاعتماد على مؤشرات الزمن، ضمائر الجمع الشاملة (kita vs kami)، نظام البادئات واللواحق الفعلية (meN-, ber-, di-, ter-, peN-...-an)، المبني للمجهول الموضوعي، ومستويات الفصحى والعامية.",
  rules: [
    // ==================== A1 ====================
    {
      id: "id-a1-svo-no-copula",
      level: "A1",
      titleAr: "الجملة الأساسية (SVO) وعدم وجود فعل الكينونة الإلزامي",
      titleTarget: "Kalimat Dasar (Tanpa Kopula & Jenis Kelamin)",
      summaryAr: "تشكيل جملة كاملة فوراً دون تصريف أفعال أو تذكير وتأنيث أو أداة تعريف.",
      formulas: [
        { labelAr: "جملة اسمية / وصفية", pattern: "المبتدأ + الاسم أو الصفة مباشرة (Saya guru / Rumah ini besar)" },
        { labelAr: "جملة فعلية", pattern: "فاعل + فعل ثابت (لا يتغير!) + مفعول (Saya makan nasi)" },
      ],
      explanationAr: [
        "الإندونيسية تخلو من تصريف الأفعال بحسب الشخص أو الزمن، ومن التذكير والتأنيث النحوي؛ فالفعل (makan = يأكل) يظل كما هو مع الجميع.",
        "لا يُشترط فعل كينونة (يكون) قبل الصفات والأماكن! كلمة (adalah) تُستعمل فقط لتعريف أو مساواة اسمين في الكتابة الرسمية: (Jakarta adalah ibu kota Indonesia).",
      ],
      examples: [
        { target: "Saya pelajar dan rumah saya dekat dari sekolah.", ar: "أنا طالب وبيتي قريب من المدرسة." },
        { target: "Dia minum teh manis setiap pagi.", ar: "هو/هي يشرب الشاي الحلو كل صباح." },
      ],
      mistakes: [
        { wrong: "Kopi ini adalah sangat enak.", right: "Kopi ini sangat enak.", whyAr: "كلمة adalah لا تأتي قبل الصفة (enak)، بل قبل الأسماء في الجمل التعريفية الرسمية فقط." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة الإندونيسية السليمة لمعنى (هذا الكتاب جديد):",
          promptTarget: "اختر الإجابة الصحيحة:",
          options: ["Buku ini baru.", "Buku ini adalah baru.", "Ini baru buku.", "Buku baru ini adalah."],
          answerIndex: 0,
          explanationAr: "الصفة (baru) تأتي مباشرة بعد المبتدأ المعرّف بـ ini دون adalah.",
        },
      ],
    },
    {
      id: "id-a1-pronouns-kita-kami",
      level: "A1",
      titleAr: "الضمائر والفرق بين (Kita و Kami) و (Saya و Aku)",
      titleTarget: "Kata Ganti (kita vs kami, saya vs aku)",
      summaryAr: "التمييز الدقيق بين (نحن شاملة للمخاطَب) و(نحن حصرية بدونه) ودرجات التهذيب.",
      formulas: [
        { labelAr: "Kita vs Kami", pattern: "kita = أنا وأنت (شاملة للمخاطَب)  |  kami = أنا وفريقي دونك (حصرية)" },
        { labelAr: "Saya vs Aku", pattern: "saya (رسمي ومهذب للجميع) · aku / -ku (حميمي للأصدقاء والعائلة)" },
      ],
      explanationAr: [
        "إذا كنت تتحدث مع صديقك وتقترح عليه (لنذهب معنا = أنت أيضاً)، استخدم (kita). أما إذا كنت تخبر معلماً بأنكم أنت وعائلتك ذهبتم أمس دونه، فاستخدم (kami) حصراً.",
        "كذلك تتجنب الإندونيسية أحياناً ضمير (Anda = حضرتك / kamu = أنت) باستعمال اللقب أو الاسم مباشرة للاحترام: (Apakah Bapak mau kopi? = هل يريد السيد قهوة؟).",
      ],
      table: {
        titleAr: "جدول الضمائر الأساسية والمختصرة",
        headers: ["المعنى", "رسمي/محايد", "مألوف", "ملكية لاحقة"],
        rows: [
          ["أنا", "saya", "aku", "...saya / ...ku"],
          ["أنتَ/أنتِ", "Anda", "kamu", "...Anda / ...mu"],
          ["هو/هي", "beliau (توقير) / dia", "dia", "...nya"],
          ["نحن (شامل / حصري)", "kita / kami", "kita / kami", "...kita / ...kami"],
          ["هم", "mereka", "mereka", "...mereka"],
        ],
      },
      examples: [
        { target: "Mari kita belajar bersama malam ini!", ar: "هيا بنا (نحن وأنت) ندرس معاً الليلة!" },
        { target: "Maaf, kami sudah mau pulang sekarang.", ar: "عذراً، نحن (مجموعتنا دونكم) على وشك العودة للبيت الآن." },
      ],
      mistakes: [
        { wrong: "قول للغريب: Kami pergi ke mana? (بمعنى: أين نذهب نحن وأنت؟).", right: "Kita pergi ke mana?", whyAr: "بما أن المخاطَب مشمول في الذهاب، يجب استخدام kita لا kami." },
      ],
      quiz: [
        {
          promptAr: "تقول لموظف الاستقبال (نحن من مصر — زوجتك وأنت دون الموظف):",
          promptTarget: "Selamat pagi, ___ berasal dari Mesir.",
          options: ["kami", "kita", "mereka", "kalian"],
          answerIndex: 0,
          explanationAr: "المستمع غير مشمول في المجموعة، فنختار نحن الحصرية: kami.",
        },
      ],
    },
    {
      id: "id-a1-time-markers-aspect",
      level: "A1",
      titleAr: "مؤشرات الزمن والحالة (Sudah, Belum, Sedang, Akan)",
      titleTarget: "Penanda Waktu dan Aspek",
      summaryAr: "تحديد الماضي والمستقبل والاستمرار بكلمات مساعدة قبل الفعل بدل تغيير تصريفه.",
      formulas: [
        { labelAr: "التمام والانتهاء", pattern: "sudah (قد / بالفعل)  |  belum (لم ... بعد)" },
        { labelAr: "الاستمرار والمستقبل", pattern: "sedang (الآن جاري الحدث)  |  akan (سوف)" },
      ],
      explanationAr: [
        "بما أن الفعل لا يتغير في الزمن، نضع مؤشراً قبله عند الحاجة: (Saya sudah makan = أكلتُ بالفعل)، وإذا لم يحدث بعد نُجيب بـ (Belum = ليس بعد / لم أفعل بعد).",
        "انتبه: نفي السؤال بـ (Sudah...?) في الإندونيسية هو (Belum = ليس بعد)، لا (Tidak)! لأن (tidak) تعني رفضاً مطلقاً.",
      ],
      examples: [
        { target: "Apakah kamu sudah makan? Belum, saya baru mau memasak.", ar: "هل أكلتَ بالفعل؟ ليس بعد، سأبدأ بالطبخ للتو." },
        { target: "Dia sedang membaca buku dan besok akan ujian.", ar: "هو يقرأ كتاباً الآن وغداً سيخوض امتحاناً." },
      ],
      mistakes: [
        { wrong: "Sudah mandi? Tidak.", right: "Sudah mandi? Belum.", whyAr: "الرد الطبيعي المنفي على سؤال (هل فعلت уже/sudah؟) هو belum." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة بمعنى (الأطفال نائمون الآن — مستمر):",
          promptTarget: "Anak-anak ___ tidur di kamar.",
          options: ["sedang", "sudah", "akan", "belum"],
          answerIndex: 0,
          explanationAr: "كلمة sedang توضح أن الفعل يحدث في هذه اللحظة.",
        },
      ],
    },
    {
      id: "id-a1-negation-tidak-bukan-jangan",
      level: "A1",
      titleAr: "أدوات النفي الثلاث (Tidak و Bukan و Jangan)",
      titleTarget: "Kata Negasi: tidak, bukan, jangan",
      summaryAr: "التمييز القاطع بين نفي الفعل والصفة (tidak) ونفي الاسم (bukan) والنهي (jangan).",
      formulas: [
        { labelAr: "tidak", pattern: "ينفي الأفعال والصفات (Saya tidak tahu / Ini tidak mahal)" },
        { labelAr: "bukan", pattern: "ينفي الأسماء (Saya bukan dokter / Ini bukan buku saya)" },
        { labelAr: "jangan", pattern: "للنهي (لا تفعل!: Jangan lupa! = لا تنسَ)" },
      ],
      explanationAr: [
        "من السهل إتقان النفي في الإندونيسية بالقاعدة الذهبية: الاسم يُنفى بـ (bukan)، أما الفعل والصفة والظرف فتُنفى بـ (tidak).",
        "تستعمل (bukan) أحياناً قبل جملة فعلية لعمل تصحيح حاد (بمعنى: ليس هذا بل ذاك): (Dia bukan marah, melainkan sedih = هو ليس غاضباً بل حزين).",
      ],
      examples: [
        { target: "Dia bukan orang Jepang; dia berasal dari Korea.", ar: "هو ليس يابانياً؛ هو من كوريا." },
        { target: "Hari ini tidak panas, jadi jangan pakai jaket tebal.", ar: "اليوم ليس حاراً، لذا لا ترتدِ سترة سميكة." },
      ],
      mistakes: [
        { wrong: "Ini tidak buku saya.", right: "Ini bukan buku saya.", whyAr: "كلمة buku (كتاب) اسم؛ ونفي الأسماء في الإندونيسية يكون بـ bukan." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة النفي المناسبة هنا (أنا لستُ متعباً — Lelah صفة):",
          promptTarget: "Saya ___ lelah, ayo kita jalan lagi.",
          options: ["tidak", "bukan", "jangan", "belum"],
          answerIndex: 0,
          explanationAr: "الصفة (lelah = متعب) تُنفى بأداة النفي tidak.",
        },
      ],
    },
    {
      id: "id-a1-noun-phrase-dm-classifiers",
      level: "A1",
      titleAr: "ترتيب النعت والمضاف (قانون DM) وألفاظ التعداد",
      titleTarget: "Hukum DM (Diterangkan-Menerangkan) & Kata Penggolong",
      summaryAr: "الاسم دائماً قبل الصفة وقبل المضاف إليه، واستعمال (buah, orang, ekor) عند العدّ.",
      formulas: [
        { labelAr: "قانون DM (الشيء أولاً ثم الوصف)", pattern: "الاسم + الصفة/المالك/الإشارة (rumah besar ini = هذا البيت الكبير)" },
        { labelAr: "ألفاظ التعداد الشائعة", pattern: "عدد + orang (بشر) / ekor (حيوانات) / buah (أشياء عامة) + اسم" },
      ],
      explanationAr: [
        "مثل العربية، تضع الإندونيسية الموصوف أولاً والصفة بعده (kopi panas = قهوة ساخنة)، والمملوك قبل المالك (tas ibu = حقيبة الأم)، وتنتهي العبارة باسم الإشارة (ini / itu) في الآخر!",
        "تسبق الأسماءَ المعدودة ألفاظُ تصنيف (Classifiers)، أشهرها ثلاثة: (orang) للناس، (ekor = ذيل) للحيوانات، و(buah = ثمرة) للأشياء والأبنية، وقد يختصرها اللفظ بـ (se- = واحد: seorang guru = معلم واحد).",
      ],
      examples: [
        { target: "Saya punya dua ekor kucing putih yang lucu.", ar: "لديّ قطتان بيضاوان لطيفتان." },
        { target: "Rumah baru teman saya itu sangat luas.", ar: "بيت صديقي الجديد ذلك واسع جداً." },
      ],
      mistakes: [
        { wrong: "Ini mobil merah (بمعنى: هذه السيارة الحمراء).", right: "Mobil merah ini.", whyAr: "تأتي ini في نهاية المركب الاسمي للإشارة المحددة (السيارة الحمراء هذه)؛ أما Ini mobil merah فتعني جملة كاملة (هذه سيارة حمراء)." },
      ],
      quiz: [
        {
          promptAr: "اختر لفظ التصنيف المناسب لعدّ (دجاجة / كلب — حيوان):",
          promptTarget: "Di halaman ada tiga ___ ayam.",
          options: ["ekor", "orang", "buah", "lembar"],
          answerIndex: 0,
          explanationAr: "جميع الحيوانات والطيور والأسماك تُعد بـ ekor.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "id-a2-ber-prefix",
      level: "A2",
      titleAr: "بادئة الأفعال اللازمة والامتلاك (Ber-)",
      titleTarget: "Imbuhan Ber- (Aktivitas & Kepemilikan)",
      summaryAr: "فهم دلالات البادئة (ber-) للتعبير عن النشاط العام أو الامتلاك أو ارتداء الشيء.",
      formulas: [
        { labelAr: "الوظائف الأساسية", pattern: "ber + فعل/اسم → نشاط لازم (berjalan = يمشي) · امتلاك (beranak) · ارتداء (berkacamata)" },
        { labelAr: "تبسيط r", pattern: "ber + kerja → bekerja | ber + ajar → belajar (استثناء شاذ مشهور)" },
      ],
      explanationAr: [
        "البادئة (ber-) هي بوابة الأفعال اللازمة التي لا تحتاج مفعولاً به مباشراً (bermain = يلعب، berbicara = يتحدث، berlibur = يقضي عطلة).",
        "عند إضافتها للأسماء تخلق معاني غنية: (bersepeda = يركب الدراجة)، (berbaju merah = يرتدي قميصاً أحمر)، (berisi = يحتوي على).",
      ],
      examples: [
        { target: "Mereka sedang berdiskusi dan belajar bersama di perpustakaan.", ar: "هم يتناقشون ويدرسون معاً في المكتبة." },
        { target: "Pria yang berkacamata itu bekerja sebagai insinyur.", ar: "الرجل الذي يرتدي نظارات يعمل مهندساً." },
      ],
      mistakes: [
        { wrong: "Dia berajar bahasa Indonesia.", right: "Dia belajar bahasa Indonesia.", whyAr: "الجمع بين ber و ajar يتحول إملائياً إلى belajar استثناءً." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة بمعنى (يركب السيارة / يسافر بالسيارة — mobil):",
          promptTarget: "Kami ___ ke Bandung akhir pekan ini.",
          options: ["bermobil", "memobil", "dimobil", "termobil"],
          answerIndex: 0,
          explanationAr: "إضافة ber- لاسم وسيلة المواصلات تعني استخدامها للتنقل (bermobil / bersepeda).",
        },
      ],
    },
    {
      id: "id-a2-men-prefix-nasalization",
      level: "A2",
      titleAr: "بادئة الأفعال المتعدية (MeN-) وقواعد الإدغام الصوتي",
      titleTarget: "Imbuhan MeN- dan Peluluhan (k, p, t, s)",
      summaryAr: "قواعد تغيّر الحرف الأول (k, t, p, s) عند إضافة بادئة الفعل المتعدي المبني للمعلوم.",
      formulas: [
        { labelAr: "قاعدة الكيتوبس (k, t, p, s تسقط!)", pattern: "k→meng (kirim→mengirim) · t→men (tulis→menulis) · p→mem (pakai→memakai) · s→meny (sapu→menyapu)" },
        { labelAr: "الحروف التي لا تسقط", pattern: "b, f, v→mem- | d, c, j→men- | g, h, علة→meng- | l, m, n, r, w, y→me-" },
      ],
      explanationAr: [
        "تُحوِّل (meN-) الجذر إلى فعل متعدٍّ مبني للمعلوم: (tulis = اكتب ← menulis = يكتب). وأهم قاعدة صوتية هي اختفاء الحروف المهموسة (K, P, T, S) وانصهارها في الأنفية (ng, m, n, ny) إذا تلاها حرف صوتي!",
        "تُستخدم الجذور المجردة بدون (meN-) في الأوامر المباشرة: (Tulis namamu! = اكتب اسمك!) وفي العامية، بينما تتطلب الفصحى وجود (meN-) في الجملة الخبرية.",
      ],
      table: {
        titleAr: "جدول تصريف بادئة meN-",
        headers: ["الحرف الأول", "البادئة", "مثال الجذر", "الفعل الكامل (تسقط k,p,t,s)"],
        rows: [
          ["حرف علة / g / h / k", "meng-", "ambil / kirim", "mengambil / mengirim (حذفت k)"],
          ["b / f / p / v", "mem-", "baca / pakai", "membaca / memakai (حذفت p)"],
          ["c / d / j / t", "men-", "cari / tulis", "mencari / menulis (حذفت t)"],
          ["s", "meny-", "sewa / simpan", "menyewa / menyimpan (حذفت s)"],
        ],
      },
      examples: [
        { target: "Ibu sedang memasak sup dan memotong sayuran.", ar: "الأم تطبخ الحساء وتقطع الخضار الآن." },
        { target: "Saya menulis surat lalu mengirimnya ke kantor pos.", ar: "كتبتُ رسالة ثم أرسلتُها إلى مكتب البريد." },
      ],
      mistakes: [
        { wrong: "Dia mentulis pesan.", right: "Dia menulis pesan.", whyAr: "الحرف t في الجذر tulis يسقط بعد البادئة الأنفية men- (ما عدا الكلمات الدخيلة غير المتأقلمة مثل mentransfer)." },
      ],
      quiz: [
        {
          promptAr: "صغ الفعل المتعدي من الجذر (pinjam = استعر):",
          promptTarget: "Bolehkah saya ___ buku ini?",
          options: ["meminjam", "mempinjam", "mepinjam", "mengpinjam"],
          answerIndex: 0,
          explanationAr: "يسقط حرف p الأول وتبقى البادئة الأنفية mem- لتصبح meminjam.",
        },
      ],
    },
    {
      id: "id-a2-yang-relative-emphasis",
      level: "A2",
      titleAr: "الاسم الموصول الشامل وتركيب التخصيص (Yang)",
      titleTarget: "Kata Penghubung 'Yang'",
      summaryAr: "الاستعمالات الثلاثة لكلمة yang: الوصل، وتكوين اسم من صفة، والتمييز بين الصفتين.",
      formulas: [
        { labelAr: "الصلة والوصف", pattern: "اسم + yang + فعل/صفة (Orang yang datang kemarin = الشخص الذي جاء أمس)" },
        { labelAr: "جعل الصفة اسماً", pattern: "yang + صفة (Saya suka yang biru = أحبُّ اللونَ الأزرق / الشيءَ الأزرق)" },
      ],
      explanationAr: [
        "تحمل (yang) معنى (الذي / التي / الذين) دون أي تغيير للجنس أو العدد، وتُستخدم أيضاً لتحديد صفة بارزة أو تباين: (Baju yang merah = القميص الأحمر تحديداً دون غيره).",
        "عند تكوين التفضيل أو الاختيار من بين بدائل بدون تكرار الاسم، تضع (yang) مباشرة قبل الصفة: (Mana yang lebih murah? = أيهما الأرخص؟).",
      ],
      examples: [
        { target: "Tolong ambilkan tas yang berwarna hitam di atas meja.", ar: "من فضلك ناولني الحقيبة ذات اللون الأسود فوق الطاولة." },
        { target: "Yang paling penting adalah kesehatan keluarga.", ar: "الشيء الأهم هو صحة العائلة." },
      ],
      mistakes: [
        { wrong: "Siapa yang datang adalah teman saya (خطأ تراكب).", right: "Orang yang datang itu teman saya.", whyAr: "للموصول الإخباري عن شخص معلوم نستخدم اسم العام مثل orang قبل yang لا أداة السؤال siapa." },
      ],
      quiz: [
        {
          promptAr: "ترجم بدقة: (أيهما الأفضل؟):",
          promptTarget: "Dari kedua film ini, mana ___?",
          options: ["yang lebih bagus", "lebih bagus yang", "apa bagus", "yang paling dua"],
          answerIndex: 0,
          explanationAr: "يسبق الاسم الموصول yang الصفة عند الاستفهام عن الاختيار بدون تكرار الاسم.",
        },
      ],
    },
    {
      id: "id-a2-comparatives-superlatives",
      level: "A2",
      titleAr: "المقارنة والتفضيل (Lebih ... daripada و Paling / Ter-)",
      titleTarget: "Tingkat Perbandingan (lebih, sama, paling / ter-)",
      summaryAr: "تكوين درجات المقارنة والتساوي والتفضيل الأعلى ببساطة متناهية.",
      formulas: [
        { labelAr: "المساواة", pattern: "se + صفة + اسم  أو  sama + صفة + -nya dengan" },
        { labelAr: "المقارنة", pattern: "lebih + صفة + daripada / dari (أكثر ... من)" },
        { labelAr: "التفضيل", pattern: "paling + صفة  أو  ter + صفة (الأكبر: paling besar / terbesar)" },
      ],
      explanationAr: [
        "لا تتغير الصفة نفسها أبداً في المقارنة، بل نسبقها بـ (lebih = أكثر) أو (kurang = أقل)، ثم أداة المقارنة (daripada).",
        "في التفضيل، تُستعمل (paling) قبيل كل الصفات وخاصة الطويلة (paling mahal = الأغلى)، بينما تعادلها البادئة (ter-) في الأسلوب الرسمي والمختصر (terbaik = الأفضل، tertinggi = الأعلى).",
      ],
      examples: [
        { target: "Kereta cepat lebih nyaman daripada bus antarkota.", ar: "القطار السريع أريح من حافلة ما بين المدن." },
        { target: "Gunung Jayawijaya adalah puncak tertinggi di Indonesia.", ar: "جبل جاياويجايا هو أعلى قمة في إندونيسيا." },
      ],
      mistakes: [
        { wrong: "Dia paling tertinggi di kelas.", right: "Dia paling tinggi (أو tertinggi) di kelas.", whyAr: "ممنوع الجمع بين paling والبادئة ter- معاً لأنهما تؤديان نفس معنى التفضيل الأعلى." },
      ],
      quiz: [
        {
          promptAr: "اختر صيغة التساوي السليمة (طويل بنفس طول أخي — tinggi):",
          promptTarget: "Saya ___ kakak saya.",
          options: ["setinggi", "lebih tinggi", "tertinggi", "paling tinggi"],
          answerIndex: 0,
          explanationAr: "البادئة se- قبل الصفة تعني (بنفس درجة / بمثل...).",
        },
      ],
    },
    {
      id: "id-a2-prepositions-di-ke-dari",
      level: "A2",
      titleAr: "حروف الجر المكانية والفرق بين (di) و (di-)",
      titleTarget: "Kata Depan Tempat (di, ke, dari) vs Awalan di-",
      summaryAr: "القاعدة الإملائية الحاسمة للفصل بين حرف الجر (di) وبادئة المبني للمجهول (di-).",
      formulas: [
        { labelAr: "حرف جر مكان (مفصول بمسافة!)", pattern: "di rumah · di atas · ke kantor · dari Jakarta" },
        { labelAr: "بادئة المجهول (متصلة بالفعل!)", pattern: "dibaca (يُقرأ) · ditulis (يُكتب) · dimasak (يُطبخ)" },
      ],
      explanationAr: [
        "من أكثر الأخطاء شيوعاً حتى لدى المتقدمين الخلط بين كتابة (di) مفصولة ومتصلة: إذا جاء بعدها مكان/زمان تُفصل حتماً (di sini, di jalan)، وإذا اتصلت بجذر فعل فهي علامة المبني للمجهول وتُكتب ملتصقة (dibuka = يُفتح).",
        "عند التخصيص الدقيق نركب (di / ke / dari) مع (atas, bawah, dalam, luar, depan, belakang, samping).",
      ],
      examples: [
        { target: "Kunci mobil diletakkan di atas meja di ruang tamu.", ar: "وُضِع مفتاح السيارة فوق الطاولة في غرفة الضيوف." },
        { target: "Besok pagi saya berangkat dari Surabaya ke Bali.", ar: "غداً صباحاً أنطلق من سورابايا إلى بالي." },
      ],
      mistakes: [
        { wrong: "Buku itu ada dimeja dan di baca oleh Rina.", right: "Buku itu ada di meja dan dibaca oleh Rina.", whyAr: "di قبل الاسم (meja) تُفصل كحرف جر، وقبل الفعل (baca) تتصل كعلامة للمبني للمجهول." },
      ],
      quiz: [
        {
          promptAr: "اختر الإملاء القياسي الصحيح للجملة (تُغلق البوابة في الليل):",
          promptTarget: "Gerbang ___ pada malam hari.",
          options: ["ditutup", "di tutup", "menutup", "ketutup"],
          answerIndex: 0,
          explanationAr: "tutp فعل في المجهول لذا تتصل به di- دون مسافة: ditutup.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "id-b1-passive-voice-di-vs-object-focus",
      level: "B1",
      titleAr: "المبني للمجهول (Di-) وبنية الفاعل الشخصي (Passive Type 2)",
      titleTarget: "Kalimat Pasif (Tipe 1: di- dan Tipe 2: Kata Ganti)",
      summaryAr: "أهم قاعدة أسلوبية في الإندونيسية: التبديل الصارم بين المجهول للغائب (di-) وللمتكلم والمخاطَب!",
      formulas: [
        { labelAr: "النوع 1 (الفاعل غائب — هو/هم/اسم)", pattern: "المفعول + di + الجذر + (oleh الفاعل)" },
        { labelAr: "النوع 2 (الفاعل أنا/أنت/نحن — ممنوع di-!)", pattern: "المفعول + الضمير (saya/kamu/kami/kita) + الجذر (بدون meN- ولا di-!)" },
      ],
      explanationAr: [
        "قاعدة حديدية في الفصحى الإندونيسية: لا يجوز استخدام (di-) عندما يكون الفاعل ضمير متكلم أو مخاطَب (لا نقول أبداً: Buku itu dibaca oleh saya!).",
        "بدلاً من ذلك، في النوع الثاني (Object Focus) نضع المفعول أولاً ثم الضمير ملاصقاً للجذر المجرد بدون فاصل بينهما: (Buku itu sudah saya baca = قد قرأتُ ذلك الكتاب، Kopi ini akan kami minum).",
      ],
      examples: [
        { target: "Surat itu sudah dikirim oleh sekretaris tadi pagi.", ar: "أُرسلت تلك الرسالة من قِبل السكرتيرة صباح اليوم (نوع 1 — اسم غائب)." },
        { target: "Tugas ini harus kita selesaikan sebelum hari Jumat.", ar: "هذا الواجب يجب أن نُنجزه (نحن) قبل يوم الجمعة (نوع 2 — ضمير kita)." },
      ],
      mistakes: [
        { wrong: "Kue itu dimakan oleh saya.", right: "Kue itu saya makan.", whyAr: "الفاعل المتكلم saya يفرض استخدام المجهول من النوع الثاني (ضمير + جذر مجرد) وتُمنع di-." },
      ],
      quiz: [
        {
          promptAr: "اختر المبني للمجهول السليم لجملة (سأشتري هذا القميص غداً — فاعل saya):",
          promptTarget: "Kemeja ini akan ___ besok.",
          options: ["saya beli", "dibeli oleh saya", "saya membeli", "membeli saya"],
          answerIndex: 0,
          explanationAr: "علامة المستقبل akan تسبق الضمير saya ثم يأتي الجذر beli مجرداً.",
        },
      ],
    },
    {
      id: "id-b1-kan-and-i-suffixes",
      level: "B1",
      titleAr: "اللاحقتان الدلاليتان (-kan السببية/لصالح الغير و -i المكانية/التكرار)",
      titleTarget: "Akhiran -kan dan -i pada Kata Kerja",
      summaryAr: "الفرق المحوري بين أخذ المفعول (بالمعنى السببي -kan) والمفعول المكاني (-i).",
      formulas: [
        { labelAr: "meN-...-kan (يُفعل شيئاً بـ / لأجل غيره)", pattern: "memasukkan (يُدخل شيئاً) · membelikan (يشتري لشخصٍ)" },
        { labelAr: "meN-...-i (يتجه نحو مكان/شخص/يكرر)", pattern: "memasuki (يدخل مكاناً) · mengirimi (يرسل لشخصٍ)" },
      ],
      explanationAr: [
        "انظر هذا التناظر الرائع: في (memberikan buku kepada Ali) المفعول المباشر هو الكتاب (يتحرك) فيأخذ (-kan)، أما في (memberi Ali buku) فالمستفيد شخصي فيختصر. وفي (mengirimkan paket ke ibu) مقابل (mengirimi ibu paket) يكون الشخص المستلم بعد الفعل مباشرة مع (-i)!",
        "وبنفس القياس: (membersihkan = ينظف [يجعله نظيفاً]) مقابل (mendatangi = يأتي إلى [مكان]).",
      ],
      examples: [
        { target: "Ayah membelikan adik sepeda baru; ayah juga mengirimi nenek buah.", ar: "اشترى أبي لأخي الصغير دراجة جديدة؛ وأرسل لجدتي فاكهة." },
        { target: "Semua tamu sudah memasuki ruang rapat.", ar: "دخل جميع الضيوف إلى قاعة الاجتماعات." },
      ],
      mistakes: [
        { wrong: "Saya memasuki buku ke dalam tas.", right: "Saya memasukkan buku ke dalam tas.", whyAr: "إدخال شيء إلى وعاء يأخذ اللاحقة السببية -kan (memasukkan) لا المكانية -i." },
      ],
      quiz: [
        {
          promptAr: "اختر الفعل الأدق لجملة (الطائرة تهبط نحو المدرج / تقترب من المطار — dekat):",
          promptTarget: "Pesawat itu sedang ___ bandara.",
          options: ["mendekati", "mendekatkan", "berdekat", "terdekat"],
          answerIndex: 0,
          explanationAr: "الاقتراب من مكان ثابت يأخذ اللاحقة المكانية -i (mendekati).",
        },
      ],
    },
    {
      id: "id-b1-ter-prefix-accidental-state",
      level: "B1",
      titleAr: "البادئة (Ter-) للحالة الثابتة، عدم القصد، أو الإمكان",
      titleTarget: "Imbuhan Ter- (Keadaan, Ketidaksengajaan, Kemampuan)",
      summaryAr: "التمييز بين المجهول المقصود (di-) والحدث العرضي غير المقصود أو الحالة الثابتة (ter-).",
      formulas: [
        { labelAr: "حالة نتيجة قائمة", pattern: "Pintu terbuka (الباب مفتوح الآن) · tertulis (مكتوب)" },
        { labelAr: "حدث عرضي بلا قصد", pattern: "tertidur (غفا رغماً عنه) · terjatuh (سقط سهواً) · terbawa (أخذه بالخطأ)" },
        { labelAr: "القدرة في النفي", pattern: "tidak terkalahkan (لا يُهزم) · tidak terdengar (غير مسموع)" },
      ],
      explanationAr: [
        "فارق رائع بين (di-) و(ter-): جملة (Buku saya dibawa Andi) تعني أخذ أندي كتابي بقصد، أما (Buku saya terbawa Andi) فتعني حمله معه عن طريق الخطأ دون انتباه!",
        "كما تصف (ter-) أن الحالة استقرت وصارت مشاهَدة دون التفكير بمن فعلها: (Lampu itu sudah terpasang = المصباح مُركّب وجاهز).",
      ],
      examples: [
        { target: "Maaf, saya tertidur karena terlalu lelah setelah bekerja.", ar: "عذراً، لقد غلبني النوم رغماً عني بسبب الإرهاق بعد العمل." },
        { target: "Nama pemenang sudah tertulis di papan pengumuman.", ar: "اسم الفائز مكتوب بالفعل على لوحة الإعلانات." },
      ],
      mistakes: [
        { wrong: "Gelas itu dipecahkan (عندما سقط من يدك مصادفةً).", right: "Gelas itu terpecah / jatuh tanpa sengaja.", whyAr: "الحدث غير العمدي يعبّر عنه بـ ter- أو jatuh." },
      ],
      quiz: [
        {
          promptAr: "أي كلمة تعني (مغلق في وضع الثبات حالياً — tutup)؟",
          promptTarget: "Toko itu masih ___ karena hari libur.",
          options: ["tertutup", "ditutup oleh saya", "menutup", "penutup"],
          answerIndex: 0,
          explanationAr: "وصف حالة الباب أو المتجر الثابتة يأخذ البادئة ter-: tertutup.",
        },
      ],
    },
    {
      id: "id-b1-reduplication-nouns-verbs",
      level: "B1",
      titleAr: "التكرار التام والتكرار المشتق (Kata Ulang)",
      titleTarget: "Kata Ulang (buku-buku, berjalan-jalan, saling)",
      summaryAr: "توليد التنوع، التعميم، العفوية، والتبادل عن طريق تضعيف الكلمة الإندونيسية.",
      formulas: [
        { labelAr: "الجمع المتنوع", pattern: "anak-anak (أطفال شتّى) — يُمنع تكرار الاسم إذا سبقه عدد مثل tiga buku!" },
        { labelAr: "فعل الاستجمام والعفوية", pattern: "jalan-jalan (يتمشى/يتنزه) · duduk-duduk (يجلس مسترخياً)" },
        { labelAr: "المتبادل (بعضهم بعضاً)", pattern: "جذر + meN- + جذر (tolong-menolong = يتعاونون، saling membantu)" },
      ],
      explanationAr: [
        "الخطأ الذهبي الذي يتجنبه المتقن: لا تضع (banyak / beberapa / lima) قبل اسم مكرر! نقول (banyak orang = أناس كثيرون) أو (orang-orang = الناس)، لا (banyak orang-orang).",
        "تكرار الصفة مع (se-...-nya) يفيد أقصى حد ممكن: (secepat-cepatnya = بأقصى سرعة ممكنة، sebaik-baiknya = على أفضل وجه).",
      ],
      examples: [
        { target: "Pada akhir pekan kami suka berjalan-jalan di taman kota.", ar: "في عطلة نهاية الأسبوع نحب التنزه والمشي في حديقة المدينة." },
        { target: "Warga desa selalu tolong-menolong saat ada acara besar.", ar: "يتساعد أهل القرية دائماً عندما تكون هناك مناسبة كبيرة." },
      ],
      mistakes: [
        { wrong: "Saya membeli lima buku-buku.", right: "Saya membeli lima buku (أو lima buah buku).", whyAr: "وجود العدد (lima) يدل على الجمع بذاته فيُمنع تكرار الاسم بعده." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة السليمة لغوياً بمعنى (كثير من الطلاب حضروا):",
          promptTarget: "اختر الإجابة الصحيحة:",
          options: ["Banyak mahasiswa yang hadir.", "Banyak mahasiswa-mahasiswa hadir.", "Lima mahasiswa-mahasiswa hadir.", "Para mahasiswa-mahasiswa hadir."],
          answerIndex: 0,
          explanationAr: "كلمات الكثرة مثل banyak و para و الأعداد تمنع تكرار الاسم بعدها.",
        },
      ],
    },
    {
      id: "id-b1-ke-an-and-pe-an-nouns",
      level: "B1",
      titleAr: "صياغة الأسماء المجردة والمصدرية (Ke-...-an و PeN-...-an)",
      titleTarget: "Nominalisasi: Imbuhan ke-...-an dan peN-...-an",
      summaryAr: "تحويل الصفات والأفعال إلى أسماء مفاهيمية ومصادر مثل (الصحة، التعليم، التنمية).",
      formulas: [
        { labelAr: "ke-...-an (من صفات/اسماء ← مفهوم/حالة)", pattern: "sehat → kesehatan (الصحة) · aman → keamanan (الأمن) · duduk → kedudukan (مكانة)" },
        { labelAr: "peN-...-an (من أفعال meN- ← عملية/إجراء)", pattern: "didik → pendidikan (التعليم) · kirim → pengiriman (الشحن) · bangun → pembangunan" },
      ],
      explanationAr: [
        "هناك فرق واضح جداً: (ke-...-an) تعطي صفة أو حالة مجردة ساكنة (kebersihan = النظافة كمفهوم)، بينما (peN-...-an) تعبر عن الفعل أو العملية النشطة نفسها (pembersihan = عملية التنظيف!).",
        "وللإشارة إلى الشخص القائم بالفعل أو الأداة نستخدم (peN-) فقط بدون (-an): (penulis = كاتب، pembaca = قارئ، penggaris = مسطرة).",
      ],
      examples: [
        { target: "Pendidikan dan kesehatan adalah dua pilar pembangunan bangsa.", ar: "التعليم والصحة هما ركيزتان لبناء الأمة." },
        { target: "Proses pengiriman paket memakan waktu dua hari.", ar: "عملية إرسال الطرد تستغرق يومين." },
      ],
      mistakes: [
        { wrong: "Keamanan منزل (خلط بين اسم المفهوم والعملية).", right: "keamanan (الأمان) vs pengamanan (تأمين الحراسة).", whyAr: "ke-...-an للوضع الساكن و peN-...-an للإجراء العملي الفاعل." },
      ],
      quiz: [
        {
          promptAr: "اشتق اسم العملية من الفعل (membangun = يبني/يطوّر ← التنمية/البناء):",
          promptTarget: "___ jalan tol baru sudah dimulai.",
          options: ["Pembangunan", "Kebangunan", "Membangun", "Terbangun"],
          answerIndex: 0,
          explanationAr: "العملية المشتقة من بناء meN-bangun تأخذ صيغة peN-...-an فتصبح Pembangunan.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "id-b2-ke-an-adversative-passive",
      level: "B2",
      titleAr: "المبني للمجهول السلبي أو المفاجئ (Ke-...-an Adversatif)",
      titleTarget: "Imbuhan ke-...-an Bermakna 'Terkena / Mengalami'",
      summaryAr: "التعبير الإندونيسي البليغ عن التعرض لأمر غير مرغوب فيه مثل (أدركه المطر / سُرق منه).",
      formulas: [
        { labelAr: "التعرض لحدث", pattern: "ke + اسم/صفة/فعل + an (kehujanan = أصابه المطر، kecurian = تعرّض للسرقة)" },
        { labelAr: "الإفراط (زيادة مفرطة — عامية مهذبة)", pattern: "kebesaran (أكبر من المقاس) · kemahalan (أغلى من اللازم)" },
      ],
      explanationAr: [
        "إضافة (ke-...-an) مع فعل أو اسم تصف شخصاً أُصيب بحدث خارج إرادته: (Saya kehujanan di jalan = تبللتُ بالمطر في الطريق، Dia kehilangan dompetnya = فقد محفظته، Kami ketinggalan kereta = فاتنا القطار).",
        "وفي الحديث اليومي المهذب، تصف هذه البنية زيادة الصفة عن الحد المناسب، بدل (terlalu besar) نقول (kebesaran = فضفاض جداً)، و(kekecilan = ضيق جداً).",
      ],
      examples: [
        { target: "Karena berangkat terlambat, mereka ketinggalan pesawat pagi.", ar: "بسبب المغادرة متأخراً، فاتتهم طائرة الصباح." },
        { target: "Banyak penduduk kehilangan tempat tinggal akibat banjir.", ar: "فقد كثير من السكان مساكنهم جراء الفيضان." },
      ],
      mistakes: [
        { wrong: "Saya ketinggal kereta.", right: "Saya ketinggalan kereta.", whyAr: "يُشترط اقتران ke- مع اللاحقة -an لصياغة معنى الفقدان أو الفوات (ketinggalan)." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة السليمة لمعنى (أدركه الليل / حلّ عليه الظلام — malam):",
          promptTarget: "Pendaki itu ___ di tengah hutan.",
          options: ["kemalaman", "malamkan", "bermalam", "memalami"],
          answerIndex: 0,
          explanationAr: "التعرض المفاجئ لظرف مثل المطر أو الليل يُصاغ بـ ke-...-an (kemalaman).",
        },
      ],
    },
    {
      id: "id-b2-ber-an-and-memper-affixes",
      level: "B2",
      titleAr: "بادئات التبادل (Ber-...-an) والتعزيز والتقوية (Memper- / Memper-...-kan)",
      titleTarget: "Imbuhan ber-...-an, memper-, dan memper-...-kan",
      summaryAr: "صياغة أفعال التبادل المتكرر وأفعال الزيادة والتضخيم مثل (يُحسّن، يُوسّع، يتسابق).",
      formulas: [
        { labelAr: "التبادل والتعدد", pattern: "ber + جذر + an (berjabat tangan = يتصافحان، berterbangan = تتطاير متفرقة)" },
        { labelAr: "زيادة الصفة (اجعله أشدّ)", pattern: "memper + صفة (memperbesar = يُكبِّر، memperkuat = يقوّي، mempercepat = يسرّع)" },
        { labelAr: "تعدية مركبة", pattern: "memper + اسم/فعل + kan (memperkenalkan = يعرّف بـ، mempertimbangkan = يدرس/يأخذ بالاعتبار)" },
      ],
      explanationAr: [
        "البادئة (memper-) مع صفة لا تضاف معها (-kan) في الفصحى لأن (memper-) وحدها تعني (جعل الشيء أكثر...)! نقول (memperbaiki = يُصلِح، memperluas = يُوسِّع)، ولا نقول (memperbaikan/memperluaskan) إلا في شواذ قليلة مثل (memperhatikan, mempertemukan).",
        "أما (ber-...-an) فتصف فعلاً جمعياً عشوائياً أو متبادلاً: (berkenalan = يتعارفان، berdatangan = يتوافدون تباعاً).",
      ],
      examples: [
        { target: "Pemerintah berupaya memperkuat ekonomi dan mempercepat layanan publik.", ar: "تسعى الحكومة إلى تقوية الاقتصاد وتسريع الخدمات العامة." },
        { target: "Para tamu mulai berdatangan dan bersalaman di aula.", ar: "بدأ الضيوف يتوافدون ويتصافحون في القاعة." },
      ],
      mistakes: [
        { wrong: "Kita harus memperbesarkan proyek ini.", right: "Kita harus memperbesar proyek ini.", whyAr: "مع الصفات المسبوقة بـ memper- يُمنع إضافة اللاحقة -kan في الإندونيسية المعيارية." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة المعيارية بمعنى (يُطيل الإقامة / يمدد — panjang):",
          promptTarget: "Saya ingin ___ masa tinggal saya di Indonesia.",
          options: ["memperpanjang", "memperpanjangkan", "memanjangkan", "berpanjang"],
          answerIndex: 0,
          explanationAr: "الزيادة في صفة طول/قصر/كبر/صغر تستخدم memper- بدون -kan: memperpanjang.",
        },
      ],
    },
    {
      id: "id-b2-clause-connectors-formal",
      level: "B2",
      titleAr: "أدوات الربط المتقدمة والاستدراك في المقالات (Meskipun, Sedangkan, Melainkan)",
      titleTarget: "Konjungsi Antarklausa & Antarkalimat",
      summaryAr: "الفصل الدقيق بين الروابط الداخلية (داخل الجملة) والروابط الخارجية (بداية جملة جديدة).",
      formulas: [
        { labelAr: "مقابل داخل الجملة", pattern: "sedangkan (بينما مقارنة) · melainkan (بل بعد bukan/tidak) · meskipun / walaupun (رغم أن)" },
        { labelAr: "بداية جملة جديدة", pattern: "Oleh karena itu, ... (ولذلك) · Namun, ... (غير أن) · Meskipun demikian, ... (ومع ذلك)" },
      ],
      explanationAr: [
        "تمييز نحوي صارم في الكتابة الإندونيسية: لا تبدأ جملة جديدة بكلمة (sedangkan) أو (sehingga)، ولا تقع (tetapi/tapi) في أول جملة مستقلة رسمية بل نستخدم (Namun / Akan tetapi, ...) متبوعة بفاصلة!",
        "كذلك لا تجمع في جملة واحدة بين (Meskipun/Walaupun) و(tetapi): إما (Meskipun mahal, buku ini bagus) أو (Buku ini mahal, tetapi bagus)!",
      ],
      examples: [
        { target: "Meskipun jadwalnya sangat padat, beliau tetap meluangkan waktu untuk berdiskusi.", ar: "رغم أن جدوله مزدحم جداً، ظل يخصص وقتاً للنقاش." },
        { target: "Proyek pertama sudah selesai; namun, tahap kedua masih membutuhkan evaluasi.", ar: "اكتمل المشروع الأول؛ غير أن المرحلة الثانية لا تزال بحاجة لتقييم." },
      ],
      mistakes: [
        { wrong: "Walaupun hujan deras, tetapi dia tetap pergi.", right: "Walaupun hujan deras, dia tetap pergi.", whyAr: "ممنوع الجمع بين أداة التناقض (walaupun/meskipun) وأداة الاستدراك (tetapi) في نفس الجملة." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة التحديد المقابلة بعد bukan (ليس هذا، بل ذاك):",
          promptTarget: "Masalahnya bukan pada biayanya, ___ pada kurangnya koordinasi.",
          options: ["melainkan", "sedangkan", "sehingga", "meskipun"],
          answerIndex: 0,
          explanationAr: "تأتي melainkan بعد bukan أو tidak للتصحيح المقابل بمعنى (بل).",
        },
      ],
    },
    {
      id: "id-b2-nya-nominalization-focus",
      level: "B2",
      titleAr: "استعمالات (-nya) المتقدمة (الالتماس والتحديد والمصدرية)",
      titleTarget: "Fungsi Akhiran -nya (Definit, Nominalisasi, Eksklamasi)",
      summaryAr: "إدراك كيف تعمل (-nya) كأداة تعريف (the)، أو أداة تحويل الفعل والصفة إلى مصدر.",
      formulas: [
        { labelAr: "تعريف سياقي (= the)", pattern: "Bukunya mahal (الكتاب [المذكور سابقاً] غالٍ)" },
        { labelAr: "مصدر الصفة/الفعل", pattern: "Indahnya pemandangan ini! | Pentingnya menjaga lingkungan" },
        { labelAr: "وصف كيفية الفعل", pattern: "Dia berlari dengan cepatnya (ركض بسرعة بالغة)" },
      ],
      explanationAr: [
        "لا تقتصر (-nya) على ضمير الغائب (ه/ها/هم)! بل تعمل أداة تعريف لاسم سبق ذكره أو يُفهم من السياق: (Masuklah, pintunya terbuka = ادخل، الباب مفتوح).",
        "كما تحول أي فعل أو صفة إلى مصدر مضاف: (Naiknya harga beras = ارتفاع سعر الأرز، Betapa senangnya hati saya = يا لشدة سعادة قلبي!).",
      ],
      examples: [
        { target: "Pentingnya literasi digital kini semakin disadari oleh masyarakat.", ar: "أهمية الثقافة الرقمية باتت تُدرك أكثر فأكثر من قِبل المجتمع." },
        { target: "Silakan masuk ke ruang tunggu; dokternya sebentar lagi datang.", ar: "تفضل بالدخول لغرفة الانتظار؛ الطبيب سيأتي بعد قليل." },
      ],
      mistakes: [
        { wrong: "Penting menjaga kesehatan sangat besar.", right: "Pentingnya menjaga kesehatan sangat besar.", whyAr: "تُلصق -nya بالصفة لتحويلها إلى اسم مبتدأ مضاف (أهميةُ كذا)." },
      ],
      quiz: [
        {
          promptAr: "ماذا تفيد (-nya) في عبارة (Mahalnya biaya hidup di kota besar)؟",
          promptTarget: "___ membuat banyak pekerja tinggal di pinggiran.",
          options: ["تحويل الصفة إلى اسم مضاف (غلاءُ تكاليف المعيشة)", "ملكية الغائب المفرد", "علامة الجمع", "المبني للمجهول"],
          answerIndex: 0,
          explanationAr: "أضافت -nya إلى الصفة mahal معنى المصدر المضاف: غلاء كذا.",
        },
      ],
    },
    {
      id: "id-b2-se-affix-meanings",
      level: "B2",
      titleAr: "دلالات البادئة (Se-) ومضاعفاتها الظرفية (Setelah, Setibanya, Sebaiknya)",
      titleTarget: "Makna Awalan Se- dan Konstruksi Waktu",
      summaryAr: "اختصار الجمل الزمنية والنصائح والتناسب بمركبات (se-).",
      formulas: [
        { labelAr: "فور / بمجرد (في الرسمي)", pattern: "Setibanya di Jakarta / Sesampainya di rumah / Setelah selesai" },
        { labelAr: "بقدر / كما", pattern: "sesuai (وفقاً لـ) · setahu saya (حسب علمي) · seingat saya (بقدر ما أتذكر)" },
        { labelAr: "ينبغي / من الأفضل", pattern: "Sebaiknya / Seharusnya / Sepantasnya" },
      ],
      explanationAr: [
        "البادئة (se-) ليست للعدد واحد فقط! عندما تدخل على جذر فعل مع (-nya) تعطي ظرفاً فورياً أنيقاً جداً: (Setibanya di bandara, ia langsung menelepon = فور وصوله للمطار، اتصل فوراً).",
        "كما تُركّب مع صفات الإحساس لتعني (حسب...): (Setahu saya = على حد علمي، Sejauh ini = حتى الآن).",
      ],
      examples: [
        { target: "Setibanya di kantor, direktur langsung memimpin rapat darurat.", ar: "فور وصوله إلى المكتب، ترأس المدير اجتماعاً طارئاً مباشرة." },
        { target: "Setahu saya, kebijakan baru itu baru berlaku bulan depan.", ar: "على حد علمي، فإن تلك السياسة الجديدة لا تسري إلا الشهر القادم." },
      ],
      mistakes: [
        { wrong: "Tiba-tibanya dia di kantor (خلط مع tiba-tiba = فجأة).", right: "Setibanya dia di kantor...", whyAr: "tiba-tiba تعني (فجأة)، بينما setibanya تعني (فور وصوله)." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة المختصرة السليمة لمعنى (على حد علمي — tahu):",
          promptTarget: "___, acara ini terbuka untuk umum.",
          options: ["Setahu saya", "Tahu saya", "Pengetahuan saya", "Ketahuan saya"],
          answerIndex: 0,
          explanationAr: "التركيب (se + جذر + الضمير) مثل setahu saya يعني على حد علمي.",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "id-c1-formal-vs-colloquial-register",
      level: "C1",
      titleAr: "الازدواجية اللغوية: الإندونيسية الفصحى مقابل العامية (Baku vs Gaul)",
      titleTarget: "Ragam Baku (Resmi) vs Ragam Santai / Lisan",
      summaryAr: "التمييز الدقيق بين سجل الخطاب الرسمي/الأكاديمي ولغة الشارع والمحادثة الحية.",
      formulas: [
        { labelAr: "المفردات المتقابلة", pattern: "tidak→nggak/enggak | saya→gue | kamu→lo | bagaimana→gimana | mengapa→kenapa" },
        { labelAr: "التبديل الصرفي", pattern: "الفصحى: meN-...-kan  ←→  العامية (جاكرتا): نطق الجذر مع حذف me- وإلصاق -in (membelikan→beliin / memotret→moto)" },
      ],
      explanationAr: [
        "يتمتع المتكلم الإندونيسي بسجلين متمايزين: الفصحى المعيارية (Bahasa Baku — وفق معجم KBBI وقاعدة EYD V) للأخبار والعمل والعروض، واللغة المحكية غير الرسمية (Bahasa Sehari-hari) للمقاهي والأصدقاء.",
        "كثيراً ما تُستبدل اللاحقتان الرسميتان (-kan) و(-i) في المحادثة العامية باللاحقة الوحيدة (-in)، وتُسقط البادئة (me-) مع إبقاء الأنفية الأولى فقط: (membuat→bikin، mengambil→ngambil، melihat→ngeliat).",
      ],
      examples: [
        { target: "الفصحى: Apakah Anda sudah mengirimkan dokumen tersebut kepada kami?", ar: "هل قمتم بإرسال تلك الوثيقة إلينا؟" },
        { target: "المحادثة الودية: Eh, kamu udah ngirimin dokumennya belum?", ar: "أهلاً، هل أرسلتَ الوثيقة أم ليس بعد؟" },
      ],
      mistakes: [
        { wrong: "كتابة nggak أو bikinin أو kayaknya في رسالة جامعية أو رسمية.", right: "استعمال tidak، membuatkan، و tampaknya / sepertinya في الكتابة الرسمية.", whyAr: "الوعي بالسجل (Register Awareness) حاسم في مستوى C1 لتجنب الابتذال في السياق الرسمي أو التكلف في الحديث الودي." },
      ],
      quiz: [
        {
          promptAr: "أي عبارة مكتوبة بالفصحى المعيارية السليمة (Bahasa Baku) لتقرير عمل؟",
          promptTarget: "اختر الجملة الرسمية:",
          options: ["Kami belum menerima laporan tersebut hingga saat ini.", "Kami nggak nerima laporannya sampai sekarang.", "Gue belum dapat laporannya nih.", "Laporannya belum nyampe ke kita sih."],
          answerIndex: 0,
          explanationAr: "تستخدم الجملة الأولى kami، belum، menerima، tersebut وفق القواعد المعيارية الكاملة.",
        },
      ],
    },
    {
      id: "id-c1-ber-kan-and-ter-kan",
      level: "C1",
      titleAr: "الزوائد المركبة الرفيعة (Ber-...-kan و Ke-...-an المتخصصة و Di-...-i)",
      titleTarget: "Imbuhan Gabungan Lanjutan (ber-...-kan, ber-...-an)",
      summaryAr: "تراكيب الإسناد والتأثيث الفكري في النصوص القانونية والعلمية مثل (مبني على / مسلح بـ).",
      formulas: [
        { labelAr: "ber-...-kan (يرتكز على / مزود بـ)", pattern: "berdasarkan (بناءً على) · berlandaskan (مستنداً إلى) · bersenjatakan (مسلحاً بـ)" },
        { labelAr: "تطابق الفعل المركب في المجهول", pattern: "diperkirakan (يُتوقَّع) · dipertanggungjawabkan (يُحاسَب عليه / مسؤول عنه)" },
      ],
      explanationAr: [
        "البنية المركبة (ber-...-kan) تحول الاسم المباشر إلى أداة أو أساس: (Keputusan ini berdasarkan fakta = هذا القرار مبني على الحقائق — لاحظ عدم الحاجة لحرف الجر على لأنها متضمنة في الصيغة، وإن شاع قول berdasarkan pada في الكلام إلا أن الفصحى تحذف pada أو تستعمل berdasar pada).",
        "كما تندمج الكلمات المركبة داخل زوائد واحدة في الصياغة القانونية مثل (tanggung jawab = مسؤولية ← mempertanggungjawabkan = يتحمل مسؤولية كذا، وتُكتب كلها كلمة واحدة!).",
      ],
      examples: [
        { target: "Kebijakan tersebut dirumuskan berdasarkan hasil penelitian lapangan.", ar: "صيغت تلك السياسة استناداً إلى نتائج البحث الميداني." },
        { target: "Setiap pengeluaran anggaran harus dapat dipertanggungjawabkan secara transparan.", ar: "كل إنفاق من الميزانية يجب أن يكون قابلاً للمساءلة بشفافية." },
      ],
      mistakes: [
        { wrong: "mempertanggung jawabkan (كتابة مركب الجذر منفصلاً مع وجود البادئة واللاحقة معاً).", right: "mempertanggungjawabkan.", whyAr: "قاعدة إملاء EYD V: إذا اجتمعت بادئة ولاحقة معاً على كلمة مركبة، تتصل كل الأجزاء في كلمة واحدة." },
      ],
      quiz: [
        {
          promptAr: "اختر الإملاء المعياري السليم عندما تجتمع بادئة ولاحقة على كلمة مركبة (tanda tangan = توقيع):",
          promptTarget: "Dokumen ini harus segera ___ oleh direktur.",
          options: ["ditandatangani", "ditanda tangani", "di tandatangani", "menandatangan"],
          answerIndex: 0,
          explanationAr: "وجود di- و -i معاً يدمج tanda و tangan في كلمة واحدة متصلة: ditandatangani.",
        },
      ],
    },
    {
      id: "id-c1-emphatic-particles-lah-kah-pun",
      level: "C1",
      titleAr: "جزيئات التوكيد والإيقاع (-lah, -kah, pun) وتقديم المسند",
      titleTarget: "Partikel Penegas (-lah, -kah, pun) dan Inversi",
      summaryAr: "إبراز العنصر المحوري أو تهذيب الأمر عبر (-lah) وتوظيف (pun) المتصلة والمنفصلة.",
      formulas: [
        { labelAr: "-lah (تهذيب الأمر / إبراز المتصدر)", pattern: "Duduklah! (تفضل بالجلوس) · Dialah yang membantu saya (هو بالذات من ساعدني)" },
        { labelAr: "pun (حتى / أيضاً / أيّاً كان)", pattern: "متصلة في الروابط (walaupun, meskipun, maupun, adapun) · منفصلة بعد الكلمة (Siapa pun = أي شخص كان)" },
      ],
      explanationAr: [
        "إضافة (-lah) لأي كلمة في بداية الجملة تفرض قلباً بلاغياً قوياً يركز على تلك الكلمة: (Di kota inilah saya dibesarkan = في هذه المدينة تحديداً ترعرعتُ). أما مع الأمر فتخفف حدته لتجعله لطيفاً (Silakan masuk / Masuklah).",
        "أداة (pun) لها قاعدة إملائية دقيقة جداً: تُكتب مفصولة بمعنى (أيضاً / حتى / أيّاً كان) مثل (Saya pun setuju / Apa pun alasannya)، ولا تُكتب متصلة إلا في 12 أداة ربط محفوظة (مثل: adapun, ataupun, bagaimanapun, biarpun, kendatipun, maupun, meskipun, sekalipun, sungguhpun, walaupun).",
      ],
      examples: [
        { target: "Apa pun keputusannya nanti, kami siap mendukung sepenuhnya.", ar: "أيّاً كان القرار لاحقاً، نحن مستعدون لدعمه بالكامل." },
        { target: "Berangkatlah lebih awal agar tidak terjebak kemacetan.", ar: "انطلق باكراً كي لا تعلق في الازدحام." },
      ],
      mistakes: [
        { wrong: "Apapun yang terjadi (في الإملاء الرسمي المعياري الحديث).", right: "Apa pun yang terjadi.", whyAr: "وفق EYD V تُكتب pun مفصولة بعد أدوات التعميم (apa pun, siapa pun, di mana pun)، ولا تتصل إلا في الروابط المحددة مثل walaupun و meskipun." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تطبّق قاعدة كتابة (pun) السليمة حسب الإملاء المعياري؟",
          promptTarget: "اختر الصياغة الأدق إملائياً:",
          options: ["Meskipun hujan, dia tetap datang; siapa pun tidak bisa menahannya.", "Meski pun hujan, dia tetap datang; siapapun tidak bisa menahannya.", "Meskipun hujan; siapapun pun datang.", "Dia pun hadir maupun tidakpun."],
          answerIndex: 0,
          explanationAr: "تتصل pun في رغميات الربط مثل meskipun، وتُفصل في التعميم الاستفهامي مثل siapa pun.",
        },
      ],
    },
    {
      id: "id-c1-topic-comment-syntax-yang",
      level: "C1",
      titleAr: "الخبر التقديمي والموضوع والضمير العائد (Topik-Komen & Kalimat Ekuatif)",
      titleTarget: "Struktur Topik-Komentar dan Kalimat Bersusun Kompleks",
      summaryAr: "بناء الجمل الطويلة المتماسكة بالابتداء بالموضوع (Adapun) وتعدد جمل الصلة المتداخلة.",
      formulas: [
        { labelAr: "تصدير الموضوع (أما عن...)", pattern: "Adapun + موضوع , [تعليق مرتبط به]" },
        { labelAr: "التوازن (baik ... maupun)", pattern: "baik [أ] maupun [ب] (سواءٌ أكان أ أم ب)" },
      ],
      explanationAr: [
        "شاع في النثر التحليلي الإندونيسي تقديم الموضوع بـ (Adapun = أما بخصوص...) أو عبر بنية المضاف المعكوس: (Rumah itu atapnya merah = ذلك البيت سقفُه أحمر).",
        "أداة الثنائية (baik ... maupun ...) تعمل بانسجام تام في القوائم المزدوجة: (Baik mahasiswa maupun dosen wajib menghadiri seminar ini).",
      ],
      examples: [
        { target: "Adapun mengenai rincian anggaran, hal tersebut akan dibahas pada sesi berikutnya.", ar: "وأما بخصوص تفاصيل الميزانية، فسيجري بحث ذلك في الجلسة التالية." },
        { target: "Program ini bermanfaat baik bagi pemula maupun bagi peneliti senior.", ar: "هذا البرنامج مفيد سواء للمبتدئين أم للباحثين المتمرسين." },
      ],
      mistakes: [
        { wrong: "Baik pria dan wanita... (خلط ثنائي).", right: "Baik pria maupun wanita...", whyAr: "المتلازمة الفصيحة تبدأ بـ baik وتُغلق وجوباً بـ maupun لا dan." },
      ],
      quiz: [
        {
          promptAr: "أكمل المتلازمة الفصيحة (سواء داخل البلاد أو خارجها):",
          promptTarget: "Layanan ini tersedia baik di dalam negeri ___ di luar negeri.",
          options: ["maupun", "atau", "sedangkan", "serta"],
          answerIndex: 0,
          explanationAr: "الشريك الثابت لـ baik هو maupun.",
        },
      ],
    },
    {
      id: "id-c1-aspectual-auxiliaries-sempat-hampir",
      level: "C1",
      titleAr: "الأفعال المساعدة الدلالية (Sempat, Nyaris, Terlanjur, Kian)",
      titleTarget: "Modifikator Aspek Nuansa (sempat, nyaris, terlanjur, makin)",
      summaryAr: "تحديد الظل الزمني أو النفسي للفعل بدقة (تسنى له / كاد / فات الأوان بعد أن... / ازداد).",
      formulas: [
        { labelAr: "sempat / tak sempat", pattern: "اتسع وقته / تسنّت له الفرصة لـ (Saya sempat bertemu dengannya)" },
        { labelAr: "terlanjur", pattern: "وقع بالفعل ولم يعد بالإمكان التراجع (Sudah terlanjur dibeli)" },
        { labelAr: "nyaris / hampir", pattern: "كاد أن (Hampir saja jatuh / Nyaris terlambat)" },
      ],
      explanationAr: [
        "توفر الإندونيسية دقة اقتصادية بكلمات قصيرة تختصر جملاً كاملة: كلمة (sempat) تعني أنه وجد متسعاً من الوقت رغم الانشغال للقيام بشيء، و(terlanjur) تعبر عن أن الأمر وقع وبات من العسير التراجع عنه!",
        "كلمة (kian / semakin) تعني (أكثر فأكثر / بشكل متصاعد)، وتدخل في بنية المقارنة المتصاعدة: (Semakin lama, semakin jelas = كلما طال الوقت ازداد وضوحاً).",
      ],
      examples: [
        { target: "Untunglah saya masih sempat menanyakan hal itu sebelum beliau berangkat.", ar: "من حسن الحظ أنه ما زال تسنى لي السؤال عن ذلك الأمر قبل رحيله." },
        { target: "Tiketnya sudah terlanjur dipesan, jadi kita harus menyesuaikan jadwal.", ar: "لقد حُجزت التذكرة بالفعل (وما عاد بوسعنا تغييرها)، لذا علينا تكييف الجدول." },
      ],
      mistakes: [
        { wrong: "ترجمة sempat بـ (دائماً) أو (سابقاً).", right: "تعني (سنحت الفرصة / كان هناك وقت كافٍ).", whyAr: "sempat تتعلق بإتاحة الوقت والفرصة ولا تعني التكرار." },
      ],
      quiz: [
        {
          promptAr: "أي كلمة تعبر عن وضع تمّ بالفعل وبات من الصعب إلغاؤه؟",
          promptTarget: "Saya sudah ___ berjanji kepada mereka, jadi tidak enak kalau batal.",
          options: ["terlanjur", "nyaris", "hampir", "sempat"],
          answerIndex: 0,
          explanationAr: "terlanjur تعني أن الوعد أو الفعل قد مضى وتم ولا مجال للتراجع عنه.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "id-c2-eyd-precision-and-pleonasm",
      level: "C2",
      titleAr: "الدقة التحريرية وتفادي الحشو اللفظي (Kalimat Efektif)",
      titleTarget: "Kalimat Efektif: Menghindari Pleonasme dan Kontaminasi",
      summaryAr: "صياغة الجمل الفعالة الخالية من التكرار الزائد وتضارب التراكيب في التحرير الاحترافي.",
      formulas: [
        { labelAr: "تجنب الحشو (Pleonasme)", pattern: "خطأ: naik ke atas / turun ke bawah / sangat mahal sekali ← الصواب: naik / sangat mahal" },
        { labelAr: "تجنب التلوث الصرفي", pattern: "خطأ: dipelajari oleh kami / mengkesampingkan ← الصواب: kami pelajari / mengesampingkan" },
      ],
      explanationAr: [
        "يعطي الاختبار الإندونيسي الرفيع (UKBI) أولوية قصوى لـ (Kalimat Efektif = الجملة الفعالة): أي أن تحتوي الجملة على فاعل ومسند واضحين دون زيادة حروف جر مثل (Bagi semua peserta harap mendaftar ← خطأ لأن bagi جعلت الفاعل مجروراً؛ الصواب: Semua peserta harap mendaftar).",
        "كذلك تجنب جمع التشديدين (para hadirin sekalian) لأن (hadirin) أصلاً جمع، ولا يُجمع معها (para) ولا (sekalian)! و(demi untuk) حشو، يكفي (demi) أو (untuk).",
      ],
      examples: [
        { target: "Para tamu undangan dipersilakan memasuki ruangan utama.", ar: "الضيوف المدعوون مدعوون للتفضل بدخول القاعة الرئيسية.", noteAr: "فصيح وفعال بلا hadirin sekalian" },
        { target: "Keputusan itu mengesampingkan kepentingan pribadi demi kemaslahatan umum.", ar: "قدّم ذلك القرار المصلحة العامة على المصالح الشخصية.", noteAr: "تُسقط k من samping في mengesampingkan" },
      ],
      mistakes: [
        { wrong: "Para bapak-bapak sekalian yang kami hormati.", right: "Bapak-bapak yang kami hormati (أو Para hadirin).", whyAr: "اجتماع para والتكرار bapak-bapak و sekalian يجمع ثلاث علامات جمع متكررة." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تُعد (Kalimat Efektif) خالية من الحشو وتجريد الفاعل؟",
          promptTarget: "اختر الجملة المحررة بأعلى دقة:",
          options: ["Semua peserta wajib mengisi formulir pendaftaran.", "Bagi semua peserta wajib mengisi formulir pendaftaran.", "Para peserta-peserta wajib harus mengisi formulir.", "Demi untuk kelancaran, agar supaya semua hadir."],
          answerIndex: 0,
          explanationAr: "بقاء الفاعل واضحاً بدون حرف الجر bagi وبدون تكرار المرادفات (wajib harus / demi untuk) يصنع جملة فعالة.",
        },
      ],
    },
    {
      id: "id-c2-loanword-morphology-kpsp",
      level: "C2",
      titleAr: "صرف الدخيل العلمي وإدغام المركبات الصامتة (EYD V)",
      titleTarget: "Peluluhan Kata Serapan dan Gugus Konsonan",
      summaryAr: "متى يسقط الحرف (k, p, t, s) في الكلمات المستعارة ذات العنقود الساكن ومتى يثبت.",
      formulas: [
        { labelAr: "حرف واحد + صوتي ← يسقط!", pattern: "komunikasi→mengomunikasikan · kritik→mengkritik (استثناء عنقود kr!) · pesona→memesona" },
        { labelAr: "عنقود ساكنين (kt, pr, tr, st, sp) ← يثبت!", pattern: "produksi→memproduksi · transfer→mentransfer · stabil→menstabilkan" },
      ],
      explanationAr: [
        "قاعدة صارمة تميز المحرر المحترف عن العامة: إذا بدأ الجذر بحرف من (K, P, T, S) متبوعاً بحرف صوتي يسقط عند لحوق (meN-): فـ (ubah, pakai, tulis, sapu, pesona, sukses, taat) تصبح (memesona، menyukseskan، menaati — لا mempesona ولا mensukseskan!).",
        "أما إذا بدأ بعنقود من حرفين ساكنين مثل (pr-, tr-, kr-, st-, sk-, sp-) مثل (kritik, program, proses, traktir, sponsor) فيبقى الساكن ولا يسقط: (mengkritik, memprogram, menstabilkan).",
      ],
      examples: [
        { target: "Penampilan orkestra malam itu sangat memesona seluruh penonton.", ar: "كان أداء الأوركسترا تلك الليلة ساحراً لجميع الحضور." },
        { target: "Media diharapkan dapat menyukseskan kampanye literasi nasional.", ar: "يُؤمل من الإعلام أن يُنجح الحملة الوطنية للقراءة." },
      ],
      mistakes: [
        { wrong: "mempesona / mensukseskan / mentaati / mengkonsumsi.", right: "memesona / menyukseskan / menaati / mengonsumsi.", whyAr: "في جميع هذه الكلمات يتبع الحرف الأول حرف صوتي مباشر، فيسقط وجوباً تحت قاعدة KPSP." },
      ],
      quiz: [
        {
          promptAr: "اختر الإملاء القياسي للفعل المشتق من (konsumsi = استهلاك):",
          promptTarget: "Masyarakat mulai ___ produk ramah lingkungan.",
          options: ["mengonsumsi", "mengkonsumsi", "mekonsumsi", "mengonsumsikan"],
          answerIndex: 0,
          explanationAr: "تبدأ konsumsi بـ k+o (حرف صوتي)، لذا تسقط k لتصبح mengonsumsi.",
        },
      ],
    },
    {
      id: "id-c2-literary-classical-particles-arkais",
      level: "C2",
      titleAr: "الأسلوب الأدبي والملاحم والمجازات الكلاسيكية (Maka, Hatta, Gerangan)",
      titleTarget: "Ragam Sastra, Arkaisme, dan Majas Bahasa",
      summaryAr: "فهم الروابط السردية التراثية (Sastra Klasik) واستحضارها بوعي أسلوبي في الأدب الحديث.",
      formulas: [
        { labelAr: "أدوات السرد الكلاسيكي", pattern: "Maka (فـ/عندئذ) · Alkisah (يروى أن) · Hatta (ثم تلا ذلك) · Syahdan (وبعد)" },
        { labelAr: "أدوات الاستفهام والظن الشعري", pattern: "gerangan (ترى/يا ترى) · kiranya (لعلّ/برفق) · tiada (= tidak)" },
      ],
      explanationAr: [
        "يعزز الإلمام بالأدب الملايوي-الإندونيسي الكلاسيكي (Hikayat) ونهضة الكتاب الجدد قدرة المتقن على تذوق الشعر والروايات التاريخية، حيث تأتي (tiada) بدل (tidak) و(baginda) للملوك و(nan) بمعنى (yang = الذي) في الشعر الغنائي: (Gunung nan indah).",
        "وفي الخطاب الرسمي والتهاني السامية تُستعمل (kiranya) للتلطيف البليغ: (Sudilah kiranya Bapak berkenan hadir = ليتكم تتكرمون بالحضور).",
      ],
      examples: [
        { target: "Siapa gerangan yang mengetuk pintu di tengah malam sunyi ini?", ar: "من عساه يا تُرى يطرق الباب في منتصف هذه الليلة الصامتة؟" },
        { target: "Semoga Tuhan Yang Maha Esa senantiasa melimpahkan rahmat-Nya, kiranya usaha ini membawa berkah.", ar: "عسى أن يفيض الله برحمته دوماً، ولعلّ هذا المسعى يجلب البركة." },
      ],
      mistakes: [
        { wrong: "المبالغة في وضع Maka في كل جملة في مقال علمي حديث.", right: "تجنب Maka في الصدارة المتكررة لأنها سمة سردية تراثية، واستعمل Lalu أو Oleh karena itu.", whyAr: "إدراك الحدود بين السرد التراثي والكتابة الحديثة علامة الإتقان." },
      ],
      quiz: [
        {
          promptAr: "ما المعادل الشعري الأنيق لكلمة (yang) في الشعر الكلاسيكي والأدب الرفيع؟",
          promptTarget: "Indahnya negeri ___ permai ini.",
          options: ["nan", "pun", "lah", "kah"],
          answerIndex: 0,
          explanationAr: "كلمة nan أداة وصل أدبية شاعرية تقابل yang.",
        },
      ],
    },
    {
      id: "id-c2-nuanced-conjunctions-sekalipun-kendati",
      level: "C2",
      titleAr: "دقائق التعليق الشرطي والتنازلي الرفيع (Kendatipun, Seandainya, Jangankan)",
      titleTarget: "Konjungsi Subordinatif Tingkat Tinggi",
      summaryAr: "الربط الجدلي المعقد للتعبير عن التضحية بالشرط والمقارنة التصاعدية الحادة (ناهيك عن).",
      formulas: [
        { labelAr: "ناهيك عن / دعك من (Jangankan ... pun)", pattern: "Jangankan [كبير/سهل] , [صغير/صعب] pun tidak/tak... (ناهيك عن كذا، حتى كذا لم يحدث!)" },
        { labelAr: "التنازل الشديد", pattern: "Kendatipun / Biarpun / Sekalipun (حتى لو كان / رغم أنه بالرغم الشديد)" },
        { labelAr: "الشرط الافتراضي الأعلى", pattern: "Seandainya / Andaikata / Sekiranya (لو افترضنا أن)" },
      ],
      explanationAr: [
        "بنية (Jangankan X, Y pun ...) أسلوب بلاغي قاطع يبدأ بالأصعب أو الأوضح ثم ينتقل للأدنى: (Jangankan membeli mobil, membeli sepeda pun dia belum mampu = دعك من شراء سيارة، حتى دراجة لا يقدر على شرائها بعد!).",
        "لاحظ أن (Sekalipun) تأتي في أول الجملة بمعنى (على الرغم من)، وإذا جاءت بعد الاسم منفصلة (sekali pun) فعنت (ولو مرة واحدة!).",
      ],
      examples: [
        { target: "Jangankan berbicara di depan ribuan orang, menyapa tetangga pun ia masih malu.", ar: "ناهيك عن الحديث أمام آلاف الناس، حتى تحية الجيران ما زال يخجل منها." },
        { target: "Kendatipun menghadapi berbagai kendala teknis, tim tetap merampungkan riset tepat waktu.", ar: "رغم مواجهة شتى العقبات التقنية، أنجز الفريق البحث في موعده تماماً." },
      ],
      mistakes: [
        { wrong: "Jangankan membeli sepeda, mobil pun ia belum mampu (عكس الترتيب المنطقي!).", right: "Jangankan membeli mobil, membeli sepeda pun ia belum mampu.", whyAr: "القاعدة المنطقية لـ Jangankan تبدأ بالشيء الأكبر/الأصعب أولاً ثم تنحدر للأصغر بعده." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة البلاغية بالترتيب المنطقي لـ (Jangankan ... pun):",
          promptTarget: "Jangankan berlibur ke luar negeri, ___.",
          options: ["ke luar kota pun kami belum sempat", "ke luar angkasa pun belum", "membeli pesawat pun mahal", "tidak ada liburan sama sekali"],
          answerIndex: 0,
          explanationAr: "ينتقل التركيب من السفر للخارج (الأكبر) إلى السفر خارج المدينة (الأصغر) مع pun.",
        },
      ],
    },
    {
      id: "id-c2-passive-per-and-keter-abstractions",
      level: "C2",
      titleAr: "التجريدات العلمية الرفيعة (Ke-ter-...-an و Ke-ber-...-an و Di-per-)",
      titleTarget: "Abstraksi Nomina Kompleks (keter- dan keber-)",
      summaryAr: "تحليل وصياغة المصطلحات البحثية والمجردات السوسيولوجية في الإندونيسية المعاصرة.",
      formulas: [
        { labelAr: "من أفعال ber- ← ke-ber-...-an", pattern: "berhasil → keberhasilan (النجاح) · berlangsung → keberlangsungan (الاستدامة/الاستمرار)" },
        { labelAr: "من أفعال ter- ← ke-ter-...-an", pattern: "terbuka → keterbukaan (الشفافية/الانفتاح) · terbatas → keterbatasan (محدودية)" },
        { labelAr: "التكليف المعرفي (keterlibatan)", pattern: "terlibat → keterlibatan (الانخراط) · tersedia → ketersediaan (التوافر)" },
      ],
      explanationAr: [
        "بناء الأسماء التجريدية ذات السابقتين (keber-) و(keter-) يميز لغة الفلسفة والقانون والبحث العلمي الإندونيسي الحديث: فـ (terbatas = محدود) يعطي (keterbatasan = المحدودية)، و(berkelanjutan = مستدام) يعطي (keberlanjutan = الاستدامة).",
        "لاحظ ثبات النطق وإدغام الرخاوة في كل هذه الأسماء، مع احتفاظها بدورها كاسم معدود أو مصدر يقبل التعديل بـ (-nya).",
      ],
      examples: [
        { target: "Keterbukaan informasi dan keterlibatan publik menjadi kunci keberhasilan reformasi.", ar: "أصبحت شفافية المعلومات وانخراط الجمهور مفتاح نجاح الإصلاح." },
        { target: "Ketersediaan air bersih sangat menentukan keberlanjutan ekosistem.", ar: "إن توافر المياه النظيفة يحدد إلى حد بعيد استدامة النظام البيئي." },
      ],
      mistakes: [
        { wrong: "Keterbatasan dana menjadi alasan (صحيحة!) vs Kebatasan dana (خاطئة).", right: "keterbatasan (من terbatas) · keberhasilan (من berhasil).", whyAr: "يجب احترام الجذر الوسيط (ter- أو ber-) قبل تحويله لاسم مجرد بـ ke-...-an." },
      ],
      quiz: [
        {
          promptAr: "اشتق الاسم التجريدي الصحيح من (tersedia = متاح) بمعنى (التوافر):",
          promptTarget: "Kami harus memastikan ___ bahan baku sebelum produksi.",
          options: ["ketersediaan", "kesediaan", "persediaan", "penyesediaan"],
          answerIndex: 0,
          explanationAr: "tersedia + ke-...-an = ketersediaan (التوافر)، بينما kesediaan تعني الاستعداد/الرضى الشخصي.",
        },
      ],
    },
  ],
};
