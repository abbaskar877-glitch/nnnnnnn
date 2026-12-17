import {
  buildPronunciationSupplements,
  type PronunciationSupplementPack,
} from "./builder";
import type { PronunciationRule } from "../types";

const PACKS: Record<string, PronunciationSupplementPack> = {
  nl: {
    lang: "nl",
    nameAr: "الهولندية",
    nativeName: "Nederlands",
    scriptNameAr: "الأبجدية الهولندية",
    alphabetPart1: {
      summaryAr: "أحرف الهولندية A–M مع الغين/الخاء الحلقية في G وCh وV المهموسة الخفيفة.",
      items: [
        { grapheme: "G / Ch", ipa: "ɣ~x", approxAr: "خاء/غين حلقية واضحة في شمال هولندا", word: "goed (/ɣut/), gaan, nacht (/nɑxt/)", meaningAr: "جيد، يذهب، ليل" },
        { grapheme: "J & W", ipa: "j / ʋ", approxAr: "J تساوي ياءً دائماً؛ W شفوية أسنانية خفيفة جداً", word: "ja (/jaː/), water (/ˈʋaːtər/)", meaningAr: "نعم، ماء" },
      ],
      wrong: { wrong: "نطق G كـ /ɡ/ قاهرية في goed وgroot", right: "/ɣut/, /ɣroːt/ بصوت الخاء/الغين الهولندية المميزة", whyAr: "الصوت الحلقي في G هو أشهر بصمة لغوية للهولندية." },
    },
    alphabetPart2: {
      summaryAr: "الحروف N–Z بما فيها IJ المركبة، الـ SCH، والفرق بين U وUU وOE.",
      items: [
        { grapheme: "IJ & EI", ipa: "ɛi", approxAr: "كلاهما يُنطق أيْ (مفتوحة مكسورة)", word: "zijn, tijd, trein, klein", meaningAr: "يكون، وقت، قطار، صغير" },
        { grapheme: "SCH (أول vs آخر)", ipa: "sx / s", approxAr: "سخـ أول الكلمة، وs فقط في لاحقة -isch", word: "school (/sxoːl/) vs fantastisch (/fɑnˈtɑstis/)", meaningAr: "مدرسة vs رائع" },
      ],
      wrong: { wrong: "نطق ch في -isch مثل fantastisch", right: "لاحقة -isch تُنطق /is/ فقط بلا خاء ولا شين", whyAr: "شاذ إملائي شائع جداً في الصفات الهولندية (-isch = /is/)." },
    },
    vowelMatrix: {
      summaryAr: "المقاطع المفتوحة مقابل المغلقة في الهولندية: تضعيف الصائت vs تضعيف الساكن.",
      items: [
        { grapheme: "ممدود vs قصير (aa~a, oo~o, ee~e, uu~u)", ipa: "aː~ɑ / oː~ɔ / eː~ɛ / yː~ʏ", approxAr: "حرف واحد مفتوح = طويل؛ ساكنان بعده = قصير", word: "maan / man — boom / bom — vuur / vur", meaningAr: "قمر / رجل — شجرة / قنبلة" },
        { grapheme: "OE (/u/) vs UU (/y/) vs UI (/œy/)", ipa: "u / y / œy", approxAr: "أو صافية vs إيي مضمومة vs أوْي ممالة", word: "boek, muur, huis", meaningAr: "كتاب، حائط، بيت" },
      ],
      wrong: { wrong: "الخلط بين oe وui وeu", right: "boek (/u/)، huis (/œy/)، deur (/øː/)", whyAr: "هذا الثلاثي يحكم التمييز بين مئات الأزواج الأساسية في الهولندية." },
    },
    positionalConsonants: {
      summaryAr: "تصلّب ب، د، ف، ز آخر الكلمة (Final Devoicing) وتغيّر الساكن في المفرد/الجمع.",
      items: [
        { grapheme: "Final b/d → p/t & v/z → f/s", ipa: "p / t / f / s", approxAr: "تقلب مهمة آخر الكلمة ثم تعود للين في الجمع", word: "hond (/hɔnt/) → honden (/hɔndən/) — huis → huizen", meaningAr: "كلب←كلاب — بيت←بيوت" },
      ],
      wrong: { wrong: "نطق d واضحة في rood وgoed وhond", right: "تنطق تاءً آخر الكلمة: /ɣut/, /roːt/, /hɔnt/", whyAr: "لهذا السبب يتبدل حرف f إلى v وs إلى z عند إضافة لاحقة الجمع." },
    },
    clusters: {
      summaryAr: "تجمعات السواكن الثقيلة في الهولندية (schr, str, spr, -cht, -fst) والانزلاق النظيف.",
      items: [
        { grapheme: "schr- / str- / -cht", ipa: "sxr / xt", approxAr: "سخـر متصلة بسلاسة بدون حركة مضافة", word: "schrijven (/ˈsxrɛivən/), straat, licht", meaningAr: "يكتب، شارع، ضوء" },
        { grapheme: "تخفيف اللاحقة -lijk", ipa: "lək", approxAr: "يختفي الجرس وتُلفظ لك سريعة بشوا", word: "eigenlijk, natuurlijk, moeilijk", meaningAr: "في الواقع، بالطبع، صعب" },
      ],
      wrong: { wrong: "قراءة ij في -lijk كـ /ɛik/", right: "/lək/ دائماً في نهاية الكلمات (-lijk)", whyAr: "عكس शब्द lijk (جثة)، اللاحقة -lijk مخففة دائماً." },
    },
    syllablesSilent: {
      summaryAr: "حذف الحرف الصائت الثاني في المقاطع المفتوحة (boom→bomen) وسقوط N في -en النهائية.",
      items: [
        { grapheme: "Open-Syllable Orthography", ipa: "ˈboː.mən", approxAr: "يكفي صائت واحد طويل إذا فتح الساكن التالي المقطع", word: "boom → bo-men / maan → ma-nen / man → man-nen", meaningAr: "تغير الإملاء لحماية نطق الطول والقصر" },
        { grapheme: "Silent Final -n in -en", ipa: "ə", approxAr: "في الكلام القياسي غالباً تسقط نون الجمع والفعل -en", word: "lopen (/ˈloːpə/), werken (/ˈʋɛrkə/)", meaningAr: "يمشي، يعمل" },
      ],
      wrong: { wrong: "إسقاط أو تكلف n قوية في كل فعل -en", right: "تنتهي معظم الأفعال والجموع الهولندية بشوا ناعمة /ə/ في الدارج القياسي", whyAr: "إسقاط N النهائية في -en يُكسبك طابعاً هولندياً أصيلاً في النطق." },
    },
    suffixStress: {
      summaryAr: "البادئات غير المنبورة (be-, ver-, ge-, her-, ont-) والنبر في الكلمات المركبة.",
      items: [
        { grapheme: "Unstressed Prefixes", ipa: "bəˈ... / vərˈ...", approxAr: "البادئات الصرفية تحمل شوا وتترك النبر للجذر", word: "beGRIJPEN, verSTAAN, geBRUIKEN", meaningAr: "يفهم، يفهم، يستخدم" },
      ],
      wrong: { wrong: "نبر ge- أو ver- بفتح حركتها", right: "تُلفظ بشوا خفيفة غير منبورة دائماً", whyAr: "تخفيف البادئات يمنح الجملة الهولندية إيقاعها المتموج الطبيعي." },
    },
    connectedSpeech: {
      summaryAr: "إدغام het→'t، een→'n، وik→'k واندماج T المتبوعة بـ J.",
      items: [
        { grapheme: "Reduced Clitics ('t, 'k, 'n, d'r)", ipa: "ət / k / ən", approxAr: "الاختصارات اليومية المتداولة كتابةً ونطقاً", word: "'t is goed (= het is goed), 'k weet 't niet", meaningAr: "إنه جيد / لا أعلم ذلك" },
        { grapheme: "Diminutive -tje / -pje", ipa: "tʃə / pjə", approxAr: "التصغير الشائع جداً ينطق تشا", word: "kopje, huisje, beetje (/ˈbeːtʃə/)", meaningAr: "فنجان صغير، بيت صغير، قليلاً" },
      ],
      wrong: { wrong: "نطق tje مفككة في beetje أو meisje", right: "نطقها تشـ/شـ ناعمة سريعة بشوا /ə/", whyAr: "أسماء التصغير في الهولندية تدخل كل حديث يومي تقريباً." },
    },
    intonation: {
      summaryAr: "التنغيم الخبري والارتكاز التوكيدي على الكلمات الخبرية والظروف الداعمة (toch, wel, eens).",
      items: [
        { grapheme: "Stressed 'wel' & Modal Particles", ipa: "ˈʋɛl", approxAr: "نبر قوي على wel لتأكيد عكس النفي", word: "Ik ga WEL mee! / Doe toch normaal!", meaningAr: "بلى سأذهب معك! / تصرف بشكل طبيعي!" },
      ],
      wrong: { wrong: "ترجمة wel بحرفية وتمريرها دون نبرة", right: "إبرازها نغمياً لأنها تحمل توكيد الجملة بأكملها", whyAr: "النبرة على الجسيمات الصغيرة wel/toch هي مفتاح المشاعر الهولندية." },
    },
    exceptionsLoanwords: {
      summaryAr: "الحفاظ على النطق الفرنسي والإنجليزي في الدخيل مثل bureau, restaurant, cadeau, chauffeur.",
      items: [
        { grapheme: "French/English Loans", ipa: "oː / ɑ̃ / ʃ", approxAr: "احتفاظ بنطق فرنسي مع تكييف يسير", word: "cadeau (/kaˈdoː/), chauffeur (/ʃoːˈfør/), computer", meaningAr: "هدية، سائق، حاسوب" },
      ],
      wrong: { wrong: "قراءة eau في cadeau أو bureau حرفاً بحرف", right: "تُقرأ /oː/ كما في الفرنسية تماماً", whyAr: "تستخدم الهولندية كلمات فرنسية التهجئة يومياً وتحفظ نطقها." },
    },
  },

  sv: {
    lang: "sv",
    nameAr: "السويدية",
    nativeName: "Svenska",
    scriptNameAr: "الأبجدية السويدية (29 حرفاً مع Å, Ä, Ö)",
    alphabetPart1: {
      summaryAr: "أحرف السويدية A–M مع قاعدة K اللينة قبل الصوائت الأمامية، والصائت Å.",
      items: [
        { grapheme: "Å, Ä, Ö", ipa: "oː / ɛː / øː", approxAr: "آو عميقة / إيه ممالة / إي مضمومة", word: "år (سنة), äta (يأكل), öga (عين)", meaningAr: "سنة، يأكل، عين" },
        { grapheme: "K + e, i, y, ä, ö", ipa: "ɕ", approxAr: "تنقلب لشين أمامية ناعمة (مثل ich الألمانية تقريباً)", word: "kärlek (/ˈɕæːrleːk/), kök (/ɕøːk/), kille", meaningAr: "حب، مطبخ، شاب" },
      ],
      wrong: { wrong: "نطق K في kärlek أو kök كالكاف الصلبة", right: "/ɕ/ شين خفيفة رقيقة مسطحة اللسان", whyAr: "الحركات الأمامية (e, i, y, ä, ö) تلين الحروف G/K/SK تلقائياً." },
    },
    alphabetPart2: {
      summaryAr: "الأصوات السويدية الفريدة: صوت SJ (/ɧ/) الشهير وG اللينة (/j/) والحروف القمعية.",
      items: [
        { grapheme: "SJ-sound (sj, sk+front, stj, skj, ch)", ipa: "ɧ", approxAr: "شين خلفية مزمومة الشفتين بنفخ", word: "sju (/ɧʉː/), sked, skjorta, stjärna", meaningAr: "سبعة، ملعقة، قميص، نجمة" },
        { grapheme: "G + e, i, y, ä, ö & GJ/DJ/HJ/LJ", ipa: "j", approxAr: "كلها تنطق ياءً خالصة، والحرف الأول صامت في dj/gj/hj/lj!", word: "göra (/j/), djur (/jʉːr/), hjärta (/j/), ljus (/j/)", meaningAr: "يفعل، حيوان، قلب، ضوء" },
      ],
      wrong: { wrong: "نطق D في djur أو H في hjärta أو L في ljus", right: "أول حرف في dj-, gj-, hj-, lj- صامت دائماً: كلّها تبدأ بـ /j/ فقط", whyAr: "هذه القاعدة من أسهل قواعد الإملاء السويدي إذا تعرفت عليها." },
    },
    vowelMatrix: {
      summaryAr: "طول الصوائت التسعة وإمالة U المشدودة السويدية المميزة (/ʉː/).",
      items: [
        { grapheme: "O (/uː/) vs Å (/oː/) vs U (/ʉː/)", ipa: "uː / oː / ʉː", approxAr: "حرف O غالباً أو عميقة؛ Å أو مفتوحة؛ U أمامية مزمومة", word: "bok (/buːk/), båt (/boːt/), hus (/hʉːs/)", meaningAr: "كتاب، قارب، بيت" },
        { grapheme: "V: vs VC: Complementary Length", ipa: "VːC vs VCː", approxAr: "صائت طويل + ساكن قصير OR صائت قصير + ساكن طويل", word: "glas (زجاج) vs glass (آيس كريم) — mat (طعام) vs matt (خافت)", meaningAr: "زجاج vs آيس كريم — طعام vs خافت" },
      ],
      wrong: { wrong: "نطق glass وglas بنفس الطول", right: "glas فيها a طويلة؛ glass فيها a قصيرة وs ممسوكة", whyAr: "القاعدة الزمنية الصارمة في السويدية: كل مقطع منبور إما صائته طويل وإما ساكنه طويل!" },
    },
    positionalConsonants: {
      summaryAr: "انقلاب R + T/D/N/L/S إلى أصوات ارتدادية (Retroflex: rt, rd, rn, rl, rs).",
      items: [
        { grapheme: "rs → [ʂ] & rt/rd/rn/rl", ipa: "ʂ / ʈ / ɖ / ɳ", approxAr: "اندماج R مع التالي في صوت واحد ملتف للخلف", word: "först (/fœʂʈ/), bord (/buːɖ/), barn (/bɑːɳ/)", meaningAr: "أولاً، طاولة، طفل" },
      ],
      wrong: { wrong: "فصل R واضحة قبل S في förstå أو först", right: "اسحب طرف اللسان وانطقهما كـ شين مفخمة واحدة [ʂ]", whyAr: "هذا الاندماج يعمل حتى عبر الكلمات في النطق السويدي السريع (hur så → /hʉːˈʂoː/)." },
    },
    clusters: {
      summaryAr: "التقاء السواكن الابتدائية والنهائية في السويدية (skr, spr, str, -kst).",
      items: [
        { grapheme: "Initial 3-Consonant Clusters", ipa: "skɾ / spɾ / stɾ", approxAr: "مباشرة بلا حركة أولية", word: "skriva, språk, strand", meaningAr: "يكتب، لغة، شاطئ" },
      ],
      wrong: { wrong: "إدخال همزة قبل sk/st", right: "انطق S متصلة ثم K/T فوراً", whyAr: "نفس قاعدة اللغات الجرمانية بتدفق السواكن." },
    },
    syllablesSilent: {
      summaryAr: "تساقط D/G/T الصامتة آخر بعض الكلمات الشائعة يومياً.",
      items: [
        { grapheme: "Spoken Silent Finals (d, g, t)", ipa: "∅", approxAr: "سقوط مخفف في الكلمات الوظيفية والمألوفة", word: "det (/deː/), jag (/jɑː/), och (/ɔ/), med (/meː/), vad (/vɑː/)", meaningAr: "ذلك، أنا، و، مع، ماذا" },
      ],
      wrong: { wrong: "إظهار T في det أو ch في och دائماً في الحديث", right: "/deː/, /ɔ/, /vɑː/, /jɑː/ هي النطق السويدي اليومي الطبيعي", whyAr: "نطق det كـ 'ديت' يجعل الكلام السويدي متثاقلاً جداً." },
    },
    suffixStress: {
      summaryAr: "النبرة المزدوجة في السويدية: نغمة 1 (أحادي) مقابل نغمة 2 (مزدوج القمة) لتمييز المعاني!",
      items: [
        { grapheme: "Accent 1 vs Accent 2 (Tone Contour)", ipa: "ˈ... vs ˌ...ˈ...", approxAr: "نغمة مفردة هابطة vs نغمة ذات قمتين موسيقيتين", word: "anden (البطة — Accent 1) vs anden (الروح — Accent 2) — buren vs buren", meaningAr: "البطة vs الروح" },
      ],
      wrong: { wrong: "جعل الإيقاع السويدي مستوياً بدون غنائية المقطع الثاني", right: "الاهتمام بارتفاع المقطع الثانوي في الكلمات الثنائية والمركبة", whyAr: "هذه الميزة اللحنية هي سرّ أن السويدية تبدو كأنها تغنّى." },
    },
    connectedSpeech: {
      summaryAr: "امتصاص R، اختصار är/var/har، والوصل عبر الكلمات (Det är → De e).",
      items: [
        { grapheme: "Colloquial Fusions", ipa: "deː eː / ja eː", approxAr: "وصل واختصار الكلمات الكثيرة التكرار", word: "det är → de e / vad är det → va e de / mycket → mycke", meaningAr: "هذا هو / ما هذا / كثيراً" },
      ],
      wrong: { wrong: "نطق كل كلمة مفصولة بوقف في det är bra", right: "ادمجها نغماً واحداً: de-e-bra", whyAr: "كلمات det, är, att, mycket تختزل يومياً في السويد." },
    },
    intonation: {
      summaryAr: "التنغيم السويدي المموج وعكس ترتيب الفعل للأسئلة، ونبرة المجاملة.",
      items: [
        { grapheme: "Question & Continuation Curves", ipa: "↗ / ↘", approxAr: "صعود ناعم بنهاية سؤال الـ Ja/Nej", word: "Kommer du imorgon? ↗", meaningAr: "هل تأتي غداً؟" },
      ],
      wrong: { wrong: "نطق الجمل المركبة بإيقاع متقطع", right: "حافظ على المجرى اللحني الطويل للكلمات المركبة", whyAr: "المركبات السويدية تُعامل لحنياً ككلمة موسيقية واحدة متصلة." },
    },
    exceptionsLoanwords: {
      summaryAr: "لواحق -tion (/ɧuːn/) و-sion، وقواعد الدخيل الدولي في السويدية.",
      items: [
        { grapheme: "-tion / -sion / -ge", ipa: "ɧuːn / ɧ", approxAr: "تأخذ صوت SJ السويدي!", word: "station (/staˈɧuːn/), information, garage (/ɡaˈrɑːɧ/)", meaningAr: "محطة، معلومات، مرآب" },
      ],
      wrong: { wrong: "نطق station كالإنجليزية /ˈsteɪʃən/", right: "/staˈɧuːn/ مع ضم الشفتين على النغمة الخلفية", whyAr: "كل اللواحق اللاتينية -tion بالسويدية تنطق /ɧuːn/ بنبر في الآخر." },
    },
  },

  da: {
    lang: "da",
    nameAr: "الدنماركية",
    nativeName: "Dansk",
    scriptNameAr: "الأبجدية الدنماركية (مع Æ, Ø, Å)",
    alphabetPart1: {
      summaryAr: "الحروف الدنماركية الأولى والتركيز على التليين الحنجري لـ G وD وB/P/T/K.",
      items: [
        { grapheme: "Æ, Ø, Å", ipa: "ɛ / ø / ɔ", approxAr: "إيه مفتوحة / إيه مضمومة / أو مفتوحة عميقة", word: "æble (تفاحة), øl (شراب), år (سنة)", meaningAr: "تفاحة، جعة، سنة" },
        { grapheme: "p, t, k vs b, d, g (أولاً)", ipa: "pʰ, tˢʰ, kʰ vs b̥, d̥, ɡ̊", approxAr: "الأولى منفوسة بقوة (ت كأنها تـس)؛ والثانية هادئة مهموسة بلا هواء", word: "tal (رقم) vs dal (وادي) — pæn vs bæn", meaningAr: "رقم vs وادي" },
      ],
      wrong: { wrong: "سماع B/D/G كمجهورة أو خلط T بـ D بدون نفث", right: "في الدنماركية، T الابتدائية لها صفير خفيف /tˢʰ/ بينما D تخرج كـ /t/ غير منفوسة!", whyAr: "عدم النفث في B/D/G والنفث الحاد في P/T/K هو الفارق الأساسي." },
    },
    alphabetPart2: {
      summaryAr: "السمة الأشهر: D اللينة (Blødt D [ð̠])، وG بين الحركات، والراء الحلقية الخافتة.",
      items: [
        { grapheme: "Blødt D (د لينة)", ipa: "ð̠", approxAr: "ليست دالاً ولا ذالاً قاسية؛ طرف اللسان يرتخي خلف الأسنان السفلى!", word: "mad (/ˈmað/), god (/ˈɡoð/), rød (/ˈʁœð/)", meaningAr: "طعام، جيد، أحمر" },
        { grapheme: "R الحلقية الدنماركية", ipa: "ʁ / ɐ̯", approxAr: "خفيفة في البداية، وتندمج في الصائت آخر الكلمة!", word: "rød, brød, mor (/ˈmoɐ̯/)", meaningAr: "أحمر، خبز، أم" },
      ],
      wrong: { wrong: "نطق D في mad أو ved أو rød كـ /d/ صريحة أو ذال ثقيلة", right: "ارخِ طرف اللسان أسفل الفم لإخراج صوت لين قريب بين ذال/لام مائعة", whyAr: "Blødt D أكبر عائق للمتعلمين وإتقانه يجعل دنماركيتك أصلية فوراً." },
    },
    vowelMatrix: {
      summaryAr: "نظام الصوائت الدنماركية الغني (نحو 20 صوتاً) وتغيير جرس الحركة قبل وبعد R.",
      items: [
        { grapheme: "تلوين R للحركات (R-coloring)", ipa: "ɑ / ɔ", approxAr: "تنفتح الحركات وتتجه للخلف قرب حرف r", word: "ret (/ʁɑd/), grøn, stor", meaningAr: "صحيح/حق، أخضر، كبير" },
        { grapheme: "U vs Y vs Ø", ipa: "u / y / ø", approxAr: "صوائت مستديرة متقاربة تفرق معاني دقيقة", word: "hus (بيت), lys (ضوء), sø (بحيرة)", meaningAr: "بيت، ضوء، بحيرة" },
      ],
      wrong: { wrong: "خلط y مع i أو ø مع o", right: "حافظ على تدوير الشفتين بقوة في y وø", whyAr: "استعمال الشفتين المدورتين يفصل بدقة بين i/y وe/ø." },
    },
    positionalConsonants: {
      summaryAr: "التبديل الكامل لـ G/V/D حسب الموقع (أولاً صلبة، آخراً صامتة أو لينة).",
      items: [
        { grapheme: "Final/Medial G", ipa: "j / w / ∅", approxAr: "تذوب G إلى ياء أو واو أو تسقط تماماً!", word: "jeg (/jɑj/), mig (/mɑj/), bog (/bɔw/), dag (/dæj/)", meaningAr: "أنا، لي، كتاب، يوم" },
        { grapheme: "Final V → [w]", ipa: "w", approxAr: "بعد صائت تذوب V إلى واو خفيفة", word: "hav (/haw/), lov, skrive", meaningAr: "بحر، قانون، يكتب" },
      ],
      wrong: { wrong: "نطق G في dag أو bog أو mig كـ /ɡ/", right: "تذوب G النهائية في الصائت: dag = /dæj/, bog = /bɔw/", whyAr: "الفجوة بين الكتابة الدنماركية المحافظة ونطقها المحلول سببها هذه القواعد التاريخية." },
    },
    clusters: {
      summaryAr: "إسقاط الدال في -nd/-ld/-rd وإسقاط تجمعات أخرى في النطق السريع.",
      items: [
        { grapheme: "-nd / -ld / -rd (D صامتة!)", ipa: "n / l / ɐ̯", approxAr: "حرف D لا يُلفظ بعد n وl وr!", word: "mand (/ˈmanˀ/), vand (/ˈvanˀ/), kold (/ˈkʌlˀ/), bord (/ˈboɐ̯ˀ/)", meaningAr: "رجل، ماء، بارد، طاولة" },
      ],
      wrong: { wrong: "نطق D في mand أو vand أو kold", right: "D صامتة تماماً هنا وتترك فقط Stød أو قصراً!", whyAr: "أكبر اختصار سماعي: mand وman متطابقتان تقريباً سوى وقفة الحنجرة." },
    },
    syllablesSilent: {
      summaryAr: "الظاهرة الفريدة في الدنماركية: Stød (الوقفة الحنجرية الخفيفة [ˀ]) كبديل للتنغيم.",
      items: [
        { grapheme: "Stød [ˀ] — Glottal Creak", ipa: "ˀ", approxAr: "انقباضة حنجرية لطيفة في الصائت الطويل أو الرنان تميز المعاني", word: "hun (هي — بلا stød) vs hund (كلب — /hunˀ/) — mor vs mord", meaningAr: "هي vs كلب — أم vs جريمة" },
      ],
      wrong: { wrong: "فهم Stød كهمزة قطع عربية قاسية وقاطعة", right: "هي خنق صوتي خفيف (creaky voice) على المقطع المنبور وليست وقفاً عنيفاً", whyAr: "Stød يفرق بين عشرات الكلمات الدنماركية ويناظر نغمة 1 السويدية." },
    },
    suffixStress: {
      summaryAr: "اختفاء مقاطع كاملة بدمج -e الأخيرة مع الساكن الرنان (شوا متشابكة).",
      items: [
        { grapheme: "Final -e Absorption", ipa: "ə → ∅~C̩", approxAr: "ذوبان e النهائية وامتداد R/L/N", word: "køre (/køːɐ/), spise (/ˈsb̥iːsə/), tale", meaningAr: "يقود، يأكل، يتكلم" },
      ],
      wrong: { wrong: "نطق النون والـ e بوضوح متكلف في spise / komme", right: "أرخِ الختام بحركة مركزية خافتة جداً", whyAr: "اختزال المقاطع غير المنبورة سمة إيقاعية أساسية في كوبنهاغن." },
    },
    connectedSpeech: {
      summaryAr: "ترابط الكلام الدنماركي السريع (Hvad hedder det / Det er).",
      items: [
        { grapheme: "Daily Contractions", ipa: "vɑ ˈheðɐ de / de ˈɡɔd", approxAr: "الاختزال التلقائي في العبارات اليومية", word: "Det er godt → De godt / Hvad hedder du? → Va heðer du?", meaningAr: "هذا جيد / ما اسمك؟" },
      ],
      wrong: { wrong: "فصل كل كلمة دنماركية كإملاء مستقل", right: "تتدفق الجمل الدنماركية كشريط صائتي واحد مرن", whyAr: "التعرف على دمج الكلمات الصغيرة يفك شفرة الفهم السماعي للدنماركية." },
    },
    intonation: {
      summaryAr: "منحنى النغمة الهابطة المسطحة في الدنماركية القياسية (عكس النرويجية الصاعدة).",
      items: [
        { grapheme: "Low Stress Pitch + High Post-Tonic", ipa: "L-H", approxAr: "في كوبنهاغن: المقطع المنبور منخفض قليلاً ثم يرتفع الذي يليه!", word: "god MORgen / tak skal du HA", meaningAr: "صباح الخير / شكراً جزيلاً" },
      ],
      wrong: { wrong: "رفع الطبقة على المقطع المنبور بشدة كما في النرويجية", right: "تستقر الطبقة أو تنخفض عند النبر وترتفع برقة بعدها في اللهجة الدنماركية", whyAr: "هذه الميزة الفريدة تفرق النغمة الدنماركية عن جاراتها الإسكندنافية." },
    },
    exceptionsLoanwords: {
      summaryAr: "نطق الأرقام الدنماركية المخالفة، والدخيل من الإنجليزية والفرنسية.",
      items: [
        { grapheme: "Silent HV (hvad, hvem, hvor)", ipa: "v", approxAr: "الحرف H صامت قبل V وJ (hjem = yem)", word: "hvad (/vɑ/), hvor (/vɔɐ̯/), hjem (/jɛmˀ/)", meaningAr: "ماذا، أين، بيت" },
        { grapheme: "Ch / -tion in Loans", ipa: "ʃ / ɕoːn", approxAr: "شين في الدخيل الفرنسي وتشيون في اللاتيني", word: "chokolade (/ʃokoˈlæːðə/), station", meaningAr: "شوكولاتة، محطة" },
      ],
      wrong: { wrong: "نطق h في hvad أو hjælp", right: "/vɑ/, /jɛlˀb/ بإسقاط الهاء أول الكلمة", whyAr: "كل مجموعات hv- وhj- في الدنماركية تُسقط الهاء تاريخياً." },
    },
  },

  no: {
    lang: "no",
    nameAr: "النرويجية",
    nativeName: "Norsk",
    scriptNameAr: "الأبجدية النرويجية (Bokmål)",
    alphabetPart1: {
      summaryAr: "أحرف النرويجية الأولى والراء النقرية مقابل الحلقية، والتمييز بين O وÅ.",
      items: [
        { grapheme: "Æ, Ø, Å", ipa: "æː / øː / ɔː", approxAr: "أه عريضة / إي مضمومة / أو مفتوحة", word: "lære (يتعلم), snø (ثلج), båt (قارب)", meaningAr: "يتعلم، ثلج، قارب" },
        { grapheme: "O (/uː/) vs U (/ʉː/)", ipa: "uː / ʉː", approxAr: "O تُنطق أو عميقة؛ وU أمامية ممالة", word: "bok (/buːk/), hus (/hʉːs/)", meaningAr: "كتاب، بيت" },
      ],
      wrong: { wrong: "قراءة bok بـ /o/ المفتوحة", right: "/buːk/ بـ O عميقة قريبة من الواو العربية", whyAr: "حرف O في النرويجية يطابق /uː/ العربية غالباً بينما Å يطابق /oː/." },
    },
    alphabetPart2: {
      summaryAr: "الحروف المركبة: KJ (/ç/) مقابل SKJ/SJ (/ʂ/)، وحالة GJ/HJ/LJ/DJ الصامتة.",
      items: [
        { grapheme: "KJ / KI / KY (/ç/) vs SJ / SKJ (/ʂ/)", ipa: "ç / ʂ", approxAr: "KJ شين رقيقة أمامية؛ SJ شين سميكة مستديرة", word: "kjøtt (لحم) vs sjø (بحر) — kino vs ski", meaningAr: "لحم vs بحر — سينما vs تزلج" },
        { grapheme: "Silent First Letter (gj, hj, lj, hv)", ipa: "j / v", approxAr: "الحرف الأول يسقط صوتاً", word: "gjerne (/ˈjæːɳə/), hjem (/jɛm/), hva (/vɑː/)", meaningAr: "بكل سرور، بيت، ماذا" },
      ],
      wrong: { wrong: "نطق k في kino أو kjøtt كـ /k/", right: "تُليّن k قبل i/y/ei/øy إلى صوت /ç/ اللطيف", whyAr: "التمييز بين kyss (قبلة) وsjyss مهم في النرويجية الكلاسيكية القياسية." },
    },
    vowelMatrix: {
      summaryAr: "تكامل الطول بين الصائت والساكن (طويل + مفرد vs قصير + مضعف).",
      items: [
        { grapheme: "VːC vs VCː", ipa: "Vː / Cː", approxAr: "قصر الصائت أمام ساكنين وطوله أمام واحد", word: "tak (سقف — طويل) vs takk (شكراً — قصير/مشدد)", meaningAr: "سقف vs شكراً", contrastWord: "mine / minne", contrastMeaningAr: "لي / ذاكرة" },
      ],
      wrong: { wrong: "تطويل a في takk (شكراً)", right: "/tɑkː/ خاطفة حاسمة عكس tak الطويلة", whyAr: "في كل النرويجية، الساكن المضعف يقصر الصائت السابق تلقائياً." },
    },
    positionalConsonants: {
      summaryAr: "ظاهرة Retroflex (دمج R مع t, d, n, l, s) في شرق النرويج وأوسلو.",
      items: [
        { grapheme: "rs → /ʂ/ & rt/rd/rn/rl", ipa: "ʂ / ʈ / ɖ / ɳ", approxAr: "التفاف طرف اللسان عند التقاء الراء باللثوية", word: "norsk (/nɔʂk/), fort (/fuʈ/), barn (/bɑːɳ/)", meaningAr: "نرويجي، سريع، طفل" },
      ],
      wrong: { wrong: "نطق R صريحة منفصلة داخل كلمة norsk", right: "/nɔʂk/ بشين خلفية موحدة", whyAr: "كلمة norsk نفسها أشهر مثال عملي على قاعدة retroflex!" },
    },
    clusters: {
      summaryAr: "تجمعات السواكن وسقوط G آخر الكلمات المنتهية بـ -ig (-lig = /li/).",
      items: [
        { grapheme: "-ig / -lig (G صامتة)", ipa: "i / li", approxAr: "تختفي الجيم دائماً في نهايات الصفات -ig", word: "hyggelig (/ˈhʏɡːəli/), viktig (/ˈvɪkti/), deilig", meaningAr: "لطيف، مهم، لذيذ" },
      ],
      wrong: { wrong: "نطق g في hyggelig أو riktig", right: "تسقط G كلياً وتبقى الكسرة /li/", whyAr: "الصفات بالـ -ig هي أكثر كلمات الحياة اليومية النرويجية تكراراً." },
    },
    syllablesSilent: {
      summaryAr: "سقوط D بعد L/N/R أحياناً (god/brød/kveld) وفي الكلمات الشائعة (det, jeg, og, med).",
      items: [
        { grapheme: "Silent Final D & Functional Drops", ipa: "∅", approxAr: "إسقاط الدال الأخيرة في الكلمات المألوفة", word: "god (/ɡuː/), brød (/brøː/), tid (/tiː/), det (/deː/), og (/ɔː/)", meaningAr: "جيد، خبز، وقت، هذا، و" },
      ],
      wrong: { wrong: "نطق G في og (و) أو D في god dag", right: "og = /ɔː/ وgod dag = /ɡuˈdɑːɡ/ بنعومة", whyAr: "ترك هذه الصوامت الساقطة يسهل المحادثة النرويجية للغاية." },
    },
    suffixStress: {
      summaryAr: "نظام النغمة الثنائية (Tonem 1 مقابل Tonem 2) المميز لموسيقى النرويجية.",
      items: [
        { grapheme: "Tonem 1 (صعود أول) vs Tonem 2 (هبوط ثم صعود)", ipa: "¹ vs ²", approxAr: "لحنان يميزان الكلمات المتماثلة في الهجاء", word: "bønder (فلاحون — ¹) vs bønner (فول/صلوات — ²)", meaningAr: "فلاحون vs فول" },
      ],
      wrong: { wrong: "أداء الجملة الشرق-نرويجية بنغمة هابطة قاسية في نهايات المقاطع", right: "الانتهاء بصعود غنائي مميز يعطي النرويجية لحنها الساحر", whyAr: "الإيقاع الصاعد آخر العبارات في أوسلو يمنح المتحدث ودّاً وتفاؤلاً مسموعاً." },
    },
    connectedSpeech: {
      summaryAr: "ربط الضمائر بالأفعال وسقوط التاء في det/hva في الدردشة اليومية.",
      items: [
        { grapheme: "Natural Elision", ipa: "e / de", approxAr: "اندماج er وdet والضمائر", word: "hvordan går det? / hva er det? (va e de?)", meaningAr: "كيف تسير الأمور؟ / ما هذا؟" },
      ],
      wrong: { wrong: "نبر er بشكل مستقل كل مرة", right: "تنكمش er إلى صائت قصير موصول", whyAr: "سرعة السماع النرويجي تعتمد على وصل الفعل المساعد er بمجاوريه." },
    },
    intonation: {
      summaryAr: "منحنى الصعود التلقائي في شرق النرويج وأسئلة نعم/لا مقابل الاستفهام.",
      items: [
        { grapheme: "Eastern Norwegian Rising Phrase Final", ipa: "↗", approxAr: "صعود لطيف طبيعي نهاية كل وحدة إخبارية في أوسلو", word: "Jeg bor i Oslo ↗, og studerer norsk ↗.", meaningAr: "أسكن في أوسلو وأدرس النرويجية." },
      ],
      wrong: { wrong: "الخلط بين الصعود الطبيعي النرويجي وبين التردد أو السؤال", right: "تقبل صعود آخر الجملة الإخبارية في أوسلو كسمة إيقاعية عادية لا سؤالاً", whyAr: "لهجة أوسلو تصعد نهاية كثير من الجمل الخبرية بأسلوب موسيقي." },
    },
    exceptionsLoanwords: {
      summaryAr: "نطق الدخيل من اللاتينية والفرنسية: -sjon، -ere، وch.",
      items: [
        { grapheme: "Standardized Loans (-sjon, sj-)", ipa: "ʂuːn", approxAr: "تكييف الإملاء النرويجي نفسه مع النطق!", word: "stasjon, informasjon, sjåfør, sjokolade", meaningAr: "محطة، معلومات، سائق، شوكولاتة" },
      ],
      wrong: { wrong: "البحث عن حروف t أو ch الأصلية في الكلمات المستعارة", right: "النرويجية كتبت الدخيل صوتياً (sjåfør, stasjon) فاقرأه كما كُتب بقاعدة sj!", whyAr: "النرويجية من أكثر اللغات شجاعة في تبسيط إملاء الدخيل." },
    },
  },

  fi: {
    lang: "fi",
    nameAr: "الفنلندية",
    nativeName: "Suomi",
    scriptNameAr: "الأبجدية الفنلندية (الصوتية 100%)",
    alphabetPart1: {
      summaryAr: "تطابق الكتابة والنطق بنسبة 100%؛ حروف A–M مع ä وö والـ y المضمومة.",
      items: [
        { grapheme: "1:1 Phonetic Transparency", ipa: "a, e, i, o, u, y, æ, ø", approxAr: "كل حرف يُنطق دائماً بنفس الصوت ولا يوجد صامت واحد!", word: "talo (بيت), kissa (قطة), yö (ليل)", meaningAr: "بيت، قطة، ليل" },
        { grapheme: "J & H & R", ipa: "j / h / r", approxAr: "J تساوي ياءً دائماً؛ H تُنطق حتى آخر المقطع مثل lehti؛ R مدحرجة", word: "joki (نهر), rahaa (مال), lehti (ورقة)", meaningAr: "نهر، مال، ورقة/صحيفة" },
      ],
      wrong: { wrong: "نسيان نطق H قبل ساكن آخر في lehti أو kahvi أو lähteä", right: "انطق هاءً واضحة تماماً في وسط المقطع: kah-vi, leh-ti", whyAr: "هاء الوسط الفنلندية مسموعة وقوية على الدوام." },
    },
    alphabetPart2: {
      summaryAr: "الأحرف N–Ö مع NG الأنفية الممدودة والتركيبات المتقاربة Ä/A وÖ/O وY/U.",
      items: [
        { grapheme: "NK & NG", ipa: "ŋk / ŋː", approxAr: "NG تندمج إلى غنّة طويلة بلا صوت جيم قاهرية!", word: "Helsinki (/ŋk/), kuningas (/ˈkuniŋːas/ بدون /ɡ/)", meaningAr: "هلسنكي، ملك" },
        { grapheme: "P, T, K Unaspirated", ipa: "p, t, k", approxAr: "غير منفوسة إطلاقاً دون نفخ هواء", word: "pankki, katu, talo", meaningAr: "بنك، شارع، بيت" },
      ],
      wrong: { wrong: "نطق g صلبة في kuningas أو kengät", right: "/ˈkuniŋːas/, /ˈkeŋːæt/ بغنة أنفية صافية ممدودة", whyAr: "في الفنلندية ng هي نون مخفية مضاعفة تماماً دون /ɡ/." },
    },
    vowelMatrix: {
      summaryAr: "نظام التطويل المزدوج (حرف واحد قصير مقابل حرفين ممدودين) في 8 صوائت تفرق المعاني.",
      items: [
        { grapheme: "Single vs Double Vowel", ipa: "V vs Vː", approxAr: "الصائت المزدوج ضعف زمن المفرد تماماً", word: "tuli (نار) / tuuli (ريح) — kuka (من) / kukka (زهرة)", meaningAr: "نار / ريح — من / زهرة" },
        { grapheme: "Vokaalisointu (التوافق الصائتي)", ipa: "ä, ö, y vs a, o, u", approxAr: "اللاحقة تتبع أمامية أو خلفية الجذر", word: "talossa (في البيت) vs metsässä (في الغابة)", meaningAr: "في البيت vs في الغابة" },
      ],
      wrong: { wrong: "إغفال إطالة الحركة الثانية في aamu أو kiitos أو anteeksi", right: "أطل /iː/ في kiitos و/eː/ في anteeksi بوضوح", whyAr: "سوء الطول يقلب كلمة tuli (نار) إلى tuuli (ريح) أو tulli (جمارك)!" },
    },
    positionalConsonants: {
      summaryAr: "تليين وتبديل السواكن في اللواحق (Astevaihtelu: kk→k, pp→p, tt→t, k→∅, t→d).",
      items: [
        { grapheme: "Consonant Gradation Sound Shifts", ipa: "kː→k / t→d / nt→nn", approxAr: "ضعف الساكن عندما ينغلق المقطع اللاحق", word: "katu → kadulla / pankki → pankissa / katto → katolla", meaningAr: "شارع←في الشارع / بنك / سقف" },
      ],
      wrong: { wrong: "نطق D الفنلندية بقسوة أو تحويلها لذال", right: "هي نقرة لسانية واضحة خفيفة مثل دال مرققة", whyAr: "الانتباه لهذا التدرج يجعل سماع التحويلات الصرفية بديهياً." },
    },
    clusters: {
      summaryAr: "التقاء السواكن الوسطى وحظر التجمعات المبدوءة بعدة سواكن إلا في الدخيل.",
      items: [
        { grapheme: "Medial Two-Consonant Clusters", ipa: "sk, st, lp, mp, rk", approxAr: "تفصلها حدود المقطع: hel-ppo, su-o-mi", word: "ystävä, helppo, opiskelija", meaningAr: "صديق، سهل، طالب" },
      ],
      wrong: { wrong: "إسقاط أول ساكن في ystävä أو maksaa", right: "كل حرف مكتوب في الفنلندية يُلفظ كاملاً", whyAr: "القاعدة الذهبية في الفنلندية: 0 حروف صامتة!" },
    },
    syllablesSilent: {
      summaryAr: "التضعيف الكامل للساكنين (Gemination: tt, kk, pp, ll, mm, nn, ss) مثل الشدة العربية.",
      items: [
        { grapheme: "Long Consonants (CC)", ipa: "Cː", approxAr: "وقفة وحبسة زمنية واضحة للساكن تماماً كالشدة العربية", word: "tuli / tulli (جمارك) — mato (دودة) / matto (سجادة)", meaningAr: "نار / جمارك — دودة / سجادة" },
      ],
      wrong: { wrong: "تقصير الساكن المزدوج في kiitos/kukka أو بيتا (pizza)", right: "أمسك الكاف المشددة في kukka (kuk-ka) والتاء في matto (mat-to)", whyAr: "التضعيف الساكن يفرق بين مئات الأزواج الصغرى في الفنلندية." },
    },
    suffixStress: {
      summaryAr: "أبسط قاعدة نبر في أوروبا: المقطع الأول منبور دائماً دون أي استثناء!",
      items: [
        { grapheme: "Fixed Initial Stress (100%)", ipa: "ˈσ...", approxAr: "النبر على المقطع الأول مهما طال طول الكلمة!", word: "SUO-mi, hel-SIN-ki → HEL-sin-ki, YL-i-o-pis-to", meaningAr: "فنلندا، هلسنكي، جامعة" },
      ],
      wrong: { wrong: "نبر المقطع الطويل غير الأول كما في العربية! مثل ki-I-tos أو Hel-SIN-ki", right: "النبر دائماً على الأول حتى لو كان قصيراً والثاني ممدوداً: AN-teeksi, KI-itos, HEL-sinki", whyAr: "هذا أهم تحذير للمتحدث العربي: لا تنقل النبر للمقطع الممدود بعد الأول!" },
    },
    connectedSpeech: {
      summaryAr: "إدغام الكلام اليومي (Puhekieli): minä→mä، sinä→sä، حذف الصوائت الأخيرة.",
      items: [
        { grapheme: "Puhekieli Spoken Reductions", ipa: "mæ / sæ / onks", approxAr: "تحولات يومية هائلة في هلسنكي والشارع", word: "minä olen → mä oon / onko sinulla → onks sulla / yksi, kaksi → yks, kaks", meaningAr: "أنا أكون / هل لديك / واحد، اثنان" },
      ],
      wrong: { wrong: "التعجب من سماع mä oon أو kaks بدلاً من minä olen وkaksi", right: "افهم التحويل المحكي لأن الشارع الفنلندي يتحدث puhekieli لا لغة الكتب", whyAr: "معرفة اختزالات puhekieli تحل لغز السماع السريع فوراً." },
    },
    intonation: {
      summaryAr: "التنغيم الهابط المستقر في الأسئلة أيضاً (عدم رفع النبرة كثيراً في السؤال بـ -ko/-kö).",
      items: [
        { grapheme: "Flat/Falling Question Contour ↘", ipa: "ko ↘", approxAr: "لا ترفع النغمة بحدة آخر السؤال لأن لاحقة -ko/-kö تكفي!", word: "Puhutko suomea? ↘ / Onko tämä vapaa? ↘", meaningAr: "هل تتكلم الفنلندية؟ / هل هذا شاغر؟" },
      ],
      wrong: { wrong: "رفع الصوت بشدة آخر السؤال كالإنجليزية", right: "في الفنلندية تهبط النبرة أو تستوي بهدوء في أسئلة -ko/-kö", whyAr: "التنغيم الهادئ المنخفض علامة ثقة واحترام في الثقافة الفنلندية." },
    },
    exceptionsLoanwords: {
      summaryAr: "نطق الحروف المستعارة B, C, F, Q, W, X, Z, Š في الدخيل الحديث.",
      items: [
        { grapheme: "Loan Letters & Š/Ž", ipa: "b / f / ʃ", approxAr: "تظهر في الكلمات الدولية فقط", word: "banaani, kahvi, šakki (شطرنج), taksi", meaningAr: "موز، قهوة، شطرنج، تاكسي" },
      ],
      wrong: { wrong: "تحويل فـ إلى P في الكلمات الحديثة مثل filmi/kahvi", right: "الفنلندية المعاصرة تنطق F وB بوضوح في الدخيل الدولي", whyAr: "الفنلندية تحافظ على شفافيتها حتى مع الكلمات الحديثة." },
    },
  },

  af: {
    lang: "af",
    nameAr: "الأفريكانية",
    nativeName: "Afrikaans",
    scriptNameAr: "الأبجدية الأفريكانية",
    alphabetPart1: {
      summaryAr: "الأحرف الأولى وتقاربها مع الهولندية مع تمييز G الخائية، W كفاء، وV كفاء دائماً!",
      items: [
        { grapheme: "V (/f/) vs W (/v/)", ipa: "f / v", approxAr: "V تنطق فاءً! وW تنطق V إنجليزية (إلا بعد ساكن فـ w)", word: "vader (/ˈfɑːdər/), water (/ˈvɑːtər/), twee (/tweː/)", meaningAr: "أب، ماء، اثنان" },
        { grapheme: "G (/x/) & R (مدحرجة)", ipa: "x / r", approxAr: "G دائماً خاء حلقية واضحة، وR مدحرجة أمامية في الأفريكانية", word: "goed (/xut/), groot, praat (/prɑːt/)", meaningAr: "جيد، كبير، يتكلم" },
      ],
      wrong: { wrong: "نطق V في vader أو vis مثل /v/ الإنجليزية!", right: "في الأفريكانية حرف V دائماً /f/ وحرف W هو الذي يلفظ /v/!", whyAr: "هذا التبادل الصوتي بين V وW أساسي في كل جملة أفريكانية." },
    },
    alphabetPart2: {
      summaryAr: "الحروف المركبة والهمزات فوق الحروف (ê, ë, ï, ô, û) والفرق بين IJ وY.",
      items: [
        { grapheme: "Y & EI (/əi/) & UI (/œy/)", ipa: "əi / œy", approxAr: "أَيْ ممالة مزدوجة الصوت", word: "jy (أنت), tyd, klein, huis (/hœys/)", meaningAr: "أنت، وقت، صغير، بيت" },
        { grapheme: "TJ & DJ", ipa: "tʃ / dʒ", approxAr: "تش و ج معطشة في التصغير والكلمات الشائعة", word: "bietjie (/ˈbiki/), djy", meaningAr: "قليلاً" },
      ],
      wrong: { wrong: "الخلط بين y وie", right: "y مدغوم مزدوج /əi/ (tyd)، وie طويلة صافية /i/ (hier)", whyAr: "كتابة Y بديلاً عن IJ الهولندية تسهل تمييز الإملاء الأفريكاني." },
    },
    vowelMatrix: {
      summaryAr: "المضاعفة الصوتية والمظلة (Circunflex ê/ô/û) والجمع بتغير الطول (man/manne, maan/mane).",
      items: [
        { grapheme: "A/AA, E/EE, O/OO, U/UU & ^", ipa: "ɑː~a / eː~ɛ / oː~ɔ", approxAr: "الصوائت الطويلة vs القصيرة + ê الطويلة المفتوحة", word: "wêreld, môre, sê (/sɛː/)", meaningAr: "عالم، صباح/غد، يقول" },
        { grapheme: "O (/u/) vs OE (/u/) vs OO (/ʊə/)", ipa: "u / ʊə", approxAr: "انزلاق خفيف نحو شوا في oo وee الطويلتين", word: "boek (/buk/), boom (/bʊəm/), been (/bɪən/)", meaningAr: "كتاب، شجرة، ساق" },
      ],
      wrong: { wrong: "نطق oo وee كأنهما ممدودتان مسطحتان تماماً", right: "في جنوب أفريقيا تنزلق oo قليلاً إلى oə وee إلى eə", whyAr: "هذه اللمسة الصوتية هي البصمة الطبيعية للكنة الأفريكانية." },
    },
    positionalConsonants: {
      summaryAr: "تصلّب السواكن آخر الكلمة وتغيرها في الصيغ الممدودة (hand/hande, tyd/tye).",
      items: [
        { grapheme: "Final Devoicing (d→t, b→p)", ipa: "t / p", approxAr: "تُنطق التاء والباء مهموسةً في آخر الكلمة", word: "hand (/hɑnt/), goed (/xut/)", meaningAr: "يد، جيد" },
      ],
      wrong: { wrong: "نطق D واضحة في hond/kind", right: "/hɔnt/, /kənt/ بتاء نهائية", whyAr: "انظر للجمع: kind → kinders لتكتشف الأصل المجهور." },
    },
    clusters: {
      summaryAr: "سقوط T الساكن في نهاية مجموعات -st/-cht/-ft في الكلام، وإعادتها بالجمع (-ste).",
      items: [
        { grapheme: "Final T-Drop in Clusters", ipa: "s / x", approxAr: "في الأفريكانية تسقط T أحياناً في النهايات وتعود بالجمع!", word: "lig (/ləx/ = ضوء), nag (ليل), vas (ثابت)", meaningAr: "ضوء، ليل، ثابت" },
        { grapheme: "Initial Clusters + R", ipa: "spr / str / skr", approxAr: "بوضوح وراء مدحرجة", word: "spreek, straat, skryf", meaningAr: "يتكلم، شارع، يكتب" },
      ],
      wrong: { wrong: "التعجب من سقوط t في nag وlug مقارنة بالهولندية nacht وlucht", right: "الإملاء الأفريكاني حذفها أصلاً؛ ولكن احرص على نطق T حيثما أُبقيت في الجمع مثل nagte!", whyAr: "فهم التطور الإملائي الأفريكاني يسهل القراءة بينها وبين الهولندية." },
    },
    syllablesSilent: {
      summaryAr: "النقطتان على الصائت (Deelteken: ë, ï) لفصل المقاطع لا لتغيير الصوت!",
      items: [
        { grapheme: "Diaeresis / Deelteken (ë, ï)", ipa: "V.V", approxAr: "تفصل بين صائتين متتاليين حتى لا يُدمجا", word: "reën (/ˈrɪən/ مطر), voël (طائر), spieël (مرآة)", meaningAr: "مطر، طائر، مرآة" },
      ],
      wrong: { wrong: "دمج ee في reën كصائت واحد", right: "اقطعها إلى مقطعين خفيفين متصلين: re-en", whyAr: "الـ deelteken ضرورة صوتية لأن حذْف G التاريخية (regen → reën) جمع بين صائتين." },
    },
    suffixStress: {
      summaryAr: "نبر الجذر مع حياد البادئات (ge-, be-, ver-) وتكرار التوكيد (nie...nie).",
      items: [
        { grapheme: "Unstressed Verbal ge-/be-/ver-", ipa: "xəˈ...", approxAr: "شوا خفيفة غير منبورة قبل الجذر", word: "gePRAAT, verSTAAN, beGIN", meaningAr: "تكلّم، يفهم، يبدأ" },
      ],
      wrong: { wrong: "نبر ge- بقوة في الماضي", right: "اقفز للنبر فوق الفعل الجذري مباشرة", whyAr: "ge- السابقة للماضي تأتي بشوا خاطفة في أغلب الأفعال." },
    },
    connectedSpeech: {
      summaryAr: "دمج البنية المميزة للنفي المزدوج (nie...nie) وتخفيف التتابع الصوتي.",
      items: [
        { grapheme: "Double Negation Cadence", ipa: "ni...ni", approxAr: "nie الأولى غير منبورة وnie الأخيرة تغلق الإيقاع", word: "Ek verstaan dit nie. / Ek het nie tyd nie.", meaningAr: "لا أفهم هذا / ليس لدي وقت." },
      ],
      wrong: { wrong: "نبر nie الأخيرة كأنها كلمة مفصولة ثقيلة", right: "اربطها بنعومة كختام موسيقي للجملة", whyAr: "نبرة النفي المزدوج المميزة تحدد إيقاع المحادثة الأفريكانية." },
    },
    intonation: {
      summaryAr: "تنغيم الاستفهام بـ Is/Het/Kan مقابل الخبرية والتهذيب بـ Asseblief.",
      items: [
        { grapheme: "Polite Requests & Questions", ipa: "↗ / ↘", approxAr: "صعود لطيف في نهاية الطلب", word: "Kan jy my help, asseblief? ↗", meaningAr: "هل يمكنك مساعدتي من فضلك؟" },
      ],
      wrong: { wrong: "نسيان دمج النبرة الودودة في Baie dankie وAsseblief", right: "مد لطيف لـ Baa-ie dankie", whyAr: "النطق الواسع لـ baie (/ˈbɑjə/) يضفي حرارة حوارية كبيرة." },
    },
    exceptionsLoanwords: {
      summaryAr: "الكلمات الملايوية والبانتوية والإنجليزية المدمجة في الأفريكانية.",
      items: [
        { grapheme: "Local & International Loans", ipa: "bɑjə / brɑj", approxAr: "أصوات من الملايو والإنجليزية والزولو متأقلمة", word: "baie (كثيراً), piesang (موز), braai (شواء), garage", meaningAr: "كثيراً، موز، شواء، مرآب" },
      ],
      wrong: { wrong: "قراءة baie كـ 'باي'", right: "/ˈbɑjə/ بمقطعين واضحين", whyAr: "baie أكثر كلمات التوكيد والامتنان استخداماً في جنوب أفريقيا." },
    },
  },

  ro: {
    lang: "ro",
    nameAr: "الرومانية",
    nativeName: "Română",
    scriptNameAr: "الأبجدية الرومانية (مع Ă, Â, Î, Ș, Ț)",
    alphabetPart1: {
      summaryAr: "الأبجدية الرومانية الأولى: الحروف الشفوية واللينة Ce/Ci وGe/Gi وChe/Chi/Ghe/Ghi.",
      items: [
        { grapheme: "C + e/i (/tʃ/) vs Ch+e/i (/k/)", ipa: "tʃ / k", approxAr: "تش (ce, ci) vs ك صلبة (che, chi)", word: "ce (ماذا), cinci (خمسة) vs cheie (مفتاح), chitară", meaningAr: "ماذا، خمسة vs مفتاح، غيتار" },
        { grapheme: "G + e/i (/dʒ/) vs Gh+e/i (/ɡ/)", ipa: "dʒ / ɡ", approxAr: "ج معطشة vs ج قاهرية بوجود H", word: "ger, gimnaziu vs gheață (جليد), ghid", meaningAr: "صقيع vs جليد، مرشد" },
      ],
      wrong: { wrong: "نطق h بعد c أو g أو قلب ce لـ س كما بالفرنسية", right: "القاعدة مثل الإيطالية تماماً: ce/ci = تش، che/chi = ك!", whyAr: "تشابهها الكامل مع الإيطالية يختصر حفظ التهجئة الرومانية." },
    },
    alphabetPart2: {
      summaryAr: "الأحرف الرومانية الخمسة المميزة: Ă, Â/Î, Ș, Ț.",
      items: [
        { grapheme: "Ă (/ə/) vs Â / Î (/ɨ/)", ipa: "ə / ɨ", approxAr: "Ă شوا قصيرة مفتوحة وسطية؛ وÂ/Î صوت غائر خلفي بابتسامة صغيرة كالـ Ы الروسية", word: "măr (تفاحة), casă (بيت) / român, în, pâine", meaningAr: "تفاحة، بيت / روماني، في، خبز" },
        { grapheme: "Ș (/ʃ/) & Ț (/ts/)", ipa: "ʃ / ts", approxAr: "شين واضحة / تس سريعة", word: "și (و), școală (مدرسة), țară (بلد), mulțumesc", meaningAr: "و، مدرسة، بلد، شكراً" },
      ],
      wrong: { wrong: "خلط ă بـ â/î أو إغفال الفاصلة تحت Ș/Ț", right: "Ă = شوا مرخاة /ə/ (casă)؛ Â/Î = صوت مغلق مشدود للخلف /ɨ/ (pâine)؛ Ș وȚ بفاصلة سفلية", whyAr: "في الرومانية Â (الوسطى) وÎ (أول وآخر الكلمة) تساويان الصوت نفسه /ɨ/!" },
    },
    vowelMatrix: {
      summaryAr: "الصوائت السبعة النقية والمدغومات المميزة: EA (/e̯a/) وOA (/o̯a/).",
      items: [
        { grapheme: "Diphthongs EA & OA", ipa: "e̯a / o̯a", approxAr: "انزلاق سريع في مقطع واحد دون فصل", word: "seară (مساء), cafea (قهوة), școală (مدرسة), floare (زهرة)", meaningAr: "مساء، قهوة، مدرسة، زهرة" },
      ],
      wrong: { wrong: "فصل a عن o في școală أو cafea كأنها مقطعين ثقلين", right: "تُدغم بمقطع واحد متدرج الانفتاح: școa-lă، ca-fea", whyAr: "المدغومان ea وoa من أخصب علامات الرومانية الصوتية." },
    },
    positionalConsonants: {
      summaryAr: "الـ I النهائية الصامتة الحامية للتليين (Asynchronous /ʲ/ في الجمع والضمائر).",
      items: [
        { grapheme: "Final Non-Syllabic -i", ipa: "ʲ", approxAr: "ليست ياءً 'إي' كاملة، بل همسة يائية مدمجة في آخر الساكن علامةً للجمع!", word: "bani (/banʲ/ نقود), lupi (/lupʲ/ ذئاب), frați (/fratsʲ/ إخوة)", meaningAr: "نقود، ذئاب، إخوة" },
      ],
      wrong: { wrong: "نطق i واضحة في آخر bani أو mari مثل 'باني' بمقطعين", right: "كلمة واحد ذات مقطع واحد مع ترقيق النون في الآخر: /banʲ/ (عدا بعد التجمعات مثل miniștri!)", whyAr: "هذه الـ I المخفية تميز بين المفرد (ban/lup) والجمع (bani/lupi) في الرومانية." },
    },
    clusters: {
      summaryAr: "تجمعات السواكن السلافية-اللاتينية في الرومانية (str, spr, scr, șt, zb).",
      items: [
        { grapheme: "ȘT, STR, ZB Clusters", ipa: "ʃt / stɾ / zb", approxAr: "اتصال سلس نقي", word: "știu (/ʃtiw/ أعرف), stradă, zbor (طيران)", meaningAr: "أعرف، شارع، طيران" },
      ],
      wrong: { wrong: "تثقيل التجمع بـ i زائدة في știu", right: "/ʃtiw/ بمقطع واحد", whyAr: "تظهر كثير من التجمعات الابتدائية في الأفعال الشائعة مثل știu وscriu." },
    },
    syllablesSilent: {
      summaryAr: "غياب الحروف الصامتة الحقيقية تقريباً باستثناء i الجمع المرققة وe في eu/este.",
      items: [
        { grapheme: "Pre-iotated E in Pronouns", ipa: "je", approxAr: "تنطق e كـ /je/ في الضمير الأول وفعل الكينونة فقط", word: "eu (/jew/), el (/jel/), este (/ˈjeste/)", meaningAr: "أنا، هو، يكون" },
      ],
      wrong: { wrong: "قراءة eu وeste بدون صوت الياء في البداية", right: "/jew/, /ˈjeste/ بالياء الابتدائية", whyAr: "شاذ صوتي تاريخي ينحصر في عائلة الكينونة والضمائر الشخصية فقط!" },
    },
    suffixStress: {
      summaryAr: "النبر المرن وتموضع أداة التعريف الملصقة في الآخر (-ul / -a / -le).",
      items: [
        { grapheme: "Post-posed Definite Article", ipa: "ˈN-ul / ˈN-a", approxAr: "تلصق أداة التعريف بنهاية الاسم دون أن تغير موضع نبر الجذر", word: "băIAT → băIAtul / CA-să → CA-sa", meaningAr: "الولد / البيت" },
      ],
      wrong: { wrong: "نبر أداة التعريف في آخر الكلمة مثل căsA أو băiatUL", right: "يبقى النبر دائماً على نفس مقطع الجذر: CA-sa، bă-IA-tul", whyAr: "إبقاء النبر على الجذر يحافظ على الإيقاع الروماني الأصيل." },
    },
    connectedSpeech: {
      summaryAr: "الشرطات الإلزامية والدمج الصوتي السريع (Cratima: mi-am, ți-a, nu-i).",
      items: [
        { grapheme: "Hyphenated Clitic Contractions", ipa: "mjam / nuj", approxAr: "تدمج الرومانية ضميرين أو فعلاً مساعداً بشرطة بمقطع واحد", word: "nu este → nu-i / îmi place → mi-e / ce ai → ce-ai", meaningAr: "ليس هو / يبدو لي / ماذا لديك" },
      ],
      wrong: { wrong: "قراءة mi-am أو s-a بمقطعين منفصلين", right: "الشرطة (-) في الرومانية تعني الدمج الإلزامي في مقطع صوتي واحد", whyAr: "النطق السلس للشرطات علامة الطلاقة القرائية والسمعية." },
    },
    intonation: {
      summaryAr: "التنغيم الروماني الرومانسي المتصاعد في الأسئلة دون حاجة لأدوات معقدة.",
      items: [
        { grapheme: "Yes/No Question Rising Curve", ipa: "↗", approxAr: "الاعتماد الكامل على صعود آخر جملة الخبر لقلبها سؤالاً", word: "Vorbești românește? ↗", meaningAr: "هل تتكلم الرومانية؟" },
      ],
      wrong: { wrong: "نبرة رتيبة في الأسئلة بدون أداة استفهام", right: "ارفع النبرة في المقطع المنبور الأخير ثم أتمم الصعود", whyAr: "غالباً ما يقتصر السؤال اليومي في رومانيا على الجملة مع تنغيم صاعد." },
    },
    exceptionsLoanwords: {
      summaryAr: "اختلاف النطق بين الدخيل الفرنسي/اللاتيني السريع والإملاء الروماني الحديث (x = /ks/ vs /ɡz/).",
      items: [
        { grapheme: "X = /ks/ vs /ɡz/ & Foreign Vowel Keeps", ipa: "ks / ɡz", approxAr: "كز بعد e وقبل صائت غالباً، وكس في الباقي", word: "exemplu (/ɡz/), taxi (/ks/), bleu (/blø/)", meaningAr: "مثال، تاكسي، أزرق فاتح" },
      ],
      wrong: { wrong: "نطق exemplu بـ ks أو خلط bleu", right: "/eɡˈzemplu/ و/blø/", whyAr: "الالتزام بقواعد الدخيل الأوروبي مع الصوتية الرومانية الدافئة." },
    },
  },

  el: {
    lang: "el",
    nameAr: "اليونانية",
    nativeName: "Ελληνικά",
    scriptNameAr: "الأبجدية اليونانية (24 حرفاً: Α–Ω)",
    alphabetPart1: {
      summaryAr: "أحرف اليونانية Α–Μ والانقلاب الصوتي الجوهري عن اليونانية القديمة (β=/v/، γ=/ɣ~ʝ/، δ=/ð/).",
      items: [
        { grapheme: "Α, Β, Γ, Δ, Ε, Ζ, Η, Θ", ipa: "a / v / ɣ~ʝ / ð / e / z / i / θ", approxAr: "آ / ڤـ (ليست ب!) / غ أو ي / ذ / إيه / ز / إي / ث", word: "αγάπη, βήμα (/v/), γάλα (/ɣ/), δρόμος (/ð/), θάλασσα (/θ/)", meaningAr: "حب، خطوة، حليب، شارع، بحر" },
        { grapheme: "Ι, Κ, Λ, Μ", ipa: "i / k / l / m", approxAr: "إي / ك / ل / م", word: "ιστορία, καλημέρα, λέξη, μήλο", meaningAr: "تاريخ، صباح الخير، كلمة، تفاحة" },
      ],
      wrong: { wrong: "قراءة Β مثل B، أو Δ مثل D، أو Γ مثل G قاهرية", right: "في اليونانية الحديثة: Β = /v/، Δ = /ð/ (ذال)، Γ = /ɣ/ (غين أو ي قبل e/i)!", whyAr: "معظم المتعلمين يخطئون بسبب أسماء الحروف الرياضية القديمة لا أصوات اليونانية الحديثة." },
    },
    alphabetPart2: {
      summaryAr: "الحروف Ν–Ω والتمييز التام بين Ψ (/ps/) وΞ (/ks/) وΧ (/x~ç/).",
      items: [
        { grapheme: "Ν, Ξ, Ο, Π, Ρ, Σ/ς, Τ, Υ, Φ, Χ, Ψ, Ω", ipa: "n / ks / o / p / r / s / t / i / f / x~ç / ps / o", approxAr: "ن / كس / أو / پ / ر / س / ت / إي / ف / خ / بس / أو", word: "νερό, ξένος, πύλη, ράδιο, φως, ψυχή, ώρα", meaningAr: "ماء، غريب، بوابة، راديو، ضوء، روح، ساعة" },
      ],
      wrong: { wrong: "نطق Σ آخر الكلمة بالصيغة الوسطى أو خلط Ρ كـ P", right: "Ρ = راء؛ ς (sigma النهائية) تساوي /s/ دائماً آخر الكلمة", whyAr: "الشكل المميز ς يظهر فقط في نهاية الكلمة مقابل σ وسطها." },
    },
    vowelMatrix: {
      summaryAr: "تعدد الكتابات لصوت /i/ (6 طرق!) و/e/ و/o/، ومزيج ΑΥ/ΕΥ كـ /af~av/ و/ef~ev/.",
      items: [
        { grapheme: "6 Spellings of /i/", ipa: "i", approxAr: "كل هذه الأحرف والمزدوجات تُنطق كسرة صافية واحدة!", word: "ι, η, υ, ει, οι, υι (مثل: είναι, φίλος, ήλιος, μύτη)", meaningAr: "يكون، صديق، شمس، أنف" },
        { grapheme: "ΑΥ / ΕΥ (/av~af/, /ev~ef/)", ipa: "af~av / ef~ev", approxAr: "ليست أو، بل أف/أڤ وإف/إڤ!", word: "αυτό (/afˈto/), ευχαριστώ (/efxariˈsto/), αύριο (/ˈavrio/)", meaningAr: "هذا، شكراً، غداً" },
      ],
      wrong: { wrong: "قراءة ευχαριστώ كـ 'يوخاريستو' أو αυτό كـ 'أوتو'", right: "/efxariˈsto/, /afˈto/ — تنقلب υ إلى f أو v بعد a وe دائماً!", whyAr: "إدراك أن αυ/ευ تعني af/av وef/ev يجعل نطقك لليونانية سليماً على الفور." },
    },
    positionalConsonants: {
      summaryAr: "كيف تصنع اليونانية الحديثة أصوات B, D, G بالحروف المركبة ΜΠ, ΝΤ, ΓΚ/ΓΓ!",
      items: [
        { grapheme: "ΜΠ = /b/, ΝΤ = /d/, ΓΚ = /ɡ/", ipa: "b / d / ɡ", approxAr: "مركبات ثابتة لتمثيل الأصوات المجهورة الموقوفة", word: "μπαμπάς (/baˈbas/ أب), ντομάτα (/doˈmata/ طماطم), γκολ", meaningAr: "أب، طماطم، هدف" },
        { grapheme: "ΤΣ & ΤΖ", ipa: "ts / dz", approxAr: "تس و دز", word: "τσάι (شاي), τζατζίκι (تزاتزيكي)", meaningAr: "شاي، تزاتزيكي" },
      ],
      wrong: { wrong: "نطق ميم وباء واضحتين دائماً في أول كلمة مثل μπαμπάς أو μπίρα", right: "في بداية الكلمة ΜΠ=/b/، ΝΤ=/d/، ΓΚ=/ɡ/ صرفاً بلا ميم أو نون! (وسط الكلمة قد تسبقها أنفية خفيفة)", whyAr: "هذا أجمل مفتاح في قراءة اللافتات والأسماء اليونانية الحديثة." },
    },
    clusters: {
      summaryAr: "نطق تجمعات ΜΠ/ΝΤ/ΧΤ/ΦΤ/ΣΤ/Ξ/Ψ وتخفيف ΠΤ وΚΤ بسهولة.",
      items: [
        { grapheme: "ΣΤ, ΧΤ, ΦΤ, Ξ, Ψ", ipa: "st / xt / ft / ks / ps", approxAr: "انسياب طبيعي بلا صائت مضاف", word: "ψωμί (خبز), ξέρω (أعرف), ευχαριστώ", meaningAr: "خبز، أعرف، شكراً" },
      ],
      wrong: { wrong: "كسر الصامت الأول في ψωμί أو ξέρω إلى 'يبسومي'", right: "انطق /ps/, /ks/ متلاحمين مباشرة", whyAr: "الكثير من الكلمات الدولية (psychology, xenon) تبدأ بهذه الثنائيات اليونانية." },
    },
    syllablesSilent: {
      summaryAr: "نظام علامة النبر الوحيدة المُلزِمة (Τόνος: ά, έ, ή, ί, ό, ύ, ώ) فوق المقطع المنبور!",
      items: [
        { grapheme: "Mandatory Tonos (´)", ipa: "ˈ...", approxAr: "كل كلمة يونانية من مقطعين فأكثر تحمل شرطة نبر توضح موضع الضغط بدقة!", word: "καλημέρα, ευχαριστώ, άνθρωπος, θάλασσα", meaningAr: "أمثلة التونوس" },
      ],
      wrong: { wrong: "تخمين موضع النبر دون النظر للشرطة المائلة (Tonos)", right: "انبر المقطع الحامل للشرطة بالضبط لأنه يحدد معنى الكلمة", whyAr: "نقل الشرطة يغيّر المعنى كـ γέρος (عجوز) vs γερός (قوي/معافى) وπότε (متى) vs ποτέ (أبداً)!" },
    },
    suffixStress: {
      summaryAr: "انتقال التونوس في الإضافة والجمع، ودفع النبر عبر الكلمات المتبوعة بضمير ملكية (το σπίτι μου).",
      items: [
        { grapheme: "Enclitic Second Stress (Μου/Σου/Του)", ipa: "ˈ... ˌ...", approxAr: "إذا نُبرت الكلمة في المقطع الثالث من الآخر وأُلحق بها ضمير، يظهر نبر ثانٍ قبل الضمير!", word: "ο δάσκαλος → ο δάσκαλός μου / το όνομα → το όνομά μου", meaningAr: "معلمي / اسمي" },
      ],
      wrong: { wrong: "إغفال النبرة الإضافية في το όνομά μου", right: "قانون الثلاث مقاطع يفرض نبراً ثانياً على المقطع الأخير من الاسم قبل الضمير", whyAr: "قانون قيود الثلاث مقاطع هو أهم سمة إيقاعية في اليونانية." },
    },
    connectedSpeech: {
      summaryAr: "قانون حذف الصائت وسقوط N النهائية في أداة التعريف τον/την أمام بعض الحروف.",
      items: [
        { grapheme: "Final N Retention/Drop in τον/την/δεν", ipa: "tɔ(n)", approxAr: "تحافظ على النون أمام صائت أو κ, π, τ, ξ, ψ, γκ, ντ, μπ, τσ, τζ وتسقط أمام الباقي!", word: "την Ελλάδα (بها N) vs τη θάλασσα (بلا N) — δεν ξέρω", meaningAr: "اليونان vs البحر" },
        { grapheme: "Vowel Coalescence (Sinalefa)", ipa: "‿", approxAr: "انكماش أداتي να / θα / τα مع الفعل التالي", word: "τι κάνεις; / να ’ρθω / σ’ αγαπώ (σε αγαπώ)", meaningAr: "كيف حالك؟ / أن آتي / أحبك" },
      ],
      wrong: { wrong: "كتابة ونطق ν في την أمام φίλη أو θάλασσα", right: "احذف النون نطقاً وكتابة في τη φίλη وتُبقَى في την αγάπη", whyAr: "قاعدة الاحتفاظ بالنون تُحفظ بكلمة الكل: أمام الصوائت والموقوفات الكابا-بي-تاو!" },
    },
    intonation: {
      summaryAr: "موسيقى الأسئلة اليونانية بدون تغيير الترتيب، وحرارة أسئلة نعم/لا.",
      items: [
        { grapheme: "Question Rising Curve (Greek ;)", ipa: "↗", approxAr: "لاحظ أن علامة الاستفهام اليونانية هي الفاصلة المنقوطة (;)!", word: "Μιλάτε αγγλικά; ↗ / Πώς σας λένε; ↘", meaningAr: "هل تتكلم الإنجليزية؟ / ما اسمكم؟" },
      ],
      wrong: { wrong: "الالتباس في قراءة (;) كوقفة صامتة", right: "في النص اليوناني (;) هي علامة استفهام حقيقية توجب نبرة السؤال!", whyAr: "الوعي بعلامة السؤال (;) يمنع قراءة الأسئلة كأنها أخبار باردة." },
    },
    exceptionsLoanwords: {
      summaryAr: "نطق المجموعات الساكنة المتغيرة وسط الكلمات مثل ΣΜ (/zm/) وΟΥ (/u/) والأجانب.",
      items: [
        { grapheme: "Σ before M/B/G/D → /z/", ipa: "zm / zv", approxAr: "السين قبل ميم أو غين أو بيتا تصير زاياً!", word: "κόσμος (/ˈkozmos/ عالم), ασβέστης (/z/), Ισραήλ (/z/)", meaningAr: "عالم، جير، إسرائيل" },
      ],
      wrong: { wrong: "نطق σ في κόσμος كسين مهموسة 'كوسموس'", right: "/ˈkozmos/ بصوت زاي مألوف لأن الساكن بعدها مجهور (μ)", whyAr: "تجاهر Σ قبل المجهورات يجعل نطق κόσμος والـ -ισμός (مذهب) سلساً وطبيعياً." },
    },
  },

  sq: {
    lang: "sq",
    nameAr: "الألبانية",
    nativeName: "Shqip",
    scriptNameAr: "الأبجدية الألبانية (36 حرفاً — صوتية خالصة)",
    alphabetPart1: {
      summaryAr: "الأبجدية الألبانية الأولى والتركيبات الثابتة: C (/ts/), Ç (/tʃ/), Dh (/ð/), Gj (/ɟ/).",
      items: [
        { grapheme: "C vs Ç & Dh vs D", ipa: "ts / tʃ / ð / d", approxAr: "C تس دائماً، Ç تش دائماً، Dh ذال عربية، D دال!", word: "copë, çaj (شاي), dhëmb (سن), dorë (يد)", meaningAr: "قطعة، شاي، سن، يد" },
        { grapheme: "Ë (/ə/) الحرف المحوري", ipa: "ə", approxAr: "شوا مفتوحة لطيفة وتأتي في الوسط والآخر", word: "është (/ˈəʃtə/ يكون), nënë (أم), bukë (خبز)", meaningAr: "يكون، أم، خبز" },
      ],
      wrong: { wrong: "نطق C مثل K أو S بالإنجليزية", right: "C في الألبانية دائماً /ts/ وÇ دائماً /tʃ/!", whyAr: "الكتابة الألبانية ذات 36 رمزاً (27 مفرداً + 9 ثنائية) منتظمة 100%." },
    },
    alphabetPart2: {
      summaryAr: "الحروف النادرة والثنائيات المميزة: Gj, Ll, Nj, Q, Rr, Sh, Th, X, Xh, Y, Zh.",
      items: [
        { grapheme: "Q (/c/) vs Gj (/ɟ/) & Ll (/ɫ/) vs L (/l/)", ipa: "c / ɟ / ɫ / l", approxAr: "Q تـش رقيقة حنكية ناعمة، Gj مقابلتها المجهورة؛ Ll لام مفخمة كاللام في لفظ الجلالة!", word: "qytet (مدينة), gjuhë (لغة), llambë / lule (زهرة)", meaningAr: "مدينة، لغة، مصباح / زهرة" },
        { grapheme: "X (/dz/) vs Xh (/dʒ/) & Th (/θ/)", ipa: "dz / dʒ / θ", approxAr: "X تساوي دز، Xh تساوي ج معطشة، Th تساوي ث عربية!", word: "xham (زجاج), xhep (جيب), them (أقول), yll (نجمة — /y/)", meaningAr: "زجاج، جيب، أقول، نجمة" },
      ],
      wrong: { wrong: "نطق Q كـ K في Shqip أو qytet", right: "الشق في Shqip بين الشين والتاء الحنكية الرقيقة: /ʃcip/ لا /ʃkip/", whyAr: "التفريق بين Q/K وLl/L وRr/R يميز الكلمات الألبانية بوضوح." },
    },
    vowelMatrix: {
      summaryAr: "الصوائت السبعة الألبانية: a, e, i, o, u, y, ë والأهمية الفاصلة للحرف y (/y/) والـ ë.",
      items: [
        { grapheme: "Y (/y/) vs I (/i/) & U (/u/)", ipa: "y / i / u", approxAr: "ضم الشفتين عند نطق Y مع بقاء اللسان في الأمام", word: "sy (عين) vs si (كيف) — dy (اثنان) vs du (أريد)", meaningAr: "عين vs كيف" },
        { grapheme: "Final Unstressed -ë Reduction", ipa: "ə~∅", approxAr: "غالباً تخفت أو تسقط ë آخر الكلمة في النطق السريع لكنها تطيل الصائت قبلها!", word: "bukë (/buk(ə)/ خبز), vajzë (/vajz/), natë", meaningAr: "خبز، فتاة، ليل" },
      ],
      wrong: { wrong: "إشباع -ë الأخيرة بالصياح 'بوكا'", right: "تنطق ë خفيفة جداً أو تختفي موقتاً مع مد لطيف للحركة السابقة", whyAr: "سقوط -ë النهائية مع مد ما قبلها ظاهرة طبيعية في تيرانا وكوسوفو." },
    },
    positionalConsonants: {
      summaryAr: "التمييز الدقيق بين R النقريّة المفردة وRr المدحرجة القوية، وL المرققة وLl المفخمة.",
      items: [
        { grapheme: "R vs RR & L vs LL", ipa: "ɾ~r / l~ɫ", approxAr: "فروق تقع في أسماء وأفعال يومية", word: "rrugë (شارع — قوية), orë (ساعة — خفيفة) — lule vs llap", meaningAr: "شارع، ساعة" },
      ],
      wrong: { wrong: "تسوية اللامين والراءين معاً", right: "أفخم اللسان للخلف في Ll (مثل الله)، وارقق في L (مثل ليلى)", whyAr: "التمييز بين R وRr وL وLl سهل جداً على المتحدث العربي." },
    },
    clusters: {
      summaryAr: "التقاء السواكن الألباني الشهير المبدوء بـ Sh/Ç/P/Z مثل Shq-, Mb-, Nd-, Ng-.",
      items: [
        { grapheme: "Pre-nasalized & Shq/Sht Clusters", ipa: "mb / nd / ŋɡ / ʃc", approxAr: "انتقال مباشر بلا كسر قبل البداية", word: "Shqipëri, mbret (ملك), ndërtesë (مبنى), ngjyrë (لون)", meaningAr: "ألبانيا، ملك، مبنى، لون" },
      ],
      wrong: { wrong: "زيادة همزة مكسورة قبل Shqip أو mbret ('إيشقيب')", right: "انطق /ʃcip/ و/mbɾɛt/ من أول نفس واحد", whyAr: "هذه التجمعات توجد في أعرق الكلمات الألبانية وأكثرها شيوعاً." },
    },
    syllablesSilent: {
      summaryAr: "انعدام الحروف الصامتة الحقيقية باستثناء ë النهائية الخافتة ووضوح كل حرف في الثنائيات.",
      items: [
        { grapheme: "Digraph Transparency (9 Pairs)", ipa: "dh, gj, ll, nj, rr, sh, th, xh, zh", approxAr: "كل حرفين مركبين يمثلان صوتاً واحداً موحداً لا حرفين منفصلين", word: "një (واحد — /ɲə/), zhurmë (/ʒ/ ضجيج), gjë", meaningAr: "واحد، ضجيج، شيء" },
      ],
      wrong: { wrong: "قراءة n-j أو x-h كحرفين منفصلين", right: "تحفظ الثنائيات التسع كحروف قائمة بذاتها في الأبجدية الألبانية", whyAr: "هذا يجعل الإملاء الألباني من أسهل الإملاءات القابلة للتعلم الفوري." },
    },
    suffixStress: {
      summaryAr: "قاعدة النبر الألباني العامة على المقطع قبل الأخير أو الأخير للجذر قبل أدوات التعريف الملحقة.",
      items: [
        { grapheme: "Penultimate / Stem-Final Stress", ipa: "ˈ...", approxAr: "أداة التعريف الملصقة آخر الاسم لا تسحب النبر غالباً", word: "shKO-llë → shKO-lla / shtë-PI → shtë-PI-a", meaningAr: "مدرسة←المدرسة / بيت←البيت" },
      ],
      wrong: { wrong: "نبر ë النهائية أو أداة التعريف الأخيرة", right: "النبر على المقطع قبل -ë (المقطع الأخير الحقيقي للجذر)", whyAr: "الـ ë غير المنبورة في النهاية تدفع النبر فوراً لما قبلها." },
    },
    connectedSpeech: {
      summaryAr: "ترابط الضمائر القصيرة المزدوجة أمام الفعل (më ka → m'ka، të dua → t'dua) وربط حروف الجر.",
      items: [
        { grapheme: "Clitic Contractions (m', t', s', ia)", ipa: "ja / mka", approxAr: "دمج الضمائر المتصلة في الكلام الطبيعي السريع", word: "më duket → m'duket / i + e → ia / nuk është → s'është", meaningAr: "يبدو لي / له إياها / ليس كذلك" },
      ],
      wrong: { wrong: "قراءة ia وiu بمقاطع بطيئة مفككة", right: "تُنطق ia كـ /ja/ وiu كـ /ju/ بسلاسة في الفعل", whyAr: "الضمائر المختصرة المزدوجة ركيزة إيقاع الجملة الألبانية." },
    },
    intonation: {
      summaryAr: "الاختلاف الصوتي الواضح بين الخبر والسؤال بأداة A، والتعبير الإيقاعي في التحيات.",
      items: [
        { grapheme: "Yes/No Marker 'A' + Rising ↗", ipa: "a...↗", approxAr: "أداة السؤال A تفتتح الجملة بنبرة مرتفعة لطيفة", word: "A jeni mirë? ↗ / Si jeni? ↘", meaningAr: "هل أنتم بخير؟ / كيف حالكم؟" },
      ],
      wrong: { wrong: "تثقيل كلمة A كأداة نداء منفصلة", right: "تندمج A الخفيفة في انسياب بداية السؤال", whyAr: "سؤال A jeni mirë? هو أكثر عبارة افتتاحية تسمعها في ألبانيا وكوسوفو." },
    },
    exceptionsLoanwords: {
      summaryAr: "نطق الكلمات العربية والعثمانية والإيطالية المتأقلمة في الألبانية بنطقها المحلي الدقيق.",
      items: [
        { grapheme: "Adapted Loans with Albanian Rules", ipa: "x / q / ç", approxAr: "الكلمات المقتبسة تُكتب وتُقرأ وفق الأبجدية الألبانية الصوتية", word: "xhami (مسجد), qebap, sheqer (سكر), televizor", meaningAr: "مسجد، كباب، سكر، تلفاز" },
      ],
      wrong: { wrong: "التعجب من كتابة الكلمات المألوفة بـ xh وq", right: "اقرأها كما كُتبت حرفياً: xhami = جامي، qef = تشيف/كيف", whyAr: "الألبانية طوّعت جميع الكلمات الدولية والإقليمية لنظامها الصوتي الدقيق." },
    },
  },
};

export const EUROPEAN_NORDIC_PRON_SUPP: Record<string, PronunciationRule[]> =
  Object.fromEntries(
    Object.entries(PACKS).map(([code, pack]) => [code, buildPronunciationSupplements(pack)]),
  );
