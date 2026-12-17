import type { LanguageGrammarCurriculum } from "./types";

export const ES_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "es",
  nameAr: "الإسبانية",
  nativeName: "Español",
  flag: "🇪🇸",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الإسبانية الكامل من A1 حتى C2: الجنس والعدد، الفرق الجوهري بين ser و estar، الأزمنة الماضية والمستقبل، الضمائر المركبة، وصيغة الشك Subjuntivo بكل مستوياتها.",
  rules: [
    // ==================== A1 ====================
    {
      id: "es-a1-articles-gender",
      level: "A1",
      titleAr: "المذكر والمؤنث وأدوات التعريف والتنكير",
      titleTarget: "Género, Artículos y Plural",
      summaryAr: "تصنيف الأسماء في الإسبانية وتطابق الأدوات معها مفرداً وجمعاً.",
      formulas: [
        { labelAr: "التعريف", pattern: "el (مفرد مذكر) · la (مفرد مؤنث) · los / las (جمع)" },
        { labelAr: "التنكير", pattern: "un (مذكر) · una (مؤنث) · unos / unas (بعض)" },
      ],
      explanationAr: [
        "غالباً ما تنتهي الأسماء المذكرة بـ (-o) والمؤنثة بـ (-a)، مع استثناءات مشهورة مثل (el día, el problema, el mapa, la mano, la foto).",
        "الجمع يأخذ (-s) بعد حرف علة و(-es) بعد حرف ساكن، وتتحول (-z) إلى (-ces) مثل (lápiz → lápices).",
      ],
      table: {
        titleAr: "أدوات التعريف والتنكير",
        headers: ["النوع", "التعريف", "التنكير", "مثال"],
        rows: [
          ["مفرد مذكر", "el", "un", "el libro / un libro"],
          ["مفرد مؤنث", "la", "una", "la casa / una casa"],
          ["جمع مذكر", "los", "unos", "los libros"],
          ["جمع مؤنث", "las", "unas", "las casas"],
        ],
      },
      examples: [
        { target: "El problema es fácil, pero la lección es larga.", ar: "المشكلة سهلة، لكن الدرس طويل.", noteAr: "problema مذكر رغم انتهائها بـ a" },
        { target: "Necesito unos lápices nuevos.", ar: "أحتاج بعض الأقلام الجديدة." },
      ],
      mistakes: [
        { wrong: "La problema está aquí.", right: "El problema está aquí.", whyAr: "الأسماء ذات الأصل اليوناني المنتهية بـ -ma مذكرة: el problema, el tema, el sistema." },
      ],
      quiz: [
        {
          promptAr: "اختر الأداة الصحيحة:",
          promptTarget: "___ agua está fría. (الماء في المفرد)",
          options: ["La", "El", "Los", "Unas"],
          answerIndex: 1,
          explanationAr: "كلمة agua مؤنثة لكنها في المفرد تبدأ بـ a مشدودة فتأخذ el منعاً لالتقاء الصوتين (لكن الصفة بعدها مؤنثة fría).",
        },
      ],
    },
    {
      id: "es-a1-ser-estar",
      level: "A1",
      titleAr: "الفرق بين Ser و Estar (فعل الكينونة)",
      titleTarget: "Ser vs Estar",
      summaryAr: "القاعدة الأهم في الإسبانية: الهوية والصفات الثابتة مقابل المكان والحالة المؤقتة.",
      formulas: [
        { labelAr: "Ser (هوية/وصف/وقت/أصل)", pattern: "soy, eres, es, somos, sois, son" },
        { labelAr: "Estar (مكان/شعور/حالة طارئة)", pattern: "estoy, estás, está, estamos, estáis, están" },
      ],
      explanationAr: [
        "استعمل (ser) للاسم، الجنسية، المهنة، المادة، الوقت والتاريخ، والصفات الجوهرية (Es médico / Son las tres).",
        "استعمل (estar) للموقع الجغرافي دائماً حتى لو كان ثابتاً (Madrid está en España)، وللمشاعر والحالة الصحية والمؤقتة (Está cansado).",
        "بعض الصفات يتغير معناها تماماً: (es listo = ذكي) مقابل (está listo = مستعد).",
      ],
      examples: [
        { target: "Soy de Irak, pero ahora estoy en Madrid.", ar: "أنا من العراق، لكني الآن في مدريد." },
        { target: "La sopa está caliente y es deliciosa.", ar: "الحساء ساخن الآن وهو لذيذ." },
      ],
      mistakes: [
        { wrong: "Madrid es en España.", right: "Madrid está en España.", whyAr: "تحديد الموقع الجغرافي يأخذ estar دائماً." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة:",
          promptTarget: "Hoy mis padres ___ muy contentos.",
          options: ["son", "están", "estamos", "es"],
          answerIndex: 1,
          explanationAr: "المزاج والشعور المؤقت يأخذ estar للجمع ← están.",
        },
      ],
    },
    {
      id: "es-a1-present-regular",
      level: "A1",
      titleAr: "تصريف المضارع للأفعال المنتظمة",
      titleTarget: "Presente de Indicativo (-ar / -er / -ir)",
      summaryAr: "تصريف مجموعات الأفعال الثلاث مع حذف الضمير الشخصي غالباً.",
      formulas: [
        { labelAr: "-ar (hablar)", pattern: "-o, -as, -a, -amos, -áis, -an" },
        { labelAr: "-er (comer)", pattern: "-o, -es, -e, -emos, -éis, -en" },
        { labelAr: "-ir (vivir)", pattern: "-o, -es, -e, -imos, -ís, -en" },
      ],
      explanationAr: [
        "لأن النهاية تكشف الفاعل بوضوح، يكتفي المتحدثون بحذف (yo/tú/nosotros) غالباً إلا للتأكيد.",
        "حرف النفي (no) يُوضع مباشرة قبل الفعل المصرف (No hablo francés).",
      ],
      table: {
        titleAr: "نهايات المضارع المنتظم",
        headers: ["الضمير", "-ar (hablar)", "-er (comer)", "-ir (vivir)"],
        rows: [
          ["yo", "hablo", "como", "vivo"],
          ["tú", "hablas", "comes", "vives"],
          ["él / ella / usted", "habla", "come", "vive"],
          ["nosotros/as", "hablamos", "comemos", "vivimos"],
          ["ellos / ustedes", "hablan", "comen", "viven"],
        ],
      },
      examples: [
        { target: "Vivimos cerca del parque y caminamos cada mañana.", ar: "نعيش قرب الحديقة ونمشي كل صباح." },
        { target: "¿Hablas español en casa?", ar: "هل تتحدث الإسبانية في البيت؟" },
      ],
      mistakes: [
        { wrong: "Yo no habla inglés.", right: "No hablo inglés.", whyAr: "مع المتكلم yo ينتهي الفعل بـ -o." },
      ],
      quiz: [
        {
          promptAr: "صرّف الفعل vivir مع nosotros:",
          options: ["vivemos", "vivimos", "viven", "vivo"],
          answerIndex: 1,
          explanationAr: "أفعال -ir تأخذ النهاية -imos مع nosotros.",
        },
      ],
    },
    {
      id: "es-a1-irregulars-hay",
      level: "A1",
      titleAr: "الأفعال الشاذة الأساسية وصيغة الوجود Hay",
      titleTarget: "Tener, Ir, Hacer, Querer & Hay",
      summaryAr: "أشهر الأفعال اليومية الشاذة والتعبير عن الوجود بكلمة hay.",
      formulas: [
        { labelAr: "الوجود (مفرد أو جمع)", pattern: "Hay + un/una/muchos... (لا تتغير)" },
        { labelAr: "التنقل", pattern: "ir a + مكان | tener + اسم (العمر بـ tener)" },
      ],
      explanationAr: [
        "كلمة (hay) تعني «يوجد» للمفرد والجمع معاً ولا تتغير أبداً؛ أما للأشياء المحددة بـ el/la نستخدم (está / están).",
        "العمر والإحساس بالجوع/البرد/النعاس يُعبر عنها بـ (tener): (Tengo 20 años / Tengo frío).",
      ],
      examples: [
        { target: "Hay dos bancos en esta avenida.", ar: "يوجد مصرفان في هذا الشارع." },
        { target: "Tengo mucha hambre; voy a la cocina.", ar: "أنا جائع جداً؛ أنا ذاهب للمطبخ." },
      ],
      mistakes: [
        { wrong: "Soy 25 años.", right: "Tengo 25 años.", whyAr: "العمر في الإسبانية يأتي مع فعل tener وليس ser." },
      ],
      quiz: [
        {
          promptAr: "اختر الفعل المناسب للعمر:",
          promptTarget: "Mi hermana ___ dieciocho años.",
          options: ["es", "está", "tiene", "hay"],
          answerIndex: 2,
          explanationAr: "العمر يأخذ فعل tener ← tiene.",
        },
      ],
    },
    {
      id: "es-a1-adjectives-possessives",
      level: "A1",
      titleAr: "الصفات وضمائر الملكية والإشارة",
      titleTarget: "Concordancia, Posesivos y Demostrativos",
      summaryAr: "تطابق الصفة مع الاسم في الجنس والعدد واستعمال صفات الملكية والإشارة.",
      formulas: [
        { labelAr: "موضع الصفة", pattern: "الاسم + الصفة (una casa blanca)" },
        { labelAr: "صفات الملكية", pattern: "mi/mis, tu/tus, su/sus, nuestro/a/os/as" },
      ],
      explanationAr: [
        "الصفة في الإسبانية تأتي عادةً بعد الاسم وتتطابق معه (un libro rojo / unas mesas rojas).",
        "الإشارة ثلاث درجات: (este) للقريب مني، (ese) للقريب منك، (aquel) للبعيد عنّا معاً.",
      ],
      examples: [
        { target: "Nuestros amigos viven en esa calle tranquila.", ar: "أصدقاؤنا يعيشون في ذلك الشارع الهادئ." },
        { target: "Estos zapatos son muy cómodos.", ar: "هذا الحذاء مريح جداً." },
      ],
      mistakes: [
        { wrong: "La blanca casa.", right: "La casa blanca.", whyAr: "الصفات الوصفية الاعتيادية توضع بعد الاسم." },
      ],
      quiz: [
        {
          promptAr: "أكمل بالتطابق الصحيح:",
          promptTarget: "Las ciudades ___ son fascinantes.",
          options: ["antiguo", "antigua", "antiguos", "antiguas"],
          answerIndex: 3,
          explanationAr: "ciudades جمع مؤنث فتأخذ الصفة antiguas.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "es-a2-reflexives",
      level: "A2",
      titleAr: "الأفعال الانعكاسية والروتين اليومي",
      titleTarget: "Verbos Reflexivos (levantarse, ducharse)",
      summaryAr: "وصف الأفعال التي يقع أثرها على الفاعل نفسه كالاستيقاظ واللبس.",
      formulas: [
        { labelAr: "الضمائر الانعكاسية", pattern: "me, te, se, nos, os, se + Verbo" },
      ],
      explanationAr: [
        "تنتهي الأفعال الانعكاسية في المصدر بـ (-se) مثل (levantarse, acostarse, llamarse).",
        "عند وجود فعل مساعد مثل (quiero)، يمكن وضع الضمير قبل الفعل الأول أو إلصاقه بنهاية المصدر (Me quiero levantar / Quiero levantarme).",
      ],
      examples: [
        { target: "Me levanto a las siete y me ducho rápido.", ar: "أستيقظ في السابعة وأستحم بسرعة." },
        { target: "¿Cómo se llama tu profesor?", ar: "ما اسم معلمك؟" },
      ],
      mistakes: [
        { wrong: "Yo levanto a las seis.", right: "Me levanto a las seis.", whyAr: "بدون الضمير me يعني الفعل أنك ترفع شيئاً آخر." },
      ],
      quiz: [
        {
          promptAr: "أكمل الروتين اليومي:",
          promptTarget: "Nosotros ___ acostamos temprano los lunes.",
          options: ["me", "se", "nos", "te"],
          answerIndex: 2,
          explanationAr: "ضمير الجمع المتكلم الانعكاسي هو nos.",
        },
      ],
    },
    {
      id: "es-a2-gustar",
      level: "A2",
      titleAr: "أفعال الإعجاب والشعور (عائلة Gustar)",
      titleTarget: "Verbos tipo Gustar (encantar, doler, importar)",
      summaryAr: "التركيب العكسي حيث الشيء المحبوب هو الفاعل والضمائر تحدد المتأثر.",
      formulas: [
        { labelAr: "شيء مفرد أو فعل", pattern: "(A mí) me / te / le / nos / les + gusta + مصدر/مفرد" },
        { labelAr: "أشياء جمع", pattern: "(A ellos) les + gustan + جمع" },
      ],
      explanationAr: [
        "لا نقول (yo gusto) للتعبير عن حبي لشيء؛ بل الشيء هو الفاعل! إن كان مفرداً أو فعلاً نقول (gusta)، وإن كان جمعاً نقول (gustan).",
        "للتوضيح مع الغائب le/les نبدأ بـ (A él / A María / A mis padres).",
      ],
      examples: [
        { target: "Me encanta viajar por tren.", ar: "يعجبني جداً السفر بالقطار." },
        { target: "A mi hermano le duelen los ojos.", ar: "أخي تؤلمه عيناه.", noteAr: "los ojos جمع ← duelen" },
      ],
      mistakes: [
        { wrong: "Me gusto las películas.", right: "Me gustan las películas.", whyAr: "الفاعل هو películas (جمع) لذا نستخدم gustan." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة:",
          promptTarget: "A ti ___ mucho los deportes de invierno.",
          options: ["te gusta", "te gustan", "tú gustas", "le gustan"],
          answerIndex: 1,
          explanationAr: "الضمير مع tú هو te، والفاعل جمع (los deportes) ← te gustan.",
        },
      ],
    },
    {
      id: "es-a2-object-pronouns",
      level: "A2",
      titleAr: "ضمائر المفعول المباشر وغير المباشر",
      titleTarget: "Pronombres de OD y OI (lo, la, le, se lo)",
      summaryAr: "اختصار الأسماء المتكررة وقاعدة تحول le إلى se قبل lo/la.",
      formulas: [
        { labelAr: "مباشر (من/ماذا)", pattern: "me, te, lo/la, nos, os, los/las" },
        { labelAr: "غير مباشر (لمن)", pattern: "me, te, le, nos, os, les" },
        { labelAr: "الاجتماع معاً", pattern: "OI + OD (le + lo → se lo)" },
      ],
      explanationAr: [
        "الضمير يوضع قبل الفعل المصرف. إذا اجتمع غير المباشر (le/les) مع المباشر (lo/la/los/las) يتحول le/les فوراً إلى (se).",
      ],
      examples: [
        { target: "¿El libro? Ya lo leí ayer.", ar: "الكتاب؟ قرأته أمس بالفعل." },
        { target: "Se lo envié por correo esta mañana.", ar: "أرسلته له/لها بالبريد هذا الصباح.", noteAr: "le + lo → se lo" },
      ],
      mistakes: [
        { wrong: "Le lo di ayer.", right: "Se lo di ayer.", whyAr: "ممنوع تتابع le lo في الإسبانية وتُقلب le إلى se." },
      ],
      quiz: [
        {
          promptAr: "استبدل (la carta a Ana) بالضميرين:",
          promptTarget: "Voy a entregar ___ hoy.",
          options: ["le la", "se la", "la le", "lo se"],
          answerIndex: 1,
          explanationAr: "a Ana = le، و la carta = la، وعند اجتماعهما تصبح se la.",
        },
      ],
    },
    {
      id: "es-a2-preterite-vs-ir",
      level: "A2",
      titleAr: "الماضي البسيط المنجز والمستقبل القريب",
      titleTarget: "Pretérito Indefinido & Ir a + Infinitivo",
      summaryAr: "حكي أحداث منجزة ومحددة في الماضي، والتخطيط الفوري بـ ir a.",
      formulas: [
        { labelAr: "الماضي -ar", pattern: "-é, -aste, -ó, -amos, -asteis, -aron" },
        { labelAr: "الماضي -er/-ir", pattern: "-í, -iste, -ió, -imos, -isteis, -ieron" },
        { labelAr: "المستقبل القريب", pattern: "voy / vas / va / vamos / van + a + Infinitivo" },
      ],
      explanationAr: [
        "نستخدم Pretérito Indefinido للأحداث المكتملة ذات البداية والنهاية الواضحة (ayer, el año pasado, hace dos días).",
        "انتبه للتطابق الطريف: الفعل (ir) والفعل (ser) لهما التصريف الشاذ نفسه في الماضي: (fui, fuiste, fue, fuimos, fueron).",
      ],
      examples: [
        { target: "Ayer compré fruta y luego fui al cine.", ar: "أمس اشتريت فاكهة ثم ذهبت للسينما." },
        { target: "Mañana vamos a visitar el museo.", ar: "غداً سنزور المتحف." },
      ],
      mistakes: [
        { wrong: "Ayer yo voy al mercado.", right: "Ayer fui al mercado.", whyAr: "يرد الماضي من ir بصيغة fui." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف الماضي الصحيح:",
          promptTarget: "Ellos ___ una cena deliciosa anoche.",
          options: ["comieron", "comeron", "comían a veces", "comen"],
          answerIndex: 0,
          explanationAr: "anoche حدث منجز للجمع في -er ← comieron.",
        },
      ],
    },
    {
      id: "es-a2-comparatives-muy",
      level: "A2",
      titleAr: "المقارنة والتفضيل و Muy مقابل Mucho",
      titleTarget: "Comparativos, Superlativos y Muy vs Mucho",
      summaryAr: "بناء المقارنات والتمييز الدقيق بين muy للصفات وmucho للأفعال والأسماء.",
      formulas: [
        { labelAr: "المقارنة", pattern: "más / menos + صفة + que | tan + صفة + como" },
        { labelAr: "muy vs mucho", pattern: "muy + صفة/ظرف | verbo + mucho | mucho/a/os/as + اسم" },
      ],
      explanationAr: [
        "صيغ شاذة: bueno → mejor، malo → peor، grande → mayor، pequeño → menor.",
        "(muy) لا تتغير وتسبق الصفات والظروف، بينما (mucho) تتغير مع الاسم وتلي الفعل.",
      ],
      examples: [
        { target: "Este café es mejor que aquel, aunque es más caro.", ar: "هذه القهوة أفضل من تلك، رغم أنها أغلى." },
        { target: "Trabaja mucho y está muy cansado.", ar: "يعمل كثيراً وهو متعب جداً." },
      ],
      mistakes: [
        { wrong: "Es mucho bueno.", right: "Es muy bueno.", whyAr: "قبل الصفة bueno نستخدم muy وليس mucho." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة:",
          promptTarget: "Tenemos ___ trabajo esta semana.",
          options: ["muy", "mucho", "mucha", "tan"],
          answerIndex: 1,
          explanationAr: "trabajo اسم مذكر مفرد فيأخذ mucho.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "es-b1-imperfecto-indefinido",
      level: "B1",
      titleAr: "الماضي الناقص مقابل الماضي التام المنجز",
      titleTarget: "Pretérito Imperfecto vs Indefinido",
      summaryAr: "الفرق الجوهري في سرد القصص بين الوصف والعادة والحدث القاطع.",
      formulas: [
        { labelAr: "الناقص (-ar)", pattern: "-aba, -abas, -aba, -ábamos, -aban" },
        { labelAr: "الناقص (-er/-ir)", pattern: "-ía, -ías, -ía, -íamos, -ían" },
        { labelAr: "شواذ الناقص (٣ فقط!)", pattern: "ser (era) · ir (iba) · ver (veía)" },
      ],
      explanationAr: [
        "Imperfecto هو خلفية المشهد: الوقت، الطقس، العمر في الماضي، الوصف، العادات المتكررة (cuando era niño).",
        "Indefinido هو الحدث الرئيسي الذي وقع وانتهى أو قاطع الخلفية.",
      ],
      examples: [
        { target: "Llovía mucho cuando salí de casa.", ar: "كانت تمطر بغزارة عندما خرجت من البيت." },
        { target: "De pequeño siempre jugábamos en el jardín.", ar: "عندما كنا صغاراً كنا نلعب دائماً في الحديقة." },
      ],
      mistakes: [
        { wrong: "Ayer jugaba al fútbol a las cinco (single finished match).", right: "Ayer jugué al fútbol a las cinco.", whyAr: "مباراة منجزة في وقت محدد تأخذ Indefinido." },
      ],
      quiz: [
        {
          promptAr: "اختر الخلفية الوصفية المناسبة:",
          promptTarget: "Mientras yo ___ (leer), sonó el teléfono.",
          options: ["leí", "leía", "leo", "leeré"],
          answerIndex: 1,
          explanationAr: "القراءة كانت حدثاً مستمراً في الخلفية ← leía.",
        },
      ],
    },
    {
      id: "es-b1-perfecto-pluscuam",
      level: "B1",
      titleAr: "الماضي المركب القريب والماضي الأسبق",
      titleTarget: "Pretérito Perfecto y Pluscuamperfecto",
      summaryAr: "استخدام haber + participio للحديث عن اليوم وتجارب الحياة وما سبق الماضي.",
      formulas: [
        { labelAr: "القريب (اليوم/تجربة)", pattern: "he, has, ha, hemos, han + participio (-ado/-ido)" },
        { labelAr: "الأسبق (قبل حدث ماضٍ)", pattern: "había, habías, había, habíamos, habían + participio" },
      ],
      explanationAr: [
        "اسم المفعول (participio) مع haber لا يتغير جنسه أو عدده أبداً (Hemos comido).",
        "أشهر الشواذ: hecho (hacer), dicho (decir), escrito (escribir), visto (ver), vuelto (volver), abierto (abrir), puesto (poner).",
      ],
      examples: [
        { target: "Esta semana he aprendido muchas reglas nuevas.", ar: "هذا الأسبوع تعلّمت قواعد جديدة كثيرة." },
        { target: "Cuando llegué, ellos ya habían cenado.", ar: "عندما وصلت، كانوا قد تعشوا بالفعل." },
      ],
      mistakes: [
        { wrong: "He escribido una carta.", right: "He escrito una carta.", whyAr: "اسم المفعول من escribir شاذ وهو escrito." },
      ],
      quiz: [
        {
          promptAr: "ما اسم المفعول من abrir؟",
          options: ["abrido", "abierto", "abriendo", "abrió"],
          answerIndex: 1,
          explanationAr: "abrir → abierto.",
        },
      ],
    },
    {
      id: "es-b1-por-para",
      level: "B1",
      titleAr: "الفرق الدقيق بين Por و Para",
      titleTarget: "Por vs Para",
      summaryAr: "التمييز بين السبب والوسيلة والتبادل (por) والهدف والمستفيد والموعد النهائي (para).",
      formulas: [
        { labelAr: "Por (سبب/مرور/تبادل/مدة/وسيلة)", pattern: "gracias por, pasar por, pagar 10€ por, por la tarde" },
        { labelAr: "Para (هدف/وجهة/موعد نهائي/مستفيد)", pattern: "para + inf., salir para, para el lunes, regalo para ti" },
      ],
      explanationAr: [
        "تذكر ثنائية السبب والغاية: (por) تنظر للوراء نحو السبب أو الثمن، أما (para) فتنظر للأمام نحو الهدف أو الوجهة.",
      ],
      examples: [
        { target: "Estudio español para trabajar en Latinoamérica.", ar: "أدرس الإسبانية لكي أعمل في أمريكا اللاتينية.", noteAr: "هدف" },
        { target: "Gracias por tu ayuda; pasé por tu oficina esta mañana.", ar: "شكراً على مساعدتك؛ مررت بمكتبك هذا الصباح.", noteAr: "سبب ومرور" },
      ],
      mistakes: [
        { wrong: "Gracias para el regalo.", right: "Gracias por el regalo.", whyAr: "الشكر على سبب يأخذ por دائماً." },
      ],
      quiz: [
        {
          promptAr: "أكمل بالمناسب للموعد النهائي:",
          promptTarget: "La tarea es ___ el viernes.",
          options: ["por", "para", "de", "con"],
          answerIndex: 1,
          explanationAr: "المواعيد النهائية تأخذ para.",
        },
      ],
    },
    {
      id: "es-b1-futuro-condicional",
      level: "B1",
      titleAr: "المستقبل البسيط والشرطي البسيط",
      titleTarget: "Futuro Simple y Condicional Simple",
      summaryAr: "بناء المستقبل والتعبير عن التمنيات والطلبات المهذبة باستخدام الجذر الكامل.",
      formulas: [
        { labelAr: "المستقبل (يُضاف للمصدر)", pattern: "-é, -ás, -á, -emos, -éis, -án" },
        { labelAr: "الشرطي (يُضاف للمصدر)", pattern: "-ía, -ías, -ía, -íamos, -íais, -ían" },
      ],
      explanationAr: [
        "المجموعة السهلة: النهايات تُضاف مباشرة على المصدر الكامل دون حذف -ar/-er/-ir!",
        "تشارك 12 فعلاً شائعاً الجذر الشاذ نفسه في كل من المستقبل والشرطي مثل (tener → tendr-, poder → podr-, hacer → har-, decir → dir-, saber → sabr-, venir → vendr-).",
      ],
      examples: [
        { target: "El próximo año hablaré español con fluidez.", ar: "العام القادم سأتحدث الإسبانية بطلاقة." },
        { target: "¿Podrías ayudarme con esta maleta?", ar: "هل يمكنك مساعدتي في هذه الحقيبة؟" },
      ],
      mistakes: [
        { wrong: "Yo saberé la respuesta.", right: "Yo sabré la respuesta.", whyAr: "جذر saber في المستقبل هو sabr-." },
      ],
      quiz: [
        {
          promptAr: "ما صيغة المستقبل من hacer مع nosotros؟",
          options: ["haceremos", "haremos", "hacemos", "harían"],
          answerIndex: 1,
          explanationAr: "جذر hacer الشاذ هو har- ← haremos.",
        },
      ],
    },
    {
      id: "es-b1-subjuntivo-presente",
      level: "B1",
      titleAr: "مقدمة صيغة الشك والرغبة (Presente de Subjuntivo)",
      titleTarget: "Presente de Subjuntivo (WEIRDO)",
      summaryAr: "القلب التعبيري للإسبانية: متى نستخدم صيغة الشك وكيف نصوغها.",
      formulas: [
        { labelAr: "قاعدة القلب", pattern: "أفعال -ar تأخذ نهايات -e | أفعال -er/-ir تأخذ نهايات -a" },
        { labelAr: "الأبواب (WEIRDO)", pattern: "Espero que / Quiero que / Dudo que / Es importante que + Subjuntivo" },
      ],
      explanationAr: [
        "لصياغة المضارع التمني/الشك: خذ صيغة (yo) في المضارع واحذف (-o)، ثم أعطِ أفعال (-ar) نهايات (-e/-es/-e/-emos/-en)، وأفعال (-er/-ir) نهايات (-a/-as/-a/-amos/-an).",
        "نحتاج Subjuntivo عندما يتغير الفاعل بعد (que) مع وجود رغبة أو نصيحة أو شك أو عاطفة أو تعبير غير شخصي (Es necesario que).",
      ],
      examples: [
        { target: "Espero que tengas un excelente viaje.", ar: "أتمنى أن تكون رحلتك ممتازة.", noteAr: "tengo → teng- + as" },
        { target: "Es importante que practiquemos todos los días.", ar: "من المهم أن نتدرب كل يوم." },
      ],
      mistakes: [
        { wrong: "Quiero que vienes mañana.", right: "Quiero que vengas mañana.", whyAr: "بعد الرغبة وتغير الفاعل يلزم Subjuntivo: vengo → vengas." },
      ],
      quiz: [
        {
          promptAr: "أكمل بصيغة Subjuntivo:",
          promptTarget: "No creo que ellos ___ (poder) llegar a tiempo.",
          options: ["pueden", "puedan", "poden", "podrán"],
          answerIndex: 1,
          explanationAr: "النفي مع الشك (No creo que) يستدعي Subjuntivo ← puedan.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "es-b2-imperfecto-subjuntivo",
      level: "B2",
      titleAr: "صيغة الشك في الماضي (Imperfecto de Subjuntivo)",
      titleTarget: "Imperfecto de Subjuntivo (-ra / -se)",
      summaryAr: "نقل الرغبات في الماضي وبناء الفرضيات المستحيلة في الحاضر.",
      formulas: [
        { labelAr: "الصياغة السحرية", pattern: "جذر ellos في الماضي Indefinido (بدون -ron) + -ra / -ras / -ra / -ramos / -ran" },
      ],
      explanationAr: [
        "تأتي صيغة الشك الماضية من صيغة (ellos) في الماضي البسيط بحذف (-ron) وإضافة (-ra): (tuvieron → tuviera), (hablaron → hablara).",
        "لاحظ التشديد على الحرف الذي يسبق (-ramos) في نحن: (habláramos, tuviéramos).",
      ],
      examples: [
        { target: "Me pidió que le enviara los documentos.", ar: "طلب مني أن أرسل له الوثائق." },
        { target: "Ojalá lloviera un poco hoy.", ar: "ليتها تمطر قليلاً اليوم." },
      ],
      mistakes: [
        { wrong: "Quería que vengas ayer.", right: "Quería que vinieras ayer.", whyAr: "الفعل الرئيسي في الماضي (quería) يفرض Imperfecto de Subjuntivo." },
      ],
      quiz: [
        {
          promptAr: "اشتق Imperfecto de Subjuntivo من (ellos dijeron):",
          options: ["dijera", "deciera", "digara", "decía"],
          answerIndex: 0,
          explanationAr: "dijeron بدون -ron تصبح dije- ثم نضيف -ra ← dijera.",
        },
      ],
    },
    {
      id: "es-b2-si-clauses",
      level: "B2",
      titleAr: "جمل الشرط الثلاث بـ Si",
      titleTarget: "Oraciones Condicionales con Si",
      summaryAr: "التمييز التام بين الواقعي والافتراضي والندم الماضي.",
      formulas: [
        { labelAr: "النوع 1 (محتمل)", pattern: "Si + Presente Indicativo, Futuro / Imperativo" },
        { labelAr: "النوع 2 (افتراضي)", pattern: "Si + Imperfecto Subjuntivo, Condicional Simple" },
        { labelAr: "النوع 3 (ماضٍ منتهٍ)", pattern: "Si + Pluscuamperfecto Subjuntivo, Condicional Compuesto" },
      ],
      explanationAr: [
        "القاعدة الذهبية الحديدية: لا يرد (Presente de Subjuntivo) بعد (Si) إطلاقاً! ولا يرد الشرطي (Condicional) بعد (Si).",
      ],
      examples: [
        { target: "Si tuviera más dinero, viajaría por todo el mundo.", ar: "لو كان معي مال أكثر، لسافرت حول العالم." },
        { target: "Si hubieras estudiado más, habrías aprobado.", ar: "لو كنت قد درست أكثر، لكنت نجحت." },
      ],
      mistakes: [
        { wrong: "Si tengas tiempo, llámame.", right: "Si tienes tiempo, llámame.", whyAr: "الشرط الأول مع si يأخذ المضارع الخبري Indicativo أبداً لا المضارع التمني." },
      ],
      quiz: [
        {
          promptAr: "أكمل الشرط الثاني:",
          promptTarget: "Si yo ___ (ser) tú, aceptaría la oferta.",
          options: ["soy", "sea", "fuera", "sería"],
          answerIndex: 2,
          explanationAr: "الشرط الافتراضي يأخذ Imperfecto de Subjuntivo ← fuera.",
        },
      ],
    },
    {
      id: "es-b2-pasiva-se",
      level: "B2",
      titleAr: "المبني للمجهول و Se المجهولية وغير الشخصية",
      titleTarget: "Voz Pasiva y Pasiva Refleja / Impersonal con Se",
      summaryAr: "تفضيل الإسبانية الصريح لصيغة Se على المجهول التقليدي.",
      formulas: [
        { labelAr: "Pasiva Refleja", pattern: "Se + فعل مفرد (مع اسم مفرد) | Se + فعل جمع (مع اسم جمع)" },
        { labelAr: "المجهول الصريح", pattern: "Ser + Participio (يتطابق جنساً وعدداً) + por + الفاعل" },
      ],
      explanationAr: [
        "في اللافتات والواقع اليومي نقول (Se vende piso) للمفرد و(Se venden pisos) للجمع.",
        "في السياق الصحفي أو الرسمي عندما نذكر الفاعل نستخدم (Fue inaugurado por...).",
      ],
      examples: [
        { target: "Aquí se hablan tres idiomas.", ar: "تُتحدَّث هنا ثلاث لغات.", noteAr: "ثلاث لغات جمع ← se hablan" },
        { target: "La novela fue escrita por un autor joven.", ar: "كُتبت الرواية على يد مؤلف شاب." },
      ],
      mistakes: [
        { wrong: "Se vende apartamentos aquí.", right: "Se venden apartamentos aquí.", whyAr: "apartamentos جمع فتأخذ الفعل في الجمع venden." },
      ],
      quiz: [
        {
          promptAr: "اختر اللافتة الصحيحة:",
          options: ["Se busca empleados.", "Se buscan empleados.", "Se buscado empleados.", "Están buscado."],
          answerIndex: 1,
          explanationAr: "empleados جمع، ففي Pasiva Refleja يطابق الفعل الاسم الجمع.",
        },
      ],
    },
    {
      id: "es-b2-relatives",
      level: "B2",
      titleAr: "ضمائر الوصل المتقدمة (cuyo, el cual, lo que)",
      titleTarget: "Pronombres Relativos Avanzados",
      summaryAr: "الربط الدقيق للملكية والأفكار الكاملة والجمل المعترضة.",
      formulas: [
        { labelAr: "فكرة كاملة", pattern: "lo que / lo cual (الذي / الأمر الذي)" },
        { labelAr: "ملكية (يتطابق مع المملوك)", pattern: "cuyo / cuya / cuyos / cuyas + الاسم" },
      ],
      explanationAr: [
        "لاحظ أن (cuyo) تتطابق مع الشيء المملوك بعدها لا مع المالك! (la ciudad cuyas calles...).",
        "بعد حروف الجر الطويلة أو المحددة نفضل (el que / la cual / los cuales).",
      ],
      examples: [
        { target: "La empresa cuyos productos exportamos creció rápido.", ar: "الشركة التي نُصدّر منتجاتها نمت سريعاً." },
        { target: "Llegó puntual, lo cual nos sorprendió mucho.", ar: "وصل في موعده، الأمر الذي أدهشنا كثيراً." },
      ],
      mistakes: [
        { wrong: "La autora que su libro leí...", right: "La autora cuyo libro leí...", whyAr: "التعبير عن الملكية في الوصل بالإسبانية يكون بـ cuyo." },
      ],
      quiz: [
        {
          promptAr: "أكمل جملة الملكية:",
          promptTarget: "El profesor ___ clases son amenas se jubila.",
          options: ["cuyo", "cuya", "cuyas", "que sus"],
          answerIndex: 2,
          explanationAr: "clases جمع مؤنث فيأخذ cuyas.",
        },
      ],
    },
    {
      id: "es-b2-reported-speech",
      level: "B2",
      titleAr: "الكلام المنقول وتسلسل الأزمنة",
      titleTarget: "Estilo Indirecto y Correlación Temporal",
      summaryAr: "نقل الأقوال والأوامر والأسئلة مع تبدل الإشارات المكانية والزمانية.",
      formulas: [
        { labelAr: "أمر منقول", pattern: "Me dijo que + Imperfecto de Subjuntivo" },
        { labelAr: "تحولات الزمان", pattern: "hoy → aquel día | mañana → al día siguiente | aquí → allí" },
      ],
      explanationAr: [
        "الأمر المباشر (¡Ven!) عند نقله في الماضي يتحول إلى (Me dijo que viniera).",
      ],
      examples: [
        { target: "Dijo que vendría al día siguiente.", ar: "قال إنه سيأتي في اليوم التالي." },
        { target: "Nos pidió que no hiciéramos ruido.", ar: "طلب منّا ألا نُحدث ضوضاء." },
      ],
      mistakes: [
        { wrong: "Me dijo que no hago ruido.", right: "Me dijo que no hiciera ruido.", whyAr: "نقل الطلب في الماضي يحتاج Imperfecto de Subjuntivo." },
      ],
      quiz: [
        {
          promptAr: "انقل الأمر (¡Espérame!) إلى الماضي:",
          promptTarget: "Ella me dijo que la ___.",
          options: ["espero", "esperara", "esperaré", "esperaba"],
          answerIndex: 1,
          explanationAr: "الأمر المنقول في الماضي يأخذ Imperfecto de Subjuntivo ← esperara.",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "es-c1-subjunctive-clauses",
      level: "C1",
      titleAr: "Subjuntivo مقابل Indicativo في الجمل الظرفية والوصفية",
      titleTarget: "Subjuntivo vs Indicativo en Subordinadas",
      summaryAr: "كيف يقلب اختيار الصيغة المعنى بين المعلوم المحدد والمجهول المستقبلي.",
      formulas: [
        { labelAr: "بشرط/قبل/بدون (دائماً Subjuntivo)", pattern: "antes de que, sin que, para que, con tal de que, a menos que" },
        { labelAr: "يتبدل معناها", pattern: "cuando / aunque / mientras / hasta que / buscar a alguien que..." },
      ],
      explanationAr: [
        "(Aunque tiene dinero) تعني حقيقة «رغم أن معه مالاً»، أما (Aunque tenga dinero) فتعني «حتى لو افترضنا أن معه مالاً».",
        "(Cuando llego) للعادة، مقابل (Cuando llegue) للمستقبل غير الواقع بعد.",
        "في البحث: (Busco un piso que tiene balcón = شقة محددة أعرفها) مقابل (Busco un piso que tenga balcón = أي شقة بهذه المواصفات).",
      ],
      examples: [
        { target: "Te llamaré tan pronto como aterrice el avión.", ar: "سأتصل بك حالما تهبط الطائرة.", noteAr: "مستقبل غير متحقق بعد" },
        { target: "Necesitamos un traductor que domine el árabe clásico.", ar: "نحتاج مترجماً يتقن العربية الفصحى (أياً كان)." },
      ],
      mistakes: [
        { wrong: "Cuando llegaré a casa, te escribo.", right: "Cuando llegue a casa, te escribo.", whyAr: "بعد cuando للمستقبل نستخدم Presente de Subjuntivo لا Futuro." },
      ],
      quiz: [
        {
          promptAr: "اختر الصحيح:",
          promptTarget: "Saldremos a caminar, aunque ___ frío (aunque = حتى لو برد الجو).",
          options: ["hace", "haga", "hará", "hacía"],
          answerIndex: 1,
          explanationAr: "الاحتمال غير المؤكد بعد aunque يأخذ Subjuntivo ← haga.",
        },
      ],
    },
    {
      id: "es-c1-periphrasis",
      level: "C1",
      titleAr: "التراكيب الفعلية الجانبية (Perífrasis Verbales)",
      titleTarget: "Perífrasis Verbales de Aspecto",
      summaryAr: "إيضاح بداية الفعل أو تكراره أو استمراره أو نهايته بدقة أهل اللغة.",
      formulas: [
        { labelAr: "المدة المستمرة حتى الآن", pattern: "llevar + مدة + gerundio / sin + inf." },
        { labelAr: "البدء الفجائي / التوقف", pattern: "ponerse a / echarse a + inf. | dejar de + inf." },
        { labelAr: "الانتهاء للتو / الوصول لـ", pattern: "acabar de + inf. | llegar a + inf." },
      ],
      explanationAr: [
        "(Llevo dos horas esperando) أفصح وأشيع من المضارع التام المستمر.",
        "(Volver a + inf.) تعني «فعل الشيء مجدداً»، مثل (Volvió a llamarme).",
      ],
      examples: [
        { target: "Llevo tres años estudiando arquitectura.", ar: "أدرس الهندسة المعمارية منذ ثلاث سنوات." },
        { target: "Dejó de fumar hace seis meses.", ar: "أقلع عن التدخين قبل ستة أشهر." },
      ],
      mistakes: [
        { wrong: "Llevo estudiar dos horas.", right: "Llevo dos horas estudiando.", whyAr: "llevar للمدة الزمنية يتبعها Gerundio." },
      ],
      quiz: [
        {
          promptAr: "ما معنى: Acaba de salir?",
          options: ["سينتهي من الخروج", "خرج للتو", "أقلع عن الخروج", "خرج مجدداً"],
          answerIndex: 1,
          explanationAr: "acabar de + مصدر تفيد وقوع الفعل للتو.",
        },
      ],
    },
    {
      id: "es-c1-se-accidental",
      level: "C1",
      titleAr: "أسلوب Se العفوي غير المقصود (Se Accidental)",
      titleTarget: "Se Accidental / Involuntario",
      summaryAr: "تبرئة الفاعل عند النسيان أو الكسر أو السقوط في الإسبانية الأصيلة.",
      formulas: [
        { labelAr: "البنية", pattern: "Se + (me / te / le / nos / les) + فعل بالثالث مفرد/جمع + الفاعل المتأثر" },
      ],
      explanationAr: [
        "لا يقول المتحدث الإسباني عادةً «كسرت الكوب» إذا كان ذلك عن غير قصد؛ بل يقول «انكسر مني الكوب»: (Se me rompió el vaso).",
        "تطابق الفعل يكون مع الشيء الذي سقط أو نُسي، أما الشخص فيمثّله ضمير (me/te/le...).",
      ],
      examples: [
        { target: "Se me olvidaron las llaves encima de la mesa.", ar: "نسيت المفاتيح (غابت عن بالي) فوق الطاولة." },
        { target: "Al camarero se le cayeron dos platos.", ar: "سقط طبقان من النادل سهواً." },
      ],
      mistakes: [
        { wrong: "Se me olvidó las llaves.", right: "Se me olvidaron las llaves.", whyAr: "las llaves جمع لذا يجب أن يكون الفعل olvidaron جمعاً." },
      ],
      quiz: [
        {
          promptAr: "أكمل جملة النسيان العفوي:",
          promptTarget: "A Sofía se ___ perdió el pasaporte.",
          options: ["lo", "le", "se", "la"],
          answerIndex: 1,
          explanationAr: "الشخص المتضرر يأخذ ضمير غير المباشر le.",
        },
      ],
    },
    {
      id: "es-c1-pluperfect-subj-mixed",
      level: "C1",
      titleAr: "الشرط المختلط والماضي التام للشك",
      titleTarget: "Pluscuamperfecto de Subjuntivo y Condicionales Mixtas",
      summaryAr: "الندم الفائق وربط فرضيات الماضي بنتائج الحاضر.",
      formulas: [
        { labelAr: "الماضي التام للشك", pattern: "hubiera / hubiese + participio" },
        { labelAr: "شرط مختلط", pattern: "Si + hubiera/hubiese V3, + Condicional Simple (hoy)" },
      ],
      explanationAr: [
        "في الجواب الثالث يمكن استبدال (habría + V3) بـ (hubiera + V3) في الأسلوب الأدبي الفصيح.",
      ],
      examples: [
        { target: "Si hubiera aceptado aquella beca, hoy viviría en Tokio.", ar: "لو كنت قد قبلت تلك المنحة، لعشت اليوم في طوكيو." },
        { target: "Ojalá te hubiera escuchado entonces.", ar: "ليتني كنت قد أصغيت إليك آنذاك." },
      ],
      mistakes: [
        { wrong: "Si habría sabido...", right: "Si hubiera sabido...", whyAr: "hubiera تأتي بعد Si في الشرط الماضي وليس habría." },
      ],
      quiz: [
        {
          promptAr: "أكمل:",
          promptTarget: "Como si no ___ pasado nada, siguió sonriendo.",
          options: ["ha", "hubiera", "habría", "haya"],
          answerIndex: 1,
          explanationAr: "بعد como si (كما لو أن) نستخدم دائماً Imperfecto أو Pluscuamperfecto de Subjuntivo.",
        },
      ],
    },
    {
      id: "es-c1-connectors",
      level: "C1",
      titleAr: "روابط الخطاب الأكاديمي والتدفق الحجاجي",
      titleTarget: "Conectores Discursivos y Matices Formales",
      summaryAr: "استخدام الروابط البرهانية والاستدراكية الراقية في المقالات والنقاشات.",
      formulas: [
        { labelAr: "استدراك", pattern: "no obstante, sin embargo, aun así, pese a que (+ Ind./Subj.)" },
        { labelAr: "نتيجة / سبب", pattern: "por ende, por consiguiente, dado que, puesto que" },
      ],
      explanationAr: [
        "(Pese a / A pesar de) يتبعها اسم أو مصدر، أما مع (que) فيتبعها فعل؛ وحين نقصد حقيقة مؤكدة نضع Indicativo، وللافتراض نضع Subjuntivo.",
      ],
      examples: [
        { target: "Pese a las dificultades iniciales, el proyecto prosperó.", ar: "رغم الصعوبات الأولية، ازدهر المشروع." },
        { target: "Los datos son claros; por consiguiente, urge actuar.", ar: "البيانات واضحة؛ وبالتالي تشتد الحاجة للتحرك." },
      ],
      mistakes: [
        { wrong: "A pesar que llovió...", right: "A pesar de que llovió...", whyAr: "الربط الكامل يتطلب حرف الجر de: a pesar de que." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة السليمة:",
          options: ["Dado a que es tarde...", "Dado que es tarde...", "Dado de que es tarde...", "Dado por que..."],
          answerIndex: 1,
          explanationAr: "الصيغة القياسية هي dado que دون حرف جر زائد.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "es-c2-conjetura-dialectos",
      level: "C2",
      titleAr: "أزمنة الاحتمال والتخمين والتنوع اللهجي (Voseo)",
      titleTarget: "Futuro/Condicional de Conjetura y Voseo",
      summaryAr: "تخمين الحاضر والمستقبل بصيغة المستقبل والماضي بالشرطي، وفهم Voseo الأمريكي.",
      formulas: [
        { labelAr: "تخمين الحاضر", pattern: "Futuro Simple (¿Qué hora será? = كم تظن الساعة الآن؟)" },
        { labelAr: "تخمين الماضي", pattern: "Condicional Simple (Serían las diez cuando salió = لعلها كانت العاشرة)" },
      ],
      explanationAr: [
        "استخدام المستقبل للتعبير عن التخمين الآني من أرقى علامات الإتقان الإسباني: (Estará en casa = لعلّه في البيت الآن).",
        "في الأرجنتين وأوروغواي يُستعمل (vos) مع تشديد المقطع الأخير في المضارع والأمر: (vos hablás, ¡vení!, ¡decime!).",
      ],
      examples: [
        { target: "No contesta; se habrá quedado sin batería.", ar: "لا يرد؛ لعل بطاريته قد نفدت.", noteAr: "Futuro Compuesto لتخمين ماضٍ قريب" },
        { target: "Tendría unos veinte años cuando fundó la editorial.", ar: "لعل عمره كان نحو عشرين عاماً عندما أسس الدار." },
      ],
      mistakes: [
        { wrong: "Using Futuro de conjetura for definite past.", right: "Use Condicional for past imperfect conjecture: ¿Dónde estaría?", whyAr: "تخمين الحدث الماضي المستمر يكون بـ Condicional Simple." },
      ],
      quiz: [
        {
          promptAr: "ما المعنى الدقيق لـ (¿Quién llamará a estas horas?)؟",
          options: ["من سيتصل غداً؟", "من يا ترى يتصل في هذه الساعة الآن؟", "من أمر بالاتصال؟", "من كان يتصل أمس؟"],
          answerIndex: 1,
          explanationAr: "Futuro de probabilidad يعبر عن التساؤل والتخمين في اللحظة الراهنة.",
        },
      ],
    },
    {
      id: "es-c2-adjetivos-lo-neutro",
      level: "C2",
      titleAr: "دلالات تموضع الصفة والضمير المحايد Lo",
      titleTarget: "Posición del Adjetivo y Lo Neutro",
      summaryAr: "تغيّر معنى الصفة بتقدمها على الاسم وتراكيب (lo + adj/que).",
      formulas: [
        { labelAr: "التشديد الصفي", pattern: "lo + صفة (تتطابق!) + que + فعل (No sabes lo difícil que fue)" },
        { labelAr: "تغير الدلالة", pattern: "un gran hombre (عظيم) vs un hombre grande (كبير الحجم/السن)" },
      ],
      explanationAr: [
        "أمثلة حاسمة: (un pobre hombre = مسكين مثير للشفقة) مقابل (un hombre pobre = فقير مادياً)؛ و(un antiguo alumno = طالب سابق) مقابل (un libro antiguo = كتاب عتيق).",
        "في تركيب (lo + صفة + que) تتبع الصفةُ الاسمَ الموصوفَ في الجنس والعدد! (lo rápidas que son).",
      ],
      examples: [
        { target: "No te imaginas lo contentas que quedaron con el resultado.", ar: "لا تتخيل مدى سعادتهن بالنتيجة." },
        { target: "Es una vieja amiga, no una amiga vieja.", ar: "إنها صديقة قديمة (منذ زمن)، لا عجوزاً." },
      ],
      mistakes: [
        { wrong: "No sabes lo difícil que fueron las pruebas.", right: "No sabes lo difíciles que fueron las pruebas.", whyAr: "الصفة بعد lo تتطابق مع الفاعل الجمع pruebas ← difíciles." },
      ],
      quiz: [
        {
          promptAr: "اختر التطابق الأدق:",
          promptTarget: "Me sorprende lo ___ que están las calles hoy.",
          options: ["tranquilo", "tranquila", "tranquilas", "tranquilos"],
          answerIndex: 2,
          explanationAr: "las calles جمع مؤنث ← tranquilas.",
        },
      ],
    },
    {
      id: "es-c2-reduplicacion-subjuntivo",
      level: "C2",
      titleAr: "التراكيب التكرارية في Subjuntivo للتسليم المطلق",
      titleTarget: "Estructuras Concesivas Reduplicadas",
      summaryAr: "إجادة تراكيب مثل sea como sea و pase lo que pase و venga de donde venga.",
      formulas: [
        { labelAr: "الصيغة التكرارية", pattern: "Subjuntivo + (como/lo que/donde/quien) + Subjuntivo" },
        { labelAr: "تعميم", pattern: "por más / por mucho que + Subjuntivo" },
      ],
      explanationAr: [
        "تمنح هذه التراكيب القوة والحسم للخطاب بمعنى «مهما يكن / كيفما كان / أياً من كان».",
      ],
      examples: [
        { target: "Pase lo que pase, mantendremos nuestra palabra.", ar: "مهما حدث، سنحفظ كلمتنا." },
        { target: "Por mucho que insistas, no cambiará de parecer.", ar: "مهما أصررت، لن يغير رأيه." },
      ],
      mistakes: [
        { wrong: "Pasa lo que pasa.", right: "Pase lo que pase.", whyAr: "التركيب التسليمي يتطلب Subjuntivo في الشقين." },
      ],
      quiz: [
        {
          promptAr: "أكمل العبارة:",
          promptTarget: "___ como sea, debemos entregar el informe hoy.",
          options: ["Es", "Sea", "Era", "Será"],
          answerIndex: 1,
          explanationAr: "العبارة القياسية هي Sea como sea.",
        },
      ],
    },
    {
      id: "es-c2-preterito-anterior",
      level: "C2",
      titleAr: "الأزمنة الأدبية الفصحى (Pretérito Anterior و Futuro de Subjuntivo)",
      titleTarget: "Tiempos Literarios y Jurídicos",
      summaryAr: "فهم التراكيب الأدبية والقانونية النادرة مثل hubo terminado و fuere.",
      formulas: [
        { labelAr: "سابق فوري أدبي", pattern: "Apenas / En cuanto + hubo + participio" },
        { labelAr: "شرط قانوني", pattern: "Si alguien infringiere la ley... (أقرب لـ infringiera)" },
      ],
      explanationAr: [
        "رغم استبدال (hubo hecho) في الحديث بـ (hizo / había hecho)، لا يزال يظهر في الروايات الكلاسيكية والتاريخية.",
        "كما يظهر مستقبل الشك (-re) في الأمثال والشعارات القانونية: (Adonde fueres, haz lo que vieres).",
      ],
      examples: [
        { target: "En cuanto hubo pronunciado aquellas palabras, se hizo el silencio.", ar: "ما إن نطق بتلك الكلمات حتى خيّم الصمت." },
      ],
      mistakes: [
        { wrong: "Using hubo + participio in casual speech.", right: "Reserve hubo + participio for literary narrative; use en cuanto + Indefinido in speech.", whyAr: "الاستعمال اليومي يكتفي بـ Indefinido." },
      ],
      quiz: [
        {
          promptAr: "في أي مجال لا يزال Futuro de Subjuntivo مستعملاً؟",
          options: ["المحادثة اليومية", "القوانين والأمثال الكلاسيكية", "المضارع البسيط", "الرياضيات"],
          answerIndex: 1,
          explanationAr: "يقتصر بقاؤه على النصوص القانونية والأمثال الشعبية القديمة.",
        },
      ],
    },
    {
      id: "es-c2-estilistica-orden",
      level: "C2",
      titleAr: "ترتيب الكلمات البلاغي والازدواجية التوكيدية",
      titleTarget: "Orden Estilístico, Hipérbaton y Reduplicación de Clíticos",
      summaryAr: "توظيف تقديم المفعول مع مضاعفة الضمير وصياغة النثر الأكاديمي الرفيع.",
      formulas: [
        { labelAr: "تقديم المفعول + ضميره", pattern: "A María la vi ayer | Ese libro lo compré en Lima" },
      ],
      explanationAr: [
        "عندما تقدم المفعول به على الفعل للتوكيد أو الربط السياقي، تُلزمك الإسبانية بإعادة ضمير المفعول المناسب مباشرة قبل الفعل!",
      ],
      examples: [
        { target: "Ese detalle nadie lo había previsto.", ar: "ذلك التفصيل لم يكن أحد قد توقعه." },
        { target: "A los invitados ya les hemos confirmado la hora.", ar: "الضيوف قد أكدنا لهم الموعد بالفعل." },
      ],
      mistakes: [
        { wrong: "Ese libro compré ayer.", right: "Ese libro lo compré ayer.", whyAr: "تقديم المفعول المحدد يفرض تكرار ضميره (lo)." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة المقدَّمة المفعول:",
          promptTarget: "La propuesta la ___ el martes pasado.",
          options: ["presentamos sin la", "presentamos", "la presentamos", "presentando"],
          answerIndex: 1,
          explanationAr: "الضمير la موجود قبل الفراغ مباشرة فيُكمل بالفعل presentamos.",
        },
      ],
    },
  ],
};
