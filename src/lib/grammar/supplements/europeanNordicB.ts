import type { GrammarRule } from "../types";
import { buildGrammarSupplements, type GrammarSupplementPack } from "./builder";

const PACKS: GrammarSupplementPack[] = [
  {
    lang: "af",
    nameAr: "الأفريكانية",
    pronounMatrix: {
      summaryAr: "الضمائر الأفريكانية كاملةً (فاعل/مفعول/ملكية/انعكاس بلا تصريف للجنس أو العدد في الفعل!) مع التمييز بين jy/jou و u الرسمي.",
      formulas: [
        { labelAr: "الفاعل والمفعول", pattern: "ek/my · jy/jou · hy/hom · sy/haar · ons/ons · julle/julle · hulle/hulle · u/u" },
        { labelAr: "ضمائر الملكية المستقلة", pattern: "myne (لي) · joune · syne · hare · ons s'n · julle s'n · hulle s'n!" },
        { labelAr: "الانعكاس بالضمير self", pattern: "myself · jouself · homself · haarself · onsself · hulleself (يُدمج بعد الفعل أو بحرف الجر)" },
      ],
      examples: [
        { target: "Hierdie boek is myne; daardie een is ons s'n.", phonetic: "/ˈɦiːrdi buk əs ˈməinə/", ar: "هذا الكتاب لي؛ وذلك الواحد لنا (ons s'n للملكية في الجمع!)." },
        { target: "Sy het haarself vinnig voorberei.", phonetic: "/səi ɦɛt ɦaːrˈsɛlf/", ar: "لقد جهّزت نفسها بسرعة." },
        { target: "Niemand het iets gesê nie.", phonetic: "/ˈniːmant ɦɛt its xəˈsɛː ni/", ar: "لم يقل أحد أي شيء (بلا تصريف مختلف للفعل!)." },
      ],
      wrong: {
        wrong: "Hierdie motor is onsne / Sy het haar voorberei (للانعكاس العام المؤكد).",
        right: "Hierdie motor is ons s'n / Sy het haarself voorberei.",
        whyAr: "ضمائر الملكية في الجمع تُصاغ بإضافة s'n (ons s'n، julle s'n، hulle s'n، Jan s'n)؛ لا توجد صيغة onsne.",
      },
      quiz: {
        promptAr: "كيف تُعبّر في الأفريكانية عن 'هذا البيت لهم / ملكهم' باستعمال الضمير hulle؟",
        correct: "Hierdie huis is hulle s'n.",
        distractors: ["Hierdie huis is hullene.", "Hierdie huis is hulle se.", "Hierdie huis is hom s'n."],
        explanationAr: "عندما يأتي ضمير الملكية بدون اسم بعده للجمع نضيف s'n المنفصلة: ons s'n, julle s'n, hulle s'n.",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام الأفريكاني بـ V2 وقلب الفاعل والفعل، وموقع أداة النفي المزدوجة (nie ... nie!) داخل السؤال، وتكوين التذييل بـ né / of hoe?",
      formulas: [
        { labelAr: "ترتيب السؤال ونفي السؤال", pattern: "Praat jy Afrikaans? · Hoekom kom hy nie vandag nie? (nie الأولى بعد المفعول/الفعل، والثانية في الآخر!)" },
        { labelAr: "أدوات السؤال W-", pattern: "Wie (مَن) · Wat (ماذا) · Waar (أين) · Wanneer (متى) · Hoekom (لماذا) · Hoe (كيف) · Watter (أيّ)" },
        { labelAr: "السؤال التذييلي", pattern: "..., né? · ..., of hoe? · ..., is dit nie?" },
      ],
      examples: [
        { target: "Hoekom het jy nie gister gebel nie?", phonetic: "/ˈɦukɔm ɦɛt jəi ni/", ar: "لماذا لم تتصل أمس؟" },
        { target: "Watter taal vind jy die maklikste?", phonetic: "/ˈvatər tɑːl/", ar: "أي لغة تجدها الأسهل؟" },
        { target: "Die weer is vandag heerlik, né?", phonetic: "/dəi veːr əs fanˈdax/", ar: "الطقس رائع اليوم، أليس كذلك؟" },
      ],
      wrong: {
        wrong: "Hoekom jy praat nie Afrikaans? (إغفال V2 وإغفال nie الثانية)",
        right: "Hoekom praat jy nie Afrikaans nie?",
        whyAr: "تلتزم الأفريكانية بترتيب V2 (praat jy) وبازدواجية النفي (nie ... nie) في الجملة المنفية.",
      },
      quiz: {
        promptAr: "أين توضع الـ nie الثانية في السؤال المنفي 'لماذا لم تفهمه؟' في الأفريكانية؟",
        correct: "في نهاية الجملة تماماً: Hoekom verstaan jy hom nie ... nie → Hoekom het jy hom nie verstaan nie?",
        distractors: ["تُحذف nie الثانية في الأسئلة", "توضع قبل أداة السؤال Hoekom", "تُلصق بالفعل"],
        explanationAr: "يُختتم كل نفي أفريكاني (جملة خبرية أو سؤال) بكلمة nie الثانية في نهاية الجملة.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "حروف الجر الأفريكانية وربطها بالزمن والحركة، ودمج waar/daar مع حروف الجر (waarmee, daarop)، و vir المميزة للمفعول والموعد.",
      formulas: [
        { labelAr: "تعدد وظائف vir", pattern: "vir + اسم (لأجل / لمدة: vir twee dae) · وأحياناً قبل مفعول عاقل أو زمن!" },
        { labelAr: "الحركة والاستقرار", pattern: "na ... toe (حركة نحو: na die stad toe) · in · op · by (عند شخص/مكان)" },
        { labelAr: "الدمج مع daar / waar", pattern: "daar + met = daarmee · daar + op = daarop · waar + in = waarin" },
      ],
      examples: [
        { target: "Ons ry na Kaapstad toe vir die naweek.", phonetic: "/nɑ ˈkɑːpstat tu/", ar: "نقود السيارة متجهين إلى كيب تاون لقضاء عطلة نهاية الأسبوع (na ... toe للحركة!)." },
        { target: "Waarin stel jy die meeste belang?", phonetic: "/ˈvɑːrən stɛl jəi/", ar: "في ماذا تهتم أكثر من غيره؟" },
        { target: "Die brief lê op die tafel by die venster.", phonetic: "/ɔp di ˈtɑːfəl/", ar: "الرسالة موضوعة على الطاولة عند النافذة." },
      ],
      wrong: {
        wrong: "Ek gaan in die winkel in nie toe. / Waarmet skryf jy?",
        right: "Ek gaan na die winkel toe. / Waarmee skryf jy?",
        whyAr: "تأخذ الوجهة إطار na + اسم + toe؛ و met عند الدمج مع waar/daar يتحول إلى waarmee/daarmee.",
      },
      quiz: {
        promptAr: "ما الإطار الجرّي الدقيق للتوجه نحو مكان مثل 'المطار (die lughawe)' في الأفريكانية؟",
        correct: "na die lughawe toe",
        distractors: ["in die lughawe fan", "op die lughawe met", "by die lughawe s'n"],
        explanationAr: "الإطار المزدوج na ... toe هو القالب الأصيل للتعبير عن الحركة نحو وجهة.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "متى تأخذ الصفة الأفريكانية اللاحقة -e (البنية الصوتية لا الجنس!) وتليين الصوامت (g/d/f) عند إضافة -e والمقارنة بـ -er/-ste.",
      formulas: [
        { labelAr: "معيار -e في الصفة الأفريكانية (فريد!)", pattern: "لا يوجد مذكر ومؤنث! بل تُضاف -e على الصفات ذات المقطعين أو التي ينتهي جذرها بـ d, f, g, k, p, s, t مع صائت طويل/مختلط!" },
        { labelAr: "أمثلة التغيّر الصوتي مع -e", pattern: "oud → ou (قبل اسم: 'n ou huis) · goed → goeie · koud → koue · nuut → nuwe · sag → sagte" },
        { labelAr: "المقارنة والتفضيل", pattern: "goed → beter → beste · baie → meer → meeste · vinnig → vinniger → vinnigste" },
      ],
      examples: [
        { target: "Dit is 'n goeie idee vir 'n koue wintersdag.", phonetic: "/ə ˈxujə iˈdeː/", ar: "هذه فكرة جيدة ليوم شتاء بارد (goed←goeie، koud←koue!)." },
        { target: "Ons woon in 'n ou huis met 'n nuwe dak.", phonetic: "/ən əu ɦœys/", ar: "نسكن في بيت قديم بسقف جديد (oud←ou أمام الاسم)." },
        { target: "Hierdie boek is baie interessanter as daardie een.", phonetic: "/ətərəsantər as/", ar: "هذا الكتاب أكثر تشويقاً من ذاك (لاحظ: المقارنة بـ as لا dan!)." },
      ],
      wrong: {
        wrong: "'n goede dag en 'n nuute fiets / beter dan jy",
        right: "'n goeie dag en 'n nuwe fiets / beter as jy",
        whyAr: "في الأفريكانية تسقط d وتصبح goed ← goeie و koud ← koue و nuut ← nuwe؛ والمقارنة تأخذ as لا dan.",
      },
      quiz: {
        promptAr: "اختر التحول الإملائي الصحيح للصفة 'nuut (جديد)' و 'goed (جيد)' قبل اسم مثل motor / werk:",
        correct: "'n nuwe motor · goeie werk",
        distractors: ["'n nuute motor · goede werk", "'n nuud motor · goed werk", "'n nuwes motor · goeds werk"],
        explanationAr: "قبل الاسم تتلين النهايات وتصبح nuut → nuwe و goed → goeie في الأفريكانية المعيارية.",
      },
    },
    aspectPastHabits: {
      summaryAr: "البنية البسيطة للماضي والمستقبل الأفريكاني (غياب التصريف المتعدد: het + ge- للماضي فقط، و besig om te للاستمرار!).",
      formulas: [
        { labelAr: "استثناءات ge- في الماضي", pattern: "was (كان) · het (ملك) · kon/wou/moes/sou (الأفعال الناقصة بلا ge-!) · سوابق be-, ver-, ont-, her- (بلا ge-!)" },
        { labelAr: "العادة الماضية والمستمر الآني", pattern: "ek was gewoond om te... · ek het altyd... | besig om te + V (مشغول بفعل كذا الآن)" },
        { labelAr: "أفعال الوضعية المستمرة", pattern: "sit en lees · staan en praat · lê en slaap (فعلان موصولان بـ en في زمن واحد!)" },
      ],
      examples: [
        { target: "Ek was besig om aandete te maak toe hy gebel het.", phonetic: "/ˈbeːsəx ɔm ˈɑːndˌeːtə tə mɑːk/", ar: "كنتُ مشغولاً بإعداد العشاء عندما اتصل هو (بـ toe للمفاجأة الماضية!)." },
        { target: "Vroeër het ek elke oggend daar gaan draf.", phonetic: "/ˈfruːər ɦɛt ɛk/", ar: "في السابق كنتُ أذهب للركض هناك كل صباح (gaan بدل gegaan عند تلازم مصدر آخر!)." },
        { target: "Die kinders sit en lees stil in die hoek.", phonetic: "/sət ɛn leːs/", ar: "الأطفال جالسون يقرؤون بهدوء في الزاوية." },
      ],
      wrong: {
        wrong: "Ek het gewas moeg en gehet 'n boek.",
        right: "Ek was moeg en het 'n boek gehad.",
        whyAr: "ماضي is هو was وماضي het هو het (أو het gehad كفعل رئيسي)؛ لا توجد صيغ مثل gewas أو gehet.",
      },
      quiz: {
        promptAr: "ما الطريقة الطبيعية لقول 'أنا أدرس حالياً الآن (in the middle of studying)' في الأفريكانية؟",
        correct: "Ek is besig om te studeer.",
        distractors: ["Ek het aan studeer.", "Ek is gestudeer.", "Ek sal besig studeer."],
        explanationAr: "التركيب is/was besig om te + مصدر هو التعبير الدارج والدقيق للاستمرار اللحظي.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "إحداثيات الجمع غير المنتظم في الأفريكانية وقاعدة بقاء الاسم مفرداً بعد مقاييس المسافة/الوزن/العملة، والجمع المزدوج الصوتي.",
      formulas: [
        { labelAr: "عدم جمع وحدات القياس والزمن والعملة", pattern: "vyf kilometer · drie jaar · tien rand · twee uur (لا تجمع الوحدات بعد الأعداد!)" },
        { labelAr: "شواذ الجمع الهامة", pattern: "kind → kinders · stad → stede · skip → skepe · dag → dae · pad → paaie" },
        { labelAr: "كل / لا شيء", pattern: "almal (الجميع) · alles (كل شيء) · niks (لا شيء) · niemand (لا أحد)" },
      ],
      examples: [
        { target: "Ons het drie jaar lank in vier verskillende stede gewoon.", phonetic: "/dri jɑːr lɑŋk ... ˈsteːdə/", ar: "عشنا لمدة ثلاث سنوات (مفرد!) في أربع مدن مختلفة (stad → stede جمع!)." },
        { target: "Die vlug duur twee uur en kos vyfhonderd rand.", phonetic: "/tveː yːr/", ar: "تستغرق الرحلة ساعتين وتكلف خمسمئة راند." },
        { target: "Almal het saamgestem dat niks verander het nie.", phonetic: "/ˈalmal ɦɛt ˈsɑːmxəˌstɛm/", ar: "اتفق الجميع على أن شيئاً لم يتغير." },
      ],
      wrong: {
        wrong: "Ek bly hier vir vyf jare en wag twee ure.",
        right: "Ek bly hier vir vyf jaar en wag twee uur.",
        whyAr: "وحدات الزمن والقياس والنقود (jaar, uur, maand, meter, rand) تبقى مفردة بعد الأرقام.",
      },
      quiz: {
        promptAr: "أي خيار يعكس قاعدة وحدات القياس بعد الأعداد في الأفريكانية (مثل 4 سنوات و 3 ساعات)؟",
        correct: "vier jaar · drie uur",
        distractors: ["vier jare · drie ure", "vier jaar · drie ure", "vier jare · drie uur"],
        explanationAr: "تبقى وحدات القياس الأساسية والزمنية (jaar, uur, keer, rand) بلا علامة جمع عند ورودها بعد عدد محدد.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "تلازمات الأفعال الأفريكانية الفارقة: wag vir (ينتظر)، hou van (يحب)، dink aan (يفكر في)، glo in (يؤمن بـ)، و bang wees vir (يخاف من).",
      formulas: [
        { labelAr: "حروف جر ملازمة شائعة", pattern: "hou van (يحب) · wag vir (ينتظر — vir لا op!) · dink aan · kyk na (ينظر إلى) · luister na" },
        { labelAr: "حالة اسم المفعول بحرف الجر", pattern: "ek is mal oor (مغرم بـ) · bang wees vir (خائف من) · trots wees op (فخور بـ)" },
        { labelAr: "البديل غير العاقل بـ daar-", pattern: "Ek dink daaraan · Ek hou daarvan · Ek wag daarvoor (تحوّل vir إلى -voor!)" },
      ],
      examples: [
        { target: "Ek wag al twintig minute vir die bus.", phonetic: "/vax ... fər di bœs/", ar: "أنتظر الحافلة منذ عشرين دقيقة (wag vir لا wag op مثل الهولندية!)." },
        { target: "Sy hou baie van klassieke musiek en lees.", phonetic: "/ɦəu ˈbajə fan/", ar: "إنها تحب الموسيقى الكلاسيكية والقراءة كثيراً." },
        { target: "Ons is trots op ons span en dankbaar vir hul hulp.", phonetic: "/trɔts ɔp ... dɑŋkbɑːr fər/", ar: "نحن فخورون بفريقنا وممتنون لمساعدتهم." },
      ],
      wrong: {
        wrong: "Ek wag op jou by die deur. (هولندية) / Ek is bang van honde.",
        right: "Ek wag vir jou by die deur. / Ek is bang vir honde.",
        whyAr: "تستخدم الأفريكانية vir (أنتظر / أخاف من / شاكر على)، بينما تستخدم الهولندية op أو voor.",
      },
      quiz: {
        promptAr: "ما حرف الجر الذي يلازم كل من wag (ينتظر) و bang (خائف) في الأفريكانية؟",
        correct: "vir (wag vir / bang vir)",
        distractors: ["op", "van", "uit"],
        explanationAr: "تستخدم الأفريكانية vir مع wag و bang و dankbaar؛ وعند دمجها بـ daar تصبح daarvoor.",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط الفرعية في الأفريكانية وإزاحة الفعل للنهاية مع omdat / hoewel / terwyl، واستخدام toe للماضي مقابل wanneer/as للمضارع والمستقبل!",
      formulas: [
        { labelAr: "القاعدة الزمنية الصارمة: toe vs wanneer/as!", pattern: "toe = عندما (حدث ماضٍ منجز واحد فقط!) | wanneer / as = عندما (عادة متكررة أو حاضر/مستقبل!)" },
        { labelAr: "انقلاب الترتيب بـ omdat و hoewel", pattern: "omdat hy siek was (الفعل آخراً) · want hy was siek (ترتيب رئيسي عادي!)" },
        { labelAr: "موقع النفي المزدوج مع الفرعية", pattern: "... omdat ek nie daar was nie. (nie الأولى بعد الفاعل، والثانية بعد الفعل النهائي في آخر الجملة!)" },
      ],
      examples: [
        { target: "Toe ek gister tuiskom, het dit begin reën.", phonetic: "/tu ɛk ˈxəstər ˈtœyskɔm/", ar: "عندما عدتُ للبيت أمس (حدث واحد بالماضي ← toe!)، بدأت تمطر." },
        { target: "Wanneer dit reën, bly ons graag binne.", phonetic: "/ˈvanər dət reːn/", ar: "عندما تمطر (عادة أو عامة ← wanneer!)، نفضل البقاء بالداخل." },
        { target: "Hoewel hy moeg was, het hy tog gehelp.", phonetic: "/ˈɦuvɛl ɦəi mux vas/", ar: "رغم أنه كان متعباً، فقد ساعد مع ذلك." },
      ],
      wrong: {
        wrong: "Wanneer ek gister by die huis gekom het... / As ek jonk was...",
        right: "Toe ek gister by die huis gekom het... / Toe ek jonk was...",
        whyAr: "لحدث أو فترة محددة منقضية في الماضي، تُستبدل wanneer و as بالأداة toe حصراً؛ كما تتبعها الجملة بصيغة الماضي.",
      },
      quiz: {
        promptAr: "أي أداة تستخدم بمعنى 'عندما' لحدث واحد محدد وقع في الماضي (مثل 'عندما وصلتُ أمس...')؟",
        correct: "toe (Toe ek gister aankom...)",
        distractors: ["wanneer", "sodat", "terwyl"],
        explanationAr: "تحصر الأفريكانية استخدام toe بالإشارة إلى لحظة أو حقبة منقضية بالماضي، بينما wanneer/as للمضارع والمستقبل والعادات.",
      },
    },
    wishesConditionals: {
      summaryAr: "إدارة الشرط والتمني عبر الماضي الافتراضي (as ek geweet het) واستعمال sou / sou hê / moes، وصيغ التمني بـ Ek wens / As ek maar.",
      formulas: [
        { labelAr: "التمني والأمل", pattern: "Ek wens ek het meer tyd gehad! · As ek maar kon! (يا ليتني أستطيع!)" },
        { labelAr: "الشرط الثاني والثالث", pattern: "As ek jy was, sou ek gaan. (حاضر) · As ek dit geweet het, sou ek jou gebel het. (ماضٍ)" },
        { labelAr: "الندم بـ moes و behoort te", pattern: "Ek moes harder gewerk het. (كان يجب أن أعمل بجد أكبر)" },
      ],
      examples: [
        { target: "As ek net vroeër geweet het, sou ek betyds gewees het.", phonetic: "/as ɛk nɛt ˈfruːər/", ar: "لو علمتُ أبكر فقط، لكنتُ في الموعد (gewees هو ماضي wees!)." },
        { target: "Ek wens ons kon langer by die see bly.", phonetic: "/ɛk vɛns ɔns kɔn/", ar: "أتمنى لو كان بوسعنا البقاء وقتاً أطول عند البحر." },
        { target: "Jy moes eintlik eers gevra het.", phonetic: "/jəi mus ˈəintlək/", ar: "كان ينبغي لك في الواقع أن تسأل أولاً." },
      ],
      wrong: {
        wrong: "As ek tyd gehad het, sal ek kom.",
        right: "As ek tyd gehad het, sou ek gekom het (أو As ek tyd het, sal ek kom).",
        whyAr: "يجب تطابق الفرض الخيالي الماضي مع جواب الشرط بـ sou (بدلاً من sal).",
      },
      quiz: {
        promptAr: "ما صيغة الفعل المشتق بـ ge- للرابط الأساسي 'wees' (يكون) في التمني التام (مثل sou ___ het)؟",
        correct: "gewees (sou gewees het)",
        distractors: ["gewas", "geword", "geis"],
        explanationAr: "اسم المفعول من الفعل wees في الأفريكانية هو gewees دائماً.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "الربط الفريد في الأفريكانية المزدوج (Hendiadys بـ en: kom kyk / loop en sing)، وحذف ge- من أفعال متلازمة (laat, sien, hoor, help, leer) والمجهول بـ word/is.",
      formulas: [
        { labelAr: "الاقتران العطفي بين الأفعال", pattern: "staan en wag · sit en eet · kom eet (قد تُحذف en بعد kom/gaan)" },
        { labelAr: "حذف ge- عند وجود مصدر ثانٍ!", pattern: "Ek het haar sien lag (وليس gesien lag!) · Ek het hom help dra (بلا ge- على الفعل الأول!)" },
        { labelAr: "المجهول الحاضر والماضي (word vs is)", pattern: "Die brief word geskryf (يُكتَب الآن) vs Die brief is gister geskryf (كُتِبَ أمس — وليس was geskryf!)" },
      ],
      examples: [
        { target: "Die nuwe gebou is verlede jaar deur plaaslike argitekte ontwerp.", phonetic: "/əs fərˈleːdə jɑːr/", ar: "صُمّم المبنى الجديد العام الماضي (في الماضي المجهول: is + اسم مفعول، وليس was إلا لحالة منتهية تماماً أو ماضي بعيد!)." },
        { target: "Ons het die kinders in die park hoor lag.", phonetic: "/ɦɛt ... ɦoːr lax/", ar: "سمعنا الأطفال يضحكون في الحديقة (حُذفت ge- من hoor لتلوه بمصدر!)." },
        { target: "Die reëls word elke seisoen streng nagekom.", phonetic: "/vɔrt ... ˈnɑːxəkɔm/", ar: "تُراعى القواعد بصرامة في كل موسم." },
      ],
      wrong: {
        wrong: "Die boek was gister deur hom geskryf. / Ek het hom gehelp dra.",
        right: "Die boek is gister deur hom geskryf. / Ek het hom help dra.",
        whyAr: "المبني للمجهول للحدث الماضي البسيط في الأفريكانية يأخذ is (من word ← is) لا was (إلا لحالة سابقة)؛ والأفعال المساعدة الحسية تسقط منها ge- أمام مصدر.",
      },
      quiz: {
        promptAr: "كيف يُصاغ المبني للمجهول لحدث ماضٍ مكتمل مثل 'أُرسل الطرد أمس' في الأفريكانية القياسية؟",
        correct: "Die pakkie is gister gestuur.",
        distractors: ["Die pakkie was gister gestuur.", "Die pakkie het gister gestuur.", "Die pakkie word gister gestuur."],
        explanationAr: "المجهول الأفريكاني يستخدم word للحاضر، و is (+ اسم مفعول) للماضي الحدث، و was للماضي التام الأبعد.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "قواعد التصغير الأفريكانية الفريدة (-tjie / -djie / -pie / -kie / -ie) وجمع التصغير دائماً بـ -s، والاشتقاق بـ -heid و -lik و on-.",
      formulas: [
        { labelAr: "لواحق التصغير الخمس وجمعها", pattern: "huis → huisie · boom → boompie · tafel → tafeltjie · hand → handjie · wang → wangetjie (جمع كل مصغر دائماً + s: huisies!)" },
        { labelAr: "التجريد والصفة", pattern: "-heid (جمعها -hede: moontlikheid ← moontlikhede!) · -lik · on- (سلب: onmoontlik)" },
        { labelAr: "الفصل أو الوصل", pattern: "الأسماء المركبة تُلصق معاً (skoolbus, koffiekoppie) بلا مسافة!" },
      ],
      examples: [
        { target: "Kom ons drink 'n lekker warm koppie tee met twee koekies.", phonetic: "/ˈkɔpi teː ... ˈkukis/", ar: "لنحتسِ كوب شاي دافئاً لطيفاً مع قطعتي بسكويت." },
        { target: "Daar is baie nuwe moontlikhede in hierdie stelsel.", phonetic: "/ˈmuːəntləkˌɦeːdə/", ar: "توجد إمكانيات جديدة كثيرة في هذا النظام (-heid تُجمع على -hede!)." },
        { target: "Die boompie groei vinnig in die klein tuintjie.", phonetic: "/ˈbuːəmpi/", ar: "تنمو الشجيرة الصغيرة بسرعة في الحديقة الصغيرة." },
      ],
      wrong: {
        wrong: "twee koppieë / drie moontlikheids / 'n skool bus",
        right: "twee koppies / drie moontlikhede / 'n skoolbus",
        whyAr: "جميع المصغرات تجمع بـ -s (koppies)، ولواحق -heid تجمع على -hede، والمركبات توصل بلا مسافة.",
      },
      quiz: {
        promptAr: "ما جمع الاسم المصغر 'huisie (بيت صغير)' والاسم المجرد 'geleentheid (فرصة)' على التوالي؟",
        correct: "huisies · geleenthede",
        distractors: ["huisieë · geleentheids", "huise · geleenthede", "huisies · geleenthede's"],
        explanationAr: "المصغرات تأخذ -s (huisies)، والأسماء المنتهية بـ -heid تتحول بالجمع إلى -hede.",
      },
    },
    punctuationMechanics: {
      summaryAr: "الميزات الإملائية الفريدة للأفريكانية: أداة النكرة 'n (فواصل علوية لا تُفخّم أول الجملة!)، الهمزتان (¨ و ^ في môre و reën)، وإلغاء الحروف المزدوجة في المقاطع المفتوحة.",
      formulas: [
        { labelAr: "قاعدة 'n أول الجملة (فريدة عالمياً!)", pattern: "'n Goeie boek kos min. (حرف n يبقى صغيراً تماماً ويفخم الحرف الأول من الكلمة التالية Goeie!!)" },
        { labelAr: "النقطتان والتشكيل (Deelteken و Kappie)", pattern: "¨ لفصل صائتين (reën, geëet, spieël) | ^ للتنغيم والطول المفتوح (môre, wêreld, sê, lê)" },
        { labelAr: "الأيام واللغات كأعلام في الأفريكانية", pattern: "تُكتب الأيام والشهور واللغات بحرف كبير في الأفريكانية: Maandag, April, Afrikaans (عكس الهولندية والاسكندنافية!)" },
      ],
      examples: [
        { target: "'n Man loop op Maandag in die reën deur die wêreld.", phonetic: "/ə man luːp ɔp ˈmɑːndax/", ar: "يمشي رجل يوم الإثنين تحت المطر عبر العالم (تفخيم Man بعد 'n، وتفخيم Maandag!)." },
        { target: "Ek het alreeds geëet, maar môre oggend sê ek vir jou.", phonetic: "/xəˈʔeːt ... ˈmɔːrə/", ar: "لقد أكلتُ بالفعل، لكن غداً صباحاً سأخبرك." },
        { target: "Ek praat Afrikaans, Arabies en Engels.", phonetic: "/afriˈkɑːns aˈrɑːbis/", ar: "أتحدث الأفريكانية والعربية والإنجليزية (الجنسيات واللغات بحرف كبير!)." },
      ],
      wrong: {
        wrong: "'N groot probleem / in maandag ek eet ge-eet.",
        right: "'n Groot probleem / op Maandag het ek geëet.",
        whyAr: "ممنوع تكبير حرف N في 'n، بل تُكبّر الكلمة التي تليه (Groot)؛ وتستخدم النقطتان على ë بدل الواصلة في geëet.",
      },
      quiz: {
        promptAr: "أي جملة تلتزم بقاعدة الحروف الكبيرة وأداة النكرة 'n في الإملاء الأفريكاني القياسي؟",
        correct: "'n Nuwe week begin op Maandag.",
        distractors: ["'N nuwe week begin op maandag.", "'n nuwe week begin op Maandag.", "'N Nuwe week begin op Maandag."],
        explanationAr: "قاعدة الأفريكانية الشهيرة: تبقى 'n بحرف صغير حتى في بداية الجملة، ويأخذ الحرف الأول من الكلمة التالية الحرف الكبير (Nuwe)، وتُكبّر الأيام (Maandag).",
      },
    },
  },
  {
    lang: "ro",
    nameAr: "الرومانية",
    pronounMatrix: {
      summaryAr: "الضمائر الرومانية المتصلة (Clitice) في حالتي المفعول والمضاف إليه (îmi/îți/îi/îl/o)، وقاعدة الإعادة الإلزامية للمفعول (Dublarea clitică: Pe el îl văd)!",
      formulas: [
        { labelAr: "مضاعفة المفعول (قاعدة رومانية صميمة!)", pattern: "المفعول المباشر العاقل يُسبق بـ pe + يجب إعادة ضميره المتصل قبل الفعل: Îl văd pe Ion! / Pe ea o cunosc!" },
        { labelAr: "الملكية بـ al / a / ai / ale", pattern: "al meu / a mea / ai mei / ale mele (تتبع جنس المملوك!)" },
        { labelAr: "تقلص الضمائر مع التام (o تذهب للنهاية!)", pattern: "l-am văzut (رأيتُه) · i-am dat (أعطيته) · ولكن المؤنث المفرد o يقفز للآخر: Am văzut-o! (وليس o-am)" },
      ],
      examples: [
        { target: "Am văzut-o pe Maria ieri și i-am dat cartea mea.", phonetic: "/am vəˈzut.o pe maˈri.a/", ar: "رأيتُ ماريا أمس وأعطيتها كتابي (قفزت o بعد văzut، وجاءت pe قبل الاسم!)." },
        { target: "Cartea aceasta este a mea, nu a ta.", phonetic: "/a me̯a/", ar: "هذا الكتاب لي، وليس لك (a mea لمطابقة cartea المؤنثة)." },
        { target: "Pe cine aștepți aici?", phonetic: "/pe ˈtʃine aʃˈtepts/", ar: "مَن تنتظر هنا؟ (pe إلزامية قبل cine ومفعول العاقل!)." },
      ],
      wrong: {
        wrong: "Am văzut pe Ana. / O am văzut ieri.",
        right: "Am văzut-o pe Ana. / Am văzut-o ieri.",
        whyAr: "مع المفعول العاقل المعرف بـ pe يلزم تكرار الضمير (o/îl)، والضمير o في الماضي المركب يُوصل بشرطة في نهاية الفعل (văzut-o).",
      },
      quiz: {
        promptAr: "أين يقع ضمير المفعول المؤنث المفرد 'o' (ها) مع الماضي المركب 'am citit' (قرأتُ) في الرومانية؟",
        correct: "في نهاية اسم المفعول موصولاً بشرطة: Am citit-o!",
        distractors: ["قبل الفعل المساعد: O-am citit", "بينهما: Am o citit", "يُستبدل بـ îl"],
        explanationAr: "على خلاف îl/i/le التي تلتصق قبل am (l-am citit)، ينتقل الضمير المؤنث المفرد o حصراً بعد اسم المفعول: Am citit-o.",
      },
    },
    questionMatrix: {
      summaryAr: "بنية السؤال الروماني بالتنغيم الصاعد بلا قلب إلزامي، وفارق Oare في التساؤل الحائر، و العلاقة بين Care و Ce و Pe cine.",
      formulas: [
        { labelAr: "عدم القلب + أداة الاستفهام الحائر Oare", pattern: "Tu vii mâine? · Oare vine și el? (يا تُرى هل سيأتي هو أيضاً؟)" },
        { labelAr: "تفريق Care vs Ce", pattern: "Care este numărul tău? / Care carte? (اختيار) vs Ce faci? / Ce carte citești? (ما نوع)" },
        { labelAr: "حالة Dative في الاستفهام (لمن؟)", pattern: "Cui i-ai dat cheia? (لمن أعطيتَ المفتاح؟ — يتطلب إعادة الضمير i-!)" },
      ],
      examples: [
        { target: "Cui i-ai spus această veste?", phonetic: "/kuj jaj spus/", ar: "لمن قلتَ هذا الخبر؟ (Cui في الداتيف تتلازم مع i- قبل الفعل)." },
        { target: "Pe care dintre aceste orașe îl preferi?", phonetic: "/pe ˈkare ˈdintre/", ar: "أيّاً من هذه المدن تفضّل؟ (pe care للمفعول المحدّد!)." },
        { target: "Oare unde am pus cheile?", phonetic: "/ˈo̯are ˈunde am pus/", ar: "يا تُرى أين وضعتُ المفاتيح؟" },
      ],
      wrong: {
        wrong: "Ce este numele tău? / Cine ai sunat?",
        right: "Care este numele tău? (أو Cum te cheamă?) / Pe cine ai sunat?",
        whyAr: "في السؤال عن الاسم أو العنوان أو الاختيار المحدد تستعمل الرومانية care لا ce؛ والمفعول العاقل بـ cine يسبقه pe.",
      },
      quiz: {
        promptAr: "ما أداة الاستفهام الرومانية التي تعني 'لِمَن (Dative: to whom)' مثل '___ تعير الكتاب؟'؟",
        correct: "Cui",
        distractors: ["Cine", "Pe cine", "Ce"],
        explanationAr: "Cui هي حالة المقصود/المالك من cine، ومقابله المفعول المباشر هو pe cine.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "القاعدة الرومانية الذهبية لعدم تعريف الاسم بعد حرف الجر البسيط (în parc لا în parcul إلا مع التخصيص أو المضاف!) وتوزيع cu, fără, spre, la, de la.",
      formulas: [
        { labelAr: "ممنوع أداة التعريف بعد حرف الجر المجرد!", pattern: "în oraș · pe masă · la școală · sub pat (بلا -ul/-a التعريفية، إلا عند تخصيصها بصفة أو إضافة: pe masa albă!)" },
        { labelAr: "استثناء مهم: cu و de-a!", pattern: "بعد cu تُقبل الأداة التعريفية عند التعيين أو النقل الخاص (cu trenul = بالقطار، cu prietenul meu!)" },
        { labelAr: "حروف تجر Genitive!", pattern: "împotriva / contra (ضد) · deasupra (فوق) · dedesubtul (تحت) · în fața (أمام) + Genitive!" },
      ],
      examples: [
        { target: "Cartea este pe masă, dar telefonul este pe masa din colț.", phonetic: "/pe ˈmasə ... pe ˈmasa din/", ar: "الكتاب على الطاولة (نكرة شكلية بعد pe!)، لكن الهاتف على الطاولة التي في الزاوية (عُرّفت بالتخصيص!)." },
        { target: "Merg la universitate cu autobuzul în fiecare dimineață.", phonetic: "/la universiˈtate ku autobuˈzul/", ar: "أذهب إلى الجامعة بالحافلة كل صباح (universitate بلا -a؛ autobuzul بـ -ul مع cu!)." },
        { target: "Farmacia se află în fața gării.", phonetic: "/ɨn ˈfatsa ˈɡərij/", ar: "تقع الصيدلية أمام المحطة (gara → gării مضاف إليه مؤنث!)." },
      ],
      wrong: {
        wrong: "Cartea este pe masa. (لجملة عامة: الكتاب على الطاولة بلا تكملة) / Cu autobuz merg.",
        right: "Cartea este pe masă. / Merg cu autobuzul.",
        whyAr: "حروف الجر للـ Accusative (în, pe, la, sub, lângă) تحذف أداة التعريف اللاحقة من الاسم المفرد غير الموصوف، باستثناء cu غالباً.",
      },
      quiz: {
        promptAr: "اختر التركيب السليم في الرومانية لعبارة 'في المكتب (المطلق، بلا صفة مضافة بعده)' و 'بـ القطار':",
        correct: "la birou · cu trenul",
        distractors: ["la biroul · cu tren", "la biroul · cu trenul", "la birou · pe trenul"],
        explanationAr: "تحافظ الرومانية على الاسم مجرداً بعد la/în/pe ما لم يُخصص بصفة أو إضافة، بينما تأخذ وسائل النقل بعد cu الأداة التعريفية غالباً (cu trenul).",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "تأخر الصفة وتطابقها في الأجناس الثلاثة (مذكر، مؤنث، ومحايد يتصرف كمذكر مفرد ومؤنث جمع!) وحالة الجنس الرابع المميز pentru fiecare adj.",
      formulas: [
        { labelAr: "سر الجنس المحايد الروماني!", pattern: "المحايد = مذكر في المفرد (un scaun alb) + مؤنث في الجمع (două scaune albe)!" },
        { labelAr: "4 أشكال للصفة القياسية", pattern: "frumos (م. مفرد) · frumoasă (مؤ. مفرد) · frumoși (م. جمع) · frumoase (مؤ. ومحايد جمع!)" },
        { labelAr: "تقديم الصفة يسرق التعريف!", pattern: "omul bun (طبيعي: أداة على الاسم) vs bunul om (للتأكيد الأدبي: تأخذ الصفة أداة التعريف!)" },
      ],
      examples: [
        { target: "Avem un birou modern și două birouri luminoase.", phonetic: "/un biˈrow moˈdern ... ˈdowə biˈrowrʲ/", ar: "لدينا مكتب حديث (مفرد مذكر الشكل) ومكتبان مضيئان (جمع مؤنث الشكل: birou محايد!)." },
        { target: "El vorbește foarte clar și citește repede.", phonetic: "/ˈfɔ̯arte klar/", ar: "يتحدث بوضوح تام ويقرأ بسرعة (الصفة كظرف في المذكر المفرد!)." },
        { target: "Această soluție este mai eficientă decât cealaltă.", phonetic: "/maj efitʃiˈentə deˈkɨt/", ar: "هذا الحل أكثر فاعلية من الآخر." },
      ],
      wrong: {
        wrong: "un scaun albă / două scaune albi",
        right: "un scaun alb / două scaune albe",
        whyAr: "un scaun من الجنس المحايد: يأخذ صفة المفرد المذكر (alb) في المفرد وصفة الجمع المؤنث (albe) في الجمع!",
      },
      quiz: {
        promptAr: "كيف تتفق كلمة 'nou (جديد — nou / nouă / noi / nouă)' مع الاسم المحايد 'un oraș / două orașe' (مدينة/مدينتان)؟",
        correct: "un oraș nou · două orașe noi",
        distractors: ["un oraș nouă · două orașe noi", "o oraș nouă · doi orașe noui", "un oraș nou · doi orașe nou"],
        explanationAr: "المحايد يأخذ un + صفة مفرد مذكر، وفي الجمع două + صفة جمع مؤنث.",
      },
    },
    aspectPastHabits: {
      summaryAr: "الفرق بين الماضي المركب (Perfect compus)، والماضي الناقص للعادات (Imperfect)، وصيغ المستقبل الثلاث (voi + مصدر الرسمي، o să + Conjunctiv الدارج، am să).",
      formulas: [
        { labelAr: "المستقبل بثلاث نكهات", pattern: "رسمي: voi merge | محادثة (دارج جداً): o să merg (+ Conjunctiv!) | التزام: am să merg" },
        { labelAr: "العادة والوصف الماضي", pattern: "Când eram copil, mergeam mereu la bunici. (Imperfect: -am/-ai/-a/-am/-ați/-au)" },
        { labelAr: "الترجمة الدقيقة للحدث الفوري", pattern: "Tocmai am ajuns! (وصلتُ للتو!) · Deja a plecat." },
      ],
      examples: [
        { target: "Mâine o să mergem la munte dacă avem timp.", phonetic: "/o sə ˈmerdʒem/", ar: "غداً سنذهب إلى الجبل إذا توفر لدينا وقت (o să الشائعة بالمحادثة)." },
        { target: "În copilărie, citeam o carte în fiecare săptămână.", phonetic: "/tʃiˈte̯am o ˈkarte/", ar: "في طفولتي، كنتُ أقرأ كتاباً كل أسبوع." },
        { target: "Raportul va fi publicat săptămâna viitoare.", phonetic: "/va fi publiˈkat/", ar: "سيُنشر التقرير الأسبوع المقبل (المستقبل الرسمي بالمجهول)." },
      ],
      wrong: {
        wrong: "O să plecăm mâine → o să mergem (صحيح)، خطأ: Voi merg mâine / O să el merge.",
        right: "Voi merge mâine. / El o să meargă mâine.",
        whyAr: "المستقبل الرسمي voi يأخذ المصدر المجرد (merge)؛ أما o să فالمصرف بعده هو Conjunctiv (să meargă في الغائب!).",
      },
      quiz: {
        promptAr: "أي صيغة مستقبلية تُهيمن على الحوار اليومي في رومانيا وتستخدم الأداة 'să' مع تصريف الحاضر؟",
        correct: "o să + Conjunctiv (مثل: o să fac, o să meargă)",
        distractors: ["voi + المصدر فقط", "am + اسم المفعول", "să + Imperfect"],
        explanationAr: "الصيغة الدارجة المحكية للمستقبل في الرومانية هي o (ثابتة للجميع) + să + الفعل المصرف.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "قاعدة الأرقام المعقدة في الرومانية: إدخال الحرف السحري «de» من العدد 20 فصاعداً (douăzeci de ani!)، والجمع المذكر بـ -i (اللانطوق أو المرقق!).",
      formulas: [
        { labelAr: "فجوة العدد 19 و 20 (قاعدة de الإلزامية!)", pattern: "1–19: بلا de (cinci cărți, nouăsprezece zile) | 20 فأعلى (ما عدا المنتهي بـ 01–19 في المئات كـ 105): 20 DE ani · 100 DE lei!" },
        { labelAr: "تذكير العدد في 1 و 2 و 12 و 22", pattern: "doi băieți / două fete · doisprezece / douăsprezece · douăzeci și doi / două!" },
        { labelAr: "جمع i المرقّق والإنقلابات", pattern: "băiat → băieți · student → studenți (t←ț!) · stradă → străzi (d←z!)" },
      ],
      examples: [
        { target: "Are optsprezece ani și douăzeci și cinci de colegi.", phonetic: "/ˈoptsprezetʃe anʲ ... de koˈledʒʲ/", ar: "عمره ١٨ عاماً (بلا de!) ولديه ٢٥ زميلاً (مع de بعد ٢٥!)." },
        { target: "Două sute de persoane au participat la conferință.", phonetic: "/ˈdowə ˈsute de perˈso̯ane/", ar: "شارك مئتا شخص في المؤتمر." },
        { target: "Mulți studenți și multe studente studiază aici.", phonetic: "/mults stuˈdentsʲ/", ar: "كثير من الطلاب والطالبات يدرسون هنا." },
      ],
      wrong: {
        wrong: "douăzeci ani / cinci de lei / doi fete",
        right: "douăzeci de ani / cinci lei / două fete",
        whyAr: "من 1 إلى 19 يُمنع وجود de (cinci lei)؛ ومن 20 فما فوق يوجب إدخال de قبل المعدود؛ وتأنيث ٢ هو două.",
      },
      quiz: {
        promptAr: "اختر الترقيم اللفظي الصحيح لعبارة '15 كتاباً' و '30 كتاباً' في الرومانية:",
        correct: "cincisprezece cărți · treizeci de cărți",
        distractors: ["cincisprezece de cărți · treizeci cărți", "cincisprezece cărți · treizeci cărți", "cincisprezece de cărți · treizeci de cărți"],
        explanationAr: "تأخذ الأعداد 1–19 (عبر الجزء الأخير 01–19) الاسم مباشرةً، بينما تأخذ 20 فأعلى أداة الربط de.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "إدارة صيغة Conjunctivul (să + فعل) التي تعوّض المصدر في الرومانية بعد كل الأفعال المساعدة وأفعال الرغبة تقريباً!",
      formulas: [
        { labelAr: "فعل + să + فعل مصرف (عكس اللاتينية الأخرى!)", pattern: "Vreau să plec (أريد أن أغادر) · Trebuie să pleci · Pot să ajut (أو مع a putea يمكن المصدر: Pot ajuta!)" },
        { labelAr: "تغيّر الغائب فقط في Conjunctiv!", pattern: "el/ei تغيران نهايتها بعد să: el lucrează → să lucreze · el merge → să meargă · el este → să fie!" },
        { labelAr: "تلازمات الأفعال الجرية", pattern: "a depinde de (يعتمد على) · a se gândi la (يفكر في) · a se bucura de (يفرح بـ) · a avea nevoie de" },
      ],
      examples: [
        { target: "Trebuie să învețe mai mult ca să reușească.", phonetic: "/ˈtrebuje sə ɨnˈvetse/", ar: "يجب أن يدرس أكثر لكي ينجح (لاحظ تغير نهايات الغائب إلى -e / -ă!)." },
        { target: "Mă gândesc mereu la vacanța din vară.", phonetic: "/mə ɡɨnˈdesk ... la/", ar: "أفكر دائماً في عطلة الصيف (a se gândi la)." },
        { target: "Vă mulțumesc pentru sprijin și mă bucur de succesul vostru.", phonetic: "/mə ˈbukur de/", ar: "أشكركم على الدعم وأفرح بنجاحكم." },
      ],
      wrong: {
        wrong: "Vreau a pleca acasă. / El trebuie să merge mâine.",
        right: "Vreau să plec acasă. / El trebuie să meargă mâine.",
        whyAr: "تفضل الرومانية كلياً استبدال المصدر بصيغة să + Conjunctiv (باستثناء a putea)؛ ويجب تغيير صيغة الغائب بعد să (merge ← meargă).",
      },
      quiz: {
        promptAr: "أي شكل للفعل 'a lucra (يعمل)' صحيح في الغائب المفرد بعد să في عبارة 'يجب أن يعمل اليوم' (El trebuie să ___)?",
        correct: "să lucreze",
        distractors: ["să lucrează", "să lucra", "să lucrăm"],
        explanationAr: "أفعال المجموعة الأولى (-a) في الغائب بعد să تتحول نهايتها من -ă/-ează إلى -e (lucrează → să lucreze).",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط الظرفية الرومانية للسبب والنتيجة والاستدراك والغاية (pentru că, deoarece, deși, cu toate că, ca să, încât).",
      formulas: [
        { labelAr: "الغاية", pattern: "ca să / pentru ca să + Conjunctiv (لكي — مع اختلاف الفاعل أو توحده)" },
        { labelAr: "الاستدراك بالجملة والاسم", pattern: "deși / cu toate că (على الرغم من أن + جملة) · în ciuda + Genitive (رغم + اسم!)" },
        { labelAr: "السبب والنتيجة", pattern: "pentru că · deoarece / întrucât (رسمي) · atât de ... încât (إلى درجة أن)" },
      ],
      examples: [
        { target: "Deși ploua puternic, am ajuns la timp la întâlnire.", phonetic: "/deˈʃi ploˈwa puˈternik/", ar: "رغم أنها كانت تمطر بغزارة، وصلنا في الموعد للاجتماع." },
        { target: "A vorbit atât de încet încât abia l-am auzit.", phonetic: "/aˈtɨt de ɨnˈtʃet ɨnˈkɨt/", ar: "تحدث ببطء شديد لدرجة أنني بالكاد سمعته." },
        { target: "În ciuda dificultăților, proiectul a continuat.", phonetic: "/ɨn ˈtʃuda/", ar: "رغم الصعوبات، استمر المشروع (în ciuda + Genitive!)." },
      ],
      wrong: {
        wrong: "Deși de ploaie, am ieșit. / Am plecat devreme pentru să prind trenul.",
        right: "În ciuda ploii, am ieșit (أو Deși ploua). / Am plecat devreme ca să prind trenul.",
        whyAr: "deși أداة ربط جملة فعلية، بينما în ciuda هي حرف الجر المتبوع باسم في المضاف إليه؛ وأداة الغاية هي ca să لا pentru să.",
      },
      quiz: {
        promptAr: "أي أداة تعبر عن 'لكي' (الغاية) متبوعة بصيغة Conjunctiv في الرومانية؟",
        correct: "ca să (أو pentru ca să)",
        distractors: ["deși", "deoarece", "încât"],
        explanationAr: "تستوجب الغاية الأداة ca să (Mă grăbesc ca să ajung la timp).",
      },
    },
    wishesConditionals: {
      summaryAr: "الشرط والندم بالصيغة الشرطية (Condițional-optativ: aș / ai / ar + مصدر للحاضر؛ و aș fi + اسم المفعول للندم الماضي!) والتمني بـ Ce bine ar fi / Măcar.",
      formulas: [
        { labelAr: "بنية الشرط التخيلي", pattern: "Dacă + Condițional, Condițional! (تستخدم الشرطية aș/ai/ar في كِلا شطرَي الجملة! عكس الإنجليزية!)" },
        { labelAr: "الحاضر مقابل ندم الماضي", pattern: "Dacă aș avea timp, aș citi. (الآن) · Dacă aș fi știut, aș fi venit! (ماضٍ)" },
        { labelAr: "التمني المؤثر", pattern: "De-ar veni vara! / Ce bine ar fi să... / Aș vrea să... (لو فقط!)" },
      ],
      examples: [
        { target: "Dacă aș fi avut mai mult timp, aș fi vizitat și muzeul.", phonetic: "/ˈdakə aʃ fi aˈvut/", ar: "لو كان قد توفر لي وقت أكثر، لكنتُ زرتُ المتحف أيضاً (Condițional perfect في الشطرين!)." },
        { target: "În locul tău, aș accepta această ofertă fără ezitare.", phonetic: "/ɨn ˈlokul təw aʃ akˈtʃepta/", ar: "لو كنت مكانك، لقبلت هذا العرض دون تردد." },
        { target: "Aș dori un pahar cu apă plată, vă rog.", phonetic: "/aʃ doˈri/", ar: "أود كوباً من الماء غير الغازي، من فضلكم (شرطية للطلب المهذب)." },
      ],
      wrong: {
        wrong: "Dacă aveam timp mâine, aș merge (خلط غير قياسي بدل Condițional în ambele părți؛ مقبول أحياناً شفوياً بالماضي، والأصوب في الفصحى aș avea).",
        right: "Dacă aș avea timp, aș merge la teatru.",
        whyAr: "تنسجم الرومانية المعيارية بتكرار صيغة Condițional (aș/ai/ar/am/ați/ar + المصدر) في كل من جملة الشرط وجوابه.",
      },
      quiz: {
        promptAr: "كيف تُركب صيغة الماضي الشرطي (للتعبير عن الندم مثل 'لكنتُ ذهبتُ' = 'I would have gone') في الرومانية؟",
        correct: "aș fi + اسم المفعول (aș fi mers)",
        distractors: ["am mers să", "voi fi mers", "aș mergeam"],
        explanationAr: "صيغة Condițional trecut الموحدة هي المساعد (aș/ai/ar/am/ați/ar) + fi + اسم المفعول.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "الاستعمالات الخاصة لصيغة Supin-ul (de citit, de făcut)، والصيغ غير الشخصية بـ se (se poate, se spune)، وظرف التوكيد chiar / tocmai.",
      formulas: [
        { labelAr: "صيغة السوبين (Supin) للأعمال واللوازم!", pattern: "de + اسم المفعول المذكر المفرد: Am mult de lucru / de citit (عندي الكثير لأقرأه) · Ușor de zis, greu de făcut!" },
        { labelAr: "مجهول العموم بـ se", pattern: "Cum se spune în română? · Aici se vorbește românește." },
        { labelAr: "المفاجأة والتخمين بـ Prezumtiv", pattern: "O fi acasă? (هل تراه في البيت؟) · Va fi știind el ceva! (لعله يعلم شيئاً!)" },
      ],
      examples: [
        { target: "Am multe exerciții de rezolvat până mâine.", phonetic: "/de rezolˈvat/", ar: "لدي تمارين كثيرة ينبغي حلها بحلول الغد (صيغة Supin!)." },
        { target: "Această carte este foarte ușor de înțeles.", phonetic: "/uˈʃor de ɨntseˈles/", ar: "هذا الكتاب سهل الفهم جداً." },
        { target: "Unde o fi plecat Andrei la ora asta?", phonetic: "/o fi pleˈkat/", ar: "أين تُرى ذهب أندريه في مثل هذه الساعة؟ (زمن الاحتمال Prezumtiv!)." },
      ],
      wrong: {
        wrong: "Această lecție este ușoară să înțeleagă. / Am mult a face.",
        right: "Această lecție este ușor de înțeles. / Am mult de făcut.",
        whyAr: "بعد الصفات (ușor, greu, imposibil) وللأغراض والواجبات المعلقة (de mâncat, de citit, de făcut) تُفضل الرومانية صيغة Supin.",
      },
      quiz: {
        promptAr: "ما الصيغة الرومانية الموجزة والمألوفة لقول 'صعب الفهم' أو 'سهل القول، صعب الفعل'؟",
        correct: "greu de înțeles · ușor de zis, greu de făcut (صيغة Supin)",
        distractors: ["greu să înțelege", "greu înțelegând", "greu am înțeles"],
        explanationAr: "يبنى Supin من حرف الجر de (أو la/pentru) + اسم المفعول الجامد المذكر المفرد.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "الصرف والاشتقاق الروماني: تحول أداة المصدر الطويل إلى اسم أنثوي (-are/-ere/-ire!) وتصغير التحبب (-uț, -ică, -ior).",
      formulas: [
        { labelAr: "الأسماء المصدرية المؤنثة (-re)", pattern: "a citi (يقرأ) → citirea (القراءة) · a scrie → scrierea · a intra → intrarea (دائماً مؤنثة!)" },
        { labelAr: "سوابق النفي والتكرار", pattern: "ne- (نفي الصفات: imposibil / neclar / necunoscut) · răs-/re- (إعادة: reciti)" },
        { labelAr: "التصغير الودي الغني", pattern: "-uț/-uță (băiețel، căsuță بيت لطيف) · -ior/-ioară · -el/-ică (cafeluță، bănuț)" },
      ],
      examples: [
        { target: "Intrarea și ieșirea din clădire sunt clar semnalizate.", phonetic: "/inˈtrarea ʃi jeˈʃirea/", ar: "الدخول والخروج من المبنى مُعلّمان بوضوح (مصادر طويلة مؤنثة!)." },
        { target: "Bem o cafeluță caldă într-o căsuță liniștită.", phonetic: "/kafeˈlutsa ... kəˈsutsə/", ar: "نحتسي فنجان قهوة لطيفاً دافئاً في كوخ صغير هادئ." },
        { target: "Rezultatul a fost complet neașteptat.", phonetic: "/neaʃtepˈtat/", ar: "كانت النتيجة غير متوقعة تماماً (سابقة النفي ne-)." },
      ],
      wrong: {
        wrong: "un intrare / neposibil",
        right: "o intrare (intrarea) / imposibil (أو neobișnuit)",
        whyAr: "جميع الأسماء المصدرية المنتهية بـ -re مؤنثة دوماً فتأخذ o / -a؛ ولا تلتصق ne- ببعض الكلمات المستعارة ذات in-/im-.",
      },
      quiz: {
        promptAr: "ما الجنس النحوي الثابت لأسماء الأفعال المشتقة بالمصدر الطويل مثل 'citire' (قراءة) و 'întrebare' (سؤال)؟",
        correct: "مؤنث دائماً (o citire, citirea · o întrebare, întrebarea)",
        distractors: ["مذكر دائماً", "محايد دائماً", "جمع فقط"],
        explanationAr: "تشترك كل الأسماء المصدرية المنتهية بـ -re في التأنيث التام في الرومانية.",
      },
    },
    punctuationMechanics: {
      summaryAr: "الضوابط الإملائية والخطية الرومانية الدقيقة: العلامات الخمس الخاصة (ă, â, î, ș, ț)، التمييز الحاسم بين î و â، والواصلة في الضمائر المتصلة.",
      formulas: [
        { labelAr: "قاعدة â مقابل î (الصوت نفسه /ɨ/!)", pattern: "î في أول الكلمة وآخرها (în, începe, a coborî) وبالمشتقات (reîncepe) | â في وسط الكلمة (român, câine, mână, pâine)!" },
        { labelAr: "الواصلة الملزِمة (Cratima -)", pattern: "تُستخدم لضغط مقطعين مع حذف صائت أو وصل ضمير: s-a dus، mi-ai dat، într-un، dintr-o!" },
        { labelAr: "فروق إملائية خطيرة", pattern: "sa (لها: casa sa) vs s-a (سـ + فعل: s-a dus!) · sau (أو) vs s-au (سـ + فعل جمع: s-au dus!) · ia (يأخذ) vs i-a (له+أعطى)" },
      ],
      examples: [
        { target: "El s-a întors acasă cu sora sa și i-a adus pâine.", phonetic: "/sɑ ɨnˈtors ... ˈsora sa/", ar: "عاد إلى البيت مع أخته وأحضر لها خبزاً (لاحظ s-a فعل و sa ملكية، و î أول الكلمة مقابل â وسط pâine!)." },
        { target: "Prietenii s-au dus la munte sau la mare?", phonetic: "/saw dus ... saw/", ar: "هل ذهب الأصدقاء إلى الجبل أم إلى البحر؟ (s-au للضمير+الفعل مقابل sau حرف العطف!)." },
        { target: "Într-o zi senină de vară, am pornit împreună.", phonetic: "/ˈɨntro zi/", ar: "في يوم صيفي صافٍ انطلقنا معاً (în + o ← într-o!)." },
      ],
      wrong: {
        wrong: "El sa dus cu sora s-a în românia (استبدال ş/ţ بالفاصلة، وخطأ sa/s-a، و î/â).",
        right: "El s-a dus cu sora sa în România.",
        whyAr: "تأخذ الضمائر الملتصقة بالفعل واصلة (s-a dus, s-au văzut) بينما حروف العطف والملكية بدونها (sa, sau)؛ و România تأخذ â في الوسط.",
      },
      quiz: {
        promptAr: "ما الفارق الإملائي والنحوي بين 'sau' و 's-au' في الرومانية؟",
        correct: "sau تعني 'أو' (حرف عطف)، بينما s-au تجمع الضمير se مع الفعل المساعد au (الجمع الماضي مثل s-au întâlnit)",
        distractors: ["sau للمذكر و s-au للمؤنث", "s-au تعني 'أو' في الأسئلة", "كلاهما بنفس المعنى تماماً"],
        explanationAr: "من أشهر الألغام الإملائية الرومانية: sa/s-a، sau/s-au، ia/i-a، la/l-a، nea/ne-a!",
      },
    },
  },
  {
    lang: "el",
    nameAr: "اليونانية",
    pronounMatrix: {
      summaryAr: "الضمائر اليونانية القوية مقابل الضعيفة (μου/με, του/τον) وتغيير معناها بتغيّر موقعها (ملكية بعد الاسم vs مفعول غير مباشر قبل الفعل!).",
      formulas: [
        { labelAr: "حيلة الموقع العبقري لـ μου/σου/του!", pattern: "قبل الفعل ← مفعول غير مباشر (Μου είπε = قال لي) | بعد الاسم ← ملكية (το βιβλίο μου = كتابي!)" },
        { labelAr: "ضمائر المفعول المباشر الضعيفة", pattern: "με (ني) · σε (ك) · τον/την/το (ه/ها) · μας · σας · τους/τις/τα (تسبق الفعل المصرف!)" },
        { labelAr: "النبرة الإضافية للرجوع للخلف (Έγκλιση τόνου!)", pattern: "اسم نبره على المقطع الثالث من الآخر ← يكسب نبرة ثانية عند إضافة μου/σου: το όνομά μου!" },
      ],
      examples: [
        { target: "Ο δάσκαλός μου μού έδωσε το βιβλίο.", phonetic: "/o ˈðaskalos mu mu ˈeðose/", ar: "معلمي (دفع النبرة نحو άς و ός!) أعطاني الكتاب (μου الثانية = لي!)." },
        { target: "Τους είδα χθες και τους μίλησα αμέσως.", phonetic: "/tus ˈiða xθes/", ar: "رأيتُهم أمس وتحدثتُ إليهم فوراً (τους تسبق الفعل دوماً!)." },
        { target: "Ο καθένας φροντίζει τον εαυτό του.", phonetic: "/ton eafˈto tu/", ar: "كل واحد يعتني بنفسه (الانعكاس بالاسم εαυτός + ملكية!)." },
      ],
      wrong: {
        wrong: "το μου σπίτι / Εγώ είδα τον χθες.",
        right: "το σπίτι μου / Τον είδα χθες.",
        whyAr: "ضمير الملكية (μου/σου/του) يلي الاسم دوماً، بينما ضمير المفعول الضعيف (με/τον/την) يسبق الفعل المصرف دائماً.",
      },
      quiz: {
        promptAr: "ما الفرق بين 'μου' في 'το σπίτι μου' و في 'Μου μιλάει' باليونانية؟",
        correct: "بعد الاسم تعني الملكية ('بيتي')، وقبل الفعل تعني المفعول غير المباشر ('يتحدث إليّ')",
        distractors: ["بعد الاسم للمذكر وقبل الفعل للمؤنث", "قبل الفعل للماضي وبعد الاسم للمستقبل", "كلاهما بمعنى 'نحن'"],
        explanationAr: "تؤدي الضمائر الضعيفة المضافة (μου, σου, του, της, μας, σας, τους) وظيفتي الملكية بعد الأسماء والـ Genitive/Dative قبل الأفعال.",
      },
    },
    questionMatrix: {
      summaryAr: "علامة الاستفهام اليونانية الفريدة (؛ — الفاصلة المنقوطة هي علامة السؤال!) وأدوات الاستفهام المتصرفة (ποιος/ποια/ποιο و πόσος).",
      formulas: [
        { labelAr: "علامة الاستفهام اليونانية = ( ; )", pattern: "Τι κάνεις; · Πού μένεις; (تُكتب ; وليس ؟!)" },
        { labelAr: "تصريف الاستفهام ποιος (مَن / أيّ)", pattern: "ποιος (مذكر) · ποια (مؤنث) · ποιο (محايد) — وفي المفعول: ποιον / ποια / ποιο، وللملكية: τίνος أو ποιανού;" },
        { labelAr: "الفرق الدقيق: πού vs πως/πώς", pattern: "πού (بنبرة = أين) vs που (بلا نبرة = الذي/حيث) · πώς (بنبرة = كيف) vs πως (بلا نبرة = أن!)" },
      ],
      examples: [
        { target: "Ποιο βιβλίο διαβάζεις τώρα και πώς σου φαίνεται;", phonetic: "/pço viˈvlio ðjaˈvazis/", ar: "أي كتاب تقرأ الآن وكيف يبدو لك؟ (علامة استفهام ; في النهاية!)." },
        { target: "Σε ποιον μίλησες στο τηλέφωνο;", phonetic: "/se pçon ˈmilises/", ar: "إلى مَن تحدثتَ على الهاتف؟" },
        { target: "Δεν θυμάμαι πού άφησα τα κλειδιά, παρόλο που έψαξα.", phonetic: "/pu ˈafisa ... pu/", ar: "لا أتذكر أين تركتُ المفاتيح (πού بنبرة)، مع أنني بحثتُ (που بلا نبرة)." },
      ],
      wrong: {
        wrong: "Που μένεις? (بلا نبرة وبعلامة استفهام إنجليزية) / Ποιος γυναίκα ήρθε;",
        right: "Πού μένεις; / Ποια γυναίκα ήρθε;",
        whyAr: "يلزم وضع علامة (;) للسؤال، والنبرة على πού و πώς لتمييزهما عن أدوات الربط، ومطابقة ποια للمؤنث.",
      },
      quiz: {
        promptAr: "أي رمز يُكتب في نهاية الجملة الاستفهامية في اللغة اليونانية الحديثة؟",
        correct: "الفاصلة المنقوطة الإنجليزية (;)",
        distractors: ["علامة الاستفهام الإنجليزية (?)", "علامة الاستفهام المعكوسة (؟)", "النقطتان الرأسيتان (:)"],
        explanationAr: "من أبرز خصائص الأبجدية والترقيم اليوناني أن الفاصلة المنقوطة (;) تؤدي دور علامة الاستفهام، بينما علامة الوقف الوسطى (آנו τελεία ·) تقوم مقام الفاصلة المنقوطة.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "الدمج الإلزامي لحرف الجر الشامل σε (σε + τον = στον / στην / στο!) ودمج المركبات الظرفية με داخل (μέσα σε, πάνω σε, δίπλα σε, από).",
      formulas: [
        { labelAr: "الدمج الفوري لـ σε مع أداة التعريف", pattern: "σε + τον = στον · σε + την = στη(ν) · σε + το = στο · σε + τους = στους · σε + τις = στις · σε + τα = στα" },
        { labelAr: "العبارات المكانية المركبة", pattern: "δίπλα σε (بجانب) · μπροστά σε / από (أمام) · πίσω από (خلف) · πάνω σε (فوق) · κάτω από (تحت) + Acc!" },
        { labelAr: "الوقت والمدة", pattern: "στις τρεις (في الساعة الثالثة!) · την Δευτέρα (أيام بلا حرف جر!) · σε δύο μέρες (بعد يومين)" },
      ],
      examples: [
        { target: "Πάω στη δουλειά στις οκτώ το πρωί.", phonetic: "/sti ðuˈʎa stis okˈto/", ar: "أذهب إلى العمل في الساعة الثامنة صباحاً (στη و στις!)." },
        { target: "Η γάτα κοιμάται κάτω από το τραπέζι δίπλα στον καναπέ.", phonetic: "/ˈkato aˈpo to traˈpezi/", ar: "تنام القطة تحت الطاولة بجانب الأريكة (لاحظ κάτω από و δίπλα σε!)." },
        { target: "Την Παρασκευή θα ταξιδέψουμε στην Κρήτη.", phonetic: "/tin paraskeˈvi ... stin ˈkriti/", ar: "يوم الجمعة سنسافر إلى جزيرة كريت (أيام الأسبوع تأخذ أداة التعريف بلا σε!)." },
      ],
      wrong: {
        wrong: "Σε την Αθήνα πάω στις Δευτέρα.",
        right: "Πάω στην Αθήνα τη Δευτέρα.",
        whyAr: "σε + την تُدمج دوماً إلى στη(ν)؛ ولا تُسبق أيام الأسبوع بحرف جر في الحدث المعين بل تُستعمل مباشرة بحالة النصب: τη Δευτέρα.",
      },
      quiz: {
        promptAr: "اختر الصياغة اليونانية الصحيحة لعبارة 'في يوم الإثنين الساعة الخامسة':",
        correct: "τη Δευτέρα στις πέντε",
        distractors: ["στη Δευτέρα τη πέντε", "από Δευτέρα σε πέντε", "ο Δευτέρα στις πέντε"],
        explanationAr: "أيام الأسبوع تأخذ أداة المفعول المؤنثة فقط (τη Δευτέρα)، بينما الساعات تأخذ الجمع المؤنث المدمج στις (στις πέντε، إلا 1← στη μία).",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "تطابق الصفات اليونانية في الأجناس والحالات، وخصوصية πολύ (كثيراً جداً — ظرف جامد مقابل πολύς/πολλή/πολύ صفة متصرفة!) وتكوين الظرف بـ -α.",
      formulas: [
        { labelAr: "القاعدة الثمينة: πολύ (ظرف) vs πολύς (صفة)", pattern: "πολύ (جامدة قبل الصفة/الفعل: πολύ καλός، πολύ γρήγορα) vs πολύς/πολλή/πολύ + اسم (πολύς κόσμος ناس كثيرون، πολλή δουλειά!)" },
        { labelAr: "الظرف المشتق من الصفة", pattern: "تطابق جمع المحايد -α هو الظرف القياسي: καλός → καλά · γρήγορος → γρήγορα · ακριβής → ακριβώς" },
        { labelAr: "المقارنة باللاحقة أو بـ πιο", pattern: "καλός → καλύτερος / πιο καλός (كلاهما صحيح!) · μεγάλος → μεγαλύτερος" },
      ],
      examples: [
        { target: "Σήμερα έχει πολύ κόσμο και πολλή ζέστη.", phonetic: "/ˈeçi poˈli ˈkozmo ke poˈli ˈzesti/", ar: "اليوم يوجد زحام كثير وحر شديد (κόσμος مذكر ← πολύς، ζέστη مؤنث ← πολλή؛ وهنا κόσμος بالنصب فيصبح πολύ!)." },
        { target: "Μιλάτε πολύ καθαρά και ωραία ελληνικά!", phonetic: "/poˈli kaθaˈra/", ar: "تتحدثون اليونانية بوضوح شديد وبشكل رائع!" },
        { target: "Αυτή η διαδρομή είναι πιο σύντομη από την άλλη.", phonetic: "/pço ˈsindomi/", ar: "هذا المسار أقصر من الآخر (المقارنة بـ πιο + صفة + από!)." },
      ],
      wrong: {
        wrong: "Έχω πολύς χρόνο (في النصب!) / πολύ ζέστη (لوصف اسم مؤنث بدون double λ: πολλή!).",
        right: "Έχω πολύ χρόνο (نصب المذكر = πολύ بواحد λ، والمؤنث = πολλή بـ λλ!) / Έχει πολλή ζέστη.",
        whyAr: "انتبه: في النصب المؤنث تكتب πολλή (بلامين λλ و η)، أما في النصب المذكر المفرد والمحايد فتكتب πολύ (بلام واحدة و ύ!).",
      },
      quiz: {
        promptAr: "أي خيار يكمل بنية 'الكثير من العمل (η δουλειά — مؤنث!)' في عبارة 'Έχω ___ δουλειά'؟",
        correct: "πολλή (Έχω πολλή δουλειά)",
        distractors: ["πολύ", "πολύς", "πολλοί"],
        explanationAr: "كلمة δουλειά مؤنثة مفردة؛ لذا تُصرف الصفة πολύς كالمؤنث في النصب وتصبح πολλή (بلامين).",
      },
    },
    aspectPastHabits: {
      summaryAr: "الفرق المحوري بين الجذر الاستمراري والجذر اللحظي (Συνεχές vs Συνοπτικό θέμα!) في الماضي والمستقبل والأمر باليونانية.",
      formulas: [
        { labelAr: "الزمن المزدوج باليونانية!", pattern: "كل فعل له جذران: استمراري (تعود/تواصل: έγραφα كنت أكتب، θα γράφω سأكون أكتب باستمرار) vs لحظي منجز (έγραψα كتبتُ، θα γράψω سأكتب مرة واحدة!)" },
        { labelAr: "تحوّل الصوت الساكن في اللحظي (Aorist)!", pattern: "-ζω/-βω/-φω ← -ψα (γράφω → έγραψα) · -κω/-χω/-χνω ← -ξα (ανοίγω → άνοιξα) · -νω/-θω ← -σα" },
        { labelAr: "الأمر المزدوج", pattern: "Ανοίγετε (افتحوا باستمرار/كعادة) vs Ανοίξτε (افتحوا الآن لمرة واحدة!)" },
      ],
      examples: [
        { target: "Κάθε μέρα έγραφα σημειώσεις, αλλά χθες έγραψα ένα βιβλίο.", phonetic: "/ˈeɣrafa ... ˈeɣrapsa/", ar: "كل يوم كنتُ أكتب ملاحظات (متكرر έγραφα)، لكن أمس كتبتُ رسالة/كتاباً منجزاً (لحظي έγραψα!)." },
        { target: "Μπορείς να μου ανοίξεις το παράθυρο μια στιγμή;", phonetic: "/na mu aˈniksis/", ar: "هل يمكنك أن تفتح لي النافذة للحظة (لحظي ανοίξεις)؟" },
        { target: "Από αύριο θα διαβάζω κάθε βράδυ μισή ώρα.", phonetic: "/θa ðjaˈvazo/", ar: "من غدٍ سأقرأ كل مساء نصف ساعة (عادة مستقبلية ← استمراري θα διαβάζω!)." },
      ],
      wrong: {
        wrong: "Θέλω να γράφω ένα μήνυμα τώρα αμέσως (بقصد لمرة واحدة منجزة).",
        right: "Θέλω να γράψω ένα μήνυμα τώρα.",
        whyAr: "عند الرغبة في فعل محدد لمرة واحدة منجزة تفرض اليونانية الجذر اللحظي (να γράψω لا να γράφω).",
      },
      quiz: {
        promptAr: "أي جملة تستخدم الجذر الاستمراري vs اللحظي على نحو صحيح في المستقبل بـ θα؟",
        correct: "Θα πηγαίνω εκεί κάθε εβδομάδα (تعود مستمر) · Θα πάω εκεί αύριο (مرة واحدة)",
        distractors: ["Θα πάω κάθε εβδομάδα · Θα πηγαίνω αύριο", "كلاهما يستخدم πάω فقط", "لا يوجد جذر استمراري بعد θα"],
        explanationAr: "تقسم اليونانية كل زمن مستقبلي وسبجونكتيف وأمر بين الجذر المستمر (πηγαίνω) للتكرار والاستمرار، والجذر اللحظي (πάω) للحدث الواحد المكتمل.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "تصريف الأعداد 1، 3، 4 في اليونانية، وتطابق الأسماء المحايدة الجمع (+ فعل مفرد أحياناً أم جمع؟ في اليونانية الجمع المحايد يأخذ فعل جمع عكس الإغريقية القديمة!).",
      formulas: [
        { labelAr: "تصريف الأعداد في الأجناس الثلاثة!", pattern: "1: ένας / μία / ένα · 3: τρεις (م/مؤ) / τρία (مح) · 4: τέσσερις (م/مؤ) / τέσσερα (مح)!" },
        { labelAr: "حذف الـ ν النهائية في أداة التنكير/التعريف (قاعدة ن - Ευφωνικό ν)!", pattern: "την، τον، δεν، μην، έναν: تبقي ν فقط أمام صائت أو k, p, t, gk, b, d, ts, tz, ps, ks! (وتسقط أمام باقي السواكن مثل τη γυναίκα، δε θέλω!)" },
        { labelAr: "توافق الجمع المحايد", pattern: "Τα παιδιά παίζουν στην αυλή. (في اليونانية الحديثة الجمع المحايد يطابقه الفعل جمعاً: παίζουν!)." },
      ],
      examples: [
        { target: "Έχουμε τέσσερις εβδομάδες και τρία μαθήματα ακόμα.", phonetic: "/ˈteseris evðoˈmaðes ke ˈtria/", ar: "لدينا أربعة أسابيع (مؤنث ← τέσσερις) وثلاثة دروس (محايد ← τρία)." },
        { target: "Τον είδα, αλλά δεν τον ρώτησα τίποτα.", phonetic: "/ton ˈiða ... ðen ton/", ar: "رأيتُه، لكنني لم أسأله شيئاً (بقيت ν في δεν و τον لالتقائها بـ t و r؟ أمام t تبقى ν، وعند r تسقط عادةً في την/δεν في بعض الكتابات!)." },
        { target: "Κάθε μέρα μαθαίνουμε λίγες καινούριες λέξεις.", phonetic: "/ˈliɣes keˈnurjes ˈleksis/", ar: "كل يوم نتعلم كلمات جديدة قليلة (جمع مؤنث -ες مع λίγος)." },
      ],
      wrong: {
        wrong: "Έχω τρεις βιβλία και τέσσερα καρέκλες.",
        right: "Έχω τρία βιβλία (محايد) και τέσσερις καρέκλες (مؤنث).",
        whyAr: "الأعداد 1 و 3 و 4 تتصرف حسب جنس المعدود: τρεις/τέσσερις للمذكر والمؤنث، و τρία/τέσσερα للمحايد.",
      },
      quiz: {
        promptAr: "اختر العدد الصحيح المتفق مع كلمة 'ημέρες' (أيام — جمع مؤنث) وكلمة 'χρόνια' (سنوات — جمع محايد):",
        correct: "τέσσερις ημέρες · τέσσερα χρόνια",
        distractors: ["τέσσερα ημέρες · τέσσερις χρόνια", "τέσσερις ημέρες · τέσσερις χρόνια", "τέσσεροι ημέρες · τέσσερα χρόνια"],
        explanationAr: "ημέρα مؤنث ← τέσσερις، و χρόνος في الجمع يغلب عليه المحايد χρόνια ← τέσσερα.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "جملة الـ Υποτακτική (المصدر البديل بـ να) بعد كل الأفعال، وإلغاء صيغة المصدر القديم كلياً من اليونانية الحديثة!",
      formulas: [
        { labelAr: "لا يوجد مصدر في اليونانية الحديثة!", pattern: "Θέλω να πάω · Μπορώ να μάθω · Πρέπει να φύγουμε (دائماً να + فعل مصرف، حتى عندما يتوحد الفاعل!)" },
        { labelAr: "نفي جملة να دائماً بـ μην (لا δεν!)", pattern: "Πρέπει να μην ξεχάσεις! (بـ μην قبل الفعل، بينما الجمل الخبرية تأخذ δεν!)" },
        { labelAr: "أفعال جرية شائعة", pattern: "εξαρτάται από (يعتمد على) · συμφωνώ με (أتفق مع) · ενδιαφέρομαι για (أهتم بـ)" },
      ],
      examples: [
        { target: "Προσπαθώ να μην κάνω το ίδιο λάθος ξανά.", phonetic: "/na min ˈkano/", ar: "أحاول ألا أرتكب نفس الخطأ مجدداً (النفي بعد να دائماً بـ μην!)." },
        { target: "Όλα εξαρτώνται από την προσπάθειά μας.", phonetic: "/eksarˈdonde aˈpo/", ar: "كل شيء يعتمد على جهدنا." },
        { target: "Μπορείτε να περιμένετε λίγο, παρακαλώ;", phonetic: "/na periˈmenete/", ar: "هل يمكنكم الانتظار قليلاً، من فضلكم؟" },
      ],
      wrong: {
        wrong: "Θέλω να δεν πάω σήμερα. / Πρέπει να φεύγω τώρα (بمعنى لمرة واحدة حالياً).",
        right: "Δεν θέλω να πάω σήμερα (أو Θέλω να μην πάω). / Πρέπει να φύγω τώρα.",
        whyAr: "أداة النفي بعد να (والأمر والشرطية) هي μην حصراً لا δεν؛ وللذهاب الآن لمرة واحدة نستخدم الجذر اللحظي φύγω.",
      },
      quiz: {
        promptAr: "أي أداة نفي يجب استعمالها بعد 'να' أو في الشرطية 'αν' باليونانية (مثل 'لكي لا أزعجك')؟",
        correct: "μη(ν) — مثل για να μην ενοχλήσω",
        distractors: ["δε(ν)", "όχι", "ποτέ δεν"],
        explanationAr: "تنقسم النوافي اليونانية بشكل صارم: δε(ν) للجمل الخبرية، و μη(ν) للسبجونكتيف والأمر والشرط والأسماء/الصفات.",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط الظرفية اليونانية: για να (لكي)، επειδή مقابل γιατί (لأن — فقط لأن/السؤال)، παρόλο που مقابل αν και (رغم أن)، و μόλις (حالما).",
      formulas: [
        { labelAr: "الفرق بين γιατί و επειδή!", pattern: "Γιατί; (لماذا — في السؤال، وفي الجواب المحكي بمعنى لأن) vs επειδή (لأن — سببية رصينة في وسط/أول الجملة!)" },
        { labelAr: "الاستدراك بالجملة والاسم", pattern: "αν και / παρόλο που + جملة | παρά (+ Accusative) + اسم (رغم)" },
        { labelAr: "الزمن الفوري والشرط الممكن", pattern: "μόλις + لحظي (حالما) · όταν + لحظي (عندما في المستقبل!)" },
      ],
      examples: [
        { target: "Παρόλο που είχε κρύο, περπατήσαμε δίπλα στη θάλασσα.", phonetic: "/paˈrolo pu ˈiçe ˈkrio/", ar: "رغم أنه كان هناك برد، تمشينا بجانب البحر." },
        { target: "Μόλις φτάσεις στο σπίτι, στείλε μου ένα μήνυμα.", phonetic: "/ˈmolis ˈftasis/", ar: "حالما تصل إلى البيت، أرسل لي رسالة (لحظي بعد μόλις للمستقبل!)." },
        { target: "Παρά την κούραση, συνέχισε την εργασία του.", phonetic: "/paˈra tin ˈkurasi/", ar: "رغم التعب، واصل عمله." },
      ],
      wrong: {
        wrong: "Παρόλο τη βροχή, ήρθαμε. / Όταν θα φτάσεις...",
        right: "Παρά τη βροχή, ήρθαμε. (أو Παρόλο που έβρεχε) / Όταν φτάσεις...",
        whyAr: "لا يُستعمل زمن المستقبل θα بعد όταν/μόλις/αν عند الإشارة للمستقبل بل يُستبدل بالجذر اللحظي؛ و παρά تسبق الاسم مباشرةً لا παρόλο.",
      },
      quiz: {
        promptAr: "أي صيغة صحيحة لعبارة 'عندما تصل غداً، اتصل بي' في اليونانية (الفعل φτάνω/φτάσω)؟",
        correct: "Όταν φτάσεις αύριο, πάρε με τηλέφωνο.",
        distractors: ["Όταν θα φτάσεις αύριο, πάρε με τηλέφωνο.", "Όταν έφτασες αύριο...", "Όταν να φτάσεις αύριο..."],
        explanationAr: "بعد أدوات الزمن والشرط (όταν, μόλις, πριν, αν) تسقط θα ويُستعمل الجذر اللحظي مباشرة (φτάσεις).",
      },
    },
    wishesConditionals: {
      summaryAr: "الشرطية التخيلية والتمني في اليونانية باستخدام Μακάρι να + ماضٍ استمراري أو ماضٍ تام، و θα + Παρατατικός (كنتُ سأفعل)!",
      formulas: [
        { labelAr: "الشرط غير الواقعي والندم", pattern: "Αν είχα χρόνο, θα πήγαινα (الحاضر/المستقبل: أن + ماضٍ استمراري ← θα + ماضٍ استمراري)" },
        { labelAr: "التمني المؤثر بـ Μακάρι!", pattern: "Μακάρι να ήξερα! (يا ليتني كنت أعرف!) · Μακάρι να μπορούσα! (ويمكن مع حلم ممكن: Μακάρι να έρθει!)" },
        { labelAr: "النصيحة اللطيفة", pattern: "Θα έπρεπε να... (كان ينبغي أن...) · Θα προτιμούσα να..." },
      ],
      examples: [
        { target: "Μακάρι να είχαμε περισσότερο χρόνο για να μιλήσουμε!", phonetic: "/maˈkari na ˈixame/", ar: "ليت كان لدينا وقت أطول لنتحدث!" },
        { target: "Αν ήμουν στη θέση σου, δεν θα ανησυχούσα καθόλου.", phonetic: "/an ˈimun sti ˈθesi su/", ar: "لو كنتُ مكانك، لما قلقتُ أبداً." },
        { target: "Θα έπρεπε να του είχες πει την αλήθεια νωρίτερα.", phonetic: "/θa ˈeprepe na tu ˈiçes pi/", ar: "كان الأجدر بك أن تخبره بالحقيقة أبكر من ذلك." },
      ],
      wrong: {
        wrong: "Αν έχω χρόνο χθες, θα πάω. / Μακάρι να θα έρθει!",
        right: "Αν είχα χρόνο, θα πήγαινα. / Μακάρι να έρθει!",
        whyAr: "ممنوع اجتماع να و θα أبداً في اليونانية؛ وبعد Αν التخيلي نضع ماضياً استمرارياً (Παρατατικός) مع θα + Παρατατικός في الجواب.",
      },
      quiz: {
        promptAr: "أي تركيبة يونانية تُعبّر عن 'لو كنتُ أستطيع (المستحيل أو التخيل الآن)، لسافرتُ'؟",
        correct: "Αν μπορούσα, θα ταξίδευα.",
        distractors: ["Αν μπορώ, θα ταξιδέψω.", "Αν να μπορώ, θα ταξίδεψα.", "Μακάρι θα ταξιδέψω."],
        explanationAr: "الشرط التخيلي يستخدم ماضي الاستمرار (Παρατατικός) في الجملتين مع إضافة θα للجواب.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "نظام الأفعال المبنية للمجهول والمطاوعة (-ομαι / -ιέμαι / -ούμαι) وأسلوب تصريفها في الحاضر والماضي (بـ -θηκα!) وتفريق المفعول المعنوي بـ που.",
      formulas: [
        { labelAr: "الأفعال ذات الصيغة المجهولة -ομαι/-άμαι!", pattern: "كثير من الأفعال المعلومة تأتي بهذه النهايات: κοιμάμαι (أنام) · θυμάμαι (أتذكر) · έρχομαι (آتي) · χρειάζομαι (أحتاج)!" },
        { labelAr: "المبني للمجهول الماضي (-θηκα!)", pattern: "γράφω (يكتب) → γράφομαι (يُكتَب) → γράφτηκα (كُتب) · θυμάμαι → θυμήθηκα (تذكرت)" },
        { labelAr: "ضمائر الوصل البسيطة المعوضة بـ που", pattern: "Ο φίλος που είδα (الصديق الذي رأيتُه) — که كلمة που ثابتة لا تتغير مع أي جنس أو عدد!" },
      ],
      examples: [
        { target: "Χθες θυμήθηκα πού άφησα το διαβατήριο!", phonetic: "/θiˈmiθika pu ˈafisa/", ar: "أمس تذكرتُ أين تركتُ الجواز! (θυμήθηκα في ماضي -θηκα!)." },
        { target: "Η ελληνική γλώσσα μιλιέται από εκατομμύρια ανθρώπους.", phonetic: "/miˈʎete aˈpo/", ar: "تُتحدَّث اللغة اليونانية من قِبل ملايين البشر." },
        { target: "Το κείμενο που διαβάσαμε γράφτηκε πριν από χρόνια.", phonetic: "/ˈɣraftike/", ar: "النص الذي قرأناه كُتبَ قبل سنوات." },
      ],
      wrong: {
        wrong: "Εγώ θυμάζω (بجعل ثيماما قياسي نشط) / Ο άνθρωπος ο οποίος (جيد رسمياً، خطأ قول που مع قلب الجنس ποιος كموصول).",
        right: "Εγώ θυμάμαι / Ο άνθρωπος που μιλάει...",
        whyAr: "الأفعال مثل θυμάμαι و κοιμάμαι و κάθομαι و σκέφτομαι تنتمي للتصريف المتوسط (Παθητική φωνή) رغم معناها اللازم/المتعدي.",
      },
      quiz: {
        promptAr: "ما صيغة الماضي المكتمل للفعل 'κοιμάμαι (ينام)' أو 'θυμάμαι (يتذكر)' في اليونانية؟",
        correct: "κοιμήθηκα · θυμήθηκα (بنهايات -θηκα)",
        distractors: ["κοίμησα · θύμησα", "εκοίμασα · εθύμησα", "θα κοιμηθώ · θα θυμηθώ"],
        explanationAr: "تأخذ الأفعال المنتمية للتصريف المتوسط/المجهول في الماضي اللاحقة المميزة -θηκα.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "النظام الصرفي الخصب لليونانية (أم المصطلحات العالمية!): السوابق α-/αν- (نفي)، συν- (مع)، ανα- (إعادة)، υπερ- (فوق)، والتصغير المحبب بـ -άκι/-ούλα.",
      formulas: [
        { labelAr: "التصغير التوددي المحايد بـ -άκι!", pattern: "καφές → καφεδάκι (قهوة صغيرة) · σπίτι → σπιτάκι · νερό → νεράκι (كلها محايدة + το!)" },
        { labelAr: "سوابق يونانية عالمية الأصل", pattern: "α-/αν- (συνέχεια→ασυνέχεια، ευθύνη→ανευθυνότητα) · ξανα- (إعادة يومية: ξαναλέω أعيد القول!)" },
        { labelAr: "أسماء المجردات والصفات", pattern: "-ότητα (ποιότητα، ταχύτητα) · -ισμός (ρεαλισμός) · -ικός (ελληνικός، πρακτικός)" },
      ],
      examples: [
        { target: "Μου δίνεις ένα ποτηράκι νερό και ένα καφεδάκι;", phonetic: "/ena potiˈraki neˈro/", ar: "هل تعطيني كويساً صغيراً من الماء وفنجان قهوة صغيراً؟ (كل -άκι يصير محايداً!)." },
        { target: "Συγγνώμη, μπορείς να το ξαναπείς πιο αργά;", phonetic: "/ksanaˈpis/", ar: "آسف، هل يمكنك إعادة قوله أبطأ؟ (البادئة الدارجة ξανα- للتكرار!)." },
        { target: "Η συνεργασία και η υπευθυνότητα φέρνουν αποτελέσματα.", phonetic: "/sinerɣaˈsia/", ar: "التعاون وتحمل المسؤولية يأتيان بالنتائج." },
      ],
      wrong: {
        wrong: "ο σπιτάκης (بجنس الأصل) / ξανά λέω (مفصولة بلا دمج مع الفعل)",
        right: "το σπιτάκι / ξαναλέω (كلمة واحدة)",
        whyAr: "جميع الأسماء المصغرة باللاحقة -άκι تتحول حتماً للجنس المحايد (το)؛ وتندمج سابقة التكرار ξανα- بالفعل لتصبح كلمة واحدة.",
      },
      quiz: {
        promptAr: "ما السابقة الدارجة في اليونانية الحديثة التي تلتحق بالفعل للدلالة على تكراره مجدداً (= again / re-)؟",
        correct: "ξανα- (مثل ξανακάνω, ξαναβλέπω, ξαναδιαβάζω)",
        distractors: ["αν- / α-", "παρα-", "ξε- (للفك والعكس)"],
        explanationAr: "السابقة ξανα- تفيد التكرار (do again)، بينما تفيد ξε- إبطال الفعل أو إخراجه (مثل ξεχνάω, ξεκλειδώνω).",
      },
    },
    punctuationMechanics: {
      summaryAr: "الأساس الصوتي والإملائي لليونانية: قاعدة النبرة الواحدة الوحيدة (Μονοτονικό: لا توجد كلمة من مقطعين فأكثر بلا نبرة على أحد المقاطع الثلاثة الأخيرة!) وثلاثية صوائت /i/ (η, ι, υ, ει, οι).",
      formulas: [
        { labelAr: "قانون الموضع الثلاثي للنبرة (Τόνος)", pattern: "النبرة لا تتعدى المقطع الثالث من آخر الكلمة (مثل ά-νθρω-πος)؛ إذا أُلحقت نهاية جعلت الكلمة أطول، نزلَت النبرة درجةً: του αν-θρώ-που!" },
        { labelAr: "كلمات أحادية المقطع بلا نبرة إلا الاستثناءات!", pattern: "بشكل عام: أحادية المقطع بلا نبرة (το, και, με, ναι)، ما عدا: πού (أين)، πώς (كيف)، ή (أو)!" },
        { labelAr: "تمييز ν النهائية في الـ ι مقابل εي مقابل η", pattern: "المؤنث -η (γυναίκα/ζωή) · الفعل أنا -ω · أنت -εις · هو -ει · نحن -ουμε · الأمر -ε!" },
      ],
      examples: [
        { target: "Ο άνθρωπος μιλάει με τους ανθρώπους κάθε ημέρα.", phonetic: "/o ˈanθropos ... tus anˈθropus/", ar: "يتحدث الإنسان مع الناس كل يوم (نزول النبرة من ά إلى ώ في الجمع الإعرابي!)." },
        { target: "Θέλεις τσάι ή καφέ; — Και τα δύο είναι ωραία.", phonetic: "/ˈθelis tsai ˈi kaˈfe/", ar: "هل تريد شاياً أم قهوة؟ (أداة أو «ή» تأخذ نبرة حتمية لتمييزها عن أداة المؤنث «η»!)." },
        { target: "Η θάλασσα και η ζωή εδώ είναι ήρεμες.", phonetic: "/i ˈθalasa ke i zoˈi/", ar: "البحر والحياة هنا هادئان (لاحظ وضع النبرة على الـ ή و ι والتزام القاعدة!)." },
      ],
      wrong: {
        wrong: "ο ανθρωπός / η καφε η τσάι (بإهمال نبرة ή و نبرة الكلمة متعددة المقاطع)",
        right: "ο άνθρωπος / καφέ ή τσάι",
        whyAr: "تحدد النبرة موضع التشديد الإلزامي ومعنى الكلمة؛ والالتقاء بدون نبرة بين η (الـ المؤنثة) و ή (أو) يسبب لبساً فورياً.",
      },
      quiz: {
        promptAr: "أي كلمة أحادية المقطع يجب وضع نبرة فوقها وجوباً في الإملاء اليوناني الحديث لتمييزها؟",
        correct: "ή (بمعنى أو)، و πού (أين)، و πώς (كيف)",
        distractors: ["το (أداة المحايد)", "και (و)", "με (مع / بي)"],
        explanationAr: "أغلب الكلمات أحادية المقطع بلا نبرة في النظام المونوتونيك، باستثناء أو (ή) وأدوات السؤال πού و πώς.",
      },
    },
  },
  {
    lang: "sq",
    nameAr: "الألبانية",
    pronounMatrix: {
      summaryAr: "الضمائر الألبانية في الحالات الخمس (خصوصاً دمج ضمير المفعولين في الحالات: ma/ta/ia/na e!) وأدوات الارتباط المضافية (i/e/të/së) مع الملكية.",
      formulas: [
        { labelAr: "ضمائر الفاعل والمفعول والمقصود", pattern: "unë (أنا) / mua (مفعول) / më (متصل) · ti / ty / të · ai-ajo / atë / i-e" },
        { labelAr: "إدغام الضمائر المتصلة (فريد جداً!)", pattern: "më + e → ma (أعطني إياه: Ma jep!) · të + e → ta · i + e → ia (له إياه) · na + e → na e!" },
        { labelAr: "ضمائر الملكية بأداة التخصيص", pattern: "im / ime (خاصتي: vëllai im، motra ime) · yt / jote · i tij / e tij · i saj / e saj" },
      ],
      examples: [
        { target: "Ma jep librin, të lutem; do ta lexoj sot.", phonetic: "/ma jɛp ˈlibɾin/", ar: "أعطني الكتاب من فضلك (më+e=ma)؛ سأقرؤه اليوم (të+e=ta أو më+e ← do ta = مستقبل!)." },
        { target: "Motra ime banon në Tiranë, kurse vëllai im në Shkodër.", phonetic: "/ˈmɔtɾa ˈimɛ/", ar: "أختي تسكن في تيرانا، بينما أخي في شكودرا (تأنيث وتذكير im/ime!)." },
        { target: "Ia tregova të vërtetën dje.", phonetic: "/ja tɾɛˈɡɔva/", ar: "أخبرته/أخبرتها بالحقيقة أمس (i + e = ia!)." },
      ],
      wrong: {
        wrong: "Më e jep librin! / Vëllai ime është doktor.",
        right: "Ma jep librin! / Vëllai im është doktor.",
        whyAr: "يلتزم المتصلان بالاندماج الصوتي (më+e ← ma، i+e ← ia)، ويتبع ضمير الملكية جنس المملوك (vëlla مذكر ← im).",
      },
      quiz: {
        promptAr: "ما ناتج دمج الضميرين المتصلين 'i' (له/لها) + 'e' (ه/ها مفعول به) قبل الفعل الألباني؟",
        correct: "ia (مثل: Ia dhashë = أعطيته إياه)",
        distractors: ["ie", "ma", "ta"],
        explanationAr: "في الألبانية تندمج ضمائر الداتيف والأكوزاتيف قبل الفعل: më+e=ma, të+e=ta, i+e=ia.",
      },
    },
    questionMatrix: {
      summaryAr: "صياغة الأسئلة في الألبانية باستخدام الجسيم «A» (هل)، وأدوات الاستفهام المتنوعة، والتمييز بين Kush و Cili و Çfarë و Sa.",
      formulas: [
        { labelAr: "سؤال نعم/لا بالأداة الاختيارية A", pattern: "A flet shqip? · A mund të më ndihmosh? (أداة استفهامية صافية في الأول!)" },
        { labelAr: "التصريف والإفراد للاستفهام", pattern: "Kush (مَن — فاعل) / Kë (مَن — مفعول) / Kujt (لمن) · Çfarë (ماذا/أي نوع) · Cili/Cila (أيّ من)" },
        { labelAr: "سؤال التذييل السائد", pattern: "..., apo jo? (أو لا؟ = أليس كذلك؟)" },
      ],
      examples: [
        { target: "A do të pish një kafe me ne, apo jo?", phonetic: "/a dɔ tə piʃ/", ar: "هل ستشرب قهوة معنا، أم لا؟" },
        { target: "Kë takove në stacion dhe kujt ia dhe biletën?", phonetic: "/kə taˈkɔvɛ ... kujt/", ar: "مَن قابلتَ في المحطة ولمن أعطيتَ التذكرة؟" },
        { target: "Cila rrugë të çon në qendër?", phonetic: "/ˈtsila ˈruɡə/", ar: "أي طريق يؤدّي إلى المركز؟ (rrugë مؤنث ← cila)." },
      ],
      wrong: {
        wrong: "A ku po shkon? / Kush pe sheh?",
        right: "Ku po shkon? / Kë po sheh?",
        whyAr: "لا تجتمع أداة هل (A) مع أداة استفهام أخرى مثل ku أو kur؛ والمفعول العاقل من kush هو kë لا kush.",
      },
      quiz: {
        promptAr: "ما الصيغة السليمة للسؤال 'مَن رأيتَ؟' (المفعول به العاقل من Kush)؟",
        correct: "Kë pe?",
        distractors: ["Kush pe?", "Cila pe?", "Çfarë pe?"],
        explanationAr: "تتصرف أداة الاستفهام kush في الحالات: kush (فاعل)، kë (مفعول مباشر)، kujt (داتيف/مضاف إليه).",
      },
    },
    prepositionsMatrix: {
      summaryAr: "القاعدة الألبانية الرائعة لتغيّر حالة الاسم بعد حروف الجر (نصب مع në/me/për، رفع/تعيين مع nga/te/tek، ومضاف إليه مع afër/para/prapa!).",
      formulas: [
        { labelAr: "مفتاح حروف الجر والحالات الثلاث!", pattern: "1) nga / te / tek + Nominative (تعيين!): nga shkolla، te mjeku | 2) në / me / për / pa + Accusative (نكرة أو تعيين!): në shkollë، me trenin | 3) afër / para / prapa / rreth + Ablative/Genitive: para shkollës!" },
        { labelAr: "التمييز الدقيق: tek vs te", pattern: "tek أمام صائت (tek unë، tek axha) · te أمام ساكن (te mjeku، te stacioni)" },
        { labelAr: "الأوقات", pattern: "në orën tre (في الساعة الثالثة) · të hënën (يوم الإثنين بحالة النصب المؤكدة!)" },
      ],
      examples: [
        { target: "Po vij nga biblioteka dhe po shkoj te shoku im.", phonetic: "/ŋɡa biblioˈteka ... te ˈʃɔku/", ar: "أنا قادم من المكتبة (الاسم المعرف بالـ -a ← nga!) وأذهب عند صديقي (te shoku!)." },
        { target: "Farmacia ndodhet përballë spitalit dhe afër parkut.", phonetic: "/pəɾˈbalːə spiˈtalit/", ar: "تقع الصيدلية مقابل المستشفى وبالقرب من الحديقة (-it / -ut!)." },
        { target: "Takohemi të premten në orën gjashtë.", phonetic: "/tə ˈpɾɛmtɛn/", ar: "نلتقي يوم الجمعة في الساعة السادسة." },
      ],
      wrong: {
        wrong: "Vij nga shkollë. / Shkoj në spitali.",
        right: "Vij nga shkolla. / Shkoj në spital.",
        whyAr: "بعد nga و te تأخذ الأسماء شكلها المعرّف (shkolla, spitali)، أما بعد në فأغلب الأماكن المجردة تأخذ الشكل غير المعرف (në spital, në punë).",
      },
      quiz: {
        promptAr: "أي حالة للاسم تتبع حروف الجر مثل 'afër (قرب)' و 'para (أمام)' و 'përballë (مقابل)' في الألبانية؟",
        correct: "المجرور المعرّف (-it / -ut / -s / -ës)، مثل: afër parkut، para shkollës",
        distractors: ["النكرة المجردة", "الرفع بلا لاحقة", "تأخذ të دائماً في النهاية"],
        explanationAr: "الظروف المكانية المستخدمة كحروف جر (para, prapa, afër, larg, brenda, jashtë) تستوجب حالة الإضافة/المجرور المعرف.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الظاهرة الألبانية الأشهر في الصفات: الصفات المقترنة بالجسيم الترابطي المسبق (i/e/të/së) مقابل الصفات المباشرة بلا جسيم!",
      formulas: [
        { labelAr: "جدول جسيم الصفة (Nyja e përparme)", pattern: "i (مذكر مفرد معرف/نكرة: një libër i mirë) · e (مؤنث مفرد وجمع: një vajzë e mirë / libra të mirë؟ انتبه: جمع المذكر المعرف والرفع يأخذ të!)" },
        { labelAr: "التبدل بين i/e و të عند التعريف و الحالات!", pattern: "libri i ri (مذكر معرفة رفع) vs librin e ri (مذكر معرفة نصب: تحول إلى e!) vs në një shtëpi të re (نكرة نصب أو جمع: të!)" },
        { labelAr: "الصفات غير المسبوقة بجسيم", pattern: "shqiptar (ألباني) · trim (شجاع) · punëtor · besnik — تتبع الاسم دون i/e!" },
      ],
      examples: [
        { target: "Ky është një libër i ri dhe shumë interesant.", phonetic: "/ɲə ˈlibəɾ i ˈɾi/", ar: "هذا كتاب جديد وشيق جداً (i ri بجسيم، بينما interesant بلا جسيم!)." },
        { target: "E lexova librin e ri në një dhomë të qetë.", phonetic: "/ˈlibɾin e ˈɾi ... ˈðɔmə tə ˈtɕɛtə/", ar: "قرأتُ الكتاب الجديد (e ri) في غرفة هادئة (të qetë للنصب النكرة!)." },
        { target: "Këto janë shtëpi të bukura dhe të pastra.", phonetic: "/ʃtəˈpi tə ˈbukura/", ar: "هذه بيوت جميلة ونظيفة (جمع ← të + نهاية -a)." },
      ],
      wrong: {
        wrong: "një libër e ri / E pashë djalin i mirë.",
        right: "një libër i ri / E pashë djalin e mirë.",
        whyAr: "يتبدل الجسيم أمام الصفة حسب جنس الاسم وحالته وتعريفه: دjalin معرف منصوب فيحول i إلى e (djalin e mirë).",
      },
      quiz: {
        promptAr: "اختر الجسيم الصحيح أمام الصفة 'madh/madhe (كبير)' في: 'لديّ بيتٌ كبيرٌ (Kam një shtëpi ___ madhe — مؤنث مفعول نكرة)'؟",
        correct: "të (Kam një shtëpi të madhe)",
        distractors: ["i", "e", "së"],
        explanationAr: "عندما يكون الاسم المؤنث النكرة في حالة المفعول به (نصب: një shtëpi) يأخذ الجسيم المرافق للصفة صيغة të.",
      },
    },
    aspectPastHabits: {
      summaryAr: "الفرق بين الماضي البسيط المنجز (E kryera e thjeshtë) والماضي الناقص المتكرر (E pakryera) والأداة الفورية «po» للاستمرار الآني!",
      formulas: [
        { labelAr: "الجسيم الحاضر المستمر (po!)", pattern: "Po punoj! (أعمل الآن في هذه اللحظة) vs Punoj (أعمل عادةً بشكل عام) · Po lexoja (كنت أقرأ ساعتها!)" },
        { labelAr: "المستقبل السريع للأحداث", pattern: "do të + Lidhorja (المضارع الالتزامي: Do të shkoj = سأذهب) · نفي: nuk do të shkoj" },
        { labelAr: "العادة والتمييز بالماضي", pattern: "E pakryera: lexoja, lexoje, lexonte (كنا/كنتُ أقرأ باستمرار) vs Aorist: lexova (قرأتُ مرة!)" },
      ],
      examples: [
        { target: "Tani po mësoj shqip; zakonisht mësoj çdo mbrëmje.", phonetic: "/pɔ məˈsɔj ʃtɕip/", ar: "الآن أتعلم الألبانية (po الآنية)؛ عادةً أدرس كل مساء (بلا po!)." },
        { target: "Kur isha i vogël, luaja shpesh në oborr.", phonetic: "/ˈluaja ʃpɛʃ/", ar: "عندما كنتُ صغيراً، كنتُ ألعب كثيراً في الفناء (Imperfect -ja)." },
        { target: "Dje mbarova punën herët dhe shkova në shtëpi.", phonetic: "/mbaˈɾɔva/", ar: "أمس أنهيتُ العمل باكراً وذهبتُ للبيت (ماضٍ بسيط مكتمل!)." },
      ],
      wrong: {
        wrong: "Çdo ditë po pi kafe në mëngjes. (الجمع بين عادة دائمة وجسيم اللحظة الآن po!)",
        right: "Çdo ditë pi kafe në mëngjes. / Tani po pi kafe.",
        whyAr: "الأداة po قبل الفعل تصف الحدث الجارِي في هذه الثانية، ولا تُستعمل مع العادات المنتظمة (çdo ditë / zakonisht).",
      },
      quiz: {
        promptAr: "ماذا تضيف الأداة 'po' قبل الفعل المضارع الألباني (مثل: Po ha bukë / Po bie shi)؟",
        correct: "تحدّد الاستمرارية الحاضرة الآنية (يحدث الآن في هذه اللحظة)",
        distractors: ["تحوله لصيغة المستقبل", "تنفي الفعل تماماً", "تحوله لصيغة الأمر"],
        explanationAr: "po + مضارع تشكل ما يعادل Present Continuous في الإنجليزية، و po + ماضٍ ناقص تشكل Past Continuous.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "تصريف الأعداد في الألبانية، والفرق الحاسم بين disa / pak / shumë و asnjë (فعل مفرد ونفي مزدوج!), والجمع بـ -a/-e/-ë.",
      formulas: [
        { labelAr: "كلمات الكمية الثابتة والاسم جمعاً", pattern: "shumë libra (كتب كثيرة) · pak kohë (وقت قليل) · disa miq (بعض الأصدقاء — جمع)" },
        { labelAr: "القاعدة الصارمة مع asnjë (ولا واحد)", pattern: "Nuk kam asnjë problem (بلا علامة جمع! + نفي nuk/s' وجوباً!)" },
        { labelAr: "حالة التعريف للجمع", pattern: "مع إضافة -t/-të آخر الجمع النكرة: djem → djemtë · vajza → vajzat · libra → librat" },
      ],
      examples: [
        { target: "Sot nuk kam asnjë pyetje, por kam shumë ide.", phonetic: "/nuk kam asˈɲə ˈpyɛtjɛ/", ar: "اليوم ليس لدي أي سؤال (مفرد + نفي nuk)، لكن لدي أفكار كثيرة." },
        { target: "Disa studentë po presin para fakultetit.", phonetic: "/ˈdisa stuˈdɛntə/", ar: "بعض الطلاب ينتظرون أمام الكلية." },
        { target: "Nxënësit e shkollës i lexuan të gjitha librat.", phonetic: "/tə ˈdʒiθa ˈlibɾat/", ar: "قرأ تلاميذ المدرسة جميع الكتب (të gjitha + المعرفة librat!)." },
      ],
      wrong: {
        wrong: "Kam asnjë kohë. / Të gjithë libra janë mirë.",
        right: "Nuk kam asnjë kohë (أو Nuk kam kohë fare). / Të gjithë librat janë të mirë.",
        whyAr: "تستوجب asnjë و askush و asgjë وجود أداة النفي (nuk / s') أمام الفعل؛ و të gjithë تتبعها الكلمة معرفةً (-t).",
      },
      quiz: {
        promptAr: "اختر الجملة السليمة مع ضمير النفي 'askush (لا أحد)' في الألبانية:",
        correct: "Askush nuk erdhi sot.",
        distractors: ["Askush erdhi sot.", "Askush jo erdhi sot.", "Askush do të erdhi."],
        explanationAr: "تعتمد الألبانية النفي المزدوج (Double Negative): وجود askush أو asgjë أو asnjë يتطلب أداة النفي nuk أو s' قبل الفعل.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "بنية Lidhorja (صيغة الربط بـ të) التي تغني عن المصدر، وحتمية تغيّر المخاطب والغائب المفردين فيها (ti të shkosh, ai të shkojë!).",
      formulas: [
        { labelAr: "نهايات المضارع الربطي (Lidhorja: të + فعل)", pattern: "مخاطب مفرد: -sh (ti të flasësh، të punosh، të shkosh) | غائب مفرد: -jë/-ë (ai të punojë، të shkojë، të vijë)!" },
        { labelAr: "النفي داخل Lidhorja بـ mos (لا nuk!)", pattern: "Dua të mos vonohem (أريد ألا أتأخر — النفي بـ mos دائماً بعد të!)" },
        { labelAr: "التعويض الصارم للمصدر", pattern: "أو صيغة الغير (Për të + اسم مفعول: Për të mësuar = للتعلم) كبديل قياسي في الفصحى!" },
      ],
      examples: [
        { target: "Dua që ti të vish herët dhe të mos harrosh biletën.", phonetic: "/ti tə viʃ ... tə mɔs haˈrɔʃ/", ar: "أريد أن تأتي باكراً وألا تنسى التذكرة (vish + mos harrosh بلاحقة -sh!)." },
        { target: "Duhet të studiojmë shumë për të arritur sukses.", phonetic: "/pəɾ tə aˈritur/", ar: "يجب أن ندرس كثيراً لكي نحقق النجاح (صيغة Për të + اسم مفعول!)." },
        { target: "Ai shpreson të gjejë një punë të mirë.", phonetic: "/tə ˈdʒɛjɛ/", ar: "يأمل أن يجد عملاً جيداً (غائب مفرد ← gjejë)." },
      ],
      wrong: {
        wrong: "Ti duhet të vjen. / Dua të nuk shkoj.",
        right: "Ti duhet të vish. / Nuk dua të shkoj (أو Dua të mos shkoj).",
        whyAr: "مع ti بعد të يتغير جذر/نهاية الفعل للربطي (-sh: vish/bësh/shkosh)؛ والنفي داخل të هو mos دوماً لا nuk.",
      },
      quiz: {
        promptAr: "أي أداة نفي يجب استخدامها بعد të (مثل 'طلب مني ألا أذهب') أو في الأمر؟",
        correct: "mos (Më kërkoi të mos shkoj · Mos harro!)",
        distractors: ["nuk", "s'", "jo"],
        explanationAr: "تستعمل الألبانية nuk و s' للجمل الخبرية، بينما mos للأمر والسبجونكتيف (të mos).",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط الظرفية في الألبانية للسبب والنتيجة والاستدراك والغاية (sepse مقابل meqenëse، megjithëse مقابل pavarësisht se، që të).",
      formulas: [
        { labelAr: "الغاية", pattern: "që të / me qëllim që të + Lidhorja (لكي — مع الفعل) · për të + اسم المفعول" },
        { labelAr: "الاستدراك بالجملة والاسم", pattern: "megjithëse / ndonëse + جملة (رغم أن) · pavarësisht nga / me gjithë + اسم (رغم)" },
        { labelAr: "السبب والنتيجة", pattern: "sepse / se (لأن — وسط الجملة غالباً) · meqenëse (بما أن — أولاً) · aq... saqë (لدرجة أن)" },
      ],
      examples: [
        { target: "Megjithëse binte shi, ne dolëm për shëtitje.", phonetic: "/mɛdʒiθəˈsɛ ˈbintɛ ʃi/", ar: "رغم أنه كان ينزل مطر، خرجنا للتنزه." },
        { target: "Foli aq shpejt saqë nuk e kuptova fare.", phonetic: "/atɕ ʃpɛjt ˈsatɕə/", ar: "تحدث بسرعة شديدة لدرجة أنني لم أفهمه إطلاقاً." },
        { target: "Po punoj fort që të përfundoj projektin me kohë.", phonetic: "/tɕə tə pəɾfunˈdɔj/", ar: "أعمل بجد لكي أنهي المشروع في الوقت المناسب." },
      ],
      wrong: {
        wrong: "Sepse unë isha i lodhur, shkova në shtëpi (ركيكة بوضع sepse في البداية دون ضرورة؛ الأفضل meqenëse).",
        right: "Meqenëse isha i lodhur, shkova në shtëpi. / Shkova në shtëpi sepse isha i lodhur.",
        whyAr: "في الفصحى الألبانية تُفتتح الجملة السببية بـ Meqenëse أو Ngaqë أو Për shkak se، بينما تقع sepse في الشطر الثاني.",
      },
      quiz: {
        promptAr: "أي رابط استدراكي يعادل 'على الرغم من أن (Although)' متبوعاً بجملة كاملة؟",
        correct: "megjithëse (أو ndonëse)",
        distractors: ["sepse", "saqë", "meqenëse"],
        explanationAr: "megjithëse و ndonëse و sado që هي الأدوات الرئيسية للاستدراك في الألبانية.",
      },
    },
    wishesConditionals: {
      summaryAr: "الشرطية التخيلية والتمني في الألبانية باستخدام Sikur të + ماضٍ ناقص (أو ماضٍ تام!) وصيغة الدعاء والامتنان (Uroj të / Paç / Rrofsh!).",
      formulas: [
        { labelAr: "الشرط غير الواقعي", pattern: "Sikur të kisha kohë, do të vija! / Po të kisha ditur, do të kisha ardhur (أو Nëse do të...)" },
        { labelAr: "التمني في المستقبل والأمنية الدارجة", pattern: "Uroj të... (أتمنى أن) · Ah, sikur të + ماضٍ ناقص! (آه لو...)" },
        { labelAr: "صيغة الدعاء والتمني الخالصة (Dëshirore!)", pattern: "صيغة نحوية مستقلة في الألبانية! -fsh / -ç: Rrofsh! (عشتَ) · Paç fat! (لتحظَ بالحظ!) · Gëzofsh!" },
      ],
      examples: [
        { target: "Sikur të dija më shumë gjuhë të huaja!", phonetic: "/siˈkuɾ tə ˈdija/", ar: "يا ليتني كنتُ أعرف المزيد من اللغات الأجنبية!" },
        { target: "Po të më kishe telefonuar, do të kisha pritur.", phonetic: "/pɔ tə mə ˈkiʃɛ/", ar: "لو كنتَ اتصلتَ بي، لكنتُ انتظرتُ (جملة شرط بالماضي التام!)." },
        { target: "Paç shëndet e suksese në punën tënde të re!", phonetic: "/patʃ ʃənˈdɛt/", ar: "أتمنى لك الصحة والنجاح في عملك الجديد (صيغة Dëshirore الفريدة: paç من kam!)." },
      ],
      wrong: {
        wrong: "Sikur unë kam para tani, do blej... (الحاضر بعد sikur للخيال خطأ)",
        right: "Sikur të kisha para tani, do të blija...",
        whyAr: "أداة التخيّل والتمني sikur تستدعي دوماً صيغة të + الماضي الناقص (أو الماضي التام للندم الماضي).",
      },
      quiz: {
        promptAr: "ما الاسم النحوي للصيغة الألبانية الفريدة المستعملة للدعاء والتهنئة مثل 'Rrofsh!' و 'Paç fat!'؟",
        correct: "Mënyra dëshirore (الصيغة التمنّية/الدعائية)",
        distractors: ["Mënyra habitore (التعجبية)", "E pakryera", "Pjesorja"],
        explanationAr: "تمتلك الألبانية صيغتين فريدتين في أوروبا: الدعاء والتمني (Dëshirore: -fsha/-fsh) والتعجب الدهشي (Habitore: -kam!).",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "الظاهرة الألبانية الفائقة: الصيغة التعجبية (Habitore: paskam, qenka, dashka!) للدهشة مما تراه أو تسمعه للتو، وصيغة المبني للمجهول (Pësoja: -hem/-hesh).",
      formulas: [
        { labelAr: "صيغة التعجب والدهشة (Mënyra habitore!)", pattern: "اسم المفعول المقصوص + kam/ke/ka: paskam (يا له من مفاجأة أن لديّ!) · qenka (اتضح أنه!)" },
        { labelAr: "تشكيل المجهول والانعكاس", pattern: "لافتات ونتائج: Hapet (يُفتَح) · Mbyllet (يُغلَق) · Bëhet (يُعمَل/يصبح) · Pastë: u hap (فُتح بالـ u!)" },
        { labelAr: "تكرار ضمير الوصل مع که/që", pattern: "Njeriu që takova (بسيط) vs Libri të cilin e lexova (تکرار e عند المفعول المعين!)." },
      ],
      examples: [
        { target: "Sa bukur qenka këtu! Ti fliske shqip shumë mirë!", phonetic: "/sa ˈbukur ˈtɕɛŋka/", ar: "ما أجمل المكان هنا (كم اتضح أنه جميل!) وأنت تتحدث الألبانية بشكل رائع (صيغة الدهشة!)." },
        { target: "Dyert e muzeut hapen në orën nëntë dhe mbyllen në gjashtë.", phonetic: "/ˈhapɛn ... ˈmbylːɛn/", ar: "تُفتح أبواب المتحف في التاسعة وتُغلق في السادسة." },
        { target: "Kjo ndërtesë u ndërtua njëqind vjet më parë.", phonetic: "/u ndərˈtua/", ar: "بُنيَ هذا المبنى قبل مئة عام (ماضي المجهول بـ u!)." },
      ],
      wrong: {
        wrong: "Ndërtesa ndërtoi në 1920. / Ti je shumë i shpejtë (مقبول عادي لكن يفقد الدهشة المفاجئة لـ Ti qenke!).",
        right: "Ndërtesa u ndërtua në 1920. / Ua, sa i shpejtë qenke!",
        whyAr: "بناء الفعل الماضي المجهول والمطاوع في الألبانية يتطلب الأداة u قبل الفعل الماضي (u hap, u bë, u takua).",
      },
      quiz: {
        promptAr: "ماذا تعني العبارة الألبانية الشهيرة 'Uau, sa ftohtë qenka jashtë!'؟",
        correct: "واو، كم يبدو الجو بارداً بالخارج (تفاجؤ واكتشاف فوري في صيغة Habitore)!",
        distractors: ["كم سيكون الجو بارداً في العام القادم", "أمر بالخروج للخارج", "نفي أن الجو بارد"],
        explanationAr: "تستعمل الألبانية صيغة Habitore (مثل qenka / binte / paskam) للتعبير العفوي عن دهشة الاكتشاف اللحظي.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "الاشتقاق الألباني: اللواحق التجريدية المؤنثة (-si, -ësi, -im)، واللواحق الدالة على المهن والأماكن، والبادئات موحدة السلب pa-/mos-/jo-.",
      formulas: [
        { labelAr: "التفريق بين السوابق السالبة: pa- vs mos- vs jo-", pattern: "pa- (بدون: papunë عاطل، i palëvizshëm) · mos- (منع/عدم فعل: mosmarrëveshje سوء تفاهم!) · jo- (غير: joprofesional)" },
        { labelAr: "التحويل إلى اسم مجرد/عمل", pattern: "-im (محايد/مذكر: mësim درس، vendim قرار ← جمعها vendime!) · -si / -ri (liri حرية، bukuri جمال ← مؤنثة!)" },
        { labelAr: "الصفات القابلة", pattern: "i / e + ... -shëm / -shme (i lexueshëm مقروء، i arsyeshëm معقول، i mundshëm ممكن)" },
      ],
      examples: [
        { target: "Ky vendim është plotësisht i arsyeshëm dhe i zbatueshëm.", phonetic: "/i aɾˈsyɛʃəm/", ar: "هذا القرار معقول وقابل للتنفيذ تماماً." },
        { target: "Mosmarrëveshja u zgjidh me qetësi dhe mirësjellje.", phonetic: "/mɔsmaˈrəvɛʃja/", ar: "تم حل سوء التفاهم بهدوء وحسن أدب." },
        { target: "Liria dhe dituria janë pasuri të çmuara.", phonetic: "/liˈria dɛ dituˈria/", ar: "الحرية والمعرفة ثروتان غاليتان." },
      ],
      wrong: {
        wrong: "un-profesional / i mundurshëm (لكلمة ممكن القياسية: i mundshëm).",
        right: "joprofesional / i mundshëm",
        whyAr: "لبناء الصفة المنفية في الألبانية نستخدم jo- أمام الصفات، و mos- أمام الأسماء الفعلية، و pa- للدلالة على الافتقار.",
      },
      quiz: {
        promptAr: "أي سابقة تدخل على الأسماء الفعلية في الألبانية بمعنى 'عدم / امتناع عن' مثل 'عدم الحضور' أو 'عدم الاتفاق (___marrëveshje)'؟",
        correct: "mos- (mosmarrëveshje, mosprani)",
        distractors: ["pa-", "jo-", "ri-"],
        explanationAr: "تُخصّص mos- لنفي الأسماء المصدرية والأعمال، بينما jo- لنفي الصفات و pa- للغياب التام.",
      },
    },
    punctuationMechanics: {
      summaryAr: "إملاء الألبانية الدقيق: الحرفان المميزان ë و ç (أهمية ë الصامتة في آخر الكلمة والمفتوحة في الوسط!) وثنائي الضمائر والأحرف المزدوجة (gj, nj, sh, th, dh, xh, zh).",
      formulas: [
        { labelAr: "أهمية الحرف ë في آخر الكلمة (لا يختفي في الكتابة!)", pattern: "يميز بين المفرد المؤنث والجمع (punë, shtëpi, mirë, bukë) — تركه يحول الكلمة لشيء آخر أو يشوه الإملاء (مثل mirë لا mir)!" },
        { labelAr: "الحروف المركبة التسعة (تُعد حرفاً واحداً في القاموس!)", pattern: "dh · gj · ll · nj · rr · sh · th · xh · zh (لا تنفصل في النطق: shqip = /ʃtɕip/!)" },
        { labelAr: "حظر التشديد والتفخيم للأيام واللغات والشهور", pattern: "e hënë (أيام)، janar (شهور)، shqip (لغات)، shqiptar (جنسيات) كلها بحروف صغيرة!" },
      ],
      examples: [
        { target: "Të hënën në janar fillojmë një kurs të ri të gjuhës shqipe.", phonetic: "/tə ˈhənən nə jaˈnaɾ/", ar: "يوم الإثنين في يناير نبدأ دورة جديدة للغة الألبانية (لاحظ ë، gj، sh، وحروف صغيرة!)." },
        { target: "Është shumë mirë që çdo njeri të lexojë mirë.", phonetic: "/ˈəʃtə ˈʃumə miɾ/", ar: "من الجيد جداً أن يقرأ كل إنسان جيداً (الفرق بين është و mirë و çdo)." },
        { target: "Një zog i bardhë fluturoi mbi shtëpinë e vjetër.", phonetic: "/ɲə zɔɡ i ˈbaɾðə/", ar: "حلق طائر أبيض فوق البيت القديم (لاحظ الثنائيات nj و dh و sh!)." },
      ],
      wrong: {
        wrong: "Eshte shum mir qe cdo njeri te flas Shqip te Henen.",
        right: "Është shumë mirë që çdo njeri të flasë shqip të hënën.",
        whyAr: "إسقاط النقطتين من ë أو الـ ç يحطم الكلمات الألبانية، ويجب ترك الأيام واللغات بحرف صغير.",
      },
      quiz: {
        promptAr: "أي خيار يلتزم بالإملاء الألباني السليم لحروف ë و ç والأحرف الصغيرة للأيام واللغات؟",
        correct: "Të mërkurën mësojmë gjuhën shqipe me çdo kusht.",
        distractors: ["Te merkuren mesojme gjuhen Shqipe me cdo kusht.", "Të Mërkurën mësojmë gjuhën Shqipe me çdo kusht.", "Të mërkurën mësojmë gjuhën sqipe me cdo kusht."],
        explanationAr: "الحفاظ على ë و ç وكتابة الأيام (e mërkurë) واللغة (shqipe) بحرف صغير هو المعيار الصحيح في الإملاء الألباني الموحّد (Drejtshkrimi).",
      },
    },
  },
];

export const EUROPEAN_NORDIC_GRAMMAR_B: Record<string, GrammarRule[]> = Object.fromEntries(
  PACKS.map((p) => [p.lang, buildGrammarSupplements(p)]),
);
