import { inter3Extra } from "./supplement-inter3.mjs";

const p = (en, ar) => ({ en, ar });
const qa = (qEn, qAr, aEn, aAr, noteAr = "") =>
  noteAr ? { qEn, qAr, aEn, aAr, noteAr } : { qEn, qAr, aEn, aAr };
const exItem = (promptEn, answerEn, ar) => ({ promptEn, answerEn, ar });

const inter3Base = {
  gradeId: "third-intermediate",
  essays: [
    {
      id: "essay-i3-u1",
      unitNumber: 1,
      lessonId: "i3-u1-l8",
      titleAr: "إنشاء الوحدة 1: وصف صديق (Describing a Friend)",
      titleEn: "Write an email describing a friend to a relative",
      teacherCredit: "صيغة وزارية نموذجية (أسلوب أ. علاء السعداوي وأ. علي الغرابي للثالث متوسط)",
      paragraphs: [
        p(
          "From: Ali\nTo: Zaid\nSubject: My best friend\n\nDear Zaid,\nHow are you? I'm writing to tell you about my best friend at school. His name is Omar and he is in the third intermediate class with me.",
          "من: علي\nإلى: زيد\nالموضوع: صديقي المفضل\n\nعزيزي زيد،\nكيف حالك؟ أكتب لأخبرك عن أفضل صديق لي في المدرسة. اسمه عمر وهو في الصف الثالث متوسط معي."
        ),
        p(
          "Omar is quite tall and thin. He has short, straight black hair and brown eyes. He usually wears a blue T-shirt, black jeans, and white trainers. He looks very smart.",
          "عمر طويل ونحيف نوعاً ما. لديه شعر أسود قصير وسرح وعينان بنيتان. وهو يرتدي عادةً قميصاً أزرق وبنطال جينز أسود وحذاءً رياضياً أبيض. يبدو أنيقاً جداً."
        ),
        p(
          "He is really kind, helpful, and very funny. Omar is hard-working and very good at English and Maths. In his spare time, he likes playing football and reading adventure stories. We always enjoy spending time together.\nBest wishes,\nAli",
          "إنه لطيف حقاً ومتعاون ومضحك جداً. عمر مجتهد وماهر جداً في الإنجليزية والرياضيات. وفي وقت فراغه، يحب لعب كرة القدم وقراءة قصص المغامرات. نستمتع دائماً بقضاء الوقت معاً.\nأطيب التمنيات،\nعلي"
        ),
      ],
      tipsAr: [
        "يشمل الإنشاء العناصر الثلاثة المطلوبة وزارياً: المظهر الخارجي (Appearance)، الشخصية (Personality)، والهوايات (Hobbies).",
      ],
    },
    {
      id: "essay-i3-u2-invite",
      unitNumber: 2,
      lessonId: "i3-u2-l4",
      titleAr: "إنشاء الوحدة 2 (أ): رسالة دعوة لحفلة تخرج أو عيد ميلاد (Email Invitation)",
      titleEn: "Write an email inviting a friend to a graduation party",
      teacherCredit: "صيغة وزارية نموذجية — الدعوات (الثالث متوسط)",
      paragraphs: [
        p(
          "Dear Tariq,\nI've got two tickets for our school graduation party on Thursday 25th May. Would you like to come with me? You must come because the party will be really amazing!",
          "عزيزي طارق،\nلدي تذكرتان لحفلة التخرج المدرسية يوم الخميس 25 أيار. هل تود المجيء معي؟ يجب أن تأتي لأن الحفلة ستكون مذهلة حقاً!"
        ),
        p(
          "The party is in the main school hall and the doors open at 4:00 p.m. The celebration starts at 4:30 p.m. and finishes at 7:00 p.m. All our classmates will be there, and there will be music, delicious food, and exciting games.",
          "تُقام الحفلة في القاعة الرئيسية للمدرسة وتُفتح الأبواب الساعة الرابعة عصراً. يبدأ الاحتفال الساعة 4:30 وينتهي الساعة 7:00 مساءً. سيكون جميع زملائنا هناك، وستكون هناك موسيقى وطعام لذيذ وألعاب ممتعة."
        ),
        p(
          "My father can drive us there in his car. Let me know tomorrow if you are free so I can keep the ticket for you.\nBest wishes,\nMustafa",
          "يمكن لوالدي إيصالنا إلى هناك بسيارته. أخبرني غداً إذا كنت متفرغاً كي أحتفظ بالتذكرة لك.\nأطيب التمنيات،\nمصطفى"
        ),
      ],
      tipsAr: [
        "اذكر نوع المناسبة، اليوم والتاريخ، الوقت والمكان، وطريقة الذهاب.",
      ],
    },
    {
      id: "essay-i3-u2-film",
      unitNumber: 2,
      lessonId: "i3-u2-l4",
      titleAr: "إنشاء الوحدة 2 (ب): ملف حقائق عن فيلم (Fact File about a Film)",
      titleEn: "Write a fact file about a film you watched",
      teacherCredit: "صيغة وزارية نموذجية — ملف حقائق الفيلم",
      paragraphs: [
        p(
          "Title: Titanic\nReleased: 1997\nGenre: Drama / Romance\nDirector: James Cameron\nStars: Leonardo DiCaprio and Kate Winslet",
          "العنوان: تايتانيك\nسنة الإصدار: 1997\nالنوع: دراما / رومانسي\nالمخرج: جيمس كاميرون\nالأبطال: ليوناردو دي كابريو وكيت وينسلت"
        ),
        p(
          "The Story: The film tells the famous story of the huge ship Titanic on its first voyage across the Atlantic Ocean in 1912. Two young passengers from different social classes meet on board and fall in love. Sadly, the ship hits a giant iceberg and sinks into the freezing sea.",
          "القصة: يروي الفيلم القصة الشهيرة للسفينة الضخمة تايتانيك في رحلتها الأولى عبر المحيط الأطلسي عام 1912. يلتقي شابان مسافران من طبقتين اجتماعيتين مختلفتين على متنها ويقعان في الحب. وبشكل محزن، تصطدم السفينة بجبل جليدي ضخم وتغرق في البحر المتجمد."
        ),
        p(
          "My Opinion: I really loved this film because the acting was brilliant, the music was touching, and the special effects looked very real. I recommend everyone to watch it.",
          "رأيي: أحببت هذا الفيلم حقاً لأن التمثيل كان رائعاً، والموسيقى مؤثرة، والمؤثرات البصرية بدت حقيقية جداً. أنصح الجميع بمشاهدته."
        ),
      ],
      tipsAr: [
        "احفظ عناوين ملف الحقائق بالترتيب: Title, Released, Genre, Director, Stars, Story, Opinion.",
      ],
    },
    {
      id: "essay-i3-u3",
      unitNumber: 3,
      lessonId: "i3-u3-l6",
      titleAr: "إنشاء الوحدة 3: ملف حقائق عن الحياة البرية في العراق (Wildlife Fact File)",
      titleEn: "Fact file on wildlife in Iraq (The Marshes)",
      teacherCredit: "صيغة وزارية نموذجية — الحياة البرية في العراق",
      paragraphs: [
        p(
          "The Marshes of southern Iraq are one of the most important wetlands in the world. They are home to thousands of wild birds and water animals. You can see flamingos, pelicans, herons, and kingfishers flying over the tall reeds and blue water.",
          "تُعد أهوار جنوب العراق من أهم الأراضي الرطبة في العالم. فهي موطن لآلاف الطيور البرية والحيوانات المائية. ويمكنك رؤية طيور النحام (الفلامنغو) والبجع ومالك الحزين والرفراف تحلق فوق القصب العالي والمياه الزرقاء."
        ),
        p(
          "In the marshes, Marsh Arabs live in traditional arched reed houses called 'mudhifs'. They raise water buffaloes, sheep, and cattle, and they grow crops such as rice, wheat, and barley. They travel through the water using traditional wooden boats called 'mashoof'.",
          "في الأهوار، يعيش سكان الأهوار في بيوت تقليدية مقوسة من القصب تُسمى «المضيف». ويربون الجواميس والأغنام والأبقار، ويزرعون محاصيل مثل الأرز والقمح والشعير. ويتنقلون عبر المياه باستخدام قوارب خشبية تقليدية تُسمى «المشحوف»."
        ),
        p(
          "The wildlife in the Iraqi marshes has changed in recent years. Because some areas dried up in the 1990s, many species were threatened, but now the marshes are returning to life and people are working to protect the environment and rare birds.",
          "تغيرت الحياة البرية في الأهوار العراقية في السنوات الأخيرة. فبسبب جفاف بعض المناطق في التسعينيات تضررت أنواع كثيرة، لكن الأهوار تعود الآن إلى الحياة ويعمل الناس على حماية البيئة والطيور النادرة."
        ),
      ],
      tipsAr: [
        "اذكر أسماء الطيور (flamingos, pelicans)، المحاصيل (rice, wheat)، القارب (mashoof)، والتغيرات البيئية.",
      ],
    },
    {
      id: "essay-i3-u5",
      unitNumber: 5,
      lessonId: "i3-u5-l3",
      titleAr: "إنشاء الوحدة 5: كتابة موضوع عن برنامج تلفزيوني (A TV Programme)",
      titleEn: "Write about a TV programme",
      teacherCredit: "صيغة وزارية نموذجية — الوحدة الخامسة",
      paragraphs: [
        p(
          "Last night, I watched a very interesting documentary TV programme about wildlife in Africa. It was shown on National Geographic channel at 8:00 p.m. and lasted for one hour.",
          "في الليلة الماضية، شاهدت برنامجاً تلفزيونياً وثائقياً ممتعاً جداً عن الحياة البرية في أفريقيا. عُرض على قناة ناشونال جيوغرافيك في الساعة الثامنة مساءً واستمر لمدة ساعة واحدة."
        ),
        p(
          "The programme showed how lions, elephants, and giraffes live and hunt in the wild. It focused on a pride of lions protecting their cubs during the dry season. The photography was fantastic and the narrator explained every detail clearly.",
          "أظهر البرنامج كيف تعيش الأسود والفيلة والزرافات وتصطاد في البرية. وركز على قطيع من الأسود يحمي أشباله خلال موسم الجفاف. كان التصوير رائعاً وشرح المعلق كل التفاصيل بوضوح."
        ),
        p(
          "I really enjoyed this programme because it was both exciting and educational. It taught me a lot about nature and why we must protect endangered animals. I look forward to watching the next episode next week.",
          "استمتعت حقاً بهذا البرنامج لأنه كان مشوقاً وتعليمياً في آنٍ واحد. فقد علمني الكثير عن الطبيعة ولماذا يجب علينا حماية الحيوانات المهددة بالانقراض. وأتطلع لمشاهدة الحلقة القادمة الأسبوع المقبل."
        ),
      ],
      tipsAr: [
        "استخدم صفات ممتعة للوصف: interesting, fantastic, exciting, educational.",
      ],
    },
    {
      id: "essay-i3-u6",
      unitNumber: 6,
      lessonId: "i3-u6-l3",
      titleAr: "إنشاء الوحدة 6: السيرة المهنية لشخص حقيقي (Career of a Real Person)",
      titleEn: "Write about the career of a real person",
      teacherCredit: "صيغة وزارية نموذجية — السيرة المهنية",
      paragraphs: [
        p(
          "Name: Dr. Layla Hassan\nPresent Job: English Teacher at a secondary school in Baghdad.\nDuties: She teaches students English grammar, reading, and writing, prepares lessons, and helps weak students improve.",
          "الاسم: الدكتورة ليلى حسن\nالوظيفة الحالية: معلمة لغة إنجليزية في مدرسة ثانوية ببغداد.\nالواجبات: تُدرّس الطلبة القواعد والقراءة والكتابة، وتُحضّر الدروس، وتساعد الطلبة الضعفاء على التحسن."
        ),
        p(
          "Career History: After finishing secondary school with top marks, she studied English at the University of Baghdad for four years and graduated in 2014. Then she worked as a translator for two years before becoming a teacher in 2016.",
          "المسيرة المهنية: بعد إنهائها الثانوية بدرجات عالية، درست اللغة الإنجليزية في جامعة بغداد لأربع سنوات وتخرجت عام 2014. ثم عملت مترجمة لعامين قبل أن تصبح معلمة عام 2016."
        ),
        p(
          "Advantages & Disadvantages: She loves her job because she enjoys helping young people succeed and learn new skills, though marking exam papers takes a long time.\nFuture Plans: She plans to get a Master's degree in education to become a headteacher.",
          "المزايا والعيوب: تحب عملها لأنها تستمتع بمساعدة الشباب على النجاح وتعلم مهارات جديدة، رغم أن تصحيح أوراق الامتحانات يستغرق وقتاً طويلاً.\nخططها المستقبلية: تخطط للحصول على شهادة الماجستير في التربية لتصبح مديرة مدرسة."
        ),
      ],
      tipsAr: [
        "احرص على تغطية: الاسم، الوظيفة الحالية، الواجبات، المسيرة الدراسية والعملية، المزايا/العيوب، والخطط المستقبلية.",
      ],
    },
    {
      id: "essay-i3-u7",
      unitNumber: 7,
      lessonId: "i3-u7-l3",
      titleAr: "إنشاء الوحدة 7: الكتابة عن بلد (Write about a Country)",
      titleEn: "Write about a country (Iraq)",
      teacherCredit: "صيغة وزارية نموذجية — الوحدة السابعة",
      paragraphs: [
        p(
          "Iraq is a large and historic country in Western Asia with a population of over 40 million people. Its capital city is Baghdad, and other major cities include Basra, Mosul, Erbil, and Najaf. The two famous rivers, the Tigris and the Euphrates, flow through the country from north to south.",
          "العراق بلد كبير وعريق في غرب آسيا يبلغ عدد سكانه أكثر من 40 مليون نسمة. عاصمته بغداد، ومن مدنه الرئيسية الأخرى البصرة والموصل وأربيل والنجف. ويجري في البلاد النهران الشهيران دجلة والفرات من الشمال إلى الجنوب."
        ),
        p(
          "Iraq has a rich economy based mainly on oil production, as well as agriculture. Iraqi farmers grow delicious dates, wheat, barley, rice, and many kinds of fruit and vegetables. Iraq is also famous for its ancient civilizations like Babylon, Ur, and Nineveh.",
          "يمتلك العراق اقتصاداً غنياً يعتمد أساساً على إنتاج النفط، فضلاً عن الزراعة. ويزرع الفلاحون العراقيون التمور اللذيذة والقمح والشعير والأرز وأنواعاً كثيرة من الفواكه والخضراوات. كما يشتهر العراق بحضاراته القديمة مثل بابل وأور ونينوى."
        ),
        p(
          "Tourists who visit Iraq can explore the historical museums, beautiful marshes in the south, and cool mountains and waterfalls in Kurdistan in the north. Iraqi people are well known around the world for their warmth and generosity.",
          "يمكن للسياح الذين يزورون العراق استكشاف المتاحف التاريخية، والأهوار الجميلة في الجنوب، والجبال والشلالات الباردة في إقليم كردستان شمالاً. ويُعرف الشعب العراقي في أرجاء العالم بطيبته وكرمه."
        ),
      ],
      tipsAr: [
        "اذكر الموقع، المساحة/السكان، العاصمة، الزراعة والصناعة، والسياحة.",
      ],
    },
  ],

  passagesAndStories: [
    {
      id: "ps-i3-panther",
      kind: "passage",
      unitNumber: 1,
      lessonId: "i3-u1-l3",
      titleAr: "قطعة سيارة العام — البانثر (Car of the Year: Panther 3.0D)",
      titleEn: "Car of the Year — Panther 3.0D",
      teacherCredit: "النص الكامل + 22 سؤالاً وجواباً حرفياً من ملازم الثالث متوسط",
      paragraphs: [
        p(
          "I'm here at one of Baghdad's biggest motor shows, and the car everyone is talking about is the Panther 3.0D. The new Panther is Car of the Year, and it's really fantastic! Some people just stand and gaze at its beautiful shape. Some young men want to sit in the driver's seat and dream.",
          "أنا هنا في أحد أكبر معارض السيارات في بغداد، والسيارة التي يتحدث عنها الجميع هي البانثر 3.0D. البانثر الجديدة هي سيارة العام، وهي رائعة حقاً! يقف بعض الناس ليتأملوا شكلها الجميل، ويريد بعض الشباب الجلوس في مقعد السائق والحلم بها."
        ),
        p(
          "However, this car is not just good-looking; it is also a hybrid car. With its combination of an electric motor and a petrol engine, this fuel-saving car is good for the planet and good for your pocket, too! The Panther is self-charging, so you don't need to worry about finding a charging point.",
          "مع ذلك، ليست هذه السيارة حسنة المظهر فحسب؛ بل هي سيارة هجينة أيضاً. وبفضل دمجها بين محرك كهربائي ومحرك بنزين، فإن هذه السيارة الموفرة للوقود مفيدة للكوكب ومفيدة لجيبك أيضاً! والبانثر ذاتية الشحن، فلا داعي للقلق بشأن إيجاد نقطة شحن."
        ),
        p(
          "Inside, there is plenty of space. The Panther 3.0D has seats for eight people—two in the front, three in the middle, and three in the back. It also has lots of space for all your bags. You might think a car with all these extras costs a lot of money, but the Panther 3.0D is actually quite cheap!",
          "في الداخل، توجد مساحة واسعة جداً. تضم البانثر 3.0D مقاعد لثمانية أشخاص: اثنان في الأمام، وثلاثة في الوسط، وثلاثة في الخلف، إضافةً إلى مساحة كبيرة لجميع حقائبك. قد تظن أن سيارة بكل هذه الإضافات تكلف مالاً كثيراً، لكنها في الواقع رخيصة نسبياً!"
        ),
        p(
          "And it comes with great safety features: there are airbags for the driver and passengers, GPS, electric windows, tinted windows, a sunroof, and a fantastic CD player. It does 12 kilometres to the litre and has a four-year warranty.",
          "كما تأتي بمزايا أمان رائعة: وسائد هوائية للسائق والركاب، ونظام ملاحة GPS، ونوافذ كهربائية ومظللة، وفتحة سقف، ومشغل أقراص رائع. وتقطع 12 كيلومتراً باللتر الواحد ولها ضمان لأربع سنوات."
        ),
      ],
      bookletQAs: [
        qa("What is the name of the car of the year?", "ما اسم سيارة العام؟", "The Panther 3.0D.", "البانثر 3.0D."),
        qa("Do all young men want to buy the Panther, or what do some do?", "ماذا يفعل بعض الشباب عند رؤية البانثر؟", "Some young men want to sit in the driver's seat and dream.", "يريد بعضهم الجلوس في مقعد السائق والحلم بقيادتها."),
        qa("Is the Panther 3.0D a hybrid car?", "هل البانثر 3.0D سيارة هجينة؟", "Yes, it combines an electric motor and a petrol engine.", "نعم، تجمع بين محرك كهربائي ومحرك بنزين."),
        qa("Why is the Panther good for the planet and your pocket?", "لماذا البانثر مفيدة للكوكب ولجيبك؟", "Because it is fuel-saving and hybrid.", "لأنها موفرة للوقود وهجينة."),
        qa("Does the driver need to find a charging point for the Panther?", "هل يحتاج السائق لإيجاد نقطة شحن للبانثر؟", "No, because it is self-charging.", "لا، لأنها ذاتية الشحن."),
        qa("How many seats are there in the Panther 3.0D?", "كم مقعداً في سيارة البانثر 3.0D؟", "There are eight seats (2 in the front, 3 in the middle, 3 in the back).", "ثمانية مقاعد (2 أمام، 3 وسط، 3 خلف)."),
        qa("Is there space inside for bags?", "هل توجد مساحة بالداخل للحقائب؟", "Yes, there is space for all your bags.", "نعم، توجد مساحة واسعة لكل الحقائب."),
        qa("Is the Panther 3.0D expensive or cheap?", "هل البانثر غالية أم رخيصة؟", "It is actually quite cheap.", "هي رخيصة نسبياً."),
        qa("What are the safety features in the Panther 3.0D?", "ما مزايا الأمان في البانثر؟", "There are airbags for the driver and passengers, plus many other safety features.", "توجد وسائد هوائية للسائق والركاب ومزايا أمان أخرى."),
        qa("What standard features are included in the Panther 3.0D?", "ما المواصفات القياسية المتوفرة في البانثر؟", "GPS, sunroof, tinted windows, electric windows, and a fantastic CD player.", "نظام GPS، فتحة سقف، نوافذ مظللة وكهربائية، ومشغل أقراص."),
        qa("How many kilometres does the Panther do to the litre?", "كم كيلومتراً تقطع البانثر باللتر الواحد؟", "12 kilometres to the litre.", "12 كيلومتراً باللتر."),
        qa("How long is the warranty on the Panther 3.0D?", "كم مدة الضمان على البانثر؟", "A four-year warranty.", "ضمان لأربع سنوات."),
        qa("Why are young men especially interested in the Panther?", "لماذا يهتم الشباب خاصة بالبانثر؟", "Because of its great engine and beautiful shape.", "بسبب محركها الرائع وشكلها الجميل."),
        qa("True or False: Not everyone gazes at the Panther 3.0D; nobody cares about it.", "صح أم خطأ: لا أحد يهتم بسيارة البانثر.", "False. Everyone is talking about it and many gaze at its shape.", "خطأ. الجميع يتحدث عنها."),
        qa("True or False: The Panther 3.0D has seats for eight people.", "صح أم خطأ: البانثر فيها مقاعد لـ 8 أشخاص.", "True.", "صح."),
        qa("True or False: The Panther 3.0D is very expensive.", "صح أم خطأ: البانثر 3.0D غالية جداً.", "False. It is actually quite cheap.", "خطأ. هي رخيصة نسبياً."),
        qa("True or False: There are no airbags for passengers in the Panther.", "صح أم خطأ: لا توجد وسائد هوائية للركاب.", "False. There are airbags for the driver and passengers.", "خطأ. توجد للسائق والركاب."),
        qa("True or False: The Panther 3.0D has a four-year warranty.", "صح أم خطأ: للبانثر ضمان 4 سنوات.", "True.", "صح."),
        qa("True or False: The Panther 3.0D does 12 km to the litre.", "صح أم خطأ: تقطع البانثر 12 كم باللتر.", "True.", "صح."),
        qa("True or False: You have to plug the Panther into a wall socket every night.", "صح أم خطأ: يجب شحن البانثر بمقبس كل ليلة.", "False. It is self-charging.", "خطأ. هي ذاتية الشحن."),
        qa("Complete: The Panther 3.0D has ........ windows and a ........ .", "أكمل: للبانثر نوافذ ........ و ........ .", "electric / tinted windows; sunroof.", "نوافذ كهربائية/مظللة؛ فتحة سقف."),
        qa("Who is the Panther 3.0D suitable for?", "لمن تصلح سيارة البانثر 3.0D؟", "Both families (who need 8 seats and space) and young men (who love the engine).", "للعائلات والشباب على حد سواء."),
      ],
    },
    {
      id: "ps-i3-kareem",
      kind: "story",
      unitNumber: 1,
      lessonId: "i3-u1-l10",
      titleAr: "قصة الزبون المحظوظ رقم 50 — كريم (Lucky Customer 50)",
      titleEn: "Story Time: The Lucky Customer 50 (Kareem)",
      teacherCredit: "القصة الكاملة + 24 سؤالاً وجواباً حرفياً من ملازم الثالث متوسط",
      paragraphs: [
        p(
          "Kareem walked quickly past the department store and hurried towards the bookshop. As he got closer, he saw there was a long queue forming outside the door to the shop, and his heart sank. He had been saving up for months and wanted to be the first person to buy the new book by his favourite poet—now he would have to wait in line.",
          "مشى كريم مسرعاً متجاوزاً المتجر الكبير وأسرع نحو المكتبة. وعندما اقترب، رأى طابوراً طويلاً يتشكل خارج باب المكتبة، فشعر بخيبة أمل وانقبض قلبه. لقد كان يدخر نقوده لأشهر وأراد أن يكون أول شخص يشتري الكتاب الجديد لشاعره المفضل، والآن سيضطر للانتظار في الطابور."
        ),
        p(
          "Kareem was a hard-working, quiet, and imaginative boy. He spent all his free time reading or writing his own poems, and his parents, friends, and teachers all said he was very imaginative. It was Kareem's dream to be a famous poet himself one day. He had read all of Mudhafar Al-Nawab's poems at least twice and found them very interesting.",
          "كان كريم فتى مجتهداً وهادئاً وواسع الخيال. كان يقضي كل وقت فراغه في القراءة أو كتابة قصائده الخاصة، وكان والداه وأصدقاؤه ومعلموه جميعاً يقولون إنه واسع الخيال جداً. وكان حلم كريم أن يصبح شاعراً مشهوراً في المستقبل. وقد قرأ جميع قصائد مظفر النواب مرتين على الأقل ووجدها ممتعة للغاية."
        ),
        p(
          "As he stood patiently waiting in the queue, Kareem pulled out the advert for the new book, 'Islands of Salt', from his pocket. Suddenly, the bookshop door opened and the owner welcomed the queue of customers inside. When Kareem finally reached the door, the shop owner suddenly rang a bell and everyone started clapping and cheering!",
          "وبينما كان يقف منتظراً بصبر في الطابور، أخرج كريم إعلان الكتاب الجديد «جزر الملح» من جيبه. وفجأة فُتح باب المكتبة ورحّب صاحب المكتبة بطابور الزبائن في الداخل. وعندما وصل كريم أخيراً إلى الباب، قرع صاحب المتجر جرساً فجأة وبدأ الجميع بالتصفيق والهتاف!"
        ),
        p(
          "Kareem was very surprised and didn't know what was happening. After a while, the shop owner saw Kareem's confusion and explained: 'You are the 50th customer through the door today, young man. There is a big prize for customer number 50—you will get to meet Al-Nawab! Are you any good at writing poems?' 'Yes! I've got notebooks full of poems,' replied Kareem. He felt a surge of happiness as he understood what was happening; his patience was rewarded!",
          "تفاجأ كريم كثيراً ولم يعرف ما الذي يحدث. وبعد لحظة، لاحظ صاحب المتجر ارتباك كريم وشرح له: «أنت الزبون الخمسون الذي يدخل الباب اليوم أيها الشاب. هناك جائزة كبرى للزبون رقم 50 — ستتمكن من مقابلة النواب! هل تجيد كتابة الشعر؟» أجاب كريم: «نعم! لدي دفاتر مليئة بالقصائد.» فشعر بموجة عارمة من السعادة عندما أدرك ما يحدث؛ لقد كوفئ صبره!"
        ),
      ],
      bookletQAs: [
        qa("Where was Kareem hurrying towards?", "إلى أين كان كريم مسرعاً؟", "Towards Al-Mutannabi bookshop (the bookshop).", "نحو المكتبة."),
        qa("Why did Kareem's heart sink when he saw the long queue?", "لماذا شعر كريم بخيبة أمل عندما رأى الطابور الطويل؟", "Because he had been saving up for months and wanted to be the first to buy the new book.", "لأنه ادخر لأشهر وأراد أن يكون أول من يشتري الكتاب الجديد."),
        qa("Describe Kareem's character (three adjectives).", "صف شخصية كريم (ثلاث صفات).", "Hard-working, quiet, and imaginative.", "مجتهد، هادئ، وواسع الخيال."),
        qa("What did Kareem spend all his free time doing?", "فيمَ كان كريم يقضي كل وقت فراغه؟", "Reading or writing his own poems.", "في القراءة أو كتابة قصائده الخاصة."),
        qa("What was Kareem's dream?", "ما كان حلم كريم؟", "To be a famous poet himself one day.", "أن يصبح شاعراً مشهوراً في يوم من الأيام."),
        qa("Who was Kareem's favourite poet?", "من كان شاعر كريم المفضل؟", "Mudhafar Al-Nawab.", "الشاعر مظفر النواب."),
        qa("What is the name of the new book Kareem wanted to buy?", "ما اسم الكتاب الجديد الذي أراد كريم شراءه؟", "Islands of Salt.", "جزر الملح (Islands of Salt)."),
        qa("How many times had Kareem read Al-Nawab's poems?", "كم مرة قرأ كريم قصائد النواب؟", "At least twice.", "مرتين على الأقل."),
        qa("How did Kareem find Al-Nawab's poems?", "كيف وجد كريم قصائد النواب؟", "Very interesting.", "ممتعة جداً."),
        qa("Why had Kareem been saving up for months?", "لماذا كان كريم يدخر نقوده لأشهر؟", "To be the first one to buy the new book by his favourite poet.", "ليكون أول من يشتري الكتاب الجديد لشاعره المفضل."),
        qa("What did Kareem pull out from his pocket while waiting?", "ماذا أخرج كريم من جيبه أثناء الانتظار؟", "The advert for the new book 'Islands of Salt'.", "إعلان الكتاب الجديد."),
        qa("What happened when Kareem got to the door of the bookshop?", "ماذا حدث عندما وصل كريم إلى باب المكتبة؟", "The shop owner rang a bell and everyone started clapping and cheering.", "قرع صاحب المكتبة الجرس وصفق الجميع وهتفوا."),
        qa("Why did everyone clap and cheer for Kareem?", "لماذا صفق الجميع وهتفوا لكريم؟", "Because he was the 50th customer through the door that day.", "لأنه كان الزبون رقم 50 الذي يدخل المكتبة ذلك اليوم."),
        qa("What was Kareem's big prize as the 50th customer?", "ما كانت الجائزة الكبرى لكريم بصفته الزبون رقم 50؟", "Meeting Al-Nawab and getting a free signed copy of the book (plus Al-Nawab reading his poems).", "مقابلة النواب والحصول على نسخة موقعة."),
        qa("Was Kareem the first to buy the latest book?", "هل كان كريم أول من اشترى الكتاب؟", "No, he was the 50th customer.", "لا، كان الزبون الخمسين."),
        qa("What did Kareem say when asked if he was good at writing poems?", "ماذا أجاب كريم عندما سُئل إن كان يجيد كتابة القصائد؟", "He said: 'Yes! I've got notebooks full of poems.'", "قال: نعم! لدي دفاتر مليئة بالقصائد."),
        qa("How did Kareem feel when he understood the prize?", "كيف شعر كريم عندما فهم الجائزة؟", "He felt a surge of happiness.", "شعر بموجة عارمة من السعادة."),
        qa("What happened to Kareem's patience at the end?", "ماذا حدث لصبر كريم في النهاية؟", "His patience was rewarded.", "كوفئ صبره."),
        qa("True or False: Kareem was noisy and lazy.", "صح أم خطأ: كان كريم صاخباً وكسولاً.", "False. He was quiet, hard-working, and imaginative.", "خطأ. كان هادئاً ومجتهداً وواسع الخيال."),
        qa("True or False: Kareem had never read any of Al-Nawab's poems before.", "صح أم خطأ: لم يقرأ كريم أي قصيدة للنواب من قبل.", "False. He had read all of them at least twice.", "خطأ. قرأها جميعاً مرتين على الأقل."),
        qa("True or False: The bookshop owner rang a bell when Kareem entered.", "صح أم خطأ: قرع صاحب المكتبة جرساً عند دخول كريم.", "True.", "صح."),
        qa("True or False: Kareem had notebooks full of his own poems.", "صح أم خطأ: كانت لدى كريم دفاتر مليئة بقصائده.", "True.", "صح."),
        qa("What does 'saving up' mean in the story?", "ماذا تعني عبارة 'saving up' في القصة؟", "Putting money aside over time to buy something special.", "ادخار المال لشراء شيء محدد."),
        qa("What moral lesson does the story teach?", "ما الدرس الأخلاقي المستفاد من القصة؟", "Patience, hard work, and passion for reading are always rewarded.", "الصبر والاجتهاد وحب القراءة تُكافأ دائماً."),
      ],
    },
    {
      id: "ps-i3-lucy",
      kind: "passage",
      unitNumber: 2,
      lessonId: "i3-u2-l3",
      titleAr: "قطعة كوميديا التلفاز — لوسي وسمارة (TV Comedy: Lucy)",
      titleEn: "A TV Comedy — Lucy / Samara",
      teacherCredit: "النص الكامل + 22 سؤالاً وجواباً حرفياً من ملازم الثالث متوسط",
      paragraphs: [
        p(
          "Star Magazine talks to Lucy Fisher, the 16-year-old star of the hit new TV comedy 'The Badry Family'. Lucy plays Samara, the daughter in a traditional Iraqi-British family. She lives with her mother, father, and younger brother.",
          "تجري مجلة ستار حواراً مع لوسي فيشر، النجمة البالغة 16 عاماً في المسلسل التلفزيوني الكوميدي الناجح «عائلة البدري». وتؤدي لوسي دور سمارة، الابنة في عائلة تقليدية، وتعيش مع أمها وأبيها وأخيها الأصغر."
        ),
        p(
          "Lucy says her character's brother is very clumsy and is always having silly accidents. In the first episode, he accidentally put salt instead of sugar in his mother's tea and it tasted awful! In every episode, he trips over a lot and drops things.",
          "تقول لوسي إن شقيق شخصيتها أخرق جداً ويقع دائماً في حوادث سخيفة. ففي الحلقة الأولى، وضع الملح بدلاً من السكر في شاي أمه عن طريق الخطأ فكان طعمه فظيعاً! وفي كل حلقة يتعثر كثيراً ويُوقع الأشياء."
        ),
        p(
          "Lucy really enjoyed filming the latest episode because they went away as a family on a holiday. They stayed in a fancy hotel with a swimming pool, and her brother fell in the pool with all his clothes on! Later that day, he spilled his drink at lunch and then slipped in the puddle.",
          "استمتعت لوسي حقاً بتصوير أحدث حلقة لأنهم ذهبوا كعائلة في عطلة. أقاموا في فندق فاخر فيه حوض سباحة، فسقط أخوها في المسبح بكل ملابسه! وفي وقت لاحق من ذلك اليوم، سكب مشروبه على الغداء ثم انزلق في البركة التي صنعها."
        ),
        p(
          "Next week, they are filming an episode where her brother puts cleaning fluid on his hair instead of hair gel and his hair turns green! Lucy says the filming was great fun, and they even had a real cat on set, which knocked over a glass of juice in one funny scene.",
          "في الأسبوع القادم، يصورون حلقة يضع فيها أخوها سائل تنظيف على شعره بدلاً من جل الشعر فيتحول شعره إلى اللون الأخضر! وتقول لوسي إن التصوير كان ممتعاً جداً، وحتى إنه كانت لديهم قطة حقيقية في موقع التصوير، وأوقعت كأس عصير في أحد المشاهد المضحكة."
        ),
      ],
      bookletQAs: [
        qa("How old is Lucy Fisher?", "كم عمر لوسي فيشر؟", "She is 16 years old.", "عمرها 16 عاماً."),
        qa("What is the name of the TV comedy Lucy stars in?", "ما اسم المسلسل الكوميدي الذي تمثل فيه لوسي؟", "The Badry Family.", "عائلة البدري (The Badry Family)."),
        qa("Who is Samara?", "من هي سمارة؟", "The character Lucy plays (the daughter in the traditional family).", "الشخصية التي تؤديها لوسي (الابنة في العائلة)."),
        qa("Who does Samara live with in the comedy?", "مع من تعيش سمارة في المسلسل؟", "Her mother, father, and younger brother.", "مع أمها وأبيها وأخيها الأصغر."),
        qa("What is Samara's brother like?", "كيف تبدو شخصية أخو سمارة؟", "He is very clumsy and always has silly accidents.", "هو أخرق جداً ويقع دائماً في حوادث سخيفة."),
        qa("What did Samara's brother put in his mother's tea in episode 1?", "ماذا وضع أخو سمارة في شاي أمه في الحلقة الأولى؟", "He put salt instead of sugar.", "وضع الملح بدلاً من السكر."),
        qa("How did the tea taste?", "كيف كان طعم الشاي؟", "It tasted awful!", "كان طعمه فظيعاً."),
        qa("Why did Lucy really enjoy filming the latest episode?", "لماذا استمتعت لوسي بتصوير أحدث حلقة؟", "Because they went away as a family on a holiday to a fancy hotel.", "لأنهم ذهبوا كعائلة في عطلة إلى فندق فاخر."),
        qa("Where did they stay during the holiday episode?", "أين أقاموا خلال حلقة العطلة؟", "In a fancy hotel with a swimming pool.", "في فندق فاخر فيه حوض سباحة."),
        qa("What happened to Samara's brother at the hotel pool?", "ماذا حدث لأخو سمارة في مسبح الفندق؟", "He fell in the pool with all his clothes on.", "سقط في المسبح بكل ملابسه."),
        qa("What happened to Samara's brother later at lunch?", "ماذا حدث له لاحقاً عند الغداء؟", "He spilled his drink at lunch and then slipped in the puddle.", "سكب مشروبه ثم انزلق في البركة."),
        qa("What will Samara's brother put on his hair in next week's episode?", "ماذا سيضع أخو سمارة على شعره في حلقة الأسبوع القادم؟", "Cleaning fluid instead of hair gel.", "سائل تنظيف بدلاً من جل الشعر."),
        qa("What happens to his hair as a result?", "ماذا يحدث لشعره نتيجة ذلك؟", "His hair turns green!", "يتحول شعره إلى اللون الأخضر."),
        qa("True or False: Lucy's real brother is clumsy and falls in pools.", "صح أم خطأ: أخو لوسي الحقيقي هو الأخرق.", "False. It is Samara's brother (her character's brother in the show).", "خطأ. بل أخو شخصية سمارة في المسلسل."),
        qa("True or False: Samara is the name of the girl Lucy plays.", "صح أم خطأ: سمارة هي اسم الفتاة التي تؤدي دورها لوسي.", "True.", "صح."),
        qa("True or False: Samara's brother is older than her.", "صح أم خطأ: أخو سمارة أكبر منها سناً.", "False. He is her younger brother.", "خطأ. هو أخوها الأصغر."),
        qa("True or False: Samara's mother liked the tea.", "صح أم خطأ: أعجب الأم طعم الشاي.", "False. It tasted awful because it had salt.", "خطأ. كان طعمه فظيعاً بسبب الملح."),
        qa("True or False: Lucy's character fell in the pool.", "صح أم خطأ: شخصية لوسي هي من سقطت في المسبح.", "False. Her brother fell in the pool.", "خطأ. أخوها هو الذي سقط."),
        qa("True or False: Samara's brother got very wet at the hotel.", "صح أم خطأ: تبلل أخو سمارة كثيراً في الفندق.", "True.", "صح."),
        qa("True or False: They had a real cat during filming.", "صح أم خطأ: كانت معهم قطة حقيقية أثناء التصوير.", "True.", "صح."),
        qa("Complete: In every episode, Samara's brother ........ a lot and drops things.", "أكمل: في كل حلقة ........ أخو سمارة كثيراً ويُسقط الأشياء.", "trips over.", "يتعثر (trips over)."),
        qa("What did Star Magazine do with Lucy?", "ماذا فعلت مجلة ستار مع لوسي؟", "They interviewed her about her role as Samara.", "أجرت معها مقابلة حول دورها كسمارة."),
      ],
    },
    {
      id: "ps-i3-falcon",
      kind: "passage",
      unitNumber: 3,
      lessonId: "i3-u3-l3",
      titleAr: "قطعة أسرع المخلوقات الحية — الصقر (The Fastest Living Things)",
      titleEn: "The Fastest Living Things — The Falcon",
      teacherCredit: "النص الكامل + 22 سؤالاً وجواباً حرفياً من ملازم الثالث متوسط",
      paragraphs: [
        p(
          "Have you ever watched a falcon diving down from the sky? They are the fastest things in the natural world. They fly high up and then dive down to kill a bird or small animal. Some falcons can dive at 240 kilometres per hour!",
          "هل شاهدت يوماً صقراً ينقض من السماء؟ إنها أسرع المخلوقات في العالم الطبيعي. تحلق عالياً ثم تنقض لأسفل لاصطياد طير أو حيوان صغير. وبعض الصقور تستطيع الانقضاض بسرعة 240 كيلومتراً في الساعة!"
        ),
        p(
          "More than a thousand years ago, the people from the deserts of Arabia, the Bedouin, used to watch falcons catching birds and animals for food. The Bedouin lived mostly on dates, milk, and bread because it was difficult to catch animals and birds. Then they learned how to catch falcons. Soon, the Bedouin were eating meat their falcons caught for them.",
          "قبل أكثر من ألف عام، اعتاد سكان صحاري الجزيرة العربية — البدو — مراقبة الصقور وهي تصطاد الطيور والحيوانات للطعام. كان البدو يعيشون في الغالب على التمر والحليب والخبز لصعوبة صيد الحيوانات والطيور. ثم تعلموا كيفية صيد الصقور، وسرعان ما صاروا يأكلون اللحم الذي تصطاده صقورهم لهم."
        ),
        p(
          "Their favourite bird was the large, long-legged houbara. They cooked it over a fire and it tasted delicious. The Bedouin used to hunt on camels. They rode fast as they followed their flying falcons.",
          "كان طائرهم المفضل هو طائر الحبارى الكبير طويل الساقين. كانوا يطهونه على النار وكان طعمه لذيذاً. واعتاد البدو الصيد على ظهور الإبل، فكانوا يركضون مسرعين وهم يلاحقون صقورهم المحلقة."
        ),
        p(
          "Today, falconry is a sport, not a necessity, and many falconers arrive in the deserts and valleys of Muthanna, Samarra, and Dhi Qar in air-conditioned 4WDs. One disadvantage of this sport is that too many rare birds might be killed. If nothing was done about this, there would soon be no birds left. However, the government has set up protected areas for birds. People cannot hunt there, so wildlife numbers have gone up and the environment is richer.",
          "اليوم أصبحت الصقارة رياضة وليست ضرورة، ويصل كثير من الصقارين إلى صحاري ووديان المثنى وسامراء وذي قار في سيارات دفع رباعي مكيفة. وأحد مساوئ هذه الرياضة احتمال قتل الكثير من الطيور النادرة؛ ولو لم يُفعل شيء حيال ذلك لنقرضت الطيور قريباً. غير أن الحكومة أنشأت مناطق محمية للطيور لا يمكن الصيد فيها، فارتفعت أعداد الحياة البرية وأصبحت البيئة أغنى."
        ),
      ],
      bookletQAs: [
        qa("What are the fastest things in the natural world?", "ما أسرع المخلوقات في العالم الطبيعي؟", "Falcons.", "الصقور."),
        qa("How fast can some falcons dive?", "كم تبلغ سرعة انقضاض بعض الصقور؟", "At 240 kilometres per hour (kph).", "240 كيلومتراً في الساعة."),
        qa("Who are the Bedouin?", "من هم البدو؟", "The people from the deserts of Arabia.", "سكان صحاري الجزيرة العربية."),
        qa("Why did the Bedouin live mostly on dates, milk, and bread before falconry?", "لماذا عاش البدو في الغالب على التمر والحليب والخبز قبل الصقارة؟", "Because it was difficult to catch animals and birds.", "لأنه كان من الصعب اصطياد الحيوانات والطيور."),
        qa("What was the Bedouin's favourite bird to hunt with falcons?", "ما الطائر المفضل للبدو في الصيد بالصقور؟", "The large, long-legged houbara.", "طائر الحبارى الكبير طويل الساقين."),
        qa("How did the Bedouin use to hunt before modern cars?", "كيف اعتاد البدو الصيد قديماً؟", "They used to hunt on camels.", "اعتادوا الصيد على ظهور الإبل."),
        qa("Where do many Iraqi falconers hunt nowadays?", "أين يصطاد كثير من الصقارين العراقيين اليوم؟", "In the deserts and valleys of Muthanna, Samarra, and Dhi Qar.", "في صحاري ووديان المثنى وسامراء وذي قار."),
        qa("How do modern falconers travel to the desert?", "كيف يسافر الصقارون المعاصرون إلى الصحراء؟", "In air-conditioned 4WDs (four-wheel drive cars).", "بسيارات الدفع الرباعي المكيفة."),
        qa("Is falconry a necessity today or a sport?", "هل الصقارة ضرورة اليوم أم رياضة؟", "Today, falconry is a sport, not a necessity.", "هي رياضة وليست ضرورة."),
        qa("What is the disadvantage of modern falconry?", "ما مساوئ الصقارة الحديثة؟", "Too many rare birds might be killed.", "احتمال قتل الكثير من الطيور النادرة."),
        qa("What would happen if nothing was done about over-hunting?", "ماذا سيحدث لو لم يُفعل شيء تجاه الصيد الجائر؟", "There would soon be no birds left.", "لن يتبقى أي طيور قريباً."),
        qa("What did the government do to protect birds?", "ماذا فعلت الحكومة لحماية الطيور؟", "The government set up protected areas for birds where people cannot hunt.", "أنشأت مناطق محمية للطيور يُمنع الصيد فيها."),
        qa("What is the result of the government's protected areas?", "ما نتيجة إنشاء المحميات الطبيعية؟", "Wildlife numbers have gone up and the environment is richer.", "ارتفعت أعداد الحياة البرية وأصبحت البيئة أغنى."),
        qa("How did the Bedouin cook the houbara?", "كيف كان البدو يطهون طائر الحبارى؟", "Over a fire.", "على النار."),
        qa("True or False: Falcons can move faster than any other living thing.", "صح أم خطأ: تتحرك الصقور أسرع من أي كائن حي آخر.", "True.", "صح."),
        qa("True or False: Before falconry, the Bedouin used to eat a lot of meat.", "صح أم خطأ: قبل الصقارة أكل البدو الكثير من اللحم.", "False. They ate mostly dates, milk, and bread.", "خطأ. عاشوا غالباً على التمر والحليب والخبز."),
        qa("True or False: The Bedouin enjoyed the food that falcons caught for them.", "صح أم خطأ: استمتع البدو بالطعام الذي تصطاده الصقور.", "True.", "صح."),
        qa("True or False: Falconry used to be just a sport in the past.", "صح أم خطأ: كانت الصقارة مجرد رياضة في الماضي.", "False. It was a necessity for food in the past, and is a sport today.", "خطأ. كانت ضرورة للطعام قديماً وهي رياضة اليوم."),
        qa("True or False: There would soon be no rare birds because of falconry if nothing was done.", "صح أم خطأ: قد تنقرض الطيور النادرة بسبب الصيد لولا الإجراءات.", "True.", "صح."),
        qa("True or False: People are allowed to hunt inside protected areas.", "صح أم خطأ: يُسمح بالصيد داخل المناطق المحمية.", "False. People cannot hunt there.", "خطأ. يُمنع الصيد فيها."),
        qa("Complete: The houbara is a large, ........ bird.", "أكمل: الحبارى طائر كبير ........ .", "long-legged.", "طويل الساقين."),
        qa("Why did the Bedouin ride fast on camels?", "لماذا كان البدو يركبون الإبل بسرعة؟", "To follow their flying falcons.", "لملاحقة صقورهم المحلقة."),
      ],
    },
    {
      id: "ps-i3-deer",
      kind: "story",
      unitNumber: 3,
      lessonId: "i3-u3-l5",
      titleAr: "قصة الغزالة الحامل (Things happen in nature for a reason)",
      titleEn: "Story Time: Things happen in nature for a reason",
      teacherCredit: "القصة الكاملة + 22 سؤالاً وجواباً حرفياً من ملازم الثالث متوسط",
      paragraphs: [
        p(
          "In a forest, a deer is about to give birth. She finds a remote grass field near a strong-flowing river. This seems a safe place. Suddenly, labour pains begin. At the same moment, dark clouds gather above and lightning starts a forest fire.",
          "في غابة، توشك غزالة على الولادة، فتجد حقلاً عشبياً نائياً قرب نهر قوي الجريان، ويبدو مكاناً آمناً. وفجأة تبدأ آلام المخاض. وفي اللحظة نفسها، تتجمع سحب داكنة في السماء ويُشعل البرق حريقاً في الغابة."
        ),
        p(
          "She looks to her left and notices a hunter with his bow pointing at her. To her right, she spots a hungry lion approaching her! What can the pregnant deer do? She is in labour! What will happen? Will the deer survive? Will she give birth to her fawn? Will the fawn survive, or will everything be burnt by the forest fire?",
          "تنظر إلى يسارها فتلاحظ صياداً يصوّب قوسه نحوها. وإلى يمينها، تلمح أسداً جائعاً يقترب منها! ماذا عساها تفعل؟ إنها في حالة مخاض! ترى ماذا سيحدث؟ هل ستنجو الغزالة؟ هل ستلد خشفها؟ هل سينجو الصغير أم سيحترق كل شيء بحريق الغابة؟"
        ),
        p(
          "She is trapped by the fire on one side, the fast-flowing river on another side, and surrounded by natural predators! She does nothing. She focuses on giving birth to a new life. Nature is balanced and always watched over by God.",
          "إنها محاصرة بالنار من جهة، وبالنهر السريع من جهة أخرى، ومحاطة بالمفترسات! لكنها لا تفعل شيئاً؛ بل تركز على ولادة حياة جديدة. فالطبيعة متوازنة ويرعاها الله دائماً."
        ),
        p(
          "Then, lightning suddenly strikes and blinds the hunter! He releases the arrow, which dashes past the deer and strikes the hungry lion! It starts to rain heavily. The forest fire is slowly doused by the rain. The deer gives birth to a healthy fawn. A new life begins! In our lives too, there are moments of choice when we are confronted on all sides with negative thoughts and difficulties—just focus on what you must do and leave the rest to God.",
          "وفجأة، يضرب البرق فيعمي الصياد! فيُطلق السهم الذي يمر بجانب الغزالة ويصيب الأسد الجائع! وتبدأ السماء بالمطر الغزير، فيُطفأ حريق الغابة تدريجياً. وتلد الغزالة خشفاً سليماً معافى وتبدأ حياة جديدة! وفي حياتنا أيضاً تمر لحظات تحاصرك فيها المصاعب من كل جانب؛ فقط ركز على واجبك واترك الباقي لله."
        ),
      ],
      bookletQAs: [
        qa("Where did the pregnant deer go to give birth?", "أين ذهبت الغزالة الحامل لتلد؟", "She found a remote grass field near a strong-flowing river.", "إلى حقل عشبي ناءٍ قرب نهر قوي الجريان."),
        qa("What happened at the same moment her labour pains began?", "ماذا حدث في اللحظة نفسها التي بدأت فيها آلام المخاض؟", "Dark clouds gathered above and lightning started a forest fire.", "تجمعت سحب داكنة وأشعل البرق حريقاً في الغابة."),
        qa("What dangers surrounded the deer from all sides?", "ما الأخطار التي أحاطت بالغزالة من كل الجهات؟", "A hunter with a bow to her left, a hungry lion to her right, a forest fire behind her, and a fast-flowing river.", "صياد يساراً، وأسد جائع يميناً، وحريق الغابة، والنهر السريع."),
        qa("What did the deer notice when she looked to her left?", "ماذا لاحظت الغزالة عندما نظرت إلى يسارها؟", "A hunter with his bow pointing at her.", "صياداً يصوب قوسه نحوها."),
        qa("What did the deer spot to her right?", "ماذا رأت إلى يمينها؟", "A hungry lion approaching her.", "أسداً جائعاً يقترب منها."),
        qa("What was the deer trapped by?", "بماذا كانت الغزالة محاصرة؟", "By the fire, the fast-flowing river, the hunter, and the lion.", "بالنار والنهر والصياد والأسد."),
        qa("What did the deer decide to do despite all the dangers?", "ماذا قررت الغزالة أن تفعل رغم كل الأخطار؟", "She did nothing to run; she focused on giving birth to a new life.", "ركزت على ولادة حياة جديدة دون ذعر."),
        qa("What happened to the hunter?", "ماذا حدث للصياد؟", "Lightning suddenly struck and blinded the hunter.", "ضرب البرق فأعمى بصره مؤقتاً."),
        qa("What happened to the arrow that the hunter released?", "ماذا حدث للسهم الذي أطلقه الصياد؟", "It dashed past the deer and struck the hungry lion.", "مر بجانب الغزالة وأصاب الأسد الجائع."),
        qa("How was the forest fire put out (doused)?", "كيف أُطفئ حريق الغابة؟", "It started to rain heavily and the rain slowly doused the fire.", "هطر المطر بغزارة فأطفأ الحريق تدريجياً."),
        qa("What did the deer give birth to at the end?", "ماذا ولدت الغزالة في النهاية؟", "A healthy fawn.", "خشفاً (غزالاً صغيراً) سليماً."),
        qa("What is the priority of the deer when surrounded by dangers?", "ما كانت أولوية الغزالة حين أحاطت بها الأخطار؟", "Giving birth to her fawn.", "ولادة صغيرها."),
        qa("What does 'doused' mean in the story?", "ماذا تعني كلمة 'doused' في القصة؟", "Put out / extinguished (by water/rain).", "أُطفئ بالماء."),
        qa("What does 'fawn' mean?", "ما معنى كلمة 'fawn'؟", "A young baby deer.", "صغير الغزال (الخشف)."),
        qa("What is the moral lesson of this story?", "ما الدرس الأخلاقي المستفاد من القصة؟", "Do what you need to do, stay calm, and leave the rest to God because things happen for a reason.", "ركز على ما يجب عليك فعله واترك الباقي لله لأن كل شيء يحدث لحكمة."),
        qa("True or False: The deer was attacked and eaten by the lion.", "صح أم خطأ: هاجم الأسد الغزالة وأكلها.", "False. The hunter's arrow struck the lion.", "خطأ. سهم الصياد أصاب الأسد."),
        qa("True or False: Lightning helped save the deer from the hunter and the fire.", "صح أم خطأ: ساعد البرق والمطر في نجاة الغزالة.", "True.", "صح."),
        qa("True or False: The hunter aimed at the lion on purpose.", "صح أم خطأ: صوّب الصياد نحو الأسد عمداً.", "False. He aimed at the deer, but lightning blinded him.", "خطأ. صوّب نحو الغزالة لكن البرق أعماه فأصاب الأسد."),
        qa("True or False: The deer gave birth safely to a healthy fawn.", "صح أم خطأ: ولدت الغزالة خشفاً سليماً بأمان.", "True.", "صح."),
        qa("True or False: The deer ran across the fast-flowing river.", "صح أم خطأ: عبرت الغزالة النهر السريع ركضاً.", "False. She stayed and focused on giving birth.", "خطأ. بقيت وركزت على الولادة."),
        qa("Complete: The deer was surrounded by natural ........ .", "أكمل: كانت الغزالة محاطة بـ ........ .", "predators.", "حيوانات مفترسة."),
        qa("Complete: Nature is balanced and always watched over by ........ .", "أكمل: الطبيعة متوازنة ويرعاها ........ دائماً.", "God.", "الله."),
      ],
    },
    {
      id: "ps-i3-ibn-haitham",
      kind: "passage",
      unitNumber: 6,
      lessonId: "i3-u6-l2",
      titleAr: "قطعة ابن الهيثم (Ibn Al-Haitham — A Famous Career)",
      titleEn: "Ibn Al-Haitham — Father of Optics",
      teacherCredit: "النص الكامل + 22 سؤالاً وجواباً حرفياً من ملازم الثالث متوسط",
      paragraphs: [
        p(
          "Abu Ali al-Hasan ibn al-Hasan ibn al-Haitham, known to the West as Alhazen, was born in 965 in Basra, Iraq. He received his education in Basra, Baghdad, and later travelled to Egypt and Spain. In medieval Europe, Ibn al-Haitham was called 'The Physicist' and is also sometimes called 'al-Basri' after his birthplace, Basra in Iraq.",
          "وُلد أبو علي الحسن بن الحسن بن الهيثم، المعروف في الغرب باسم «الحسن»، عام 965 في البصرة بالعراق. تلقى تعليمه في البصرة وبغداد، وسافر لاحقاً إلى مصر وإسبانيا. وفي أوروبا في العصور الوسطى لُقّب بـ «الفيزيائي»، وأحياناً يُدعى «البصري» نسبةً لمسقط رأسه البصرة."
        ),
        p(
          "We do not know much about his early career, but the Caliph in Egypt needed him to regulate the flooding of the River Nile. He proposed a hydraulic system, but the task was impractical at that time. During his stay in Spain, he contributed to the fields of mathematics, physics, medicine, scientific methods, and especially optics.",
          "لا نعرف الكثير عن بداياته، لكن الخليفة في مصر احتاجه لتنظيم فيضان نهر النيل؛ فاقترح نظاماً هيدروليكياً غير أن المشروع لم يكن عملياً في ذلك الوقت. وخلال إقامته في إسبانيا، أسهم في الرياضيات والفيزياء والطب والمناهج العلمية، وخاصة علم البصريات."
        ),
        p(
          "Ibn al-Haitham was known as 'the father of optics' for his great contributions to the field of optics. He was one of the most eminent physicists who ever lived. All the medieval and Western scientists on optics based their work on Ibn al-Haitham's theories of light and vision.",
          "عُرف ابن الهيثم بـ «أبي البصريات» لإسهاماته العظيمة في علم البصريات، وكان من أبرز الفيزيائيين على مر التاريخ. فقد اعتمد جميع علماء البصريات في العصور الوسطى والغرب في أعمالهم على نظريات ابن الهيثم في الضوء والرؤية."
        ),
        p(
          "His most famous work is 'Kitab al-Manazir' (Book of Optics), which is in seven volumes. This great work was translated into Latin and many other languages. He made many experiments on the movement of light, colours, optical illusions, and reflections. He also discovered the laws of refraction and gave a scientific explanation of the parts of the eye and the process of vision. This successful and famous mathematician, astronomer, optician, and scientist died in 1040, possibly in Cairo.",
          "أشهر مؤلفاته «كتاب المناظر» المكون من سبعة مجلدات، وقد تُرجم إلى اللاتينية ولغات أخرى عديدة. وأجرى تجارب كثيرة على حركة الضوء والألوان والخداع البصري والانعكاسات، كما اكتشف قوانين الانكسار وقدم تفسيراً علمياً لأجزاء العين وعملية الإبصار. وتوفي هذا العالم والرياضي والفلكي الشهير عام 1040، وربما في القاهرة."
        ),
      ],
      bookletQAs: [
        qa("When and where was Ibn al-Haitham born?", "متى وأين وُلد ابن الهيثم؟", "In 965 in Basra, Iraq.", "عام 965 في البصرة، العراق."),
        qa("What was he known as in the West?", "بماذا عُرف في الغرب؟", "Alhazen.", "الحسن (Alhazen)."),
        qa("Where did Ibn al-Haitham receive his education?", "أين تلقى ابن الهيثم تعليمه؟", "In Basra and Baghdad (and later travelled to Egypt and Spain).", "في البصرة وبغداد، وسافر لاحقاً لمصر وإسبانيا."),
        qa("What was he called in medieval Europe?", "بماذا لُقّب في أوروبا بالقرون الوسطى؟", "'The Physicist' and sometimes 'al-Basri' after his birthplace.", "«الفيزيائي» وأحياناً «البصري»."),
        qa("Why did the Caliph in Egypt need Ibn al-Haitham?", "لماذا احتاج الخليفة في مصر ابن الهيثم؟", "To regulate the flooding of the River Nile.", "لتنظيم فيضان نهر النيل."),
        qa("What did he propose for the Nile, and why didn't it work then?", "ماذا اقترح للنيل ولماذا لم يُنفذ آنذاك؟", "He proposed a hydraulic system, but the task was impractical at that time.", "اقترح نظاماً هيدروليكياً لكنه لم يكن عملياً في ذلك الزمن."),
        qa("Which scientific fields did he contribute to?", "ما الحقول العلمية التي أسهم فيها؟", "Mathematics, physics, medicine, scientific methods, and especially optics.", "الرياضيات والفيزياء والطب والمناهج العلمية وخاصة البصريات."),
        qa("Why is he known as 'the father of optics'?", "لماذا عُرف بأبي البصريات؟", "For his great contributions to the field of optics.", "لإسهاماته العظيمة في علم البصريات."),
        qa("What is Ibn al-Haitham's most famous book?", "ما أشهر كتب ابن الهيثم؟", "Kitab al-Manazir (Book of Optics).", "كتاب المناظر."),
        qa("How many volumes are in Kitab al-Manazir?", "كم مجلداً في كتاب المناظر؟", "Seven volumes.", "سبعة مجلدات."),
        qa("Into which language was Kitab al-Manazir famously translated?", "إلى أي لغة تُرجم كتاب المناظر؟", "Into Latin and many other languages.", "إلى اللاتينية ولغات أخرى كثيرة."),
        qa("What did Ibn al-Haitham make experiments on?", "على ماذا أجرى تجاربه؟", "On the movement of light, colours, optical illusions, and reflections.", "على حركة الضوء والألوان والخداع البصري والانعكاسات."),
        qa("What did he discover and explain scientifically?", "ماذا اكتشف وفسّر علمياً؟", "He discovered the laws of refraction and explained the parts of the eye and the process of vision.", "اكتشف قوانين الانكسار وفسر أجزاء العين وعملية الإبصار."),
        qa("When and where did Ibn al-Haitham die?", "متى وأين توفي ابن الهيثم؟", "In 1040, possibly in Cairo.", "عام 1040، وربما في القاهرة."),
        qa("What honoured Ibn al-Haitham in 2015?", "ما التكريم الذي ناله ابن الهيثم عام 2015؟", "UNESCO celebrated his achievements in optics, mathematics, and astronomy.", "احتفت اليونسكو بإنجازاته في البصريات والرياضيات والفلك."),
        qa("True or False: Ibn al-Haitham was born in Cairo.", "صح أم خطأ: وُلد ابن الهيثم في القاهرة.", "False. He was born in Basra, Iraq.", "خطأ. وُلد في البصرة بالعراق."),
        qa("True or False: Kitab al-Manazir consists of seven volumes.", "صح أم خطأ: يتكون كتاب المناظر من 7 مجلدات.", "True.", "صح."),
        qa("True or False: His hydraulic system on the Nile was built immediately.", "صح أم خطأ: بُني نظامه الهيدروليكي على النيل فوراً.", "False. It was impractical at that time.", "خطأ. لم يكن عملياً آنذاك."),
        qa("True or False: Western scientists based their optics work on Ibn al-Haitham's theories.", "صح أم خطأ: بنى علماء الغرب أعمالهم على نظريات ابن الهيثم.", "True.", "صح."),
        qa("True or False: Ibn al-Haitham died in 1040.", "صح أم خطأ: توفي ابن الهيثم عام 1040.", "True.", "صح."),
        qa("Complete: Ibn al-Haitham is sometimes called 'al-Basri' after ........ .", "أكمل: لُقّب بالبصري نسبةً إلى ........ .", "his birthplace, Basra in Iraq.", "مسقط رأسه البصرة في العراق."),
        qa("Who produced a short educational film about Ibn al-Haitham?", "من أنتج فيلماً تعليمياً قصيراً عن ابن الهيثم؟", "Famous science centres (like 1001 Inventions / Ibn Al-Haitham centres).", "المراكز العلمية العالمية."),
      ],
    },
    {
      id: "ps-i3-coffee",
      kind: "story",
      unitNumber: 7,
      lessonId: "i3-u7-l3",
      titleAr: "قصة فناجين القهوة (Story Time: Life is like a cup of coffee)",
      titleEn: "Story Time: Life is like a cup of coffee",
      teacherCredit: "القصة الكاملة + 22 سؤالاً وجواباً حرفياً من ملازم الثالث متوسط",
      paragraphs: [
        p(
          "A group of alumni from different Iraqi provinces, highly established in their careers, agreed to visit their old university professor. He is an Indian who lives in Hyderabad. They heard that he was very sick. The alumni—two from Al-Muthanna, two from Diyala, one from Tikrit, and one from Dhi Qar—decided to take the plane from Baghdad to Hyderabad.",
          "اتفق مجموعة من الخريجين من مختلف المحافظات العراقية، وقد أصبحوا ناجحين جداً في مهنهم، على زيارة أستاذهم الجامعي القديم، وهو هندي يعيش في حيدر آباد، بعد أن سمعوا أنه مريض جداً. وقرر الخريجون — اثنان من المثنى، واثنان من ديالى، وواحد من تكريت، وواحد من ذي قار — السفر بالطائرة من بغداد إلى حيدر آباد."
        ),
        p(
          "When the plane landed in Hyderabad, they took a train to the city centre and from there went to the house of their professor by rickshaw. He was very excited to see them. Conversation started and soon turned into complaints about stress in work and life.",
          "عندما هبطت الطائرة في حيدر آباد، استقلوا القطار إلى مركز المدينة ومن هناك ذهبوا إلى بيت أستاذهم بعربة الريكشا. كان متحمساً جداً لرؤيتهم. وبدأ الحديث وسرعان ما تحول إلى شكاوى من ضغوط العمل والحياة."
        ),
        p(
          "Offering his guests coffee, the professor went to the kitchen and returned with a large pot of coffee and an assortment of cups: porcelain, plastic, glass, crystal—some plain looking, some expensive, some exquisite—telling them to help themselves to the coffee. When all the students had a cup of coffee in hand, the professor said: 'If you noticed, all the nice-looking, expensive cups were taken up, leaving behind the plain and cheap ones.'",
          "وبينما قدم لضيوفه القهوة، ذهب الأستاذ إلى المطبخ وعاد بإبريق كبير من القهوة وتشكيلة من الأكواب: خزفية وبلاستيكية وزجاجية وكريستالية — بعضها بسيط وبعضها غالٍ وبعضها فاخر — طالباً منهم أن يصبوا لأنفسهم. وعندما أمسك جميع الطلبة بكوب قهوة، قال الأستاذ: «إذا لاحظتم، فقد أُخذت جميع الأكواب الجميلة والغالية، وتُركت الأكواب البسيطة والرخيصة.»"
        ),
        p(
          "'What you really wanted was coffee, not the cup, yet you consciously went for the best cups. Life is the coffee; the jobs, money, and position in society are the cups. They are just tools to hold life, and the type of cup does not define or change the quality of life we live. The happiest people don't have the best of everything; they just make the best of everything.' The alumni fully understood the lesson and returned to Iraq as wiser men.",
          "«ما كنتم تريدونه حقاً هو القهوة وليس الكوب، ومع ذلك ذهبتم بوعي نحو أفضل الأكواب. الحياة هي القهوة؛ والوظائف والمال والمكانة الاجتماعية هي الأكواب؛ فهي مجرد أدوات لحمل الحياة، ونوع الكوب لا يحدد ولا يغير جودة الحياة التي نعيشها. فأسعد الناس لا يملكون أفضل كل شيء، بل يستثمرون أفضل ما لديهم.» فهم الخريجون الدرس تماماً وعادوا إلى العراق رجالاً أكثر حكمة."
        ),
      ],
      bookletQAs: [
        qa("Who agreed to visit the old university professor?", "من اتفق على زيارة الأستاذ الجامعي القديم؟", "A group of alumni from different Iraqi provinces, highly established in their careers.", "مجموعة من الخريجين الناجحين من مختلف المحافظات العراقية."),
        qa("Who was the professor and where did he live?", "من كان الأستاذ وأين كان يعيش؟", "An Indian professor living in Hyderabad.", "أستاذ هندي يعيش في حيدر آباد."),
        qa("Which Iraqi provinces were the alumni from?", "من أي محافظات عراقية كان الخريجون؟", "Two from Al-Muthanna, two from Diyala, one from Tikrit, and one from Dhi Qar.", "اثنان من المثنى، واثنان من ديالى، وواحد من تكريت، وواحد من ذي قار."),
        qa("Why did the alumni decide to visit their professor?", "لماذا قرر الخريجون زيارة أستاذهم؟", "Because they heard he was very sick.", "لأنهم سمعوا أنه مريض جداً."),
        qa("How did the alumni reach Hyderabad and the professor's house?", "كيف وصل الخريجون إلى حيدر آباد وبيت الأستاذ؟", "By plane from Baghdad to Hyderabad, then by train to the city centre, and by rickshaw to his house.", "بالطائرة من بغداد لحيدر آباد، ثم بالقطار، ثم بالريكشا إلى بيته."),
        qa("How did the professor feel when he saw them?", "كيف شعر الأستاذ عند رؤيتهم؟", "He was very excited to see them.", "كان متحمساً جداً لرؤيتهم."),
        qa("What did the conversation soon turn into?", "إلى ماذا تحول الحديث سريعاً؟", "Into complaints about stress in work and life.", "إلى شكاوى حول ضغوط العمل والحياة."),
        qa("What did the professor bring from the kitchen?", "ماذا أحضر الأستاذ من المطبخ؟", "A large pot of coffee and an assortment of cups.", "إبريق قهوة كبير وتشكيلة متنوعة من الأكواب."),
        qa("What types of cups were in the assortment?", "ما أنواع الأكواب التي أحضرها؟", "Porcelain, plastic, glass, crystal—some plain, some expensive, some exquisite.", "خزفية وبلاستيكية وزجاجية وكريستالية (بسيطة وغالية وفاخرة)."),
        qa("Which cups did the alumni choose?", "أي أكواب اختارها الخريجون؟", "All the nice-looking, expensive cups.", "جميع الأكواب الجميلة والغالية."),
        qa("Which cups were left behind?", "أي أكواب تُركت؟", "The plain and cheap ones.", "الأكواب البسيطة والرخيصة."),
        qa("Why did the professor bring different cups for the coffee?", "لماذا أحضر الأستاذ أكواباً مختلفة للقهوة؟", "To teach them a lesson about life and happiness.", "ليعلمهم درساً عن الحياة والسعادة."),
        qa("What does the 'coffee' represent in the professor's lesson?", "ماذا تمثل «القهوة» في درس الأستاذ؟", "Life itself.", "الحياة نفسها."),
        qa("What do the 'cups' represent in the lesson?", "ماذا تمثل «الأكواب» في الدرس؟", "Jobs, money, and position in society (just tools to hold life).", "الوظائف والمال والمكانة الاجتماعية (مجرد أدوات لحمل الحياة)."),
        qa("Do the cups change the quality of the coffee?", "هل تغير الأكواب جودة القهوة؟", "No, the type of cup does not define or change the quality of life/coffee.", "لا، نوع الكوب لا يغير جودة الحياة."),
        qa("Who are the happiest people according to the professor?", "من هم أسعد الناس بحسب كلام الأستاذ؟", "Those who don't necessarily have the best of everything, but make the best of everything.", "الذين يستثمرون أفضل ما لديهم لا من يملكون أفضل كل شيء."),
        qa("How did the alumni return to Iraq?", "كيف عاد الخريجون إلى العراق؟", "As wiser men who fully understood the lesson.", "كرجال أكثر حكمة فهموا الدرس تماماً."),
        qa("What does 'alumni' mean?", "ما معنى كلمة 'alumni'؟", "Former university graduates / students.", "خريجون سابقون."),
        qa("True or False: The professor was unhappy to see his former students.", "صح أم خطأ: لم يكن الأستاذ سعيداً برؤية طلبته.", "False. He was very excited to see them.", "خطأ. كان متحمساً وسعيداً جداً."),
        qa("True or False: All the cups on the tray were made of crystal.", "صح أم خطأ: جميع الأكواب كانت من الكريستال.", "False. Some were porcelain, plastic, glass, and crystal.", "خطأ. كانت متنوعة بين الخزف والبلاستيك والزجاج والكريستال."),
        qa("True or False: The alumni left the cheap cups behind.", "صح أم خطأ: ترك الخريجون الأكواب الرخيصة.", "True.", "صح."),
        qa("Complete: The happiest people make the ........ of everything.", "أكمل: أسعد الناس يصنعون ........ من كل شيء.", "best.", "أفضل (best)."),
      ],
    },
  ],

  activityUnits: [
    {
      id: "ab-i3-u1",
      unitNumber: 1,
      titleAr: "حل نشاط الوحدة الأولى (Unit 1 Activity Book Solutions)",
      titleEn: "Unit 1: Describing Places, Time, Adjectives & Polite Descriptions (AB pp. 4–19)",
      exercises: [
        {
          id: "ab-i3-u1-ex1",
          lessonRef: "Lesson 1 & 2 — Places & Telling the Time",
          pageRef: "AB pp. 4–7",
          titleEn: "There is/are & Digital Time",
          titleAr: "وصف الأماكن وإخبار الوقت",
          items: [
            exItem("There (is / are) an information desk.", "is", "مكتب معلومات مفرد -> is."),
            exItem("There aren't (some / any) cars in the mall.", "any", "في النفي نستخدم any."),
            exItem("15:10 — Tell the time:", "It's three ten.", "15 - 12 = 3."),
            exItem("18:00 — Tell the time:", "It's six o'clock.", "18 - 12 = 6 تماماً."),
            exItem("13:45 — Tell the time:", "It's one forty-five (or quarter to two).", "13 - 12 = 1."),
          ],
        },
        {
          id: "ab-i3-u1-ex2",
          lessonRef: "Lesson 4 & 6 — Compound Nouns & Order of Adjectives",
          pageRef: "AB pp. 10–14",
          titleEn: "Compound Nouns, Really/Quite & Adjective Order",
          titleAr: "الأسماء المركبة وترتيب الصفات",
          items: [
            exItem("sweet + shop / car + park / disc + brakes / litter + bin", "sweet shop / car park / disc brakes / litter bin", "متجر حلوى / موقف سيارات / مكابح قرصية / سلة مهملات."),
            exItem("The Panther is (really / quite) fast. You have to be careful!", "really", "تحذير وتقوية -> really."),
            exItem("It is (quite / really) a cheap bike.", "quite", "جاءت a بعد القوس -> quite."),
            exItem("She has (black / curly / beautiful) hair.", "beautiful curly black", "رأي -> شكل -> لون."),
          ],
        },
        {
          id: "ab-i3-u1-ex3",
          lessonRef: "Lesson 7 — Polite Descriptions",
          pageRef: "AB pp. 15–16",
          titleEn: "Make Sentences More Polite",
          titleAr: "جعل الوصف أكثر أدباً",
          items: [
            exItem("He is fat. -> He's ........ fat.", "a bit", "تكرار الصفة السلبية يأخذ a bit."),
            exItem("He can't play football. -> He isn't very good ........ .", "at playing football", "not very good at + verb-ing."),
            exItem("He is lazy. -> He isn't very ........ .", "hard-working", "isn't very + عكس الصفة."),
            exItem("She is unfriendly. -> She isn't very ........ .", "friendly", "عكس unfriendly هو friendly."),
          ],
        },
      ],
    },
    {
      id: "ab-i3-u2",
      unitNumber: 2,
      titleAr: "حل نشاط الوحدة الثانية (Unit 2 Activity Book Solutions)",
      titleEn: "Unit 2: Preferences, Invitations & Past Simple (AB pp. 20–34)",
      exercises: [
        {
          id: "ab-i3-u2-ex1",
          lessonRef: "Lesson 1–5 — Preferences, Suggestions & Invitations",
          pageRef: "AB pp. 20–27",
          titleEn: "Express Preferences & Invitations",
          titleAr: "تمارين التفضيل والاقتراح والدعوة",
          items: [
            exItem("I'd rather (go / to go / going) to the beach.", "go", "بعد I'd rather مصدر مجرد بدون to."),
            exItem("I'd love (visit / to visit) the museum.", "to visit", "بعد I'd love يأتي to + مصدر."),
            exItem("How about (go / going) to the mall?", "going", "بعد How about يأتي verb-ing."),
            exItem("Would you like (come / to come) to my party?", "to come", "الدعوة تأخذ to + مصدر."),
          ],
        },
      ],
    },
    {
      id: "ab-i3-u3",
      unitNumber: 3,
      titleAr: "حل نشاط الوحدة الثالثة (Unit 3 Activity Book Solutions)",
      titleEn: "Unit 3: Comparatives, Conditionals & Pronouns (AB pp. 35–50)",
      exercises: [
        {
          id: "ab-i3-u3-ex1",
          lessonRef: "Lesson 1–7 — As...as, Conditionals, So/Neither & Pronouns",
          pageRef: "AB pp. 35–48",
          titleEn: "Complete Comparisons & Conditionals",
          titleAr: "المقارنة، الشرطيات، والموافقة",
          items: [
            exItem("A bear is bigger than a wolf. -> A wolf is not as ........ as a bear.", "big", "بين as...as تبقى الصفة مجردة."),
            exItem("If there were no spiders, there (will / would) be more mosquitoes.", "would", "were ماضي (حالة ثانية) -> would."),
            exItem("I like spiders. -> So (do / am) I.", "do", "فعل رئيسي like مضارع -> So do I."),
            exItem("I am not afraid of snakes. -> Neither (do / am) I.", "am", "فعل كينونة منفي -> Neither am I."),
            exItem("Crops such as rice, barley and wheat (grow / are grown) by Marsh Arabs.", "are grown", "مبني للمجهول مضارع للجمع."),
          ],
        },
      ],
    },
    {
      id: "ab-i3-u4",
      unitNumber: 4,
      titleAr: "حل نشاط الوحدة الرابعة (Unit 4 Activity Book Solutions)",
      titleEn: "Unit 4: Marshes & Mid-Year Revision (AB pp. 51–58)",
      exercises: [
        {
          id: "ab-i3-u4-ex1",
          lessonRef: "Revision — Past, Passive & Opposites",
          pageRef: "AB pp. 51–56",
          titleEn: "Review Exercises",
          titleAr: "تمارين المراجعة الشاملة",
          items: [
            exItem("Traditional boats used in the Marshes:", "mashoof and tarrada", "المشحوف والطرادة."),
            exItem("What is the past form of 'fly' / 'catch' / 'buy'?", "flew / caught / bought", "تصاريف الأفعال الشاذة."),
            exItem("Opposite of: safe / awful / happy / cheap", "dangerous / fantastic / sad / expensive", "المعاكسات الوزارية."),
          ],
        },
      ],
    },
    {
      id: "ab-i3-u5",
      unitNumber: 5,
      titleAr: "حل نشاط الوحدة الخامسة (Unit 5 Activity Book Solutions)",
      titleEn: "Unit 5: Media, Past Continuous & Future (AB pp. 59–73)",
      exercises: [
        {
          id: "ab-i3-u5-ex1",
          lessonRef: "Lesson 1–6 — Tenses & Media Vocabulary",
          pageRef: "AB pp. 59–70",
          titleEn: "Past Continuous & Will vs Going to",
          titleAr: "الماضي المستمر والمستقبل",
          items: [
            exItem("The match (will start / starts) at 7:00. (Fixed schedule)", "starts / will start", "للمستقبل: will + مصدر للمتوقع، going to للخطة."),
            exItem("I (was watching / watched) TV when my friend arrived.", "was watching", "حدث مستمر قطعه وصول الصديق."),
            exItem("Sports, Home News, Arts, Cartoons are sections of a ........ .", "newspaper", "أقسام الجريدة."),
          ],
        },
      ],
    },
    {
      id: "ab-i3-u6",
      unitNumber: 6,
      titleAr: "حل نشاط الوحدة السادسة (Unit 6 Activity Book Solutions)",
      titleEn: "Unit 6: Jobs, Relative Pronouns, Articles & Directions (AB pp. 74–88)",
      exercises: [
        {
          id: "ab-i3-u6-ex1",
          lessonRef: "Lesson 1–6 — Defining Jobs & Directions",
          pageRef: "AB pp. 74–85",
          titleEn: "Definitions, A/An/The & Directions",
          titleAr: "التعاريف وأدوات التعريف والاتجاهات",
          items: [
            exItem("A mechanic is someone who ........ .", "works in a garage and repairs cars", "تعريف الميكانيكي."),
            exItem("A vet is someone who ........ .", "takes care of sick animals", "تعريف الطبيب البيطري."),
            exItem("Can you tell me how to get to ........ library?", "the", "مكان محدد يأخذ the."),
            exItem("The person (who / which) helped me was very kind.", "who", "للعاقل نستخدم who."),
          ],
        },
      ],
    },
    {
      id: "ab-i3-u7",
      unitNumber: 7,
      titleAr: "حل نشاط الوحدة السابعة (Unit 7 Activity Book Solutions)",
      titleEn: "Unit 7: Adverbs Order, Nationalities & Apologies (AB pp. 89–104)",
      exercises: [
        {
          id: "ab-i3-u7-ex1",
          lessonRef: "Lesson 1–6 — Manner-Place-Time & Nationalities",
          pageRef: "AB pp. 89–100",
          titleEn: "Adverb Order (M-P-T) & Country/Nationality",
          titleAr: "ترتيب الظروف (حال-مكان-زمان) والجنسيات",
          items: [
            exItem("Order: (well / at the concert / sang / last night / Sami)", "Sami sang well at the concert last night.", "الترتيب: حال (well) -> مكان -> زمان."),
            exItem("Iraq -> Iraqi | Japan -> Japanese | France -> French | Lebanon -> Lebanese", "Iraqi / Japanese / French / Lebanese", "أهم الجنسيات الوزارية."),
            exItem("Apologise to your teacher for being late:", "I'm sorry for being late.", "الاعتذار المهذب."),
          ],
        },
      ],
    },
    {
      id: "ab-i3-u8",
      unitNumber: 8,
      titleAr: "حل نشاط الوحدة الثامنة (Unit 8 Activity Book Solutions)",
      titleEn: "Unit 8: Final Comprehensive Review (AB pp. 105–116)",
      exercises: [
        {
          id: "ab-i3-u8-ex1",
          lessonRef: "Final Revision — Punctuation & Spelling",
          pageRef: "AB pp. 105–116",
          titleEn: "Ministerial Punctuation & Spelling Practice",
          titleAr: "التنقيط والإملاء الوزاري",
          items: [
            exItem("Punctuate: ali cant travel to basra next friday", "Ali can't travel to Basra next Friday.", "تكبير Ali, Basra, Friday ووضع الفاصلة العليا في can't والنقطة."),
            exItem("Punctuate: did you visit erbil last summer", "Did you visit Erbil last summer?", "تكبير Did و Erbil ووضع علامة الاستفهام."),
          ],
        },
      ],
    },
  ],
};

export const inter3Resources = {
  ...inter3Base,
  essays: [...inter3Base.essays, ...inter3Extra.essays],
  passagesAndStories: [...inter3Base.passagesAndStories, ...inter3Extra.passagesAndStories],
  activityUnits: inter3Base.activityUnits.map((au) => {
    const extraEx = inter3Extra.activityExtraByUnit[au.unitNumber];
    return extraEx ? { ...au, exercises: [...au.exercises, extraEx] } : au;
  }),
};
