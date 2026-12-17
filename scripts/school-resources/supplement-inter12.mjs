const p = (en, ar) => ({ en, ar });
const qa = (qEn, qAr, aEn, aAr, noteAr = "") =>
  noteAr ? { qEn, qAr, aEn, aAr, noteAr } : { qEn, qAr, aEn, aAr };
const exItem = (promptEn, answerEn, ar) => ({ promptEn, answerEn, ar });

export const inter1Extra = {
  essays: [
    {
      id: "essay-i1-u3",
      unitNumber: 3,
      lessonId: "i1-u3-l3",
      titleAr: "إنشاء الوحدة 3: قصة قصيرة أو هوايتي المفضلة (A Bird I Helped)",
      titleEn: "Write a short story about helping an animal or your hobby",
      teacherCredit: "نموذج الأول متوسط — الوحدة الثالثة",
      paragraphs: [
        p(
          "My favourite hobby is birdwatching in the countryside near our city. Last spring, I found a small injured pigeon under a tree in our garden. Its wing was hurt and it could not fly.",
          "هوايتي المفضلة هي مراقبة الطيور في الريف قرب مدينتنا. في الربيع الماضي، وجدت حمامة صغيرة مصابة تحت شجرة في حديقتنا. كان جناحها مجروحاً ولم تستطع الطيران."
        ),
        p(
          "I gently carried it home, put it inside a clean box, and gave it fresh water and seeds every day. After two weeks, the bird became strong again, so I opened the window and watched it fly happily into the sky!",
          "حملتها بلطف إلى المنزل، ووضعتها في صندوق نظيف، وأعطيتها ماءً وبذوراً كل يوم. وبعد أسبوعين أصبحت قوية مجدداً، ففتحت النافذة وشاهدتها تطير بسعادة نحو السماء!"
        ),
      ],
      tipsAr: ["استخدم ظروف الحال (gently, happily) والأفعال بالماضي البسيط."],
    },
    {
      id: "essay-i1-u5",
      unitNumber: 5,
      lessonId: "i1-u5-l1",
      titleAr: "إنشاء الوحدة 5: كتابة عن بلدك العراق أو بلد آخر (Write About a Country)",
      titleEn: "Write a paragraph about Iraq",
      teacherCredit: "نموذج الأول متوسط — الوحدة الخامسة",
      paragraphs: [
        p(
          "Iraq is a large and historic country in South-West Asia with a population of over forty million people. Its capital city is Baghdad, and the famous Tigris and Euphrates rivers run from north to south.",
          "العراق بلد كبير وعريق في جنوب غرب آسيا ويبلغ عدد سكانه أكثر من أربعين مليون نسمة. عاصمته بغداد، ويمر نهرا دجلة والفرات الشهيران من الشمال إلى الجنوب."
        ),
        p(
          "In Iraq, farmers grow dates, wheat, rice, and delicious fruits, while oil is Iraq's most important industry. Tourists love visiting ancient Babylon, Ur, and the cool mountains in Kurdistan.",
          "في العراق يزرع الفلاحون التمر والقمح والأرز والفواكه اللذيذة، بينما يعد النفط أهم صناعة في العراق. ويحب السياح زيارة بابل القديمة وأور والجبال الباردة في كردستان."
        ),
      ],
      tipsAr: ["اذكر الموقع، المساحة أو السكان، الزراعة، الصناعة، والمعالم السياحية."],
    },
    {
      id: "essay-i1-u7",
      unitNumber: 7,
      lessonId: "i1-u7-l1",
      titleAr: "إنشاء الوحدة 7: تعليمات السلامة في البيت والشارع (Safety Instructions)",
      titleEn: "Write safety instructions for younger children",
      teacherCredit: "نموذج الأول متوسط — الوحدة السابعة",
      paragraphs: [
        p(
          "Safety at home and on the street is very important for children. First, never play with matches, sharp knives, or electrical sockets, and always keep medicine in a high cupboard.",
          "السلامة في المنزل والشارع مهمة جداً للأطفال. أولاً، لا تلعب أبداً بأعواد الثقاب أو السكاكين الحادة أو المقابس الكهربائية، واحفظ الأدوية دائماً في خزانة عالية."
        ),
        p(
          "Second, when you cross the street, always use a zebra crossing and look left and right. If you ride your bike, you must wear a helmet and never ride too fast.",
          "ثانياً، عندما تعبر الشارع استخدم دائماً ممر المشاة وانظر يساراً ويميناً. وإذا ركبت دراجتك، يجب أن ترتدي خوذة ولا تقُد بسرعة مفرطة."
        ),
      ],
      tipsAr: ["استخدم صيغة الأمر المثبتة والمنفية: Always..., Never..., Don't..., You must/mustn't..."],
    },
  ],
  passagesAndStories: [
    {
      id: "ps-i1-richard",
      kind: "passage",
      unitNumber: 1,
      lessonId: "i1-u1-l2",
      titleAr: "قطعة ريتشارد في العراق (Richard in Iraq)",
      titleEn: "Richard in Iraq — Scrapbook Holiday Photos",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للأول متوسط",
      paragraphs: [
        p(
          "During the holidays, Richard visited Iraq with his family and took amazing photographs for his scrapbook. First, he went to a football match in Baghdad and thought it was really exciting! Then he visited the ancient Ziggurat of Ur—the birthplace of the Prophet Ibrahim—and thought Ur was wonderful.",
          "خلال العطلة، زار ريتشارد العراق مع عائلته والتقط صوراً مدهشة لدفتر ذكرياته. أولاً، ذهب إلى مباراة كرة قدم في بغداد ورآها مشوقة جداً! ثم زار زقورة أور القديمة — مسقط رأس النبي إبراهيم — ووجدها رائعة."
        ),
        p(
          "Richard also took a traditional mashhoof (boat) through the Marshlands in the south, where he saw water buffalo, birds, and reed houses, and climbed the high mountains of Erbil in the north. He stayed at the Citadel, visited Hatra, and bought lovely souvenirs at traditional markets!",
          "كما ركب ريتشارد المشحوف (القارب التقليدي) عبر الأهوار في الجنوب حيث شاهد الجاموس والطيور وبيوت القصب، وتسلق الجبال الشاهقة في أربيل شمالاً. وأقام قرب القلعة وزار الحضر واشترى تذكارات جميلة من الأسواق الشعبية!"
        ),
      ],
      bookletQAs: [
        qa("Who visited Iraq in Unit 1?", "من زار العراق في الوحدة 1؟", "Richard (with his family).", "ريتشارد وعائلته."),
        qa("Why did Richard take photos?", "لماذا التقط ريتشارد الصور؟", "For his holiday scrapbook.", "لدفتر ذكريات عطلته."),
        qa("What sport event did Richard watch in Baghdad?", "ما الحدث الرياضي الذي شاهده في بغداد؟", "A football match.", "مباراة كرة قدم."),
        qa("How did Richard describe the football match?", "كيف وصف ريتشارد مباراة كرة القدم؟", "Exciting / fantastic.", "مشوقة / رائعة."),
        qa("What famous ancient site did he visit in the south?", "ما الموقع الأثري الذي زاره في الجنوب؟", "Ur (the Ziggurat of Ur).", "أور (زقورة أور)."),
        qa("Who was born at Ur?", "من وُلد في أور؟", "Prophet Ibrahim (PBUH).", "النبي إبراهيم (عليه السلام)."),
        qa("What boat did Richard ride in the Marshes?", "ما القارب الذي ركبه في الأهوار؟", "A traditional mashhoof.", "المشحوف التقليدي."),
        qa("What animals did he see in the Marshes?", "ما الحيوانات التي رآها في الأهوار؟", "Water buffalo and birds (flamingos/herons).", "جاموس الماء والطيور."),
        qa("What are houses in the Marshes made of?", "مم تُصنع البيوت التقليدية في الأهوار؟", "Reeds.", "القصب."),
        qa("What ancient fortress did he see in Erbil?", "ما القلعة القديمة التي زارها في أربيل؟", "The Erbil Citadel.", "قلعة أربيل."),
        qa("Where is Hatra (Al-Hadhar)?", "أين تقع مدينة الحضر؟", "In northern Iraq (near Mosul/Nineveh).", "في شمال العراق."),
        qa("What did Richard say about Hatra?", "كيف وصف الحضر؟", "It was huge and amazing.", "عظيمة ومدهشة."),
        qa("What does 'scrapbook' mean?", "ما معنى scrapbook؟", "A book with empty pages for sticking photos and memories.", "دفتر لجمع الصور والذكريات."),
        qa("True or False: Richard hated Iraqi food and places.", "صح أم خطأ: كره ريتشارد العراق.", "False. He loved his trip.", "خطأ. أحب رحلته كثيراً."),
        qa("True or False: Ur is a modern shopping mall.", "صح أم خطأ: أور مركز تسوق حديث.", "False. It is an ancient city.", "خطأ. مدينة أثرية."),
        qa("True or False: Erbil is in the south of Iraq.", "صح أم خطأ: تقع أربيل في جنوب العراق.", "False. In the north.", "خطأ. في الشمال."),
        qa("Complete: The past of 'take' is ........ .", "أكمل: ماضي take هو ........ .", "took.", "took."),
        qa("Complete: The past of 'visit' is ........ .", "أكمل: ماضي visit هو ........ .", "visited.", "visited."),
        qa("Complete: Richard watched a football match in ........ .", "أكمل: شاهد ريتشارد مباراة في ........ .", "Baghdad.", "بغداد."),
        qa("What souvenir would you give a visitor to Iraq?", "ما التذكار الذي تهديه لزائر العراق؟", "A traditional carpet, pottery, or picture of Baghdad.", "سجادة تراثية أو فخار أو صورة لبغداد."),
      ],
    },
    {
      id: "ps-i1-birdwatcher",
      kind: "passage",
      unitNumber: 1,
      lessonId: "i1-u1-l6",
      titleAr: "قطعة مراقبة الطيور — منى في شط العرب (The Birdwatcher)",
      titleEn: "The Birdwatcher — Muna in Shatt al-Arab",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للأول متوسط",
      paragraphs: [
        p(
          "Muna lives in Basra in southern Iraq. In her spare time, she goes birdwatching near Shatt al-Arab with her father's camera and a pair of binoculars. She always sits quietly behind reeds so she does not frighten the birds.",
          "تعيش منى في البصرة جنوب العراق. وفي وقت فراغها تذهب لمراقبة الطيور قرب شط العرب مع كاميرا والدها ومنظار. تجلس دائماً بهدوء خلف القصب حتى لا تخيف الطيور."
        ),
        p(
          "One day, Muna saw a tall, white bird standing in the shallow water with long thin legs, a yellow beak, and black-and-white wings—it was a sacred ibis / heron! She took clear photographs and read in her bird book that thousands of migrating birds stop in Iraq's wetlands every winter.",
          "في أحد الأيام رأت منى طائراً أبيض طويلاً يقف في المياه الضحلة بساقين طويلتين رفيعتين ومنقار أصفر وأجنحة سوداء وبيضاء! التقطت له صوراً واضحة وقرأت في كتاب الطيور أن آلاف الطيور المهاجرة تتوقف في أهوار ومسطحات العراق كل شتاء."
        ),
      ],
      bookletQAs: [
        qa("Where does Muna live?", "أين تعيش منى؟", "In Basra, southern Iraq.", "في البصرة جنوب العراق."),
        qa("What is Muna's hobby?", "ما هواية منى؟", "Birdwatching.", "مراقبة الطيور."),
        qa("Where does Muna go birdwatching?", "أين تذهب منى لمراقبة الطيور؟", "Near Shatt al-Arab.", "قرب شط العرب."),
        qa("What two items does she take with her?", "ما الأداتان اللتان تأخذهما معها؟", "A camera and binoculars.", "كاميرا ومنظار."),
        qa("Why does Muna sit quietly?", "لماذا تجلس منى بهدوء؟", "So she does not frighten the birds.", "حتى لا تخيف الطيور."),
        qa("Whose camera did Muna borrow?", "كاميرا مَن استعارت منى؟", "Her father's camera.", "كاميرا والدها."),
        qa("What did the bird she saw look like?", "كيف كان شكل الطائر الذي رأته؟", "White with long thin legs, yellow beak, and black-and-white plumage.", "أبيض بساقين طويلتين ومنقار أصفر."),
        qa("How did Muna identify the bird?", "كيف تعرفت على نوع الطائر؟", "She checked her bird book / field guide.", "بحثت في كتاب الطيور."),
        qa("When do migrating birds visit Iraq's wetlands?", "متى تزور الطيور المهاجرة أهوار العراق؟", "Every winter.", "كل شتاء."),
        qa("Why is Shatt al-Arab great for birds?", "لماذا يعد شط العرب مناسباً للطيور؟", "It has water, fish, insects, and quiet reed beds.", "لوجود المياه والأسماك والهدوء بين القصب."),
        qa("True or False: Muna lives in northern Iraq.", "صح أم خطأ: تعيش منى في شمال العراق.", "False. She lives in Basra (south).", "خطأ. في البصرة."),
        qa("True or False: Birdwatchers shout loudly to attract birds.", "صح أم خطأ: يصرخ مراقبو الطيور لجذبها.", "False. They stay quiet.", "خطأ. يبقون هادئين."),
        qa("True or False: Binoculars help us see things far away.", "صح أم خطأ: يساعد المنظار على رؤية الأشياء البعيدة.", "True.", "صح."),
        qa("True or False: Muna took photographs of the bird.", "صح أم خطأ: التقطت منى صوراً للطائر.", "True.", "صح."),
        qa("Complete: Muna watches birds in her ........ time.", "أكمل: تراقب منى الطيور في وقت ........ .", "spare / free.", "فراغها."),
        qa("Complete: The birds live near water and ........ .", "أكمل: تعيش الطيور قرب الماء و........ .", "reeds.", "القصب."),
        qa("What adverb of frequency means 100%?", "ما ظرف التكرار الذي يعني 100%؟", "Always.", "دائماً."),
        qa("What possessive pronoun replaces 'my camera'?", "ما ضمير التملك البديل لـ my camera؟", "Mine.", "ملكـي."),
        qa("Why should we protect birds?", "لماذا يجب حماية الطيور؟", "They keep nature balanced and make the world beautiful.", "تحفظ توازن الطبيعة وتجمّل العالم."),
        qa("Give two Iraqi wetland birds.", "اذكر طائرين في أهوار العراق.", "Flamingo and heron (or pelican/swift).", "النحام ومالك الحزين."),
      ],
    },
    {
      id: "ps-i1-school-year",
      kind: "passage",
      unitNumber: 2,
      lessonId: "i1-u2-l5",
      titleAr: "قطعة العام الدراسي في بريطانيا والعراق (Simon & Yassir) وعيد الفطر",
      titleEn: "The School Year in Britain vs Iraq + Eid al-Fitr",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للأول متوسط",
      paragraphs: [
        p(
          "In a park in London, Yassir from Iraq meets Simon from England and talks about schools. In Britain, there are three terms in the school year: Autumn Term, Spring Term, and Summer Term. Students get two-week holidays at Christmas and Easter, plus a six-week holiday in summer and a one-week half-term break in the middle of each term!",
          "في أحد منتزهات لندن، يلتقي ياسر من العراق بسيمون من إنجلترا ويتحدثان عن المدارس. في بريطانيا ثلاثة فصول في العام الدراسي: فصل الخريف والربيع والصيف، ويحصل الطلبة على عطلتين لأسبوعين في الميلاد والفصح، وإجازة صيفية لستة أسابيع، وأسبوع استراحة في منتصف كل فصل!"
        ),
        p(
          "Yassir explains that Iraq's school year has two semesters (Half-Year Exam in winter and Final Exam in summer), plus special religious holidays like Eid al-Fitr and Eid al-Adha! On Eid al-Fitr, families fast during Ramadan, then celebrate by praying at the mosque, giving money to the poor, visiting relatives, and eating sweets together.",
          "ويشرح ياسر أن العام الدراسي في العراق يتكون من فصلين (امتحان نصف السنة شتاءً والنهائي صيفاً)، إضافة إلى الأعياد الدينية كعيد الفطر والأضحى! ففي عيد الفطر يصوم الناس في رمضان ثم يحتفلون بالصلاة والتصدق على الفقراء وزيارة الأقارب وتناول الحلويات."
        ),
      ],
      bookletQAs: [
        qa("Where do Yassir and Simon meet?", "أين يلتقي ياسر وسيمون؟", "In a park in London.", "في منتزه بلندن."),
        qa("How many terms are there in the British school year?", "كم فصلاً في العام الدراسي البريطاني؟", "Three terms.", "ثلاثة فصول."),
        qa("Name the three terms in Britain.", "اذكر الفصول الدراسية الثلاثة في بريطانيا.", "Autumn Term, Spring Term, Summer Term.", "فصل الخريف، الربيع، الصيف."),
        qa("How long is the summer holiday in Britain?", "كم مدة العطلة الصيفية في بريطانيا؟", "Six weeks.", "ستة أسابيع."),
        qa("What is a 'half-term' holiday?", "ما هي عطلة منتصف الفصل؟", "A one-week break in the middle of each term.", "عطلة لمدة أسبوع في منتصف كل فصل."),
        qa("How many weeks of holiday do British students have at Christmas and Easter?", "كم مدة عطلة الميلاد والفصح؟", "Two weeks each.", "أسبوعان لكل منهما."),
        qa("How many weeks of holiday does Simon get in total per year?", "كم أسبوع عطلة لدى سيمون إجمالاً بالسنة؟", "About thirteen weeks (6 + 2 + 2 + 3 half-terms).", "نحو 13 أسبوعاً."),
        qa("How does the Iraqi school year differ?", "كيف يختلف العام الدراسي في العراق؟", "Two main semesters (Half-Year and Final) + fixed religious holidays like Eid.", "فصلان رئيسيان وأعياد دينية مثل العيد."),
        qa("When is Eid al-Fitr celebrated?", "متى يُحتفل بعيد الفطر؟", "At the end of Ramadan (1st Shawwal).", "بعد انتهاء شهر رمضان المبارك."),
        qa("What do Muslims do before Eid al-Fitr?", "ماذا يفعل المسلمون قبل عيد الفطر؟", "They fast from dawn to dusk during Ramadan and give Zakat al-Fitr to the poor.", "يصومون شهر رمضان ويتصدقون على الفقراء."),
        qa("What do people do on the morning of Eid?", "ماذا يفعل الناس صباح العيد؟", "Go to the mosque to pray and say 'Eid Mubarak'.", "يصلون العيد ويقولون عيد مبارك."),
        qa("True or False: Simon is from Iraq.", "صح أم خطأ: سيمون من العراق.", "False. Simon is from England; Yassir is from Iraq.", "خطأ. سيمون من إنجلترا."),
        qa("True or False: In Britain, the summer holiday is six weeks.", "صح أم خطأ: العطلة الصيفية في بريطانيا 6 أسابيع.", "True.", "صح."),
        qa("True or False: Eid al-Fitr always falls on the same Western calendar date.", "صح أم خطأ: يصادف عيد الفطر التاريخ الميلادي ذاته كل سنة.", "False. It follows the lunar Islamic calendar.", "خطأ. يتبع التقويم الهجري القمري."),
        qa("Complete: First comes January; the second month is ........ .", "أكمل: الشهر الثاني هو ........ .", "February.", "شباط."),
        qa("Complete: How many days are in February in a leap year?", "كم يوماً في شباط في السنة الكبيسة؟", "29 days.", "29 يوماً."),
        qa("Complete: Ordinal number for 3rd -> ........ | 21st -> ........ .", "أكمل كتابة الأعداد الترتيبية.", "third / twenty-first.", "الثالث / الحادي والعشرون."),
        qa("What are the two spring months with 30 days?", "ما شهرا الربيع اللذان فيهما 30 يوماً؟", "April (and in summer June, autumn September, winter? Nov).", "أبريل (نيسان)."),
        qa("Translate 'possessive pronoun'.", "ما معنى ضمير التملك؟", "Mine, yours, his, hers, ours, theirs.", "Mine, yours, his, hers..."),
        qa("Why is Simon surprised when Yassir talks about Iraqi holidays?", "لماذا يُدهش سيمون؟", "Because Islamic holidays move to different seasons every year.", "لأن الأعياد الهجرية تدور على الفصول كل عام."),
      ],
    },
    {
      id: "ps-i1-swift",
      kind: "story",
      unitNumber: 3,
      lessonId: "i1-u3-l3",
      titleAr: "قصة طائر السمامة — طارق والطائر الجريح (The Swift)",
      titleEn: "Story Time: The Swift (Tariq's Story)",
      teacherCredit: "القصة المقررة كاملة + 20 سؤالاً وجواباً للأول متوسط",
      paragraphs: [
        p(
          "One day in Iraq, a boy called Tariq was walking home when he found a strange little bird lying quietly in the bushes. It had long curved wings, very short legs, and could not walk or fly. Tariq carefully picked it up, put it inside a cardboard box with soft cloth, and showed it to his father.",
          "في أحد الأيام بالعراق، كان فتى يدعى طارق عائداً للمنزل عندما وجد طائراً صغيراً غريباً يرقد بهدوء بين الشجيرات. كان له جناحان طويلان مقوّسان وساقان قصيرتان جداً ولم يستطع المشي أو الطيران. فحمله طارق برفق ووضعه في صندوق كرتوني مع قطعة قماش ناعمة وأراه لوالده."
        ),
        p(
          "On the internet, Tariq discovered it was a swift—an amazing bird that spends nearly all its life flying and even sleeps in the sky! Swifts eat flying insects and never land on the ground if healthy because they cannot take off from flat ground. Tariq fed it tiny insects and drops of water for a week until its wing healed. Then he carried it outside, tossed it gently up high—and watched the swift soar back into the blue sky!",
          "وعبر الإنترنت اكتشف طارق أنه طائر السمامة — طائر مدهش يقضي كل حياته تقريباً طائراً بل وينام في السماء! ويتغذى السمامة على الحشرات الطائرة ولا يهبط على الأرض وهو معافى لأنه لا يستطيع الإقلاع من أرض مستوية. فأطعمه طارق حشرات صغيرة وقطرات ماء لأسبوع حتى شُفي جناحه، ثم أخذه للخارج ورفعه برفق عالياً فشاهد السمامة يحلق عائداً للسماء الزرقاء!"
        ),
      ],
      bookletQAs: [
        qa("Where did Tariq find the injured bird?", "أين وجد طارق الطائر الجريح؟", "In the bushes near his house.", "بين الشجيرات قرب منزله."),
        qa("What kind of bird was it?", "ما نوع الطائر؟", "A swift.", "طائر السمامة."),
        qa("How did Tariq discover what bird it was?", "كيف عرف طارق نوع الطائر؟", "By looking it up on the internet.", "بالبحث على الإنترنت."),
        qa("What are a swift's wings and legs like?", "كيف يبدو جناحا وساقا طائر السمامة؟", "Long pointed wings and very short legs.", "جناحان طويلان مدببان وساقان قصيرتان جداً."),
        qa("Why couldn't the swift fly from the ground?", "لماذا لا يستطيع السمامة الإقلاع من الأرض؟", "Its legs are too short and wings too long to take off from flat ground.", "لقصر ساقيه وطول جناحيه."),
        qa("How amazing are swifts in flight?", "ما الأمر المدهش في طيران السمامة؟", "They spend almost all their lives flying—and even sleep in the air!", "تقضي حياتها طائرة وتنام في الجو!"),
        qa("What do swifts eat?", "ماذا يأكل طائر السمامة؟", "Flying insects.", "الحشرات الطائرة."),
        qa("Where did Tariq put the bird at home?", "أين وضع طارق الطائر في المنزل؟", "In a cardboard box lined with cloth.", "في صندوق كرتوني."),
        qa("What did Tariq feed the swift?", "ماذا أطعم طارق الطائر؟", "Small insects and drops of water.", "حشرات صغيرة وقطرات ماء."),
        qa("How long did Tariq care for the swift?", "كم يوماً اعتنى طارق بالطائر؟", "For about a week (or more) until its wing healed.", "لمدة أسبوع حتى شُفي جناحه."),
        qa("How did Tariq help the swift fly again?", "كيف ساعد طارق الطائر على الطيران مجدداً؟", "He went outside and threw/lifted it high into the air gently.", "رفعه عالياً في الهواء بلطف."),
        qa("How did Tariq feel when the swift flew away?", "بماذا شعر طارق عندما طار السمامة؟", "Happy yet a little sad to say goodbye.", "سعيد وفخور مع قليل من الحزن على وداعه."),
        qa("Where do swifts migrate when autumn comes?", "إلى أين يهاجر طائر السمامة؟", "To warm places (like Africa / southern regions).", "إلى المناطق الدافئة."),
        qa("True or False: Swifts can walk fast on the ground.", "صح أم خطأ: يمشي السمامة بسرعة على الأرض.", "False. They have very short legs and can barely walk.", "خطأ."),
        qa("True or False: Tariq hurt the bird with a stone.", "صح أم خطأ: آذى طارق الطائر بحجر.", "False. He rescued and cared for it.", "خطأ. أنقذه واعتنى به."),
        qa("True or False: Swifts eat seeds and bread.", "صح أم خطأ: يأكل السمامة البذور والخبز.", "False. They eat insects.", "خطأ. يأكل الحشرات."),
        qa("Complete: The cat crept ........ (quiet) towards the bird.", "أكمل بظرف حال: زحفت القطة بـ ........", "quietly.", "بهدوء."),
        qa("Complete: Tariq opened the box ........ (gentle).", "أكمل بظرف حال: فتح الصندوق بـ ........", "gently.", "بلطف."),
        qa("What irregular adverb comes from 'good'?", "ما الظرف الشاذ من كلمة good؟", "well.", "well."),
        qa("What is the moral of 'The Swift'?", "ما العبرة من قصة طائر السمامة؟", "Be kind to animals and respect wildlife.", "الرفق بالحيوان وحماية الطبيعة."),
      ],
    },
    {
      id: "ps-i1-countries",
      kind: "passage",
      unitNumber: 5,
      lessonId: "i1-u5-l1",
      titleAr: "قطعة البلدان الأربعة — الهند وعمان واليابان وفرنسا (Four Countries)",
      titleEn: "Four Countries: India, Oman, Japan & France",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للأول متوسط",
      paragraphs: [
        p(
          "1) India: A huge country with over a billion people! Agriculture is very important—farmers grow rice, tea, cotton, and spices. Visitors ride elephants, see tigers, and climb the Himalayan mountains.\n2) Oman: Not very big, with a small population, famous for its long coastline on the Arabian Sea. People catch fish and grow dates and fruit; oil is also important.",
          "1) الهند: بلد ضخم يفوق سكانه المليار! الزراعة مهمة جداً حيث يزرعون الأرز والشاي والقطن والبهارات، ويرى الزوار الفيلة والنمور وجبال الهملايا.\n2) عُمان: ليست كبيرة جداً وبسكان قليلين، تشتهر بساحلها الطويل على بحر العرب، ويصطاد الناس الأسماك ويزرعون التمور والفواكه."
        ),
        p(
          "3) Japan: Not very large, yet has a very large population! Japan is famous for modern industry—making cars, computers, robots, and trains—while tourists love old temples and Mount Fuji.\n4) France: A large country in Europe famous for shops, restaurants, museums like the Louvre, and delicious fruit, wheat, and cheese.",
          "3) اليابان: ليست واسعة جداً لكنها ذات كثافة سكانية عالية! وتشتهر بالصناعة الحديثة كالسيارات والحواسيب والروبوتات، بينما يحب السياح المعابد القديمة وجبل فوجي.\n4) فرنسا: بلد أوروبي كبير يشتهر بالمتاجر والمطاعم ومتحف اللوفر والقمح والفواكه والأجبان."
        ),
      ],
      bookletQAs: [
        qa("Which of the four countries has the biggest population?", "أي الدول الأربع أكبر من حيث السكان؟", "India.", "الهند."),
        qa("What do farmers grow in India?", "ماذا يزرع الفلاحون في الهند؟", "Rice, tea, and cotton.", "الأرز والشاي والقطن."),
        qa("What big animals live in India?", "ما الحيوانات الكبيرة في الهند؟", "Elephants and tigers.", "الفيلة والنمور."),
        qa("Why is Oman famous geographically?", "بماذا تشتهر سلطنة عُمان جغرافياً؟", "Its long coastline and traditional forts / fishing.", "بساحلها الطويل وقلاعها التاريخية وصيد السمك."),
        qa("What are Oman's main products?", "ما المنتجات الرئيسية في عُمان؟", "Oil, fish, dates, fruit, and vegetables.", "النفط والسمك والتمور والفواكه."),
        qa("Is Japan large in area or small?", "هل اليابان كبيرة المساحة أم صغيرة؟", "Not very large in area, but has a big population.", "مساحتها متوسطة/صغيرة ولكن سكانها كثر."),
        qa("What does Japan manufacture?", "ماذا تصنّع اليابان؟", "Cars, computers, and household electronics.", "السيارات والحواسيب والإلكترونيات."),
        qa("What famous mountain is in Japan?", "ما الجبل الشهير في اليابان؟", "Mount Fuji.", "جبل فوجي."),
        qa("What is France famous for?", "بماذا تشتهر فرنسا؟", "Its shops, restaurants, museums, and farming.", "بمتاجرها ومطاعمها ومتاحفها والزراعة."),
        qa("Compare Iraq and Japan in oil vs cars.", "قارن بين العراق واليابان.", "Iraq produces oil and dates; Japan makes cars and electronics.", "العراق ينتج النفط والتمور واليابان تصنع السيارات."),
        qa("True or False: Oman has a bigger population than India.", "صح أم خطأ: سكان عُمان أكثر من سكان الهند.", "False. Oman's is much smaller.", "خطأ."),
        qa("True or False: France is in Asia.", "صح أم خطأ: تقع فرنسا في آسيا.", "False. France is in Europe.", "خطأ. في أوروبا."),
        qa("True or False: Japan grows tea? Wait—Japan makes cars and computers.", "صح أم خطأ: اليابان تصنع السيارات والحواسيب.", "True.", "صح."),
        qa("True or False: Oil is important in Oman.", "صح أم خطأ: النفط مهم في عُمان.", "True.", "صح."),
        qa("Complete: Comparative of 'beautiful' is ........ .", "أكمل: صيغة المقارنة لـ beautiful هي ........ .", "more beautiful.", "أكثر جمالاً."),
        qa("Complete: Superlative of 'good' is ........ .", "أكمل: التفضيل لـ good هو ........ .", "the best.", "الأفضل."),
        qa("Complete: Comparative of 'bad' is ........ .", "أكمل: المقارنة لـ bad هي ........ .", "worse.", "أسوأ."),
        qa("What is the difference between 'been' and 'gone'?", "ما الفرق بين been و gone؟", "'Been' = went and came back; 'Gone' = went and is still there.", "been ذهب وعاد، gone ذهب ولم يعد بعد."),
        qa("Complete: Have you ........ (ever / never) visited Oman?", "أكمل السؤال: هل زرت عُمان من قبل؟", "ever.", "ever."),
        qa("Write the nationality of France, Japan, India, and Oman.", "اكتب جنسيات فرنسا واليابان والهند وعُمان.", "French, Japanese, Indian, Omani.", "فرنسي، ياباني، هندي، عُماني."),
      ],
    },
    {
      id: "ps-i1-bear",
      kind: "story",
      unitNumber: 4,
      lessonId: "i1-u4-l2",
      titleAr: "قصة الدب الذي لم يكن دباً (The Bear That Wasn't — Frank Tashlin)",
      titleEn: "Story Time: The Bear That Wasn't",
      teacherCredit: "القصة المقررة كاملة + 20 سؤالاً وجواباً للأول متوسط",
      paragraphs: [
        p(
          "In autumn, a bear goes into a cave to sleep for winter. While he is fast asleep, builders chop down the trees and build a huge factory right over his cave! When spring arrives, the bear wakes up, walks outside, and cannot see his forest—only machines and factories.",
          "في الخريف، يدخل دب إلى كهف لينام طوال الشتاء. وبينما هو غارق في النوم، يقطع البناؤون الأشجار ويبنون مصنعاً ضخماً فوق كهفه تماماً! وعندما يأتي الربيع، يستيقظ الدب ويخرج فلا يرى غابته — بل يرى آلات ومصانع فقط."
        ),
        p(
          "The foreman shouts: 'Get back to work!' The bear says, 'I'm not a man, I'm a bear!' One manager after another—even the Third Vice President and President—insists he is just a 'silly man who needs a shave and wears a fur coat'! Confused, the bear asks zoo bears and circus bears, who also reject him. Finally, cold weather returns, and the bear walks straight back to sleep in his warm cave—proving he truly IS a bear!",
          "فيصرخ رئيس العمال: «عُد إلى عملك!» فيقول الدب: «لستُ رجلاً، أنا دب!» ويصرّ المدراء واحداً تلو الآخر — حتى نائب الرئيس والرئيس — أنه مجرد «رجل أحمق يحتاج إلى حلاقة ويرتدي معطف فرو»! فيحتار الدب ويسأل دببة الحديقة والسيرك لكنها لا تعترف به، حتى يعود البرد فيمشي الدب مباشرة ليدخل كهفه الدافئ للسبات الشتوي — ليثبت أنه دب حقيقي!"
        ),
      ],
      bookletQAs: [
        qa("Who wrote 'The Bear That Wasn't'?", "من كتب قصة الدب الذي لم يكن دباً؟", "Frank Tashlin.", "فرانك تاشلين."),
        qa("Why did the bear go into the cave?", "لماذا دخل الدب إلى الكهف؟", "To sleep for the winter (hibernation).", "لينام طوال الشتاء (السبات الشتوي)."),
        qa("What happened while the bear was asleep?", "ماذا حدث بينما كان الدب نائماً؟", "Men cut down the forest and built a huge factory over his cave.", "قطع العمال الغابة وبنوا مصنعاً فوق كهفه."),
        qa("When did the bear wake up?", "متى استيقظ الدب؟", "In spring.", "في الربيع."),
        qa("What did the foreman tell the bear?", "ماذا قال المشرف للدب؟", "To get back to work!", "أن يعود إلى عمله!"),
        qa("How did the managers describe the bear?", "كيف وصف المدراء الدب؟", "A silly man who needed a shave and wore a fur coat.", "رجلاً أحمق يحتاج للحلاقة ويرتدي معطف فرو."),
        qa("Who did the bear ask after leaving the factory?", "من سأل الدب بعد مغادرة المصنع؟", "The bears at the zoo and the bears at the circus.", "دببة حديقة الحيوان ودببة السيرك."),
        qa("Why didn't the zoo bears believe him?", "لماذا لم تصدقه دببة حديقة الحيوان؟", "They said if he were a real bear, he would be behind bars with them.", "قالت لو كان دباً حقيقياً لكان خلف القضبان معها."),
        qa("Why didn't the circus bears believe him?", "لماذا لم تصدقه دببة السيرك؟", "They said real bears rode bicycles and wore funny hats.", "قالت إن الدببة الحقيقية تقود الدراجات في السيرك."),
        qa("How did the bear finally know he really was a bear?", "كيف تأكد في النهاية أنه دب حقيقي؟", "When winter returned and he instinctively slept in his warm cave.", "عندما عاد الشتاء فشعر بغريزة السبات ونام في كهفه."),
        qa("True or False: The bear stayed in the factory to work.", "صح أم خطأ: بقي الدب للعمل في المصنع.", "False. At first they forced him, then he went to search for his identity.", "خطأ."),
        qa("True or False: The forest was still there in spring.", "صح أم خطأ: كانت الغابة لا تزال موجودة في الربيع.", "False. It was replaced by a factory.", "خطأ. استُبدلت بمصنع."),
        qa("True or False: Hibernation means sleeping through winter.", "صح أم خطأ: السبات يعني النوم طوال الشتاء.", "True.", "صح."),
        qa("True or False: Nobody in the factory respected the bear's words.", "صح أم خطأ: لم يصدق أحد في المصنع كلام الدب.", "True.", "صح."),
        qa("Complete: Never doubt who you ........ even if others say differently.", "أكمل الحكمة: لا تشك أبداً في ........ .", "are.", "هويتك / من أنت."),
        qa("Complete: Opposite of winter × ........ .", "أكمل: عكس الشتاء × ........ .", "summer.", "الصيف."),
        qa("Complete: The opposite of 'remember' is ........ .", "أكمل: عكس يتذكر × ........ .", "forget.", "ينسى."),
        qa("What environmental issue does the story touch on?", "ما المشكلة البيئية التي تشير إليها القصة؟", "Cutting down forests and destroying animal habitats.", "قطع الغابات وتدمير مواطن الحيوانات."),
        qa("What does 'foreman' mean?", "ما معنى foreman؟", "The leader/supervisor of factory workers.", "مراقب / رئيس العمال."),
        qa("What is the main message of the story?", "ما الرسالة الرئيسية للقصة؟", "Know yourself and don't let big crowds convince you of a lie.", "اعرف نفسك ولا تدع الآخرين يقنعونك بعكس حقيقتك."),
      ],
    },
    {
      id: "ps-i1-yuki",
      kind: "passage",
      unitNumber: 6,
      lessonId: "i1-u6-l1",
      titleAr: "قطعة يوكي وفؤاد والعادات اليابانية (A Japanese Penfriend — Yuki & Fuad)",
      titleEn: "Yuki & Fuad Meet in Japan + Japanese Customs",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للأول متوسط",
      paragraphs: [
        p(
          "Fuad from Iraq becomes penfriends with Yuki Ono, a 13-year-old Japanese boy from Suma, who loves baseball and fishing. When Fuad travels to Tokyo with his father on a business trip, Yuki and his family meet them at the airport! Fuad recognizes Yuki by his description: short black hair and a blue suit/jacket.",
          "يصبح فؤاد من العراق صديقاً بالمراسلة ليوكي أونو، وهو فتى ياباني في الثالثة عشرة من سوما يحب البيسبول وصيد السمك. وعندما يسافر فؤاد إلى طوكيو مع والده في رحلة عمل، يستقبلهما يوكي وعائلته في المطار! ويتعرف فؤاد على يوكي من وصفه."
        ),
        p(
          "At Yuki's home, Fuad learns traditional Japanese customs: everyone takes off their shoes at the door, kneels on tatami cushions at a low table to eat raw fish and rice with chopsticks, and politely bows when greeting elders. Yuki's uncle even serves sweet fruit after dinner, and Fuad hopes Yuki will visit Iraq soon!",
          "وفي منزل يوكي، يتعلم فؤاد العادات اليابانية التقليدية: يخلع الجميع أحذيتهم عند الباب، ويجثون على وسائد التاتامي حول مائدة منخفضة لتناول السمك النيء والأرز بعيدان الأكل، وينحنون بأدب عند التحية. ويأمل فؤاد أن يزور يوكي العراق قريباً!"
        ),
      ],
      bookletQAs: [
        qa("Where is Yuki from?", "من أين يوكي؟", "From Suma, Japan.", "من سوما، اليابان."),
        qa("How old is Yuki?", "كم عمر يوكي؟", "Thirteen years old.", "13 سنة."),
        qa("What are Yuki's hobbies?", "ما هوايات يوكي؟", "Baseball and fishing (and collecting stamps).", "البيسبول وصيد السمك."),
        qa("How did Fuad get to Japan?", "كيف ذهب فؤاد إلى اليابان؟", "He flew to Tokyo with his father.", "سافر جواً إلى طوكيو مع والده."),
        qa("Why was Fuad surprised by Mr. Ono (Yuki's father)?", "لماذا تفاجأ فؤاد بالسيد أونو؟", "He was shorter/different or very friendly and wearing a traditional kimono / suit.", "بارتدائه الملابس التقليدية أو قصر قامته مقارنة بوصفه."),
        qa("What must visitors do at the front door of a Japanese house?", "ماذا يجب فعله عند باب البيت الياباني؟", "Take off their shoes.", "خلع الأحذية."),
        qa("How do Japanese people sit when eating traditional meals?", "كيف يجلسون عند تناول الطعام التقليدي؟", "They kneel on cushions on the floor around a low table.", "يجثون على وسائد حول طاولة منخفضة."),
        qa("What do Japanese people eat with?", "بماذا يأكل اليابانيون؟", "Chopsticks.", "بعيدان الأكل."),
        qa("What did Fuad find hard at first in Japan?", "ما الذي وجده فؤاد صعباً في البداية؟", "Eating with chopsticks and kneeling on the floor.", "الأكل بعيدان الطعام والجلوس على الركبتين."),
        qa("How did Fuad describe Yuki's uncle and aunt?", "كيف وصف فؤاد عم يوكي وعمته؟", "Friendly and hospitable.", "ودودين ومضيافين."),
        qa("What is a traditional Japanese robe called?", "ماذا يُسمى الزي الياباني التقليدي؟", "A kimono.", "كيمونو."),
        qa("True or False: In Japan, people wear muddy shoes inside the house.", "صح أم خطأ: يرتدي الناس الأحذية داخل البيت في اليابان.", "False. They take them off at the door.", "خطأ. يخلعونها عند الباب."),
        qa("True or False: Yuki prefers football over baseball.", "صح أم خطأ: يفضل يوكي كرة القدم على البيسبول.", "False. Baseball is very popular in Japan and Yuki loves it.", "خطأ. يحب البيسبول."),
        qa("True or False: Fuad went to Japan alone.", "صح أم خطأ: سافر فؤاد إلى اليابان وحده.", "False. With his father.", "خطأ. مع والده."),
        qa("Complete: The capital of Japan is ........ .", "أكمل: عاصمة اليابان هي ........ .", "Tokyo.", "طوكيو."),
        qa("Complete: 'Going to' expresses ........ in the future.", "أكمل: going to تعبر عن ........ بالمستقبل.", "plans / intentions.", "خطط ونوايا."),
        qa("Give the nationality of Iraq and Japan.", "ما جنسية العراق واليابان؟", "Iraqi / Japanese.", "عراقي / ياباني."),
        qa("What are 'raw fish' dishes called in Japan?", "ماذا يُسمى طبق السمك النيء باليابان؟", "Sushi / sashimi.", "سوشي."),
        qa("Translate 'penfriend'.", "ترجم penfriend.", "صديق بالمراسلة.", "صديق بالمراسلة."),
        qa("How should you greet an older person politely?", "كيف تحيي الكبار بأدب في مختلف الثقافات؟", "With respect—saying 'Hello / Nice to meet you' and smiling.", "باحترام وابتسامة."),
      ],
    },
    {
      id: "ps-i1-danger-sea",
      kind: "story",
      unitNumber: 8,
      lessonId: "i1-u8-l2",
      titleAr: "قصة خطر في البحر — ديف وتوم (Danger at Sea)",
      titleEn: "Story Time: Danger at Sea",
      teacherCredit: "القصة المقررة كاملة + 20 سؤالاً وجواباً للأول متوسط",
      paragraphs: [
        p(
          "Dave and Tom are friends living in a coastal town in Scotland. One bright morning, they decide to go fishing in Dave's small motorboat, even though the weather forecast warns of thick sea fog. Tom forgets his lifejacket at first, then Dave reminds him to always wear one!",
          "ديف وتوم صديقان يعيشان في بلدة ساحلية باسكتلندا. في صباح مشرق قررا الذهاب لصيد السمك في قارب ديف الصغير، رغم أن النشرة الجوية حذرت من ضباب بحري كثيف. ونسي توم سترة النجاة أولاً فذكّره ديف بوجوب ارتدائها دائماً!"
        ),
        p(
          "Suddenly, a dense white fog swallows the boat and they cannot see the coast. Even worse, the boat's engine stalls and runs out of petrol! Freezing and scared, Tom remembers Dave's emergency safety kit: a loud whistle, a bright torch, and a compass. They blow the whistle and flash the torch continuously until the coastguard rescue boat hears them, finds their signal, and brings them safely to shore!",
          "وفجأة، يبتلع ضباب أبيض كثيف القارب فلا يريان الساحل، والأسوأ أن المحرك يتعطل وينفد الوقود! ومع البرد والخوف يتذكر توم حقيبة الطوارئ لدى ديف: صافرة عالية ومصباح ساطع وبوصلة. فينفخان بالصافرة ويشعلان المصباح باستمرار حتى يسمعهما قارب إنقاذ خفر السواحل ويعيدهما إلى الشاطئ بأمان!"
        ),
      ],
      bookletQAs: [
        qa("Who are the two main characters?", "من هما الشخصيتان الرئيسيتان؟", "Dave and Tom.", "ديف وتوم."),
        qa("Where did Dave and Tom go?", "أين ذهب ديف وتوم؟", "Fishing at sea in Scotland.", "لصيد السمك في البحر باسكتلندا."),
        qa("How did they travel on the water?", "بماذا سافرا على الماء؟", "In a small motorboat.", "في قارب بمحرك صغير."),
        qa("What weather warning did they ignore?", "ما التحذير الجوي الذي تجاهلاه؟", "Thick sea fog.", "ضباب بحري كثيف."),
        qa("What two things went wrong at sea?", "ما المشكلتان اللتان حدثتا في البحر؟", "Thick fog covered everything, and the engine stopped (no petrol).", "ضباب كثيف وتعطل المحرك ونفاد الوقود."),
        qa("What safety equipment saved their lives?", "ما أدوات السلامة التي أنقذت حياتهما؟", "Lifejackets, a whistle, and a torch.", "سترات النجاة والصافرة والمصباح."),
        qa("Why couldn't they row back easily?", "لماذا لم يعودا للبر بسهولة؟", "They couldn't see the shore in the thick fog.", "لم يتمكنا من رؤية الشاطئ بسبب الضباب."),
        qa("Who rescued Dave and Tom?", "من أنقذ ديف وتوم؟", "The coastguard / rescue boat.", "خفر السواحل / قارب الإنقاذ."),
        qa("How did the rescue team locate them?", "كيف عثر فريق الإنقاذ عليهما؟", "By hearing the whistle and seeing the flashing torch.", "سماع الصافرة ورؤية ضوء المصباح."),
        qa("True or False: Tom wore his lifejacket immediately without being reminded.", "صح أم خطأ: ارتدى توم سترة النجاة فوراً دون تذكير.", "False. Dave reminded him.", "خطأ. ذكّره ديف."),
        qa("True or False: It was a calm, clear afternoon all day.", "صح أم خطأ: بقي الجو صحواً طوال اليوم.", "False. Thick fog arrived.", "خطأ. ظهر ضباب كثيف."),
        qa("True or False: A whistle and torch are useless in fog.", "صح أم خطأ: الصافرة والمصباح عديمتا الفائدة في الضباب.", "False. They saved their lives!", "خطأ. أنقذتا حياتهما!"),
        qa("True or False: They ran out of petrol.", "صح أم خطأ: نفد منهم الوقود.", "True.", "صح."),
        qa("Complete: If you go fishing, always check the ........ forecast.", "أكمل: افحص دائماً نشرة ........ .", "weather.", "الطقس."),
        qa("Complete: If the fog ........ (come), you will need a compass.", "أكمل الشرطية الأولى.", "comes.", "comes."),
        qa("Complete: You (must / mustn't) wear a lifejacket in a small boat.", "أكمل بالإلزام: يجب ارتداء سترة النجاة.", "must.", "must."),
        qa("Complete: They taught ........ (they) to stay calm.", "أكمل بالضمير الانعكاسي.", "themselves.", "themselves."),
        qa("What does 'coastguard' mean?", "ما معنى coastguard؟", "A service that rescues people in trouble at sea.", "خفر السواحل."),
        qa("Translate 'lifejacket' and 'compass'.", "ترجم lifejacket و compass.", "سترة نجاة و بوصلة.", "سترة نجاة وبوصلة."),
        qa("What is the moral of 'Danger at Sea'?", "ما الحكمة من قصة خطر في البحر؟", "Never ignore weather warnings and always take safety equipment.", "لا تتجاهل تحذيرات الطقس واحمل أدوات السلامة دائماً."),
      ],
    },
  ],
  activityExercisesByUnit: {
    1: [
      exItem("Complete past simple: go -> ........ | see -> ........ | eat -> ........ | buy -> ........", "went / saw / ate / bought", "تصاريف الأفعال الشاذة المهمة."),
      exItem("Order: plays / always / Tariq / tennis / on Friday", "Tariq always plays tennis on Friday.", "موقع ظرف التكرار قبل الفعل الأساسي."),
      exItem("This is (my / mine) scrapbook. That photo is (your / yours).", "my / yours", "صفة التملك قبل الاسم، وضمائر التملك في النهاية."),
    ],
    2: [
      exItem("Write the dates in words: 21st May | 3rd June", "the twenty-first of May / the third of June", "قراءة التواريخ بالإنجليزية."),
      exItem("Tomorrow it (will / is) be windy in Mosul.", "will", "توقع الطقس بـ will + مجرد."),
      exItem("February has ........ days in a normal year and ........ in a leap year.", "28 / 29", "أيام شهر شباط."),
    ],
    3: [
      exItem("I have (just / yet) cleaned my room. Have you finished (just / yet)?", "just / yet", "just مع المثبت و yet نهاية السؤال والنفي."),
      exItem("Ali has (been / gone) to Egypt. He is back in Baghdad now!", "been", "ذهب وعاد -> been."),
      exItem("Adverbs of manner: careful -> ........ | fast -> ........ | good -> ........", "carefully / fast / well", "تحويل الصفة إلى ظرف حال."),
    ],
    4: [
      exItem("Make negative: They visited Babylon yesterday.", "They didn't visit Babylon yesterday.", "النفي بـ didn't + مصدر مجرد."),
      exItem("Correct: She has never saw snow.", "She has never seen snow.", "التصريف الثالث V3 بعد has."),
    ],
    5: [
      exItem("Superlative: Iraq is (big) than Lebanon, and China has the (big) population.", "bigger / biggest", "المقارنة والتفضيل."),
      exItem("Iraq -> Iraqi | France -> ........ | Oman -> ........", "French / Omani", "الجنسيات المقررة."),
    ],
    6: [
      exItem("Use 'going to': Yuki (visit) Iraq next holiday.", "is going to visit", "المستقبل المخطط."),
      exItem("Match Japanese customs: cushions -> kneel | shoes -> take off | food -> chopsticks", "وسائد / خلع الأحذية / عيدان الأكل", "مفردات الوحدة 6."),
    ],
    7: [
      exItem("Warning: Never (play / playing) with knives.", "play", "فعل مجرد بعد Never/Don't."),
      exItem("Reflexive pronouns: he -> ........ | she -> ........ | we -> ........", "himself / herself / ourselves", "الضمائر الانعكاسية."),
      exItem("First conditional: If you touch hot water, you ........ (burn) yourself.", "will burn", "شرطية أولى."),
    ],
    8: [
      exItem("Write the opposite: safe × ........ | remember × ........ | polite × ........", "dangerous / forget / impolite", "المتضادات الشاملة."),
      exItem("Punctuate: yuki lives in japan doesn't he yes he does", "Yuki lives in Japan, doesn't he? Yes, he does.", "علامات الترقيم النهائية."),
    ],
  },
};

export const inter2Extra = {
  essays: [
    {
      id: "essay-i2-u2",
      unitNumber: 2,
      lessonId: "i2-u2-l1",
      titleAr: "إنشاء الوحدة 2: كيف تحافظ على لياقتك وصحتك (How to Keep Fit)",
      titleEn: "Write a paragraph giving advice on keeping fit and healthy",
      teacherCredit: "نموذج الثاني متوسط — الوحدة الثانية",
      paragraphs: [
        p(
          "To keep fit and healthy, you should take regular exercise every day. For example, you can walk to school, ride your bike, or play football and swim with your friends.",
          "للحفاظ على لياقتك وصحتك، يجب أن تمارس الرياضة بانتظام كل يوم. فعلى سبيل المثال، يمكنك المشي للمدرسة أو ركوب الدراجة أو لعب كرة القدم والسباحة مع أصدقائك."
        ),
        p(
          "You should also eat a balanced diet full of fresh fruit, vegetables, and water, and you shouldn't eat too many sweets or crisps or spend all day watching TV.",
          "كما ينبغي أن تتناول غذاءً متوازناً غنياً بالفواكه الطازجة والخضراوات والماء، وألا تكثر من الحلويات ورقائق البطاطا أو تقضي اليوم كله أمام التلفاز."
        ),
      ],
      tipsAr: ["استخدم should / shouldn't والكميات too much / too many."],
    },
    {
      id: "essay-i2-u3",
      unitNumber: 3,
      lessonId: "i2-u3-l1",
      titleAr: "إنشاء الوحدة 3: رياضة أرغب بممارستها (A Sport I Would Like to Do)",
      titleEn: "Write about a sport you'd like to do",
      teacherCredit: "نموذج الثاني متوسط — الوحدة الثالثة",
      paragraphs: [
        p(
          "One sport I would really like to try is swimming (or karate). I used to be afraid of deep water when I was younger, but now I want to learn how to swim fast and safely at a sports centre.",
          "إحدى الرياضات التي أود حقاً تجربتها هي السباحة (أو الكاراتيه). اعتدت أن أخاف من المياه العميقة عندما كنت أصغر سناً، لكنني الآن أريد تعلم السباحة بسرعة وأمان في المركز الرياضي."
        ),
        p(
          "Swimming builds strong muscles, keeps the heart healthy, and teaches self-confidence. If I practise twice a week with a coach, I hope to compete in school races one day!",
          "السباحة تبني عضلات قوية وتحافظ على صحة القلب وتمنح الثقة بالنفس. وإذا تدربت مرتين أسبوعياً مع مدرب، آمل أن أشارك في سباقات المدرسة يوماً ما!"
        ),
      ],
      tipsAr: ["وظف قاعدة used to للمقارنة بين الماضي والحاضر."],
    },
    {
      id: "essay-i2-u5",
      unitNumber: 5,
      lessonId: "i2-u5-l1",
      titleAr: "إنشاء الوحدة 5: طرق التواصل قديماً وحديثاً (Ways of Sending & Getting Information)",
      titleEn: "Write about ways of getting and sending information",
      teacherCredit: "نموذج الثاني متوسط — الوحدة الخامسة",
      paragraphs: [
        p(
          "In the past, sending messages was slow and difficult. People used to light signal fires on hilltops, beat drums, send carrier pigeons, or ride horses and use lighthouses for ships.",
          "في الماضي، كان إرسال الرسائل بطيئاً وصعباً. فقد اعتاد الناس إشعال نيران الإشارة على التلال، أو قرع الطبول، أو إرسال الحمام الزاجل، أو ركوب الخيل واستخدام المنارات للسفن."
        ),
        p(
          "Today, information is sent around the world in seconds! Messages can be emailed by computers or smartphones, and breaking news is broadcast via satellites, television, and newspapers.",
          "أما اليوم، فتُرسل المعلومات حول العالم في ثوانٍ! إذ يمكن إرسال الرسائل بالبريد الإلكتروني عبر الحواسيب والهواتف الذكية، وتُبث الأخبار العاجلة عبر الأقمار الصناعية والتلفاز والصحف."
        ),
      ],
      tipsAr: ["قارن بين الماضي (used to) والحاضر مستخدماً المبني للمجهول (is sent / are broadcast)."],
    },
    {
      id: "essay-i2-u7",
      unitNumber: 7,
      lessonId: "i2-u7-l1",
      titleAr: "إنشاء الوحدة 7: حماية البيئة والحيوانات المهددة بالانقراض (Saving Animals & Environment)",
      titleEn: "Write about protecting our planet and endangered animals",
      teacherCredit: "نموذج الثاني متوسط — الوحدة السابعة",
      paragraphs: [
        p(
          "Our planet faces serious environmental problems such as air pollution, global warming, and the moving desert. Because of hunting and habitat loss, wonderful animals like the golden toad, blue whale, and Arabian oryx are in danger.",
          "يواجه كوكبنا مشكلات بيئية خطيرة مثل تلوث الهواء والاحتباس الحراري وتصحر الأراضي. وبسبب الصيد الجائر وفقدان الموائل، باتت حيوانات رائعة كالعُلجوم الذهبي والحوت الأزرق والمها العربي مهددة بالخطر."
        ),
        p(
          "We must act now to save our environment. We should plant green belts of trees to stop deserts from moving, recycle paper and plastic, and stop hunting rare animals so future generations can enjoy a clean green Earth.",
          "يجب أن نتحرك الآن لإنقاذ بيئتنا. ينبغي زراعة الأحزمة الخضراء من الأشجار لوقف زحف الصحراء، وإعادة تدوير الورق والبلاستيك، ومنع صيد الحيوانات النادرة لتنعم الأجيال القادمة بأرض خضراء نظيفة."
        ),
      ],
      tipsAr: ["استخدم أفعال الإلزام must / mustn't و should."],
    },
  ],
  passagesAndStories: [
    {
      id: "ps-i2-magazine",
      kind: "passage",
      unitNumber: 1,
      lessonId: "i2-u1-l1",
      titleAr: "قطعة مجلة المدرسة ومقابلة شخصية المدينة (A School Magazine & Mr. James)",
      titleEn: "The School Magazine & Meeting a Local Personality",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للثاني متوسط",
      paragraphs: [
        p(
          "Al-Mustafa Intermediate School for Boys starts a new monthly school magazine! Mazin is the editor, Noor is the photographer, and Layla writes the puzzles and advice column ('Problem Page' by Aunt Sally). They ask students to contribute cartoons, town news, and jokes.",
          "تطلق متوسطة المصطفى للبنين مجلة مدرسية شهرية جديدة! مازن هو رئيس التحرير، ونور المصورة، وليلى تكتب الألغاز وصفحة النصائح. ويطلبون من الطلبة المساهمة بالرسوم الكاريكاتيرية وأخبار البلدة والطرائف."
        ),
        p(
          "For the first issue, the reporters interview Mr. James, who has run the famous Italian café Pizza Cabin in town for ten years! He enjoys cooking, dislikes washing up and cleaning, and wishes for more gardens in the town so children can play safely.",
          "وللعدد الأول، يجري المراسلون مقابلة مع السيد جيمس الذي يدير مقهى البيتزا الشهير في البلدة منذ عشر سنوات! وهو يستمتع بالطبخ ويكره غسل الصحون والتنظيف، ويتمنى وجود المزيد من الحدائق ليلعب الأطفال بأمان."
        ),
      ],
      bookletQAs: [
        qa("Who runs the café Pizza Cabin?", "من يدير مقهى بيتزا كابن؟", "Mr. James.", "السيد جيمس."),
        qa("How long has Mr. James worked in the café?", "كم سنة عمل السيد جيمس في المقهى؟", "For ten years.", "منذ عشر سنوات."),
        qa("How long has Mr. James lived in Ashby / the town?", "منذ متى يعيش في البلدة؟", "Since he was born.", "منذ ولادته."),
        qa("What does Mr. James enjoy doing in his free time?", "ماذا يستمتع السيد جيمس بفعله؟", "Painting and gardening (plus cooking).", "الرسم والبستنة والطبخ."),
        qa("What does Mr. James dislike doing?", "ما الذي يكره السيد جيمس فعله؟", "Cleaning, washing up, and gardening when forced (household chores).", "التنظيف وغسل الصحون."),
        qa("Why does he like the TV programme 'A Taste of the Sea'?", "لماذا يحب برنامج مذاق البحر؟", "Because he always learns something new about cooking.", "لأنه يتعلم شيئاً جديداً في الطبخ."),
        qa("What does Mr. James suggest to improve the town?", "بماذا يقترح تحسين البلدة؟", "Building a ring road and more parks/gardens.", "بناء طريق حلقي والمزيد من الحدائق."),
        qa("Why do students create a school magazine?", "لماذا ينشئ الطلبة مجلة مدرسية؟", "To share news, stories, interviews, and practise writing.", "لمشاركة الأخبار والقصص وتطوير الكتابة."),
        qa("What do 'cartoons' and 'interviews' mean?", "ماذا تعني cartoons و interviews؟", "Funny drawings / asking someone questions for an article.", "رسوم هزلية / مقابلات صحفية."),
        qa("True or False: Mr. James has worked at the café for 2 years.", "صح أم خطأ: عمل السيد جيمس سنتين.", "False. For ten years.", "خطأ. عشر سنوات."),
        qa("True or False: Mr. James hates washing up.", "صح أم خطأ: يكره غسل الصحون.", "True.", "صح."),
        qa("True or False: Present perfect uses 'since' with a period of time.", "صح أم خطأ: نستخدم since مع المدة الزمنية.", "False. 'Since' = starting point; 'For' = duration.", "خطأ. since لنقطة البداية و for للمدة."),
        qa("Complete: 'How long has he worked there?' uses Present ........ .", "أكمل الزمن المستخدم في How long.", "Perfect.", "المضارع التام."),
        qa("Complete: Why don't we ........ (start / starting) a magazine?", "أكمل صيغة الاقتراح.", "start.", "start (فعل مجرد)."),
        qa("Complete: Let's ........ (design / designing) the cover.", "أكمل صيغة الاقتراح.", "design.", "design."),
        qa("Complete: What about ........ (write / writing) a quiz?", "أكمل صيغة الاقتراح.", "writing.", "writing (-ing بعد about)."),
        qa("Put apostrophe correctly: the boys bags.", "ضع الفارزة العليا لجمع المذكر.", "the boys' bags.", "the boys' bags."),
        qa("Put apostrophe correctly: the childrens room.", "ضع الفارزة العليا للجمع الشاذ.", "the children's room.", "the children's room."),
        qa("Which adjective describes a feeling of shame? (shy / embarrassed)", "أي صفة تصف الإحراج الشديد؟", "embarrassed.", "محرَج."),
        qa("Translate 'editor' and 'reporter'.", "ترجم editor و reporter.", "محرر / رئيس تحرير و مراسل صحفي.", "محرر ومراسل صحفي."),
      ],
    },
    {
      id: "ps-i2-keep-fit",
      kind: "passage",
      unitNumber: 2,
      lessonId: "i2-u2-l1",
      titleAr: "قطعة حافظ على لياقتك والطعام الصحي (Keep Fit & Dr. Salwa)",
      titleEn: "Keep Fit, Eat Healthily & Aches and Pains",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للثاني متوسط",
      paragraphs: [
        p(
          "Fitness is very important! Unfit people cannot run or walk easily; they get out of breath very quickly and get tired soon. So you should take exercise regularly—football, basketball, swimming, cycling, and brisk walking are all great ways to get fit!",
          "اللياقة البدنية مهمة جداً! فالأشخاص غير اللائقين لا يستطيعون الجري أو المشي بسهولة، بل ينقطع نفسهم سريعاً ويتعبون فوراً. لذا يجب ممارسة التمارين بانتظام مثل كرة القدم والسلة والسباحة وركوب الدراجة والمشي السريع."
        ),
        p(
          "Dr. Salwa also talks about the Food Pyramid: eat plenty of fruit, vegetables, and whole grains; eat moderate meat, fish, eggs, and dairy; and eat only a very little fat, salt, and sugar! Too many sweets and fizzy drinks decay teeth and add unhealthy weight.",
          "وتتحدث الدكتورة سلوى أيضاً عن الهرم الغذائي: أكثر من الفواكه والخضراوات والحبوب؛ وتناول باعتدال اللحم والسمك والبيض والألبان؛ وتناول القليل جداً فقط من الدهون والملح والسكر! فكثرة الحلويات والمشروبات الغازية تسبب تسوس الأسنان وزيادة الوزن."
        ),
      ],
      bookletQAs: [
        qa("Why is it important to be fit?", "لماذا اللياقة مهمة؟", "Unfit people cannot enjoy life—they get tired and out of breath quickly.", "لأن غير اللائقين يتعبون بسرعة وينقطع نفسهم."),
        qa("Why can't unfit people run or walk easily?", "لماذا لا يجري غير اللائقين بسهولة؟", "They get tired and out of breath very fast.", "ينقطع نفسهم ويتعبون سريعاً."),
        qa("Why is exercise good for you?", "لماذا التمارين مفيدة؟", "It makes your heart and muscles strong and helps you get fit.", "تقوي القلب والعضلات وتمنحك اللياقة."),
        qa("What kinds of exercise can you find in Unit 2?", "ما أنواع الرياضة المذكورة للرشاقة؟", "Football, basketball, netball, swimming, cycling, and walking.", "كرة القدم والسلة والسباحة والدراجات والمشي."),
        qa("What should you eat lots of every day?", "ما الذي يجب أن تأكل منه كثيراً؟", "Fresh fruit and vegetables.", "الفواكه الطازجة والخضراوات."),
        qa("What foods should you only eat a little of?", "ما الأطعمة التي نقلل منها؟", "Fat, sugar, salt, crisps, and chocolate.", "الدهون والسكر والملح والحلويات."),
        qa("Why shouldn't we drink too many cola drinks?", "لماذا لا نشرب كثيراً من الكولا؟", "They have too much sugar and harm our teeth and health.", "تحتوي سكراً كثيراً وتضر الأسنان والصحة."),
        qa("What does Dr. Salwa advise for a healthy breakfast?", "بماذا تنصح د. سلوى لفطور صحي؟", "Milk/yoghurt, wholemeal bread, eggs or cheese, and fruit.", "حليب وخبز وبيض أو جبن وفاكهة."),
        qa("Which quantifier goes with 'sugar' (too many / too much)?", "أي أداة تناسب sugar؟", "too much (uncountable).", "too much لأنها غير معدودة."),
        qa("Which quantifier goes with 'biscuits' (too many / too much)?", "أي أداة تناسب biscuits؟", "too many (countable).", "too many لأنها معدودة."),
        qa("What should someone with a toothache do?", "ماذا يفعل من لديه ألم أسنان؟", "They should go to the dentist.", "يذهب لطبيب الأسنان."),
        qa("What should someone with an earache or high fever do?", "ماذا يفعل من يعاني ألم أذن أو حمى؟", "They should see a doctor and rest.", "يراجع الطبيب ويرتاح."),
        qa("True or False: Unfit people never get out of breath.", "صح أم خطأ: لا ينقطع نفس غير اللائقين أبداً.", "False.", "خطأ."),
        qa("True or False: Salt is healthy in huge amounts.", "صح أم خطأ: كثرة الملح مفيدة.", "False.", "خطأ."),
        qa("True or False: Swimming is good exercise.", "صح أم خطأ: السباحة تمرين جيد.", "True.", "صح."),
        qa("True or False: 'Crisps' is countable plural.", "صح أم خطأ: كلمة crisps معدودة جمع.", "True.", "صح."),
        qa("Complete: Eat (a little / a few) sweets only.", "أكمل: القليل من المعدود.", "a few.", "a few (لأن sweets معدود)."),
        qa("Complete: Put (a little / a few) butter on your toast.", "أكمل: القليل من غير المعدود.", "a little.", "a little (لأن butter غير معدود)."),
        qa("What does 'fit' mean?", "ما معنى كلمة fit؟", "Healthy, strong, and able to exercise well.", "لائق بدنياً وصحي."),
        qa("Which two words mean 'hurt'? (ache / pain)", "ما الكلمتان اللتان تعنيان الألم؟", "ache (like headache/stomachache) and pain.", "ache و pain."),
      ],
    },
    {
      id: "ps-i2-jalal",
      kind: "story",
      unitNumber: 2,
      lessonId: "i2-u2-l3",
      titleAr: "قصة جلال وأخوه إبراهيم (Story Time: Jalal's Story)",
      titleEn: "Story Time: Jalal's Story",
      teacherCredit: "القصة المقررة كاملة + 20 سؤالاً وجواباً للثاني متوسط",
      paragraphs: [
        p(
          "Jalal is a boy who sometimes feels annoyed when he has to look after his younger brother Ibrahim for an hour while their parents go out. One day, Ibrahim gets a stomachache after eating an out-of-date packet of crisps (or bad food) and cries, 'I feel sick! I've got a pain in my stomach!'",
          "جلال فتى ينزعج أحياناً عندما يُطلب منه الاعتناء بأخيه الأصغر إبراهيم لساعة أثناء خروج والديه. وفي أحد الأيام، أصيب إبراهيم بمغص شديد بعد أكل كيس بطاطا منتهي الصلاحية وصاح: «أشعر بالمرض! بطني يؤلمني!»"
        ),
        p(
          "Because Ibrahim often plays tricks and pretends to be ill, Jalal doesn't believe him at first and shouts at him to sit quietly! Even when Ibrahim screams louder and falls on the floor, Jalal only tells him to stop joking—until their parents rush back home and see Ibrahim in terrible pain. They hurry him straight to hospital with acute appendicitis/food poisoning! Jalal learns a lifelong lesson: always take people seriously when they say they are in pain.",
          "ولأن إبراهيم كان يمزح كثيراً ويتظاهر بالمرض، لم يصدقه جلال في البداية وصرخ عليه ليجلس! وحتى عندما زاد صراخ إبراهيم وسقط أرضاً ظنه يمزح — حتى عاد والداه مسرعين ورأيا إبراهيم يتألم بشدة فنقلاه فوراً إلى المستشفى! عندها تعلم جلال درساً مدى الحياة: صدّق الآخرين دائماً عندما يشكون من ألم."
        ),
      ],
      bookletQAs: [
        qa("Who is Jalal?", "من هو جلال؟", "An older brother asked to look after his little brother Ibrahim.", "الأخ الأكبر المكلف برعاية أخيه الصغير إبراهيم."),
        qa("Does Jalal enjoy looking after Ibrahim?", "هل يستمتع جلال برعاية إبراهيم؟", "No, he often feels annoyed about it.", "لا، كان يتذمر غالباً."),
        qa("How long did Jalal have to stay with Ibrahim?", "كم كان على جلال البقاء مع إبراهيم؟", "For one hour.", "ساعة واحدة."),
        qa("What did Ibrahim complain about?", "مم اشتكى إبراهيم؟", "A bad pain in his stomach ('I feel sick!').", "ألم شديد في بطنه."),
        qa("Why didn't Jalal believe Ibrahim?", "لماذا لم يصدقه جلال؟", "Because Ibrahim often played tricks and pretended to be ill.", "لأنه اعتاد الخداع والتظاهر بالمرض."),
        qa("What happened to Ibrahim later that day?", "ماذا حدث لإبراهيم لاحقاً؟", "He got much worse and had to go to hospital.", "ساءت حالته ونُقل إلى المستشفى."),
        qa("Did Ibrahim die in the story?", "هل مات إبراهيم؟", "No, doctors treated him and he recovered.", "لا، عالجه الأطباء وتعافى."),
        qa("Who told the story?", "من روى القصة؟", "Jalal himself (first person 'I').", "جلال نفسه."),
        qa("How did Jalal feel at the hospital?", "بماذا شعر جلال في المستشفى؟", "Very sorry, guilty, and worried about his brother.", "بالأسف الشديد والذنب والقلق."),
        qa("What lesson did Jalal learn?", "ما الدرس الذي تعلمه جلال؟", "Never ignore someone when they say they are in pain.", "لا تتجاهل أبداً من يشتكي من ألم."),
        qa("What does 'I'm not playing a trick' mean?", "ماذا تعني I'm not playing a trick؟", "I am telling the truth, not joking.", "أنا صادق ولست أمزح."),
        qa("True or False: Ibrahim is older than Jalal.", "صح أم خطأ: إبراهيم أكبر من جلال.", "False. He is Jalal's younger brother.", "خطأ. أخوه الأصغر."),
        qa("True or False: Jalal called the ambulance immediately.", "صح أم خطأ: اتصل جلال بالإسعاف فوراً.", "False. He ignored him until their parents came home.", "خطأ. تجاهله حتى عاد الوالدان."),
        qa("True or False: Ibrahim really needed to go to hospital.", "صح أم خطأ: احتاج إبراهيم فعلاً لدخول المستشفى.", "True.", "صح."),
        qa("True or False: Always check expiry dates on food packets.", "صح أم خطأ: يجب فحص تاريخ الصلاحية دائماً.", "True.", "صح."),
        qa("Complete: Ibrahim ate an out-of-date packet of ........ .", "أكمل: أكل إبراهيم كيس ........ منتهي الصلاحية.", "crisps.", "بطاطا مقرمشة."),
        qa("Complete: 'You should ........ (believe / believing) your brother.'", "أكمل النصيحة.", "believe.", "believe."),
        qa("Translate 'stomachache' and 'hurt'.", "ترجم stomachache و hurt.", "ألم المعدة / يؤلم.", "مغص / يؤلم."),
        qa("What should you do if a child has severe stomach pain?", "ماذا تفعل إذا شعر طفل بألم شديد في بطنه؟", "Tell adults immediately or call a doctor.", "أخبر الكبار فوراً أو استدعِ طبيباً."),
        qa("What is another lesson from the story?", "ما حكمة أخرى من القصة؟", "Don't cry wolf (if you lie for fun, people won't believe you later).", "لا تكذب مازحاً كي لا يفقد الناس ثقتهم بك لاحقاً."),
      ],
    },
    {
      id: "ps-i2-olympics",
      kind: "passage",
      unitNumber: 3,
      lessonId: "i2-u3-l1",
      titleAr: "قطعة الألعاب الأولمبية والرياضات والتغييرات عبر الزمن (The Olympic Games)",
      titleEn: "The Olympic Games & Sports Rules",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للثاني متوسط",
      paragraphs: [
        p(
          "The modern Olympic Games take place every four years, bringing together thousands of athletes from more than 200 countries to compete in over 28 sports! Five interlocking rings represent the five inhabited continents of the world—Africa, Asia, Europe, the Americas, and Oceania.",
          "تُقام الألعاب الأولمبية الحديثة كل أربع سنوات، وتجمع آلاف الرياضيين من أكثر من 200 دولة للتنافس في أكثر من 28 رياضة! وتمثل الحلقات الخمس المتداخلة القارات الخمس المأهولة في العالم."
        ),
        p(
          "In sports like athletics, winners receive gold (1st), silver (2nd), and bronze (3rd) medals. Remember key world records: in 2012, Usain Bolt ran the men's 100 metres in 9.63 seconds! Also notice how sports changed over time: athletes used to wear simpler clothes and compete with wooden rackets before modern carbon technology arrived.",
          "في ألعاب القوى يحصل الفائزون على ميداليات ذهبية (الأول) وفضية (الثاني) وبرونزية (الثالث). ومن الأرقام القياسية: في عام 2012 ركض أوسين بولت سباق 100 متر في 9.63 ثوانٍ! وقد تغيّرت الرياضة عبر الزمن مقارنة بما اعتاد الرياضيون فعله سابقاً."
        ),
      ],
      bookletQAs: [
        qa("How often do the Olympic Games take place?", "كل كم سنة تُقام الألعاب الأولمبية؟", "Every four years.", "كل أربع سنوات."),
        qa("How many countries take part in the modern Olympics?", "كم دولة تشارك تقريباً؟", "More than 200 countries.", "أكثر من 200 دولة."),
        qa("What do the five Olympic rings stand for?", "إلى ماذا ترمز الحلقات الأولمبية الخمس؟", "The five inhabited continents (Africa, Asia, Europe, Americas, Oceania).", "القارات الخمس المأهولة."),
        qa("What prizes are given to the top three winners?", "ما الجوائز للمراكز الثلاثة الأولى؟", "Gold medal (1st), silver medal (2nd), bronze medal (3rd).", "الذهبية والفضية والبرونزية."),
        qa("Who ran 100m in 9.63 seconds in 2012?", "من قطع 100 متر في 9.63 ثانية عام 2012؟", "Usain Bolt.", "أوسين بولت."),
        qa("Why does holding the Olympics take years to prepare?", "لماذا يستغرق الإعداد للأولمبياد سنوات؟", "Hosts must build stadiums, hotels, and transport for huge crowds.", "لبناء الملاعب والفنادق والمواصلات."),
        qa("Name three Olympic sports using 'athletics / swimming / football'.", "اذكر ثلاث رياضات أولمبية.", "Athletics (100m), swimming, and gymnastics (or football).", "ألعاب القوى والسباحة والجمباز."),
        qa("How do we read sports times like 9.63 seconds?", "كيف نقرأ الأرقام العشرية في الرياضة مثل 9.63؟", "Nine point six three seconds.", "ناين بوينت سيكس ثري."),
        qa("How do we say 2-0 in a football score?", "كيف ننطق النتيجة 2-0 في كرة القدم؟", "Two nil.", "تو نيل."),
        qa("What did women's tennis players NOT use to wear?", "ما الذي لم تكن لاعبات التنس يرتدينه قديماً؟", "Modern sports clothes (they used to wear long skirts).", "الملابس الرياضية الحديثة."),
        qa("True or False: The Olympics are held every two years (Summer).", "صح أم خطأ: يُقام الأولمبياد الصيفي كل سنتين.", "False. Every four years.", "خطأ. كل أربع سنوات."),
        qa("True or False: Second place wins the silver medal.", "صح أم خطأ: المركز الثاني يحصل على الفضية.", "True.", "صح."),
        qa("True or False: There are six rings on the Olympic flag.", "صح أم خطأ: توجد ست حلقات على العلم الأولمبي.", "False. Five rings.", "خطأ. خمس حلقات."),
        qa("True or False: Usain Bolt was an Olympic swimmer.", "صح أم خطأ: أوسين بولت سبّاح أولمبي.", "False. He was a sprinter (runner).", "خطأ. عداء سباقات سرعة."),
        qa("Complete: People ........ (used to / use to) travel by horse.", "أكمل القاعدة.", "used to.", "used to."),
        qa("Complete: Did they ........ (used to / use to) have video replays?", "أكمل السؤال.", "use to.", "use to (بدون d مع Did)."),
        qa("Complete: Athletes compete in ........ (stadium / studio).", "أكمل: يتنافس الرياضيون في ........", "stadium.", "الملعب."),
        qa("What verb goes with judo and karate?", "أي فعل يناسب الجودو والكاراتيه؟", "do.", "do."),
        qa("What is a 'world record'?", "ما معنى world record؟", "The best score, speed, or height ever achieved in the world.", "الرقم القياسي العالمي."),
        qa("Why is Olympic spirit valuable?", "ما قيمة الروح الأولمبية؟", "It promotes friendship, respect, fair play, and peace between nations.", "تعزز الصداقة واللعب النظيف والسلام."),
      ],
    },
    {
      id: "ps-i2-bob-basim",
      kind: "story",
      unitNumber: 4,
      lessonId: "i2-u4-l2",
      titleAr: "قصة بوب وباسم الكاملة (Story Time: Bob and Basim's Complete Adventures)",
      titleEn: "Story Time: Bob and Basim (Airport, Ants, Spider & Eggs)",
      teacherCredit: "القصص الأربع الكاملة + 20 سؤالاً وجواباً للثاني متوسط",
      paragraphs: [
        p(
          "1) Meeting at the Airport: Bob (from Britain) flies to Australia for the World Youth Camp and meets Basim (from Iraq). At baggage claim, Bob mistakenly picks up a rich old lady's suitcase filled with expensive makeup instead of his own clothes!\n2) The Ant-hill: At camp in the forest, Bob sits down to rest—right on top of an ant-hill! Hundreds of ants bite him and he jumps up screaming.",
          "1) في المطار: يلتقي بوب البريطاني بباسم العراقي في رحلة مخيم الشباب بأستراليا، لكن بوب يلتقط حقيبة سيدة عجوز ثرية بالخطأ بدل حقيبته!\n2) تل النمل: في الغابة يجلس بوب ليرتاح فوق تل نمل فيلدغه النمل ويقفز صارخاً!"
        ),
        p(
          "3) The Giant Spider: Bob opens his tent to find a huge hairy spider—he panics until Basim calmly reveals it is only a toy spider!\n4) Breakfast Eggs: Volunteer cooks Bob and Basim make scrambled eggs for the camp; Bob accidentally pours too much salt / drops toothpaste or flies, ruining breakfast—yet Rod laughs, and Bob & Basim remain lifelong friends!",
          "3) العنكبوت الضخم: يجد بوب عنكبوتاً ضخماً في خيمته فيرتعب حتى يكتشف أنه لعبة!\n4) بيض الفطور: يتطوع بوب وباسم لإعداد الفطور للمخيم لكن بوب يوقع شيئاً في البيض ويفسده، ومع ذلك يضحك الجميع ويبقى بوب وباسم أعز صديقين!"
        ),
      ],
      bookletQAs: [
        qa("Where did Bob and Basim meet?", "أين التقى بوب وباسم؟", "On the plane / at Baghdad & Sydney on their way to the World Youth Camp.", "على الطائرة في طريقهم لمخيم الشباب بأستراليا."),
        qa("Where are Bob and Basim from?", "ما جنسية بوب وباسم؟", "Bob is British (Britain); Basim is Iraqi (Iraq).", "بوب بريطاني وباسم عراقي."),
        qa("Whose suitcase did Bob take by mistake?", "حقيبة من أخذ بوب بالخطأ؟", "An old lady's suitcase.", "حقيبة امرأة عجوز."),
        qa("Why did Bob have to wear someone else's clothes?", "لماذا ارتدى بوب ملابس أخرى؟", "Because his real suitcase went missing at the airport.", "لأن حقيبته الحقيقية ضاعت بالمطار."),
        qa("Why did Rod (the camp leader) shout?", "لماذا صرخ رود / بوب في الغابة؟", "Bob stood/sat on an ant-hill and got bitten by ants.", "لأن بوب جلس على تل نمل فلدغه النمل."),
        qa("Who helped Bob when he was scared by a spider?", "من هدد روعه / ساعده عند العنكبوت؟", "Basim, who noticed it was a harmless plastic toy.", "باسم، حيث تبيّن أنه لعبة."),
        qa("What were Bob and Basim supposed to cook for breakfast?", "ماذا كان عليهما طبخه للفطور؟", "Scrambled eggs.", "البيض المخفوق."),
        qa("Why couldn't everyone eat the eggs Bob made?", "لماذا لم يأكل الجميع البيض؟", "Because Bob accidentally ruined them (dropped toothpaste / ants / too much salt).", "لأن بوب أفسده بالخطأ."),
        qa("Did Bob get angry when things went wrong?", "هل غضب بوب كثيراً أم بقي مرحاً؟", "He got embarrassed, then laughed with his friends.", "خجل ثم تقبل الأمر بروح مرحة."),
        qa("What was the name of the camp leader?", "ما اسم قائد المخيم؟", "Rod.", "رود."),
        qa("True or False: Basim is from Britain.", "صح أم خطأ: باسم من بريطانيا.", "False. Basim is from Iraq.", "خطأ. من العراق."),
        qa("True or False: Bob found his passport in the old lady's bag.", "صح أم خطأ: وجد جوازه في حقيبة السيدة.", "False. Her clothes and makeup.", "خطأ."),
        qa("True or False: The giant spider bit Bob.", "صح أم خطأ: عض العنكبوت الضخم بوب.", "False. It was a toy.", "خطأ. كان لعبة."),
        qa("True or False: Bob and Basim shared great adventures in Australia.", "صح أم خطأ: خاض بوب وباسم مغامرات ممتعة بأستراليا.", "True.", "صح."),
        qa("Complete: 'Ant-hill' is a home built by ........ .", "أكمل: تل النمل يبنيه ........ .", "ants.", "النمل."),
        qa("Complete: Bob's clothes were in the ........ suitcase.", "أكمل: كانت ملابس بوب في الحقيبة ........ .", "other / old lady's luggage swap.", "الأخرى / المفقودة."),
        qa("How do youth camps help teenagers?", "كيف تفيد مخيمات الشباب؟", "You meet international friends, learn teamwork, and build confidence.", "تصنع صداقات وتعلم العمل الجماعي."),
        qa("Give an adjective describing Bob.", "أعطِ صفة تصف شخصية بوب.", "Clumsy / funny / friendly.", "طريف وودود وكثير المقالب."),
        qa("Translate 'suitcase' and 'adventure'.", "ترجم suitcase و adventure.", "حقيبة سفر و مغامرة.", "حقيبة سفر ومغامرة."),
        qa("What makes Bob and Basim good friends?", "ما سر صداقة بوب وباسم؟", "Patience, humour, and helping each other in funny disasters.", "الصبر والفكاهة ومساعدة بعضهما."),
      ],
    },
    {
      id: "ps-i2-communication",
      kind: "passage",
      unitNumber: 5,
      lessonId: "i2-u5-l1",
      titleAr: "قطعة طرق التواصل والاختراعات العظيمة (Communicating & Great Inventions)",
      titleEn: "Ways of Communicating + Bell, Marconi & Baird",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للثاني متوسط",
      paragraphs: [
        p(
          "In the old days, communicating over long distances took days or weeks. In the Arab world, horse messengers carried letters across kingdoms; in Africa, people beat drums to send news from village to village; in America, tribes used smoke signals; and ships used stone lighthouses to warn sailors of dangerous rocks! Carrier pigeons could also fly letters from Cairo to Damascus.",
          "في الأيام الخوالي، كان التواصل لمسافات طويلة يستغرق أياماً أو أسابيع؛ ففي العالم العربي حمل الفرسان الرسائل، وفي إفريقيا قرعوا الطبول، وفي أمريكا استخدموا إشارات الدخان، واستخدمت السفن المنارات للتحذير من الصخور، وحمل الحمام الزاجل الرسائل من القاهرة إلى دمشق."
        ),
        p(
          "Then great inventions changed everything! In 1876, Alexander Graham Bell invented the telephone; in 1895–1901, Guglielmo Marconi used radio waves to send wireless messages; and in 1926, John Logie Baird demonstrated the first television pictures! Today, news is sent across the globe instantly via satellites and smartphones.",
          "ثم غيّرت الاختراعات العظيمة كل شيء! ففي 1876 اخترع ألكسندر غراهام بيل الهاتف، وفي 1895 أرسل غوليلمو ماركوني رسائل لاسلكية بموجات الراديو، وفي 1926 عرض جون لوجي بيرد أول تلفاز! واليوم تُرسل الأخبار حول العالم فوراً بالأقمار الصناعية."
        ),
      ],
      bookletQAs: [
        qa("How did people in the Arab world send news quickly by riders?", "كيف نقل العرب الأخبار قديماً بسرعة؟", "By horses / mounted messengers.", "بالخيل والفرسان."),
        qa("Why were lighthouses built along coasts?", "لماذا بُنيت المنارات على السواحل؟", "To warn ships of dangerous rocks at night.", "لتحذير السفن من الصخور الخطيرة."),
        qa("How did people in Africa send messages across valleys?", "كيف أُرسلت الرسائل في إفريقيا؟", "By beating drums.", "بقرع الطبول."),
        qa("What birds were used to carry letters?", "ما الطيور المستخدمة لحمل الرسائل؟", "Carrier pigeons.", "الحمام الزاجل."),
        qa("Why did people use smoke signals?", "لماذا استعملوا إشارات الدخان؟", "To send visual warnings from hilltops.", "لإرسال تحذيرات مرئية من التلال."),
        qa("Who invented the telephone and when?", "من اخترع الهاتف ومتى؟", "Alexander Graham Bell in 1876.", "ألكسندر غراهام بيل عام 1876."),
        qa("Who invented the first working television?", "من اخترع التلفاز؟", "John Logie Baird (in 1926).", "جون لوجي بيرد."),
        qa("What did Guglielmo Marconi use to send messages?", "ماذا استخدم ماركوني لإرسال الرسائل؟", "Radio waves.", "موجات الراديو."),
        qa("When did Marconi succeed in sending wireless radio across the Atlantic?", "متى نجح ماركوني؟", "1901 (after early tests in 1895).", "1895–1901."),
        qa("Where do newspapers print news? Explain passive voice.", "أين تُطبع الصحف؟ اشرح المجهول.", "Newspapers are printed in press factories (be + V3).", "في المطابع (are printed)."),
        qa("True or False: Alexander Bell invented the television.", "صح أم خطأ: اخترع بيل التلفاز.", "False. He invented the telephone; Baird invented TV.", "خطأ."),
        qa("True or False: Pigeons could carry letters from Cairo to Damascus.", "صح أم خطأ: حمل الحمام الرسائل من القاهرة إلى دمشق.", "True.", "صح."),
        qa("True or False: Lighthouses warn planes in the sky.", "صح أم خطأ: تحذر المنارات الطائرات في السماء.", "False. They warn ships at sea.", "خطأ. تحذر السفن."),
        qa("True or False: Radio signals cannot travel over water.", "صح أم خطأ: موجات الراديو لا تعبر الماء.", "False. Marconi sent them across the sea.", "خطأ."),
        qa("Complete: Passive: Active 'Bell invented the phone' -> The phone ........ by Bell.", "حوّل للمبني للمجهول بالماضي.", "was invented.", "was invented."),
        qa("Complete: Passive with 'can': News ........ (read) online.", "مبني للمجهول مع can.", "can be read.", "can be read."),
        qa("How do we look up words quickly in a dictionary?", "كيف نبحث بسرعة في القاموس؟", "Using alphabetical order and guide words at the top.", "باستخدام الترتيب الأبجدي والكلمات الدليلية."),
        qa("What are the guide words on a dictionary page?", "ما هي guide words؟", "The first and last word printed at the top of each page.", "أول وآخر كلمة أعلى صفحة القاموس."),
        qa("Translate 'parts of speech' (noun, verb, adj, adv).", "ما معنى أقسام الكلام؟", "اسم، فعل، صفة، ظرف.", "اسم، فعل، صفة، ظرف."),
        qa("What is a 'satellite'?", "ما هو القمر الصناعي؟", "An object orbiting Earth to send TV, phone, and internet signals.", "جهاز يدور حول الأرض لنقل الإشارات."),
      ],
    },
    {
      id: "ps-i2-two-jobs",
      kind: "passage",
      unitNumber: 6,
      lessonId: "i2-u6-l1",
      titleAr: "قطعة مهنتان وطبيبان ومستقبل المهن (Two Jobs: Dr. Salwa & Firas / Halla)",
      titleEn: "Careers: Dr. Salwa, Firas & Helping People",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للثاني متوسط",
      paragraphs: [
        p(
          "Dr. Salwa works at a busy hospital in Baghdad. She helps sick people get better, examines patients, and loves her work—even though doctors sometimes work twelve hours a day and study for years at university! She advises students who want to be doctors to work hard in Biology, Chemistry, and English.",
          "تعمل الدكتورة سلوى في مستشفى مزدحم في بغداد. تساعد المرضى على الشفاء وتفحص المراجعين وتحب عملها — رغم أن الأطباء قد يعملون 12 ساعة يومياً ويدرسون سنوات في الجامعة! وتنصح الطلبة الراغبين في دراسة الطب بالاجتهاد في الأحياء والكيمياء والإنجليزية."
        ),
        p(
          "Halla and Firas show two different career paths: Halla wants to be a zoologist or vet because she loves caring for animals, while Firas plans to study history and languages to become an airport manager or tour guide! Notice: we use 'going to' for decided career plans after finishing school.",
          "ويعرض كل من هالة وفراس مسارين مهنيين: فهالة تريد أن تصبح عالمة حيوان أو طبيبة بيطرية لحبها للحيوانات، بينما يخطط فراس لدراسة التاريخ واللغات ليصبح مرشداً سياحياً أو مدير مطار! ونستخدم going to للخطط المهنية المقررة."
        ),
      ],
      bookletQAs: [
        qa("Where does Dr. Salwa work?", "أين تعمل الدكتورة سلوى؟", "At a hospital in Baghdad.", "في مستشفى في بغداد."),
        qa("What does Dr. Salwa love about her job?", "ماذا تحب د. سلوى في عملها؟", "Helping sick people get better.", "مساعدة المرضى على الشفاء."),
        qa("How many hours does she sometimes work a day?", "كم ساعة تعمل أحياناً باليوم؟", "Up to twelve hours a day.", "حتى 12 ساعة يومياً."),
        qa("Which subjects do future doctors need?", "ما المواد المهمة لأطباء المستقبل؟", "Biology, Chemistry, and English.", "الأحياء والكيمياء والإنجليزية."),
        qa("What career does Halla want and why?", "ما المهنة التي تريدها هالة ولماذا؟", "A zoologist or vet, because she loves caring for animals.", "عالمة حيوان أو بيطرية لحبها للحيوانات."),
        qa("What subjects interest Firas?", "ما المواد التي تهم فراس؟", "History and languages.", "التاريخ واللغات."),
        qa("What does an architect do?", "ماذا يفعل المهندس المعماري؟", "Plans and designs buildings.", "يصمم المباني."),
        qa("What does a mechanic do?", "ماذا يفعل الميكانيكي؟", "Repairs cars and engines in a workshop/garage.", "يصلح السيارات والمحركات."),
        qa("What does a fire-fighter do?", "ماذا يفعل رجل الإطفاء؟", "Puts out fires and rescues people.", "يطفئ الحرائق وينقذ الناس."),
        qa("What does a pilot do?", "ماذا يفعل الطيار؟", "Flies planes and takes passengers to different countries.", "يقود الطائرات."),
        qa("How many years do you study medicine at university?", "كم سنة تُدرس كلية الطب؟", "Six years in Iraq.", "ست سنوات في العراق."),
        qa("True or False: Doctors never work long hours.", "صح أم خطأ: لا يعمل الأطباء ساعات طويلة أبداً.", "False.", "خطأ."),
        qa("True or False: Mechanics work in a hospital.", "صح أم خطأ: يعمل الميكانيكي في المستشفى.", "False. In a garage/workshop.", "خطأ. في ورشة تصليح."),
        qa("True or False: 'When I finish school, I am going to...' shows a plan.", "صح أم خطأ: هذه العبارة تعبر عن خطة.", "True.", "صح."),
        qa("Complete time clause: When I leave school, I ........ (go) to university.", "أكمل الجملة الزمنية.", "will go / am going to go.", "مضارع بسيط بعد When والمستقبل في الشطر الثاني."),
        qa("What is a 'patient'?", "ما معنى كلمة patient (اسم)؟", "A sick person treated by a doctor.", "مريض."),
        qa("What does 'office manager' do?", "ماذا يفعل مدير المكتب؟", "Organizes schedules, meetings, and office staff.", "ينظم جدول العمل والموظفين."),
        qa("Give one difference between a vet and a doctor.", "ما الفرق بين البيطري والطبيب؟", "A doctor treats people; a vet treats animals.", "الطبيب يعالج البشر والبيطري يعالج الحيوانات."),
        qa("Translate 'qualifications' and 'career'.", "ترجم qualifications و career.", "مؤهلات و مسيرة مهنية.", "مؤهلات ومسيرة مهنية."),
        qa("What do you want to be in the future and why?", "ماذا تريد أن تصبح مستقبلاً؟", "e.g., An engineer/doctor to build/help my country.", "مهندساً أو طبيباً لخدمة بلدي."),
      ],
    },
    {
      id: "ps-i2-moving-desert",
      kind: "passage",
      unitNumber: 7,
      lessonId: "i2-u7-l1",
      titleAr: "قطعة الصحراء المتحركة ومشاكل العالم (The Moving Desert & Animals in Danger)",
      titleEn: "World Problems, Endangered Animals & The Moving Desert",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للثاني متوسط",
      paragraphs: [
        p(
          "Every year in Iraq and around the world, fertile farmland is threatened by 'the moving desert'—when wind blows sand across fields, turning green soil into dry desert! Why is it happening? Because of drought (low rain), cutting down too many trees, and overgrazing by animals. One smart solution is building a 'Green Belt' of millions of trees around cities to block sandstorms and cool the air.",
          "في كل عام في العراق وحول العالم، تتهدد الأراضي الخصبة بظاهرة «الصحراء المتحركة» حيث تنقل الرياح الرمال فوق الحقول فتحوّل التربة الخضراء إلى صحراء جافة! ومن أسباب ذلك الجفاف وقطع الأشجار والرعي الجائر. والحل الذكي هو إنشاء «حزام أخضر» من ملايين الأشجار لصد العواصف الرملية وتلطيف الجو."
        ),
        p(
          "At the same time, many rare species like the snow leopard, ibex, blue whale, and golden toad are endangered because humans hunt them for fur/oil or pollute rivers and oceans with factory waste and plastic.",
          "وفي الوقت نفسه، باتت أنواع نادرة كالنمر الثلجي والوعل والحوت الأزرق والعُلجوم الذهبي مهددة بالانقراض بسبب الصيد الجائر وتلويث الأنهار والمحيطات بنفايات المصانع والبلاستيك."
        ),
      ],
      bookletQAs: [
        qa("What is 'the moving desert'?", "ما هي الصحراء المتحركة؟", "Sand blowing across fertile land and turning farmland into desert.", "زحف الرمال على الأراضي الزراعية وتحويلها لصحراء."),
        qa("Name three causes of the moving desert.", "اذكر ثلاثة أسباب للتصحر.", "Lack of rain (drought), cutting down trees, and overgrazing.", "الجفاف، قطع الأشجار، والرعي الجائر."),
        qa("What is a 'Green Belt' project?", "ما هو مشروع الحزام الأخضر؟", "Planting rows of trees around towns and farms to stop blowing sand.", "زراعة أشجار كثيفة لصد الرمال والغبار."),
        qa("Name three endangered animals from Unit 7.", "اذكر ثلاثة حيوانات مهددة بالانقراض.", "Snow leopard, blue whale, ibex, and golden toad.", "النمر الثلجي، الحوت الأزرق، والوعل."),
        qa("Why are snow leopards hunted?", "لماذا يُصطاد النمر الثلجي؟", "For its beautiful spotted fur.", "من أجل فرائه الجميل."),
        qa("Why are wetlands draining or rivers polluted?", "لماذا تتلوث الأنهار؟", "Factory waste, chemicals, and rubbish thrown into water.", "بسبب نفايات المصانع والقمامة."),
        qa("What happens to fish when rivers are polluted?", "ماذا يحدث للأسماك عند تلوث الأنهار؟", "They die or lose oxygen.", "تموت لنقص الأكسجين والسموم."),
        qa("How can students help the environment?", "كيف يساعد الطلبة البيئة؟", "Plant trees, recycle waste, save water, and avoid littering.", "زراعة الأشجار وإعادة التدوير وعدم رمي النفايات."),
        qa("What does a newspaper headline leave out?", "ماذا تحذف العناوين الصحفية بالإنجليزية؟", "Small words like articles (a, an, the) and auxiliary verbs.", "أدوات التعريف والأفعال المساعدة."),
        qa("True or False: Trees make the moving desert worse.", "صح أم خطأ: الأشجار تزيد التصحر سوءاً.", "False. Tree roots hold soil and stop wind.", "خطأ. تحمي التربة وتوقف الرمال."),
        qa("True or False: The blue whale is the largest animal on Earth.", "صح أم خطأ: الحوت الأزرق أكبر حيوان على الأرض.", "True.", "صح."),
        qa("True or False: 'Overgrazing' means letting animals eat all the grass.", "صح أم خطأ: الرعي الجائر يدمر الغطاء النباتي.", "True.", "صح."),
        qa("True or False: Throwing plastic in the Tigris harms wildlife.", "صح أم خطأ: رمي البلاستيك في دجلة يضر الكائنات.", "True.", "صح."),
        qa("Complete: We (must / mustn't) dump chemical waste into rivers.", "أكمل بالمنع: لا يجب رمي النفايات الكيميائية.", "mustn't.", "mustn't."),
        qa("Complete: We (have to / don't have to) protect rare animals.", "أكمل بالضرورة.", "have to.", "have to."),
        qa("How do you agree with a positive statement? ('I love nature' -> )", "كيف توافق جملة مثبتة؟", "So do I!", "وأنا كذلك!"),
        qa("How do you agree with a negative statement? ('I don't pollute' -> )", "كيف توافق جملة منفية؟", "Neither do I!", "ولا أنا!"),
        qa("Translate 'pollute' and 'litter'.", "ترجم pollute و litter.", "يلوّث و قمامة مرمية.", "يلوث / يرمي قمامة."),
        qa("What is global warming?", "ما هو الاحتباس الحراري؟", "The gradual heating of Earth caused by greenhouse gases.", "ارتفاع حرارة الأرض التدريجي."),
        qa("Give one way to save water at home.", "اذكر طريقة لتوفير الماء بالمنزل.", "Turn off the tap while brushing teeth.", "إغلاق الصنبور عند تنظيف الأسنان."),
      ],
    },
    {
      id: "ps-i2-jad-johnny",
      kind: "story",
      unitNumber: 8,
      lessonId: "i2-u8-l2",
      titleAr: "قصة جاد وجوني حول العالم (Story Time: Jad and Johnny)",
      titleEn: "Story Time: Jad and Johnny (London, Stonehenge, Munich, Venice & Baghdad)",
      teacherCredit: "القصة الكاملة + 20 سؤالاً وجواباً للثاني متوسط",
      paragraphs: [
        p(
          "Jad and Johnny are two teenage friends from different backgrounds (Jad is from Baghdad, Iraq, and Johnny is British/European) who love journalism and travel on a school magazine tour across Europe and the Middle East! At first they argue over clumsy mishaps—dropping ice cream, missing trains, or Johnny getting lost in Venice—before learning patience.",
          "جاد وجوني صديقان شابان (جاد من بغداد وجوني أوروبي) يحبان الصحافة ويسافران في جولة لمجلة المدرسة عبر أوروبا والعراق! في البداية يتجادلان حول بعض المواقف الطريفة كفقدان القطار أو ضياع جوني في البندقية، قبل أن يتعلما الصبر والعمل الجماعي."
        ),
        p(
          "Together they visit Stonehenge in England, the red London Eye, the mountain valley of Munich in Germany, the canals and gondolas of Venice in Italy, and finally Baghdad and the Iraqi Marshes—writing hilarious yet educational travel stories with photos and celebrating international friendship!",
          "يزوران معاً صخور ستونهنج في إنجلترا، ولندن آي، وميونخ في ألمانيا، وقنوات البندقية وزوارقها في إيطاليا، وأخيراً بغداد والأهوار العراقية — ويكتبان مقالات سفر مضحكة وهادفة مدعومة بالصور احتفاءً بالصداقة بين الشعوب!"
        ),
      ],
      bookletQAs: [
        qa("Who are Jad and Johnny?", "من هما جاد وجوني؟", "Two teenage friends and young magazine reporters.", "صديقان ومراسلا مجلة المدرسة."),
        qa("Where is Jad from?", "من أين جاد؟", "Baghdad, Iraq.", "من بغداد، العراق."),
        qa("Why were Jad and Johnny travelling across cities?", "لماذا سافر جاد وجوني عبر المدن؟", "To write illustrated articles for their school magazine.", "لكتابة مقالات مصورة لمجلة المدرسة."),
        qa("What ancient stone circle did they visit in England?", "ما الدائرة الحجرية الأثرية التي زاراها في إنجلترا؟", "Stonehenge.", "ستونهنج."),
        qa("What huge wheel did they see in London?", "ما الدولاب العملاق في لندن؟", "The London Eye.", "لندن آي."),
        qa("How do people travel in Venice, Italy?", "كيف يتنقل الناس في مدينة البندقية؟", "By boats (gondolas / water buses) along canals.", "بالقوارب والجندول في القنوات المائية."),
        qa("What happened to Johnny in Venice?", "ماذا حدث لجوني في البندقية؟", "He got separated / lost while chasing photos.", "تاه مؤقتاً أثناء التقاط الصور."),
        qa("Which German city did they visit?", "ما المدينة الألمانية التي زاراها؟", "Munich.", "ميونخ."),
        qa("What places in Iraq did Jad show Johnny?", "ما الأماكن التي أراها جاد لجوني في العراق؟", "Baghdad (Mutannabi Street / Tigris) and the southern Marshes.", "بغداد والأهوار."),
        qa("What did Johnny love about Iraq?", "ماذا أحب جوني في العراق؟", "Iraqi hospitality, masgouf, and the beauty of the Marshes.", "كرم الضيافة العراقي والمسكوف والأهوار."),
        qa("True or False: Stonehenge is in Venice.", "صح أم خطأ: تقع ستونهنج في البندقية.", "False. In England.", "خطأ. في إنجلترا."),
        qa("True or False: Venice is famous for its canals.", "صح أم خطأ: تشتهر البندقية بقنواتها المائية.", "True.", "صح."),
        qa("True or False: Jad and Johnny hated writing articles.", "صح أم خطأ: كره جاد وجوني كتابة المقالات.", "False. They loved it.", "خطأ."),
        qa("True or False: Friendship needs teamwork and patience.", "صح أم خطأ: تحتاج الصداقة للتعاون والصبر.", "True.", "صح."),
        qa("Complete: If you miss your train, don't ........ (panic / panicking).", "أكمل النصيحة.", "panic.", "panic."),
        qa("Complete: Jad took his camera ........ (so / because) he wanted great photos.", "أكمل أداة الربط.", "because.", "because (سبب)."),
        qa("How does Jad speak to Johnny when Johnny makes a mistake?", "كيف يتعامل جاد مع أخطاء جوني؟", "Sometimes teased him at first, then forgave and helped him.", "يمزح ثم يسامحه ويساعده."),
        qa("Translate 'journalism' and 'landmark'.", "ترجم journalism و landmark.", "الصحافة و معلم بارز.", "الصحافة ومعلم بارز."),
        qa("What country is Munich in?", "في أي بلد تقع ميونخ؟", "Germany.", "ألمانيا."),
        qa("What is the moral of 'Jad and Johnny'?", "ما العبرة من قصة جاد وجوني؟", "Travel opens your mind and friendship bridges cultures.", "السفر يوسع المدارك والصداقة تجمع الثقافات."),
      ],
    },
  ],
  activityExercisesByUnit: {
    1: [
      exItem("How long have you lived here? — (Since / For) 2016. / (Since / For) 8 years.", "Since / For", "since لبداية الزمن و for للمدة."),
      exItem("I love (collect / collecting) postcards.", "collecting", "أفعال الرغبة تأخذ ing."),
      exItem("Possessive 's: the (girl's / girls') names (plural).", "girls'", "الجمع المنتظم يأخذ الفارزة بعد s."),
    ],
    2: [
      exItem("I eat (too many / too much) chips and drink (too many / too much) cola.", "too many / too much", "المعدود مقابل غير المعدود."),
      exItem("Why do you feel tired? — I haven't had (enough / many) sleep.", "enough", "enough قبل الاسم."),
      exItem("Match illnesses: earache -> drop medicine | fever -> rest", "ألم أذن / حمى", "العلل والنصائح."),
    ],
    3: [
      exItem("My grandfather (used to / use to) ride horses, he didn't (use / used) to drive cars.", "used to / use", "المثبت مقابل النفي."),
      exItem("Write the score 3-1 in words.", "Three one.", "قراءة النتائج."),
      exItem("Do gymnastics / Go windsurfing / Play volleyball", "تقسيم الرياضات الصحيح", "do / go / play."),
    ],
    4: [
      exItem("Make a question with 'used to': she / live in Mosul.", "Did she use to live in Mosul?", "السؤال بـ Did وحذف d."),
      exItem("Odd word: headache, toothache, fever, racket", "racket", "مضرب (أداة رياضية)."),
    ],
    5: [
      exItem("Passive present: News ........ (print) in Baghdad daily.", "is printed", "مفرد غير معدود بالـ Passive."),
      exItem("Passive past: The telephone ........ (invent) in 1876.", "was invented", "ماضي بسيط مجهول."),
      exItem("Part of speech of 'quickly' and 'helpful'.", "quickly = adv | helpful = adj", "أقسام الكلام."),
    ],
    6: [
      exItem("I (am going to / will) be a dentist—I have already decided!", "am going to", "قرار مسبق -> going to."),
      exItem("When I (finish / will finish) school, I will study IT.", "finish", "بعد When يأتي مضارع بسيط."),
      exItem("What does a 'patient' mean? (n.) vs (adj.)", "مريض (اسم) / صبور (صفة)", "المشتركات اللفظية."),
    ],
    7: [
      exItem("You (mustn't / don't have to) touch wild snakes!", "mustn't", "منع قاطع."),
      exItem("I like dolphins. — So ........ I. / I don't like litter. — Neither ........ I.", "do / do", "الموافقة بالمضارع."),
      exItem("Headline to sentence: 'STORM HITS COAST' ->", "A storm has hit the coast.", "تحويل العنوان لجملة تامة."),
    ],
    8: [
      exItem("Correct: She didn't went to the camp.", "She didn't go to the camp.", "بعد didn't فعل مجرد."),
      exItem("Punctuate: mr james asked how long have you been in england", "Mr James asked, 'How long have you been in England?'", "التنقيط الكامل."),
    ],
  },
};
