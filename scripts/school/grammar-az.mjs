import { mcq, tf, v, ex } from "./helpers.mjs";

export const grammarAZGrades = [
  {
    id: "english-grammar-az",
    stage: "comprehensive",
    nameAr: "موسوعة القواعد المدرسية (من الألف للياء)",
    nameEn: "Complete English Grammar A–Z",
    taglineAr: "مرجع شامل لكل مواضيع اللغة الإنجليزية المدرسية من الألف للياء: الأزمنة الـ12، أقسام الكلام، الأدوات، حروف الجر، الشرطيات، والتنقيط",
    units: [
      {
        unitNumber: 1,
        titleEn: "Unit 1: Parts of Speech, Pronouns, Articles & Plurals",
        titleAr: "الوحدة الأولى: أقسام الكلام، الضمائر، أدوات التعريف، والجمع",
        summary: "التعرف على أجزاء الكلام الثمانية، جدول الضمائر الكامل، استخدام (a / an / the)، وقواعد الجمع والإملاء.",
        lessons: [
          {
            id: "az-u1-l1",
            titleAr: "الدرس الأول: أقسام الكلام والضمائر وأدوات التعريف والتنكير (Parts of Speech & Articles)",
            titleEn: "Parts of Speech, Pronouns & Articles",
            grammar:
              "1. أقسام الكلام الثمانية (Parts of Speech):\n" +
              "• Noun (اسم): Ali, Baghdad, honesty. | Pronoun (ضمير): he, them, mine.\n" +
              "• Verb (فعل): write, is, become. | Adjective (صفة تصف الاسم): tall, blue, happy.\n" +
              "• Adverb (ظرف يصف الفعل أو الصفة): quickly, very, always. | Preposition (حرف جر): in, on, under, between.\n" +
              "• Conjunction (أداة ربط): and, but, because, although. | Interjection (أداة تعجب): Wow!, Oh!\n" +
              "2. أدوات التعريف والتنكير (a / an / the):\n" +
              "• a: قبل الاسم المفرد المعدود المبدوء بصوت صحيح (a book, a university لأن u تُنطق 'يو'!).\n" +
              "• an: قبل الاسم المفرد المعدود المبدوء بصوت علة (a, e, i, o, u) مثل (an apple, an hour لأن h صامتة!).\n" +
              "• the: للاسم المعرّف، الفريد (the sun, the sky)، الأنهار والبحار (the Tigris)، وصفة التفضيل (the best).",
            examples: [
              ex("Wait an hour before you eat.", "انتظر ساعة قبل أن تأكل.", "نستخدم an لأن حرف h في hour صامت وتلفظ 'آور'."),
              ex("He goes to a university in Baghdad.", "يذهب إلى جامعة في بغداد.", "نستخدم a لأن u في university تلفظ كصوت صحيح 'يو'."),
              ex("The Tigris River flows through Baghdad.", "نهر دجلة يمر عبر بغداد.", "أسماء الأنهار تأخذ the."),
            ],
            tips: [
              "القاعدة تعتمد على **الصوت** لا الحرف المكتوب! (an honest man / a European country).",
              "لا نضع أداة قبل أسماء الدول (ما عدا الجمع/المركب مثل the USA, the UK) ولا قبل الوجبات واللغات والألعاب الرياضية.",
            ],
            vocab: [
              v("Honest", "صادق / أمين", "أونيست"),
              v("University", "جامعة", "يونيڤيرسيتي"),
              v("Pronoun", "ضمير", "پروناون"),
              v("Conjunction", "أداة ربط", "كونجانكشن"),
              v("Singular", "مفرد", "سينگولار"),
              v("Plural", "جمع", "پلورال"),
            ],
            questions: [
              mcq("He is ........ honest man.", ["a", "an", "the", "x"], "an", "حرف h في honest صامت فتبدأ الكلمة بصوت علة وتأخذ an."),
              mcq("She studies at ........ university in Erbil.", ["a", "an", "the", "no article"], "a", "الحرف u هنا يلفظ كصوت صحيح (/j/) لذا نستخدم a."),
              mcq("We had ........ dinner at 8 o'clock.", ["a", "an", "the", "no article"], "no article", "قبل أسماء الوجبات اليومية الاعتيادية (breakfast, lunch, dinner) لا نضع أداة."),
              mcq("........ Nile is the longest river in Africa.", ["A", "An", "The", "No article"], "The", "أسماء الأنهار والبحار والمحيطات تسبق دائماً بـ The."),
              mcq("In 'The smart boy answered quickly', the word 'quickly' is an ........ .", ["adjective", "adverb", "noun", "verb"], "adverb", "الكلمة تصف كيفية الإجابة (الفعل answered) فهي ظرف (adverb)."),
              mcq("Give the book to ........, please.", ["she", "her", "hers", "herself"], "her", "بعد حرف الجر (to) نستخدم ضمير المفعول به (her)."),
              mcq("What is the plural of 'child'?", ["childs", "childes", "children", "childrens"], "children", "كلمة child جمعها شاذ هو children."),
              mcq("What is the plural of 'knife'?", ["knifes", "knives", "knifves", "knife"], "knives", "الاسم المنتهي بـ f أو fe تقلب فيه إلى ves عند الجمع -> knives."),
              mcq("That red bag is ........ .", ["my", "me", "mine", "I"], "mine", "ضمير التملك المستقل في نهاية الجملة هو mine."),
              mcq("He plays ........ football every Friday.", ["a", "an", "the", "no article"], "no article", "قبل أسماء الرياضات لا نضع أداة."),
              mcq("Which word is a conjunction?", ["under", "although", "quickly", "table"], "although", "although (على الرغم من) هي أداة ربط (conjunction)."),
              tf("We use 'an' before words starting with a vowel SOUND, like 'an hour'.", true, "صح، العبرة بالصوت الابتدائي وليس بالحرف المكتوب فقط."),
              tf("The plural of 'tooth' is 'tooths'.", false, "خطأ، tooth جمعها شاذ وهو teeth."),
            ],
          },
          {
            id: "az-u1-l2",
            titleAr: "الدرس الثاني: قواعد الإملاء، الأفعال الشاذة، والمقارنة والتفضيل",
            titleEn: "Spelling Rules, Irregular Verbs & Comparatives",
            grammar:
              "1. قواعد الإملاء الوزارية (عند إضافة -ing / -ed / -er / -est):\n" +
              "• الحرف الصامت (e) في النهاية: يُحذف عند إضافة ing/er/est (write -> writing, nice -> nicer)، ويُبقى عند إضافة ly فقط (safe -> safely) باستثناء true -> truly.\n" +
              "• مضاعفة الحرف الصحيح: إذا انتهى الفعل أو الصفة بحرف صحيح واحد مسبوق بحرف علة واحد (big -> bigger, stop -> stopped, swim -> swimming).\n" +
              "• قلب الحرف (y) إلى (i): إذا سبقه حرف صحيح (happy -> happier, study -> studied)، ولا يُقلب إذا سبقه علة (play -> played) أو مع ing (studying).\n" +
              "2. أشهر الأفعال الشاذة بالمدارس:\n" +
              "• go-went-gone | see-saw-seen | write-wrote-written | take-took-taken | speak-spoke-spoken | break-broke-broken | buy-bought-bought | catch-caught-caught | teach-taught-taught | bring-brought-brought | know-knew-known | fall-fell-fallen | feel-felt-felt.\n" +
              "3. المقارنة والتفضيل:\n" +
              "• مقطع واحد: er + than | the + est.\n" +
              "• مقطعين فأكثر: more/less + صفة + than | the most/least + صفة.\n" +
              "• الشواذ: good -> better -> best | bad -> worse -> worst | far -> farther -> farthest.",
            examples: [
              ex("Nadia is much happier today than she was yesterday.", "نادية أسعد اليوم مما كانت عليه أمس.", "قلبت y إلى i وأضيفت er."),
              ex("Who is the best player in the team?", "من هو أفضل لاعب في الفريق؟", "تفضيل شاذ من good."),
              ex("He stopped the car and got out.", "أوقف السيارة وترجل منها.", "ضوعف حرف p لأن قبله حرف علة واحد o."),
            ],
            tips: [
              "لا تُضاعف الحروف (w, x, y) أبداً عند الإضافة: snow -> snowing | fix -> fixed | play -> played.",
              "فرق إملائي مهم: (felt ماضي feel = شعر) بينما (fell ماضي fall = سقط)!",
            ],
            vocab: [
              v("Irregular", "شاذ / غير قياسي", "إريگيولار"),
              v("Double", "يُضاعف", "دبل"),
              v("Comparative", "مقارنة", "كومپاراتيف"),
              v("Superlative", "تفضيل", "سوپرلاتيف"),
              v("Syllable", "مقطع لفظي", "سيلابل"),
              v("Vowel", "حرف علة", "ڤاول"),
            ],
            questions: [
              mcq("What is the '-ing' form of 'swim'?", ["swiming", "swimming", "swimmng", "swimeing"], "swimming", "نضاعف الحرف الأخير m لأن قبله حرف علة واحد (i)."),
              mcq("What is the past form of 'study'?", ["studyed", "studied", "studying", "studid"], "studied", "يُقلب حرف y إلى i لأنه مسبوق بحرف صحيح d."),
              mcq("What is the past form of 'play'?", ["plaied", "played", "playyed", "plaid"], "played", "حرف y سبقه حرف علة (a) لذا لا يُقلب ونضيف ed مباشرة."),
              mcq("What is the past participle (V3) of 'speak'?", ["speaked", "spoke", "spoken", "speaking"], "spoken", "تصاريف الفعل speak هي: speak -> spoke -> spoken."),
              mcq("What is the past participle (V3) of 'take'?", ["took", "taken", "taked", "taking"], "taken", "تصاريف take هي: take -> took -> taken."),
              mcq("What is the past simple of 'catch'?", ["catched", "caught", "caughted", "cot"], "caught", "الفعل catch شاذ ماضيه وتصريفه الثالث caught."),
              mcq("What is the comparative form of 'bad'?", ["badder", "worse", "worst", "more bad"], "worse", "الصفة bad شاذة: مقارنتها worse وتفضيلها worst."),
              mcq("This exercise is ........ than the previous one.", ["easy", "easier", "easiest", "more easy"], "easier", "وجود than يدل على المقارنة، فتقلب y إلى i ونضيف er."),
              mcq("Health is the ........ important thing in life.", ["more", "most", "much", "many"], "most", "وجود the مع الصفة الطويلة important يتطلب most."),
              mcq("Which spelling is correct for 'make + ing'?", ["makeing", "making", "makking", "makin"], "making", "نحذف حرف e الصامت في النهاية عند إضافة ing."),
              mcq("What is the past simple of 'feel'?", ["fell", "felt", "feeled", "fallen"], "felt", "feel (يشعر) ماضيها felt، أما fall (يسقط) فماضيها fell."),
              mcq("The '-ing' form of 'lie' (يكذب/يستلقي) is ........ .", ["lieing", "lying", "liing", "lyeing"], "lying", "الأفعال المنتهية بـ ie تقلب إلى y عند إضافة ing مثل die->dying, lie->lying."),
              tf("We double the final letter 'w' in 'show' to make 'showwing'.", false, "خطأ، الحروف w, x, y لا تضاعف أبداً عند الإضافة."),
              tf("The superlative form of 'good' is 'the best'.", true, "صح، good -> better -> the best."),
            ],
          },
        ],
      },
      {
        unitNumber: 2,
        titleEn: "Unit 2: All 12 English Tenses Masterclass",
        titleAr: "الوحدة الثانية: الأزمنة الإنجليزية الـ 12 من الألف للياء",
        summary: "شرح متكامل لأزمنة المضارع الأربعة، الماضي الأربعة، والمستقبل الأربعة مع الدلائل والتمارين.",
        lessons: [
          {
            id: "az-u2-l1",
            titleAr: "الدرس الأول: أزمنة المضارع الأربعة (Present Tenses: Simple, Cont., Perfect, Perfect Cont.)",
            titleEn: "All 4 Present Tenses",
            grammar:
              "1. المضارع البسيط (Present Simple): للحقائق والعادات.\n" +
              "• القاعدة: فعل مجرد (مع I/We/You/They) أو فعل + s/es (مع He/She/It). دلائله: always, usually, often, every day.\n" +
              "2. المضارع المستمر (Present Continuous): لحدث يقع الآن.\n" +
              "• القاعدة: am/is/are + verb-ing. دلائله: now, at the moment, look!, listen!.\n" +
              "3. المضارع التام البسيط (Present Perfect): حدث ماضٍ أثره مستمر أو نتيجته ظاهرة أو بدون وقت محدد.\n" +
              "• القاعدة: have/has + V3. دلائله: just, already, yet, ever, never, since, for.\n" +
              "4. المضارع التام المستمر (Present Perfect Continuous): التركيز على مدة استمرار الفعل حتى الآن.\n" +
              "• القاعدة: have/has + been + verb-ing.",
            examples: [
              ex("Water boils at 100 degrees Celsius.", "يغلي الماء عند 100 درجة مئوية.", "حقيقة علمية -> مضارع بسيط."),
              ex("Look! It is snowing outside.", "انظر! إنها تثلج بالخارج.", "حدث آني -> مضارع مستمر."),
              ex("I have been learning English for six years.", "أتعلم الإنجليزية منذ ست سنوات.", "مدة مستمرة -> مضارع تام مستمر."),
            ],
            tips: [
              "لا تخلط بين المضارع البسيط (always/every day) والمضارع المستمر (now/at the moment).",
              "مع أفعال الحالة مثل (know, like, want, own) نستخدم المضارع البسيط أو التام البسيط فقط، ونمتنع عن (-ing).",
            ],
            vocab: [
              v("Habit", "عادة يومية", "هابيت"),
              v("Continuous", "مستمر", "كونتينيوَس"),
              v("Duration", "مدة زمنية", "ديوريشن"),
              v("Result", "نتيجة", "ريزلت"),
              v("Currently", "حالياً", "كارينتلي"),
              v("Recently", "مؤخراً", "ريسنتلي"),
            ],
            questions: [
              mcq("The sun ........ in the east.", ["rise", "rises", "is rising", "has risen"], "rises", "حقيقة علمية ثابتة تأخذ المضارع البسيط والمفرد يأخذ s."),
              mcq("Be quiet! The baby ........ right now.", ["sleeps", "slept", "is sleeping", "has slept"], "is sleeping", "حدث يقع الآن (Be quiet / right now) يأخذ المضارع المستمر."),
              mcq("Have you ........ visited the ancient city of Ur?", ["yet", "ever", "since", "ago"], "ever", "السؤال عن الخبرة السابقة في المضارع التام يأخذ ever."),
              mcq("She hasn't finished her project ........ .", ["just", "already", "yet", "ever"], "yet", "في نهاية النفي في المضارع التام نستخدم yet."),
              mcq("They ........ been painting the house since 8 a.m.", ["has", "have", "are", "were"], "have", "الفاعل جمع (They) يأخذ have + been + ing."),
              mcq("He ........ know the answer to this question.", ["isn't", "doesn't", "aren't", "hasn't"], "doesn't", "الفعل know من أفعال الحالة ينفى في المضارع البسيط بـ doesn't."),
              mcq("How often ........ you brush your teeth?", ["does", "do", "are", "have"], "do", "الضمير you مع الفعل الرئيسي brush في السؤال يأخذ do."),
              mcq("I ........ lived in Baghdad all my life.", ["am", "have", "has", "was"], "have", "مضارع تام يعبر عن حالة مستمرة من الماضي للحاضر -> have lived."),
              mcq("Look! The bus ........ . Let's run!", ["comes", "is coming", "came", "has come"], "is coming", "وجود Look! يدل على المضارع المستمر."),
              mcq("She has ........ three books this month.", ["writing", "wrote", "written", "writes"], "written", "ذكر عدد الإنجازات (three books) يتطلب المضارع التام البسيط (has + V3)."),
              tf("Present Simple is used for permanent truths, routines, and habits.", true, "صح، المضارع البسيط للحقائق والعادات."),
              tf("We can say 'I am knowing him for five years'.", false, "خطأ، know فعل حالة لا يأخذ ing ولا يستخدم في المستمر؛ نقول I have known him."),
            ],
          },
          {
            id: "az-u2-l2",
            titleAr: "الدرس الثاني: أزمنة الماضي والمستقبل (Past & Future Tenses)",
            titleEn: "Past (Simple/Cont./Perfect) & Future Tenses",
            grammar:
              "1. الماضي البسيط (Past Simple): حدث انتهى في وقت محدد بالماضي (V2 أو did/didn't + مصدر). دلائله: yesterday, last, ago, in 2005.\n" +
              "2. الماضي المستمر (Past Continuous): حدث كان مستمراً في الماضي عند نقطة زمنية أو عند مقاطعة حدث آخر له (was/were + verb-ing).\n" +
              "3. الماضي التام (Past Perfect): حدث وقع قبل حدث آخر في الماضي (had + V3). غالباً يأتي مع after / because / before / by the time.\n" +
              "4. المستقبل (Future):\n" +
              "• will + مصدر (قرار سريع، وعد، توقع) | am/is/are + going to + مصدر (خطة مسبقة ودليل).\n" +
              "• المستقبل المستمر: will be + ing (سيكون مستمراً في وقت محدد مستقبلاً).\n" +
              "• المستقبل التام: will have + V3 (سيكون قد اكتمل قبل وقت محدد في المستقبل، غالباً مع by 2030 / by tomorrow).",
            examples: [
              ex("By the time we arrived, the train had already left.", "بحلول وقت وصولنا، كان القطار قد غادر بالفعل.", "القطار غادر أولاً (ماضي تام)."),
              ex("By next Friday, I will have finished all my exams.", "بحلول الجمعة القادمة، سأكون قد أنهيت جميع امتحاناتي.", "مستقبل تام مع By + وقت مستقبلي."),
              ex("Look at the dark sky! It is going to rain.", "انظر للسماء المظلمة! ستمطر.", "وجود دليل حالي يأخذ going to."),
            ],
            tips: [
              "مفتاح المستقبل التام (Future Perfect): وجود (By + وقت مستقبلي) مثل By 2030 -> will have + V3!",
              "في جملة الماضي التام والماضي البسيط: الحدث الأقدم دائماً يأخذ (had + V3) والأحدث يأخذ ماضي بسيط.",
            ],
            vocab: [
              v("Previously", "سابقاً", "پريڤيوسلي"),
              v("Meanwhile", "في هذه الأثناء", "مينوايل"),
              v("Deadline", "موعد نهائي", "ديدلاين"),
              v("Prediction", "تنبؤ", "بريديكشن"),
              v("Intention", "نية / خطة", "إنتينشن"),
              v("Completed", "مكتمل", "كومپليتد"),
            ],
            questions: [
              mcq("By 2030, scientists ........ found a cure for many diseases.", ["will", "will have", "are", "had"], "will have", "وجود By + سنة مستقبلية يدل على المستقبل التام (will have + V3)."),
              mcq("I ........ to London three years ago.", ["travel", "travelled", "have travelled", "had travelled"], "travelled", "وجود ago يحدد وقتاً ماضياً منتهياً فيأخذ الماضي البسيط."),
              mcq("When I opened the door, my sister ........ dinner.", ["cooked", "was cooking", "cooks", "had cook"], "was cooking", "كان الحدث مستمراً لحظة فتح الباب -> ماضي مستمر."),
              mcq("After she ........ her work, she went home.", ["finishes", "had finished", "is finishing", "will finish"], "had finished", "بعد After يأتي الحدث الأقدم في الماضي التام (had + V3)."),
              mcq("Don't worry! I ........ help you carry those heavy bags.", ["am going", "will", "was", "have"], "will", "قرار سريع وعرض مساعدة لحظي يأخذ will."),
              mcq("Look at that boy on the wall! He ........ fall.", ["will", "is going to", "was", "has"], "is going to", "توقع بوجود دليل مرئي حالي يستخدم going to."),
              mcq("This time next week, we ........ on the beach.", ["will sit", "will be sitting", "sat", "sit"], "will be sitting", "عبارة This time next week تدل على المستقبل المستمر."),
              mcq("She didn't ........ me about the meeting yesterday.", ["told", "tell", "telling", "tells"], "tell", "بعد didn't يأتي الفعل مجرداً (tell)."),
              mcq("He had been ........ for two hours before the bus finally arrived.", ["wait", "waited", "waiting", "waits"], "waiting", "الماضي التام المستمر: had + been + verb-ing."),
              mcq("While they were playing, it ........ to rain.", ["starts", "started", "was starting", "has started"], "started", "الحدث القاطع بعد جملة While يكون بالماضي البسيط (started)."),
              tf("We use 'By + future time' (like 'By next Monday') with the Future Perfect tense (will have + V3).", true, "صح، هذا أبرز دليل للمستقبل التام."),
              tf("Past Perfect (had + V3) describes the more recent event of two past actions.", false, "خطأ، الماضي التام يصف الحدث الأقدم (الذي وقع أولاً)."),
            ],
          },
        ],
      },
      {
        unitNumber: 3,
        titleEn: "Unit 3: Conditionals, Passive, Reported Speech & Modals",
        titleAr: "الوحدة الثالثة: الشرطيات، المجهول، المنقول، والأفعال الناقصة",
        summary: "مراجعة مركزة لأهم القواعد التحويلية في المدارس: الجمل الشرطية، المبني للمجهول، الكلام المنقول، والأفعال الناقصة.",
        lessons: [
          {
            id: "az-u3-l1",
            titleAr: "الدرس الأول: الأفعال الناقصة والأسئلة الذيلية (Modals & Question Tags)",
            titleEn: "Modal Verbs & Question Tags",
            grammar:
              "1. الأفعال الناقصة (Modal Verbs):\n" +
              "• can / could (القدرة والطلب المهذب) | may / might (الاحتمال والإذن) | must / have to (الإلزام) | mustn't (المنع) | should / ought to (النصيحة) | would rather (التفضيل).\n" +
              "• قاعدة ثابتة: يتبع الفعل الناقص فعل مجرد دائماً بدون (to) ما عدا (have to, need to, ought to).\n" +
              "2. الأسئلة الذيلية (Question Tags):\n" +
              "• إذا كانت الجملة **مثبتة** -> السؤال الذيلي **منفي**.\n" +
              "• إذا كانت الجملة **منفية** -> السؤال الذيلي **مثبت**.\n" +
              "• نستخدم نفس الفعل المساعد والضمير (Ali is smart, isn't he? / They don't like tea, do they?).\n" +
              "• شواذ مهمة: I am -> aren't I? | Let's -> shall we? | الجملة الأمرية -> will you?",
            examples: [
              ex("You can speak English well, can't you?", "أنت تتحدث الإنجليزية جيداً، أليس كذلك؟", "مثبت -> منفي."),
              ex("She didn't call you, did she?", "لم تتصل بك، أليس كذلك؟", "منفي -> مثبت."),
              ex("I am right, aren't I?", "أنا على حق، أليس كذلك؟", "شاذ مهم جداً مع I am."),
            ],
            tips: [
              "الكلمات السلبية مثل (never, hardly, seldom, nobody) تجعل الجملة منفية في المعنى لذا يكون السؤال الذيلي **مثبتاً**!",
              "مع (Let's) يكون السؤال الذيلي دائماً (shall we?).",
            ],
            vocab: [
              v("Permission", "إذن", "پيرميشن"),
              v("Prohibition", "منع / حظر", "پروهيبيشن"),
              v("Ability", "قدرة", "أبيليتي"),
              v("Tag question", "سؤال ذيلي", "تاگ كويسشن"),
              v("Obligation", "إلزام", "أوبليگيشن"),
              v("Possibility", "احتمالية", "پوسيبيليتي"),
            ],
            questions: [
              mcq("She is a clever student, ........ ?", ["is she", "isn't she", "doesn't she", "wasn't she"], "isn't she", "الجملة مثبتة بـ is لذا الذيل يكون منفياً: isn't she?"),
              mcq("They didn't go to the party, ........ ?", ["didn't they", "did they", "do they", "were they"], "did they", "الجملة منفية بـ didn't لذا الذيل يكون مثبتاً: did they?"),
              mcq("Let's go for a walk, ........ ?", ["will we", "shall we", "do we", "aren't we"], "shall we", "السؤال الذيلي الثابت بعد Let's هو shall we?"),
              mcq("I am late today, ........ ?", ["amn't I", "aren't I", "isn't I", "don't I"], "aren't I", "في السؤال الذيلي الشاذ مع I am نستخدم aren't I?"),
              mcq("He never drinks coffee, ........ ?", ["doesn't he", "does he", "is he", "did he"], "does he", "كلمة never تعطي معنى النفي لذا الذيل يكون مثبتاً: does he?"),
              mcq("You ought ........ respect your parents.", ["to", "for", "at", "no word"], "to", "الفعل الناقص ought يتبع بـ to دائماً -> ought to."),
              mcq("When I was five, I ........ swim very fast.", ["can", "could", "may", "must"], "could", "القدرة في الماضي تستخدم could."),
              mcq("You ........ touch that electrical wire; it's dangerous!", ["must", "mustn't", "don't have to", "might"], "mustn't", "المنع والتحذير من الخطر يستخدم له mustn't."),
              mcq("Ali works in a bank, ........ ?", ["isn't he", "doesn't he", "does he", "didn't he"], "doesn't he", "لا يوجد فعل مساعد ظاهر والفعل مضارع (works) لذا نستخدم doesn't he?"),
              mcq("Nobody called while I was out, ........ ?", ["didn't they", "did they", "did he", "wasn't it"], "did they", "Nobody منفية في المعنى وتأخذ الضمير they في الذيل -> did they?"),
              tf("If the main statement is positive, the question tag must be negative.", true, "صح، العلاقة عكسية في الأسئلة الذيلية."),
              tf("We use 'amn't I?' as the question tag for 'I am'.", false, "خطأ، نستخدم aren't I?"),
            ],
          },
          {
            id: "az-u3-l2",
            titleAr: "الدرس الثاني: الجمل الشرطية الأربع والتمني (Conditionals 0–3 & Wishes)",
            titleEn: "All 4 Conditionals & Wishes",
            grammar:
              "1. الشرطية الصفرية (Zero Conditional - الحقائق العلمية): If + مضارع بسيط، مضارع بسيط.\n" +
              "2. الشرطية الأولى (First Conditional - محتمل الحدوث): If + مضارع بسيط، will / can / may + مصدر.\n" +
              "3. الشرطية الثانية (Second Conditional - تخيلي أو غير محتمل): If + ماضي بسيط (V2 / were)، would / could / might + مصدر.\n" +
              "4. الشرطية الثالثة (Third Conditional - مستحيل في الماضي / ندم): If + ماضي تام (had + V3)، would / could / might + have + V3.\n" +
              "5. التمني والندم (I wish / If only): للحاضر ماضي بسيط (V2 / were)، وللماضي ماضي تام (had / hadn't + V3).",
            examples: [
              ex("If you heat water to 100°C, it boils.", "إذا سخنت الماء لـ 100 يغلي (صفرية)."),
              ex("If I were you, I would study harder.", "لو كنت مكانك لدرست بجد أكبر (ثانية)."),
              ex("If they had left earlier, they would have caught the plane.", "لو غادروا أبكر للحقوا بالطائرة (ثالثة)."),
            ],
            tips: [
              "كلمة (Unless) تعني (If not)، ويأتي بعدها فعل مثبت دائماً.",
              "في الجملة الشرطية الثانية نستخدم (were) بدلاً من (was) مع I / he / she للتمني والنصيحة.",
            ],
            vocab: [
              v("Conditional", "شرطي", "كونديشنال"),
              v("Unless", "ما لم / إذا لم", "أنليس"),
              v("Regret", "ندم", "ريگريت"),
              v("Imaginary", "تخيلي", "إماجيناري"),
            ],
            questions: [
              mcq("If you mix red and yellow, you ........ orange.", ["get", "will get", "would get", "got"], "get", "حقيقة علمية ثابتة تأخذ الشرطية الصفرية (مضارع بسيط)."),
              mcq("If he studies hard, he ........ the exam.", ["passes", "will pass", "would pass", "passed"], "will pass", "حالة أولى (مضارع في If) -> will + مصدر."),
              mcq("If I ........ enough money, I would buy that car.", ["have", "had", "will have", "has"], "had", "وجود would buy يدل على الحالة الثانية -> ماضي بسيط (had)."),
              mcq("If she had woken up early, she ........ missed the bus.", ["won't have", "wouldn't", "wouldn't have", "didn't"], "wouldn't have", "جملة If ماضي تام (had woken) -> حالة ثالثة (wouldn't have + V3)."),
              mcq("If I ........ you, I wouldn't waste my time.", ["am", "was", "were", "have"], "were", "تعبير النصيحة بالحالة الثانية: If I were you."),
              mcq("........ you hurry, we will miss the train.", ["If", "Unless", "Because", "Although"], "Unless", "بمعنى (إذا لم تسرع سنفوت القطار) -> Unless."),
              mcq("I didn't revise yesterday. I wish I ........ harder.", ["studied", "had studied", "study", "will study"], "had studied", "ندم على الماضي يستخدم الماضي التام (had + V3)."),
              mcq("I don't know her phone number. I wish I ........ it.", ["know", "knew", "had known", "will know"], "knew", "أمنية لتغيير وضع حاضر تستخدم الماضي البسيط (knew)."),
              mcq("What would happen if everybody ........ cars?", ["stop driving", "stopped driving", "will stop", "had stopped"], "stopped driving", "وجود would happen يدل على الحالة الثانية -> ماضي بسيط."),
              tf("Unless means 'if not' and is followed by a positive verb.", true, "صح، Unless تساوي If ... not."),
              tf("Third Conditional uses 'would + base verb' in the main clause.", false, "خطأ، الحالة الثالثة تستخدم would have + V3."),
            ],
          },
          {
            id: "az-u3-l3",
            titleAr: "الدرس الثالث: المبني للمجهول في جميع الأزمنة (Passive Voice A–Z)",
            titleEn: "Complete Passive Voice",
            grammar:
              "• قاعدة التحويل: نحذف الفاعل (أو نضعه بعد by)، نُقدّم المفعول به، ونضع **(فعل الكينونة المناسب لزمن الجملة + V3)**:\n" +
              "1. المضارع البسيط: **is / are + V3** (English is spoken everywhere).\n" +
              "2. الماضي البسيط: **was / were + V3** (The telephone was invented by Bell).\n" +
              "3. المضارع المستمر: **is / are + being + V3** (The bridge is being built now).\n" +
              "4. الماضي المستمر: **was / were + being + V3** (Dinner was being cooked).\n" +
              "5. المضارع التام: **have / has + been + V3** (The letter has been sent).\n" +
              "6. الماضي التام: **had + been + V3** (The room had been cleaned).\n" +
              "7. المستقبل والأفعال الناقصة: **will / can / must / should + be + V3**.",
            examples: [
              ex("Cars are made in Japan.", "تُصنع السيارات في اليابان (مضارع بسيط مجهول)."),
              ex("The report has already been typed.", "طُبع التقرير بالفعل (مضارع تام مجهول)."),
            ],
            tips: [
              "انتبه لمطابقة المفرد والجمع مع المفعول به الجديد (مثلاً: Cars جمع تأخذ are / were وليس is / was!).",
              "كل جملة مبنية للمجهول يجب أن تحتوي على التصريف الثالث (V3).",
            ],
            vocab: [
              v("Passive", "مبني للمجهول", "پاسيڤ"),
              v("Active", "مبني للمعلوم", "أكتيڤ"),
              v("Object", "مفعول به", "أوبجيكت"),
              v("Participle", "تصريف ثالث", "پارتيسپيل"),
            ],
            questions: [
              mcq("Arabic ........ in many countries.", ["speaks", "is spoken", "spoke", "speaking"], "is spoken", "حقيقة عامة ومفعول به (Arabic) -> مضارع بسيط مجهول is spoken."),
              mcq("This school ........ built in 1995.", ["is", "was", "has", "will"], "was", "وجود 1995 يدل على الماضي المفرد -> was built."),
              mcq("Our house ........ painted at the moment.", ["is", "is being", "was being", "has been"], "is being", "at the moment (مضارع مستمر مجهول) -> is being + V3."),
              mcq("All the tickets ........ already been sold.", ["has", "have", "are", "were"], "have", "tickets جمع في المضارع التام المجهول -> have been sold."),
              mcq("The rules must ........ obeyed by all students.", ["be", "been", "being", "is"], "be", "بعد الفعل الناقص must نضع be المجردة."),
              mcq("A new hospital ........ opened next month.", ["is", "will be", "was", "has been"], "will be", "next month مستقبل مجهول -> will be + V3."),
              mcq("The windows were ........ when I walked past.", ["clean", "cleaned", "being cleaned", "cleaning"], "being cleaned", "ماضي مستمر مجهول -> were being cleaned."),
              mcq("The cake had ........ eaten before we arrived.", ["be", "been", "being", "was"], "been", "ماضي تام مجهول: had + been + V3."),
              mcq("English and Kurdish ........ taught in our schools.", ["is", "are", "was", "has"], "are", "اسمان معاً (جمع) -> are taught."),
              tf("In Passive Voice, the focus is on the action or the object rather than who did it.", true, "صح، نبدأ بالمفعول به لأهمية الحدث."),
              tf("We use 'is been + V3' for Present Simple Passive.", false, "خطأ، المضارع البسيط المجهول هو is/are + V3."),
            ],
          },
          {
            id: "az-u3-l4",
            titleAr: "الدرس الرابع: الكلام المنقول (Reported Statements, Questions & Commands)",
            titleEn: "Complete Reported Speech",
            grammar:
              "1. **الجمل الخبرية**: (said / told + مفعول به) + (that) + إرجاع الزمن خطوة للماضي:\n   - مضارع بسيط -> ماضي بسيط | مضارع مستمر -> ماضي مستمر | ماضي بسيط أو مضارع تام -> ماضي تام (had + V3) | will -> would | can -> could.\n2. **الأسئلة المنقولة**: نربط بأداة السؤال (أو if/whether)، نحذف (do/does/did)، ونقدم الفاعل على الفعل ثم نرجع الزمن للماضي.\n3. **الأمر والطلب المنقول**: asked / told + المفعول به + **to + مصدر** (في الإثبات) أو **not to + مصدر** (في النفي).",
            examples: [
              ex("'Open the door.' -> The teacher told me to open the door.", "أمر منقول بإضافة to."),
              ex("'Don't shout.' -> She asked him not to shout.", "نهي منقول بإضافة not to."),
            ],
            tips: [
              "تُحوّل الظروف أيضاً: tomorrow -> the next day | yesterday -> the day before | here -> there | now -> then.",
            ],
            vocab: [
              v("Statement", "جملة خبرية", "ستيتمينت"),
              v("Command", "أمر", "كوماند"),
              v("Indirect", "غير مباشر", "إندايريكت"),
              v("Pronoun", "ضمير", "پروناون"),
            ],
            questions: [
              mcq("'I live in Basra.' -> He said he ........ in Basra.", ["live", "lives", "lived", "living"], "lived", "يتحول المضارع البسيط للماضي البسيط (lived)."),
              mcq("She ........ me she was feeling much better.", ["said", "told", "asked", "spoke"], "told", "وجود المفعول به (me) يتطلب told."),
              mcq("'Where is Ali?' -> He asked me where ........ .", ["is Ali", "was Ali", "Ali was", "Ali is"], "Ali was", "الفاعل (Ali) يسبق الفعل المحول للماضي (was)."),
              mcq("'Did you see the film?' -> She asked me if I ........ the film.", ["see", "saw", "had seen", "have seen"], "had seen", "السؤال بـ Did (ماضي بسيط) يتحول إلى الماضي التام (had seen)."),
              mcq("'Close the window.' -> Mum asked me ........ the window.", ["close", "to close", "closing", "closed"], "to close", "الأمر المنقول يأخذ to + مصدر."),
              mcq("'Don't be late.' -> The teacher told us ........ be late.", ["to not", "not to", "don't", "didn't"], "not to", "النهي المنقول يأخذ not to + مصدر."),
              mcq("'I can swim.' -> She said she ........ swim.", ["can", "could", "will", "would"], "could", "can تتحول إلى could."),
              mcq("'We are waiting for you.' -> They said they ........ waiting for me.", ["are", "were", "have been", "will be"], "were", "are تتحول إلى were."),
              mcq("In Reported Speech, 'now' usually changes to ........ .", ["today", "then", "tomorrow", "later"], "then", "كلمة now تتحول إلى then."),
              tf("In reported commands, negative imperatives like 'Don't run' become 'not to run'.", true, "صح، نستخدم not to + مصدر."),
              tf("We keep question word order (verb before subject) in reported questions.", false, "خطأ، نقدم الفاعل على الفعل ونضع نقطة بالنهاية."),
            ],
          },
        ],
      },
      {
        unitNumber: 4,
        titleEn: "Unit 4: Prepositions & Punctuation Masterclass",
        titleAr: "الوحدة الرابعة: حروف الجر الشاملة، الإملاء، وعلامات الترقيم (Punctuation)",
        summary: "قاعدة حروف الجر الزمنية والمكانية (at, on, in)، وعلامات التنقيط والترقيم الوزارية من الألف للياء.",
        lessons: [
          {
            id: "az-u4-l1",
            titleAr: "الدرس الأول: حروف الجر الزمنية وعلامات التنقيط (Prepositions & Punctuation)",
            titleEn: "At/On/In for Time & Complete Punctuation Rules",
            grammar:
              "1. هرم حروف الجر للوقت (AT - ON - IN):\n" +
              "• AT (للساعات والأوقات الدقيقة): at 7:00, at noon, at night, at midnight, at the weekend.\n" +
              "• ON (للأيام والتواريخ الكاملة): on Sunday, on Friday morning, on 5th May, on my birthday.\n" +
              "• IN (للفترات الطويلة: أجزاء اليوم، الأشهر، الفصول، السنوات): in the morning, in May, in summer, in 2026.\n" +
              "2. قواعد التنقيط والترقيم الوزارية (Punctuation):\n" +
              "• الحرف الكبير (Capital Letter): بداية كل جملة، الضمير (I) أينما وقع، أسماء الأشخاص والبلدان والمدن والبحار والأنهار، أيام الأسبوع والأشهر، واللغات والجنسيات، وعنوان المخاطبة (Mr., Dr., Miss).\n" +
              "• النقطة (.): نهاية الجملة الخبرية أو الأمرية.\n" +
              "• علامة الاستفهام (?): نهاية الجملة التي تبدأ بأداة استفهام أو فعل مساعد.\n" +
              "• الفارزة العليا ('): في الاختصارات (I'm, don't, wasn't) وأس التملك (Ali's).",
            examples: [
              ex("I was born on the 14th of July in 2008.", "وُلدت في الرابع عشر من تموز عام 2008.", "التاريخ باليوم يأخذ on، والسنة وحدها تأخذ in."),
              ex("ali and nadia went to erbil last friday -> Ali and Nadia went to Erbil last Friday.", "أمثلة تكبير الحروف للتنقيط."),
            ],
            tips: [
              "لا تضع (in, on, at) قبل الكلمات: (every, last, next, this, yesterday, tomorrow)!",
              "احفظ الثلاثي السحري للتنقيط: 1. حرف كبير بالبداية والأسماء والأيام والأشهر والضمير I. 2. فوارز الاختصار والتملك. 3. نقطة أو علامة استفهام بالنهاية.",
            ],
            vocab: [
              v("Punctuation", "علامات الترقيم", "پانكتشويشن"),
              v("Apostrophe", "فارزة عليا", "أپوستروفي"),
              v("Comma", "فارزة سفلية", "كوما"),
              v("Midnight", "منتصف الليل", "ميدنايت"),
              v("Century", "قرن (100 عام)", "سينتشوري"),
              v("Abbreviation", "اختصار", "أبريڤييشن"),
            ],
            questions: [
              mcq("The meeting starts ........ 9:30 a.m.", ["in", "on", "at", "by"], "at", "قبل الساعات المحددة نستخدم at."),
              mcq("We have an English exam ........ Monday.", ["in", "on", "at", "for"], "on", "قبل أيام الأسبوع نستخدم on."),
              mcq("My birthday is ........ April.", ["on", "at", "in", "by"], "in", "قبل أسماء الأشهر وحدها نستخدم in."),
              mcq("My birthday is ........ 15th April.", ["in", "on", "at", "of"], "on", "وجود رقم اليوم مع الشهر يجعله تاريخاً محدداً فيأخذ on."),
              mcq("We usually travel to the north ........ summer.", ["on", "at", "in", "to"], "in", "قبل فصول السنة نستخدم in."),
              mcq("I saw him ........ last Friday.", ["on", "in", "at", "no preposition"], "no preposition", "وجود كلمة last يمنع استخدام حرف الجر."),
              mcq("Which sentence has the correct punctuation?", ["are you from iraq?", "Are you from Iraq?", "Are you from iraq.", "are you from Iraq?"], "Are you from Iraq?", "بداية الجملة كبيرة، اسم البلد Iraq كبير، وتنتهي بعلامة استفهام لأنها بدأت بـ Are."),
              mcq("Choose the correctly punctuated sentence:", ["i dont speak french.", "I don't speak French.", "I dont speak french.", "i don't speak French?"], "I don't speak French.", "الضمير I كبير، اختصار don't بفارزة عليا، اللغة French كبيرة، وتنتهي بنقطة."),
              mcq("He likes to study ........ night when everything is quiet.", ["in", "on", "at", "under"], "at", "التعبير الثابت هو at night (عكس in the morning/afternoon/evening)."),
              mcq("What punctuation mark is missing in 'im fine'?", ["Question mark and comma", "Capital 'I' and apostrophe in 'I'm' and full stop", "Exclamation mark only", "Nothing is missing"], "Capital 'I' and apostrophe in 'I'm' and full stop", "نكبر I، نضع فارزة الاختصار في I'm، ونضع نقطة في النهاية."),
              tf("We use 'in' before days of the week like 'Tuesday'.", false, "خطأ، أيام الأسبوع تأخذ on دائماً."),
              tf("The pronoun 'I' must always be written as a capital letter anywhere in a sentence.", true, "صح، الضمير I يُكتب كبيراً دائماً أينما وقع."),
            ],
          },
        ],
      },
      {
        unitNumber: 5,
        titleEn: "Unit 5: Relative Clauses, Conjunctions & Phrasal Verbs",
        titleAr: "الوحدة الخامسة: ضمائر الوصل، أدوات الربط، والأفعال المركبة",
        summary: "الربط بالضمائر (who, which, whose, where)، أدوات الربط والسببية والتناقض، والأفعال المركبة.",
        lessons: [
          {
            id: "az-u5-l1",
            titleAr: "الدرس الأول: ضمائر الوصل وأدوات الربط (Relative Pronouns & Conjunctions)",
            titleEn: "Relative Clauses & Linking Words",
            grammar:
              "1. **ضمائر الوصل (Relative Pronouns)**:\n" +
              "• **who**: للعاقل الفاعل (The doctor who treated me).\n" +
              "• **which / that**: لغير العاقل (The book which I bought).\n" +
              "• **whose**: للتملك بين اسمين (The boy whose bike was stolen).\n" +
              "• **where**: للمكان عندما يقع الحدث فيه.\n" +
              "2. **أدوات الربط (Conjunctions)**:\n" +
              "• التناقض: but, although / even though (يتبعها جملة كاملة)، despite / in spite of (يتبعها اسم أو verb-ing).\n" +
              "• السبب: because / as / since (يتبعها جملة) | because of (يتبعها اسم).\n" +
              "• النتيجة: so, therefore. | الغرض: to / in order to + مصدر | so that + فاعل + can/could.",
            examples: [
              ex("Although it was raining, we went out.", "رغم أنها كانت تمطر خرجنا.", "بعد Although جملة كاملة."),
              ex("Despite the rain, we went out.", "رغم المطر خرجنا.", "بعد Despite اسم."),
            ],
            tips: [
              "فرق مهم: (because + فاعل وفعل) بينما (because of + اسم أو verb-ing)!",
              "لا تستخدم (that) أبداً في الجمل غير المعرفة المحصورة بين فارزتين.",
            ],
            vocab: [
              v("Although", "بالرغم من", "أولذو"),
              v("Despite", "على الرغم من", "ديسپايت"),
              v("Therefore", "لذلك", "ذيرفور"),
              v("Relative", "وصل / نسبي", "ريلاتيڤ"),
            ],
            questions: [
              mcq("The woman ........ called yesterday is my aunt.", ["which", "who", "whose", "where"], "who", "للعاقل الفاعل نستخدم who."),
              mcq("That is the boy ........ father is a pilot.", ["who", "which", "whose", "where"], "whose", "للملكية بين اسمين (الولد ووالده) نستخدم whose."),
              mcq("Baghdad is the city ........ I grew up.", ["who", "which", "where", "whose"], "where", "للمكان الذي حدث فيه الفعل نستخدم where."),
              mcq("........ he was tired, he finished all his homework.", ["Because", "Although", "Despite", "So"], "Although", "تناقض متبوع بجملة كاملة -> Although."),
              mcq("........ the heavy rain, the match continued.", ["Although", "Because", "Despite", "But"], "Despite", "متبوع بعبارة اسمية (the heavy rain) -> Despite."),
              mcq("We stayed indoors ........ the storm.", ["because", "because of", "although", "so"], "because of", "بعد القوس اسم فقط (the storm) -> because of."),
              mcq("She studied hard ........ pass the final exam.", ["in order to", "so that", "because", "although"], "in order to", "لبيان الغرض قبل الفعل المجرد (pass) نستخدم in order to."),
              mcq("The car ........ I bought last month is very economical.", ["who", "whose", "which", "where"], "which", "لغير العاقل (The car) نستخدم which أو that."),
              mcq("Ali, ........ lives next door, is an engineer.", ["that", "who", "which", "whose"], "who", "بسبب وجود الفارزتين نستخدم who ولا نستخدم that."),
              tf("We use 'because of' before a full clause with a subject and verb.", false, "خطأ، because of يتبعها اسم أو verb-ing."),
              tf("'Whose' indicates possession in relative clauses.", true, "صح، whose تعني الذي له/الذي تملك."),
            ],
          },
        ],
      },
    ],
  },
];

