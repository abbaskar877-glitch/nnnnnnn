import type { LanguageGrammarCurriculum } from "./types";

export const EN_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "en",
  nameAr: "الإنجليزية (الأمريكية)",
  nativeName: "English",
  flag: "🇺🇸",
  dir: "ltr",
  overviewAr:
    "منهج قواعد اللغة الإنجليزية الكامل من الصفر (A1) حتى الاحتراف الأكاديمي والبلاغي (C2): الأزمنة، التراكيب، المبني للمجهول، الجمل الشرطية، القلب النحوي، والأساليب المتقدمة.",
  rules: [
    // ==================== A1 ====================
    {
      id: "en-a1-to-be",
      level: "A1",
      titleAr: "فعل الكينونة والضمائر الشخصية",
      titleTarget: "Verb to be & Subject Pronouns",
      summaryAr: "العمود الفقري لتعريف النفس والصفات والمهن والأماكن في الحاضر.",
      formulas: [
        { labelAr: "الإثبات", pattern: "Subject + am / is / are + Complement" },
        { labelAr: "النفي", pattern: "Subject + am not / isn't / aren't + Complement" },
        { labelAr: "السؤال", pattern: "Am / Is / Are + Subject + Complement?" },
      ],
      explanationAr: [
        "نستخدم (am) مع المتكلم المفرد (I) فقط.",
        "نستخدم (is) مع المفرد الغائب (he / she / it) أو أي اسم مفرد.",
        "نستخدم (are) مع الجمع والمخاطب (you / we / they).",
        "بعكس العربية التي تحذف فعل الكينونة في المضارع، الإنجليزية تلزم وجود (am/is/are) في كل جملة اسمية.",
      ],
      table: {
        titleAr: "جدول تصريف to be الكامل",
        headers: ["الضمير", "الإثبات", "الاختصار", "النفي المختصر"],
        rows: [
          ["I", "I am", "I'm", "I'm not"],
          ["You", "You are", "You're", "You aren't"],
          ["He / She / It", "He is", "He's", "He isn't"],
          ["We / They", "They are", "They're", "They aren't"],
        ],
      },
      examples: [
        { target: "I am a medical student from Baghdad.", ar: "أنا طالب طب من بغداد.", noteAr: "تستخدم am مع I" },
        { target: "She isn't ready for the trip yet.", ar: "هي ليست مستعدة للرحلة بعد.", noteAr: "نفي المفرد بـ isn't" },
        { target: "Are they at the library right now?", ar: "هل هم في المكتبة الآن؟", noteAr: "تقديم Are لصنع سؤال" },
        { target: "It is very warm today.", ar: "الجو دافئ جداً اليوم.", noteAr: "ضمير it للطقس والوقت" },
      ],
      mistakes: [
        { wrong: "He a good teacher.", right: "He is a good teacher.", whyAr: "لا يجوز حذف فعل الكينونة في الجملة الاسمية الإنجليزية." },
        { wrong: "Amn't I late?", right: "Aren't I late?", whyAr: "الاختصار القياسي في السؤال المنفي مع I هو Aren't I وليس Amn't." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة:",
          promptTarget: "My brother and I ___ in the same class.",
          options: ["is", "am", "are", "be"],
          answerIndex: 2,
          explanationAr: "الفاعل جمع (أخي وأنا = We)، لذا نستخدم are.",
        },
        {
          promptAr: "كيف تسأل بصيغة صحيحة؟",
          promptTarget: "___ your phone charged?",
          options: ["Is", "Are", "Am", "Does"],
          answerIndex: 0,
          explanationAr: "your phone اسم مفرد غير عاقل يأخذ Is.",
        },
      ],
    },
    {
      id: "en-a1-articles",
      level: "A1",
      titleAr: "أدوات التعريف والتنكير والجمع",
      titleTarget: "Articles (a / an / the) & Plurals",
      summaryAr: "التمييز الدقيق بين الاسم النكرة والمعرفة والجمع المنتظم والشاذ.",
      formulas: [
        { labelAr: "نكرة قبل صوت ساكن", pattern: "a + consonant sound (a book, a university)" },
        { labelAr: "نكرة قبل صوت علّة", pattern: "an + vowel sound (an apple, an hour)" },
        { labelAr: "معرفة محددة", pattern: "the + specific / unique noun" },
      ],
      explanationAr: [
        "العبرة بالصوت المنطوق لا بالحرف المكتوب: نقول (an hour) لأن h صامتة، و(a university) لأن u تنطق كصوت y.",
        "لا نضع (a/an) أبداً مع الجمع أو الأسماء غير المعدودة مثل (water, information, advice).",
        "نستخدم (the) عند الإشارة لشيء محدد سلفاً، أو وحيد في الكون (the sun, the internet)، أو مع التفضيل (the best).",
        "في الجمع العادي نضيف (-s)، وتُضاف (-es) بعد (s, x, z, sh, ch)، وتُقلب (y) المسبوقة بساكن إلى (-ies).",
      ],
      table: {
        titleAr: "الجمع المنتظم والشاذ الشائع",
        headers: ["النوع", "المفرد", "الجمع"],
        rows: [
          ["عادي", "book / car", "books / cars"],
          ["نهاية صفير", "bus / watch / box", "buses / watches / boxes"],
          ["ساكن + y", "city / story", "cities / stories"],
          ["شاذ أساسي", "man / woman / child / tooth / foot / person", "men / women / children / teeth / feet / people"],
        ],
      },
      examples: [
        { target: "I need an umbrella and a jacket.", ar: "أحتاج مظلةً وسترة.", noteAr: "صوت u هنا علّة في umbrella" },
        { target: "Wait half an hour at the main gate.", ar: "انتظر نصف ساعة عند البوابة الرئيسية.", noteAr: "h صامتة + بوابة محددة" },
        { target: "Music helps me focus.", ar: "الموسيقى تساعدني على التركيز.", noteAr: "بدون the عند التعميم لغير المعدود" },
      ],
      mistakes: [
        { wrong: "He gave me an advice.", right: "He gave me some advice / a piece of advice.", whyAr: "كلمة advice غير معدودة في الإنجليزية ولا تأخذ a/an أو s الجمع." },
        { wrong: "She is a honest person.", right: "She is an honest person.", whyAr: "حرف h في honest صامت فنبدأ بصوت علّة." },
      ],
      quiz: [
        {
          promptAr: "اختر الأداة المناسبة:",
          promptTarget: "She studies at ___ European university.",
          options: ["an", "a", "the a", "no article"],
          answerIndex: 1,
          explanationAr: "الكلمة تبدأ بصوت /j/ (مثل you) وهو صوت ساكن لذلك نستخدم a.",
        },
        {
          promptAr: "ما الجمع الصحيح لكلمة child؟",
          options: ["childs", "childes", "children", "childrens"],
          answerIndex: 2,
          explanationAr: "child جمعها الشاذ children بدون s.",
        },
      ],
    },
    {
      id: "en-a1-present-simple",
      level: "A1",
      titleAr: "المضارع البسيط وظروف التكرار",
      titleTarget: "Present Simple & Frequency Adverbs",
      summaryAr: "وصف العادات اليومية والحقائق الثابتة والجداول الزمنية.",
      formulas: [
        { labelAr: "مع I/You/We/They", pattern: "Subject + V1 (base)" },
        { labelAr: "مع He/She/It", pattern: "Subject + V1 + -s / -es / -ies" },
        { labelAr: "النفي والسؤال", pattern: "do / does + not + V1 | Do / Does + Subject + V1?" },
      ],
      explanationAr: [
        "مع الضمائر (he / she / it) نضيف (-s) للفعل في الإثبات فقط؛ وتعود الصيغة للمصدر بمجرد دخول (does / doesn't).",
        "تأتي ظروف التكرار (always, usually, often, sometimes, rarely, never) قبل الفعل الأساسي وبعد فعل الكينونة to be.",
        "يُستخدم أيضاً لجداول المواعيد الرسمية الثابتة مثل مواعيد القطارات والطائرات والدروس.",
      ],
      examples: [
        { target: "She usually drinks black coffee at seven.", ar: "هي عادةً تشرب قهوة سوداء في السابعة.", noteAr: "s الغائب + ظرف تكرار قبل الفعل" },
        { target: "He doesn't work on Fridays.", ar: "هو لا يعمل أيام الجمعة.", noteAr: "الفعل يعود للمصدر بعد doesn't" },
        { target: "The train leaves at 8:15 AM.", ar: "يغادر القطار الساعة ٨:١٥ صباحاً.", noteAr: "جدول مواعيد ثابت" },
      ],
      mistakes: [
        { wrong: "Does she likes music?", right: "Does she like music?", whyAr: "وجود Does يسحب علامة -s من الفعل الرئيسي." },
        { wrong: "I go always to school early.", right: "I always go to school early.", whyAr: "ظرف التكرار يسبق الفعل الأساسي." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة:",
          promptTarget: "My sister ___ three languages fluently.",
          options: ["speak", "speaks", "speaking", "is speak"],
          answerIndex: 1,
          explanationAr: "الفاعل مفرد غائب (she) في مضارع بسيط ← speaks.",
        },
        {
          promptAr: "اختر الترتيب الصحيح:",
          options: ["She is never late.", "She never is late.", "She don't never late.", "Never she is late."],
          answerIndex: 0,
          explanationAr: "ظرف التكرار يأتي بعد فعل الكينونة is.",
        },
      ],
    },
    {
      id: "en-a1-there-possessives",
      level: "A1",
      titleAr: "الوجود والإشارة والملكية",
      titleTarget: "There is/are, Demonstratives & Possessives",
      summaryAr: "التعبير عن وجود الأشياء والإشارة للقريب والبعيد ونسبة الملكية.",
      formulas: [
        { labelAr: "الوجود", pattern: "There is + singular/uncountable | There are + plural" },
        { labelAr: "الإشارة", pattern: "this / these (قريب) · that / those (بعيد)" },
        { labelAr: "الملكية", pattern: "Possessive adj (my, his) + Noun | Possessive pronoun (mine, his) | Noun's" },
      ],
      explanationAr: [
        "نستعمل ('s) للملكية مع المفرد (Ali's book)، ومع الجمع المنتهي بـ s نضع الفاصلة بعده فقط (students' bags).",
        "صفات الملكية (my, your, his, her, its, our, their) يتبعها اسم دائماً، أما ضمائر الملكية (mine, yours, his, hers, ours, theirs) فتقف وحدها دون اسم.",
        "تنطق this للمفرد القريب وthese للجمع القريب؛ وthat للمفرد البعيد وthose للجمع البعيد.",
      ],
      examples: [
        { target: "There are two pharmacies near my house.", ar: "يوجد صيدليتان قرب منزلي.", noteAr: "جمع ← There are" },
        { target: "These keys are mine, not yours.", ar: "هذه المفاتيح لي، وليست لك.", noteAr: "ضمائر ملكية مستقلة" },
        { target: "That is Omar's laptop on the desk.", ar: "ذاك حاسوب عمر على المكتب.", noteAr: "ملكية بـ 's" },
      ],
      mistakes: [
        { wrong: "This book is my.", right: "This book is mine.", whyAr: "my صفة تحتاج اسماً بعدها، أما بدون اسم فنقول mine." },
        { wrong: "There have three rooms.", right: "There are three rooms.", whyAr: "للتعبير عن الوجود نستخدم There is/are لا There have." },
      ],
      quiz: [
        {
          promptAr: "اختر الضمير الصحيح:",
          promptTarget: "Is this jacket ___ or your sister's?",
          options: ["your", "you", "yours", "yourself"],
          answerIndex: 2,
          explanationAr: "لا يوجد اسم بعد الفراغ، لذا نستخدم ضمير الملكية yours.",
        },
        {
          promptAr: "أكمل الجملة:",
          promptTarget: "___ any milk left in the fridge?",
          options: ["Are there", "Is there", "Have there", "There is"],
          answerIndex: 1,
          explanationAr: "milk اسم غير معدود يُعامل معاملة المفرد في السؤال ← Is there.",
        },
      ],
    },
    {
      id: "en-a1-can-imperative-prep",
      level: "A1",
      titleAr: "الاستطاعة والأمر وحروف المكان والزمان",
      titleTarget: "Can/Can't, Imperatives & Prepositions (in/on/at)",
      summaryAr: "التعبير عن القدرة وطلب الإذن وإعطاء التعليمات وتحديد الوقت والمكان.",
      formulas: [
        { labelAr: "الاستطاعة", pattern: "Subject + can / can't + V1 (without to)" },
        { labelAr: "الأمر", pattern: "V1 (Open the door) | Don't + V1 (Don't worry)" },
        { labelAr: "مثلث الزمان والمكان", pattern: "in (شهور/سنوات/مدن) · on (أيام/أسطح) · at (ساعات/نقاط محددة)" },
      ],
      explanationAr: [
        "الفعل الناقص (can) لا يتغير مع (he/she/it) ولا يُتبَع بـ (to) أبداً.",
        "جملة الأمر تبدأ مباشرة بالفعل المجرد دون فاعل، وللنهي نبدأ بـ (Don't).",
        "احفظ قاعدة المثلث: (at) للأدق مثل الساعة 7:00 والمكان الدقيق، (on) للأيام والتواريخ والأسطح، (in) للشهور والسنوات والفصول والبلدان.",
      ],
      examples: [
        { target: "Can you speak a little slower, please?", ar: "هل يمكنك التحدث أبطأ قليلاً من فضلك؟" },
        { target: "Don't forget your passport at home.", ar: "لا تنسَ جواز سفرك في البيت." },
        { target: "The meeting is at 10 AM on Monday in May.", ar: "الاجتماع في العاشرة صباحاً يوم الإثنين في مايو." },
      ],
      mistakes: [
        { wrong: "He cans swim fast.", right: "He can swim fast.", whyAr: "الأفعال الناقصة لا تقبل -s الغائب." },
        { wrong: "See you in Friday.", right: "See you on Friday.", whyAr: "أيام الأسبوع تأخذ on دائماً." },
      ],
      quiz: [
        {
          promptAr: "اختر حرف الجر الصحيح:",
          promptTarget: "My birthday is ___ October.",
          options: ["at", "on", "in", "to"],
          answerIndex: 2,
          explanationAr: "الشهور والسنوات تأخذ حرف الجر in.",
        },
        {
          promptAr: "اختر الجملة السليمة:",
          options: ["She can to drive.", "She can drives.", "She can drive.", "She cans drive."],
          answerIndex: 2,
          explanationAr: "بعد can يأتي الفعل في المصدر المجرد دائماً.",
        },
      ],
    },

    // ==================== A2 ====================
    {
      id: "en-a2-present-continuous",
      level: "A2",
      titleAr: "المضارع المستمر مقابل المضارع البسيط",
      titleTarget: "Present Continuous vs Present Simple",
      summaryAr: "الفرق بين ما يحدث الآن أو مؤقتاً وبين العادات والأفعال الساكنة.",
      formulas: [
        { labelAr: "المضارع المستمر", pattern: "Subject + am / is / are + V-ing" },
        { labelAr: "أفعال الحالة (لا تُستمر)", pattern: "know, love, want, need, understand, believe, own" },
      ],
      explanationAr: [
        "نستخدم المضارع المستمر للأحداث الجارية لحظة الكلام، أو الأوضاع المؤقتة هذه الأيام، أو الترتيبات المستقبلية المؤكدة.",
        "أفعال الشعور والإدراك والملكية (Stative Verbs) مثل know وwant وbelieve تبقى في البسيط ولا تأخذ -ing عادةً.",
        "بعض الأفعال يتغير معناها إذا أخذت -ing مثل have (يملك ← يقضي/يتناول) وthink (يعتقد ← يفكر في).",
      ],
      examples: [
        { target: "I usually walk to work, but today I'm taking a taxi.", ar: "عادة أمشي للعمل، لكن اليوم آخذ تاكسي.", noteAr: "عادة مقابل موقف مؤقت" },
        { target: "I understand your point completely.", ar: "أفهم وجهة نظرك تماماً.", noteAr: "فعل حالة لا يُستمر" },
        { target: "We're having lunch with our clients at one.", ar: "سنتناول الغداء مع عملائنا في الواحدة.", noteAr: "ترتيب مستقبلي مؤكد" },
      ],
      mistakes: [
        { wrong: "I am knowing the answer.", right: "I know the answer.", whyAr: "know فعل إدراك ساكن لا يأتي في المستمر." },
        { wrong: "She working right now.", right: "She is working right now.", whyAr: "يجب وجود الفعل المساعد is قبل V-ing." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة:",
          promptTarget: "Quiet, please! The baby ___.",
          options: ["sleeps", "is sleeping", "sleep", "slept"],
          answerIndex: 1,
          explanationAr: "الحدث يقع الآن لحظة الكلام ← مضارع مستمر.",
        },
        {
          promptAr: "أي جملة غير صحيحة نحوياً؟",
          options: ["I need some help.", "She is wanting a coffee.", "They are studying French.", "He loves coffee."],
          answerIndex: 1,
          explanationAr: "want من أفعال الحالة ولا تأخذ صيغة الاستمرار عادةً.",
        },
      ],
    },
    {
      id: "en-a2-past-simple",
      level: "A2",
      titleAr: "الماضي البسيط (المنتظم والشاذ)",
      titleTarget: "Past Simple (Regular & Irregular)",
      summaryAr: "سرد الأحداث المنتهية في وقت محدد في الماضي.",
      formulas: [
        { labelAr: "الإثبات", pattern: "Subject + V2 (-ed / irregular)" },
        { labelAr: "النفي", pattern: "Subject + didn't + V1" },
        { labelAr: "السؤال", pattern: "Did + Subject + V1? | Was/Were + Subject...?" },
      ],
      explanationAr: [
        "نستخدم الماضي البسيط مع إشارات زمنية منتهية مثل (yesterday, last week, in 2020, two days ago).",
        "بعد (did / didn't) يعود الفعل دائماً إلى صورته الأولى المجردة (V1).",
        "تذكّر أن فعل الكينونة في الماضي (was / were) لا يستخدم did أبداً، بل يُنفى بـ (wasn't / weren't).",
      ],
      table: {
        titleAr: "أهم الأفعال الشاذة الأساسية",
        headers: ["المصدر V1", "الماضي V2", "التصريف الثالث V3", "المعنى"],
        rows: [
          ["go", "went", "gone", "يذهب"],
          ["see", "saw", "seen", "يرى"],
          ["take", "took", "taken", "يأخذ"],
          ["make", "made", "made", "يصنع"],
          ["write", "wrote", "written", "يكتب"],
          ["buy", "bought", "bought", "يشتري"],
        ],
      },
      examples: [
        { target: "We visited Erbil two years ago.", ar: "زرنا أربيل قبل سنتين." },
        { target: "Did you finish the report last night?", ar: "هل أنهيت التقرير الليلة الماضية؟" },
        { target: "I didn't see him because he wasn't there.", ar: "لم أره لأنه لم يكن هناك." },
      ],
      mistakes: [
        { wrong: "I didn't went to the office.", right: "I didn't go to the office.", whyAr: "بعد didn't نستخدم المصدر go لا went." },
        { wrong: "Did you were busy?", right: "Were you busy?", whyAr: "مع was/were لا نستخدم did." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة:",
          promptTarget: "Where ___ you buy that jacket?",
          options: ["did", "were", "do", "have"],
          answerIndex: 0,
          explanationAr: "الفعل الرئيسي buy في الماضي البسيط يحتاج الفعل المساعد did.",
        },
        {
          promptAr: "ما الماضي من teach؟",
          options: ["teached", "taught", "thought", "tought"],
          answerIndex: 1,
          explanationAr: "الماضي من teach هو taught (أما thought فمن think).",
        },
      ],
    },
    {
      id: "en-a2-past-continuous",
      level: "A2",
      titleAr: "الماضي المستمر وتقاطع الأحداث",
      titleTarget: "Past Continuous (when / while)",
      summaryAr: "وصف حدث كان مستمراً في الماضي وقطعه حدث مفاجئ أو وازاه حدث آخر.",
      formulas: [
        { labelAr: "التكوين", pattern: "Subject + was / were + V-ing" },
        { labelAr: "التقاطع", pattern: "While + Past Continuous, Past Simple | Past Continuous + when + Past Simple" },
      ],
      explanationAr: [
        "الحدث الطويل الذي كان في الخلفية يأتي بالماضي المستمر (was/were + V-ing)، والحدث المفاجئ القاطع يأتي بالماضي البسيط.",
        "إذا كان الحدثان متوازيين مستمرين معاً في اللحظة نفسها نضعهما معاً في الماضي المستمر.",
      ],
      examples: [
        { target: "I was cooking dinner when the lights went out.", ar: "كنت أطبخ العشاء عندما انقطعت الكهرباء." },
        { target: "While they were walking, it started to rain.", ar: "بينما كانوا يمشون، بدأت السماء تمطر." },
        { target: "At 9 PM yesterday, she was studying.", ar: "في التاسعة مساء أمس، كانت تدرس." },
      ],
      mistakes: [
        { wrong: "When I was arriving, he left.", right: "When I arrived, he was leaving / had left.", whyAr: "الوصول حدث لحظي قصير لا يستغرق وقتاً في الماضي المستمر عادةً." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة:",
          promptTarget: "While I ___ to music, my friend knocked on the door.",
          options: ["listened", "was listening", "am listening", "listen"],
          answerIndex: 1,
          explanationAr: "الاستماع كان الحدث المستمر الطويل أثناء حدوث الطرق ← was listening.",
        },
      ],
    },
    {
      id: "en-a2-future",
      level: "A2",
      titleAr: "صيغ المستقبل: will و going to",
      titleTarget: "Future Forms (will / going to / Present Continuous)",
      summaryAr: "الاختيار الدقيق بين القرار الفوري والتخطيط المسبق والترتيبات المؤكدة.",
      formulas: [
        { labelAr: "قرار لحظي / وعد / توقع", pattern: "will ('ll) + V1 | won't + V1" },
        { labelAr: "خطة مسبقة / دليل حالي", pattern: "am / is / are + going to + V1" },
      ],
      explanationAr: [
        "استعمل (will) للقرارات اللحظية التي اتخذتها الآن، وللوعود، والتوقعات المبنية على رأيك الشخصي (I think...).",
        "استعمل (be going to) لخططك ونواياك التي قررتها قبل لحظة الكلام، أو لتوقّع مدعوم بدليل واضح تراه الآن (انظر للغيوم ← It's going to rain).",
        "استعمل المضارع المستمر للمواعيد التي حجزت لها أو اتفقت عليها مع أشخاص آخرين.",
      ],
      examples: [
        { target: "Hold on, I'll carry that bag for you.", ar: "انتظر، سأحمل هذه الحقيبة عنك.", noteAr: "قرار وعرض فوري" },
        { target: "Look at those dark clouds — it's going to rain.", ar: "انظر لتلك الغيوم الداكنة — ستمطر.", noteAr: "دليل مرئي حالي" },
        { target: "I'm going to start a coding course next month.", ar: "أنوي بدء دورة برمجة الشهر القادم.", noteAr: "خطة مسبقة" },
      ],
      mistakes: [
        { wrong: "I will to call you later.", right: "I will call you later.", whyAr: "الفعل بعد will يأتي مصدراً دون to." },
      ],
      quiz: [
        {
          promptAr: "يرن جرس الباب فتقول:",
          options: ["I'm going to open it.", "I'll get it!", "I open it tomorrow.", "I getting it."],
          answerIndex: 1,
          explanationAr: "قرار لحظي فوري لحظة الكلام ← I'll get it.",
        },
      ],
    },
    {
      id: "en-a2-comparatives-quantifiers",
      level: "A2",
      titleAr: "المقارنة والتفضيل ومحددات الكمية",
      titleTarget: "Comparatives, Superlatives & Quantifiers",
      summaryAr: "مقارنة الصفات القصيرة والطويلة واستخدام some/any/much/many بدقة.",
      formulas: [
        { labelAr: "صفة قصيرة", pattern: "adj + -er + than | the + adj + -est" },
        { labelAr: "صفة طويلة", pattern: "more / less + adj + than | the most / least + adj" },
        { labelAr: "المساواة", pattern: "as + adj + as" },
      ],
      explanationAr: [
        "الصفات الشاذة الأساسية: good → better → the best، وbad → worse → the worst، وfar → farther/further → the farthest.",
        "تُستخدم (many / a few) مع المعدود الجمع، و(much / a little) مع غير المعدود، و(a lot of) مع كليهما.",
        "في الإثبات والعرض والطلب المؤدب نستخدم (some)، وفي النفي والسؤال العام نستخدم (any).",
      ],
      examples: [
        { target: "This explanation is much clearer than the previous one.", ar: "هذا الشرح أوضح بكثير من السابق." },
        { target: "Would you like some tea? We don't have any coffee.", ar: "هل تود بعض الشاي؟ ليس لدينا أي قهوة." },
        { target: "She is the most organized colleague in the team.", ar: "هي الزميلة الأكثر تنظيماً في الفريق." },
      ],
      mistakes: [
        { wrong: "He is more taller than me.", right: "He is taller than me.", whyAr: "لا نجمع بين more ونهاية -er." },
        { wrong: "How much apples do we need?", right: "How many apples do we need?", whyAr: "apples معدود جمع فتأخذ How many." },
      ],
      quiz: [
        {
          promptAr: "اختر التفضيل الصحيح:",
          promptTarget: "That was ___ movie I have ever seen.",
          options: ["the baddest", "worse", "the worst", "more bad"],
          answerIndex: 2,
          explanationAr: "التفضيل الشاذ من bad هو the worst.",
        },
      ],
    },

    // ==================== B1 ====================
    {
      id: "en-b1-present-perfect",
      level: "B1",
      titleAr: "المضارع التام مقابل الماضي البسيط",
      titleTarget: "Present Perfect vs Past Simple",
      summaryAr: "الربط بين الماضي والحاضر والتجارب الحياتية والفترات غير المنتهية.",
      formulas: [
        { labelAr: "التكوين", pattern: "Subject + have / has + V3 (past participle)" },
        { labelAr: "المدة مقابل البداية", pattern: "for + مدة (for 3 years) · since + نقطة بداية (since 2022)" },
      ],
      explanationAr: [
        "نستخدم المضارع التام للتجارب الحياتية دون تحديد وقت (ever / never)، ولحدثٍ ماضٍ له أثر ظاهر الآن، ولحالة بدأت في الماضي وما زالت مستمرة حتى اللحظة.",
        "بمجرد أن تذكر وقتاً منتهياً محدداً (yesterday, last year, at 5 PM) يجب التحول للماضي البسيط.",
        "الفرق بين been و gone: ذهب وعاد (has been to)، ذهب وما زال هناك (has gone to).",
      ],
      examples: [
        { target: "I have lived in Cairo for five years.", ar: "أعيش في القاهرة منذ خمس سنوات (وما زلت).", noteAr: "مستمر حتى الآن" },
        { target: "Have you ever tried Japanese food?", ar: "هل سبق لك تجربة الطعام الياباني؟" },
        { target: "She has just finished her assignment.", ar: "لقد أنهت للتو واجبها." },
      ],
      mistakes: [
        { wrong: "I have seen him yesterday.", right: "I saw him yesterday.", whyAr: "وجود yesterday يحدد وقتاً منتهياً فيفرض الماضي البسيط." },
        { wrong: "I live here since 2020.", right: "I have lived here since 2020.", whyAr: "حدث بدأ في الماضي ومستمر الآن يحتاج مضارعاً تاماً." },
      ],
      quiz: [
        {
          promptAr: "اختر الصحيح:",
          promptTarget: "They have been married ___ 2018.",
          options: ["for", "since", "ago", "from"],
          answerIndex: 1,
          explanationAr: "2018 نقطة بداية زمنية محددة فتأخذ since.",
        },
        {
          promptAr: "اختر الزمن الصحيح:",
          promptTarget: "___ to London last summer?",
          options: ["Have you gone", "Did you go", "Have you been", "Were you go"],
          answerIndex: 1,
          explanationAr: "وجود last summer يفرض الماضي البسيط Did you go.",
        },
      ],
    },
    {
      id: "en-b1-modals-obligation",
      level: "B1",
      titleAr: "أفعال الإلزام والنصيحة والمنع",
      titleTarget: "Modals: must, have to, should, ought to",
      summaryAr: "الفرق الجوهري بين عدم الضرورة والمنع القاطع والنصيحة.",
      formulas: [
        { labelAr: "إلزام داخلي / قانون", pattern: "must / have to + V1" },
        { labelAr: "منع تام (ممنوع)", pattern: "mustn't + V1" },
        { labelAr: "عدم ضرورة (اختياري)", pattern: "don't have to / doesn't have to + V1" },
      ],
      explanationAr: [
        "انتبه لأشهر خطأ: (mustn't) تعني ممنوع فعله، بينما (don't have to) تعني لا يلزمك فعله إن لم ترغب.",
        "في الماضي والحاجة للماضي نستخدم (had to) بدلاً من must، وفي النفي (didn't have to).",
        "(should / ought to) للنصيحة والتوصية، بينما (had better) لتحذير أقوى بشأن عاقبة قريبة.",
      ],
      examples: [
        { target: "You mustn't park here; it's an emergency lane.", ar: "ممنوع أن تركن هنا؛ هذا مسار طوارئ." },
        { target: "You don't have to bring anything; we bought everything.", ar: "لا يلزمك إحضار شيء؛ اشترينا كل شيء." },
        { target: "You should back up your files regularly.", ar: "يجدر بك نسخ ملفاتك احتياطياً بانتظام." },
      ],
      mistakes: [
        { wrong: "Tomorrow is a holiday, so I mustn't wake up early.", right: "Tomorrow is a holiday, so I don't have to wake up early.", whyAr: "الاستيقاظ غير لازم وليس ممنوعاً." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الأدق:",
          promptTarget: "It's free entry, so you ___ buy a ticket.",
          options: ["mustn't", "don't have to", "can't", "shouldn't"],
          answerIndex: 1,
          explanationAr: "الدخول مجاني يعني عدم وجود ضرورة ← don't have to.",
        },
      ],
    },
    {
      id: "en-b1-passive",
      level: "B1",
      titleAr: "المبني للمجهول في الأزمنة الأساسية",
      titleTarget: "Passive Voice (Present, Past & Modals)",
      summaryAr: "التركيز على الفعل والمفعول به عند الجهل بالفاعل أو عدم أهميته.",
      formulas: [
        { labelAr: "المضارع البسيط مجهول", pattern: "am / is / are + V3" },
        { labelAr: "الماضي البسيط مجهول", pattern: "was / were + V3" },
        { labelAr: "مع الناقص أو التام", pattern: "modal + be + V3 | has/have been + V3" },
      ],
      explanationAr: [
        "المفعول به في الجملة المعلومة يصبح فاعلاً في المجهول، ثم نضع فعل (to be) في زمن الجملة الأصلي متبوعاً بالتصريف الثالث (V3).",
        "نضيف (by + الفاعل) فقط إذا كان ذكر الفاعل يضيف معلومة مهمة.",
      ],
      examples: [
        { target: "Arabic is spoken in more than twenty countries.", ar: "تُتحدَّث العربية في أكثر من عشرين دولة." },
        { target: "The bridge was built in 1998.", ar: "بُني الجسر عام ١٩٩٨." },
        { target: "All applications must be submitted online.", ar: "يجب تقديم جميع الطلبات عبر الإنترنت." },
      ],
      mistakes: [
        { wrong: "The email sent yesterday.", right: "The email was sent yesterday.", whyAr: "البريد لم يرسل نفسه، لذا يجب إضافة was قبل V3." },
      ],
      quiz: [
        {
          promptAr: "حوّل للمجهول:",
          promptTarget: "The museum ___ every Monday.",
          options: ["closes", "is closed", "closed", "was closing"],
          answerIndex: 1,
          explanationAr: "المتحف يُغلَق (مضارع مبني للمجهول) ← is closed.",
        },
      ],
    },
    {
      id: "en-b1-conditionals",
      level: "B1",
      titleAr: "الجمل الشرطية (0 و 1 و 2)",
      titleTarget: "Conditionals (Zero, First & Second)",
      summaryAr: "التعبير عن الحقائق العامة والاحتمالات الواقعية والفرضيات الخيالية.",
      formulas: [
        { labelAr: "النوع 0 (حقيقة دائمة)", pattern: "If + Present Simple, Present Simple" },
        { labelAr: "النوع 1 (محتمل مستقبلاً)", pattern: "If + Present Simple, will + V1" },
        { labelAr: "النوع 2 (افتراضي غير واقعي الآن)", pattern: "If + Past Simple, would + V1" },
      ],
      explanationAr: [
        "في جملة الشرط نفسها (بعد if مباشرة) لا نضع (will) أو (would) في القواعد القياسية.",
        "في الشرط الثاني غالباً ما نستخدم (were) مع جميع الضمائر في النصح والافتراض الرسمي: (If I were you, I would accept).",
        "كلمة (unless) تساوي (if ... not) أي «ما لم / إذا لم».",
      ],
      examples: [
        { target: "If you heat ice, it melts.", ar: "إذا سخّنت الجليد، يذوب.", noteAr: "النوع 0: حقيقة علمية" },
        { target: "If she studies hard, she will pass the exam.", ar: "إذا درست بجد، ستنجح في الامتحان.", noteAr: "النوع 1: محتمل" },
        { target: "If I had more free time, I would learn piano.", ar: "لو كان لدي وقت فراغ أكثر، لتعلمت البيانو.", noteAr: "النوع 2: افتراضي" },
      ],
      mistakes: [
        { wrong: "If it will rain, we will stay home.", right: "If it rains, we will stay home.", whyAr: "لا نضع will داخل عبارة if الشرطية." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال الصحيح للشرط الثاني:",
          promptTarget: "If I ___ his number, I would call him right now.",
          options: ["know", "knew", "will know", "would know"],
          answerIndex: 1,
          explanationAr: "وجود would call يدل على الشرط الثاني فيلزم ماضٍ بسيط knew.",
        },
      ],
    },
    {
      id: "en-b1-relatives-gerund",
      level: "B1",
      titleAr: "ضمائر الوصل والمصدر مقابل Gerund",
      titleTarget: "Relative Clauses & Gerund vs Infinitive",
      summaryAr: "ربط الجمل بـ who/which/whose ومعرفة أي الأفعال يأخذ -ing وأيها يأخذ to.",
      formulas: [
        { labelAr: "ضمائر الوصل", pattern: "who (عاقل) · which (غير عاقل) · that · whose (ملكية) · where (مكان)" },
        { labelAr: "بعد حروف الجر", pattern: "Preposition + V-ing (interested in learning)" },
      ],
      explanationAr: [
        "نستخدم (whose) للملكية بمعنى «الذي له/لها» ويتبعها اسم مباشرة، أما (who's) فهي اختصار who is/has.",
        "أفعال يتبعها V-ing: (enjoy, avoid, finish, mind, suggest, keep, practice).",
        "أفعال يتبعها to + V1: (decide, hope, plan, want, promise, refuse, learn).",
        "بعد أي حرف جر (in, on, at, for, about, without) يأتي الفعل بصيغة (-ing) دائماً، بما في ذلك (look forward to + V-ing).",
      ],
      examples: [
        { target: "The engineer whose design won the prize is my cousin.", ar: "المهندس الذي فاز تصميمه بالجائزة هو ابن عمي." },
        { target: "I'm looking forward to meeting you next week.", ar: "أتطلع شوقاً للقائك الأسبوع القادم.", noteAr: "to هنا حرف جر" },
        { target: "She suggested taking the earlier train.", ar: "اقترحت أن نأخذ القطار الأبكر." },
      ],
      mistakes: [
        { wrong: "I enjoy to read novels.", right: "I enjoy reading novels.", whyAr: "الفعل enjoy يتبعه V-ing لا to." },
        { wrong: "The girl which lives next door is polite.", right: "The girl who/that lives next door is polite.", whyAr: "للعاقل نستخدم who أو that لا which." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة:",
          promptTarget: "Thank you for ___ me with the project.",
          options: ["help", "to help", "helping", "helped"],
          answerIndex: 2,
          explanationAr: "بعد حرف الجر for يجب استخدام صيغة -ing.",
        },
      ],
    },

    // ==================== B2 ====================
    {
      id: "en-b2-past-perfect",
      level: "B2",
      titleAr: "الماضي التام والماضي التام المستمر",
      titleTarget: "Past Perfect & Past Perfect Continuous",
      summaryAr: "ترتيب حدثين في الماضي وإبراز استمرارية الحدث الأسبق.",
      formulas: [
        { labelAr: "الماضي التام", pattern: "Subject + had + V3" },
        { labelAr: "الماضي التام المستمر", pattern: "Subject + had been + V-ing" },
      ],
      explanationAr: [
        "عندما يقع حدثان في الماضي، الحدث الأقدم (الأول) يوضع في الماضي التام (had + V3)، والحدث الأحدث يوضع في الماضي البسيط.",
        "نستخدم الماضي التام المستمر (had been + V-ing) للتشديد على المدة التي استغرقها الحدث الأول قبل وقوع الحدث الثاني.",
      ],
      examples: [
        { target: "When we arrived at the station, the train had already left.", ar: "عندما وصلنا المحطة، كان القطار قد غادر بالفعل." },
        { target: "She was exhausted because she had been working for ten hours.", ar: "كانت منهكة لأنها ظلت تعمل لعشر ساعات." },
      ],
      mistakes: [
        { wrong: "Before I slept, I had brushed my teeth every day.", right: "Before I went to bed last night, I had finished my work.", whyAr: "الماضي التام لحدث سبق حدثاً محدداً في الماضي لا للعادات." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال الصحيح:",
          promptTarget: "By the time the doctor arrived, the patient ___.",
          options: ["recovered", "had already woken up", "wakes up", "has woken up"],
          answerIndex: 1,
          explanationAr: "الحدث الأسبق قبل وصول الطبيب يُعبَّر عنه بالماضي التام.",
        },
      ],
    },
    {
      id: "en-b2-future-perfect-cont",
      level: "B2",
      titleAr: "المستقبل المستمر والمستقبل التام",
      titleTarget: "Future Continuous & Future Perfect",
      summaryAr: "تخيل حدث جارٍ في نقطة مستقبلية أو منتهٍ قبل موعد مستقبلي.",
      formulas: [
        { labelAr: "المستقبل المستمر", pattern: "will be + V-ing (في هذه الساعة غداً سأكون...)" },
        { labelAr: "المستقبل التام", pattern: "will have + V3 (بحلول كذا سأكون قد أنهيت...)" },
      ],
      explanationAr: [
        "إشارة (at this time tomorrow) تستدعي المستقبل المستمر.",
        "إشارة (by + وقت مستقبلي مثل by 2028 / by Friday) تستدعي المستقبل التام.",
      ],
      examples: [
        { target: "This time tomorrow, we'll be flying over the Mediterranean.", ar: "في مثل هذا الوقت غداً سنكون نحلق فوق البحر المتوسط." },
        { target: "By December, she will have completed her master's degree.", ar: "بحلول ديسمبر، ستكون قد أتمّت درجة الماجستير." },
      ],
      mistakes: [
        { wrong: "By next week, I will finish the book.", right: "By next week, I will have finished the book.", whyAr: "وجود by + موعد مستقبلي يفضل معه المستقبل التام لإبراز الاكتمال قبله." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة:",
          promptTarget: "By the end of this year, I ___ here for a decade.",
          options: ["will work", "will have worked", "am working", "worked"],
          answerIndex: 1,
          explanationAr: "وجود By the end of + مدة زمنية يستوجب المستقبل التام.",
        },
      ],
    },
    {
      id: "en-b2-third-mixed-wish",
      level: "B2",
      titleAr: "الشرط الثالث والمختلط والتمني بـ Wish",
      titleTarget: "Third & Mixed Conditionals + Wish / If only",
      summaryAr: "الندم على الماضي وتخيّل نتائج معاكسة للواقع الماضي والحاضر.",
      formulas: [
        { labelAr: "الشرط الثالث", pattern: "If + had + V3, would have + V3" },
        { labelAr: "شرط مختلط (ماضٍ أثره الآن)", pattern: "If + had + V3, would + V1 (now)" },
        { labelAr: "التمني في الحاضر / الماضي", pattern: "wish + Past Simple (حاضر) | wish + had + V3 (ندم ماضٍ)" },
      ],
      explanationAr: [
        "الشرط الثالث يعبر عن ماضٍ لم يحدث أصلاً، أما الشرط المختلط فيربط سبباً ماضياً بنتيجة ما زالت قائمة اليوم.",
        "مع (wish / if only) نُرجع الزمن خطوة للوراء: للتمني الآن نستخدم ماضياً بسيطاً، وللندم على الماضي نستخدم ماضياً تاماً.",
      ],
      examples: [
        { target: "If you had told me earlier, I would have helped you.", ar: "لو أخبرتني أبكر، لكنت قد ساعدتك." },
        { target: "If she hadn't missed the flight, she would be in Paris right now.", ar: "لو لم تفتها الرحلة، لكانت في باريس الآن.", noteAr: "شرط مختلط" },
        { target: "I wish I hadn't spoken so harshly yesterday.", ar: "ليتني لم أتحدث بتلك القسوة أمس." },
      ],
      mistakes: [
        { wrong: "If I would have known, I would have come.", right: "If I had known, I would have come.", whyAr: "عبارة if في الشرط الثالث تأخذ had + V3 لا would have." },
      ],
      quiz: [
        {
          promptAr: "أكمل جملة الندم:",
          promptTarget: "I wish I ___ more carefully before signing the contract.",
          options: ["read", "had read", "have read", "would read"],
          answerIndex: 1,
          explanationAr: "الندم على فعل ماضٍ منتهٍ يأخذ wish + had + V3.",
        },
      ],
    },
    {
      id: "en-b2-reported-speech",
      level: "B2",
      titleAr: "الكلام المنقول وتراجع الأزمنة",
      titleTarget: "Reported Speech & Reporting Verbs",
      summaryAr: "نقل الأقوال والأسئلة والأوامر مع تعديل الأزمنة والضمائر.",
      formulas: [
        { labelAr: "الجملة الخبرية", pattern: "He said (that) + backshifted tense" },
        { labelAr: "السؤال المنقول", pattern: "She asked if / wh-word + Subject + Verb (ترتيب خبري)" },
        { labelAr: "الطلب والأمر", pattern: "told / asked + person + (not) to + V1" },
      ],
      explanationAr: [
        "عند النقل في الماضي تتراجع الأزمنة خطوة: المضارع البسيط ← ماضٍ بسيط، الماضي البسيط والمضارع التام ← ماضٍ تام، will ← would، can ← could.",
        "في السؤال المنقول يتحول الترتيب إلى جملة خبرية عادية دون تقديم الفعل المساعد ودون علامة استفهام.",
        "أفعال نقل غنية تختصر الجملة: (warn sb not to, apologize for + V-ing, refuse to, advise sb to).",
      ],
      examples: [
        { target: "She said she had already finished the draft.", ar: "قالت إنها قد أنهت المسودة بالفعل." },
        { target: "He asked me where I had bought my coat.", ar: "سألني أين اشتريت معطفي.", noteAr: "بدون did وبترتيب فاعل ثم فعل" },
        { target: "The doctor advised him to rest for three days.", ar: "نصحه الطبيب أن يرتاح ثلاثة أيام." },
      ],
      mistakes: [
        { wrong: "She asked me where did I live.", right: "She asked me where I lived.", whyAr: "السؤال المنقول لا يأخذ صيغة الاستفهام المباشر بـ did." },
      ],
      quiz: [
        {
          promptAr: "اختر الصياغة الصحيحة:",
          promptTarget: "He apologized ___ late to the meeting.",
          options: ["to be", "for being", "that he is", "being"],
          answerIndex: 1,
          explanationAr: "الفعل apologize يتبعه for + V-ing.",
        },
      ],
    },
    {
      id: "en-b2-deduction-causative",
      level: "B2",
      titleAr: "الاستنتاج والتكليف (Causative)",
      titleTarget: "Modals of Deduction & Causative (have/get sth done)",
      summaryAr: "الاستنتاج المنطقي حول الحاضر والماضي والتعبير عن إنجاز عمل على يد مختص.",
      formulas: [
        { labelAr: "استنتاج حاضر", pattern: "must / might / can't + V1" },
        { labelAr: "استنتاج ماضٍ", pattern: "must / might / can't + have + V3" },
        { labelAr: "التكليف (Causative)", pattern: "have / get + Object + V3" },
      ],
      explanationAr: [
        "لليقين الإيجابي نستخدم (must)، وللاحتمال (might/may/could)، ولليقين بالنفي نستخدم (can't) وليس mustn't.",
        "للتعبير عن أن أحداً آخر قام بالخدمة لك (حلاق، ميكانيكي، مصمم) نستخدم (have/get + الشيء + V3).",
      ],
      examples: [
        { target: "The streets are wet; it must have rained overnight.", ar: "الشوارع مبللة؛ لا بد أنها أمطرت ليلاً." },
        { target: "He can't have forgotten — I reminded him an hour ago.", ar: "مستحيل أن يكون قد نسي — ذكّرته قبل ساعة." },
        { target: "We are having our apartment painted next week.", ar: "سنقوم بطلاء شقتنا (عن طريق دهّان) الأسبوع القادم." },
      ],
      mistakes: [
        { wrong: "He mustn't be at home; his car isn't there.", right: "He can't be at home; his car isn't there.", whyAr: "نفي الاستنتاج اليقيني يكون بـ can't وليس mustn't." },
      ],
      quiz: [
        {
          promptAr: "أكمل جملة التكليف:",
          promptTarget: "I need to ___ my eyes ___ this week.",
          options: ["have / testing", "have / tested", "get / to test", "make / tested"],
          answerIndex: 1,
          explanationAr: "القاعدة هي have/get + المفعول + التصريف الثالث V3.",
        },
      ],
    },

    // ==================== C1 ====================
    {
      id: "en-c1-inversion",
      level: "C1",
      titleAr: "القلب النحوي بعد الظروف السلبية",
      titleTarget: "Negative & Restrictive Inversion",
      summaryAr: "أسلوب بلاغي رفيع لتأكيد الجملة بتقديم الظرف السلبي ثم قلب الفعل المساعد.",
      formulas: [
        { labelAr: "القاعدة العامة", pattern: "Negative Adverbial + Auxiliary + Subject + Main Verb" },
        { labelAr: "الأدوات", pattern: "Never, Seldom, Rarely, Not only... but also, No sooner... than, Hardly... when" },
      ],
      explanationAr: [
        "عندما تبدأ الجملة بظرف نفي أو تقييد (مثل Never, Rarely, Little, Only after)، نعامل الجملة كصيغة سؤال في الترتيب دون وضع علامة استفهام.",
        "في الأزمنة البسيطة التي لا تملك فعلاً مساعداً ظاهراً، نستحضر (do / does / did).",
        "لاحظ التوأم الثابت: (No sooner ... than) و(Hardly / Scarcely ... when).",
      ],
      examples: [
        { target: "Never have I witnessed such remarkable resilience.", ar: "لم أشهد قط صموداً مذهلاً كهذا." },
        { target: "Not only did she finish on time, but she also exceeded expectations.", ar: "لم تنهِ العمل في وقته فحسب، بل فاقت التوقعات أيضاً." },
        { target: "No sooner had we sat down than the fire alarm rang.", ar: "ما كدنا نجلس حتى دوّى إنذار الحريق." },
      ],
      mistakes: [
        { wrong: "Rarely I have seen such precision.", right: "Rarely have I seen such precision.", whyAr: "يجب تقديم الفعل المساعد have على الفاعل I بعد Rarely." },
      ],
      quiz: [
        {
          promptAr: "اختر الإكمال الأكاديمي الصحيح:",
          promptTarget: "Little ___ how much the decision would change their lives.",
          options: ["they knew", "did they know", "they did know", "knew they"],
          answerIndex: 1,
          explanationAr: "بعد Little في الصدارة نقلب الماضي البسيط باستحضار did + الفاعل + المصدر.",
        },
      ],
    },
    {
      id: "en-c1-cleft",
      level: "C1",
      titleAr: "الجمل الانقسامية للتركيز (Cleft Sentences)",
      titleTarget: "Cleft Sentences (It-clefts & Wh-clefts)",
      summaryAr: "تسليط الضوء بدقة على فاعل أو سبب أو زمان محدد داخل الجملة.",
      formulas: [
        { labelAr: "It-Cleft", pattern: "It is / was + [Focused Part] + that / who + rest of clause" },
        { labelAr: "Wh-Cleft", pattern: "What + Subject + Verb + is / was + [Focused Part]" },
      ],
      explanationAr: [
        "تُستخدم الجمل الانقسامية في الخطابة والنقاش الأكاديمي والرد المقنع لإبراز العنصر الأهم.",
        "يمكن أيضاً استخدام صيغ مثل (The reason why..., The person who..., All that I want is...).",
      ],
      examples: [
        { target: "It was her calm attitude that saved the negotiation.", ar: "هدوؤها بالذات هو ما أنقذ المفاوضات." },
        { target: "What matters most is consistency, not speed.", ar: "ما يهم أكثر هو الاستمرارية لا السرعة." },
        { target: "All I need is ten quiet minutes to review this.", ar: "كل ما أحتاجه هو عشر دقائق هادئة لمراجعة هذا." },
      ],
      mistakes: [
        { wrong: "What I need it is a clear plan.", right: "What I need is a clear plan.", whyAr: "لا نكرر الضمير it بعد عبارة What لأن العبارة نفسها هي الفاعل." },
      ],
      quiz: [
        {
          promptAr: "أكمل جملة التركيز:",
          promptTarget: "It was in 1969 ___ humans first walked on the Moon.",
          options: ["when", "which", "that", "what"],
          answerIndex: 2,
          explanationAr: "في بنية It-cleft نستخدم that (أو who للعاقل) لربط الجزء المُركَّز عليه.",
        },
      ],
    },
    {
      id: "en-c1-participle-clauses",
      level: "C1",
      titleAr: "عبارات اسم الفاعل والمفعول",
      titleTarget: "Participle Clauses (V-ing / V3 / Having V3)",
      summaryAr: "اختصار الجمل الوصلية والسببية والزمنية في أسلوب أدبي وعلمي مكثف.",
      formulas: [
        { labelAr: "معلوم متزامن", pattern: "V-ing ..., Main Clause (Walking down the street, I saw...)" },
        { labelAr: "معلوم سابق", pattern: "Having + V3 ..., Main Clause (Having finished, she left.)" },
        { labelAr: "مجهول", pattern: "V3 ..., Main Clause (Built in 1890, the hall still stands.)" },
      ],
      explanationAr: [
        "الشرط الذهبي: يجب أن يكون فاعل العبارة المختصرة هو نفسه فاعل الجملة الرئيسية وإلا وقع خطأ «المعلّق المتدلي» (Dangling Participle).",
        "(Having + V3) تبرز بوضوح أن الحدث الأول انتهى تماماً قبل بدء الحدث الثاني.",
      ],
      examples: [
        { target: "Having reviewed the evidence, the panel reached a unanimous verdict.", ar: "بعد مراجعة الأدلة، توصلت اللجنة إلى حكم بالإجماع." },
        { target: "Written in plain language, the manual is accessible to everyone.", ar: "لكونه مكتوباً بلغة واضحة، الدليل متاح للجميع." },
      ],
      mistakes: [
        { wrong: "Walking through the park, the trees looked tall.", right: "Walking through the park, I noticed how tall the trees looked.", whyAr: "الأشجار لا تمشي! يجب أن يطابق فاعل الجملة الرئيسية فاعل المشي." },
      ],
      quiz: [
        {
          promptAr: "اختر البداية السليمة:",
          promptTarget: "___ from the top of the hill, the village looks tiny.",
          options: ["Seeing", "Seen", "Having seeing", "Saw"],
          answerIndex: 1,
          explanationAr: "القرية تُرى (مبني للمجهول) فنبدأ بالتصريف الثالث Seen.",
        },
      ],
    },
    {
      id: "en-c1-subjunctive-inverted-cond",
      level: "C1",
      titleAr: "الشرط المقلوب بدون If وصيغة Subjunctive",
      titleTarget: "Inverted Conditionals & Mandative Subjunctive",
      summaryAr: "حذف if بقلب (Should / Were / Had) والصيغة الرسمية للاقتراح والمطالبة.",
      formulas: [
        { labelAr: "الشرط المقلوب", pattern: "Should + S + V1 | Were + S + to V1 | Had + S + V3" },
        { labelAr: "صيغة الطلب الرسمي", pattern: "insist / suggest / vital / essential + that + S + V1 (bare)" },
      ],
      explanationAr: [
        "في الشروط الرسمية يُحذف if وتبدأ الجملة بـ Should (نوع 1)، أو Were (نوع 2)، أو Had (نوع 3).",
        "بعد أفعال وصفة المطالبة والتوصية في الإنجليزية الرسمية/الأمريكية نستخدم المصدر المجرد بدون s وبدون should، والنفي يكون بـ (not + V1) دون don't.",
      ],
      examples: [
        { target: "Had the team acted sooner, the outage could have been prevented.", ar: "لو تحرك الفريق أبكر، لأمكن منع الانقطاع." },
        { target: "Should you require further assistance, please contact our desk.", ar: "إن احتجت أي مساعدة إضافية، يُرجى التواصل مع مكتبنا." },
        { target: "The committee insisted that the report be published immediately.", ar: "أصرّت اللجنة على أن يُنشر التقرير فوراً.", noteAr: "be مجزومة بدون s أو is" },
      ],
      mistakes: [
        { wrong: "It is crucial that he arrives on time.", right: "It is crucial that he arrive on time.", whyAr: "في صيغة Subjunctive الرسمية نحذف -s من الفعل مع he/she/it." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الرسمية الأدق:",
          promptTarget: "___ to accept the offer, we would relocate next spring.",
          options: ["If we were", "Were we", "Would we", "Had we"],
          answerIndex: 1,
          explanationAr: "قلب الشرط الثاني الافتراضي: Were + الفاعل + to + المصدر.",
        },
      ],
    },
    {
      id: "en-c1-nominalization",
      level: "C1",
      titleAr: "الاسمانية (Nominalization) وأدوات التحوط الأكاديمي",
      titleTarget: "Nominalization, Hedging & Discourse Markers",
      summaryAr: "تحويل الأسلوب من الكلام العادي إلى لغة التقارير والأبحاث الراقية.",
      formulas: [
        { labelAr: "تحويل فعل/صفة إلى اسم", pattern: "decide → decision | analyze → analysis | fail → failure" },
        { labelAr: "التحوط العلمي", pattern: "appears to, tends to, is likely to, arguably, to some extent" },
      ],
      explanationAr: [
        "الكتابة الأكاديمية تفضل الأسماء المجردة (Nominalization) لتكثيف المعنى والحفاظ على الحياد.",
        "الروابط المتقدمة مثل (albeit, notwithstanding, conversely, hence) تحدد العلاقة المنطقية بدقة دون إطالة.",
      ],
      examples: [
        { target: "The rapid expansion of urban centers has strained public transit.", ar: "أدى التوسع السريع للمراكز الحضرية إلى إرهاق النقل العام." },
        { target: "The solution proved effective, albeit somewhat costly.", ar: "أثبت الحل فعاليته، وإن كان مكلفاً إلى حد ما." },
      ],
      mistakes: [
        { wrong: "This proves 100% that all people agree.", right: "This strongly suggests a broad consensus.", whyAr: "الكتابة المتقدمة تتجنب الجزم المطلق غير المدعوم وتستعمل لغة التحوط." },
      ],
      quiz: [
        {
          promptAr: "ما الاسم الأكاديمي المقابل للفعل implement؟",
          options: ["implementing", "implementation", "implementness", "implementive"],
          answerIndex: 1,
          explanationAr: "الاسم القياسي هو implementation.",
        },
      ],
    },

    // ==================== C2 ====================
    {
      id: "en-c2-ellipsis-fronting",
      level: "C2",
      titleAr: "الحذف والاستبدال والتقديم البلاغي",
      titleTarget: "Ellipsis, Substitution & Fronting",
      summaryAr: "الإيجاز الأنيق عند أهل اللغة وتقديم المفعول أو الصفة للتأكيد البلاغي.",
      formulas: [
        { labelAr: "استبدال الفعل", pattern: "do so / did so | so + aux + S | neither + aux + S" },
        { labelAr: "تقديم المفعول/الصفة", pattern: "Adjective + though/as + S + V (Clever though he is...)" },
      ],
      explanationAr: [
        "بدلاً من إعادة جملة طويلة نستخدم (so / not) بعد أفعال الاعتقاد (I believe so, I hope not) أو (do so) لتعويض الفعل ومفعوله.",
        "تقديم الصفة قبل (as / though) يعطي معنى «رغم أنه...» بوقع أدبي رفيع.",
      ],
      examples: [
        { target: "Exhausted though she was, she stayed until every guest had left.", ar: "ورغم شدة إرهاقها، بقيت حتى غادر كل ضيف." },
        { target: "They asked him to revise the brief, and he agreed to do so.", ar: "طلبوا منه مراجعة الموجز، فوافق على فعل ذلك." },
        { target: "Such was the storm's fury that entire piers vanished.", ar: "بلغت شدة العاصفة حداً اختفت معه أرصفة كاملة." },
      ],
      mistakes: [
        { wrong: "I think no.", right: "I don't think so.", whyAr: "مع الفعل think ننفي الفعل (I don't think so) لا (I think no)." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة بتقديم الصفة:",
          promptTarget: "___ as the task seemed, they completed it effortlessly.",
          options: ["Although daunting", "Daunting", "Despite daunting", "How daunting"],
          answerIndex: 1,
          explanationAr: "تراكيب التقديم التنازلية: الصفة + as/though + الفاعل + الفعل.",
        },
      ],
    },
    {
      id: "en-c2-epistemic-modality",
      level: "C2",
      titleAr: "دقائق الترجيح والافتراض بالأفعال الناقصة",
      titleTarget: "Advanced Epistemic Modality & Stance",
      summaryAr: "التعبير عن درجات الاحتمال والافتراض الخفي والسخرية اللطيفة.",
      formulas: [
        { labelAr: "احتمال مرجّح", pattern: "may well / might well + V1 (من المرجح جداً أن)" },
        { labelAr: "استنتاج بديهي", pattern: "would have + V3 / will have + V3 (لا بد أنك قد...)" },
      ],
      explanationAr: [
        "عبارة (may well) ترفع الاحتمال إلى ترجيح قوي مقارنة بـ may وحدها.",
        "عبارة (might as well) تعبر عن خيار مقبول لعدم وجود بديل أفضل.",
        "يمكن استخدام (will / would) للتعبير عن سلوك متوقع من شخص (That would be Sarah at the door).",
      ],
      examples: [
        { target: "You may well be right about the timing.", ar: "قد تكون محقاً تماماً بشأن التوقيت." },
        { target: "As you'll have noticed, the layout has changed.", ar: "كما لا بد أنك لاحظت، تغيّر التصميم." },
        { target: "Since the train is delayed, we might as well grab coffee.", ar: "ما دام القطار متأخراً، فلنحتسِ قهوة على أي حال." },
      ],
      mistakes: [
        { wrong: "You might well not to go.", right: "You might well decide not to go.", whyAr: "الناقص might well يتبعه مصدر مجرد مباشرة دون to." },
      ],
      quiz: [
        {
          promptAr: "ماذا تعني جملة: He might as well stay?",
          options: ["هو ممنوع من البقاء", "بقاؤه أفضل خيار متاح الآن", "هو يرفض البقاء", "من المستحيل أن يبقى"],
          answerIndex: 1,
          explanationAr: "might as well تشير لخيار عملي لعدم وجود أفضل منه.",
        },
      ],
    },
    {
      id: "en-c2-concession-prepositions",
      level: "C2",
      titleAr: "الاستدراك والتراكيب الحرفية الرفيعة",
      titleTarget: "Complex Concession & Formal Prepositional Phrases",
      summaryAr: "استعمال notwithstanding و irrespective of و lest و whereby بسلاسة تامة.",
      formulas: [
        { labelAr: "تحذير/خشية أن", pattern: "lest + Subject + (should) + V1 (bare)" },
        { labelAr: "آلية أو وسيلة", pattern: "whereby (التي بموجبها) · wherein (حيثُ فيه)" },
      ],
      explanationAr: [
        "تُستخدم (notwithstanding) قبل الاسم أو بعده بمعنى «على الرغم من» في العقود والكتابة القانونية والأدبية.",
        "(lest) معناها «لئلا / خشية أن» ولا يأتي بعدها نفي لأن النفي مدمج في معناها.",
      ],
      examples: [
        { target: "She kept her notes close, lest she forget a crucial figure.", ar: "أبقت ملاحظاتها قريبة لئلا تنسى رقماً حاسماً." },
        { target: "They established a mechanism whereby disputes are settled swiftly.", ar: "وضعوا آليةً تُسوّى بموجبها النزاعات سريعاً." },
      ],
      mistakes: [
        { wrong: "Lest she doesn't forget...", right: "Lest she forget...", whyAr: "lest تفيد النفي بذاتها وتأخذ مصدراً مجرداً في الفصيح." },
      ],
      quiz: [
        {
          promptAr: "أي جملة تستخدم lest استخداماً صحيحاً؟",
          options: ["Speak softly lest you wake the child.", "Speak softly lest you don't wake the child.", "Speak softly lest waking.", "Speak softly lest to wake."],
          answerIndex: 0,
          explanationAr: "lest يتبعها فاعل + فعل مجرد بدون نفي.",
        },
      ],
    },
    {
      id: "en-c2-aspect-register",
      level: "C2",
      titleAr: "إيحاءات الصيغة والسجل الأسلوبي",
      titleTarget: "Subtle Aspectual Nuances & Register Control",
      summaryAr: "الفروق الدقيقة بين الاستمرار للتعبير عن الانزعاج والماضي للتأدب الفائق.",
      formulas: [
        { labelAr: "تذمر لطيف/حدة", pattern: "always / constantly + Present/Past Continuous" },
        { labelAr: "تأدب فائق بالماضي", pattern: "I was wondering if... / Did you want...? (للطلب الحالي)" },
      ],
      explanationAr: [
        "رغم أن always تأتي عادة مع البسيط، فإن وضعها مع المستمر (He's always interrupting) يُظهر انزعاج المتكلم من تكرار السلوك.",
        "استعمال الماضي المستمر (I was hoping / wondering) في سؤال حالي يخلق مسافة احترام ولطف عالٍ.",
      ],
      examples: [
        { target: "I was wondering whether you might spare five minutes.", ar: "كنت أتساءل إن كان بوسعك منحي خمس دقائق." },
        { target: "He is forever misplacing his keys right before we leave.", ar: "إنه لا يكف عن إضاعة مفاتيحه قبيل مغادرتنا مباشرة." },
      ],
      mistakes: [
        { wrong: "Tell me if you can help me.", right: "I was wondering if you could possibly help me.", whyAr: "الطلب المباشر بالأمر يبدو جافاً في السياقات الرسمية." },
      ],
      quiz: [
        {
          promptAr: "متى نقول: She's always losing her glasses?",
          options: ["للإعجاب بعادة جميلة", "للتعبير عن التذمر أو الملاحظة المتكررة", "للحديث عن المستقبل", "للنفي التام"],
          answerIndex: 1,
          explanationAr: "always مع المضارع المستمر تفيد التذمر من عادة متكررة.",
        },
      ],
    },
    {
      id: "en-c2-phrasal-syntax",
      level: "C2",
      titleAr: "دلالات الأدوات في الأفعال المركبة والتعابير الاصطلاحية",
      titleTarget: "Phrasal Particle Semantics & Idiomatic Syntax",
      summaryAr: "فهم المنطق الدلالي لـ up/off/out/through وبناء التراكيب متعددة الكلمات.",
      formulas: [
        { labelAr: "الفصل بالضمير", pattern: "Verb + Pronoun + Particle (turn it off — إلزامي)" },
        { labelAr: "أفعال ثلاثية غير منفصلة", pattern: "put up with / get away with / live up to + Object" },
      ],
      explanationAr: [
        "الأداة (up) تفيد الإتمام أو الزيادة (use up, wrap up)، و(out) تفيد الانتشار أو الانتهاء (phase out, figure out)، و(off) تفيد الفصل أو التأجيل (call off, put off).",
        "إذا كان المفعول به ضميراً (it, them, him) في الأفعال القابلة للفصل، وجب وضعه في المنتصف: (pick them up) وليس (pick up them).",
      ],
      examples: [
        { target: "We had to put up with constant noise during renovations.", ar: "اضطررنا لتحمّل الضوضاء المستمرة أثناء الترميم." },
        { target: "The new policy didn't live up to public expectations.", ar: "لم ترتقِ السياسة الجديدة إلى توقعات الجمهور." },
      ],
      mistakes: [
        { wrong: "Please turn off it before sleeping.", right: "Please turn it off before sleeping.", whyAr: "الضمير it لا يأتي في آخر الفعل المركب المنفصل." },
      ],
      quiz: [
        {
          promptAr: "اختر الترتيب الصحيح:",
          options: ["I'll look up it.", "I'll look it up.", "I'll look after it up.", "I'll up look it."],
          answerIndex: 1,
          explanationAr: "الضمير it يتوسط الفعل المركب القابل للفصل.",
        },
      ],
    },
  ],
};
