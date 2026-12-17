import { prep4Extra, prep5Extra } from "./supplement-prep45.mjs";

const p = (en, ar) => ({ en, ar });
const qa = (qEn, qAr, aEn, aAr, noteAr = "") =>
  noteAr ? { qEn, qAr, aEn, aAr, noteAr } : { qEn, qAr, aEn, aAr };
const exItem = (promptEn, answerEn, ar) => ({ promptEn, answerEn, ar });

const prep4Base = {
  gradeId: "fourth-preparatory",
  essays: [
    {
      id: "essay-p4prep-u1",
      unitNumber: 1,
      lessonId: "p4prep-u1-l8",
      titleAr: "إنشاء الوحدة 1: استمارة التقديم وإيميل لمدرسة صيفية (Summer School Email)",
      titleEn: "Application Form & Email to a Summer English School",
      teacherCredit: "نموذج الرابع الإعدادي المعتمد",
      paragraphs: [
        p(
          "Dear Mr. Brown,\nI am writing to apply for the four-week English summer course at your school in Oxford this July. I am 16 years old, Iraqi, and currently studying in the fourth preparatory class.",
          "السيد براون المحترم،\nأكتب إليكم للتقدم إلى دورة اللغة الإنجليزية الصيفية لمدة أربعة أسابيع في مدرستكم بأوكسفورد في شهر تموز. عمري 16 عاماً، عراقي الجنسية، وأدرس حالياً في الصف الرابع الإعدادي."
        ),
        p(
          "My current English level is intermediate, and I would like to improve my speaking and listening skills. Could you tell me if accommodation with a host family is included in the fees? I look forward to hearing from you.\nYours sincerely,\nZaid Al-Mansoor",
          "مستواي الحالي في الإنجليزية متوسط، وأود تطوير مهاراتي في المحادثة والاستماع. هل يمكنكم إخباري ما إذا كانت الإقامة مع عائلة مضيفة مشمولة في الرسوم؟ أتطلع إلى ردكم.\nمع خالص التحية،\nزيد المنصور"
        ),
      ],
      tipsAr: ["استعمل السؤال غير المباشر المهذب: Could you tell me if... واختم بـ Yours sincerely."],
    },
    {
      id: "essay-p4prep-u4",
      unitNumber: 4,
      lessonId: "p4prep-u4-l2",
      titleAr: "إنشاء الوحدة 4: إيجابيات وسلبيات سنة الفجوة (The Gap Year)",
      titleEn: "Advantages and Disadvantages of Taking a Gap Year",
      teacherCredit: "نموذج الرابع الإعدادي — الوحدة الرابعة",
      paragraphs: [
        p(
          "Taking a gap year between secondary school and university has become very popular. On the positive side, students can work to earn money for tuition, volunteer in charities, or travel abroad to learn new languages and become more independent.",
          "أصبح أخذ سنة استراحة (Gap Year) بين الثانوية والجامعة أمراً شائعاً جداً. فمن الناحية الإيجابية، يمكن للطلبة العمل لكسب المال للرسوم الجامعية، أو التطوع في الجمعيات الخيرية، أو السفر للخارج لتعلم لغات جديدة واكتساب الاستقلالية."
        ),
        p(
          "However, there are some disadvantages. Some students lose their study habits after a year away from books, and travelling can be expensive. Overall, if planned carefully with clear goals, a gap year is a valuable life experience.",
          "غير أن هناك بعض السلبيات؛ فقد يفقد بعض الطلبة عاداتهم الدراسية بعد سنة من الابتعاد عن الكتب، كما قد يكون السفر مكلفاً. وبشكل عام، إذا خُطط لها بعناية وبأهداف واضحة، فإن سنة الاستراحة تجربة حياتية قيّمة."
        ),
      ],
      tipsAr: ["وازن بين المميزات (On the positive side) والسلبيات (However) ثم أعطِ خلاصة."],
    },
  ],
  passagesAndStories: [
    {
      id: "ps-p4prep-treasure",
      kind: "literature",
      unitNumber: 8,
      lessonId: "p4prep-u8-l3",
      titleAr: "الأدب المقرر (1): جزيرة الكنز (Treasure Island — R.L. Stevenson)",
      titleEn: "Literature Focus: Treasure Island",
      teacherCredit: "ملخص الرواية + الترجمة + 20 سؤالاً وجواباً حرفياً للرابع الإعدادي",
      paragraphs: [
        p(
          "Treasure Island by Robert Louis Stevenson (1883) tells the thrilling adventure of young Jim Hawkins. After an old pirate, Billy Bones, dies at the Admiral Benbow Inn leaving behind a treasure map, Jim shows the map to Squire Trelawney and Dr. Livesey. They charter a ship, the Hispaniola, under Captain Smollett to find Captain Flint's buried gold.",
          "تروي رواية «جزيرة الكنز» لروبرت لويس ستيفنسون (1883) المغامرة المشوقة للفتى جيم هوكينز. بعد موت القرصان العجوز بيلي بونز في نزل أدميرال بنبو تاركاً وراءه خريطة كنز، يُري جيم الخريطة للوجيه تريلاوني والدكتور ليفسي. فيستأجران سفينة «هسبانيولا» بقيادة القبطان سموليت للبحث عن ذهب القبطان فلينت المدفون."
        ),
        p(
          "However, the ship's one-legged cook, Long John Silver, is actually the leader of a mutiny! Overhearing their plot from inside an apple barrel, Jim warns his friends. On the island, Jim meets Ben Gunn, a marooned sailor who had already moved the treasure to a cave. After fierce battles, Jim's friends defeat the pirates, rescue the gold, and sail safely home.",
          "غير أن الطباخ ذا الساق الواحدة «لونغ جون سيلفر» هو في الحقيقة قائد التمرد! ويسمع جيم مؤامرتهم وهو مختبئ داخل برميل التفاح فيحذر أصدقاءه. وفي الجزيرة يلتقي جيم بالبحار المنبوذ بن غان الذي كان قد نقل الكنز إلى كهف. وبعد معارك شرسة، يهزم أصدقاء جيم القراصنة ويستعيدون الذهب ويعودون للوطن بسلام."
        ),
      ],
      bookletQAs: [
        qa("Who wrote Treasure Island and when?", "من كتب جزيرة الكنز ومتى؟", "Robert Louis Stevenson in 1883.", "روبرت لويس ستيفنسون عام 1883."),
        qa("Who is the young hero and narrator?", "من هو البطل الشاب والراوي؟", "Jim Hawkins.", "جيم هوكينز."),
        qa("Where did Jim Hawkins's family work?", "أين كانت تعمل عائلة جيم؟", "At the Admiral Benbow Inn.", "في نزل أدميرال بنبو."),
        qa("What did Jim find in Billy Bones's sea chest?", "ماذا وجد جيم في صندوق بيلي بونز؟", "A treasure map showing Captain Flint's buried gold.", "خريطة الكنز المدفون."),
        qa("Who financed and joined the voyage with Jim?", "من موّل ورافق الرحلة مع جيم؟", "Squire Trelawney and Dr. Livesey.", "الوجيه تريلاوني والدكتور ليفسي."),
        qa("What was the name of their ship and its captain?", "ما اسم السفينة وقبطانها؟", "The Hispaniola; Captain Smollett.", "سفينة هسبانيولا؛ القبطان سموليت."),
        qa("Who is the main antagonist (villain) of the story?", "من هو الخصم الرئيسي في القصة؟", "Long John Silver, the one-legged ship's cook.", "لونغ جون سيلفر، طباخ السفينة ذو الساق الواحدة."),
        qa("How did Jim discover Long John Silver's mutiny plot?", "كيف اكتشف جيم مؤامرة التمرد؟", "While hiding inside an apple barrel on deck.", "أثناء اختبائه داخل برميل تفاح على سطح السفينة."),
        qa("Who was Ben Gunn?", "من هو بن غان؟", "A marooned sailor left on the island for three years who helped Jim.", "بحار منبوذ تُرك على الجزيرة لثلاث سنوات وساعد جيم."),
        qa("Where had Ben Gunn hidden the treasure?", "أين خبأ بن غان الكنز؟", "In a cave.", "في كهف."),
        qa("What did Long John Silver keep on his shoulder?", "ماذا كان يحمل لونغ جون سيلفر على كتفه؟", "A parrot named Captain Flint.", "ببغاء يُدعى القبطان فلينت."),
        qa("What happened to Long John Silver at the end?", "ماذا حدث لسيلفر في النهاية؟", "He escaped at a port with a bag of gold coins and was never seen again.", "هرب في أحد الموانئ بكيس من الذهب ولم يُرَ مجدداً."),
        qa("How did the good men survive the island battles?", "كيف نجا الطيبون في معارك الجزيرة؟", "By teamwork, courage, and defending the wooden stockade.", "بالعمل الجماعي والشجاعة والدفاع عن الحصن الخشبي."),
        qa("What does 'mutiny' mean?", "ماذا تعني كلمة 'mutiny'؟", "A rebellion by sailors against their ship's captain.", "تمرد البحارة ضد قبطان السفينة."),
        qa("True or False: Captain Smollett was the leader of the pirates.", "صح أم خطأ: كان القبطان سموليت زعيم القراصنة.", "False. Long John Silver led the pirates.", "خطأ. لونغ جون سيلفر هو الزعيم."),
        qa("True or False: Jim overheard the pirates while sitting in an apple barrel.", "صح أم خطأ: سمع جيم القراصنة وهو داخل برميل تفاح.", "True.", "صح."),
        qa("True or False: The treasure was still buried under the tree when the pirates dug.", "صح أم خطأ: كان الكنز لا يزال مدفوناً تحت الشجرة.", "False. Ben Gunn had already moved it to a cave.", "خطأ. نقله بن غان مسبقاً إلى كهف."),
        qa("True or False: Jim showed great bravery throughout the voyage.", "صح أم خطأ: أظهر جيم شجاعة كبيرة خلال الرحلة.", "True.", "صح."),
        qa("Complete: The old pirate who died at the inn was ........ .", "أكمل: القرصان العجوز الذي مات بالنزل هو ........ .", "Billy Bones.", "بيلي بونز."),
        qa("What is the main theme of Treasure Island?", "ما الفكرة الرئيسية للرواية؟", "Greed destroys people, while loyalty, courage, and wisdom bring success.", "الجشع يدمر أصحابه، بينما الولاء والشجاعة والحكمة تجلب النجاح."),
      ],
    },
    {
      id: "ps-p4prep-80days",
      kind: "literature",
      unitNumber: 8,
      lessonId: "p4prep-u8-l4",
      titleAr: "الأدب المقرر (2): حول العالم في 80 يوماً (Around the World in 80 Days)",
      titleEn: "Literature Focus: Around the World in 80 Days",
      teacherCredit: "ملخص الرواية + الترجمة + 20 سؤالاً وجواباً حرفياً للرابع الإعدادي",
      paragraphs: [
        p(
          "Jules Verne's classic adventure novel Around the World in 80 Days (1872) follows Phileas Fogg, a wealthy, punctual London gentleman, who bets £20,000 at the Reform Club that he can travel around the entire globe in 80 days. Accompanied by his loyal French valet, Jean Passepartout, Fogg sets off by train and steamship.",
          "تتبع رواية المغامرة الكلاسيكية لجول فيرن «حول العالم في 80 يوماً» (1872) قصة فيلياس فوغ، وهو رجل لندني ثري ودقيق المواعيد، يراهن بمبلغ 20,000 جنيه إسترليني في نادي الإصلاح على قدرته على الدوران حول الأرض في 80 يوماً. وينطلق فوغ برفقة خادمه الفرنسي الوفي جان باسبارتو بالقطار والباخرة."
        ),
        p(
          "Along the way, Detective Fix chases Fogg, mistakenly suspecting he robbed the Bank of England. In India, Fogg bravely rescues a young widow, Aouda, and brings her along. Despite storms, broken train tracks, and delays—even travelling on an elephant and a wind-sled—Fogg reaches London thinking he is five minutes late, only to discover he gained a whole day by crossing the International Date Line eastward, winning the wager on time!",
          "وخلال الرحلة، يطاردهم المحقق فيكس ظناً منه خطأً أن فوغ سرق مصرف إنجلترا. وفي الهند، ينقذ فوغ بشجاعة أرملة شابة تُدعى أودا ويصحبها معه. ورغم العواصف وانقطاع السكك والتأخيرات — وحتى الركوب على فيل وزلاجة شراعية — يصل فوغ إلى لندن ظاناً أنه تأخر خمس دقائق، ليكتشف أنه ربح يوماً كاملاً بعبوره خط التاريخ الدولي شرقاً، فيفوز بالرهان في الموعد!"
        ),
      ],
      bookletQAs: [
        qa("Who wrote Around the World in 80 Days?", "من كتب حول العالم في 80 يوماً؟", "Jules Verne.", "جول فيرن."),
        qa("Who is the protagonist?", "من هو بطل الرواية؟", "Phileas Fogg.", "فيلياس فوغ."),
        qa("How much money did Phileas Fogg bet?", "كم بلغت قيمة رهان فيلياس فوغ؟", "£20,000 (twenty thousand pounds).", "20,000 جنيه إسترليني."),
        qa("Where did Fogg make the wager?", "أين عقد فوغ الرهان؟", "At the Reform Club in London.", "في نادي الإصلاح في لندن."),
        qa("Who was Phileas Fogg's servant / valet?", "من كان خادم فيلياس فوغ المرافق له؟", "Jean Passepartout (a Frenchman).", "جان باسبارتو."),
        qa("Who was Detective Fix, and why did he chase Fogg?", "من هو المحقق فيكس ولماذا طارد فوغ؟", "A British police detective who mistakenly thought Fogg robbed the Bank of England.", "محقق شرطة ظن خطأً أن فوغ سرق بنك إنجلترا."),
        qa("Who did Fogg and Passepartout rescue in India?", "من أنقذ فوغ وباسبارتو في الهند؟", "A young Indian woman named Aouda.", "امرأة شابة تُدعى أودا."),
        qa("What unusual transport did Fogg hire in India when the railway ended?", "ما وسيلة النقل غير المعتادة التي استأجرها في الهند؟", "An elephant (Kiouni).", "فيلاً."),
        qa("In which direction did Fogg travel around the world?", "في أي اتجاه سافر فوغ حول العالم؟", "Eastward (towards the east).", "شرقاً (نحو الشرق)."),
        qa("Why did Fogg think he had lost the bet when he reached London?", "لماذا ظن فوغ أنه خسر الرهان عند وصوله لندن؟", "Because Detective Fix arrested him in Liverpool, delaying him slightly.", "لأن المحقق فيكس ألقى القبض عليه في ليفربول مما أخره قليلاً."),
        qa("How did Fogg actually win the bet on the 80th day?", "كيف ربح فوغ الرهان فعلياً في اليوم الثمانين؟", "By travelling eastward, he crossed the International Date Line and gained an extra day (24 hours).", "بسفره شرقاً عبر خط التاريخ الدولي فكسب يوماً كاملاً."),
        qa("Who realized the correct date in London?", "من اكتشف التاريخ الصحيح في لندن؟", "Passepartout, when he went to arrange Fogg's wedding for Monday and learned it was Sunday.", "باسبارتو."),
        qa("What happened between Phileas Fogg and Aouda at the end?", "ماذا حدث بين فوغ وأودا في النهاية؟", "They fell in love and got married.", "تحابا وتزوجا."),
        qa("Describe Phileas Fogg's personality.", "صف شخصية فيلياس فوغ.", "Calm, punctual, generous, brave, and determined.", "هادئ، دقيق المواعيد، كريم، شجاع، وعازم."),
        qa("True or False: Phileas Fogg travelled westward around the world.", "صح أم خطأ: سافر فوغ غرباً حول العالم.", "False. He travelled eastward.", "خطأ. سافر شرقاً."),
        qa("True or False: Detective Fix arrested Fogg in Liverpool.", "صح أم خطأ: اعتقل فيكس فوغ في ليفربول.", "True.", "صح."),
        qa("True or False: Fogg actually robbed the Bank of England.", "صح أم خطأ: فوغ سرق مصرف إنجلترا حقاً.", "False. The real robber had already been caught.", "خطأ. أُلقي القبض على السارق الحقيقي."),
        qa("True or False: Fogg arrived back at the Reform Club just seconds before the deadline.", "صح أم خطأ: وصل فوغ للنادي قبل انتهاء المهلة بلحظات.", "True.", "صح."),
        qa("Complete: Fogg crossed the Pacific and Atlantic Oceans mainly by ........ .", "أكمل: عبر فوغ المحيطين غالباً على متن ........ .", "steamships.", "البواخر البخارية."),
        qa("What is the key scientific fact behind the ending?", "ما الحقيقة العلمية وراء نهاية الرواية؟", "Crossing time zones eastward gains one calendar day at the International Date Line.", "عبور المناطق الزمنية شرقاً يربح يوماً تقويمياً عند خط التاريخ الدولي."),
      ],
    },
  ],
  activityUnits: Array.from({ length: 8 }, (_, idx) => {
    const u = idx + 1;
    const items = [
      [exItem("More people (learn / are learning) coding these days.", "are learning", "تغير متزايد الآن."), exItem("Can you tell me where (is the library / the library is)?", "the library is", "السؤال غير المباشر يقدم الفاعل.")],
      [exItem("Could you (borrow / lend) me your dictionary?", "lend", "وجود مفعول به me -> lend."), exItem("After they (finished / had finished), they left.", "had finished", "الحدث الأقدم -> ماضٍ تام.")],
      [exItem("She has (been / gone) to Paris twice.", "been", "زارت وعادت -> been."), exItem("........ Pacific Ocean is huge.", "The", "المحيطات تأخذ The.")],
      [exItem("Both Ali and Omar (is / are) ready.", "are", "Both تأخذ جمع."), exItem("Neither Ali nor Sami (was / were) late.", "was", "يتبع الفاعل الأقرب.")],
      [exItem("This time tomorrow, I (will be flying / fly) to Dubai.", "will be flying", "مستقبل مستمر."), exItem("I had my room (paint / painted).", "painted", "السببية بـ V3.")],
      [exItem("You (mustn't / needn't) dive in shallow water.", "mustn't", "منع خطير."), exItem("Calcium keeps bones ........ .", "strong", "الكالسيوم يقوي العظام.")],
      [exItem("'I am tired,' Ali said. -> Ali said he (is / was) tired.", "was", "الكلام المنقول يحول الزمن للماضي.")],
      [exItem("Fogg gained a day by travelling (east / west).", "east", "شرقاً.")],
    ][idx];
    return {
      id: `ab-p4prep-u${u}`,
      unitNumber: u,
      titleAr: `حل نشاط الوحدة ${u} — الرابع الإعدادي`,
      titleEn: `Unit ${u} Activity Book Solutions`,
      exercises: [{ id: `ab-p4prep-u${u}-ex1`, lessonRef: `Unit ${u}`, pageRef: `AB Unit ${u}`, titleEn: `Unit ${u} Practice`, titleAr: `تمارين الوحدة ${u}`, items }],
    };
  }),
};

const prep5Base = {
  gradeId: "fifth-preparatory",
  essays: [
    {
      id: "essay-p5prep-u1",
      unitNumber: 1,
      lessonId: "p5prep-u1-l1",
      titleAr: "إنشاء الوحدة 1: وصف شهر رمضان أو مهرجان في العراق",
      titleEn: "Ramadan Traditions & Festivals in Iraq",
      teacherCredit: "نموذج الخامس الإعدادي المعتمد",
      paragraphs: [
        p(
          "Ramadan is the holiest month in the Islamic calendar and is celebrated across Iraq with deep spirituality and joy. During the day, Muslims fast from dawn until sunset, praying and reading the Holy Quran.",
          "رمضان هو أقدس شهر في التقويم الهجري ويُحتفى به في عموم العراق بروحانية وبهجة عميقة. وخلال النهار، يصوم المسلمون من الفجر حتى الغروب، ويصلون ويقرؤون القرآن الكريم."
        ),
        p(
          "At sunset, families gather happily for Iftar with dates, soup, and traditional dishes. After evening prayers, streets and cafés stay lively until late at night with friends playing traditional games like Mheibes and helping the poor.",
          "وعند الغروب، تجتمع العائلات بسعادة على الإفطار بالتمر والشوربة والأطباق التقليدية. وبعد صلاة التراويح، تبقى الشوارع والمقاهي نابضة بالحياة حتى وقت متأخر مع لعب المحيبس ومساعدة الفقراء."
        ),
      ],
      tipsAr: ["استخدم المضارع البسيط لوصف العادات السنوية والتقاليد."],
    },
    {
      id: "essay-p5prep-u4",
      unitNumber: 4,
      lessonId: "p5prep-u4-l2",
      titleAr: "إنشاء الوحدة 4: كتابة قصة عن حدث مميز (A Special Event)",
      titleEn: "Write a story about a special event in your life",
      teacherCredit: "نموذج الخامس الإعدادي — الوحدة الرابعة",
      paragraphs: [
        p(
          "Last year, our school organised a huge science and art exhibition, which was a truly memorable event for me. For weeks, my classmates and I worked hard building a solar-powered model car.",
          "في العام الماضي، نظمت مدرستنا معرضاً ضخماً للعلوم والفنون، وكان حدثاً لا يُنسى بالنسبة لي. ولأسابيع، عملت أنا وزملائي بجد لبناء نموذج سيارة تعمل بالطاقة الشمسية."
        ),
        p(
          "On the day of the exhibition, the hall was crowded with parents and teachers. When the judges tested our project and announced we had won first prize, I felt so proud and excited that I will never forget that day!",
          "في يوم المعرض، امتلأت القاعة بالآباء والمعلمين. وعندما اختبر الحكام مشروعنا وأعلنوا فوزنا بالجائزة الأولى، شعرت بفخر وحماس كبيرين ولن أنسى ذلك اليوم أبداً!"
        ),
      ],
      tipsAr: ["صف الحدث والزمان والمكان والمشاعر باستخدام أزمنة الماضي."],
    },
  ],
  passagesAndStories: [
    {
      id: "ps-p5prep-little-women",
      kind: "literature",
      unitNumber: 8,
      lessonId: "p5prep-u8-l3",
      titleAr: "الأدب المقرر (1): نساء صغيرات (Little Women — Louisa May Alcott)",
      titleEn: "Literature Focus: Little Women",
      teacherCredit: "ملخص الرواية + الترجمة + 20 سؤالاً وجواباً حرفياً للخامس الإعدادي",
      paragraphs: [
        p(
          "Louisa May Alcott's beloved novel Little Women (1868) tells the heartwarming story of the four March sisters—Meg, Jo, Beth, and Amy—growing up in Massachusetts during the American Civil War while their father serves as an army chaplain.",
          "تروي رواية لويزا ماي ألكوت المحبوبة «نساء صغيرات» (1868) القصة الدافئة لأخوات مارش الأربع — ميغ، جو، بيث، وإيمي — وهن يكبرن في ماساتشوستس خلال الحرب الأهلية الأمريكية بينما يخدم والدهن في الجيش."
        ),
        p(
          "Despite financial hardship, their loving mother, Marmee, teaches them kindness, generosity, and self-reliance. Each sister has a distinct dream: sensible Meg wants a happy home, independent Jo dreams of becoming a famous writer, gentle Beth loves music, and artistic Amy longs to be a great painter. Together with their wealthy neighbour Laurie, they face illness, sacrifice, and adulthood with enduring sisterly love.",
          "ورغم الصعوبات المالية، تعلّمهن والدتهن الحنونة «مارمي» الطيبة والكرم والاعتماد على النفس. ولكل أخت حلمها الخاص: فميغ العاقلة تريد بيتاً سعيداً، وجو المستقلة تحلم أن تصبح كاتبة مشهورة، وبيث اللطيفة تعشق الموسيقى، وإيمي الفنية تطمح لأن تكون رسامة عظيمة. ومع جارهن الثري لوري، يواجهن المرض والتضحية والنضج بمحبة أخوية لا تنكسر."
        ),
      ],
      bookletQAs: [
        qa("Who wrote Little Women and when was it published?", "من كتبت نساء صغيرات ومتى نُشرت؟", "Louisa May Alcott in 1868.", "لويزا ماي ألكوت عام 1868."),
        qa("Who are the four March sisters from oldest to youngest?", "من هن أخوات مارش الأربع من الكبرى للصغرى؟", "Meg, Jo, Beth, and Amy.", "ميغ، جو، بيث، وإيمي."),
        qa("During which historical war is the story set?", "في أي حرب تاريخية تدور أحداث القصة؟", "The American Civil War.", "الحرب الأهلية الأمريكية."),
        qa("What is the sisters' mother called?", "بماذا ينادي الأخوات والدتهن؟", "Marmee.", "مارمي."),
        qa("Which sister is a tomboy and dreams of becoming a famous writer?", "أي أخت تحلم أن تصبح كاتبة مشهورة؟", "Jo March.", "جو مارش."),
        qa("Which sister loves playing the piano and is shy and gentle?", "أي أخت تحب العزف على البيانو وتتسم بالخجل واللطف؟", "Beth March.", "بيث مارش."),
        qa("What is Amy's artistic ambition?", "ما طموح إيمي الفني؟", "To become a famous painter/artist.", "أن تصبح رسامة مشهورة."),
        qa("What does Meg value most?", "ما أكثر ما تقدره ميغ؟", "Beauty, family happiness, and eventually a warm home with John Brooke.", "الجمال وسعادة الأسرة والبيت الدافئ."),
        qa("Who is their rich next-door neighbour who becomes Jo's best friend?", "من جارهم الثري الذي يصبح صديق جو المقرب؟", "Laurie (Theodore Laurence).", "لوري."),
        qa("How did the March girls show generosity on Christmas morning?", "كيف أظهرت الفتيات الكرم صباح عيد الميلاد؟", "They gave their own Christmas breakfast to the poor Hummel family.", "قدمن فطور عيد الميلاد الخاص بهن لعائلة هامل الفقيرة."),
        qa("Why did Jo cut and sell her long hair?", "لماذا قصت جو وباعت شعرها الطويل؟", "To raise money for Marmee to travel and nurse their sick father in Washington.", "لتوفير المال لسفر والدتهن ورعاية أبيهن المريض."),
        qa("What tragic event happens to Beth?", "ما الحدث المأساوي الذي يصيب بيث؟", "She catches scarlet fever from the Hummel baby, grows weak, and eventually passes away.", "تُصاب بالحمى القرمزية وتضعف ثم تتوفى لاحقاً."),
        qa("How does Jo's writing career end?", "كيف تنتهي مسيرة جو في الكتابة؟", "She writes a heartfelt novel about her sisters that becomes a great success.", "تكتب رواية صادقة عن أخواتها تحقق نجاحاً كبيراً."),
        qa("True or False: All four March sisters had identical personalities.", "صح أم خطأ: كانت شخصيات الأخوات الأربع متطابقة.", "False. Each had a distinct personality and talent.", "خطأ. لكل منهن شخصيتها وموهبتها."),
        qa("True or False: Jo cut her hair to buy herself a silk dress.", "صح أم خطأ: قصت جو شعرها لتشتري فستاناً حريرياً لنفسها.", "False. To help her sick father.", "خطأ. لمساعدة والدها المريض."),
        qa("True or False: Mr. Laurence gave Beth his granddaughter's piano as a gift.", "صح أم خطأ: أهدى السيد لورنس بيث بيانو.", "True.", "صح."),
        qa("True or False: Amy travelled to Europe with Aunt March.", "صح أم خطأ: سافرت إيمي إلى أوروبا مع العمة مارش.", "True.", "صح."),
        qa("Complete: The family surname of the four sisters is ........ .", "أكمل: لقب عائلة الأخوات الأربع هو ........ .", "March.", "مارش."),
        qa("Complete: Jo later opens a ........ for boys with Professor Bhaer.", "أكمل: تفتح جو لاحقاً ........ للأولاد.", "school (Plumfield).", "مدرسة."),
        qa("What are the central themes of Little Women?", "ما المواضيع الرئيسية في نساء صغيرات؟", "Family love, sacrifice, ambition, and growing from childhood into responsible adulthood.", "حب العائلة والتضحية والطموح والنضج."),
      ],
    },
    {
      id: "ps-p5prep-tempest",
      kind: "literature",
      unitNumber: 8,
      lessonId: "p5prep-u8-l4",
      titleAr: "الأدب المقرر (2): مسرحية العاصفة (The Tempest — William Shakespeare)",
      titleEn: "Literature Focus: The Tempest",
      teacherCredit: "ملخص المسرحية + الترجمة + 20 سؤالاً وجواباً حرفياً للخامس الإعدادي",
      paragraphs: [
        p(
          "The Tempest (1611) is one of William Shakespeare's final plays. Prospero, the rightful Duke of Milan, was betrayed twelve years ago by his brother Antonio and King Alonso of Naples, who set him and his young daughter Miranda adrift at sea. They survived on a remote island where Prospero mastered magic and commanded the airy spirit Ariel and the savage creature Caliban.",
          "«العاصفة» (1611) هي إحدى آخر مسرحيات وليم شكسبير. فقد تعرض بروسبيرو، دوق ميلانو الشرعي، للخيانة قبل اثني عشر عاماً على يد أخيه أنطونيو والملك ألونسو ملك نابولي، اللذين ألقياه مع ابنته الصغيرة ميراندا في قارب وسط البحر. ونجوا على جزيرة نائية حيث أتقن بروسبيرو السحر وأخضع الروح الهوائية أرييل والمخلوق المتوحش كاليبان."
        ),
        p(
          "When his enemies sail near the island, Prospero raises a magical storm (tempest) to shipwreck them safely on shore. King Alonso's son, Prince Ferdinand, meets Miranda and they fall deeply in love. Instead of taking cruel revenge, Prospero chooses forgiveness, restores his dukedom, frees Ariel, and breaks his magic staff before sailing home to Milan.",
          "وعندما يبحر أعداؤه قرب الجزيرة، يثير بروسبيرو عاصفة سحرية تجنح بسفينتهم إلى الشاطئ دون أذى. فيلتقي الأمير فرديناند ابن الملك ألونسو بميراندا ويقعان في حب عميق. وبدلاً من الانتقام القاسي، يختار بروسبيرو التسامح والمغفرة، ويستعيد دوقيته، ويحرر أرييل، ويكسر عصاه السحرية قبل الإبحار عائداً إلى ميلانو."
        ),
      ],
      bookletQAs: [
        qa("Who wrote The Tempest?", "من كتب مسرحية العاصفة؟", "William Shakespeare.", "وليم شكسبير."),
        qa("Who is Prospero?", "من هو بروسبيرو؟", "The rightful Duke of Milan and a wise magician living on an island.", "دوق ميلانو الشرعي وساحر حكيم يعيش على جزيرة."),
        qa("Who betrayed Prospero and stole his dukedom?", "من خان بروسبيرو وسرق دوقيته؟", "His brother Antonio, helped by King Alonso of Naples.", "أخوه أنطونيو بمساعدة الملك ألونسو."),
        qa("Who is Miranda?", "من هي ميراندا؟", "Prospero's kind and innocent daughter who grew up on the island.", "ابنة بروسبيرو الطيبة التي نشأت في الجزيرة."),
        qa("How long had Prospero and Miranda lived on the island?", "كم سنة عاش بروسبيرو وميراندا في الجزيرة؟", "Twelve years.", "اثني عشر عاماً."),
        qa("Who helped Prospero and Miranda survive at sea twelve years earlier?", "من ساعدهما على النجاة في البحر؟", "Gonzalo, a kind old councillor who secretly put food, water, and Prospero's books in the boat.", "غونزالو، المستشار الطيب الذي وضع لهما طعاماً وكتباً سراً."),
        qa("Who is Ariel?", "من هو أرييل؟", "An airy, swift spirit who serves Prospero in exchange for eventual freedom.", "روح هوائية سريعة تخدم بروسبيرو مقابل حريتها لاحقاً."),
        qa("Who is Caliban?", "من هو كاليبان؟", "The resentful, rough native inhabitant of the island forced to serve Prospero.", "ساكن الجزيرة الفظ الناقم الذي يخدم بروسبيرو."),
        qa("Why did Prospero create the magical storm (tempest)?", "لماذا أحدث بروسبيرو العاصفة السحرية؟", "To bring his enemies onto the island so they would feel remorse and return his dukedom.", "ليجلب أعداءه إلى الجزيرة ليشعروا بالندم ويعيدوا دوقيته."),
        qa("Did anyone drown in the shipwreck?", "هل غرق أحد في تحطم السفينة؟", "No; Prospero instructed Ariel to keep everyone safe.", "لا، أمر بروسبيرو أرييل بحماية الجميع."),
        qa("Who is Ferdinand?", "من هو فرديناند؟", "King Alonso's noble son who falls in love with Miranda.", "الأمير فرديناند ابن الملك ألونسو، الذي يقع بحب ميراندا."),
        qa("What hard task did Prospero give Ferdinand to test his love?", "ما العمل الشاق الذي كلف به بروسبيرو فرديناند؟", "Carrying and piling heavy logs of wood.", "حمل وتكديس جذوع الخشب الثقيلة."),
        qa("What choice does Prospero make when his enemies are at his mercy?", "ماذا يختار بروسبيرو عندما يصبح أعداؤه تحت رحمته؟", "He chooses mercy and forgiveness rather than revenge.", "يختار الرحمة والتسامح بدلاً من الانتقام."),
        qa("What does Prospero do to Ariel and his magic at the end?", "ماذا يفعل بروسبيرو بأرييل وبسحره في النهاية؟", "He sets Ariel free and breaks his magic staff / drowns his book.", "يحرر أرييل ويكسر عصاه السحرية ويغرق كتابه."),
        qa("True or False: Antonio was Prospero's loyal friend.", "صح أم خطأ: كان أنطونيو صديقاً وفياً لبروسبيرو.", "False. He was Prospero's treacherous brother.", "خطأ. كان أخاه الخائن."),
        qa("True or False: Miranda had seen many young men before Ferdinand.", "صح أم خطأ: رأت ميراندا شباناً كثيرين قبل فرديناند.", "False. She had seen only her father and Caliban.", "خطأ. لم ترَ سوى أبيها وكاليبان."),
        qa("True or False: Prospero forgives Antonio and Alonso.", "صح أم خطأ: يسامح بروسبيرو أنطونيو وألونسو.", "True.", "صح."),
        qa("True or False: Prospero stays on the island forever.", "صح أم خطأ: يبقى بروسبيرو على الجزيرة للأبد.", "False. He returns to Milan.", "خطأ. يعود إلى ميلانو."),
        qa("Complete: The word 'tempest' means a violent ........ .", "أكمل: تعني كلمة 'tempest' ........ عنيفة.", "storm.", "عاصفة."),
        qa("What is the famous moral quote from Prospero about forgiveness?", "ما الحكمة الشهيرة لبروسبيرو عن التسامح؟", "'The rarer action is in virtue than in vengeance.'", "«العمل الأسمى يكمن في الفضيلة والتسامح لا في الانتقام.»"),
      ],
    },
  ],
  activityUnits: Array.from({ length: 8 }, (_, idx) => {
    const u = idx + 1;
    const items = [
      [exItem("We (are celebrating / celebrate) Eid every year.", "celebrate", "عادة سنوية -> مضارع بسيط."), exItem("A well-known singer ->", "compound adjective", "صفة مركبة.")],
      [exItem("It was (so / such) a hot day that we stayed inside.", "such", "وجود اسم موصوف مفرد (a hot day) -> such."), exItem("He (must / can't) be at home; his car is gone.", "can't", "استنتاج منفي مؤكد.")],
      [exItem("Unless you hurry, you (will / would) miss the bus.", "will", "Unless + مضارع -> حالة أولى."), exItem("The Arabian Oryx was saved by conservation.", "المها العربي", "قطعة الوحدة 3.")],
      [exItem("When telling a story, use sequencing words like First, Then, Finally.", "أدوات التسلسل القصصي", "كتابة الحدث المميز.")],
      [exItem("I wish I (had / didn't have) more free time now.", "had", "تمني في الحاضر بالماضي البسيط."), exItem("You (mustn't / don't have to) park here; it's illegal.", "mustn't", "منع قانوني.")],
      [exItem("The news (is broadcast / broadcasts) at 9 p.m.", "is broadcast", "مبني للمجهول مضارع."), exItem("He asked me where I (lived / live).", "lived", "سؤال منقول.")],
      [exItem("If she had arrived earlier, she (would have seen / would see) him.", "would have seen", "شرطية ثالثة."), exItem("Turn (off / of) the lights.", "off", "فعل مركب.")],
      [exItem("Prospero chose (forgiveness / revenge) at the end.", "forgiveness", "التسامح.")],
    ][idx];
    return {
      id: `ab-p5prep-u${u}`,
      unitNumber: u,
      titleAr: `حل نشاط الوحدة ${u} — الخامس الإعدادي`,
      titleEn: `Unit ${u} Activity Book Solutions`,
      exercises: [{ id: `ab-p5prep-u${u}-ex1`, lessonRef: `Unit ${u}`, pageRef: `AB Unit ${u}`, titleEn: `Unit ${u} Practice`, titleAr: `تمارين الوحدة ${u}`, items }],
    };
  }),
};

export const prep4Resources = {
  ...prep4Base,
  essays: [...prep4Base.essays, ...prep4Extra.essays],
  passagesAndStories: [...prep4Base.passagesAndStories, ...prep4Extra.passagesAndStories],
  activityUnits: prep4Base.activityUnits.map((au) => {
    const extraItems = prep4Extra.activityExercisesByUnit[au.unitNumber] ?? [];
    if (!extraItems.length) return au;
    return {
      ...au,
      exercises: [
        ...au.exercises,
        {
          id: `${au.id}-ex2`,
          lessonRef: `Unit ${au.unitNumber} Comprehensive Drills`,
          pageRef: `AB Unit ${au.unitNumber} (Full)`,
          titleEn: `Unit ${au.unitNumber} Grammar, Vocab & Literature`,
          titleAr: `تمارين القواعد والمفردات والأدب للوحدة ${au.unitNumber}`,
          items: extraItems,
        },
      ],
    };
  }),
};

export const prep5Resources = {
  ...prep5Base,
  essays: [...prep5Base.essays, ...prep5Extra.essays],
  passagesAndStories: [...prep5Base.passagesAndStories, ...prep5Extra.passagesAndStories],
  activityUnits: prep5Base.activityUnits.map((au) => {
    const extraItems = prep5Extra.activityExercisesByUnit[au.unitNumber] ?? [];
    if (!extraItems.length) return au;
    return {
      ...au,
      exercises: [
        ...au.exercises,
        {
          id: `${au.id}-ex2`,
          lessonRef: `Unit ${au.unitNumber} Comprehensive Drills`,
          pageRef: `AB Unit ${au.unitNumber} (Full)`,
          titleEn: `Unit ${au.unitNumber} Grammar, Vocab & Literature`,
          titleAr: `تمارين القواعد والمفردات والأدب للوحدة ${au.unitNumber}`,
          items: extraItems,
        },
      ],
    };
  }),
};
