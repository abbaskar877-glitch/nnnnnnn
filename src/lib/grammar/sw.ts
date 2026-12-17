import type { LanguageGrammarCurriculum } from './types';

export const SW_GRAMMAR: LanguageGrammarCurriculum = {
  lang: 'sw',
  nameAr: 'السواحيلية',
  nativeName: 'Kiswahili',
  flag: '🇰🇪',
  dir: 'ltr',
  overviewAr:
    'اللغة السواحيلية لغة بانتوية شرقية إفريقية تعتمد على نظام الفئات الاسمية (Ngeli) واللواصق الفعلية المنتظمة دون شواذ في التصريف، مع ترتيب جملة أساسي (فاعل + فعل + مفعول). فهم سوابق الفئات الاسمية وترتيب مقاطع الفعل يفتح لك قراءة الصحف والأدب السواحيلي والمحادثة اليومية في كينيا وتنزانيا بطلاقة.',
  rules: [
    // ======================== A1 ========================
    {
      id: 'sw-a1-1',
      level: 'A1',
      titleAr: 'ضمائر الفاعل والرابطة (ni / si)',
      titleTarget: 'Viwakilishi vya Nafsi na Kitenzi Kishirikishi (ni / si)',
      summaryAr:
        'في السواحيلية، نستخدم الأداة الثابتة ni (يكون/تكون) للربط بين المبتدأ والخبر في الزمن الحاضر، وننفيها بالأداة si دون أي تغيير بحسب الشخص أو العدد.',
      formulas: [
        { labelAr: 'الإثبات', pattern: 'الضمير / الاسم + ni + الخبر (اسم أو صفة)' },
        { labelAr: 'النفي', pattern: 'الضمير / الاسم + si + الخبر' },
      ],
      explanationAr: [
        'الضمائر المنفصلة الستة الأساسية هي: mimi (أنا)، wewe (أنت)، yeye (هو/هي)، sisi (نحن)، ninyi (أنتم)، wao (هم/هن).',
        'في الجملة الاسمية الحاضرة لا يتصرف فعل الكينونة، بل نكتفي بالكلمة الثابتة ni في الإثبات و si في النفي لجميع الضمائر.',
        'عند السؤال نرفع نبرة الصوت في نهاية الجملة أو نضيف je في البداية للتأكيد الاستفهامي.',
      ],
      table: {
        titleAr: 'الضمائر الشخصية المنفصلة والربط في الحاضر',
        headers: ['الضمير', 'المعنى', 'مثال بالإثبات', 'مثال بالنفي'],
        rows: [
          ['mimi', 'أنا', 'Mimi ni mwanafunzi.', 'Mimi si mwalimu.'],
          ['wewe', 'أنت', 'Wewe ni daktari.', 'Wewe si mgeni.'],
          ['yeye', 'هو / هي', 'Yeye ni rafiki yangu.', 'Yeye si adui.'],
          ['sisi', 'نحن', 'Sisi ni majirani.', 'Sisi si wageni.'],
          ['ninyi', 'أنتم', 'Ninyi ni walimu.', 'Ninyi si wanafunzi.'],
          ['wao', 'هم / هن', 'Wao ni wafanyakazi.', 'Wao si wakulima.'],
        ],
      },
      examples: [
        { target: 'Mimi ni mwanafunzi.', ar: 'أنا طالب.', noteAr: 'ni تبقى كما هي مع كل الضمائر' },
        { target: 'Nyumba hii ni kubwa.', ar: 'هذا البيت كبير.' },
        { target: 'Yeye si mwalimu, ni daktari.', ar: 'هو ليس معلماً، بل طبيب.' },
        { target: 'Je, ninyi ni wageni hapa?', ar: 'هل أنتم ضيوف هنا؟' },
      ],
      mistakes: [
        {
          wrong: 'Mimi niko mwalimu.',
          right: 'Mimi ni mwalimu.',
          whyAr: 'للتعريف بالهوية أو المهنة نستخدم ni، أما -ko فللمكان والوجود.',
        },
        {
          wrong: 'Sisi siyo ni wanafunzi.',
          right: 'Sisi si wanafunzi.',
          whyAr: 'أداة النفي si تحل محل ni مباشرة ولا يجتمعان معاً.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "هم ليسوا أصدقاء"؟',
          options: ['Wao si marafiki.', 'Wao ni si marafiki.', 'Wao haiko marafiki.', 'Wao siko marafiki.'],
          answerIndex: 0,
          explanationAr: 'أداة نفي الكينونة التعريفية في الحاضر هي si وتحل مكان ni مباشرة.',
        },
        {
          promptAr: 'أي ضمير يقابل "نحن" في السواحيلية؟',
          options: ['ninyi', 'sisi', 'wao', 'wewe'],
          answerIndex: 1,
          explanationAr: 'sisi تعني نحن، بينما ninyi تعني أنتم و wao تعني هم.',
        },
      ],
    },
    {
      id: 'sw-a1-2',
      level: 'A1',
      titleAr: 'فئة الأسماء البشرية (M- / Wa-)',
      titleTarget: 'Ngeli ya A-WA (M- / Wa-)',
      summaryAr:
        'تضم فئة M-/Wa- (وتُعرف نحوياً بفئة A-WA) أسماء البشر والحيوانات؛ تبدأ غالباً في المفرد بالسابقة m-/mw- وفي الجمع بالسابقة wa- وتحدد سابقة الفاعل والفعل.',
      formulas: [
        { labelAr: 'المفرد', pattern: 'm- / mw- + الجذر ← سابقة الفعل a-' },
        { labelAr: 'الجمع', pattern: 'wa- + الجذر ← سابقة الفعل wa-' },
      ],
      explanationAr: [
        'الأسماء الدالة على الإنسان غالباً ما تأخذ السوابق m- في المفرد و wa- في الجمع مثل: mtu / watu (شخص/أشخاص)، mtoto / watoto (طفل/أطفال).',
        'إذا بدأ الجذر بحرف علة تصبح السابقة mw- في المفرد، مثل: mwalimu / walimu (معلم/معلمون) و mwanafunzi / wanafunzi (طالب/طلاب).',
        'الصفة تتبع الاسم وتأخذ السابقة نفسها: mtu mzuri (شخص طيب) ← watu wazuri (أشخاص طيبون).',
      ],
      table: {
        titleAr: 'أمثلة شائعة في فئة M- / Wa-',
        headers: ['المفرد', 'الجمع', 'المعنى'],
        rows: [
          ['mtu', 'watu', 'شخص / أشخاص'],
          ['mtoto', 'watoto', 'طفل / أطفال'],
          ['mwalimu', 'walimu', 'معلم / معلمون'],
          ['mgeni', 'wageni', 'ضيف / ضيوف'],
          ['mzazi', 'wazazi', 'والد / والدون'],
        ],
      },
      examples: [
        { target: 'Mtoto mdogo anacheza.', ar: 'الطفل الصغير يلعب.' },
        { target: 'Watoto wadogo wanacheza.', ar: 'الأطفال الصغار يلعبون.' },
        { target: 'Mwalimu wetu ni mpole.', ar: 'معلمنا لطيف.' },
        { target: 'Wageni wote wamefika.', ar: 'وصل جميع الضيوف.' },
      ],
      mistakes: [
        {
          wrong: 'Watu mzuri wako hapa.',
          right: 'Watu wazuri wako hapa.',
          whyAr: 'الصفة mzuri يجب أن تطابق الجمع watu فتصبح wazuri.',
        },
        {
          wrong: 'Mtoto wanacheza.',
          right: 'Mtoto anacheza.',
          whyAr: 'الفاعل المفرد الغائب في فئة A-WA يأخذ سابقة الفعل a- لا wa-.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما جمع كلمة mgeni (ضيف)؟',
          options: ['mageni', 'wageni', 'vigeni', 'migeni'],
          answerIndex: 1,
          explanationAr: 'الأسماء في فئة M-/Wa- تستبدل m- بـ wa- في الجمع: wageni.',
        },
        {
          promptAr: 'اختر الجملة الصحيحة:',
          options: ['Walimu mzuri wanafundisha.', 'Walimu wazuri anafundisha.', 'Walimu wazuri wanafundisha.', 'Mwalimu wazuri anafundisha.'],
          answerIndex: 2,
          explanationAr: 'جمع المبتدأ (walimu) يتطلب جمع الصفة (wazuri) وسابقة الفعل (wa-).',
        },
      ],
    },
    {
      id: 'sw-a1-3',
      level: 'A1',
      titleAr: 'بنية الفعل في المضارع (-na-) والأزمنة الأساسية',
      titleTarget: 'Nyakati za Kawaida (na / li / ta)',
      summaryAr:
        'يُصاغ الفعل السواحيلي بتركيب مقاطع متتابعة داخل كلمة واحدة: سابقة الفاعل + علامة الزمن (-na- للحاضر، -li- للماضي، -ta- للمستقبل) + جذر الفعل.',
      formulas: [
        { labelAr: 'التركيب الأساسي', pattern: 'سابقة الفاعل + علامة الزمن (na / li / ta) + جذر الفعل' },
      ],
      explanationAr: [
        'سوابق الفاعل للضمائر الستة هي: ni- (أنا)، u- (أنت)، a- (هو/هي)، tu- (نحن)، m- (أنتم)، wa- (هم).',
        'العلامة -na- تدل على الحاضر والمضارع المستمر، و-li- تدل على الماضي، و-ta- تدل على المستقبل.',
        'الأفعال أحادية المقطع مثل kuja (يأتي)، kula (يأكل)، kunywa (يشرب) تحتفظ باللاحقة ku- مع -na-, -li-, -ta-: ninakula (أنا آكل).',
      ],
      table: {
        titleAr: 'تصريف الفعل soma (يقرأ) في الأزمنة الثلاثة',
        headers: ['الضمير', 'السابقة', 'الحاضر (-na-)', 'الماضي (-li-)', 'المستقبل (-ta-)'],
        rows: [
          ['أنا (mimi)', 'ni-', 'ninasoma', 'nilisoma', 'nitasoma'],
          ['أنت (wewe)', 'u-', 'unasoma', 'ulisoma', 'utasoma'],
          ['هو/هي (yeye)', 'a-', 'anasoma', 'alisoma', 'atasoma'],
          ['نحن (sisi)', 'tu-', 'tunasoma', 'tulisoma', 'tutasoma'],
          ['أنتم (ninyi)', 'm-', 'mnasoma', 'mlisoma', 'mtasoma'],
          ['هم (wao)', 'wa-', 'wanasoma', 'walisoma', 'watasoma'],
        ],
      },
      examples: [
        { target: 'Ninasoma kitabu kipya.', ar: 'أنا أقرأ كتاباً جديداً.' },
        { target: 'Jana tulikula wali na samaki.', ar: 'أمس أكلنا أرزاً وسمكاً.', noteAr: 'kula فعل أحادي المقطع يحتفظ بـ ku-' },
        { target: 'Kesho watasafiri kwenda Mombasa.', ar: 'غداً سيسافرون إلى مومباسا.' },
        { target: 'Je, unapenda kahawa au chai?', ar: 'هل تحب القهوة أم الشاي؟' },
      ],
      mistakes: [
        {
          wrong: 'Mimi nasoma vitabu vingi.',
          right: 'Mimi ninasoma vitabu vingi.',
          whyAr: 'في الفصحى يجب استخدام السابقة الكاملة ni- قبل -na- (ninasoma)، أما nasoma فمختصرة في العامية.',
        },
        {
          wrong: 'Alila chakula mapema.',
          right: 'Alikula chakula mapema.',
          whyAr: 'الفعل kula أحادي المقطع، لذا يحتفظ بـ ku- مع الأزمنة -na-/-li-/-ta-.',
        },
      ],
      quiz: [
        {
          promptAr: 'كيف تقول "نحن سنكتب رسالة"؟',
          options: ['Tunaandika barua.', 'Tutaandika barua.', 'Tuliandika barua.', 'Mtaandika barua.'],
          answerIndex: 1,
          explanationAr: 'tu- لضمير نحن، و-ta- للمستقبل، والجذر andika: tutaandika.',
        },
        {
          promptAr: 'ما الجملة الصحيحة للفعل kunywa (يشرب) في الماضي؟',
          options: ['Nilinywa maji.', 'Nilikunywa maji.', 'Nanywa maji.', 'Nlikunywa maji.'],
          answerIndex: 1,
          explanationAr: 'kunywa أحادي المقطع، لذا يحتفظ بـ ku- مع علامة الماضي -li-: nilikunywa.',
        },
      ],
    },
    {
      id: 'sw-a1-4',
      level: 'A1',
      titleAr: 'فئة الأشياء واللغات (Ki- / Vi-)',
      titleTarget: 'Ngeli ya KI-VI',
      summaryAr:
        'تضم فئة Ki-/Vi- معظم الأدوات والأشياء الجامدة واللغات والصفات الظرفية؛ تبدأ في المفرد بـ ki- (أو ch- قبل حرف علة) وفي الجمع بـ vi- (أو vy-).',
      formulas: [
        { labelAr: 'المفرد', pattern: 'ki- / ch- + اسم ← سابقة الفعل ki-' },
        { labelAr: 'الجمع', pattern: 'vi- / vy- + اسم ← سابقة الفعل vi-' },
      ],
      explanationAr: [
        'أمثلة شائعة: kitabu / vitabu (كتاب/كتب)، kiti / viti (كرسي/كراسي)، kikombe / vikombe (كوب/أكواب).',
        'قبل حروف العلة (a, e, i, o, u) تتحول ki- إلى ch- وتتحول vi- إلى vy-، مثل: chakula / vyakula (طعام/أطعمة) و chumba / vyumba (غرفة/غرف).',
        'أسماء اللغات تأخذ السابقة ki- دائماً ولا تُجمع، مثل: Kiswahili (السواحيلية)، Kiarabu (العربية)، Kiingereza (الإنجليزية).',
      ],
      examples: [
        { target: 'Kitabu hiki ni kizuri.', ar: 'هذا الكتاب جميل.' },
        { target: 'Vitabu hivi ni vizuri.', ar: 'هذه الكتب جميلة.' },
        { target: 'Chakula kiko mezani.', ar: 'الطعام على الطاولة.' },
        { target: 'Ninajifunza Kiswahili na Kiarabu.', ar: 'أنا أتعلم السواحيلية والعربية.' },
      ],
      mistakes: [
        {
          wrong: 'Vyakula vimeiva vizuri, kiko tamu.',
          right: 'Vyakula vimeiva vizuri, viko vitamu.',
          whyAr: 'جمع vyakula يتطلب توافقاً بالجمع (vi-) في الفعل والصفة.',
        },
        {
          wrong: 'Kitabu kimepotea, anaitwa kamusi.',
          right: 'Kitabu kimepotea, kinaitwa kamusi.',
          whyAr: 'الضمير العائد على kitabu هو ki- وليس a- المخصص للبشر.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما جمع كلمة chumba (غرفة)؟',
          options: ['machumba', 'vyumba', 'vichumba', 'wachumba'],
          answerIndex: 1,
          explanationAr: 'تتحول ch- قبل حرف العلة إلى vy- في الجمع: chumba ← vyumba.',
        },
        {
          promptAr: 'أكمل: "Vikombe ____ vimevunjika." (هذه الأكواب انكسرت)',
          options: ['hiki', 'hii', 'hivi', 'hawa'],
          answerIndex: 2,
          explanationAr: 'اسم الإشارة القريب لجمع فئة Ki-/Vi- هو hivi.',
        },
      ],
    },
    {
      id: 'sw-a1-5',
      level: 'A1',
      titleAr: 'النفي في الحاضر (ha- + نهاية -i)',
      titleTarget: 'Ukanushi wa Wakati Uliopo',
      summaryAr:
        'لنفي الفعل في الزمن الحاضر، نضع سابقة النفي ha- (أو si- لضمير المتكلم المفرد)، ونحذف علامة -na-، ونغير حرف العلة الأخير -a في الفعل البانتوي إلى -i.',
      formulas: [
        { labelAr: 'المتكلم المفرد', pattern: 'si- + جذر الفعل + i (مثال: sisomi)' },
        { labelAr: 'باقي الضمائر', pattern: 'hu- / ha- / hatu- / ham- / hawa- + جذر + i' },
      ],
      explanationAr: [
        'سوابق النفي في الحاضر هي: si- (أنا لا)، hu- (أنت لا)، ha- (هو/هي لا)، hatu- (نحن لا)، ham- (أنتم لا)، hawa- (هم لا).',
        'نُبقي الأفعال المقترضة من العربية المنتهية بـ -i, -u, -e كما هي دون تغيير، مثل: sijibu ← لا بل sisafiri, sijui, sahau ← sisahau.',
        'الأفعال أحادية المقطع تحذف ku- في نفي الحاضر: sili (لا آكل)، sinywi (لا أشرب)، siji (لا آتي).',
      ],
      table: {
        titleAr: 'مقارنة الإثبات والنفي في الحاضر للفعل penda (يحب)',
        headers: ['الضمير', 'الإثبات', 'النفي', 'المعنى'],
        rows: [
          ['أنا', 'ninapenda', 'sipendi', 'لا أحب'],
          ['أنت', 'unapenda', 'hupendi', 'لا تحب'],
          ['هو/هي', 'anapenda', 'hapendi', 'لا يحب / لا تحب'],
          ['نحن', 'tunapenda', 'hatupendi', 'لا نحب'],
          ['أنتم', 'mnapenda', 'hampendi', 'لا تحبون'],
          ['هم', 'wanapenda', 'hawapendi', 'لا يحبون'],
        ],
      },
      examples: [
        { target: 'Sisomi gazeti asubuhi.', ar: 'أنا لا أقرأ الجريدة في الصباح.' },
        { target: 'Yeye hanywi kahawa bila sukari.', ar: 'هو لا يشرب القهوة بدون سكر.' },
        { target: 'Hatujui anakoishi sasa.', ar: 'نحن لا نعرف أين يسكن الآن.' },
        { target: 'Wao hawafanyi kazi Jumapili.', ar: 'هم لا يعملون يوم الأحد.' },
      ],
      mistakes: [
        {
          wrong: 'Mimi hanasoma.',
          right: 'Mimi sisomi.',
          whyAr: 'في نفي الحاضر نحذف -na-، ونستخدم si- للمتكلم، ونقلب -a الأخيرة إلى -i.',
        },
        {
          wrong: 'Yeye hajuii jibu.',
          right: 'Yeye hajui jibu.',
          whyAr: 'الفعل jua ينتهي أصلاً بحرف a بعد u فتُبدل a إلى i لتصبح jui لا juii.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما نفي الفعل anafanya (هو يعمل)؟',
          options: ['hanafanya', 'hafanyi', 'hatufanyi', 'sifanyi'],
          answerIndex: 1,
          explanationAr: 'ضمير الغائب المفرد في النفي يأخذ ha-، وتنقلب -a إلى -i: hafanyi.',
        },
        {
          promptAr: 'كيف تنفي "نحن نأكل السمك" (Tunakula samaki)?',
          options: ['Hatukuli samaki.', 'Hatuli samaki.', 'Hawalii samaki.', 'Hatukula samaki.'],
          answerIndex: 1,
          explanationAr: 'في نفي الحاضر للأفعال أحادية المقطع نحذف ku- وتقلب النهاية إلى -i: hatuli.',
        },
      ],
    },

    // ======================== A2 ========================
    {
      id: 'sw-a2-1',
      level: 'A2',
      titleAr: 'النفي في الماضي والمستقبل والتام (-ku-, -ta-, -ja-)',
      titleTarget: 'Ukanushi wa Wakati Uliopita, Ujao na Timilifu',
      summaryAr:
        'يُنفى الماضي باستبدال -li- بـ -ku- مع إبقاء النهاية -a، ويُنفى المستقبل بإضافة سوابق النفي قبل -ta-، بينما يدل المقطع -ja- على نفي التام بمعنى "لم ... بعد".',
      formulas: [
        { labelAr: 'نفي الماضي', pattern: 'سابقة النفي (si/hu/ha...) + ku + الجذر' },
        { labelAr: 'نفي المستقبل', pattern: 'سابقة النفي (si/hu/ha...) + ta + الجذر' },
        { labelAr: 'نفي التام (بعد)', pattern: 'سابقة النفي + ja + الجذر' },
      ],
      explanationAr: [
        'بعكس المضارع، لا تتغير نهاية الفعل -a في نفي الماضي (-ku-) أو المستقبل (-ta-) أو -ja-.',
        'علامة التام المثبت هي -me- (قد فعل)، ونفيها الدقيق هو -ja- بمعنى "لم يفعل حتى الآن": sijasoma (لم أقرأ بعد).',
        'تحذف الأفعال أحادية المقطع مصدرها ku- بعد -ku- و -ja- لكنها تبقيه بعد -ta-: sikula (لم آكل)، sijala (لم آكل بعد)، sitakula (لن آكل).',
      ],
      examples: [
        { target: 'Jana sikwenda kazini kwa sababu niliumwa.', ar: 'أمس لم أذهب إلى العمل لأنني مرضت.' },
        { target: 'Kesho hatutachelewa mkutano.', ar: 'غداً لن نتأخر عن الاجتماع.' },
        { target: 'Bado hajamaliza kazi yake.', ar: 'لم يُنهِ عمله بعد.' },
        { target: 'Sisi hatukuona mtu yeyote pale.', ar: 'نحن لم نرَ أي شخص هناك.' },
      ],
      mistakes: [
        {
          wrong: 'Jana nilikusoma barua.',
          right: 'Jana sikusoma barua.',
          whyAr: 'النفي يستخدم سابقة النفي (si-) وتحل -ku- محل -li-، ولا يجتمعان معاً.',
        },
        {
          wrong: 'Sijafiki nyumbani.',
          right: 'Sijafika nyumbani.',
          whyAr: 'مع المقطع -ja- تبقى نهاية الفعل -a كما هي دون قلبها إلى -i.',
        },
      ],
      quiz: [
        {
          promptAr: 'ماذا تعني جملة "Wageni hawajafika"?',
          options: ['الضيوف لن يصلوا', 'الضيوف لم يصلوا بعد', 'الضيوف وصلوا الآن', 'الضيوف غادروا'],
          answerIndex: 1,
          explanationAr: 'المقطع -ja- مع النفي يدل على حدث لم يتحقق بعد.',
        },
        {
          promptAr: 'اختر نفي الجملة "Watakula chakula" (سيأكلون الطعام):',
          options: ['Hawali chakula.', 'Hawakula chakula.', 'Hawatakula chakula.', 'Hawajala chakula.'],
          answerIndex: 2,
          explanationAr: 'في نفي المستقبل نحافظ على -ta- (ومعها ku- للفعل أحادي المقطع): hawatakula.',
        },
      ],
    },
    {
      id: 'sw-a2-2',
      level: 'A2',
      titleAr: 'فئتا الأسماء M- / Mi- و Ji- / Ma-',
      titleTarget: 'Ngeli za U-I (M- / Mi-) na LI-YA (Ji- / Ma-)',
      summaryAr:
        'تضم فئة M-/Mi- الأشجار والنباتات وأجزاء الجسم والظواهر الطبيعية وسوابقها الفعلية u-/i-، بينما تضم فئة Ji-/Ma- الفواكه والأسماء الجمعية بأداة li-/ya-.',
      formulas: [
        { labelAr: 'فئة M-/Mi-', pattern: 'مفرد m- (سابقة u-) ← جمع mi- (سابقة i-)' },
        { labelAr: 'فئة Ji-/Ma-', pattern: 'مفرد ∅/ji- (سابقة li-) ← جمع ma- (سابقة ya-)' },
      ],
      explanationAr: [
        'انتبه للفرق بين mti (شجرة، جمعها miti ← فئة U-I) و mtu (شخص، جمعها watu ← فئة A-WA): الأولى تأخذ u-/i- في الفعل وليس a-/wa-.',
        'في فئة Ji-/Ma- (المعروفة بـ LI-YA)، كثير من المفردات لا تظهر فيها سابقة لكنها تأخذ ma- في الجمع: tunda / matunda (فاكهة)، gari / magari (سيارة)، jina / majina (اسم).',
        'السوائل والمفاهيم غير المعدودة مثل maji (ماء)، maziwa (حليب)، mafuta (زيت) تنتمي لجمع فئة Ma- فتأخذ دائماً السابقة ya-.',
      ],
      table: {
        titleAr: 'تطابق الفعل واسم الإشارة في الفئتين',
        headers: ['الفئة', 'مفرد (مع اسم إشارة وفعل)', 'جمع (مع اسم إشارة وفعل)'],
        rows: [
          ['M- / Mi-', 'Mti huu umeanguka.', 'Miti hii imeanguka.'],
          ['Ji- / Ma-', 'Gari hili limeharibika.', 'Magari haya yameharibika.'],
          ['سوائل Ma-', '—', 'Maji haya ni safi na yanachemka.'],
        ],
      },
      examples: [
        { target: 'Mlima Kilimanjaro ni mrefu sana.', ar: 'جبل كليمنجارو مرتفع جداً.' },
        { target: 'Milima hii ina miti mingi.', ar: 'هذه الجبال فيها أشجار كثيرة.' },
        { target: 'Dirisha la chumba limefunguliwa.', ar: 'نافذة الغرفة مفتوحة.' },
        { target: 'Maziwa yamekwisha kabisa.', ar: 'الحليب نفد تماماً.' },
      ],
      mistakes: [
        {
          wrong: 'Mti amekua haraka.',
          right: 'Mti umekua haraka.',
          whyAr: 'كلمة mti من فئة M-/Mi- لا البشر، لذا سابقة فعلها u- وليس a-.',
        },
        {
          wrong: 'Maji imemwagika.',
          right: 'Maji yamemwagika.',
          whyAr: 'السوائل المنتهية بـ ma- مثل maji تُعامل معاملة الجمع بسابقة ya-.',
        },
      ],
      quiz: [
        {
          promptAr: 'أكمل: "Magari ____ yanasafiri kwenda Arusha." (هذه السيارات)',
          options: ['hili', 'hii', 'haya', 'hizi'],
          answerIndex: 2,
          explanationAr: 'جمع فئة Ji-/Ma- يأخذ اسم الإشارة haya وسابقة الفعل ya-.',
        },
        {
          promptAr: 'ما جمع كلمة mji (مدينة) وسابقة فعله؟',
          options: ['miji / ya-', 'waji / wa-', 'miji / i-', 'maji / ya-'],
          answerIndex: 2,
          explanationAr: 'mji في فئة M-/Mi- جمعها miji وسابقة فعلها في الجمع i-.',
        },
      ],
    },
    {
      id: 'sw-a2-3',
      level: 'A2',
      titleAr: 'فئة N- / N- (المطابقة الثابتة للحيوانات والأشياء)',
      titleTarget: 'Ngeli ya I-ZI (N- / N-)',
      summaryAr:
        'فئة I-ZI هي أكثر الفئات استخداماً؛ لا يتغير فيها شكل الاسم بين المفرد والجمع غالباً، وإنما يظهر العدد عبر سوابق الأفعال والصفات وأسماء الإشارة (i- للمفرد و zi- للجمع).',
      formulas: [
        { labelAr: 'المفرد', pattern: 'الاسم + hii / ile + سابقة الفعل i-' },
        { labelAr: 'الجمع', pattern: 'الاسم + hizi / zile + سابقة الفعل zi-' },
      ],
      explanationAr: [
        'أمثلة شائعة تبقى بصيغة واحدة في المفرد والجمع: nyumba (بيت/بيوت)، meza (طاولة/طاولات)، barua (رسالة/رسائل)، siku (يوم/أيام)، safari (رحلة/رحلات).',
        'معظم الكلمات المستعارة من العربية والإنجليزية مثل dakika (دقيقة)، saa (ساعة)، kalamu (قلم)، hoteli (فندق) تتبع هذه الفئة.',
        'تحصل تغييرات صوتية في الصفات مع هذه الفئة: n + p/t/k تندمج أو تبقى دون n في صيغ مثل kubwa، بينما n + b/v تصبح mb- (مثل mpya = جديدة، mbaya = سيئة، nzuri = جميلة).',
      ],
      examples: [
        { target: 'Nyumba hii imejengwa vizuri.', ar: 'هذا البيت مبني جيداً.' },
        { target: 'Nyumba hizi zimejengwa vizuri.', ar: 'هذه البيوت مبنية جيداً.' },
        { target: 'Barua zote zimefika salama.', ar: 'وصلت جميع الرسائل بسلام.' },
        { target: 'Nimenunua kalamu mpya mbili.', ar: 'اشتريت قلمين جديدين.' },
      ],
      mistakes: [
        {
          wrong: 'Nyumba yangu ziko mbali.',
          right: 'Nyumba zangu ziko mbali.',
          whyAr: 'يجب تطابق سابقة الملكية مع الجمع: yangu للمفرد (nyumba yangu iko) و zangu للجمع.',
        },
        {
          wrong: 'Kalamu zangu ni mzuri.',
          right: 'Kalamu zangu ni nzuri.',
          whyAr: 'الصفة في فئة I-ZI تأخذ السوابق n-/ny-/mb- مثل nzuri وليس mzuri.',
        },
      ],
      quiz: [
        {
          promptAr: 'كيف تميز المفرد من الجمع في جملة: "Siku ____ zilipita haraka"؟',
          options: ['hii', 'ile', 'hizi', 'hilo'],
          answerIndex: 2,
          explanationAr: 'سابقة الفعل zi- في zilipita تدل على الجمع، لذا يناسبها hizi.',
        },
        {
          promptAr: 'ما الجملة الصحيحة لقول "رسالتي الجديدة وصلت"؟',
          options: ['Barua yangu mpya imefika.', 'Barua zangu mpya imefika.', 'Barua langu jipya limefika.', 'Barua yangu mpya amefika.'],
          answerIndex: 0,
          explanationAr: 'barua من فئة I-ZI المفردة، فتأخذ yangu و mpya و imefika.',
        },
      ],
    },
    {
      id: 'sw-a2-4',
      level: 'A2',
      titleAr: 'أفعال التواجد المكاني والملكية (-po/-ko/-mo و -na)',
      titleTarget: 'Vitenzi vya Mahali (-po/-ko/-mo) na Umiliki (kuwa na)',
      summaryAr:
        'للتعبير عن الوجود في مكان نستخدم سابقة الفاعل متصلة بإحدى لواحق المكان (-po المحدد، -ko العام، -mo الداخلي)، وللملكية في الحاضر نربط سابقة الفاعل بالحرف -na.',
      formulas: [
        { labelAr: 'الوجود المكاني', pattern: 'سابقة الفاعل + -po / -ko / -mo (والنفي: ha- + سابقة + -po/-ko/-mo)' },
        { labelAr: 'الملكية', pattern: 'سابقة الفاعل + -na (مثال: nina، ana، tuna)' },
      ],
      explanationAr: [
        'الفرق بين اللواحق الثلاث: -po لموقع دقيق ومحدد، -ko لمكان عام أو بعيد، -mo للتواجد داخل حيز مغلق (في الغرفة، في الحقيبة).',
        'للسؤال عن المكان نستخدم wapi؟ مثل: Mwalimu yuko wapi؟ (أين المعلم؟). لاحظ أن ضمير الغائب المفرد البشري يأخذ yu- بدلاً من a- مع لواحق المكان (yupo / yuko / yumo).',
        'المضارع من "يمتلك" هو nina / una / ana / tuna / mna / wana، وفي الماضي والمستقبل نستخدم kuwa na: nilikuwa na / nitakuwa na.',
      ],
      examples: [
        { target: 'Mama yuko sokoni sasa.', ar: 'أمي في السوق الآن.' },
        { target: 'Fedha zimo mfukoni mwangu.', ar: 'النقود موجودة داخل جيبي.' },
        { target: 'Je, mna watoto wangapi?', ar: 'كم طفلاً لديكم؟' },
        { target: 'Jana sikuwa na muda wa kupumzika.', ar: 'أمس لم يكن لدي وقت للراحة.' },
      ],
      mistakes: [
        {
          wrong: 'Mkurugenzi ako ofisini.',
          right: 'Mkurugenzi yuko ofisini.',
          whyAr: 'المفرد البشري مع -po/-ko/-mo يأخذ السابقة yu- لا a-.',
        },
        {
          wrong: 'Vitabu viko ndani ya sanduku (يفضل للأدق).',
          right: 'Vitabu vimo ndani ya sanduku.',
          whyAr: 'للتعبير عن وجود شيء داخل وعاء أو غرفة مغلقة تُعد -mo الأدق دلالياً.',
        },
      ],
      quiz: [
        {
          promptAr: 'أكمل: "Dada yangu ____ chumbani akisoma." (أختي داخل الغرفة)',
          options: ['ako', 'yumo', 'ni', 'yuna'],
          answerIndex: 1,
          explanationAr: 'للوجود البشري داخل مكان مغلق نستخدم yu- + -mo ← yumo.',
        },
        {
          promptAr: 'كيف تقول "لم يكن لدينا سيارة العام الماضي"؟',
          options: ['Hatuna gari mwaka jana.', 'Hatukuwa na gari mwaka jana.', 'Hatukuna gari mwaka jana.', 'Hatupo na gari mwaka jana.'],
          answerIndex: 1,
          explanationAr: 'الملكية في الماضي والمستقبل تُصاغ بالفعل المركب kuwa na مع نفي الماضي hatukuwa na.',
        },
      ],
    },
    {
      id: 'sw-a2-5',
      level: 'A2',
      titleAr: 'الضمائر التملكية والمنسوب (-a) وصيغة الأمر',
      titleTarget: 'Vimilikishi, Kiunganishi (-a) na Amri',
      summaryAr:
        'تتصل جذور الملكية (-angu, -ako, -ake, -etu, -enu, -ao) وحرف الإضافة (-a بمعنى "لـ/من") بسابقة فئة الاسم المملوك، بينما يُصاغ الأمر من جذر الفعل مباشرة في المفرد وبزيادة -eni في الجمع.',
      formulas: [
        { labelAr: 'الإضافة والتملك', pattern: 'المملوك + (سابقة الفئة + -a) + المالك' },
        { labelAr: 'الأمر', pattern: 'المفرد: الجذر (Soma!) | الجمع: الجذر بعد قلب -a إلى -eni (Someni!)' },
      ],
      explanationAr: [
        'حرف الإضافة -a يأخذ سابقة الفئة المتبوعة له: wa (للبشر/فئة M-Mi)، la / ya (لـ Ji-Ma)، cha / vya (لـ Ki-Vi)، ya / za (لـ I-ZI): kitabu cha mwalimu (كتاب المعلم)، vitabu vya mwalimu (كتب المعلم).',
        'الاستثناء الوحيد هو صيغة الجمع البشرية مع -a: حيث تبقى wa في المفرد والجمع (mtoto wa / watoto wa).',
        'الأفعال أحادية المقطع تحتفظ بـ ku- في الأمر: Kula! (كل!)، Kunywa! (اشرب!)، والنفي الأمر يستخدم المنصوب مسبوقاً بـ usi- / msi-: Usiende! (لا تذهب!).',
      ],
      examples: [
        { target: 'Hiki ni chumba cha wageni.', ar: 'هذه غرفة الضيوف.' },
        { target: 'Fungua mlango na ukae chini!', ar: 'افتح الباب واجلس!' },
        { target: 'Wanafunzi, someni ukurasa wa kumi!', ar: 'أيها الطلاب، اقرؤوا الصفحة العاشرة!' },
        { target: 'Usisahau funguo zako mezani.', ar: 'لا تنسَ مفاتيحك على الطاولة.' },
      ],
      mistakes: [
        {
          wrong: 'Kitabu ya mwanafunzi.',
          right: 'Kitabu cha mwanafunzi.',
          whyAr: 'المملوك kitabu من فئة Ki-/Vi- فيأخذ الإضافة cha وليس ya.',
        },
        {
          wrong: 'Usisoma hapa!',
          right: 'Usisome hapa!',
          whyAr: 'النهي لا يستخدم صيغة الأمر المباشر بل الصيغة المنصوبة المنتهية بـ -e مع السابقة usi- / msi-.',
        },
      ],
      quiz: [
        {
          promptAr: 'اختر أداة الإضافة المناسبة: "Maji ____ kunywa" (ماء الشرب)',
          options: ['la', 'cha', 'ya', 'wa'],
          answerIndex: 2,
          explanationAr: 'كلمة maji تعامل كجمع فئة Ma- فتأخذ الإضافة ya: maji ya kunywa.',
        },
        {
          promptAr: 'ما صيغة أمر الجمع للفعل andika (اكتب)؟',
          options: ['Andika!', 'Andikani!', 'Andikeni!', 'Mwandika!'],
          answerIndex: 2,
          explanationAr: 'في أمر الجمع نبدل -a النهائية في الفعل البانتوي إلى -eni: Andikeni!',
        },
      ],
    },

    // ======================== B1 ========================
    {
      id: 'sw-b1-1',
      level: 'B1',
      titleAr: 'ضمائر المفعول المدمجة داخل الفعل',
      titleTarget: 'Viambishi vya Mtendwa (Kishirikishi cha Yambwa)',
      summaryAr:
        'يُدرج ضمير المفعول به مباشرة قبل جذر الفعل داخل الكلمة الفعلية، ليُختصر المفعول به الشخصي أو غير العاقل بسابقة فئته الخاصة.',
      formulas: [
        { labelAr: 'موضع المفعول', pattern: 'سابقة الفاعل + علامة الزمن + سابقة المفعول + الجذر' },
      ],
      explanationAr: [
        'ضمائر المفعول البشرية هي: -ni- (ني)، -ku- (ك)، -m-/-mw- (ه/ها)، -tu- (نا)، -wa- (كم/هم). وبسبب التشابه بين -ku- (أنتَ) و -wa- (هم)، تُضاف أحياناً لاحقة -ni لنهاية الفعل لتمييز جمع المخاطب: Ninawapendeni أو تُفهم من السياق مع ninyi.',
        'أما ضمائر المفعول لغير البشر فتطابق سابقة الفئة الاسمية: -u-/-i- (M-Mi)، -li-/-ya- (Ji-Ma)، -ki-/-vi- (Ki-Vi)، -i-/-zi- (N-N).',
        'الفعل الانعكاسي (نفسه/نفسي) يستخدم المقطع الثابت -ji- في الموضع نفسه تماماً: ninajifunza (أعلّم نفسي = أتعلم)، anajitazama (ينظر إلى نفسه).',
      ],
      table: {
        titleAr: 'أشهر سوابق المفعول داخل الفعل',
        headers: ['الفئة / الضمير', 'سابقة المفعول', 'مثال تطبيقي', 'الترجمة'],
        rows: [
          ['أنا (متكلم)', '-ni-', 'Alinisaidia jana.', 'ساعدني أمس.'],
          ['أنت (مخاطب)', '-ku-', 'Nitakupigia simu.', 'سأتصل بك.'],
          ['هو / هي (غائب)', '-m- / -mw-', 'Tulimwona sokoni.', 'رأيناه في السوق.'],
          ['نحن', '-tu-', 'Mwalimu anatufundisha.', 'المعلم يُدرسنا.'],
          ['شيء Ki-/Vi-', '-ki- / -vi-', 'Nimekisoma kitabu.', 'لقد قرأتُه (الكتاب).'],
          ['انعكاسي', '-ji-', 'Wanajiandaa kwa safari.', 'يستعدون (يُعدّون أنفسهم) للرحلة.'],
        ],
      },
      examples: [
        { target: 'Barua ilifika, nami nimeisoma yote.', ar: 'وصلت الرسالة، وقد قرأتها كلها.' },
        { target: 'Je, ulimwambia habari hizi?', ar: 'هل أخبرته بهذه الأخبار؟', noteAr: '-m- تتحول إلى -mw- قبل حرف علة' },
        { target: 'Chakula kimepikwa, njoo ukile.', ar: 'طُبخ الطعام، تعال وكله.' },
        { target: 'Anajitahidi kujifunza Kiswahili fasaha.', ar: 'يجتهد في تعلم السواحيلية الفصحى.' },
      ],
      mistakes: [
        {
          wrong: 'Nitamwona yeye kesho (خطأ عند إهمال السابقة في الفصحى أو عكس الترتيب).',
          right: 'Nitamwona kesho.',
          whyAr: 'السواحيلية تدمج المفعول -m-/-mw- قبل الجذر؛ قبل ambia/ona تُستخدم -mw-.',
        },
        {
          wrong: 'Ninakijua vitabu hivi.',
          right: 'Ninavijua vitabu hivi.',
          whyAr: 'المفعول المرجعي يجب أن يطابق عدد الاسم المشار إليه: -vi- لجمع vitabu.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "لقد اشتريتها (الكتب vitabu) أمس"؟',
          options: ['Nilizinunua jana.', 'Nilivinunua jana.', 'Niliyanunua jana.', 'Niliwanunua jana.'],
          answerIndex: 1,
          explanationAr: 'vitabu من جمع فئة Ki-/Vi- لذا سابقة مفعولها -vi-: nilivinunua.',
        },
        {
          promptAr: 'ماذا تعني السابقة -ji- في الفعل tunajiheshimu؟',
          options: ['المستقبل القريب', 'الانعكاس (نحترم أنفسنا)', 'المبني للمجهول', 'الأمر الجماعي'],
          answerIndex: 1,
          explanationAr: 'السابقة -ji- في موضع المفعول تفيد الانعكاس أو بذل الفعل على الذات.',
        },
      ],
    },
    {
      id: 'sw-b1-2',
      level: 'B1',
      titleAr: 'المبني للمجهول (-wa / -liwa / -lewa)',
      titleTarget: 'Kauli ya Kutendwa (Passive Voice)',
      summaryAr:
        'يُصاغ المبني للمجهول في السواحيلية بإلحاق -w- قبل حرف العلة الأخير في الفعل (-wa)، ويُذكر الفاعل الحقيقي إن وُجد مسبوقاً بحرف الجر na.',
      formulas: [
        { labelAr: 'الأفعال العادية', pattern: 'الجذر + wa (مثال: pika ← pikwa، jenga ← jengwa)' },
        { labelAr: 'نهايات علة أو مقترضة', pattern: 'الجذر + -liwa / -lewa (مثال: nunua ← nunuliwa، pokea ← pokelewa)' },
      ],
      explanationAr: [
        'تعتمد لاحقة المجهول الصوتية على التوافق الصوتي (Vowel Harmony) مع آخر علة في الجذر: إذا كانت العلة (a, i, u) نضيف -liwa، وإذا كانت (e, o) نضيف -lewa عند انتهاء الجذر بحرف علة مزدوج.',
        'الأفعال المنتهية بـ -u أو -i المقترضة من العربية تتحول نهايتها إلى -iwa: jibu ← jibiwa (أُجيب)، fahamu ← fahamiwa (فُهم).',
        'لتسمية الفاعل المنفذ للحدث نستخدم na (من قِبل): Nyumba ilijengwa na mafundi (بُني البيت من قِبل البنائين).',
      ],
      examples: [
        { target: 'Chakula kimepikwa na mama.', ar: 'طُبخ الطعام من قِبل أمي.' },
        { target: 'Swali langu lilijibiwa haraka.', ar: 'أُجيب عن سؤالي بسرعة.' },
        { target: 'Zawadi nyingi zilipokelewa na wageni.', ar: 'تُسلّمت هدايا كثيرة من قِبل الضيوف.' },
        { target: 'Mti huo ulikatwa mwaka jana.', ar: 'قُطعت تلك الشجرة العام الماضي.' },
      ],
      mistakes: [
        {
          wrong: 'Mlango ilifungwa na upepo.',
          right: 'Mlango ulifungwa na upepo.',
          whyAr: 'النائب عن الفاعل mlango (فئة M-/Mi-) يأخذ السابقة u- في المبني للمجهول.',
        },
        {
          wrong: 'Barua ilinunuwa jana.',
          right: 'Barua ilinunuliwa jana.',
          whyAr: 'الفعل nunua ينتهي بعلة مزدوجة، لذا يأخذ -liwa في المبني للمجهول.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما صيغة المبني للمجهول من الفعل pokea (يستلم)؟',
          options: ['pokewa', 'pokeliwa', 'pokelewa', 'pokeawa'],
          answerIndex: 2,
          explanationAr: 'نظراً لوجود حرف العلة e في poke- نستخدم اللاحقة المتوافقة -lewa: pokelewa.',
        },
        {
          promptAr: 'كيف نترجم "أُسست المدرسة بواسطة السكان"؟',
          options: [
            'Shule ilianzishwa na wakazi.',
            'Shule ilianzisha kwa wakazi.',
            'Shule alianzishwa na wakazi.',
            'Shule ilianziwa na wakazi.',
          ],
          answerIndex: 0,
          explanationAr: 'المبني للمجهول من anzisha هو anzishwa، وأداة الفاعل هي na.',
        },
      ],
    },
    {
      id: 'sw-b1-3',
      level: 'B1',
      titleAr: 'الصيغة المنصوبة والاقتراح (-e Subjunctive)',
      titleTarget: 'Dhamira ya Kutegemea / Hali ya Kuomba (-e)',
      summaryAr:
        'تُصاغ الحالة المنصوبة بحذف علامة الزمن من الفعل وتغيير نهايته -a إلى -e، وتُستخدم للطلب المهذب، والاقتراح، والغرض بعد ili أو kwa ajili ya، وبعد أفعال مثل taka و lazima و omba.',
      formulas: [
        { labelAr: 'الإثبات', pattern: 'سابقة الفاعل + (سابقة المفعول) + الجذر + -e' },
        { labelAr: 'النفي', pattern: 'سابقة الفاعل + -si- + الجذر + -e' },
      ],
      explanationAr: [
        'الفرق الجوهري عن النفي العادي هو أن -si- في المنصوب تأتي بعد سابقة الفاعل وليس قبلها: nisiende (ألّا أذهب)، tusichelewe (ألّا نتأخر).',
        'الأفعال المستعارة المنتهية بـ -i, -u, -e لا تتغير نهايتها في المنصوب، لكنها تفقد علامة الزمن: lazima ufanye / lazima ujibu.',
        'تُستعمل كثيراً لربط جملتين منسقتين في الأمر أو الرغبة: Njoo ule chakula (تعال وتناول الطعام).',
      ],
      examples: [
        { target: 'Ningependa uje kesho asubuhi.', ar: 'أود أن تأتي غداً صباحاً.' },
        { target: 'Lazima tuondoke sasa hivi tusichelewe.', ar: 'يجب أن نغادر حالاً كي لا نتأخر.' },
        { target: 'Nisaidie nibebe mzigo huu.', ar: 'ساعدني لأحمل هذا المتاع.' },
        { target: 'Tafadhali usifanye kelele darasani.', ar: 'من فضلك لا تُحدث ضجيجاً في الصف.' },
      ],
      mistakes: [
        {
          wrong: 'Ninataka unaenda nyumbani.',
          right: 'Ninataka uende nyumbani.',
          whyAr: 'بعد أفعال الإرادة والطلب مثل taka يجب استخدام الصيغة المنصوبة (uende) وليس -na-.',
        },
        {
          wrong: 'Lazima hatuseme uongo.',
          right: 'Lazima tusiseme uongo.',
          whyAr: 'نفي الصيغة المنصوبة يضع -si- بعد سابقة الفاعل (tu-si-seme) وليس ha- في البداية.',
        },
      ],
      quiz: [
        {
          promptAr: 'أكمل: "Nimekuja hapa ili ____ Kiswahili." (أتعلم السواحيلية)',
          options: ['ninajifunza', 'nijifunze', 'nijifunza', 'kujifunze'],
          answerIndex: 1,
          explanationAr: 'بعد أداة الغرض ili نستخدم الصيغة المنصوبة المنتهية بـ -e دون علامة زمن: nijifunze.',
        },
        {
          promptAr: 'كيف تقول بأسلوب مهذب "لنذهب الآن"؟',
          options: ['Tunaenda sasa.', 'Twende sasa.', 'Endeni sasa.', 'Tulienda sasa.'],
          answerIndex: 1,
          explanationAr: 'Twende (أصلها tu-end-e) هي صيغة الاقتراح الجماعي المهذبة بمعنى "هيا بنا نذهب".',
        },
      ],
    },
    {
      id: 'sw-b1-4',
      level: 'B1',
      titleAr: 'لواحق التوسيع الفعلي: السببية والتعدية (-isha/-esha و -ia/-ea)',
      titleTarget: 'Minyambuliko ya Vitenzi: Kutendesha na Kutendea',
      summaryAr:
        'في السواحيلية نشتق معاني جديدة من الجذر نفسه عبر لواحق قياسية؛ تفيد اللاحقة -ia/-ea الفعل "لأجل/نحو شخص" (التوجيهية)، بينما تفيد -isha/-esha جعل شخص آخر يقوم بالفعل (السببية).',
      formulas: [
        { labelAr: 'اللاحقة التوجيهية (لأجل)', pattern: 'الجذر + -ia / -ea (أو -lia/-lea بعد علة)' },
        { labelAr: 'اللاحقة السببية (جعل/أحداث)', pattern: 'الجذر + -isha / -esha (أو -za)' },
      ],
      explanationAr: [
        'التناغم الصوتي يحدد العلة: إذا كانت آخر علة في الجذر a, i, u نستخدم -ia / -isha (مثل fanya ← fanyia، soma ← لا بل soma بها o لذا somea / somesha).',
        'اللاحقة التوجيهية (-ia/-ea) تلغي الحاجة لحرف الجر "لـ": Niliandika barua kwa mama ← Nilimwandikia mama barua (كتبتُ لأمي رسالة).',
        'اللاحقة السببية (-isha/-esha) تحول الفعل اللازم إلى متعدٍ أو تعني الإشراف والتسبب: kumbuka (يتذكر) ← kumbusha (يُذكّر)، enda (يمشي) ← endesha (يقود سيارة/يدير).',
      ],
      table: {
        titleAr: 'اشتقاق الأفعال بالتوجيه والسببية',
        headers: ['الجذر الأصلي', 'التوجيهي (-ia/-ea)', 'السببي (-isha/-esha)'],
        rows: [
          ['pika (يطبخ)', 'pikia (يطبخ لـ)', 'pikisha (يجعله يطبخ)'],
          ['soma (يدرس)', 'somea (يدرس تخصص/لـ)', 'somesha (يُعلّم/يُدرس)'],
          ['fika (يصل)', 'fikia (يصل إلى/لـ)', 'fikisha (يُوصل)'],
          ['nunua (يشتري)', 'nunulia (يشتري لـ)', '—'],
          ['safiri (يسافر)', 'safiria (يسافر عبر/لـ)', 'safirisha (يشحن/يسفّر)'],
        ],
      },
      examples: [
        { target: 'Mama alimnunulia mtoto viatu vipya.', ar: 'اشترت الأم حذاءً جديداً للطفل.' },
        { target: 'Dereva anaendesha basi kwa uangalifu.', ar: 'السائق يقود الحافلة بحذر.' },
        { target: 'Tafadhali nifikishie salamu zangu kwa baba.', ar: 'من فضلك أوصل تحياتي إلى أبي.' },
        { target: 'Anasomea udaktari katika Chuo Kikuu.', ar: 'يدرس الطب في الجامعة.' },
      ],
      mistakes: [
        {
          wrong: 'Alinisomia kitabu.',
          right: 'Alinisomea kitabu.',
          whyAr: 'وجود الحرف o في الجذر soma يفرض استخدام -ea وفق التناغم الصوتي وليس -ia.',
        },
        {
          wrong: 'Mwalimu anasoma wanafunzi.',
          right: 'Mwalimu anawasomesha wanafunzi.',
          whyAr: 'الفعل soma يعني يقرأ/يدرس بنفسه، أما يُدرّس غيره فهو somesha.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "فتحتُ له الباب"؟',
          options: ['Nilimfungua mlango.', 'Nilimfungulia mlango.', 'Nilimfungusha mlango.', 'Nilifungua yeye mlango.'],
          answerIndex: 1,
          explanationAr: 'الفعل fungua يأخذ اللاحقة التوجيهية -lia لتقديم الفعل لشخص آخر: nilimfungulia.',
        },
        {
          promptAr: 'ما الفعل المشتق الذي يعني "يُذَكِّر" من kumbuka (يتذكر)؟',
          options: ['kumbukia', 'kumbukwa', 'kumbusha', 'kumbukana'],
          answerIndex: 2,
          explanationAr: 'kumbusha صيغة سببية تعني يجعل شخصاً يتذكر.',
        },
      ],
    },
    {
      id: 'sw-b1-5',
      level: 'B1',
      titleAr: 'الاسم الموصول باستخدام الجذر (amba-) وداخله (-o-)',
      titleTarget: 'Kirejeshi (amba- na -o-)',
      summaryAr:
        'نربط الجملة الموصولة (الذي/التي/الذين) بطريقتين متكافئتين: إما بكلمة مستقلة من amba- متصلة بلاصقة الموصول، أو بإدماج لاصقة الموصول مباشرة داخل الفعل بعد علامة الزمن.',
      formulas: [
        { labelAr: 'الطريقة التحليلية', pattern: 'الاسم + amba- + لاصقة الموصول (-ye / -o / -cho / -vyo / -yo / -zo)' },
        { labelAr: 'الطريقة المدمجة', pattern: 'سابقة الفاعل + علامة الزمن (-na/-li/-taka) + لاصقة الموصول + الجذر' },
      ],
      explanationAr: [
        'لاصقة الموصول للبشر المفرد هي -ye (الموصول: ambaye) وللجمع -o (ambao). ولغير البشر: ki-vi ← -cho / -vyo، m-mi ← -o / -yo، ji-ma ← -lo / -yo، n-n ← -yo / -zo.',
        'في الطريقة المدمجة مع المستقبل يتوسع -ta- إلى -taka- قبل لاصقة الموصول: atakayekuja (الذي سيأتي)، kitakachotokea (الذي سيحدث).',
        'الصيغة مع amba- تُستعمل مع جميع الأزمنة بلا قيود (بما فيها النفي و -me- التام)، بينما المدمج يقتصر غالباً على -na-, -li-, -taka- والنفي -si-.',
      ],
      examples: [
        { target: 'Mtu ambaye anazungumza ni kaka yangu.', ar: 'الشخص الذي يتحدث هو أخي.' },
        { target: 'Mtu anayezungumza ni kaka yangu.', ar: 'الشخص المتحدث هو أخي (مدمجة).' },
        { target: 'Vitabu tulivyovinunua jana ni vya historia.', ar: 'الكتب التي اشتريناها أمس كتب تاريخ.' },
        { target: 'Siku ambayo tutakutana itakuwa nzuri.', ar: 'اليوم الذي سنلتقي فيه سيكون جميلاً.' },
      ],
      mistakes: [
        {
          wrong: 'Mgeni atayefika kesho ni balozi.',
          right: 'Mgeni atakayefika kesho ni balozi.',
          whyAr: 'في المستقبل المدمج الموصول تتحول علامة المستقبل -ta- إلى -taka- دائماً.',
        },
        {
          wrong: 'Kazi ambaye nilifanya ni ngumu.',
          right: 'Kazi ambayo niliifanya ni ngumu.',
          whyAr: 'الاسم kazi من فئة I-ZI المفردة، لذا موصوله ambayo وليس ambaye الخاص بالبشر.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما المكافئ المدمج لـ "kitabu ambacho kimepotea" (في الماضي: الذي ضاع)؟',
          options: ['kitabu kilichopotea', 'kitabu kimechopotea', 'kitabu kiliyopotea', 'kitabu aliyepotea'],
          answerIndex: 0,
          explanationAr: 'نضع لاصقة الموصول -cho بعد -li- (الماضي): kilichopotea.',
        },
        {
          promptAr: 'اختر أداة الموصول الصحيحة مع amba-: "Watu ____ hawajafika bado..."',
          options: ['ambaye', 'ambao', 'ambazo', 'ambavyo'],
          answerIndex: 1,
          explanationAr: 'جمع البشر (watu) يأخذ اللاحقة -o ← ambao.',
        },
      ],
    },

    // ======================== B2 ========================
    {
      id: 'sw-b2-1',
      level: 'B2',
      titleAr: 'الجمل الشرطية والمحتملة (-ki-, -nge-, -ngali-)',
      titleTarget: 'Masharti: Hali ya Kuendelea (-ki-) na Masharti (-nge- / -ngali-)',
      summaryAr:
        'تُعبّر السواحيلية عن الشرط بثلاث درجات دقيقة: -ki- للشرط الحقيقي الممكن ("إذا")، و-nge- للشرط الافتراضي غير المتحقق حالياً ("لو")، و-ngali- للشرط المستحيل في الماضي ("لو كان... لكان").',
      formulas: [
        { labelAr: 'الشرط الحقيقي', pattern: 'سابقة الفاعل + -ki- + الجذر ← جواب مستقبل (-ta-) أو أمر' },
        { labelAr: 'الشرط الافتراضي الحاضر', pattern: 'سابقة + -nge- + الجذر ← سابقة + -nge- + الجذر' },
        { labelAr: 'الشرط الماضي المستحيل', pattern: 'سابقة + -ngali- + الجذر ← سابقة + -ngali- + الجذر' },
      ],
      explanationAr: [
        'الأداة -ki- داخل الفعل تعطي معنى "إذا" أو "بينما/عندما" حسب السياق: Ukisoma kwa bidii, utafaulu (إذا اجتهدتَ فستنجح) أو Nilimwona akicheza (رأيته يلعب).',
        'لنفي الشرط -ki- نستخدم -sipo-: Usiposoma, hutafaulu (إذا لم تدرس فلن تنجح).',
        'لنفي -nge- و -ngali- ندرج -si- بعد سابقة الفاعل مباشرة: Nisingekuja، Asingalijua (أو -singe- / -singali-).',
      ],
      examples: [
        { target: 'Ukifika mapema, tutakwenda pamoja.', ar: 'إذا وصلت مبكراً فسنذهب معاً.' },
        { target: 'Usiponisaidia leo, sitamaliza kazi hii.', ar: 'إذا لم تساعدني اليوم فلن أنهي هذا العمل.' },
        { target: 'Ningekuwa na pesa nyingi, ningenunua shamba.', ar: 'لو كان معي مال كثير، لاشتريتُ مزرعة.' },
        { target: 'Angalijua hatari hiyo, asingalisafiri usiku.', ar: 'لو كان قد علم بذلك الخطر، لما سافر ليلاً.' },
      ],
      mistakes: [
        {
          wrong: 'Kama ukienda, utaona (تكرار زائد، الأصح إما kama+زمن أو -ki- وحدها).',
          right: 'Ukienda, utaona (أو Kama utaenda, utaona).',
          whyAr: 'لا تجتمع أداة الشرط kama مع -ki- عادةً في الأسلوب الفصيح إلا للتوكيد؛ يكفي أحدهما.',
        },
        {
          wrong: 'Haningesema hivyo.',
          right: 'Asingesema hivyo.',
          whyAr: 'نفي الجملة الشرطية -nge- يدرج -si- بعد سابقة الفاعل (a-si-nge-sema) لا ha- قبلها.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة التي تعبر عن ندم ماضٍ مستحيل التغيير؟',
          options: [
            'Ukijitahidi, utashinda.',
            'Ningejitahidi, ningeshinda.',
            'Ningalijitahidi jana, ningalishinda.',
            'Usipojitahidi, hutashinda.',
          ],
          answerIndex: 2,
          explanationAr: 'الزمن الماضي الشرطي المستحيل يعبَّر عنه بـ -ngali- في الشرط وجوابه.',
        },
        {
          promptAr: 'كيف تنفي الجملة الشرطية "Akija" (إذا أتى)؟',
          options: ['Hatajakuja', 'Asipokuja', 'Asingekuja', 'Hakikuja'],
          answerIndex: 1,
          explanationAr: 'نفي المقطع الشرطي -ki- هو -sipo-: asipokuja (لاحظ بقاء ku- للأفعال أحادية المقطع).',
        },
      ],
    },
    {
      id: 'sw-b2-2',
      level: 'B2',
      titleAr: 'الزمن المتسلسل (-ka-) والمضارع المعتاد (hu-)',
      titleTarget: 'Nyakati za -ka- (Mfululizo) na hu- (Mazoea)',
      summaryAr:
        'يُستخدم المقطع -ka- لربط سلسلة أحداث متتابعة في الماضي ("ثم") دون تكرار علامة الزمن -li-، بينما تدل السابقة hu- على العادة العامة أو الحقيقة الثابتة دون أي سابقة فاعل.',
      formulas: [
        { labelAr: 'تتابع الأحداث', pattern: 'الفعل الأول (-li-) ← الفعل الثاني (-ka-) ← الفعل الثالث (-ka-)' },
        { labelAr: 'العادة والحقيقة', pattern: 'الاسم/الضمير المنفصل + hu- + الجذر (بلا سابقة فاعل)' },
      ],
      explanationAr: [
        'في السرد القصصي والتاريخي، نبدأ أول فعل بعلامة الماضي -li- ثم نصرف كل الأفعال التالية بالمقطع -ka-: Aliamka, akaoga, akavaa, akaondoka (استيقظ، فاستحم، فارتدى ملابسه، ثم غادر).',
        'كما يأتي -ka- بعد صيغة الأمر للترغيب أو الغرض: Nenda ukamsaidie (اذهب وساعده).',
        'السابقة hu- لا تقبل سابقة فاعل أبداً (لا يقال nihu- بل mimi husoma)، وتكثر في الأمثال ووصف الروتين المتكرر.',
      ],
      examples: [
        { target: 'Jana tulikwenda pwani, tukala chakula, tukacheza mpira.', ar: 'أمس ذهبنا إلى الشاطئ، ثم أكلنا، ثم لعبنا الكرة.' },
        { target: 'Jua huchomoza mashariki na hutua magharibi.', ar: 'تشرق الشمس من الشرق وتغرب في الغرب.' },
        { target: 'Mimi huamka saa kumi na mbili kila siku.', ar: 'أنا أعتاد الاستيقاظ الساعة السادسة صباحاً كل يوم.' },
        { target: 'Nenda sokoni ukanunue mboga freshi.', ar: 'اذهب إلى السوق واشترِ خضروات طازجة.' },
      ],
      mistakes: [
        {
          wrong: 'Yeye ahuenda kazini kwa basi.',
          right: 'Yeye huenda kazini kwa basi.',
          whyAr: 'السابقة hu- تحل محل سابقة الفاعل وعلامة الزمن معاً، ولا يسبقها a- أو ni-.',
        },
        {
          wrong: 'Alikuja, alikaa, alizungumza (أسلوب ركيك في السرد).',
          right: 'Alikuja, akakaa, akazungumza.',
          whyAr: 'الأسلوب السردي البليغ في السواحيلية يستبدل -li- بـ -ka- بعد الفعل الأول.',
        },
      ],
      quiz: [
        {
          promptAr: 'ماذا تعني جملة "Wakulima hupanda mbegu msimu wa mvua"؟',
          options: [
            'زرع الفلاحون البذور أمس',
            'اعتاد الفلاحون زراعة البذور في موسم المطر',
            'سيزرع الفلاحون غداً',
            'لم يزرع الفلاحون بعد',
          ],
          answerIndex: 1,
          explanationAr: 'السابقة hu- تعبر عن العادة المتكررة والروتين الموسمي.',
        },
        {
          promptAr: 'أكمل السرد: "Mtoto alianguka, ____ sana." (فبكى كثيراً)',
          options: ['alilia', 'akalia', 'hulia', 'atalia'],
          answerIndex: 1,
          explanationAr: 'لربط حدث تابع في الماضي بعد -li- نستخدم -ka-: akalia.',
        },
      ],
    },
    {
      id: 'sw-b2-3',
      level: 'B2',
      titleAr: 'التبادلية (-ana) والحالة الكامنة (-ika / -eka)',
      titleTarget: 'Minyambuliko ya Kutendana (-ana) na Kutendeka (-ika/-eka)',
      summaryAr:
        'تفيد اللاحقة -ana التشارك والتبادل بين طرفين أو أكثر ("مع بعضهم")، بينما تصف اللاحقة -ika/-eka القابلية أو الحالة الناتجة دون ذكر فاعل ("قابل لـ / منكسر").',
      formulas: [
        { labelAr: 'التبادلية', pattern: 'الجذر + -ana (أو -iana/-eana)' },
        { labelAr: 'القابلية والحالة', pattern: 'الجذر + -ika / -eka (أو -lika/-leka)' },
      ],
      explanationAr: [
        'لاحظ الفرق الدقيق بين المبني للمجهول (vunjwa = كُسر بفعل فاعل) والحالة الكامنة (vunjika = انكسر / قابل للكسر دون تركيز على الفاعل).',
        'تنتج اللاحقة -ika/-eka صفات فعلية عالية التواتر: onekana (يبدو/يُرى)، wezekana (ممكن)، patikana (متوفر)، eleweka (مفهوم).',
        'مع أفعال التبادلية مثل kutana (يتقابل)، saidiana (يتعاون)، pambana (يتصارع)، نربط الشريك بحرف الجر na: Tulikutana na rafiki (التقيتُ بصديقي).',
      ],
      examples: [
        { target: 'Maelezo yako yanaeleweka vizuri sana.', ar: 'شرحك مفهوم جداً (واضح).' },
        { target: 'Majirani wema husaidiana wakati wa shida.', ar: 'الجيران الطيبون يتعاونون وقت الشدة.' },
        { target: 'Kikombe kilianguka kikavunjika vipande viwili.', ar: 'سقط الكوب وانكسر إلى قطعتين.' },
        { target: 'Bidhaa hizi zinapatikana katika maduka yote.', ar: 'هذه المنتجات متوفرة في جميع المتاجر.' },
      ],
      mistakes: [
        {
          wrong: 'Kazi hii haiwezwi kufanywa.',
          right: 'Kazi hii haiwezekani kufanyika.',
          whyAr: 'للتعبير عن الاستحالة أو الإمكانية نستخدم صيغة -eka (wezekana / fanyika) لا المبني للمجهول.',
        },
        {
          wrong: 'Nilikutana rafiki yangu mjini.',
          right: 'Nilikutana na rafiki yangu mjini.',
          whyAr: 'الفعل التبادلي المنتهي بـ -ana يتطلب حرف الجر na قبل الشريك إذا ذُكر الفاعل بصيغة المفرد.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما معنى جملة "Milima inaonekana kwa mbali"؟',
          options: ['تُدمر الجبال من بعيد', 'تبدو/تُرى الجبال من بعيد', 'تلتقي الجبال', 'تُبنى الجبال'],
          answerIndex: 1,
          explanationAr: 'onekana من الجذر ona + -eka وتعني يكون مرئياً أو يبدو.',
        },
        {
          promptAr: 'أي صيغة تعني "يتبادلون التحية / يرحبون ببعضهم" من karibisha؟',
          options: ['karibishana', 'karibishwa', 'karibika', 'karibia'],
          answerIndex: 0,
          explanationAr: 'بإضافة -ana إلى الجذر نحصل على الفعل التبادلي: karibishana.',
        },
      ],
    },
    {
      id: 'sw-b2-4',
      level: 'B2',
      titleAr: 'الجمل الفاعلية الفئة U- و Pa-/Ku-/Mu- (المكانية)',
      titleTarget: 'Ngeli ya U-ZI na Ngeli za Mahali (PA-KU-MU)',
      summaryAr:
        'تضم فئة U- الأسماء المجردة وبعض الأسماء التي تبدأ بـ u- وتُجمع على ny-/n-، كما تتعامل السواحيلية مع المكان نفسه (mahali) بوصفه ثلاث فئات نحوية: pa-، ku-، m- تفرض تطابقها على الجملة بأكملها.',
      formulas: [
        { labelAr: 'الأسماء المجردة (U-)', pattern: 'u- + صفة/اسم ← سابقة الفعل u- (لا يُجمع غالباً)' },
        { labelAr: 'فئات المكان الثلاث', pattern: 'mahali hapa/kule/humu ← سابقة الفعل pa-/ku-/m-' },
      ],
      explanationAr: [
        'الأسماء المجردة مثل upendo (محبة)، uhuru (حرية)، uzuri (جمال)، ukweli (حقيقة) تأخذ السابقة u- دائماً: Ukweli utashinda (الحقيقة ستنتصر).',
        'بعض الأسماء في هذه الفئة لها جمع على فئة N- مثل ufunguo / funguo (مفتاح/مفاتيح)، ukurasa / kurasa (صفحة/صفحات)، wimbo / nyimbo (أغنية/أغانٍ).',
        'عند التحدث عن المكان بصيغة "هنا/هناك/في الداخل"، تأخذ الصفة والموصول والضمير سوابق المكان الثلاث: Hapa ni pazuri (هذا المكان جميل)، Kule kunafurahisha (هناك مبهج)، Chumbani mna giza (في الغرفة ظلام).',
      ],
      examples: [
        { target: 'Uhuru wa nchi ni jambo la thamani kubwa.', ar: 'حرية الوطن أمر ذو قيمة عظيمة.' },
        { target: 'Hapa mahali ni patulivu na panapendeza.', ar: 'هذا المكان (المحدد) هادئ وممتع.' },
        { target: 'Shambani kuna miti mingi ya matunda.', ar: 'في المزرعة أشجار فاكهة كثيرة.' },
        { target: 'Mfukoni mwangu hamna kitu chochote.', ar: 'لا يوجد أي شيء داخل جيبي.' },
      ],
      mistakes: [
        {
          wrong: 'Hapa ni mzuri sana.',
          right: 'Hapa ni pazuri sana.',
          whyAr: 'الصفة العائدة على المكان المحدد hapa يجب أن تأخذ السابقة pa- فتصبح pazuri.',
        },
        {
          wrong: 'Nyumbani kwetu ina bustani kubwa.',
          right: 'Nyumbani kwetu kuna bustani kubwa.',
          whyAr: 'عندما يبدأ الخبر بظرف مكان (nyumbani kwetu) تصبح سابقة الفعل مكانية (kuna / pana / mna).',
        },
      ],
      quiz: [
        {
          promptAr: 'اختر المطابقة الصحيحة لكلمة ukweli (الحقيقة):',
          options: ['Ukweli itajulikana.', 'Ukweli utajulikana.', 'Ukweli zitajulikana.', 'Ukweli atajulikana.'],
          answerIndex: 1,
          explanationAr: 'الأسماء المجردة البادئة بـ u- تأخذ سابقة الفعل u-.',
        },
        {
          promptAr: 'أكمل: "Ndani ya nyumba ____ safi sana." (داخل البيت نظيف جداً)',
          options: ['mna', 'mko', 'ni musafi', 'ni msafi (أو ni safi)'],
          answerIndex: 0,
          explanationAr: 'mna (بمعنى فيه/به داخل المكان) يأخذ سابقة المكان الداخلي m-؛ أو نقول Mumo ni msafi.',
        },
      ],
    },
    {
      id: 'sw-b2-5',
      level: 'B2',
      titleAr: 'التوكيد والوصل المكاني والحالي (-po- / -vyo- داخل الفعل)',
      titleTarget: 'Virejeshi vya Wakati (-po-) na Namna (-vyo-)',
      summaryAr:
        'تعمل اللاصقتان -po- و -vyo- داخل الفعل بوصفهما أداتي ربط زمانية وطرقية، لتؤديا معاني "عندما" و"كما/بالطريقة التي" بإيجاز بلاغي بليغ.',
      formulas: [
        { labelAr: 'الربط الزماني (عندما)', pattern: 'سابقة الفاعل + علامة الزمن (-na/-li/-taka) + -po- + الجذر' },
        { labelAr: 'الربط الطرقي (كما)', pattern: 'سابقة الفاعل + علامة الزمن + -vyo- + الجذر' },
      ],
      explanationAr: [
        'اللاصقة -po- داخل الفعل لا تعني فقط "حيث" بل هي الطريقة الفصحى القياسية للتعبير عن "عندما/حين": Nilipofika nyumbani (عندما وصلتُ إلى البيت)، Atakaporudi (عندما سيعود).',
        'أما اللاصقة -vyo- داخل الفعل فتعبر عن الكيفية ("كما" أو "بقدر ما"): Kama ulivyosema (كما قلتَ)، Fanya unavyoweza (افعل ما تستطيع / بالطريقة التي تقدر عليها).',
        'مع الكلمة kama (مثل/كما) تعطي -vyo- توكيداً اصطلاحياً رفيعاً في الصحافة والخطاب الرسمي.',
      ],
      examples: [
        { target: 'Aliponiona, alitabasamu kwa furaha.', ar: 'عندما رآني، ابتسم بسعادة.' },
        { target: 'Mambo yanakwenda kama tulivyopanga.', ar: 'تسير الأمور كما خططنا لها.' },
        { target: 'Tutakapomaliza kazi, tutapumzika kidogo.', ar: 'عندما ننهي العمل، سنستريح قليلاً.' },
        { target: 'Hivyo ndivyo alivyoeleza mtaalamu.', ar: 'هكذا بالضبط شرح الخبير.' },
      ],
      mistakes: [
        {
          wrong: 'Wakati nilienda, nilikuta mlango umefungwa.',
          right: 'Nilipokwenda, nilikuta mlango umefungwa (أو Wakati nilipokwenda).',
          whyAr: 'الأسلوب السواحيلي الأصيل يدرج -po- داخل الفعل ولا يكتفي بـ wakati وحدها غالباً.',
        },
        {
          wrong: 'Fanya kama unaweza.',
          right: 'Fanya kama unavyoweza.',
          whyAr: 'في عبارة "كما تستطيع" يجب إدماج لاصقة الكيفية -vyo- داخل الفعل.',
        },
      ],
      quiz: [
        {
          promptAr: 'ماذا تعني كلمة "alipozungumza"؟',
          options: ['الذي تحدث', 'عندما تحدث', 'كما تحدث', 'حيث سيتحدث'],
          answerIndex: 1,
          explanationAr: 'وجود -po- بعد علامة الماضي -li- داخل الفعل يحول المعنى إلى "عندما تحدث".',
        },
        {
          promptAr: 'أكمل: "Hii ndiyo njia ____ kufanya kazi." أو "Andika ____ unajua" (اكتب كما تعرف):',
          options: ['unavyojua', 'unapojua', 'uliyojua', 'unakojua'],
          answerIndex: 0,
          explanationAr: 'للكيفية "كما" نستخدم -vyo- داخل الفعل: unavyojua.',
        },
      ],
    },

    // ======================== C1 ========================
    {
      id: 'sw-c1-1',
      level: 'C1',
      titleAr: 'التشديد القاعدي بـ ndi- والربط المتلازم (ndi-yo / ndiye)',
      titleTarget: 'Kisisitizo cha "ndi-" na Uhusiano wa Kishazi',
      summaryAr:
        'نُنشئ الجملة الحصرية أو التأكيدية ("هو نفسه الذي / هذا تحديداً هو") بدمج الجذر ndi- مع لاصقة فئة الاسم المتبوعة، وهو أسلوب محوري في الخطابة والمناظرات السواحيلية.',
      formulas: [
        { labelAr: 'الإثبات التوكيدي', pattern: 'ndi- + لاصقة الفئة (ndiye / ndio / ndicho / ndivyo / ndipo)' },
        { labelAr: 'النفي التوكيدي', pattern: 'si- + لاصقة الفئة (siye / sio / sicho / sivyo)' },
      ],
      explanationAr: [
        'أصل ndi- هو التوكيد القاطع: Hiki ndicho kitabu nilichokitafuta (هذا بالتحديد هو الكتاب الذي بحثتُ عنه).',
        'لا يقتصر ndi- على الأشياء، بل يمتد للزمان والمكان والكيفية: Hapa ndipo tulipokutana (هنا تحديداً التقينا)، Hivyo ndivyo ilivyo (هكذا تماماً هي الحال).',
        'نفيه يستخدم si- بدلاً من ndi- مع الحفاظ على لاصقة الموصول نفسها: Huyu siye mhusika mkuu (هذا ليس هو المعنيّ الرئيسي).',
      ],
      examples: [
        { target: 'Elimu ndiyo ufunguo wa maisha bora.', ar: 'التعليم هو بعينه مفتاح الحياة الأفضل.' },
        { target: 'Wewe ndiwe uliyeongoza mradi huu kwa mafanikio.', ar: 'أنتَ بالذات من قاد هذا المشروع بنجاح.' },
        { target: 'Wakati huu ndipo tunapohitaji umoja wetu.', ar: 'هذا الوقت بالذات هو ما نحتاج فيه إلى وحدتنا.' },
        { target: 'Hiyo siyo sababu ya msingi ya tatizo hili.', ar: 'تلك ليست على الإطلاق السبب الجوهري لهذه المشكلة.' },
      ],
      mistakes: [
        {
          wrong: 'Mwalimu wetu ndio alitufundisha.',
          right: 'Mwalimu wetu ndiye aliyetufundisha.',
          whyAr: 'للمفرد البشري نستخدم ndiye لا ndio (التي تخص الجمع البشري أو فئة N- أو التعميم العامي).',
        },
        {
          wrong: 'Hii ndicho shida kubwa.',
          right: 'Hii ndiyo shida kubwa.',
          whyAr: 'كلمة shida من فئة I-ZI المفردة، فتأخذ لاصقة الموصول -yo ← ndiyo.',
        },
      ],
      quiz: [
        {
          promptAr: 'أكمل: "Haya ____ matokeo ya juhudi zetu." (هذه بالضبط نتائج جهودنا)',
          options: ['ndicho', 'ndiyo', 'ndivyo', 'ndipo'],
          answerIndex: 1,
          explanationAr: 'كلمة matokeo جمع فئة Ji-/Ma-، ولاصقة موصولها -yo ← ndiyo.',
        },
        {
          promptAr: 'ما الصيغة الصحيحة للتوكيد على الجمع البشري "Wao ____ walioshinda"؟',
          options: ['ndiye', 'ndio', 'ndipo', 'ndivyo'],
          answerIndex: 1,
          explanationAr: 'جمع البشر wao يأخذ -o مع ndi- لتصبح ndio.',
        },
      ],
    },
    {
      id: 'sw-c1-2',
      level: 'C1',
      titleAr: 'الأزمنة المركبة والأفعال المساعدة (kuwa, kuja, kwisha, pata)',
      titleTarget: 'Nyakati Mchanganyiko na Vitenzi Visaidizi',
      summaryAr:
        'لتحديد الزمن المزدوج بدقة ("كان يفعل"، "سيكون قد أنجز"، "قد سبق أن")، تضم السواحيلية فعلين متجاورين: الفعل المساعد huwa/alikuwa/atakuwa ثم الفعل الرئيسي بزمنه النسبي.',
      formulas: [
        { labelAr: 'الماضي المستمر', pattern: 'الماضي من kuwa (alikuwa) + الحاضر/المستمر (anasoma / akisoma)' },
        { labelAr: 'الماضي التام / المستقبل التام', pattern: 'alikuwa / atakuwa + التام (-me- / -sha-)' },
      ],
      explanationAr: [
        'عبارة alikuwa akisoma (كان يقرأ في تلك اللحظة) أدق من alikuwa anasoma في اللغة الرفيعة؛ لأن -ki- تدل على التزامن المستمر مع الحدث الماضي.',
        'يُستخدم الفعل المساعد kwisha (ينتهي) أو المختصر -sha- بمعنى "قد بالفعل": Nimeshafika أو Nimekwisha fika (لقد وصلتُ فعلاً).',
        'يدخل الفعل pata بمعنى "يتسنى له / يسبق له أن": Je, umewahi أو Je, umepata kufika Zanzibar؟ (هل سبق لك زيارة زنجبار؟).',
      ],
      examples: [
        { target: 'Nilipowasili, wao walikuwa wameshaondoka.', ar: 'عندما وصلتُ، كانوا قد غادروا بالفعل.' },
        { target: 'Kufikia mwezi ujao, tutakuwa tumemaliza ujenzi.', ar: 'بحلول الشهر القادم، سنكون قد أتممنا البناء.' },
        { target: 'Alikuwa akitembea polepole mvua ilipoanza.', ar: 'كان يمشي ببطء حين بدأ المطر.' },
        { target: 'Sijawahi kuona mandhari mazuri kama haya.', ar: 'لم يسبق لي أن رأيتُ مشهداً جميلاً كهذا.' },
      ],
      mistakes: [
        {
          wrong: 'Alikuwa alifanya kazi saa mbili.',
          right: 'Alikuwa akifanya kazi saa mbili.',
          whyAr: 'الفعل الثاني في الزمن الماضي المستمر يأخذ -ki- أو -me-، ولا يكرر -li-.',
        },
        {
          wrong: 'Nimekwishakufika (صحيح قديماً لكن يُفضل حذف ku أو الدمج).',
          right: 'Nimeshafika (أو Nimekwisha fika).',
          whyAr: 'الصيغة الفصيحة الحديثة إما المقطع المدمج -sha- أو فصل kwisha متبوعاً بجذر مجرد.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة المعبرة عن "المستقبل التام" (سيكونون قد وصلوا)؟',
          options: [
            'Watakuwa wamefika.',
            'Walikuwa wamefika.',
            'Watakuwa watafika.',
            'Wameshakuwa wamefika.',
          ],
          answerIndex: 0,
          explanationAr: 'المستقبل في الفعل المساعد (watakuwa) متبوعاً بالتام (wamefika) ينشئ المستقبل التام.',
        },
        {
          promptAr: 'ما معنى الفعل المساعد wahi في النفي "Hakuwahi kusikia habari hiyo"؟',
          options: ['أراد أن يسمع', 'لم يسبق له أبداً أن سمع', 'سمع متأخراً', 'حاول السماع'],
          answerIndex: 1,
          explanationAr: 'wahi في النفي يعني لم يسبق له أبداً في حياته أن قام بالفعل.',
        },
      ],
    },
    {
      id: 'sw-c1-3',
      level: 'C1',
      titleAr: 'التوسيع الفعلي المتقدم: المعاكسة (-ua/-oa) والتلازم (-ama) والانقلاب',
      titleTarget: 'Minyambuliko ya Kutendua (-ua) na Hali ya Kudumu (-ama)',
      summaryAr:
        'تمتلك السواحيلية لواحق اشتقاقية عميقة تعكس معنى الفعل تماماً (-ua/-oa) أو تصف اتخاذ وضعية جسدية ثابتة (-ama) أو الاستمرار الكثيف عبر التضعيف.',
      formulas: [
        { labelAr: 'لاحقة عكس الفعل (Reversive)', pattern: 'الجذر + -ua / -oa (فكّ / نقض / عكس الفعل)' },
        { labelAr: 'تضعيف الجذر (Reduplication)', pattern: 'تكرار الجذر (piga-piga / soma-soma) لتكرار الفعل أو تخفيفه' },
      ],
      explanationAr: [
        'اللاحقة المعاكسة -ua/-oa تقلب فعل الإغلاق أو الربط إلى عكسه: funga (يربط/يغلق) ← fungua (يفتح/يفك)، choma (يغرز) ← chomoa (ينتزع)، vaa (يلبس) ← vua (يخلع).',
        'لاحظ أن المبني لللازم المعاكس ينتهي بـ -uka/-oka: funguka (ينفتح تلقائياً)، chomoka (ينسلّ).',
        'اللاحقة -ama تعبر عن الاستقرار في هيئة: simama (يقف منتصباً)، lala ← inama (ينحني)، fungamana (يتشابك/يتحالف).',
      ],
      examples: [
        { target: 'Mlango ulifunguka wenyewe kwa sababu ya upepo.', ar: 'انفتح الباب من تلقاء نفسه بسبب الريح.' },
        { target: 'Alifungua kifurushi na kutoa zawadi.', ar: 'فتح الطرد وأخرج الهدية.' },
        { target: 'Baada ya majadiliano marefu, pande zote zilifungamana.', ar: 'بعد نقاشات طويلة، تحالفت الأطراف كلها.' },
        { target: 'Watoto walikimbia-kimbia uwanjani jioni.', ar: 'أخذ الأطفال يركضون هنا وهناك في الساحة مساءً.' },
      ],
      mistakes: [
        {
          wrong: 'Mlango ulifungua yenyewe.',
          right: 'Mlango ulifunguka wenyewe.',
          whyAr: 'fungua متعدٍ (فتح شيئاً)، أما انفتح لازماً فهو funguka، و mlango يأخذ wenyewe.',
        },
        {
          wrong: 'Alivaa koti kwa sababu kulikuwa na joto.',
          right: 'Alivua koti kwa sababu kulikuwa na joto.',
          whyAr: 'vaa (يرتدي) عكسه vua (يخلع).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الصيغة اللازمة التي تعني "تحرر من الرباط / انفكّ من تلقاء نفسه" من funga؟',
          options: ['fungua', 'funguka', 'fungisha', 'fungiana'],
          answerIndex: 1,
          explanationAr: '-uka هي الصيغة اللازمة المقابلة للمتعدي المعاكس -ua.',
        },
        {
          promptAr: 'ما الوظيفة الدلالية لتكرار الجذر مثل tembea-tembea؟',
          options: ['النفي القاطع', 'التجول باستمرار أو بصورة خفيفة متكررة', 'المستقبل البعيد', 'الأمر الرسمي'],
          answerIndex: 1,
          explanationAr: 'تضعيف جذر الفعل يعبر عن تكرار الحدث بتراخٍ أو استمرار متقطع.',
        },
      ],
    },
    {
      id: 'sw-c1-4',
      level: 'C1',
      titleAr: 'صياغة المصادر والأسماء المشتقة من الأفعال',
      titleTarget: 'Uundaji wa Nomino Kutokana na Vitenzi',
      summaryAr:
        'يمكن توليد شبكة واسعة من الأسماء في السواحيلية عبر تركيب سوابق الفئات الاسمية ولواحق نهاية محددة (-i للفاعل المحترف، -o للأداة والنتيجة، -u للحالة والصفة).',
      formulas: [
        { labelAr: 'اسم الفاعل البشري', pattern: 'm-/wa- + الجذر + -i / -ji (مثال: mwandishi، msomaji)' },
        { labelAr: 'الأداة أو النتيجة', pattern: 'm-/mi- أو ki-/vi- أو ∅/ma- + الجذر + -o (مثال: mwanzo، kinywaji، tangazo)' },
        { labelAr: 'الحالة المجردة', pattern: 'u- + الجذر + -i / -ji / -u (مثال: uongozi، uaminifu)' },
      ],
      explanationAr: [
        'لاحقة -ji مع سابقة m-/wa- تشير إلى من اعتاد الفعل أو احترفه: piga picha ← mpigapicha، sema ← msemaji (المتحدث الرسمي)، cheza ← mchezaji (لاعب).',
        'الأسماء المنتهية بـ -o غالباً تدل على النتيجة أو المكان أو الوسيلة: funza ← mafunzo (دروس)، pima ← kipimo (مقياس)، panga ← mpango (خطة).',
        'إضافة u- مع الحفاظ على الجذر أو قلبه لـ -zi/-shi يُنشئ مفاهيم مؤسسية: ongoza (يقود) ← uongozi (القيادة)، jenga (يبني) ← ujenzi (البناء/الإنشاءات).',
      ],
      examples: [
        { target: 'Mwandishi wa riwaya hii ana kipaji cha kipekee.', ar: 'مؤلف هذه الرواية يمتلك موهبة استثنائية.' },
        { target: 'Mpango wa maendeleo umetangazwa bungeni.', ar: 'أُعلنت خطة التنمية في البرلمان.' },
        { target: 'Uongozi bora unahitaji uwazi na uwajibikaji.', ar: 'تتطلب القيادة الرشيدة الشفافية والمساءلة.' },
        { target: 'Wasikilizaji walipendezwa na matangazo ya redio.', ar: 'استمتع المستمعون بإعلانات الإذاعة.' },
      ],
      mistakes: [
        {
          wrong: 'Msemo wa serikali alitoa tamko.',
          right: 'Msemaji wa serikali alitoa tamko.',
          whyAr: 'msemo تعني قَوْلاً أو عبارة (نتيجة الفعل)، أما الشخص المتحدث فهو msemaji.',
        },
        {
          wrong: 'Ujenzi zimeanza mapema.',
          right: 'Ujenzi umeanza mapema.',
          whyAr: 'الأسماء المجردة البادئة بـ u- مثل ujenzi تعامل مفرداً بسابقة الفعل u-.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما اسم الفاعل المعتاد من الفعل sikiliza (يستمع)؟',
          options: ['msikilizo', 'usikilizi', 'msikilizaji', 'kisikilizi'],
          answerIndex: 2,
          explanationAr: 'm- مع -aji يدلان على الفاعل: msikilizaji (مستمع) وجمعها wasikilizaji.',
        },
        {
          promptAr: 'ما الاسم الذي يدل على "الخطة" المشتق من الفعل panga (يرتب/يخطط)؟',
          options: ['mpango', 'mpangaji', 'upangaji', 'mpangwa'],
          answerIndex: 0,
          explanationAr: 'mpango (الجمع mipango) يدل على الخطة الناتجة عن الفعل panga.',
        },
      ],
    },
    {
      id: 'sw-c1-5',
      level: 'C1',
      titleAr: 'التفضيل والمقارنة والتركيب المتناظر (kuliko / zaidi ya / kadiri)',
      titleTarget: 'Ulinganisho wa Hali ya Juu na Viunganishi vya Kimantiki',
      summaryAr:
        'تفتقر الصفة السواحيلية لصيغة تفضيل صرفية، لذا تعتمد المقارنة على العبارات التركيبية kuliko (مقارنة بـ)، zaidi ya (أكثر من)، و -ote (على الإطلاق).',
      formulas: [
        { labelAr: 'المقارنة', pattern: 'الصفة + kuliko / kushinda / zaidi ya + الطرف الثاني' },
        { labelAr: 'التفضيل الأعلى', pattern: 'الصفة + kuliko + ضمير الكل المتوافق (-ote مثل kuliko wote / zote)' },
      ],
      explanationAr: [
        'لإنشاء صيغة التفضيل المطلق نطابق أداة التعميم -ote مع فئة الاسم المفضل: Mwanafunzi bora kuliko wote (أفضل طالب على الإطلاق)، Nchi kubwa kuliko zote (أكبر دولة بين الكل).',
        'للتناسب الطردي ("كلما... كلما") نستخدم: Kadiri + الفعل (-vyo-) ... ndivyo + الفعل (-vyo-).',
        'أدوات التباين والربط الأكاديمي الرفيعة تشمل: licha ya (على الرغم من)، ingawa (مع أن)، kwa mujibu wa (وفقاً لـ)، hatimaye (في نهاية المطاف).',
      ],
      examples: [
        { target: 'Mlima Kilimanjaro ni mrefu kuliko milima yote barani Afrika.', ar: 'جبل كليمنجارو أطول من جميع الجبال في قارة إفريقيا.' },
        { target: 'Kadiri unavyofanya mazoezi, ndivyo unavyoboreka.', ar: 'كلما تمرنت أكثر، تحسنت أكثر.' },
        { target: 'Licha ya changamoto nyingi, mradi ulifanikiwa.', ar: 'على الرغم من التحديات الكثيرة، نجح المشروع.' },
        { target: 'Kwa mujibu wa ripoti hiyo, uchumi unakua kwa kasi.', ar: 'وفقاً لذلك التقرير، ينمو الاقتصاد بسرعة.' },
      ],
      mistakes: [
        {
          wrong: 'Gari hili ni zuri kuliko zote.',
          right: 'Gari hili ni zuri kuliko yote.',
          whyAr: 'المرجع magari جمع فئة Ji-/Ma-، فتأخذ أداة الشمول yote لا zote.',
        },
        {
          wrong: 'Licha ya mvua kubwa, lakini tulifika (حشو).',
          right: 'Licha ya mvua kubwa, tulifika.',
          whyAr: 'عبارة licha ya تُغني عن استخدام lakini في جواب الجملة تماماً كالأسلوب الفصيح.',
        },
      ],
      quiz: [
        {
          promptAr: 'أكمل صيغة التفضيل المطلق: "Kitabu hiki ni kizuri kuliko ____."',
          options: ['wote', 'yote', 'vyote', 'zote'],
          answerIndex: 2,
          explanationAr: 'الجمع المتصور للكتب (vitabu) ينتمي لفئة Ki-/Vi- لذا تطابقه vyote.',
        },
        {
          promptAr: 'أي رابط يعني "على الرغم من (اسم)" في الجمل الرسمية؟',
          options: ['kwa ajili ya', 'licha ya', 'baada ya', 'kutokana na'],
          answerIndex: 1,
          explanationAr: 'licha ya تتبعها عبارة اسمية أو مصدرية بمعنى "على الرغم من / بغض النظر عن".',
        },
      ],
    },

    // ======================== C2 ========================
    {
      id: 'sw-c2-1',
      level: 'C2',
      titleAr: 'التصغير والتكبير عبر التحويل الفئوي (Ka-/Ki- و Ji-/Ma-)',
      titleTarget: 'Udogo na Ukubwa wa Nomino (Diminutive & Augmentative)',
      summaryAr:
        'تغيّر السواحيلية دلالة الحجم والشعور بالتحقير أو التعظيم عبر نقل الاسم من فئته الأصلية إلى فئة Ki-/Vi- للتصغير (أو Ka- في السواحيلية الشمالية) وإلى فئة Ji-/Ma- للتكبير.',
      formulas: [
        { labelAr: 'التصغير', pattern: 'حذف سابقة الاسم وإبدالها بـ ki- (أو kiji- للأحادية) ← جمعها vi-/viji-' },
        { labelAr: 'التكبير', pattern: 'حذف m-/ki- وإضافة Ø/ji- ← جمعها ma-' },
      ],
      explanationAr: [
        'مثال التصغير: mtu (شخص) ← kijitu (شخص ضئيل)، nyumba (بيت) ← kijumba (كوخ/بيت صغير)، mtoto ← kitoto / kitoto kizuri (طفل صغير لطيف أو مسكين).',
        'لاحظ استعمال المقاطع المضعفة ki-ji- مع الأسماء القصيرة أو غير المبدوءة بسابقة واضحة لتفادي اللبس: mti ← kijiti (عصا/شجيرة)، mji ← kijiji (قرية).',
        'مثال التكبير: mtu ← jitu / majitu (عملاق/عمالقة)، nyumba ← jumba / majumba (قصر/بناية ضخمة)، nyoka ← joka (أفعى عملاقة). وتتبع القواعد النحوية الفئة الجديدة التي انتقل إليها الاسم!',
      ],
      examples: [
        { target: 'Kijiji kile kina vijumba vidogo vya udongo.', ar: 'تلك القرية فيها بيوت طينية صغيرة.' },
        { target: 'Katika hadithi za kale, jitu liliishi mlimani.', ar: 'في القصص القديمة، عاش عملاق في الجبل.' },
        { target: 'Kijibwa hiki kinapenda kucheza bustanini.', ar: 'هذا الجرو الصغير يحب اللعب في الحديقة.' },
        { target: 'Majumba makubwa ya kisasa yamejengwa mjini.', ar: 'بُنيت عمارات حديثة ضخمة في المدينة.' },
      ],
      mistakes: [
        {
          wrong: 'Jitu kubwa alikimbia porini.',
          right: 'Jitu kubwa lilikimbia porini.',
          whyAr: 'رغم أن jitu يدل على كائن حي، إلا أنه عند نقله للتكبير في فئة Ji-/Ma- قد يأخذ اتفاق فئة LI-YA في الأدب أو يظل بشرياً حسب البعد المجازي، لكن في الأسماء الجامدة مثل jumba يلزم اتفاق li-/ya- حتماً.',
        },
        {
          wrong: 'Kijumba hii ni ndogo.',
          right: 'Kijumba hiki ni kidogo.',
          whyAr: 'التصغير ينقل الاسم إلى فئة Ki-/Vi- فيأخذ hiki و ki- في جميع لواحقه.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما صيغة التكبير الجمعية لكلمة nyumba (بيت) بمعنى "القصور/المباني الضخمة"؟',
          options: ['vinyumba', 'majumba', 'manyumba', 'wajumba'],
          answerIndex: 1,
          explanationAr: 'بالتكبير تصبح nyumba ← jumba في المفرد و majumba في الجمع.',
        },
        {
          promptAr: 'أي سابقة نستخدمها لتصغير كلمة mto (نهر) إلى "جدول ماء صغير"؟',
          options: ['kijito', 'jito', 'mto mchache', 'uto'],
          answerIndex: 0,
          explanationAr: 'الأسماء المبدوءة بـ m- أحادية المقطع الجذري تأخذ kiji-: kijito.',
        },
      ],
    },
    {
      id: 'sw-c2-2',
      level: 'C2',
      titleAr: 'الصيغة الظرفية والمجردة من الجذور بـ Ki- و U- والاستفهام الضمني (-je)',
      titleTarget: 'Vielezi vya Ki- / U- na Kiulizi cha Hali (-je)',
      summaryAr:
        'تُحوّل السابقة ki- الأسماء والصفات إلى ظروف كيفية رفيعة ("على نحو...")، بينما تعمل اللاحقة -je المدمجة في نهاية الفعل على توليد سؤال مباشر أو بلاغي عن الكيفية ("كيف؟").',
      formulas: [
        { labelAr: 'ظرفية الكيفية', pattern: 'ki- + اسم/صفة (مثال: kishujaa ببسالة، kihistoria تاريخياً)' },
        { labelAr: 'الاستفهام الفعلي المدمج', pattern: 'الفعل المصرف + -je (مثال: ulifanyaje؟ كيف فعلت؟)' },
      ],
      explanationAr: [
        'الصيغة ki- تحول أي صفة أو مهنة إلى ظرف حال دون حاجة لحرف الجر kwa: Alizungumza kiungwana (تحدث بنُبل ولباقة)، Tunashughulika kisayansi (نتعامل علمياً).',
        'اللاحقة -je الملتصقة بنهاية الفعل تعني "كيف؟" وتحرر الجملة من كلمة vipi: Unasemaje؟ (ماذا/كيف تقول؟)، Tutakwendaje؟ (كيف سنذهب؟).',
        'مثلها تلتحق اللاحقة -pi؟ (أي؟) بسايقة الفئة للاستفهام التحديدى: Yupi؟ (أيّ شخص؟)، Kipi؟ (أيّ شيء في Ki-Vi؟)، Zipi؟ (أيّها في I-ZI؟).',
      ],
      examples: [
        { target: 'Askari walipigana kishujaa kulinda mpaka.', ar: 'قاتل الجنود ببسالة لحماية الحدود.' },
        { target: 'Ulijuaje kwamba mkutano umeahirishwa?', ar: 'كيف علمتَ أن الاجتماع قد أُجّل؟' },
        { target: 'Kifedha, shirika limepiga hatua kubwa mwaka huu.', ar: 'مالياً، خطت الشركة خطوة كبيرة هذا العام.' },
        { target: 'Ni kitabu kipi ulichokipenda zaidi?', ar: 'أيّ كتاب هو الذي أعجبك أكثر؟' },
      ],
      mistakes: [
        {
          wrong: 'Ulienda vipi kesho? (خلط زمني وكلمة زائدة).',
          right: 'Utakwendaje kesho?',
          whyAr: 'دمج -je بنهاية الفعل يعطي صياغة أشد إحكاماً وفصاحة من إضافة vipi في الفصحى.',
        },
        {
          wrong: 'Mwalimu ipi amefika?',
          right: 'Mwalimu yupi amefika?',
          whyAr: 'للاستفهام التعييني عن البشر المفرد نستخدم سابقة الفئة yu- + -pi = yupi.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما معنى "kisheria" في الجملة: "Hatua hii ni sahihi kisheria"؟',
          options: ['قوانين كثيرة', 'من الناحية القانونية / قانونياً', 'شريعة قديمة', 'ضد القانون'],
          answerIndex: 1,
          explanationAr: 'إلصاق ki- بالاسم sheria يصوغ ظرفاً حالياً بمعنى "قانونياً / من الوجهة القانونية".',
        },
        {
          promptAr: 'أكمل السؤال: "Unataka ____ tatizo hili?" (كيف سنحل هذه المشكلة؟ — بصيغة مدغمة)',
          options: ['tutatatua vipi', 'tutatuaje (أو tutatatuaje)', 'tunatatuapi', 'tutatatuako'],
          answerIndex: 1,
          explanationAr: 'لاحقة الكيفية الاستفهامية المدمجة في نهاية الفعل هي -je: tutatatuaje؟',
        },
      ],
    },
    {
      id: 'sw-c2-3',
      level: 'C2',
      titleAr: 'الاختصارات البلاغية وأدوات الفصحى الأدبية (Kiunguja / Methali)',
      titleTarget: 'Tamathali, Methali na Muundo wa Kiswahili Sanifu cha Juu',
      summaryAr:
        'يعتمد الأسلوب السواحيلي الرفيع — خاصة في خطب الساحل وزنجبار والأمثال (Methali) — على الإيجاز عبر حذف سابقة الفاعل بعد na-، واستخدام أدوات التوكيد القديمة مثل ndipo، kwani، na hali، مع تناغم الإيقاع.',
      formulas: [
        { labelAr: 'الاختصار الساحلي بالحاضر', pattern: 'nami / nawe / naye / nasi / nanyi / nao (وأنا / وأنت / وهو...)' },
        { labelAr: 'التقديم البلاغي في الأمثال', pattern: 'فعل بحذف الفاعل / صيغة hu- + مقابلة دلالية' },
      ],
      explanationAr: [
        'يُدمج حرف العطف na مع الضمائر الستة لإنتاج صيغ أنيقة جداً: nami (وأنا / معي)، nawe (وأنت / معك)، naye (وهو / معه)، nasi (ونحن / معنا)، nanyi (وأنتم)، nao (وهم / معهم).',
        'في الأمثال السواحيلية الكلاسيكية (Methali)، كثيراً ما يُحذف المبتدأ وتُستخدم صيغة المضارع المعتاد أو التنافري: Asiyesikia la mkuu huvunjika guu (من لا يسمع نصيحة الكبير تُكسر ساقه) — لاحظ حذف سابقة -m- وإيجاز guu بدلاً من mguu.',
        'كما تشيع أداة المضي التقريري -li- أو النفي -si- الموصول بدون اسم موصوف لإنتاج اسم موصول عام: Asiyejua (من لا يعرف)، Aliyeko (من هو موجود).',
      ],
      examples: [
        { target: 'Alizungumza na wananchi, nao wakamsikiliza kwa makini.', ar: 'تحدث إلى المواطنين، وهم استمعوا إليه باهتمام.' },
        { target: 'Haraka haraka haina baraka.', ar: 'العجلة ليست فيها بركة (مثل سواحيلي شهير).' },
        { target: 'Asiyekubali kushindwa si mshindani.', ar: 'من لا يتقبل الخسارة ليس بمنافس حقيقي.' },
        { target: 'Nami nashukuru kwa mwaliko wenu wa heshima.', ar: 'وأنا بدوري أشكر دعوتكم الكريمة.' },
      ],
      mistakes: [
        {
          wrong: 'Mtu ambaye hasikii ushauri (أسلوب عادي لا يبلغ جزالة المثل).',
          right: 'Asiyesikia ushauri (الموصول النافي المدمج).',
          whyAr: 'في الفصحى الرفيعة يُفضل الموصول المنفي المدمج -siye- على تفكيك ambaye ha- متى أمكن.',
        },
        {
          wrong: 'Na sisi tulikubali (أقل سلاسة من الصيغة المدمجة).',
          right: 'Nasi tulikubali.',
          whyAr: 'تختصر na + sisi إلى nasi و na + yeye إلى naye في الكتابة الأدبية والصحفية الرفيعة.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما أصل الكلمة المختصرة "naye"؟',
          options: ['na + mimi', 'na + wewe', 'na + yeye', 'na + wao'],
          answerIndex: 2,
          explanationAr: 'naye ناتجة عن إدغام حرف العطف/المعية na مع ضمير الغائب yeye.',
        },
        {
          promptAr: 'ما المقصود بالتركيب البلاغي "Asiyefanya kazi"؟',
          options: ['الذي يعمل بجد', 'من لا يعمل', 'الذي سيعمل', 'لم يكن يعمل'],
          answerIndex: 1,
          explanationAr: 'a- (غائب مفرد) + -si- (نفي) + -ye- (موصول) + fanya kazi = من لا يعمل.',
        },
      ],
    },
    {
      id: 'sw-c2-4',
      level: 'C2',
      titleAr: 'الفعلية المعلقة والنفي المطلق (bila / pasipo / kutokana)',
      titleTarget: 'Vitenzi Visivyokamilika, Vikanushi vya Juu na Muunganiko',
      summaryAr:
        'يُستخدم المصدر المسبق بـ kuto- لصياغة نفي الاسم المصدري ("عدم فعل...") بدقة فلسفية وقانونية، بينما تُنشئ pasipo و licha ya و pasi na تراكيب حالية موجزة خالية من الأفعال المصرفة.',
      formulas: [
        { labelAr: 'المصدر المنفي', pattern: 'ku- + to- + الجذر (مثال: kutokujua / kutofika عدم الوصول)' },
        { labelAr: 'الحال المنفي المختصر', pattern: 'pasipo + مصدر/اسم | bila ya + اسم' },
      ],
      explanationAr: [
        'لتحويل أي فعل إلى مصدر منفي ("عدم...") نضع -to- (أو -toku- مع أحادي المقطع) بعد سابقة المصدر ku-: kutoelewa (عدم الفهم)، kutokuwepo (عدم التواجد / الغياب).',
        'العبارة pasipo (أصلها pa-si-po أي حيث لا يوجد) تدخل على الأسماء والمصادر لإعطاء دلالة "من دون": Aliamua pasipo kufikiri kwa kina (قرر دون تفكير عميق).',
        'تتيح عبارة kutokana na (ناتج عن / بسبب) و kutokana na kwamba (نظراً لأن) صياغة جمل سببية معقدة في النصوص الأكاديمية والقانونية.',
      ],
      examples: [
        { target: 'Kutokuwepo kwa maji safi kumesababisha changamoto kubwa.', ar: 'تسبب غياب المياه النظيفة في تحدٍ كبير.' },
        { target: 'Alitoa uamuzi huo pasipo kushauriana na kamati.', ar: 'أصدر ذلك القرار دون التشاور مع اللجنة.' },
        { target: 'Kutokana na hali ya hewa, safari imesitishwa.', ar: 'بسبب الأحوال الجوية، تم تعليق الرحلة.' },
        { target: 'Kutofuata sheria kunaleta hasara kwa jamii nzima.', ar: 'عدم اتباع القانون يجلب الخسارة للمجتمع بأكمله.' },
      ],
      mistakes: [
        {
          wrong: 'Kufanya siyo kwa sheria.',
          right: 'Kutokufuata sheria / Kutofuata sheria.',
          whyAr: 'نفي المصدر لا يقبل siyo بل يُصاغ بإدخال المقطع -to- داخل المصدر المبدوء بـ ku-.',
        },
        {
          wrong: 'Bila ya hana pesa.',
          right: 'Bila kuwa na pesa (أو Pasipo kuwa na pesa).',
          whyAr: 'بعد bila أو pasipo نستخدم المصدر (kuwa na) أو الاسم المجرد وليس الفعل المصرف.',
        },
      ],
      quiz: [
        {
          promptAr: 'كيف نصوغ المصدر المنفي "عدم الفهم" من الفعل elewa؟',
          options: ['kuelewa si', 'kutoelewa', 'haelewi', 'kutokuelewa si'],
          answerIndex: 1,
          explanationAr: 'نضع أداة نفي المصدر -to- بعد ku-: kutoelewa.',
        },
        {
          promptAr: 'اختر الصيغة الصحيحة بعد pasipo:',
          options: ['pasipo alijua', 'pasipo kujua', 'pasipo hajui', 'pasipo anajua'],
          answerIndex: 1,
          explanationAr: 'pasipo تأخذ المصدر بعد حرف ku- (pasipo kujua = دون أن يعلم) أو الاسم.',
        },
      ],
    },
    {
      id: 'sw-c2-5',
      level: 'C2',
      titleAr: 'التصريف المزدوج واللواحق التوكيدية (-li-, -me-, -nge- مع التوجيه والمجهول)',
      titleTarget: 'Mchanganyiko wa Viambishi (Complex Verb Morphology)',
      summaryAr:
        'تبلغ الصرفية السواحيلية ذروتها عندما تجتمع سبع وحدات معنوية في كلمة فعلية واحدة: [فاعل + نفي + زمن + موصول + مفعول + جذر + امتداد مزدوج + مجهول]، مع التزام صارم بترتيب الحقول.',
      formulas: [
        { labelAr: 'قالب الفعل الكامل', pattern: '[تحديد الفاعل/نفي] + [زمن/شرط] + [موصول] + [مفعول] + [الجذر] + [امتدادات: سبب/توجيه/تبادل/مجهول] + [نهاية]' },
      ],
      explanationAr: [
        'الترتيب الداخلي للواحق بعد الجذر ثابت لا يقبل التبديل: التوجيهي (-i-/-e-) أو السببي (-ish-/-esh-) يأتي قبل التبادلي (-an-)، ويأتي المجهول (-w-) في المرتبة الأخيرة قبل العلة الختامية مباشرة: pendez-esh-w-a، tum-i-w-a، said-i-an-a.',
        'يمكن أن تحوي الكلمة الواحدة معنى جملة عربية كاملة مثل: Hawakutuletea (لم يُحضروا لنا)، Walipowafahamisha (عندما أطلعوهم)، Asingalinitumikia (لو لم يكن قد خدمني).',
        'إتقان تفكيك الكلمة الفعلية الطويلة من الأطراف نحو الجذر هو المهارة الأساسية لقراءة الصحافة السواحيلية والنصوص الدستورية والأدب المعاصر دون معجم لكل صيغة.',
      ],
      examples: [
        { target: 'Walipowasiliana nasi, walikuwa wameshasameheana.', ar: 'عندما تواصلوا معنا، كانوا قد تسامحوا بالفعل.' },
        { target: 'Wageni walikaribishwa na wakapokelewa kwa heshima.', ar: 'رُحّب بالضيوف واستُقبلوا باحترام.' },
        { target: 'Hawakutufafanulia sababu za mabadiliko hayo.', ar: 'لم يوضحوا لنا أسباب تلك التغييرات.' },
        { target: 'Msipowaelimisha vijana, jamii haitabadilika.', ar: 'إذا لم تثقفوا الشباب، فلن يتغير المجتمع.' },
      ],
      mistakes: [
        {
          wrong: 'Hawatukusaidia.',
          right: 'Hawakutusaidia.',
          whyAr: 'علامة الزمن الماضي المنفي (-ku-) تسبق دائماً ضمير المفعول (-tu-) ولا تتأخر عنه.',
        },
        {
          wrong: 'Alitumiwana barua.',
          right: 'Alitumiwa barua (أو Walitumiana barua للتبادل دون مجهول).',
          whyAr: 'التبادلية -an- تعني فعلاً مشتركاً بين طرفين، بينما المجهول -w- يأتي في نهاية الامتدادات.',
        },
      ],
      quiz: [
        {
          promptAr: 'حلل الكلمة الفعلية "walivyotusaidia": ما معناها الدقيق؟',
          options: ['الذين سيساعدوننا', 'كما ساعدونا / الطريقة التي ساعدونا بها', 'عندما ساعدناهم', 'لو ساعدونا'],
          answerIndex: 1,
          explanationAr: 'wa- (هم) + -li- (ماضي) + -vyo- (كما/الطريقة) + -tu- (نا مفعول) + saidia (ساعد).',
        },
        {
          promptAr: 'ما الترتيب الصحيح لمقاطع "لم يخبرونا (في الماضي)"؟',
          options: ['Hatukuwaambia', 'Hawakutuambia', 'Wasiwatuambia', 'Hawatukuambia'],
          answerIndex: 1,
          explanationAr: 'ha- (نفي) + wa- (هم فاعل) + -ku- (ماضي منفي) + -tu- (نا مفعول) + ambia (أخبر): hawakutuambia.',
        },
      ],
    },
  ],
};
