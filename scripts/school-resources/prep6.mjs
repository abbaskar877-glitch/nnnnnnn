import { prep6Extra } from "./supplement-prep6.mjs";

const p = (en, ar) => ({ en, ar });
const qa = (qEn, qAr, aEn, aAr, noteAr = "") =>
  noteAr ? { qEn, qAr, aEn, aAr, noteAr } : { qEn, qAr, aEn, aAr };
const exItem = (promptEn, answerEn, ar) => ({ promptEn, answerEn, ar });

const prep6Base = {
  gradeId: "sixth-preparatory",
  essays: [
    {
      id: "essay-p6prep-u1",
      unitNumber: 1,
      lessonId: "p6prep-u1-l8",
      titleAr: "إنشاء الوحدة 1: يجب أن تكون إعلانات السجائر غير قانونية",
      titleEn: "Cigarette advertising should be illegal",
      teacherCredit: "صيغة وزارية نموذجية مضمونة (أسلوب أ. علاء السعداوي وأ. أحمد فوزي)",
      paragraphs: [
        p(
          "Smoking is one of the most dangerous habits in our modern society. Every year, thousands of people die from lung cancer and heart diseases caused by cigarettes. Even non-smokers are harmed by passive smoking when they breathe in smoke from other people's cigarettes.",
          "التدخين هو أحد أخطر العادات في مجتمعنا الحديث. في كل عام، يموت آلاف الأشخاص بسبب سرطان الرئة وأمراض القلب الناتجة عن السجائر. وحتى غير المدخنين يتضررون من التدخين السلبي عندما يستنشقون دخان سجائر الآخرين."
        ),
        p(
          "Cigarette adverts can be seen everywhere, on billboards, in magazines, and on buses. These advertisements give a false message to teenagers. They always show attractive, popular, and successful people smoking, which makes young people think that smoking is cool and fashionable. However, they never show the real dangers of smoking, such as yellow teeth, bad breath, and serious illnesses.",
          "يمكن رؤية إعلانات السجائر في كل مكان، على اللوحات الإعلانية، وفي المجلات، وعلى الحافلات. تعطي هذه الإعلانات رسالة كاذبة للمراهقين. فهي تُظهر دائماً أشخاصاً جذابين ومشهورين وناجحين يدخنون، مما يجعل الشباب يظنون أن التدخين أمر رائع وعصري. لكنها لا تُظهر أبداً المخاطر الحقيقية للتدخين، مثل اصفرار الأسنان ورائحة الفم الكريهة والأمراض الخطيرة."
        ),
        p(
          "In my opinion, the government must ban all cigarette advertising immediately. If we stop these misleading adverts, fewer children and teenagers will start smoking. Instead, we should spend money on health campaigns to protect our young generation and build a healthier society.",
          "برأيي، يجب على الحكومة حظر جميع إعلانات السجائر فوراً. إذا أوقفنا هذه الإعلانات المضللة، فسيبدأ عدد أقل من الأطفال والمراهقين بالتدخين. بدلاً من ذلك، ينبغي أن ننفق المال على الحملات الصحية لحماية جيلنا الشاب وبناء مجتمع أكثر صحة."
        ),
      ],
      tipsAr: [
        "ابدأ بجملة تعريفية واضحة عن خطورة التدخين، ثم اشرح خداع الإعلانات للشباب، واختم بتوصية للحكومة.",
        "انتبه لكتابة الكلمات المفتاحية بدقة: dangerous, passive smoking, billboards, false message, ban, generation.",
      ],
    },
    {
      id: "essay-p6prep-u2",
      unitNumber: 2,
      lessonId: "p6prep-u2-l9",
      titleAr: "إنشاء الوحدة 2: نصائح لأحمد للحصول على وظيفة حارس أمن",
      titleEn: "Advice on how to get a job as a security guard",
      teacherCredit: "صيغة وزارية نموذجية (رسالة نصيحة — أشهر ملازم السادس الإعدادي)",
      paragraphs: [
        p(
          "Dear Ahmed,\nI am writing to give you some helpful advice for your interview next week to get a job as a security guard. First of all, you should prepare well before the interview and make sure you arrive at the office at least ten minutes early. Punctuality gives a very good first impression.",
          "عزيزي أحمد،\nأكتب إليك لأقدم لك بعض النصائح المفيدة لمقابلتك الأسبوع القادم للحصول على وظيفة حارس أمن. أولاً، ينبغي أن تستعد جيداً قبل المقابلة وأن تتأكد من وصولك إلى المكتب قبل الموعد بعشر دقائق على الأقل. فالدقة في المواعيد تعطي انطباعاً أولياً ممتازاً."
        ),
        p(
          "Secondly, you must pay attention to your appearance. Wear smart, clean clothes such as a suit or a white shirt with dark trousers. During the interview, sit up straight, smile politely, and make eye contact with the manager. Speak clearly and confidently when you answer questions about your experience and skills.",
          "ثانياً، يجب أن تهتم بمظهرك. ارتدِ ملابس أنيقة ونظيفة مثل بدلة أو قميص أبيض مع بنطال داكن. أثناء المقابلة، اجلس باستقامة، وابتسم بأدب، وحافظ على التواصل البصري مع المدير. وتحدث بوضوح وثقة عندما تجيب عن الأسئلة حول خبرتك ومهاراتك."
        ),
        p(
          "Finally, show the interviewer that you are a responsible, honest, and physically fit person who can work well under pressure. Ask one or two polite questions about the working hours or duties at the end. I am sure you will get the job.\nBest wishes,\nAli",
          "أخيراً، أظهر للمحاور أنك شخص مسؤول وأمين ولائق بدنياً ويمكنك العمل بكفاءة تحت الضغط. واطرح سؤالاً أو سؤالين بأدب حول ساعات العمل أو الواجبات في النهاية. أنا متأكد أنك ستحصل على الوظيفة.\nأطيب التمنيات،\nعلي"
        ),
      ],
      tipsAr: [
        "هذا الإنشاء يأتي على شكل رسالة ودية (Dear Ahmed / Best wishes)، لذا التزم بهيكل الرسالة.",
        "استخدم أدوات النصيحة (you should / you must / make sure) لربط الأفكار.",
      ],
    },
    {
      id: "essay-p6prep-u3",
      unitNumber: 3,
      lessonId: "p6prep-u3-l9",
      titleAr: "إنشاء الوحدة 3: مميزات دراسة اللغة الإنجليزية في بريطانيا",
      titleEn: "The advantages of studying English in Britain",
      teacherCredit: "صيغة وزارية نموذجية (معدل 100–120 كلمة)",
      paragraphs: [
        p(
          "Studying English in Britain is one of the best ways to master the language quickly and effectively. The biggest advantage is that you can hear native speakers talking all day long in real situations, such as in shops, on buses, at cafés, and in the street.",
          "تُعد دراسة اللغة الإنجليزية في بريطانيا من أفضل الطرق لإتقان اللغة بسرعة وفعالية. والميزة الكبرى هي أنك تسمع المتحدثين الأصليين يتكلمون طوال اليوم في مواقف حقيقية، مثل المحلات التجارية، وفي الحافلات، والمقاهي، وفي الشارع."
        ),
        p(
          "In addition, you have lots of opportunities to practise speaking English, especially if you stay with a British family. Living with a host family allows you to share meals with them, discuss daily topics, and learn about British culture and traditions directly. Moreover, you can watch English TV programmes, read newspapers, and listen to the radio every day.",
          "إضافةً إلى ذلك، تحظى بفرص كثيرة لممارسة التحدث بالإنجليزية، خاصةً إذا أقمت مع عائلة بريطانية. فالعيش مع عائلة مضيفة يتيح لك مشاركة الوجبات معهم، ومناقشة المواضيع اليومية، والتعرف على الثقافة والتقاليد البريطانية مباشرة. علاوة على ذلك، يمكنك مشاهدة البرامج التلفزيونية الإنجليزية وقراءة الصحف والاستماع للراديو يومياً."
        ),
        p(
          "Furthermore, British language schools provide modern classrooms, experienced teachers, and helpful libraries. Although studying abroad can be a little expensive, the confidence and fluency you gain make it truly worth the experience.",
          "فضلاً عن ذلك، توفر مدارس اللغة البريطانية صفوفاً حديثة ومعلمين ذوي خبرة ومكتبات مفيدة. ورغم أن الدراسة في الخارج قد تكون مكلفة قليلاً، إلا أن الثقة والطلاقة التي تكتسبها تجعلها تجربة تستحق العناء حقاً."
        ),
      ],
      tipsAr: [
        "احرص على ذكر النقاط الثلاث الأساسية: سماع المتحدثين الأصليين، السكن مع عائلة بريطانية، وممارسة اللغة طوال اليوم.",
      ],
    },
    {
      id: "essay-p6prep-u4",
      unitNumber: 4,
      lessonId: "p6prep-u4-l2",
      titleAr: "إنشاء الوحدة 4: رسالة عن يوم سيئ (A really bad day out)",
      titleEn: "An email about a really bad day out",
      teacherCredit: "صيغة وزارية نموذجية — أزمنة الماضي البسيط والمستمر والتام",
      paragraphs: [
        p(
          "Dear Zaid,\nI'm writing to tell you about the terrible day I had last Friday. Everything started going wrong as soon as I woke up. My alarm clock hadn't rung, so I woke up an hour late and missed my bus to the city centre where I was supposed to meet my friends.",
          "عزيزي زيد،\nأكتب لأخبرك عن اليوم الفظيع الذي مررت به يوم الجمعة الماضي. بدأ كل شيء يسير بشكل خاطئ بمجرد أن استيقظت. لم يرن المنبه، لذا استيقظت متأخراً بساعة وفاتني الباص المتجه إلى مركز المدينة حيث كان من المفترض أن ألتقي بأصدقائي."
        ),
        p(
          "I decided to take a taxi instead, which cost me a lot of money. Worse still, when we arrived at the restaurant for lunch, I realised I had left my wallet at home! Luckily, my friend Sami paid for my meal, but I felt really embarrassed. After lunch, while we were walking in the park, it suddenly started raining heavily and we had no umbrellas.",
          "قررت أخذ سيارة أجرة بدلاً من ذلك، مما كلفني مالاً كثيراً. والأسوأ من ذلك، عندما وصلنا إلى المطعم لتناول الغداء، أدركت أنني قد نسيت محفظتي في المنزل! لحسن الحظ، دفع صديقي سامي ثمن وجبتي، لكني شعرت بإحراج شديد. وبعد الغداء، وبينما كنا نمشي في الحديقة، بدأت السماء تمطر بغزارة فجأة ولم تكن معنا مظلات."
        ),
        p(
          "By the time I got home, I was wet, cold, and exhausted. Unfortunately, I caught a bad cold and spent the whole weekend in bed. I hope I never have another day like that!\nWrite back soon,\nMustafa",
          "عندما وصلت إلى المنزل، كنت مبللاً وبارداً ومنهكاً. ولسوء الحظ، أصبت بنزلة برد شديدة وقضيت عطلة نهاية الأسبوع كاملة في السرير. أتمنى ألا أمر بيوم آخر مثل ذلك!\nاكتب لي قريباً،\nمصطفى"
        ),
      ],
      tipsAr: [
        "استعمل الماضي البسيط والماضي المستمر (while we were walking) والماضي التام (I had left my wallet) لإظهار التمكن القواعدي.",
      ],
    },
    {
      id: "essay-p6prep-u5",
      unitNumber: 5,
      lessonId: "p6prep-u5-l9",
      titleAr: "إنشاء الوحدة 5: عطلة رائعة قضيتها (A wonderful holiday I have had)",
      titleEn: "A wonderful holiday I have had",
      teacherCredit: "صيغة وزارية نموذجية — أشهر ملازم البكالوريا",
      paragraphs: [
        p(
          "Last summer, I had the most wonderful holiday of my life in Erbil with my family. We travelled by car early in the morning and arrived after a comfortable five-hour drive. We booked a lovely hotel near the city centre where the staff were very friendly and welcoming.",
          "في الصيف الماضي، قضيت أروع عطلة في حياتي في أربيل مع عائلتي. سافرنا بالسيارة في الصباح الباكر ووصلنا بعد قيادة مريحة استمرت خمس ساعات. حجزنا فندقاً جميلاً قرب مركز المدينة حيث كان الموظفون ودودين ومرحبين جداً."
        ),
        p(
          "During the week, we visited many amazing places. We went to the ancient Citadel of Erbil and walked through the traditional bazaar, where we bought colourful souvenirs. On the third day, we drove up to the mountains in Shaqlawa and Rawanduz. The weather was cool and refreshing, and we enjoyed stunning views of waterfalls and green valleys.",
          "خلال الأسبوع، زرنا العديد من الأماكن الرائعة. ذهبنا إلى قلعة أربيل الأثرية وتجولنا في السوق التقليدي، حيث اشترينا هدايا تذكارية ملونة. وفي اليوم الثالث، صعدنا بالسيارة إلى الجبال في شقلاوة وراوندوز. كان الطقس لطيفاً ومنعشاً، واستمتعنا بمناظر خلابة للشلالات والوديان الخضراء."
        ),
        p(
          "In the evenings, we ate delicious Kurdish dishes like dolma and grilled kebabs at local restaurants. What made the holiday truly unforgettable was spending relaxing quality time together away from work and study stress. I would love to go back there next year.",
          "في المساء، تناولنا أطباقاً كردية لذيذة مثل الدولمة والكباب المشوي في المطاعم المحلية. ما جعل العطلة لا تُنسى حقاً هو قضاء وقت ممتع ومريح معاً بعيداً عن ضغط العمل والدراسة. أتمنى العودة إلى هناك العام المقبل."
        ),
      ],
      tipsAr: [
        "اذكر: أين ذهبت، مع من، كيف سافرت، أين سكنت، ماذا فعلت، وماذا أكلت، ولماذا كانت مميزة.",
      ],
    },
    {
      id: "essay-p6prep-u6",
      unitNumber: 6,
      lessonId: "p6prep-u6-l8",
      titleAr: "إنشاء الوحدة 6: رسالة شكوى إلى مصرف (Complaint to a bank)",
      titleEn: "A letter of complaint to a bank",
      teacherCredit: "صيغة وزارية رسمية (Yours faithfully — أسلوب الملازم المعتمدة)",
      paragraphs: [
        p(
          "Dear Sir or Madam,\nI am writing to complain about a mistake in my bank statement for last month (Account No. 458921). Yesterday, I checked my monthly statement carefully and noticed an unusual withdrawal of 250,000 Iraqi Dinars on 12th March, which I did not make.",
          "سيدي أو سيدتي المحترم،\nأكتب إليكم لأتقدم بشكوى حول خطأ في كشف حسابي المصرفي للشهر الماضي (رقم الحساب 458921). بالأمس، راجعت كشفي الشهري بدقة ولاحظت سحباً غير معتاد بمبلغ 250,000 دينار عراقي بتاريخ 12 آذار، لم أقم به بنفسي."
        ),
        p(
          "On that exact date, I was travelling outside the city and my bank card was safely inside my wallet the whole time. Furthermore, I never shared my PIN or banking details with anyone. Therefore, this transaction must be either a bank error or an unauthorised withdrawal.",
          "في ذلك التاريخ تحديداً، كنت مسافراً خارج المدينة وكانت بطاقتي المصرفية محفوظة بأمان داخل محفظتي طوال الوقت. علاوة على ذلك، لم أشارك رقمي السري أو بياناتي المصرفية مع أي شخص أبداً. ولذلك، لا بد أن تكون هذه المعاملة إما خطأً مصرفياً أو سحباً غير مصرح به."
        ),
        p(
          "I enclose a copy of my bank statement for your review. Please investigate this problem urgently, correct my balance, and refund the missing amount to my account as soon as possible. I look forward to hearing from you soon.\nYours faithfully,\nHassan Kareem",
          "أرفق لكم نسخة من كشف حسابي لمراجعتها. يرجى التحقيق في هذه المشكلة بشكل عاجل، وتصحيح رصيدي، وإعادة المبلغ المفقود إلى حسابي في أقرب وقت ممكن. أتطلع إلى سماع ردكم قريباً.\nالمخلص لكم،\nحسن كريم"
        ),
      ],
      tipsAr: [
        "بما أنك بدأت الرسالة بـ Dear Sir or Madam يجب أن تختمها حتماً بـ Yours faithfully.",
        "مصطلحات مهمة ترفع الدرجة: bank statement, unusual withdrawal, PIN, refund, investigate urgently.",
      ],
    },
    {
      id: "essay-p6prep-u7",
      unitNumber: 7,
      lessonId: "p6prep-u7-l8",
      titleAr: "إنشاء الوحدة 7: الدراسة أثناء العمل (Studying while you are working)",
      titleEn: "Studying while you are working is worth all the hard work",
      teacherCredit: "صيغة وزارية نموذجية — الوحدة السابعة",
      paragraphs: [
        p(
          "Nowadays, many people choose to continue studying while working full-time or part-time. Although balancing a job and education can be tiring and challenging, it is definitely worth all the hard work because it opens doors to a brighter future.",
          "في أيامنا هذه، يختار الكثير من الناس مواصلة الدراسة أثناء العمل بدوام كامل أو جزئي. ورغم أن الموازنة بين العمل والتعليم قد تكون متعبة ومليئة بالتحديات، إلا أنها تستحق كل هذا الجهد بالتأكيد لأنها تفتح الأبواب نحو مستقبل أكثر إشراقاً."
        ),
        p(
          "Firstly, learning new skills and earning higher qualifications help employees get better jobs, higher salaries, and faster promotions. Secondly, studying while working teaches you vital life skills such as time management, discipline, and responsibility. You can even apply what you learn in class directly to your workplace.",
          "أولاً، يساعد تعلم مهارات جديدة والحصول على مؤهلات أعلى الموظفين في نيل وظائف أفضل، ورواتب أعلى، وترقيات أسرع. ثانياً، تعلمك الدراسة أثناء العمل مهارات حياتية مهمة مثل إدارة الوقت والانضباط والمسؤولية. بل يمكنك تطبيق ما تتعلمه في الصف مباشرة في مكان عملك."
        ),
        p(
          "Of course, you may have less free time for hobbies or friends for a few years, but this sacrifice is temporary. In conclusion, never stop learning at any age, because continuous education brings lasting success and personal satisfaction.",
          "بالطبع، قد يتوفر لديك وقت فراغ أقل للهوايات أو الأصدقاء لبضع سنوات، لكن هذه التضحية مؤقتة. وختاماً، لا تتوقف عن التعلم أبداً في أي عمر، لأن التعليم المستمر يجلب نجاحاً دائماً ورضا شخصياً."
        ),
      ],
      tipsAr: [
        "استخدم الروابط المنظمة (Firstly, Secondly, Of course, In conclusion) لتنظيم المقال الجدلي.",
      ],
    },
  ],

  passagesAndStories: [
    {
      id: "ps-p6prep-ammar",
      kind: "passage",
      unitNumber: 1,
      lessonId: "p6prep-u1-l3",
      titleAr: "قطعة عمار — لم أرد الاستسلام (Ammar's Story — المنهج المحدث)",
      titleEn: "My friends were all watching, and I didn't want to give up",
      teacherCredit: "النص الكامل + 22 سؤالاً وجواباً حرفياً من ملازم السادس الإعدادي 2026–2027",
      paragraphs: [
        p(
          "Ammar was sixteen years old when a single summer afternoon changed his life forever. He was an active, popular student who had just joined his school's basketball team and loved spending weekends swimming in the river with his closest friends.",
          "كان عمار في السادسة عشرة من عمره عندما غيّرت ظهيرة صيف واحدة حياته إلى الأبد. كان طالباً نشيطاً ومحبوباً قد انضم للتو إلى فريق كرة السلة في مدرسته، وكان يحب قضاء عطلات نهاية الأسبوع في السباحة بالنهر مع أقرب أصدقائه."
        ),
        p(
          "One hot afternoon, the boys walked up to a high bridge overlooking the river. Even though the jump looked scary, Ammar's friends were all watching him, and he didn't want to give up or look afraid in front of them. He took a deep breath and dived straight into the water.",
          "في إحدى الظهيرات الحارة، صعد الأولاد إلى جسر مرتفع يطل على النهر. ورغم أن القفزة بدت مخيفة، إلا أن أصدقاء عمار كانوا جميعاً يراقبونه، ولم يُرد أن يستسلم أو يبدو خائفاً أمامهم. أخذ نفساً عميقاً وقفز مباشرة نحو الماء."
        ),
        p(
          "Unfortunately, the river was much shallower than he had thought. He hit the rocky bottom violently and felt a sharp pain shoot through his back. His friends quickly pulled him out and called an ambulance. At the hospital, his father gently explained that the river wasn't deep enough and that Ammar had suffered a serious spinal injury, meaning he would need a wheelchair.",
          "لسوء الحظ، كان النهر أضحَل بكثير مما ظن. اصطدم بالقاع الصخري بعنف وشعر بألم حاد يسري في ظهره. سحبه أصدقاؤه بسرعة واتصلوا بالإسعاف. وفي المستشفى، أوضح له والده بلطف أن النهر لم يكن عميقاً بما فيه الكفاية وأن عمار أصيب بإصابة خطيرة في العمود الفقري، مما يعني أنه سيحتاج إلى كرسي متحرك."
        ),
        p(
          "During months of hard rehabilitation, Ammar refused to lose hope. His doctors introduced him to a modern robotic device called an exoskeleton, which supported his legs and helped him stand and walk again during therapy. With determination and support from his family, he eventually returned to school and continued playing wheelchair basketball.",
          "خلال أشهر من إعادة التأهيل الشاقة، رفض عمار فقدان الأمل. قدّم له الأطباء جهازاً روبوتياً حديثاً يُدعى الهيكل الخارجي (Exoskeleton)، والذي دعم ساقيه وساعده على الوقوف والمشي مجدداً أثناء العلاج. وبفضل عزيمته ودعم عائلته، عاد في النهاية إلى المدرسة وواصل لعب كرة السلة على الكرسي المتحرك."
        ),
      ],
      bookletQAs: [
        qa("How old was Ammar when the accident happened?", "كم كان عمر عمار عندما وقع الحادث؟", "He was sixteen years old.", "كان عمره ستة عشر عاماً."),
        qa("What sport had Ammar just joined at school?", "ما الرياضة التي انضم إليها عمار في مدرسته؟", "He had joined his school's basketball team.", "انضم إلى فريق كرة السلة في مدرسته."),
        qa("Where did Ammar and his friends go to swim?", "أين ذهب عمار وأصدقاؤه للسباحة؟", "They went to swim in the river.", "ذهبوا للسباحة في النهر."),
        qa("Why did Ammar decide to jump off the high bridge?", "لماذا قرر عمار القفز من الجسر المرتفع؟", "Because his friends were all watching, and he didn't want to give up.", "لأن أصدقاءه كانوا جميعاً يشاهدونه ولم يرد أن يستسلم."),
        qa("How did the jump look to Ammar at first?", "كيف بدت القفزة لعمار في البداية؟", "It looked very scary.", "بدت مخيفة جداً."),
        qa("What happened as soon as Ammar dived into the river?", "ماذا حدث بمجرد أن غاص عمار في النهر؟", "He hit the bottom because the river wasn't deep enough.", "اصطدم بالقاع لأن النهر لم يكن عميقاً بما يكفي."),
        qa("Why wasn't it safe to dive from that bridge?", "لماذا لم يكن الغوص من ذلك الجسر آمناً؟", "Because the water was too shallow.", "لأن الماء كان ضحلاً جداً."),
        qa("Who pulled Ammar out of the water and called for help?", "من سحب عمار من الماء وطلب المساعدة؟", "His friends pulled him out and called an ambulance.", "أصدقاؤه سحبوه واتصلوا بسيارة الإسعاف."),
        qa("What part of Ammar's body was seriously injured?", "أي جزء من جسم عمار أصيب بجروح خطيرة؟", "His back (spinal cord) was seriously injured.", "أصيب ظهره (العمود الفقري) بإصابة خطيرة."),
        qa("What did Ammar's father tell him in the hospital?", "ماذا أخبره والده في المستشفى؟", "He told him that the river wasn't deep enough and he had hit the bottom.", "أخبره أن النهر لم يكن عميقاً بما يكفي وأنه اصطدم بالقاع."),
        qa("What did Ammar have to use to move around after the accident?", "ماذا اضطر عمار لاستخدامه للتنقل بعد الحادث؟", "He had to use a wheelchair.", "اضطر لاستخدام كرسي متحرك."),
        qa("Did Ammar give up during rehabilitation?", "هل استسلم عمار خلال فترة إعادة التأهيل؟", "No, he refused to lose hope and worked very hard.", "لا، رفض فقدان الأمل وعمل بجد كبير."),
        qa("What new technology helped Ammar walk again during therapy?", "ما التقنية الحديثة التي ساعدت عمار على المشي مجدداً أثناء العلاج؟", "A robotic machine called an exoskeleton.", "جهاز روبوتي يُسمى الهيكل الخارجي (exoskeleton)."),
        qa("What is an exoskeleton?", "ما هو الهيكل الخارجي (exoskeleton)؟", "It is a modern robotic device worn on the body to support legs and assist walking.", "هو جهاز روبوتي حديث يُرتدى على الجسم لدعم الساقين والمساعدة في المشي."),
        qa("How did Ammar feel when the exoskeleton helped him stand and walk?", "كيف شعر عمار عندما ساعده الهيكل الخارجي على الوقوف والمشي؟", "He felt very excited and hopeful.", "شعر بحماس وأمل كبيرين."),
        qa("Who encouraged Ammar throughout his recovery?", "من شجّع عمار طوال فترة تعافيه؟", "His parents, family, friends, and doctors.", "والداه وعائلته وأصدقاؤه وأطباؤه."),
        qa("Did Ammar return to playing basketball?", "هل عاد عمار لممارسة كرة السلة؟", "Yes, he continued playing wheelchair basketball.", "نعم، واصل لعب كرة السلة على الكرسي المتحرك."),
        qa("What lesson does Ammar's story teach young people about peer pressure?", "ما الدرس الذي تعلمه قصة عمار للشباب حول ضغط الأقران؟", "Never take dangerous risks just to impress friends, and always check safety first.", "لا تخاطر أبداً لمجرد إبهار الأصدقاء، وتأكد من السلامة أولاً."),
        qa("True or False: Ammar injured his back in a car crash.", "صح أم خطأ: أصيب عمار في ظهره بحادث سيارة.", "False. He injured his back when he dived into a shallow river.", "خطأ. أصيب في ظهره عندما قفز في نهر ضحل."),
        qa("True or False: Ammar used an exoskeleton during rehabilitation.", "صح أم خطأ: استخدم عمار هيكلاً خارجياً أثناء إعادة التأهيل.", "True.", "صح."),
        qa("True or False: Ammar was 20 years old at the time of the accident.", "صح أم خطأ: كان عمار في العشرين من عمره وقت الحادث.", "False. He was 16 years old.", "خطأ. كان عمره 16 عاماً."),
        qa("Complete: Ammar's friends were all watching, and he didn't want to ........ .", "أكمل: كان أصدقاء عمار جميعاً يشاهدونه، ولم يرد أن ........ .", "give up.", "يستسلم."),
      ],
    },
    {
      id: "ps-p6prep-najla",
      kind: "passage",
      unitNumber: 1,
      lessonId: "p6prep-u1-l7",
      titleAr: "قطعة نجلاء عماد لفتة — ضد كل الصعاب (Against All Odds)",
      titleEn: "Against All Odds — Najla Imad Lafta",
      teacherCredit: "النص الكامل + 24 سؤالاً وجواباً وزارياً حرفياً (المنهج المحدث 2026–2027)",
      paragraphs: [
        p(
          "Najla Imad Lafta was born a happy Iraqi girl in Diyala. However, at the age of three, a tragedy changed her life forever when a bomb attached to her father's car exploded. Najla survived the blast, but she lost both of her legs and much of her right arm.",
          "وُلدت نجلاء عماد لفتة طفلة عراقية سعيدة في ديالى. غير أنه في سن الثالثة غيّرت مأساة حياتها إلى الأبد عندما انفجرت عبوة مزروعة في سيارة والدها. نجت نجلاء من الانفجار، لكنها فقدت ساقيها الاثنتين وجزءاً كبيراً من ذراعها اليمنى."
        ),
        p(
          "With the love and support of her parents, siblings, and Iraqi healthcare, she adapted to life in a wheelchair. At the age of ten, she discovered table tennis and fell in love with the sport. Because she had been born right-handed, losing her right arm meant she had to train tirelessly to learn how to hold the racket and play with her left hand.",
          "بفضل حب ودعم والديها وإخوتها والرعاية الصحية العراقية، تأقلمت مع الحياة على الكرسي المتحرك. وفي سن العاشرة اكتشفت رياضة تنس الطاولة وأحبتها كثيراً. ولأنها وُلدت تستخدم يدها اليمنى، فإن فقدان ذراعها اليمنى اضطرها للتدرب بلا كلل لتتعلم إمساك المضرب واللعب بيدها اليسرى."
        ),
        p(
          "At twelve years old, Najla earned a place in the Iraqi Paralympic team and received a small monthly salary and equipment. Later, she was fitted with prostheses (artificial limbs), which enabled her to stand and move around the table, dramatically improving her game and speed.",
          "في سن الثانية عشرة، نالت نجلاء مكاناً في المنتخب العراقي البارالمبي وحصلت على راتب شهري بسيط ومعدات رياضية. ولاحقاً، جُهزت بأطراف اصطناعية (prostheses)، مما مكّنها من الوقوف والتحرك حول الطاولة، وحسّن مستواها وسرعتها بشكل هائل."
        ),
        p(
          "At just sixteen, she became the youngest player to qualify for the Tokyo 2020 Paralympics. After winning gold at the 2022 Asian Para Games, Najla achieved historic glory at the Paris 2024 Paralympic Games by winning the gold medal after defeating Ukraine's Maryna Lytovchenko 3–1. Her message to everyone is clear: with determination and resolve, nothing is impossible.",
          "في سن السادسة عشرة فقط، أصبحت أصغر لاعبة تتأهل لأولمبياد طوكيو 2020 البارالمبي. وبعد فوزها بالذهبية في الألعاب البارالمبية الآسيوية 2022، حققت نجلاء مجداً تاريخياً في أولمبياد باريس 2024 بفوزها بالميدالية الذهبية بعد تغلبها على الأوكرانية مارينا ليتوفتشينكو بنتيجة 3–1. ورسالتها للجميع واضحة: بالعزيمة والإصرار لا شيء مستحيل."
        ),
      ],
      bookletQAs: [
        qa("Who is Najla Imad Lafta?", "من هي نجلاء عماد لفتة؟", "She is an Iraqi Paralympic table tennis champion.", "هي بطلة بارالمبية عراقية في تنس الطاولة."),
        qa("How old was Najla when the tragedy happened?", "كم كان عمر نجلاء عندما وقعت المأساة؟", "She was three years old.", "كان عمرها ثلاث سنوات."),
        qa("What caused Najla's severe injuries?", "ما الذي تسبب بإصابات نجلاء البالغة؟", "A bomb attached to her father's car went off.", "انفجرت عبوة لاصقة بسيارة والدها."),
        qa("What did Najla lose in the explosion?", "ماذا فقدت نجلاء في الانفجار؟", "She lost both legs and much of her right arm.", "فقدت ساقيها وجزءاً كبيراً من ذراعها اليمنى."),
        qa("Who supported Najla after the accident?", "من دعم نجلاء بعد الحادث؟", "Her parents, her siblings, and Iraqi healthcare.", "والداها وإخوتها والرعاية الصحية العراقية."),
        qa("How did Najla move around before getting prostheses?", "كيف كانت نجلاء تتنقل قبل حصولها على الأطراف الاصطناعية؟", "She used a wheelchair.", "كانت تستخدم الكرسي المتحرك."),
        qa("At what age did Najla discover table tennis?", "في أي عمر اكتشفت نجلاء تنس الطاولة؟", "At the age of ten.", "في سن العاشرة."),
        qa("Why did Najla have to learn to play with her left hand?", "لماذا اضطرت نجلاء لتعلم اللعب بيدها اليسرى؟", "Because she was born right-handed and lost much of her right arm in the blast.", "لأنها كانت يمناء أصلاً وفقدت معظم ذراعها اليمنى في الانفجار."),
        qa("At what age did she join the Iraqi Paralympic team?", "في أي سن انضمت للمنتخب العراقي البارالمبي؟", "At the age of twelve.", "في سن الثانية عشرة."),
        qa("What did she receive when she joined the Iraqi Paralympic team?", "ماذا حصلت عند انضمامها للمنتخب العراقي البارالمبي؟", "She received a small salary and sports equipment.", "حصلت على راتب بسيط ومعدات رياضية."),
        qa("What are prostheses?", "ما هي الـ prostheses؟", "They are artificial limbs.", "هي أطراف اصطناعية."),
        qa("How did prostheses improve Najla's table tennis game?", "كيف حسّنت الأطراف الاصطناعية لعب نجلاء لتنس الطاولة؟", "They enabled her to play standing up instead of sitting in a wheelchair.", "مكّنتها من اللعب واقفة بدلاً من الجلوس على الكرسي المتحرك."),
        qa("How old was Najla when she qualified for the Tokyo 2020 Paralympics?", "كم كان عمرها عندما تأهلت لأولمبياد طوكيو 2020؟", "She was sixteen years old (the youngest player to qualify).", "كانت في السادسة عشرة (أصغر لاعبة متأهلة)."),
        qa("What medal did Najla win at the 2022 Asian Para Games?", "ما الميدالية التي فازت بها في الألعاب الآسيوية 2022؟", "She won a gold medal.", "فازت بالميدالية الذهبية."),
        qa("What historic achievement did Najla accomplish in Paris 2024?", "ما الإنجاز التاريخي الذي حققته في باريس 2024؟", "She won the Paralympic gold medal in table tennis.", "فازت بالميدالية الذهبية البارالمبية في تنس الطاولة."),
        qa("Who did Najla defeat in the Paris 2024 final, and what was the score?", "على من تغلبت في نهائي باريس 2024 وما كانت النتيجة؟", "She defeated Ukraine's Maryna Lytovchenko by 3–1.", "تغلبت على الأوكرانية مارينا ليتوفتشينكو بنتيجة 3–1."),
        qa("What does the phrase 'Against All Odds' mean in Najla's story?", "ماذا تعني عبارة 'ضد كل الصعاب' في قصة نجلاء؟", "Succeeding despite extremely difficult challenges and injuries.", "النجاح رغم التحديات والإصابات الشديدة للغاية."),
        qa("What is Najla's inspiring message to others?", "ما رسالة نجلاء الملهمة للآخرين؟", "With determination and resolve, we can achieve what we want and nothing is impossible.", "بالعزيمة والإصرار يمكننا تحقيق ما نريد ولا شيء مستحيل."),
        qa("True or False: Najla was born in Baghdad and injured at age ten.", "صح أم خطأ: وُلدت نجلاء في بغداد وأصيبت بعمر العاشرة.", "False. She was injured when she was three years old.", "خطأ. أصيبت عندما كان عمرها ثلاث سنوات."),
        qa("True or False: Najla was born left-handed.", "صح أم خطأ: وُلدت نجلاء تستخدم يدها اليسرى.", "False. She was born right-handed and had to learn to use her left hand.", "خطأ. كانت تستخدم اليمنى وتعلمت اليسرى."),
        qa("True or False: Najla played standing at the Paris 2024 Paralympics thanks to prostheses.", "صح أم خطأ: لعبت نجلاء واقفة في باريس 2024 بفضل الأطراف الاصطناعية.", "True.", "صح."),
        qa("True or False: Najla was the oldest player to qualify for Tokyo 2020.", "صح أم خطأ: كانت نجلاء أكبر لاعبة تتأهل لطوكيو 2020.", "False. She was the youngest player (16 years old).", "خطأ. كانت أصغر لاعبة (16 سنة)."),
        qa("Complete: At age 12, Najla earned a place in the ........ .", "أكمل: بعمر 12 سنة نالت نجلاء مكاناً في ........ .", "Iraqi Paralympic team.", "المنتخب العراقي البارالمبي."),
        qa("Why is Najla considered a national hero in Iraq?", "لماذا تُعد نجلاء بطلة وطنية في العراق؟", "Because she overcame severe disability and won Iraq's Paralympic gold medal in Paris 2024.", "لأنها تغلبت على الإعاقة وحققت الذهبية للعراق في باريس 2024."),
      ],
    },
    {
      id: "ps-p6prep-police",
      kind: "passage",
      unitNumber: 2,
      lessonId: "p6prep-u2-l1",
      titleAr: "قطعة واجبات ضابط الشرطة (Police Officer's Duties)",
      titleEn: "Police Officer's Duties",
      teacherCredit: "النص الوزاري الكامل + 20 سؤالاً وجواباً من الملازم المعتمدة",
      paragraphs: [
        p(
          "People have to follow the law so that we can all live together safely. Police officers have many different duties every day. Some officers direct traffic to make sure drivers can use the roads easily and without accidents.",
          "يجب على الناس اتباع القانون كي نتمكن جميعاً من العيش معاً بأمان. لدى ضباط الشرطة واجبات كثيرة ومتنوعة كل يوم. فبعض الضباط ينظمون حركة المرور لضمان استخدام السائقين للطرق بسهولة ودون حوادث."
        ),
        p(
          "They also use radar speed guns to identify people who are driving too fast. Speeding is one of the leading causes of death on the road. Police officers also check that drivers and passengers are wearing their seatbelts, because seatbelts prevent serious injuries during accidents.",
          "كما يستخدمون مسدسات الرادار لكشف الأشخاص الذين يقودون بسرعة مفرطة، إذ تُعد السرعة الزائدة من الأسباب الرئيسية للوفيات على الطرق. ويتأكد ضباط الشرطة أيضاً من ربط السائقين والركاب لأحزمة الأمان، لأنها تمنع الإصابات الخطيرة أثناء الحوادث."
        ),
        p(
          "Of course, police officers also investigate crimes like robberies. When there has been a crime, police officers are sent to the place where it happened. They look for evidence, such as fingerprints and footprints, which can be used to identify and arrest the criminal.",
          "وبالطبع، يحقق ضباط الشرطة أيضاً في الجرائم مثل السرقات. وعند وقوع جريمة، يُرسل الضباط إلى مسرح الجريمة للبحث عن الأدلة، مثل بصمات الأصابع وآثار الأقدام، والتي يمكن استخدامها لتحديد هوية المجرم واعتقاله."
        ),
        p(
          "They don't have to recognise fingerprints themselves because there are fingerprint experts who do that. Police officers also interview witnesses who might have information about the crime, and they try to prevent crimes by watching crowded places for pickpockets and helping lost people find their way.",
          "وليس عليهم تمييز البصمات بأنفسهم لأن هناك خبراء بصمات يقومون بذلك. كما يستجوب ضباط الشرطة الشهود الذين قد يملكون معلومات عن الجريمة، ويحاولون منع الجرائم بمراقبة الأماكن المزدحمة لمنع النشالين ومساعدة التائهين في إيجاد طريقهم."
        ),
      ],
      bookletQAs: [
        qa("Why do people have to follow the law?", "لماذا يجب على الناس اتباع القانون؟", "So that we can all live together safely.", "كي نتمكن جميعاً من العيش معاً بأمان."),
        qa("Why do some police officers direct traffic?", "لماذا ينظم بعض ضباط الشرطة المرور؟", "To make sure drivers can use the roads easily and without accidents.", "للتأكد من أن السائقين يستخدمون الطرق بسهولة ودون حوادث."),
        qa("Why do police officers use radar speed guns?", "لماذا يستخدم ضباط الشرطة مسدس الرادار؟", "To identify people who are driving too fast.", "لتحديد السائقين الذين يقودون بسرعة زائدة."),
        qa("What is one of the leading causes of death on the road?", "ما أحد الأسباب الرئيسية للوفاة على الطرق؟", "Speeding (driving too fast).", "السرعة المفرطة."),
        qa("Why must drivers and passengers wear seatbelts?", "لماذا يجب على السائقين والركاب ربط حزام الأمان؟", "Because seatbelts can prevent serious injuries if you have an accident.", "لأن أحزمة الأمان تمنع الإصابات الخطيرة عند وقوع حادث."),
        qa("What do police officers look for at a crime scene?", "عمّ يبحث ضباط الشرطة في مسرح الجريمة؟", "They look for evidence like fingerprints and footprints.", "يبحثون عن أدلة مثل بصمات الأصابع وآثار الأقدام."),
        qa("How do fingerprints and footprints help the police?", "كيف تساعد البصمات وآثار الأقدام الشرطة؟", "They can be used to identify and arrest the criminal.", "تُستخدم للتعرف على المجرم واعتقاله."),
        qa("Do police officers have to recognise fingerprints themselves?", "هل يجب على ضابط الشرطة تمييز البصمات بنفسه؟", "No, because there are fingerprint experts who do that.", "لا، لأن هناك خبراء بصمات مختصين بذلك."),
        qa("Who is a witness?", "من هو الشاهد (witness)؟", "A person who saw or heard something at the time of a crime.", "شخص رأى أو سمع شيئاً وقت وقوع الجريمة."),
        qa("How can witnesses help the police?", "كيف يمكن للشهود مساعدة الشرطة؟", "By telling the police what a criminal looks like or what time a crime was committed.", "بإخبارهم بمواصفات المجرم أو وقت وقوع الجريمة."),
        qa("Who is a pickpocket?", "من هو النشال (pickpocket)؟", "Someone who tries to steal people's wallets or money in crowded places.", "شخص يحاول سرقة محافظ الناس أو نقودهم في الأماكن المزدحمة."),
        qa("Where do pickpockets usually operate?", "أين ينشط النشالون عادةً؟", "In crowded places and shops that sell expensive items.", "في الأماكن المزدحمة والمتاجر التي تبيع أشياء غالية."),
        qa("How do police officers try to prevent crimes?", "كيف يحاول ضباط الشرطة منع وقوع الجرائم؟", "By watching crowded places and checking suspicious behaviour.", "بمراقبة الأماكن المزدحمة ومتابعة أي سلوك مريب."),
        qa("How do police officers help people with everyday problems?", "كيف يساعد ضباط الشرطة الناس في مشاكلهم اليومية؟", "For example, if you are lost, you can ask a police officer for directions.", "مثلاً، إذا تهت يمكنك سؤال ضابط الشرطة عن الاتجاهات."),
        qa("Does a police officer only work inside a station?", "هل يعمل ضابط الشرطة داخل المركز فقط؟", "No, they work in traffic, at crime scenes, and in public streets.", "لا، يعملون في المرور ومسارح الجرائم والشوارع العامة."),
        qa("What happens when someone drives faster than the speed limit?", "ماذا يحدث عندما يقود أحدهم أسرع من الحد المسموح؟", "They get a speeding ticket (a fine).", "يحصلون على مخالفة سرعة (غرامة)."),
        qa("True or False: Police officers never investigate robberies.", "صح أم خطأ: لا يحقق ضباط الشرطة أبداً في السرقات.", "False. Investigating crimes like robberies is one of their main duties.", "خطأ. التحقيق في الجرائم والسرقات من واجباتهم الرئيسية."),
        qa("True or False: Seatbelts can prevent serious injuries in an accident.", "صح أم خطأ: أحزمة الأمان تمنع الإصابات الخطيرة في الحوادث.", "True.", "صح."),
        qa("True or False: A police officer's job is sometimes dangerous.", "صح أم خطأ: مهنة ضابط الشرطة خطيرة أحياناً.", "True.", "صح."),
        qa("True or False: Police officers always recognise fingerprints themselves without experts.", "صح أم خطأ: يميز الضباط البصمات دائماً بأنفسهم دون خبراء.", "False. Fingerprint experts do that.", "خطأ. خبراء البصمات يقومون بذلك."),
      ],
    },
    {
      id: "ps-p6prep-radar",
      kind: "passage",
      unitNumber: 2,
      lessonId: "p6prep-u2-l9",
      titleAr: "قطعة تكنولوجيا الأمن — مسدس الرادار (Radar Speed Gun)",
      titleEn: "Security Technology — The Radar Speed Gun",
      teacherCredit: "النص الكامل + 22 سؤالاً وجواباً وزارياً حرفياً",
      paragraphs: [
        p(
          "Radar was invented during World War II to detect enemy aircraft and ships. After the war, it was used for many other things, including weather prediction. Police officers started using radar speed guns to catch speeders over 50 years ago. Although new technology is being developed today, radar speed guns are still one of the most common tools in law enforcement.",
          "اختُرع الرادار خلال الحرب العالمية الثانية لكشف الطائرات والسفن المعادية. وبعد الحرب، استُخدم لأغراض أخرى كثيرة، بما في ذلك التنبؤ بالطقس. وبدأ ضباط الشرطة باستخدام مسدسات قياس السرعة بالرادار للقبض على المسرعين قبل أكثر من 50 عاماً. ورغم تطور تقنيات جديدة اليوم، لا تزال مسدسات الرادار من أكثر الأدوات شيوعاً في تطبيق القانون."
        ),
        p(
          "A radar speed gun works by sending radio waves towards a car. When the waves hit the car, they bounce back towards the radar gun. If the car isn't moving, the radio waves are the same as when they were sent. If the car is moving, however, the space between the radio waves changes, and the radar gun uses this information to calculate the speed of the car.",
          "يعمل مسدس الرادار بإرسال موجات راديوية نحو السيارة. وعندما تصطدم الموجات بالسيارة، ترتد نحو المسدس. إذا لم تكن السيارة تتحرك، تبقى الموجات كما أُرسلت. أما إذا كانت السيارة متحركة، فتتغير المسافة بين الموجات الراديوية، ويستخدم المسدس هذه المعلومة لحساب سرعة السيارة."
        ),
        p(
          "Radar guns work when the car is moving towards or away from them, so you cannot avoid a ticket by speeding away. There are different types of radar guns. Some are hand-held and shaped a bit like guns; others can even take a picture of a car's number plate as well as measure its speed, so police don't have to stop the speeding car.",
          "تعمل مسدسات الرادار سواء كانت السيارة مقتربة أو مبتعدة، لذا لا يمكنك تجنب المخالفة بالابتعاد سريعاً. وتوجد أنواع مختلفة منها؛ فبعضها يُحمل باليد ويشبه السلاح قليلاً، وبعضها يلتقط صورة للوحة أرقام السيارة بالإضافة إلى قياس سرعتها، فلا يضطر الضابط لإيقاف السيارة المسرعة."
        ),
        p(
          "Some drivers try to avoid radar guns by using radar detectors, which are machines that detect if a radar gun is being used nearby. However, radar detectors are illegal in many places and you can get a fine for having one. Some people claim radar guns can make mistakes, but if they are used correctly and checked and fixed regularly, they rarely make errors.",
          "يحاول بعض السائقين تجنب مسدسات الرادار باستخدام أجهزة كشف الرادار، وهي أجهزة تكشف وجود رادار قريب. غير أن كواشف الرادار غير قانونية في أماكن كثيرة وقد تُغرم لامتلاكك واحداً. ويزعم البعض أن الرادار قد يخطئ، لكن إذا استُخدم بشكل صحيح وفُحص وصين بانتظام، فنادراً ما يخطئ."
        ),
      ],
      bookletQAs: [
        qa("When was radar invented?", "متى اختُرع الرادار؟", "During World War II.", "خلال الحرب العالمية الثانية."),
        qa("Why was radar originally invented?", "لماذا اختُرع الرادار أصلاً؟", "To detect enemy aircraft and ships.", "لكشف الطائرات والسفن المعادية."),
        qa("What other uses did radar have after World War II?", "ما الاستخدامات الأخرى للرادار بعد الحرب العالمية الثانية؟", "Weather prediction and catching speeders by police.", "التنبؤ بالطقس وضبط السائقين المسرعين من قِبل الشرطة."),
        qa("When did police officers start using radar speed guns?", "متى بدأت الشرطة باستخدام مسدسات الرادار؟", "Over 50 years ago.", "قبل أكثر من 50 سنة."),
        qa("How does a radar speed gun work?", "كيف يعمل مسدس الرادار؟", "By sending radio waves towards a car, which bounce back to calculate its speed.", "بإرسال موجات راديوية نحو السيارة ترتد للمسدس لحساب سرعتها."),
        qa("What happens to the radio waves if the car is NOT moving?", "ماذا يحدث للموجات الراديوية إذا كانت السيارة متوقفة؟", "They are the same as when they were sent.", "تبقى كما هي عندما أُرسلت."),
        qa("What happens to the radio waves if the car IS moving?", "ماذا يحدث للموجات إذا كانت السيارة متحركة؟", "The space between the radio waves changes.", "تتغير المسافة بين الموجات الراديوية."),
        qa("Can you avoid a speeding ticket by speeding away from the radar gun?", "هل يمكنك تجنب المخالفة بالابتعاد بسرعة عن الرادار؟", "No, because radar guns work whether the car is moving towards or away from them.", "لا، لأنها تعمل سواء اقتربت السيارة أو ابتعدت."),
        qa("What are the two main types of radar speed guns?", "ما النوعان الرئيسيان لمسدسات الرادار؟", "Hand-held guns shaped like guns, and automated ones that also photograph number plates.", "نوع يُحمل باليد يشبه المسدس، ونوع آخر يلتقط صورة للوحة السيارة أيضاً."),
        qa("Why don't police have to stop a speeding car with advanced radar guns?", "لماذا لا تضطر الشرطة لإيقاف السيارة مع بعض أجهزة الرادار؟", "Because they take a picture of the car's number plate and send the ticket to the owner.", "لأنها تصور لوحة السيارة وترسل المخالفة للمالك."),
        qa("What is a radar detector?", "ما هو كاشف الرادار (radar detector)؟", "A machine used by some drivers to detect if a radar gun is being used nearby.", "جهاز يستخدمه بعض السائقين لكشف وجود مسدس رادار قريب."),
        qa("Why do some drivers use radar detectors?", "لماذا يستخدم بعض السائقين كواشف الرادار؟", "To know when a radar gun is nearby so they can slow down and avoid a ticket.", "ليعرفوا وجود رادار قريب ويخففوا السرعة لتجنب المخالفة."),
        qa("What two problems do radar detectors have?", "ما المشكلتان اللتان تواجهان مستخدمي كاشف الرادار؟", "Police may not turn on the radar gun until they see you, and detectors are illegal in many places.", "قد لا يشغل الضابط الرادار إلا عند رؤيتك، كما أن الكواشف غير قانونية بأماكن كثيرة."),
        qa("What happens if a driver is caught with a radar detector in an illegal area?", "ماذا يحدث لمن يُضبط ومعه كاشف رادار في منطقة تحظره؟", "They can get a fine.", "قد يحصل على غرامة مالية."),
        qa("Why do some people claim radar guns make mistakes?", "لماذا يزعم البعض أن مسدسات الرادار تخطئ؟", "Because drivers get tickets when they shouldn't, or if the gun isn't used properly.", "لأن بعض السائقين يحصلون على مخالفات دون وجه حق أو بسبب سوء الاستخدام."),
        qa("How can police make sure radar guns don't make mistakes?", "كيف تضمن الشرطة عدم خطأ مسدسات الرادار؟", "If they are used correctly and checked and fixed regularly.", "باستخدامها بشكل صحيح وفحصها وإصلاحها بانتظام."),
        qa("True or False: Police departments don't use radar guns anymore.", "صح أم خطأ: لم تعد الشرطة تستخدم مسدسات الرادار الآن.", "False. They are still one of the most common tools in law enforcement.", "خطأ. لا تزال من أكثر الأدوات شيوعاً."),
        qa("True or False: Radar guns can only calculate the speed of a car moving towards them.", "صح أم خطأ: يحسب الرادار سرعة السيارة المقتربة منه فقط.", "False. They work when the car moves towards or away from them.", "خطأ. يعمل في الاتجاهين."),
        qa("True or False: Some radar guns are shaped a bit like guns.", "صح أم خطأ: بعض مسدسات الرادار تشبه المسدس قليلاً.", "True.", "صح."),
        qa("True or False: Radar detectors are legal everywhere in the world.", "صح أم خطأ: كواشف الرادار قانونية في كل مكان بالعالم.", "False. They are illegal in many places.", "خطأ. هي غير قانونية في أماكن كثيرة."),
        qa("True or False: Radar guns need no maintenance at all.", "صح أم خطأ: لا تحتاج مسدسات الرادار لأي صيانة.", "False. They must be checked and fixed regularly.", "خطأ. يجب فحصها وصيانتها بانتظام."),
        qa("Complete: A radar detector makes a ........ sound when it detects a radar gun.", "أكمل: يصدر كاشف الرادار صوت ........ عندما يكتشف راداراً.", "beeping sound.", "صفير (beeping)."),
      ],
    },
    {
      id: "ps-p6prep-samira",
      kind: "passage",
      unitNumber: 3,
      lessonId: "p6prep-u3-l9",
      titleAr: "قطعة سميرة المحمود — مترجمة المؤتمرات (Conference Interpreter)",
      titleEn: "Meet Samira Al-Mahmoud — Conference Interpreter",
      teacherCredit: "النص الوزاري الكامل + 24 سؤالاً وجواباً حرفياً من الملازم",
      paragraphs: [
        p(
          "Samira Al-Mahmoud is an Iraqi conference interpreter. She was born in Britain, but both of her parents are from Iraq. Samira grew up speaking Arabic at home and English at school. After leaving school, she did a degree in Arabic at the University of London, and then a nine-month postgraduate course in conference interpreting.",
          "سميرة المحمود مترجمة مؤتمرات عراقية. وُلدت في بريطانيا، لكن والديها كلاهما من العراق. نشأت سميرة تتحدث العربية في المنزل والإنجليزية في المدرسة. وبعد تخرجها من المدرسة، حصلت على شهادة جامعية في اللغة العربية من جامعة لندن، ثم أكملت دورة دراسات عليا لمدة تسعة أشهر في الترجمة الفورية للمؤتمرات."
        ),
        p(
          "It is a difficult course to get onto, and only 50 per cent of the students who were accepted passed their final diploma exams. Samira now works as a freelance interpreter, which means she is self-employed and only works when she wants to and for the organisation she chooses. She often works for the UN in New York and Geneva, and the World Bank and UNESCO in Paris.",
          "إنها دورة يصعب القبول فيها، ولم ينجح في امتحانات الدبلوم النهائية سوى 50 بالمئة من الطلاب المقبولين. تعمل سميرة الآن كمترجمة حرة (freelance)، مما يعني أنها تعمل لحسابها الخاص ولا تعمل إلا متى شاءت وللمنظمة التي تختارها. وهي تعمل غالباً لصالح الأمم المتحدة في نيويورك وجنيف، والبنك الدولي واليونسكو في باريس."
        ),
        p(
          "Before any conference, Samira prepares carefully by reading about the topic to become familiar with the technical terms. For example, before an oil conference, she reads oil-related magazines. She says it is very important to listen to the news every day and read newspapers in both Arabic and English so you keep up with current affairs and build a wide vocabulary.",
          "قبل أي مؤتمر، تستعد سميرة بعناية من خلال القراءة عن الموضوع لتألف المصطلحات التقنية. فعلى سبيل المثال، قبل مؤتمر نفطي تقرأ مجلات متعلقة بالنفط. وتقول إنه من المهم جداً متابعة الأخبار يومياً وقراءة الصحف بالعربية والإنجليزية لمواكبة الأحداث الجارية وبناء مخزون لغوي واسع."
        ),
        p(
          "During a conference, interpreters sit in a soundproof booth listening through headphones and translating simultaneously into a microphone. Because it is very tiring, interpreters usually work in pairs, taking turns every half hour. Samira stresses that the most important quality in an interpreter is remaining calm under pressure and conveying the general sense immediately, without wasting time trying to remember a single difficult word.",
          "أثناء المؤتمر، يجلس المترجمون في كابينة عازلة للصوت يستمعون عبر السماعات ويترجمون فورياً عبر الميكروفون. ولأن العمل مرهق جداً، يعمل المترجمون عادةً كأزواج يتبادلون الأدوار كل نصف ساعة. وتؤكد سميرة أن أهم صفة في المترجم هي الهدوء تحت الضغط ونقل المعنى العام فوراً، دون إضاعة الوقت في محاولة تذكر كلمة واحدة صعبة."
        ),
      ],
      bookletQAs: [
        qa("Who is Samira Al-Mahmoud?", "من هي سميرة المحمود؟", "She is an Iraqi conference interpreter.", "هي مترجمة مؤتمرات عراقية."),
        qa("Where was Samira born?", "أين وُلدت سميرة؟", "She was born in Britain (to Iraqi parents).", "وُلدت في بريطانيا لوالدين عراقيين."),
        qa("What languages did Samira speak while growing up?", "ما اللغات التي تحدثت بها في نشأتها؟", "Arabic at home and English at school.", "العربية في المنزل والإنجليزية في المدرسة."),
        qa("What university degree did Samira get?", "ما الشهادة الجامعية التي حصلت عليها سميرة؟", "A degree in Arabic at the University of London.", "شهادة في اللغة العربية من جامعة لندن."),
        qa("How long was her postgraduate interpreting course?", "كم كانت مدة دورة الدراسات العليا في الترجمة؟", "Nine months.", "تسعة أشهر."),
        qa("What percentage of students passed the final diploma exams?", "ما نسبة الطلاب الذين نجحوا في امتحانات الدبلوم؟", "Only 50 per cent.", "50 بالمئة فقط."),
        qa("What does 'freelance' mean?", "ماذا يعني العمل الحر (freelance)؟", "Working independently / self-employed when you want and for whom you choose.", "العمل لحسابك الخاص متى أردت وللجهة التي تختارها."),
        qa("Which international organisations does Samira often work for?", "لأي منظمات دولية تعمل سميرة غالباً؟", "The UN (in New York and Geneva), the World Bank, and UNESCO (in Paris).", "الأمم المتحدة، والبنك الدولي، واليونسكو."),
        qa("How much does a freelance interpreter earn?", "كم يكسب المترجم الحر؟", "Around £450 a day, depending on who you work for and how many interpreters are working.", "حوالي 450 جنيهاً إسترلينياً يومياً حسب الجهة وعدد المترجمين."),
        qa("How does Samira prepare before a conference?", "كيف تستعد سميرة قبل أي مؤتمر؟", "She reads about the subject to get familiar with its technical terms.", "تقرأ عن الموضوع لتتعرف على مصطلحاته الفنية."),
        qa("How did she prepare for an oil conference in Abu Dhabi?", "كيف استعدت لمؤتمر النفط في أبو ظبي؟", "She read about the oil industry to learn the technical terms.", "قرأت عن صناعة النفط لتعلم مصطلحاتها."),
        qa("Why should an interpreter read newspapers and listen to the news daily?", "لماذا يجب على المترجم قراءة الصحف وسماع الأخبار يومياً؟", "To have good general knowledge and know what is going on in the world.", "لامتلاك ثقافة عامة جيدة ومعرفة ما يجري في العالم."),
        qa("Why shouldn't an interpreter waste time thinking of one specific word?", "لماذا يجب ألا يضيع المترجم وقته في التفكير بكلمة محددة؟", "Because they will miss the rest of the speech.", "لأنه سيفوت بقية كلام المتحدث."),
        qa("Why do conference interpreters work in pairs in the booth?", "لماذا يعمل المترجمون الفوريون كأزواج في الكابينة؟", "Because the job is very stressful/tiring, so they take turns.", "لأن العمل مرهق ومجهد جداً، فيتبادلون الأدوار."),
        qa("What is the most important quality in a good interpreter?", "ما أهم صفة في المترجم الجيد؟", "Remaining calm under pressure and being able to think fast.", "الهدوء تحت الضغط والقدرة على التفكير السريع."),
        qa("What does 'convey the sense' mean?", "ماذا تعني عبارة 'نقل المعنى' (convey the sense)؟", "Communicating the overall meaning clearly rather than translating word-for-word.", "إيصال المعنى العام بوضوح بدلاً من الترجمة الحرفية كلمة بكلمة."),
        qa("Which two languages does Samira actively work between?", "بين أي لغتين تعمل سميرة؟", "Arabic and English.", "العربية والإنجليزية."),
        qa("Why does Samira say English is easier to translate into Arabic than some think, or is Arabic always in demand?", "ما وضع الطلب على اللغة العربية في الترجمة؟", "Arabic is one of the official UN languages and is always in demand.", "العربية لغة رسمية في الأمم المتحدة والطلب عليها مستمر."),
        qa("True or False: Samira works for only one company on a fixed contract.", "صح أم خطأ: تعمل سميرة لدى شركة واحدة فقط بعقد ثابت.", "False. She is a freelance interpreter.", "خطأ. هي مترجمة حرة."),
        qa("True or False: A good interpreter follows the news and reads every day.", "صح أم خطأ: يتابع المترجم الجيد الأخبار ويقرأ يومياً.", "True.", "صح."),
        qa("True or False: It is easy to get a place on a conference interpreting course.", "صح أم خطأ: من السهل الحصول على مقعد في دورة الترجمة الفورية.", "False. It is very difficult and only 50% pass.", "خطأ. القبول صعب وينجح 50% فقط."),
        qa("True or False: Translating word-for-word is better than conveying the sense.", "صح أم خطأ: الترجمة الحرفية كلمة بكلمة أفضل من نقل المعنى.", "False. Conveying the sense is essential.", "خطأ. نقل المعنى هو الأساس."),
        qa("Complete: The work of an interpreter is less stressful when there are ........ in the booth.", "أكمل: يصبح عمل المترجم أقل إرهاقاً عندما يكون هناك ........ في الكابينة.", "two interpreters (working in pairs).", "مترجمان (يعملان كزوج)."),
        qa("What did Samira study at the University of London?", "ماذا درست سميرة في جامعة لندن؟", "Arabic.", "اللغة العربية."),
      ],
    },
    {
      id: "ps-p6prep-holidays",
      kind: "passage",
      unitNumber: 5,
      lessonId: "p6prep-u5-l9",
      titleAr: "قطعة أهمية العطلات (Why are holidays so important?)",
      titleEn: "Why are holidays so important?",
      teacherCredit: "النص الوزاري الكامل + 20 سؤالاً وجواباً حرفياً",
      paragraphs: [
        p(
          "Today, it is more important than ever to ensure that we take enough breaks and holidays. Life is so fast and we spend such a large part of our time working hard that we really need to take sufficient time out. If we don't, the pressure of life can affect both our physical and mental health.",
          "اليوم، من المهم أكثر من أي وقت مضى أن نضمن أخذ فترات راحة وعطلات كافية. فالحياة سريعة جداً ونقضي جزءاً كبيراً من وقتنا في العمل الشاق لدرجة أننا نحتاج حقاً لأخذ استراحة كافية. وإلا فإن ضغط الحياة قد يؤثر سلباً في صحتنا الجسدية والنفسية."
        ),
        p(
          "The stress of modern life can cause severe problems. It can cause high blood pressure, which can then cause strokes and heart attacks. It also has an effect on our minds. If we are always on the move, we don't always notice how far we push our bodies. We don't eat regular meals, we don't get enough sleep and our free time is often interrupted by phone calls.",
          "يمكن لتوتر الحياة العصرية أن يسبب مشاكل خطيرة؛ مثل ارتفاع ضغط الدم الذي قد يؤدي إلى سكتات دماغية ونوبات قلبية. كما يؤثر على عقولنا أيضاً. فإذا كنا في حركة دائمة، لا ننتبه لمدى إرهاق أجسادنا؛ لا نأكل وجبات منتظمة، ولا نحصل على نوم كافٍ، وغالباً ما تقاطع المكالمات الهاتفية أوقات فراغنا."
        ),
        p(
          "Workaholics are those people who think that their work is too important to leave in the hands of others. These people cannot bear to be away from the office for more than a few hours. They put off taking holidays or breaks because there is always another deadline or another deal around the corner. Often they discover too late that there is more to life than work.",
          "المدمنون على العمل (Workaholics) هم الأشخاص الذين يعتقدون أن عملهم أهم من أن يُترك في أيدي الآخرين. هؤلاء لا يطيقون البقاء بعيداً عن المكتب لأكثر من ساعات قليلة. ويؤجلون أخذ العطلات أو الاستراحات لأن هناك دائماً موعداً نهائياً آخر أو صفقة أخرى قريبة. وغالباً ما يكتشفون بعد فوات الأوان أن في الحياة ما هو أهم من العمل."
        ),
        p(
          "People like this risk hurting not only their health but their personal relationships too. Everyone needs to spend time with family or friends, and this time needs to be more than the occasional snatched hour here or there. Our families and friends feel that we care about them when we give them significant amounts of our time.",
          "يخاطر أمثال هؤلاء بإيذاء صحتهم وعلاقاتهم الشخصية أيضاً. فالجميع يحتاج لقضاء وقت مع العائلة أو الأصدقاء، وهذا الوقت يجب أن يكون أكثر من مجرد ساعة مسروقة بين الحين والآخر. تشعر عائلاتنا وأصدقاؤنا باهتمامنا عندما نمنحهم أوقاتاً كافية من حياتنا."
        ),
      ],
      bookletQAs: [
        qa("Why is it important to ensure we take enough breaks and holidays?", "لماذا من المهم أن نضمن أخذ استراحات وعطلات كافية؟", "Because the pressure of life can affect both our physical and mental health.", "لأن ضغط الحياة قد يؤثر في صحتنا الجسدية والنفسية."),
        qa("What can the stress of modern life cause physically?", "ما الأضرار الجسدية التي قد يسببها توتر الحياة العصرية؟", "It can cause high blood pressure, which can lead to strokes and heart attacks.", "قد يسبب ارتفاع ضغط الدم الذي يؤدي لسكتات دماغية ونوبات قلبية."),
        qa("How does always being on the move affect our daily habits?", "كيف يؤثر الانشغال الدائم في عاداتنا اليومية؟", "We don't eat regular meals, don't get enough sleep, and our free time is interrupted by phone calls.", "لا نأكل بانتظام ولا ننام كفاية وتُقاطَع أوقات فراغنا بالمكالمات."),
        qa("Who are 'workaholics'?", "من هم مدمنو العمل (workaholics)؟", "People who think their work is too important to leave in the hands of others.", "أشخاص يظنون أن عملهم أهم من أن يُترك بيد غيرهم."),
        qa("Why do workaholics put off taking holidays?", "لماذا يؤجل مدمنو العمل أخذ العطلات؟", "Because there is always another deadline or another deal around the corner.", "لوجود موعد نهائي آخر أو صفقة أخرى وشيكة دائماً."),
        qa("What do workaholics often discover too late?", "ماذا يكتشف مدمنو العمل غالباً بعد فوات الأوان؟", "That there is more to life than work.", "أن في الحياة أموراً كثيرة أهم من العمل."),
        qa("Besides health, what else do workaholics risk hurting?", "إلى جانب الصحة، ماذا يخاطر مدمنو العمل بإيذائه؟", "Their personal relationships with family and friends.", "علاقاتهم الشخصية مع العائلة والأصدقاء."),
        qa("How do our families and friends feel that we care about them?", "كيف يشعر الأهل والأصدقاء بأننا نهتم لأمرهم؟", "When we give them significant amounts of our time.", "عندما نمنحهم قدراً مهماً وكافياً من وقتنا."),
        qa("What does a change of routine help us do?", "فيمَ يساعدنا تغيير الروتين؟", "It helps us look at our own lives in a different way.", "يساعدنا على النظر إلى حياتنا بطريقة مختلفة."),
        qa("How should holidays be spent regarding phones and laptops?", "كيف ينبغي قضاء العطلة فيما يخص الهواتف والحواسيب؟", "We need to switch off mobile phones and leave work behind.", "يجب إغلاق الهواتف وترك العمل خلفنا."),
        qa("What does the human body need besides work?", "ماذا يحتاج جسم الإنسان إلى جانب العمل؟", "Rest, sleep, regular meals, and relaxation.", "الراحة والنوم والوجبات المنتظمة والاسترخاء."),
        qa("Give a synonym for 'make certain' from the passage.", "أعطِ مرادفاً لعبارة 'يتأكد' من القطعة.", "Ensure.", "Ensure (يضمن/يتأكد)."),
        qa("Give a synonym for 'postpone' from the passage.", "أعطِ مرادفاً لكلمة 'يؤجل' من القطعة.", "Put off.", "Put off (يؤجل)."),
        qa("Give a synonym for 'harm / damage' from the passage.", "أعطِ مرادفاً لكلمة 'يؤذي' من القطعة.", "Hurt / affect.", "Hurt."),
        qa("True or False: High blood pressure can cause strokes and heart attacks.", "صح أم خطأ: ارتفاع ضغط الدم قد يسبب سكتات دماغية ونوبات قلبية.", "True.", "صح."),
        qa("True or False: Workaholics love taking long holidays away from the office.", "صح أم خطأ: يحب مدمنو العمل أخذ عطلات طويلة بعيداً عن المكتب.", "False. They cannot bear to be away for more than a few hours.", "خطأ. لا يطيقون الابتعاد لأكثر من ساعات قليلة."),
        qa("True or False: The pressure of life affects physical health only, not mental health.", "صح أم خطأ: ضغط الحياة يؤثر بالصحة الجسدية فقط لا النفسية.", "False. It affects both physical and mental health.", "خطأ. يؤثر في كليهما."),
        qa("True or False: Spending just a snatched hour occasionally with family is enough.", "صح أم خطأ: قضاء ساعة خاطفة أحياناً مع العائلة يكفي.", "False. Families need significant amounts of our time.", "خطأ. يحتاجون وقتاً كافياً ومهماً."),
        qa("True or False: Holidays are important for everyone, not just businessmen.", "صح أم خطأ: العطلات مهمة للجميع وليس لرجال الأعمال فقط.", "True.", "صح."),
        qa("Complete: The human body cannot continue ........ without a break.", "أكمل: لا يستطيع جسم الإنسان الاستمرار ........ دون استراحة.", "indefinitely.", "إلى ما لا نهاية."),
      ],
    },
    {
      id: "ps-p6prep-banker",
      kind: "passage",
      unitNumber: 6,
      lessonId: "p6prep-u6-l8",
      titleAr: "قطعة لقاء مصرفي وجني الأموال (Meet a Banker & Making Money)",
      titleEn: "Meet a Banker & Making Money",
      teacherCredit: "النصان الوزاريان الكاملان + 22 سؤالاً وجواباً حرفياً",
      paragraphs: [
        p(
          "I have been a banker for twenty years and I love my job. What makes it particularly interesting is the variety. I have to do many different things and use a number of different skills. No two days are ever the same. Most importantly, we have to convince people to use the bank, and one way to do this is to offer new services.",
          "أعمل مصرفياً منذ عشرين عاماً وأحب وظيفتي. وما يجعلها ممتعة بشكل خاص هو التنوع؛ إذ يجب عليّ القيام بأمور كثيرة مختلفة واستخدام مهارات متنوعة، فلا يتشابه يومان أبداً. والأهم أن علينا إقناع الناس بالتعامل مع المصرف، وإحدى طرق ذلك تقديم خدمات جديدة."
        ),
        p(
          "Another main part of my job is to decide whether or not to give people or businesses a loan. This is one way the bank uses the money people put into the bank. The money doesn't simply sit there; it is used to make more money. Banks lend money to people who want to buy a house or a car, or start a business, and charge interest.",
          "الجزء الرئيسي الآخر من عملي هو تقرير ما إذا كنا سنمنح الأفراد أو الشركات قرضاً أم لا. وهذه إحدى الطرق التي يستثمر بها المصرف الأموال التي يودعها الناس؛ فالمال لا يبقى ساكناً هناك فحسب، بل يُستخدم لجلب مزيد من المال. وتقرض المصارف المال لمن يريد شراء منزل أو سيارة أو بدء مشروع وتتقاضى فائدة."
        ),
        p(
          "To be a good banker, you have to be good at Maths and able to read and understand graphs and charts quickly. Another important skill is being able to work with other experts who can give you important information, such as assessing the value and structure of a property before giving a mortgage.",
          "لتكون مصرفياً جيداً، يجب أن تكون بارعاً في الرياضيات وقادراً على قراءة الرسوم والمخططات البيانية وفهمها بسرعة. وهناك مهارة مهمة أخرى وهي القدرة على العمل مع خبراء آخرين يزودونك بمعلومات مهمة، مثل تقييم قيمة العقار وهيكله قبل منح قرض عقاري."
        ),
        p(
          "Regarding saving and investing (Making Money): People save money for their retirement, or to buy big things, or for their children. Putting money in a savings account brings interest, while investing in stocks and shares or property can bring bigger profits—though stocks and shares are risky because you can lose money as well as make it.",
          "أما بخصوص الادخار والاستثمار (جني الأموال): يدخر الناس للتقاعد أو لشراء أشياء كبيرة أو لأبنائهم. فإيداع المال في حساب التوفير يدر فائدة، بينما الاستثمار في الأسهم والحصص أو العقار قد يجلب أرباحاً أكبر، مع أن الأسهم محفوفة بالمخاطر لأنه يمكنك الخسارة فيها كما يمكنك الربح."
        ),
      ],
      bookletQAs: [
        qa("How long has the speaker been a banker?", "منذ متى يعمل المتحدث مصرفياً؟", "For twenty years.", "منذ عشرين عاماً."),
        qa("What makes a banker's job particularly interesting?", "ما الذي يجعل وظيفة المصرفي ممتعة بشكل خاص؟", "The variety; no two days are ever the same.", "التنوع؛ فلا يتشابه يومان أبداً."),
        qa("How can a bank convince people to use its services?", "كيف يقنع المصرف الناس بالتعامل معه؟", "By offering new services, such as special accounts for students.", "بتقديم خدمات جديدة مثل حسابات خاصة للطلبة."),
        qa("Does money deposited in a bank simply sit there?", "هل يبقى المال المودع في المصرف ساكناً دون حركة؟", "No, it is used to make more money by lending it to borrowers.", "لا، يُستخدم لتوليد مزيد من المال عبر إقراضه للمقترضين."),
        qa("What is one of the banker's main responsibilities regarding loans?", "ما إحدى المسؤوليات الرئيسية للمصرفي بخصوص القروض؟", "To decide whether or not to give people or businesses a loan.", "تقرير ما إذا كان سيُمنح الأفراد أو الشركات قرضاً أم لا."),
        qa("What do people usually borrow money from a bank for?", "فيمَ يقترض الناس المال من المصرف عادةً؟", "To buy a house or a car, or to start/expand a business.", "لشراء بيت أو سيارة، أو لبدء أو توسيع مشروع."),
        qa("What skills does a good banker need?", "ما المهارات التي يحتاجها المصرفي الجيد؟", "Being good at Maths, reading graphs and charts quickly, and working with other experts.", "البراعة في الرياضيات، سرعة قراءة الرسوم البيانية، والعمل مع الخبراء."),
        qa("Why must a banker be a good communicator?", "لماذا يجب أن يكون المصرفي بارعاً في التواصل؟", "Because clients need clear information about many different financial matters.", "لأن الزبائن يحتاجون معلومات واضحة حول أمور مالية مختلفة."),
        qa("How can an expert help a banker before giving a loan to buy a house?", "كيف يساعد الخبير المصرفي قبل منح قرض لشراء منزل؟", "By telling the banker about the value and structure of the house and its neighbourhood.", "بإخباره عن قيمة العقار وهيكله والمنطقة المحيطة به."),
        qa("What can be the hardest part of a banker's job?", "ما أصعب جزء في عمل المصرفي؟", "Having to say 'no' when he cannot approve a loan.", "الاضطرار لقول 'لا' عندما يتعذر الموافقة على قرض."),
        qa("Why should people save money while they are working?", "لماذا ينبغي للناس ادخار المال أثناء عملهم؟", "To pay for their retirement so they can continue to enjoy a good standard of living.", "لتغطية نفقات التقاعد كي ينعموا بمستوى معيشي جيد."),
        qa("What are the two main ways people invest money mentioned in the text?", "ما الطريقتان الرئيسيتان لاستثمار المال المذكورتان في النص؟", "Investing in stocks and shares, or investing in property.", "الاستثمار في الأسهم والحصص، أو الاستثمار في العقار."),
        qa("Why is investing in stocks and shares considered risky?", "لماذا يُعد الاستثمار في الأسهم والحصص محفوفاً بالمخاطر؟", "Because there are no guarantees; you can lose a lot of money as well as make it.", "لأنه بلا ضمانات؛ فقد تخسر الكثير من المال كما قد تربح."),
        qa("Who do financially minded people follow?", "من يتابع المهتمون بالشؤون المالية؟", "They follow the markets and invest in stocks and shares.", "يتابعون الأسواق ويستثمرون في الأسهم والحصص."),
        qa("How can people make money from property?", "كيف يربح الناس المال من العقارات؟", "By renting a property out or selling it later when property prices increase.", "بتأجيره أو بيعه لاحقاً عندما ترتفع أسعار العقارات."),
        qa("True or False: All bankers' days are boring and identical.", "صح أم خطأ: جميع أيام عمل المصرفي مملة ومتطابقة.", "False. No two days are ever the same.", "خطأ. لا يتشابه يومان أبداً."),
        qa("True or False: Savings accounts benefit people who do not need to access their money immediately.", "صح أم خطأ: تفيد حسابات التوفير من لا يحتاج لسحب ماله فوراً.", "True.", "صح."),
        qa("True or False: When you invest in stocks and shares, profits are 100% guaranteed.", "صح أم خطأ: الأرباح في الأسهم مضمونة 100%.", "False. It is risky and you can lose money.", "خطأ. فيها مخاطرة وقد تخسر."),
        qa("True or False: A banker must be able to read graphs and charts quickly.", "صح أم خطأ: يجب أن يقرأ المصرفي المخططات البيانية بسرعة.", "True.", "صح."),
        qa("True or False: Banks refuse to lend money to small businesses.", "صح أم خطأ: ترفض المصارف إقراض المشاريع الصغيرة.", "False. They lend money to people starting or expanding businesses.", "خطأ. تقرض الأفراد والشركات."),
        qa("Complete: Banks make money by charging ........ on loans.", "أكمل: تجني المصارف المال عبر تقاضي ........ على القروض.", "interest.", "فائدة (interest)."),
        qa("Why does the banker enjoy meeting different people?", "لماذا يستمتع المصرفي بلقاء أناس مختلفين؟", "Because he helps them with business plans and gives useful advice.", "لأنه يساعدهم في خطط أعمالهم ويقدم نصائح مفيدة."),
      ],
    },
    {
      id: "ps-p6prep-library",
      kind: "passage",
      unitNumber: 7,
      lessonId: "p6prep-u7-l8",
      titleAr: "قطعة استخدام المكتبة (Using the Library)",
      titleEn: "Using the Library",
      teacherCredit: "النص الوزاري الكامل + 22 سؤالاً وجواباً حرفياً",
      paragraphs: [
        p(
          "When I left school, I started working for a bank. I gave people information about their accounts and cashed cheques. I enjoyed it for a while, but then I decided it wasn't what I wanted to do for the rest of my life. I had this idea that I would quite like a job which involved travelling.",
          "عندما أنهيت المدرسة، بدأت العمل في مصرف. كنت أزود الناس بمعلومات عن حساباتهم وأصرف الشيكات. استمتعت بذلك لفترة، لكنني قررت بعدها أن هذا ليس ما أريد فعله بقية حياتي، وراودتني فكرة أنني أحب عملاً يتضمن السفر."
        ),
        p(
          "However, I didn't know what sorts of jobs there were or what I needed to study. So I started coming to the Central Library of Baghdad regularly to look for information that might help me. I was astounded by the help that is available to people like me.",
          "غير أنني لم أكن أعرف أنواع الوظائف المتاحة ولا ما أحتاج إلى دراسته. لذلك بدأت أرتاد المكتبة المركزية في بغداد بانتظام للبحث عن معلومات قد تساعدني. وقد أذهلتني المساعدة المتوفرة لأشخاص مثلي."
        ),
        p(
          "The library has a range of information for people who are looking for the right career. Firstly, there's a whole section of books about different careers. They describe the various jobs and also tell you what skills or qualifications you need to do them. I've been taking a different book out each week, which is really interesting.",
          "تحتوي المكتبة على مجموعة واسعة من المعلومات للباحثين عن المسار المهني المناسب. أولاً، هناك قسم كامل من الكتب عن المهن المختلفة؛ تصف الوظائف المتنوعة وتخبرك بالمهارات أو المؤهلات المطلوبة لها. وقد كنت أستعير كتاباً مختلفاً كل أسبوع، وكان ذلك ممتعاً حقاً."
        ),
        p(
          "In addition, if you need to learn English or improve your computer skills, the library has books on these subjects and offers evening classes and practice tests. It also has daily newspapers and magazines, which I look through to find job offers because it is good to know what jobs are available.",
          "إضافةً إلى ذلك، إذا احتجت لتعلم الإنجليزية أو تطوير مهارات الحاسوب، ففي المكتبة كتب حول هذه المواضيع وتوفر دروساً مسائية واختبارات تدريبية. كما تضم صحفاً ومجلات يومية أتصفحها للبحث عن عروض العمل لأن من الجيد معرفة الوظائف الشاغرة."
        ),
      ],
      bookletQAs: [
        qa("Where did the writer start working when he left school?", "أين بدأ الكاتب العمل بعد تخرجه من المدرسة؟", "In a bank.", "في مصرف."),
        qa("What were his duties at the bank?", "ما كانت واجباته في المصرف؟", "Giving people information about their accounts and cashing cheques.", "تزويد الناس بمعلومات عن حساباتهم وصرف الشيكات."),
        qa("Why did he decide to leave his job at the bank?", "لماذا قرر ترك عمله في المصرف؟", "Because he decided it wasn't what he wanted to do for the rest of his life; he wanted a job involving travelling.", "لأنه قرر أنه ليس ما يريده لبقية حياته؛ وأراد عملاً فيه سفر."),
        qa("Why did he start visiting the Central Library of Baghdad?", "لماذا بدأ بزيارة المكتبة المركزية في بغداد؟", "To look for information about available jobs and what he needed to study.", "للبحث عن معلومات حول الوظائف المتاحة وما يحتاج لدراسته."),
        qa("How did he feel about the help available at the library?", "كيف شعر تجاه المساعدة المتاحة في المكتبة؟", "He was astounded by the help available.", "أذهلته المساعدة المتوفرة."),
        qa("What do the books in the careers section describe?", "ماذا تصف الكتب في قسم المهن؟", "They describe different jobs and tell you what skills or qualifications you need.", "تصف المهن المختلفة وتوضح المهارات والمؤهلات المطلوبة."),
        qa("How often has the writer been borrowing career books?", "كم مرة كان الكاتب يستعير كتب المهن؟", "A different book each week.", "كتاباً مختلفاً كل أسبوع."),
        qa("Why does the writer look through daily newspapers and magazines at the library?", "لماذا يتصفح الكاتب الصحف والمجلات اليومية في المكتبة؟", "To find job offers and see what jobs are available.", "للعثور على عروض العمل ومعرفة الوظائف المتاحة."),
        qa("What can the library provide if you want to learn a new language or computer skills?", "ماذا توفر المكتبة لمن يريد تعلم لغة أو مهارات حاسوب؟", "Books, DVDs, evening classes, and computer programs.", "كتباً وأقراصاً ودروساً مسائية وبرامج حاسوب."),
        qa("What kind of practice does the library offer for language tests like TOEFL or IELTS?", "ما نوع التدريب الذي توفره المكتبة لاختبارات اللغة؟", "It has practice tests and study guides.", "لديها اختبارات تدريبية وأدلة دراسة."),
        qa("What does the writer advise people who are looking for a job?", "بماذا ينصح الكاتب الباحثين عن عمل؟", "To use the library's career section, newspapers, and skills courses.", "باستخدام قسم المهن والصحف ودورات المهارات في المكتبة."),
        qa("Can the library help if you are already thinking about changing your career?", "هل تساعد المكتبة من يفكر بتغيير مهنته؟", "Yes, it helps people choose or change careers.", "نعم، تساعد الناس في اختيار مهنة أو تغييرها."),
        qa("Why does the writer say the library has info about applying for college?", "لماذا تضم المكتبة معلومات عن التقديم للجامعات؟", "To help people know what qualifications they need to study.", "لمساعدة الناس على معرفة المؤهلات الدراسية المطلوبة."),
        qa("Give a synonym for 'surprised / amazed' from the passage.", "أعطِ مرادفاً لكلمة 'مندهش' من القطعة.", "Astounded.", "Astounded."),
        qa("Give a synonym for 'opportunities / vacancies' from the text.", "أعطِ مرادفاً لعبارة 'فرص عمل' من النص.", "Job offers / jobs available.", "Job offers."),
        qa("True or False: The writer hated his bank job from the very first day.", "صح أم خطأ: كره الكاتب عمله المصرفي من اليوم الأول.", "False. He enjoyed it for a while.", "خطأ. استمتع به لفترة."),
        qa("True or False: The library only has storybooks and no career advice.", "صح أم خطأ: تحتوي المكتبة على قصص فقط دون نصائح مهنية.", "False. It has a whole section of books about different careers.", "خطأ. فيها قسم كامل عن المهن."),
        qa("True or False: The writer wants a job that involves travelling.", "صح أم خطأ: يريد الكاتب وظيفة تتضمن السفر.", "True.", "صح."),
        qa("True or False: You cannot find daily newspapers in the Central Library.", "صح أم خطأ: لا يمكن إيجاد صحف يومية في المكتبة المركزية.", "False. It has daily newspapers and magazines.", "خطأ. توجد صحف ومجلات يومية."),
        qa("True or False: Knowing your required qualifications helps you choose the right study path.", "صح أم خطأ: معرفة المؤهلات المطلوبة تساعدك على اختيار المسار الدراسي المناسب.", "True.", "صح."),
        qa("Complete: At the bank, the writer gave people information about accounts and ........ .", "أكمل: في المصرف كان الكاتب يزود الناس بمعلومات الحسابات و ........ .", "cashed cheques.", "يصرف الشيكات."),
        qa("Complete: The writer was ........ by the help available in the library.", "أكمل: لقد ........ الكاتب بالمساعدة المتاحة في المكتبة.", "astounded.", "ذُهل (astounded)."),
      ],
    },
    {
      id: "ps-p6prep-pride-1",
      kind: "story",
      unitNumber: 8,
      lessonId: "p6prep-u8-l2",
      titleAr: "الأدب الجديد (1): كبرياء وهوى — الأقسام 1–3 (Pride and Prejudice)",
      titleEn: "Literature Focus: Pride and Prejudice (Sections 1–3)",
      teacherCredit: "ملخص الرواية بالإنجليزية + الترجمة + 24 سؤالاً وزارياً من ملازم المنهج الجديد 2026–2027",
      paragraphs: [
        p(
          "Jane Austen (1775–1817) is one of the greatest English novelists. Her most famous novel, Pride and Prejudice (1813), is set in rural England and follows the Bennet family, who have five unmarried daughters: Jane, Elizabeth, Mary, Kitty, and Lydia. Because the family estate is entailed to a distant male cousin, Mr. Collins, Mrs. Bennet is anxious to see her daughters marry wealthy gentlemen.",
          "تُعد جين أوستن (1775–1817) من أعظم الروائيات الإنجليزيات. وتدور أحداث روايتها الأشهر «كبرياء وهوى» (1813) في الريف الإنجليزي حول عائلة بينيت التي تملك خمس بنات غير متزوجات: جين، إليزابيث، ماري، كيتي، وليديا. ولأن أملاك العائلة محصورة بالوراثة لقريب ذكر بعيد (السيد كولينز)، تسعى السيدة بينيت بقلق لتزويج بناتها من رجال أثرياء."
        ),
        p(
          "Excitement arrives when Mr. Charles Bingley, a rich and cheerful young gentleman, rents Netherfield Park nearby. At a local ball, Bingley immediately admires the eldest sister, Jane Bennet, who is gentle and kind. However, Bingley's close friend, the proud and wealthy Mr. Fitzwilliam Darcy, refuses to dance with Elizabeth Bennet and remarks coldly that she is 'tolerable, but not handsome enough to tempt me.' Elizabeth overhears him and develops a strong prejudice against his pride.",
          "يحل الحماس حين يستأجر السيد تشارلز بينغلي، وهو شاب ثري ومرح، قصر نيذرفيلد القريب. في حفل راقص محلي، يُعجب بينغلي فوراً بالأخت الكبرى جين بينيت اللطيفة. غير أن صديق بينغلي المقرب، السيد فيتزويليام دارسي المغرور والثري، يرفض الرقص مع إليزابيث بينيت ويقول ببرود إنها «مقبولة، لكنها ليست جميلة بما يكفي لإغرائي». فتسمعه إليزابيث وتتكوّن لديها نظرة مسبقة (تحامل) قوية ضد كبريائه."
        ),
        p(
          "Soon after, Jane falls ill while visiting Netherfield and stays there, allowing Elizabeth to visit and observe Darcy's sharp intelligence, though she still dislikes his arrogance. Meanwhile, Mr. Collins visits Longbourn and proposes marriage to Elizabeth so she can keep the estate in the family, but Elizabeth bravely refuses him because she wants to marry only for genuine love.",
          "بعد ذلك بقليل، تمرض جين أثناء زيارتها لنيذرفيلد وتبقى هناك، مما يتيح لإليزابيث زيارتها وملاحظة ذكاء دارسي الحاد، رغم استمرار كرهها لغروره. في الأثناء، يزور السيد كولينز منزل لونغبورن ويتقدم لخطبة إليزابيث كي تبقى الأملاك للعائلة، لكنها ترفضه بشجاعة لأنها تريد الزواج عن حب حقيقي فقط."
        ),
        p(
          "At the same time, Elizabeth meets George Wickham, a charming militia officer who tells her false stories claiming that Darcy cheated him out of his inheritance. Believing Wickham's lies, Elizabeth's prejudice against Darcy deepens even further before Bingley suddenly leaves Netherfield for London, breaking Jane's heart.",
          "في الوقت نفسه، تلتقي إليزابيث بجورج ويكهام، وهو ضابط وسيم يروي لها قصصاً كاذبة زاعماً أن دارسي حرمه من ميراثه. وبتصديقها لأكاذيب ويكهام، يزداد تحامل إليزابيث ضد دارسي، قبل أن يغادر بينغلي نيذرفيلد فجأة إلى لندن، مما يكسر قلب جين."
        ),
      ],
      bookletQAs: [
        qa("Who wrote Pride and Prejudice, and when was it published?", "من كتب رواية كبرياء وهوى، ومتى نُشرت؟", "Jane Austen; it was published in 1813.", "جين أوستن؛ ونُشرت عام 1813."),
        qa("Where is the novel Pride and Prejudice set?", "أين تدور أحداث رواية كبرياء وهوى؟", "In rural England (Hertfordshire / Longbourn).", "في الريف الإنجليزي."),
        qa("How many daughters do Mr. and Mrs. Bennet have?", "كم عدد بنات السيد والسيدة بينيت؟", "Five daughters: Jane, Elizabeth, Mary, Kitty, and Lydia.", "خمس بنات: جين، إليزابيث، ماري، كيتي، وليديا."),
        qa("Why is Mrs. Bennet so anxious for her daughters to marry wealthy men?", "لماذا تسعى السيدة بينيت بشدة لتزويج بناتها من أثرياء؟", "Because the family estate (Longbourn) is entailed to a male cousin, Mr. Collins.", "لأن أملاك العائلة محصورة وراثتها بقريب ذكر هو السيد كولينز."),
        qa("Who is the protagonist (heroine) of Pride and Prejudice?", "من هي بطلة الرواية الرئيسية؟", "Elizabeth Bennet, the second eldest daughter.", "إليزابيث بينيت، الابنة الثانية."),
        qa("How is Elizabeth Bennet's character described?", "كيف تُوصف شخصية إليزابيث بينيت؟", "Intelligent, witty, independent, and sharp-observing, though quick to judge.", "ذكية ولطيفة ومستقلة وحادة الملاحظة، لكنها سريعة الحكم."),
        qa("Who rents Netherfield Park and brings excitement to the neighbourhood?", "من استأجر قصر نيذرفيلد وأثار حماس الجوار؟", "Mr. Charles Bingley.", "السيد تشارلز بينغلي."),
        qa("Which Bennet sister does Mr. Bingley fall in love with?", "بأي أخت من عائلة بينيت وقع السيد بينغلي في الحب؟", "Jane Bennet, the eldest sister.", "جين بينيت، الأخت الكبرى."),
        qa("Who is Mr. Fitzwilliam Darcy?", "من هو السيد فيتزويليام دارسي؟", "Mr. Bingley's wealthy, proud, and reserved best friend from Pemberley.", "أقرب أصدقاء بينغلي، رجل ثري وفخور ومتحفظ من پمبرلي."),
        qa("What insulting remark did Mr. Darcy make about Elizabeth at the first ball?", "ما التعليق المهين الذي قاله دارسي عن إليزابيث في الحفل الأول؟", "He said she was 'tolerable, but not handsome enough to tempt me.'", "قال إنها مقبولة لكنها ليست جميلة بما يكفي لإغرائه."),
        qa("How did Elizabeth react after overhearing Darcy's insult?", "كيف كانت ردة فعل إليزابيث بعد سماعها إهانة دارسي؟", "She felt offended and developed a strong prejudice against him.", "شعرت بالإهانة وتكوّن لديها تحامل قوي ضده."),
        qa("What are the two main themes reflected in the title 'Pride and Prejudice'?", "ما الموضوعان الرئيسيان اللذان يعكسهما عنوان الرواية؟", "Darcy's class pride and Elizabeth's quick prejudice.", "كبرياء دارسي الطبقي وتحامل إليزابيث السريع."),
        qa("Why did Jane have to stay at Netherfield Park for several days?", "لماذا اضطرت جين للبقاء في نيذرفيلد عدة أيام؟", "Because she rode in the rain and caught a bad cold.", "لأنها ركبت تحت المطر وأصيبت بنزلة برد شديدة."),
        qa("Who is Mr. Collins?", "من هو السيد كولينز؟", "A foolish, pompous clergyman and the male cousin who will inherit Longbourn.", "رجل دين مغرور وقريب العائلة الذي سيرث لونغبورن."),
        qa("Why did Elizabeth refuse Mr. Collins's marriage proposal?", "لماذا رفضت إليزابيث عرض زواج السيد كولينز؟", "Because she did not love him and refused to marry purely for money or security.", "لأنها لا تحبه ورفضت الزواج للمال أو المصلحة فقط."),
        qa("Who did Mr. Collins marry after Elizabeth rejected him?", "من تزوج السيد كولينز بعد أن رفضته إليزابيث؟", "Charlotte Lucas, Elizabeth's practical friend.", "شارلوت لوكاس، صديقة إليزابيث العملية."),
        qa("Who is George Wickham?", "من هو جورج ويكهام؟", "A charming but deceitful militia officer.", "ضابط وسيم لكنه مخادع."),
        qa("What lie did Wickham tell Elizabeth about Mr. Darcy?", "ما الكذبة التي أخبرها ويكهام لإليزابيث عن دارسي؟", "He falsely claimed Darcy had cheated him out of a promised inheritance.", "ادعى كذباً أن دارسي حرمه من ميراثه الموعود."),
        qa("How did Mr. Bennet differ from Mrs. Bennet in character?", "كيف اختلف السيد بينيت عن زوجته في الشخصية؟", "Mr. Bennet was calm, witty, and detached, while Mrs. Bennet was loud and obsessed with marriage.", "السيد بينيت هادئ وذو روح دعابة، بينما زوجته صاخبة ومهووسة بالزواج."),
        qa("Why did Jane become heartbroken at the end of Section 3?", "لماذا انكسر قلب جين في نهاية القسم الثالث؟", "Because Mr. Bingley suddenly returned to London without saying goodbye.", "لأن السيد بينغلي عاد إلى لندن فجأة دون وداع."),
        qa("True or False: Elizabeth accepted Mr. Collins's proposal to save her family's house.", "صح أم خطأ: قبلت إليزابيث عرض كولينز لإنقاذ بيت عائلتها.", "False. She refused him because she valued love and self-respect.", "خطأ. رفضته لأنها تقدر الحب واحترام الذات."),
        qa("True or False: Jane Bennet always tries to see the good in people.", "صح أم خطأ: تحاول جين بينيت دائماً رؤية الخير في الناس.", "True.", "صح."),
        qa("True or False: Wickham told Elizabeth the honest truth about Darcy.", "صح أم خطأ: أخبر ويكهام إليزابيث الحقيقة الصادقة عن دارسي.", "False. He lied to turn her against Darcy.", "خطأ. كذب ليشوه سمعة دارسي."),
        qa("What social issue does Jane Austen criticize in Sections 1–3?", "ما القضية الاجتماعية التي تنتقدها جين أوستن في الأقسام 1–3؟", "Unfair inheritance laws for women and marrying only for wealth and status.", "قوانين الميراث المجحفة بحق النساء والزواج للمال والمكانة فقط."),
      ],
    },
    {
      id: "ps-p6prep-pride-2",
      kind: "story",
      unitNumber: 8,
      lessonId: "p6prep-u8-l4",
      titleAr: "الأدب الجديد (2): كبرياء وهوى — الأقسام 4–6 (Pride and Prejudice)",
      titleEn: "Literature Focus: Pride and Prejudice (Sections 4–6)",
      teacherCredit: "ملخص الرواية بالإنجليزية + الترجمة + 24 سؤالاً وزارياً (الأقسام 4–6)",
      paragraphs: [
        p(
          "In Kent, while visiting her friend Charlotte, Elizabeth encounters Mr. Darcy again. To her complete shock, Darcy confesses that he loves her deeply, yet he insults her family's lower social class and poor behaviour. Angry at his pride and believing he ruined Jane's happiness with Bingley, Elizabeth sharply rejects his proposal.",
          "في مقاطعة كنت، أثناء زيارة صديقتها شارلوت، تلتقي إليزابيث بالسيد دارسي مجدداً. ولدهشتها الشديدة، يعترف دارسي بحبه العميق لها، لكنه يهين الطبقة الاجتماعية الأدنى لعائلتها وسلوكهم. وتغضب إليزابيث من غروره وتعتقد أنه دمر سعادة جين مع بينغلي، فترفض طلبه بحدة."
        ),
        p(
          "The next morning, Darcy hands Elizabeth an honest letter explaining everything: he separated Bingley from Jane because he genuinely believed Jane did not love Bingley, and he reveals Wickham's true wicked nature—Wickham had tried to elope with Darcy's 15-year-old sister Georgiana for her fortune. Reading the letter, Elizabeth realizes she had been blind and prejudiced, and begins to see Darcy's true integrity.",
          "في الصباح التالي، يسلم دارسي لإليزابيث رسالة صادقة يشرح فيها كل شيء: فقد أبعد بينغلي عن جين لأنه اعتقد بصدق أن جين لا تحب بينغلي، ويكشف حقيقة ويكهام السيئة؛ إذ حاول ويكهام الهرب مع شقيقة دارسي البالغة 15 عاماً (جورجيانا) طمعاً في ثروتها. وعند قراءة الرسالة، تدرك إليزابيث أنها كانت عمياء ومتحاملة، وتبدأ برؤية نزاهة دارسي الحقيقية."
        ),
        p(
          "Later, while travelling with her aunt and uncle Gardiner, Elizabeth visits Darcy's grand estate, Pemberley, expecting him to be away. She hears his housekeeper praise Darcy as the kindest, most generous master, and when Darcy unexpectedly returns, he behaves with genuine warmth and politeness. Suddenly, bad news arrives: Elizabeth's youngest sister Lydia has run away with Wickham, threatening the entire family with social ruin.",
          "لاحقاً، وأثناء سفرها مع خالها وزوجته آل غاردينر، تزور إليزابيث قصر دارسي الفخم «پمبرلي»، ظناً منها أنه مسافر. وتسمع مدبرة منزله تثني على دارسي كألطف وأكرم سيد، وعندما يعود دارسي بشكل غير متوقع، يتعامل بدفء وتهذيب صادقين. وفجأة تصل أخبار سيئة: لقد هربت شقيقة إليزابيث الصغرى ليديا مع ويكهام، مما يهدد العائلة كلها بالفضيحة الاجتماعية."
        ),
        p(
          "Secretly, out of love and respect for Elizabeth, Darcy tracks Lydia and Wickham down in London, pays off Wickham's huge debts, and arranges their marriage to save the Bennet family's honour. Soon after, Bingley returns to Netherfield and proposes to Jane. Despite Lady Catherine de Bourgh's arrogant attempt to stop them, Darcy proposes to Elizabeth a second time with true humility, and Elizabeth happily accepts. Both Pride and Prejudice are finally overcome.",
          "سراً، وبدافع حبه واحترامه لإليزابيث، يتعقب دارسي ليديا وويكهام في لندن، ويسدد ديون ويكهام الضخمة، ويرتب زواجهما لإنقاذ شرف عائلة بينيت. وبعد فترة وجيزة، يعود بينغلي إلى نيذرفيلد ويتقدم لخطبة جين. ورغم محاولة الليدي كاثرين دي بورغ المتعجرفة منعهما، يتقدم دارسي لإليزابيث مرة ثانية بتواضع حقيقي، وتقبل إليزابيث بسعادة. وهكذا يُهزم كل من الكبرياء والتحامل في النهاية."
        ),
      ],
      bookletQAs: [
        qa("Where did Mr. Darcy make his first marriage proposal to Elizabeth?", "أين تقدم دارسي لخطبة إليزابيث للمرة الأولى؟", "At Hunsford Parsonage in Kent.", "في منزل القسيس بهانسفورد في كنت."),
        qa("Why did Elizabeth reject Darcy's first proposal?", "لماذا رفضت إليزابيث عرض دارسي الأول؟", "Because of his arrogant insults to her family, his role in separating Jane and Bingley, and Wickham's lies.", "بسبب إهانته المتعجرفة لعائلتها، وتفريقه بين جين وبينغلي، وأكاذيب ويكهام."),
        qa("How did Mr. Darcy respond to Elizabeth's rejection the next day?", "كيف رد دارسي على رفض إليزابيث في اليوم التالي؟", "He wrote and delivered an honest explanatory letter.", "كتب وسلمها رسالة توضيحية صادقة."),
        qa("What two major truths did Darcy's letter reveal?", "ما الحقيقتان الرئيسيتان اللتان كشفتهما رسالة دارسي؟", "Why he separated Bingley from Jane, and the truth about Wickham's wicked character.", "سبب إبعاده بينغلي عن جين، وحقيقة شخصية ويكهام السيئة."),
        qa("What had Wickham tried to do to Darcy's younger sister Georgiana?", "ماذا حاول ويكهام أن يفعل بأخت دارسي الصغرى جورجيانا؟", "He tried to persuade the 15-year-old girl to elope with him for her £30,000 fortune.", "حاول إقناعها بالهرب والزواج منه طمعاً في ثروتها."),
        qa("How did Elizabeth feel after reading Darcy's letter?", "كيف شعرت إليزابيث بعد قراءة رسالة دارسي؟", "Ashamed of her own blindness and prejudice; she realized 'Till this moment, I never knew myself.'", "شعرت بالخجل من تحاملها وقالت: حتى هذه اللحظة لم أعرف نفسي."),
        qa("What is Pemberley, and who did Elizabeth visit it with?", "ما هو پمبرلي، ومع من زارته إليزابيث؟", "Mr. Darcy's magnificent estate in Derbyshire; she visited it with her Aunt and Uncle Gardiner.", "قصر دارسي الفخم في ديربيشاير؛ زارته مع خالها وزوجته آل غاردينر."),
        qa("What did the Pemberley housekeeper say about Darcy?", "ماذا قالت مدبرة قصر پمبرلي عن دارسي؟", "She praised him as the best landlord and best master, always kind and generous.", "وصفته بأنه أفضل مالك وأطيب سيد، كريم ولطيف دائماً."),
        qa("What shocking crisis struck the Bennet family while Elizabeth was away?", "ما الأزمة الصادمة التي أصابت عائلة بينيت أثناء غياب إليزابيث؟", "Lydia Bennet ran away (eloped) with George Wickham without being married.", "هربت ليديا بينيت مع جورج ويكهام دون زواج."),
        qa("Why was Lydia's elopement such a disaster for the Bennet sisters?", "لماذا كان هروب ليديا كارثة على أخوات بينيت؟", "It threatened the family's reputation and could ruin the other sisters' marriage chances.", "لأنه هدد سمعة العائلة وكاد يدمر فرص زواج بقية الأخوات."),
        qa("Who secretly found Lydia and Wickham in London and saved the family's honour?", "من عثر سراً على ليديا وويكهام في لندن وأنقذ شرف العائلة؟", "Mr. Darcy.", "السيد دارسي."),
        qa("What did Darcy pay to make Wickham marry Lydia?", "ماذا دفع دارسي ليجعل ويكهام يتزوج ليديا؟", "He paid off all of Wickham's debts and bought him a commission in the army.", "سدد جميع ديون ويكهام واشترى له رتبة في الجيش."),
        qa("Who told Elizabeth the truth about Darcy's secret generosity?", "من أخبر إليزابيث بحقيقة كرم دارسي السري؟", "Her aunt, Mrs. Gardiner, in a letter (after Lydia accidentally slipped out that Darcy was at the wedding).", "خالتها السيدة غاردينر في رسالة."),
        qa("Who tried to bully Elizabeth into refusing Darcy's second proposal?", "من حاولت إجبار إليزابيث على رفض عرض دارسي الثاني؟", "Lady Catherine de Bourgh (Darcy's arrogant aunt).", "الليدي كاثرين دي بورغ (عمة دارسي المتعجرفة)."),
        qa("How did Elizabeth respond to Lady Catherine de Bourgh?", "كيف ردت إليزابيث على الليدي كاثرين؟", "She refused to promise anything and stood up for her own dignity.", "رفضت تقديم أي وعد ودافعت عن كرامتها."),
        qa("How did Lady Catherine's visit ironically help Darcy?", "كيف ساعدت زيارة الليدي كاثرين دارسي بشكل مفارِق؟", "It showed Darcy that Elizabeth's feelings had changed and gave him hope to propose again.", "أظهرت لدارسي أن مشاعر إليزابيث تغيرت ومنحته الأمل ليتقدم لها مجدداً."),
        qa("How was Darcy's second proposal different from his first?", "كيف اختلف عرض زواج دارسي الثاني عن الأول؟", "It was humble, respectful, and free from arrogance or insults.", "كان متواضعاً ومحترماً وخالياً من الغرور والإهانات."),
        qa("What happened to Jane Bennet and Charles Bingley at the end?", "ماذا حدث لجين بينيت وتشارلز بينغلي في النهاية؟", "Bingley returned to Netherfield, proposed to Jane, and they married happily.", "عاد بينغلي لنيذرفيلد وخطب جين وتزوجا بسعادة."),
        qa("How do Darcy and Elizabeth change by the end of the novel?", "كيف يتغير دارسي وإليزابيث في نهاية الرواية؟", "Darcy overcomes his pride and learns humility; Elizabeth overcomes her prejudice and learns not to judge hastily.", "يتغلب دارسي على كبريائه ويتعلم التواضع؛ وتتغلب إليزابيث على تحاملها ولا تتسرع بالحكم."),
        qa("True or False: Elizabeth knew immediately that Darcy paid for Lydia's wedding.", "صح أم خطأ: علمت إليزابيث فوراً أن دارسي دفع تكاليف زواج ليديا.", "False. Darcy tried to keep it a secret.", "خطأ. حاول دارسي إبقاء الأمر سراً."),
        qa("True or False: Darcy's housekeeper at Pemberley described him as cruel and mean.", "صح أم خطأ: وصفت مدبرة پمبرلي دارسي بأنه قاسٍ وبخيل.", "False. She praised him as kind and generous.", "خطأ. أثنت عليه بأنه لطيف وكريم."),
        qa("True or False: Elizabeth accepted Darcy's first proposal immediately.", "صح أم خطأ: قبلت إليزابيث عرض دارسي الأول فوراً.", "False. She rejected his first proposal and accepted his second.", "خطأ. رفضت الأول وقبلت الثاني."),
        qa("Complete: In her realization after Darcy's letter, Elizabeth says: 'Till this moment, I never ........ .'", "أكمل: بعد رسالة دارسي قالت إليزابيث: حتى هذه اللحظة لم ........ .", "knew myself.", "أعرف نفسي."),
        qa("What is the moral message of Pride and Prejudice?", "ما الرسالة الأخلاقية في رواية كبرياء وهوى؟", "Do not judge people by first impressions, and let love and self-awareness overcome pride and prejudice.", "لا تحكم على الناس من الانطباع الأول، ودع الحب والوعي بالذات يهزمان الكبرياء والتحامل."),
      ],
    },
    {
      id: "ps-p6prep-ayli-1",
      kind: "story",
      unitNumber: 8,
      lessonId: "p6prep-u8-l3",
      titleAr: "الأدب الجديد (3): مسرحية كما تشاء — الأقسام 1–3 (As You Like It)",
      titleEn: "Literature Focus: As You Like It (Sections 1–3)",
      teacherCredit: "ملخص المسرحية بالإنجليزية + الترجمة + 24 سؤالاً وزارياً (الأقسام 1–3)",
      paragraphs: [
        p(
          "William Shakespeare (1564–1616) wrote the pastoral comedy As You Like It around 1599. The play opens in a French dukedom with two conflicts between brothers: Duke Frederick has usurped the throne and banished his older brother, Duke Senior, who now lives peacefully with loyal followers in the Forest of Arden. Meanwhile, Oliver de Boys mistreats his younger, noble brother Orlando and refuses to educate him.",
          "كتب وليم شكسبير (1564–1616) المسرحية الكوميدية الرعوية «كما تشاء» قرابة عام 1599. تبدأ المسرحية في دوقية فرنسية بصراعين بين الإخوة: فقد اغتصب الدوق فريدريك العرش ونفى أخاه الأكبر الدوق سينيور، الذي يعيش الآن بسلام مع أتباعه الأوفياء في غابة آردن. في الوقت ذاته، يسيء أوليفر دي بويز معاملة أخيه الأصغر النبيل أورلاندو ويرفض تعليمه."
        ),
        p(
          "To get rid of Orlando, Oliver arranges a wrestling match against the duke's champion wrestler, Charles, hoping Orlando will be killed. However, Orlando surprisingly defeats Charles. At the match, Duke Senior's daughter, Rosalind, and Duke Frederick's daughter, Celia—who are inseparable best friends—watch Orlando and fall into instant admiration; Rosalind and Orlando fall deeply in love.",
          "وللتخلص من أورلاندو، يرتب أوليفر مباراة مصارعة ضد مصارع الدوق البطل تشارلز، آملاً في مقتل أورلاندو. غير أن أورلاندو يهزم تشارلز بشكل مفاجئ. وأثناء المباراة، تشاهد روزاليند (ابنة الدوق سينيور) وسليا (ابنة الدوق فريدريك) — وهما صديقتان لا تفترقان — أورلاندو وتُعجبان به؛ وتقع روزاليند وأورلاندو في حب عميق من النظرة الأولى."
        ),
        p(
          "Soon after, Duke Frederick suddenly banishes Rosalind from the court out of jealousy and fear of her popularity. Loyal Celia refuses to stay without her cousin, so the two girls flee together to the Forest of Arden, accompanied by the witty court fool Touchstone. For safety on the dangerous road, Rosalind disguises herself as a young man named Ganymede, and Celia disguises herself as a poor shepherdess named Aliena.",
          "بعد ذلك بقليل، ينفي الدوق فريدريك روزاليند فجأة من البلاط بدافع الغيرة والخوف من شعبيتها. وترفض سيليا الوفية البقاء دون ابنة عمها، فتهرب الفتاتان معاً إلى غابة آردن، برفقة مهرج البلاط الذكي تاتشستون. وللأمان في الطريق الخطر، تتنكر روزاليند بزي شاب يُدعى «غانيميد»، وتتنكر سيليا بزي راعية فقيرة تُدعى «أليينا»."
        ),
        p(
          "Meanwhile, warned by his faithful old servant Adam that Oliver plans to burn his room and kill him, Orlando also escapes into the Forest of Arden. Exhausted and starving, Orlando finds Duke Senior's generous camp in the forest, where he is warmly welcomed and fed.",
          "في الأثناء، وبعد أن يحذره خادمه العجوز الوفي آدم من أن أوليفر يخطط لحرق غرفته وقتله، يهرب أورلاندو هو الآخر إلى غابة آردن. وبعد أن ينهكه التعب والجوع، يعثر أورلاندو على مخيم الدوق سينيور الكريم في الغابة، حيث يُستقبل بحفاوة ويُقدَّم له الطعام."
        ),
      ],
      bookletQAs: [
        qa("Who wrote the play As You Like It, and what genre is it?", "من كتب مسرحية كما تشاء، وما نوعها الأدبي؟", "William Shakespeare; it is a pastoral comedy.", "وليم شكسبير؛ وهي مسرحية كوميدية رعوية (pastoral comedy)."),
        qa("Who is Duke Senior, and where is he living?", "من هو الدوق سينيور، وأين يعيش؟", "The rightful ruler who was banished by his younger brother Duke Frederick; he lives in the Forest of Arden.", "الحاكم الشرعي الذي نفاه أخوه الأصغر الدوق فريدريك؛ ويعيش في غابة آردن."),
        qa("How does Duke Senior compare life in the Forest of Arden to court life?", "كيف يقارن الدوق سينيور الحياة في غابة آردن بحياة البلاط؟", "He says life in the forest is freer from peril, sweeter, and full of lessons in nature ('sweet are the uses of adversity').", "يقول إن الحياة في الغابة أبعد عن الخطر وأعذب ومليئة بالعبر في الطبيعة."),
        qa("Who are Oliver and Orlando?", "من هما أوليفر وأورلاندو؟", "Two brothers (sons of Sir Rowland de Boys); Oliver is the cruel eldest brother and Orlando is the noble younger brother.", "أخوان؛ أوليفر الأخ الأكبر القاسي وأورلاندو الأخ الأصغر النبيل."),
        qa("Why does Orlando complain at the beginning of the play?", "مما يشتكي أورلاندو في بداية المسرحية؟", "That his brother Oliver treats him like a servant and denies him proper education and inheritance.", "من أن أخاه أوليفر يعامله كخادم ويحرمه من التعليم والميراث."),
        qa("Who is Charles, and what happens in his wrestling match with Orlando?", "من هو تشارلز، وماذا يحدث في مباراته مع أورلاندو؟", "Charles is the duke's champion wrestler; Orlando defeats him despite being younger and untrained.", "مصارع الدوق البطل؛ ويهزمه أورلاندو رغم صغر سنه وقلة تدريبه."),
        qa("Who are Rosalind and Celia?", "من هما روزاليند وسيليا؟", "Cousins and devoted best friends: Rosalind is Duke Senior's daughter, and Celia is Duke Frederick's daughter.", "ابنتا عم وصديقتان مقربتان؛ روزاليند ابنة الدوق سينيور، وسيليا ابنة الدوق فريدريك."),
        qa("What gift does Rosalind give Orlando after the wrestling match?", "ما الهدية التي تعطيها روزاليند لأورلاندو بعد المصارعة؟", "She gives him a chain from around her neck.", "تعطيه قلادة/سلسلة من عنقها."),
        qa("Why does Duke Frederick banish Rosalind from court?", "لماذا ينفي الدوق فريدريك روزاليند من البلاط؟", "Because she is her father's daughter and because people love and pity her more than Celia.", "لأنها ابنة الدوق المنفي ولأن الناس يحبونها ويشفقون عليها."),
        qa("How does Celia prove her loyalty to Rosalind?", "كيف تثبت سيليا وفاءها لروزاليند؟", "She refuses to stay at court without her and chooses to flee into exile with her.", "ترفض البقاء في البلاط بدونها وتختار الهرب معها."),
        qa("What disguises do Rosalind and Celia take when travelling to Arden?", "ما التنكر الذي ترتديه كل من روزاليند وسيليا عند ذهابهما إلى غابة آردن؟", "Rosalind disguises as a young man named Ganymede, and Celia disguises as a shepherdess named Aliena.", "تتنكر روزاليند كشاب اسمه غانيميد، وسيليا كراعية اسمها أليينا."),
        qa("Why does Rosalind choose to dress as a man?", "لماذا اختارت روزاليند التنكر بزي رجل؟", "To protect herself and Celia from danger while travelling alone.", "لحماية نفسها وسيليا من المخاطر أثناء السفر وحدهما."),
        qa("Who is Touchstone?", "من هو تاتشستون؟", "The clever court fool (jester) who accompanies Rosalind and Celia to the forest.", "مهرج البلاط الذكي الذي يرافق روزاليند وسيليا إلى الغابة."),
        qa("Who is Adam, and how does he save Orlando's life?", "من هو آدم، وكيف ينقذ حياة أورلاندو؟", "An old faithful family servant who warns Orlando about Oliver's plot to murder him and gives Orlando his life savings.", "خادم عجوز وفيّ يحذر أورلاندو من مؤامرة أوليفر لقتله ويعطيه مدخرات حياته."),
        qa("How does Duke Senior treat Orlando when Orlando interrupts their forest meal?", "كيف يعامل الدوق سينيور أورلاندو عندما يقاطع طعامهم في الغابة؟", "With great kindness, hospitality, and compassion, especially after learning Orlando is Sir Rowland's son.", "بلطف وكرم وشفقة كبيرة، خاصة بعد معرفته أنه ابن صديقه السير رولاند."),
        qa("Who is Jaques?", "من هو جاك (Jaques)؟", "A melancholy nobleman living in the Forest of Arden who delivers the famous 'All the world's a stage' speech.", "نبيل سوداوي المزاج يعيش في الغابة ويلقي خطبة «العالم مسرح كبير» الشهيرة."),
        qa("What does Jaques mean by 'All the world's a stage'?", "ماذا يقصد جاك بقوله «العالم كله مسرح»؟", "That life is like a play and every person plays seven different roles (stages) from infancy to old age.", "أن الحياة تشبه المسرحية وكل إنسان يؤدي سبعة أدوار من الطفولة حتى الشيخوخة."),
        qa("What is the contrast between the Court and the Forest of Arden?", "ما التناقض بين البلاط الملكي وغابة آردن؟", "The court represents jealousy, tyranny, and deceit, whereas the forest represents peace, honesty, and harmony.", "البلاط يمثل الغيرة والطغيان والخداع، بينما الغابة تمثل السلام والصدق والانسجام."),
        qa("True or False: Duke Senior usurped his brother Frederick's throne.", "صح أم خطأ: اغتصب الدوق سينيور عرش أخيه فريدريك.", "False. Duke Frederick usurped Duke Senior's throne.", "خطأ. الدوق فريدريك هو الذي اغتصب عرش أخيه الدوق سينيور."),
        qa("True or False: Celia chose to stay in the palace when Rosalind was banished.", "صح أم خطأ: اختارت سيليا البقاء في القصر عند نفي روزاليند.", "False. She chose to run away with Rosalind.", "خطأ. اختارت الهرب مع روزاليند."),
        qa("True or False: Orlando was defeated badly by Charles the wrestler.", "صح أم خطأ: هُزم أورلاندو هزيمة نكراء أمام المصارع تشارلز.", "False. Orlando defeated Charles.", "خطأ. أورلاندو هو من هزم تشارلز."),
        qa("True or False: Old Adam gave Orlando his saved gold so they could survive.", "صح أم خطأ: أعطى العجوز آدم أورلاندو ذهبه المدخر للبقاء.", "True.", "صح."),
        qa("Complete: Rosalind's male disguise name is ........ and Celia's disguise name is ........ .", "أكمل: اسم روزاليند في التنكر هو ........ واسم سيليا هو ........ .", "Ganymede; Aliena.", "غانيميد؛ أليينا."),
        qa("What does the title 'As You Like It' suggest?", "إلامَ يوحي عنوان «كما تشاء»؟", "Freedom of choice, personal happiness, and accepting love and nature as they come.", "حرية الاختيار والسعادة الشخصية وقبول الحب والطبيعة."),
      ],
    },
    {
      id: "ps-p6prep-ayli-2",
      kind: "story",
      unitNumber: 8,
      lessonId: "p6prep-u8-l5",
      titleAr: "الأدب الجديد (4): مسرحية كما تشاء — الأقسام 4–6 (As You Like It)",
      titleEn: "Literature Focus: As You Like It (Sections 4–6)",
      teacherCredit: "ملخص المسرحية بالإنجليزية + الترجمة + 24 سؤالاً وزارياً (الأقسام 4–6)",
      paragraphs: [
        p(
          "In the Forest of Arden, lovesick Orlando hangs love poems about Rosalind on the trees. Rosalind (still disguised as Ganymede) finds the poems and meets Orlando. To test whether his love is genuine, 'Ganymede' offers to 'cure' Orlando of lovesickness by pretending to be Rosalind while Orlando practices wooing him.",
          "في غابة آردن، يعلق أورلاندو الموله قصائد حب عن روزاليند على الأشجار. وتعثر روزاليند (المتنكرة بزي غانيميد) على القصائد وتلتقي بأورلاندو. ولاختبار صدق حبه، يعرض «غانيميد» أن «يشفي» أورلاندو من مرض الحب بأن يتظاهر أنه روزاليند بينما يتدرب أورلاندو على التودد إليه."
        ),
        p(
          "Meanwhile, Duke Frederick angrily orders Oliver to find Orlando within a year or lose all his land. Oliver enters the forest to search for his brother, falls asleep under a tree, and is threatened by a snake and a hungry lioness. Seeing his cruel brother in danger, Orlando risks his own life to fight the lioness and save Oliver—though Orlando is wounded in the arm.",
          "في الأثناء، يأمر الدوق فريدريك غاضباً أوليفر بالعثور على أورلاندو خلال عام وإلا خسر كل أراضيه. يدخل أوليفر الغابة بحثاً عن أخيه، فينام تحت شجرة وتهدده أفعى ولبؤة جائعة. وعندما يرى أورلاندو أخاه القاسي في خطر، يخاطر بحياته لقتال اللبؤة وإنقاذ أوليفر، لكنه يُصاب بجرح في ذراعه."
        ),
        p(
          "Deeply moved by Orlando's noble forgiveness, Oliver completely repents and transforms into a loving brother. When Oliver brings Orlando's bloodstained handkerchief to 'Ganymede', Rosalind faints from worry. Soon, Oliver and Celia meet and fall instantly in love, deciding to marry.",
          "يتأثر أوليفر بعمق بتسامح أورلاندو النبيل، فيتوب تماماً ويتحول إلى أخ محب. وعندما يحضر أوليفر منديل أورلاندو الملطخ بالدم إلى «غانيميد»، يُغمى على روزاليند من شدة القلق. وسرعان ما يلتقي أوليفر وسيليا ويقعان في الحب فوراً ويقرران الزواج."
        ),
        p(
          "At the end of the play, 'Ganymede' promises to use 'magic' to bring the real Rosalind back for a grand wedding. Rosalind drops her disguise, reuniting with her father Duke Senior and marrying Orlando. Three other couples—Oliver and Celia, Touchstone and Audrey, and Silvius and Phebe—also marry. Finally, news arrives that Duke Frederick met a holy hermit in the forest, repented, and returned the rightful dukedom to Duke Senior, giving the comedy a joyful ending.",
          "في نهاية المسرحية، يعد «غانيميد» باستخدام «السحر» لإحضار روزاليند الحقيقية لزفاف كبير. فتخلع روزاليند تنكرها، وتلتقي بوالدها الدوق سينيور، وتتزوج من أورلاندو. كما يتزوج ثلاثة أزواج آخرون: أوليفر وسيليا، وتاتشستون وأودري، وسيلفيوس وفيبي. وأخيراً تصل أخبار بأن الدوق فريدريك التقى ناسكاً ورعاً في الغابة فتاب وأعاد الدوقية الشرعية إلى الدوق سينيور، لتختتم الكوميديا بنهاية سعيدة."
        ),
      ],
      bookletQAs: [
        qa("What does Orlando hang on the trees in the Forest of Arden?", "ماذا يعلق أورلاندو على الأشجار في غابة آردن؟", "Love poems praising Rosalind.", "قصائد حب تمدح روزاليند."),
        qa("How does 'Ganymede' (Rosalind) offer to 'cure' Orlando of his love?", "كيف يعرض «غانيميد» (روزاليند) شفاء أورلاندو من الحب؟", "By pretending to be Rosalind so Orlando can practise courting and 'cure' himself.", "بالتظاهر بأنه روزاليند كي يتدرب أورلاندو على الغزل ويُشفى."),
        qa("Why does Rosalind faint when Oliver shows her a handkerchief?", "لماذا يُغمى على روزاليند عندما يريها أوليفر المنديل؟", "Because the handkerchief is stained with Orlando's blood after fighting a lioness.", "لأن المنديل ملطخ بدم أورلاندو بعد قتاله اللبؤة."),
        qa("How did Orlando save his cruel brother Oliver in the forest?", "كيف أنقذ أورلاندو أخاه القاسي أوليفر في الغابة؟", "He fought off a hungry lioness that was about to attack the sleeping Oliver.", "قاتل لبؤة جائعة كانت توشك على مهاجمة أوليفر النائم."),
        qa("Why did Orlando hesitate briefly before saving Oliver?", "لماذا تردد أورلاندو للحظة قبل إنقاذ أوليفر؟", "Because he remembered how cruelly Oliver had treated him, but kindness won over revenge.", "لأنه تذكر قسوة أوليفر معه، لكن الطيبة انتصرت على الانتقام."),
        qa("How did Oliver change after Orlando saved his life?", "كيف تغير أوليفر بعد أن أنقذ أورلاندو حياته؟", "He truly repented, asked for forgiveness, and became a kind, loving brother.", "تاب بصدق وطلب المغفرة وأصبح أخاً لطيفاً ومحباً."),
        qa("Who did Oliver fall in love with and decide to marry?", "بمن وقع أوليفر في الحب وقرر الزواج منها؟", "Celia (disguised as Aliena).", "سيليا (المتنكرة بزي أليينا)."),
        qa("What did Duke Frederick force Oliver to do before Oliver changed?", "بماذا أجبر الدوق فريدريك أوليفر قبل أن يتغير؟", "To find Orlando dead or alive within a year or lose all his lands.", "إيجاد أورلاندو حياً أو ميتاً خلال عام وإلا خسر كل أراضيه."),
        qa("Who are Silvius and Phebe?", "من هما سيلفيوس وفيبي؟", "A shepherd in love with Phebe, a proud shepherdess who briefly falls in love with 'Ganymede'.", "راعي غنم يحب فيبي، وهي راعية مغرورة تقع لفترة وجيزة بحب «غانيميد»."),
        qa("How does Rosalind solve Phebe's crush on 'Ganymede'?", "كيف تحل روزاليند تعلق فيبي بـ «غانيميد»؟", "By revealing she is a woman, causing Phebe to marry the faithful Silvius as promised.", "بكشف أنها امرأة، فتفي فيبي بوعدها وتتزوج سيلفيوس الوفي."),
        qa("Who does Touchstone marry in the forest?", "بمن يتزوج تاتشستون في الغابة؟", "Audrey, a simple country girl.", "أودري، فتاة ريفية بسيطة."),
        qa("How many couples get married at the end of As You Like It?", "كم عدد الأزواج الذين يتزوجون في نهاية المسرحية؟", "Four couples: Orlando & Rosalind, Oliver & Celia, Silvius & Phebe, and Touchstone & Audrey.", "أربعة أزواج: أورلاندو وروزاليند، أوليفر وسيليا، سيلفيوس وفيبي، وتاتشستون وأودري."),
        qa("Who presides over the four weddings in the finale?", "من يشرف على الزيجات الأربع في الخاتمة؟", "Hymen, the symbolic figure/god of marriage in the play.", "هايمين، رمز الزواج في المسرحية."),
        qa("What surprising news arrives about the villain Duke Frederick at the end?", "ما الأخبار المفاجئة التي تصل عن الدوق فريدريك الشرير في النهاية؟", "He met an old religious man (hermit) in the forest, repented, and returned the throne to Duke Senior.", "التقى برجل دين عجوز (ناسك) في الغابة فتاب وأعاد العرش للدوق سينيور."),
        qa("What does Duke Frederick give back to all the exiled lords?", "ماذا يعيد الدوق فريدريك لجميع النبلاء المنفيين؟", "All their confiscated lands and titles.", "جميع أراضيهم وألقابهم المصادرة."),
        qa("What does Jaques decide to do at the very end of the play?", "ماذا يقرر جاك أن يفعل في نهاية المسرحية؟", "He chooses to stay behind in the forest to learn from the converted Duke Frederick instead of returning to court.", "يختار البقاء في الغابة ليتعلم من الدوق فريدريك التائب بدلاً من العودة للبلاط."),
        qa("What major theme is shown by both Oliver and Duke Frederick?", "ما الموضوع الرئيسي الذي يظهر في تحول أوليفر والدوق فريدريك؟", "Forgiveness, repentance, and moral transformation.", "التسامح والتوبة والتحول الأخلاقي."),
        qa("What is Rosalind's role in the epilogue (closing speech)?", "ما دور روزاليند في الخاتمة المسرحية؟", "She steps forward as a woman/actor to ask the audience to enjoy and applaud the play 'as you like it'.", "تتقدم لتخاطب الجمهور وتطلب منهم الاستمتاع بالمسرحية والتصفيق لها «كما يشاؤون»."),
        qa("True or False: Orlando lets the lioness kill his cruel brother Oliver.", "صح أم خطأ: يترك أورلاندو اللبؤة تقتل أخاه القاسي أوليفر.", "False. He risks his life to rescue Oliver.", "خطأ. خاطر بحياته لإنقاذه."),
        qa("True or False: Rosalind reveals her true identity to Orlando before the final wedding ceremony.", "صح أم خطأ: تكشف روزاليند هويتها الحقيقية لأورلاندو قبل حفل الزفاف النهائي.", "False. She reveals it at the wedding ceremony itself.", "خطأ. تكشفها في مراسم الزفاف نفسها."),
        qa("True or False: Duke Frederick comes to the forest with an army and stays wicked until he dies.", "صح أم خطأ: يأتي فريدريك بجيش ويبقى شريراً حتى يموت.", "False. He meets a holy hermit and repents peacefully.", "خطأ. يلتقي بناسك ورع ويتوب بسلام."),
        qa("True or False: Both Oliver and Celia fall in love at first sight.", "صح أم خطأ: يقع أوليفر وسيليا في الحب من النظرة الأولى.", "True.", "صح."),
        qa("Complete: Forgiveness and ........ turn enemies into friends in the Forest of Arden.", "أكمل: التسامح و ........ يحولان الأعداء إلى أصدقاء في غابة آردن.", "repentance (mercy).", "التوبة (الرحمة)."),
        qa("Why is the Forest of Arden a magical place of healing?", "لماذا تُعد غابة آردن مكاناً ساحراً للشفاء؟", "Because away from court greed, characters discover true love, humility, and forgiveness.", "لأنه بعيداً عن جشع البلاط تكتشف الشخصيات الحب الحقيقي والتواضع والتسامح."),
      ],
    },
  ],

  activityUnits: [
    {
      id: "ab-p6prep-u1",
      unitNumber: 1,
      titleAr: "حل نشاط الوحدة الأولى (Unit 1 Activity Book Solutions)",
      titleEn: "Unit 1: Health, Tenses & Habits (AB pp. 2–24)",
      exercises: [
        {
          id: "ab-p6prep-u1-ex1",
          lessonRef: "Lesson 1 — Vocabulary (Joints & Treatments)",
          pageRef: "AB p. 2 Ex. A / B",
          titleEn: "Classify Body Parts, Joints & Treatments",
          titleAr: "تصنيف المفاصل والعلاجات وأجزاء الجسم",
          items: [
            exItem("Joints in the arm:", "wrist, elbow, shoulder", "مفاصل الذراع: الرسغ، المرفق، الكتف"),
            exItem("Joints in the leg:", "knee, ankle", "مفاصل الساق: الركبة، الكاحل"),
            exItem("Treatment items:", "bandage, cream, medicine, plaster, pills", "أدوات العلاج: ضمادة، كريم، دواء، لاصق، حبوب"),
            exItem("Inside the body:", "blood, bones, heart, stomach", "داخل الجسم: دم، عظام، قلب، معدة"),
            exItem("I've got a terrible pain in my leg. It might be ........ .", "broken", "لدي ألم شديد في ساقي؛ ربما تكون مكسورة."),
            exItem("My throat is very sore. I can't ........ .", "swallow", "حنجرتي ملتهبة جداً؛ لا أستطيع البلع."),
          ],
        },
        {
          id: "ab-p6prep-u1-ex2",
          lessonRef: "Lesson 2 — Past Continuous & Past Simple",
          pageRef: "AB p. 5 Ex. B",
          titleEn: "Put one verb in Past Continuous and one in Past Simple",
          titleAr: "ربط الماضي المستمر والماضي البسيط",
          items: [
            exItem("I (think) about you and then you (ring) me.", "was thinking / rang", "كنت أفكر بك ثم اتصلت بي."),
            exItem("While Ali (have) a shower, somebody (knock) at the front door.", "was having / knocked", "بينما كان علي يستحم، طرق أحدهم الباب الأمامي."),
            exItem("I (clean) my room and I (find) £30 under my bed.", "was cleaning / found", "كنت أنظف غرفتي ووجدت 30 باونداً تحت سريري."),
            exItem("Luckily, Sharifa (not drive) very fast when the child (run) into the road.", "wasn't driving / ran", "لحسن الحظ لم تكن شريفة تقود بسرعة عندما ركض الطفل إلى الشارع."),
            exItem("A thief (take) our clothes while we (swim).", "took / were swimming", "سرق لص ملابسنا بينما كنا نسبح."),
            exItem("She (tell) us to be quiet as we (make) too much noise.", "told / were making", "طلبت منا الهدوء لأننا كنا نصدر ضوضاء كثيرة."),
          ],
        },
        {
          id: "ab-p6prep-u1-ex3",
          lessonRef: "Lesson 3 & 4 — Adjectives (-ed/-ing) & Phrasal Verbs",
          pageRef: "AB pp. 8–11 Ex. E / B",
          titleEn: "Choose (-ed/-ing) & Order Phrasal Verbs",
          titleAr: "تمارين الصفات (-ed/-ing) والأفعال المركبة",
          items: [
            exItem("She is not very (interested / interesting) in fashion.", "interested", "ليست مهتمة جداً بالأزياء (شعور عاقل)."),
            exItem("I saw a very (excited / exciting) film on TV last night.", "exciting", "شاهدت فيلماً مثيراً جداً (يصف الاسم film)."),
            exItem("Stamp collecting is a nice hobby. When did you (take / up / it)?", "take it up", "الضمير it يقع بين الفعل وحرف الجر."),
            exItem("I can't remember when I (took / up / it).", "took it up", "أصبح تركيبه: took it up."),
            exItem("I like these shoes. Can I (try / on / them)?", "try them on", "الضمير them يتوسط الفعل وحرف الجر."),
            exItem("Smoking is terrible. You should (give / up / it).", "give it up", "يجب أن تقلع عنه (give it up)."),
          ],
        },
        {
          id: "ab-p6prep-u1-ex4",
          lessonRef: "Lesson 5 & 6 — Prefixes, Quantifiers & Used to",
          pageRef: "AB pp. 12–19",
          titleEn: "Negative Prefixes, Much/Many/Few/Little & Used to",
          titleAr: "البادئات النافية، الكميات، وقاعدة Used to",
          items: [
            exItem("Opposite with prefix: polite / popular / legal / regular / correct", "impolite / unpopular / illegal / irregular / incorrect", "غير مؤدب / غير شائع / غير قانوني / غير منتظم / غير صحيح."),
            exItem("How (much / many) food do we need to bring to the picnic?", "much", "food غير معدود -> much."),
            exItem("How (much / many) times a week do you wash your hair?", "many", "times جمع معدود -> many."),
            exItem("Put your case in the car. There's still a (few / little) space left.", "little", "space غير معدود -> a little."),
            exItem("He (have) his hair cut at the hairdresser's, but now his wife (cut) it for him.", "used to have / cuts", "اعتياد بالماضي (used to) ومضارع مع now (cuts)."),
            exItem("Cities (not be) as polluted as they are today.", "didn't use to be", "نفي العادة بالماضي: didn't use to + مصدر."),
          ],
        },
      ],
    },
    {
      id: "ab-p6prep-u2",
      unitNumber: 2,
      titleAr: "حل نشاط الوحدة الثانية (Unit 2 Activity Book Solutions)",
      titleEn: "Unit 2: Law, Obligation, Functions & Causatives (AB pp. 26–48)",
      exercises: [
        {
          id: "ab-p6prep-u2-ex1",
          lessonRef: "Lesson 1 & 2 — Compound Nouns & Law Vocabulary",
          pageRef: "AB pp. 26–29",
          titleEn: "Match Security & Law Words",
          titleAr: "توصيل ومفردات القانون والأمن",
          items: [
            exItem("Empty pockets at the airport go through the ........ .", "metal detector", "كاشف المعادن."),
            exItem("Police use a ........ to check drivers' speed.", "radar speed gun", "مسدس الرادار لقياس السرعة."),
            exItem("Nothing is inside my bag; you can check it on the ........ .", "X-ray machine", "جهاز الأشعة السينية."),
            exItem("Rules that everybody in the country must follow:", "laws", "القوانين."),
            exItem("Put someone in prison:", "arrest", "يلقي القبض على."),
          ],
        },
        {
          id: "ab-p6prep-u2-ex2",
          lessonRef: "Lesson 3 & 4 — Must / Mustn't / Needn't / Don't have to",
          pageRef: "AB pp. 30–33",
          titleEn: "Obligation, Prohibition & Lack of Necessity",
          titleAr: "تمارين الإلزام والمنع وعدم الضرورة",
          items: [
            exItem("When you get in a car, you ........ put on your seatbelt.", "must", "إلزام قانوني وسلامة."),
            exItem("There's petrol in the car, so you ........ go to the petrol station.", "don't have to / needn't", "لا داعي لوجود البنزين مسبقاً."),
            exItem("Please put out your cigarette. You ........ smoke in the police station.", "mustn't", "ممنوع منعاً باتاً."),
            exItem("Hiba ........ go to the supermarket today because Dana went yesterday.", "needn't / doesn't have to", "غير مضطرة للذهاب."),
          ],
        },
        {
          id: "ab-p6prep-u2-ex3",
          lessonRef: "Lesson 7 & 8 — Expectation & Causatives",
          pageRef: "AB pp. 34–37",
          titleEn: "Should/Shouldn't (Expectation) & Have/Get/Make",
          titleAr: "تمارين التوقع والأفعال السببية",
          items: [
            exItem("You've always wanted to fly. I think you'll like the Air Force.", "You should like the Air Force.", "حذف I think واستبدال will بـ should."),
            exItem("I don't think you will have any trouble getting fit.", "You shouldn't have any trouble getting fit.", "وجود I don't think ينتج عنه shouldn't."),
            exItem("I asked somebody to cut my hair. (Use: have)", "I had my hair cut.", "القاعدة: had + المفعول + V3."),
            exItem("My mother told me to turn down the music. (Use: make)", "My mother made me turn down the music.", "بعد made + المفعول يأتي مصدر مجرد."),
            exItem("The leaves fell because of the wind. (Use: make)", "The wind made the leaves fall.", "تحويل السبب لفاعل ثم made + المفعول + مصدر."),
          ],
        },
      ],
    },
    {
      id: "ab-p6prep-u3",
      unitNumber: 3,
      titleAr: "حل نشاط الوحدة الثالثة (Unit 3 Activity Book Solutions)",
      titleEn: "Unit 3: Careers, Conditionals, Regret & Reported Questions (AB pp. 49–74)",
      exercises: [
        {
          id: "ab-p6prep-u3-ex1",
          lessonRef: "Lesson 1 & 2 — Defining Jobs",
          pageRef: "AB pp. 49–51",
          titleEn: "Define Professions",
          titleAr: "تعاريف المهن الوزارية",
          items: [
            exItem("Define an architect:", "An architect is someone who designs buildings.", "المهندس المعماري يصمم المباني."),
            exItem("Define a cameraman:", "A cameraman is someone who operates the camera for films or TV programmes.", "المصور يشغل الكاميرا للأفلام والبرامج."),
            exItem("Define a lawyer:", "A lawyer is someone who gives advice to people about the law.", "المحامي يقدم استشارات قانونية."),
            exItem("Define a lifeguard:", "A lifeguard is someone who is responsible for the safety of swimmers.", "منقذ السباحة مسؤول عن سلامة السباحين."),
            exItem("Define a surgeon:", "A surgeon is someone who operates on people in hospital.", "الجراح يجري العمليات في المستشفى."),
          ],
        },
        {
          id: "ab-p6prep-u3-ex2",
          lessonRef: "Lesson 3–6 — Conditionals & Regret",
          pageRef: "AB pp. 54–61",
          titleEn: "Conditionals (0–3) & I wish / If only",
          titleAr: "حالات الشرط والندم",
          items: [
            exItem("If I (have) lots of money, I would buy a racehorse.", "had", "وجود would buy يحدد الحالة الثانية -> ماضي بسيط had."),
            exItem("If I (know) about her problems, I would have lent her some money.", "had known", "would have lent -> حالة ثالثة -> had + V3."),
            exItem("Unfortunately, I ate three bars of chocolate. (Regret: I wish)", "I wish I hadn't eaten three bars of chocolate.", "جملة مثبتة تُنفي في الندم بـ hadn't + V3."),
            exItem("Unfortunately, they didn't train every day. (Regret: If only)", "If only they had trained every day.", "جملة منفية تُثبت في الندم بـ had + V3."),
          ],
        },
        {
          id: "ab-p6prep-u3-ex3",
          lessonRef: "Lesson 7 & 8 — Reported Questions",
          pageRef: "AB pp. 62–66",
          titleEn: "Rewrite Direct Questions as Reported Questions",
          titleAr: "تحويل الأسئلة إلى كلام منقول",
          items: [
            exItem("'How long have you been waiting?' He asked me.", "He asked me how long I had been waiting.", "نقدم الفاعل I ونحول have إلى had."),
            exItem("'Do you know?' She asked me.", "She asked me if I knew.", "نربط بـ if، تحذف do، ويحول الفعل للماضي knew."),
            exItem("'When did you decide to be an architect?' Latifa asked Zaha.", "Latifa asked Zaha when she had decided to be an architect.", "تحذف did ويحول الماضي البسيط إلى ماضٍ تام had decided."),
            exItem("'Can you help me?' He asked me.", "He asked me if I could help him.", "نربط بـ if وتحول can إلى could و me إلى him."),
          ],
        },
      ],
    },
    {
      id: "ab-p6prep-u4",
      unitNumber: 4,
      titleAr: "حل نشاط الوحدة الرابعة (Unit 4 Activity Book Solutions)",
      titleEn: "Unit 4: Revision & Starting a Business (AB pp. 75–87)",
      exercises: [
        {
          id: "ab-p6prep-u4-ex1",
          lessonRef: "Lesson 1–4 — Mixed Grammar & Business Vocabulary",
          pageRef: "AB pp. 75–85",
          titleEn: "Complete Business Sentences & Formal Closing",
          titleAr: "مفردات الأعمال والرسائل الرسمية",
          items: [
            exItem("Rashid and Rana need good advertising and ........ prices.", "competitive", "أسعار تنافسية."),
            exItem("An accountant works with ........ and financial records.", "budgets / accounts", "يعمل المحاسب على الميزانيات والحسابات."),
            exItem("A high salary is not the only thing; job satisfaction is also important for ........ .", "staff", "كادر العمل والموظفين."),
            exItem("Formal letter closing when you start with 'Dear Sir or Madam,'", "Yours faithfully,", "المخلص لكم (عند عدم معرفة الاسم)."),
            exItem("Formal letter closing when you start with 'Dear Mr. Tariq,'", "Yours sincerely,", "مع خالص التحية (عند معرفة الاسم)."),
          ],
        },
      ],
    },
    {
      id: "ab-p6prep-u5",
      unitNumber: 5,
      titleAr: "حل نشاط الوحدة الخامسة (Unit 5 Activity Book Solutions)",
      titleEn: "Unit 5: Holidays, Perfect Tenses & Relative Clauses (AB pp. 88–115)",
      exercises: [
        {
          id: "ab-p6prep-u5-ex1",
          lessonRef: "Lesson 1–4 — Present Perfect, Been/Gone & Since/For",
          pageRef: "AB pp. 88–95",
          titleEn: "Compound Nouns, Been vs Gone, Since vs For",
          titleAr: "المركبات السياحية والمضارع التام",
          items: [
            exItem("If we get a ........ apartment, we can cook our own meals.", "self-catering", "شقة ذات خدمة ذاتية."),
            exItem("I can't find my ........, so I can't get on the plane.", "boarding card", "بطاقة الصعود للطائرة."),
            exItem("Latifa isn't here today; she has (been / gone) to Dubai.", "gone", "ذهبت ولم تعد بعد -> gone."),
            exItem("I have (been / gone) to Paris twice; it is lovely.", "been", "ذهبت وعدت -> been."),
            exItem("They have lived in Lebanon (since / for) 2012.", "since", "سنة محددة تأخذ since."),
            exItem("She has known her friend (since / for) twelve years.", "for", "مدة محسوبة تأخذ for."),
          ],
        },
        {
          id: "ab-p6prep-u5-ex2",
          lessonRef: "Lesson 5–8 — Past Perfect & Relative Clauses",
          pageRef: "AB pp. 96–107",
          titleEn: "Combine Sentences with Relative Pronouns",
          titleAr: "ربط الجمل بضمائر الوصل (who / which / whose / where)",
          items: [
            exItem("Salwa wants to be an interpreter. She speaks three languages.", "Salwa, who speaks three languages, wants to be an interpreter.", "جملة وصل غير معرفة بين فارزتين بـ who."),
            exItem("The Star Restaurant has a lovely garden. You can have a meal there.", "The Star Restaurant, where you can have a meal, has a lovely garden.", "حيث (للمكان) -> where."),
            exItem("I spoke to a lady on the phone. She told me to call back later.", "The lady who I spoke to on the phone told me to call back later.", "جملة وصل معرفة للعاقل."),
            exItem("The hotel has a swimming pool. It is very big.", "The hotel has a swimming pool which/that is very big.", "لغير العاقل -> which أو that."),
          ],
        },
      ],
    },
    {
      id: "ab-p6prep-u6",
      unitNumber: 6,
      titleAr: "حل نشاط الوحدة السادسة (Unit 6 Activity Book Solutions)",
      titleEn: "Unit 6: Banking & Passive Voice in All 7 Tenses (AB pp. 116–142)",
      exercises: [
        {
          id: "ab-p6prep-u6-ex1",
          lessonRef: "Lesson 1 & 2 — Banking Vocabulary",
          pageRef: "AB pp. 116–120",
          titleEn: "Complete the Bank Statement & Banking Terms",
          titleAr: "مفردات الحساب المصرفي",
          items: [
            exItem("Money you take out of your account:", "withdrawal", "سحب مالي."),
            exItem("Money you put into your account:", "deposit", "إيداع مالي."),
            exItem("The total amount of money in your account:", "balance", "الرصيد."),
            exItem("A secret number used with an ATM card:", "PIN", "الرقم السري للبطاقة."),
            exItem("A bank loan to buy a house:", "mortgage", "قرض عقاري."),
          ],
        },
        {
          id: "ab-p6prep-u6-ex2",
          lessonRef: "Lesson 3–7 — Passive Voice",
          pageRef: "AB pp. 122–130",
          titleEn: "Rewrite Sentences in the Passive Voice",
          titleAr: "تحويل الجمل إلى المبني للمجهول",
          items: [
            exItem("Somebody stole my wallet last week.", "My wallet was stolen last week.", "ماضي بسيط مجهول: was + V3."),
            exItem("Somebody is cleaning the room right now.", "The room is being cleaned right now.", "مضارع مستمر مجهول: is being + V3."),
            exItem("They will pay the bills tomorrow.", "The bills will be paid tomorrow.", "مستقبل بسيط مجهول: will be + V3."),
            exItem("Bankers check accounts every day.", "Accounts are checked every day.", "مضارع بسيط مجهول للجمع: are + V3."),
            exItem("Somebody has deposited the cheque.", "The cheque has been deposited.", "مضارع تام مجهول: has been + V3."),
          ],
        },
      ],
    },
    {
      id: "ab-p6prep-u7",
      unitNumber: 7,
      titleAr: "حل نشاط الوحدة السابعة (Unit 7 Activity Book Solutions)",
      titleEn: "Unit 7: Lifelong Learning & Future Forms (AB pp. 143–168)",
      exercises: [
        {
          id: "ab-p6prep-u7-ex1",
          lessonRef: "Lesson 1–4 — Future Forms",
          pageRef: "AB pp. 145–153",
          titleEn: "Choose the Correct Future Form",
          titleAr: "اختيار صيغة المستقبل المناسبة",
          items: [
            exItem("The new computer course (starts / will start) on 15th May.", "starts", "مواعيد الدورات والجداول الثابتة تأخذ مضارعاً بسيطاً."),
            exItem("At 10 a.m. tomorrow, I (will be sitting / sit) in my English class.", "will be sitting", "وقت محدد في المستقبل -> مستقبل مستمر."),
            exItem("Dana is going to volunteer at the hospital when she (has / will have) more time.", "has", "خطة مسبقة، وبعد when نضع مضارعاً بسيطاً."),
            exItem("She (is meeting / meets) the manager at 11 o'clock tomorrow.", "is meeting", "ترتيب موعد شخصي محدد -> مضارع مستمر."),
          ],
        },
        {
          id: "ab-p6prep-u7-ex2",
          lessonRef: "Lesson 5–7 — Future in the Past",
          pageRef: "AB pp. 154–158",
          titleEn: "Rewrite in Future in the Past",
          titleAr: "تحويل المستقبل إلى المستقبل في الماضي",
          items: [
            exItem("I'm going to learn Chinese. -> I decided I ........ .", "was going to learn Chinese", "am going to -> was going to."),
            exItem("The class starts at 9:00. -> I knew the class ........ .", "started at 9:00", "مضارع بسيط (starts) -> ماضي بسيط (started)."),
            exItem("He will be very busy. -> I thought he ........ .", "would be very busy", "will -> would."),
            exItem("They are leaving on Friday. -> We heard they ........ .", "were leaving on Friday", "are leaving -> were leaving."),
          ],
        },
      ],
    },
    {
      id: "ab-p6prep-u8",
      unitNumber: 8,
      titleAr: "حل نشاط الوحدة الثامنة والأدب (Unit 8 Activity Book Solutions)",
      titleEn: "Unit 8: Environment, Renewable Energy & Literature (AB pp. 169–190)",
      exercises: [
        {
          id: "ab-p6prep-u8-ex1",
          lessonRef: "Lesson 1–3 — Renewable Energy & Natural Resources",
          pageRef: "AB pp. 169–176",
          titleEn: "Match Environmental & Energy Terms",
          titleAr: "مفردات الطاقة المتجددة والبيئة",
          items: [
            exItem("Energy from the sun:", "solar power", "الطاقة الشمسية."),
            exItem("Energy from moving air:", "wind power", "طاقة الرياح."),
            exItem("Resources that can be replaced naturally:", "renewable resources", "الموارد المتجددة."),
            exItem("Protecting natural areas and wildlife:", "conservation", "الحفاظ على البيئة."),
            exItem("Reprocessing used paper, glass, or plastic:", "recycling", "إعادة التدوير."),
          ],
        },
      ],
    },
  ],
};

export const prep6Resources = {
  ...prep6Base,
  essays: [...prep6Base.essays, ...prep6Extra.essays],
  passagesAndStories: [
    ...prep6Base.passagesAndStories.map((ps) =>
      ps.id.includes("pride") || ps.id.includes("ayli")
        ? { ...ps, kind: "literature" }
        : ps,
    ),
    ...prep6Extra.passagesAndStories,
  ],
  activityUnits: prep6Base.activityUnits.map((au) => {
    const extraEx = prep6Extra.activityExtraByUnit[au.unitNumber];
    return extraEx ? { ...au, exercises: [...au.exercises, extraEx] } : au;
  }),
};
