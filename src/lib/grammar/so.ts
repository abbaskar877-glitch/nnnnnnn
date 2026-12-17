import type { LanguageGrammarCurriculum } from './types';

export const SO_GRAMMAR: LanguageGrammarCurriculum = {
  lang: 'so',
  nameAr: 'الصومالية',
  nativeName: 'Soomaali',
  flag: '🇸🇴',
  dir: 'ltr',
  overviewAr:
    'اللغة الصومالية لغة كوشية شرق إفريقية غنية بالتنغيم والموسيقى الشعرية، وتُكتب بالأبجدية اللاتينية. أبرز خصائصها النحوية وجود أدوات تركيز إجبارية في كل جملة خبرية (waa / baa / ayaa / waxaa)، والتصريف الدقيق للجنس والجمع مع ظاهرة "انعكاس الجنس" في الجمع، إضافةً إلى مجموعة الضمائر وحروف الجر القبلية المدمجة.',
  rules: [
    // ======================== A1 ========================
    {
      id: 'so-a1-1',
      level: 'A1',
      titleAr: 'أداة التركيز الإجبارية (waa) وفعل الكينونة (yahay)',
      titleTarget: 'Qodobka Xoojinta (waa) iyo Falka "yahay"',
      summaryAr:
        'في الصومالية، لا تُبنى الجملة الخبرية المثبتة بدون أداة تركيز! الأداة waa تركز على الفعل أو الخبر ("هو كذا")، بينما يتغير فعل الكينونة (yahay) في نهاية الجملة بحسب الفاعل.',
      formulas: [
        { labelAr: 'الجملة الاسمية الخبرية', pattern: '(الفاعل) + waa + الصفة/الاسم + (فعل الكينونة yahay)' },
        { labelAr: 'الجملة الفعلية الخبرية', pattern: '(الفاعل) + waa + الضمير المتصل (aan/aad/uu/ay/...) + الفعل' },
      ],
      explanationAr: [
        'الضمائر المنفصلة للتوكيد هي: aniga (أنا)، adiga (أنت)، isaga (هو)، iyada (هي)، innaga/annaga (نحن)، idinka (أنتم)، iyaga (هم).',
        'في الغائب المفرد عند التعريف البسيط باسم صريح كثيراً ما يُكتفى بـ waa دون تكرار yahay: Cali waa macallin (علي معلم)، لكن مع الضمائر أو للتوكيد والصفات نستخدم yahay: Waa arday (إنه طالب) أو Anigu arday baan ahay (أنا طالب).',
        'عند وجود الضمير الاختصاري الفعلي: aan (أنا)، aad (أنت)، uu (هو)، ay (هي/هم)، aynu/aanu (نحن)، aydin (أنتم) يتبع هذا الضميرُ الأداةَ waa غالباً في جملة الفعل.',
      ],
      table: {
        titleAr: 'تصريف فعل الكينونة yahay في الزمن الحاضر',
        headers: ['الضمير', 'الاختصار', 'فعل الكينونة', 'مثال'],
        rows: [
          ['أنا (aniga)', 'aan', 'ahay', 'Waxaan ahay macallin. / Anigu macallin baan ahay.'],
          ['أنت (adiga)', 'aad', 'tahay', 'Adigu arday baad tahay.'],
          ['هو (isaga)', 'uu', 'yahay', 'Isagu waa dhakhtar.'],
          ['هي (iyada)', 'ay', 'tahay', 'Iyadu waa macallimad.'],
          ['نحن (annaga)', 'aan', 'nahay', 'Waxaan nahay saaxiibbo.'],
          ['أنتم (idinka)', 'aad', 'tihiin', 'Idinku macallimiin baad tihiin.'],
          ['هم (iyaga)', 'ay', 'yihiin', 'Iyagu waa arday.'],
        ],
      },
      examples: [
        { target: 'Anigu waxaan ahay arday.', ar: 'أنا طالب.' },
        { target: 'Cali waa macallin wanaagsan.', ar: 'علي معلم جيد.' },
        { target: 'Gurigu waa weyn yahay.', ar: 'البيت كبير.', noteAr: 'الصفة تسبق فعل الكينونة yahay بعد waa' },
        { target: 'Iyadu way faraxsan tahay.', ar: 'هي سعيدة (waa + ay → way).' },
      ],
      mistakes: [
        {
          wrong: 'Cali macallin (ترك الجملة بلا أداة تركيز waa أو baa).',
          right: 'Cali waa macallin.',
          whyAr: 'الجملة الخبرية التامة في الصومالية لا تصح أبداً دون إحدى أدوات التركيز (waa / baa / ayaa / waxaa).',
        },
        {
          wrong: 'Iyadu waa macallimad yahay.',
          right: 'Iyadu waa macallimad (أو Iyadu waa macallimad tahay).',
          whyAr: 'للمؤنث المفرد نستخدم الصيغة tahay لا yahay.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما أداة التركيز الناقصة في جملة: "Gurigu ____ cusub yahay" (البيت جديد)؟',
          options: ['ma', 'waa', 'la', 'ka'],
          answerIndex: 1,
          explanationAr: 'لتركيز الجملة الخبرية الوصفية نضع أداة الخبر waa قبل الصفة.',
        },
        {
          promptAr: 'ما تصريف فعل الكينونة مع ضمير "نحن" (annaga)؟',
          options: ['ahay', 'yahay', 'nahay', 'tihiin'],
          answerIndex: 2,
          explanationAr: 'تصريف فعل الكينونة لضمير المتكلمين "نحن" هو nahay.',
        },
      ],
    },
    {
      id: 'so-a1-2',
      level: 'A1',
      titleAr: 'التعريف اللاحق (-ka / -ta) والجنس النحوي في الأسماء',
      titleTarget: 'Qodobbada Qeexidda (-ka / -ta) iyo Lab iyo Dheddig',
      summaryAr:
        'تنقسم الأسماء الصومالية إلى مذكر ومؤنث. وتلتصق أداة التعريف ("الـ") بنهاية الاسم لا بدايته: -ka (للمذكر) مع تنوعاتها (-ga / -ha / -a)، و -ta (للمؤنث) مع تنوعاتها (-da / -sha).',
      formulas: [
        { labelAr: 'المذكر المعرف', pattern: 'الاسم المذكر + -ka / -ga / -ha / -a' },
        { labelAr: 'المؤنث المعرف', pattern: 'الاسم المؤنث + -ta / -da / -sha' },
      ],
      explanationAr: [
        'التحولات الصوتية في المذكر (-ka): يبقى -ka بعد معظم السواكن (buug ← buugga بضعف g أو nin ← ninka الرجل)؛ يتحول إلى -ga بعد (g, c, h, q, w, y) وبعض الحالات مثل guri ← guriga (البيت)؛ يتحول إلى -ha بعد العلات غير المشددة مثل aabbe ← aabbaha (الأب).',
        'التحولات الصوتية في المؤنث (-ta): يبقى -ta بعد السواكن مثل naag ← naagta (المرأة)، gabadh ← gabadha (الفتاة بعد d/dh/x/kh/c/h تتحول إلى -da)؛ وبقاعدة صوتية جميلة أي كلمة مؤنثة تنتهي بـ -l تندمج (l + t → sh) لتصبح -sha: meel (مكان) ← meesha (المكان)!',
        'النكرة لا تحمل أي لاحقة، والمحدد بـ "-kii / -tii" يدل على معرفة سابقة أو ماضٍ قريب في السرد.',
      ],
      table: {
        titleAr: 'تحولات أداة التعريف اللاحقة في الصومالية',
        headers: ['الجنس', 'اللاحقة', 'شرط النهاية', 'مثال نكرة ← معرفة'],
        rows: [
          ['مذكر', '-ka', 'نهاية ساكنة قياسية', 'nin (رجل) ← ninka'],
          ['مذكر', '-ga', 'بعد g, y, w وبعض العلات', 'guri (بيت) ← guriga / buug ← buugga'],
          ['مذكر', '-ha', 'بعد علة e/o/a', 'aabbe (أب) ← aabbaha'],
          ['مؤنث', '-ta', 'نهاية ساكنة قياسية', 'kab (حذاء) ← kabta'],
          ['مؤنث', '-da', 'بعد d, c, h, خ، علة', 'magaalo (مدينة) ← magaalada'],
          ['مؤنث', '-sha', 'القاعدة الشهيرة: l + t → sh', 'meel (مكان) ← meesha / il ← isha'],
        ],
      },
      examples: [
        { target: 'Ninka iyo naagta way yimaadeen.', ar: 'جاء الرجلُ والمرأةُ.' },
        { target: 'Meesha aan tagno waa fog tahay.', ar: 'المكان الذي نذهب إليه بعيد.' },
        { target: 'Buugga miiska ayuu saaran yahay.', ar: 'الكتاب موضوع على الطاولة.' },
        { target: 'Magaalada Muqdisho waa weyn tahay.', ar: 'مدينة مقديشو كبيرة.' },
      ],
      mistakes: [
        {
          wrong: 'meelta (ترك l قبل t دون إدغام).',
          right: 'meesha.',
          whyAr: 'في الصومالية يندمج الصامت l مع t أداة التعريف المؤنثة لينتج الصوت sh دائماً (l + ta → sha).',
        },
        {
          wrong: 'gurika.',
          right: 'guriga.',
          whyAr: 'الأسماء المنتهية بـ -i المذكرة مثل guri تأخذ اللاحقة الصوتية المخففة -ga لا -ka.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الصيغة المعرفة لكلمة "hal" (ناقة — مؤنثة)؟',
          options: ['halka', 'halta', 'hasha', 'halga'],
          answerIndex: 2,
          explanationAr: 'لأن الكلمة مؤنثة وتنتهي بـ l، فإن l + ta تتحولان إلى -sha: hasha.',
        },
        {
          promptAr: 'ما جنس كلمة "buugga" (الكتاب) حسب لاحقته؟',
          options: ['مذكر', 'مؤنث', 'جمع تكسير فقط', 'غير محدد'],
          answerIndex: 0,
          explanationAr: 'اللاحقة -ka/-ga تخص الأسماء المذكرة في المفرد.',
        },
      ],
    },
    {
      id: 'so-a1-3',
      level: 'A1',
      titleAr: 'ظاهرة انعكاس الجنس في الجمع الصومالي (Gender Polarity)',
      titleTarget: 'Wadaraynta iyo Is-beddelka Jinsiga (Gender Polarity)',
      summaryAr:
        'من أبدع خصائص اللغة الصومالية "القطبية الجنسية" (Gender Polarity): كثير من الأسماء المذكرة في المفرد تتحول إلى مؤنث في الجمع (فتأخذ -ta)، وكثير من المؤنثة المفردة تصبح مذكرة في الجمع (فتأخذ -ka)!',
      formulas: [
        { labelAr: 'الجمع بزيادة -o / -yo', pattern: 'مفرد مذكر (nin ← ninka) ← جمع مؤنث نحوي (niman ← nimanka/nimanta حسب الوزن؛ مثال: kursi-ga ← kuraasta!)' },
        { labelAr: 'الجمع بزيادة -oyin (مؤنث مفرد)', pattern: 'مفرد مؤنث (magaalo ← magaalada) ← جمع مذكر نحوي (magaalooyin ← magaalooyinka!)' },
      ],
      explanationAr: [
        'تأمل هذه الأمثلة الحاسمة: hooyo (أم: hooyada مؤنث) ← في الجمع hooyooyin (أمهات: hooyooyinka *مذكر*!)؛ waddo (طريق: waddada مؤنث) ← waddooyin (طرق: waddooyinka *مذكر*!).',
        'وعلى العكس: wiil (ولد: wiilka مذكر) ← في الجمع wiilal (أولاد: wiilasha *مؤنث* لأن نهاية الجمع -l تنقلب مع -ta إلى -sha!)؛ buug (كتاب: buugga مذكر) ← buugaag (كتب: buugaagta *مؤنث*!).',
        'أما فئة الجمع المختوم بـ -o للمذكر الطويل المقطع مثل macallin ← macallimiin (معلمون)، و dukaan ← dukaamo (متاجر: dukaamada)، فهي تتطلب حفظاً سلساً للاحقة كل وزن.',
      ],
      table: {
        titleAr: 'أمثلة حية على انعكاس الجنس بين المفرد والجمع',
        headers: ['المفرد (مع التعريف)', 'الجنس', 'الجمع (مع التعريف)', 'جنس الجمع النحوي'],
        rows: [
          ['buugga (الكتاب)', 'مذكر (-ga)', 'buugaagta (الكتب)', 'مؤنث (-ta)'],
          ['wiilka (الولد)', 'مذكر (-ka)', 'wiilasha (الأولاد)', 'مؤنث (-sha < l+ta)'],
          ['kursiga (الكرسي)', 'مذكر (-ga)', 'kuraasta (الكراسي)', 'مؤنث (-ta)'],
          ['magaalada (المدينة)', 'مؤنث (-da)', 'magaalooyinka (المدن)', 'مذكر (-ka)'],
          ['hooyada (الأم)', 'مؤنث (-da)', 'hooyooyinka (الأمهات)', 'مذكر (-ka)'],
        ],
      },
      examples: [
        { target: 'Wiilashu way ciyaarayaan.', ar: 'الأولاد يلعبون (لاحظ تأنيث فعل الجمع أحياناً حسب قواعد التوافق أو التركيز).' },
        { target: 'Magaalooyinka Soomaaliya waa qurux badan yihiin.', ar: 'مدن الصومال جميلة.' },
        { target: 'Buugaagta miiska ayay saaran yihiin.', ar: 'الكتب موضوعة على الطاولة.' },
        { target: 'Hooyooyinku waxay jecel yihiin carruurtooda.', ar: 'الأمهات يحببن أطفالهن.' },
      ],
      mistakes: [
        {
          wrong: 'magaalooyinta.',
          right: 'magaalooyinka.',
          whyAr: 'الجمع المختوم بـ -ooyin المشتق من المفرد المؤنث يعود للجنس المذكر نحوياً، لذا يأخذ أداة التعريف -ka.',
        },
        {
          wrong: 'buugaagga.',
          right: 'buugaagta.',
          whyAr: 'الجمع التضعيفِي (buug → buugaag) المشتق من المذكر يتحول إلى مؤنث فيأخذ -ta.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما أداة التعريف الصحيحة لجمع كلمة "qol" (غرفة — مفردها المذكر qolka، جمعها qolol)؟',
          options: ['qololka', 'qololda', 'qolosha', 'qololta'],
          answerIndex: 2,
          explanationAr: 'مفردها مذكر (qolka) فجمعها يتحول مؤنثاً (qolol + ta)، ولأنها تنتهي بـ l تصبح -sha: qolosha!',
        },
        {
          promptAr: 'كيف تُعرّف جمع كلمة "shimbir" (طائر: مفرد مؤنث shimbirta، جمع shimbirro)؟',
          options: ['shimbirrada', 'shimbirroka / shimbirraha', 'shimbirrasha', 'shimbirrota'],
          answerIndex: 1,
          explanationAr: 'جمع الأسماء المؤنثة البسيطة المضاف إليها -o أو -oyin يتحول مذكراً فيأخذ -ka/-ha: shimbirraha.',
        },
      ],
    },
    {
      id: 'so-a1-4',
      level: 'A1',
      titleAr: 'التركيز الاسمي بـ (baa / ayaa) وأسلوب (waxaa)',
      titleTarget: 'Qodobbada Diiradda (baa / ayaa / waxaa)',
      summaryAr:
        'إذا لم تركز الجملة على الفعل (بـ waa)، فلا بد أن تركز على الفاعل أو المفعول! تلتصق baa / ayaa بالاسم المُركَّز قبله، بينما تفتتح waxaa الجملة لتأخير العنصر المُركَّز إلى ما بعد الفعل.',
      formulas: [
        { labelAr: 'تركيز عنصر مقدَّم', pattern: 'العنصر المركّز + baa / ayaa (+ ضمير قصير مدمج) + الفعل' },
        { labelAr: 'تركيز عنصر مؤخَّر', pattern: 'Waxaa + (ضمير) + الفعل + العنصر المركَّز في النهاية' },
      ],
      explanationAr: [
        'الفرق الدلالي رائع: Cali baa yimid (علي *هو الذي* جاء — تركيز على علي)، مقابل Waa yimid أو Cali waa yimid (علي *جاء* — إخبار بالفعل).',
        'تندمج baa و ayaa بسهولة مع الضمائر القصيرة: baa + aan = baan، baa + aad = baad، baa + uu = buu، baa + ay = bay. وكذلك waxaa + aan = waxaan، waxaa + uu = wuxuu، waxaa + ay = waxay.',
        'قاعدة ذهبية في التوافق عند تركيز *الفاعل* بـ baa/ayaa: إذا كان الفاعل نفسه هو المركَّز عليه، يُحذف الضمير القصير (uu/ay) من بعد baa، ويُصرَّف الفعل بالصيغة المختزلة المتوافقة: Cali baa tegey (علي هو الذي ذهب) لا *Cali buu tegey*!',
      ],
      examples: [
        { target: 'Aniga baa (baan) keenay buugga.', ar: 'أنا الذي أحضرتُ الكتاب.' },
        { target: 'Maxaad cunaysaa? — Bariis baan cunayaa.', ar: 'ماذا تأكل؟ — آكل أرزاً (التركيز على الأرز).' },
        { target: 'Wuxuu tegay suuqa subaxdii.', ar: 'ذهب إلى السوق صباحاً (تركيز مؤخر بـ waxaa).' },
        { target: 'Axmed ayaa i caawiyay shalay.', ar: 'أحمد هو الذي ساعدني أمس.' },
      ],
      mistakes: [
        {
          wrong: 'Axmed buu yimid shalay (للتعبير عن أن أحمد هو الفاعل المركز).',
          right: 'Axmed baa yimid shalay.',
          whyAr: 'عندما يكون الاسم قبل baa هو الفاعل نفسه لا يجوز وضع الضمير uu بعد baa؛ وجود buu يعني أن أحمد مفعول به ("جاء به/لأحمد")!',
        },
        {
          wrong: 'Anigu baan cunayaa hilib (بدون مفعول مؤكد أو تركيز مضبوط).',
          right: 'Anigu hilib baan cunayaa (أو Aniga baa cunaya hilib).',
          whyAr: 'توضع baa مباشرة بعد العنصر المراد إبرازه (hilib = اللحم).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "فاطمة هي التي كتبت الرسالة"؟',
          options: [
            'Faadumo bay qortay warqadda.',
            'Faadumo baa qortay warqadda.',
            'Faadumo waxay qortay warqadda (تركيز على الرسالة لا فاطمة).',
            'Faadumo ma qortay warqadda.',
          ],
          answerIndex: 1,
          explanationAr: 'لإبراز الفاعل نفسه (فاطمة) نستخدم baa أو ayaa دون ضمير الفاعل المتصل ay بعدها.',
        },
        {
          promptAr: 'ما أصل الاختصار "wuxuu" في جملة "Wuxuu akhriyay buug"?',
          options: ['waa + uu', 'waxaa + uu', 'waa + x + uu', 'baa + uu'],
          answerIndex: 1,
          explanationAr: 'waxaa + uu (هو) تندمجان في الكتابة والنطق إلى wuxuu.',
        },
      ],
    },
    {
      id: 'so-a1-5',
      level: 'A1',
      titleAr: 'الأزمنة الأساسية: الحاضر المستمر (-ayaa) والماضي (-ay) والنفي (ma)',
      titleTarget: 'Waqtiga Jooga, Tagtada iyo Diidmada (ma)',
      summaryAr:
        'تُصاغ الأزمنة الأساسية في الصومالية بلواحق متسقة: -ayaa للحاضر المستمر، و -aa للعادة، و -ay للماضي البسيط. أما النفي العام فيسبق الفعل بـ ma وتنقلب النهايات في الماضي والمضارع.',
      formulas: [
        { labelAr: 'الحاضر المستمر', pattern: 'جذر الفعل + -ayaa / -aysaa / -ayaan' },
        { labelAr: 'الماضي البسيط', pattern: 'جذر الفعل + -ay / -tay / -een' },
        { labelAr: 'النفي', pattern: 'ma + الضمير + الجذر + -o (مضارع) / -in (ماضٍ)' },
      ],
      explanationAr: [
        'الفعل في الماضي والمضارع يتطابق مع الفاعل عبر الحرف t للمخاطب والمؤنث الغائب و n لـ "نحن": shaqeeyaa (يعمل) ← shaqeeyay (عمل)، shaqeysay (عملتِ/عملتْ)، shaqaynay (عملنا)، shaqeeyeen (عملوا).',
        'نفي الحاضر المستمر في الصومالية يستخدم الصيغة الختامية -ayo/-ayso/ayn أو صيغة الحاضر البسيط المنفية بالفتحة المضمومة -o مع الأداة ma: Ma shaqeeyo (لا يعمل)، Ma shaqaynayo (لا يعمل الآن).',
        'نفي الماضي البسيط أسهل بكثير! فهو ثابت لكل الضمائر بلا أي تصريف: ma + (الضمير) + الجذر + -in! مثال: Ma aan arkin (لم أرَ)، Ma ay iman (لم تأتِ)، Ma aanan tegin (لم أذهب).',
      ],
      table: {
        titleAr: 'تصريف الفعل tag (يذهب) في الماضي والحاضر المستمر والنفي',
        headers: ['الضمير', 'الحاضر المستمر', 'الماضي المثبت', 'نفي الماضي (ثابت -in!)'],
        rows: [
          ['أنا (aan)', 'waan tegayaa', 'waan tegay', 'ma aan tegin'],
          ['أنت (aad)', 'waad tegaysaa', 'waad tegtay', 'ma aad tegin'],
          ['هو (uu)', 'wuu tegayaa', 'wuu tegay', 'ma uu tegin'],
          ['هي (ay)', 'way tegaysaa', 'way tegtay', 'ma ay tegin'],
          ['نحن (aan)', 'waan tegaynaa', 'waan tegnay', 'ma aan tegin'],
          ['هم (ay)', 'way tegayaan', 'way tegeen', 'ma ay tegin'],
        ],
      },
      examples: [
        { target: 'Hadda waxaan baranayaa af Soomaali.', ar: 'الآن أنا أتعلم اللغة الصومالية.' },
        { target: 'Shalay ma aan tegin shaqada.', ar: 'أمس لم أذهب إلى العمل.' },
        { target: 'Iyadu ma cabto qaxwo.', ar: 'هي لا تشرب القهوة.' },
        { target: 'Ma aqaan halka uu aaday.', ar: 'لا أعرف أين ذهب.' },
      ],
      mistakes: [
        {
          wrong: 'Shalay waa ma tegin.',
          right: 'Shalay ma aan tegin.',
          whyAr: 'أداة النفي ma تحل محل أداة الإثبات waa ولا تجتمع معها في جملة واحدة.',
        },
        {
          wrong: 'Ma ay tegeen shalay.',
          right: 'Ma ay tegin shalay.',
          whyAr: 'في نفي الماضي بالصومالية لا يُجمع الفعل ولا يتصرف بحسب الفاعل؛ بل يأخذ الصيغة الموحدة المنتهية بـ -in.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الصيغة الصحيحة لنفي الماضي "لم يأكلوا" (cun = يأكل)؟',
          options: ['Ma ay cuneen.', 'Waa ma cunin.', 'Ma ay cunin.', 'Ma ay cunaan.'],
          answerIndex: 2,
          explanationAr: 'أداة النفي ma تلغي waa، ونفي الماضي يختم الجذر بـ -in لكل الضمائر: Ma ay cunin.',
        },
        {
          promptAr: 'كيف تقول "هي تقرأ كتاباً الآن" (akhri = يقرأ)؟',
          options: ['Way akhrinayaa buug.', 'Way akhrinaysaa buug.', 'Wuu akhrinaysaa buug.', 'Way akhrisay buug.'],
          answerIndex: 1,
          explanationAr: 'المؤنث الغائب يأخذ الضمير ay (مع waa → way) واللاحقة المؤنثة -aysaa: akhrinaysaa.',
        },
      ],
    },

    // ======================== A2 ========================
    {
      id: 'so-a2-1',
      level: 'A2',
      titleAr: 'ضمائر الملكية المتصلة وقرب الإشارة (-kayga / -tayda / -kan / -tan)',
      titleTarget: 'Lahaanshaha iyo Tilmaamayaasha (-kayga / -kan)',
      summaryAr:
        'تتصل ضمائر الملكية وأسماء الإشارة بنهاية الاسم وتطابقه في الجنس النحوي (k- للمذكر، t- للمؤنث)، تماماً كأداة التعريف! ويمكن تجريد الملكية أو إضافتها بـ -ga/-da للتعريف الكامل.',
      formulas: [
        { labelAr: 'المملوك المذكر', pattern: 'الاسم + k/g/h + -ayga (ي) / -aaga (ك) / -iisa (ه) / -eeda (ها) / -eenna (نا) / -ooda (هم)' },
        { labelAr: 'المملوك المؤنث', pattern: 'الاسم + t/d/sh + -ayda (ي) / -aada (ك) / -iisa (ه) / -eeda (ها) / -eenna (نا) / -ooda (هم)' },
      ],
      explanationAr: [
        'انتبه أن الحرف الأول من لاحقة الملكية (k/t) يتبع جنس *الشيء المملوك*، بينما العلة والنهاية تتبع *المالك*: buug-gayga (كتابي: buug مذكر)، hooya-dayda (أمي: hooyo مؤنثة)، walaal-kay (أخي)، walaa-shay (أختي — لأن l+t=sh!).',
        'أسماء الإشارة المتصلة تتبع نفس القاعدة: -kan / -tan (هذا/هذه)، -kaas / -taas (ذاك/تلك)، -keer / -teer (ذلك البعيد جداً): ninkan (هذا الرجل)، gabadhan (هذه الفتاة)، buuggaas (ذلك الكتاب).',
        'عبارة الإضافة بين اسمين ("كتاب المعلم") لا تستخدم حرفاً خاصاً بل يضاف المضاف إلى المالك، وغالباً يُعرَّف الأول بالثاني: buugga macallinka أو للتفخيم macallinka buuggiisa (المعلم كتابُه).',
      ],
      table: {
        titleAr: 'تطبيق ضمائر الملكية مع اسم مذكر (guri بيت) واسم مؤنث (shandad حقيبة)',
        headers: ['المالك', 'مع اسم مذكر (guri)', 'مع اسم مؤنث (shandad)'],
        rows: [
          ['أنا (ي)', 'gurigayga (بيتي)', 'shandaddayda (حقيبتي)'],
          ['أنت (ك)', 'gurigaaga', 'shandaddaada'],
          ['هو (ه)', 'gurigiisa', 'shandaddiisa'],
          ['هي (ها)', 'gurigeeda', 'shandaddeeda'],
          ['نحن (نا)', 'gurigeenna', 'shandaddeen-na'],
          ['هم (هم)', 'gurigooda', 'shandaddooda'],
        ],
      },
      examples: [
        { target: 'Magacaygu waa Axmed.', ar: 'اسمي أحمد (magac مذكر + aygu).' },
        { target: 'Hooyadeed waxay joogtaa guriga.', ar: 'أمها موجودة في البيت.' },
        { target: 'Gabadhan yar waa walaashay.', ar: 'هذه الفتاة الصغيرة هي أختي.' },
        { target: 'Buuggaas miiska saaran waa kayga.', ar: 'ذلك الكتاب الموضوع على الطاولة هو لي.' },
      ],
      mistakes: [
        {
          wrong: 'Magacayda waa Axmed.',
          right: 'Magacaygu waa Axmed.',
          whyAr: 'كلمة magac (اسم) مذكرة في الصومالية، فتأخذ k- للملكية (magacayga) لا t-/d- المؤنثة.',
        },
        {
          wrong: 'Walaaltay (إهمال قاعدة l + t → sh).',
          right: 'Walaashay (أختي).',
          whyAr: 'عند إضافة -tay المؤنثة إلى walaal تندمج l و t في sh لتنطق walaashay.',
        },
      ],
      quiz: [
        {
          promptAr: 'كيف تقول "سيارتهم" (baabuur = سيارة مذكرة في الصومالية)؟',
          options: ['baabuurtooda', 'baabuurkooda', 'baabuurkiisa', 'baabuurkeeda'],
          answerIndex: 1,
          explanationAr: 'baabuur مذكر فيأخذ k-، وضمير الغائبين "هم" هو -ooda: baabuurkooda.',
        },
        {
          promptAr: 'ما معنى "magaaladeenna" (من magaalada = المدينة المؤنثة)؟',
          options: ['مدينتي', 'مدينتك', 'مدينتنا', 'مدينتهم'],
          answerIndex: 2,
          explanationAr: 'اللاحقة -eenna تدل على المتكلمين "نحن": مدينتنا.',
        },
      ],
    },
    {
      id: 'so-a2-2',
      level: 'A2',
      titleAr: 'مركب ما قبل الفعل: حروف الجر والضمائر المفعولية (Preverbal Complex)',
      titleTarget: 'Qaybta Hor-falka (Preverbal Pronouns & Prepositions)',
      summaryAr:
        'في قلب النحو الصومالي تقع حزمة صغيرة تسبق الفعل مباشرة وتدمج ضمير المفعول به مع حروف الجر الأربعة الأساسية: u (لـ/نحو)، ku (في/بـ)، ka (من/عن)، la (مع).',
      formulas: [
        { labelAr: 'الترتيب الثابت للحزمة', pattern: 'ضمير المفعول (i/ku/na/idin/is) + حرف الجر (u/ku/ka/la) + الفعل' },
      ],
      explanationAr: [
        'انتبه لاختلاف موقع حروف الجر عن العربية والإنجليزية: في الصومالية لا تأتي هذه الحروف الأربعة قبل الاسم المجرور، بل تقف *قبل الفعل* مباشرة! مثال: Suuqa ayaan u tegayaa (السوقَ + أنا + نحو + أذهب = أذهب إلى السوق).',
        'حروف الجر الأربعة وحفظها إجباري: **u** (إلى/لأجل)، **ku** (في/على/بوسيلة)، **ka** (من/عن/مقارنة بـ)، **la** (مع).',
        'عند اجتماع ضمير مفعول مع حرف جر يتفاعلان بسلاسة: i (ني) + u → ii (لي)، ku (ك) + u → kuu (لك)، is (نفسه انعكاسي) + ku → isku (معاً/مع بعض).',
      ],
      table: {
        titleAr: 'اندماج ضمائر المفعول مع حرف الجر u (لـ/لأجل)',
        headers: ['ضمير المفعول', 'حرف الجر u', 'الصيغة المدمجة', 'مثال'],
        rows: [
          ['i (أنا)', '+ u', 'ii', 'Buugga ii dhiib! (ناولني الكتاب)'],
          ['ku (أنت)', '+ u', 'kuu', 'Waan kuu sheegay. (أخبرتُك)'],
          ['na (نحن شمولي أو حصري)', '+ u', 'noo / inoo', 'Noo kaalay! (تعال إلينا)'],
          ['idin (أنتم)', '+ u', 'idiin', 'Waan idiin mahadcelinayaa. (أشكركم)'],
          ['∅ (هو/هي/هم)', '+ u', 'u', 'Waxaan u diray warqad. (أرسلتُ له رسالة)'],
        ],
      },
      examples: [
        { target: 'Qalinka ayaan ku qoray warqadda.', ar: 'كتبتُ الرسالةَ *بـ*القلم (ku = بواسطة).' },
        { target: 'Saaxiibkay baan la hadlayaa.', ar: 'أتحدث *مع* صديقي (la = مع).' },
        { target: 'Magaaladaas ayaan ka imid.', ar: 'جئتُ *من* تلك المدينة (ka = من).' },
        { target: 'Fadlan biyo ii keen.', ar: 'من فضلك أحضر لي ماءً (ii = i + u).' },
      ],
      mistakes: [
        {
          wrong: 'Waxaan tegay u suuqa (وضع حرف الجر قبل الاسم).',
          right: 'Waxaan u tegay suuqa.',
          whyAr: 'حروف الجر الأربعة (u, ku, ka, la) يجب أن تتقدم على الفعل وتلتصق به، لا أن تسبق الاسم في آخر الجملة.',
        },
        {
          wrong: 'Waan i u sheegay.',
          right: 'Waan kuu sheegay (أو wuu ii sheegay).',
          whyAr: 'ضمير المفعول i + حرف الجر u يندمجان وجوباً في ii، و ku + u في kuu.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الحرف الناقص لقول "لقد اشتريتُ السيارة *من* علي": "Cali baan gaariga ____ iibsaday"؟',
          options: ['u', 'ku', 'ka', 'la'],
          answerIndex: 2,
          explanationAr: 'حرف الجر "من" في الصومالية هو ka ويقع مباشرة قبل الفعل.',
        },
        {
          promptAr: 'ما أصل الكلمة المدمجة "noo" في "Noo sheeg" (أخبرنا)?',
          options: ['na + ku', 'na + ka', 'na + u', 'na + la'],
          answerIndex: 2,
          explanationAr: 'na (نا) + u (لـ) تندمجان إلى noo في الحزمة القبل-فعلية.',
        },
      ],
    },
    {
      id: 'so-a2-3',
      level: 'A2',
      titleAr: 'المستقبل والاعتياد (doonaa و الحاضر البسيط -aa)',
      titleTarget: 'Waqtiga Soo Socda (doonaa) iyo Joogtada Guud (-aa)',
      summaryAr:
        'يُبنى المستقبل الصريح بالصومالية بوضع المصدر المنتهي بـ -i (أو -n للثالث) متبوعاً بالفعل المساعد doonaa ("يريد/سيفعل")، بينما تدل اللاحقة -aa على العادة والحقائق الدائمة.',
      formulas: [
        { labelAr: 'المستقبل المثبت', pattern: 'المصدر (جذر + -i / -n / -o) + doonaa / doontaa / doonaan' },
        { labelAr: 'نفي المستقبل', pattern: 'ma + الضمير + مصدر + doono / doonto / doonaan' },
      ],
      explanationAr: [
        'انتبه لصيغة المصدر قبل doonaa: في التصريف الأول ينتهي بـ -i (tegi ← tegi doonaa سيذهب، cuni doonaa سيأكل)؛ في الأفعال السببية المنتهية بـ -i/-ee تصبح -n (samayn doonaa سيفعل، keeni doonaa سيحضر).',
        'الفعل المساعد doon يتصرف كسائر الأفعال: doonaa (سأفعل/سيفعل)، doontaa (ستفعل/ستفعل)، doonnaa (سنفعل)، doontaan (ستفعلون)، doonaan (سيفعلون).',
        'المضارع البسيط (-aa/-taa/-naa) يصف العادة الثابتة: Maalin kasta waxaan cabbaa shaah (كل يوم أشرب الشاي).',
      ],
      examples: [
        { target: 'Berri waxaan tegi doonaa xafiiska.', ar: 'غداً سأذهب إلى المكتب.' },
        { target: 'Iyadu waxay baran doontaa caafimaadka.', ar: 'هي ستدرس الطب (الصحة).' },
        { target: 'Ma aanan samayn doono khalad dambe.', ar: 'لن أرتكب خطأً آخر (ma + مصدر + doono).' },
        { target: 'Subax walba waxaan akhriyaa wargeyska.', ar: 'كل صباح أقرأ الصحيفة (مضارع اعتيادي).' },
      ],
      mistakes: [
        {
          wrong: 'Berri waxaan tegayaa doonaa.',
          right: 'Berri waxaan tegi doonaa.',
          whyAr: 'الفعل الرئيسي قبل doonaa لا يُصرّف بالزمن، بل يأتي في صيغة المصدر المجرد (tegi).',
        },
        {
          wrong: 'Ma uu iman doonaa.',
          right: 'Ma uu iman doono.',
          whyAr: 'في النفي بعد ma تتحول نهاية -aa في المضارع/المستقبل doonaa إلى -o (doono).',
        },
      ],
      quiz: [
        {
          promptAr: 'كيف تقول "سنلعب كرة القدم غداً" (ciyaar = يلعب)؟',
          options: [
            'Berri waxaan ciyaarnaa kubbadda cagta.',
            'Berri waxaan ciyaari doonnaa kubbadda cagta.',
            'Berri waxaan ciyaaray doonnaa.',
            'Berri waxaan ciyaari doonaan.',
          ],
          answerIndex: 1,
          explanationAr: 'لـ "نحن" في المستقبل نجمع المصدر (ciyaari) مع doonnaa.',
        },
        {
          promptAr: 'ما نفي الجملة "Way iibsan doontaa" (ستشتري هي)؟',
          options: ['Ma ay iibsan doontaa.', 'Ma ay iibsan doonto.', 'Ma ay iibsatay.', 'Ma ay iibsanin.'],
          answerIndex: 1,
          explanationAr: 'عند النفي بـ ma تنقلب -aa في نهاية doontaa إلى -o: doonto.',
        },
      ],
    },
    {
      id: 'so-a2-4',
      level: 'A2',
      titleAr: 'صيغة الأمر والنهي والاستئذان (Imperative & Prohibitive ha)',
      titleTarget: 'Amar-bixinta iyo Diidmada (Imperative & "ha")',
      summaryAr:
        'يُصاغ الأمر المفرد من الجذر مباشرة وتضاف -a في الجمع، بينما يُصاغ النهي بإدخال أداة النهي الخاصة ha قبل جذرٍ منتهٍ بـ -in (في المفرد) و -ina (في الجمع)!',
      formulas: [
        { labelAr: 'الأمر المثبت', pattern: 'المفرد: الجذر (أو -o/-ee للأفعال الشاذة/المشتقة) | الجمع: الجذر + -a' },
        { labelAr: 'النهي', pattern: 'ha + الجذر + -in (مفرد) / -ina (جمع)' },
      ],
      explanationAr: [
        'في الأمر العادي: Tag! / Taga! (اذهب/اذهبوا)، Cun! / Cuna! (كل/كلوا)، Akhri! / Akhriya! (اقرأ/اقرؤوا)، Samee! / Sameeya! (اصنع/اصنعوا).',
        'لاحظ الأفعال الانعكاسية/المتوسطة المنتهية بـ -o في الأمر: Fariiso! (اجلس!) ← في الجمع Fariista!، Joogso! (توقف!) ← في الجمع Joogsada!.',
        'أداة النهي الصارمة هي ha وتستعمل اللاحقة -in (مفرد) و -ina (جمع): Ha tegin! (لا تذهب!)، Ha tegina! (لا تذهبوا!)، Ha baqan! (لا تخف!).',
      ],
      examples: [
        { target: 'Fadlan albaabka fur!', ar: 'من فضلك افتح الباب!' },
        { target: 'Carruur, si degdeg ah u seexda!', ar: 'يا أطفال، ناموا بسرعة (أمر جمع من seexo)!' },
        { target: 'Ha illaawin buuggaaga!', ar: 'لا تنسَ كتابك!' },
        { target: 'Halkan ha ku hadlina cod dheer.', ar: 'لا تتحدثوا بصوت عالٍ هنا.' },
      ],
      mistakes: [
        {
          wrong: 'Ma tagin!',
          right: 'Ha tegin!',
          whyAr: 'النهي في الصومالية يستخدم الأداة ha حصراً، أما ma فلنفي الخبر فقط.',
        },
        {
          wrong: 'Ha cunin (مخاطباً مجموعة من الناس).',
          right: 'Ha cunina!',
          whyAr: 'عند نهي الجمع يجب إضافة -a في نهاية اللاحقة لتصبح -ina.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لنهي صديقك: "لا تتأخر!" (daah = يتأخر)؟',
          options: ['Ma daahin!', 'Ha daahin!', 'Ha daahina!', 'Ha daahaa!'],
          answerIndex: 1,
          explanationAr: 'نهي المخاطب المفرد يسبق الجذر بـ ha ويختمه بـ -in: Ha daahin!',
        },
        {
          promptAr: 'ما أمر الجمع من الفعل qor (اكتب)؟',
          options: ['Qori!', 'Qora!', 'Qoray!', 'Qorta!'],
          answerIndex: 1,
          explanationAr: 'لأمر الجمع نضيف فتحة النهاية -a إلى الجذر البسيط: Qora!',
        },
      ],
    },
    {
      id: 'so-a2-5',
      level: 'A2',
      titleAr: 'الاستفهام وأنواع الأسئلة (Ma...?, و أدوات الاستفهام المتصلة بـ baa)',
      titleTarget: 'Su’aalaha (Yes/No Questions "ma" & Question Words)',
      summaryAr:
        'يُطرح سؤال "هل" في الصومالية بوضع الأداة ma قبل الفعل (فتبدو مطابقة للنفي أحياناً إلا أن النغمة والنهاية تختلفان في الحاضر والمستقبل!)، بينما تُبنى أدوات "من/ماذا/أين/متى" بدمجها مع baa.',
      formulas: [
        { labelAr: 'سؤال "هل" في الماضي', pattern: 'Ma + الضمير + الفعل الماضي (أنت/هو: -tay / -ay، والنغمة صاعدة!)' },
        { labelAr: 'أدوات الاستفهام', pattern: 'Yaa (من) / Maxaa (ماذا) / Xaggee / Halkee (أين) / Goorma (متى) / Sidee (كيف)' },
      ],
      explanationAr: [
        'قارن بدقة بالغة بين سؤال "هل" والنفي في الحاضر والماضي: Ma tegtaa? (هل تذهب؟ — لاحظ بقاء -aa) مقابل Ma tegto (أنت لا تذهب — تحولت -o)؛ وفي الماضي: Ma tegtay? (هل ذهبتَ؟ — تصريف ماضٍ كامل!) مقابل Ma aad tegin (لم تذهب — نهاية -in الثابتة!).',
        'أهم أدوات الاستفهام: Yaa (أصلها ya + baa = من الذي؟)، Maxaa (أصلها max + baa = ماذا؟)، Halkee / Xaggee (أيّ مكان = أين؟)، Goorma (متى؟)، Immisa (كم؟)، Sidee (كيف؟).',
        'عندما تتبع هذه الأدوات ضميراً تندمج معه: Maxaad rabtaa? (ماذا تريد؟ = maxaa + aad)، Xaggeed tegaysaa? (إلى أين أنت ذاهب؟).',
      ],
      examples: [
        { target: 'Ma fahantay casharka maanta?', ar: 'هل فهمتَ درس اليوم؟' },
        { target: 'Maxaad samaynaysaa hadda?', ar: 'ماذا تفعل الآن؟' },
        { target: 'Yaa yimid guriga?', ar: 'من الذي أتى إلى البيت؟' },
        { target: 'Sidee baad ku timid halkan?', ar: 'كيف أتيتَ إلى هنا؟' },
      ],
      mistakes: [
        {
          wrong: 'Ma aad tagin? (بقصد السؤال: هل ذهبتَ؟).',
          right: 'Ma tegtay?',
          whyAr: 'النهاية -in تأتي في النفي ("لم تذهب")؛ أما السؤال المثبت فيأخذ صيغة الماضي المصرفة (tegtay).',
        },
        {
          wrong: 'Waa xaggee aad tegaysaa?',
          right: 'Xaggeed u tegaysaa? (أو Xaggee baad tegaysaa?).',
          whyAr: 'أدوات الاستفهام لا تُسبق بـ waa، بل تندمج مع الضمير القصير أو تأخذ baa.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الفرق بين "Ma cuntaa hilib?" و "Ma cunto hilib."؟',
          options: [
            'الأولى ماضٍ والثانية مستقبل',
            'الأولى سؤال (هل تأكل اللحم؟)، والثانية نفي (أنت لا تأكل اللحم)',
            'الأولى للجمع والثانية للمفرد',
            'كلاهما نفي قاطع',
          ],
          answerIndex: 1,
          explanationAr: 'بقاء النهاية -aa بعد ma يميز الاستفهام المثبت عن النفي الذي تقلب نهايته إلى -o.',
        },
        {
          promptAr: 'ما أداة السؤال التي تعني "من (الذي)؟" وهي مدمجة أساساً مع baa؟',
          options: ['Maxaa', 'Yaa', 'Goorma', 'Sidee'],
          answerIndex: 1,
          explanationAr: 'Yaa (من) تُستخدم للسؤال عن الفاعل العاقل وتحوي أداة التركيز مدمجة في آخرها.',
        },
      ],
    },

    // ======================== B1 ========================
    {
      id: 'so-b1-1',
      level: 'B1',
      titleAr: 'التصريفات الفعلية الأربعة في الصومالية (Verb Conjugation Classes)',
      titleTarget: 'Qaybaha Falka Soomaaliga (4 Conjugation Groups)',
      summaryAr:
        'تنقسم الأفعال الصومالية إلى أربع مجموعات قياسية حسب نهاية الجذر وطريقة تصريفه: التصريف الأول (جذر عادي مثل qor)، التصريف الثاني (منتهٍ بـ -i / -ee سببي مثل samee)، والتصريف الثالث (المنعكس الوسطي -o مثل baro)، والرابع (الأفعال البادئة أو الوصفية مثل og / yahay).',
      formulas: [
        { labelAr: 'المجموعة 1 (البسيط)', pattern: 'جذر ساكن ← مصدر -i | حاضر -aa (قor ← qori / qoraa)' },
        { labelAr: 'المجموعة 2 (السببي)', pattern: 'جذر بـ -i / -ee ← مصدر -n | ماضي/حاضر يتوسطه -y- (samee ← samayn / sameeyaa)' },
        { labelAr: 'المجموعة 3 (الوسطي)', pattern: 'جذر بـ -o / -ad ← أمر -o | مصدر -n | تتحول o إلى -at- في المصرف (baro يتعلم ← bartaa / bartay)' },
      ],
      explanationAr: [
        'فهم التصريف الثالث (Autobenefactive -o/-at) يغير كل شيء: الأفعال فيه تفيد عمل الشيء لنفسك! قارن: bar (يعلّم غيره — تصريف 1) ← baro (يتعلّم لنفسه — تصريف 3: waan bartaa أنا أتعلم)؛ qab (يمسك) ← qabo (يتولى/يعمل لنفسه)؛ iibi (يبيع — تصريف 2) ← iibso (يشتري لنفسه — تصريف 3).',
        'ملاحظة في التصريف 3: تظهر التاء (t) في الحاضر والماضي لـ "أنا" و"هو" و"هم": waan bartay (تعلّمتُ)، ونتحول إلى -at- قبل التاء في المؤنث والمخاطب: waad baratay (تعلّمتَ).',
        'في التصريف 2، عند تحويل الفعل المنتهي بـ -ee إلى المصدر أو الحاضر المستمر، تنقلب ee إلى ay-: samee ← samaynayaa (يصنع الآن).',
      ],
      examples: [
        { target: 'Macallinku wuxuu noo baraa taariikhda.', ar: 'المعلم يُدرّسنا التاريخ (تصريف 1).' },
        { target: 'Waxaan bartaa taariikhda Soomaaliya.', ar: 'أنا أتعلم تاريخ الصومال (تصريف 3 الوسطي).' },
        { target: 'Shirkaddu waxay samaynaysaa barnaamij cusub.', ar: 'تصنع الشركة برنامجاً جديداً (تصريف 2).' },
        { target: 'Dukaanka waxaan ka iibsaday kabo cusub.', ar: 'اشتريتُ من المتجر حذاءً جديداً (تصريف 3: iibso).' },
      ],
      mistakes: [
        {
          wrong: 'Waxaan barayaa af Soomaali (بمعنى أتعلم لنفسي).',
          right: 'Waxaan baranayaa af Soomaali.',
          whyAr: 'barayaa من bar (يدرّس غيره)، أما يتعلّم لنفسه فهو من الفعل الوسطي baro ← مصدره baran ← الحاضر المستمر baranayaa.',
        },
        {
          wrong: 'Waan iibiyay kabo (قاصداً اشتريتُ).',
          right: 'Waan iibsaday kabo.',
          whyAr: 'iibi يعني يبيع (تصريف 2)، أما يشتري (لصالح نفسه) فهو iibso (تصريف 3).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الفرق الدلالي بين الفعل "iibi" و "iibso"؟',
          options: [
            'الأول ماضٍ والثاني مستقبل',
            'الأول "يبيع" والثاني "يشتري (لصالح ذاته)" بالصيغة الوسطية',
            'الأول للمذكر والثاني للمؤنث',
            'الأول نفي والثاني أمر',
          ],
          answerIndex: 1,
          explanationAr: 'اللاحقة الوسطية -o/-so في التصريف الثالث تحوّل معنى الفعل ليعود أثره بالنفع على الفاعل: يشتري.',
        },
        {
          promptAr: 'أي فعل ينتمي للتصريف الثاني (السببي المنتهي بأمر -i / -ee)؟',
          options: ['qor (اكتب)', 'samee (اصنع)', 'joogso (توقف)', 'tag (اذهب)'],
          answerIndex: 1,
          explanationAr: 'samee ينتهي بـ -ee الطويلة، وهو من سمات التصريف الثاني المشتق غالباً.',
        },
      ],
    },
    {
      id: 'so-b1-2',
      level: 'B1',
      titleAr: 'المبني للمجهول أو الفعل غير المعيّن بـ (la)',
      titleTarget: 'Qodobka Aan La Aqoon (Impersonal Pronoun "la")',
      summaryAr:
        'لا تصوغ الصومالية المبني للمجهول بتغيير أوزان الفعل في الحدث المباشر، بل تضع الضمير المحايد la ("المرء / يُفعل") قبل الفعل المصرف بصيغة الغائب المفرد المذكر!',
      formulas: [
        { labelAr: 'المجهول القياسي', pattern: 'الموضوع + (baa/waa) + la + (حرف جر) + الفعل (مفرد مذكر غائب)' },
        { labelAr: 'المجهول المنفي', pattern: 'ma + la + الفعل المنفي (مثل: lama yaqaan لا يُعرف)' },
      ],
      explanationAr: [
        'الضمير المحايد la يشغل موقع الفاعل تماماً في الحزمة القبل-فعلية، ويبقى الفعل دائماً في المفرد الغائب المذكر حتى لو كان نائب الفاعل جمعاً أو مؤنثاً! مثال: Lacagtii waa la helay (وُجد المالُ)، Guriga waa la dhisay (بُني البيتُ).',
        'عند التقاء النفي ma مع la تندمج الكلمتان في كلمة واحدة شهيرة: **lama** ("لا يُـ...") مثل: Lama arkin (لم يُرَ)، Lama oga (لا يُعلم)، Halkan laguma hadlo (لا يُتحدث هنا = la + ku + ma → laguma!).',
        'لاحظ التركيب الصوتي الجميل: la + ka → laga، la + ku → lagu، la + u → loo! مثال: Soomaalida waxaa lagu yaqaan martisoorka (يُعرف الصوماليون بالكرم).',
      ],
      examples: [
        { target: 'Albaabka waa la xiray.', ar: 'أُغلق الباب.' },
        { target: 'Af Soomaaliga waxaa looga hadlaa Geeska Afrika.', ar: 'يُتحدث بالصومالية في القرن الإفريقي (la+u+ka → looga).' },
        { target: 'Lama oga sababta uu u tegay.', ar: 'لا يُعرف السبب الذي ذهب لأجله.' },
        { target: 'Gurigaas sanadkii hore ayaa la dhisay.', ar: 'بُني ذلك البيت العام الماضي.' },
      ],
      mistakes: [
        {
          wrong: 'Warqadda waa la qortay (تأنيث الفعل لمطابقة warqadda).',
          right: 'Warqadda waa la qoray.',
          whyAr: 'الضمير المحايد la فاعل مذكر نحوياً دائماً؛ لذا يُصرف الفعل في الغائب المفرد المذكر (qoray) مهما كان جنس المفعول به.',
        },
        {
          wrong: 'Ma la arkin qofna.',
          right: 'Lama arkin qofna.',
          whyAr: 'النفي مع la يتحدان وجوباً بتقديم la قبل ma في كلمة واحدة: lama.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "فُتحت المدارس" (dugsiyada = المدارس، fur = يفتح)؟',
          options: [
            'Dugsiyada waa la fureen.',
            'Dugsiyada waa la furay.',
            'Dugsiyada la furtay.',
            'Dugsiyada way la fureen.',
          ],
          answerIndex: 1,
          explanationAr: 'مع أداة المجهول la يبقى الفعل دائماً في الغائب المفرد المذكر: waa la furay.',
        },
        {
          promptAr: 'ما أصل الاختصار "lagu" في الجملة "Waxaa lagu qoray qalin"؟',
          options: ['la + ka', 'la + ku', 'la + u', 'la + gu'],
          answerIndex: 1,
          explanationAr: 'la (المجهول) + ku (في/بوسيلة) تندمجان في lagu (حيث تنقلب k إلى g بين العلتين).',
        },
      ],
    },
    {
      id: 'so-b1-3',
      level: 'B1',
      titleAr: 'الجملة الموصولة وغياب أداة الوصل المستقلة (Relative Clauses)',
      titleTarget: 'Weedha Xiriiriyaha (Relative Clauses & Reduced Verb Agreement)',
      summaryAr:
        'لا توجد في الصومالية كلمة مستقلة تعني "الذي/التي"؛ بل توضع جملة الصلة مباشرة بعد الاسم، وإذا كان الاسم الموصوف هو *فاعل* الصلة يُختزل الفعل وتُحذف waa/baa تماماً!',
      formulas: [
        { labelAr: 'الفاعل هو الموصوف (الذي فَعَل)', pattern: 'الاسم + الفعل بالصيغة الموصولة المختصرة (بدون waa/baa وبدون -n في الجمع)' },
        { labelAr: 'المفعول هو الموصوف (الذي فُعِل)', pattern: 'الاسم + ضمير الفاعل المتصل + الفعل + (نغمة موصولة)' },
      ],
      explanationAr: [
        'انتبه لقانون "الاختزال الفعلي" (Restricted Verb Form) في الموصول الفاعلي: في الفعل الجمعي تحذف النون النهائية، فتصبح yimaadeen (جاؤوا) ← yimid أو yimaadeen يتحول لـ **yimid / yimaada**؟ بل الصحيح: yimaadeen تصبح yimid? لا! الفعل الجمعي في الماضي (كـ cuneen) وفي الحاضر (cunaan) يفقدان نون الجمع؟ بل في الموصول الفاعلي بالصومالية لا يُصرف الجمع بـ -aan/-een؛ بل يأخذ صيغة المفرد المذكر (أو يُختصر حسب التواتر الصوتي): ragga shaqeeya (الرجال الذين يعملون — ليس shaqeeyaan!).',
        'وعندما يسبق الاسم الموصول جملة فعلية يكون فيها الموصوف مفعولاً به، لا نحتاج لأي أداة ربط: Buugga aan akhriyay (الكتاب الذي قرأتُه)، Magaalada aad tagtay (المدينة التي ذهبتَ إليها).',
        'كلمة oo ("و/الذي") تربط أحياناً صلة وصفية ثانية بالمعارف أو الأسماء الموصوفة بنعومة أسلوبية.',
      ],
      examples: [
        { target: 'Ninka halkan jooga waa walaalkay.', ar: 'الرجل الموجود هنا هو أخي (jooga لا joogaa).' },
        { target: 'Dadka magaalada deggan way badan yihiin.', ar: 'الناس الساكنون في المدينة كثيرون.' },
        { target: 'Warqadda aad soo dirtay waan helay.', ar: 'لقد استلمتُ الرسالة التي أرسلتَها.' },
        { target: 'Ardayda aan imaanin shalay waa ciqaaban yihiin.', ar: 'الطلاب الذين لم يأتوا أمس معاقبون.' },
      ],
      mistakes: [
        {
          wrong: 'Ninka waa jooga halkan waa walaalkay.',
          right: 'Ninka halkan jooga waa walaalkay.',
          whyAr: 'داخل جملة الصلة الفاعلية تُحذف أداة التركيز waa أو baa حتماً وتبقى واحدة فقط للجملة الرئيسية.',
        },
        {
          wrong: 'Dadka shaqeeyaan halkan.',
          right: 'Dadka halkan ka shaqeeya.',
          whyAr: 'في جملة الصلة التي تصف الفاعل لا تظل نون الجمع أو المد الطويل -aa؛ يُختصر الفعل إلى الصيغة الموصولة القصيرة (shaqeeya).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الصيغة الصحيحة لقول "الطفل الذي يبكي" (ooyaa = يبكي)؟',
          options: ['ilmaha waa ooyaya', 'ilmaha ooyaya / ooya', 'ilmaha uu ooyaa', 'ilmaha ooyaan'],
          answerIndex: 1,
          explanationAr: 'في الموصول الفاعلي نحذف waa ونُقصّر النهاية الممدودة -aa إلى -a (أو نستعمل ooyaya بالمد القصير الموصول).',
        },
        {
          promptAr: 'كيف نترجم "الطعام الذي أكلناه" (cunnay = أكلنا)؟',
          options: [
            'cuntada waa cunnay',
            'cuntada aan cunnay',
            'cuntada baa cunnay',
            'cuntada oo cunnay',
          ],
          answerIndex: 1,
          explanationAr: 'توضع أداة/ضمير الفاعل الموصول (aan = نحن) بين الموصوف والفعل دون waa أو baa: cuntada aan cunnay.',
        },
      ],
    },
    {
      id: 'so-b1-4',
      level: 'B1',
      titleAr: 'لواحق الاشتقاق الفعلي: السببية (-i / -sii) والتوجيه المكاني (soo / sii)',
      titleTarget: 'Dhaqdhaqaaqa (soo / sii) iyo Sababaynta (-i / -sii)',
      summaryAr:
        'تُضيف الصومالية قُبَيل الفعل الجسيمين الاتجاهيين soo (نحو المتكلم: ذهاباً وإياباً/نحونا) و sii (بعيداً عن المتكلم/في التقدم)، كما تحوّل الأفعال اللازمة إلى متعدية وسببية باللاحقتين -i و -sii.',
      formulas: [
        { labelAr: 'الحركة الاتجاهية', pattern: 'soo (باتجاهي / ثم أعود) | sii (بعيداً عني / مستمراً) + الفعل' },
        { labelAr: 'السببية', pattern: 'الجذر + -i / -ee / -sii (جعل شخصاً يقوم بالفعل)' },
      ],
      explanationAr: [
        'الزوج الاتجاهي soo و sii أساسيان في الصومالية اليومية: soo gal (ادخل هنا نحو المتكلم!) مقابل sii gal (ادخل إلى هناك مبتعداً)؛ soo noqo (عد إلى هنا!)؛ wax soo iibso (اذهب واشترِ شيئاً *وأحضره إلى هنا*).',
        'وعند اجتماع soo/sii مع حروف الجر الأربعة تأتي هذه الحروف قبلهما ثم soo/sii ثم الفعل: Waan kuu soo socdaa (أنا قادم إليك — ku + u + soo).',
        'اللاحقة السببية -i و -sii تصنع أفعالاً متعدية جديدة: bar (علّم) ← barsii، cab (اشرب) ← cabsiin (يُسقي/يروي)، fadhiiso (اجلس) ← fadhiisi (أجلِس شخصاً).',
      ],
      examples: [
        { target: 'Fadlan qolka soo gal!', ar: 'من فضلك ادخل إلى الغرفة (إلى حيث أنا)!' },
        { target: 'Waan sii tegayaa, nabadgelyo.', ar: 'أنا منطلق الآن (مبتعداً)، وداعاً.' },
        { target: 'Hooyadu waxay cabsiisay ilmaha caano.', ar: 'أسقت الأم الطفلَ حليباً (cabsii).' },
        { target: 'Dukaanka waxaan ka soo iibsaday rooti.', ar: 'ذهبتُ إلى المتجر واشتريتُ خبزاً وعدتُ (soo).' },
      ],
      mistakes: [
        {
          wrong: 'Waan soo tegayaa (عند توديع صديق ومغادرة مكانه بعيداً).',
          right: 'Waan sii tegayaa (أو Waan baxayaa).',
          whyAr: 'soo تعني حركة باتجاه المستمع/المتكلم أو الإتيان بشيء إليه، أما المغادرة بعيداً فتأخذ sii.',
        },
        {
          wrong: 'Waan soo kuu tegayaa (تقديم soo على حروف الجر).',
          right: 'Waan kuu soo tegayaa.',
          whyAr: 'الترتيب الإلزامي للحزمة: الضمير + حرف الجر + soo/sii + الفعل.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة المعبرة عن "أحضر لي الكرسي من الغرفة"؟',
          options: [
            'Qolka kursiga ka sii qaad.',
            'Qolka kursiga ka soo qaad.',
            'Qolka kursiga u sii qaad.',
            'Qolka kursiga la qaad.',
          ],
          answerIndex: 1,
          explanationAr: 'لأنك تطلب إحضار الشيء نحوك، نستخدم ka (من) متبوعاً بـ soo (نحوي): ka soo qaad.',
        },
        {
          promptAr: 'ما ترتيب العناصر الصحيح في "سأعود إليك"؟',
          options: ['Waan soo kuu noqonayaa', 'Waan kuu soo noqonayaa', 'Waan u ku soo noqonayaa', 'Waan sii kuu noqonayaa'],
          answerIndex: 1,
          explanationAr: 'kuu (ku+u) تسبق جسيم الاتجاه soo دائماً.',
        },
      ],
    },
    {
      id: 'so-b1-5',
      level: 'B1',
      titleAr: 'الروابط الزمنية والسببية (markii / sababtoo ah / si aan... u)',
      titleTarget: 'Weedhaha Waqtiga, Sababta iyo Ujeeddada',
      summaryAr:
        'تُصاغ الجمل الفرعية للزمان والغاية بأسماء مجردة أو روابط مثل markii ("عندما" في الماضي)، marka ("عندما" في الحاضر)، sababtoo ah ("لأن")، و si ... u ("لكي") المتبوعة بالصيغة المنصوبة (-o/-to).',
      formulas: [
        { labelAr: 'عندما (زماني)', pattern: 'marka (حاضر/مستقبل) / markii (ماضٍ) + ضمير الفاعل + الفعل الموصول' },
        { labelAr: 'لكي / من أجل (غاية)', pattern: 'si + ضمير الفاعل + u + الفعل في الصيغة المنصوبة (-o / -to / -no)' },
      ],
      explanationAr: [
        'الرابط الزمني markii (أصله mar+kii = تلك المرة التي) للماضي، و marka للحاضر أو التكرار: Markii aan imid guriga, qofna ma joogin (عندما وصلتُ إلى البيت لم يكن أحد موجوداً).',
        'انتبه لبنية الغاية الفصيحة: **si ... u** + الفعل المنتهي بـ -o! مثال: Waxaan u imid halkan si aan wax u barto (جئتُ إلى هنا لكي أتعلم — لاحظ u قبل barto وقلبها لـ -o!).',
        'للتعبير عن "لأن" نضع sababtoo ah (بسبب كونه) أو waxaa ugu wacan (السبب في ذلك هو) أو maxaa yeelay (إذ إن).',
      ],
      examples: [
        { target: 'Markii uu yimid, shirku wuu bilaabmay.', ar: 'عندما وصل، بدأ الاجتماع.' },
        { target: 'Waxaan baranayaa Soomaaliga si aan dadka ula hadlo.', ar: 'أتعلم الصومالية لكي أتحدث مع الناس (u + la → ula).' },
        { target: 'Ma aan imaanin shalay sababtoo ah waan bukay.', ar: 'لم أحضر أمس لأنني كنتُ مريضاً.' },
        { target: 'Marka ay qorraxdu dhacdo, hawadu way qaboobataa.', ar: 'عندما تغرب الشمس، يبرد الهواء.' },
      ],
      mistakes: [
        {
          wrong: 'Markii uu iman doonaa (خلط markii الماضي مع المستقبل).',
          right: 'Marka uu yimaado (عندما يأتي / سيأتي).',
          whyAr: 'اللاحقة -kii في markii تخص الماضي المحقق؛ أما الحاضر والمستقبل فيستخدمان marka مع المنصوب (-o).',
        },
        {
          wrong: 'Si aan wax bartaa.',
          right: 'Si aan wax u barto.',
          whyAr: 'التركيبة الغائية تتطلب حرف الجر u قبل الفعل وتقليب نهاية الفعل إلى -o (المنصوب).',
        },
      ],
      quiz: [
        {
          promptAr: 'أكمل جملة الغاية: "Waxaan u baxay si aan rooti ____." (أشتري خبزاً — soo iibso)',
          options: ['u soo iibsadaa', 'u soo iibsado', 'soo iibsaday', 'u soo iibsatay'],
          answerIndex: 1,
          explanationAr: 'بعد si ... u يجب أن ينتهي الفعل بالصيغة المنصوبة (-o): u soo iibsado.',
        },
        {
          promptAr: 'أي رابط زمني يناسب الفعل الماضي المحقق: "____ aan yimid magaalada..."؟',
          options: ['marka', 'markii', 'si', 'haddii'],
          answerIndex: 1,
          explanationAr: 'أداة التعريف الماضية -kii في markii تجعلها مخصصة للماضي: markii.',
        },
      ],
    },

    // ======================== B2 ========================
    {
      id: 'so-b2-1',
      level: 'B2',
      titleAr: 'الأفعال المختلطة والأفعال البادئة القديمة (Prefix Verbs: yahay / leeyahay / yaqaan)',
      titleTarget: 'Falalka Horgalaha Leh (Prefix Verbs: ahay, leeyahay, yaqaan, yimid)',
      summaryAr:
        'تحتفظ الصومالية بمجموعة صغيرة شديدة التواتر من الأفعال الأثرية التي تتصرف بإضافة سوابق أمام الجذر (مثل اللغات السامية!) لا بلواحق في آخره: yimid (أتى)، yaqaan (يعرف)، yiri (قال)، yaal (يقع)، yahay (يكون).',
      formulas: [
        { labelAr: 'سوابق الفاعل القديمة', pattern: 'i-/ø (أنا) | t- (أنت/هي) | y- (هو/هم) | n- (نحن)' },
      ],
      explanationAr: [
        'هذا الجدول لا غنى عنه لطلاقة المستوى المتقدم: الفعل yiri (قال): iri (قلتُ)، tiri (قلتَ/قالت)، yiri (قال)، niri (قلنا)، tiraahdeen (قلتم)، yiraahdeen (قالوا).',
        'الفعل yimid (جاء): imid (جئتُ)، timid (جئتَ/جاءت)، yimid (جاء)، nimid (جئنا)، yimaadeen (جاؤوا). والفعل yaqaan (يعرف): aqaan (أعرف)، taqaan (تعرف)، yaqaan (يعرف)، naqaan (نعرف)، yaqaannaan (يعرفون).',
        'الفعل المركب leeyahay (يمتلك، أصله la + yahay): leeyahay (يمتلك)، leedahay (تمتلك)، leenahay (نمتلك)، leeyihiin (يمتلكون). ونفيه: ma lihi (لا أملك)، ma lihid (لا تملك)، ma laha (لا يملك/تملك)!',
      ],
      table: {
        titleAr: 'تصريف أشهر الأفعال القديمة (البادئة) في الحاضر والماضي',
        headers: ['المعنى', 'أنا', 'أنت / هي', 'هو', 'نحن', 'هم'],
        rows: [
          ['جاء (ماضٍ)', 'imid', 'timid', 'yimid', 'nimid', 'yimaadeen'],
          ['قال (ماضٍ)', 'iri', 'tiri', 'yiri', 'niri', 'yiraahdeen'],
          ['يعرف (حاضر)', 'aqaan', 'taqaan', 'yaqaan', 'naqaan', 'yaqaannaan'],
          ['يملك (حاضر)', 'leeyahay', 'leedahay', 'leeyahay', 'leenahay', 'leeyihiin'],
          ['يقع/يوجد (مكان)', 'aal', 'taal', 'yaal', 'naal', 'yaalliin'],
        ],
      },
      examples: [
        { target: 'Wuxuu yiri: "Berri baan imanayaa."', ar: 'قال: "سآتي غداً."' },
        { target: 'Ma aqaan qofkaas magaciisa.', ar: 'لا أعرف اسم ذلك الشخص.' },
        { target: 'Gurigaygu wuxuu ku yaal bartamaha magaalada.', ar: 'يقع بيتي في وسط المدينة (yaal).' },
        { target: 'Lacag badan ma laha hadda.', ar: 'ليس لديه مال كثير الآن (نفي leeyahay).' },
      ],
      mistakes: [
        {
          wrong: 'Iyadu way yiri...',
          right: 'Iyadu waxay tiri...',
          whyAr: 'الأفعال القديمة البادئة تأخذ سابقة التأنيث t- للمؤنث المفرد: tiri (قالت)، timid (جاءت)، taqaan (تعرف).',
        },
        {
          wrong: 'Ma leeyahay lacag (في النفي).',
          right: 'Ma lihi / Ma laha lacag.',
          whyAr: 'فعل الملكية المنفي يتحول إلى صيغة مختزلة خاصة: ma lihi (لا أملك)، ma laha (لا يملك/لا تملك/لا يملكون).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الصيغة الصحيحة لقول "المكتبة تقع بجانب الجامعة" (maktabad = مكتبة مؤنثة، yaal = يقع)؟',
          options: [
            'Maktabaddu waxay ku yaal jaamacadda agteeda.',
            'Maktabaddu waxay ku taal jaamacadda agteeda.',
            'Maktabaddu way yaalliin.',
            'Maktabaddu waxay ku aal.',
          ],
          answerIndex: 1,
          explanationAr: 'للمؤنث المفرد (maktabadda) يأخذ الفعل البادئ yaal سابقة التأنيث t-: ku taal.',
        },
        {
          promptAr: 'ما ماضي "نحن قلنا" من الفعل البادئ yiri؟',
          options: ['yirnay', 'niray', 'niri', 'tiri'],
          answerIndex: 2,
          explanationAr: 'نحن تأخذ السابقة n- في الأفعال البادئة القديمة: niri.',
        },
      ],
    },
    {
      id: 'so-b2-2',
      level: 'B2',
      titleAr: 'الجمل الشرطية الحقيقية والافتراضية (haddii ... lahaa)',
      titleTarget: 'Weedhaha Shuruudda (Real & Counterfactual Conditionals)',
      summaryAr:
        'تبدأ الجملة الشرطية في الصومالية بـ haddii ("إذا/لو") مع الفعل في الحاضر أو الماضي، وللشرط الافتراضي غير المتحقق في الماضي أو الحاضر نجمع المصدر مع صيغة الماضي من الفعل المساعد lahaa ("لكان/لو كان")!',
      formulas: [
        { labelAr: 'الشرط الممكن', pattern: 'haddii + ضمير + الفعل (منصوب -o أو ماضٍ) ← جواب مستقبل (doonaa)' },
        { labelAr: 'الشرط الافتراضي (لو)', pattern: 'haddii + ضمير + المصدر + lahaa (أو lahayd) ← waxaa + ضمير + المصدر + lahaa' },
      ],
      explanationAr: [
        'في الشرط الممكن ("إذا درستَ، فستنجح"): Haddii aad si fiican wax u barato, waad guulaysan doontaa (لاحظ الصيغة المنصوبة بعد haddii أو صيغة الماضي الدال على الإنجاز: Haddii aad baratid).',
        'في الشرط الخيالي غير الواقع ("لو كان... لكان"): يتصرف الفعل المساعد **lahaa** (من leeyahay في الماضي التخيلي) بعد المصدر المجرد: Haddii aan lacag haysan lahaa, baabuur baan iibsan lahaa (لو كنتُ أملك مالاً، لاشتريتُ سيارة).',
        'نفي الشرط يستخدم haddii aan ... -n / haddii kale ("وإلا"): Haddii aadan iman (إذا لم تأتِ — aad + aan → aadan).',
      ],
      examples: [
        { target: 'Haddii uu roobku da’o, beeruhu way bixi doonaan.', ar: 'إذا هطل المطر، فستنمو المحاصيل.' },
        { target: 'Haddii aan ogaan lahaa, kuuma aanan sheegeen.', ar: 'لو كنتُ أعلم، لما أخبرتُك.' },
        { target: 'Haddii aad daashay, waxaad u baahan tahay nasasho.', ar: 'إذا تعبتَ، فأنت بحاجة إلى راحة.' },
        { target: 'Haddii aadan degdegin, waad ka habsaami doontaa.', ar: 'إذا لم تُسرع، فستتأخر.' },
      ],
      mistakes: [
        {
          wrong: 'Haddii aad tegi doontaa (وضع doonaa داخل شرط haddii).',
          right: 'Haddii aad tagto (أو tagtid).',
          whyAr: 'جملة الشرط بعد haddii تستخدم الحاضر المنصوب (-o/-tid) لا صيغة المستقبل doonaa.',
        },
        {
          wrong: 'Haddii aan heli lahaa, waan tagay.',
          right: 'Haddii aan heli lahaa, waan tegi lahaa.',
          whyAr: 'الشرط الافتراضي غير المتحقق يتطلب صيغة (المصدر + lahaa) في كل من فعل الشرط وجوابه.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "لو كانت لديها سيارة، لسافرتْ"؟',
          options: [
            'Haddii ay baabuur haysato, way safri doontaa.',
            'Haddii ay baabuur haysan lahayd, way safri lahayd.',
            'Haddii ay baabuur haysatay, way safartay.',
            'Haddii ay baabuur haysan lahaa, way safri lahayd.',
          ],
          answerIndex: 1,
          explanationAr: 'لأن الفاعل مؤنث مفرد (هي)، يُصرف المساعد التخييلي بالصيغة المؤنثة lahayd في الطرفين.',
        },
        {
          promptAr: 'ما ناتج دمج "aad + aan" في الشرط المنفي؟',
          options: ['aadan', 'aadna', 'inaan', 'yadan'],
          answerIndex: 0,
          explanationAr: 'aad (أنت) + aan (أداة النفي الفرعية) تندمجان في aadan: Haddii aadan iman.',
        },
      ],
    },
    {
      id: 'so-b2-3',
      level: 'B2',
      titleAr: 'الماضي المستمر الاعتيادي (jirey) والفعل التفاعلي والمنفي الفرعي',
      titleTarget: 'Tagtada Caadiga ah (jirey) iyo Diidmada Weedha Hoose (aanan / aan)',
      summaryAr:
        'تُصاغ العادة الماضية ("كان معتاداً أن يفعل") بإلحاق الفعل المساعد jiray بالمصدر، بينما يُنفى أي فعل في الجمل الموصولة أو الفرعية بأداة النفي الفرعية aan (لا ma!) مع نهاية -n/-in.',
      formulas: [
        { labelAr: 'الاعتياد في الماضي (used to)', pattern: 'المصدر + jiray / jirtay / jireen' },
        { labelAr: 'نفي الجمل الفرعية والموصولة', pattern: 'ضمير الفاعل + aan (+ حرف جر) + الجذر + -in / -n' },
      ],
      explanationAr: [
        'الفرق حاسم بين النفي في الجملة المستقلة (ma) والنفي في الجملة الفرعية/الشرطية/الموصولة (**aan**): Ninka ma iman (الرجل لم يأتِ — جملة مستقلة) مقابل Ninka aan iman (الرجل الذي لم يأتِ — صلة!).',
        'الفعل المساعد jir ("يوجد/يبقى") مع المصدر يعبر بدقة عن الروتين الماضي الذي انقطع: Markii aan yaraa, kubbad baan ciyaari jiray (عندما كنتُ صغيراً، كنتُ ألعب الكرة).',
        'كما يمكن استعمال jir في الحاضر بمعنى التكرار ("اعتاد أن"): Waan tagi jiraa (أذهب عادة بين الحين والآخر).',
      ],
      examples: [
        { target: 'Berigii hore dadku warqado ayay diri jireen.', ar: 'في الزمن السابق اعتاد الناس إرسال الرسائل.' },
        { target: 'Ardayga aan shaqada qaban lama abaalmarin doono.', ar: 'الطالب الذي لم يُنجز العمل لن يُكافأ.' },
        { target: 'Waxaan jeclahay meesha aan buuqa lahayn.', ar: 'أحب المكان الذي لا يوجد فيه ضجيج (aan ... lahayn).' },
        { target: 'Iyadu subaxdii way ordi jirtay.', ar: 'كانت هي معتادة على الجري في الصباح.' },
      ],
      mistakes: [
        {
          wrong: 'Ninka ma iman waa walaalkay.',
          right: 'Ninka aan iman waa walaalkay.',
          whyAr: 'داخل جملة الصلة أو أي جملة تابعة لا تستخدم ma أبداً، بل أداة النفي الفرعية aan.',
        },
        {
          wrong: 'Waxaan ciyaaray jiray kubbad.',
          right: 'Waxaan ciyaari jiray kubbad.',
          whyAr: 'قبل الفعل المساعد jiray يأتي الفعل الرئيسي في صيغة المصدر المجرد (ciyaari) لا الماضي.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما وظيفة الكلمة "jireen" في "Waxay ku noolaan jireen miyiga"؟',
          options: [
            'تدل على المستقبل البعيد',
            'تدل على عادة ماضية مستمرة (كانوا معتادين على العيش في الريف)',
            'تفيد الأمر المباشر',
            'تنفي الحدث في الحاضر',
          ],
          answerIndex: 1,
          explanationAr: 'المصدر + jiray/jirtay/jireen هو التركيب القياسي للعادات الماضية المنقضية.',
        },
        {
          promptAr: 'اختر النفي الصحيح في جملة الصلة: "Buugga ____ la akhrin..." (الكتاب الذي لم يُقرأ)',
          options: ['ma', 'aan', 'ha', 'waa'],
          answerIndex: 1,
          explanationAr: 'الجمل الموصولة والفرعية تنفى بالأداة aan (aan la akhrin) لا ma.',
        },
      ],
    },
    {
      id: 'so-b2-4',
      level: 'B2',
      titleAr: 'المقارنة والترجيح بـ (ka ... badan / ka ... fiican) والمنصوب التمناوي (ha)',
      titleTarget: 'Isbarbardhigga (ka ... ah) iyo Rajada (ha / aan)',
      summaryAr:
        'تفتقر الصفات الصومالية لصيغة تفضيل مستقلة مثل "أكبر"، لذا تُبنى المقارنة عبر إدخال حرف الجر ka ("من") قبل الصفة أو الفعل، كما تُستخدم ha للطلب المهذب غير المباشر أو الدعاء ("فليـ...").',
      formulas: [
        { labelAr: 'المقارنة', pattern: 'المفضل + wuu/way + ka + الصفة + yahay/tahay + المفضل عليه (أو المفضل عليه + baa/ayaa + المفضل + ka + صفة)' },
        { labelAr: 'الطلب للغائب والمتكلم (Optative)', pattern: 'ha + الضمير/الفعل بالصيغة المنصوبة (-o / -to) | aan + الفعل (-no)' },
      ],
      explanationAr: [
        'بما أن الصفة تسبق فعل الكينونة أو الفعل الوصفي، يدخل حرف الجر ka ("عن/مقارنة بـ") قبل الصفة مباشرة: Gurigaygu wuu ka weyn yahay gurigaaga (بيتي أكبر من بيتك — حرفياً: عن بيتك أكبر).',
        'للتفضيل المطلق نستخدم dhammaan أو kulli مع ka: Waa buugga ugu fiican (إنه أفضل كتاب — لاحظ u + ka → **ugu** + الصفة!).',
        'لاحظ التركيب الدقيق للصيغة التمناوية/الدعاء: Ilaahay ha ku barakeeyo (باركَك الله)، Aan tagno (هيا بنا نذهب — لاحظ aan + مصدر الجمع بالمنصوب -no).',
      ],
      examples: [
        { target: 'Cali wuu ka dheer yahay Axmed.', ar: 'علي أطول من أحمد.' },
        { target: 'Tani waa magaalada ugu quruxda badan dalka.', ar: 'هذه هي أجمل مدينة في البلاد (ugu = الأعلى تفضيلاً).' },
        { target: 'Aan bilowno casharka maanta.', ar: 'هيا لنبدأ درس اليوم (aan + -no).' },
        { target: 'Nabad ha ku soo gaarto.', ar: 'فليصلك السلام (دعاء بصيغة التمني بالمنصوب -o).' },
      ],
      mistakes: [
        {
          wrong: 'Cali wuu weyn yahay ka Axmed.',
          right: 'Cali wuu ka weyn yahay Axmed (أو Cali Axmed buu ka weyn yahay).',
          whyAr: 'حرف المقارنة ka يقع دائماً في الحزمة القبل-فعلية قبل الصفة مباشرة لا بعدها.',
        },
        {
          wrong: 'Waa buugga ka fiican (قاصداً التفضيل المطلق "الأفضل").',
          right: 'Waa buugga ugu fiican.',
          whyAr: 'ka للمقارنة بين طرفين ("أفضل من")، بينما التفضيل الأعلى المطلق يجمع u + ka في ugu.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما أصل الأداة التفضيلية "ugu" في "ugu muhiimsan" (الأكثر أهمية)؟',
          options: ['waa + ku', 'u + ka (تحت التفضيل الأعلى)', 'ka + la', 'baa + u'],
          answerIndex: 1,
          explanationAr: 'تتحد u + ka في ugu لتصنع صيغة أفعل التفضيل المطلقة (most / -est).',
        },
        {
          promptAr: 'ما الجملة المعبرة عن الاقتراح "هيا نأكل الآن"؟',
          options: ['Waan cunnaa hadda.', 'Aan cunno hadda.', 'Ha cunin hadda.', 'Ma cunno hadda.'],
          answerIndex: 1,
          explanationAr: 'استهلال الجملة بـ aan مع الصيغة المنصوبة لـ "نحن" (-no) ينشئ صيغة الاقتراح "لنـ...".',
        },
      ],
    },
    {
      id: 'so-b2-5',
      level: 'B2',
      titleAr: 'الأسماء المشتقة من الأفعال والصفات (Nominalization: -itaan, -niin, -nimo)',
      titleTarget: 'Magac-samaynta (-nimo, -itaan, -sho, -id)',
      summaryAr:
        'تُحوّل الصومالية الأفعال والصفات إلى أسماء مجردة ومصادر صناعية بدقة بالغة باستخدام لواحق اشتقاقية قياسية مثل -nimo و -tooyo للمفاهيم المعنوية، و -id/-itaan/-sho لمصادر الأفعال.',
      formulas: [
        { labelAr: 'الصفات والأسماء المجردة', pattern: 'الاسم/الصفة + -nimo (مذكر) ← -nimada (مؤنث عند التعريف!)' },
        { labelAr: 'مصدر الفعل (Verbal Noun)', pattern: 'تصريف 1: جذر + -id/-itaan (مؤنث) | تصريف 2: جذر + -n/-nimo | تصريف 3: -sho (مؤنث)' },
      ],
      explanationAr: [
        'اللاحقة -nimo توازي التاء المربوطة في العربية ("-ية"): Soomaalinimo (الصومالية/الهوية)، saaxiibnimo (الصداقة)، xorriyad / xornimo (الحرية)، gobannimo (الكرامة/الاستقلال)، masuuliyad (المسؤولية).',
        'تُشتق مصادر التصريف الأول بـ -id (مؤنث: akhrid أو akhris قراءة، qorid كتابة، cunid أكل)، ومصادر التصريف الثاني بـ -n (مؤنث: samayn صنع)، ومصادر التصريف الثالث بـ -sho (مؤنث: barasho التعلّم، qabasho الإمساك/الأداء، iibsasho الشراء).',
        'تعمل هذه المصادر كأسماء كاملة تقبل أداة التعريف المؤنثة (-ta/-da) وضمائر الملكية والتركيز!',
      ],
      examples: [
        { target: 'Barashada afka Soomaaligu way fududahay.', ar: 'تعلّم اللغة الصومالية سهل (barasho + da).' },
        { target: 'Saaxiibnimadu waa wax qaali ah.', ar: 'الصداقة شيء ثمين (saaxiibnimo + da).' },
        { target: 'Qoridda sheekada waxay qaadatay laba bilood.', ar: 'استغرقت كتابة القصة شهرين.' },
        { target: 'Midnimada ummaddu waa furaha horumarka.', ar: 'وحدة الأمة هي مفتاح التقدم.' },
      ],
      mistakes: [
        {
          wrong: 'Barashaka afka.',
          right: 'Barashada afka.',
          whyAr: 'المصادر المشتقة المنتهية بـ -sho و -nimo و -id كلها مؤنثة نحوياً في الصومالية، فتأخذ أداة التعريف المؤنثة -da/-ta.',
        },
        {
          wrong: 'Qoraynta buugga (خلط لاحقة تصريف 2 بتصريف 1).',
          right: 'Qoridda / Qorista buugga.',
          whyAr: 'qor من التصريف الأول، لذا مصدره المصدري يأخذ -id أو -is (qorid / qoris) لا -n الخاصة بالتصريف الثاني.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما المصدر المشتق الصحيح من الفعل الوسطي baro (يتعلم — تصريف 3)؟',
          options: ['barid', 'barasho', 'barniin', 'barayn'],
          answerIndex: 1,
          explanationAr: 'أفعال التصريف الثالث المنتهية بـ -o تشتق مصادرها غالباً باللاحقة -sho: barasho.',
        },
        {
          promptAr: 'ما أداة التعريف المناسبة للاسم المجرد "midnimo" (الوحدة)؟',
          options: ['midnimoka', 'midnimada', 'midnimosha', 'midnimoga'],
          answerIndex: 1,
          explanationAr: 'كل الأسماء المنتهية بـ -nimo مؤنثة نحوياً، فتُعرَّف بـ -da (midnimada).',
        },
      ],
    },

    // ======================== C1 ========================
    {
      id: 'so-c1-1',
      level: 'C1',
      titleAr: 'فائض المبتدأ وحالة الرفع الخاصة (Subject Marking Tone & -u/-i)',
      titleTarget: 'Kiiska Yeelaha (Nominative Subject Suffix -u / -i & Tone Shift)',
      summaryAr:
        'في سمة نحوية فريدة عالمياً، تُوسم الصومالية *الفاعل* الظاهر المتأخر (أو غير المركَّز بـ baa) بحالة الرفع (Subject Case): فتتحول أداة التعريف من -ka/-ta إلى -ku/-tu، أو تنتقل النبرة لخفض الصوت الأخير!',
      formulas: [
        { labelAr: 'وسم الفاعل غير المركَّز', pattern: 'أداة التعريف -ka/-ta تصبح -ku/-tu | الضمير المنفصل -a تصبح -u (anigu, isagu)' },
        { labelAr: 'الفاعل المؤنث النكرة', pattern: 'إضافة اللاحقة الصوتية -i عند النهاية الساكنة (naagi، gabadhi)' },
      ],
      explanationAr: [
        'هذا الفارق الدقيق هو الفاصل الأكبر بين المتعلم المتوسط والمتقن C1: تأمل: Ninka (مفعول به / مطلق) مقابل Ninku (فاعل غیر مركّز بـ baa!). مثال: Ninku wuu tegay (ذهب الرجلُ — الفاعل هنا ninku، أما لو رُكِّز بـ baa عاد إلى -a: Ninka baa tegay!).',
        'كذلك الضمائر: Aniga baa (ركزتُ أنا: -a) مقابل Anigu waxaan ahay... (أنا غير مركز بـ baa: -u).',
        'قاعدة ذهبية: لا يجتمع أبداً الاسم الموسوم بـ -ku/-tu مع أداة التركيز المباشر baa/ayaa بعده! فالتركيز بـ baa يعيد الاسم إلى حالته المطلقة (-ka/-ta/-a).',
      ],
      examples: [
        { target: 'Macallinku wuu sharaxay casharka.', ar: 'شرحَ المعلمُ الدرسَ (macallin-ku فاعل).' },
        { target: 'Macallinka baa sharaxay casharka.', ar: 'المعلمُ *هو الذي* شرح الدرسَ (عاد إلى -ka بسبب baa).' },
        { target: 'Naagi waxay keentay biyo.', ar: 'أحضرت امرأةٌ (نكرة فاعل بـ -i) ماءً.' },
        { target: 'Magaaladu way ballaaratay sanadihii dambe.', ar: 'اتسعت المدينةُ في السنوات الأخيرة (magaala-du).' },
      ],
      mistakes: [
        {
          wrong: 'Macallinku baa yimid shalay.',
          right: 'Macallinka baa yimid shalay (أو Macallinku wuu yimid shalay).',
          whyAr: 'الاسم المركَّز قبل baa/ayaa لا يأخذ حالة الرفع -u؛ بل يلتزم بالصيغة المطلقة -ka/-ta.',
        },
        {
          wrong: 'Aniga waxaan rabaa shaah (إهمال -u في المبتدأ غير المركز بـ baa).',
          right: 'Anigu waxaan rabaa shaah.',
          whyAr: 'عند افتتاح الجملة بالضمير المنفصل ثم waxaa/waa يأخذ الضمير حالة الرفع -u: anigu، adigu، isagu، iyadu.',
        },
      ],
      quiz: [
        {
          promptAr: 'لماذا جاءت الكلمة "wiilku" بـ -ku في "Wiilku kubbad buu ciyaarayaa" بينما في "Wiilka baa ciyaaraya" بـ -ka؟',
          options: [
            'الأولى جمع والثانية مفرد',
            'في الأولى wiilku فاعل غير مركز (أُجبر على حالة الرفع -u)، وفي الثانية رُكز بـ baa فعاد إلى الحالة المطلقة -a',
            'الأولى ماضٍ والثانية مستقبل',
            'للتفريق بين المذكر والمؤنث',
          ],
          answerIndex: 1,
          explanationAr: 'أداة التركيز baa تلغي علامة حالة الفاعل -u وتُبقي الاسم في صيغته الأساسية المطلقة (-ka/-ta).',
        },
        {
          promptAr: 'أكمل بالصيغة الصحيحة: "____ waxay akhrisay buugga." (الفتاة: gabadhda / gabadhdu)',
          options: ['Gabadhda', 'Gabadhdu', 'Gabadhka', 'Gabadhi baa'],
          answerIndex: 1,
          explanationAr: 'الفاعل المعرف مع أداة الإخبار المؤخر waxay يأخذ لاحقة الفاعل المضمومة -du: Gabadhdu (أو Gabadhu).',
        },
      ],
    },
    {
      id: 'so-c1-2',
      level: 'C1',
      titleAr: 'أزواج الجسيمات الحركية والمكانيّة المدمجة في الحزمة الفعلية (Preverbal Stacking)',
      titleTarget: 'Isku-dhafka Qaybta Hor-falka (Complex Preverbal Chains)',
      summaryAr:
        'تتحد عدة حروف جر وضمائر داخل حزمة صوتية واحدة تسبق الفعل، وتخضع لقوانين تغيّر صامتة منتظمة (مثل k→g، و t/l→sh، و u+ka→ugu، و ku+u→kuu).',
      formulas: [
        { labelAr: 'تسلسل الحزمة الكامل', pattern: 'ضمير المفعول (i/ku/na/idin/is) + حرفا الجر (1 + 2: u/ku/ka/la) + soo/sii + الفعل' },
      ],
      explanationAr: [
        'الترتيب النسبي لأي حرفي جر مجتمعين معاً في الحزمة ثابت أبداً: **u → ku → ka → la**! (لا يأتي ka قبل u أبداً، ولا la قبل ku).',
        'عندما يتلاحق حرفان تنشأ اندماجات ثابتة لا بد من حفظها: u + ku = **ugu** ("بـ / لأجله في")، u + ka = **uga** ("لأجله من/عن")، u + la = **ula** ("لأجله مع")، ku + ka = **kaga** ("به من/أكثر من في")، ka + la = **kala** ("من/عن مع = تفريق/بين بعضهم").',
        'ومع المجهول la في البداية: la + u + ka → **looga**، la + u + ku → **loogu**، la + ka + ka → **lagaga**!',
      ],
      table: {
        titleAr: 'جدول الاندماجات الذهبية لحروف الجر المركبة',
        headers: ['العناصر المندمجة', 'الناتج الصوتي', 'المعنى الوظيفي', 'مثال'],
        rows: [
          ['u + ka', 'uga', 'عن / من أجل (لـ + من)', 'Waan uga mahadceliyay (شكرتُه على ذلك)'],
          ['u + ku', 'ugu', 'له في / بـ / التفضيل الأعلى', 'Waan ugu tegay (ذهبتُ إليه في...)'],
          ['u + la', 'ula', 'له مع / نحوه', 'Si fiican baan ula dhaqmay (تعاملتُ معه بلطف)'],
          ['ku + ka', 'kaga', 'بسبب / من مكان في', 'Shaqada buu kaga baxay (خرج به من العمل)'],
          ['ka + la', 'kala', 'مختلف / متفرق / بين بعضهم', 'Way kala tegeen (تفرّقوا / ذهب كل في طريق)'],
          ['la + u + ka', 'looga', 'يُستخدم من أجله / عنه (مجهول)', 'Waxaa looga hadlay shirka (تُحدث عنه في الاجتماع)'],
        ],
      },
      examples: [
        { target: 'Arrintaas waxaan uga hadli doonnaa kulanka dambe.', ar: 'سنتحدث عن تلك المسألة في الاجتماع القادم (u+ka → uga).' },
        { target: 'Fikradaha dadku way kala duwan yihiin.', ar: 'تختلف آراء الناس بعضها عن بعض (ka+la → kala).' },
        { target: 'Aad baan kaaga mahadcelinayaa caawimaaddaada.', ar: 'أشكرك كثيراً على مساعدتك (ku+u+ka → kaaga!).' },
        { target: 'Qalabkan waxaa loogu talagalay waxbarashada.', ar: 'هذا الجهاز مخصص (أُعدّ لأجله) للتعليم (la+u+ku → loogu).' },
      ],
      mistakes: [
        {
          wrong: 'Waan ka u mahadceliyay.',
          right: 'Waan uga mahadceliyay.',
          whyAr: 'حرف u يسبق ka دائماً ويندمجان معاً إلى uga بتلين الصامت k إلى g.',
        },
        {
          wrong: 'Waxaa u la hadlay.',
          right: 'Waxaa loola hadlay (إن كانت مجهولة) أو Waxay ula hadashay (هي تحدثت معه).',
          whyAr: 'انتبه لعدم الخلط بين أداة المجهول la (التي تتقدم وتنتج loo-) وحرف الجر "مع" la (الذي يتأخر بعد u ليعطي ula).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما أصل الحزمة المركبة "kaaga" في "Aad baan kaaga mahadcelinayaa" (أشكرك على ذلك)؟',
          options: ['ku (أنت) + u (لـ) + ka (عن)', 'la + ka', 'ka + u', 'na + u'],
          answerIndex: 0,
          explanationAr: 'أصلها الضمير المخاطب ku + u (لـ) + ka (على/عن) ← وتندمج جميعها في kaaga.',
        },
        {
          promptAr: 'ماذا تعني kala في الجملة "Labada magaalo way kala fog yihiin"؟',
          options: ['المدينتان قريبتان', 'المدينتان بعيدتان عن بعضهما البعض', 'المدينتان لا توجدان', 'المجهول'],
          answerIndex: 1,
          explanationAr: 'اجتماع ka + la في الحزمة القبل-فعلية يؤدي معنى التباعد والتمايز المتبادل ("عن بعضهما / مختلف").',
        },
      ],
    },
    {
      id: 'so-c1-3',
      level: 'C1',
      titleAr: 'أفعال التملك والصفات الفعلية (Hybrid / Stative Verbs with -an / -san)',
      titleTarget: 'Falalka Sifaysan iyo Dhismaha Sifooyinka (-an / -san)',
      summaryAr:
        'تُصاغ الكثير من الصفات في الصومالية باشتقاقها من جذور أفعال عبر اللواحق الوصفية -an / -san ("في حالة كذا")، وتدخل هذه الصفات مع فعل الكينونة لتؤدي وظيفة الحاضر التام المستمر للحالة.',
      formulas: [
        { labelAr: 'الصفات المشتقة للحالة', pattern: 'الجذر + -an / -san (مثل: furan مفتوح، xiran مغلق، faraxsan سعيد) + yahay' },
      ],
      explanationAr: [
        'الفرق بين الفعل التام والصفة الحالية بـ -an/-san جوهري: Albaabka waa la furay (فُتح البابُ للتو — حدث ماضٍ)، مقابل Albaabku waa furan yahay (البابُ مفتوحٌ الآن — حالة راهنة!).',
        'أمثلة لا غنى عنها: fur (يفتح) ← furan (مفتوح)، xir (يغلق) ← xiran (مغلق)، buux (يملأ) ← buuxa/buuxsan (ممتلئ)، diyaari (يجهز) ← diyaar / diyaarsan (جاهز)، qor (يكتب) ← qoran (مكتوب).',
        'لاحظ أيضاً: بعض الصفات لا تشتق من أفعال لكنها تأخذ نفس الترتيب مع فعل الكينونة: waa weyn yahay (كبير)، waa yar yahay (صغير)، waa dheer yahay (طويل) — وفي الموصول تصبح صيغتها ah: nin dheer / nin weyn (بإسقاط yahay، أو ah للمنصوب المنسوب).',
      ],
      examples: [
        { target: 'Dukaanku weli wuu furan yahay.', ar: 'المتجر ما زال مفتوحاً الآن.' },
        { target: 'Casharku wuxuu ku qoran yahay buugga.', ar: 'الدرس مكتوب في الكتاب.' },
        { target: 'Ardaydu way diyaarsan yihiin imtixaanka.', ar: 'الطلاب مستعدون للامتحان.' },
        { target: 'Waxaan rabaa qol nadiif ah oo deggan.', ar: 'أريد غرفة نظيفة وهادئة (لاحظ ah في النكرة الموصوفة!).' },
      ],
      mistakes: [
        {
          wrong: 'Waxaan rabaa buug wanaagsan yahay.',
          right: 'Waxaan rabaa buug wanaagsan (أو buug ahmid / wanaagsan).',
          whyAr: 'الصفة التالية للاسم مباشرة كصفة نعتية لا تأخذ فعل الكينونة الطويل yahay؛ قد تأخذ الكلمة المختصرة ah مع الأسماء أو بعض الصفات المركبة (buug qorani / nin macallin ah) ولا تأخذ yahay.',
        },
        {
          wrong: 'Albaabku waa xiray.',
          right: 'Albaabku waa xiran yahay (للحالة) أو Albaabka waa la xiray (للفعل المجهول).',
          whyAr: 'xiray ماضٍ مبني للمعلوم ("أغلقَ")، لوصف حالة الباب بأنه "مغلق" نستخدم الصفة الحالية xiran + yahay.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة المعبرة عن حالة "الغرفة مرتبة/نظيفة الآن" (nadiifi = ينظف، diyaari = يرتب)؟',
          options: [
            'Qolku wuu diyaariyay.',
            'Qolku waa diyaarsan yahay.',
            'Qolka waa la diyaariyaa.',
            'Qolku wuu diyaarin doonaa.',
          ],
          answerIndex: 1,
          explanationAr: 'إضافة اللاحقة -san مع فعل الكينونة (diyaarsan yahay) يعبر عن الحالة الثابتة الناتجة.',
        },
        {
          promptAr: 'متى نستخدم الصيغة "ah" بعد الصفة أو الاسم الوصفي بدلاً من "yahay"؟',
          options: [
            'في الزمن الماضي فقط',
            'في النعت الموصول غير التام عندما يصف الاسمَ نعتٌ أو اسم مضاف كصفة ("شخصٌ طبيبٌ")',
            'في صيغة الأمر',
            'في حالة النفي بـ ma',
          ],
          answerIndex: 1,
          explanationAr: 'ah هي الصيغة الموصولة المختصرة لفعل الكينونة yahay وتلزم الصفة النعتية الاسمية مثل nin dhakhtar ah (رجلٌ هو طبيب).',
        },
      ],
    },
    {
      id: 'so-c1-4',
      level: 'C1',
      titleAr: 'التصريف الكلي للنسب والمصادر والظرفية الزمانية (in / inta / illaa / inkastoo)',
      titleTarget: 'Xiriiriyayaasha Sare (in "that", inkastoo "although", inta "while")',
      summaryAr:
        'تُربط جمل المفعولية ("أنّ") بكلمة in المسبوقة أو المتبوعة بالضمير المتصل، وتُعبر التراكيب المعقدة عن التزامن ("بينما" بـ inta) والاستدراك ("على الرغم من أن" بـ inkastoo) والغاية الزمنية ("حتى" بـ illaa).',
      formulas: [
        { labelAr: 'جمل "أنّ" (Complementizer in)', pattern: 'in + ضمير الفاعل (inaan/inaad/inuu/inay) + الجملة الفرعية (بدون waa!)' },
        { labelAr: 'الاستدراك (Although)', pattern: 'inkastoo + ضمير + الفعل الموصول (بصيغة التوكيد/الصلة) ← الجملة الرئيسية' },
      ],
      explanationAr: [
        'الرابط **in** يدل على المصدر المؤول ("أنّ"): Waxaan rajaynayaa inaad caafimaad qabto (آمل أن تكون بصحة جيدة)، Waxay sheegeen inay iman doonaan (قالوا إنهم سيأتون).',
        'لاحظ اندماج in مع الضمائر: in + aan = inaan، in + aad = inaad، in + uu = inuu، in + ay = inay! ولا تدخل waa أبداً بعد in.',
        'الأداة **inkastoo** (أصلها: مهما كثر و...) تُتبع بجملة تامة في صيغة الصلة والنتيجة بـ haddana / balse: Inkastoo roobku da’ay, haddana way yimaadeen (مع أن المطر هطل، غير أنهم جاؤوا).',
      ],
      examples: [
        { target: 'Waxaan filayaa inuu shirkii dhammaaday.', ar: 'أعتقد أن الاجتماع قد انتهى.' },
        { target: 'Waxaa lagama maarmaan ah inaan ilaalinno deegaanka.', ar: 'من الضروري أن نحافظ على البيئة.' },
        { target: 'Inkastoo ay daalan tahay, haddana way shaqaynaysaa.', ar: 'على الرغم من أنها متعبة، إلا أنها ما زالت تعمل.' },
        { target: 'Halkan sug inta aan ka soo noqonayo.', ar: 'انتظر هنا بينما / ريثما أعود.' },
      ],
      mistakes: [
        {
          wrong: 'Waxaan ogahay inuu waa yimid.',
          right: 'Waxaan ogahay inuu yimid.',
          whyAr: 'داخل الجملة المصدّرة بـ in (أنّ) لا تُستخدم أداة التركيز الرئيسية waa أو baa مطلقاً.',
        },
        {
          wrong: 'Waxaan rajaynayaa inuu imanayaa (استعمال الممدود الرئيسي في الرغبة).',
          right: 'Waxaan rajaynayaa inuu yimaado (أو iman doono).',
          whyAr: 'بعد أفعال الأمل والرغبة والوجوب (rajee، rab، khasab ah) يأتي الفعل بعد in في الصيغة المنصوبة (-o) أو المستقبل doono.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "قالوا إنهم لم يفهموا"؟',
          options: [
            'Waxay yiraahdeen ma ay fahmin.',
            'Waxay yiraahdeen inay aanay fahmin (أو inaysan fahmin).',
            'Waxay yiraahdeen inay waa fahmin.',
            'Waxay yiraahdeen waa inay fahmin.',
          ],
          answerIndex: 1,
          explanationAr: 'نجمع in + ay + أداة النفي الفرعية aan/aysan مع نهاية الماضي المنفي (-in): inaysan fahmin.',
        },
        {
          promptAr: 'ماذا تعني الكلمة المركبة "inkastoo"?',
          options: ['بسبب أن', 'لكي', 'على الرغم من أن / مع أن', 'بمجرد أن'],
          answerIndex: 2,
          explanationAr: 'inkastoo تفيد الاستدراك والتعارض ("مع أن / بالرغم من أن").',
        },
      ],
    },
    {
      id: 'so-c1-5',
      level: 'C1',
      titleAr: 'التوكيد بـ xitaa و keligii و is- (الضمير الانعكاسي والمشترك)',
      titleTarget: 'Is- (Reflexive/Reciprocal) iyo Xoojinta (keligii / xitaa / dhammaan)',
      summaryAr:
        'يُستخدم الضمير الثابت **is** داخل الحزمة القبل-فعلية للتعبير عن الانعكاس ("نفسه") أو التبادل ("بعضهم بعضاً")، بينما يدل الاسم المركب keli- ("وحده") و xitaa ("حتى") على التخصيص البلاغي.',
      formulas: [
        { labelAr: 'الانعكاس والتبادل', pattern: 'is (+ حرف جر: u / ku / ka / la) + الفعل' },
        { labelAr: 'الحصر الفردي', pattern: 'keligay (وحدي) / keligaa (وحدك) / keligii (وحده) / keligeed (وحدها) / keligood (وحدهم)' },
      ],
      explanationAr: [
        'التراكيب الشائعة مع الضمير الانعكاسي is: is arag (يرون بعضهم)، is jeclaada (يتحابون)، is caawi (يتعاونون)، is beddel (يتغير ذاتياً)، isku day (يحاول — is + ku + day!).',
        'تنبّه لقواعد الإدغام مع is: is + ka → iska (تلقائياً/بمجرد — مثل: iska fadhiiso اجلسْ مستريحاً، iska soco واصل سيرك)، is + ku → isku (معاً/مشترك — مثل: isku mid متشابه)، is + la → isla (نفسه / معاً — مثل: isla markaas في نفس اللحظة).',
        'لاحقة التخصيص keli- (وحده) تتصرف مثل أي اسم مذكر مملوك بضمائر الملكية: keligay baan sameeyay (فعلتُه وحدي).',
      ],
      examples: [
        { target: 'Ardaydu way is caawiyaan xilliga imtixaanka.', ar: 'يتعاون الطلاب مع بعضهم البعض وقت الامتحان.' },
        { target: 'Waan isku dayayaa inaan xalliyo dhibaatada.', ar: 'أحاول حل المشكلة (isku day).' },
        { target: 'Isla waqtigaas, albaabku wuu furmay.', ar: 'في نفس تلك اللحظة، انفتح الباب (isla).' },
        { target: 'Keligii buu deggen yahay gurigaas weyn.', ar: 'يعيش وحده في ذلك البيت الكبير.' },
      ],
      mistakes: [
        {
          wrong: 'Waan dayayaa inaan sameeyo (نسيان الحزمة isku مع الفعل day ليصبح "يحاول").',
          right: 'Waan isku dayayaa inaan sameeyo.',
          whyAr: 'الفعل "يحاول" في الصومالية مركب من المقطع الانعكاسي الحرفي isku + الجذر day ("ينظر إلى نفسه في الأمر").',
        },
        {
          wrong: 'Iyadu keligii bay joogtaa.',
          right: 'Iyadu keligeed bay joogtaa.',
          whyAr: 'كلمة keli تتبع المالك في الجنس: للمؤنث المفرد نستخدم keligeed لا keligii.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما معنى الحزمة المركبة "isla" في الجملة: "Waxay deggen yihiin isla guriga"?',
          options: ['بيت مختلف', 'نفس البيت (معاً في البيت نفسه)', 'بيت بعيد جداً', 'خارج البيت'],
          answerIndex: 1,
          explanationAr: 'is + la (مع نفسه) قبل الاسم تعطي دلالة المطابقة والهوية ("نفس الـ...").',
        },
        {
          promptAr: 'كيف تقول "لقد تغيّر الطقس" بصيغة المطاوعة الانعكاسية؟',
          options: ['Cimiladu way is beddeshay.', 'Cimiladu waa beddeshay.', 'Cimiladu way ku beddeshay.', 'Cimiladu waa la beddel.'],
          answerIndex: 0,
          explanationAr: 'beddel فعل متعدٍ (يغيّر)، وبإضافة is يصبح لازماً مطاوعاً: is beddel (تغيّر).',
        },
      ],
    },

    // ======================== C2 ========================
    {
      id: 'so-c2-1',
      level: 'C2',
      titleAr: 'التصريف الكثيف للأزمنة الاحتمالية والوجوب والتوقع (waa in / laga yaabaa)',
      titleTarget: 'Suurtagalnimada iyo Waajibka (Modality: waa in, malaha, laga yaabaa)',
      summaryAr:
        'تعبر الصومالية الفصيحة عن الإلزام الصارم باستخدام التركيب المصدري **waa in** ("يجب أن")، وعن الاحتمال والشك بـ **waxaa laga yaabaa in** ("من المحتمل أن") أو **malaha** ("ربما") وتوافر الفعل المساعد jir/kara.',
      formulas: [
        { labelAr: 'الإلزام القاطع', pattern: 'waa in + ضمير الفاعل + الجملة في الصيغة المنصوبة (-o / -to) أو المستقبل' },
        { labelAr: 'الاحتمال', pattern: 'waxaa laga yaabaa in + ضمير + الجملة المنصوبة / الحاضر المستمر' },
      ],
      explanationAr: [
        'انتبه لتركيب الوجوب الأكثر استخداماً في القانون والإعلام الصومالي: **waa in** (= يجب أن) ولا يتصرف! مثال: Waa inaad tagtaa / tagto (يجب أن تذهب)، Waa in la xushmeeyo sharciga (يجب أن يُحترم القانون).',
        'لنفي الوجوب لا ننفي waa بل ننفي ما بعد in بـ aan: Waa inaysan dhicin (لا ينبغي أن يحدث)، أو للتخفيف: Khasab ma aha in... (ليس ضرورياً أن).',
        'العبارة **waxaa laga yaabaa in** (حرفياً: يُندهَش منه أن = من الممكن/ربما) تتبعها الصيغة المنصوبة -o للحدث المحتمل: Waxaa laga yaabaa inuu berri yimaado (ربما يأتي غداً).',
      ],
      examples: [
        { target: 'Waa inaan ilaalino xuquuqda aadanaha.', ar: 'يجب علينا أن نصون حقوق الإنسان.' },
        { target: 'Waa inaysan arrintaasi mar dambe soo noqon.', ar: 'يجب ألا تتكرر تلك المسألة مجدداً.' },
        { target: 'Waxaa laga yaabaa in shirku dib u dhaco.', ar: 'من المحتمل أن يتأجل الاجتماع.' },
        { target: 'Malaha wuu illoobay ballantii maanta.', ar: 'ربما نسي موعد اليوم.' },
      ],
      mistakes: [
        {
          wrong: 'Waa inay imanaysaa (لوجوب الحدث).',
          right: 'Waa inay timaaddo (أو timaaddaa في بعض الأسلوب العامي، لكن الفصيح -o).',
          whyAr: 'التركيب المصدري بعد waa in يقتضي الصيغة المنصوبة المنتهية بـ -o: timaaddo.',
        },
        {
          wrong: 'Ma waa inaan tago (نفي waa in بـ ma قبلها).',
          right: 'Waa inaanan tegin (يجب ألا أذهب) أو Khasab ma aha inaan tago.',
          whyAr: 'التركيبة waa in لا تُسبق بـ ma أبداً؛ النفي يدخل على الفعل التالي عبر aan.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما المعنى الدقيق لـ "Waxaa laga yaabaa inuu roob da’o"?',
          options: [
            'من المستحيل أن تمطر',
            'من المحتمل / قد تهطل الأمطار',
            'هطلت الأمطار أمس بغزارة',
            'يجب أن تهطل الأمطار',
          ],
          answerIndex: 1,
          explanationAr: 'العبارة المصطلحية waxaa laga yaabaa in تفيد الاحتمال والظن (perhaps / might).',
        },
        {
          promptAr: 'ما الجملة المعبرة عن الإلزام الرسمي "يجب على الجميع المشاركة" (ka qayb qaado = يشارك)؟',
          options: [
            'Qof walba ma ka qayb qaato.',
            'Waa in qof walba ka qayb qaato.',
            'Qof walba waxaa ka qayb qaata.',
            'Waa in qof walba ka qayb qaatay.',
          ],
          answerIndex: 1,
          explanationAr: 'waa in تدشن جملة الإلزام ويتصرف الفعل بالمنصوب (-o): qaato.',
        },
      ],
    },
    {
      id: 'so-c2-2',
      level: 'C2',
      titleAr: 'الجمل الفاعلية والتقديم التوكيدي بالصيغة (Clefting with waxa / -ku / qofka)',
      titleTarget: 'Qaab-dhismeedka Suugaanta iyo Saxaafadda (Advanced Clefting)',
      summaryAr:
        'يمثل التوازن بين baa/ayaa و waxaa جوهر البلاغة الصحفية الصومالية: يُستعمل **waxaa** عندما يكون العنصر المركَّز طويلاً (جملة كاملة أو اقتباساً أو قائمة معطوفات)، كما يوظف التنسيق الشعري التقديم والتأخير المحكوم بإيقاع الصوت.',
      formulas: [
        { labelAr: 'تأخير الجملة المركَّزة الطويلة', pattern: 'Waxaa + فعل (صيغة خاصة مثل la sheegay in / muuqata in) + [العنصر الطويل في النهاية]' },
      ],
      explanationAr: [
        'القاعدة البلاغية الذهبية لاختيار waxaa بدل baa: إذا كان المراد التركيز عليه كلمة أو اسمين قصيرين، فقدّمه بـ baa (Roob baa da’ay)؛ أما إذا كان المركَّز عليه جملة اسمية طويلة أو جملة مفعولية مبدوءة بـ in أو قائمة من الأشياء، فلا بد من تأخيره باستخدام waxaa في الصدر!',
        'انظر دقة الجملة الإخبارية: Waxaa la ogaaday [in dhaqaaluhu kordhay boqolkiiba shan] (تبيّن *أن الاقتصاد نما بنسبة خمسة بالمئة*) — هنا وُضعت الجملة الطويلة كلها في بؤرة waxaa.',
        'كما يتيح التوكيد الثنائي وضع اسم الإشارة المحايد wax (شيء) كمفسّر متقدم: Waxa aan rabaa waa inaad guulaysato (ما أريده هو أن تنجح).',
      ],
      examples: [
        { target: 'Waxaa la filayaa in wada-hadalladu bilowdaan bisha soo socota.', ar: 'من المتوقع أن تبدأ المحادثات الشهر القادم.' },
        { target: 'Waxa ugu muhiimsan waa midnimada iyo wadajirka.', ar: 'الأهم على الإطلاق هو الوحدة والتكاتف.' },
        { target: 'Waxaa shirka ka soo qayb galay wufuud ka kala socota gobollada.', ar: 'شارك في الاجتماع وفود من مختلف الأقاليم (الفاعل الطويل مؤخر).' },
        { target: 'Arrintan waxaa sabab u ahaa isbeddelka cimilada.', ar: 'كان السبب وراء هذا الأمر هو تغير المناخ.' },
      ],
      mistakes: [
        {
          wrong: 'In dhaqaaluhu kordhay baa la ogaaday (تركيب ثقيل جداً في السرد الصحفي).',
          right: 'Waxaa la ogaaday in dhaqaaluhu kordhay.',
          whyAr: 'الفصحى الصومالية تؤخر الجمل التكميلية الطويلة المبدوءة بـ in إلى نهاية الجملة وتدشن الصدر بـ waxaa.',
        },
        {
          wrong: 'Waxaa shirka ka soo qayb galay baa wufuud badan.',
          right: 'Waxaa shirka ka soo qayb galay wufuud badan.',
          whyAr: 'وجود waxaa في الصدر يغني عن وضع baa قبل العنصر المؤخر ولا يجتمع الاثنان في جملة واحدة.',
        },
      ],
      quiz: [
        {
          promptAr: 'لماذا يُفضل أسلوب "Waxaa la go’aamiyay in..." في البيانات الرسمية الصومالية؟',
          options: [
            'لأنه ينفي الجملة',
            'لأنه يمهد في البداية ثم يؤخر جملة القرار الطويلة المبدوءة بـ in لتستقر في بؤرة التركيز',
            'لأنه يدل على المستقبل البعيد',
            'لإلغاء الفعل من الجملة',
          ],
          answerIndex: 1,
          explanationAr: 'أداة waxaa تسمح بتأخير الجملة المصدّرة بـ in (وهي ثقيلة طولياً) إلى نهاية العبارة.',
        },
        {
          promptAr: 'أي الجملتين صحيحة لغوياً: A) Waxaa yimid Axmed. B) Waxaa yimid baa Axmed.؟',
          options: ['كلتاهما صحيحتان', 'A فقط صحيحة لأن waxaa و baa لا يجتمعان', 'B فقط صحيحة', 'كلتاهما خاطئتان'],
          answerIndex: 1,
          explanationAr: 'أداة التركيز المؤخَّر (waxaa) وأداة التركيز المقدَّم (baa) متنافيتان ولا تجتمعان على تركيز واحد.',
        },
      ],
    },
    {
      id: 'so-c2-3',
      level: 'C2',
      titleAr: 'التصريف الكثيف والتوافق السياقي في الشعر الصومالي (Gabay & Maahmaahyo)',
      titleTarget: 'Qaabka Gabayga iyo Maahmaahyada Soomaaliyeed',
      summaryAr:
        'يُعد الشعر الكلاسيكي الصومالي (Gabay) والأمثال (Maahmaahyo) ذروة البلاغة؛ إذ يخضعان للوزن الإيقاعي والجناس الافتتاحي الموحَّد (Xarafraac — التزام صوت حرف واحد في كل شطر) مع إيجاز الحذف التركيبي.',
      formulas: [
        { labelAr: 'قانون الجناس الإيقاعي (Xarafraac)', pattern: 'التزام حرف هجائي واحد في مفتتح كلمة أساسية في كل بيت/شطر' },
        { labelAr: 'إيجاز الأمثال', pattern: 'حذف أداة الخبر أو تكرار التوازي الصوتي الثنائي (مثل: Nin ... la’ ...)' },
      ],
      explanationAr: [
        'في الأمثال الصومالية كثيراً ما يُستغنى عن فعل الكينونة في الجملة المتوازنة بفضل التقابل الإيقاعي والشرط الخفي: Nin aan dhul marin dhaayo ma leh (من لم يرحل في الأرض ليست له عيون تبصر — التزام حرف dh!).',
        'تُستعمل كلمة **la’** (أصلها: يفتقد/بدون) كصفة نعتية عالية البلاغة: qof aqoon la’ (شخص عديم العلم)، nin talo la’ (رجل بلا مشورة).',
        'كما يكثر في لغة الأدب والشعر استخدام أدوات التعريف التاريخية (-kii / -tii)، والتنويع على تصاريف الأسماء ذات القطبية الجنسية للموازنة الصوتية في القافية والوزن.',
      ],
      examples: [
        { target: 'Nin aan dhul marin dhaayo ma leh.', ar: 'من لم يَطُف في الأرض لا بصرَ له (مثل عن السفر والخبرة).' },
        { target: 'Af daboolan waa dahab.', ar: 'الفم المغلق ذهب (السكوت من ذهب).' },
        { target: 'Gacmo wadajir bay wax ku gooyaan.', ar: 'الأيادي مجتمعةً تقطع الأشياء (في الاتحاد قوة).' },
        { target: 'Nin kuu digay kuma dilin.', ar: 'من أنذرك وحذّرك لم يقتلك.' },
      ],
      mistakes: [
        {
          wrong: 'Nin aan dhul marin ma laha dhaayo (تغيير الإيقاع والتخلي عن leh).',
          right: 'Nin aan dhul marin dhaayo ma leh.',
          whyAr: 'تحافظ الأمثال الكلاسيكية على الصيغة المختصرة leh (يمتلك) في النفي (ma leh) بدلاً من الصيغة النثرية الحديثة ma laha في التراث الشعري.',
        },
        {
          wrong: 'Afka daboolan waa dahab (إضافة التعريف بلا حاجة تخل بإيقاع المثل النكرة).',
          right: 'Af daboolan waa dahab.',
          whyAr: 'التنكير في صدر المثل يفيد العموم والحكمة المطلقة: أي فم مغلق فهو ذهب.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الميزة البلاغية والوزنية المسماة "Xarafraac" في الشعر الصومالي (Gabay)؟',
          options: [
            'استخدام السجع فقط في آخر الكلمة',
            'الجناس الاستهلالي (Alliteration) بالتزام حرف صوتي محدد يبدأ به لفظ في كل شطر من القصيدة',
            'الكتابة بدون أفعال',
            'إدخال كلمات مقترضة',
          ],
          answerIndex: 1,
          explanationAr: 'يقوم الشعر الصومالي على Xarafraac (اتباع الحرف)، حيث تلتزم القصيدة بأسرها حرفاً واحداً (مثل d أو g أو m) في كلمة مفتاحية بكل شطر.',
        },
        {
          promptAr: 'ما دلالة المثل "Gacmo wadajir bay wax ku gooyaan"؟',
          options: [
            'الأعمال الفردية أسرع',
            'قيمة التعاون والعمل الجماعي لتحقيق الصعاب',
            'الحذر من الأدوات الحادة',
            'أهمية الصمت',
          ],
          answerIndex: 1,
          explanationAr: 'الأيدي المتكاتفة (wadajir) هي وحدها القادرة على القطع والإنجاز.',
        },
      ],
    },
    {
      id: 'so-c2-4',
      level: 'C2',
      titleAr: 'فروق الخطاب والتحقق المعرفي (-ba / -se / sow / soo / bal)',
      titleTarget: 'Qurxinta Hadalka iyo Xaqiijinta (Discourse Particles)',
      summaryAr:
        'تمتلك الصومالية جسيمات خطابية صغيرة فائقة الحساسية تحدد موقف المتكلم من السامع: **-se** للاستدراك اللطيف ("أما...")، **-ba** للتوكيد والشمول، **sow** للاستفهام التقريري ("أليس كذلك؟")، و **bal** للترغيب أو التأمل.',
      formulas: [
        { labelAr: 'الاستدراك اللطيف (-se)', pattern: 'الاسم/أداة الربط + -se (مثل: aniguse أما أنا؛ hase yeeshee لكن/ومع ذلك)' },
        { labelAr: 'السؤال التقريري (sow)', pattern: 'Sow + الضمير + الجملة (ما أدراك؟ / أليس كذلك؟)' },
      ],
      explanationAr: [
        'اللاحقة **-se** متصلة بنهاية أول كلمة تقابل تماماً "أما / غير أن": Walaalkay wuu yimid, aniguse weli ma aan bixin (أخي وصل، أما أنا فلم أغادر بعد). وتنتج العبارة الشهيرة **hase yeeshee** ("مع ذلك / إلا أن").',
        'اللاحقة **-ba** بعد النفي تعني "بتاتاً / على الإطلاق": Qofna ma iman / Cidna ma iman (لا أحد إطلاقاً — اللاحقة -na في النفي تفيد الشمول السلبي "أي أحد"). وبعد المثبت تفيد التوكيد والاختصاص.',
        'أداة الاستفهام التقريري **sow** (تُلفظ أحياناً soo) تفرض موافقة السامع: Sow run ma aha? (أليس ذلك صحيحاً؟) أو Sow ma aragtid? (ألا ترى؟). وكلمة **bal** في أول الأمر تلطف النبرة ("تفضل / دعنا نرى"): Bal eeg! (انظر بالله عليك / دعنا نرَ!).',
      ],
      examples: [
        { target: 'Anigu waan tagayaa, adiguse maxaad samaynaysaa?', ar: 'أنا ذاهب، أما أنت فماذا تفعل؟' },
        { target: 'Sow ma ogid in kulanku berri yahay?', ar: 'ألا تعلم أن الاجتماع غداً؟' },
        { target: 'Bal ii sheeg wixii dhacay.', ar: 'دعني أسمع / أخبرني من فضلك بما حدث (bal للترغيب).' },
        { target: 'Hase yeeshee, natiijadu waxay noqotay mid wanaagsan.', ar: 'ومع ذلك، فقد جاءت النتيجة طيبة.' },
      ],
      mistakes: [
        {
          wrong: 'Adigu ma ogid miyaa? (عند الرغبة في السؤال التقريري الجازم).',
          right: 'Sow ma ogid?',
          whyAr: 'miyaa (النهائية) للاستفهام الاستيضاحي ("هل حقاً؟")، بينما sow للموافقة التقريرية ("أليس كذلك؟ / ألا تعلم؟").',
        },
        {
          wrong: 'Hase yeeshee waa way tagtay.',
          right: 'Hase yeeshee, way tagtay.',
          whyAr: 'hase yeeshee رابط استدراكي مستقل يليه تركيب الجملة المعتاد (waa+ay → way) ولا تُكرر waa.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الفرق الأسلوبي بين "Ma ogid?" و "Sow ma ogid?"؟',
          options: [
            'الأولى في الماضي والثانية في المستقبل',
            'الثانية سؤال تقريري يتوقع فيه المتكلم أن السامع يعلم فعلاً ("ألا تعلم؟")',
            'الأولى للجمع والثانية للمفرد',
            'الثانية أسلوب نهي',
          ],
          answerIndex: 1,
          explanationAr: 'sow أداة تقرير وتذكير تتوجه لانتزاع الموافقة أو لفت الانتباه إلى حقيقة معروفة.',
        },
        {
          promptAr: 'ما وظيفة اللاحقة "-se" في كلمة "aniguse"؟',
          options: ['الجمع المؤنث', 'المقابلة والاستدراك ("أما أنا...")', 'صيغة المبني للمجهول', 'التصغير'],
          answerIndex: 1,
          explanationAr: 'اللاحقة -se تُستخدم للمقابلة بين طرفين أو استدراك فكرة سابقة.',
        },
      ],
    },
    {
      id: 'so-c2-5',
      level: 'C2',
      titleAr: 'الحكاية والترتيب الزمني الوصفي (-kii / -tii) ومستقبل الماضي',
      titleTarget: 'Sheeko-xariirta iyo Waqtiga Tagtada Dheer (-kii / -tii / wixii)',
      summaryAr:
        'في السرد التاريخي والقصصي الرفيع في الصومالية، تتحول أداة التعريف الحاضرة (-ka/-ta) إلى أداة التعريف الماضية (**-kii / -tii**) لربط القارئ بحدث سابق معروف، كما يكتسي الحدث التام نسيجاً مضبوطاً عبر التصريفات المتصلة.',
      formulas: [
        { labelAr: 'المعرفة السردية/الماضية', pattern: 'الاسم + -kii / -gii / -hii (مذكر) | -tii / -dii / -shii (مؤنث)' },
        { labelAr: 'الاسم الموصول السردي المحايد', pattern: 'wixii (أصلها wax + kii = ما حدث / الأشياء التي كانت)' },
      ],
      explanationAr: [
        'الفرق الدقيق بين -ka و -kii من أرقى جماليات الصومالية: ninka (الرجل الحاضر الآن أمامنا أو في الذهن العام)، مقابل **ninkii** (ذلك الرجل الذي تحدثنا عنه أو الذي غادر أو عاش في تلك الحكاية).',
        'كذلك في الجمل الزمنية والنسبية: maalintaas (ذلك اليوم) ← maalintii (في اليوم المعهود ذلك)، beri (يوم ما) ← berigii hore (في قديم الزمان).',
        'استخدام **wixii** (ما كان / كل ما) بدلاً من waxa (ما هو كائن) ينقل المفهوم فوراً إلى السياق التاريخي أو الإنجاز التام: wixii dhacay (كل ما وقع)، wixii aan soo marnay (كل ما مررنا به).',
      ],
      examples: [
        { target: 'Berigii hore waxaa jiray boqor caadil ah.', ar: 'في قديم الزمان كان هناك ملك عادل.' },
        { target: 'Wixii dhacay waxay noqdeen cashar taariikhi ah.', ar: 'ما وقع قد أصبح درساً تاريخياً.' },
        { target: 'Ninkii shalay na soo booqday wuu noqday.', ar: 'الرجل الذي زارنا أمس قد عاد أدراجه (ninkii).' },
        { target: 'Waqtigii aan ku ballannay wuu dhammaaday.', ar: 'الوقت الذي تواعدنا فيه قد انتهى.' },
      ],
      mistakes: [
        {
          wrong: 'Waxa dhacay shalay (أسلوب يقلل من استحضار الماضي المحدد مقابل wixii).',
          right: 'Wixii dhacay shalay.',
          whyAr: 'لتقرير حدث ماضٍ معين وقع وانتهى تُفضل أداة الماضي المعرَّف wixii (wax + kii).',
        },
        {
          wrong: 'Meelshii aan ku kulannay.',
          right: 'Meeshii aan ku kulannay.',
          whyAr: 'تخضع أداة الماضي -tii لنفس قاعدة l + t → sh مع سقوط الساكن l: meel + tii = meeshii.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الفارق الدلالي بين "shaqada" و "shaqadii"؟',
          options: [
            'الأولى مفرد والثانية جمع',
            'الأولى تُعرّف العمل في الحاضر، والثانية تشير إلى العمل المعهود في الماضي أو بعد انتهائه (ذاك العمل)',
            'الأولى مذكر والثانية مؤنث',
            'الأولى نكرة والثانية معرفة',
          ],
          answerIndex: 1,
          explanationAr: 'اللاحقة -kii/-tii هي أداة التعريف الماضية/السردية في الصومالية لاستحضار ما سبق عهده أو زمانه.',
        },
        {
          promptAr: 'ما الصيغة السردية الماضية لكلمة "hal" (ناقة — مؤنثة)؟',
          options: ['halkii', 'hashii', 'haldii', 'haltii'],
          answerIndex: 1,
          explanationAr: 'hal + tii تندمج فيهما l + t إلى sh: hashii.',
        },
      ],
    },
  ],
};
