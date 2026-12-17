import type { LanguagePronunciationCurriculum } from "./types";

export const JA_PRONUNCIATION: LanguagePronunciationCurriculum = {
  lang: "ja",
  nameAr: "اليابانية",
  nativeName: "日本語",
  flag: "🇯🇵",
  dir: "ltr",
  overviewAr:
    "منهج النطق الياباني الكامل (A1–C2): نظام المورا المتساوي (Mora)، الحروف المركبة مع يا-يو-يو الصغيرة (Yōon)، الشدة الصامتة (っ Sokuon)، المد الطويل، النون المقطعية (ん)، همس (i/u)، ونبرة الارتفاع (Pitch Accent).",
  rules: [
    {
      id: "ja-pron-a1-five-vowels-mora",
      level: "A1",
      categoryTagAr: "الإيقاع والمورا",
      titleAr: "الصوائت الخمسة (あいうえお) وإيقاع المورا المتساوي",
      titleTarget: "5 Vowels & Equal Mora Timing (モーラ)",
      summaryAr: "اليابانية تعتمد وحدات زمنية متساوية تماماً تُدعى (مورا)، وكل صائت نقي صافٍ.",
      formulas: [
        { labelAr: "الصوائت", pattern: "a /a/ | i /i/ | u /ɯ/ (شفاه مسطحة غير مدورة!) | e /e/ | o /o/" },
        { labelAr: "الحرف ん", pattern: "ん يشغل مورا كاملة لوحده! (ほん = هـُ-نْ = وحدتان)" },
      ],
      explanationAr: [
        "أهم سر في حرف (u / う): في اليابانية لا تُدوّر الشفتان بشدة كالعربية (أو)، بل تبقيان مسترخيتين مسطحتين /ɯ/.",
        "كل حرف هيراغانا (ما عدا المصغرة) يعادل نبضة زمنية واحدة متساوية؛ فـ (とおきょう とうきょう) أربع نبضات (to-o-kyo-o) وليس اثنتين!",
      ],
      soundCards: [
        { grapheme: "う / u", ipa: "/ɯ/", arabicApprox: "ضمة بلا تدوير الشفاه", sampleWord: "すし", sampleMeaningAr: "سوشي" },
        { grapheme: "ん / n", ipa: "/ɴ/", arabicApprox: "نون تشغل نبضة كاملة", sampleWord: "にほん", sampleMeaningAr: "اليابان (4 نبضات)" },
      ],
      examples: [
        { target: "わたしはにほんごをべんきょうします。", phonetic: "wa-ta-shi wa ni-hon-go o ben-kyo-o shi-ma-su", ar: "أنا أدرس اللغة اليابانية." },
      ],
      mistakes: [
        { wrong: "ابتلاع صوائت أو تسريع ん داخل المقطع السابق", right: "إعطاء ん زمنه المستقل في النبضة", whyAr: "نظام المورا يقيس التوازن الزمني الصحيح." },
      ],
      quiz: [
        { promptAr: "كم نبضة (مورا) في كلمة ほん (كتاب)؟", options: ["واحدة", "اثنتان (ho-n)", "ثلاث", "أربع"], answerIndex: 1, explanationAr: "النون المقطعية ん تأخذ مورا كاملة وحدها." },
      ],
    },
    {
      id: "ja-pron-a1-yoon-compounds",
      level: "A1",
      categoryTagAr: "الحروف المركبة",
      titleAr: "الأصوات المركبة المصغرة (ゃ ゅ ょ — Yōon) والشدة المزدوجة (っ)",
      titleTarget: "Yōon Compound Kana (きゃ・しゃ・ちゃ) & Sokuon (っ)",
      summaryAr: "إدخال (ゃ ゅ ょ) بحجم صغير يدمج الياء في الساكن، و(っ) الصغيرة تصنع وقفة مشددة.",
      formulas: [
        { labelAr: "المركبات", pattern: "きゃ→kya | しゃ→sha | ちゃ→cha | にゃ→nya | りゃ→rya" },
        { labelAr: "الشدة っ", pattern: "っ + C → وقفة صامتة بنبضة كاملة قبل الحرف التالي (きって = kit-te)" },
      ],
      explanationAr: [
        "الفرق بين (きや) الكبيرة و(きゃ) الصغيرة حاسم: الأولى مقطعا (كي-يا)، والثانية صوت واحد مدمج (كيا /kʲa/) في نبضة واحدة.",
        "حرف (っ) الصغير (Sokuon) يشبه الشدة العربية مع سكتة لحظية! قارن بين (きて تعالَ) و(きって طابع بريد).",
      ],
      soundCards: [
        { grapheme: "きゃ / しゃ / ちゃ", ipa: "/kʲa / ɕa / tɕa/", arabicApprox: "كيا / شا / تشا", sampleWord: "しゃしん", sampleMeaningAr: "صورة" },
        { grapheme: "っ (Sokuon)", ipa: "Cː (وقفة)", arabicApprox: "شدة مع وقفة نبضة", sampleWord: "きって", sampleMeaningAr: "طابع بريد", contrastWord: "きて", contrastMeaningAr: "تعالَ" },
      ],
      examples: [
        { target: "きょうはちょっときっちゃてんにいきます。", phonetic: "kyō wa chotto kissaten ni ikimasu", ar: "اليوم سأذهب قليلاً إلى المقهى." },
      ],
      mistakes: [
        { wrong: "حذف وقفة っ بين كلمتي いち و いっぱい", right: "いっぱい /ipːai/", whyAr: "سقوط التشديد يحول المعنى من 'مليء' إلى كلمة أخرى." },
      ],
      quiz: [
        { promptAr: "ما الفرق بين ひゃく و ひやく؟", options: ["لا فرق", "الأولى 2 مورا (hyaku مئة)، والثانية 3 مورا (hiyaku قفزة)", "الأولى فيها شدة", "الثانية صامتة"], answerIndex: 1, explanationAr: "الحجم الصغير ゃ يدمجها في الصوت السابق." },
      ],
    },
    {
      id: "ja-pron-a2-long-vowels",
      level: "A2",
      categoryTagAr: "المد الطويل",
      titleAr: "المدّ الطويل (長音) وقواعد كتابته (おう/えい/ー)",
      titleTarget: "Long Vowels & Spelling Patterns (おう, えい, ー)",
      summaryAr: "إطالة الحركة نبضةً إضافية تفرق بين عشرات الكلمات المتشابهة؛ والتركيب えい يمد الـ e لا الـ i!",
      formulas: [
        { labelAr: "أهم مدين خادعين", pattern: "o + u → ō (とうきょう = Tōkyō) | e + i → ē (せんせい = sensē)" },
        { labelAr: "مقارنة معنوية", pattern: "おばさん (خالة) vs おばあさん (جدة) | いえ (بيت) vs いいえ (لا)" },
      ],
      explanationAr: [
        "لا تنطق (せんせい) بقول (سين-سي-ي)، بل إطالة متصلة للفتحة الممالة: (سين-سيه /senseː/).",
        "كذلك (ありがとう) تنطق (أريغاتُو) بواو ممدودة موحدة دون قفزة نهائية في السريع.",
      ],
      soundCards: [
        { grapheme: "えい", ipa: "/eː/", arabicApprox: "إيه ممدودة (ليست آي)", sampleWord: "せんせい", sampleMeaningAr: "معلم" },
        { grapheme: "おう", ipa: "/oː/", arabicApprox: "أُو ممدودة", sampleWord: "とうきょう", sampleMeaningAr: "طوكيو" },
      ],
      examples: [
        { target: "せんせいはきょうとうきょうへいきます。", phonetic: "sensē wa kyō Tōkyō e ikimasu", ar: "المعلم ذاهب إلى طوكيو اليوم." },
      ],
      mistakes: [
        { wrong: "خلط おじさん (عم) مع おじいさん (جد)", right: "إطالة المقطع في おじいさん", whyAr: "المد يضاعف المدة الصوتية ويغيّر المعنى." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق كلمة えいが (فيلم) في اليابانية الطبيعية؟", options: ["/eɪɡa/", "/eːɡa/ بمد الكسرة الممالة", "/aɪɡa/", "/iːɡa/"], answerIndex: 1, explanationAr: "التركيب えい يُمد كصائت واحد طويل /eː/." },
      ],
    },
    {
      id: "ja-pron-a2-r-flap-f",
      level: "A2",
      categoryTagAr: "مخارج يابانية",
      titleAr: "الراء اليابانية الخاطفة (ら行) وحرف الفاء النفخية (ふ)",
      titleTarget: "Japanese Tap /ɾ/ (ら・り・る・れ・ろ) & Bilabial /ɸ/ (ふ)",
      summaryAr: "الراء اليابانية نقرة واحدة بين الراء واللام والدال الخفيفة، والـ ふ تخرج بنفخ بين الشفتين فقط.",
      formulas: [
        { labelAr: "حرف R", pattern: "ら り る れ ろ → /ɾ/ (نقرة سريعة خلف الأسنان العليا)" },
        { labelAr: "حرف F", pattern: "ふ → /ɸɯ/ (هواء بين الشفتين دون ملامسة الأسنان للشفة!)" },
      ],
      explanationAr: [
        "إياك وتكرار الراء كالعربية في (さくら أو ありがとう)! المس اللثة بطرف اللسان لمرة واحدة خاطفة فقط.",
        "في حرف (ふ = fu/hu)، لا تضع أسنانك العليا على شفتك السفلى؛ بل قرب الشفتين كما لو كنت تنفخ شمعة لطيفة وانطق (فو).",
      ],
      soundCards: [
        { grapheme: "ら・り・る", ipa: "/ɾ/", arabicApprox: "نقرة بين الراء واللام", sampleWord: "ありがとう", sampleMeaningAr: "شكراً" },
        { grapheme: "ふ", ipa: "/ɸɯ/", arabicApprox: "فاء شفوية ناعمة", sampleWord: "ふじさん", sampleMeaningAr: "جبل فوجي" },
      ],
      examples: [
        { target: "ふじさんははるにとてもきれいです。", phonetic: "Fujisan wa haru ni totemo kirei desu", ar: "جبل فوجي جميل جداً في الربيع." },
      ],
      mistakes: [
        { wrong: "نطق R اليابانية كراء مكررة أو W إنجليزية", right: "نقرة خفيفة سريعة واحدة", whyAr: "النقرة السريعة /ɾ/ تحفظ سلاسة الكلام الياباني." },
      ],
      quiz: [
        { promptAr: "كيف يخرج صوت الحرف ふ في اللغة اليابانية؟", options: ["بملامسة الأسنان للشفة السفلى", "بنفخ الهواء برفق بين الشفتين فقط", "من أقصى الحلق كالخاء", "بإطباق الشفتين تماماً"], answerIndex: 1, explanationAr: "هو صوت احتكاكي شفتاني /ɸ/." },
      ],
    },
    {
      id: "ja-pron-b1-devoicing",
      level: "B1",
      categoryTagAr: "همس الصوائت",
      titleAr: "قاعدة اختفاء الصائتين (i) و(u) المهموسين (す・し・き)",
      titleTarget: "Vowel Devoicing in です・ます・すき (無声化)",
      summaryAr: "الصائتان (i) و(u) يصبحان صامتين/مهموسين بين ساكنين مهموسين وفي ختام (desu / masu)!",
      formulas: [
        { labelAr: "نهاية الأفعال", pattern: "です → /des̥/ (دِسْ) | ます → /mas̥/ (ماسْ)" },
        { labelAr: "بين مهموسين", pattern: "すき (أحب) → /s̥ki/ (سْكي) | ひと (شخص) → /çito/ (شِتو)" },
      ],
      explanationAr: [
        "لهذا تسمع الياباني يقول (دِسْ!) و(أريغاتو غوزايماسْ!) بدلاً من (دِ-سو) و(ما-سو).",
        "عندما تقع (i/u) بين الحروف المهموسة (k, s, t, h, p) تسقط حنجرتها وتصبح مجرد همس: فـ (がくせい طالب) تُلفظ غالباً (غاكْ-سيه)، و(しち سبعة) ← (شْ-تشي).",
      ],
      soundCards: [
        { grapheme: "-です / -ます", ipa: "/des̥ / mas̥/", arabicApprox: "تسكين/همس الـ u", sampleWord: "ありがとうございます", sampleMeaningAr: "شكراً جزيلاً" },
        { grapheme: "すき / ひと", ipa: "/s̥ki / çito/", arabicApprox: "همس سريع للوسط", sampleWord: "すきです", sampleMeaningAr: "أحبه" },
      ],
      examples: [
        { target: "わたしはにほんりょうりがすきです。", phonetic: "watashi wa nihon ryōri ga s(u)ki des(u)", ar: "أنا أحب الطعام الياباني." },
      ],
      mistakes: [
        { wrong: "إبراز ضمة ثقيلة آخر كل جملة (ديسووو / ماسووو)", right: "des(u) / mas(u) بهمس خفيف", whyAr: "إطالة الضمة النهائية تجعل الأسلوب يبدو آلياً غير طبيعي." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق نهاية كلمة おはようございます في المحادثة الطبيعية؟", options: ["غوزايما-سووو", "غوزايما-سْ (بهمس الـ u)", "غوزايما-زا", "غوزايما-ي"], answerIndex: 1, explanationAr: "تسقط حركة u في です و ます إلى همس خفيف." },
      ],
    },
    {
      id: "ja-pron-b1-particles-wa-o-e",
      level: "B1",
      categoryTagAr: "حروف الربط",
      titleAr: "النطق الخاص لأدوات الربط (は→wa و を→o و へ→e)",
      titleTarget: "Special Particle Readings (は・を・へ)",
      summaryAr: "ثلاث هيراغانا يتغير نطقها بالكامل عندما تعمل أدوات ربط نحوية داخل الجملة.",
      formulas: [
        { labelAr: "تحولات الأدوات", pattern: "は (أداة الموضوع) → wa | へ (إلى) → e | を (مفعول به) → o" },
      ],
      explanationAr: [
        "حرف (は = ha) يقرأ /wa/ فقط عندما يكون أداة الموضوع في الجملة (わたしは)، أو في التحيتين التاريخيتين (こんにちは / こんばんは).",
        "وحرف (へ = he) يقرأ /e/ عندما يدل على الاتجاه إلى مكان (にほんへ).",
      ],
      soundCards: [
        { grapheme: "は (أداة)", ipa: "/wa/", arabicApprox: "وا", sampleWord: "こんにちは", sampleMeaningAr: "مرحباً" },
        { grapheme: "へ (أداة)", ipa: "/e/", arabicApprox: "إيه", sampleWord: "日本へ", sampleMeaningAr: "إلى اليابان" },
      ],
      examples: [
        { target: "こんにちは、わたしはえきへパンをかいにいきます。", phonetic: "konnichiwa, watashi wa eki e pan o kai ni ikimasu", ar: "مرحباً، أنا ذاهب للمحطة لشراء الخبز." },
      ],
      mistakes: [
        { wrong: "نطق こんにちは بـ ها في نهايتها (كونيتشيها)", right: "konnichiwa", whyAr: "は هنا بقاية أداة موضوع فتُلفظ wa." },
      ],
      quiz: [
        { promptAr: "كيف يُنطق الحرف へ عندما يعني 'إلى' في جملة 学校へ行きます؟", options: ["/he/", "/e/", "/wa/", "/be/"], answerIndex: 1, explanationAr: "أداة الاتجاه へ تنطق /e/." },
      ],
    },
    {
      id: "ja-pron-b2-n-assimilation",
      level: "B2",
      categoryTagAr: "تحولات النون",
      titleAr: "التحولات الستة لحرف النون المقطعية (ん = n / m / ŋ / nasal)",
      titleTarget: "Allophones of Moraic N (ん) in Context",
      summaryAr: "الحرف الوحيد الساكن المقطعي (ん) يغيّر مخرجه تلقائياً حسب الحرف الذي يليه.",
      formulas: [
        { labelAr: "قبل p/b/m", pattern: "ん + p/b/m → /m/ (しんぶん → shimbun، えんぴつ → empitsu)" },
        { labelAr: "قبل k/g", pattern: "ん + k/g → /ŋ/ (にほんご → nihongo)" },
        { labelAr: "قبل صائت/نهاية", pattern: "ん + V → صائت أنفي دون إغلاق (れんあい)" },
      ],
      explanationAr: [
        "رغم كتابة (しんぶん جريدة) بالـ n في اللاتيني أحياناً، يطابق الياباني الشفتين فينطقها بميم صريحة (/ɕimbɯɴ/).",
        "أما قبل (t, d, n, r, z) فتُلفظ نوناً لثوية عادية، وقبل الكاف والجيم تتراجع لمؤخرة اللسان /ŋ/.",
      ],
      soundCards: [
        { grapheme: "ん + ば/ぱ/ま", ipa: "/m/", arabicApprox: "م", sampleWord: "しんぶん", sampleMeaningAr: "جريدة /ɕimbɯɴ/" },
        { grapheme: "ん + か/が", ipa: "/ŋ/", arabicApprox: "ن خلفية", sampleWord: "にほんご", sampleMeaningAr: "اليابانية" },
      ],
      examples: [
        { target: "てんぷらとしんぶんをかんたんにかいました。", phonetic: "tempura to shimbun o kantan ni kaimashita", ar: "اشتريت التمبورا والجريدة ببساطة." },
      ],
      mistakes: [
        { wrong: "ربط ん بصائت بعدها كأنها な行 (きねん vs きんえん)", right: "きんえん (kĩ-en) بفصل النون الأنفية عن الـ e", whyAr: "إدغام ん مع الصائت التالي يخلط كلمتين تماماً مثل きねん (تذكار) و きんえん (ممنوع التدخين)." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق الـ ん في كلمة えんぴつ (قلم رصاص)؟", options: ["نون صلبة", "ميم /m/ لمجاورة الباء المهتزة/المهموسة p", "صامتة", "راء"], answerIndex: 1, explanationAr: "أمام p/b/m تنقلب ん إلى /m/." },
      ],
    },
    {
      id: "ja-pron-b2-pitch-accent-intro",
      level: "B2",
      categoryTagAr: "نبرة الطبقة",
      titleAr: "مقدمة نبرة الطبقة الصوتية (高低アクセント Pitch Accent)",
      titleTarget: "Pitch Accent Basics (High vs Low Mora)",
      summaryAr: "اليابانية لا تملك نبراً عضلياً كالإنجليزية بل تغيّر طبقة الصوت بين مرتفع (H) ومنخفض (L) لتمييز المعاني.",
      formulas: [
        { labelAr: "مبدأ أساسي", pattern: "المورا الأولى والثانية لا تتفقان أبداً في الطبقة (إما L-H أو H-L)!" },
        { labelAr: "أشهر ثنائيتين", pattern: "はし (HL = عيدان الأكل) vs はし (LH = جسر) | あめ (HL = مطر) vs あめ (LH = حلوى)" },
      ],
      explanationAr: [
        "إذا بدأت الكلمة منخفضة (L)، فالثانية ترتفع تلقائياً (H). وإذا بدأت مرتفعة (H)، فالثانية تهبط فوراً (L)!",
        "إتقان التفريق بين (HL هاشي = عيدان الطعام) و(LH هاشي = جسر) يزيل اللبس في المحادثة تماماً.",
      ],
      soundCards: [
        { grapheme: "はし (HL vs LH)", ipa: "H-L vs L-H", arabicApprox: "عالية-منخفضة vs منخفضة-عالية", sampleWord: "はし (HL)", sampleMeaningAr: "عيدان الأكل", contrastWord: "はし (LH)", contrastMeaningAr: "جسر" },
      ],
      examples: [
        { target: "あめ(HL)のひにあめ(LH)をたべます。", phonetic: "Ame (HL) no hi ni ame (LH) o tabemasu", ar: "في يوم المطر آكل الحلوى." },
      ],
      mistakes: [
        { wrong: "إعلاء الصوت بالقوة العضلية بدل رفع النغمة الموسيقية", right: "تحويل الطبقة بين هادئة ومرتفعة بدون تكلف", whyAr: "النبرة اليابانية طبقة ترددية (Pitch) لا ضغط صائت (Stress)." },
      ],
      quiz: [
        { promptAr: "ما القاعدة الحديدية للمقطعين الأول والثاني في نبرة طوكيو القياسية؟", options: ["دائماً متساويان", "دائماً مختلفان في الارتفاع (L ثم H أو H ثم L)", "المقطع الأول صامت دائماً", "الارتفاع في النهاية فقط"], answerIndex: 1, explanationAr: "لا تبدأ كلمة قياسية بـ HH أو LL أبداً." },
      ],
    },
    {
      id: "ja-pron-c1-pitch-patterns",
      level: "C1",
      categoryTagAr: "أنماط النبرة",
      titleAr: "الأنماط الأربعة للنبرة القياسية (平板・頭高・中高・尾高)",
      titleTarget: "Heiban, Atamadaka, Nakadaka & Odaka Patterns",
      summaryAr: "كيف نميز بين 'النبرة المسطحة Heiban' و'النبرة النهائية Odaka' عبر أداة الربط (が) التالية!",
      formulas: [
        { labelAr: "Heiban (0)", pattern: "L-H-H + が(H) — تبقى عالية مع الأداة (さくらが LHHH)" },
        { labelAr: "Odaka (N)", pattern: "L-H-H + が(L) — تهبط عند الأداة فقط! (おとこが LHHL)" },
      ],
      explanationAr: [
        "تسمع كلمتي (はし = طرف / LH) و(はし = جسر / LH) متشابهتين وحدهما، لكن عند إضافة (が) تتضح الحقيقة: الأولى هي Heiban فتستمر عالية (はしが LHH)، والثانية Odaka فتهبط على الأداة (はしが LHL)!",
        "تعلّم نمط (Heiban 0) هو أهم خطوة لتجنب اللكنة الأجنبية لأن معظم الأفعال والصفات المحايدة تتبعه.",
      ],
      soundCards: [
        { grapheme: "Heiban vs Odaka", ipa: "LHH(H) vs LHH(L)", arabicApprox: "ثبات الارتفاع vs هبوط الأداة", sampleWord: "さくらが", sampleMeaningAr: "أزهار الكرز (تثبت)" },
      ],
      examples: [
        { target: "さくら(0)がきれい(1)で、やま(2)がたかい(2)です。", phonetic: "sakura-ga (LHHH) kirei-de (HLLL) yama-ga (LHL)", ar: "الكرز جميل والجبل شاهق." },
      ],
      mistakes: [
        { wrong: "إسقاط النغمة بعد نهاية الكلمات المسطحة (Heiban)", right: "إبقاء طبقة الأداة عالية في كلمات Heiban", whyAr: "هبوط الأداة يحوّل Heiban إلى Odaka." },
      ],
      quiz: [
        { promptAr: "ما الفارق العملي بين نمط Heiban ونمط Odaka؟", options: ["طول الصائت", "أداة الربط اللاحقة تبقى مرتفعة في Heiban وتهبط في Odaka", "تشديد البداية", "لا فرق إطلاقاً"], answerIndex: 1, explanationAr: "الفرق يظهر بمجرد وصل الأداة (が/は)." },
      ],
    },
    {
      id: "ja-pron-c1-rendaku-compounds",
      level: "C1",
      categoryTagAr: "الإعلال المركب",
      titleAr: "ظاهرة الرينداكو (連濁) وتجهر الكلمات المركبة وقانون لايمان",
      titleTarget: "Rendaku (Sequential Voicing) & Lyman's Law",
      summaryAr: "عند دمج كلمتين تصبح بداية الكلمة الثانية مجهورة (k→g, s→z, t→d, h→b) ما لم تحوِ جهراً!",
      formulas: [
        { labelAr: "أمثلة الرينداكو", pattern: "て + かみ → てがみ (رسالة) | ひと + びと → ひとびと | やま + さくら → やまざくら" },
        { labelAr: "قانون لايمان", pattern: "إذا احتوى الجزء الثاني أصلاً على (g, z, d, b) ← يُمنع الرينداكو!" },
      ],
      explanationAr: [
        "لاحظ كيف تتحول (h) إلى (b) بالذات في المركبات: (ほん كتاب + はこ صندوق ← ほんだな? ほんばこ!).",
        "لكن وفق قانون لايمان، كلمة (おお + かぜ) تبقى (おおかぜ) لا (おおがぜ) لأن الكلمة الثانية تحتوي بالفعل على z المجهورة!",
      ],
      soundCards: [
        { grapheme: "k/t/s/h → g/d/z/b", ipa: "Voicing", arabicApprox: "تجهير أول الكلمة الثانية", sampleWord: "てがみ", sampleMeaningAr: "رسالة (手+紙)" },
      ],
      examples: [
        { target: "ほんだなのうえでくろいてがみをみました。", phonetic: "hondana no ue de kuroi tegami o mimashita", ar: "رأيت رسالة سوداء فوق رف الكتب." },
      ],
      mistakes: [
        { wrong: "نسيان الرينداكو في الكلمات الشائعة كـ てがみ و いけばな", right: "tegami, ikebana, origami", whyAr: "الرينداكو سمة قياسية في أغلب المركبات اليابانية الأصلية." },
      ],
      quiz: [
        { promptAr: "لماذا لم تتحول كلمة とも (رفيق) في ともだち في الجزء الثاني أم لماذا بقيت かぜ في おおかぜ؟", options: ["لأن كازي تحتوي أصلاً على z مجهورة (قانون لايمان)", "لأنها كلمة صينية", "لأنها طويلة", "لوجود شدة"], answerIndex: 0, explanationAr: "قانون لايمان يمنع التجهير إذا تضمن العنصر الثاني صوتاً مجهوراً أصلاً." },
      ],
    },
    {
      id: "ja-pron-c2-g-nasalization",
      level: "C2",
      categoryTagAr: "النطق الكلاسيكي الراقي",
      titleAr: "الجيم الأنفية (鼻濁音 /ŋ/) والنداء البلاغي في الإعلام والمسرح",
      titleTarget: "Bidakuon (Nasal G /ŋ/) in Broadcast & Formal Japanese",
      summaryAr: "في نشرات NHK والفصحى الرفيعة تنقلب الـ G الوسطى وأداة (が) إلى نون خلفية أنفية لطيفة /ŋ/.",
      formulas: [
        { labelAr: "الجيم الأنفية", pattern: "g وسط الكلمة وأداة が → /ŋ/ ناعمة (わたしが = watashi-nga)" },
        { labelAr: "الاستثناء", pattern: "أول الكلمة تبقى صلبة /ɡ/ (がっこう)" },
      ],
      explanationAr: [
        "إذا استمعت لمذيعي الأخبار في اليابان، ستلاحظ أن حرف (が) في وسط الكلمات مثل (にほんご، おんがく، だいがく) لا يُضرب بشدة بل ينساب بنعومة عبر الأنف /ŋ/ (كما في sing).",
        "معرفة هذا الصوت (Bidakuon) ترفع أذنك ومهارة نطقك السلس لمستوى النخبة الإعلامية.",
      ],
      soundCards: [
        { grapheme: "g وسطية (が)", ipa: "/ŋ/", arabicApprox: "غ أنفية ناعمة", sampleWord: "にほんご", sampleMeaningAr: "اليابانية الراقية" },
      ],
      examples: [
        { target: "おんがくがすきなひとがおおいです。", phonetic: "oŋŋakɯ ŋa s̥ki na çito ŋa oːi des̥", ar: "كثير من الناس يحبون الموسيقى." },
      ],
      mistakes: [
        { wrong: "تغليظ حرف g في وسط الكلمة بشدة مفرطة", right: "ترخيمها أو استخدام /ŋ/ اللطيفة", whyAr: "الترخيم يخفف احتكاك المخرج ويحفظ انسياب الجملة." },
      ],
      quiz: [
        { promptAr: "أين يظهر صوت Bidakuon الأنفي /ŋ/ في النطق الفصيح الياباني؟", options: ["في بداية الجملة", "في الحرف g داخل الكلمة وفي الأداة が", "في نهاية الأفعال", "بدل الشين"], answerIndex: 1, explanationAr: "أولى الكلمة تظل /ɡ/ صلبة والوسطى والأداة تميل للأنفية الراقية." },
      ],
    },
    {
      id: "ja-pron-c2-natural-contractions",
      level: "C2",
      categoryTagAr: "الاندماج الشفهي",
      titleAr: "الاختزالات الطبيعية السريعة (-ちゃう / -てる / -なきゃ) في السياق اليومي",
      titleTarget: "Conversational Contractions & Spoken Prosody",
      summaryAr: "تحولات التلاصق الصوتي الشفهي بين الأفعال والروابط التي يستخدمها جميع اليابانيين يومياً.",
      formulas: [
        { labelAr: "اندماج الأفعال", pattern: "ている → てる | てしまう → ちゃう | ておく → とく" },
        { labelAr: "اندماج الشرط/الوجوب", pattern: "なければ → なきゃ | としては → としちゃ" },
      ],
      explanationAr: [
        "في حديث حي ستسمع (たべちゃった = لقد أكلتُه كله، و してる = أفعل حالياً، و いかなくちゃ = يجب أن أذهب) بدل الصيغ المدرسية الطويلة.",
        "الضبط الدقيق لإيقاع هذه الاختزالات مع احترام المورا يجعل النطق متأصلاً وطبيعياً جداً.",
      ],
      soundCards: [
        { grapheme: "-てしまう → -ちゃう", ipa: "/tɕau/", arabicApprox: "تشاو", sampleWord: "わすれちゃった", sampleMeaningAr: "نسيت تماماً" },
      ],
      examples: [
        { target: "もう時間だから、行かなくちゃ。", phonetic: "mō jikan da kara, ikanakucha", ar: "لقد حان الوقت، عليّ أن أذهب." },
      ],
      mistakes: [
        { wrong: "استخدام الاختزالات العفوية في خطاب رسمي جداً", right: "استيعابها سماعياً واستعمالها فقط في الحوار الودي غير الرسمي", whyAr: "الوعي بالمقام اللغوي شرط لإتقان C2." },
      ],
      quiz: [
        { promptAr: "ما الأصل الكتابي للاختصار الشفهي たべちゃった؟", options: ["たべていた", "たべてしまった", "たべておいた", "たべたい"], answerIndex: 1, explanationAr: "てしまった تختصر دائماً إلى ちゃった." },
      ],
    },
  ],
};
