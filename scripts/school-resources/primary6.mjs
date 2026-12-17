import { primary6Extra } from "./supplement-primary.mjs";

const p = (en, ar) => ({ en, ar });
const qa = (qEn, qAr, aEn, aAr, noteAr = "") =>
  noteAr ? { qEn, qAr, aEn, aAr, noteAr } : { qEn, qAr, aEn, aAr };
const exItem = (promptEn, answerEn, ar) => ({ promptEn, answerEn, ar });

const primary6Base = {
  gradeId: "sixth-primary",
  essays: [
    {
      id: "essay-p6-u1",
      unitNumber: 1,
      lessonId: "p6-u1-l8",
      titleAr: "إنشاء الوحدة 1: اكتب عن نفسك وعائلتك (Write about yourself and your family)",
      titleEn: "Write about yourself and your family",
      teacherCredit: "صيغة وزارية نموذجية مضمونة للسادس الابتدائي",
      paragraphs: [
        p(
          "My name is Ali and I am Iraqi. I am 12 years old. I live with my mum, dad, and two sisters in Baghdad.",
          "اسمي علي وأنا عراقي. عمري 12 سنة. أعيش مع أمي وأبي وأختيَّ الاثنتين في بغداد."
        ),
        p(
          "My dad is an engineer and he works in an oil refinery. My mum is a teacher and she works in a primary school. My dad goes to work by car, and my sisters and I go to school by bus.",
          "والدي مهندس وهو يعمل في مصفى نفط. والدتي معلمة وتعمل في مدرسة ابتدائية. يذهب والدي إلى العمل بالسيارة، ونذهب أنا وأخواتي إلى المدرسة بالباص."
        ),
        p(
          "When I grow up, I want to be a doctor because I love helping sick people.",
          "عندما أكبر، أريد أن أصبح طبيباً لأنني أحب مساعدة المرضى."
        ),
      ],
      tipsAr: [
        "انتبه لتكبير بداية الجمل، والضمير (I)، وأسماء الأشخاص والمدن مثل Baghdad.",
        "تأكد من حروف الجر: an engineer / in an oil refinery / in a school / by car.",
      ],
    },
    {
      id: "essay-p6-u3",
      unitNumber: 3,
      lessonId: "p6-u3-l8",
      titleAr: "إنشاء الوحدة 3: كتابة إيميل إلى صديق (Write an email to a friend)",
      titleEn: "Write an email to a friend",
      teacherCredit: "صيغة وزارية نموذجية — كتابة الإيميل (السادس الابتدائي)",
      paragraphs: [
        p(
          "To: Zaid@yahoo.com\nSubject: Homework\n\nDear Zaid,\nHow are you today? My brother said you didn't feel well yesterday because you had a bad cold. I hope you are feeling better today.",
          "إلى: Zaid@yahoo.com\nالموضوع: الواجب البيتي\n\nعزيزي زيد،\nكيف حالك اليوم؟ أخبرني أخي أنك لم تشعر بتحسن أمس لأنك كنت مصاباً بزكام شديد. أتمنى أنك تشعر بتحسن اليوم."
        ),
        p(
          "At school, my class looked at using the internet and how to write an email. My teacher said we should write an email for homework, so I am writing to you!",
          "في المدرسة، تعلم صفنا عن استخدام الإنترنت وكيفية كتابة رسالة إلكترونية. وقال معلمنا إن علينا كتابة إيميل كواجب بيتي، لذا أكتب لك الآن!"
        ),
        p(
          "You should drink hot tea with lemon and stay in bed.\nBest wishes,\nMustafa",
          "ينبغي أن تشرب شاياً ساخناً مع الليمون وتبقى في السرير.\nأطيب التمنيات،\nمصطفى"
        ),
      ],
      tipsAr: [
        "لا تنسَ كتابة أجزاء الإيميل الأربعة: To, Subject, Dear..., Best wishes.",
      ],
    },
    {
      id: "essay-p6-u6",
      unitNumber: 6,
      lessonId: "p6-u6-l4",
      titleAr: "إنشاء الوحدة 6: اكتب ملاحظتين لأخيك وأختك (Write two notes)",
      titleEn: "Write two notes to your brother and sister",
      teacherCredit: "صيغة وزارية نموذجية — الوحدة السادسة",
      paragraphs: [
        p(
          "Dear Ali,\nRemember to put on your helmet when you ride your bike. Don't play with matches or sharp knives in the kitchen. Always look left and right before you cross the road.",
          "عزيزي علي،\nتذكر أن تضع خوذتك عندما تركب دراجتك. لا تلعب بأعواد الثقاب أو السكاكين الحادة في المطبخ. وانظر دائماً يساراً ويميناً قبل عبور الشارع."
        ),
        p(
          "Dear Hiba,\nBe careful when you go down the stairs and keep cleaning materials away from small children. Don't touch hot saucepans on the cooker, and remember to wash your hands before eating.",
          "عزيزتي هبة،\nانتبهي عند النزول على الدرج وأبعدي مواد التنظيف عن الأطفال الصغار. لا تلمسي القدور الساخنة على الطباخ، وتذكري غسل يديكِ قبل الأكل."
        ),
      ],
      tipsAr: [
        "أكتب 3 أو 4 نصائح واضحة ومباشرة في كل ملاحظة باستخدام فعل الأمر أو Don't.",
      ],
    },
    {
      id: "essay-p6-u7",
      unitNumber: 7,
      lessonId: "p6-u7-l2",
      titleAr: "إنشاء الوحدة 7: اكتب عن هدية ستشتريها (Write about a present)",
      titleEn: "Write about a present you are going to buy",
      teacherCredit: "صيغة وزارية نموذجية — الوحدة السابعة",
      paragraphs: [
        p(
          "I am going to buy my little brother a present because he had a bad cough and a cold, and now he is feeling better. I am going to buy him a toy car because he loves cars and trucks.",
          "سأشتري لأخي الصغير هدية لأنه كان مصاباً بسعال شديد وزكام، والآن يشعر بتحسن. سأشتري له سيارة لعبة لأنه يحب السيارات والشاحنات."
        ),
        p(
          "He wants a big red car with black wheels. I am going to wrap it in blue and red paper with yellow stars.",
          "هو يريد سيارة حمراء كبيرة بعجلات سوداء. سأغلفها بورق أزرق وأحمر عليه نجوم صفراء."
        ),
      ],
      tipsAr: [
        "تأكد من ذكر: لمن الهدية، لماذا تشتريها، ما هي الهدية ولونها، وكيف ستغلفها.",
      ],
    },
  ],

  passagesAndStories: [
    {
      id: "ps-p6-han-farah",
      kind: "passage",
      unitNumber: 1,
      lessonId: "p6-u1-l6",
      titleAr: "قطعة عائلتان — هان وفرح (Two Families: Han & Farah)",
      titleEn: "Two Families — Han and Farah",
      teacherCredit: "النص الوزاري الكامل + 20 سؤالاً وجواباً حرفياً",
      paragraphs: [
        p(
          "Hello! My name is Han and I'm Chinese. I live with my mum and dad on our farm. Both are farmers and my grandparents were farmers, too. I have an older cousin. He lives with us and works on the farm. He is very funny. We grow rice and lots of vegetables like the cucumbers my cousin is holding in the photo. Rice grows in paddy fields. Can you see the buffalo in the field? Here the farmer is getting the field ready to plant the rice.",
          "مرحباً! اسمي هان وأنا صيني. أعيش مع أمي وأبي في مزرعتنا. كلاهما مزارعان وكان أجدادي مزارعين أيضاً. لدي ابن عم أكبر سناً يعيش معنا ويعمل في المزرعة، وهو مضحك جداً. نزرع الأرز والكثير من الخضراوات مثل الخيار الذي يمسكه ابن عمي في الصورة. ينمو الأرز في حقول الأرز المغمورة. هل ترى الجاموس في الحقل؟ هنا الفلاح يجهز الحقل لزراعة الأرز."
        ),
        p(
          "Hello, I'm Farah. I live with my family in Baghdad. My father is a pilot and he flies planes for Iraqi Airways. My mother is a housewife now, but she was a nurse. That's my mum and dad having lunch with me and my two younger sisters and my big sister. My aunt is sitting opposite my mum. Here is a picture in the cockpit of my dad's plane. He and the co-pilot are getting ready to leave Dubai.",
          "مرحباً، أنا فرح. أعيش مع عائلتي في بغداد. والدي طيار ويقود الطائرات للخطوط الجوية العراقية. والدتي ربة بيت الآن، لكنها كانت ممرضة. هذه أمي وأبي يتناولان الغداء معي ومع أختيَّ الصغيرتين وأختي الكبيرة. وعمتي جالسة مقابل أمي. وهذه صورة في قمرة قيادة طائرة أبي؛ هو ومساعد الطيار يستعدان لمغادرة دبي."
        ),
      ],
      bookletQAs: [
        qa("Where is Han from?", "من أين هان؟", "He is from China (he is Chinese).", "هو من الصين."),
        qa("Who does Han live with?", "مع من يعيش هان؟", "With his mum, dad, grandparents, and older cousin on their farm.", "مع أمه وأبيه وأجداده وابن عمه في مزرعتهم."),
        qa("What is Han's parents' job?", "ما مهنة والدي هان؟", "Both are farmers.", "كلاهما مزارعان."),
        qa("What do Han's family grow on their farm?", "ماذا تزرع عائلة هان في مزرعتهم؟", "They grow rice and lots of vegetables like cucumbers.", "يزرعون الأرز والكثير من الخضراوات كالخيار."),
        qa("Where does rice grow?", "أين ينمو الأرز؟", "In paddy fields.", "في حقول الأرز (paddy fields)."),
        qa("What animal is in the field in Han's photo?", "ما الحيوان الموجود في الحقل؟", "A buffalo.", "جاموس."),
        qa("Where does Farah live?", "أين تعيش فرح؟", "In Baghdad, Iraq.", "في بغداد، العراق."),
        qa("What is Farah's father's job?", "ما مهنة والد فرح؟", "He is a pilot for Iraqi Airways.", "طيار في الخطوط الجوية العراقية."),
        qa("What was Farah's mother's job before?", "ما كانت مهنة والدة فرح سابقاً؟", "She was a nurse (now she is a housewife).", "كانت ممرضة وهي الآن ربة بيت."),
        qa("How many sisters does Farah have?", "كم أختاً لدى فرح؟", "Three sisters (two younger sisters and one big sister).", "ثلاث أخوات (اثنتان أصغر وواحدة أكبر)."),
        qa("Where does a pilot sit in a plane?", "أين يجلس الطيار في الطائرة؟", "In the cockpit.", "في قمرة القيادة (cockpit)."),
        qa("Which city is Farah's dad leaving in the photo?", "أي مدينة يغادرها والد فرح في الصورة؟", "Dubai.", "دبي."),
        qa("True or False: Han is from China.", "صح أم خطأ: هان من الصين.", "True.", "صح."),
        qa("True or False: His family are farmers.", "صح أم خطأ: عائلته فلاحون.", "True.", "صح."),
        qa("True or False: The farm grows buffaloes.", "صح أم خطأ: المزرعة تزرع الجواميس.", "False. The farm grows rice and vegetables.", "خطأ. تزرع الأرز والخضراوات."),
        qa("True or False: Farah is Han's cousin.", "صح أم خطأ: فرح ابنة عم هان.", "False. Farah lives in Iraq and is not Han's cousin.", "خطأ. ليست قريبته."),
        qa("True or False: Farah's mother is a nurse now.", "صح أم خطأ: والدة فرح ممرضة الآن.", "False. She was a nurse, now she is a housewife.", "خطأ. كانت ممرضة والآن ربة بيت."),
        qa("True or False: There are four children in Farah's family.", "صح أم خطأ: يوجد 4 أطفال في عائلة فرح.", "True (Farah and her three sisters).", "صح (فرح وأخواتها الثلاث)."),
        qa("True or False: Farah's father lives in Dubai.", "صح أم خطأ: والد فرح يعيش في دبي.", "False. He lives in Baghdad; he flies to Dubai.", "خطأ. يعيش في بغداد."),
        qa("True or False: A pilot sits in the cockpit of a plane.", "صح أم خطأ: يجلس الطيار في قمرة القيادة.", "True.", "صح."),
      ],
    },
    {
      id: "ps-p6-ahmad",
      kind: "passage",
      unitNumber: 1,
      lessonId: "p6-u1-l7",
      titleAr: "قطعة يوم في حياة نادل — أحمد (A Day in the Life of a Waiter)",
      titleEn: "A Day in the Life of a Waiter — Ahmad",
      teacherCredit: "النص الوزاري الكامل + 20 سؤالاً وجواباً حرفياً",
      paragraphs: [
        p(
          "My name's Ahmad. I'm a waiter and I work in a very busy restaurant in Baghdad. We are open for breakfast, lunch and dinner. We close at 9:30 in the evening. The restaurant is famous for makhalama, quzi and biryani.",
          "اسمي أحمد. أنا نادل وأعمل في مطعم مزدحم جداً في بغداد. نفتح أبوابنا للفطور والغداء والعشاء، ونغلق الساعة 9:30 مساءً. ويشتهر المطعم بالمخلمة والقوزي والبرياني."
        ),
        p(
          "For one week, I do the breakfast and lunch service, and the next week, I do the lunch and evening service. I prefer to start early to be at home when my children get back from school. Waiters who do breakfast service start at 6:30, but the cooks (the chefs) start at 6 o'clock.",
          "لأسبوع واحد أعمل في خدمة الفطور والغداء، وفي الأسبوع التالي أعمل في خدمة الغداء والمساء. وأفضل البدء باكراً لأكون في المنزل عند عودة أطفالي من المدرسة. يبدأ النُدُل في خدمة الفطور الساعة 6:30، لكن الطباخين (الشيف) يبدؤون الساعة السادسة."
        ),
        p(
          "I wear a uniform to work—black trousers, a white shirt, a waistcoat and a bow tie. I like my job because I meet lots of interesting people every day. I am a friendly, helpful person. One day I want to have my own restaurant.",
          "أرتدي زياً موحداً للعمل: بنطالاً أسود وقميصاً أبيض وصديرية وربطة عنق فراشة. أحب عملي لأني ألتقي بالكثير من الناس المثيرين للاهتمام يومياً. أنا شخص ودود ومتعاون، وأريد يوماً ما أن أمتلك مطعمي الخاص."
        ),
      ],
      bookletQAs: [
        qa("What is Ahmad's job?", "ما هي مهنة أحمد؟", "He is a waiter.", "هو نادل."),
        qa("Where does Ahmad work?", "أين يعمل أحمد؟", "In a very busy restaurant in Baghdad.", "في مطعم مزدحم جداً في بغداد."),
        qa("What time does the breakfast service start?", "متى تبدأ خدمة الفطور؟", "At 6:30.", "الساعة 6:30."),
        qa("What time do the chefs start?", "متى يبدأ الطباخون؟", "At 6:00.", "الساعة السادسة."),
        qa("What is another word for 'a cook in a restaurant'?", "ما الكلمة الأخرى لكلمة 'طباخ في مطعم'؟", "A chef.", "Chef."),
        qa("Which service does Ahmad prefer?", "أي خدمة يفضلها أحمد؟", "Breakfast service.", "خدمة الفطور."),
        qa("Why does Ahmad prefer breakfast service?", "لماذا يفضل أحمد خدمة الفطور؟", "To be at home when his children get back from school.", "ليكون في المنزل عندما يعود أطفاله من المدرسة."),
        qa("What is his uniform?", "ما هو زيه الموحد؟", "Black trousers, a white shirt, a waistcoat and a bow tie.", "بنطال أسود وقميص أبيض وصديرية وربطة عنق."),
        qa("What is the restaurant famous for?", "بماذا يشتهر المطعم؟", "Makhalama, quzi, and biryani.", "المخلمة والقوزي والبرياني."),
        qa("What time does the restaurant close?", "متى يغلق المطعم؟", "At 9:30 in the evening.", "الساعة 9:30 مساءً."),
        qa("Why does Ahmad like his job?", "لماذا يحب أحمد عمله؟", "Because he meets lots of interesting people every day.", "لأنه يلتقي بالكثير من الناس كل يوم."),
        qa("What does Ahmad want to have one day?", "ماذا يريد أحمد أن يمتلك يوماً ما؟", "His own restaurant.", "مطعمه الخاص."),
        qa("True or False: Ahmad works in a quiet café.", "صح أم خطأ: يعمل أحمد في مقهى هادئ.", "False. He works in a very busy restaurant.", "خطأ. في مطعم مزدحم جداً."),
        qa("True or False: Waiters start at 6:00.", "صح أم خطأ: يبدأ النُدُل الساعة 6:00.", "False. Chefs start at 6:00; waiters start at 6:30.", "خطأ. الطباخون يبدؤون الساعة 6:00."),
        qa("True or False: Ahmad wears black trousers and a white shirt.", "صح أم خطأ: يرتدي أحمد بنطالاً أسود وقميصاً أبيض.", "True.", "صح."),
        qa("True or False: Ahmad prefers lunch and evening service.", "صح أم خطأ: يفضل أحمد خدمة الغداء والمساء.", "False. He prefers breakfast service.", "خطأ. يفضل الفطور."),
        qa("True or False: Ahmad is friendly and helpful.", "صح أم خطأ: أحمد ودود ومتعاون.", "True.", "صح."),
        qa("True or False: The restaurant is open for breakfast, lunch and dinner.", "صح أم خطأ: المطعم مفتوح للفطور والغداء والعشاء.", "True.", "صح."),
        qa("Complete: Another word for a cook in a restaurant is ........ .", "أكمل: كلمة أخرى للطباخ هي ........ .", "chef.", "chef."),
        qa("Complete: Ahmad cleans the tables and sets out ........ .", "أكمل: ينظف أحمد الطاولات ويضع ........ .", "knives, forks, spoons and napkins.", "السكاكين والشوك والملاعق والمناديل."),
      ],
    },
    {
      id: "ps-p6-paper",
      kind: "passage",
      unitNumber: 2,
      lessonId: "p6-u2-l6",
      titleAr: "قطعة تاريخ الورق (History of Paper)",
      titleEn: "History of Paper",
      teacherCredit: "النص الوزاري الكامل + 20 سؤالاً وجواباً حرفياً",
      paragraphs: [
        p(
          "History tells us that paper was invented in China more than 2,000 years ago, but the Ancient Egyptians made a type of paper from papyrus plants a long time before this. Paper is all around us at home and in the classroom.",
          "يخبرنا التاريخ أن الورق اختُرع في الصين قبل أكثر من 2000 سنة، لكن المصريين القدماء صنعوا نوعاً من الورق من نبات البردي قبل ذلك بزمن طويل. الورق موجود حولنا في المنزل وفي الصف."
        ),
        p(
          "We use paper for so many things that we couldn't think about a world without it! Does your family read newspapers, magazines and books? We use boxes, paper towels, paper bags and many more paper things every day. In the classroom, we write on paper every day.",
          "نستخدم الورق لأشياء كثيرة لدرجة لا يمكننا تخيل عالم بدونه! هل تقرأ عائلتك الصحف والمجلات والكتب؟ نستخدم الصناديق والمناديل الورقية والأكياس الورقية يومياً، ونكتب على الورق في الصف كل يوم."
        ),
        p(
          "Most paper is made from wood, but there are other materials that can be used. Paper can be made from cotton, grass, straw, sugar cane, or even from beets. It is important that we conserve trees by recycling paper. Many of the paper products we use today are made with a large percentage of recycled paper.",
          "يُصنع معظم الورق من الخشب، لكن هناك مواد أخرى يمكن استخدامها مثل القطن والعشب والقش وقصب السكر وحتى البنجر. ومن المهم أن نحافظ على الأشجار عبر إعادة تدوير الورق. فكثير من المنتجات الورقية اليوم تُصنع بنسبة كبيرة من الورق المعاد تدويره."
        ),
      ],
      bookletQAs: [
        qa("Where is paper all around us?", "أين يوجد الورق حولنا؟", "At home and in the classroom.", "في المنزل وفي الصف."),
        qa("Who made the first type of paper from papyrus?", "من صنع أول نوع من الورق من البردي؟", "The Ancient Egyptians.", "المصريون القدماء."),
        qa("Where was modern paper invented more than 2,000 years ago?", "أين اختُرع الورق قبل أكثر من 2000 عام؟", "In China.", "في الصين."),
        qa("What plant did Ancient Egyptians use?", "أي نبات استخدمه المصريون القدماء؟", "Papyrus.", "نبات البردي."),
        qa("What is most paper made from today?", "من أي مادة يُصنع معظم الورق اليوم؟", "From wood (trees).", "من الخشب."),
        qa("Name four other materials paper can be made from.", "اذكر 4 مواد أخرى يُصنع منها الورق.", "Cotton, grass, straw, and sugar cane (or beets).", "القطن والعشب والقش وقصب السكر."),
        qa("Name three things made from paper.", "اذكر ثلاثة أشياء مصنوعة من الورق.", "Books, newspapers, and magazines (or paper bags, boxes).", "الكتب والصحف والمجلات."),
        qa("What does 'conserve' mean?", "ماذا تعني كلمة 'conserve'؟", "To look after and save (protect).", "يحفظ / يصون."),
        qa("How can we conserve trees?", "كيف نحافظ على الأشجار؟", "By recycling paper.", "بإعادة تدوير الورق."),
        qa("True or False: Paper is all around us at home and in the classroom.", "صح أم خطأ: الورق حولنا في البيت والصف.", "True.", "صح."),
        qa("True or False: The first paper was made in China (regarding papyrus).", "صح أم خطأ: صُنع أول ورق في الصين (عن البردي).", "False. Ancient Egyptians made paper from papyrus long before China.", "خطأ. المصريون القدماء صنعوه من البردي قبل الصين."),
        qa("True or False: The Ancient Egyptians didn't know how to make paper.", "صح أم خطأ: لم يعرف المصريون القدماء صنع الورق.", "False.", "خطأ."),
        qa("True or False: Only three things are made from paper.", "صح أم خطأ: ثلاثة أشياء فقط مصنوعة من الورق.", "False. Many things are made from paper.", "خطأ."),
        qa("True or False: I'm using paper now.", "صح أم خطأ: أنا أستخدم الورق الآن.", "True.", "صح."),
        qa("True or False: Paper can be made from many different things.", "صح أم خطأ: يمكن صنع الورق من أشياء مختلفة كثيرة.", "True.", "صح."),
        qa("True or False: Conserve means to look after.", "صح أم خطأ: تعني conserve أن تحافظ على.", "True.", "صح."),
        qa("True or False: We can't use old paper to make new paper.", "صح أم خطأ: لا يمكننا استخدام الورق القديم لصنع ورق جديد.", "False. We can recycle old paper.", "خطأ. يمكن إعادة تدويره."),
        qa("Complete: Most paper is made from ........ .", "أكمل: يُصنع معظم الورق من ........ .", "wood.", "الخشب."),
        qa("Complete: Ancient Egyptians made paper from ........ .", "أكمل: صنع المصريون القدماء الورق من ........ .", "papyrus.", "نبات البردي."),
        qa("Why is recycling paper important?", "لماذا إعادة تدوير الورق مهمة؟", "To conserve trees and protect the environment.", "للحفاظ على الأشجار وحماية البيئة."),
      ],
    },
    {
      id: "ps-p6-surgeon",
      kind: "passage",
      unitNumber: 2,
      lessonId: "p6-u2-l7",
      titleAr: "قطعة العمل في مستشفى مزدحم — الدكتورة الجراحة (Working in a Busy Hospital)",
      titleEn: "Working in a Busy Hospital",
      teacherCredit: "النص الوزاري الكامل + 20 سؤالاً وجواباً حرفياً",
      paragraphs: [
        p(
          "Many people we know have been to a hospital or to see a doctor. But do you sometimes think about what it is like to work in a hospital? This is a doctor's story: I am a doctor. I am a heart doctor (or surgeon). From Sunday to Thursday, I work in a hospital. I wear a uniform—it is a white cotton coat and a thin white or blue headscarf.",
          "كثير ممن نعرفهم ذهبوا إلى المستشفى أو زاروا طبيباً. لكن هل فكرت يوماً كيف يبدو العمل في المستشفى؟ هذه قصة طبيبة: أنا طبيبة، وأنا طبيبة قلب (أو جراحة). من الأحد إلى الخميس أعمل في مستشفى. وأرتدي زياً موحداً: معطفاً قطنياً أبيض وحجاباً رقيقاً أبيض أو أزرق."
        ),
        p(
          "I look after my patients and I try to make them better. I get up very early because I usually do operations in the mornings. In the afternoons, I visit the wards and check on my patients. Is my job difficult? Yes, sometimes. I usually work about eight hours a day, but sometimes I have to work 12 hours. I love my job because I help people.",
          "أعتني بمرضاي وأحاول أن أساعدهم على الشفاء. أستيقظ باكراً جداً لأنني عادةً أجري العمليات في الصباح. وفي فترة ما بعد الظهر أزور الردهات وأتفقد مرضاي. هل عملي صعب؟ نعم أحياناً؛ أعمل عادةً 8 ساعات يومياً، لكن أحياناً أضطر للعمل 12 ساعة. أحب عملي لأني أساعد الناس."
        ),
        p(
          "Today is Saturday and it is my weekend. I'm not working in the hospital. I'm spending time with my family. We are shopping in the mall. Today we are looking for winter clothes. My son is buying a warm denim jacket. My daughter is buying a thick sweater. I'm buying comfortable shoes for work.",
          "اليوم هو السبت وهو عطلة نهاية الأسبوع. لا أعمل في المستشفى، بل أقضي وقتي مع عائلتي. نحن نتسوق في المول، واليوم نبحث عن ملابس شتوية. يشتري ابني سترة جينز دافئة، وتشتري ابنتي بلوزة سميكة، وأنا أشتري حذاءً مريحاً للعمل."
        ),
      ],
      bookletQAs: [
        qa("What is the doctor's exact job?", "ما وظيفة الطبيبة بالتحديد؟", "She is a heart doctor / surgeon.", "هي طبيبة قلب / جراحة."),
        qa("Who does a surgeon do operations on?", "على من يجري الجراح العمليات؟", "On patients in a hospital.", "على المرضى في المستشفى."),
        qa("When does she usually do operations?", "متى تجري العمليات عادةً؟", "In the mornings.", "في الصباح."),
        qa("What does she do in the afternoons?", "ماذا تفعل بعد الظهر؟", "She visits the wards and checks on her patients.", "تزور الردهات وتتفقد مرضاها."),
        qa("What uniform does she wear at work?", "ما الزي الذي ترتديه في العمل؟", "A white cotton coat and a thin white or blue headscarf.", "معطف قطني أبيض وحجاب أبيض أو أزرق رقيق."),
        qa("How many hours a day does she usually work?", "كم ساعة تعمل عادة في اليوم؟", "Usually 8 hours a day (sometimes 12 hours).", "عادةً 8 ساعات وأحياناً 12 ساعة."),
        qa("Why does she love her job?", "لماذا تحب عملها؟", "Because she helps people.", "لأنها تساعد الناس."),
        qa("What day is her weekend?", "أي يوم هو عطلتها الأسبوعية؟", "Saturday (and Friday).", "السبت."),
        qa("What is her family doing today?", "ماذا تفعل عائلتها اليوم؟", "They are shopping in the mall for winter clothes.", "يتسوقون في المول لشراء ملابس شتوية."),
        qa("What is her daughter buying?", "ماذا تشتري ابنتها؟", "A thick sweater.", "بلوزة سميكة."),
        qa("What is her son buying?", "ماذا يشتري ابنها؟", "A warm denim jacket.", "سترة جينز دافئة."),
        qa("What is the doctor buying for herself?", "ماذا تشتري الطبيبة لنفسها؟", "Comfortable shoes for work.", "حذاءً مريحاً للعمل."),
        qa("True or False: A surgeon is a doctor who does operations.", "صح أم خطأ: الجراح طبيب يجري العمليات.", "True.", "صح."),
        qa("True or False: She always does operations in the morning.", "صح أم خطأ: تجري العمليات في الصباح دائماً.", "True.", "صح."),
        qa("True or False: She wears a uniform at work.", "صح أم خطأ: ترتدي زياً موحداً بالعمل.", "True.", "صح."),
        qa("True or False: Today she is shopping with friends.", "صح أم خطأ: اليوم تتسوق مع أصدقائها.", "False. She is shopping with her family.", "خطأ. تتسوق مع عائلتها."),
        qa("True or False: She is shopping for a white coat for work.", "صح أم خطأ: تتسوق لشراء معطف أبيض.", "False. She is buying comfortable shoes for work.", "خطأ. تشتري حذاءً مريحاً."),
        qa("True or False: Her daughter is buying a thick sweater.", "صح أم خطأ: ابنتها تشتري بلوزة سميكة.", "True.", "صح."),
        qa("True or False: They go to the shopping mall every day.", "صح أم خطأ: يذهبون للمول كل يوم.", "False. She works Sunday to Thursday.", "خطأ. تعمل من الأحد للخميس."),
        qa("True or False: She sometimes plays tennis at the weekends.", "صح أم خطأ: تلعب التنس أحياناً بالعطلة.", "True (in the textbook activity questions, she plays tennis or reads at weekends).", "صح (أو تقضي وقتها مع العائلة وتلعب التنس أحياناً)."),
      ],
    },
    {
      id: "ps-p6-laptop",
      kind: "passage",
      unitNumber: 3,
      lessonId: "p6-u3-l6",
      titleAr: "قطعة اللابتوب العائلي الجديد (My Family's New Laptop)",
      titleEn: "My Family's New Laptop",
      teacherCredit: "النص الوزاري الكامل + 20 سؤالاً وجواباً حرفياً",
      paragraphs: [
        p(
          "Yesterday, I went to the mall with my family to look for a new computer. My dad said we should buy a laptop because it is easy to carry around. It shouldn't be too big or heavy.",
          "أمس، ذهبت إلى المول مع عائلتي للبحث عن حاسوب جديد. قال والدي إن علينا شراء لابتوب لأنه سهل الحمل، وينبغي ألا يكون كبيراً جداً أو ثقيلاً."
        ),
        p(
          "My dad and mum can use the laptop for work or at home. Hiba and I can use it in our bedrooms for homework. We can search for information when we have a school project. Mum says that we can email our friends and family, but we must have safe passwords.",
          "يمكن لأبي وأمي استخدام اللابتوب للعمل أو في المنزل، ويمكن لهبة وأنا استخدامه في غرفتينا للواجب البيتي، والبحث عن المعلومات عند وجود مشروع مدرسي. تقول أمي إننا نستطيع مراسلة أصدقائنا وعائلتنا عبر البريد، لكن يجب أن تكون لدينا كلمات مرور آمنة."
        ),
        p(
          "We should remember the password, but we shouldn't write it down and we must share information and photos with family and friends only. We looked at lots of laptops. Some were too big and some were too small. A lot of laptops were too expensive. It took a long time to choose the best one for our family. Our laptop is silver with black keys. It has a mouse and a webcam. It can connect to the internet. It can play music and we can send messages.",
          "ينبغي أن نتذكر كلمة المرور، ولا ينبغي أن نكتبها على ورق، ويجب أن نشارك المعلومات والصور مع العائلة والأصدقاء فقط. تفقدنا الكثير من أجهزة اللابتوب؛ بعضها كان كبيراً جداً وبعضها صغيراً جداً وكثير منها كان غالياً جداً. استغرق الأمر وقتاً طويلاً لاختيار الأنسب لعائلتنا. جهازنا فضي بمفاتيح سوداء، ومعه فأرة وكاميرا ويب، ويتصل بالإنترنت ويشغل الموسيقى ويمكننا إرسال الرسائل."
        ),
      ],
      bookletQAs: [
        qa("Who went to the mall yesterday?", "من ذهب إلى المول أمس؟", "Basim and his family (dad, mum, and Hiba).", "باسم وعائلته (الأب والأم وهبة)."),
        qa("Why did Dad say they should buy a laptop?", "لماذا قال الأب إن عليهم شراء لابتوب؟", "Because it is easy to carry around and not too big or heavy.", "لأنه سهل الحمل وليس كبيراً أو ثقيلاً."),
        qa("Who can use the new laptop?", "من يستطيع استخدام اللابتوب الجديد؟", "The whole family (Mum, Dad, Hiba, and Basim).", "كل العائلة."),
        qa("Where can Hiba and Basim use it?", "أين يمكن لهبة وباسم استخدامه؟", "In their bedrooms for homework and school projects.", "في غرف نومهما للواجب والمشاريع المدرسية."),
        qa("What safety rule did Mum say about passwords?", "ما قاعدة الأمان التي ذكرتها الأم عن كلمات المرور؟", "We must have safe passwords, remember them, and shouldn't write them down.", "يجب استخدام كلمات سر آمنة وتذكرها وعدم كتابتها."),
        qa("Who should they share information and photos with?", "مع من يجب مشاركة المعلومات والصور؟", "With family and friends only.", "مع العائلة والأصدقاء فقط."),
        qa("What colour is their new laptop?", "ما لون اللابتوب الجديد؟", "Silver with black keys.", "فضي بمفاتيح سوداء."),
        qa("What parts does the laptop have?", "ما الملحقات التي يمتلكها اللابتوب؟", "A mouse and a webcam.", "فأرة وكاميرا ويب."),
        qa("True or False: Dad doesn't want to buy a laptop.", "صح أم خطأ: لا يريد الأب شراء لابتوب.", "False. Dad wanted to buy a laptop.", "خطأ. أراد شراء لابتوب."),
        qa("True or False: Mum thinks that heavy laptops are the best because they're strong.", "صح أم خطأ: تظن الأم أن اللابتوب الثقيل هو الأفضل.", "False. They shouldn't be too big or heavy.", "خطأ."),
        qa("True or False: The family can use the laptop in different rooms.", "صح أم خطأ: تستطيع العائلة استخدامه في غرف مختلفة.", "True.", "صح."),
        qa("True or False: It's a good idea to write your password down and keep it safe.", "صح أم خطأ: من الجيد كتابة كلمة المرور على ورق.", "False. You shouldn't write it down.", "خطأ. لا ينبغي كتابتها."),
        qa("True or False: The children can share photos with their family.", "صح أم خطأ: يمكن للأولاد مشاركة الصور مع العائلة.", "True.", "صح."),
        qa("True or False: All the laptops were too expensive.", "صح أم خطأ: جميع الأجهزة كانت غالية جداً.", "False. A lot of them were too expensive, not all.", "خطأ. كثير منها كان غالياً لكنهم اختاروا واحداً."),
        qa("True or False: Basim's family looked at lots of laptops.", "صح أم خطأ: عاينت عائلة باسم أجهزة لابتوب كثيرة.", "True.", "صح."),
        qa("True or False: The laptop they bought is black with silver keys.", "صح أم خطأ: اللابتوب الذي اشتروه أسود بمفاتيح فضية.", "False. It is silver with black keys.", "خطأ. فضي بمفاتيح سوداء."),
        qa("Complete: It took a ........ time to choose the best one.", "أكمل: استغرق اختيار الأفضل وقتاً ........ .", "long.", "طويلاً."),
        qa("Complete: We can search for ........ when we have a school project.", "أكمل: نبحث عن ........ عند وجود مشروع مدرسي.", "information.", "المعلومات."),
        qa("What can they do on the laptop besides homework?", "ماذا يفعلون عليه غير الواجب؟", "Play music, send messages, and email family and friends.", "تشغيل الموسيقى وإرسال الرسائل والإيميلات."),
        qa("Should you share personal passwords online?", "هل يجب مشاركة كلمات المرور؟", "No, never.", "لا، أبداً."),
      ],
    },
    {
      id: "ps-p6-space",
      kind: "passage",
      unitNumber: 5,
      lessonId: "p6-u5-l6",
      titleAr: "قطعة السفر إلى الفضاء (Space Travel)",
      titleEn: "Space Travel",
      teacherCredit: "النص الوزاري الكامل + 20 سؤالاً وجواباً حرفياً",
      paragraphs: [
        p(
          "Humans have landed on the Moon six times and twelve astronauts have walked on it. Do you think humans will ever go to Mars? In the future, I think humans will go to Mars. Mars is a lot farther from Earth than the Moon. The quickest travel time will take about nine months.",
          "هبط البشر على القمر ست مرات ومشى عليه اثنا عشر رائد فضاء. هل تظن أن البشر سيذهبون إلى المريخ يوماً ما؟ في المستقبل، أعتقد أن البشر سيذهبون إلى المريخ. المريخ أبعد بكثير عن الأرض من القمر، وأسرع وقت للرحلة سيستغرق قرابة تسعة أشهر."
        ),
        p(
          "Scientists think that there is probably water on Mars. By 2050, science and technology will be better. We will have faster spaceships. There will probably be lots of robots to help humans.",
          "يعتقد العلماء أن هناك ماءً على الأرجح في المريخ. وبحلول عام 2050، سيتطور العلم والتكنولوجيا، وستكون لدينا مركبات فضائية أسرع، وسيكون هناك كثير من الروبوتات لمساعدة البشر."
        ),
        p(
          "Will humans go to the farthest planets, Uranus and Neptune? I think it will be very difficult and very dangerous for humans. It will take a long time to get there.",
          "هل سيصل البشر إلى أبعد الكواكب، أورانوس ونبتون؟ أعتقد أن ذلك سيكون صعباً جداً وخطيراً جداً على البشر، وسيستغرق الوصول إليهما وقتاً طويلاً جداً."
        ),
      ],
      bookletQAs: [
        qa("How many times have humans landed on the Moon?", "كم مرة هبط البشر على القمر؟", "Six times.", "ست مرات."),
        qa("How many astronauts have walked on the Moon?", "كم رائد فضاء مشى على القمر؟", "Twelve astronauts.", "اثنا عشر رائد فضاء."),
        qa("Which planet do scientists think humans will visit in the future?", "أي كوكب يعتقد العلماء أن البشر سيزورونه مستقبلاً؟", "Mars.", "المريخ."),
        qa("How long will the quickest travel time to Mars take?", "كم سيستغرق أسرع وقت للوصول إلى المريخ؟", "About nine months.", "حوالي تسعة أشهر."),
        qa("What do scientists think is probably on Mars?", "ماذا يعتقد العلماء أنه موجود على المريخ؟", "Water.", "الماء."),
        qa("What will spaceships be like by 2050?", "كيف ستكون المركبات الفضائية بحلول 2050؟", "Faster spaceships.", "أسرع."),
        qa("Who will help humans in space by 2050?", "من سيساعد البشر في الفضاء بحلول 2050؟", "Lots of robots.", "الكثير من الروبوتات."),
        qa("What are the farthest planets from the Sun?", "ما أبعد الكواكب عن الشمس؟", "Uranus and Neptune.", "أورانوس ونبتون."),
        qa("Why will going to Uranus and Neptune be difficult for humans?", "لماذا سيكون الذهاب لأورانوس ونبتون صعباً؟", "Because it is very dangerous and takes a very long time.", "لأنه خطر جداً ويستغرق وقتاً طويلاً."),
        qa("Which planet is closer to Earth: the Moon or Mars?", "أيهما أقرب للأرض: القمر أم المريخ؟", "The Moon (Mars is a lot farther).", "القمر."),
        qa("True or False: Humans have walked on the Moon.", "صح أم خطأ: مشى البشر على القمر.", "True.", "صح."),
        qa("True or False: Mars is farther from the Earth than the Moon.", "صح أم خطأ: المريخ أبعد عن الأرض من القمر.", "True.", "صح."),
        qa("True or False: It will probably take 9 years to travel to Mars.", "صح أم خطأ: يستغرق السفر للمريخ 9 سنوات.", "False. It will take about 9 months.", "خطأ. قرابة 9 أشهر."),
        qa("True or False: Scientists think there is water on Mars.", "صح أم خطأ: يعتقد العلماء بوجود ماء على المريخ.", "True.", "صح."),
        qa("True or False: Spaceships will be faster in 2050.", "صح أم خطأ: ستكون المركبات أسرع عام 2050.", "True.", "صح."),
        qa("True or False: Uranus is the farthest planet from the Sun.", "صح أم خطأ: أورانوس هو أبعد كوكب.", "False. Neptune is the farthest.", "خطأ. نبتون هو الأبعد."),
        qa("Complete: Humans have landed on the Moon ........ times.", "أكمل: هبط البشر على القمر ........ مرات.", "six.", "ست."),
        qa("Complete: Twelve ........ have walked on the Moon.", "أكمل: مشى اثنا عشر ........ على القمر.", "astronauts.", "رائد فضاء."),
        qa("Which planet is called the 'Red Planet'?", "أي كوكب يُدعى الكوكب الأحمر؟", "Mars.", "المريخ."),
        qa("Which is the biggest planet in our solar system?", "ما أكبر كوكب في مجموعتنا الشمسية؟", "Jupiter.", "المشتري."),
      ],
    },
    {
      id: "ps-p6-bike",
      kind: "passage",
      unitNumber: 6,
      lessonId: "p6-u6-l3",
      titleAr: "قطعة ركوب الدراجة الآمن (Staying Safe on Your Bike)",
      titleEn: "Staying Safe on Your Bike",
      teacherCredit: "النص الوزاري الكامل + 20 سؤالاً وجواباً حرفياً",
      paragraphs: [
        p(
          "Bike riding is fun and healthy. But remember that a bike is not a toy. Follow these rules to stay safe. 1. Before getting on your bicycle, check that it is ready to ride: check the brakes, tyres, and handlebars. 2. Wear a helmet. If you have an accident, you must protect your head. This is very important.",
          "ركوب الدراجة ممتع وصحي، لكن تذكر أن الدراجة ليست لعبة. اتبع هذه القواعد للبقاء آمناً: 1. قبل ركوب دراجتك، تأكد من أنها جاهزة للقيادة: افحص المكابح والإطارات والمقود. 2. ارتدِ خوذة؛ فإذا تعرضت لحادث يجب أن تحمي رأسك، وهذا مهم جداً."
        ),
        p(
          "3. Check your tyres. Tyres should be hard, not soft. 4. Check your brakes. Brakes are very important because sometimes you need to stop quickly. You can't stop if your brakes don't work well. 5. Is your seat the correct height? You must be able to put your feet on the ground.",
          "3. افحص إطاراتك؛ يجب أن تكون صلبة لا رخوة. 4. افحص المكابح لأنك تحتاج للتوقف بسرعة أحياناً، ولن تتوقف إن لم تعمل جيداً. 5. هل مقعدك بالارتفاع الصحيح؟ يجب أن تتمكن من وضع قدميك على الأرض."
        ),
        p(
          "6. Are your handlebars the correct height? Can you sit on your bike and touch the handlebars easily? 7. Ride carefully with both hands on the handlebars. Carry your books and lunchbox in your backpack. Some bikes have a basket for carrying things. 8. Can cars, buses and trucks see you? Wear bright, colourful clothes. Yellow and orange are good colours.",
          "6. هل مقودك بالارتفاع الصحيح لتصل إليه بسهولة؟ 7. قُد بحذر وكلتا يديك على المقود، واحمل كتبك وصندوق غدائك في حقيبة الظهر أو في سلة الدراجة. 8. هل تستطيع السيارات والباصات والشاحنات رؤيتك؟ ارتدِ ملابس زاهية وملونة؛ فالأصفر والبرتقالي ألوان ممتازة."
        ),
      ],
      bookletQAs: [
        qa("Is a bike a toy according to the passage?", "هل الدراجة لعبة بحسب القطعة؟", "No, a bike is not a toy.", "لا، ليست لعبة."),
        qa("What should you check before getting on your bicycle?", "ماذا يجب أن تفحص قبل ركوب الدراجة؟", "Brakes, tyres, handlebars, and seat height.", "المكابح والإطارات والمقود وارتفاع المقعد."),
        qa("Why must you wear a helmet?", "لماذا يجب ارتداء الخوذة؟", "To protect your head if you have an accident.", "لحماية الرأس عند وقوع حادث."),
        qa("How should tyres be?", "كيف يجب أن تكون الإطارات؟", "Hard, not soft.", "صلبة ومنتفخة لا رخوة."),
        qa("Why are brakes very important?", "لماذا المكابح مهمة جداً؟", "Because sometimes you need to stop quickly.", "لأنك تحتاج للتوقف بسرعة أحياناً."),
        qa("How can you tell if your seat is the correct height?", "كيف تعرف أن المقعد بالارتفاع الصحيح؟", "You must be able to put your feet on the ground.", "أن تتمكن من وضع قدميك على الأرض."),
        qa("Where should you put your hands while riding?", "أين يجب أن تضع يديك أثناء القيادة؟", "Both hands on the handlebars.", "كلتا اليدين على المقود."),
        qa("Where should you carry books and a lunchbox on a bike?", "أين تحمل الكتب وصندوق الغداء على الدراجة؟", "In your backpack or in a basket.", "في حقيبة الظهر أو سلة الدراجة."),
        qa("Why should you wear bright, colourful clothes?", "لماذا يجب ارتداء ملابس زاهية وملونة؟", "So cars, buses, and trucks can see you easily.", "لتراك السيارات والباصات والشاحنات بسهولة."),
        qa("Which two colours are mentioned as good colours to wear?", "ما اللونان المذكوران كألوان جيدة؟", "Yellow and orange.", "الأصفر والبرتقالي."),
        qa("What should you look at in front of you while riding?", "إلامَ تنظر أمامك أثناء القيادة؟", "Look at the road in front of you (holes, stones, broken glass).", "الطريق أمامك للانتباه للحفر والحجارة والزجاج."),
        qa("True or False: Our teacher said that bikes are the best toys.", "صح أم خطأ: قال معلمنا إن الدراجات أفضل الألعاب.", "False. A bike is not a toy.", "خطأ. الدراجة ليست لعبة."),
        qa("True or False: It's easy to ride a bike because there are no rules.", "صح أم خطأ: ركوب الدراجة سهل بلا قواعد.", "False. You must follow safety rules.", "خطأ. توجد قواعد سلامة."),
        qa("True or False: You should always check your bike before you ride it.", "صح أم خطأ: يجب فحص دراجتك دائماً قبل ركوبها.", "True.", "صح."),
        qa("True or False: Wear colourful clothes when you ride your bike.", "صح أم خطأ: ارتدِ ملابس ملونة عند ركوب الدراجة.", "True.", "صح."),
        qa("True or False: Your head is the strongest part of your body.", "صح أم خطأ: الرأس هو أقوى جزء في جسمك.", "False. You must protect your head with a helmet.", "خطأ. يجب حمايته بخوذة."),
        qa("True or False: Cars can always see you when you are on a bike.", "صح أم خطأ: تراك السيارات دائماً على الدراجة.", "False. That's why you must wear bright colours.", "خطأ."),
        qa("True or False: It's good to talk to friends when riding your bike.", "صح أم خطأ: من الجيد التحدث مع الأصدقاء أثناء القيادة.", "False. Focus on the road.", "خطأ. يجب التركيز على الطريق."),
        qa("True or False: Don't hold things in your hands when riding your bike.", "صح أم خطأ: لا تمسك أشياء بيديك أثناء ركوب الدراجة.", "True.", "صح."),
        qa("True or False: You must have good brakes on your bike.", "صح أم خطأ: يجب أن تكون مكابح دراجتك جيدة.", "True.", "صح."),
      ],
    },
  ],

  activityUnits: [
    {
      id: "ab-p6-u1",
      unitNumber: 1,
      titleAr: "حل نشاط الوحدة الأولى (Unit 1 Activity Book Solutions)",
      titleEn: "Unit 1: Family, Jobs, Workplaces & Routine (AB pp. 4–19)",
      exercises: [
        {
          id: "ab-p6-u1-ex1",
          lessonRef: "Lesson 1–3 — Family, Jobs & Prepositions",
          pageRef: "AB pp. 4–9",
          titleEn: "Complete Jobs, Places & A/An",
          titleAr: "إكمال المهن وأماكن العمل وحروف الجر",
          items: [
            exItem("waiter -> restaurant | IT programmer -> ........", "an office", "المبرمج في مكتب."),
            exItem("engineer -> oil refinery | farmer -> ........", "on a farm", "الفلاح في المزرعة (on)."),
            exItem("My father is (a / an) engineer.", "an", "تبدأ بحرف علة -> an."),
            exItem("A housewife works (in / on / at) home.", "at", "المنزل يأخذ at."),
            exItem("A bus driver works (in / on / at) the roads.", "on", "الطرق تأخذ on."),
          ],
        },
      ],
    },
    {
      id: "ab-p6-u2",
      unitNumber: 2,
      titleAr: "حل نشاط الوحدة الثانية (Unit 2 Activity Book Solutions)",
      titleEn: "Unit 2: Materials, Mall & Conjunctions (AB pp. 20–35)",
      exercises: [
        {
          id: "ab-p6-u2-ex1",
          lessonRef: "Lesson 1–5 — Made of, Too/To/Two & Opposites",
          pageRef: "AB pp. 20–29",
          titleEn: "Materials & Grammar Drills",
          titleAr: "المواد والمقارنة والربط",
          items: [
            exItem("A jug is made of ........ .", "glass", "الإبريق من الزجاج."),
            exItem("Jeans (is / are) made of denim.", "are", "Jeans جمع -> are."),
            exItem("This desk is (to / two / too) expensive.", "too", "قبل الصفة -> too."),
            exItem("I have a brother, (and / but) I don't have a sister.", "but", "تناقض -> but."),
            exItem("Opposites: hard × ........ | plain × ........ | cheap × ........", "soft / colourful / expensive", "ناعم / ملون / غالٍ."),
          ],
        },
      ],
    },
    {
      id: "ab-p6-u3",
      unitNumber: 3,
      titleAr: "حل نشاط الوحدة الثالثة (Unit 3 Activity Book Solutions)",
      titleEn: "Unit 3: Health, Should & Reflexive Pronouns (AB pp. 36–51)",
      exercises: [
        {
          id: "ab-p6-u3-ex1",
          lessonRef: "Lesson 1–5 — Illnesses, Advice & Pronouns",
          pageRef: "AB pp. 36–46",
          titleEn: "Should/Shouldn't & Reflexive Pronouns",
          titleAr: "النصيحة والضمائر الانعكاسية",
          items: [
            exItem("You have a toothache. You (should / shouldn't) eat sweets.", "shouldn't", "لا ينبغي أكل الحلويات."),
            exItem("I cut ........ with a sharp knife.", "myself", "ضمير I هو myself."),
            exItem("They taught ........ how to cook.", "themselves", "ضمير They هو themselves."),
            exItem("Match: click on -> ........ | key in -> ........", "an icon / an address", "النقر على أيقونة / إدخال عنوان."),
          ],
        },
      ],
    },
    {
      id: "ab-p6-u4",
      unitNumber: 4,
      titleAr: "حل نشاط الوحدة الرابعة (Unit 4 Activity Book Solutions)",
      titleEn: "Unit 4: Mid-Year Revision (AB pp. 52–57)",
      exercises: [
        {
          id: "ab-p6-u4-ex1",
          lessonRef: "Revision — Verbs & Spelling",
          pageRef: "AB pp. 52–57",
          titleEn: "Revision Drills",
          titleAr: "تمارين المراجعة",
          items: [
            exItem("Plural: foot -> ........ | tooth -> ........ | child -> ........", "feet / teeth / children", "جموع شاذة مهمة."),
            exItem("Abbreviation: doctor -> Dr. | Mister -> ........", "Mr.", "الاختصارات الوزارية."),
          ],
        },
      ],
    },
    {
      id: "ab-p6-u5",
      unitNumber: 5,
      titleAr: "حل نشاط الوحدة الخامسة (Unit 5 Activity Book Solutions)",
      titleEn: "Unit 5: Past, Present & Future + Space (AB pp. 58–73)",
      exercises: [
        {
          id: "ab-p6-u5-ex1",
          lessonRef: "Lesson 1–6 — Tenses & Planets",
          pageRef: "AB pp. 58–70",
          titleEn: "Degrees of Comparison & Planets",
          titleAr: "المقارنة والتفضيل والكواكب",
          items: [
            exItem("Comparative & Superlative: tall -> ........ -> ........", "taller / tallest", "إضافة er و est."),
            exItem("good -> ........ -> ........", "better / best", "صفة شاذة مهمة."),
            exItem("In 2050, robots (will / won't) do all the housework.", "will", "توقع مستقبلي."),
          ],
        },
      ],
    },
    {
      id: "ab-p6-u6",
      unitNumber: 6,
      titleAr: "حل نشاط الوحدة السادسة (Unit 6 Activity Book Solutions)",
      titleEn: "Unit 6: Cooking, Safety & Bike Rules (AB pp. 74–89)",
      exercises: [
        {
          id: "ab-p6-u6-ex1",
          lessonRef: "Lesson 1–5 — Cooking Verbs & Safety",
          pageRef: "AB pp. 74–85",
          titleEn: "Cooking Verbs & Safety Warnings",
          titleAr: "أفعال الطبخ وقواعد السلامة",
          items: [
            exItem("Peel the potatoes / Slice the onions / Grate the cheese / Bake in the oven", "تقشير / تقطيع شرائح / برش / خبز بالفرن", "أفعال الطبخ الأساسية."),
            exItem("Keep matches ........ from children.", "away", "أبعد أعواد الثقاب عن الأطفال."),
            exItem("Put ........ your seatbelt in the car.", "on", "اربط حزام الأمان."),
          ],
        },
      ],
    },
    {
      id: "ab-p6-u7",
      unitNumber: 7,
      titleAr: "حل نشاط الوحدة السابعة (Unit 7 Activity Book Solutions)",
      titleEn: "Unit 7: Celebrations, Mother's Day & Presents (AB pp. 90–105)",
      exercises: [
        {
          id: "ab-p6-u7-ex1",
          lessonRef: "Lesson 1–5 — Going to & Celebrations",
          pageRef: "AB pp. 90–100",
          titleEn: "Future Plans & Vocabulary",
          titleAr: "الترتيب للحفلات والهدايا",
          items: [
            exItem("I am (go / going) to buy some balloons.", "going", "صيغة المستقبل المخطط: am going to."),
            exItem("Blow up the balloons / Put up decorations / Wrap up the presents", "نفخ البالونات / تعليق الزينة / تغليف الهدايا", "أفعال التحضير للحفلة."),
          ],
        },
      ],
    },
    {
      id: "ab-p6-u8",
      unitNumber: 8,
      titleAr: "حل نشاط الوحدة الثامنة (Unit 8 Activity Book Solutions)",
      titleEn: "Unit 8: Final Ministerial Review (AB pp. 106–112)",
      exercises: [
        {
          id: "ab-p6-u8-ex1",
          lessonRef: "Final Review — Punctuation & Grammar",
          pageRef: "AB pp. 106–112",
          titleEn: "Ministerial Punctuation",
          titleAr: "التنقيط الوزاري النهائي",
          items: [
            exItem("dania calls wisam to get a plaster", "Dania calls Wisam to get a plaster.", "تكبير أسماء الأشخاص ووضع النقطة."),
            exItem("is farah from iraq yes she is", "Is Farah from Iraq? Yes, she is.", "تكبير Is و Farah و Iraq و Yes، وعلامة استفهام وفارزة ونقطة."),
          ],
        },
      ],
    },
  ],
};

export const primary6Resources = {
  ...primary6Base,
  passagesAndStories: [...primary6Base.passagesAndStories, ...primary6Extra.passagesAndStories],
  activityUnits: primary6Base.activityUnits.map((au) => {
    const extraEx = primary6Extra.activityExtraByUnit[au.unitNumber];
    return extraEx ? { ...au, exercises: [...au.exercises, extraEx] } : au;
  }),
};
