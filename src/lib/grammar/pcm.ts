import type { LanguageGrammarCurriculum } from './types';

export const PCM_GRAMMAR: LanguageGrammarCurriculum = {
  lang: 'pcm',
  nameAr: 'البيدجن النيجيرية',
  nativeName: 'Naijá',
  flag: '🇳🇬',
  dir: 'ltr',
  overviewAr:
    'البيدجن النيجيرية (Naijá / Nigerian Pidgin) لغة تواصل وإبداع حية يتحدث بها عشرات الملايين في غرب إفريقيا، وتجمع بين مفردات مستمدة من الإنجليزية والبرتغالية وبنية نحوية إفريقية خالصة. بدلاً من تصريف الأفعال بالزمن أو الشخص، تعتمد على جسيمات ما قبل الفعل (dey, don, bin, go) والأفعال المتسلسلة (Serial Verbs) والتكرار الإيقاعي.',
  rules: [
    // ======================== A1 ========================
    {
      id: 'pcm-a1-1',
      level: 'A1',
      titleAr: 'الضمائر الشخصية وانعدام تصريف الفعل',
      titleTarget: 'Pronouns & Uninflected Verbs',
      summaryAr:
        'في البيدجن النيجيرية (Naijá)، لا يتغير شكل الفعل أبداً لأي ضمير؛ بل نضع الضمير الشخصي قبل الفعل الثابت أو قبل علامة الزمن مباشرة.',
      formulas: [
        { labelAr: 'الضمائر الفاعلة', pattern: 'I (أنا) | you (أنت) | e (هو/هي/غير عاقل) | we (نحن) | una (أنتم) | dem (هم)' },
        { labelAr: 'الضمائر المفعولة', pattern: 'me (ني) | you (ك) | am (ه/ها/لغير العاقل) | us (نا) | una (كم) | dem (هم)' },
      ],
      explanationAr: [
        'انتبه لثلاثة ضمائر جوهرية تميز البيدجن النيجيرية تماماً عن الإنجليزية: الضمير **e** (أو he/she للمبسط أحياناً) يشمل "هو" و"هي" و"غير العاقل"؛ الضمير **una** خاص بجمع المخاطبين ("أنتم")؛ والضمير **am** هو ضمير المفعول الغائب المفرد الشامل ("إياه/إياها/إياهم للأشياء")!',
        'لا وجود لحرف -s مع المفرد الغائب: I sabi، you sabi، e sabi، we sabi (أعرف، تعرف، يعرف، نعرف).',
        'الفعل **sabi** (يعرف/يفهم، من البرتغالية saber) و **chop** (يأكل) و **wan** (يريد) من أكثر أفعال التأسيس تداولاً.',
      ],
      table: {
        titleAr: 'الضمائر الفاعلة والمفعولة والملكية في Naijá',
        headers: ['المعنى', 'الفاعل', 'المفعول به', 'المالك (قبل الاسم)'],
        rows: [
          ['أنا', 'I', 'me', 'my'],
          ['أنتَ / أنتِ', 'you', 'you', 'your'],
          ['هو / هي / هو (غير عاقل)', 'e', 'am', 'im / e'],
          ['نحن', 'we', 'us', 'our'],
          ['أنتم', 'una', 'una', 'una'],
          ['هم / هن', 'dem', 'dem', 'dem'],
        ],
      },
      examples: [
        { target: 'I sabi speak Naijá well.', ar: 'أنا أعرف التحدث بالبيدجن النيجيرية جيداً.' },
        { target: 'Una welcome to our house!', ar: 'أهلاً بكم جميعاً في بيتنا!' },
        { target: 'E like am well-well.', ar: 'هو/هي يحبه كثيراً جداً.' },
        { target: 'Dem don carry dem bag go school.', ar: 'لقد أخذوا حقائبهم وذهبوا إلى المدرسة.' },
      ],
      mistakes: [
        {
          wrong: 'E knows my brother.',
          right: 'E sabi my brother (أو E know my brother).',
          whyAr: 'في النيجيرية البيدجن لا نضيف -s إلى الفعل مع الغائب المفرد e أبداً.',
        },
        {
          wrong: 'I see it on the table.',
          right: 'I see am for table.',
          whyAr: 'ضمير المفعول المفرد الغائب لغير العاقل أو الشخص هو am (لا it)، وحرف الجر المكاني العام هو for.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما ضمير الفاعل والملكية المخصص لـ "أنتم" (جمع المخاطب)؟',
          options: ['youse', 'dem', 'una', 'we'],
          answerIndex: 2,
          explanationAr: 'una هو الضمير المستعار من لغات غرب إفريقيا (الإغبو وغيرها) ليؤدي معنى "أنتم / خاصتكم".',
        },
        {
          promptAr: 'ما الجملة الصحيحة لقول "لقد أكلتُه (الطعام)"؟',
          options: ['I chop it.', 'I don chop am.', 'I chopped him.', 'Me chop am.'],
          answerIndex: 1,
          explanationAr: 'الضمير المفعولي الغائب هو am، ويُسبق الفعل don للإشارة للحدث المنجز.',
        },
      ],
    },
    {
      id: 'pcm-a1-2',
      level: 'A1',
      titleAr: 'أفعال الكينونة الثلاثة: (na) للتعريف، (be) للمساواة، (dey) للمكان والوجود',
      titleTarget: 'The Three Copulas: na / be / dey',
      summaryAr:
        'لا تخلط لغة البيدجن النيجيرية بين الهوية والموقع: نستخدم **na** للتعريف والتركيز ("هو يكون كذا")، و **be** للربط العام خاصة في الأسئلة والنفي ("no be")، و **dey** حصراً للمكان والوجود ("موجود في") والحالة!',
      formulas: [
        { labelAr: 'التعريف والتركيز (Focus Copula)', pattern: '(الفاعل) + na + الاسم (مثال: Na my friend هذا صديقي / My name na Tunde)' },
        { labelAr: 'النفي التعريفي', pattern: 'الفاعل + no be + الخبر (مثال: E no be teacher ليس معلماً)' },
        { labelAr: 'الموقع والوجود (Locative)', pattern: 'الفاعل + dey + المكان (أو الحال: I dey fine أنا بخير)' },
      ],
      explanationAr: [
        'انتبه لعدم الخلط بين **na** و **dey**: إذا أردت أن تقول "أنا طالب" تقل: **I be student** أو **Na student I be** أو **My work na teaching** (لاحظ: في الحاضر المباشر لضمير I أو we نستخدم **be** للتعريف المحايد: I be doctor، أو na في صدر الجملة للتعريف: **Na** doctor!).',
        'أما للموقع أو السؤال عن الحالة: Where you **dey**؟ (أين أنت؟) — I **dey** house (أنا في البيت). How you **dey**؟ (كيف حالك؟) — I **dey** fine (أنا بخير). ووجود الأشياء: Water **dey** inside cup (يوجد ماء في الكوب).',
        'نفي كل من na و be يلتقي في **no be** ("ليس")، ونفي dey هو **no dey** ("غير موجود / لا يفعل").',
      ],
      table: {
        titleAr: 'الفرق الدقيق بين na و be و dey',
        headers: ['الرابطة', 'الوظيفة', 'مثال بالإثبات', 'مثال بالنفي'],
        rows: [
          ['na', 'تعريف/تقديم ("إنه...")', 'Na my phone be this.', 'No be my phone be this.'],
          ['be', 'مساواة / هوية بعد ضمير', 'I be Nigerian.', 'I no be stranger.'],
          ['dey', 'مكان / وجود / حال', 'Mama dey market.', 'Mama no dey house.'],
        ],
      },
      examples: [
        { target: 'My name na Amina, I be nurse.', ar: 'اسمي أمينة، وأنا ممرضة.' },
        { target: 'Chidi dey Lagos now.', ar: 'تشيدي موجود في لاغوس الآن.' },
        { target: 'Money no dey my hand today.', ar: 'لا يوجد معي مال اليوم (no dey = غير متوفر).' },
        { target: 'That man no be my uncle.', ar: 'ذلك الرجل ليس عمي.' },
      ],
      mistakes: [
        {
          wrong: 'Mama na market (قاصداً أنها في السوق).',
          right: 'Mama dey market (أو Mama dey for market).',
          whyAr: 'للدلالة على التواجد في مكان نستخدم dey حصراً؛ لأن Mama na market تعني حرفياً "ماما هي السوق"!',
        },
        {
          wrong: 'I no na doctor.',
          right: 'I no be doctor.',
          whyAr: 'أداة النفي no لا تسبق na في الإسناد الفعلي؛ بل تنفي الرابطة فتصبح no be.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "أخي موجود في المدرسة"؟',
          options: ['My brother na school.', 'My brother be for school.', 'My brother dey school.', 'My brother is school.'],
          answerIndex: 2,
          explanationAr: 'للدلالة على التواجد المكاني نستخدم رابطة الموقع dey.',
        },
        {
          promptAr: 'كيف تنفي الجملة التعريفية "Na good idea" (إنها فكرة جيدة)؟',
          options: ['No dey good idea.', 'No be good idea.', 'Not na good idea.', 'Na no good idea.'],
          answerIndex: 1,
          explanationAr: 'نفي الجملة الاسمية التعريفية يأخذ الصيغة القياسية no be.',
        },
      ],
    },
    {
      id: 'pcm-a1-3',
      level: 'A1',
      titleAr: 'جسيمات الزمن الأساسية: الحاضر المستمر (dey) والمستقبل (go)',
      titleTarget: 'Tense & Aspect Markers: dey & go',
      summaryAr:
        'لا تصرّف البيدجن النيجيرية الأفعال لتدل على الزمن؛ بل تضع الجسيم **dey** قبل الفعل للحاضر المستمر والمعتاد، والجسيم **go** قبل الفعل للتعبير عن المستقبل أو النية.',
      formulas: [
        { labelAr: 'الحاضر المستمر / العادة', pattern: 'الفاعل + dey + الفعل الرئيسي (مثال: E dey rain إنها تمطر الآن)' },
        { labelAr: 'المستقبل', pattern: 'الفاعل + go + الفعل الرئيسي (مثال: We go see tomorrow سنلتقي غداً)' },
      ],
      explanationAr: [
        'الجسيم **dey** قبل الفعل يجمع بين الحاضر المستمر ("يفعل الآن") والحاضر المعتاد ("دائماً يفعل"): I **dey** work (أنا أعمل الآن / أشتغل)، She **dey** cook rice (هي تطبخ الأرز).',
        'الجسيم **go** قبل الفعل يدل على المستقبل المحض ("سوف"): I **go** call you later (سأتصل بك لاحقاً)، Rain **go** fall today (ستمطر اليوم). وحتى مع فعل الذهاب نفسه يجوز اجتماعها: I **go go** Abuja tomorrow (سأذهب إلى أبوجا غداً)!',
        'أما الفعل المجرد وحده دون جسيمات فيدل في السياق على الماضي البسيط مع أفعال الحدث ("فعل")، وعلى الحاضر مع أفعال الحالة مثل want, like, know, sabi: I sabi (أعرف) / I buy book yesterday (اشتريتُ كتاباً أمس).',
      ],
      examples: [
        { target: 'I dey learn how to cook jollof rice.', ar: 'أنا أتعلم كيف أطبخ أرز الجولوف.' },
        { target: 'We go travel go Kano next week.', ar: 'سنسافر إلى كانو الأسبوع القادم.' },
        { target: 'Every morning, I dey drink hot tea.', ar: 'كل صباح، أشرب شاياً ساخناً (عادة).' },
        { target: 'No worry, everything go better.', ar: 'لا تقلق، سيتحسن كل شيء.' },
      ],
      mistakes: [
        {
          wrong: 'I am coming / She is cooking (استخدام اللغة الإنجليزية القياسية بدل النيجيرية).',
          right: 'I dey come / She dey cook.',
          whyAr: 'الحاضر المستمر في البيدجن يستخدم الجسيم dey قبل الجذر المجرد دون -ing.',
        },
        {
          wrong: 'I will go tomorrow.',
          right: 'I go go tomorrow (أو I dey go tomorrow للمخطط القريب).',
          whyAr: 'علامة المستقبل في البيدجن هي الجسيم go قبل الفعل لا will.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "سأساعدك غداً"؟',
          options: ['I dey help you tomorrow.', 'I go help you tomorrow.', 'I bin help you tomorrow.', 'I don help you tomorrow.'],
          answerIndex: 1,
          explanationAr: 'علامة المستقبل في Naijá هي الجسيم go قبل الفعل الرئيسي.',
        },
        {
          promptAr: 'ماذا تعني الجملة "E dey sleep inside room"؟',
          options: ['سينام في الغرفة', 'نام واستيقظ', 'هو/هي نائم/ينام داخل الغرفة الآن', 'لا ينام في الغرفة'],
          answerIndex: 2,
          explanationAr: 'dey + sleep تعبر عن الحدث المستمر في الوقت الحاضر.',
        },
      ],
    },
    {
      id: 'pcm-a1-4',
      level: 'A1',
      titleAr: 'الماضي التام (don) والماضي السحيق (bin) والنفي (no)',
      titleTarget: 'Past & Perfect Markers (don / bin) and Negation (no)',
      summaryAr:
        'يُستخدم الجسيم **don** قبل الفعل للتعبير عن الإنجاز التام ("قد فعل بالفعل")، بينما يشير الجسيم **bin** إلى ماضٍ أقدم يسبق لحظة أخرى أو في السرد ("كان قد")، وتُنفى الجمل بوضع كلمة **no** واحدة مباشرة قبل الجسيم أو الفعل.',
      formulas: [
        { labelAr: 'الإنجاز التام (already)', pattern: 'الفاعل + don + الفعل (مثال: I don finish لقد انتهيتُ)' },
        { labelAr: 'نفي التام ("لم ... بعد")', pattern: 'الفاعل + never + الفعل (أو no don? خطأ! يُستخدم never!)' },
        { labelAr: 'النفي العام', pattern: 'الفاعل + no + (dey / go / bin) + الفعل' },
      ],
      explanationAr: [
        'القاعدة الذهبية لنفي الجسيم **don**: في البيدجن النيجيرية لا نجمع *no* مع *don* أبداً لقول "لم يفعل بعد"؛ بل نستعمل الكلمة **never**! مثال: E **don** chop (لقد أكل بالفعل) ← E **never** chop (لم يأكل بعد / ما أكل!).',
        'كذلك **never** لا تعني فقط "أبداً في حياتي"، بل استخدامها اليومي الأول في نيجيريا هو "لم يحدث حتى الآن / بعد" (not yet)!: Bus **never** come (لم تصل الحافلة بعد).',
        'النفي العادي يضع **no** قبل الجسيمات الأخرى ببساطة: I **no** go go (لن أذهب)، E **no** dey work (لا يعمل)، I **no** sabi (لا أعرف).',
      ],
      examples: [
        { target: 'I don reach house already.', ar: 'لقد وصلتُ إلى البيت بالفعل.' },
        { target: 'My sister never wake up.', ar: 'لم تستيقظ أختي بعد.' },
        { target: 'I no bin know say you dey town.', ar: 'لم أكن أعلم أنك في المدينة.' },
        { target: 'Dem no go come today because of rain.', ar: 'لن يأتوا اليوم بسبب المطر.' },
      ],
      mistakes: [
        {
          wrong: 'E no don come.',
          right: 'E never come.',
          whyAr: 'في البيدجن يُنفى الحدث التام don حصراً بالكلمة never بمعنى "لم يفعل بعد".',
        },
        {
          wrong: 'I don’t sabi.',
          right: 'I no sabi.',
          whyAr: 'أداة النفي الموحدة في البيدجن لجميع الأزمنة (عدا التام) هي no دون don’t أو didn’t.',
        },
      ],
      quiz: [
        {
          promptAr: 'ماذا تعني الجملة النيجيرية "Food never ready"?',
          options: ['الطعام جاهز دائماً', 'الطعام لن يجهز أبداً في المستقبل', 'الطعام لم يجهز بعد', 'الطعام كان جاهزاً أمس'],
          answerIndex: 2,
          explanationAr: 'never هي الأداة النيجيرية المعتمدة لنفي الحدث التام ("not yet / لم... بعد").',
        },
        {
          promptAr: 'كيف تنفي المستقبل "We go buy fish" (سنشتري سمكاً)؟',
          options: ['We no dey buy fish.', 'We no go buy fish.', 'We never go buy fish.', 'We don no buy fish.'],
          answerIndex: 1,
          explanationAr: 'تدخل أداة النفي no قبل جسيم المستقبل go: We no go buy fish.',
        },
      ],
    },
    {
      id: 'pcm-a1-5',
      level: 'A1',
      titleAr: 'حرف الجر الشامل (for) والجمع بالضمير (dem) والاستفهام البسيط',
      titleTarget: 'General Preposition "for", Plural "dem" & Basic Questions',
      summaryAr:
        'يحل حرف الجر الشامل **for** محل معظم حروف الجر المكانية والزمانية ("في، على، عند، لـ، من أجل")، بينما يُجمع الاسم بإلحاق الضمير **dem** بعده ("كتاب هم = الكتب") بدلاً من -s.',
      formulas: [
        { labelAr: 'الموقع الشامل', pattern: 'for + (inside / top / back / front / house / market)' },
        { labelAr: 'جمع الأسماء', pattern: 'الاسم + dem (مثال: the pikin dem الأطفال؛ book dem الكتب)' },
      ],
      explanationAr: [
        'تغطي كلمة **for** معاني واسعة في السياق: I dey **for** house (أنا في البيت)، Put am **for** table (ضعه على الطاولة)، Do am **for** me (افعله لي)، I buy am **for** market (اشتريتُه من السوق). وللدقة نركبها مع اتجاه مثل **for inside** (داخل) أو **for up** (فوق).',
        'لاحظ أن بعض الأسماء تظل صيغتها واحدة في المفرد والجمع، ويُظهر الجمعُ بوضع كلمة **dem** مباشرة بعد الاسم المعرّف: Di boy **dem** dey play (الأولاد يلعبون)، My friend **dem** don arrive (وصل أصدقائي)!',
        'لصياغة الأسئلة في البيدجن لا نعكس ترتيب الجملة أبداً! نرفع النبرة الصوتية فقط في أسئلة نعم/لا، أو نضع أداة الاستفهام (Wetin ماذا، Who من، Where أين، When متى، How كيف، Why لماذا) أو ننهي الجملة بـ **abi** ("أليس كذلك؟") أو **shey** في البداية!',
      ],
      examples: [
        { target: 'Put the cup for table top.', ar: 'ضع الكوب على سطح الطاولة.' },
        { target: 'The pikin dem dey play for outside.', ar: 'الأطفال يلعبون في الخارج (pikin = طفل).' },
        { target: 'Wetin you dey find for here?', ar: 'عمّ تبحث هنا؟ (wetin = ماذا).' },
        { target: 'Shey you don chop today, abi?', ar: 'ألم تأكل اليوم، أليس كذلك؟' },
      ],
      mistakes: [
        {
          wrong: 'Are you coming? / What are you doing? (عكس الفعل والفاعل الإنجليزي).',
          right: 'You dey come? / Wetin you dey do?',
          whyAr: 'البيدجن لا تقلب الفاعل والمساعد في السؤال؛ الترتيب يظل (فاعل + جسيم + فعل) مع نبرة استفهام أو أداة سؤال في البداية.',
        },
        {
          wrong: 'The pikins dey run.',
          right: 'The pikin dem dey run.',
          whyAr: 'الجمع الأصيل في البيدجن — خصوصاً مع كلمات مثل pikin (طفل) و person/people — يلحق dem بالاسم.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "ماذا تريدين أن تأكلي؟"؟',
          options: ['Wetin do you want chop?', 'Wetin you wan chop?', 'What you wan chop?', 'Where you wan chop?'],
          answerIndex: 1,
          explanationAr: 'أداة السؤال "ماذا" هي wetin، ويحافظ السؤال على ترتيب الفاعل قبل الفعل دون do.',
        },
        {
          promptAr: 'كيف نجمع كلمة "my sister" بطريقة Naijá الأصيلة؟',
          options: ['my sister dem', 'my sisters dem all', 'dem my sister', 'my sister am'],
          answerIndex: 0,
          explanationAr: 'الجمع التجميعي يضع الجسيم dem مباشرة بعد العبارة الاسمية: my sister dem.',
        },
      ],
    },

    // ======================== A2 ========================
    {
      id: 'pcm-a2-1',
      level: 'A2',
      titleAr: 'الأمر والطلب المهذب والاقتراح بـ (make)',
      titleTarget: 'Imperative & Hortative Mood with "make"',
      summaryAr:
        'يُصاغ الأمر المباشر للمفرد من الفعل المجرد، وللجمع بإلحاق **make una**، كما تؤدي الأداة **make** ("دع / ليـ / لكي") دور الصيغة المنصوبة والالتماس الجماعي ("هيا بنا")، وينفى الأمر بـ **no**.',
      formulas: [
        { labelAr: 'الأمر للمفرد والجمع', pattern: 'الفعل المجرد! | أو: Make una + الفعل! (لجمع المخاطبين)' },
        { labelAr: 'الاقتراح والمنصوب (Subjunctive)', pattern: 'Make + الضمير/الفاعل + الفعل (مثال: Make we go هيا نذهب!)' },
        { labelAr: 'النهي', pattern: 'No + الفعل! (أو Make you no + الفعل!)' },
      ],
      explanationAr: [
        'الكلمة **make** في بداية الجملة لا تعني "اصنع" بل هي أداة نصب وطلب بالغة الشيوع: **Make** we go (هيا نذهب)، **Make** I help you (دعني أساعدك)، **Make** e rest (فليسترح)، **Make** God bless you (باركَك الله).',
        'وفي وسط الجملة بعد أفعال مثل tell (يخبر)، wan (يريد)، beg (يرجو)، تحل **make** محل "أن": Tell am **make** e come (أخبره أن يأتي)، I beg you **make** you wait (أرجوك أن تنتظر).',
        'للنهي القاطع أو النصيحة السلبية نضع **no** قبل الفعل: **No** worry (لا تقلق)، **No** forget your phone (لا تنسَ هاتفك)، أو للجمع **Make una no** make noise (لا تُحدثوا ضوضاء).',
      ],
      examples: [
        { target: 'Make we chop before we go.', ar: 'هيا نأكل قبل أن نذهب.' },
        { target: 'Abeg, make you help me carry this bag.', ar: 'أرجوك، ساعدني في حمل هذه الحقيبة (abeg = من فضلك).' },
        { target: 'Tell your brother make e call me back.', ar: 'أخبر أخاك أن يعيد الاتصال بي.' },
        { target: 'No go outside now, rain dey fall.', ar: 'لا تخرج الآن، المطر يهطل.' },
      ],
      mistakes: [
        {
          wrong: 'Tell him to come / I want that you come (تطبيق التركيب الإنجليزي المباشر).',
          right: 'Tell am make e come / I wan make you come.',
          whyAr: 'الجمل الطلبية والمنصوبة بعد أفعال الإخبار والرغبة في البيدجن تستخدم make + الفاعل.',
        },
        {
          wrong: 'Don’t do that!',
          right: 'No do am! (أو No do like that!).',
          whyAr: 'النهي في البيدجن يأخذ no مباشرة قبل الفعل بدون don’t.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما التعبير الطبيعي لقول "دعونا نجلس قليلاً"؟',
          options: ['Let us sitdown small.', 'Make we sitdown small.', 'We go sitdown make.', 'Make una sitdown (هذا لأنتم لا نحن).'],
          answerIndex: 1,
          explanationAr: 'make + we + فعل هي صيغة الاقتراح الجماعي ("لنـ...") القياسية في Naijá.',
        },
        {
          promptAr: 'أكمل: "Mama talk ____ clean the room." (طلبت أمي أن ننظف الغرفة)',
          options: ['say make we', 'make we', 'for we to', 'نا و be (خطأ) — الخيار الثاني (أو الأول)'],
          answerIndex: 1,
          explanationAr: 'الأفعال الطلبية والقولية تأخذ make + الفاعل لتمرير الطلب (أو say make we).',
        },
      ],
    },
    {
      id: 'pcm-a2-2',
      level: 'A2',
      titleAr: 'الاستطاعة والوجوب والموافقة: (fit, must, suppose, gats)',
      titleTarget: 'Modals: fit, must / gats, suppose, wan',
      summaryAr:
        'تملك البيدجن النيجيرية أفعالاً مساعدة ثابتة توضع مباشرة قبل الفعل الرئيسي للتعبير عن المقدرة (**fit** = يستطيع)، والالتزام القوي (**must** أو **gats**)، والاحتمال أو الواجب (**suppose**)، وتُنفي بوضع **no** قبلها!',
      formulas: [
        { labelAr: 'القدرة والإمكان', pattern: 'الفاعل + fit + الفعل (مثال: You fit do am تستطيع فعله)' },
        { labelAr: 'الإلزام', pattern: 'الفاعل + must / gats + الفعل (مثال: I gats go now لا بد لي أن أذهب الآن)' },
      ],
      explanationAr: [
        'انتبه لمعنى **fit** في البيدجن: لا تعني "لائقاً بدنياً"، بل هي الكلمة الوحيدة لـ "يستطيع/يمكن" في الإثبات والنفي والمستقبل! مثال: I **fit** help you (أستطيع مساعدتك)، You **go fit** come tomorrow؟ (هل ستتمكن من الحضور غداً؟)، I **no fit** shout (لا أستطيع الصراخ / تعبت!).',
        'كلمة **gats** (من الإنجليزية got to) تُعادل must في الحتمية الودية واليومية: I **gats** hustle today (يجب أن أسعى وأعمل اليوم).',
        'اجتماع الجسيمات الزمنية مع الأفعال المساعدة منظم بدقة: `go` (المستقبل) و `bin` (الماضي) يسبقان **fit**: E **bin no fit** come (لم يستطع أن يأتي في الماضي).',
      ],
      examples: [
        { target: 'Abeg, you fit show me the road to market?', ar: 'من فضلك، هل يمكنك أن تريني الطريق إلى السوق؟' },
        { target: 'I no fit carry this load alone, e heavy.', ar: 'لا أستطيع حمل هذا الثقل وحدي، إنه ثقيل.' },
        { target: 'You gats respect your elders.', ar: 'عليك أن تحترم من يكبرونك سناً.' },
        { target: 'We go fit finish the work before evening.', ar: 'سنتمكن من إنهاء العمل قبل المساء (go + fit).' },
      ],
      mistakes: [
        {
          wrong: 'I fit to swim well (إضافة to بعد fit).',
          right: 'I fit swim well.',
          whyAr: 'الأفعال الناقصة مثل fit و must و gats تتبعها الأفعال المجردة مباشرة دون حرف to.',
        },
        {
          wrong: 'I fit no come tomorrow (لوضع النفي بعد fit).',
          right: 'I no fit come tomorrow.',
          whyAr: 'تقع أداة النفي no دائماً *قبل* الفعل المساعد fit لا بعده.',
        },
      ],
      quiz: [
        {
          promptAr: 'ماذا تعني الجملة النيجيرية "I no fit lie give you"?',
          options: [
            'لم أكذب عليك أبداً',
            'لا أستطيع أن أكذب عليك (بصراحة)',
            'لا أريد الذهاب معك',
            'لستُ متأكداً منك',
          ],
          answerIndex: 1,
          explanationAr: 'fit تفيد القدرة والإمكانية، فـ I no fit تعني "لا أستطيع".',
        },
        {
          promptAr: 'ما الترتيب الصحيح للمستقبل مع المقدرة ("سيتمكنون من الفهم")؟',
          options: ['Dem fit go understand.', 'Dem go fit understand.', 'Dem dey fit understand.', 'Dem don fit understand.'],
          answerIndex: 1,
          explanationAr: 'علامة الزمن (go) تسبق دائماً الفعل المساعد fit.',
        },
      ],
    },
    {
      id: 'pcm-a2-3',
      level: 'A2',
      titleAr: 'فعل الملكية (get) والتواجد المزدوج (e get / no get)',
      titleTarget: 'Possession & Existential "get": get vs dey',
      summaryAr:
        'يُستخدم الفعل **get** في البيدجن ليعني "يمتلك / عنده" (بدلاً من have غالباً)، كما يدخل مع الضمير المحايد **e get** ليؤدي معنى الوجود والتعجب ("يوجد / هناك أشياء")!',
      formulas: [
        { labelAr: 'الملكية الشخصية', pattern: 'الفاعل + get + المملوك (مثال: I get two sisters لديّ أختان)' },
        { labelAr: 'الوجود التعميمي', pattern: 'E get + اسم (مثال: E get one man يوجد رجل ما / ذات مرة كان هناك رجل)' },
      ],
      explanationAr: [
        'انتبه لاستعمال **get** في الحاضر للدلالة على الحيازة الدائمة: I **get** money (معي مال)، She **get** sense (هي ذكية/عاقلة)، You **no get** problem (ليس عندك مشكلة).',
        'أما التعبير **E get as...** أو **E get one...** فيُفتتح به السرد والحكايات والأمثال ليعني "يوجد": **E get** one time wey we travel (ذات مرة عندما سافرنا)، **E get** some people wey no dey hear word (يوجد أناس لا يسمعون النصيحة!).',
        'وللحصول على شيء أو التحوّل لحيازته، نجمع **don + get**: I **don** get new job (لقد حصلتُ للتو على وظيفة جديدة).',
      ],
      examples: [
        { target: 'My papa get big farm for village.', ar: 'أبي يمتلك مزرعة كبيرة في القرية.' },
        { target: 'I no get time for wahala today.', ar: 'ليس لدي وقت للمشاكل اليوم (wahala = متاعب).' },
        { target: 'E get one thing wey I wan tell you.', ar: 'يوجد شيء واحد أريد أن أخبرك به.' },
        { target: 'Make sure say you get your passport before flight.', ar: 'تأكد من أن جواز سفرك بحوزتك قبل الرحلة.' },
      ],
      mistakes: [
        {
          wrong: 'I am having two brothers.',
          right: 'I get two brothers.',
          whyAr: 'الملكية في Naijá تستخدم الفعل الثابت get (لا have/having).',
        },
        {
          wrong: 'There has one man wey come here.',
          right: 'E get one man wey come here.',
          whyAr: 'التركيب الوجودي القصصي في البيدجن النيجيرية هو E get وليس There has.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة المعبرة عن "هل لديك ماء بارد؟" (cold water)؟',
          options: ['You dey cold water?', 'You get cold water?', 'You na cold water?', 'You bin cold water?'],
          answerIndex: 1,
          explanationAr: 'فعل التملك الشخصي في البيدجن هو get، مع بقاء ترتيب السؤال بدون عكس.',
        },
        {
          promptAr: 'ما معنى العبارة الافتتاحية "E get why I talk so"?',
          options: [
            'لا أعرف لماذا قلت ذلك',
            'يوجد سبب لما قلته / هناك حكمة من قولي هكذا',
            'حصلتُ على إجابة',
            'لم أقل ذلك أبداً',
          ],
          answerIndex: 1,
          explanationAr: 'E get why ("there is a reason why") تعبير اصطلاحي شائع يعني "ثمة سبب وراء قولي ذلك".',
        },
      ],
    },
    {
      id: 'pcm-a2-4',
      level: 'A2',
      titleAr: 'ربط القول والإدراك بـ (say) والموصول العام (wey)',
      titleTarget: 'Complementizer "say" & Relative Marker "wey"',
      summaryAr:
        'تنفرد البيدجن النيجيرية باستخدام كلمتين سحريتين لربط كل الجمل الفرعية: **say** (الذي تطور من فعل القول ليصبح أداة المفعولية "أنّ"!) و **wey** (أداة الوصل الشاملة "الذي/التي/حيث/عندما")!',
      formulas: [
        { labelAr: 'الربط المفعولي ("أنّ")', pattern: 'فعل الإدراك/القول (know / hear / think / tell / see) + say + الجملة الفرعية' },
        { labelAr: 'الموصول الشامل', pattern: 'الاسم + wey + الجملة الموصولة (للبشر والأشياء والمكان والزمان)' },
      ],
      explanationAr: [
        'الكلمة **say** بعد أي فعل قول أو تفكير أو حس لا تعني "يقول"، بل تعادل "that / أنّ": I know **say** you dey try (أعلم *أنك* تحاول)، She hear **say** market don close (سمعتْ *أن* السوق قد أُغلق)، Make sure **say** you lock door (تأكد *من أن* تغلق الباب).',
        'أما الأداة **wey** فهي أداة الوصل الوحيدة في Naijá: The man **wey** come yesterday (الرجل الذي أتى أمس)، The food **wey** I cook (الطعام الذي طبختُه)، The place **wey** we meet (المكان الذي التقينا فيه)، The time **wey** e rain (الوقت الذي أمطرت فيه)!',
        'انتبه: عند الإشارة لمفعول به عائد داخل جملة الصلة بـ wey، خاصة العاقل أو عند وجود حرف جر، تُعيد النيجيريةُ الضميرَ في موضعه ("الضمير العائد" مثل العربية!): The boy wey I give **am** book (الولد الذي أعطيتُ**ه** كتاباً)!',
      ],
      examples: [
        { target: 'I hear say you don buy new car.', ar: 'سمعتُ أنك اشتريتَ سيارة جديدة.' },
        { target: 'The girl wey wear red dress na my sister.', ar: 'الفتاة التي ترتدي فستاناً أحمر هي أختي.' },
        { target: 'This na the shop wey I dey buy rice.', ar: 'هذا هو المتجر الذي أشتري منه الأرز.' },
        { target: 'The person wey you give am the money don travel.', ar: 'الشخص الذي أعطيتَه المال قد سافر (عودة الضمير am!).' },
      ],
      mistakes: [
        {
          wrong: 'The man who came yesterday / I know that he is good (إدخال الإنجليزية who و that).',
          right: 'The man wey come yesterday / I know say e good.',
          whyAr: 'تستعمل Naijá الأصيلة wey للموصول كله، و say رابطاً للجمل المفعولية بعد الأفعال الذهنية.',
        },
        {
          wrong: 'I think that to say he go come (حشو في ربط الجملة).',
          right: 'I think say e go come.',
          whyAr: 'تكفي say وحدها مباشرة بعد think/believe/know لفتح الجملة الفرعية.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما أداة الربط الصحيحة في: "I no know ____ e travel" (لم أعرف أنه سافر)؟',
          options: ['wey', 'say', 'make', 'dey'],
          answerIndex: 1,
          explanationAr: 'بعد أفعال العلم والمعرفة والقول تأتي الأداة say بمعنى "أنّ".',
        },
        {
          promptAr: 'ما الوظيفة النحوية للضمير "am" في "The friend wey I call am yesterday"؟',
          options: [
            'خطأ مطبعي يجب حذفه',
            'ضمير عائد (Resumptive Pronoun) يربط المفعول بالموصول wey تماماً كالضمير العائد في العربية',
            'أداة نفي',
            'علامة جمع',
          ],
          answerIndex: 1,
          explanationAr: 'تُشابه البيدجن النيجيرية اللغة العربية في إبقاء الضمير العائد داخل جملة الصلة لتوضيح الموقع الإعرابي للموصول wey.',
        },
      ],
    },
    {
      id: 'pcm-a2-5',
      level: 'A2',
      titleAr: 'الانعكاس بالجسد (body) والصفات الوصفية التي تعمل كأفعال',
      titleTarget: 'Stative Adjectival Verbs & Reflexive "body"',
      summaryAr:
        'في سمة إفريقية أصيلة، معظم الصفات في Naijá هي في حقيقتها *أفعال وصفية* لا تحتاج إلى رابطة! فتقول "E fine" (إنه جميل) لا "E is fine"؛ كما يُبنى الانعكاس بكلمة **body** ("الجسد = النفس") أو **myself/himself**.',
      formulas: [
        { labelAr: 'الصفة كفعل مستقل', pattern: 'الفاعل + (dey/don/go) + الصفة مباشرة (مثال: The soup sweet الحساء لذيذ؛ My leg dey pain me ساقي تؤلمني)' },
        { labelAr: 'الانعكاس التقليدي', pattern: 'الفاعل + الفعل + (possessive) + body (أو -self)' },
      ],
      explanationAr: [
        'لا تقل *The food is sweet* أو *He is tall* في البيدجن النيجيرية الأصيلة؛ الصفة هنا تتصرف كفعل كامل يأخذ علامات الزمن والنفي مباشرة: The food **sweet** (الطعام لذيذ)، Weather **dey hot** (الطقس حار)، You **don tall**! (لقد طُلْتَ كثيراً!)، E **no good** (ليس جيداً).',
        'الأمثلة الشائعة للأفعال الوصفية: fine (جميل/جيد)، sweet (لذيذ/ممتع)، big (كبير)، plenty (كثير)، tire (متعب: I **don tire** تعبتُ)، hungry (جائع: I **dey hungry**)، vex (غاضب: No **vex** لا تغضب!).',
        'للتعبير عن الانعكاس الجسدي أو النفسي يشيع استخدام كلمة **body**: Calm your **body** down (اهدأ)، E dey enjoy im **body** / E dey enjoy imself (يستمتع بنفسه)، Look your **body** for mirror.',
      ],
      examples: [
        { target: 'This your shirt fine well-well!', ar: 'قميصك هذا جميل جداً!' },
        { target: 'I don tire because the journey far.', ar: 'لقد تعبتُ لأن الرحلة بعيدة.' },
        { target: 'Abeg, no vex, na mistake.', ar: 'أرجوك، لا تغضب، إنه خطأ غير مقصود.' },
        { target: 'She dey take care of im body well.', ar: 'هي تعتني بنفسها (بجسمها) جيداً.' },
      ],
      mistakes: [
        {
          wrong: 'The food is sweet (أو The house be big).',
          right: 'The food sweet (أو The house big).',
          whyAr: 'الصفات في البيدجن أفعال وصفية تدخل مباشرة بعد الفاعل (أو مع dey/don/go) دون حاجة إلى رابطة is أو be.',
        },
        {
          wrong: 'I am angry on you.',
          right: 'I dey vex with you (أو You dey vex me).',
          whyAr: 'الحالة الشعورية تُصاغ بالفعل الوصفي vex ومعه dey للاستمرار.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الأكثر أصالة لقول "سيكون الجو بارداً في الليل"؟',
          options: ['The night go be coldness.', 'Cold go be for night.', 'Night go cold.', 'Night dey be cold.'],
          answerIndex: 2,
          explanationAr: 'لأن الصفة cold تعمل كفعل وصفي، تقف مباشرة بعد علامة المستقبل go: Night go cold.',
        },
        {
          promptAr: 'ماذا تعني الجملة النيجيرية الشائعة "I don tire!"؟',
          options: ['اشتريتُ إطار سيارة', 'لقد تعبتُ / أُنهكتُ تماماً', 'سأرتاح غداً', 'أعمل بجد الآن'],
          answerIndex: 1,
          explanationAr: 'tire فعل وصفي بمعنى "متعب"، ومع don يعبر عن الوصول لحالة الإرهاق التام.',
        },
      ],
    },

    // ======================== B1 ========================
    {
      id: 'pcm-b1-1',
      level: 'B1',
      titleAr: 'الأفعال المتسلسلة (Serial Verb Constructions: carry go, bring come, take... do)',
      titleTarget: 'Serial Verb Constructions (SVCs)',
      summaryAr:
        'تورّثت البيدجن النيجيرية من لغات اليوروبا والإغبو بنية "تتابع الأفعال المتسلسلة" دون حرف عطف: يجتمع فعلان أو ثلاثة في جملة واحدة ليشكلا حدثاً واحداً متصلاً مثل "يأخذ الكتاب يمضي به = يوصله"، و"يعطيه لك = لأجلك".',
      formulas: [
        { labelAr: 'الاتجاه (نحو/بعيداً)', pattern: 'فعل الحركة/الحمل + come (نحو المتكلم) / go (بعيداً عن المتكلم)' },
        { labelAr: 'الوسيلة والأداة', pattern: 'take + الأداة/المفعول + الفعل الرئيسي (مثال: Take knife cut am اقطعه بالسكين)' },
        { labelAr: 'الفائدة (لأجل)', pattern: 'الفعل + give + المستفيد (مثال: Buy rice give me اشترِ لي أرزاً)' },
      ],
      explanationAr: [
        'انظر كيف تصوغ Naijá معاني حروف الجر بأفعال مساعدة متسلسلة! بدلاً من "Bring it here"، تقول: **Carry am come** (احمله تعال به = أحضره). وبدلاً من "Take it away"، تقول: **Carry am go** (احمله واذهب).',
        'للتعبير عن الوسيلة والأداة، تتصدر كلمة **take** مع الأداة الفعلَ الثاني: **Take** water wash your hand (اغسل يدك بالماء — حرفياً: خذ ماءً واغسل يدك!)؛ **Take** style talk to am (تحدث إليه بلطف/بأسلوب).',
        'للتعبير عن فعل شيء لصالح شخص آخر نختم بـ **give** + الشخص: Cook food **give** us (اطبخ لنا طعاماً)، Open door **give** the visitor (افتح الباب للضيف).',
      ],
      examples: [
        { target: 'Abeg carry that chair come here.', ar: 'من فضلك أحضر ذلك الكرسي إلى هنا.' },
        { target: 'She take spoon chop the soup.', ar: 'أكلتْ الحساء بالملعقة (take + أداة + فعل).' },
        { target: 'Go market buy tomato give mama.', ar: 'اذهب إلى السوق واشترِ طماطم لأمي.' },
        { target: 'The thief run enter inside bush.', ar: 'ركض اللص ودخل إلى الغابة (run + enter).' },
      ],
      mistakes: [
        {
          wrong: 'She chop the soup with using a spoon.',
          right: 'She take spoon chop the soup.',
          whyAr: 'التعبير الأنيق والأصيل عن الوسيلة في النيجيرية يستخدم تسلسل الأفعال (take + أداة + فعل) دون تكرار with.',
        },
        {
          wrong: 'Carry the bag and go.',
          right: 'Carry the bag go.',
          whyAr: 'الأفعال المتسلسلة (SVCs) تندمج معاً في حدث واحد دون وضع أداة العطف and بينها.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما المقصود بالتركيب المتسلسل "Run go call your papa"?',
          options: [
            'اهرب من أبيك',
            'اركض واذهب ونادِ أباك فوراً (بسرعة)',
            'اتصل بأبيك بالهاتف',
            'اجرِ خلف السيارة',
          ],
          answerIndex: 1,
          explanationAr: 'تتابع الأفعال الثلاثة (run + go + call) يعطي دلالة السرعة والانطلاق في الحدث الواحد.',
        },
        {
          promptAr: 'كيف تقول بأسلوب الأفعال المتسلسلة "اكتب لي هذه الرسالة"؟',
          options: [
            'Write this letter give me.',
            'Write this letter with me.',
            'Take this letter give me.',
            'Come write this letter.',
          ],
          answerIndex: 0,
          explanationAr: 'إلحاق give + المستفيد في آخر السلسلة يؤدي وظيفة حرف الجر "لـ / لأجلي" (benefactive).',
        },
      ],
    },
    {
      id: 'pcm-b1-2',
      level: 'B1',
      titleAr: 'المقارنة بالزيادة بـ (pass) والتفضيل المطلق',
      titleTarget: 'Comparison with "pass" (Comparative & Superlative)',
      summaryAr:
        'لا توجد لاحقة مثل -er/-est للمقارنة في البيدجن النيجيرية؛ بل تتحقق المقارنة عبر إضافة الفعل المتسلسل **pass** ("يتفوق على / أكثر من") بعد الصفة، وبإضافة **all** بعد pass للتفضيل المطلق!',
      formulas: [
        { labelAr: 'المقارنة', pattern: 'أ + الصفة + pass + ب (مثال: E tall pass me هو أطول مني)' },
        { labelAr: 'التفضيل الأعلى', pattern: 'أ + الصفة + pass all (أو pass everybody)' },
      ],
      explanationAr: [
        'استعمال الفعل **pass** للمقارنة يطابق حرفياً بنية لغات غرب إفريقيا: Lagos big **pass** Ibadan (لاغوس أكبر من إبادان)، Rice sweet **pass** beans (الأرز ألذ من الفاصوليا)، Today hot **pass** yesterday (اليوم أحرّ من أمس).',
        'حتى عند مقارنة الأفعال نفسها والكميات نضع pass بعد الفعل: E dey work **pass** you (يعمل أكثر منك)، I love am **pass** anything (أحبه أكثر من أي شيء).',
        'كما تُستخدم **pass** مستقلة للتعجب والمبالغة ("تجاوز الحد"): This rain **don pass** normal! (هذا المطر فاق الحد المعقول!).',
      ],
      examples: [
        { target: 'My elder brother tall pass me.', ar: 'أخي الأكبر أطول مني.' },
        { target: 'Na she sabi book pass for our class.', ar: 'هي الأذكى (الأكثر علماً بالكتب) في صفنا.' },
        { target: 'Health better pass wealth.', ar: 'الصحة أفضل من الثروة.' },
        { target: 'This phone expensive pass all the ones for shop.', ar: 'هذا الهاتف هو الأغلى بين كل الهواتف في المتجر.' },
      ],
      mistakes: [
        {
          wrong: 'He is taller than me.',
          right: 'E tall pass me.',
          whyAr: 'تستبدل البيدجن صيغة -er + than بالفعل التفضيلي pass مباشرة بعد الصفة.',
        },
        {
          wrong: 'She is the most fine girl.',
          right: 'Na she fine pass all (أو She fine pass everybody).',
          whyAr: 'التفضيل المطلق يجمع الصفة الوصفية مع pass all / pass everybody.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الترجمة الطبيعية لـ "الرياضيات أصعب من الإنجليزية" (hard = صعب)؟',
          options: [
            'Maths hard more than English.',
            'Maths hard pass English.',
            'Maths pass hard English.',
            'Maths dey harder English.',
          ],
          answerIndex: 1,
          explanationAr: 'للمقارنة نضع الفعل pass مباشرة بعد الصفة الوصفية hard.',
        },
        {
          promptAr: 'كيف تعبّر عن التفضيل المطلق "هذا الطعام هو الألذ على الإطلاق"؟',
          options: ['This food sweet pass all.', 'This food sweetest.', 'This food very pass sweet.', 'This food don pass sweet.'],
          answerIndex: 0,
          explanationAr: 'التركيب pass all بعد الصفة يصنع التفضيل الأعلى المطلق.',
        },
      ],
    },
    {
      id: 'pcm-b1-3',
      level: 'B1',
      titleAr: 'الشرط الحقيقي والافتراضي (if / suppose say / for don)',
      titleTarget: 'Conditionals: Real (if) & Counterfactual (if say / for don)',
      summaryAr:
        'يُبنى الشرط الممكن بـ **if** مع جواب مستقبل (**go**)، أما الشرط الافتراضي المستحيل في الماضي ("لو كنتُ... لكنتُ قد...") فيتألق بالتركيبة المميزة **for don** (أو **for**) في جواب الشرط!',
      formulas: [
        { labelAr: 'الشرط الممكن', pattern: 'If + فاعل + فعل (حاضر/تام don) ← فاعل + go + فعل' },
        { labelAr: 'الشرط الافتراضي الماضي (Counterfactual)', pattern: 'If (to say / say) + فاعل + bin + فعل ← فاعل + for don + فعل' },
      ],
      explanationAr: [
        'الشرط الحقيقي ميسور جداً: **If** you work hard, you **go** succeed (إذا اجتهدتَ فستنجح). لاحظ أن الجملة الشرطية قد تستعمل don لتعني إتمام الشرط أولاً: **If** you **don** finish, call me (إذا انتهيتَ فاتصل بي).',
        'التركيب الفريد للندم والافتراض الماضي هو **for don** أو **for** (الموازي لـ would have): **If** I **bin** get money, I **for don** buy car (لو كان معي مال، لاشتريتُ سيارة)، **If to say** I know, I **for no** go (لو كنتُ أعلم لما ذهبتُ!).',
        'العبارة الاستهلالية **If to say** أو **Suppose say** تعزز الطابع الخيالي غير المتحقق في الحوار والمناظرات.',
      ],
      examples: [
        { target: 'If rain fall today, we no go go farm.', ar: 'إذا هطل المطر اليوم، فلن نذهب إلى المزرعة.' },
        { target: 'If to say you call me earlier, I for don wait for you.', ar: 'لو كنتَ اتصلتَ بي أبكر، لكنتُ قد انتظرتُك.' },
        { target: 'Suppose say I no reach house early, no lock gate.', ar: 'لو افترضنا أنني لم أصل للبيت باكراً، لا تقفل البوابة.' },
        { target: 'If you no chop, you no go get power.', ar: 'إذا لم تأكل، فلن تكون لديك طاقة.' },
      ],
      mistakes: [
        {
          wrong: 'If I had money, I would have bought it.',
          right: 'If I bin get money, I for don buy am.',
          whyAr: 'الشرط التخييلي في Naijá يستخدم bin في جملة الشرط و for don (للفاعل أو for no للنفي) في الجواب.',
        },
        {
          wrong: 'If you go come tomorrow, I go see you.',
          right: 'If you come tomorrow, I go see you.',
          whyAr: 'فعل الشرط بعد if لا يأخذ جسيم المستقبل go في البداية بل يكتفي بالفعل المجرد.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما دلالة التركيب "I for don reach Lagos by now"؟',
          options: [
            'سأصل إلى لاغوس غداً',
            'لكنتُ قد وصلتُ إلى لاغوس بحلول الآن (ولكنني لم أفعل)',
            'أنا أسكن في لاغوس',
            'لا أريد الذهاب إلى لاغوس',
          ],
          answerIndex: 1,
          explanationAr: 'for don في جواب الشرط الضمني أو الصريح تدل على افتراض لم يتحقق ("would have").',
        },
        {
          promptAr: 'كيف ننفي عبارة جواب الشرط الافتراضي "I for tell you" (لو علمتُ ما كنتُ لأخبرك)؟',
          options: ['I no for don tell you.', 'I for no tell you (أو I for no don tell you).', 'I don no for tell you.', 'I never for tell you.'],
          answerIndex: 1,
          explanationAr: 'أداة النفي no تأتي مباشرة بعد for لتنفي جواب الشرط التخيلي: I for no tell you.',
        },
      ],
    },
    {
      id: 'pcm-b1-4',
      level: 'B1',
      titleAr: 'المبني للمجهول العام بـ (dem) والفعل المطاوع (don + فعل)',
      titleTarget: 'Impersonal Passive with "dem" & Middle Voice',
      summaryAr:
        'لا تحتوي البيدجن على صيغة صرفية للمبني للمجهول مثل *was built*؛ بل تصوغه بطريقتين عمليتين: إما إسناد الفعل للفاعل الجمع العام المجهول **dem** ("بَنَوْا / قيل")، أو جعل المفعول مبتدأً مع فعل مطاوع يصف الحالة الناتجة!',
      formulas: [
        { labelAr: 'المجهول بالفاعل العام', pattern: 'Dem + (don / dey / go) + الفعل + المفعول به' },
        { labelAr: 'المطاوع للحالة الناتجة', pattern: 'المفعول + (don / dey) + الفعل (مثل: Door don open انفتح الباب)' },
      ],
      explanationAr: [
        'لترجمة "سُرقت سيارتي" لا نغيّر شكل الفعل، بل نقول: **Dem don steal** my car (سرقوا سيارتي = سُرقت سيارتي)؛ ومثلها: **Dem say** price don go up (يُقال إن الأسعار ارتفعت)، **Dem born** am for Ibadan (وُلد في إبادان)!',
        'كما تدخل الكثير من الأفعال المتعدية مع موضوعها لتعطي معنى مطاوعاً تلقائياً: The cup **don break** (انكسر الكوب)، Food **don cook** (نضج الطعام)، The letter **don write** finish (كُتبت الرسالة).',
        'وإذا لزم ذكر الفاعل في خبر قانوني، نرجع للجملة النشطة الطبيعية، لأن المتحدث بالبيدجن يفضّل المبني للمعلوم الصريح على التعقيد.',
      ],
      examples: [
        { target: 'Dem don build new bridge for that area.', ar: 'بُني جسر جديد في تلك المنطقة (بَنَوا جسراً).' },
        { target: 'My phone don lost since yesterday.', ar: 'هاتفي مفقود (ضاع) منذ أمس.' },
        { target: 'Dem dey sell fresh fish for this market.', ar: 'يُباع السمك الطازج في هذا السوق.' },
        { target: 'Where dem born you?', ar: 'أين وُلدتَ؟ (حرفياً: أين ولدوك؟).' },
      ],
      mistakes: [
        {
          wrong: 'Where were you born? / The bridge was built.',
          right: 'Where dem born you? / Dem don build the bridge.',
          whyAr: 'تستعمل البيدجن الضمير المحايد العام dem في موضع الفاعل بدلاً من المبني للمجهول الإنجليزي.',
        },
        {
          wrong: 'The glass is brokened.',
          right: 'The glass don break.',
          whyAr: 'الأفعال لا تأخذ تصريف اسم المفعول -ed/-en؛ الجذر المجرد مع don يكفي للدلالة على الانكسار.',
        },
      ],
      quiz: [
        {
          promptAr: 'كيف تقول في البيدجن "يُحكى أن الامتحان كان سهلاً" (talk say / say = يقال)؟',
          options: [
            'It is said the exam easy.',
            'Dem talk say the exam bin easy.',
            'The exam was talk say easy.',
            'E dey said the exam easy.',
          ],
          answerIndex: 1,
          explanationAr: 'استخدام الفاعل العام dem + فعل القول يؤدي معنى المبني للمجهول الإخباري ("يُقال / يذكرون").',
        },
        {
          promptAr: 'ما الترجمة الأدق لجملة "The gate don lock"?',
          options: ['أُقفلت البوابة (وصارت مغلقة)', 'سأقفل البوابة', 'البوابة تفتح الآن', 'هم يقفلون البوابة'],
          answerIndex: 0,
          explanationAr: 'الفعل lock في صيغة المطاوعة مع don يفيد تحول الموضوع لحالة الإغلاق.',
        },
      ],
    },
    {
      id: 'pcm-b1-5',
      level: 'B1',
      titleAr: 'التكرار والتشديد (well-well, small-small, sharp-sharp, different-different)',
      titleTarget: 'Reduplication & Ideophones',
      summaryAr:
        'تستخدم البيدجن النيجيرية التكرار الإيقاعي (Reduplication) بفاعلية عالية: تكرار الصفة يشددها ("جداً")، وتكرار الظرف يصف الإيقاع ("رويداً رويداً")، وتكرار الاسم يجمع التنوع ("شتى الأنواع")!',
      formulas: [
        { labelAr: 'تشديد الصفة/الظرف', pattern: 'well-well (جيداً جداً) | quick-quick / sharp-sharp (بسرعة فائقة) | small-small (قليلاً قليلاً)' },
        { labelAr: 'تعدد الأنواع (الجمع النوعي)', pattern: 'kind-kind / different-different / big-big + اسم' },
      ],
      explanationAr: [
        'لا تقتصر أهمية التكرار على الزينة بل يحدد المعنى النحوي: **small** (صغير/قليل) مقابل **small-small** (تدريجياً وببطء وهدوء: Drive **small-small** قُدْ بتمهل)؛ **sharp-sharp** (حالاً دون إبطاء!).',
        'التكرار مع الأسماء أو الصفات قبل الاسم يعبّر عن الجمع الموصوف: **big-big** men (أعيان وكبار الشخصيات)، **different-different** tribes (قبائل شتى ومتنوعة)، **fine-fine** clothes (ملابس جميلة كثيرة).',
        'كما تحتوي البيدجن على كلمات إيحائية صوتية (Ideophones) موروثة من اللغات النيجيرية تصف الصوت والملمس: **gbam!** (صوت صدمة أو اتفاق قاطع "بالضبط!")، **kpata-kpata** (تماماً / كلياً: E don finish **kpata-kpata** انتهى تماماً!).',
      ],
      examples: [
        { target: 'I thank you well-well for everything.', ar: 'أشكرك شكراً جزيلاً جداً على كل شيء.' },
        { target: 'No rush, do the work small-small.', ar: 'لا تستعجل، أنجز العمل رويداً رويداً.' },
        { target: 'Come here sharp-sharp, I wan send you message.', ar: 'تعال هنا بسرعة فائقة، أريد إرسالك برسالة.' },
        { target: 'Different-different people come the party.', ar: 'حضر الحفلة أناس كثيرون من شتى الخلفيات.' },
      ],
      mistakes: [
        {
          wrong: 'I dey come fastly.',
          right: 'I dey come sharp-sharp (أو quick-quick).',
          whyAr: 'البيدجن تستبدل لاحقة -ly الإنجليزية بتكرار الظرف أو الصفة بأسلوب نيجيري حي.',
        },
        {
          wrong: 'Many big men (مقبول لكنه يفقد نكهة Naijá).',
          right: 'Big-big men (أو Big men dem).',
          whyAr: 'تكرار الصفة قبل الاسم الجمع من أبرز أساليب الجمع والتعظيم في البيدجن.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما المعنى الدقيق لـ "E don finish kpata-kpata"?',
          options: [
            'بدأ للتو',
            'انتهى كلياً ولم يبقَ منه أي شيء على الإطلاق',
            'سيبدأ قريباً',
            'نقص قليلاً فقط',
          ],
          answerIndex: 1,
          explanationAr: 'kpata-kpata ظرف إيحائي (Ideophone) يؤكد الإتمام التام أو النفاد الكلي.',
        },
        {
          promptAr: 'ما الفرق بين "small" و "small-small" في "Talk small-small"?',
          options: [
            'تحدث كثيراً وبسرعة',
            'تحدث بهدوء وتدرّج / بصوت خفيض وروية',
            'لا تتحدث أبداً',
            'تحدث عن أشياء صغيرة',
          ],
          answerIndex: 1,
          explanationAr: 'تكرار الظرف small-small يعني "شيئاً فشيئاً / بتمهل وهدوء".',
        },
      ],
    },

    // ======================== B2 ========================
    {
      id: 'pcm-b2-1',
      level: 'B2',
      titleAr: 'الجسيمات الختامية للتعبير والتأكيد (o, sha, sef, abi, na)',
      titleTarget: 'Clause-Final Discourse Particles (o, sha, sef, abi, na)',
      summaryAr:
        'لا تكتمل الطلاقة في النيجيرية بدون إتقان الجسيمات التي تقع في نهاية الجملة تماماً وتلخّص مشاعر المتكلم: **o** (للتحذير والود)، **sha** (للإصرار والتحفظ "على أي حال")، **sef** (للدهشة و"حتى/أيضاً")، و **na** الختامية للتأكيد الاستعطافي!',
      formulas: [
        { labelAr: 'الموقع الثابت', pattern: 'الجملة الكاملة + (o / sha / sef / abi / na)' },
      ],
      explanationAr: [
        'الجسيم **o** (أو oh) أشهر نهاية في غرب إفريقيا: يعبر عن التشديد أو النصح الودي أو التأكيد العاطفي: **I dey go o!** (ترى أنني مغادر الآن!)، **Sorry o** (آسف جداً لك)، **Shine your eye o!** (انتبه جيداً لنفسك!).',
        'الجسيم **sha** يعبر عن الاستسلام الواقعي أو التوكيد الجانبي ("على أي حال / المهم أن"): E hard, **sha** we go try (الأمر صعب، لكننا على أي حال سنحاول) أو I no get money **sha** (بصراحة/المهم أنني لا أملك مالاً).',
        'الجسيم **sef** (من self) يعادل "حتى" أو "نفسه/بالمقابل": You **sef** see am (أنت نفسك رأيته!)، Me **sef** I don tire (حتى أنا قد تعبتُ!)، Why you dey talk like that **sef**? (لماذا تتحدث هكذا أصلاً؟).',
      ],
      examples: [
        { target: 'Make you drive carefully o, road bad.', ar: 'قُدْ بحذر شديد أرجوك، الطريق سيئة (o للنصح والاهتمام).' },
        { target: 'Me sef no understand wetin happen.', ar: 'حتى أنا نفسي لم أفهم ما حدث (sef).' },
        { target: 'I no sabi the place, sha I go ask people.', ar: 'لا أعرف المكان، لكن على أي حال سأسأل الناس.' },
        { target: 'Answer me na, why you keep quiet?', ar: 'أجبني بالله عليك، لماذا التزمتَ الصمت؟ (na الختامية).' },
      ],
      mistakes: [
        {
          wrong: 'O make you careful (وضع o قبل الفعل أو الجملة).',
          right: 'Make you careful o.',
          whyAr: 'الجسيمات الخطابية o و sha و sef تأتي في نهاية العبارة أو بعد الضمير الموكد مباشرة لا في صدر الجملة.',
        },
        {
          wrong: 'You go come tomorrow o? (سؤال بانتظار "أليس كذلك" بنهاية o).',
          right: 'You go come tomorrow, abi?',
          whyAr: 'للسؤال التقريري ("أليس كذلك؟") نختم بـ abi، أما o فتقع بعد الجمل الخبرية والأمرية.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما دلالة كلمة "sef" في سؤال مندهش "Wetin happen sef?"؟',
          options: [
            'تدل على المستقبل البعيد',
            'تضفي نبرة استغراب وإلحاح ("ماذا حدث أصلاً / بحق السماء؟")',
            'تحوّل الجملة للمبني للمجهول',
            'تنفي السؤال',
          ],
          answerIndex: 1,
          explanationAr: 'في نهاية الأسئلة تضيف sef معنى التعجب والنفاد ("اصلاً / بالله عليك").',
        },
        {
          promptAr: 'أي جسيم ختامي يُستعمل للتنبيه الودي الحريص مثل "لا تنسَ مفتاحك!"؟',
          options: ['abi', 'na', 'o', 'bin'],
          answerIndex: 2,
          explanationAr: 'o في نهاية الأمر والخبر تعبّر عن الاهتمام العاطفي والتحذير اللطيف ("No forget your key o!").',
        },
      ],
    },
    {
      id: 'pcm-b2-2',
      level: 'B2',
      titleAr: 'التقديم والتركيز بـ (na ... be) والاسم المركّز',
      titleTarget: 'Focus & Cleft Constructions (na + Element + Clausal Rest)',
      summaryAr:
        'تُبرز البيدجن النيجيرية أي عنصر في الجملة (الفاعل، المفعول، المكان، السبب) عبر وضعه مباشرة بعد **na** في صدر الجملة، ثم إكمال الجملة بعده كصلة موصولة أو جملة مفعولية!',
      formulas: [
        { labelAr: 'التركيز على الفاعل/المفعول', pattern: 'Na + العنصر المؤكَّد + (wey / من دونها للفاعل) + باقي الجملة' },
        { labelAr: 'التركيز على السؤال', pattern: 'Na + (who / wetin / where / how) + الجملة؟' },
      ],
      explanationAr: [
        'انتبه لبلاغة **na** في التركيز: إذا رُكز المفعول أو الظرف: **Na** Lagos we dey go (لاغوس تحديداً هي التي نذهب إليها!)؛ **Na** money make man work (المال هو ما يدفع المرء للعمل).',
        'عند التركيز على السؤال تزداد الجملة حيوية وأصالة: **Na who** break the plate؟ (من بالضبط الذي كسر الطبق؟)، **Na wetin** you dey talk؟ (ما الذي تقوله تحديداً؟)، **Na how much** be this؟ (كم ثمن هذا؟).',
        'ونفي التركيز يبدأ بـ **No be**: **No be** me talk am (لستُ أنا من قال ذلك!)، **No be** today we start (لم نبدأ اليوم فقط!).',
      ],
      examples: [
        { target: 'Na you sabi how the matter go end.', ar: 'أنتَ بالذات من يدري كيف سينتهي الأمر.' },
        { target: 'No be small thing happen for town yesterday!', ar: 'ليس بالشيء الهين ما حدث في المدينة أمس (توكيد عكسي للعظمة)!' },
        { target: 'Na because of traffic make I reach late.', ar: 'بسبب الزحام تحديداً وصلتُ متأخراً.' },
        { target: 'Na which time the meeting go start?', ar: 'في أي وقت تحديداً سيبدأ الاجتماع؟' },
      ],
      mistakes: [
        {
          wrong: 'It is me who did it.',
          right: 'Na me do am.',
          whyAr: 'البنية الحصرية الطبيعية في Naijá تختصر كل ذلك في (Na + الضمير المفعول + الفعل): Na me do am.',
        },
        {
          wrong: 'No be I do am.',
          right: 'No be me do am.',
          whyAr: 'الضمير الواقع بعد na أو no be التوكيدية يأخذ صيغة الضمير القوية (me، him/am، dem) لا صيغة الفاعل I.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة المعبرة بدقة عن "لستُ أنا من أخذ الكتاب"؟',
          options: ['No be I take book.', 'I no be take book.', 'No be me take the book.', 'Na no me take the book.'],
          answerIndex: 2,
          explanationAr: 'بعد التركيز المنفي no be نستخدم الضمير التوكيدي me ثم الفعل.',
        },
        {
          promptAr: 'ماذا يعني التعبير النيجيري الشهير "No be small thing"?',
          options: ['أمر تافه جداً', 'أمر عظيم / خطير / مدهش للغاية (توكيد بالمبالغة السالبة)', 'شيء مفقود', 'لا يوجد أي شيء'],
          answerIndex: 1,
          explanationAr: 'النفي المزدوج البلاغي "ليس بالشيء الصغير" هو أسلوب توكيد شائع بمعنى "إنه لأمر عظيم جداً".',
        },
      ],
    },
    {
      id: 'pcm-b2-3',
      level: 'B2',
      titleAr: 'اكتمال الفعل مع (finish) والاستمرارية بـ (still dey / never still) وتغيّر الحال (come)',
      titleTarget: 'Aspectual Verbs: finish, still dey, come (Consequential)',
      summaryAr:
        'إلى جانب جسيمات ما قبل الفعل، تستخدم النيجيرية أفعالاً مساعدة لاحقة ومتسلسلة لإغناء المعنى الزماني: **finish** بعد الفعل لاكتماله ("تماماً")، و **come** قبل الفعل لتعني التسلسل الناتج ("فإذا به / ثم صار")!',
      formulas: [
        { labelAr: 'الاكتمال النهائي', pattern: 'الفاعل + (don) + الفعل + finish (مثال: I don chop finish أتممتُ أكلي)' },
        { labelAr: 'التتابع السردي (Narrative come)', pattern: 'الفاعل + come + الفعل الثاني (بمعنى: ثم / فأصبح / فجأة)' },
      ],
      explanationAr: [
        'لا تعني **come** قبل فعل آخر هنا "أتى جسدياً" بالضرورة، بل هي أداة سردية حية بمعنى "فانتهى به الأمر / ثم" (مثل -ka- في السواحيلية!): I tell am make e wait, e **come** vex! (طلبتُ منه الانتظار، فإذا به يغضب!)؛ Rain **come** spoil the road (ثم أفسد المطر الطريق).',
        'الفعل **finish** في نهاية العبارة الفاعلة يؤكد إتمام الحدث بالكامل: Dem **don** share the money **finish** (لقد قسموا المال وانتهوا تماماً).',
        'كما يجمع الزمن المركب بين عدة جسيمات بترتيب صارم: **bin dey** (كان يفعل مستمراً)، **bin don** (كان قد فعل بالفعل)، **go don** (سيكون قد فعل — المستقبل التام!): By tomorrow, we **go don** finish am (بحلول غدٍ سنكون قد أنهيناه)!',
      ],
      examples: [
        { target: 'By the time we reach there, dem go don close.', ar: 'بحلول وقت وصولنا إلى هناك، سيكونون قد أغلقوا بالفعل (go don).' },
        { target: 'When I reach house, mama bin dey cook.', ar: 'عندما وصلتُ للبيت، كانت أمي تطبخ (bin dey).' },
        { target: 'We wait for am, e no show, so we come go.', ar: 'انتظرناه، ولم يظهر، فإذا بنا نذهب.' },
        { target: 'Make you read the contract finish before you sign.', ar: 'اقرأ العقد حتى آخره تماماً قبل أن توقّع.' },
      ],
      mistakes: [
        {
          wrong: 'We don go bin finish (ترتيب جسيمات خاطئ).',
          right: 'We bin don finish (للماضي التام) / We go don finish (للمستقبل التام).',
          whyAr: 'ترتيب الجسيمات القبل-فعلية ثابت دائماً: [الزمن المطلق bin / go] يسبق [الاكتمال don] ثم [الاستمرار dey].',
        },
        {
          wrong: 'E finished to eat.',
          right: 'E don chop finish.',
          whyAr: 'للدلالة على تمام الحدث بفاعلية أكبر في البيدجن يقع finish في خاتمة السلسلة الفعلية بعد الفعل الرئيسي.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الترتيب الصحيح للجسيمات لقول "بحلول الساعة الخامسة، سيكون المطر قد توقف" (stop = يتوقف)؟',
          options: [
            'don go stop',
            'go don stop',
            'bin go stop',
            'dey go don stop',
          ],
          answerIndex: 1,
          explanationAr: 'المستقبل التام في Naijá يضع علامة المستقبل (go) قبل علامة الإتمام (don): go don stop.',
        },
        {
          promptAr: 'ما وظيفة كلمة "come" في "When I enter, everybody come look me"?',
          options: [
            'جاؤوا جميعاً نحوي',
            'رابط سردي يظهر التتابع المفاجئ أو النتيجة ("فإذا بالجميع ينظرون إليّ")',
            'علامة الزمن الماضي البعيد',
            'أداة نفي مهذبة',
          ],
          answerIndex: 1,
          explanationAr: 'come المتسلسلة (Sequential come) تدل على الانتقال والحدث المترتب في القصة.',
        },
      ],
    },
    {
      id: 'pcm-b2-4',
      level: 'B2',
      titleAr: 'الروابط المعقدة (even though, as long as, unless, instead make)',
      titleTarget: 'Complex Subordination & Concessives',
      summaryAr:
        'تنسج البيدجن النيجيرية الرفيعة جملاً معقدة عبر روابط مركبة واضحة مثل **even say / even though say** ("على الرغم من أن")، و **as far as / as long as** ("طالما")، و **unless say** ("ما لم")، و **instead make** ("بدلاً من أن").',
      formulas: [
        { labelAr: 'الاستدراك (رغم أن)', pattern: 'Even say / Even though (say) + جملة ← (still yet / but) + جملة' },
        { labelAr: 'الاستبدال والبديل', pattern: 'Instead make + فاعل + فعل (بدلاً من أن يفعل كذا)' },
      ],
      explanationAr: [
        'الكلمة **say** تستمر في العمل كداعم اختياري أو ملزم مع الروابط الفرعية: **Because say** (لأن)، **Even say** (حتى وإن)، **Unless say** (إلا إذا)، **Before say** (قبل أن).',
        'لتعبير "بدلاً من أن تفعل كذا" في البيدجن، نجمع **instead make**: **Instead make** you sitdown dey complain, get up work! (بدلاً من أن تجلس وتتذمر، انهض واعمل!).',
        'للترابط الزمني الدقيق: **As** (بمجرد أن / بينما: **As** e reach gate, e call me بمجرد أن وصل للبوابة اتصل بي)، **Before** (قبل أن)، **Since** (منذ أن / بما أن).',
      ],
      examples: [
        { target: 'Even say e no get plenty money, e dey always help people.', ar: 'على الرغم من أنه لا يملك مالاً كثيراً، فإنه يساعد الناس دائماً.' },
        { target: 'Instead make dem settle the matter, dem begin fight.', ar: 'بدلاً من أن يسوّوا المسألة، بدؤوا يتشاجرون.' },
        { target: 'As long as say you dey try your best, no fear.', ar: 'طالما أنك تبذل قصارى جهدك، فلا تخف.' },
        { target: 'I no go leave here unless say you pay me my balance.', ar: 'لن أغادر هنا ما لم تدفع لي الباقي.' },
      ],
      mistakes: [
        {
          wrong: 'Instead of to go there, stay here.',
          right: 'Instead make you go there, stay here.',
          whyAr: 'تجنب صيغ المصدر الإنجليزية (of to) بعد instead؛ في البيدجن يُفتح الفعل بالرابط المصدري make.',
        },
        {
          wrong: 'Even though that he tried, he failed.',
          right: 'Even though say e try, e no pass.',
          whyAr: 'تستبدل البيدجن الرابط that بعد الروابط بـ say.',
        },
      ],
      quiz: [
        {
          promptAr: 'أكمل العبارة: "____ you shout, talk with respect." (بدلاً من أن تصرخ...)',
          options: ['Instead for', 'Instead make', 'Unless make', 'Even say'],
          answerIndex: 1,
          explanationAr: 'instead make هي التركيبة النيجيرية القياسية لجملة "بدلاً من أن".',
        },
        {
          promptAr: 'ما وظيفة "say" في عبارة "Unless say rain stop..."؟',
          options: [
            'بمعنى "قل لي"',
            'مُكمل ربط الجملة الفرعية ("أنّ") الذي يتبع أدوات مثل unless و because و even',
            'أداة نفي',
            'علامة ماضٍ تام',
          ],
          answerIndex: 1,
          explanationAr: 'تعمل say بعد الروابط الثانوية كأداة تكميل نحوية (Complementizer).',
        },
      ],
    },
    {
      id: 'pcm-b2-5',
      level: 'B2',
      titleAr: 'التصريف الكلي للنفي القوي والشمولي (nobody, nothing, at all, kpa-kpa)',
      titleTarget: 'Negative Polarity & Negative Concord',
      summaryAr:
        'تسمح البيدجن النيجيرية — على غرار العربية والإسبانية — بـ "التطابق السلبي" (Negative Concord)، أي اجتماع أداتي نفي في الجملة لتأكيد الشمول السلبي ("لم أرَ أحداً أبداً")، مع استثمار مقويات نفي مثل **at all** و **kpa-kpa**.',
      formulas: [
        { labelAr: 'التطابق السلبي (Double Negative)', pattern: 'الفاعل + no (+ فعل) + nothing / nobody / nowhere (بمعنى التوكيد السلبي لا الإثبات!)' },
      ],
      explanationAr: [
        'انتبه تماماً: في البيدجن النيجيرية اجتماع النفي لا يبطل النفي بل **يقويه**! فتقول: I **no** see **nobody** (لم أرَ أحداً)، I **no** get **nothing** to lose (ليس لدي ما أخسره)، Nowhere **no** dey good pass home (لا مكان أفضل من البيت).',
        'عند وضع الكلمة السلبية في البداية تظل أداة النفي قبل الفعل أيضاً: **Nobody no** come today (لم يأتِ أحد اليوم)، **Nothing no** spoil (لم يفسد أي شيء).',
        'من أبرز علامات التمكّن استخدام مقوي النفي السريع **at all-at all** ("مطلقاً بالمرة") أو **for nothing**: I no like am **at all-at all**!',
      ],
      examples: [
        { target: 'I no know anything about that gist, nothing at all!', ar: 'لا أعرف شيئاً عن تلك القصة، لا شيء مطلقاً!' },
        { target: 'Nobody no fit enter this compound without pass.', ar: 'لا أحد يستطيع دخول هذا المجمع بدون تصريح.' },
        { target: 'I no see nobody for the office when I reach.', ar: 'لم أرَ أحداً في المكتب عندما وصلتُ.' },
        { target: 'We no dey fear nothing.', ar: 'نحن لا نخاف من أي شيء.' },
      ],
      mistakes: [
        {
          wrong: 'I saw nobody (أو I don’t see anybody فقط بأسلوب متأنجلز).',
          right: 'I no see anybody / I no see nobody.',
          whyAr: 'تعتمد البيدجن على وضع no قبل الفعل دائماً حتى مع الكلمات السلبية مثل nobody و nothing.',
        },
        {
          wrong: 'Nobody came today (إهمال نفي الفعل no).',
          right: 'Nobody no come today (أو No person come today).',
          whyAr: 'النفي التوافقي التوكيدي في البيدجن يحافظ على علامة النفي no أمام الفعل الرئيسي غالباً.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما المعنى الصحيح للجملة النيجيرية "E no get nothing inside pot"?',
          options: [
            'القدر ممتلئ تماماً',
            'لا يوجد أي شيء على الإطلاق داخل القدر (نفي تأكيدي)',
            'يوجد شيء قليل',
            'اشترى قدراً جديداً',
          ],
          answerIndex: 1,
          explanationAr: 'التوافق السلبي (no ... nothing) يؤكد انعدام وجود أي شيء تماماً دون أن يتحول لإثبات.',
        },
        {
          promptAr: 'ما الجملة المعبرة عن "لم ينم أحد ليلة أمس" بأسلوب Naijá الأصيل؟',
          options: [
            'Nobody sleep yesterday night.',
            'Nobody no sleep yesterday night.',
            'Everyone no sleep.',
            'Dem all never bin sleep.',
          ],
          answerIndex: 1,
          explanationAr: 'إدراج no قبل الفعل مع الفاعل المنفي nobody يطبق قاعدة النفي التوافقي القوي.',
        },
      ],
    },

    // ======================== C1 ========================
    {
      id: 'pcm-c1-1',
      level: 'C1',
      titleAr: 'التصغير واللغة المجازية والأفعال الاصطلاحية النيجيرية (shine eye, fall hand, enter)',
      titleTarget: 'Nigerian Pidgin Idiomatic Syntax & Metaphorical Verbs',
      summaryAr:
        'في المستوى الرفيع من البيدجن، تتحول تراكيب فعلية وجسدية بسيطة إلى استعارات قياسية بالغة العمق والإيجاز: مثل **fall hand** (يخيب الظن)، **shine eye** (ينتبه)، **yarn** (يتحدث/يسرد)، و **enter** (ينخرط في/يبدأ).',
      formulas: [
        { labelAr: 'التركيب الاصطلاحي الفعلي', pattern: 'الفاعل + (don/dey/no) + [فعل جسدي] + [اسم/ضمير]' },
      ],
      explanationAr: [
        'انظر كيف يتصرف التركيب الاصطلاحي مع ضمائر الملكية والمفعول: **fall my hand** (خذلتني / خيبتَ ظني!)، **blow my mind** (أدهشني)، **carry my matter for head** (أخذ أمري بجدية وتفانٍ).',
        'من أهم الأفعال الرفيعة والمتداولة في الصحافة الإذاعية النيجيرية (مثل Wazobia FM و BBC Pidgin): **kpeme / quench** (مات/تعطل)، **wahala** (عناء/مشكلة)، **gbege** (ورطة/أزمة)، **yarn** (يدردش/يحكي)، **tory** (قصة/خبر)، **beta** (أفضل/يتحسن).',
        'تتحرك هذه التعبيرات مع كل جسيمات الزمن كأفعال كاملة: E **don** fall my hand، No **go** enter gbege o! (إياك أن تدخل في ورطة!).',
      ],
      examples: [
        { target: 'Abeg no fall my hand for front of visitors!', ar: 'أرجوك لا تُحرجني / لا تخيّب أملي أمام الضيوف!' },
        { target: 'You gats shine your eye well for big city like Lagos.', ar: 'عليك أن تفتح عينيك وتتيقظ جيداً في مدينة كبيرة مثل لاغوس.' },
        { target: 'Na real tory be this, I no dey yarn wash.', ar: 'هذه قصة حقيقية، أنا لا أتحدث بترّهات أو مبالغات.' },
        { target: 'That guy carry the company work for head.', ar: 'أخذ ذلك الشاب عمل الشركة على عاتقه بكل جدية.' },
      ],
      mistakes: [
        {
          wrong: 'You fall the hand of me.',
          right: 'You fall my hand.',
          whyAr: 'الاصطلاح يتطلب ضمير الملكية المدمج بين الفعل و hand (my hand / im hand / our hand).',
        },
        {
          wrong: 'Shine eye yourself.',
          right: 'Shine your eye.',
          whyAr: 'التركيب ثابت بضمير الملكية أمام eye: shine your eye / I don shine my eye.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما معنى العبارة النيجيرية "That mechanic fall my hand well-well"?',
          options: [
            'أوقع الميكانيكي مفاتيحي من يدي',
            'خيّب الميكانيكي ظني بشدة (لم يفِ بوعده أو أفسد العمل)',
            'ساعدني الميكانيكي مجاناً',
            'صافحني الميكانيكي بحرارة',
          ],
          answerIndex: 1,
          explanationAr: 'fall [someone’s] hand اصطلاح رئيسي في نيجيريا يعني الخذلان وتخييب الآمال.',
        },
        {
          promptAr: 'ماذا ينصحك شخص يقول "Shine your eye o!"؟',
          options: [
            'اذهب لتنام مبكراً',
            'كن متيقظاً وحذراً ولا تدع أحداً يخدعك',
            'نظّف نظارتك',
            'ابتسم للكاميرا',
          ],
          answerIndex: 1,
          explanationAr: 'shine your eye تعني اليقظة والانتباه الشديدين في التعاملات.',
        },
      ],
    },
    {
      id: 'pcm-c1-2',
      level: 'C1',
      titleAr: 'التصريف الصحفي والإعلامي الرسمي (BBC Pidgin / Wazobia Register)',
      titleTarget: 'Standardized Broadcast & Written Naijá Grammar',
      summaryAr:
        'تطوّرت في نيجيريا صيغة قياسية محترمة للبيدجن تُستخدم في نشرات الأخبار العالمية والأفلام والتوعية الصحية؛ وتمزج بين القواعد البيدجنية الصارمة والمفردات المؤسسية بدقة ومنهجية إملائية مقنّنة.',
      formulas: [
        { labelAr: 'أسلوب الخبر الصحفي', pattern: 'المؤسسة/المصدر + talk say / tok say + [الخبر بـ don / dey / go]' },
        { labelAr: 'الإسناد المعقد', pattern: 'Wetin + الفاعل + فعل + be say... (ما قيل / ما حدث هو أنّ...)' },
      ],
      explanationAr: [
        'في الأخبار المكتوبة بالبيدجن القياسية، تُضبط التهجئة والربط الدقيق: **di** (بدل the أحياناً في النظام الصوتي الأكاديمي مثل نظام Naijá Languej Akademi)، **tok** (بدل talk)، **pipo** (بدل people)، **goment** (الحكومة)، **kontri** (البلد). في النحو المدرسي والإعلامي يلتزم الطرفان بنفس البنية التركيبية.',
        'تكْثُر صيغ الإطار الخبري الافتتاحي: **According to wetin** dem tok... (وفقاً لما قيل)، **Dis wan come afta**... (يأتي هذا بعد أن...)، **Di main tin be say**... (المسألة الجوهرية هي أنّ...).',
        'تُصاغ العناوين الصحفية بإيجاز مكثف: "Goment don announce new law" (أعلنت الحكومة قانوناً جديداً)، "Fuel price don rise again" (ارتفع سعر الوقود مجدداً).',
      ],
      examples: [
        { target: 'Di main tin wey pipo dey ask be say: how economy go better?', ar: 'السؤال الرئيسي الذي يطرحه الناس هو: كيف سيتحسن الاقتصاد؟' },
        { target: 'Dis announcement come afta di meeting wey hold for Abuja.', ar: 'يأتي هذا الإعلان عقب الاجتماع الذي عُقد في أبوجا.' },
        { target: 'Police don tok say dem dey investigate di matter.', ar: 'أعلنت الشرطة أنها تحقق في المسألة.' },
        { target: 'Experts don warn say climate change fit affect harvest.', ar: 'حذر الخبراء من أن تغير المناخ قد يؤثر على الحصاد.' },
      ],
      mistakes: [
        {
          wrong: 'Police have said that they are investigating (التحول المفاجئ للإنجليزية وسط نص Naijá).',
          right: 'Police don tok say dem dey investigate di matter.',
          whyAr: 'تحافظ النيجيرية الإعلامية على نسق جسيماتها الأصيلة (don, say, dey) حتى مع المصطلحات الرسمية الحديثة (investigate, climate change).',
        },
        {
          wrong: 'The thing what people ask is...',
          right: 'Di tin wey pipo dey ask be say...',
          whyAr: 'الرابط الموصول دائماً wey والتكميل دائماً be say.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الإخبارية المتماسكة بأساسيات النيجيرية القياسية لخبر: "أعلنت اللجنة أنها ستصدر التقرير غداً"؟',
          options: [
            'Committee has announced they will release report tomorrow.',
            'Di committee don announce say dem go release di report tomorrow.',
            'Di committee dey announce make dem release tomorrow.',
            'Committee na announce say dem go release tomorrow.',
          ],
          answerIndex: 1,
          explanationAr: 'اجتمع الإنجاز التام للخبر (don announce) والربط التكميلي (say) والمستقبل (go release) بدقة.',
        },
        {
          promptAr: 'ماذا تعني الصياغة الافتتاحية "Dis wan come afta..." في التقارير؟',
          options: [
            'تأتي هذه الخطوة بعد أن...',
            'الانتهاء من التقرير',
            'رفض المقترح',
            'تكرار المشكلة',
          ],
          answerIndex: 0,
          explanationAr: 'أسلوب تحريري متواتر يربط الحدث الراهن بخلفيته المباشرة.',
        },
      ],
    },
    {
      id: 'pcm-c1-3',
      level: 'C1',
      titleAr: 'التصريف النسبي للزمان والأحداث المعلقة (before, till, as soon as, while)',
      titleTarget: 'Complex Temporal & Aspectual Sequencing',
      summaryAr:
        'تميّز النيجيرية الدقيقة بين الحدث السابق والحدث اللاحق في السرد بوضع الأداة الزمنية ثم ربطها بزمن الجملة الرئيسي باستخدام **don** أو **never** أو **come**.',
      formulas: [
        { labelAr: 'قبل أن (في الماضي/المستقبل)', pattern: 'Before + فاعل + (even) + فعل ← فاعل + don / bin don / go don + فعل' },
        { labelAr: 'إلى أن / حتى (till)', pattern: 'فعل أول ... till + فاعل + فعل ثانٍ (أو till + تعبير زمني)' },
      ],
      explanationAr: [
        'استعمال **never** في سياق زمني بعد before أو till بديع للغاية: **Before** I reach house, rain **don** already start (قبل أن أصل إلى البيت، كان المطر قد بدأ بالفعل)؛ Wait here **till** e come back (انتظر هنا حتى يعود).',
        'عندما يسبق الفعل التام الحدث الرئيسي في السرد: **As e don** finish work, e **come** go rest (بمجرد أن أنهى عمله، ذهب ليستريح). لاحظ تزاوج **don** مع **as** لإظهار اكتمال الشرط الزمني!',
        'للحدثين المتزامنين في الماضي نجمع **while** (أو **as**) مع **bin dey**: **As** we **bin dey** talk, power **come** go off (بينما كنا نتحدث، انقطعت الكهرباء فجأة!).',
      ],
      examples: [
        { target: 'As I don hear the news, I come quickly call my mama.', ar: 'بمجرد أن سمعتُ الخبر، اتصلتُ بأمي سريعاً.' },
        { target: 'Before you even blink eye, the bus don vanish.', ar: 'قبل أن تطرف عينك حتى، كانت الحافلة قد اختفت!' },
        { target: 'We bin dey chop when light come back.', ar: 'كنا نأكل عندما عادت الكهرباء.' },
        { target: 'Keep on dey try till you get wetin you want.', ar: 'استمر في المحاولة حتى تحصل على ما تريد.' },
      ],
      mistakes: [
        {
          wrong: 'While we were eating, light came back.',
          right: 'As we bin dey chop, light come back (أو NEPA bring light).',
          whyAr: 'الماضي المستمر المتزامن في البيدجن هو bin dey + الجذر.',
        },
        {
          wrong: 'Before I will go, I will pay.',
          right: 'Before I go, I go pay.',
          whyAr: 'بعد الروابط الزمنية مثل before و when و as لا نستخدم علامة المستقبل go قبل الفعل الأول.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "بمجرد أن وصلوا، بدأ الاجتماع"؟',
          options: [
            'As dem go reach, meeting start.',
            'As dem reach, meeting come start.',
            'As dem dey reach, meeting go start.',
            'Before dem reach, meeting start.',
          ],
          answerIndex: 1,
          explanationAr: 'as + ماضي الحدث، متبوعاً بالسرد الناتج come + الفعل يعبّر بدقة عن التتابع الفوري.',
        },
        {
          promptAr: 'كيف تعبر عن "قبل أن ننام، سنكون قد أتممنا الترتيب"؟',
          options: [
            'Before we go sleep, we finish.',
            'Before we sleep, we go don arrange finish.',
            'Before we bin sleep, we don arrange.',
            'After we sleep, we arrange.',
          ],
          answerIndex: 1,
          explanationAr: 'الفعل بعد before يبقى مجرداً (sleep)، والجواب يأخذ المستقبل التام (go don ... finish).',
        },
      ],
    },
    {
      id: 'pcm-c1-4',
      level: 'C1',
      titleAr: 'الربط بالاستمرار والمداومة (keep dey, continue dey, start to dey)',
      titleTarget: 'Aspectual Verb Chains (keep dey / start to dey / stop to dey)',
      summaryAr:
        'تُنتج البيدجن النيجيرية سلسلة أفعال مظهرية غنية عبر وصل أفعال المراحل (start, begin, continue, stop, keep) بالجسيم الاستمراري **dey** مباشرةً، لتحديد بداية أو دوام أو توقف العادة بدقة.',
      formulas: [
        { labelAr: 'الاستمرار في فعل شيء', pattern: 'keep (on) + dey + الفعل | continue + dey + الفعل' },
        { labelAr: 'الشروع في فعل مستمر', pattern: 'start (to) + dey + الفعل | begin + (dey) + الفعل' },
      ],
      explanationAr: [
        'انتبه إلى الجسيم **dey** الذي يلي أفعال الشروع والمداومة هنا: لا نقول *start working* بل **start dey work** (أو **start to dey work**)؛ ولا نقول *keep working* بل **keep dey work** (أو **dey go on**)!',
        'الفعل **begin** في السرد كثيراً ما يتصل مباشرة بالفعل دون رابط: People **begin** shout (بدأ الناس يصرخون) أو **begin dey** shout (أخذوا يصيحون باستمرار).',
        'وللتوقف عن عادة متكررة: **stop dey** + الفعل: E **don stop dey** smoke (توقف عن التدخين نهائياً).',
      ],
      examples: [
        { target: 'Since last year, things don start dey change small-small.', ar: 'منذ العام الماضي، بدأت الأمور تتغير شيئاً فشيئاً.' },
        { target: 'If you keep dey practice, your Naijá go sharp well-well.', ar: 'إذا واصلتَ الممارسة، فستصبح لغتك النيجيرية حادة وطليقة جداً.' },
        { target: 'My brother don stop dey drink soda.', ar: 'توقف أخي عن شرب المشروبات الغازية.' },
        { target: 'As the music play, everybody begin dey dance.', ar: 'عندما عُزفت الموسيقى، أخذ الجميع يرقصون.' },
      ],
      mistakes: [
        {
          wrong: 'E don stop smoking.',
          right: 'E don stop dey smoke (أو E don stop to smoke).',
          whyAr: 'تجنب صيغة -ing الإنجليزية؛ تستخدم البيدجن الجسيم الاستمراري dey لإظهار الاستمرارية المتوقفة.',
        },
        {
          wrong: 'Things begin to changing.',
          right: 'Things begin dey change.',
          whyAr: 'الفعل الرئيسي بعد dey يبقى مجرداً تماماً دون أي لاحقة تصريفية.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الصيغة الصحيحة لقول "واصِل المذاكرة!"؟',
          options: ['Keep studying!', 'Keep dey read your book!', 'Continue read!', 'Dey keep read!'],
          answerIndex: 1,
          explanationAr: 'أفعال الاستمرار (keep / continue) يتلوها الجسيم dey ثم جذر الفعل: Keep dey read.',
        },
        {
          promptAr: 'ما معنى جملة "She don start dey vex"?',
          options: ['توقفت عن الغضب', 'بدأت تغضب الآن', 'لن تغضب غداً', 'كانت غاضبة أمس فقط'],
          answerIndex: 1,
          explanationAr: 'don + start + dey + vex تعبر عن الشروع الفعلي في حالة الغضب المستمرة.',
        },
      ],
    },
    {
      id: 'pcm-c1-5',
      level: 'C1',
      titleAr: 'التوكيد الفاعلي والمفعولي بالأفعال الترادفية (Verb Clefting / Fronting)',
      titleTarget: 'Predicate Clefting (Na + Verb + Subject + Verb)',
      summaryAr:
        'في سمة إفريقية غرب إفريقية خالصة (موروثة عن اليوروبا والإغبو)، يمكن توكيد *الفعل نفسه* بتكراره مرتين: يُوضع في البداية بعد **na** كاسم فعل مؤكد، ثم يتكرر داخل الجملة! ("جرياً ركضتُ = لقد ركضتُ حقاً!").',
      formulas: [
        { labelAr: 'تركيز الفعل (Predicate Cleft)', pattern: 'Na + [الفعل] + الفاعل + (جسيم الزمن) + [الفعل نفسه]' },
        { labelAr: 'أو مع مصدر التوكيد (no be say)', pattern: 'Na + [الفعل] + I + dey + [الفعل] (لا أفعل شيئاً سوى كذا)' },
      ],
      explanationAr: [
        'هذا التركيب من علامات الفصاحة النيجيرية الأصيلة: **Na run** I **run** come here! (ركضاً ركضتُ لأصل إلى هنا — تأكيد أنني أتيتُ راكضاً لا ماشياً!)؛ **Na beg** I **dey beg** you (رجاءً أرجوك!)؛ **Na sleep** e **bin dey sleep** (إنما كان نائماً لا غير!).',
        'كما يبرز التوكيد بالصيغة النافية المقابلة: **No be** fight I **come** fight, **na** talk I **wan** talk (لم آتِ لأتشاجر، إنما أريد التحدث فقط).',
        'لاحظ أن الفعل المقدم بعد na يعامل اسماً مجرداً، في حين يحافظ تكراره الثاني في مكانه على علامات الزمن والاستمرار (dey / don / bin).',
      ],
      examples: [
        { target: 'Na beg I dey beg you, abeg forgive am.', ar: 'توسّلاً أتوسل إليك، أرجوك سامحه.' },
        { target: 'Na joke I bin dey joke when I talk that one.', ar: 'إنما كنتُ أمزح فحسب حين قلتُ ذلك.' },
        { target: 'Na work we dey work here, we no come play.', ar: 'نحن نعمل هنا بكل جد، لم نأتِ لنلعب.' },
        { target: 'No be lie I dey lie, go check am yourself.', ar: 'لستُ أكذب بتاتاً، اذهب وتحقق بنفسك.' },
      ],
      mistakes: [
        {
          wrong: 'Na begging I dey beg (إضافة -ing للفعل الأول المقدم).',
          right: 'Na beg I dey beg.',
          whyAr: 'تُكرر البيدجن جذر الفعل نفسه مجرداً بعد na للتوكيد الدلالي.',
        },
        {
          wrong: 'Na work I no come play (إسقاط تكرار الفعل الثاني بعد الفاعل).',
          right: 'Na work I dey work, I no come play.',
          whyAr: 'جوهر تركيب Predicate Cleft هو حضور الفعل نفسه مرتين: مرةً في بؤرة التوكيد بعد na، ومرةً مصرفاً داخل الجملة.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الغرض البلاغي من تكرار الفعل في "Na sleep e bin dey sleep"?',
          options: [
            'تمني النوم لاحقاً',
            'توكيد الفعل وحصره ("لم يكن يفعل شيئاً سوى النوم / كان نائماً حقاً")',
            'الاستفهام عن المكان',
            'الجمع',
          ],
          answerIndex: 1,
          explanationAr: 'تكرار الفعل مع na (Predicate Clefting) يحصر البؤرة الدلالية في الفعل نفسه.',
        },
        {
          promptAr: 'أكمل توكيد الفعل لقول "كنتُ أنظر فقط، لم آخذ شيئاً": "____ I bin dey look, I no touch am."',
          options: ['Na looking', 'Na look', 'Be look', 'Dey look'],
          answerIndex: 1,
          explanationAr: 'نقدم الجذر المجرد بعد na ثم نعيده مع الجسيمات: Na look I bin dey look.',
        },
      ],
    },

    // ======================== C2 ========================
    {
      id: 'pcm-c2-1',
      level: 'C2',
      titleAr: 'التصريف الكلي للنصوص الأدبية والأمثال النيجيرية (Naijá Proverbs)',
      titleTarget: 'Proverbs, Figurative Discourse & Ellipsis in Naijá',
      summaryAr:
        'تشكل الأمثال النيجيرية (Pidgin Proverbs) عمود الخطاب الثقافي والحجاجي في نيجيريا، وتتميز بإيجاز الحذف، والجمل الشرطية الضمنية الخالية من if، والتناظر الإيقاعي بين شطري المثل.',
      formulas: [
        { labelAr: 'الإيجاز الشرطي في الأمثال', pattern: 'فعل + ... ، + جواب مترتب (غالباً بحذف الفاعل العام أو الضمير الموصول)' },
      ],
      explanationAr: [
        'انظر كيف يختزل المثل النيجيري حكمة طويلة ببلاغة متماسكة: **Who** go chop honey no dey fear bee (من يريد أكل العسل لا يخاف النحل)، **Monkey** no dey forget im tail (القرد لا ينسى ذيله = الأصل)، **Water** don pass garri (جاوز الماء دقيق الغاري = بلغ السيل الزبى وتفاقمت الأزمة!).',
        'كثير من الأمثال تستخدم التضاد والتوازي بين **person wey...** أو **pikin wey...** لتعريف سلوك معين: **Pikin wey say** im mama no go sleep, him **sef** no go close eye (الطفل الذي يقول إن أمه لن تنام، هو نفسه لن يغمض له جفن!).',
        'كما تشيع في المحاورات الراقية والخطب الفكاهية تراكيب السخرية الودية والتخفيف البلاغي مثل **Na who go help us?**، **E get as e be** (الأمر معقّد قليلاً / له ملابسات).',
      ],
      examples: [
        { target: 'Water don pass garri for this country matter.', ar: 'بلغ السيل الزبى (تجاوز الماءُ الغاري) في مسألة هذه البلاد.' },
        { target: 'Person wey dey ask road no dey miss way.', ar: 'من يسأل عن الطريق لا يضلّ سبيله أبداً.' },
        { target: 'No matter how dark night be, morning must come.', ar: 'مهما اشتد ظلام الليل، لا بد للصباح أن يأتي.' },
        { target: 'One hand no fit tie bundle.', ar: 'يد واحدة لا تستطيع ربط حزمة (في الاتحاد قوة).' },
      ],
      mistakes: [
        {
          wrong: 'If a person asks the road, he will not miss it (أسلوب مترجم جامد يفقد روح المثل).',
          right: 'Person wey dey ask road no dey miss way.',
          whyAr: 'تُصاغ الأمثال في Naijá ببنية موصول عام (Person wey / Who...) وحاضر اعتيادي منفي (no dey).',
        },
        {
          wrong: 'The water has passed the garri.',
          right: 'Water don pass garri.',
          whyAr: 'الاصطلاح المثلي الثابت يسقط أدوات التعريف ويعتمد على don المباشرة لإفادة تجاوز الحد.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما المعنى المجازي للمثل النيجيري الشهير "Water don pass garri"?',
          options: [
            'حان وقت طبخ العشاء',
            'الأمور خرجت عن السيطرة وتجاوزت الحد المحتمل',
            'توقفت الأمطار الآن',
            'الماء غير صالح للشرب',
          ],
          answerIndex: 1,
          explanationAr: 'يشير المثل المأخوذ من إعداد وجبة الغاري بالماء إلى أن الموقف ساء أكثر من اللازم وصار لا يُطاق.',
        },
        {
          promptAr: 'أي كلمة تصدر أمثال الفاعل العام "من يفعل كذا..." بأسلوب فصيح؟',
          options: ['Person wey / Who', 'Which', 'Whom', 'Say'],
          answerIndex: 0,
          explanationAr: 'Person wey أو Who مع dey المعتاد هي البنية المثلية الكلاسيكية في البيدجن.',
        },
      ],
    },
    {
      id: 'pcm-c2-2',
      level: 'C2',
      titleAr: 'الجمل التعليقية المعترضة والاستنتاجات الدقيقة (E be like say / Mean say)',
      titleTarget: 'Epistemic Modality & Evidential Constructions',
      summaryAr:
        'تُعبّر البيدجن المتقدمة عن درجات اليقين والتخمين والنتيجة المنطقية عبر إطارات مفتاحية مركبة مثل **E be like say** ("يبدو أن")، **E mean say** ("هذا يعني أن")، و **E fit be say** ("قد يكون أن").',
      formulas: [
        { labelAr: 'الترجيح والظن', pattern: 'E be like (say) + الجملة | E fit be (say) + الجملة' },
        { labelAr: 'الاستنتاج المنطقي', pattern: 'Dat mean say / E mean say + النتيجة المترتبة' },
      ],
      explanationAr: [
        'انتبه لإطار الترجيح الأكثر انتشاراً: **E be like say** (حرفياً: يبدو مثل أنّ = الظاهر أن): **E be like say** rain go fall today (يبدو أن المطر سيهطل اليوم)، **E be like say** dem don close (يبدو أنهم قد أغلقوا بالفعل).',
        'للتدقيق المنطقي في المناقشات والخطب الرسمية نستخدم **Dat one mean say** أو **E mean say**: Since nobody answer, **e mean say** everybody agree (بما أنه لم يعترض أحد، فهذا يعني أن الجميع موافق).',
        'وللتعبير عن "كما لو أن": **like say**: E dey behave **like say** na him get the whole world (يتصرف كما لو أنه يملك العالم بأسره!).',
      ],
      examples: [
        { target: 'E be like say the flight don delay because of fog.', ar: 'يبدو أن الرحلة قد تأخرت بسبب الضباب.' },
        { target: 'If dem no reply today, dat mean say we go reschedule.', ar: 'إذا لم يردوا اليوم، فهذا يعني أننا سنعيد الجدولة.' },
        { target: 'E dey spend money like say e dey grow for tree.', ar: 'ينفق المال كما لو أنه ينبت على الأشجار.' },
        { target: 'E fit be say e forget im phone for house.', ar: 'قد يكون أنه نسي هاتفه في البيت.' },
      ],
      mistakes: [
        {
          wrong: 'It looks like that it will rain.',
          right: 'E be like say rain go fall.',
          whyAr: 'تستعمل Naijá التركيب الإطاري الثابت E be like say للتعبير عن المظهر والاحتمال.',
        },
        {
          wrong: 'That is meaning he is angry.',
          right: 'Dat mean say e dey vex.',
          whyAr: 'فعل الاستنتاج mean لا يأخذ -ing ولا dey قبل say في عبارة Dat mean say الثابتة.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة المعبرة بدقة عن "يتحدث كما لو أنه مدير الشركة"؟',
          options: [
            'E dey talk as if he be manager.',
            'E dey talk like say na him be oga of the company.',
            'E talk say e be manager.',
            'E dey be like manager talk.',
          ],
          answerIndex: 1,
          explanationAr: 'العبارة القياسية لـ "كما لو أن" هي like say مع التركيز بـ na (oga = الرئيس/المدير).',
        },
        {
          promptAr: 'ما الوظيفة الدلالية لـ "E fit be say..."؟',
          options: [
            'الإلزام القاطع',
            'التقدير والاحتمال ("ربما / من الجائز أن")',
            'النفي التام',
            'الأمر الجماعي',
          ],
          answerIndex: 1,
          explanationAr: 'دمج fit مع be say يعبر عن الاحتمالية المعرفية (Epistemic Possibility).',
        },
      ],
    },
    {
      id: 'pcm-c2-3',
      level: 'C2',
      titleAr: 'استراتيجيات التوجيه الاجتماعي وتخفيف النبرة (abeg, no vex, try, manage)',
      titleTarget: 'Pragmatics, Politeness & Indirect Mitigation',
      summaryAr:
        'يمثل الجانب التداولي (Pragmatics) روح التواصل في نيجيريا؛ حيث يتجنب المتحدثون البارعون الأمر الجاف عبر مفاتيح مثل **abeg**، **no vex**، وفعل المحاولة اللطيف **try** و **manage** لتحقيق أقصى درجات اللباقة الاجتماعية.',
      formulas: [
        { labelAr: 'الطلب المهذب غير المباشر', pattern: '(Abeg) + I beg / Make you try + الفعل / No vex + الطلب' },
      ],
      explanationAr: [
        'كلمة **abeg** (أصلها I beg = أتوسل) هي حجر الزاوية في التهذيب النيجيري، توضع في الأول أو الآخر لتجعل أي طلب ودوداً ومقبولاً: **Abeg**, shift small (من فضلك تَزَحْزَح قليلاً).',
        'الفعل **try** في هذا السياق لا يعني مجرد "حاول"، بل يعني "ابذل معروفاً / تفحّص / تكرم بـ": **Try** reach early tomorrow (حرصاً منك حاول الوصول مبكراً)، You **don try** (لقد أبليتَ بلاءً حسناً / أشكرك على جهدك — من أجمل عبارات التقدير!).',
        'وعبارة **manage** تفيد التواضع والقناعة بالمتاح: **Manage** this small change (اقبل بهذا الباقي البسيط على كرمك)، We dey **manage** small-small (نحن نتدبّر أمورنا والحمد لله).',
      ],
      examples: [
        { target: 'Abeg, no vex, you fit help me check the time?', ar: 'من فضلك، لا تنزعج، هل يمكنك التحقق لي من الوقت؟' },
        { target: 'You don try well-well today, make you go rest.', ar: 'لقد بذلتَ جهداً عظيماً اليوم، اذهب الآن لتستريح.' },
        { target: 'Abeg manage this seat till another chair come.', ar: 'تفضّل استخدم هذا المقعد مؤقتاً حتى يأتي كرسي آخر.' },
        { target: 'How body? — We dey manage, God dey.', ar: 'كيف الصحة؟ — نحن بخير ونتدبر أمرنا، الله معنا.' },
      ],
      mistakes: [
        {
          wrong: 'You have tried (مُقدَّماً بأسلوب إنجليزي قد يُفهم بنبرة التقليل).',
          right: 'You don try well-well! (أو Well done o!).',
          whyAr: 'في النيجيرية تعني "You don try!" إشادة حقيقية صادقة بالجهد والوفاء لا الفشل في المحاولة.',
        },
        {
          wrong: 'Give me water now! (أمر جاف بدون تليين).',
          right: 'Abeg give me water, no vex.',
          whyAr: 'الأوامر المجردة تبدو فظة في الثقافة النيجيرية ما لم تُلطّف بـ abeg أو make you.',
        },
      ],
      quiz: [
        {
          promptAr: 'إذا قال لك زميل نيجيري بعد عمل شاق "You don try!", فماذا يقصد؟',
          options: [
            'أنك فشلت في المهمة',
            'أنه يثني عليك ويشكرك على ما بذلتَه من جهد حقيقي',
            'أن عليك المحاولة من البداية',
            'أنه غاضب من تأخرك',
          ],
          answerIndex: 1,
          explanationAr: 'don try في النيجيرية تعني "لقد أحسنت وبذلت جهداً يستحق التقدير".',
        },
        {
          promptAr: 'ما الكلمة التي يستخدمها المضيف النيجيري بتواضع عند تقديم وجبة أو مكان متواضع؟',
          options: ['shine', 'manage', 'fall', 'carry'],
          answerIndex: 1,
          explanationAr: 'manage تُستخدم بتهذيب وتواضع بمعنى "تفضّل واقبل هذا المتاح".',
        },
      ],
    },
    {
      id: 'pcm-c2-4',
      level: 'C2',
      titleAr: 'الأفعال التركيبية المعقدة (run comot, tear race, knack tori, scatter ground)',
      titleTarget: 'Complex Multi-Verb Idioms & Aspectual Stacking',
      summaryAr:
        'في أعلى مستويات التعبير الحي والشبابي والأدبي النيجيري، تُبنى أفعال مركبة تتجاوز السلسلة البسيطة، مثل **comot** ("يخرج/يغادر") كلاحقة تامة، والتكثيف بتراكيب مجازية تنقل الحركة والشدة بضربة واحدة.',
      formulas: [
        { labelAr: 'تركيبات الخروج والابتعاد', pattern: 'الفعل + comot (من come out = يزول / ينسحب / يخرج تماماً)' },
        { labelAr: 'المبالغة السردية', pattern: 'tear + اسم (يمزّق المسافة = يسرع أو ينفجر مثل tear race)' },
      ],
      explanationAr: [
        'الكلمة **comot** (من come out) فعل متعدد الاستخدامات: تأتي مستقلة بمعنى "اخرج/ابتعد" (**Comot** for road! أفسح الطريق!) أو "انزع" (**Comot** your shoe اخلع حذاءك)، وتأتي في آخر السلسلة الفعلية لتؤكد الانفصال والانطلاق: E **run comot** (هرب من المكان!)، Wash the stain **comot** (اغسل البقعة حتى تزول!).',
        'لاحظ أيضاً الفعل **scatter** بمعنى "يزعج/يُبهر/يفجّر الحدث": That musician **scatter** the stage! (أشعل ذلك المغني المسرح حماساً!)، و **burst** أو **tear**: Dem **tear race** (انطلقوا ركضاً بأقصى سرعة).',
        'الفعل **sharp** (في صفته أو كظرف) و **set** (يجهز/يبهر): Everywhere **don set** (كل شيء جاهز ومثالي تماماً).',
      ],
      examples: [
        { target: 'Abeg comot your hand for my matter!', ar: 'من فضلك ارفع يدك عن شؤوني (لا تتدخل)!' },
        { target: 'As dog bark, the thief just tear race comot.', ar: 'ما إن نبح الكلب حتى أطلق اللص ساقيه للريح وهرب.' },
        { target: 'We need to wash this oil stain comot from shirt.', ar: 'نحتاج لغسل بقعة الزيت هذه حتى تزول عن القميص.' },
        { target: 'Everything don set for the wedding ceremony.', ar: 'أصبح كل شيء جاهزاً على أكمل وجه لحفل الزفاف.' },
      ],
      mistakes: [
        {
          wrong: 'Wash the stain out of the shirt away.',
          right: 'Wash the stain comot for shirt.',
          whyAr: 'comot تختصر وحدها معاني out و away و off كفعل متسلسل بعد الأفعال الحركية.',
        },
        {
          wrong: 'Come out from my chair (حرفياً للطلب السريع).',
          right: 'Comot for my chair!',
          whyAr: 'تندمج come out في الكلمة الواحدة الأصيلة comot دائماً.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما وظيفة كلمة "comot" في نهاية السلسلة "Sweep all that dirt comot"?',
          options: [
            'إدخال التراب إلى الغرفة',
            'إزالة الشيء وإخراجه بالكامل عبر الفعل السابق (اكنس كل التراب إلى الخارج)',
            'ترك العمل للنصف',
            'الاستفهام عن المكان',
          ],
          answerIndex: 1,
          explanationAr: 'comot بعد أفعال الإزالة والغسل والكنس تؤكد الإخراج والإزالة التامة.',
        },
        {
          promptAr: 'ماذا تعني العبارة الاصطلاحية "Everywhere don set"?',
          options: [
            'حل الظلام فقط',
            'توقفت كل الأعمال',
            'كل الترتيبات مكتملة وجاهزة على أتم وجه',
            'الأسعار ارتفعت',
          ],
          answerIndex: 2,
          explanationAr: 'don set تعني "تم ضبطه وجهوزيته التامة".',
        },
      ],
    },
    {
      id: 'pcm-c2-5',
      level: 'C2',
      titleAr: 'التبديل اللغوي المنضبط والاختلافات الإقليمية (Waffi vs Lagos vs Formal Naijá)',
      titleTarget: 'Register Variation, Code-Switching & Standard Naijá Cohesion',
      summaryAr:
        'يُفرّق المتقن بمستوى C2 بين لهجات البيدجن النيجيرية (مثل بيدجن لاغوس السريعة، وبيدجن واري Waffi العميقة في دلتا النيجر، والصيغة الرسمية الموحَّدة) ويدرك متى يوظف التبديل بينها دون كسر البنية النحوية الأصلية.',
      formulas: [
        { labelAr: 'تدرج المستويات', pattern: 'Waffi / Deep Pidgin (waka, yarn, kpafuka) ↔ Urban Lagos (dey, don, no be) ↔ Broadcast Formal' },
      ],
      explanationAr: [
        'تُعرف منطقة واري وبورت هاركورت (جنوب نيجيريا / دلتا النيجر) بأنها مهد البيدجن العميقة الإيقاعية (**Waffi**)، حيث تظهر مفردات وصوتيات متميزة مثل **kpafuka** (تحطم/أفلس)، **gbam** (بالضبط)، **shege** (شدة ومعاناة)، **nack** (يضرب/يحكي)، وإطالة الجسيمات مثل `bin dey` و `for don`.',
        'في الخطاب الأكاديمي أو التجاري النيجيري، يدمج المتحدثون مفردات إنجليزية تقنية (such as *deadline, inflation, infrastructure, budget*) داخل القالب النحوي للبيدجن دون التنازل عن **dey / don / go / no / say / wey**.',
        'إتقان هذا التوازن يضمن لك عدم الانزلاق إلى "إنجليزية مكسرة"، لأن البيدجن النيجيرية لغة مستقلة بقواعدها الصارمة لا مجال فيها للخلط العشوائي في الأساسيات النحوية.',
      ],
      examples: [
        { target: 'Even though inflation dey affect budget, we gats find solution.', ar: 'رغم أن التضخم يؤثر على الميزانية، لا بد أن نجد حلاً (دمج مصطلح اقتصادي في قالب البيدجن).' },
        { target: 'Dat old generator don kpafuka since last week.', ar: 'تعطل ذلك المولد الكهربائي القديم كلياً منذ الأسبوع الماضي (Waffi).' },
        { target: 'Di policy wey goment bring out go help small business dem.', ar: 'السياسة التي طرحتها الحكومة ستساعد المشاريع الصغيرة.' },
        { target: 'No matter di level of grammar, respect people wey sabi road.', ar: 'مهما بلغ مستوى البلاغة، احترم أهل الخبرة الذين يعرفون الطريق.' },
      ],
      mistakes: [
        {
          wrong: 'Inflation is affecting the budget, so we don find solution (كسر القاعدة في النصف الأول بإدخال is -ing).',
          right: 'Inflation dey affect di budget, so we gats find solution.',
          whyAr: 'حتى عند إدخال مفردات إنجليزية تخصصية يجب إخضاعها لقالب الجسيمات في البيدجن (dey, don, go) لا لنحو الإنجليزية.',
        },
        {
          wrong: 'The policies which the government brought out...',
          right: 'Di policy dem wey goment bring out...',
          whyAr: 'توحيد الجمع بـ dem والموصول بـ wey يحافظ على تماسك الأسلوب النيجيري الرسمي.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما القاعدة الذهبية التي تضمن صحة البيدجن النيجيرية حتى عند استخدام مفردات اقتصادية أو تقنية؟',
          options: [
            'تصريف الأفعال بالإنجليزية -ed و -s مع الكلمات الصعبة',
            'الإبقاء الصارم على بنية جسيمات البيدجن (dey, don, go, no, wey, say) مهما كان مستوى المفردة الدخيلة',
            'إلغاء جميع الضمائر واستخدام we فقط',
            'وضع الفعل في نهاية الجملة دائماً',
          ],
          answerIndex: 1,
          explanationAr: 'ما يصنع هوية البيدجن كلغة مستقلة هو نظامها النحوي الصرفي (dey/don/go/wey/say) لا مفرداتها وحدها.',
        },
        {
          promptAr: 'ماذا تعني الكلمة الدلتية التعبيرية "kpafuka"?',
          options: ['نجح نجاحاً باهراً', 'تعطل تماماً / انهار / أفلس', 'سافر بعيداً', 'اشترى شيئاً غالياً'],
          answerIndex: 1,
          explanationAr: 'kpafuka من مفردات بيدجن واري الدلتاوية الدالة على الانهيار أو التلف التام.',
        },
      ],
    },
  ],
};
