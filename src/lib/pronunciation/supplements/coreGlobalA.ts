import {
  buildPronunciationSupplements,
  type PronunciationSupplementPack,
} from "./builder";
import type { PronunciationRule } from "../types";

const PACKS: Record<string, PronunciationSupplementPack> = {
  en: {
    lang: "en",
    nameAr: "الإنجليزية (الأمريكية)",
    scriptNameAr: "الأبجدية اللاتينية A–Z",
    alphabetPart1: {
      summaryAr: "أصوات الحروف الإنجليزية A–M وقيمها الأساسية عند البداية مع التنبيه على P المنفوسة.",
      items: [
        { grapheme: "A–C (Aa, Bb, Cc)", ipa: "æ / b / k, s", approxAr: "أهْ مفتوحة / ب / ك أو س", word: "apple, book, cat / city", meaningAr: "تفاحة، كتاب، قطة / مدينة", noteAr: "تُنطق C كـ /s/ قبل e, i, y وكـ /k/ قبل الباقي" },
        { grapheme: "D–G (Dd, Ee, Ff, Gg)", ipa: "d / ɛ / f / ɡ, dʒ", approxAr: "د / إيه / ف / ج قاهرية أو جيم", word: "dog, egg, fan, go / gym", meaningAr: "كلب، بيضة، مروحة، يذهب / نادٍ", noteAr: "تتغير G إلى /dʒ/ غالباً قبل e, i, y" },
        { grapheme: "H–M (Hh, Ii, Jj, Kk, Ll, Mm)", ipa: "h / ɪ / dʒ / kʰ / l / m", approxAr: "هـ / إِ / ج معطشة / ك / ل / م", word: "hat, ink, job, key, lamp, map", meaningAr: "قبعة، حبر، وظيفة، مفتاح، مصباح، خريطة" },
      ],
      wrong: { wrong: "نطق G في gym كـ /ɡ/ قاهرية", right: "/dʒɪm/ (جيم معطشة)", whyAr: "وجود حرف y بعد G يحوّلها إلى صوت الجيم المعطشة /dʒ/ في معظم الكلمات." },
    },
    alphabetPart2: {
      summaryAr: "أصوات الحروف الإنجليزية N–Z بما فيها V الشفوية الأسنانية وW وX وZ.",
      items: [
        { grapheme: "N–R (Nn, Oo, Pp, Qq, Rr)", ipa: "n / ɑː / pʰ / kw / ɹ", approxAr: "ن / آ / پـ بنفخ هواء / كو / ر ملتفة", word: "net, hot, pen, queen, red", meaningAr: "شبكة، حار، قلم، ملكة، أحمر", contrastWord: "ben", contrastMeaningAr: "فرق P المنفوسة عن B" },
        { grapheme: "S–V (Ss, Tt, Uu, Vv)", ipa: "s / tʰ / ʌ / v", approxAr: "س / تـ / أَه قصيرة / ڤـ باهتزاز", word: "sun, top, cup, van", meaningAr: "شمس، قمة، كوب، شاحنة", contrastWord: "fan", contrastMeaningAr: "فرق V المهموسة vs F" },
        { grapheme: "W–Z (Ww, Xx, Yy, Zz)", ipa: "w / ks / j / z", approxAr: "و / كس / ي / ز", word: "water, box, yes, zoo", meaningAr: "ماء، صندوق، نعم، حديقة حيوان" },
      ],
      wrong: { wrong: "إبدال V بـ F أو P بـ B", right: "اهتزاز الحنجرة في /v/ ونفخ هواء في /pʰ/", whyAr: "أشهر خطأين يغيران المعنى مثل fan/van وpin/bin." },
    },
    vowelMatrix: {
      summaryAr: "الصوائت القصيرة مقابل الطويلة والأزواج الصغرى الحاسمة في الإنجليزية الأمريكية.",
      items: [
        { grapheme: "/ɪ/ vs /iː/", ipa: "ɪ / iː", approxAr: "إِ خاطفة vs إي ممدودة", word: "ship / sheep", meaningAr: "سفينة / خروف", contrastWord: "live / leave", contrastMeaningAr: "يعيش / يغادر" },
        { grapheme: "/ɛ/ vs /æ/", ipa: "ɛ / æ", approxAr: "إيه متوسطة vs أه عريضة", word: "men / man", meaningAr: "رجال / رجل", contrastWord: "bed / bad", contrastMeaningAr: "سرير / سيء" },
        { grapheme: "/ʊ/ vs /uː/", ipa: "ʊ / uː", approxAr: "أُ قصيرة مسترخية vs أو مشدودة", word: "pull / pool", meaningAr: "يسحب / مسبح" },
        { grapheme: "/ʌ/ vs /ɑː/", ipa: "ʌ / ɑː", approxAr: "أَه قصيرة وسطية vs آ مفتوحة", word: "cut / cot", meaningAr: "يقطع / سرير طفل" },
      ],
      wrong: { wrong: "نطق live وleave بنفس المدة /liːv/", right: "live /lɪv/ خاطفة وleave /liːv/ طويلة", whyAr: "الخلط بين /ɪ/ و/iː/ شائع لدى العرب ويقلب المعنى فوراً." },
    },
    positionalConsonants: {
      summaryAr: "تغيّر S، T، C، G، L حسب موقعها في أول الكلمة أو بين حركتين أو آخرها.",
      items: [
        { grapheme: "C & G (Hard vs Soft)", ipa: "k~s / ɡ~dʒ", approxAr: "ك~س / ج قاهرية~معطشة", word: "cent, cycle / giant, gem", meaningAr: "سنت، دورة / عملاق، جوهرة" },
        { grapheme: "S بين حركتين أو النهاية", ipa: "z / s", approxAr: "ز أو س", word: "music, roses, dogs", meaningAr: "موسيقى، ورود، كلاب", contrastWord: "cats", contrastMeaningAr: "تبقى /s/ بعد المهموس" },
        { grapheme: "Clear L vs Dark L", ipa: "l / ɫ", approxAr: "ل مرققة أول الكلمة vs ل مفخمة آخرها", word: "light / feel", meaningAr: "ضوء / يشعر" },
      ],
      wrong: { wrong: "نطق S في music وdogs كـ /s/", right: "/ˈmjuːzɪk/ و/dɔːɡz/ بصوت /z/", whyAr: "حرف S غالباً ينطق /z/ بين حركتين وبعد الأصوات المجهورة." },
    },
    clusters: {
      summaryAr: "تجمعات السواكن الأولى (sp, st, str, spr) والنهائية (-sts, -sks, -kt) دون همزة أو كسرة زائدة.",
      items: [
        { grapheme: "sp-, st-, sk-, str-", ipa: "sp / st / sk / stɹ", approxAr: "سبـ / ستـ / سكـ / ستر مباشرة", word: "speak, street, strong", meaningAr: "يتكلم، شارع، قوي", noteAr: "ابدأ بالصفير /s/ مباشرة ولا تقل 'إي-سبيك'" },
        { grapheme: "Final -sts, -sks, -pts", ipa: "sts / sks / pts", approxAr: "ستس / سكس / بتس", word: "tests, asks, scripts", meaningAr: "اختبارات، يسأل، نصوص" },
      ],
      wrong: { wrong: "نطق speak كـ 'ispeak' أو tests كـ 'testis'", right: "/spiːk/ و/tɛsts/ بسلاسة دون حركة", whyAr: "العربية لا تبدأ بساكنين فنميل لكسرهما؛ تدرّب على مد /s/ ثم إطلاق التالي." },
    },
    syllablesSilent: {
      summaryAr: "خريطة الحروف الصامتة الكاملة في الإنجليزية وتكرار الحرف المكتوب دون تشديده نطقاً.",
      items: [
        { grapheme: "kn-, wr-, gn-, ps-", ipa: "n / ɹ / n / s", approxAr: "الحرف الأول صامت تماماً", word: "know, write, sign, psychology", meaningAr: "يعرف، يكتب، علامة، علم نفس" },
        { grapheme: "-mb, -mn, -bt, -gh", ipa: "m / t / —", approxAr: "حروف تاريخية لا تُنطق", word: "climb, autumn, doubt, night", meaningAr: "يتسلق، خريف، شك، ليل" },
        { grapheme: "Double Consonants", ipa: "C واحدة غير مشددة", approxAr: "لا تشديد كالشدة العربية", word: "butter, apple, coffee", meaningAr: "زبدة، تفاحة، قهوة" },
      ],
      wrong: { wrong: "تشديد tt أو pp كالشدة العربية", right: "تُنطق واحدة قصيرة وتدل فقط على قصر الصائت قبلها", whyAr: "الحرف المضاعف بالإنجليزية علامة إملائية لقصر الحركة السابقة لا لتطويل الساكن." },
    },
    suffixStress: {
      summaryAr: "اللواحق التي تسحب النبر (-tion, -ity, -ic, -ical) والنبر المركب.",
      items: [
        { grapheme: "-tion / -sion / -ic", ipa: "ˈʃən / ˈɪk", approxAr: "النبر على المقطع قبل اللاحقة مباشرة", word: "educate → eduCAtion / eLECtric", meaningAr: "يعلم ← تعليم / كهربائي" },
        { grapheme: "-ity / -graphy / -logy", ipa: "ˈɪti / ˈɡɹəfi", approxAr: "النبر قبل بمقطعين", word: "ACTive → acTIVity / phoTOgraphy", meaningAr: "نشيط ← نشاط / تصوير" },
        { grapheme: "Compound Stress", ipa: "ˈN1 + N2", approxAr: "النبر على الكلمة الأولى في المركب", word: "BLACKboard, GREENhouse", meaningAr: "سبورة، بيت زجاجي", contrastWord: "black BOARD", contrastMeaningAr: "لوح أسود (صفة+اسم)" },
      ],
      wrong: { wrong: "نبر المقطع الأخير في -tion أو -ity", right: "in-for-MA-tion، u-ni-VER-si-ty", whyAr: "موضع النبر يحدد موضع الإيقاع الإنجليزي كله ويحمي الشوا /ə/." },
    },
    connectedSpeech: {
      summaryAr: "ربط الساكن بالصائت، اختصار الكلمات الوظيفية، والإدغام في الحديث السريع.",
      items: [
        { grapheme: "C + V Linking", ipa: "‿", approxAr: "وصل الساكن الأخير بالصائت التالي", word: "turn it off → tur-ni-toff", meaningAr: "أطفئه" },
        { grapheme: "Weak Forms", ipa: "tu → tə / fɔːr → fər", approxAr: "تخفيف to, for, and, of", word: "cup of tea → cuppa tea", meaningAr: "كوب شاي" },
        { grapheme: "Reductions (gonna/wanna)", ipa: "ˈɡʌnə / ˈwɑːnə", approxAr: "الدمج السريع الشفهي", word: "going to → gonna / want to → wanna", meaningAr: "سوف / أريد أن" },
      ],
      wrong: { wrong: "إشباع and وof وto كل مرة", right: "نطقها خفيفة بشوا /ən, əv, tə/ في الجمل السريعة", whyAr: "إثقال الكلمات الوظيفية يجعل الإيقاع آلياً متقطعاً." },
    },
    intonation: {
      summaryAr: "تنغيم الجملة الخبرية والسؤال بـ Wh مقابل Yes/No والقوائم والتركيز التبايني.",
      items: [
        { grapheme: "Falling ↘", ipa: "↘", approxAr: "هبوط في الخبر وسؤال Wh", word: "Where do you LIVE? ↘", meaningAr: "أين تسكن؟" },
        { grapheme: "Rising ↗", ipa: "↗", approxAr: "صعود في سؤال نعم/لا", word: "Do you LIKE it? ↗", meaningAr: "هل يعجبك؟" },
        { grapheme: "Contrastive Focus", ipa: "STRESS", approxAr: "رفع النبرة على المعلومة المقصودة", word: "I wanted the BLUE pen, not the red one.", meaningAr: "أردت القلم الأزرق لا الأحمر." },
      ],
      wrong: { wrong: "رفع النبرة في نهاية سؤال Where/What", right: "أسئلة Wh تهبط نبرتها في الختام كالجمل الخبرية", whyAr: "الصعود مخصص لأسئلة Yes/No والاستفهام الاستنكاري." },
    },
    exceptionsLoanwords: {
      summaryAr: "المتشابهات الخطية، الشواذ التاريخية، والكلمات الدخيلة الشائعة.",
      items: [
        { grapheme: "ough (6+ readings)", ipa: "oʊ / uː / ɔːf / ʌf / aʊ", approxAr: "قراءات متعددة لنفس الحروف", word: "though / through / cough / rough / drought", meaningAr: "مع ذلك / عبر / سعال / خشن / جفاف" },
        { grapheme: "Heteronyms", ipa: "ˈɹɛd~ɹiːd / ˈlɛd~liːd", approxAr: "كتابة واحدة ونطقان حسب المعنى", word: "read (حاضر/ماضٍ), wind (رياح/يلف)", meaningAr: "يقرأ-قرأ / ريح-يلف" },
        { grapheme: "Loanwords", ipa: "ˈbæleɪ / ˈdʒɑːnrə / kəˈfeɪ", approxAr: "دخيل فرنسي محتفظ بصوته", word: "ballet, genre, café, colonel (/ˈkɜːrnəl/)", meaningAr: "باليه، نوع أدبي، مقهى، عقيد" },
      ],
      wrong: { wrong: "نطق t في ballet أو l الأول في colonel", right: "/ˈbæleɪ/ و/ˈkɜːrnəl/", whyAr: "الكلمات الدخيلة والشواذ التاريخية في الإنجليزية تحفظ بأصواتها السماعية لا تهجئتها." },
    },
  },

  "en-gb": {
    lang: "en-gb",
    nameAr: "اللهجة البريطانية",
    nativeName: "British English (RP)",
    scriptNameAr: "الأبجدية البريطانية (RP)",
    alphabetPart1: {
      summaryAr: "النصف الأول من الأبجدية في النطق البريطاني القياسي RP مع صفاء التاء وبداية A–M.",
      items: [
        { grapheme: "A /ɑː~æ/ & B–F", ipa: "ɑː / æ / d / f", approxAr: "آ خلفية مفخمة / أ / ب / د / ف", word: "ask, father, bath, dance", meaningAr: "يسأل، أب، حمام، رقص", noteAr: "RP تنطق ask/bath بـ /ɑː/ عكس الأمريكية /æ/" },
        { grapheme: "G–M", ipa: "ɡ, dʒ / h / l / m", approxAr: "ج / هـ / ل واضحة / م", word: "garden, hello, kettle, London", meaningAr: "حديقة، مرحباً، غلاية، لندن" },
      ],
      wrong: { wrong: "نطق bath وcan't بـ /æ/ في محاكاة اللهجة البريطانية", right: "/bɑːθ/ و/kɑːnt/ بمد خلفي صافٍ", whyAr: "قاعدة TRAP-BATH هي السمة الفارقة الأولى في الإنجليزية البريطانية." },
    },
    alphabetPart2: {
      summaryAr: "النصف الثاني N–Z في RP مع خصوصية O المستديرة وR غير المنطوقة نهاية المقطع.",
      items: [
        { grapheme: "O قصيرة /ɒ/", ipa: "ɒ", approxAr: "أو قصيرة مدوّرة الشفتين", word: "hot, coffee, stop, box", meaningAr: "حار، قهوة، قف، صندوق", contrastWord: "ɑː الأمريكية", contrastMeaningAr: "تدوير الشفتين واضح ببريطانيا" },
        { grapheme: "R & T (Non-rhotic + Crisp T)", ipa: "— / tʰ", approxAr: "R تسقط قبل السواكن وT واضحة", word: "car (/kɑː/), better (/ˈbɛtə/)", meaningAr: "سيارة، أفضل" },
      ],
      wrong: { wrong: "نطق R في park أو طيّ T إلى D في water", right: "park /pɑːk/ وwater /ˈwɔːtə/", whyAr: "إسقاط R النهائية مع إبقاء T الواضحة هو جوهر النطق البريطاني RP." },
    },
    vowelMatrix: {
      summaryAr: "الصوائت البريطانية المميزة /ɒ/, /ɔː/, /əʊ/, /ɪə/, /eə/ مقابل نظيراتها.",
      items: [
        { grapheme: "/ɒ/ vs /ɔː/", ipa: "ɒ / ɔː", approxAr: "أو قصيرة مدورة vs أو طويلة عميقة", word: "cot / caught", meaningAr: "سرير طفل / أمسك" },
        { grapheme: "/əʊ/", ipa: "əʊ", approxAr: "تبدأ بشوا ثم تتجه لـ أو", word: "go, no, home, phone", meaningAr: "يذهب، لا، بيت، هاتف" },
        { grapheme: "/ɪə/ و /eə/", ipa: "ɪə / eə", approxAr: "صائتان ممركزان بديلان لـ R", word: "here (/hɪə/), care (/keə/)", meaningAr: "هنا، رعاية" },
      ],
      wrong: { wrong: "نطق home بـ /oʊ/ أمريكية خالصة", right: "/həʊm/ ببداية مركزية واضحة /ə/", whyAr: "الانتقال من شوا مركزية إلى /ʊ/ هو البصمة البريطانية الراقية." },
    },
    positionalConsonants: {
      summaryAr: "تغيّر R الرابطة (Linking R)، وضوح T، والتمييز بين L الخفيفة والمظلمة في RP.",
      items: [
        { grapheme: "Silent R vs Linking R", ipa: "∅ / ɹ", approxAr: "تسقط نهايةً وتعود أمام صائت", word: "far (/fɑː/) → far away (/fɑːr əˈweɪ/)", meaningAr: "بعيد ← بعيد جداً" },
        { grapheme: "Glottal vs Crisp T", ipa: "tʰ / ʔ", approxAr: "t واضحة بين حركتين وهمزية أحياناً آخر الكلمة", word: "city (/ˈsɪti/), football (/ˈfʊʔbɔːl/)", meaningAr: "مدينة، كرة قدم" },
      ],
      wrong: { wrong: "نطق R دائماً في نهاية الكلمة", right: "تسقط قبل الوقف والساكن وتعود عند الوصل بصائت", whyAr: "Linking R تجعل الجملة البريطانية متصلة بدون همزات قاطعة." },
    },
    clusters: {
      summaryAr: "تجمعات السواكن البريطانية مع الحفاظ على التقاء الساكن والـ /j/ في كلمات مثل tune وnew.",
      items: [
        { grapheme: "Yod /j/ Retention (tj, dj, nj)", ipa: "tjuː / djuː / njuː", approxAr: "إبقاء صوت الياء قبل uː", word: "new (/njuː/), tune (/tjuːn/), Tuesday", meaningAr: "جديد، لحن، الثلاثاء" },
        { grapheme: "Initial Clusters", ipa: "st / sp / sk", approxAr: "بدون همزة أو كسرة", word: "schedule (/ˈʃɛdjuːl/), street", meaningAr: "جدول، شارع" },
      ],
      wrong: { wrong: "حذف الياء في new/news كالنطق الأمريكي /nuː/", right: "/njuː/, /njuːz/ بالياء الواضحة في RP", whyAr: "نطق الياء بعد t, d, n سمة تقليدية مميزة للنطق البريطاني." },
    },
    syllablesSilent: {
      summaryAr: "تخفيف المقاطع غير المنبورة في -ary / -ory / -berry والحروف الصامتة البريطانية.",
      items: [
        { grapheme: "Elided Suffix Syllables", ipa: "-əri → -ri / -bəri → -bri", approxAr: "إسقاط الشوا لتقصير الكلمة", word: "library (/ˈlaɪbri/), secretary (/ˈsɛkrətri/), strawberry", meaningAr: "مكتبة، سكرتير، فراولة" },
        { grapheme: "Silent Consonants", ipa: "∅", approxAr: "حروف مكتوبة لا تُلفظ", word: "Leicester (/ˈlɛstə/), Greenwich (/ˈɡrɛnɪtʃ/)", meaningAr: "ليستر، غرينتش" },
      ],
      wrong: { wrong: "مد المقطع قبل الأخير في library أو dictionary", right: "ضغطها في 3 مقاطع سريعة بالبريطانيا: /ˈdɪkʃənri/", whyAr: "البريطانية تميل لاختزال المقاطع في اللواحق الطويلة عكس الأمريكية." },
    },
    suffixStress: {
      summaryAr: "اختلافات النبر البريطانية عن الأمريكية في الكلمات الفرنسية الأصل.",
      items: [
        { grapheme: "French-origin Stress", ipa: "ˈ...", approxAr: "الحفاظ على نبر متأخر أو أول مغاير", word: "garAGE / laBORatory (/ləˈbɒrətri/) / adVERtisement", meaningAr: "مرآب، مختبر، إعلان" },
        { grapheme: "-ile Suffix", ipa: "aɪl", approxAr: "نطق المقطع مفتوحاً /aɪl/", word: "mobile (/ˈməʊbaɪl/), fragile (/ˈfrædʒaɪl/)", meaningAr: "جوال، هشّ" },
      ],
      wrong: { wrong: "نطق laboratory كالأمريكية /ˈlæbrətɔːri/", right: "/ləˈbɒrətri/ بنبر المقطع الثاني", whyAr: "موضع النبر في laboratory وadvertisement من أشهر علامات RP." },
    },
    connectedSpeech: {
      summaryAr: "الوصل البريطاني: Intrusive R والدمج السريع والتأدب بالصيغ المختصرة.",
      items: [
        { grapheme: "Intrusive R", ipa: "ɹ‿V", approxAr: "توليد R خفيفة بين صائتين", word: "law and order → law(r) and order", meaningAr: "القانون والنظام" },
        { grapheme: "Yod Coalescence", ipa: "t+j → tʃ / d+j → dʒ", approxAr: "تحول t+y إلى تش وd+y إلى ج", word: "would you (/wʊdʒə/), Tuesday (/ˈtʃuːzdeɪ/)", meaningAr: "هل لك أن، الثلاثاء" },
      ],
      wrong: { wrong: "التوقف القاطع بين law وand", right: "وصل سلس خفيف يمنع تلاقي الهمزات", whyAr: "الربط بين الصائتين بـ R عابرة هو أسلوب أهل لندن ولندن الكبرى." },
    },
    intonation: {
      summaryAr: "نغمة Fall-Rise البريطانية المهذبة والمدى النغمي الواسع في الموافقة والتهوين.",
      items: [
        { grapheme: "Fall-Rise ↘↗", ipa: "↘↗", approxAr: "هبوط ثم صعود لبق للتأدب والتحفظ", word: "It's NICE, ↘↗ (but...)", meaningAr: "إنه لطيف، (ولكن...)" },
        { grapheme: "Understatement Tag", ipa: "↘", approxAr: "سؤال ذيلي هابط للتأكيد لا السؤال", word: "Lovely weather, isn't it? ↘", meaningAr: "طقس جميل، أليس كذلك؟" },
      ],
      wrong: { wrong: "نغمة مسطحة عند التعبير عن الشكر والاعتذار البريطاني", right: "تنغيم صاعد-هابط معبر على lovely / brilliant / cheers", whyAr: "في بريطانيا التحفظ التعبيري تعوّضه النغمة اللحنية الغنية." },
    },
    exceptionsLoanwords: {
      summaryAr: "النطق البريطاني الخاص لبعض الكلمات اليومية والدخيلة.",
      items: [
        { grapheme: "Schedule, Tomato, Vitamin", ipa: "ˈʃɛdjuːl / təˈmɑːtəʊ / ˈvɪtəmɪn", approxAr: "تهجئات مشتركة بنطق بريطاني مختلف", word: "schedule, tomato, vitamin, lieutenant (/lɛfˈtɛnənt/)", meaningAr: "جدول، طماطم، فيتامين، ملازم" },
        { grapheme: "Quay & Queue", ipa: "kiː / kjuː", approxAr: "أشكال صعبة التوقع إملائياً", word: "quay (/kiː/), queue (/kjuː/), thorough (/ˈθʌrə/)", meaningAr: "رصيف ميناء، طابور، شامل" },
      ],
      wrong: { wrong: "نطق lieutenant كما تُكتب في أمريكا /luːˈtɛnənt/", right: "/lɛfˈtɛnənt/ في الإنجليزية البريطانية", whyAr: "تلك المفردات السمعية تحسم انتماء المتحدث للنطق البريطاني القياسي." },
    },
  },

  fr: {
    lang: "fr",
    nameAr: "الفرنسية",
    nativeName: "Français",
    scriptNameAr: "الأبجدية الفرنسية",
    alphabetPart1: {
      summaryAr: "الحروف الفرنسية A–M بما فيها الحروف ذات النطق الصوتي الخاص والتمييز بين e وé وè وê.",
      items: [
        { grapheme: "A–F & É/È", ipa: "a / e / ɛ / ʃ~s", approxAr: "آ صافية / إي مغلقة / إيه مفتوحة / ف", word: "ami, café, père, fête", meaningAr: "صديق، قهوة، أب، عيد" },
        { grapheme: "G–M (G, H, J, K, L, M)", ipa: "ʒ~ɡ / ∅ / ʒ / l / m", approxAr: "چ ناعمة أو ج قاهرية / H صامتة دوماً", word: "garage, hôtel, jour, merci", meaningAr: "مرآب، فندق، يوم، شكراً" },
      ],
      wrong: { wrong: "نطق H الفرنسية مثل h الإنجليزية في hôtel", right: "/o.tɛl/ — حرف H في الفرنسية صامت دائماً بلا استثناء", whyAr: "التمييز الوحيد بين h muet وh aspiré هو في جواز الوصل (liaison) لا في نطق الهاء!" },
    },
    alphabetPart2: {
      summaryAr: "الحروف الفرنسية N–Z بما فيها U المضمومة، R الحلقية، X المزدوجة، وÇ اللينة.",
      items: [
        { grapheme: "Q/Qu, R, S/Ç", ipa: "k / ʁ / s~z", approxAr: "ك (بلا و) / غـ حلقية لينة / س", word: "qui, rue, garçon, rose", meaningAr: "من، شارع، ولد، وردة" },
        { grapheme: "U (/y/) vs OU (/u/)", ipa: "y / u", approxAr: "ضمّ الشفتين مع صوت إيي أمامي", word: "tu (/ty/) vs tout (/tu/)", meaningAr: "أنت vs كل" },
        { grapheme: "W, X, Y, Z", ipa: "v~w / ks~gz / i / z", approxAr: "ڤـ أو و / كس-جز / إي / ز", word: "wagon, taxi, examen, zoo", meaningAr: "عربة، أجرة، امتحان، حديقة" },
      ],
      wrong: { wrong: "نطق qu كما بالإنجليزية /kw/ في qui/quatre", right: "u بعد q في الفرنسية صامتة: /ki/, /katʁ/", whyAr: "qu في الفرنسية تساوي /k/ خالصة في الأغلبية الساحقة من الكلمات." },
    },
    vowelMatrix: {
      summaryAr: "الأزواج الحركية الفرنسية الفاصلة للمعنى: é/è، u/ou، eu/œu، والصوائت الأنفية الأربع.",
      items: [
        { grapheme: "/y/ vs /u/", ipa: "y / u", approxAr: "u أمامية مضمومة vs ou خلفية", word: "dessous / dessus", meaningAr: "تحت / فوق" },
        { grapheme: "/e/ vs /ɛ/", ipa: "e / ɛ", approxAr: "مغلقة مشدودة vs مفتوحة", word: "j'ai (/ʒe/) vs jamais (/ʒa.mɛ/)", meaningAr: "عندي vs أبداً" },
        { grapheme: "/ɑ̃, ɛ̃, ɔ̃, œ̃/", ipa: "ɑ̃ / ɛ̃ / ɔ̃", approxAr: "أنفية دون إغلاق اللسان على N/M", word: "vent, vin, bon", meaningAr: "ريح، خمر، جيد" },
      ],
      wrong: { wrong: "نطق N بعد الصائت الأنفي في bon أو pain", right: "خروج الهواء من الأنف والفم مع إسقاط الساكن /bɔ̃/, /pɛ̃/", whyAr: "إظهار نون صريحة في آخر bon يحوله لصوت أجنبي واضح." },
    },
    positionalConsonants: {
      summaryAr: "قواعد S الواحدة بين حركتين (/z/)، تغير C وG، ونطق TI كـ /sj/ في النهايات.",
      items: [
        { grapheme: "S vs SS", ipa: "z / s", approxAr: "ز بين حركتين vs س عند التضعيف", word: "poison (/z/) vs poisson (/s/)", meaningAr: "سم vs سمك" },
        { grapheme: "-tion / -tie", ipa: "sjɔ̃ / si", approxAr: "سيون / سي", word: "nation (/na.sjɔ̃/), démocratie", meaningAr: "أمة، ديمقراطية" },
      ],
      wrong: { wrong: "الخلط بين poison وpoisson بنطق S واحدة كالسين", right: "poison بالزاي، poisson بالسين المشددة كتابةً", whyAr: "فرق بسيط بالسمع لكنه يقلب السمك إلى سم!" },
    },
    clusters: {
      summaryAr: "تجمعات السواكن الفرنسية وإيقاع المقطع المفتوح CV-CV دون حركة إضافية.",
      items: [
        { grapheme: "sp-, st-, sc-", ipa: "sp / st / sk", approxAr: "مباشرة بلا همزة قبلها", word: "sport, stylo, statue", meaningAr: "رياضة، قلم، تمثال" },
        { grapheme: "gn (/ɲ/) & ill (/j/)", ipa: "ɲ / j", approxAr: "نيـ أنفية لينة / ي", word: "montagne, fille, soleil", meaningAr: "جبل، بنت، شمس" },
      ],
      wrong: { wrong: "نطق l في fille وsoleil", right: "/fij/ و/sɔ.lɛj/ بنطق ياء خالصة", whyAr: "الاستثناء الشهير فقط في ville وmille وtranquille حيث تنطق L." },
    },
    syllablesSilent: {
      summaryAr: "مبدأ المقاطع المتساوية الإيقاع، إسقاط الحروف النهائية CaReFuL، وe muet.",
      items: [
        { grapheme: "منطوقة غالباً: C, R, F, L", ipa: "k, ʁ, f, l", approxAr: "حروف كلمة CaReFuL غالباً تنطق آخر الكلمة", word: "sac, mer, chef, hôtel", meaningAr: "حقيبة، بحر، رئيس، فندق" },
        { grapheme: "صامتة غالباً: D, P, S, T, X, Z", ipa: "∅", approxAr: "صامتة نهاية الكلمة ما لم توصل", word: "grand, loup, Paris, chat", meaningAr: "كبير، ذئب، باريس، قطة" },
      ],
      wrong: { wrong: "نطق -ent في نهاية أفعال الجمع ils parlent", right: "النهاية -ent في الأفعال صامتة كلياً: /il paʁl/", whyAr: "أكثر خطأ نحوي-لفظي عند المبتدئين نطق /ɑ̃/ في نهاية فعل الجمع." },
    },
    suffixStress: {
      summaryAr: "قاعدة النبر الفرنسية الثابتة على المقطع الأخير من المجموعة الكلامية مهما طالت اللواحق.",
      items: [
        { grapheme: "Fixed Final-Syllable Stress", ipa: "...ˈσ", approxAr: "تطويل لطيف لأخر مقطع ناطق بالمجموعة", word: "parler, appartement, gouvernement", meaningAr: "يتكلم، شقة، حكومة" },
      ],
      wrong: { wrong: "نبر المقطع الأول بالفرنسية على طريقة الإنجليزية في 'governMENT'", right: "الفرنسية مسطحة المقاطع حتى آخر مقطع في العبارة: gouverne-MENT", whyAr: "إيقاع اللغة الفرنسية هو تساوي المقاطع ثم استراحة لطيفة في الأخير." },
    },
    connectedSpeech: {
      summaryAr: "الفرق بين الترابط (Enchaînement)، الوصل (Liaison)، والسقوط الصوتي (Élision).",
      items: [
        { grapheme: "Liaison Obligatoire", ipa: "z / t / n", approxAr: "إحياء الساكن الصامت أمام صائت", word: "les amis (/le.z‿a.mi/), un grand homme (/t/)", meaningAr: "الأصدقاء، رجل عظيم" },
        { grapheme: "Enchaînement", ipa: "‿", approxAr: "نقل الساكن المنطوق ليفتح المقطع التالي", word: "elle arrive → è-lla-rive", meaningAr: "هي تصل" },
      ],
      wrong: { wrong: "نطق et مع liaison مثل et‿il", right: "الوصل بعد et ممنوع تماماً في الفرنسية!", whyAr: "et + كلمة تبدأ بصائت تُنطق مفصولة دائماً دون تاء." },
    },
    intonation: {
      summaryAr: "النغمة الصاعدة لسؤال التقرير الودي والنغمة الصاعدة-الهابطة للجمل المركبة.",
      items: [
        { grapheme: "Intonation Montante ↗", ipa: "↗", approxAr: "صعود لصنع سؤال من جملة عادية", word: "Tu viens demain ? ↗", meaningAr: "هل تأتي غداً؟" },
        { grapheme: "Continuation ↗ ... ↘", ipa: "↗ ... ↘", approxAr: "ارتفاع خفيف نهاية كل فقرة ثم هبوط الختام", word: "Quand il arrive ↗, on commence ↘.", meaningAr: "عندما يصل، نبدأ." },
      ],
      wrong: { wrong: "نغمة هابطة حادة على سؤال هل دون أداة استفهام", right: "رفع الصوت بوضوح في آخر مقطع السؤال", whyAr: "الكلام الفرنسي اليومي يعتمد على التنغيم الصاعد لتحويل الخبر إلى سؤال." },
    },
    exceptionsLoanwords: {
      summaryAr: "قراءات شاذة شهيرة مثل femme, monsieur, œuf/œufs وos، وتكييف الدخيل.",
      items: [
        { grapheme: "Irregular Readings", ipa: "fam / mə.sjø / ø", approxAr: "نطق مغاير تماماً للمكتوب", word: "femme (/fam/), monsieur (/mə.sjø/), sept (/sɛt/)", meaningAr: "امرأة، سيدي، سبعة" },
        { grapheme: "Plural Consonant Drop", ipa: "œf→ø / bœf→bø / ɔs→o", approxAr: "تسقط F/S في الجمع غالباً", word: "un œuf (/œf/) → des œufs (/ø/)", meaningAr: "بيضة ← بيض" },
      ],
      wrong: { wrong: "نطق f في des œufs أو des bœufs", right: "/de.z‿ø/ و/de bø/", whyAr: "سقوط الساكن الأخير في الجمع عند œufs وbœufs وos قاعدة شفوية راسخة." },
    },
  },

  es: {
    lang: "es",
    nameAr: "الإسبانية",
    nativeName: "Español",
    scriptNameAr: "الأبجدية الإسبانية",
    alphabetPart1: {
      summaryAr: "الحروف الإسبانية A–M بنقائها الصوتي مع تميز Ch وB/V وG.",
      items: [
        { grapheme: "A, E, I, O, U", ipa: "a / e / i / o / u", approxAr: "خمس حركات نقية ثابتة لا تنكسر أبداً", word: "casa, leche, libro, ojo, uno", meaningAr: "بيت، حليب، كتاب، عين، واحد" },
        { grapheme: "B / V & Ch", ipa: "b~β / tʃ", approxAr: "الباء والفي صوت واحد بالإسبانية!", word: "boca, vaca, chico", meaningAr: "فم، بقرة، فتى" },
      ],
      wrong: { wrong: "نطق V بلمس الأسنان للشفة السفلى كـ /v/", right: "vaca وboca يبدآن بنفس الصوت /b/ الشفتاني", whyAr: "في الإسبانية الحديثة لا يوجد صوت /v/ الإنجليزي على الإطلاق." },
    },
    alphabetPart2: {
      summaryAr: "الحروف N–Z بما فيها Ñ الفريدة، LL، J الحلقية، وR المكررة.",
      items: [
        { grapheme: "Ñ & LL", ipa: "ɲ / ʝ", approxAr: "نيـ مشبعة / ي", word: "español, año, calle, lluvia", meaningAr: "إسباني، سنة، شارع، مطر" },
        { grapheme: "J & Z & R/RR", ipa: "x / θ~s / ɾ~r", approxAr: "خ / ث أو س / ر مفردة أو مكررة", word: "jardín, zapato, pero / perro", meaningAr: "حديقة، حذاء، لكن / كلب" },
      ],
      wrong: { wrong: "الخلط بين pero (لكن) وperro (كلب)", right: "r واحدة نبرة سريعة، rr اهتزاز واضح", whyAr: "الاهتزاز بين r وrr يغيّر معنى الكلمة فوراً في عشرات الأزواج." },
    },
    vowelMatrix: {
      summaryAr: "ثبات الصوائت الخمسة دون اختزال إلى شوا وتكوّن المدغومات الصائتية (ai, ei, oi, ua).",
      items: [
        { grapheme: "صائت نقي غير مختزل", ipa: "a, e, i, o, u", approxAr: "كل حرف صائت يأخذ قيمته الكاملة دوماً", word: "banana (/baˈnana/), teléfono", meaningAr: "موز، هاتف", noteAr: "تجنب تحويل a الأولى إلى شوا 'بنانا' بالإنجليزية" },
        { grapheme: "Diptongos (ie, ue, ai)", ipa: "je / we / aj", approxAr: "مزيج سريع بمقطع واحد", word: "tierra, bueno, aire", meaningAr: "أرض، جيد، هواء" },
      ],
      wrong: { wrong: "اختزال o/a غير المنبورتين إلى شوا /ə/", right: "نطق /o/ و/a/ واضحتين في كل المقاطع", whyAr: "الاختزال الإنجليزي يفسد موسيقى الإسبانية المقطعية الواضحة." },
    },
    positionalConsonants: {
      summaryAr: "ليونة B/D/G بين الحركات إلى [β, ð, ɣ] وتغير C وG حسب الصائت التالي.",
      items: [
        { grapheme: "D بين حركتين ونهاية", ipa: "ð", approxAr: "ذال لينة بدل الدال القوية", word: "todo (/ˈtoðo/), ciudad", meaningAr: "كل، مدينة" },
        { grapheme: "G (ca/go/gu vs ge/gi)", ipa: "ɡ / x", approxAr: "ج قاهرية vs خ قبل e, i", word: "gato / gente, guitarra (u صامتة)", meaningAr: "قطة / ناس، غيتار" },
      ],
      wrong: { wrong: "نطق U في guerra وguitarra", right: "حرف u بعد g وقبل e/i صامت تماماً: /ˈɡe.ra/", whyAr: "لا تنطق u بعد g أو q إلا إذا حملت نقطتين مثل pingüino (ü)." },
    },
    clusters: {
      summaryAr: "بداية الكلمات الإسبانية بـ E قبل s-الساكنة (España) والتقاء السواكن النقي.",
      items: [
        { grapheme: "es + C (No initial sp/st)", ipa: "es.p / es.t", approxAr: "الإسبانية تضع e صريحة قبل s+ساكن", word: "España, estudiante, especial", meaningAr: "إسبانيا، طالب، خاص" },
        { grapheme: "br, cl, dr, fl, pr, tr", ipa: "bɾ / kl / pɾ", approxAr: "التقاء خفيف بدون همزة", word: "brazo, claro, trabajo", meaningAr: "ذراع، واضح، عمل" },
      ],
      wrong: { wrong: "تشديد الـ e أو R كالإنجليزية المستديرة", right: "R في tr/pr نقرة لسانية أمامية حادة", whyAr: "الراء الإنجليزية الملتفة تُظهر لكنة أجنبية واضحة في الإسبانية." },
    },
    syllablesSilent: {
      summaryAr: "H الصامتة مطلقاً وتقطيع المقاطع بين المتجاورات (Hiato vs Diptongo).",
      items: [
        { grapheme: "La H muda", ipa: "∅", approxAr: "صامتة دائماً أول الكلمة ووسطها", word: "hola, alcohol, ahora", meaningAr: "أهلاً، كحول، الآن" },
        { grapheme: "Hiato con tilde", ipa: "ˈi.a / ˈu.a", approxAr: "الشدة تفصل الصائت الضعيف إلى مقطع مستقل", word: "país (/paˈis/), día (/ˈdi.a/)", meaningAr: "بلد، يوم" },
      ],
      wrong: { wrong: "نطق h كهاء في hola أو ahora", right: "/ˈo.la/, /aˈo.ɾa/", whyAr: "H في الإسبانية صامتة تماماً (عدا چ في ch أو بعض الدخيل)." },
    },
    suffixStress: {
      summaryAr: "قانون النبر الصارم حسب آخر حرف وتحول موضع النبر في الجمع.",
      items: [
        { grapheme: "ينتهي بصائت أو n / s", ipa: "...ˈσ.σ", approxAr: "النبر على المقطع قبل الأخير", word: "CA-sa, ha-BLAN, es-tu-DIAN-tes", meaningAr: "بيت، يتكلمون، طلاب" },
        { grapheme: "ينتهي بساكن آخر", ipa: "...σ.ˈσ", approxAr: "النبر على المقطع الأخير", word: "ha-BLAR, ciu-DAD, re-LOJ", meaningAr: "يتكلم، مدينة، ساعة" },
        { grapheme: "حالات Tilde والجمع", ipa: "ˈ...", approxAr: "الشدة تفرض موضعها وتُزال/تُضاف في الجمع", word: "examen → exá-me-nes / can-CIÓN → can-cio-nes", meaningAr: "امتحان ← امتحانات / أغنية" },
      ],
      wrong: { wrong: "إبقاء الشدة فوق canciones أو إهمالها في exámenes", right: "حافظ على المقطع المنبور نفسه وأعد حساب قاعدة آخر حرف", whyAr: "من أذكى قواعد الإملاء والنطق في العالم: القاعدة 100% مضطردة بلا شواذ!" },
    },
    connectedSpeech: {
      summaryAr: "دمج الصائتين المتجاورين عبر الكلمات (Sinalefa) لإبقاء السرعة الإسبانية المتدفقة.",
      items: [
        { grapheme: "Sinalefa (V + V → 1 beat)", ipa: "‿", approxAr: "اندماج صائت نهاية الكلمة ببداية التالية في ضربة واحدة", word: "la amiga → laa-miga / de oro → deo-ro", meaningAr: "الصديقة / من ذهب" },
        { grapheme: "Same-Consonant Fusion", ipa: "C‿C → C", approxAr: "تُدغم الـ s المتجاورتان والـ n", word: "las sillas → la-sillas", meaningAr: "الكراسي" },
      ],
      wrong: { wrong: "الوقف بهمزات عند كل صائت في la otra esquina", right: "تدفق واحد متصل: lao-traes-quina", whyAr: "Sinalefa هي سر سرعة الإسبانية السماعية وترابطها." },
    },
    intonation: {
      summaryAr: "اختلاف النغمة بين جملة الخبر وأسئلة نعم/لا وأسئلة الكلمات الاستفهامية.",
      items: [
        { grapheme: "Sí / No Rising ↗", ipa: "↗", approxAr: "صعود واضح في النهاية للتمييز", word: "¿Hablas español? ↗", meaningAr: "هل تتكلم الإسبانية؟" },
        { grapheme: "Qué / Dónde Falling ↘", ipa: "↘", approxAr: "بدء مرتفع ثم هبوط في النهاية", word: "¿Dónde vives? ↘", meaningAr: "أين تسكن؟" },
      ],
      wrong: { wrong: "عدم استخدام نغمة صاعدة في سؤال نعم/لا", right: "بما أن الترتيب النحوي قد يطابق الخبر، التنغيم الصاعد هو علامة السؤال الوحيدة", whyAr: "مثال: Hablas español. (خبر) vs ¿Hablas español? (سؤال بالصعود فقط)." },
    },
    exceptionsLoanwords: {
      summaryAr: "أسماء الأعلام المكسيكية X، الدخيل من الإنجليزية، والكلمات اليونانية مثل psicólogo.",
      items: [
        { grapheme: "X = /x/, /s/, /ks/", ipa: "x / s / ks", approxAr: "تُنطق خ في أسماء مكسيكية، وks في المتوسط", word: "México (/ˈmexiko/), xilófono (/s/), examen (/ks/)", meaningAr: "المكسيك، إكسيلوفون، امتحان" },
        { grapheme: "ps- / mn- / gn-", ipa: "s~ps", approxAr: "يجوز إسقاط p في النطق الدارج", word: "psicólogo (/siˈkoloɣo/), neumático", meaningAr: "عالم نفس، إطار" },
      ],
      wrong: { wrong: "نطق México بالـ ks", right: "/ˈmexiko/ بالخاء في النطق الإسباني الصحيح", whyAr: "الاحتفاظ بصوت /x/ في México وOaxaca قاعدة ثقافية ولغوية ثابتة." },
    },
  },

  de: {
    lang: "de",
    nameAr: "الألمانية",
    nativeName: "Deutsch",
    scriptNameAr: "الأبجدية الألمانية + Ä, Ö, Ü, ß",
    alphabetPart1: {
      summaryAr: "النصف الأول A–M مع أهمية Ch بعد الحركات، وH المدّية الصامتة.",
      items: [
        { grapheme: "A–H", ipa: "aː / b / ts / d / eː / f / ɡ / h", approxAr: "آ / ب / تس (C وحدها غالباً) / د / إيه / ف / ج قاهرية / هـ", word: "Apfel, Brot, Café, Danke, Haus", meaningAr: "تفاح، خبز، مقهى، شكراً، بيت" },
        { grapheme: "I–M & J (/j/)", ipa: "iː / j / k / l / m", approxAr: "إي / ي (حرف J ياء دائماً!) / ك / ل / م", word: "ich, ja (/jaː/), Kaffee, Lampe, Mann", meaningAr: "أنا، نعم، قهوة، مصباح، رجل" },
      ],
      wrong: { wrong: "نطق J كالجيم الإنجليزية في ja وJahr", right: "/jaː/, /jaːɐ̯/ بصوت الياء الخالصة دوماً", whyAr: "كل J ألمانية خالصة تُنطق /j/ مثل Y في Yes." },
    },
    alphabetPart2: {
      summaryAr: "الحروف N–Z بما فيها V كفاء، W كـ V الإنجليزية، Z كـ ts، والأملوت وß.",
      items: [
        { grapheme: "V vs W vs Z", ipa: "f / v / ts", approxAr: "V=ف، W=ڤـ باهتزاز، Z=تس دائماً", word: "Vater (/f/), Wasser (/v/), Zeit (/ts/)", meaningAr: "أب، ماء، وقت" },
        { grapheme: "Ä, Ö, Ü, ß", ipa: "ɛː / øː / yː / s", approxAr: "حروف الإمالة + إس حادة", word: "Mädchen, schön, über, Straße", meaningAr: "فتاة، جميل، فوق، شارع" },
      ],
      wrong: { wrong: "نطق Z مثل /z/ في Zeit وZug", right: "/tsaɪt/, /tsuːk/ بـ ts واضحة", whyAr: "الصوت /z/ يُكتب S قبل الصوائت مثل Sonne، أما Z فهي دائماً /ts/." },
    },
    vowelMatrix: {
      summaryAr: "الفرق الجوهري بين الصوائت الطويلة والقصيرة والأملوتات المضمومة.",
      items: [
        { grapheme: "طويل vs قصير (ie/h vs CC)", ipa: "aː~a / iː~ɪ / oː~ɔ", approxAr: "ممدود أمام ساكن واحد أو h، خاطف أمام ساكنين", word: "Staat / Stadt — Miete / Mitte", meaningAr: "دولة / مدينة — إيجار / وسط" },
        { grapheme: "ö vs ü", ipa: "øː~œ / yː~ʏ", approxAr: "إي مع ضم الشفتين vs إيه مع ضم الشفتين", word: "hören / Tür / kühl", meaningAr: "يسمع / باب / بارد" },
      ],
      wrong: { wrong: "نطق ü مثل u في über أو Tür", right: "إبقاء اللسان للأمام كـ i مع تدوير الشفتين بقوة", whyAr: "تحويل ü لـ u يخلط كلمات أساسية مثل müssen/Musen وfür/fuhr." },
    },
    positionalConsonants: {
      summaryAr: "تصلب الساكن النهائي (Auslautverhärtung)، نطق S أولاً (/z/ vs /ʃ/)، و-ig النهائية.",
      items: [
        { grapheme: "b, d, g في النهاية", ipa: "p / t / k", approxAr: "تنقلب مهموسة آخر الكلمة والمقطع", word: "ab (/ap/), Hund (/hʊnt/), Tag (/taːk/)", meaningAr: "من، كلب، يوم" },
        { grapheme: "sp-, st- أول المقطع", ipa: "ʃp / ʃt", approxAr: "تُنطق شـب، شـت في بداية الجذر", word: "Sport (/ʃpɔʁt/), Straße (/ˈʃtʁaːsə/)", meaningAr: "رياضة، شارع" },
        { grapheme: "-ig النهائية", ipa: "ɪç", approxAr: "تُنطق إيش الخفيفة", word: "richtig, zwanzig, König", meaningAr: "صحيح، عشرون، ملك" },
      ],
      wrong: { wrong: "نطق Hund بـ d أو Sport بالسين", right: "Hund تنتهي بتاء /t/، وSport تبدأ بشين /ʃp/", whyAr: "انقلاب s قبل p/t أول المقطع وتصلب آخر السواكن قانونان صارمان في الألمانية." },
    },
    clusters: {
      summaryAr: "التجمعات الألمانية المعقدة (pf, chs, sch, tsch, spr, str) بلا تقطيع.",
      items: [
        { grapheme: "pf / tsch / chs", ipa: "pf / tʃ / ks", approxAr: "بفـ متلاحمة / تش / كس", word: "Pferd, Deutsch, sechs (/zɛks/)", meaningAr: "حصان، ألماني، ستة" },
        { grapheme: "spr- / str-", ipa: "ʃpʁ / ʃtʁ", approxAr: "شبر / شتر متصلة", word: "sprechen, Strom", meaningAr: "يتكلم، تيار" },
      ],
      wrong: { wrong: "نطق ch في sechs أو Fuchs كـ /x/", right: "توليفة chs تنطق /ks/ ما لم تفصلها نهاية كلمة", whyAr: "sechs = /zɛks/ لكن sechzig = /ˈzɛçtsɪç/ بدون S ملامسة." },
    },
    syllablesSilent: {
      summaryAr: "Dehnungs-h الصامتة، الحروف المضاعفة التي تقصر الحركة فقط، وتثبيت المقطع الأول.",
      items: [
        { grapheme: "Dehnungs-h (Silent H)", ipa: "ː", approxAr: "H وسط الكلمة تُمطّ الصائت ولا تُنطق", word: "gehen (/ˈɡeːən/), wohnen, Jahr", meaningAr: "يذهب، يسكن، سنة" },
        { grapheme: "Geminate Letters", ipa: "C واحد فقط", approxAr: "علامة لقصر الصائت السابق لا لتشديد الساكن", word: "Sommer, Tasse, kommen", meaningAr: "صيف، كوب، يأتي" },
      ],
      wrong: { wrong: "نطق هـ واضحة وسط fahren أو wohnen", right: "تختفي الهاء وتُمطّ الحركة /ˈfaːʁən/", whyAr: "الهاء بعد صائت وقبل l, m, n, r تُعد علامة مد فقط." },
    },
    suffixStress: {
      summaryAr: "البادئات المنفصلة المنبورة مقابل البادئات المتصلة غير المنبورة، ولاحقة -ieren.",
      items: [
        { grapheme: "Separable vs Inseparable", ipa: "ˈpre- / unˈ...", approxAr: "an-, auf-, aus- تُنبر؛ be-, er-, ver- لا تُنبر", word: "AUFstehen vs verSTEHen", meaningAr: "ينهض vs يفهم" },
        { grapheme: "-ieren / -tion", ipa: "ˈiːʁən / ˈtsjoːn", approxAr: "النبر ينتقل للنهاية في الأفعال الدخيلة", word: "stuDIEren, inforMIEren, NaTION", meaningAr: "يدرس، يعلم، أمة" },
      ],
      wrong: { wrong: "نبر ver- في verstehen", right: "ver-STE-hen لأن be-, emp-, ent-, er-, ge-, miss-, ver-, zer- لا تُنبر أبداً", whyAr: "موضع النبر يفرق بين ترجمة übersetzen (يعبر — نبر الأول) وübersetzen (يترجم — نبر الجذر)." },
    },
    connectedSpeech: {
      summaryAr: "إسقاط e وإدماج النهاية -en مع الساكن السابق، وتحول -er الأخيرة إلى [ɐ].",
      items: [
        { grapheme: "-er النهائية → [ɐ]", ipa: "ɐ", approxAr: "فتحة مائلة للأه بدلاً من الرّاء", word: "Vater (/ˈfaːtɐ/), besser, Zimmer", meaningAr: "أب، أفضل، غرفة" },
        { grapheme: "Syllabic -en", ipa: "bm̩ / dn̩ / ɡŋ̩", approxAr: "اندماج النون بالساكن مباشرة", word: "haben (/ˈhaːbm̩/), gehen (/ˈɡeːn/)", meaningAr: "يملك، يذهب" },
      ],
      wrong: { wrong: "دحرجة راء قوية في آخر Vater/Wasser", right: "/ˈfaːtɐ/ بصوت صائت خفيف مفتوح", whyAr: "اختزال -er إلى [ɐ] يجعل نطقك ألمانياً سلساً من الدرجة الأولى." },
    },
    intonation: {
      summaryAr: "تأكيد حروف النفي والتركيز والتنغيم في أسئلة الاستفسار المهذب.",
      items: [
        { grapheme: "Focus & Modal Accent", ipa: "ˈ", approxAr: "الضغط النغمي على أداة التركيز أو الصفة", word: "Ich komme HEUte, nicht morgen.", meaningAr: "سآتي اليوم، لا غداً." },
        { grapheme: "Frage vs Aussage", ipa: "↗ / ↘", approxAr: "صعود في سؤال نعم/لا وهبوط في سؤال W", word: "Kommst du mit? ↗ / Wann kommst du? ↘", meaningAr: "هل تأتي معنا؟ / متى تأتي؟" },
      ],
      wrong: { wrong: "تشتيت الهمزة في الجملة الألمانية", right: "لا تربط بين آخر ساكن وأول صائت كما بالفرنسية، بل أبقِ همزة خفيفة (/ʔ/)", whyAr: "الوقفة الحنجرية /ʔ/ تحفظ حدود الكلمات الألمانية مثل Ver-ein أو be-arbeiten." },
    },
    exceptionsLoanwords: {
      summaryAr: "الدخيل الفرنسي والإنجليزي في الألمانية مع الحفاظ على أصواته الأصلية.",
      items: [
        { grapheme: "French Loanwords", ipa: "ʒ / ɑ̃ / ʃ", approxAr: "احتفاظ بنغمة ونطق فرنسي تقريبي", word: "Garage (/ɡaˈʁaːʒə/), Restaurant, Ingenieur", meaningAr: "مرآب، مطعم، مهندس" },
        { grapheme: "Chaos / Charakter / Chef", ipa: "k~ʃ", approxAr: "ch أحياناً كـ k في الكلمات اليونانية", word: "Chaos (/k/), Christ (/k/), Chef (/ʃ/)", meaningAr: "فوضى، مسيح، مدير" },
      ],
      wrong: { wrong: "نطق ch في Chaos أو Charakter كـ /x/", right: "/ˈkaːɔs/, /kaˈʁaktɐ/ بصوت الكاف", whyAr: "في الكلمات اليونانية قبل a/o/r/l تُنطق Ch كـ /k/." },
    },
  },

  it: {
    lang: "it",
    nameAr: "الإيطالية",
    nativeName: "Italiano",
    scriptNameAr: "الأبجدية الإيطالية",
    alphabetPart1: {
      summaryAr: "الحروف الإيطالية الأساسية وتناسقها السماعي الكامل مع حركتي E وO والصوت اللين لـ C وG.",
      items: [
        { grapheme: "C + i/e vs h", ipa: "tʃ / k", approxAr: "تش (ciao) vs ك مع ch (chiave)", word: "ciao, cena / che, chi", meaningAr: "أهلاً، عشاء / ماذا، من" },
        { grapheme: "G + i/e vs h", ipa: "dʒ / ɡ", approxAr: "ج معطشة vs ج قاهرية مع gh", word: "giorno, gelato / ghiaccio", meaningAr: "يوم، مثلجات / جليد" },
      ],
      wrong: { wrong: "نطق ch في spaghetti أو chiave كـ /tʃ/", right: "/spaˈɡɛt.ti/, /ˈkja.ve/ بوجود الـ h التي تُبقي الصوت قاسياً", whyAr: "حرف h في الإيطالية لا يُنطق وحده لكنه يقلب c/g بعد e/i إلى صوت صلب!" },
    },
    alphabetPart2: {
      summaryAr: "الأحرف النادرة والمميزة: GL، GN، SC، QU، Z المزدوجة، وH الصامتة.",
      items: [
        { grapheme: "GLI & GN", ipa: "ʎʎ / ɲɲ", approxAr: "ل يائية لينة / ن يائية", word: "famiglia, figlio / bagno, gnocchi", meaningAr: "عائلة، ابن / حمام، نوكي" },
        { grapheme: "SC + e/i vs a/o/u", ipa: "ʃ / sk", approxAr: "ش vs سك", word: "pesce, sci / scuola", meaningAr: "سمك، تزلج / مدرسة" },
        { grapheme: "Z (/ts/ vs /dz/)", ipa: "ts / dz", approxAr: "تس أو دز", word: "pizza (/ˈpit.tsa/), zero (/ˈdzɛ.ro/)", meaningAr: "بيتزا، صفر" },
      ],
      wrong: { wrong: "نطق g في famiglia أو bagno صريحة /ɡ/", right: "تندمج الـ g مع l/n في صوت لين واحد، وصائت واحد", whyAr: "صوت /ʎ/ و/ɲ/ دائم التشديد تلقائياً بين حركتين في الإيطالية." },
    },
    vowelMatrix: {
      summaryAr: "نظام الصوائت السبعة الإيطالية مع التفريق السمعي بين E/O المفتوحة والمغلقة.",
      items: [
        { grapheme: "/e/ vs /ɛ/", ipa: "e / ɛ", approxAr: "إيه مغلقة vs إيه مفتوحة", word: "pesca (/e/ صيد) vs pesca (/ɛ/ خوخة)", meaningAr: "صيد سمك vs خوخة" },
        { grapheme: "/o/ vs /ɔ/", ipa: "o / ɔ", approxAr: "أو مغلقة vs أو مفتوحة", word: "botte (/o/ برميل) vs botte (/ɔ/ ضربات)", meaningAr: "برميل vs ضرب" },
      ],
      wrong: { wrong: "إغفال نقاء الصوائت السبع أو خفضها لشوا", right: "الصائت الإيطالي الأخير لا يُختزل أبداً وهو يحمل علامة الجمع والمذكر/المؤنث", whyAr: "التمييز بين libro وlibri أو casa وcase يتطلب نطق الصائت النهائي بوضوح." },
    },
    positionalConsonants: {
      summaryAr: "التمييز الواضح بين الساكن المفرد والمضعّف (Doppie) الذي يغير معنى الكلمة كالشدة العربية.",
      items: [
        { grapheme: "Single vs Doppie", ipa: "C vs Cː", approxAr: "حرف واحد قصير vs شدة حقيقية ممسوكة", word: "pala (مجرفة) / palla (كرة)", meaningAr: "مجرفة / كرة", contrastWord: "caro / carro", contrastMeaningAr: "غالي / عربة" },
        { grapheme: "anno vs ano / note vs notte", ipa: "n~nː / t~tː", approxAr: "شدة أساسية تُغيّر المعنى بالكامل", word: "nonno (جد) vs nono (تاسع)", meaningAr: "جد vs تاسع" },
      ],
      wrong: { wrong: "إسقاط التشديد عن doppio أو pizza أو cappuccino", right: "أمسك الساكن المضعف وقفة زمنية واضحة مثل الشدة العربية تماماً", whyAr: "المتحدث العربي متفوق طبيعياً هنا لأن التشديد يطابق الشدة العربية!" },
    },
    clusters: {
      summaryAr: "تجمعات s impura (sp, st, sb, sd, sg) والتفريق بين z وs قبل المجهور.",
      items: [
        { grapheme: "S + Voiced (sb, sd, sg, sv)", ipa: "zb / zd / zɡ / zv", approxAr: "S تصير Z مهموسة/مجهورة قبل b,d,g,l,m,n,r,v", word: "sbaglio (/ˈzbaʎ.ʎo/), sveglia", meaningAr: "خطأ، منبه" },
        { grapheme: "str- / spr-", ipa: "stɾ / spɾ", approxAr: "التقاء متصل نقي", word: "strada, primavera", meaningAr: "شارع، ربيع" },
      ],
      wrong: { wrong: "نطق s في sbaglio أو sveglia كالسين الخالصة", right: "/ˈzbaʎ.ʎo/ بصوت الزاي", whyAr: "السين قبل السواكن المجهورة تتجاهر تلقائياً إلى /z/." },
    },
    syllablesSilent: {
      summaryAr: "H الصامتة تماماً ودور I الحامية للصوت اللين دون نطقها (Cia/Gia/Scia).",
      items: [
        { grapheme: "Silent H in ho/hai/ha/hanno", ipa: "∅", approxAr: "h في الفعل avere للتمييز الخطي فقط", word: "ho (/ɔ/), hai (/ai/), ha (/a/)", meaningAr: "أملك، تملك، يملك" },
        { grapheme: "Orthographic Silent I", ipa: "∅", approxAr: "تفتح صوت تش/ج/ش ولا تُنطق مستقلة", word: "ciao (/ˈtʃao/), giorno (/ˈdʒorno/), scienza", meaningAr: "مرحباً، يوم، علم" },
      ],
      wrong: { wrong: "نطق i واضحة منفصلة في ciao (تشي-آو)", right: "/ˈtʃao/ بمقطع واحد", whyAr: "الحرف i بعد c/g/sc وقبل a/o/u مجرّد علامة تلين للحرف السابق." },
    },
    suffixStress: {
      summaryAr: "خريطة النبر الإيطالي: الكلمات Piane (قبل الأخيرة) مقابل Sdrucciole (الثالثة من الآخر) والشدة الإجبارية.",
      items: [
        { grapheme: "Parole Piane (80%)", ipa: "...ˈσ.σ", approxAr: "المقطع قبل الأخير منبور غالباً", word: "ca-MI-cia, par-LA-re, i-ta-LIA-no", meaningAr: "قميص، يتكلم، إيطالي" },
        { grapheme: "Parole Sdrucciole", ipa: "...ˈσ.σ.σ", approxAr: "نبر المقطع الثالث من الآخر دون علامة", word: "TE-le-fo-no, TA-vo-lo, MA-cchina", meaningAr: "هاتف، طاولة، سيارة" },
        { grapheme: "Parole Tronche (علامة إجبارية)", ipa: "...ˈà", approxAr: "الشدة آخر الكلمة توجب علامة نطق", word: "cit-TÀ, caf-FÈ, per-CHÉ", meaningAr: "مدينة، قهوة، لماذا" },
      ],
      wrong: { wrong: "نبر المقطع قبل الأخير في telefono (teleFOno)", right: "te-LE-fo-no؛ انتبه للأفعال بالجمع -ano: PAR-lano لا parLAno", whyAr: "نهاية الجمع لأفعال -are مثل parLano خطأ شائع جداً؛ النبر يعود على المقطع الجذري: PAR-la-no." },
    },
    connectedSpeech: {
      summaryAr: "التشديد العابر للكلمات (Raddoppiamento Fonosintattico) والسقوط الصائتي (Elisione).",
      items: [
        { grapheme: "Raddoppiamento", ipa: "ˈV + C → Cː", approxAr: "بعد الكلمات القصيرة المنبورة (a, e, è, che, più) يتضاعف أول ساكن يليها", word: "a casa → a ccasa / che fai → che ffai", meaningAr: "في البيت / ماذا تفعل" },
        { grapheme: "Elisione (l' / un')", ipa: "‿", approxAr: "حذف صائت الأداة بالوصل", word: "l'amico, un'ora", meaningAr: "الصديق، ساعة" },
      ],
      wrong: { wrong: "التوقف وفصل a وcasa في الكلام الإيطالي السريع", right: "وصل متصل مع تشديد خفيف على الصوت الأول", whyAr: "Raddoppiamento هي العلامة الفارقة للنطق الإيطالي القياسي الأصيل." },
    },
    intonation: {
      summaryAr: "الموسيقى اللحنية الإيطالية وارتفاع النبرة الدافئة للأسئلة دون تغيير ترتيب الجملة.",
      items: [
        { grapheme: "Domanda Sì/No ↗", ipa: "↗", approxAr: "موجة لحنية صاعدة في ختام السؤال", word: "Vieni anche tu? ↗", meaningAr: "هل تأتي أنت أيضاً؟" },
        { grapheme: "Esclamazione", ipa: "↗↘", approxAr: "توسيع المدى النغمي للتعجب الإيجابي", word: "Che bello! Ma dai!", meaningAr: "ما أجمله! معقولة!" },
      ],
      wrong: { wrong: "أداء الجملة بنبرة آلية مستوية", right: "السماح للنغمة بالصعود والهبوط بوضوح مع تطويل المقطع المنبور", whyAr: "في الإيطالية، الصائت المنبور في مقطع مفتوح يطول زمنه فيعطيها موسيقاها الشهيرة." },
    },
    exceptionsLoanwords: {
      summaryAr: "التمييز بين è وe، الأسماء الدخيلة المنتهية بساكن، وتصريف الكلمات الإنجليزية.",
      items: [
        { grapheme: "Accent Marks Distinction", ipa: "ɛ / e", approxAr: "التشديد يفرق كلمات متطابقة", word: "è (يكون) vs e (و) — sì vs si — dà vs da", meaningAr: "يكون vs و — نعم vs ضمير — يعطي vs من" },
        { grapheme: "Unadapted Loanwords", ipa: "C-final", approxAr: "لا تُجمع وتحتفظ بنطق قريب من الأصل", word: "il bar / i bar, lo sport, il film", meaningAr: "المقهى، الرياضة، الفيلم" },
      ],
      wrong: { wrong: "نسيان مد الصائت الأخير عند وجود التشديد على è/città", right: "المقطع المختوم بالشدة يُنطق قصيراً قاطعاً مع تشديد ما بعده", whyAr: "الإملاء الإيطالي يميز حتى الآن الحرف الصائت المنفرد بالشدة كفعل الكينونة è." },
    },
  },

  pt: {
    lang: "pt",
    nameAr: "البرتغالية",
    nativeName: "Português",
    scriptNameAr: "الأبجدية البرتغالية",
    alphabetPart1: {
      summaryAr: "الأبجدية البرتغالية A–M بما فيها Â/Ã/Á وÇ اللينة والصائتات الأنفية.",
      items: [
        { grapheme: "C / Ç & G", ipa: "k~s / ɡ~ʒ", approxAr: "ç دائماً س؛ g قبل e/i تُنطق ج ناعمة /ʒ/ كالفرنسية", word: "coração, gente, gato", meaningAr: "قلب، ناس، قطة" },
        { grapheme: "LH / NH / CH", ipa: "ʎ / ɲ / ʃ", approxAr: "ل يائية / ن يائية / ش (بلا ت!)", word: "filho, manhã, chuva (/ˈʃuvɐ/)", meaningAr: "ابن، صباح، مطر" },
      ],
      wrong: { wrong: "نطق ch كـ /tʃ/ الإسبانية في chuva أو chocolate", right: "CH بالبرتغالية تُنطق /ʃ/ (شين) مثل الفرنسية!", whyAr: "هذه من أكبر المفاجآت لمتعلمي الإسبانية عند الانتقال للبرتغالية." },
    },
    alphabetPart2: {
      summaryAr: "الحروف N–Z مع R القوية والضاربة، وS النهائية بين البرازيل والبرتغال، وX المتعددة.",
      items: [
        { grapheme: "R & RR", ipa: "h~x / ɾ", approxAr: "R أول الكلمة أو RR تُنطق كالهاء أو الخاء الناعمة في البرازيل!", word: "rato (/ˈhatu/), carro, caro (/ˈkaɾu/)", meaningAr: "فأر، سيارة، غالي" },
        { grapheme: "S آخر المقطع (PT-BR vs PT-PT)", ipa: "s~z / ʃ~ʒ", approxAr: "في البرازيل س/ز، وفي البرتغال ش/چ", word: "casas, dois", meaningAr: "بيوت، اثنان" },
      ],
      wrong: { wrong: "نطق R في Rio de Janeiro كراء مدحرجة", right: "/ˈhi.u dʒi ʒaˈnejɾu/ بنغمة حلقية ناعمة في البرازيل", whyAr: "r أول الكلمة وrr وسطها لا تدحرج في البرازيل القياسية بل تخرج هاءً/غيناً خفيفة." },
    },
    vowelMatrix: {
      summaryAr: "الأحرف الأنفية بالمدة (~) واختزال الصائت الأخير (e→i, o→u) في البرازيل.",
      items: [
        { grapheme: "Nasal ã / ão / õe", ipa: "ɐ̃ / ɐ̃w̃ / õj̃", approxAr: "نغمة أنفية بالمدة التيلدية", word: "irmã, pão, coração, corações", meaningAr: "أخت، خبز، قلب، قلوب" },
        { grapheme: "Final O & E Reduction", ipa: "o→u / e→i", approxAr: "O الأخيرة تصبح /u/ وE تصبح /i/ بالبرازيل", word: "tudo (/ˈtudu/), leite (/ˈlejtʃi/)", meaningAr: "كل شيء، حليب" },
      ],
      wrong: { wrong: "نطق final -o و-e كالإسبانية في Brazilians", right: "amigo (/aˈmiɡu/), telefone (/teleˈfoni/)", whyAr: "انغلاق الصوائت الأخيرة هو ما يعطي البرتغالية البرازيلية إيقاعها الغنائي المميز." },
    },
    positionalConsonants: {
      summaryAr: "تعطيش D وT قبل /i/ (dʒi / tʃi) وتحول L النهائية إلى /w/ في البرازيل.",
      items: [
        { grapheme: "DI / TI & Final DE/TE", ipa: "dʒi / tʃi", approxAr: "تحول د/ت إلى ج/تش قبل ي", word: "dia (/ˈdʒiɐ/), tia (/ˈtʃiɐ/), cidade (/siˈdadʒi/)", meaningAr: "يوم، خالة، مدينة" },
        { grapheme: "Final L → /w/", ipa: "w", approxAr: "تتحول L آخر المقطع إلى واو!", word: "Brasil (/bɾaˈziw/), sol (/sɔw/), futebol", meaningAr: "البرازيل، شمس، كرة قدم" },
      ],
      wrong: { wrong: "نطق L صلبة في Brasil أو hotel بالبرازيل", right: "/bɾaˈziw/, /oˈtɛw/ بصوت /w/ واضح", whyAr: "انقلاب L آخر المقطع إلى /w/ يطبع اللكنة البرازيلية فوراً." },
    },
    clusters: {
      summaryAr: "تجنب إقحام الصائت على الساكن العاري، وحالة إدخال /i/ خفيفة في الكلمات مثل pneu/psicólogo.",
      items: [
        { grapheme: "S-clusters + E", ipa: "is.p / is.t", approxAr: "تسبقها e/i خفيفة جداً", word: "escola, estação, esporte", meaningAr: "مدرسة، محطة، رياضة" },
        { grapheme: "Epenthesis in pt, ps, dv", ipa: "pⁱ / dʒi", approxAr: "البرازيليون يُدخلون /i/ رفيعة في التجمعات غير المألوفة", word: "advogado (adʲvogado), pneu, internet", meaningAr: "محامٍ، إطار، إنترنت" },
      ],
      wrong: { wrong: "نطق D منفصلة ثقيلة في advogado", right: "استعمال /dʒi/ رفيعة سريعة كأهل البرازيل", whyAr: "فهم هذه الظاهرة يفسر سر سماعك لكلمات مثل 'إنتيرنيتشي' في البرازيل." },
    },
    syllablesSilent: {
      summaryAr: "حروف H الصامتة، وU بعد G/Q قبل e/i، والتفريق بين الحركات المفتوحة والمغلقة.",
      items: [
        { grapheme: "Silent H & GU/QU", ipa: "∅ / ɡ / k", approxAr: "H صامتة دوماً؛ U صامتة بعد q/g قبل e, i", word: "hora, guerra, queijo (/ˈkejʒu/)", meaningAr: "ساعة، حرب، جبن" },
        { grapheme: "Acento Agudo vs Circunflexo", ipa: "ɛ~ɔ vs e~o", approxAr: "الشولة الحادة تفتح الصائت (é)، القبعة تغلقه (ê)", word: "avó (جدة مفتوحة) vs avô (جد مغلقة)", meaningAr: "جدة / جد" },
      ],
      wrong: { wrong: "الخلط بين avó وavô في النطق", right: "/aˈvɔ/ مفتوحة للأنثى، /aˈvo/ مغلقة للمذكر", whyAr: "الشكل الخطي على الحرف يدل مباشرة على فتحة الفم." },
    },
    suffixStress: {
      summaryAr: "مواضع النبر: الكلمات المنتهية بـ -i, -u, -r, -l, -z, -ão تُنبر في الآخر ما لم تمنعها علامة.",
      items: [
        { grapheme: "Oxítonas الطبيعي", ipa: "...ˈσ", approxAr: "انتهاء بـ i/u/r/l/z/ão يجذب النبر للآخر", word: "a-QUI, co-mer, Bra-SIL, ir-MÃO", meaningAr: "هنا، يأكل، البرازيل، أخ" },
        { grapheme: "Paroxítonas الطبيعي", ipa: "...ˈσ.σ", approxAr: "انتهاء بـ a/e/o/am/em ينبر قبل الأخير", word: "CA-sa, fa-LAM, jo-VEM", meaningAr: "بيت، يتكلمون، شاب" },
      ],
      wrong: { wrong: "نبر falar على المقطع الأول مثل FAlar", right: "fa-LAR؛ لأن كل المصادر المنتهية بـ -r منبورة في الآخر", whyAr: "معرفة الحروف السبعة الأخيرة (i, u, r, l, z, im, um, ão) تختصر 95% من النبر البرتغالي." },
    },
    connectedSpeech: {
      summaryAr: "تلاقي S كـ /z/ بين الكلمات، وسقوط الصوائت المتطابقة.",
      items: [
        { grapheme: "S + Vowel → /z/", ipa: "z‿V", approxAr: "تنقلب السين زاءً عند الوصل بصائت", word: "os amigos (/uz‿aˈmiɡus/), mais uma (/majˈzumɐ/)", meaningAr: "الأصدقاء، واحدة أخرى" },
        { grapheme: "Para → pra", ipa: "pɾɐ", approxAr: "أشهر اختزال شفهي يومي في البرتغالية", word: "para mim → pra mim / para o → pro", meaningAr: "لي / إلى الـ" },
      ],
      wrong: { wrong: "نطق para بوضوح كامل متكلف في الدردشة", right: "pra وpro هما الشكل المحكي الطبيعي في كل العالم البرتغالي", whyAr: "استعمال pra/pro في السماع والمحادثة يجعلك تفهم الحديث الحقيقي فوراً." },
    },
    intonation: {
      summaryAr: "الموجة النغمية المميزة للبرتغالية في الإقرار، السؤال بنعم/لا، والطلب.",
      items: [
        { grapheme: "Pergunta Sim/Não", ipa: "↗↘", approxAr: "ارتفاع مميز على المقطع المنبور الأخير ثم هبوط أو استمرار", word: "Você vai hoje? ↗", meaningAr: "هل ستذهب اليوم؟" },
        { grapheme: "Resposta Eco", ipa: "↘", approxAr: "تكرار الفعل نفسه بنغمة هابطة بدل نعم فقط", word: "Você gosta? — Gosto! ↘", meaningAr: "هل تحبه؟ — أحبه (نعم)!" },
      ],
      wrong: { wrong: "الاكتفاء بـ Sim وحدها دون تكرار الفعل", right: "إعادة الفعل المصرّف (Vou / Gosto / Tenho) بنبرة مؤكدة", whyAr: "قاعدة الكلام والتنغيم في البرتغالية توجب الإجابة بالفعل." },
    },
    exceptionsLoanwords: {
      summaryAr: "الحالات الأربع لقراءة حرف X (ش، س، ز، كس) ونطق الدخيل.",
      items: [
        { grapheme: "4 Readings of X", ipa: "ʃ / z / ks / s", approxAr: "ش غالباً؛ ز في ex+صائت؛ كس في الدخيل العلمي", word: "abacaxi (/ʃ/), exame (/z/), táxi (/ks/), máximo (/s/)", meaningAr: "أناناس، امتحان، تاكسي، أقصى" },
        { grapheme: "Por que / Porque / Por quê", ipa: "puʁ ke / ˈke", approxAr: "كتابة متقاربة بنبر نهائي عند الوقف", word: "Por quê? (تأخذ شدة في الآخر فقط)", meaningAr: "لماذا؟" },
      ],
      wrong: { wrong: "نطق X في exame كـ /ks/ أو /ʃ/", right: "/eˈzɐmi/ لأن ex+صائت في بداية الكلمة دائماً /z/", whyAr: "إدراك هذه القاعدة يحل مشكلة نطق عشرات الكلمات مثل exemplo, existir, exercício." },
    },
  },
};

export const CORE_GLOBAL_PRON_A: Record<string, PronunciationRule[]> =
  Object.fromEntries(
    Object.entries(PACKS).map(([code, pack]) => [code, buildPronunciationSupplements(pack)]),
  );
