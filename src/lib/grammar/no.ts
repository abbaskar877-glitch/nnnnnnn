import type { LanguageGrammarCurriculum } from "./types";

export const NO_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "no",
  nameAr: "النرويجية",
  nativeName: "Norsk",
  flag: "🇳🇴",
  dir: "ltr",
  overviewAr:
    "منهج قواعد النرويجية (Bokmål) الكامل من A1 إلى C2: قاعدة الفعل في الموضع الثاني (V2-regelen)، الأجناس الثلاثة وأدوات التعريف الملحقة بنهاية الاسم (-en / -a / -et)، الأفعال في الحاضر بلا تصريف شخصي (-r)، النفي مع ikke، ضمائر التملك الانعكاسية (sin / si / sitt / sine)، صيغ الأمر والماضي والمستقبل، المبني للمجهول بـ -s و bli، وأسلوب الكتابة الرسمية والأمثال النرويجية.",
  rules: [
    // ==================== A1 ====================
    {
      id: "no-a1-v2-word-order",
      level: "A1",
      titleAr: "قاعدة V2 (الفعل المصرف في الموضع الثاني دائماً)",
      titleTarget: "V2-regelen i helsetninger",
      summaryAr: "القاعدة الذهبية في الجملة الخبرية النرويجية: الفعل المصرف يأتي ثانياً دائماً، حتى لو بدأت الجملة بالزمان أو المكان!",
      formulas: [
        { labelAr: "ترتيب عادي", pattern: "فاعل + فعل مصرف + باقي الجملة (Jeg bor i Oslo)" },
        { labelAr: "بداية بظرف زمان/مكان (القلب)", pattern: "ظرف + فعل مصرف + فاعل + باقي الجملة (I dag bor jeg i Oslo)" },
      ],
      explanationAr: [
        "إذا بدأت الجملة الخبرية بالفاعل، يكون الفعل ثانياً بشكل طبيعي. أما إذا قدّمت ظرف زمان أو مكان أو مفعولاً إلى الموضع الأول للتركيز، فلا يجوز أن يظل الفاعل قبل الفعل؛ بل يُقلب الفاعل ليأتي بعد الفعل مباشرة.",
        "هذه القاعدة تشترك فيها النرويجية مع السويدية والدنماركية والألمانية، وهي أهم قاعدة يجب إتقانها منذ الأسبوع الأول.",
      ],
      examples: [
        { target: "Jeg snakker norsk hver dag.", ar: "أنا أتحدث النرويجية كل يوم.", noteAr: "الفاعل أولاً ثم الفعل snakker ثانياً." },
        { target: "Hver dag snakker jeg norsk.", ar: "كل يوم أتحدثُ النرويجية.", noteAr: "تقدّم الظرف Hver dag فتبعَه الفعل snakker مباشرة ثم الفاعل jeg." },
      ],
      mistakes: [
        { wrong: "I morgen jeg reiser til Bergen.", right: "I morgen reiser jeg til Bergen.", whyAr: "عند البدء بـ I morgen يجب أن يحتل الفعل reiser الموضع الثاني قبل الفاعل." },
      ],
      quiz: [
        {
          promptAr: "أي جملة صحيحة عند البدء بـ Nå (الآن)؟",
          options: ["Nå drikker vi kaffe.", "Nå vi drikker kaffe.", "Vi nå drikker kaffe.", "Drikker nå vi kaffe."],
          answerIndex: 0,
          explanationAr: "طبقاً لقاعدة V2، يأتي الفعل المصرف drikker ثانياً بعد الظرف Nå مباشرة.",
        },
      ],
    },
    {
      id: "no-a1-three-genders-definite-suffix",
      level: "A1",
      titleAr: "الأجناس الثلاثة وأدوات التنكير والتعريف الملحقة",
      titleTarget: "Substantiv: kjønn, ubestemt og bestemt form",
      summaryAr: "في البوكمول ثلاثة أجناس (مذكر en، مؤنث ei/en، محايد et)، وأداة التعريف لا تسبق الاسم بل تلحق آخره!",
      formulas: [
        { labelAr: "المذكر (Hankjønn)", pattern: "en gutt (ولد) ← gutten (الولد) ← gutter (أولاد) ← guttene (الأولاد)" },
        { labelAr: "المؤنث (Hunkjønn)", pattern: "ei jente / en jente ← jenta (البنت) ← jenter ← jentene" },
        { labelAr: "المحايد (Intetkjønn)", pattern: "et hus (بيت) ← huset (البيت) ← hus (بيوت بلا نهاية!) ← husene" },
      ],
      explanationAr: [
        "في النرويجية (Bokmål)، يجوز مع معظم الأسماء المؤنثة استخدام (en) في التنكير أو (ei)، ولكن في التعريف كثير من الأسماء اليومية مثل jenta و boka و døra تفضل لاحقة (-a).",
        "الأسماء المحايدة ذات المقطع الواحد مثل hus و barn و bord لا تأخذ (-er) في الجمع النكرة بل تبقى كما هي: et hus (بيت)، to hus (بيتان).",
      ],
      table: {
        titleAr: "تصريف الأسماء في الأجناس الثلاثة",
        headers: ["الجنس", "نكرة مفرد", "معرفة مفرد", "نكرة جمع", "معرفة جمع"],
        rows: [
          ["مذكر", "en bil", "bilen", "biler", "bilene"],
          ["مؤنث", "ei bok", "boka", "bøker", "bøkene"],
          ["محايد", "et eple", "eplet", "epler", "eplene"],
          ["محايد (مقطع واحد)", "et år", "året", "år", "årene"],
        ],
      },
      examples: [
        { target: "Bilen står utenfor huset.", ar: "السيارة واقفة خارج البيت." },
        { target: "Jeg leser boka på toget.", ar: "أقرأ الكتاب في القطار." },
      ],
      mistakes: [
        { wrong: "Jeg har to huser.", right: "Jeg har to hus.", whyAr: "الاسم المحايد ذو المقطع الواحد (hus) لا يأخذ -er في الجمع النكرة." },
      ],
      quiz: [
        {
          promptAr: "كيف نقول (البيت) إذا كان البيت et hus؟",
          options: ["huset", "husen", "husa", "en hus"],
          answerIndex: 0,
          explanationAr: "الاسم المحايد et hus تُنقل أداته (-et) إلى نهايته فيصبح huset.",
        },
      ],
    },
    {
      id: "no-a1-present-tense-no-conjugation",
      level: "A1",
      titleAr: "الزمن الحاضر السهل (نهاية -r موحدة لكل الضمائر)",
      titleTarget: "Presens uten personbøying",
      summaryAr: "لا يتغير الفعل النرويجي أبداً باختلاف الفاعل! صيغة الحاضر الواحدة تصلح لـ jeg و du و han و vi و de.",
      formulas: [
        { labelAr: "القاعدة العامة", pattern: "المصدر (å + verb) ← احذف å وأضف -r (å snakke → snakker)" },
        { labelAr: "الأفعال الشاذة الأساسية", pattern: "å være → er (يكون) · å gjøre → gjør · å vite → vet · å si → sier" },
      ],
      explanationAr: [
        "بخلاف العربية أو الفرنسية أو الألمانية، في النرويجية شكل واحد للفعل في الحاضر يغطي كل الضمائر: jeg bor, du bor, hun bor, vi bor, dere bor, de bor.",
        "يُستخدم الحاضر للتعبير عن العادات والحقائق الجارية، وكثيراً ما يدل على المستقبل القريب إذا اقترن بظرف زمان: Jeg reiser i morgen (سأسافر غداً).",
      ],
      examples: [
        { target: "Vi spiser middag klokka seks.", ar: "نحن نتناول العشاء الساعة السادسة." },
        { target: "Hun vet ikke hvor han er.", ar: "هي لا تعرف أين هو." },
      ],
      mistakes: [
        { wrong: "Vi snakkers norsk.", right: "Vi snakker norsk.", whyAr: "الفعل لا يأخذ أي لاحقة جمع مثل -s أو -er؛ snakker صالحة للجمع والمفرد." },
      ],
      quiz: [
        {
          promptAr: "ما صيغة الحاضر الصحيحة من الفعل å være (يكون) مع الضمير de (هم)؟",
          options: ["de er", "de værer", "de var", "de ærer"],
          answerIndex: 0,
          explanationAr: "حاضر å være هو er دائماً لجميع الضمائر.",
        },
      ],
    },
    {
      id: "no-a1-pronouns-and-ikke",
      level: "A1",
      titleAr: "الضمائر الشخصية وأداة النفي ikke",
      titleTarget: "Personlige pronomen og nektingsadverbet ikke",
      summaryAr: "تقع كلمة ikke بعد الفعل المصرف في الجملة الرئيسية، أو بعد الفاعل إذا حدث قلب للترتيب.",
      formulas: [
        { labelAr: "ترتيب النفي العادي", pattern: "فاعل + فعل مصرف + ikke + باقي الجملة" },
        { labelAr: "بعد القلب أو في السؤال", pattern: "ظرف / أداة سؤال + فعل + فاعل + ikke" },
      ],
      explanationAr: [
        "الضمائر في حالة الرفع (Subjekt) هي: jeg (أنا)، du (أنت)، han (هو)، hun (هي)، den/det (هو/هي لغير العاقل)، vi (نحن)، dere (أنتم)، de (هم). وفي حالة النصب/الجر (Objekt): meg, deg, ham/han, henne, den/det, oss, dere, dem.",
        "كلمة ikke تنفي الفعل بأسلوب مباشر وسهل وتأتي بعد الفعل الأول المصرف في الجملة الرئيسية، لكن انتبه لعدم وضعها قبل الفعل المصرف في الجمل البسيطة.",
      ],
      examples: [
        { target: "Jeg forstår ikke hva du sier.", ar: "أنا لا أفهم ما تقوله." },
        { target: "Kjenner du dem?", ar: "هل تعرفهم؟" },
      ],
      mistakes: [
        { wrong: "Jeg ikke forstår.", right: "Jeg forstår ikke.", whyAr: "في الجملة الرئيسية تأتي ikke بعد الفعل المصرف forstår لا قبله." },
      ],
      quiz: [
        {
          promptAr: "اختر الترتيب الصحيح لجملة: (اليوم لا أعمل):",
          options: ["I dag jobber jeg ikke.", "I dag jeg ikke jobber.", "I dag ikke jobber jeg.", "Jeg i dag ikke jobber."],
          answerIndex: 0,
          explanationAr: "الظرف أولاً، الفعل jobber ثانياً (V2)، الفاعل jeg ثالثاً، ثم ikke.",
        },
      ],
    },
    {
      id: "no-a1-questions-wh-and-yesno",
      level: "A1",
      titleAr: "صياغة الأسئلة: أسئلة نعم/لا وأدوات الاستفهام (Hv-ord)",
      titleTarget: "Spørresetninger og spørreord",
      summaryAr: "لا تحتاج النرويجية إلى فعل مساعد مثل do في الإنجليزية؛ فقط ابدأ بالفعل المصرف للسؤال بـ نعم/لا!",
      formulas: [
        { labelAr: "سؤال نعم/لا", pattern: "فعل مصرف + فاعل + ...؟ (Snakker du norsk?)" },
        { labelAr: "سؤال بأداة استفهام", pattern: "Hv-ord + فعل مصرف + فاعل ...؟ (Hvor bor du?)" },
      ],
      explanationAr: [
        "أهم أدوات الاستفهام تبدأ غالباً بحرفي hv (ولا يُنطق حرف h قبل v!): hva (ماذا)، hvem (مَن)، hvor (أين)، når (متى - لا تبدأ بـ hv)، hvordan (كيف)، hvorfor (لماذا)، hvilken/hvilket/hvilke (أيّ).",
        "لاحظ أن hvilken تتبع جنس وعدد الاسم الذي تسأل عنه: hvilken bil (أي سيارة - مذكر)، hvilket hus (أي بيت - محايد)، hvilke bøker (أي كتب - جمع).",
      ],
      examples: [
        { target: "Kommer du fra Syria eller Irak?", ar: "هل أنت من سوريا أم العراق؟" },
        { target: "Hvorfor lærer du norsk?", ar: "لماذا تتعلم النرويجية؟" },
      ],
      mistakes: [
        { wrong: "Hvor du bor?", right: "Hvor bor du?", whyAr: "يجب تقديم الفعل المصرف bor على الفاعل du مباشرة بعد أداة الاستفهام." },
      ],
      quiz: [
        {
          promptAr: "كيف تسأل: (متى يغادر القطار؟) باستخدام toget (القطار) و går (يغادر)؟",
          options: ["Når går toget?", "Når toget går?", "Hvor går toget?", "Går når toget?"],
          answerIndex: 0,
          explanationAr: "نستخدم Når للسؤال عن الزمن ثم الفعل går ثم الفاعل toget.",
        },
      ],
    },
    // ==================== A2 ====================
    {
      id: "no-a2-past-preteritum",
      level: "A2",
      titleAr: "الماضي البسيط (Preteritum) للأفعال القياسية والشاذة",
      titleTarget: "Preteritum (fortid)",
      summaryAr: "يُستخدم الماضي البسيط للحديث عن حدث وقع وانتهى في وقت محدد في الماضي (i går، i fjor).",
      formulas: [
        { labelAr: "المجموعة 1 (نهاية -et)", pattern: "جذر ينتهي بحرفين ساكنين أو t/d ← -et (å jobbe → jobbet · å snakke → snakket)" },
        { labelAr: "المجموعة 2 (نهاية -te)", pattern: "جذر ينتهي بساكن مفرد ← -te (å lese → leste · å spise → spiste)" },
        { labelAr: "المجموعة 3 و 4 (-de / -dde)", pattern: "å prøve → prøvde · å bo → bodde" },
      ],
      explanationAr: [
        "تنقسم الأفعال القياسية (Svake verb) في النرويجية إلى أربع مجموعات واضحة بحسب نهاية جذرها الصوتي.",
        "أما الأفعال القوية/الشاذة (Sterke verb) فلا تأخذ لاحقة بل يتغير حرف العلة في جذرها: å gå → gikk (ذهب)، å se → så (رأى)، å skrive → skrev (كتب)، å ta → tok (أخذ)، å drikke → drakk (شرب).",
      ],
      examples: [
        { target: "I går kjøpte jeg ny telefon og snakket med familien.", ar: "أمس اشتريتُ هاتفاً جديداً وتحدثتُ مع العائلة." },
        { target: "Vi bodde i Trondheim i to år.", ar: "عشنا في تروندهايم لمدة سنتين." },
      ],
      mistakes: [
        { wrong: "Jeg gådde på kino i går.", right: "Jeg gikk på kino i går.", whyAr: "الفعل å gå فعل قوي وماضيه gikk وليس gådde." },
      ],
      quiz: [
        {
          promptAr: "ما صيغة الماضي من الفعل å bo (يسكن)؟",
          options: ["bodde", "bote", "bot", "bode"],
          answerIndex: 0,
          explanationAr: "الأفعال القصيرة المنتهية بحرف علة مشبع غالباً ما تضيف -dde مثل bo → bodde و tro → trodde.",
        },
      ],
    },
    {
      id: "no-a2-present-perfect-har-plus-participle",
      level: "A2",
      titleAr: "الماضي التام / المضارع التام (Presens perfektum)",
      titleTarget: "Presens perfektum: har + perfektum partisipp",
      summaryAr: "نستخدم har + اسم المفعول عندما لا نحدد وقتاً ماضياً معيناً، أو عندما يكون للحدث أثر أو امتداد للحاضر.",
      formulas: [
        { labelAr: "التركيب القياسي", pattern: "فاعل + har + perfektum partisipp (Jeg har spist = لقد أكلت)" },
        { labelAr: "مقارنة بين الزمنين", pattern: "I fjor besøkte jeg Paris (وقت محدد) ↔ Jeg har besøkt Paris (خبرة حياتية بلا وقت محدد)" },
      ],
      explanationAr: [
        "على عكس بعض لغات أوروبا الوسطى، تستخدم النرويجية الفعل المساعد (har) مع كل الأفعال تقريباً حتى أفعال الحركة (Jeg har gått / Jeg har reist).",
        "إذا ذكرتَ ظرفاً ماضياً منتهياً مثل (i går = أمس، i 2020) وجب استخدام Preteritum، وإذا قلت (aldri = أبداً، ofte = غالباً، allerede = بالفعل، siden = منذ) فغالباً تستخدم Presens perfektum.",
      ],
      examples: [
        { target: "Har du noen gang vært i Nord-Norge?", ar: "هل سبق لك أن زرتَ شمال النرويج؟" },
        { target: "Jeg har bodd her siden august.", ar: "أعيش هنا منذ أغسطس (وما زلت)." },
      ],
      mistakes: [
        { wrong: "Jeg har bodd i Oslo i 2019.", right: "Jeg bodde i Oslo i 2019.", whyAr: "تحديد سنة ماضية منتهية (i 2019) يفرض استخدام الماضي البسيط Preteritum." },
      ],
      quiz: [
        {
          promptAr: "اختر الزمن الصحيح مع كلمة (aldri = أبداً): Jeg ___ aldri ___ sushi.",
          options: ["har / spist", "er / spist", "har / spiste", "skal / spist"],
          answerIndex: 0,
          explanationAr: "الخبرة العامة مع aldri تأخذ har + اسم المفعول (spist).",
        },
      ],
    },
    {
      id: "no-a2-modal-verbs",
      level: "A2",
      titleAr: "الأفعال الناقصة (Modalverb): vil, skal, kan, må, bør",
      titleTarget: "Modalverb + infinitiv uten «å»",
      summaryAr: "الفعل التالي للفعل الناقص يأتي في المصدر مجرداً دائماً من أداة المصدر (å)!",
      formulas: [
        { labelAr: "التركيب", pattern: "فاعل + فعل ناقص + مصدر بدون å (Jeg må jobbe i dag)" },
        { labelAr: "المعاني الأساسية", pattern: "kan (يستطيع) · må (يجب) · skal (سوف/نية) · vil (يريد) · bør (ينبغي)" },
      ],
      explanationAr: [
        "انتبه للفرق بين (skal) و (vil): فـ skal يدل على خطة أو قرار مستقبلي أو التزام (Jeg skal reise i morgen = سأسافر غداً)، بينما vil يدل على الرغبة (Jeg vil ha kaffe = أريد قهوة).",
        "إذا وضعتَ ikke في جملة فيها فعل ناقص، تقع ikke بين الفعل الناقص والفعل الرئيسي: Du må ikke røyke her (يُمنع التدخين هنا — لاحظ أن må ikke معناها ممنوع، أما trenger ikke فمعناها لا داعي/ليس ضرورياً).",
      ],
      examples: [
        { target: "Kan du hjelpe meg litt?", ar: "هل يمكنك مساعدتي قليلاً؟" },
        { target: "Du trenger ikke å betale nå, men du må ikke glemme fakturaen.", ar: "لست مضطراً للدفع الآن، لكن يجب ألا تنسى الفاتورة." },
      ],
      mistakes: [
        { wrong: "Jeg kan å svømme.", right: "Jeg kan svømme.", whyAr: "بعد الأفعال الناقصة (kan, må, skal, vil, bør) تُحذف å دائماً." },
      ],
      quiz: [
        {
          promptAr: "ماذا تعني جملة: (Du må ikke parkere her)؟",
          options: ["ممنوع عليك الركن هنا", "لا يلزمك الركن هنا", "تستطيع الركن هنا", "ربما تركن هنا"],
          answerIndex: 0,
          explanationAr: "النفي må ikke في النرويجية يفيد التحريم والمنع، عكس trenger ikke (لا يلزم).",
        },
      ],
    },
    {
      id: "no-a2-adjectives-indefinite-definite",
      level: "A2",
      titleAr: "مطابقة الصفة للجنس والجمع والتعريف (القاعدة المزدوجة)",
      titleTarget: "Adjektivbøying og dobbel bestemmelse",
      summaryAr: "تتغير نهاية الصفة حسب جنس الاسم النكرة، وتأخذ -e مع الجمع ومع التعريف، وتفرض وجود أداة قبلها في التعريف!",
      formulas: [
        { labelAr: "النكرة", pattern: "en stor bil (مذكر/مؤنث: بلا تغيير) · et stort hus (محايد: +t) · store biler/hus (جمع: +e)" },
        { labelAr: "التعريف المزدوج (Dobbel bestemmelse)", pattern: "den/det/de + صفة(-e) + اسم(-en/-a/-et/-ene)" },
      ],
      explanationAr: [
        "النرويجية تتميز عن الدنماركية بظاهرة (التعريف المزدوج): عندما تصف اسماً معرفاً، تضع قبله أداة تعريف للصفة (den للمذكر/المؤنث، det للمحايد، de للجمع)، وتلحق -e بالصفة، وتُبقي لاحقة التعريف في آخر الاسم أيضاً: den store bilen (السيارة الكبيرة)، det røde huset (البيت الأحمر).",
        "بعض الصفات تنتهي أصلاً بحرف علة أو -sk فلا تأخذ -t في المحايد أحياناً (مثل norsk → et norsk ord) بينما صفات مثل ny/blå تأخذ -tt في المحايد (et nytt hus).",
      ],
      examples: [
        { target: "De har kjøpt et nytt, fint bord.", ar: "لقد اشتروا طاولة جديدة وجميلة." },
        { target: "Den nye læreren er veldig hyggelig.", ar: "المعلم الجديد لطيف جداً." },
      ],
      mistakes: [
        { wrong: "Den stor bil er min.", right: "Den store bilen er min.", whyAr: "التعريف المزدوج يتطلب -e على الصفة (store) ولاحقة التعريف على الاسم (bilen)." },
      ],
      quiz: [
        {
          promptAr: "كيف نقول: (البيت الكبير) باستخدام stor و hus (محايد)؟",
          options: ["det store huset", "det stort huset", "stor huset", "den store hus"],
          answerIndex: 0,
          explanationAr: "المحايد المعرّف يأخذ det + الصفة بلاحقة -e (store) + الاسم بلاحقة التعريف (huset).",
        },
      ],
    },
    {
      id: "no-a2-possessives-placement",
      level: "A2",
      titleAr: "ضمائر الملكية وطريقتا وضعها قبل الاسم أو بعده",
      titleTarget: "Eiendomsord (possessiver)",
      summaryAr: "الأكثر شيوعاً في النرويجية وضع ضمير الملكية بعد الاسم المعرّف (bilen min)، ويجوز وضعه قبله مع اسم نكرة للتوكيد (min bil).",
      formulas: [
        { labelAr: "الترتيب الطبيعي الأكثر شيوعاً", pattern: "الاسم المعرّف + ضمير الملكية (bilen min · huset mitt · vennene mine)" },
        { labelAr: "ترتيب التوكيد", pattern: "ضمير الملكية + الاسم النكرة (min bil · mitt hus · mine venner)" },
      ],
      explanationAr: [
        "ضمائر الملكية تتطابق مع جنس المملوك وعدده في المتكلم والمخاطب: min / mi / mitt / mine (لي)، din / di / ditt / dine (لك)، vår / vårt / våre (لنا).",
        "أما ضمائر الغائب (hans له، hennes لها، deres لهم/لكنّ) فلا تتغير نهايتها أبداً.",
      ],
      examples: [
        { target: "Hvor er nøklene mine?", ar: "أين مفاتيحي؟" },
        { target: "Dette er mitt rom, og det er hennes rom.", ar: "هذه غرفتي (بتوكيد)، وتلك غرفتها." },
      ],
      mistakes: [
        { wrong: "Jeg elsker min bilen.", right: "Jeg elsker bilen min (أو min bil).", whyAr: "الاسم بعد ضمير الملكية يكون نكرة (min bil)، والاسم قبل ضمير الملكية يكون معرفاً (bilen min)." },
      ],
      quiz: [
        {
          promptAr: "اختر التركيب الطبيعي الصحيح لـ (كتابي) إذا كان et bok/ei bok (مؤنث):",
          options: ["boka mi", "bok mi", "min boka", "mitt boka"],
          answerIndex: 0,
          explanationAr: "يأتي الاسم معرفاً (boka) متبوعاً بضمير الملكية المؤنث (mi)، أو m/f المشترك min ← boken min.",
        },
      ],
    },
    // ==================== B1 ====================
    {
      id: "no-b1-reflexive-possessive-sin",
      level: "B1",
      titleAr: "ضمير الملكية الانعكاسي sin / si / sitt / sine مقابل hans/hennes/deres",
      titleTarget: "Refleksivt eiendomsord: sin vs. hans / hennes / deres",
      summaryAr: "التمييز الأهم لرفع مستواك إلى B1: إذا عادت الملكية على فاعل الجملة نفسه نستخدم sin/sitt/sine؛ وإذا عادت على شخص آخر نستخدم hans/hennes/deres.",
      formulas: [
        { labelAr: "تعود للفاعل (انعكاسي)", pattern: "Ali elsker kona si (علي يحب زوجته — زوجة علي نفسه)" },
        { labelAr: "تعود لشخص غير الفاعل", pattern: "Ali møtte broren hans (علي قابل أخاه — أخا رجلٍ آخر!)" },
      ],
      explanationAr: [
        "أكبر خطأ يقع فيه متعلمو النرويجية هو الخلط بين sin و hans/hennes. فكّر دائماً: هل المالك هو فاعل الفعل؟ إذا كان نعم، فاستخدم sin (مذكر)، si (مؤنث)، sitt (محايد)، sine (جمع).",
        "انتبه: sin لا تأتي أبداً جزءاً من الفاعل نفسه! فلا نقول *Sin bil er rød، بل Hans bil er rød.",
      ],
      examples: [
        { target: "Sara tok med seg passet sitt til flyplassen.", ar: "أخذت سارة جواز سفرها (هي) معها إلى المطار." },
        { target: "Sara tok passet hennes.", ar: "أخذت سارة جواز سفرها (جواز فتاة أخرى!)." },
      ],
      mistakes: [
        { wrong: "Han bor sammen med foreldrene hans (بمعنى والديه هو).", right: "Han bor sammen med foreldrene sine.", whyAr: "بما أن الوالدين والدا الفاعل نفسه (Han)، يجب استخدام sine للجمع." },
      ],
      quiz: [
        {
          promptAr: "في جملة: (De vasker bilen ___) بمعنى يغسلون سيارتهم هم، ماذا نختار؟",
          options: ["sin", "deres", "sitt", "sine"],
          answerIndex: 0,
          explanationAr: "بما أن المالك هم الفاعل De والمملوك bilen مفرد مذكر، نستخدم sin.",
        },
      ],
    },
    {
      id: "no-b1-subordinate-clauses-word-order",
      level: "B1",
      titleAr: "الجمل الفرعية (Leddsetninger) وتقدُّم ikke على الفعل",
      titleTarget: "Ordstilling i leddsetninger (Subjunksjon + Subjekt + Ikke + Verb)",
      summaryAr: "في الجمل الفرعية بعد at و fordi و hvis و som، تنكسر قاعدة V2 وتقف كلمة ikke أو alltid قبل الفعل المصرف!",
      formulas: [
        { labelAr: "ترتيب الجملة الفرعية الثابت", pattern: "أداة ربط (at / fordi / hvis) + فاعل + ظرف جملة (ikke/alltid) + فعل مصرف" },
        { labelAr: "تقدّم الجملة الفرعية على الرئيسية", pattern: "Hvis det regner, tar vi bussen. (الفعل الرئيسي tar بعد الفاصلة مباشرة طبقاً لـ V2!)" },
      ],
      explanationAr: [
        "إذا حفظت فرقاً واحداً بين الجملة الرئيسية والفرعية فهو موقع (ikke / alltid / aldri / kanskje): في الرئيسية تأتي بعد الفعل (Jeg kommer ikke)، وفي الفرعية تأتي قبل الفعل (fordi jeg ikke kommer).",
        "وإذا بدأتَ جملتك كلها بجملة فرعية (مثل: Hvis du vil...) فالجملة الفرعية كلها تحتل الموضع الأول، لذا يجب أن تبدأ الجملة الرئيسية بعدها بالفعل مباشرة.",
      ],
      examples: [
        { target: "Hun sa at hun ikke kunne komme i dag.", ar: "قالت إنها لم تستطع الحضور اليوم." },
        { target: "Fordi bussen aldri kommer i tide, går jeg til fots.", ar: "لأن الحافلة لا تأتي في موعدها أبداً، أمشي على قدمي." },
      ],
      mistakes: [
        { wrong: "Han ble hjemme fordi han var ikke frisk.", right: "Han ble hjemme fordi han ikke var frisk.", whyAr: "بعد أداة الربط الفرعية fordi تسبق ikke الفعل المصرف var." },
      ],
      quiz: [
        {
          promptAr: "اختر الترتيب الصحيح بعد at: Jeg tror at...",
          options: ["han ikke snakker arabisk", "han snakker ikke arabisk", "ikke han snakker arabisk", "snakker han ikke arabisk"],
          answerIndex: 0,
          explanationAr: "الجملة التابعة لـ at جملة فرعية: الفاعل han + ikke + الفعل snakker.",
        },
      ],
    },
    {
      id: "no-b1-relative-clause-som",
      level: "B1",
      titleAr: "الاسم الموصول الموحّد som وحذفه الاختياري",
      titleTarget: "Relativsetninger med «som»",
      summaryAr: "تستخدم النرويجية كلمة واحدة فقط (som) لتعني الذي والتي والذين، ويمكن حذفها إذا لم تكن فاعلاً!",
      formulas: [
        { labelAr: "عندما تكون som فاعلاً (لا تُحذف)", pattern: "Mannen som bor her, er lege." },
        { labelAr: "عندما تكون som مفعولاً (يجوز حذفها)", pattern: "Boka (som) jeg kjøpte i går, er spennende." },
      ],
      explanationAr: [
        "تصلح som للعاقل وغير العاقل والمفرد والجمع من دون أي تغيير. وإذا وجد حرف جر يعود على الاسم الموصول في النرويجية، فالأسلوب الطبيعي هو إبقاء حرف الجر في نهاية الجملة الفرعية: Byen (som) jeg bor i (المدينة التي أعيش فيها).",
        "كما تذكر أن أي ظرف نفي (ikke) داخل جملة som يسبق الفعل كسائر الجمل الفرعية: en film som ikke er lang.",
      ],
      examples: [
        { target: "Det er vennen som hjalp meg med flyttingen.", ar: "هذا هو الصديق الذي ساعدني في الانتقال." },
        { target: "Huset de bor i, er over hundre år gammelt.", ar: "البيت الذي يسكنون فيه عمره أكثر من مئة عام." },
      ],
      mistakes: [
        { wrong: "Mannen hvem bor ved siden av oss.", right: "Mannen som bor ved siden av oss.", whyAr: "hvem أداة استفهام وليست اسماً موصولاً؛ الاسم الموصول دائماً som." },
      ],
      quiz: [
        {
          promptAr: "في أي جملة يُمنع حذف كلمة som؟",
          options: ["Kvinnen som snakker nå, er sjefen.", "Kaffen som jeg drikker, er varm.", "Boka som vi leser, er ny.", "Filmen som de så, var bra."],
          answerIndex: 0,
          explanationAr: "في الخيار الأول، som هي فاعل الفعل snakker (لا يوجد فاعل غيرها)، ولذلك يُحظر حذفها.",
        },
      ],
    },
    {
      id: "no-b1-det-as-dummy-subject",
      level: "B1",
      titleAr: "الفاعل الصوري (Det) والتعبير عن الوجود والجو",
      titleTarget: "Formelt subjekt med «det» (Det er / Det finnes)",
      summaryAr: "يجب أن تحتوي كل جملة نرويجية على فاعل، لذلك نملأ خانة الفاعل بـ Det مع الأوصاف العامة والطقس وتقديم الأشخاص.",
      formulas: [
        { labelAr: "التقديم والوجود", pattern: "Det er mange studenter her. (يوجد طلاب كثر هنا)" },
        { labelAr: "الطقس والزمن والمسافة", pattern: "Det regner · Det snør · Det er langt til byen" },
        { labelAr: "قاعدة التقديم (Presenteringskonstruksjon)", pattern: "Det + فعل غير متعدٍّ (sitter/står/ligger) + فاعل نكرة + مكان" },
      ],
      explanationAr: [
        "بدلاً من قول 'En katt sitter på bordet' قد يفضل النرويجي التقديم بـ Det: Det sitter en katt på bordet (ثمة قطة تجلس على الطاولة).",
        "لاحظ أن كلمة Det تُستخدم للتعريف بأي مفرد أو جمع عند الإشارة الأولى: Dette er foreldrene mine (هؤلاء هم والداي — ولا نستخدم De er إلا لاحقاً!).",
      ],
      examples: [
        { target: "Det ligger en avis på kjøkkenbordet.", ar: "ثمة صحيفة موضوعة على طاولة المطبخ." },
        { target: "Det er viktig å lære grammatikk steg for steg.", ar: "من المهم تعلم القواعد خطوة بخطوة." },
      ],
      mistakes: [
        { wrong: "I dag er kaldt ute.", right: "I dag er det kaldt ute.", whyAr: "الجملة النرويجية لا تقبل خلوّها من فاعل؛ يجب وجود الفاعل الصوري det." },
      ],
      quiz: [
        {
          promptAr: "كيف نقول: (توجد خمس تفاحات على الطاولة)؟",
          options: ["Det ligger fem epler på bordet.", "De er fem epler på bordet.", "Ligger fem epler på bordet.", "Det finnes er fem epler."],
          answerIndex: 0,
          explanationAr: "للتعبير عن الوجود نستخدم Det er أو فعل الوضعية المناسب مثل ligger متبوعاً بالاسم النكرة.",
        },
      ],
    },
    {
      id: "no-b1-position-verbs-ligge-sta-sitte",
      level: "B1",
      titleAr: "أفعال الوضعية والحركة: sitte / stå / ligge و sette / stille / legge",
      titleTarget: "Tilstandsverb og handlingsverb",
      summaryAr: "تفضّل النرويجية تحديد وضعية الأشياء (أفقية أم عمودية) بدلاً من الاكتفاء بكلمة (يكون er).",
      formulas: [
        { labelAr: "أفعال السكون (أين يوجد الشيء)", pattern: "står (عمودي: زجاجة/شخص واقف/كلام مكتوب) · ligger (أفقي: كتاب/مدينة/مريض) · sitter (جالس/معلّق)" },
        { labelAr: "أفعال الوضع والحركة (أين تضعه)", pattern: "setter (يجعله يقف/يجلس) · stiller (يوقِف) · legger (يضعه أفقياً)" },
      ],
      explanationAr: [
        "الأشياء القائمة على قاعدة كالزجاجات والكؤوس والسيارات نقول عنها (står): Koppene står i skapet. أما الكتب والمدن والورق والمفاتيح فنقول عنها (ligger): Bergen ligger på Vestlandet.",
        "وأفعال الحركة المتعدية تقابلها: jeg legger boka på bordet (أضع الكتاب أفقياً)، jeg setter koppen på bordet (أضع الكوب قائماً).",
      ],
      examples: [
        { target: "Melka står i kjøleskapet, og brødet ligger i posen.", ar: "الحليب موضوع في الثلاجة والخبز في الكيس." },
        { target: "Kan du legge nøklene på hylla og sette skoene i gangen?", ar: "هل يمكنك وضع المفاتيح على الرف وصفّ الأحذية في الممر؟" },
      ],
      mistakes: [
        { wrong: "Oslo står i Sør-Norge.", right: "Oslo ligger i Sør-Norge.", whyAr: "المدن والمواقع الجغرافية تستخدم الفعل ligger دائماً." },
      ],
      quiz: [
        {
          promptAr: "أي فعل يناسب وضع لوحة أو ملصق أو كتاب بشكل مسطح على الطاولة؟",
          options: ["legger", "ligger", "sitter", "står"],
          answerIndex: 0,
          explanationAr: "عندما تقوم أنت بوضع الشيء أفقياً تستخدم الفعل المتعدي legger (أما ligge فللوصف الساكن).",
        },
      ],
    },
    // ==================== B2 ====================
    {
      id: "no-b2-passive-s-and-bli",
      level: "B2",
      titleAr: "المبني للمجهول: صيغة -s مقابل صيغة bli + اسم المفعول",
      titleTarget: "Passiv: s-passiv og bli-passiv",
      summaryAr: "تملك النرويجية طريقتين لبناء المجهول: s-passiv للقواعد والتعليمات العامة، و bli-passiv للأحداث الفردية والزمن الماضي.",
      formulas: [
        { labelAr: "s-passiv (الحاضر العام والقوانين)", pattern: "المصدر + s (Dørene lukkes klokka ni · Dette må gjøres nå)" },
        { labelAr: "bli-passiv (الأحداث والماضي)", pattern: "bli (ble / har blitt) + perfektum partisipp (Huset ble bygget i 1995)" },
      ],
      explanationAr: [
        "صيغة -s شائعة جداً في اللوحات الإرشادية وبعد الأفعال الناقصة: Her selges det frukt (هنا تُباع الفواكه)، Oppgaven må leveres i dag (يجب تسليم الواجب اليوم).",
        "أما للأحداث التي تقع لشخص أو شيء معيّن خاصة في الماضي والمضارع التام، فنستخدم bli-passiv: Han ble kjørt til sykehuset (نُقل إلى المستشفى).",
      ],
      examples: [
        { target: "Billetter kan bestilles på nettet hele døgnet.", ar: "يمكن حجز التذاكر عبر الإنترنت على مدار الساعة." },
        { target: "Broren min ble valgt til leder av klubben i fjor.", ar: "انتُخب أخي رئيساً للنادي العام الماضي." },
      ],
      mistakes: [
        { wrong: "Huset bygdes av bestefaren min i går (مبهمة/غير طبيعية للحدث المفرد).", right: "Huset ble bygd/bygget av bestefaren min.", whyAr: "للأحداث الماضية المحددة يُفضّل bli-passiv بشكل واضح على s-passiv." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة التالية بأدق صيغة مبني للمجهول: Søknaden må ___ innen fredag.",
          options: ["sendes", "ble sendt", "sender", "har sendt"],
          answerIndex: 0,
          explanationAr: "بعد الفعل الناقص må، التعبير الأكثر سلاسة في اللوائح والتعليمات هو s-passiv: sendes.",
        },
      ],
    },
    {
      id: "no-b2-sammensatte-ord",
      level: "B2",
      titleAr: "تركيب الكلمات (Sammensatte ord) وحروف الوصل (-s- / -e-)",
      titleTarget: "Sammensatte substantiv",
      summaryAr: "يُمنع في النرويجية كتابة الكلمتين المركبتين منفصلتين مثل الإنجليزية؛ بل تلتصقان في كلمة واحدة تأخذ جنس الكلمة الأخيرة!",
      formulas: [
        { labelAr: "القاعدة الذهبية", pattern: "كلمة أولى (تحدد النوع) + [أحياناً -s- أو -e-] + كلمة أخيرة (تحدد الجنس والتعريف)" },
        { labelAr: "مثال", pattern: "en sommer + en dag = en sommerdag · et arbeid + en plass = en arbeidsplass" },
      ],
      explanationAr: [
        "فصل الكلمات المركبة خطأ إملائي شهير يُسمى (særskriving) وقد يغيّر المعنى كلياً! مثلاً: ananas ringer تعني (الأناناس يتصل هاتفياً!) بينما ananasringer تعني (شرائح أناناس).",
        "تُضاف (-s-) غالباً إذا كانت الكلمة الأولى نفسها مركبة، أو منتهية بـ -het, -skap, -dom, -sjon, -ing: ungdomsskole, utdanningsnivå.",
      ],
      examples: [
        { target: "Hun jobber på en videregående skole i barnehageavdelingen.", ar: "تعمل في مدرسة ثانوية في قسم روضة الأطفال." },
        { target: "Vi trenger et nytt kjøkkenbord til sommerhuset.", ar: "نحتاج إلى طاولة مطبخ جديدة لبيت الصيف." },
      ],
      mistakes: [
        { wrong: "Jeg drikker appelsin juice.", right: "Jeg drikker appelsinjuice.", whyAr: "في النرويجية تُدمج الكلمتان في كلمة واحدة بلا مسافة." },
      ],
      quiz: [
        {
          promptAr: "ما الجنس النحوي للكلمة المركبة (skolebuss) إذا كانت skole مؤنثة و buss مذكراً؟",
          options: ["مذكر (en skolebuss) تبعاً للجزء الأخير", "مؤنث تبعاً للجزء الأول", "محايد دائماً", "جمع دائماً"],
          answerIndex: 0,
          explanationAr: "في المركبات النرويجية تحدد الكلمة الأخيرة وحدها الجنس النحوي والجمع.",
        },
      ],
    },
    {
      id: "no-b2-future-constructions",
      level: "B2",
      titleAr: "التعبير الدقيق عن المستقبل: skal / vil / kommer til å / Presens",
      titleTarget: "Uttrykk for framtid",
      summaryAr: "تفرّق النرويجية بين المستقبل المخطط له بإرادة الفاعل (skal) والمستقبل المتوقع خارج إرادتنا (kommer til å).",
      formulas: [
        { labelAr: "خطة وقرار إرادي", pattern: "skal + مصدر (Jeg skal studere medisin)" },
        { labelAr: "توقّع لا إرادي أو حتمي", pattern: "kommer til å + مصدر (Det kommer til å regne i kveld)" },
        { labelAr: "تغيّر أو حركة مؤكدة", pattern: "الحاضر + ظرف زمان (Flyet går klokka sju i morgen)" },
      ],
      explanationAr: [
        "لا تستخدم skal أبداً مع الطقس أو الموت أو الأمور الخارجة عن سيطرة البشر! نقول: Du kommer til å like denne filmen (سوف يعجبك هذا الفيلم)، وليس Du skal like لأن الإعجاب لا يُخطّط له بإرادتك.",
        "أما vil في الماضي والمستقبل فقد يدل أيضاً على افتراض في الحاضر أو الرغبة، وعندما نخشى حدوث أمر سيئ لا إرادي نستخدم kommer til å.",
      ],
      examples: [
        { target: "Vi skal gifte oss til sommeren, og det kommer til å bli en stor fest.", ar: "سنتزوج في الصيف المقبل، وسيكون حفلاً كبيراً." },
        { target: "Pass på, ellers kommer du til å falle!", ar: "انتبه، وإلا فسوف تسقط!" },
      ],
      mistakes: [
        { wrong: "Det skal snø i morgen (للتنبؤ الجوي).", right: "Det kommer til å snø i morgen / Det blir snø i morgen.", whyAr: "الطقس لا يملك إرادة؛ نستخدم kommer til å للتوقعات غير الإرادية." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة الأدق للتعبير عن توقع لا إرادي (ستتأخر عن الاجتماع):",
          options: ["Du kommer til å komme for sent til møtet.", "Du skal komme for sent med vilje.", "Du vil komme for sent.", "Du må komme for sent."],
          answerIndex: 0,
          explanationAr: "kommer til å يعبر بدقة عن نتيجة متوقعة وغير مقصودة.",
        },
      ],
    },
    {
      id: "no-b2-conditionals-past-perfect",
      level: "B2",
      titleAr: "الجمل الشرطية الواقعية والافتراضية (Hvis / Om / Hadde)",
      titleTarget: "Vilkårssetninger (realis og irrealis)",
      summaryAr: "تُصاغ الفرضيات المستحيلة في الماضي باستخدام الماضي التام (hadde + اسم المفعول) في الجملتين، كما يجوز حذف hvis بالقلب!",
      formulas: [
        { labelAr: "شرط واقعي", pattern: "Hvis det er fint vær, går vi tur." },
        { labelAr: "شرط خيالي في الحاضر", pattern: "Hvis jeg hadde tid, ville jeg reist / reise mer." },
        { labelAr: "شرط مستحيل في الماضي", pattern: "Hvis jeg hadde visst det, hadde jeg ikke gjort det." },
      ],
      explanationAr: [
        "في الشرط الواقعي يكون الفعل في الحاضر. أما في الشرط الافتراضي الحاضر فتتحول الأفعال إلى الماضي (hadde / var / visste) مع (ville / kunne / skulle).",
        "وفي الأسلوب الأنيق يمكن حذف (hvis) وبدء الجملة بالفعل الشرطي مباشرة: Hadde jeg visst det, ville jeg hjulpet deg (لو كنتُ أعلم ذلك لساعدتك).",
      ],
      examples: [
        { target: "Hvis jeg vant i lotto, ville jeg kjøpt et hus ved fjorden.", ar: "لو ربحتُ اليانصيب لاشتريتُ بيتاً عند المضيق البحري." },
        { target: "Hadde bussen gått fem minutter senere, ville vi ha rukket den.", ar: "لو انطلقت الحافلة بعد خمس دقائق لأدركناها." },
      ],
      mistakes: [
        { wrong: "Hvis jeg har mye penger i dag, ville jeg reist.", right: "Hvis jeg hadde mye penger, ville jeg reist.", whyAr: "للتعبير عن وضع افتراضي غير متحقق نستخدم الماضي (hadde) في جملة الشرط لتناسق الزمن." },
      ],
      quiz: [
        {
          promptAr: "أكمل الشرط المستحيل في الماضي: Hvis hun ___ studert mer, ___ hun bestått eksamen.",
          options: ["hadde / ville (أو hadde)", "har / vil", "hadde / vil", "har / hadde"],
          answerIndex: 0,
          explanationAr: "الشرط غير المتحقق في الماضي يستخدم hadde + اسم المفعول مع ville (ha) + اسم المفعول.",
        },
      ],
    },
    {
      id: "no-b2-participles-as-adjectives",
      level: "B2",
      titleAr: "اسم الفاعل (-ende) واسم المفعول كصفات وأحوال",
      titleTarget: "Presens partisipp (-ende) og perfektum partisipp som adjektiv",
      summaryAr: "تُشتق صيغة -ende لوصف ما يفعله الاسم بنفسه أو لوصف الحال، بينما يصف اسم المفعول الحالة الناتجة.",
      formulas: [
        { labelAr: "اسم الفاعل (-ende)", pattern: "جذر الفعل + -ende (et smilende barn · en spennende bok · Hun kom løpende)" },
        { labelAr: "اسم المفعول كصفة", pattern: "en stengt dør (مفعل) · et lukket vindu (محايد) · stengte dører (جمع/تعريف)" },
      ],
      explanationAr: [
        "صيغة (-ende) لا تتغير أبداً بتغير الجنس أو العدد! نقول: en sovende katt, et sovende barn, sovende barn. وتأتي أيضاً بعد أفعال الحركة والبقاء (komme, bli, sitte, stå): Han ble sittende lenge (بقي جالساً طويلاً).",
        "لاحظ أن النرويجية لا تستخدم (-ende) مثل المضارع المستمر في الإنجليزية! لا تقل *Jeg er lesende؛ بل قل Jeg leser أو Jeg holder på å lese.",
      ],
      examples: [
        { target: "Barna kom løpende inn i stua.", ar: "جاء الأطفال راكضين إلى غرفة المعيشة." },
        { target: "De nymalte veggene lukter sterkt.", ar: "الجدران المطلية حديثاً لها رائحة قوية." },
      ],
      mistakes: [
        { wrong: "Jeg er skrivende et brev nå.", right: "Jeg holder på å skrive et brev / Jeg skriver et brev nå.", whyAr: "لا يُستخدم اسم الفاعل -ende لتشكيل زمن مضارع مستمر في النرويجية." },
      ],
      quiz: [
        {
          promptAr: "كيف تصف (مشكلةً مقلقةً) إذا كان et problem محايداً و å bekymre يعني يقلق؟",
          options: ["et bekymrende problem", "et bekymrendet problem", "et bekymret problem", "en bekymrende problem"],
          answerIndex: 0,
          explanationAr: "صيغة -ende غير متصرفة (لا تأخذ -t مع المحايد)، وتعبر عن فاعلية القلق.",
        },
      ],
    },
    // ==================== C1 ====================
    {
      id: "no-c1-cleft-sentences-det-er-som",
      level: "C1",
      titleAr: "الجملة المشطورة للتوكيد (Utbrytning: Det er ... som ...)",
      titleTarget: "Utbrytning for fokus og kontrast",
      summaryAr: "للتأكيد القوي على عنصر بعينه (أنت من فعل، أو هنا مكان كذا)، تشطر الجملة النرويجية بـ Det er / Det var ... som.",
      formulas: [
        { labelAr: "توكيد عنصر في خبرية", pattern: "Det er + العنصر المؤكد + som + باقي الجملة (Det var han som hjalp meg)" },
        { labelAr: "توكيد داخل سؤال", pattern: "أداة سؤال + er det + som ...؟ (Hvem var det som ringte?)" },
      ],
      explanationAr: [
        "الجملة المشطورة أداة بلاغية ونحوية شائعة للغاية في النرويجية المنطوقة والمكتوبة لتوضيح الفاعل أو الزمان أو السبب المقصود حصراً: Det er ikke prisen som betyr noe, det er kvaliteten.",
        "وفي الأسئلة يعطي استخدام (er det som) نغمة طبيعية قريبة جداً من نطق أهل البلاد، خاصة عندما يكون الاستفهام عن فاعل أو ظرف.",
      ],
      examples: [
        { target: "Det var i fjor sommer at de flyttet til Tromsø.", ar: "كان ذلك في الصيف الماضي تحديداً عندما انتقلوا إلى ترومسو." },
        { target: "Hva er det egentlig som foregår her?", ar: "ما الذي يجري هنا في حقيقة الأمر؟" },
      ],
      mistakes: [
        { wrong: "Det er meg hvem gjorde det.", right: "Det er jeg / meg som gjorde det.", whyAr: "نستخدم som حصراً لا hvem في الجملة المشطورة." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تؤكد بأناقة أن (مريم هي التي فازت)؟",
          options: ["Det var Mari som vant.", "Det var Mari hvem vant.", "Mari som det var vant.", "Det vant var Mari som."],
          answerIndex: 0,
          explanationAr: "التركيب القياسي للشطر التوكيدي هو Det er/var + الاسم + som + الفعل.",
        },
      ],
    },
    {
      id: "no-c1-setningsadverbial-nuance",
      level: "C1",
      titleAr: "ظروف الجملة الخطابية والدلالية (jo, vel, nok, visst, altså)",
      titleTarget: "Modalpartikler og setningsadverbial",
      summaryAr: "كلمات صغيرة تغني النبرة العاطفية والمعرفية للجملة: jo للمعرفة المشتركة، vel للترجيح، nok للتأكيد المتعاطف، visst لما سُمع عن الغير.",
      formulas: [
        { labelAr: "jo (كما تعلم / طبعاً)", pattern: "Det visste du jo! (أنت كنت تعلم هذا طبعاً!)" },
        { labelAr: "nok / vel (أظن / على الأرجح)", pattern: "Det går nok bra (سيسير الأمر على ما يرام بالتأكيد/غالباً)" },
        { labelAr: "visst (يبدو أن / يُقال)", pattern: "Han er visst syk i dag (يُقال إنه مريض اليوم)" },
      ],
      explanationAr: [
        "إتقان هذه الجسيمات (Modale partikler) يميز المتحدث المتقدم (C1/C2) عن مستوى B1. توضع هذه الكلمات في موضع ظروف الجملة (نفس خانة ikke): بعد الفعل المصرف في الرئيسية، وقبل الفعل في الفرعية.",
        "تُستعمل da أحياناً في آخر الجملة أو وسطها للتلطيف أو التعجب: Kom inn da! (تفضل بالدخول إذن!).",
      ],
      examples: [
        { target: "Vi må vel bare prøve på nytt, ikke sant?", ar: "علينا على الأرجح أن نحاول مجدداً، أليس كذلك؟" },
        { target: "Hun sa at det jo ikke var hennes feil.", ar: "قالت إن ذلك لم يكن خطأها كما نعلم جميعاً." },
      ],
      mistakes: [
        { wrong: "Jo det går bra.", right: "Det går jo bra.", whyAr: "كلمة jo كظرف جملة لا تبدأ الجملة الخبرية، بل تتبع الفعل المصرف." },
      ],
      quiz: [
        {
          promptAr: "أي جسيم يعني أنك سمعت الخبر من آخرين ولست متأكداً 100%؟",
          options: ["visst", "jo", "aldri", "altså"],
          answerIndex: 0,
          explanationAr: "visst تعبر عن السماع غير المباشر (evidentiality) بمعنى 'حسب ما قيل / يبدو أن'.",
        },
      ],
    },
    {
      id: "no-c1-conjunctions-subjunctions-academic",
      level: "C1",
      titleAr: "الروابط الأكاديمية العليا: selv om, til tross for, enda, ettersom, dersom",
      titleTarget: "Avanserte subjunksjoner og preposisjonsuttrykk",
      summaryAr: "الانتقال من fordi/men البسيطة إلى روابط الحجاج والتنازل الدقيقة: til tross for + اسم في مقابل til tross for at + جملة.",
      formulas: [
        { labelAr: "التنازل مع اسم", pattern: "til tross for + اسم / på tross av + اسم (Til tross for regnet gikk vi)" },
        { labelAr: "التنازل مع جملة كاملة", pattern: "selv om / enda / til tross for at + جملة فرعية" },
        { labelAr: "الشرط والسبب الرسمي", pattern: "dersom (إذا كان) · ettersom (بما أن/حيث إن) · så sant (شريطة أن)" },
      ],
      explanationAr: [
        "الخلط بين (til tross for) التي يتبعها اسم أو مصدر وبين (selv om) التي تتبعها جملة كاملة شائع في اختبارات B2/C1.",
        "كما أن (derfor = ولذلك) و (likevel = ومع ذلك) و (dessuten = علاوة على ذلك) و (imidlertid = غير أن) تُعامل معاملة الظروف الرابطة: إذا جاءت في صدر الجملة سببت قلباً (V2): Likevel valgte de å bli.",
      ],
      examples: [
        { target: "Til tross for den høye arbeidsledigheten økte innvandringen.", ar: "على الرغم من ارتفاع البطالة، ازدادت الهجرة." },
        { target: "Dersom søknaden ikke godkjennes, har du rett til å klage.", ar: "في حال لم تتم الموافقة على الطلب، يحق لك تقديم تظلم." },
      ],
      mistakes: [
        { wrong: "Til tross for han var sliten, fortsatte han.", right: "Til tross for at han var sliten, fortsatte han.", whyAr: "للدخول على جملة كاملة بعد til tross for لا بد من إضافة at." },
      ],
      quiz: [
        {
          promptAr: "اختر التكملة الصحيحة: ___ den sterke vinden seilte båten ut.",
          options: ["Til tross for", "Selv om", "Fordi at", "Enda"],
          answerIndex: 0,
          explanationAr: "بما أن ما بعدها عبارة اسمية (den sterke vinden) وليست جملة ذات فعل، نختار حرف الجر المركب Til tross for.",
        },
      ],
    },
    {
      id: "no-c1-double-infinitive-perfect",
      level: "C1",
      titleAr: "المستقبل والماضي التام مع الأفعال الناقصة (skulle ha gjort)",
      titleTarget: "Sammensatt fortid med modalverb",
      summaryAr: "التعبير عن الندم أو التوقع الماضي أو الفرضيات غير المتحققة بتركيب ثلاثة أفعال متتالية: فعل ناقص ماضٍ + ha + اسم المفعول.",
      formulas: [
        { labelAr: "العتاب والندم", pattern: "burde (ikke) ha + اسم المفعول (Du burde ha sagt ifra! = كان ينبغي أن تخبرني)" },
        { labelAr: "الاحتمال في الماضي", pattern: "kan / må / skulle ha + اسم المفعول (Han må ha glemt avtalen = لا بد أنه نسي الموعد)" },
      ],
      explanationAr: [
        "بعد الفعل الناقص في هذا التركيب تأتي كلمة (ha) مجردة من (å) لأنها مصدر تابع للفعل الناقص، ثم يتبعها اسم المفعول (Perfektum partisipp).",
        "لاحظ الفارق الدلالي الدقيق: (Han må ha reist) تعني استنتاجاً منطقياً قوياً بأنه قد سافر، بينما (Han skulle ha reist) تعني أنه كان من المفترض أن يسافر لكنه ربما لم يفعل.",
      ],
      examples: [
        { target: "Vi burde ha bestilt bord på forhånd.", ar: "كان يجدر بنا حجز طاولة مسبقاً (ولكننا لم نفعل)." },
        { target: "Hun kunne ikke ha forutsett dette resultatet.", ar: "لم يكن بمقدورها توقع هذه النتيجة." },
      ],
      mistakes: [
        { wrong: "Du burde å ha ringt meg.", right: "Du burde ha ringt meg.", whyAr: "بعد burde كفعل ناقص لا نضع å قبل ha." },
      ],
      quiz: [
        {
          promptAr: "كيف تعبّر عن استنتاج منطقي في الماضي: (لا بد أنها أخذت المفتاح)؟",
          options: ["Hun må ha tatt nøkkelen.", "Hun må tatt nøkkelen.", "Hun burde ta nøkkelen.", "Hun skal ta nøkkelen."],
          answerIndex: 0,
          explanationAr: "الاستنتاج القوي حول حدث ماضٍ يُصاغ بـ må ha + اسم المفعول tatt.",
        },
      ],
    },
    {
      id: "no-c1-nominalization-and-genitive",
      level: "C1",
      titleAr: "المصدرية الاسمية (Nominalisering) والإضافة بـ -s والملكية التحليلية",
      titleTarget: "Nominalisering og genitiv / omskrivinger",
      summaryAr: "يميل الأسلوب الصحفي والأكاديمي في النرويجية إلى تحويل الجمل الفعلية إلى أسماء (بـ -ing / -else / -sjon) واستعمال أساليب الإضافة بذكاء.",
      formulas: [
        { labelAr: "الإضافة بـ -s (بلا فاصلة عليا!)", pattern: "Norges hovedstad · folkets vilje · firmaets resultat" },
        { labelAr: "استثناء الفاصلة العليا", pattern: "تُضاف ' فقط بعد الكلمات المنتهية بـ s أو z أو x (Anders' bil · Tomas' bok)" },
      ],
      explanationAr: [
        "على عكس الإنجليزية، لا تضع النرويجية الفاصلة العليا (') قبل -s في الملكية! نكتب: guttens bok لا *gutten's bok. ولا يُضاف ' إلا حين تنتهي الكلمة نفسها بصوت s.",
        "كما تفضّل اللغة المعاصرة التعبير التحليلي بحروف الجر: taket på huset (سقف البيت) أو resultatene av forskningen (نتائج البحث).",
      ],
      examples: [
        { target: "Utviklingen av ny teknologi krever økt finansiering.", ar: "يتطلب تطوير التكنولوجيا الجديدة زيادة التمويل." },
        { target: "Lukas' oppgave fikk toppkarakter på universitetet.", ar: "نال بحث لوكاس أعلى درجة في الجامعة." },
      ],
      mistakes: [
        { wrong: "Norge's befolkning øker.", right: "Norges befolkning øker.", whyAr: "في النرويجية لا توجد فاصلة عليا قبل علامة الإضافة -s إلا إذا انتهى الاسم بـ s/x/z." },
      ],
      quiz: [
        {
          promptAr: "ما الصيغة الإملائية الصحيحة لعبارة: (سيارة يونس Jonas)؟",
          options: ["Jonas' bil", "Jonas's bil", "Jonass bil", "Jonases bil"],
          answerIndex: 0,
          explanationAr: "الاسم المنتهي بحرف s يأخذ الفاصلة العليا وحدها دون تكرار s.",
        },
      ],
    },
    // ==================== C2 ====================
    {
      id: "no-c2-bokmal-vs-nynorsk-literary",
      level: "C2",
      titleAr: "ازدواجية المعايير المكتوبة: البوكمول المحافظ والنيونورشك والتفضيلات الأسلوبية",
      titleTarget: "Bokmål og nynorsk: stilistiske valg og radikale former",
      summaryAr: "إتقان المستوى C2 في النرويجية يتطلب فهماً عميقاً لتاريخ البوكمول المحافظ (الضارب في التراث الدنماركي-النرويجي) مقابل البوكمول الشعبي والنيونورشك.",
      formulas: [
        { labelAr: "النهايات اللفظية في البوكمول", pattern: "رسمي محافظ: boken / solen / bygget ↔ يومي شعبي: boka / sola / bygd" },
        { labelAr: "المقابل في النيونورشك (Nynorsk)", pattern: "ikke → ikkje · jeg → eg · hva → kva · kommer → kjem" },
      ],
      explanationAr: [
        "مع أن البوكمول (Bokmål) يغطي نحو 85–90% من الإنتاج المكتوب، إلا أن النيونورشك (Nynorsk) لغة رسمية متساوية قانونياً، وتقرأها يومياً في الأخبار (NRK) والقوانين والوثائق.",
        "في الكتابة الأكاديمية والأدبية في البوكمول نفسه، يجب توحيد المستوى الأسلوبي (Stilnivå): لا تخلط بين الصيغ المحافظة جداً (vannet, fjellet, boken, etter å ha arbeidet) وبين الصيغ العامية المغرقة (vatnet, sola, har jobba) في المقال العلمي نفسه.",
      ],
      examples: [
        { target: "Boken skildrer samfunnets utvikling i mellomkrigstiden.", ar: "يصف الكتاب تطور المجتمع في فترة ما بين الحربين (أسلوب بوكمول محافظ رفيع)." },
        { target: "Eg veit ikkje kva som skjedde med boka mi.", ar: "لا أعرف ماذا حدث لكتابي (مقابل نيونورشك سليم)." },
      ],
      mistakes: [
        { wrong: "Boken skildrer hvordan jenta kasta ballen (خلط مستوى لغوي متضارب).", right: "توحيد السجل: إما boken/jenten/kastet أو boka/jenta/kasta.", whyAr: "التناسق الأسلوبي من أهم معايير الإتقان في اختبارات C1–C2 (Bergenstesten/Norskprøven)." },
      ],
      quiz: [
        {
          promptAr: "أي خيار يعرض جملة نرويجية موحدة المستوى في البوكمول الأكاديمي المحافظ؟",
          options: ["Kvinnen åpnet boken og leste videre.", "Kvinna åpna boken og leste videre.", "Kvinnen åpna boka og leste videre.", "Eg åpnet boken og leste videre."],
          answerIndex: 0,
          explanationAr: "تطابق نهايات -et مع -en في Kvinnen/åpnet/boken يحقق التجانس في الأسلوب المحافظ.",
        },
      ],
    },
    {
      id: "no-c2-inversion-rhetorical-fronting",
      level: "C2",
      titleAr: "التقديم البلاغي (Topikalisering) والفعل الافتتاحي الموقوف (Subjektsinversjon)",
      titleTarget: "Retorisk fronting og stilistisk inversjon",
      summaryAr: "توظيف التقديم المباشر للمفعول به أو المصدر أو التوكيد بـ det gjør jeg لبناء إيقاع نرويجي أصيل ومترابط نصياً.",
      formulas: [
        { labelAr: "تقديم المفعول للربط النصي", pattern: "Dette forslaget kan vi ikke støtte. (هذا المقترح لا نستطيع دعمه)" },
        { labelAr: "البديل الفعلي (Pro-verb gjøre)", pattern: "— Liker du fisk? — Ja, det gjør jeg! (ولا نكرر الفعل نفسه!)" },
      ],
      explanationAr: [
        "أهل النرويج يبدأون الجمل كثيراً بكلمة (Det) أو (Dette) أو المفعول به للربط بين جملتين بسلاسة بدلاً من البدء المتكرر بـ Jeg أو Vi. وفي الجمل الطويلة تتكئ الردود على (det gjør jeg / det har jeg / det er jeg) بدلاً من مجرد Ja/Nei.",
        "كما تُحذف أحياناً أدوات مثل (det) في التمهيد في القصص السردية الشعبية أو الصحفية لتكثيف الإيقاع (Slik gikk det, altså).",
      ],
      examples: [
        { target: "At situasjonen skulle tilspisse seg så raskt, hadde ingen forutsett.", ar: "أن تتأزم الأوضاع بهذه السرعة لم يكن أحد قد توقعه." },
        { target: "— Du har vel ikke glemt avtalen? — Nei, det har jeg slett ikke!", ar: "— لم تنسَ الموعد أليس كذلك؟ — كلا، لم أنسه إطلاقاً!" },
      ],
      mistakes: [
        { wrong: "Ja, jeg liker (رد ناقص بلا مفعول).", right: "Ja, det gjør jeg!", whyAr: "الفعل liker متعدٍّ ولا يقف وحده بلا مفعول؛ الحل الطبيعي النرويجي هو det gjør jeg." },
      ],
      quiz: [
        {
          promptAr: "ما الرد النرويجي الأصيل على سؤال: (Snakker du flytende norsk?)؟",
          options: ["Ja, det gjør jeg.", "Ja, jeg snakker.", "Ja, det er jeg.", "Ja, jeg gjør."],
          answerIndex: 0,
          explanationAr: "يحل الفعل gjøre مع det محل الفعل الرئيسي snakker مع تطبيق قاعدة V2: det gjør jeg.",
        },
      ],
    },
    {
      id: "no-c2-fixed-prepositions-idioms",
      level: "C2",
      titleAr: "تلازم حروف الجر في المصطلحات والأفعال العبارية (Faste uttrykk)",
      titleTarget: "Faste preposisjonsuttrykk og fraseologi",
      summaryAr: "تتغير معاني الأفعال جذرياً بتغير حرف الجر أو الظرف المشدَّد بعدها؛ ويميز C2 بين حرف الجر والظرف الفعلي (Partikkelverb).",
      formulas: [
        { labelAr: "تأثير النبر الصوتي", pattern: "se på (ينظر إلى) ↔ se opp for (يحذر من) ↔ gi opp (يستسلم)" },
        { labelAr: "إحلال الضمير قبل الظرف الفعلي", pattern: "Jeg skrudde lyset av / av lyset ← مع الضمير: Jeg skrudde det av (حتمياً!)" },
      ],
      explanationAr: [
        "إذا كان العنصر الذي يلي الفعل ظرفاً فعلياً (Partikkel مثل opp, ned, av, på, ut) والمفعول ضميراً (den/det/dem)، وجب وضع الضمير قبل الظرف: Ta på deg jakka → Ta den på deg! / Skru av TV-en → Skru den av!",
        "أما إذا كان حرف جر حقيقي (Preposisjon) فيبقى قبل الضمير: Jeg tenker på deg (أفكر فيك).",
      ],
      examples: [
        { target: "Det gjelder å holde tunga rett i munnen under eksamen.", ar: "المهم أن تحافظ على تركيزك وهدوئك أثناء الامتحان (تعبير اصطلاحي)." },
        { target: "De fant fram brevet og leste det opp for hele forsamlingen.", ar: "أخرجوا الرسالة وقرأوها بصوت عالٍ أمام الحضور." },
      ],
      mistakes: [
        { wrong: "Vær så snill å skru av det!", right: "Vær så snill å skru det av!", whyAr: "الضمير det يسبق الظرف الفعلي av في الجملة الإلزامية والخبرية." },
      ],
      quiz: [
        {
          promptAr: "استبدل kåpen (المعطف) بضمير في الجملة: Hun tok av seg kåpen.",
          options: ["Hun tok den av seg.", "Hun tok av seg den.", "Hun den tok av seg.", "Hun tok av den seg."],
          answerIndex: 0,
          explanationAr: "الضمير den يحل مباشرة بعد الفعل وقبل الظرف av.",
        },
      ],
    },
    {
      id: "no-c2-subjunctive-vestiges-and-concessive",
      level: "C2",
      titleAr: "آثار صيغة التمني والدعاء (Konjunktiv) والتنازل العام (uansett hva / enn)",
      titleTarget: "Konjunktivrester og generelle konsessive setninger",
      summaryAr: "تتخفى بقايا صيغة التمني القديمة في تعبيرات ثابتة، بينما تبنى جمل التعميم والتنازل باستعمال så ... enn / samme hva.",
      formulas: [
        { labelAr: "تراكيب التمني الباقية", pattern: "Leve kongen! · Gud skje lov! · Velsigne deg! · Komme hva som komme vil" },
        { labelAr: "التعميم والتنازل (مهما كان)", pattern: "Uansett hvor / hvordan / hvem ... · Så rart det enn høres ut" },
      ],
      explanationAr: [
        "تحتفظ النرويجية بصيغة المصدر المجرد في تراكيب الدعاء والشعارات: Lenge leve friheten! (لتحيا الحرية!).",
        "ولصياغة معنى (مهما بدا غريباً / مهما فعل) يُستعمل القالب الرفيع: (Så + صفة/ظرف + فاعل + enn + فعل) أو (Hvor + صفة + det enn er): Hvor vanskelig det enn måtte være, gir vi ikke opp.",
      ],
      examples: [
        { target: "Hvor mye det enn regner, går nordmenn på tur i skogen.", ar: "مهما أمطرت السماء، يخرج النرويجيون للتنزه في الغابة." },
        { target: "Komme hva som komme vil, står vi sammen om dette.", ar: "مهما يكن من أمر، سنقف معاً في هذا الشأن." },
      ],
      mistakes: [
        { wrong: "Uansett hvor mye enn det regner...", right: "Hvor mye det enn regner / Uansett hvor mye det regner.", whyAr: "إذا استعملت enn فإنها تأتي بعد الفاعل (det enn regner)، ولا تجمع معها uansett بشكل مكرر." },
      ],
      quiz: [
        {
          promptAr: "أكمل التعبير الأدبي الرفيع: ___ rart det ___ kan virke, stemmer tallene.",
          options: ["Så / enn", "Som / også", "Hvor / vel", "Det / som"],
          answerIndex: 0,
          explanationAr: "القالب النرويجي المعياري للمبالغة التنازلية هو: Så + صفة + فاعل + enn + فعل.",
        },
      ],
    },
    {
      id: "no-c2-ellipsis-cohesion-and-academic-hedging",
      level: "C2",
      titleAr: "الحذف البلاغي (Ellipse) والتحوّط العلمي في الكتابة البحثية",
      titleTarget: "Akademisk presisjon, sikring (hedging) og ellipse",
      summaryAr: "كيف تكتب بحثاً أو مقالاً نرويجياً رصيناً يتجنب الإطلاق غير العلمي ويستخدم الحذف الاقتصادي في العطف.",
      formulas: [
        { labelAr: "أدوات التحوّط العلمي", pattern: "ser ut til å · tyder på at · i stor grad · kan hevdes at · på den annen side" },
        { labelAr: "الحذف عند العطف المتناظر", pattern: "Han snakket om øst og hun om vest (حذف الفعل المكرر snakket)" },
      ],
      explanationAr: [
        "في الكتابة الأكاديمية النرويجية (Sakprosa)، يُتجنب الإطلاق الحاد لصالح صيغ التواضع العلمي الدقيقة مثل: Funnene kan tyde på en sammenheng mellom... و Det er grunn til å anta at....",
        "كما تحافظ النرويجية في العطف المشدود على حذف الفاعل إذا كان مشتركاً شرط تساوي الرتبة، أو حذف الفعل في المقارنات الدقيقة: De eldre stemmer mer enn de unge (gjør).",
      ],
      examples: [
        { target: "Resultatene gir ikke grunnlag for å trekke noen entydig konklusjon, men antyder likevel en klar tendens.", ar: "لا توفر النتائج أساساً لاستخلاص استنتاج قاطع، لكنها تشير مع ذلك إلى اتجاه واضح." },
        { target: "På den ene siden styrker reformen kvaliteten; på den andre siden øker den arbeidsmengden.", ar: "من ناحية، يعزز الإصلاح الجودة؛ ومن ناحية أخرى، يزيد من عبء العمل." },
      ],
      mistakes: [
        { wrong: "Forskningen beviser 100 % at alle mennesker liker dette (لغة غير أكاديمية).", right: "Forskningen peker på at et flertall synes å foretrekke dette.", whyAr: "الخطاب الأكاديمي الرصين يوظف أفعال الإشارة والتحوّط الدقيق (peker på / synes å / kan tyde på)." },
      ],
      quiz: [
        {
          promptAr: "أي عبارة نرويجية تحقق التحوط الأكاديمي الرصين في مناقشة النتائج؟",
          options: ["Materialet kan tyde på at tendensen er vedvarende.", "Dette beviser helt sikkert at alt er sant.", "Jeg synes personlig at tallene er kule.", "Alle vet jo at dette skjer alltid."],
          answerIndex: 0,
          explanationAr: "الفعل الناقص kan مع tyde på at يعبر عن قراءة علمية متزنة وحذرة للمعطيات.",
        },
      ],
    },
  ],
};
