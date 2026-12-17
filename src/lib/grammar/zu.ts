import type { LanguageGrammarCurriculum } from './types';

export const ZU_GRAMMAR: LanguageGrammarCurriculum = {
  lang: 'zu',
  nameAr: 'الزولو',
  nativeName: 'isiZulu',
  flag: '🇿🇦',
  dir: 'ltr',
  overviewAr:
    'اللغة الزولوية (isiZulu) لغة بانتوية من مجموعة نغوني في جنوب إفريقيا، تتميز بنظام الصوامت النقرية (c, q, x)، وبحرف العلة التمهيدي (Preprefix/Augment) في الفئات الاسمية، وبالتفريق النحوي الدقيق بين الحاضر المنفصل (-ya-) والمتصل حسب وجود تكملة بعد الفعل.',
  rules: [
    // ======================== A1 ========================
    {
      id: 'zu-a1-1',
      level: 'A1',
      titleAr: 'الضمائر الشخصية وسوابق الفاعل (Subject Concords)',
      titleTarget: 'Izabizwana Zomuntu NeziVumelwano Zenhloko',
      summaryAr:
        'لا يحتاج الفعل الزولوي إلى تكرار الضمير المنفصل، بل تبدأ الكلمة الفعلية بسابقة تطابق الفاعل: ngi- (أنا)، u- (أنت/هو/هي)، si- (نحن)، ni- (أنتم)، ba- (هم).',
      formulas: [
        { labelAr: 'تركيب الفعل', pattern: 'سابقة الفاعل (ngi/u/si/ni/ba) + (-ya-) + جذر الفعل' },
      ],
      explanationAr: [
        'الضمائر المنفصلة للتوكيد هي: mina (أنا)، wena (أنت)، yena (هو/هي)، thina (نحن)، nina (أنتم)، bona (هم).',
        'لاحظ أن سابقة المخاطب المفرد والغائب المفرد متشابهتان كتابةً u-، لكنهما تختلفان في النبرة الصوتية (نبرة منخفضة للمخاطب، ومرتفعة للغائب)، وعند النفي يختلفان تماماً.',
        'الفعل البسيط يأتي غالباً بلاحقة الختام -a مثل funda (يقرأ/يدرس)، hamba (يمشي/يذهب)، dla (يأكل)، phuza (يشرب).',
      ],
      table: {
        titleAr: 'ضمائر الفاعل وسوابقها الفعلية',
        headers: ['الضمير المنفصل', 'سابقة الفاعل', 'مثال (يدرس)', 'الترجمة'],
        rows: [
          ['mina (أنا)', 'ngi-', 'Ngiyafunda.', 'أنا أدرس.'],
          ['wena (أنتَ/أنتِ)', 'u-', 'Uyafunda.', 'أنت تدرس.'],
          ['yena (هو/هي)', 'u-', 'Uyafunda.', 'هو/هي يدرس.'],
          ['thina (نحن)', 'si-', 'Siyafunda.', 'نحن ندرس.'],
          ['nina (أنتم)', 'ni-', 'Niyafunda.', 'أنتم تدرسون.'],
          ['bona (هم)', 'ba-', 'Bayafunda.', 'هم يدرسون.'],
        ],
      },
      examples: [
        { target: 'Ngiyafunda esikoleni.', ar: 'أنا أدرس في المدرسة.' },
        { target: 'Siyathanda ukufunda isiZulu.', ar: 'نحن نحب تعلم لغة الزولو.' },
        { target: 'Bona bahamba ekuseni.', ar: 'هم يذهبون في الصباح.' },
        { target: 'Nina niphuza amanzi.', ar: 'أنتم تشربون الماء.' },
      ],
      mistakes: [
        {
          wrong: 'Mina funda isiZulu.',
          right: 'Ngifunda isiZulu.',
          whyAr: 'لا يجوز ترك جذر الفعل دون سابقة الفاعل حتى عند ذكر الضمير المنفصل.',
        },
        {
          wrong: 'Thina siyafunda (عند الإشارة لـ أنتم).',
          right: 'Nina niyafunda.',
          whyAr: 'السابقة si- لضمير نحن (thina)، أما أنتم (nina) فتأخذ ni-.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما سابقة الفاعل لضمير "نحن" (thina)؟',
          options: ['ngi-', 'ni-', 'si-', 'ba-'],
          answerIndex: 2,
          explanationAr: 'si- هي سابقة الفاعل للمتكلمين "نحن"، بينما ni- للمخاطبين "أنتم".',
        },
        {
          promptAr: 'ما الجملة الصحيحة لقول "هم يعملون" (sebenza = يعمل)؟',
          options: ['Bona yasebenza.', 'Bayasebenza.', 'Niyasebenza.', 'Siyasebenza.'],
          answerIndex: 1,
          explanationAr: 'سابقة الفاعل لـ "هم" هي ba- ← Bayasebenza.',
        },
      ],
    },
    {
      id: 'zu-a1-2',
      level: 'A1',
      titleAr: 'الحاضر المتصل والمنفصل (-ya- vs صفر)',
      titleTarget: 'Isikhathi Samanje Esisobala Nesilandelwayo (-ya-)',
      summaryAr:
        'في الزمن الحاضر، نضيف المقطع -ya- بين سابقة الفاعل وجذر الفعل إذا انتهت الجملة بالفعل أو وُجد ظرف أو تأكيد، ونحذف -ya- إذا تبع الفعل مفعول به أو تكملة مباشرة جديدة.',
      formulas: [
        { labelAr: 'الصيغة الطويلة (المنفصلة)', pattern: 'سابقة الفاعل + -ya- + الجذر (نهاية الجملة / مع فعل منفرد)' },
        { labelAr: 'الصيغة القصيرة (المتصلة)', pattern: 'سابقة الفاعل + الجذر + المفعول / التكملة المباشرة' },
      ],
      explanationAr: [
        'مثال توضيحي: Ngiyafunda (أنا أدرس — دون تحديد ماذا، هنا ينتهي الكلام بالفعل)، مقابل Ngifunda incwadi (أنا أقرأ كتاباً — هنا يرتبط الفعل مباشرة بمفعوله incwadi فتسقط -ya-).',
        'عند وجود أداة استفهام مثل -ni (ماذا) أو kuphi (أين) بعد الفعل، تسقط -ya- وجوباً: Ufunani؟ (ماذا تريد؟)، Uhlala kuphi؟ (أين تسكن؟).',
        'أما إذا أردت التأكيد على وقوع الحدث نفسه رغم وجود مفعول، أو عند إلحاق ضمير مفعول مدمج قبل الجذر، فيمكن بقاء -ya-: Ngiyamthanda (أنا أحبها حقاً).',
      ],
      examples: [
        { target: 'Ngiyadla.', ar: 'أنا آكل.' },
        { target: 'Ngidla isinkwa.', ar: 'أنا آكل الخبز.' },
        { target: 'Uhlala kuphi eGoli?', ar: 'أين تسكن في جوهانسبرغ؟', noteAr: 'تحذف -ya- قبل kuphi (أين)' },
        { target: 'Bafunda isiZulu nsuku zonke.', ar: 'يدرسون الزولو كل يوم.' },
      ],
      mistakes: [
        {
          wrong: 'Uyafunani?',
          right: 'Ufunani?',
          whyAr: 'أداة السؤال -ni تمنع ظهور -ya- في الحاضر المتصل.',
        },
        {
          wrong: 'Ngidla.',
          right: 'Ngiyadla.',
          whyAr: 'لا ينتهي الحاضر المثبت بدون تكملة في الزولو بلا -ya-؛ لا بد من الصيغة الطويلة.',
        },
      ],
      quiz: [
        {
          promptAr: 'أي جملة صحيحة لقول "أين تذهب؟" (ya = يذهب)؟',
          options: ['Uyaya kuphi?', 'Uya kuphi?', 'Wena ya kuphi?', 'Ngiya kuphi?'],
          answerIndex: 1,
          explanationAr: 'قبل أداة الاستفهام kuphi نستخدم الصيغة القصيرة بدون -ya-: Uya kuphi?',
        },
        {
          promptAr: 'أكمل: "Thina ____ ekhaya." (نحن ذاهبون إلى البيت — دون تحديد غرض جديد أو في نهاية العبارة: إذا تبعها مفعول أو ظرف محدد)',
          options: ['siyabona', 'sibona isikole', 'siyabona isikole (للتأكيد فقط)', 'bona'],
          answerIndex: 1,
          explanationAr: 'مع ذكر المفعول المباشر غير المضمر نسقط -ya-: sibona isikole (نرى المدرسة).',
        },
      ],
    },
    {
      id: 'zu-a1-3',
      level: 'A1',
      titleAr: 'الفئة البشرية والفئات الاسمية الأساسية وحرف العلة التمهيدي',
      titleTarget: 'Izigaba Zamabizo (Noun Classes 1/2, 7/8, 9/10)',
      summaryAr:
        'تبدأ الأسماء الزولوية غالباً بحرف علة تمهيدي (Augment/Preprefix) يسبق السابقة الأساسية: um(u)- / aba- (للبشر)، isi- / izi- (للأشياء واللغات)، in- / izin- (للحيوانات والأشياء).',
      formulas: [
        { labelAr: 'بنية الاسم', pattern: 'حرف العلة التمهيدي (u/a/i) + سابقة الفئة (-m/-ba/-si/-zi/-n) + الجذر' },
      ],
      explanationAr: [
        'فئة البشر (1/2): umuntu / abantu (شخص/أشخاص)، umfana / abafana (ولد/أولاد)، umfundi / abafundi (طالب/طلاب). وتوافقها في الفعل u- / ba-.',
        'فئة الأشياء واللغات (7/8): isikole / izikole (مدرسة/مدارس)، isinkwa (خبز)، isiZulu (لغة الزولو)، isiNgisi (الإنجليزية). وتوافقها في الفعل si- / zi-.',
        'فئة I-ZI أو N-N (9/10): inja / izinja (كلب/كلاب)، indlu / izindlu (بيت/بيوت)، incwadi / izincwadi (كتاب/رسالة). وتوافقها في الفعل i- / zi-.',
      ],
      table: {
        titleAr: 'أهم الفئات الاسمية وتوافقها الفعلي في الزولو',
        headers: ['الفئة', 'مثال مفرد', 'مثال جمع', 'سابقة الفعل (مفرد / جمع)'],
        rows: [
          ['1/2 (البشر)', 'umuntu (شخص)', 'abantu (أشخاص)', 'u- / ba-'],
          ['3/4 (الأشجار/الظواهر)', 'umuthi (شجرة/دواء)', 'imithi', 'u- / i-'],
          ['5/6 (أجزاء/أشياء)', 'ikhaya (وطن/بيت)', 'amakhaya', 'li- / a-'],
          ['7/8 (أدوات/لغات)', 'isitulo (كرسي)', 'izitulo', 'si- / zi-'],
          ['9/10 (حيوانات/أشياء)', 'inja (كلب)', 'izinja', 'i- / zi-'],
        ],
      },
      examples: [
        { target: 'Umfana uyagijima.', ar: 'الولد يركض.' },
        { target: 'Abafana bayagijima.', ar: 'الأولاد يركضون.' },
        { target: 'Inja iyakhonkotha.', ar: 'الكلب ينبح.' },
        { target: 'Izincwadi zisetafuleni.', ar: 'الكتب على الطاولة.' },
      ],
      mistakes: [
        {
          wrong: 'Isitulo uyahlezi (أو ukhona).',
          right: 'Isitulo sikhona.',
          whyAr: 'الكلمة isitulo في الفئة 7 سابقة فعلها si- لا u-.',
        },
        {
          wrong: 'Amakhaya bayakha.',
          right: 'Amakhaya ayabonakala.',
          whyAr: 'جمع الفئة 6 البادئة بـ ama- يأخذ سابقة الفعل a- لا ba-.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما جمع كلمة umfundisi (معلم)؟',
          options: ['imifundisi', 'abafundisi', 'izifundisi', 'amafundisi'],
          answerIndex: 1,
          explanationAr: 'أسماء البشر البادئة بـ um- تُجمع على aba-: abafundisi.',
        },
        {
          promptAr: 'اختر سابقة الفعل المناسبة للجمع "izinja" (الكلاب):',
          options: ['ba-', 'a-', 'zi-', 'i-'],
          answerIndex: 2,
          explanationAr: 'جمع الفئة 10 البادئة بـ izi-/izin- يأخذ سابقة الفعل zi-.',
        },
      ],
    },
    {
      id: 'zu-a1-4',
      level: 'A1',
      titleAr: 'الروابط والتعريف بدون فعل "يكون" (Copulative Nouns)',
      titleTarget: 'Izibanjalo (Copulatives of Nouns & Pronouns)',
      summaryAr:
        'لا تستخدم الزولو فعلاً للكينونة في الحاضر بمعنى "يكون"، بل تُحول الاسم نفسه إلى خبر بإبدال حرف العلة التمهيدي أو إضافة السابقة ng-/y- حسب الفئة!',
      formulas: [
        { labelAr: 'للبداية بـ u- / a- / o-', pattern: 'ng- + الاسم (مثال: umfana ← ngumfana إنه ولد؛ abantu ← ngabantu إنهم أناس)' },
        { labelAr: 'للبداية بـ i-', pattern: 'y- + الاسم (مثال: inja ← yinja إنه كلب؛ isitulo ← yisitulo إنه كرسي)' },
      ],
      explanationAr: [
        'للتعريف بهوية الضمائر نربط سابقة الفاعل بالاسم الإخباري مباشرة: Ngingumfundi (أنا طالب)، Unguthisha (أنت معلم)، Singabangani (نحن أصدقاء).',
        'النفي الخبري يستخدم akusi- أو aku- مع سقوط الحرف التمهيدي: Akusiyena / Akunguye، أو ببساطة: Mina anginguye umfundi (أنا لستُ طالباً).',
        'للربط بالوجود المكاني ("أنا في البيت")، ندمج سابقة الفاعل مع الظرف المكاني مسبوقاً بـ -s- عند التقاء العلتين: Ngisekhaya (أنا في البيت)، BaseGoli (هم في جوهانسبرغ).',
      ],
      examples: [
        { target: 'Ngingudokotela.', ar: 'أنا طبيب.' },
        { target: 'Lo ngumfowethu.', ar: 'هذا أخي.' },
        { target: 'Le yincwadi yami.', ar: 'هذا كتابي.' },
        { target: 'Sisekhaya namhlanje.', ar: 'نحن في البيت اليوم.' },
      ],
      mistakes: [
        {
          wrong: 'Mina ngi umfundi.',
          right: 'Ngingumfundi.',
          whyAr: 'الربط الاسمي في الزولو يدغم سابقة الضمير (ngi-) وحرف الوصل الإسنادي (ng-) في الاسم في كلمة واحدة.',
        },
        {
          wrong: 'Le ngincwadi.',
          right: 'Le yincwadi.',
          whyAr: 'الأسماء البادئة بـ i- تأخذ حرف الوصل y- (yincwadi) لا ng- التي تخص u-/a-/o-.',
        },
      ],
      quiz: [
        {
          promptAr: 'كيف تحول الاسم umama (أمي) إلى خبر بمعنى "إنها أمي"؟',
          options: ['yumama', 'ngumama', 'kumama', 'umama ni'],
          answerIndex: 1,
          explanationAr: 'الأسماء المبدوءة بـ u- تتحول إلى خبر بإضافة ng- قبلها: ngumama.',
        },
        {
          promptAr: 'كيف تقول "نحن في المدرسة" (esikoleni = في المدرسة)؟',
          options: ['Siesikoleni.', 'Sisesikoleni.', 'Singesikoleni.', 'Siyasesikoleni.'],
          answerIndex: 1,
          explanationAr: 'بين سابقة الفاعل المنتهية بعلة (si-) والمكان المبدوء بعلة (esikoleni) نقحم -s- فاصلاً: sisesikoleni.',
        },
      ],
    },
    {
      id: 'zu-a1-5',
      level: 'A1',
      titleAr: 'النفي في الزمن الحاضر (a- ... -i)',
      titleTarget: 'Ukuphika Esikhathini Samanje',
      summaryAr:
        'يُنفى الفعل الحاضر في الزولو بإضافة أداة النفي a- قبل سابقة الفاعل (وتحول u- الغائب إلى aka-!)، وحذف -ya-، وتبديل العلة الأخيرة -a إلى -i.',
      formulas: [
        { labelAr: 'تركيب النفي الحاضر', pattern: 'a- + سابقة الفاعل (تتغير إلى ngi/wu/ka/si/ni/ba) + الجذر + -i' },
      ],
      explanationAr: [
        'أحفظ هذا الجدول الذهبي للنفي الحاضر: angifundi (أنا لا أدرس)، awufundi (أنت لا تدرس)، akafundi (هو/هي لا يدرس)، asifundi (نحن لا ندرس)، anifundi (أنتم لا تدرسون)، abafundi (هم لا يدرسون).',
        'لاحظ التمييز الحاسم الذي يحل التباس الحاضر المثبت: للمخاطب نضع w- (awufundi)، وللغائب نضع k- (akafundi)!',
        'إذا جاء المفعول به بعد الفعل المنفي، يسقط حرف العلة التمهيدي (Augment) في الاسم المفعول غالباً إذا كان المعنى "أيّ شيء": Angidli nyama (أنا لا آكل أي لحم)، بخلاف النفي المحدد: Angiyidli inyama (لا آكل هذا اللحم).',
      ],
      examples: [
        { target: 'Angikhulumi isiFulentshi.', ar: 'أنا لا أتحدث الفرنسية.' },
        { target: 'Akazi lutho ngalokhu.', ar: 'هو لا يعرف شيئاً عن هذا.' },
        { target: 'Asiboni muntu lapha.', ar: 'نحن لا نرى أي شخص هنا.', noteAr: 'لاحظ سقوط u- من umuntu إلى muntu بعد النفي' },
        { target: 'Abantwana abadli namhlanje.', ar: 'الأطفال لا يأكلون اليوم.' },
      ],
      mistakes: [
        {
          wrong: 'Angiyafundi.',
          right: 'Angifundi.',
          whyAr: 'المقطع -ya- يختفي تماماً عند النفي؛ ولا يجتمع النفي مع -ya- أبداً.',
        },
        {
          wrong: 'Aaufundi (للمفرد الغائب).',
          right: 'Akafundi.',
          whyAr: 'نفي الغائب المفرد البشري (هو/هي) هو aka- وليس au-.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما نفي الجملة "Uyasebenza" إذا كان الفاعل غائباً (هو يعمل)؟',
          options: ['Awusebenzi.', 'Akasebenzi.', 'Angisebenzi.', 'Abasebenzi.'],
          answerIndex: 1,
          explanationAr: 'للمفرد الغائب البشري في النفي تصبح السابقة aka- وتنقلب النهاية إلى -i: akasebenzi.',
        },
        {
          promptAr: 'ما التغيير الصحيح عند وضع muntu بدل umuntu في النفي "نحن لا نرى شخصاً"؟',
          options: ['Asiboni umuntu', 'Asiboni muntu', 'Asiyaboni umuntu', 'Siyabona muntu'],
          answerIndex: 1,
          explanationAr: 'في النفي العام يسقط حرف العلة التمهيدي من المفعول ليُعطي معنى "أي/على الإطلاق": muntu.',
        },
      ],
    },

    // ======================== A2 ========================
    {
      id: 'zu-a2-1',
      level: 'A2',
      titleAr: 'الماضي القريب والماضي البعيد والمستقبل (-ile / -a- / -zo-)',
      titleTarget: 'Izikhathi Ezidlule Nezizayo',
      summaryAr:
        'تُميّز الزولو بين الماضي القريب المنتهي بـ -ile (أو -e مع تكملة)، والماضي البعيد بالسابقة الممدودة -a-، والمستقبل القريب بـ -zo- (من za يأتي) والبعيد بـ -yo- (من ya يذهب).',
      formulas: [
        { labelAr: 'الماضي القريب', pattern: 'سابقة الفاعل + الجذر + -ile (أو -e قبل التكملة)' },
        { labelAr: 'الماضي البعيد', pattern: 'سابقة الفاعل ممدودة بالفتح (nga-, wa-, sa-, na-, ba-) + الجذر' },
        { labelAr: 'المستقبل', pattern: 'سابقة الفاعل + -zo- (قريب) / -yo- (بعيد) + الجذر' },
      ],
      explanationAr: [
        'مثال الماضي القريب: Ngifundile (لقد درستُ الآن/اليوم)، وعند وجود تكملة تقتصر النهاية على -e طويلة: Ngifunde incwadi (قرأتُ كتاباً).',
        'مثال الماضي البعيد (منذ أيام أو سنوات): Ngafunda (درستُ قديماً)، Wahamba (سافر قديماً)، Sahlangana (التقينا في زمن مضى).',
        'للمستقبل القريب ندمج -zo- (أصلها ukuza أن يأتي) وللبعيد -yo- (أصلها ukuya أن يذهب): Ngizohamba kusasa (سأغادر غداً)، Ngiyohamba ngonyaka ozayo (سأسافر العام القادم).',
      ],
      examples: [
        { target: 'Ngifunde incwadi yakho izolo.', ar: 'قرأتُ كتابك أمس.' },
        { target: 'Abazali bami bafika ngo-2010.', ar: 'وصل والداي في عام 2010 (ماضٍ بعيد ba-).' },
        { target: 'Ngizokwenza itiye manje.', ar: 'سأعدّ الشاي الآن.' },
        { target: 'Sizobonana ngesonto elizayo.', ar: 'سنلتقي في الأسبوع القادم.' },
      ],
      mistakes: [
        {
          wrong: 'Ngifundile incwadi yakho izolo (أسلوب متكلف مع تكملة محددة).',
          right: 'Ngifunde incwadi yakho izolo.',
          whyAr: 'إذا تبع الماضي القريب مفعول أو ظرف غير مؤكَّد نختصر -ile إلى الصيغة المتصلة -e.',
        },
        {
          wrong: 'Ngizoyafika kusasa.',
          right: 'Ngizofika kusasa.',
          whyAr: 'علامة المستقبل -zo- تحل مكان -ya- ولا تجتمع معها.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة المعبرة عن "سيأتي غداً" (fika = يصل)؟',
          options: ['Uzofika kusasa.', 'Ufika kusasa.', 'Wafika kusasa.', 'Ufikile kusasa.'],
          answerIndex: 0,
          explanationAr: 'علامة المستقبل القريب هي -zo- بين سابقة الفاعل والجذر: uzofika.',
        },
        {
          promptAr: 'ما الفرق بين "Ngihambile" و "Ngahamba"؟',
          options: [
            'الأولى مستقبل والثانية حاضر',
            'الأولى ماضٍ قريب (مشيتُ للتو/اليوم)، والثانية ماضٍ بعيد (مشيتُ في زمن مضى)',
            'الأولى نفي والثانية إثبات',
            'لا فرق بينهما مطلقاً',
          ],
          answerIndex: 1,
          explanationAr: 'اللاحقة -ile تخص الماضي القريب أو التام، والمد -a- (nga-) يخص الماضي البعيد التاريخي.',
        },
      ],
    },
    {
      id: 'zu-a2-2',
      level: 'A2',
      titleAr: 'الموقع المكاني بالتحويل المحيطي (e-...-eni / e-...-ini)',
      titleTarget: 'Undaweni (Locative Nouns)',
      summaryAr:
        'تحوّل الزولو أي اسم مكان عادي إلى ظرف مكان ("في/إلى/من المكان") دون حروف جر منفصلة، وذلك بإسقاط حرف العلة الأول ووضع e- في البداية و -ini/-eni في النهاية!',
      formulas: [
        { labelAr: 'القاعدة العامة للمكان', pattern: 'e- + جذر الاسم + -eni (بعد a/e) أو -ini (بعد i/u)' },
        { labelAr: 'الانتهاء بـ o / u', pattern: 'تتحول o إلى weni و u إلى wini (مثال: indlu ← endlini؛ isango ← esangweni)' },
      ],
      explanationAr: [
        'انظر التحولات القياسية: isikole (مدرسة) ← esikoleni (في/إلى المدرسة)، idolobha (مدينة) ← edolobheni، itafula (طاولة) ← etafuleni، umsebenzi (عمل) ← emsebenzini.',
        'عند التقاء u/o بنهاية الاسم قد يحدث تليين شفوي (Palatalization): umlomo (فم) ← emlonyeni، intaba (جبل) ← entabeni.',
        'هناك استثناءات قديمة تأخذ e- فقط دون لاحقة -ni: ekhaya (في البيت)، emnyango (عند الباب)، ehlobo (في الصيف)، وأسماء المدن تأخذ e- فقط: eThekwini / eGoli / eKapa.',
      ],
      examples: [
        { target: 'Umama uya esitolo.', ar: 'أمي ذاهبة إلى المتجر (اسـتثناء بدون -ni).' },
        { target: 'Abantwana badlala engadini.', ar: 'يلعب الأطفال في الحديقة (ingadi).' },
        { target: 'Ubaba usebenza emnyango wehhovisi.', ar: 'يعمل أبي عند باب المكتب.' },
        { target: 'Ngihlala edolobheni laseGoli.', ar: 'أسكن في مدينة جوهانسبرغ.' },
      ],
      mistakes: [
        {
          wrong: 'Ngiya ku isikole.',
          right: 'Ngiya esikoleni.',
          whyAr: 'لتحديد المكان في الزولو مع الأماكن غير العاقلة نحوّل الاسم نفسه بالتركيب المكاني e-...-ini ولا نضع ku-.',
        },
        {
          wrong: 'Ngiya ekhayeni.',
          right: 'Ngiya ekhaya.',
          whyAr: 'كلمة ikhaya (البيت) من الكلمات الشاذة التي تأخذ e- فقط ولا تقبل -eni في النهاية.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الصيغة المكانية لكلمة amanzi (ماء) بمعنى "في الماء"؟',
          options: ['kumanzi', 'emanzini', 'emanzweni', 'amanzeni'],
          answerIndex: 1,
          explanationAr: 'نسقط a- التمهيدية ونبدأ بـ e-، وبما أن نهاية الاسم -i فتُصبح emanzini.',
        },
        {
          promptAr: 'ماذا تعني كلمة "etasini" أو "etafuleni"؟',
          options: ['بجانب الكتاب', 'على/في الطاولة', 'من الشخص', 'تحت الكرسي'],
          answerIndex: 1,
          explanationAr: 'من itafula (طاولة): e- + taful + -eni = في/على الطاولة.',
        },
      ],
    },
    {
      id: 'zu-a2-3',
      level: 'A2',
      titleAr: 'حرفا العطف والوسيلة (na- و nga-) والندغام الحروف',
      titleTarget: 'Izihlanganiso (na- "with/and") no-nga- ("by/about")',
      summaryAr:
        'يتصل الحرفان na- ("و/مع") و nga- ("بواسطة/عن") مباشرة ببداية الاسم التالي، وتُطبق قاعدة إدغام حروف العلة الصارمة في الزولو: a+i→e، a+u→o، a+a→a!',
      formulas: [
        { labelAr: 'قاعدة الإدغام الذهبية', pattern: 'a + i → e | a + u → o | a + a → a' },
      ],
      explanationAr: [
        'عند وضع na- قبل umfana (ولد): na + umfana تصبح nomfana (مع الولد)! وقبل inja (كلب): na + inja تصبح nenja (وكلب / مع الكلب)! وقبل amanzi (ماء): na + amanzi تصبح namanzi.',
        'تنطبق نفس القاعدة على nga- (بوسيلة/عن): nga + ibhasi = ngebhasi (بالحافلة)، nga + umkhumbi = ngomkhumbi (بالسفينة)، nga + imoto = ngemoto (بالسيارة).',
        'كما أن أداة الملكية "لـ" (wa-/ya-/sa-/la-) وأداة المكان العامة ku- (إلى عند الشخص) أو kwa- (عند دار فلان) تخضع لتفاعلات صوتية منظمة: ku + ubaba = kubaba.',
      ],
      table: {
        titleAr: 'جدول إدغام na- و nga- مع أوائل الأسماء',
        headers: ['أول الاسم', 'مع na- (و/مع)', 'مع nga- (بواسطة/عن)', 'مثال'],
        rows: [
          ['a- (abantu)', 'na- (nabantu)', 'nga- (ngabantu)', 'Ngihamba nabangani.'],
          ['i- (imoto)', 'ne- (nemoto)', 'nge- (ngemoto)', 'Ngihamba ngemoto.'],
          ['u- (umama)', 'no- (nomama)', 'ngo- (ngomama)', 'Ngikhuluma nomama.'],
        ],
      },
      examples: [
        { target: 'Ngihamba ngemoto ukuya emsebenzini.', ar: 'أذهب بالسيارة إلى العمل.' },
        { target: 'Siphuza itiye nobisi noshukela.', ar: 'نشرب الشاي مع الحليب والسكر.' },
        { target: 'Bakhuluma ngekusasa labo.', ar: 'يتحدثون عن مستقبلهم (ikusasa).' },
        { target: 'Sifunda isiZulu kanye nabafowethu.', ar: 'نتعلم الزولو مع إخوتنا.' },
      ],
      mistakes: [
        {
          wrong: 'Ngihamba nga imoto.',
          right: 'Ngihamba ngemoto.',
          whyAr: 'تتصل nga- بالاسم وجوباً وتُدغم a + i إلى e (ngemoto).',
        },
        {
          wrong: 'Ubaba na umama basekhaya.',
          right: 'Ubaba nomama basekhaya.',
          whyAr: 'a من na- تتحد مع u- من umama لتصبح o (nomama).',
        },
      ],
      quiz: [
        {
          promptAr: 'كيف ندمج "na + izinja" (مع الكلاب)؟',
          options: ['nainja', 'nozinja', 'nezinja', 'nazinja'],
          answerIndex: 2,
          explanationAr: 'a + i يتحولان إلى e according to الزولو: nezinja.',
        },
        {
          promptAr: 'ما الصيغة الصحيحة لـ "بواسطة الحافلة" (ibhasi)؟',
          options: ['ngabhasi', 'ngobhasi', 'ngebhasi', 'kubhasi'],
          answerIndex: 2,
          explanationAr: 'nga + ibhasi ← ngebhasi لأن a + i = e.',
        },
      ],
    },
    {
      id: 'zu-a2-4',
      level: 'A2',
      titleAr: 'سقوط حرف العلة التمهيدي في النداء والملكية السالبة (Drop of Augment)',
      titleTarget: 'Ukweqiwa kukaNkamisa Wokuqala (Augment Elision)',
      summaryAr:
        'يسقط حرف العلة التمهيدي (u/i/a) من أول الاسم في مواضع محددة جداً: النداء المباشر، وبعد أداة الإشارة التحديدي/النفي التام، وفي صيغ التعميم مثل "أيّ شخص/أيّ شيء".',
      formulas: [
        { labelAr: 'النداء', pattern: 'حذف الحرف الأول: umfana ← Mfana! | abantu ← Bantu! | umama ← Mama!' },
        { labelAr: 'النفي العام', pattern: 'فعل منفي + اسم منزوع الحرف الأول (لا يوجد أي...)' },
      ],
      explanationAr: [
        'عند مناداة شخص أو مجموعة بالزولو نحذف الحرف الأول فوراً: Sawubona mama (مرحباً يا أمي)، Sanibonani bafundi (مرحباً أيها الطلاب)، Mnumzane (يا سيدي).',
        'بعد النفي، إذا أردت أن تقول "لا أملك *أي* مال" تسقط الـ i- من imali فتصبح: Anginamali (ليس معي أي مال)؛ أما إذا تركت الحرف الأول فتحتاج لإدغام na+i إلى e للتعبير عن شيء معين.',
        'بعد أداة الاستفهام "أيّ" (-phi?) والعدد "جميع" أو كلمة nje يسقط الحرف التمهيدي أحياناً في بعض التراكيب المخصوصة مثل muphi umfundi / mfundi muphi؟',
      ],
      examples: [
        { target: 'Sanibonani bafundi, ninjani namhlanje?', ar: 'مرحباً أيها الطلاب، كيف حالكم اليوم؟' },
        { target: 'Anginasikhathi namhlanje.', ar: 'ليس لدي أي وقت اليوم (من isikhathi).' },
        { target: 'Akukho muntu lapha.', ar: 'لا يوجد أي شخص هنا (من umuntu).' },
        { target: 'We mfana, woza lapha!', ar: 'يا فتى، تعال إلى هنا!' },
      ],
      mistakes: [
        {
          wrong: 'Sanibonani abafundi! (مقبول أحياناً لكن الصواب الأدق في النداء حذف الحرف).',
          right: 'Sanibonani bafundi!',
          whyAr: 'القاعدة القياسية في النداء هي إسقاط حرف العلة التمهيدي (Augment) من أول الاسم.',
        },
        {
          wrong: 'Akukho umuntu.',
          right: 'Akukho muntu.',
          whyAr: 'العبارة الوجودية المنفية akukho (لا يوجد) تحذف الحرف الأول من الاسم المتبوع لإفادة الإطلاق.',
        },
      ],
      quiz: [
        {
          promptAr: 'كيف تنادي على "الأطفال" (abantwana) في الزولو؟',
          options: ['Abantwana!', 'Bantwana!', 'Zibantwana!', 'Ngabantwana!'],
          answerIndex: 1,
          explanationAr: 'في النداء نحذف حرف العلة التمهيدي (a-) فتصبح: Bantwana!',
        },
        {
          promptAr: 'ما الجملة الصحيحة لقول "لا أملك أي مال" (imali)؟',
          options: ['Anginamali.', 'Anginimali.', 'Anginemali.', 'Anginayo imali (ممكنة) أو الأولى أقصر'],
          answerIndex: 0,
          explanationAr: 'بعد النفي العام للملكية يسقط الحرف التمهيدي من imali لتندمج na + mali ← Anginamali.',
        },
      ],
    },
    {
      id: 'zu-a2-5',
      level: 'A2',
      titleAr: 'الأمر وصيغة المنصوب الطلبية (-e Subjunctive) والمضمر المدمج',
      titleTarget: 'Umphoqo Nesibanjalo Sokucela (Imperative & Subjunctive)',
      summaryAr:
        'يُصاغ الأمر في المفرد من الجذر مباشرة (وللأفعال أحادية المقطع بإضافة yi- في أولها)، بينما تُضاف -ni للجمع، وتُستخدم الصيغة المنصوبة المنتهية بـ -e للنهي والأفعال المتعاقبة.',
      formulas: [
        { labelAr: 'الأمر المباشر', pattern: 'المفرد: الجذر (أو yi- للأحادي مثل yidla!) | الجمع: الجذر + -ni (Fundani!)' },
        { labelAr: 'النهي والأمر المقرون بضمير مفعول', pattern: 'u- / ni- + -nga- + الجذر + -i (للنهي) | أو سابقة المفعول + الجذر + -e' },
      ],
      explanationAr: [
        'انتبه لقاعدة ذكية: الأفعال أحادية المقطع مثل dla (كل)، za (تعال)، ma (قف)، pha (أعطِ) لا تأتي وحدها في الأمر المفرد، بل تأخذ yi-: Yidla! (كل!)، Yima! (قف!)، وشذّت woza (تعال!).',
        'الأمر الشائع المتضمن ضمير مفعول مدمج يغير نهايته -a إلى -e وجوباً: Ngisize! (ساعدني!)، Mtshele! (أخبره!)، Basize! (ساعدهم!).',
        'النهي يأخذ الحرفين -nga- بعد سابقة الفاعل وتنتهي الكلمة بـ -i: Ungahambi! (لا تذهب!)، Ningakhulumi! (لا تتحدثوا!).',
      ],
      examples: [
        { target: 'Vula umnyango, sicela.', ar: 'افتح الباب، من فضلك.' },
        { target: 'Ngisize ngale ncwadi!', ar: 'ساعدني بهذا الكتاب!' },
        { target: 'Ungakhohlwa ukuvala ifasitela.', ar: 'لا تنسَ إغلاق النافذة.' },
        { target: 'Yidlani ukudla kwenu manjena!', ar: 'تناولوا طعامكم الآن!' },
      ],
      mistakes: [
        {
          wrong: 'Ngisiza! (ترك -a عند وجود ضمير مفعول مدمج في الأمر).',
          right: 'Ngisize!',
          whyAr: 'عند وجود سابقة مفعول به في فعل الأمر، تنقلب -a النهائية إلى -e (الصيغة المنصوبة).',
        },
        {
          wrong: 'Dla! (للمفرد من الفعل الأحادي dla).',
          right: 'Yidla!',
          whyAr: 'الأفعال أحادية المقطع تأخذ البادئة الصوتية yi- في الأمر المفرد لإكمال المقطعين.',
        },
      ],
      quiz: [
        {
          promptAr: 'كيف تقول بصيغة الأمر "ساعدنا!" (siza = يساعد)؟',
          options: ['Sisiza!', 'Sisize!', 'Usisiza!', 'Sisizani!'],
          answerIndex: 1,
          explanationAr: 'سابقة المفعول si- (نا) في صيغة الأمر تقلب النهاية -a إلى -e: Sisize!',
        },
        {
          promptAr: 'ما الجملة الصحيحة لنهي جماعة: "لا تدخلوا هنا" (ngena = يدخل)؟',
          options: ['Aningeni lapha.', 'Ningangeni lapha.', 'Ungangeni lapha.', 'Ningeni lapha.'],
          answerIndex: 1,
          explanationAr: 'النهي الجماعي يستخدم سابقة أنتم ni- + أداة النهي الجزمية -nga- + الجذر منتهياً بـ -i: Ningangeni lapha.',
        },
      ],
    },

    // ======================== B1 ========================
    {
      id: 'zu-b1-1',
      level: 'B1',
      titleAr: 'ضمائر المفعول المدمجة وتناغمها مع الأفعال (Object Concords)',
      titleTarget: 'Izivumelwano Zomenziwa (Object Concords)',
      summaryAr:
        'تُدرج سابقة المفعول به مباشرة قبل جذر الفعل داخل الكلمة، مما يتيح حذف المفعول الصريح أو توكيده. وفي الحاضر، وجود ضمير المفعول يسمح بظهور -ya- أو يقويه.',
      formulas: [
        { labelAr: 'البنية', pattern: 'سابقة الفاعل + (زمن/مؤكد -ya-) + سابقة المفعول + الجذر' },
      ],
      explanationAr: [
        'ضمائر المفعول الشخصية: -ngi- (ني)، -ku- (ك)، -m- (ه/ها المفرد البشري)، -si- (نا)، -ni- (كم)، -ba- (هم).',
        'لغير العاقل تطابق سابقة الفئة الاسمية تقريباً: -wu- (فئة 3)، -yi- (4/9)، -li- (5)، -wa- (6)، -si- (7)، -zi- (8/10).',
        'وللفعل الانعكاسي (نفسي/نفسه) نستخدم -zi- في نفس الموضع: Ngiyazibuka (أنظر إلى نفسي)، Uyazisiza (يساعد نفسه).',
      ],
      examples: [
        { target: 'Ngiyamthanda umngani wami.', ar: 'أنا أحب صديقي (توكيد بـ -m-).' },
        { target: 'Ngizokubonisa indlela.', ar: 'سأريك الطريق (-ku- + bonisa).' },
        { target: 'Izincwadi ngizifundile zonke.', ar: 'أما الكتب فقد قرأتها كلها (-zi-).' },
        { target: 'Bayazifundisa isiZulu ekhaya.', ar: 'يعلمون أنفسهم الزولو في البيت (-zi-).' },
      ],
      mistakes: [
        {
          wrong: 'Ngiyabona yena (خطأ في الفصحى إذا أُريد الضمير العادي).',
          right: 'Ngiyambona.',
          whyAr: 'في الزولو لا يُستعمل الضمير المنفصل yena كمفعول به إلا للتشديد الحصري؛ الأصل دمجه بـ -m-.',
        },
        {
          wrong: 'Ngiyikufuna incwadi.',
          right: 'Ngiyayifuna incwadi.',
          whyAr: 'فئة 9 المفردة (incwadi) تأخذ سابقة المفعول -yi- لا -ku-؛ ويكون ترتيب المقطع قبل الجذر.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "لقد أكلتُه (الخبز isinkwa = فئة 7)"؟',
          options: ['Ngikudlile.', 'Ngisidlile.', 'Ngiyidlile.', 'Ngizidlile.'],
          answerIndex: 1,
          explanationAr: 'الكلمة isinkwa من الفئة 7، وسابقة مفعولها هي -si-: Ngisidlile.',
        },
        {
          promptAr: 'ما معنى السابقة -zi- في الفعل "siyazihlonipha" (hlonipha = يحترم)؟',
          options: ['نحترمهم', 'نحترم أنفسنا', 'نحترمه', 'سنحترم'],
          answerIndex: 1,
          explanationAr: 'السابقة -zi- قبل الجذر تدل على الانعكاس (أنفسنا) تماماً مثل -ji- في السواحيلية.',
        },
      ],
    },
    {
      id: 'zu-b1-2',
      level: 'B1',
      titleAr: 'المبني للمجهول وظاهرة التليين الشفوي (Palatalization in Passive)',
      titleTarget: 'Impambosi Yokwenziwa (Passive Voice & Palatalization)',
      summaryAr:
        'يُصاغ المبني للمجهول في الزولو بإضافة -w- (أو -iw- للأفعال القصيرة)، وإذا احتوى جذر الفعل على صامت شفوي (b, bh, p, ph, m) فإنه ينقلب تلقائياً إلى صامت حنكي (tsh, j, sh, ny)!',
      formulas: [
        { labelAr: 'المجهول القياسي', pattern: 'الجذر + -wa (أو -iwa للأحادي المقطع)' },
        { labelAr: 'قانون التليين الشفوي', pattern: 'b → tsh | bh → j | p → tsh | ph → sh | m → ny | mp → ntsh' },
      ],
      explanationAr: [
        'التليين الشفوي (Palatalization) من أشهر ظواهر لغة الزولو الصوتية؛ يحدث في المجهول لأن العقل الصوتي يرفض التقاء الشفوي بـ w في الجذر: bamba (يمسك) ← banjwa (أُمسك)، thuma (يرسل) ← thunywa (أُرسل)، bopha (يربط) ← boshwa (رُبط)، hlaba (يطعن) ← hlatshwa.',
        'نُدخل الفاعل الحقيقي في جملة المبني للمجهول بإخضاعه لصيغة الرابط الخبري (ng-/y- حسب الفئة): Incwadi ibhalwe nguthisha (كُتبت الرسالة من قِبل المعلم).',
        'الفعل العادي الذي يخلو من صوامت شفوية (عدا المقطع الأول في بعض الحالات) يضيف -wa ببساطة: bona ← bonwa، funda ← fundwa.',
      ],
      table: {
        titleAr: 'جدول التغييرات الصوتية في المبني للمجهول',
        headers: ['الصامت الأصلي', 'التحول عند المجهول', 'الفعل النشط', 'المبني للمجهول'],
        rows: [
          ['b', 'tsh', 'sebenza / hlaba', 'hlatshwa (يُطعن)'],
          ['bh', 'j', 'bhala / gubha', 'bhalwa* / gujwa'],
          ['m', 'ny', 'thuma / luma', 'thunywa (يُرسل) / lunywa'],
          ['mb', 'nj', 'bamba / hamba', 'banjwa (يُمسك) / hanjwa'],
          ['ph', 'sh', 'bopha / khipha', 'boshwa (يُربط) / khishwa'],
        ],
      },
      examples: [
        { target: 'Isela libanjwe ngamaphoyisa.', ar: 'قُبض على اللص من قِبل الشرطة (bamba → banjwa).' },
        { target: 'Umfana uthunywe ngubaba esitolo.', ar: 'أُرسل الولد من قِبل أبي إلى المتجر (thuma → thunywa).' },
        { target: 'Ukudla kuphekiwe manje.', ar: 'طُبخ الطعام الآن (phekwa).' },
        { target: 'Leli dolobha laziwa emhlabeni wonke.', ar: 'هذه المدينة معروفة في العالم كله.' },
      ],
      mistakes: [
        {
          wrong: 'Ngithumwa ngumama.',
          right: 'Ngithunywa ngumama.',
          whyAr: 'الصامت m في الجذر thuma يجب أن ينقلب إلى ny قبل اللاحقة -wa (ثقيل لفظاً).',
        },
        {
          wrong: 'Incwadi ifundwa ngu-Maria — لكن ننسى التليين مع bamba ← bambwa.',
          right: 'Incwadi ifundwa nguMaria / Isela libanjwa...',
          whyAr: 'يجب تطبيق التليين الشفوي (mb → nj) وعدم ترك mbw في غير أول الكلمة.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما صيغة المبني للمجهول من الفعل luma (يعضّ)؟',
          options: ['lumwa', 'lunywa', 'lushwa', 'lumiwa'],
          answerIndex: 1,
          explanationAr: 'يتحول الصامت الشفوي m إلى ny قبل اللاحقة المجهولة -wa: lunywa.',
        },
        {
          promptAr: 'كيف ندخل كلمة "الكلب" (inja) كفاعل منفذ في جملة مجهولة "عُضّ الولد من قِبل الكلب"؟',
          options: ['nginja', 'yinja', 'kwinja', 'nenja'],
          answerIndex: 1,
          explanationAr: 'في الزولو يدخل الفاعل المنفذ في المجهول بصيغته الإسنادية (Copulative)، والمبدوء بـ i- يأخذ y-: yinja.',
        },
      ],
    },
    {
      id: 'zu-b1-3',
      level: 'B1',
      titleAr: 'امتدادات الفعل المشتقة (-ela التوجيهي، -isa السببي، -ana التبادلي)',
      titleTarget: 'Izimpambosi Zezenzo (-ela, -isa, -ana, -eka)',
      summaryAr:
        'تنوّع الزولو معاني الجذر الفعلي عبر لواحق نهاية قياسية: -ela (لأجل شخص أو نحو جهة)، -isa (جعل/مساعدة في الفعل)، -ana (التبادل المشترك)، و -eka/-akala (الحالة والقابلية).',
      formulas: [
        { labelAr: 'اللاحقة التوجيهية', pattern: 'الجذر + -ela (أو -elwa في المجهول)' },
        { labelAr: 'اللاحقة السببية', pattern: 'الجذر + -isa (يُفعل غيره / يساعده)' },
        { labelAr: 'اللاحقة التبادلية', pattern: 'الجذر + -ana (يتبادلان الفعل)' },
      ],
      explanationAr: [
        'اللاحقة -ela تقابل "لأجل" وتُغني عن حرف الجر: Ngimthengela incwadi (أشتري له كتاباً)، Ngikusebenzela (أعمل لديك/لأجلك). وعند دمجها مع استفهام -ni تصبح -elani (لماذا؟): Ukhalelani؟ (لماذا تبكي؟).',
        'اللاحقة -isa سببية ومعاونة: funda (يدرس) ← fundisa (يُدرّس)، bona (يرى) ← bonisa (يُري/يعرض)، hamba (يمشي) ← hambisa (يسرع/يقود/يوصل).',
        'اللاحقة -ana تبادلية: bona ← bonana (يتقابلان/يرى بعضهما بعضاً)، thanda ← thandana (يتحابان)، siza ← sizana (يتعاونان).',
      ],
      examples: [
        { target: 'Umama ubaphekela abantwana ukudla.', ar: 'تطبخ الأم الطعام للأطفال (phekela).' },
        { target: 'Uthisha ufundisa abafundi izibalo.', ar: 'يدرّس المعلم الطلاب الرياضيات (fundisa).' },
        { target: 'Siyazwana futhi siyasizana njalo.', ar: 'نحن متفاهمون ونتعاون دائماً (sizana).' },
        { target: 'Lo msebenzi uyenzeka kalula.', ar: 'هذا العمل قابل للتنفيذ بسهولة (-eka).' },
      ],
      mistakes: [
        {
          wrong: 'Uthisha ufunda abafundi.',
          right: 'Uthisha ufundisa abafundi.',
          whyAr: 'funda تعني يدرس بنفسه، أما يعلّم غيره فيجب زيادة السببية -isa: fundisa.',
        },
        {
          wrong: 'Ngihlangana umngani wami (نسيان حرف المرافقة مع الفعل التبادلي).',
          right: 'Ngihlangana nomngani wami.',
          whyAr: 'الأفعال التبادلية المنتهية بـ -ana إذا جاء فاعلها مفرداً تربط الطرف الآخر بحرف na- (nomngani).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما معنى السؤال "Usebenzelani lapha?"؟',
          options: ['أين تعمل هنا؟', 'لماذا تعمل هنا؟', 'متى تعمل هنا؟', 'مع من تعمل هنا؟'],
          answerIndex: 1,
          explanationAr: 'دمج اللاحقة التوجيهية -ela مع أداة الاستفهام -ni ينتج السؤال "لماذا؟": Usebenzelani?',
        },
        {
          promptAr: 'اختر الصيغة المشتقة التي تعني "يتشابهان / يتفقان في الرأي" أو "يرى بعضهما بعضاً" من bona:',
          options: ['bonela', 'bonisa', 'bonana', 'bonwa'],
          answerIndex: 2,
          explanationAr: 'اللاحقة -ana تصوغ الفعل التبادلي: bonana (يرى بعضهم بعضاً = يتقابلون).',
        },
      ],
    },
    {
      id: 'zu-b1-4',
      level: 'B1',
      titleAr: 'الجمل الموصولة وأدوات الإشارة الثلاث (Direct Relative & Demonstratives)',
      titleTarget: 'Izabizwana Zokukhomba NeziVumelwano Zesibaluli',
      summaryAr:
        'تمتلك الزولو ثلاثة مستويات من الإشارة لكل فئة (قريب، متوسط، بعيد: lo/lowo/lowaya)، وتبني الجملة الموصولة ("الذي") بإلصاق أداة الموصول a-/e-/o- أول الفعل.',
      formulas: [
        { labelAr: 'قريب / متوسط / بعيد (فئة 1)', pattern: 'lo (هذا) / lowo (ذاك) / lowaya (ذلك البعيد)' },
        { labelAr: 'الموصول المباشر', pattern: 'أداة موصول (a/e/o المدمجة بسابقة الفاعل) + الجذر' },
      ],
      explanationAr: [
        'أسماء الإشارة القريبة/المتوسطة/البعيدة شائعة يومياً: فئة 1 (umuntu) ← lo / lowo / lowaya، فئة 2 (abantu) ← laba / labo / labaya، فئة 7 (isitulo) ← lesi / leso / lesiya، فئة 9 (inja) ← le / leyo / leya.',
        'في الموصول الفاعلي المباشر ("الشخص الذي يقرأ")، يندمج الموصول a- مع سابقة الفاعل ليعطي صيغ الموصول: u- ← o- (umuntu ofundayo الشخص الذي يقرأ)، ba- ← aba- (abantu abafundayo)، si- ← esi-، i- ← e-.',
        'غالباً ما يُختم الفعل الموصول في النهاية بـ -yo إذا لم تأتِ بعده تكملة أو للتأكيد الصوتي: umfana ohambayo (الولد الذاهب)، incwadi engiyifundayo (الكتاب الذي أقرأه).',
      ],
      examples: [
        { target: 'Lo mfana ofunda kakhulu uphumelele.', ar: 'نجح هذا الولد الذي يدرس بجد.' },
        { target: 'Abantu abahlala kule ndawo banomusa.', ar: 'الأشخاص الذين يعيشون في هذه المنطقة لطفاء.' },
        { target: 'Incwadi engiyifundayo imnandi kakhulu.', ar: 'الكتاب الذي أقرأه ممتع جداً.' },
        { target: 'Lesi situlo esiphukile silungisiwe.', ar: 'أُصلح هذا الكرسي الذي انكسر.' },
      ],
      mistakes: [
        {
          wrong: 'Umfana uyafunda uphumelele.',
          right: 'Umfana ofundayo uphumelele.',
          whyAr: 'لربط صفة فعلية "الذي يدرس" نحول سابقة الفاعل إلى سابقة الموصول (o- لـ umfana) ونحذف -ya-.',
        },
        {
          wrong: 'Lesi incwadi.',
          right: 'Le ncwadi (أو Le yincwadi في الخبر).',
          whyAr: 'اسم الإشارة lesi يخص فئة 7 (isi-) بينما incwadi من فئة 9 فتأخذ le مع سقوط i- التمهيدية.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "البنت التي تكتب" (intombazane فئة 9 + bhala يكتب)؟',
          options: [
            'intombazane obhalayo',
            'intombazane ebhalayo',
            'intombazane abhalayo',
            'intombazane iyabhala',
          ],
          answerIndex: 1,
          explanationAr: 'الفئة 9 (intombazane) سابقتها i-، وعند إدغام الموصول a- + i- تصبح e-: ebhalayo.',
        },
        {
          promptAr: 'كيف نترجم "تلك البيوت البعيدة هناك" (izindlu فئة 10)؟',
          options: ['lezi zindlu', 'lezo zindlu', 'leziya zindlu', 'laba zindlu'],
          answerIndex: 2,
          explanationAr: 'المسافة البعيدة لفئة 10 (izi-) تأخذ اللاحقة -ya: leziya zindlu.',
        },
      ],
    },
    {
      id: 'zu-b1-5',
      level: 'B1',
      titleAr: 'جمل التمني والتسلسل والربط المنطقي (ukuthi, uma, ngoba, kodwa)',
      titleTarget: 'Izihlanganiso Zemisho (Subordinate Clauses & Subjunctive)',
      summaryAr:
        'تُربط الجمل المركبة في الزولو بأدوات مثل ukuthi (أنّ/كي)، uma (إذا/عندما)، ngoba (لأن)، kodwa (لكن). ويُتبع الفعل بعد أفعال الإرادة بـ ukuthi + الصيغة المنصوبة (-e) أو المصدر المبدوء بـ uku-.',
      formulas: [
        { labelAr: 'طلب من شخص آخر', pattern: 'فعل الإرادة (funa / cela / thanda) + ukuthi + فاعل + الجذر + -e' },
        { labelAr: 'الشرط الحاضر', pattern: 'uma + فاعل + الجذر (بالقصير دون -ya-) + جواب مستقبل (-zo-)' },
      ],
      explanationAr: [
        'الرابط ukuthi أصله مصدر "أن يقول"، ويؤدي وظائف ثلاثاً: نقل القول ("قال إن...") مع المضارع/الماضي العادي، والطلب والإرادة ("أريدك أن تأتي") مع المنصوب المنتهي بـ -e: Ngifuna ukuthi uze.',
        'بعد uma (إذا/عندما) أو nxa، نستخدم الصيغة القصيرة دون -ya-، أو صيغة الماضي التام المقتصرة: Uma efika (عندما يصل — لاحظ تحول u- الغائب إلى e- في صيغة التزامن/المشاركة!).',
        'نفي الصيغة المنصوبة بعد ukuthi يأخذ -nga- وينتهي بـ -i: Ngicela ukuthi ungakhulumi kakhulu (أرجو ألا تتحدث كثيراً).',
      ],
      examples: [
        { target: 'Uthisha ufuna ukuthi sibhale isivivinyo.', ar: 'يريد المعلم منا أن نكتب الامتحان.' },
        { target: 'Uma ufunda kanzima, uzophumelela.', ar: 'إذا درستَ بجد، فستنجح.' },
        { target: 'Akafikanga izolo ngoba wayegula.', ar: 'لم يحضر أمس لأنه كان مريضاً.' },
        { target: 'Ngicela ukuthi ungahambi manje.', ar: 'أرجو ألا تغادر الآن.' },
      ],
      mistakes: [
        {
          wrong: 'Ngifuna ukuthi uhamba manje.',
          right: 'Ngifuna ukuthi uhambe manje.',
          whyAr: 'في جملة الرغبة والطلب بعد ukuthi، يجب أن يتصرف الفعل الثاني بالمنصوب المنتهي بـ -e.',
        },
        {
          wrong: 'Uma uyafunda, uzophumelela.',
          right: 'Uma ufunda, uzophumelela.',
          whyAr: 'داخل الجملة الشرطية بعد uma تسقط -ya- حتماً وتبقى الصيغة القصيرة.',
        },
      ],
      quiz: [
        {
          promptAr: 'أكمل جملة الطلب: "Umama ucele ukuthi ____ indlu." (ننظف البيت — hlanza)',
          options: ['sihlanza', 'sihlanze', 'siyahlanza', 'sohlanza'],
          answerIndex: 1,
          explanationAr: 'بعد فعل الطلب cela + ukuthi يلزم تصريف الفعل بالمنصوب المنتهي بـ -e: sihlanze.',
        },
        {
          promptAr: 'ما الجملة الصحيحة لقول "إذا جاء، سأخبره" (fika)؟',
          options: ['Uma ufika, ngizomtshela.', 'Uma efika, ngizomtshela.', 'Uma uyafika, ngizomtshela.', 'Uma afika, ngizomtshela.'],
          answerIndex: 1,
          explanationAr: 'في صيغة الشرط/المشاركة للغائب المفرد البشري بعد uma تتحول سابقة الفاعل u- إلى e-: Uma efika.',
        },
      ],
    },

    // ======================== B2 ========================
    {
      id: 'zu-b2-1',
      level: 'B2',
      titleAr: 'الصيغة التشاركية والتزامنية (Participial Mood: e-, be-)',
      titleTarget: 'Isimo Esihambisanayo (Participial / Situative Mood)',
      summaryAr:
        'تُميّز الزولو الصيغة التشاركية (عند فعل حدثين معاً، أو بعد uma و lapho و ngoba، أو بعد أفعال مثل bona و fica) بتغيير سابقة الغائب المفرد u- إلى e- والجمع ba- إلى be- والجمع الفئوي a- إلى e-!',
      formulas: [
        { labelAr: 'تبدل السوابق في التزامن', pattern: 'u- (هو/هي) → e- | ba- (هم) → be- | a- (فئة 6) → e-' },
        { labelAr: 'النفي التزامني', pattern: 'سابقة التزامن + -nga- + الجذر + -i (مثال: engafundi وهو لا يدرس)' },
      ],
      explanationAr: [
        'هذا التحويل الصوتي الدقيق من أهم علامات الإتقان في لغة الزولو: Ngimbona ehamba (أراه وهو يمشي — e- لا u-)؛ Sibabone bedlala (رأيناهم وهم يلعبون — be- لا ba-).',
        'تظهر هذه الصيغة أيضاً وجوباً بعد الكلمة kade / belokhu (ما زال/أثناء) وفي الأزمنة المستمرة المركبة: Wayehamba (أصله wa + e-hamba).',
        'لاحظ أن نفي التزامن يأخذ -nga- و -i مثل المنصوب تماماً: Wahamba engashongo lutho (غادر دون أن يقول شيئاً — literally: وهو غير قائل شيئاً!).',
      ],
      examples: [
        { target: 'Ngamfica efunda incwadi.', ar: 'وجدتُه يقرأ كتاباً (efunda).' },
        { target: 'Abantwana bafike begijima esikoleni.', ar: 'وصل الأطفال راكضين إلى المدرسة (begijima).' },
        { target: 'Wahamba engavalelisanga.', ar: 'غادر دون أن يودع (engavalelisanga).' },
        { target: 'Lapho efika ekhaya, walala ngokushesha.', ar: 'عندما وصل إلى البيت، نام فوراً.' },
      ],
      mistakes: [
        {
          wrong: 'Ngimbona uyahamba.',
          right: 'Ngimbona ehamba.',
          whyAr: 'الحدث المتزامن مع فعل الإدراك (bona/zwa/fica) يفرض الصيغة التشاركية e- للمفرد و be- للجمع.',
        },
        {
          wrong: 'Wafika akakhulumi.',
          right: 'Wafika engakhulumi.',
          whyAr: 'الحال المنفي في الصيغة التشاركية يستخدم -nga- بعد e- (engakhulumi) لا أداة النفي الرئيسية aka-.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "وجدتُهم يأكلون" (fica + dla)?',
          options: ['Ngibafice bayadla.', 'Ngibafice bedla.', 'Ngibafice badla.', 'Ngibafice udla.'],
          answerIndex: 1,
          explanationAr: 'سابقة الجمع ba- تتحول في صيغة التزامن (Participial) إلى be-: bedla.',
        },
        {
          promptAr: 'ما معنى "Ngisebenza ngingaphezi"؟',
          options: ['أعمل وأنا متوقف', 'أعمل دون توقف', 'لن أعمل بعد الآن', 'كنت أعمل وحدي'],
          answerIndex: 1,
          explanationAr: 'ngi- + -nga- + phez-i في الحال التشاركي المنفي تعني "وأنا لا أتوقف = دون توقف".',
        },
      ],
    },
    {
      id: 'zu-b2-2',
      level: 'B2',
      titleAr: 'الأزمنة المركبة: الماضي المستمر والتام (Compound Tenses with ba)',
      titleTarget: 'Izikhathi Ezimbaxambili (Past Continuous & Pluperfect)',
      summaryAr:
        'تدمج الزولو الزمن الماضي للفعل المساعد ba (كان) مع الصيغة التشاركية للفعل الرئيسي في كلمة واحدة أو كلمتين لإنتاج الماضي المستمر ("كان يفعل") والماضي التام ("كان قد فعل").',
      formulas: [
        { labelAr: 'الماضي القريب المستمر', pattern: 'be- + سابقة التزامن + الجذر (مثال: bengihamba كنت أمشي / ubefunda كان يدرس)' },
        { labelAr: 'الماضي البعيد المستمر', pattern: 'سابقـة الماضي البعيد (nga/wa/sa/ba) + -ye- / -be- + تزامن' },
      ],
      explanationAr: [
        'الصيغ المدمجة للماضي القريب المستمر (اليوم/أمس): bengifunda (كنتُ أقرأ)، ubufunda (كنتَ تقرأ)، ubefunda (كان يقرأ — لاحظ e- للغائب!)، besifunda (كنا نقرأ)، bebefunda (كانوا يقرؤون).',
        'لصياغة الماضي التام القريب ("كان قد قرأ") نستخدم النهاية -ile/-e في الجزء الثاني: Bengikufundile (كنتُ قد قرأتُه)، Ubesefikile (كان قد وصل بالفعل).',
        'أما في الماضي البعيد فنستعمل صيغة waye- للغائب المفرد و bae- / babe- للجمع: Wayehamba (كان يمشي في وقت مضى)، Ngangisebenza (كنت أعمل قديماً — من nga + ngi).',
      ],
      table: {
        titleAr: 'مقارنة الماضي المستمر القريب والبعيد (فعل funda)',
        headers: ['الضمير', 'الماضي القريب المستمر', 'الماضي البعيد المستمر'],
        rows: [
          ['أنا (ngi-)', 'bengifunda', 'ngangifunda'],
          ['أنتَ (u-)', 'ubufunda', 'wawufunda'],
          ['هو/هي (u-)', 'ubefunda', 'wayefunda'],
          ['نحن (si-)', 'besifunda', 'sasifunda'],
          ['هم (ba-)', 'bebefunda', 'babefunda'],
        ],
      },
      examples: [
        { target: 'Izolo ngale nkathi bengisafunda.', ar: 'أمس في مثل هذا الوقت كنتُ ما زلت أدرس.' },
        { target: 'Ngesikhathi efika, besesihambile.', ar: 'عندما وصل، كنا قد غادرنا بالفعل (-se-).' },
        { target: 'Umfowethu wayehlala eThekwini ngaleso sikhathi.', ar: 'كان أخي يسكن في ديربان في ذلك الوقت (ماضٍ بعيد).' },
        { target: 'Bebengazi ukuthi umhlangano ushintshiwe.', ar: 'لم يكونوا يعلمون أن الاجتماع قد تغيّر.' },
      ],
      mistakes: [
        {
          wrong: 'Ubufunda (قاصداً الغائب المفرد "كان هو يدرس").',
          right: 'Ubefunda (أو wayefunda للماضي البعيد).',
          whyAr: 'ubufunda تخص المخاطب "أنتَ" (u-)، أما الغائب "هو/هي" فيأخذ e- ليصبح ubefunda.',
        },
        {
          wrong: 'Bengingafundi izolo (نسيان تغيير بنية النفي أحياناً عند التأكيد).',
          right: 'Bengingafundi izolo (صحيحة؛ لكن للماضي البعيد: ngangingafundi).',
          whyAr: 'انتبه لتفريق السوابق بين القريب (be-) والبعيد المكرر (nga-nga- / ba-be-).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الصيغة الصحيحة للماضي القريب المستمر "كانوا يعملون" (sebenza)؟',
          options: ['babesebenza', 'bebesebenza', 'ubasebenza', 'bayasebenza'],
          answerIndex: 1,
          explanationAr: 'للقريب نبدأ بـ be- + سابقة التزامن للجمع be-: bebesebenza (أما babesebenza فللبعيد).',
        },
        {
          promptAr: 'ماذا تعني الكلمة "Wayehlala"؟',
          options: ['هو يسكن الآن', 'كان يسكن في ماضٍ بعيد', 'سيسكن غداً', 'لم يسكن أبداً'],
          answerIndex: 1,
          explanationAr: 'waye- هو اختصار wa- (ماضي بعيد) + ye- (غائب تشاركي) ليدل على الاستمرار في الماضي البعيد.',
        },
      ],
    },
    {
      id: 'zu-b2-3',
      level: 'B2',
      titleAr: 'الموصول غير المباشر وتوابعه مع حروف الجر والملكية',
      titleTarget: 'Izibaluli Ezingaqondile (Indirect Relative Clauses)',
      summaryAr:
        'عندما يعود الموصول على مفعول به، أو مكان، أو مالك ("الكتاب الذي قرأتُه"، "البيت الذي أعيش فيه")، يسبق الموصولُ فاعلَ الجملة الفرعية وينتهي الفعل بـ -yo أو بعبارة ربط تعود على الاسم.',
      formulas: [
        { labelAr: 'المفعول الموصول', pattern: 'الاسم الموصوف + أداة موصول (a/e/o بحسب الموصوف لا الفاعل!) + الفاعل + (مفعول الموصوف) + الجذر + (-yo)' },
        { labelAr: 'المكان الموصول', pattern: 'الاسم + الموصول + الفاعل + الجذر + kuyo / kulo / kuwo (أو -khona)' },
      ],
      explanationAr: [
        'انتبه لحرف الموصول الذي يأتي في أول الفعل الفرعي: يشتق لونه الصوتي من *الاسم الموصوف* وليس من الفاعل! مثال: Incwadi (فئة 9 ← e-) + engi-yi-funda-yo (الكتاب الذي أقرأه أنا).',
        'مثال مع فاعل غائب مفرد: Umuntu engimbonayo (الشخص الذي أراه — الموصول e- لمطابقة engi؟ لا بل o- للفئة 1 عندما يسبق: o-ngi-m-bona-yo، وبعض اللهجات e- للفاعل إذا غُلب؟ القاعدة الفصيحة الدقيقة: أداة الموصول تطابق *الموصوف*، فـ umuntu يأخذ o-: umuntu engimbonayo ← الموصول لـ ngi هو e- إذا سبق الفاعل: en-gi-m-bona-yo! نعم، في الموصول غير المباشر في الزولو الفصحى تُحسم أداة الموصول بالفاعل الثاني عند المتكلم/المخاطب فتأخذ e- (engi-, esi-, eni-, o- لمخاطب u-، a- لـ ba-/ka-).',
        'للتدقيق القياسي: umuntu engimbonayo (الذي أراه)، umuntu ombonayo (الذي تراه)، umuntu ambonayo (الذي يراه هو — لاحظ تحول الغائب إلى a-!).',
      ],
      examples: [
        { target: 'Isinkwa engisidlayo simnandi.', ar: 'الخبز الذي آكله لذيذ.' },
        { target: 'Umfana uthisha ambizayo ufikile.', ar: 'وصل الولد الذي يناديه المعلم.' },
        { target: 'Indlu engihlala kuyo inkulu.', ar: 'البيت الذي أسكن فيه كبير.' },
        { target: 'Izinto abazithengile zibiza kakhulu.', ar: 'الأشياء التي اشتروها غالية جداً.' },
      ],
      mistakes: [
        {
          wrong: 'Umfana uthisha umbizayo.',
          right: 'Umfana uthisha ambizayo.',
          whyAr: 'في الموصول غير المباشر حين يكون الفاعل الفرعي غائباً مفرداً (uthisha)، تصبح السابِقة الموصولة a- لا u-.',
        },
        {
          wrong: 'Indlu engihlala imnandi (نسيان الإشارة للمكان في الموصول).',
          right: 'Indlu engihlala kuyo inhle.',
          whyAr: 'عندما يكون الموصوف مكاناً للحدث يجب إلحاق الضمير المكاني العائد (kuyo لـ indlu، kuwo لـ umuzi).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "الرسالة التي كتبَها هو" (incwadi + bhala)؟',
          options: [
            'incwadi uyibhalile',
            'incwadi ayibhalile',
            'incwadi eyibhalile',
            'incwadi abayibhalile',
          ],
          answerIndex: 1,
          explanationAr: 'الفاعل هو الغائب المفرد (هو) في صلة غير مباشرة، فيأخذ الموصول a- مع ضمير المفعول -yi- لـ incwadi: ayibhalile.',
        },
        {
          promptAr: 'أكمل: "Isitolo engisebenza ____ sisedolobheni." (المتجر الذي أعمل *فيه*)',
          options: ['kuyo', 'kuso', 'kubo', 'kulo'],
          answerIndex: 1,
          explanationAr: 'الكلمة isitolo من الفئة 7 (si-)، فيعود عليها الضمير الختامي kuso.',
        },
      ],
    },
    {
      id: 'zu-b2-4',
      level: 'B2',
      titleAr: 'المقاطع الزمنية الدقيقة: -se- ("بالفعل/الآن") و -sa- ("ما زال") و -ka- ("بعد")',
      titleTarget: 'Izimpawu Zokuqhuba: -se-, -sa-, -ka-',
      summaryAr:
        'تُدرج الزولو ثلاثة مقاطع جانبية صغيرة داخل الفعل لتحدد بدقة حالة الحدث في اللحظة: -se- ("أصبح بالفعل")، و -sa- ("لا يزال")، و -ka- في النفي ("لم يفعل بعد").',
      formulas: [
        { labelAr: 'الحالة المتحققة الآن (already)', pattern: 'se- + سابقة التزامن + الجذر (مثال: sengifundile، usefikile)' },
        { labelAr: 'الاستمرارية (still)', pattern: 'سابقة الفاعل + -sa- + الجذر' },
        { labelAr: 'النفي المؤجل (not yet)', pattern: 'a- + سابقة الفاعل + -ka- + الجذر + -i' },
      ],
      explanationAr: [
        'انتبه للفرق بين النفي التام النهائي والنفي المعلق بـ -ka-: Angimbonanga (لم أره مطلقاً)، مقابل Angikamboni (لم أره بعد — وما زال مجيئه متوقعاً!).',
        'المقطع -sa- يدل على بقاء الحال كما هو: Ngisasebenza (ما زلت أعمل)، Basakhona (ما زالوا موجودين). ونفيه يعطي معنى "لم يعد": Angisasebenzi (لم أعد أعمل).',
        'المقطع se- يتصدر الكلمة قبل سابقة الفاعل التشاركية ويُشير إلى نقطة تحول ("الآن/بالفعل"): Sengiyabona (الآن صرتُ أرى)، Sesihamba (ها قد ذهبنا / حان رحيلنا).',
      ],
      examples: [
        { target: 'Sengiqedile ukubhala incwadi.', ar: 'لقد انتهيتُ بالفعل من كتابة الرسالة.' },
        { target: 'Ugogo usaphila eMgungundlovu.', ar: 'ما زالت جدتي تعيش في بيترماريتسبورغ.' },
        { target: 'Abafundi abakafiki ekilasini.', ar: 'لم يصل الطلاب إلى الصف بعد.' },
        { target: 'Angisathandi ukuhlala lapha.', ar: 'لم أعد أحب البقاء هنا.' },
      ],
      mistakes: [
        {
          wrong: 'Angifiki namanje (بدلاً من المقطع الدقيق).',
          right: 'Angikafiki.',
          whyAr: 'للتعبير عن "لم أصل بعد" المقطع الفصيح المخصص هو -ka- داخل النفي.',
        },
        {
          wrong: 'Ngisefundile.',
          right: 'Sengifundile.',
          whyAr: 'علامة التحقق الفعلي se- تأتي في صدارة الكلمة قبل سابقة الفاعل، بعكس -sa- و -ka- اللتين تأتيان بعدها.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما معنى جملة "Akakadli"?',
          options: ['أكل بالفعل', 'ما زال يأكل', 'لم يأكل بعد', 'لم يعد يأكل'],
          answerIndex: 2,
          explanationAr: 'تركيبة النفي a-ka- + المقطع -ka- + -dl-i تفيد "لم يفعل بعد": لم يأكل بعد.',
        },
        {
          promptAr: 'كيف تقول "لم يعد يسكن هنا" (hlala = يسكن)؟',
          options: ['Akahlali lapha.', 'Akakahlali lapha.', 'Akasahlali lapha.', 'Usehlala lapha.'],
          answerIndex: 2,
          explanationAr: 'إدخال -sa- داخل فعل منفي يحول المعنى من "ما زال" إلى "لم يعد": akasahlali.',
        },
      ],
    },
    {
      id: 'zu-b2-5',
      level: 'B2',
      titleAr: 'التوكيد بالأفعال المساعدة والصفات المطلقة (-ke, -vele, -phinde, -nele)',
      titleTarget: 'Izinsizasenzo (Deficient / Auxiliary Verbs)',
      summaryAr:
        'تستخدم الزولو مجموعة كبيرة من الأفعال المساعدة الناقصة المتبوعة بالمنصوب أو التزامني أو المصدر لإضافة ظلال معنوية فائقة الدقة مثل "يحدث أحياناً"، "منذ فترة"، "يكرر مرة أخرى"، و"بمجرد أن".',
      formulas: [
        { labelAr: 'تركيب الفعل المساعد', pattern: 'سابقة الفاعل + الفعل الناقص (-ke / -phinde / -fike / -ze) + الفعل الرئيسي (منصوباً -e أو تزامنياً)' },
      ],
      explanationAr: [
        'الفعل الناقص -ke (من kwe) مع المنصوب يعبر عن التجربة السابقة أو التكرار أحياناً ("قد سبق / أحياناً"): Wake waya eKapa? (هل سبق أن ذهبتَ إلى كيب تاون؟).',
        'الفعل -phinde مع المنصوب يعبر عن "مرة أخرى": Ungaphinde ukwenze lokho! (لا تفعل ذلك مجدداً!)، Ngizophinde ngikubone (سأراك مجدداً).',
        'الفعل -mane / -vele يعني "فقط / تلقائياً"، بينما -cishe يعني "كاد أن": Ngicishe ngawa (كدتُ أسقط!).',
      ],
      examples: [
        { target: 'Uke uzwe umculo wakudala?', ar: 'هل تستمع أحياناً للموسيقى القديمة؟' },
        { target: 'Ngicishe ngaphuthelwa yibhasi ekuseni.', ar: 'كدتُ أفقد الحافلة في الصباح.' },
        { target: 'Ngicela uphinde uchaze leli phuzu.', ar: 'أرجو أن تعيد شرح هذه النقطة.' },
        { target: 'Wafike wahlala phansi ngokushesha.', ar: 'بمجرد وصوله، جلس فوراً.' },
      ],
      mistakes: [
        {
          wrong: 'Ngiphinde ngiyabuya.',
          right: 'Ngiphinde ngibuye (أو Ngizophinde ngibuye).',
          whyAr: 'الفعل الرئيسي التالي للفعل الناقص -phinde يأتي بالصيغة المنصوبة (-e) لا بالحاضر الطويل (-ya-).',
        },
        {
          wrong: 'Ngicishe ukuwa (استخدام المصدر بدل التتابع الفعلي).',
          right: 'Ngicishe ngawa.',
          whyAr: 'الفعل المساعد -cishe (كاد أن) يتبعه الفعل الرئيسي مصرفاً في الماضي (ngawa) أو المنصوب المتصل.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما معنى الفعل المساعد "-cishe" في "Umntwana ucishe wawela emanzini"؟',
          options: ['الطفل يسبح غالباً', 'كاد الطفل أن يسقط في الماء', 'لن يسقط الطفل', 'سقط الطفل مراراً'],
          answerIndex: 1,
          explanationAr: '-cishe يعبر عن المقاربة والنجاة بصعوبة ("كاد أن").',
        },
        {
          promptAr: 'أي جملة تستخدم -phinde (يعود/يكرر) بصياغة سليمة؟',
          options: ['Uzophinde uyafika.', 'Uzophinde afike.', 'Uzophinde ukufika.', 'Uyaphinde ufika.'],
          answerIndex: 1,
          explanationAr: 'بعد المستقبل -phinde يأتي الفعل الرئيسي بصيغة المنصوب للغائب: afike.',
        },
      ],
    },

    // ======================== C1 ========================
    {
      id: 'zu-c1-1',
      level: 'C1',
      titleAr: 'الشرط الافتراضي غير المتحقق (Past Conditional: be-...-zo- / ngabe)',
      titleTarget: 'Imisho Yezimo Ezingenzekanga (Unreal Conditionals)',
      summaryAr:
        'للتعبير عن الندم أو الافتراض المستحيل ("لو كنتَ قد درستَ، لكنتَ قد نجحتَ")، تجمع الزولو في جواب الشرط بين الماضي المساعد (be-/nga-) ومقطع المستقبل (-zo-/-yo-) أو تستخدم أداة الاستنتاج ngabe.',
      formulas: [
        { labelAr: 'الشرط غير الواقع', pattern: 'ukuba / uma + ماضٍ (أو ماضٍ مستمر) ← ngabe / bengizo- + الجذر' },
      ],
      explanationAr: [
        'كلمة ukuba أو aluba أو uma في صدر الشرط متبوعة بزمن ماضٍ (مثل ukuba ubukhona = لو كنتَ حاضراً) تفتح شرطاً افتراضياً.',
        'في جواب الشرط، التركيب الصرفي العبقري الذي يقابل "would have" هو جمع سابقة الماضي المستمر مع المستقبل: bengizokwenza (كنتُ سأفعل)، ubuzophumelela (كنتَ ستنجح)، ubezosiza (كان سيساعد)، besizohamba (كنا سنغادر).',
        'كما يمكن استخدام كلمة ngabe (لكان) قبل الماضي أو الصيغة نفسها للتيسير والتوكيد في النصوص التحريرية.',
      ],
      examples: [
        { target: 'Ukuba benginemali, bengizothenga leyo ndlu.', ar: 'لو كان معي مال، لاشتريتُ ذلك البيت.' },
        { target: 'Uma ubufike kusenesikhathi, ubuzomfica umphathi.', ar: 'لو وصلتَ مبكراً، لوجدتَ المدير.' },
        { target: 'Ukuba akangisizanga, ngabe angiphumelelanga.', ar: 'لولا أنه ساعدني، لما نجحتُ.' },
        { target: 'Aluba sasazi, sasingeke size lapha.', ar: 'لو كنا نعلم، لما أتينا إلى هنا.' },
      ],
      mistakes: [
        {
          wrong: 'Uma benginemali, ngizothenga indlu.',
          right: 'Ukuba benginemali, bengizothenga indlu.',
          whyAr: 'الشرط التخييلي الماضي يفرض وجود الماضي المركب (be-...-zo-) أو ngabe في الجواب لا المستقبل المباشر ngizo-.',
        },
        {
          wrong: 'Ubeyozoya (تكرار -zo- مرتين).',
          right: 'Ubezohamba (أو Ubezoya).',
          whyAr: 'جذر الفعل يأتي مباشرة بعد علامة المستقبل في التركيب المركب be-...-zo-.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما المعنى الدقيق لـ "Besizobuya izolo"؟',
          options: ['سنعود غداً', 'عدنا أمس وانتهينا', 'كنا سنعود أمس (ولكننا لم نعد)', 'ما زلنا نعود'],
          answerIndex: 2,
          explanationAr: 'جمع الماضي (besi-) مع المستقبل (-zo-) يخلق صيغة الافتراض غير المتحقق ("كنا سنفعل").',
        },
        {
          promptAr: 'أي أداة تستهل غالباً الشرط المستحيل الماضي في الفصحى؟',
          options: ['ngoba', 'ukuba / aluba', 'kodwa', 'kanti'],
          answerIndex: 1,
          explanationAr: 'ukuba أو aluba تفتحان الشرط غير المتحقق بمعنى "لو أن".',
        },
      ],
    },
    {
      id: 'zu-c1-2',
      level: 'C1',
      titleAr: 'لغة الاحترام النسوي والتقليدي (Isihlonipho) والمصطلحات المجازية (Izifenqo)',
      titleTarget: 'Ulimi Lwenhlonipho (Hlonipha) Nezifenqo',
      summaryAr:
        'تنفرد ثقافة الزولو بلغة التوقير (Hlonipha)، وهو نظام لغوي واجتماعي يستبدل فيه المتحدث كلمات معينة تحوي مقاطع أسماء الكبار أو الملكية بمرادفات مهذبة وبدائل صوتية أو تعبيرات غير مباشرة.',
      formulas: [
        { labelAr: 'المباشرة vs التوقير', pattern: 'استخدام الجمع الاحترامي (-ni / nina) أو الألفاظ الموقِّرة والمبني للمجهول غير المباشر' },
      ],
      explanationAr: [
        'رغم انحسار الاستبدال الفردي لمقاطع الكلمات في المدن الحديثة، تظل قواعد التوقير النحوية حية جداً: تجنب الإشارة المباشرة المتحدية للكبار، واستخدام صيغ مثل ukudlula emhlabeni (العبور من الدنيا = الوفاة بدلاً من fa مات)، و ukubeletha / ukuzibopha.',
        'في المخاطبة المهذبة يُستخدم لقب الأسرة أو الاحترام مع سقوط الأوغمنت مثل Baba, Mama, Gogo, Mnumzane، وفي كثير من الأساليب الرسمية تُصاغ الطلبات بصيغة المبني للمجهول أو الاقتراح الجماعي (Masihambe هيا بنا، Kuyacelwa يُرجى).',
        'كذلك يكثر في البلاغة الراقية توظيف الكلمات الإدراكية الصامتة (Ideophones / Izifanekisozwi) مثل: thule du! (صمتاً تاماً)، mnyama bhuqe (أسود حالك)، mhlophe qwa (أبيض ناصع).',
      ],
      examples: [
        { target: 'Inkosi ikhothame ngonyaka odlule.', ar: 'انحنى الملك / رحل عن الدنيا العام الماضي (أسلوب توقير ملكي بدلاً من fa).' },
        { target: 'Indlu imhlophe qwa, ihlanzekile.', ar: 'البيت أبيض ناصع تماماً ونظيف (ideophone: qwa).' },
        { target: 'Kuthule du ehlathini ebusuku.', ar: 'ساد سكون مطبق في الغابة ليلاً (ideophone: du).' },
        { target: 'Ngicela uxolo baba, ngiphazamise isikhathi sakho.', ar: 'أرجو المعذرة يا والدي/سيدي، لقد أزعجتُ وقتك.' },
      ],
      mistakes: [
        {
          wrong: 'Ubaba ufile (قد يبدو جافاً في السياق العائلي الرسمي).',
          right: 'Ubaba usishiyile / udlulile emhlabeni.',
          whyAr: 'تجنب الألفاظ القاسية باستخدام التلطيف (ukushiywa / ukudlula) هو صميم التوقير في لغة الزولو.',
        },
        {
          wrong: 'Kumnyama qwa.',
          right: 'Kumnyama bhuqe (أو tshu).',
          whyAr: 'لكل صفة صوتية في الزولو "لفظ إيحائي" (Ideophone) خاص بها؛ qwa للبياض فقط، و bhuqe/tshu للسواد الحالك.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الوظيفة البلاغية للكلمة "du" في "kuthule du"؟',
          options: [
            'أداة نفي ماضية',
            'وصف إيحائي صوتي (Ideophone) يشدد على السكون المطلق',
            'ضمير عائد على الفئة 14',
            'حرف جر للمكان',
          ],
          answerIndex: 1,
          explanationAr: 'Izifanekisozwi (الأوصاف الإيحائية) كلمات أحادية قصيرة تبالغ في تصوير اللون أو الصوت أو الحالة.',
        },
        {
          promptAr: 'ماذا يعني تعبير "ukudlula emhlabeni" في السياق المهذب؟',
          options: ['السفر حول العالم', 'الانتقال إلى مدينة أخرى', 'الوفاة / الرحيل بلطف واحترام', 'بناء منزل جديد'],
          answerIndex: 2,
          explanationAr: 'أسلوب التلطيف الاحترامي يتفادى كلمة fa (مات) مع البشر ويستعيض عنها بـ "العبور من الدنيا".',
        },
      ],
    },
    {
      id: 'zu-c1-3',
      level: 'C1',
      titleAr: 'تصريف الفئات المجردة والمصدرية (Ubu- Class 14 & Uku- Class 15)',
      titleTarget: 'Isigaba se-14 (Ubu-) nese-15 (Uku-)',
      summaryAr:
        'تُحوّل الفئة 14 (ubu-) الصفات والأسماء إلى مفاهيم مجردة لا تُجمع ("إنسانية"، "جمال"، "طفولة") بسابقة bu-، بينما تضم الفئة 15 (uku-) كل المصادر الفعلية بوصفها أسماءً كاملة بسابقة ku-.',
      formulas: [
        { labelAr: 'توليد المفاهيم المجردة', pattern: 'ubu- + جذر اسم/صفة ← سابقة الفعل والصفة: bu-' },
        { labelAr: 'المصدر كاسم فاعل/مفعول', pattern: 'uku- + جذر الفعل ← سابقة الفعل والصفة: ku-' },
      ],
      explanationAr: [
        'الأسماء المجردة في الفئة 14 أساس الفكر الزولوي: ubuntu (الإنسانية — من umuntu)، ubuhle (الجمال — من -hle)، ububi (الشر/القبح)، ubudala (العُمر/القدم)، ubuqotho (الأمانة/الاستقامة).',
        'إذا جاء الجذر مبدوءاً بعلة مثل -azi أو -ehla، يحدث تقصير: utshwala (مشروب مخمر تقليدي، شاذ مع tshw)، uboya (صوف).',
        'الفئة 15 (المصدر كاسم) تأخذ ku- دائماً: Ukufunda kwakho kukuhle (دراستك جيدة)، Ukuhamba nokubona kufundisa umuntu (السفر والرؤية يعلّمان الإنسان).',
      ],
      examples: [
        { target: 'Ubuntu bungumgogodla wesizwe sethu.', ar: 'الإنسانية (Ubuntu) هي العمود الفقري لأمتنا.' },
        { target: 'Ukukhuluma kakhulu kwakhe kungicasulile.', ar: 'أزعجني حديثُه الكثير (المصدر كفاعل).' },
        { target: 'Ubuhle bendalo buyamangalisa.', ar: 'جمال الطبيعة مذهل (bu-).' },
        { target: 'Ukuphepha kwabantu kuza kuqala.', ar: 'تأتي سلامة الناس أولاً (ku-).' },
      ],
      mistakes: [
        {
          wrong: 'Ubuntu iyinto enhle (أو uyinto enhle).',
          right: 'Ubuntu buyinto enhle.',
          whyAr: 'الفئة 14 (ubu-) سابقتها الفعلية bu- حتى لو كانت نهايتها -u.',
        },
        {
          wrong: 'Ukufunda isiZulu ilula.',
          right: 'Ukufunda isiZulu kulula.',
          whyAr: 'الفاعل هو المصدر (ukufunda) من الفئة 15، لذا سابقة الخبر والصفة هي ku- لا i-.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما المفهوم المجرد المشتق من الصفة -qotho (أمين/مستقيم)؟',
          options: ['isiqotho', 'ubuqotho', 'amaqotho', 'ukuqotho'],
          answerIndex: 1,
          explanationAr: 'السابقة ubu- هي المولّدة للأسماء المعنوية المجردة: ubuqotho (الاستقامة).',
        },
        {
          promptAr: 'أكمل: "Ukubhala kwayo le ncwadi ____ mnandi." (كتابة هذا الكتاب ممتعة)',
          options: ['ku-', 'bu-', 'yi-', 'li-'],
          answerIndex: 0,
          explanationAr: 'الفاعل مصدري (ukubhala — فئة 15) فتطابقه السابقة ku-: kumnandi.',
        },
      ],
    },
    {
      id: 'zu-c1-4',
      level: 'C1',
      titleAr: 'التصريف الكلي مع الامتدادات المركبة والانعكاس (-isisa, -elela, -akala)',
      titleTarget: 'Izimpambosi Eziphindiwe (Intensive & Complex Verbal Extensions)',
      summaryAr:
        'تضاعف الزولو بعض اللواحق أو تركّب لاحقتين معاً لتنتج دقة بالغة: -isisa (فعل الشيء بإتقان شديد)، -elela (فعل تام مسترسل)، و -akala (وقوع الحدث أو قابليته التامة).',
      formulas: [
        { labelAr: 'التوكيد والإتقان', pattern: 'الجذر + -isisa (مثال: bhekisisa دقّق النظر؛ lalelisisa أنصت بعمق)' },
        { labelAr: 'التركيب المزدوج', pattern: 'الجذر + سبب (-isa) + توجيه (-ela) + مجهول (-wa) (مثال: boniselwa)' },
      ],
      explanationAr: [
        'اللاحقة المشددة -isisa (تكرير السببية مرتين) تعني "بعمق وبعناية فائقة": bheka (ينظر) ← bhekisisa (يفحص بدقة)، buza (يسأل) ← buzisisa (يستجوب/يدقق بالسؤال)، qonda (يفهم) ← qondisisa (يستوعب تماماً).',
        'اللاحقة -akala تفيد الظهور والوقوع الحتمي: bona (يرى) ← bonakala (يبدو/يظهر بوضوح)، zwa (يسمع) ← zwakala (يُسمع/يبدو)، thola ← tholakala (يتوفر/يُعثر عليه).',
        'في الترتيب الداخلي (CAUS-APPL-RECIP-PASS)، دائماً يأتي المجهول -wa في الخاتمة بعد التليين الشفوي إن وجد.',
      ],
      examples: [
        { target: 'Lalelisisa kahle uma uthisha ekhuluma.', ar: 'أنصتْ بتركيز عميق عندما يتحدث المعلم.' },
        { target: 'Lolu daba ludinga ukucwaningisiswa.', ar: 'تتطلب هذه المسألة بحثاً وتمحيصاً دقيقاً.' },
        { target: 'Amanzi ahlanzekile atholakala kule ndawo.', ar: 'المياه النظيفة متوفرة في هذه المنطقة.' },
        { target: 'Inkinga isixazululekile ngokuphelele.', ar: 'لقد حُلّت المشكلة بالكامل.' },
      ],
      mistakes: [
        {
          wrong: 'Bona bakhulumelela izimali (خلط المعاني).',
          right: 'Baxoxisana ngezimali (تفاوضوا/تبادلوا النقاش).',
          whyAr: 'لاحقة -isisa للتدقيق والعمق، أما التفاعل التفاوضي بين طرفين فيأخذ -isana.',
        },
        {
          wrong: 'Kuzwawa kahle.',
          right: 'Kuyazwakala kahle.',
          whyAr: 'للتعبير عن "يُسمع / واضح للسمع" الفعل القياسي المستقر هو zwakala لا zwawa.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الفرق بين "ukufunda" و "ukufundisisa"؟',
          options: [
            'الأولى يدرس والثانية يدرّس قليلاً',
            'الثانية تعني الدراسة المتعمقة والفحص الدقيق لكل تفصيل',
            'الثانية صيغة أمر جمع',
            'الثانية نفي قاطع',
          ],
          answerIndex: 1,
          explanationAr: 'المقطع المكرر -isisa يضفي دلالة المبالغة في الإتقان والعمق.',
        },
        {
          promptAr: 'ما الفعل الذي يعني "متوفر / يمكن الحصول عليه" من thola (يجد)؟',
          options: ['tholela', 'tholakala', 'tholana', 'tholisisa'],
          answerIndex: 1,
          explanationAr: 'tholakala (بلاحقة -akala) هو الفعل القياسي للتعبير عن التوافر والإمكان.',
        },
      ],
    },
    {
      id: 'zu-c1-5',
      level: 'C1',
      titleAr: 'المقارنة والتدرج والترجيح (kune-, kunalokho, ngangokuthi)',
      titleTarget: 'Ukuqhathanisa Nokulinganisa (Comparatives & Clauses of Degree)',
      summaryAr:
        'تتم المقارنة في الزولو بحرف التفضيل kuna- ("مقارنة بـ"، يدغم مع الأسماء مثل na-)، أو بالفعلين dlula / phambili، بينما تتيح أدوات مثل kangangokuthi ("لدرجة أن") و nakuba ("على الرغم من") بناء نصوص تحليلية مترابطة.',
      formulas: [
        { labelAr: 'المقارنة (أكثر من)', pattern: 'صفة/فعل + kun(a)- + الطرف الثاني (kuna + i→kune / kuna + u→kuno)' },
        { labelAr: 'التساوي (بقدر)', pattern: 'njenga- / nganga- + الاسم (مثال: mude ngangami طويل مثلي)' },
      ],
      explanationAr: [
        'ينطبق قانون الإدغام الصوتي نفسه على kuna-: kuna + umfowethu = kunomfowethu (أكثر من أخي)، kuna + izolo = kunezolo (أكثر من أمس)، kuna + wena = kunawe (أكثر منك).',
        'لاحظ استعمال nganga- للتساوي في القياس والحجم (بقدر)، و njenga- للتشابه النوعي (مثل): Uhlakaniphe njengoyise (هو ذكي مثل أبيه)، Inhliziyo yakhe inkulu ngangolwandle (قلبه كبير بحجم البحر).',
        'روابط التناقض والنتيجة الرفيعة: nakuba / noma (مع أن/رغم)، kanti (بينما/في حين أن)، kangangokuthi / ngakho-ke (لذلك/ومن ثَم).',
      ],
      examples: [
        { target: 'IGoli likhulu kuneTheku.', ar: 'جوهانسبرغ أكبر من ديربان (kuna + iTheku = kuneTheku).' },
        { target: 'Usebenza kanzima kunabo bonke abanye.', ar: 'يعمل بجد أكثر من الجميع.' },
        { target: 'Nakuba kwakuna imvula, abantu beza ngobuningi.', ar: 'على الرغم من هطول المطر، حضر الناس بكثافة.' },
        { target: 'Wajabula kangangokuthi wahluleka nokukhuluma.', ar: 'فرح لدرجة أنه عجز حتى عن الكلام.' },
      ],
      mistakes: [
        {
          wrong: 'Lesi situlo sikhulu kuna lesiya (تناسق ضعيف في غياب ربط الإدغام عند التقاء الاسم).',
          right: 'Lesi situlo sikhulu kunalesiya.',
          whyAr: 'تتصل أداة المقارنة kuna- باسم الإشارة أو الاسم الذي يليها في كلمة واحدة.',
        },
        {
          wrong: 'Mude nganga mina.',
          right: 'Mude ngangami.',
          whyAr: 'الضمائر الشخصية بعد nganga- و njenga- و kuna- تأخذ صيغة الساق الضميرية المدمجة (-mi, -we, -ye, -thi, -ni, -bo).',
        },
      ],
      quiz: [
        {
          promptAr: 'كيف ندمج "kuna + umama" (أكثر من أمي)؟',
          options: ['kunamama', 'kunemama', 'kunomama', 'kunoumama'],
          answerIndex: 2,
          explanationAr: 'a من kuna- مع u- من umama تندمج في o لتعطي: kunomama.',
        },
        {
          promptAr: 'ما الجملة المعبرة عن "ذكي مثلك تماماً"؟',
          options: ['Uhlakaniphe njengawena.', 'Uhlakaniphe njengawe.', 'Uhlakaniphe kunawe.', 'Uhlakaniphe ngowe.'],
          answerIndex: 1,
          explanationAr: 'الضمير المتصل بـ njenga- للمخاطب هو -we (njengawe = مثلك)، أما kunawe فتعني "أكثر منك".',
        },
      ],
    },

    // ======================== C2 ========================
    {
      id: 'zu-c2-1',
      level: 'C2',
      titleAr: 'التصغير والتكبير والتحول الدلالي (-ana / -kazi)',
      titleTarget: 'Izinciphiso Nezikhuliso (Diminutives & Augmentatives)',
      summaryAr:
        'تُصغّر الزولو الأسماء والصفات باللاحقة -ana (مع إمكان حدوث تليين شفوي وحنكي داخل جذر الكلمة!) وتكبرها أو تؤنثها باللاحقة -kazi دون تغيير فئة الاسم الأساسية.',
      formulas: [
        { labelAr: 'التصغير', pattern: 'الاسم/الصفة + -ana (أو -anyana للتصغير اللطيف، مع تليين السواكن الأخيرة)' },
        { labelAr: 'التكبير / التأنيث الحيواني', pattern: 'الاسم + -kazi (مثال: itshekazi صخرة هائلة؛ inkosikazi سيدة)' },
      ],
      explanationAr: [
        'تحدث تغييرات صوتية بارعة قبل اللاحقة -ana: إذا انتهى الاسم بـ b/p/ph/m تنقلب كما في المجهول (intaba جبل ← intatshana جُبيل؛ incwadi ← incwajana؛ inkomo بقرة ← inkonyana عجل)، كما تتبدل l/d/t أحياناً (umfula نهر ← umfudlana جديل؛ umfana ← umfanyana).',
        'تصغير الصفات يعطي دلالة "إلى حد ما / قليلاً": mncane (صغير) ← mncanyana (صغير جداً)، bomvu (أحمر) ← bonjana (ضارب للحمرة).',
        'اللاحقة -kazi تضخم الشيء غير الحي أو تدل على الأنثى في الحيوانات والمناصب: umthakathi / itshe ← itshekazi (صخرة عملاقة)، imbuzi ← imbuzikazi (عنزة أنثى)، induna ← indunakazi.',
      ],
      examples: [
        { target: 'Umfanyana udlala ngasemfuleni.', ar: 'الصبي الصغير يلعب بجانب النهر.' },
        { target: 'Ngisebenzise incwajana ukubhala amanothi.', ar: 'استخدمتُ كُتيباً صغيراً لكتابة الملاحظات.' },
        { target: 'Kukhona intatshana enhle ngemuva kwendlu.', ar: 'ثمة تلّ جميل (جُبيل) خلف البيت.' },
        { target: 'Inkosikazi yomuzi ihambele umhlangano.', ar: 'سيدة البيت حضرت الاجتماع.' },
      ],
      mistakes: [
        {
          wrong: 'intabana (إهمال التليين الصوتي في التصغير).',
          right: 'intatshana.',
          whyAr: 'قبل اللاحقة -ana تتلين الشفوية كما في المبني للمجهول (b → tsh).',
        },
        {
          wrong: 'umfana-kazi (استعمال -kazi للتكبير الشخصي بدل التقدير أو التأنيث).',
          right: 'isikhondlakhondla somfana / indodakazi (ابنة).',
          whyAr: 'تُخصص -kazi غالباً لتأنيث الحيوانات والأدوار (indoda رجل / indodakazi ابنة، inkosi / inkosikazi) ولتضخيم الأشياء الجامدة مثل itshekazi.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما تصغير كلمة umlomo (فم) إلى "فُوَيْه / فتحة صغيرة"؟',
          options: ['umlomwana', 'umlonyana', 'umlomokazi', 'isimomana'],
          answerIndex: 1,
          explanationAr: 'يتلين الصامت الشفوي m قبل -ana إلى ny: umlonyana.',
        },
        {
          promptAr: 'ما دلالة اللاحقة في كلمة "imvula-kazi" أو "itshekazi"؟',
          options: [
            'تصغير الكلمة للتحبب',
            'تضخيم الشيء وتعظيمه (صخرة هائلة / مطر غزير)',
            'الجمع غير العاقل',
            'المصدر المجرد',
          ],
          answerIndex: 1,
          explanationAr: 'اللاحقة -kazi مع الجمادات والظواهر تفيد التعظيم والتكبير.',
        },
      ],
    },
    {
      id: 'zu-c2-2',
      level: 'C2',
      titleAr: 'التقديم التوكيدي والتموضع الخطابي (Clefting & Left Dislocation with yilokho / nguye)',
      titleTarget: 'Ukugcizelela Nemisho Ehlukaniswayo (Focus & Cleft Constructions)',
      summaryAr:
        'في الخطابة الزولوية والقصة التقليدية، يُقدَّم العنصر المُركَّز عليه بصيغته الإسنادية (Copulative: nguye / yilokho / yilapho)، متبوعاً بجملة موصولة تكشف الخبر بتأثير بلاغي حاسم.',
      formulas: [
        { labelAr: 'تركيب البؤرة (Cleft)', pattern: 'الخبر الإسنادي المؤكد (nguye / yilo / yithi / yikho) + الفعل الموصول (o- / e- / a-)' },
      ],
      explanationAr: [
        'الصيغة الإسنادية للضمائر المنفصلة: yimi (أنا بالذات)، nguwe (أنت بالذات)، nguye (هو بالذات)، yithi (نحن بالذات)، yini (أنتم بالذات)، yibo (هم بالذات).',
        'عندما تقول: Nguye owakhuluma emhlanganweni (هو بعينه الذي تحدث في الاجتماع)، فإنك تقطع الشك حول هوية المتحدث.',
        'للتركيز على السبب أو المكان أو الزمان نستخدم: Yikho lokho okwangenza ngafika (لهذا السبب تحديداً أتيتُ)، Yilapho abahlala khona (هنا بالذات حيث يقيمون).',
      ],
      examples: [
        { target: 'Yimi engizokwenza lo msebenzi.', ar: 'أنا بالذات من سيقوم بهذا العمل.' },
        { target: 'Nguwe owangisiza ngesikhathi sobunzima.', ar: 'أنتَ تحديداً من ساعدني في وقت الشدة.' },
        { target: 'Yikho okungangijabulisi.', ar: 'هذا بعينه ما لا يُسعدني.' },
        { target: 'Yilapho-ke esiqala khona ingxoxo yethu.', ar: 'ومن هنا تحديداً نبدأ نقاشنا.' },
      ],
      mistakes: [
        {
          wrong: 'Mina ngizokwenza (توكيد عادي لا يبلغ درجة الحصر المطلق للـ Cleft).',
          right: 'Yimi engizokwenza.',
          whyAr: 'لتحقيق الحصر الحقيقي ("أنا دون سواي من سيفعل") نستخدم الصيغة الإسنادية yimi متبوعة بالموصول engi-.',
        },
        {
          wrong: 'Ngubona abafikile.',
          right: 'Yibo abafikile.',
          whyAr: 'الضمير bona بصيغته الإسنادية الموكدة هو yibo (وللمتكلم yimi، ولنحن yithi) لا ngubona.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما التركيب الدقيق لعبارة "هم بالذات الذين قرروا" (quma = يقرر)؟',
          options: ['Bona banqumile.', 'Yibo abanqumile.', 'Ngubona banquma.', 'Abantu yibo.'],
          answerIndex: 1,
          explanationAr: 'yibo (هم بالذات) يتبعه الفعل الموصول للجمع البشري aba-: Yibo abanqumile.',
        },
        {
          promptAr: 'ما دلالة عبارة "Yikho-ke..." في ختام فقرة تحليلية؟',
          options: [
            'على العكس تماماً',
            'ولهذا السبب تحديداً / من ثَمّ (توكيد النتيجة)',
            'ربما في المستقبل',
            'على نحو مفاجئ',
          ],
          answerIndex: 1,
          explanationAr: 'yikho-ke ("وهذا بعينه السبب...") هي أداة الاستنتاج والتوكيد الكلاسيكية في الزولو.',
        },
      ],
    },
    {
      id: 'zu-c2-3',
      level: 'C2',
      titleAr: 'النداء الشعري والأمثال التراثية (Izaga) والبلاغة النغونية (Izibongo)',
      titleTarget: 'Izaga NeziBongo (Proverbs & Praise Poetry Syntax)',
      summaryAr:
        'في أمثال الزولو (Izaga) وقصائد المديح التراثية (Izibongo)، تتكثف اللغة بحذف الأوغمنت والأفعال المساعدة، واستخدام صيغ الموصول الموجزة والماضي البعيد المنسوب للمجهول والتصوير المكثف.',
      formulas: [
        { labelAr: 'إيجاز الأمثال', pattern: 'فعل موصول مختصر بلا اسم (مثل: Akukho mfula ongenamfula) + جناس أو مقابلة' },
      ],
      explanationAr: [
        'شاهد الأمثال الكلاسيكية كيف تختزل جملة طويلة في ثلاث كلمات: Inxeba lendoda alihlekwa (جرح الرجل لا يُضحك عليه = لا تشمت بمصاب غيرك)، Umuntu ngumuntu ngabantu (الإنسان إنسان بالناس — جوهر فلسفة أوبونتو).',
        'كثيراً ما تُفتتح الأمثال بـ Akukho... (لا يوجد...) مع صفة موصولة منفية على بنية o-nga-n(a)- ("الذي لا يملك"): Akukho qili lazikhotha emhlane (لا يوجد ماكر يلعق ظهر نفسه).',
        'في شعر المدح (Izibongo)، تُبنى أسماء المديح المركبة (Compound Praise Names) من فعل + مفعول مثل: uShaka kaSenzangakhona — uDlungwane woMbelebele (أسماء بطولية مركبة من الأفعال).',
      ],
      examples: [
        { target: 'Umuntu ngumuntu ngabantu.', ar: 'الإنسان إنسان بالآخرين (فلسفة التكافل الإفريقية).' },
        { target: 'Ikhotha eyikhothayo.', ar: 'الحيوان يلعق من يلعقه (من يصنع معروفاً يُقابَل بالمعروف).' },
        { target: 'Isisu somhambi asingakanani, singangophonjwana lwembuzi.', ar: 'بطن المسافر ليس كبيراً، إنه بقدر قرن ماعز صغير (أكرم الضيف).' },
        { target: 'Injobo ithungelwa ebandla.', ar: 'الرداء يُخاط في ساحة المجلس (تعلم الحكمة من مجلس الكبار).' },
      ],
      mistakes: [
        {
          wrong: 'Umuntu ungomunye umuntu ngabantu (تغيير الصيغة المأثورة).',
          right: 'Umuntu ngumuntu ngabantu.',
          whyAr: 'تعتمد الأمثال الزولوية على التكثيف الإيقاعي للرابط الإسنادي ng- (ngumuntu) وحرف السببية ng- (ngabantu).',
        },
        {
          wrong: 'Akukho umuntu ongenamsebenzi (ترك حرف العلة في نفي المثل).',
          right: 'Akukho muntu ongenamsebenzi.',
          whyAr: 'النفي التعميمي في الأمثال يفرض سقوط حرف العلة التمهيدي في الموصوف (muntu) وفي المملوك المنفي (msebenzi).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما دلالة البنية "ongena-" في الأمثال مثل "umfula ongenamazi"؟',
          options: [
            'الذي يدخل إلى المكان',
            'الذي لا يحتوي على / بلا (موصول + نفي + ملكية na)',
            'الذي سينمو كثيراً',
            'الذي يسبح فيه',
          ],
          answerIndex: 1,
          explanationAr: 'o- (موصول) + -nga- (نفي) + na- (يمتلك) = "الذي لا يملك / الخالي من".',
        },
        {
          promptAr: 'ما المقصود بالمعنى الاجتماعي للمثل "Inxeba lendoda alihlekwa"؟',
          options: [
            'علاج الجروح صعب',
            'لا يسخر المرء من محنة أو ضعف أخيه الإنسان',
            'الرجال لا يشتكون',
            'الضحك في العمل ممنوع',
          ],
          answerIndex: 1,
          explanationAr: 'المثل يحث على التضامن وعدم الشماتة بآلام الآخرين.',
        },
      ],
    },
    {
      id: 'zu-c2-4',
      level: 'C2',
      titleAr: 'التصريف المزدوج والتنقل الزماني المتلاحق (Past Narrative -a- + Consecutive)',
      titleTarget: 'Ulandelano Lwezenzo (Subjunctive & Narrative Sequence)',
      summaryAr:
        'في السرد القصصي الطويل في الزولو، يُصاغ الفعل الأول في الماضي البعيد أو القريب، ثم تتلاحق الأفعال التالية بصيغة "التتابع" المنصوبة أو السردية لتفادي تكرار الجمل المستقلة الرتيبة.',
      formulas: [
        { labelAr: 'سرد الماضي المتتابع', pattern: 'فعل أول ماضٍ بعيد (wa-) ← أفعال تالية بـ wa- + الجذر أو سابقة مضارع + -e' },
        { labelAr: 'المستقبل المتتابع', pattern: 'فعل مستقبل (-zo-) ← الأفعال التالية بالمنصوب (سابقة فاعل + الجذر + -e)' },
      ],
      explanationAr: [
        'انتبه لفرق الزمن عند تتابع الأفعال: في المستقبل أو الأمر نقوم بالفعل الأول بصيغة المستقبل (-zo-) أو الأمر، وكل فعل تالٍ ننسقه بالمنصوب (-e) دون إعادة -zo-: Ngizovuka ngigeze ngihambe (سأستيقظ ثم أغتسل ثم أذهب)!',
        'أما في السرد الماضي بالماضي البعيد: كل الأفعال تأخذ السابقة الممدودة (wa-/nga-/ba-) أو تدخل عليها أداة التتابع -se- لتسريع الحدث: Wavuka, wageza, wathatha izincwadi wahamba.',
        'وللحدث السلبي المتتالي في الماضي والمستقبل ندرج النفي التشاركي أو المنفي بالصيغة المناسبة: ...kodwa akabuyanga / angabuyi.',
      ],
      examples: [
        { target: 'Kusasa ngizovuka ekuseni, ngilungise ukudla bese ngiya emsebenzini.', ar: 'غداً سأستيقظ مبكراً، ثم أجهز الطعام، ثم أذهب إلى العمل.' },
        { target: 'Indoda yavuka, yathatha umkhonto wayo, yaphuma ngomnyango.', ar: 'نهض الرجل، فأخذ رمحه، ثم خرج من الباب.' },
        { target: 'Bafika balungisa indawo, bapheka, badla ngenjabulo.', ar: 'وصلوا وجهزوا المكان وطبخوا وأكلوا بسعادة.' },
        { target: 'Ngiyohamba ngibone abazali bami ngiphinde ngibuye.', ar: 'سأسافر لأرى والديّ ثم أعود مجدداً.' },
      ],
      mistakes: [
        {
          wrong: 'Ngizovuka ngizogeza ngizohamba (تكرار ركيك للمستقبل).',
          right: 'Ngizovuka ngigeze ngihambe.',
          whyAr: 'الأفعال المعطوفة المتتابعة بعد فعل مستقبل تأخذ صيغة المنصوب القصير المنتهي بـ -e دون تكرار -zo-.',
        },
        {
          wrong: 'Ngiyeza futhi ngibona wena.',
          right: 'Ngiyeza ngizokubona (أو ngikubone).',
          whyAr: 'الزولو تفضل ربط الغرض أو التتابع بصيغة المنصوب المتصلة بدلاً من عطف مضارعين بـ futhi في السرد الحركي.',
        },
      ],
      quiz: [
        {
          promptAr: 'أكمل سلسلة المستقبل: "Sizofika, sithenge amathikithi, bese ____." (ثم ندخل — ngena)',
          options: ['singene / singena (بعد bese)', 'sizongena', 'sangena', 'angene'],
          answerIndex: 0,
          explanationAr: 'الحدث التابع المباشر بدون bese هو singene (منصوب)، وبعد bese تأخذ الصيغة التشاركية أو المنصوبة.',
        },
        {
          promptAr: 'ماذا نسمي صيغة الفعل "ngihambe" في "Ngizovuka ngihambe"؟',
          options: ['الماضي القريب', 'الصيغة المنصوبة المتتابعة (Subjunctive Consecutive)', 'المبني للمجهول', 'التوكيد التام'],
          answerIndex: 1,
          explanationAr: 'المنصوب ذو النهاية -e هو الأداة القياسية لتنسيق الأفعال التالية بعد مستقبل أو أمر.',
        },
      ],
    },
    {
      id: 'zu-c2-5',
      level: 'C2',
      titleAr: 'الحروف الظرفية الخالصة والاصطلاحات القانونية والصحفية (Ngaso sonke, ngokwe-, ngokuba)',
      titleTarget: 'Ulimi Lwezindaba Nemibhalo Esemthethweni (Formal & Journalistic Syntax)',
      summaryAr:
        'تعتمد النصوص الصحفية والدستورية في جنوب إفريقيا على تراكيب مصدرية مركبة تبدأ بـ ngoku- ("بـ / وفقاً لـ / عن طريق")، و ngaphandle koku- ("من دون أن")، ومطابقة التعميم (-nke / -dwa).',
      formulas: [
        { labelAr: 'الحال الرسمي والمصدري', pattern: 'ngo- (من nga) + ku- (مصدر) + الجذر (مثال: ngokusemthethweni رسمياً، ngokuphumelela بنجاح)' },
        { labelAr: 'التعميم والحصرية', pattern: 'سابقة الفئة + -nke (كل) / -dwa (وحدي/فقط)' },
      ],
      explanationAr: [
        'المركب ngoku- يحوّل أي فعل أو صفة إلى حال دقيق في التقارير الرسمية: ngokukhethekile (بصورة خاصة)، ngokuzenzakalelayo (تلقائياً)، ngokusobala (بوضوح جلي)، ngokwesiko (وفقاً للتقاليد).',
        'لتطبيق التعميم ("كل/جميع") نطابق -nke مع الفئة الاسمية: abantu bonke (كل الناس)، izincwadi zonke (كل الكتب)، izwe lonke (البلاد كلها)، isikhathi sonke (طوال الوقت).',
        'وللحصرية ("وحده / فقط") نطابق -dwa: ngedwa (وحدي)، wedwa (وحدك)، yedwa (وحده)، sodwa (وحدنا)، bodwa (وحدهم)، zodwa (فقط لغير العاقل الجمع).',
      ],
      examples: [
        { target: 'Uhulumeni umemezele umthetho omusha ngokusemthethweni.', ar: 'أعلنت الحكومة القانون الجديد رسمياً.' },
        { target: 'Ngaphandle kokungabaza, lezi zinguquko zizoletha intuthuko.', ar: 'من دون أدنى شك، ستجلب هذه التغييرات تطوراً.' },
        { target: 'Abafundi bonke bahambile, kwasala mina ngedwa.', ar: 'غادر الطلاب كلهم، وبقيتُ أنا وحدي.' },
        { target: 'Ngokwombiko wakamuva, umnotho ukhule ngokuphawulekayo.', ar: 'وفقاً للتقرير الأخير، نما الاقتصاد بشكل ملحوظ.' },
      ],
      mistakes: [
        {
          wrong: 'Ngihlala wedwa (استعمال wedwa لضمير أنا).',
          right: 'Ngihlala ngedwa.',
          whyAr: 'أداة الحصرية تتصرف بحسب الشخص: للمتكلم أنا نستخدم ngedwa، وللمخاطب والمفرد الغائب نستخدم wedwa / yedwa.',
        },
        {
          wrong: 'Izincwadi bonke zilapha.',
          right: 'Izincwadi zonke zilapha.',
          whyAr: 'تتغير سابقة -nke لتطابق فئة الاسم: الفئة 10 (izincwadi) تأخذ zonke لا bonke.',
        },
      ],
      quiz: [
        {
          promptAr: 'كيف تقول "المدرسة بأكملها" (isikole فئة 7)؟',
          options: ['isikole yonke', 'isikole lonke', 'isikole sonke', 'isikole bonke'],
          answerIndex: 2,
          explanationAr: 'الفئة 7 (si-) تطابق اللاحقة -nke فتصبح sonke.',
        },
        {
          promptAr: 'ما معنى التعبير الرسمي "ngaphandle kokungabaza"؟',
          options: ['مع الكثير من الخوف', 'من دون شك / بلا ريب', 'بواسطة المجلس', 'بسبب الظروف'],
          answerIndex: 1,
          explanationAr: 'ngaphandle kwa- (بدون) + ukungabaza (الشك) = بلا شك.',
        },
      ],
    },
  ],
};
