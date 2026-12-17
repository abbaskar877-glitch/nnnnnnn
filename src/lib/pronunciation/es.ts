import type { LanguagePronunciationCurriculum } from "./types";

export const ES_PRONUNCIATION: LanguagePronunciationCurriculum = {
  lang: "es",
  nameAr: "الإسبانية",
  nativeName: "Español",
  flag: "🇪🇸",
  dir: "ltr",
  overviewAr:
    "منهج قواعد النطق الإسباني (A1–C2): الصوائت الخمسة النقية، الحروف المركبة (ch, ll, rr, qu, gu)، تقلبات (c, g, z, j, ñ)، قانون النبر التلقائي والشدة المكتوبة، وتليين (b/d/g) والوصل (Sinalefa).",
  rules: [
    {
      id: "es-pron-a1-vowels",
      level: "A1",
      categoryTagAr: "الصوائت الصافية",
      titleAr: "الصوائت الخمسة الصافية (A, E, I, O, U)",
      titleTarget: "Las cinco vocales puras",
      summaryAr: "للإسبانية 5 صوائت ثابتة لا تتغير ولا تنزلق إلى شوا مثل الإنجليزية.",
      formulas: [
        { labelAr: "ثبات تام", pattern: "a /a/ | e /e/ | i /i/ | o /o/ | u /u/" },
      ],
      explanationAr: [
        "كل حرف علّة في الإسبانية له صوت واحد قصير وصافٍ أينما وقع في الكلمة.",
        "لا تمطّ الـ o لتصير (ou) ولا الـ e لتصير (ei)، ولا تبتلع الصائت غير المنبور إلى شوا.",
      ],
      soundCards: [
        { grapheme: "a / e / i", ipa: "/a/ /e/ /i/", arabicApprox: "فتحة صافية / إيه / إي", sampleWord: "mesa", sampleMeaningAr: "طاولة" },
        { grapheme: "o / u", ipa: "/o/ /u/", arabicApprox: "أو مدورة / أوو", sampleWord: "mundo", sampleMeaningAr: "عالم" },
      ],
      examples: [
        { target: "Ana toma una sopa caliente.", phonetic: "/ˈana ˈtoma ˈuna ˈsopa kaˈljente/", ar: "آنا تتناول حساءً ساخناً." },
      ],
      mistakes: [
        { wrong: "نطق amigo بصائت ضعيف في بدايتها مثل umigo", right: "amigo /aˈmiɣo/", whyAr: "يجب نطق الفتحة a بصفاء كامل في أول الكلمة." },
      ],
      quiz: [
        { promptAr: "كم عدد أصوات حروف العلّة الأساسية في الإسبانية؟", options: ["12 صوتاً", "5 أصوات ثابتة", "3 أصوات فقط", "8 أصوات"], answerIndex: 1, explanationAr: "كل حرف من الخمسة له صوت نقي ثابت." },
      ],
    },
    {
      id: "es-pron-a1-digraphs",
      level: "A1",
      categoryTagAr: "الحروف المركبة",
      titleAr: "الحروف المركبة الأساسية (ch, ll, rr, qu, gu, ñ)",
      titleTarget: "Dígrafos esenciales y la letra Ñ",
      summaryAr: "أشهر الحروف المركبة الإسبانية وحرف ñ ذو المدة النطقية المميزة.",
      formulas: [
        { labelAr: "المركبات", pattern: "ch → /tʃ/ (chico) | ll → /ʝ/ (calle) | rr → /r/ مشددة" },
        { labelAr: "u الصامتة", pattern: "que/qui → /ke, ki/ | gue/gui → /ɡe, ɡi/" },
        { labelAr: "ñ", pattern: "ñ → /ɲ/ (نيَ مدمجة: España, niño)" },
      ],
      explanationAr: [
        "الحرفان (ll) يُلفظان في معظم العالم الإسباني كصوت ياء مشددة أو جيم خفيفة /ʝ/ (llamar, lluvia, paella).",
        "في (que, qui) و(gue, gui)، حرف (u) صامت مهمته منع تليين c و g فقط! أما إذا كان فوقه نقطتان (ü) مثل (pingüino) فينطق /w/.",
        "التركيب (rr) راء مكررة قوية باللسان، و(ñ) تجمع النون بالياء في مقطع واحد.",
      ],
      soundCards: [
        { grapheme: "ll", ipa: "/ʝ/", arabicApprox: "ي مشددة", sampleWord: "llave", sampleMeaningAr: "مفتاح" },
        { grapheme: "qu+e/i", ipa: "/k/", arabicApprox: "ك (u صامتة)", sampleWord: "queso", sampleMeaningAr: "جبن" },
        { grapheme: "ñ", ipa: "/ɲ/", arabicApprox: "نيَ", sampleWord: "niño", sampleMeaningAr: "طفل" },
        { grapheme: "ch", ipa: "/tʃ/", arabicApprox: "تش", sampleWord: "noche", sampleMeaningAr: "ليل" },
      ],
      examples: [
        { target: "El niño quiere queso en la calle.", phonetic: "/el ˈniɲo ˈkjeɾe ˈkeso en la ˈkaʝe/", ar: "الطفل يريد جبناً في الشارع." },
      ],
      mistakes: [
        { wrong: "نطق u في quiero مثل كويرو", right: "quiero /ˈkjeɾo/", whyAr: "u في qui و que صامتة دائماً." },
      ],
      quiz: [
        { promptAr: "لماذا توضع النقطتان في كلمة vergüenza؟", options: ["لإسقاط g", "لكي يُنطق حرف u كواو /w/", "لتمديد e", "للمد الأنفي"], answerIndex: 1, explanationAr: "النقطتان (diéresis) تلغي صمت u بعد g." },
      ],
    },
    {
      id: "es-pron-a2-c-g-j-z",
      level: "A2",
      categoryTagAr: "تغيّر نطق الحرف",
      titleAr: "قواعد (C / G / Z / J) والفارق بين إسبانيا وأمريكا اللاتينية",
      titleTarget: "C, G, Z, J y distinción vs seseo",
      summaryAr: "حرف (j) يُنطق خاءً عربية واضحة، ومثله (g) قبل (e, i)، بينما (c/z) تختلف حسب المنطقة.",
      formulas: [
        { labelAr: "الجيم والخاء", pattern: "j + كل صائت → /x/ (خ) | g + e/i → /x/ | g + a/o/u → /ɡ/" },
        { labelAr: "C اللينة و Z", pattern: "c+e/i و z → /θ/ (ث بإسبانيا) أو /s/ (س بأمريكا اللاتينية)" },
      ],
      explanationAr: [
        "حرف (j) أينما وجد (jamón, mujer, reloj) وحرف (g) قبل (e, i) (gente, girar) ينطقان خاءً صريحة جميلة تناسب اللسان العربي.",
        "حرف (z) دائماً، و(c) قبل (e, i)، ينطقان ثاءً /θ/ في إسبانيا الوسطى والشمالية (casa vs caza)، وسيناً /s/ في أمريكا اللاتينية وجنوب إسبانيا (Seseo).",
      ],
      soundCards: [
        { grapheme: "j / ge / gi", ipa: "/x/", arabicApprox: "خ", sampleWord: "gente", sampleMeaningAr: "ناس" },
        { grapheme: "ce / ci / z", ipa: "/θ/ أو /s/", arabicApprox: "ث (إسبانيا) / س (أمريكا)", sampleWord: "ciudad", sampleMeaningAr: "مدينة" },
      ],
      examples: [
        { target: "La gente joven viaja al centro.", phonetic: "/la ˈxente ˈxoβen ˈbjaxa al ˈθentɾo/", ar: "الشباب يسافرون إلى وسط المدينة." },
      ],
      mistakes: [
        { wrong: "نطق j مثل جيم إنجليزية في trabajo", right: "trabajo /tɾaˈβaxo/", whyAr: "الـ j الإسبانية خاء حلقية وليست جيم." },
      ],
      quiz: [
        { promptAr: "كيف تنطق g في كلمة gigante؟", options: ["الاثنتان /ɡ/", "الأولى /x/ والثانية /ɡ/", "الأولى /ɡ/ والثانية /x/", "الاثنتان /dʒ/"], answerIndex: 1, explanationAr: "الأولى تليها i فتصير خاء، والثانية تليها a فتبقى /ɡ/." },
      ],
    },
    {
      id: "es-pron-a2-h-r-rr",
      level: "A2",
      categoryTagAr: "الراء والصمت",
      titleAr: "الهاء الصامتة دائماً (H) والفرق الحاسم بين R و RR",
      titleTarget: "La H muda y el contraste /ɾ/ vs /r/",
      summaryAr: "الـ H لا تُنطق قطّ، والراء المفردة نقرة واحدة، والمشددة أو الأولية تكرار قوي.",
      formulas: [
        { labelAr: "H صامتة", pattern: "h → Ø (hola=/ˈola/, alcohol=/alkoˈol/)" },
        { labelAr: "الراء", pattern: "r وسطى → نقرة /ɾ/ (pero) | rr أو #r → تكرير /r/ (perro, rosa)" },
      ],
      explanationAr: [
        "حرف (h) صامت تماماً في الإسبانية أينما ظهر (hola, hora, ahora, zanahoria) ما لم يسبقه c في التركيب (ch).",
        "التفريق بين الراء البسيطة (caro غالي) والراء المكررة (carro سيارة) أساسي جداً ويغير المعنى كلياً. وتأخذ الراء في أول الكلمة (rojo) أو بعد (l, n, s) النطق المكرر تلقائياً حتى لو كُتبت حرفاً واحداً.",
      ],
      soundCards: [
        { grapheme: "h", ipa: "Ø", arabicApprox: "صامتة تماماً", sampleWord: "hola", sampleMeaningAr: "مرحباً" },
        { grapheme: "-r- (مفردة)", ipa: "/ɾ/", arabicApprox: "نقرة لسان واحدة", sampleWord: "pero", sampleMeaningAr: "لكن", contrastWord: "perro", contrastMeaningAr: "كلب /r/" },
      ],
      examples: [
        { target: "Hola, el perro rojo corre por la hora.", phonetic: "/ˈola el ˈpero ˈroxo ˈkore poɾ la ˈoɾa/", ar: "مرحباً، الكلب الأحمر يجري منذ ساعة." },
      ],
      mistakes: [
        { wrong: "تساوي نطق pero و perro", right: "pero /ˈpeɾo/ vs perro /ˈpero/", whyAr: "تشديد الراء يغيّر 'لكن' إلى 'كلب'." },
      ],
      quiz: [
        { promptAr: "في أي موضع تُنطق الراء المفردة (r) مكررة بقوة مثل rr؟", options: ["بين صائتين", "في بداية الكلمة أو بعد n/l/s", "في نهاية الكلمة", "لا تُنطق مكررة أبداً"], answerIndex: 1, explanationAr: "في البداية مثل ratón أو بعد n مثل Enrique تُشدد تلقائياً." },
      ],
    },
    {
      id: "es-pron-b1-stress-rules",
      level: "B1",
      categoryTagAr: "قواعد النبر",
      titleAr: "قوانين النبر الثلاثة وعلامة الشدة (La Tilde)",
      titleTarget: "Reglas de acentuación y la tilde",
      summaryAr: "قواعد حسابية 100% تحدد أي مقطع يُنبر في كل كلمة إسبانية بلا أي استثناء!",
      formulas: [
        { labelAr: "منتهية بصائت/n/s", pattern: "النبر على المقطع قبل الأخير (CA-sa, ha-BLAN)" },
        { labelAr: "منتهية بساكن آخر", pattern: "النبر على المقطع الأخير (ha-BLAR, ciu-DAD)" },
        { labelAr: "وجود تيلدي (á/é)", pattern: "تُكسر القاعدة وتنبر مكان الشدة فقط (ca-FÉ, MÚ-si-ca)" },
      ],
      explanationAr: [
        "إذا انتهت الكلمة بـ (صائت، أو n، أو s) فالقاعدة أن يكون النبر على المقطع قبل الأخير: (pro-BLE-ma, es-tu-DIAN-tes).",
        "إذا انتهت بأي ساكن آخر (r, l, d, z...) ينتقل النبر للمقطع الأخير: (co-MER, es-pa-ÑOL, fe-LIZ).",
        "أي شذوذ عن القاعدتين تُوضع عليه شدة مكتوبة (tilde) مثل (médico, corazón, árbol) فتُغنيك تماماً عن التخمين!",
      ],
      soundCards: [
        { grapheme: "تنتهي بـ n/s/V", ipa: "Penúltima", arabicApprox: "نبر قبل الأخير", sampleWord: "hablan", sampleMeaningAr: "يتكلمون" },
        { grapheme: "تنتهي بساكن آخر", ipa: "Última", arabicApprox: "نبر الأخير", sampleWord: "hablar", sampleMeaningAr: "التكلم" },
        { grapheme: "Tilde (´)", ipa: "المشدد", arabicApprox: "نبر موقع العلامة", sampleWord: "café", sampleMeaningAr: "قهوة" },
      ],
      examples: [
        { target: "El médico inglés habló rápido en la ciudad.", phonetic: "/el ˈmeðiko inˈɡles aˈβlo ˈrapiðo en la θjuˈðað/", ar: "تحدث الطبيب الإنجليزي بسرعة في المدينة." },
      ],
      mistakes: [
        { wrong: "تجاهل الفرق بين hablo و habló", right: "HAb-lo (أتكلم) vs hab-LÓ (تكلمَ)", whyAr: "موضع النبر يغير الزمن من الحاضر إلى الماضي." },
      ],
      quiz: [
        { promptAr: "أين يقع النبر في كلمة universidad؟", options: ["u", "ni", "ver", "dad"], answerIndex: 3, explanationAr: "تنتهي بحرف d (ساكن غير n/s) ولا تملك tilde، فينبر المقطع الأخير." },
      ],
    },
    {
      id: "es-pron-b1-diphthongs-hiatus",
      level: "B1",
      categoryTagAr: "التقاء الصوائت",
      titleAr: "الالتحام (Diptongo) والانفصال (Hiato) في الصوائت",
      titleTarget: "Diptongos, triptongos e hiato",
      summaryAr: "التمييز بين الصائتين القويين (a, e, o) والضعيفين (i, u) لتحديد هل يُنطقان في مقطع واحد أم مقطعين.",
      formulas: [
        { labelAr: "التحام (مقطع 1)", pattern: "قوي (a,e,o) + ضعيف (i,u) أو ضعيف+ضعيف (tierra, ciudad)" },
        { labelAr: "انفصال (مقطعان)", pattern: "قوي + قوي (le-er) أو ضعيف مشدد (dí-a, pa-ís)" },
      ],
      explanationAr: [
        "الصوائت القوية هي (a, e, o) والضعيفة هي (i, u). التقاء قويين يفصلهما لمقطعين (ma-es-tro, po-e-ma).",
        "التقاء قوي وضعيف يدمجهما في مقطع واحد سريع (bue-no, ai-re)، إلا إذا وُضعت الشدة على الضعيف فينفصلان (Ma-rí-a, rí-o, a-hí).",
      ],
      soundCards: [
        { grapheme: "ia / ie / ue", ipa: "/ja / je / we/", arabicApprox: "مقطع واحد منزلق", sampleWord: "bueno", sampleMeaningAr: "جيد" },
        { grapheme: "ía / úa", ipa: "/ˈi.a / ˈu.a/", arabicApprox: "مقطعان منفصلان", sampleWord: "día", sampleMeaningAr: "يوم" },
      ],
      examples: [
        { target: "María tiene un buen viaje hoy.", phonetic: "/maˈɾi.a ˈtjene um bwen ˈbjaxe oi/", ar: "ماريا لديها رحلة جيدة اليوم." },
      ],
      mistakes: [
        { wrong: "نطق país كمقطع واحد (بايس)", right: "pa-ís /paˈis/", whyAr: "الشدة على í تفصله عن a في مقطعين." },
      ],
      quiz: [
        { promptAr: "كم مقطعاً في كلمة teatro؟", options: ["مقطعان", "ثلاثة مقاطع (te-a-tro)", "مقطع واحد", "أربعة مقاطع"], answerIndex: 1, explanationAr: "e و a صائتان قويان ينفصلان في مقطعين (hiato)." },
      ],
    },
    {
      id: "es-pron-b2-b-v-d-g-lenition",
      level: "B2",
      categoryTagAr: "التليين السياقي",
      titleAr: "قاعدة B=V والتليين الرخو لـ (B/V, D, G) بين الصوائت",
      titleTarget: "Igualdad de B/V y alófonos suaves [β, ð, ɣ]",
      summaryAr: "في الإسبانية، حرفا B و V لهما نفس الصوت تماماً! كما يتليّن (b, d, g) وسط الكلام.",
      formulas: [
        { labelAr: "تطابق تام", pattern: "b = v: شديدتان في البداية وبعد m/n (vino=/b/), ورخوتان وسط الصوائت /β/" },
        { labelAr: "تليين d/g", pattern: "V + d + V → /ð/ (ذ ناعمة: nada) | V + g + V → /ɣ/ (غ خفيفة: agua)" },
      ],
      explanationAr: [
        "أكبر مفاجأة للمتعلم أن (b) و(v) في الإسبانية لا يختلفان نهائياً؛ كلمة (vaca) و(baca) متطابقتان تماماً! لا تلمس أسنانك شفتك كما في الإنجليزية.",
        "بين صائتين، يتخلى اللسان والشفتان عن الإغلاق التام: فتصير (d) في (nada, ciudad, Madrid) تشبه الذال الخفيفة /ð/، وتصير (g) في (lago, amigo) كغين رقيقة /ɣ/.",
      ],
      soundCards: [
        { grapheme: "b / v (وسط)", ipa: "/β/", arabicApprox: "شفاه شبه مغلقة بلا إطباق", sampleWord: "lavabo", sampleMeaningAr: "مغسلة" },
        { grapheme: "d (وسط)", ipa: "/ð/", arabicApprox: "ذ ناعمة", sampleWord: "nada", sampleMeaningAr: "لا شيء" },
        { grapheme: "g (وسط)", ipa: "/ɣ/", arabicApprox: "غ لطيفة", sampleWord: "agua", sampleMeaningAr: "ماء" },
      ],
      examples: [
        { target: "Mi amigo vive todo el verano en Madrid.", phonetic: "/mi aˈmiɣo ˈβiβe ˈtoðo el βeˈɾano em maˈðɾið/", ar: "صديقي يعيش كل الصيف في مدريد." },
      ],
      mistakes: [
        { wrong: "نطق v في vamos كـ v إنجليزية /v/", right: "vamos /ˈbamos/", whyAr: "الـ v في الإسبانية شفوية كالباء، وليست أسنانية." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق الـ d الثانية في كلمة dedicado؟", options: ["صامتة", "/ð/ تشبه الذال اللطيفة", "/t/", "/d/ صلبة قوية"], answerIndex: 1, explanationAr: "لوقوعها بين صائتين تتلين إلى [ð]." },
      ],
    },
    {
      id: "es-pron-b2-n-assimilation",
      level: "B2",
      categoryTagAr: "إدغام النون",
      titleAr: "تكيّف حرف N قبل الشفتين والحلق (envío, un barco, cinco)",
      titleTarget: "Asimilación de la N ante consonantes",
      summaryAr: "تتغير نون آخر الكلمة ووسطها لتتشكل بمخرج الحرف التالي مباشرة.",
      formulas: [
        { labelAr: "أمام p/b/v", pattern: "n + p/b/v → /m/ (un vaso = umbaso)" },
        { labelAr: "أمام c/g/j", pattern: "n + k/g/x → /ŋ/ (cinco, tengo)" },
      ],
      explanationAr: [
        "كلمة (enviar) أو عبارة (un poco) و(en Madrid) تنقلب فيها الـ n تلقائياً لميم /m/.",
        "قبل الـ k أو g (banco, domingo, en casa) تتراجع النون لمؤخرة اللسان /ŋ/ كما في sing الإنجليزية دون إقفال.",
      ],
      soundCards: [
        { grapheme: "n + b/v/p", ipa: "/m/", arabicApprox: "م", sampleWord: "un poco", sampleMeaningAr: "قليلاً" },
        { grapheme: "n + c/g", ipa: "/ŋ/", arabicApprox: "ن خلفية", sampleWord: "cinco", sampleMeaningAr: "خمسة" },
      ],
      examples: [
        { target: "Tengo cinco minutos en un banco.", phonetic: "/ˈteŋɡo ˈθiŋko miˈnutos en um ˈbaŋko/", ar: "لديّ خمس دقائق في بنك." },
      ],
      mistakes: [
        { wrong: "إغلاق النون باللثة في un beso", right: "un beso /um ˈbeso/", whyAr: "الأسبانية تدغم النون بالميم قبل الباء." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق n في عبارة un perro؟", options: ["/n/", "/m/", "/ŋ/", "صامتة"], answerIndex: 1, explanationAr: "قبل الشفوية p تتحول النون إلى /m/." },
      ],
    },
    {
      id: "es-pron-c1-sinalefa",
      level: "C1",
      categoryTagAr: "الربط الصائتي",
      titleAr: "الربط السريع بين الكلمات (Enlace y Sinalefa)",
      titleTarget: "Sinalefa y enlace consonántico",
      summaryAr: "دمج الصائت النهائي بالصائت الابتدائي وتكوين مقطع واحد انسيابي في الجملة.",
      formulas: [
        { labelAr: "الـ Sinalefa", pattern: "V# + #V → مقطع مشترك (la amiga = laa-mi-ga, mi hermano = mier-ma-no)" },
        { labelAr: "متشابهان", pattern: "de España → d'España /desˈpaɲa/" },
      ],
      explanationAr: [
        "الجملة الإسبانية تنساب كسلسلة مقاطع متصلة بلا همزات قطع: فعبارة (va a hablar) تُسمع كألف واحدة ممدودة قليلاً (/baˈβlaɾ/).",
        "التقاء ساكن آخر الكلمة بصائت التالية ينقل الساكن فوراً (los amigos = lo-sa-mi-gos).",
      ],
      soundCards: [
        { grapheme: "V + V", ipa: "Sinalefa", arabicApprox: "انصهار في مقطع واحد", sampleWord: "mi amigo", sampleMeaningAr: "صديقي /mjaˈmiɣo/" },
      ],
      examples: [
        { target: "Mi hermana va a ir a España en agosto.", phonetic: "/mjeɾˈmana βaˈiɾ aesˈpaɲa enaˈɣosto/", ar: "أختي ستذهب إلى إسبانيا في أغسطس." },
      ],
      mistakes: [
        { wrong: "الفصل بهمزة قطع عند كل كلمة تبدأ بصائت", right: "los otros amigos /loˈsotɾosaˈmiɣos/", whyAr: "الهمزة غير موجودة في الوصل الإسباني." },
      ],
      quiz: [
        { promptAr: "ما ظاهرة دمج صائت آخر كلمة بصائت أول الكلمة التالية في الإسبانية؟", options: ["Auslaut", "Sinalefa", "Liaison", "Umlaut"], answerIndex: 1, explanationAr: "تُعرف بـ Sinalefa وهي سر سلاسة الإيقاع الإسباني." },
      ],
    },
    {
      id: "es-pron-c1-x-y-tl",
      level: "C1",
      categoryTagAr: "حالات خاصة",
      titleAr: "التغيرات المتقدمة لحرف (X) والياء المنفردة (Y) والعناقيد",
      titleTarget: "Pronunciación múltiple de X, Y y grupos cultos",
      summaryAr: "تعدد أصوات X بين /ks/ و /s/ و /x/ التاريخية في المكسيك، وقراءة ps/pt.",
      formulas: [
        { labelAr: "حالات X", pattern: "بين صائتين→/ks/ (examen) | أول الكلمة→/s/ (xilófono) | تاريخياً→/x/ (México)" },
        { labelAr: "بداية صامتة", pattern: "ps- → /s/ (psicología) | pt- → /t/" },
      ],
      explanationAr: [
        "في أسماء العلم المكسيكية مثل (México, Oaxaca, Texas بالإسبانية) يُنطق حرف x خاءً صريحة /ˈmexiko/ احتفاظاً بالإملاء القديم.",
        "في الكلمات العلمية مثل (psicología, pseudónimo) تسقط p الأولى غالباً في النطق الحديث لتُقرأ /sikoloˈxia/.",
      ],
      soundCards: [
        { grapheme: "X (أصلي)", ipa: "/ks/", arabicApprox: "كس", sampleWord: "éxito", sampleMeaningAr: "نجاح" },
        { grapheme: "X (تاريخي)", ipa: "/x/", arabicApprox: "خ", sampleWord: "México", sampleMeaningAr: "المكسيك" },
      ],
      examples: [
        { target: "El examen de psicología en México fue un éxito.", phonetic: "/el ekˈsamen de sikoloˈxi.a em ˈmexiko fwe un ˈeksito/", ar: "امتحان علم النفس في المكسيك كان ناجحاً." },
      ],
      mistakes: [
        { wrong: "نطق México مثل مكسيكو بالإنجليزية في حديث إسباني", right: "México /ˈmexiko/", whyAr: "تنطق خاءً في الإسبانية رغم كتابتها بالـ x." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق X في أول كلمة مثل xenofobia بالإسبانية؟", options: ["/z/", "/s/", "/x/", "/ks/"], answerIndex: 1, explanationAr: "تُنطق سيناً /s/ في بداية الكلمة." },
      ],
    },
    {
      id: "es-pron-c2-dialect-variation",
      level: "C2",
      categoryTagAr: "تنوع اللهجات",
      titleAr: "لهجات العالم الإسباني: الـ Yeísmo و Zheheísmo والأندلس",
      titleTarget: "Variación dialectal: Distinción, Seseo, Yeísmo y Aspiración",
      summaryAr: "فهم الفروق الصوتية الراقية بين القشتالية والمكسيك والأرجنتين (نطق ll/y كـ ش/ج) والكاريبي.",
      formulas: [
        { labelAr: "الأرجنتين/أوروغواي", pattern: "ll / y → /ʃ/ أو /ʒ/ (calle → cashe, yo → sho)" },
        { labelAr: "الكاريبي/الأندلس", pattern: "-s نهاية المقطع → /h/ خفيفة (más o menos → mah o menoh)" },
      ],
      explanationAr: [
        "في معظم الدول، اتحد صوتا (ll) و(y) في صوت /ʝ/ (Yeísmo). لكن في الأرجنتين وأوروغواي ينقلب كلاهما إلى /ʃ/ (شين) أو /ʒ/.",
        "في لهجات الكاريبي والأندلس تخفّ الـ s في آخر المقطع لتصبح هاءً لطيفة أو تسقط مع فتح الصائت قبلها.",
      ],
      soundCards: [
        { grapheme: "ll/y (ريو بلاتا)", ipa: "/ʃ/", arabicApprox: "ش (في الأرجنتين)", sampleWord: "lluvia", sampleMeaningAr: "مطر" },
      ],
      examples: [
        { target: "Yo me llamo Lucía y vivo en Buenos Aires.", phonetic: "/ʃo me ˈʃamo luˈsia i ˈβiβo em ˈbwenoh ˈaiɾeh/", ar: "اسمي لوسيا وأعيش في بوينس آيرس." },
      ],
      mistakes: [
        { wrong: "الخلط بين الثاء في إسبانيا والسين في أمريكا دون اتساق", right: "التزم بنظام واحد واضح (قشتالي أو أمريكي)", whyAr: "الاتساق الصوتي يمنح متحدث المستوى المتقدم هوية لغوية رصينة." },
      ],
      quiz: [
        { promptAr: "بماذا تتميز لهجة بوينس آيرس في نطق كلمتي yo و calle؟", options: ["حذف الياء", "قلبهما لصوت /ʃ/ أو /ʒ/", "قلبهما لخاء", "إظهار ثاء"], answerIndex: 1, explanationAr: "تُعرف بـ Sheísmo / Zheheísmo." },
      ],
    },
    {
      id: "es-pron-c2-intonation-questions",
      level: "C2",
      categoryTagAr: "التنغيم المتقن",
      titleAr: "الإيقاع المقطعي والتنغيم في الاستفهام والتعجب (¿...؟)",
      titleTarget: "Ritmo silábico y curvas entonativas",
      summaryAr: "بما أن الإسبانية تحافظ على ترتيب الكلمات في السؤال والخبر، فالنغمة الصاعدة هي أداة التفريق الأساسية.",
      formulas: [
        { labelAr: "خبر vs سؤال", pattern: "Llegas hoy ↘ (خبر) vs ¿Llegas hoy? ↗ (استفهام بنعم/لا)" },
        { labelAr: "سؤال بأداة", pattern: "¿Qué quieres? ↗↘ (قمة عالية على أداة الاستفهام ثم هبوط)" },
      ],
      explanationAr: [
        "في جمل مثل (Tienes tiempo) و(¿Tienes tiempo?)، الحروف متطابقة تماماً ولا يميز السؤال إلا القفزة الصاعدة في نهاية الجملة.",
        "الإيقاع الإسباني متساوي المقاطع (Syllable-timed): حافظ على وضوح كل مقطع ولا تسرع على حساب بلع الصوائت الوسطى.",
      ],
      soundCards: [
        { grapheme: "¿...?", ipa: "↗ (نهائي)", arabicApprox: "ارتفاع نغمي واضح", sampleWord: "¿Vienes?", sampleMeaningAr: "هل ستأتي؟" },
      ],
      examples: [
        { target: "¿Sabes dónde está el libro? — Sí, está ahí.", phonetic: "/ˈsaβez ˈdonde esˈta el ˈliβɾo | si esˈta aˈi/", ar: "هل تعرف أين الكتاب؟ — نعم، إنه هناك." },
      ],
      mistakes: [
        { wrong: "خفض الصوت آخر سؤال نعم/لا", right: "رفع الطبقة بوضوح على آخر مقطع من السؤال", whyAr: "بدون الارتفاع النغمي يُفهم السؤال كجملة خبرية." },
      ],
      quiz: [
        { promptAr: "كيف تُميز شفهياً بين Tú trabajas aquí و ¿Tú trabajas aquí?؟", options: ["بتغيير الفعل", "بارتفاع النغمة في نهاية الجملة للاستفهام", "بإضافة do", "بتبديل الضمير"], answerIndex: 1, explanationAr: "التنغيم الصاعد هو العلامة الحاسمة في سؤال نعم/لا." },
      ],
    },
  ],
};
