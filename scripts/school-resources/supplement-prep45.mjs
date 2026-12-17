const p = (en, ar) => ({ en, ar });
const qa = (qEn, qAr, aEn, aAr, noteAr = "") =>
  noteAr ? { qEn, qAr, aEn, aAr, noteAr } : { qEn, qAr, aEn, aAr };
const exItem = (promptEn, answerEn, ar) => ({ promptEn, answerEn, ar });

export const prep4Extra = {
  essays: [
    {
      id: "essay-p4prep-u2",
      unitNumber: 2,
      lessonId: "p4prep-u2-l6",
      titleAr: "إنشاء الوحدة 2: يوم خيري أو حدث مدرسي لا يُنسى (Helping Children / School Charity Event)",
      titleEn: "Write about a school event to raise money for children in need",
      teacherCredit: "نموذج الرابع الإعدادي — الوحدة الثانية",
      paragraphs: [
        p(
          "Last Thursday, our preparatory school held a charity book fair and food bazaar to raise money for UNICEF's 'School for All' campaign. Students brought storybooks, notebooks, pencils, and homemade Iraqi sweets to sell in the playground.",
          "في يوم الخميس الماضي، أقامت إعداديتنا معرضاً خيرياً للكتب وسوقاً للأطعمة لجمع التبرعات لحملة اليونيسف «المدرسة للجميع». وأحضر الطلبة كتب القصص والدفاتر والأقلام والحلويات المنزلية لبيعها في ساحة المدرسة."
        ),
        p(
          "Teachers, parents, and local residents attended and supported us generously. By the afternoon, we had collected a large sum to buy school bags for needy pupils. While we were packing up, everybody felt proud that teamwork could brighten a child's future.",
          "وحضر المعلمون وأولياء الأمور وسكان الحي لدعمنا بسخاء. وبحلول العصر جمعنا مبلغاً جيداً لشراء حقائب مدرسية للتلاميذ المحتاجين، وشعر الجميع بالفخر لأن العمل الجماعي يصنع فرقاً في مستقبل الأطفال."
        ),
      ],
      tipsAr: ["استعمل الماضي البسيط والماضي التام والمستمر كما في قواعد الوحدة 2."],
    },
    {
      id: "essay-p4prep-u3",
      unitNumber: 3,
      lessonId: "p4prep-u3-l4",
      titleAr: "إنشاء الوحدة 3: وصف معلم تاريخي عراقي للسياح (A Famous Monument in Iraq)",
      titleEn: "Write a travel guide paragraph describing a historical place in Iraq",
      teacherCredit: "نموذج الرابع الإعدادي — الوحدة الثالثة",
      paragraphs: [
        p(
          "Iraq is home to some of the oldest landmarks on Earth, and the ancient city of Babylon is one of the finest places to visit. Located on the Euphrates River south of Baghdad, Babylon amazed visitors for centuries with its blue glazed Ishtar Gate, broad processional street, and historic palaces.",
          "يحتضن العراق أقدم المعالم على وجه الأرض، وتعد مدينة بابل الأثرية من أروع الأماكن للزيارة. تقع على نهر الفرات جنوب بغداد، وقد أبهرت الزوار لقرون ببوابة عشتار المزججة الزرقاء وشارع الموكب وقصورها التاريخية."
        ),
        p(
          "Travel to Babylon is easy by car or tour bus from Baghdad. You can explore the museum, photograph the ancient Lion of Babylon statue, and learn how early civilization invented writing and law. Don't miss visiting it!",
          "والسفر إلى بابل سهل بالسيارة أو حافلات السياحة من بغداد، حيث يمكنك استكشاف المتحف وتصوير أسد بابل والتعرف على نشأة الكتابة والقانون. لا تفوّت زيارتها!"
        ),
      ],
      tipsAr: ["انتبه لاستخدام أداة التعريف the مع المعالم والأنهار الشهيرة (the Euphrates, the Ishtar Gate)."],
    },
    {
      id: "essay-p4prep-u5",
      unitNumber: 5,
      lessonId: "p4prep-u5-l1",
      titleAr: "إنشاء الوحدة 5: عادات الأعراس في العراق (Wedding Customs in Iraq)",
      titleEn: "Write a paragraph about wedding customs in Iraq",
      teacherCredit: "نموذج الرابع الإعدادي — الوحدة الخامسة",
      paragraphs: [
        p(
          "Weddings in Iraq are joyful family celebrations full of warmth, music, and generosity. Before the wedding ceremony, relatives gather for the henna night, where the bride wears a traditional embroidered dress and guests decorate their hands with fragrant henna.",
          "الأعراس في العراق احتفالات عائلية بهيجة مليئة بالدفء والموسيقى والكرم. وقبل الزفاف يجتمع الأقارب في ليلة الحناء، حيث ترتدي العروس ثوباً مطرزاً جميلاً وتُنقش الأيادي بالحناء العطرة."
        ),
        p(
          "On the wedding day, friends and neighbours join a cheerful car procession to celebrate the couple. After the formal ceremony, families share a generous dinner with delicious rice, lamb, and sweets, wishing the bride and groom a happy future together.",
          "وفي يوم الزفاف يشارك الأصدقاء والجيران في موكب بهيج للاحتفال بالعروسين. وبعد المراسم تتشارك العائلات وليمة عامرة بالأرز واللحم والحلويات، متمنين للعروسين حياة سعيدة معاً."
        ),
      ],
      tipsAr: ["استخدم مفردات الأعراس (ceremony, bride, groom, relatives, feast) وبعض جمل المستقبل."],
    },
    {
      id: "essay-p4prep-u6",
      unitNumber: 6,
      lessonId: "p4prep-u6-l1",
      titleAr: "إنشاء الوحدة 6: نمط الحياة الصحي والغذاء المتوازن للمراهقين (Teenagers & Healthy Diet)",
      titleEn: "Write an article about balanced nutrition and healthy habits for teenagers",
      teacherCredit: "نموذج الرابع الإعدادي — الوحدة السادسة",
      paragraphs: [
        p(
          "Many teenagers today skip breakfast, eat too much fast food, and spend hours staring at phone screens. However, doctors warn that poor nutrition can cause tiredness, lack of concentration in class, and future health problems.",
          "يهمل كثير من الشباب اليوم وجبة الإفطار ويكثرون من الوجبات السريعة ويقضون ساعات طويلة أمام شاشات الهواتف. غير أن الأطباء يحذرون من أن سوء التغذية يسبب التعب وضعف التركيز في الصف ومشاكل صحية لاحقاً."
        ),
        p(
          "To stay energetic and focused, young people should eat a balanced diet rich in vitamins, protein, fruit, and whole grains. We must also drink plenty of water, play sports regularly, and sleep at least eight hours every night.",
          "للبقاء بنشاط وتركيز، ينبغي للشباب تناول غذاء متوازن غني بالفيتامينات والبروتينات والفواكه والحبوب الكاملة، كما يجب شرب الكثير من الماء وممارسة الرياضة والنوم ثماني ساعات يومياً."
        ),
      ],
      tipsAr: ["استخدم should / ought to / must لإعطاء النصائح الطبية."],
    },
    {
      id: "essay-p4prep-u7",
      unitNumber: 7,
      lessonId: "p4prep-u7-l7",
      titleAr: "إنشاء الوحدة 7: فوائد التكنولوجيا الحديثة والأقمار الصناعية (Modern Satellites & GPS)",
      titleEn: "Write about how satellites and GPS help people today",
      teacherCredit: "نموذج الرابع الإعدادي — الوحدة السابعة",
      paragraphs: [
        p(
          "Modern satellite technology has transformed our daily lives. High above the Earth, weather satellites take accurate images of clouds, storms, and wind patterns, allowing forecasters to warn farmers, pilots, and sailors before dangerous weather arrives.",
          "غيّرت تكنولوجيا الأقمار الصناعية الحديثة حياتنا اليومية؛ ففي الأعالي تلتقط أقمار الطقس صوراً دقيقة للسحب والعواصف والرياح، مما يمكّن خبراء الأرصاد من تحذير المزارعين والطيارين والبحارة قبل وصول الطقس السيئ."
        ),
        p(
          "In addition, GPS receivers help drivers, hikers, and emergency teams find the fastest and safest routes anywhere on the planet. Scientists told reporters that satellite networks will remain essential for communication and navigation.",
          "وفوق ذلك، تساعد أجهزة تحديد المواقع GPS السائقين والمتنزهين وفرق الطوارئ في إيجاد أسرع الطرق وأكثرها أماناً في أي مكان على الكوكب."
        ),
      ],
      tipsAr: ["ادمج جملة من الكلام المنقول (Scientists said/told reporters that...)."],
    },
  ],
  passagesAndStories: [
    {
      id: "ps-p4prep-canada",
      kind: "passage",
      unitNumber: 1,
      lessonId: "p4prep-u1-l5",
      titleAr: "قطعة اللغات الرسمية وكندا (Official Languages & Canada)",
      titleEn: "Official Languages, Arabic Worldwide & Canada",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للرابع الإعدادي",
      paragraphs: [
        p(
          "There are thousands of languages in the world, and Arabic is one of the top six most widely spoken languages—the official language in over 20 countries and one of the six official languages of the United Nations! Meanwhile, English is spoken globally across business, science, aviation, and technology, with many dialects worldwide.",
          "توجد آلاف اللغات في العالم، وتُعد العربية من أكثر ست لغات انتشاراً — وهي اللغة الرسمية في أكثر من 20 دولة وإحدى اللغات الرسمية الست في الأمم المتحدة! بينما تُتحدث الإنجليزية عالمياً في التجارة والعلوم والطيران والتكنولوجيا."
        ),
        p(
          "Canada is the second largest country in the world by area, after Russia, with a population of over 38 million. Its capital is Ottawa, and its biggest city is Toronto. Because both British and French settlers shaped Canada's history, Canada has TWO official languages: English and French! Visitors love Canada's forests, clear lakes, Niagara Falls, and rocky mountains.",
          "كندا هي ثاني أكبر دولة في العالم مساحةً بعد روسيا، وعاصمتها أوتاوا وأكبر مدنها تورونتو. ولأن تاريخ كندا شكّله المستوطنون البريطانيون والفرنسيون معاً، فإن لكندا لغتين رسميتين هما: الإنجليزية والفرنسية! ويحب السياح غاباتها وبحيراتها وشلالات نياغارا وجبالها الشاهقة."
        ),
      ],
      bookletQAs: [
        qa("What are the official languages of Canada?", "ما اللغتان الرسميتان في كندا؟", "English and French.", "الإنجليزية والفرنسية."),
        qa("Why does Canada have two official languages?", "لماذا لدى كندا لغتان رسميتان؟", "Because British and French people settled there historically (especially French in Quebec).", "لأن تاريخها يجمع السكان من أصول بريطانية وفرنسية."),
        qa("What is the capital city of Canada?", "ما عاصمة كندا؟", "Ottawa.", "أوتاوا."),
        qa("How big is Canada compared to other countries?", "ما ترتيب كندا من حيث المساحة عالمياً؟", "The second largest country in the world (after Russia).", "ثاني أكبر دولة في العالم بعد روسيا."),
        qa("What is the biggest city in Canada?", "ما أكبر مدينة في كندا؟", "Toronto.", "تورونتو."),
        qa("Name two famous natural features in Canada.", "اذكر معلمين طبيعيين في كندا.", "Niagara Falls, the Rocky Mountains, and thousands of clear lakes.", "شلالات نياغارا وجبال الروكي والبحيرات."),
        qa("Which province in Canada speaks mainly French?", "أي مقاطعة كندية تتحدث الفرنسية بشكل رئيسي؟", "Quebec (Montreal).", "كيبك."),
        qa("What does 'bilingual' mean?", "ماذا تعني كلمة bilingual؟", "Able to speak two languages fluently.", "ثنائي اللغة (يتقن لغتين)."),
        qa("What does 'dialect' mean?", "ماذا تعني كلمة dialect؟", "A regional variety of a language spoken in a particular area.", "لهجة محلية ضمن لغة."),
        qa("Why do people learn English around the world?", "لماذا يتعلم الناس الإنجليزية؟", "For international travel, university study, internet communication, and jobs.", "للسفر والدراسة والتكنولوجيا والعمل."),
        qa("Is Arabic an official United Nations language?", "هل العربية لغة رسمية في الأمم المتحدة؟", "Yes, one of the six official UN languages.", "نعم، إحدى اللغات الرسمية الست."),
        qa("True or False: Vancouver is the capital of Canada.", "صح أم خطأ: فانكوفر عاصمة كندا.", "False. Ottawa is the capital.", "خطأ. أوتاوا هي العاصمة."),
        qa("True or False: Canada is smaller than France.", "صح أم خطأ: كندا أصغر من فرنسا.", "False. Much larger.", "خطأ. أكبر بكثير."),
        qa("True or False: Every Canadian speaks only English.", "صح أم خطأ: كل الكنديين يتحدثون الإنجليزية فقط.", "False. Some speak French and English.", "خطأ."),
        qa("Complete adjective: Watching documentaries is ........ (interesting / interested).", "أكمل بصفة منتهية بـ ing أو ed.", "interesting.", "interesting (لغير العاقل / ما يسبب الشعور)."),
        qa("Complete adjective: I am very ........ (interesting / interested) in languages.", "أكمل للعاقل الذي يشعر.", "interested.", "interested."),
        qa("Make indirect question: 'Where is the train station?' -> Could you tell me...", "صِغ سؤالاً غير مباشر.", "Could you tell me where the train station is?", "تقديم الفاعل على الفعل المساعد."),
        qa("Make indirect question: 'Do you speak French?' -> Can you tell me...", "صِغ سؤالاً غير مباشر لسؤال يبدأ بـ Do.", "Can you tell me if you speak French?", "استخدام if وحذف do."),
        qa("Translate 'interpreter' and 'official'.", "ترجم interpreter و official.", "مترجم فوري و رسمي.", "مترجم فوري ورسمي."),
        qa("What leaves appear on the Canadian flag?", "ماذا يظهر على علم كندا؟", "A red maple leaf.", "ورقة قيقب حمراء."),
      ],
    },
    {
      id: "ps-p4prep-unicef",
      kind: "passage",
      unitNumber: 2,
      lessonId: "p4prep-u2-l6",
      titleAr: "قطعة منظمة اليونيسف وحق التعليم (UNICEF & School for All)",
      titleEn: "UNICEF & Every Child's Right to Education",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للرابع الإعدادي",
      paragraphs: [
        p(
          "UNICEF stands for United Nations International Children's Emergency Fund. It was created in 1946 right after World War II to bring emergency food, clean water, and medical care to children in Europe. Today it operates in over 190 countries to protect children's rights, fight disease, and support safe schools worldwide.",
          "ترمز كلمة اليونيسف إلى منظمة الأمم المتحدة للطفولة. تأسست عام 1946 مباشرة بعد الحرب العالمية الثانية لتقديم الغذاء والمياه النظيفة والرعاية الطبية العاجلة لأطفال أوروبا. واليوم تعمل في أكثر من 190 بلداً لحماية حقوق الطفل ومكافحة الأمراض ودعم التعليم الآمن حول العالم."
        ),
        p(
          "One of UNICEF's biggest beliefs is 'Schools for All': millions of children still miss primary education because of poverty, armed conflicts, child labour, or lack of nearby schools—especially in remote villages. UNICEF builds safe classrooms, supplies books and drinking water, and trains teachers so every boy and girl can learn and reach their potential.",
          "ومن أهم مبادئ اليونيسف حملة «المدارس للجميع»: فلا يزال ملايين الأطفال يُحرمون من التعليم الابتدائي بسبب الفقر أو النزاعات أو عمالة الأطفال أو عدم توفر مدارس قريبة. فتعمل المنظمة على بناء صفوف آمنة وتوفير الكتب والمياه وتدريب المعلمين ليتمكن كل طفل من التعلم."
        ),
      ],
      bookletQAs: [
        qa("What does UNICEF stand for?", "إلى ماذا ترمز اختصاراً كلمة UNICEF؟", "United Nations International Children's Emergency Fund.", "صندوق الأمم المتحدة لرعاية الطفولة."),
        qa("When was UNICEF created and why?", "متى أُنشئت اليونيسف ولماذا؟", "In 1946, to help sick and hungry children in Europe after World War II.", "عام 1946 لمساعدة أطفال أوروبا بعد الحرب العالمية الثانية."),
        qa("What does the 'F' in UNICEF stand for?", "إلى ماذا يرمز حرف F في UNICEF؟", "Fund.", "صندوق (Fund)."),
        qa("Where do some children work instead of going to school?", "لماذا لا يذهب بعض الأطفال للمدرسة؟", "Due to child labour (working in factories/farms), poverty, or wars.", "بسبب عمالة الأطفال والفقر والحروب."),
        qa("What is 'child labour'?", "ما معنى عمالة الأطفال child labour؟", "When young children work instead of attending school.", "عمل الأطفال بدلاً من الذهاب للمدرسة."),
        qa("What does UNICEF believe every child has the right to?", "ما الحق الذي تؤمن اليونيسف بأنه لكل طفل؟", "A good education, health care, and nutrition.", "التعليم الجيد والرعاية الصحية والغذاء."),
        qa("How does UNICEF help children get to school?", "كيف تساعد اليونيسف الأطفال للذهاب للمدرسة؟", "By building schools, training teachers, and giving books and clean water.", "ببناء المدارس وتدريب المعلمين وتوفير الكتب والمياه."),
        qa("Why can't some children go to school after natural disasters?", "لماذا ينقطع الأطفال عن الدراسة بعد الكوارث؟", "Because school buildings are damaged or families lose their homes.", "لأن مباني المدارس تتضرر."),
        qa("What does UNICEF do for children in disasters?", "ماذا تفعل اليونيسف في الكوارث؟", "Sets up safe temporary tents/schools and provides emergency supplies.", "تنصب خيام تعليمية آمنة وتوفر الإمدادات."),
        qa("What is the 'School for All' organization?", "ما هدف حملة المدرسة للجميع؟", "Helping poor families so children go to school instead of working.", "مساعدة العائلات الفقيرة لالتحاق أطفالها بالمدارس."),
        qa("True or False: UNICEF only works in Europe today.", "صح أم خطأ: تعمل اليونيسف في أوروبا فقط اليوم.", "False. Worldwide (over 190 countries).", "خطأ. في العالم كله."),
        qa("True or False: Education helps break the cycle of poverty.", "صح أم خطأ: يساعد التعليم في القضاء على الفقر.", "True.", "صح."),
        qa("True or False: The 'borrow' vs 'lend' rule: I lent you my book = I gave it temporarily.", "صح أم خطأ: Lend تعني يُقرض و Borrow تعني يستعير.", "True.", "صح."),
        qa("Complete grammar: Can I ........ (borrow / lend) your dictionary?", "اختر borrow أو lend.", "borrow.", "borrow (يستعير)."),
        qa("Complete grammar: Could you ........ (borrow / lend) me your pen?", "اختر borrow أو lend.", "lend.", "lend (يقرض شخصاً)."),
        qa("Complete grammar: After UNICEF ........ (arrive), children returned to class.", "أكمل الماضي التام مع after.", "had arrived.", "had arrived (ماضي تام)."),
        qa("Complete comparison: Both Schools A ........ B help pupils.", "أكمل أداة التشابه.", "and.", "Both ... and."),
        qa("Complete comparison: Unlike city schools, village schools ........ smaller.", "أكمل الجملة.", "are.", "are."),
        qa("Translate 'emergency' and 'right'.", "ترجم emergency و right.", "طوارئ و حق.", "طوارئ وحق."),
        qa("Why is clean drinking water important inside schools?", "لماذا الماء النظيف مهم في المدارس؟", "It keeps children healthy so they don't miss lessons due to illness.", "يحفظ صحة التلاميذ من الأمراض."),
      ],
    },
    {
      id: "ps-p4prep-places",
      kind: "passage",
      unitNumber: 3,
      lessonId: "p4prep-u3-l7",
      titleAr: "قطعة المعالم الأثرية وطرق النقل والسفر (The Great Pyramid, Stonehenge & Transport)",
      titleEn: "Ancient Landmarks & Methods of Travel",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للرابع الإعدادي",
      paragraphs: [
        p(
          "Travel guides introduce the world's greatest ancient monuments! The Great Pyramid of Khufu at Giza near Cairo was built around 4,500 years ago from over two million huge limestone blocks as a tomb for the Pharaoh, and remained the tallest man-made structure on Earth for nearly four millennia! Meanwhile, Stonehenge in southern England consists of massive standing stones arranged in mysterious rings around 4,000–5,000 years ago, aligned with the sunrise.",
          "تعرفنا أدلة السفر على أعظم الآثار القديمة: فهرم خوفو الأكبر في الجيزة قرب القاهرة بُني قبل نحو 4,500 سنة من أكثر من مليوني كتلة حجرية ضخمة ليكون مقبرة للفرعون! أما ستونهنج في جنوب إنجلترا فتتكون من أحجار عملاقة واقفة مصفوفة بدوائر غامضة منذ آلاف السنين وموجهة نحو شروق الشمس."
        ),
        p(
          "In Greece, the Parthenon temple stands proudly atop the Acropolis in Athens, built in the 5th century BCE. And how do modern tourists reach all these places? Today's transport includes ferries across water, snowmobiles in Arctic ice, rickshaws in busy Asian streets, and sleek high-speed trains and planes—requiring a valid passport, tickets, and careful hotel bookings!",
          "وفي اليونان يقف معبد البارثينون شامخاً فوق الأكروبوليس في أثينا. وكيف يصل السياح اليوم إلى هذه المعالم؟ عبر وسائل النقل المتنوعة كالعبارات البحرية وعربات الثلج والركشة والقطارات السريعة والطائرات — مع التأكد من وجود جواز سفر ساري وتذاكر وحجز فندقي."
        ),
      ],
      bookletQAs: [
        qa("Who was the Great Pyramid built for?", "لمن بُني الهرم الأكبر في الجيزة؟", "For Pharaoh Khufu (as his royal tomb).", "للفرعون خوفو (مقبرة ملكية)."),
        qa("Approximately how old is the Great Pyramid?", "كم يبلغ عمر الهرم الأكبر تقريباً؟", "About 4,500 years old.", "نحو 4,500 سنة."),
        qa("Where is the Parthenon located?", "أين يقع معبد البارثينون؟", "On the Acropolis in Athens, Greece.", "على تل الأكروبوليس في أثينا باليونان."),
        qa("Where is Stonehenge?", "أين تقع ستونهنج؟", "In southern England.", "في جنوب إنجلترا."),
        qa("Why was Stonehenge built?", "لماذا بُنيت ستونهنج؟", "Historians think it was used for studying the Sun/seasons or ancient ceremonies.", "لدراسة حركة الشمس والفصول أو طقوس قديمة."),
        qa("What is a 'rickshaw'?", "ما هي الـ rickshaw؟", "A small two- or three-wheeled passenger cart pulled by a person or bicycle/motor.", "عربة ركاب خفيفة بعجلتين أو ثلاث."),
        qa("What is a 'ferry'?", "ما هي الـ ferry؟", "A boat or ship that carries passengers and cars regularly across water.", "عبّارة تنقل الركاب والسيارات عبر الماء."),
        qa("Where are snowmobiles used?", "أين تُستخدم عربات الثلج؟", "In very cold snowy places (like northern Canada/Alaska).", "في المناطق الثلجية."),
        qa("What documents should you check before travelling abroad?", "ما الوثائق الواجب فحصها قبل السفر؟", "A valid passport, visa, tickets, and travel insurance.", "جواز سفر ساري المفعول والتأشيرة والتذاكر."),
        qa("True or False: The Pyramids are near Alexandria.", "صح أم خطأ: تقع الأهرامات قرب الإسكندرية.", "False. Near Cairo (Giza).", "خطأ. قرب القاهرة (الجيزة)."),
        qa("True or False: The Parthenon suffered damage from an explosion centuries later.", "صح أم خطأ: تضرر البارثينون لاحقاً عبر التاريخ.", "True.", "صح."),
        qa("True or False: You use 'the' before river names like 'the Nile'.", "صح أم خطأ: نضع the قبل أسماء الأنهار.", "True.", "صح."),
        qa("True or False: We say 'the Egypt' and 'the Baghdad'.", "صح أم خطأ: نضع the قبل أسماء الدول والمدن المفردة.", "False. No article before Iraq, Egypt, London, etc.", "خطأ."),
        qa("Complete article: Have you ever seen ........ Euphrates River?", "أكمل الأداة.", "the.", "the."),
        qa("Complete tense: Tariq ........ (never / be) to Athens.", "أكمل المضارع التام.", "has never been.", "has never been."),
        qa("Complete: 'Been' vs 'Gone': Dad isn't here—he has ........ to London.", "اختر been أو gone.", "gone.", "gone (ذهب ولم يعد بعد)."),
        qa("Complete present perfect continuous: I ........ (wait) at the gate for two hours.", "أكمل المضارع التام المستمر.", "have been waiting.", "have been waiting."),
        qa("What is a 'tourist'?", "ما معنى tourist؟", "Someone visiting a place for pleasure and sightseeing.", "سائح."),
        qa("Translate 'accommodation' and 'depart'.", "ترجم accommodation و depart.", "إقامة / سكن و يغادر.", "سكن وإقامة / يغادر."),
        qa("Why is tourism helpful to a country's economy?", "كيف تفيد السياحة اقتصاد البلد؟", "It creates jobs in hotels, guides, transport, and local crafts.", "توفر وظائف وعملة أجنبية."),
      ],
    },
    {
      id: "ps-p4prep-weddings",
      kind: "passage",
      unitNumber: 5,
      lessonId: "p4prep-u5-l1",
      titleAr: "قطعة عادات الأعراس حول العالم (Wedding Customs Around the World)",
      titleEn: "Wedding Customs Across Cultures",
      teacherCredit: "النص الكامل + 20 سؤالاً وجواباً للرابع الإعدادي",
      paragraphs: [
        p(
          "Weddings are important milestones in every culture, yet customs differ wonderfully around the world! In many Arab countries like Iraq, celebrations often begin with an engagement party and a vibrant henna night, where patterns are drawn on the bride's hands and feet. In Scotland, bagpipe music is traditionally played when guests arrive, and mothers-in-law sometimes wish the bride luck!",
          "الأعراس محطات مهمة في كل ثقافة، وتتنوع العادات حول العالم! ففي العراق والدول العربية تبدأ الاحتفالات عادة بالخطوبة وليلة الحناء حيث تُرسم نقوش الحناء على يدي العروس. وفي إسكتلندا تُعزف موسيقى القربة عند وصول الضيوف!"
        ),
        p(
          "In Japan, traditional brides wear a pure white kimono and ceremonial headdress symbolizing a new beginning; in Senegal / West Africa, families share traditional songs and colourful woven robes; and everywhere around the world, weddings bring relatives and friends together with music, delicious feasts, and heartfelt wishes.",
          "أما في اليابان فترتدي العروس الكيمونو الأبيض التقليدي رمزاً لبداية جديدة؛ وفي غرب إفريقيا تتشارك العائلات الأناشيد والملابس الزاهية؛ وفي كل مكان يجمع الزفاف الأقارب والأصدقاء بالموسيقى والولائم والدعوات الصادقة."
        ),
      ],
      bookletQAs: [
        qa("Why are weddings important in all cultures?", "لماذا تعد الأعراس مهمة في كل الثقافات؟", "They unite two families and celebrate a new life together.", "تجمع العائلات وتحتفي ببداية حياة جديدة."),
        qa("What happens on henna night in Arab weddings?", "ماذا يحدث في ليلة الحناء؟", "The bride's hands and feet are decorated with henna while women sing and celebrate.", "تُنقش يدا العروس بالحناء وسط الأغاني والفرح."),
        qa("What musical instrument is traditional at Scottish weddings?", "ما الآلة الموسيقية التقليدية في أعراس إسكتلندا؟", "The bagpipes.", "مزمار القربة (Bagpipes)."),
        qa("What does a Japanese bride wear at a traditional wedding?", "ماذا ترتدي العروس اليابانية في الزفاف التقليدي؟", "A traditional white kimono.", "الكيمونو الأبيض التقليدي."),
        qa("In which countries are brightly coloured patterned fabrics common at weddings?", "أين تشيع الأقمشة المزخرفة بألوان زاهية؟", "In many West African and South Asian weddings (e.g., Senegal / India).", "في غرب إفريقيا والهند."),
        qa("Who is a 'bride' and who is a 'groom'?", "من هي الـ bride ومن هو الـ groom؟", "Bride = the woman getting married; Groom = the man getting married.", "العروس والعريس."),
        qa("What is a 'mother-in-law'?", "ما معنى mother-in-law؟", "The mother of your husband or wife.", "أم الزوج أو الزوجة (الحماة)."),
        qa("Where is henna obtained from?", "من أين يُستخرج الحناء؟", "From the leaves of the henna plant.", "من أوراق نبات الحناء."),
        qa("True or False: Wedding customs are identical in every country.", "صح أم خطأ: عادات الزفاف متطابقة تماماً في كل دول العالم.", "False. Every culture has rich unique customs.", "خطأ. تختلف باختلاف الثقافات."),
        qa("True or False: Bagpipes come from Scotland.", "صح أم خطأ: آلة القربة من إسكتلندا.", "True.", "صح."),
        qa("True or False: Only family members ever eat at a wedding feast.", "صح أم خطأ: يحضر الأقارب والأصدقاء والضيوف.", "False. Friends and neighbours join too.", "خطأ. يحضر الأصدقاء والجيران أيضاً."),
        qa("True or False: In the UK, white wedding dresses symbolize purity/joy.", "صح أم خطأ: يرمز الفستان الأبيض للنقاء والفرح.", "True.", "صح."),
        qa("Complete causative: The bride ........ (have) her hair dressed before the party.", "صيغة السببية في الماضي.", "had her hair dressed.", "had + مفعول + V3."),
        qa("Complete causative: Did you ........ your car repaired?", "اختر الصيغة الصحيحة.", "get / have.", "get أو have."),
        qa("Complete future continuous: At 8 p.m. tomorrow, the guests ........ (dance).", "أكمل المستقبل المستمر.", "will be dancing.", "will be dancing."),
        qa("What is an 'invitation card'?", "ما هي بطاقة الدعوة؟", "A written card inviting guests with time, date, and hall location.", "بطاقة تدعو الضيوف وتتضمن الزمان والمكان."),
        qa("How do we politely accept or decline a wedding invitation?", "كيف ترد بأدب على دعوة؟", "I'd love to come! / I'm sorry I can't, thank you for inviting me.", "يسعدني الحضور / أعتذر بشدة وشكراً للدعوة."),
        qa("Translate 'ceremony' and 'procession'.", "ترجم ceremony و procession.", "مراسم / حفل و موكب.", "مراسم وموكب."),
        qa("What does a wedding ring symbolize?", "إلى ماذا يرمز خاتم الزواج؟", "Unending love and commitment.", "الحب الأبدي والارتباط."),
        qa("Why is keeping family traditions valuable?", "لماذا يفيد الحفاظ على التقاليد العائلية؟", "It keeps heritage alive and strengthens community bonds.", "يحفظ التراث ويقوي الروابط الاجتماعية."),
      ],
    },
    {
      id: "ps-p4prep-marshes-health",
      kind: "passage",
      unitNumber: 6,
      lessonId: "p4prep-u6-l7",
      titleAr: "قطعة استعادة جنة عدن (الأهوار) والصحة والتغذية (Restoring the Garden of Eden & Nutrition)",
      titleEn: "Restoring the Garden of Eden + Nutrition & Health",
      teacherCredit: "القطعتان الأساسيتان للوحدة السادسة + 20 سؤالاً وجواباً",
      paragraphs: [
        p(
          "The Iraqi Marshlands between the Tigris and Euphrates rivers were once one of the largest wetlands in the world, often called the 'Garden of Eden' and home to ancient Sumerian culture, reeds, water buffalo, and millions of birds. In the 1990s, draining and canals nearly destroyed this miracle ecosystem—forcing local Marsh Arabs to leave.",
          "كانت الأهوار العراقية بين دجلة والفرات إحدى أكبر الأراضي الرطبة في العالم، ولُقبت بـ«جنة عدن» وموطن الحضارة السومرية والجاموس والملايين من الطيور. وفي التسعينيات كاد التجفيف يدمر هذا النظام البيئي الفريد."
        ),
        p(
          "After 2003, Iraqis and international environmental scientists began breaking dykes to restore water to the marshes! Gradually, reeds grew back, fish returned, and migrating birds came home. Unit 6 also highlights healthy nutrition for humans: eating vitamin-rich vegetables (Vitamin C in oranges, Vitamin A in carrots, Vitamin D from sunlight), proteins for muscles, and calcium for strong bones.",
          "وبعد عام 2003 بدأ العراقيون وعلماء البيئة إعادة غمر الأهوار بالمياه! فعاد القصب والأسماك والطيور المهاجرة تدريجياً. كما تسلط الوحدة السادسة الضوء على التغذية السليمة: فيتامينات الخضراوات والفاكهة، والبروتين للعضلات، والكالسيوم للعظام القوية."
        ),
      ],
      bookletQAs: [
        qa("Why were the Iraqi marshes called 'the Garden of Eden'?", "لماذا سُميت الأهوار بجنة عدن؟", "Because of their lush water, rich wildlife, and ancient fertile history.", "لوفرة مياهها وتنوع أحيائها وخصوبتها التاريخية."),
        qa("Where are the Iraqi Marshes located?", "أين تقع الأهوار العراقية؟", "In southern Iraq between the Tigris and Euphrates rivers.", "في جنوب العراق بين نهري دجلة والفرات."),
        qa("What happened to the marshes in the 1990s?", "ماذا حدث للأهوار في التسعينيات؟", "They were drained, drying up the land and destroying wildlife habitats.", "تعرضت للتجفيف وتدمير مواطن الحياة البرية."),
        qa("What did engineers do after 2003 to save the marshes?", "ماذا فعل المهندسون بعد 2003 لإنقاذها؟", "Opened dykes and flooded parts of the wetlands again.", "فتحوا السداد وأعادوا إغمارها بالمياه."),
        qa("What is a 'marsh' / wetland?", "ما هو المقصود بالـ marsh؟", "Low wet land partly covered by shallow water and reeds.", "أرض منخفضة مغطاة بالمياه الضحلة والقصب."),
        qa("What threatens the marshes even after restoration?", "ما الخطر الذي ما زال يهدد الأهوار اليوم؟", "Climate change, low river water levels, and pollution.", "تغير المناخ وشح المياه والتلوث."),
        qa("Which vitamin is found in carrots and helps eyesight?", "أي فيتامين في الجزر ويفيد النظر؟", "Vitamin A.", "فيتامين A."),
        qa("Which vitamin is found in oranges and fights colds?", "أي فيتامين في البرتقال ويقاوم الزكام؟", "Vitamin C.", "فيتامين C."),
        qa("How do our bodies make Vitamin D?", "كيف يصنع جسمنا فيتامين D؟", "From morning sunlight (and eggs/fish).", "من أشعة الشمس."),
        qa("What mineral builds strong teeth and bones?", "ما المعدن الذي يقوي العظام والأسنان؟", "Calcium (found in milk and dairy).", "الكالسيوم."),
        qa("Why do our bodies need protein?", "لماذا يحتاج الجسم للبروتين؟", "To build and repair muscles and body tissues.", "لبناء وإصلاح العضلات والأنسجة."),
        qa("True or False: Reeds returned quickly once water came back to the marshes.", "صح أم خطأ: عاد القصب بسرعة بعد رجوع المياه للأهوار.", "True.", "صح."),
        qa("True or False: Junk food is high in vitamins and fibre.", "صح أم خطأ: الوجبات السريعة غنية بالفيتامينات والألياف.", "False. High in unhealthy fat, salt, and sugar.", "خطأ."),
        qa("True or False: 'May / Might' express possibility (maybe).", "صح أم خطأ: تستخدم may/might للتعبير عن الاحتمال.", "True.", "صح."),
        qa("Complete modal: You ........ (should / mustn't) eat too much salt.", "اختر أداة النصيحة السلبية.", "shouldn't / mustn't.", "لا ينبغي."),
        qa("Complete modal: Take an umbrella; it ........ (might / must) rain.", "أكمل جملة الاحتمال.", "might.", "might (ربما)."),
        qa("What does 'restore' mean?", "ما معنى كلمة restore؟", "To bring something back to its former good condition.", "يستعيد / يعيد للحالة الأصلية."),
        qa("What does 'ecosystem' mean?", "ما معنى ecosystem؟", "All living plants, animals, and water/soil working together in one area.", "النظام البيئي المتكامل."),
        qa("Give two animals found in Iraqi marshes.", "اذكر حيوانين يعيشان في أهوار العراق.", "Water buffalo and marsh birds (or otters/fish).", "جاموس الماء والطيور المهاجرة."),
        qa("Why should Iraqis cherish the Marshes?", "لماذا يعتز العراقيون بالأهوار؟", "Because they represent 5,000 years of natural and cultural heritage.", "لأنها إرث طبيعي وحضاري عمره آلاف السنين."),
      ],
    },
    {
      id: "ps-p4prep-oil-gps",
      kind: "passage",
      unitNumber: 7,
      lessonId: "p4prep-u7-l4",
      titleAr: "قطعة من الأرض إلى المصفاة وجهاز الملاحة GPS (From the Earth to the Refinery & GPS)",
      titleEn: "Petroleum Refining + Weather Satellites & GPS Receivers",
      teacherCredit: "القطع العلمية المقررة للوحدة السابعة + 20 سؤالاً وجواباً",
      paragraphs: [
        p(
          "1) From the Earth to the Refinery: Petroleum (crude oil) formed millions of years ago from tiny sea plants and animals buried under rock. Geologists use satellites, radar maps, and seismic testing to find oil underground; drilling rigs bring it up, pipelines transport it, and oil refineries heat crude oil inside fractional distillation towers to turn it into petrol, diesel, kerosene, jet fuel, and raw materials for plastics and medicines!",
          "1) من باطن الأرض إلى المصفاة: تكوّن النفط الخام قبل ملايين السنين من كائنات بحرية دقيقة تحت الصخور. ويستخدم الجيولوجيون الأقمار الصناعية والخرائط الزلزالية لاكتشافه، ثم تُحفر الآبار ويُنقل بالأنابيب إلى المصافي حيث يُقطَّر إلى بنزين وديزل وكيروسين ومواد لصناعة البلاستيك والأدوية!"
        ),
        p(
          "2) GPS Receivers & Satellites: A GPS (Global Positioning System) receiver works using signals from a network of 24+ satellites orbiting Earth! Drivers, sailors, hikers, and emergency pilots rely on GPS maps to locate their exact position anywhere in the world—even during storms when visibility drops!",
          "2) جهاز GPS والأقمار الصناعية: يعمل مستقبل نظام تحديد المواقع العالمي عبر إشارات أكثر من 24 قمراً صناعياً تدور حول الأرض! ويعتمد السائقون والبحارة والملاحون والطوارئ عليه لتحديد مواقعهم بدقة في أي مكان."
        ),
      ],
      bookletQAs: [
        qa("How was petroleum formed millions of years ago?", "كيف تكوّن النفط قبل ملايين السنين؟", "From dead tiny sea animals and plants buried under mud, sand, and heat/pressure.", "من بقايا كائنات بحرية دقيقة تحت طبقات الصخور والضغط والحرارة."),
        qa("How do scientists look for petroleum?", "كيف يبحث العلماء عن النفط؟", "Using satellite photographs, radar maps, and seismic waves.", "باستخدام صور الأقمار الصناعية والرادار والموجات الزلزالية."),
        qa("How is crude oil brought out and sent to refineries?", "كيف يُستخرج النفط ويُنقل للمصافي؟", "By drilling wells and transporting it via pipelines or tankers.", "بحفر الآبار ونقله عبر الأنابيب أو الناقلات."),
        qa("What happens at an oil refinery?", "ماذا يحدث في مصفاة النفط؟", "Crude oil is heated and separated (refined) into petrol, diesel, gas, and plastics.", "تقطير وفصل النفط الخام إلى مشتقات نافعة."),
        qa("Name four everyday products made from oil derivatives.", "اذكر أربعة منتجات تُصنع من مشتقات النفط.", "Petrol, plastic bags, car tyres, and medicines/detergents.", "البنزين، البلاستيك، الإطارات، وبعض الأدوية."),
        qa("What does GPS stand for?", "إلى ماذا يرمز اختصار GPS؟", "Global Positioning System.", "نظام تحديد المواقع العالمي."),
        qa("How does a GPS receiver know where you are?", "كيف يحدد جهاز GPS موقعك؟", "By measuring signals from several satellites orbiting Earth.", "بحساب الإشارات القادمة من عدة أقمار صناعية."),
        qa("Who uses GPS receivers most?", "من يستخدم أجهزة GPS بكثرة؟", "Pilots, ships' captains, car drivers, fishermen, and hikers.", "الطيارون وقباطنة السفن والسائقون والمتسلقون."),
        qa("How do weather satellites help forecasters?", "كيف تساعد أقمار الطقس خبراء الأرصاد؟", "By sending live cloud, temperature, and storm images from space.", "بإرسال صور حية للسحب والعواصف ودرجات الحرارة."),
        qa("Why is a refinery near Basra or Baiji important?", "ما أهمية المصافي مثل مصفى البصرة وبيجي؟", "They produce fuel and energy needed across Iraq.", "توفر الوقود والطاقة اللازمة للبلاد."),
        qa("True or False: Crude oil can be put straight into a car engine.", "صح أم خطأ: يوضع النفط الخام مباشرة في السيارة.", "False. It must be refined into petrol/diesel first.", "خطأ. يجب تكريره أولاً."),
        qa("True or False: GPS needs internet Wi-Fi to receive satellite signals.", "صح أم خطأ: يحتاج GPS إلى واي فاي دائماً لاستقبال القمر الصناعي.", "False. GPS works anywhere outdoors using satellite radio waves.", "خطأ. يعتمد على موجات الأقمار الصناعية."),
        qa("True or False: Natural gas is often found near petroleum.", "صح أم خطأ: يوجد الغاز الطبيعي غالباً قرب حقول النفط.", "True.", "صح."),
        qa("True or False: A meteorologist studies weather forecasts.", "صح أم خطأ: يدرس عالم الأرصاد توقعات الطقس.", "True.", "صح."),
        qa("Complete reported speech: Ali said, 'I use GPS.' -> Ali said that ........ .", "حوّل للكلام المنقول.", "he used GPS.", "he used GPS."),
        qa("Complete reported speech: She told me, 'Oil is vital.' -> She told me ........ .", "حوّل للكلام المنقول.", "that oil was vital.", "that oil was vital."),
        qa("What is the difference between 'say' and 'tell' in reported speech?", "ما الفرق بين say و tell؟", "'Tell' requires an object (told me); 'say' does not require one.", "tell تتبع بمفعول به (told me)، و say لا تحتاج."),
        qa("Translate 'crude oil' and 'pipeline'.", "ترجم crude oil و pipeline.", "نفط خام و خط أنابيب.", "نفط خام وخط أنابيب."),
        qa("Why must we use fossil fuels carefully?", "لماذا يجب الحفاظ على الوقود الأحفوري؟", "They are non-renewable and burning too much causes air pollution.", "لأنها غير متجددة وكثرة حرقها تلوث الهواء."),
        qa("What renewable energy source can complement oil in Iraq?", "ما الطاقة المتجددة المناسبة في العراق؟", "Solar energy (plenty of sunshine).", "الطاقة الشمسية."),
      ],
    },
    {
      id: "ps-p4prep-poetry",
      kind: "literature",
      unitNumber: 8,
      lessonId: "p4prep-u8-l3",
      titleAr: "الأدب المقرر (3): قسم الشعر ومفاهيمه (Literature Focus: Poetry & Famous Poems)",
      titleEn: "Literature Focus: Poetry Elements, Yeats & Classic Verse",
      teacherCredit: "قسم الأدب والشعر للرابع الإعدادي + 20 سؤالاً وجواباً",
      paragraphs: [
        p(
          "In the Fourth Preparatory Literature Focus, students learn how poetry differs from prose stories! Poetry uses rhythm (the musical beat of stressed syllables), rhyme (words ending in similar sounds like sun/run), stanza (a grouped set of lines in a poem), imagery (word pictures that appeal to the five senses), and figures of speech such as simile ('brave as a lion'), metaphor ('life is a journey'), and personification ('the wind whispered').",
          "في قسم الأدب للرابع الإعدادي، يتعرف الطالب على عناصر الشعر وتمييزه عن النثر: الإيقاع (rhythm)، والقافية (rhyme)، والمقطع الشعري (stanza)، والصورة الشعرية (imagery)، وأدوات التشبيه كالتشبيه الصريح (simile بـ like/as) والاستعارة (metaphor) والتشخيص (personification كإعطاء صفة إنسان للطبيعة)."
        ),
        p(
          "Famous poems studied at this level—such as W.B. Yeats's 'When You Are Old' and classic nature verses—teach appreciation for inner character, kindness, nature's beauty, and reflection on time passing. Students should know how to identify the poet's tone, main theme, rhyme scheme (ABAB / AABB), and moral message.",
          "وتعلّم القصائد المقررة تذوق جمال اللغة والتأمل في القيم الإنسانية والطبيعة ومرور الزمن، مع تدريب الطالب على استخراج نبرة الشاعر، والفكرة الرئيسية، ونظام القافية (مثل ABAB أو AABB)، والمغزى الأدبي."
        ),
      ],
      bookletQAs: [
        qa("What is a 'stanza' in a poem?", "ما المقصود بـ stanza في الشعر؟", "A group of lines forming a unit in a poem (like a paragraph in prose).", "مقطع شعري يتكون من مجموعة أبيات."),
        qa("What is 'rhyme'?", "ما هي القافية (rhyme)؟", "The repetition of similar ending sounds in two or more words (e.g. night / light).", "تشابه الأصوات في نهايات الأبيات."),
        qa("What is 'alliteration'?", "ما هو الجناس الاستهلالي (alliteration)؟", "Repetition of the same initial consonant sound (e.g. 'wild wind whispers').", "تكرار نفس الحرف الصامت في بداية الكلمات المتقاربة."),
        qa("What is a 'simile'?", "ما هو التشبيه (simile)؟", "Comparing two things using 'like' or 'as' (e.g., as cold as ice).", "مقارنة باستخدام like أو as."),
        qa("What is a 'metaphor'?", "ما هي الاستعارة (metaphor)؟", "Saying something IS something else directly without 'like/as' (e.g., 'Time is a thief').", "تشبيه مباشر بدون like أو as."),
        qa("What is 'personification'?", "ما هو التشخيص (personification)؟", "Giving human feelings or actions to non-human things (e.g., 'the sun smiled').", "منح صفات البشر لغير العاقل."),
        qa("What is 'imagery'?", "ما هي الصورة الشعرية (imagery)؟", "Vivid descriptive language appealing to sight, sound, touch, taste, or smell.", "لغة حسية ترسم صورة ذهنية للقارئ."),
        qa("Who wrote 'When You Are Old'?", "من كتب قصيدة When You Are Old؟", "William Butler Yeats (W.B. Yeats).", "وليام بتلر ييتس."),
        qa("Where was W.B. Yeats from?", "ما جنسية الشاعر ييتس؟", "He was an Irish poet (won the Nobel Prize in 1923).", "شاعر إيرلندي."),
        qa("How do we find a poem's rhyme scheme?", "كيف نحدد نظام القافية (rhyme scheme)؟", "Assign letters (A, B, C...) to the ending sounds of each line.", "بإعطاء حروف متطابقة لنهايات الأبيات المتشابهة."),
        qa("True or False: Every poem must be 100 pages long.", "صح أم خطأ: كل قصيدة طويلة جداً كالرواية.", "False. Poems express deep meaning concisely.", "خطأ. تعبر القصيدة بإيجاز وبلاغة."),
        qa("True or False: 'She is as fast as a gazelle' is a simile.", "صح أم خطأ: هذه الجملة تشبيه (simile).", "True.", "صح (تحتوي as ... as)."),
        qa("True or False: 'The angry sea roared' is personification.", "صح أم خطأ: الجملة تشخيص.", "True.", "صح."),
        qa("True or False: A poet and a novelist are the exact same term.", "صح أم خطأ: الشاعر والروائي كلمتان لنفس الشيء.", "False. Poet writes poems; novelist writes novels.", "خطأ."),
        qa("Complete: 'Novel' is fiction prose; 'drama' is written to be performed on ........ .", "أكمل: تُؤدى المسرحية على ........ .", "stage.", "خشبة المسرح."),
        qa("Complete: 'Rhythm' creates a musical ........ when a poem is read aloud.", "أكمل: الإيقاع يصنع ........ موسيقياً.", "beat.", "إيقاعاً / وزناً."),
        qa("Translate 'tone' and 'theme' in literature.", "ترجم tone و theme في الأدب.", "النبرة / الجو العاطفي و الفكرة الرئيسية.", "النبرة والموضوع الرئيسي."),
        qa("Give an example of words that rhyme with 'sea'.", "أعطِ كلمات تقفّى مع sea.", "tree, free, be, three.", "tree / free / three."),
        qa("Why is literature studied in high school?", "لماذا ندرس الأدب في الإعدادية؟", "To build empathy, cultural understanding, and rich vocabulary.", "لتنمية الذوق والثقافة والمفردات."),
        qa("Compare Robert Louis Stevenson and Jules Verne (4th Prep authors).", "اذكر العملين الروائيين المقررين بالرابع الإعدادي.", "Stevenson wrote Treasure Island; Verne wrote Around the World in 80 Days.", "ستيفنسون (جزيرة الكنز) وفيرن (حول العالم في 80 يوماً)."),
      ],
    },
  ],
  activityExercisesByUnit: {
    1: [
      exItem("Indirect question: What time does the library close? -> Do you know...", "Do you know what time the library closes?", "ترتيب الجملة الخبرية في السؤال غير المباشر."),
      exItem("This textbook is very (boring / bored); I feel (boring / bored).", "boring / bored", "صفة الشئ -ing والشعور -ed."),
      exItem("Canada's capital is ........ and its official languages are ........ and ........ .", "Ottawa / English / French", "حقائق قطعة كندا."),
    ],
    2: [
      exItem("Past perfect vs Past simple: After they ........ (finish) the project, they went home.", "had finished", "الحدث الأسبق ماضي تام."),
      exItem("Both Samira ........ Nadia volunteer at school.", "and", "Both ... and."),
      exItem("Can you ........ (borrow / lend) me your charger? / I want to ........ (borrow / lend) it.", "lend / borrow", "الفرق بين يقرض ويستعير."),
    ],
    3: [
      exItem("She ........ (live) in Najaf since 2019. (Present Perfect Continuous)", "has been living", "استمرارية الفعل لغاية الآن."),
      exItem("Articles: ........ Nile flows into ........ Mediterranean Sea.", "The / the", "أنهار وبحار تأخذ the."),
      exItem("Been vs Gone: Ahmed is at home now, he has ........ (been / gone) to the market.", "been", "ذهب وعاد -> been."),
    ],
    4: [
      exItem("Pros & Cons essay: Balance advantages using 'On the one hand / However'.", "كتابة متوازنة لموضوع سنة الفجوة", "ربط الفقرات المتقابلة."),
      exItem("Correct tense: While I walked, I saw him. -> While I ........", "was walking", "ماضي مستمر بعد While."),
    ],
    5: [
      exItem("Causative: We are going to have our house ........ (paint) before the wedding.", "painted", "have + مفعول + V3."),
      exItem("He got his photo ........ (take) at the studio.", "taken", "التصريف الثالث من take."),
      exItem("Future continuous: At 9 p.m., we ........ (celebrate) Eid.", "will be celebrating", "حدث مستمر في وقت محدد بالمستقبل."),
    ],
    6: [
      exItem("Modal obligation/advice: Doctors say we ........ eat vegetables every day.", "should / must", "نصيحة طبية."),
      exItem("Possibility: Take a sweater; it ........ be cold in the mountains.", "might / may", "احتمالية."),
      exItem("Vitamin C -> citrus fruits | Calcium -> ........ | Vitamin A -> ........", "dairy/milk / carrots", "العناصر الغذائية."),
    ],
    7: [
      exItem("Reported speech: 'We can save energy,' said Tareq. -> Tareq said that they ........ save energy.", "could", "تحويل can إلى could."),
      exItem("Reported speech: 'I visited the refinery yesterday,' she told me. ->", "She told me that she had visited the refinery the day before.", "تحويل الماضي البسيط لماضي تام والظرف."),
      exItem("GPS uses signals from at least 24 ........ .", "satellites", "الأقمار الصناعية."),
    ],
    8: [
      exItem("Identify figure of speech: 'Long John Silver was as cunning as a fox.'", "Simile", "تشبيه بوجود as ... as."),
      exItem("Match author: Treasure Island -> ........ | Around the World -> ........", "R.L. Stevenson / Jules Verne", "مؤلفو الأدب."),
    ],
  },
};

export const prep5Extra = {
  essays: [
    {
      id: "essay-p5prep-u2",
      unitNumber: 2,
      lessonId: "p5prep-u2-l6",
      titleAr: "إنشاء الوحدة 2: الإنترنت والهواتف النقالة — الفوائد والأضرار (Internet & Mobile Phones)",
      titleEn: "Advantages and Disadvantages of Mobile Phones and the Internet",
      teacherCredit: "نموذج الخامس الإعدادي — الوحدة الثانية",
      paragraphs: [
        p(
          "Modern communication tools such as the internet and mobile phones have become essential in everyday life. On the one hand, they allow us to contact family and friends instantly, download study materials, and solve emergencies quickly from anywhere.",
          "أصبحت وسائل التواصل الحديثة كالإنترنت والهواتف النقالة جزءاً أساسياً من حياتنا اليومية؛ فمن جهة، تمكّننا من التواصل الفوري مع الأهل والأصدقاء، وتحميل المواد الدراسية، والتصرف السريع في حالات الطوارئ من أي مكان."
        ),
        p(
          "On the other hand, excessive use can cause eye strain, sleep loss, and distracted driving, and social media can sometimes waste valuable study time. In conclusion, we must use technology wisely and balance screen time with real-life family communication.",
          "ومن جهة أخرى، فإن الإفراط في استخدامها يسبب إجهاد العين وقلة النوم وتشتت الانتباه أثناء القيادة، كما قد تهدر مواقع التواصل وقت الدراسة الثمين. وخلاصة القول، علينا استخدام التكنولوجيا بحكمة وموازنة وقت الشاشات مع حياتنا الواقعية."
        ),
      ],
      tipsAr: ["استعمل عبارات الربط: On the one hand, On the other hand, In conclusion."],
    },
    {
      id: "essay-p5prep-u3",
      unitNumber: 3,
      lessonId: "p5prep-u3-l6",
      titleAr: "إنشاء الوحدة 3: حماية الحيوانات المهددة بالانقراض (Protecting Endangered Animals)",
      titleEn: "Write an essay on how we can protect endangered animals",
      teacherCredit: "نموذج الخامس الإعدادي — الوحدة الثالثة",
      paragraphs: [
        p(
          "Dozens of rare animals across the globe—such as the Arabian oryx, snow leopard, and sea turtle—face extinction because of illegal hunting, pollution, and habitat destruction. If governments do not enforce strict laws, these magnificent creatures will vanish forever.",
          "تواجه عشرات الحيوانات النادرة حول العالم — مثل المها العربي والنمر الثلجي والسلاحف البحرية — خطر الانقراض بسبب الصيد غير القانوني والتلوث وتدمير المواطن الطبيعية. وإذا لم تطبق الحكومات قوانين صارمة فستختفي للأبد."
        ),
        p(
          "Fortunately, creating wildlife reserves, breeding rare species safely, and educating students can save them—just as conservation efforts rescued the Arabian oryx! Unless we protect nature today, future generations will only see these animals in photographs.",
          "ولحسن الحظ، فإن إنشاء المحميات الطبيعية وإكثار الأنواع النادرة بأمان وتوعية الطلبة كفيلة بإنقاذها — تماماً كما أنقذت جهود الحماية المها العربي! وما لم نحمِ الطبيعة اليوم فلن تراها الأجيال القادمة إلا في الصور."
        ),
      ],
      tipsAr: ["استخدم الجمل الشرطية الأولى و unless داخل الإنشاء."],
    },
    {
      id: "essay-p5prep-u5",
      unitNumber: 5,
      lessonId: "p5prep-u5-l6",
      titleAr: "إنشاء الوحدة 5: الطعام السريع مقابل الغذاء الصحي المنزلي (Fast Food vs Healthy Diet)",
      titleEn: "Fast Food vs Home-Cooked Healthy Meals",
      teacherCredit: "نموذج الخامس الإعدادي — الوحدة الخامسة",
      paragraphs: [
        p(
          "Fast food restaurants have become extremely popular with young people because burgers, fries, and soft drinks are quick, tasty, and cheap. However, eating junk food too often floods the body with excess calories, salt, and saturated fat.",
          "أصبحت مطاعم الوجبات السريعة واسعة الانتشار بين الشباب لأنها سريعة ولذيذة ورخيصة، غير أن الإكثار من الأطعمة السريعة يغرق الجسم بالسعرات الفائضة والأملاح والدهون المشبعة."
        ),
        p(
          "In contrast, traditional home-cooked meals prepared with fresh vegetables, olive oil, whole grains, and grilled fish nourish our bodies safely. I wish more students realized earlier how daily food choices shape their long-term energy and heart health!",
          "وفي المقابل، تغذي الوجبات المنزلية المعدة بالخضراوات الطازجة والحبوب والسمك المشوي أجسامنا بأمان. وكم أتمنى لو أدرك الطلبة أن اختياراتهم الغذائية اليومية تصنع صحتهم على المدى الطويل!"
        ),
      ],
      tipsAr: ["استخدم تعبير التمني I wish أو القاعدة الوجوبية must/don't have to."],
    },
    {
      id: "essay-p5prep-u6",
      unitNumber: 6,
      lessonId: "p5prep-u6-l7",
      titleAr: "إنشاء الوحدة 6: تقييم برنامج تلفزيوني أو وثائقي (Review of a TV Programme)",
      titleEn: "Write a review of an interesting TV documentary or film",
      teacherCredit: "نموذج الخامس الإعدادي — الوحدة السادسة",
      paragraphs: [
        p(
          "Last weekend, I watched a fascinating nature documentary titled 'Wonders of Mesopotamia' on television. The programme was directed and filmed across Iraq, showing breathtaking aerial views of ancient Babylon, snowy Kurdistan peaks, and the southern Marshes.",
          "في عطلة نهاية الأسبوع الماضية، شاهدت برنامجاً وثائقياً مذهلاً بعنوان «عجائب بلاد الرافدين» على التلفاز. وقد صُوّر البرنامج وأُخرج في أنحاء العراق، عارضاً مشاهد جوية خلابة لبابل وجبال كردستان وأهوار الجنوب."
        ),
        p(
          "The presenter interviewed local archaeologists and wildlife photographers who explained how ancient rivers shaped Iraqi civilization. The script was informative, clearly explained, and accompanied by calming background music. I strongly recommend this documentary to every student interested in history and nature!",
          "وأجرى المقدم مقابلات مع علماء آثار ومصوري حياة برية شرحوا كيف صنعت الأنهار حضارة العراق. وأوصي كل طالب مهتم بالتاريخ والطبيعة بمشاهدته!"
        ),
      ],
      tipsAr: ["وظف المبني للمجهول (was filmed / was directed) في التقييم."],
    },
    {
      id: "essay-p5prep-u7",
      unitNumber: 7,
      lessonId: "p5prep-u7-l7",
      titleAr: "إنشاء الوحدة 7: التلوث البيئي وإعادة التدوير (Pollution & Recycling)",
      titleEn: "Write about stopping pollution and protecting the environment",
      teacherCredit: "نموذج الخامس الإعدادي — الوحدة السابعة",
      paragraphs: [
        p(
          "Environmental pollution has become one of the greatest challenges facing modern cities. Exhaust fumes from traffic, industrial factory smoke, and single-use plastics damage clean air, rivers, and farmland alike.",
          "أصبح التلوث البيئي من أكبر التحديات التي تواجه المدن الحديثة؛ إذ تضر عوادم السيارات ودخان المصانع والبلاستيك أحادي الاستخدام بالهواء النقي والأنهار والأراضي الزراعية."
        ),
        p(
          "Fortunately, everyone can contribute to cleaner cities! If people had recycled plastic and used public transport earlier, pollution levels would be lower today. We should sort household waste, plant more street trees, and switch off unused lights to protect our planet.",
          "ولحسن الحظ يستطيع الجميع المساهمة! لو قام الناس بإعادة التدوير واستخدموا النقل العام مبكراً لانخفض التلوث اليوم. لذا علينا فرز النفايات وزراعة الأشجار وإطفاء الأنوار غير المستخدمة لحماية كوكبنا."
        ),
      ],
      tipsAr: ["ادمج الشرطية الثالثة (If people had recycled..., ...would have been...) والأفعال المركبة (switch off / cut down)."],
    },
  ],
  passagesAndStories: [
    {
      id: "ps-p5prep-culture",
      kind: "passage",
      unitNumber: 1,
      lessonId: "p5prep-u1-l6",
      titleAr: "قطعة رمضان، سوق الشورجة، ومهرجان بابل الدولي (Ramadan, Souq Al-Shorja & Babylon Festival)",
      titleEn: "Ramadan in Iraq, Souq Al-Shorja & Babylon International Festival",
      teacherCredit: "قطع الوحدة الأولى كاملة + 20 سؤالاً وجواباً للخامس الإعدادي",
      paragraphs: [
        p(
          "1) Ramadan in Iraq: During the holy month of Ramadan, Muslims fast from dawn until dusk, then break fast at sunset (Iftar) with dates, lentil soup, and family dishes before praying at the mosque and visiting neighbours late into the peaceful evenings.\n2) Souq Al-Shorja: Located in historic Baghdad, Souq Al-Shorja is one of Iraq's oldest and liveliest commercial markets, famous since Abbasid times for spices, dried fruits, nuts, perfumes, and wholesale goods.",
          "1) رمضان في العراق: يصوم المسلمون من الفجر حتى الغروب ثم يفطرون على التمر والشوربة ويجتمعون مع العائلة والجيران في أجواء روحانية.\n2) سوق الشورجة: يقع في قلب بغداد التاريخية وهو من أقدم وأشهر أسواق العراق، يشتهر بالتوابل والمكسرات والعطور وتجارة الجملة."
        ),
        p(
          "3) Babylon International Festival: First held in 1987 in the ancient city of Babylon, this major cultural festival hosts poets, musicians, theatre troupes, and artists from Iraq and around the world inside the historic Babylon amphitheatre, celebrating Mesopotamian heritage alongside modern arts!",
          "3) مهرجان بابل الدولي: انطلق عام 1987 في مدينة بابل الأثرية، ويستضيف الشعراء والموسيقيين والفرق المسرحية والفنانين من العراق والعالم على المسرح البابلي احتفاءً بالإرث الحضاري العريق."
        ),
      ],
      bookletQAs: [
        qa("When was the first Babylon International Festival held?", "متى أُقيم أول مهرجان بابل الدولي؟", "In 1987.", "عام 1987."),
        qa("Where does the Babylon Festival take place?", "أين يُقام مهرجان بابل؟", "In the ancient city of Babylon (at the Babylonian theatre/amphitheatre).", "في مدينة بابل الأثرية."),
        qa("Who participates in the Babylon Festival?", "من يشارك في مهرجان بابل؟", "Poets, musicians, theatre actors, dancers, and writers from many countries.", "الشعراء والموسيقيون والمسرحيون والكتاب من دول عديدة."),
        qa("What are the three main halls/venues used at Babylon?", "ما أبرز المسارح المستخدمة في بابل؟", "The Babylonian Theatre, the Temple of Ninmah, and Al-Arsh Hall.", "المسرح البابلي ومعبد نينماخ وقاعة العرش."),
        qa("Why is Souq Al-Shorja famous in Baghdad?", "بماذا يشتهر سوق الشورجة في بغداد؟", "It is Baghdad's oldest, liveliest wholesale and spice market.", "أقدم وأشهر سوق للتوابل والبضائع بالجملة في بغداد."),
        qa("How do Iraqis break their fast during Ramadan?", "بماذا يبدأ العراقيون الإفطار في رمضان؟", "Usually with dates, water, and warm soup.", "بالتمر والماء والشوربة."),
        qa("What do people often do in Ramadan evenings in Baghdad?", "ماذا يفعل الناس في أمسيات رمضان؟", "Pray Taraweeh, visit relatives, and play traditional games like mheibes.", "يصلون التراويح ويزورون الأقارب ويلعبون المحيبس."),
        qa("What festival celebrates Eid after Ramadan?", "ما العيد الذي يعقب شهر رمضان؟", "Eid al-Fitr.", "عيد الفطر."),
        qa("True or False: Souq Al-Shorja was built five years ago.", "صح أم خطأ: بُني سوق الشورجة قبل خمس سنوات.", "False. It is a centuries-old historic market.", "خطأ. سوق تاريخي قديم جداً."),
        qa("True or False: Only Iraqi artists perform at Babylon Festival.", "صح أم خطأ: يشارك فنانون عراقيون فقط في مهرجان بابل.", "False. International artists from many countries join too.", "خطأ. يشارك فنانون دوليون."),
        qa("True or False: 'Well-known' is a compound adjective.", "صح أم خطأ: well-known صفة مركبة.", "True.", "صح."),
        qa("Complete grammar: I ........ (be) to Babylon twice. (Present perfect)", "أكمل المضارع التام.", "have been.", "have been."),
        qa("Complete grammar: Look! The festival dancers ........ (perform) on stage now.", "أكمل المضارع المستمر.", "are performing.", "are performing."),
        qa("Complete preposition: Are you interested ........ Iraqi heritage?", "أكمل حرف الجر.", "in.", "interested in."),
        qa("Complete preposition: Babylon is famous ........ the Ishtar Gate.", "أكمل حرف الجر.", "for.", "famous for."),
        qa("Complete preposition: The theatre was full ........ excited audiences.", "أكمل حرف الجر.", "of.", "full of."),
        qa("Make compound adjective: A festival that lasts five days -> a ........ festival.", "كوّن صفة مركبة.", "five-day.", "five-day (بدون s)."),
        qa("Translate 'amphitheatre' and 'hospitality'.", "ترجم amphitheatre و hospitality.", "مدرّج / مسرح مفتوح و كرم الضيافة.", "مسرح مدرج وكرم ضيافة."),
        qa("Why do people visit cultural festivals?", "لماذا يحضر الناس المهرجانات الثقافية؟", "To enjoy music, poetry, traditions, and connect with world cultures.", "للاستمتاع بالفنون والتواصل الثقافي."),
        qa("What is 'Baklava'?", "ما هي البقلاوة؟", "A sweet pastry layered with nuts and syrup/honey popular at Eid.", "حلوى تقليدية بالطبقات والمكسرات."),
      ],
    },
    {
      id: "ps-p5prep-internet",
      kind: "passage",
      unitNumber: 2,
      lessonId: "p5prep-u2-l6",
      titleAr: "قطعة الإنترنت والهواتف المحمولة عبر الزمن (The Internet & Mobile Phones)",
      titleEn: "The Internet Revolution & Mobile Phones History",
      teacherCredit: "قطع الوحدة الثانية كاملة + 20 سؤالاً وجواباً للخامس الإعدادي",
      paragraphs: [
        p(
          "The internet started in the 1960s as a US defense network (ARPANET) before Tim Berners-Lee invented the World Wide Web in 1989–1991, turning it into a global library of knowledge! Today, people surf websites, send emails in milliseconds, hold video meetings, and study online courses.",
          "بدأ الإنترنت في الستينيات كشبكة اتصال قبل أن يبتكر تيم بيرنرز لي الشبكة العنكبوتية العالمية عام 1989، ليحوله إلى مكتبة معرفية كونية! واليوم يتصفح الناس المواقع ويرسلون البريد الإلكتروني ويعقدون اجتماعات الفيديو ويتعلمون عن بُعد."
        ),
        p(
          "Meanwhile, mobile phones evolved dramatically since Motorola's first heavy handheld phone in 1973–1983 (weight nearly 1 kg!). Modern lightweight smartphones combine cameras, GPS maps, messaging, and internet access—so useful that doctors, police, and families rely on them daily, though polite users always switch phones off in hospitals, classrooms, and mosques!",
          "أما الهواتف المحمولة فتطورت من هواتف ثقيلة الوزن في السبعينيات إلى هواتف ذكية خفيفة تجمع الكاميرا والخرائط والإنترنت. ومع فائدتها العظيمة للطوارئ والعمل، ينبغي إغلاقها أو صمتها في الصفوف والمستشفيات والمساجد وأثناء القيادة!"
        ),
      ],
      bookletQAs: [
        qa("Who invented the World Wide Web (WWW)?", "من اخترع الشبكة العنكبوتية WWW؟", "Tim Berners-Lee.", "تيم بيرنرز لي."),
        qa("How did the internet first begin?", "كيف بدأ الإنترنت أول الأمر؟", "As a computer communication network for defense/research in the 1960s.", "كشبكة حواسيب للأبحاث والدفاع في الستينيات."),
        qa("What are three common uses of the internet?", "اذكر ثلاثة استخدامات شائعة للإنترنت.", "Sending emails, researching information, shopping/studying online.", "إرسال الإيميلات، البحث العلمي، والتعلم والتسوق."),
        qa("Why were the very first mobile phones impractical?", "لماذا كانت الهواتف المحمولة الأولى غير عملية؟", "They were huge, heavy (around 1 kg), very expensive, and had short battery life.", "كانت ضخمة وثقيلة وغالية وقليلة البطارية."),
        qa("Where shouldn't you use or ring a mobile phone?", "أين لا يجب رنين أو استخدام الهاتف؟", "In classrooms, libraries, hospitals, mosques, and while driving.", "في الصفوف والمكتبات والمستشفيات والمساجد وأثناء القيادة."),
        qa("How do smartphones help in emergencies?", "كيف تساعد الهواتف في الطوارئ؟", "You can call ambulances/police immediately and share your GPS location.", "للاتصال الفوري بالإسعاف ومشاركة الموقع."),
        qa("What does 'downloading' mean?", "ماذا يعني downloading؟", "Transferring files/apps from the internet onto your device.", "التحميل من الإنترنت لجهازك."),
        qa("What is a 'hacker' or online scammer?", "من هو المخترق (hacker)؟", "Someone who tries to break into computer systems illegally.", "من يحاول اقتحام الأنظمة وسرقة البيانات."),
        qa("True or False: Tim Berners-Lee invented the telephone.", "صح أم خطأ: اخترع تيم بيرنرز لي الهاتف.", "False. He invented the World Wide Web.", "خطأ. الشبكة العنكبوتية."),
        qa("True or False: Using a handheld mobile while driving is dangerous.", "صح أم خطأ: استخدام الهاتف باليد أثناء القيادة خطر.", "True.", "صح."),
        qa("True or False: 'So' goes with adjective + that, while 'such' goes with noun phrases.", "صح أم خطأ: القاعدة الفرقية لـ so و such.", "True.", "صح."),
        qa("Complete grammar: The internet is ........ (so / such) useful that everyone uses it.", "أكمل بـ so أو such.", "so.", "so (صفة بدون اسم بعدها)."),
        qa("Complete grammar: It was ........ (so / such) an amazing website that I bookmarked it.", "أكمل بـ so أو such.", "such.", "such (وجود اسم موصوف مفرد an amazing website)."),
        qa("Deduction grammar: He looks very tired; he ........ (must / can't) have stayed up all night online.", "استنتاج بالماضي.", "must.", "must (استنتاج مؤكد)."),
        qa("Deduction grammar: She left her phone here, so she ........ (must / can't) have taken it.", "استنتاج منفي مؤكد.", "can't.", "can't."),
        qa("Imperative grammar: ........ (Not touch / Don't touch) that hot wire!", "صيغة الأمر المنفي.", "Don't touch.", "Don't touch."),
        qa("Translate 'wireless' and 'battery'.", "ترجم wireless و battery.", "لاسلكي و بطارية.", "لاسلكي وبطارية."),
        qa("What does 'social media' refer to?", "إلى ماذا تشير وسائل التواصل الاجتماعي؟", "Platforms and apps for sharing messages, photos, and ideas online.", "تطبيقات مشاركة المحتوى والتواصل."),
        qa("What health risk comes from staring at screens too late?", "ما الضرر الصحي للشاشات ليلاً؟", "Eye strain and sleep problems.", "إجهاد العين واضطراب النوم."),
        qa("Give one tip for protecting passwords online.", "أعطِ نصيحة لحماية كلمات المرور.", "Use strong unique passwords and never share them with strangers.", "كلمات قوية وعدم مشاركتها."),
      ],
    },
    {
      id: "ps-p5prep-oryx",
      kind: "passage",
      unitNumber: 3,
      lessonId: "p5prep-u3-l6",
      titleAr: "قطعة عودة المها العربي ومغامرة بكار (The Arabian Oryx is Back & Endangered Wildlife)",
      titleEn: "The Arabian Oryx Is Back + Conservation Story",
      teacherCredit: "قطع الوحدة الثالثة كاملة + 20 سؤالاً وجواباً للخامس الإعدادي",
      paragraphs: [
        p(
          "The Arabian Oryx—a striking white desert antelope with long straight horns—was once common across the Arabian Peninsula and southern deserts of Iraq. By 1972, illegal hunting by four-wheel-drive vehicles had wiped out the last wild Arabian Oryx! Luckily, a few animals had been kept in private collections and zoos, and conservationists launched 'Operation Oryx' to breed them safely in captivity.",
          "كان المها العربي — وهو ظبي صحراوي أبيض بقرون طويلة مستقيمة — منتشراً في شبه الجزيرة العربية وبوادي جنوب العراق. وبحلول عام 1972 تسبب الصيد الجائر بالسيارات الرباعية في انقراض آخر المها في البرية! ولحسن الحظ احتُفظ ببعضها في حدائق ومحميات فأطلق العلماء عملية إكثارها."
        ),
        p(
          "Years later, small herds were carefully released back into protected reserves in Oman, Jordan, and the Gulf, where rangers guard them against poachers. Today, thousands of Arabian Oryx roam freely again! This conservation triumph—along with similar awareness stories like Bakkar protecting a baby desert creature—shows how determined people can save endangered animals from extinction.",
          "وبعد سنوات أُطلقت قطعان منه مجدداً في محميات محمية بعمان والأردن والخليج تحت حراسة مشددة ضد الصيادين، واليوم تجوب الآلاف البرية بأمان! ويثبت هذا النجاح أن إرادة الإنسان الواعي قادرة على إنقاذ الكائنات المهددة من الانقراض."
        ),
      ],
      bookletQAs: [
        qa("What is the Arabian Oryx?", "ما هو المها العربي؟", "A white desert antelope with long straight horns.", "ظبي صحراوي أبيض بقرون طويلة مستقيمة."),
        qa("Why did the Arabian Oryx become extinct in the wild by 1972?", "لماذا انقرض المها العربي في البرية عام 1972؟", "Because of over-hunting from vehicles with modern rifles.", "بسبب الصيد الجائر بالمركبات والأسلحة الحديثة."),
        qa("How did scientists save the Arabian Oryx from total extinction?", "كيف أنقذ العلماء المها من الانقراض التام؟", "They bred surviving animals safely in zoos and reserves, then released herds back.", "أكثروها في المحميات والحدائق ثم أعادوها للبرية."),
        qa("In which Middle Eastern countries were Oryx reserves set up?", "في أي دول أُنشئت محميات لإعادتها؟", "Oman, Jordan, Saudi Arabia, UAE (the Arabian Peninsula).", "عمان والأردن ودول الخليج."),
        qa("Why are the Oryx's white coats helpful in the desert?", "كيف يفيدها لونها الأبيض في الصحراء؟", "White reflects bright sunlight and helps keep them cool.", "يعكس أشعة الشمس ويحافظ على برودة الجسم."),
        qa("How do rangers protect herds in reserves?", "كيف يحرس الحماة القطعان؟", "By patrolling against poachers and tracking their health.", "بمراقبة الصيادين وتتبع صحة الحيوانات."),
        qa("Name two other endangered animals.", "اذكر حيوانين آخرين مهددين.", "Giant panda and mountain gorilla (or tiger / sea turtle).", "الباندا العملاق وغوريلا الجبال."),
        qa("What does 'extinct' mean?", "ما معنى كلمة extinct؟", "When an entire species dies out and none exist anywhere.", "منقرض (لم يبقَ منه أي فرد)."),
        qa("What is a 'poacher'?", "من هو الـ poacher؟", "A person who hunts protected wild animals illegally.", "صياد غير قانوني."),
        qa("True or False: The Arabian Oryx never existed outside zoos.", "صح أم خطأ: لم يعش المها في البرية أبداً.", "False. It lived across Arabia before 1972 and lives wild again now.", "خطأ."),
        qa("True or False: The Oryx is brown with curly horns.", "صح أم خطأ: لونه بني بقرون ملتوية.", "False. White with long straight horns.", "خطأ. أبيض بقرون طويلة مستقيمة."),
        qa("True or False: Protected reserves help endangered animals recover.", "صح أم خطأ: تساعد المحميات على تعافي الحيوانات.", "True.", "صح."),
        qa("Complete conditional: Zero cond.: If desert plants ........ (get) rain, they bloom.", "أكمل الشرطية الصفرية.", "get.", "get."),
        qa("Complete conditional: 1st cond.: ........ (If / Unless) we stop poaching, tigers will vanish.", "اختر If أو Unless.", "Unless.", "Unless (ما لم / إذا لم)."),
        qa("Complete conditional: 2nd cond.: If I ........ (have) a reserve, I would protect rare birds.", "أكمل الشرطية الثانية.", "had.", "had."),
        qa("Make polite offer using 'Would you like': offer a drink to a guest.", "قدّم عرضاً مهذباً.", "Would you like some water or juice?", "عرض مهذب."),
        qa("Translate 'habitat' and 'conservation'.", "ترجم habitat و conservation.", "الموطن الطبيعي و الحفاظ على البيئة.", "الموطن الطبيعي والحفاظ على البيئة."),
        qa("How does the story of Bakkar support the same theme?", "كيف تدعم قصة بكار الموضوع نفسه؟", "Young people care for lost or hurt desert animals and return them safely.", "مساعدة الأطفال للحيوانات وإعادتها لموطنها."),
        qa("Why shouldn't people buy clothes/souvenirs from endangered animals?", "لماذا لا نشتري منتجات الحيوانات النادرة؟", "It encourages illegal hunting for fur, ivory, or horns.", "لأن الشراء يشجع الصيد الجائر."),
        qa("Give one way Iraq can protect marsh wildlife.", "كيف يحمي العراق طيور الأهوار؟", "Strictly banning hunting during breeding seasons and keeping water flowing.", "منع الصيد وحماية تدفق المياه."),
      ],
    },
    {
      id: "ps-p5prep-nutrition",
      kind: "passage",
      unitNumber: 5,
      lessonId: "p5prep-u5-l6",
      titleAr: "قطعة التغذية والوجبات السريعة وقصة دانا (Food, Packaging & Dana's Story)",
      titleEn: "Food, Energy Drinks, Packaging & Dana's Regret",
      teacherCredit: "قطع الوحدة الخامسة كاملة + 20 سؤالاً وجواباً للخامس الإعدادي",
      paragraphs: [
        p(
          "Modern food packaging uses bright colours, cartoon mascots, and words like 'natural' or 'low-fat' to attract shoppers—so smart consumers always read the nutrition label for hidden sugar, salt, and additives! Unit 5 warns particularly against high-sugar fizzy/energy drinks and fast food loaded with saturated fat.",
          "تستخدم أغلفة الأطعمة الحديثة ألواناً جذابة وشعارات مثل «طبيعي» لجذب المشتري، لذا يقرأ المستهلك الواعي جدول المعلومات الغذائية ليتجنب السكر والملح الخفي! وتحذر الوحدة الخامسة من مشروبات الطاقة والوجبات السريعة الغنية بالدهون المشبعة."
        ),
        p(
          "In 'Dana's Story', young Dana eats unhealthily and rushes carelessly on a school trip/picnic, forgetting her doctor's advice and ending up unwell while wishing: 'If only I had listened to my parents and eaten properly!' The lesson mirrors the grammar of Unit 5: I wish / If only + past perfect to express deep regret about past mistakes.",
          "وفي «قصة دانا»، تهمل دانا النصائح الصحية فتصاب بالمرض وتتمنى بندم: «ليتني استمعت لوالدي وتناولت طعاماً صحياً!» وهو ما يرتبط بقاعدة الندم في الوحدة الخامسة (I wish / If only + ماضي تام)."
        ),
      ],
      bookletQAs: [
        qa("Why do food companies print bright colours on packets?", "لماذا تطبع الشركات ألواناً جذابة على الأغلفة؟", "To attract customers—especially children—into buying snacks.", "لجذب الزبائن وخاصة الأطفال."),
        qa("What should you check on food packaging before buying?", "ماذا تفحص على غلاف الطعام قبل شرائه؟", "The ingredients list, nutrition table (sugar/salt/fat), and expiry date.", "قائمة المكونات والقيمة الغذائية وتاريخ الانتهاء."),
        qa("Why are energy drinks dangerous for teenagers?", "لماذا مشروبات الطاقة خطرة على المراهقين؟", "They contain very high levels of caffeine and sugar, causing headaches and heart racing.", "تحتوي كافيين وسكراً عالياً يضران بالقلب والنوم."),
        qa("What is 'saturated fat' associated with?", "بماذا يرتبط الإكثار من الدهون المشبعة؟", "Weight gain and heart disease.", "زيادة الوزن وأمراض القلب."),
        qa("How did Dana feel after ignoring health advice?", "بماذا شعرت دانا بعد تجاهل النصائح؟", "She felt sick and full of regret ('If only I hadn't...').", "شعرت بالمرض والندم الشديد."),
        qa("Which grammar structure expresses past regret?", "ما الصيغة النحوية للندم على الماضي؟", "I wish / If only + subject + had / hadn't + V3.", "I wish / If only + ماضي تام."),
        qa("Which grammar structure expresses a wish in the present?", "ما الصيغة النحوية للتمني في الحاضر؟", "I wish / If only + subject + past simple (e.g., I wish I knew).", "I wish / If only + ماضي بسيط."),
        qa("What is the difference between 'mustn't' and 'don't have to'?", "ما الفرق بين mustn't و don't have to؟", "Mustn't = forbidden/prohibited; Don't have to = not necessary (optional).", "mustn't تعني ممنوع، و don't have to تعني غير ضروري."),
        qa("True or False: 'Sugar-free' always means zero calories and totally healthy.", "صح أم خطأ: الخالي من السكر صحي تماماً دوماً.", "False. May contain artificial sweeteners or high fat.", "خطأ."),
        qa("True or False: Fresh water is better than fizzy cola after sport.", "صح أم خطأ: الماء أفضل من الكولا بعد الرياضة.", "True.", "صح."),
        qa("True or False: 'You don't have to buy lunch; I packed sandwiches' means it is forbidden.", "صح أم خطأ: الجملة تعني ممنوع شراء الغداء.", "False. It means not necessary.", "خطأ. تعني ليس ضرورياً."),
        qa("Complete regret: He failed because he didn't study. -> If only he ........ (study)!", "عبّر عن الندم.", "had studied.", "had studied."),
        qa("Complete regret: I ate too many sweets. -> I wish I ........ (not eat) them.", "عبّر عن الندم.", "hadn't eaten.", "hadn't eaten."),
        qa("Complete necessity: You ........ (mustn't / don't have to) drive fast near a school.", "اختر الأداة المناسبة للمنع.", "mustn't.", "mustn't."),
        qa("Complete necessity: Tomorrow is Friday, so we ........ (mustn't / don't have to) wake up early for school.", "اختر الأداة المناسبة لعدم الضرورة.", "don't have to.", "don't have to."),
        qa("What are 'calories'?", "ما هي السعرات الحرارية؟", "Units measuring the energy food gives the body.", "وحدات قياس الطاقة في الطعام."),
        qa("Translate 'nutrition' and 'additives'.", "ترجم nutrition و additives.", "التغذية و المضافات الغذائية.", "التغذية والمضافات."),
        qa("Give three healthy snacks instead of crisps.", "أعطِ ثلاث وجبات خفيفة صحية.", "Nuts, yoghurt, and fresh fruit.", "المكسرات، اللبن، والفاكهة."),
        qa("Why is breakfast important before school?", "لماذا الفطور مهم قبل المدرسة؟", "It gives energy to your brain for focus and memory.", "يمد الدماغ بالطاقة والتركيز."),
        qa("What should you do if a medicine's expiry date has passed?", "ماذا تفعل إذا انتهت صلاحية الدواء أو الطعام؟", "Never use or eat it; throw it away safely.", "عدم تناوله والتخلص منه بأمان."),
      ],
    },
    {
      id: "ps-p5prep-media",
      kind: "passage",
      unitNumber: 6,
      lessonId: "p5prep-u6-l7",
      titleAr: "قطعة الإعلام والصحف وبرنامج من سيربح المليون (Media & Who Wants to be a Millionaire)",
      titleEn: "TV Quiz Shows (Who Wants to be a Millionaire?) & Journalism",
      teacherCredit: "قطع الوحدة السادسة كاملة + 20 سؤالاً وجواباً للخامس الإعدادي",
      paragraphs: [
        p(
          "Television quiz shows attract millions of viewers worldwide, and 'Who Wants to Be a Millionaire?' became one of the most famous formats in over 100 countries! Contestants sit in the 'hot seat' answering 15 increasingly hard general-knowledge questions to win the grand prize—using three helpful lifelines: 50:50 (removing two wrong answers), Phone-a-Friend, and Ask the Audience.",
          "تجذب برامج المسابقات الملايين، وأصبح برنامج «من سيربح المليون؟» من أشهر البرامج في أكثر من 100 دولة! يجلس المتسابق للإجابة عن 15 سؤالاً متدرج الصعوبة للفوز بالجائزة الكبرى مستعيناً بثلاث وسائل مساعدة: حذف إجابتين، والاتصال بصديق، ورأي الجمهور."
        ),
        p(
          "In Unit 6, students also study the art of newspaper headlines, news photography, and interviewing—learning how active news ('The reporter interviewed the winner') transforms into formal passive voice ('The winner was interviewed by the reporter'), and how journalists accurately report quotes using Reported Speech!",
          "وفي الوحدة السادسة يدرس الطلبة فنون الصحافة من كتابة العناوين والتصوير وإجراء المقابلات، وتطبيق المبني للمجهول بكل أزمنته والكلام المنقول بدقة."
        ),
      ],
      bookletQAs: [
        qa("How many questions must a contestant answer to win the top prize?", "كم سؤالاً يجب أن يجيب عنه المتسابق للفوز بالجائزة الكبرى؟", "Fifteen (15) general-knowledge questions.", "15 سؤالاً."),
        qa("Name the three lifelines in Who Wants to Be a Millionaire.", "اذكر وسائل المساعدة الثلاث في من سيربح المليون.", "50:50, Phone-a-Friend, and Ask the Audience.", "حذف إجابتين، الاتصال بصديق، ورأي الجمهور."),
        qa("What does the '50:50' lifeline do?", "ماذا تفعل وسيلة 50:50؟", "Removes two of the four wrong multiple-choice options.", "تحذف إجابتين خاطئتين."),
        qa("Why do people love TV quiz shows?", "لماذا يحب الناس برامج المسابقات التلفزيونية؟", "Because they are exciting and test viewers' general knowledge at home.", "لأنها مشوقة وتختبر معلومات المشاهدين."),
        qa("What is a 'documentary'?", "ما هو البرنامج الوثائقي؟", "A non-fiction film or TV programme giving factual information about nature, science, or history.", "برنامج واقعي معلوماتي عن الطبيعة أو التاريخ."),
        qa("What does a 'sub-editor' do in a newspaper?", "ماذا يفعل المدقق/مساعد المحرر؟", "Checks facts, grammar, and spelling and writes short headlines.", "يدقق اللغة والحقائق ويكتب العناوين."),
        qa("Who presents a TV show?", "من يقدم البرنامج التلفزيوني؟", "The presenter / host.", "المقدم (presenter)."),
        qa("True or False: Questions in the quiz show get easier as the prize rises.", "صح أم خطأ: تصبح الأسئلة أسهل كلما ارتفعت الجائزة.", "False. They get harder.", "خطأ. تزداد صعوبة."),
        qa("True or False: 'Phone-a-Friend' lets a contestant call a friend for 30 seconds.", "صح أم خطأ: يسمح الاتصال بصديق بالاستشارة لمدة 30 ثانية.", "True.", "صح."),
        qa("True or False: Newspapers write long complete sentences in big headlines.", "صح أم خطأ: تكتب الصحف جملاً طويلة كاملة في العناوين العريضة.", "False. Headlines are short and punchy.", "خطأ."),
        qa("Transform to passive: 'Someone stole the painting.' ->", "حوّل للمجهول (ماضي).", "The painting was stolen.", "The painting was stolen."),
        qa("Transform to passive: 'They are printing the newspaper.' ->", "حوّل للمجهول (مضارع مستمر).", "The newspaper is being printed.", "The newspaper is being printed."),
        qa("Transform to passive: 'She has written three articles.' ->", "حوّل للمجهول (مضارع تام).", "Three articles have been written.", "Three articles have been written."),
        qa("Transform to passive: 'We must check the facts.' ->", "حوّل للمجهول مع must.", "The facts must be checked.", "The facts must be checked."),
        qa("Report the question: 'Did you win?' she asked me. -> She asked me ........ .", "انقل السؤال.", "if I had won.", "if I had won."),
        qa("Report the question: 'Where is the studio?' he asked. -> He asked ........ .", "انقل السؤال.", "where the studio was.", "where the studio was."),
        qa("Report the command: 'Be quiet!' the director told them. ->", "انقل الأمر.", "The director told them to be quiet.", "told them to be quiet."),
        qa("Translate 'broadcast' and 'audience'.", "ترجم broadcast و audience.", "يبث / إذاعة و جمهور.", "يبث / الجمهور."),
        qa("What makes a reliable journalist?", "ما صفات الصحفي الموثوق؟", "Checking sources, fairness, accuracy, and clear writing.", "التحقق من المصادر والحياد والدقة."),
        qa("What is a 'commercial' on TV?", "ما هو الـ commercial في التلفاز؟", "A short advertisement for products or services.", "إعلان تجاري."),
      ],
    },
    {
      id: "ps-p5prep-caught",
      kind: "passage",
      unitNumber: 7,
      lessonId: "p5prep-u7-l7",
      titleAr: "قطعة تم الإمساك به أخيراً! والمغامرات القصوى (Caught at Last! & Extreme Adventures)",
      titleEn: "Caught at Last! + Pollution & Extreme Outdoor Sports",
      teacherCredit: "قطع الوحدة السابعة كاملة + 20 سؤالاً وجواباً للخامس الإعدادي",
      paragraphs: [
        p(
          "'Caught at Last!' tells a thrilling detective/environmental mystery where police finally catch an illegal wildlife trader / thief thanks to observant citizens, satellite tracking, and careful teamwork! Unit 7 connects environmental awareness with extreme adventures—from climbing snowy peaks to scuba diving on coral reefs—showing how much beauty humans stand to lose if we pollute our air and oceans.",
          "تحكي قطعة «تم الإمساك به أخيراً!» قصة مثيرة عن تعقب المخالفين والقبض عليهم بفضل يقظة المواطنين والتتبع والتعاون! وتربط الوحدة السابعة بين حماية البيئة والمغامرات الطبيعية كالتسلق والغوص قرب الشعاب المرجانية لإدراك ما قد نخسره إذا لوّثنا الأرض والمحيطات."
        ),
        p(
          "Students practise Third Conditional ('If the thief hadn't dropped his clue, the police wouldn't have caught him!'), prefixes that reverse meaning (un-, in-, im-, dis-, il-), and key phrasal verbs (give up, look after, put out, run out of).",
          "ويتمرن الطلبة في هذه الوحدة على الشرطية الثالثة (تخيل عكس ما حدث بالماضي)، وبادئات النفي (un-, im-, in-, dis-, il-)، والأفعال المركبة الأساسية."
        ),
      ],
      bookletQAs: [
        qa("What helped catch the culprit in 'Caught at Last!'?", "ما الذي ساعد في القبض على المتهم في القصة؟", "Careful observation, clues left behind, and quick teamwork with police.", "الملاحظة الدقيقة والقرائن والتعاون مع الشرطة."),
        qa("What are two extreme sports mentioned in Unit 7?", "اذكر رياضتين خطرتين في الوحدة 7.", "Skydiving (parachuting) and scuba diving / mountaineering.", "القفز بالمظلات والغوص / تسلق الجبال."),
        qa("Why are coral reefs in danger today?", "لماذا الشعاب المرجانية مهددة؟", "Ocean warming, plastic pollution, and careless divers/boats.", "احترار المحيطات والتلوث البلاستيكي."),
        qa("What happens when factories release toxic smoke?", "ماذا يحدث عند انبعاث دخان المصانع؟", "It causes air pollution, acid rain, and breathing illnesses.", "تلوث الهواء والأمطار الحمضية وأمراض التنفس."),
        qa("What does the phrasal verb 'give up' mean?", "ما معنى الفعل المركب give up؟", "To stop trying or quit a habit (e.g., give up smoking).", "يقلع عن / يستسلم."),
        qa("What does 'look after' mean?", "ما معنى look after؟", "To take care of someone or something.", "يعتني بـ."),
        qa("What does 'run out of' mean?", "ما معنى run out of؟", "To have no more of something left (e.g., run out of petrol/water).", "ينفد منه."),
        qa("What does 'put out' mean with fire?", "ما معنى put out (a fire)؟", "To extinguish a fire.", "يطفئ حريقاً."),
        qa("Add negative prefix to 'legal', 'possible', 'polite'.", "أضف بادئة النفي المناسبة.", "illegal, impossible, impolite.", "illegal / impossible / impolite."),
        qa("Add negative prefix to 'honest', 'correct', 'happy'.", "أضف بادئة النفي المناسبة.", "dishonest, incorrect, unhappy.", "dishonest / incorrect / unhappy."),
        qa("True or False: Third Conditional describes future plans.", "صح أم خطأ: الشرطية الثالثة تصف خطط المستقبل.", "False. It describes unreal/imagined past situations.", "خطأ. حالات ماضية خيالية."),
        qa("True or False: Acid rain harms forests and lakes.", "صح أم خطأ: تضر الأمطار الحمضية بالغابات والبحيرات.", "True.", "صح."),
        qa("True or False: In 'Put it out', the pronoun 'it' MUST go between verb and particle.", "صح أم خطأ: الضمير يقع في وسط الفعل المركب (put it out).", "True.", "صح."),
        qa("Complete 3rd cond.: If I ........ (know) about the traffic, I would have left early.", "أكمل الشرطية الثالثة.", "had known.", "had known."),
        qa("Complete 3rd cond.: They ........ (not crash) if the driver had slowed down.", "أكمل جواب الشرط الثالث.", "wouldn't have crashed.", "wouldn't have crashed."),
        qa("Complete phrasal verb: Please turn the TV ........ (down / of)—it's too loud.", "اختر الحرف الصحيح.", "down.", "down (يخفض الصوت)."),
        qa("Translate 'volunteer' and 'rescue'.", "ترجم volunteer و rescue.", "متطوع و ينقذ.", "متطوع وينقذ."),
        qa("Name two ways to cut down on plastic waste.", "اذكر طريقتين لتقليل النفايات البلاستيكية.", "Use reusable bags and refillable water bottles.", "أكياس قماشية وقنانٍ قابلة لإعادة التعبئة."),
        qa("Why is planting trees helpful against climate change?", "كيف تساعد الأشجار ضد تغير المناخ؟", "Trees absorb carbon dioxide (CO2) and release oxygen.", "تمتص ثاني أكسيد الكربون وتنتج الأكسجين."),
        qa("What is the moral of 'Caught at Last!'?", "ما العبرة من القصة؟", "Crime never pays, and responsible citizens protect their community.", "الجريمة لا تفيد والمواطن الواعي يحمي مجتمعه."),
      ],
    },
    {
      id: "ps-p5prep-drama-focus",
      kind: "literature",
      unitNumber: 8,
      lessonId: "p5prep-u8-l4",
      titleAr: "الأدب المقرر (3): قسم المسرح وجواد الأسدي (Drama Focus & Jawad Al-Asadi)",
      titleEn: "Literature Focus: Drama Elements & Jawad Al-Asadi (The Tempest & Iraqi Theatre)",
      teacherCredit: "قسم الأدب والمسرح للخامس الإعدادي + 20 سؤالاً وجواباً",
      paragraphs: [
        p(
          "In Fifth Preparatory Literature Focus, students study Drama alongside William Shakespeare's 'The Tempest' and Louisa May Alcott's 'Little Women'! Drama is literature written specifically to be performed by actors on a stage before an audience, built out of dialogue (spoken lines between characters), stage directions (instructions on movement, tone, lighting, and setting), Acts, and Scenes.",
          "في قسم الأدب للخامس الإعدادي، يدرس الطالب فن المسرح إلى جانب مسرحية «العاصفة» لشكسبير ورواية «نساء صغيرات» للويزا ماي ألكوت! فالمسرحية أدب يُكتب ليؤدى على خشبة المسرح أمام جمهور عبر الحوار (dialogue)، وتوجيهات المخرج والمسرح (stage directions)، والفصول (Acts) والمشاهد (Scenes)."
        ),
        p(
          "Students also learn about the rich Iraqi dramatic tradition pioneered by playwrights and directors like Jawad Al-Asadi (born in Karbala, 1947; famous for 'Baghdadi Bath' / 'Hammam Baghdadi' and major Baghdad & international theatre works), contrasting classical tragedy (serious conflict and downfall) with comedy (humour, mistaken identity, and happy reconciliation).",
          "كما يتعرف الطالب على رواد المسرح العراقي مثل المخرج والكاتب المسرحي جواد الأسدي (المولود في كربلاء 1947 ومؤلف «حمام بغدادي» وغيرها)، ويميز بين المأساة (Tragedy) والملهاة (Comedy)."
        ),
      ],
      bookletQAs: [
        qa("How is drama different from a novel?", "كيف تختلف المسرحية عن الرواية؟", "Drama is written to be performed on stage through dialogue and action, while a novel is read prose.", "تُكتب المسرحية لتؤدى على المسرح بالحوار والحركة."),
        qa("What are 'stage directions'?", "ما هي التوجيهات المسرحية (stage directions)؟", "Notes in italics/brackets telling actors how to move, speak, or set lighting.", "ملاحظات في النص تحدد حركة الممثل والإضاءة والمشهد."),
        qa("What is a 'tragedy'?", "ما هي المأساة (tragedy)؟", "A serious play often ending unhappily or with a hero's downfall.", "مسرحية جادة تنتهي بحزن أو سقوط البطل."),
        qa("What is a 'comedy'?", "ما هي الملهاة (comedy)؟", "A play with humour, misunderstandings, and a happy ending (like reconciliation/marriage).", "مسرحية فيها فكاهة وتنتهي نهاية سعيدة."),
        qa("Who is considered the greatest English playwright?", "من يعد أعظم كاتب مسرحي إنجليزي؟", "William Shakespeare.", "وليام شكسبير."),
        qa("Who is Jawad Al-Asadi?", "من هو جواد الأسدي؟", "A renowned Iraqi playwright and theatre director born in Karbala in 1947.", "كاتب ومخرج مسرحي عراقي بارز من كربلاء."),
        qa("Name a famous play written by Jawad Al-Asadi.", "اذكر مسرحية شهيرة لجواد الأسدي.", "Baghdadi Bath (Hammam Baghdadi).", "مسرحية حمام بغدادي."),
        qa("What type of play is Shakespeare's 'The Tempest'?", "ما نوع مسرحية العاصفة لشكسبير؟", "A tragicomedy / romance (combining tension with forgiveness and a happy ending).", "مسرحية تجمع الجدية والتسامح والنهاية السعيدة."),
        qa("Who is Caliban in The Tempest?", "من هو كاليبان في العاصفة؟", "The savage, resentful creature living on the island who serves Prospero.", "المخلوق المتوحش الذي يخدم بروسبيرو على الجزيرة."),
        qa("Who are the four March sisters in Little Women?", "من هن الأخوات الأربع في نساء صغيرات؟", "Meg, Jo, Beth, and Amy.", "ميغ، جو، بيث، وإيمي."),
        qa("Which sister dreams of being a writer?", "أي أخت تحلم بأن تصبح كاتبة؟", "Jo March.", "جو مارش."),
        qa("Who wrote Little Women and when?", "من كتبت نساء صغيرات ومتى؟", "Louisa May Alcott in 1868.", "لويزا ماي ألكوت عام 1868."),
        qa("True or False: A playwright is someone who writes novels only.", "صح أم خطأ: الـ playwright يكتب روايات فقط.", "False. A playwright writes plays.", "خطأ. يكتب المسرحيات."),
        qa("True or False: 'Act' is larger than 'Scene' in a play.", "صح أم خطأ: الفصل (Act) أكبر من المشهد (Scene).", "True.", "صح."),
        qa("True or False: Monologue means a long speech by one character.", "صح أم خطأ: المونولوج حديث طويل لشخصية واحدة.", "True.", "صح."),
        qa("True or False: Beth March plays the piano gently.", "صح أم خطأ: كانت بيث تعزف البيانو بلطف.", "True.", "صح."),
        qa("Complete: The person watching a play in a theatre is part of the ........ .", "أكمل: المشاهدون في المسرح هم ........ .", "audience.", "الجمهور."),
        qa("Complete: Prospero had a helpful air spirit named ........ .", "أكمل: روح الهواء التي ساعدت بروسبيرو هي ........ .", "Ariel.", "أرييل."),
        qa("Translate 'conflict' and 'reconciliation'.", "ترجم conflict و reconciliation.", "صراع و مصالحة / تسامح.", "صراع ومصالحة."),
        qa("What main message unites The Tempest and Iraqi theatre?", "ما القيمة المشتركة في الأدب والمسرح؟", "Human dignity, forgiveness, hope, and overcoming hardship.", "الكرامة الإنسانية والتسامح وتجاوز الصعاب."),
      ],
    },
  ],
  activityExercisesByUnit: {
    1: [
      exItem("She ........ (know) my sister for five years. (Present Perfect)", "has known", "الأفعال الإدراكية لا تأتي مستمرة."),
      exItem("Look at the sky! It ........ (rain) right now.", "is raining", "حدث يقع لحظة الكلام."),
      exItem("Prepositions after adjectives: good ........ | proud ........ | afraid ........", "at / of / of", "حروف الجر بعد الصفات."),
    ],
    2: [
      exItem("The box was ........ (so / such) heavy that I couldn't lift it.", "so", "صفة بدون اسم موصوف -> so."),
      exItem("It was ........ (so / such) good news that everybody cheered.", "such", "news اسم غير معدود موصوف -> such (بدون a)."),
      exItem("Past deduction: Ali's bike isn't outside; he ........ (must / can't) have ridden to school.", "must", "استنتاج مؤكد بالماضي."),
    ],
    3: [
      exItem("Zero conditional: If water freezes, it ........ (turn) to ice.", "turns", "حقيقة علمية بالمضارع."),
      exItem("Unless you wear a coat, you ........ (catch) a cold.", "will catch", "شرطية أولى منفي ضمنياً بـ unless."),
      exItem("Could you open the door, please? (Polite request)", "طلب مهذب صحيح بـ Could you", "عبارات التأدب."),
    ],
    4: [
      exItem("Order story connectors: First -> Next -> Then -> ........", "Finally", "أدوات التسلسل للوحدة 4."),
      exItem("Identify error: 'They have been wait for an hour.'", "have been waiting", "فعل + ing بالمضارع التام المستمر."),
    ],
    5: [
      exItem("Regret: I lost my ticket. -> I wish I ........ (not lose) it.", "hadn't lost", "ندم على الماضي بـ had + V3."),
      exItem("Present wish: I don't have a car. -> If only I ........ (have) a car.", "had", "تمني في الحاضر بالماضي البسيط."),
      exItem("Students (mustn't / don't have to) cheat in exams.", "mustn't", "منع قاطع."),
    ],
    6: [
      exItem("Passive Future: The new bridge ........ (open) next month.", "will be opened", "will + be + V3."),
      exItem("Passive Modal: Rubbish must ........ (throw) in bins.", "be thrown", "must + be + V3."),
      exItem("Reported Speech: 'Where do you live?' she asked. -> She asked where I ........ .", "lived", "تحويل السؤال المنقول."),
    ],
    7: [
      exItem("Third Conditional: If we ........ (leave) earlier, we wouldn't have missed the flight.", "had left", "If + ماضي تام."),
      exItem("Prefix opposite: patient -> ........ | regular -> ........ | responsible -> ........", "impatient / irregular / irresponsible", "بادئات النفي."),
      exItem("Look ........ (up / for) the word in a dictionary! / Turn ........ (on / off) the tap.", "up / off", "الأفعال المركبة."),
    ],
    8: [
      exItem("Who said: 'The rarer action is in virtue than in vengeance'?", "Prospero (in The Tempest)", "مقولة الأدب."),
      exItem("Match author: The Tempest -> ........ | Little Women -> ........", "William Shakespeare / Louisa May Alcott", "مؤلفو الأدب للخامس الإعدادي."),
    ],
  },
};
