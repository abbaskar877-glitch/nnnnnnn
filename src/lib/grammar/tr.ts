import type { LanguageGrammarCurriculum } from "./types";

export const TR_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "tr",
  nameAr: "التركية",
  nativeName: "Türkçe",
  flag: "🇹🇷",
  dir: "ltr",
  overviewAr:
    "منهج قواعد التركية الكامل من A1 إلى C2: التوافق الصوتي الرباعي والثنائي، اللواحق الاسمية والحالات الست، أزمنة الأفعال، الأفعال الناقصة والسببية والمبني للمجهول، الأسماء المشتقة والجمل الموصولة والربط المتقدم.",
  rules: [
    // ==================== A1 ====================
    {
      id: "tr-a1-vowel-harmony",
      level: "A1",
      titleAr: "التوافق الصوتي (القاعدة الذهبية)",
      titleTarget: "Ünlü Uyumu (2'li ve 4'lü)",
      summaryAr: "الأساس الذي تتغير وفقه كل اللواحق في اللغة التركية حسب آخر حرف صوتي في الكلمة.",
      formulas: [
        { labelAr: "التوافق الثنائي (الجمع/المكان)", pattern: "a, ı, o, u → a | e, i, ö, ü → e" },
        { labelAr: "التوافق الرباعي (الإضافة/الملكية)", pattern: "a,ı→ı | e,i→i | o,u→u | ö,ü→ü" },
      ],
      explanationAr: [
        "التركية لغة إلصاقية؛ أي تُبنى بإضافة لواحق لنهاية الكلمة. لضمان سلاسة النطق، يتبع حرف العلة في اللاحقة آخر حرف صوتي في أصل الكلمة.",
        "التوافق الثنائي له خياران فقط (a/e) كما في لاحقة الجمع (-lar/-ler)، بينما الرباعي له أربعة خيارات (ı/i/u/ü) كما في أداة السؤال (mı/mi/mu/mü).",
      ],
      table: {
        titleAr: "جدول التوافق الصوتي",
        headers: ["آخر حرف صوتي", "الثنائي (-lar/-ler)", "الرباعي (mı/mi/mu/mü)", "مثال"],
        rows: [
          ["a / ı", "a (-lar)", "ı (mı)", "kitaplar / kitap mı?"],
          ["e / i", "e (-ler)", "i (mi)", "evler / ev mi?"],
          ["o / u", "a (-lar)", "u (mu)", "okullar / okul mu?"],
          ["ö / ü", "e (-ler)", "ü (mü)", "gözler / göz mü?"],
        ],
      },
      examples: [
        { target: "Bu bir kalem mi? Evet, bunlar kalemler.", ar: "هل هذا قلم؟ نعم، هذه أقلام.", noteAr: "آخر صوتي e فأخذت mi و -ler" },
        { target: "Okullar bugün kapalı mı?", ar: "هل المدارس مغلقة اليوم؟" },
      ],
      mistakes: [
        { wrong: "evlar / okulmi", right: "evler / okul mu", whyAr: "الحرف الصوتي في ev خفيف (e) فيأخذ -ler، وفي okul ثقيل مدوّر (u) فيأخذ mu." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة السؤال المناسبة لكلمة (gün = يوم):",
          promptTarget: "Bugün güzel bir gün ___?",
          options: ["mı", "mi", "mu", "mü"],
          answerIndex: 3,
          explanationAr: "الحرف الصوتي ü يتوافق رباعياً مع ü، فتُستخدم mü.",
        },
      ],
    },
    {
      id: "tr-a1-pronouns-tobe",
      level: "A1",
      titleAr: "الضمائر الشخصية والجملة الاسمية",
      titleTarget: "Kişi Zamirleri ve Ek-Fiil (Geniş Zaman)",
      summaryAr: "التعبير عن الكينونة (أنا طالب، نحن في البيت) عبر لواحق الضمائر بدون فعل مساعد.",
      formulas: [
        { labelAr: "اللواحق الاسمية", pattern: "Ben -(y)Im | Sen -sIn | O ∅ | Biz -(y)Iz | Siz -sInIz | Onlar -lAr" },
        { labelAr: "النفي", pattern: "اسم/صفة + değil + لاحقة الضمير (Ben doktor değilim)" },
      ],
      explanationAr: [
        "لا يوجد فعل مستقل بمعنى (يكون) في الحاضر بالتركية، بل تُلصق لاحقة الضمير مباشرة بنهاية الاسم أو الصفة مع مراعاة التوافق الرباعي.",
        "إذا انتهى الاسم بحرف صوتي ونُريد إضافة لاحقة تبدأ بصوتي (أنا/نحن)، نضع حرف الحماية (y) مثل: (Ben öğrenciyim).",
      ],
      examples: [
        { target: "Ben öğretmenim, sen öğrencisin.", ar: "أنا معلم، وأنت طالب." },
        { target: "Biz bugün evde değiliz.", ar: "نحن لسنا في البيت اليوم." },
      ],
      mistakes: [
        { wrong: "Ben öğrenciim.", right: "Ben öğrenciyim.", whyAr: "يجب وضع حرف الحماية y بين الحرفين الصوتيين i و i." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة: (نحن سعداء - mutlu):",
          promptTarget: "Biz çok ___.",
          options: ["mutluyum", "mutluyuz", "mutlusunuz", "mutlular"],
          answerIndex: 1,
          explanationAr: "الضمير biz يأخذ -(y)uz بعد u، وتُضاف y كحرف حماية.",
        },
      ],
    },
    {
      id: "tr-a1-locative-ablative-dative",
      level: "A1",
      titleAr: "حروف الجر الأساسية (في، إلى، من)",
      titleTarget: "Bulunma (-DA), Yönelme (-A) ve Ayrılma (-DAn)",
      summaryAr: "التعبير عن المكان والاتجاه والمصدر عبر لواحق تُلصق بالاسم مباشرة.",
      formulas: [
        { labelAr: "في / عند (Locative)", pattern: "-da / -de / -ta / -te" },
        { labelAr: "إلى (Dative)", pattern: "-(y)a / -(y)e" },
        { labelAr: "من (Ablative)", pattern: "-dan / -den / -tan / -ten" },
      ],
      explanationAr: [
        "بدل حروف الجر المنفصلة في العربية، تلحق التركية (de/da) للمكان، و(e/a) للاتجاه، و(den/dan) للابتداء.",
        "قاعدة Fıstıkçı Şahap: إذا انتهت الكلمة بأحد الأحرف الساكنة المهموسة (f,s,t,k,ç,ş,h,p)، ينقلب حرف (d) في اللاحقة إلى (t): (parkta, işte, mutfaktan).",
      ],
      examples: [
        { target: "Sabah evden çıkıyorum ve işe gidiyorum.", ar: "أخرج صباحاً من البيت وأذهب إلى العمل." },
        { target: "Çocuklar okulda ders çalışıyor.", ar: "الأطفال يدرسون في المدرسة." },
      ],
      mistakes: [
        { wrong: "İşte değil, işde çalışıyorum.", right: "İşte çalışıyorum.", whyAr: "الحرف ş من حروف Fıstıkçı Şahap، لذا تتحول d إلى t." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة بمعنى (في المطار - havalimanı):",
          promptTarget: "Şu anda ___ bekliyorum.",
          options: ["havalimanıda", "havalimanında", "havalimanıta", "havalimanına"],
          answerIndex: 1,
          explanationAr: "يحتاج المضاف المنقوص إلى n فاصلة قبل لاحقة المكان فتصبح havalimanında، وإذا كانت كلمة بسيطة فـ (parkta).",
        },
      ],
    },
    {
      id: "tr-a1-present-continuous",
      level: "A1",
      titleAr: "المضارع المستمر (-iyor)",
      titleTarget: "Şimdiki Zaman (-Iyor)",
      summaryAr: "الزمن الأكثر استخداماً في المحادثة اليومية للتعبير عما يحدث الآن أو كعادة حالية.",
      formulas: [
        { labelAr: "الإثبات", pattern: "جذر الفعل + (ı/i/u/ü) + yor + لاحقة الضمير" },
        { labelAr: "النفي", pattern: "جذر الفعل + m + (ı/i/u/ü) + yor + لاحقة الضمير" },
      ],
      explanationAr: [
        "نحصل على جذر الفعل بحذف (-mak/-mek) من المصدر. إذا انتهى الجذر بحرف صوتي واسع (a/e) يُحذف أو يضيق إلى (ı/i/u/ü): (anlamak → anlıyor, beklemek → bekliyor).",
        "في النفي نضع (-m) قبل الصوت الرباعي لـ (-yor)، فتتقلص لاحقة النفي (-ma/-me) إلى (mı/mi/mu/mü): (gelmiyorum = لا آتي).",
      ],
      examples: [
        { target: "Şimdi Türkçe öğreniyorum ve çok seviyorum.", ar: "أنا أتعلم التركية الآن وأحبها كثيراً." },
        { target: "Yağmur yağıyor ama şemsiye almıyor.", ar: "المطر يهطل لكنه لا يأخذ مظلة." },
      ],
      mistakes: [
        { wrong: "Ben gitmeyorum.", right: "Ben gitmiyorum.", whyAr: "ينضغط الحرف e من لاحقة النفي me قبل yor ليصبح i." },
      ],
      quiz: [
        {
          promptAr: "صرّف الفعل (okumak = يقرأ) مع الضمير (onlar = هم):",
          promptTarget: "Onlar gazete ___.",
          options: ["okuyorlar", "okıyorlar", "okuyurlar", "okumuyor"],
          answerIndex: 0,
          explanationAr: "الجذر oku ينتهي بـ u، فيأخذ yor مباشرة ثم لاحقة الجمع lar.",
        },
      ],
    },
    {
      id: "tr-a1-var-yok-possessive",
      level: "A1",
      titleAr: "لواحق الملكية وتعبير (يوجد / لا يوجد)",
      titleTarget: "İyelik Ekleri ve Var / Yok",
      summaryAr: "التعبير عن الملكية (كتابي، بيتنا) وعن الوجود (يوجد / لديّ).",
      formulas: [
        { labelAr: "لواحق الملكية", pattern: "-(I)m (لي) | -(I)n (لك) | -(s)I (له) | -(I)mIz (لنا) | -(I)nIz (لكم) | -lArI (لهم)" },
        { labelAr: "عندك / لديك", pattern: "Benim (شيئي) var / yok" },
      ],
      explanationAr: [
        "لا تستخدم التركية فعلاً للملكية مثل have، بل تقول حرفياً (سيارتي موجودة): (Benim arabam var).",
        "لاحظ أن الأحرف الساكنة القوية (p,ç,t,k) في نهاية الاسم تلين إلى (b,c,d,ğ) عند اتباعها بلاحقة صوتية: (kitap → kitabım, çocuk → çocuğum).",
      ],
      examples: [
        { target: "İki kardeşim var ama arabam yok.", ar: "لديّ أخوان ولكن ليس لديّ سيارة." },
        { target: "Sizin çantanız masanın üstünde.", ar: "حقيبتكم فوق الطاولة." },
      ],
      mistakes: [
        { wrong: "Benim kitapım masada.", right: "Benim kitabım masada.", whyAr: "وفق قاعدة Ketençöp (تليين السواكن)، يتحول p إلى b أمام الحرف الصوتي." },
      ],
      quiz: [
        {
          promptAr: "اختر الترجمة الدقيقة لـ (اسمه):",
          promptTarget: "Onun ___ Ali.",
          options: ["adım", "adın", "adı", "adları"],
          answerIndex: 2,
          explanationAr: "لاحقة الملكية للغائب المفرد (O / Onun) هي -ı بعد a في كلمة ad.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "tr-a2-past-definite",
      level: "A2",
      titleAr: "الماضي الشهودي (-DI)",
      titleTarget: "Belirli (Görülen) Geçmiş Zaman",
      summaryAr: "حكاية أحداث وقعت في الماضي وتأكدت منها أو شاهدتها بنفسك.",
      formulas: [
        { labelAr: "الصيغة", pattern: "جذر الفعل + (dı/di/du/dü أو tı/ti/tu/tü) + لاحقة الضمير" },
        { labelAr: "النفي", pattern: "جذر الفعل + ma/me + dı/di + لاحقة الضمير" },
      ],
      explanationAr: [
        "في الماضي الشهودي نستخدم لاحقة الضمير القصيرة: (-m, -n, ∅, -k, -nIz, -lAr). لاحظ أن ضمير (نحن) يأخذ (-k) هنا: (gittik = ذهبنا).",
        "في النفي تُضاف (-ma/-me) بعد الجذر مباشرة قبل علامة الماضي، فلا يحدث تشديد إلى t أبداً في النفي: (yapmadım).",
      ],
      examples: [
        { target: "Dün akşam arkadaşlarımla sinemaya gittik.", ar: "ذهبت أمس مساءً مع أصدقائي إلى السينما." },
        { target: "Ödevini bitirdin mi? Hayır, henüz bitirmedim.", ar: "هل أنهيت واجبك؟ لا، لم أنهِه بعد." },
      ],
      mistakes: [
        { wrong: "Dün okula gitdik.", right: "Dün okula gittik.", whyAr: "الجذر git ينتهي بحرف t المهموس فتتحول d إلى t فيصبح gittik." },
      ],
      quiz: [
        {
          promptAr: "ما الصيغة الصحيحة لـ (نحن قرأنا)؟",
          promptTarget: "Geçen hafta bu kitabı ___.",
          options: ["okuduk", "okudum", "okuduz", "okutuk"],
          answerIndex: 0,
          explanationAr: "الضمير (نحن) في الماضي يأخذ -k مع التوافق الرباعي بعد u.",
        },
      ],
    },
    {
      id: "tr-a2-future-tense",
      level: "A2",
      titleAr: "المستقبل البسيط (-AcAk)",
      titleTarget: "Gelecek Zaman (-AcAk)",
      summaryAr: "التعبير عن الخطط والنوايا والتوقعات المستقبلية.",
      formulas: [
        { labelAr: "الإثبات", pattern: "جذر الفعل + (y)acak / (y)ecek + لاحقة الضمير" },
        { labelAr: "تليين حرف k", pattern: "gelecek + im → geleceğim | olacak + ız → olacağız" },
      ],
      explanationAr: [
        "تُلصق (-acak) بعد الصوتيات الثقيلة و(-ecek) بعد الخفيفة، مع حرف الحماية (y) إذا انتهى الجذر بصوتي مثل: (başlayacağım = سأبدأ).",
        "مع الضميرين (أنا) و(نحن) تبدأ لاحقة الضمير بصوتي (-ım/-ız)، لذلك يلين حرف (k) إلى (ğ) غير المنطوق بل يمد الحرف قبله: (yapacağım).",
      ],
      examples: [
        { target: "Yarın sabah erken kalkacağım ve spor yapacağım.", ar: "غداً صباحاً سأستيقظ باكراً وأمارس الرياضة." },
        { target: "Gelecek yaz Türkiye'ye gidecek misiniz?", ar: "هل ستذهبون إلى تركيا الصيف القادم؟" },
      ],
      mistakes: [
        { wrong: "Yarın seni arayacakım.", right: "Yarın seni arayacağım.", whyAr: "ينبغي إضافة حرف الحماية y بعد ara وتليين k إلى ğ قبل ım." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف الصحيح مع الضمير (Biz):",
          promptTarget: "Haftaya yeni bir eve ___.",
          options: ["taşınacakız", "taşınacağız", "taşınacağım", "taşınacaksınız"],
          answerIndex: 1,
          explanationAr: "يلين حرف k إلى ğ أمام لاحقة الضمير المتكلم للجمع (-ız).",
        },
      ],
    },
    {
      id: "tr-a2-definite-accusative",
      level: "A2",
      titleAr: "حالة المفعول به المعرّف (-I)",
      titleTarget: "Belirtme Durumu (-I)",
      summaryAr: "التمييز الدقيق بين المفعول به النكرة والمفعول به المحدد أو المعرّف.",
      formulas: [
        { labelAr: "المفعول به المحدد", pattern: "الاسم + (y)ı / (y)i / (y)u / (y)ü" },
        { labelAr: "قاعدة ثابتة", pattern: "مع (bu, şu, o) وأسماء العلم ولواحق الملكية ← نضع -I وجوباً" },
      ],
      explanationAr: [
        "إذا قلت (Kitap okuyorum) فالمعنى عام (أقرأ كتاباً)، أما (Kitabı okuyorum) فتعني (أقرأ الكتابَ المحدد الذي نعرفه).",
        "متى ما سبق المفعولَ به اسمُ إشارة (bu evi) أو كان اسمَ علم (Ali'yi) أو مضافاً لضمير ملكية (çantanı)، تصبح لاحقة المفعول به (-I) إجبارية.",
      ],
      examples: [
        { target: "Bu kahveyi çok beğendim.", ar: "أعجبتني هذه القهوة كثيراً." },
        { target: "Anahtarımı masada unuttum.", ar: "نسيت مفتاحي على الطاولة." },
      ],
      mistakes: [
        { wrong: "Bu film izledim.", right: "Bu filmi izledim.", whyAr: "وجود اسم الإشارة (bu) يحدد الاسم فيُفرض إلحاق لاحقة المفعول به (-i)." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة الصحيحة بمعنى (أغلقِ الباب):",
          promptTarget: "Lütfen ___ kapat.",
          options: ["kapı", "kapıya", "kapıyı", "kapıda"],
          answerIndex: 2,
          explanationAr: "الباب محدد في السياق والمفعول به منتهٍ بصوتي (ı) فيأخذ (yı).",
        },
      ],
    },
    {
      id: "tr-a2-noun-compounds",
      level: "A2",
      titleAr: "الإضافة الاسمية (المضاف والمضاف إليه)",
      titleTarget: "İsim Tamlamaları (Belirtili ve Belirtisiz)",
      summaryAr: "ربط اسمين لتكوين مركب إضافي مثل (باب البيت) أو (حافلة المدرسة).",
      formulas: [
        { labelAr: "الإضافة المعرفة (محدد)", pattern: "المضاف إليه +(n)In  +  المضاف +(s)I" },
        { labelAr: "الإضافة النكرة (نوع/تصنيف)", pattern: "المضاف إليه (بدون لاحقة)  +  المضاف +(s)I" },
      ],
      explanationAr: [
        "في الإضافة المعرّفة (باب هذا البيت)، يأخذ الاسم الأول (-ın/-in/-un/-ün) والثاني (-ı/-i/-u/-ü): (evin kapısı).",
        "في الإضافة النوعية أو غير المعرفة (مدرسة لغة، كوب شاي)، يبقى الاسم الأول مجرداً ويأخذ الثاني لاحقة الملكية فقط: (Türkçe dersi، çay bardağı).",
      ],
      examples: [
        { target: "Odanın penceresi açık kalmış.", ar: "بقيت نافذة الغرفة مفتوحة." },
        { target: "Her sabah bir fincan Türk kahvesi içerim.", ar: "كل صباح أشرب فنجان قهوة تركية." },
      ],
      mistakes: [
        { wrong: "Türkiye bayrak çok güzel.", right: "Türk bayrağı / Türkiye'nin bayrağı çok güzel.", whyAr: "الاسم الثاني في المركب الإضافي لا بد أن يأخذ لاحقة المضاف (-ı/-i) مع تليين k إلى ğ." },
      ],
      quiz: [
        {
          promptAr: "كوّن مركباً بمعنى (محطة الحافلات):",
          promptTarget: "___ nerede?",
          options: ["Otobüs durak", "Otobüs durağı", "Otobüsü durak", "Otobüsün durak"],
          answerIndex: 1,
          explanationAr: "إضافة نوعية غير محددة: الاسم الأول مجرد والثاني يأخذ -(s)ı مع تليين k→ğ.",
        },
      ],
    },
    {
      id: "tr-a2-imperative-optative",
      level: "A2",
      titleAr: "الأمر والاقتراح (دعنا نذهب)",
      titleTarget: "Emir ve İstek Kipi (-AyIm / -AlIm)",
      summaryAr: "توجيه الطلبات والأوامر بأدب واقتراح فعل شيء معاً.",
      formulas: [
        { labelAr: "الأمر", pattern: "أنت: الجذر | أنتم: الجذر + (y)In / (y)InIz | هو: الجذر + sIn" },
        { labelAr: "الاقتراح (هيا بنا)", pattern: "جذر الفعل + (y)alım / (y)elim" },
      ],
      explanationAr: [
        "للأمر بصيغة المفرد (أنت) نكتفي بجذر الفعل: (Gel! = تعالَ). وللاحترام أو الجمع نضيف (-ın/-ınız): (Bekleyiniz = انتظروا من فضلكم).",
        "لاقتراح عمل جماعي نضيف (-alım/-elim): (Gidelim mi? = هل نذهب؟)، وللمفرد المتكلم (دعني أرى): (Bakayım).",
      ],
      examples: [
        { target: "Hava çok güzel, biraz yürüyelim mi?", ar: "الطقس جميل جداً، هل نتمشى قليلاً؟" },
        { target: "Lütfen sessiz olun ve sıranızı bekleyin.", ar: "من فضلكم كونوا هادئين وانتظروا دوركم." },
      ],
      mistakes: [
        { wrong: "Hadi gidiyoruzalım!", right: "Hadi gidelim!", whyAr: "لاحقة الاقتراح (-elim) تلصق مباشرة بجذر الفعل git (مع تليين t إلى d)." },
      ],
      quiz: [
        {
          promptAr: "اختر صيغة الاقتراح الصحيحة للفعل (oturmak = يجلس):",
          promptTarget: "Şu masaya ___ mı?",
          options: ["oturalım", "oturuyoruz", "oturun", "oturacağız"],
          answerIndex: 0,
          explanationAr: "لاحقة الاقتراح لـ (نحن) بعد الصوت الثقيل u هي -alım.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "tr-b1-aorist",
      level: "B1",
      titleAr: "المضارع الواسع (العادات والتهذيب)",
      titleTarget: "Geniş Zaman (-(A/I)r)",
      summaryAr: "التعبير عن الحقائق العامة، العادات الثابتة، العروض، والطلبات المهذبة.",
      formulas: [
        { labelAr: "الإثبات", pattern: "ينتهي بصوتي: -r | مقطع واحد: -ar/-er | أكثر من مقطع: -ır/-ir/-ur/-ür" },
        { labelAr: "النفي", pattern: "جذر + maz/mez (مع أنا: -mam/-mem، ومع نحن: -mayız/-meyiz)" },
      ],
      explanationAr: [
        "المضارع الواسع يُعبّر عن حقيقة عامة (الماء يغلي) أو عادة أو وعد مستقبلي، ويُستعمل يومياً في الأسئلة المؤدبة: (Kapıyı açar mısınız? = هل تتفضل بفتح الباب؟).",
        "أهم شواذ الأفعال أحادية المقطع التي تأخذ الصوت الرباعي بدل الثنائي (13 فعلاً أشهرها): gelir, gider, görür, alır, verir, kalır, bilir, bulur, olur.",
      ],
      examples: [
        { target: "Güneş doğudan doğar, batıdan batar.", ar: "تشرق الشمس من الشرق وتغرب من الغرب." },
        { target: "Bana biraz su verir misin? Tabii, hemen getiririm.", ar: "هل تعطيني بعض الماء؟ طبعاً، أحضره حالاً." },
      ],
      mistakes: [
        { wrong: "Ben bu yemeği yememezim.", right: "Ben bu yemeği yemem.", whyAr: "نفي المضارع الواسع مع (أنا) يستخدم لاحقة قصيرة (-mam/-mem) بدون -maz-." },
      ],
      quiz: [
        {
          promptAr: "اختر النفي الصحيح في المضارع الواسع (هو لا يكذب):",
          promptTarget: "O asla yalan ___.",
          options: ["söylemez", "söylemiyor", "söylemedi", "söylemem"],
          answerIndex: 0,
          explanationAr: "نفي المضارع الواسع للغائب المفرد هو -maz/-mez.",
        },
      ],
    },
    {
      id: "tr-b1-reported-past",
      level: "B1",
      titleAr: "الماضي النقلي أو السماعي (-mIş)",
      titleTarget: "Öğrenilen (Duyulan) Geçmiş Zaman",
      summaryAr: "سرد أخبار لم تشهدها بنفسك أو التعبير عن المفاجأة عند ملاحظة نتيجة شيء.",
      formulas: [
        { labelAr: "الصيغة", pattern: "جذر الفعل + mış / miş / muş / müş + لاحقة الضمير" },
        { labelAr: "الفرق الجوهري", pattern: "-DI (رأيت بنفسي) ≠ -mIş (سمعت أو استنتجت الآن)" },
      ],
      explanationAr: [
        "تمتلك التركية زمناً خاصاً لما سمعته من غيرك، أو قرأته في الأخبار، أو لاحظته متأخراً (كأن تكتشف أن المطر قد نزل أثناء نومك: Gece yağmur yağmış!).",
        "يُستخدم -mIş أيضاً بكثرة في سرد الحكايات والقصص والنوادر.",
      ],
      examples: [
        { target: "Duydum ki sınavı kazanmışsın, tebrikler!", ar: "سمعت أنك نجحت في الامتحان، تهانينا!" },
        { target: "Aa, saçını kestirmişsin! Çok yakışmış.", ar: "آه، لقد قصصت شعرك! يليق بك جداً." },
      ],
      mistakes: [
        { wrong: "Dün ben kendi gözümle gördüm, kaza olmuşmuş.", right: "Dün kendi gözümle gördüm, kaza oldu.", whyAr: "ما دمت شاهدت الحدث بعينك، استخدم الماضي الشهودي (-DI) لا النقلي." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تصف شيئاً سمعتَه من صديقك ولم تحضره؟",
          promptTarget: "Arkadaşım anlattı: Film çok ___.",
          options: ["güzeldi", "güzelmiş", "güzel olacak", "güzel oluyor"],
          answerIndex: 1,
          explanationAr: "الخبر المنقول عن شخص آخر يأخذ لاحقة (-miş).",
        },
      ],
    },
    {
      id: "tr-b1-modals-necessity-ability",
      level: "B1",
      titleAr: "الاستطاعة والوجوب (-Abil ve -mAlI / gerek)",
      titleTarget: "Yeterlilik (-Abil) ve Gereklilik (-mAlI)",
      summaryAr: "التعبير عن القدرة، الإمكانية، الاحتمال، والالتزام باللواحق الفعلية.",
      formulas: [
        { labelAr: "الاستطاعة", pattern: "الإثبات: الجذر + (y)abil / (y)ebil | النفي: الجذر + (y)ama / (y)eme" },
        { labelAr: "الوجوب", pattern: "الجذر + malı / meli + لاحقة الضمير" },
      ],
      explanationAr: [
        "في الاستطاعة المثبتة نضيف (abil/ebil) قبل الزمن: (Yapabilirim = أستطيع أن أفعل). أما في النفي فتختفي (bil) ويبقى فقط حرف (a/e) قبل النفي: (Yapamam = لا أستطيع، Yapamıyorum = لا أقدر الآن).",
        "للوجوب نضيف (-malı/-meli) مثل: (Gitmeliyim = يجب أن أذهب)، أو نستخدم المصدر المملوك + gerek/lazım: (Gitmem gerekiyor).",
      ],
      examples: [
        { target: "Yarın toplantıya katılamam çünkü doktora gitmeliyim.", ar: "لا أستطيع حضور الاجتماع غداً لأنني يجب أن أذهب إلى الطبيب." },
        { target: "Burada fotoğraf çekebilir miyiz?", ar: "هل يمكننا التقاط صور هنا؟" },
      ],
      mistakes: [
        { wrong: "Ben bu soruyu çözebilmiyorum.", right: "Ben bu soruyu çözemiyorum.", whyAr: "في نفي الاستطاعة يُحذف مقطع bil ويبقى (e/a) فقط قبل علامة النفي." },
      ],
      quiz: [
        {
          promptAr: "اختر المعنى الصحيح لـ (لا أستطيع المجيء - gelmek):",
          promptTarget: "Üzgünüm, bu akşam ___.",
          options: ["gelemem", "gelmem", "gelebilmem", "gelmeyebilirim"],
          answerIndex: 0,
          explanationAr: "gelemem = لا أستطيع المجيء (استطاعة منفية)، بينما gelmem تعني لن آتي (رفض/عدم عادة).",
        },
      ],
    },
    {
      id: "tr-b1-conditional-real",
      level: "B1",
      titleAr: "الجملة الشرطية (-sA / ise)",
      titleTarget: "Koşul Kipi (-sA)",
      summaryAr: "بناء جمل الشرط الواقعية والافتراضية باستخدام اللاحقة الفعلية (-sa/-se).",
      formulas: [
        { labelAr: "الشرط الحقيقي", pattern: "(Eğer) + فعل بزمن + sa/se + لاحقة ضمير، + جملة جواب الشرط" },
        { labelAr: "الشرط الافتراضي", pattern: "جذر الفعل + sa/se + لاحقة ضمير" },
      ],
      explanationAr: [
        "كلمة (Eğer = إذا) اختيارية في أول الجملة لأن اللاحقة (-sa/-se) في نهاية فعل الشرط كافية تماماً لتوضيح الشرط.",
        "الشرط بعد زمن آخر (gelirse = إن أتى، geldiyse = إن كان قد أتى) واقعي، بينما التصاق (-sa/-se) مباشرة بالجذر (gelsem = لو آتي) يفيد التمني أو الافتراض.",
      ],
      examples: [
        { target: "Erken çıkarsan trafiğe kalmazsın.", ar: "إذا خرجت باكراً فلن تعلق في الزحام." },
        { target: "Vaktim olsa biraz daha dinlenirdim.", ar: "لو كان لدي وقت لاسترحت قليلاً بعد." },
      ],
      mistakes: [
        { wrong: "Eğer yarın yağmur yağacak, evde kalacağız.", right: "Eğer yarın yağmur yağarsa evde kalacağız.", whyAr: "لا تكتمل جملة الشرط بـ Eğer وحدها بدون لاحقة الشرط (-sa/-se) على الفعل." },
      ],
      quiz: [
        {
          promptAr: "أكمل جملة الشرط: (إذا درستم بجد ستنجحون):",
          promptTarget: "Çok ___ başarılı olursunuz.",
          options: ["çalışırsanız", "çalıştınız", "çalışacaksınız", "çalışsan"],
          answerIndex: 0,
          explanationAr: "زمن واسع + شرط + ضمير أنتم (-ır-sa-nız) يعبر عن قاعدة شرطية حقيقية.",
        },
      ],
    },
    {
      id: "tr-b1-verbal-nouns-infinitive",
      level: "B1",
      titleAr: "المصدر الصريح والمؤول (-mAk / -mA)",
      titleTarget: "İsim-Fiiller (-mAk, -mA, -Iş)",
      summaryAr: "تحويل الفعل إلى اسم لاستخدامه مع أفعال مثل (أريد، أحب، أنسى، أبدأ).",
      formulas: [
        { labelAr: "المصدر المجرد", pattern: "الجذر + mak / mek (استخدام عام: Yüzmek sağlıklıdır)" },
        { labelAr: "المصدر المضاف/المحدد", pattern: "الجذر + ma / me + (ملكية / حالة إعرابية)" },
      ],
      explanationAr: [
        "تستعمل الصيغة (-mak/-mek) كفاعل أو مع أفعال مثل istemek (أريد أن...): (Kahve içmek istiyorum).",
        "عندما نحتاج إضافة ضمير ملكية أو حالة مفعول به أو إلى/من، تحذف (k) ونستخدم (-ma/-me): (Gelmeni istiyorum = أريد مجيئك / أن تأتي، Yüzmeyi seviyorum = أحب السباحة).",
      ],
      examples: [
        { target: "Yeni diller öğrenmeyi çok seviyorum.", ar: "أحب تعلم اللغات الجديدة كثيراً." },
        { target: "Doktor, hastaya dinlenmesini tavsiye etti.", ar: "نصح الطبيب المريضَ بأن يستريح." },
      ],
      mistakes: [
        { wrong: "Senin gelmek istiyorum.", right: "Senin gelmeni istiyorum.", whyAr: "عند إضافة فاعل مختلف للمصدر (أنتَ)، يجب تحويل -mek إلى مصدر مضاف بضمير ملكية + مفعول به." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة: (بدأتُ بقراءة الكتاب):",
          promptTarget: "Kitabı ___ başladım.",
          options: ["okumak", "okumaya", "okumasını", "okumaktan"],
          answerIndex: 1,
          explanationAr: "فعل başlamak (يبدأ) يتعدى دائماً بالاتجاه (-a/-e)، لذا يصبح المصدر okumaya.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "tr-b2-relative-clauses",
      level: "B2",
      titleAr: "الأسماء الموصولة (-An و -DIK / -AcAk)",
      titleTarget: "Sıfat-Fiiller (-An ve -DIK/-AcAk)",
      summaryAr: "بناء الجمل الوصفية (الشخص الذي جاء، الكتاب الذي قرأته) بالتركيب التقديمي التركي.",
      formulas: [
        { labelAr: "للفاعل (الذي فَعَل)", pattern: "جذر الفعل + (y)an / (y)en + الاسم الموصوف" },
        { labelAr: "للمفعول (الذي فعلتُه)", pattern: "جذر الفعل + dık/dik + ملكية الفاعل + الاسم الموصوف" },
      ],
      explanationAr: [
        "في التركية، تأتي الصفة والجملة الموصولة دائماً قبل الاسم الموصوف بدون كلمة (الذي).",
        "إذا كان الاسم الموصوف هو فاعل الفعل نستخدم (-an/-en): (Gelen adam = الرجل الذي جاء). أما إذا كان مفعولاً به أو ظرفاً نستخدم (-dık/-dik) للماضي والحاضر أو (-acak/-ecek) للمستقبل مع لاحقة ملكية تحدد الفاعل: (Okuduğum kitap = الكتاب الذي قرأتُه).",
      ],
      table: {
        titleAr: "الفرق بين صيغة الفاعل والمفعول",
        headers: ["الحالة", "اللاحقة", "مثال", "المعنى"],
        rows: [
          ["الموصوف فاعل", "-(y)an / -(y)en", "Türkçe bilen biri", "شخص يعرف التركية"],
          ["الموصوف مفعول (حاضر/ماضي)", "-DIK + ملكية", "aldığım bilet", "التذكرة التي اشتريتُها"],
          ["الموصوف مفعول (مستقبل)", "-AcAK + ملكية", "gideceğimiz şehir", "المدينة التي سنذهب إليها"],
        ],
      },
      examples: [
        { target: "Dün tanıştığımız mühendis yarın buraya gelecek.", ar: "المهندس الذي تعرفنا عليه أمس سيأتي إلى هنا غداً." },
        { target: "Söylediklerini dikkatle dinledim.", ar: "استمعتُ باهتمام إلى ما قلته." },
      ],
      mistakes: [
        { wrong: "Benim okudum kitap çok ilginç.", right: "Okuduğum kitap çok ilginç.", whyAr: "يجب استعمال لاحقة الصفة الفعلية (-dık + ملكية = -duğum) وليس الماضي البسيط (okudum)." },
      ],
      quiz: [
        {
          promptAr: "ترجم بدقة: (الشركة التي أعمل فيها كبيرة):",
          promptTarget: "___ şirket çok büyük.",
          options: ["Çalışan", "Çalıştığım", "Çalıştım", "Çalışacağım"],
          answerIndex: 1,
          explanationAr: "فاعل العمل هو أنا، والموصوف (الشركة) غير فاعل؛ لذا نستخدم -tık + ملكية المتكلم = çalıştığım.",
        },
      ],
    },
    {
      id: "tr-b2-passive-voice",
      level: "B2",
      titleAr: "المبني للمجهول (-Il / -In)",
      titleTarget: "Edilgen Çatı (-Il / -In)",
      summaryAr: "صياغة المبني للمجهول عند إخفاء الفاعل أو التركيز على الحدث.",
      formulas: [
        { labelAr: "ينتهي بصوتي أو l", pattern: "الجذر + (I)n (okumak → okunmak، almak → alınmak)" },
        { labelAr: "ينتهي بباقي السواكن", pattern: "الجذر + Il (yapmak → yapılmak، görmek → görülmek)" },
      ],
      explanationAr: [
        "نحول الفعل إلى مبني للمجهول بإلحاق (-ıl/-il/-ul/-ül) لآخر الجذر. لكن إذا انتهى الجذر بحرف صوتي أو بحرف (l) نستخدم (-n) أو (-ın/-in) لتفادي ثقل النطق.",
        "لذكر الفاعل الحقيقي في جملة مبنية للمجهول (من قِبَل فلان)، نستخدم (tarafından) أو لاحقة (-ca/-ce): (Kitap yazar tarafından yazıldı).",
      ],
      examples: [
        { target: "Bu müze her gün saat dokuzda açılır.", ar: "يُفتح هذا المتحف كل يوم في الساعة التاسعة." },
        { target: "Yeni metro hattı gelecek ay tamamlanacak.", ar: "سيُنجز خط المترو الجديد الشهر القادم." },
      ],
      mistakes: [
        { wrong: "Kapı açıldı tarafından Ali.", right: "Kapı Ali tarafından açıldı.", whyAr: "تأتي كلمة tarafından بعد اسم الفاعل لا قبله." },
      ],
      quiz: [
        {
          promptAr: "اختر المبني للمجهول الصحيح للفعل (temizlemek = ينظف):",
          promptTarget: "Bütün sınıflar sabah ___.",
          options: ["temizlendi", "temizleldi", "temizledi", "temizletildi"],
          answerIndex: 0,
          explanationAr: "ينتهي الجذر temizle بحرف صوتي، لذا نضيف n فقط فيصبح temizlen-.",
        },
      ],
    },
    {
      id: "tr-b2-causative-verbs",
      level: "B2",
      titleAr: "الفعل السببي (التعدية: جعلُ غيرك يفعل)",
      titleTarget: "Ettirgen Çatı (-DIr / -t)",
      summaryAr: "تعديل الفعل للدلالة على أن الفاعل تسبب في الفعل أو طلب من غيره تنفيذه.",
      formulas: [
        { labelAr: "بصوتي أو l/r متعدد المقاطع", pattern: "الجذر + t (okutmak، temizletmek، oturtmak)" },
        { labelAr: "القاعدة العامة", pattern: "الجذر + dır/dir/dur/dür (أو tır/tir/tur/tür)" },
      ],
      explanationAr: [
        "تُستخدم السببية بكثرة في الحياة اليومية عندما تقصد أنك جعلت شخصاً آخر يقوم بالعمل (كالحلاقة، التصليح، الترجمة) أو عندما تحول الفعل اللازم إلى متعدٍّ (gülmek = يضحك ← güldürmek = يُضحِك).",
        "عند وجود مفعولين (من قام بالفعل + ما وقع عليه الفعل)، يأخذ منفذ الفعل لاحقة الاتجاه (-a/-e): (Saçımı berbere kestirdim = قصصت شعري عند الحلاق).",
      ],
      examples: [
        { target: "Bozulan bilgisayarımı tamirciye tamir ettirdim.", ar: "أصلحتُ حاسوبي المعطل عند المصلح." },
        { target: "Bu film beni çok ağlattı.", ar: "هذا الفيلم أبكاني كثيراً." },
      ],
      mistakes: [
        { wrong: "Mektubu sekreteri yazdırdım.", right: "Mektubu sekretere yazdırdım.", whyAr: "في الفعل السببي، من يُكلَّف بالعمل يأخذ لاحقة الاتجاه (-a/-e)." },
      ],
      quiz: [
        {
          promptAr: "حوّل الفعل (uyumak = ينام) إلى (يُنوّم):",
          promptTarget: "Anne bebeği ___.",
          options: ["uyuttu", "uyudu", "uyudurdu", "uyulurdu"],
          answerIndex: 0,
          explanationAr: "الجذر ينتهي بحرف صوتي u، فتُضاف t السببية مباشرة ليصبح uyutmak.",
        },
      ],
    },
    {
      id: "tr-b2-gerunds-adverbials",
      level: "B2",
      titleAr: "الروابط الظرفية الفعلية (عندما، بينما، بعد أن، دون أن)",
      titleTarget: "Zarf-Fiiller (-IncA, -ken, -mAdAn, -DIktAn sonra)",
      summaryAr: "دمج جملتين بسلاسة فائقة باستخدام لواحق ظرفية متصلة بالفعل مباشرة.",
      formulas: [
        { labelAr: "عندما (فورَ)", pattern: "جذر الفعل + (y)ınca / ince (Eve varınca ara)" },
        { labelAr: "أثناء / بينما", pattern: "زمن + ken (Çalışırken müzik dinlerim)" },
        { labelAr: "دون أن", pattern: "جذر الفعل + madan / meden (Düşünmeden konuşma)" },
      ],
      explanationAr: [
        "بدل استخدام أدوات ربط منفصلة، تدمج التركية الزمن والشرط في لاحقة تُلحق بجذر الفعل وتجعله قيداً زمنياً.",
        "لاحظ أن لاحقة (-ken) لا تخضع للتوافق الصوتي وتبقى دائماً (ken)، بينما (-ınca) و(-madan) و(-dıkça = كلما) تخضع للتوافق الصوتي.",
      ],
      examples: [
        { target: "Kahvaltı yapmadan evden çıkmamaya çalışıyorum.", ar: "أحاول ألا أخرج من البيت دون أن أتناول الفطور." },
        { target: "Eve gelirken ekmek almayı unutma.", ar: "لا تنسَ شراء الخبز وأنت قادم إلى البيت." },
      ],
      mistakes: [
        { wrong: "Çalışkan müzik dinliyor.", right: "Çalışırken müzik dinliyor.", whyAr: "لاحقة (أثناء) هي -ken وتُلحق بصيغة المضارع الواسع (-ır/-ir) لا بالجذر مباشرة." },
      ],
      quiz: [
        {
          promptAr: "اختر الرابط المناسب بمعنى (فور وصولك):",
          promptTarget: "İstanbul'a ___ bana mesaj at.",
          options: ["varınca", "varırken", "varmadan", "vardıkça"],
          answerIndex: 0,
          explanationAr: "اللاحقة -(y)ınca تعني (عندما / فور حدوث الفعل).",
        },
      ],
    },
    {
      id: "tr-b2-reported-speech-ki",
      level: "B2",
      titleAr: "نقل الكلام غير المباشر (-DIğInI söyledi)",
      titleTarget: "Dolaylı Anlatım",
      summaryAr: "نقل ما قاله أو فكّر فيه الآخرون بصياغة جملية متماسكة.",
      formulas: [
        { labelAr: "نقل جملة خبرية", pattern: "جذر الفعل + dık/dik (أو acak/ecek) + ملكية + I + söyledi" },
        { labelAr: "نقل طلب أو أمر", pattern: "جذر الفعل + ma/me + ملكية + I + istedi / söyledi" },
      ],
      explanationAr: [
        "لتحويل عبارة (قال علي: أنا متعب) إلى غير مباشر نُحول الفعل إلى اسم موصول مفعولي: (Ali yorgun olduğunu söyledi).",
        "أما لنقل الأوامر والنصائح (قال لي: انتظر)، فنستخدم المصدر المضاف (-ma/-me): (Bana beklememi söyledi).",
      ],
      examples: [
        { target: "Müdür toplantının ertelendiğini bildirdi.", ar: "أفاد المدير أن الاجتماع قد تأجل." },
        { target: "Öğretmen bize ödevleri zamanında teslim etmemizi söyledi.", ar: "أخبرنا المعلم أن نسلم الواجبات في وقتها." },
      ],
      mistakes: [
        { wrong: "Ali gelecek olduğunu söyledi.", right: "Ali geleceğini söyledi.", whyAr: "للزمن المستقبلي في الكلام المنقول نستخدم -acak/-ecek مباشرة دون adding olduğunu." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة المنقولة: (أخبرتني أنها لن تأتي):",
          promptTarget: "Bana ___ söyledi.",
          options: ["gelmeyeceğini", "gelmediğini", "gelmesini", "gelmeyecek"],
          answerIndex: 0,
          explanationAr: "النفي المستقبلي المنقول يأخذ -meyecek + ملكية (i) + مفعول به (ni).",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "tr-c1-compound-tenses",
      level: "C1",
      titleAr: "الأزمنة المركبة (-yordu, -mıştı, -acaktı)",
      titleTarget: "Birleşik Zamanlar (Hikâye / Rivayet)",
      summaryAr: "توليد أزمنة دقيقة كالماضي المستمر، الماضي التام، والمستقبل في الماضي.",
      formulas: [
        { labelAr: "الماضي المستمر", pattern: "-(I)yordu (كان يفعل)" },
        { labelAr: "الماضي الأسبق (التام)", pattern: "-mIştI (كان قد فعل)" },
        { labelAr: "المستقبل في الماضي", pattern: "-AcAktI (كان سيفعل / كاد أن...)" },
      ],
      explanationAr: [
        "تُبنى الأزمنة المركبة بجمع زمن أساس مع علامة الحكاية (-dı/-du = كان) أو الرواية (-mış = يُروى أنه كان).",
        "صيغة (-acaktı) تصف خطة لم تتم غالباً (Tam seni arayacaktım ki sen aradın = كنت على وشك الاتصال بك فإذا بك تتصل)، بينما (-ırdı) تصف عادة منقطعة في الماضي.",
      ],
      examples: [
        { target: "Sen aradığında tam evden çıkıyordum.", ar: "عندما اتصلتَ كنتُ أخرج من البيت تماماً." },
        { target: "Eskiden bu mahallede çok güzel bir park vardı, çocukluğumuz orada geçerdi.", ar: "قديماً كان هناك منتزه جميل في هذا الحي، وكانت طفولتنا تمضي هناك." },
      ],
      mistakes: [
        { wrong: "Çocukken her gün futbol oynuyorduk ama şimdi oynamıyoruz.", right: "Çocukken her gün futbol oynardık (أو oynuyorduk).", whyAr: "للعادات المتكررة القديمة البعيدة تفضل الأتراك صيغة (-ardı/-erdi) لأناقتها ودقتها." },
      ],
      quiz: [
        {
          promptAr: "أي صيغة تعبّر عن حدث وقع قبل حدث ماضٍ آخر (الماضي التام)؟",
          promptTarget: "Biz vardığımızda tren çoktan ___.",
          options: ["kalkmıştı", "kalkıyordu", "kalkacaktı", "kalkarmış"],
          answerIndex: 0,
          explanationAr: "الجمع بين -mış و -tı يعطي الماضي التام (-mıştı): كان القطار قد انطلق مسبقاً.",
        },
      ],
    },
    {
      id: "tr-c1-reciprocal-reflexive",
      level: "C1",
      titleAr: "صيغ المشاركة والمطاوعة (-Iş و -In)",
      titleTarget: "İşteş (-Iş) ve Dönüşlü (-In) Çatı",
      summaryAr: "اشتقاق أفعال تدل على تبادل الفعل بين طرفين أو وقوعه على الفاعل نفسه.",
      formulas: [
        { labelAr: "المشاركة (تبادل)", pattern: "جذر الفعل + (I)ş (tanımak → tanışmak، görmek → görüşmek)" },
        { labelAr: "المطاوعة (على النفس)", pattern: "جذر الفعل + (I)n (yıkamak → yıkanmak، giymek → giyinmek)" },
      ],
      explanationAr: [
        "لاحقة المشاركة (-ış/-iş/-uş/-üş) تعني أن شخصين أو أكثر يقومون بالفعل تجاه بعضهم (görüşmek = يتقابلان، yazışmak = يتراسلان، tartışmak = يتناقشان).",
        "لاحقة المطاوعة (-ın/-in/-un/-ün) تعني أن الفاعل يقوم بالفعل على نفسه (giyinmek = يرتدي ملابسه، taranmak = يمشّط شعره) أو يعبر عن مشاعر داخلية (üzülmek = يحزن).",
      ],
      examples: [
        { target: "İki eski dost yıllar sonra kafede karşılaşıp uzun uzun dertleşti.", ar: "تقابل صديقان قديمان بعد سنوات في مقهى وتبادلا همومهما طويلاً." },
        { target: "Sabah hızlıca giyinip kahvaltıya oturdu.", ar: "ارتدى ملابسه بسرعة صباحاً وجلس للفطور." },
      ],
      mistakes: [
        { wrong: "Arkadaşımla dün görüştüm.", right: "Arkadaşımla dün görüştük (أو görüştüm).", whyAr: "مع المشاركة يُستخدم عادة حرف العطف (ile = مع) لإتمام الطرف الثاني." },
      ],
      quiz: [
        {
          promptAr: "ما الفرق الدقيق بين yazmak و yazışmak؟",
          promptTarget: "Onlar aylardır sürekli ___.",
          options: ["yazışıyorlar", "yazıyorlar", "yazılıyorlar", "yazdırıyorlar"],
          answerIndex: 0,
          explanationAr: "yazışmak تعني يتراسلون فيما بينهم (فعل تشاركي متبادل).",
        },
      ],
    },
    {
      id: "tr-c1-complex-postpositions",
      level: "C1",
      titleAr: "أدوات الربط الأكاديمية والعلية (-DIğI için / -mAsInA rağmen)",
      titleTarget: "Neden, Amaç ve Karşıtlık Bağlaçları",
      summaryAr: "الربط المنطقي الرسمي بين السبب والنتيجة والتناقض والمقابلة.",
      formulas: [
        { labelAr: "بسبب أن...", pattern: "-DIğI için / -DIğIndAn dolayı" },
        { labelAr: "على الرغم من أن...", pattern: "-mAsInA rağmen / -DIğI hâlde" },
        { labelAr: "من أجل أن...", pattern: "-mAsI için (مع اختلاف الفاعل)" },
      ],
      explanationAr: [
        "في التركية، تأتي أدوات التعليل والتناقض في نهاية الجملة التابعة لا بدايتها. فـ (rağmen = على الرغم من) تتطلب صيغة (-ma/-me + ملكية + -a/-e).",
        "أما (hâlde) فتأخذ (-dığı hâlde) لتعني (رغم أن هذا حصل): (Çok çalışmadığı hâlde sınavı geçti).",
      ],
      examples: [
        { target: "Yoğun yağışa rağmen etkinlik planlandığı gibi gerçekleştirildi.", ar: "رغم هطول الأمطار الغزير، نُفّذت الفعالية كما خُطط لها." },
        { target: "Gerekli belgeler zamanında sunulmadığından dolayı başvuru reddedildi.", ar: "نظراً لعدم تقديم الوثائق المطلوبة في الوقت المحدد، رُفض الطلب." },
      ],
      mistakes: [
        { wrong: "Yağmur yağdı rağmen dışarı çıktı.", right: "Yağmur yağmasına rağmen dışarı çıktı.", whyAr: "يجب تحويل الفعل إلى مصدر مضاف مع لاحقة الاتجاه (-masına) قبل rağmen." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الأكاديمية الصحيحة لـ (على الرغم من مرضه):",
          promptTarget: "Hasta ___ işe geldi.",
          options: ["olmasına rağmen", "olduğu için", "olduğundan dolayı", "olmak üzere"],
          answerIndex: 0,
          explanationAr: "الصيغة (-masına rağmen) تعبر عن التناقض والالتزام رغم العائق.",
        },
      ],
    },
    {
      id: "tr-c1-ki-clauses-and-subordination",
      level: "C1",
      titleAr: "استعمالات (ki) المتعددة وحروف التوكيد",
      titleTarget: "Ki Bağlacı ve Pekiştirme Yapıları",
      summaryAr: "التمييز بين (ki) الرابطة المنفصلة و(-ki) الملكية/المكانية المتصلة وأسلوب التوكيد.",
      formulas: [
        { labelAr: "ki المنفصلة (رابطة)", pattern: "Öyle yorgunum ki uyuyamıyorum (متعب لدرجة أنني...)" },
        { labelAr: "-ki المتصلة (ضمير/صفة)", pattern: "masadaki kitap | benimki (الذي على الطاولة | خاصتي)" },
      ],
      explanationAr: [
        "تُكتب (-ki) متصلة إذا كانت لاحقة مكانية (evdeki = الموجود في البيت) أو لاحقة ملكية (seninki = الذي لك)، ولا تتغير بالتوافق الصوتي عدا في (dünkü, bugünkü).",
        "تُكتب (ki) منفصلة كرابطة ذات أصل فارسي للتعبير عن الدهشة أو النتيجة الحتمية أو الإلحاح في الكلام: (Demek ki = إذن / يعني أن).",
      ],
      examples: [
        { target: "O kadar hızlı konuştu ki hiçbir şey anlayamadım.", ar: "تحدث بسرعة فائقة لدرجة أنني لم أفهم شيئاً." },
        { target: "Dünkü toplantıda alınan kararlar yarınkini de etkileyecek.", ar: "القرارات المتخذة في اجتماع الأمس ستؤثر على اجتماع الغد أيضاً." },
      ],
      mistakes: [
        { wrong: "Senin ki daha güzel.", right: "Seninki daha güzel.", whyAr: "لاحقة الملكية (-ki) تكتب متصلة دائماً بالاسم أو الضمير." },
      ],
      quiz: [
        {
          promptAr: "في أي جملة تُكتب ki منفصلة؟",
          promptTarget: "اختر الجملة الصحيحة إملائياً:",
          options: ["Evdeki hesap çarşıya uymaz.", "Duydum ki yarın gidiyormuşsun.", "Masadaki kalem benimki.", "Yarınki sınav çok zor."],
          answerIndex: 1,
          explanationAr: "بعد الفعل (duydum ki = سمعت أن...) تكون ki رابطة جملية وتُكتب منفصلة.",
        },
      ],
    },
    {
      id: "tr-c1-indirect-questions",
      level: "C1",
      titleAr: "الأسئلة المدمجة غير المباشرة",
      titleTarget: "Dolaylı Sorular (-Ip -mAdIğI)",
      summaryAr: "صياغة أسئلة مثل (لا أعرف متى سيصل، لا أدري إن كان سيأتي أم لا).",
      formulas: [
        { labelAr: "هل ... أم لا", pattern: "جذر الفعل + (y)ıp + الجذر + madığı + ملكية + ناصب" },
        { labelAr: "متى / أين / لماذا...", pattern: "أداة السؤال + الفعل بصيغة -DIğI / -AcAğI" },
      ],
      explanationAr: [
        "لترجمة (هل سيأتي أم لا؟) داخل جملة، تكرر التركية الجذر إثباتاً ونفياً بطريقة أنيقة: (Gelip gelmeyeceğini bilmiyorum).",
        "أما مع أدوات الاستفهام (ne zaman, nerede, nasıl)، فندمجها مع صيغة (-dığı/-acağı): (Toplantının saat kaçta başlayacağını sordum).",
      ],
      examples: [
        { target: "Teklifi kabul edip etmeyeceklerini henüz bilmiyoruz.", ar: "لا نعرف بعد ما إذا كانوا سيقبلون العرض أم لا." },
        { target: "Bu sorunun nasıl çözüleceği hâlâ tartışılıyor.", ar: "لا يزال يُناقَش كيف ستُحل هذه المشكلة." },
      ],
      mistakes: [
        { wrong: "Yarın gelecek mi bilmiyorum.", right: "Yarın gelip gelmeyeceğini bilmiyorum (صياغة رسمية دقيقة).", whyAr: "رغم شيوع mi في الكلام، تتطلب الكتابة الفصيحة صيغة (-ıp -mayacağı)." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الرسمية الدقيقة لـ (لا أعرف إن كان قد قرأ الرسالة أم لا):",
          promptTarget: "Mektubu ___ bilmiyorum.",
          options: ["okuyup okumadığını", "okudu mu", "okuması mı", "okuduğundan"],
          answerIndex: 0,
          explanationAr: "التركيب المتقابل (-ıp -madığı) يعبر بدقة عن (ما إذا ... أم لا).",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "tr-c2-nuanced-aspect-verbs",
      level: "C2",
      titleAr: "الأفعال المركبة الدلالية (Kurallı Birleşik Fiiller)",
      titleTarget: "Sürerlik, Tezlik ve Yaklaşma Fiilleri",
      summaryAr: "إثراء التعبير بدلالات السرعة، الاستمرار، أو وشك الوقوع في فعل واحد.",
      formulas: [
        { labelAr: "السرعة والسهولة (-Iver)", pattern: "جذر الفعل + (y)ıver/iver (yapıvermek = ينجز بسرعة)" },
        { labelAr: "الاستمرار (-Adur / -Agel)", pattern: "جذر + a/e + durmak / gelmek (süregelmek = يستمر عبر الزمن)" },
        { labelAr: "كاد أن (-Ayaz)", pattern: "جذر + a/e + yazmak (düşeyazdım = كدت أسقط)" },
      ],
      explanationAr: [
        "بدل إضافة ظروف منفصلة مثل (فجأة، عبر الأجيال، تقريباً)، تلصق التركية أفعالاً مساعدة بجذر الفعل لتغيير ظله الدلالي بدقة عالية.",
        "فعل (-ıvermek) يفيد سرعة الأداء أو عفويته (söyleyiverdi = فلتت من لسانه فوراً)، و(-agelmek) يصف تقليداً متوارثاً منذ القدم.",
      ],
      examples: [
        { target: "Bu gelenek yüzyıllardır süregelmektedir.", ar: "هذا التقليد ما زال مستمراً ومتوارثاً منذ قرون." },
        { target: "Karanlıkta ayağım takılınca neredeyse düşeyazdım.", ar: "عندما تعثرت قدمي في الظلام كدتُ أسقط." },
      ],
      mistakes: [
        { wrong: "Çabuk bunu yapı ver.", right: "Çabuk bunu yapıver.", whyAr: "الأفعال المركبة النظامية تُكتب متصلة ككلمة واحدة دائماً." },
      ],
      quiz: [
        {
          promptAr: "ما الدلالة الدقيقة للفعل (gidedur) في السياق الرفيع؟",
          promptTarget: "Sen önden ___, ben hemen yetişirim.",
          options: ["gidedur (واصل السير)", "gidiver (اذهب فوراً)", "gideyaz (كدت تذهب)", "gidemez"],
          answerIndex: 0,
          explanationAr: "اللاحقة (-adur) تعني الاستمرار في الفعل ريثما يحصل أمر آخر.",
        },
      ],
    },
    {
      id: "tr-c2-mektedır-formal-register",
      level: "C2",
      titleAr: "أسلوب الإعلام والكتابة الأكاديمية (-mAktAdIr / -DIr)",
      titleTarget: "Resmî ve Akademik Üslup (-mAktAdIr)",
      summaryAr: "الفروق الأسلوبية الدقيقة في النشرات الإخبارية والأوراق العلمية والوثائق القانونية.",
      formulas: [
        { labelAr: "المضارع الرسمي", pattern: "جذر الفعل + makta / mekte + dir/tır" },
        { labelAr: "جملة التعميم والتأكيد", pattern: "-DIr (-tır/-tir) في نهاية الخبر للحقائق القطعية" },
      ],
      explanationAr: [
        "تستبدل الصحف والأبحاث لاحقة المحادثة (-iyor) بصيغة (-maktadır/-mektedir) لإضفاء رصانة وموضوعية علمية أو إعلامية.",
        "لاحظ أيضاً توظيف اللاحقة (-DIr) للتخمين (Şimdi evde uyuyordur = لعله نائم الآن) مقابل توظيفها للحقيقة الثابتة (Dünya yuvarlaktır = الأرض كروية).",
      ],
      examples: [
        { target: "Söz konusu proje kapsamında yeni araştırmalar sürdürülmektedir.", ar: "تُواصل أبحاث جديدة في إطار المشروع المذكور." },
        { target: "Bu sonuçlar, teoriyi büyük ölçüde doğrulamaktadır.", ar: "تُثبت هذه النتائج النظرية إلى حد كبير." },
      ],
      mistakes: [
        { wrong: "Arkadaşına mesajda: Şimdi eve gidiyorumdur.", right: "Arkadaşına mesajda: Şimdi eve gidiyorum.", whyAr: "اللاحقة -maktadır و -dır مع المتكلم تبدو متكلفة في الحديث اليومي العفوي." },
      ],
      quiz: [
        {
          promptAr: "أين تفيد اللاحقة (-DIr) معنى الظن والترجيح لا الجزم؟",
          promptTarget: "اختر الجملة التي تحمل تخميناً:",
          options: ["Ankara Türkiye'nin başkentidir.", "Zil çaldı, gelen Ahmet'tir.", "Su yüz derecede kaynar.", "İnsan sosyal bir varlıktır."],
          answerIndex: 1,
          explanationAr: "في السياق (رنّ الجرس، لعل القادم هو أحمد)، تفيد -tir معنى الترجيح والتخمين.",
        },
      ],
    },
    {
      id: "tr-c2-inversion-focus-word-order",
      level: "C2",
      titleAr: "التركيز الدلالي والترتيب المقلوب (Devrik Cümle)",
      titleTarget: "Vurgu ve Devrik Cümle Yapısı",
      summaryAr: "إبراز العنصر الأهم في الجملة بتغيير موقعه قبل الفعل أو تحريك الفعل في الأدب.",
      formulas: [
        { labelAr: "بؤرة التركيز (Focus)", pattern: "العنصر الذي يسبق الفعل مباشرة هو موضع التركيز الأعلى" },
        { labelAr: "الجملة المقلوبة الأدبية", pattern: "تقديم الفعل لإبراز العاطفة والإيقاع (Seni çok özledim ben)" },
      ],
      explanationAr: [
        "رغم أن الترتيب القياسي هو (فاعل + مفعول + فعل)، تتيح التركية مرونة بلاغية عالية: كل كلمة تضعها مباشرة قبل الفعل تصبح هي المعلومة الجديدة المراد إبرازها.",
        "مقارنة: (Ali dün okula GİTTİ) تبرز الحدث، أما (Okula dün ALİ gitti) فتبرز أن عليّاً بالذات هو من ذهب، وليس غيره.",
      ],
      examples: [
        { target: "Bu sırrı yıllarca bir tek ona anlattım.", ar: "هذا السر لم أروِهِ لسنوات إلا له هو فقط." },
        { target: "Gidiyorum gurbet ellere, kal sağlıcakla.", ar: "إنني راحل إلى ديار الغربة، فابقَ بخير." },
      ],
      mistakes: [
        { wrong: "Resmî dilekçede devrik cümle kullanmak.", right: "Resmî metinlerde kurallı cümle (yüklem sonda) kullanılır.", whyAr: "الجمل المقلوبة أداة شعرية وحوارية ولا تليق بالنصوص الرسمية والقانونية." },
      ],
      quiz: [
        {
          promptAr: "في جملة (Ben kitabı KÜTÜPHANEDE okudum)، أين يقع التركيز؟",
          promptTarget: "اختر الإجابة الدقيقة:",
          options: ["على المكتبة (أين قرأته)", "على الفاعل (أنا)", "على الكتاب", "على زمن القراءة"],
          answerIndex: 0,
          explanationAr: "ما يسبق الفعل مباشرة (kütüphanede) يحمل النبرة التوكيدية في الجملة التركية.",
        },
      ],
    },
    {
      id: "tr-c2-reduplication-idiomatic",
      level: "C2",
      titleAr: "المزاوجات الصوتية والتكرار البلاغي (İkilemeler)",
      titleTarget: "İkilemeler ve Pekiştirmeler",
      summaryAr: "توليد ظلال معنوية موسيقية عبر تكرار الكلمات وتضادها ومزاوجتها بحرف m.",
      formulas: [
        { labelAr: "توكيد الصفات", pattern: "مقطع أول + (m/p/r/s) + الصفة (bembeyaz، masmavi، sapsarı)" },
        { labelAr: "مزاوجة التعميم (m)", pattern: "الكلمة + نسخة مبدوءة بـ m (kitap mitap، para mara = كتب ونحوها)" },
      ],
      explanationAr: [
        "تمتاز التركية بنظام توكيد فطري يضاعف حدة الصفة عبر استبدال أو إضافة أحد حروف (m,p,r,s): فـ beyaz (أبيض) تصبح bembeyaz (ناصع البياض)، وtemiz تصبح tertemiz.",
        "وفي المحادثة الطبيعية، لتقليل أهمية شيء أو تعميمه (الكتب وما شابهها)، تُتبع الكلمة بأخرى تبدأ بـ (m): (Şaka maka derken = بين مزاح وجد).",
      ],
      examples: [
        { target: "Gökyüzü masmavi, deniz ise tertemizdi.", ar: "كانت السماء صافية الزرقة، والبحر شديد النقاء." },
        { target: "Evde çay may kalmamış, markete uğrayayım.", ar: "لم يبقَ في البيت شاي أو نحو ذلك، دعني أمر بالمتجر." },
      ],
      mistakes: [
        { wrong: "Çocuklar koşa koşa ve hızlı hızlı gittiler (تكرار مفرط).", right: "Çocuklar koşa koşa gittiler.", whyAr: "التكرار (koşa koşa = راكضين) يغني وحده عن إضافة كلمة أخرى تدل على السرعة." },
      ],
      quiz: [
        {
          promptAr: "ما الصفة المؤكدة لـ (yeni = جديد جداً / لَنج)؟",
          promptTarget: "Kendine ___ bir telefon almış.",
          options: ["yepyeni", "yemyeni", "yeryeni", "yesyeni"],
          answerIndex: 0,
          explanationAr: "الصفة المؤكدة المعتمدة لكلمة yeni هي yepyeni.",
        },
      ],
    },
    {
      id: "tr-c2-archaic-literary-participles",
      level: "C2",
      titleAr: "المشتقات والروابط الأدبية الرفيعة (-mEksIzIn / -cAsInA)",
      titleTarget: "Edebî Bağlaçlar (-mEksIzIn, -cAsInA, -sIz)",
      summaryAr: "استخدام قوالب الربط الرفيعة للتعبير عن التشبيه المبالغ فيه والنفي المطلق.",
      formulas: [
        { labelAr: "دون أن إطلاقاً", pattern: "جذر الفعل + meksizin / maksızın" },
        { labelAr: "وكأنّه (تشبيه بليغ)", pattern: "جذر الفعل + r/ar/ır + casına / cesine (delicesine)" },
        { labelAr: "بدلاً من أن", pattern: "جذر الفعل + mAktAnsA (بكلاً من التفضيل)" },
      ],
      explanationAr: [
        "ترتقي لاحقة (-maksızın/-meksizin) بمستوى الأسلوب فوق (-madan) العادية لتشير إلى انعدام الاستثناء أو التوقف: (Ayrım gözetmeksizin = دون أدنى تمييز).",
        "لاحقة (-casına/-cesine) تُحول الفعل إلى حال تشبيهي قوي: (Hiçbir şey olmamışçasına = وكأن شيئاً لم يكن).",
      ],
      examples: [
        { target: "Tüm engellere aldırmaksızın hedefine doğru ilerledi.", ar: "تقدّم نحو هدفه غير آبه بكل العقبات إطلاقاً." },
        { target: "Yıllardır görmediği kardeşine hasretle, ağlarcasına sarıldı.", ar: "احتضن أخاه الذي لم يره منذ سنوات بشوقٍ وكأنه يبكي." },
      ],
      mistakes: [
        { wrong: "Şikayet etmeksizin olmadan çalıştı.", right: "Şikayet etmeksizin çalıştı.", whyAr: "لاحقة -meksizin تحمل معنى النفي بذاتها ولا يُضاف معها olmadan." },
      ],
      quiz: [
        {
          promptAr: "اختر التعبير الأدبي الأدق لـ (بدلاً من الانتظار بلا فائدة):",
          promptTarget: "Boşuna ___, hemen harekete geçmeliyiz.",
          options: ["beklemektense", "beklemeksizin", "beklercesine", "beklerken"],
          answerIndex: 0,
          explanationAr: "اللاحقة (-mektense) تعني (بدلاً من أن / من الأفضل ألا...).",
        },
      ],
    },
  ],
};
