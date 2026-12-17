import type { LanguageGrammarCurriculum } from "./types";

export const PT_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "pt",
  nameAr: "البرتغالية",
  nativeName: "Português",
  flag: "🇧🇷",
  dir: "ltr",
  overviewAr:
    "منهج قواعد البرتغالية الكامل من A1 حتى C2: دمج حروف الجر، الفرق بين ser و estar، أزمنة الماضي، المصدر الشخصي الفريد للبرتغالية (Infinitivo Pessoal)، ومستقبل الشك (Futuro do Subjuntivo).",
  rules: [
    // ==================== A1 ====================
    {
      id: "pt-a1-articles-contractions",
      level: "A1",
      titleAr: "أدوات التعريف والتنكير ودمج حروف الجر",
      titleTarget: "Artigos e Contrações (do, da, no, na, ao)",
      summaryAr: "جنس الأسماء في البرتغالية واندماج حروف الجر الأساسية مع الأدوات.",
      formulas: [
        { labelAr: "التعريف / التنكير", pattern: "o, a, os, as · um, uma, uns, umas" },
        { labelAr: "الدمج الإلزامي", pattern: "de + o = do · em + a = na · a + o = ao · por + a = pela" },
      ],
      explanationAr: [
        "لا يُنطق (de o) أو (em a) منفصلةً في البرتغالية أبداً، بل تُدمج إملائياً وصوتياً لتصبح (do) و(na).",
        "تنتهي أغلب الأسماء المذكرة بـ (-o) والمؤنثة بـ (-a)، مع استثناءات مشهورة مثل (o dia, o problema, o mapa) و(a mão, a lição).",
      ],
      table: {
        titleAr: "جدول دمج حروف الجر مع التعريف",
        headers: ["حرف الجر", "مع o (مذكر)", "مع a (مؤنث)", "مع os / as"],
        rows: [
          ["de (من/لـ)", "do", "da", "dos / das"],
          ["em (في/على)", "no", "na", "nos / nas"],
          ["a (إلى)", "ao", "à", "aos / às"],
          ["por (عبر/بسبب)", "pelo", "pela", "pelos / pelas"],
        ],
      },
      examples: [
        { target: "O livro está na mesa do professor.", ar: "الكتاب على طاولة المعلم.", noteAr: "em + a = na / de + o = do" },
        { target: "Vou ao cinema pela manhã.", ar: "أذهب إلى السينما في الصباح." },
      ],
      mistakes: [
        { wrong: "Eu moro em o Brasil.", right: "Eu moro no Brasil.", whyAr: "يجب دمج em + o لتصبح no دائماً." },
      ],
      quiz: [
        {
          promptAr: "اختر الدمج الصحيح لـ (em + a):",
          promptTarget: "A chave está ___ bolsa.",
          options: ["em a", "da", "na", "pela"],
          answerIndex: 2,
          explanationAr: "حرف الجر em مدمجاً مع أداة المؤنث a يصبح na.",
        },
      ],
    },
    {
      id: "pt-a1-ser-estar",
      level: "A1",
      titleAr: "الفرق بين Ser و Estar",
      titleTarget: "Verbos Ser e Estar",
      summaryAr: "السمات الدائمة والهوية مقابل الحالة المؤقتة والموقع الجغرافي.",
      formulas: [
        { labelAr: "Ser", pattern: "sou, é, somos, são (و tu és في البرتغال)" },
        { labelAr: "Estar", pattern: "estou, está, estamos, estão" },
      ],
      explanationAr: [
        "تستخدم البرتغالية (você) للمخاطب المفرد في البرازيل وتأخذ تصريف الغائب المفرد (você é / você está).",
        "نستخدم (ser) للأصل والمهنة والوصف الدائم؛ ونستخدم (estar) للمشاعر والطقس والموقع القابل للتغير.",
      ],
      examples: [
        { target: "Eu sou médico, mas hoje estou cansado.", ar: "أنا طبيب، لكني اليوم متعب." },
        { target: "O café está muito quente.", ar: "القهوة ساخنة جداً الآن." },
      ],
      mistakes: [
        { wrong: "Hoje eu sou muito triste.", right: "Hoje eu estou muito triste.", whyAr: "الحزن شعور طارئ اليوم فيأخذ estar." },
      ],
      quiz: [
        {
          promptAr: "اختر الفعل الصحيح:",
          promptTarget: "Nós ___ do Egito, mas agora ___ em Lisboa.",
          options: ["estamos / somos", "somos / estamos", "são / estão", "é / está"],
          answerIndex: 1,
          explanationAr: "الأصل الجغرافي يأخذ ser (somos)، والوجود الحالي يأخذ estar (estamos).",
        },
      ],
    },
    {
      id: "pt-a1-present-regular",
      level: "A1",
      titleAr: "المضارع البسيط (-ar, -er, -ir) و Ter",
      titleTarget: "Presente do Indicativo e Verbo Ter",
      summaryAr: "تصريف المجموعات الفعلية الثلاث وفعل الملكية Ter.",
      formulas: [
        { labelAr: "-ar (falar)", pattern: "falo, fala, falamos, falam" },
        { labelAr: "-er (comer)", pattern: "como, come, comemos, comem" },
        { labelAr: "-ir (abrir)", pattern: "abro, abre, abrimos, abrem" },
      ],
      explanationAr: [
        "في البرازيل يُستبدل (nós) كثيراً بـ (a gente) ويُصرف كالمفرد الغائب (a gente fala = نحن نتحدث).",
        "فعل (ter) يُستخدم للملكية، وفي البرازيل يحل محل (haver) بمعنى «يوجد» (Tem muita gente aqui).",
      ],
      examples: [
        { target: "Eles moram perto e falam português muito bem.", ar: "هم يسكنون بالقرب ويتحدثون البرتغالية جيداً جداً." },
        { target: "Tem um restaurante ótimo na esquina.", ar: "يوجد مطعم رائع عند الزاوية." },
      ],
      mistakes: [
        { wrong: "A gente falamos português.", right: "A gente fala português.", whyAr: "التركيب a gente يأخذ دائماً تصريف المفرد الغائب (fala)." },
      ],
      quiz: [
        {
          promptAr: "صرف (ter) مع (eles):",
          promptTarget: "Eles ___ dois filhos.",
          options: ["tem", "têm", "têem", "temos"],
          answerIndex: 1,
          explanationAr: "المفرد tem بدون شدة، والجمع têm مع علامة ^.",
        },
      ],
    },
    {
      id: "pt-a1-negation-questions",
      level: "A1",
      titleAr: "النفي والأسئلة وأدوات الاستفهام",
      titleTarget: "Negação e Perguntas",
      summaryAr: "صياغة النفي البسيط بـ (não) والأسئلة بدون أفعال مساعدة.",
      formulas: [
        { labelAr: "النفي", pattern: "الفاعل + não + الفعل" },
        { labelAr: "السؤال", pattern: "جملة خبرية بنبرة استفهامية، أو أداة استفهام + الفعل" },
      ],
      explanationAr: [
        "لا توجد أداة مثل do/does؛ فجملة (Você gosta de música?) سؤال كامل بمجرد نبرة الصوت.",
        "في البرازيل يكرر المتكلم الفعل في الإجابة بدل مجرد (sim): (Você gosta? — Gosto!).",
      ],
      examples: [
        { target: "Onde você mora? — Não moro aqui, moro no centro.", ar: "أين تسكن؟ — لا أسكن هنا، أسكن في وسط المدينة." },
        { target: "Você quer café? — Quero, obrigado.", ar: "هل تريد قهوة؟ — أريد، شكراً." },
      ],
      mistakes: [
        { wrong: "Eu gosto não disso.", right: "Eu não gosto disso.", whyAr: "تأتي não قبل الفعل المصرف مباشرة." },
      ],
      quiz: [
        {
          promptAr: "أجب إجابة طبيعية على: Você fala árabe?",
          promptTarget: "اختر الإجابة الأكثر طبيعية:",
          options: ["Falo!", "Sim eu é.", "Não falo sim.", "Sou falo."],
          answerIndex: 0,
          explanationAr: "تكرار الفعل المصرف (Falo!) هو الأسلوب الأصيل الأكثر شيوعاً في البرتغالية.",
        },
      ],
    },
    {
      id: "pt-a1-possessives-ir-futuro",
      level: "A1",
      titleAr: "الملكية والمستقبل القريب بـ Ir",
      titleTarget: "Possessivos e Futuro com Ir",
      summaryAr: "تطابق صفات الملكية مع المملوك، والتعبير اليومي عن المستقبل.",
      formulas: [
        { labelAr: "الملكية", pattern: "meu/minha · seu/sua (أو dele/dela لتوضيح المالك) · nosso/nossa" },
        { labelAr: "المستقبل القريب", pattern: "ir (حاضر: vou, vai, vamos, vão) + Infinitif" },
      ],
      explanationAr: [
        "بما أن (seu/sua) تعني «ملكك» أو «ملكه/ملكها»، يستخدم البرازيليون (dele = له، dela = لها) بعد الاسم منعاً للالتباس.",
        "نستخدم (vou + مصدر) في أغلب حديث المستقبل اليومي بدل المستقبل البسيط الطويل.",
      ],
      examples: [
        { target: "Amanhã nós vamos viajar com a nossa família.", ar: "غداً سنسافر مع عائلتنا." },
        { target: "O carro dele é novo, mas a bicicleta dela é mais rápida.", ar: "سيارته جديدة، لكن دراجتها أسرع." },
      ],
      mistakes: [
        { wrong: "Eu vou ir amanhã.", right: "Eu vou amanhã.", whyAr: "مع فعل ir نفسه نكتفي بـ vou للمستقبل ولا نكرر ir." },
      ],
      quiz: [
        {
          promptAr: "اختر صيغة المستقبل القريب:",
          promptTarget: "Ela ___ estudar medicina no próximo ano.",
          options: ["vai", "vou", "ir", "foi"],
          answerIndex: 0,
          explanationAr: "تصريف ir مع ela هو vai ثم المصدر estudar.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "pt-a2-preterito-perfeito",
      level: "A2",
      titleAr: "الماضي التام البسيط (Pretérito Perfeito)",
      titleTarget: "Pretérito Perfeito do Indicativo",
      summaryAr: "الزمن الأول للحديث عن أحداث محددة مكتملة في الماضي.",
      formulas: [
        { labelAr: "-ar (falar)", pattern: "falei, falou, falamos, falaram" },
        { labelAr: "-er (comer)", pattern: "comi, comeu, comemos, comeram" },
        { labelAr: "-ir (abrir)", pattern: "abri, abriu, abrimos, abriram" },
      ],
      explanationAr: [
        "شواذ يجب إتقانها: (ser/ir نفس التصريف: fui, foi, fomos, foram!)، (fazer: fiz, fez, fizemos, fizeram)، (ter: tive, teve)، (estar: estive, esteve).",
        "لاحظ تطابق ماضي ser و ir: السياق يوضح هل المعنى «كنتُ» أم «ذهبتُ».",
      ],
      examples: [
        { target: "Ontem eu fui ao mercado e comprei frutas.", ar: "أمس ذهبت إلى السوق واشتريت فاكهة." },
        { target: "A viagem foi maravilhosa!", ar: "كانت الرحلة رائعة!" },
      ],
      mistakes: [
        { wrong: "Eu fazei o trabalho ontem.", right: "Eu fiz o trabalho ontem.", whyAr: "فعل fazer شاذ في الماضي التام وتصريفه fiz." },
      ],
      quiz: [
        {
          promptAr: "صرف (fazer) في الماضي مع (eles):",
          promptTarget: "Eles ___ um excelente trabalho.",
          options: ["fazeram", "fizeram", "fazem", "faziam"],
          answerIndex: 1,
          explanationAr: "الماضي التام لـ fazer مع eles هو fizeram.",
        },
      ],
    },
    {
      id: "pt-a2-imperfeito-vs-perfeito",
      level: "A2",
      titleAr: "الماضي الناقص مقابل التام (Imperfeito vs Perfeito)",
      titleTarget: "Pretérito Imperfeito vs Perfeito",
      summaryAr: "العادات والوصف والطلب المهذب مقابل الحدث المفاجئ المنتهي.",
      formulas: [
        { labelAr: "-ar (Imperfeito)", pattern: "falava, falava, falávamos, falavam" },
        { labelAr: "-er/-ir (Imperfeito)", pattern: "comia / abria (-ia, -íamos, -iam)" },
      ],
      explanationAr: [
        "شواذ قليلة جداً في Imperfeito: (ser → era), (ter → tinha), (vir → vinha), (pôr → punha).",
        "يُستعمل Imperfeito أيضاً مكان الشرطي في المحادثة اليومية للطلب اللطيف (Eu queria um café = أود قهوة).",
      ],
      examples: [
        { target: "Quando eu era criança, morava perto da praia.", ar: "عندما كنت طفلاً، كنت أسكن قرب الشاطئ." },
        { target: "Eu estava dormindo quando você ligou.", ar: "كنت نائماً عندما اتصلتَ." },
      ],
      mistakes: [
        { wrong: "Quando eu fui criança, sempre brinquei aqui.", right: "Quando eu era criança, sempre brincava aqui.", whyAr: "وصف مرحلة الطفولة والعادات المتكررة يتطلب Imperfeito." },
      ],
      quiz: [
        {
          promptAr: "اختر التصريف للعادات الماضية:",
          promptTarget: "Antigamente nós ___ muitas cartas. (escrever)",
          options: ["escrevemos", "escrevíamos", "escrevimos", "vamos escrever"],
          answerIndex: 1,
          explanationAr: "كلمة antigamente (قديماً) تدل على عادة مستمرة فتأخذ Imperfeito: escrevíamos.",
        },
      ],
    },
    {
      id: "pt-a2-gerundio-estar-a",
      level: "A2",
      titleAr: "المضارع المستمر (Gerúndio البرازيلي و estar a الأوروبي)",
      titleTarget: "Presente Contínuo (BR vs PT)",
      summaryAr: "تشكيل الحدث الجاري الآن في البرازيل والبرتغال.",
      formulas: [
        { labelAr: "البرازيل (Gerúndio)", pattern: "estar (حاضر) + (-ando / -endo / -indo)" },
        { labelAr: "البرتغال", pattern: "estar (حاضر) + a + Infinitif" },
      ],
      explanationAr: [
        "في البرازيل يُستبدل الحرف الأخير (-r) من المصدر بـ (-ndo): (falar → falando, comer → comendo, dormir → dormindo).",
        "في البرتغال تُستخدم صيغة (estou a falar) لنفس المعنى تماماً.",
      ],
      examples: [
        { target: "Agora estamos aprendendo português.", ar: "الآن نحن نتعلم البرتغالية (البرازيل)." },
        { target: "Neste momento estou a ler o jornal.", ar: "في هذه اللحظة أقرأ الصحيفة (البرتغال)." },
      ],
      mistakes: [
        { wrong: "Eu estou comer agora.", right: "Eu estou comendo agora.", whyAr: "يجب تحويل المصدر إلى gerúndio بإضافة -ndo أو وضع a قبله في الأوروبية." },
      ],
      quiz: [
        {
          promptAr: "كوّن Gerúndio من (partir):",
          promptTarget: "O trem está ___ agora.",
          options: ["partando", "partendo", "partindo", "partido"],
          answerIndex: 2,
          explanationAr: "أفعال -ir تأخذ -indo فتصبح partindo.",
        },
      ],
    },
    {
      id: "pt-a2-por-vs-para",
      level: "A2",
      titleAr: "الفرق بين (Por) و (Para)",
      titleTarget: "Preposições Por e Para",
      summaryAr: "السبب والعبور والتبادل (por) مقابل الوجهة والغاية والمستفيد (para).",
      formulas: [
        { labelAr: "Por", pattern: "السبب، العبور عبر مكان، التبادل/السعر، المدة، الوسيلة" },
        { labelAr: "Para", pattern: "الوجهة، الهدف (لـ)، المتلقي، الموعد النهائي" },
      ],
      explanationAr: [
        "تذكر: (Obrigado pela ajuda = شكراً على المساعدة؛ لأن السبب/الامتنان يأخذ por).",
        "في الكلام البرازيلي تُختصر (para + o/a) كثيراً إلى (pro / pra) في المحادثات غير الرسمية.",
      ],
      examples: [
        { target: "Comprei estas flores para você por vinte reais.", ar: "اشتريت هذه الزهور لكِ مقابل عشرين ريالاً برازيلياً." },
        { target: "Caminhamos pelo parque para relaxar.", ar: "مشينا عبر الحديقة لكي نسترخي." },
      ],
      mistakes: [
        { wrong: "Obrigado para o presente.", right: "Obrigado pelo presente.", whyAr: "الشكر على شيء ما يأخذ por (pelo/pela) دائماً." },
      ],
      quiz: [
        {
          promptAr: "اختر حرف الجر المناسب للمتلقي:",
          promptTarget: "Este e-mail é ___ a diretora.",
          options: ["por", "pela", "para", "pelo"],
          answerIndex: 2,
          explanationAr: "تحديد الشخص المستفيد/المتلقي يأخذ para.",
        },
      ],
    },
    {
      id: "pt-a2-comparativos-reflexivos",
      level: "A2",
      titleAr: "المقارنة والأفعال الانعكاسية",
      titleTarget: "Comparativos e Verbos Reflexivos",
      summaryAr: "المقارنة بالصفات وشواذها واستعمال الضمائر الانعكاسية.",
      formulas: [
        { labelAr: "المقارنة", pattern: "mais / menos + صفة + (do) que · tão + صفة + quanto/como" },
        { labelAr: "الشواذ", pattern: "bom → melhor · mau → pior · grande → maior · pequeno → menor" },
      ],
      explanationAr: [
        "الضمير الانعكاسي في البرازيل يُوضع غالباً قبل الفعل المصرف (Eu me levanto cedo)، أما في البرتغال فبعده في الجمل المثبتة (Eu levanto-me cedo).",
        "نستخدم (se) للغائب المفرد والجمع و(nos) للمتكلم الجمع.",
      ],
      examples: [
        { target: "Este método é melhor do que o anterior.", ar: "هذه الطريقة أفضل من السابقة." },
        { target: "Eles se lembram daquela viagem com alegria.", ar: "يتذكرون تلك الرحلة بسرور." },
      ],
      mistakes: [
        { wrong: "Este carro é mais bom que o outro.", right: "Este carro é melhor que o outro.", whyAr: "الصفة bom تتحول إلى melhor ولا يسبقها mais." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة التساوي الصحيحة:",
          promptTarget: "O português é ___ interessante quanto o espanhol.",
          options: ["mais", "tão", "muito", "melhor"],
          answerIndex: 1,
          explanationAr: "المساواة بين الصفات تكون بـ tão ... quanto (أو como).",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "pt-b1-infinitivo-pessoal",
      level: "B1",
      titleAr: "المصدر الشخصي (Infinitivo Pessoal) — ميزة البرتغالية الفريدة",
      titleTarget: "O Infinitivo Pessoal",
      summaryAr: "تصريف المصدر نفسه ليتبين فاعله دون الحاجة لـ que وSubjuntivo!",
      formulas: [
        { labelAr: "النهايات", pattern: "eu/ele (بدون إضافة) · tu -es · nós -mos · vocês/eles -em" },
        { labelAr: "الاستخدام", pattern: "بعد حروف الجر (para, sem, antes de, apesar de, por) + فاعل محدد" },
      ],
      explanationAr: [
        "بدلاً من قول (para que eles entendam)، يمكنك القول مباشرة (para eles entenderem).",
        "لا يُصرف المصدر إلا لوضوح الفاعل، خاصة مع (nós) و(eles/vocês) بعد حروف الجر أو التعبيرات غير الشخصية.",
      ],
      examples: [
        { target: "Trouxe o mapa para nós não nos perdermos.", ar: "أحضرت الخريطة لكي لا نضيع.", noteAr: "perder → perdermos للفاعل nós" },
        { target: "Antes de vocês saírem, apaguem as luzes.", ar: "قبل أن تخرجوا، أطفئوا الأنوار." },
      ],
      mistakes: [
        { wrong: "Para eles entender o texto...", right: "Para eles entenderem o texto...", whyAr: "مع الفاعل الجمع الصريح eles بعد para يُصرف المصدر الشخصي بإضافة -em." },
      ],
      quiz: [
        {
          promptAr: "صرف المصدر الشخصي للجمع:",
          promptTarget: "É fundamental vocês ___ os documentos hoje. (enviar)",
          options: ["enviam", "enviarem", "enviar", "enviarmos"],
          answerIndex: 1,
          explanationAr: "مع vocês في المصدر الشخصي نضيف -em للمصدر فيصبح enviarem.",
        },
      ],
    },
    {
      id: "pt-b1-presente-subjuntivo",
      level: "B1",
      titleAr: "مضارع الشك (Presente do Subjuntivo)",
      titleTarget: "Presente do Subjuntivo",
      summaryAr: "التعبير عن الرغبة والشك والنصيحة والافتراض في الحاضر والمستقبل.",
      formulas: [
        { labelAr: "التكوين", pattern: "جذر eu في الحاضر + قلب الحرف: أفعال -ar تأخذ (-e/-em) و -er/-ir تأخذ (-a/-am)" },
        { labelAr: "محفزات", pattern: "espero que, quero que, talvez, tomara que, embora, caso, para que" },
      ],
      explanationAr: [
        "أفعال شاذة يجب حفظها: (ser → seja), (estar → esteja), (ir → vá), (dar → dê), (saber → saiba), (haver → haja), (querer → queira).",
        "أداة (talvez = ربما) تطلب Subjuntivo إذا جاءت في أول الجملة (Talvez ele venha).",
      ],
      examples: [
        { target: "Espero que você tenha uma ótima viagem!", ar: "أتمنى لك رحلة رائعة!" },
        { target: "Embora esteja chovendo, vamos sair.", ar: "رغم أنها تمطر، سنخرج." },
      ],
      mistakes: [
        { wrong: "Espero que ele vem amanhã.", right: "Espero que ele venha amanhã.", whyAr: "بعد espero que يجب استعمال Subjuntivo (venha)." },
      ],
      quiz: [
        {
          promptAr: "صرف (saber) في Subjuntivo:",
          promptTarget: "Duvido que ela ___ a resposta.",
          options: ["sabe", "saiba", "soube", "sabia"],
          answerIndex: 1,
          explanationAr: "Subjuntivo من saber هو saiba.",
        },
      ],
    },
    {
      id: "pt-b1-futuro-condicional",
      level: "B1",
      titleAr: "المستقبل البسيط والشرطي (Futuro e Condicional)",
      titleTarget: "Futuro do Presente e do Pretérito",
      summaryAr: "الاستعمال الرسمي للمستقبل والتهذيب والفرضية بـ (-ia).",
      formulas: [
        { labelAr: "المستقبل", pattern: "المصدر + (-ei, -á, -emos, -ão)" },
        { labelAr: "الشرطي", pattern: "المصدر + (-ia, -ia, -íamos, -iam)" },
      ],
      explanationAr: [
        "فقط 3 أفعال في البرتغالية كلها لها جذر مختلف في هذين الزمنين: (fazer → far-), (dizer → dir-), (trazer → trar-).",
        "نستخدم الشرطي للتهذيب (Você poderia me ajudar? / Eu gostaria de) ولنتيجة الشرط الخيالي.",
      ],
      examples: [
        { target: "Eu gostaria de reservar uma mesa para dois.", ar: "أود حجز طاولة لشخصين." },
        { target: "Eles farão a apresentação amanhã cedo.", ar: "سيقدمون العرض غداً صباحاً." },
      ],
      mistakes: [
        { wrong: "Eu fazería isso com prazer.", right: "Eu faria isso com prazer.", whyAr: "جذر fazer الشاذ في الشرطي والمستقبل هو far-." },
      ],
      quiz: [
        {
          promptAr: "صرف (dizer) في الشرطي مع (ela):",
          promptTarget: "O que você acha que ela ___?",
          options: ["dizeria", "diria", "diz", "disse"],
          answerIndex: 1,
          explanationAr: "جذر dizer في الشرطي هو dir- فيصبح diria.",
        },
      ],
    },
    {
      id: "pt-b1-imperfeito-subjuntivo",
      level: "B1",
      titleAr: "الشك الناقص وجملة الشرط بـ (Se)",
      titleTarget: "Imperfeito do Subjuntivo e Orações com Se",
      summaryAr: "التعبير عن الافتراضات غير الواقعية (لو كان...) عبر نهايات (-sse).",
      formulas: [
        { labelAr: "التكوين المضمون", pattern: "صيغة eles في الماضي التام واحذف (-ram) + أضف (-sse / -ssemos / -ssem)" },
        { labelAr: "الشرط الخيالي", pattern: "Se + Imperfeito do Subjuntivo → Condicional" },
      ],
      explanationAr: [
        "القاعدة العبقرية لتشكيل هذا الزمن: خذ الماضي مع eles: (fizeram → fizesse), (foram → fosse), (tiveram → tivesse), (puderam → pudesse).",
        "تطابق الفعلين في الفرضية: (Se eu tivesse tempo, viajaria mais).",
      ],
      examples: [
        { target: "Se eu soubesse a resposta, te diria agora.", ar: "لو كنت أعرف الإجابة، لأخبرتك الآن." },
        { target: "Queria que você estivesse aqui conosco.", ar: "كنت أتمنى لو أنك هنا معنا." },
      ],
      mistakes: [
        { wrong: "Se eu sabia disso, não ia.", right: "Se eu soubesse disso, não iria.", whyAr: "بعد se في الشرط الخيالي يلزم Imperfeito do Subjuntivo دائماً (soubesse)." },
      ],
      quiz: [
        {
          promptAr: "صرف (poder) بعد se (الأصل ماضيهم puderam):",
          promptTarget: "Se nós ___, ajudaríamos todos.",
          options: ["podemos", "pudermos", "pudéssemos", "podíamos"],
          answerIndex: 2,
          explanationAr: "من puderam نحذف ram ونضيف ssemos لنحصل على pudéssemos.",
        },
      ],
    },
    {
      id: "pt-b1-voz-passiva-pronomes",
      level: "B1",
      titleAr: "المبني للمجهول ودمج الضمائر (lo/la)",
      titleTarget: "Voz Passiva e Colocação Pronominal básica",
      summaryAr: "بناء المجهول وتحولات ضمير المفعول بعد أحرف (-r, -s, -z).",
      formulas: [
        { labelAr: "المجهول", pattern: "ser + Particípio (يتطابق) · أو se (المجهول الضميري: Vendem-se casas)" },
        { labelAr: "تحول الضمير", pattern: "بعد r/s/z ← تحذف وتصبح o/a → lo/la (fazê-lo) · بعد صوت أنفي ← no/na" },
      ],
      explanationAr: [
        "الأفعال ذات اسم المفعول المزدوج: مع (ter/haver) نستخدم الطويل (pagado / aceitado)، ومع (ser/estar) نستخدم القصير (paga / aceito).",
        "عند اتصال (o/a) بمصدر ينتهي بـ (-r) نحذف الراء ونضع الضمير (-lo/-la): (Vou comprá-lo).",
      ],
      examples: [
        { target: "O problema já foi resolvido e a conta está paga.", ar: "تم حل المشكلة بالفعل والفاتورة مدفوعة." },
        { target: "Preciso estudar o documento e analisá-lo bem.", ar: "أحتاج دراسة الوثيقة وتحليلها جيداً." },
      ],
      mistakes: [
        { wrong: "Vende-se apartamentos neste prédio.", right: "Vendem-se apartamentos neste prédio.", whyAr: "apartamentos جمع وهي نائب الفاعل، فيُجمع الفعل vendem ليتطابق معها." },
      ],
      quiz: [
        {
          promptAr: "اختر اسم المفعول الصحيح مع (foi):",
          promptTarget: "O livro foi ___ ontem. (imprimir)",
          options: ["imprimido", "impresso", "imprimida", "imprimindo"],
          answerIndex: 1,
          explanationAr: "بعد ser في المبني للمجهول يُستخدم اسم المفعول القصير الشاذ (impresso للمذكر).",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "pt-b2-futuro-subjuntivo",
      level: "B2",
      titleAr: "مستقبل الشك (Futuro do Subjuntivo) — قاعدة أساسية!",
      titleTarget: "Futuro do Subjuntivo (quando, se, assim que)",
      summaryAr: "الزمن الفريد الأكثر أهمية بعد (quando) و(se) للحديث عن المستقبل.",
      formulas: [
        { labelAr: "التكوين المضمون", pattern: "جذر ماضي eles بدون -am + (- / -es / -mos / -em)" },
        { labelAr: "أمثلة شائعة", pattern: "for (ser/ir) · tiver (ter) · fizer (fazer) · puder (poder) · vier (vir)" },
      ],
      explanationAr: [
        "عكس الإسبانية والفرنسية، تفرض البرتغالية استخدام Futuro do Subjuntivo بعد (quando / se / assim que / enquanto) عندما يكون الحدث مستقبلياً!",
        "تأمل الصيغ اليومية: (Quando eu for ao Brasil / Se você tiver tempo / Assim que eles chegarem).",
      ],
      examples: [
        { target: "Quando você vier a São Paulo, me avise!", ar: "عندما تأتي إلى ساو باولو، أخبرني!" },
        { target: "Se fizer sol amanhã, iremos à praia.", ar: "إذا أشرقت الشمس غداً، سنذهب إلى الشاطئ." },
      ],
      mistakes: [
        { wrong: "Quando você vai chegar, me liga.", right: "Quando você chegar, me liga.", whyAr: "بعد quando للمستقبل نستخدم Futuro do Subjuntivo (chegar / vier / fizer)." },
      ],
      quiz: [
        {
          promptAr: "صرف (fazer) بعد (quando) للمستقبل:",
          promptTarget: "Quando nós ___ o curso, falaremos melhor.",
          options: ["fazemos", "fizermos", "faremos", "fizéssemos"],
          answerIndex: 1,
          explanationAr: "الماضي مع eles هو fizeram ← نحذف am ونضيف mos ← fizermos.",
        },
      ],
    },
    {
      id: "pt-b2-mais-que-perfeito-composto",
      level: "B2",
      titleAr: "الماضي التام المركب والبسيط (Mais-que-perfeito)",
      titleTarget: "Pretérito Mais-que-perfeito Composto e Simples",
      summaryAr: "الحدث الأسبق في الماضي بالصيغة اليومية (tinha + particípio) والأدبية (-ra).",
      formulas: [
        { labelAr: "المركب (شائع)", pattern: "tinha / havia (Imperfeito) + Particípio passado" },
        { labelAr: "البسيط (أدبي)", pattern: "جذر ماضي eles بدون -m + نهاية (-ra / -ramos / -ram)" },
      ],
      explanationAr: [
        "في الكلام اليومي نستخدم (tinha feito = كان قد فعل)، بينما في الروايات يظهر الشكل البسيط القصير (fizera, dissera, fora).",
        "تذكّر العبارة المشهورة (Quem me dera! = يا ليت!)، وهي بقايا من Mais-que-perfeito بسيط.",
      ],
      examples: [
        { target: "Quando cheguei ao aeroporto, o avião já tinha partido.", ar: "عندما وصلت إلى المطار، كانت الطائرة قد أقلعت بالفعل." },
        { target: "Ninguém compreendeu o que ela fizera.", ar: "لم يفهم أحد ما كانت قد فعلته." },
      ],
      mistakes: [
        { wrong: "Eu tinha abrido a porta antes.", right: "Eu tinha aberto a porta antes.", whyAr: "فعل abrir له اسم مفعول شاذ واحد دائماً هو aberto." },
      ],
      quiz: [
        {
          promptAr: "اختر الترتيب للأسبقية:",
          promptTarget: "Ele não foi ao restaurante porque já ___ antes.",
          options: ["almoça", "tinha almoçado", "almoçará", "almoce"],
          answerIndex: 1,
          explanationAr: "الحدث الذي سبق حدثاً آخر في الماضي يأخذ Mais-que-perfeito composto.",
        },
      ],
    },
    {
      id: "pt-b2-tempos-compostos-subjuntivo",
      level: "B2",
      titleAr: "الشك الماضي والشرط الماضي المركب",
      titleTarget: "Subjuntivo Composto e Condicional Composto",
      summaryAr: "التعبير عن الندم الماضي وتقييم أحداث يُظن أنها انتهت.",
      formulas: [
        { labelAr: "Pretérito Perfeito do Subj.", pattern: "tenha + Particípio (أتمنى أن يكون قد...)" },
        { labelAr: "Mais-que-perfeito do Subj.", pattern: "Se + tivesse + Particípio → teria + Particípio" },
      ],
      explanationAr: [
        "نستخدم (tenha + اسم مفعول) للشك في حدث سابق للحاضر: (Espero que você tenha gostado).",
        "ونستخدم (tivesse + ... → teria + ...) للندم على الماضي المغلق: (Se eu tivesse estudado, teria passado).",
      ],
      examples: [
        { target: "Espero que todos tenham chegado bem em casa.", ar: "أتمنى أن يكون الجميع قد وصلوا بخير إلى المنزل." },
        { target: "Se tivéssemos saído antes, não teríamos perdido o trem.", ar: "لو أننا خرجنا باكراً، لما فاتنا القطار." },
      ],
      mistakes: [
        { wrong: "Se eu estudaria mais, tinha passado.", right: "Se eu tivesse estudado mais, teria passado.", whyAr: "الشرط الماضي المغلق يتطلب tivesse بعد se و teria في الجواب." },
      ],
      quiz: [
        {
          promptAr: "أكمل الشرط الماضي:",
          promptTarget: "Se ela ___ a verdade, ninguém teria ficado bravo.",
          options: ["disse", "tivesse dito", "diria", "dissesse"],
          answerIndex: 1,
          explanationAr: "وجود teria ficado في الجواب يدل على الشرط الماضي المغلق: tivesse dito.",
        },
      ],
    },
    {
      id: "pt-b2-crase",
      level: "B2",
      titleAr: "إشارة (Crase: à / às) ومواضعها الدقيقة",
      titleTarget: "O Uso da Crase (a + a = à)",
      summaryAr: "إتقان التقاء حرف الجر (a) بأداة التعريف المؤنثة (a) أو أسماء الإشارة.",
      formulas: [
        { labelAr: "المعادلة", pattern: "حرف الجر a + أداة التعريف a/as (أو aquele) = à / às / àquele" },
        { labelAr: "اختبار ذكي", pattern: "استبدل المؤنث بمذكر؛ إن احتجت (ao) فالمؤنث يأخذ (à)!" },
      ],
      explanationAr: [
        "لا نضع crase أبداً قبل: اسم مذكر، فعل في المصدر، أو الضمائر (você, ela).",
        "الساعات المحددة تأخذ crase دائماً: (Chegamos às oito horas = وصلنا في الثامنة) وكذلك التعبيرات الظرفية (às vezes, à noite).",
      ],
      examples: [
        { target: "Fui à escola e entreguei o trabalho à professora.", ar: "ذهبت إلى المدرسة وسلمت العمل للمعلمة." },
        { target: "A reunião começa às dez da manhã.", ar: "يبدأ الاجتماع في العاشرة صباحاً." },
      ],
      mistakes: [
        { wrong: "Comecei à estudar português.", right: "Comecei a estudar português.", whyAr: "لا توجد أداة تعريف قبل الأفعال في المصدر، لذا لا توجد crase أبداً." },
      ],
      quiz: [
        {
          promptAr: "أي جملة فيها استخدام صحيح لـ Crase؟",
          promptTarget: "اختر الجملة السليمة:",
          options: ["Vou à pé.", "Falo à você.", "Saímos às sete horas.", "Voltei à escrever."],
          answerIndex: 2,
          explanationAr: "الساعة المحددة المؤنثة الجمع às sete تأخذ crase.",
        },
      ],
    },
    {
      id: "pt-b2-regencia-relativos",
      level: "B2",
      titleAr: "ضمائر الوصل بحروف جر و (Cujo)",
      titleTarget: "Pronomes Relativos com Preposição e Cujo",
      summaryAr: "نقل حرف الجر قبل ضمير الوصل واستخدام (cujo/cuja) للملكية.",
      formulas: [
        { labelAr: "التكوين الرسمي", pattern: "حرف الجر (de, em, com, para, a) + que / quem / o qual" },
        { labelAr: "الملكية Cujo", pattern: "cujo / cuja / cujos / cujas (يتطابق مع المملوك الذي بعده بدون أداة!)" },
      ],
      explanationAr: [
        "في الفصيح نضع حرف الجر الذي يطلبه الفعل قبل (que): (O filme de que gostei) لأن الفعل هو gostar de.",
        "كلمة (cujo) لا تتبعها أداة تعريف أبداً: (O autor cujo livro li = المؤلف الذي قرأتُ كتابه).",
      ],
      examples: [
        { target: "A cidade em que nasci fica no sul.", ar: "المدينة التي وُلدت فيها تقع في الجنوب." },
        { target: "É uma empresa cujos funcionários falam três idiomas.", ar: "إنها شركة يتحدث موظفوها ثلاث لغات." },
      ],
      mistakes: [
        { wrong: "A autora cuja a obra venceu...", right: "A autora cuja obra venceu...", whyAr: "الضمير cujo/cuja يحمل التعريف في ذاته ولا يُتبع بأداة o/a." },
      ],
      quiz: [
        {
          promptAr: "اختر حرف الجر المناسب لفعل (precisar de):",
          promptTarget: "Essas são as ferramentas ___ precisamos.",
          options: ["que", "de que", "em que", "cujas"],
          answerIndex: 1,
          explanationAr: "الفعل precisar يتعدى بـ de فيتقدم حرف الجر قبل que في الأسلوب القياسي.",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "pt-c1-colocacao-pronominal",
      level: "C1",
      titleAr: "مواقع الضمير الرسمية (Próclise, Mesóclise, Ênclise)",
      titleTarget: "Colocação Pronominal Avançada",
      summaryAr: "قواعد المعيار المكتوب لموقع الضمير قبل الفعل أو بعده أو وسطه.",
      formulas: [
        { labelAr: "Próclise (قبله)", pattern: "بعد النفي، الجمل الفرعية، الظروف (já, sempre, ainda)، أو أدوات الاستفهام" },
        { labelAr: "Mesóclise (وسطه)", pattern: "في المستقبل والشرطي في صدارة الجملة فقط: Dir-lhe-ei / Far-se-á" },
      ],
      explanationAr: [
        "في الكتابة الرسمية لا يبدأ أحد الجملة بضمير متصل، بل يكتب (Dê-me um copo).",
        "تُستخدم Mesóclise في النصوص القانونية والأدبية مع أفعال المستقبل والشرطي في صدارة الجملة.",
      ],
      examples: [
        { target: "Não se esqueça de enviar o relatório; enviar-lhe-emos a resposta logo.", ar: "لا تنسَ إرسال التقرير؛ سنرسل لك الرد قريباً." },
        { target: "Sempre me dediquei a este projeto.", ar: "لطالما كرّست نفسي لهذا المشروع." },
      ],
      mistakes: [
        { wrong: "Não esqueça-se disso (كتابة رسمية).", right: "Não se esqueça disso.", whyAr: "أداة النفي não تجذب الضمير ليسبق الفعل (Próclise) إلزاماً." },
      ],
      quiz: [
        {
          promptAr: "اختر الموقع الصحيح في الكتابة المعيارية:",
          promptTarget: "Quando ___ a notícia, ficou feliz.",
          options: ["deram-lhe", "lhe deram", "dar-lhe-ão", "lhe-deram"],
          answerIndex: 1,
          explanationAr: "أداة الجملة الفرعية quando من عوامل الجذب (Próclise) فتسحب الضمير lhe قبل الفعل.",
        },
      ],
    },
    {
      id: "pt-c1-discurso-indireto-concordancia",
      level: "C1",
      titleAr: "الكلام المنقول الدقيق وتطابق الأزمنة",
      titleTarget: "Discurso Indireto e Correlação Verbal",
      summaryAr: "نقل الأخبار والأوامر في الماضي بدقة نحوية متكاملة.",
      formulas: [
        { labelAr: "نقل الإخبار", pattern: "Presente → Imperfeito · Perfeito → Mais-que-perfeito · Futuro → Condicional" },
        { labelAr: "نقل الأمر", pattern: "Imperativo → Imperfeito do Subjuntivo (Ele pediu que eu saísse)" },
      ],
      explanationAr: [
        "إذا تحوّل خطاب فيه (Futuro do Subjuntivo) إلى الماضي، ينتقل الشرط إلى (Imperfeito do Subjuntivo): (Ele disse que, se tivesse tempo, iria).",
        "الأوامر المباشرة تتحول مع فعل القول الماضي إلى (pediu/mandou que + Imperfeito do Subjuntivo).",
      ],
      examples: [
        { target: "O médico recomendou que o paciente fizesse repouso.", ar: "أوصى الطبيب بأن يأخذ المريض قسطاً من الراحة." },
        { target: "Ela prometeu que voltaria assim que terminasse a reunião.", ar: "وعدت بأنها ستعود بمجرد أن تنهي الاجتماع." },
      ],
      mistakes: [
        { wrong: "Ele pediu que eu faço o relatório ontem.", right: "Ele pediu que eu fizesse o relatório.", whyAr: "فعل الطلب في الماضي (pediu) يستوجب Imperfeito do Subjuntivo." },
      ],
      quiz: [
        {
          promptAr: "انقل للماضي: «Quando chegar, ligarei.»",
          promptTarget: "Ele afirmou que, quando ___, ligaria.",
          options: ["chegar", "chegasse", "chegou", "tinha chegado"],
          answerIndex: 1,
          explanationAr: "Futuro do Subjuntivo يتحول في التقرير الماضي إلى Imperfeito do Subjuntivo (chegasse).",
        },
      ],
    },
    {
      id: "pt-c1-conectores-concessivos-condicionais",
      level: "C1",
      titleAr: "الروابط المركبة المتقدمة (Concessão e Condição)",
      titleTarget: "Conectores Avançados e Subjuntivo",
      summaryAr: "الارتقاء بأساليب الجدل والمقال بالروابط ذات الدلالة الظرفية الدقيقة.",
      formulas: [
        { labelAr: "استدراك + Subjuntivo", pattern: "embora · ainda que · mesmo que · conquanto · por mais que (+ Subj)" },
        { labelAr: "شرط + Subjuntivo", pattern: "contanto que · desde que · caso · a menos que (+ Subj)" },
      ],
      explanationAr: [
        "احذر الخلط بين (conquanto = رغم أن + Subjuntivo) و(porquanto = لأن + Indicativo).",
        "تركيب (Por mais que + Subjuntivo) يعطي قوة تعبيرية بالغة: (Por mais que tente, não consegue).",
      ],
      examples: [
        { target: "Por mais difícil que pareça, a transição energética é inevitável.", ar: "مهما بدا الأمر صعباً، فإن التحول الطاقي حتمي." },
        { target: "Iremos ao evento, contanto que você também vá.", ar: "سنذهب إلى الفعالية، بشرط أن تذهب أنت أيضاً." },
      ],
      mistakes: [
        { wrong: "Apesar que estava frio, saímos.", right: "Apesar de estar frio / Embora estivesse frio, saímos.", whyAr: "التركيب المعياري هو apesar de + اسم أو مصدر وليس apesar que." },
      ],
      quiz: [
        {
          promptAr: "اختر أداة الشرط المعادلة لـ «بشرط أن»:",
          promptTarget: "Assinaremos o acordo, ___ haja garantias.",
          options: ["embora", "contanto que", "apesar de", "portanto"],
          answerIndex: 1,
          explanationAr: "contanto que (أو desde que) تعني «بشرط أن» وتتطلب Subjuntivo (haja).",
        },
      ],
    },
    {
      id: "pt-c1-particula-se-funcoes",
      level: "C1",
      titleAr: "وظائف الكلمة (Se): مجهول أم فاعل مبهم؟",
      titleTarget: "Partícula Apassivadora vs Índice de Indeterminação",
      summaryAr: "التمييز الدقيق بين الفعل المتعدي واللازم في مطابقة الفعل مع (se).",
      formulas: [
        { labelAr: "متعدٍ مباشر", pattern: "VTD + se + اسم جمع → يُجمع الفعل! (Alugam-se casas)" },
        { labelAr: "بحرف جر أو لازم", pattern: "فعل + se + حرف جر → يبقى الفعل مفرداً دائماً! (Precisa-se de técnicos)" },
      ],
      explanationAr: [
        "اختبار حاسم: إذا وُجد حرف جر مثل (de, em, a) بعد الفعل، فالفعل مفرد دوماً ولا يُجمع أبداً!",
        "قارن: (Consertam-se computadores = تُصلح حواسيب) مقابل (Trata-se de assuntos sérios = يتعلق الأمر بمسائل جادة).",
      ],
      examples: [
        { target: "Precisa-se de tradutores fluentes em árabe.", ar: "مطلوب مترجمون متقنون للعربية." },
        { target: "Analisaram-se todas as hipóteses possíveis.", ar: "تَمّ تحليل جميع الفرضيات الممكنة." },
      ],
      mistakes: [
        { wrong: "Precisam-se de médicos.", right: "Precisa-se de médicos.", whyAr: "الفعل precisar يتعدى بـ de، فيظل مفرداً دائماً." },
      ],
      quiz: [
        {
          promptAr: "اختر الصياغة النحوية الصحيحة:",
          promptTarget: "___ de novos funcionários com experiência.",
          options: ["Contratam-se", "Necessita-se", "Necessitam-se", "Buscam-se"],
          answerIndex: 1,
          explanationAr: "وجود حرف الجر de يلزم الفعل المفرد: Necessita-se de.",
        },
      ],
    },
    {
      id: "pt-c1-haver-vs-fazer-tempo",
      level: "C1",
      titleAr: "أفعال الوجود والزمن غير الشخصية (Haver و Fazer)",
      titleTarget: "Verbos Impessoais (Haver e Fazer no tempo)",
      summaryAr: "ثبات صيغة المفرد مع haver و fazer حتى مع تعاقب الأفعال المساعدة.",
      formulas: [
        { labelAr: "بمعنى يوجد / منذ", pattern: "Há / Havia / Houve / Deve haver / Pode haver (مفرد دائماً!)" },
        { labelAr: "بمعنى مضى من الزمن", pattern: "Faz dez anos que... / Vai fazer dois meses (مفرد دائماً!)" },
      ],
      explanationAr: [
        "إذا رافق (haver) فعل مساعد مثل (dever / poder)، ينتقل عدم الجمع إلى المساعد أيضاً: (Deve haver motivos) وليس (Devem haver).",
        "الاستثناء الوحيد هو فعل (existir)؛ فهو فعل شخصي عادي يُجمع مع الجمع (Existem motivos).",
      ],
      examples: [
        { target: "Deve haver soluções mais eficazes para esse impasse.", ar: "لا بد أن هناك حلولاً أكثر نجاعة لهذا المأزق." },
        { target: "Faz cinco anos que não chove tanto assim.", ar: "مضت خمس سنوات لم تمطر فيها السماء بهذا القدر." },
      ],
      mistakes: [
        { wrong: "Houveram muitas mudanças no plano.", right: "Houve muitas mudanças no plano.", whyAr: "haver بمعنى «حدث/وُجد» فعل غير شخصي يلزم الإفراد." },
      ],
      quiz: [
        {
          promptAr: "اختر الصياغة القياسية:",
          promptTarget: "___ muitas dúvidas durante a palestra.",
          options: ["Houveram", "Existiu", "Houve", "Podem haver"],
          answerIndex: 2,
          explanationAr: "فعل haver الوجودي غير شخصي ويبقى مفرداً: Houve.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "pt-c2-futuro-perfeito-subjuntivo",
      level: "C2",
      titleAr: "الاستعمالات البلاغية والأزمنة الأدبية النادرة",
      titleTarget: "Futuro Composto do Subjuntivo e Imperativo Negativo",
      summaryAr: "اكتمال حدث مستقبلي داخل الشرط، وصياغة الوصايا والنواهي الرفيعة.",
      formulas: [
        { labelAr: "المستقبل التام للشك", pattern: "quando / se + tiver + Particípio" },
        { labelAr: "النهي القياسي", pattern: "Não + Presente do Subjuntivo" },
      ],
      explanationAr: [
        "يعبّر (tiver + اسم مفعول) عن حدث سيكون قد اكتمل قبل لحظة مستقبلية أخرى داخل جملة شرطية أو زمنية.",
        "في النهي، تُستخدم صيغة Subjuntivo دائماً في جميع المستويات الفصيحة (Não digas / Não diga).",
      ],
      examples: [
        { target: "Assim que o parecer tiver sido publicado, procederemos à análise.", ar: "بمجرد أن يكون التقرير قد نُشر، سنشرع في التحليل." },
        { target: "Não temas o fracasso; teme apenas a estagnação.", ar: "لا تخف من الفشل؛ خف فقط من الجمود." },
      ],
      mistakes: [
        { wrong: "Não diz isso (في الفصيح للضمير tu).", right: "Não digas isso (أو Não diga isso لـ você).", whyAr: "النهي يأخذ Subjuntivo دائماً." },
      ],
      quiz: [
        {
          promptAr: "أكمل الحدث المستقبلي المكتمل:",
          promptTarget: "Se até amanhã ele não ___ a dívida, agiremos judicialmente.",
          options: ["pagou", "tiver pagado", "tenha pago", "pagar"],
          answerIndex: 1,
          explanationAr: "بعد se لمستقبل مكتمل قبل مهلة زمنية نستخدم Futuro do Subjuntivo composto.",
        },
      ],
    },
    {
      id: "pt-c2-silepse-anacoluto",
      level: "C2",
      titleAr: "المطابقة المعنوية (Silepse) في الأسلوب الأدبي",
      titleTarget: "Silepse de Gênero, Número e Pessoa",
      summaryAr: "مخالفة المطابقة الشكلية عمداً للالتزام بالمعنى والذوق الأدبي.",
      formulas: [
        { labelAr: "مطابقة الشخص", pattern: "Os brasileiros gostamos de música (إدراج المتكلم ضمن الجمع)" },
        { labelAr: "مطابقة الجنس", pattern: "Vossa Excelência está preocupado (لمخاطَب رجل)" },
      ],
      explanationAr: [
        "في الألقاب الرسمية المؤنثة لفظياً (Vossa Excelência, Vossa Senhoria)، يطابق النعت جنس الشخص الحقيقي لا جنس اللقب!",
        "تسمح (Silepse de pessoa) للكاتب بإشراك نفسه وقرائه فوراً مع اسم عام جمع.",
      ],
      examples: [
        { target: "Os cidadãos deste país queremos transparência e justiça.", ar: "نحن مواطني هذا البلد نريد الشفافية والعدالة." },
        { target: "Vossa Excelência parece satisfeito com o resultado, senhor ministro.", ar: "يبدو معاليك راضياً عن النتيجة، سيدي الوزير." },
      ],
      mistakes: [
        { wrong: "Vossa Excelência está cansada (لرجل).", right: "Vossa Excelência está cansado.", whyAr: "تطابق الصفة هنا يتبع جنس المخاطب الحقيقي." },
      ],
      quiz: [
        {
          promptAr: "ما نوع الظاهرة البلاغية في: Todos estávamos emocionados?",
          promptTarget: "حدد النوع:",
          options: ["Silepse de gênero", "Silepse de pessoa", "Crase", "Mesóclise"],
          answerIndex: 1,
          explanationAr: "Todos غائب جمع، لكن الفعل صُرف للمتكلم الجمع لتضمين الكاتب نفسه.",
        },
      ],
    },
    {
      id: "pt-c2-vozes-especiais-causativa",
      level: "C2",
      titleAr: "التراكيب السببية والإدراكية (Mandar/Fazer/Deixar + Infinitivo)",
      titleTarget: "Construções Causativas e Perceptivas",
      summaryAr: "استعمال الضمير المباشر كفاعل للمصدر مع أفعال السببية والإدراك.",
      formulas: [
        { labelAr: "مع ضمير", pattern: "Mandei-o entrar / Deixe-nos pensar / Vi-os sair" },
        { labelAr: "قاعدة", pattern: "الضمير المباشر (o, a, os, as) يعمل فاعلاً للمصدر رغم نصبه!" },
      ],
      explanationAr: [
        "لا نضع الضمير غير المباشر (lhe) في هذا التركيب مع مصدر لازم: نقول (Vi-o chegar) وليس (Vi-lhe chegar).",
        "مع الاسم الجمع يجوز ترك المصدر مفرداً أو تصريفه شخصياً (Vi os pássaros voar / voarem).",
      ],
      examples: [
        { target: "Ouvi-os discutir acaloradamente sobre a reforma.", ar: "سمعتهم يتناقشون بحماسة حول الإصلاح." },
        { target: "O diretor deixou os jornalistas entrarem na sala.", ar: "سمح المدير للصحفيين بالدخول إلى القاعة." },
      ],
      mistakes: [
        { wrong: "Deixei eles sair (في الكتابة المعيارية العليا).", right: "Deixei-os sair (أو Deixei que saíssem).", whyAr: "في الفصيح العالي يُستخدم الضمير المائل (os) أو جملة Subjuntivo." },
      ],
      quiz: [
        {
          promptAr: "اختر الضمير الفصيح بعد (fez + مصدر لازم):",
          promptTarget: "A notícia fê-___ chorar de alegria. (elas)",
          options: ["lhes", "elas", "las", "nos"],
          answerIndex: 2,
          explanationAr: "فعل fez ينتهي بـ z فتُحذف وتصبح as إلى las (fê-las).",
        },
      ],
    },
    {
      id: "pt-c2-convergencia-pt-br-norma",
      level: "C2",
      titleAr: "الفروق المعيارية الرفيعة بين البرتغالية الأوروبية والبرازيلية",
      titleTarget: "Divergências Normativas (PT-PT vs PT-BR)",
      summaryAr: "التمييز الدقيق في الإملاء والضمائر والتركيب بين المدرستين.",
      formulas: [
        { labelAr: "الحركة", pattern: "BR دارج: ir no / chegar em | المعيار المشترك: ir a / chegar a" },
        { labelAr: "الدمج الضميري", pattern: "PT-PT كلاسيكي: mo (me+o), lho (lhe+o) | BR معياري: o a ele" },
      ],
      explanationAr: [
        "تحافظ البرتغالية الأوروبية الكلاسيكية على دمج الضميرين مثل (Deu-lho ontem = أعطاه إياه أمس).",
        "بعد الاتفاق الإملائي المشترك بقيت فروق في اللكنة المغلقة مقابل المفتوحة (económico في لشبونة مقابل econômico في ساو باولو).",
      ],
      examples: [
        { target: "Ao chegar ao escritório, entreguei-lho pessoalmente.", ar: "عند الوصول إلى المكتب، سلمته إياه شخصياً (أسلوب أوروبي رفيع)." },
        { target: "Chegando ao escritório, entreguei o relatório a ele.", ar: "عند الوصول إلى المكتب، سلمت التقرير له (أسلوب برازيلي معياري)." },
      ],
      mistakes: [
        { wrong: "Vou no médico amanhã (في مقال رسمي).", right: "Vou ao médico amanhã.", whyAr: "المعيار المشترك يفرض حرف الجر a مع أفعال الحركة نحو وجهة." },
      ],
      quiz: [
        {
          promptAr: "ما تفكيك الضمير المدمج (mo) في: Ele deu-mo?",
          promptTarget: "اختر التفكيك الصحيح:",
          options: ["me + o", "me + nos", "mais + o", "meu + o"],
          answerIndex: 0,
          explanationAr: "يندمج غير المباشر me مع المباشر o ليصبحا mo.",
        },
      ],
    },
    {
      id: "pt-c2-subtilezas-lexico-sintaticas",
      level: "C2",
      titleAr: "دقائق الدلالة: Onde vs Aonde و À medida que vs Na medida em que",
      titleTarget: "Precisão Semântica e Expressões Acadêmicas",
      summaryAr: "إتقان الفروق التي يقع فيها حتى المتحدثون الأصليون في النصوص المحكمة.",
      formulas: [
        { labelAr: "المكان", pattern: "onde (سكون) · aonde (حركة بـ a مثل ir/chegar) · donde (من)" },
        { labelAr: "التدرج vs السبب", pattern: "à medida que (كلما تدرج) · na medida em que (بما أن / من حيث أن)" },
      ],
      explanationAr: [
        "لا تستخدم (onde) للأفكار المجردة والزمن، بل للأماكن المادية فقط! للأفكار والزمن استخدم (em que / no qual).",
        "انتبه للتعبير الجامد (haja vista = نظراً لـ)، ويبقى مفرداً أو يتبعه حرف الجر a دون تغيير صيغته.",
      ],
      examples: [
        { target: "Vivemos uma época em que (وليس onde!) a informação circula rápido.", ar: "نعيش حقبة تتدفق فيها المعلومات بسرعة." },
        { target: "À medida que o debate avançava, surgiam consensos.", ar: "كلما تقدم النقاش، برزت توافقات." },
      ],
      mistakes: [
        { wrong: "A situação onde nos encontramos é delicada.", right: "A situação em que nos encontramos é delicada.", whyAr: "كلمة situação حالة معنوية وليست مكاناً جغرافياً فلا تأخذ onde في الفصيح." },
      ],
      quiz: [
        {
          promptAr: "اختر التمييز الصحيح لمعنى «من حيث أن / بما أن»:",
          promptTarget: "A lei é eficaz ___ protege os direitos básicos.",
          options: ["à medida que", "na medida em que", "ao passo que", "aonde"],
          answerIndex: 1,
          explanationAr: "na medida em que تفيد التفسير أو الشرط السببي، بينما à medida que للتناسب التدريجي.",
        },
      ],
    },
  ],
};
