import { primary4Extra, primary5Extra } from "./supplement-primary.mjs";

const p = (en, ar) => ({ en, ar });
const qa = (qEn, qAr, aEn, aAr, noteAr = "") =>
  noteAr ? { qEn, qAr, aEn, aAr, noteAr } : { qEn, qAr, aEn, aAr };
const exItem = (promptEn, answerEn, ar) => ({ promptEn, answerEn, ar });

const primary4Base = {
  gradeId: "fourth-primary",
  essays: [
    {
      id: "essay-p4-u1",
      unitNumber: 1,
      lessonId: "p4-u1-l8",
      titleAr: "إنشاء الوحدة 1: التحدث عن نفسي وصديقي (Myself & My Friend)",
      titleEn: "Write about yourself and your school friend",
      teacherCredit: "نموذج مبسط لطلبة الرابع الابتدائي",
      paragraphs: [
        p(
          "Hello! My name is Yousif. I am nine years old and I am in Grade Four. I have short black hair and brown eyes. I like English and Maths.",
          "مرحباً! اسمي يوسف. عمري تسع سنوات وأنا في الصف الرابع. لدي شعر أسود قصير وعينان بنيتان. أحب اللغة الإنجليزية والرياضيات."
        ),
        p(
          "My best friend is Nadia. She is nine years old too. She is taller than me and she has long brown hair. We play on the swings in the school playground together.",
          "أفضل صديقة لي هي نادية. عمرها تسع سنوات أيضاً. هي أطول مني ولديها شعر بني طويل. نلعب معاً على الأراجيح في ساحة المدرسة."
        ),
      ],
      tipsAr: [
        "استخدم جملاً قصيرة وواضحة: My name is... / I am... / My best friend is...",
      ],
    },
    {
      id: "essay-p4-u5",
      unitNumber: 5,
      lessonId: "p4-u5-l1",
      titleAr: "إنشاء الوحدة 5: نزهة مدرسية إلى جبال العراق (School Trip)",
      titleEn: "Write about a school trip",
      teacherCredit: "نموذج الرابع الابتدائي — الرحلات والطبيعة",
      paragraphs: [
        p(
          "Last Friday, our school went on a trip to the mountains in northern Iraq. We went by bus with our teachers and friends. The mountains were very high and green.",
          "الجمعة الماضية، ذهبت مدرستنا في رحلة إلى الجبال في شمال العراق. ذهبنا بالباص مع معلمينا وأصدقائنا. كانت الجبال عالية جداً وخضراء."
        ),
        p(
          "We saw a beautiful waterfall and took many photos. We ate sandwiches and fruit under the trees. Everyone was very happy!",
          "شاهدنا شلالاً جميلاً والتقطنا الكثير من الصور. وأكلنا الشطائر والفواكه تحت الأشجار. كان الجميع سعداء جداً!"
        ),
      ],
      tipsAr: [
        "تدرب على كتابة الماضي البسيط: went, saw, took, ate, was.",
      ],
    },
  ],
  passagesAndStories: [
    {
      id: "ps-p4-playground",
      kind: "passage",
      unitNumber: 1,
      lessonId: "p4-u1-l7",
      titleAr: "قطعة ساحة المدرسة (Our School Playground)",
      titleEn: "Our School Playground",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للرابع الابتدائي",
      paragraphs: [
        p(
          "This is our school playground. It is big and clean. At break time, all the children run outside to play together. There is a long slide, two swings, a roundabout, and a climbing frame.",
          "هذه ساحة مدرستنا. إنها كبيرة ونظيفة. وفي وقت الفرصة، يركض جميع الأطفال إلى الخارج ليلعبوا معاً. يوجد فيها زحليقة طويلة، وأرجوحتان، ولعبة دوارة، وإطار للتسلق."
        ),
        p(
          "Yousif is climbing up the ladder to go down the slide. Nadia is sitting on the swing, and Kareem is spinning fast on the roundabout. Lena is skipping with a long rope. Everybody follows the playground rules: we take turns, we don't push, and we keep our playground tidy.",
          "يوسف يتسلق السلم لينزل من الزحليقة. ونادية جالسة على الأرجوحة، وكريم يدور بسرعة على اللعبة الدوارة. ولينا تقفز بحبل طويل. والجميع يتبع قواعد الساحة: نتبادل الأدوار، ولا ندفع بعضنا، ونحافظ على نظافة الساحة."
        ),
      ],
      bookletQAs: [
        qa("Where do the children play at break time?", "أين يلعب الأطفال في وقت الفرصة؟", "In the school playground.", "في ساحة المدرسة."),
        qa("How does the playground look?", "كيف تبدو ساحة المدرسة؟", "It is big and clean.", "كبيرة ونظيفة."),
        qa("How many swings are in the playground?", "كم عدد الأراجيح في الساحة؟", "Two swings.", "أرجوحتان."),
        qa("Who is climbing up the ladder?", "من يتسلق السلم؟", "Yousif.", "يوسف."),
        qa("What is Nadia sitting on?", "على ماذا تجلس نادية؟", "On the swing.", "على الأرجوحة."),
        qa("What is Kareem doing?", "ماذا يفعل كريم؟", "He is spinning fast on the roundabout.", "يدور بسرعة على اللعبة الدوارة."),
        qa("Who is skipping with a rope?", "من تقفز بالحبل؟", "Lena.", "لينا."),
        qa("Name four things in the playground.", "اذكر أربعة أشياء في الساحة.", "A slide, swings, a roundabout, and a climbing frame.", "زحليقة، أراجيح، دوارة، وإطار تسلق."),
        qa("What rules do the children follow?", "ما القواعد التي يتبعها الأطفال؟", "Take turns, don't push, and keep the playground tidy.", "تبادل الأدوار، عدم الدفع، والحفاظ على النظافة."),
        qa("Can you play safely if you push friends?", "هل اللعب آمن عند دفع الأصدقاء؟", "No, pushing is dangerous.", "لا، الدفع خطر."),
        qa("True or False: The playground is dirty and small.", "صح أم خطأ: الساحة متسخة وصغيرة.", "False. It is big and clean.", "خطأ. كبيرة ونظيفة."),
        qa("True or False: There is one slide in the playground.", "صح أم خطأ: توجد زحليقة واحدة في الساحة.", "True.", "صح."),
        qa("True or False: Kareem is sitting on the swing.", "صح أم خطأ: كريم جالس على الأرجوحة.", "False. Nadia is on the swing.", "خطأ. نادية على الأرجوحة."),
        qa("True or False: Lena is skipping with a rope.", "صح أم خطأ: لينا تقفز بالحبل.", "True.", "صح."),
        qa("True or False: Children should throw rubbish on the ground.", "صح أم خطأ: يجب رمي القمامة على الأرض.", "False. They keep the playground tidy.", "خطأ."),
        qa("True or False: Yousif is going up the ladder.", "صح أم خطأ: يوسف يصعد السلم.", "True.", "صح."),
        qa("Complete: At break time, children run ........ to play.", "أكمل: في الفرصة يركض الأطفال ........ للعب.", "outside.", "إلى الخارج."),
        qa("Complete: There is a ........ frame in the playground.", "أكمل: يوجد إطار ........ في الساحة.", "climbing.", "تسلق."),
        qa("Complete: We must ........ turns on the slide.", "أكمل: يجب أن ........ الأدوار على الزحليقة.", "take.", "نتبادل."),
        qa("What do we put rubbish in?", "أين نضع النفايات؟", "In the bin.", "في سلة المهملات."),
      ],
    },
    {
      id: "ps-p4-open-day",
      kind: "story",
      unitNumber: 3,
      lessonId: "p4-u3-l1",
      titleAr: "قصة اليوم المفتوح والسباقات (The School Open Day)",
      titleEn: "Story: The School Open Day & Races",
      teacherCredit: "القصة الكاملة + 20 سؤالاً وجواباً للرابع الابتدائي",
      paragraphs: [
        p(
          "May is the month of our School Open Day. All our parents come to school to watch the races and buy cakes and drinks from the school stalls. Yousif and his friends are very excited!",
          "شهر أيار هو شهر اليوم المفتوح في مدرستنا. يأتي جميع أولياء الأمور إلى المدرسة لمشاهدة السباقات وشراء الكعك والمشروبات من أكشاك المدرسة. يوسف وأصدقاؤه متحمسون جداً!"
        ),
        p(
          "In the running race, Nadia runs very fast and comes first (1st)! Kareem comes second (2nd), and Yousif comes third (3rd). Then they have an egg-and-spoon race. Everyone laughs when an egg drops on the grass. At the end of the day, the headteacher gives prizes to the winners.",
          "في سباق الجري، تركض نادية بسرعة كبيرة وتأتي في المركز الأول (1st)! ويأتي كريم في المركز الثاني (2nd)، ويوسف في المركز الثالث (3rd). ثم يقيمون سباق البيضة والملعقة، ويضحك الجميع عندما تسقط بيضة على العشب. وفي نهاية اليوم، يوزع مدير المدرسة الجوائز على الفائزين."
        ),
      ],
      bookletQAs: [
        qa("When is the School Open Day?", "متى يُقام اليوم المفتوح؟", "In May.", "في شهر أيار."),
        qa("Who comes to school on Open Day?", "من يأتي إلى المدرسة في اليوم المفتوح؟", "All the parents.", "جميع الآباء والأمهات."),
        qa("What can parents buy from the stalls?", "ماذا يشتري الأهل من الأكشاك؟", "Cakes and drinks.", "الكعك والمشروبات."),
        qa("Who comes first (1st) in the running race?", "من جاء أولاً في سباق الجري؟", "Nadia.", "نادية."),
        qa("Who comes second (2nd)?", "من جاء ثانياً؟", "Kareem.", "كريم."),
        qa("Who comes third (3rd)?", "من جاء ثالثاً؟", "Yousif.", "يوسف."),
        qa("What funny race did they have after running?", "ما السباق المضحك الذي أقاموه بعد الجري؟", "The egg-and-spoon race.", "سباق البيضة والملعقة."),
        qa("Why did everyone laugh?", "لماذا ضحك الجميع؟", "Because an egg dropped on the grass.", "لأن بيضة سقطت على العشب."),
        qa("Who gives prizes to the winners?", "من يوزع الجوائز على الفائزين؟", "The headteacher.", "مدير المدرسة."),
        qa("How did Yousif and his friends feel?", "كيف شعر يوسف وأصدقاؤه؟", "Very excited and happy.", "متحمسون وسعداء جداً."),
        qa("True or False: The Open Day is in January.", "صح أم خطأ: اليوم المفتوح في كانون الثاني.", "False. It is in May.", "خطأ. في أيار."),
        qa("True or False: Nadia came 1st in the running race.", "صح أم خطأ: جاءت نادية أولى في السباق.", "True.", "صح."),
        qa("True or False: Yousif came 2nd.", "صح أم خطأ: جاء يوسف ثانياً.", "False. Kareem came 2nd and Yousif came 3rd.", "خطأ. كريم الثاني ويوسف الثالث."),
        qa("True or False: Parents stay at home on Open Day.", "صح أم خطأ: يبقى الأهل بالبيت في اليوم المفتوح.", "False. They come to school.", "خطأ. يأتون للمدرسة."),
        qa("True or False: There were cakes and drinks at the stalls.", "صح أم خطأ: كان هناك كعك ومشروبات بالأكشاك.", "True.", "صح."),
        qa("True or False: The headteacher gave prizes.", "صح أم خطأ: وزع المدير الجوائز.", "True.", "صح."),
        qa("Complete: First is written as ........ .", "أكمل: تُكتب الأول رقمياً ........ .", "1st.", "1st."),
        qa("Complete: Second is written as ........ .", "أكمل: تُكتب الثاني رقمياً ........ .", "2nd.", "2nd."),
        qa("Complete: Third is written as ........ .", "أكمل: تُكتب الثالث رقمياً ........ .", "3rd.", "3rd."),
        qa("Complete: An egg dropped on the ........ .", "أكمل: سقطت بيضة على ........ .", "grass.", "العشب."),
      ],
    },
  ],
  activityUnits: Array.from({ length: 8 }, (_, idx) => {
    const u = idx + 1;
    const topics = [
      ["Unit 1: Greetings, Numbers & Playground", "الوحدة 1: التحيات والأرقام وساحة المدرسة", [
        exItem("Hello! What's ........ name? — My name's Yousif.", "your", "ما اسمك؟"),
        exItem("I ........ 9 years old.", "am", "الضمير I يأخذ am."),
        exItem("Nadia is (taller / tall) than Yousif.", "taller", "مقارنة مع than -> taller."),
      ]],
      ["Unit 2: Countries, Days & Time", "الوحدة 2: البلدان والأيام والساعة", [
        exItem("Baghdad is the capital of ........ .", "Iraq", "بغداد عاصمة العراق."),
        exItem("What time is it? 7:00 ->", "It's seven o'clock.", "الساعة السابعة تماماً."),
        exItem("The ball is (under / between) the chair.", "under", "تحت الكرسي."),
      ]],
      ["Unit 3: Open Day & Ordinal Numbers", "الوحدة 3: اليوم المفتوح والأعداد الترتيبية", [
        exItem("1st -> first | 2nd -> second | 3rd -> ........", "third", "الأول / الثاني / الثالث."),
        exItem("How much is a cake? — ........ 500 dinars.", "It's", "سعر القطعة الواحدة."),
      ]],
      ["Unit 4: Revision (Units 1–3)", "الوحدة 4: مراجعة نصف السنة", [
        exItem("Plural: pen -> pens | box -> ........", "boxes", "الجمع بإضافة es بعد x."),
        exItem("He (was / were) at home yesterday.", "was", "مفرد بالماضي -> was."),
      ]],
      ["Unit 5: Geography & School Trips", "الوحدة 5: الجغرافيا والرحلات المدرسية", [
        exItem("Mountains are (higher / lower) than hills.", "higher", "الجبال أعلى من التلال."),
        exItem("Yesterday we (go / went) on a trip.", "went", "الماضي من go هو went."),
      ]],
      ["Unit 6: Past Events & Stories", "الوحدة 6: أحداث الماضي", [
        exItem("Did you see the waterfall? — Yes, I ........ .", "did", "جواب قصير بـ did."),
        exItem("Past of: play -> ........ | visit -> ........", "played / visited", "أفعال قياسية بـ ed."),
      ]],
      ["Unit 7: Healthy Food & Habits", "الوحدة 7: الطعام الصحي والعادات", [
        exItem("Apples and bananas are ........ food.", "healthy", "طعام صحي."),
        exItem("Brush your ........ every day.", "teeth", "تنظيف الأسنان."),
      ]],
      ["Unit 8: Final Review", "الوحدة 8: المراجعة النهائية", [
        exItem("Capitalize: my name is ali and i live in baghdad", "My name is Ali and I live in Baghdad.", "تكبير الأسماء والضمير I."),
      ]],
    ][idx];
    return {
      id: `ab-p4-u${u}`,
      unitNumber: u,
      titleAr: `حل نشاط الوحدة ${u}: ${topics[1]}`,
      titleEn: topics[0],
      exercises: [{
        id: `ab-p4-u${u}-ex1`,
        lessonRef: `Unit ${u} Key Exercises`,
        pageRef: `AB Unit ${u}`,
        titleEn: topics[0],
        titleAr: topics[1],
        items: topics[2],
      }],
    };
  }),
};

const primary5Base = {
  gradeId: "fifth-primary",
  essays: [
    {
      id: "essay-p5-u1",
      unitNumber: 1,
      lessonId: "p5-u1-l1",
      titleAr: "إنشاء الوحدة 1: لماذا أتعلم الإنجليزية وبلدي العراق",
      titleEn: "About Iraq and why I want to learn English",
      teacherCredit: "نموذج الخامس الابتدائي — الوحدة الأولى",
      paragraphs: [
        p(
          "My name is Dima and I am from Iraq. I live in Baghdad, the capital of Iraq. Iraq is a very interesting country in Western Asia with a rich history.",
          "اسمي ديما وأنا من العراق. أعيش في بغداد عاصمة العراق. العراق بلد ممتع جداً في غرب آسيا وله تاريخ عريق."
        ),
        p(
          "I want to learn English because lots of people in the world speak English, and many books, films, and songs are in English too. I also want to travel to other countries and use English on the internet.",
          "أريد تعلم الإنجليزية لأن الكثير من الناس في العالم يتحدثونها، ولأن كثيراً من الكتب والأفلام والأغاني بالإنجليزية أيضاً. كما أريد السفر إلى بلدان أخرى واستخدام الإنجليزية على الإنترنت."
        ),
      ],
      tipsAr: [
        "أذكر بلدك وعاصمته وسبب رغبتك بتعلم اللغة الإنجليزية باستخدام because.",
      ],
    },
    {
      id: "essay-p5-u7",
      unitNumber: 7,
      lessonId: "p5-u7-l2",
      titleAr: "إنشاء الوحدة 7: خطتي للعطلة الصيفية (Holiday Plans)",
      titleEn: "My Holiday Plans",
      teacherCredit: "نموذج الخامس الابتدائي — المستقبل بـ going to",
      paragraphs: [
        p(
          "Next summer, my family and I are going to go on holiday to Erbil. We are going to travel by car and stay in a nice hotel for five days.",
          "في الصيف القادم، سأذهب أنا وعائلتي في عطلة إلى أربيل. سنسافر بالسيارة وسنقيم في فندق جميل لمدة خمسة أيام."
        ),
        p(
          "I am going to visit the Citadel, swim in the pool, and buy some souvenirs for my friends. It is going to be very exciting!",
          "سأزور القلعة، وأسبح في المسبح، وأشتري بعض الهدايا التذكارية لأصدقائي. ستكون عطلة مشوقة جداً!"
        ),
      ],
      tipsAr: [
        "استعمل صيغة المستقبل المخطط (am/is/are going to + فعل مجرد).",
      ],
    },
  ],
  passagesAndStories: [
    {
      id: "ps-p5-iraq",
      kind: "passage",
      unitNumber: 1,
      lessonId: "p5-u1-l4",
      titleAr: "قطعة بلدان العالم ومعالمها (Flags, Countries & Iraq)",
      titleEn: "Countries, Landmarks & Our Country Iraq",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للخامس الابتدائي",
      paragraphs: [
        p(
          "Iraq is a country in South-West Asia. The capital is Baghdad. There are high mountains in the north and there are two very famous rivers, the Tigris and the Euphrates. In Iraq, people speak Arabic and Kurdish.",
          "العراق بلد في جنوب غرب آسيا، وعاصمته بغداد. توجد جبال شاهقة في الشمال ونهران مشهوران جداً هما دجلة والفرات. ويتحدث الناس في العراق العربية والكردية."
        ),
        p(
          "Around the world, each country has famous landmarks: England has Big Ben in London; Egypt has the Pyramids; Italy is famous for pizza and macaroni; and Japan has Mount Fuji. People from India eat delicious curry, and Australian koalas and kangaroos are famous animals.",
          "حول العالم، لكل بلد معالمه الشهيرة: فإنجلترا تضم ساعة بيغ بن في لندن؛ ومصر فيها الأهرامات؛ وإيطاليا مشهورة بالبيتزا والمعكرونة؛ واليابان فيها جبل فوجي. ويأكل الناس في الهند الكاري اللذيذ، وتشتهر أستراليا بحيوانات الكوالا والكنغر."
        ),
      ],
      bookletQAs: [
        qa("Where is Iraq located?", "أين يقع العراق؟", "In South-West Asia.", "في جنوب غرب آسيا."),
        qa("What is the capital of Iraq?", "ما عاصمة العراق؟", "Baghdad.", "بغداد."),
        qa("What are the two famous rivers in Iraq?", "ما النهران الشهيران في العراق؟", "The Tigris and the Euphrates.", "دجلة والفرات."),
        qa("Where are the high mountains in Iraq?", "أين تقع الجبال العالية في العراق؟", "In the north.", "في الشمال."),
        qa("What languages do people speak in Iraq?", "ما اللغات التي يتحدثها الناس في العراق؟", "Arabic and Kurdish.", "العربية والكردية."),
        qa("Where is Big Ben?", "أين تقع ساعة بيغ بن؟", "In London, England.", "في لندن، إنجلترا."),
        qa("What famous food is Italy known for?", "ما الطعام الشهير في إيطاليا؟", "Pizza and macaroni.", "البيتزا والمعكرونة."),
        qa("Which country is famous for curry?", "أي بلد مشهور بالكاري؟", "India.", "الهند."),
        qa("Where do kangaroos and koalas live?", "أين يعيش الكنغر والكوالا؟", "In Australia.", "في أستراليا."),
        qa("Where are the Pyramids?", "أين تقع الأهرامات؟", "In Egypt.", "في مصر."),
        qa("What is the nationality of Iraq?", "ما الجنسية من العراق؟", "Iraqi.", "عراقي."),
        qa("What is the nationality of Japan?", "ما الجنسية من اليابان؟", "Japanese.", "ياباني."),
        qa("What is the nationality of France?", "ما الجنسية من فرنسا؟", "French.", "فرنسي."),
        qa("What is the nationality of England?", "ما الجنسية من إنجلترا؟", "English.", "إنجليزي."),
        qa("True or False: Iraq is in Europe.", "صح أم خطأ: العراق في أوروبا.", "False. It is in South-West Asia.", "خطأ. في جنوب غرب آسيا."),
        qa("True or False: The Tigris and Euphrates are rivers in Iraq.", "صح أم خطأ: دجلة والفرات نهران في العراق.", "True.", "صح."),
        qa("True or False: Mount Fuji is in Japan.", "صح أم خطأ: جبل فوجي في اليابان.", "True.", "صح."),
        qa("True or False: People in Egypt speak Japanese.", "صح أم خطأ: يتحدث الناس في مصر اليابانية.", "False. They speak Arabic.", "خطأ. يتحدثون العربية."),
        qa("Complete: The capital of England is ........ .", "أكمل: عاصمة إنجلترا هي ........ .", "London.", "لندن."),
        qa("Complete: Masgouf is a famous ........ food.", "أكمل: المسكوف طعام ........ مشهور.", "Iraqi.", "عراقي."),
      ],
    },
    {
      id: "ps-p5-town",
      kind: "story",
      unitNumber: 6,
      lessonId: "p5-u6-l2",
      titleAr: "قصة المدينة ومتاجرها في الماضي (Our Town & Past Trip)",
      titleEn: "Story: In the Town & Yesterday's Errands",
      teacherCredit: "القصة الكاملة + 20 سؤالاً وجواباً للخامس الابتدائي",
      paragraphs: [
        p(
          "Yesterday was Saturday. Mum, Dad, and Jenny went to the town centre early in the morning. First, they went to the bakery and bought fresh bread and warm cakes. Next, they walked to the butcher's to buy meat and stopped at the fruit and vegetable stall for apples and tomatoes.",
          "كان أمس يوم السبت. ذهب الأب والأم وجيني إلى مركز المدينة في الصباح الباكر. أولاً ذهبوا إلى المخبز واشتروا خبزاً طازجاً وكعكاً دافئاً. بعد ذلك ساروا إلى القصاب لشراء اللحم وتوقفوا عند كشك الفواكه والخضراوات لشراء التفاح والطماطم."
        ),
        p(
          "After shopping, Dad bought a toy plane for Jenny from the toy shop, and they went to the clothes shop for a new coat. On their way home, they saw a big red fire engine near the bank, and everyone cheered when it drove away. At home, Mum cooked a delicious dinner.",
          "بعد التسوق، اشترى الأب طائرة لعبة لجيني من محل الألعاب، وذهبوا إلى محل الملابس لشراء معطف جديد. وفي طريق عودتهم إلى المنزل، رأوا سيارة إطفاء حمراء كبيرة قرب المصرف، وهتف الجميع عندما انطلقت. وفي المنزل، طهت الأم عشاءً لذيذاً."
        ),
      ],
      bookletQAs: [
        qa("What day was yesterday?", "أي يوم كان أمس؟", "Saturday.", "السبت."),
        qa("Who went to the town centre?", "من ذهب إلى مركز المدينة؟", "Mum, Dad, and Jenny.", "الأم والأب وجيني."),
        qa("Where did they buy fresh bread and cakes?", "من أين اشتروا الخبز الطازج والكعك؟", "From the bakery.", "من المخبز."),
        qa("Where did they buy meat?", "من أين اشتروا اللحم؟", "From the butcher's.", "من محل القصاب."),
        qa("What did they buy from the fruit and vegetable stall?", "ماذا اشتروا من كشك الفواكه والخضراوات؟", "Apples and tomatoes.", "التفاح والطماطم."),
        qa("What did Dad buy from the toy shop?", "ماذا اشترى الأب من محل الألعاب؟", "A toy plane for Jenny.", "طائرة لعبة لجيني."),
        qa("What did they buy at the clothes shop?", "ماذا اشتروا من محل الملابس؟", "A new coat.", "معطفاً جديداً."),
        qa("What did they see near the bank?", "ماذا رأوا قرب المصرف؟", "A big red fire engine.", "سيارة إطفاء حمراء كبيرة."),
        qa("What did Mum do when they got home?", "ماذا فعلت الأم عندما عادوا للبيت؟", "She cooked a delicious dinner.", "طهت عشاءً لذيذاً."),
        qa("Where do you buy medicine?", "من أين تشتري الدواء؟", "From the pharmacy.", "من الصيدلية."),
        qa("True or False: They went shopping on Monday.", "صح أم خطأ: ذهبوا للتسوق يوم الاثنين.", "False. On Saturday.", "خطأ. يوم السبت."),
        qa("True or False: You buy bread at the butcher's.", "صح أم خطأ: نشتري الخبز من القصاب.", "False. At the bakery.", "خطأ. من المخبز."),
        qa("True or False: Dad bought a toy train.", "صح أم خطأ: اشترى الأب قطاراً لعبة.", "False. He bought a toy plane.", "خطأ. اشترى طائرة لعبة."),
        qa("True or False: The fire engine was red.", "صح أم خطأ: كانت سيارة الإطفاء حمراء.", "True.", "صح."),
        qa("True or False: They saw the fire engine near the bank.", "صح أم خطأ: رأوا سيارة الإطفاء قرب المصرف.", "True.", "صح."),
        qa("Complete: The past simple of 'go' is ........ .", "أكمل: ماضي الفعل go هو ........ .", "went.", "went."),
        qa("Complete: The past simple of 'buy' is ........ .", "أكمل: ماضي الفعل buy هو ........ .", "bought.", "bought."),
        qa("Complete: The past simple of 'see' is ........ .", "أكمل: ماضي الفعل see هو ........ .", "saw.", "saw."),
        qa("Complete: We put our money in a ........ .", "أكمل: نضع نقودنا في ........ .", "bank.", "المصرف."),
        qa("Complete: You buy shoes from a ........ .", "أكمل: تشتري الأحذية من ........ .", "shoe shop.", "محل الأحذية."),
      ],
    },
  ],
  activityUnits: Array.from({ length: 8 }, (_, idx) => {
    const u = idx + 1;
    const topics = [
      ["Unit 1: Countries & Nationalities", "الوحدة 1: البلدان والجنسيات", [
        exItem("Iraq -> Iraqi | Egypt -> ........ | Italy -> ........", "Egyptian / Italian", "مصر -> مصري / إيطاليا -> إيطالي."),
        exItem("Are you from Iraq? — Yes, I ........ .", "am", "الإجابة بـ Yes, I am."),
      ]],
      ["Unit 2: Time, Routine & Animals", "الوحدة 2: الوقت والروتين والحيوانات", [
        exItem("She (get / gets) up at 6:30.", "gets", "المفرد الغائب يأخذ s."),
        exItem("A dolphin is (playful / dangerous).", "playful", "الدلفين حيوان ودود ولعوب."),
      ]],
      ["Unit 3: Sports & Free Time", "الوحدة 3: الرياضات وأوقات الفراغ", [
        exItem("play football / go swimming / do karate", "للكرات play / لـ ing نضع go / للفردية do", "قواعد أفعال الرياضة."),
      ]],
      ["Unit 4: Mid-Year Review", "الوحدة 4: مراجعة نصف السنة", [
        exItem("How (often / many) do you go swimming? — Twice a week.", "often", "للسؤال عن عدد المرات والتكرار: How often."),
      ]],
      ["Unit 5: Food, Drink & Containers", "الوحدة 5: الطعام والشراب والعبوات", [
        exItem("a bottle of water / a tin of cola / a packet of biscuits", "قنينة ماء / علبة كولا / كيس بسكويت", "أوعية الطعام."),
        exItem("There (is / are) some strawberries.", "are", "الجمع يأخذ are."),
      ]],
      ["Unit 6: In the Town & Past Simple", "الوحدة 6: في المدينة والماضي البسيط", [
        exItem("I (was / were) at the bakery yesterday.", "was", "الماضي المفرد مع I -> was."),
        exItem("Excuse me, where's the bank? — It's (next to / between) the toy shop.", "next to", "بجانب محل الألعاب."),
      ]],
      ["Unit 7: Seasons, Weather & Holidays", "الوحدة 7: الفصول والطقس والعطلات", [
        exItem("We are (go / going) to visit Erbil.", "going", "صيغة going to للمستقبل."),
      ]],
      ["Unit 8: Final Review", "الوحدة 8: المراجعة النهائية", [
        exItem("Whose bag is this? — It's (Dima / Dima's).", "Dima's", "إضافة s التملك."),
      ]],
    ][idx];
    return {
      id: `ab-p5-u${u}`,
      unitNumber: u,
      titleAr: `حل نشاط الوحدة ${u}: ${topics[1]}`,
      titleEn: topics[0],
      exercises: [{
        id: `ab-p5-u${u}-ex1`,
        lessonRef: `Unit ${u} Key Exercises`,
        pageRef: `AB Unit ${u}`,
        titleEn: topics[0],
        titleAr: topics[1],
        items: topics[2],
      }],
    };
  }),
};

export const primary4Resources = {
  ...primary4Base,
  essays: [...primary4Base.essays, ...primary4Extra.essays],
  passagesAndStories: [...primary4Base.passagesAndStories, ...primary4Extra.passagesAndStories],
  activityUnits: primary4Base.activityUnits.map((au) => {
    const extraItems = primary4Extra.activityExercisesByUnit[au.unitNumber] ?? [];
    if (!extraItems.length) return au;
    return {
      ...au,
      exercises: [
        ...au.exercises,
        {
          id: `${au.id}-ex2`,
          lessonRef: `Unit ${au.unitNumber} Comprehensive Drills`,
          pageRef: `AB Unit ${au.unitNumber} (Full)`,
          titleEn: `Unit ${au.unitNumber} Grammar, Vocab & Spelling`,
          titleAr: `تمارين القواعد والمفردات والإملاء للوحدة ${au.unitNumber}`,
          items: extraItems,
        },
      ],
    };
  }),
};

export const primary5Resources = {
  ...primary5Base,
  essays: [...primary5Base.essays, ...primary5Extra.essays],
  passagesAndStories: [...primary5Base.passagesAndStories, ...primary5Extra.passagesAndStories],
  activityUnits: primary5Base.activityUnits.map((au) => {
    const extraItems = primary5Extra.activityExercisesByUnit[au.unitNumber] ?? [];
    if (!extraItems.length) return au;
    return {
      ...au,
      exercises: [
        ...au.exercises,
        {
          id: `${au.id}-ex2`,
          lessonRef: `Unit ${au.unitNumber} Comprehensive Drills`,
          pageRef: `AB Unit ${au.unitNumber} (Full)`,
          titleEn: `Unit ${au.unitNumber} Grammar, Vocab & Spelling`,
          titleAr: `تمارين القواعد والمفردات والإملاء للوحدة ${au.unitNumber}`,
          items: extraItems,
        },
      ],
    };
  }),
};
