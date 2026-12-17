const p = (en, ar) => ({ en, ar });
const qa = (qEn, qAr, aEn, aAr, noteAr = "") =>
  noteAr ? { qEn, qAr, aEn, aAr, noteAr } : { qEn, qAr, aEn, aAr };
const exItem = (promptEn, answerEn, ar) => ({ promptEn, answerEn, ar });

export const primary4Extra = {
  essays: [
    {
      id: "essay-p4-u2",
      unitNumber: 2,
      lessonId: "p4-u2-l1",
      titleAr: "إنشاء الوحدة 2: مدينتي بغداد ويومي الدراسي (Baghdad & My School Day)",
      titleEn: "Write about your city and school day",
      teacherCredit: "نموذج الرابع الابتدائي — الوحدة الثانية",
      paragraphs: [
        p(
          "I live in Baghdad. It is the capital city of Iraq and it is very big and beautiful. The River Tigris flows through the middle of Baghdad.",
          "أعيش في بغداد. إنها عاصمة العراق وهي كبيرة وجميلة جداً. ويمر نهر دجلة عبر وسط بغداد."
        ),
        p(
          "I wake up at seven o'clock every school day. I go to school at eight o'clock. On Sunday, I have Arabic, English, and Maths. My favourite subject is English!",
          "أستيقظ في الساعة السابعة كل يوم دراسي. وأذهب إلى المدرسة في الساعة الثامنة. وفي يوم الأحد لدي عربي وإنجليزي ورياضيات. مادتي المفضلة هي الإنجليزية!"
        ),
      ],
      tipsAr: ["اذكر اسم مدينتك ونهرها ووقت استيقاظك وموادك المفضلة."],
    },
    {
      id: "essay-p4-u7",
      unitNumber: 7,
      lessonId: "p4-u7-l1",
      titleAr: "إنشاء الوحدة 7: الطعام الصحي والروتين المفيد (Healthy Habits)",
      titleEn: "Write about healthy food and daily habits",
      teacherCredit: "نموذج الرابع الابتدائي — الوحدة السابعة",
      paragraphs: [
        p(
          "To stay healthy and strong, I eat good food every day. For breakfast, I eat bread, cheese, and eggs, and I drink milk or fresh juice.",
          "لأبقى صحياً وقوياً، آكل طعاماً جيداً كل يوم. في الفطور آكل الخبز والجبن والبيض، وأشرب الحليب أو العصير الطازج."
        ),
        p(
          "I also eat lots of fruit and vegetables like apples, bananas, tomatoes, and cucumbers. I brush my teeth twice a day and play football in the park.",
          "كما آكل الكثير من الفواكه والخضراوات مثل التفاح والموز والطماطم والخيار. وأنظف أسناني مرتين في اليوم وألعب كرة القدم في المنتزه."
        ),
      ],
      tipsAr: ["استخدم أسماء الأطعمة الصحية وأفعال النظافة والرياضة."],
    },
  ],
  passagesAndStories: [
    {
      id: "ps-p4-countries",
      kind: "passage",
      unitNumber: 2,
      lessonId: "p4-u2-l1",
      titleAr: "قطعة عادل وسام: البلدان والعواصم واليوم الدراسي (Around the World & Time)",
      titleEn: "Adel & Sam: Countries, Capitals & School Time",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للرابع الابتدائي",
      paragraphs: [
        p(
          "Adel is from Iraq and lives in Baghdad, the capital city. Sam is from England and lives in London. Baghdad is hot and sunny in summer, while London has lots of rain and big red buses.",
          "عادل من العراق ويعيش في بغداد العاصمة. وسام من إنجلترا ويعيش في لندن. بغداد حارة ومشمسة في الصيف، بينما تتميز لندن بكثرة المطر والحافلات الحمراء الكبيرة."
        ),
        p(
          "Adel's school week starts on Sunday and ends on Thursday. He gets up at 6:30, eats breakfast at 7:00, and goes to school at 7:45. Sam's school week starts on Monday and finishes on Friday, with Saturday and Sunday as the weekend.",
          "يبدأ الأسبوع الدراسي لعادل يوم الأحد وينتهي يوم الخميس. يستيقظ في 6:30 ويتناول الفطور في 7:00 ويذهب إلى المدرسة في 7:45. أما سام فيبدأ أسبوعه يوم الاثنين وينتهي الجمعة، وتكون عطلة نهاية الأسبوع لديه السبت والأحد."
        ),
      ],
      bookletQAs: [
        qa("Where is Adel from?", "من أين عادل؟", "He is from Iraq.", "من العراق."),
        qa("What is the capital of Iraq?", "ما عاصمة العراق؟", "Baghdad.", "بغداد."),
        qa("Where is Sam from?", "من أين سام؟", "He is from England.", "من إنجلترا."),
        qa("What is the capital of England?", "ما عاصمة إنجلترا؟", "London.", "لندن."),
        qa("What is the weather like in Baghdad in summer?", "كيف يكون طقس بغداد في الصيف؟", "It is hot and sunny.", "حار ومشمس."),
        qa("What is London famous for in transport?", "بماذا تشتهر لندن في المواصلات؟", "Big red buses.", "الحافلات الحمراء الكبيرة."),
        qa("What days does Adel go to school?", "ما أيام دوام عادل المدرسي؟", "Sunday, Monday, Tuesday, Wednesday, and Thursday.", "من الأحد إلى الخميس."),
        qa("What is the weekend in Iraq?", "ما عطلة نهاية الأسبوع في العراق؟", "Friday and Saturday.", "الجمعة والسبت."),
        qa("What is the weekend in England?", "ما عطلة نهاية الأسبوع في إنجلترا؟", "Saturday and Sunday.", "السبت والأحد."),
        qa("What time does Adel get up?", "متى يستيقظ عادل؟", "At six thirty (6:30).", "الساعة 6:30."),
        qa("What time does Adel eat breakfast?", "متى يتناول الفطور؟", "At seven o'clock (7:00).", "الساعة 7:00."),
        qa("What time does Adel go to school?", "متى يذهب عادل للمدرسة؟", "At seven forty-five (7:45).", "الساعة 7:45."),
        qa("How many days are there in a week?", "كم يوماً في الأسبوع؟", "Seven days.", "سبعة أيام."),
        qa("Which day comes after Monday?", "أي يوم يأتي بعد الاثنين؟", "Tuesday.", "الثلاثاء."),
        qa("True or False: London is in Iraq.", "صح أم خطأ: لندن في العراق.", "False. London is in England.", "خطأ. لندن في إنجلترا."),
        qa("True or False: Sam's school starts on Monday.", "صح أم خطأ: مدرسة سام تبدأ يوم الاثنين.", "True.", "صح."),
        qa("True or False: Baghdad is cold and rainy in summer.", "صح أم خطأ: بغداد باردة وممطرة في الصيف.", "False. It is hot and sunny.", "خطأ. حارة ومشمسة."),
        qa("Complete: The river in Baghdad is the ........ .", "أكمل: النهر في بغداد هو ........ .", "Tigris.", "دجلة."),
        qa("Complete: There are 60 minutes in one ........ .", "أكمل: يوجد 60 دقيقة في ........ واحدة.", "hour.", "ساعة."),
        qa("Complete: Sunday, Monday, Tuesday, ........ .", "أكمل تسلسل الأيام: ........ .", "Wednesday.", "الأربعاء."),
      ],
    },
    {
      id: "ps-p4-mountains",
      kind: "passage",
      unitNumber: 5,
      lessonId: "p4-u5-l1",
      titleAr: "قطعة المعالم الطبيعية في العراق والعالم (Mountains, Rivers & Waterfalls)",
      titleEn: "Geography of Iraq: Mountains, Marshes, Rivers & Deserts",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للرابع الابتدائي",
      paragraphs: [
        p(
          "Iraq has wonderful natural places to visit. In the north, there are high mountains covered with snow in winter, and cool green waterfalls like Bekhal and Gali Ali Beg where families go for picnics.",
          "يمتلك العراق أماكن طبيعية رائعة للزيارة. ففي الشمال توجد جبال شاهقة مغطاة بالثلوج شتاءً، وشلالات باردة خضراء مثل بيخال وكلي علي بك حيث تذهب العائلات للنزهة."
        ),
        p(
          "In the south, there are the famous Iraqi Marshes with blue water and green reeds, and the Tigris and Euphrates rivers meet at Shatt al-Arab. In the west, there is a wide, dry desert. Mountains are higher than hills, and rivers are longer than streams!",
          "وفي الجنوب توجد الأهوار العراقية الشهيرة بمياهها الزرقاء وقصبها الأخضر، ويلتقي نهرا دجلة والفرات في شط العرب. وفي الغرب توجد صحراء واسعة جافة. والجبال أعلى من التلال، والأنهار أطول من الجداول!"
        ),
      ],
      bookletQAs: [
        qa("Where are the high mountains in Iraq?", "أين تقع الجبال الشاهقة في العراق؟", "In the north of Iraq.", "في شمال العراق."),
        qa("Name two famous waterfalls in Iraq.", "اذكر شلالين مشهورين في العراق.", "Bekhal and Gali Ali Beg.", "بيخال وكلي علي بك."),
        qa("What covers the mountains in winter?", "ماذا يغطي الجبال في الشتاء؟", "Snow.", "الثلوج."),
        qa("Where are the Iraqi Marshes?", "أين تقع الأهوار العراقية؟", "In the south of Iraq.", "في جنوب العراق."),
        qa("Where do the Tigris and Euphrates rivers meet?", "أين يلتقي دجلة والفرات؟", "At Shatt al-Arab.", "في شط العرب."),
        qa("Where is the desert in Iraq?", "أين تقع الصحراء في العراق؟", "In the west.", "في الغرب."),
        qa("Which is higher: a mountain or a hill?", "أيهما أعلى: الجبل أم التل؟", "A mountain is higher than a hill.", "الجبل أعلى من التل."),
        qa("Which is longer: a river or a stream?", "أيهما أطول: النهر أم الجدول؟", "A river is longer than a stream.", "النهر أطول من الجدول."),
        qa("What plants grow in the Marshes?", "ما النبات الذي ينمو في الأهوار؟", "Green reeds.", "القصب الأخضر."),
        qa("What do families do near the waterfalls?", "ماذا تفعل العائلات قرب الشلالات؟", "They go for picnics and take photos.", "يذهبون للنزهة ويلتقطون الصور."),
        qa("True or False: The desert is wet and cold.", "صح أم خطأ: الصحراء رطبة وباردة.", "False. The desert is wide and dry.", "خطأ. واسعة وجافة."),
        qa("True or False: Hills are higher than mountains.", "صح أم خطأ: التلال أعلى من الجبال.", "False. Mountains are higher than hills.", "خطأ. الجبال أعلى."),
        qa("True or False: Bekhal is a famous waterfall in Iraq.", "صح أم خطأ: بيخال شلال مشهور في العراق.", "True.", "صح."),
        qa("True or False: The Tigris and Euphrates are rivers.", "صح أم خطأ: دجلة والفرات نهران.", "True.", "صح."),
        qa("Complete: Opposite of high × ........ .", "أكمل: عكس مرتفع × ........ .", "low.", "منخفض."),
        qa("Complete: Opposite of dry × ........ .", "أكمل: عكس جاف × ........ .", "wet.", "رطب."),
        qa("Complete: Comparative of 'big' is ........ .", "أكمل: صيغة المقارنة لـ big هي ........ .", "bigger.", "أكبر."),
        qa("Complete: Superlative of 'high' is the ........ .", "أكمل: التفضيل لـ high هي ........ .", "highest.", "الأعلى."),
        qa("What is the longest river in Iraq?", "ما أطول نهر يمر بالعراق؟", "The Euphrates (and the Tigris).", "الفرات (ودجلة)."),
        qa("Why should we keep natural places clean?", "لماذا يجب أن نحافظ على نظافة الأماكن الطبيعية؟", "To protect animals, water, and beauty for everyone.", "لحماية الحيوانات والمياه والجمال للجميع."),
      ],
    },
    {
      id: "ps-p4-yesterday",
      kind: "passage",
      unitNumber: 6,
      lessonId: "p4-u6-l1",
      titleAr: "قطعة بيغ بن ورحلة القطار أمس (Yesterday & Big Ben)",
      titleEn: "Yesterday's Train Trip & Famous Clocks",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للرابع الابتدائي",
      paragraphs: [
        p(
          "Yesterday, Tariq and his family took a fast train to visit a famous museum and clock tower. They bought tickets at the station at 9 o'clock and looked out of the train window at green fields and sheep.",
          "أمس، ركب طارق وعائلته قطاراً سريعاً لزيارة متحف وبرج ساعة مشهور. اشتروا التذاكر في المحطة الساعة التاسعة ونظروا من نافذة القطار إلى الحقول الخضراء والأغنام."
        ),
        p(
          "They learned about Big Ben, the huge bell inside the clock tower in London, and saw the old Baghdad Clock at Al-Qishla. On the way home, it rained lightly, so they wore their coats and drank hot tea. They got home tired but very happy.",
          "تعلّموا عن ساعة بيغ بن، وهو الجرس الضخم داخل برج الساعة في لندن، ورأوا ساعة القشلة القديمة في بغداد. وفي طريق العودة أمطرت السماء قليلاً فارتدوا معاطفهم وشربوا شاياً ساخناً، وعادوا للبيت متعبين لكن سعداء جداً."
        ),
      ],
      bookletQAs: [
        qa("When did Tariq and his family go on the trip?", "متى ذهب طارق وعائلته بالرحلة؟", "Yesterday.", "أمس."),
        qa("How did they travel?", "كيف سافروا؟", "By fast train.", "بالقطار السريع."),
        qa("Where did they buy tickets?", "أين اشتروا التذاكر؟", "At the station.", "في المحطة."),
        qa("What time did they buy the tickets?", "في أي ساعة اشتروا التذاكر؟", "At 9 o'clock.", "الساعة التاسعة."),
        qa("What did they see from the train window?", "ماذا رأوا من نافذة القطار؟", "Green fields and sheep.", "حقولاً خضراء وأغناماً."),
        qa("What is Big Ben?", "ما هي بيغ بن؟", "The huge bell inside the famous clock tower in London.", "الجرس الضخم داخل برج الساعة في لندن."),
        qa("What famous clock is in Baghdad?", "ما الساعة المشهورة في بغداد؟", "The Al-Qishla Clock.", "ساعة القشلة."),
        qa("What was the weather like on their way home?", "كيف كان الطقس في طريق العودة؟", "It rained lightly.", "أمطرت قليلاً."),
        qa("What did they wear in the rain?", "ماذا ارتدوا في المطر؟", "Their coats.", "معاطفهم."),
        qa("What did they drink?", "ماذا شربوا؟", "Hot tea.", "شاياً ساخناً."),
        qa("True or False: They travelled by bus yesterday.", "صح أم خطأ: سافروا بالحافلة أمس.", "False. By train.", "خطأ. بالقطار."),
        qa("True or False: Big Ben is in Baghdad.", "صح أم خطأ: ساعة بيغ بن في بغداد.", "False. It is in London.", "خطأ. في لندن."),
        qa("True or False: Al-Qishla Clock is in Baghdad.", "صح أم خطأ: ساعة القشلة في بغداد.", "True.", "صح."),
        qa("True or False: They were sad at the end of the day.", "صح أم خطأ: كانوا حزينين بنهاية اليوم.", "False. They were tired but happy.", "خطأ. سعداء جداً."),
        qa("Complete: Past of 'take' is ........ .", "أكمل: ماضي take هو ........ .", "took.", "took."),
        qa("Complete: Past of 'buy' is ........ .", "أكمل: ماضي buy هو ........ .", "bought.", "bought."),
        qa("Complete: Past of 'see' is ........ .", "أكمل: ماضي see هو ........ .", "saw.", "saw."),
        qa("Complete: Past of 'wear' is ........ .", "أكمل: ماضي wear هو ........ .", "wore.", "wore."),
        qa("Complete: Past of 'drink' is ........ .", "أكمل: ماضي drink هو ........ .", "drank.", "drank."),
        qa("How do we make a past question with 'did'?", "كيف نصنع سؤالاً بالماضي مع did؟", "Did + subject + base verb (Did you go?).", "Did + الفاعل + فعل مجرد."),
      ],
    },
    {
      id: "ps-p4-challenge",
      kind: "story",
      unitNumber: 7,
      lessonId: "p4-u7-l1",
      titleAr: "قصة التحدي المدرسي والنزهة الصحية (The School Challenge)",
      titleEn: "Story: The School Challenge & Healthy Picnic",
      teacherCredit: "القصة الكاملة + 20 سؤالاً وجواباً للرابع الابتدائي",
      paragraphs: [
        p(
          "In Unit 7, the Green School and the Red School have an exciting School Challenge! Each team answers questions in Maths, Science, English, and Geography. Nadia answers the geography question about Mount Everest, and Yousif solves the maths question quickly!",
          "في الوحدة السابعة، تدخل المدرسة الخضراء والمدرسة الحمراء في تحدٍّ مدرسي مشوق! يجيب كل فريق عن أسئلة في الرياضيات والعلوم والإنجليزية والجغرافيا. تجيب نادية عن سؤال الجغرافيا حول قمة إيفرست، ويحل يوسف مسألة الرياضيات بسرعة!"
        ),
        p(
          "After the challenge, both teams share a healthy picnic with chicken sandwiches, fresh salad, oranges, apples, and water—no fizzy drinks! The headteacher smiles and says every student is a winner when they learn and eat healthy food.",
          "بعد التحدي، يتشارك الفريقان نزهة صحية تضم شطائر الدجاج والسلطة الطازجة والبرتقال والتفاح والماء — دون مشروبات غازية! ويبتسم المدير ويقول إن كل طالب فائز عندما يتعلم ويأكل طعاماً صحياً."
        ),
      ],
      bookletQAs: [
        qa("Which two teams took part in the School Challenge?", "أي فريقين شاركا في التحدي المدرسي؟", "The Green School and the Red School.", "المدرسة الخضراء والمدرسة الحمراء."),
        qa("What four subjects were in the quiz?", "ما المواد الأربع في المسابقة؟", "Maths, Science, English, and Geography.", "الرياضيات والعلوم والإنجليزية والجغرافيا."),
        qa("Who answered the geography question?", "من أجاب عن سؤال الجغرافيا؟", "Nadia.", "نادية."),
        qa("What did Yousif solve?", "ماذا حل يوسف؟", "The maths question.", "مسألة الرياضيات."),
        qa("What did both teams do after the challenge?", "ماذا فعل الفريقان بعد التحدي؟", "They shared a healthy picnic.", "تشاركا نزهة صحية."),
        qa("Name four healthy foods at their picnic.", "اذكر أربعة أطعمة صحية بالنزهة.", "Chicken sandwiches, salad, oranges, and apples.", "شطائر دجاج، سلطة، برتقال، وتفاح."),
        qa("What did they drink at the picnic?", "ماذا شربوا في النزهة؟", "Water (no fizzy drinks).", "الماء فقط دون مشروبات غازية."),
        qa("Why are fizzy drinks unhealthy?", "لماذا المشروبات الغازية غير صحية؟", "Because they have too much sugar.", "لأنها تحتوي سكراً كثيراً."),
        qa("What did the headteacher say at the end?", "ماذا قال المدير في النهاية؟", "Every student is a winner when they learn and eat healthy food.", "كل طالب فائز عندما يتعلم ويأكل صحياً."),
        qa("What is the highest mountain in the world?", "ما أعلى جبل في العالم؟", "Mount Everest.", "جبل إيفرست."),
        qa("True or False: Only the Green School had lunch.", "صح أم خطأ: المدرسة الخضراء وحدها تناولت الغداء.", "False. Both teams shared the picnic.", "خطأ. تشاركا النزهة معاً."),
        qa("True or False: They drank cola at the picnic.", "صح أم خطأ: شربوا الكولا في النزهة.", "False. They drank water.", "خطأ. شربوا الماء."),
        qa("True or False: Nadia answered the maths question.", "صح أم خطأ: أجابت نادية عن سؤال الرياضيات.", "False. She answered geography; Yousif answered maths.", "خطأ. أجابت الجغرافيا ويوسف الرياضيات."),
        qa("True or False: Apples and oranges are fruit.", "صح أم خطأ: التفاح والبرتقال من الفواكه.", "True.", "صح."),
        qa("Complete: Yousif solved the maths question ........ .", "أكمل: حل يوسف مسألة الرياضيات ........ .", "quickly.", "بسرعة."),
        qa("Complete: We must drink plenty of ........ every day.", "أكمل: يجب شرب الكثير من ........ يومياً.", "water.", "الماء."),
        qa("How should you answer a friend politely?", "كيف ترد بأدب في المسابقات؟", "Well done! / Good luck!", "أحسنت! / بالتوفيق!"),
        qa("What is 25 + 15 in English words?", "ما ناتج 25 + 15 بالإنجليزية؟", "Forty.", "أربعون."),
        qa("Which food gives us vitamins: carrots or sweets?", "أي طعام يمنحنا الفيتامينات: الجزر أم الحلويات؟", "Carrots.", "الجزر."),
        qa("What is the moral of the School Challenge?", "ما الحكمة من قصة التحدي؟", "Fair play, teamwork, learning, and healthy habits.", "اللعب النظيف والعمل الجماعي والتعلم والعادات الصحية."),
      ],
    },
    {
      id: "ps-p4-bear",
      kind: "story",
      unitNumber: 8,
      lessonId: "p4-u8-l1",
      titleAr: "قصة الدب الكسول وأصدقاء الغابة (The Lazy Bear)",
      titleEn: "Story Time: The Lazy Bear",
      teacherCredit: "قصة المراجعة النهائية + 20 سؤالاً وجواباً للرابع الابتدائي",
      paragraphs: [
        p(
          "Bruno is a big brown bear who lives in a forest. In spring and summer, all the other animals work hard: the squirrels collect nuts, the bees make honey, and the ants carry grain for winter. But Bruno only sleeps under a shady tree and refuses to help.",
          "برونو دب بني كبير يعيش في الغابة. وفي الربيع والصيف، تعمل جميع الحيوانات الأخرى بجد: فالسناجب تجمع الجوز، والنحل يصنع العسل، والنمل يحمل الحبوب للشتاء. أما برونو فينام فقط تحت شجرة ظليلة ويرفض المساعدة."
        ),
        p(
          "When cold winter arrives with heavy snow, Bruno wakes up hungry with an empty cave. His kind friends share a little food with him, and Bruno realizes his mistake. Next spring, Bruno is the first animal to wake up early, plant trees, and help everyone!",
          "وعندما يحل الشتاء البارد بالثلوج الكثيفة، يستيقظ برونو جائعاً وكهفه فارغ. فيتقاسم معه أصدقاؤه الطيبون القليل من الطعام، ويدرك برونو خطأه. وفي الربيع التالي، يكون برونو أول من يستيقظ مبكراً ويزرع الأشجار ويساعد الجميع!"
        ),
      ],
      bookletQAs: [
        qa("Who is Bruno?", "من هو برونو؟", "A big brown bear who lives in a forest.", "دب بني كبير يعيش في الغابة."),
        qa("What do the squirrels collect?", "ماذا تجمع السناجب؟", "Nuts.", "الجوز/المكسرات."),
        qa("What do the bees make?", "ماذا يصنع النحل؟", "Honey.", "العسل."),
        qa("What do the ants carry?", "ماذا يحمل النمل؟", "Grain for winter.", "الحبوب للشتاء."),
        qa("What did Bruno do in spring and summer?", "ماذا فعل برونو في الربيع والصيف؟", "He only slept under a shady tree and did no work.", "نام فقط تحت شجرة ولم يعمل."),
        qa("What happened when winter arrived?", "ماذا حدث عندما جاء الشتاء؟", "Snow fell and Bruno woke up hungry with an empty cave.", "تساقط الثلج واستيقظ برونو جائعاً بلا طعام."),
        qa("Who helped Bruno in winter?", "من ساعد برونو في الشتاء؟", "His kind forest friends.", "أصدقاؤه الطيبون في الغابة."),
        qa("How did Bruno change next spring?", "كيف تغيّر برونو في الربيع التالي؟", "He woke up early, planted trees, and helped everyone.", "استيقظ مبكراً وزرع الأشجار وساعد الجميع."),
        qa("What colour is Bruno?", "ما لون برونو؟", "Brown.", "بني."),
        qa("Why do animals store food before winter?", "لماذا تخزن الحيوانات الطعام قبل الشتاء؟", "Because winter is cold and food is hard to find.", "لأن الشتاء بارد والطعام نادر."),
        qa("True or False: Bruno was very hardworking at the start.", "صح أم خطأ: كان برونو مجتهداً في البداية.", "False. He was lazy.", "خطأ. كان كسولاً."),
        qa("True or False: Bees make honey.", "صح أم خطأ: النحل يصنع العسل.", "True.", "صح."),
        qa("True or False: Bruno's friends refused to give him food.", "صح أم خطأ: رفض أصدقاء برونو إطعامه.", "False. They shared food with him.", "خطأ. تشاركوا معه الطعام."),
        qa("True or False: In the end, Bruno learned to help others.", "صح أم خطأ: في النهاية تعلم برونو مساعدة الآخرين.", "True.", "صح."),
        qa("Complete: Opposite of lazy × ........ .", "أكمل: عكس كسول × ........ .", "hardworking / active.", "مجتهد / نشيط."),
        qa("Complete: Opposite of empty × ........ .", "أكمل: عكس فارغ × ........ .", "full.", "ممتلئ."),
        qa("Complete: Opposite of cold × ........ .", "أكمل: عكس بارد × ........ .", "hot / warm.", "حار / دافئ."),
        qa("Name the four seasons.", "اذكر الفصول الأربعة.", "Spring, summer, autumn, winter.", "الربيع والصيف والخريف والشتاء."),
        qa("Which season has snow in the forest?", "أي فصل يتساقط فيه الثلج في الغابة؟", "Winter.", "الشتاء."),
        qa("What is the moral of 'The Lazy Bear'?", "ما المغزى من قصة الدب الكسول؟", "Work hard today so you are ready for tomorrow, and always help your friends.", "اعمل بجد اليوم لتستعد للغد وساعد أصدقاءك دائماً."),
      ],
    },
  ],
  activityExercisesByUnit: {
    1: [
      exItem("Count: 10, 20, 30, ........, 50", "40 (forty)", "تسلسل العشرات."),
      exItem("Is Nadia older than Yousif? — Yes, she ........ .", "is", "جواب قصير بـ is."),
      exItem("There (is / are) two swings in the playground.", "are", "الجمع يأخذ are."),
      exItem("Opposite: long × ........ | young × ........", "short / old", "المتضادات الأساسية."),
    ],
    2: [
      exItem("We don't go to school on ........ and Saturday.", "Friday", "عطلة نهاية الأسبوع."),
      exItem("In London, buses are ........ .", "red", "حافلات لندن الحمراء."),
      exItem("What's the time? 3:30 ->", "It's three thirty.", "قراءة الساعة."),
      exItem("A baker works in a ........ .", "bakery", "مكان العمل."),
    ],
    3: [
      exItem("4th -> fourth | 5th -> ........ | 10th -> ........", "fifth / tenth", "الأعداد الترتيبية."),
      exItem("Yesterday (was / were) Sports Day.", "was", "مفرد بالماضي."),
      exItem("Whose ruler is this? — It's ........ (Ali).", "Ali's", "إضافة أس التملك."),
    ],
    4: [
      exItem("I have (a / an) apple and (a / an) banana.", "an / a", "حرف علة مقابل حرف صحيح."),
      exItem("Match: swing / slide / roundabout / ladder", "أرجوحة / زحليقة / دوارة / سلم", "ألعاب الساحة."),
      exItem("The cat is (between / behind) the two boxes.", "between", "بين صندوقين."),
    ],
    5: [
      exItem("The desert is (drier / wet) than the marsh.", "drier", "المقارنة مع than."),
      exItem("Mount Everest is the (higher / highest) mountain.", "highest", "التفضيل مع the."),
      exItem("We saw a ........ waterfall.", "beautiful", "وصف الطبيعة."),
    ],
    6: [
      exItem("Where (were / was) you yesterday? — I was at home.", "were", "الضمير you يأخذ were."),
      exItem("Did they go by bus? — No, they ........ .", "didn't", "النفي المختصر مع did."),
      exItem("Write past: walk -> ........ | stay -> ........", "walked / stayed", "إضافة ed."),
    ],
    7: [
      exItem("Which is healthier: water or cola?", "Water is healthier.", "الاختيار الصحي."),
      exItem("Put the words in order: like / I / apples / oranges / and", "I like apples and oranges.", "ترتيب الجملة."),
    ],
    8: [
      exItem("Correct: does he likes football?", "Does he like football?", "حذف s بعد does."),
      exItem("Punctuate: hello nadia how are you", "Hello Nadia, how are you?", "التنقيط الكامل."),
    ],
  },
};

export const primary5Extra = {
  essays: [
    {
      id: "essay-p5-u2",
      unitNumber: 2,
      lessonId: "p5-u2-l1",
      titleAr: "إنشاء الوحدة 2: روتيني اليومي وحيواني المفضل (My Routine & Favourite Animal)",
      titleEn: "Write about your daily routine and favourite animal",
      teacherCredit: "نموذج الخامس الابتدائي — الوحدة الثانية",
      paragraphs: [
        p(
          "Every day I get up at 6:30 in the morning. I wash my face, brush my teeth, and have breakfast with my family at 7:00. Then I go to school at 7:45.",
          "كل يوم أستيقظ الساعة 6:30 صباحاً. أغسل وجهي وأنظف أسناني وأتناول الفطور مع عائلتي في السابعة، ثم أذهب إلى المدرسة الساعة 7:45."
        ),
        p(
          "After school, I do my homework and sometimes play with my pet cat. My favourite wild animal is the dolphin because it is very intelligent, playful, and friendly to humans.",
          "بعد المدرسة، أؤدي واجبي المنزلي وأحياناً ألعب مع قطتي. حيواني البري المفضل هو الدلفين لأنه ذكي جداً ومرح وودود مع الإنسان."
        ),
      ],
      tipsAr: ["استخدم المضارع البسيط مع ظروف التكرار مثل usually و sometimes."],
    },
    {
      id: "essay-p5-u3",
      unitNumber: 3,
      lessonId: "p5-u3-l3",
      titleAr: "إنشاء الوحدة 3: إيميل عن الرياضة ووقت الفراغ (Sports & Free Time Email)",
      titleEn: "Write an email about sports and free time activities",
      teacherCredit: "نموذج الخامس الابتدائي — الوحدة الثالثة",
      paragraphs: [
        p(
          "Dear Tariq,\nI love doing sports in my free time! My favourite sport is football. I always play football with my friends on Friday afternoon at the park.",
          "عزيزي طارق،\nأحب ممارسة الرياضة في وقت فراغي! رياضتي المفضلة هي كرة القدم. ألعب كرة القدم دائماً مع أصدقائي عصر الجمعة في المنتزه."
        ),
        p(
          "I also go swimming once a week and do karate twice a week because sport keeps my body strong and healthy. What sports do you play?\nBest wishes,\nMustafa",
          "كما أذهب للسباحة مرة في الأسبوع وأمارس الكاراتيه مرتين أسبوعياً لأن الرياضة تحفظ جسمي قوياً وصحياً. ما الرياضات التي تمارسها؟\nأطيب التمنيات،\nمصطفى"
        ),
      ],
      tipsAr: ["انتبه لأفعال الرياضة: play مع الكرات، go مع -ing، و do مع الكاراتيه والجمباز."],
    },
  ],
  passagesAndStories: [
    {
      id: "ps-p5-routine-animals",
      kind: "passage",
      unitNumber: 2,
      lessonId: "p5-u2-l1",
      titleAr: "قطعة روتين مستر دان والحيوانات والحشرات المدهشة (Daily Routine & Amazing Animals)",
      titleEn: "Mr. Dan's Zoo Routine & Amazing Insects / Animals",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للخامس الابتدائي",
      paragraphs: [
        p(
          "Mr. Dan works at a city zoo. He gets up at 6:00, gets dressed, and cleans the animal cages at 7:30. At 8:30 he feeds the lions, monkeys, and playful dolphins, and visitors arrive at 9:30. Dolphins live in family groups and can swim very fast; sharks are big and dangerous.",
          "يعمل السيد دان في حديقة حيوانات المدينة. يستيقظ في السادسة ويرتدي ملابسه وينظف أقفاص الحيوانات في 7:30. وفي 8:30 يطعم الأسود والقرود والدلافين المرحة، ويصل الزوار في 9:30. وتعيش الدلافين في مجموعات عائلية وتسبح بسرعة كبيرة؛ أما أسماك القرش فكبيرة وخطيرة."
        ),
        p(
          "Small insects are also amazing! Butterflies start as caterpillars and have four beautiful wings. Ants live in big colonies and are very strong—they can carry 20 times their own body weight! Bees collect nectar from flowers to make sweet honey.",
          "الحشرات الصغيرة مدهشة أيضاً! فالفراشات تبدأ كيرقات ولها أربعة أجنحة جميلة. ويعيش النمل في مستعمرات كبيرة وهو قوي جداً — إذ يستطيع حمل 20 ضعف وزنه! ويجمع النحل الرحيق من الأزهار لصنع العسل اللذيذ."
        ),
      ],
      bookletQAs: [
        qa("Where does Mr. Dan work?", "أين يعمل السيد دان؟", "At a city zoo.", "في حديقة حيوانات المدينة."),
        qa("What time does Mr. Dan get up?", "متى يستيقظ السيد دان؟", "At 6:00 o'clock.", "الساعة السادسة."),
        qa("What does Mr. Dan do at 7:30?", "ماذا يفعل السيد دان الساعة 7:30؟", "He cleans the animal cages.", "ينظف أقفاص الحيوانات."),
        qa("What time does he feed the animals?", "متى يطعم الحيوانات؟", "At 8:30.", "الساعة الثامنة والنصف."),
        qa("What time do visitors arrive at the zoo?", "متى يصل الزوار لحديقة الحيوانات؟", "At 9:30.", "الساعة التاسعة والنصف."),
        qa("How are dolphins described?", "كيف تُوصف الدلافين؟", "Intelligent, friendly, playful, and fast swimmers.", "ذكية وودودة ومرحة وسريعة السباحة."),
        qa("What do dolphins live in?", "كيف تعيش الدلافين؟", "In family groups.", "في مجموعات عائلية."),
        qa("Are sharks friendly?", "هل أسماك القرش ودودة؟", "No, they are dangerous.", "لا، إنها خطيرة."),
        qa("How many wings does a butterfly have?", "كم جناحاً للفراشة؟", "Four wings.", "أربعة أجنحة."),
        qa("What does a butterfly start its life as?", "كيف تبدأ الفراشة حياتها؟", "As a caterpillar.", "كيرقة."),
        qa("Where do ants live?", "أين يعيش النمل؟", "In big colonies.", "في مستعمرات كبيرة."),
        qa("How strong are ants?", "ما مدى قوة النمل؟", "They can carry 20 times their body weight.", "يستطيع حمل 20 ضعف وزنه."),
        qa("What do bees make?", "ماذا يصنع النحل؟", "Honey.", "العسل."),
        qa("Where do bees get nectar from?", "من أين يجمع النحل الرحيق؟", "From flowers.", "من الأزهار."),
        qa("True or False: Mr. Dan feeds the animals before he cleans the cages.", "صح أم خطأ: يطعم الحيوانات قبل تنظيف الأقفاص.", "False. He cleans at 7:30 and feeds at 8:30.", "خطأ. ينظف ثم يطعم."),
        qa("True or False: A panda is black and white.", "صح أم خطأ: الباندا لونها أسود وأبيض.", "True.", "صح."),
        qa("True or False: Ants are weak insects.", "صح أم خطأ: النمل حشرات ضعيفة.", "False. Ants are very strong.", "خطأ. قوي جداً."),
        qa("Complete: The cat sleeps in the day and hunts at ........ .", "أكمل: ينام نهاراً ويصطاد ........ .", "night.", "ليلاً."),
        qa("Complete: Present simple for 'he/she/it' adds ........ to the verb.", "أكمل: نضيف ........ للفعل بالمضارع مع المفرد الغائب.", "-s / -es.", "-s أو -es."),
        qa("Name two dangerous wild animals.", "اذكر حيوانين بريين خطيرين.", "Lion and shark.", "الأسد والقرش."),
      ],
    },
    {
      id: "ps-p5-sports",
      kind: "passage",
      unitNumber: 3,
      lessonId: "p5-u3-l1",
      titleAr: "قطعة الرياضات حول العالم وأفعالها الثلاثة (Sports Around the World)",
      titleEn: "Sports, Clubs & How Often We Practise",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للخامس الابتدائي",
      paragraphs: [
        p(
          "People all around the world love sports because they keep us fit, healthy, and cheerful. At the Sports Club, students play football, basketball, and tennis on green pitches and courts. Note the grammar rule: we use 'play' with ball and team games.",
          "يحب الناس حول العالم الرياضة لأنها تبقينا رشيقين وأصحاء ومرحين. في النادي الرياضي، يلعب الطلاب كرة القدم والسلة والتنس على الملاعب الخضراء. لاحظ القاعدة: نستخدم play مع الألعاب الجماعية والكرة."
        ),
        p(
          "Other students go swimming in the big pool, go cycling in the park, or go rowing on the river ('go' is used with sports ending in -ing). Some students do karate, gymnastics, or boxing ('do' is used with individual exercises without a ball). Practising sport twice or three times a week makes good friends!",
          "ويذهب طلاب آخرون للسباحة في المسبح أو ركوب الدراجات أو التجديف (تُستخدم go مع الرياضات المنتهية بـ -ing). ويمارس آخرون الكاراتيه أو الجمباز أو الملاكمة (تُستخدم do مع الرياضات الفردية). وممارسة الرياضة مرتين أو ثلاثاً أسبوعياً تصنع صداقات رائعة!"
        ),
      ],
      bookletQAs: [
        qa("Why do people love sports?", "لماذا يحب الناس الرياضة؟", "Because sports keep us fit, healthy, and make good friends.", "لأنها تبقينا رشيقين وأصحاء وتصنع صداقات."),
        qa("Which verb goes with football, tennis, and basketball?", "أي فعل يأتي مع كرة القدم والتنس والسلة؟", "play.", "play."),
        qa("Which verb goes with swimming, cycling, and fishing?", "أي فعل يأتي مع السباحة وركوب الدراجات والصيد؟", "go.", "go."),
        qa("Which verb goes with karate, gymnastics, and boxing?", "أي فعل يأتي مع الكاراتيه والجمباز والملاكمة؟", "do.", "do."),
        qa("Where do people play football?", "أين يلعب الناس كرة القدم؟", "On a pitch / at the stadium.", "في الملعب."),
        qa("Where do people go swimming?", "أين يذهبون للسباحة؟", "In a swimming pool.", "في المسبح."),
        qa("What question asks about frequency?", "ما أداة السؤال عن عدد المرات؟", "How often...?", "كم مرة...؟"),
        qa("Give three frequency answers.", "أعطِ ثلاث إجابات للتكرار.", "Once a week, twice a week, three times a week.", "مرة بالأسبوع، مرتين، ثلاث مرات."),
        qa("Put adverbs in order from 100% to 0%: always, sometimes, never, often.", "رتب ظروف التكرار من 100% إلى 0%.", "Always (100%), often (70%), sometimes (40%), never (0%).", "دائماً، غالباً، أحياناً، أبداً."),
        qa("True or False: We say 'go football'.", "صح أم خطأ: نقول go football.", "False. We say 'play football'.", "خطأ. نقول play football."),
        qa("True or False: We say 'do karate'.", "صح أم خطأ: نقول do karate.", "True.", "صح."),
        qa("True or False: Swimming ends in -ing so it takes 'go'.", "صح أم خطأ: السباحة تنتهي بـ ing فتأخذ go.", "True.", "صح."),
        qa("True or False: Snakes and ladders is a board game.", "صح أم خطأ: الحية والدرج لعبة لوحية.", "True (uses 'play').", "صح وتأخذ play."),
        qa("Complete: My brother ........ cycling every Friday.", "أكمل: أخي ........ لركوب الدراجات كل جمعة.", "goes.", "goes (مفرد غائب)."),
        qa("Complete: Do you ........ gymnastics?", "أكمل: هل ........ الجمباز؟", "do.", "do."),
        qa("Complete: Children ........ tennis after school.", "أكمل: الأطفال ........ التنس بعد المدرسة.", "play.", "play."),
        qa("What equipment do you need for tennis?", "ماذا تحتاج للتنس؟", "A racket and a ball.", "مضرب وكرة."),
        qa("What equipment do you need for swimming?", "ماذا تحتاج للسباحة؟", "Goggles and a swimsuit.", "نظارة سباحة وملابس سباحة."),
        qa("Translate 'twice a week'.", "ترجم twice a week.", "مرتان في الأسبوع.", "مرتان في الأسبوع."),
        qa("How often do you brush your teeth?", "كم مرة تنظف أسنانك؟", "Twice a day (always).", "مرتين في اليوم."),
      ],
    },
    {
      id: "ps-p5-food",
      kind: "passage",
      unitNumber: 5,
      lessonId: "p5-u5-l1",
      titleAr: "قطعة نزهة الطعام الصحي وصندوق الغداء (Food, Drinks & Picnic)",
      titleEn: "Healthy Picnic, Containers & Countable / Uncountable Food",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للخامس الابتدائي",
      paragraphs: [
        p(
          "On Friday, Karam's family prepares a delicious picnic by the river. Mum packs a bag of rice, a box of eggs, six bottles of water, a carton of milk, and some grilled chicken. Are there any strawberries? Yes, there are lots of red strawberries and cherries in a bowl!",
          "في يوم الجمعة، تحضّر عائلة كرم نزهة لذيذة قرب النهر. تضع الأم كيس أرز، وصندوق بيض، وست قناني ماء، وعلبة حليب، وبعض الدجاج المشوي. هل هناك أي فراولة؟ نعم، توجد الكثير من الفراولة الحمراء والكرز في وعاء!"
        ),
        p(
          "Karam prefers a healthy lunchbox at school: cheese sandwiches, fresh cucumbers, apples, and water—not too many biscuits or packets of crisps! Remember: countable foods (apples, cookies) take 'are / many', while uncountable foods (milk, rice, bread, water) take 'is / much'.",
          "يفضل كرم صندوق غداء صحياً للمدرسة: شطائر الجبن، والخيار الطازج، والتفاح، والماء — وليس الكثير من البسكويت أو أكياس البطاطا! تذكّر: الطعام المعدود يأخذ are و many، أما غير المعدود فيأخذ is و much."
        ),
      ],
      bookletQAs: [
        qa("Where did Karam's family have their picnic?", "أين أقامت عائلة كرم النزهة؟", "By the river.", "قرب النهر."),
        qa("Name four things Mum packed.", "اذكر أربعة أشياء وضعتها الأم.", "A bag of rice, a box of eggs, bottles of water, and a carton of milk.", "كيس أرز، علبة بيض، قناني ماء، وعلبة حليب."),
        qa("Are there any strawberries?", "هل توجد فراولة؟", "Yes, there are lots of strawberries and cherries.", "نعم، الكثير من الفراولة والكرز."),
        qa("What is in Karam's healthy school lunchbox?", "ماذا يوجد في صندوق غداء كرم؟", "Cheese sandwiches, cucumbers, apples, and water.", "شطائر جبن، خيار، تفاح، وماء."),
        qa("Which container goes with water?", "ما العبوة المناسبة للماء؟", "A bottle of water.", "قنينة ماء."),
        qa("Which container goes with tea or coffee?", "ما العبوة المناسبة للشاي أو القهوة؟", "A cup of tea / coffee.", "فنجان شاي / قهوة."),
        qa("Which container goes with biscuits?", "ما العبوة المناسبة للبسكويت؟", "A packet of biscuits.", "كيس بسكويت."),
        qa("Which container goes with cola?", "ما العبوة المناسبة للكولا؟", "A tin of cola.", "علبة معدنية من الكولا."),
        qa("Is 'milk' countable or uncountable?", "هل الحليب معدود أم غير معدود؟", "Uncountable (takes 'is').", "غير معدود ويأخذ is."),
        qa("Is 'apple' countable or uncountable?", "هل التفاح معدود أم غير معدود؟", "Countable (an apple / apples).", "معدود."),
        qa("When do we use 'some'?", "متى نستخدم some؟", "In positive sentences (and polite offers).", "في الجمل المثبتة والعرض."),
        qa("When do we use 'any'?", "متى نستخدم any؟", "In negative sentences and questions.", "في النفي والسؤال."),
        qa("True or False: Bread is countable in English.", "صح أم خطأ: كلمة bread معدودة بالإنجليزية.", "False. Bread is uncountable.", "خطأ. غير معدود."),
        qa("True or False: 'There is some rice' is correct.", "صح أم خطأ: There is some rice صحيحة.", "True.", "صح."),
        qa("True or False: 'Is there any cookies?' is correct.", "صح أم خطأ: Is there any cookies? صحيحة.", "False. Are there any cookies?", "خطأ. cookies جمع فتأخذ Are."),
        qa("Complete: There aren't ........ cherries in the fridge.", "أكمل: لا يوجد ........ كرز في الثلاجة.", "any.", "any (لأن الجملة منفية)."),
        qa("Complete: Would you like ........ tea?", "أكمل: هل ترغب في ........ شاي؟", "some.", "some (طلب أو عرض مهذب)."),
        qa("Complete: A ........ of chocolates.", "أكمل: ........ من الشوكولاتة.", "box.", "علبة."),
        qa("What does 'masgouf' mean?", "ماذا تعني كلمة المسكوف؟", "Traditional Iraqi grilled river fish.", "السمك العراقي المشوي التقليدي."),
        qa("Why is too much sugar bad for us?", "لماذا كثرة السكر مضرة؟", "It hurts our teeth and health.", "يضر بالأسنان والصحة."),
      ],
    },
    {
      id: "ps-p5-seasons",
      kind: "passage",
      unitNumber: 7,
      lessonId: "p5-u7-l1",
      titleAr: "قطعة الفصول الأربعة والطقس والعطلات في العراق (Seasons & Weather)",
      titleEn: "The Four Seasons, Weather in Iraq & Holiday Plans",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للخامس الابتدائي",
      paragraphs: [
        p(
          "In Iraq, we have four distinct seasons: winter, spring, summer, and autumn. Winter (December, January, February) is cold, wet, and rainy—and snowy in the northern mountains, so people wear warm coats, scarves, and boots.",
          "في العراق لدينا أربعة فصول واضحة: الشتاء والربيع والصيف والخريف. فالشتاء (كانون الأول، كانون الثاني، شباط) بارد ورطب وممطر — ومثلج في الجبال الشمالية، فيرتدي الناس المعاطف والأوشحة والأحذية الطويلة."
        ),
        p(
          "Spring (March, April, May) is mild, sunny, and full of colourful flowers. Summer (June, July, August) is very hot and dry, so families travel north or eat ice cream and swim. Autumn (September, October, November) is cool and windy, when leaves turn yellow and orange and school begins again!",
          "والربيع (آذار، نيسان، أيار) معتدل ومشمس ومليء بالأزهار الملونة. والصيف (حزيران، تموز، آب) حار جداً وجاف، فتسافر العائلات شمالاً أو تسبح. والخريف (أيلول، تشرين الأول، تشرين الثاني) معتدل البرودة وعاصف حيث تصفر الأوراق وتبدأ المدرسة!"
        ),
      ],
      bookletQAs: [
        qa("How many seasons are there in a year?", "كم فصلاً في السنة؟", "Four seasons.", "أربعة فصول."),
        qa("Name the four seasons in English.", "اذكر الفصول الأربعة بالإنجليزية.", "Winter, spring, summer, and autumn.", "الشتاء والربيع والصيف والخريف."),
        qa("What is winter like in Iraq?", "كيف يكون الشتاء في العراق؟", "Cold, wet, and rainy (and snowy in the north).", "بارد وممطر ومثلج شمالاً."),
        qa("What clothes do people wear in winter?", "ماذا يرتدي الناس في الشتاء؟", "Coats, sweaters, scarves, hats, and boots.", "معاطف، كنزات، أوشحة، وأحذية شتوية."),
        qa("Which months are in spring?", "ما أشهر الربيع؟", "March, April, and May.", "آذار، نيسان، وأيار."),
        qa("What is the weather like in summer in Iraq?", "كيف طقس الصيف في العراق؟", "Very hot and dry.", "حار جداً وجاف."),
        qa("When do leaves fall from trees?", "متى تتساقط أوراق الأشجار؟", "In autumn.", "في الخريف."),
        qa("When do flowers bloom?", "متى تتفتح الأزهار؟", "In spring.", "في الربيع."),
        qa("Which season has December, January, and February?", "أي فصل يضم كانون الأول والثاني وشباط؟", "Winter.", "الشتاء."),
        qa("Which season has June, July, and August?", "أي فصل يضم حزيران وتموز وآب؟", "Summer.", "الصيف."),
        qa("Which form do we use for future holiday plans?", "أي صيغة نستخدم لخطط العطلة؟", "am / is / are + going to + base verb.", "صيغة going to."),
        qa("True or False: Summer in Iraq is snowy.", "صح أم خطأ: الصيف في العراق مثلج.", "False. It is very hot and dry.", "خطأ. حار وجاف."),
        qa("True or False: School usually starts in autumn.", "صح أم خطأ: تبدأ المدرسة عادة في الخريف.", "True.", "صح."),
        qa("True or False: 'Snow' as an adjective is 'snowy'.", "صح أم خطأ: الصفة من snow هي snowy.", "True.", "صح."),
        qa("Complete: sun -> sunny | rain -> ........ | wind -> ........", "أكمل تحويل الاسم لصفة طقس.", "rainy / windy.", "ممطر / عاصف."),
        qa("Complete: cloud -> ........ | storm -> ........", "أكمل تحويل الاسم لصفة طقس.", "cloudy / stormy.", "غائم / عاصف."),
        qa("Complete: I ........ going to visit Dohuk next week.", "أكمل: أنا ........ لزيارة دهوك الأسبوع القادم.", "am.", "am."),
        qa("Complete: We are going to ........ (swim / swimming) in the pool.", "أكمل: سنسبح في المسبح.", "swim (after going to).", "swim (فعل مجرد)."),
        qa("What souvenir might you buy on holiday?", "ما التذكار الذي قد تشتريه في العطلة؟", "A postcard, mug, key ring, or T-shirt.", "بطاقة بريدية أو كوب أو ميدالية."),
        qa("How do we travel across water to an island?", "كيف نسافر عبر الماء لجزيرة؟", "By boat or ferry (or plane).", "بالقارب أو العبارة أو الطائرة."),
      ],
    },
  ],
  activityExercisesByUnit: {
    1: [
      exItem("Japan -> Japanese | Thailand -> ........ | France -> ........", "Thai / French", "تايلندي / فرنسي."),
      exItem("Are Peter and Murad from Italy? — No, they ........ .", "aren't", "النفي القصير للجمع."),
      exItem("Iraq has two famous rivers: the ........ and the ........ .", "Tigris / Euphrates", "دجلة والفرات."),
    ],
    2: [
      exItem("What time does school start? (8:00)", "It starts at eight o'clock.", "يبدأ في الثامنة."),
      exItem("Opposite: lazy × ........ | friendly × ........ | dangerous × ........", "hardworking / unfriendly / safe", "متضادات الوحدة 2."),
      exItem("A caterpillar changes into a ........ .", "butterfly", "اليرقة تتحول لفراشة."),
    ],
    3: [
      exItem("Complete: ........ karate | ........ rowing | ........ basketball", "do / go / play", "أفعال الرياضة."),
      exItem("I (always / never) clean my teeth before bed.", "always", "ظرف تكرار منطقي."),
      exItem("How often does Suha help at home? (every day)", "Every day / Seven times a week.", "التكرار اليومي."),
    ],
    4: [
      exItem("Correct: She go to school by bus.", "She goes to school by bus.", "إضافة es للمفرد."),
      exItem("Write the nationality: Iraq -> ........ | England -> ........", "Iraqi / English", "الجنسيات."),
    ],
    5: [
      exItem("There (isn't / aren't) any meat left.", "isn't", "اللحم غير معدود."),
      exItem("How (many / much) pears are in the bowl?", "many", "الكمثرى معدود."),
      exItem("How (many / much) sugar do you want?", "much", "السكر غير معدود."),
    ],
    6: [
      exItem("Where is the clothes shop? — It's (opposite / next to) the bank.", "opposite", "مقابل المصرف."),
      exItem("Write past: go -> ........ | eat -> ........ | buy -> ........", "went / ate / bought", "أفعال شاذة."),
    ],
    7: [
      exItem("In July it is very ........ and ........ in Iraq.", "hot / dry", "حار وجاف."),
      exItem("She (is / are) going to buy a postcard.", "is", "She تأخذ is."),
    ],
    8: [
      exItem("Punctuate: ali and reem are from baghdad iraq", "Ali and Reem are from Baghdad, Iraq.", "أسماء العلم وعلامات الترقيم."),
      exItem("Circle the odd word: apple, banana, cherry, bread", "bread", "الخبز ليس فاكهة وغير معدود."),
    ],
  },
};

export const primary6Extra = {
  passagesAndStories: [
    {
      id: "ps-p6-online-safety",
      kind: "passage",
      unitNumber: 3,
      lessonId: "p6-u3-l5",
      titleAr: "قطعة الست طرق للبقاء آمناً على الإنترنت (Six Ways to Stay Safe Online)",
      titleEn: "Six Ways to Stay Safe Online",
      teacherCredit: "القطعة الوزارية المهمة — الوحدة الثالثة للسادس الابتدائي + 20 سؤالاً",
      paragraphs: [
        p(
          "1) Be nice to people online.\n2) Be careful about what you share (pictures, thoughts).\n3) Keep your personal information safe!\n4) Keep your passwords safe (you should use letters, capital letters, numbers and symbols).\n5) Never meet a person that you only know online.\n6) If you find something you don't like online, tell your parents or your teacher.",
          "1) كن لطيفاً مع الناس على الإنترنت.\n2) كن حذراً بشأن ما تشاركه (كالصور والأفكار).\n3) حافظ على أمان معلوماتك الشخصية!\n4) حافظ على أمان كلمات مرورك (استخدم حروفاً صغيرة وكبيرة وأرقاماً ورموزاً).\n5) لا تقابل أبداً شخصاً تعرفه فقط عبر الإنترنت.\n6) إذا وجدت شيئاً لا يعجبك على الإنترنت، أخبر والديك أو معلمك."
        ),
        p(
          "Using the internet is fun and helps you learn, look up websites, and send emails, but we must stay safe! Never share your phone number, home address, or school name with strangers online, and never click on strange links.",
          "استخدام الإنترنت ممتع ويساعدك في التعلم والبحث في المواقع وإرسال البريد الإلكتروني، لكن يجب أن نبقى آمنين! لا تشارك رقم هاتفك أو عنوان منزلك أو اسم مدرستك مع الغرباء أبداً، ولا تنقر على الروابط الغريبة."
        ),
      ],
      bookletQAs: [
        qa("You shouldn't share your thoughts with friends. (True/False)", "لا ينبغي مشاركة أفكارك مع الأصدقاء (صح أم خطأ)", "False.", "خطأ (بصورة حذرة يمكن مشاركتها مع الأصدقاء، ولكن يجب الحذر من الغرباء)."),
        qa("This is a good password: 'Password123'. (True/False)", "هل كلمة المرور 'Password123' جيدة وآمنة؟", "False. Too easy and predictable.", "خطأ. ضعيفة ويسهل تخمينها."),
        qa("If you don't like something online, tell an adult. (True/False)", "إذا لم يعجبك شيء على الإنترنت فأخبر شخصاً بالغاً (صح أم خطأ)", "True.", "صح (والديك أو معلمك)."),
        qa("You must never meet people that you only know online. (True/False)", "يجب ألا تقابل أبداً أشخاصاً تعرفهم فقط عبر الإنترنت (صح أم خطأ)", "True.", "صح."),
        qa("You should never keep your personal information safe. (True/False)", "لا يجب الحفاظ على أمان معلوماتك الشخصية (صح أم خطأ)", "False. You must keep your personal information safe.", "خطأ. يجب حمايتها."),
        qa("It is a bad idea to put your phone number online. (True/False)", "من السيئ وضع رقم هاتفك على الإنترنت (صح أم خطأ)", "True.", "صح."),
        qa("What should a good password have?", "ماذا يجب أن تحتوي كلمة المرور القوية؟", "Letters, capital letters, numbers, and symbols.", "حروف صغيرة وكبيرة وأرقام ورموز."),
        qa("Who should you tell if you find something bad online?", "من تخبر إذا وجدت شيئاً سيئاً؟", "Your parents or your teacher.", "والديك أو معلمك."),
        qa("How should we treat people online?", "كيف نتعامل مع الناس على الإنترنت؟", "Be nice to people online.", "نكون لطفاء معهم."),
        qa("Name three pieces of personal information not to share.", "اذكر 3 معلومات شخصية يجب عدم مشاركتها.", "Full name, home address, and phone number.", "الاسم الكامل والعنوان ورقم الهاتف."),
        qa("What verb matches 'the web / internet'?", "أي فعل يناسب الإنترنت للوصول إليه؟", "go online / access the internet.", "go online."),
        qa("What verb matches 'an icon'?", "أي فعل يناسب الأيقونة؟", "click on.", "ينقر على."),
        qa("What verb matches 'an email / website'?", "أي فعل يناسب البريد والموقع؟", "send (an email) / search (the web).", "يرسل بريداً / يبحث."),
        qa("Complete: Be ........ about what you share.", "أكمل: كن ........ بشأن ما تشاركه.", "careful.", "حذراً."),
        qa("Complete: Keep your passwords ........ .", "أكمل: حافظ على ........ كلمات المرور.", "safe.", "آمنة."),
        qa("Complete: Never ........ a person you only know online.", "أكمل: لا ........ أبداً شخصاً تعرفه بالإنترنت فقط.", "meet.", "تقابل."),
        qa("What should you do when you have a headache? (Lesson link)", "ماذا تفعل عند الصداع؟", "You should rest / take a tablet.", "ترتاح أو تأخذ حبة دواء."),
        qa("Which reflexive pronoun matches 'you' (singular)?", "ما الضمير الانعكاسي للمفرد أنت؟", "yourself.", "نفسك."),
        qa("What does WWW stand for?", "إلى ماذا ترمز WWW؟", "World Wide Web.", "الشبكة العنكبوتية العالمية."),
        qa("Why must we use 'should / shouldn't' for internet safety?", "لماذا نستخدم should/shouldn't لسلامة الإنترنت؟", "To give helpful advice.", "لإعطاء النصيحة المفيدة."),
      ],
    },
    {
      id: "ps-p6-inventions",
      kind: "passage",
      unitNumber: 5,
      lessonId: "p6-u5-l2",
      titleAr: "قطعة الاختراعات الممتعة — رقائق البطاطا والهاتف والسيارة (Fun Inventions)",
      titleEn: "A Fun Invention Everyone Likes (George Crum) + Telephone & Car",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً وزارياً للسادس الابتدائي",
      paragraphs: [
        p(
          "In 1853, a man called George Crum, who was a chef in a restaurant in America, invented potato chips by chance! A difficult customer often sent his French fries back because they were too thick and not crispy.",
          "في عام 1853، اخترع رجل يُدعى جورج كرام، وكان طاهياً في مطعم بأمريكا، رقائق البطاطا (الشيبس) بالصدفة! فقد كان أحد الزبائن صعبي الإرضاء يعيد البطاطا المقلية لأنها سميكة جداً وليست مقرمشة."
        ),
        p(
          "Mr. Crum had a clever idea: he sliced the potatoes so that they were very thin. Then he fried them in oil until they were crispy and brown. Then he put some salt on them. The customer was very happy with this new type of French fries—that is how the invention happened, just by chance!",
          "فخطرت للسيد كرام فكرة ذكية: قطّع البطاطا إلى شرائح رفيعة جداً، ثم قلاها بالزيت حتى أصبحت مقرمشة وبنية، ثم رش عليها الملح. وكان الزبون سعيداً جداً بهذا النوع الجديد — وهكذا تم هذا الاختراع بمحض الصدفة!"
        ),
      ],
      bookletQAs: [
        qa("What did George Crum invent?", "ماذا اخترع جورج كرام؟", "Potato chips.", "رقائق البطاطا."),
        qa("When did George Crum invent potato chips?", "متى اخترع جورج كرام رقائق البطاطا؟", "In 1853.", "في عام 1853."),
        qa("What was George Crum's job?", "ما مهنة جورج كرام؟", "He was a chef in a restaurant in America.", "طاهٍ في مطعم في أمريكا."),
        qa("What did the customer want?", "ماذا كان يريد الزبون؟", "Crispy French fries (thin and crunchy).", "بطاطا مقرمشة."),
        qa("What did Mr. Crum do first?", "ماذا فعل السيد كرام أولاً؟", "He sliced the potatoes very thin.", "قطّع البطاطا لشرائح رفيعة جداً."),
        qa("How did Mr. Crum cook his invention?", "كيف طبخ اختراعه؟", "He fried them in oil.", "قلاها في الزيت."),
        qa("What did he put on the crispy slices?", "ماذا وضع على الشرائح المقرمشة؟", "Some salt.", "بعض الملح."),
        qa("Did the customer like the new invention?", "هل أحب الزبون الاختراع الجديد؟", "Yes, he was very happy with it.", "نعم، كان سعيداً جداً به."),
        qa("How did the invention happen?", "كيف حدث الاختراع؟", "By chance.", "بالصدفة."),
        qa("Who invented the telephone?", "من اخترع الهاتف؟ (مرتبط بنفس الدرس)", "Alexander Graham Bell.", "ألكسندر غراهام بيل (من نفس درس الاختراعات)."),
        qa("Who invented the first petrol-powered car?", "من اخترع السيارة؟", "Karl Benz (Mr. Benz in 1885–1886).", "السيد بنز."),
        qa("Who is the father of computers?", "من أبو الحاسوب؟", "Charles Babbage.", "تشارلز بابيج."),
        qa("True or False: George Crum was a doctor.", "صح أم خطأ: كان جورج كرام طبيباً.", "False. He was a chef.", "خطأ. كان طاهياً."),
        qa("True or False: The customer wanted soft, thick fries.", "صح أم خطأ: أراد الزبون بطاطا طرية وسميكة.", "False. He wanted crispy fries.", "خطأ. أرادها مقرمشة."),
        qa("True or False: Crum baked the potato slices in water.", "صح أم خطأ: سلق البطاطا بالماء.", "False. He fried them in oil.", "خطأ. قلاها بالزيت."),
        qa("True or False: Potato chips were invented in America.", "صح أم خطأ: اخترعت رقائق البطاطا في أمريكا.", "True.", "صح."),
        qa("Complete: George Crum sliced the potatoes very ........ .", "أكمل: قطع البطاطا ........ جداً.", "thin.", "رفيعة."),
        qa("Complete: The first telephone was invented in ........ .", "أكمل: اخترع الهاتف في ........ .", "1876.", "1876."),
        qa("Complete: Opposite of thick × ........ .", "أكمل: عكس سميك × ........ .", "thin.", "رفيع."),
        qa("Write the past simple of 'invent' and 'slice'.", "ماضي invent و slice.", "invented / sliced.", "invented / sliced."),
      ],
    },
    {
      id: "ps-p6-solar-system",
      kind: "passage",
      unitNumber: 5,
      lessonId: "p6-u5-l4",
      titleAr: "قطعة المجموعة الشمسية والكواكب الثمانية (Our Solar System)",
      titleEn: "Our Solar System & The Eight Planets",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للسادس الابتدائي",
      paragraphs: [
        p(
          "There are eight planets in our solar system. They all move around our home star—the Sun! Mercury is the closest planet to the Sun, and it is the smallest planet in our solar system. The next planet is Venus. It is about the same size as our planet, Earth. Venus is the hottest planet with temperatures of 400°C.",
          "توجد ثمانية كواكب في مجموعتنا الشمسية، وتدور جميعها حول نجمنا الأم — الشمس! عطارد هو أقرب كوكب للشمس وهو أصغر كوكب. الكوكب التالي هو الزهرة، وهو مقارب لحجم الأرض ويعد أشد الكواكب حرارة بدرجات تصل إلى 400 درجة مئوية."
        ),
        p(
          "The third planet is Earth—150 million km from the Sun—and it is a special planet because it has water and life! Mars is smaller than Earth and Earth's twin; it is called the 'Red Planet'. Then come four gas giants: Jupiter is the biggest planet, Saturn has rings, and Uranus and Neptune are the furthest planets—Neptune is blue and very cold.",
          "والكوكب الثالث هو الأرض — على بُعد 150 مليون كم من الشمس — وهو كوكب مميز لأن فيه ماءً وحياة! والمريخ أصغر من الأرض ويسمى «الكوكب الأحمر». ثم تأتي الكواكب الغازية الأربعة: المشتري وهو أكبر كوكب، وزحل وله حلقات، وأورانوس ونبتون وهما الأبعد — ونبتون أزرق وشديد البرودة."
        ),
      ],
      bookletQAs: [
        qa("How many planets are there in our solar system?", "كم كوكباً في مجموعتنا الشمسية؟", "Eight planets.", "ثمانية كواكب."),
        qa("What is our home star called?", "ماذا يُسمى نجمنا الأم؟", "The Sun.", "الشمس."),
        qa("Which planet is closest to the Sun?", "أي كوكب هو الأقرب إلى الشمس؟", "Mercury.", "عطارد."),
        qa("Which planet is the smallest?", "أي كوكب هو الأصغر؟", "Mercury.", "عطارد."),
        qa("Which planet is the hottest (400°C)?", "أي كوكب هو الأشد حرارة؟", "Venus.", "الزهرة."),
        qa("Why is Earth a special planet?", "لماذا الأرض كوكب مميز؟", "Because it has water and life.", "لأن فيها ماءً وحياة."),
        qa("How far is Earth from the Sun?", "كم تبعد الأرض عن الشمس؟", "150 million kilometres.", "150 مليون كيلومتر."),
        qa("What is Mars called?", "بماذا يُسمى المريخ؟", "The Red Planet.", "الكوكب الأحمر."),
        qa("Which planet is the biggest?", "أي كوكب هو الأكبر؟", "Jupiter.", "المشتري."),
        qa("Which planet is famous for its rings?", "أي كوكب مشهور بحلقاته؟", "Saturn.", "زحل."),
        qa("Which planet is the furthest from the Sun?", "أي كوكب هو الأبعد عن الشمس؟", "Neptune.", "نبتون."),
        qa("Which colour is Neptune?", "ما لون كوكب نبتون؟", "Blue.", "أزرق."),
        qa("Name the 8 planets in order from the Sun.", "رتب الكواكب الثمانية من الأقرب للشمس.", "Mercury, Venus, Earth, Mars, Jupiter, Saturn, Uranus, Neptune.", "عطارد، الزهرة، الأرض، المريخ، المشتري، زحل، أورانوس، نبتون."),
        qa("True or False: The Sun moves around the Earth.", "صح أم خطأ: تدور الشمس حول الأرض.", "False. All planets move around the Sun.", "خطأ. الكواكب تدور حول الشمس."),
        qa("True or False: Venus is hotter than Mercury.", "صح أم خطأ: الزهرة أحر من عطارد.", "True.", "صح."),
        qa("True or False: Mars is larger than Jupiter.", "صح أم خطأ: المريخ أكبر من المشتري.", "False. Jupiter is the biggest planet.", "خطأ. المشتري هو الأكبر."),
        qa("True or False: There is life on Earth.", "صح أم خطأ: توجد حياة على كوكب الأرض.", "True.", "صح."),
        qa("Complete: Earth is often called the ........ planet.", "أكمل: تسمى الأرض الكوكب ........ لكثرة الماء.", "blue / water.", "الأزرق / المائي."),
        qa("Complete: big -> bigger -> ........ .", "أكمل المقارنة والتفضيل لـ big.", "biggest.", "الأكبر."),
        qa("Complete: far -> further -> ........ .", "أكمل المقارنة والتفضيل لـ far.", "furthest.", "الأبعد."),
      ],
    },
    {
      id: "ps-p6-home-safety",
      kind: "passage",
      unitNumber: 6,
      lessonId: "p6-u6-l2",
      titleAr: "قطعة السلامة في المنزل والطريق (Accidents at Home & Safety Rules)",
      titleEn: "Let's Be Safe at Home & Road Safety",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للسادس الابتدائي",
      paragraphs: [
        p(
          "Most accidents happen in the kitchen, the bathroom, or on the stairs! Who has most accidents? Children under the age of four! Keep electrical devices like irons and kettles away from young children, and never leave hot saucepans on the front of the cooker. Also, never touch broken glass without gloves.",
          "تحدث معظم الحوادث في المطبخ أو الحمام أو على الدرج! ومن يتعرض لأغلب الحوادث؟ الأطفال دون سن الرابعة! أبعد الأجهزة الكهربائية كالمكواة والغلاية عن الأطفال الصغار، ولا تترك القدور الساخنة في مقدمة الطباخ، ولا تلمس الزجاج المكسور دون قفازات."
        ),
        p(
          "Follow the home and road safety rules: keep medicines and cleaning materials in high, locked cupboards; keep knives and matches away from children; don't play with plastic bags; always put on your seatbelt in the car; and always look left and right before crossing the road!",
          "اتبع قواعد السلامة في البيت والطريق: احفظ الأدوية ومواد التنظيف في خزائن عالية ومقفلة؛ وأبعد السكاكين وأعواد الثقاب عن الأطفال؛ ولا تلعب بالأكياس البلاستيكية؛ واربط حزام الأمان في السيارة دائماً؛ وانظر يساراً ويميناً قبل عبور الشارع!"
        ),
      ],
      bookletQAs: [
        qa("Where do most home accidents happen?", "أين تحدث أغلب الحوادث المنزلية؟", "In the kitchen, the bathroom, and on the stairs.", "في المطبخ والحمام وعلى الدرج."),
        qa("Who has most accidents at home?", "من يتعرض لأكثر الحوادث بالمنزل؟", "Children under the age of four.", "الأطفال دون سن الرابعة."),
        qa("Why are hot saucepans dangerous?", "لماذا القدور الساخنة خطيرة؟", "Children can pull them down and get burned.", "لأن الأطفال قد يسحبونها ويحترقون."),
        qa("Where must we keep medicines and cleaning materials?", "أين يجب حفظ الأدوية ومواد التنظيف؟", "In high cupboards away from children.", "في خزائن عالية بعيداً عن الأطفال."),
        qa("Why shouldn't children play with matches?", "لماذا يجب عدم اللعب بأعواد الثقاب؟", "Because they can start a fire and burn people.", "لأنها تسبب الحرائق."),
        qa("Why are sharp knives dangerous?", "لماذا السكاكين الحادة خطيرة؟", "Because you can cut yourself badly.", "لأنها قد تجرحك بشدة."),
        qa("Why shouldn't young children play with plastic bags?", "لماذا لا يلعب الصغار بالأكياس البلاستيكية؟", "Because they are dangerous and can stop breathing.", "لأنها تسبب الاختناق."),
        qa("What should you always do in a car?", "ماذا يجب فعله دائماً في السيارة؟", "Put on your seatbelt.", "ربط حزام الأمان."),
        qa("What should you do before crossing a road?", "ماذا تفعل قبل عبور الشارع؟", "Look left and right (cross at the zebra crossing).", "النظر يساراً ويميناً."),
        qa("True or False: Most accidents happen in the garden.", "صح أم خطأ: معظم الحوادث تحدث في الحديقة.", "False. In the kitchen, bathroom, and on stairs.", "خطأ."),
        qa("True or False: Keep electrical devices away from children.", "صح أم خطأ: أبعد الأجهزة الكهربائية عن الأطفال.", "True.", "صح."),
        qa("True or False: Children under four know all dangers.", "صح أم خطأ: يعرف الأطفال دون الرابعة كل الأخطار.", "False.", "خطأ."),
        qa("True or False: Cleaning materials look like colourful drinks to toddlers.", "صح أم خطأ: تبدو مواد التنظيف كمشروبات ملونة للصغار.", "True (very dangerous).", "صح وهي خطيرة جداً."),
        qa("Complete: Keep ........ away from children.", "أكمل: أبعد ........ عن الأطفال.", "knives / matches / medicine.", "السكاكين / الثقاب / الأدوية."),
        qa("Complete: Don't ........ hot saucepans.", "أكمل: لا ........ القدور الساخنة.", "touch.", "تلمس."),
        qa("Complete: You must ........ at a red traffic light.", "أكمل: يجب أن ........ عند الإشارة الحمراء.", "stop.", "تتوقف."),
        qa("Complete: Use oven ........ to hold hot things.", "أكمل: استخدم ........ الفرن لحمل الأشياء الساخنة.", "gloves.", "قفازات."),
        qa("Translate 'zebra crossing'.", "ترجم zebra crossing.", "ممر عبور المشاة.", "ممر المشاة."),
        qa("Match: wear / put on -> ........ .", "طابق الفعل بالمفعول.", "a helmet / a seatbelt.", "خوذة / حزام أمان."),
        qa("Give one warning sentence using 'Don't'.", "أعطِ جملة تحذير بـ Don't.", "Don't play with matches!", "لا تلعب بأعواد الثقاب!"),
      ],
    },
    {
      id: "ps-p6-mothers-day",
      kind: "passage",
      unitNumber: 7,
      lessonId: "p6-u7-l1",
      titleAr: "قطعة عيد الأم وعمل البطاقات (Mother's Day & Making a Card)",
      titleEn: "Mother's Day Celebrations & Making a Greeting Card",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً وزارياً للسادس الابتدائي",
      paragraphs: [
        p(
          "Mother's Day is a special day to show love and thanks to all mothers for everything they do at home and for their families. In Iraq, as in many Arab countries, Mother's Day is on 21st March every year.",
          "عيد الأم يوم مميز لإظهار الحب والشكر لجميع الأمهات على كل ما يقدمنه في البيت ولعائلاتهن. وفي العراق، كما في كثير من الدول العربية، يصادف عيد الأم يوم 21 آذار من كل عام."
        ),
        p(
          "Many families celebrate with flowers, presents, and a special cake. Children also love making handmade greeting cards using thick coloured card, scissors, glue, ribbons, and crayons—drawing flowers and writing 'Happy Mother's Day!' inside. Remember: homemade cards are special because you made them yourself!",
          "تحتفل عائلات كثيرة بالزهور والهدايا وكعكة خاصة. كما يحب الأطفال صنع بطاقات تهنئة يدوية باستخدام الورق المقوى الملون والمقص والصمغ والشرائط وأقلام التلوين — برسم الزهور وكتابة «عيد أم سعيد!» بالداخل. وتذكّر: البطاقات المصنوعة يدوياً مميزة لأنك صنعتها بنفسك!"
        ),
      ],
      bookletQAs: [
        qa("In Iraq, when is Mother's Day?", "في العراق، متى يصادف عيد الأم؟", "On 21st March.", "في 21 آذار."),
        qa("Why do people celebrate Mother's Day?", "لماذا يحتفل الناس بعيد الأم؟", "To show love and thank mothers for everything they do.", "لإظهار الحب وشكر الأمهات على عطائهن."),
        qa("How do families celebrate Mother's Day?", "كيف تحتفل العائلات بعيد الأم؟", "With flowers, presents, cards, and a special meal or cake.", "بالزهور والهدايا والبطاقات والكعك."),
        qa("What materials do you need to make a Mother's Day card?", "ما المواد اللازمة لصنع بطاقة عيد الأم؟", "Thick card, coloured paper, scissors, glue, and crayons/pens.", "ورق مقوى وملون ومقص وصمغ وأقلام تلوين."),
        qa("Why is a handmade card special for Mum?", "لماذا البطاقة اليدوية مميزة للأم؟", "Because you made it yourself with love.", "لأنك صنعتها بنفسك بمحبة."),
        qa("What do people write inside the card?", "ماذا يُكتب داخل البطاقة؟", "Happy Mother's Day! / Thank you, Mum!", "عيد أم سعيد!"),
        qa("What other occasions can we make cards for?", "ما المناسبات الأخرى التي نصنع لها بطاقات؟", "Birthdays, Eid, Teacher's Day, and New Year.", "أعياد الميلاد والعيد وعيد المعلم ورأس السنة."),
        qa("How should you fold the thick card?", "كيف تطوي الورق المقوى؟", "Fold the card in half so it can stand up.", "تطويه من المنتصف ليقف."),
        qa("True or False: In Iraq, Mother's Day is in April.", "صح أم خطأ: عيد الأم في العراق في نيسان.", "False. On 21st March.", "خطأ. في 21 آذار."),
        qa("True or False: You should use glue to stick decorations on the card.", "صح أم خطأ: تستخدم الصمغ للصق الزينة.", "True.", "صح."),
        qa("True or False: Teacher's Day is on 1st March in Iraq.", "صح أم خطأ: عيد المعلم في العراق في 1 آذار.", "True.", "صح."),
        qa("True or False: Buying expensive gifts is the only way to thank Mum.", "صح أم خطأ: شراء هدايا غالية هو الطريقة الوحيدة لشكر الأم.", "False. Helping her and making a card are wonderful too.", "خطأ."),
        qa("Complete: Wrap ........ the presents with pretty paper.", "أكمل: ........ الهدايا بورق جميل.", "up.", "up (wrap up)."),
        qa("Complete: Blow ........ the balloons for the party.", "أكمل: ........ البالونات للحفلة.", "up.", "up (blow up)."),
        qa("Complete: Put ........ the decorations on the wall.", "أكمل: ........ الزينة على الجدار.", "up.", "up (put up)."),
        qa("What is a 'present'?", "ما معنى كلمة present هنا؟", "A gift.", "هدية."),
        qa("What is a 'bunch of flowers'?", "ما معنى bunch of flowers؟", "A bouquet / group of flowers tied together.", "باقة زهور."),
        qa("Translate 'scissors' and 'glue'.", "ترجم scissors و glue.", "مقص و صمغ.", "مقص وصمغ."),
        qa("Which tense expresses planned party preparations?", "أي زمن يعبر عن الترتيب المخطط للحفلة؟", "going to + base verb.", "المستقبل بـ going to."),
        qa("Write one sentence about buying a gift.", "اكتب جملة عن شراء هدية.", "I am going to buy a wool scarf for my mum.", "سأشتري وشاحاً صوفياً لأمي."),
      ],
    },
  ],
  activityExtraByUnit: {
    1: {
      id: "ab-p6-u1-ex2",
      lessonRef: "Lesson 4–8 — Daily Routine, Spelling & Adjectives",
      pageRef: "AB pp. 10–19",
      titleEn: "Routine & Ministerial Spelling",
      titleAr: "الروتين اليومي والإملاء الوزاري",
      items: [
        exItem("teach -> teacher | doct.. -> ........ | build -> ........", "doctor / builder", "تحويل الأسماء والوظائف."),
        exItem("I (live / lives) with my family in Baghdad.", "live", "I يأخذ فعلاً مجرداً."),
        exItem("How old (is / are) Wisam's sister?", "is", "أخت وسام مفرد -> is."),
        exItem("When I grow up, I want to ........ a pilot.", "be", "بعد want to مصدر مجرد."),
      ],
    },
    2: {
      id: "ab-p6-u2-ex2",
      lessonRef: "Lesson 6–8 — Mall, This/That & Homophones",
      pageRef: "AB pp. 30–35",
      titleEn: "Demonstratives, Homophones & Conjunctions",
      titleAr: "أسماء الإشارة والمتجانسات والربط",
      items: [
        exItem("This T-shirt is cotton; (that / those) jeans are denim.", "those", "الجمع البعيد -> those."),
        exItem("I have (two / too / to) uncles and three aunts.", "two", "العدد 2."),
        exItem("I want to go (to / too / two) the mall.", "to", "حرف الجر إلى."),
        exItem("Mariam speaks English (and / but) she speaks French too.", "and", "توافق -> and."),
      ],
    },
    3: {
      id: "ab-p6-u3-ex2",
      lessonRef: "Lesson 6–8 — Illnesses, Abbreviations & Email Verbs",
      pageRef: "AB pp. 47–51",
      titleEn: "Health Advice & Internet Vocabulary",
      titleAr: "نصائح المرض ومفردات الإنترنت",
      items: [
        exItem("He has a broken arm. He (should / must) go to hospital.", "should", "نصيحة قوية / ضرورة."),
        exItem("She burnt (herself / himself) by mistake.", "herself", "ضمير She هو herself."),
        exItem("Type / Key in your password to ........ into the website.", "log", "log in تسجيل الدخول."),
        exItem("go online -> find a website -> scroll up/down -> click on", "تسلسل استخدام الإنترنت الصحيح", "تناسق أفعال الإنترنت."),
      ],
    },
    4: {
      id: "ab-p6-u4-ex2",
      lessonRef: "Units 1–3 Consolidation — Word Families",
      pageRef: "AB pp. 54–57",
      titleEn: "Odd Word Out & Spelling",
      titleAr: "الكلمة الغريبة والإملاء",
      items: [
        exItem("Odd one out: glass, wood, leather, supermarket", "supermarket", "الباقي مواد صنع."),
        exItem("Odd one out: cough, rash, headache, waiter", "waiter", "الباقي أمراض."),
        exItem("Write long form: I'm -> ........ | don't -> ........ | didn't -> ........", "I am / do not / did not", "فك الاختصارات."),
      ],
    },
    5: {
      id: "ab-p6-u5-ex2",
      lessonRef: "Lesson 3–8 — Homophones & Future Will",
      pageRef: "AB pp. 62–73",
      titleEn: "Homophones & Space Facts",
      titleAr: "الكلمات المتشابهة لفظاً وحقائق الفضاء",
      items: [
        exItem("(By / Buy) 2050, technology will be much better.", "By", "بحلول عام 2050."),
        exItem("My (son / sun) is in Grade 6; the (son / sun) is a star.", "son / sun", "تمييز son و sun."),
        exItem("(There / Their / They're) are eight planets; (their / they're) moving fast.", "There / their / they're", "تمييز الثلاثة."),
        exItem("bad -> ........ -> worst | nice -> ........ -> nicest", "worse / nicer", "المقارنة والتفضيل."),
      ],
    },
    6: {
      id: "ab-p6-u6-ex2",
      lessonRef: "Lesson 3–8 — Recipe Order, Bike Safety & Prepositions",
      pageRef: "AB pp. 78–89",
      titleEn: "Recipe & Bike Rules",
      titleAr: "وصفة البيتزا وشروط قيادة الدراجة",
      items: [
        exItem("Spread the ........ on the flatbread.", "tomato sauce / butter", "دهن الصلصة / الزبدة."),
        exItem("Wear a ........ to protect your head on a bike.", "helmet", "ارتداء الخوذة."),
        exItem("Check your ........ and ........ before riding your bike.", "brakes / tyres", "فحص المكابح والإطارات."),
      ],
    },
    7: {
      id: "ab-p6-u7-ex2",
      lessonRef: "Lesson 3–8 — Party Verbs, Presents & Going To",
      pageRef: "AB pp. 94–105",
      titleEn: "Gifts, Materials & Party Steps",
      titleAr: "الهدايا وموادها والتحضيرات",
      items: [
        exItem("A woollen scarf is made of ........ .", "wool", "الوشاح من الصوف."),
        exItem("I'm going to ........ a card for my mother.", "make", "صناعة بطاقة."),
        exItem("tidy the room / clean the floor / do the shopping", "ترتيب الغرفة / تنظيف الأرضية / التسوق", "تلازمات الأفعال."),
      ],
    },
    8: {
      id: "ab-p6-u8-ex2",
      lessonRef: "Final Ministerial Mock Questions",
      pageRef: "AB pp. 108–112",
      titleEn: "Ministerial Matching & Handwriting",
      titleAr: "المطابقة الوزارية والخط",
      items: [
        exItem("How many cousins do you have? — (Answer)", "I have two cousins.", "سؤال الأعداد مع How many."),
        exItem("What's a jug made of? — (Answer)", "It's made of glass.", "سؤال المواد Made of."),
        exItem("Punctuate: ali and his sister amna live in basra", "Ali and his sister Amna live in Basra.", "التنقيط الوزاري."),
      ],
    },
  },
};
