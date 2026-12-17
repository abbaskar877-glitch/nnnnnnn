import type { LanguageGrammarCurriculum } from "./types";

export const SQ_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "sq",
  nameAr: "الألبانية",
  nativeName: "Shqip",
  flag: "🇦🇱",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الألبانية (Shqip) الكامل من A1 إلى C2: فرع مستقل وفريد في شجرة اللغات الهندو-أوروبية، يتميّز بأداة التعريف اللاحقة في آخر الاسم (libër = كتابٌ ↔ libri = الكتابُ)، نظام الحالات الإعرابية الخمس، أدوات الوصل السحرية التي تسبق الصفات والمضاف إليه (nyjat e përparme: i, e, të, së)، استبدال المصدر بصيغة المنصوب (të + مضارع) في الفصحى التوسكية، وتفريق لوني وجداني مذهل عبر صيغة التّعجب والدهشة النحوية (mënyra habitore)!",
  rules: [
    // ==================== A1 ====================
    {
      id: "sq-a1-indefinite-vs-definite-nouns",
      level: "A1",
      titleAr: "النكرة والمعرفة اللاحقة (libër ↔ libri / vajzë ↔ vajza) وجنس الأسماء",
      titleTarget: "Trajta e pashquar dhe trajta e shquar e emrave",
      summaryAr: "لا تضع الألبانية أداة التعريف «الـ» أمام الاسم؛ بل تلصقها بآخره! فتنتهي المعرفة المذكرة بـ (-i أو -u)، والمعرفة المؤنثة بـ (-a أو -ja)؛ بينما تسبق كلمة (një = واحد/نكرة) الاسمَ النكرة عند اللزوم!",
      formulas: [
        { labelAr: "المذكر: نكرة بساكن ← معرفة بـ (-i) أو (-u بعد k/g/h/vowel!)", pattern: "libër → libri (الكتاب) · djalë → djali (الولد) · mik → miku (الصديق!) · shok → shoku · libër → një libër" },
        { labelAr: "المؤنث: نكرة بـ (-ë/-e/-i) ← معرفة بـ (-a / -ja)", pattern: "vajzë → vajza (البنت) · shtëpi → shtëpia (البيت!) · lule → lulja (الزهرة) · kafe → kafja" },
        { labelAr: "المحايد النادر اليوم (تأخذ -t/-të)", pattern: "ujë → uji (صار مذكراً اليوم!) · të ftohtë → të ftohtët (البرد)" },
      ],
      explanationAr: [
        "نقطة فارقة مهمة من اليوم الأول: أي اسم مذكر ينتهي بأحد الحروف الحلقية الثلاثة **(k, g, h)** أو بحرف صائتٍ مشدود (مثل *xhaxha = عمّ*) لا يأخذ (-i) عند التعريف بل يأخذ **(-u)**! مِثل: mik → miku (الصديق)، zog → zogu (العصفور)، krah → krahu (الذراع).",
        "وفي المؤنث، تحذف (-ë) الأخيرة لتحل محلها (-a): vajzë → vajza (بنت → البنت)، punë → puna (عمل → العمل)؛ وإذا انتهى المؤنث بحرف (i/u/a مشدودة) نضيف (-ja) مثل shtëpi → shtëpia!",
      ],
      table: {
        titleAr: "تحويل النكرة إلى معرفة في الألبانية",
        headers: ["الجنس", "نكرة (e pashquar)", "معرفة (e shquar)", "ملاحظة"],
        rows: [
          ["مذكر عادي", "qytet (مدينة)", "qyteti (المدينة)", "الأغلبية تأخذ -i"],
          ["مذكر ينتهي بـ k / g / h", "mik (صديق)", "miku (الصديق)", "الألفاظ الحلقية تأخذ -u"],
          ["مذكر ينتهي بـ -ër/-ël (تسقط ë)", "libër (كتاب)", "libri (الكتاب)", "تسقط الـ ë العابرة"],
          ["مؤنث ينتهي بـ -ë", "ditë (يوم)", "dita (اليوم)", "تحذف ë وتُضاف -a"],
          ["مؤنث ينتهي بـ -i / -e", "shtëpi / kafe", "shtëpia / kafja", "يضاف -a أو -ja"],
        ],
      },
      examples: [
        { target: "Ky është një libër. Libri është mbi tryezë.", ar: "هذا كتابٌ (një libër نكرة). الكتابُ (Libri معرفة) فوق الطاولة." },
        { target: "Shtëpia është e bukur dhe miku im është këtu.", ar: "البيتُ (shtëpi → shtëpia) جميلٌ وصديقي (mik → miku) هنا." },
      ],
      mistakes: [
        { wrong: "miki / vajzëa (استعمال -i للمنتهي بـ k وترك ë قبل a).", right: "miku / vajza.", whyAr: "الأسماء المذكرة المنتهية بـ k/g/h تأخذ -u (miku)، والمؤنث المنتهي بـ -ë تُحذف ë منه لتصبح -a (vajza)." },
      ],
      quiz: [
        {
          promptAr: "ما الصيغة المعرّفة («الـ...») من الكلمتين: (shok = رفيق/صديق مذكر) و(punë = عمل مؤنث)؟",
          options: ["shoku / puna", "shoki / punëa", "shoka / puni", "një shok / një punë"],
          answerIndex: 0,
          explanationAr: "shok ينتهي بـ k فيأخذ -u (shoku)، وpunë مؤنث ينتهي بـ ë فتتحول لـ -a (puna).",
        },
      ],
    },
    {
      id: "sq-a1-verb-jam-kam-and-pronouns",
      level: "A1",
      titleAr: "الضمائر الشخصية وأهم فعلين في الألبانية (jam = أكون، kam = أملك) ونفيهما",
      titleTarget: "Përemrat vetorë dhe foljet 'jam' e 'kam' në të tashmen",
      summaryAr: "تشتهر الألبانية بتصريف واضح يَسقط معه الضمير غالباً (Pro-drop): فعل الكينونة (jam, je, është, jemi, jeni, janë) وفعل الملكية والوجود (kam, ke, ka, kemi, keni, kanë)، وتُنفى الأفعال في الحاضر بـ (nuk) أو (s')!",
      formulas: [
        { labelAr: "فعل الكينونة (jam = يكون) مع النفي (nuk / s')", pattern: "Unë jam (أنا) · Ti je · Ai/Ajo është (هو/هي!) · Ne jemi · Ju jeni · Ata/Ato janë (هم/هن)" },
        { labelAr: "فعل الملكية والوجود (kam = يملك، ka = يوجد!)", pattern: "Kam kohë (لديّ وقت) · Ka shumë njerëz (يوجد كثير من الناس!) · S'ka problem! (لا مشكلة!)" },
        { labelAr: "النفي السهل (nuk أمام الفعل، أو s' المختصرة)", pattern: "Nuk jam i lodhur ≡ S'jam i lodhur (لستُ متعباً) · Nuk kam ide (لا فكرة لدي)" },
      ],
      explanationAr: [
        "نقطة فارقة لطيفة: في الغائب الجمع تفرّق الألبانية بين (Ata = هم للذكور والمختلط) و(Ato = هنّ للإناث فقط)، لكن الفعل معهما واحد: Ata janë / Ato janë!",
        "تذكّر أن الفعل الغائب **(ka)** بمفرده بلا فاعل يعني تماماً «يوجد / هناك» (There is/are)، ونفيه **(nuk ka / s'ka)** يعني «لا يوجد»! وهذه العبارة (S'ka problem / S'ka gjë = لا عليك) على كل لسان من تيرانا إلى بريشتينا.",
      ],
      table: {
        titleAr: "تصريف (jam = أكون) و(kam = أملك)",
        headers: ["الضمير", "jam (أكون)", "kam (أملك)", "مثال يومي"],
        rows: [
          ["unë (أنا)", "jam", "kam", "Jam student. / Kam një qen."],
          ["ti (أنت)", "je", "ke", "Ti je shoku im."],
          ["ai / ajo (هو / هي)", "është", "ka", "Ai është mjek. / Ka ujë."],
          ["ne (نحن)", "jemi", "kemi", "Ne jemi gati (نحن جاهزون)."],
          ["ju / Ju (أنتم/حضرتك)", "jeni", "keni", "Ju jeni shumë i sjellshëm."],
          ["ata / ato (هم / هن)", "janë", "kanë", "Ata kanë shtëpi të re."],
        ],
      },
      examples: [
        { target: "Përshëndetje! Unë jam Arditi dhe kam një motër në Tiranë.", ar: "تحية! أنا أرديت (لاحظ: أسماء الأعلام تأخذ أداة التعريف في الجملة ← Arditi!) ولديّ أختٌ في تيرانا." },
        { target: "Këtu ka një kafe të mirë, por sot nuk kam shumë kohë.", ar: "يوجد هنا (ka) مقهى جيد، ولكن اليوم ليس لديّ وقت كثير (nuk kam)." },
      ],
      mistakes: [
        { wrong: "Unë është student / Nuk është ujë këtu (عدم تصريف jam، ووضع është بدل ka للوجود).", right: "Unë jam student / Nuk ka ujë këtu.", whyAr: "للوجود المكاني (يوجد/هناك) تستعمل الألبانية حصراً ka / s'ka، لا është." },
      ],
      quiz: [
        {
          promptAr: "أي جملة ألبانية تعني (لا يوجد خبز في البيت: bukë = خبز)؟",
          options: ["Nuk ka bukë në shtëpi.", "Nuk është bukë në shtëpi.", "Nuk jam bukë në shtëpi.", "S'keni bukë në shtëpi."],
          answerIndex: 0,
          explanationAr: "نفي الوجود العام يستخدم دائماً nuk ka أو s'ka.",
        },
      ],
    },
    {
      id: "sq-a1-present-tense-and-questions",
      level: "A1",
      titleAr: "المضارع الألباني القياسي (-oj, -j, ساكن) والأسئلة بـ (A ...؟) وأدوات الاستفهام",
      titleTarget: "Koha e tashme dhe fjalitë pyetëse ('A ...?')",
      summaryAr: "أكبر فئة من الأفعال الألبانية تنتهي بـ (-oj: punoj = أعمل، mësoj = أدرس، banoj = أسكن) وتتصرف بكل انتظام؛ والأسئلة بنعم/لا تفتح بسهولة بأداة (A ...؟) أو بنبرة الصوت وحدها!",
      formulas: [
        { labelAr: "الفئة الأولى (-oj: punoj = يعمل)", pattern: "punoj (أنا) · punon (أنت) · punon (هو/هي — لاحظ تطابق 2sg و 3sg!) · punojmë · punoni · punojnë" },
        { labelAr: "أفعال مهمة على الساكن (shkruaj, flas, shoh, di)", pattern: "flas, flet, flet, flasim, flisni, flasin (يتكلم!) · shoh, sheh, sheh, shohim, shihni, shohin (يرى)" },
        { labelAr: "أسئلة (هل؟: A + الجملة؟) وأدوات الاستفهام", pattern: "A flet shqip? (هل تتكلم الألبانية؟) · Kush? (مَن؟) · Çfarë / Ç'? (ماذا؟) · Ku? (أين؟) · Kur? (متى؟) · Si? (كيف؟) · Pse? (لماذا؟)" },
      ],
      explanationAr: [
        "نقطة مريحة جداً في التصريف: في الحاضر الألباني بأكمله، تتطابق صيغتا **(أنت ti)** و**(هو/هي ai/ajo)** دائماً! فتقول: Ti mëson = Ajo mëson؛ Ti flet = Ai flet؛ Ti shkruan = Ai shkruan!",
        "تذكّر أن الحرف **(A)** في أول سؤال نعم/لا اختياريّ في الكلام الودّي السريع (Flet shqip؟) لكنه قياسي ومحبّذ في الكتابة والأدب والوضوح: **A keni kohë?** (هل لديكم وقت؟)!",
      ],
      examples: [
        { target: "A flisni shqip? — Po, flas pak, por mësoj çdo ditë.", ar: "هل تتكلمون الألبانية (A flisni)؟ — نعم، أتكلم قليلاً، ولكنني أتعلم كل يوم." },
        { target: "Ku banoni dhe çfarë bëni gjatë fundjavës?", ar: "أين تسكنون وماذا تفعلون خلال عطلة نهاية الأسبوع؟" },
      ],
      mistakes: [
        { wrong: "Ti punoj shumë (استخدام لاحقة المتكلم -oj لضمير أنتَ).", right: "Ti punon shumë.", whyAr: "اللاحقة -oj للمتكلم (unë)، بينما ti و ai/ajo يأخذان دائماً -on في الفئة الأولى." },
      ],
      quiz: [
        {
          promptAr: "إذا كان (Unë flas = أنا أتكلم، Ne flasim = نحن نتكلم)، فما الصيغة لـ (هم يتكلمون: Ata)؟",
          options: ["Ata flasin.", "Ata flas.", "Ata flet.", "Ata flisni."],
          answerIndex: 0,
          explanationAr: "صيغة الغائب الجمع للمنتهي بساكن تأخذ -in ← Ata flasin.",
        },
      ],
    },
    {
      id: "sq-a1-linking-article-nyja-adjectives",
      level: "A1",
      titleAr: "أيقونة الألبانية الخاصة: أداة الوصل الأمامية (nyja e përparme: i, e, të, së) مع الصفات!",
      titleTarget: "Nyja e përparme e mbiemrave ('i', 'e', 'të', 'së')",
      summaryAr: "تنقسم الصفات في الألبانية إلى نوعين: صفات مجرّدة، و«صفات ذات أداة وصل» تسبقها دائماً كلمة قصيرة (i, e, të, së) تتغير بحسب الجنس والعدد والتعريف والإعراب! مثلاً: djalë **i** mirë (ولد طيب)، vajzë **e** mirë (بنت طيبة)!",
      formulas: [
        { labelAr: "الصفات ذات أداة الوصل في حالة الرفع (المفرد)", pattern: "مذكر: i mirë / i ri / i madh / i bukur ↔ مؤنث: e mirë / e re / e madhe / e bukur (لاحظ تحول الصفة أحياناً: i ri → e re!)" },
        { labelAr: "القاعدة الحديدية السحرية للجمع والأسماء المعرفة!", pattern: "مفرد نكرة مذكر: një libër i mirë ↔ مفرد معرفة مذكر: libri i mirë · مفرد نكرة مؤنث: një vajzë e mirë ↔ معرفة مؤنث: vajza e mirë" },
        { labelAr: "في الجمع تتحوّل أداة الوصل إلى (e) للمعرفة و(të) للنكرة!!", pattern: "نكرة جمع: libra të mirë / vajza të mira ↔ معرفة جمع: librat e mirë / vajzat e mira!" },
      ],
      explanationAr: [
        "إتقان جدول **(i / e / të)** يفتح لك روح النحو الألباني كلّه! تأمّل البساطة المذهلة عندما تقفز الصفة بين النكرة والمعرفة في الجمع: **një** shtëpi **e** re (بيت جديد) ← shtëpi **të** reja (بيوت جديدة نكرة ← **të**) ← shtëpitë **e** reja (البيوت الجديدة معرفة ← **e**)! لاحظ كيف التقت القاعدتان في كل حالة!",
        "تذكّر أن الصفات القومية والمجرّدة مثل (shqiptar = ألباني، besnik = وفيّ، interesant = مثير) لا تأخذ nyja أصلاً فتُقال مباشرة: një libër interesant.",
      ],
      examples: [
        { target: "Ky është një qytet i bukur, me rrugë të gjera dhe ndërtesa të reja.", ar: "هذه مدينةٌ جميلة (مفرد نكرة مذكر ← i bukur)، ذات شوارع واسعةٍ ومبانٍ جديدة (جمع غير مباشر/نكرة ← të gjera, të reja)." },
        { target: "Motra ime e vogël ka dy shokë të mirë.", ar: "أختي الصغيرة (معرفة مؤنث ← e vogël) لديها صديقان جيدان (نكرة جمع ← të mirë)." },
      ],
      mistakes: [
        { wrong: "Kjo është një vajzë i mirë / Librat të mira janë mbi tavolinë.", right: "Kjo është një vajzë e mirë / Librat e mirë janë mbi tavolinë.", whyAr: "المفرد المؤنث المرفوع يأخذ e (vajzë e mirë)، والجمع المعرّف المرفوع يأخذ أيضاً e (librat e mirë)." },
      ],
      quiz: [
        {
          promptAr: "أي عبارة صحيحة لـ (أصدقاء جدد / نكرة جمع: shokë = أصدقاء، i ri / të rinj = جديد)؟",
          options: ["shokë të rinj", "shokë i rinj", "shokë e rinj", "shokët të rinj"],
          answerIndex: 0,
          explanationAr: "الجمع النكرة في المرفوع والأكزاتيف يأخذ أداة الوصل të: shokë të rinj.",
        },
      ],
    },
    {
      id: "sq-a1-plurals-and-possessives",
      level: "A1",
      titleAr: "الجمع الألباني المتنوع وضمائر الملكية المعقّدة (im/ime، yt/jote، i tij / e saj)",
      titleTarget: "Shumësi i emrave dhe përemrat pronorë",
      summaryAr: "يختلف جمع الأسماء في الألبانية بين (-a, -ë, -e, وتحولات k→q, g→gj)، وتتخذ أداة التعريف في الجمع دائماً اللاحقة **(-t / -të)**؛ بينما تأتي ضمائر الملكية بَعْد الاسم وتتطابق معه جنساً وعدداً!",
      formulas: [
        { labelAr: "نماذج جمع مهمة + أداة التعريف الجمع (-t / -të)", pattern: "vajzë → vajza → vajzat (البنات) · djalë → djem → djemtë (الأولاد!) · mik → miq → miqtë (الأصدقاء! بتحول k→q) · libër → libra → librat" },
        { labelAr: "الاسم + ضمير الملكية (مع التطابق بين المذكر والمؤنث)", pattern: "babai im (أبي) ↔ nëna ime (أمي!) · shoku yt ↔ shoqja jote · libri i tij / e tij (كتابُه) · libri i saj (كتابُها)" },
      ],
      explanationAr: [
        "نقطة صرفية جميلة في جمع الألبانية: عند جمع الأسماء المنتهية بـ (k) أو (g)، تنعم الحروف (palatalization) إلى **q** و**gj**! مثلاً: mik → miq (أصدقاء)، zog → zogj (طيور)، shok → shokë (استثناء يحفظ ë)، plak → pleq (شيوخ)!",
        "أما ضمائر الملكية للغائب (له/لها/لهم) فتستخدم أداة الوصل (i/e/të): vëllai **i** tij (أخوه)، motra **e** tij (أخته)، shtëpia **e** saj (بيتها)، miqtë **e** tyre (أصدقاؤهم)!",
      ],
      examples: [
        { target: "Miqtë e mi më të mirë jetojnë në Shqipëri me familjet e tyre.", ar: "أصدقائي (Miqtë بتحول k→q!) الأفضل يعيشون في ألبانيا مع عائلاتهم (familjet e tyre)." },
        { target: "Libri yt është interesant, por makina ime është më e shpejtë.", ar: "كتابك (Libri yt) ممتع، ولكن سيارتي (makina ime) أسرع." },
      ],
      mistakes: [
        { wrong: "nëna im / makina i tij (استعمال ملكية المذكر لاسم مؤنث).", right: "nëna ime / makina e tij.", whyAr: "الأسماء المؤنثة المفردة تأخذ ime (لي) وأداة الوصل e (له/لها: e tij / e saj)." },
      ],
      quiz: [
        {
          promptAr: "أي خيار صحيح لـ (حقيبتُها الجديدة: çantë = حقيبة مؤنثة، e re = جديدة)؟",
          options: ["çanta e saj e re", "çanta i saj e re", "çantë ime i ri", "çanta e tij i re"],
          answerIndex: 0,
          explanationAr: "çantë مؤنث؛ في المعرفة تصبح çanta وتتبعها e saj (لها) و e re (جديدة).",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "sq-a2-subjunctive-te-and-future",
      level: "A2",
      titleAr: "المنصوب الساحر (mënyra lidhore: të + مضارع) وصياغة المستقبل بـ (do të + مضارع)",
      titleTarget: "Mënyra lidhore ('të + folje') dhe koha e ardhme ('do të')",
      summaryAr: "تستعيض الألبانية الفصحى (التوسكية) عن المصدر بصيغة المنصوب **(të + مضارع)** بعد الرغبة والوجوب والاستطاعة (dua të shkoj = أريد أن أذهب)؛ ومن نفس الجذر تصوغ المستقبل بإضافة **(do të + مضارع)** لجميع الضمائر!",
      formulas: [
        { labelAr: "المستقبل الموحد لجميع الضمائر (do të + مضارع مصرف)", pattern: "Unë do të shkoj (سأذهب) · Ti do të shkosh (ستذهب) · Ai do të shkojë (سيذهب — لاحظ -jë في 3sg للمنصوب!)" },
        { labelAr: "التغييرات الثلاثة الصغرى في المنصوب (بعد të فقط في 2sg و 3sg!)", pattern: "فئة -oj: (ti) të punosh, (ai) të punojë! · فئة الساكن: (ti) të flasësh, (ai) të flasë · jam → të jem, të jesh, të jetë!" },
        { labelAr: "الوجوب غير الشخصي (duhet të) والقدرة (mund të) والنفي بـ (mos)", pattern: "Duhet të iki (يجب أن أذهب) · Mund të hyj? (أيمكنني الدخول؟) · Mos harro! (لا تنسَ — نفي المنصوب بـ mos!)" },
      ],
      explanationAr: [
        "نقطتان جوهريتان في تصريف المنصوب (lidhore) وراء (të): الضمائر الأربعة (unë, ne, ju, ata) لا تتغير عن الحاضر العادي! فقط المفرد الثاني (ti) يأخذ **-sh** (të punosh, të shkosh, të kesh)، والمفرد الثالث (ai/ajo) يأخذ **-ë / -jë** (të punojë, të shkojë, të ketë)!",
        "تذكّر أيضاً أن نفي المنصوب يستخدم دائماً **(mos)** لا (nuk): Dua të mos harrosh (أريد ألا تنسى)؛ بينما نفي المستقبل يستخدم (nuk do të): Nuk do të vij nesër (لن آتي غداً)!",
      ],
      examples: [
        { target: "Nesër do të shkojmë në Durrës, sepse duam të shohim detin.", ar: "غداً سنذهب إلى دوريس (do të shkojmë)، لأننا نريد أن نرى البحر (duam të shohim)." },
        { target: "Ai nuk do të mund të vijë sot, por duhet të punojë nga shtëpia.", ar: "لن يستطيع أن يأتي اليوم (nuk do të mund të vijë ← لاحظ vijë بـ ë في 3sg!)، بل يجب أن يعمل من البيت." },
      ],
      mistakes: [
        { wrong: "Ai do të shkon nesër / Dua të nuk shkoj.", right: "Ai do të shkojë nesër / Nuk dua të shkoj (أو Dua të mos shkoj).", whyAr: "بعد të في الغائب المفرد يتحوّل الفعل من shkon إلى صيغة المنصوب shkojë؛ والمنصوب يُنفى بـ mos لا nuk." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تترجم بدقة (سوف تسكنُ هي في تيرانا العام القادم: banoj = يسكن)؟",
          options: ["Vitin e ardhshëm ajo do të banojë në Tiranë.", "Vitin e ardhshëm ajo do të banon në Tiranë.", "Vitin e ardhshëm ajo të banoj në Tiranë.", "Vitin e ardhshëm ajo nuk banon."],
          answerIndex: 0,
          explanationAr: "المستقبل يستخدم do të مع صيغة المنصوب للغائبة المفردة (-jë) ← do të banojë.",
        },
      ],
    },
    {
      id: "sq-a2-five-cases-and-prepositions",
      level: "A2",
      titleAr: "الحالات الإعرابية الخمس (rasat) وحروف الجر: مَنْ يأخذ المعرفة ومَنْ يأخذ النكرة!",
      titleTarget: "Pesë rasat e emrit dhe parafjalët (emërore, kallëzore, gjinore, dhanore, rrjedhore)",
      summaryAr: "الحالات الخمس هي: المرفوع، المفعول به (kallëzore: -n/-ën/-in)، المضاف والمجرور (gjinore/dhanore: تشتركان في النهاية -t/-s/-it/-ës!)، والظرفي المصدر (rrjedhore: -sh في الجمع النكرة)؛ وعجيبُ الألبانية أن أغلب حروف الجر تأخذ **حالة الرفع** أو **الـ rrjedhore**!",
      formulas: [
        { labelAr: "المفعول به المعرّف (Kallëzore: -n / -in / -un / -ën)", pattern: "Shoh librin (أرى الكتابَ!) · Shoh vajzën (أرى البنتَ!) · Takova mikun (قابلتُ الصديقَ)" },
        { labelAr: "أغلب حروف الجر الأساسية (në, me, pa, për, mbi, nën) تأخذ Kallëzore!", pattern: "në shkollë (نكرة — لا تتغير!) ↔ në shkollën e re (معرفة — تأخذ -n!) · me makinë / me makinën e tij" },
        { labelAr: "حروف الجر بـ (emërore المرفوعة!): nga (من)، te/tek (عند)!", pattern: "Vij nga Shqipëria (جئتُ من ألبانيا — مرفوعة الشبيهة بـ Shqipëria!) · Jam te mjeku (أنا عند الطبيب — mjeku مرفوعة!)" },
      ],
      explanationAr: [
        "نقطة فارقة مذهلة تسهّل الإعراب الألباني فوراً: حرفا **(nga = من)** و**(te / tek = عند/إلى بيت)** هما الأشهر وتتبعهما الكلمة في حالة **الرفع (emërore)** كما حفظتها في جدول A1: nga puna (من العمل)، nga Tirana (من تيرانا)، te motra (عند أختي)! أما **(në = في/إلى)**، و**(me = مع/بـ)**، و**(për = من أجل/عن)** فتأخذ حالة **المفعول به (kallëzore)**، وهي في النكرة مطابقة للرفع، وفي المعرفة تضاف إليها مجرد (-n / -ën)!",
        "أما الإضافة (libri **i djalit** = كتابُ الولد، dera **e shtëpisë** = بابُ البيت) فتستخدم الداتيف/الغينيتيف مع أداة الوصل المناسبة للاسم المملوك!",
      ],
      examples: [
        { target: "Po vij nga qyteti dhe po shkoj te miku im me autobus.", ar: "أنا قادم من المدينة (nga + رفع: qyteti) وذاهب إلى عند صديقي (te + رفع: miku im) بالباص (me + نكرة: autobus)." },
        { target: "Ky është çelësi i makinës sime, dhe po e hap derën.", ar: "هذا مفتاحُ سيارتي (gjinore: i makinës sime)، وأنا أفتح البابَ (kallëzore: derën)." },
      ],
      mistakes: [
        { wrong: "Vij nga Tiranën / Jam te mjekun (وضع المفعول به بعد nga و te).", right: "Vij nga Tirana / Jam te mjeku.", whyAr: "حرفا الجر nga و te يأخذان دائماً حالة الرفع (Emërore)، عكس në و me اللتين تأخذان Kallëzore." },
      ],
      quiz: [
        {
          promptAr: "أي خيار صحيح ومطابق نحواً لجملة (أقرأ رسالةً من صديقتي: letër = رسالة، shoqe = صديقة)؟",
          options: ["Po lexoj letrën e shoqes sime.", "Po lexoj letra i shoqes sime.", "Po lexoj letrën te shoqes.", "Po lexoj letër e shoqe."],
          answerIndex: 0,
          explanationAr: "الرسالة مفعول به معرف (letrën)، ثم أداة الوصل المؤنثة e + المضاف إليه shoqes sime.",
        },
      ],
    },
    {
      id: "sq-a2-past-tense-aorist-vs-imperfect",
      level: "A2",
      titleAr: "الماضي المكتمل (e kryera e thjeshtë: punova, bëra, shkova) والماضي الناقص (e pakryera: punoja)",
      titleTarget: "Koha e shkuar: e kryera e thjeshtë (aoristi) dhe e pakryera",
      summaryAr: "تفرّق الألبانية بوضوح بين الماضي المكتمل التام للحدث المنجز (e kryera e thjeshtë: punova = عملتُ، bleva = اشتريتُ، erdha = جئتُ)، والماضي الناقص للعادة أو الخلفية المستمرة (e pakryera: punoja = كنتُ أعمل)!",
      formulas: [
        { labelAr: "الماضي المكتمل للنوع القياسي (-oj → -ova)", pattern: "punova, punove, punoi (عملَ), punuam, punuat, punuan · shkova (ذهبتُ), shkove, shkoi, shkuam..." },
        { labelAr: "أهم الأفعال الشاذة المحورية في الماضي المكتمل", pattern: "jam → qeshë · kam → pata · vij (يأتي) → erdha, erdhe, erdhi! · shoh → pashë · jap → dhashë · them → thashë · bëj → bëra" },
        { labelAr: "الماضي الناقص (e pakryera) للاستمرار والعادة في الماضي", pattern: "punoja (كنتُ أعمل), punoje, punonte, punonim, punonit, punonin · isha (كنتُ) · kisha (كان عندي)" },
      ],
      explanationAr: [
        "رغم أن الأفعال الأكثر دوراناً (مثل erdha = جئتُ، pashë = رأيتُ، dhashë = أعطيتُ، thashë = قلتُ) جذورها غير قياسية، فإن نهايات الجمع دائماً منتظمة وبسيطة (-më / -të / -në): erdhëm، erdhët، erdhën!",
        "وبينما يسأل الماضي المكتمل «ماذا حدثَ يومَ كذا؟» (Dje pashë një film)، يصف الماضي الناقص «كيف كانت الحالة أو العادة؟» (Kur isha i vogël, luaja shah = عندما كنتُ صغيراً كنتُ ألعب الشطرنج؛ Po lexoja kur erdhi ai = كنتُ أقرأ حين جاء)!",
      ],
      examples: [
        { target: "Dje shkova në muze, pashë piktura të bukura dhe bleva një libër.", ar: "أمس ذهبتُ إلى المتحف (shkova)، ورأيتُ لوحاتٍ جميلة (pashë)، واشتريتُ كتاباً (bleva)." },
        { target: "Ndërsa po haja darkë, telefoni ra papritur.", ar: "بينما كنتُ أتناول العشاء (po haja ماضٍ ناقص مستمر)، رنّ الهاتف فجأة (ra ماضٍ مكتمل)." },
      ],
      mistakes: [
        { wrong: "Dje shkoja në kinema një herë (استخدام الناقص لحدث تام واحد محدد).", right: "Dje shkova në kinema.", whyAr: "الحدث المنجز المحدد في الماضي يستخدم e kryera e thjeshtë (shkova)، لا الناقص (shkoja)." },
      ],
      quiz: [
        {
          promptAr: "ما الماضي المكتمل للفعل (vij = يأتي) مع الضمير (نحن: Ne)?",
          options: ["erdhëm", "vijmë", "vinim", "shkuam"],
          answerIndex: 0,
          explanationAr: "الجذر الماضي الشاذ من vij هو erdh-، وفي الجمع المتكلم يأخذ -ëm ← Ne erdhëm.",
        },
      ],
    },
    {
      id: "sq-a2-short-clitic-pronouns-and-doubling",
      level: "A2",
      titleAr: "الضمائر القصيرة وتضاعف المفعول الإلزامي في الألبانية (më, të, e, i, na, ju + ia/ma!)",
      titleTarget: "Trajtat e shkurtra të përemrave dhe bashkimi i tyre ('ma', 'ta', 'ia')",
      summaryAr: "كما في عائلتها البلقانية، تأتي الضمائر القصيرة قَبْل الفعل (E shoh = أراه، Më jep = يعطيني)، وعند اجتماع داتيف + أكوزاتيف يندمجان في كلمة قصيرة واحدة سحرية: (më + e = **ma**)، (i + e = **ia**)، (na + e = **na e**)!",
      formulas: [
        { labelAr: "الضمائر القصيرة المنفردة قَبْل الفعل", pattern: "Дاتيف: më, të, i, na, ju, u (لي، لك، له/لها، لنا، لكم، لهم!) · أكوزاتيف: më, të, e, na, ju, i (ني، ك، ه/ها، نا، كم، هم/هن!)" },
        { labelAr: "الجدول السحري لاندماج ضميرين (داتيف + أكوزاتيف 'e/i')", pattern: "më + e → ma (لي إياه!) · të + e → ta · i/u + e → ia (له/لهم إياه!) · i + i → ia (لهم إياهم)" },
        { labelAr: "التضعيف الإلزامي للمفعول غير المباشر!", pattern: "I dhashë librin djalit (أعطيتُ الكتابَ للولد — لا بد من i قبل الفعل لتكرار djalit!) · Ia dhashë librin (أعطيتُه إياه)" },
      ],
      explanationAr: [
        "نقطة فارقة أساسية في الألبانية: وجود الضمير القصير (i أو u) قَبْل الفعل في كل جملة تحتوي على مفعول غير مباشر (داتيف)! فلا تقول أبداً *Dhashë djalit*؛ بل يجب وضع الداتيف القصير أمام الفعل: **I** dhashë djalit (للمفرد) و**U** thashë miqve (قلتُ للأصدقاء — للجمع)!",
        "وإذا كان المفعول المباشر أيضاً حاضراً أو معروفاً، يندمج الضميران في المقطوعة البديعة: **Ia** tregova historinë (حكيتُ له القصة)، **Ma** jep librin! (أعطِني الكتابَ!).",
      ],
      examples: [
        { target: "A ma jep librin tënd, të lutem? — Po, ta jap menjëherë!", ar: "هل تعطيني إياه (ma من më+e) كتابَك من فضلك؟ — نعم، أعطيك إياه (ta من të+e) فوراً!" },
        { target: "U shkrova një mesazh të gjithë shokëve dhe ia dërgova edhe mësuesit.", ar: "كتبتُ رسالةً لكل الأصدقاء (U shkrova للجمع!) وأرسلتُها أيضاً للمعلم (ia = i+e للغائب المفرد!)." },
      ],
      mistakes: [
        { wrong: "Dhashë librin mësuesit (إغفال الضمير القصير المضاعف i أمام الفعل).", right: "Ia dhashë librin mësuesit (أو I dhashë një libër mësuesit).", whyAr: "الألبانية تُلزم بمضاعفة المفعول لأجله (الداتيف) عبر i (مفرد) أو u (جمع) قَبْل الفعل دائماً." },
      ],
      quiz: [
        {
          promptAr: "ما الناتج القياسي لاندماج ضميري (i = له/لها + e = إياه) قبل الفعل (tregoj = يحكي/يري)؟",
          options: ["ia (Ia tregoj)", "ie (Ie tregoj)", "ma (Ma tregoj)", "ua (Ua tregoj)"],
          answerIndex: 0,
          explanationAr: "اندماج الداتيف المفرد/الجمع الغائب مع المفعول المباشر (e/i) يصنع دائماً ia (ia tregoj).",
        },
      ],
    },
    {
      id: "sq-a2-imperative-and-comparison",
      level: "A2",
      titleAr: "الأمر والنهي (Mos + أمر!)، وتركيب المقارنة والتفضيل (më + صفة + se / më i miri)",
      titleTarget: "Mënyra urdhërore, ndalimi ('Mos') dhe shkallët e mbiemrit",
      summaryAr: "تصنع الألبانية المقارنة بوضع كلمة (më = أكثر) قبل الصفة و(se / sesa = من)، والتفضيل الأعلى بوضع أداة التعريف على الصفة أو (më i ... në/nga të gjithë)؛ والنهي يضع (Mos) قَبْل الأمر مباشرةً!",
      formulas: [
        { labelAr: "الأمر المفرد والجمع والنهي بـ (Mos)", pattern: "Fol! / Flisni! (تكلّم/تكلّموا) · Eja! / Ejani! (تعال/تفضلوا) · Mos harro! / Mos u shqetësoni! (لا تقلقوا!)" },
        { labelAr: "التشابه الحميم بالضمير الملتصق في الأمر: (أعطني = Më jep vs Jepmë!)", pattern: "Shkruajmë? ← Na jep! · Trego**ma**! (أرِني إياه — يلتحق الضمير القصير بآخِر فعل الأمر!)" },
        { labelAr: "المقارنة والتفضيل (më + صفة + se)", pattern: "ky është më i mirë se ai (هذا أفضل من ذاك) · Tirana është qyteti më i madh (تيرانا هي المدينة الأكبر!)" },
      ],
      explanationAr: [
        "انتبه لحيلة الضمائر القصيرة مع الأمر: في الأمر المثبت، يقفز الضمير القصير **من أمام الفعل إلى آخره** ملتحماً به ككلمة واحدة: **Më trego**؟ (مرفوضة للأمر المثبت؛ الصحيح: **Tregomë!** أو **Ma trego!** تبقى أماماً أحياناً في الدارج، لكن الفصحى تلصقها بالآخر: **Jepma! = أعطني إياه**، **Merre! = خُذه**، **Uluni! = اجلسوا** من ulem)؛ أما في النهي مع (Mos) فيعود الضمير أمام الفعل فوراً: **Mos ma jep!** (لا تعطني إياه)، **Mos u ul!**!",
        "وفي التفضيل الأعلى، تظل الصفة متأخرة بعد الاسم المعرّف: libri më i bukur (الكتاب الأجمل).",
      ],
      examples: [
        { target: "Ejani brenda dhe uluni! Mos u shqetësoni për asgjë!", ar: "تفضلوا بالدخول واجلسوا (uluni بتلحق u في الآخر)! ولا تقلقوا بشأن أي شيء (Mos u shqetësoni بعودة u للأمام مع Mos)!" },
        { target: "Shqipja është një nga gjuhët më të vjetra dhe më interesante në Evropë.", ar: "الألبانية واحدة من أقدم اللغات وأكثرها إثارةً للاهتمام (më të vjetra — تذكّر të لجمع الصفة في حالة Rrjedhore/بعد nga!) في أوروبا." },
      ],
      mistakes: [
        { wrong: "Mos uleni! (بالالتصاق مع Mos) أو *Shumë më mirë se* بإبقاء të خطأً.", right: "Mos u ulni! (الضمير u يسبق الفعل بعد Mos).", whyAr: "в الأمر المنفي بـ Mos يعود الضمير القصير إلى قَبْل الفعل (Mos u ul / Mos e hap)." },
      ],
      quiz: [
        {
          promptAr: "أي خيار صحيح ومضبوط لـ (لا تقلقوا من فضلكم: shqetësohem = يقلق، ju = أنتم)؟",
          options: ["Mos u shqetësoni!", "Mos shqetësohuni!", "Shqetësoni mos!", "Nuk u shqetësoni!"],
          answerIndex: 0,
          explanationAr: "النهي يبدأ بـ Mos، ويتلوه الضمير الانعكاسي القصير u، ثم الفعل الجمعي shqetësoni.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "sq-b1-present-perfect-and-past-compound",
      level: "B1",
      titleAr: "الماضي التام الخبَري (e kryera: kam + اسم المفعول) وأهم أسماء المفعول (pjesorja)",
      titleTarget: "Koha e kryer ('kam + pjesore') dhe pjesorja e foljeve",
      summaryAr: "يتألف الماضي التام (e kryera) من فعل (kam + اسم المفعول الثابت لا يتغير!)، وهو زمن حيّ جداً في الحديث الألباني اليومي للأحداث التي لها أثر أو خبرة، وكذلك مع الأفعال الانعكاسية يستخدم المساعد (jam + u + اسم مفعول)!",
      formulas: [
        { labelAr: "التكوين التام العادي (kam + اسم المفعول الثابت)", pattern: "Kam punuar (عملتُ/قد عملتُ) · Ke parë (رأيتَ/هل رأيت) · Kanë ardhur (قد جاؤوا!) · S'kam qenë kurrë (لم أكن قط!)" },
        { labelAr: "المفاجأة القواعدية في التام الانعكاسي والمجهول: (jam في محل kam؟ لا: jam + [u في المجهول؟] لا: *jam larë* فقط دون u!)", pattern: "Jam zgjuar herët (استيقظتُ باكراً!) · Jemi takuar dje (التقينا أمس! — تام انعكاسي يأخذ jam بدون u!!)" },
        { labelAr: "نموذج مقارنة: الماضي التام المباشر الانعكاسي vs المجهول", pattern: "U zgjova (ماضٍ مكتمل بسيط مع u) ↔ Jam zgjuar (ماضٍ تام مع jam، تسقط u!)" },
      ],
      explanationAr: [
        "نقطة فارقة جداً وممتازة في الألبانية: الأفعال الانعكاسية والمبنية للمجهول (التي تنتهي بـ -em / -hem مثل lahem = أغتسل، takohem = ألتقي، zgjohem = أستيقظ) تأخذ في الماضي البسيط أداة **(u)** قَبْل الفعل (U takuam = التقينا)؛ لكنها في الماضي التام مع (jam) **تُبدّل (kam) بـ (jam) وتُسقط (u)!** فنقول: **Jemi takuar** (لقد التقينا)، **Jam lodhur** (لقد تعبتُ)!",
        "تذكّر أن اسم المفعول (pjesorja) في الألبانية لا يتغيّر أبداً بتغير الجنس ولا العدد: Ai ka shkuar، Ajo ka shkuar، Ata kanë shkuar!",
      ],
      examples: [
        { target: "A ke qenë ndonjëherë në Shkodër? — Po, kam shkuar dy herë dhe më ka pëlqyer shumë.", ar: "هل سبق لك أن كنتَ في شكودرا (A ke qenë)؟ — نعم، ذهبتُ مرتين وأعجبتني جداً (më ka pëlqyer)." },
        { target: "Jam zgjuar në gjashtë, por jam lodhur shpejt sepse kemi ecur shumë.", ar: "استيقظتُ في السادسة (Jam zgjuar بدون u!)، ولكنني تعبتُ سريعاً (jam lodhur) لأننا مشينا كثيراً (kemi ecur)." },
      ],
      mistakes: [
        { wrong: "Kam lodhur / Jam u takuar (خلط المساعد kam مع فعل انعكاسي، أو إقحام u بعد jam).", right: "Jam lodhur / Jemi takuar.", whyAr: "التام للأفعال الانعكاسية والمجهولة يستعمل jam بدل kam ويسقط u تماماً." },
      ],
      quiz: [
        {
          promptAr: "أي صيغة تام صحيحة للفعل الانعكاسي (nisem = ينطلق/يغادر، مع نحن: Ne)?",
          options: ["Jemi nisur.", "Kemi nisur.", "Jemi u nisur.", "U nisur kemi."],
          answerIndex: 0,
          explanationAr: "الفعل الانعكاسي في التام يأخذ المساعد jam المصرف (jemi) + اسم المفعول الثابت (nisur) بدون u.",
        },
      ],
    },
    {
      id: "sq-b1-relative-clauses-qe-i-cili",
      level: "B1",
      titleAr: "الجمل الموصولة الألبانية: (që = الذي/التي الثابتة) vs (i cili / e cila المعربة الرسمية)",
      titleTarget: "Fjalitë përcaktore ('që' dhe 'i cili / e cila')",
      summaryAr: "الرابطة (që) أداة وصل ثابتة غير متغيرة في الحديث والكتابة السلسة لكل الأجناس والأعداد؛ بينما تُستخدم (i cili / e cila) في النصوص الرسمية وبعد حروف الجر لتجنّب أي غموض إعرابي!",
      formulas: [
        { labelAr: "الرابطة الموصولة السريعة (që) + ضمير عائد عند اللزوم!", pattern: "Libri që po lexoj (الكتاب الذي أقرؤه!) · Njeriu që më ndihmoi (الشخص الذي ساعدني) · Filmi që e pashë dje (تكرار المفعول بالضمير e!)" },
        { labelAr: "الرابطة المعربة الرسمية (i cili / e cila / të cilët) خاصة بعد حروف الجر!", pattern: "Qyteti në të cilin banoj (المدينة التي أسكن فيها!) · Vajza me të cilën fola (الفتاة التي تحدثتُ معها!)" },
        { labelAr: "الملكية الموصولة (i cilit / së cilës = whose)", pattern: "Shkrimtari, romani i të cilit u përkthye (الكاتبُ الذي تُرجمت روايتُه)" },
      ],
      explanationAr: [
        "نقطة مقارنة بديعة قريبة جداً من العربية: عندما يكون الموصوفُ مفعولاً به أو مجروراً أو مالكاً مع **(që)** التي لا تتغير، تُضيف الألبانية ضميراً عائداً قصيراً داخل الصلة كما في العربية («الكتاب الذي قرأتُـ**ه**» ← Libri që **e** lexova؛ «الرجل الذي أعطيتُـ**ه**» ← Burri që **i** dhashë)! ",
        "أما مع حروف الجر (في، مع، من أجل)، فلا تصح *(në që)* أبداً؛ بل يجب استعمال المعربة الرسمية: **në të cilin / në të cilën** (حيث تأخذ تاء الوصل të وتتغير بحسب جنس الاسم قبلها) أو كلمة **(ku = حيث)** للمكان!",
      ],
      examples: [
        { target: "Kjo është shkolla ku (أو në të cilën) kam mësuar gjuhën shqipe.", ar: "هذه هي المدرسة التي تعلّمتُ فيها اللغة الألبانية (në të cilën مؤنث للمدرسة!)." },
        { target: "Miku që më telefonoi dje dhe librat që i bleva janë shumë të rëndësishëm.", ar: "الصديقُ الذي اتصل بي أمس (që më) والكتبُ التي اشتريتها (që i bleva) مهمون جداً." },
      ],
      mistakes: [
        { wrong: "Qyteti në që banoj / Shtëpia me që jetoj (استخدام حرف الجر قبل që).", right: "Qyteti në të cilin banoj (أو ku banoj).", whyAr: "الأداة që لا تقبل حروف الجر قبلها؛ بعد حروف الجر تُستخدم حتماً أداة الوصل المعربة i cili / e cila." },
      ],
      quiz: [
        {
          promptAr: "أي خيار صحيح ومضبوط لـ (الصديق الذي سافرتُ معه: miku مذكر، me = مع، udhëtova = سافرت)?",
          options: ["Miku me të cilin udhëtova.", "Miku me që udhëtova.", "Miku me të cilën udhëtova.", "Miku i cili me udhëtova."],
          answerIndex: 0,
          explanationAr: "بعد حرف الجر me لا بد من i cili؛ ولأن miku مذكر وفي حالة Kallëzore يصبح me të cilin.",
        },
      ],
    },
    {
      id: "sq-b1-conditionals-nese-po-te-conditional",
      level: "B1",
      titleAr: "الشرط الحقيقي (nëse / po qe se) والشرط الافتراضي والتهذب (do të + ماضٍ ناقص!)",
      titleTarget: "Fjalitë kushtore ('nëse', 'po të') dhe mënyra kushtore ('do të + e pakryera')",
      summaryAr: "الشرط الواقعي يستخدم (nëse = إذا)؛ والشرط التخيلي والتهذب الرفيع (mënyra kushtore = would) يصاغ بصورة ذكية ومتناسقة بوضع **(do të + الماضي الناقص)**: (Do të doja = أودّ!)، (Po të kisha kohë, do të vija = لو كان عندي وقت لجئتُ)!",
      formulas: [
        { labelAr: "الشرط الواقعي (nëse + حاضر/ماضٍ/مستقبل)", pattern: "Nëse ke kohë, eja! (إذا كان لديك وقت، تعال!) · Nëse bie shi, do të rrimë brenda" },
        { labelAr: "الشرط التخيلي (Po të + ماضٍ ناقص ... do të + ماضٍ ناقص!)", pattern: "Po të kisha para, do të udhëtoja (لو كان لدي مال لسافرتُ!) · Sikur ta dija! (لو كنتُ أعلم!)" },
        { labelAr: "التلطف المهذب بـ (do të + ماضٍ ناقص)", pattern: "Do të doja një kafe (أودّ قهوةً!) · A do të mundnit të më ndihmonit? (هل يمكنكم مساعدتي؟)" },
      ],
      explanationAr: [
        "نظام زمني واضح كالنور: قارن (do të + مضارع = مستقبل: Do të shkoj = سأذهب) مع (do të + ماضٍ ناقص = شرطي وتهذيب: Do të shkoja = لَذهبتُ / أودّ أن أذهب)! هذه الهندسة الثنائية بالغة اليسر والجمال.",
        "وانتبه لأداة الشرط الافتراضي الأقصر والأكثر أناقة: **(po të)** تأتي مباشرة أمام الفعل الماضي الناقص، مثل: Po të isha në vendin tënd (لو كنتُ مكانك)، وربما يسبقه الضمير في (po ta dija = po të + e = لو كنتُ أعرف ذلك!).",
      ],
      examples: [
        { target: "Do të doja të rezervoja një dhomë për dy net, nëse është e mundur.", ar: "أودّ (Do të doja) أن أحجز غرفةً لليلتين، إذا كان ذلك ممكناً (nëse)." },
        { target: "Po të kishim më shumë kohë, do të vizitonim edhe jugun e Shqipërisë.", ar: "لو كان لدينا وقت أكثر (Po të kishim)، لَزُرنا أيضاً جنوبَ ألبانيا (do të vizitonim)." },
      ],
      mistakes: [
        { wrong: "Po të kam kohë, do të vija (عدم توافق الزمنين أو وضع të بعد nëse كـ *Nëse të kisha*).", right: "Po të kisha kohë, do të vija (أو Nëse kam kohë, do të vij).", whyAr: "أداة الشرط الخيالي po të تأخذ الماضي الناقص، بينما nëse لا تأخذ të بعدها في الشرط الحاضر." },
      ],
      quiz: [
        {
          promptAr: "كيف تصيغ عبارة التمني واللطف الرفيع في مطعم (أودُّ كوباً من الماء: dua → doja في الناقص)?",
          options: ["Do të doja një gotë ujë.", "Do të dua një gotë ujë.", "Po të doja një gotë ujë.", "Kam dashur një gotë ujë."],
          answerIndex: 0,
          explanationAr: "أسلوب التلطف الشرطي (Kushtore) يُبنى بـ do të + الماضي الناقص (doja).",
        },
      ],
    },
    {
      id: "sq-b1-non-active-passive-voice-u",
      level: "B1",
      titleAr: "البناء للمجهول والانعكاس والسببية غير الإرادية (Forma joveprore: -hem/-em و u)",
      titleTarget: "Forma joveprore (pësoja dhe vetvetore): '-em/-hem' dhe 'u'",
      summaryAr: "الفعل غير الفاعل (Joveprore = مجهول أو انعكاسي أو متبادل أو تلقائي) يغيّر نهاياته في الحاضر من (-j/-ساكن) إلى (-hem/-em: laj يغسل → lahem أغتسل، hap يفتح → hapet ينفتح)، وفي الماضي البسيط يضع (u) قبل الجذر (u hap = فُتِحَ)!",
      formulas: [
        { labelAr: "حاضر غير الفاعل (-hem بعد صائت / -em بعد ساكن!)", pattern: "hap (يفتح) → hapem, hapesh, hapet (يُفتح!), hapemi, hapeni, hapen · laj → lahem, lahesh, lahet" },
        { labelAr: "ماضي غير الفاعل (u + فعل! لاحظ الغائب المفرد يسقط -i / يتحول!)", pattern: "U hap dera (فُتح البابُ!) · U takuam (التقينا!) · U lodha (تعبتُ!) · Libri u shkrua nga autori (كُتب الكتاب من قِبل المؤلف)" },
        { labelAr: "التمني في غير العادي أو التعابير اللاشخصية", pattern: "Si thuhet kjo shqip? (كيف يُقال هذا بالألبانية؟) · Duket se... (يبدو أن...)" },
      ],
      explanationAr: [
        "نقطة فارقة مهمة جداً: في الألبانية لا تحتاج لتكرار كلمة (veten = نفسي) للأفعال اليومية مثل يستيقظ (zgjohem)، يسرع (nxitohem)، يتذكر (kujtohem)، يملّ/يتعب (mërzitem / lodhem)؛ فكلها تنتمي لصيغة (-em / -hem) الحاضرة وصيغة (u + فعل) الماضية!",
        "تذكّر عند ذكر الفاعل الحقيقي في جملة مبنية للمجهول (مثل: بُني الجسرُ من قِبل المهندسين)، نستخدم حرف الجر **(nga)** + حالة الرفع (Emërore): Ura u ndërtua nga inxhinierët!",
      ],
      examples: [
        { target: "Këtu flitet shqip dhe dyqani hapet në orën tetë çdo mëngjes.", ar: "هنا يُتحدَّث بالألبانية (flitet مجهول حاضر) ويُفتح المتجر (hapet) في الثامنة كل صباح." },
        { target: "Ky roman i njohur u botua vitin e kaluar dhe u përkthye në dhjetë gjuhë.", ar: "نُشرت هذه الرواية المعروفة (u botua) العام الماضي وتُرجمت (u përkthye) إلى عشر لغات." },
      ],
      mistakes: [
        { wrong: "Dera hap në tetë (استعمال الصيغة المتعدية الفاعلة للباب ينفتح).", right: "Dera hapet në tetë.", whyAr: "انفتاح الباب من تلقاء نفسه أو دون ذكر الفاعل يقتضي الصيغة غير الفاعلة hapet (مجهول حاضر)." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تعني (أغلقُ البابَ في المساء: unë، مقابل: يُغلق البابُ في المساء: dera)?",
          options: ["Unë e mbyll derën / Dera mbyllet në mbrëmje.", "Dera mbyll në mbrëmje.", "Unë mbyllem derën.", "Dera u mbyllet."],
          answerIndex: 0,
          explanationAr: "الفاعل الشخصي يستخدم الصيغة الفاعلة mbyll، بينما الفاعل الخاضع (dera) يستخدم غير الفاعل mbyllet.",
        },
      ],
    },
    {
      id: "sq-b1-aspectual-po-gerund-duke-and-pa",
      level: "B1",
      titleAr: "الاستمرار اللحظي بـ (po)، والحال الجاري (duke + اسم مفعول) والنفي المصاحب (pa + اسم مفعول!)",
      titleTarget: "Aspekti vazhdues ('po'), përcjellorja ('duke + pjesore') dhe mohimi ('pa + pjesore')",
      summaryAr: "للتعبير عن استمرار الحدث هذه اللحظة تضع الأداة **(po)** مباشرة قَبْل الفعل الحاضر أو الناقص؛ ولجملة الحال («بينما هو يفعل») تضع **(duke + اسم مفعول)**؛ ولـ(«من دون أن يفعل») تضع **(pa + اسم مفعول)**!",
      formulas: [
        { labelAr: "الحاضر المستمر الآن (po + حاضر) والماضي المستمر (po + ناقص)", pattern: "Po punoj tani (أعمل الآن!) · Çfarë po bën? (ماذا تفعل الآن؟) · Po lexoja (كنتُ أقرأ)" },
        { labelAr: "جملة الحال (duke + pjesore = ...ـاً / بينما)", pattern: "Duke ecur në park, takova një mik (بينما كنتُ أمشي في الحديقة، قابلتُ صديقاً)" },
        { labelAr: "الحال المنفي (pa + pjesore = دون أن / قبل أن)", pattern: "Doli pa thënë asnjë fjalë (خرج دون أن يقول ولا كلمة!) · Pa mbaruar punën (قبل إنهاء العمل)" },
      ],
      explanationAr: [
        "ثنائي **(duke + اسم المفعول)** و**(pa + اسم المفعول)** من أسهل وأبسط قواعد الألبانية لأن اسم المفعول ثابت تماماً ولا يتغير أبداً مع الضمائر أو الأجناس! مثلاً: duke punuar (عاملاً/عاملين/عاملةً)، pa ngrënë (من دون أكل).",
        "وعند وجود ضمير قصير (e, më, u) في تركيب duke/pa، يدخل الضمير بين duke/pa وبين اسم المفعول: duke **e** parë (وهو يراه)، duke **u** larguar (وهو يبتعد)، pa **e** kuptuar (دون أن يفهمه)!",
      ],
      examples: [
        { target: "Po mësoj shqip dhe, duke lexuar gazeta çdo ditë, po e kuptoj më mirë.", ar: "أنا أتعلم الألبانية الآن (Po mësoj)، وبقراءة الصحف كل يوم (duke lexuar)، صرتُ أفهمها بشكل أفضل." },
        { target: "Ai u largua shpejt, pa e parë orën dhe pa na thënë mirupafshim.", ar: "غادر سريعاً، دون أن ينظر إلى الساعة (pa e parë) ودون أن يقول لنا وداعاً (pa na thënë)." },
      ],
      mistakes: [
        { wrong: "Duke fola me të... (وضع الفعل المصرف بدل اسم المفعول بعد duke).", right: "Duke folur me të...", whyAr: "القاعدة الثابتة أن duke وpa يتبعهما دائماً اسم المفعول (pjesorja: folur, shkuar, parë)." },
      ],
      quiz: [
        {
          promptAr: "كيف تترجم بأناقة ألبانية (لا تخرجْ دون أن تأخذ المعطف: pa + marr → marrë = يأخذ)؟",
          options: ["Mos dil pa marrë pallton!", "Mos dil duke marrë pallton!", "Mos dil pa merr pallton!", "Mos dil pa e merrte pallton!"],
          answerIndex: 0,
          explanationAr: "التركيب (بدون أن) يجمع pa + اسم المفعول marrë ← pa marrë pallton.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "sq-b2-admirative-mood-habitore",
      level: "B2",
      titleAr: "أعجوبة النحو الألباني: صيغة التعجب والمفاجأة (Mënyra habitore: Qenka! Paske ardhur!)",
      titleTarget: "Mënyra habitore (e tashmja dhe e kryera e habitores)",
      summaryAr: "تملك الألبانية صيغةً فعلية مستقلة تماماً تُسمى **Habitore** (الدهشة/المفاجأة/الميراتيفيتي)، وتُبنى بدمج **جذر اسم المفعول المختصر + تصريف (kam)** في الخلف! فتقول مندهشاً الآن: **Qenka shumë e bukur!** (واو، إنها جميلة جداً لم أتوقع ذلك!)!",
      formulas: [
        { labelAr: "حاضر الهابيتوري: (جذر اسم المفعول + kam/ke/ka/kemi/keni/kanë!)", pattern: "jam (qenë) → qenkam, qenke, qenka (إنه لَيكونُ!), qenkemi, qenkeni, qenkan!" },
        { labelAr: "أفعال يومية في الهابيتوري للدهشة المباشرة", pattern: "kam (pasur) → paskam, paske, paska! (يا للعجب لديّ/لديك!) · di (ditur) → ditka! (اتضح أنه يعرف!) · flas → folka!" },
        { labelAr: "الماضي المفاجئ (e kryera e habitores: paskam + اسم مفعول!)", pattern: "Paske ardhur herët! (أوه، لقد جئتَ باكراً يا للمفاجأة!) · Paska rënë borë! (لقد تساقط الثلج!)" },
      ],
      explanationAr: [
        "لا مثيل لهذه الصيغة إلا في البلغارية والتركية، لكن الألبانية جعلت لها **تصريفاً خاصاً في الكلمة الواحدة** بإدماج فعل الملكية (kam) في مؤخرة جذر اسم المفعول! تذوّق الفارق: **Është ftohtë** (الجو بارد — معلومة عادية) ↔ **Qenka ftohtë!** (يا إلهي، الجو بارد جداً — بمجرد أن تخرج وتتفاجأ بالصقيع!).",
        "تُستخدم أيضاً في الاستدلال غير المباشر وفي الأخبار والحكايات كصيغة رواية (بمعنى: اتضح أن / تبيّن أن): Paska qenë një gabim (تبيّن أنه كان خطأً).",
      ],
      examples: [
        { target: "Sa bukur qenka këtu! Nuk e dija që ky qytet paska kaq shumë histori.", ar: "يا إلهي كم هو جميل هنا (qenka)! لم أكن أعلم أن هذه المدينة تملك (paska) كل هذا التاريخ!" },
        { target: "Ua, paske mësuar shqipen shumë shpejt!", ar: "يا للمفاجأة، لقد تعلّمتَ الألبانية (paske mësuar) بسرعةٍ كبيرة!" },
      ],
      mistakes: [
        { wrong: "Ti qenke mësuar shqipen (وضع صيغة jam بدل kam كفعل مساعد في التام التعجبي).", right: "Ti paske mësuar shqipen (أو Ti qenke lodhur للانعكاسي!).", whyAr: "الماضي التام التعجبي يستخدم paskam/paske/paska للأفعال العادية وqenkam/qenke/qenka للأفعال الانعكاسية/المجهولة." },
      ],
      quiz: [
        {
          promptAr: "دخلتَ مطعماً لأول مرة وتذوقتَ الطعام فأدهشك طعمه اللذيذ جداً؛ ماذا تقول بأسلوب (Habitore)؟",
          options: ["Qenka shumë i shijshëm!", "Është shumë i shijshëm (خبر عادي بلا دهشة).", "Do të jetë i shijshëm.", "Ishte i shijshëm."],
          answerIndex: 0,
          explanationAr: "صيغة التعجب المفاجئ الفوري من jam في المفرد الغائب هي qenka (qen + ka).",
        },
      ],
    },
    {
      id: "sq-b2-optative-deshirore-and-blessings",
      level: "B2",
      titleAr: "صيغة الدعاء والتمني الأصيلة (Mënyra dëshirore: Rrofsh! Gëzofsh! Paç fat!)",
      titleTarget: "Mënyra dëshirore (bekimet, urimet dhe shprehjet tradicionale)",
      summaryAr: "إلى جانب الهابيتوري، تنفرد الألبانية بصيغة فعلية أخرى مستقلة للدعاء والتمني الحار (Optative = **dëshirore**) تنتهي غالباً بـ (-fsha / -fsh / -ftë أو -ça / -ç / -të): **Rrofsh!** (عِشتَ وطال عمرك!)، **Paç fat!** (حظاً سعيداً!)!",
      formulas: [
        { labelAr: "التكوين القياسي بـ (-fsh-/-ç-) في المفرد والجمع", pattern: "rroj → Rrofsh! (لتحيا!) · Rroftë Shqipëria! (لتحيا ألبانيا!) · gëzoj → E gëzofsh! (تتهنّى به / مبارك عليك!)" },
        { labelAr: "أشهر الأدعية والتمنيات اليومية", pattern: "Paç fat / shëndet! (أتمنى لك الحظ/الصحة من kam!) · Qofsh mirë! (عساك بخير من jam!) · Të lumshin duart! (سلمت يداك!)" },
      ],
      explanationAr: [
        "نسبة كبيرة من الدفء الاجتماعي الألباني تقوم على صيغة (Dëshirore): إذا اشترى صديقك سيارة أو بيتاً أو قميصاً، تقول له فوراً **(E gëzofsh!)** (لتهنأ به)؛ وإذا قدّم لك شخص خدمة تقول له **(Rrofsh!)** (أو بالجمع الاحترامي: **Rrofshi!**)؛ وإذا طبخ طعاماً شهياً: **(Të lumtë! / Të lumshin duart!)**.",
        "كذلك تحضر في الشروط التمنية والأمثال التراثية: Mos qoftë e vërtetë! (لا قدّر الله أن يكون صحيحاً!).",
      ],
      examples: [
        { target: "Urime për shtëpinë e re — e gëzofshi me shëndet e lumturi!", ar: "مبارك على البيت الجديد — تهنّوا به (e gëzofshi للجمع من gëzoj!) بصحة وسعادة!" },
        { target: "Faleminderit shumë për ndihmën, rrofsh e paç vetëm të mira!", ar: "شكراً جزيلاً على المساعدة، أطال الله عمرك (rrofsh) ولينعم عليك بالخيرات فقط (paç)!" },
      ],
      mistakes: [
        { wrong: "Rroj mirë! (استخدام الحاضر العادي بدل صيغة الدعاء dëshirore).", right: "Rrofsh! / Paç shëndet!", whyAr: "البركة والدعاء التلقائي في الألبانية يستلزمان صيغ المودال الدُّعائية (dëshirore)." },
      ],
      quiz: [
        {
          promptAr: "أي تعبير دُعائي صحيح تهنّئ به شخصاً اشترى هاتفاً أو كتاباً جديداً (gëzoj = يسعد/يهنأ به)؟",
          options: ["E gëzofsh!", "E gëzon!", "Qenka gëzuar!", "Duke gëzuar!"],
          answerIndex: 0,
          explanationAr: "صيغة الدعاء والتهنئة القياسية لشيء جديد يمتلكه المخاطَب هي E gëzofsh! (أو Të gëzofsh للمعاني المتعددة).",
        },
      ],
    },
    {
      id: "sq-b2-complex-connectors-and-purpose-clauses",
      level: "B2",
      titleAr: "الربط المنطقي المتكامل: الغرض (për të / që të)، الاستدراك (megjithëse / pavarësisht)، والسبب (sepse / meqenëse)",
      titleTarget: "Lidhëzat e përbëra: qëllimi, lejimi, shkaku dhe pasoja",
      summaryAr: "تصنع الألبانية الغرض المتطابق الفاعل بـ **(për të + اسم المفعول)** (أو بـ **që të + منصوب** لأي فاعل!)؛ والاستدراك بـ **(megjithëse / ndonëse + جملة)** أو **(pavarësisht nga + اسم)**؛ والتمهيد السببي بـ **(meqenëse / duke qenë se = بما أن)**!",
      formulas: [
        { labelAr: "الغاية والهدف (طريقتان أنيقتان)", pattern: "1) نفس الفاعل: Erdha për të studiuar (جئتُ لأدرسَ — për të + اسم مفعول!) · 2) لأي فاعل: Erdha që të flasim (جئتُ لكي نتحدث)" },
        { labelAr: "الاستدراك (megjithëse / ndonëse) vs (pavarësisht se / nga)", pattern: "Megjithëse binte shi, dolëm (رغم هطول المطر خرجنا) · Pavarësisht nga vështirësitë (بغض النظر عن الصعوبات!)" },
        { labelAr: "تمهيد السبب الأنيق (meqenëse / pasi)", pattern: "Meqenëse s'ke kohë, po e lëmë për nesër (بما أنه لا وقت لديك، نؤجله للغد)" },
      ],
      explanationAr: [
        "نقطة فارقة مريحة في الجملة التوسكية الفصحى: التراكيب الشبيهة بالمصدر باستخدام **për të + اسم مفعول** (مثل *për të jetuar* = للعيش، *për të punuar* = للعمل) و**me të + اسم مفعول** (= بمجرد أن: *Me të hyrë në dhomë* = بمجرد دخوله الغرفة!) شائعة جداً وتختصر جملاً طويلة بجمال فائق!",
        "تذكّر أن **sepse** (لأن) تأتي وسط الجملة لشرح سبب ما قيل؛ بينما تأتي **meqenëse** أو **pasi** (بما أن) في مفتتح الجملة تماماً.",
      ],
      examples: [
        { target: "Meqenëse trafiku ishte i rënduar, u nisa herët për të arritur në kohë.", ar: "بما أن المرور كان مزدحماً (Meqenëse)، انطلقتُ باكراً لأصلَ في الموعد (për të arritur)." },
        { target: "Megjithëse detyra ishte e ndërlikuar, ajo e përfundoi pavarësisht nga lodhja.", ar: "على الرغم من أن المهمة كانت معقدة (Megjithëse)، أنهتها بغض النظر عن التعب (pavarësisht nga)." },
      ],
      mistakes: [
        { wrong: "Erdha për të flas me ty (إقحام الفعل المصرف بعد për të).", right: "Erdha për të folur me ty (أو që të flas me ty).", whyAr: "التركيب për të يأخذ دائماً اسم المفعول (folur)؛ بينما që të يأخذ المضارع المنصوب (flas)." },
      ],
      quiz: [
        {
          promptAr: "ماذا يفيد التركيب الزمني المختصر (Me të mbaruar mbledhjen, dolëm)?",
          options: ["بمجرد انتهاء الاجتماع (حالما أنهينا الاجتماع)، خرجنا", "قبل أن يبدأ الاجتماع خرجنا", "دون أن ننهي الاجتماع خرجنا", "رغم انتهاء الاجتماع بقينا"],
          answerIndex: 0,
          explanationAr: "التركيب (me të + اسم مفعول) يعني (حالما / بمجرد أن يتم الفعل).",
        },
      ],
    },
    {
      id: "sq-b2-gerunds-participial-and-verbal-nouns",
      level: "B2",
      titleAr: "توليد المصادر الاسمية المحايدة والمؤنثة (të lexuarit / leximi) والصفات المشتقة",
      titleTarget: "Emrat foljorë ('të + pjesore', '-im') dhe mbiemrat e nyjshëm",
      summaryAr: "تحوّل الألبانية أي اسم مفعول إلى مصدر صريح بوضع أداة التعريف المحايدة قَبْلَه وبعده **(të lexuarit = القراءة)**، أو بالاشتقاق الحديث باللاحقة المذكرة **(-im: leximi = القراءة، zhvillimi = التطور)**!",
      formulas: [
        { labelAr: "المصدر المحايد الأصيل (të + اسم مفعول + [t في المعرفة!])", pattern: "Të mësuarit e gjuhëve (تعلّمُ اللغات!) · Të ecurit bën mirë për shëndetin (المشيُ مفيد للصحة)" },
        { labelAr: "الاشتقاق المألوف بـ (-im / -je)", pattern: "lexoj → lexim (قراءة) · punoj → punim · zhvilloj → zhvillim (تنمية) · marr → marrje (أخذ) · hyj → hyrje (دخول)" },
        { labelAr: "الصفات الناتجة عن اسم المفعول", pattern: "i shkruar (مكتوب) · e hapur (مفتوحة) · të lodhur (متعبون)" },
      ],
      explanationAr: [
        "نقطة فارقة ممتعة ومفيدة: الأسماء المصدرية بـ **(të ...-it)** تأخذ دائما أداة الوصل المؤنثة الجمع/المحايدة **(e)** في حالة الإضافة حتى وإن بدت مفردة: **Të folurit e tij** (حديثُه = كلامُه)، **Të menduarit kritik** (التفكير النقدي)!",
        "بينما تستعمل الصحافة والمقالات كثيراً صيغ **(-im)** و**(-je)** مثل: zgjidhje (حل)، pyetje (سؤال)، përgjigje (جواب)، arsimim (تعليم)، të cilat تأخذ حروف الجر بيسر بالغ.",
      ],
      examples: [
        { target: "Të lexuarit e librave dhe diskutimi i lirë zhvillojnë të menduarit kritik.", ar: "قراءةُ الكتب (Të lexuarit e...) والنقاشُ الحرّ ينمّيان التفكيرَ النقدي (të menduarit)." },
        { target: "Pas hyrjes në muze, gjetëm zgjidhjen e duhur për studimin tonë.", ar: "بعد الدخول إلى المتحف (hyrjes)، وجدنا الحلّ المناسب لدراستنا (studimin)." },
      ],
      mistakes: [
        { wrong: "Të lexuar e librave (إسقاط حرف -it من المصدر المعرف المحايد).", right: "Të lexuarit e librave.", whyAr: "المصدر المصنوع من (të + اسم مفعول) عند تعريفه وإضافته يأخذ اللاحقة -it (أو -ët) ليكتمل (të lexuarit)." },
      ],
      quiz: [
        {
          promptAr: "ما المصدر الصريح المُشتق بـ (-im) من الفعل (përdoroj / përdor = يستخدم)؟",
          options: ["përdorim (الاستخدام)", "përdortë", "duke përdorur", "përdorur"],
          answerIndex: 0,
          explanationAr: "اللاحقة -im تصوغ اسم العملية والمصدر المذكر المنتظم: përdorim (استخدام).",
        },
      ],
    },
    {
      id: "sq-b2-reported-speech-and-modals",
      level: "B2",
      titleAr: "النقل الكلامي بـ (se / që) والالتزام والاحتمال المعرفي (duhet të ketë / mund të jetë)",
      titleTarget: "Ligjërata e zhdrejtë dhe modaliteti epistemik",
      summaryAr: "ينقل الكلام الخبري بأداة (se) أو (që) دون فرض تغيير إجباري دائم للزمن إذا ظل صحيحاً؛ بينما يعبر الاستنتاج القوي والاحتمال المعرفي عن الماضي بتركيب **(duhet të ketë / jetë + اسم مفعول)**!",
      formulas: [
        { labelAr: "النقل الخبري بـ (se) vs النقل الطلبي بـ (të)", pattern: "Tha se do të vinte / se po vjen (قال إنه سيأتي / إنه قادم) ↔ Më tha të prisja këtu (طلب مني أن أنتظر هنا)" },
        { labelAr: "الاحتمال والاستنتاج المعرفي", pattern: "Ai duhet të jetë në shtëpi (لا بد أنه في البيت!) · Ai duhet të ketë harruar (لا بد وأنه قد نسي!) · Mund të ketë rënë shi (ربما أمطرت)" },
      ],
      explanationAr: [
        "البنية الذهبية للاستنتاج المعرفي في الألبانية واضحة وضوح الشمس: **duhet të + فعل** إذا دلت على الحاضر غير المشاهد فهي تعني «لا بد أن...» (Duhet të jetë i lodhur = لا بد أنه متعب)؛ وإذا جاء بعدها التام (ketë / jetë + اسم مفعول) فهي تستنتج ماضياً: **Duhet të ketë ardhur herët** (لا بد أنه قد وصل مبكراً)!",
        "وبينما تعطي (duhet të) نسبة ثقة تقارب 90%، تعطي **(mund të)** احتمالاً مفتوحاً (قد يكون / ربما): Mund të jetë e vërtetë (قد يكون صحيحاً).",
      ],
      examples: [
        { target: "Dritat janë të fikura; fqinjët duhet të kenë dalë ose duhet të jenë duke fjetur.", ar: "الأضواء مطفأة؛ لا بد أن الجيران قد خرجوا (duhet të kenë dalë) أو لا بد أنهم نائمون (duhet të jenë duke fjetur)." },
        { target: "Drejtori njoftoi se mbledhja do të shtyhej dhe na kërkoi të dërgonim raportet.", ar: "أعلن المدير أن الاجتماع سيؤجّل (se ... do të shtyhej) وطلب منا أن نرسل التقارير (të dërgonim)." },
      ],
      mistakes: [
        { wrong: "Ai duhet ka harruar (إسقاط të والماضي المنصوب ketë بعد duhet).", right: "Ai duhet të ketë harruar.", whyAr: "يجب اتباع duhet بأداة المنصوب të ثم صيغة المنصوب التام (ketë / jetë + اسم مفعول)." },
      ],
      quiz: [
        {
          promptAr: "ماذا تعني جملة (Rruga është e lagur; duhet të ketë rënë shi natën)?",
          options: ["الطريق مبلل؛ لا بد أن المطر قد هطل ليلاً (استنتاج)", "يجب أن تهطل الأمطار ليلاً", "لم تمطر الليلة الماضية", "نأمل أن تمطر غداً"],
          answerIndex: 0,
          explanationAr: "التركيب (duhet të ketë + اسم مفعول) يفيد الاستنتاج العقلي القوي بشأن حدث ماضٍ.",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "sq-c1-tosk-standard-vs-gheg-dialect",
      level: "C1",
      titleAr: "الإلمام بالازدواج اللهجي الألباني الكبير: الفصحى التوسكية (Tosk) مقابل الغيغية (Gegërisht)",
      titleTarget: "Shqipja standarde (toskërishtja) dhe dialekti gegë",
      summaryAr: "رغم أن المعيار الرسمي المكتوب (Gjuha standarde) يرتكز على اللهجة التوسكية الجنوبية، فإن نصف الألبان تقريباً (في شمال ألبانيا وكوسوفو) يتحدثون الغيغية في حياتهم اليومية؛ وأشهر فوارقها: **مصدر الـ me + اسم مفعول** بدلاً من (për të) و(ë → â/o، n → r في التوسك)!",
      formulas: [
        { labelAr: "فارق المصدر المحوري: توسك (فصحى: të + فعل) ↔ غيغ (me + فعل!)", pattern: "توسك: Dua të punoj / për të punuar ↔ غيغ: Du me punu! (أريد أن أعمل!) · Ka me ardhë (سيأتي!)" },
        { labelAr: "التناوب الصوتي التاريخي الشهير (n الغيغية ↔ r التوسكية: Rhotacism!)", pattern: "غيغ: Shqipni / venë (نبيذ) / rânë (رمل) / zâ (صوت) ↔ فصحى توسك: Shqipëri / verë / rërë / zë!" },
        { labelAr: "إسقاط نهاية اسم المفعول وتقصيرها في الغيغية", pattern: "توسك: punuar / shkuar / bërë ↔ غيغ: punu / shku / bâ!" },
      ],
      explanationAr: [
        "فهم قانون **التّراؤ (Rhotacism)** وحده يحل لغز مئات الكلمات عند زيارة بريشتينا أو شكودرا: كل نونٍ بين صائتين في الغيغية تقابلها راءٌ في الفصحى التوسكية (Shqipni ↔ Shqipëri، emën ↔ emër، dimën ↔ dimër، gjû ↔ gjuhë)!",
        "كذلك لاحظ أناقة وبساطة صيغة **(me + اسم مفعول)** الغيغية التي استعملها كبار الشعراء الكلاسيكيين مثل جييرج فيشتا وميجيني؛ ولكن في المقالات الرسمية والأخبار والامتحانات يجب الالتزام بالمعيار التوسكي (të / për të).",
      ],
      examples: [
        { target: "Standarde: «Çfarë do të bësh nesër? Dua të shkoj në shtëpi.» — Gegërisht: «Çka ki me bâ nesër? Du me shku n'shpi.»", ar: "الفصحى: «ماذا ستفعل غداً؟ أريد أن أذهب للبيت» — الغيغية المحكية في الشمال وكوسوفو (نفس البنية مع me + اسم مفعول مختصر!)." },
        { target: "Shkrimtarët klasikë të veriut e përdorën me mjeshtëri paskajoren me «me».", ar: "استخدم كتّاب الشمال الكلاسيكيون ببراعةٍ صيغةَ المصدر الغيغية المبدوءة بـ «me»." },
      ],
      mistakes: [
        { wrong: "Du me shkru raporton zyrtar (كتابة صيغة غيغية عامية في تقرير رسمي أو رسالة إدارية).", right: "Dua të shkruaj raportin zyrtar.", whyAr: "الوثائق الرسمية والكتابة الفصيحة في كل من ألبانيا وكوسوفو تعتمد الفصحى المعيارية المبنية على التوسكية." },
      ],
      quiz: [
        {
          promptAr: "ما المقابل الفصيح التوسكي للعبارة الغيغية الشمالية (Kam me punu = لديّ عمل / سأعمل)؟",
          options: ["Do të punoj / Kam për të punuar.", "Kam duke punuar.", "Qenkam punuar.", "Punofsha mirë."],
          answerIndex: 0,
          explanationAr: "المستقبل/الوجوب الغيغي بـ (kam me + اسم مفعول) يقابله في الفصحى التوسكية do të أو kam për të + اسم مفعول.",
        },
      ],
    },
    {
      id: "sq-c1-counterfactual-and-past-anterior",
      level: "C1",
      titleAr: "الشرط الامتناعي الافتراضي (Po të kisha pasur...) والماضي التام الأسبق (kisha + اسم مفعول)",
      titleTarget: "Mënyra kushtore e së shkuarës dhe koha më se e kryer",
      summaryAr: "يتشكل الماضي الأسبق (Më se e kryera) من (kisha / isha + اسم مفعول)، وهو الذي يدخل في الشرط الافتراضي غير المتحقق في الماضي: **(Po të kisha + اسم مفعول ... do të kisha + اسم مفعول)**!",
      formulas: [
        { labelAr: "الشرط الامتناعي في الماضي (لو كنتُ فعلتُ... لكنتُ فعلتُ)", pattern: "Po të kisha ditur më herët, do të kisha ardhur (لو كنتُ أعلم أبكر، لكنتُ قد جئتُ!)" },
        { labelAr: "الماضي الأسبق الانعكاسي بـ (isha + اسم مفعول)", pattern: "Kur mbërrita në stacion, treni ishte nisur tashmë (عندما وصلتُ المحطة، كان القطار قد انطلق بالفعل!)" },
        { labelAr: "تمني الماضي غير القابل للتغيير (Sikur të kisha...!)", pattern: "Sikur të mos e kisha humbur trenin! (يا ليتني لم أُفوّت القطار!)" },
      ],
      explanationAr: [
        "نقطة فارقة مهمة جداً في التناظر التام: تماماً كما تحوّل (kam) إلى (kisha) في الماضي الأسبق للأفعال الفاعلة، تتحوّل (jam) إلى **(isha)** للأفعال الانعكاسية والمجهولة! مثلاً: Po të **isha nisur** herët, nuk do të **isha vonuar** (لو انطلقتُ باكراً، لما تأخرتُ!).",
        "لاحظ كيف يسبق الضمير القصير (e/më/të/u) اسمَ المفعول عند اللزوم بعد (sikur të) أو (po të): Po ta (= të + e) kisha parë! (لو كنتُ رأيتُه!).",
      ],
      examples: [
        { target: "Po të më kishe telefonuar dje, do të kisha gjetur kohë për ty.", ar: "لو كنتَ قد اتصلتَ بي أمس (Po të më kishe telefonuar)، لكنتُ وجدتُ وقتاً لك (do të kisha gjetur)." },
        { target: "Kur u kthyem në qytet, muzeu i ri ishte hapur tashmë për vizitorët.", ar: "عندما عدنا إلى المدينة، كان المتحف الجديد قد افتُتح بالفعل (ishte hapur — ماضٍ أسبق مبني للمجهول!) للزوار." },
      ],
      mistakes: [
        { wrong: "Po të kisha nisur herët (استعمال kisha لفعل انعكاسي يأخذ jam/isha مثل nisem).", right: "Po të isha nisur herët.", whyAr: "الفعل الانعكاسي/غير الفاعل يستعمل في أزمنته المركبة jam/isha لا kam/kisha." },
      ],
      quiz: [
        {
          promptAr: "أي خيار يكمل الشرط الامتناعي الماضي: (لو لم تتأخر، لَما فاتتك المحاضرة: vonohem = يتأخر، humb = يُفوّت)؟",
          options: ["Po të mos ishe vonuar, nuk do ta kishe humbur leksionin.", "Po të mos kishe vonuar, nuk do ta humbësh.", "Nëse nuk vonohesh, nuk do të humbje.", "Sikur të jesh vonuar, do të humbisje."],
          answerIndex: 0,
          explanationAr: "vonohem انعكاسي فيأخذ ishe vonuar، وhumb متعدٍ فيأخذ ta (= të + e) kishe humbur.",
        },
      ],
    },
    {
      id: "sq-c1-polarity-indefinites-negative-concord",
      level: "C1",
      titleAr: "تطابق النفي المتعدد (askush nuk / asgjë nuk) وسلاسل الإبهام والتعميم (dikush, askush, kushdo)",
      titleTarget: "Mohimi i dyfishtë dhe përemrat e pacaktuar ('di-', 'as-', 'çdo-', '-do')",
      summaryAr: "تفرض الألبانية تطابق النفي المتعدّد: كل كلمة منفية تبدأ بـ **(as-: askush, asgjë, asnjëherë, askund)** أو **(kurrë)** تستوجب نفي الفعل بـ **(nuk / s' / mos)** معها! بينما تصوغ اللاحقة **(-do)** أسلوب التعميم الحر!",
      formulas: [
        { labelAr: "التطابق النفوي الإلزامي (as- + nuk/s'!)", pattern: "Askush nuk e di! (لا أحد يعرفه!) · Nuk pashë asgjë (لم أرَ شيئاً!) · Kurrë nuk kam qenë atje (لم أكن هناك قط)" },
        { labelAr: "سلسلة التحول الأربع على (kush = من، gjë/ç' = شيء، ku = أين)", pattern: "dikush (شخص ما) · askush (لا أحد) · çdokush / kushdo (الجميع / أيّ شخص كان!)" },
        { labelAr: "التعميم البليغ (kushdo që / çfarëdo që / ngado që)", pattern: "Çfarëdo që të ndodhë (مهما يحدث!) · Kushdo që të vijë (أيّاً كان من يأتي! — يتلوها të المنصوب!)" },
      ],
      explanationAr: [
        "تفصيل إعرابي دقيق في (askush / dikush / kushdo): تتصرف هذه الضمائر تماماً كضمير الاستفهام **(kush)** الذي تحمله في آخرها! ففي المفعول به تصبح **(askënd / dikë / këdo)**، وفي المجرور/الداتيف **(askujt / dikujt / kujtdo)**: Nuk i besoj **askujt** (لا أثق بأحدٍ!)، Ia dhashë **dikujt** (أعطيتُه لأحدٍ ما).",
        "لاحظ كذلك أن جملة التعميم بـ (çfarëdo që / kushdo që) تتبعها صيغة المنصوب **(të + فعل)** للشرطية المفتوحة: Çfarëdo që **të** thuash (أياً كان ما تقوله!).",
      ],
      examples: [
        { target: "Askush nuk i tha askujt asgjë për atë ngjarje.", ar: "لم يقل أحدٌ (Askush مرفوع) لأيِّ أحدٍ (askujt داتيف!) أيَّ شيءٍ (asgjë مفعول به) عن تلك الحادثة (مع وجود nuk الإلزامية!)." },
        { target: "Çfarëdo që të vendosni, ne do t'ju mbështesim pa kushte.", ar: "أيّاً كان ما تقررونه (Çfarëdo që të vendosni)، فسندعمكم بلا شروط." },
      ],
      mistakes: [
        { wrong: "Askush e di të vërtetën (حذف أداة النفي nuk بعد askush ظناً أن الإنجليزية قاعدة عامة).", right: "Askush nuk e di të vërtetën.", whyAr: "الألبانية لغة نفي متضاعف إلزامي: وجود askush/asgjë/kurrë يستلزم دائماً بقاء nuk أو s' أو mos مع الفعل." },
      ],
      quiz: [
        {
          promptAr: "أي جملة ألبانية تترجم بدقة (لم أتحدث مع أحدٍ قط: flas me + askush في الرفع بعد me، أم مع askënd? — تذكّر: me يأخذ Kallëzore!)?",
          options: ["Nuk kam folur kurrë me askënd.", "Kam folur kurrë me askush.", "Nuk kam folur me dikush.", "Askush nuk fola kurrë."],
          answerIndex: 0,
          explanationAr: "حرف الجر me يتطلب حالة Kallëzore ← askënd، مع استيفاء النفي بـ Nuk وkurrë.",
        },
      ],
    },
    {
      id: "sq-c1-academic-nominal-and-prepositional-constructions",
      level: "C1",
      titleAr: "أسلوب الكتابة الفكرية والإعلامية: حروف الجر المركّبة مع المضاف إليه و(Rrjedhore)",
      titleTarget: "Stili akademik dhe lokucionet parafjalore me rasën gjinore e rrjedhore",
      summaryAr: "يرتكز النثر الأكاديمي والقانوني الألباني على تراكيب حرفية غنية مثل (falë + dhanore = بفضلِ)، (për shkak të + gjinore = بسببِ)، (në bazë të = بناءً على)، و(përveç + rrjedhore = علاوةً على/باستثناء)!",
      formulas: [
        { labelAr: "حروف مركّبة تأخذ المضاف إليه (Gjinore بـ i/e/të/së)", pattern: "për shkak të motit (بسبب الطقس) · në lidhje me (بخصوص + kallëzore) · në sajë të / falë (+ dhanore: بفضلِ!)" },
        { labelAr: "الاستعمال الأصيل لحالة المصدر (Rrjedhore) في التحديد والجمع", pattern: "prej druri (من الخشب - نكرة!) · shtëpi qelqi (بيت زجاجي) · rreth orës pesë (نحو الخامسة) · jashtë vendit (خارج البلاد)" },
      ],
      explanationAr: [
        "نقطة فارقة أساسية لاكتشاف جمال النحو الألباني: حالة **(Rrjedhore = المنسوب/المصدر)** في المفرد المذكر النكرة تأخذ (-i/-u) وفي المؤنث (-e/-je) وتدل على المادة والنوع والصفة بلا أداة وصل! فتقول: **gotë qelqi** (كأس من زجاج)، **libër historie** (كتابُ تاريخ)، **orë ari** (ساعة من ذهب)، **punë dore** (عمل يدوي)!",
        "وبالمثل تمنح العبارات **(falë punës së palodhur = بفضل العمل الدؤوب)** و**(në bazë të rezultateve = بناءً على النتائج)** المقالَ رصانةً لغويةً فائقة.",
      ],
      examples: [
        { target: "Falë bashkëpunimit të shkëlqyer, projekti u realizua në bazë të planit fillestar.", ar: "بفضل التعاون الرائع (Falë + داتيف bashkëpunimit)، نُفّذ المشروع بناءً على الخطة الأولية (në bazë të + غينيتيف)." },
        { target: "Ai më dhuroi një orë ari dhe një libër historie për studimet e mia.", ar: "أهداني ساعةً من ذهب (orë ari ← حالة Rrjedhore النكرة للمادة!) وكتابَ تاريخ (libër historie)." },
      ],
      mistakes: [
        { wrong: "libër historia (استخدام اسم معرف مرفوع لتحديد نوع الكتاب).", right: "libër historie.", whyAr: "اسم النوع والمادة المنسوب لاسم نكرة يأتي في حالة Rrjedhore النكرة (مؤنث -e: historie، مذكر -i: druri/ari)." },
      ],
      quiz: [
        {
          promptAr: "أي خيار يصف بدقة (بابٌ من حديد / باب حديدي: derë = باب، hekur = حديد مذكر) باستخدام حالة Rrjedhore؟",
          options: ["derë hekuri", "derë hekurin", "derë hekurit", "derë e hekur"],
          answerIndex: 0,
          explanationAr: "المادة والنوع في المذكر النكرة بحالة Rrjedhore يأخذان النهاية -i ← derë hekuri.",
        },
      ],
    },
    {
      id: "sq-c1-adjectival-and-adverbial-particles-nuances",
      level: "C1",
      titleAr: "دقائق أدوات الوصل (nyja: i/e/të/së) عبر الحالات الإعرابية وتقويم الأخطاء الصحفية",
      titleTarget: "Përdorimi i saktë i nyjave të përparme në të gjitha rasat",
      summaryAr: "إن أتقنت تحوّل أداة الوصل (nyja) أمام الصفات والمضاف إليه عبر كل الحالات، فقد ملكتَ معيار الدقة الأكاديمية الألبانية: متى تبقى **(e)** ومتى تنقلب إلى **(të)** أو **(së)**؟ قانونٌ من 3 قواعد بسيطة يحكمها كلها!",
      formulas: [
        { labelAr: "القاعدة الثلاثية الذهبية لتحوّل nyja (تعتمد على الاسم الذي قبله مباشرة!)", pattern: "1) المرفوع المعرفة مفرد وجمع: libër **i** mirë (نكرة) · libri **i** mirë · vajza **e** mirë · librat **e** mirë" },
        { labelAr: "2) المفعول به المعرّف (Kallëzore) وكل حروف në/me/për مع معرفة!", pattern: "المعرفة المفعول به يقلب (i/e) إلى **e**! مثلاً: Shoh librin **e** mirë · Shoh vajzën **e** mirë (تبقى e!) · Në qytetin **e** madh" },
        { labelAr: "3) المؤنث المفرد المجرور (Gjinore/Dhanore) يُلزم بـ (**së**)؛ وبقية المجرور بـ (**të**)!", pattern: "libri i vajzës **së** mirë (مؤنث مجرور ← së!) ↔ libri i djalit **të** mirë (مذكر مجرور ← të!)" },
      ],
      explanationAr: [
        "احفظ هذا القفل الذهبي ولن تخطئ في (i, e, të, së) أبداً: 1) عند وجود حرف الجر أو الفاعل المفعول المعرّف (Shoh djalin **e** ri، Në shtëpinë **e** madhe)، كل معرفة مفعول به مفرد وجمع تأخذ **e**! 2) إذا كان الموصوفُ نكرةً مفعولاً أو جمعاً أو مجروراً مذكراً/جمعاً، يأخذ **të** (Shoh një djalë **të** ri)؛ 3) وحدها الكلمةُ **المؤنثة المفردة المعرّفة في المضاف/المجرور** تخرج من الصف وتأخذ **së** (kryeqyteti i Shqipërisë **së** bukur = عاصمة ألبانيا الجميلة؛ shtëpia e motrës **së** madhe = بيت الأخت الكبرى)!",
        "حيلة سحرية لتمييز **së**: كلما سبقتها كلمة مؤنثة معرفة بـ (-s أو -ës أو -së)، فأداة الوصل التي تليها صفةً أو مضافاً ثانياً هي **së**!",
      ],
      examples: [
        { target: "Kjo është historia e qytetit të lashtë të Beratit dhe e kalasë së tij të bukur.", ar: "هذا هو تاريخُ المدينةِ العتيقة (qytetit مذكر مجرور ← të lashtë!) وتاريخُ قلعتها الجميلة (kalasë مؤنث مجرور ← së tij!)." },
        { target: "Po lexoj librin e ri të autorit të njohur shqiptar.", ar: "أقرأ الكتابَ الجديدَ (librin e ri مفعول به معرفة ← e!) للمؤلفِ المشهور (të autorit të njohur ← të للمضاف المذكر!)." },
      ],
      mistakes: [
        { wrong: "Po shoh djalin i vogël / shtëpia e motrës të madhe.", right: "Po shoh djalin e vogël / shtëpia e motrës së madhe.", whyAr: "المفعول به المعرف يأخذ أداة الوصل e (djalin e vogël)، والمؤنث المعرف المجرور يأخذ së (motrës së madhe)." },
      ],
      quiz: [
        {
          promptAr: "أي أداة وصل صحيحة في: (رئيسةُ الجامعةِ الجديدةِ: rektorja e universitetit ____ ri)?",
          options: ["të ri (لأن universitetit مذكر مجرور)", "së ri", "i ri", "e ri"],
          answerIndex: 0,
          explanationAr: "الاسم الذي تصفه الصفة هنا هو universitetit (مذكر مفرد مجرور في حالة Gjinore)، لذا يأخذ të ← të ri.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "sq-c2-discourse-particles-pra-vall-bile-gjithsesi",
      level: "C2",
      titleAr: "أدوات الخطاب الحية ونبرة المحاوِر المتمرّس: (pra, vallë, bile, pikërisht, megjithatë, gjithsesi)",
      titleTarget: "Pjesëzat ligjërimore dhe nuancat pragmatike ('pra', 'vallë', 'bile', 'pikërisht')",
      summaryAr: "تكتمل طلاقة اللسان الألباني بأدوات صغيرة توضح النية والتوكيد والحوار الذهني: (pra = إذن/وعليه)، (vallë = ترى هل؟ للتساؤل التأملي)، (bile = بل وحتى)، (pikërisht = تحديداً بالضبط)، و(gjithsesi = على كل حال)!",
      formulas: [
        { labelAr: "التساؤل التأملي والدهشة (vallë / a thua)", pattern: "Ku të ketë shkuar vallë? (أين تُرى قد ذهب؟!) · A thua do të vijë sot? (ترى، هل سيأتي اليوم؟)" },
        { labelAr: "التأكيد والتصاعد والتلخيص الحواري", pattern: "Pikërisht kështu! (هكذا تماماً بالضبط!) · Bile edhe ai erdhi (بل وحتى هو قد جاء!) · Pra, çfarë bëjmë tani? (إذن، ماذا نفعل الآن؟)" },
        { labelAr: "التوازن الحجاجي (megjithatë / gjithsesi / përkundrazi)", pattern: "Gjithsesi, ia vlen të provojmë (على كل حال، يستحق المحاولة) · Përkundrazi! (بل على العكس تماماً!)" },
      ],
      explanationAr: [
        "نقطة فارقة في الذوق البلاغي: كلمة **(vallë)** تُستعمل غالباً في التساؤل الذاتي أو الفلسفي الذي يُشرك المستمع في الحيرة؛ لاحظ اقترانها كثيراً بالمنصوب الاستنتاجي في الأسئلة المتحيّرة: Kush të jetë vallë? (من عساه أن يكون؟!).",
        "بينما تعبر العبارة الشائعة **(ia vlen = يستحقُ العناء)** المدمجة مع الضميرين (i+e = ia) و(vlej = يساوي/يستحق) عن التقييم العملي الذكي في الحديث اليومي والمقال.",
      ],
      examples: [
        { target: "Pikërisht këtë doja të thoja edhe unë; megjithatë, gjithsesi duhet ta diskutojmë sërish.", ar: "هذا تحديداً (Pikërisht) ما أردتُ قوله أنا أيضاً؛ ومع ذلك (megjithatë)، على كل حال (gjithsesi) يجب أن نناقشه مجدداً." },
        { target: "Si vallë mund ta zgjidhim këtë enigmë kaq të vështirë?", ar: "كيف يا تُرى (vallë) يمكننا حلُّ هذا اللغز الصعب جداً؟" },
      ],
      mistakes: [
        { wrong: "Çfarë ore është vallë? (في سؤال عملي عادي عن الوقت في محطة قطار).", right: "Sa është ora, ju lutem?", whyAr: "الأداة vallë تضفي حيرةً وتأملاً ذاتياً ولا تصلح للأسئلة الإجرائية البسيطة." },
      ],
      quiz: [
        {
          promptAr: "ما المعنى الدقيق للعبارة الحوارية (Ia vlen të pritet!)?",
          options: ["إن الأمر يستحقُ الانتظار!", "لا جدوى من الانتظار", "لقد انتهينا من الانتظار", "نسينا أن ننتظر"],
          answerIndex: 0,
          explanationAr: "العبارة الثابتة ia vlen تعني (يستحق العناء / يستاهل).",
        },
      ],
    },
    {
      id: "sq-c2-word-order-focus-and-inversion",
      level: "C2",
      titleAr: "الترتيب البلاغي والالتفات والقلب الشعري والصحفي للجملة الألبانية",
      titleTarget: "Rendi i fjalëve në fjali, theksimi dhe inversi stilistik",
      summaryAr: "رغم أن الترتيب القياسي للألبانية هو (SVO)، تسمح الحالات الإعرابية والضمائر المضاعفة بحرية بليغة لتقديم الخبر أو المفعول أو الصفة قبل الموصوف في الشعر والخطابة لإبراز التوكيد!",
      formulas: [
        { labelAr: "التقديم البلاغي للمفعول مع التضعيف الإلزامي!", pattern: "Këtë libër e kam lexuar tri herë (هذا الكتابَ قرأتُه ثلاث مرات — بـ e الإلزامية قبل kam!)" },
        { labelAr: "تقديم الصفة على الاسم في البلاغة والأسلوب الوجداني", pattern: "E bukura Shqipëri! (ألبانيا الجميلة — لاحظ وضع أداة التعريف على الصفة المقدَّمة نفسها!) · I madhi poet" },
      ],
      explanationAr: [
        "نقطتان رفيعتان في أعلى مستويات الألبانية: أولاً، عندما تقدّم المفعول به إلى أول الجملة لإبرازه (مثل *Këtë gjë* = هذا الأمر بالذات)، **يصبح تضعيفه بـ (e) أو (i) أمام الفعل إجبارياً تماماً**: Këtë këngë **e** dëgjoj shpesh!",
        "ثانياً، في الأسلوب الصحفي والأدبي المرنّق، إذا قُدّمت الصفة قبل الاسم لمدحٍ أو تعجّب أو سجع، تنتقل أداة التعريف اللاحقة من الاسم إلى الصفة: **E dashura nënë!** (يا أمي الحبيبة)، **I nderuari koleg!** (زميلي الموقّر في افتتاح الرسائل الرسمية!).",
      ],
      examples: [
        { target: "Të nderuar miq, këtë ditë të veçantë nuk do ta harrojmë kurrë.", ar: "أصدقائي الموقرين (Të nderuar miq)، هذا اليومَ المميزَ (Këtë ditë — مفعول مقدّم) لن ننساه أبداً (ta = të+e العائدة!)." },
        { target: "«E bukura More!» — një thirrje e lashtë plot mall e poezi.", ar: "«يا مورِيا الجميلة!» (تقديم الصفة المعرّفة E bukura لإبراز الشوق الشعري)." },
      ],
      mistakes: [
        { wrong: "Këtë libër kam lexuar dje (تقديم المفعول به المعرف دون تضعيفه بـ e قبل الفعل).", right: "Këtë libër e kam lexuar dje.", whyAr: "تقديم المفعول المعرّف في الألبانية يستلزم حتماً إرجاع الضمير القصير (e/i) أمام الفعل." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تحترم قاعدة التقديم السليم لـ (هذه الكلمات لن أنساها أبداً: këto fjalë جمع مؤنث، s'do t'i harroj)?",
          options: ["Këto fjalë nuk do t'i harroj kurrë.", "Këto fjalë nuk do të harroj kurrë.", "Këto fjalë nuk do ta harroj kurrë.", "Këto fjalët harroj kurrë."],
          answerIndex: 0,
          explanationAr: "المفعول به المقدّم جمع (këto fjalë) يقتضي الضمير القصير الجمع i، الذي يندمج مع të إلى t'i ← nuk do t'i harroj.",
        },
      ],
    },
    {
      id: "sq-c2-verb-prefixes-and-derivational-wealth",
      level: "C2",
      titleAr: "ثراء الاشتقاق والسوابق الألبانية (për-, bashkë-, mos-, ri-, pa-) والدمج اللغوي",
      titleTarget: "Fjalëformimi me parashtesa e prapashtesa dhe fjalët e përbëra",
      summaryAr: "تتمتع الألبانية بقدرةٍ مدهشة على نحت المفاهيم العلمية والأدبية من جذورها الحية باستخدام السوابق (bashkë- = معاً، ri- = إعادة، mos- = عدم، pa- = بلا) والمركبات المتلاحمة (zemërgjerë = رحب الصدر)!",
      formulas: [
        { labelAr: "سوابق التوليد العلمي والحضاري", pattern: "bashkëpunoj (يتعاون ← معاً+يعمل) · bashkëkombas (مواطن من نفس الشعب) · rindërtoj (يعيد بناء!) · mosmarrëveshje (سوء تفاهم/خلاف)" },
        { labelAr: "الصفات المنحوتة من جسد + صفة (التركيب الألباني الصافي)", pattern: "zemërmirë (طيب القلب = قلب+طيب) · syzi (أسود العينين) · kryeneç (عنيد!) · duarartë (ذهبي اليدين = مبدع!)" },
      ],
      explanationAr: [
        "نقطة فارقة في النحت الألباني: المركبات الثنائية مثل **zemërmirë** (قلب+طيب)، **mendjehapur** (منفتح العقل)، **duarartë** (صاحب يدين ذهبيتين = ماهر)، و**botëkuptim** (رؤية كونية = عالم+فهم) تضفي كثافةً شعرية وإيجازاً رفيعاً ولا تأخذ nyja передها!",
        "تأمل أيضاً سابقة العدم المعنوي **(mos-)** في الأسماء المعنوية: mosbesim (انعدام الثقة)، mosrespektim (عدم احترام)، moskuptim (سوء فهم).",
      ],
      examples: [
        { target: "Bashkëpunimi i sinqertë shmang çdo mosmarrëveshje dhe ndihmon në rindërtimin e besimit.", ar: "التعاونُ الصادق (Bashkëpunimi) يتجنب كل سوء تفاهم (mosmarrëveshje) ويساعد في إعادة بناء (rindërtimin) الثقة." },
        { target: "Një mjeshtër duarartë dhe njeri zemërmirë vlerësohet kudo.", ar: "إن الحرفيّ البارع (duarartë) والإنسانَ طيب القلب (zemërmirë) يُقدّر في كل مكان." },
      ],
      mistakes: [
        { wrong: "një njeri i zemërmirë (إقحام أداة وصل i أمام صفة مركبة من اسمين).", right: "një njeri zemërmirë.", whyAr: "الصفات المركبة (zemërmirë, mendjehapur, duarartë) صفاتٌ بلا أداة وصل (mbiemra të panyjshëm)." },
      ],
      quiz: [
        {
          promptAr: "ما المعنى المقصود بالصفة المركّبة الألبانية الأصيلة (mendjegjerë / zemërgjerë)?",
          options: ["واسع الأفق / سخيّ وكريم الصدر (قلب واسع)", "ضيق التفكير", "عنيد لا يتراجع", "نسي كل شيء"],
          answerIndex: 0,
          explanationAr: "zemër (قلب) + gjerë (واسع) تعني رحب الصدر وسخي؛ وmendje (عقل) + gjerë تعني واسع الأفق.",
        },
      ],
    },
    {
      id: "sq-c2-high-literary-and-historical-register",
      level: "C2",
      titleAr: "الوعي التاريخي وأسلوب الأدب الكلاسيكي والمعاصر (Kadare, Fishta, Noli) والخطاب الرفيع",
      titleTarget: "Stili i lartë letrar, publicistik dhe njohja e traditës gjuhësore",
      summaryAr: "يمزج النثر الألباني الرفيع في مستوى C2 بين سلاسة التوسك المعاصر وبين الإيحاءات الملحمية والحجاجية المقتضبة: استخدام جمل الشرط المختصرة بدون (nëse/po)، وتطابق الإيقاع الثلاثي، وروابط النثر الأكاديمي!",
      formulas: [
        { labelAr: "حذف أداة الشرط وإبراز الفعل المتصدّر (أسلوب أدبي رفيع)", pattern: "Të kisha ditur, s'do të vija (بحذف Po: لو علمتُ لما جئتُ!) · E shihni këtë, e kuptoni gjithçka" },
        { labelAr: "قوالب المقال الفكري والبحث العلمي", pattern: "Vlen të theksohet se... (يجدر التشديد على أن...) · Si përfundim (وختاماً) · Në këtë kontekst (في هذا السياق) · S'ka dyshim se..." },
      ],
      explanationAr: [
        "البلاغة الألبانية الراقية تحب الاختصار الواثق في الروابط الحجاجية: **Vlen të përmendet se...** (يجدر الذكر أن)، **Duke marrë parasysh faktin se...** (بالأخذ في الحسبان حقيقة أن)، وختام الفقرات بـ **Si përfundim** أو **Me fjalë të tjera** (وبكلماتٍ أخرى).",
        "كذلك تحفظ القراءة الرفيعة وعيها بالفرق بين التنوع المعجمي التاريخي للغات البلقان والتأثير اللاتيني العريق في الألبانية (مثل mik, shok, paqe, mbret, ligj) دون إقحامها في مواضع المصطلحات الحديثة الموحدة.",
      ],
      examples: [
        { target: "Vlen të theksohet se, duke marrë parasysh rrethanat historike, kjo vepër përbën një gur themeli të letërsisë sonë.", ar: "يجدر التشديد (Vlen të theksohet) على أنه، بالأخذ في الحسبان الظروف التاريخية، يشكّل هذا العمل حجر أساس في أدبنا." },
        { target: "Si përfundim, s'ka dyshim se dialogu i hapur mbetet rruga më e sigurt drejt mirëkuptimit.", ar: "وختاماً، لا شك أن الحوار المفتوح يبقى الطريق الأضمن نحو التفاهم." },
      ],
      mistakes: [
        { wrong: "Në fund unë mendoj që kjo është mirë (خاتمة شفوية بسيطة لا تناسب مقالاً فكرياً).", right: "Si përfundim, kjo qasje dëshmon vlerën e saj të padiskutueshme.", whyAr: "الخطاب العالي يتجنب الشخصنة السطحية ويوظف قوالب مجردة متماسكة مثل Si përfundim وi padiskutueshëm." },
      ],
      quiz: [
        {
          promptAr: "أي قالب افتتاحي رفيع يُستخدم لقول (تجدر الإشارة إلى أن... / يستحق التوكيد أن...)؟",
          options: ["Vlen të theksohet se...", "S'ka gjë se...", "Qenka mirë se...", "Pa thënë se..."],
          answerIndex: 0,
          explanationAr: "Vlen të theksohet se... (أو Vlen të përmendet se...) هو القالب الفصيح لـ (يجدر التأكيد على أن).",
        },
      ],
    },
    {
      id: "sq-c2-proverbs-fjalor-popullor-and-idioms",
      level: "C2",
      titleAr: "الأمثال الشعبية الألبانية (Fjalë të urta)، والتراث الأخلاقي (Besa)، والتعابير المجازية",
      titleTarget: "Fjalët e urta popullore dhe shprehjet frazeologjike",
      summaryAr: "تستقطر الأمثال الألبانية («Fjalë të urta» = الكلمات الحكيمة) قيمَ الضيافة والوفاء (Besa) والاجتهاد بتعبير مكثف بليغ؛ وتمنح التعابير الاصطلاحية حوارك أصالةً ألبانيةً صميمة!",
      formulas: [
        { labelAr: "أمثال حكيمة مأثورة (Fjalë të urta)", pattern: "Guri i rëndë peshon në vend të vet (الحجر الثقيل يوزن في موضعه!) · Miku i mirë njihet në ditë të vështira (الصديق الحق يُعرف في الشدائد) · Puna e bën njeriun" },
        { labelAr: "التعابير الاصطلاحية اليومية والأدبية", pattern: "më bëhet qejfi (يسعدني كثيراً!) · vë dorën në zjarr (أضع يدي في النار = أثق ثقة عمياء) · me zemër të hapur (بقلب مفتوح) · shkon si sahat (يسير بدقة الساعة)" },
      ],
      explanationAr: [
        "نقطة ثقافية مضيئة: في المثل الشهير **Shtëpia e shqiptarit është e Zotit dhe e mikut** (بيت الألباني لله وللضيف) أو **Besa e shqiptarit si purteka e arit**، يلمس المتعلم عمق القيم التقليدية في الضيافة والوعد الصادق (Besa).",
        "ومن أكثر التعابير اللطيفة دوراناً في المحادثة اليومية المهذبة قولهم: **Më bëhet qejfi shumë!** (يسعدني ويسرّني ذلك جداً) أو **Më vjen keq** (يؤسفني) و**Mos e vrit mendjen!** (لا تشغل بالك / لا ترهق ذهنك!).",
      ],
      examples: [
        { target: "«Miku i mirë njihet në ditë të vështira» — dhe për ty mund të vë dorën në zjarr.", ar: "«الصديق الحق يُعرف في الأيام الصعبة» — وأنا أضع يدي في النار ثقةً بك (vë dorën në zjarr)." },
        { target: "Më bëhet shumë qejfi që po mësoni gjuhën tonë; mos e vritni mendjen për gabimet e vogla!", ar: "يسعدني جداً (Më bëhet qejfi) أنكم تتعلمون لغتنا؛ ولا تقلقوا (mos e vritni mendjen) بشأن الأخطاء الصغيرة!" },
      ],
      mistakes: [
        { wrong: "Mos vrit trurin! (ترجمة حرفية قاسية بدل الكناية اللطيفة).", right: "Mos e vrit mendjen!", whyAr: "التعبير الاصطلاحي الألباني الدافئ لـ (لا تقلق / لا تشغل بالك) هو حصراً Mos e vrit mendjen! (ولا تنسَ e أمام vrit!)." },
      ],
      quiz: [
        {
          promptAr: "ماذا تعني الكناية اليومية اللطيفة (Mos e vrit mendjen!)?",
          options: ["لا تقلق / لا تشغل بالك بالأمر", "احفظ هذا غيباً فوراً", "فكّر بحذر شديد", "لا تنم مبكراً"],
          answerIndex: 0,
          explanationAr: "التعبير المجازي Mos e vrit mendjen يعني: لا ترهق بالك / هَوّن عليك.",
        },
      ],
    },
  ],
};
