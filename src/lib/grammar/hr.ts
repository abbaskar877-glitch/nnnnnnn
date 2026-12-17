import type { LanguageGrammarCurriculum } from "./types";

export const HR_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "hr",
  nameAr: "الكرواتية",
  nativeName: "Hrvatski",
  flag: "🇭🇷",
  dir: "ltr",
  overviewAr:
    "منهج قواعد الكرواتية (Hrvatski) الكامل من A1 إلى C2: لغة سلافية جنوبية غربية تُكتب بالأبجدية اللاتينية الصوتية (Gajeva latinica) ذات النطق الإييكافي (ijekavica: lijepo, vrijeme)، تعتمد الإعراب السباعي للأسماء (padeži)، قاعدة الموضع الثاني للكليتيك، تفضيل المصدر الصريح في الجمل التابعة (Želim učiti، Radit ću)، التفريق الصارم في المظهر الفعلي (svršeni/nesvršeni vid)، الصيغة الارتكازية (Verb + li) في الأسئلة الفصيحة، والأساليب الأدبية والعلمية المعاصرة.",
  rules: [
    // ==================== A1 ====================
    {
      id: "hr-a1-alphabet-ijekavica-and-copula-biti",
      level: "A1",
      titleAr: "الأبجدية الكرواتية (č, ć, dž, đ, lj, nj, š, ž)، النطق الإييكافي، وفعل الكينونة (biti)",
      titleTarget: "Abeceda, ijekavica i glagol 'biti' u prezentu",
      summaryAr: "الأبجدية اللاتينية الكرواتية صوتية تماماً (حرف لكل صوت)، وتلتزم بالنطق الإييكافي (lijepo, dijete, mlijeko)؛ وفعل الكينونة (biti) في الحاضر له صيغ قصيرة للموضع الثاني (sam, si, je, smo, ste, su) ونفي ملتصق (nisam...)!",
      formulas: [
        { labelAr: "حاضر (biti) القصير وحذف الضمير (Pro-drop)", pattern: "Ja sam student ≡ Student sam (أنا طالب) · On je liječnik (هو طبيب) · Oni su ovdje" },
        { labelAr: "النفي الملتصق بـ (ni-)", pattern: "Nisam umoran (لستُ متعباً) · Ona nije kod kuće (هي ليست في البيت!)" },
        { labelAr: "التمييز الصوتي: č (ثقيلة) vs ć (رقيقة)، dž vs đ، lj/nj (حرف واحد مركّب!)", pattern: "kuća (بيت ← ć) · čaj (شاي ← č) · ljubav (حب ← lj حرف واحد) · Hrvatska" },
      ],
      explanationAr: [
        "حذر مهم في ترتيب الكلمات: الكلمات القصيرة (sam, si, je, smo, ste, su) لا تأتي في أول الجملة أبداً! إذا حذفت الضمير (Ja)، تأتي الكلمة الثانية أولاً مثل: Iz Zagreba sam (أنا من زغرب — ولا تقل *Sam iz Zagreba*!).",
        "وتذكّر الحرفَين المركّبَين (lj, nj, dž) يُعدان في القواميس الكرواتية حرفاً واحداً مستقلاً! وكذلك تبرز الإييكافية في مفردات يومية مثل: vrijeme (وقت)، mlijeko (حليب)، lijep (جميل)، mjesec (شهر).",
      ],
      table: {
        titleAr: "تصريف فعل الكينونة (biti = يكون) في الحاضر",
        headers: ["الضمير", "الصيغة القصيرة", "التوكيدية (نعم/سؤال)", "المنفية"],
        rows: [
          ["ja (أنا)", "sam", "jesam", "nisam"],
          ["ti (أنت)", "si", "jesi", "nisi"],
          ["on / ona / ono", "je", "jest", "nije"],
          ["mi (نحن)", "smo", "jesmo", "nismo"],
          ["vi / Vi (أنتم/حضرتك)", "ste", "jeste", "niste"],
          ["oni / one / ona", "su", "jesu", "nisu"],
        ],
      },
      examples: [
        { target: "Bok! Ja sam Luka i iz Splita sam. Vrijeme je danas lijepo.", ar: "أهلاً! أنا لوكا وأنا من سبليт. الطقس اليوم جميل (vrijeme, lijepo بالإييكافية)." },
        { target: "Moja sestra nije u Zagrebu, ona je na poslu.", ar: "أختي ليست في زغرب (nije)، هي في العمل (je)." },
      ],
      mistakes: [
        { wrong: "Sam student iz Hrvatske. (بدء الجملة بصيغة قصيرة غير مشدودة).", right: "Student sam iz Hrvatske (أو Ja sam student...).", whyAr: "الأفعال المساعدة القصيرة (sam, si, je...) كليتيك، ويجب أن تسبقها كلمةٌ مشدودة واحدة على الأقل." },
      ],
      quiz: [
        {
          promptAr: "ما الصيغة الصحيحة لنفي (Она је уморна = هي متعبة: Ona je umorna)؟",
          options: ["Ona nije umorna.", "Ona ne je umorna.", "Ona nisamo umorna.", "Nisu ona umorna."],
          answerIndex: 0,
          explanationAr: "نفي الغائب المفرد من biti هو nije (nije umorna).",
        },
      ],
    },
    {
      id: "hr-a1-gender-and-plural-nouns",
      level: "A1",
      titleAr: "الجنس الثلاثي (مذكر، مؤنث، محايد) والمطابقة والجمع القياسي",
      titleTarget: "Rod i broj imenica i pridjeva (muški, ženski, srednji)",
      summaryAr: "تنتهي الأسماء المذكرة غالباً بساكن (grad, vlak)، والمؤنثة بـ (-a: knjiga, zračna luka)، والمحايدة بـ (-o / -e: more, računalo)؛ وتتطابق معها الصفات وأسماء الإشارة جنساً وعدداً!",
      formulas: [
        { labelAr: "المفرد والجمع المرفوع", pattern: "m: dobar prijatelj → dobri prijatelji (-i) · ž: lijepa kuća → lijepe kuće (-e) · s: novo selo → nova sela (-a)" },
        { labelAr: "تطويل المقطع للمذكر القصير (-ov- / -ev-)", pattern: "grad → gradovi (مدن) · stol → stolovi (طاولات) · broj → brojevi (أرقام) · ključ → ključevi" },
        { labelAr: "أسماء الإشارة", pattern: "ovaj / taj / onaj (m) · ova / ta / ona (ž) · ovo / to / ono (s)" },
      ],
      explanationAr: [
        "نقطة فارقة في الجمع المذكر: الأسماء القصيرة ذات المقطع الواحد مثل (sat ساعة، zid حائط، vlak قطار، most جسر) تضيف غالباً (-ovi) أو (-evi بعد الحروف اللينة č, ć, š, ž, j, lj, nj, dž, đ): vlakovi (قطارات)، noževi (سكاكين)!",
        "وبينما يدخل المقطع -ovi/-evi، تسقط «الألف العابرة» من الأسماء أو الصفات متعددة المقاطع مثل: dobar → dobri، kratak → kratki، stranac → stranci!",
      ],
      examples: [
        { target: "Ovo je novo računalo, a ono su stare hrvatske knjige.", ar: "هذا حاسوبٌ جديد (računalo محايد)، وتلك كتب كرواتية قديمة (knjige مؤنث جمع)." },
        { target: "Hrvatski otoci i čista mora privlače mnoge goste.", ar: "الجزر الكرواتية (otoci بتحول k→c!) والبحار النقية (čista mora محايد جمع) تجذب ضيوفاً كثيرين." },
      ],
      mistakes: [
        { wrong: "ovaj more / dobro prijatelj (عدم مطابقة الجنس بين الإشارة والاسم والصفة).", right: "ovo more / dobar prijatelj.", whyAr: "الأسماء المحايدة المنتهية بـ -o/-e تأخذ ово/dobro، والمذكرة تأخذ ovaj/dobar." },
      ],
      quiz: [
        {
          promptAr: "ما الجمع المرفوع لكلمة (most = جسر، اسم مذكر أحادي المقطع)؟",
          options: ["mostovi", "mosti", "mosta", "moste"],
          answerIndex: 0,
          explanationAr: "الأسماء المذكرة أحادية المقطع تأخذ الجمع الطويل -ovi ← mostovi.",
        },
      ],
    },
    {
      id: "hr-a1-present-tense-and-negation",
      level: "A1",
      titleAr: "المضارع (prezent) بفئاته الثلاث، وأسلوب النفي الصارم بـ (ne)",
      titleTarget: "Sadašnje vrijeme (prezent) i pisanje niječnice 'ne'",
      summaryAr: "يُصرف المضارع بنهايات (-am, -em, -im) مع الضمائر الستة، وبصيغ الجمع (-mo, -te, -ju/-u/-e)؛ وتُكتب أداة النفي (ne) **منفصلةً** عن الفعل دائماً باستثناء 4 أفعال: (nisam, neću, nemam, nemoj)!",
      formulas: [
        { labelAr: "الأنماط الثلاثة للمضارع", pattern: "čitati (يقرأ): čitam, čitaš, čita, čitamo, čitate, čitaju · govoriti (يتكلم): govorim... govore · pisati (يكتب): pišem... pišu" },
        { labelAr: "النفي: منفصل دائماً إملائياً مع الأفعال العادية!", pattern: "ne znam (لا أعرف) · ne radim (لا أعمل) · ne razumijem (لا أفهم!)" },
        { labelAr: "الاستثناءات الأربعة المتصلة", pattern: "nisam (لستُ) · neću (لا أريد/لن) · nemam (ليس عندي!) · nemoj (لا تفعل)" },
      ],
      explanationAr: [
        "نقطة مقارنة واضحة مع بعض اللغات المجاورة: الفعل في الكرواتية المعيارية ينتهي بـ (-em) في فئة الوسط أو (-jem): razumijem (أفهم — بالإمالة الكرواتية ije!)، pijem (أشرب)، smijem (يُسمح لي). لاحظ كتابة (razumijem) بياء وإمالة!",
        "تذكّر عند النفي بـ (nemam) أن المفعول به يقفز غالباً إلى حالة المضاف إليه (genitiv): Nemam vremena (ليس لديّ وقت).",
      ],
      examples: [
        { target: "Govorim hrvatski i engleski, ali još uvijek ne razumijem sve.", ar: "أتكلم الكرواتية والإنجليزية، ولكنني ما زلتُ لا أفهم (ne razumijem) كل شيء." },
        { target: "Oprostite, nemam vremena danas; možemo li se vidjeti sutra?", ar: "عذراً، ليس لديّ وقت اليوم (nemam vremena)؛ هل يمكننا أن نلتقي غداً؟" },
      ],
      mistakes: [
        { wrong: "nerazumijem / neznam (وصل ne بالفعل).", right: "ne razumijem / ne znam.", whyAr: "الإملاء الكرواتي القياسي يفصل ne عن جميع الأفعال عدا الأربعة: nisam, neću, nemam, nemoj." },
      ],
      quiz: [
        {
          promptAr: "أي جملة مكتوبة بإملاء كرواتي سليم بمعنى (أنا لا أعرف أين يسكن)؟",
          options: ["Ne znam gdje živi.", "Neznam gdje živi.", "Ne znam gde živi.", "Nisam znam gdje živi."],
          answerIndex: 0,
          explanationAr: "أداة النفي ne تُكتب منفصلة عن znam، وكلمة أين بالإييكافية الكرواتية تُكتب gdje.",
        },
      ],
    },
    {
      id: "hr-a1-questions-verb-li-and-infinitive-preference",
      level: "A1",
      titleAr: "السؤال الفصيح بـ (فعل + li؟) وتفضيل المصدر الصريح (infinitiv) بعد أفعال الطور!",
      titleTarget: "Upitne rečenice ('Glagol + li?') i uporaba infinitiva",
      summaryAr: "تُفضل الكرواتية القياسية في الأسئلة (نعم/لا) وضع الفعل أولاً متبوعاً بـ (li) بدلاً من (da li) مثل: (Govoriš li hrvatski? = هل تتكلم الكرواتية؟)؛ كما تُفضل **المصدر** بعد أفعال الطور والرغبة (Želim učiti، Moram ići)!",
      formulas: [
        { labelAr: "السؤال الفصيح الكرواتي: (Verb + li?)", pattern: "Dolaziš li sutra? (هل ستأتي غداً؟) · Jesi li kod kuće? (هل أنت في البيت؟ — صيغة طويلة!) · Znaš li?" },
        { labelAr: "أدوات الاستفهام الكرواتية الأصيلة", pattern: "Tko? (مَن؟!) · Što? (ماذا؟!) · Gdje? (أين؟) · Kada? (متى؟) · Kako? (كيف؟) · Zašto? (لماذا؟)" },
        { labelAr: "المصدر الصريح بعد (željeti, moći, morati, voljeti)", pattern: "Volim čitati knjige (أحب قراءة الكتب) · Moram raditi (يجب أن أعمل) · Želim putovati (أريد السفر)" },
      ],
      explanationAr: [
        "نقطة فارقة مهمة جداً في التمييز المعياري الكرواتي: 1) في الكرواتية، يُعدّ التعبير (Želim učiti، Moram ići) بالمصدر في ختام الجملة **أفصح وأكثر أصالة** من (Želim da učim)؛ 2) وفي الأسئلة يُفضَّل تركيب (Imate li...؟ / Možete li...؟) بدلاً من (Da li imate...؟)!",
        "تذكّر أيضاً الحرفين الأولين في السؤال: **Tko** (مَن؟ — مع التاء) و**Što** (ماذا؟ — مع الواو)، كما في الشارع والصحافة والكتب الكرواتية.",
      ],
      examples: [
        { target: "Govorite li hrvatski? — Da, malo, ali želim naučiti više.", ar: "هل تتحدثون الكرواتية (Govorite li)؟ — نعم قليلاً، ولكنني أريد أن أتعلّم المزيد (želim naučiti بالمصدر!)." },
        { target: "Tko je to i što želiš raditi večeras?", ar: "مَن هذا (Tko) وماذا (što) تريد أن تفعل (želiš raditi) هذا المساء؟" },
      ],
      mistakes: [
        { wrong: "Sam li na redu? (وضع الصيغة القصيرة sam قبل li في السؤال).", right: "Jesam li na redu?", whyAr: "في الأسئلة المباشرة مع li، يجب استخدام الصيغ الطويلة التوكيدية (jesam, jesi, je/jest, jesmo, jeste, jesu)." },
      ],
      quiz: [
        {
          promptAr: "أي صيغة سؤال هي الأفصح في الكرواتية المعيارية لـ (هل لديكم وقت؟)؟",
          options: ["Imate li vremena?", "Da imate vremena?", "Vi imati li vremena?", "Tko imate vremena?"],
          answerIndex: 0,
          explanationAr: "الترتيب القياسي الكرواتي في الأسئلة هو (الفعل + li + بقية الجملة): Imate li vremena?",
        },
      ],
    },
    {
      id: "hr-a1-accusative-and-locative-basics",
      level: "A1",
      titleAr: "المفعول به (akuzativ) والمكان الساكن (lokativ: u / na) وأول قواعد الإعراب",
      titleTarget: "Osnove padeža: Akuzativ (koga/što) i Lokativ (gdje)",
      summaryAr: "الأسماء المؤنثة تأخذ (-u) في المفعول به والاتجاه، و(-i) في السكون المكاني؛ بينما المذكر العاقل يأخذ (-a) في المفعول به، والمذكر غير العاقل لا يتغير في المفعول به ولكنه يأخذ (-u) في السكون!",
      formulas: [
        { labelAr: "Akuzativ (ماذا/مَن أرى؟ أو إلى أين أذهب؟)", pattern: "Vidim Zagreb (مذكر جماد لا يتغير) · Vidim brata (مذكر حي -a) · Pijem kavu (مؤنث -u) · Idem u školu" },
        { labelAr: "Lokativ (أين أنا الآن؟ بعد u / na / o / pri / po)", pattern: "u Zagrebu (مذكر/محايد -u) · na stolu (على الطاولة) · u školi / u Hrvatskoj (مؤنث -i!)" },
      ],
      explanationAr: [
        "انتبه للمطابقة الطريفة لأسماء البلدان التي تأتي على صيغة الصفة المؤنثة مثل **Hrvatska** (كرواتيا، وأصلها صفة): في السكون تأخذ (-oj) مثل الصفة: **u Hrvatskoj** (في كرواتيا — لا *u Hrvatski*!)؛ وفي الاتجاه تأخذ (-u): **u Hrvatsku** (إلى كرواتيا)!",
        "كذلك تحفظ القاعدة الذهبية لثنائي (u / na): حركة وانتقال (Kamo ideš?) ← أكوزاتيف؛ سكون وثبات (Gdje si?) ← لوكاتيف!",
      ],
      examples: [
        { target: "Živim u Hrvatskoj, radim u banci, a sada idem u trgovinu.", ar: "أسكن في كرواتيا (u Hrvatskoj سكون)، وأعمل في البنك (u banci بتحوّل k→c)، والآن أذهب إلى المتجر (u trgovinu حركة)." },
        { target: "Imam novu torbu i dobrog prijatelja iz Rijeke.", ar: "لديّ حقيبة جديدة (novu torbu أكوزاتيف مؤنث) وصديقٌ جيد (dobrog prijatelja أكوزاتيف مذكر حي) من رييكا." },
      ],
      mistakes: [
        { wrong: "Živim u Hrvatski / Idem u uredu.", right: "Živim u Hrvatskoj / Idem u ured.", whyAr: "Hrvatska اسمٌ صفويّ يأخذ -oj في اللوكاتيف (u Hrvatskoj)، والاتجاه إلى المكتب يأخذ الأكزاتيف (u ured)." },
      ],
      quiz: [
        {
          promptAr: "أي خيار صحيح لـ (أعيش في زغرب وأسافر إلى ألمانيا: Njemačka = صفويّة ألمانيا)؟",
          options: ["Živim u Zagrebu i putujem u Njemačku.", "Živim u Zagrebi i putujem u Njemačkoj.", "Živim u Zagreb i putujem u Njemačka.", "Živim u Zagrebu i putujem u Njemački."],
          answerIndex: 0,
          explanationAr: "السكون في مذكر زغرب يأخذ -u (u Zagrebu)، والاتجاه إلى Njemačka يأخذ الأكزاتيف -u (u Njemačku).",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "hr-a2-past-tense-perfekt",
      level: "A2",
      titleAr: "الماضي المركّب (perfekt): بناء اسم الفاعل الماضي (-o / -la / -lo / -li / -le) وموضع الكليتيك",
      titleTarget: "Prošlo vrijeme (perfekt) i glagolski pridjev radni",
      summaryAr: "يتشكل الماضي الكرواتي من (sam/si/je/smo/ste/su) + اسم الفاعل الماضي الذي يطابق الفاعل جنساً وعدداً؛ والمفرد المذكر فيه ينتهي بـ (-o: radio, bio, došao)!",
      formulas: [
        { labelAr: "نموذج التصريف الماضي (raditi = يعمل، ići = يذهب)", pattern: "Ja sam radio / radila · On je došao · Ona je došla · Dijete je spavalo · Oni su radili · One su radile" },
        { labelAr: "حذف الضمير وتقديم اسم الفاعل", pattern: "Bili smo na moru (كنا في البحر!) · Gledala je film (شاهدتْ فيلماً — لا تبدأ بـ *Je gledala*!)" },
        { labelAr: "النفي الماضي (nisam...)", pattern: "Nisam vidio prijatelja (لم أرَ صديقي) · Nije bilo lako (لم يكن سهلاً — محايد!)" },
      ],
      explanationAr: [
        "نقطة فارقة ممتعة: كلمة (dijete = طفل) محايدة مفرد (srednji rod jednine)، لذا يطابقها الماضي بـ (-lo): Dijete je zaspalo؛ أما جمعها (djeca = أطفال) فيعادل المفرد المؤنث إعرابياً أو الجمع في الاتفاق: **Djeca su se igrala** (بلاحقة -la مع جمع فعل su!)!",
        "وبينما يسقط (je) في الماضي المنعكس في الصربية، تميل الكرواتية المعيارية كثيراً لإظهاره أو حذفه، وإن كان الأسلوب الفصيح يحفظ غالباً: On se vratio أو Vratio se (بلا je أو معها في بعض التراكيب دون تعقيد، لكن *Vratio se kući* هو الطبيعي الفصيح).",
      ],
      examples: [
        { target: "Jučer smo posjetili stari grad i popili kavu uz more.", ar: "أمس زُرنا (smo posjetili) المدينة القديمة وشربنا القهوة بجانب البحر." },
        { target: "Djeca su se cijelo poslijepodne igrala u parku.", ar: "لعبَ الأطفالُ (djeca su + igrala) طوال فترة ما بعد الظهر في الحديقة." },
      ],
      mistakes: [
        { wrong: "Je bio dobar dan jučer (بدء الجملة بالكليتيك je).", right: "Bio je dobar dan jučer.", whyAr: "المساعد القصير je لا يقع في بداية الجملة إطلاقاً، بل يأتي بعد أول كلمة مشدودة." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول (ذهبتْ ماريّا إلى المطار: Marija + otići = يغادر، أوتيشلا مؤنث)؟",
          options: ["Marija je otišla u zračnu luku.", "Marija je otišao u zračnu luku.", "Je otišla Marija u zračnu luku.", "Marija otišla sam u zračnu luku."],
          answerIndex: 0,
          explanationAr: "Marija مؤنث مفرد، لذا يطابقها المساعد je واسم الفاعل المؤنث otišla.",
        },
      ],
    },
    {
      id: "hr-a2-future-i-and-infinitive-drop",
      level: "A2",
      titleAr: "المستقبل الأول (futur I) وقاعدة إسقاط (-i) الكرواتية الإملائية (Radit ću vs Doći ću)",
      titleTarget: "Futur I ('ću + infinitiv') i pravopisno pravilo ispadanja '-i'",
      summaryAr: "يمتلك المستقبل الكرواتي قاعدة إملائية فريدة: عند تقديم المصدر المنتهي بـ (-ti) على الفعل المساعد (ću/ćeš/će)، يُكتب منفصلاً ولكنه **يُسقط حرف (-i) الأخير** (Radit ću = سأعمل، Čitat ćemo = سنقرأ)؛ بينما المصادر بـ (-ći) تحتفظ به (Doći ću)!",
      formulas: [
        { labelAr: "مع كلمة قبل المساعد (يبقى -ti كاملاً)", pattern: "Sutra ću raditi (غداً سأعمل) · Mi ćemo putovati vlakom (سنسافر بالقطار)" },
        { labelAr: "تقديم المصدر بـ (-ti): إسقاط الـ (-i) في الكتابة والانفصال عن ću!", pattern: "Radit ću (سأعمل! — ليس *Radiću*) · Učit ćemo (سندرس!) · Pisat će (سيكتب)" },
        { labelAr: "مع المصادر المنتهية بـ (-ći): لا يسقط شيء", pattern: "Doći ću (سآتي) · Reći ćemo (سنقول) · Neću doći (لن آتي)" },
      ],
      explanationAr: [
        "هذه أهم علامة تفريق إملائية بين الكرواتية والصربية في الكتابة الحديثة! في الصربية تندمج كلمة واحدة (Радићу / Radiću)، أما في الكرواتية المعيارية فهما كلمتان منفصلتان مع إسقاط (-i) من آخر (-ti): **Radit ću**, **Kupit ćeš**, **Gledat ćemo** (وإن كان النطق المتصل متقارباً في السرعة حيث تندمج t+ć في النطق إلى ć)! ",
        "وتتجنب الكرواتية كذلك استخدام (da + مضارع) في المستقبل الأول وتلتزم بالمصدر الصريح.",
      ],
      examples: [
        { target: "Sutra ćemo posjetiti muzej, a navečer ćemo ići na koncert.", ar: "غداً سنزور المتحف، وفي المساء سنذهب إلى الحفلة." },
        { target: "Čekat ću te ispred ulaza; doći ću točno u pet sati.", ar: "سأنتظرك (Čekat ću بسقوط الـ i!) أمام المدخل؛ سآتي (doći ću) تماماً في الساعة الخامسة." },
      ],
      mistakes: [
        { wrong: "Raditi ću / Radiću (ترك -i أو دمج الكلمتين في الإملاء الكرواتي المعياري).", right: "Radit ću.", whyAr: "القاعدة الإملائية الكرواتية تكتب المصدر بـ -t منفصلاً عن المساعد ću إذا سبق المساعدَ: Radit ću." },
      ],
      quiz: [
        {
          promptAr: "أي كتابة إملائية كرواتية صحيحة لجملة (سنشاهد الفيلم غداً بدءاً بالفعل: gledati + ćemo)؟",
          options: ["Gledat ćemo film sutra.", "Gledati ćemo film sutra.", "Gledaćemo film sutra.", "Ćemo gledati film sutra."],
          answerIndex: 0,
          explanationAr: "عند بدء الجملة بمصدر -ti يسبق المساعدَ ćemo، يُحذف الحرف -i ويُكتب منفصلاً: Gledat ćemo.",
        },
      ],
    },
    {
      id: "hr-a2-seven-cases-and-prepositions",
      level: "A2",
      titleAr: "الحالات الإعرابية السبع: المضاف (genitiv)، المجرور (dativ)، والآلي (instrumental)",
      titleTarget: "Genitiv, Dativ, Instrumental i Vokativ u svakodnevnoj uporabi",
      summaryAr: "تستكمل خريطة الحالات السباعية بـ (genitiv: الملكية، دون bez، من iz/s، عند kod)، و(dativ: إلى شخص/اتجاه k/prema)، و(instrumental: الأداة وحدها، والرفقة مع s/sa)!",
      formulas: [
        { labelAr: "Genitiv (-a للمذكر/محايد، -e للمؤنث)", pattern: "čaša vode (كوب ماء) · bez mlijeka (بدون حليب) · kod liječnika (عند الطبيب) · puno ljudi (كثير من الناس)" },
        { labelAr: "Dativ (-u للمذكر/محايد، -i للمؤنث)", pattern: "dajem prijatelju (أعطي لصديقي) · pišem majci (أكتب لأمي بتحول k→c)" },
        { labelAr: "Instrumental: الأداة بدون 's' vs الرفقة بـ 's/sa'", pattern: "putujem vlakom (أسافر بالقطار - بلا s!) ↔ kava s mlijekom (قهوة بالحليب) · s prijateljem (مع صديقي)" },
      ],
      explanationAr: [
        "نقطة فارقة مهمة جداً في الكرواتية مع حرف الجر (s / sa = من أو مع): نضع **sa** (بالفتحة) فقط عندما تبدأ الكلمة التالية بأصوات الصفير (s, š, z, ž) أو تجمّع ساكن صعب النطق مثل (sa mnom = معي، sa sestrom = مع أختي، sa Zagrebom)؛ وما عدا ذلك نضع **s** المختصرة (s prijateljem، s mlijekom، s tobom)!",
        "تذكّر أن المفعول به للآلة والوسيلة (بواسطة القطار، بالقلم) يرفض حرف (s/sa) رفضاً باتاً في الكرواتية الفصحى: pišem olovkom، idem autom.",
      ],
      examples: [
        { target: "Svako jutro pijem čaj bez šećera i putujem na posao tramvajem.", ar: "كل صباح أشرب شاياً بدون سكر (bez + genitiv)، وأسافر إلى العمل بالترام (instrumental بدون s: tramvajem)." },
        { target: "Večeras idem u kino s prijateljem i sa sestrom.", ar: "هذا المساء أذهب إلى السينما مع صديقي (s prijateljem) ومع أختي (sa sestrom لأن الكلمة تبدأ بحرف s!)." },
      ],
      mistakes: [
        { wrong: "Putujem s vlakom / s sestrom.", right: "Putujem vlakom / sa sestrom.", whyAr: "وسيلة النقل تأتي في Instrumental بدون s؛ وأمام s/š/z/ž تُستعمل sa للطف الصوتي." },
      ],
      quiz: [
        {
          promptAr: "أي عبارة صحيحة لـ (أكتب بالقلم الرصاص: olovka = قلم رصاص)؟",
          options: ["Pišem olovkom.", "Pišem s olovkom.", "Pišem olovku.", "Pišem olovki."],
          answerIndex: 0,
          explanationAr: "تأخذ الأداة حالة Instrumental (-om للمؤنث) بدون حرف الجر s.",
        },
      ],
    },
    {
      id: "hr-a2-enclitic-order-rules",
      level: "A2",
      titleAr: "نظام الكليتيك في الموضع الثاني (enklitike) وتفادي أخطاء الترتيب",
      titleTarget: "Red enklitika u rečenici (Wackernagelovo pravilo)",
      summaryAr: "تخضع الضمائر القصيرة (mi, ti, mu, joj, me, te, ga, je, se) والأفعال المساعدة القصيرة لترتيب صارم في الموضع الثاني من الجملة أو العبارة، حيث يتصدر المساعد كل الضمائر ما عدا (je) الذي يتراجع للآخر!",
      formulas: [
        { labelAr: "الترتيب المعياري داخل الكتلة", pattern: "[li] → [sam/si/smo/ste/su · ću · bih] → [داتيف: mi/ti/mu] → [أكوزاتيف: me/te/ga/je] → [se] → [je الغائب المفرد!]" },
        { labelAr: "تجاور (je + je) أو (je + se)!", pattern: "Ona ju je vidjela (عند اجتماع أنثى أكوزاتيف je + مساعد je، تتحول الضمير إلى ju: ju je!!) · Vratio se (تسقط je مع se غالباً)" },
      ],
      explanationAr: [
        "حيلة كرواتية فصيحة في غاية الأناقة: ما دامت صيغة (je) قد تعني (هي - مفعول به) وقد تعني (هو يكون - فعل مساعد)، كيف نقول «هو رآها»؟ لو قلتَ *On je je vidio* لكان الصوت متكرراً ومملاً؛ لذا تقلب الكرواتية الضمير الأول إلى **ju**: **On ju je vidio!**",
        "كذلك لاحظ أن الفاصلة (الجملة الفرعية أو النعت الطويل ككلمة أولى) لا تحسب ككلمة منفصلة إذا استقلّت كعبارة طويلة، لذا تضع الكليتيك بعد أول كلمة مشدودة أو بعد الاسم الكامل (Moj dobri prijatelj Marko mi je pomogao).",
      ],
      examples: [
        { target: "On ju je odmah prepoznao i dao joj je ključ.", ar: "تعرّف عليها فوراً (ju je بدلاً من je je!) وأعطاها المفتاح (joj je)." },
        { target: "Jesi li mu već vratio knjigu?", ar: "هل أعدتَ له (Jesi + li + mu) الكتاب بالفعل؟" },
      ],
      mistakes: [
        { wrong: "On je je vidio jučer.", right: "On ju je vidio jučer.", whyAr: "في الكرواتية المعيارية، عندما يجتمع ضمير المفعول به المؤنث (je) مع الفعل المساعد (je)، يجب تغيير الضمير إلى ju." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول (سألها اليوم: pitati = يسأل، ona = هي) في الماضي الكرواتي السليم؟",
          options: ["Pitao ju je danas.", "Pitao je je danas.", "Je ju pitao danas.", "Pitao joj je danas."],
          answerIndex: 0,
          explanationAr: "فعل pitati يأخذ مفعولاً به (ju في الأكزاتيف، لأنها تجاور je المساعدة) ثم المساعد je في آخر الكتلة.",
        },
      ],
    },
    {
      id: "hr-a2-imperative-and-comparison",
      level: "A2",
      titleAr: "الأمر والنهي (Nemoj + infinitiv / Ne + أمر) والمقارنة والتفضيل (-iji / naj-)",
      titleTarget: "Imperativ, zabrane ('Nemoj + infinitiv') i stupnjevanje pridjeva",
      summaryAr: "يصاغ الأمر الكرواتي من جذر المضارع؛ والنهي يجمع (Nemoj / Nemojte + المصدر الصريح: Nemoj kasniti!) أو (Ne + فعل أمر ناقص)؛ بينما تقارن الصفات بـ (-iji/-ji) وتُفضّل بـ (naj-) المتصلة تماماً!",
      formulas: [
        { labelAr: "الأمر (ti / mi / vi)", pattern: "Čitaj! / Čitajte! (اقرأ/اقرأوا) · Reci mi! (أخبرني) · Idemo! (هيا نذهب!)" },
        { labelAr: "النهي الكرواتي القياسي (Nemoj + infinitiv)", pattern: "Nemoj zaboraviti! (لا تنسَ!) · Nemojte se bojati (لا تخافوا!) · Ne brini! (لا تقلق)" },
        { labelAr: "المقارنة والتفضيل (ملتصق بـ naj-)", pattern: "nov → noviji → najnoviji · lijep → ljepši (تقصّر الإييكافية lje-!) → najljepši · dobar → bolji → najbolji" },
      ],
      explanationAr: [
        "تفصيل كرواتي مهم في المقارنة الإييكافية (ije → je): الصفات الطويلة مثل (lijep = جميل، bijel = أبيض، vrijedan = مجتهد) تقصُر إمالتها عند المقارنة والتفضيل لتصبح (je): **ljepši / najljepši** (أجمل/الأجمل)، **bjelji** (أكثر بياضاً)!",
        "كذلك لاحظ النهي الكرواتي اللطيف بالمصدر بعد (Nemoj): Nemojte se ljutiti (لا تغضبوا)، حيث يلتصق الضمير الانعكاسي se بالموضع الثاني بعد Nemojte مباشرةً!",
      ],
      examples: [
        { target: "Molim vas, uđite i sjednite; nemojte se žuriti!", ar: "من فضلكم ادخلوا واجلسوا؛ ولا تستعجلوا (nemojte se žuriti)!" },
        { target: "Dubrovnik je jedan od najljepših gradova na Jadranu.", ar: "دوبروفنيك واحدة من أجمل المدن (najljepših بتقصير ije → je) على البحر الأدرياتيكي." },
      ],
      mistakes: [
        { wrong: "najljepši كـ *naj lijepši* أو *najlijepši*.", right: "najljepši.", whyAr: "تتصل البادئة naj- بالصفة المقارنة ككلمة واحدة وتقصر الإمالة إلى ljepši." },
      ],
      quiz: [
        {
          promptAr: "أي صيغة صحيحة لـ (أجملُ من هذا: lijep = جميل)؟",
          options: ["ljepši od ovoga", "lijepiji od ovoga", "najljepši od ovoga", "više lijep od ovoga"],
          answerIndex: 0,
          explanationAr: "المقارنة من lijep غير قياسية وتقصر إمالتها إلى ljepši (وللمقارنة نستخدم od + genitiv أو nego).",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "hr-b1-verbal-aspect-pairs",
      level: "B1",
      titleAr: "المظهر الفعلي السلافي في الكرواتية: الأفعال الناقصة مقابل التامة (nesvršeni vs svršeni vid)",
      titleTarget: "Glagolski vid: nesvršeni i svršeni glagoli",
      summaryAr: "تفرّق الكرواتية بشدة بين الفعل الناقص (العملية أو العادة المستمرة: raditi, pisati, čitati) والفعل التام (الإنجاز الواحد المكتمل: uraditi, napisati, pročitati)؛ والأخير لا يعبر عن الحاضر الجاري الآن!",
      formulas: [
        { labelAr: "أهم الأزواج الفعلية (ناقص ↔ تام)", pattern: "pisati ↔ napisati · čitati ↔ pročitati · kupovati ↔ kupiti · dolaziti ↔ doći · govoriti ↔ reći" },
        { labelAr: "الفارق الدقيق في المستقبل والأمر", pattern: "Pisat ću pismo (سأكتب لفترة) ↔ Napisat ću pismo (سأُتمّ كتابة الرسالة!)" },
      ],
      explanationAr: [
        "نقطة فارقة لا غنى عنها في مستوى B1: عند الإجابة عن «ماذا تفعل الآن؟» (Što sada radiš?)، يجب استعمال الفعل الناقص فقط (Učim hrvatski، Kuham ručak). أما إذا أردت أن تذكر متى ستنجز عملاً في المستقبل، فالمصدر التام مع ću يُبرِز الإتمام: Pročitat ću tu knjigu do petka (سأفرغ من قراءة ذلك الكتاب قبل الجمعة)!",
        "وبالمثل، النهي العام والنصيحة الدائمة بعد (Nemoj) يفضلان الناقص أحياناً للعادة، والتام للتحذير من حادثة محددة: Nemoj zaboraviti (لا تنسَ — تام لحدث محدد) vs Ne zaboravljaj svoje korijene (لا تنسَ جذورك — ناقص دائم).",
      ],
      examples: [
        { target: "Dugo sam pisao tu knjigu, ali napokon sam je napisao prošli mjesec.", ar: "كتبتُ ذلك الكتاب لمدة طويلة (pisao ناقص للاستغراق)، ولكنني أتممتُ كتابته أخيراً الشهر الماضي (napisao تام)." },
        { target: "Svaki dan kupujem novine, ali danas ću kupiti samo časopis.", ar: "كل يوم أشتري الصحيفة (عادة ← kupujem)، ولكن اليوم سأشتري مجلةً فقط (حدث واحد ← kupit ću / ću kupiti)." },
      ],
      mistakes: [
        { wrong: "Upravo sada napišem poruku prijatelju (استعمال التام للحاضر اللحظي).", right: "Upravo sada pišem poruku prijatelju.", whyAr: "اللحظة الراهنة (sada) تتطلب دائماً الفعل الناقص (pišem) لا التام." },
      ],
      quiz: [
        {
          promptAr: "أي فعل يعني (أنهيتُ شرب القهوة بالفعل: piti = يشرب، popiti = يشرب حتى الآخر)؟",
          options: ["Popio sam kavu.", "Pio sam kavu svaki dan.", "Pijem kavu sada.", "Napisao sam kavu."],
          answerIndex: 0,
          explanationAr: "الفعل التام popiti يعبّر عن إتمام فعل الشرب كلياً.",
        },
      ],
    },
    {
      id: "hr-b1-relative-clauses-koji-sto-ciji",
      level: "B1",
      titleAr: "الجمل الموصولة: (koji / koja / koje) و(čiji = الذي يخصه) واستعمال (što) الصحيح",
      titleTarget: "Odnosne rečenice ('koji', 'čiji', 'što') i padežna prilagodba",
      summaryAr: "تأخذ أداة الوصل (koji) **جنسَ وعددَ** الاسم الذي قبلها، لكن **حالتها الإعرابية** تتحدد بدورها داخل جملة الصلة؛ كما تظل (što) ثابتةً بعد الضمائر المحايدة الشاملة مثل (sve, ono, ništa)!",
      formulas: [
        { labelAr: "التطابق المتقاطع في (koji)", pattern: "Čovjek koji živi ovdje (فاعل ← koji) ↔ Čovjek kojega sam vidio (مفعول به عاقل ← kojega/kog!)" },
        { labelAr: "مع حروف الجر والمكان", pattern: "Grad u kojem živim (المدينة التي أسكن فيها) · Tvrtka za koju radim (الشركة التي أعمل لأجلها)" },
        { labelAr: "متى تُستخدم (što) وحدها؟", pattern: "Sve što znam (كل ما أعرفه!) · To je ono što tražim (هذا ما أبحث عنه)" },
      ],
      explanationAr: [
        "نقطة فارقة دقيقة في الكرواتية الراقية: في المفعول به المذكر العاقل، تفضل الكرواتية الكتابية الصيغة الكاملة (kojega) أو المألوفة (kojeg) بدلاً من الصيغة القصيرة (koga)، أو تفرق بينهما؛ والأجمل مع الحرف السابق هو (na kojem / u kojem / s kojim)!",
        "كذلك لاحظ استخدام (čiji / čija / čije = whose): Kolega čije je mišljenje važno (الزميل الذي رأيُه مهم).",
      ],
      examples: [
        { target: "Knjiga koju mi je posudila profesorica bila je izuzetno zanimljiva.", ar: "الكتابُ الذي أعارتني إياه الأستاذة (koju أكوزاتيف مؤنث يطابق knjiga) كان ممتعاً للغاية." },
        { target: "Sve što ste rekli potpuno je točno.", ar: "كل ما قلتموه (Sve što) صحيح تماماً (točno بالـ o الكرواتية!)." },
      ],
      mistakes: [
        { wrong: "To je sve koje želim reći.", right: "To je sve što želim reći.", whyAr: "بعد الكلمات השاملة المحايدة (sve, ono, to, nešto, ništa) لا تُستعمل koji، بل što." },
      ],
      quiz: [
        {
          promptAr: "أي جملة صحيحة لترجمة (الصديقة التي أساعدها: prijateljica، pomagati + dativ = يساعد)?",
          options: ["Prijateljica kojoj pomažem živi u Rijeci.", "Prijateljica koju pomažem živi u Rijeci.", "Prijateljica koja pomažem živi u Rijeci.", "Prijateljica čija pomažem živi u Rijeci."],
          answerIndex: 0,
          explanationAr: "فعل pomagati يتطلب حالة الداتيف؛ ومؤنث الداتيف من koja هو kojoj.",
        },
      ],
    },
    {
      id: "hr-b1-conditionals-ako-kad-bih",
      level: "B1",
      titleAr: "الشرط الواقعي (ako) وصيغة التلطف والاحتمال (kondicional I: bih, bi, bismo + -o/-la)",
      titleTarget: "Pogodbene rečenice ('ako / kad') i kondicional I ('bih')",
      summaryAr: "الشرط الحقيقي يستخدم (ako + مضارع/ماضٍ/مستقبل)؛ أما صيغة الأدب والافتراض الحاضر والمستقبلي (kondicional I) فتُبنى بـ (bih, bi, bi, bismo, biste, bi) + اسم الفاعل الماضي؛ مع تذكّر حرف الواو/الـ b السليم لكل شخص!",
      formulas: [
        { labelAr: "الشرط الواقعي بـ (ako = إذا)", pattern: "Ako imaš vremena, dođi na kavu! (إذا كان لديك وقت، تعال لاحتساء القهوة!)" },
        { labelAr: "Kondicional I للطلب المهذب والتمني", pattern: "Želio bih naručiti (أودّ أن أطلب) · Biste li mi mogli pomoći? (هل يمكنكم مساعدتي؟!)" },
        { labelAr: "الفرضية الحاضرة المخيّلة (Kad bih ...)", pattern: "Kad bih imao više vremena, naučio bih svirati klavir (لو كان لدي وقت أكبر لتعلّمت العزف على البيانو)" },
      ],
      explanationAr: [
        "نقطة فارقة في المعيارية الكرواتية: كثيرون في الحديث اليومي يعممون كلمة (bi) لكل الضمائر (*Ja bi išao* / *Mi bi htjeli*)، لكن القاعدة الكرواتية الفصحى تشدد على التصريف السليم لـ (biti) الشرطي: **ja bih**، **ti bi**، **on/ona/ono bi**، **mi bismo**، **vi biste**، **oni bi**!",
        "وعند السؤال بلطف في المطاعم والشوارع، يأخذ الفعل الشرطي الترتيب: **Biste li htjeli...?** أو **Bi li mogao...?**.",
      ],
      examples: [
        { target: "Biste li mi mogli reći gdje se nalazi najbliža ljekarna?", ar: "هل تتفضلون بإخباري أين تقع أقرب صيدلية (Biste li mi mogli)؟" },
        { target: "Kad bismo živjeli bliže moru, plivali bismo svaki dan.", ar: "لو كنا نسكن أقرب إلى البحر (Kad bismo živjeli)، لسبحنا كل يوم (plivali bismo)." },
      ],
      mistakes: [
        { wrong: "Mi bi htjeli rezervirati stol (في نص أو موقف محترم).", right: "Mi bismo htjeli rezervirati stol (أو Htjeli bismo...).", whyAr: "الضمير mi يتطلب في الفصحى الكرواتية bismo وليس bi." },
      ],
      quiz: [
        {
          promptAr: "أي خيار هو الأكثر تهذيباً وفصاحة في الكرواتية لطلب كوب ماء؟",
          options: ["Molio bih čašu vode.", "Molio bi čašu vode.", "Hoću da dajete vode.", "Daj mi čaša voda."],
          answerIndex: 0,
          explanationAr: "المتكلم المفرد في kondicional I يأخذ bih: Molio bih (أنا مذكر) أو Molila bih (أنا مؤنث).",
        },
      ],
    },
    {
      id: "hr-b1-futur-ii-and-reported-speech",
      level: "B1",
      titleAr: "المستقبل الثاني الشرطي (futur II: budem + -o/-la) ونقل الكلام بالزمن الأصلي",
      titleTarget: "Futur II ('budem radio') i neupravni govor",
      summaryAr: "المستقبل الثاني (futur II) أسلوب أصيل وحيّ جداً في الجمل الشرطية والزمنية التابعة (ako budem imao، kad budemo stigli)؛ وفي الكلام المنقول لا يتراجع الزمن بل يحتفظ المتكلم بزمنه الأصلي تماماً!",
      formulas: [
        { labelAr: "صياغة Futur II (budem, budeš, bude, budemo, budete, budu + اسم الفاعل)", pattern: "Kad budem završio studij, tražit ću posao (حين أُنهي دراستي سأبحث عن عمل) · Ako bude padala kiša (إن أمطرت)" },
        { labelAr: "نقل الكلام بدون مطابقة أزمنة (تظل الجملة على زمنها الأصلي)", pattern: "Rekla je da radi u bolnici (قالت إنها تعملُ الآن في المستشفى!) · Mislio sam da spavaš (ظننتُ أنك نائم)" },
      ],
      explanationAr: [
        "نقطة فارقة ممتعة ومريحة جداً في الكرواتية: عند استخدام (futur II) بـ (ako budem + ل-participle)، تضع الفعل الثاني (النتيجة) في المستقبل الأول (futur I): Ako budeš vrijedno učio, uspjet ćeš (إن تدرس باجتهاد، فستنجح)!",
        "أما في الكلام المنقول بعد (reći da / misliti da / čuti da / pitati)، فلا تغيّر الزمن الحاضر إلى الماضي أبداً إذا كان الحدث سارياً وقت قولِ صاحبه؛ وتذكّر تحويل الضمير إن لزم الأمر!",
      ],
      examples: [
        { target: "Čim budemo dobili odgovor, odmah ćemo vas obavijestiti.", ar: "حالما نكون قد حصلنا على ردٍ (budemo dobili)، سنبلغكم فوراً (ćemo vas obavijestiti)." },
        { target: "Kolega mi je javio da neće moći doći na sastanak jer je na putu.", ar: "أبلغني زميلي أنه لن يستطيع (neće moći مستقبلاً) الحضور للاجتماع لأنه في سفر (je مضارع!)." },
      ],
      mistakes: [
        { wrong: "Kad ću završiti fakultet, tražit ću posao (وضع Futur I داخل جملة زمنية بعد kad!).", right: "Kad završim fakultet / Kad budem završio fakultet, tražit ću posao.", whyAr: "الجمل الزمنية والشرطية التابعة بعد kad و čim لا تأخذ Futur I (ću)، بل المضارع التام أو Futur II (budem)." },
      ],
      quiz: [
        {
          promptAr: "أي تركيب صحيح لـ (عندما تصلون إلى المطار، اتصلوا بي: stići = يصل)؟",
          options: ["Kad stignete / Kad budete stigli u zračnu luku, nazovite me.", "Kad ćete stići u zračnu luku, nazovite me.", "Kad ste stizali, nazovite me.", "Kad bih stigli, nazovite me."],
          answerIndex: 0,
          explanationAr: "الجمل الزمنية المستقبلية بعد kad تقبل المضارع التام (stignete) أو Futur II (budete stigli)، ولا تأخذ ćete.",
        },
      ],
    },
    {
      id: "hr-b1-dative-experiencer-and-reflexive-se",
      level: "B1",
      titleAr: "الضمير (se) اللاشخصي وتعابير المشاعر والداتيف (Sviđa mi se / Spava mi se / Žao mi je)",
      titleTarget: "Upotreba povratne zamjenice 'se' i dativni izrazi",
      summaryAr: "يدخل الضمير الانعكاسي (se) مع الداتيف لتكوين أصدق التعابير النفسية والجسدية في الكرواتية (Sviđa mi se = يعجبني، Čini mi se = يبدو لي، Ide mi se = أرغب بالذهاب)؛ كما ينوب (se) عن المجهول والتبادل!",
      formulas: [
        { labelAr: "الإعجاب والظن (الشيء المحبوب فاعل، والمحب في الداتيف)", pattern: "Sviđa mi se ova glazba (تعجبني هذه الموسيقى) · Sviđaju mi se tvoji radovi (تعجبني أعمالك — جمع!)" },
        { labelAr: "المزاج الفيزيولوجي اللاشخصي (فاعل 3sg محايد + dativ + se)", pattern: "Spava mi se (أشعر بالنعاس) · Ne radi mi se danas (لا مزاج لي للعمل اليوم) · Pije mi se kava" },
        { labelAr: "الأحوال العاطفية بدون se", pattern: "Hladno mi je (أشعر بالبرد) · Žao mi je (يؤسفني) · Drago mi je (يسرني!)" },
      ],
      explanationAr: [
        "البنية العاطفية بالداتيف طريقة طبيعية لا مثيل لها في التعبير عن الرغبة الفطرية (أشتهي قهوةً ← Pije mi se kava؛ أريد النوم ← Spava mi se) بنعومة وتواضع تام!",
        "تذكّر الحفاظ على موافقة الفعل مع الشيء المُعجَب به في (sviđati se): إذا أحببتُ فيلمين قلتُ Sviđaju mi se oba filma.",
      ],
      examples: [
        { target: "Čini mi se da će uskoro pasti kiša; pomalo mi se spava.", ar: "يبدو لي (Čini mi se) أنها ستمطر قريباً؛ وأشعر قليلاً بالنعاس (mi se spava)." },
        { target: "Jako su nam se svidjeli hrvatski nacionalni parkovi.", ar: "أعجبتنا جداً (su nam se svidjeli جمع مذكر!) المتنزهات الوطنية الكرواتية." },
      ],
      mistakes: [
        { wrong: "Ja se sviđam ovu knjigu.", right: "Ova knjiga mi se sviđa (أو Sviđa mi se ova knjiga).", whyAr: "المُعجَب به (ova knjiga) هو الفاعل المرفوع مع sviđati se، والشخص في حالة الداتيف (mi)." },
      ],
      quiz: [
        {
          promptAr: "كيف تترجم بأناقة كرواتية أصيلة (أشتهي أكل آيس كريم: sladoled = آيس كريم)؟",
          options: ["Jede mi se sladoled.", "Ja jedem se sladoled.", "Sladoled jede mi.", "Imam jesti sladoled."],
          answerIndex: 0,
          explanationAr: "التركيب (جذر مضارع مفرد + داتيف الشخص + se) يعبّر عن الرغبة والشهية التلقائية.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "hr-b2-sibilarization-palatalization-alternations",
      level: "B2",
      titleAr: "التناوبات الصوتية (sibilarizacija, palatalizacija, nepostojano a) وإعراب الأسماء الشاذة",
      titleTarget: "Glasovne promjene: sibilarizacija, palatalizacija i nepostojano 'a'",
      summaryAr: "تشهد الكلمات الكرواتية تغيرات منتظمة لحروفها النهائية عند الإعراب: 1) تحوّل (k→c, g→z, h→s) في الداتيف/اللوكاتيف وجمع المذكر؛ 2) تحوّلها إلى (č, ž, š) في النداء والمشتقات؛ 3) سقوط الألف العابرة (nepostojano a)!",
      formulas: [
        { labelAr: "Sibilarizacija (k→c, g→z, h→s أمام -i)", pattern: "knjiga → u knjizi (في الكتاب!) · ruka → ruci · majka → majci · učenik → učenici (جمع) · bubreg → bubrezi" },
        { labelAr: "Palatalizacija (k→č, g→ž, h→š أمام -e / -i)", pattern: "prijatelj (e) / junak → junače! (يا بطل - vokativ) · Bog → Bože! · duh → duše!" },
        { labelAr: "Nepostojano 'a' (سقوط الحركة المتحرّكة)", pattern: "momak → momci · pas → psi (كلاب) · kratak → kratki · otac → oca (أب! مع سقوط t)" },
      ],
      explanationAr: [
        "انتبه للاستثناءات المعترف بها في (sibilarizacija) الكرواتية: أسماء الأعلام الشخصية، والأسماء الدالة على القرابة والحنان، والمقاطع المنتهية بـ (-cka, -čka, -tka, -ga بعضها) لا تتبدل: Luka → Luki، seka → seki، mačka → mački، kolegica، liga → ligi!",
        "كذلك لاحظ تناوب (l → o) في نهاية المقطع مثل (posao → posla = عمل)، (dio → dijela = جزء — حيث تبرز ije في المفرد المجرور!)، و(stol → stola)!",
      ],
      examples: [
        { target: "U ovoj knjizi piše sve o povijesti i glazbi, dragi prijatelju.", ar: "في هذا الكتاب (knjiga → knjizi) كُتب كل شيء عن التاريخ والموسيقى (glazba → glazbi)، يا صديقي العزيز (vokativ: prijatelju)." },
        { target: "Naš je posao danas bio vrlo zahtjevan, ali nismo odustali od cilja.", ar: "كان عملُنا (posao ← posla في بقية الحالات) اليوم شاقاً جداً، لكننا لم نتخلَّ عن الهدف." },
      ],
      mistakes: [
        { wrong: "u knjigi / sa mačci / moj otac → *otaca*.", right: "u knjizi / s mački / moga oca.", whyAr: "knjiga تطبّق فيها sibilarizacija (u knjizi)، بينما mačka تستثنى فتبقى mački، وotac تسقط تاءها وألفها (oca)." },
      ],
      quiz: [
        {
          promptAr: "أي صيغة صحيحة للمضاف إليه المفرد من (posao = عمل، مع سقوط الألف العابرة وعودة اللام l)؟",
          options: ["bez posla (من عمل / بلا عمل)", "bez posala", "bez posaola", "bez posli"],
          answerIndex: 0,
          explanationAr: "أصل الكلمة posal، انقلبت اللام في الآخر إلى o (posao) وعند إضافة اللاحقة سقطت الألف وعادت اللام (posla).",
        },
      ],
    },
    {
      id: "hr-b2-passive-participles-and-impersonal",
      level: "B2",
      titleAr: "المبني للمجهول (pasiv: biti + glagolski pridjev trpni) والبدائل اللاشخصية بـ (se)",
      titleTarget: "Trpni pridjev (pasiv) i bezlične konstrukcije sa 'se'",
      summaryAr: "تُكوّن الكرواتية المبني للمجهول من (biti + اسم المفعول -n/-en/-t)، وتضع الفاعل المنفذ (إن لزم) بعد (od + genitiv أو instrumental حسب السياق)؛ لكن التعبير الأكثر شيوعاً وطلاقةً في الحوار والصحافة يبقى المجهول الانعكاسي بـ (se)!",
      formulas: [
        { labelAr: "اسم المفعول (glagolski pridjev trpni)", pattern: "Pismo je napisano (كُتبتِ الرسالة) · Muzej je otvoren (المتحف مفتوح) · Vrata su zaključana (الباب مقفل — جمع محايد!)" },
        { labelAr: "البديل الصحفي والأكاديمي الطبيعي (se)", pattern: "U Hrvatskoj se govori hrvatski (تُتحدَّث الكرواتية في كرواتيا) · Puno se radi (يُعمل كثيراً)" },
      ],
      explanationAr: [
        "نقطة فارقة في المجهول: اسم المفعول يصف أيضاً **حالةً قائمةً** (صفةً ناتجة) تماماً مثل الإنجليزية والفرنسية: Trgovina je zatvorena (المتجر مغلق الآن)، Cesta je bila blokirana (كانت الطريق مسدودة)!",
        "كذلك انتبه للقاعدة الحديدية لجنس كلمة (vrata = باب) و(leđa = ظهر) و(novine = صحيفة): كلّها جمعٌ دائم! 그래서 نقول: Novine su zanimljive (الصحيفة مثيرة للاهتمام — جمع مؤنث)، وVrata su bila otvorena (الباب كان مفتوحاً — جمع محايد)!",
      ],
      examples: [
        { target: "Katedrala je sagrađena u srednjem vijeku i pažljivo je očuvana.", ar: "بُنيت الكاتدرائية (je sagrađena) في العصور الوسطى وحُفظت بعناية (je očuvana)." },
        { target: "Svi su dokumenti potpisani na vrijeme i već se obrađuju.", ar: "وُقّعت كل الوثائق (su potpisani) في الوقت المناسب وتُعالج بالفعل (se obrađuju)." },
      ],
      mistakes: [
        { wrong: "Novine je dobra danas (معاملة كلمة novine كمفرد مؤنث).", right: "Novine su dobre danas.", whyAr: "كلمة novine (صحيفة) هي جمع مؤنث دائماً (pluralia tantum)، لذا تأخذ الفعل والصفة في الجمع." },
      ],
      quiz: [
        {
          promptAr: "أي خيار صحيح لقول (هذه القاعة محجوزة / مشغولة: ova dvorana، zauzeti → zauzet/zauzeta)?",
          options: ["Ova dvorana je zauzeta.", "Ova dvorana su zauzete.", "Ova dvorana je zauzeto.", "Ova dvorana se zauzeo."],
          answerIndex: 0,
          explanationAr: "dvorana مفرد مؤنث، لذا يطابقها اسم المفعول المؤنث zauzeta.",
        },
      ],
    },
    {
      id: "hr-b2-verbal-adverbs-and-nouns",
      level: "B2",
      titleAr: "الحالان الفعليان (glagolski prilog sadašnji -ći و prošli -vši) والمصادر الاسمية (-nje / -će)",
      titleTarget: "Glagolski prilozi (-ći, -vši) i glagolske imenice (-nje)",
      summaryAr: "يربط الحال الفعلي الحاضر (-ći: čitajući = قارئاً) والحال الفعلي الماضي الأدبي (-vši: pročitavši = بعد أن قرأ) حدثين لنفس الفاعل بإيجاز بليغ؛ بينما تصنع اللاحقة (-nje) اسم المصدر الرسمي!",
      formulas: [
        { labelAr: "الحال الحاضر (-ći من 3pl مضارع الفعل الناقص فقط!)", pattern: "gledajući (مشاهداً) · smijući se (مبتسماً) · putujući (مسافراً — حدث متزامن مع نفس الفاعل!)" },
        { labelAr: "الحال الماضي (-vši من الفعل التام غالباً في الكتابة الفصحى)", pattern: "Vidjevši prijatelja, nasmiješio se (لما رأى صديقه، ابتسم!) · Stigavši kući (لدى وصوله للبيت)" },
        { labelAr: "المصادر الاسمية (-nje / -će)", pattern: "čitanje (القراءة) · učenje (التعلّم) · putovanje (السفر) · otkriće (الاكتشاف)" },
      ],
      explanationAr: [
        "تحذير نحوي ذهبي: يُمنع تماماً تكوين (-ći) من الفعل التام في الكرواتية المعيارية، ويُمنع اختلاف الفاعلين بين الحال والفعل الرئيسي! فإن اختلفا (مثلاً: بينما كنتُ أمشي، هطل المطر)، فالجملة تتطلب (Dok sam hodao, počela je kiša).",
        "لاحظ كيف تصنع الأسماء المصدرية بـ (-nje) جملاً موجزة ورصينة جداً في الكتابة الإعلامية والبحثية، متبوعةً دائماً بالمضاف إليه: Zaštita okoliša i očuvanje prirode (حماية البيئة وصون الطبيعة).",
      ],
      examples: [
        { target: "Šetajući obalom, razgovarali smo o planovima za buduće putovanje.", ar: "بينما كنا نتمشى على الساحل (Šetajući)، تحدثنا عن خطط الرحلة القادمة." },
        { target: "Pročitavši pismo do kraja, shvatio je svu ozbiljnost situacije.", ar: "بعد أن قرأ الرسالة حتى نهايتها (Pročitavši)، أدرك خطورة الموقف كاملةً." },
      ],
      mistakes: [
        { wrong: "Gledajući televiziju, zvono je zazvonilo (تباين الفاعلين: أنا التلفاز والجرس).", right: "Dok sam gledao televiziju, zazvonilo je zvono.", whyAr: "يجب تطابق فاعل الحال الفعلي -ći تماماً مع فاعل الفعل الرئيسي في الجملة." },
      ],
      quiz: [
        {
          promptAr: "أي خيار يمثل الحال الفعلي الماضي من (doći → došao = جاءَ، لحدث سابق للحدث الرئيسي في السرد الفصيح)؟",
          options: ["Došavši", "Dolazeći", "Doćići", "Došajući"],
          answerIndex: 0,
          explanationAr: "الحال الفعلي الماضي (glagolski prilog prošli) يُبنى على جذع الماضي + -vši ← Došavši.",
        },
      ],
    },
    {
      id: "hr-b2-numbers-agreement-and-collectives",
      level: "B2",
      titleAr: "قواعد إعراب الأعداد (1 vs 2–4 gen. sg. vs 5+ gen. pl.) والأعداد الجمعية (-oje / -orica)",
      titleTarget: "Sklonidba i slaganje brojeva s imenicama",
      summaryAr: "يخضع المعدود الكرواتي لتصنيف صارم: (1) يطابق؛ (2, 3, 4) تأخذ **مفرداً مجروراً بالمضاف إليه** (dva sata, tri knjige)؛ و(5+) تأخذ **جمعاً مجروراً بالمضاف إليه** (pet sati, deset knjiga) مع فعل مفرد محايد في الماضي!",
      formulas: [
        { labelAr: "القانون العددي الثلاثي", pattern: "1: jedan dan / jedna minuta · 2–4: dva dana / tri sata / četiri žene · 5+: pet dana / šest sati / deset žena" },
        { labelAr: "الجمع المختلط والأطفال (dvoje, troje, četvero)", pattern: "troje djece (ثلاثة أطفال! — لاحظ -ero بدلاً من -oro في الكرواتية: četvero, petero!)" },
        { labelAr: "مجموعة الذكور (dvojica, trojica, četvorica)", pattern: "Došla su dvojica prijatelja (جاء صديقان) · s trojicom kolega (مع ثلاثة زملاء)" },
      ],
      explanationAr: [
        "نقطة فارقة دقيقة في الكرواتية: في الأعداد الجمعية فوق ثلاثة (4، 5، 6...) تستخدم الكرواتية المعيارية (-ero): **četvero, petero, šestero** (دائماً بالإمالة e، على عكس الصربية četvoro, petoro)! فتقول: petero studenata (خمسة طلاب وطالبات).",
        "وكذلك في الجملة الفعلية: مع 2–4 مذكرين (Dva su brata došla)، ومع 5+ يأتي الفعل بصيغة المفرد المحايد: Pet je studenata položilo ispit.",
      ],
      examples: [
        { target: "Razgovarali smo puna dva sata, a onda smo radili još pet sati.", ar: "تحدثنا ساعتين كاملتين (puna dva sata)، ثم عملنا خمس ساعات إضافية (pet sati)." },
        { target: "U parku se igralo petero djece, dok su dvojica očeva razgovarala.", ar: "لعب في الحديقة خمسة أطفال (petero djece + مفرد محايد igralo)، بينما تحدث والدان (dvojica očeva)." },
      ],
      mistakes: [
        { wrong: "Imam pet knjige / Deset studenti je došlo.", right: "Imam pet knjiga / Deset studenata je došlo.", whyAr: "الأعداد من 5 فما فوق تفرض حالة Genitiv množine (جمع المضاف إليه: knjiga, studenata) والفعل المفرد المحايد." },
      ],
      quiz: [
        {
          promptAr: "أي شكل إملائي قياسي في الكرواتية للعدد الجمعي (أربعة أطفال: 4 مختلط)؟",
          options: ["četvero djece", "četvorica djece", "četiri djeca", "četvoro djece (في المعيار الصربي)"],
          answerIndex: 0,
          explanationAr: "المعيار الكرواتي للأعداد الجمعية فوق 3 يستعمل اللاحقة -ero: četvero, petero, šestero.",
        },
      ],
    },
    {
      id: "hr-b2-complex-conjunctions-purpose-contrast",
      level: "B2",
      titleAr: "روابط المقاصد والتناقض والتعليل: (kako bi / da bi)، (premda / iako)، و(unatoč + dativ!)",
      titleTarget: "Složeni veznici namjere, dopusnosti i suprotnosti",
      summaryAr: "الغاية الرفيعة تستخدم (kako bi + اسم فاعل أو da + kondicional)؛ والاستدراك يستخدم (premda / iako = رغم أن) وحرف الجر الكرواتي الأصيل (unatoč + dativ = رغم كذا) بدلاً من التركيب المجاور!",
      formulas: [
        { labelAr: "الغرض الرفيع (kako bih / bi / bismo)", pattern: "Učim svakodnevno kako bih tečno govorio hrvatski (أدرس يومياً لكي أتحدث الكرواتية بطلاقة)" },
        { labelAr: "الاستدراك: (iako / premda + جملة) vs (unatoč + dativ!)", pattern: "Premda je bilo hladno, šetali smo · Unatoč hladnoći, šetali smo (unatoč يأخذ داتيف!)" },
        { labelAr: "التقابل والسببية", pattern: "dok s druge strane (بينما من جهة أخرى) · budući da (بما أن...) · s obzirom na to da" },
      ],
      explanationAr: [
        "ثلاث علامات أسلوبية ترفع نصّك فوراً إلى الكرواتية الأصيلة: 1) **Budući da** في أول الجملة بمعنى (بما أن...) أرقى من تكرار zato što؛ 2) **Unatoč + dativ** (أو **usprkos + dativ**) بدلاً من جمل طويلة؛ 3) **Kako bih / kako bismo** للجمل الغائية المتقنة (لكي)، خصوصاً بعد الأفعال الرئيسية الماضية أو المعقدة!",
        "تذكّر أن الكلمات القصيرة (bih, bi, bismo) تتبع (kako) أو (da) مباشرةً وتأتي الضمائر بعدها.",
      ],
      examples: [
        { target: "Budući da je vlak kasnio, uzeli smo taksi kako bismo stigli na početak sastanka.", ar: "بما أن القطار تأخر (Budući da)، استقللنا سيارة أجرة لكي نصل (kako bismo stigli) في بداية الاجتماع." },
        { target: "Unatoč velikim poteškoćama, projekt je uspješno završen.", ar: "على الرغم من الصعوبات الكبيرة (unatoč + داتيف جمع velikim poteškoćama)، أُنجز المشروع بنجاح." },
      ],
      mistakes: [
        { wrong: "Zato jer sam umoran... / Unatoč lošeg vremena...", right: "Zato što sam umoran (أو Budući da...) / Unatoč lošem vremenu.", whyAr: "الرابط الصحيح هو zato što أو budući da (لا *zato jer*)؛ وunatoč يأخذ الداتيف دائماً (lošem vremenu)." },
      ],
      quiz: [
        {
          promptAr: "أي خيار صحيح ومطابق نحواً لجملة (جئنا رغم المطر: unatoč + kiša = مطر)؟",
          options: ["Došli smo unatoč kiši.", "Došli smo unatoč kiše.", "Došli smo unatoč kišu.", "Došli smo jer kiša."],
          answerIndex: 0,
          explanationAr: "حرف الجر unatoč (وكذلك usprkos) يقتضي حالة الداتيف (kiši).",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "hr-c1-counterfactual-and-aorist-imperfect-register",
      level: "C1",
      titleAr: "الشرط الامتناعي (da + perfekt ... kondicional II)، والأوريست الأدبي والماضي التام الأسبق",
      titleTarget: "Kondicional II, nestvarna pogodba, pluskvamperfekt i aorist",
      summaryAr: "يصاغ الندم والفرضية الماضية الممتنعة إمّا عبر (Da + perfekt ... kondicional I/II: bio bih došao)، ويفصل الأدب الكرواتي بين الماضي التام الأسبق (pluskvamperfekt: bijah/bio sam + -o/-la) والأوريست السردي (aorist)!",
      formulas: [
        { labelAr: "الشرط الامتناعي (kondicional II: bio bih + -o/-la أو kondicional I)", pattern: "Da sam znao za taj problem, bio bih ti odmah pomogao (لو علمتُ بتلك المشكلة، لكنتُ ساعدتُك فوراً!)" },
        { labelAr: "Pluskvamperfekt (حدث سبق حدثاً ماضياً)", pattern: "Kad smo došli u kino, film je već bio počeo (عندما وصلنا إلى السينما، كان الفيلم قد بدأ بالفعل)" },
        { labelAr: "Аorist في الأدب والانفعال", pattern: "Rekoh mu istinu! (قلتُ له الحقيقة!) · Pade mrak (حلّ الظلام فجأة)" },
      ],
      explanationAr: [
        "نقطة فارقة في الاستخدام الحديث vs الأكاديمي: رغم أن الكرواتية تحفظ صيغة **Kondicional II** (bio bih radio) في القواعد الوصفية والترجمات الأدبية، يكتفي المتحدثون والصحفيون اليوم في كثير من الجمل بـ **Kondicional I** (pomogao bih ti) مع (Da sam znao)؛ ومعرفة الاثنين شرطٌ لإتقان C1!",
        "كذلك لاحظ الفرق بين الأوريست السردي المختصر (dođoh, vidjeh, rekoh) وبين (imperfekt) الذي يُصاغ حصراً من الأفعال الناقصة لوصف أجواء الماضي الروائية.",
      ],
      examples: [
        { target: "Da smo krenuli sat vremena ranije, ne bismo bili zakasnili na trajekt.", ar: "لو انطلقنا قبل ساعة (Da smo krenuli)، لما كنا قد تأخرنا على العبّارة (ne bismo bili zakasnili)." },
        { target: "Prije nego što je stigao poziv, oni su već bili donijeli konačnu odluku.", ar: "قبل أن يصل الاتصال، كانوا بالفعل قد اتخذوا (su već bili donijeli — ماضٍ أسبق) القرار النهائي." },
      ],
      mistakes: [
        { wrong: "Ako sam bio znao, pomogao bih ti (استخدام ako بدل da في الفرضية الماضية الممتنعة).", right: "Da sam znao, pomogao bih ti.", whyAr: "الفرضيات غير المتحققة في الماضي تُفتح في الكرواتية بـ Da + perfekt لا بـ Ako." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تترجم بدقة الشرط الماضي المستحيل (لو لم تُمطر، لَذهبنا إلى الجبل: padati kiša، ići na planinu)؟",
          options: ["Da nije padala kiša, išli bismo na planinu.", "Ako ne pada kiša, išli bismo na planinu.", "Kad nije padala kiša, idemo na planinu.", "Unatoč kiši, bismo išli."],
          answerIndex: 0,
          explanationAr: "الامتناع الماضي يستخدم Da + الماضي في الشرط، والشرطي (kondicional) في الجواب.",
        },
      ],
    },
    {
      id: "hr-c1-polarity-indefinites-and-preposition-split",
      level: "C1",
      titleAr: "النفي المتطابق الإلزامي (nitko ne / ništa ne) وتقسيم الضمائر المنفية مع حروف الجر (ni s kim!)",
      titleTarget: "Dvostruka niječnica i neodređene zamjenice ('tko', 'nitko', 'netko', 'itko')",
      summaryAr: "تلتزم الكرواتية بالنفي المتعدّد (Nitko ništa nije vidio = لم يرَ أحدٌ شيئاً)؛ وعندما يقع حرفُ جرّ أمام ضمير منفي (nitko, ništa, nijedan)، ينقسم الضمير نصفين ليُقحَم الحرفُ بعد (ni): **ni o čemu** (عن لا شيء)، **ni s kim** (مع لا أحد)!",
      formulas: [
        { labelAr: "التطابق النفوي المتعدد", pattern: "Nitko nikada nije rekao ništa loše (لم يقل أحدٌ قط أيَّ شيءٍ سيئ!) · Nigdje ga nema" },
        { labelAr: "إقحام حرف الجر بين (ni-) والضمير!", pattern: "ni s kim (مع لا أحد! ليس *s nikim*) · ni o čemu (عن لا شيء) · ni na kakav način (بأي طريقة)" },
        { labelAr: "درجات الإبهام والتعميم (tko الجذر الكرواتي)", pattern: "netko (شخص ما) · itko (أي شخص — سؤال/شرط) · svatko (الجميع) · bilo tko / tko god (أيّاً كان)" },
      ],
      explanationAr: [
        "نقطة فارقة في الضبط الكرواتي: تذكر حرف الـ **(t)** في جذر (tko = مَن)؛ فهو يبقى محافظاً عليه في كل السلسلة المشتقة: **netko**، **nitko**، **svatko**، **itko**، **bilo tko** (بينما يسقط فقط في الحالات المائلة غير المرفوعة: nikoga، nikome، ni s kim)!",
        "إتقان انشقاق حرف الجر (ni + حرف الجر + الضمير الأساسي: ni od koga، ni za što، ni u čemu) هو سمة أسلوبية أصيلة لا غنى عنها في الكتابة المحترفة.",
      ],
      examples: [
        { target: "Ni o čemu nismo razgovarali jer nitko nije imao ništa novo za dodati.", ar: "لم نتحدث عن أي شيء (Ni o čemu) لأن أحداً لم يكن لديه شيء جديد ليضيفه (nitko ... ništa)." },
        { target: "Bilo tko može sudjelovati, pod uvjetom da poštuje pravila.", ar: "أيّاً كان (Bilo tko) يستطيع المشاركة، بشرط أن يحترم القواعد." },
      ],
      mistakes: [
        { wrong: "Ne razgovaram s nikim o ničemu (دمج حرف الجر قبل ni وترك tko/ništa).", right: "Ne razgovaram ni s kim ni o čemu.", whyAr: "يجب فصل البادئة ni- ووضع حرف الجر بينهما: ni s kim, ni o čemu." },
      ],
      quiz: [
        {
          promptAr: "أي كتابة كرواتية صحيحة لمجموعة (شخصٌ ما، لا أحد، الجميع)؟",
          options: ["netko, nitko, svatko", "neko, niko, svako", "netko, niko, svatko", "itko, nitko, svatkog"],
          answerIndex: 0,
          explanationAr: "الكرواتية المعيارية تحفظ حرف t في صيغة الرفع لجميع مشتقات tko: netko, nitko, svatko.",
        },
      ],
    },
    {
      id: "hr-c1-focus-word-order-and-passive-alternatives",
      level: "C1",
      titleAr: "إيقاع الجملة والحصر البؤري (aktuacija rečenice) وصيغ التعبير الموضوعي في البحث والإعلام",
      titleTarget: "Red riječi prema obavijesnoj strukturi i objektivni izričaji",
      summaryAr: "تستثمر الكرواتية إعرابها السباعي لتنظيم المعلومات بدقة: ما هو معلوم يبدأ الجملة (tema)، وما هو جديد وحاسم يختمها (rema)؛ كما توظف الصياغات اللاشخصية الصحفية والأكاديمية!",
      formulas: [
        { labelAr: "حرية التقديم والتأخير لتوجيه البؤرة (Tema → Rema)", pattern: "Ovaj je projekt osmislila naša ekipa (ابتكر هذا المشروعَ فريقُنا — إبراز الفاعل في الآخر!)" },
        { labelAr: "انظر كيف قُطع الاسم الطويل بالـ enklitika في الفصحى!", pattern: "Ovaj je projekt... (بدلاً من Ovaj projekt je... في الأسلوب الأدبي الفاخر!)" },
        { labelAr: "الصيغ اللاشخصية المحايدة", pattern: "Treba istaknuti da... (ينبغي التشديد على أن...) · Smatra se da... (يُعتقد أن...) · Vidljivo je da..." },
      ],
      explanationAr: [
        "نقطة أسلوبية رفيعة جداً في الأدب والصحافة الكرواتية: يجوز فصل الصفة الإشارية أو المالك عن اسمه بوضع الكليتيك (je / su / smo) بينهما — بل يُعدّ ذلك من علامات الذوق اللغوي الرفيع في الكرواتية المكتوبة! مثال: **Hrvatski je jezik bogat** (اللغة الكرواتية غنية)، أو **Lijepa naša domovino**!",
        "كذلك لاحظ أن كلمة (treba = ينبغي/يلزم) عندما تكون عامة لاشخصية تأخذ دائماً الغائب المفرد الثابت ولا تُجمع أبداً مع المفعول: **Treba kupiti knjige** (ينبغي شراء الكتب — ليس *Trebaju se kupiti* في الفصحى!).",
      ],
      examples: [
        { target: "Ovu je odluku donijelo vijeće nakon dugotrajne rasprave.", ar: "اتخذ هذا القرارَ (Ovu je odluku مقطوعة بالأناقة الأسلوبية) المجلسُ بعد نقاشٍ مطوّل." },
        { target: "Treba napomenuti da se ovakvi rezultati rijetko postižu bez sustavnog rada.", ar: "تجدر الإشارة (Treba napomenuti لاشخصي ثابت) إلى أن مثل هذه النتائج نادراً ما تتحقق دون عمل ممنهج." },
      ],
      mistakes: [
        { wrong: "Trebamo kupiti... مقبول، لكن الخطأ الشائع: *Trebaju se kupiti ove knjige* عند إرادة الوجوب اللاشخصي.", right: "Treba kupiti ove knjige.", whyAr: "استعمال treba بمعنى الوجوب العام اللاشخصي يظل دائماً بصيغة الغائب المفرد الثابت (treba + infinitiv)." },
      ],
      quiz: [
        {
          promptAr: "أي خيار صحيح لنقل عبارة (يجب مراعاة جميع القواعد: poštovati sva pravila) بأسلوب لاشخصي فصيح؟",
          options: ["Treba poštovati sva pravila.", "Trebaju poštovati sva pravila.", "Treba se poštuju sva pravila.", "Trebao je poštovati sva pravila."],
          answerIndex: 0,
          explanationAr: "الوجوب اللاشخصي العام يجمع صيغة treba الثابتة مع المصدر الصريح (poštovati).",
        },
      ],
    },
    {
      id: "hr-c1-croatian-lexical-norms-and-purism",
      level: "C1",
      titleAr: "المعجم الكرواتي المعياري وأسلوب التوليد اللغوي: التفرقة الدلالية والأسماء الكرواتية للشهور",
      titleTarget: "Normativna leksikologija i tvorba hrvatskih riječi",
      summaryAr: "تعتني الثقافة الكرواتية بإنشاء مصطلحات أصيلة من الجذور السلافية (jezično čistunstvo / twórczość) مثل (računalo = حاسوب، tipkovnica = لوحة مفاتيح، zračna luka = مطار، glazba = موسيقى) وتستخدم أسماء الشهور السلافية التراثية!",
      formulas: [
        { labelAr: "مصطلحات كرواتية أصيلة مميزة", pattern: "knjižnica (مكتبة) · kolodvor (محطة) · sveučilište (جامعة) · putovnica (جواز سفر) · zemljopis (جغرافيا) · tisuća (1000)" },
        { labelAr: "الأشهر الكرواتية في التواريخ (بالـ genitiv عند ذكر اليوم!)", pattern: "siječanj (1), veljača (2), ožujak (3), travanj (4), svibanj (5), lipanj (6) · Prvog svibnja (في الأول من مايو!)" },
      ],
      explanationAr: [
        "نقطة إعرابية وتاريخية أساسية لقراءة أي وثيقة أو تاريخ كرواتي: تُكتب التواريخ بصيغة المضاف إليه (genitiv) لليوم والشهر معاً: **15. ožujka** (петнаестог ожујка = في الخامس عشر من مارس، حيث تتحول ožujak إلى ožujka بسقوط الألف العابرة، وsiječanj إلى siječnja، وsvibanj إلى svibnja)!",
        "كذلك لاحظ الدقة بين المصطلحات المألوفة: (knjižnica = مكتبة استعارة) مقابل (knjižara = مكتبة بيع الكتب)!",
      ],
      examples: [
        { target: "Putujemo iz zračne luke u Zagrebu petog lipnja i vraćamo se dvadesetog srpnja.", ar: "نسافر من المطار (zračna luka) في زغرب في الخامس من حزيران (petog lipnja)، ونعود في العشرين من تموز (dvadesetog srpnja)." },
        { target: "Zaboravio sam putovnicu u sveučilišnoj knjižnici.", ar: "نسيتُ جواز السفر (putovnica) في مكتبة الجامعة (knjižnica)." },
      ],
      mistakes: [
        { wrong: "Danas je peti lipanj (للتاريخ؛ أو 5. lipanj في الوثائق بدون إعراب، بل يُفضّل أو يُنطق بالمضاف إليه لليوم المحدّد حدثٌ فيه: *Došao sam petog lipanj*).", right: "Došao sam petog lipnja (في الخامس من حزيران).", whyAr: "التواريخ التي تحدد يوم وقوع الحدث تأتي في الكرواتية بحالة Genitiv للرقم والشهر معاً (petog lipnja)." },
      ],
      quiz: [
        {
          promptAr: "أي تاريخ صحيح في الكرواتية لـ (في العاشر من أبريل / نيسان: travanj)?",
          options: ["desetog travnja", "deset travanj", "deseti travnju", "na desetog travanj"],
          answerIndex: 0,
          explanationAr: "يسقط الحرف العابر (a) من travanj في المضاف إليه فتصبح travnja، والعدد الترتيبي يأخذ -og ← desetog travnja.",
        },
      ],
    },
    {
      id: "hr-c1-verb-prefixes-and-derivational-precision",
      level: "C1",
      titleAr: "دلالات السوابق الفعلية (tvorba glagola prefiksima) والنحت الاسمي المعقد",
      titleTarget: "Prefiksalna tvorba glagola i suptilne značenjske nijanse",
      summaryAr: "تولّد الكرواتية معاني دقيقة ومتنوعة عبر إلصاق بادئات مكانية وزمانية بجذر فعل واحد (مثل pisati: potpisati = يوقّع، prepisati = ينسخ، upisati = يسجّل، opisati = يصف، propisati = يصف دواءً/ينصّ)!",
      formulas: [
        { labelAr: "خريطة البادئات حول (raditi / misliti / pisati)", pattern: "raz- (تفكير متعمق: razmisliti) · pre- (مبالغة/تحويل: pretjerati يبالغ، prevesti يترجم) · su- (اشتراك: sudjelovati يشارك!)" },
        { labelAr: "ثنائيات الاكتمال والتشبع (na- ... se / is- ... se)", pattern: "naspavati se (يشبع نوماً) · najesti se (يشبع أكلاً) · ispričati se (يعتذر! — انتبه: لا تخلط بين ispričati حكى، و ispričati se اعتذر!)" },
      ],
      explanationAr: [
        "نقطة فارقة مهمة جداً في المحادثة الكرواتية: الفعل **ispričati se** (بـ se) يعني **يعتذر** (Ispričavam se = أعتذر!)، بينما **ispričati** بدون se يعني يروي/يحكي قصة كاملة! (أما في بعض المناطق المجاورة فتختلف مع izvinjavati se).",
        "كذلك لاحظ التناوب الإملائي الطبيعي (z → s، b → p) عند التقاء البادئة بالحرف المهموس (jednačenje po zvučnosti): **iz + pričati → ispričati**، **pod + pisati → potpisati**، **raz + pisati → raspisati**!",
      ],
      examples: [
        { target: "Ispričavam se zbog kašnjenja; morao sam potpisati ugovor prije polaska.", ar: "أعتذرُ (Ispričavam se) عن التأخر؛ كان عليّ أن أوقّع (potpisati من pod+pisati!) العقد قبل المغادرة." },
        { target: "Moramo temeljito razmisliti prije nego što donesemo odluku.", ar: "يجب أن نفكر بعمق وتأنٍ (razmisliti) قبل أن نتخذ القرار." },
      ],
      mistakes: [
        { wrong: "podpisati / izpričati (عدم تطبيق التناوب الصوتي الإملائي للمهموس والمجهور).", right: "potpisati / ispričati.", whyAr: "الكتابة الصوتية الكرواتية تفرض قلب الدال والزاي إلى تاء وسين قبل الحروف المهموسة (pod+p → potp، iz+p → isp)." },
      ],
      quiz: [
        {
          promptAr: "ما المعنى الصحيح لجملة (Ispričavam se, nisam Vas vidio)?",
          options: ["أعتذر، لم أركم", "أحكي لكم قصةً لم تروها", "أشكركم لأنني رأيتكم", "أنسخُ ما رأيتموه"],
          answerIndex: 0,
          explanationAr: "الفعل الانعكاسي ispričati se / ispričavati se هو فعل الاعتذار الرسمي والودي القياسي في الكرواتية.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "hr-c2-three-dialects-shtokavian-kajkavian-chakavian",
      level: "C2",
      titleAr: "الوعي اللهجي الثلاثي الكرواتي: الشّتوكافية المعيارية مقابل الكايكافية (Kaj?) والتشاكافية (Ča?)",
      titleTarget: "Tri hrvatska narječja: štokavsko, kajkavsko i čakavsko",
      summaryAr: "إلى جانب الفصحى القياسية المبنية على الشّتوكافية (Što?)، تعتز كرواتيا بتراثها الحيّ في لهجتين عريقتين مسمّاتين بأداة «ماذا؟»: الكايكافية في الشمال وزغرب (Kaj? — مثل التحية Bog/Bok!) والتشاكافية على الساحل والجزر (Ča?)!",
      formulas: [
        { labelAr: "تقابل (ماذا؟) والعلامات المميزة", pattern: "Štokavski (المعيار): što? · Kajkavski (الشمال وزغرب): kaj? (Kaj delaš? = ماذا تفعل؟) · Čakavski (الساحل والجزر): ča? (Ča je?)" },
        { labelAr: "التأثير الكايكافي في زغرب اليومي", pattern: "kaj (ماذا/حقاً؟) · dečko (فتى) · puca (فتاة) · purger · مستقبَل بـ bum/buš (Kaj buš delal?)" },
      ],
      explanationAr: [
        "رغم أن الكرواتية المعيارية في المدارس والأخبار هي الشّتوكافية الإييكافية، فإن سماع «kaj» في مقاهي زغرب أو «ča» في سبليت وإستريا وأغانيها الشعبية جزء لا يتجزأ من الهوية الثقافية الكرواتية!",
        "تذكّر أيضاً كيف تثري هذه اللهجات الأدبَ الكرواتي الكلاسيكي (مثل روائع ميروسلاف كرليجا بالكايكافية، وماركو ماروليتش بالتشاكافية)، وفهمُ رموزها يكمل كفاءة مستوى C2.",
      ],
      examples: [
        { target: "Standardni hrvatski: «Što radiš danas?» — Zagrebački kajkavski u govoru: «Kaj delaš danas?»", ar: "الفصحى: «ماذا تفعل اليوم؟» — الدارجة الزغربية الكايكافية: «Kaj delaš danas?» (الكلمتان متفقتا المقام بوضوح)." },
        { target: "Na dalmatinskim otocima još se čuje drevno čakavsko narječje u klapskim pjesmama.", ar: "في الجزر الدالماسية لا تزال تُسمع اللهجة التشاكافية العريقة في أغاني الكلابا التراثية." },
      ],
      mistakes: [
        { wrong: "Kaj ste odlučili u službenom izvješću? (إقحام kaj اللهجية في وثيقة رسمية).", right: "Što ste odlučili... (في النص الرسمي).", whyAr: "الأسلوب الرسمي والأكاديمي الكرواتي يلتزم تماماً بالمعيار الشّتوكافي (što) ويتجنب kaj/ča." },
      ],
      quiz: [
        {
          promptAr: "لماذا سُمّيت اللهجات الكرواتية الثلاث (štokavski, kajkavski, čakavski) بهذه الأسماء؟",
          options: ["نسبةً إلى الكلمة المستخدمة لكلٍّ منها في السؤال (ماذا؟: što / kaj / ča)", "نسبة إلى ثلاثة ملوك قدماء", "نسبة إلى ثلاث مدن في الجنوب", "نسبة إلى ثلاثة فصول من السنة"],
          answerIndex: 0,
          explanationAr: "تُسمّى اللهجات السلافية الجنوبية الغربية بحسب صيغة أداة الاستفهام «ماذا؟» (što أو kaj أو ča).",
        },
      ],
    },
    {
      id: "hr-c2-nuanced-discourse-particles-valjda-zar-dakle",
      level: "C2",
      titleAr: "أدوات الخطاب الدقيقة ونبرة المحاور المثقف: (zar, valjda, dakle, naime, uostalom, doduše)",
      titleTarget: "Diskursne čestice i suptilni modalni izrazi",
      summaryAr: "تنبض المحاورات الكرواتية والمقالات الفكرية بأدوات دقيقة تنسج الموقف الذهني: (zar = أيعقل؟)، (valjda = لعل/على الأرجح)، (doduše = صحيح أن / وإن كان)، (uostalom = وعلى كل حال/فضلاً عن ذلك)، و(naime = ذلك أن)!",
      formulas: [
        { labelAr: "الشك والتعجب والاستدراك الحجاجي", pattern: "Zar zaista misliš tako? (أحقاً تظن ذلك؟!) · Doduše, ima i iznimaka (ومع الإقرار بأن هناك استثناءات...) · Uostalom, vrijeme će pokazati (وعلى كل حال، سيكشف الزمن)" },
        { labelAr: "التوضيح والاستنتاج (naime / dakle / stoga)", pattern: "Naime, problem je dublji (وذلك أن المشكلة أعمق) · Stoga je nužno djelovati (وعليه، من الضروري التحرك)" },
      ],
      explanationAr: [
        "تأمل وظيفة (doduše = وإن كان، للإنصاف نعم، ولكن...): تُعطي المتكلم الكرواتي المتمرس توازناً رائعاً عندما يعترف بجزئية صحيحة قبل أن ينتقل إلى نقضها أو استكمالها: Zadatak je doduše težak, ali nije nemoguć (صحيح أن المهمة صعبة، لكنها ليست مستحيلة)!",
        "بينما تربط (naime) بين ادعاء وتفسيره التفصيلي، وتلخص (dakle) أو (stoga) النتيجة المنطقية للفقرة كلها.",
      ],
      examples: [
        { target: "Rezultati su, doduše, ohrabrujući; naime, stopa rasta nadmašila je očekivanja.", ar: "إن النتائج، وإن كان يُقرّ بذلك (doduše)، مشجّعةٌ؛ وذلك أن (naime) معدل النمو قد فاق التوقعات." },
        { target: "Zar nisi dobio moju poruku? Valjda je došlo do greške na mreži.", ar: "ألم تتلقَّ رسالتي حقاً (Zar)؟ لا بد / لعله (Valjda) حدث خطأ في الشبكة." },
      ],
      mistakes: [
        { wrong: "Zato što... stoga... (تكرار السبب والنتيجة بطريقة متصادمة في جملة واحدة).", right: "Budući da... (أو) ..., stoga...", whyAr: "إما أن تبدأ السبب بـ budući da بلا stoga، أو تذكر الجملة الأولى وتبدأ النتيجة بـ stoga/zato." },
      ],
      quiz: [
        {
          promptAr: "أي أداة خطابية تعني (وعلى أية حال / وفضلاً عن ذلك) لختم حجة جانبية؟",
          options: ["uostalom", "zar", "valjda", "naime"],
          answerIndex: 0,
          explanationAr: "uostalom (after all / besides / على أية حال) تقوي الحجة بإضافة نقطة حاسمة ختامية.",
        },
      ],
    },
    {
      id: "hr-c2-academic-legal-connectors-and-dative-thanks",
      level: "C2",
      titleAr: "الربط الأكاديمي والقانوني المعقّد: (zahvaljujući + dativ، uslijed + genitiv، u skladu s)",
      titleTarget: "Visoki upravni, pravni i znanstveni stil",
      summaryAr: "تتبع الكتابات الأكاديمية والقانونية الكرواتية صرامة إعرابية دقيقة مع الروابط المركبة: (zahvaljujući + dativ = بفضل)، (uslijed + genitiv = جرّاء)، (povodom + genitiv = بمناسبة)، و(u pogledu + genitiv = فيما يخص)!",
      formulas: [
        { labelAr: "التمييز الدلالي الإعرابي للأسباب", pattern: "zahvaljujući trudu (بفضل الجهد ← إيجابي + dativ!) · uslijed nevremena (جرّاء العاصفة ← سلبي + genitiv) · zbog toga (بسبب ذلك)" },
        { labelAr: "التعبير العلمي الرسمي والمراجع", pattern: "S obzirom na navedene činjenice (بالنظر إلى الوقائع المذكورة) · U skladu s odredbama zakona (بما يتفق مع أحكام القانون)" },
      ],
      explanationAr: [
        "نقطة فارقة مهمة إملائياً ونحوياً في الكرواتية (C2): لاحظ وجود حرف الـ (i) الطويل في (u**slijed** = جرّاء) مقابل غيابها في ظرف المستقبل (sljedeći = التالي — بدون i!)؛ ولاحظ أن (zahvaljujući) تفرض الداتيف ولا تقبل الأزمات!",
        "كما تبرز في النصوص العالية بنية التقييم المستقل بالـ (imajući na umu = أخذاً في الحسبان) و(uzevši u obzir = بأخذ ... بعين الاعتبار).",
      ],
      examples: [
        { target: "Zahvaljujući iznimnoj suradnji znanstvenika, istraživanje je završeno u skladu s najvišim standardima.", ar: "بفضل التعاون الاستثنائي للعلماء (zahvaljujući + dativ)، أُنجز البحث بما يتفق مع أعلى المعايير (u skladu s + instrumental)." },
        { target: "Uzevši u obzir sve okolnosti, potrebno je donijeti dugoročnu strategiju.", ar: "بأخذ كل الظروف بعين الاعتبار (Uzevši u obzir)، من الضروري اعتماد استراتيجية طويلة الأمد." },
      ],
      mistakes: [
        { wrong: "Zahvaljujući teške krize... (خلط الحدث السلبي وتجاهل الداتيف).", right: "Uslijed teške krize (أو Zbog teške krize)...", whyAr: "الأحداث السلبية تأخذ uslijed أو zbog + genitiv؛ أما zahvaljujući فللإيجابيات فقط ومعها الداتيف." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تحترم الإملاء والنحو الكرواتي المعياري لـ (بفضل جهودِكم الكبيرة: vaš veliki trud)?",
          options: ["Zahvaljujući vašem velikom trudu...", "Zahvaljujući vašeg velikog truda...", "Uslijed vašem trudu...", "Zbog vašem trudu..."],
          answerIndex: 0,
          explanationAr: "zahvaljujući يقتضي الداتيف (vašem velikom trudu) ويعبّر عن الشكر على نتيجة إيجابية.",
        },
      ],
    },
    {
      id: "hr-c2-complex-noun-agreement-and-collectives",
      level: "C2",
      titleAr: "دقائق المطابقة الصرفية العليا: الأسماء المذكرة بـ (-a)، والأسماء الجمعية (braća, gospoda, lišće)",
      titleTarget: "Složeno slaganje imena na '-a' i zbirnih imenica ('braća', 'gospoda')",
      summaryAr: "بعض الأسماء في الكرواتية تخدع القارئ بمظهرها المؤنث رغم كونها جمعاً لمذكرين أو جماعة: فـ (braća = إخوة، gospoda = سادة، djeca = أطفال) تتصرف في الصفات كالمفرد المؤنث، ولكنها في الأفعال المساعِدة تأخذ غالباً الجمع (su)!",
      formulas: [
        { labelAr: "القاعدة المركّبة للأسماء الجمعية (braća, gospoda, djeca)", pattern: "Moja braća su stigla! (وصل إخوتي ← الصفة مؤنث مفرد Moja، الفعل المساعد جمع su، واسم الفاعل -la!)" },
        { labelAr: "الأسماء الجماعية غير المعدودة (lišće = أوراق، cvijeće = زهور، drveće = أشجار)", pattern: "Zeleno lišće je palo (سقطت الأوراق الخضراء ← مفرد محايد تامّ: Zeleno + je palo!)" },
        { labelAr: "مذكر على شكل مؤنث (kolega, sudac/vođe)", pattern: "Naš novi kolega je došao (زميلُنا الجديد جاء ← مذكر!)" },
      ],
      explanationAr: [
        "نقطة فارقة دقيقة جداً تثير إعجاب المتخصصين الكروات: قارن بين (djeca / braća / gospoda) و(lišće / cvijeće / kamenje)! المجموعة الأولى تتعلق بالبشر وتتوزع: الصفة والمفعول بصيغة المفرد المؤنث (Naša gospoda)، والفعل الحاضر في الجمع (gospoda razgovaraju)، والماضي في su + -la (gospoda su rekla)؛ أما المجموعة الثانية للنبات والأشياء فتبقى مفرداً محايداً خالصاً في كل شيء (Ovo lijepo cvijeće miriše)!",
        "كذلك لاحظ الجمع العادي لـ (kolega): **Moji dragi kolege su došli** (في الجمع تصبح الصفة جمعاً مذكراً Moji dragi، ويعود الاسم كأنه -e أو بتوافق كامل!).",
      ],
      examples: [
        { target: "Naša su se braća okupila za blagdane, dok je jesenje lišće već bilo opalo.", ar: "اجتمع إخوتُنا (Naša ... braća su se okupila) للأعياد، بينما كانت أوراق الخريف (jesenje lišće je bilo opalo — محايد مفرد!) قد تساقطت بالفعل." },
        { target: "Svi su naši kolege podržali ovu važnu inicijativu.", ar: "دعمَ جميعُ زملائنا (Svi naši kolege su podržali — جمع مذكر!) هذه المبادرة المهمة." },
      ],
      mistakes: [
        { wrong: "Moji braća su došli (جعل الصفة واسم الفاعل بصيغة جمع المذكر مع braća).", right: "Moja braća su došla.", whyAr: "كلمات braća وgospoda وdjeca تأخذ صفاتٍ واسم فاعل بصيغة -a (مفرد مؤنث في الشكل) مع الفعل الجمع su / dolaze." },
      ],
      quiz: [
        {
          promptAr: "أي خيار صحيح ومضبوط لـ (تلك الزهور العطرة تذبل: to mirisno cvijeće، venuti = يذبل)؟",
          options: ["To mirisno cvijeće vene.", "Ta mirisna cvijeća venu.", "Tih mirisnih cvijeće vene.", "Ona mirisna cvijeće je venulo."],
          answerIndex: 0,
          explanationAr: "cvijeće (زهور) اسم جماعي محايد مفرد (zbirna imenica srednjega roda)، لذا تبقى الصفة والفعل مفرداً محايداً.",
        },
      ],
    },
    {
      id: "hr-c2-proverbs-idioms-and-rhetorical-style",
      level: "C2",
      titleAr: "البلاغة الكرواتية العليا: الأمثال الشعبية (poslovice) والتعابير الاصطلاحية (frazemi)",
      titleTarget: "Poslovice, frazemi i vrhunac izražajne stilistike",
      summaryAr: "تكتمل الطلاقة في المستوى الأعلى C2 بتوظيف الأمثال الكرواتية الحكيمة والكنايات الحية في النقاش الفكري أو الحديث العفوي بأناقة وإيجاز (مثل: Bez muke nema nauke، Držati jezik za zubima، Svako dobro!)!",
      formulas: [
        { labelAr: "أمثال كرواتية مأثورة بإيقاعها المتوازن", pattern: "Tko rano rani, dvije sreće grabi (من يبكر يغنم سعادتيْن) · Po jutru se dan poznaje (يُعرف اليوم من صباحه) · Ispeci pa reci (فكّر ملياً قبل أن تتكلم!)" },
        { labelAr: "تعاير اصطلاحية رفيعة ودافئة", pattern: "biti na sedmom nebu (في قمة السعادة) · baciti oko na nešto (يلقي نظرة) · ići ruku pod ruku (يسيران جنباً إلى جنب)" },
      ],
      explanationAr: [
        "البلاغة الكرواتية تُعنى كثيراً بوضع المثل في مقدمة التفسير أو خاتمته دون إطالة: (Upravo zato stara poslovica kaže... = ولهذا تحديداً يقول المثل القديم...). لاحظ القافية الداخلية الذكية في (Ispeci pa reci = اخبزْها أولاً ثم قُلْها = فكّر ثم تكلّم)!",
        "كذلك تحظى العبارات المجازية التفاعلية مثل (ići ruku pod ruku = يتلازمان تماماً) بوجود واسع في التحليل الثقافي والصحفي الراقي.",
      ],
      examples: [
        { target: "«Ispeci pa reci» — mudro je pravilo koje nas uči promišljenosti u komunikaciji.", ar: "«فكّر قبل أن تتكلم (اخبز ثم قل)» — قاعدة حكيمة تعلمنا التروّي في التواصل." },
        { target: "Uspjeh i upornost oduvijek idu ruku pod ruku.", ar: "النجاح والمثابرة يسيران دائماً يداً بيد (ruku pod ruku)." },
      ],
      mistakes: [
        { wrong: "Ko rano rani (حذف الـ T الكرواتية من المثل في نص كرواتي).", right: "Tko rano rani, dvije sreće grabi.", whyAr: "في الكرواتية المعيارية، يُحفظ التزام المثل بصيغته الإييكافية وبحرف Tko." },
      ],
      quiz: [
        {
          promptAr: "ما المعنى المقصود من المثل الكرواتي الرمزي (Ispeci pa reci)?",
          options: ["فكّر جيداً ووزن كلماتك قبل أن تنطق بها", "تعلّم الطبخ قبل السفر", "تكلّم بسرعة قبل أن تنسى", "لا تثق بالوعود السريعة"],
          answerIndex: 0,
          explanationAr: "المثل ينصح بالتروّي والتفكير العميق في الكلام قبل إطلاقه.",
        },
      ],
    },
  ],
};
