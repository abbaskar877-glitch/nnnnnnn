import type { LanguageGrammarCurriculum } from './types';

export const AF_GRAMMAR: LanguageGrammarCurriculum = {
  lang: 'af',
  nameAr: 'الأفريكانية',
  nativeName: 'Afrikaans',
  flag: '🇿🇦',
  dir: 'ltr',
  overviewAr:
    'اللغة الأفريكانية لغة جرمانية غربية منبثقة من الهولندية في جنوب إفريقيا، وتُعد من أيسر اللغات الأوروبية صرفياً لأنها ألغت تصريف الأفعال بحسب الشخص والعدد تماماً! في المقابل تتميز ببُنى نحوية شديدة الانتظام مثل النفي المزدوج (nie ... nie)، وترتيب الفعل الثاني (V2) في الجمل الرئيسية، وتأخير الفعل في الجمل الفرعية.',
  rules: [
    // ======================== A1 ========================
    {
      id: 'af-a1-1',
      level: 'A1',
      titleAr: 'الضمائر الشخصية وانعدام تصريف الفعل في الحاضر',
      titleTarget: 'Voornaamwoorde en die Teenwoordige Tyd',
      summaryAr:
        'لا يتغير شكل الفعل في الأفريكانية أبداً مع أي ضمير! سواء قلتَ "أنا" أو "هو" أو "نحن" أو "هم"، تبقى صيغة الفعل (بما في ذلك is و het) واحدة مطابقة لصيغة المصدر.',
      formulas: [
        { labelAr: 'الحاضر البسيط', pattern: 'الفاعل (ek / jy / hy / sy / ons / julle / hulle) + الفعل كما هو' },
      ],
      explanationAr: [
        'الضمائر الشخصية الفاعلة هي: ek (أنا)، jy (أنت)، u (حضرتك الرسمي)، hy (هو)، sy (هي)، dit (هو/هي لغير العاقل)، ons (نحن)، julle (أنتم)، hulle (هم).',
        'فعل الكينونة (wees) في الحاضر هو **is** للجميع بلا استثناء: Ek is، Jy is، Hy is، Ons is، Hulle is!',
        'وفعل الملكية (hê) في الحاضر هو **het** للجميع بلا استثناء: Ek het، Sy het، Ons het! وباقي الأفعال كذلك: ek werk، hy werk، hulle werk.',
      ],
      table: {
        titleAr: 'ثبات الفعل across الضمائر في الأفريكانية',
        headers: ['الضمير', 'المعنى', 'فعل الكينونة (is)', 'فعل الملكية (het)', 'فعل عادي (praat يتحدث)'],
        rows: [
          ['ek', 'أنا', 'ek is', 'ek het', 'ek praat'],
          ['jy / u', 'أنت / حضرتك', 'jy is / u is', 'jy het / u het', 'jy praat / u praat'],
          ['hy / sy / dit', 'هو / هي / غير عاقل', 'hy is / sy is', 'hy het / sy het', 'hy praat / sy praat'],
          ['ons', 'نحن', 'ons is', 'ons het', 'ons praat'],
          ['julle', 'أنتم', 'julle is', 'julle het', 'julle praat'],
          ['hulle', 'هم / هن', 'hulle is', 'hulle het', 'hulle praat'],
        ],
      },
      examples: [
        { target: 'Ek is ’n student en ek leer Afrikaans.', ar: 'أنا طالب وأتعلم الأفريكانية.' },
        { target: 'Sy het twee boeke in haar sak.', ar: 'لديها كتابان في حقيبتها.' },
        { target: 'Ons woon in Kaapstad.', ar: 'نحن نعيش في كيب تاون.' },
        { target: 'Hulle praat elke dag met mekaar.', ar: 'هم يتحدثون مع بعضهم كل يوم.' },
      ],
      mistakes: [
        {
          wrong: 'Hy praats Afrikaans.',
          right: 'Hy praat Afrikaans.',
          whyAr: 'الأفريكانية لا تضيف -s أو أي لاحقة شخصية إلى الفعل مع hy/sy/dit.',
        },
        {
          wrong: 'Ek ben / Ons zijn (خلط الهولندية بالأفريكانية).',
          right: 'Ek is / Ons is.',
          whyAr: 'جميع الضمائر في الأفريكانية تأخذ is فقط في الحاضر.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الصيغة الصحيحة لجملة "هم عندهم وقت اليوم" (tyd = وقت)؟',
          options: ['Hulle is tyd vandag.', 'Hulle hets tyd vandag.', 'Hulle het tyd vandag.', 'Hulle hê tyd vandag.'],
          answerIndex: 2,
          explanationAr: 'فعل الملكية الحاضر هو het مع كل الضمائر (أما hê فهي صيغة المصدر غير المصرفة).',
        },
        {
          promptAr: 'أي ضمير يعني "أنتم" في الأفريكانية؟',
          options: ['ons', 'hulle', 'julle', 'jy'],
          answerIndex: 2,
          explanationAr: 'julle تعني أنتم، بينما ons تعني نحن و hulle تعني هم.',
        },
      ],
    },
    {
      id: 'af-a1-2',
      level: 'A1',
      titleAr: 'أدوات التعريف والتنكير (die و ’n) وعدم وجود جنس نحوي',
      titleTarget: 'Lidwoorde (die / ’n) en Selfstandige Naamwoorde',
      summaryAr:
        'على خلاف الهولندية والألمانية، ليس في الأفريكانية جنس نحوي للأسماء! فجميع الأسماء المفردة والجمع تأخذ أداة التعريف الواحدة **die**، وأداة التنكير **’n** (تُنطق /ə/) للمفرد.',
      formulas: [
        { labelAr: 'المعرفة (مفرد أو جمع)', pattern: 'die + الاسم (مثال: die huis البيت / die huise البيوت)' },
        { labelAr: 'النكرة (مفرد فقط)', pattern: '’n + الاسم (مثال: ’n boek كتاب)' },
      ],
      explanationAr: [
        'انتبه لطريقة كتابة أداة التنكير **’n**: تبدأ بفاصلة عليا وحرف n صغيرة ولا تُكتب بحرف كبير حتى في أول الجملة! إذا بدأت الجملة بـ ’n فإن الكلمة التي تليها هي التي تأخذ الحرف الكبير: ’n Man loop in die straat.',
        'أكثر لواحق الجمع شيوعاً في الأسماء هي **-e** و **-s**: boek ← boeke (كتب)، huis ← huise (بيوت)، tafel ← tafels (طاولات)، appel ← appels (تفاحات).',
        'تخضع بعض الأسماء لقواعد إملائية عند جمعها بـ -e للحفاظ على طول العلة: boom (شجرة) ← bome (حذف o ثانية في المقطع المفتوح)، man ← manne (تضعيف n في المقطع القصير المغلق).',
      ],
      examples: [
        { target: 'Die son skyn helder vandag.', ar: 'تشرق الشمس ساطعة اليوم.' },
        { target: '’n Nuwe boek lê op die tafel.', ar: 'كتاب جديد موضوع على الطاولة (لاحظ حرف N كبير في Nuwe).' },
        { target: 'Ek koop appels en boeke by die winkel.', ar: 'أشتري تفاحاً وكتباً من المتجر.' },
        { target: 'Die kinders speel in die tuin.', ar: 'يلعب الأطفال في الحديقة (جمع شاذ: kind → kinders).' },
      ],
      mistakes: [
        {
          wrong: '’N man staan buite.',
          right: '’n Man staan buite.',
          whyAr: 'الأداة ’n تبقى صغيرة دائماً في بداية الجملة، ويُكتب الاسم أو الصفة بعدها بحرف كبير.',
        },
        {
          wrong: 'De boek / Het huis (استخدام أدوات هولندية).',
          right: 'Die boek / Die huis.',
          whyAr: 'الأفريكانية وحدت كل أدوات التعريف في أداة واحدة فقط هي die.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما طريقة الكتابة الصحيحة في أول الجملة: "رجل عجوز يمشي"؟',
          options: ["'N ou man loop.", "'n Ou man loop.", "En ou man loop.", "'n ou man loop."],
          answerIndex: 1,
          explanationAr: "تبقى 'n صغيرة ويأخذ العنصر التالي (Ou) الحرف الكبير في بداية الجملة.",
        },
        {
          promptAr: 'ما جمع كلمة boom (شجرة) بالقاعدة الإملائية الصحيحة؟',
          options: ['boome', 'bomme', 'bome', 'booms'],
          answerIndex: 2,
          explanationAr: 'العلة الطويلة oo في مقطع مغلق تصبح o واحدة في المقطع المفتوح عند إضافة -e: bome.',
        },
      ],
    },
    {
      id: 'af-a1-3',
      level: 'A1',
      titleAr: 'النفي المزدوج (nie ... nie) — السمة المميزة للأفريكانية',
      titleTarget: 'Die Dubbele Ontkenning (nie ... nie)',
      summaryAr:
        'تُعد قاعدة النفي المزدوج "nie ... nie" العلامة الأيقونية للأفريكانية: تُوضع nie الأولى بعد الفعل المصرف، وتوضع nie الثانية في نهاية الجملة أو العبارة تماماً لإغلاق النفي!',
      formulas: [
        { labelAr: 'الجملة الطويلة', pattern: 'الفاعل + الفعل المصرف + nie + باقي الجملة (مفعول/ظرف) + nie' },
        { labelAr: 'الجملة القصيرة جداً', pattern: 'الفاعل + الفعل المصرف + nie (مرتان فقط عند وجود ضمير مفعول، ومرة واحدة إذا انتهت الجملة بالفعل!)' },
      ],
      explanationAr: [
        'انتبه لحالات الاستثناء المهمة حيث تأتي **nie واحدة** فقط: إذا كانت الجملة قصيرة جداً تتكون فقط من (فاعل + فعل) أو (فاعل + فعل + ضمير فاعل مقتصر مثل Ek weet nie أنا لا أعلم)، لا نكرر nie مرتين!',
        'بمجرد وجود مفعول به اسمي، أو صفة، أو ظرف، أو فعل ثانٍ، تظهر nie الثانية في النهاية حتماً: Ek drink nie koffie nie (أنا لا أشرب القهوة)، Sy is nie moeg nie (هي ليست متعبة).',
        'الكلمات النافية مثل nooit (أبداً)، niks (لا شيء)، niemand (لا أحد)، geen (لا يوجد أي) تحل محل nie الأولى وتُبقي nie الثانية في النهاية: Ek ken niemand hier nie (لا أعرف أحداً هنا).',
      ],
      examples: [
        { target: 'Ek verstaan nie.', ar: 'أنا لا أفهم (nie واحدة لنهاية الجملة بعد الفعل).' },
        { target: 'Ek verstaan die vraag nie.', ar: 'أنا لا أفهم السؤال (nie واحدة؟ لا، هنا جملتان! هنا يوجد مفعول: Ek verstaan nie die vraag nie — أو بوضع الأولى بعد الفاعل/الفعل).' },
        { target: 'Sy werk nie vandag nie.', ar: 'هي لا تعمل اليوم.' },
        { target: 'Ons het geen geld by ons nie.', ar: 'ليس معنا أي مال (geen ... nie).' },
      ],
      mistakes: [
        {
          wrong: 'Sy is nie moeg.',
          right: 'Sy is nie moeg nie.',
          whyAr: 'لوجود الصفة moeg بعد nie الأولى، يلزم إغلاق الجملة بـ nie الثانية في النهاية.',
        },
        {
          wrong: 'Ek verstaan nie nie.',
          right: 'Ek verstaan nie.',
          whyAr: 'لا تتجاور nie مع nie أبداً؛ إذا جاء الفعل مباشرة قبل النفي في نهاية الجملة نكتفي بـ nie واحدة.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "هو لا يأكل اللحم" (vleis = لحم)؟',
          options: [
            'Hy eet nie vleis.',
            'Hy nie eet vleis nie.',
            'Hy eet nie vleis nie.',
            'Hy eet vleis nie nie.',
          ],
          answerIndex: 2,
          explanationAr: 'تقع nie الأولى بعد الفعل المصرف eet، وتغلق nie الثانية الجملة في آخرها.',
        },
        {
          promptAr: 'متى نكتفي بـ nie واحدة في آخر الجملة؟',
          options: [
            'في الزمن المستقبل فقط',
            'عندما تتألف الجملة من الفاعل والفعل فقط دون أي مفعول أو صفة أو ظرف بعد الفعل',
            'عند وجود ضمير جمع',
            'مع فعل الكينونة is دائماً',
          ],
          answerIndex: 1,
          explanationAr: 'في الجمل القصيرة مثل Hy slaap nie أو Ek weet nie تسقط nie المكررة لأن الفعل متبوع بالنفي مباشرة في الخاتمة.',
        },
      ],
    },
    {
      id: 'af-a1-4',
      level: 'A1',
      titleAr: 'قاعدة ترتيب الفعل الثاني (V2) وعكس الجملة (STOMPI)',
      titleTarget: 'Woordorde en die V2-reël (STOMPI)',
      summaryAr:
        'تتبع الأفريكانية قاعدة الفعل الثاني (V2) مثل الألمانية والهولندية: في كل جملة رئيسية خبرية يجب أن يحتل الفعل المصرف المرتبة الثانية! ويرتب النظام التعليمي الأفريكاني باقي الجملة بالاختصار الشهير STOMPI.',
      formulas: [
        { labelAr: 'قالب الجملة الكامل (STOMPI)', pattern: 'Subject + Verb1 + Time + Object + Manner + Place + Verb2 + Infinitive' },
        { labelAr: 'القلب عند البداية بظرف', pattern: 'الظرف (الزمان/المكان) + Verb1 (المصرف) + الفاعل + ...' },
      ],
      explanationAr: [
        'اختصار STOMPI يسهل بناء أي جملة طويلة: S (الفاعل) ← v1 (الفعل المصرف) ← T (الزمان، مثل vandag) ← O (المفعول به) ← M (الكيفية، مثل vinnig) ← P (المكان، مثل by die huis) ← v2 (الفعل الثاني/المصدر).',
        'إذا بدأتَ الجملة بظرف زمان أو مكان (مثل Vandag اليوم، أو Môre غداً)، ينتقل الفاعل إلى ما *بعد* الفعل الأول حتى يبقى الفعل الأول في الموقع الثاني حتماً: Vandag gaan ek skool toe (اليوم أذهب أنا إلى المدرسة)!',
        'لاحظ أن حرف الجر الدال على الوجهة **toe** ("إلى") يأتي *بعد* الاسم في الأفريكانية: huis toe (إلى البيت)، skool toe (إلى المدرسة).',
      ],
      examples: [
        { target: 'Ek lees elke oggend die koerant rustig by die huis.', ar: 'أقرأ كل صباح الجريدة بهدوء في البيت (S-V1-T-O-M-P).' },
        { target: 'Môre vlieg ons na Johannesburg.', ar: 'غداً نسافر نحن بالطائرة إلى جوهانسبرغ (قلب الفاعل بعد الفعل).' },
        { target: 'Die kinders loop nou vinnig skool toe.', ar: 'يمشي الأطفال الآن بسرعة إلى المدرسة.' },
        { target: 'Gisteraand het ek ’n fliek gekyk.', ar: 'ليلة أمس شاهدتُ فيلماً.' },
      ],
      mistakes: [
        {
          wrong: 'Môre ek gaan werk toe.',
          right: 'Môre gaan ek werk toe.',
          whyAr: 'ببدء الجملة بالظرف Môre صار الفعل gaan مضطراً للبقاء في الخانة الثانية قبل الفاعل ek (قاعدة V2).',
        },
        {
          wrong: 'Ek gaan toe die huis.',
          right: 'Ek gaan huis toe.',
          whyAr: 'ظرف الوجهة toe يتبع المكان في الأفريكانية دون أداة تعريف غالباً (huis toe / werk toe / stad toe).',
        },
      ],
      quiz: [
        {
          promptAr: 'أعد ترتيب هذه الجملة بدءاً بكلمة Vandag (اليوم): "Ons koop kos vandag."',
          options: [
            'Vandag ons koop kos.',
            'Vandag koop ons kos.',
            'Vandag kos ons koop.',
            'Koop ons vandag kos.',
          ],
          answerIndex: 1,
          explanationAr: 'قاعدة V2 تلزم أن يكون الفعل المصرف (koop) في الموضع الثاني مباشرة بعد الظرف المقدم Vandag.',
        },
        {
          promptAr: 'أين يقع ظرف الزمان بالنسبة لظرف المكان في ترتيب STOMPI القياسي؟',
          options: [
            'المكان يسبق الزمان دائماً',
            'الزمان (T) يسبق المفعول والمكان (P)',
            'كلاهما يأتي قبل الفاعل',
            'الزمان يأتي في آخر الجملة بعد الفعل الثاني',
          ],
          answerIndex: 1,
          explanationAr: 'في STOMPI يتقدم الزمان (Time) على المفعول به والكيفية والمكان (Place).',
        },
      ],
    },
    {
      id: 'af-a1-5',
      level: 'A1',
      titleAr: 'فعل الملكية والصفات التملكية والأسئلة البسيطة',
      titleTarget: 'Besitlike Voornaamwoorde en Vraagsinne',
      summaryAr:
        'تُصاغ أسئلة "هل" بعكس الفاعل والفعل المصرف فقط (دون أداة مثل do في الإنجليزية!)، وتُبنى الملكية بصفات ملكية ثابتة أو بالأداة التحليلية **se** ("الـ خاص بـ").',
      formulas: [
        { labelAr: 'سؤال نعم/لا', pattern: 'الفعل المصرف + الفاعل + باقي الجملة؟ (مثال: Praat jy Afrikaans؟)' },
        { labelAr: 'الإضافة والملكية (se)', pattern: 'المالك + se + المملوك (مثال: Jan se boek كتاب يان؛ my ma se motor سيارة أمي)' },
      ],
      explanationAr: [
        'صفات الملكية الأساسية: my (ي)، jou (ك)، u (حضرتك)، sy (ه)، haar (ها)، ons (نا)، julle (كم)، hulle (هم).',
        'الإضافة بالأداة **se** من أسهل التراكيب: تأتي مباشرة بين المالك والمملوك مع أي اسم عاقل أو غير عاقل: die hond se kos (طعام الكلب)، die onderwyser se pen (قلم المعلم)، Suid-Afrika se vlag (علم جنوب إفريقيا).',
        'أسئلة الكلمات الاستفهامية (Wie من، Wat ماذا، Waar أين، Wanneer متى، Hoekom لماذا، Hoe كيف) تحافظ على قاعدة V2 بحيث يتلوها الفعل المصرف مباشرة ثم الفاعل.',
      ],
      examples: [
        { target: 'Woon jy in Pretoria?', ar: 'هل تسكن في بريتوريا؟' },
        { target: 'Waar werk jou suster?', ar: 'أين تعمل أختك؟' },
        { target: 'Dit is die meisie se fiets.', ar: 'هذه دراجة الفتاة.' },
        { target: 'Hoekom kom julle nie saam nie?', ar: 'لماذا لا تأتون معنا؟' },
      ],
      mistakes: [
        {
          wrong: 'Doen jy praat Afrikaans?',
          right: 'Praat jy Afrikaans?',
          whyAr: 'الأفريكانية لا تستخدم فعلاً مساعداً لتشكيل السؤال المضارع؛ بل تقدم الفعل الأصلي مباشرة على الفاعل.',
        },
        {
          wrong: 'Die boek van Jan (ترجمة حرفية ثقيلة للمالك العاقل).',
          right: 'Jan se boek.',
          whyAr: 'للملكية والانتساب المباشر خاصة مع البشر نستخدم الأداة se بين المالك والمملوك.',
        },
      ],
      quiz: [
        {
          promptAr: 'كيف تقول "سيارة أخي" (my broer = أخي، motor = سيارة)؟',
          options: ['motor se my broer', 'my broer se motor', 'die motor van my broer se', 'sy motor broer'],
          answerIndex: 1,
          explanationAr: 'نضع المالك أولاً (my broer) ثم أداة الملكية se ثم المملوك (motor).',
        },
        {
          promptAr: 'حول الجملة "Hy drink tee." إلى سؤال "هل يشرب الشاي؟":',
          options: ['Wat hy drink tee?', 'Drink hy tee?', 'Is hy drink tee?', 'Hy drink tee doen?'],
          answerIndex: 1,
          explanationAr: 'لصياغة سؤال نعم/لا نعكس موضع الفعل المصرف (Drink) والفاعل (hy).',
        },
      ],
    },

    // ======================== A2 ========================
    {
      id: 'af-a2-1',
      level: 'A2',
      titleAr: 'الزمن الماضي (het + ge-) واختفاء الماضي البسيط',
      titleTarget: 'Die Verlede Tyd (het + ge-)',
      summaryAr:
        'فقدت الأفريكانية الزمن الماضي البسيط (Preterite) في الأفعال العادية تماماً! يُعبَّر عن كل حدث ماضٍ بالتركيب المركب: الفعل المساعد **het** في المرتبة الثانية، وإرسال الفعل الرئيسي إلى آخر الجملة مسبوقاً بالسابقة **ge-**.',
      formulas: [
        { labelAr: 'الماضي القياسي', pattern: 'الفاعل + het + [الزمان/المفعول/المكان] + ge- + الفعل الرئيسي' },
        { labelAr: 'النفي في الماضي', pattern: 'الفاعل + het + nie + [التفاصيل] + ge- + الفعل + nie' },
      ],
      explanationAr: [
        'لا وجود لتصريفات شاذة في صيغة التصريف الثالث في الأفريكانية غالباً: werk → gewerk، speel → gespeel، skryf → geskryf، eet → geëet (تنفصل بـ ë لتمنع نطق ee الطويلة).',
        'استثناء مهم جداً: الأفعال التي تبدأ بـ **be-, ge-, er-, her-, ont-, ver-** (سوابق غير منفصلة) **لا تأخذ ge-** أبداً في الماضي! مثال: Ek het verstaan (فهمتُ — لا *geverstaan*)، Hy het betaal (دفع — لا *gebetaal*)، Ons het ontmoet (التقينا).',
        'وكذلك الفعل **het** نفسه في الماضي هو **het ... gehad** (كان يملك): Ek het ’n hond gehad (كان عندي كلب)، لكنه قليل الاستعمال في الكينونة التي تملك صيغة خاصة.',
      ],
      examples: [
        { target: 'Ek het gister ’n interessante boek gelees.', ar: 'قرأتُ أمس كتاباً ممتعاً.' },
        { target: 'Hulle het die hele week hard gewerk.', ar: 'عملوا بجد طوال الأسبوع.' },
        { target: 'Sy het alles dadelik verstaan.', ar: 'فهمتْ كل شيء فوراً (لا تأخذ ge- بعد ver-).' },
        { target: 'Ons het nie die bus gehaal nie.', ar: 'لم نلحق بالحافلة.' },
      ],
      mistakes: [
        {
          wrong: 'Ek het geverstaan die les.',
          right: 'Ek het die les verstaan.',
          whyAr: 'خطآن: أولاً الفعل المبدوء بـ ver- لا يقبل ge-، وثانياً الفعل الثاني يذهب إلى آخر الجملة بعد المفعول به.',
        },
        {
          wrong: 'Ek het gelees die boek gister.',
          right: 'Ek het gister die boek gelees.',
          whyAr: 'في الماضي التام يتبع الجملة ترتيب STOMPI؛ يقف het ثانياً ويُرحّل ge-lees إلى نهاية العبارة.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الصيغة الصحيحة لجملة "لقد دفعنا الحساب" (betaal = يدفع)؟',
          options: [
            'Ons het die rekening gebetaal.',
            'Ons het die rekening betaal.',
            'Ons betaal het die rekening.',
            'Ons het betaal die rekening.',
          ],
          answerIndex: 1,
          explanationAr: 'الفعل المبدوء بالسابقة غير المنفصلة be- لا يأخذ ge-، ويستقر في نهاية الجملة بعد المفعول به.',
        },
        {
          promptAr: 'أين توضع nie الأولى في الجملة المنفية الماضية "Sy het gister gewerk"؟',
          options: [
            'قبل het',
            'بعد het مباشرة وقبل gister',
            'بعد gewerk في النهاية فقط',
            'قبل الفاعل Sy',
          ],
          answerIndex: 1,
          explanationAr: 'nie الأولى تأتي مباشرة بعد الفعل المصرف الأول (het): Sy het nie gister gewerk nie.',
        },
      ],
    },
    {
      id: 'af-a2-2',
      level: 'A2',
      titleAr: 'الاستثناءات السبعة للماضي البسيط (was, kon, wou, moes, sou, wis/geweet, gehad)',
      titleTarget: 'Die Uitsonderings in die Verlede Tyd (was / kon / wou / moes / sou)',
      summaryAr:
        'الاستثناء الوحيد لقانون (het + ge-) هو فعل الكينونة **is** الذي يصبح **was** (كان)، والأفعال الناقصة الأربعة التي احتفظت بصيغة الماضي المفردة: **kon** (استطاع)، **wou** (أراد)، **moes** (اضطر/وجب)، **sou** (كان سـ/ينبغي).',
      formulas: [
        { labelAr: 'الماضي لـ is (يكون)', pattern: 'الفاعل + was (+ صفة/اسم — بلا het ولا ge-!)' },
        { labelAr: 'الماضي للأفعال الناقصة', pattern: 'الفاعل + kon / wou / moes / sou + [الباقي] + المصدر في الآخر' },
      ],
      explanationAr: [
        'انتبه للخطأ الشائع بين المتعلمين: لا نقول *Ek het gewees* إلا نادراً جداً في صيغة الماضي التام المزدوج، أما الماضي العادي لـ is فهو **was** وحده: Ek was siek (كنتُ مريضاً)، Ons was by die see (كنا عند البحر).',
        'تحفظ الأفعال الناقصة صيغتي الحاضر والماضي بوضوح: kan (يستطيع) ← **kon**، wil (يريد) ← **wou**، moet (يجب) ← **moes**، sal (سوف) ← **sou**.',
        'أما الفعل weet (يعرف) و dink (يعتقد) فيُفضّل فيهما باللغة الحديثة: het geweet و het gedink (أو نادراً في الأدب wis / dag).',
      ],
      table: {
        titleAr: 'الأفعال الاستثنائية المحتفظة بالماضي المفرد',
        headers: ['المضارع', 'الماضي البسيط', 'المعنى', 'مثال'],
        rows: [
          ['is', 'was', 'كان', 'Hy was gister tuis.'],
          ['kan', 'kon', 'استطاع', 'Ek kon nie slaap nie.'],
          ['wil', 'wou', 'أراد', 'Sy wou ’n nuwe jas koop.'],
          ['moet', 'moes', 'وجب / اضطر', 'Ons moes vroeg opstaan.'],
          ['sal', 'sou', 'كان سـ / ينبغي', 'Hy het gesê hy sou kom.'],
        ],
      },
      examples: [
        { target: 'Verlede jaar was ek in Durban.', ar: 'في العام الماضي كنتُ في ديربان.' },
        { target: 'Ons kon nie die adres vind nie.', ar: 'لم نستطع إيجاد العنوان.' },
        { target: 'Sy moes gisteraand laat werk.', ar: 'اضطرتْ أن تعمل لوقت متأخر ليلة أمس.' },
        { target: 'Ek het ’n goeie vriend daar gehad.', ar: 'كان لدي صديق جيد هناك (het ... gehad).' },
      ],
      mistakes: [
        {
          wrong: 'Ek het gister siek gewees.',
          right: 'Ek was gister siek.',
          whyAr: 'الماضي الطبيعي لفعل الكينونة is في الأفريكانية هو was وحده دون het و gewees.',
        },
        {
          wrong: 'Hy het nie gekan kom nie.',
          right: 'Hy kon nie kom nie.',
          whyAr: 'الفعل kan لا يأخذ het + ge-؛ ماضيه المباشر هو kon.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الماضي الصحيح لجملة "Sy moet vandag gaan" (يجب أن تذهب اليوم ← أمس)؟',
          options: ['Sy het gister gemoet gaan.', 'Sy moes gister gaan.', 'Sy sou gister gaan.', 'Sy moet gister gegaan.'],
          answerIndex: 1,
          explanationAr: 'ماضي الفعل الناقص moet هو moes بدون het أو ge-.',
        },
        {
          promptAr: 'كيف تقول "لم نكن سعداء بالأمس" (gelukkig = سعيد)؟',
          options: [
            'Ons het nie gister gelukkig gewees nie.',
            'Ons was nie gister gelukkig nie.',
            'Ons het nie was gelukkig nie.',
            'Ons kon nie gelukkig nie.',
          ],
          answerIndex: 1,
          explanationAr: 'نفي was يأخذ الصيغة was + nie ... nie.',
        },
      ],
    },
    {
      id: 'af-a2-3',
      level: 'A2',
      titleAr: 'المستقبل (sal) والأفعال الناقصة (kan, wil, moet, mag)',
      titleTarget: 'Die Toekomende Tyd en Modale Hulpwerkwoorde',
      summaryAr:
        'يُصاغ المستقبل في الأفريكانية بوضع الفعل المساعد **sal** ("سوف") في المرتبة الثانية، وإرسال الفعل الرئيسي بصيغته المصدرية (دون ge-) إلى نهاية الجملة، وتنطبق البنية نفسها على سائر الأفعال الناقصة.',
      formulas: [
        { labelAr: 'المستقبل', pattern: 'الفاعل + sal + [التفاصيل] + الفعل الرئيسي في النهاية' },
        { labelAr: 'الأفعال الناقصة', pattern: 'الفاعل + (kan / wil / moet / mag) + [التفاصيل] + المصدر في النهاية' },
      ],
      explanationAr: [
        'الأفعال الناقصة في الأفريكانية هي: **sal** (سوف)، **kan** (يستطيع)، **wil** (يريد)، **moet** (يجب)، **mag** (مسموح له بـ).',
        'الفعل الثاني في النهاية يكون مصدراً مجرّداً تماماً مثل صيغة الحاضر (مع استثناء فعلين شاذين لهما مصدر يختلف عن الحاضر: **wees** مصدر is، و **hê** مصدر het!). مثال: Ek sal môre tuis **wees** (سأكون غداً في البيت) لا *Ek sal tuis is*! و Ons sal genoeg tyd **hê** (سيكون لدينا وقت كافٍ) لا *het*!',
        'كما يمكن التعبير عن المستقبل القريب بـ **gaan** (يذهب كمساعد): Ek gaan vanaand kook (سأطبخ الليلة).',
      ],
      examples: [
        { target: 'Ek sal jou môreoggend bel.', ar: 'سأتصل بك صباح غد.' },
        { target: 'Jy moet hierdie medisyne neem.', ar: 'يجب عليك تناول هذا الدواء.' },
        { target: 'Ons sal volgende maand in die Kaap wees.', ar: 'سنكون في كيب تاون الشهر القادم (مصدر is = wees).' },
        { target: 'Mag ek asseblief die venster oopmaak?', ar: 'هل يُسمح لي بفتح النافذة من فضلك؟' },
      ],
      mistakes: [
        {
          wrong: 'Ek sal môre daar is.',
          right: 'Ek sal môre daar wees.',
          whyAr: 'في نهاية الجملة كمصدر بعد sal/kan/moet، يُستخدم المصدر الحقيقي wees وليس المضارع is.',
        },
        {
          wrong: 'Sy wil te gaan huis toe.',
          right: 'Sy wil huis toe gaan.',
          whyAr: 'الأفعال الناقصة في الأفريكانية تتبعها المصادر مباشرة دون الحرف te.',
        },
      ],
      quiz: [
        {
          promptAr: 'أكمل: "Hulle sal volgende jaar ’n nuwe motor ____." (سيكون لديهم — مصدر het)',
          options: ['het', 'hê', 'gehad', 'wees'],
          answerIndex: 1,
          explanationAr: 'مصدر الفعل het بعد الأفعال المساعدة مثل sal هو hê.',
        },
        {
          promptAr: 'ما الترجمة الدقيقة لـ "لا يجب عليك فعل ذلك"؟',
          options: [
            'Jy moet nie dit doen nie.',
            'Jy moenie dit doen nie (أو Jy hoef nie dit te doen nie لعدم الضرورة).',
            'Jy kan nie dit doen nie.',
            'Jy sal nie dit doen nie.',
          ],
          answerIndex: 1,
          explanationAr: 'moet + nie تندمجان في moenie لتفيد النهي ("إياك أن")، بينما hoef nie ... te تفيد غياب الإلزام ("لا داعي لأن").',
        },
      ],
    },
    {
      id: 'af-a2-4',
      level: 'A2',
      titleAr: 'الجمل الفرعية وتأخير الفعل إلى النهاية (want vs omdat / dat / as / toe)',
      titleTarget: 'Byvoeglike en Bywoordelike Bysinne (Omdat, Dat, As, Toe)',
      summaryAr:
        'تُعد تفرقة الأفريكانية بين أدوات الربط المنسقة (مثل en, maar, want) وأدوات الربط التابعة (مثل dat, omdat, as, toe) قاعدة حاسمة: الأدوات المنسقة تُبقي ترتيب V2، بينما الروابط التابعة تطرد الفعل المصرف إلى آخر الجملة تماماً!',
      formulas: [
        { labelAr: 'روابط V2 المنسقة', pattern: 'want (لأن) / maar (لكن) / en (و) / of (أو) ← فاعل + فعل مصدّر ثانياً' },
        { labelAr: 'روابط التبعية (SOV)', pattern: 'omdat (لأن) / dat (أنّ) / as (إذا/عندما) / toe (عندما ماضٍ) ← فاعل + تفاصيل + الفعل المصرف في النهاية' },
      ],
      explanationAr: [
        'تأمل الفرق بين want و omdat (وكلاهما يعني "لأن"): Ek bly tuis, **want** ek **is** siek (بقاء V2)، مقابل Ek bly tuis **omdat** ek siek **is** (طُرد الفعل is إلى النهاية!).',
        'عند وجود فعلين في الجملة الفرعية (مساعد ورئيسي مثل het gewerk أو sal kom): في الجملة الفرعية يقفان معاً في النهاية بحيث يأتي المساعد أولاً ثم الرئيسي — بعكس الألمانية غالباً في الأفريكانية المعاصرة؟ لا، في الأفريكانية يأتي **het** أو **sal** قبل ge-/المصدر غالباً: omdat ek die werk **het gedoen**؟ لا، الصواب القياسي في الأفريكانية: omdat ek die werk **gedoen het** (الماضي: المصرف ثانياً بعد ge-!)، أو في المستقبل: omdat hy **sal kom** (المصرف sal قبل المصدر kom)!',
        'الفرق بين toe و as: **toe** تُستخدم حصراً لـ "عندما" في الماضي (Toe ek jonk was...)، بينما **as** للحاضر والمستقبل ("إذا/عندما").',
      ],
      examples: [
        { target: 'Ek weet dat sy môre hier sal wees.', ar: 'أعلم أنها ستكون هنا غداً (sal wees في النهاية).' },
        { target: 'Hy het gebly omdat dit swaar gereën het.', ar: 'بقي لأن المطر هطل بغزارة (gereën het في النهاية).' },
        { target: 'Toe ons by die stasie aankom, het die trein al vertrek.', ar: 'عندما وصلنا إلى المحطة، كان القطار قد غادر بالفعل.' },
        { target: 'As jy tyd het, kan jy ons help.', ar: 'إذا كان لديك وقت، يمكنك مساعدتنا.' },
      ],
      mistakes: [
        {
          wrong: 'Ek weet dat sy is baie gelukkig.',
          right: 'Ek weet dat sy baie gelukkig is.',
          whyAr: 'الرابط التبعي dat يرسل الفعل المصرف (is) إلى نهاية الجملة الفرعية.',
        },
        {
          wrong: 'As ek gister daar was (مع الماضي).',
          right: 'Toe ek gister daar was.',
          whyAr: 'لربط حدث وقع في الماضي بمعنى "عندما"، نستخدم toe حتماً لا as أو wanneer.',
        },
      ],
      quiz: [
        {
          promptAr: 'اختر الترتيب الصحيح بعد أداة السبب omdat ("لأنني نسيتُ المفاتيح"): "Ek is laat omdat ____."',
          options: [
            'ek het die sleutels vergeet',
            'ek die sleutels vergeet het',
            'het ek die sleutels vergeet',
            'vergeet het ek die sleutels',
          ],
          answerIndex: 1,
          explanationAr: 'بعد omdat يتحرك التصريف التام المزدوج إلى نهاية الجملة بترتيب: ge-/الفعل الرئيسي ثم het (vergeet het).',
        },
        {
          promptAr: 'ما الجملة الصحيحة باستخدام want؟',
          options: [
            'Hy is bly want hy die werk gekry het.',
            'Hy is bly want hy het die werk gekry.',
            'Hy is bly omdat hy het die werk gekry.',
            'Want hy is bly, het hy die werk gekry.',
          ],
          answerIndex: 1,
          explanationAr: 'want رابط تنسيقي لا يغيّر ترتيب الجملة الرئيسي (V2): الفاعل hy ثم الفعل المصرف het.',
        },
      ],
    },
    {
      id: 'af-a2-5',
      level: 'A2',
      titleAr: 'التصريف الوصفي للصفات (اللاحقة -e في Attributive Adjectives)',
      titleTarget: 'Verbuiging van Byvoeglike Naamwoorde (-e)',
      summaryAr:
        'لا تتغير الصفة إذا جاءت خبراً بعد الفعل (Die man is jonk)، لكن إذا سبقت اسماً موصوفاً فقد تأخذ اللاحقة **-e** بناءً على تركيبها الصوتي وعدد مقاطعها — لا على جنس الاسم!',
      formulas: [
        { labelAr: 'الصفات الخبرية', pattern: 'الاسم + is + الصفة (بلا -e أبداً: die huis is groot)' },
        { labelAr: 'الصفات السابقة للاسم', pattern: 'أحادية المقطع المنتهية بـ -k/-p/-t/-s/-f/-g أو متعددة المقاطع ← تأخذ -e (مع تليين!)' },
      ],
      explanationAr: [
        'بسبب زوال الجنس النحوي، تعتمد النهاية -e على طبيعة الصفة نفسها: الصفات متعددة المقاطع (مثل interessante، belangrike، gelukkige) والصفات المنتهية بـ d/g/s/f (مثل groot → grote، goed → goeie، nuut → nuwe، koud → koue، hoog → hoë) تأخذ **-e** وتلين صوتها غالباً!',
        'في المقابل، معظم الصفات أحادية المقطع المنتهية بحرف ساكن مثل m, n, l, r أو علة (مثل groot؟ لا، groot تأخذ grote؛ أما **klein, groen, bruin, skoon, mooi, rooi, swaar** فلا تأخذ -e مطلقاً في القاعدة التقليدية: ’n mooi blom، die klein seun)!',
        'عند إضافة -e يحدث تغير إملائي شهير: d بين علتين تسقط أو تقلب لـ j/i (goed ← goeie، oud ← ou)، g بعد علة طويلة تسقط وتوضع نقطتان على اللاحقة (hoog ← hoë، laag ← lae)، و f تقلب لـ w (lief ← liewe، doof ← dowe).',
      ],
      table: {
        titleAr: 'أمثلة حاسمة على تصريف الصفة قبل الاسم',
        headers: ['الصفة الخبرية', 'الصفة قبل الاسم', 'مثال'],
        rows: [
          ['goed (جيد)', 'goeie', '’n goeie idee (فكرة جيدة)'],
          ['nuut (جديد)', 'nuwe', 'die nuwe motor (السيارة الجديدة)'],
          ['oud (قديم/كبير سن)', 'ou', '’n ou huis (بيت قديم)'],
          ['hoog (عالٍ)', 'hoë', 'die hoë berg (الجبل العالي)'],
          ['lief (عزيز/لطيف)', 'liewe', 'my liewe vriend (صديقي العزيز)'],
          ['mooi / klein / groen', 'تبقى بلا -e!', 'die klein groen huis (البيت الأخضر الصغير)'],
        ],
      },
      examples: [
        { target: 'Dit is ’n baie goeie besluit.', ar: 'هذا قرار جيد جداً (goed ← goeie).' },
        { target: 'Ons het die hoë berge in die verte gesien.', ar: 'رأينا الجبال العالية في الأفق (hoog ← hoë).' },
        { target: 'Sy dra ’n mooi rooi rok vandag.', ar: 'هي ترتدي فستاناً أحمر جميلاً اليوم (mooi و rooi بلا -e).' },
        { target: 'Ek het ’n interessante storie gelees.', ar: 'قرأتُ قصة مثيرة للاهتمام (متعددة المقاطع تأخذ -e).' },
      ],
      mistakes: [
        {
          wrong: '’n goee boek (أو ’n goede boek).',
          right: '’n goeie boek.',
          whyAr: 'تخفف الصفة goed بحذف d وإقحام i قبل -e فتصبح goeie.',
        },
        {
          wrong: 'Die huis is grote.',
          right: 'Die huis is groot.',
          whyAr: 'الصفة الواقعة خبراً بعد الفعل (is/word/lyk) لا تأخذ اللاحقة -e مطلقاً.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الصفة الصحيحة قبل الاسم في: "Dit is ’n ____ huis." (جديد: nuut)؟',
          options: ['nuute', 'nuwe', 'nuut', 'nuuwe'],
          answerIndex: 1,
          explanationAr: 'الصفة nuut تقلب الـ t إلى w مع تبسيط uu وتأخذ -e لتصبح nuwe.',
        },
        {
          promptAr: 'أي من الصفات التالية تبقى كما هي دون إضافة -e قبل الاسم؟',
          options: ['interessant', 'goed', 'klein', 'hoog'],
          answerIndex: 2,
          explanationAr: 'klein أحادية المقطع وتنتهي بـ n، لذا تبقى klein (مثل mooi و groen) بلا -e.',
        },
      ],
    },

    // ======================== B1 ========================
    {
      id: 'af-b1-1',
      level: 'B1',
      titleAr: 'الأفعال الانفصالية والموصولة (Skeibare Werkwoorde: opstaan, aankom)',
      titleTarget: 'Skeibare en Onskeibare Werkwoorde',
      summaryAr:
        'تبدأ كثير من الأفعال الأفريكانية بحرف جر أو ظرف منفصل (مثل op-, aan-, uit-, in-, saam-). في الحاضر الرئيسي تنفصل البادئة وتُرسل إلى آخر الجملة، وفي الماضي تدخل السابقة **ge-** بينهما (opgestaan)!',
      formulas: [
        { labelAr: 'الحاضر الرئيسي', pattern: 'الفاعل + جذر الفعل + [التفاصيل] + البادئة المنفصلة في الآخر' },
        { labelAr: 'الماضي', pattern: 'الفاعل + het + [التفاصيل] + (البادئة + ge- + جذر الفعل)' },
        { labelAr: 'الجملة الفرعية (مع dat / omdat)', pattern: 'dat + الفاعل + ... + (البادئة + الفعل متلاصقاً في كلمة واحدة!)' },
      ],
      explanationAr: [
        'انظر إلى الفعل **opstaan** (يستيقظ = op + staan): في الحاضر: Ek staan vroeg **op** (استيقظتُ مبكراً / أستيقظ باكراً). في الماضي: Ek het vroeg **opgestaan**. وفي الجملة الفرعية: Hy sê dat hy vroeg **opstaan** (تعود كلمة واحدة متصلة!).',
        'أمّا في الجملة الفرعية الماضية: omdat hy vroeg **opgestaan het**.',
        'ميّز بين المنفصلة (التي يقع النبر الصوتي على بادئتها مثل **óp**staan, **áán**kom, **úit**nooi) وغير المنفصلة (التي يقع النبر على جذرها مثل be**táál**, ver**stáán**, ont**móét** ولا تنفصل ولا تقبل ge-).',
      ],
      examples: [
        { target: 'Die trein kom presies om agtuur aan.', ar: 'يصل القطار تمام الساعة الثامنة (aankom ينفصل).' },
        { target: 'Ek het my vriende vir ete uitgenooi.', ar: 'دعوتُ أصدقائي للعشاء (uit-ge-nooi).' },
        { target: 'Hy het vergeet dat die winkel vroeg toemaak.', ar: 'نسي أن المتجر يُغلق مبكراً (متلاصقة بعد dat).' },
        { target: 'Skakel asseblief die lig af voordat jy gaan slaap.', ar: 'من فضلك أطفئ النور قبل أن تنام (afskakel).' },
      ],
      mistakes: [
        {
          wrong: 'Ek opstaan elke oggend om ses-uur.',
          right: 'Ek staan elke oggend om ses-uur op.',
          whyAr: 'في الجملة الرئيسية الحاضرة يجب فصل البادئة op ووضعها في نهاية الجملة.',
        },
        {
          wrong: 'Sy het geaankom gister.',
          right: 'Sy het gister aangekom.',
          whyAr: 'في الأفعال الانفصالية تُقحم السابقة ge- بين البادئة والجذر (aan-ge-kom) لا قبل البادئة.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الصيغة الصحيحة لجملة "أغلقنا الباب" من الفعل toemaak؟',
          options: [
            'Ons het die deur getoemaak.',
            'Ons het die deur toegemaak.',
            'Ons het toegemaak die deur.',
            'Ons maak die deur toe het.',
          ],
          answerIndex: 1,
          explanationAr: 'تدخل ge- بين البادئة المنفصلة toe والفعل maak في نهاية الجملة: toegemaak.',
        },
        {
          promptAr: 'ماذا يحدث للفعل "uitgaan" (يخرج) داخل جملة فرعية بعد omdat؟',
          options: [
            'ينفصل إلى gaan ... uit',
            'يلتصق مجدداً في آخر الجملة الفرعية ككلمة واحدة (uitgaan)',
            'يأخذ ge- في الحاضر',
            'يبقى في المرتبة الثانية',
          ],
          answerIndex: 1,
          explanationAr: 'عند انتقال الفعل المصرف إلى نهاية الجملة الفرعية يلتئم مجدداً مع بادئته في كلمة واحدة: omdat ons vanaand uitgaan.',
        },
      ],
    },
    {
      id: 'af-b1-2',
      level: 'B1',
      titleAr: 'المبني للمجهول (word في الحاضر و is في الماضي)',
      titleTarget: 'Die Lydende Vorm (Passive Voice)',
      summaryAr:
        'تُصاغ جملة المبني للمجهول في الأفريكانية عبر فعلين مساعدين: **word** (يُفعل — للحدث الجاري في الحاضر) و **is** (قد فُعل — للماضي والحدث المنجز)، بينما يتقدم المستقبل بـ **sal ... word**!',
      formulas: [
        { labelAr: 'المضارع المجهول', pattern: 'الفاعل الجديد + word + [deur الفاعل الحقيقي] + ge- + الفعل' },
        { labelAr: 'الماضي المجهول', pattern: 'الفاعل الجديد + is + [deur الفاعل الحقيقي] + ge- + الفعل' },
        { labelAr: 'المستقبل المجهول', pattern: 'الفاعل الجديد + sal + ... + ge- + الفعل + word' },
      ],
      explanationAr: [
        'هذا الفارق الدقيق بالغ الأهمية: Die huis **word** gebou (البيت *يُبنى* الآن) مقابل Die huis **is** verlede jaar gebou (البيت *بُني* العام الماضي — لاحظ استخدام is وحدها للماضي المجهول دون het أو was، لأن was تعني "كان قد بُني" كحالة سابقة!).',
        'حرف الجر الدال على المنفذ الحقيقي في المبني للمجهول هو **deur** ("من قِبل"): Die brief is deur my ma geskryf (كُتبت الرسالةُ من قِبل أمي).',
        'عند وجود أداة نفي مزدوجة في المجهول تتبع القاعدة المعتادة: Die werk word nie vandag gedoen nie.',
      ],
      table: {
        titleAr: 'أزمنة المبني للمجهول لفعل skryf (يكتب)',
        headers: ['الزمن', 'المبني للمعلوم', 'المبني للمجهول', 'الترجمة'],
        rows: [
          ['الحاضر', 'Hy skryf die brief.', 'Die brief word geskryf.', 'تُكتب الرسالة.'],
          ['الماضي', 'Hy het die brief geskryf.', 'Die brief is geskryf.', 'كُتبت الرسالة.'],
          ['الماضي البعيد/التام', 'Hy het die brief geskryf.', 'Die brief was geskryf.', 'كانت الرسالة قد كُتبت.'],
          ['المستقبل', 'Hy sal die brief skryf.', 'Die brief sal geskryf word.', 'ستُكتب الرسالة.'],
        ],
      },
      examples: [
        { target: 'Afrikaans word deur miljoene mense gepraat.', ar: 'يتحدث الملايين اللغة الأفريكانية (تُحكى من قِبل).' },
        { target: 'Die brug is in 1995 gebou.', ar: 'بُني الجسر في عام 1995 (ماضٍ مجهول بـ is).' },
        { target: 'Die uitslae sal môre aangekondig word.', ar: 'ستُعلن النتائج غداً.' },
        { target: 'Groot foute word soms gemaak.', ar: 'تُرتكب أخطاء كبيرة أحياناً.' },
      ],
      mistakes: [
        {
          wrong: 'Die brief het deur Jan geskryf.',
          right: 'Die brief is deur Jan geskryf.',
          whyAr: 'الماضي المبني للمجهول في الأفريكانية يستخدم المساعد is (لا het ولا het ... geword).',
        },
        {
          wrong: 'Die brief sal geskryf is.',
          right: 'Die brief sal geskryf word.',
          whyAr: 'في المستقبل المجهول يكون المصدر النهائي دائماً word لا is.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "سُرقت السيارة أمس" (steel → gesteel؛ motor = سيارة)؟',
          options: [
            'Die motor word gister gesteel.',
            'Die motor is gister gesteel.',
            'Die motor het gister gesteel.',
            'Die motor sal gister gesteel word.',
          ],
          answerIndex: 1,
          explanationAr: 'للحَدث الماضي المكتمل في المبني للمجهول نستخدم is في المرتبة الثانية: Die motor is gister gesteel.',
        },
        {
          promptAr: 'أي حرف جر يحدد الفاعل المنفذ في الجملة المجهولة؟',
          options: ['van', 'met', 'deur', 'vir'],
          answerIndex: 2,
          explanationAr: 'deur تعني "بواسطة / من قِبل" في تراكيب المبني للمجهول.',
        },
      ],
    },
    {
      id: 'af-b1-3',
      level: 'B1',
      titleAr: 'المصدر المسبوق بـ (om ... te) والمصغرات (-tjie / -pie / -kie)',
      titleTarget: 'Die Infinitief (om ... te) en Verkleinwoorde',
      summaryAr:
        'تُصاغ جمل الغاية والمصدر التكميلي في الأفريكانية بتركيب **om ... te + الفعل**، كما تتميز الأفريكانية بكثافة التصغير اللطيف (-tjie / -pie / -kie / -ie) الذي يتحول أحياناً إلى صفات ومعانٍ مستقلة.',
      formulas: [
        { labelAr: 'المصدر مع om ... te', pattern: 'om + [التفاصيل] + te + الفعل (وبعد الأفعال المنفصلة: البادئة + te + الجذر مثل om op te staan)' },
        { labelAr: 'التصغير', pattern: 'الاسم + -tjie (بعد n/l/r/علة) / -pie (بعد m) / -kie (بعد ng) / -ie (بعد k/p/t/s/g)' },
      ],
      explanationAr: [
        'نستخدم **om ... te** لقول "لكي" أو بعد الصفات والأفعال غير الناقصة: Ek probeer om Afrikaans **te praat** (أحاول أن أتحدث الأفريكانية)، Dit is lekker om hier **te wees** (من اللطيف التواجد هنا).',
        'عند نفي om ... te تأتي nie قبل om ومرة أخرى في النهاية أو قبل te: Ek verkies om nie laat te kom nie (أفضل ألا أتأخر).',
        'لواحق التصغير في الأفريكانية واسعة الاستعمال للتلطيف والود مثل الهولندية: koppie (كوب من kop)، bietjie (قليلاً)، oomblikkie (لحظة واحدة)، boompie (شجرة صغيرة)، hondjie (جرو)، meisie ← meisietjie.',
      ],
      examples: [
        { target: 'Ek studeer hard om my eksamen te slaag.', ar: 'أدرس بجد لكي أنجح في امتحاني.' },
        { target: 'Dit is belangrik om elke dag oefening te kry.', ar: 'من المهم ممارسة التمارين كل يوم.' },
        { target: 'Gee my asseblief ’n koppie tee en ’n klein bietjie suiker.', ar: 'أعطني من فضلك فنجان شاي وقليلاً من السكر.' },
        { target: 'Sy het vergeet om die deur toe te maak.', ar: 'نسيت أن تغلق الباب (البادئة toe تسبق te).' },
      ],
      mistakes: [
        {
          wrong: 'Sy het probeer te kom (إسقاط om غالباً).',
          right: 'Sy het probeer om te kom.',
          whyAr: 'تفضل الأفريكانية — على عكس الهولندية أحياناً — استخدام om ... te كاملة مع الأفعال التكميلية مثل probeer و vergeet و besluit.',
        },
        {
          wrong: 'Ek wil om huis toe te gaan.',
          right: 'Ek wil huis toe gaan.',
          whyAr: 'الأفعال الناقصة (kan, wil, moet, sal, mag) لا تقبل om ... te أبداً.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الموضع الصحيح لكلمة te مع الفعل المنفصل "opstaan" (يستيقظ)؟',
          options: [
            'om te opstaan',
            'om op te staan',
            'te om opstaan',
            'om opstaan te',
          ],
          answerIndex: 1,
          explanationAr: 'في الأفعال الانفصالية يدخل الحرف te بين البادئة والجذر تماماً مثل ge-: om op te staan.',
        },
        {
          promptAr: 'ما تصغير كلمة "boom" (شجرة) المنتهية بـ m؟',
          options: ['boomie', 'boomtjie', 'boompie', 'boomkie'],
          answerIndex: 2,
          explanationAr: 'الأسماء المنتهية بـ m تأخذ لاحقة التصغير -pie: boompie.',
        },
      ],
    },
    {
      id: 'af-b1-4',
      level: 'B1',
      titleAr: 'الجمل الموصولة (wat / wie se / waar-)',
      titleTarget: 'Betreklike Bysinne (Relative Clauses with wat / wie se)',
      summaryAr:
        'تتخلى الأفريكانية عن صعوبة ضمائر الوصل المتعددة: تستعمل كلمة واحدة هي **wat** ("الذي/التي/الذين") للبشر والأشياء على السواء، و **wie se** ("الذي يملك/له") للملكية، بينما تأخذ حروف الجر المقرونة بغير العاقل البادئة **waar-**!',
      formulas: [
        { labelAr: 'الموصول العام', pattern: 'الاسم (عاقل أو غير عاقل) + wat + ... + الفعل المصرف في النهاية' },
        { labelAr: 'الموصول المجرور للعاقل', pattern: 'الاسم البشري + حرف الجر + wie + ... + الفعل في النهاية (مثل: met wie)' },
        { labelAr: 'الموصول المجرور لغير العاقل', pattern: 'الاسم + waar- + حرف الجر (waarin / waarmee / waarop) + ... + الفعل في النهاية' },
      ],
      explanationAr: [
        'انتبه: حتى مع البشر كفاعل أو مفعول به نستخدم **wat**! مثال: Die man **wat** daar staan (الرجل الذي يقف هناك)، Die mense **wat** ek gister ontmoet het (الناس الذين التقيتُ بهم أمس).',
        'نستخدم **wie** فقط بعد حرف جر للعاقل (met wie مع من، vir wie لأجل من) أو بصيغة الملكية **wie se** ("الذي ...ـه"): Die meisie **wie se** boek ek geleen het (الفتاة التي استعرتُ كتابها).',
        'لغير العاقل المسبوق بحرف جر، يُدمج الحرف مع **waar**: Die pen **waarmee** ek skryf (القلم الذي أكتب به — met تتحول إلى mee)، Die huis **waarin** ons woon (البيت الذي نسكن فيه).',
      ],
      examples: [
        { target: 'Die vrou wat langs ons woon, is ’n dokter.', ar: 'المرأة التي تسكن بجانبنا طبيبة.' },
        { target: 'Die boek wat ek lees, is baie spannend.', ar: 'الكتاب الذي أقرأه مشوّق جداً.' },
        { target: 'Die seun met wie ek gepraat het, is my neef.', ar: 'الولد الذي تحدثتُ معه هو ابن عمي (حرف جر + عاقل = wie).' },
        { target: 'Die stoel waarop jy sit, is antiek.', ar: 'الكرسي الذي تجلس عليه أثري (waar + op).' },
      ],
      mistakes: [
        {
          wrong: 'Die man wie daar staan.',
          right: 'Die man wat daar staan.',
          whyAr: 'بدون حرف جر قبلها، نستخدم wat دائماً سواء أكان الاسم عاقلاً أم غير عاقل؛ كلمة wie وحدها في الموصول خطأ شائع بسبب الإنجليزية.',
        },
        {
          wrong: 'Die pen met wat ek skryf.',
          right: 'Die pen waarmee ek skryf.',
          whyAr: 'حرف الجر مع غير العاقل في الموصول لا يأتي مع wat، بل يُركَّب مع waar- (وهنا met تنقلب إلى mee: waarmee).',
        },
      ],
      quiz: [
        {
          promptAr: 'أكمل: "Die student ____ werk gewen het, is baie bly." (الطالب الذي فاز عمله — ملكية)',
          options: ['wat se', 'wie se', 'wie', 'waarvan'],
          answerIndex: 1,
          explanationAr: 'للدلالة على صلة الملكية ("الذي عملُه") نستخدم wie se في اللغة الفصيحة.',
        },
        {
          promptAr: 'ما الموصول الصحيح لغير العاقل مع حرف الجر in ("المدينة التي أعيش فيها")؟',
          options: ['in wat', 'in wie', 'waarin', 'daarin'],
          answerIndex: 2,
          explanationAr: 'الاسم غير العاقل مع حرف الجر in يندمجان في waar-in ← waarin.',
        },
      ],
    },
    {
      id: 'af-b1-5',
      level: 'B1',
      titleAr: 'الضمائر غير المباشرة للمكان والأداة (daar + حرف جر: daarmee, daarvoor)',
      titleTarget: 'Voornaamwoordelike Bywoorde (daar- / hier- / waar- + Voorsetsel)',
      summaryAr:
        'لا تستخدم الأفريكانية الضمير dit بعد حروف الجر للأشياء والأفكار (لا يُقال *met dit* ولا *vir dit*!)؛ بل تستعيض عنها بدمج **daar-** (ذلك) أو **hier-** (هذا) أو **waar-** (ماذا) قبل حرف الجر!',
      formulas: [
        { labelAr: 'القاعدة القياسية', pattern: 'vir dit → daarvoor | met dit → daarmee | in dit → daarin | op dit → daarop' },
        { labelAr: 'في الاستفهام', pattern: 'wat + vir → waarvoor؟ | wat + met → waarmee؟ | wat + oor → waaroor؟' },
      ],
      explanationAr: [
        'لاحظ التحولات الصوتية للحرفين vir و met عند دمجهما: **vir** تصبح **-voor** (daarvoor لذلك، waarvoor لماذا/لأي غرض؟)، و **met** تصبح **-mee** (daarmee به، hiermee بهذا، waarmee بماذا؟).',
        'في الجمل الطويلة قد تنفصل daar عن حرف جرها وتذهب daar إلى ما بعد الفعل وتبقى حرف الجر قبل الفعل الأخير: Ek stem nie **daar**mee saam nie أو Ek het **daar** nie aan gedink nie (لم أفكر في ذلك).',
        'تنطبق هذه القاعدة حصراً على غير العاقل والأفكار المجردة؛ أما البشر فيبقون مع حرف الجر والضمير (met hom معه، vir haar لأجلها).',
      ],
      examples: [
        { target: 'Ek is baie bly daaroor.', ar: 'أنا سعيد جداً بذلك (oor + dit → daaroor).' },
        { target: 'Waarmee kan ek jou help?', ar: 'بماذا أستطيع مساعدتك؟ (met + wat → waarmee).' },
        { target: 'Hier is die sleutel; jy kan die deur daarmee oopmaak.', ar: 'ها هو المفتاح؛ يمكنك فتح الباب به.' },
        { target: 'Ons het nie daarop gereken nie.', ar: 'لم نحسب حساباً لذلك.' },
      ],
      mistakes: [
        {
          wrong: 'Ek is bly oor dit.',
          right: 'Ek is bly daaroor (أو daaroor bly).',
          whyAr: 'تُحظر الصيغة (حرف جر + dit) للأشياء؛ لا بد من قلبها إلى مركب daar- + حرف الجر.',
        },
        {
          wrong: 'Met wat skryf jy?',
          right: 'Waarmee skryf jy?',
          whyAr: 'الاستفهام بحرف جر لغير العاقل يستخدم waar- + الحرف (ومع met تصبح waarmee).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما البديل الفصيح لعبارة "vir dit" (لذلك / من أجل هذا)؟',
          options: ['dits', 'vir hom', 'daarvoor', 'hiervir'],
          answerIndex: 2,
          explanationAr: 'vir + dit تنقلب إلى daar + voor = daarvoor.',
        },
        {
          promptAr: 'كيف تسأل "عمّ تتحدثون؟" (oor = عن)؟',
          options: ['Oor wat praat julle?', 'Waaroor praat julle?', 'Daaroor praat julle?', 'Wie oor praat julle?'],
          answerIndex: 1,
          explanationAr: 'oor + wat تندمجان في أداة الاستفهام المركبة waaroor.',
        },
      ],
    },

    // ======================== B2 ========================
    {
      id: 'af-b2-1',
      level: 'B2',
      titleAr: 'التكرار التوكيدي (Reduplikasie: gou-gou, loop-loop, stuk-stuk)',
      titleTarget: 'Reduplikasie in Afrikaans',
      summaryAr:
        'من أجمل سمات الأفريكانية — المتأثرة بلغات الملايو واللغات المحلية في الكيب — تكرار الكلمة مرتين (Reduplication) لإضفاء ظلال دلالية دقيقة من السرعة، أو الاستمرار، أو التوزيع، أو التخفيف.',
      formulas: [
        { labelAr: 'تكرار الظروف والصفات', pattern: 'ظرف-ظرف (gou-gou سريعاً جداً؛ stadig-stadig ببطء شديد)' },
        { labelAr: 'تكرار الأفعال (الحال المتزامن)', pattern: 'فعل-فعل (loop-loop ماشياً/أثناء المشي؛ lag-lag ضاحكاً)' },
        { labelAr: 'تكرار الأسماء (التوزيع)', pattern: 'اسم-اسم (twee-twee اثنين اثنين؛ stuk-stuk قطعة قطعة)' },
      ],
      explanationAr: [
        'تكرار الفعل يمنح حالاً متزامناً أنيقاً يختصر جملة كاملة: Die kind het **huil-huil** huis toe geloop (سار الطفل نحو البيت وهو يبكي!).',
        'تكرار الأعداد أو الكميات يفيد التوزيع المنظم: Hulle het **een-een** die kamer binnegekom (دخلوا الغرفة واحداً تلو الآخر).',
        'وتُنشئ الـ Reduplication أحياناً أفعالاً أو تعبيرات مستقلة دالة على الاسترخاء أو التكرار المتقطع: ek **lees-lees** maar so (أقرأ قليلاً بين الحين والآخر)، Hy **dink-dink** eers (يتأمل قليلاً قبل القرار).',
      ],
      examples: [
        { target: 'Ek kom gou-gou terug.', ar: 'سأعود بسرعة فائقة (على عجل).' },
        { target: 'Sy het lag-lag die wedloop gewen.', ar: 'فازت بالسباق وهي تضحك (بكل سهولة).' },
        { target: 'Die studente het twee-twee in die ry gestaan.', ar: 'وقف الطلاب في الصف اثنين اثنين.' },
        { target: 'Ons moet die probleem stuk-stuk oplos.', ar: 'علينا أن نحل المشكلة جزءاً بجزء.' },
      ],
      mistakes: [
        {
          wrong: 'Hy het gehuil-gehuil geloop.',
          right: 'Hy het huil-huil geloop.',
          whyAr: 'الفعل المكرر بوصفه حالاً متزامناً يبقى في جذره المجرد دون سابقة الماضي ge- حتى داخل الجملة الماضية.',
        },
        {
          wrong: 'stadig stadig (بدون شرطة الوصل).',
          right: 'stadig-stadig.',
          whyAr: 'تُكتب الكلمات المكررة في الأفريكانية مربوطة بشرطة (-) غالباً كوحدة معجمية واحدة.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما دلالة التكرار في جملة "Sy het sing-sing die werk gedoen"؟',
          options: [
            'توقفت عن الغناء والعمل',
            'أدت العمل وهي تغني في الوقت نفسه',
            'غنّت بعد الانتهاء من العمل',
            'رفضت أن تغني',
          ],
          answerIndex: 1,
          explanationAr: 'تكرار الفعل (sing-sing) يعمل عمل اسم الفاعل أو الحال المتزامن ("وهي تغني").',
        },
        {
          promptAr: 'ما معنى التكرار العددي "honderde-honderde" أو "drie-drie"؟',
          options: ['حساب ناقص', 'التوزيع المجموعي (ثلاثة ثلاثة / بالمئات)', 'طرح الأعداد', 'النفي'],
          answerIndex: 1,
          explanationAr: 'تكرار الأعداد والأسماء يفيد التوزيع الجماعي المنظم أو التكثير.',
        },
      ],
    },
    {
      id: 'af-b2-2',
      level: 'B2',
      titleAr: 'الشرط الافتراضي غير الواقع (sou + مصدر / sou ... het)',
      titleTarget: 'Die Voorwaardelike Wyse (Unreal Conditionals)',
      summaryAr:
        'تعتمد الأفريكانية على الفعل الناقص الماضي **sou** لصياغة الشرط الافتراضي الحاضر ("لو كنتُ... لفعلتُ") والشرط المستحيل الماضي بإدخال **het** في ختام الجملة ("لو كنتُ قد... لكنتُ قد...").',
      formulas: [
        { labelAr: 'الشرط الافتراضي الحاضر', pattern: 'As + فاعل + ماضٍ خاص (was/kon/gehad het) ← جواب: فاعل + sou + مصدر' },
        { labelAr: 'الشرط المستحيل الماضي', pattern: 'As + فاعل + ... + ge-فعل + het ← جواب: فاعل + sou + ... + ge-فعل + het' },
      ],
      explanationAr: [
        'تأمل المثالين بدقة: في الحاضر الافتراضي: As ek genoeg geld **gehad het** (أو **was** ryk), **sou** ek ’n huis **koop** (لو كان عندي مال كافٍ، لاشتريتُ بيتاً).',
        'في الماضي المستحيل (تعبير عن الندم على ما فات): As ek dit **geweet het**, **sou** ek nie **gekom het** nie (لو كنتُ قد علمتُ ذلك، لما أتيتُ — لاحظ **sou ... ge-فعل + het** في الجواب!).',
        'يمكن الاستغناء عن أداة الشرط as بتقديم الفعل المصرف في بداية الجملة على النمط الجرماني الرفيع: **Was** ek jy, sou ek nie gaan nie (لو كنتُ مكانك لما ذهبتُ).',
      ],
      examples: [
        { target: 'As ek ’n voël was, sou ek oor die see vlieg.', ar: 'لو كنتُ طائراً، لحلقتُ فوق البحر.' },
        { target: 'As jy vroeër gebel het, sou ons vir jou gewag het.', ar: 'لو اتصلتَ مبكراً، لكنا انتظرناك.' },
        { target: 'Ek sou graag saam wou gaan, maar ek moet werk.', ar: 'لوددتُ لو أستطيع الذهاب معك، لكن عليّ العمل.' },
        { target: 'Het hy maar geluister, sou die ongeluk nie gebeur het nie.', ar: 'لو أنه استمع فحسب، لما وقع الحادث (تقديم het بدون as!).' },
      ],
      mistakes: [
        {
          wrong: 'As ek geld sou het, sou ek dit koop.',
          right: 'As ek geld gehad het, sou ek dit koop.',
          whyAr: 'لا نضع sou في جملة الشرط بعد as في الفصحى الأفريكانية؛ بل نستخدم الماضي (was / kon / gehad het) في الشرط و sou في جوابه.',
        },
        {
          wrong: 'Ek sou gister gekom (نسيان het النهائية في ماضي الافتراض).',
          right: 'Ek sou gister gekom het.',
          whyAr: 'للدلالة على الافتراض الماضي ("كنتُ سآتي ولم أفعل") يلزم ختام الفعل بـ ge- + het بعد sou.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "لو درسَ بجد، لنجح في الامتحان (في الماضي)"؟',
          options: [
            'As hy hard studeer het, sal hy slaag.',
            'As hy hard gestudeer het, sou hy geslaag het.',
            'As hy hard sou studeer, het hy geslaag.',
            'As hy hard studeer, sou hy slaag het.',
          ],
          answerIndex: 1,
          explanationAr: 'الشرط الماضي المستحيل يجمع gestudeer het في جملة الشرط مع sou ... geslaag het في الجواب.',
        },
        {
          promptAr: 'ما التركيب البلاغي في "Was ek ryk, sou ek reis"؟',
          options: [
            'سؤال مباشر عن الماضي',
            'جملة شرطية افتراضية محذوفة الأداة as ومُقدّمة الفعل was',
            'جملة نفي مزدوج',
            'أسلوب أمر مهذب',
          ],
          answerIndex: 1,
          explanationAr: 'تقديم الفعل الماضي (was/het/kon) على الفاعل يحل محل الأداة الشرطية as بأسلوب أدبي رفيع.',
        },
      ],
    },
    {
      id: 'af-b2-3',
      level: 'B2',
      titleAr: 'الجمل المزدوجة بالماضي والحاضر المستمر (besig om te / aan die + مصدر)',
      titleTarget: 'Die Voortdurende Aksie en Werkwoordskakeling',
      summaryAr:
        'تُعبّر الأفريكانية عن الحاضر أو الماضي المستمر ("أثناء/في خضم الفعل") بأربعة قوالب اصطلاحية بالغة الدقة: **besig om te**، و **aan die + اسم/فعل**، أو بأفعال الوضعية (sit/lê/staan + en).',
      formulas: [
        { labelAr: 'الاستمرار الصريح', pattern: 'is/was + besig om + ... + te + الفعل' },
        { labelAr: 'الحال الحركي/الوضعي (شائع جداً)', pattern: 'sit / staan / lê / loop + en + الفعل (مثال: sit en lees جالس يقرأ)' },
      ],
      explanationAr: [
        'التركيب الهولندي-الأفريكاني اللطيف بأفعال الوضع الجسدي (sit يجلس، staan يقف، lê يستلقي، loop يمشي) مع حرف العطف **en** فريد وحقيقي جداً: Die man **staan en praat** (الرجل واقف يتحدث = يتحدث الآن)، Sy **sit en werk** (هي جالسة تعمل الآن)!',
        'المدهش في الماضي مع أفعال الوضع الجسدي: عند تحويلها إلى الماضي باستخدام het، يأخذ الفعل الأول وحده فقط sابقة ge- (أو لا يأخذ في بعض التركيبات المتلاحقة، بل القاعدة الفصيحة الحديثة: **het gesit en lees** لا *gesit en gelees*!): Sy het die hele middag gesit en lees (جلست تقرأ طوال الظهيرة).',
        'كما تعبّر **besig om te** عن الانشغال الراهن: Ek is besig om kos te maak (أنا مشغول بإعداد الطعام حالياً).',
      ],
      examples: [
        { target: 'Die studente is besig om vir die toets te studeer.', ar: 'الطلاب منهمكون في الدراسة للاختبار.' },
        { target: 'Oupa sit op die stoep en koerant lees.', ar: 'الجد جالس على الشرفة يقرأ الجريدة.' },
        { target: 'Ons het die hele aand gesit en gesels.', ar: 'جلسنا نتجاذب أطراف الحديث طوال المساء (فقط gesit أخذت ge- أو كلتاهما لو استقلا).' },
        { target: 'Sy was aan die huil toe ek inkom.', ar: 'كانت تبكي (في حالة بكاء) عندما دخلتُ.' },
      ],
      mistakes: [
        {
          wrong: 'Hy is praat nou (ترجمة إنجليزية حرفية لـ is speaking).',
          right: 'Hy is besig om te praat (أو Hy praat nou / Hy staan en praat).',
          whyAr: 'لا تُركب الأفريكانية الحاضر المستمر بوضع is قبل الفعل المصرف مباشرة؛ يجب استخدام besig om te أو أفعال الوضع + en.',
        },
        {
          wrong: 'Hy het gestaan en gewag (كأسلوب مستمر واحد).',
          right: 'Hy het gestaan en wag.',
          whyAr: 'في تلازم الأفعال (Hendiadys) بالماضي، يحمل الفعل الأول المساعد ge- (gestaan) ويبقى الفعل المرافق الثاني مجرداً (wag).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة المعبرة بدقة عن "أمي منهمكة الآن في قراءة رسالتك"؟',
          options: [
            'My ma is lees jou brief.',
            'My ma is besig om jou brief te lees.',
            'My ma het besig jou brief lees.',
            'My ma lees om te besig.',
          ],
          answerIndex: 1,
          explanationAr: 'للاستمرار الحاضر نستخدم الصيغة الثابتة: is besig om ... te + المصدر.',
        },
        {
          promptAr: 'ما الصيغة الصحيحة في الماضي للتركيب الوضعي المستمر "كنا نجلس ونأكل"؟',
          options: [
            'Ons het gesit en eet.',
            'Ons het sit en geëet.',
            'Ons het geëet gesit.',
            'Ons was sit en eet.',
          ],
          answerIndex: 0,
          explanationAr: 'في تلازم الفعلين بـ en في الماضي، يسبق ge- الفعل الوضعي الأول (gesit) ويظل الفعل الثاني (eet) بلا ge-.',
        },
      ],
    },
    {
      id: 'af-b2-4',
      level: 'B2',
      titleAr: 'المقارنة والتفضيل والمشتقات من الصفات (Trappe van Vergelyking)',
      titleTarget: 'Trappe van Vergelyking (Comparatives & Superlatives)',
      summaryAr:
        'تُبنى صيغة المقارنة بإضافة **-er** (مع أداة المقارنة **as** "من") وصيغة التفضيل الأعلى بإضافة **-ste** مسبوقة بـ **die**، مع مراعاة قواعد طول العلة والشواذ القياسية.',
      formulas: [
        { labelAr: 'المقارنة', pattern: 'الصفة + -er + as + الطرف الثاني (أو meer + الصفة بعد -e مثل meer tevrede)' },
        { labelAr: 'التفضيل الأعلى', pattern: 'die + الصفة + -ste (أو die meeste + الصفة)' },
      ],
      explanationAr: [
        'الصفات التي تنتهي بـ -r تكرر r في المقارنة? لا بل تقحم **-d-** لتسهيل النطق بين r و er! مثال: duur (غالٍ) ← **duurder** (أغلى) ← duurste؛ ver (بعيد) ← **verder**؛ swaar (ثقيل) ← **swaer / swaarder**؛ lekker ← lekkerder.',
        'الصفات الشاذة الشائعة: goed (جيد) ← **beter** ← **beste**؛ baie/veel (كثير) ← **meer** ← **meeste**؛ min (قليل) ← **minder** ← **minste**؛ sleg (سيء) ← **slegter / erger** ← **slegste / ergste**.',
        'وللتساوي نستخدم **net so ... soos**: Jan is net so lank soos Piet (يان طويل تماماً مثل بيت).',
      ],
      examples: [
        { target: 'Kaapstad is ouer as Johannesburg.', ar: 'كيب تاون أقدم من جوهانسبرغ.' },
        { target: 'Hierdie boek is duurder as daardie een.', ar: 'هذا الكتاب أغلى من ذاك (-d- بين r و er).' },
        { target: 'Sy is die slimste student in die hele klas.', ar: 'هي أذكى طالبة في الصف كله.' },
        { target: 'Die weer is vandag net so koud soos gister.', ar: 'الطقس اليوم بارد تماماً مثل أمس.' },
      ],
      mistakes: [
        {
          wrong: 'Hy is langer dan ek.',
          right: 'Hy is langer as ek.',
          whyAr: 'أداة المقارنة في الأفريكانية الفصحى هي **as** (لا dan الهولندية، ولا van العامية).',
        },
        {
          wrong: 'duurer / verer.',
          right: 'duurder / verder.',
          whyAr: 'الصفات المنتهية بـ r تقحم d فاصلة قبل لاحقة المقارنة -er.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما صيغة المقارنة من كلمة "swaar" (ثقيل/صعب)؟',
          options: ['swarer', 'swaer / swaarder', 'meer swaar', 'swarster'],
          answerIndex: 1,
          explanationAr: 'بسبب انتهائها بـ r تقبل swaar إدخال d لتصبح swaarder (أو الشكل التلييني القديم swaer).',
        },
        {
          promptAr: 'أكمل صيغة التساوي: "My broer is net so oud ____ jy."',
          options: ['as', 'soos', 'than', 'van'],
          answerIndex: 1,
          explanationAr: 'أداة التساوي بعد net so هي soos (بينما as للمفاضلة).',
        },
      ],
    },
    {
      id: 'af-b2-5',
      level: 'B2',
      titleAr: 'تحويل الأفعال والصفات إلى أسماء مجردة (-heid, -ing, die + مصدر)',
      titleTarget: 'Naamwoordsvorming (-heid / -ing / -te / die + Werkwoord)',
      summaryAr:
        'تتيح الأفريكانية إنتاج الأسماء المجردة والمصادر بسهولة فائقة عبر إضافة أداة التعريف **die** أمام أي مصدر فعل ("القراءة"، "المشي")، أو استخدام اللواحق القياسية **-heid** (للمفاهيم)، و **-ing** (للعمليات).',
      formulas: [
        { labelAr: 'المصدر الاسمي', pattern: 'die / ’n + جذر الفعل (أو متبوعاً بـ van) ← يعامل اسماً مفرداً' },
        { labelAr: 'الأسماء المعنوية', pattern: 'صفة + -heid (جمعها -hede!) | فعل + -ing (جمعها -inge / -ings)' },
      ],
      explanationAr: [
        'اللاحقة **-heid** تحول الصفة إلى اسم مجرد مؤنث الدلالة تاريخياً وجمعه الشائع -hede: vry (حر) ← vryheid (الحرية)، moontlik (ممكن) ← moontlikheid (إمكانية، جمعها moontlikhede)، eerlikheid (الصدق)، gesondheid (الصحة).',
        'اللاحقة **-ing** تحول الفعل إلى حدث اسمي: besluit ← besluit? لا، vergader (يجتمع) ← vergadering (اجتماع)، ontwikkel (يطور) ← ontwikkeling (تطوير)، verduidelik (يشرح) ← verduideliking (شرح).',
        'لاحظ التركيب السلس للمصدر المفعول: **Die lees van boeke** verbreed jou kennis (قراءة الكتب توسع معرفتك)، أو **Sy aanhoudende geklop** aan die deur (طرقه المتواصل بالسابقة ge- للأصوات المتكررة المزعجة مثل gekla التذمر، gepraat الثرثرة!).',
      ],
      examples: [
        { target: 'Die leer van ’n nuwe taal verg baie geduld.', ar: 'يتطلب تعلّم لغة جديدة صبراً كبيراً.' },
        { target: 'Eerlikheid is die grondslag van vertroue.', ar: 'الصدق هو أساس الثقة.' },
        { target: 'Ons het baie moontlikhede vir die toekoms bespreek.', ar: 'ناقشنا إمكانيات كثيرة للمستقبل (-heid → -hede).' },
        { target: 'Al daardie gepraat het my hoofpyn gegee.', ar: 'كل ذلك الكلام المستمر أصابني بالصداع (المصدر الانفعالي بـ ge-).' },
      ],
      mistakes: [
        {
          wrong: 'moontlikheids (جمع الأسماء المنتهية بـ heid بـ s).',
          right: 'moontlikhede.',
          whyAr: 'الجمع القياسي الوحيد للأسماء المنتهية بـ -heid هو تحويلها إلى **-hede**.',
        },
        {
          wrong: 'Groot lees van boeke.',
          right: 'Die lees van boeke (أو Baie lees van boeke).',
          whyAr: 'لتشغيل الفعل كفاعل اسمي مجرد نستخدم أداة التعريف die قبل المصدر ثم van قبل المعمول.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما جمع كلمة "waarheid" (حقيقة)؟',
          options: ['waarheids', 'waarheide', 'waarhede', 'waarheden'],
          answerIndex: 2,
          explanationAr: 'اللاحقة -heid تُجمع دائماً في الأفريكانية على -hede: waarhede.',
        },
        {
          promptAr: 'ماذا تعطي السابقة ge- أمام جذر اسم فعل مثل "gehuil" أو "gelag" في جملة "Die gehuil van die baba"؟',
          options: [
            'صيغة الماضي البسيط',
            'الاستمرار المتكرر (غالباً بنبرة تعب أو انزعاج): البكاء المستمر للطفل',
            'المبني للمجهول',
            'التصغير',
          ],
          answerIndex: 1,
          explanationAr: 'الاسم المصدري المبدوء بـ ge- (بدون het) يدل على فعل متكرر ومزعج أحياناً مثل gekla (التذمر) و gehuil (البكاء المتواصل).',
        },
      ],
    },

    // ======================== C1 ========================
    {
      id: 'af-c1-1',
      level: 'C1',
      titleAr: 'التقديم الوجودي بـ (daar) والملكية المعكوسة والفاعل المتأخر',
      titleTarget: 'Die Onbepaalde Onderwerp met "daar" (Existential Clauses)',
      summaryAr:
        'عندما يكون الفاعل في الجملة الأفريكانية اسماً *نكرة* غير معرف ("يوجد رجل في الباب"، "كانت هناك مشاكل")، تفضل اللغة الفصيحة وضع الكلمة الفارغة **daar** ("هناك") في صدارة الجملة وتأخير الفاعل النكرة إلى ما بعد الفعل!',
      formulas: [
        { labelAr: 'الوجود النكرة', pattern: 'Daar + الفعل المصرف (is / was / het / sal / staan / lê) + الفاعل النكرة + المكان/التتمة' },
        { labelAr: 'الوجود في التابع', pattern: 'dat + daar + الفاعل النكرة + الفعل في النهاية' },
      ],
      explanationAr: [
        'انتبه لفرق daar الصرفية والدلالية: في **Daar is** ’n man by die deur (يوجد رجل عند الباب)، كلمة daar لا تعني "في ذلك المكان البعيد" بل هي "there" الوجودية؛ ويمكن الجمع بينها وبين هنا: **Daar** is baie mense **hier** (يوجد أناس كثيرون هنا)!',
        'كما يعمل التركيب نفسه مع الأفعال اللازمة الحركية والوضعية: **Daar** het gister iets vreemds gebeur (حدث شيء غريب أمس)، **Daar** lê drie boeke op die lessenaar (توجد ثلاثة كتب على المكتب).',
        'وفي المبني للمجهول غير الشخصي: **Daar** word gesê dat... (يُقال إنّ...)، **Daar** is besluit om... (تُقرِّر أن...).',
      ],
      examples: [
        { target: 'Daar is baie studente wat hierdie kursus neem.', ar: 'يوجد طلاب كثيرون يأخذون هذه الدورة.' },
        { target: 'Daar het gisteraand ’n hewige storm gewoed.', ar: 'هبت عاصفة شديدة ليلة أمس.' },
        { target: 'Daar word verwag dat die pryse sal daal.', ar: 'من المتوقع أن تنخفض الأسعار.' },
        { target: 'Is daar nog koffie in die pot?', ar: 'هل ما زال هناك قهوة في الإبريق؟' },
      ],
      mistakes: [
        {
          wrong: '’n Storm het gisteraand gewoed (جائز لكن غير طبيعي إذا كانت المعلومة جديدة تماماً بدون daar).',
          right: 'Daar het gisteraand ’n storm gewoed.',
          whyAr: 'تجنباً لبدء الجملة بفاعل نكرة يحمل معلومة مستحدثة، تقدم الأفريكانية الفصيحة الأداة الوجودية daar.',
        },
        {
          wrong: 'Daar is ’n probleem nie.',
          right: 'Daar is geen probleem nie (أو Daar is nie ’n probleem nie).',
          whyAr: 'تخضع الجملة الوجودية بـ daar لنفس قانون النفي المزدوج في النهاية.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الصياغة الأكثر فصاحة لـ "يُعتقد أنه سيفوز" (dink = يعتقد)؟',
          options: [
            'Dit word gedink hy sal wen.',
            'Daar word gedink dat hy sal wen.',
            'Hy word gedink te wen.',
            'Hier word gedink hy sal wen.',
          ],
          answerIndex: 1,
          explanationAr: 'في المبني للمجهول غير الشخصي للجمل الخبرية، تفتتح الجملة بـ daar (Daar word gedink / gesê / verwag dat...).',
        },
        {
          promptAr: 'أين تقع daar في الجملة الفرعية المصدّرة بـ omdat؟',
          options: [
            'في نهاية الجملة بعد الفعل',
            'مباشرة بعد omdat وقبل الفاعل النكرة',
            'تحذف تماماً',
            'بعد المفعول به',
          ],
          answerIndex: 1,
          explanationAr: 'تشغل daar موقع الفاعل التمهيدي فتلي أداة الربط مباشرة: omdat daar baie mense is.',
        },
      ],
    },
    {
      id: 'af-c1-2',
      level: 'C1',
      titleAr: 'تراكم الأفعال في نهاية الجملة و"تركيب الهروب" (Verb Clusters & Te + Infinitive)',
      titleTarget: 'Werkwoordgroepe (Verb Clusters) en Dubbele Infinitief',
      summaryAr:
        'عندما تجتمع ثلاثة أفعال أو أكثر في نهاية الجملة الأفريكانية (مثل "كان يجب أن يستطيع المجيء")، تتبع ترتيباً محكماً، كما تُحذف السابقة **ge-** أحياناً في بعض الأفعال المساعدة التكوينية في الماضي لتفادي ثقل النطق (مثل laat, hoor, sien).',
      formulas: [
        { labelAr: 'سلسلة ماضٍ مع فعل ناقص', pattern: 'فاعل + (het + ... + kon/wou/moes + مصدر) أو (kon/wou/moes + ... + مصدر + het)' },
        { labelAr: 'تلاحق مصدرين في الماضي', pattern: 'het + ... + [ge-محذوفة في الفعل الحسي/السببي] + مصدر: Ek het hom sien kom' },
      ],
      explanationAr: [
        'تأمل هذه القاعدة العالية المستوى: الأفعال الحسية والسببية (**sien** يرى، **hoor** يسمع، **voel** يشعر، **laat** يدع/يجعل، **help** يساعد، **gaan** يذهب، **kom** يأتي) إذا تبعها مصدر آخر في الزمن الماضي، **تفقد سابقة ge-** وتقف أمام المصدر! مثال: Ek het hom **sien** val (رأيتُه يسقط — لا *gesien val*)، Hy het my **help** werk (ساعدني في العمل)، Ons het gaan swem (ذهبنا للسباحة).',
        'أما مع الأفعال الناقصة في جملة فرعية ماضية: يمكنك وضع الماضي المفرد kon/moes أو التركيب مع het: omdat sy dit **moes doen** (أو **het moes doen** / **moes gedoen het**، ولكل منها فرق دقيق بين "اضطر أن يفعل" و"كان من المفترض أن يكون قد فعل"!).',
        'الترتيب القياسي في الجملة الفرعية لـ sal + فعل + فعل مساعد: omdat hy die werk **sal kan doen** (المصرف الأول أولاً ثم المساعد الثاني ثم الرئيسي في الخاتمة تماماً!).',
      ],
      examples: [
        { target: 'Ek het die trein sien aankom.', ar: 'رأيتُ القطار يصل (تسقط ge- من sien لوجود مصدر تالٍ).' },
        { target: 'Die onderwyser het die kinders laat skryf.', ar: 'جعل المعلم الأطفال يكتبون (laat بلا ge-).' },
        { target: 'Hy het gesê dat hy môre sal moet werk.', ar: 'قال إنه سيضطر للعمل غداً (sal moet werk).' },
        { target: 'Sy moes die dokument gister al geteken het.', ar: 'كان ينبغي أن تكون قد وقّعت الوثيقة أمس بالفعل (استنتاج/لوم ماضٍ).' },
      ],
      mistakes: [
        {
          wrong: 'Ek het haar gesien huil.',
          right: 'Ek het haar sien huil.',
          whyAr: 'قاعدة الإدغام الحدسي (IPP-effect) في الأفريكانية تسقط ge- من أفعال الإدراك والسببية (sien, hoor, laat, help) عندما يتلوها مصدر ثانٍ.',
        },
        {
          wrong: 'omdat hy die boek werk sal kan.',
          right: 'omdat hy die boek sal kan lees.',
          whyAr: 'ترتيب الأفعال المتجمعة في آخر الجملة الفرعية يتبع تسلسل التبعية من المساعد المصرف الأول (sal) ← الناقص (kan) ← الرئيسي (lees).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لقول "سمعتُهم يغنون أمس" (hoor = يسمع، sing = يغني)؟',
          options: [
            'Ek het hulle gister gehoor sing.',
            'Ek het hulle gister sien sing.',
            'Ek het hulle gister hoor sing.',
            'Ek het hulle gister sing gehoor.',
          ],
          answerIndex: 2,
          explanationAr: 'لأن hoor فعل إدراك يتبعه مصدر (sing)، تسقط سابقة الماضي ge- ليصبح: hoor sing.',
        },
        {
          promptAr: 'ما الفرق بين "Hy moet dit gedoen het" و "Hy het dit moes doen"؟',
          options: [
            'الأولى استنتاج مؤكد في الحاضر ("لا بد أنه فعل ذلك")، والثانية تدل على وجوب ماضٍ ("اضطر أن يفعله")',
            'الأولى نفي والثانية إثبات',
            'الأولى مستقبل والثانية حاضر',
            'لا فرق إطلاقاً',
          ],
          answerIndex: 0,
          explanationAr: 'موضع الفعل الناقص moet في الترتيب الأول (moet ... gedoen het) يفيد الاستنتاج المنطقي الحالي ("must have done").',
        },
      ],
    },
    {
      id: 'af-c1-3',
      level: 'C1',
      titleAr: 'الظرفية المكانية والزمانية المتقدمة وإغفال "dat" في الكلام المنقول',
      titleTarget: 'Indirekte Rede en Weglating van "dat"',
      summaryAr:
        'تسمح الأفريكانية الفصيحة بحذف أداة الربط **dat** ("أنّ") بعد أفعال القول والظن (sê, dink, glo, hoop)، وعندها يعود ترتيب الجملة الثانية إلى نظام الجملة الرئيسية V2 بدلاً من تأخير الفعل!',
      formulas: [
        { labelAr: 'مع dat (ترتيب SOV)', pattern: 'Hy sê dat hy môre kom. (الفعل في النهاية)' },
        { labelAr: 'بدون dat (ترتيب V2)', pattern: 'Hy sê hy kom môre. (الفعل في المرتبة الثانية للجملة المنقولة!)' },
      ],
      explanationAr: [
        'هذا الفارق التركيبي شديد الأناقة والحسم في التحرير الأكاديمي والصحافة: بمجرد أن تحذف dat، تعود الجملة المفعولية للعمل كجملة مستقلة بتطبيق قاعدة الفعل الثاني V2!',
        'وفي نقل الكلام في الماضي، تُبقي الأفريكانية غالباً الزمن كما كان في اللحظة الأصلية للكلام (أو تحوّله لـ sou للمستقبل المعلق): Hy het gesê hy **is** siek (أو hy **was** siek)، و Hy het belowe hy **sal** (أو **sou**) kom.',
        'تحفظ أدوات الربط المنطقية الرفيعة سلوكها الصارم مع V2 أو التبعية: **alhoewel** (مع أن — تبعية SOV)، **nogtans** (مع ذلك — V2 أو قلب)، **trouens** (في الواقع — قلب V2)، **aangesien** (بما أن — تبعية SOV).',
      ],
      examples: [
        { target: 'Ek glo dat die projek suksesvol sal wees.', ar: 'أعتقد أن المشروع سيكون ناجحاً (مع dat).' },
        { target: 'Ek glo die projek sal suksesvol wees.', ar: 'أعتقد المشروعَ سيكون ناجحاً (حذف dat وارتداد sal للمرتبة الثانية).' },
        { target: 'Aangesien die tyd min is, moet ons dadelik begin.', ar: 'بما أن الوقت ضيق، يجب أن نبدأ فوراً.' },
        { target: 'Alhoewel hy moeg was, het hy tog deurgewerk.', ar: 'على الرغم من أنه كان متعباً، فقد واصل العمل (tog للتوكيد).' },
      ],
      mistakes: [
        {
          wrong: 'Ek dink hy môre sal kom (حذف dat مع ترك الفعل في النهاية!).',
          right: 'Ek dink hy sal môre kom (أو Ek dink dat hy môre sal kom).',
          whyAr: 'إذا حُذفت dat وجب إعادة الفعل المصرف (sal) إلى الخانة الثانية فوراً بعد hy؛ وإلا تبقى dat واجبة.',
        },
        {
          wrong: 'Aangesien ons het geen tyd nie.',
          right: 'Aangesien ons geen tyd het nie.',
          whyAr: 'الرابط الرسمي aangesien ("بما أن / نظراً لأن") أداة تبعية تطرد الفعل المصرف (het) إلى ما قبل nie الأخيرة.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الشكلان الصحيحان لنقل عبارة "قالت إن لديها أخباراً مهمة"؟',
          options: [
            'Sy het gesê dat sy belangrike nuus het / Sy het gesê sy het belangrike nuus.',
            'Sy het gesê dat sy het belangrike nuus / Sy het gesê sy belangrike nuus het.',
            'فقط مع dat يجوز حذف الفعل.',
            'كلا الخيارين يتطلبان was.',
          ],
          answerIndex: 0,
          explanationAr: 'بقاء dat يؤخر het للنهاية، وحذف dat يعيد het للمرتبة الثانية بعد sy.',
        },
        {
          promptAr: 'أي رابط رسمي يعني "بما أن / حيث إن" ويؤخر الفعل للنهاية؟',
          options: ['want', 'trouens', 'aangesien', 'nogtans'],
          answerIndex: 2,
          explanationAr: 'aangesien أداة سببية رسمية تابعة تفرض ترتيب الفعل في آخر الجملة.',
        },
      ],
    },
    {
      id: 'af-c1-4',
      level: 'C1',
      titleAr: 'المشاركة الصفة من الأفعال (اسم الفاعل -ende واسم المفعول ge-)',
      titleTarget: 'Deelwoorde as Byvoeglike Naamwoorde (Participles)',
      summaryAr:
        'تعمل صيغ اسم الفاعل (الجذر + **-ende**) واسم المفعول (مسبوقاً بـ **ge-**) كصفات تسبق الاسم الموصوف وتخضع لقواعد التصريف الوصفي والتعديل الصوتي المميز في الأفريكانية!',
      formulas: [
        { labelAr: 'اسم الفاعل الوصفي', pattern: 'die + الفعل + -ende + الاسم (مثال: die huilende kind الطفل الباكي)' },
        { labelAr: 'اسم المفعول الوصفي', pattern: 'die + ge-فعل + (-e / -te / -de) + الاسم (مثال: die gebreekte glas الكأس المكسور)' },
      ],
      explanationAr: [
        'تنتهي صيغة اسم الفاعل الوصفي بـ **-ende** (أو -nde بعد العلة الطويلة مثل staande واقف، lopende جارٍ/حالي): ’n groeiende ekonomie (اقتصاد نامٍ)، dringende sake (أمور عاجلة)، bevredigende resultate (نتائج مُرضية).',
        'أما اسم المفعول الوصفي فيُظهر بقايا تصريفية هولندية مدهشة عند وقوفه *قبل الاسم*! لاحظ: الأفعال الضعيفة تأخذ **-te / -de** مع -e فتصبح **gebreekte** (مكسور)، **geslote** (مغلق)، **gekookte** (مطبوخ)، بينما الأفعال ذات المعنى المجازي تحفظ الجذر القوي الهولندي مثل **gebrokene** (قلب محطم: ’n gebroke hart!).',
        'قاعدة التمييز الأنيقة بين الحرفي والمجازي: **gebreekte** koppie (كوب مكسور مادياً) مقابل **gebroke** hart (قلب مكسور معنوياً/لغة مكسرة: gebroke Afrikaans)! و **geskrywe / geskrewe** (مكتوب: die geskrewe woord الكلمة المكتوبة).',
      ],
      examples: [
        { target: 'Die groeiende bevolking stel nuwe uitdagings.', ar: 'يفرض السكان المتزايدون تحديات جديدة.' },
        { target: 'Ons het gekookte groente en gebraaide vleis geëet.', ar: 'أكلنا خضاراً مطبوخة ولحماً مشوياً.' },
        { target: 'Hy praat net gebroke Afrikaans, maar ons verstaan hom.', ar: 'يتحدث أفريكانية مكسرة فقط، لكننا نفهمه (دلالة مجازية).' },
        { target: 'Die geslote deure dui aan dat die kantoor toe is.', ar: 'الأبواب المغلقة تدل على أن المكتب مقفل.' },
      ],
      mistakes: [
        {
          wrong: 'die gebreek koppie (ترك اسم المفعول بلا تصريف وصفي قبل الاسم).',
          right: 'die gebreekte koppie.',
          whyAr: 'عندما يقع اسم المفعول صفة قبل الاسم الموصوف، يجب تصريفه باللاحقة الوصفية (-te / -de / -e).',
        },
        {
          wrong: '’n gebreekte hart (في التعبير العاطفي).',
          right: '’n gebroke hart.',
          whyAr: 'للمعاني المجازية والشعورية تحتفظ الأفريكانية بالصيغة القوية (gebroke / verlore / bedorwe).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة لوصف "الرسالة المكتوبة بخط اليد" (handgeskrewe / geskryf)؟',
          options: [
            'die geskryf brief',
            'die geskrewe brief',
            'die skryfende brief',
            'die brief het geskryf',
          ],
          answerIndex: 1,
          explanationAr: 'اسم المفعول الوصفي قبل الاسم من skryf هو geskrewe (من الجذر القوي -skrewe).',
        },
        {
          promptAr: 'ما اسم الفاعل الوصفي المناسب لـ "الماء المغلي / الساخن الذي يغلي" (kook = يغلي)؟',
          options: ['gekookte water (مغلي وبرد مثلاً)', 'kokende water (يغلي الآن)', 'kook water', 'gekook water'],
          answerIndex: 1,
          explanationAr: 'المشاركة الفاعلة المستمرة ("الذي يغلي الآن") تستخدم اللاحقة -ende: kokende water.',
        },
      ],
    },
    {
      id: 'af-c1-5',
      level: 'C1',
      titleAr: 'التصريف الكلي للجمل المصغرة والموصولة غير المحددة (al, hoewel, mits, tensy)',
      titleTarget: 'Gevorderde Voegwoorde (Mits, Tensy, Al, Selfs al)',
      summaryAr:
        'توفر أدوات الربط المنطقية المتقدمة في الأفريكانية مثل **mits** ("بشرط أن")، **tensy** ("ما لم / إلا إذا")، و **al** ("حتى لو") اقتصاداً لغوياً عالياً، ولكل منها تأثيره الخاص على موضع الفعل!',
      formulas: [
        { labelAr: 'الشرط التقييدي', pattern: 'mits / tensy + فاعل + ... + الفعل المصرف في النهاية (SOV)' },
        { labelAr: 'التحدي مع al', pattern: 'al + الفعل المصرف + الفاعل + ... (قلب V1!) | أو selfs al + التبعية/القلب' },
      ],
      explanationAr: [
        'انتبه لحالة **al** الفريدة ("حتى لو / رغم أن"): عند مجيء al في أول الجملة، يتقدم الفعل المصرف *مباشرة* بعد al قبل الفاعل (أو يبقى V2? بل يسبق الفاعل تماماً!): **Al** **reën** dit vandag, gaan ons uit (حتى لو أمطرت اليوم، سنخرج!).',
        'الأداة **tensy** ("ما لم / إلا إذا") تحل محل as ... nie دون تكرار النفي: Ons gaan see toe, **tensy** dit reën (سنذهب للبحر ما لم تمطر — حذارِ من وضع nie بعد tensy فتتحول لنفي النفي!).',
        'الأداة **mits** ("شريطة أن") و **aangesien** و **sodat** ("بحيث أن") كلها تنتمي لمجموعة الروابط التابعة التي تطرد الفعل المصرف إلى آخر الجملة.',
      ],
      examples: [
        { target: 'Jy mag my boek leen, mits jy dit skoon terughou.', ar: 'يُسمح لك باستعارة كتابي شريطة أن تعيده نظيفاً.' },
        { target: 'Die wedstryd sal plaasvind, tensy dit hewig reën.', ar: 'ستُقام المباراة ما لم تهطل أمطار غزيرة.' },
        { target: 'Al is die pad lank en moeilik, sal ons aanhou loop.', ar: 'حتى لو كان الطريق طويلاً وصعباً، سنواصل السير.' },
        { target: 'Hy het hard gespaar sodat hy kon studeer.', ar: 'ادّخر بجد لكي يتمكن من الدراسة.' },
      ],
      mistakes: [
        {
          wrong: 'Tensy dit nie reën nie (نفي مزدوج خاطئ بعد tensy التي تتضمن النفي أصلاً).',
          right: 'Tensy dit reën.',
          whyAr: 'كلمة tensy تعني أصلاً "إذا لم" (unless)، فلا يُضاف إليها نفي nie إلا إذا كان المعنى "إلا إذا لم..."!',
        },
        {
          wrong: 'Al dit is moeilik, sal ek probeer.',
          right: 'Al is dit moeilik, sal ek probeer.',
          whyAr: 'الرابط الفصيح al بمعنى "حتى لو" يعكس الفعل المصرف فيلي al مباشرة قبل الفاعل.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة باستخدام الأداة tensy ("ما لم")؟',
          options: [
            'Ek bly hier, tensy jy my nie bel nie.',
            'Ek bly hier, tensy jy my bel.',
            'Ek bly hier, tensy bel jy my.',
            'Tensy ek bly hier, jy bel my.',
          ],
          answerIndex: 1,
          explanationAr: 'tensy تحمل معنى النفي (if not) وتطرد الفعل (bel) إلى نهاية الجملة الفرعية.',
        },
        {
          promptAr: 'أي ترتيب صحيح بعد أداة التحدي "al" ("حتى لو وصلتُ متأخراً")؟',
          options: ['Al ek kom laat', 'Al kom ek laat', 'Al laat kom ek', 'Al het ek laat'],
          answerIndex: 1,
          explanationAr: 'بعد al يتقدم الفعل المصرف مباشرة على الفاعل: Al kom ek laat.',
        },
      ],
    },

    // ======================== C2 ========================
    {
      id: 'af-c2-1',
      level: 'C2',
      titleAr: 'الجمل الفاعلية والتقديم التوكيدي (Dit is ... wat / Cleft Sentences & Topicalisation)',
      titleTarget: 'Beklemtoning en Kleft-konstruksies (Focus & Fronting)',
      summaryAr:
        'تستخدم الأفريكانية الأدبية والحوارية أسلوبين رفيعين لإبراز المعلومة المحورية: تقديم الكلمة في صدارة الجملة مع قلب V2، أو استخدام البنية الحصرية **Dit is ... wat** ("هذا تحديداً هو ما...") دون تغيير ضمير الموصول!',
      formulas: [
        { labelAr: 'التركيز الحصري', pattern: 'Dit is / was + العنصر المؤكد + wat + الجملة الموصولة (الفعل في النهاية)' },
        { labelAr: 'الموضوع المقدَّم (Topicalisation)', pattern: 'العنصر المقدَّم (مفعول/مصدر/ظرف) + الفعل المصرف + الفاعل + ...' },
      ],
      explanationAr: [
        'انتبه أنه في التركيب الحصري بـ **Dit is** يبقى الموصول **wat** نفسه مع البشر والأشياء: **Dit is** my pa **wat** gebel het (أبي تحديداً هو الذي اتصل)؛ **Dit was** nie sy skuld nie **wat** tot die verlies gelei het.',
        'عند تقديم المفعول به إلى بداية الجملة للتأكيد (Topicalisation)، تُحترم قاعدة V2 صارمة: **Hierdie boek** het ek al drie keer gelees (هذا الكتاب بالذات قرأتُه ثلاث مرات بالفعل).',
        'كما يمكن استخدام الكلمة التلخيصية **dít** أو **dit** لربط موضوع كامل متقدم: **Wat hy gesê het, dit** kan ek nie glo nie (ما قاله هو، ذلك لا أستطيع تصديقه!).',
      ],
      examples: [
        { target: 'Dit is juis haar deursettingsvermoë wat ons bewonder.', ar: 'إن مثابرتها تحديداً هي ما نعجب به.' },
        { target: 'Sulk soort foute moet ons ten alle koste vermy.', ar: 'مثل هذا النوع من الأخطاء يجب علينا تجنبه بأي ثمن (تقديم المفعول).' },
        { target: 'Wat ek eintlik bedoel, is dat ons meer tyd benodig.', ar: 'ما أعنيه في الحقيقة هو أننا نحتاج إلى مزيد من الوقت.' },
        { target: 'Dit was eers ná middernag dat die gaste vertrek het.', ar: 'لم يغادر الضيوف إلا بعد منتصف الليل تحديداً.' },
      ],
      mistakes: [
        {
          wrong: 'Dit is Jan wie dit gedoen het.',
          right: 'Dit is Jan wat dit gedoen het.',
          whyAr: 'حتى في التوكيد الحصري بـ Dit is، يبقى الضمير الموصول للعاقل هو **wat** لا wie.',
        },
        {
          wrong: 'Daardie liedjie ek sing dit graag.',
          right: 'Daardie liedjie sing ek graag.',
          whyAr: 'تقديم المفعول به لصدارة الجملة للتوكيد يحتم تطبيق قاعدة V2 وعكس موضع الفاعل بعد الفعل (sing ek).',
        },
      ],
      quiz: [
        {
          promptAr: 'ما التركيب الأفريكاني الفصيح لقول "أنتِ بالذات التي ساعدتِني"؟',
          options: [
            'Dit is jy wie my gehelp het.',
            'Dit is jy wat my gehelp het.',
            'Dit was jy wat het my gehelp.',
            'Jy dit is wat my gehelp.',
          ],
          answerIndex: 1,
          explanationAr: 'صيغة التوكيد الحصري تستخدم Dit is + الفاعل + الموصول العام wat + الجملة بترتيب SOV.',
        },
        {
          promptAr: 'أين يقع الفعل المصرف "het" عند تقديم المفعول "Daardie besluit" إلى أول الجملة؟',
          options: [
            'في المرتبة الثالثة بعد الفاعل',
            'في المرتبة الثانية مباشرة بعد Daardie besluit (قاعدة V2)',
            'في نهاية الجملة',
            'يُحذف تماماً',
          ],
          answerIndex: 1,
          explanationAr: 'كل تقديم لعنصر غير الفاعل إلى الصدر يُبقي الفعل المصرف في الخانة الثانية: Daardie besluit het ons almal geraak.',
        },
      ],
    },
    {
      id: 'af-c2-2',
      level: 'C2',
      titleAr: 'التصريفات البلاغية والأمثال الأفريكانية (Spreekwoorde & Idiome)',
      titleTarget: 'Spreekwoorde, Idiome en Klassieke Styl',
      summaryAr:
        'تحفظ الأمثال الأفريكانية (Spreekwoorde) والأسلوب الأدبي العالي بقايا تاريخية نادرة من الصرف الهولندي القديم، وأوزاناً شعرية موجزة مثل أداة الجر القديمة **te** والجمع المنسوب والحذف البلاغي.',
      formulas: [
        { labelAr: 'تركيبات أثرية حية في الفصحى', pattern: 'ter / ten + اسم قديم (مثل: ten spyte van رغم، ter wille van لأجل)' },
        { labelAr: 'تراكيب التوكيد القصوى', pattern: 'hoe ... hoe (كلما... كلما) | nóg ... nóg (لا... ولا)' },
      ],
      explanationAr: [
        'التراكيب بحروف الجر المركبة القديمة (**ter** من te + der، و **ten** من te + den) ثابتة في النثر القانوني والأدبي والصحافة: **ten minste** (على الأقل)، **ten volle** (بالكامل)، **ten spyte van** (على الرغم من)، **ter sake** (في صلب الموضوع)، **ter elfder ure** (في اللحظة الأخيرة — لاحظ بقاء حالة الجر القديمة!).',
        'صيغة التناسب الطردي الرفيعة "كلما... كلما": **Hoe** meer jy oefen, **hoe** (أو **des te**) beter word jy (كلما تمرنتَ أكثر، أصبحتَ أفضل).',
        'أمثال حية ذات إيجاز بليغ: Aanhouer wen (المثابر يفوز)، Al dra ’n aap ’n goue ring, bly hy nog ’n lelike ding (حتى لو لبس القرد خاتماً ذهبياً يظل قبيحاً — المظاهر لا تغير الجوهر)، Eendrag maak mag (في الاتحاد قوة).',
      ],
      examples: [
        { target: 'Ten spyte van die terugslae het sy moed gehou.', ar: 'على الرغم من النكسات، حافظتْ على شجاعتها.' },
        { target: 'Hoe meer haas, hoe minder spoed.', ar: 'كلما زادت العجلة، قلّ الإنجاز (مثل أفريكاني شهير).' },
        { target: 'Ons moet die saak ten gronde ondersoek.', ar: 'يجب أن نحقق في القضية من جذورها (ten gronde).' },
        { target: 'Nóg die direkteur nóg sy assistent was bewus van die fout.', ar: 'لم يكن لا المدير ولا مساعده على علم بالخطأ.' },
      ],
      mistakes: [
        {
          wrong: 'Ten spyte die probleme.',
          right: 'Ten spyte van die probleme.',
          whyAr: 'التركيب الاصطلاحي ten spyte يتطلب دائماً حرف الجر van قبل الاسم.',
        },
        {
          wrong: 'Meer jy werk, meer jy verdien.',
          right: 'Hoe meer jy werk, hoe meer verdien jy.',
          whyAr: 'في صيغة "كلما... كلما" يُستعمل الزوج hoe ... hoe، مع قلب الفعل قبل الفاعل في الجواب الثاني (V2)!',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الترتيب الصحيح لجملة التناسب: "كلما قرأتَ أكثر، فهمتَ أكثر"؟',
          options: [
            'Hoe meer jy lees, hoe meer jy verstaan.',
            'Hoe meer jy lees, hoe meer verstaan jy.',
            'As meer jy lees, so meer verstaan jy.',
            'Hoe lees jy meer, hoe verstaan jy meer.',
          ],
          answerIndex: 1,
          explanationAr: 'الجزء الأول تبعية (jy lees في النهاية)، بينما الجزء الثاني جملة رئيسية تبدأ بالعبارة الظرفية (Hoe meer) فتأخذ الفعل ثانياً (verstaan jy)!',
        },
        {
          promptAr: 'ماذا يعني الاصطلاح الفصيح "ten volle"?',
          options: ['على الأقل', 'بالكامل / تماماً', 'في اللحظة الأخيرة', 'على نحو جزئي'],
          answerIndex: 1,
          explanationAr: 'ten volle تعني "تماماً / على نحو كامل" وهي صيغة باقية من حالة الإعراب القديمة.',
        },
      ],
    },
    {
      id: 'af-c2-3',
      level: 'C2',
      titleAr: 'الدلالات الدقيقة للجسيمات الخطابية (mos, darem, tog, maar, sommer)',
      titleTarget: 'Modale Partikels (mos, darem, tog, sommer, maar)',
      summaryAr:
        'تحمل الجسيمات الخطابية (Modal Particles) في الأفريكانية نبرة المشاعر والنوايا الخفية التي لا تُترجم بكلمة واحدة في القواميس: **mos** ("كما تعلمون")، **sommer** ("هكذا بلا سبب/فقط")، **darem** ("لحسن الحظ / على الأقل")، **tog** ("بالله عليك / رغم ذلك").',
      formulas: [
        { labelAr: 'الموضع النحوي', pattern: 'الفاعل + الفعل المصرف + [الضمير] + الجسيم الخطابي (mos/darem/tog/sommer) + التتمة' },
      ],
      explanationAr: [
        '**mos** تفيد الحقيقة المشتركة المعروفة للطرفين ("بطبيعة الحال / كما تعلم"): Jy weet **mos** ek hou nie van koffie nie (أنت تعلم طبعاً أنني لا أحب القهوة).',
        '**sommer** كلمة أفريكانية عريقة لا مثيل لها بترجمة حرفية دقيقة: تعني "تلقائياً / ببساطة / بلا هدف رسمي / فوراً": Ek kuier **sommer** net (أنا أزوركم هكذا فقط للدردشة)، Hy het **sommer** weggeloop (لقد مشى هكذا فجأة بدون سبب واضح!).',
        '**tog** تلين الأمر ليصبح رجاءً حاراً ("أرجوك بحق") أو تعزز الاستنكار/الأمل؛ و **darem** تفيد الإحساس بالراحة أو التحفظ الإيجابي ("لا بأس، على الأقل...").',
      ],
      examples: [
        { target: 'Ek het maar sommer gou ingeloer om hallo te sê.', ar: 'لقد مررتُ سريعاً هكذا فقط لإلقاء التحية.' },
        { target: 'Dit is mos jou eie besluit, nie myne nie.', ar: 'هذا كما تعلم قرارك الخاص، وليس قراري.' },
        { target: 'Kom tog asseblief gou, ons wag vir jou!', ar: 'أرجوك تعال بسرعة، نحن بانتظارك!' },
        { target: 'Die kos was darem baie lekker gewees!', ar: 'لحسن الحظ / بصراحة كان الطعام لذيذاً جداً!' },
      ],
      mistakes: [
        {
          wrong: 'Mos jy weet ek is siek (وضع mos في أول الجملة).',
          right: 'Jy weet mos ek is siek.',
          whyAr: 'لا تقع mos أبداً في أول الجملة في الأفريكانية الفصحى؛ موقعها في وسط الجملة بعد الفعل المصرف.',
        },
        {
          wrong: 'Ek is mos moeg (للتعبير عن "أنا متعب قليلاً فقط").',
          right: 'Ek is maar net ’n bietjie moeg.',
          whyAr: 'mos تفيد التذكير بأمر معروف للسامع ("أنت تعرف أنني...")، أما التقليل والتلطف فيستخدمان maar net.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الدلالة الدقيقة لكلمة "mos" في حوار "Jy het mos gesê jy kom saam!"؟',
          options: [
            'تعبير عن الشك في المستقبل',
            'تذكير السامع بحقيقة قديمة اتُّفق عليها ("لقد قلتَ كما تذكر/طبعاً...")',
            'تخفيف صيغة الأمر',
            'إشارة إلى عدم الرغبة',
          ],
          answerIndex: 1,
          explanationAr: 'mos تشير إلى معلومة مشتركة يفترض المتكلم أن السامع يدركها جيداً.',
        },
        {
          promptAr: 'أي جسيم أفريكاني يعني "هكذا ببساطة / على السجية / دون سبب متكلف"؟',
          options: ['mos', 'darem', 'sommer', 'nogtans'],
          answerIndex: 2,
          explanationAr: 'sommer من أبرز الجسيمات الأفريكانية الأصيلة الدالة على العفوية والبساطة.',
        },
      ],
    },
    {
      id: 'af-c2-4',
      level: 'C2',
      titleAr: 'التوكيد المزدوج للضمائر والملكية المستقلة (s’n و -ne)',
      titleTarget: 'Selfstandige Besitlike Voornaamwoorde (myne, joune, syne, Jan s’n)',
      summaryAr:
        'عندما يقف ضمير الملكية مستقلاً بدون الاسم المملوك بعده ("هذا الكتاب *لي*" / "*خاصتي*"), يتحول في الأفريكانية بإضافة **-ne** (أو -e)، أما مع الأسماء فتنقلب الأداة se إلى **s’n** ("خاص فلان")!',
      formulas: [
        { labelAr: 'الضمائر المستقلة', pattern: 'myne (لي) | joune (لك) | syne (له) | hare (لها) | ons s’n (لنا) | julle s’n (لكم) | hulle s’n (لهم)' },
        { labelAr: 'الأسماء المستقلة', pattern: 'الاسم + s’n (مثال: die kind s’n خاص الطفل)' },
      ],
      explanationAr: [
        'تأمل التحول الدقيق بين الملكية المتصلة والمستقلة: **my** boek ← Die boek is **myne**؛ **jou** fiets ← Hierdie fiets is **joune**؛ **sy** jas ← Die jas is **syne**؛ **haar** tas ← Die tas is **hare**.',
        'أما ضمائر الجمع (ons, julle, hulle) وصيغة الاحترام (u) فتستخدم التركيب **s’n** بدلاً من إضافة -ne: **ons s’n** (لنا)، **hulle s’n** (لهم)، **u s’n** (لحضرتكم).',
        'كذلك مع كل الأسماء الصريحة عند حذف المملوك: Wié se motor is dit? — Dis **Pieter s’n** (سيارة مَن هذه؟ — إنها خاصة بيتر / لبيتر).',
      ],
      examples: [
        { target: 'Myne is nuut, maar joune lyk baie betroubaar.', ar: 'خاصتي جديدة، لكن خاصتك تبدو موثوقة جداً.' },
        { target: 'Ek het my sambreel vergeet; mag ek hare gebruik?', ar: 'نسيتُ مظلتي؛ هل لي أن أستخدم خاصتها؟' },
        { target: 'Hierdie kantoor is ons s’n, en daardie een is hulle s’n.', ar: 'هذا المكتب لنا، وذاك لهم.' },
        { target: 'Die groen skoene is die direkteur s’n.', ar: 'الأحذية الخضراء تخص المدير (خاصة المدير).' },
      ],
      mistakes: [
        {
          wrong: 'Die boek is my (أو Die boek is jou).',
          right: 'Die boek is myne (أو joune).',
          whyAr: 'ضمائر الملكية المجردة (my, jou) لا تقف وحدها خبراً؛ يجب استخدام الصيغة المستقلة myne / joune.',
        },
        {
          wrong: 'Die fiets is Pieter se.',
          right: 'Die fiets is Pieter s’n.',
          whyAr: 'عند غياب الاسم المملوك بعد أداة الملكية se يجب إغلاقها بصيغة s’n المستقلة.',
        },
      ],
      quiz: [
        {
          promptAr: 'ما الجملة الصحيحة للإجابة عن "لمن هذه الحقيبة؟" بقول "إنها لها"؟',
          options: ['Dit is haar.', 'Dit is hare.', 'Dit is syne.', 'Dit is haar s’n.'],
          answerIndex: 1,
          explanationAr: 'ضمير الملكية المستقل للمؤنث الغائبة (هي) هو hare (بينما للجمع hulle s’n).',
        },
        {
          promptAr: 'كيف تقول "إنها لوالدتي" دون تكرار كلمة السيارة؟',
          options: ['Dit is my ma se.', 'Dit is my ma s’n.', 'Dit is my mane.', 'Dit is s’n my ma.'],
          answerIndex: 1,
          explanationAr: 'تتحول se عند حذف المملوك بعدها إلى s’n.',
        },
      ],
    },
    {
      id: 'af-c2-5',
      level: 'C2',
      titleAr: 'التصريف الصحفي والأكاديمي: تراكيب التقييد والحصر (ten opsigte van, wat ... betref)',
      titleTarget: 'Akademiese en Amptelike Afrikaans (Formal Discourse Markers)',
      summaryAr:
        'يُتقن المتحدث بمستوى C2 تحرير المقالات والتقارير القانونية في الأفريكانية عبر توظيف الأطر التقديمية غير الشخصية مثل **wat ... betref** ("فيما يتعلق بـ")، و **in dié verband**، والروابط المركبة الدقيقة.',
      formulas: [
        { labelAr: 'إطار الموضوع (فيما يخص)', pattern: 'Wat + الاسم/الموضوع + betref, + الفعل المصرف + الفاعل + ...' },
        { labelAr: 'روابط أكاديمية', pattern: 'desnieteenstaande (رغم ذلك) | gevolglik (وبالتالي) | ten opsigte van (بشأن) | ingevolge (بموجب)' },
      ],
      explanationAr: [
        'انتبه لقانون V2 الصارم مع إطار **Wat ... betref** ("فيما يخص..."): تحتل العبارة التمهيدية كلها الخانة الأولى في الجملة، لذا لا بد أن يلي الفاصلة **الفعل المصرف** مباشرة! مثال: Wat die begroting betref, **het** ons nog vrae (فيما يتعلق بالميزانية، لا تزال لدينا أسئلة).',
        'حروف الجر القانونية والإدارية المشتقة: **ingevolge** (بمقتضى/بموجب المادة الفلانية)، **kragtens** (بموجب/بقوة القانون)، **ten opsigte van** (فيما يخص/بالنسبة لـ)، **na aanleiding van** (بناءً على/عقب).',
        'لاحظ استعمال الهمزة/الشرطة والنبرات التوكيدية مثل **dié** (هذا تحديداً — لنفس الكلمة die لكن بنبرة دلالية إشارية قوية) و **só** (هكذا تحديداً).',
      ],
      examples: [
        { target: 'Wat die nuwe beleid betref, bestaan daar uiteenlopende menings.', ar: 'فيما يتعلق بالسياسة الجديدة، توجد آراء متباينة.' },
        { target: 'Ingevolge die grondwet het elke burger gelyke regte.', ar: 'بموجب الدستور، يتمتع كل مواطن بحقوق متساوية.' },
        { target: 'Na aanleiding van ons gesprek stuur ek die verslag.', ar: 'بناءً على محادثتنا، أُرسل إليك التقرير.' },
        { target: 'Dié probleem moet onverwyld opgelos word; gevolglik vergader die raad.', ar: 'يجب حل هذه المشكلة دون تأخير؛ وبناءً عليه يجتمع المجلس.' },
      ],
      mistakes: [
        {
          wrong: 'Wat die saak betref, ons moet wag.',
          right: 'Wat die saak betref, moet ons wag.',
          whyAr: 'العبارة Wat die saak betref تحتل المرتبة الأولى من الجملة، مما يفرض وقوع الفعل المصرف (moet) بعدها مباشرة.',
        },
        {
          wrong: 'Kragtens van die wet.',
          right: 'Kragtens die wet.',
          whyAr: 'الأداة الرسمية kragtens (وكذلك ingevolge) تأخذ الاسم المجرور مباشرة دون حرف الجر van.',
        },
      ],
      quiz: [
        {
          promptAr: 'أكمل العبارة الرسمية مع احترام قاعدة V2: "Wat die ekonomie betref, ____."',
          options: [
            'die vooruitsigte is onseker',
            'is die vooruitsigte onseker',
            'daar die vooruitsigte is onseker',
            'onseker die vooruitsigte is',
          ],
          answerIndex: 1,
          explanationAr: 'لأن العبارة الافتتاحية تشغل الموضع الأول، لا بد أن يأتي الفعل المصرف (is) مباشرة بعد الفاصلة.',
        },
        {
          promptAr: 'ما معنى الفرق بين "die boek" و "dié boek" في النثر الأفريكاني؟',
          options: [
            'الأولى جمع والثانية مفرد',
            'إضافة النبرة على dié تحولها من أداة تعريف عادية إلى اسم إشارة مؤكد ("هذا الكتاب تحديداً")',
            'dié تخص المؤنث فقط',
            'dié أداة نفي',
          ],
          answerIndex: 1,
          explanationAr: 'النبرة الحادة في dié تبرز وظيفة الإشارة والتعيين الدقيق للتمييز عن أداة التعريف المحايدة die.',
        },
      ],
    },
  ],
};
