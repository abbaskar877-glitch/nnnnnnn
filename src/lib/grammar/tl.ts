import type { LanguageGrammarCurriculum } from "./types";

export const TL_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "tl",
  nameAr: "التاغالوغية",
  nativeName: "Tagalog",
  flag: "🇵🇭",
  dir: "ltr",
  overviewAr:
    "منهج قواعد التاغالوغية (الفلبينية) الكامل من A1 إلى C2: نظام ترتيب الجملة (الفعل أولاً VSO/VOS)، علامات الاسم الثلاث (ang و ng و sa)، أداة الربط ay، نظام البؤرة الفريد (Focus/Voice: بؤرة الفاعل -um-/mag- مقابل بؤرة المفعول -in/i-/-an)، التصريف الجانبي للأزمنة، الرابط الصوتي (ng/-g)، وأدوات الخطاب الدقيقة.",
  rules: [
    // ==================== A1 ====================
    {
      id: "tl-a1-predicate-first-ay",
      level: "A1",
      titleAr: "الجملة الخبرية بتقديم الخبر (VSO) وأداة الربط Ay",
      titleTarget: "Ayos ng Pangungusap (Karaniwan vs. Di-karaniwan)",
      summaryAr: "الترتيب الطبيعي في التاغالوغية يبدأ بالفعل أو الصفة أو الاسم أولاً دون فعل كينونة (is/am/are).",
      formulas: [
        { labelAr: "الترتيب الطبيعي (الأكثر شيوعاً)", pattern: "الخبر (صفة/اسم/فعل) + الفاعل" },
        { labelAr: "الترتيب المقلوب (الرسمي)", pattern: "الفاعل + ay + الخبر" },
      ],
      explanationAr: [
        "لا يوجد في التاغالوغية فعل كينونة مقابل لـ (is/are)؛ بل توضع الصفة أو الاسم أولاً ثم الفاعل: Mabait si Maria (طيبةٌ ماريا = ماريا طيبة).",
        "وإذا أردت البدء بالفاعل (الأسلوب الرسمي أو الكتابي)، تضع أداة الربط (ay) بعد الفاعل: Si Maria ay mabait. وهذه الكلمة ay لا تعني (تكون) بل مجرد فاصلة إعرابية عند التقديم.",
      ],
      examples: [
        { target: "Maganda ang panahon ngayon.", ar: "الطقس جميل اليوم." },
        { target: "Doktor ang tatay ko.", ar: "والدي طبيب." },
        { target: "Ang tatay ko ay doktor.", ar: "والدي طبيب. (أسلوب رسمي بـ ay)" },
      ],
      mistakes: [
        { wrong: "Ang bahay malaki.", right: "Malaki ang bahay / Ang bahay ay malaki.", whyAr: "عند وضع الفاعل أولاً لا بد من إدراج ay قبل الخبر." },
      ],
      quiz: [
        {
          promptAr: "اختر الترتيب الطبيعي المحكي لجملة (الطالب مجتهد — masipag = مجتهد، estudyante = طالب):",
          options: ["Masipag ang estudyante.", "Ang estudyante masipag.", "Ay masipag estudyante.", "Estudyante ang masipag ay."],
          answerIndex: 0,
          explanationAr: "في الترتيب الطبيعي الشائع يسبق الخبرُ (Masipag) الفاعلَ المعرف (ang estudyante) بدون ay.",
        },
      ],
    },
    {
      id: "tl-a1-markers-ang-ng-sa",
      level: "A1",
      titleAr: "علامات الأسماء الثلاث: Ang و Ng و Sa (+ Si/Ni/Kay)",
      titleTarget: "Mga Pananda: Ang, Ng, Sa / Si, Ni, Kay",
      summaryAr: "عمود النحو التاغالوغي: أدوات تحدد الدور الإعرابي للاسم (بؤرة الجملة، المفعول/المضاف، الوجهة/المكان).",
      formulas: [
        { labelAr: "للاسم العام (مفرد/جمع بـ mga)", pattern: "ang (مرفوع/محور) · ng [nang] (غير محور/مضاف) · sa (ظرف مكان/زمان/إلى)" },
        { labelAr: "لأسماء الأعلام (الأشخاص)", pattern: "si (مفرد) / sina (جمع) · ni / nina · kay / kina" },
      ],
      explanationAr: [
        "تُقرأ الأداة النحوية (ng) دائماً بصوت (nang)، وتحدد الاسم غير المحوري أو المضاف إليه مثل: libro ng bata (كتابُ الطفل).",
        "تُستخدم ang لتحديد بؤرة الجملة (الموضوع الرئيسي)، و sa للمكان أو الزمان أو المستقبل/المستفيد: sa Maynila (في مانيلا).",
        "ملاحظة حاسمة: أسماء الأشخاص لا تأخذ ang/ng/sa أبداً، بل تأخذ si / ni / kay.",
      ],
      table: {
        titleAr: "مقارنة علامات الأسماء العامة وأسماء الأعلام",
        headers: ["الوظيفة النحوية", "اسم عام (مفرد)", "اسم علم (شخص)", "اسم علم (جمع/مجموعة)"],
        rows: [
          ["محور الجملة (Focus)", "ang", "si", "sina"],
          ["مضاف / غير محوري", "ng", "ni", "nina"],
          ["مكان / إلى / عند", "sa", "kay", "kina"],
        ],
      },
      examples: [
        { target: "Nagluluto si Nanay ng adobo sa kusina.", ar: "تطبخ أمي طبق الأدوبو في المطبخ." },
        { target: "Ibigay mo ang libro kay Juan.", ar: "أعطِ الكتاب لخوان." },
      ],
      mistakes: [
        { wrong: "Umalis ang Pedro.", right: "Umalis si Pedro.", whyAr: "أسماء الأشخاص تأخذ العلامة si وليس ang." },
      ],
      quiz: [
        {
          promptAr: "اختر العلامة الصحيحة لاسم الشخص المضاف (سيارة ماريا — kotse = سيارة):",
          promptTarget: "kotse ___ Maria",
          options: ["ni", "ng", "si", "kay"],
          answerIndex: 0,
          explanationAr: "المضاف إليه لاسم شخص مفرد يأخذ العلامة ni.",
        },
      ],
    },
    {
      id: "tl-a1-pronouns-ang-ng",
      level: "A1",
      titleAr: "ضمائر الرفع (Ako/Ikaw/Siya) وضمائر الملكية والفاعل غير المحوري (Ko/Mo/Niya)",
      titleTarget: "Mga Panghalip: Ang-form at Ng-form",
      summaryAr: "امتلاك مجموعتين من الضمائر حسب وظيفة الضمير في الجملة، مع تمييز (نحن شامل/حصري).",
      formulas: [
        { labelAr: "ضمائر المحور (Ang-form)", pattern: "ako · ikaw/ka · siya · tayo (شامل) / kami (حصري) · kayo · sila" },
        { labelAr: "ضمائر الملكية / الفاعل (Ng-form)", pattern: "ko · mo · niya · natin / namin · ninyo · nila" },
      ],
      explanationAr: [
        "نلاحظ وجود صيغتين للمخاطب المفرد: (ikaw) في بداية الجملة مثل Ikaw ay mabait، و (ka) بعد الخبر أو الفعل مثل Pilipino ka ba?.",
        "كما تميز التاغالوغية بدقة بين tayo/natin (نحن بما في ذلك أنت يا مستمع) و kami/namin (نحن دونك أنت).",
        "ضمائر المجموعة الثانية (ko, mo, niya...) تأتي بعد الاسم لتعني الملكية: bahay ko (بيتي)، أو بعد أفعال المبني للمفعول لتعبر عن الفاعل.",
      ],
      examples: [
        { target: "Pupunta kami sa Cebu bukas.", ar: "سنذهب نحن (دونك) إلى سيبو غداً." },
        { target: "Gusto ko ang bag mo.", ar: "تعجبني حقيبتك." },
      ],
      mistakes: [
        { wrong: "Guro ikaw.", right: "Guro ka / Ikaw ay guro.", whyAr: "الضمير ikaw يأتي في الصدر فقط؛ بعد الخبر نستخدم ka." },
      ],
      quiz: [
        {
          promptAr: "أي ضمير تستخدمه لـ (نحن) عندما تدعو صديقك الذي تخاطبه للذهاب معك؟",
          options: ["tayo", "kami", "namin", "sila"],
          answerIndex: 0,
          explanationAr: "الضمير tayo هو (نحن الشامل) الذي يشمل المتكلم والمخاطب معاً.",
        },
      ],
    },
    {
      id: "tl-a1-questions-ba-markers",
      level: "A1",
      titleAr: "السؤال بأداة Ba وكلمات الاستفهام الأساسية",
      titleTarget: "Pagtatanong gamit ang 'Ba' at mga Panghalip Pananong",
      summaryAr: "قاعدة التموقع الثاني (Enclitic Rule) للأداة ba وأدوات الاستفهام (Ano, Sino, Saan, Kailan).",
      formulas: [
        { labelAr: "سؤال نعم/لا", pattern: "أول كلمة/عبارة في الجملة + ba + بقية الجملة؟" },
        { labelAr: "أدوات الاستفهام", pattern: "Ano (ماذا) · Sino (من) · Saan (أين) · Kailan (متى) · Bakit (لماذا) · Paano (كيف)" },
      ],
      explanationAr: [
        "الأداة (ba) تجعل الجملة سؤالاً بمعنى (هل؟)، وتُطبق عليها قاعدة الكلمة الثانية الصارمة (تقع مباشرة بعد أول كلمة ثقيلة أو ضمير أحادي المقطع مثل ko/ka).",
        "تأتي الضمائر ذات المقطع الواحد (ko, ka, mo) قبل ba: Pupunta ka ba? (هل ستذهب؟)، بينما يأتي الضمير ذو المقطعين (ako, siya, sila) بعد ba: Pupunta ba sila?.",
      ],
      examples: [
        { target: "Gutom ka na ba?", ar: "هل أنت جائع بالفعل؟" },
        { target: "Saan nakatira ang kaibigan mo?", ar: "أين يسكن صديقك؟" },
      ],
      mistakes: [
        { wrong: "Pupunta ba ka?", right: "Pupunta ka ba?", whyAr: "الضمائر ذات المقطع الواحد (ka, ko, mo) تتقدم دائماً على ba." },
      ],
      quiz: [
        {
          promptAr: "اختر الترتيب الصحيح للسؤال (هل هو معلم؟ — guro = معلم):",
          options: ["Guro ba siya?", "Guro siya ba?", "Ba guro siya?", "Siya guro ba?"],
          answerIndex: 0,
          explanationAr: "siya ضمير من مقطعين لذا يتأخر بعد ba.",
        },
      ],
    },
    {
      id: "tl-a1-may-mayroon-wala",
      level: "A1",
      titleAr: "فعل الوجود والملكية May / Mayroon ونفيه Wala",
      titleTarget: "May, Mayroon, at Wala",
      summaryAr: "الفرق النحوي بين may و mayroon رغم تطابق معناهما، واستعمال wala لعدم الوجود.",
      formulas: [
        { labelAr: "مع اسم مباشر", pattern: "May + اسم (May pera ako = معي مال)" },
        { labelAr: "عند الفصل بضمير أو وقفة", pattern: "Mayroon + ng / (أو جواب مختصر: Mayroon!)" },
        { labelAr: "النفي التام", pattern: "Wala + ng + اسم (Walang pera = لا يوجد مال)" },
      ],
      explanationAr: [
        "تُتبع May بالاسم مباشرة بدون أي رابط أو مسافة نحوية؛ أما Mayroon فتُستخدم عندما يتدخل ضمير أو كلمة ثانية (مثل ba أو na) قبل الاسم، ويُربط الاسم بعدها بـ -ng، أو عند الإجابة المختصرة (نعم يوجد).",
        "ينفي Wala الوجود والملكية والتواجد في مكان: Wala siya dito (ليس هنا الآن) / Walang problema (لا مشكلة).",
      ],
      examples: [
        { target: "May trabaho ka ba bukas?", ar: "هل لديك عمل غداً؟" },
        { target: "Mayroon ba tayong kape? — Wala na.", ar: "هل لدينا قهوة؟ — لم يعد هناك (نفدت)." },
      ],
      mistakes: [
        { wrong: "May ba pera ka?", right: "Mayroon ka bang pera?", whyAr: "لا يُفصل بين may والاسم أبداً؛ عند وجود ضمير أو ba نستخدم mayroon." },
      ],
      quiz: [
        {
          promptAr: "كيف تترجم (لا يوجد ماء — tubig = ماء)؟",
          options: ["Walang tubig.", "Wala tubig.", "Hindi may tubig.", "Mayroon wala tubig."],
          answerIndex: 0,
          explanationAr: "تأخذ wala رابط الـ -ng قبل الاسم العام: walang tubig.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "tl-a2-linkers-na-ng",
      level: "A2",
      titleAr: "الرابط الصوتي العجيب (Ang Pang-angkop: na / -ng / -g)",
      titleTarget: "Pang-angkop: na at -ng",
      summaryAr: "يربط هذا اللاحق الصوتي الصفة بالاسم، أو العدد بالمعدود، حسب الحرف الأخير للكلمة الأولى.",
      formulas: [
        { labelAr: "تنتهي بحرف علة (a, e, i, o, u)", pattern: "أضف -ng مباشرة (malaki + bahay → malaking bahay)" },
        { labelAr: "تنتهي بحرف n", pattern: "أضف -g فقط لتصبح -ng (liman + libro → limang libro)" },
        { labelAr: "تنتهي بأي حرف ساكن آخر", pattern: "ضع كلمة منفصلة na (masarap na pagkain)" },
      ],
      explanationAr: [
        "يتبع الرابط الصوتَ لا الترتيب فقط؛ يمكنك وضع الصفة قبل الاسم أو بعده مع الحفاظ على الرابط بينهما: bagong sapatos أو sapatos na bago (حذاء جديد).",
        "نفس القاعدة تنطبق على الأعداد والمعدودات (dalawang pusa = قطتان) وعلى عبارات مثل gusto kong kumain.",
      ],
      examples: [
        { target: "Bumili ako ng bagong cellphone.", ar: "اشتريتُ هاتفاً محمولاً جديداً." },
        { target: "Masarap na kape ang ininom namin.", ar: "القهوة اللذيذة هي التي شربناها." },
      ],
      mistakes: [
        { wrong: "masarapng pagkain", right: "masarap na pagkain", whyAr: "الكلمة masarap تنتهي بساكن (p) غير (n)، لذا نستخدم الرابط المنفصل na." },
      ],
      quiz: [
        {
          promptAr: "كيف تربط الصفة malinis (نظيف) بالاسم kuwarto (غرفة)؟",
          options: ["malinis na kuwarto", "malinisng kuwarto", "malinisg kuwarto", "malinis ng kuwarto"],
          answerIndex: 0,
          explanationAr: "تنتهي كلمة malinis بساكن (s)، لذا تأخذ الرابط na.",
        },
      ],
    },
    {
      id: "tl-a2-actor-focus-um-mag",
      level: "A2",
      titleAr: "أفعال بؤرة الفاعل (-um- و mag-) وتصريفها عبر الأزمنة",
      titleTarget: "Pokus sa Tagaganap: -um- at mag-",
      summaryAr: "أهم بابين لتصريف الأفعال في التاغالوغية عندما يكون الفاعل هو محور الجملة (مسبوقاً بـ ang/si).",
      formulas: [
        { labelAr: "باب mag- (فعل حركي / متعدٍ غالب)", pattern: "مصدر: magluto · ماضي: nagluto · مضارع: nagluluto · مستقبل: magluluto" },
        { labelAr: "باب -um- (فعل ذاتي بسيط)", pattern: "مصدر/ماضي: kain → kumain · مضارع: kumakain · مستقبل: kakain" },
      ],
      explanationAr: [
        "المضارع في التاغالوغية يتكوّن بتكرار المقطع الأول من الجذر (CV reduplication): luto → luluto، ثم نضع السابقة nag- فيصبح nagluluto (يطبخ الآن).",
        "وفي المستقبل لـ -um- نسقط -um- ونكتفي بتكرار المقطع الأول فقط: kakain (سيأكل)، pupunta (سيذهب)!",
      ],
      table: {
        titleAr: "مقارنة تصريف الجذر kain (أكل) و aral (درس)",
        headers: ["الزمن / الصيغة", "باب -um- (kain)", "باب mag- (aral)"],
        rows: [
          ["المصدر / الأمر", "kumain", "mag-aral"],
          ["الماضي التام", "kumain", "nag-aral"],
          ["المضارع المستمر", "kumakain", "nag-aaral"],
          ["المستقبل", "kakain", "mag-aaral (→ mag-aaral)"],
        ],
      },
      examples: [
        { target: "Nag-aaral siya ng Tagalog araw-araw.", ar: "إنه يدرس التاغالوغية كل يوم." },
        { target: "Uminom ako ng tubig kanina.", ar: "شربتُ ماءً قبل قليل." },
      ],
      mistakes: [
        { wrong: "kumakain ako bukas.", right: "kakain ako bukas.", whyAr: "المستقبل في باب -um- يحذف -um- ويكرر المقطع الأول فقط (kakain)." },
      ],
      quiz: [
        {
          promptAr: "ما صيغة الماضي التام للفعل maglinis (ينظف)؟",
          options: ["naglinis", "maglilinis", "linis", "naglilinis"],
          answerIndex: 0,
          explanationAr: "يتحوّل المقطع الأول mag- إلى nag- في الماضي التام دون تكرار الجذر.",
        },
      ],
    },
    {
      id: "tl-a2-negation-hindi-huwag",
      level: "A2",
      titleAr: "أدوات النفي والنهي: Hindi (لا/ليس) مقابل Huwag (لا تفعل!)",
      titleTarget: "Pagtanggi: Hindi vs. Huwag",
      summaryAr: "التمييز الدقيق بين نفي الخبر والواقع (hindi) والنهي أو منع الأمر (huwag)، وتقدم الضمائر معها.",
      formulas: [
        { labelAr: "نفي الجمل", pattern: "Hindi + (ضمير أحادي/مجموعة 2) + فعل/صفة" },
        { labelAr: "النهي والأمر السلبي", pattern: "Huwag + (ضمير/ba) + مصدر الفعل" },
      ],
      explanationAr: [
        "بمجرد وضع Hindi في بداية الجملة، ينجذب الضمير الشخصي فوراً ليأتي مباشرة خلف Hindi (قبل الفعل!): Hindi ako pupunta (لن أذهب) وليس Hindi pupunta ako.",
        "أما Huwag فتُستخدم للنهي (لا تفعل!): Huwag kang maingay (لا تُحدث ضجيجاً)، وتأخذ الرابط -ng قبل الصفة أو الفعل في بعض الحالات.",
      ],
      examples: [
        { target: "Hindi ko alam kung nasaan siya.", ar: "لا أعرف أين هو." },
        { target: "Huwag mong kalimutan ang payong mo.", ar: "لا تنسَ مظلّتك." },
      ],
      mistakes: [
        { wrong: "Hindi pupunta ako.", right: "Hindi ako pupunta.", whyAr: "تجذب كلمة النفي Hindi الضمائرَ إلى الموقع الثاني في الجملة قبل الفعل." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة لـ (لا تقلق — mag-alala = يقلق):",
          options: ["Huwag kang mag-alala.", "Hindi ka mag-alala.", "Huwag mag-alala ikaw.", "Wala kang mag-alala."],
          answerIndex: 0,
          explanationAr: "النهي يستعمل Huwag مع تقدم الضمير ka المربوط بـ -ng قبل المصدر.",
        },
      ],
    },
    {
      id: "tl-a2-enclitic-particles-na-pa",
      level: "A2",
      titleAr: "أدوات التدرّج الزمني والعاطفي: Na (بالفعل) مقابل Pa (ما زال/بعد)",
      titleTarget: "Mga Katagang Pang-abay: Na vs. Pa (+ Lang, Din)",
      summaryAr: "الفرق الجوهري بين اكتمال التغير بـ (na) وبقاء الوضع أو طلبه إضافياً بـ (pa)، وتسلّسلها الثابت.",
      formulas: [
        { labelAr: "تغيّر الحالة / الإتمام", pattern: "na = الآن / بالفعل / لم يعد (مع النفي)" },
        { labelAr: "الاستمرار / الإضافة", pattern: "pa = ما زال / بعد / مزيد من" },
      ],
      explanationAr: [
        "قارن الفرق الهائل في النفي: Hindi na (لم يَعُد / خلاص انتهى)، بينما Hindi pa (ليس بعد / لم يحن بعد).",
        "وفي جمل الطعام والطلب: Isa pa (واحد آخر من فضلك)، Tapos na (انتهى بالفعل)، Nasaan ka na? (أين صرتَ الآن؟).",
        "تأخذ الكلمات القصيرة الملحقة (na, pa, lang, din/rin) مكانها الصارم بعد الضمير أحادي المقطع: Gusto ko pa (ما زلتُ أريد).",
      ],
      examples: [
        { target: "Tapos na ako sa trabaho, pero pagod pa ako.", ar: "انتهيتُ من العمل بالفعل، لكني ما زلتُ متعباً." },
        { target: "Hindi pa siya dumarating.", ar: "لم يصل بعد." },
      ],
      mistakes: [
        { wrong: "Hindi na siya dumarating. (بمعنى: لم يصل بعد)", right: "Hindi pa siya dumarating.", whyAr: "Hindi pa تعني (ليس بعد)، بينما Hindi na تعني (لم يعد يزورنا نهائياً)." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول (لم أنتهِ بعد — tapos = منتهٍ)؟",
          options: ["Hindi pa ako tapos.", "Hindi na ako tapos.", "Wala ako tapos.", "Tapos pa hindi ako."],
          answerIndex: 0,
          explanationAr: "الجمع بين hindi و pa يعطي معنى (ليس بعد).",
        },
      ],
    },
    {
      id: "tl-a2-gusto-kailangan-modals",
      level: "A2",
      titleAr: "أشباه الأفعال الرغبية والضرورة: Gusto, Ayaw, Kailangan, Puwede",
      titleTarget: "Mga Pseudo-Verb: Gusto, Ayaw, Kailangan, Puwede",
      summaryAr: "تأخذ هذه الكلمات الفاعل بصيغة الملكية (Ng-form: ko/mo/niya) وليس ako/ka!",
      formulas: [
        { labelAr: "التركيب الذهبي", pattern: "Gusto / Ayaw / Kailangan + فاعل (ko/mo/niya/ng) + مصدر / اسم (ang)" },
      ],
      explanationAr: [
        "هذا أهم فخ للمبتدئين: لا نقول (Gusto ako)، بل نستخدم ضمير المجموعة الثانية: Gusto ko (أريد / يعجبني)، Ayaw ko (لا أريد / أرفض).",
        "وعندما يتبعها فعل في المصدر نربط بين الضمير والمصدر بالرابط الصوتي -ng أو na: Gusto kong matulog (أريد أن أنام).",
        "استثناء: إذا كان معها ضمير واحد فقط بعد puwede لفعل لازم، أو إذا ركّزت على الشخص قد يختلف، لكن القاعدة الذهبية لـ gusto/ayaw/kailangan هي Ng-form للمجرب!",
      ],
      examples: [
        { target: "Gusto kong uminom ng malamig na tubig.", ar: "أريد أن أشرب ماءً بارداً." },
        { target: "Kailangan nating umalis nang maaga.", ar: "نحتاج أن نغادر باكراً." },
      ],
      mistakes: [
        { wrong: "Gusto ako ng kape.", right: "Gusto ko ng kape.", whyAr: "الفاعل المنفّذ بعد gusto و ayaw يكون في حالة Ng-form (ko) دائماً." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول (هو لا يحب الحليب — gatas = حليب)؟",
          options: ["Ayaw niya ng gatas.", "Ayaw siya ng gatas.", "Hindi gusto siya ng gatas.", "Ayaw ko gatas siya."],
          answerIndex: 0,
          explanationAr: "تأخذ Ayaw الفاعل في حالة Ng-form وهو niya.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "tl-b1-object-focus-in",
      level: "B1",
      titleAr: "أفعال بؤرة المفعول (-in) ومتى يجب استخدامها!",
      titleTarget: "Pokus sa Layon (-in)",
      summaryAr: "في التاغالوغية الطبيعية، إذا كان المفعول به محدداً معروفاً (هذا الكتاب، القهوة التي أمامك)، وجب جعلُه بؤرة الجملة بـ -in!",
      formulas: [
        { labelAr: "التصريف (kain → kainin)", pattern: "مصدر: kainin · ماضي: kinain · مضارع: kinakain · مستقبل: kakainin" },
        { labelAr: "ترتيب علامات الاسم", pattern: "فعل (-in) + الفاعل (Ng-form: ko/ni) + المفعول المعرّف (ang/si)" },
      ],
      explanationAr: [
        "القاعدة الذهبية: الفعل المحوري للفاعل (-um-/mag-) يميل إلى مفعول غير محدد (Uminom ako ng tubig = شربت ماءً ما). أما إذا قلت (شربتُ الماءَ الذي على الطاولة)، فالفلبيني يفضّل حتمياً بؤرة المفعول (-in): Ininom ko ang tubig.",
        "في الماضي والمضارع تنقلب اللاحقة -in إلى سابقة داخلية (infix) -in- في المقطع الأول: basa (يقرأ) → binasa (قرأه)، binabasa (يقرأه الآن).",
      ],
      table: {
        titleAr: "تصريف بؤرة المفعول للجذر basa (قرأ) و sulat (كتب)",
        headers: ["الزمن", "الجذر: basa → basahin", "الجذر: sulat → sulatin"],
        rows: [
          ["المصدر", "basahin", "sulatin"],
          ["الماضي (-in-)", "binasa", "sinulat"],
          ["المضارع (-in- + تكرار)", "binabasa", "sinusulat"],
          ["المستقبل (تكرار + -in)", "babasahin", "susulatin"],
        ],
      },
      examples: [
        { target: "Kinain ng pusa ang isda.", ar: "أكلتِ القطةُ السمكةَ (المحددة)." },
        { target: "Babasahin ko ang liham mo mamaya.", ar: "سأقرأ رسالتك لاحقاً." },
      ],
      mistakes: [
        { wrong: "Kinain ako ang mansanas.", right: "Kinain ko ang mansanas.", whyAr: "عند استخدام فعل بؤرة المفعول (-in)، يتحول الفاعل إلى Ng-form (ko) ويصبح المفعول ang." },
      ],
      quiz: [
        {
          promptAr: "اختر الشكل الماضي الصحيح لبؤرة المفعول من الجذر luto (طبخ):",
          promptTarget: "___ ni Nanay ang adobo.",
          options: ["Niluto", "Nagluto", "Lutuin", "Niluluto"],
          answerIndex: 0,
          explanationAr: "مع الكلمات التي تبدأ بـ l أو r أو y تتحول -in- عادة إلى سابقة ni-: niluto.",
        },
      ],
    },
    {
      id: "tl-b1-directional-benefactive-focus",
      level: "B1",
      titleAr: "بؤرة الموقع/الاتجاه (-an) وبؤرة الأداة/الانتقال (i-)",
      titleTarget: "Pokus sa Ganapan (-an) at Kagamitan/Layon (i-)",
      summaryAr: "البؤرتان الأخريان المتكاملتان مع -in لتوجيه التركيز نحو المتلقي/السطح أو نحو الشيء المنتقل.",
      formulas: [
        { labelAr: "بؤرة -an (السطح / المستلم / المكان)", pattern: "hugasan (يغسل الصحن) → hinugasan / hinuhugasan / huhugasan" },
        { labelAr: "بؤرة i- (المُعطى / المنقول بعيداً)", pattern: "ibigay (يعطي) → ibinigay / ibinibigay / ibibigay" },
      ],
      explanationAr: [
        "نستخدم -an للأفعال التي تمس سطحاً أو شخصاً مستقبِلاً: buksan (افتح الباب)، tulungan (ساعد فلاناً)، hugasan (اغسل الصحون): Hinugasan niya ang mga pinggan.",
        "أما السابقة i- فتُستخدم مع الأشياء التي تنتقل بعيداً عن الفاعل (مثل الإعطاء والطبخ للغير والإغلاق): Ibinigay ko ang susi kay Ana (أعطيتُ المفتاح لآنا).",
      ],
      examples: [
        { target: "Tinulungan ni Pedro ang matanda.", ar: "ساعد بيدرو الرجل المسن." },
        { target: "Isara mo ang pinto bago ka matulog.", ar: "أغلق الباب قبل أن تنام." },
      ],
      mistakes: [
        { wrong: "Ibinigay ko kay Ana ng susi.", right: "Ibinigay ko kay Ana ang susi.", whyAr: "الفعل ibigay (بؤرة i-) يجعل الشيء المُعطى (ang susi) هو محور الجملة." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة بصيغة الماضي الصحيحة للفعل i- + tapon (رمى):",
          promptTarget: "___ niya ang basura.",
          options: ["Itinapon", "Tinaponan", "Nagtapon", "Itatapon"],
          answerIndex: 0,
          explanationAr: "الأفعال المبدوءة بـ i- تأخذ -in- في المقطع الأول للجذر: i + t-in-apon → itinapon.",
        },
      ],
    },
    {
      id: "tl-b1-ability-accidental-maka-ma",
      level: "B1",
      titleAr: "السابقتان Maka- و Ma- للتعبير عن الاستطاعة والحدوث العرضي",
      titleTarget: "Pokus sa Kakayahan at Di-sinasadya: Maka- / Ma-",
      summaryAr: "التمييز البليغ بين الفعل المقصود والفعل الذي يحدث عفوياً أو عن مقدرة.",
      formulas: [
        { labelAr: "مقدرة الفاعل (Actor)", pattern: "maka- (مصدر) / naka- (ماضي/حالة) / makaka- (مستقبل)" },
        { labelAr: "مقدرة المفعول / غير مقصود (Object)", pattern: "ma- / na- / maa- (Naiwan ko = نسيتُه سهواً!)" },
      ],
      explanationAr: [
        "إذا قلت Nakita ko siya فلا تعني أنك بحثتَ عنه، بل (وقع بصري عليه / استطعتُ رؤيته). وبالمثل: Nabasag ko ang baso (انكسر الكوب من يدي سهواً، على عكس Binasag ko = كسرتُه عمداً!).",
        "السابقة naka- تدل أيضاً على الحالة اللحظية للفاعل: nakatayo (واقف)، nakaupo (جالس)، nakangiti (مبتسم).",
      ],
      examples: [
        { target: "Pasensya na, nakalimutan ko ang pangalan mo.", ar: "أعتذر، لقد نسيتُ (بغير قصد) اسمك." },
        { target: "Nakakaintindi ka ba ng Tagalog?", ar: "هل تستطيع فهم التاغالوغية؟" },
      ],
      mistakes: [
        { wrong: "Kinalimutan ko ang bag. (تعني تجاهلتها عمداً!)", right: "Nakalimutan ko ang bag.", whyAr: "النسيان العفوي يستوجب صيغة القدرة/العفوية na- في بؤرة المفعول." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تعبّر أنك (تمكنت من شراء التذكرة)؟",
          options: ["Nakabili ako ng tiket.", "Bumibili ako tiket.", "Binili ako ang tiket.", "Makabili ako tiket."],
          answerIndex: 0,
          explanationAr: "السابقة naka- مع الفاعل تفيد أنه تمكن من إتمام الشراء.",
        },
      ],
    },
    {
      id: "tl-b1-comparisons-mas-kaysa",
      level: "B1",
      titleAr: "المقارنة والتفضيل: Mas...kaysa, Kasing-, و Pinaka-",
      titleTarget: "Paghahambing: Magkatulad, Mas, at Pinaka-",
      summaryAr: "بناء جمل المساواة والمفاضلة والدرجة القصوى في الصفات التاغالوغية.",
      formulas: [
        { labelAr: "التساوي", pattern: "kasing- / sing- / magkasing- + جذر الصفة (kasingtangkad = بنفس طول)" },
        { labelAr: "التفضيل (أكثر من)", pattern: "Mas + صفة + ang + أ + kaysa sa/kay + ب" },
        { labelAr: "الأكثر على الإطلاق", pattern: "Pinaka + صفة (pinakamaganda = الأجمل)" },
      ],
      explanationAr: [
        "كلمة mas مستعارة من الإسبانية (más) ودخلت صميم اللغة لبناء المقارنة: Mas mura ito kaysa doon (هذا أرخص من ذاك).",
        "وللمساواة نلصق kasing- بجذر الصفة: Kasingganda ni Ana si Maria (ماريا بجمال آنا)، وإذا جمعتهما قلت Magkasingganda sila (هما متساويتان في الجمال).",
      ],
      examples: [
        { target: "Mas malamig ang panahon sa Baguio kaysa sa Maynila.", ar: "الطقس في باغيو أبرد منه في مانيلا." },
        { target: "Siya ang pinakamatalinong estudyante sa klase.", ar: "هو أذكى طالب في الصف." },
      ],
      mistakes: [
        { wrong: "Mas pinakamaganda.", right: "Pinakamaganda / Pinaka-...", whyAr: "لا تجتمع mas مع سابقة التفضيل المطلق pinaka-." },
      ],
      quiz: [
        {
          promptAr: "اختر التفضيل المطلق لصفة mabilis (سريع):",
          options: ["pinakamabilis", "mas pinakamabilis", "kasingmabilis", "mabilis na mabilis kaysa"],
          answerIndex: 0,
          explanationAr: "تُشتق صيغة (الأسرع) بإلصاق pinaka- بالصفة مباشرة.",
        },
      ],
    },
    {
      id: "tl-b1-subordination-dahil-para-kung",
      level: "B1",
      titleAr: "الربط السببي والغائي والشرطي: Dahil, Kaya, Para, Kung",
      titleTarget: "Mga Pangatnig: Dahil, Kaya, Para, Kung",
      summaryAr: "ترابط الجمل المعقدة بين السبب والنتيجة والهدف والشرط المحتمل.",
      formulas: [
        { labelAr: "السبب مقابل النتيجة", pattern: "dahil (لأن) vs. kaya (لذلك)" },
        { labelAr: "الهدف", pattern: "para / upang + مصدر الفعل (لكي)" },
        { labelAr: "الشرط أو الشك", pattern: "kung + جملة (إذا / فيما إذا)" },
      ],
      explanationAr: [
        "يمكن وضع جملة السبب في البداية أو النهاية: Hindi ako nakapasok dahil may sakit ako (لم أتمكن من الحضور لأنني مريض).",
        "تُستعمل kung أيضاً بمعنى (whether/if) في الأسئلة غير المباشرة: Hindi ko alam kung darating siya (لا أعرف ما إذا كان سيصل).",
      ],
      examples: [
        { target: "Maaga akong natulog para hindi ako mapuyat.", ar: "نمتُ باكراً لكي لا أسهر أكثر من اللازم." },
        { target: "Umuulan nang malakas, kaya nagdala ako ng payong.", ar: "إنها تمطر بغزارة، لذلك أحضرتُ مظلة." },
      ],
      mistakes: [
        { wrong: "Dahil umuulan, kaya hindi ako lumabas. (الجمع المترجم بين لأن ولذلك)", right: "Dahil umuulan, hindi ako lumabas / Umuulan, kaya hindi ako lumabas.", whyAr: "يفضل تجنب جمع dahil و kaya معاً؛ يكفي أحدهما." },
      ],
      quiz: [
        {
          promptAr: "اختر الأداة المناسبة للمعنى (لا أدري ما إذا كان معك مفتاح):",
          promptTarget: "Hindi ko alam ___ may susi ka.",
          options: ["kung", "dahil", "kaya", "para"],
          answerIndex: 0,
          explanationAr: "الأداة kung تنقل معنى (ما إذا كان) في الاستفهام غير المباشر.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "tl-b2-causative-pa",
      level: "B2",
      titleAr: "أسلوب السببية والجعل بـ Pa- (Magpa- / Pa-...-in / Ipa-)",
      titleTarget: "Pokus sa Sanhi / Kausatibo: Pa-",
      summaryAr: "عندما تطلب من شخص آخر القيام بفعل لك (قص الشعر، إصلاح السيارة، السماح لفلان)، تضاف السمة pa- للفعل.",
      formulas: [
        { labelAr: "السامح/الآمر هو البؤرة", pattern: "magpa- + جذر (Nagpagupit ako = قصصت شعري عند الحلاق)" },
        { labelAr: "المُجبَر/المُسموح له هو البؤرة", pattern: "pa- + جذر + -in (Pinakain ko ang pusa = أطعمتُ القطة)" },
        { labelAr: "الشيء المفعول به هو البؤرة", pattern: "ipa- + جذر (Ipinagawa ko ang kotse = أصلحتُ السيارة عند الورشة)" },
      ],
      explanationAr: [
        "قوة الـ pa- توفر جملة كاملة! فبدل قول (أخذتُ سيارتي للميكانيكي ليصلحها)، تقول بكلمة واحدة: Nagpaayos ako ng kotse أو Ipinaayos ko ang kotse.",
        "وفي الأمر اللطيف تستخدم Paki-: Pakibukas ang pinto (لو سمحت افتح الباب / اتركه مفتوحاً لي).",
      ],
      examples: [
        { target: "Nagpadala ako ng pera sa pamilya ko.", ar: "أرسلتُ (جعلتُ يُرسل) مالاً لعائلتي." },
        { target: "Pinapunta ng guro ang mga estudyante sa silid-aklatan.", ar: "طلب المعلم من الطلاب التوجه إلى المكتبة." },
      ],
      mistakes: [
        { wrong: "Nag-gupit ako ng buhok ko. (يعني قصصته بنفسي أمام المرآة!)", right: "Nagpagupit ako ng buhok.", whyAr: "استعمال خدمة الحلاق أو آخرين يستدعي السابقة السببية magpa-." },
      ],
      quiz: [
        {
          promptAr: "أي فعل سببي تختاره إذا كان (السائق) أو (الباب) الذي أمرتَ بإغلاقه هو بؤرة المفعول المعرفة (ang pinto)؟",
          promptTarget: "___ mo ang pinto sa kaniya.",
          options: ["Ipasara", "Magsara", "Nagpasara", "Sumara"],
          answerIndex: 0,
          explanationAr: "بؤرة الشيء الذي تُطلب معالجته تأخذ ipa-.",
        },
      ],
    },
    {
      id: "tl-b2-recent-past-ka-kaka",
      level: "B2",
      titleAr: "الماضي القريب جداً (Kagaganap Lang): Ka- + تكرار الجذر",
      titleTarget: "Aspektong Kagaganap (Ka- + Reduplication)",
      summaryAr: "التعبير عن فعل حدث للتو (منذ ثوانٍ أو دقائق)، ويُستخدم معه الفاعل دائماً في صيغة Ng-form!",
      formulas: [
        { labelAr: "الصيغة التامة", pattern: "ka- + تكرار أول مقطع من الجذر + الجذر + الفاعل (Ng-form) + lang" },
        { labelAr: "في اللغة المحكية", pattern: "kaka- + الجذر (مثل kakaalis، kakadating)" },
      ],
      explanationAr: [
        "هذا التركيب لا ينتمي لأي بؤرة فعلية عادية، لذا يأخذ الفاعلُ دائماً حالة Ng-form (ko/ni) والمفعول أيضاً Ng-form!",
        "فمثلاً في القياسي: Kaalis ko lang (خرجتُ للتو)، أو Kaaalis ko lang؛ وفي المحكية السريعة يقال Kakaalis ko lang، ويفهمه الجميع بسلاسة.",
      ],
      examples: [
        { target: "Kararating lang namin mula sa paliparan.", ar: "لقد وصلنا للتو من المطار." },
        { target: "Kakakain ko lang, kaya busog pa ako.", ar: "لقد أكلتُ للتو، لذا ما زلتُ شبعاناً." },
      ],
      mistakes: [
        { wrong: "Kararating lang kami.", right: "Kararating lang namin.", whyAr: "صيغة الماضي القريب جداً (ka-) تتطلب دائماً ضمير Ng-form (namin/ko) وليس kami/ako." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة (استيقظتُ للتو — gising = استيقظ):",
          promptTarget: "Kagigising ___ lang.",
          options: ["ko", "ako", "akin", "siya"],
          answerIndex: 0,
          explanationAr: "الماضي القريب جداً يتطلب ضمير الفاعل بصيغة ko (Ng-form).",
        },
      ],
    },
    {
      id: "tl-b2-enclitic-word-order",
      level: "B2",
      titleAr: "ترتيب اللواحق الثابتة في الموقع الثاني (Enclitic Stacking Order)",
      titleTarget: "Pagkakasunod-sunod ng mga Kataga at Panghalip",
      summaryAr: "إتقان وضع عدة أدوات معاً (ko na ba talaga kaya) في الترتيب الرياضي الدقيق بعد الكلمة الأولى.",
      formulas: [
        { labelAr: "المرتبة 1 (بعد الصدر مباشرة)", pattern: "ضمائر المقطع الواحد: ko, ka, mo" },
        { labelAr: "المرتبة 2 (أدوات التدرج)", pattern: "na / pa · man · nga · din/rin · lang · ba" },
        { labelAr: "المرتبة 3 (الأدوات الأطول والضمائر الطويلة)", pattern: "pala, yata, kaya, sana · ako, siya, kami, sila" },
      ],
      explanationAr: [
        "كل جملة طويلة تصبح طبيعية فوراً عندما تحفظ هرم الترتيب: المقطع الواحد أولاً → الحروف الظرفية (na/pa, lang, ba) → الأدوات المعبرة عن المزاج (pala, sana, kaya) → الضمائر ثنائية المقاطع أخيراً.",
        "مثال تطبيقي: Hindi ko pa nga pala siya nakikita! (آه، تذكرتُ أنني لم أرَه حقاً بعد!).",
      ],
      examples: [
        { target: "Pupunta rin ba kayo sa piyesta bukas?", ar: "هل ستذهبون أنتم أيضاً إلى المهرجان غداً؟" },
        { target: "Hindi ko na lang pala bibilhin iyan.", ar: "يبدو أنني لن أشتري ذلك فحسب بعد الآن." },
      ],
      mistakes: [
        { wrong: "Hindi na ko pupunta.", right: "Hindi ko na pupunta / Hindi na ako pupunta.", whyAr: "إذا كان الضمير ko فيتقدم على na؛ أما الضمير ako فيأتي بعد na (Hindi na ako)." },
      ],
      quiz: [
        {
          promptAr: "رتّب الضمائر واللواحق بعد الكلمة (Gusto = يريد): (أنتَ فقط بالفعل؟)",
          options: ["Gusto mo na lang ba?", "Gusto ba na mo lang?", "Gusto lang na mo ba?", "Gusto na ba mo lang?"],
          answerIndex: 0,
          explanationAr: "الترتيب الصارم هو: ضمير المقطع الواحد (mo) ← (na) ← (lang) ← (ba).",
        },
      ],
    },
    {
      id: "tl-b2-nang-vs-ng",
      level: "B2",
      titleAr: "الفرق الجوهري بين Ng (نكرة/مضاف) و Nang (حال/تزامن/كي)",
      titleTarget: "Paggamit ng 'Ng' vs. 'Nang'",
      summaryAr: "رغم تطابقهما في النطق (nang)، يفرّق الإملاء التاغالوغي المعياري بينهما بوضوح تام.",
      formulas: [
        { labelAr: "تكتب ng عندما:", pattern: "تسبق اسماً مفعولاً أو مضافاً إليه أو وقت الساعة المحدد (ng alas-tres)" },
        { labelAr: "تكتب nang عندما:", pattern: "تسبق ظرف كيفية (tumakbo nang mabilis) أو بمعنى (عندما/لكي) أو تكرار الأفعال" },
      ],
      explanationAr: [
        "قاعدة سهلة: إذا أجابت الكلمة التالية على سؤال (ماذا؟) أو (لمن؟) فهي (ng): Kumain ng mangga (أكل مانجو). وإذا أجابت على سؤال (كيف؟) أو (متى؟) أو ربطت بين فعل مكرر فهي (nang): Lakad nang lakad (يسير ويسير).",
        "كما تُستخدم nang بين الصفات والحال المكررة للشدة: matagal nang panahon (منذ وقت طويل جداً).",
      ],
      examples: [
        { target: "Magsalita ka nang dahan-dahan para maintindihan ka.", ar: "تحدّث ببطء لكي يفهمك الناس." },
        { target: "Nang dumating siya, nagsimula na ang pulong.", ar: "عندما وصلَ، كان الاجتماع قد بدأ بالفعل." },
      ],
      mistakes: [
        { wrong: "Tumakbo siya ng mabilis.", right: "Tumakbo siya nang mabilis.", whyAr: "mabilis تصف كيفية الركض (ظرف حال)، لذلك تستوجب nang الطويلة." },
      ],
      quiz: [
        {
          promptAr: "اختر (ng) أو (nang) لإكمال: (غادروا باكراً — maaga = باكراً):",
          promptTarget: "Umalis sila ___ maaga.",
          options: ["nang", "ng", "na", "sa"],
          answerIndex: 0,
          explanationAr: "كلمة maaga ظرف يصف كيفية/توقيت المغادرة، لذا نكتب nang.",
        },
      ],
    },
    {
      id: "tl-b2-mood-particles-sana-pala-yata-kaya",
      level: "B2",
      titleAr: "أدوات المزاج والتمني والمفاجأة: Sana, Pala, Yata, Kaya, Nga",
      titleTarget: "Mga Katagang Pandamdamin: Sana, Pala, Yata, Kaya, Nga",
      summaryAr: "نقل التمني المستحيل والدهشة الآنية والتخمين المهذب دون الحاجة لأفعال إضافية.",
      formulas: [
        { labelAr: "sana", pattern: "أتمنى / ليتَ (أو في صيغة الماضي: لو كان قد...)" },
        { labelAr: "pala", pattern: "اكتشاف مفاجئ في لحظة الكلام (آه، اتّضح أن...!)" },
        { labelAr: "yata / baka", pattern: "على ما يبدو / ربما (تخفيف اللوم أو الشك)" },
      ],
      explanationAr: [
        "الكلمة (pala) لا تُترجم حرفياً لكنها لا غنى عنها: Ikaw pala! (أهذا أنت إذاً! لم أنتبه أولاً!).",
        "أما (nga) فتعبر عن التوكيد المهذب أو الطلب الخفيف (Pakisara nga = لو سمحت أغلقها)، بينما تضفي (kaya) التساؤل الحائر في النفس (Saan kaya siya nagpunta? = أين ذهب يا ترى؟).",
      ],
      examples: [
        { target: "Sana gumaling ka na agad!", ar: "أتمنى أن تتعافى عاجلاً!" },
        { target: "Naiwan ko yata ang susi ko sa kotse.", ar: "أظن أنني تركتُ مفتاحي في السيارة على ما يبدو." },
      ],
      mistakes: [
        { wrong: "Ikaw yata! (لمفاجأة لقاء صديق أمامك وجهاً لوجه)", right: "Ikaw pala!", whyAr: "للمفاجأة وتغيير الإدراك اللحظي نستخدم pala، أما yata فللشك والتخمين." },
      ],
      quiz: [
        {
          promptAr: "تذوّقتَ الطعام وتفاجأتَ أنه حارّ جداً خلافاً لما توقعتَ. أي أداة تضيف؟",
          promptTarget: "Maanghang ___ ito!",
          options: ["pala", "sana", "kaya", "pa"],
          answerIndex: 0,
          explanationAr: "pala تبرز الاكتشاف المفاجئ للتو.",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "tl-c1-conditional-hypothetical-sana-kung",
      level: "C1",
      titleAr: "الشرط الافتراضي غير الواقعي (Past Unreal Conditionals) بـ Kung...Sana",
      titleTarget: "Mga Pangungusap na Kondisyonal (Di-totoo)",
      summaryAr: "صياغة الندم أو التخيل عما كان سيحدث لو تغيّر الماضي باستخدام الأزمنة التامة مع sana.",
      formulas: [
        { labelAr: "الندم والتخيّل في الماضي", pattern: "Kung + فعل ماضي/حالة + lang، (disin) sana + فعل ماضي/مستقبل" },
        { labelAr: "تأكيد الشرط الصارم", pattern: "Kung hindi lang dahil sa...، hindi sana..." },
      ],
      explanationAr: [
        "للتعبير عن موقف لم يحدث في الماضي (لو كنتُ قد درستُ، لكنتُ قد نجحتُ)، تبقى الأفعال في صيغة الماضي أو المصدر مع وجود sana في جواب الشرط: Kung nag-aral ako nang mabuti, pumasa sana ako.",
        "كما يمكن بدء جملة الندم بـ Sayang، kung sana...، واستعمال sana في الماضي: Nakabili sana tayo ng tiket kung maaga tayong dumating.",
      ],
      examples: [
        { target: "Kung nalaman ko lang ang totoo, hindi sana ako umalis.", ar: "لو كنتُ علمتُ الحقيقة فقط، لما غادرتُ." },
        { target: "Kung hindi dahil sa tulong mo, hindi namin matatapos ang proyekto.", ar: "لولا مساعدتك، لما استطعنا إنهاء المشروع." },
      ],
      mistakes: [
        { wrong: "Kung pumunta ako, masaya ako kahapon.", right: "Kung pumunta ako, masaya sana ako kahapon.", whyAr: "الشرط المخالف للواقع في الماضي يتطلب أداة التخيّل sana في جواب الشرط." },
      ],
      quiz: [
        {
          promptAr: "أكمل الشرط الافتراضي (لو كان معي مال لاشتريتُ ذاك البيت):",
          promptTarget: "Kung marami akong pera, binili ko ___ ang bahay na iyon.",
          options: ["sana", "pala", "ba", "muna"],
          answerIndex: 0,
          explanationAr: "sana في جواب الشرط تنقل الفرضية التخيلية غير المحققة.",
        },
      ],
    },
    {
      id: "tl-c1-benefactive-instrumental-focus",
      level: "C1",
      titleAr: "البؤر المتقدمة: بؤرة المستفيد (Ipag-) وبؤرة الأداة (Ipang-)",
      titleTarget: "Mas Mataas na Pokus: Tagatanggap (Ipag-) at Gamit (Ipang-)",
      summaryAr: "دقة التمييز التاغالوغي التي تسمح بجعل المستفيد من الفعل أو الأداة المستعملة محور الجملة.",
      formulas: [
        { labelAr: "بؤرة المستفيد (لأجله)", pattern: "ipag- + جذر + الفاعل (Ng) + المستفيد (ang/si) → Ipinagluto niya si Nanay" },
        { labelAr: "بؤرة الأداة (بها)", pattern: "ipang- + جذر + الفاعل (Ng) + الأداة (ang) → Ipinanghiwa niya ang kutsilyo" },
      ],
      explanationAr: [
        "انظر إلى الاقتصاد اللغوي البليغ: Ipinagluto ko ng sinigang si Tatay تعني (طبختُ السينيجانغ لأجل والدي)، دون الحاجة لكتابة حرف الجر para kay.",
        "وفي بؤرة الأداة: Ipinangsulat ko ang bagong bolpen (كتبتُ مستعملاً القلم الجديد). فيتضح من الفعل نفسه أن القلم (ang bolpen) هو الأداة!",
      ],
      examples: [
        { target: "Ipagdarasal kita sa lahat ng pagsubok mo.", ar: "سأصلي لأجلك في كل محنك." },
        { target: "Ano ang ipinangpunas mo sa mesa?", ar: "بماذا (أي قطعة) مسحتَ الطاولة؟" },
      ],
      mistakes: [
        { wrong: "Ipinagluto niya ang adobo para kay Nanay. (تضارب مع محور ipag-)", right: "Ipinagluto niya ng adobo si Nanay.", whyAr: "مع ipag- يصبح المستفيد (si Nanay) هو محور الجملة بعلامة ang/si، بينما يأخذ الطعام ng." },
      ],
      quiz: [
        {
          promptAr: "إذا أردت أن يكون (المقص — ang gunting) هو الأداة المحورية في جملة (قصّ بالمقص)، أي سابقة تختار؟",
          options: ["ipinanggupit (ipang-)", "ginupit (-in)", "nag-gupit (mag-)", "ginupitan (-an)"],
          answerIndex: 0,
          explanationAr: "السابقة ipang- مخصصة لجعل الأداة المستعملة محور الجملة.",
        },
      ],
    },
    {
      id: "tl-c1-reciprocal-associative-mag-an-maki",
      level: "C1",
      titleAr: "أفعال المشاركة والتفاعل المتبادل: Mag-...-an و Maki- / Makipag-",
      titleTarget: "Kilos na Resiprokal at Pakikisangkot: Mag-...-an at Makipag-",
      summaryAr: "تعبير فعلين متبادلين بين طرفين (تكاتبا، تحادثا) أو الانضمام إلى فعل جماعي بتواضع.",
      formulas: [
        { labelAr: "الفعل المتبادل (أحدنا للآخر)", pattern: "mag- + جذر + -an (magtulungan = يتساعدان · magmahalan = يتحابان)" },
        { labelAr: "المشاركة مع طرف آخر", pattern: "makipag- + جذر + sa/kay + الشخص (makipag-usap = يتحادث مع)" },
      ],
      explanationAr: [
        "السابقة maki- تضيف أيضاً لمسة التهذيب عند طلب مشاركة شيء يملكه غيرك: Makikitawag lang po (هل يمكنني الاستئذان في إجراء مكالمة من هاتفك؟).",
        "وفي الفعل المتبادل يتحمل الطرفان الفعل معاً: Nagkita kami sa mall (التقينا في المركز التجاري) أو Nagkasundo sila (اتفقا معاً).",
      ],
      examples: [
        { target: "Kailangan nating magtulungan upang malampasan ang krisis.", ar: "علينا أن نتعاون معاً لتجاوز هذه الأزمة." },
        { target: "Nakipag-usap ang direktor sa mga mamamahayag.", ar: "تحدث المدير مع الصحفيين." },
      ],
      mistakes: [
        { wrong: "Nag-usap ko siya.", right: "Kinausap ko siya / Nakipag-usap ako sa kaniya.", whyAr: "makipag- تأخذ الفاعل ang والطرف الآخر مسبوقاً بـ sa." },
      ],
      quiz: [
        {
          promptAr: "ما الصيغة الصحيحة لمعنى (تبادلا النظرات — tingin = ينظر)؟",
          options: ["Nagtinginan sila.", "Tumingin ko siya.", "Itiningin sila.", "Tiningnan lang ako."],
          answerIndex: 0,
          explanationAr: "الإطار mag-...-an (ومع الماضي nag-...-an) يعبر عن التبادل بين الطرفين.",
        },
      ],
    },
    {
      id: "tl-c1-nominalization-pag-pagka",
      level: "C1",
      titleAr: "صياغة المصادر الاسمية: Pag- و Pagka- و Pagiging",
      titleTarget: "Nominalisasyon: Pag-, Pagka-, at Pagiging",
      summaryAr: "تحويل الأفعال والصفات إلى أسماء مجردة لصياغة النصوص الأكاديمية والإخبارية الراقية.",
      formulas: [
        { labelAr: "من فعل -um- / مصدر بسيط", pattern: "pag- + جذر (pagkain = الأكل · pagdating = الوصول)" },
        { labelAr: "من فعل mag- (بتكرار المقطع الأول)", pattern: "pag- + تكرار المقطع الأول + الجذر (pagluluto = الطبخ · pag-aaral = الدراسة)" },
        { labelAr: "الحالة أو الصيرورة", pattern: "pagiging + اسم/صفة (pagiging tapat = التحلّي بالإخلاص)" },
      ],
      explanationAr: [
        "تتيح هذه الأوزان الدقة الفائقة في التاغالوغية الرسمية: تفرق تماماً بين (pagbasa = قراءة فعل عابر) و (pagbabasa = ممارسة القراءة كنشاط)، وبين (pagtaas = ارتفاع) و (pagkakaroon = الامتلاك/التوفر).",
        "كما تُستخدم (pagka-) مع الأفعال والصفات لتفيد (فورَ / بمجرد أن) أو طبيعة الصفة: Pagkadating ko, umalis siya (فور وصولي، غادر هو).",
      ],
      examples: [
        { target: "Ang pag-aaral ng kasaysayan ay mahalaga sa pag-unlad ng bansa.", ar: "إن دراسة التاريخ مهمة لتقدّم البلاد." },
        { target: "Nagpasalamat siya sa pagiging mabuti ng kaniyang mga kaibigan.", ar: "عبّر عن امتنانه لطيب معدن أصدقائه." },
      ],
      mistakes: [
        { wrong: "Ang pagluto ay mahirap. (المقصود عملية الطبخ من magluto)", right: "Ang pagluluto ay mahirap.", whyAr: "أفعال باب mag- تكرر المقطع الأول للجذر عند اشتقاق المصدر بـ pag-." },
      ],
      quiz: [
        {
          promptAr: "ما المصدر الصحيح المشتق من الفعل magtrabaho (يعمل)؟",
          options: ["pagtatrabaho", "pagtrabaho", "trabahoin", "pagkatrabaho"],
          answerIndex: 0,
          explanationAr: "يشتق المصدر من أفعال mag- بإضافة pag- وتكرار أول مقطع: pag-ta-trabaho.",
        },
      ],
    },
    {
      id: "tl-c1-politeness-po-ho-distancing",
      level: "C1",
      titleAr: "مقامات التبجيل والمسافة الاجتماعية: Po / Ho والجمع الاحترامي",
      titleTarget: "Paggalang sa Wika: Po, Ho, at Pangmaramihang Panghalip",
      summaryAr: "إدارة الاحترام الثقافي عبر po و ho، واستخدام ضمير الجمع أو الغائب عند مخاطبة الكبار والرسميات.",
      formulas: [
        { labelAr: "علامة الاحترام", pattern: "po (احترام رسمي/للكبار) · ho (احترام ودي دافئ)" },
        { labelAr: "الجمع التعظيمي (مثل vous الفرنسية)", pattern: "kayo / ninyo (بدلاً من ikaw/mo) أو sila (بدل siya)" },
      ],
      explanationAr: [
        "لا تقع po/ho في أي مكان عشوائي، بل تخضع لترتيب الموقع الثاني (بعد ضمائر المقطع الواحد وقبل ba/pala/ako): Salamat po، Kumusta po kayo؟، Hindi ko po alam.",
        "في أرفع درجات التهذيب مع غرباء كبار السن، يستخدم المتكلم ضمير الجمع kayo (أنتم) أو حتى الغائب sila (هم): Saan po sila pupunta? (أين تودون الذهاب يا سيدي/سيدتي؟).",
      ],
      examples: [
        { target: "Pasok po kayo at maupo muna.", ar: "تفضلوا بالدخول واجلسوا قليلاً من فضلكم." },
        { target: "Hindi po ba kayo sasama sa amin?", ar: "ألن ترافقونا حضراتكم معنا؟" },
      ],
      mistakes: [
        { wrong: "Po, hindi ako alam.", right: "Hindi ko po alam.", whyAr: "لا تبدأ الجملة بـ po أبداً؛ بل تأتي في التموقع الثاني بعد أداة النفي والضمير القصير." },
      ],
      quiz: [
        {
          promptAr: "أين تقع كلمة الاحترام (po) في السؤال (هل تعرف حضرتك؟)؟",
          options: ["Alam po ba ninyo?", "Po alam ba ninyo?", "Alam ba ninyo po?", "Ninyo po alam ba?"],
          answerIndex: 0,
          explanationAr: "تسبق po كلمة ba وتأتي بعد الكلمة الأولى في الجملة.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "tl-c2-aspectual-nuance-napag-pinag",
      level: "C2",
      titleAr: "الأبنية الصرفية المركبة (Complex Voice Affixes): Napag-, Pinag-, Ikinapag-",
      titleTarget: "Mga Masalimuot na Panlapi: Napag-, Pinag-, Ikinapag-",
      summaryAr: "تفكيك وتوليد الأفعال متعددة السوابق التي تجمع بين السبب والمشاركة والنتيجة في كلمة واحدة.",
      formulas: [
        { labelAr: "بؤرة السبب النفسي", pattern: "ika- / ikina- + جذر (Ikinalulungkot ko = يحزنني هذا الأمر)" },
        { labelAr: "التشاور أو التوافق العرضي", pattern: "napag- + جذر + -an (napag-usapan = دار الحديث عنه · napagkasunduan = تم الاتفاق عليه)" },
        { labelAr: "حصيلة العمل الدؤوب", pattern: "pinag- + جذر + -an (pinaghirapan = تعبَ في بنائه)" },
      ],
      explanationAr: [
        "السابقة السببية العاطفية (ika- / ikina-) تجعل السببَ المباشر للشعور محورَ الجملة: Ikinagagalak kong makilala ka (يسعدني التعرف عليك) أو Ikinatuwa ng lahat ang balita (أفرحَ الخبرُ الجميع).",
        "وبواسطة الدمج الصوتي المعقد قد تصل الكلمة إلى أكثر من 18 حرفاً لتحمل معنى جملة تامة: pinagkakatiwalaan (الموثوق به بعمق).",
      ],
      examples: [
        { target: "Napagkasunduan ng lupon na ipagpaliban ang halalan.", ar: "تم التوصل إلى اتفاق في اللجنة على تأجيل الانتخابات." },
        { target: "Ikinalulungkot naming ipaalam sa inyo ang desisyon.", ar: "يؤسفنا أن نحيطكم علماً بهذا القرار." },
      ],
      mistakes: [
        { wrong: "Nalalungkot ko ang balita.", right: "Ikinalulungkot ko ang balita.", whyAr: "الشعور بسبب شيء محدد يتطلب بؤرة السبب ika-/ikina-." },
      ],
      quiz: [
        {
          promptAr: "أي سابقة تفيد أن الحدث التالي (ang pagkapanalo) هو السبب في الفرح (tuwa)؟",
          promptTarget: "___ ng bayan ang pagkapanalo niya.",
          options: ["Ikinatuwa", "Pinatuwa", "Nagtutuwa", "Tinutuwa"],
          answerIndex: 0,
          explanationAr: "Ikina- + tuwa تشير إلى أن الفاعل قد فرح بسبب الحدث الذي جاء محوراً.",
        },
      ],
    },
    {
      id: "tl-c2-idioms-sawikain-salawikain",
      level: "C2",
      titleAr: "البلاغة الكلاسيكية والتعابير الاصطلاحية (Sawikain at Tayutay)",
      titleTarget: "Mga Sawikain, Idyoma, at Matatalinghagang Pananalita",
      summaryAr: "استخدام الكنايات الشعرية والتعابير التراثية ذات الجذور الأدبية الأصيلة في الخطابة والمقال.",
      formulas: [
        { labelAr: "كنايات وصفية مركبة", pattern: "bukas-palad (كريم) · itaga sa bato (احفره في الصخر) · magsunog ng kilay (يجتهد في الدراسة ليلاً)" },
      ],
      explanationAr: [
        "البلاغة الفلبينية الراقية تستبدل الصفات المباشرة بتراكيب مجازية مركبة بواصلة: balat-sibuyas (حساس جداً كقشر البصل)، ningas-kugon (حماس سريع الانطفاء مثل عشب الكوجون).",
        "ومن أرقى الحكم الشعبية (Salawikain): Kung ano ang itinanim, siya rin ang aanihin (ما تزرعه هو نفسه ما ستحصده)، وتُلاحظ فيها بنية التوازي بالضمير siya rin.",
      ],
      examples: [
        { target: "Magsunog ka ng kilay kung nais mong makapagtapos nang may karangalan.", ar: "جدّ في السهر والدراسة (احرق حاجبيك) إن أردت التخرج بتفوق." },
        { target: "Huwag sana tayong maging ningas-kugon sa mga proyekto ng komunidad.", ar: "أتمنى ألا نكون ذوي حماس عابر سريع الخمود في مشاريع المجتمع." },
      ],
      mistakes: [
        { wrong: "ترجمة تعبير balat-sibuyas بمعناه الحرفي (جلد البصل).", right: "توظيفه لوصف شخص سريع التأثر والانفعال العاطفي.", whyAr: "المركّبات البلاغية (Sawikain) دلالتها مجازية لا حرفية." },
      ],
      quiz: [
        {
          promptAr: "ما معنى المثل المركب (itaga sa bato — انقشه على الحجر)؟",
          options: ["تأكيد العهد والوعد القاطع الذي لا يتبدل", "البناء بالحجارة الصلبة", "الشعور بالكسل والتعب", "النسيان السريع"],
          answerIndex: 0,
          explanationAr: "يُقال للقطع بعهد أو حقيقة ثابتة لا شك فيها.",
        },
      ],
    },
    {
      id: "tl-c2-literary-ligature-rhetoric",
      level: "C2",
      titleAr: "أسلوب الأدب الكلاسيكي والخطابة: Nawa'y, Bagaman, Datapwa't, Gayunpaman",
      titleTarget: "Panitikan at Pormal na Retorika",
      summaryAr: "التحكم في الروابط الفكرية العالية التي تمنح الخطاب التاغالوغي جزالة أدبية ورصانة فكرية.",
      formulas: [
        { labelAr: "التضاد الراقي", pattern: "Bagaman / Kahit na...، gayunpaman / subalit... (رغم أن...، ومع ذلك...)" },
        { labelAr: "الدعاء والأمنية الرسمية", pattern: "Nawa'y (nawa + ay = عسى أن / ليت) + مصدر أو مستقبل" },
      ],
      explanationAr: [
        "في المطبوعات الرصينة والخطب الرسمية تُستبدل (pero) و (kahit) بأدوات ربط كلاسيكية أدق ظلالاً: subalit (ولكن بوقار)، datapwa't (بيد أن)، samantala (في حين أن).",
        "وتضفي كلمة (Nawa) مع أداة الربط (ay) المدمجة Nawa'y طابعاً سامياً في الخطب والتهاني: Nawa'y maging matagumpay ang ating layunin.",
      ],
      examples: [
        { target: "Bagaman maraming balakid, patuloy pa rin kaming nagsusumikap.", ar: "على الرغم من كثرة العقبات، ما زلنا نواصل بذل قصارى جهدنا." },
        { target: "Nawa'y magsilbi itong aral sa ating lahat.", ar: "عسى أن يكون هذا درساً وعبرةً لنا جميعاً." },
      ],
      mistakes: [
        { wrong: "Bagaman maraming pera siya, subalit hindi masaya pero.", right: "Bagaman marami siyang pera, hindi pa rin siya lubos na masaya.", whyAr: "الربط بين bagaman والنتيجة لا يجمع subalit و pero معاً." },
      ],
      quiz: [
        {
          promptAr: "ما الرابط الفصيح الأفضل لاستبدال لكن (pero) في خطاب افتتاحي رسمي؟",
          options: ["subalit / gayunpaman", "kaya lang", "eh di", "basta"],
          answerIndex: 0,
          explanationAr: "subalit و gayunpaman هما المعادلان الأدبيان الرفيعان للاستدراك.",
        },
      ],
    },
    {
      id: "tl-c2-stress-homographs-morphology",
      level: "C2",
      titleAr: "إيقاع النبر الدلالي وتفريق المتجانسات (Diin at Stress Shifts)",
      titleTarget: "Semantika ng Diin at Haba ng Patinig",
      summaryAr: "التمييز الدقيق بين كلمات متطابقة الحروف يتبدل معناها أو نوعها النحوي بتغيّر موضع النبر (Stress).",
      formulas: [
        { labelAr: "نبر على ما قبل الأخير (Malumay)", pattern: "BÁsa (قراءة) · BÚhay (حياة) · PÁso (محترق/انقضاء)" },
        { labelAr: "نبر على المقطع الأخير (Mabilis / Maragsa)", pattern: "baSÁ (مبلّل) · buHÁY (حيّ يرزق) · paSÓ' (مزهرية فخار)" },
      ],
      explanationAr: [
        "إتقان النبر الصوتي في التاغالوغية علامة التمكن C2؛ لأن الخطأ في موضع الشدة الصوتية يقلب معنى الجملة بالكامل: بين (káin = أكل) و (kaín = أُكل)، أو (gáling = من مكان) و (galíng = براعة ومهارة).",
        "كما ينتج عن تلاحق السوابق واللواحق تحوّل صوتي منتظم (Morpoponemikong Pagbabago) مثل سقوط حرف العلة وتغير (d → r) بين حروف العلة: lakad + -in → lakarin (لا lakadin)، أو bukas + -an → buksan.",
      ],
      examples: [
        { target: "Buháy pa ang puno kahit luma na, ngunit maikli na ang búhay ng mga dahon.", ar: "ما زالت الشجرة حيّةً رغم قدمها، لكن عمر الأوراق صار قصيراً." },
        { target: "Buksan mo ang bintana upang pumasok ang sariwang hangin.", ar: "افتحِ النافذة ليدخل الهواء النقي. (لاحظ bukas + -an → buksan)" },
      ],
      mistakes: [
        { wrong: "bukasan ang pinto / lakadin ang daan.", right: "buksan ang pinto / lakarin ang daan.", whyAr: "الاستعمال المتقن يراعي سقوط الصائت وتبدّل الـ d إلى r بين الصوائت." },
      ],
      quiz: [
        {
          promptAr: "ما الصيغة السليمة صرفياً لإلصاق -an على الجذر sunod (يتبع)؟",
          options: ["sundan", "sunodan", "sinunod", "sunod-an"],
          answerIndex: 0,
          explanationAr: "يسقط الصائت في المقطع الثاني فتتحول sunod + -an إلى sundan.",
        },
      ],
    },
    {
      id: "tl-c2-reduplication-moderate-intensive",
      level: "C2",
      titleAr: "تضعيف الجذور للتقليل والتنويع والتكثيف (Pag-uulit ng Salitang-ugat)",
      titleTarget: "Masining na Pag-uulit ng Salitang-ugat",
      summaryAr: "الفرق بين تضعيف الكلمة للتصغير والتقليل (bahay-bahayan) والتضعيف التام للشدة المستمرة.",
      formulas: [
        { labelAr: "بعض الشيء / اللعب والتظاهر", pattern: "جذر-جذر (مثال: laro-laro = مجرد تسلية · lakad-lakad = تمشية خفيفة)" },
        { labelAr: "التكرار الاستمراري للأفعال", pattern: "kain nang kain (يأكل بلا توقف) · iyak nang iyak (تبكي باستمرار)" },
        { labelAr: "الجمع بين الشدة والصفة", pattern: "pagkalaki-laki (بالغ الضخامة) · napakaganda-ganda" },
      ],
      explanationAr: [
        "يؤدي تضعيف الجذر الكامل مع الأفعال إلى تخفيف الجدية أو الاسترخاء: magbasa-basa (تصفّح وقراءة خفيفة)، أو mag-isip-isip (التروي والتفكير ملياً).",
        "وفي الصفات، تمنح الصيغة (napaka- + جذر-جذر) أو (pagka- + جذر-جذر) أعلى درجات المبالغة الانفعالية الأسلوبية دون استعمال (masyadong).",
      ],
      examples: [
        { target: "Mag-isip-isip ka muna bago ka gumawa ng malaking desisyon.", ar: "تروّ وفكّر ملياً أولاً قبل أن تتخذ قراراً كبيراً." },
        { target: "Pagkalayo-layo ng nilakbay nila upang makarating dito.", ar: "ما أبعد المسافة التي قطعوها ليصلوا إلى هنا." },
      ],
      mistakes: [
        { wrong: "Umiyak-umiyak siya ng buong gabi.", right: "Iyak siya nang iyak buong gabi.", whyAr: "الاستمرار المفرط في الفعل يستخدم صيغة (جذر + ضمير + nang + جذر)." },
      ],
      quiz: [
        {
          promptAr: "أي تعبير يصف فتاة جميلة جداً بصيغة المبالغة البلاغية العالية؟",
          options: ["Pagkaganda-ganda niya!", "Maganda-ganda siya.", "Nag-ganda-ganda siya.", "Mas maganda-ganda."],
          answerIndex: 0,
          explanationAr: "السابقة pagka- مع تضعيف الجذر ترفع الصفة لأعلى درجات المبالغة، بعكس maganda-ganda وحدها التي تعني (جميلة نوعاً ما فقط).",
        },
      ],
    },
  ],
};
