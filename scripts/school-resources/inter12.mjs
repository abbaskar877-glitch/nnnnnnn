import { inter1Extra, inter2Extra } from "./supplement-inter12.mjs";

const p = (en, ar) => ({ en, ar });
const qa = (qEn, qAr, aEn, aAr, noteAr = "") =>
  noteAr ? { qEn, qAr, aEn, aAr, noteAr } : { qEn, qAr, aEn, aAr };
const exItem = (promptEn, answerEn, ar) => ({ promptEn, answerEn, ar });

const inter1Base = {
  gradeId: "first-intermediate",
  essays: [
    {
      id: "essay-i1-u1",
      unitNumber: 1,
      lessonId: "i1-u1-l5",
      titleAr: "إنشاء الوحدة 1: رسالة إلى صديق عن عطلتك (A Letter to a Friend)",
      titleEn: "Write a letter/email to a friend about your holiday",
      teacherCredit: "نموذج الأول متوسط المعتمد (أسلوب أ. علاء السعداوي وأ. حسين الغرابي)",
      paragraphs: [
        p(
          "Dear Karen,\nThank you for your letter! In the holidays, I went with my family to the north of Iraq. We visited Erbil and stayed in a comfortable hotel near the mountains.",
          "عزيزتي كارين،\nشكراً على رسالتك! في العطلة، ذهبت مع عائلتي إلى شمال العراق. زرنا أربيل وأقمنا في فندق مريح قرب الجبال."
        ),
        p(
          "Every day we walked in the green valleys, took photographs of waterfalls, and ate delicious grilled fish and kebabs. In the evening, I read interesting books and played chess with my brother. In my spare time, I also like swimming and collecting stamps.\nWrite back soon!\nHuda",
          "في كل يوم كنا نمشي في الوديان الخضراء، ونلتقط صوراً للشلالات، ونأكل السمك المشوي والكباب اللذيذ. وفي المساء، قرأت كتباً ممتعة ولعبت الشطرنج مع أخي. وفي وقت فراغي أحب أيضاً السباحة وجمع الطوابع.\nاكتبي لي قريباً!\nهدى"
        ),
      ],
      tipsAr: [
        "استعمل الماضي البسيط لسرد ما فعلتِه في العطلة، والمضارع البسيط لهواياتك.",
      ],
    },
    {
      id: "essay-i1-u2",
      unitNumber: 2,
      lessonId: "i1-u2-l6",
      titleAr: "إنشاء الوحدة 2: رسالة عن عيد الفطر (Write about Eid al-Fitr)",
      titleEn: "Write a letter to a friend about Eid al-Fitr",
      teacherCredit: "نموذج الأول متوسط — الوحدة الثانية",
      paragraphs: [
        p(
          "Dear Simon,\nLet me tell you about Eid al-Fitr in Iraq. It is a joyful festival at the end of Ramadan. Before Eid, families clean their houses and buy new clothes for children.",
          "عزيزي سيمون،\nدعني أخبرك عن عيد الفطر في العراق. إنه عيد بهيج في نهاية شهر رمضان. قبل العيد، تنظف العائلات بيوتها وتشتري ملابس جديدة للأطفال."
        ),
        p(
          "On the morning of Eid, people go to the mosque to pray, and then we visit our relatives and friends, give gifts to children, and share delicious kleicha and sweets. Everyone says 'Eid Mubarak'!",
          "في صباح العيد، يذهب الناس إلى المسجد للصلاة، ثم نزور أقاربنا وأصدقاءنا ونقدم الهدايا للأطفال ونتبادل الكليجة اللذيذة والحلويات. ويقول الجميع «عيد مبارك»!"
        ),
      ],
      tipsAr: [
        "أذكر الاستعدادات قبل العيد وأنشطة صباح العيد.",
      ],
    },
    {
      id: "essay-i1-u6",
      unitNumber: 6,
      lessonId: "i1-u6-l1",
      titleAr: "إنشاء الوحدة 6: بطاقة بريدية أو وصف العراق لصديق ياباني",
      titleEn: "Write about Iraq and its seasons for Yuki",
      teacherCredit: "نموذج الأول متوسط — الوحدة السادسة",
      paragraphs: [
        p(
          "Dear Yuki,\nIraq is a beautiful country in the Middle East. Our capital is Baghdad. We have four seasons: spring is warm and lovely, summer is very hot and dry, autumn is cool, and winter is cold with rain.",
          "عزيزي يوكي،\nالعراق بلد جميل في الشرق الأوسط. عاصمتنا بغداد. لدينا أربعة فصول: الربيع دافئ وجميل، والصيف حار جداً وجاف، والخريف معتدل، والشتاء بارد وممطر."
        ),
        p(
          "When you visit Iraq, we will go to Babylon, the Marshes, and the northern mountains. You will love our hospitality and traditional food!",
          "عندما تزور العراق، سنذهب إلى بابل والأهوار والجبال الشمالية. ستحب كرم ضيافتنا وطعامنا التقليدي!"
        ),
      ],
      tipsAr: [
        "صف الفصول الأربعة وأهم المعالم السياحية في العراق.",
      ],
    },
  ],
  passagesAndStories: [
    {
      id: "ps-i1-australia",
      kind: "passage",
      unitNumber: 1,
      lessonId: "i1-u1-l5",
      titleAr: "قطعة رسالة من أستراليا — كارين (A Letter from Australia)",
      titleEn: "A Letter from Australia — Karen",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً حرفياً للأول متوسط",
      paragraphs: [
        p(
          "19 Harbour Street, Sydney, Australia.\nDear Halla, Are you back at school now? I went back last week after a wonderful holiday. I went camping with my family and we stayed for two weeks near the sea. We swam every day and went fishing with Dad.",
          "19 شارع الميناء، سيدني، أستراليا.\nعزيزتي هالة، هل عدتِ إلى المدرسة الآن؟ عدتُ الأسبوع الماضي بعد عطلة رائعة. ذهبتُ للتخييم مع عائلتي وأقمنا أسبوعين قرب البحر. كنا نسبح كل يوم ونذهب للصيد مع أبي."
        ),
        p(
          "In my spare time, I love collecting photographs of countries around the world. I don't have any photos of Iraq yet—please can you send me some? What did you do in your holidays, and what do you like doing in your spare time? Write soon! Yours, Karen.",
          "في وقت فراغي، أحب جمع صور البلدان حول العالم. لا أملك أي صور للعراق بعد — هل يمكنكِ إرسال بعض الصور لي من فضلك؟ ماذا فعلتِ في عطلتك وماذا تحبين أن تفعلي في وقت فراغك؟ اكتبي قريباً! المخلصة، كارين."
        ),
      ],
      bookletQAs: [
        qa("Where is Karen from?", "من أين كارين؟", "She is from Sydney, Australia.", "من سيدني، أستراليا."),
        qa("Who is Karen writing to?", "لمن تكتب كارين؟", "To her Iraqi friend Halla.", "لصديقتها العراقية هالة."),
        qa("When did Karen go back to school?", "متى عادت كارين للمدرسة؟", "Last week.", "الأسبوع الماضي."),
        qa("Where did Karen go in her holiday?", "أين ذهبت كارين في عطلتها؟", "She went camping with her family.", "ذهبت للتخييم مع عائلتها."),
        qa("How long did they stay camping?", "كم مكثوا في التخييم؟", "For two weeks.", "أسبوعين."),
        qa("What did Karen do every day during the camp?", "ماذا فعلت كارين كل يوم بالتخييم؟", "She swam every day and went fishing with her dad.", "سبحت يومياً وذهبت لصيد السمك مع أبيها."),
        qa("What does Karen like doing in her spare time?", "ماذا تحب كارين فعله في وقت فراغها؟", "Collecting photographs of countries around the world.", "جمع صور البلدان حول العالم."),
        qa("What did Karen ask Halla to send her?", "ماذا طلبت كارين من هالة أن ترسل لها؟", "Some photographs of Iraq.", "بعض الصور للعراق."),
        qa("What is Karen's street address?", "ما عنوان شارع كارين؟", "19 Harbour Street, Sydney.", "19 شارع الميناء، سيدني."),
        qa("Does Karen have any photos of Iraq?", "هل لدى كارين صور للعراق؟", "No, she doesn't have any yet.", "لا، ليس لديها بعد."),
        qa("True or False: Karen lives in Baghdad.", "صح أم خطأ: تعيش كارين في بغداد.", "False. She lives in Sydney, Australia.", "خطأ. تعيش في سيدني، أستراليا."),
        qa("True or False: Karen went camping for two weeks.", "صح أم خطأ: خيمت كارين لأسبوعين.", "True.", "صح."),
        qa("True or False: Karen hates swimming.", "صح أم خطأ: تكره كارين السباحة.", "False. She swam every day.", "خطأ. سبحت كل يوم."),
        qa("True or False: Karen collects stamps from Iraq.", "صح أم خطأ: تجمع كارين الطوابع.", "False. She collects photographs of countries.", "خطأ. تجمع صور البلدان."),
        qa("True or False: Karen went fishing with her father.", "صح أم خطأ: ذهبت للصيد مع والدها.", "True.", "صح."),
        qa("True or False: Karen asked Halla about her holidays.", "صح أم خطأ: سألت كارين هالة عن عطلتها.", "True.", "صح."),
        qa("Complete: Karen's letter came from ........ .", "أكمل: جاءت رسالة كارين من ........ .", "Australia.", "أستراليا."),
        qa("Complete: They stayed near the ........ .", "أكمل: أقاموا قرب ........ .", "sea.", "البحر."),
        qa("How did Karen end her letter?", "كيف ختمت كارين رسالتها؟", "Write soon! Yours, Karen.", "اكتبي قريباً! المخلصة كارين."),
        qa("What is the difference between 'spare time' and 'holiday'?", "ما الفرق بين وقت الفراغ والعطلة؟", "Spare time is daily free time; a holiday is a longer break from school/work.", "وقت الفراغ هو الوقت الحر اليومي، والعطلة إجازة طويلة."),
      ],
    },
    {
      id: "ps-i1-stories",
      kind: "story",
      unitNumber: 8,
      lessonId: "i1-u8-l2",
      titleAr: "موسوعة قصص الأول متوسط (The Swift, The Bear & Danger at Sea)",
      titleEn: "Story Time: The Bird Watcher, The Swift, The Bear & Danger at Sea",
      teacherCredit: "ملخص القصص الكامل + 20 سؤالاً وجواباً حرفياً للأول متوسط",
      paragraphs: [
        p(
          "1) The Swift (طارق والسمامة): Tariq finds an injured swift near his home in Iraq. He puts it in a cardboard box, feeds it insects and water gently until its wing heals, and then releases it back to the sky.\n2) The Bear That Wasn't (الدب): A bear wakes up from winter hibernation to find a big factory built over his cave! Everyone calls him a silly man in a fur coat who needs to shave and work, until he proves he is truly a bear.",
          "1) طائر السمامة: يجد طارق طائر سمامة جريحاً قرب منزله في العراق، فيضعه في صندوق كرتوني ويطعمه الحشرات والماء بلطف حتى يُشفى جناحه ثم يطلقه للسماء.\n2) الدب الذي لم يكن دباً: يستيقظ دب من سباته الشتوي ليجد مصنعاً كبيراً مبنياً فوق كهفه! ويظنه العمال رجلاً في معطف فرو يحتاج للحلاقة والعمل حتى يثبت أنه دب حقيقي."
        ),
        p(
          "3) Danger at Sea (خطر في البحر): Dave and Tom go fishing in a small boat in Scotland. Suddenly, thick fog covers the sea and their engine stops! They blow a whistle and shine a torch until a rescue boat hears them and saves them safely.",
          "3) خطر في البحر: يذهب ديف وتوم لصيد السمك في قارب صغير باسكتلندا. وفجأة يغطي ضباب كثيف البحر ويتعطل المحرك! فينفخان في الصافرة ويضيئان المصباح حتى يسمعهما قارب الإنقاذ وينقذهما بأمان."
        ),
      ],
      bookletQAs: [
        qa("What kind of bird did Tariq find?", "أي نوع من الطيور وجده طارق؟", "An injured swift.", "طائر سمامة جريح."),
        qa("What did Tariq put the swift in?", "أين وضع طارق الطائر؟", "In a cardboard box.", "في صندوق كرتوني."),
        qa("What did Tariq feed the swift?", "ماذا أطعم طارق الطائر؟", "Insects and drops of water.", "حشرات وقطرات ماء."),
        qa("What happened when the swift's wing healed?", "ماذا حدث عندما شفي جناح الطائر؟", "Tariq released it back into the sky.", "أطلقه طارق ليعود إلى السماء."),
        qa("Where did the bear sleep all winter?", "أين نام الدب طوال الشتاء؟", "Inside his cave.", "في كهفه."),
        qa("What did the bear find when he woke up in spring?", "ماذا وجد الدب عندما استيقظ في الربيع؟", "A huge factory built over his cave.", "مصنعاً ضخماً مبنياً فوق كهفه."),
        qa("What did the foreman and managers think the bear was?", "ماذا ظن المشرفون والمدراء أن الدب يكون؟", "A silly man in a fur coat who needed a shave.", "رجلاً أحمق يرتدي معطف فرو ويحتاج للحلاقة."),
        qa("How did the bear prove his identity?", "كيف أثبت الدب هويته؟", "He went back to the zoo/circus bears and finally returned to sleep in a tree like a real bear.", "ذهب عند الدببة في الحديقة والسيرك ثم عاد للنوم في شجرة كدب حقيقي."),
        qa("Where did Dave and Tom go fishing?", "أين ذهب ديف وتوم للصيد؟", "At sea in Scotland.", "في البحر باسكتلندا."),
        qa("What two dangers did Dave and Tom face at sea?", "ما الخطران اللذان واجهاهما في البحر؟", "Thick fog covered the sea and their boat engine stopped.", "ضباب كثيف وتعطل محرك القارب."),
        qa("What tools did Dave and Tom use to get rescued?", "ما الأداتان اللتان استخدمهما للإنقاذ؟", "A whistle and a torch.", "صافرة ومصباح يدوي."),
        qa("Who rescued Dave and Tom?", "من أنقذ ديف وتوم؟", "A coastguard / rescue boat.", "قارب الإنقاذ وخفر السواحل."),
        qa("What is a 'bird watcher' like Muna?", "من هو مراقب الطيور مثل منى؟", "Someone who watches and photographs wild birds in nature (e.g. Shatt al-Arab).", "شخص يراقب ويصور الطيور البرية في الطبيعة."),
        qa("What equipment does a bird watcher need?", "ما المعدات التي يحتاجها مراقب الطيور؟", "Binoculars and a camera.", "منظار وكاميرا."),
        qa("True or False: Swifts can sleep while flying.", "صح أم خطأ: تستطيع طيور السمامة النوم أثناء الطيران.", "True.", "صح."),
        qa("True or False: Dave and Tom fell asleep and didn't call for help.", "صح أم خطأ: نام ديف وتوم ولم يطلبا النجدة.", "False. They blew a whistle and shone a torch.", "خطأ. استخدما الصافرة والمصباح."),
        qa("True or False: The factory workers immediately believed the bear was an animal.", "صح أم خطأ: صدّق العمال فوراً أنه دب.", "False. They thought he was a worker in a fur coat.", "خطأ. ظنوه عاملاً بمعطف فرو."),
        qa("Complete: Tariq cared for the swift until its ........ healed.", "أكمل: اعتنى طارق بالطائر حتى شُفي ........ .", "wing.", "جناحه."),
        qa("Complete: In 'Danger at Sea', the sea was covered in thick ........ .", "أكمل: غطى البحر ........ كثيف.", "fog.", "ضباب."),
        qa("What lesson do we learn from 'Danger at Sea'?", "ما الدرس من قصة خطر في البحر؟", "Always carry safety gear (lifejacket, whistle, torch, compass) at sea.", "احمل دائماً أدوات السلامة في البحر."),
      ],
    },
  ],
  activityUnits: Array.from({ length: 8 }, (_, idx) => {
    const u = idx + 1;
    const items = [
      [exItem("I (go / went) swimming yesterday.", "went", "الماضي من go."), exItem("Is this book (your / yours)?", "yours", "ضمير تملك بالنهاية.")],
      [exItem("It (will / is) rain tomorrow.", "will", "توقع بالطقس."), exItem("January, February, March, April...", "الأشهر الأربعة الأولى", "أسماء الأشهر.")],
      [exItem("I have (just / yet) finished my homework.", "just", "بعد have وقبل V3."), exItem("She walks (quick / quickly).", "quickly", "ظرف حال ينتهي بـ ly.")],
      [exItem("Have you (ever / never) been to Spain?", "ever", "في السؤال."), exItem("They didn't (saw / see) the bird.", "see", "بعد didn't فعل مجرد.")],
      [exItem("Iraq is (big / bigger) than Bahrain.", "bigger", "مقارنة بين بلدين."), exItem("Mount Everest is the (higher / highest) mountain.", "highest", "تفضيل بـ the.")],
      [exItem("Yuki is going to (visit / visiting) Iraq.", "visit", "بعد going to مصدر مجرد."), exItem("Chopsticks are used in ........ .", "Japan", "اليابان.")],
      [exItem("If you touch hot glass, you (burn / will burn) yourself.", "will burn", "شرطية أولى."), exItem("Don't play with ........ .", "matches / knives", "أعواد الثقاب / السكاكين.")],
      [exItem("Punctuate: did tariq help the swift yes he did", "Did Tariq help the swift? Yes, he did.", "التنقيط الكامل.")],
    ][idx];
    return {
      id: `ab-i1-u${u}`,
      unitNumber: u,
      titleAr: `حل نشاط الوحدة ${u} — الأول متوسط`,
      titleEn: `Unit ${u} Activity Book Solutions`,
      exercises: [{ id: `ab-i1-u${u}-ex1`, lessonRef: `Unit ${u}`, pageRef: `AB Unit ${u}`, titleEn: `Unit ${u} Practice`, titleAr: `تمارين الوحدة ${u}`, items }],
    };
  }),
};

const inter2Base = {
  gradeId: "second-intermediate",
  essays: [
    {
      id: "essay-i2-u1",
      unitNumber: 1,
      lessonId: "i2-u1-l4",
      titleAr: "إنشاء الوحدة 1: كتابة عن موقف محرج (An Embarrassing Moment)",
      titleEn: "Write a paragraph about your most embarrassing moment",
      teacherCredit: "نموذج الثاني متوسط المعتمد",
      paragraphs: [
        p(
          "Last Friday, I went to a big shopping mall with my father. While we were walking near the mirror shop, I saw someone waving at me, so I smiled and waved back cheerfully.",
          "الجمعة الماضية، ذهبت إلى مول كبير للتسوق مع والدي. وبينما كنا نمشي قرب محل للمرايا، رأيت شخصاً يلوّح لي، فابتسمت ولوحت له بحماس."
        ),
        p(
          "Suddenly, I walked straight into a huge glass door! There was no other person—it was my own reflection in the glass! Everybody around me started laughing, and my face turned bright red. It was the most embarrassing moment of my life!",
          "وفجأة، اصطدمت مباشرة بباب زجاجي ضخم! لم يكن هناك شخص آخر — بل كان انعكاسي أنا في الزجاج! وبدأ كل من حولي بالضحك، واحمرّ وجهي خجلاً. لقد كان أكثر موقف محرج في حياتي!"
        ),
      ],
      tipsAr: ["استخدم الماضي البسيط والماضي المستمر مع صفات المشاعر مثل embarrassed."],
    },
    {
      id: "essay-i2-u6",
      unitNumber: 6,
      lessonId: "i2-u6-l3",
      titleAr: "إنشاء الوحدة 6: خطتي المهنية للمستقبل (My Future Career Plan)",
      titleEn: "Write about your future career plan",
      teacherCredit: "نموذج الثاني متوسط — الوحدة السادسة",
      paragraphs: [
        p(
          "I am a student in the second intermediate class. At school, I am very interested in Science and English, and I enjoy helping people solve problems.",
          "أنا طالب في الصف الثاني متوسط. وفي المدرسة، أهتم كثيراً بالعلوم والإنجليزية، وأستمتع بمساعدة الناس على حل المشكلات."
        ),
        p(
          "When I leave school, I am going to study Medicine at Baghdad University because I want to be a doctor. I will work hard to pass all my exams so I can treat sick people and help my community.",
          "عندما أنهي المدرسة، سأدرس الطب في جامعة بغداد لأنني أريد أن أصبح طبيباً. سأعمل بجد لأنجح في جميع امتحاناتي كي أتمكن من علاج المرضى وخدمة مجتمعي."
        ),
      ],
      tipsAr: ["اذكر المواد التي تحبها، تخصصك الجامعي المستقبلي، وهدفك باستخدام going to و will."],
    },
  ],
  passagesAndStories: [
    {
      id: "ps-i2-stories",
      kind: "story",
      unitNumber: 8,
      lessonId: "i2-u8-l2",
      titleAr: "موسوعة قصص الثاني متوسط (Bob & Basim, Jalal's Story, Jad & Johnny)",
      titleEn: "Story Time: Bob & Basim, Jalal's Story & Jad & Johnny",
      teacherCredit: "الملخصات الكاملة + 20 سؤالاً وجواباً حرفياً للثاني متوسط",
      paragraphs: [
        p(
          "1) Bob & Basim: Bob from Britain and Basim from Iraq meet at a Youth Camp in Australia. On the plane, Bob loses his suitcase by mistake! At the camp, Bob accidentally steps on an ant-hill, gets scared by a giant spider, and ruins his breakfast eggs, yet they remain best friends.\n2) Jalal's Story: Jalal complains about looking after his little brother Ibrahim for an hour. When Ibrahim says 'I feel sick' after eating a bad snack, Jalal thinks he is joking—until Ibrahim actually has to go to hospital! Jalal learns never to ignore someone's pain.",
          "1) بوب وباسم: يلتقي بوب من بريطانيا وباسم من العراق في مخيم شباب في أستراليا. على الطائرة يفقد بوب حقيبته بالخطأ! وفي المخيم يدوس على تل نمل ويفزع من عنكبوت ويُفسد الفطور، لكنهما يبقيان أعز صديقين.\n2) قصة جلال: يتذمر جلال من رعاية أخيه الصغير إبراهيم لساعة. وعندما يقول إبراهيم «أشعر بالمرض»، يظن جلال أنه يمزح حتى يُنقل إبراهيم للمستشفى! فيتعلم جلال ألا يتجاهل ألم الآخرين."
        ),
        p(
          "3) Jad & Johnny: Jad and Johnny travel across Iraq and Europe as young school reporters writing for their magazine—visiting Stonehenge, Venice, Munich, and Baghdad while learning about history, friendship, and teamwork.",
          "3) جاد وجوني: يسافر جاد وجوني عبر العراق وأوروبا كمراسلين شابين لمجلة المدرسة، ويزوران ستونهنج والبندقية وميونخ وبغداد ويتعلمان عن التاريخ والصداقة والعمل الجماعي."
        ),
      ],
      bookletQAs: [
        qa("Where are Bob and Basim from?", "من أين بوب وباسم؟", "Bob is from Britain and Basim is from Iraq.", "بوب من بريطانيا وباسم من العراق."),
        qa("Where did Bob and Basim go for the Youth Camp?", "أين ذهب بوب وباسم لمخيم الشباب؟", "To Australia.", "إلى أستراليا."),
        qa("What happened to Bob's suitcase at the airport?", "ماذا حدث لحقيبة بوب في المطار؟", "He picked up the wrong suitcase (an old lady's suitcase) by mistake.", "أخذ حقيبة خاطئة بالخطأ."),
        qa("Why was Bob shouting in the forest?", "لماذا صرخ بوب في الغابة؟", "Because he stood on an ant-hill.", "لأنه وقف على تل نمل."),
        qa("What did Bob drop on the eggs at breakfast?", "ماذا أسقط بوب على البيض؟", "He dropped salt / ruined the eggs while cooking.", "أفسد البيض بالخطأ."),
        qa("Who is Jalal's younger brother?", "من هو أخو جلال الأصغر؟", "Ibrahim.", "إبراهيم."),
        qa("Why did Jalal have to stay with Ibrahim?", "لماذا اضطر جلال للبقاء مع إبراهيم؟", "Because their parents went out for an hour.", "لأن والديهما خرجا لمدة ساعة."),
        qa("Why didn't Jalal believe Ibrahim when he said 'I feel sick'?", "لماذا لم يصدق جلال إبراهيم عندما قال إنه مريض؟", "Because Ibrahim often played tricks and pretended to be sick.", "لأن إبراهيم كان يمازحه ويتظاهر بالمرض غالباً."),
        qa("What happened to Ibrahim in the end?", "ماذا حدث لإبراهيم في النهاية؟", "He was really sick and had to go to hospital.", "كان مريضاً حقاً ونُقل إلى المستشفى."),
        qa("What lesson did Jalal learn?", "ما الدرس الذي تعلمه جلال؟", "Never ignore someone when they say they are in pain.", "ألا يتجاهل أحداً عندما يشكو من ألم."),
        qa("Who are Jad and Johnny?", "من هما جاد وجوني؟", "Two school magazine reporters travelling and writing articles.", "مراسلا مجلة المدرسة اللذان يسافران ويكتبان المقالات."),
        qa("Where did Jad and Johnny travel?", "إلى أين سافر جاد وجوني؟", "Across Europe (London, Stonehenge, Munich, Venice) and Iraq.", "عبر أوروبا والعراق."),
        qa("True or False: Bob and Basim went to a camp in Canada.", "صح أم خطأ: ذهب بوب وباسم إلى مخيم في كندا.", "False. In Australia.", "خطأ. في أستراليا."),
        qa("True or False: Ibrahim is Jalal's older brother.", "صح أم خطأ: إبراهيم هو أخو جلال الأكبر.", "False. He is Jalal's younger brother.", "خطأ. أخوه الأصغر."),
        qa("True or False: Jalal felt sorry after his brother went to hospital.", "صح أم خطأ: شعر جلال بالندم بعد نقل أخيه للمستشفى.", "True.", "صح."),
        qa("True or False: Bob always has funny accidents.", "صح أم خطأ: يقع بوب دائماً في مواقف طريفة.", "True.", "صح."),
        qa("Complete: Basim is from ........ and Bob is from ........ .", "أكمل: باسم من ........ وبوب من ........ .", "Iraq; Britain.", "العراق؛ بريطانيا."),
        qa("Complete: Jalal looked after Ibrahim for ........ .", "أكمل: اعتنى جلال بإبراهيم لمدة ........ .", "an hour.", "ساعة واحدة."),
        qa("Complete: Jad and Johnny wrote articles for their ........ .", "أكمل: كتب جاد وجوني مقالات لـ ........ .", "school magazine.", "مجلة المدرسة."),
        qa("Why are school magazines useful for students?", "لماذا تفيد المجلات المدرسية الطلبة؟", "They improve writing, teamwork, and creativity.", "تطور الكتابة والعمل الجماعي والإبداع."),
      ],
    },
  ],
  activityUnits: Array.from({ length: 8 }, (_, idx) => {
    const u = idx + 1;
    const items = [
      [exItem("How about (go / going) to the school magazine office?", "going", "بعد How about يأتي ing."), exItem("I have lived here (since / for) 2018.", "since", "سنة محددة -> since.")],
      [exItem("You shouldn't eat too (many / much) sugar.", "much", "السكر غير معدود."), exItem("I have a headache -> You (should / shouldn't) rest.", "should", "نصيحة إيجابية.")],
      [exItem("She (used to / use to) play tennis.", "used to", "إثبات العادة بالماضي."), exItem("He didn't (used to / use to) swim.", "use to", "تحذف d بعد didn't.")],
      [exItem("Match: sports centre / swimming pool / athletics track", "مركز رياضي / مسبح / مضمار ألعاب قوى", "مفردات الرياضة.")],
      [exItem("Letters (deliver / are delivered) by postmen.", "are delivered", "مبني للمجهول للجمع."), exItem("Dictionary guide words: alphabet order", "الترتيب الأبجدي", "مهارة القاموس.")],
      [exItem("I (am going to / will) study engineering next year. (Plan)", "am going to", "خطة مستقبلية."), exItem("Career plan needs qualifications and skills.", "المؤهلات والمهارات", "خطة المهنة.")],
      [exItem("We (must / mustn't) pollute rivers.", "mustn't", "منع التلوث."), exItem("Newspaper headline style drops articles like 'the/a'.", "حذف الأدوات بالعناوين", "أسلوب العناوين الصحفية.")],
      [exItem("Punctuate: jalal said i feel terrible", "Jalal said, 'I feel terrible.'", "علامات التنصيص والتكبير.")],
    ][idx];
    return {
      id: `ab-i2-u${u}`,
      unitNumber: u,
      titleAr: `حل نشاط الوحدة ${u} — الثاني متوسط`,
      titleEn: `Unit ${u} Activity Book Solutions`,
      exercises: [{ id: `ab-i2-u${u}-ex1`, lessonRef: `Unit ${u}`, pageRef: `AB Unit ${u}`, titleEn: `Unit ${u} Practice`, titleAr: `تمارين الوحدة ${u}`, items }],
    };
  }),
};

export const inter1Resources = {
  ...inter1Base,
  essays: [...inter1Base.essays, ...inter1Extra.essays],
  passagesAndStories: [
    ...inter1Base.passagesAndStories.filter((ps) => ps.id !== "ps-i1-stories"),
    ...inter1Extra.passagesAndStories,
  ],
  activityUnits: inter1Base.activityUnits.map((au) => {
    const extraItems = inter1Extra.activityExercisesByUnit[au.unitNumber] ?? [];
    if (!extraItems.length) return au;
    return {
      ...au,
      exercises: [
        ...au.exercises,
        {
          id: `${au.id}-ex2`,
          lessonRef: `Unit ${au.unitNumber} Comprehensive Drills`,
          pageRef: `AB Unit ${au.unitNumber} (Full)`,
          titleEn: `Unit ${au.unitNumber} Grammar, Vocab & Writing`,
          titleAr: `تمارين القواعد والمفردات والكتابة للوحدة ${au.unitNumber}`,
          items: extraItems,
        },
      ],
    };
  }),
};

export const inter2Resources = {
  ...inter2Base,
  essays: [...inter2Base.essays, ...inter2Extra.essays],
  passagesAndStories: [
    ...inter2Extra.passagesAndStories,
  ],
  activityUnits: inter2Base.activityUnits.map((au) => {
    const extraItems = inter2Extra.activityExercisesByUnit[au.unitNumber] ?? [];
    if (!extraItems.length) return au;
    return {
      ...au,
      exercises: [
        ...au.exercises,
        {
          id: `${au.id}-ex2`,
          lessonRef: `Unit ${au.unitNumber} Comprehensive Drills`,
          pageRef: `AB Unit ${au.unitNumber} (Full)`,
          titleEn: `Unit ${au.unitNumber} Grammar, Vocab & Writing`,
          titleAr: `تمارين القواعد والمفردات والكتابة للوحدة ${au.unitNumber}`,
          items: extraItems,
        },
      ],
    };
  }),
};
