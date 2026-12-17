const p = (en, ar) => ({ en, ar });
const qa = (qEn, qAr, aEn, aAr, noteAr = "") =>
  noteAr ? { qEn, qAr, aEn, aAr, noteAr } : { qEn, qAr, aEn, aAr };
const exItem = (promptEn, answerEn, ar) => ({ promptEn, answerEn, ar });

export const prep6Extra = {
  essays: [
    {
      id: "essay-p6prep-u4-business",
      unitNumber: 4,
      lessonId: "p6prep-u4-l2",
      titleAr: "إنشاء الوحدة 4 (الإضافي): رسالة رسمية لتأسيس شركة أو مشروع تجاري (Starting a Business)",
      titleEn: "Setting Up a Small Business & Formal Business Email",
      teacherCredit: "صيغة وزارية مضمونة للوحدة الرابعة — السادس الإعدادي",
      paragraphs: [
        p(
          "Dear Mr. Salim,\nI am writing to inform you about our new small business, 'Baghdad Green Tech', which we plan to launch next month. After conducting careful market research and consulting experienced engineers, my partner and I realized there is strong demand for affordable solar-powered chargers and eco-friendly school supplies.",
          "السيد سالم المحترم،\nأكتب إليكم لإطلاعكم على مشروعنا التجاري الصغير الجديد «بغداد غرين تك» الذي نخطط لإطلاقه الشهر المقبل. فبعد إجراء دراسة سوق دقيقة واستشارة مهندسين ذوي خبرة، أدركتُ أنا وشريكي وجود طلب قوي على الشواحن الشمسية الميسورة والقرطاسية الصديقة للبيئة."
        ),
        p(
          "We have already prepared a clear budget, selected a small workshop in Karada, and trained three young staff members. To cover our initial equipment costs, we would be grateful to arrange a meeting to discuss a small business loan. Please let me know when you are available.\nYours sincerely,\nMustafa Kareem",
          "وقد أعددنا بالفعل ميزانية واضحة واخترنا ورشة صغيرة في الكرادة ودربنا ثلاثة موظفين شباب. ولتغطية تكاليف المعدات الأولية، نكون شاكرين لترتيب موعد لمناقشة قرض مشروع صغير. أرجو إعلامي بالوقت المناسب لكم.\nمع خالص التقدير،\nمصطفى كريم"
        ),
      ],
      tipsAr: ["استخدم لغة رسمية خالية من الاختصارات واختم الرسالة بـ Yours sincerely."],
    },
    {
      id: "essay-p6prep-u8",
      unitNumber: 8,
      lessonId: "p6prep-u8-l1",
      titleAr: "إنشاء الوحدة 8: طرق حماية البيئة والطاقة المتجددة (Protecting the Environment & Recycling)",
      titleEn: "Ways to Improve the Environment & Renewable Energy",
      teacherCredit: "الإنشاء الوزاري للوحدة الثامنة — السادس الإعدادي",
      paragraphs: [
        p(
          "Protecting our environment has become one of the most urgent duties in the modern world. Every day, factories, cars, and non-renewable fossil fuels release harmful gases into the air while rivers and parks suffer from plastic litter and industrial waste.",
          "أصبحت حماية بيئتنا من أوجب المهام في العالم الحديث؛ ففي كل يوم تطلق المصانع والسيارات والوقود الأحفوري غير المتجدد غازات ضارة في الهواء، بينما تعاني الأنهار والحدائق من النفايات البلاستيكية والمخلفات الصناعية."
        ),
        p(
          "Fortunately, practical solutions are within reach if governments and citizens cooperate. First, we must switch gradually from oil and coal to clean renewable sources such as solar panels and wind turbines, which never run out and produce zero smoke. Second, cities should build modern recycling plants for paper, glass, and plastic while planting green tree belts to clean the air. Together, small daily actions can safeguard our natural resources for future generations.",
          "ولحسن الحظ، فإن الحلول العملية في متناول اليد إذا تعاونت الحكومات والمواطنون؛ أولاً يجب التحول تدريجياً نحو مصادر الطاقة المتجددة النظيفة كالألواح الشمسية وتوربينات الرياح التي لا تنفد ولا تلوث الهواء. وثانياً ينبغي إنشاء مصانع تدوير للورق والزجاج والبلاستيك مع زراعة الأحزمة الخضراء لتنقية الجو وحماية مواردنا للأجيال القادمة."
        ),
      ],
      tipsAr: ["اذكر المشكلة البيئية ثم قدّم حلين عمليين: الطاقة المتجددة وإعادة التدوير والتشجير."],
    },
  ],
  passagesAndStories: [
    {
      id: "ps-p6prep-rashid-rana",
      kind: "passage",
      unitNumber: 4,
      lessonId: "p6prep-u4-l1",
      titleAr: "قطعة راشد ورنا: تأسيس مشروع تجاري (Rashid & Rana Designs)",
      titleEn: "Rashid & Rana Designs — Setting Up a Business",
      teacherCredit: "قطعة الوحدة الرابعة المقررة + 20 سؤالاً وجواباً للسادس الإعدادي",
      paragraphs: [
        p(
          "Rashid and Rana had an assistant job working in a clothes shop in Baghdad, where they discovered how much young customers loved original Iraqi prints and traditional patterns mixed with modern styles! Before starting their own company, 'Rashid & Rana Designs', they carefully saved their money, researched suppliers, rented a bright workshop, and kept their expenses realistic instead of borrowing more than they could repay.",
          "عمل راشد ورنا كمساعدين في متجر ملابس في بغداد، وهناك اكتشفا مدى إعجاب الشباب بالتصاميم العراقية الأصيلة الممزوجة بالأسلوب العصري! وقبل تأسيس شركتهما «تصاميم راشد ورنا»، ادخرا المال بعناية وبحثا عن الموردين واستأجرا ورشة مناسبة وحافظا على نفقات واقعية دون الاقتراض فوق طاقتهما."
        ),
        p(
          "At first they sold their shirts and jackets directly to friends and small local boutiques while showcasing designs online. Their polite customer service, reliable delivery dates, and high fabric quality won loyal buyers across Iraq and even international orders from Jordan and Lebanon—proving that patience, financial discipline, and teamwork build lasting business success!",
          "في البداية باعا القمصان والسترات للأصدقاء والمحلات المحلية وعرضا تصاميمهما عبر الإنترنت. وبفضل حسن التعامل مع الزبائن والالتزام بمواعيد التسليم وجودة الأقمشة، كسبا ثقة المشترين في العراق وتلقيا طلبات من الأردن ولبنان — مما يثبت أن الصبر والانضباط المالي والعمل الجماعي تصنع نجاح المشاريع!"
        ),
      ],
      bookletQAs: [
        qa("Who started the company 'Rashid & Rana Designs'?", "من أسس شركة تصاميم راشد ورنا؟", "Rashid and Rana (brother/sister or partners in Baghdad).", "راشد ورنا."),
        qa("What business did Rashid and Rana start?", "ما نوع العمل الذي بدآه؟", "Designing and making modern clothes and shirts with original patterns.", "تصميم وصناعة الملابس الحديثة بنقوش أصيلة."),
        qa("How did they get experience before opening their own business?", "كيف اكتسبا الخبرة قبل فتح مشروعهما؟", "They worked as assistants in a clothes shop and studied customer tastes.", "عملا في متجر ملابس ودرسا أذواق الزبائن."),
        qa("Where did they set up their company?", "أين أقاما شركتهما؟", "In a small rented workshop in Baghdad.", "في ورشة صغيرة في بغداد."),
        qa("Why didn't they borrow huge amounts of money at the start?", "لماذا لم يقترضا أموالاً ضخمة في البداية؟", "To avoid risky debt while building steady profits from their savings.", "لتجنب الديون الخطرة والاعتماد على مدخراتهما."),
        qa("How did Rashid and Rana advertise their designs?", "كيف روّجا لتصاميمهما؟", "Through friends, local shops, social media, and online showcases.", "عبر الأصدقاء والمحلات المحلية والإنترنت."),
        qa("Who bought clothes from Rashid & Rana Designs?", "من اشترى منتجاتهما؟", "Young customers in Iraq and international clients in Lebanon and Jordan.", "زبائن في العراق وطلبات من الأردن ولبنان."),
        qa("What made their customers stay loyal?", "ما الذي جعل الزبائن أوفياء لشركتهما؟", "High-quality fabrics, reasonable prices, and polite reliable service.", "جودة الأقمشة والأسعار المناسبة والمصداقية."),
        qa("Name three steps needed before launching any small business.", "اذكر ثلاث خطوات قبل إطلاق أي عمل تجاري.", "Saving capital, researching the market, and planning realistic costs.", "توفير رأس المال، دراسة السوق، وتخطيط التكاليف."),
        qa("What role does teamwork play in a business?", "ما دور العمل الجماعي في المشاريع؟", "Partners share responsibilities, ideas, and problem-solving.", "تقاسم المسؤوليات والأفكار وحل المشكلات."),
        qa("True or False: Rashid and Rana opened ten huge factories on day one.", "صح أم خطأ: افتتحا عشرة مصانع ضخمة في اليوم الأول.", "False. They started small and grew carefully.", "خطأ. بدآ بمشروع صغير مدروس."),
        qa("True or False: Quality control helped attract international orders.", "صح أم خطأ: ساعدت الجودة في جذب طلبات خارجية.", "True.", "صح."),
        qa("True or False: 'Competitor' means someone who makes or sells the same product.", "صح أم خطأ: المنافس هو من يقدم منتجاً مشابهاً.", "True.", "صح."),
        qa("Complete collocation: ........ (do / make) market research / ........ a profit.", "أكمل التلازمات التجارية.", "do (research) / make (a profit).", "do research / make a profit."),
        qa("Complete vocabulary: Money you pay to rent a shop is ........ (salary / expenses).", "اختر المصطلح المالي.", "expenses (overheads).", "المصاريف / النفقات."),
        qa("Define 'ambitious' in business.", "ما معنى ambitious في عالم الأعمال؟", "Having a strong desire to work hard and achieve big goals.", "طموح."),
        qa("Define 'signed contract'.", "ما معنى signed contract؟", "A written legal agreement signed by two or more parties.", "عقد موقع ملزم قانونياً."),
        qa("Translate 'profit' and 'customer service'.", "ترجم profit و customer service.", "ربح و خدمة الزبائن.", "ربح وخدمة الزبائن."),
        qa("Why is a business plan necessary?", "لماذا تلزم خطة العمل؟", "To set goals, forecast costs/income, and avoid failure.", "لتحديد الأهداف وتقدير التكاليف والأرباح."),
        qa("What is the main lesson from Rashid and Rana's story?", "ما الدرس من قصة راشد ورنا؟", "Starting modestly with quality, planning, and persistence leads to success.", "البداية المدروسة مع الجودة والمثابرة تقود للنجاح."),
      ],
    },
    {
      id: "ps-p6prep-sport-tech",
      kind: "passage",
      unitNumber: 5,
      lessonId: "p6prep-u5-l10",
      titleAr: "قطعة المنهج المنقح (الوحدة 5): الرياضة والتكنولوجيا وأجواء العطلة (Sport, Tech & Holidays)",
      titleEn: "Revised Curriculum Unit 5: Sports, Technology & The Peaceful Holiday Atmosphere",
      teacherCredit: "قطعة الوحدة الخامسة (المنهج المطور 2026–2027) + 20 سؤالاً وجواباً",
      paragraphs: [
        p(
          "Travel and sport have both changed thanks to modern technology, yet nothing replaces the refreshing atmosphere of a well-planned holiday! Today, holidaymakers book flights online in minutes, compare resort reviews, use translation apps abroad, and wear smart fitness watches that monitor heart rate, steps, and sleep during mountain hikes or beach runs.",
          "تغيّر كلٌّ من السفر والرياضة بفضل التكنولوجيا الحديثة، ومع ذلك لا شيء يعوض الأجواء المنعشة لعطلة مخطط لها جيداً! فاليوم يحجز المسافرون التذاكر إلكترونياً في دقائق ويستخدمون تطبيقات الترجمة والساعات الذكية لقياس الخطوات ونبض القلب أثناء المشي الجبلي."
        ),
        p(
          "In sports too, VAR video replays, sensor-equipped footballs, and high-tech running shoes improve fairness and athletic performance. Still, doctors warn that real holiday relaxation requires switching off work emails, spending peaceful evenings outdoors with family, and enjoying nature away from constant phone alerts!",
          "وفي الرياضة أيضاً تسهم تقنية الفيديو VAR والكرات المزودة بالحساسات في دقة التحكيم والأداء. ومع هذا يذكّر الأطباء بأن الراحة الحقيقية في العطلة تتطلب إيقاف إشعارات العمل وقضاء وقت هادئ في الطبيعة مع العائلة!"
        ),
      ],
      bookletQAs: [
        qa("How has online technology changed booking holidays?", "كيف غيّرت التكنولوجيا حجز العطلات؟", "Travellers can book flights, hotels, and compare reviews online in minutes.", "حجز الطيران والفنادق ومقارنة التقييمات في دقائق."),
        qa("How do smartwatches help travellers and athletes?", "كيف تساعد الساعات الذكية الرياضيين والمسافرين؟", "They track steps, distance, heart rate, and sleep quality.", "تتبع الخطوات والمسافة ونبض القلب والنوم."),
        qa("How does VAR technology improve football?", "كيف تحسن تقنية VAR كرة القدم؟", "It gives referees slow-motion video replays for fair decisions.", "تمنح الحكام إعادة دقيقة لقرارات عادلة."),
        qa("What warning do doctors give about phones on holiday?", "ما التحذير الطبي بشأن الهواتف أثناء العطلة؟", "Check work emails less / switch off constant alerts to let the brain relax.", "إيقاف التنبيهات وبريد العمل لمنح الدماغ راحة حقيقية."),
        qa("Why is spending time in peaceful nature good for health?", "لماذا يفيد قضاء الوقت في الطبيعة الهادئة؟", "It lowers stress, reduces blood pressure, and refreshes the mind.", "يقلل التوتر ويجدد نشاط الذهن."),
        qa("True or False: High-tech sports gear replaces physical training completely.", "صح أم خطأ: المعدات الحديثة تغني عن التدريب البدني.", "False. Athletes still need hard daily training.", "خطأ. التدريب أساسي دائماً."),
        qa("True or False: Translation apps help tourists communicate abroad.", "صح أم خطأ: تساعد تطبيقات الترجمة السياح على التواصل.", "True.", "صح."),
        qa("True or False: Constant work notifications improve holiday rest.", "صح أم خطأ: إشعارات العمل المستمرة تزيد الراحة في العطلة.", "False. They prevent real mental rest.", "خطأ."),
        qa("Grammar: Identify compound noun for 'plane ticket / hotel where everything is included'.", "ما الاسم المركب للعطلة الشاملة؟", "Package deal / all-inclusive resort.", "صفقة سياحية شاملة."),
        qa("Grammar: Complete 'Have you ever ........ (stay) at an eco-lodge?'", "أكمل المضارع التام.", "stayed.", "stayed."),
        qa("Grammar: I ........ (lose) my boarding pass! (Present Perfect result now)", "أكمل المضارع التام لنتيجة حاضرة.", "have lost.", "have lost."),
        qa("Grammar: We have been hiking in Erbil ........ (since / for) four hours.", "اختر since أو for.", "for.", "for (مدة زمنية)."),
        qa("Grammar: Past simple vs Present perfect: I ........ (fly) to Dubai last month.", "اختر الزمن لوجود last month.", "flew.", "flew (ماضي بسيط)."),
        qa("Grammar: Relative clause: The hotel ........ (who / which / where) we stayed was peaceful.", "اختر ضمير الوصل للمكان.", "where.", "where."),
        qa("Grammar: Complete 'The tourist, ........ camera was waterproof, took coral photos.'", "اختر ضمير وصل للتملك.", "whose.", "whose."),
        qa("Complete vocabulary: 'A place where planes land and take off' ->", "ما الكلمة المناسبة؟", "airport.", "مطار."),
        qa("Complete vocabulary: 'A journey by ship' ->", "ما معنى رحلة بحرية؟", "cruise / voyage.", "رحلة بحرية."),
        qa("Translate 'peaceful atmosphere' and 'sensor'.", "ترجم peaceful atmosphere و sensor.", "أجواء هادئة و مستشعر / حساس.", "أجواء هادئة ومستشعر."),
        qa("What makes a balance between tech and real life?", "كيف نوازن بين التكنولوجيا والواقع؟", "Use smart apps when helpful, then unplug during family meals and rest.", "استخدامها عند الحاجة وتركها وقت العائلة والراحة."),
        qa("Why are reviews helpful before choosing a hotel?", "لماذا تفيد قراءة التقييمات قبل حجز الفندق؟", "Real past guests warn about bad service or confirm clean facilities.", "تكشف تجارب النزلاء السابقين قبل الدفع."),
      ],
    },
    {
      id: "ps-p6prep-computer-skills",
      kind: "passage",
      unitNumber: 6,
      lessonId: "p6prep-u6-l10",
      titleAr: "قطعة المنهج المنقح (الوحدة 6): طوّر مهاراتك الحاسوبية (Improve Your Computer Skills)",
      titleEn: "Revised Curriculum Unit 6: Improve Your Computer Skills & Financial Literacy",
      teacherCredit: "قطعة الوحدة السادسة (المنهج المطور 2026–2027) + 20 سؤالاً وجواباً",
      paragraphs: [
        p(
          "In today's workplace—whether in banking, engineering, education, or small businesses—basic computer literacy is no longer optional! Employers expect staff to type neatly, organize numbers using spreadsheet software, design clear presentations, and communicate professionally through formal emails instead of casual texts.",
          "في سوق العمل اليوم — سواء في المصارف أو الهندسة أو التعليم أو المشاريع — لم تعد مهارات الحاسوب الأساسية خياراً إضافياً! إذ يتوقع أصحاب العمل من الموظفين إتقان الطباعة، وتنظيم الأرقام في الجداول الحسابية، وإعداد العروض التقديمية، والمراسلة الرسمية بالبريد الإلكتروني."
        ),
        p(
          "Fortunately, improving your computer skills can start right at home with free structured tutorials, touch-typing practice, cybersecurity awareness (spot phishing links and enable two-factor authentication before banking online!), and short certified IT courses. Upgrading digital skills opens better-paid careers and makes managing savings and online bank accounts safer and faster!",
          "ولحسن الحظ يمكنك تطوير مهاراتك الحاسوبية عبر دورات موثوقة وتدريبات الطباعة السريعة والتوعية بالأمن السيبراني (مثل تمييز الروابط الاحتيالية وتفعيل التحقق الثنائي قبل التعامل مع الحسابات المصرفية إلكترونياً!)، مما يفتح أبواب وظائف أفضل ويحمي معاملاتك المالية."
        ),
      ],
      bookletQAs: [
        qa("Why are computer skills important in modern jobs?", "لماذا مهارات الحاسوب مهمة في الوظائف الحديثة؟", "Banks, offices, and businesses depend on spreadsheets, emails, and digital systems daily.", "تعتمد المصارف والمكاتب عليها يومياً."),
        qa("Name three essential software skills employers look for.", "اذكر ثلاث مهارات برمجية يطلبها أصحاب العمل.", "Word processing, spreadsheets (calculating data), and presentation/email skills.", "معالجة النصوص، الجداول الحسابية، والعروض والبريد الإلكتروني."),
        qa("What should a formal business email avoid?", "ما الذي يجب تجنبه في الرسالة الرسمية؟", "Slang, emojis, and contractions like 'wanna' or informal greetings.", "اللغة العامية والاختصارات العشوائية."),
        qa("How can students start improving IT skills affordably?", "كيف يطور الطلبة مهاراتهم الحاسوبية بتكلفة ميسورة؟", "Through structured online courses, practice projects, and local computer workshops.", "عبر الدورات التدريبية الموثوقة والتطبيق العملي."),
        qa("What is 'phishing' in online banking security?", "ما المقصود بالاحتيال التصيّدي phishing في البنوك الإلكترونية؟", "Fake emails/links tricking users into revealing passwords or bank PINs.", "رسائل مزيفة لسرقة كلمات المرور والبيانات المصرفية."),
        qa("What is two-factor authentication (2FA)?", "ما هو التحقق بخطوتين 2FA؟", "An extra security code sent to your phone when logging into an account.", "طبقة حماية إضافية برمز التحقق عند الدخول."),
        qa("What does a spreadsheet program help a banker or manager do?", "كيف تفيد الجداول الحسابية المدير أو المصرفي؟", "Calculate budgets, profit, loans, and interest rates automatically.", "حساب الميزانيات والأرباح والقروض بدقة."),
        qa("True or False: Only IT programmers need computer skills today.", "صح أم خطأ: يحتاج المبرمجون فقط لمهارات الحاسوب اليوم.", "False. Nearly every profession uses digital tools.", "خطأ. كل المهن تقريباً تحتاجها."),
        qa("True or False: Your bank will ask for your secret PIN by unverified text.", "صح أم خطأ: يطلب المصرف رمزك السري برسالة مجهولة.", "False. Never share your PIN or password.", "خطأ. احتيال إلكتروني."),
        qa("True or False: Touch-typing saves hours of office work every week.", "صح أم خطأ: الطباعة السريعة توفر ساعات من العمل.", "True.", "صح."),
        qa("Passive review: 'Customers can check balances online.' -> Passive:", "حوّل للمجهول مع can.", "Balances can be checked online.", "Balances can be checked online."),
        qa("Passive review: 'The bank upgraded its app last week.' -> Passive:", "حوّل للمجهول (ماضي).", "Its app was upgraded last week.", "Its app was upgraded last week."),
        qa("Passive review: 'The file is being downloaded now.' (Identify tense)", "ما زمن المبني للمجهول هنا؟", "Present Continuous Passive.", "مضارع مستمر مبني للمجهول."),
        qa("Complete formal letter opener: If you don't know the manager's name, write:", "بماذا تبدأ رسالة رسمية لمجهول الاسم؟", "Dear Sir or Madam,", "Dear Sir or Madam,"),
        qa("If you start with 'Dear Sir or Madam,', how do you sign off?", "بماذا تختم الرسالة الرسمية لمجهول؟", "Yours faithfully,", "Yours faithfully,"),
        qa("If you start with 'Dear Mr. Kareem,', how do you sign off?", "بماذا تختم الرسالة إذا عرفت الاسم؟", "Yours sincerely,", "Yours sincerely,"),
        qa("Translate 'spreadsheet' and 'cybersecurity'.", "ترجم spreadsheet و cybersecurity.", "جدول بيانات حسابي و الأمن السيبراني.", "جدول بيانات والأمن السيبراني."),
        qa("What is a 'current account' vs 'savings account'?", "ما الفرق بين الحساب الجاري وحساب التوفير؟", "Current account = for daily spending/cheques; Savings account = for saving and interest.", "الجاري للتعامل اليومي، والتوفير للادخار والأرباح."),
        qa("Why should you back up important files?", "لماذا نحتفظ بنسخ احتياطية للملفات؟", "To prevent losing study or work data if a laptop crashes.", "لحمايتها من الضياع عند عطل الجهاز."),
        qa("How do certified computer skills affect salaries?", "كيف تؤثر شهادات الحاسوب على الوظيفة؟", "They make your CV stronger and qualify you for higher positions.", "تقوي السيرة الذاتية وتؤهلك لوظائف أفضل."),
      ],
    },
    {
      id: "ps-p6prep-natural-resources",
      kind: "passage",
      unitNumber: 7,
      lessonId: "p6prep-u7-l10",
      titleAr: "قطعة المنهج المنقح (الوحدة 7): مواردنا الطبيعية واستدامتها (Our Natural Resources)",
      titleEn: "Revised Curriculum Unit 7: Our Natural Resources & Lifelong Volunteering",
      teacherCredit: "قطعة الوحدة السابعة (المنهج المطور 2026–2027) + 20 سؤالاً وجواباً",
      paragraphs: [
        p(
          "Natural resources are all the valuable materials provided by Earth—such as sunlight, fresh water, fertile soil, forests, minerals, natural gas, and crude oil. Some resources like sunlight and wind are renewable because nature replenishes them endlessly, while fossil fuels like oil and coal are non-renewable because they take millions of years to form and can eventually run out.",
          "الموارد الطبيعية هي كل الثروات التي توفرها الأرض مثل ضوء الشمس والمياه العذبة والتربة الخصبة والغابات والمعادن والغاز الطبيعي والنفط. فبعضها متجدد كالشمس والرياح لأن الطبيعة تجدده باستمرار، وبعضها غير متجدد كالنفط والفحم لأنه يستغرق ملايين السنين وقد ينفد."
        ),
        p(
          "In Iraq, protecting our Tigris and Euphrates water reserves and restoring wetlands is vital for agriculture and drinking water! Community volunteers, universities, and environmental charities run workshops, teach water-saving irrigation, plant trees in schools, and organize river clean-ups—reminding young citizens that lifelong learning goes hand in hand with civic responsibility.",
          "وفي العراق تعد حماية مياه دجلة والفرات واستدامة الأراضي الزراعية أمراً حيوياً! حيث ينظم المتطوعون والجامعات حملات للتوعية بالري الحديث، وتشجير المدارس، وتنظيف ضفاف الأنهار — ليؤكدوا أن التعلم المستمر يقترن بالمسؤولية الوطنية."
        ),
      ],
      bookletQAs: [
        qa("What are natural resources?", "ما هي الموارد الطبيعية؟", "Useful materials from nature such as water, sunlight, soil, forests, minerals, and oil.", "ثروات الطبيعة كالماء والشمس والتربة والنفط والمعادن."),
        qa("What is the difference between renewable and non-renewable resources?", "ما الفرق بين الموارد المتجددة وغير المتجددة؟", "Renewable replenish naturally/quickly (sun/wind); non-renewable take millions of years and can run out (oil/coal).", "المتجددة لا تنفد، وغير المتجددة محدودة وتنضب."),
        qa("Why are the Tigris and Euphrates critical natural resources for Iraq?", "لماذا نهرا دجلة والفرات مورد حيوي للعراق؟", "They supply drinking water, farmland irrigation, electricity, and ecosystems.", "لمياه الشرب والزراعة والطاقة والحياة البيئية."),
        qa("Why must farmers use modern irrigation methods instead of flooding fields?", "لماذا يُفضّل الري الحديث على الغمر العشوائي؟", "To prevent wasting water and stop soil salinization.", "لتوفير المياه ومنع ملوحة التربة."),
        qa("How can volunteers and students help preserve local resources?", "كيف يساهم المتطوعون والطلبة في حفظ الموارد؟", "By joining tree-planting drives, river clean-ups, and recycling projects.", "بالتشجير وحملات النظافة وإعادة التدوير."),
        qa("What does 'sustainability' mean?", "ماذا تعني الاستدامة sustainability؟", "Using resources wisely today so enough remains for future generations.", "استهلاك الموارد بحكمة دون حرمان الأجيال القادمة."),
        qa("True or False: Coal and crude oil are renewable energy sources.", "صح أم خطأ: الفحم والنفط من مصادر الطاقة المتجددة.", "False. They are non-renewable fossil fuels.", "خطأ. غير متجددة."),
        qa("True or False: Trees help prevent soil erosion and clean the air.", "صح أم خطأ: الأشجار تمنع انجراف التربة وتنقي الهواء.", "True.", "صح."),
        qa("True or False: Lifelong learning stops on graduation day.", "صح أم خطأ: يتوقف التعلم مدى الحياة عند التخرج.", "False. People keep learning new skills throughout life.", "خطأ."),
        qa("Future tense check: Look at those dark clouds! It ........ (will / is going to) rain.", "اختر صيغة المستقبل مع الدليل.", "is going to.", "is going to (تنبؤ بدليل مرئي)."),
        qa("Future tense check: Tomorrow morning the seminar ........ (starts / will start) at 8:30.", "مواعيد رسمية ثابتة.", "starts.", "مضارع بسيط للجداول الثابتة."),
        qa("Future tense check: At this time next Friday, volunteers ........ (will be planting) trees.", "مستقبل مستمر.", "will be planting.", "will be + V-ing."),
        qa("Future in the past: 'I'm going to join the clean-up.' -> Huda said she ........ .", "حول للمستقبل في الماضي.", "was going to join the clean-up.", "am going to -> was going to."),
        qa("Future in the past: 'Our team will win.' -> We believed our team ........ .", "حول للمستقبل في الماضي.", "would win.", "will -> would."),
        qa("Word formation: 'conserve' (verb) -> noun:", "اشتق الاسم من conserve.", "conservation.", "conservation."),
        qa("Word formation: 'sustain' (verb) -> adjective:", "اشتق الصفة من sustain.", "sustainable.", "sustainable."),
        qa("Translate 'irrigation' and 'volunteering'.", "ترجم irrigation و volunteering.", "الري و العمل التطوعي.", "الري والتطوع."),
        qa("Give one household habit that wastes clean water.", "اذكر عادة تهدر الماء بالمنزل.", "Leaving taps running or washing cars with a hose.", "ترك الصنبور مفتوحاً أو غسل السيارات بالخرطوم."),
        qa("Give two benefits of solar energy in sunny Iraq.", "اذكر فائدتين للطاقة الشمسية في العراق.", "Abundant free sunshine year-round and clean pollution-free electricity.", "وفرة الشمس طول العام ونظافة الطاقة."),
        qa("Why is public education key to protecting resources?", "لماذا يعد الوعي والتعلم أساس حماية الموارد؟", "Informed citizens understand the consequences of waste and pollution.", "المواطن المثقف يدرك خطورة الهدر والتلوث."),
      ],
    },
    {
      id: "ps-p6prep-renewable-wind",
      kind: "passage",
      unitNumber: 8,
      lessonId: "p6prep-u8-l1",
      titleAr: "قطعة الطاقة المتجددة ومزارع الرياح (A Renewable Resource — Wind Farms)",
      titleEn: "A Renewable Resource: Wind Farms & Clean Power",
      teacherCredit: "قطعة الوحدة الثامنة المقررة + 20 سؤالاً وجواباً للسادس الإعدادي",
      paragraphs: [
        p(
          "For centuries, humans built simple windmills to grind grain into flour and pump water onto fields. Today, modern wind turbines stand on high hills, open plains, and coastal waters ('offshore wind farms') to generate clean electricity without burning fuel! Because wind is produced by the uneven heating of Earth by the Sun, wind will keep blowing as long as the Sun shines—making it a truly renewable resource.",
          "لقرون عديدة، بنى الإنسان طواحين هواء بسيطة لطحن الحبوب وضخ المياه. واليوم تقف توربينات الرياح الحديثة على التلال والسهول وفي المياه الساحلية (مزارع الرياح البحرية) لتوليد كهرباء نظيفة دون حرق الوقود! وبما أن الرياح تنشأ من تسخين الشمس للأرض، فإنها مورد متجدد لا ينفد."
        ),
        p(
          "What are the pros and cons of wind power? On the positive side, wind energy creates zero greenhouse emissions, saves precious oil for petrochemicals and medicine, and turns empty windy land into productive power stations (farmers can still graze sheep below!). On the negative side, wind turbines can look noisy or spoil scenic landscapes for nearby residents, and electricity drops when the wind stops—though modern battery storage and combining wind with solar energy solve that!",
          "ما مميزات ومساوئ طاقة الرياح؟ إيجابياً: لا تنتج غازات دفيئة وتحفظ النفط للصناعات البتروكيماوية والأدوية، كما يمكن للرعاة والزراعة استخدام الأرض تحت التوربينات! وسلبياً: يرى بعض السكان أنها قد تسبب ضوضاء أو تشوّه المنظر الطبيعي، وتضعف عند سكون الرياح — وهو ما تحله البطاريات وتكاملها مع الطاقة الشمسية."
        ),
      ],
      bookletQAs: [
        qa("What were ancient windmills used for centuries ago?", "فيم استُخدمت طواحين الهواء القديمة؟", "To grind grain (corn/wheat) into flour and pump water.", "لطحن الحبوب وضخ المياه."),
        qa("What do modern wind turbines produce?", "ماذا تنتج توربينات الرياح الحديثة؟", "Clean electricity.", "كهرباء نظيفة."),
        qa("Why is wind called a 'renewable' resource?", "لماذا تُسمى الرياح مورداً متجدداً؟", "Because it will never run out—the Sun continually creates wind.", "لأنها لا تنفد أبداً."),
        qa("Where are the best locations for wind farms?", "أين أفضل أماكن نصب مزارع الرياح؟", "Windy hilltops, open plains, and offshore coastal waters.", "التلال العالية والسهول المكشوفة والمناطق البحرية القريبة."),
        qa("What are two advantages of wind power?", "اذكر ميزتين لطاقة الرياح.", "Zero air/greenhouse pollution and doesn't use up fossil fuels.", "لا تلوث الهواء ولا تستنزف الوقود الأحفوري."),
        qa("Can farmland under wind turbines still be used?", "هل يمكن استغلال الأرض تحت التوربينات؟", "Yes, farmers can still grow crops or graze animals underneath.", "نعم، للزراعة والرعي."),
        qa("What are two disadvantages / complaints about wind farms?", "اذكر سلبيتين تُذكران عن مزارع الرياح.", "Some people think they spoil the view / are noisy, and wind doesn't blow constantly.", "قد تؤثر على المنظر أو الضوضاء، وتعتمد على هبوب الرياح."),
        qa("Why is offshore wind (in the sea) often stronger?", "لماذا تكون مزارع الرياح البحرية أقوى؟", "Winds over open sea water are steadier and faster with no hills blocking them.", "لأن الرياح فوق البحر أسرع ولا تعترضها عوائق."),
        qa("How can we solve the problem of calm windless days?", "كيف نحل مشكلة الأيام الساكنة بلا رياح؟", "By storing electricity in batteries and combining with solar/hydro power.", "بتخزين الطاقة في البطاريات والدمج مع الطاقة الشمسية."),
        qa("Why shouldn't nations waste all oil only by burning it?", "لماذا يجب الحفاظ على النفط وعدم حرقه كله؟", "Oil is also essential for plastics, fertilizers, and medical products.", "لأنه يدخل في صناعة البلاستيك والأسمدة والأدوية."),
        qa("True or False: Wind turbines burn diesel fuel inside the blades.", "صح أم خطأ: تحرق التوربينات الديزل لتدور.", "False. The wind turns the blades naturally.", "خطأ. تديرها الرياح طبيعياً."),
        qa("True or False: Wind energy causes global warming.", "صح أم خطأ: تسبب طاقة الرياح الاحتباس الحراري.", "False. It releases zero carbon emissions.", "خطأ."),
        qa("True or False: Europe was one of the pioneers in offshore wind energy.", "صح أم خطأ: سبقت أوروبا في مزارع الرياح البحرية.", "True.", "صح."),
        qa("Complete prefix: 'renewable' -> opposite meaning using a prefix:", "أضف بادئة النفي لـ renewable.", "non-renewable.", "non-renewable."),
        qa("Complete suffix: 'generate' (verb) -> noun for the machine:", "ما اسم الآلة من generate؟", "generator.", "generator (مولد)."),
        qa("Define 'fossil fuels'.", "عرّف الوقود الأحفوري.", "Coal, oil, and natural gas formed from ancient living organisms.", "الفحم والنفط والغاز الطبيعي."),
        qa("Translate 'wind turbine' and 'coastline'.", "ترجم wind turbine و coastline.", "توربين رياح و خط ساحلي.", "توربين رياح وخط الساحل."),
        qa("What happens when global warming melts polar ice?", "ماذا يحدث عند ذوبان جليد القطبين؟", "Sea levels rise and flood low-lying coasts.", "يرتفع منسوب البحار وتغرق السواحل."),
        qa("Give another example of a renewable energy resource.", "أعطِ مثالاً آخر للطاقة المتجددة.", "Solar power or hydroelectric (water dams) / geothermal.", "الطاقة الشمسية أو الكهرومائية."),
        qa("What is the main message of Unit 8's reading?", "ما الرسالة الأساسية للوحدة الثامنة؟", "Balanced planning—protecting Earth's resources while shifting towards clean renewable power.", "التوازن البيئي وحماية الموارد والتحول للطاقة النظيفة."),
      ],
    },
  ],
  activityExtraByUnit: {
    4: {
      id: "ab-p6prep-u4-ex2",
      lessonRef: "Units 1–3 Revision & Setting Up a Business",
      pageRef: "AB pp. 78–86",
      titleEn: "Business Vocabulary & Prefixes Consolidation",
      titleAr: "مفردات الأعمال والبادئات ومراجعة القواعد",
      items: [
        exItem("A person who wants to start a company needs capital, research, and ........ .", "realistic budget", "رأس مال ودراسة وميزانية واقعية."),
        exItem("Opposite with prefix: legal -> ........ | moral -> ........ | efficient -> ........", "illegal / immoral / inefficient", "بادئات النفي الوزارية."),
        exItem("Causative review: She got the invoice ........ (sign) yesterday.", "signed", "التصريف الثالث V3 للسببية."),
      ],
    },
    5: {
      id: "ab-p6prep-u5-ex3",
      lessonRef: "Lesson 5–10 — Past Perfect, Relative Clauses & Compound Nouns",
      pageRef: "AB pp. 102–118",
      titleEn: "Commas in Non-Defining Relative Clauses",
      titleAr: "جمل الوصل غير المعرفة والفوارز",
      items: [
        exItem("Babylon, ........ lies south of Baghdad, is a historic city.", "which", "جملة غير معرفة تحذف منها that ويُستعمل which بين فارزتين."),
        exItem("Combine: Riverside Hotel has a swimming pool. (Very big) ->", "Riverside Hotel, which is very big, has a swimming pool.", "وضع الجملة المعترضة بين فارزتين."),
        exItem("Travel compound nouns: seat ........ | travel ........ | five-star ........", "belt / agency / hotel", "الأسماء المركبة للسياحة."),
      ],
    },
    6: {
      id: "ab-p6prep-u6-ex3",
      lessonRef: "Lesson 5–10 — Banking Formal Letter & Mixed Passive",
      pageRef: "AB pp. 132–146",
      titleEn: "Formal vs Informal Phrases in Banking",
      titleAr: "التمييز بين اللغة الرسمية وغير الرسمية في المصارف",
      items: [
        exItem("Informal 'Sorry!' -> Formal equivalent:", "I apologize / Please accept my apologies", "أسلوب الرسالة المصرفية الرسمية."),
        exItem("Informal 'Tell me when...' -> Formal equivalent:", "Please inform me when...", "صيغة رسمية."),
        exItem("Passive check: 'When will the card be issued?' (Modal Future Passive)", "will + be + V3", "صيغة السؤال بالمبني للمجهول."),
      ],
    },
    7: {
      id: "ab-p6prep-u7-ex3",
      lessonRef: "Lesson 5–10 — Collocations, Word Families & Lifelong Study",
      pageRef: "AB pp. 154–168",
      titleEn: "Word Formation & Academic Collocations",
      titleAr: "الاشتقاق والتلازمات اللغوية الأكاديمية",
      items: [
        exItem("Noun from: attend -> ........ | register -> ........ | apply -> ........", "attendance / registration / application", "تحويل الأفعال إلى أسماء."),
        exItem("Collocation: ........ (enroll / enhance) in a course / ........ job prospects", "enroll / enhance", "يسجل في دورة / يعزز فرص العمل."),
        exItem("Adjective from: benefit -> ........ | practice -> ........", "beneficial / practical", "الصفات الوزارية."),
      ],
    },
    8: {
      id: "ab-p6prep-u8-ex2",
      lessonRef: "Literature Revision — Pride and Prejudice & As You Like It",
      pageRef: "AB pp. 177–190",
      titleEn: "Comprehensive Literature & Environment Consolidation",
      titleAr: "مراجعة الأدب الجديد (كبرياء وهوى وكما تشاء) والبيئة",
      items: [
        exItem("Who is the author of 'Pride and Prejudice' and when was it published?", "Jane Austen (1813)", "جين أوستن 1813."),
        exItem("What do Elizabeth Bennet and Mr. Darcy overcome?", "Pride and prejudice (first impressions)", "التغلب على الكبرياء والتحيز والانطباع الأول."),
        exItem("In 'As You Like It', who retreats to the Forest of Arden?", "Duke Senior, Rosalind, Celia, and Orlando", "غابة آردن عند شكسبير."),
        exItem("What disguise does Rosalind wear in the Forest of Arden?", "She disguises as a young shepherd named Ganymede.", "تتنكر بهيئة الراعي الشاب غانيميد."),
      ],
    },
  },
};
