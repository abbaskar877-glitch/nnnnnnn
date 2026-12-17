import type { GrammarRule } from "../types";
import { buildGrammarSupplements, type GrammarSupplementPack } from "./builder";

const PACKS: GrammarSupplementPack[] = [
  {
    lang: "id",
    nameAr: "الإندونيسية",
    pronounMatrix: {
      summaryAr: "الضمائر الإندونيسية: الفصل الحاسم بين **kami (نحن دون المخاطَب)** و **kita (نحن مع المخاطَب)**، ومستويات المخاطب (**aku/kamu** حميمي، **saya/Anda** رسمي، **Bapak/Ibu** احتراماً!)، والضمائر المتصلة (-ku, -mu, -nya).",
      formulas: [
        { labelAr: "القاعدة الذهبية في المتكلم الجمع: kami (دونك) مقابل kita (معك!)", pattern: "Kami berasal dari Jakarta (نحن عائلتنا من جاكرتا — المستمع خارجها!) vs Kita semua harus belajar bersama (علينا جميعاً — شاملة للمستمع!)" },
        { labelAr: "سُلّم الاحترام في المخاطبة (تجنب kamu مع الغرباء أو الأكبر سنّاً!)", pattern: "aku + kamu (حميمي/أصدقاء مقربون) · saya + Anda (رسمي/أدبي عام) · Bapak (أستاذ/سيد) / Ibu (أستاذة/سيدة — الأشيع احتراماً في التخاطب المباشر!)" },
        { labelAr: "الضمائر الملتصقة بالاسم أو الفعل والانعكاس sendiri", pattern: "rumahku (بيتي) · bukumu (كتابك) · namanya (اسمه/اسمها/تحديد المعرّف!) · diri sendiri (نفسي/نفسه!)" },
      ],
      examples: [
        { target: "Kami akan berangkat besok, tetapi kita bisa bertemu malam ini.", phonetic: "/ˈkami ... ˈkita/", ar: "سنغادر نحن (دونك: kami) غداً، لكن يمكننا نحن معاً (معك: kita!) أن نلتقي الليلة." },
        { target: "Apakah Bapak sudah membaca buku baru saya itu?", phonetic: "/ˈbapaʔ ... ˈsaja/", ar: "هل قرأتم يا أستاذ (Bapak احتراماً بدل Anda/kamu!) كتابي الجديد ذاك؟" },
        { target: "Dia memperbaiki sepedanya sendiri di depan rumah.", phonetic: "/səpeˈdaɲa sənˈdiri/", ar: "أصلح دراجته (sepeda-nya) بنفسه (sendiri) أمام البيت." },
      ],
      wrong: {
        wrong: "Apakah kamu mau minum, Pak? (مخاطبة رجل محترم أو أستاذ بـ kamu!). / Kita keluarga dari Bandung (وأنت تخاطب غريباً!).",
        right: "Apakah Bapak mau minum? / Kami sekeluarga dari Bandung.",
        whyAr: "تُستعمل kamu للصغار أو الأصدقاء المقربين فقط، أما الأكبر سنّاً أو الموظف أو الضيف فيخاطب بـ Bapak/Ibu أو Anda؛ وعائلتنا دون المستمع تأخذ kami.",
      },
      quiz: {
        promptAr: "اختر الضميرين السليمين لعبارة 'نحن (أنا وزملائي في المكتب، وليس أنت) ندعوكم، وهيا نعمل نحن معاً (أنا وأنت) الأسبوع القادم':",
        correct: "Kami mengundang Anda, dan mari kita bekerja sama minggu depan.",
        distractors: ["Kita mengundang kamu, dan mari kami bekerja sama minggu depan.", "Kami mengundang aku, dan mari beliau bekerja sama minggu depan.", "Saya mengundang mereka, dan mari kami bekerja sama."],
        explanationAr: "الدعوة الصادرة عن فريقنا للمستمع تأخذ kami، والعمل المشترك الذي يشمل المستمع يأخذ kita.",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام الإندونيسي الخالي من قلب الأفعال: صياغة سؤال (نعم/لا) بـ **Apakah** أو اللاحقة الأدبية **-kah**، وإبقاء أدوات الاستفهام (**siapa, apa, di mana, kapan, mengapa, bagaimana**) في صدارة الجملة أو موضعها!",
      formulas: [
        { labelAr: "سؤال (نعم/لا): Apakah في البداية أو لاحقة '-kah' بعد الكلمة المسؤولة!", pattern: "Apakah Anda mengerti? (هل تفهم؟) · Bisakah Anda membantu saya? (هل يمكنك مساعدتي؟ — بدون apakah إذا وُجدت -kah!)" },
        { labelAr: "سؤال التذييل الثابت والسهل جداً (bukan? / ya kan?)", pattern: "Cuaca hari ini sangat cerah, bukan? (الطقس مشمس جداً اليوم، أليس كذلك؟ — تصلح لكل زمن وضمير!)" },
        { labelAr: "إدخال حركة المكان على di/ke/dari + mana", pattern: "di mana? (أين؟) · ke mana? (إلى أين؟) · dari mana? (من أين؟) · berapa lama? (كم المدة؟)" },
      ],
      examples: [
        { target: "Apakah Anda tahu dari mana bus ini berangkat dan ke mana tujuannya?", phonetic: "/aˈpakah ˈdari ˈmana/", ar: "هل تعرف من أين تنطلق هذه الحافلة وإلى أين وجهتها؟" },
        { target: "Siapakah yang mengirim paket ini dan untuk siapa?", phonetic: "/siˈapakah/", ar: "مَن الذي (siapa+kah للتوكيد مع yang!) أرسل هذا الطرد ولمَن؟" },
        { target: "Mengapa kamu datang terlambat dan bagaimana perjalananmu?", phonetic: "/məˈŋapa ... baɡajˈmana/", ar: "لماذا جئتَ متأخراً وكيف كانت رحلتك؟" },
      ],
      wrong: {
        wrong: "Apakah Anda mau ke manakah? (الجمع بين Apakah وأداة استفهام أو تكرار -kah عشوائياً). / Mana kamu tinggal?",
        right: "Ke mana Anda pergi? / Di mana kamu tinggal?",
        whyAr: "لا تُسبق أدوات الاستفهام بـ apakah؛ ولا تُستعمل mana مجردة للموقع بل مع di mana (أين) أو ke mana (إلى أين) أو dari mana (من أين).",
      },
      quiz: {
        promptAr: "اختر السؤال الإندونيسي الأدبي السليم لـ: 1) هل تستطيع المجيء غداً؟ 2) أين وضعت مفتاحي؟:",
        correct: "1) Bisakah Anda datang besok? · 2) Di mana kamu meletakkan kunciku?",
        distractors: ["1) Apakah bisakah Anda datang besok? · 2) Mana kamu meletakkan kunciku?", "1) Apa Anda datang besok? · 2) Ke mana kamu meletakkan kunciku?", "1) Datang bisakah Anda besok? · 2) Dari mana kunciku?"],
        explanationAr: "تلتصق -kah بالمساعد المقدم دون apakah (Bisakah...)، وللمكان الثابت نستخدم di mana لا mana وحدها ولا ke mana.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "القاعدة الإندونيسية الذهبية لحروف المكان والاتجاه (**di / ke / dari**)، والتمييز الضروري بين **dari** (مكان أو مادة) و **daripada** (مقارنة فقط غالباً في الإندونيسية!)، وبين **di** و **pada** (للزمن والأشخاص والمجرد!).",
      formulas: [
        { labelAr: "ثلاثي المكان والزمن: di (في/عند مادي) مقابل pada (عند شخص/وقت/فكرة!)", pattern: "di rumah / di atas meja (مكان مادي) vs pada hari Senin / pada pukul delapan / pada pendapat saya (الوقت/التاريخ/الرأي يأخذ pada لا di!)" },
        { labelAr: "تمييز dari (من مكان/مادة/أصل) عن daripada (للمقارنة والتفضيل على...!)", pattern: "Saya datang dari Surabaya (من مكان) vs Lebih baik membaca daripada tidur (المقارنة تأخذ daripada لا dari!)" },
        { labelAr: "الاتجاه إلى شخص: kepada (لشخص) مقابل ke (لمكان!)", pattern: "Saya pergi ke kantor (مكان ← ke!) vs Saya mengirim surat kepada direktur (شخص ← kepada!)" },
      ],
      examples: [
        { target: "Pada hari Senin pagi, saya pergi dari rumah ke kantor dengan kereta api.", phonetic: "/ˈpada ˈhari səˈnin/", ar: "في صباح يوم الإثنين (زمان ← pada!)، ذهبتُ من البيت (dari) إلى المكتب (ke) بالقطار (dengan)." },
        { target: "Buku itu ada di dalam tas, sedangkan kuncinya di atas meja.", phonetic: "/di ˈdalam tas/", ar: "ذلك الكتاب داخل الحقيبة، بينما المفتاح فوق الطاولة (di + داخل/فوق)." },
        { target: "Tolong berikan laporan ini kepada Ibu Sinta sebelum jam tiga.", phonetic: "/kəˈpada ˈibu/", ar: "من فضلك أعطِ هذا التقرير إلى السيدة سينتا (شخص ← kepada!) قبل الساعة الثالثة." },
      ],
      wrong: {
        wrong: "Di hari Minggu saya pergi ke dokter (للمكان: الصواب kepada للرسائل/الإعطاء، والزمان: Pada hari Minggu!). / Saya lebih tinggi dari kamu (في الفصحى daripada!).",
        right: "Pada hari Minggu saya pergi ke kantor. / Saya lebih tinggi daripada kamu.",
        whyAr: "تلتزم الفصحى الإندونيسية (EYD) استعمال pada للزمان والأيام والساعات والأمور المجردة، و kepada عند توجيه الفعل إلى إنسان، و daripada للمقارنة.",
      },
      quiz: {
        promptAr: "اختر حروف الجر الإندونيسية القياسية لـ: 1) في شهر يناير (زمان)، 2) أرسلتُ هدية إلى جدتي (شخص)، 3) هذه القصة أفضل من تلك:",
        correct: "Pada bulan Januari · kepada nenek saya · lebih bagus daripada",
        distractors: ["Di bulan Januari · ke nenek saya · lebih bagus dari", "Pada bulan Januari · pada nenek saya · lebih bagus untuk", "Ke bulan Januari · kepada nenek saya · bagus dari"],
        explanationAr: "تأخذ الأزمنة pada، ويأخذ المتلقّي البشري kepada، وتستدعي صيغة المقارنة (lebih...) الأداة daripada.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الترتيب المعكوس (DM: الموصوف أولاً ثم الصفة — مثل العربية تماماً!: `rumah besar`)، وتصريف المقارنة والتفضيل الثابتين (`lebih ... daripada`, `ter- / paling`)، واشتقاق الظروف بـ **dengan + صفة** أو **secara**!",
      formulas: [
        { labelAr: "قاعدة Diterangkan-Menerangkan (الاسم أولاً + الصفة ثانياً + الإشارة آخراً!)", pattern: "mobil merah baru saya ini (سيارتي الجديدة الحمراء هذه — تبدأ بالاسم mobil وتختم بـ ini!)" },
        { labelAr: "المقارنة والتفضيل الثابتان (لا يتغير شكل الصفة أبداً!)", pattern: "lebih cepat daripada (أسرع من) · paling indah / terindah (الأجمل — البادئة ter- على صفات مختارة: terbaik, terbesar, termurah!)" },
        { labelAr: "صوغ الظروف الأنيق بـ dengan / secara + صفة، أو تكرار الصفة!", pattern: "dengan cepat (بسرعة) · dengan jelas (بوضوح) · secara resmi (بصورة رسمية) · pelan-pelan (ببطء بتكرار الكلمة!)" },
      ],
      examples: [
        { target: "Kamar hotel baru ini jauh lebih luas daripada kamar lama kita.", phonetic: "/ˈdʒauh ləˈbih ˈluas/", ar: "غرفة الفندق الجديدة هذه أوسع بكثير (jauh lebih luas) من غرفتنا القديمة (daripada!)." },
        { target: "Tolong jelaskan masalah ini dengan jelas dan secara tenang.", phonetic: "/dəˈŋan dʒəˈlas/", ar: "من فضلك اشرح هذه المسألة بوضوح (dengan jelas) وبشكل هادئ (secara tenang)." },
        { target: "Mereka berjalan pelan-pelan menyusuri pantai yang terindah di pulau itu.", phonetic: "/pəˈlan pəˈlan/", ar: "ساروا ببطء (التكرار pelan-pelan!) على طول الشاطئ الأجمل (terindah) في تلك الجزيرة." },
      ],
      wrong: {
        wrong: "merah mobil / ini rumah baru (وضع الصفة أو اسم الإشارة قبل الاسم الموصوف بتأثير الإنجليزية!). / paling terbesar (جمع معنيَي التفضيل معاً!).",
        right: "mobil merah / rumah baru ini. / terbesar (atau paling besar).",
        whyAr: "تتبع الإندونيسية الترتيب العربي للمركب الاسمي (الاسم ← الصفة ← المالك ← اسم الإشارة)؛ ولا يُجمع paling مع البادئة ter-.",
      },
      quiz: {
        promptAr: "اختر الترتيب الإندونيسي القياسي لعبارة 'مقالي الطويل الأفضل هذا' (artikel = مقال، panjang = طويل، terbaik = الأفضل، ini = هذا):",
        correct: "artikel panjang terbaik saya ini",
        distractors: ["ini saya terbaik panjang artikel", "terbaik artikel panjang ini saya", "paling terbaik artikel panjang ini"],
        explanationAr: "يأتي الاسم الموصوف في الصدارة (artikel)، تتبعه الصفات والمُفضّل (panjang terbaik)، ثم المالك (saya)، وأخيراً اسم الإشارة (ini) ولا تجتمع paling مع ter-.",
      },
    },
    aspectPastHabits: {
      summaryAr: "الفعل الإندونيسي الخالي تماماً من تصريف الأزمنة والأشخاص: التوقيت عبر ظروف الزمن الجانبية (**sedang** للحالي المستمر، **sudah/telah** للتام، **akan** للمستقبل، **pernah** للتجربة، **dulu sering/biasa** للعادة الماضية)!",
      formulas: [
        { labelAr: "خريطة العلامات الجانبية قبل الفعل المجرد", pattern: "sedang makan (يأكل الآن) · sudah / telah selesai (انتهى بالفعل) · akan berangkat (سيغادر) · baru saja tiba (وصل للتوّ!)" },
        { labelAr: "نفي الفعل (tidak) مقابل نفي الاسم (bukan) مقابل 'لم بعد / ليس بعد' (belum!)", pattern: "tidak pergi (لا/لم يذهب — نفي عام!) vs belum datang (لم يأتِ بعدُ — يأمل مجيئه: عكس sudah!) vs bukan guru (ليس معلماً — للأسماء!)" },
        { labelAr: "العادة الماضية المتكررة", pattern: "Dulu saya sering / biasa bermain bola setiap sore (في الماضي كنتُ غالباً/معتاداً على لعب الكرة كل مساء!)" },
      ],
      examples: [
        { target: "Dulu sewaktu kecil, saya biasa berenang di sungai setiap akhir pekan.", phonetic: "/ˈdulu ˈsaja biˈasa/", ar: "قديماً عندما كنت صغيراً، كنت معتاداً على السباحة (biasa + فعل!) في النهر كل عطلة نهاية أسبوع." },
        { target: "Dia belum membaca laporan itu karena sejak pagi masih sedang sibuk.", phonetic: "/bəˈlum ... ˈmasih səˈdaŋ/", ar: "لم يقرأ ذلك التقرير بعدُ (belum — نقيض sudah!) لأنه منذ الصباح ما زال مشغولاً (masih sedang!)." },
        { target: "Apakah Anda pernah mengunjungi Yogyakarta sebelumnya?", phonetic: "/pərˈnah/", ar: "هل سبق لك أن زرتَ (pernah للتجربة الحياتية السابقة!) يوغياكارتا من قبل؟" },
      ],
      wrong: {
        wrong: "Saya tidak makan sudah. / Dia tidak guru. / Saya belum punya bukan mobil.",
        right: "Saya belum makan. / Dia bukan guru. / Saya tidak punya mobil.",
        whyAr: "نقيض sudah ليس tidak sudah بل belum ('ليس بعد')؛ ونفي الأسماء والضمائر يوجب bukan لا tidak.",
      },
      quiz: {
        promptAr: "اختر النفي والعلامة الجانبية الصحيحة لـ: 1) لم أتغدَّ بعدُ (ما زلت لم آكل)، 2) هذا ليس قلمي، 3) كنتُ أقرأُ عندما رنَّ الهاتف:",
        correct: "1) belum makan · 2) bukan pena saya · 3) sedang membaca",
        distractors: ["1) tidak sudah makan · 2) tidak pena saya · 3) telah membaca", "1) bukan makan · 2) belum pena saya · 3) pernah membaca", "1) jangan makan · 2) tidak pena saya · 3) akan membaca"],
        explanationAr: "'لم يفعل بعد' هي belum، ونفي الأسماء بـ bukan، والحدث المستمر المتزامن في الماضي أو الحاضر يأخذ sedang.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "القاعدة الإندونيسية لعدم التجمع مع الأعداد: يُظهر الاسم الجمع بالتكرار (**buku-buku**) إلا إذا سبقه **عدد أو كلمة جمع (banyak, beberapa, semua)**! واستخدام المصنفات (**orang, ekor, buah**) بدقة!",
      formulas: [
        { labelAr: "الممنوع النحوي الذهبي: لا تكرار للجمع مع الأرقام والمحددات!", pattern: "صحيح: tiga buku / banyak siswa / beberapa kota (الاسم مفرد!) | خطأ: *tiga buku-buku / *banyak siswa-siswa!" },
        { labelAr: "المصنفات الثلاثية الحية في العد (Kata Penggolong!)", pattern: "dua orang dokter (للبشر: orang!) · tiga ekor kucing (للحيوانات: ekor — ذيل!) · empat buah meja / apel (للأشياء والثمار الكبيرة: buah!)" },
        { labelAr: "الفرق بين sedikit (قليل الكمية/عدد قليل) و beberapa (بضعة معدود)", pattern: "sedikit air (قليل من الماء) · beberapa pertanyaan (بضعة أسئلة — معدود!)" },
      ],
      examples: [
        { target: "Di kelas ada dua puluh mahasiswa dan tiga orang dosen.", phonetic: "/ˈdua ˈpuluh ... ˈtiɡa ˈoraŋ/", ar: "في الصف عشرون طالباً (mahasiswa مفرد بدون تكرار!) وثلاثة أساتذة (tiga orang dosen!)." },
        { target: "Dia memelihara lima ekor kucing dan menanam banyak pohon di halaman.", phonetic: "/ˈlima ˈekor ˈkutʃiŋ/", ar: "يربّي خمس قطط (ekor للحيوانات!) ويزرع كثيراً من الأشجار (banyak + مفرد pohon!)." },
        { target: "Saya membutuhkan sedikit waktu lagi untuk menyelesaikan beberapa tugas ini.", phonetic: "/səˈdikit ... bəbəˈrapa/", ar: "أحتاج إلى قليل من الوقت (sedikit) لإتمام بضع مهامٍ (beberapa + tugas مفرد!)." },
      ],
      wrong: {
        wrong: "Saya membeli lima buku-buku dan banyak apel-apel. / Saya punya dua orang kucing.",
        right: "Saya membeli lima (buah) buku dan banyak apel. / Saya punya dua ekor kucing.",
        whyAr: "يُمنع تكرار الاسم (buku-buku) بمجرد وجود رقم (lima) أو محدد كمية (banyak/para/beberapa)؛ وتستعمل القطط مصنف ekor لا orang.",
      },
      quiz: {
        promptAr: "اختر التركيب الإندونيسي القياسي لعبارة 'في المكتب خمسة موظفين (karyawan)، وكثير من الملفات (berkas)، وثلاثة حواسيب (komputer)':",
        correct: "Di kantor ada lima orang karyawan, banyak berkas, dan tiga buah komputer.",
        distractors: ["Di kantor ada lima orang karyawan-karyawan, banyak berkas-berkas, dan tiga komputer-komputer.", "Di kantor ada lima ekor karyawan, sedikit berkas, dan tiga orang komputer.", "Di kantor ada beberapa karyawan-karyawan, banyak berkas."],
        explanationAr: "يُلغي الرقم ومحدد الكمية banyak تكرار الجمع (فلا نقول karyawan-karyawan)، ويأخذ البشر orang والجماد buah.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "الأفعال الإندونيسية المتعدية واللازمة وتغيّر حروف الجر معها (**percaya pada/kepada, takut akan/terhadap, tertarik pada, bergantung pada**)، وكيف تلغي اللاحقة **-i** و **-kan** الحاجة إلى حرف جر!",
      formulas: [
        { labelAr: "ملاحظة فائقة الذكاء: إضافة '-i' و '-kan' تختصر حرف الجر (Applicative Suffixes!)", pattern: "duduk di kursi (يجلس على كرسي) → menduduki kursi (يجلسه/يحتل — حذفت di!) | memberi buku kepada Ibu → memberi Ibu buku / memberikan buku kepada Ibu!" },
        { labelAr: "حروف الجر الثابتة مع الأفعال الشعورية", pattern: "percaya pada / kepada (يثق بـ) · tertarik pada / dengan (مهتم بـ) · takut kepada / akan (يخاف من) · tergantung pada (يعتمد على!)" },
        { labelAr: "الفرق في التركيب المتعدي بين معنَيَي -kan (لغيره/يسبّب) و -i (مكاني/متكرر!)", pattern: "mengirimkan surat untuk dia (يرسل الرسالة — المفعول الشيء المباشر surat!) vs mengirimi dia surat (يرسل إليه الرسالة — المفعول به الشخص المباشر dia!)." },
      ],
      examples: [
        { target: "Saya sangat tertarik pada sejarah dan percaya kepada janji teman saya.", phonetic: "/tərˈtariʔ ˈpada/", ar: "أنا مهتم جداً بالتاريخ (tertarik pada) وأثق بوعد صديقي (percaya kepada/pada)." },
        { target: "Ayah membelikan adik sepeda baru, atau ayah membeli sepeda untuk adik.", phonetic: "/məmbəˈlikan ˈadiʔ/", ar: "اشترى الأب لأخي الصغير دراجة جديدة (دخلت -kan فسبّقت المستفيد adik مباشرة قبل sepeda!)." },
        { target: "Dia selalu takut akan kegelapan ketika sendirian di rumah.", phonetic: "/ˈtakut ˈakan/", ar: "إنه يخاف دائماً من الظلام (takut akan / terhadap)." },
      ],
      wrong: {
        wrong: "Saya menemui kepada teman saya (إدخال kepada مع فعل ينتهي أصلاً بلاحقة -i التي دمجت حرف الجر!). / Saya tertarik dari musik.",
        right: "Saya menemui teman saya (atau bertemu dengan teman saya). / Saya tertarik pada musik.",
        whyAr: "الفعل الملحق بـ -i (مثل menemui, menduduki, memasuki) يصبح متعدياً مباشرة فلا يجوز وضع حرف جر (di/kepada) بعده؛ و tertarik تأخذ pada لا dari.",
      },
      quiz: {
        promptAr: "ما الفارق النحوي السليم في الإندونيسية بين جملة 'دخلَ الغرفة' باستعمال 'masuk' مقابل 'memasuki'؟",
        correct: "masuk ke dalam kamar (بحرف جر) · memasuki kamar (مباشرة بلا ke!)",
        distractors: ["masuk kamar (بلا شيء) · memasuki ke kamar", "memasukkan kamar · masuk di kamar", "masuk ke kamar · memasuki ke dalam kamar"],
        explanationAr: "عند إضافة اللاحقة المكانية -i إلى masuk (memasuki)، يتحوّل الفعل إلى متعدٍ مباشر يستغني تماماً عن حرف الجر ke/di.",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط الإندونيسية المنظمة للعلاقات المعقدة: الغاية (**agar / supaya** = لكي، مقابل **untuk** + فعل)، والسبب (**karena / sebab**)، والنتيجة (**sehingga / akibatnya**)، والاستدراك (**walaupun / meskipun ... namun**).",
      formulas: [
        { labelAr: "فارق الغاية الذهبي: untuk (+ فعل لفاعل واحد) مقابل agar/supaya (+ فاعل جديد!)", pattern: "Saya belajar untuk lulus (الفاعل أنا في الشطرين!) vs Saya menjelaskan pelan-pelan agar kalian mengerti (فاعلان مختلفان ← agar / supaya!)" },
        { labelAr: "حظر الجمع المزدوج للسبب/النتيجة وللاستدراك في الفصحى!", pattern: "ممنوع: *Karena hujan, maka saya tidak datang | *Meskipun sakit, tetapi dia bekerja (اختر أحدهما فقط: Karena hujan, saya tidak datang — أو استخدم namun بعد فاصلة للمقابلة الأنيقة!)" },
        { labelAr: "روابط النتيجة المتتابعة (sehingga = حتى إن / مما أدى إلى)", pattern: "Dia bekerja terlalu keras sehingga jatuh sakit (عمل بجهد مفرط مما أدى لمرضه)." },
      ],
      examples: [
        { target: "Saya mencatat semua materi agar kita dapat berdiskusi dengan mudah besok.", phonetic: "/ˈaɡar ˈkita/", ar: "أدوّن كل المادة لكي (agar) نتمكن نحن (فاعل جديد kita!) من النقاش بسهولة غداً." },
        { target: "Meskipun hujan turun sangat deras, acara tetap berjalan lancar.", phonetic: "/məsˈkipun ... təˈtap/", ar: "رغم أن المطر هطل بغزارة (Meskipun)، سار الحفلُ بسلاسة على أي حال (tetap؛ وتجنّبنا حشو tetapi!)." },
        { target: "Dia lupa membawa payung sehingga pakaiannya basah kuyup.", phonetic: "/səˈhiŋɡa/", ar: "نسي إحضار مظلته، مما أدى إلى (sehingga) تبلّل ملابسه بالكامل." },
      ],
      wrong: {
        wrong: "Walaupun dia lelah, tetapi dia tetap bekerja. / Karena dia sakit, maka dia tidak masuk.",
        right: "Walaupun dia lelah, dia tetap bekerja. / Karena dia sakit, dia tidak masuk.",
        whyAr: "تمنع قواعد الفصحى الإندونيسية (EYD / KBBI) حشر العطف المزدوج مثل (walaupun...tetapi) أو (karena...maka) في الجملة الواحدة لأن إحداهما تكفي للربط.",
      },
      quiz: {
        promptAr: "اختر الجملة الإندونيسية الفصيحة الخالية من الحشو المزدوج والرابط الخاطئ:",
        correct: "Meskipun jalanan macet, mereka berhasil tiba tepat waktu.",
        distractors: ["Meskipun jalanan macet, tetapi mereka berhasil tiba tepat waktu.", "Karena jalanan macet, maka mereka datang tepat waktu.", "Untuk mereka mengerti, guru menjelaskan dengan pelan."],
        explanationAr: "تتفادى الجملة الأولى الحشو الممنوع بين meskipun و tetapi، و بين karena و maka؛ كما لا تدخل untuk على فاعل جديد.",
      },
    },
    wishesConditionals: {
      summaryAr: "الشرط والتمني الإندونيسي عبر **jika / kalau / apabila** (إذا/لو)، و**seandainya / andaikan** للشرط الخيالي المخالف للواقع، و**semoga / mudah-mudahan** للأمنيات!",
      formulas: [
        { labelAr: "الشرط الواقعي والتخيلي بـ jika مقابل seandainya", pattern: "Jika besok cerah, kita akan pergi (واقعي) vs Seandainya saya punya sayap, saya akan terbang (خيالي مستحيل بـ seandainya!)" },
        { labelAr: "الندم الماضي بالاستحالة المركبة (Seandainya saja dulu... pasti sudah/akan...)", pattern: "Seandainya saya berangkat lebih awal, pasti tidak akan terlambat (لو كنتُ غادرتُ أبكر لما تأخرتُ بالتأكيد!)" },
        { labelAr: "بدائل الشرط الدقيقة والتمني", pattern: "kecuali jika (ما لم) · asalkan (بشرط أن!) · Semoga cepat sembuh! (أتمنى لك الشفاء العاجل — للتمني الممكن!)." },
      ],
      examples: [
        { target: "Seandainya kemarin kamu memberi tahu saya, tentu saya sudah membantumu.", phonetic: "/səanˈdajɲa/", ar: "لو كنتَ أخبرتني أمس (seandainya)، لكنتُ بالتأكيد قد ساعدتك (tentu sudah!)." },
        { target: "Kita akan berangkat besok pagi, kecuali jika terjadi badai.", phonetic: "/kətʃuˈali ˈdʒika/", ar: "سننطلق غداً صباحاً، ما لم (kecuali jika) تحدث عاصفة." },
        { target: "Semoga perjalanan Anda aman dan lancar sampai tujuan!", phonetic: "/səˈmoɡa/", ar: "أتمنى (Semoga) أن تكون رحلتكم آمنة وسلسة حتى الوجهة!" },
      ],
      wrong: {
        wrong: "Semoga saya bisa terbang seperti burung sekarang (تمني المستحيل يستخدم Seandainya/Andai لا Semoga!). / Jika kecuali hujan...",
        right: "Andai saja saya bisa terbang seperti burung! / Kecuali jika hujan...",
        whyAr: "تُستخدم semoga للأمنيات القابلة للتحقق في المستقبل (دعاء)، أما التمني الخيالي والمستحيل فيستخدم seandainya أو andai saja.",
      },
      quiz: {
        promptAr: "اختر الجملة الإندونيسية السليمة للتعبير عن شرط غير واقع وندم: 'لو لم أنسَ محفظتي (dompet)، لاشتريتُ تلك التذكرة':",
        correct: "Seandainya saya tidak lupa membawa dompet, saya pasti sudah membeli tiket itu.",
        distractors: ["Semoga saya tidak lupa dompet, maka beli tiket itu.", "Asalkan saya lupa dompet kemarin, beli tiket itu.", "Kecuali saya lupa dompet, tidak beli tiket."],
        explanationAr: "يُعبر عن الندم والشرط الخيالي الماضي باستعمال seandainya (مع pasti/tentu sudah في الجواب).",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "أعمدة النحو الإندونيسي المتقدّم: المبني للمعلوم **meN-** مقابل المبني للمجهول للغائب (**di- ... oleh**)، والمبني للمجهول للمتكلم والمخاطَب (**البنية السلبية المميزة: Buku itu sudah saya baca!** — ممنوع *dibaca saya*!!)، والحدث العفوي **ter-**!",
      formulas: [
        { labelAr: "أخطر قاعدة إندونيسية (Pasif Persona 1 & 2 — سمة أوسترونيزية فريدة!)", pattern: "إذا كان الفاعل الغائب (dia/mereka/Budi): تستعمل di-! ← Surat itu ditulis oleh Budi (صحيح) | أما مع المتكلم والمخاطَب (saya/kami/kita/kamu/Anda): يُمنع di- تماماً!! ← Surat itu sudah saya tulis (حرفياً: الرسالةُ قد أنا كتبتُ — بدون meN- وبلا di-!!)." },
        { labelAr: "البادئة السحرية ter- للحدث اللاإرادي/المفاجئ/الحالة الثابتة!", pattern: "terjatuh (سقط سهواً!) · tertidur (غلبه النعاس!) · terbuka (مفتوح، أو انفتح فجأة!) · terbawa (أُخذ بالخطأ!)" },
        { labelAr: "إبراز البؤرة بالجملة المقطوعة (yang) واللاحقة (-lah!)", pattern: "Dialah yang menolong saya (هو بالذات مَن ساعدني — لاحقة التخصيص -lah + yang!)." },
      ],
      examples: [
        { target: "Laporan penting itu sudah saya kirimkan kepada direktur pagi tadi.", phonetic: "/ˈsudah ˈsaja kiˈrimkan/", ar: "تم إرسال ذلك التقرير الهام من قِبَلي (مبني للمجهول للمتكلم: sudah saya kirimkan — بلا di- وبلا meN-!!)." },
        { target: "Kaca jendela itu pecah karena terlempar bola oleh anak-anak.", phonetic: "/tərˈlempar/", ar: "انكسر زجاج النافذة لأنه رُمي بالكرة دون قصد (terlempar مجهول عرضي غير مقصود!)." },
        { target: "Kamulah yang paling mengerti situasi sulit ini.", phonetic: "/kaˈmulah jaŋ/", ar: "أنتَ بالذات (-lah!) مَن يفهم هذا الموقف الصعب أكثر من غيره." },
      ],
      wrong: {
        wrong: "Buku itu sudah dibaca oleh saya (استخدام di- مع الضمير المتكلم saya/aku/kami/kita/kamu/Anda!).",
        right: "Buku itu sudah saya baca.",
        whyAr: "قانون البناء للمجهول الإندونيسي حاسم: تحل البنية بدون بادئة (الظرف + الضمير + الجذر المجرد: sudah saya baca / akan kami kerjakan) محل di- مع ضمائر المتكلم والمخاطب!",
      },
      quiz: {
        promptAr: "حوّل الجملة 'Kami akan menyelesaikan tugas ini besok' (سوف ننهي هذه المهمة غداً) إلى المبني للمجهول القياسي الفصيح في الإندونيسية:",
        correct: "Tugas ini akan kami selesaikan besok.",
        distractors: ["Tugas ini akan diselesaikan oleh kami besok.", "Tugas ini akan kami menyelesaikan besok.", "Tugas ini akan terselesaikan kami besok."],
        explanationAr: "عند التحويل للمبني للمجهول مع الضمير الجمع المتكلم kami، نُسقط بادئة meN- ونضع الضمير قبل الفعل مباشرة دون di- (akan kami selesaikan).",
      },
    },
    wordFormationMorphology: {
      summaryAr: "الماكينة الاشتقاقية للغة الإندونيسية (الـ Afiksasi): قانون حذف الحروف الأربعة الذهبي **K-P-T-S (KPTS Luluh!)** مع البادئة **meN-** (مثل tulis→menulis)، والمحيط الصرفي التجريدي (**ke-...-an**, **peN-...-an**, **per-...-an**)!",
      formulas: [
        { labelAr: "قانون الهمس السحري (K-P-T-S Luluh!) عند التقاء meN- بجذر يبدأ بـ k, p, t, s!", pattern: "تُسقط البادئة meN- (و peN-) الحرف الأول k, p, t, s وتستبدله بأنفيته: k→ng (kirim→mengirim) · p→m (pakai→memakai) · t→n (tulis→menulis) · s→ny (sapu→menyapu)! (استثناء: العنقود الساكن المزدوج كـ kritik→mengkritik, transfer→mentransfer لا يسقط!)" },
        { labelAr: "المحيطان الصرفيان الكبيريان للأسماء: peN-...-an (العملية) مقابل ke-...-an (الصفة المجردة!)", pattern: "bersih → kebersihan (النظافة — صفة مجردة ke-...-an!) · baca → pembacaan (عملية القراءة!) · kirim → pengiriman (عملية الإرسال!)" },
        { labelAr: "أسماء الفاعل بـ peN- ومقارنتها مع الفاعل بـ pe- (تخصص/مفعول!)", pattern: "menulis → penulis (كاتب!) · belajar → pelajar (طالب) · bekerja → pekerja (عامل) · membaca → pembaca (قارئ!)" },
      ],
      examples: [
        { target: "Penulis terkenal itu sedang menulis novel baru dan mengirim naskahnya ke penerbit.", phonetic: "/pəˈnulis ... məˈnulis ... məˈŋirim/", ar: "ذلك الكاتب (tulis→penulis) المشهور يكتب (tulis→menulis بإسقاط t!) رواية جديدة ويرسل (kirim→mengirim بإسقاط k!) المخطوطة للناشر." },
        { target: "Kebersihan lingkungan dan kesejahteraan masyarakat memerlukan pengawasan bersama.", phonetic: "/kəbərˈsihan ... pəŋaˈwasan/", ar: "نظافة البيئة (ke-...-an) ورفاهية المجتمع تتطلبان مراقبةً (peN-...-an) مشتركة." },
        { target: "Dia memakai kacamata hitam dan menyapu halaman rumah setiap pagi.", phonetic: "/məˈmakaj ... məˈɲapu/", ar: "يرتدي (pakai→memakai بسقوط p!) نظارة سوداء ويكنس (sapu→menyapu بسقوط s!) ساحة البيت كل صباح." },
      ],
      wrong: {
        wrong: "mentulis / mempakai / mengkirim / mensapu (عدم تطبيق قاعدة سقوط الحروف KPTS!)؛ أو *menkritik (عنقود ك-ر المزدوج kr- لا يسقط!).",
        right: "menulis · memakai · mengirim · menyapu · mengkritik.",
        whyAr: "أي جذر إندونيسي أصيل يبدأ بصامت واحد غير مزدوج من (k, p, t, s) ينصهر حرفُه الأول في البادئة الأنفيّة (ng, m, n, ny) عند إلحاق meN- أو peN-.",
      },
      quiz: {
        promptAr: "طبّق قاعدة KPTS على الأفعال: 1) meN- + potong (يقطع)، 2) meN- + susun (يرتّب)، 3) meN- + transfer (يحوّل — عنقود ساكن tr-):",
        correct: "memotong · menyusun · mentransfer",
        distractors: ["mempotong · mensusun · menransfer", "memotong · menyusun · menransfer", "mempotong · menyusun · mentransfer"],
        explanationAr: "يسقط حرف p في potong (memotong) وحرف s في susun (menyusun)، أما الكلمة ذات العنقود الصامت المزدوج tr- (transfer) فتحتفظ بالـ t (mentransfer).",
      },
    },
    punctuationMechanics: {
      summaryAr: "ضوابط الإملاء الإندونيسي الحديث (**EYD V — Ejaan yang Disempurnakan Edisi V**): الخط الفاصل بين **di منفصلة** (حرف جر مكاني: `di rumah`) و **di- متصلة** (سابقة مبني للمجهول: `dibaca`)، وفصل/وصل **pun** والشرطة في الكلمات المكررة والكتابة بالأحرف الكبيرة!",
      formulas: [
        { labelAr: "اختبار المليون طالب: متى أكتب di منفصلة ومتى متصلة؟!", pattern: "1) إذا كانت الكلمة التالية اسم مكان/اتجاه (أصلها di/ke/dari): اكتبها منفصلة! (di sekolah, di sini, di atas, di luar). 2) إذا كانت فعلاً يمكن تحويله لـ meN-: اكتبها متصلة! (ditulis ← menulis, dibeli ← membeli, dipakai!)" },
        { labelAr: "تأثير EYD V على الجزيئة 'pun' (منفصلة دائماً إلا في 12 كلمة جامدة!)", pattern: "منفصلة: apa pun, siapa pun, satu pun, saya pun | متصلة في الحروف الثابتة فقط: walaupun, meskipun, maupun, adapun, bagaimanapun, biarpun, kendatipun, sungguhpun!" },
        { labelAr: "شرطة الوصل في التكرار (kata ulang) والملحق به (انضمّ -ku/-nya دون شرطة، لكن مع رقم توضع شرطة: ke-2!)", pattern: "rumah-rumah (التكرار بشرطة - بلا مسافة!) · kedua (ثانٍ بالحروف متصلة) vs ke-2 (بالرقم شرطة!) · di Indonesia (لا تُجمع من دون حاجة!)." },
      ],
      examples: [
        { target: "Buku itu dibeli di toko yang terletak di dekat stasiun.", phonetic: "/dibəˈli di ˈtoko/", ar: "اشتُري ذلك الكتاب (di- متصلة لأنه فعل مبني للمجهول ← membeli!) في الدكان (di منفصلة!) الواقع (terletak) قرب المحطة (di dekat منفصلة!)." },
        { target: "Siapa pun yang datang ke sini pasti merasa nyaman, meskipun hujan turun.", phonetic: "/siˈapa pun ... məsˈkipun/", ar: "أي شخص (siapa pun منفصلة!) يأتي إلى هنا يشعر بالراحة، رغم أن (meskipun كلمة واحدة!) المطر ينزل." },
        { target: "Pada abad ke-21 ini, anak-anak sangat akrab dengan teknologi.", phonetic: "/ˈabad kə dua puluh ˈsatu/", ar: "في هذا القرن الحادي والعشرين (شرطة قبل الرقم ke-21!)، الأطفال (anak-anak بشرطة بلا مسافة!) ملمّون بالتكنولوجيا." },
      ],
      wrong: {
        wrong: "Buku itu di beli ditoko. / siapapun / walaupun → walau pun / ke 2.",
        right: "Buku itu dibeli di toko. / siapa pun / walaupun / ke-2.",
        whyAr: "تُلزم قواعد EYD V وصل di- بالأفعال المبنية للمجهول (dibeli) وفصل di عن أسماء المواضع (di toko, di sini)؛ وفصل pun عن الضمائر والاستفهامات (siapa pun, apa pun) ووصلها في أدوات الربط (walaupun).",
      },
      quiz: {
        promptAr: "اختر الجملة التي تطبق معايير الإملاء الإندونيسي (EYD V) بدقة تامة:",
        correct: "Surat itu ditulis di kantor, dan siapa pun boleh membacanya pada hari ke-3.",
        distractors: ["Surat itu di tulis dikantor, dan siapapun boleh membacanya pada hari ke 3.", "Surat itu ditulis dikantor, dan siapa pun boleh membacanya pada hari ke-3.", "Surat itu di tulis di kantor, dan siapapun boleh membacanya pada hari ke3."],
        explanationAr: "تتصل di- بالفعل (ditulis)، وتنفصل di عن اسم المكان (di kantor)، وتنفصل pun في siapa pun، وتوضع شرطة في الترتيب الرقمي ke-3.",
      },
    },
  },
  {
    lang: "ms",
    nameAr: "الماليزية",
    pronounMatrix: {
      summaryAr: "الضمائر الماليزية في مستوياتها الأدبية والحضارية (سند لغة الملايو DBP): **saya / awak / anda / beliau (للغائب الموقّر!)**، والفارق المبدئي الحاسم بين **kami (نحن دونك)** و **kita (نحن معك)**، والضمير الملكي العائلي **kami sekeluarga**!",
      formulas: [
        { labelAr: "درجات المخاطب والغائب المميزة في ماليزيا", pattern: "awak (مخاطب لطيف/أصدقاء — أشيع من kamu في ماليزيا!) · anda (رسمي إعلاني) · Tuan/Puan/Encik/Cik (احترام رسمي!) · beliau (هو/هي بتوقير واحترام للوزراء والآباء والمعلمين — غير موجود شائعاً بنفس الثقل في العامية الإندونيسية!)" },
        { labelAr: "التفريق القاطع بين kami و kita", pattern: "Kami bertolak sekarang (نحن المغادرون — أنتَ باقٍ!) vs Kita mestilah bersatu (نحن وأنتَ جميعاً!)" },
        { labelAr: "الأنساق المتصلة -ku, -mu, -nya", pattern: "bukuku (كتابي) · rumahmu (بيتك) · kereta baharunya (سيارته الجديدة — لاحظ baharu في الفصحى الماليزية!)." },
      ],
      examples: [
        { target: "Beliau ialah guru besar sekolah kami yang amat disegani.", phonetic: "/bəˈliaw ˈialah/", ar: "هو/هي (باحترام beliau!) مدير مدرستنا (kami دون المستمع!) المحترم للغاية." },
        { target: "Bilakah awak hendak pulang ke kampung halaman kita?", phonetic: "/biˈlakah ˈawaʔ/", ar: "متى تنوي (awak لطيف!) العودة إلى قريتنا الأم (kita إن كنتما من نفس البلد)؟" },
        { target: "Saya telah menyerahkan tugasan itu kepada Puan Aisyah.", phonetic: "/ˈpuan aˈiʃah/", ar: "سلّمتُ (saya) ذلك الواجب إلى السيدة (Puan) عائشة." },
      ],
      wrong: {
        wrong: "Dia ialah Perdana Menteri kita (استخدام dia غير الموقر لشخصية مرموقة؛ الفصحى beliau!). / Kami semua di Malaysia mari bersama (إذا شمل المستمع: kita!).",
        right: "Beliau ialah Perdana Menteri kita. / Kita semua mari bersama.",
        whyAr: "تخصص لغة الملايو القياسية الضمير beliau لتبجيل الكبار والمسؤولين والمعلمين؛ كما تجعل الضمير الشامل للمخاطب هو kita لا kami.",
      },
      quiz: {
        promptAr: "اختر الضميرين الماليزيين السليمين لعبارة 'المدير (بالتوقير) حضر، وعرض علينا نحن الحضور (شاملة للمستمع) خطته':",
        correct: "Beliau telah hadir dan membentangkan rancangannya kepada kita.",
        distractors: ["Ia telah hadir dan membentangkan rancangannya kepada aku.", "Kamu telah hadir dan membentangkan rancangannya kepada kami.", "Awak telah hadir dan membentangkan kepada dia."],
        explanationAr: "يتطلب المقام التوقيري للغائب beliau، ولأن العرض يشمل المتكلم والمخاطَب الحاضر يُستعمل kita.",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام الماليزي الفصيح (قواعد تاتابهاسا DBP): أداة التصديق **Adakah** (المميزة عن Apakah التي تعني 'ماذا' في الفصحى الماليزية!)، واللاحقة التوكيدية **-kah** في صدارة السؤال أو مع **mengapakah / bagaimanakah**!",
      formulas: [
        { labelAr: "أخطر فرق معياري بين الماليزية والإندونيسية: Adakah مقابل Apakah!", pattern: "Adakah awak sihat? (هل أنت بخير؟ — أساسية في الماليزية لكل سؤال نعم/لا!) vs Apakah nama benda ini? (ما اسم هذا الشيء؟ — Apakah تعني 'ما هو/ماذا؟' في الماليزية لا 'هل'!)" },
        { labelAr: "نقل الكلمة المسؤولة إلى الصدارة مع -kah (بدون Adakah)", pattern: "Benarkah berita itu? (أصحيح ذاك الخبر؟) · Siapakah yang datang? (مَن الذي جاء؟) · Mengapakah dia lewat? (لماذا تأخر؟)" },
        { labelAr: "التذييل السريع (bukan? / ya?)", pattern: "Kereta api itu bertolak pukul lima, bukan? (سينطلق القطار في الخامسة، أليس كذلك؟)" },
      ],
      examples: [
        { target: "Adakah anda pernah melawat Menara Berkembar Petronas di Kuala Lumpur?", phonetic: "/aˈdakah ˈanda/", ar: "هل (Adakah!) سبق لكم زيارة برجي بتروناس التوأم في كوالالمبور؟" },
        { target: "Apakah tujuan utama lawatan tuan ke negeri Pahang ini?", phonetic: "/aˈpakah tuˈdʒuan/", ar: "ما هو (Apakah بمعنى ماذا/ما هو!) الهدف الرئيسي من زيارتكم لولاية باهانج؟" },
        { target: "Di manakah letaknya pejabat pos dan bilakah waktu operasinya?", phonetic: "/di maˈnakah/", ar: "أين يقع مكتب البريد ومتى أوقات دوامه؟" },
      ],
      wrong: {
        wrong: "Apakah anda mahu minum teh? (استعمال Apakah بمعنى 'هل' في الفصحى الماليزية! الصواب Adakah!). / Dia pergi mana? (نقص حرف الجر ke mana).",
        right: "Adakah anda mahu minum teh? / Dia pergi ke mana?",
        whyAr: "تفرّق قواعد Dewan Bahasa dan Pustaka (DBP) الماليزية بدقة بين Adakah للسؤال بـ (هل)، و Apakah للسؤال عن الشيء (ما / ماذا؟).",
      },
      quiz: {
        promptAr: "اختر السؤالين الماليزيين الفصيحين لـ: 1) هل تفهم شرحي؟ 2) ما اسم هذه الوجبة؟:",
        correct: "1) Adakah anda faham penjelasan saya? · 2) Apakah nama hidangan ini?",
        distractors: ["1) Apakah anda faham penjelasan saya? · 2) Adakah nama hidangan ini?", "1) Apa anda faham? · 2) Siapakah nama hidangan ini?", "1) Mana anda faham? · 2) Bagaimanakah nama hidangan ini?"],
        explanationAr: "تستعمل الملايو المعيارية Adakah لأسئلة 'هل' (نعم/لا)، و Apakah لأسئلة 'ما / ماذا'.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "المنظومة الجرّية الفولاذية لقواعد الماليزية (Kata Sendi Nama — اختبار صارم في DBP!): الفصل التام بين **dari** (من مكان/زمن) و **daripada** (من شخص/مادة/أصل/مقارنة)، وبين **di** (مكان) و **pada** (زمن/مفهوم)، و **ke** (مكان) و **kepada** (شخص)!",
      formulas: [
        { labelAr: "القاعدة الثلاثية الذهبية لحروف 'مِن': dari (ATM: Arah, Tempat, Masa) مقابل daripada (بشر/مادة/أصل/مقارنة)!", pattern: "dari (الوقت والاتجاه والمكان): dari rumah, dari pagi, dari utara | daripada (الأشخاص، المواد المصنوع منها، أجزاء شيء، والمقارنة): daripada ayah, daripada kayu (من الخشب!), daripada lima orang, lebih besar daripada!" },
        { labelAr: "فصل على/في: di (المكان الحقيقي فقط!) مقابل pada (الساعة والزمن والأشياء المعنوية والملموسة المعلقة)", pattern: "di atas meja / di sekolah (مكان) vs pada pukul 3 / pada zaman dahulu / pada dinding (معلّق على الجدار!) / pada pendapat saya!" },
        { labelAr: "فصل إلى: ke (مكان/زمن) مقابل kepada (شخص/فئة/كائن حي!)", pattern: "ke pasar / ke masa depan vs kepada ibu / kepada pelajar / tertakluk kepada!" },
      ],
      examples: [
        { target: "Meja yang cantik itu diperbuat daripada kayu jati dan dibeli dari Melaka.", phonetic: "/dariˈpada ˈkaju ˈdʒati/", ar: "صُنعت تلك الطاولة الجميلة من خشب الساج (مادة خام ← daripada!) واشتُريت من ملقا (مكان ← dari!)." },
        { target: "Pada pukul lapan pagi, surat itu diserahkan kepada pengetua di pejabat.", phonetic: "/ˈpada ˈpukul ... kəˈpada/", ar: "في الساعة الثامنة صباحاً (زمان ← pada!) سُلّمت الرسالة إلى المدير (شخص ← kepada!) في المكتب (مكان ← di!)." },
        { target: "Gambar keluarga itu tergantung pada dinding di ruang tamu.", phonetic: "/tərɡanˈtuŋ ˈpada/", ar: "صورة العائلة معلّقة على الجدار (الالتصاق على سطح عمودي كالجدار يأخذ pada!) في غرفة الجلوس (di!)." },
      ],
      wrong: {
        wrong: "Baju ini dibuat dari sutera. / Buku itu ada pada meja. / Dia bagi buku itu ke saya. / Di zaman dahulu.",
        right: "Baju ini dibuat daripada sutera. / Buku itu ada di atas meja. / Dia memberikan buku itu kepada saya. / Pada zaman dahulu.",
        whyAr: "يُحظر وضع dari للمواد الخام والأشخاص والمقارنات (تأخذ daripada)، ويُحظر وضع di للأزمنة والجدران المعلق عليها شيء (تأخذ pada)، وتؤخذ kepada مع المستلم العاقل.",
      },
      quiz: {
        promptAr: "طبّق قواعد Kata Sendi Nama الماليزية بدقة على الفراغات: '... tahun lalu, hadiah ... ibu itu diperbuat ... emas dan diletakkan ... kotak.'",
        correct: "Pada tahun lalu, hadiah daripada ibu itu diperbuat daripada emas dan diletakkan di dalam kotak.",
        distractors: ["Di tahun lalu, hadiah dari ibu itu diperbuat dari emas dan diletakkan pada dalam kotak.", "Pada tahun lalu, hadiah dari ibu itu dibuat dari emas dan diletakkan di kotak.", "Dari tahun lalu, hadiah daripada ibu itu dibuat daripada emas."],
        explanationAr: "تأخذ السنة والزمن pada، والهدية من شخص (ibu) والمادة الخام (emas) تأخذان daripada، والوضع داخل الصندوق المادي يأخذ di dalam.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "تطابق نظام الوصف في الملايو: الموصوف أولاً ثم الصفة (`kereta baharu`), وتصريف التفضيل والمقارنة الفريد (**المُفضّل الممنوع خلطه في الملايو: لا يجوز *terpaling* ولا *amat cantik sekali*!**), والظروف عبر `dengan + kata adjektif`.",
      formulas: [
        { labelAr: "ممنوعات التفضيل الصارمة في الفصحى الماليزية (قانون التطابق البياني DBP!)", pattern: "اختر درجة واحدة للتشديد فقط! يجوز: amat cantik (جميل جداً) أو cantik sekali أو paling cantik أو tercantik | يُحظر جمع اثنتين: *amat tercantik / *paling cantik sekali / *terpaling cantik!" },
        { labelAr: "حالة التوكيد الوحيدة المسموحة بالجمع بين التشديد واللاحقة -nya / benar-benar", pattern: "sungguh cantik / amat sangat لا! لكن: sangat-sangat cantik أو cantik nian / paling indah — دائماً بدون *ter- + paling*!" },
        { labelAr: "تشكيل الظرف الماليزي بـ dengan / secara + الصفة", pattern: "dengan pantas (بسرعة) · dengan teliti (بدقة وتأنٍّ) · secara beransur-ansur (تدريجياً!)" },
      ],
      examples: [
        { target: "Gunung Kinabalu ialah gunung yang tertinggi di Malaysia.", phonetic: "/tərˈtiŋɡi/", ar: "جبل كينابالو هو الجبل الأعلى (tertinggi، ويمتنع قول *paling tertinggi*!) في ماليزيا." },
        { target: "Mereka menyiapkan laporan tahunan itu dengan teliti dan penuh tanggungjawab.", phonetic: "/dəˈŋan təˈliti/", ar: "أعدّوا ذلك التقرير السنوي بدقة وتأنٍ (dengan teliti) وبكامل المسؤولية." },
        { target: "Pemandangan di pulau peranginan itu sungguh indah dan menenangkan.", phonetic: "/ˈsuŋɡuh ˈindah/", ar: "المشهد في تلك الجزيرة السياحية جميل جداً (تأكيد واحد: sungguh indah) ويبعث على الهدوء." },
      ],
      wrong: {
        wrong: "Gunung itu paling tertinggi sekali. / Bangunan itu amat sangat besar sekali.",
        right: "Gunung itu tertinggi (atau paling tinggi). / Bangunan itu amat besar (atau besar sekali).",
        whyAr: "تعد قواعد الفصحى الماليزية الجمعَ بين تفضيلين أو مؤكدين (paling + ter-، أو amat/sangat + sekali) خطأً تركيبياً من التكرار المرفوض (lewah).",
      },
      quiz: {
        promptAr: "اختر الجملة الماليزية الفصيحة الخالية من أخطاء التكرار المرفوض (kelewahan) في الصفات والتفضيل:",
        correct: "Bahasa Melayu mempunyai sistem tatabahasa yang sangat teratur.",
        distractors: ["Bahasa Melayu mempunyai sistem tatabahasa yang paling teratur sekali.", "Bahasa Melayu mempunyai tatabahasa yang amat sangat teratur sekali.", "Bahasa Melayu mempunyai sistem yang terpaling teratur."],
        explanationAr: "يتفادى التعبير السليم (sangat teratur) التكرار الممنوع في الملايو مثل paling...sekali أو terpaling أو amat...sekali.",
      },
    },
    aspectPastHabits: {
      summaryAr: "النظام الجانبي للأفعال الماليزية: استخدام علامات الزمن (**sedang** مستمر، **telah/sudah** منجز، **akan** مستقبل، **masih** ما زال، **pernah** سبق أن)، وتقنين العادات الماضية بـ **selalu / kerap / lazimnya + dahulu**، ونفي **tidak** مقابل **bukan**!",
      formulas: [
        { labelAr: "التمييز الفاصل في النفي: tidak (للفعل والصفة!) مقابل bukan (للاسم والضمير وحرف الجر!)", pattern: "tidak pergi (لم يذهب) · tidak cantik (ليس جميلاً — الصفة تأخذ tidak!) vs bukan pelajar (ليس طالباً) · bukan di rumah (ليس في البيت — حرف الجر يأخذ bukan! إلا للمقابلة والتوكيد نحو: Dia tidak menangis, tetapi tertawa vs Dia bukan malas, melainkan letih!)." },
        { labelAr: "الماضي الاعتيادي المتكرر في الأدب الماليزي", pattern: "Pada zaman kanak-kanak, kami kerap mandi di sungai (في طفولتنا كنا نعتاد السباحة كثيراً — kerap / sering / biasa!)." },
        { labelAr: "علامة التمام والفعل المساعد الكلاسيكي telah (الأفصح في الكتب من sudah!)", pattern: "Projek itu telah siap sepenuhnya (أُنجز هذا المشروع بالكامل — telah فصيح، sudah يومي!)." },
      ],
      examples: [
        { target: "Sewaktu masih kecil dahulu, datuk saya sering menceritakan kisah rakyat.", phonetic: "/səˈriŋ mənˈtʃəritakan/", ar: "عندما كنتُ صغيراً قديماً، كان جدي يروي كثيراً (sering = عادة ماضية!) الحكايات الشعبية." },
        { target: "Mesyuarat itu belum bermula lagi kerana pengerusi masih belum tiba.", phonetic: "/bəˈlum ... lagi/", ar: "لم يبدأ الاجتماع بعدُ (belum) لأن الرئيس ما زال لم يصل بعدُ." },
        { target: "Bola itu bukan di bawah kerusi, tetapi di dalam almari.", phonetic: "/ˈbukan di ˈbawah/", ar: "تلك الكرة ليست تحت الكرسي (شبه جملة بمجرور ← تستدعي النفي بـ bukan لا tidak!)." },
      ],
      wrong: {
        wrong: "Hadiah ini tidak untuk awak (نفي حرف الجر بـ tidak؛ الصواب bukan!). / Dia bukan tinggi (نفي صفة مجردة بـ bukan بدون استدراك!).",
        right: "Hadiah ini bukan untuk awak. / Dia tidak tinggi.",
        whyAr: "تنفي bukan الأسماء والضمائر وأشباه الجمل الجرية (bukan untuk awak, bukan di sini)، بينما تنفي tidak الأفعال والصفات (tidak tinggi, tidak makan).",
      },
      quiz: {
        promptAr: "اختر أداة النفي الماليزية السليمة في المواضع الثلاثة: 1) الكتاب ليس غالياً (mahal صفة)، 2) هذا ليس من أجلنا (untuk kita جار ومجرور)، 3) لم نأكل بعد:",
        correct: "1) tidak mahal · 2) bukan untuk kita · 3) belum makan",
        distractors: ["1) bukan mahal · 2) tidak untuk kita · 3) tidak makan lagi sudah", "1) tidak mahal · 2) tidak untuk kita · 3) bukan makan", "1) belum mahal · 2) bukan untuk kita · 3) tidak sudah makan"],
        explanationAr: "تأخذ الصفة tidak، وتأخذ شبه الجملة (untuk kita) أداة النفي bukan، وتُعبّر belum عن عدم الإنجاز حتى الآن.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "منظومة **Penjodoh Bilangan** (المصنفات العددية الإلزامية والثرية في الملايو: **orang, buah, ekor, helai, batang, biji, keping, pucuk**) وحظر تكرار الاسم مع كل محددات الكمية!",
      formulas: [
        { labelAr: "حظر تكرار الاسم مع أداة جمع أو رقم (القانون الفولاذي لمكافحة التكرار!)", pattern: "semua murid (جميع الطلاب — ممنوع *semua murid-murid!) · beberapa buah buku (بضعة كتب — ممنوع *beberapa buku-buku!) · senarai nama (قائمة أسماء!)" },
        { labelAr: "خريطة Penjodoh Bilangan الدقيقة حسب الشكل!", pattern: "orang (بشر) · ekor (حيوان) · buah (بيت/سيارة/كتاب/بلد!) · helai (ورقة/قميص/منديل رقيق!) · batang (قلم/شجرة/نهر طويل!) · biji (فاكهة/بيضة/كرة مستديرة!) · pucuk (رسالة/سلاح: sepucuk surat!)." },
        { labelAr: "صياغة المفرد بمصنف (se- = واحد)", pattern: "seorang guru (معلم واحد) · sebatang pen (قلم واحد) · sekeping gambar (صورة واحدة) · sepucuk surat (رسالة واحدة!)" },
      ],
      examples: [
        { target: "Dia menulis sepucuk surat dengan sebatang pen di atas sehelai kertas.", phonetic: "/səˈputʃuʔ ˈsurat ... səˈbataŋ/", ar: "كتب رسالة واحدة (pucuk!) بقلم واحد (batang!) على ورقة واحدة (helai!)." },
        { target: "Semua pelajar telah membaca beberapa buah buku rujukan itu.", phonetic: "/səˈmua pəˈladʒar/", ar: "قرأ جميع الطلاب (semua + pelajar بلا تكرار!) بضعة كتب مرجعية (beberapa buah buku)." },
        { target: "Ibu membeli sepuluh biji epal dan dua ekor ikan segar di pasar.", phonetic: "/səˈpuluh ˈbidʒi/", ar: "اشترت أمي عشر تفاحات (biji للاستدارة!) وسمكتين طازجتين (ekor للحيوان!) في السوق." },
      ],
      wrong: {
        wrong: "Semua pelajar-pelajar hadir (التكرار بعد semua/beberapa/para!). / Dua buah pen dan dua orang surat (خلط المصنفات الشكلية!).",
        right: "Semua pelajar hadir. / Dua batang pen dan dua pucuk surat.",
        whyAr: "يُمنع تكرار الاسم الجمعي إذا سبقته أداة جمع أو رقم؛ ويُلزم استخدام penjodoh bilangan الموافق للشكل (batang للأسطواني كالقلم، و pucuk للرسائل، و biji للمستدير).",
      },
      quiz: {
        promptAr: "اختر الـ Penjodoh Bilangan الماليزي السليم لـ: 1) ورقة قميص أو منديل (kertas/baju)، 2) رسالة بريدية (surat)، 3) قلم رصاص (pensel):",
        correct: "helai · pucuk · batang",
        distractors: ["batang · biji · buah", "buah · keping · ekor", "pucuk · helai · biji"],
        explanationAr: "تأخذ الأوراق والملابس الرقيقة helai، وتأخذ الرسائل والمكاتيب pucuk، وتأخذ الأقلام والأعمدة الأسطوانية batang.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "تلازم الأفعال الماليزية وحروف الجر (**percaya akan/kepada, bergantung pada, berminat dalam/terhadap**)، والفارق الحاد والاختباري بين **berdasarkan** (لا يأخذ على *pada*!) و **bertemu dengan** مقابل **menemui**!",
      formulas: [
        { labelAr: "حذف حرف الجر وجوباً بعد صيغ '-kan' و '-i' (الممنوع الشائع في الامتحانات!)", pattern: "memberikan hadiah kepada (مفعول مباشر الشيء + kepada الشخص) vs memberi adik hadiah (ممنوع *memberi kepada adik hadiah!) | berdasarkan fakta (ممنوع *berdasarkan kepada fakta!)." },
        { labelAr: "ملازمات الصفات العاطفية والذهنية (مهم في الماليزية!)", pattern: "berminat dalam / terhadap (مهتم بـ) · sayang akan / kepada (يحبّ، عطفاً — ممنوع *sayangkan بدون حذف الجر? بل يقال sayangkan أو sayang akan!) · marah akan / terhadap (غاضب من/على!)" },
        { labelAr: "فعل التوصيل والتعاون (bekerjasama dengan، bergantung pada!)", pattern: "Keputusan itu bergantung pada usaha kita (تعتمد النتيجة على جهدنا — على = pada لا kepada!)." },
      ],
      examples: [
        { target: "Berdasarkan laporan terkini, projek ini amat bergantung pada sokongan anda.", phonetic: "/bərdasarˈkan/", ar: "استناداً إلى التقرير الأخير (berdasarkan لا يتبعها pada/kepada!)، يعتمد هذا المشروع جداً على دعمكم (bergantung pada)." },
        { target: "Mereka berbincang tentang masa depan dan saling menghormati pendapat.", phonetic: "/bərˈbintʃaŋ ˈtəntaŋ/", ar: "تناقشوا حول المستقبل (تتبع berbincang حرف tentang) واحترموا آراء بعضهم البعض." },
        { target: "Adik amat berminat dalam bidang seni dan sayang akan kucingnya.", phonetic: "/bərˈminat ˈdalam ... ˈsajaŋ ˈakan/", ar: "أخي مهتم جداً بمجال الفن (-dalam) ويحب قطته حباً جماً (sayang akan)." },
      ],
      wrong: {
        wrong: "Berdasarkan kepada jadual itu... / Saya rindu kamu (الصفة العاطفية غير المتعدية تفضل حرف akan: rindu akan kamu أو merindui kamu!).",
        right: "Berdasarkan jadual itu... / Saya rindu akan kamu (atau merindui kamu).",
        whyAr: "تضم الصيغ المنتهية بـ -kan معنى 'على/إلى' داخلها كـ berdasarkan و menujukan فلا يجوز إلحاق kepada/pada بعدها؛ والصفات الشعورية (sayang, rindu, benci, takut, marah) تحتاج حرف الجر akan قبل المفعول.",
      },
      quiz: {
        promptAr: "اختر الجملة الماليزية القياسية الخالية من أخطاء حروف الجر بعد الصفات والأفعال:",
        correct: "Berdasarkan bukti yang ada, saya amat yakin akan kejujurannya.",
        distractors: ["Berdasarkan pada bukti yang ada, saya yakin kejujurannya.", "Berdasarkan kepada bukti, saya amat yakin dengan kejujurannya?", "Berdasar dari bukti, saya yakin pada tentang kejujurannya."],
        explanationAr: "تتعدى berdasarkan مباشرة للاسم دون pada/kepada؛ وتتبع الصفة الشعورية/اليقينية yakin حرفَ الجر القياسي akan (أو pada/terhadap) في الفصحى.",
      },
    },
    adverbialClauses: {
      summaryAr: "بناء الجمل المركبة المترابطة في الماليزية (**Kata Hubung**): أدوات الغاية (**supaya / agar / untuk**)، والسبب (**kerana / oleh sebab / lantaran**)، والاستدراك الصارم (**walaupun / sungguhpun / kendatipun ... namun**)، والشرط المحدد (**sekiranya / jikalau**).",
      formulas: [
        { labelAr: "حظر 'oleh kerana'! القاعدة المعيارية الكبرى في الملايو هي: oleh sebab!", pattern: "خطأ شائع: *Oleh kerana hujan lebat... (أو *sebab kerana!) | الصحيح: Oleh sebab hujan lebat, atau Kerana hujan lebat (لأن سبب اسم لا يتبع oleh حرف جر أداة الربط kerana، بل الاسم sebab!)." },
        { labelAr: "منع الجمع التكراري (walaupun...tetapi) وملاحظة التقديم", pattern: "Walaupun letih, dia terus bekerja (نقطة فاصلة فقط — بدون tetapi!) · Sungguhpun mahal, namun kualitinya tinggi (يجوز namun في الجواب أو عدمها!)." },
        { labelAr: "الاختيار بين supaya/agar (جملة كاملة بفاعل) و untuk (+ فعل بلا فاعل)", pattern: "Datang awal untuk mendaftar (فاعل واحد!) vs Bercakap jelas supaya semua faham (تغير الفاعل ← supaya/agar!)." },
      ],
      examples: [
        { target: "Oleh sebab kesesakan lalu lintas, kami tiba sepuluh minit lewat.", phonetic: "/ˈoleh səˈbab/", ar: "بسبب الازدحام المروري (oleh sebab — القاعدة الصحيحة بدلاً من *oleh kerana!)، وصلنا متأخرين عشر دقائق." },
        { target: "Walaupun menghadapi pelbagai cabaran, pasukan itu berjaya menamatkan misi.", phonetic: "/walawˈpun/", ar: "رغم مواجهتهم تحديات متنوعة، نجح الفريق في إتمام المهمة (دون حشر tetapi!)." },
        { target: "Ibu menasihati kami supaya sentiasa menjaga kesihatan dan kebersihan.", phonetic: "/suˈpaja/", ar: "نصحتْنا أمي بأن (supaya) نحافظ دائماً على الصحة والنظافة." },
      ],
      wrong: {
        wrong: "Oleh kerana jalan licin, kereta itu terbabas. / Demi untuk kejayaan masa depan.",
        right: "Oleh sebab jalan licin (atau Kerana jalan licin), kereta itu terbabas. / Demi kejayaan masa depan.",
        whyAr: "توجب قواعد النحو الماليزية الفصيحة (Tatabahasa Dewan) قول oleh sebab لا *oleh kerana لأن oleh حرف جر يلزمه اسم (sebab)؛ كما تمنع جمع مترادفين مثل *demi untuk.",
      },
      quiz: {
        promptAr: "اختر الجملة الماليزية الفصيحة تماماً وفق قواعد Tatabahasa Dewan:",
        correct: "Oleh sebab cuaca buruk, penerbangan ditunda demi keselamatan penumpang.",
        distractors: ["Oleh kerana cuaca buruk, maka penerbangan ditunda demi untuk keselamatan.", "Sebab kerana cuaca buruk, penerbangan ditunda untuk kerana keselamatan.", "Walaupun cuaca buruk, tetapi penerbangan berjalan juga."],
        explanationAr: "تلتزم الجملة الأولى الصياغة الفصيحة (oleh sebab، demi بدون untuk، ولا يوجد تكرار مرفوض).",
      },
    },
    wishesConditionals: {
      summaryAr: "التعبير عن الشرط والندم والأمنيات في الماليزية: أدوات الشرط (**jika, jikalau, sekiranya, andai kata**)، وصيغة الشرط غير الواقع (**andai kata / sekiranya dahulu... tentu sudah**)، والمنفى المشروط (**kecuali jika / asalkan tidak**) والتمني بـ **semoga / moga-moga / mudah-mudahan**.",
      formulas: [
        { labelAr: "درجات الشرط الماليزي (الممكن والمفترض والمستحيل)", pattern: "Sekiranya ada masa (إن وجد وقت — رسمي/ممكن) · Andai kata saya kaya (لو كنتُ ثرياً — خيالي!) · Asalkan bersungguh-sungguh (بشرط الجديّة!)" },
        { labelAr: "تحويل الفعل في الشرط الخيالي عبر tentu / nescaya / pasti akan", pattern: "Andai kata kita bertolak awal tadi, tentu kita tidak terperangkap dalam hujan (لو انطلقنا باكراً قبل قليل، لما علقنا في المطر بالتأكيد!)" },
        { labelAr: "التمني والدعاء بـ Moga-moga / Semoga", pattern: "Semoga segala urusan anda dipermudah! (عسى أن تتيسّر كل أموركم!)" },
      ],
      examples: [
        { target: "Sekiranya anda memerlukan sebarang maklumat lanjut, sila hubungi pejabat kami.", phonetic: "/səkiˈraɲa/", ar: "إن احتجتم (Sekiranya) أي معلومات إضافية (sebarang)، تفضلوا بالاتصال بمكتبنا." },
        { target: "Andai kata saya tahu berita itu lebih awal, nescaya saya akan segera datang.", phonetic: "/ˈandaj ˈkata ... nəstʃaˈja/", ar: "لو كنتُ أعلم ذلك الخبر أبكر (Andai kata)، لَحضرتُ فوراً بالتأكيد (nescaya أدبي!)." },
        { target: "Mudah-mudahan usaha gigih kamu membuahkan hasil yang cemerlang.", phonetic: "/muˈdah muˈdahan/", ar: "عسى/آمل (Mudah-mudahan) أن يثمر جهدك الدؤوب نتائج باهرة." },
      ],
      wrong: {
        wrong: "Jika sekiranya anda datang, saya akan gembira (جمع ركيك بين شرطين مترادفين!). / Semoga kemarin dia datang.",
        right: "Sekiranya (atau Jika) anda datang, saya akan gembira. / Andai kata semalam dia datang.",
        whyAr: "يُمنع جمع jika مع sekiranya معاً؛ ولا تجوز semoga على حدث منتهٍ في الماضي بل نستخدم andai kata.",
      },
      quiz: {
        promptAr: "اختر التركيب الماليزي الفصيح للشرط الماضي الخيالي 'لو كنتَ حذراً أمس، لما ضاع مفتاحك':",
        correct: "Andai kata kamu berhati-hati semalam, tentu kunci kamu tidak hilang.",
        distractors: ["Jika sekiranya kamu berhati-hati semalam, tentu tidak hilang.", "Semoga kamu berhati-hati semalam, tidak hilang.", "Asalkan kamu berhati-hati semalam, tetapi hilang."],
        explanationAr: "تستعمل الملايو الفصيحة Andai kata للشرط الخيالي المخالف للماضي، متبوعة بجواب يؤكد النتيجة بـ tentu / nescaya.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "الترتيب البلاغي في الملايو (Ayat Songsang / تقديم الخبر) والمبني للمجهول للشخص الأول والثاني (**Baju itu telah saya cuci!** — بلا *di-*)، والتركيز المميز باللاحقة **-lah** مع أداة الوصل **yang**!",
      formulas: [
        { labelAr: "قانون المبني للمجهول الماليزي للشخصين الأول والثاني (Pasif Diri Pertama & Kedua!)", pattern: "خطأ قاتل في الامتحانات: *Surat itu ditulis oleh saya! | الصحيح الإلزامي: Surat itu saya tulis! (الضمير المتكلم/المخاطب يسبق الفعل المجرد بلا أي بادئة لا di- ولا meN-؛ ولا يفصل بينهما ظرف إلا قبل الضمير مثل: akan saya baca!)." },
        { labelAr: "البناء للمجهول للشخص الثالث (Pasif Diri Ketiga) بـ di-... oleh", pattern: "Surat itu ditulis oleh Ahmad (مع الغائب نستخدم di-!). · أو بمجهول المصادفة: ter- (terbuka، terpijak) و ke-...-an (kehujanan = أصابه المطر!)." },
        { labelAr: "القلب التركيزي + لاحقة التوكيد -lah (Ayat Terbalik / Songsang!)", pattern: "Rumah itulah yang kami cari sejak pagi! (ذلك البيت بالذات هو ما نبحث عنه منذ الصباح!) · Pergilah sekarang juga!" },
      ],
      examples: [
        { target: "Buku rujukan itu telah saya pulangkan ke perpustakaan pagi tadi.", phonetic: "/ˈtəlah ˈsaja puˈlaŋkan/", ar: "ذلك الكتاب المرجعي قد أرجعتُه (المجهول المتكلم: telah saya pulangkan — semua علامات الزمن تسبق الضمير saya!!)." },
        { target: "Mereka kehujanan di tengah jalan sehingga basah kuyup.", phonetic: "/kəhuˈdʒanan/", ar: "أصابهم المطر (محيط المصيبة/المفاجأة ke-...-an!) في منتصف الطريق حتى تبللوا." },
        { target: "Usaha yang gigihlah yang membawa kejayaan kepada pasukan kita.", phonetic: "/ˈɡiɡihlah jaŋ/", ar: "الجهد الدؤوب بالذات (-lah) هو الذي يجلب النجاح لفريقنا." },
      ],
      wrong: {
        wrong: "Kerja itu saya telah siapkan (فصل الضمير saya عن الفعل بـ telah!!). / Kerja itu disiapkan oleh saya.",
        right: "Kerja itu telah saya siapkan.",
        whyAr: "القانون الحديدي لبناء المجهول للمتكلم والمخاطَب يمنع فصل الضمير (saya/kamu/kami/kita/anda) عن جذع الفعل؛ فالأدوات المساعدة (sudah, telah, akan, mesti) تقع قبله دائماً: telah saya siapkan!",
      },
      quiz: {
        promptAr: "اختر الجملة الماليزية السليمة التي تحترم قاعدة وضع الأدوات والضمير في المبني للمجهول للمتكلم والمخاطَب:",
        correct: "Masalah itu akan kami bincangkan dalam mesyuarat esok.",
        distractors: ["Masalah itu kami akan bincangkan dalam mesyuarat esok.", "Masalah itu akan dibincangkan oleh kami esok.", "Masalah itu dibincang kami esok."],
        explanationAr: "تقع أداة المستقبل akan قبل الضمير (akan kami bincangkan) ليظل الضمير ملاصقاً لجذع الفعل المجرد بدون di-.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "النظام المورفولوجي المتكامل للغة الملايو (Imbuhan): انصهار الحروف الأربعة **K-P-T-S** مع **meN-** و **peN-**، وقواعد حذف وتعديل **ber-/ter-/peR-** مع حرف **r** (مثل `ber + kerja → bekerja` لا *berkerja*، و `ber + ajar → belajar`!)، والجمع الثلاثي اللطيف!",
      formulas: [
        { labelAr: "الاستثناء الذهبي الشائع مع الـ ber- و ter- و per- عند التقاء حرف r أو جذر ajar!", pattern: "ber + kerja → bekerja (يسقط حرف r الأول لوجود r في المقطع الأول!) · ber + serta → beserta · ter + rasa → terasa · ber + ajar → belajar (تحوّل تاريخي r→l: يدرس/يتعلّم!)" },
        { labelAr: "المورفولوجيا التمييزية بين -kan (سببية/فائدة) و -i (مكاني/تكراري!)", pattern: "menghadiahkan jam kepada ibu (يهدي ساعة إلى أمه) vs menghadiahi ibu jam (يهدي أمه ساعة — قلب المفعولين!)" },
        { labelAr: "الجمع الصرفي المتنوع في الملايو (التكرار الكلي والجزئي والنغمي)", pattern: "كلي: buku-buku · جزئي صامت: laki-laki / bebola (كرة صغيرة ← bola!) / jejari (شعاع ← jari!) · نغمي/متناغم: sayur-mayur (خضراوات)، kuih-muih (حلويات)، gotong-royong!" },
      ],
      examples: [
        { target: "Semua pekerja sedang bekerja keras dan belajar kemahiran baharu.", phonetic: "/pəˈkərdʒa ... bəˈkərdʒa ... bəˈladʒar/", ar: "كل العمال (pekerja) يعملون (ber+kerja = bekerja بسقوط r!) بجد ويتعلمون (ber+ajar = belajar!) مهارات جديدة." },
        { target: "Pelajar cemerlang itu menghadiahi ibunya sejambak bunga ros.", phonetic: "/məŋhadiˈahi iˈbuɲa/", ar: "أهدى الطالب المتفوق أمَّه باقة ورد (مع اللاحقة -i يأتي المستفيد ibu مباشرة بعد الفعل!)." },
        { target: "Di pasar malam itu dijual pelbagai kuih-muih dan sayur-mayur segar.", phonetic: "/ˈkuih ˈmuih ... ˈsajur ˈmajur/", ar: "تُباع في السوق الليلية حلويات متنوعة (kuih-muih) وخضراوات طازجة (sayur-mayur — تكرار نغمي!)." },
      ],
      wrong: {
        wrong: "Saya berkerja di bank (ترك r قبل kerja!). / Saya mengajar (بمعنى أتعلّم؛ الفارق: belajar = يتعلّم، mengajar = يُعلّم، mempelajari = يدرس بتعمق!).",
        right: "Saya bekerja di bank. / Saya belajar bahasa Melayu.",
        whyAr: "يُسقط التصريف الماليزي (Dewan Bahasa) الراء في ber-/ter-/per- متى تبعها جذر يحتوي (er) في المقطع الأول (bekerja, beserta, terasa, pewarna? لا، kerja → bekerja)؛ ويميز بين belajar (يتعلم) و mengajar (يدرّس).",
      },
      quiz: {
        promptAr: "اختر التصريف الماليزي الصحيح لـ: 1) ber + kerja، 2) ber + ajar، 3) meN- + tulis، 4) meN- + sapu:",
        correct: "bekerja · belajar · menulis · menyapu",
        distractors: ["berkerja · berajar · mentulis · mensapu", "bekerja · belajar · mentulis · menyapu", "berkerja · belajar · menulis · mensapu"],
        explanationAr: "يسقط الحرف الأول r مع kerja (bekerja) ويبدل إلى l مع ajar (belajar)، وتنصهر الحروف t و s مع meN- (menulis, menyapu).",
      },
    },
    punctuationMechanics: {
      summaryAr: "المعيار الإملائي الرسمي لمجمع اللغة الماليزية (**Dewan Bahasa dan Pustaka — Ejaan Rumi Baharu**): التمييز الحاسم بين **di- و ke-** متصلتين أم منفصلتين، وقاعدة كتابة الكلمات الدخيلة، واستخدام الشرطة في الكلمات المكررة والاختصارات التاريخية والـ **kata ganti singkatan (kau, ku, mu, nya)**!",
      formulas: [
        { labelAr: "إملاء حروف الجر مقابل البادئات (di vs di- و ke vs ke-)!", pattern: "تنفصل di و ke تماماً إذا دلتا على مكان/اتجاه: di sini, di dalam, di sebelah, ke sana, ke luar negeri! | وتتصلان إذا كانتا بادئة مبني للمجهول أو عدداً ترتيبياً أو اسماً مشتقاً: ditulis, dibaca, kedua, kesepuluh, kekasih, keluar (الفعل 'يخرج' متصل! أما 'إلى الخارج' فـ ke luar منفصلة!)." },
        { labelAr: "الأمر الدقيق المميز لـ 'keluar' (فعل: يخرج) مقابل 'ke luar' (مجرور: إلى الخارج!)", pattern: "Dia keluar dari bilik (فعل لازم 'خرج': متصل!) vs Dia memandang ke luar tingkap (نحو الخارج، نقيض ke dalam: منفصل!)." },
        { labelAr: "قاعدة وصل 'ku-/kau-' كسابقة و '-ku/-mu/-nya' كلاحقة، وكتابة الحرف 'h' و 'baharu'!", pattern: "كتابة الضمير المختصر: kulupakan (أنساها — متصلة!), bukumu (متصلة), milik-Nya (بالحرف الكبير وشرطة لله تعالى!) | واختلاف الهجاء عن الإندونيسية: baharu (مقابل baru)، keretapi? لا: kereta api منفصلة، stesen (مقابل stasiun), televisyen (مقابل televisi)!" },
      ],
      examples: [
        { target: "Dia keluar dari dewan lalu memandang ke luar ke arah taman yang luas.", phonetic: "/kəˈluar ... kə ˈluar/", ar: "خرج من القاعة (keluar فعل ← متصل!) ثم نظر إلى الخارج (ke luar مقابل ke dalam ← منفصل!) نحو الحديقة الواسعة." },
        { target: "Buku itu telah kubaca semalam dan diletakkan di atas rak kedua.", phonetic: "/kuˈbatʃa ... di ˈatas ... kəˈdua/", ar: "قرأتُ ذلك الكتاب (kubaca متصل كسابقة فعلية!) أمس ووُضع (diletakkan متصل!) فوق الرف (di atas منفصل!) الثاني (kedua متصل للترتيب!)." },
        { target: "Semua permohonan perlu dihantar ke stesen dan pejabat pos terdekat.", phonetic: "/diˈhantar kə ˈstesen/", ar: "يجب إرسال جميع الطلبات (dihantar متصل!) إلى المحطة (ke stesen منفصل!) ومكتب البريد الأقرب." },
      ],
      wrong: {
        wrong: "Dia ke luar dari rumah (استخدام ke luar المنفصلة مكان الفعل keluar!). / Buku itu di baca di dalam kelas. / Di harap semua hadir (di- قبل الفعل المبني للمجهول!).",
        right: "Dia keluar dari rumah. / Buku itu dibaca di dalam kelas. / Diharap semua hadir.",
        whyAr: "تنفصل ke luar فقط إذا عنت 'إلى الخارج' (عكس ke dalam)، وتتصل في الفعل 'يخرج' (keluar)؛ كما تتصل di- دائماً بالأفعال (dibaca، diharap) وتنفصل di عن أسماء الأماكن.",
      },
      quiz: {
        promptAr: "اختر الجملة التي تطبق الإملاء الماليزي الرسمي (DBP) بدقة تامة:",
        correct: "Pelajar itu keluar dari perpustakaan lalu berjalan ke luar bangunan untuk menunggu di stesen.",
        distractors: ["Pelajar itu ke luar dari perpustakaan lalu berjalan keluar bangunan untuk menunggu distesen.", "Pelajar itu keluar dari perpustakaan lalu berjalan ke luar bangunan untuk menunggu di dalam? لا، خطأ آخر: di hantar.", "Pelajar itu di panggil ke luar oleh guru di kelas ke tiga."],
        explanationAr: "تستعمل keluar متصلة كفعل (خرج)، و ke luar منفصلة كوجهة مكانية (إلى خارج المبنى)، و di stesen منفصلة كاسم مكان.",
      },
    },
  },
  {
    lang: "vi",
    nameAr: "الفيتنامية",
    pronounMatrix: {
      summaryAr: "الضمائر الفيتنامية المعتمدة على **القرابة والعمر والمكانة الاجتماعية (Đại từ xưng hô)** مثل (`anh, chị, em, ông, bà, cháu, tôi`)، والتمييز الضروري في 'نحن' بين **chúng tôi (نحن دونك)** و **chúng ta (نحن معك)**!",
      formulas: [
        { labelAr: "الضمائر القرابية لا تقابل 'أنت/أنا' الجامدة بل الزوجية العمرية!", pattern: "إذا خاطبتَ أخاً أكبر أو شاباً أكبر قليلاً: هو anh وأنتَ em! · إذا خاطبتَ رجلاً بعمر الجد: هو ông وأنتَ cháu (حفيد)! · saya المحايد للغريب الرسمي هو tôi، والزملاء المتساوون: mình/bạn أو cậu/tớ!" },
        { labelAr: "الفرق القاطع في الجمع المتكلم: chúng tôi (حصري لنا) مقابل chúng ta (شامل لك!)", pattern: "Chúng tôi là sinh viên (نحن طلاب — بدون المستمع!) vs Chúng ta cùng đi uống cà phê nhé! (لنذهب معاً — يشملك أنت!)" },
        { labelAr: "جمع الضمائر بإضافة các أو chúng أو mọi", pattern: "tôi → chúng tôi · bạn → các bạn (أنتم يا أصدقاء!) · anh → các anh · họ (هم للغائب!)" },
      ],
      examples: [
        { target: "Em chào anh ạ; em muốn hỏi anh đường ra ga tàu, chúng ta đi chung được không?", phonetic: "/ɛm tʃaːw aɲ aːʔ/", ar: "مرحباً يا أخي الكبير (الأصغر يسمي نفسه em ويخاطب الأكبر anh!)؛ هل يمكننا (تشملك أنتَ: chúng ta!) السير معاً إلى محطة القطار؟" },
        { target: "Chúng tôi đã sống ở Hà Nội năm năm và rất yêu thành phố này.", phonetic: "/tʃuŋm toj daː ʃoŋm/", ar: "لقد عشنا نحن (دونك: chúng tôi) في هانوي خمس سنوات ونحب هذه المدينة جداً." },
        { target: "Bác ơi, cháu mang trà nóng mời bác uống ạ.", phonetic: "/baːk ʌːj tʃaʊ maːŋ/", ar: "يا عمي/خالي (bác لكبار السن، والمتكلم يسمي نفسه cháu!)، أحضر لك شاياً ساخناً." },
      ],
      wrong: {
        wrong: "Tôi yêu anh (لامرأة تخاطب حبيبها في خطاب حميمي؛ العرفي الطبيعي أن تستخدم اسمها أو em، ومخاطبة الجد بـ bạn خطأ احتراماً فادح!).",
        right: "Em yêu anh. / Cháu chào ông ạ.",
        whyAr: "يُعدّ استعمال tôi/bạn مع الأسرة أو الكبار في السن جفاءً أو قلة احترام في الثقافة الفيتنامية؛ فيجب اختيار زوج القرابة الملائم للسن (cháu/ông، em/anh/chị).",
      },
      quiz: {
        promptAr: "شاب عمره 22 عاماً يخاطب موظفة أكبر منه قليلاً (تبلغ 28 عاماً) قائلاً: 'من فضلكِ يا أختي، نحن (أنا وأصدقائي في الرحلة دونكِ) نبحث عن الفندق، هل يمكنكِ مساعدتنا؟':",
        correct: "Chị ơi, chúng em đang tìm khách sạn, chị giúp chúng em với ạ.",
        distractors: ["Bạn ơi, chúng ta đang tìm khách sạn, bạn giúp chúng ta.", "Cô ơi, tôi đang tìm khách sạn, cô giúp cháu (إذا كان الفارق صغيراً فقط: chị/em).", "Em ơi, chúng tôi đang tìm khách sạn, em giúp anh."],
        explanationAr: "المخاطبة الأكبر قليلاً هي chị، والمجموعة الأصغر (شامل نفسه وأصدقاءه دونها) تستخدم chúng em (لا chúng ta التي تشمل المستمعة!).",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام الفيتنامي بدون قلب للفعل: جملة خبرية + جزيئات النهاية الحاسمة (**không** للتصديق العام، **chưa** لـ 'هل حدث حتى الآن؟'، **phải không / à** للتأكد)، وأدوات (**ai, gì, đâu, nào, bao giờ, tại sao**) في موضع الإجابة!",
      formulas: [
        { labelAr: "القاعدة الثنائية: '... không?' (نعم/لا عام) مقابل '... chưa?' (أنجِز أم بعدُ؟)!", pattern: "Bạn có thích cà phê không? (هل تحب القهوة؟ الجواب: Có / Không!) vs Bạn ăn cơm chưa? (هل أكلت بعدُ؟ الجواب: Rồi = بالفعل، أو Chưa = ليس بعد!)" },
        { labelAr: "جزيئة التأكيد والتذييل 'phải không?' و 'à?'", pattern: "Hôm nay trời mát lắm, phải không? (الجو لطيف جداً اليوم، أليس كذلك؟) · Anh là người Việt à? (أنت فيتنامي، ها؟)" },
        { labelAr: "أدوات الاستفهام المتوضعة مكان الإجابة (In-situ) — بلا قلب الجملة!", pattern: "Anh đi đâu đấy? (إلى أين تذهب؟ — đâu في موقع الظرف!) · Cái này là cái gì? · Ai đã gọi điện? (مَن اتصل؟)" },
      ],
      examples: [
        { target: "Anh đã làm xong bài tập chưa, hay vẫn đang viết?", phonetic: "/aɲ daː laːm sɔŋm tʃɯə/", ar: "هل أنهيتَ الواجبَ بعدُ (đã ... chưa = السؤال عن الإنجاز حتى اللحظة!)، أم ما زلتَ تكتب؟" },
        { target: "Chị mua quyển sách hay này ở đâu và giá bao nhiêu tiền?", phonetic: "/tʃiʔ muə kwjəŋ ʃaɪk ʌː dʌu/", ar: "من أين اشتريتِ هذا الكتاب الرائع (ở đâu في الموضع الظرفي!) وكم سعره (bao nhiêu)؟" },
        { target: "Xin lỗi, anh có biết nói tiếng Việt không ạ?", phonetic: "/aɲ kɔ bjət nɔj/", ar: "عفواً، هل تعرف التحدث بالفيتنامية (có ... không مع أداة الأدب ạ!)؟" },
      ],
      wrong: {
        wrong: "Ở đâu anh đi? / Bạn có ăn cơm không? (عند السؤال هل أكلت للتو والأصح chưa)؛ وأيضاً: Bạn ăn chưa không? (لا يُجمع chưa مع không!).",
        right: "Anh đi đâu? / Bạn ăn cơm chưa?",
        whyAr: "تبقى أدوات الاستفهام في موقع الإجابة بعد الفعل (đi đâu، mua gì، ở đâu)؛ ويمتلك الاستفهام بـ chưa قيمة جانب الإنجاز فلا تلتصق به không.",
      },
      quiz: {
        promptAr: "كيف تسأل زميلك في الفيتنامية: 'هل قرأتَ تلك الرسالةَ بعدُ؟' (đọc = يقرأ، bức thư đó = تلك الرسالة) وما الإجابة بـ 'ليس بعدُ'؟",
        correct: "Bạn đọc bức thư đó chưa? — Chưa.",
        distractors: ["Chưa bạn đọc bức thư đó? — Không.", "Bạn có đọc bức thư đó không chưa? — Không rồi.", "Đọc cái gì bạn bức thư đó? — Chưa rồi."],
        explanationAr: "السؤال عن إتمام فعل حتى اللحظة يُصاغ بوضع chưa في آخر الجملة، والإجابة السالبة هي Chưa (أما الإيجاب فهي Rồi أو Đọc rồi).",
      },
    },
    prepositionsMatrix: {
      summaryAr: "الظروف المكانية الفيتنامية وحروف الجر (**ở في، đến/tới إلى، từ من، cho لـ، với مع**)، والترتيب الفيتنامي اللطيف لمركبات المكان (**ở trên bàn** = في فوق الطاولة، **trong nhà** = في داخل البيت)!",
      formulas: [
        { labelAr: "حرف الوجود الأساسي ở (يكون في / في مكان) ومعه داخل/فوق/تحت!", pattern: "ở nhà (في البيت) · ở trên bàn (على الطاولة) · ở trong túi (في الحقيبة) · ở dưới ghế (تحت الكرسي) · ở trước/sau (أمام/خلف!)" },
        { labelAr: "الفرق في الحركة (từ ... đến ... بالوسيلة bằng!)", pattern: "Tôi đi từ nhà đến trường bằng xe buýt (أذهب من البيت إلى المدرسة بالباص — bằng للمركبة والمادة والأداة!)" },
        { labelAr: "توجيه الفعل للشخص بـ cho (أعطى لـ / اشترى لأجل) و với (مع)", pattern: "Tôi mua hoa cho mẹ (اشتريتُ زهراً لأمي) · Tôi đi chơi với bạn (أخرج للعب/النزهة مع صديقي)" },
      ],
      examples: [
        { target: "Sáng nay tôi đi làm từ nhà đến công ty bằng tàu điện.", phonetic: "/tɯ ɲaː deŋ koŋm ti baŋm/", ar: "هذا الصباح ذهبتُ إلى العمل من البيت (từ) إلى الشركة (đến) بالقطار الكهربائي (bằng!)." },
        { target: "Chìa khóa nằm ở trên bàn, ngay bên cạnh tách cà phê của bạn.", phonetic: "/ʌː tʃeŋ baːn/", ar: "المفتاح موضوع على الطاولة (ở trên bàn)، بجانب (bên cạnh) فنجان قهوتك مباشرة." },
        { target: "Anh ấy đã gửi một món quà đặc biệt cho em gái ở Huế.", phonetic: "/gɯj ... tʃɔ ɛm/", ar: "أرسل هدية خاصة لأخته الصغرى (cho!) في مدينة هوي (ở!)." },
      ],
      wrong: {
        wrong: "Tôi đi đến trường với xe buýt (استعمال với بمعنى وسيلة النقل؛ الصواب bằng!). / Tôi ở tại từ nhà.",
        right: "Tôi đi đến trường bằng xe buýt. / Tôi đi từ nhà.",
        whyAr: "لوسائل النقل والمواد نستعمل bằng (لا với التي تعني المصاحبة البشرية)؛ والابتداء المكاني والزماني يأخذ từ.",
      },
      quiz: {
        promptAr: "اختر حروف الجر الفيتنامية السليمة لـ: 'أذهب مع صديقي (bạn) بالطائرة (máy bay) من هانوي إلى سايغون':",
        correct: "Tôi đi với bạn bằng máy bay từ Hà Nội đến Sài Gòn.",
        distractors: ["Tôi đi bằng bạn với máy bay ở Hà Nội cho Sài Gòn.", "Tôi đi cùng bạn tại máy bay cho Hà Nội từ Sài Gòn.", "Tôi đi cho bạn ở máy bay đến Hà Nội với Sài Gòn."],
        explanationAr: "المصاحبة الشخصية تأخذ với، والوسيلة bằng، والابتداء từ، والوجهة đến.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الترتيب المعكوس (الاسم أولاً + الصفة ثانياً مثل `áo mới`)، والصفات الفيتنامية التي تعمل كأفعال بلا فعل كينونة (**là ممنوعة قبل الصفة!!**: `Cô ấy đẹp` لا *Cô ấy là đẹp*!)، والمقارنة بـ **hơn** والتفضيل بـ **nhất**!",
      formulas: [
        { labelAr: "أخطر قاعدة فيتنامية للمتعلمين: يُمنع وضع 'là' (يكون) قبل الصفات تماماً!", pattern: "صحيح: Tôi rất vui / Nhà này rộng (الموصوف + الصفة مباشرة كخبر!) | خطأ فادح: *Tôi là rất vui / *Nhà này là đẹp (تُستعمل là للأسماء فقط: Tôi là bác sĩ!)." },
        { labelAr: "سلم الدرجات والصفات (rất/quá/lắm جداً، hơn من، nhất الأعلى!)", pattern: "rất đẹp (جميل جداً: قبل الصفة) · đẹp lắm / đẹp quá (جميل جداً: بعد الصفة!) · nhanh hơn (أسرع من) · đẹp nhất (الأجمل!)" },
        { labelAr: "اشتقاق الظروف بوضع الصفة بعد الفعل أو بإضافة một cách", pattern: "nói chậm (يتحدث ببطء) · làm việc chăm chỉ (يعمل باجتهاد) · giải thích một cách rõ ràng (يشرح بوضوح!)" },
      ],
      examples: [
        { target: "Thành phố này rất hiện đại và nhộn nhịp hơn thành phố cũ nhiều.", phonetic: "/zʌt hjəŋʔ daɪʔ ... hʌn/", ar: "هذه المدينة حديثة جداً (بلا là!) وأكثر صخباً (nhộn nhịp hơn) بكثير من المدينة القديمة." },
        { target: "Xin anh nói chậm lại và phát âm một cách rõ ràng giúp em.", phonetic: "/tʃʌmʔ laɪʔ ... zɔʔ zaːŋm/", ar: "من فضلك تحدث أبطأ وانطق بوضوح (một cách rõ ràng)." },
        { target: "Đây là cuốn tiểu thuyết hay nhất mà tôi từng đọc.", phonetic: "/haɪ ɲʌt/", ar: "هذه هي (هنا اسم cuốn tiểu thuyết فأخذ là!) الرواية الأفضل (hay nhất) التي قرأتها على الإطلاق." },
      ],
      wrong: {
        wrong: "Thời tiết hôm nay là rất nóng (إقحام là قبل الصفة nóng!). / Rất đẹp lắm (الجمع الحشوي بين rất قبل الصفة و lắm بعدها!).",
        right: "Thời tiết hôm nay rất nóng (hoặc nóng lắm).",
        whyAr: "تعمل الصفات الفيتنامية أفعالاً حالية بذاتها فلا تقبل فعل الربط là قبلها؛ ولا تجتمع rất/quá في المقدمة مع lắm/quá في المؤخرة.",
      },
      quiz: {
        promptAr: "اختر الجملة الفيتنامية السليمة لعبارة 'أختي طويلة جداً وأجمل مني، وهي طبيبة جيدة':",
        correct: "Chị tôi rất cao, đẹp hơn tôi, và chị ấy là một bác sĩ giỏi.",
        distractors: ["Chị tôi là rất cao, là đẹp hơn tôi, và chị ấy bác sĩ giỏi.", "Chị tôi rất cao lắm, nhất đẹp hơn tôi, là bác sĩ giỏi.", "Chị tôi là cao, và là giỏi bác sĩ."],
        explanationAr: "الصفة الخبرية (rất cao, đẹp hơn) تمتنع عن أخذ là، بينما الخبر الاسمي (bác sĩ) يستوجب هوية là؛ كما تأتي الصفة giỏi بعد الاسم bác sĩ.",
      },
    },
    aspectPastHabits: {
      summaryAr: "الزمن والجانب في الفيتنامية بدون تصريف الفعل نهائياً: علامات الموضع قبل الفعل (**đã** ماضٍ/منجز، **đang** مستمر الآن، **sẽ** مستقبل، **vừa mới** للتوّ، **từng** سبق أن، **hay/thường** للعادة الماضية مع `trước đây`)!",
      formulas: [
        { labelAr: "أدوات الجانب الخالصة قبل الفعل (ثابتة لا تتغير)", pattern: "đang đọc (يقرأ الآن) · đã đọc rồi (قرأ بالفعل — đă قد تعطي تأكيد تمام حتى للمستقبل المقرر!) · sẽ đi (سيذهب) · sắp mưa (على وشك أن تمطر!)" },
        { labelAr: "التفريق بين التوقيت العادي والماضي الاعتيادي المتكرر", pattern: "Trước đây tôi thường / hay đi bộ mỗi sáng (سابقاً كنت معتاداً على المشي كل صباح — thường / hay للعادة دون đã!)." },
        { labelAr: "السلب الماضي والحاضر والمستقبل بـ không مقابل chưa!", pattern: "Hôm qua tôi không đi (أمس لم أذهب) vs Tôi chưa đi lần nào (لم أذهب ولا مرة حتى الآن — chưa لنفي التجربة والتوقّع!)." },
      ],
      examples: [
        { target: "Hồi còn nhỏ, mỗi buổi chiều tôi thường thả diều ngoài cánh đồng.", phonetic: "/hoj kɔn ɲɔ ... tʰɯəŋm tʰaː/", ar: "حين كنت صغيراً، كنت معتاداً كل عصر (thường!) على إطلاق الطائرة الورقية في الحقل." },
        { target: "Bây giờ trời đang mưa rất to, nên chúng ta sẽ ở nhà.", phonetic: "/daːŋm mɯə ... ʃɛ/", ar: "الآن السماء تمطر بغزارة (đang mưa)، لذلك سنبقى (sẽ ở) في البيت." },
        { target: "Tôi vừa mới nhận được tin nhắn của anh xong.", phonetic: "/vɯə mʌj ɲʌŋʔ/", ar: "لقد استلمتُ للتوّ (vừa mới + xong للتمام الفوري!) رسالتك." },
      ],
      wrong: {
        wrong: "Hôm qua tôi chưa ăn sáng (للسرد البسيط لأمس 'لم أفطر' الصحيح هو không ăn أو không؛ أما chưa فتعني لم أفطر بعدُ حتى الآن!). / Tôi sẽ đang làm (جمع مستقبل مع مستمر دون سياق زمني واضح كـ ngày mai lúc 8 giờ!).",
        right: "Hôm qua tôi không ăn sáng. / Sáng nay tôi vẫn chưa ăn sáng.",
        whyAr: "تُستعمل không لنفي وقوع الحدث ببساطة في الماضي أو الحاضر، بينما تعني chưa 'ليس بعدُ حتى هذه اللحظة'؛ ويُعبَّر عن العادة بـ thường أو hay لا بـ đã وحدها.",
      },
      quiz: {
        promptAr: "اختر الجملة الفيتنامية السليمة لكل من: 1) الطفلة نائمة الآن، 2) لم أزر فيتنام بعدُ (لم يسبق لي)، 3) في الماضي كنتُ أشرب الشاي يومياً:",
        correct: "1) Em bé đang ngủ · 2) Tôi chưa đến Việt Nam · 3) Trước đây tôi hay uống trà",
        distractors: ["1) Em bé đã ngủ đang · 2) Tôi không đến Việt Nam rồi · 3) Tôi sẽ hay uống trà", "1) Em bé sẽ ngủ · 2) Tôi đang chưa đến · 3) Trước đây tôi đang uống trà", "1) Em bé là ngủ · 2) Tôi chưa không đến · 3) Tôi vừa mới uống trà mỗi ngày"],
        explanationAr: "الاستمرار الآني يأخذ đang، ونفي الخبرة حتى اللحظة يأخذ chưa، والعادة المتكررة في الماضي تأخذ thường/hay مع مؤشر زمني ماضٍ (trước đây).",
      },
    },
    quantifiersAgreement: {
      summaryAr: "إمبراطورية **المصنفات الفيتنامية (Loại từ / Classifiers)** الإلزامية بين العدد (أو اسم الإشارة `này/đó`) والاسم (**cái, con, chiếc, quyển/cuốn, bức, quả, người, ngôi**)، وأدوات الجمع (**những** و **các**)!",
      formulas: [
        { labelAr: "الترتيب الفولاذي: [العدد / هذا] + [المصنف النوعي] + [الاسم]! (بلا تغيير للاسم!)", pattern: "hai con mèo (قطتان: con للحيوان والكيانات المتحركة!) · ba cuốn sách (ثلاثة كتب: cuốn/quyển للكتب!) · bốn chiếc xe (أربع سيارات: chiếc للمركبات والمفردات المزدوجة!) · cái bàn này (هذه الطاولة!)." },
        { labelAr: "حالة الكائنات والأشياء غير المحتاجة لمصنف أو حصولها على مصنف عام (cái)", pattern: "الكلمات المنسوبة للزمن والوحدة المجردة تأخذ نفسها: hai ngày (يومان) · ba năm (ثلاث سنوات) · năm lần (خمس مرات — لا تضع cái قبل ngày أو năm!)." },
        { labelAr: "الفرق اللطيف بين các (جميع / كل المحدد) و những (بعض/مجموعة جزئية من...)", pattern: "các bạn (أنتم جميعاً يا أصدقاء) vs những cuốn sách này (هذه الكتب — مجموعة محددة!) · vài / một vài (بعض قليل) · nhiều (كثير!)." },
      ],
      examples: [
        { target: "Trên bàn có ba quyển sách tiếng Việt và hai cây bút mới.", phonetic: "/baː kwjəŋ ʃaɪk ... haɪ kʌj but/", ar: "على الطاولة ثلاثة كتب فيتنامية (quyển للكتب!) وقلمان جديدان (cây للأشياء العصوية والأشجار!)." },
        { target: "Nhà tôi nuôi hai con chó và trồng bốn cây xoài lớn.", phonetic: "/haɪ kɔn tʃɔ ... boŋ kʌj/", ar: "يربي بيتنا كلبين (con للحيوان!) ويزرع أربع أشجار مانجو كبيرة (cây للنبات!)." },
        { target: "Tôi đã sống ở đây ba năm và quen biết rất nhiều người bạn tốt.", phonetic: "/baː nam ... njəu ŋɯəj baːn/", ar: "عشتُ هنا ثلاث سنوات (năm زمن بلا مصنف!) وتعرفت إلى أصدقاء طيبين كثر (người للبشر!)." },
      ],
      wrong: {
        wrong: "hai sách / ba cái năm / hai cái chó (إسقاط المصنف قبل الاسم العام كالكتب، أو إدخال مصنف قبل وحدات الزمن كـ năm، أو إعطاء cái للحيوان!).",
        right: "hai cuốn sách · ba năm · hai con chó.",
        whyAr: "توجب الفيتنامية وضع المصنف الملائم بين العدد والاسم العيني (cuốn للكتب، con للحيوانات والأنهار والسكاكين، cây للأقلام والأشجار)، وتمنعه تماماً قبل الوحدات الزمنية والمجردة (ngày, tháng, năm, giờ).",
      },
      quiz: {
        promptAr: "اختر المصنفات الفيتنامية السليمة لـ: 1) صورتان/رسالتان (ảnh / thư ← bức)، 2) أربع سمكات (cá ← con)، 3) سنتان (năm ← بلا مصنف):",
        correct: "hai bức ảnh · bốn con cá · hai năm",
        distractors: ["hai cái ảnh · bốn chiếc cá · hai cái năm", "hai cuốn ảnh · bốn quả cá · hai con năm", "hai quả ảnh · bốn cái cá · hai năm"],
        explanationAr: "تأخذ الصور والرسائل واللوحات bức، وتأخذ الكائنات الحية (السمك) con، بينما لا تأخذ وحدات الزمن (năm, ngày, giờ) أي مصنف.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "تلازم الأفعال في الفيتنامية وتخصيصها عبر **المكملات الاتجاهية (Động từ chỉ hướng: ra, vào, lên, xuống, lại, đi, về)** بعد الفعل الرئيسي (مثل `mang vào`, `nhìn lên`, `mua về`)، وأفعال المشاعر مع **với / về / cho**!",
      formulas: [
        { labelAr: "الكنز الحواري الفيتنامي: الأفعال المركبة باتجاهات (فعل + حركة المكان!)", pattern: "đi ra (يخرج) · đi vào (يدخل) · nhìn lên (ينظر لأعلى) · đặt xuống (يضع للأسفل) · mua về (يشتري ويعود به للبيت!) · viết lại (يعيد كتابة/يدون!)." },
        { labelAr: "فروق حروف الجر مع الأفعال المعنوية والذهنية", pattern: "tin vào (يثق/يؤمن بـ) · lo lắng về / cho (يقلق بشأن/على) · quan tâm đến (يهتم بـ) · quen với (يعتاد على / يعرف شخصاً!) · sợ (متعدٍ مباشر بلا حرف: sợ ma / sợ chó!)" },
        { labelAr: "صوغ الفعل المساعد 'يستطيع / يتمكن' (được في نهاية الفعل مقابل có thể قبله!)", pattern: "Tôi làm được (أستطيع عمله — نجاح!) vs Tôi có thể làm (يمكنني نظرياً عمله)." },
      ],
      examples: [
        { target: "Anh ấy mang hoa quả vào phòng rồi đặt xuống bàn một cách nhẹ nhàng.", phonetic: "/maːŋ vaːw ... dat suəŋm/", ar: "أدخل الفواكه إلى الغرفة (mang vào) ثم وضعها لأسفل (đặt xuống!) على الطاولة بلطف." },
        { target: "Tôi rất quan tâm đến văn hóa Việt và tin vào sự cố gắng của mình.", phonetic: "/kwaŋ tʌm deŋ ... tiŋ vaːw/", ar: "أنا مهتم جداً بالثقافة الفيتنامية (quan tâm đến!) وأثق (tin vào!) بجهدي الشخصي." },
        { target: "Em ấy đã quen với khí hậu nóng ẩm ở miền Nam rồi.", phonetic: "/kwɛŋ vʌj/", ar: "لقد اعتادت هي على المناخ الحار الرطب (quen với!) في الجنوب." },
      ],
      wrong: {
        wrong: "Tôi sợ với bóng tối (الفعل sợ متعدٍ مباشرة بدون với). / Anh ấy đã đi xuống đất؟ لا: أحضر شيئاً من السوق ولم يُدخل عنصر العودة؛ الصواب mua về!",
        right: "Tôi sợ bóng tối. / Mẹ đi chợ mua rau về nấu cơm.",
        whyAr: "الفعل sợ يتعدى مباشرة دون حرف جر (sợ bóng tối)، بينما تقترن أفعال العناية والاهتمام والثقة بحروفها الثابتة (quan tâm đến, tin vào, quen với) وتتلوّن الأفعال بالجهات (ra/vào/lên/xuống/về).",
      },
      quiz: {
        promptAr: "اختر التلازم الفيتنامي السليم لـ: 1) يعتاد على العمل، 2) يهتم بالتاريخ، 3) يخشى الكلاب (متعدٍ مباشر):",
        correct: "quen với công việc · quan tâm đến lịch sử · sợ chó",
        distractors: ["quen đến công việc · quan tâm vào lịch sử · sợ với chó", "quen vào công việc · quan tâm với lịch sử · sợ từ chó", "quen trên công việc · quan tâm cho lịch sử · sợ về chó"],
        explanationAr: "تلازم quen حرف với، وتلازم quan tâm حرف đến، ويتعدى sợ مباشرة للمفعول دون حرف جر.",
      },
    },
    adverbialClauses: {
      summaryAr: "هندسة الروابط المزدوجة في الفيتنامية (**Cặp quan hệ từ**): تلازم **Vì... nên... (لأن... لذلك)** و **Tuy... nhưng... (رغم أن... لكن)** و **Không những... mà còn...** و **Để (لكي)**!",
      formulas: [
        { labelAr: "القاعدة الزوجية الشهيرة (على عكس الإنجليزية والإندونيسية: التلازم الزوجي هنا محبّذ ومطلوب فصيحاً!!)", pattern: "Vì trời mưa to nên chúng tôi ở nhà (بما أن المطر غزير، لذا بقينا!) · Tuy nhà xa nhưng anh ấy vẫn đi làm đúng giờ (رغم بُعد البيت، إلا أنه لا يزال يصل في الموعد!)." },
        { labelAr: "التمييز الفاصل في السببية: Vì (لسبب طبيعي/عادي) مقابل Nhờ (بفضل سبب إيجابي!) مقابل Tại / Do (بسبب خطأ/مصيبة!)", pattern: "Nhờ thầy giáo giúp đỡ nên em đã tiến bộ (بفضل الأستاذ!) vs Tại trời mưa nên bị ướt (بسبب المطر المزعج!)" },
        { labelAr: "الغاية مع Để (لكي/لأجل) قبل اسم أو جملة كاملة", pattern: "Tôi học tiếng Việt để giao tiếp với bạn bè (أدرس الفيتنامية لكي أتواصل مع الأصدقاء)." },
      ],
      examples: [
        { target: "Tuy công việc rất bận rộn, nhưng anh ấy vẫn dành thời gian đọc sách.", phonetic: "/twi ... ɲɯŋm ... vʌŋ/", ar: "رغم أن العمل مزدحم جداً (Tuy)، إلا أنه لا يزال (nhưng ... vẫn) يخصص وقتاً للقراءة." },
        { target: "Nhờ bạn bè động viên, tôi đã tự tin hơn và hoàn thành tốt kỳ thi.", phonetic: "/ɲʌː baːn bɛ dɔŋm vjəŋ/", ar: "بفضل تشجيع الأصدقاء (Nhờ للسبب الإيجابي المحمود!)، صرتُ أكثر ثقة وأتممتُ الامتحان جيداً." },
        { target: "Chúng ta cần chuẩn bị kỹ càng để không gặp trở ngại nào.", phonetic: "/de koŋm gap/", ar: "نحتاج إلى الاستعداد جيداً لكي (để) لا نواجه أي عقبة." },
      ],
      wrong: {
        wrong: "Tại mẹ nấu ăn ngon nên tôi vui (استخدام tại اللومي لنتيجة سعيدة! الصواب nhờ = بفضل!). / Mặc dù... nên... (خلط زوج الاستدراك مع زوج السبب!).",
        right: "Nhờ mẹ nấu ăn ngon nên tôi rất vui. / Mặc dù (tuy) trời mưa nhưng tôi vẫn đi.",
        whyAr: "تلتزم الفصحى الفيتنامية أزواجاً متناظرة (vì/nhờ/tại... nên؛ tuy/mặc dù... nhưng)، وتفصل دلالياً بين nhờ (بفضل الخير) و tại (بذنب/سبب سيء).",
      },
      quiz: {
        promptAr: "اختر الجملة الفيتنامية الفصيحة التي توظف الزوج الرابط والسببية الإيجابية بدقة: 'بفضل التمرين اليومي، تحسّنت لغتي الفيتنامية كثيراً':",
        correct: "Nhờ luyện tập hằng ngày nên tiếng Việt của tôi đã tiến bộ rất nhiều.",
        distractors: ["Tại luyện tập hằng ngày nhưng tiếng Việt tiến bộ.", "Tuy luyện tập hằng ngày nên tiếng Việt đã tiến bộ.", "Vì để luyện tập hằng ngày nhưng tiếng Việt tiến bộ."],
        explanationAr: "للسبب الإيجابي نستخدم Nhờ... nên، أما tại فللسبب السلبي الملوم، و tuy... nhưng للاستدراك.",
      },
    },
    wishesConditionals: {
      summaryAr: "صيغة الشرط والتمني الفيتنامية عبر **Nếu... thì...** (إذا/لو... فـ)، و **Giá mà / Ước gì** للندم والشرط المستحيل، و **Miễn là** (بشرط أن) و **Nếu không** (وإلا)!",
      formulas: [
        { labelAr: "الزوج الشرطي السهل: Nếu (إذا/لو) ... thì (فإنّ/لَـ) + الجواب", pattern: "Nếu ngày mai trời nắng thì chúng ta sẽ đi biển (إن كانت الشمس مشرقة غداً فسنذهب للشاطئ — تأتي thì بين الجملتين!)." },
        { labelAr: "الشرط الخيالي والندم الماضي بـ Giá mà / Phải chi ... thì đã", pattern: "Giá mà hôm qua tôi nghe lời bạn thì đã không bị lạc đường (لو كنتُ أصغيتُ لك أمس لما تهتُ في الطريق — لاحظ قيمة Giá mà + thì đã!)" },
        { labelAr: "التمني العميق بـ Ước gì (أتمنى لو)", pattern: "Ước gì bây giờ tôi có thể nói tiếng Việt trôi chảy! (يا ليتني أستطيع الآن التحدث بالفيتنامية بطلاقة!)" },
      ],
      examples: [
        { target: "Nếu bạn không đi ngay bây giờ thì sẽ bị trễ chuyến tàu cuối cùng.", phonetic: "/nɛu ... tʰi ʃɛ/", ar: "إذا لم تنطلق الآن حالاً، فستتأخر (thì sẽ) عن آخر قطار." },
        { target: "Giá mà lúc đó anh gọi điện báo trước thì tôi đã chuẩn bị sẵn rồi.", phonetic: "/zaː maː ... tʰi daː/", ar: "لو كنتَ اتصلت وأبلغتني مسبقاً حينها (Giá mà)، لكنتُ قد جهزتُ كل شيء (thì đã ... rồi!)." },
        { target: "Tôi sẵn sàng giúp đỡ bạn, miễn là bạn nói rõ sự thật.", phonetic: "/mjəŋ laː/", ar: "أنا مستعد لمساعدتك، بشرط أن (miễn là) تقول الحقيقة بوضوح." },
      ],
      wrong: {
        wrong: "Ước gì ngày mai trời mưa sẽ tốt? لا: التمني الواقعي للغير يأخذ Chúc، أما المخالف أو الحالم فـ Ước gì / Giá mà! وكذا نسيان thì في الشرط غير الواقع مما يُضعف الجواب.",
        right: "Chúc bạn có một chuyến đi vui vẻ! / Giá mà tôi có nhiều thời gian hơn thì tốt biết mấy.",
        whyAr: "يُخصص الدعاء والمباركة لـ Chúc (كـ Chúc mừng năm mới)، بينما يعبر Giá mà / Ước gì عن التمني الحالم والشرط المستحيل الذي تسبقه thì غالباً.",
      },
      quiz: {
        promptAr: "اختر الجملة الفيتنامية السليمة للتعبير عن الندم على الماضي 'لو لم أترك المظلة في البيت، لما ابتللتُ في المطر':",
        correct: "Giá mà tôi không quên ô ở nhà thì đã không bị ướt mưa rồi.",
        distractors: ["Chúc tôi không quên ô ở nhà thì sẽ ướt mưa.", "Miễn là tôi quên ô ở nhà nhưng đã bị ướt mưa.", "Vì tôi không quên ô nên bị ướt mưa."],
        explanationAr: "أسلوب الندم والشرط المخالف للماضي يُبنى بأداة التمني الشرطية Giá mà متبوعةً بـ thì đã في الجواب.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "الكنز التعبيري للمبني للمجهول الفيتنامي الثنائي: التمييز الحتمي بين **được (مجهول مفرح/محمود: يُمدح/يُمنح!)** و **bị (مجهول مؤلم/سلبي: يُعاقب/يُسرق/يتأخر!)**، وأداة التركيز **chính** و **thì** و **mà**!",
      formulas: [
        { labelAr: "القاعدة الأخلاقية للمبني للمجهول الفيتنامي: được (إيجابي) مقابل bị (سلبي)!!", pattern: "Tôi được thầy khen (امتُدحتُ من المعلم — أمر سار ← được!) · Nó được tặng quà (أُهديت هدية ← được!) vs Tôi bị ốm / bị mất ví / bị mắng (مرضتُ / ضاعت محفظتي / وُبّختُ — أمر سيء ← bị!!)." },
        { labelAr: "إبراز الفاعل والموضوع بالجملة المتقدمة (Đề - Thuyết) مع thì!", pattern: "Cơm thì tôi ăn rồi, còn phở thì chưa (أما الأرز فقد أكلتُه، وأما الفو فلم آكلها بعد — thì تفصل الموضوع المبرز!)." },
        { labelAr: "حرف التخصيص chính (بعينه / بالذات) + là", pattern: "Chính anh ấy là người đã giúp tôi (هو بالذات الشخص الذي ساعدني!)." },
      ],
      examples: [
        { target: "Nhờ làm việc chăm chỉ, cô ấy đã được giám đốc khen thưởng trước toàn công ty.", phonetic: "/dɯʌk xɛŋ tʰɯʌŋm/", ar: "بفضل عملها الدؤوب، تمت مكافأتها (مجهول إيجابي محمود ← được!) من المدير أمام الشركة كلها." },
        { target: "Hôm qua tôi bị kẹt xe gần một tiếng nên bị trễ buổi họp.", phonetic: "/biʔ kɛt sɛ ... biʔ tʃɛ/", ar: "أمس عَلقْتُ في الازدحام (مجهول سلبي ← bị kẹt xe!) لساعة تقريباً فتأخرتُ عن الاجتماع (bị trễ)." },
        { target: "Chính cuốn từ điển này là công cụ hữu ích nhất đối với sinh viên.", phonetic: "/tʃiɲ kwəŋ tɯ djəŋ/", ar: "هذا القاموس بالذات (Chính ... là) هو الأداة الأكثر فائدة للطلاب." },
      ],
      wrong: {
        wrong: "Tôi bị thầy giáo khen rất nhiều (استعمال bị مع المديح السعيد!). / Tôi được mất điện thoại hôm qua (استعمال được مع خسارة الهاتف!).",
        right: "Tôi được thầy giáo khen rất nhiều. / Hôm qua tôi bị mất điện thoại.",
        whyAr: "يمثل الاختيار بين được (للمنفعة والسعادة والفرصة) و bị (للضرر والمرض والمشكلة) سمة جوهرية راسخة في نحو الفيتنامية ولا يجوز عكسهما.",
      },
      quiz: {
        promptAr: "اختر التمييز الفيتنامي الصحيح للمبني للمجهول لـ: 1) فزتُ بمنحة دراسية (tặng học bổng - أمر سعيد)، 2) تعرّض منزلي للبلل بالمطر (ướt mưa - أمر سلبي):",
        correct: "1) được tặng học bổng · 2) bị ướt mưa",
        distractors: ["1) bị tặng học bổng · 2) được ướt mưa", "1) do tặng học bổng · 2) là ướt mưa", "1) được mất học bổng · 2) bị khen mưa"],
        explanationAr: "تأخذ النتائج الإيجابية والمنح والتكريم أداة المجهول được، بينما تأخذ الخسائر والإزعاج والمكروهات أداة bị.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "الآليات الصرفية للفيتنامية التحليلية: صناعة الأسماء المجردة بـ **sự / nỗi / niềm / tính / việc**، واللواحق الصينية-الفيتنامية (Hán-Việt: **-học, -gia, -viên, -hóa, bất-, vô-, phi-**)، وسحر **Từ láy (التكرار الصوتي الشاعري)**!",
      formulas: [
        { labelAr: "تحويل الأفعال والصفات إلى أسماء مجردة (Danh từ hóa)!", pattern: "sự + فعل/صفة مادية أو عامة (sự giúp đỡ = المساعدة، sự phát triển = التطور) · nỗi (للمشاعر الحزينة: nỗi buồn = الحزن، nỗi nhớ = الشوق!) · niềm (للمشاعر المشرقة: niềm vui = الفرح، niềm tin = الثقة!) · tính (للخصائص: tính kiên nhẫn = الصبر!)" },
        { labelAr: "سوابق ولواحق الجذور Hán-Việt الأكاديمية (تطابق الكانجي الصيني-الفيتنامي!)", pattern: "vô- (بلا: vô cùng لا نهائي، vô nghĩa عديم المعنى) · bất- (غير: bất hợp pháp غير قانوني، bất ngờ مفاجئ) · -viên (عضو/موظف: nhân viên, sinh viên) · -hóa (-ize تحويل: hiện đại hóa = تحديث!)." },
        { labelAr: "تلطيف أو تشديد الصفة عبر Từ láy (التكرار المعنوي!)", pattern: "الصفات ذات نغمتين للتلطيف ('قليلاً'): đo đỏ (محمّر قليلاً ← đỏ)، nho nhỏ (صغير ولطيف ← nhỏ)، man mát (منعش قليلاً ← mát)!" },
      ],
      examples: [
        { target: "Niềm vui của gia đình là động lực lớn mang lại sự thành công cho tôi.", phonetic: "/njəm vuj ... ʃɯʔ tʰaɪɲ koŋm/", ar: "فرحة العائلة (niềm للصفة/الشعور الإيجابي!) هي الدافع الكبير الذي يجلب النجاح (sự thành công) لي." },
        { target: "Buổi sáng hôm nay gió thổi man mát, trông bầu trời xanh xanh thật yên bình.", phonetic: "/maːn maːt/", ar: "تهب الريح اليوم لطيفة منعشة قليلاً (التكرار من mát → man mát بتخفيف الصفة!)، وتبدو السماء مزرقّة هادئة حقاً." },
        { target: "Hiện đại hóa nông nghiệp là mục tiêu trọng tâm trong sách lược mới.", phonetic: "/hjəŋʔ daɪʔ hwaː/", ar: "تحديث الزراعة (hiện đại + hóa لاحقة السببية الأكاديمية!) هو هدف محوري." },
      ],
      wrong: {
        wrong: "niềm buồn (للحزن نستخدم nỗi buồn لا niềm!). / sự vui (الأفصح للمشاعر البهيجة niềm vui، والصفة المعنوية tính أو đức tính).",
        right: "nỗi buồn (حزن) · niềm vui (فرح) · sự chuẩn bị (تحضير/استعداد).",
        whyAr: "توزّع الفيتنامية مصنّفات التجريد بدقة عاطفية وعقلية: nỗi للألم والشوق والخوف، niềm للفرح والإيمان والأمل، و sự للأحداث والمفاهيم المحايدة.",
      },
      quiz: {
        promptAr: "اختر التركيب الفيتنامي الدقيق للمفاهيم التالية: 1) الشوق/الحزن، 2) الأمل/الفرح (hy vọng)، 3) محمرّ قليلاً (تلطيف من đỏ):",
        correct: "nỗi nhớ / nỗi buồn · niềm hy vọng · đo đỏ",
        distractors: ["niềm buồn · nỗi hy vọng · đỏ đỏ جداً", "tính buồn · việc hy vọng · đo đỏ hẳn", "việc nhớ · sự hy vọng · đỏ nhất"],
        explanationAr: "تخص nỗi المشاعر الأليمة كالحزن والشوق، وتخص niềm المشاعر المشرقة كالأمل والفرح، وتصاغ الصفة الملطفة بتكرار الجذر مع تغير صوتي/نغمي إلى النغمة الخفيفة (đỏ → đo đỏ).",
      },
    },
    punctuationMechanics: {
      summaryAr: "إملاء الفيتنامية المعياري (**Chính tả tiếng Việt**): قواعد **الحروف الثلاثية المقترنة بالصائت (`c/k/q`، `g/gh`، `ng/ngh`)**، وقانون **موضع علامة النبرة (Quy tắc đặt dấu thanh)** في المزدوجات الصوتية (القديم `hòa` مقابل الحديث `hoà`)، والفصل التام للمقاطع مع شرطات أسماء العلم!",
      formulas: [
        { labelAr: "القاعدة الإملائية الفولاذية للأحرف (k / gh / ngh) — تُكتب حصراً قبل (e, ê, i, y)!!", pattern: "أمام (e, ê, i, y): تُكتب دائماً k, gh, ngh! مثال: kể (يحكي), kết, ghi (يسجل), ghé, nghĩ (يفكر), nghe (يسمع) | أمام باقي الصوائت (a, o, ô, ơ, u, ư): تُكتب دائماً c, g, ng! مثال: cá, gỗ, ngủ (ممنوع كلياً *ci, *ge, *ngi!)." },
        { labelAr: "قانون وضع علامة النبرة (Dấu thanh) على المزدوجات الصوتية", pattern: "1) إذا وُجد حرف بحلية/قبعة (ă, â, ê, ô, ơ, ư): تقع النبرة فوقه فوراً! (tiếng, muốn, trường, bữa). 2) إذا خلا من الحلية في آخر كلمة بـ oa/oe/uy: المدرسة الحديثة تضعه على الثاني (hoà, khoẻ, thuỷ) والقديمة على الأول (hòa, khỏe, thủy)، بينما في البقية مثل mái, báo يقع على الأول لأن الآخر شبه صامت!" },
        { labelAr: "قواعد الحروف الكبيرة في الفيتنامية والفصل المقطعي", pattern: "أسماء المدن والأشخاص تُكبَّر كل مقاطعها منفصلة (Hà Nội, Hồ Chí Minh، لا تربط بشرطة!) بينما تُربط الكلمات الأجنبية المقتبسة بالشرطة أحياناً (a-xít / cà phê منفصلتان!)." },
      ],
      examples: [
        { target: "Khi nghe người khác kể chuyện, hãy ghi chép cẩn thận và suy nghĩ kỹ.", phonetic: "/xi ŋɛ ... ke tʃwjəŋʔ ... ɡi ... ŋi/", ar: "عند الاستماع (ngh- قبل e!) لشخص يروي قصة (k- قبل ê!)، سجل (gh- قبل i!) بعناية وفكر (ngh- قبل i!) مليّاً." },
        { target: "Cô giáo tiếng Việt luôn cố gắng giải thích bài học thật dễ hiểu.", phonetic: "/tjəŋm vjət/", ar: "معلمة اللغة الفيتنامية تحرص دائماً على شرح الدرس بسهولة (النبرة فوق ê في tiếng و Việt لأنها حرف بقبعة!)." },
        { target: "Chúc anh chị sức khỏe dồi dào và gia đình luôn hòa thuận.", phonetic: "/ʃɯk xwɛ ... hwaː tʰwʌŋʔ/", ar: "أتمنى لكما صحة وفيرة (khỏe) وأن تنعم العائلة دائماً بالوئام (hòa/hoà)." },
      ],
      wrong: {
        wrong: "ngi ngờ / gi chép / cể chuyện / tíêng Việt (مخالفة قانون e-ê-i مع k/gh/ngh ووضع النبرة على i بدل ê في tiếng!).",
        right: "nghi ngờ · ghi chép · kể chuyện · tiếng Việt.",
        whyAr: "قبل الحروف الأمامية (e, ê, i) تُفرض الكتابة بـ ngh و gh و k ولا يجوز استخدام ng/g/c؛ كما تستقر علامة النبرة دائماً على الحرف ذي القبعة/الحلية مثل ê في tiếng.",
      },
      quiz: {
        promptAr: "اختر الجملة الفيتنامية الخالية تماماً من أي خطأ في قواعد (c/k، g/gh، ng/ngh) وموضع النبرات:",
        correct: "Khi nghỉ ngơi ở nhà, tôi thích nghe nhạc và ghi lại cảm nghĩ của mình.",
        distractors: ["Chi ngỉ ngơi ở nhà, tôi thích nge nhạc và gi lại cảm ngĩ của mình.", "Khi ngỉ ngơi ở nhà, tôi thích nghe nhạc và ghi lại cảm nghĩ của mình.", "Khi nghỉ nghơi ở nhà, tôi thích nghe nhạc và ghi lại cảm nghĩ của mình."],
        explanationAr: "تأخذ nghỉ و nghe و nghĩ التركيب ngh قبل i/e، بينما تأخذ ngơi حرف ng قبل ơ؛ وتأخذ ghi التركيب gh قبل i؛ وتُكتب Khi بـ k قبل i.",
      },
    },
  },
  {
    lang: "th",
    nameAr: "التايلاندية",
    pronounMatrix: {
      summaryAr: "الضمائر التايلاندية الحساسة للجنس والأدب والسنّ (**ผม** للرجل، **ดิฉัน/ฉัน** للمرأة، **คุณ** للمخاطَب المهذب، **เรา** للجمع والمفرد الودود، **เขา/เธอ/ท่าน/มัน**)، والتزيين المهذب في نهاية الجملة (**ครับ / ค่ะ / คะ** — التمييز الحتمي بين ค่ะ للخبر و คะ للسؤال!!)!",
      formulas: [
        { labelAr: "أخطر فارق نطقي وإملائي للمبتدئ والمتقدّم: ค่ะ (خبر) مقابل คะ (سؤال ونداء)!!", pattern: "للرجل دائماً: ครับ (khráp) في الخبر والسؤال! | للمرأة: في الجملة الخبرية أو الجواب (นغمة هابطة): ค่ะ (khâ: สวัสดีค่ะ, ใช่ค่ะ) vs في السؤال أو النداء أو التلطيف (نغمة عالية!!): คะ (khá: เป็นอย่างไรบ้างคะ?, ขอโทษนะคะ)!" },
        { labelAr: "ضمائر المتكلم والمخاطب حسب الجنس والعلاقة", pattern: "ผม (أنا — للمذكر مهذباً) · ดิฉัน (أنا — للمؤنث رسمياً، أو ฉัน الشائعة في الغناء والود) · คุณ (أنت مهذباً) · เรา (نحن، وأيضاً 'أنا' بين الأصدقاء والشباب!)" },
        { labelAr: "توزيع ضمائر الغائب (เขา، เธอ، ท่าน، มัน)", pattern: "เขา (هو/هي/هم للأشخاص عام!) · เธอ (هي بحميمية ولطف) · ท่าน (حضرته/سيادته للموقّر!) · มัน (هو/هي للجماد والحيوان — لا تقلها للإنسان احتراماً!)" },
      ],
      examples: [
        { target: "สวัสดีค่ะ ดิฉันชื่อมาลีค่ะ ไม่ทราบว่าคุณชื่ออะไรคะ?", phonetic: "/sà-wàt-diː khâ ... à-rai khá/", ar: "مرحباً (خبر ← ค่ะ!)، اسمي مالي (خبر ← ค่ะ!)، لا أعرف ما اسم حضرتكم (سؤال ← คะ!!)؟" },
        { target: "ผมขอแนะนำอาจารย์สมชาย ท่านเป็นคนใจดีมากครับ", phonetic: "/phǒm ... thân/", ar: "أودّ أنا (ذكر: ผม) أن أقدّم الأستاذ سومتشاي، حضرتُه (ท่าน للاحترام!) شخص طيب جداً (ครับ!)." },
        { target: "เรากำลังจะไปทานข้าวเที่ยงด้วยกัน เธอจะไปด้วยไหม?", phonetic: "/raw ... thəː/", ar: "نحن (เรา) على وشك تناول الغداء معاً، هل ستذهبين/ستذهب (เธอ) معنا؟" },
      ],
      wrong: {
        wrong: "คุณสบายดีไหมค่ะ? (وضع ค่ะ الهابطة في السؤال بدل คะ العالية!). / มันเป็นครูของผม (إشارة لأستاذ بـ มัน غير العاقل!).",
        right: "คุณสบายดีไหมคะ? / ท่านเป็นอาจารย์ของผมครับ.",
        whyAr: "تُلزم قواعد التايلاندية أن تنتهي الجملة الخبرية المؤنثة بـ ค่ะ، أما السؤال والنداء المؤنث فيأخذان คะ؛ ويُحظر وصف الإنسان المحترم بـ มัน (المخصصة للحيوان والجماد) بل بـ ท่าน أو เขา.",
      },
      quiz: {
        promptAr: "سيدة تايلاندية تسأل بائعاً وتجيبه: 'هل لديكم هذا الكتاب؟ — نعم، شكراً جزيلاً.' اختر تذييل الأدب الصحيح في الجملتين:",
        correct: "มีหนังสือเล่มนี้ไหมคะ? — ขอบคุณมากค่ะ",
        distractors: ["มีหนังสือเล่มนี้ไหมค่ะ? — ขอบคุณมากคะ", "มีหนังสือเล่มนี้ไหมค่ะ? — ขอบคุณมากค่ะ", "มีหนังสือเล่มนี้ไหมคะ? — ขอบคุณมากครับ"],
        explanationAr: "السؤال عند المتكلمة الأنثى يُختم بـ คะ (นغمة عالية)، بينما الإجابة الخبرية والشكر تُختم بـ ค่ะ (นغمة هابطة).",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام التايلاندي الخالي من علامة الاستفهام (?) في الكتابة التقليدية! تكوين السؤال التصديقي بوضع **ไหม (mǎi)** أو **หรือยัง (أمْ بعدُ؟)** أو **ใช่ไหม (أليس كذلك؟)** في الآخر، وأدوات الاستفهام (**ใคร, อะไร, ที่ไหน, เมื่อไหร่, ทำไม, อย่างไร**).",
      formulas: [
        { labelAr: "قاعدة التثبيت: الجملة التايلاندية بلا علامة '?' (الأدوات وحدها تشير للسؤال!)", pattern: "คุณพูดภาษาไทยได้ไหม (هل تستطيع التحدث بالتايلاندية؟ — ไหม تعني هل، ولا نضع '?' إلا أحياناً في الشات والمدارس!)" },
        { labelAr: "التمييز الفعلي الجوهري: ไหม (هل عادةً/إمكاناً؟) مقابل หรือยัง (هل تم بالفعل حتى الآن؟)!", pattern: "คุณกินข้าวไหม (هل تأكل الأرز — كعرض/عادة) vs คุณกินข้าวหรือยัง (هل تناولت الطعام بعدُ؟ الجواب: กินแล้ว = أكلت، أو ยัง = ليس بعدُ!)" },
        { labelAr: "بقاء أدوات الاستفهام في موقع المفعول أو الظرف (عدا ทำไม لماذا!)", pattern: "คุณมาจากที่ไหน (من أين أنت قادم؟ — ที่ไหน في الموضع!) · นี่คืออะไร (ما هذا؟) · ทำไมคุณมาสาย (تأتي ทำไม عادة في الأول أو الآخر!)" },
      ],
      examples: [
        { target: "คุณอ่านหนังสือเล่มนั้นจบหรือยังคะ หรือว่ากำลังอ่านอยู่", phonetic: "/àan ... dʒòp rʉ̌ː jaŋ khá/", ar: "هل انتهيتَ من قراءة ذلك الكتاب بعدُ (หรือยัง!)، أم ما زلتَ تقرؤه؟" },
        { target: "วันนี้วันศุกร์ ใช่ไหมครับ คุณจะไปเที่ยวที่ไหนในวันหยุด", phonetic: "/tʃhâi mǎi khráp ... thîː-nǎi/", ar: "اليوم الجمعة، أليس كذلك (ใช่ไหม)؟ أين ستذهب في العطلة (ที่ไหน بعد الفعل!)؟" },
        { target: "ใครเป็นคนส่งจดหมายฉบับนี้มาให้คุณครับ", phonetic: "/khrai pen khon/", ar: "مَن الشخص الذي (ใคร في موضع الفاعل!) أرسل إليك هذه الرسالة؟" },
      ],
      wrong: {
        wrong: "ไหมคุณชอบกาแฟ? (تصدير ไหม في أول الجملة!) / เมื่อวานคุณไปไหนหรือยัง? (اختلاط الأمس المحدد مع أو-يانغ؛ الأصح: เมื่อวานคุณไปไหนมา).",
        right: "คุณชอบกาแฟไหม / คุณกินข้าวหรือยัง",
        whyAr: "تقع جزيئات الاستفهام (ไหม, หรือยัง, ใช่ไหม) في نهاية الجملة قبل particle الأدب (ครับ/คะ)؛ وتستوضح หรือยัง عن تحقق الفعل حتى لحظة الكلام.",
      },
      quiz: {
        promptAr: "اختر السؤال التايلاندي السليم للسؤال 'هل وصلَ القطارُ (รถไฟมาถึง) بعدُ؟' والإجابة المنفية 'ليس بعدُ':",
        correct: "รถไฟมาถึงหรือยังครับ — ยังครับ (หรือ ยังไม่มาครับ)",
        distractors: ["หรือยังรถไฟมาถึงครับ — ไม่ครับ", "รถไฟมาถึงไหมหรือยังครับ — ยังแล้วครับ", "อะไรรถไฟมาถึงครับ — ไม่แล้วครับ"],
        explanationAr: "السؤال عن تحقق الحدث حتى اللحظة يستخدم หรือยัง في ختام الجملة، وتُنفي الإجابة بكلمة ยัง (ليس بعد) أو ยังไม่+فعل.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "خريطة حروف الجر المكانية والزمنية في التايلاندية (**ที่ في/عند، ใน في داخل، บน على، ใต้ تحت، จาก من، ถึง حتى، กับ مع، ให้ لـ**)، والتركيب الوصفي السلس **อยู่ที่ / ข้างบน / ข้างใน**!",
      formulas: [
        { labelAr: "حروف الموضع والتمييز بين ที่ (موقع عام/نقطة) و ใน (داخل حيّز مغلق)", pattern: "อยู่ที่บ้าน / อยู่ที่สถานี (موجود في البيت/في المحطة — نقطي عام: ที่!) vs อยู่ในห้อง / อยู่ในกระเป๋า (داخل الغرفة/الحقيبة — في جوف محصور: ใน!)" },
        { labelAr: "الترتيب المكاني بالوحدات المركبة (อยู่ + فوق/تحت/أمام/خلف + الاسم مباشرة!)", pattern: "วางอยู่บนโต๊ะ (موضوع على الطاولة) · อยู่ข้างหน้าธนาคาร (أمام البنك) · อยู่ข้างหลังโรงเรียน (خلف المدرسة — بلا حاجة لـ 'of'!)" },
        { labelAr: "ثلاثي الحركة والوسيلة والمستلم (จาก...ถึง...โดย...)", pattern: "เดินทางจากกรุงเทพฯ ถึงเชียงใหม่ โดยรถไฟ (السفر من... إلى... بواسطة القطار — โดย للمركبات/الوسائل والمنهج، กับ للمصاحبة البشرية!)" },
      ],
      examples: [
        { target: "บ้านของฉันอยู่ใกล้สถานีรถไฟฟ้า แต่ทำงานที่ตึกใหญ่ใจกลางเมือง", phonetic: "/jùː klâi ... thîː tʉ̀k/", ar: "بيتي يقع بالقرب من (อยู่ใกล้) محطة القطار، ولكني أعمل في (ที่) المبنى الكبير في قلب المدينة." },
        { target: "ลูกกุญแจวางอยู่บนโต๊ะข้างๆ โคมไฟในห้องนั่งเล่นครับ", phonetic: "/waːŋ jùː bon tó/", ar: "المفتاح موضوع على الطاولة (อยู่บนโต๊ะ) بجانب المصباح في غرفة الجلوس." },
        { target: "ผมซื้อดอกไม้ช่อนี้จากตลาดมาให้คุณแม่เนื่องในวันเกิดครับ", phonetic: "/dʒàːk tà-làːt maː hâi/", ar: "اشتريتُ هذه الباقة من السوق (จาก) لأجل أمي (มาให้!) بمناسبة عيد الميلاد." },
      ],
      wrong: {
        wrong: "ผมไปโรงเรียนกับรถบัส (خلط กับ 'مع البشر' مع โดย/ด้วย للمركبة!). / หนังสืออยู่บนของโต๊ะ (حشو كلمة ของ 'ملكية' بعد บน!).",
        right: "ผมไปโรงเรียนโดยรถบัส (หรือ นั่งรถบัสไปโรงเรียน). / หนังสืออยู่บนโต๊ะ.",
        whyAr: "يُعبّر عن وسيلة النقل بالتايلاندية بـ โดย أو باستخدام فعل الركوب (นั่ง...ไป / ขึ้น...) لا بـ กับ؛ كما تلتصق บน/ใน/ใต้ بالاسم مباشرة دون ของ.",
      },
      quiz: {
        promptAr: "اختر الترتيب التايلاندي السليم لعبارة 'أسافر من بانكوك (จาก) إلى تشيانغ ماي (ถึง) بالطائرة (โดย) مع صديقي (กับ)':",
        correct: "ผมเดินทางจากกรุงเทพฯ ถึงเชียงใหม่โดยเครื่องบินกับเพื่อนครับ",
        distractors: ["ผมเดินทางถึงกรุงเทพฯ จากเชียงใหม่กับเครื่องบินโดยเพื่อนครับ", "ผมเดินทางในกรุงเทพฯ บนเชียงใหม่ของเครื่องบินครับ", "ผมเดินทางโดยกรุงเทพฯ กับเชียงใหม่จากเครื่องบินครับ"],
        explanationAr: "تأخذ نقطة البدء จาก، والوجهة ถึง، والوسيلة โดย، والمصاحب البشري กับ.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الصفات التايلاندية بعد الاسم ومفاجأة العمل بلا فعل كينونة (لا نضع **เป็น/คือ** قبل الصفة أبداً!: `บ้านสวย` = البيتُ جميلٌ!)، والمقارنة بـ **กว่า** والتفضيل بـ **ที่สุด**، وظرف التكرير **ๆ**!",
      formulas: [
        { labelAr: "قاعدة حديدية: يُمنع وضع 'เป็น / คือ' (يكون) قبل الصفات!", pattern: "صحيح: ดอกไม้สวยมาก (الزهرة جميلة جداً — الصفة هي الخبر مباشرة!) | خطأ فادح: *ดอกไม้เป็นสวย (تصلح เป็น للأسماء والمهن فقط: เขาเป็นหมอ!)" },
        { labelAr: "سُلّم المقارنة والتفضيل الثابت (กว่า = أكثر من، ที่สุด = الأعلى!)", pattern: "รถไฟเร็วกว่าเครื่องบินไหม (أأسرع من الطائرة؟ — الصفة + กว่า!) · อร่อยที่สุดในโลก (الألذ في العالم — الصفة + ที่สุด!)" },
        { labelAr: "تشكيل الظرف بسلاسة (อย่าง + صفة، أو الصفة بعد الفعل، أو علامة التكرار ๆ!)", pattern: "พูดช้าๆ (تحدث ببطء — علامة التكرار ๆ تلطف الظرف!) · อธิบายอย่างชัดเจน (يشرح بوضوح: อย่าง + صفة!)." },
      ],
      examples: [
        { target: "อาหารร้านนี้ราคาไม่แพงเลย และอร่อยกว่าอีกร้านหนึ่งมากครับ", phonetic: "/à-rɔ̀j kwàː/", ar: "الطعام في هذا المطعم ليس غالياً على الإطلاق (رأساً بلا เป็น!)، وهو ألذ بكثير من (อร่อยกว่า) المطعم الآخر." },
        { target: "กรุณาพูดช้าๆ และอธิบายอย่างชัดเจนเพื่อให้ทุกคนเข้าใจนะครับ", phonetic: "/tʃháː tʃháː ... jàːŋ tʃhát-dʒeːn/", ar: "من فضلك تحدث ببطء (ช้าๆ) واشرح بوضوح (อย่างชัดเจน) لكي يفهم الجميع." },
        { target: "นี่คือเรื่องราวที่น่าประทับใจที่สุดเท่าที่ฉันเคยอ่านมา", phonetic: "/nâː prà-tháp-dʒai thîː-sùt/", ar: "هذه هي القصة الأكثر تأثيراً (ที่สุด) مما قرأتُه يوماً." },
      ],
      wrong: {
        wrong: "วันนี้อากาศเป็นร้อนมาก (إقحام فعل الكينونة الأسماء เป็น قبل الصفة ร้อน!). / สวยบ้านใหม่ (تقديم الصفة قبل الاسم!).",
        right: "วันนี้อากาศร้อนมาก. / บ้านใหม่สวย.",
        whyAr: "الصفات التايلاندية هي في حقيقتها أفعال وصفية (Stative Verbs) فتقع خبراً مباشرة دون เป็น؛ وعندما تكون نعتاً تقع بعد الاسم الموصوف دائماً (บ้านใหม่).",
      },
      quiz: {
        promptAr: "اختر الجملة التايلاندية السليمة لعبارة 'الطقس اليوم حار جداً وأكثر حرارة من أمس، وأختي طالبة مجتهدة':",
        correct: "วันนี้อากาศร้อนมาก ร้อนกว่าเมื่อวาน และน้องสาวฉันเป็นนักเรียนที่ขยัน",
        distractors: ["วันนี้อากาศเป็นร้อนมาก เป็นร้อนกว่าเมื่อวาน และน้องสาวฉันนักเรียนขยัน", "วันนี้ร้อนอากาศมากที่สุดกว่าเมื่อวาน และขยันนักเรียน", "วันนี้อากาศคือร้อนมาก กว่าร้อนเมื่อวาน และเป็นขยัน"],
        explanationAr: "ترد الصفات الخبرية (ร้อนมาก، ร้อนกว่า) بدون เป็น، بينما تأتي เป็น مع الخبر الاسمي (นักเรียน)، وتقع الصفة (ขยัน) بعد الاسم موصولة بـ ที่.",
      },
    },
    aspectPastHabits: {
      summaryAr: "النظام الجانبي للأفعال التايلاندية (Aspect Markers) دون أي تصريف للشخص أو الزمن: **กำลัง (... อยู่)** للمستمر الآن، **แล้ว** لإتمام الحدث، **จะ** للمستقبل، **เคย** للخبرة السابقة، و **มักจะ / เคย...บ่อยๆ** للعادة الماضية!",
      formulas: [
        { labelAr: "حصر الفعل المستمر الآني بإطار 'กำลัง ... อยู่'!", pattern: "ผมกำลังอ่านหนังสืออยู่ (أنا أقرأ كتاباً الآن — تسبق กำลัง الفعلَ وتختمه อยู่ للتأكيد المستمر!)" },
        { labelAr: "الفرق الحاسم بين แล้ว (تمّ/أصبح بالفعل) و เคย (سبق في الحياة: التجربة!)", pattern: "ผมกินข้าวแล้ว (أكلتُ الآن/للتو — نتيجة راهنة!) vs ผมเคยไปเชียงใหม่ (سبق لي الذهاب إلى تشيانغ ماي في حياتي — نفيها: ไม่เคย!)" },
        { labelAr: "العادة الماضية والمستقبل المتكرر", pattern: "ตอนเด็กๆ ฉันเคยไปว่ายน้ำที่แม่น้ำทุกวัน (أو มักจะไป — عندما كنتُ صغيراً كنت معتاداً على الذهاب!)" },
      ],
      examples: [
        { target: "ตอนที่ยังเป็นเด็ก ผมมักจะไปตกปลากับคุณตาทุกวันเสาร์ครับ", phonetic: "/mák dʒà pai/", ar: "عندما كنتُ لا أزال طفلاً، كنتُ معتاداً أن أذهب (มักจะ!) للصيد مع جدي كل سبت." },
        { target: "ตอนนี้ฝนกำลังตกหนักมาก พวกเราคงจะยังออกไปไหนไม่ได้ครับ", phonetic: "/kam-laŋ tòk nàk/", ar: "الآن السماء تمطر بغزارة شديدة (กำลังตก!)، ولن نستطيع الخروج بعدُ." },
        { target: "ฉันยังไม่เคยลองชิมอาหารจานนี้เลย แต่ฉันจะลองกินดูวันนี้แหละ", phonetic: "/jaŋ mâi khəːj/", ar: "لم يسبق لي بعدُ تذوّق (ยังไม่เคย!) هذا الطبق، لكني سأجرب أكله اليوم بالذات." },
      ],
      wrong: {
        wrong: "ผมไปแล้วเชียงใหม่ (إقحام แล้ว قبل اسم المكان بدل آخر الفعل أو بعد الجملة: ผมเคยไปเชียงใหม่ หรือ ไปถึงแล้ว!). / ผมไม่แล้วกิน (النفي الصحيح هو ยังไม่ได้กิน أو ไม่ได้กิน!).",
        right: "ผมเคยไปเชียงใหม่. / ผมยังไม่ได้กินข้าวครับ.",
        whyAr: "تقع แล้ว في ختام العبارة الفعلية لإعلان الاكتمال لا قبل المفعول به؛ ونفي الماضي البسيط هو ไม่ได้ + فعل أو ยัง + للعدم بعد.",
      },
      quiz: {
        promptAr: "اختر التركيب الجانبي التايلاندي السليم لـ: 1) تكتب الرسالةَ الآن (مستمر)، 2) لم يسبق لها الذهاب أبداً (تجربة منفية)، 3) أنهت القراءة بالفعل:",
        correct: "1) กำลังเขียนจดหมายอยู่ · 2) ไม่เคยไปเลย · 3) อ่านจบแล้ว",
        distractors: ["1) เขียนกำลังจดหมาย · 2) ไม่แล้วไป · 3) แล้วอ่านจบ", "1) เคยเขียนจดหมายแล้ว · 2) กำลังไม่ไป · 3) อ่านจะแล้ว", "1) จะเขียนจดหมายอยู่ · 2) ไม่ใช่ไป · 3) อ่านไม่จบเลย"],
        explanationAr: "الإطار الاستمراري الآني هو กำลัง...อยู่، ونفي التجربة الحياتية السابقة هو ไม่เคย، واكتمال الإنجاز يختم بـ แล้ว.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "إلزامية **المصنفات التايلاندية (ลักษณนาม / Classifiers)** وموقعها الصارم **بعد العدد مباشرة**: `[الاسم] + [العدد] + [المصنف]` (مثل `แมว 3 ตัว`، `หนังสือ 2 เล่ม`)، وحتى مع `นี่/นั้น` و `กี่ (كم)`!",
      formulas: [
        { labelAr: "الترتيب التايلاندي الصارم (عكس الفيتنامية تماماً!!): الاسم أولاً ثم العدد ثم المصنف!", pattern: "หนังสือ 2 เล่ม (كتابان: كتاب + 2 + مصنف الكتب!) · เพื่อน 4 คน (4 أصدقاء: صديق + 4 + مصنف البشر!) · หมาตัวนี้ (هذا الكلب: اسم + مصنف + هذا!)" },
        { labelAr: "أشهر 8 مصنفات تايلاندية حتمية الحفظ!", pattern: "คน (للبشر) · ตัว (للحيوانات، القمصان، الطاولات، الكراسي!) · เล่ม (للكتب، الدفاتر، السكاكين!) · คัน (للسيارات، الدراجات، المظلات!) · หลัง (للبيوت!) · ใบ (للأوراق، الأكياس، الفواكه المستديرة، التذاكر!) · เครื่อง (للأجهزة الكهربائية/الهواتف!)." },
        { labelAr: "حالة 'واحد' (หนึ่ง يأتي بعد المصنف!! بخلاف سائر الأرقام!) ومحددات الكمية", pattern: "หนังสือ 2 เล่ม (2 قبل المصنف!) vs หนังสือเล่มหนึ่ง (كتابٌ واحد — หนึ่ง بعد المصنف للتنكير!) · เพื่อนหลายคน (أصدقاء كثر — หลาย + مصنف!)." },
      ],
      examples: [
        { target: "บนโต๊ะมีหนังสือ 3 เล่ม ปากกา 2 ด้าม และโทรศัพท์มือถือ 1 เครื่องครับ", phonetic: "/nǎŋ-sʉ̌ː sǎːm lêm/", ar: "على الطاولة 3 كتب (เล่ม)، وقلمان (ด้าม للأقلام!)، وهاتف نقال واحد (เครื่อง للأجهزة!)." },
        { target: "ในซอยนี้มีบ้านหลังใหญ่ 5 หลัง และร้านกาแฟสวยๆ หลายร้านเลยค่ะ", phonetic: "/bâːn lǎŋ jài hâː lǎŋ/", ar: "في هذا الزقاق 5 بيوت كبيرة (หลัง للبيوت!) وعدة مقاهٍ جميلة (หลาย + مصنف أو تكرار!)." },
        { target: "วันหยุดนี้มีนักท่องเที่ยวหลายคนเดินทางมาที่เกาะแห่งนี้", phonetic: "/nák-thɔ̂ŋ-thîaw lǎːi khon/", ar: "في هذه العطلة جاء كثير من السياح (หลายคน للبشر!) إلى هذه الجزيرة." },
      ],
      wrong: {
        wrong: "3 เล่มหนังสือ (وضع العدد والمصنف قبل الاسم تقليداً للإنجليزية/الصينية/الفيتنامية!). / เสื้อ 2 อัน (القميص والبنطلون والطاولة والكرسي تأخذ المصنف ตัว كالحيوانات لا อัน!).",
        right: "หนังสือ 3 เล่ม. / เสื้อ 2 ตัว.",
        whyAr: "تضع التايلاندية الاسمَ أولاً دائماً يليه العدد ثم المصنف (หนังสือ 3 เล่ม)؛ والملابس والأثاث ذو القوائم (الطاولة/الكرسي) والحيوانات تشترك في المصنف ตัว!",
      },
      quiz: {
        promptAr: "اختر الترتيب والمصنف التايلاندي السليم لعبارة 'اشتريتُ سيارتين (รถ ← คัน)، وقميصين (เสื้อ ← ตัว)، وبضعة كتب (หนังสือ หลาย + เล่ม)':",
        correct: "ผมซื้อรถ 2 คัน เสื้อ 2 ตัว และหนังสือหลายเล่มครับ",
        distractors: ["ผมซื้อ 2 คันรถ 2 ตัวเสื้อ และหลายเล่มหนังสือครับ", "ผมซื้อรถ 2 ตัว เสื้อ 2 อัน และหนังสือหลายใบครับ", "ผมซื้อรถ 2 หลัง เสื้อ 2 เล่ม และหนังสือหลายตัวครับ"],
        explanationAr: "الترتيب السليم: الاسم ثم العدد ثم المصنف (รถ 2 คัน للمركبات، เสื้อ 2 ตัว للملابس، و หนังสือ หลาย เล่ม للكتب).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "تلازم الأفعال التايلاندية والتسلسل الاتجاهي البديع (**Serial Verb Constructions**: `เดินเข้ามา, ซื้อกลับมาให้, เอาไปคืน`)، وحروف الجر المرتبطة (**เชื่อใน, สนใจใน, กลัว + مباشر، รอ + مباشر، ขอบคุณสำหรับ**).",
      formulas: [
        { labelAr: "التركيب الفعلي المتسلسل التايلاندي (فعل + وسيلة/مفعول + اتجاه มา نحوي / ไป بعيداً عني!)", pattern: "เอาหนังสือมาให้ผม (أحضر الكتاب إليّ — اتجاه มา نحو المتكلم + ให้!) · เดินออกไปข้างนอก (اخرج مشياً بعيداً عني — ไป!)" },
        { labelAr: "تعدي الأفعال الشعورية مباشرةً دون حرف جر!", pattern: "ฉันกลัวความมืด (أخاف الظلام — مباشر بلا จาก!) · ฉันรอรถเมล์อยู่ (أنتظر الباص — مباشر بلا สำหรับ!) · ฉันคิดถึงคุณ (أشتاق إليك — ถึง ملتزمة!)" },
        { labelAr: "فروق الأفعال مع ให้ (لأجل/تمكيناً) و กับ (مع)", pattern: "คุยกับเพื่อน (يتحدث مع صديق) · ไว้ใจ / เชื่อใจ + شخص مباشر (يثق بشخص) · ขึ้นอยู่กับ (يعتمد على!)" },
      ],
      examples: [
        { target: "ช่วยหยิบกระเป๋าใบนั้นมาวางไว้บนโต๊ะให้หน่อยได้ไหมคะ?", phonetic: "/jìp ... maː waːŋ wái hâi/", ar: "هل يمكنك إحضار تلك الحقيبة ووضعها (หยิบ + มา + วาง + ไว้ + ให้ = 5 أفعال متسلسلة بانسياب تام!) على الطاولة لي؟" },
        { target: "ผลสำเร็จของงานนี้ขึ้นอยู่กับความร่วมมือของทุกคนครับ", phonetic: "/khʉ̂n jùː kàp/", ar: "يعتمد نجاح هذا العمل على (ขึ้นอยู่กับ) تعاون الجميع." },
        { target: "ผมคิดถึงบ้านมาก และกำลังรอคอยวันที่จะได้กลับไปเยี่ยมครอบครัว", phonetic: "/khít-thʉ̌ŋ bâːn/", ar: "أشتاق للبيت كثيراً (คิดถึง مباشرة!) وأنتظر اليوم الذي أعود فيه لزيارة العائلة." },
      ],
      wrong: {
        wrong: "ผมกลัวจากสุนัข (إقحام จาก بعد กลัว). / ผมรอสำหรับเพื่อนของผม (ترجمة حرفية من الإنجليزية wait for؛ الصحيح في التايلاندية مباشر: รอเพื่อน!).",
        right: "ผมกลัวสุนัข. / ผมรอเพื่อนอยู่ครับ.",
        whyAr: "الأفعال التايلاندية مثل กลัว (يخاف)، รอ (ينتظر)، รัก (يحب)، เชื่อ (يصدق) متعدية مباشرة ولا تقبل حروف جر إنجليزية كـ จาก أو สำหรับ.",
      },
      quiz: {
        promptAr: "اختر الجملة التايلاندية الطبيعية المتقنة لعبارة 'أشتاق إليكم جداً، وأعتمد على مساعدتكم (ความช่วยเหลือของพวกคุณ)':",
        correct: "ผมคิดถึงพวกคุณมาก และหวังพึ่ง/ขึ้นอยู่กับความช่วยเหลือของพวกคุณครับ",
        distractors: ["ผมคิดสำหรับพวกคุณมาก และเชื่อในบนความช่วยเหลือครับ", "ผมคิดถึงกับพวกคุณ และรอสำหรับความช่วยเหลือครับ", "ผมกลัวจากพวกคุณ และขึ้นอยู่บนความช่วยเหลือครับ"],
        explanationAr: "يتلازم 'يشتاق' مع ถึง (คิดถึง مباشرةً) و 'يعتمد على' مع กับ (ขึ้นอยู่กับ).",
      },
    },
    adverbialClauses: {
      summaryAr: "ربط الجمل المعقدة في التايلاندية: السبب والنتيجة (**เพราะว่า... จึง/เลย**)، والاستدراك الصارم (**ถึงแม้ว่า / แม้ว่า... แต่ก็**)، والغاية الواضحة (**เพื่อที่จะ + فعل، เพื่อให้ + فاعل جديد**).",
      formulas: [
        { labelAr: "الاستدراك المزدوج الصحيح (ถึงแม้ว่า / แม้ว่า ... แต่ก็ยัง)", pattern: "ถึงแม้ว่าฝนจะตกหนัก แต่เขาก็ยังมาทำงานตรงเวลา (رغم أن المطر يهطل، إلا أنه جاء في الموعد — لاحظ ก็ السحرية في الجواب!)" },
        { labelAr: "توزيع السببية (เพราะ لأن vs เนื่องจาก بسبب رسمياً) + จึง (لذلك رسمياً) / เลย (فـ محكياً)", pattern: "เนื่องจากถนนปิดซ่อม จึงต้องใช้เส้นทางอื่น (نظراً لإغلاق الطريق للترميم، لذا فاضطررنا لطريق آخر!)." },
        { labelAr: "الغاية الفصيحة: เพื่อ (لأجل) مقابل เพื่อให้ (+ جملة بفاعل جديد!)", pattern: "ฉันออกกำลังกายเพื่อสุขภาพ / เพื่อจะแข็งแรง vs พูดช้าๆ เพื่อให้ทุกคนเข้าใจได้ง่าย (فاعل جديد ทุกคน ← เพื่อให้!)." },
      ],
      examples: [
        { target: "เนื่องจากวันนี้การจราจรติดขัดมาก ผมจึงเดินทางมาด้วยรถไฟฟ้าแทนครับ", phonetic: "/nʉ̂aŋ-dʒàːk ... dʒʉŋ/", ar: "نظراً لشدة الازدحام المروري اليوم، فقد سافرتُ بالقطار المعلق (จึง تربط النتيجة رسمياً!) بدلاً منه." },
        { target: "แม้ว่างานนี้จะยากและใช้เวลานาน แต่พวกเราก็ไม่ยอมแพ้ครับ", phonetic: "/mɛ́ː-wâː ... tɛ̀ː phûak-raw kɔ̂/", ar: "رغم أن هذا العمل صعب ويستغرق وقتاً طويلاً (ใช้ จะ غالباً للاحتمال مع แม้ว่า!)، فإننا لم نستسلم (แต่...ก็!)." },
        { target: "ครูอธิบายตัวอย่างซ้ำอีกครั้งเพื่อให้นักเรียนทุกคนเข้าใจอย่างถ่องแท้", phonetic: "/phʉ̂a hâi/", ar: "كرر المعلم شرح المثال مرة أخرى لكي (เพื่อให้!) يفهم جميع الطلاب بعمق." },
      ],
      wrong: {
        wrong: "เพราะว่าฉันป่วย เพราะฉะนั้นฉันไม่ไป (في الفصحى التايلاندية تضع จึง أو เลย في الجواب بدل تكرار เพราะ + เพราะฉะนั้น معاً في جملة قصيرة، وتُفتح จริง بـ เพื่อให้ مع وجود فاعل جديد لا เพื่อ وحدها!).",
        right: "เพราะว่าฉันไม่สบาย ฉันจึงไม่ได้ไปทำงานครับ. / พูดดังๆ เพื่อให้ทุกคนได้ยิน.",
        whyAr: "تستدعي السببية المعيارية จึง بعد الفاعل الأول للنتيجة؛ وإذا تغير الفاعل في الغاية نضع เพื่อให้ لا เพื่อ فقط.",
      },
      quiz: {
        promptAr: "اختر الجملة التايلاندية السليمة لعبارة 'أتدرّب يومياً لكي يتمكن أصدقائي من سماعي بوضوح، ورغم التعب سأواصل':",
        correct: "ผมฝึกซ้อมทุกวันเพื่อให้เพื่อนได้ยินชัดเจน และแม้ว่าจะเหนื่อยแต่ผมก็จะทำต่อไป",
        distractors: ["ผมฝึกซ้อมทุกวันเพื่อเพื่อนได้ยินชัดเจน และเพราะเหนื่อยแต่ก็จะทำ", "เนื่องจากผมฝึกซ้อมเพื่อเหนื่อย เลยทำต่อไป", "ถึงแม้ว่าฝึกซ้อมจึงเหนื่อยเพื่อให้เพื่อนฟัง"],
        explanationAr: "عند دخول فاعل جديد (เพื่อน) للهدف نستخدم เพื่อให้، وعند الاستدراك نربط بين แม้ว่า و แต่...ก็.",
      },
    },
    wishesConditionals: {
      summaryAr: "الشرط والتمني التايلاندي الدقيق: استخدام **ถ้า... ก็จะ...** للشرط الواقعي والخيالي، وتحديد المخالف للواقع في الماضي بـ **ถ้า (ตอนนั้น) ... คงจะได้ / ก็คงไม่...แล้ว**، والتمني بـ **ขอให้ / อยากให้ / ถ้า...ได้ก็คงดี**!",
      formulas: [
        { labelAr: "بنية الشرط التايلاندية المعيارية (ถ้า + شرط ... ก็ + جواب)", pattern: "ถ้าพรุ่งนี้ฝนไม่ตก พวกเราก็จะไปเที่ยวทะเล (إن لم تمطر غداً فسنذهب للشاطئ — ก็ السحرية بين الشطرين!)." },
        { labelAr: "صياغة الندم والشرط الخيالي (السياق والقرينة + คงจะ / คงไม่...หรอก!)", pattern: "ถ้าฉันรู้ล่วงหน้าว่าเธอจะมา ฉันก็คงไม่ไปไหนแล้วล่ะ (لو كنتُ أعلم مسبقاً أنك ستأتي، لما كنتُ قد ذهبتُ لأي مكان!)." },
        { labelAr: "التمني المأمول (ขอให้) مقابل التمني الخيالي (อยากให้ / ถ้า...ได้ก็ดีสิ!)", pattern: "ขอให้โชคดี! (أتمنى لك الحظ السعيد!) · ถ้าฉันบินได้เหมือนนกก็คงดีนะ! (ليتني أستطيع الطيران مثل الطائر، كم سيكون جميلاً!)." },
      ],
      examples: [
        { target: "ถ้าคุณบอกผมตั้งแต่เมื่อวาน ผมก็คงจะช่วยเตรียมเอกสารไว้ให้เรียบร้อยแล้วครับ", phonetic: "/thâː ... kɔ̂ khoŋ dʒà ... lɛ́ːw/", ar: "لو كنتَ أخبرتني منذ أمس (ตั้งแต่เมื่อวาน)، لكنتُ بالتأكيد (ก็คงจะ) قد جهزتُ المستندات لك مسبقاً (แล้ว!)." },
        { target: "เราจะออกเดินทางทันที เว้นเสียแต่ว่าจะมีพายุใหญ่เข้ามา", phonetic: "/wén-sǐa-tɛ̀ː-wâː/", ar: "سننطلق حالاً، ما لم (เว้นเสียแต่ว่า) تهبّ عاصفة كبيرة." },
        { target: "ขอให้คุณแม่หายป่วยไวๆ และสุขภาพแข็งแรงนะครับ", phonetic: "/khɔ̌ː hâi/", ar: "أتمنى (ขอให้) لوالدتك الشفاء العاجل والصحة القوية." },
      ],
      wrong: {
        wrong: "ขอให้เมื่อวานฉันตื่นเช้า (استعمال ขอให้ على الماضي المنقضي؛ الطلب والدعاء بـ ขอให้ للمستقبل والرجاء، أما الندم على الماضي فبـ ถ้ารู้อย่างนี้ / เสียดายที่!).",
        right: "ถ้ารู้อย่างนี้ เมื่อวานฉันก็คงตื่นแต่เช้าแล้ว (หรือ ขอให้พรุ่งนี้ตื่นทันนะ!).",
        whyAr: "تدلّ ขอให้ على الدعاء للمستقبل، أما الندم الماضي أو الشرط المستحيل فيستخدم ถ้า + ظرف زمني ماضٍ + คงจะ...แล้ว في الجواب.",
      },
      quiz: {
        promptAr: "اختر الجملة التايلاندية السليمة لعبارة 'لو لم يفُتني القطارُ هذا الصباح، لكنتُ وصلتُ إلى الاجتماع في الموعد بالفعل':",
        correct: "ถ้าเมื่อเช้าฉันไม่ตกรถไฟ ฉันก็คงจะมาถึงที่ประชุมทันเวลาแล้ว",
        distractors: ["ขอให้เมื่อเช้าฉันไม่ตกรถไฟ จะมาถึงทัน", "ถ้าพรุ่งนี้ฉันไม่ตกรถไฟ ฉันมาถึงเมื่อวานแล้ว", "เว้นเสียแต่ว่าตกรถไฟ เมื่อเช้าคงมาทัน"],
        explanationAr: "الندم الماضي غير الواقعي يجمع أداة الشرط ถ้า مع المؤشر الزمني الماضي (เมื่อเช้า)، وفي الجواب يقترن التوقع الاحتمالي بـ ก็คงจะ...แล้ว.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "أعمدة النحو التايلاندي العالي: التمييز الحاسم في المبني للمجهول بين **ถูก / โดน (سلبي غالباً!)** و **ได้รับ (إيجابي محمود: تكريم/مساعدة!)**، وموصولية **ที่** المرنة، وتركيز الموضوع (Topic-Comment)!",
      formulas: [
        { labelAr: "القاعدة الشعورية للمبني للمجهول (مثل الفيتنامية تماماً!): ถูก / โดน (مكروه!) مقابل ได้รับ (محمود!)", pattern: "الشرير/المزعج (ถูก / โดน): เขาถูกตำรวจจับ (قُبض عليه) · กระเป๋าฉันโดนขโมย (سُرقت حقيبتي) | المحمود/التكريم (ได้รับ): เขาได้รับรางวัล / ได้รับเชิญ (نال جائزة / دُعي — لا تقل *ถูกเชิญ إلا لو كانت دعوة مزعجة أو استدعاء تحقيق!!)." },
        { labelAr: "الوصل بالضمير الثابت ที่ (الذي/التي/الذين) وحذف العائد!", pattern: "หนังสือที่ผมซื้อเมื่อวานสนุกมาก (الكتاب الذي اشتريتُه أمس ممتع جداً — ที่ ثابتة لا تتغير!)." },
        { labelAr: "إبراز البؤرة (Focus / Cleft) باستخدام เป็น...ที่... หรือ นี่แหละ", pattern: "เขานี่แหละที่เป็นคนช่วยผมไว้ (هو بالذات الشخص الذي أنقذني/ساعدني!)." },
      ],
      examples: [
        { target: "นักเขียนท่านนั้นได้รับเชิญให้ไปบรรยาย และได้รับคำชื่นชมอย่างมากครับ", phonetic: "/dâi-ráp tʃhəːn/", ar: "تمت دعوة ذلك الكاتب (مجهول تكريمي محمود ← ได้รับเชิญ!) لإلقاء محاضرة ونال إشادة واسعة." },
        { target: "เมื่อวานแมวตัวเล็กถูกสุนัขวิ่งไล่ แต่โชคดีที่หนีรอดมาได้", phonetic: "/thùːk sù-nák wîŋ lâi/", ar: "أمس طورد القط الصغير (مجهول سلبي مخيف ← ถูก!) من قِبل كلب، ولكن لحسن الحظ هرب." },
        { target: "อาหารจานนี้แหละที่ฉันอยากให้คุณลองชิมมากที่สุด", phonetic: "/nîː-lɛ̀ thîː/", ar: "هذا الطبق بالذات (นี่แหละ ที่) هو ما أرغب أكثر من غيره أن تجربه." },
      ],
      wrong: {
        wrong: "คุณพ่อถูกเชิญไปงานแต่งงาน (استعمال ถูก للدعوة السعيدة إلى حفل زفاف يبدو وكأنه مُرغَم ومُعاقب!).",
        right: "คุณพ่อได้รับเชิญไปงานแต่งงานครับ.",
        whyAr: "تضفي ถูก و โดน دلالة التعرض لمكروه أو ضغط لا إرادي (ضُرِب/سُرِق/تعرّض لانتقاد)، بينما تأخذ الإيجابيات والتكريمات والدعوات الطيبة ได้รับ.",
      },
      quiz: {
        promptAr: "اختر أداة المبني للمجهول التايلاندية السليمة في المواقف التالية: 1) تمت ترقيتُه في العمل (เลื่อนตำแหน่ง - سعيد)، 2) تعرّض المنزل للأذى بالفيضان (น้ำท่วม - مكروه):",
        correct: "1) ได้รับการเลื่อนตำแหน่ง · 2) ถูกน้ำท่วม",
        distractors: ["1) ถูกเลื่อนตำแหน่ง · 2) ได้รับน้ำท่วม", "1) โดนเลื่อนตำแหน่ง · 2) เป็นน้ำท่วม", "1) คือเลื่อนตำแหน่ง · 2) ให้ท่วมน้ำ"],
        explanationAr: "الترقية أمر سار إيجابي فيأخذ ได้รับ (การ...)، والفيضان كارثة ومكروه فيأخذ ถูก أو โดน.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "التوليد المورفولوجي الذكي في التايلاندية: التمييز الجوهري الحتمي بين **การ- (تحويل الفعل لاسم حدث!)** و **ความ- (تحويل الصفة والفعل الشعوري لاسم مجرد!)**، والسوابق المميزة للمهن والصفات (**นัก-, ช่าง-, ผู้-, น่า-**)!",
      formulas: [
        { labelAr: "القاعدة الصرفية الذهبية الأهم في التايلاندية: การ (فعل حركي/نشاط) مقابل ความ (صفة/مشاعر)!", pattern: "การ- + فعل حركي/عملية: การอ่าน (القراءة)، การเดินทาง (السفر)، การทำงาน (العمل)! | ความ- + صفة أو شعور ذهني: ความสุข (السعادة)، ความรัก (الحب)، ความเร็ว (السرعة)، ความสะอาด (النظافة!)" },
        { labelAr: "أخطر استثناء مشترك: بعض أفعال العقل تأخذ ความ (مثل รู้, คิด, เข้าใจ)!", pattern: "ความรู้ (المعرفة!) · ความคิด (الفكرة!) · ความเข้าใจ (الفهم — لا تقل *การรู้ / *การเข้าใจ إلا في سياق نادر، بل الكلمات الأصيلة ความรู้/ความคิด/ความเข้าใจ!)." },
        { labelAr: "السوابق الإنتاجية للفاعل والجاذبية (นัก-, ผู้-, ช่าง-, น่า-)", pattern: "นักเขียน (كاتب/محترف) · ผู้ฟัง (المستمع) · ช่างซ่อม (فنيّ تصليح!) · น่า- + فعل (يستحق أو يثير...: น่าสนใจ = مثير للاهتمام، น่ารัก = لطيف محبوب، น่ากลัว = مخيف!)." },
      ],
      examples: [
        { target: "การออกกำลังกายสม่ำเสมอช่วยสร้างความสุขและความแข็งแรงให้แก่ร่างกายครับ", phonetic: "/kaːn ɔ̀ːk kam-laŋ-kaːi ... khwaːm sùk/", ar: "ممارسة الرياضة (การ + فعل!) بانتظام تساعد على خلق السعادة (ความ + صفة!) والقوة للجسد." },
        { target: "นักข่าวคนนั้นมีความรู้และความเข้าใจในเรื่องวัฒนธรรมท้องถิ่นเป็นอย่างดี", phonetic: "/nák-khàːw ... khwaːm-rúː ... khwaːm-khâo-dʒai/", ar: "يمتلك ذلك الصحفي (นัก-) معرفةً (ความรู้) وفهماً (ความเข้าใจ!) جيداً للثقافة المحلية." },
        { target: "ภาพยนตร์เรื่องนี้น่าสนใจและน่าตื่นเต้นมากสำหรับผู้ชมทุกคน", phonetic: "/nâː-sǒn-dʒai/", ar: "هذا الفيلم مثير للاهتمام (น่าสนใจ) ومشوّق جداً لجميع المشاهدين (ผู้ชม)." },
      ],
      wrong: {
        wrong: "ความเดินทางของฉัน / การสวยของธรรมชาติ / การรู้ของเขา (عكس การ مع ความ!).",
        right: "การเดินทางของฉัน · ความสวยงามของธรรมชาติ · ความรู้ของเขา.",
        whyAr: "تدخل การ على الأفعال العملية والحركية لتصبح مصادر أنشطة (การเดินทาง، การกิน، การเรียน)، بينما تدخل ความ على الصفات والأفعال الشعورية والذهنية لتصبح مفاهيم مجردة (ความสวย، ความดี، ความรู้، ความคิด).",
      },
      quiz: {
        promptAr: "اختر التوليف المورفولوجي السليم لكل من: 1) القراءة (أداة + อ่าน يقرأ)، 2) الجمال (أداة + สวย جميل)، 3) ممتع/شيّق للاهتمام (أداة + สนใจ)، 4) التفكير/الفكرة (أداة + คิด):",
        correct: "การอ่าน · ความสวย · น่าสนใจ · ความคิด",
        distractors: ["ความอ่าน · การสวย · การสนใจ · นักคิด (للمفكر لا الفكرة!)", "นักอ่าน · น่าสวย · ความสนใจ (تعني الاهتمام لا 'مثير للاهتمام') · การคิด (نادر من غير العملية الذهنية الواسعة)", "การอ่าน · ความสวย · ผู้สนใจ · การคิด"],
        explanationAr: "تأخذ الأفعال الحركية การ (การอ่าน)، وتأخذ الصفات وأفعال الذهن ความ (ความสวย، ความคิด)، وتعطي น่า معنى 'جدير بـ / يثير الـ' (น่าสนใจ = مثير للاهتمام).",
      },
    },
    punctuationMechanics: {
      summaryAr: "الضوابط الكتابية الصارمة والـ **อักษรนำ (الحروف الصامتة القائدة ห นำ / อ นำ)** والـ **ทัณฑฆาต/การันต์ (การ์ันต์: ์ لإسكات الحرف المقتبس!)**، وعلامة التكرار **ๆ (ไม้ยมก)** التي تلتزم مسافة قبلها وبعدها في قواعد المعهد الملكي التايلاندي (ราชบัณฑิตยสภา)!",
      formulas: [
        { labelAr: "حقيقة المسافات في الكتابة التايلاندية (لا فراغ بين الكلمات داخل الجملة!)", pattern: "تُكتب الجملة التايلاندية متصلة بلا فراغات بين الكلمات، ويُوضع الفراغ (เว้นวรรค) فقط بين العبارات والجمل؛ وتُستعمل علامة التكرار ๆ (ไม้ยมก) مع مسافة صغيرة قبلها وبعدها في القواعد الرسمية (เช่น เด็ก ๆ، มาก ๆ) رغم شيوع وصلها قبلها في الصحافة!" },
        { labelAr: "إسكات الحرف الدخيل بـ การันต์ ( ์ ) وقانون الحروف القائدة الصامتة ห นำ!", pattern: "โทรศัพท์ (การันต์ على ท يسكتها = thō-ra-sàp!) · อังกฤษ (انجليزي) · การ์ตูน | الحرف الصامت ห ก่อน منخفض نغمياً يحوّله لمرتفع (ห นำ: หมา الكلب بـ ห صامتة ترفع الميم، ใหม่ جديد، ใหญ่ كبير، หรือ، หลับ ينام — خطأ حذف ห فيها!!)." },
        { labelAr: "الحروف الأربعة السحرية في 'อ นำ ย' (อย่า, อยู่, อย่าง, อยาก) + الـ สระ ใอ ไม้ม้วน العشرون!", pattern: "يُحفظ في التايلاندية نصٌّ تقليدي من 20 كلمة فقط تُكتب بالـ ใ- (ไม้ม้วน) مثل ใกล้, ใหญ่, ใหม่, ใช่, ใน, ให้, ใจ, ใคร, ใส — وأي كلمة أخرى بصوت ai تُكتب بالـ ไ- (ไม้มลาย) مثل ไป, ไกล, ได้, ไม่!!" },
      ],
      examples: [
        { target: "เด็กๆ ชอบไปโรงเรียนใหม่ที่อยู่ใกล้บ้าน เพราะคุณครูใจดีมาก", phonetic: "/dèk dèk ... mài ... klâi ... dʒai diː/", ar: "يحب الأطفال (เด็กๆ) الذهاب (ไป بـ ไ-) إلى المدرسة الجديدة (ใหม่ بـ ใ- و ห นำ!) القريبة من البيت (ใกล้ بـ ใ-) لأن المعلمين طيبو القلب (ใจ بـ ใ-) جداً." },
        { target: "ขอขอบคุณสำหรับโทรศัพท์เครื่องใหม่และวันเสาร์ที่มีความสุขครับ", phonetic: "/thoː-rá-sàp ... wan sǎo/", ar: "شكراً على الهاتف الجديد (โทรศัพท์ بـ ท์ الصامتة!) ويوم السبت (เสาร์ بـ ร์ الصامتة!) السعيد." },
        { target: "อย่าลืมว่าเราอยู่ที่นี่เพื่อทำสิ่งดีๆ อย่างตั้งใจตามที่อยากทำ", phonetic: "/jàː ... jùː ... jàːŋ ... jàːk/", ar: "تظهر الكلمات الأربع الوحيدة بـ อ นำ ย في جملة واحدة: อย่า (لا تنسَ) อยู่ (توجد) อย่าง (بصورة) อยาก (يريد)!" },
      ],
      wrong: {
        wrong: "ไปโรงเรียนไหม่ใกล้ๆ บาน / มา อะ รอ ย (وضع مسافة بين كل كلمة!) / ใหย่ (خلط ترتيب ห นำ أو كتابة ไม้มลาย بدل ไม้ม้วน في كلمات مثل ให้, ใจ, ใน, ใหม่, ใหญ่!).",
        right: "ไปโรงเรียนใหม่ใกล้ๆ บ้าน · ใหญ่ · ใน · ให้ · ใจ.",
        whyAr: "لا تضع التايلاندية مسافات بين كل كلمة وأخرى داخل الجملة؛ وتخضع الكلمات العشرون الأصيلة (مثل ใน, ใหญ่, ใหม่, ให้, ใจ, ใคร, ใช่, ใกล้) للـ ใ- دون ไ-، كما يتقدم الحرف الصامت ห (ห นำ) في كلمات مثل ใหญ่, ใหม่, หมา, หนาว.",
      },
      quiz: {
        promptAr: "اختر الإملاء التايلاندي الصحيح تماماً لكلمات الـ ไม้ม้วน (ใ-) والـ ห นำ والـ การันต์ ( ์ ):",
        correct: "บ้านใหม่หลังใหญ่อยู่ใกล้สวน และมีโทรศัพท์เครื่องใหม่ในห้องครับ",
        distractors: ["บ้านไหม่หลังไหย่อยู่ไกล้สวน และมีโทรศัพทเครื่องไหม่ในห้อง", "บ้าน ใหม่ หลัง ใหญ่ อยู่ ใกล้ สวน และ มี โทรสัป ใน ห้อง", "บ้านให่มหลังไหย่อยู่ไกร้สวน และมีโทรศัพเครื่องไหม่ไนห้อง"],
        explanationAr: "تلتزم الكلمات ใหม่ و ใหญ่ و ใกล้ و ใน بإملاء ใ- (ไม้ม้วน) وترتيب الحرف الصامت الحامي الحقيقي (ห นำ: ใหม่, ใหญ่) مع علامة การันต์ فوق ท์ في โทรศัพท์.",
      },
    },
  },
];

export const SE_ASIAN_CANTONESE_GRAMMAR_A: Record<string, GrammarRule[]> = Object.fromEntries(
  PACKS.map((pack) => [pack.lang, buildGrammarSupplements(pack)]),
);
