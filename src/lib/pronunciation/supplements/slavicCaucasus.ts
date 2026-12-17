import {
  buildPronunciationSupplements,
  type PronunciationSupplementPack,
} from "./builder";
import type { PronunciationRule } from "../types";

const PACKS: Record<string, PronunciationSupplementPack> = {
  pl: {
    lang: "pl",
    nameAr: "البولندية",
    nativeName: "Polski",
    scriptNameAr: "الأبجدية البولندية (32 حرفاً + الثنائيات)",
    alphabetPart1: {
      summaryAr: "الحروف الأولى والتمييز الحاسم لـ C (/ts/), Ł (/w/), W (/v/), Ó (/u/) والأحرف الأنفية Ą وĘ.",
      items: [
        { grapheme: "C, W, Ł, Ó", ipa: "ts / v / w / u", approxAr: "C دائماً تس؛ W تساوي ڤـ؛ Ł تساوي واو الإنجليزية /w/؛ Ó تساوي أو مثل u!", word: "co (/tsɔ/), woda (/ˈvɔda/), ładny (/ˈwadnɨ/), góra (/ˈɡura/)", meaningAr: "ماذا، ماء، جميل، جبل" },
        { grapheme: "Ą & Ę (الأنفية)", ipa: "ɔw̃ / ɛw̃", approxAr: "أنفية أوو وإييه، وتنكسر لم/ن أمام b/p/d/t", word: "mąż (زوج), dziękuję (/dʑɛŋˈkujɛ/), książka", meaningAr: "زوج، شكراً، كتاب" },
      ],
      wrong: { wrong: "نطق Ł كـ L أو W كـ /w/ الإنجليزية", right: "W = /v/ (woda = فودا) وŁ = /w/ (łódź = وودج)!", whyAr: "انقلاب وظيفتي W وŁ يربك القارئ أولاً لكنه قاعدي وثابت." },
    },
    alphabetPart2: {
      summaryAr: "الحروف الصفيرية الثلاثية البولندية الشهيرة (س/ش الصلبة مقابل الناعمة Hissing/Hushing/Soft).",
      items: [
        { grapheme: "SZ/CZ/Ż(RZ) vs Ś/Ć/Ź/DŹ", ipa: "ʂ, tʂ, ʐ vs ɕ, tɕ, ʑ, dʑ", approxAr: "صفيرية صلبة خلفية vs صفيرية لينة رقيقة بالياء", word: "szkoła (مدرسة) vs śnieg (ثلج) — czas (وقت) vs cicho (بهدوء)", meaningAr: "مدرسة vs ثلج — وقت vs بهدوء" },
        { grapheme: "CH = H (/x/) & J = /j/", ipa: "x / j", approxAr: "CH وH صوت واحد خاءً خفيفة؛ J تساوي ياءً", word: "chleb (خبز), herbata (شاي), jak (كيف)", meaningAr: "خبز، شاي، كيف" },
      ],
      wrong: { wrong: "نطق cz وć بنفس الطريقة", right: "cz صلبة (لسان للخلف مثل تش بوق)، وć لينة (لسان للأمام مع ابتسامة)", whyAr: "البولندية تميز بدقة بين ثلاث سلاسل صفيرية (s-sz-ś / c-cz-ć)." },
    },
    vowelMatrix: {
      summaryAr: "الفصل الصارم بين I (/i/) وY (/ɨ/) وU/Ó (/u/) مع نقاء الصوائت بلا شوا.",
      items: [
        { grapheme: "I vs Y", ipa: "i / ɨ", approxAr: "I كسرة أمامية ترقق السابق؛ Y صوت عميق بلا ترقيق", word: "mi (لي) vs my (نحن) — być (يكون) vs bić (يضرب)", meaningAr: "لي vs نحن — يكون vs يضرب" },
        { grapheme: "Ę آخر الكلمة", ipa: "ɛ", approxAr: "تسقط أنفية ę غالباً في آخر الكلمة يومياً!", word: "idę (/ˈidɛ/), proszę (/ˈprɔʂɛ/), dziękuję (/dʑɛŋˈkujɛ/)", meaningAr: "أذهب، من فضلك، شكراً" },
      ],
      wrong: { wrong: "المبالغة في أنفية ę آخر proszę أو mówię", right: "في الكلام اليومي الراقي تُنطق ę في النهاية كـ /ɛ/ صافية (بلا أنفية مفرطة)", whyAr: "إثقال أنفية -ę النهائية يبدو متكلفاً وغير طبيعي." },
    },
    positionalConsonants: {
      summaryAr: "إيقاظ I اللينة قبل صائت (si, ci, zi, dzi) وهمس الساكن المجهور آخر الكلمة والاحتكاكي.",
      items: [
        { grapheme: "CI/SI/ZI + صائت = Ć/Ś/Ź الصامتة", ipa: "tɕ / ɕ / ʑ", approxAr: "إذا تلى si/ci صائت صار حرف i علامة تليين فقط ولا يُلفظ", word: "ciao/ciasto (/ˈtɕastɔ/), dzień (/dʑɛɲ/), ziemia (/ˈʑɛmja/)", meaningAr: "عجينة، يوم، أرض" },
        { grapheme: "Final Devoicing & W after p/t/k/ch", ipa: "f / p / t / k", approxAr: "تنقلب w إلى f وrz إلى sz بعد المهموس!", word: "kwiat (/kfʲat/), chleb (/xlɛp/), przy (/pʂɨ/)", meaningAr: "زهرة، خبز، عند" },
      ],
      wrong: { wrong: "نطق rz كـ z بعد p/t/k في przepraszam أو trzy", right: "تنهمس rz إلى /ʂ/ (ش) مباشرة: przepraszam = /pʂɛˈpraʂam/", whyAr: "الهمس التتابعي في البولندية يجعل النطق الصعب أسهل مما يبدو في الكتابة!" },
    },
    clusters: {
      summaryAr: "التقاء السواكن المشهور في البولندية (wsk-, wsp-, szcz-, prz-, chr-) وسر أدائه بانسياب.",
      items: [
        { grapheme: "Heavy Initial Clusters", ipa: "ɕtɕ / fsp / vɡ", approxAr: "تفريغ الهواء بتدفق واحد متصل دون إقحام كسرة", word: "szczęście (/ˈʂtʂɛɲɕtɕɛ/), wszystko, przepraszam, wschód", meaningAr: "سعادة، كل شيء، عفواً، شرق" },
      ],
      wrong: { wrong: "فصل كل ساكن في wszystko أو przepraszam بحركات صغيرة", right: "اربط الحرفين الأولين في نفس واحد ثم افتح الصائت", whyAr: "البولندية غنية بتتابعات السواكن وهي تدرّس في العالم كأجمل تحدٍّ صوتي." },
    },
    syllablesSilent: {
      summaryAr: "الحفاظ على نطق الحرفين المضعفين (nn, zz, ss) في البولندية مقارنة باللغات الجرمانية!",
      items: [
        { grapheme: "Pronounced Double Consonants", ipa: "nː / sː / lː", approxAr: "عكس الإنجليزية، الساكنان المكرران في البولندية يُنطقان مضعفين!", word: "wanna (/ˈvanːa/ حوض استحمام), inne (/ˈinːɛ/ آخر), codziennie", meaningAr: "حوض، آخر، يومياً" },
      ],
      wrong: { wrong: "تقصير nn في anna أو inne لساكن واحد", right: "أطل الساكن المكرر بمقدار مزدوج واضح كالشدة العربية", whyAr: "التفريق بين poddać وpodać أو leki وlekki يعتمد على هذا التشديد." },
    },
    suffixStress: {
      summaryAr: "قاعدة النبر شبه الثابتة بنسبة 98%: المقطع قبل الأخير (Penultimate Stress) دوماً!",
      items: [
        { grapheme: "Penultimate Stress Rule", ipa: "...ˈσ.σ", approxAr: "دائماً قبل الآخر، ما عدا قلة تنتهي بـ -yka/-ika وبعض أفعال الماضي الجمع", word: "War-SZA-wa, do wi-DZE-nia, dzię-KU-ję, roz-ma-WIA-my", meaningAr: "وارسو، إلى اللقاء، شكراً، نتحدث" },
      ],
      wrong: { wrong: "نبر المقطع الثالث من الآخر في الكلمات اليومية مثل dziękuję", right: "dzię-KU-ję؛ أما الماضي مع -śmy/-ście فقط فينبر ما قبل اللاحقة: ro-BI-li-śmy", whyAr: "ثبات المقطع قبل الأخير يسهّل إيقاع البولندية على الفور." },
    },
    connectedSpeech: {
      summaryAr: "دمج حروف الجر القصيرة (w, z, od, do) وتغير همس/جهر الساكن عند الوصل.",
      items: [
        { grapheme: "Prepositional Clitics", ipa: "f‿ / v‿ / z‿ / s‿", approxAr: "تأخذ w وz صوت بداية الكلمة التالية همساً أو جهراً", word: "w Polsce (/ˈfpɔlstsɛ/), w domu (/ˈvdɔmu/), z tobą (/ˈstɔbɔw̃/)", meaningAr: "في بولندا، في البيت، معك" },
      ],
      wrong: { wrong: "نطق w في w szkole بصوت v واضح مفصول", right: "تنهمس إلى f متصلة فوراً: /ˈfʂkɔlɛ/", whyAr: "حرف الجر الأحادي (w, z) يُلفظ كأول حرف في الكلمة التالية." },
    },
    intonation: {
      summaryAr: "السؤال بأداة Czy والارتكاز النغمي في التحية والمجاملة البولندية.",
      items: [
        { grapheme: "Czy Questions & Falling Wh-Curve", ipa: "↗ / ↘", approxAr: "صعود لطيف مع czy، وهبوط في أسئلة kto/gdzie/co", word: "Czy pan mówi po polsku? ↗ / Jak się masz? ↘", meaningAr: "هل تتكلم البولندية؟ / كيف حالك؟" },
      ],
      wrong: { wrong: "نغمة مسطحة عند الرد بـ Proszę أو Dziękuję", right: "ارتفاع لطيف على المقطع المنبور للترحاب والود", whyAr: "التنغيم المتزن يميز اللباقة البولندية الرسمية والودية." },
    },
    exceptionsLoanwords: {
      summaryAr: "النبر الشاذ على المقطع الثالث من الآخر في الكلمات اللاتينية (-ika / -yka) وتكييف الدخيل.",
      items: [
        { grapheme: "Antepenultimate Stress (-ika / -yka)", ipa: "...ˈσ.i.ka", approxAr: "كلمات مثل muzyka, matematyka, logika تُنبر في الثالث من الآخر!", word: "MU-zy-ka, ma-te-MA-ty-ka, FI-zy-ka, u-ni-wer-SY-tet", meaningAr: "موسيقى، رياضيات، فيزياء، جامعة" },
      ],
      wrong: { wrong: "نبر آخر مقطع قبل الأخير في muzyka ('muZYka')", right: "MU-zy-ka وgrama-TY-ka خطأ مقابل gra-MA-ty-ka الصواب!", whyAr: "هذه المجموعة العلمية هي الاستثناء الأشهر لقاعدة قبل الأخير في البولندية." },
    },
  },

  uk: {
    lang: "uk",
    nameAr: "الأوكرانية",
    nativeName: "Українська",
    scriptNameAr: "الأبجدية السيريلية الأوكرانية (33 حرفاً)",
    alphabetPart1: {
      summaryAr: "الحروف الأوكرانية المميزة عن الروسية: Г (/ɦ/ هاء مجهورة)، Ґ (/ɡ/)، И (/ɪ/)، І (/i/)، Ї (/ji/).",
      items: [
        { grapheme: "Г (/ɦ/) vs Ґ (/ɡ/)", ipa: "ɦ / ɡ", approxAr: "Г الأكثر شيوعاً تُنطق هاءً حنجرية مجهورة لينة! أما Ґ فجيم قاهرية صلبة", word: "гора (/ɦɔˈra/ جبل), говорити (/ɦ/), ґудзик (/ˈɡudzik/ زر)", meaningAr: "جبل، يتكلم، زر" },
        { grapheme: "И (/ɪ/) vs І (/i/) vs Ї (/ji/)", ipa: "ɪ / i / ji", approxAr: "И إِ مخففة وسطية (غير الـ И الروسية!)؛ І كسرة حادة؛ Ї ياء+كسرة", word: "ми (/mɪ/ نحن), стіл (/stil/ طاولة), Україна (/ukraˈjinɐ/)", meaningAr: "نحن، طاولة، أوكرانيا" },
      ],
      wrong: { wrong: "نطق Г كجيم قاهرية أو И الأوكرانية ككسرة حادة /i/", right: "Г = /ɦ/ حلقية لطيفة في 99% من الكلمات، وИ = /ɪ/ مفتوحة قليلاً كالـ i في bit!", whyAr: "هذان الحرفان هما الفارق السمعي الأول الذي يميز الأوكرانية فوراً عن الروسية." },
    },
    alphabetPart2: {
      summaryAr: "الأحرف الأوكرانية Е (/ɛ/) مقابل Є (/jɛ/)، والـ Щ (/ʃtʃ/ = ش-تش!)، والفاصلة العليا (').",
      items: [
        { grapheme: "Е (/ɛ/) vs Є (/jɛ/) & Щ (/ʃtʃ/)", ipa: "ɛ / jɛ / ʃtʃ", approxAr: "Е صافية مفتوحة بلا ياء؛ Є تبدأ بياء؛ Щ تنطق ش+تش بوضوح لا شيناً مرققة فقط!", word: "весна, є (/jɛ/ يوجد), борщ (/bɔrʃtʃ/), щастя", meaningAr: "ربيع، يوجد، بورش، سعادة" },
        { grapheme: "Ў/В آخر الكلمة (/w/)", ipa: "w~u̯", approxAr: "تنقلب В آخر المقطع وقبل ساكن إلى واو مدورة ناعمة (/w/)!", word: "любов (/lʲuˈbɔw/), правда (/ˈprawdɐ/), сказав (/skɐˈzaw/)", meaningAr: "حب، حقيقة، قال" },
      ],
      wrong: { wrong: "نطق В في любов أو вчора كـ /f/ أو /v/ مهموسة كما في الروسية", right: "في الأوكرانية لا تنهمس В لـ f بل تصبح /w/ لينة!", whyAr: "انقلاب В لـ /w/ هو ما يعطي الأوكرانية نعومتها الغنائية." },
    },
    vowelMatrix: {
      summaryAr: "الأوكرانية تحافظ على وضوح الصوائت غير المنبورة (عكس الروسية — لا Аканье!).",
      items: [
        { grapheme: "No O-to-A Reduction (Окання)", ipa: "ɔ / e", approxAr: "تبقى O واضحةً /ɔ/ حتى بدون نبر!", word: "молоко (/mɔɫɔˈkɔ/), добре (/ˈdɔbrɛ/), місто (/ˈmistɔ/)", meaningAr: "حليب، جيد، مدينة" },
      ],
      wrong: { wrong: "قراءة молоко كـ 'مالاكو' بالطريقة الروسية", right: "/mɔɫɔˈkɔ/ بثلاث واوات خفيفة واضحة!", whyAr: "عدم اختزال O إلى A أكبر قاعدة تنقي نطقك الأوكراني." },
    },
    positionalConsonants: {
      summaryAr: "عدم همس آخر الساكن المجهور في الأوكرانية (дуб تبقى B، град تبقى D)!",
      items: [
        { grapheme: "Preserved Final Voicing", ipa: "b / d / ɡ / z / ʒ", approxAr: "خلافاً للروسية والبولندية، تبقى السواكن المجهورة مجهورةً في النهاية!", word: "дуб (/dub/ بلوط), мед (/mɛd/ عسل), ніж (/niʒ/ سكين)", meaningAr: "بلوط، عسل، سكين" },
      ],
      wrong: { wrong: "همس دال мед إلى /t/ أو باء дуб إلى /p/", right: "انطق الباء والدال والجيم كاملة الجهر آخر الكلمة", whyAr: "حفظ الجهر في النهاية يحفظ التمييز في عشرات الأزواج الصغرى الأوكرانية." },
    },
    clusters: {
      summaryAr: "الثنائيات المجهورة ДЗ (/dz/) وДЖ (/dʒ/) الملتصقة وتتابع السواكن.",
      items: [
        { grapheme: "ДЗ & ДЖ Affricates", ipa: "dz / dʒ", approxAr: "صوت واحد ملتحم في الجذر", word: "дзеркало (مرآة), бджола (نحلة), джаз", meaningAr: "مرآة، نحلة، جاز" },
      ],
      wrong: { wrong: "تفكيك د و ز في дзеркало", right: "/ˈdzɛrkɐɫɔ/ ملتصقة في ضربة واحدة", whyAr: "ينتقل هذا الالتحام إلى كلمات شائعة مثل дзвонити (يتصل هاتفياً)." },
    },
    syllablesSilent: {
      summaryAr: "تشديد السواكن المضعفة (Подвоєння) وحروف الصامتة الخفيفة (т في шістнадцять)، ودور الفاصلة (').",
      items: [
        { grapheme: "Gemination (-нн-, -тт-, -лл-)", ipa: "nʲː / tʲː", approxAr: "إطالة رقيقة للساكن المرقق المضعف", word: "життя (/ʒɪˈtʲːa/ حياة), знання (/znɐˈnʲːa/ معرفة)", meaningAr: "حياة، معرفة" },
        { grapheme: "Apostrophe (Апостроф ')", ipa: "C + j", approxAr: "يمنع الترقيق قبل я/ю/є/ї ويطلق ياءً صريحة", word: "сім'я (/simˈja/), п'ять (/pjatʲ/), м'ясо", meaningAr: "عائلة، خمسة، لحم" },
      ],
      wrong: { wrong: "نطق п'ять بترقيق الميم والياء ملتصقتين", right: "افصل الباء صلبة ثم انطق ياء واضحة: /pjatʲ/", whyAr: "الأبوستروف الأوكراني يفصل الساكن عن الحركة اليائية بوضوح تام." },
    },
    suffixStress: {
      summaryAr: "تحرك النبر الأوكراني وتناوب О/Е مع І في المقاطع المغلقة (кінь→коня، ніч→ночі).",
      items: [
        { grapheme: "Stress Mobility & O/E ↔ I Alternation", ipa: "i ↔ ɔ", approxAr: "مواضع النبر تفرق معاني كاملة في الأوكرانية", word: "за́мок (قلعة) vs замо́к (قفل) — бра́ти vs брати́", meaningAr: "قلعة vs قفل — يأخذ vs إخوة" },
      ],
      wrong: { wrong: "إهمال حفظ موضع النبر مع المفردات الجديدة", right: "تدرّب على التناوب في الجمع مثل місто→міста́، вікно→ві́кна", whyAr: "التنبه للنبر يفرق الأفعال عن الأسماء والجموع." },
    },
    connectedSpeech: {
      summaryAr: "قاعدة التناغم الصوتي العجيبة في الأوكرانية (Чергування у/в وі/й): تبدل حروف العطف حسب الحرف المجاور!",
      items: [
        { grapheme: "Euphony Alternation (у↔в, і↔й, з↔із↔зі)", ipa: "u~w / i~j", approxAr: "لضمان انسياب الكلام بلا التقاء صعب، تتغير في/و/مع تبعاً للسياق!", word: "у Києві vs в Одесі — брат і сестра vs мама й тато", meaningAr: "في كييف vs في أوديسا — أخ وأخت vs أم وأب" },
      ],
      wrong: { wrong: "حشر 3 سواكن ثقيلة مثل 'в школі' خطأً بدل 'у школі'", right: "بعد ساكن وقبل ساكن استعمل у وі، وبين صائتين استعمل в وй!", whyAr: "هذه القاعدة تجعل الأوكرانية من أعذب لغات العالم وأكثرها لحنيةً وتدفقاً (Милозвучність)." },
    },
    intonation: {
      summaryAr: "التنغيم السؤالي بأداة Чи والمنحنى الغنائي الأوكراني.",
      items: [
        { grapheme: "Questions with Чи", ipa: "↗", approxAr: "ارتفاع لطيف عند الكلمة المقصودة في سؤال Чи", word: "Чи ви розумієте? ↗ / Як вас звати? ↘", meaningAr: "هل تفهمون؟ / ما اسمكم؟" },
      ],
      wrong: { wrong: "تكلف وقفات متقطعة بين حروف الجر", right: "التزم بانسيابية التنغيم الموصول بين العبارات", whyAr: "مراعاة موسيقى الفواصل تعطي عباراتك أوكرانية أصيلة." },
    },
    exceptionsLoanwords: {
      summaryAr: "قاعدة التسعة (Правило дев'ятки) في نطق И مقابل І في الدخيل الأوروبي، والحفاظ على Ґ.",
      items: [
        { grapheme: "Rule of Nine (д, т, з, с, ц, ж, ш, ч, р + и)", ipa: "ɪ", approxAr: "بعد الحروف التسعة في الدخيل تكتب وتنطق и بدل і", word: "університет, таксі, дисципліна, євро, фізика", meaningAr: "جامعة، تاكسي، انضباط، يورو، فيزياء" },
      ],
      wrong: { wrong: "ترقيق т/д قبل ي في الدخيل على غير القياس الأوكراني", right: "قراءة ти, ди, си في الكلمات الأجنبية صلبة خفيفة بالـ и", whyAr: "قانون التسعة يحكم نطق وكتابة مئات المصطلحات الدولية." },
    },
  },

  cs: {
    lang: "cs",
    nameAr: "التشيكية",
    nativeName: "Čeština",
    scriptNameAr: "الأبجدية التشيكية (مع العلامات ˇ و´)",
    alphabetPart1: {
      summaryAr: "نظام التشيكية الذكي: الكارون (Háček ˇ) لتحويل الحرف، والشدة (Čárka ´) لمد الحركة لا النبر!",
      items: [
        { grapheme: "Č (/tʃ/), Š (/ʃ/), Ž (/ʒ/), Ř (/r̝/)", ipa: "tʃ / ʃ / ʒ / r̝", approxAr: "تش / ش / چ / راء صفيرية فريدة!", word: "čaj (شاي), škola (مدرسة), život (حياة), řeka (نهر)", meaningAr: "شاي، مدرسة، حياة، نهر" },
        { grapheme: "C (/ts/), Ch (/x/), H (/ɦ/)", ipa: "ts / x / ɦ", approxAr: "C تس؛ Ch خاء؛ H هاء عميقة مجهورة", word: "cena (سعر), chléb (خبز), hora (جبل)", meaningAr: "سعر، خبز، جبل" },
      ],
      wrong: { wrong: "فهم العلامة المائلة (á, é, í, ó, ú, ý) على أنها علامة نبر!", right: "العلامة (Čárka ´) في التشيكية تعني فقط إطالة الصائت (طول الزمن)، والنبر دائماً على المقطع الأول!", whyAr: "الفصل التام بين طول الصائت وموضع النبر أهم سر في التشيكية." },
    },
    alphabetPart2: {
      summaryAr: "الحروف الرقيقة Ď, Ť, Ň وĚ المميزة والصوت الأسطوري Ř.",
      items: [
        { grapheme: "Ď, Ť, Ň & Di/Ti/Ni", ipa: "ɟ / c / ɲ", approxAr: "ترقيق حنكي لطيف (أشبه بدي/تي/ني ملتحمة)؛ i ترقق d/t/n تلقائياً!", word: "děkuji (/ˈɟɛkujɪ/), tělo (/ˈcɛlɔ/), něco, nic (/ɲɪts/)", meaningAr: "شكراً، جسم، شيء، لا شيء" },
        { grapheme: "Ř (R s háčkem)", ipa: "r̝", approxAr: "نطق R مدحرجة وЖ معاً في آن واحد!", word: "tři (ثلاثة), dobře (جيداً), Dvořák", meaningAr: "ثلاثة، جيداً، دفورجاك" },
      ],
      wrong: { wrong: "فصل Ř إلى 'ر + ج' متتابعتين ('درجوبري')", right: "رفع طرف اللسان للاهتزاز مع إبقاء مجرى الصفير مستمراً في نفس اللحظة: dobrze", whyAr: "إتقان Ř يبدأ بتكرار 'ت-ج' سريعاً حتى تمتزجا في ذبذبة واحدة." },
    },
    vowelMatrix: {
      summaryAr: "الأزواج الزمنية الخمسة القصيرة والطويلة + ů (مع الدائرة = ú) + ou.",
      items: [
        { grapheme: "a/á, e/é, i/í, o/ó, u/ú(ů)", ipa: "a~aː / ɛ~ɛː / ɪ~iː / o~oː / u~uː", approxAr: "كل طويل يساوي ضعف زمن القصير ويميز المعنى", word: "byt (شقة) vs být (يكون) — pán (سيد) vs pan", meaningAr: "شقة vs يكون — سيد" },
      ],
      wrong: { wrong: "الخلط بين Ú وŮ في النطق", right: "Ú (أول الكلمة) وŮ (وسطها وآخرها) لهما نفس الصوت /uː/ تماماً!", whyAr: "كلاهما مد أو؛ مثل dům (بيت) وúkol (مهمة)." },
    },
    positionalConsonants: {
      summaryAr: "كيف تشتغل Ě بعد كل حرف، وهمس آخر الكلمة في التشيكية.",
      items: [
        { grapheme: "Ě Behavior (dě/tě/ně vs bě/pě/vě vs mě)", ipa: "ɟɛ~cɛ~ɲɛ / bjɛ / mɲɛ", approxAr: "بعد d/t/n ترققها؛ بعد b/p/v تضيف ياءً؛ وبعد m تصير mně!", word: "děti, pěkný (/ˈpjɛkniː/), město (/ˈmɲɛstɔ/)", meaningAr: "أطفال، جميل، مدينة" },
        { grapheme: "Final Devoicing", ipa: "p, t, k, f, s, ʃ, r̝̊", approxAr: "السواكن المجهورة تصبح مهموسة عند الوقف", word: "led (/lɛt/), muž (/muʃ/), krev (/krɛf/)", meaningAr: "جليد، رجل، دم" },
      ],
      wrong: { wrong: "قراءة město كـ 'me-sto' بلا نون أو ياء", right: "/ˈmɲɛstɔ/ بصوت م-ني-ستو سريع", whyAr: "قاعدة Ě بعد m=mně وp/b/v/f=pje مضطردة بلا استثناء." },
    },
    clusters: {
      summaryAr: "المقاطع بلا صوائت في التشيكية! حيث تقوم R وL مقام الصائت في وسط الكلمة (Strč prst skrz krk).",
      items: [
        { grapheme: "Syllabic R & L (بدون أي صائت!)", ipa: "r̩ / l̩", approxAr: "يتحول R أو L لنواة مقطع حاملة للنبر", word: "prst (إصبع), krk (رقبة), vlk (ذئب), Brno, Vltava", meaningAr: "إصبع، عنق، ذئب، برنو، فلتافا" },
      ],
      wrong: { wrong: "إقحام حركة 'أو/إي' قبل r/l في krk أو vlk", right: "مد R أو L الصوتية نفسها كمقطع نقي صاعد بلا أي حرف علة!", whyAr: "أشهر خصائص التشيكية والسلوفاكية الصوتية على مستوى العالم." },
    },
    syllablesSilent: {
      summaryAr: "غياب الحروف الصامتة مع أهمية فك الحروف المركبة والهمزة الفاصلة الخفيفة قبل الصوائت.",
      items: [
        { grapheme: "Glottal Stop Boundary (/ʔ/)", ipa: "ʔV", approxAr: "تفصل التشيكية بين البادئة الساكنة والصائت بهمزة لطيفة", word: "v autě, na okně, neexistuje", meaningAr: "في السيارة، على النافذة، غير موجود" },
      ],
      wrong: { wrong: "مزج آخر البادئة بالصائت كـ Liaison فرنسي", right: "أظهر انفصالاً نظيفاً واضحاً قبل كل بداية صائتية", whyAr: "توضيح الحدود بين الكلمات يزيد وضوح التشيكية." },
    },
    suffixStress: {
      summaryAr: "قاعدة النبر الحديدية على المقطع الأول، وانتقال النبر إلى حرف الجر الأحادي أمام الاسم!",
      items: [
        { grapheme: "Initial Stress + Preposition Pull", ipa: "ˈPrep + N", approxAr: "النبر على الأول، وحرف الجر الأحادي (na, do, v, za, po) يسحب النبر من الاسم!", word: "PRAha → DO Pra-hy / ŠKOla → VE ško-le / BRno → NA Br-no", meaningAr: "براغ←إلى براغ / مدرسة←في المدرسة" },
      ],
      wrong: { wrong: "نبر المقطع الممدود بالشرطة (á/í) في نهاية الكلمة مثل proSÍM أو děKUJI!", right: "النبر دائماً في الأول: PRO-sím، DĚ-ku-ji، PO-čí-tač!", whyAr: "قاعدة سحب حرف الجر للنبر واختلاف النبر عن الطول هما جوهر النطق التشيكي." },
    },
    connectedSpeech: {
      summaryAr: "التشيكية العامية (Obecná čeština) وتغيّر é→ý/í وý→ej.",
      items: [
        { grapheme: "Colloquial Spoken Shifts", ipa: "iː / ej", approxAr: "في براغ، تصير dobrý ← dobrej وdobré ← dobrý", word: "dobrý den → dobrej / nové město → nový", meaningAr: "جيد / جديد" },
      ],
      wrong: { wrong: "إهمال أشكال الكلام العامية في الأفلام التشيكية", right: "تعرّف على أن نهايات -ej الشفهية تقابل -ý الفصحى", whyAr: "التشيكية فيها ازدواج لغوي حي بين الكتابة والشارع." },
    },
    intonation: {
      summaryAr: "النبرة الصاعدة-الهابطة المتوازنة في أسئلة نعم/لا، ونبرة التهدئة آخر الجملة.",
      items: [
        { grapheme: "Question & Statement Cadences", ipa: "↗ / ↘", approxAr: "نبرة دافئة على الأول وارتفاع معتدل في الختام للأسئلة", word: "Mluvíte česky? ↗ / Kde bydlíte? ↘", meaningAr: "هل تتكلم التشيكية؟ / أين تسكن؟" },
      ],
      wrong: { wrong: "تشديد آخر الكلمة في التساؤل على طريقة اللغات الرومانسية", right: "أبقِ النبر في الأول وارفع اللحن بلطف عند الختام", whyAr: "الحفاظ على نبر الأول يمنع اختلال الطول الصائتي للمقاطع." },
    },
    exceptionsLoanwords: {
      summaryAr: "تأقلم الدخيل الدولي في التشيكية بخصوص di, ti, ni في الكلمات الأجنبية.",
      items: [
        { grapheme: "Hard di/ti/ni in Loanwords", ipa: "dɪ / tɪ / nɪ", approxAr: "استثناء شهير: لا ترقّق d/t/n في الكلمات الأجنبية!", word: "rádio (/ˈraːdɪjo/), univerzita (/t/), diktát (/dɪ/)", meaningAr: "راديو، جامعة، إملاء" },
      ],
      wrong: { wrong: "ترقيق ti في univerzita أو di في rádio كأنها تشيكية أصيلة", right: "الكلمات الدولية تُقرأ بـ d, t, n صلبة عادية حتى أمام i", whyAr: "أكبر شاذ منتظم في القراءة التشيكية: الأجنبي لا يُرقَّق!" },
    },
  },

  sk: {
    lang: "sk",
    nameAr: "السلوفاكية",
    nativeName: "Slovenčina",
    scriptNameAr: "الأبجدية السلوفاكية (46 حرفاً — الأطول بأوروبا)",
    alphabetPart1: {
      summaryAr: "الأبجدية السلوفاكية الأولى مع الـ Ä الصائتة، والـ Ô المزدوجة (/u̯ɔ/)، والـ Dz/Dž.",
      items: [
        { grapheme: "Ô (/u̯ɔ/) & Ä (/ɛ~æ/)", ipa: "u̯ɔ / ɛ", approxAr: "Ô تساوي وُأو مدمجة (kôň = كُوون)؛ Ä إيه مفتوحة", word: "kôň (حصان), stôl (طاولة), mäso (لحم), päť (خمسة)", meaningAr: "حصان، طاولة، لحم، خمسة" },
        { grapheme: "Dz & Dž & Ch & H", ipa: "dz / dʒ / x / ɦ", approxAr: "تحسب كحروف مستقلة في الأبجدية السلوفاكية", word: "medzi (بين), džús (عصير), chlieb, hora", meaningAr: "بين، عصير، خبز، جبل" },
      ],
      wrong: { wrong: "نطق Ô كـ O عادية في stôl أو pôjdem", right: "ابدأ بواو انزلاقية قصيرة نحو O: /stu̯ɔl/, /pu̯ɔjɟɛm/", whyAr: "الحرف Ô فريد في السلوفاكية (يناسب uo في بعض اللغات السلافية)." },
    },
    alphabetPart2: {
      summaryAr: "الأربعة الرقيقة السلوفاكية (Ď, Ť, Ň, Ľ) والفرق بين L المرققة Ľ وL المفردة!",
      items: [
        { grapheme: "Ľ /ľ/ vs L /l/", ipa: "ʎ / l", approxAr: "لام لينة كـ gli الإيطالية vs لام عادية؛ ترققها e وi غالباً", word: "ľudia (/ˈʎuɟɪ̯a/ ناس), nedeľa, lístok, les", meaningAr: "ناس، الأحد، تذكرة، غابة" },
        { grapheme: "Ŕ & Ĺ الطويلتان", ipa: "r̩ː / l̩ː", approxAr: "أصوات ساكنة مشدودة الطول تحمل المقطع بلا صائت!", word: "vŕba (صفصاف), kĺb (مفصل), stĺp (عمود)", meaningAr: "صفصاف، مفصل، عمود" },
      ],
      wrong: { wrong: "إغفال طول ŕ وĺ أو دمج ľ في l", right: "مدّ الاهتزاز في vŕba وstĺp بضعف الزمن العادي", whyAr: "السلوفاكية تنفرد بأصوات R وL المقطعية الطويلة جداً!" },
    },
    vowelMatrix: {
      summaryAr: "الصوائت الطويلة، المدغومات السلوفاكية (ia, ie, iu, ô)، وقانون التناوب الزمني (Rytmický zákon).",
      items: [
        { grapheme: "Rhythmic Law (القانون الإيقاعي)", ipa: "Vː + V", approxAr: "في السلوفاكية لا يأتي صائتان طويلان متتاليان! يُقصر الثاني تلقائياً", word: "krásny → krásna (قصيرة!) عكس dobrý → dobrá (طويلة)", meaningAr: "جميل / جميلة" },
        { grapheme: "Diphthongs (ia, ie, iu, ô)", ipa: "ɪ̯a / ɪ̯ɛ / ɪ̯u / u̯ɔ", approxAr: "تُحسب كمقطع طويل واحد منسجم", word: "biely (أبيض), priateľ (صديق)", meaningAr: "أبيض، صديق" },
      ],
      wrong: { wrong: "مد اللاحقة بعد جذر طويل مثل 'krásná'", right: "القانون الإيقاعي يمنع طولين متجاورين: krásna تُقصر آخِرها!", whyAr: "هذا القانون الإيقاعي الفريد يضبط توازن السلوفاكية الموسيقي تلقائياً." },
    },
    positionalConsonants: {
      summaryAr: "ملاحظة التليين перед E وI (d, t, n, l تصبح ď, ť, ň, ľ)، وعدم التليين مع بعض الكلمات.",
      items: [
        { grapheme: "de/te/ne/le vs di/ti/ni/li", ipa: "ɟɛ, cɛ, ɲɛ, ʎɛ", approxAr: "حروف E وI تلين D/T/N/L تلقائياً دون علامة على الساكن", word: "deti (/ˈɟɛcɪ/), ten / tichý, nie (/ɲɪ̯ɛ/)", meaningAr: "أطفال، هادئ، لا" },
      ],
      wrong: { wrong: "قراءة nie أو deti بصلابة", right: "/ɲɪ̯ɛ/, /ˈɟɛcɪ/ بترقيق ناعم في المخرج", whyAr: "بالمقابل تبقى de/te/ne صلبة غالباً في الدخيل مثل telefón." },
    },
    clusters: {
      summaryAr: "التقاء السواكن السلافية والتدفق الصوتي عبر المقطع المقطوع بـ r/l.",
      items: [
        { grapheme: "Syllabic R/L & Clusters", ipa: "smr / krt / stv", approxAr: "انزلاق متصل عبر الجذور السلافية", word: "smrť (موت), prvý (أول), štvrť (ربع)", meaningAr: "موت، أول، ربع" },
      ],
      wrong: { wrong: "نطق 'أو' بين štv و r في štvrť", right: "ش-ت-ف-ر-تْـشْ في نبضة مقطعية صافية على R", whyAr: "الارتكاز على صوت R يُغني عن أي صائت زائد." },
    },
    syllablesSilent: {
      summaryAr: "وضوح القراءة السلوفاكية وعدم إسقاط السواكن مع حفظ الممدودات.",
      items: [
        { grapheme: "Clear Phonemic Orthography", ipa: "1:1", approxAr: "كل رمز له صوت ثابت في السياق القياسي", word: "prosím, ďakujem, dobrý večer", meaningAr: "من فضلك، شكراً، مساء الخير" },
      ],
      wrong: { wrong: "اختزال الـ o غير المنبورة كالروسية", right: "حافظ على نقاء كل o وe حتى لو كانت غير منبورة", whyAr: "السلوفاكية كالتشيكية تحفظ جميع حركاتها بلا شوا." },
    },
    suffixStress: {
      summaryAr: "نبر المقطع الأول دائماً وسحب حرف الجر الأحادي للنبر.",
      items: [
        { grapheme: "Initial Stress & Preposition Rule", ipa: "ˈσ...", approxAr: "الأول دائماً مع سحب الحرف الأحادي", word: "BRA-ti-sla-va, DO ško-ly, NA sto-le", meaningAr: "براتيسلافا، إلى المدرسة، على الطاولة" },
      ],
      wrong: { wrong: "نبر المقطع الثاني الطويل في Bra-ti-SLA-va أو po-čí-TAČ", right: "BRA-ti-sla-va, PO-čí-tač (الطول لا يعني النبر)", whyAr: "النبر السلوفاكي مرسى إيقاعي ثابت في بداية الكلمة." },
    },
    connectedSpeech: {
      summaryAr: "الجهر والهمس التتابعي في التقاء الكلمات (أمام مجهور تتحول p/t/k/s إلى b/d/g/z!)، ميزة سلوفاكية واضحة.",
      items: [
        { grapheme: "Regressive Voicing Across Words", ipa: "C_voiced", approxAr: "في السلوفاكية، الحرف المهموس الأخير أمام كلمة تبدأ بمجهور أو صائت يتجاهر أحياناً!", word: "brat ide (/brad ˈɪɟɛ/), náš dom (/naːʒ ˈdɔm/)", meaningAr: "الأخ يذهب، بيتنا" },
      ],
      wrong: { wrong: "تكلف همس التاء بقسوة قبل صائت في brat je", right: "السلاسة الطبيعية تُجاهر التاء قليلاً عند الوصل بـ je/dom", whyAr: "هذه القاعدة السلوفاكية-المجاور تعطي الكلام ترابطاً أملس جداً." },
    },
    intonation: {
      summaryAr: "نغمة الأسئلة الدافئة والمجاملة السلوفاكية القياسية.",
      items: [
        { grapheme: "Rising Politeness Curves", ipa: "↗ / ↘", approxAr: "صعود لطيف في الختام للأسئلة التقريرية", word: "Ako sa máte? ↘ / Rozumiete mi? ↗", meaningAr: "كيف حالكم؟ / هل تفهمونني؟" },
      ],
      wrong: { wrong: "تشديد اللاحقة -te في آخر الفعل عند الصعود", right: "أبقِ آخر الفعل رشيقاً مع صعود الطبقة اللطيف", whyAr: "نبرة سلوفاكيا الوسطى تتميز بالدفء اللحني والاعتدال." },
    },
    exceptionsLoanwords: {
      summaryAr: "حفظ صلابة de/te/ne/le في الدخيل الدولي وقراءة v أولاً ووسطاً (/v/) مقابل آخراً (/u̯/).",
      items: [
        { grapheme: "Final -v → /u̯/ & Hard Loanwords", ipa: "u̯ / tɛ", approxAr: "تتحول V إلى W آخر المقطع مثل dom→domov (/ˈdɔmɔu̯/)؛ وتثبت صلابة הדخيل", word: "Bratislava (/tɪ/), hotel (/tɛ/), domov (/u̯/), polievka (/u̯/)", meaningAr: "براتيسلافا، فندق، بيت، حساء" },
      ],
      wrong: { wrong: "نطق v كـ /f/ في конец الكلمات (مثل bratislav یا domov)", right: "في السلوفاكية تنزلق V آخر المقطع إلى /w/ اللطيفة: /ˈdɔmɔu̯/ لا /ˈdɔmɔf/!", whyAr: "هذه الميزة تميّز السلوفاكية مباشرة عن التشيكية جارتها." },
    },
  },

  hu: {
    lang: "hu",
    nameAr: "المجرية",
    nativeName: "Magyar",
    scriptNameAr: "الأبجدية المجرية (44 حرفاً)",
    alphabetPart1: {
      summaryAr: "حروف المجرية والتركيز على المفارقة الكبرى بين S (/ʃ/) وSZ (/s/)!",
      items: [
        { grapheme: "S (/ʃ/) vs SZ (/s/)", ipa: "ʃ / s", approxAr: "عكس العالم: S وحدها تُنطق شين! وSZ تساوي سين!", word: "sör (/ʃør/ بيرة), szép (/seːp/ جميل), köszönöm (/s/)", meaningAr: "بيرة، جميل، شكراً" },
        { grapheme: "CS (/tʃ/), C (/ts/), ZS (/ʒ/)", ipa: "tʃ / ts / ʒ", approxAr: "تش، تس، چ", word: "család (عائلة), cukor (سكر), zseb (جيب)", meaningAr: "عائلة، سكر، جيب" },
      ],
      wrong: { wrong: "قراءة Budapest بـ /s/ عادية!", right: "/ˈbudɒpɛʃt/ بالشين! لأن S المجرية شين دائماً!", whyAr: "هذه القاعدة تحل أشهر خطأ ينطقه الأجانب في اسم العاصمة نفسها!" },
    },
    alphabetPart2: {
      summaryAr: "الحروف المركبة الخاصة بالمجرية: GY (/ɟ/), NY (/ɲ/), TY (/c/), LY (/j/), DZ, DZS.",
      items: [
        { grapheme: "GY, TY, NY, LY", ipa: "ɟ / c / ɲ / j", approxAr: "GY مثل جيم لينة/دي؛ NY مثل ني؛ LY تساوي ياءً خالصة!", word: "magyar (/ˈmɒɟɒr/), lány (بنت), kutya (كلب), lyuk (/juk/ ثقب)", meaningAr: "مجري، فتاة، كلب، ثقب" },
      ],
      wrong: { wrong: "نطق G في magyar كجيم قاهرية صلبة 'ماغيار'", right: "/ˈmɒɟɒr/ بملامسة وسط اللسان لسقف الحنك في صوت لين واحد", whyAr: "التركيبة gy لا تنطق /ɡj/ منفصلين بل صوتاً موحداً /ɟ/." },
    },
    vowelMatrix: {
      summaryAr: "نظام الـ 14 صائتاً في المجرية: أزواج الطول الفارقة (a/á, e/é, i/í, o/ó, ö/ő, u/ú, ü/ű)!",
      items: [
        { grapheme: "A (/ɒ/) vs Á (/aː/) & E (/ɛ/) vs É (/eː/)", ipa: "ɒ~aː / ɛ~eː", approxAr: "تختلف طولاً ونوعاً: a مدورة قصيرة، á مفتوحة طويلة!", word: "kar (ذراع) vs kár (خسارة) — szel vs szél (ريح)", meaningAr: "ذراع vs خسارة — يقطع vs ريح" },
        { grapheme: "Ö/Ő & Ü/Ű (المضمومة المزدوجة)", ipa: "ø~øː / y~yː", approxAr: "شرطتان فوق الحرف = طويلة جداً!", word: "köszönöm / nő (امرأة) — fül (أذن) / tűz (نار)", meaningAr: "شكراً / امرأة — أذن / نار" },
      ],
      wrong: { wrong: "نطق a المجرية القصيرة بفتح كالـ á", right: "A القصيرة في المجرية مستديرة خلفية /ɒ/ بين الألف والضمة (مثل hot البريطانية)؛ بينما Á مفتوحة تماماً!", whyAr: "لذلك كلمة Magyarország تبدأ بالضم الخفيف /mɒɟɒr/." },
    },
    positionalConsonants: {
      summaryAr: "إطالة السواكن المضعفة (حتى المكونة من حرفين: ssz, ggy, nny, ccs) والتجاهر/الهمس التتابعي.",
      items: [
        { grapheme: "Digraph Doubling (ssz, ccs, nny)", ipa: "sː / tʃː / ɲː", approxAr: "يتضاعف الحرف الأول فقط خطاً لكن الصوت كله مشدد!", word: "hosszú (/ˈhosːuː/ طويل), könnyű (/ˈkøɲːyː/ سهل), öccse", meaningAr: "طويل، سهل، أخوه الأصغر" },
      ],
      wrong: { wrong: "قراءة ssz كـ 'ش+س' بدل سين مشددة!", right: "sz+sz تختصر خطاً لـ ssz وتُلفظ سيناً طويلة فقط (/sː/)!", whyAr: "كذلك sz+sz=ssz، وcs+cs=ccs، وgy+gy=ggy، وly+ly=lly!" },
    },
    clusters: {
      summaryAr: "التقاء السواكن عبر حدود اللواحق اللصيقة وتبادل الجهر والهمس التلقائي.",
      items: [
        { grapheme: "Suffix Consonant Clusters", ipa: "kt / pb / zb", approxAr: "تتآلف السواكن بالهمس أو الجهر عند تلاقي اللاحقة بالجذر", word: "szépben → /zɛbːɛn/ في نطق سريع / négy + szer → /neːtsːɛr/", meaningAr: "جميل في / أربع مرات" },
      ],
      wrong: { wrong: "تثقيل التقاء اللواحق دون تكييف الحنجرة", right: "الهمس والجهر التراجعي يجعلان t+sz=/tsː/ وd+sz=/tsː/ طبيعياً جداً", whyAr: "أمثلة يومية مثل tetszik (/ˈtɛtsːik/ يعجبني) وjátszik تتبع نفس الاندماج." },
    },
    syllablesSilent: {
      summaryAr: "غياب الحروف الصامتة مع حفظ طول كل ساكن وصائت بدقة رياضية.",
      items: [
        { grapheme: "Zero Silent Letters + Geminates", ipa: "Cː", approxAr: "كل رمز مسموع وكل حرف مزدوج ممسوك", word: "reggel (صباح), kedd (الثلاثاء), hallom (أسمعه)", meaningAr: "صباح، الثلاثاء، أسمعه" },
      ],
      wrong: { wrong: "تجاهل تشديد الـ gg في reggel أو ll في kell", right: "إمساك الساكن المزدوج مثل الشدة العربية يحفظ الفارق بين halom (كومة) وhallom (أسمع)!", whyAr: "في المجرية طول الصائت وطول الساكن مستقلان تماماً ويمكن أن يأتيا معاً!" },
    },
    suffixStress: {
      summaryAr: "النبر الثابت الصارم 100% على المقطع الأول، حتى مع اللواحق الطويلة!",
      items: [
        { grapheme: "Strict First-Syllable Stress", ipa: "ˈσ...", approxAr: "النبر على الأول دائماً والبقية بتوازن طولي واضح", word: "MA-gyar-or-szág, KÖ-szö-nöm, E-gye-te-me-ken", meaningAr: "المجر، شكراً، في الجامعات" },
      ],
      wrong: { wrong: "نبر المقطع الطويل في آخر الكلمة مثل ma-GYA-rOr-SZÁG أو kö-szö-NÖM", right: "دائماً الأول: KÖ-szö-nöm، BU-da-pest، VI-szont-lá-tás-ra", whyAr: "مثل الفنلندية والتشيكية: المجرية تفصل النبر (المقطع الأول) عن الطول (الشرطة المائلة)." },
    },
    connectedSpeech: {
      summaryAr: "إدغام السواكن مع الأداة -val/-vel والاندماج النحوي في الكلام الطبيعي.",
      items: [
        { grapheme: "Assimilation of -val/-vel ('بـ / مع')", ipa: "C+v → Cː", approxAr: "تندمج V تماماً في آخر ساكن بالاسم!", word: "kéz + vel → kézzel (باليد) / busz + val → busszal (بالحافلة)", meaningAr: "باليد / بالحافلة" },
      ],
      wrong: { wrong: "قول 'kézvel' أو 'barátval'", right: "kézzel, baráttal بتضعيف الساكن الأخير تلقائياً", whyAr: "هذه اللاحقة الصوتية تتكرر يومياً في كل محادثة مجرية." },
    },
    intonation: {
      summaryAr: "النغمة الفريدة لأسئلة نعم/لا في المجرية: صعود ثم هبوط حاد في المقطع قبل الأخير-الأخير!",
      items: [
        { grapheme: "Rise-Fall Yes/No Question Contour (↗↘)", ipa: "↗↘", approxAr: "أشهر علامة تنغيم مجرية: تصعد النغمة في قبل الأخير ثم تهبط في الأخير!", word: "Jó volt? (هل كان جيداً؟) — Beszélsz magyarul? (المقطع -gyar- صاعد ثم -ul هابط)", meaningAr: "سؤال نعم/لا بدون أداة" },
      ],
      wrong: { wrong: "إبقاء النبرة عاليةً صاعدة حتى آخر صوت في الجملة كالإنجليزية", right: "ارفع المقطع قبل الأخير واهبط على الأخير (أو في الكلمة الثنائية اصعد واهبط في المقطع الأخير)", whyAr: "إتقان موجة القمة-ثم-الهبوط هو سر النبرة المجرية الفورية." },
    },
    exceptionsLoanwords: {
      summaryAr: "استخدام W وX وY وQ في الدخيل والأسماء التاريخية (مثل Széchenyi, Kossuth).",
      items: [
        { grapheme: "Historical Surname Spellings", ipa: "tʃ / ʃ / t", approxAr: "تحتفظ بعض الأسماء والألقاب النبيلة بتهجئة قديمة", word: "Kossuth (/ˈkoʃut/), Széchenyi (/ˈseːtʃeːɲi/), taxi", meaningAr: "كوشوت، سيشيني، تاكسي" },
      ],
      wrong: { wrong: "قراءة th في Kossuth كـ ثاء أو ch في Széchenyi كخاء", right: "تحتفظ الأسماء العائلية العريقة بتهجئتها الكلاسيكية رغم تحديث الإملاء العام", whyAr: "الوعي بأسماء الشوارع والمعالم المجرية يعينك في بودابست." },
    },
  },

  sr: {
    lang: "sr",
    nameAr: "الصربية",
    nativeName: "Српски",
    scriptNameAr: "الأبجديتان السيريلية واللاتينية (30 حرفاً، 1:1)",
    alphabetPart1: {
      summaryAr: "المعجزة الصوتية الصربية: خطان متطابقان صوتياً بنسبة 100% ('اكتب كما تنطق واقرأ كما كُتب')!",
      items: [
        { grapheme: "Cyrillic ↔ Latin 1:1 Mapping", ipa: "a, b, v, ɡ, d, ђ...", approxAr: "كل حرف سيريلي يقابله حرف لاتيني فريد بنطق ثابت تماماً", word: "Здраво = Zdravo / Кућа = Kuća / Хвала = Hvala", meaningAr: "مرحباً / بيت / شكراً" },
        { grapheme: "Ђ/Đ (/dʑ/) vs Џ/Dž (/dʒ/) & Ћ/Ć (/tɕ/) vs Ч/Č (/tʃ/)", ipa: "dʑ~dʒ / tɕ~tʃ", approxAr: "لينة مخففة (ђ/ћ) vs صلبة عميقة (џ/ч)", word: "ђак (تلميذ) vs џак (كيس) — ноћ (ليل) vs мач (سيف)", meaningAr: "تلميذ vs كيس — ليل vs سيف" },
      ],
      wrong: { wrong: "الخلط بين Љ (Lj) وЈ (J)، أو قراءة С السيريلية كـ S لا /s/!", right: "С/S=/s/, В/V=/v/, Н/N=/n/, Р/R=/r/, Х/H=/x/", whyAr: "الانتباه لهذه المشتركات الشكلية يمنع أي التباس بين الأبجديتين." },
    },
    alphabetPart2: {
      summaryAr: "الأحرف المركبة اللاتينية الفردية في السيريلية: Љ/Lj، Њ/Nj، Џ/Dž، والـ Ж/Ž وШ/Š.",
      items: [
        { grapheme: "Љ/Lj, Њ/Nj, Џ/Dž", ipa: "ʎ / ɲ / dʒ", approxAr: "في السيريلية حرف واحد، وفي اللاتينية حرفان يحسبان حرفاً واحداً!", word: "љубав = ljubav (حب), њива = njiva (حقل), џем = džem", meaningAr: "حب، حقل، مربى" },
        { grapheme: "Ж/Ž (/ʒ/), Ш/Š (/ʃ/), Ц/C (/ts/)", ipa: "ʒ / ʃ / ts", approxAr: "چ ناعمة، ش، تس دائماً", word: "жена = žena (امرأة), школа = škola, центар = centar", meaningAr: "امرأة، مدرسة، مركز" },
      ],
      wrong: { wrong: "نطق C اللاتينية في cena أو ulica كـ K أو S", right: "C في الصربية والكرواتية تساوي Ц السيريلية = /ts/ دائماً!", whyAr: "الكلمات الدولية مثل centar أو bicikl تنطق بالـ /ts/." },
    },
    vowelMatrix: {
      summaryAr: "نقاء الصوائت الخمسة + R المقطعية، وتمييز الصوائت القصيرة عن الطويلة دون علامات مكتوبة.",
      items: [
        { grapheme: "5 Pure Vowels + Syllabic R", ipa: "a, ɛ, i, ɔ, u, r̩", approxAr: "لا شوا في الصربية أبداً؛ R تحمل مقطعاً بمفردها!", word: "град (مدينة — طويلة) vs грaд (برد — قصيرة) — трг (ساحة)", meaningAr: "مدينة vs برد — ساحة" },
      ],
      wrong: { wrong: "تقصير أو إمالة الـ o غير المنبورة في Beograd أو dobro", right: "كل حرف صائت يحفظ صفاءه التام مهما ابتعد عن النبر", whyAr: "بوضوح حركاتها تشبه الصربية الإسبانية في صفاء الصوائت." },
    },
    positionalConsonants: {
      summaryAr: "الهمس/الجهر التتابعي في الوسط مع الحفاظ التام على جهر آخر الكلمة (град = d، зуб = b)!",
      items: [
        { grapheme: "Internal Assimilation Only (Final Stays Voiced)", ipa: "b, d, ɡ, z, ʒ", approxAr: "عكس الروسية والألمانية، لا ينهمس الساكن الأخير عند الوقف في الصربية!", word: "београд (/d/ صريحة), крв (/v/), грађани", meaningAr: "بلغراد، دم، مواطنون" },
      ],
      wrong: { wrong: "همس الدال آخر Београд إلى T ('بيوغرات')", right: "احفظ جهر الدال والزاي والباء في نهاية الكلمات الصربية", whyAr: "التمييز بين sat (ساعة) وsad (الآن) يعتمد على حفظ الدال الأخيرة مجهورة!" },
    },
    clusters: {
      summaryAr: "التجمعات السلافية مع الحفاظ على التدفق السلس في Трг وСрбија وПрви.",
      items: [
        { grapheme: "Syllabic R Clusters", ipa: "sr̩ / tr̩ɡ / pr̩", approxAr: "الراء تمنح النغمة والمقطع للساكنين حولها", word: "Србија (/ˈsr̩bija/), прст (إصبع), црн (أسود)", meaningAr: "صربيا، إصبع، أسود" },
      ],
      wrong: { wrong: "حشو كسرة واضحة بين S وR في Srbija ('سيربيا' بالإنجليزية)", right: "/ˈsr̩.bi.ja/ بدون ياء أو كسرة قبل الراء!", whyAr: "اسم البلاد نفسه Србија هو أبرز مثال على الراء المقطعية." },
    },
    syllablesSilent: {
      summaryAr: "الاستحالة الصوتية للساكن المضعف أو الحرف الصامت في الإملاء الفوكوفي الصربي!",
      items: [
        { grapheme: "Zero Silent Letters + Assimilated Orthography", ipa: "1:1", approxAr: "الإملاء الصربي يغير الكلمة خطياً لتطابق النطق تماماً!", word: "срце (← срдце سابقاً، سقطت د إملاءً ونطقاً), из + писати → исписати", meaningAr: "قلب، يكتب حتى النهاية" },
      ],
      wrong: { wrong: "البحث عن حروف مخفية في النص الصربي", right: "كل حرف أمامك يُنطق تماماً وكل حرف يسقط صوتاً يسقط من الكتابة", whyAr: "إصلاح فوك كارادجيتش جعل الصربية من أكثر أبجديات الأرض دقةً علمية." },
    },
    suffixStress: {
      summaryAr: "نظام النغمة الرباعية الصربي (قصير/طويل × صاعد/هابط) وقانون ألا يقع النبر على المقطع الأخير أبداً!",
      items: [
        { grapheme: "Never-Final Stress Rule", ipa: "...ˈσ.σ", approxAr: "في الكلمات متعددة المقاطع لا يُنبر المقطع الأخير مطلقاً!", word: "Бе-О-град (لا بیوگراد!), зе-МЉА, го-ВО-ри-ти", meaningAr: "بلغراد، أرض، يتكلم" },
      ],
      wrong: { wrong: "نبر المقطع الأخير في بلغراد أو نوفى ساد مثل BeoGRAD", right: "في الصربية القياسية: Be-O-grad وNO-vi SAD (كلمتان) لا يُنبر آخر أي كلمة متعددة المقاطع!", whyAr: "تجنب نبر المقطع الأخير يضبط فوراً إيقاعك الصربي." },
    },
    connectedSpeech: {
      summaryAr: "تأثر حروف الجر الأحادية (с/са، к/ка، у، на) مع الإدغام السريع بالاسم التالي.",
      items: [
        { grapheme: "Preposition Clitics (u/s/na/do)", ipa: "‿", approxAr: "حرف الجر الساكن يأخذ جهر/همس بداية الاسم التالي ويتحمل النبر أحياناً", word: "с тобом (/ˈstɔbɔm/), с другом (/ˈzdrʊɡɔm/), у граду (/u ˈɡradu/)", meaningAr: "معك، مع صديق، في المدينة" },
      ],
      wrong: { wrong: "نطق حرف الجر s/z مفصولاً عن الاسم", right: "أدغمه بسلاسة؛ وإذا تشابهت الصفيريات (с/ш/з/ж) فاستعمل صيغة sa", whyAr: "قاعدة sa вместо s قبل التجمعات تمنع أي عثرة لسانية." },
    },
    intonation: {
      summaryAr: "صيغتا الاستفهام 'Да ли...' و'...ли' والتنغيم المتزن المرن.",
      items: [
        { grapheme: "Da li vs Verb + li Questions", ipa: "↗", approxAr: "صعود لطيف عند الفعل المسؤول عنه مع أداة ли", word: "Да ли говорите српски? ↗ / Можете ли? ↗", meaningAr: "هل تتكلم الصربية؟ / هل تستطيع؟" },
      ],
      wrong: { wrong: "جعل الجملة الخبرية سؤالاً دائماً بدون da li/li في الفصحى", right: "أداة ли تُركّز الاستفهام على الكلمة التي تسبقها مباشرة بنبرة واضحة", whyAr: "استعمال da li يحدد بوضوح إيقاع السؤال الصربي المهذب." },
    },
    exceptionsLoanwords: {
      summaryAr: "تكييف الكلمات الأجنبية في الصربية بالكتابة الصوتية المباشرة (الأسماء والماركات!).",
      items: [
        { grapheme: "Phonetic Transcription of Foreign Names", ipa: "1:1", approxAr: "تكتب الصربية الأعلام الدولية صوتياً كما تلفظها!", word: "Њујорк (New York), такси, шекспир (Shakespeare), Википедија", meaningAr: "نيويورك، تاكسي، شكسبير، ويكيبيديا" },
      ],
      wrong: { wrong: "البحث عن التهجئة الإنجليزية في النصوص السيريلية الصربية", right: "اقرأ الكلمات الأجنبية صوتياً بالحروف الصربية كما هي مكتوبة!", whyAr: "هذه الميزة توفر عناء التخمين في قراءة الأسماء الأجنبية بالسيريلية." },
    },
  },

  bg: {
    lang: "bg",
    nameAr: "البلغارية",
    nativeName: "Български",
    scriptNameAr: "الأبجدية السيريلية البلغارية (30 حرفاً)",
    alphabetPart1: {
      summaryAr: "الحروف البلغارية وخاصة الحرف الشهير Ъ (/ɤ/) الذي ينتمي للغة البلغارية ذاتها!",
      items: [
        { grapheme: "Ъ (/ɤ/ Er Golyam)", ipa: "ɤ~ə", approxAr: "صائت وسطي-خلفي مغلق غير مدور (بين أو وإه، مثل a في about لكن أثبت وأعمق)", word: "България (/bɤɫˈɡarijɐ/), хляб (خبز), път (طريق), мъж (رجل)", meaningAr: "بلغاريا، خبز، طريق، رجل" },
        { grapheme: "Щ = /ʃt/ (شت!)", ipa: "ʃt", approxAr: "في البلغارية حرف Щ يُنطق دائماً 'شت' بوضوح تام!", word: "нощ (/nɔʃt/ ليل), щастие (/ˈʃtastijɛ/ سعادة), още (المزيد)", meaningAr: "ليل، سعادة، المزيد" },
      ],
      wrong: { wrong: "قراءة Ъ كعلامة تفخيم صامتة كما في الروسية، أو Щ كشين مرققة!", right: "في البلغارية Ъ حرف صائت كامل صريح الصوت، وЩ تساوي ш+т (/ʃt/)!", whyAr: "المعنى يختلف كلياً: اسم стране България يعتمد على Ъ!" },
    },
    alphabetPart2: {
      summaryAr: "حروف Ю (/ju/), Я (/ja/), Ц (/ts/), Ч (/tʃ/), Ж (/ʒ/), الخاء Х، والياء القصيرة Й.",
      items: [
        { grapheme: "Ц, Ч, Ж, Ю, Я, Й", ipa: "ts / tʃ / ʒ / ju / ja / j", approxAr: "تس، تش، چ، يو، يا، ي سريعة", word: "център, чай, жена, юг, ябълка, май", meaningAr: "مركز، شاي، امرأة، جنوب، تفاحة، مايو" },
      ],
      wrong: { wrong: "قراءة Й مع الإطالة كـ И", right: "Й نصف حركة سريعة مثل y الإنجليزية في boy: мой (/mɔj/)", whyAr: "استعمال Й يربط الصوائت دون صنع مقطع جديد." },
    },
    vowelMatrix: {
      summaryAr: "نظام الصوائت الست وتقليل الألف/الأو غير المنبورة في الكلام السريع (Редукция).",
      items: [
        { grapheme: "Unstressed Vowel Narrowing (а→ъ, о→у)", ipa: "a→ɐ~ɤ / ɔ→o~u", approxAr: "تضيق 'a' غير المنبورة نحو ъ وتضيق 'o' نحو u خفيفة", word: "работа (/ˈrabutɐ/), добър (/ˈdɔbər/), добре (/duˈbrɛ/)", meaningAr: "عمل، جيد، حسناً" },
      ],
      wrong: { wrong: "تحويل o إلى a كالروسية في Москва أو добре ('دابرِي')", right: "في البلغارية غير المنبور من O يتجه نحو U الخفيفة لا نحو A!", whyAr: "انزلاق O غير المنبورة نحو U (لا نحو A الروسية!) من أبرز سمات صوفيا." },
    },
    positionalConsonants: {
      summaryAr: "تصلّب/همس آخر الكلمة في البلغارية (град→грат، хляб→хляп) وانقلاب الـ Ъ في التجمعات (грък / гърци).",
      items: [
        { grapheme: "Final Devoicing", ipa: "p / t / k / f / s / ʃ", approxAr: "يُهمس الساكن المجهور آخر الكلمة عند الوقف", word: "град (/ɡrat/), хляб (/xlʲap/), мъж (/mɤʃ/)", meaningAr: "مدينة، خبز، رجل" },
      ],
      wrong: { wrong: "ترك Д/Б مجهورةً عند الوقف على хляб أو град", right: "/xlʲap/, /ɡrat/ مع إعادتها مجهورة في الجمع (хлябове، градове)", whyAr: "همس النهاية يتفق هنا مع الروسية والبولندية والألمانية." },
    },
    clusters: {
      summaryAr: "تبادل مواضع -ръ-/-ър- و-лъ-/-ъл- الشهير لمنع التقاء ثلاثة سواكن ثقيلة!",
      items: [
        { grapheme: "Liquid Metathesis (ър ↔ ръ)", ipa: "ər~rə", approxAr: "يتحرك حرف ъ قبل أو بعد ر/ل بحسب عدد السواكن التابعة!", word: "българин / българи — гръм / гърмя — връх / върхове", meaningAr: "بلغاري — رعد — قمة/قمم" },
      ],
      wrong: { wrong: "ترك ър ثابتة الموضع دائماً", right: "أمام ساكنين أو نهاية كلمة تُقلب للتوازن الصوتي: грък → гърци", whyAr: "هذه القاعدة السمعية الجميلة تمنع تكدس السواكن وتبسط النطق البلغاري." },
    },
    syllablesSilent: {
      summaryAr: "التخفيف المسموع لـ Т وسط تجمعات مثل -стн- و-здн- (радостна، празник).",
      items: [
        { grapheme: "Optional T/D Softening in Clusters", ipa: "sn / zn", approxAr: "غالباً تضعف أو تسقط т بين с وн في الحديث", word: "радостна (/ˈradusnɐ/), честна, сърце", meaningAr: "سعيدة، شريفة، قلب" },
      ],
      wrong: { wrong: "تقطيع честна بثقل تائي مبالغ", right: "انزلق بسلاسة من с إلى н كما يفعل البلغار في الكلام الطبيعي", whyAr: "سقوط التاء المحصورة شائع في جميع اللغات السلافية الشرقية والجنوبية." },
    },
    suffixStress: {
      summaryAr: "النبر البلغاري الحر والمتحرك (مع تدرج يفرق الكلمات: вълна صوف مقابل вълна موجة!).",
      items: [
        { grapheme: "Lexical Stress Contrast + Post-posed Article", ipa: "ˈ...", approxAr: "موضع النبر يغير المعنى؛ وأداة التعريف -ът/-та/-то تلصق بالآخر دون نقل النبر غالباً", word: "въ́лна (صوف) vs вълна́ (موجة) — кола́ → кола́та (السيارة)", meaningAr: "صوف vs موجة — سيارة←السيارة" },
        { grapheme: "Е-Ять Alternation (Я ↔ Е)", ipa: "ja ↔ ɛ", approxAr: "يتبدل صوت я إلى e إذا انتقل النبر للآخر أو تلاه مقطع أمامي", word: "бял (أبيض) → бе́ли (بيض) / мля́ко → мле́чен", meaningAr: "أبيض ← بيض / حليب ← لبني" },
      ],
      wrong: { wrong: "الخلط في موضع نبر вълна أو عدم تبديل я لـ e في الجمع бели", right: "تحفظ الكلمات بأدواتها وجمعها مع موضع نبرها الحر", whyAr: "تبادل я/е في المفرد والجمع سمة بلغارية صميمة تزيد السماع وضوحاً." },
    },
    connectedSpeech: {
      summaryAr: "تكرار الضمائر المخففة المتصلة (ме, те, го, я, му, й) واندماج حرف العطف и وحرف الجر в.",
      items: [
        { grapheme: "Clitic Pronouns & Prepositions", ipa: "f‿ / v‿ / s‿", approxAr: "تحمل الضمائر القصيرة إيقاع الفعل نفسه بلا نبر مستقل", word: "обичам те, виждам го, в София (/ˈfsɔfijɐ/)", meaningAr: "أحبك، أراه، في صوفيا" },
      ],
      wrong: { wrong: "نبر الضمير المتصل го أو те بعد الفعل بقوة", right: "أدمج го/те كذيل غير منبور للفعل نفسه: 'وِيـجدَم-غو'", whyAr: "الضمائر المختصرة لا تُنبر إلا عند التباين باستخدام الصيغ الطويلة (мене, тебе)." },
    },
    intonation: {
      summaryAr: "النبرة الحادة العالية في سؤال ли مقابل أسئلة كيف/أين.",
      items: [
        { grapheme: "Question Particle 'ли' Peak", ipa: "ˈ... li ↗", approxAr: "تقع ذروة النبرة الصاعدة على الكلمة قبل ли فوراً!", word: "Искате ЛИ кафе? ↗ / Тук ЛИ си? ↗", meaningAr: "هل تريد قهوة؟ / هل أنت هنا؟" },
      ],
      wrong: { wrong: "رفع نهاية الكلمة الأخيرة مع إغفال الكلمة التي قبل ли", right: "ضع القفزة النغمية فوق الكلمة المتبوعة بـ ли لأنها موضع الاستفهام", whyAr: "أداة ли تتبع الكلمة المستفهم عنها تماماً وتنظم لحن السؤال." },
    },
    exceptionsLoanwords: {
      summaryAr: "إيقاظ Т في الدخيل ونطق А/О واضحتين في الكلمات العلمية والإملاء الجديد للحروف ДЖ/ДЗ.",
      items: [
        { grapheme: "Foreign Loans Adaptation", ipa: "dʒ / ʃ", approxAr: "احتفاظ الصوت الدولي بنقله للبلغارية", word: "университет, телефон, мениджър, кафе", meaningAr: "جامعة، هاتف، مدير، قهوة" },
      ],
      wrong: { wrong: "اختصار أو إغفال وضوح مقاطع الدخيل العلمي", right: "أبرز النبر في الآخر غالباً للمصطلحات اليونانية-اللاتينية (-тет, -ция)", whyAr: "تتشابه نبرة الكلمات العلمية في البلغارية مع الروسية (-ция, -итет)." },
    },
  },

  hr: {
    lang: "hr",
    nameAr: "الكرواتية",
    nativeName: "Hrvatski",
    scriptNameAr: "الأبجدية الكرواتية (غاييتسا — 30 حرفاً)",
    alphabetPart1: {
      summaryAr: "الأبجدية اللاتينية الكرواتية الصوتية الكاملة: Č, Ć, Đ, Š, Ž وC = /ts/ دائماً.",
      items: [
        { grapheme: "Č (/tʃ/) vs Ć (/tɕ/) & Dž (/dʒ/) vs Đ (/dʑ/)", ipa: "tʃ~tɕ / dʒ~dʑ", approxAr: "Č/Dž صلبان بنفخ عميق؛ Ć/Đ ناعمان رقيقان باتجاه الياء", word: "čovjek (إنسان), noć (ليل), džep (جيب), đak (تلميذ)", meaningAr: "إنسان، ليل، جيب، تلميذ" },
        { grapheme: "C (/ts/), H (/x/), J (/j/)", ipa: "ts / x / j", approxAr: "C دائماً تس؛ H خاء خفيفة؛ J تساوي ياءً دائماً", word: "cijena (سعر), hvala (شكراً), jabuka (تفاحة)", meaningAr: "سعر، شكراً، تفاحة" },
      ],
      wrong: { wrong: "نطق C في cijena أو centar كـ س أو ك", right: "C في الكرواتية دائماً /ts/ بلا استثناء", whyAr: "كل حرف من الثلاثين حرفاً في الكرواتية يمثل صوتاً واحداً ثابتاً." },
    },
    alphabetPart2: {
      summaryAr: "الحروف الثنائية التي تُعد حرفاً واحداً (Lj, Nj, Dž) والتمييز بين IJE وJE (الإيكافيتسا).",
      items: [
        { grapheme: "Lj (/ʎ/), Nj (/ɲ/)", ipa: "ʎ / ɲ", approxAr: "دمج ناعم للام والنون مع الياء", word: "ljubav (حب), ljeto (صيف), knjiga (كتاب), nježan", meaningAr: "حب، صيف، كتاب، رقيق" },
        { grapheme: "IJE vs JE (Ijekavica Standard)", ipa: "ijɛ~jɛ", approxAr: "مقطعان تقريباً في ije ومقطع واحد في je", word: "mlijeko (حليب), bijeli (أبيض), vrijeme (وقت), mjesto (مكان)", meaningAr: "حليب، أبيض، وقت، مكان" },
      ],
      wrong: { wrong: "نطق L وJ منفصلتين تماماً مثل 'ل-يو-باڤ'", right: "الصق وسط اللسان بسقف الحنك ليخرج صوت /ʎ/ واحداً موحداً", whyAr: "Lj وNj وDž تُحسب أحرفاً مفردة مستقلة في القاموس الكرواتي." },
    },
    vowelMatrix: {
      summaryAr: "ثبات الصوائت الخمسة بلا اختزال (a, e, i, o, u) وميزة R المقطعية.",
      items: [
        { grapheme: "5 Pure Vowels + Syllabic R", ipa: "a, ɛ, i, ɔ, u, r̩", approxAr: "نقية من الشوا في جميع المواضع", word: "Zagreb, Hrvatska (/ˈxr̩ʋatska/), more, sunce", meaningAr: "زغرب، كرواتيا، بحر، شمس" },
      ],
      wrong: { wrong: "إقحام حركة قبل R في Hrvatska أو trg أو prst", right: "/ˈxr̩ʋatska/ بنطق الراء كنواة للمقطع الأول مباشرة!", whyAr: "اسم البلاد Hrvatska أبرز تمرين عملي على R المقطعية." },
    },
    positionalConsonants: {
      summaryAr: "إبقاء جهر الحروف في نهاية الكلمة (grad = d، zub = b) والاحتكاك التتابعي بالوسط.",
      items: [
        { grapheme: "Voiced Finals Maintained", ipa: "b, d, ɡ, z, ʒ", approxAr: "المجهور آخر الكلمة يبقى مجهوراً واضحاً", word: "grad (/ɡrad/), mlad (/mlad/), muž (/muʒ/)", meaningAr: "مدينة، شاب، زوج" },
      ],
      wrong: { wrong: "همس الدال إلى التاء في grad أو rad", right: "احفظ الجهر في آخر الأسماء لتفريقها عن sad/sat", whyAr: "بقاء النهاية مجهورة سمة كرواتية وصربية ثابتة." },
    },
    clusters: {
      summaryAr: "تدفق السواكن المتجاورة مع الراء المقطعية واللثوية (vr, pr, zr, str, štr).",
      items: [
        { grapheme: "Syllabic R & Clusters", ipa: "vr̩ / sr̩ / str", approxAr: "انسياب سريع نقي", word: "vrlo (جداً), srce (قلب), ulica, stranica", meaningAr: "جداً، قلب، شارع، صفحة" },
      ],
      wrong: { wrong: "نطق v في vrlo بثقل أو همز قبلها", right: "/ˈʋr̩.lɔ/ بمد قصير على R", whyAr: "معظم التجمعات في الكرواتية مرتبطة بمرونة R كصائت." },
    },
    syllablesSilent: {
      summaryAr: "الإملاء الصوتي الخالي من الحروف الصامتة وقواعد التناوب في اللواحق (-ić, -ski).",
      items: [
        { grapheme: "No Silent Letters + -ski Assimilation", ipa: "sk / tsk", approxAr: "تسقط أو تتآلف الحروف خطياً قبل النطق", word: "hrvatski (تُلتحم t+s خفيفة)، zagrebački (c/k → č!)", meaningAr: "كرواتي، زغربي" },
      ],
      wrong: { wrong: "نطق K صلبة في صفات النسب المنتهية بـ -čki", right: "تحول k إلى č أمام -i/-ki في الكرواتية تلقائياً", whyAr: "قاعدة التليين الحنكي (Palatalizacija) منتظمة في الصفات والأعلام." },
    },
    suffixStress: {
      summaryAr: "تحريم نبر المقطع الأخير في الكلمات متعددة المقاطع مع انتقال النبر في دالماسيا مقابل زغرب.",
      items: [
        { grapheme: "Non-Final Standard Stress", ipa: "...ˈσ.σ", approxAr: "المقطع الأخير لا يُنبر مطلقاً في الفصحى الكرواتية", word: "ZA-greb, Hrvat-SKA → HR-vat-ska, ra-ZU-mi-jem", meaningAr: "زغرب، كرواتيا، أفهم" },
      ],
      wrong: { wrong: "نبر آخر كلمة مثل Hr-vat-SKA أو pa-la-ČIN-ka بالطريقة الإنجليزية على الآخر", right: "HR-vat-ska، pa-LA-čin-ka، Du-BROV-nik (لا تنبر المقطع الأخير أبداً)", whyAr: "استشعار النغمة الصاعدة/الهابطة قبل الأخير يمنحك نطقاً كرواتياً راقياً." },
    },
    connectedSpeech: {
      summaryAr: "قاعدة الترتيب الثاني الصارمة للضمائر المتصلة غير المنبورة (Wackernagel Clitics: sam, je, ga, mi).",
      items: [
        { grapheme: "Second-Position Clitic Rhythm", ipa: "ˈX‿clitic", approxAr: "تلتصق الضمائر والأفعال القصيرة بأول عبارة منبورة في الجملة", word: "Ja sam dobro. / Vidio sam ga jučer. / Drago mi je.", meaningAr: "أنا بخير / رأيته أمس / سررت بك" },
      ],
      wrong: { wrong: "الوقف أو نبر je وsam في Drago mi je", right: "أدمج mi je ذيلاً ناعماً بعد الكلمة الأولى المنبورة: DRA-go-mi-je", whyAr: "فهم الكتلة الإيقاعية الأولى + المتصلات أساس السماع الكرواتي." },
    },
    intonation: {
      summaryAr: "الأسئلة بأداتي 'Je li...' و'Da li...' ونبرة البحر الأدرياتيكي الدافئة.",
      items: [
        { grapheme: "Polite Questions with 'Je li'", ipa: "↗", approxAr: "تُدمج أحياناً كلامياً إلى Jel'", word: "Je li ovo slobodno? (Jel' ovo slobodno?) ↗", meaningAr: "هل هذا المكان شاغر؟" },
      ],
      wrong: { wrong: "فصل Je عن li بفراغ كبير متكلف", right: "تُنطق معاً بسرعة لطيفة: /jeli/ أو /jel/", whyAr: "صيغة Jel' هي أكثر مفاتيح المحادثة الكرواتية اليومية." },
    },
    exceptionsLoanwords: {
      summaryAr: "الدخيل الدولي والأسماء غير المعدّلة (في الكرواتية تبقى الأعلام الأجنبية بأحرفها اللاتينية الأصلية!).",
      items: [
        { grapheme: "Original Latin Spelling Preserved", ipa: "ʃ / dʒ / w", approxAr: "عكس الصربية، تحفظ الكرواتية التهجئة الأصلية للأسماء الأجنبية!", word: "New York, Shakespeare, pizza (/ˈpitsa/), jazz (/dʒɛz/)", meaningAr: "نيويورك، شكسبير، بيتزا، جاز" },
      ],
      wrong: { wrong: "نطق الكلمات المستعارة حسب الإملاء الكرواتي الحرفي مثل 'نيڤ يورك'", right: "احتفظ بالهجاء الأصلي ونطقه القريب للغات العالمية مع صرفه في الحالات (New Yorka)", whyAr: "هذه القاعدة هي أهم فارق كتابي بين الكرواتية والصربية." },
    },
  },

  ka: {
    lang: "ka",
    nameAr: "الجورجية",
    nativeName: "ქართული",
    scriptNameAr: "الأبجدية الجورجية (მხედრული — 33 حرفاً بلا كبيرة ولا صغيرة)",
    alphabetPart1: {
      summaryAr: "الأحرف الجورجية الأولى والتمييز الحاسم للثلاثيات الصامتة: مجهور، منفوس، وطارد (Ejective).",
      items: [
        { grapheme: "ثلاثية الموقوفات (ბ/ფ/პ, დ/თ/ტ, გ/ქ/კ)", ipa: "b/pʰ/pʼ · d/tʰ/tʼ · ɡ/kʰ/kʼ", approxAr: "مجهور (ب) vs بنفخ هواء (پـ) vs طارد بحبس الحنجرة كالطاء/القاف العربية (პʼ/ტʼ/კʼ)!", word: "ბარი (سهل) / ფარი (درع) / პირი (فم) — კარგი (جيد)", meaningAr: "سهل / درع / فم — جيد" },
        { grapheme: "ა, ე, ი, ო, უ (الصوائت الخمسة)", ipa: "ɑ / ɛ / i / ɔ / u", approxAr: "خمس حركات نقية ثابتة دائماً دون شوا", word: "მამა (أب), დედა (أم), ღვინო (خمر/عنب), გული (قلب)", meaningAr: "أب، أم، نبيذ، قلب" },
      ],
      wrong: { wrong: "الخلط بين المنفوسة (ფ, თ, ქ, ც, ჩ) والطاردات الحنجرية (პ, ტ, კ, წ, ჭ)", right: "في ქ/თ/ფ أخرج هواءً أمام اليد؛ وفي კ/ტ/პ احبس الحنجرة تماماً بلا هواء كهمزٍ مقطوع!", whyAr: "العربية فيها أصوات مفخمة تساعدك كثيراً في تمييز الطاردات الجورجية مثل ყ وჭ وკ!" },
    },
    alphabetPart2: {
      summaryAr: "الحلقية والطاردات الجورجية الشهيرة: ღ (/ɣ/ غين)، ხ (/x/ خاء)، ყ (/qʼ/ قاف طاردة)، წ، ჭ، ძ، ჯ.",
      items: [
        { grapheme: "ღ (/ɣ/), ხ (/x/), ყ (/qʼ/)", ipa: "ɣ / x / qʼ", approxAr: "غين عربية / خاء عربية / قاف حلقية طاردة مشدودة!", word: "ღამე (ليل), ხელი (يد), ყავა (قهوة), წყალი (ماء)", meaningAr: "ليل، يد، قهوة، ماء" },
        { grapheme: "ც/წ, ჩ/ჭ, ძ/ჯ", ipa: "ts/tsʼ · tʃ/tʃʼ · dz/dʒ", approxAr: "تس/تسّ طاردة، تش/تشّ طاردة، دز/ج", word: "წიგნი (كتاب), ჭიქა (كوب), ძმა (أخ), ჯგუფი (مجموعة)", meaningAr: "كتاب، كوب، أخ، مجموعة" },
      ],
      wrong: { wrong: "خلط ყ بـ ხ أو كاف عادية في ყავა (قهوة)", right: "اهبط بأقصى اللسان للهاة وانفجر صوت /qʼ/ كقاف عربية مركزة", whyAr: "وجود الغين ღ والخاء ხ يجعل النطق الجورجي قريباً جداً على اللسان العربي!" },
    },
    vowelMatrix: {
      summaryAr: "نقاء الصوائت الخمسة في كل المواضع مع غياب الشوا أو تغير الطول.",
      items: [
        { grapheme: "5 Unchanging Pure Vowels", ipa: "ɑ, ɛ, i, ɔ, u", approxAr: "كالفرنسية في الثبات، لا تتمدد للتمييز ولا تتقلص", word: "თბილისი (/tʰbiˈlisi/), საქართველო (/sɑkʰɑrtʰˈvɛlɔ/)", meaningAr: "تبليسي، جورجيا" },
      ],
      wrong: { wrong: "اختزال a أو o في آخر საქართველო لشوا", right: "أكمل كل صائت في الكلمة بصوته النقي الواضح", whyAr: "وضوح الصوائت يريح الأذن الجورجية وسط تجمعات السواكن الكثيفة." },
    },
    positionalConsonants: {
      summaryAr: "ثبات كل حرف على صوته في أي موقع (أوّل، وسط، آخر) دون همس نهائي!",
      items: [
        { grapheme: "Strict 1:1 Phonemic Stability", ipa: "b, d, ɡ, v, z", approxAr: "الحرف لا يتغير في آخر الكلمة ولا أمام صائت معين", word: "მზე (شمس), კლდე (صخرة), ცხოვრება (حياة)", meaningAr: "شمس، صخرة، حياة" },
      ],
      wrong: { wrong: "تطبيق قواعد الهمس السلافية على الجورجية", right: "تبقى ბ وდ وგ واضحةً في كل موضع؛ الجورجية لغة قوقازية مستقلة لا علاقة لها بالسلافية!", whyAr: "استقلال النظام الجورجي التام يجعل قواعده خالية من تقلبات الهجاء." },
    },
    clusters: {
      summaryAr: "أسطورة التجمعات الجورجية (مثل მწვრთნელი مدرب أو გვფრცქვნი)! وكيف تُقرأ بتقسيمها إلى طبقات توافقية.",
      items: [
        { grapheme: "Harmonic & Multi-Consonant Clusters", ipa: "tʰk / tsʰqʼ / mtsv", approxAr: "السواكن المتجانسة تنطق في زفرة واحدة متصلة من الأمام للخلف", word: "მადლობა (شكراً), თბილისი, მწვანე (أخضر), წყალი (ماء), მთვარე (قمر)", meaningAr: "شكراً، تبليسي، أخضر، ماء، قمر" },
      ],
      wrong: { wrong: "كسر التجمعات بزيادة حركات وهمية بين მ وთ أو წ وყ في წყალი", right: "ضع اللسان على موضع წ ثم حرّكه فوراً لـ ყ وانفجر على الـ a: /tsʼqʼɑli/", whyAr: "التجمعات الجورجية منظمة بتسلسل من الشفاه إلى الحلق لتسهيل إطلاقها دفعةً واحدة!" },
    },
    syllablesSilent: {
      summaryAr: "صفر حروف صامتة وصفر حروف كبيرة/صغيرة — الكلمة تُقرأ حرفاً بحرف!",
      items: [
        { grapheme: "Unicameral Phonemic Script (0 Silent Letters)", ipa: "1:1", approxAr: "لا علامات تشكيل ولا حروف مفقودة، غير أن الجذور تخضع لإسقاط صائت وسطي بالصرف (Syncope)", word: "მეგობარი → მეგობრები (سقطت a في الجمع)", meaningAr: "صديق ← أصدقاء" },
      ],
      wrong: { wrong: "نسيان التمييز بين شكل თ (t) وფ (p) وც (ts) بصرياً", right: "تمييز كل حرف بالخط الجورجي يضمن قراءة آلية سليمة 100%", whyAr: "صعوبة الجورجية تكمن في البداية بخطها الفريد فقط، وبعدها تصير قراءتها أسهل من الإنجليزية." },
    },
    suffixStress: {
      summaryAr: "النبر الجورجي الخفيف جداً (على الأول غالباً أو الثالث من الآخر في الطوال) بدون تشديد حاد!",
      items: [
        { grapheme: "Flat/Light Initial Stress", ipa: "ˈσ...", approxAr: "نبرة لطيفة غير صاخبة في المقطع الأول", word: "GA-mar-jo-ba, MAD-lo-ba, NA-khvam-dis", meaningAr: "مرحباً، شكراً، إلى اللقاء" },
      ],
      wrong: { wrong: "إغراق الكلمات الطويلة بنبر عنيف كما في الإنجليزية أو الروسية", right: "اجعل الإيقاع الجورجي متساوياً متدفقاً بنبرة أولية هادئة", whyAr: "السمة الصوتية للجورجية ليست قفزات النبر بل جهر التجمعات ونقاء الطاردات." },
    },
    connectedSpeech: {
      summaryAr: "دمج الأفعال المتعددة اللواحق وتكوين العبارات المركبة الطويلة بنَفَس متصل.",
      items: [
        { grapheme: "Polypersonal Verb Cadence", ipa: "‿", approxAr: "يجمع الفعل الجورجي الفاعل والمفعول معاً في كلمة واحدة سلسة", word: "მიყვარხარ (/ˈmiqʼvɑrxɑr/ أحبك!), მომეცი, გამარჯობა", meaningAr: "أحبك، أعطني، مرحباً" },
      ],
      wrong: { wrong: "تفكيك كلمة მიყვარხარ لمقاطع متقطعة", right: "اقرأ السوابق واللواحق في الكلمة كوحدة إيقاعية واحدة سريعة", whyAr: "ترابط المقاطع السريع يمنح الكلمات الطويلة مرونة وسلاسة مدهشة." },
    },
    intonation: {
      summaryAr: "النغمة الصاعدة الساطعة في الأسئلة بدون أدوات، والمنحنى الاحتفالي في الترحاب والضيافة.",
      items: [
        { grapheme: "High Question Tail ↗", ipa: "↗", approxAr: "نبرة صاعدة واضحة في المقطع الأخير للأسئلة التقريرية", word: "როგორ ხარ? ↗ / საიდან ხარ? ↘", meaningAr: "كيف حالك؟ / من أين أنت؟" },
      ],
      wrong: { wrong: "إغفال الصعود الواضح على السؤال اليومي მოგწონს? (هل يعجبك؟)", right: "ارفع نهاية السؤال بوضوح لأن ترتيب الجملة يطابق الخبر تماماً", whyAr: "فهم التنغيم يفرق بين أنت هنا (აქ ხარ ↘) وهل أنت هنا؟ (აქ ხარ? ↗)." },
    },
    exceptionsLoanwords: {
      summaryAr: "غياب حرف F التقليدي في الجورجية القديمة واستبداله بـ ფ (pʰ) حتى في الدخيل القديم!",
      items: [
        { grapheme: "ფ (/pʰ/) Substituting Foreign F", ipa: "pʰ", approxAr: "أغلب الكلمات الأجنبية التي فيها F كُتبت وتنطق بحرف ფ (مثل فوتو ← פოტო = ფოტო)!", word: "ფილმი (فيلم → بيلمي), კაფე (مقهى → كاپي), ტელეფონი (تيليبوني)", meaningAr: "فيلم، مقهى، هاتف" },
      ],
      wrong: { wrong: "قراءة ფ في ტელეფონი أو ფეხბურთი كفاء عربية /f/ صرفة", right: "انطقها /pʰ/ منفوسة كما في التهجئة الجورجية الحقيقية: /tʼɛlɛpʰɔni/", whyAr: "عدم وجود حرف /f/ في الجورجية الفصحى قاعدة صوتية أصيلة يفسرها كل قاموس." },
    },
  },
};

export const SLAVIC_CAUCASUS_PRON_SUPP: Record<string, PronunciationRule[]> =
  Object.fromEntries(
    Object.entries(PACKS).map(([code, pack]) => [code, buildPronunciationSupplements(pack)]),
  );
