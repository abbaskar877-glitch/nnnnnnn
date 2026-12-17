import type { LanguagePronunciationCurriculum } from "./types";

export const ZH_PRONUNCIATION: LanguagePronunciationCurriculum = {
  lang: "zh",
  nameAr: "الصينية",
  nativeName: "中文 (Mandarin)",
  flag: "🇨🇳",
  dir: "ltr",
  overviewAr:
    "منهج النطق الصيني الماندرين (A1–C2): النغمات الأربع والنغمة المحايدة، فك شفرة البينيين (zh/ch/sh/r vs j/q/x vs z/c/s)، الصائت ü بعد j/q/x، تغيّر النغمات (Sandhi لـ 3 و 一 و 不)، واللاحقة (儿 Erhua).",
  rules: [
    {
      id: "zh-pron-a1-four-tones",
      level: "A1",
      categoryTagAr: "النغمات الأربع",
      titleAr: "النغمات الأربع الأساسية والنغمة الخفيفة المحايدة (声调)",
      titleTarget: "The Four Mandarin Tones & Neutral Tone",
      summaryAr: "تغيّر لحن الصوت على المقطع الواحد يغيّر الكلمة كلياً في الصينية.",
      formulas: [
        { labelAr: "النغمات", pattern: "1ˉ (عالٍ مستوٍ) | 2ˊ (صاعد سريع) | 3ˇ (منخفض غائر) | 4ˋ (هابط حاد) | خفيفة (قصيرة)" },
        { labelAr: "أشهر مثال", pattern: "mā (أم) · má (قنب) · mǎ (حصان) · mà (يوبخ) · ma (هل)" },
      ],
      explanationAr: [
        "النغمة الأولى (ˉ) عالية ومستوية بثبات (55) كصوت نغمة ثابتة؛ والثانية (ˊ) تصعد كأنك تقول مستغرباً 'هاه؟' (35).",
        "السر العملي في النغمة الثالثة (ˇ): في الحديث المتصل هي نغمة منخفضة عميقة في قاع الحلق (21) ولا ترتفع للأعلى إلا في آخر الجملة أو عند نطق الكلمة منفردة!",
        "النغمة الرابعة (ˋ) سريعة وحاسمة تهبط من الأعلى للقاع كأمرٍ حازم.",
      ],
      soundCards: [
        { grapheme: "1ˉ / 2ˊ", ipa: "55 / 35", arabicApprox: "عالٍ مستوٍ / صاعد حاد", sampleWord: "妈 / 麻", sampleMeaningAr: "mā (أم) / má (قنّب)" },
        { grapheme: "3ˇ / 4ˋ", ipa: "21(4) / 51", arabicApprox: "غائر منخفض / هابط حاسم", sampleWord: "马 / 骂", sampleMeaningAr: "mǎ (حصان) / mà (يوبخ)" },
      ],
      examples: [
        { target: "妈妈骂马吗？ (Māma mà mǎ ma?)", phonetic: "mā (1) ma (0) mà (4) mǎ (3) ma (0)", ar: "هل توبّخ الأم الحصان؟ (استعراض حي للنغمات)." },
      ],
      mistakes: [
        { wrong: "رفع النغمة الثالثة للأعلى دائماً وسط الكلام السريع", right: "إبقاء النغمة الثالثة منخفضة (نصف ثالثة 21) قبل غيرها", whyAr: "ثبات نصف الثالثة يضبط سرعة وانسيابية النطق الطبيعي." },
      ],
      quiz: [
        { promptAr: "أي نغمة تُلفظ عالية ومستوية تماماً دون هبوط أو صعود؟", options: ["الأولى ˉ", "الثانية ˊ", "الثالثة ˇ", "الرابعة ˋ"], answerIndex: 0, explanationAr: "النغمة الأولى مستوية على أعلى درجة (55)." },
      ],
    },
    {
      id: "zh-pron-a1-pinyin-initials-1",
      level: "A1",
      categoryTagAr: "حروف البينيين",
      titleAr: "أزواج النفخ وعدم النفخ في البينيين (b/p, d/t, g/k)",
      titleTarget: "Aspiration Pairs in Pinyin (b/p, d/t, g/k)",
      summaryAr: "في البينيين، حرفا b/d/g ليست مجهورة كالعربية تماماً، بل غير منفوخة بهواء، بينما p/t/k تنفجر بهواء قوي!",
      formulas: [
        { labelAr: "بلا هواء", pattern: "b [p] · d [t] · g [k] (لا تخرج ورقة أمام الفم!)" },
        { labelAr: "بهواء قوي", pattern: "p [pʰ] · t [tʰ] · k [kʰ] (دفعة هواء قوية جداً)" },
      ],
      explanationAr: [
        "إذا نطقت (bàba أب) بباء عربية قوية الاهتزاز فلا بأس مبدئياً، لكن الأصح أن تكون لطيفة وبلا هواء، بينما (pà يخاف) يجب أن تخرج معها نفخة هواء واضحة!",
        "كذلك (tā هو) و(kāi يفتح) و(piào تذكرة) تحتاج هواءً حاسماً لئلا تختلط بـ (dā, gāi, biào).",
      ],
      soundCards: [
        { grapheme: "b vs p", ipa: "[p] vs [pʰ]", arabicApprox: "ب هادئة vs ب منفوخة بهواء", sampleWord: "八 bā", sampleMeaningAr: "ثمانية", contrastWord: "怕 pà", contrastMeaningAr: "يخاف" },
        { grapheme: "d vs t", ipa: "[t] vs [tʰ]", arabicApprox: "د هادئة vs ت بهواء", sampleWord: "大 dà", sampleMeaningAr: "كبير", contrastWord: "他 tā", contrastMeaningAr: "هو" },
      ],
      examples: [
        { target: "爸爸怕大哥哥开快车。", phonetic: "bàba pà dà gēge kāi kuàichē", ar: "الأب يخشى أن يقود الأخ الكبير بسرعة." },
      ],
      mistakes: [
        { wrong: "نطق p, t, k في البينيين بدون نفخة هواء قوية", right: "إبراز الهمس الهوائي في p/t/k", whyAr: "قوة الهواء هي الفارق الفونيمي الوحيد في الصينية بين هذه الأزواج." },
      ],
      quiz: [
        { promptAr: "ما الفارق الأساسي بين d و t في البينيين؟", options: ["مكان اللسان", "t تخرج بنفخة هواء قوية و d بدون هواء", "طول المقطع", "النغمة"], answerIndex: 1, explanationAr: "كلاهما مهموس، ويميزهما وجود الهواء (Aspiration)." },
      ],
    },
    {
      id: "zh-pron-a2-j-q-x-vs-zh-ch-sh",
      level: "A2",
      categoryTagAr: "أصعب السواكن",
      titleAr: "التمييز الذهبي بين المجموعات الثلاث (j/q/x) و(zh/ch/sh/r) و(z/c/s)",
      titleTarget: "Alveolo-palatal (j/q/x) vs Retroflex (zh/ch/sh/r) vs Dental (z/c/s)",
      summaryAr: "إتقان وضع اللسان بين الابتسامة المسطحة في (j/q/x) وتقوّس طرف اللسان للخلف في (zh/ch/sh/r).",
      formulas: [
        { labelAr: "حافة أسنان (منبسط)", pattern: "z [ts] · c [tsʰ] · s [s] (زود/تس/س)" },
        { labelAr: "ابتسامي مسطح (نحوي)", pattern: "j [tɕ] · q [tɕʰ] · x [ɕ] (يلتصق فقط بـ i أو ü!)" },
        { labelAr: "مقوس للخلف (Retroflex)", pattern: "zh [ʈʂ] · ch [ʈʂʰ] · sh [ʂ] · r [ʐ]" },
      ],
      explanationAr: [
        "حروف (j, q, x) تُنطق مع تسطيح اللسان للأمام والابتسام قليلاً: جرب نطق (x = شيء ناعمة)، (q = تشي ناعمة بهواء)، (j = دجي ناعمة بلا هواء).",
        "أما (zh, ch, sh, r) فترفع طرف اللسان مقوّساً للخلف نحو سقف الحلق: فـ (sh) أثخن من العربية و(r) تشبه جيم/راء احتكاكية مقوّسة في (rén إنسان).",
      ],
      soundCards: [
        { grapheme: "j / q / x", ipa: "/tɕ / tɕʰ / ɕ/", arabicApprox: "مسطحة ناعمة مع i/ü", sampleWord: "谢谢 xièxie", sampleMeaningAr: "شكراً" },
        { grapheme: "zh / ch / sh", ipa: "/ʈʂ / ʈʂʰ / ʂ/", arabicApprox: "مقوّسة للخلف فخمة", sampleWord: "中国 Zhōngguó", sampleMeaningAr: "الصين" },
        { grapheme: "z / c / s", ipa: "/ts / tsʰ / s/", arabicApprox: "تس / تس بهواء / س", sampleWord: "再见 zàijiàn", sampleMeaningAr: "وداعاً" },
      ],
      examples: [
        { target: "老师请大家吃中国菜。", phonetic: "lǎoshī qǐng dàjiā chī Zhōngguó cài", ar: "المعلم يدعو الجميع لتناول الطعام الصيني." },
      ],
      mistakes: [
        { wrong: "نطق c في cài كـ k أو s", right: "cài /tsʰaɪ/ (تسـآي بهواء)", whyAr: "الـ c في البينيين دائماً /tsʰ/ أبداً ليست /k/." },
      ],
      quiz: [
        { promptAr: "كيف يُنطق حرف q في كلمة 七 (qī = سبعة)؟", options: ["/k/", "/tɕʰi/ (تش ناعمة بابتسامة وهواء)", "/kw/", "/θ/"], answerIndex: 1, explanationAr: "q صوت أمامي حنكي منفوخ بالهواء." },
      ],
    },
    {
      id: "zh-pron-a2-hidden-u-umlaut",
      level: "A2",
      categoryTagAr: "خدع البينيين",
      titleAr: "خدعة البينيين الشهيرة: النقطتان المخفيتان في (ju, qu, xu, yu) وحرف i الصامتة",
      titleTarget: "Hidden /y/ after j/q/x/y & Empty 'i' in zhi/chi/shi/zi/ci/si",
      summaryAr: "الـ u بعد (j, q, x, y) هي دائماً ü (/y/)، وحرف (i) بعد (zh, ch, sh, r, z, c, s) ليس كسرة!",
      formulas: [
        { labelAr: "حذف النقطتين إملائياً", pattern: "ju, qu, xu, yu → تنطق كلها بضم الشفتين على ü /y/ (去 qù ≠ ku)" },
        { labelAr: "الكسر الوهمي -i", pattern: "zhi/chi/shi/ri → صائت خلفي مستمر | zi/ci/si → صائت أسناني (ليست إي!)" },
      ],
      explanationAr: [
        "لأن (j, q, x) لا تجتمع أبداً مع /u/ العادية، سُمح إملائياً بإسقاط النقطتين في (去 qù يذهب، 鱼 yú سمكة، 学 xué يدرس) لكنها تظل تُنطق /y/ كالـ ü!",
        "وأهم فخ في البينيين: كلمات مثل (吃 chī يأكل، 是 shì يكون، 四 sì أربعة، 字 zì حرف) لا تُنطق (شيي، سيي)؛ بل تستمر في نفس وضع اللسان للساكن مع فتح الحنجرة قليلاً!",
      ],
      soundCards: [
        { grapheme: "ju / qu / xu", ipa: "/tɕy / tɕʰy / ɕy/", arabicApprox: "تُلفظ كـ ü بالرغم من سقوط النقطتين", sampleWord: "去 qù", sampleMeaningAr: "يذهب" },
        { grapheme: "shi / chi / si", ipa: "/ʂɻ̩ / ʈʂʰɻ̩ / sz̩/", arabicApprox: "استمرار الساكن لا كسرة!", sampleWord: "四 sì", sampleMeaningAr: "أربعة" },
      ],
      examples: [
        { target: "我去学习四十四只狮子。", phonetic: "wǒ qù xuéxí sìshísì zhī shīzi", ar: "أنا ذاهب لأدرس 44 أسداً." },
      ],
      mistakes: [
        { wrong: "نطق 是 shì كـ شيي أو 去 qù كـ تشو عادية", right: "shì [ʂɻ̩˥˩], qù [tɕʰy˥˩]", whyAr: "إدخال /i/ حادة يغير صوت الماندرين الفصيح تماماً." },
      ],
      quiz: [
        { promptAr: "ما الصائت الحقيقي المكتوب كـ u في كلمة 去 (qù)؟", options: ["/u/ عادية", "/y/ (ü بتدوير الشفتين ومحاولة قول ي)", "/o/", "/a/"], answerIndex: 1, explanationAr: "بعد j/q/x/y كل u تُمثل الصوت /y/." },
      ],
    },
    {
      id: "zh-pron-b1-third-tone-sandhi",
      level: "B1",
      categoryTagAr: "تغير النغمة",
      titleAr: "تغيّر النغمة الثالثة (三声变调 — 你好 → níhǎo)",
      titleTarget: "Third-Tone Sandhi Rules (3+3 → 2+3)",
      summaryAr: "عند تتابع نغمتين ثالثتين (3+3) تنقلب الأولى نطقاً إلى نغمة ثانية صاعدة (2+3)!",
      formulas: [
        { labelAr: "القاعدة الأشهر", pattern: "ˇ + ˇ → ˊ + ˇ (nǐ hǎo → ní hǎo | hěn hǎo → hén hǎo)" },
        { labelAr: "ثلاث كلمات 3+3+3", pattern: "wǒ hěn hǎo → wó hén hǎo (حسب تجميع المعنى)" },
      ],
      explanationAr: [
        "رغم أن المعجم يكتب (你好 nǐ hǎo) بنغمتين ثالثتين، يكره اللسان الصيني هبوطين متتاليين، لذا يرفع الأولى تلقائياً لنغمة ثانية: (ní hǎo).",
        "وفي جمل مثل (我也很好 wǒ yě hěn hǎo) أربع نغمات ثالثة تتحول تلقائياً لـ (wó yě hén hǎo) أو (wǒ yé hén hǎo).",
      ],
      soundCards: [
        { grapheme: "3ˇ + 3ˇ", ipa: "2ˊ + 3ˇ", arabicApprox: "صعود الأولى وهبوط الثانية", sampleWord: "你好", sampleMeaningAr: "ní hǎo (مرحباً)" },
      ],
      examples: [
        { target: "你好，我很好，你呢？", phonetic: "Ní hǎo, wó hén hǎo, nǐ ne?", ar: "مرحباً، أنا بخير جداً، وأنت؟" },
      ],
      mistakes: [
        { wrong: "نطق nǐ و hǎo كلتيهما منخفضة ثقيلة", right: "ní (2) hǎo (3)", whyAr: "القاعدة الصوتية لإبدال النغمة الثالثة لا تقبل التراخي." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق عبارة 很想 (hěn + xiǎng، كلتاهما نغمة 3)؟", options: ["3 + 3", "2 + 3 (hén xiǎng)", "1 + 3", "4 + 3"], answerIndex: 1, explanationAr: "تتبدل النغمة الثالثة الأولى لنغمة ثانية." },
      ],
    },
    {
      id: "zh-pron-b1-yi-bu-sandhi",
      level: "B1",
      categoryTagAr: "تغير يي و بو",
      titleAr: "تغيّر نغمة (一 yī = واحد) و(不 bù = لا) حسب الحرف التالي",
      titleTarget: "Tone Sandhi of 一 (yī) and 不 (bù)",
      summaryAr: "الـ 不 تصبح bú قبل النغمة الرابعة؛ والـ 一 تصبح yí قبل الرابعة و yì قبل الباقيات!",
      formulas: [
        { labelAr: "أداة النفي 不", pattern: "بمفردها/قبل 1,2,3 → bù (4) | قبل 4 → bú (2) (不要 búyào، 不是 búshì)" },
        { labelAr: "الرقم 一", pattern: "وحدها/ترتيب → yī (1) | قبل 4 → yí (2) | قبل 1,2,3 → yì (4) (一起 yìqǐ)" },
      ],
      explanationAr: [
        "لأن (是 shì) و(对 duì) و(要 yào) و(错 cuò) نغمتها الرابعة هابطة، تتغير (不) قبلها إلى نغمة ثانية صاعدة: (búshì، búduì، búyào، búcuò).",
        "وكذلك (一) في العدد (एक/一 yī)، لكنها قبل الألفاظ المعدودة أو النغمات تنقلب: (一个 yígè ← ثانية؛ 一起 yìqǐ ← رابعة؛ 一般 yìbān ← رابعة).",
      ],
      soundCards: [
        { grapheme: "不 + 4ˋ", ipa: "bú (2)", arabicApprox: "صاعدة قبل الهابطة", sampleWord: "不是", sampleMeaningAr: "bú shì (ليس)" },
        { grapheme: "一 + 1/2/3 vs 4", ipa: "yì (4) vs yí (2)", arabicApprox: "رابعة أو ثانية", sampleWord: "一个 / 一起", sampleMeaningAr: "yígè / yìqǐ" },
      ],
      examples: [
        { target: "不好意思，我不要买这一个，我要一起看。", phonetic: "Bù hǎoyìsi, wǒ búyào mǎi zhè yígè, wǒ yào yìqǐ kàn", ar: "عذراً، لا أريد شراء هذا الواحد، أريد أن ننظر معاً." },
      ],
      mistakes: [
        { wrong: "نطق 不 في 不是 بنغمة رابعة (bùshì)", right: "bú shì (2 + 4)", whyAr: "النغمتان المتتاليتان الهابطتان في 不 تتجنبهما الصينية بتحويلها لصاعدة." },
      ],
      quiz: [
        { promptAr: "ما النغمة الصحيحة لحرف 一 في كلمة 一起 (yìqǐ = معاً)؟", options: ["الأولى yī", "الثانية yí", "الثالثة yǐ", "الرابعة yì"], answerIndex: 3, explanationAr: "لأن qǐ نغمتها ثالثة فتتحول 一 للرابعة." },
      ],
    },
    {
      id: "zh-pron-b2-vowel-reduction-ui-un-iu",
      level: "B2",
      categoryTagAr: "اختزال البينيين",
      titleAr: "الاختزال الإملائي الخفي في (iu = iou, ui = uei, un = uen)",
      titleTarget: "Hidden Middle Vowels in Pinyin: -iu, -ui, -un",
      summaryAr: "إملاء البينيين يحذف الصائت الأوسط في (-iu, -ui, -un) لكنه يظل يُنطق في الكلام الواضح!",
      formulas: [
        { labelAr: "ما يُسمع فعلياً", pattern: "iu → i+ou (六 liù ≈ lyou) | ui → u+ei (对 duì ≈ dwei) | un → u+en (春 chūn ≈ chwen)" },
      ],
      explanationAr: [
        "إذا نطقت (对 duì صحيح) بـ 'دوي' متجاهلاً الـ e، يبدو النطق مبتوراً؛ الأصل الصوتي هو (duei) مع بروز النغمة فوق i.",
        "وبالمثل كلمة (牛 niú بقرة) فيها أو مضمرة (niou)، و(轮 lún عجلة) فيها (luen).",
      ],
      soundCards: [
        { grapheme: "-ui (-uei)", ipa: "/uei/", arabicApprox: "وَي خفيفة الوسط", sampleWord: "水 shuǐ", sampleMeaningAr: "ماء [ʂwei]" },
        { grapheme: "-iu (-iou)", ipa: "/iou/", arabicApprox: "يوو خفيفة", sampleWord: "六 liù", sampleMeaningAr: "ستة [ljou]" },
      ],
      examples: [
        { target: "对，六点喝水。", phonetic: "Duei, lyou dian he shwei", ar: "صحيح، شرب الماء في السادسة." },
      ],
      mistakes: [
        { wrong: "قراءة duì مثل دواي أو ديوي مكسورة", right: "duei (4)", whyAr: "حفظ وجود الحرف الوسطي المحذوف يضبط النغمة والشكل الصوتي." },
      ],
      quiz: [
        { promptAr: "ما الصوت الحقيقي الكامن خلف كتابة البينيين dui (对)؟", options: ["dwi", "duei", "doi", "dai"], answerIndex: 1, explanationAr: "تُحذف e من uei إملائياً عند وجود ساكن قبلها." },
      ],
    },
    {
      id: "zh-pron-b2-retroflex-erhua",
      level: "B2",
      categoryTagAr: "الراء الشمالية",
      titleAr: "اللاحقة الصوتية (儿化 Erhua): دمج الراء في المقطع الأخير",
      titleTarget: "Erhua (儿化): R-Coloring in Mandarin",
      summaryAr: "إضافة 儿 لا تضيف مقطعاً مستقلاً (er) بل تقوّس اللسان على الصائت نفسه في بكين والشمال!",
      formulas: [
        { labelAr: "اندماج لا إضافة", pattern: "哪儿 nǎr (لا تُقرأ nǎ-ér بل نغمة واحدة مقوّسة!) | 一点儿 yìdiǎnr | 玩儿 wánr" },
      ],
      explanationAr: [
        "في بكين والامتحانات المعيارية (HSK)، عندما يتصل الرمز (儿) بمقطع لا يُنطق وحده، بل يندمج في الصائت: وإذا انتهى الجذر بـ (-n / -i) سقطا وأخذ مكانهما تقوّس الراء: (一块儿 yíkuàir → يِ-كْوار).",
        "أحياناً يفرّق Erhua بين كلمة وأخرى: (画 huà يرسم vs 画儿 huàr لوحة فنية).",
      ],
      soundCards: [
        { grapheme: "-r (儿)", ipa: "/ɻ/", arabicApprox: "تقوس اللسان آخر المقطع", sampleWord: "哪儿", sampleMeaningAr: "أين؟ (nǎr)" },
        { grapheme: "-ian + r", ipa: "/jaɻ/", arabicApprox: "سقوط n ودخول الراء", sampleWord: "一点儿", sampleMeaningAr: "قليلاً (yìdiǎr)" },
      ],
      examples: [
        { target: "这儿有一点儿好玩儿的花儿。", phonetic: "zhèr yǒu yìdiǎr hǎowár de huār", ar: "هنا توجد زهرة ممتعة قليلاً." },
      ],
      mistakes: [
        { wrong: "نطق 哪儿 في مقطعين منفصلين (nǎ-ér)", right: "nǎr في مقطع واحد مقوس", whyAr: "اللاحقة 儿 تحوّر المقطع نفسه ولا تفتح مقطعاً جديداً." },
      ],
      quiz: [
        { promptAr: "ماذا يحدث لنون النهاية في كلمة 玩 (wán) عند إضافة 儿 لتصير 玩儿؟", options: ["تبقى النون قوية", "تسقط النون وتتأثر الفتحة بتقوس الراء (wár)", "تتضاعف النون", "تتحول لميم"], answerIndex: 1, explanationAr: "تسقط -i و -n في نهايات Erhua وتلتف الراء." },
      ],
    },
    {
      id: "zh-pron-c1-neutral-tone-functions",
      level: "C1",
      categoryTagAr: "النغمة المحايدة",
      titleAr: "أسرار النغمة المحايدة (轻声) وتفريق المعاني بين القواميس",
      titleTarget: "Phonetic & Lexical Functions of Neutral Tone",
      summaryAr: "النغمة المحايدة تقصر بمقدار النصف وتأخذ ارتفاعها بحسب النغمة السابقة؛ وبعض الكلمات يتغير معناها بها!",
      formulas: [
        { labelAr: "ارتفاع المحايدة", pattern: "بعد 1/2/4 ← منخفضة | بعد 3 ← ترتفع قليلاً! (好的 hǎode ترتفع de)" },
        { labelAr: "فارق المعنى", pattern: "东西 dōngxī (شرق وغرب) vs dōngxi (شيء/أغراض) | 大意 dàyì (فكرة عامة) vs dàyi (مهمل)" },
      ],
      explanationAr: [
        "رغم تسميتها 'محايدة' إلا أن لها نغمة حقيقية تعتمد على ما قبلها! فبعد النغمة الثالثة المنخفضة تلتقط النغمة الخفيفة ارتفاعاً لطيفاً مثل (我的 wǒ de) و(喜欢 xǐhuan).",
        "تمييز المحايدة المعجمية في مثل (地方 dìfang مكان، 朋友 péngyou صديق، 先生 xiānsheng أستاذ) يجعل نطقك مصقولاً طبيعياً.",
      ],
      soundCards: [
        { grapheme: "东西 (1+1 vs 1+0)", ipa: "dōngxī vs dōngxi", arabicApprox: "اتجاهان vs شيء", sampleWord: "东西", sampleMeaningAr: "شيء (بالمحايدة)" },
      ],
      examples: [
        { target: "我买了很多东西，这是我朋友的地方。", phonetic: "wǒ mǎi le hěnduō dōngxi, zhè shì wǒ péngyou de dìfang", ar: "اشتريت أشياء كثيرة، هذا مكان صديقي." },
      ],
      mistakes: [
        { wrong: "إعطاء النغمات الأصلية لكل كلمات مثل 朋友 أو 东西", right: "تقصير وإرخاء المقطع الثاني في الكلمات المحايدة", whyAr: "نطق المقطع الثاني بنبرة كاملة يغير المعنى أو يثقل الإيقاع." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق الـ de المحايدة بعد النغمة الثالثة في عبارة 好的 (hǎo de)؟", options: ["تهبط للأسفل جداً", "ترتفع قليلاً على نصف الطبقة بسبب انخفاض النغمة الثالثة", "بنبرة طويلة مستوية", "صامتة"], answerIndex: 1, explanationAr: "بعد الثالثة الغائرة ترتفع المحايدة نسبياً." },
      ],
    },
    {
      id: "zh-pron-c1-three-syllable-sandhi",
      level: "C1",
      categoryTagAr: "تتابع النغمات",
      titleAr: "إدارة سلاسل النغمة الثالثة المتعددة (3+3+3+) وفق البنية النحوية",
      titleTarget: "Multi-Syllable Tone 3 Sandhi & Syntactic Grouping",
      summaryAr: "في عبارات من 3 أو 4 كلمات ذات نغمة ثالثة، يحدد المعنى النحوي (2+1 أم 1+2) أياً منها يتحول لنغمة ثانية.",
      formulas: [
        { labelAr: "بنية (2+1)", pattern: "[展览]馆 zhǎnlǎn guǎn → zhánlán guǎn (2+2+3)!" },
        { labelAr: "بنية (1+2)", pattern: "纸[老虎] zhǐ lǎohǔ → zhǐ láohǔ (3+2+3) أو (2+2+3 في السريع)" },
      ],
      explanationAr: [
        "إذا ارتبط المقطعان الأولان في المعنى (مثل 展览 عرض + 馆 قاعة = معرض)، تصبح النغمة 2+2+3: (zhánlán guǎn).",
        "إذا ارتبط الثاني بالثالث (مثل 小 صغـير + 老虎 نمر = نمر صغير)، تصمد الأولى بنصف ثالثة وتنقلب الثانية: (xiǎo láohǔ = 3+2+3) في القراءة الواضحة.",
      ],
      soundCards: [
        { grapheme: "2+1 vs 1+2", ipa: "2-2-3 vs 3-2-3", arabicApprox: "توزيع النغمات حسب الترابط", sampleWord: "展览馆", sampleMeaningAr: "قاعة المعارض (2-2-3)" },
      ],
      examples: [
        { target: "我很想买好产品。", phonetic: "wó hén xiáng mǎi háo chánpǐn", ar: "أرغب بشدة في شراء منتج جيد." },
      ],
      mistakes: [
        { wrong: "تطبيق تبديل عشوائي يقطع الكلمة المركبة إلى نصفين", right: "تحليل الترابط الثنائي أولاً ثم تحويل كل زوج", whyAr: "إدراك البنية الدلالية يحكم تسلسل النغمات." },
      ],
      quiz: [
        { promptAr: "ما التشكيل الصوتي الصحيح لعبارة 我很喜欢 (3-3-3-0 أو تحاكي 3-3)؟", options: ["wǒ hěn xǐhuan (الاسم الصحيح: wó hén xǐhuan)", "wǒ hén xíhuan", "wó hěn xǐhuan", "كلها أولى"], answerIndex: 0, explanationAr: "تأخذ ضمير المتكلم والظرف نبرة صاعدة قبل xǐ." },
      ],
    },
    {
      id: "zh-pron-c2-a-particle-assimilation",
      level: "C2",
      categoryTagAr: "الربط الشفهي",
      titleAr: "إدغام أداة التعجب (啊 a) المتقدمة (ya / wa / na / nga)",
      titleTarget: "Phonological Fusion of Final Particle 啊 (啊的音变)",
      summaryAr: "تتغير أداة (啊) في آخر الجملة نطقياً (وغالباً خطياً أيضاً!) لتتوافق مع آخر صوت في الكلمة قبلها.",
      formulas: [
        { labelAr: "تحولات 啊", pattern: "بعد a/e/i/o/ü → ya (呀) | بعد u/ao/ou → wa (哇) | بعد -n → na (哪) | بعد -ng → nga" },
      ],
      explanationAr: [
        "رغم كتابتها أحياناً (啊) فقط، ينطقها الصيني تلقائياً تبعاً للحرف النهائي: فـ (天啊 السماء! = Tiān na)، و(好啊 حسنٌ! = hǎo wa)، و(来啊 تعال! = lái ya)، و(行啊 مناسب = xíng nga).",
        "بعد (zhi/chi/shi/r) تُلفظ (ra)، وبعد (zi/ci/si) تُلفظ (za).",
      ],
      soundCards: [
        { grapheme: "-n + 啊", ipa: "na (哪)", arabicApprox: "نا", sampleWord: "天啊", sampleMeaningAr: "يا إلهي! (tiānna)" },
        { grapheme: "-ao + 啊", ipa: "wa (哇)", arabicApprox: "وا", sampleWord: "好啊", sampleMeaningAr: "ممتاز! (hǎowa)" },
      ],
      examples: [
        { target: "真好啊！大家快来看啊，天啊！", phonetic: "zhēn hǎo wa! dàjiā kuài lái kàn na, tiān na!", ar: "رائع جداً! هيا تعالوا وانظروا، يا إلهي!" },
      ],
      mistakes: [
        { wrong: "فصل 啊 بهمزة قطع قاسية بعد آخر الكلمة", right: "تحويلها تلقائياً لـ ya/wa/na/nga", whyAr: "الانسياب في آخر الجملة التعبيرية سر سلاسة الأسلوب الشفهي." },
      ],
      quiz: [
        { promptAr: "كيف تُنطق أداة 啊 في عبارة 真香啊 (zhēn xiāng a — يا لروعة الرائحة)؟", options: ["ya", "wa", "nga", "na"], answerIndex: 2, explanationAr: "لأن الكلمة xiāng تنتهي بـ -ng فتنتج nga." },
      ],
    },
    {
      id: "zh-pron-c2-prosody-stress-tones",
      level: "C2",
      categoryTagAr: "الخطابة والنغمة",
      titleAr: "تفاعل النبر العاطفي مع النغمات الأربع دون كسر المعنى",
      titleTarget: "Sentence Stress & Intonation Over Lexical Tones",
      summaryAr: "كيف ترفع صوتك للسؤال أو الغضب أو التوكيد في الصينية مع الحفاظ الكامل على شكل كل نغمة!",
      formulas: [
        { labelAr: "التوكيد الصيني", pattern: "توسيع المدى النغمي (Pitch Range): الأولى أعلى، الثالثة أعمق، والرابعة أحدّ!" },
      ],
      explanationAr: [
        "الأخطاء الكبرى في المستويات المتقدمة تحدث حين يضغط المتعلم على كلمة للتأكيد بتحويل نغمتها إلى نغمة رابعة هابطة إنجليزية، فيُفسد معنى الكلمة!",
        "الصحيح في التوكيد الصيني هو 'توسيع القالب': إذا كانت الكلمة نغمتها الأولى (تُرفع أكثر)، وإن كانت ثانية (تصعد من عمق أكثر لقمة أعلى)، مع إطالة زمنية لطيفة.",
      ],
      soundCards: [
        { grapheme: "توسيع المدى", ipa: "Pitch Expansion", arabicApprox: "تضخيم شكل النغمة ذاتها", sampleWord: "真的吗？", sampleMeaningAr: "أحقاً؟" },
      ],
      examples: [
        { target: "我不是说他，我是说你！", phonetic: "wǒ búshì shuō tā, wǒ shì shuō NǏ!", ar: "لم أكن أقصده هو، بل كنت أقصدك أنت!" },
      ],
      mistakes: [
        { wrong: "كسر النغمة الأولى أو الثالثة إلى نبرة هابطة عند التشديد على كلمة", right: "تعظيم منحنى النغمة الأصلية للكلمة المنبورة", whyAr: "الحفاظ على الهوية النغمية شرط أساسي للفهم في الخطابة العالية." },
      ],
      quiz: [
        { promptAr: "كيف تؤكد كلمة نغمتها الأولى (مثل 真 zhēn) في جملة صينية دون تحريف معناها؟", options: ["تغييرها لنغمة رابعة هابطة", "رفع طبقتها العالية وإطالتها مع بقائها مستوية", "خفضها كالنغمة الثالثة", "إسقاطها"], answerIndex: 1, explanationAr: "توسيع المدى النغمي يحافظ على النغمة ويدل على التوكيد." },
      ],
    },
  ],
};
