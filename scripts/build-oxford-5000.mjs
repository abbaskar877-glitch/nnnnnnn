import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const rawWords = JSON.parse(fs.readFileSync(path.join(ROOT, "public/en-words.json"), "utf8"));
const rawSentences = JSON.parse(fs.readFileSync(path.join(ROOT, "data/sentences-full.json"), "utf8"));

// Curated opening/core Oxford words per CEFR level with deep hand-crafted pedagogy
const CURATED_WORDS = [
  // ================= A1 CORE (Beginner Foundation) =================
  {
    target: "Family", pos: "noun", posAr: "اسم", ipa: "/ˈfæməli/", pronAr: "فامَلي",
    meaningAr: "عائلة / أسرة", level: 0, domain: "people",
    explanationAr: "تُشير إلى مجموعة الأشخاص المرتبطين بصلة الدم أو الزواج أو التبنّي، وغالباً ما يعيشون معاً. في الإنجليزية تُعامل كاسم مفرد عند الإشارة للأسرة ككيان واحد (My family is big).",
    usageNoteAr: "تستخدم معها أفعال مثل spend time with family أو start a family. انتبه أن جمعها families بحذف y وإضافة ies.",
    collocations: [
      { en: "family member", ar: "فرد من العائلة" },
      { en: "spend time with family", ar: "قضاء الوقت مع العائلة" },
    ],
    exampleEn: "I love spending time with my family on weekends.",
    exampleAr: "أحب قضاء الوقت مع عائلتي في عطلة نهاية الأسبوع.",
  },
  {
    target: "Friend", pos: "noun", posAr: "اسم", ipa: "/frend/", pronAr: "فرِند",
    meaningAr: "صديق / رفيق", level: 0, domain: "people",
    explanationAr: "شخص تربطك به علاقة مودة وثقة متبادلة خارج نطاق القرابة المباشرة. كلمة أساسية في التعارف والمحادثات اليومية.",
    usageNoteAr: "تُسبق غالباً بصفات مثل close friend (صديق مقرّب) أو best friend (أفضل صديق). حرف الجر الشائع معها هو friend of mine.",
    collocations: [
      { en: "best friend", ar: "أفضل صديق" },
      { en: "make friends", ar: "يكوّن صداقات" },
    ],
    exampleEn: "He has been my best friend since childhood.",
    exampleAr: "لقد كان أفضل صديق لي منذ الطفولة.",
  },
  {
    target: "Smile", pos: "verb", posAr: "فعل / اسم", ipa: "/smaɪl/", pronAr: "سمايل",
    meaningAr: "يبتسم / ابتسامة", level: 0, domain: "people",
    explanationAr: "تُستخدم كفعل بمعنى يبتسم، وكاسم بمعنى ابتسامة دافئة تعبّر عن الفرح أو اللطف والترحيب بالآخرين.",
    usageNoteAr: "عند استخدامها كفعل مع شخص، نستخدم حرف الجر at: She smiled at me (ابتسمت لي)، وليس to.",
    collocations: [
      { en: "warm smile", ar: "ابتسامة دافئة" },
      { en: "smile at someone", ar: "يبتسم لشخص ما" },
    ],
    exampleEn: "She always greets everyone with a warm smile.",
    exampleAr: "هي دائماً تحيي الجميع بابتسامة دافئة.",
  },
  {
    target: "Help", pos: "verb", posAr: "فعل / اسم", ipa: "/help/", pronAr: "هِلپ",
    meaningAr: "يساعد / مساعدة", level: 0, domain: "action",
    explanationAr: "تقديم العون والدعم لشخص آخر لإنجاز عمل ما أو تخفيف صعوبة يواجهها. من أكثر الأفعال تكراراً في المحادثة.",
    usageNoteAr: "يمكن أن يأتي بعدها الفعل مباشرة بدون to أو معها: Help me carry / Help me to carry. وكاسم هي غير معدودة (need some help).",
    collocations: [
      { en: "ask for help", ar: "يطلب المساعدة" },
      { en: "help each other", ar: "يساعد بعضهم بعضاً" },
    ],
    exampleEn: "Can you help me carry these heavy bags?",
    exampleAr: "هل يمكنك مساعدتي في حمل هذه الحقائب الثقيلة؟",
  },
  {
    target: "Happy", pos: "adjective", posAr: "صفة", ipa: "/ˈhæpi/", pronAr: "هاپي",
    meaningAr: "سعيد / مسرور", level: 0, domain: "people",
    explanationAr: "صفة تعبّر عن الشعور الداخلي بالرضا والفرح والسرور، وتُستخدم لوصف الأشخاص أو المناسبات والأيام السعيدة.",
    usageNoteAr: "تُستخدم غالباً مع حرف الجر about عند ذكر السبب (happy about the news)، أو with عند الرضا عن شيء (happy with the result).",
    collocations: [
      { en: "happy ending", ar: "نهاية سعيدة" },
      { en: "feel happy", ar: "يشعر بالسعادة" },
    ],
    exampleEn: "The children were very happy with their new books.",
    exampleAr: "كان الأطفال سعداء جداً بكتبهم الجديدة.",
  },
  {
    target: "House", pos: "noun", posAr: "اسم", ipa: "/haʊs/", pronAr: "هاوس",
    meaningAr: "منزل / بيت", level: 0, domain: "home",
    explanationAr: "المبنى المادي الذي يسكنه الأفراد أو العائلات. تختلف عن home التي تركّز على الشعور بالانتماء والدفء الأسري.",
    usageNoteAr: "عند الذهاب للمنزل بدون أداة نقول go home، أما عند الإشارة للمبنى فنقول clean the house أو buy a house.",
    collocations: [
      { en: "build a house", ar: "يبني منزلاً" },
      { en: "clean the house", ar: "ينظف المنزل" },
    ],
    exampleEn: "They bought a quiet house near the green park.",
    exampleAr: "اشتروا منزلاً هادئاً بالقرب من الحديقة الخضراء.",
  },
  {
    target: "Water", pos: "noun", posAr: "اسم", ipa: "/ˈwɔːtər/", pronAr: "ووتِر",
    meaningAr: "ماء", level: 0, domain: "food",
    explanationAr: "السائل الأساسي للحياة. في الإنجليزية يُعامل كاسم غير معدود، لذا لا نقول a water إلا في المطاعم كاختصار لـ a glass/bottle of water.",
    usageNoteAr: "تُستخدم أيضاً كفعل بمعنى يسقي النباتات: Please water the plants every morning.",
    collocations: [
      { en: "glass of water", ar: "كوب من الماء" },
      { en: "fresh water", ar: "ماء عذب / نقي" },
    ],
    exampleEn: "Drink plenty of fresh water every day to stay healthy.",
    exampleAr: "اشرب الكثير من الماء العذب كل يوم للحفاظ على صحتك.",
  },
  {
    target: "Bread", pos: "noun", posAr: "اسم", ipa: "/bred/", pronAr: "برِد",
    meaningAr: "خبز", level: 0, domain: "food",
    explanationAr: "الغذاء الأساسي المخبوز من الدقيق والماء. اسم غير معدود في الإنجليزية فلا يُجمع بـ s.",
    usageNoteAr: "لعدّ الخبز نستخدم وحدات قياس مثل a slice of bread (شريحة خبز) أو a loaf of bread (رغيف خبز).",
    collocations: [
      { en: "fresh bread", ar: "خبز طازج" },
      { en: "a slice of bread", ar: "شريحة خبز" },
    ],
    exampleEn: "We always buy fresh bread from the local bakery.",
    exampleAr: "نحن دائماً نشتري الخبز الطازج من المخبز المحلي.",
  },
  {
    target: "Sleep", pos: "verb", posAr: "فعل / اسم", ipa: "/sliːp/", pronAr: "سليپ",
    meaningAr: "ينام / نوم", level: 0, domain: "home",
    explanationAr: "فعل يعني الدخول في حالة الراحة الليلية، وتأتي كاسم أيضاً للدلالة على فترة النوم نفسها.",
    usageNoteAr: "الفعل غير قياسي: الماضي والتصريف الثالث منه slept. نقول go to sleep (يخلد للنوم) أو fall asleep (يغفو).",
    collocations: [
      { en: "go to sleep", ar: "يذهب للنوم" },
      { en: "deep sleep", ar: "نوم عميق" },
    ],
    exampleEn: "Adults need about eight hours of sleep each night.",
    exampleAr: "يحتاج البالغون إلى نحو ثماني ساعات من النوم كل ليلة.",
  },
  {
    target: "Morning", pos: "noun", posAr: "اسم", ipa: "/ˈmɔːrnɪŋ/", pronAr: "مورنِنگ",
    meaningAr: "صباح", level: 0, domain: "nature",
    explanationAr: "الفترة الأولى من اليوم الممتدة من شروق الشمس حتى منتصف النهار (الظهيرة).",
    usageNoteAr: "نقول in the morning مع أداة التعريف، لكن عند تحديد يوم معين نستخدم on: on Monday morning.",
    collocations: [
      { en: "in the morning", ar: "في الصباح" },
      { en: "early morning", ar: "الصباح الباكر" },
    ],
    exampleEn: "I usually drink coffee early in the morning.",
    exampleAr: "أشرب القهوة عادةً في الصباح الباكر.",
  },
  // ================= A2 CORE (Elementary) =================
  {
    target: "Price", pos: "noun", posAr: "اسم", ipa: "/praɪs/", pronAr: "پرايس",
    meaningAr: "سعر / ثمن", level: 1, domain: "travel",
    explanationAr: "المبلغ المالي المطلوب دفعه مقابل الحصول على سلعة أو خدمة معينة. كلمة محورية في التسوق والمقارنات.",
    usageNoteAr: "نقول high price أو low price لوصف السعر، أما الشيء نفسه فنصفه بـ expensive أو cheap وليس high/low.",
    collocations: [
      { en: "reasonable price", ar: "سعر معقول" },
      { en: "price tag", ar: "بطاقة السعر" },
    ],
    exampleEn: "The price of this coat is very reasonable.",
    exampleAr: "سعر هذا المعطف معقول جداً.",
  },
  {
    target: "Market", pos: "noun", posAr: "اسم", ipa: "/ˈmɑːrkɪt/", pronAr: "ماركَت",
    meaningAr: "سوق", level: 1, domain: "travel",
    explanationAr: "المكان العام الذي يجتمع فيه البائعون والمشترون لتبادل السلع، كما تشير اقتصادياً لبيئة العرض والطلب.",
    usageNoteAr: "نقول local market للسوق الشعبي المحلي، وsupermarket للمتجر الكبير، وjob market لسوق العمل.",
    collocations: [
      { en: "local market", ar: "السوق المحلي" },
      { en: "job market", ar: "سوق العمل" },
    ],
    exampleEn: "We visit the local market every Saturday morning.",
    exampleAr: "نزور السوق المحلي كل صباح سبت.",
  },
  {
    target: "Journey", pos: "noun", posAr: "اسم", ipa: "/ˈdʒɜːrni/", pronAr: "جِرني",
    meaningAr: "رحلة / مسيرة", level: 1, domain: "travel",
    explanationAr: "فعل الانتقال من مكان إلى آخر خاصة لمسافة طويلة، وتُستخدم مجازياً لوصف رحلة التعلّم أو الحياة.",
    usageNoteAr: "تختلف عن trip التي تعني رحلة ذهاب وعودة قصيرة؛ أما journey فتركّز على مسار السفر نفسه من البداية للنهاية.",
    collocations: [
      { en: "long journey", ar: "رحلة طويلة" },
      { en: "safe journey", ar: "رحلة آمنة" },
    ],
    exampleEn: "Learning a new language is an exciting journey.",
    exampleAr: "تعلّم لغة جديدة هو رحلة مشوّقة.",
  },
  {
    target: "Weather", pos: "noun", posAr: "اسم", ipa: "/ˈweðər/", pronAr: "وِذِر",
    meaningAr: "الطقس / المناخ اليومي", level: 1, domain: "nature",
    explanationAr: "حالة الجو في وقت ومكان محددين من حيث الحرارة والأمطار والرياح والشمس. اسم غير معدود دائماً.",
    usageNoteAr: "لا تضع قبلها a أبداً! نقول What nice weather! وليس a nice weather. وتُميّز عن climate التي تعني المناخ على مدى سنوات.",
    collocations: [
      { en: "weather forecast", ar: "نشرة الطقس" },
      { en: "sunny weather", ar: "طقس مشمس" },
    ],
    exampleEn: "The weather forecast predicts clear skies tomorrow.",
    exampleAr: "تتوقع نشرة الطقس سماءً صافية غداً.",
  },
  {
    target: "Healthy", pos: "adjective", posAr: "صفة", ipa: "/ˈhelθi/", pronAr: "هِلثي",
    meaningAr: "صحي / سليم الجسم", level: 1, domain: "food",
    explanationAr: "صفة تصف الإنسان المتمتع بصحة جيدة، أو الطعام والعادات التي تحافظ على سلامة الجسم.",
    usageNoteAr: "الاسم منها health (صحة) والظرف منها healthily (بشكل صحي). عكسها unhealthy.",
    collocations: [
      { en: "healthy lifestyle", ar: "نمط حياة صحي" },
      { en: "healthy diet", ar: "نظام غذائي صحي" },
    ],
    exampleEn: "Eating fresh fruit is part of a healthy lifestyle.",
    exampleAr: "تناول الفاكهة الطازجة جزء من نمط الحياة الصحي.",
  },
  // ================= B1 CORE (Intermediate) =================
  {
    target: "Career", pos: "noun", posAr: "اسم", ipa: "/kəˈrɪər/", pronAr: "كَرير",
    meaningAr: "مسار مهني / حياة وظيفية", level: 2, domain: "work",
    explanationAr: "الرحلة المهنية الكاملة للإنسان عبر السنوات بما تتضمنه من وظائف وترقيات وخبرات في مجال معين.",
    usageNoteAr: "تختلف عن job (وظيفة محددة) وعن work (العمل بشكل عام)؛ فالـ career قد يشمل عدة وظائف مترابطة.",
    collocations: [
      { en: "build a career", ar: "يبني مساراً مهنياً" },
      { en: "career path", ar: "المسار الوظيفي" },
    ],
    exampleEn: "She plans to build a successful career in engineering.",
    exampleAr: "هي تخطط لبناء مسار مهني ناجح في الهندسة.",
  },
  {
    target: "Achieve", pos: "verb", posAr: "فعل", ipa: "/əˈtʃiːv/", pronAr: "أتشيڤ",
    meaningAr: "يحقق / يُنجز بنجاح", level: 2, domain: "work",
    explanationAr: "الوصول إلى هدف مهم أو نتيجة مرغوبة بعد بذل جهد ومثابرة مستمرة.",
    usageNoteAr: "يأتي غالباً مع كلمات مثل goal, success, target, dream. الاسم منه achievement (إنجاز).",
    collocations: [
      { en: "achieve a goal", ar: "يحقق هدفاً" },
      { en: "achieve success", ar: "يحقق النجاح" },
    ],
    exampleEn: "With daily practice, you can achieve your language goals.",
    exampleAr: "بالممارسة اليومية يمكنك تحقيق أهدافك اللغوية.",
  },
  {
    target: "Improve", pos: "verb", posAr: "فعل", ipa: "/ɪmˈpruːv/", pronAr: "إمپروڤ",
    meaningAr: "يُحسّن / يتحسّن", level: 2, domain: "work",
    explanationAr: "جعل الشيء أفضل جودةً أو كفاءة مما كان عليه سابقاً، ويُستخدم لازماً ومتعدياً.",
    usageNoteAr: "يمكنك القول My English is improving (يتحسن) أو I want to improve my English (أريد أن أحسّن).",
    collocations: [
      { en: "improve skills", ar: "يطور المهارات" },
      { en: "room for improvement", ar: "مجال للتحسن" },
    ],
    exampleEn: "Reading every day will quickly improve your vocabulary.",
    exampleAr: "القراءة كل يوم ستحسّن مفرداتك بسرعة.",
  },
  {
    target: "Communicate", pos: "verb", posAr: "فعل", ipa: "/kəˈmjuːnɪkeɪt/", pronAr: "كَميونِكيت",
    meaningAr: "يتواصل / ينقل فكرة", level: 2, domain: "people",
    explanationAr: "تبادل الأفكار والمعلومات والمشاعر مع الآخرين عبر الكلام أو الكتابة أو الإشارات بوضوح.",
    usageNoteAr: "يأتي مع حرف الجر with عند ذكر الشخص: communicate with colleagues (يتواصل مع الزملاء).",
    collocations: [
      { en: "communicate clearly", ar: "يتواصل بوضوح" },
      { en: "communicate with others", ar: "يتواصل مع الآخرين" },
    ],
    exampleEn: "Good leaders know how to communicate clearly with their team.",
    exampleAr: "القادة الجيدون يعرفون كيف يتواصلون بوضوح مع فريقهم.",
  },
  {
    target: "Experience", pos: "noun", posAr: "اسم / فعل", ipa: "/ɪkˈspɪriəns/", pronAr: "إكسپِريَنس",
    meaningAr: "خبرة / تجربة", level: 2, domain: "work",
    explanationAr: "المعرفة العملية المكتسبة عبر الممارسة الطويلة (غير معدود)، أو موقف محدد مررت به في حياتك (معدود).",
    usageNoteAr: "لاحظ الفرق الدقيق: work experience (خبرة عمل - بدون جمع)، بينما a wonderful experience (تجربة رائعة - تُجمع experiences).",
    collocations: [
      { en: "work experience", ar: "خبرة عملية" },
      { en: "firsthand experience", ar: "تجربة مباشرة" },
    ],
    exampleEn: "Traveling abroad gave him unforgettable life experience.",
    exampleAr: "منحه السفر للخارج تجربة حياتية لا تُنسى.",
  },
  // ================= B2 CORE (Upper-Intermediate) =================
  {
    target: "Analyze", pos: "verb", posAr: "فعل", ipa: "/ˈænəlaɪz/", pronAr: "أنَلايز",
    meaningAr: "يحلل / يفحص بعمق", level: 3, domain: "science",
    explanationAr: "تفكيك موضوع أو بيانات أو مشكلة معقدة إلى عناصرها الأساسية لفهم العلاقات والأسباب الكامنة وراءها.",
    usageNoteAr: "تُكتب Analyze في الإنجليزية الأمريكية وAnalyse في البريطانية. الاسم منه analysis والصفة analytical.",
    collocations: [
      { en: "analyze data", ar: "يحلل البيانات" },
      { en: "analyze the situation", ar: "يحلل الموقف" },
    ],
    exampleEn: "Scientists analyze data carefully to discover hidden patterns.",
    exampleAr: "يحلل العلماء البيانات بعناية لاكتشاف الأنماط الخفية.",
  },
  {
    target: "Evidence", pos: "noun", posAr: "اسم", ipa: "/ˈevɪdəns/", pronAr: "إڤِدَنس",
    meaningAr: "دليل / برهان", level: 3, domain: "science",
    explanationAr: "الحقائق أو العلامات أو الوثائق الملموسة التي تثبت صحة ادعاء أو نظرية أو واقعة.",
    usageNoteAr: "كلمة غير معدودة في الإنجليزية! لا تقل evidences أبداً؛ بل قل a piece of evidence أو strong evidence.",
    collocations: [
      { en: "strong evidence", ar: "دليل قوي" },
      { en: "scientific evidence", ar: "دليل علمي" },
    ],
    exampleEn: "There is clear evidence that sleep affects memory.",
    exampleAr: "يوجد دليل واضح على أن النوم يؤثر في الذاكرة.",
  },
  {
    target: "Strategy", pos: "noun", posAr: "اسم", ipa: "/ˈstrætədʒi/", pronAr: "ستراتَجي",
    meaningAr: "استراتيجية / خطة طويلة المدى", level: 3, domain: "work",
    explanationAr: "خطة شاملة مدروسة بعناية تهدف إلى تحقيق هدف كبير على المدى المتوسط أو البعيد.",
    usageNoteAr: "الصفة منها strategic (استراتيجي). تُستخدم بكثرة في الإدارة والتعلم والتخطيط.",
    collocations: [
      { en: "learning strategy", ar: "استراتيجية تعلّم" },
      { en: "develop a strategy", ar: "يضع استراتيجية" },
    ],
    exampleEn: "We need an effective strategy to master five thousand words.",
    exampleAr: "نحتاج إلى استراتيجية فعّالة لإتقان خمسة آلاف كلمة.",
  },
  {
    target: "Significant", pos: "adjective", posAr: "صفة", ipa: "/sɪɡˈnɪfɪkənt/", pronAr: "سِگنفِكَنت",
    meaningAr: "هام / بالغ الأثر", level: 3, domain: "science",
    explanationAr: "يصف أمراً ذا أهمية كبيرة أو تأثيراً واضحاً لا يمكن تجاهله في البحث أو الحياة العملية.",
    usageNoteAr: "أكثر رسمية ودقة من big أو important، وشائعة جداً في التقارير الأكاديمية. عكسها insignificant.",
    collocations: [
      { en: "significant impact", ar: "تأثير ملموس" },
      { en: "significant improvement", ar: "تحسن ملحوظ" },
    ],
    exampleEn: "There was a significant improvement in her speaking fluency.",
    exampleAr: "كان هناك تحسن ملحوظ في طلاقتها بالتحدث.",
  },
  {
    target: "Perspective", pos: "noun", posAr: "اسم", ipa: "/pərˈspektɪv/", pronAr: "پِرسپِكتِڤ",
    meaningAr: "منظور / زاوية نظر", level: 3, domain: "mind",
    explanationAr: "الطريقة أو الزاوية الفكرية التي ينظر بها الشخص إلى قضية ما بناءً على خلفيته وتجاربه.",
    usageNoteAr: "تأتي غالباً في تعبير from a ... perspective (من منظور...) أو gain perspective (يكتسب منظوراً أوسع).",
    collocations: [
      { en: "from my perspective", ar: "من وجهة نظري" },
      { en: "new perspective", ar: "منظور جديد" },
    ],
    exampleEn: "Reading world literature gives you a broader perspective on life.",
    exampleAr: "قراءة الأدب العالمي تمنحك منظوراً أوسع للحياة.",
  },
  // ================= C1 CORE (Advanced) =================
  {
    target: "Ambiguous", pos: "adjective", posAr: "صفة", ipa: "/æmˈbɪɡjuəs/", pronAr: "أمبِگيَوَس",
    meaningAr: "غامض / يحتمل أكثر من معنى", level: 4, domain: "mind",
    explanationAr: "تعبير أو عبارة أو موقف غير محدد بوضوح بحيث يمكن تأويله بأكثر من طريقة متعارضة.",
    usageNoteAr: "الاسم منها ambiguity (غموض). تختلف عن vague (مبهم/غير مفصل) في أن ambiguous يعني وجود معنيين محتملين.",
    collocations: [
      { en: "ambiguous statement", ar: "تصريح غامض" },
      { en: "remain ambiguous", ar: "يبقى مبهماً" },
    ],
    exampleEn: "His ambiguous reply left the committee uncertain about his plan.",
    exampleAr: "ترك رده الغامض اللجنة غير متأكدة من خطته.",
  },
  {
    target: "Pragmatic", pos: "adjective", posAr: "صفة", ipa: "/præɡˈmætɪk/", pronAr: "پراگماتِك",
    meaningAr: "عملي / واقعي", level: 4, domain: "work",
    explanationAr: "وصف للشخص أو الحل الذي يعتمد على النتائج العملية والواقعية الممكنة أكثر من النظريات المثالية المجردة.",
    usageNoteAr: "تُستخدم في النقاشات الإدارية والسياسية كمدح لحسن التصرف العملي (a pragmatic approach).",
    collocations: [
      { en: "pragmatic approach", ar: "منهج عملي واقعي" },
      { en: "pragmatic solution", ar: "حل عملي" },
    ],
    exampleEn: "We need a pragmatic approach to solve this logistical problem.",
    exampleAr: "نحتاج إلى منهج عملي واقعي لحل هذه المشكلة اللوجستية.",
  },
  {
    target: "Resilient", pos: "adjective", posAr: "صفة", ipa: "/rɪˈzɪliənt/", pronAr: "رِزِليَنت",
    meaningAr: "مرن / صامد قادر على التعافي", level: 4, domain: "quality",
    explanationAr: "القدرة على الصمود أمام الأزمات والصعوبات ثم استعادة التوازن والنهوض بسرعة من جديد.",
    usageNoteAr: "الاسم منها resilience (المرونة والصمود النفسي أو المؤسسي). كلمة رفيعة جداً في التقييم المهني.",
    collocations: [
      { en: "resilient economy", ar: "اقتصاد صامد مرن" },
      { en: "stay resilient", ar: "يبقى صامداً" },
    ],
    exampleEn: "Resilient learners treat every mistake as a stepping stone.",
    exampleAr: "المتعلمون الصامدون يتعاملون مع كل خطأ كخطوة نحو التقدم.",
  },
  {
    target: "Inherent", pos: "adjective", posAr: "صفة", ipa: "/ɪnˈhɪrənt/", pronAr: "إنهِرَنت",
    meaningAr: "متأصل / جوهري", level: 4, domain: "science",
    explanationAr: "صفة طبيعية وملازمة لجوهر الشيء لا يمكن فصلها عنه دون تغيير طبيعته.",
    usageNoteAr: "يتبعها عادةً حرف الجر in: risks inherent in the project (المخاطر المتأصلة في المشروع).",
    collocations: [
      { en: "inherent risk", ar: "خطر متأصل" },
      { en: "inherent value", ar: "قيمة جوهرية" },
    ],
    exampleEn: "Curiosity is inherent in human nature from early childhood.",
    exampleAr: "الفضول متأصل في الطبيعة البشرية منذ الطفولة المبكرة.",
  },
  {
    target: "Meticulous", pos: "adjective", posAr: "صفة", ipa: "/məˈtɪkjələs/", pronAr: "مَتِكيَلَس",
    meaningAr: "دقيق للغاية / شديد العناية بالتفاصيل", level: 4, domain: "quality",
    explanationAr: "الاهتمام البالغ بأدق التفاصيل وإتقان العمل بعناية فائقة لتجنب أي خطأ مهما صغر.",
    usageNoteAr: "الظرف منها meticulously (بدقة متناهية). تأتي مع nouns مثل planning, research, attention.",
    collocations: [
      { en: "meticulous attention", ar: "اهتمام دقيق بالتفاصيل" },
      { en: "meticulous planning", ar: "تخطيط متقن للغاية" },
    ],
    exampleEn: "The architect showed meticulous attention to every stone arch.",
    exampleAr: "أظهر المهندس المعماري اهتماماً دقيقاً بكل قوس حجري.",
  },
  // ================= C2 CORE (Elite Mastery) =================
  {
    target: "Ubiquitous", pos: "adjective", posAr: "صفة", ipa: "/juːˈbɪkwɪtəs/", pronAr: "يوبِكوِتَس",
    meaningAr: "منتشر في كل مكان", level: 5, domain: "tech",
    explanationAr: "يصف شيئاً يبدو حاضراً ومنتشراً في كل زمان ومكان في آنٍ واحد بحيث أصبح جزءاً مألوفاً من الحياة.",
    usageNoteAr: "كلمة بلاغية عالية المستوى؛ الاسم منها ubiquity. كثيراً ما توصف بها التكنولوجيا الحديثة أو الرموز الثقافية.",
    collocations: [
      { en: "become ubiquitous", ar: "يصبح منتشراً في كل مكان" },
      { en: "ubiquitous presence", ar: "حضور طاغٍ في كل مكان" },
    ],
    exampleEn: "Smartphones have become ubiquitous across modern cities.",
    exampleAr: "أصبحت الهواتف الذكية منتشرة في كل مكان في المدن الحديثة.",
  },
  {
    target: "Ephemeral", pos: "adjective", posAr: "صفة", ipa: "/ɪˈfemərəl/", pronAr: "إفِمِرَل",
    meaningAr: "عابر / سريع الزوال", level: 5, domain: "nature",
    explanationAr: "شيء لا يدوم طويلاً، يظهر لفترة وجيزة ثم يتلاشى، وغالباً ما يُستخدم في الأدب لوصف الجمال أو الشهرة.",
    usageNoteAr: "عكسها permanent أو enduring أو eternal. مأخوذة من أصل يوناني يعني (يدوم ليوم واحد).",
    collocations: [
      { en: "ephemeral beauty", ar: "جمال عابر" },
      { en: "ephemeral fame", ar: "شهرة زائلة" },
    ],
    exampleEn: "Fame in the digital world is often brief and ephemeral.",
    exampleAr: "الشهرة في العالم الرقمي غالباً ما تكون وجيزة وعابرة.",
  },
  {
    target: "Eloquent", pos: "adjective", posAr: "صفة", ipa: "/ˈeləkwənt/", pronAr: "إلَكوَنت",
    meaningAr: "فصيح / بليغ البيان", level: 5, domain: "mind",
    explanationAr: "قدرة عالية على التعبير بالكلام أو الكتابة بوضوح وجاذبية وإقناع يأسر المستمعين.",
    usageNoteAr: "الاسم منها eloquence (الفصاحة والبلاغة). تُوصف بها الخطب أو الكتّاب أو حتى النظرة الصامتة المعبرة.",
    collocations: [
      { en: "eloquent speech", ar: "خطاب بليغ" },
      { en: "eloquent silence", ar: "صمت بليغ معبّر" },
    ],
    exampleEn: "She delivered an eloquent speech that moved the entire hall.",
    exampleAr: "ألقت خطاباً بليغاً أثّر في القاعة بأكملها.",
  },
  {
    target: "Ineffable", pos: "adjective", posAr: "صفة", ipa: "/ɪnˈefəbl/", pronAr: "إنِفَبَل",
    meaningAr: "يعجز اللسان عن وصفه", level: 5, domain: "nature",
    explanationAr: "شعور أو جمال أو تجربة روحية سامية تبلغ من العظمة حداً تعجز الكلمات العادية عن الإحاطة به.",
    usageNoteAr: "لا يُستخدم للأشياء المزعجة عادةً، بل يُخصّص للجمال المهيب أو السعادة الغامرة والرهبة.",
    collocations: [
      { en: "ineffable beauty", ar: "جمال لا يُوصف" },
      { en: "ineffable joy", ar: "فرحة تفوق الوصف" },
    ],
    exampleEn: "They stood in awe before the ineffable beauty of the night sky.",
    exampleAr: "وقفوا بخشوع أمام الجمال الذي لا يُوصف لسماء الليل.",
  },
  {
    target: "Pernicious", pos: "adjective", posAr: "صفة", ipa: "/pərˈnɪʃəs/", pronAr: "پِرنِشَس",
    meaningAr: "ضار بصورة خفية / مدمّر تدريجياً", level: 5, domain: "society",
    explanationAr: "يصف تأثيراً سلبياً خطيراً يتسلل ببطء وخفاء دون أن يُلاحظ في البداية، ثم يُحدث ضرراً بالغاً.",
    usageNoteAr: "أقوى وأدق من harmful؛ إذ تجمع بين شدة الضرر وخفاء التسلل (مثل الشائعات أو العادات السامة).",
    collocations: [
      { en: "pernicious effect", ar: "أثر مدمّر خفي" },
      { en: "pernicious influence", ar: "تأثير خبيث تدريجي" },
    ],
    exampleEn: "Misinformation has a pernicious effect on public trust.",
    exampleAr: "للمعلومات المضللة أثر مدمّر خفي على ثقة الجمهور.",
  },
];

// Clean dictionary overrides for common A1/A2 words that had noisy entries in en-words.json
const MEANING_OVERRIDES = {
  is: "يكون (للمفرد)",
  are: "يكونون / تكون",
  am: "أكون",
  be: "يكون",
  was: "كان",
  were: "كانوا",
  can: "يستطيع",
  will: "سوف / إرادة",
  may: "ربما / شهر مايو",
  must: "يجب أن",
  shall: "سوف (للاقتراح)",
  should: "ينبغي أن",
  would: "سوف / يودّ",
  could: "استطاع / يمكنه",
  back: "يعود / خلف / ظهر",
  fine: "بخير / ممتاز / دقيق",
  kind: "لطيف / نوع",
  mean: "يعني / يقصد",
  light: "ضوء / خفيف",
  right: "صحيح / يمين / حق",
  left: "يسار / غادر",
  fast: "سريع / بسرعة",
  hard: "صعب / بجد",
  well: "جيداً / بئر",
  play: "يلعب / مسرحية",
  watch: "يشاهد / ساعة يد",
  book: "كتاب / يحجز",
  work: "يعمل / عمل",
  plan: "خطة / يخطط",
  mind: "عقل / يمانع",
  change: "يغيّر / تغيير",
  start: "يبدأ / بداية",
  stop: "يتوقف / محطة",
  turn: "يدور / دور",
  call: "يتصل / ينادي",
  help: "يساعد / مساعدة",
  live: "يعيش / مباشر",
  run: "يركض / يدير",
  keep: "يحفظ / يواصل",
  give: "يعطي",
  take: "يأخذ",
  make: "يصنع / يجعل",
  know: "يعرف",
  think: "يفكر / يعتقد",
  look: "ينظر / يبدو",
  want: "يريد",
  need: "يحتاج",
  feel: "يشعر",
  find: "يجد",
  tell: "يخبر",
  ask: "يسأل / يطلب",
  try: "يحاول",
  leave: "يغادر / يترك",
  stay: "يبقى / يقيم",
  move: "يتحرك / ينتقل",
  show: "يعرض / يُظهر",
  read: "يقرأ",
  write: "يكتب",
  learn: "يتعلّم",
  study: "يدرس",
  build: "يبني",
  create: "يبدع / يُنشئ",
  share: "يشارك",
  save: "يحفظ / ينقذ / يدّخر",
  pay: "يدفع مالاً",
  buy: "يشتري",
  sell: "يبيع",
  open: "يفتح / مفتوح",
  close: "يغلق / قريب",
  clean: "نظيف / ينظف",
  clear: "واضح / صافٍ",
  true: "صحيح / حقيقي",
  free: "حر / مجاني",
  great: "عظيم / رائع",
  good: "جيد",
  best: "الأفضل",
  better: "أفضل",
  high: "مرتفع / عالٍ",
  low: "منخفض",
  large: "كبير / واسع",
  small: "صغير",
  long: "طويل",
  short: "قصير",
  early: "مبكر",
  late: "متأخر",
  new: "جديد",
  old: "قديم / كبير السن",
  young: "شاب / صغير السن",
  easy: "سهل",
  simple: "بسيط",
  important: "مهم",
  special: "خاص",
  different: "مختلف",
  similar: "مشابه",
  possible: "ممكن / محتمل",
  necessary: "ضروري",
  available: "متاح / متوفر",
  common: "شائع / مشترك",
  real: "حقيقي",
  natural: "طبيعي",
  social: "اجتماعي",
  local: "محلي",
  global: "عالمي",
  human: "بشري / إنساني",
  personal: "شخصي",
  public: "عام / للجمهور",
  private: "خاص",
  modern: "حديث / عصري",
  future: "مستقبل",
  past: "ماضي",
  present: "حاضر / هدية",
  history: "تاريخ",
  science: "علم",
  nature: "طبيعة",
  world: "عالم",
  country: "بلد / دولة",
  city: "مدينة",
  street: "شارع",
  road: "طريق",
  room: "غرفة",
  school: "مدرسة",
  college: "كلية",
  university: "جامعة",
  library: "مكتبة",
  office: "مكتب",
  company: "شركة",
  business: "أعمال / تجارة",
  money: "مال / نقود",
  time: "وقت / مرة",
  day: "يوم",
  week: "أسبوع",
  month: "شهر",
  year: "سنة",
  hour: "ساعة",
  night: "ليل",
  today: "اليوم",
  life: "حياة",
  health: "صحة",
  food: "طعام",
  person: "شخص",
  people: "ناس",
  child: "طفل",
  man: "رجل",
  woman: "امرأة",
  story: "قصة",
  language: "لغة",
  word: "كلمة",
  question: "سؤال",
  answer: "إجابة / يجيب",
  reason: "سبب",
  result: "نتيجة",
  problem: "مشكلة",
  solution: "حل",
  idea: "فكرة",
  information: "معلومات",
  knowledge: "معرفة",
  power: "قوة / طاقة",
  energy: "طاقة",
  value: "قيمة",
  quality: "جودة / صفة",
  skill: "مهارة",
  method: "طريقة / أسلوب",
  system: "نظام",
  process: "عملية / إجراء",
  level: "مستوى",
  goal: "هدف",
  success: "نجاح",
};

// Blocklist of non-pedagogical / proper-noun / web-token / inflected-junk words
const BLOCKLIST = new Set([
  "the", "and", "for", "that", "this", "with", "you", "not", "are", "from", "your",
  "have", "was", "will", "can", "all", "one", "out", "use", "any", "there", "only",
  "his", "her", "its", "they", "them", "their", "our", "who", "what", "which", "when",
  "where", "why", "how", "has", "had", "did", "does", "been", "were", "she", "him",
  "www", "http", "https", "html", "css", "php", "sql", "xml", "url", "faq", "pdf",
  "jpg", "gif", "png", "svg", "ascii", "unix", "linux", "windows", "microsoft",
  "google", "yahoo", "sony", "adobe", "intel", "cisco", "oracle", "ebay", "amazon",
  "facebook", "twitter", "youtube", "blog", "blogs", "wiki", "login", "logout", "spam",
  "ebook", "ebooks", "online", "internet", "web", "site", "sites", "page", "pages",
  "click", "download", "upload", "server", "software", "hardware", "database", "email",
  "sex", "sexy", "porn", "porno", "nude", "naked", "gay", "lesbian", "erotic", "fetish",
  "bitch", "fuck", "shit", "dick", "cock", "pussy", "boobs", "ass", "damn", "hell",
  "john", "david", "michael", "robert", "james", "mary", "sarah", "william", "richard",
  "charles", "joseph", "thomas", "christopher", "daniel", "paul", "mark", "donald",
  "george", "kenneth", "steven", "edward", "brian", "ronald", "anthony", "kevin",
  "jason", "matthew", "gary", "timothy", "jose", "larry", "jeffrey", "frank", "scott",
  "eric", "stephen", "andrew", "raymond", "gregory", "joshua", "jerry", "dennis",
  "walter", "patrick", "peter", "harold", "douglas", "henry", "carl", "arthur", "ryan",
  "roger", "joe", "juan", "jack", "albert", "jonathan", "justin", "terry", "gerald",
  "keith", "samuel", "willie", "ralph", "lawrence", "nicholas", "roy", "benjamin",
  "bruce", "brandon", "adam", "harry", "fred", "wayne", "billy", "steve", "louis",
  "jeremy", "aaron", "randy", "howard", "eugene", "carlos", "russell", "bobby", "victor",
  "martin", "ernest", "phillip", "todd", "jesse", "craig", "alan", "shawn", "clarence",
  "sean", "philip", "chris", "johnny", "earl", "jimmy", "antonio", "danny", "bryan",
  "tony", "luis", "mike", "stanley", "leonard", "nathan", "dale", "manuel", "rodney",
  "curtis", "norman", "allen", "marvin", "vincent", "glenn", "jeffery", "travis",
  "jeff", "chad", "jacob", "lee", "melvin", "alfred", "kyle", "francis", "bradley",
  "jesus", "herbert", "frederick", "ray", "joel", "edwin", "don", "eddie", "ricky",
  "troy", "randall", "barry", "alexander", "bernard", "mario", "leroy", "francisco",
  "marcus", "micheal", "theodore", "clifford", "miguel", "oscar", "jay", "jim", "tom",
  "calvin", "alex", "jon", "ronnie", "bill", "lloyd", "tommy", "leon", "derek", "warren",
  "darrell", "jerome", "floyd", "leo", "alvin", "tim", "wesley", "gordon", "dean",
  "greg", "jorge", "dustin", "pedro", "derrick", "dan", "lewis", "zachary", "corey",
  "herman", "maurice", "vernon", "roberto", "clyde", "glen", "hector", "shane", "ricardo",
  "sam", "rick", "lester", "brent", "ramon", "charlie", "tyler", "gilbert", "gene",
  "london", "paris", "tokyo", "berlin", "madrid", "rome", "moscow", "beijing", "dubai",
  "california", "texas", "florida", "york", "chicago", "boston", "seattle", "miami",
  "atlanta", "houston", "dallas", "phoenix", "denver", "detroit", "austin", "las",
  "angeles", "francisco", "diego", "antonio", "jersey", "ohio", "michigan", "virginia",
  "georgia", "carolina", "illinois", "pennsylvania", "arizona", "massachusetts",
  "america", "american", "europe", "european", "asia", "asian", "africa", "african",
  "canada", "canadian", "australia", "australian", "india", "indian", "china", "chinese",
  "japan", "japanese", "france", "french", "germany", "german", "spain", "spanish",
  "italy", "italian", "russia", "russian", "britain", "british", "english", "arabic",
  "jan", "feb", "mar", "apr", "jun", "jul", "aug", "sep", "oct", "nov", "dec",
  "mon", "tue", "wed", "thu", "fri", "sat", "sun", "usa", "uk", "inc", "corp", "ltd",
  "llc", "com", "org", "net", "edu", "gov", "etc", "est", "pst", "gmt", "utc",
  "casino", "poker", "gambling", "lottery", "viagra", "cialis", "pharmacy", "mortgage",
  "nike", "adidas", "canon", "nikon", "honda", "toyota", "ford", "bmw", "dell", "hp",
  "ibm", "intel", "amd", "nvidia", "apple", "samsung", "nokia", "motorola", "disney",
  "isbn", "issn", "doi", "pmid", "tel", "fax", "zip", "sms", "mms", "gps", "dvd",
  "vhs", "cd", "mp3", "mp4", "avi", "usb", "ram", "cpu", "gpu", "lcd", "led", "hd",
]);

// Index sentences by lowercase word token, preferring shorter crisp sentences
const wordToBestSentences = new Map();
const sortedSents = [...rawSentences].sort((a, b) => {
  const lenA = a.text.length;
  const lenB = b.text.length;
  const idealA = lenA >= 18 && lenA <= 85 ? 0 : 1;
  const idealB = lenB >= 18 && lenB <= 85 ? 0 : 1;
  return idealA - idealB || a.level - b.level || lenA - lenB;
});

for (const s of sortedSents) {
  if (!s.text || !s.meaning || s.text.length > 120) continue;
  const tokens = new Set(s.text.toLowerCase().split(/[^a-z']+/).filter((t) => t.length >= 3));
  for (const tok of tokens) {
    if (!wordToBestSentences.has(tok)) {
      wordToBestSentences.set(tok, []);
    }
    const arr = wordToBestSentences.get(tok);
    if (arr.length < 4) arr.push(s);
  }
}

// Accurate POS overrides for high-frequency function words and irregular bases
const POS_OVERRIDES = {
  many: { pos: "determiner", posAr: "محدد كمية" },
  much: { pos: "determiner", posAr: "محدد كمية" },
  more: { pos: "determiner", posAr: "محدد كمية" },
  most: { pos: "determiner", posAr: "محدد كمية" },
  some: { pos: "determiner", posAr: "محدد كمية" },
  any: { pos: "determiner", posAr: "محدد كمية" },
  each: { pos: "determiner", posAr: "محدد" },
  every: { pos: "determiner", posAr: "محدد" },
  both: { pos: "determiner", posAr: "محدد" },
  few: { pos: "determiner", posAr: "محدد كمية" },
  little: { pos: "adjective", posAr: "صفة / كمية" },
  several: { pos: "determiner", posAr: "محدد كمية" },
  such: { pos: "determiner", posAr: "محدد" },
  another: { pos: "determiner", posAr: "محدد" },
  other: { pos: "adjective", posAr: "صفة / ضمير" },
  these: { pos: "determiner", posAr: "اسم إشارة (جمع قريب)" },
  those: { pos: "determiner", posAr: "اسم إشارة (جمع بعيد)" },
  two: { pos: "number", posAr: "عدد" },
  may: { pos: "modal", posAr: "فعل مساعد" },
  would: { pos: "modal", posAr: "فعل مساعد" },
  should: { pos: "modal", posAr: "فعل مساعد" },
  could: { pos: "modal", posAr: "فعل مساعد" },
  must: { pos: "modal", posAr: "فعل مساعد" },
  but: { pos: "conjunction", posAr: "أداة ربط" },
  than: { pos: "conjunction", posAr: "أداة مقارنة" },
  under: { pos: "preposition", posAr: "حرف جر" },
  over: { pos: "preposition", posAr: "حرف جر" },
  above: { pos: "preposition", posAr: "حرف جر" },
  below: { pos: "preposition", posAr: "حرف جر" },
  between: { pos: "preposition", posAr: "حرف جر" },
  among: { pos: "preposition", posAr: "حرف جر" },
  through: { pos: "preposition", posAr: "حرف جر" },
  against: { pos: "preposition", posAr: "حرف جر" },
  without: { pos: "preposition", posAr: "حرف جر" },
  within: { pos: "preposition", posAr: "حرف جر" },
  during: { pos: "preposition", posAr: "حرف جر" },
  before: { pos: "preposition", posAr: "حرف جر / ظرف" },
  after: { pos: "preposition", posAr: "حرف جر / ظرف" },
  since: { pos: "conjunction", posAr: "أداة ربط / حرف جر" },
  until: { pos: "conjunction", posAr: "أداة ربط / حرف جر" },
  about: { pos: "preposition", posAr: "حرف جر" },
  across: { pos: "preposition", posAr: "حرف جر" },
  along: { pos: "preposition", posAr: "حرف جر" },
  around: { pos: "preposition", posAr: "حرف جر / ظرف" },
  behind: { pos: "preposition", posAr: "حرف جر" },
  beside: { pos: "preposition", posAr: "حرف جر" },
  beyond: { pos: "preposition", posAr: "حرف جر" },
  into: { pos: "preposition", posAr: "حرف جر" },
  onto: { pos: "preposition", posAr: "حرف جر" },
  off: { pos: "preposition", posAr: "حرف جر / ظرف" },
  near: { pos: "preposition", posAr: "حرف جر / صفة" },
  toward: { pos: "preposition", posAr: "حرف جر" },
  towards: { pos: "preposition", posAr: "حرف جر" },
  despite: { pos: "preposition", posAr: "حرف جر" },
  except: { pos: "preposition", posAr: "حرف جر" },
  while: { pos: "conjunction", posAr: "أداة ربط" },
  although: { pos: "conjunction", posAr: "أداة ربط" },
  though: { pos: "conjunction", posAr: "أداة ربط" },
  because: { pos: "conjunction", posAr: "أداة ربط" },
  unless: { pos: "conjunction", posAr: "أداة ربط" },
  whether: { pos: "conjunction", posAr: "أداة ربط" },
  however: { pos: "adverb", posAr: "ظرف ربط" },
  therefore: { pos: "adverb", posAr: "ظرف ربط" },
  moreover: { pos: "adverb", posAr: "ظرف ربط" },
  furthermore: { pos: "adverb", posAr: "ظرف ربط" },
  nevertheless: { pos: "adverb", posAr: "ظرف ربط" },
  very: { pos: "adverb", posAr: "ظرف" },
  quite: { pos: "adverb", posAr: "ظرف" },
  rather: { pos: "adverb", posAr: "ظرف" },
  almost: { pos: "adverb", posAr: "ظرف" },
  enough: { pos: "adverb", posAr: "ظرف / محدد" },
  always: { pos: "adverb", posAr: "ظرف" },
  often: { pos: "adverb", posAr: "ظرف" },
  never: { pos: "adverb", posAr: "ظرف" },
  sometimes: { pos: "adverb", posAr: "ظرف" },
  usually: { pos: "adverb", posAr: "ظرف" },
  already: { pos: "adverb", posAr: "ظرف" },
  still: { pos: "adverb", posAr: "ظرف" },
  even: { pos: "adverb", posAr: "ظرف" },
  just: { pos: "adverb", posAr: "ظرف" },
  also: { pos: "adverb", posAr: "ظرف" },
  here: { pos: "adverb", posAr: "ظرف مكان" },
  now: { pos: "adverb", posAr: "ظرف زمان" },
  then: { pos: "adverb", posAr: "ظرف زمان" },
  today: { pos: "adverb", posAr: "ظرف زمان" },
  tomorrow: { pos: "adverb", posAr: "ظرف زمان" },
  yesterday: { pos: "adverb", posAr: "ظرف زمان" },
  again: { pos: "adverb", posAr: "ظرف" },
  away: { pos: "adverb", posAr: "ظرف" },
  together: { pos: "adverb", posAr: "ظرف" },
  soon: { pos: "adverb", posAr: "ظرف زمان" },
  later: { pos: "adverb", posAr: "ظرف زمان" },
  please: { pos: "adverb", posAr: "عبارة طلب / فعل" },
  early: { pos: "adjective", posAr: "صفة / ظرف" },
  well: { pos: "adverb", posAr: "ظرف / بخير" },
  full: { pos: "adjective", posAr: "صفة" },
  set: { pos: "verb", posAr: "فعل / اسم" },
  own: { pos: "adjective", posAr: "صفة / فعل" },
  same: { pos: "adjective", posAr: "صفة" },
  next: { pos: "adjective", posAr: "صفة" },
  last: { pos: "adjective", posAr: "صفة" },
  first: { pos: "adjective", posAr: "صفة / ترتيب" },
  second: { pos: "adjective", posAr: "صفة / اسم" },
  third: { pos: "adjective", posAr: "صفة" },
  high: { pos: "adjective", posAr: "صفة" },
  long: { pos: "adjective", posAr: "صفة" },
  short: { pos: "adjective", posAr: "صفة" },
  young: { pos: "adjective", posAr: "صفة" },
  old: { pos: "adjective", posAr: "صفة" },
  new: { pos: "adjective", posAr: "صفة" },
  large: { pos: "adjective", posAr: "صفة" },
  small: { pos: "adjective", posAr: "صفة" },
  big: { pos: "adjective", posAr: "صفة" },
  great: { pos: "adjective", posAr: "صفة" },
  good: { pos: "adjective", posAr: "صفة" },
  bad: { pos: "adjective", posAr: "صفة" },
  best: { pos: "adjective", posAr: "صفة تفضيل" },
  better: { pos: "adjective", posAr: "صفة مقارنة" },
  right: { pos: "adjective", posAr: "صفة / اسم" },
  left: { pos: "adjective", posAr: "صفة / اسم" },
  true: { pos: "adjective", posAr: "صفة" },
  false: { pos: "adjective", posAr: "صفة" },
  real: { pos: "adjective", posAr: "صفة" },
  clear: { pos: "adjective", posAr: "صفة" },
  sure: { pos: "adjective", posAr: "صفة" },
  hard: { pos: "adjective", posAr: "صفة / ظرف" },
  easy: { pos: "adjective", posAr: "صفة" },
  free: { pos: "adjective", posAr: "صفة" },
  open: { pos: "adjective", posAr: "صفة / فعل" },
  close: { pos: "verb", posAr: "فعل / صفة" },
  able: { pos: "adjective", posAr: "صفة" },
  ready: { pos: "adjective", posAr: "صفة" },
  see: { pos: "verb", posAr: "فعل" },
  get: { pos: "verb", posAr: "فعل" },
  like: { pos: "verb", posAr: "فعل / حرف جر" },
  find: { pos: "verb", posAr: "فعل" },
  buy: { pos: "verb", posAr: "فعل" },
  make: { pos: "verb", posAr: "فعل" },
  add: { pos: "verb", posAr: "فعل" },
  read: { pos: "verb", posAr: "فعل" },
  need: { pos: "verb", posAr: "فعل" },
  know: { pos: "verb", posAr: "فعل" },
  travel: { pos: "verb", posAr: "فعل / اسم" },
  post: { pos: "verb", posAr: "فعل / اسم" },
  order: { pos: "noun", posAr: "اسم / فعل" },
  type: { pos: "noun", posAr: "اسم / فعل" },
  book: { pos: "noun", posAr: "اسم / فعل" },
  name: { pos: "noun", posAr: "اسم / فعل" },
  list: { pos: "noun", posAr: "اسم / فعل" },
  date: { pos: "noun", posAr: "اسم" },
  back: { pos: "adverb", posAr: "ظرف / اسم" },
  top: { pos: "noun", posAr: "اسم / صفة" },
  people: { pos: "noun", posAr: "اسم جمع" },
  home: { pos: "noun", posAr: "اسم / ظرف" },
  time: { pos: "noun", posAr: "اسم" },
  year: { pos: "noun", posAr: "اسم" },
  day: { pos: "noun", posAr: "اسم" },
  health: { pos: "noun", posAr: "اسم" },
  world: { pos: "noun", posAr: "اسم" },
  work: { pos: "verb", posAr: "فعل / اسم" },
  music: { pos: "noun", posAr: "اسم" },
  city: { pos: "noun", posAr: "اسم" },
  number: { pos: "noun", posAr: "اسم" },
  message: { pos: "noun", posAr: "اسم" },
  video: { pos: "noun", posAr: "اسم" },
  school: { pos: "noun", posAr: "اسم" },
  group: { pos: "noun", posAr: "اسم" },
  mail: { pos: "noun", posAr: "اسم / فعل" },
  map: { pos: "noun", posAr: "اسم" },
  program: { pos: "noun", posAr: "اسم" },
  life: { pos: "noun", posAr: "اسم" },
  way: { pos: "noun", posAr: "اسم" },
  hotel: { pos: "noun", posAr: "اسم" },
  store: { pos: "noun", posAr: "اسم / فعل" },
  line: { pos: "noun", posAr: "اسم" },
  office: { pos: "noun", posAr: "اسم" },
  business: { pos: "noun", posAr: "اسم" },
};

// Simple, genuinely understandable teaching guides for essential high-frequency words
const SIMPLE_WORD_GUIDES = {
  new: {
    explanationAr: "تصف أي شيء لم يُستخدم من قبل أو وصل للتو بمعنى «جديد»، وعكسها old (قديم).",
    usageNoteAr: "تأتي قبل الاسم مباشرة مثل: a new phone، أو بعد is/are مثل: My shoes are new.",
    collocations: [{ en: "new year", ar: "سنة جديدة" }, { en: "brand new", ar: "جديد تماماً" }],
  },
  more: {
    explanationAr: "تعني «أكثر» أو «زيادة عن الموجود»، وتُستعمل للمقارنة (more beautiful = أجمل) أو لطلب المزيد.",
    usageNoteAr: "تُستخدم مع المعدود وغير المعدود: more books / more water، وعكسها less (أقل).",
    collocations: [{ en: "more time", ar: "وقت أكثر" }, { en: "one more", ar: "واحد إضافي" }],
  },
  home: {
    explanationAr: "تعني «البيت» أو المكان الذي تسكن فيه وتشعر فيه بالراحة والأمان، وليس مجرد مبنى مثل house.",
    usageNoteAr: "لا نضع قبلها to أو the مع الأفعال اليومية: نقول go home وat home.",
    collocations: [{ en: "at home", ar: "في البيت" }, { en: "go home", ar: "يعود للبيت" }],
  },
  about: {
    explanationAr: "لها استخدامان أساسيان: «عن / بخصوص» موضوع ما (talk about)، أو «تقريباً» مع الأرقام والأوقات (about 5 minutes).",
    usageNoteAr: "بعدها يأتي اسم أو فعل منتهٍ بـ ing: How about going out? (ما رأيك بالخروج؟).",
    collocations: [{ en: "talk about", ar: "يتحدث عن" }, { en: "about ten", ar: "حوالي عشرة" }],
  },
  free: {
    explanationAr: "تعني «مجاني» بدون فلوس، أو «حر / متفرغ» بدون انشغال أو قيود.",
    usageNoteAr: "لتسأل شخصاً هل هو متفرغ قل: Are you free tonight? وعكسها busy أو paid.",
    collocations: [{ en: "free time", ar: "وقت الفراغ" }, { en: "for free", ar: "مجاناً" }],
  },
  but: {
    explanationAr: "أداة ربط تعني «لكن»، تربط بين جملتين متقابلتين أو فكرتين عكس بعض.",
    usageNoteAr: "يأتي قبلها غالباً فاصلة إذا ربطت جملتين كاملتين: I tried, but I failed.",
    collocations: [{ en: "nothing but", ar: "لا شيء سوى" }, { en: "but still", ar: "ولكن مع ذلك" }],
  },
  other: {
    explanationAr: "تعني «آخر / غيره» للإشارة إلى شخص أو شيء مختلف عمّا ذُكر للتو.",
    usageNoteAr: "تأتي قبل الاسم الجمع أو غير المعدود (other people)، أما للمفرد فنستخدم another.",
    collocations: [{ en: "each other", ar: "بعضهما بعضاً" }, { en: "other hand", ar: "الناحية الأخرى" }],
  },
  information: {
    explanationAr: "تعني «معلومات» أو بيانات مفيدة عن موضوع أو شخص معين.",
    usageNoteAr: "كلمة غير معدودة في الإنجليزية! لا تُجمع بـ s أبداً ولا تأخذ a (نقول some information).",
    collocations: [{ en: "more information", ar: "معلومات أكثر" }, { en: "personal information", ar: "معلومات شخصية" }],
  },
  time: {
    explanationAr: "تعني «الوقت» بشكل عام (غير معدود)، وإذا جُمعت (times) فتعني «مرات» مثل three times.",
    usageNoteAr: "للسؤال عن الساعة نقول: What time is it?، وتعبير on time يعني في الموعد تماماً.",
    collocations: [{ en: "on time", ar: "في الموعد" }, { en: "have time", ar: "لديه وقت" }],
  },
  may: {
    explanationAr: "فعل مساعد يعني «ربما / قد» للاحتمال، أو لطلب الإذن بأدب شديد (May I come in?).",
    usageNoteAr: "يأتي بعدها الفعل بصيغته الأصلية دائماً بدون to (may rain وليس may to rain).",
    collocations: [{ en: "may I", ar: "هل لي أن..." }, { en: "may be", ar: "ربما يكون" }],
  },
  see: {
    explanationAr: "تعني «يرى» بالعين بشكل طبيعي، وتُستخدم كثيراً بمعنى «أفهم» في المحادثة (I see!).",
    usageNoteAr: "فعل غير قياسي: ماضيه saw (رأى) والتصريف الثالث seen. عندما تودّع أحداً قل See you!",
    collocations: [{ en: "see you soon", ar: "أراك قريباً" }, { en: "let me see", ar: "دعني أرى" }],
  },
  here: {
    explanationAr: "ظرف مكان يعني «هنا» أي في هذا الموضع القريب من المتكلم، وعكسه there (هناك).",
    usageNoteAr: "تُقال عند مناولة شيء لشخص: Here you are! (تفضل).",
    collocations: [{ en: "right here", ar: "هنا تماماً" }, { en: "here you are", ar: "تفضل" }],
  },
  business: {
    explanationAr: "تعني «عمل تجاري / شركة» أو مجال التجارة والأعمال عموماً، وأحياناً تعني «شأن خاص».",
    usageNoteAr: "تُنطق (بِزنِس) بمقطعين فقط وليس ثلاثاً! وعبارة None of your business تعني: هذا لا يخصك.",
    collocations: [{ en: "small business", ar: "مشروع صغير" }, { en: "do business", ar: "يمارس التجارة" }],
  },
  also: {
    explanationAr: "تعني «أيضاً / كذلك»، وتُضيف فكرة أو معلومة جديدة على الكلام السابق.",
    usageNoteAr: "تأتي غالباً قبل الفعل الأساسي (I also like tea) أو بعد is/are (She is also a doctor).",
    collocations: [{ en: "not only ... also", ar: "ليس فقط بل أيضاً" }],
  },
  now: {
    explanationAr: "ظرف زمان يعني «الآن» في هذه اللحظة الحاضرة.",
    usageNoteAr: "عبارة right now تعني «حالاً / في هذه الثانية»، وfrom now on تعني «من الآن فصاعداً».",
    collocations: [{ en: "right now", ar: "الآن حالاً" }, { en: "from now on", ar: "من الآن فصاعداً" }],
  },
  get: {
    explanationAr: "من أكثر أفعال الإنجليزية استخداماً: معناه الأساسي «يحصل على»، ومع صفة يصبح بمعنى «يصير/يصبح» (get tired = يتعب).",
    usageNoteAr: "ماضيه got. يدخل في عشرات التعابير اليومية مثل get up (يستيقظ) وget home (يصل للبيت).",
    collocations: [{ en: "get up", ar: "يستيقظ" }, { en: "get ready", ar: "يستعد" }],
  },
  first: {
    explanationAr: "تعني «الأول» في الترتيب، أو «أولاً» قبل كل شيء، وعكسها last (الأخير).",
    usageNoteAr: "عندما تحكي خطوات قل First,... ثم Next,... وأخيراً Finally,...",
    collocations: [{ en: "first time", ar: "أول مرة" }, { en: "at first", ar: "في البداية" }],
  },
  would: {
    explanationAr: "فعل مساعد يُستخدم للطلب اللطيف (Would you help me?) أو للتعبير عن رغبة بأدب (I would like water).",
    usageNoteAr: "تذكّر: حرف l في وسطها ساكن لا يُنطق أبداً، فتُنطق «وُد».",
    collocations: [{ en: "would like", ar: "يودّ / يرغب" }, { en: "would you mind", ar: "هل تمانع" }],
  },
  some: {
    explanationAr: "تعني «بعض» أو كمية غير محددة، وتُستخدم في الجمل المثبتة مع الجمع وغير المعدود.",
    usageNoteAr: "في السؤال والنفي نبدّلها بـ any غالباً، إلا في الطلب المهذب: Can I have some water?",
    collocations: [{ en: "some people", ar: "بعض الناس" }, { en: "some time", ar: "بعض الوقت" }],
  },
  these: {
    explanationAr: "اسم إشارة للجمع القريب ويعني «هؤلاء / هذه» (لأشياء أو أشخاص قريبين منك الآن).",
    usageNoteAr: "هي جمع كلمة this (هذا للقريب)، ويأتي بعدها فعل جمع دائماً (These are my keys).",
    collocations: [{ en: "these days", ar: "هذه الأيام" }],
  },
  like: {
    explanationAr: "كفعل تعني «يُحب / يعجبه»، وكحرف جر تعني «مثل / يشبه» (looks like his father).",
    usageNoteAr: "لا تخلط بين What is he like? (كيف شخصيته؟) وWhat does he look like? (كيف شكله؟).",
    collocations: [{ en: "feel like", ar: "يرغب في" }, { en: "look like", ar: "يشبه" }],
  },
  than: {
    explanationAr: "كلمة مقارنة تعني «مِنْ» وتأتي بعد صفة المقارنة: bigger than (أكبر من)، better than (أفضل من).",
    usageNoteAr: "لا تخلطها بـ then (ثم)! للمقارنة نكتب than بحرف a.",
    collocations: [{ en: "more than", ar: "أكثر من" }, { en: "better than", ar: "أفضل من" }],
  },
  find: {
    explanationAr: "فعل يعني «يجد» شيئاً ضائعاً أو يكتشف معلومة بعد بحث.",
    usageNoteAr: "فعل غير قياسي: ماضيه found (وجد). وعبارة find out تعني «يكتشف الحقيقة».",
    collocations: [{ en: "find out", ar: "يكتشف" }, { en: "hard to find", ar: "صعب الإيجاد" }],
  },
  date: {
    explanationAr: "تعني «تاريخ اليوم» (مثل 15 مايو)، أو «موعد محدد»، كما تعني «تمرة»!",
    usageNoteAr: "للسؤال عن تاريخ اليوم نقول: What is the date today? وعبارة up to date تعني «مُحدَّث».",
    collocations: [{ en: "up to date", ar: "مُحدّث / عصري" }, { en: "due date", ar: "موعد التسليم" }],
  },
  back: {
    explanationAr: "تُستخدم بمعنى «العودة للخلف أو للوراء» (come back = يرجع)، وكاسم تعني «الظهر» في الجسم أو «الجهة الخلفية».",
    usageNoteAr: "عبارة I'll be right back تعني «سأعود فوراً»، وcall back تعني «يعاود الاتصال».",
    collocations: [{ en: "come back", ar: "يعود" }, { en: "call back", ar: "يعاود الاتصال" }],
  },
  top: {
    explanationAr: "تعني «القمة / أعلى شيء»، أو «الأفضل / المتصدر» (top student = الطالب الأول).",
    usageNoteAr: "نقول on top of (فوق / على قمة كذا)، وعكسها bottom (الأسفل / القاع).",
    collocations: [{ en: "on top of", ar: "على قمة / فوق" }, { en: "top priority", ar: "أولوية قصوى" }],
  },
  people: {
    explanationAr: "اسم جمع يعني «الناس / الأشخاص»، وهو الجمع الطبيعي لكلمة person (شخص).",
    usageNoteAr: "انتبه: لا نضيف لها s! وهي تعامل معاملة الجمع دائماً: People are friendly.",
    collocations: [{ en: "many people", ar: "أشخاص كثيرون" }, { en: "young people", ar: "الشباب" }],
  },
  list: {
    explanationAr: "تعني «قائمة» مرتبة من العناصر أو الأسماء (مثل قائمة التسوق)، وكفعل تعني «يُدرج في قائمة».",
    usageNoteAr: "نقول make a list (يكتب قائمة) وshopping list (قائمة التسوق).",
    collocations: [{ en: "shopping list", ar: "قائمة التسوق" }, { en: "on the list", ar: "ضمن القائمة" }],
  },
  name: {
    explanationAr: "تعني «الاسم» الذي يُعرف به الشخص أو الشيء، وكفعل تعني «يُسمّي».",
    usageNoteAr: "الاسم الأول first name واسم العائلة last name / surname.",
    collocations: [{ en: "full name", ar: "الاسم الكامل" }, { en: "first name", ar: "الاسم الأول" }],
  },
  just: {
    explanationAr: "كلمة سريعة ومفيدة: تعني «فقط / مجرد» (just a minute)، أو «للتو / قبل لحظات» (I just arrived).",
    usageNoteAr: "عند التهدئة أو التقليل من أمر قل: Just relax (فقط استرخِ). وكصفة تعني «عادل».",
    collocations: [{ en: "just a minute", ar: "دقيقة فقط" }, { en: "just in time", ar: "في الوقت المناسب تماماً" }],
  },
  over: {
    explanationAr: "حرف جر يعني «فوق» بدون تلامس (يمر فوقه)، أو «انتهى» (The game is over)، أو «أكثر من» مع الأرقام.",
    usageNoteAr: "عبارة over there تعني «هناك»، وall over the world تعني «في كل أنحاء العالم».",
    collocations: [{ en: "game over", ar: "انتهت اللعبة" }, { en: "all over", ar: "في كل مكان" }],
  },
  year: {
    explanationAr: "تعني «سنة / عام» (12 شهراً). الجمع years.",
    usageNoteAr: "مع السنوات نقول in (in 2026). وnew year تعني العام الجديد.",
    collocations: [{ en: "every year", ar: "كل سنة" }, { en: "next year", ar: "السنة القادمة" }],
  },
  day: {
    explanationAr: "تعني «يوم» (24 ساعة) أو «فترة النهار»، والجمع days.",
    usageNoteAr: "مع أيام الأسبوع أو كلمة day محددة نستخدم حرف الجر on: on a sunny day.",
    collocations: [{ en: "every day", ar: "كل يوم" }, { en: "all day", ar: "طوال اليوم" }],
  },
  into: {
    explanationAr: "حرف جر يدل على الحركة «إلى داخل» مكان أو حالة جديدة (walk into the room = يدخل الغرفة).",
    usageNoteAr: "تختلف عن in (الموجود داخل المكان أصلاً)؛ فـ into تدل على الدخول والحركة نحو الداخل.",
    collocations: [{ en: "go into", ar: "يدخل إلى" }, { en: "turn into", ar: "يتحول إلى" }],
  },
  two: {
    explanationAr: "الرقم «اثنان (2)» في الإنجليزية.",
    usageNoteAr: "حرف w ساكن تماماً! تُنطق «تو» مثل كلمة to وtoo.",
    collocations: [{ en: "two days", ar: "يومان" }, { en: "two of us", ar: "اثنان منا" }],
  },
  health: {
    explanationAr: "تعني «الصحة» الجسدية والنفسية. كلمة غير معدودة.",
    usageNoteAr: "تذكّر: حرفا th يُنطقان «ث»، والصفة منها healthy (صحي).",
    collocations: [{ en: "good health", ar: "صحة جيدة" }, { en: "mental health", ar: "الصحة النفسية" }],
  },
  world: {
    explanationAr: "تعني «العالم» أو الكرة الأرضية بكل من فيها.",
    usageNoteAr: "نقول دائماً the world (مع أداة التعريف the) وaround the world (حول العالم).",
    collocations: [{ en: "around the world", ar: "حول العالم" }, { en: "world cup", ar: "كأس العالم" }],
  },
  work: {
    explanationAr: "كفعل تعني «يعمل / يشتغل» (وتُقال للجهاز بمعنى «شغال»: It works!)، وكاسم تعني «العمل» وهو غير معدود.",
    usageNoteAr: "لا نقول a work بمعنى وظيفة، بل نستخدم a job. ونقول at work (في العمل).",
    collocations: [{ en: "hard work", ar: "عمل جاد" }, { en: "at work", ar: "في العمل" }],
  },
  most: {
    explanationAr: "تعني «معظم / أغلب» (most people)، أو «الأكثر» في التفضيل (the most important = الأهم).",
    usageNoteAr: "عندما نقول معظم الناس لا نضع the: نقول most people وليس the most people.",
    collocations: [{ en: "most people", ar: "معظم الناس" }, { en: "most of all", ar: "أكثر من أي شيء" }],
  },
  music: {
    explanationAr: "تعني «الموسيقى» والألحان. كلمة غير معدودة.",
    usageNoteAr: "لا نقول listen music؛ الفعل listen يحتاج دائماً لحرف الجر to: listen to music.",
    collocations: [{ en: "listen to music", ar: "يستمع للموسيقى" }, { en: "pop music", ar: "موسيقى البوب" }],
  },
  buy: {
    explanationAr: "فعل يعني «يشتري» شيئاً مقابل المال، وعكسه sell (يبيع).",
    usageNoteAr: "فعل غير قياسي: ماضيه bought (تُنطق بوت، وgh ساكنة!).",
    collocations: [{ en: "buy online", ar: "يشتري عبر الإنترنت" }],
  },
  make: {
    explanationAr: "فعل يعني «يصنع» أو «يجعل» أو «يُعدّ» شيئاً لم يكن موجوداً (مثل إعداد القهوة أو اتخاذ قرار).",
    usageNoteAr: "ماضيه made. نستخدمه مع القرارات والخطأ: make a decision / make a mistake (وليس do).",
    collocations: [{ en: "make a mistake", ar: "يرتكب خطأ" }, { en: "make sure", ar: "يتأكد" }],
  },
  should: {
    explanationAr: "فعل مساعد يعني «ينبغي / يُفضّل أن» لإعطاء نصيحة أو اقتراح مفيد.",
    usageNoteAr: "حرف l ساكن لا يُنطق (تُنطق شُد). بعدها الفعل مباشرة بدون to: You should sleep early.",
    collocations: [{ en: "you should", ar: "يجدر بك أن" }],
  },
  post: {
    explanationAr: "تعني «ينشر» منشوراً أو يُرسل بالبريد، وكاسم تعني «منشور» على الإنترنت أو «وظيفة / بريد».",
    usageNoteAr: "شائعة جداً في وسائل التواصل بمعنى منشور (a new post).",
    collocations: [{ en: "post office", ar: "مكتب البريد" }, { en: "new post", ar: "منشور جديد" }],
  },
  city: {
    explanationAr: "تعني «مدينة كبيرة»، أكبر من town (بلدة) وvillage (قرية).",
    usageNoteAr: "الجمع cities (نحوّل y إلى ies). وحرف c الأول يُنطق س مثل city.",
    collocations: [{ en: "city center", ar: "وسط المدينة" }, { en: "big city", ar: "مدينة كبيرة" }],
  },
  add: {
    explanationAr: "فعل يعني «يُضيف» شيئاً إلى آخر، أو «يجمع» أرقاماً في الحساب.",
    usageNoteAr: "نقول add A to B (أضف كذا إلى كذا)، والاسم منها addition (إضافة).",
    collocations: [{ en: "add to cart", ar: "أضف للسلة" }, { en: "add sugar", ar: "يضيف سكراً" }],
  },
  number: {
    explanationAr: "تعني «رقم» أو «عدد» (مثل رقم الهاتف أو عدد الطلاب).",
    usageNoteAr: "تختصر أحياناً بـ No. مثل No. 1. وعبارة a number of تعني «عدد من».",
    collocations: [{ en: "phone number", ar: "رقم الهاتف" }, { en: "a number of", ar: "عدد من" }],
  },
  please: {
    explanationAr: "تُستخدم للطلب بأدب بمعنى «من فضلك / لو سمحت»، وكفعل رسمي تعني «يُسعد / يُرضي».",
    usageNoteAr: "يمكن وضعها في أول الطلب أو آخره: Pass me the salt, please.",
    collocations: [{ en: "yes, please", ar: "نعم، من فضلك" }],
  },
  message: {
    explanationAr: "تعني «رسالة» نصية أو صوتية أو مكتوبة تُرسل لشخص آخر.",
    usageNoteAr: "الجمع messages. الأفعال الشائعة معها: send a message / leave a message.",
    collocations: [{ en: "text message", ar: "رسالة نصية" }, { en: "leave a message", ar: "يترك رسالة" }],
  },
  after: {
    explanationAr: "تعني «بعد» سواء في الوقت (after lunch) أو في الترتيب، وعكسها before (قبل).",
    usageNoteAr: "تعبير after all يعني «في نهاية المطاف / على أي حال».",
    collocations: [{ en: "after work", ar: "بعد العمل" }, { en: "soon after", ar: "بعد ذلك بقليل" }],
  },
  best: {
    explanationAr: "تعني «الأفضل على الإطلاق»، وهي صيغة التفضيل القصوى من كلمة good (جيد).",
    usageNoteAr: "تأخذ غالباً the قبلها: the best book، إلا مع صفات الملكية مثل my best friend.",
    collocations: [{ en: "the best", ar: "الأفضل" }, { en: "all the best", ar: "أتمنى لك كل التوفيق" }],
  },
  then: {
    explanationAr: "تعني «ثم» لترتيب الأحداث، أو «حينها / عندئذٍ» للإشارة إلى ذلك الوقت.",
    usageNoteAr: "انتبه للفرق: then بالـ e تعني «ثم»، بينما than بالـ a للمقارنة.",
    collocations: [{ en: "and then", ar: "وبعد ذلك" }, { en: "since then", ar: "منذ ذلك الحين" }],
  },
  good: {
    explanationAr: "صفة تعني «جيد / طيب / ممتاز»، وعكسها bad (سيء).",
    usageNoteAr: "للتعبير عن المهارة في شيء نقول good at: She is good at English (بارعة في الإنجليزية).",
    collocations: [{ en: "good idea", ar: "فكرة جيدة" }, { en: "good at", ar: "بارع في" }],
  },
  video: {
    explanationAr: "تعني «فيديو / مقطع مرئي» مسجل أو يُعرض على الشاشة.",
    usageNoteAr: "الجمع videos بإضافة s فقط. والفعل معها watch a video أو record a video.",
    collocations: [{ en: "video call", ar: "مكالمة فيديو" }, { en: "watch a video", ar: "يشاهد فيديو" }],
  },
  well: {
    explanationAr: "ظرف يعني «بشكل جيد»، وهي الظرف الخاص بكلمة good (فلا نقول He speaks English good بل well). وكاسم تعني «بئر ماء».",
    usageNoteAr: "عندما يسألك أحد How are you? يمكنك الرد: I'm doing well (أنا بخير). وأول الكلام Well,... تعني «حسناً».",
    collocations: [{ en: "very well", ar: "جيد جداً" }, { en: "as well", ar: "أيضاً" }],
  },
  high: {
    explanationAr: "صفة تعني «عالي / مرتفع» في الارتفاع أو السعر أو المستوى، وعكسها low (منخفض).",
    usageNoteAr: "حرفا gh ساكنان لا يُنطقان، فتُنطق «هاي». للمباني والجبال نستخدم high، أما للأشخاص فنستخدم tall.",
    collocations: [{ en: "high school", ar: "المدرسة الثانوية" }, { en: "high quality", ar: "جودة عالية" }],
  },
  school: {
    explanationAr: "تعني «المدرسة» التي يتعلم فيها الطلاب.",
    usageNoteAr: "حرفا ch هنا يُنطقان «ك» وليس «تش» (سكول)! ونقول go to school بدون أداة the.",
    collocations: [{ en: "at school", ar: "في المدرسة" }, { en: "high school", ar: "المدرسة الثانوية" }],
  },
  through: {
    explanationAr: "تعني «عبر / من خلال» عند المرور وسط شيء أو نفق أو مرحلة.",
    usageNoteAr: "حرفا gh في النهاية ساكنان تماماً! تُنطق «ثرو».",
    collocations: [{ en: "go through", ar: "يمرّ بـ" }, { en: "through the door", ar: "عبر الباب" }],
  },
  each: {
    explanationAr: "تعني «كل واحد على حدة» عندما تركز على كل فرد أو عنصر بمفرده داخل مجموعة.",
    usageNoteAr: "يأتي بعدها اسم مفرد وفعل مفرد دائماً: Each student has a book.",
    collocations: [{ en: "each other", ar: "بعضهم بعضاً" }, { en: "each day", ar: "كل يوم" }],
  },
  order: {
    explanationAr: "تعني «طلب» (في مطعم أو متجر إلكتروني) أو «ترتيب» أو «أمر»، وكفعل تعني «يطلب».",
    usageNoteAr: "عبارة in order to تعني «لكي / من أجل أن»، وout of order تعني «معطّل / لا يعمل».",
    collocations: [{ en: "in order to", ar: "من أجل أن" }, { en: "place an order", ar: "يقدّم طلباً" }],
  },
  very: {
    explanationAr: "ظرف يعني «جداً» ويأتي قبل الصفة أو الظرف لتقوية معناه (very hot = حار جداً).",
    usageNoteAr: "لا تضعها مباشرة قبل الفعل (لا تقل I very like it، بل I like it very much).",
    collocations: [{ en: "very much", ar: "كثيراً جداً" }, { en: "very good", ar: "جيد جداً" }],
  },
  book: {
    explanationAr: "كاسم تعني «كتاب»، وكفعل تعني «يحجز» (مثل حجز تذكرة سفر أو غرفة فندق أو طاولة).",
    usageNoteAr: "عند السفر كلمة book a flight تعني حجز رحلة طيران وليس كتابة كتاب!",
    collocations: [{ en: "read a book", ar: "يقرأ كتاباً" }, { en: "book a room", ar: "يحجز غرفة" }],
  },
  read: {
    explanationAr: "فعل يعني «يقرأ» كتاباً أو نصاً ويفهمه.",
    usageNoteAr: "خدعة مهمة: تُكتب read في الحاضر والماضي، لكن تُنطق في الحاضر (ريد) وفي الماضي (رِد مثل اللون الأحمر red!).",
    collocations: [{ en: "read carefully", ar: "يقرأ بعناية" }],
  },
  group: {
    explanationAr: "تعني «مجموعة» من الأشخاص أو الأشياء مجتمعة معاً لغرض مشترك.",
    usageNoteAr: "نقول a group of + اسم جمع: a group of friends (مجموعة أصدقاء).",
    collocations: [{ en: "a group of", ar: "مجموعة من" }, { en: "group work", ar: "عمل جماعي" }],
  },
  need: {
    explanationAr: "فعل يعني «يحتاج» إلى شيء ضروري (أقوى من want التي تعني مجرد رغبة).",
    usageNoteAr: "إذا تبعها فعل آخر نضع to بينهما: I need to sleep (أحتاج أن أنام).",
    collocations: [{ en: "need help", ar: "يحتاج مساعدة" }, { en: "no need", ar: "لا حاجة" }],
  },
  many: {
    explanationAr: "تعني «كثير» وتُستخدم فقط مع الأسماء التي يمكن عدّها بالواحد (many books / many people).",
    usageNoteAr: "عكسها few (قليل). وللأشياء التي لا تُعدّ مثل الماء والوقت نستخدم much بدل many.",
    collocations: [{ en: "many people", ar: "أشخاص كثيرون" }, { en: "how many", ar: "كم عدد" }],
  },
  set: {
    explanationAr: "كفعل تعني «يضبط / يجهّز» (مثل ضبط المنبه أو تجهيز الطاولة)، وكاسم تعني «طقم / مجموعة متكاملة».",
    usageNoteAr: "فعل مريح جداً: الحاضر والماضي والتصريف الثالث كلها set بدون تغيير!",
    collocations: [{ en: "set an alarm", ar: "يضبط منبهاً" }, { en: "set a goal", ar: "يحدد هدفاً" }],
  },
  under: {
    explanationAr: "حرف جر يعني «تحت / أسفل شيء ما» مباشرة (under the bed)، وعكسه above أو over.",
    usageNoteAr: "يُستخدم أيضاً مع الحالات المعنوية مثل under control (تحت السيطرة) وunder pressure (تحت الضغط).",
    collocations: [{ en: "under control", ar: "تحت السيطرة" }, { en: "under the table", ar: "تحت الطاولة" }],
  },
  mail: {
    explanationAr: "تعني «البريد» سواء الرسائل الورقية أو البريد الإلكتروني (e-mail)، وكفعل تعني «يرسل بالبريد».",
    usageNoteAr: "كلمة غير معدودة عموماً: Check your mail (تفقد بريدك).",
    collocations: [{ en: "check mail", ar: "يتفقد البريد" }, { en: "send by mail", ar: "يرسل بالبريد" }],
  },
  full: {
    explanationAr: "صفة تعني «ممتلئ» للشيء (full cup)، وتُقال عن نفسك بمعنى «شبعان» بعد الطعام (I'm full!).",
    usageNoteAr: "تأخذ حرف الجر of: full of energy (مليء بالطاقة). وعكسها empty (فارغ).",
    collocations: [{ en: "full of", ar: "مليء بـ" }, { en: "full time", ar: "دوام كامل" }],
  },
  map: {
    explanationAr: "تعني «خريطة» توضح الطرق والمدن والأماكن.",
    usageNoteAr: "نستخدم حرف الجر on مع الخريطة: Show it to me on the map.",
    collocations: [{ en: "world map", ar: "خريطة العالم" }, { en: "on the map", ar: "على الخريطة" }],
  },
  program: {
    explanationAr: "تعني «برنامج» دراسي أو تلفزيوني أو حاسوبي أو خطة أنشطة منظمة.",
    usageNoteAr: "تُكتب program في الإنجليزية الأمريكية، وprogramme في البريطانية (ما عدا برامج الحاسوب).",
    collocations: [{ en: "computer program", ar: "برنامج حاسوب" }, { en: "training program", ar: "برنامج تدريبي" }],
  },
  life: {
    explanationAr: "تعني «الحياة» بكل ما فيها، وعكسها death (الموت).",
    usageNoteAr: "عند جمعها نُبدّل f إلى ves فتصبح lives (أرواح/حيوات).",
    collocations: [{ en: "daily life", ar: "الحياة اليومية" }, { en: "real life", ar: "الحياة الواقعية" }],
  },
  know: {
    explanationAr: "فعل يعني «يعرف» معلومة أو شخصاً أو كيف يفعل شيئاً.",
    usageNoteAr: "تذكّر: حرف k في البداية ساكن تماماً لا يُنطق! فتُنطق «نو» مثل no. والماضي knew.",
    collocations: [{ en: "you know", ar: "كما تعلم" }, { en: "know how to", ar: "يعرف كيف" }],
  },
  way: {
    explanationAr: "تعني «طريق» للوصول لمكان، أو «طريقة / أسلوب» لعمل شيء.",
    usageNoteAr: "عبارة by the way تعني «بالمناسبة»، وon the way تعني «في الطريق».",
    collocations: [{ en: "by the way", ar: "بالمناسبة" }, { en: "on my way", ar: "في طريقي" }],
  },
  could: {
    explanationAr: "هي الماضي من can بمعنى «استطاع»، وتُستخدم أيضاً في الحاضر للطلب بأدب (Could you help me?).",
    usageNoteAr: "حرف l ساكن لا يُنطق، فتُنطق «كُد». ويأتي بعدها الفعل مجرداً بدون to.",
    collocations: [{ en: "could you", ar: "هل يمكنك (بأدب)" }],
  },
  great: {
    explanationAr: "صفة تعني «عظيم / رائع جداً»، أقوى من good بكثير.",
    usageNoteAr: "تُقال في المحادثة كتحمس وموافقة: That's great! (هذا رائع!).",
    collocations: [{ en: "great job", ar: "عمل رائع" }, { en: "great idea", ar: "فكرة عظيمة" }],
  },
  hotel: {
    explanationAr: "تعني «فندق» يُقيم فيه المسافرون مؤقتاً.",
    usageNoteAr: "النبرة (التشديد) على المقطع الثاني: هو-تِل، ونستخدم معها stay at a hotel.",
    collocations: [{ en: "hotel room", ar: "غرفة فندق" }, { en: "stay at a hotel", ar: "يقيم في فندق" }],
  },
  real: {
    explanationAr: "صفة تعني «حقيقي / واقعي»، وليس خيالياً أو مزيفاً.",
    usageNoteAr: "الظرف منها really (حقاً / فعلاً) وهو شائع جداً في الكلام اليومي.",
    collocations: [{ en: "real life", ar: "الحياة الواقعية" }, { en: "for real", ar: "حقاً / بجد" }],
  },
  must: {
    explanationAr: "فعل مساعد قوي يعني «يجب حتماً» لوجود ضرورة أو قانون أو استنتاج أكيد.",
    usageNoteAr: "تُكتب بدون حرف s مع he/she: He must go. والنفي mustn't يعني «ممنوع».",
    collocations: [{ en: "you must", ar: "يجب عليك" }],
  },
  store: {
    explanationAr: "كاسم تعني «متجر / محل» لبيع البضائع (مرادفة لـ shop)، وكفعل تعني «يُخزّن».",
    usageNoteAr: "تُستخدم كثيراً في الإنجليزية الأمريكية بمعنى محل (grocery store = بقالة).",
    collocations: [{ en: "online store", ar: "متجر إلكتروني" }, { en: "department store", ar: "متجر شامل" }],
  },
  travel: {
    explanationAr: "فعل يعني «يسافر» من بلد أو مدينة لأخرى، وكاسم غير معدود يعني «السفر» عموماً.",
    usageNoteAr: "لا تقل a travel! للرحلة الواحدة نستخدم a trip أو a journey.",
    collocations: [{ en: "travel abroad", ar: "يسافر للخارج" }, { en: "air travel", ar: "السفر جواً" }],
  },
  off: {
    explanationAr: "تدل على الانفصال أو التوقف أو الإغلاق: turn off (يُطفئ)، take off (يخلع / تقلع الطائرة)، day off (يوم إجازة).",
    usageNoteAr: "عكسها غالباً on (تشغيل / على).",
    collocations: [{ en: "turn off", ar: "يُطفئ" }, { en: "day off", ar: "يوم إجازة" }],
  },
  line: {
    explanationAr: "تعني «خط» مرسوم، أو «سطر» مكتوب، أو «طابور» انتظار، أو «خط اتصال».",
    usageNoteAr: "عبارة online تعني «متصل بالإنترنت»، وwait in line تعني «ينتظر في الطابور».",
    collocations: [{ en: "in line", ar: "في الطابور" }, { en: "phone line", ar: "خط الهاتف" }],
  },
  before: {
    explanationAr: "تعني «قبل» في الزمن أو المكان أو الترتيب، وعكسها after (بعد).",
    usageNoteAr: "تأتي قبل الاسم أو الجملة: Wash your hands before eating (اغسل يديك قبل الأكل).",
    collocations: [{ en: "before long", ar: "قريباً جداً" }, { en: "day before", ar: "اليوم السابق" }],
  },
  right: {
    explanationAr: "لها ثلاث معانٍ أساسية: «صحيح» (عكس wrong)، «يمين» (عكس left)، و«حق» مثل حقوق الإنسان.",
    usageNoteAr: "حرفا gh ساكنان لا يُنطقان (تُنطق رايت). وعبارة You're right تعني «أنت محق».",
    collocations: [{ en: "right now", ar: "الآن حالاً" }, { en: "all right", ar: "حسناً / بخير" }],
  },
  type: {
    explanationAr: "كاسم تعني «نوع / صنف» (مرادفة لـ kind)، وكفعل تعني «يكتب على لوحة المفاتيح».",
    usageNoteAr: "نقول a type of + اسم: What type of food do you like?",
    collocations: [{ en: "type of", ar: "نوع من" }, { en: "blood type", ar: "فصيلة الدم" }],
  },
  because: {
    explanationAr: "أداة ربط تعني «لأن / بسبب»، وتُستخدم لتوضيح سبب حدوث شيء ما.",
    usageNoteAr: "بعد because تأتي جملة كاملة (فاعل + فعل)، أما before اسم مباشر فنقول because of + اسم.",
    collocations: [{ en: "because of", ar: "بسبب (متبوعة باسم)" }],
  },
  those: {
    explanationAr: "اسم إشارة للجمع البعيد يعني «أولئك / تلك» (لأشخاص أو أشياء بعيدة عنك).",
    usageNoteAr: "هي جمع كلمة that (ذلك للبعيد)، وعكسها في القرب these.",
    collocations: [{ en: "in those days", ar: "في تلك الأيام" }],
  },
  office: {
    explanationAr: "تعني «مكتب» للعمل الإداري أو غرفة خاصة بالعمل.",
    usageNoteAr: "نقول in the office (في المكتب) وpost office (مكتب البريد).",
    collocations: [{ en: "post office", ar: "مكتب البريد" }, { en: "office hours", ar: "ساعات العمل المكتبي" }],
  },
};

// Build crisp, genuine, non-robotic simple Arabic explanation for any word
function buildSimpleExplanation(word, meaningAr, posInfo) {
  const low = word.toLowerCase();
  if (SIMPLE_WORD_GUIDES[low]) return SIMPLE_WORD_GUIDES[low].explanationAr;

  const cap = word.charAt(0).toUpperCase() + word.slice(1);
  // Real morphology breakdown when prefix/suffix reveals the core meaning clearly
  if (low.startsWith("un") && low.length > 5 && posInfo.pos === "adjective") {
    return `صفة تعني «${meaningAr}»؛ وتبدأ بالبادئة (un-) التي تعطي معنى النفي أو العكس.`;
  }
  if (low.startsWith("re") && low.length > 5 && posInfo.pos === "verb") {
    return `فعل يعني «${meaningAr}»؛ وغالباً ما تدل البادئة (re-) على تكرار الفعل أو إعادته.`;
  }
  if (low.endsWith("less") && low.length > 6) {
    return `صفة تعني «${meaningAr}»؛ واللاحقة (-less) في آخرها تعني دائماً «بدون / عديم الشيء».`;
  }
  if (low.endsWith("ful") && low.length > 5) {
    return `صفة تعني «${meaningAr}»؛ واللاحقة (-ful) تعني «مليء بـ أو يتّصف بالشيء».`;
  }
  if (low.endsWith("ly") && posInfo.pos === "adverb") {
    return `ظرف يعني «${meaningAr}» يصف كيف يحدث الفعل (اللاحقة -ly تحوّل الصفة إلى ظرف).`;
  }
  if (low.endsWith("able") || low.endsWith("ible")) {
    return `صفة تعني «${meaningAr}»؛ واللاحقة (-able/-ible) تعني «قابل لـ أو يمكن فعله».`;
  }
  if (low.endsWith("ness") || low.endsWith("tion") || low.endsWith("ment")) {
    return `اسم يعني «${meaningAr}»؛ تستعمله في الجملة كفاعل أو مفعول به للحديث عن هذا المفهوم.`;
  }

  switch (posInfo.pos) {
    case "verb":
      return `فعل يدل على القيام بـ «${meaningAr}»؛ يتبدّل شكله مع الزمن (حاضر / ماضٍ) حسب توقيت الجملة.`;
    case "adjective":
      return `صفة تصف الاسم بمعنى «${meaningAr}»؛ وتأتي عادةً قبل الاسم (مثل: ${low} ...) أو بعد is / are.`;
    case "adverb":
      return `ظرف يوضح متى أو كيف أو بدرجة كم يقع الشيء بمعنى «${meaningAr}».`;
    case "preposition":
      return `حرف جر يعني «${meaningAr}»؛ يربط بين الكلمات ليحدد المكان أو الزمان أو العلاقة قبل الاسم.`;
    case "conjunction":
      return `أداة ربط تعني «${meaningAr}»؛ تصل بين جملتين أو فكرتين لتوضيح العلاقة بينهما.`;
    case "determiner":
      return `محدّد كمية أو إشارة يعني «${meaningAr}»؛ يأتي قبل الاسم لتوضيح عدده أو تحديده.`;
    case "noun":
      return `اسم يعني «${meaningAr}»؛ يشير إلى هذا الشيء أو المعنى في الكلام والكتابة.`;
    default:
      return `كلمة «${cap}» تعني «${meaningAr}»؛ تأمل موقعها في المثال أدناه لتفهم استخدامها الطبيعي في الجملة.`;
  }
}

// Build factual pronunciation, spelling, or sentence-pattern tip (never fake filler)
function buildPracticalTip(word, posInfo, exampleEn) {
  const low = word.toLowerCase();
  if (SIMPLE_WORD_GUIDES[low]) return SIMPLE_WORD_GUIDES[low].usageNoteAr;

  const tips = [];

  // Genuine pronunciation/spelling pattern clues
  if (low.startsWith("kn")) {
    tips.push("تذكّر في النطق: حرف (k) في بداية kn- ساكن لا يُنطق أبداً.");
  } else if (low.startsWith("wr")) {
    tips.push("تذكّر في النطق: حرف (w) قبل r ساكن لا يُنطق.");
  } else if (/igh/.test(low)) {
    tips.push("انتبه للإملاء: حرفا (gh) داخل -igh ساكنان تماماً، وحرف i يُمدّ (آي).");
  } else if (low.endsWith("tion")) {
    tips.push("النهاية (-tion) تُنطق دائماً «شِن» وهي من أشهر علامات الأسماء.");
  } else if (low.endsWith("sion")) {
    tips.push("النهاية (-sion) تُنطق «جِن» أو «شِن» حسب الحرف الذي يسبقها.");
  } else if (low.includes("ph")) {
    tips.push("حرفا (ph) يُنطقان معاً مثل حرف الفاء (ف).");
  } else if (low.includes("th")) {
    tips.push("حرفا (th) يُنطقان «ث» أو «ذ» بإخراج طرف اللسان برفق.");
  } else if (low.endsWith("mb") && low.length <= 6) {
    tips.push("تذكّر: حرف (b) في نهاية -mb غالباً ساكن لا يُنطق.");
  }

  // Real preposition or collocation observed directly in the verified example sentence
  if (tips.length === 0 && exampleEn) {
    const prepRegex = new RegExp(`\\b${low}\\s+(to|for|with|from|on|in|at|of|about|by)\\b`, "i");
    const m = exampleEn.match(prepRegex);
    if (m) {
      tips.push(`لاحظ في المثال أن «${word}» جاء معها حرف الجر (${m[1].toLowerCase()}) لربط المعنى.`);
    }
  }

  if (tips.length === 0 && posInfo.pos === "adjective" && exampleEn) {
    tips.push("الصفات في الإنجليزية لا تتغير مع المفرد أو الجمع (تبقى بنفس الشكل دائماً).");
  }

  return tips[0] || "";
}

// Helper: infer POS cleanly
function inferPos(word, meaningAr) {
  const w = word.toLowerCase();
  if (POS_OVERRIDES[w]) return POS_OVERRIDES[w];

  const m = meaningAr.trim();
  if (w.endsWith("ly") && w.length > 4 && !["family", "early", "only", "holy", "ugly", "friendly", "lonely", "daily", "supply", "reply", "apply"].includes(w)) {
    return { pos: "adverb", posAr: "ظرف" };
  }
  if (
    w.endsWith("tion") || w.endsWith("sion") || w.endsWith("ment") ||
    w.endsWith("ness") || w.endsWith("ity") || w.endsWith("ance") ||
    w.endsWith("ence") || w.endsWith("ship") || w.endsWith("ism")
  ) {
    return { pos: "noun", posAr: "اسم" };
  }
  if (
    w.endsWith("able") || w.endsWith("ible") || w.endsWith("ful") ||
    w.endsWith("less") || w.endsWith("ous") || w.endsWith("ive") ||
    w.endsWith("ical") || w.endsWith("ic") || w.endsWith("al") ||
    w.endsWith("ent") || w.endsWith("ant")
  ) {
    if (!w.endsWith("ment") && !w.endsWith("animal") && !w.endsWith("hospital") && !w.endsWith("material") && !w.endsWith("capital")) {
      return { pos: "adjective", posAr: "صفة" };
    }
  }
  if (
    w.endsWith("ize") || w.endsWith("ise") || w.endsWith("ify") || w.endsWith("ate")
  ) {
    if (!["private", "climate", "candidate", "accurate", "adequate", "chocolate", "certificate", "immediate", "appropriate", "separate", "fortunate"].includes(w)) {
      return { pos: "verb", posAr: "فعل" };
    }
  }
  const firstMeaningToken = m.split(/[،,/]/)[0].trim();
  if (/^(ي|ت|ن)[ء-ي]{2,}$/.test(firstMeaningToken) && !m.startsWith("ال")) {
    return { pos: "verb", posAr: "فعل" };
  }
  if (m.startsWith("ال")) {
    return { pos: "noun", posAr: "اسم" };
  }
  return { pos: "word", posAr: "مفردة" };
}

// Helper: infer visual semantic domain
function inferDomain(word, meaningAr) {
  const txt = `${word} ${meaningAr}`.toLowerCase();
  if (/(family|friend|person|people|child|parent|mother|father|brother|sister|human|man|woman|neighbor|guest|smile|love|marry|team)/.test(txt)) return "people";
  if (/(house|home|room|kitchen|bed|door|window|roof|chair|table|sleep|clean|build|garden|wall|floor)/.test(txt)) return "home";
  if (/(food|water|bread|eat|drink|cook|fruit|apple|coffee|tea|milk|rice|meat|sugar|salt|dinner|lunch|breakfast|hungry)/.test(txt)) return "food";
  if (/(tree|sun|moon|star|sky|rain|wind|river|sea|ocean|mountain|forest|flower|plant|animal|bird|earth|weather|climate|cloud)/.test(txt)) return "nature";
  if (/(travel|car|train|plane|bus|road|street|market|shop|buy|sell|price|money|hotel|ticket|airport|map|journey|city|country|port)/.test(txt)) return "travel";
  if (/(work|job|career|office|company|business|manage|plan|goal|skill|project|meeting|leader|success|achieve|report|team|strategy)/.test(txt)) return "work";
  if (/(computer|phone|digital|data|network|machine|engine|device|screen|code|signal|system|electric|energy|power|modern)/.test(txt)) return "tech";
  if (/(science|study|research|analyze|evidence|theory|experiment|method|number|measure|fact|reason|result|logic|book|learn|school|university)/.test(txt)) return "science";
  if (/(think|mind|idea|memory|knowledge|dream|understand|believe|know|perspective|imagine|focus|remember|opinion|wisdom|eloquent)/.test(txt)) return "mind";
  if (/(law|court|right|rule|society|public|community|culture|history|peace|freedom|justice|vote|policy|nation|citizen)/.test(txt)) return "society";
  if (/(good|great|best|happy|bright|strong|fast|clear|true|beautiful|honest|brave|resilient|meticulous|significant)/.test(txt)) return "quality";
  return "action";
}

function cleanMeaning(word, rawMeaning) {
  const lower = word.toLowerCase();
  if (MEANING_OVERRIDES[lower]) return MEANING_OVERRIDES[lower];
  let m = String(rawMeaning || "").trim();
  m = m.replace(/\s+/g, " ").replace(/،\s*الكحول$/, "").trim();
  if (m.length > 42) {
    const parts = m.split(/[،,/]/).map((s) => s.trim()).filter(Boolean);
    if (parts.length > 1) m = parts.slice(0, 2).join(" / ");
  }
  return m || word;
}

// Build exact 5,000 words across 6 CEFR levels:
// A1: 600, A2: 800, B1: 1000, B2: 1000, C1: 900, C2: 700 => Total 5,000!
const LEVEL_QUOTAS = [
  {
    levelId: "ox-a1", code: "A1", nameAr: "مبتدئ تأسيسي",
    tagAr: "أول 600 كلمة جوهرية",
    descriptionAr: "أهم 600 كلمة في الحياة اليومية، الأسرة، البيت، الطعام، والأفعال الأساسية.",
    color: "emerald",
    image: "",
    quota: 600,
    sourceLevel: 0,
  },
  {
    levelId: "ox-a2", code: "A2", nameAr: "أساسي متماسك",
    tagAr: "800 كلمة للحياة اليومية",
    descriptionAr: "التسوق، السفر، الروتين اليومي، الصحة، والطقس للتحدث بثقة.",
    color: "blue",
    image: "",
    quota: 800,
    sourceLevel: 1,
  },
  {
    levelId: "ox-b1", code: "B1", nameAr: "متوسط واثق",
    tagAr: "1,000 كلمة للعمل والتواصل",
    descriptionAr: "مفردات العمل، الدراسة، وصف التجارب، والتعبير عن الرأي.",
    color: "amber",
    image: "",
    quota: 1000,
    sourceLevel: 2,
  },
  {
    levelId: "ox-b2", code: "B2", nameAr: "فوق المتوسط",
    tagAr: "1,000 كلمة أكاديمية ومهنية",
    descriptionAr: "المفردات التحليلية، الحجج المنطقية، العلوم، والاقتصاد.",
    color: "purple",
    image: "",
    quota: 1000,
    sourceLevel: 3,
  },
  {
    levelId: "ox-c1", code: "C1", nameAr: "متقدم احترافي",
    tagAr: "900 كلمة للفصاحة والدقة",
    descriptionAr: "التعابير الرفيعة، المعاني الضمنية، والخطاب الأكاديمي والقيادي.",
    color: "indigo",
    image: "",
    quota: 900,
    sourceLevel: 4,
  },
  {
    levelId: "ox-c2", code: "C2", nameAr: "نخبة وإتقان تام",
    tagAr: "700 كلمة لمستوى الخبراء",
    descriptionAr: "مفردات البلاغة والأدب والفكر والعلوم الدقيقة لمستوى الإتقان التام.",
    color: "rose",
    image: "",
    quota: 700,
    sourceLevel: 5,
  },
];

const usedLower = new Set();
const levelBuckets = [[], [], [], [], [], []];

// 1. Seed curated gold-standard words first in each level
let globalWordNum = 1;
for (const cw of CURATED_WORDS) {
  const low = cw.target.toLowerCase();
  if (usedLower.has(low)) continue;
  usedLower.add(low);
  const sents = wordToBestSentences.get(low) || [];
  const secondSent = sents.find((s) => s.text && s.text !== cw.exampleEn);
  levelBuckets[cw.level].push({
    ...cw,
    target: cw.target.charAt(0).toUpperCase() + cw.target.slice(1),
    example2En: secondSent?.text || "",
    example2Ar: secondSent?.meaning || "",
  });
}

const OX_UNSAFE_EN_RE =
  /\b(sex|sexual|sexually|sexuality|sexy|sensual\w*|erotic\w*|porn|porno|pornography|xxx|nude|nudity|naked|fetish\w*|orgasm\w*|orgy|threesome|masturbat\w*|penis|vagina|vulva|clitoris|boob|boobs|tit|tits|nipple|nipples|breast|breasts|breastfeed\w*|anal|oral|fuck\w*|shit\w*|bitch\w*|whore\w*|slut\w*|bastard\w*|dick\w*|cock\w*|pussy|cunt\w*|asshole\w*|hooker\w*|prostitut\w*|escort|stripper|stripped|condom\w*|viagra|dildo\w*|hentai|incest\w*|rape|raped|raping|rapist|molest\w*|pedophil\w*|bdsm|kinky|kink\w*|horny|lesbian\w*|gay|homosexual\w*|bisexual\w*|transgender\w*|queer|queerer|lgbt\w*|sodomy|adultery|fornicat\w*|cum|jizz|sperm|semen|ejaculat\w*|erection|libido|arousal|foreplay|caress\w*|bestiality|coitus|hymen|nymphomaniac\w*|raunchy|saucy|randy|eunuch\w*|testicle\w*|scrotum|genital\w*|pubic|lust|seduc\w*|brothel\w*|lingerie|bikini|panties|thong|bra|intercourse|virgin|virgins|virginity|virgo|maiden\w*|harlot|concubine|pimp|pervert\w*|deviant|obscene|vulgar|lewd|indecent|crotch|insemination|peyote|tryst|shag\w*|pee|peed|peeing|piss\w*|poop\w*|feces|excrement|urine|urinary|urology|menstrual|menstruat\w*|squirt\w*|spank\w*|muff|crap\w*|turd\w*|fart\w*|ganja|marijuana|cannabis|cocaine|heroin|meth|opium|ecstasy|lsd|narcotic\w*|vodka|whiskey|whisky|beer|beers|wine|wines|tequila|cocktail\w*|martini\w*|manhattan|mead|liquor|champagne|rum|gin|brewery|drunk|drunken|hangover|wino|casino|gambl\w*|poker|roulette|cigarette\w*|cigar\w*|tobacco|vape|rollie|kkk|nazi\w*|whitey|midget\w*|cutthroat|slur\w*)\b/i;

const OX_UNSAFE_AR_RE =
  /(جنس|جنسي|إباح|عاري|عارية|ثدي|قضيب|مهبل|شرج|مؤخرة|عاهر|زنا|شاذ|شذوذ|مثلي|سحاق|لوطي|نكاح|دعارة|بغاء|سكس|نيك|شهوة|شبق|إغتصاب|اغتصاب|مداعب|بهيمي|عذراء|بكارة|غشاء البكارة|خصي|مخصي|فرج المرأة|خمر|كحول|نبيذ|بيرة|جعة|ويسكي|فودكا|مارتيني|كوكتيل|سكران|ثمل|قمار|كازينو|بوكر|حشيش|ماريجوانا|كوكايين|هيروين|مخدرات|سجائر|سيجارة|ملابس داخلية|نذل|سافل|بذيء|بذاء|ماخور|تبول|البول|المبولة|غائط|براز|سفاح)/i;

const OX_BANNED_EXTRAS = new Set([
  "user", "said", "made", "using", "results", "found", "got", "met", "won", "ran", "ate", "hid", "dug",
  "taken", "known", "given", "written", "spoken", "broken", "driven", "eaten", "chosen", "fallen",
  "getting", "hitting", "wrapped", "scarred", "lit", "hung", "sped", "trod", "sewn", "outdone", "overdid",
  "doc", "tech", "pcs", "phd", "nasa", "ansi", "noaa", "osha", "usda", "cern", "yuck", "pooh",
  "mongolia", "guatemala", "togo",
  "bob", "ann", "ben", "ken", "kelly", "missouri", "philadelphia", "netherlands", "yuba", "ito",
  "abu", "ibn", "han", "shu", "boo", "huh", "bah", "jew", "poodle", "gratis", "sumo",
  "hong", "iowa", "diego", "dave", "massachusetts", "maryland", "pittsburgh", "samoa", "ecuador",
  "fujitsu", "medicaid", "marjorie", "maguire", "maloney", "madsen", "walcott", "gustafson",
  "jansen", "susanne", "whittaker", "schubert", "greensboro", "dutton", "ryder", "francesca",
  "bailey", "joshua", "ada", "aus", "massey", "morrissey", "siberian", "vampire", "biblical",
  "yale", "owen", "ali", "joey", "gail", "amos", "lowe", "webb", "bach", "khan", "pitt", "polk",
  "kerr", "lange", "locke", "otis", "caine", "tristan", "odin", "hera", "luna", "pegasus",
  "aphrodite", "hercules", "janus", "gatsby", "jeremiah", "andre", "brent", "rodriguez",
  "pasadena", "sheraton", "thames", "usenet", "tibet", "babylon", "chiang", "bordeaux",
  "scarborough", "wimbledon", "pretoria", "siam", "erie", "maya", "mayans", "yuan", "velcro",
  "pong", "pogo", "chevy", "deere", "scylla", "bolshevik", "samaritan", "mack", "bart", "hank",
  "beck", "gage", "lang", "levine", "sutherland", "keynes", "cheyenne", "monmouth", "patti",
  "richter", "chinatown", "acapulco", "polynesia", "neapolitan", "pullman", "tate", "bridgeport",
  "terre", "jive", "kosher", "jewish", "christianity", "tibetan", "lutheran", "protestant",
  "gaelic", "mayo", "nile", "yank", "rods", "vans", "jerseys", "anomalies", "martinis", "personalities",
  "immorality", "debauchery", "jess", "mcmahon", "mcnulty", "effie", "finn", "cochran",
  "pandora", "dade", "haifa", "min", "cheerleaders", "goodwin", "goodyear", "goodrich", "goodman", "goodies",
  "jesus", "christ", "jesuits", "bible", "rabbi", "talmud",
]);

const allRawLowerSet = new Set(rawWords.map((t) => String(t[0] || "").trim().toLowerCase()));
const OX_VALID_ICS = new Set([
  "physics", "mathematics", "politics", "economics", "ethics", "statistics", "electronics",
  "mechanics", "genetics", "linguistics", "optics", "acoustics", "dynamics", "logistics",
  "robotics", "analytics", "graphics", "athletics", "aesthetics", "classics", "comics",
  "tactics", "ceramics", "cosmetics", "antibiotics", "ergonomics", "forensics",
]);

function isRedundantInflection(low) {
  if (low.endsWith("s") && !low.endsWith("ss") && !low.endsWith("us") && !low.endsWith("is") && (!low.endsWith("ics") || !OX_VALID_ICS.has(low)) && allRawLowerSet.has(low.slice(0, -1))) return true;
  if (low.endsWith("es") && !low.endsWith("ies") && allRawLowerSet.has(low.slice(0, -2))) return true;
  if (low.endsWith("ies") && allRawLowerSet.has(low.slice(0, -3) + "y")) return true;
  if (low.endsWith("ied") && low.length > 4 && allRawLowerSet.has(low.slice(0, -3) + "y")) return true;
  if (low.endsWith("iest") && low.length > 5 && allRawLowerSet.has(low.slice(0, -4) + "y")) return true;
  if (low.endsWith("ing") && (allRawLowerSet.has(low.slice(0, -3)) || allRawLowerSet.has(low.slice(0, -3) + "e") || (low.length > 5 && low[low.length - 4] === low[low.length - 5] && allRawLowerSet.has(low.slice(0, -4))))) return true;
  if (low.endsWith("ed") && (allRawLowerSet.has(low.slice(0, -2)) || allRawLowerSet.has(low.slice(0, -1)) || (low.length > 4 && low[low.length - 3] === low[low.length - 4] && allRawLowerSet.has(low.slice(0, -3))))) return true;
  return false;
}

const candidatesBySourceLevel = [[], [], [], [], [], []];
for (const tuple of rawWords) {
  const [rawW, pronAr, rawMeaning, lvl] = tuple;
  if (typeof rawW !== "string") continue;
  const low = rawW.trim().toLowerCase();
  if (!/^[a-z]{3,15}$/.test(low)) continue;
  if (BLOCKLIST.has(low) || OX_BANNED_EXTRAS.has(low)) continue;
  if (!rawMeaning || typeof rawMeaning !== "string") continue;
  if (OX_UNSAFE_EN_RE.test(low) || OX_UNSAFE_AR_RE.test(rawMeaning)) continue;
  if (/ - .*(?:أمريكي|بريطاني|فرنسي|إنجليزي|إيطالي|أسباني|ألماني|صيني|ياباني)/.test(rawMeaning)) continue;
  if (/^[a-zA-Z0-9\s]+$/.test(rawMeaning.trim())) continue;
  const fixedMeaning = low === "steer" && rawMeaning.includes("مخصي") ? "يوجّه / يقود" : rawMeaning;
  const srcLvl = Math.min(5, Math.max(0, Number(lvl) || 0));
  candidatesBySourceLevel[srcLvl].push({
    low,
    pronAr: pronAr || "",
    rawMeaning: fixedMeaning,
    hasSentence: wordToBestSentences.has(low),
  });
}

// Sort each level's candidates: words WITH verified sentences first, keeping frequency order!
for (let l = 0; l < 6; l++) {
  const withS = candidatesBySourceLevel[l].filter((c) => c.hasSentence);
  const withoutS = candidatesBySourceLevel[l].filter((c) => !c.hasSentence);
  candidatesBySourceLevel[l] = [...withS, ...withoutS];
}

// Fill each level bucket strictly to its quota (total = 5,000)
for (let l = 0; l < 6; l++) {
  const quota = LEVEL_QUOTAS[l].quota;
  const searchOrder = [l, ...[0, 1, 2, 3, 4, 5].filter((x) => x !== l).sort((a, b) => Math.abs(a - l) - Math.abs(b - l))];

  for (const srcL of searchOrder) {
    if (levelBuckets[l].length >= quota) break;
    for (const cand of candidatesBySourceLevel[srcL]) {
      if (levelBuckets[l].length >= quota) break;
      const low = cand.low;
      if (usedLower.has(low)) continue;
      if (isRedundantInflection(low)) continue;
      if (l >= 2 && low.length <= 3) continue;
      if (low.endsWith("s") && !low.endsWith("ss") && !low.endsWith("us") && !low.endsWith("is")) {
        const base = low.slice(0, -1);
        if (base.length >= 3 && wordToBestSentences.has(base)) continue;
      }

      usedLower.add(low);
      const target = low.charAt(0).toUpperCase() + low.slice(1);
      const meaningAr = cleanMeaning(low, cand.rawMeaning);
      const posInfo = inferPos(low, meaningAr);
      const domain = inferDomain(low, meaningAr);
      const sents = wordToBestSentences.get(low) || [];
      const bestSent = sents[0];
      const secondSent = sents[1];
      const exampleEn = bestSent ? bestSent.text : "";
      const exampleAr = bestSent ? bestSent.meaning : "";
      const guide = SIMPLE_WORD_GUIDES[low];

      levelBuckets[l].push({
        target,
        pos: posInfo.pos,
        posAr: posInfo.posAr,
        ipa: "",
        pronAr: cand.pronAr,
        meaningAr,
        level: l,
        domain,
        explanationAr: buildSimpleExplanation(low, meaningAr, posInfo),
        usageNoteAr: buildPracticalTip(low, posInfo, exampleEn),
        collocations: guide?.collocations ?? [],
        exampleEn,
        exampleAr,
        example2En: secondSent?.text || "",
        example2Ar: secondSent?.meaning || "",
      });
    }
  }
}

// Group each level's words into units of 5 words with descriptive Arabic unit titles
const UNIT_THEMES_AR = {
  people: "الناس والعلاقات",
  home: "البيت والحياة اليومية",
  food: "الغذاء والصحة",
  nature: "الطبيعة والزمن",
  travel: "التنقل والتسوق",
  work: "العمل والمهارات",
  tech: "التقنية والأنظمة",
  science: "العلم والتحليل",
  mind: "الفكر والإدراك",
  society: "المجتمع والقانون",
  quality: "الصفات والدقة",
  action: "الأفعال والحركة",
};

const oxfordLevels = LEVEL_QUOTAS.map((meta, levelIdx) => {
  const words = levelBuckets[levelIdx];
  const units = [];
  for (let i = 0; i < words.length; i += 5) {
    const chunk = words.slice(i, i + 5).map((w) => ({
      id: `ox-${String(globalWordNum++).padStart(4, "0")}`,
      target: w.target,
      pos: w.pos,
      posAr: w.posAr,
      ipa: w.ipa,
      pronAr: w.pronAr,
      meaningAr: w.meaningAr,
      explanationAr: w.explanationAr,
      usageNoteAr: w.usageNoteAr,
      collocations: w.collocations,
      exampleEn: w.exampleEn,
      exampleAr: w.exampleAr,
      example2En: w.example2En || "",
      example2Ar: w.example2Ar || "",
      domain: w.domain,
    }));

    // Pick dominant domain in this 5-word unit
    const counts = {};
    for (const cw of chunk) counts[cw.domain] = (counts[cw.domain] || 0) + 1;
    const dominantDomain = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "action";
    const unitNum = Math.floor(i / 5) + 1;
    const themeTitle = UNIT_THEMES_AR[dominantDomain] || "مفردات مترابطة";

    units.push({
      unitId: `${meta.levelId}-u${unitNum}`,
      unitNumber: unitNum,
      titleAr: `الوحدة ${unitNum}: ${themeTitle}`,
      subtitleAr: chunk.map((c) => c.target).join(" · "),
      domain: dominantDomain,
      words: chunk,
    });
  }

  return {
    levelId: meta.levelId,
    code: meta.code,
    nameAr: meta.nameAr,
    tagAr: meta.tagAr,
    descriptionAr: meta.descriptionAr,
    color: meta.color,
    image: meta.image,
    wordCount: words.length,
    unitCount: units.length,
    units,
  };
});

const totalWords = oxfordLevels.reduce((sum, l) => sum + l.wordCount, 0);
const totalUnits = oxfordLevels.reduce((sum, l) => sum + l.unitCount, 0);

const output = {
  version: 2,
  totalWords,
  totalUnits,
  levels: oxfordLevels,
};

fs.writeFileSync(path.join(ROOT, "data/oxford-5000.json"), JSON.stringify(output), "utf8");
console.log(`Built Oxford 5000 dataset: ${totalWords} words across ${totalUnits} units.`);
for (const l of oxfordLevels) {
  console.log(`  ${l.code} (${l.nameAr}): ${l.wordCount} words / ${l.unitCount} units`);
}
