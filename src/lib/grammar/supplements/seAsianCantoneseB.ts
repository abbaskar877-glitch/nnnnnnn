import type { GrammarRule } from "../types";
import { buildGrammarSupplements, type GrammarSupplementPack } from "./builder";

const PACKS: GrammarSupplementPack[] = [
  {
    lang: "tl",
    nameAr: "التاغالوغية",
    pronounMatrix: {
      summaryAr: "الضمائر التاغالوغية في أطرها الثلاثية (**Ang** للفاعل/الموضوع، **Ng** للمالك والمفعول غير المحدد، **Sa** للمكان والمستفيد)، والفصل الصارم بين **kami (نحن دونك)** و **tayo (نحن معك)**، والضمير الثنائي الفريد **kita (أنا لكَ/أحبكَ)**!",
      formulas: [
        { labelAr: "الكنوز التاغالوغية الثلاثية للضمائر", pattern: "kami (نحن بدون المستمع) vs tayo (نحن مع المستمع!) | kita (الدمج المعجز: أنا ← أنتَ، مثل Mahal kita = أنا أحبك، أو Tutulungan kita = سأساعدك!)" },
        { labelAr: "ثلاثية المواضع الإعرابية لكل ضمير (Ang / Ng / Sa)!", pattern: "ako (Ang: أنا فاعل) → ko (Ng: ملكي أو فاعل في التركيب المفعولي: Binasa ko!) → sa akin (Sa: لي/إليّ/عندي!) | ikaw/ka (ka لا تبدأ الجملة أبداً!)" },
        { labelAr: "أداتا التبجيل اللطيفان po و ho (+ جمع الاحترام kayo / sila!)", pattern: "Kumusta po kayo? (استعمال صيغة الجمع kayo مع مفرد محترم + po للاحترام الرفيع!)" },
      ],
      examples: [
        { target: "Pupunta kami sa Cebu bukas, ngunit magkita tayo sa Maynila sa Lunes.", phonetic: "/puˈpunta kaˈmi ... ˈtajo/", ar: "سنذهب نحن (دونك: kami) إلى سيبو غداً، لكن لنلتقِ نحن جميعاً (معك: tayo!) في مانيلا يوم الإثنين." },
        { target: "Binili ko ang librong ito para sa iyo, mahal kita!", phonetic: "/bɪnɪˈli ko ... maˈhal kɪˈta/", ar: "اشتريتُ أنا (فاعل بالـ Ng في بؤرة المفعول ← ko لا ako!) هذا الكتاب لك (sa iyo)، أحبكَ (kita = أنا لأنتَ!)." },
        { target: "Pasok po kayo sa aming bahay; ito po ang kwarto ninyo.", phonetic: "/ˈpasok po kaˈjo/", ar: "تفضلوا بالدخول (احترام للمفرد بـ po + kayo!) إلى بيتنا (aming من kami)؛ هذه غرفتكم (ninyo)." },
      ],
      wrong: {
        wrong: "Ka ay mabait (بدء الجملة بـ ka؛ الصواب Ikaw!). / Binasa ako ang libro (استعمال الضمير Ang في فاعل الفعل المبني على المفعول -in-؛ الصواب ko!).",
        right: "Ikaw ay mabait (o Mabait ka). / Binasa ko ang libro.",
        whyAr: "تأتي ka دائماً بعد الكلمة الأولى (ملحقاً للموضع الثاني) ولا تبدأ جملة أبداً (تبدأ ikaw)؛ وفي الأفعال الموجهة للمفعول (-in-/i-) يأخذ الفاعل حالة Ng (ko/mo/niya) والمفعول يأخذ Ang.",
      },
      quiz: {
        promptAr: "اختر الضميرين السليمين لعبارة 'نحن (عائلتنا فقط دون السامع) نساعدكِ أنتِ اليوم، وغداً نحتفل نحن وأنتِ معاً':",
        correct: "Tutulungan ka namin ngayon, at bukas magdiriwang tayo.",
        distractors: ["Tutulungan ikaw tayo ngayon, at bukas magdiriwang kami.", "Tutulungan mo kami ngayon, at bukas magdiriwang kita.", "Tutulungan namin ka ngayon, at bukas magdiriwang ko."],
        explanationAr: "عندما نساعدك (أنت الموضوع المفعول الموجه ← ka في الموضع الثاني)، ونحن الفاعل في حالة Ng دونك (namin)، ثم 'نحن وأنتِ معاً' (tayo).",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام التاغالوغي بقانون **الموضع الثاني للملحقات (Enclitic Order)** مع أداة التصديق **ba** (الممنوعة عند وجود `Sino / Ano / Saan / Kailan`!)، وأدوات التذييل **hindi ba?**!",
      formulas: [
        { labelAr: "حساب الترتيب الصارم لـ 'ba' مع الملحقات القصيرة!", pattern: "الضمير ذو المقطع الواحد (ka, ko, mo) يسبق ba دائماً!! ← Pupunta ka ba? (هل ستذهب؟ — ka قبل ba!) | الضمائر ذات المقطعين (siya, kami, kayo, sila) تأتي غالباً بعد ba (أو po أولاً): Kumain na po ba kayo? (هل أكلتم حضرتكم بالفعل؟ — na → po → ba → kayo!!)." },
        { labelAr: "أدوات الاستفهام المتقدمة في الصدارة (من دون ba عادةً!)", pattern: "Sino? (مَن) · Kanino? (لمَن / عند مَن) · Ano? (ماذا) · Saan? (أين) · Kailan? (متى) · Bakit? (لماذا) · Paano? (كيف) · Magkano? (كم السعر)" },
        { labelAr: "سؤال التذييل السريع (hindi ba? / 'di ba?)", pattern: "Masarap ang pagkain, hindi ba? (الطعام لذيذ، أليس كذلك؟)" },
      ],
      examples: [
        { target: "Kumain na po ba kayo ng hapunan sa bagong restawran?", phonetic: "/kuˈmaʔin na po ba kaˈjo/", ar: "هل تناولتم العشاء بالفعل يا سيدي؟ (انظر الترتيب الذهبي: na → po → ba → kayo!)." },
        { target: "Sino ang sumulat ng liham na ito at kanino ko ito ibibigay?", phonetic: "/ˈsino ... kaˈnino/", ar: "مَن الذي كتب هذه الرسالة (Sino) ولمَن (Kanino!) سأعطيها؟" },
        { target: "Pupunta ka ba sa palengke mamaya o magpapahinga ka na lang?", phonetic: "/puˈpunta ka ba/", ar: "هل ستذهب أنت (ka قبل ba لأنه مقطع واحد!) إلى السوق لاحقاً أم سترتاح فقط؟" },
      ],
      wrong: {
        wrong: "Pupunta ba ka? (وضع الضمير القصير ذي المقطع الواحد ka بعد ba!). / Sino ba ang pangalan mo? (المقصد المهذب للسؤال عن الاسم هو Ano لا Sino!).",
        right: "Pupunta ka ba? / Ano po ang pangalan ninyo?",
        whyAr: "تلتزم قواعد Enclitics في التاغالوغية وضع الضمير أحادي المقطع (ka/ko/mo) قبل أداة السؤال ba (Pupunta ka ba?)؛ كما يسأل عن 'الاسم' بـ Ano لا Sino.",
      },
      quiz: {
        promptAr: "اختر الترتيب السليم للملحقات في السؤال المهذب 'هل انتهيتَ حضرتك بالفعل؟ (Tapos + na + po + ba + kayo)':",
        correct: "Tapos na po ba kayo?",
        distractors: ["Tapos ba po na kayo?", "Tapos kayo ba na po?", "Tapos po kayo na ba?"],
        explanationAr: "الترتيب القياسي الثابت في التاغالوغية: ظرف الحالة (na/pa) ← أداة الأدب (po) ← أداة الاستفهام (ba) ← الضمير الثنائي المقطع (kayo): Tapos na po ba kayo?.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "المنظومة الجرّية والعلائقية البسيطة في التاغالوغية عبر الأداة الثلاثية **sa** (تغطي في/على/إلى/عند!)، والأدوات المركبة المسبوقة بـ **sa + اسم موضع + ng** (`sa loob ng`, `sa ilalim ng`)، وتمييز **ni / kay / sina / kina** مع أسماء البشر!",
      formulas: [
        { labelAr: "الحالات الثلاث لأسماء الأعلام (الشخصية) مقابل الأسماء العامة!", pattern: "عام: ang (فاعل)، ng (مضاف/مفعول نكرة)، sa (في/إلى) | شخص علم (مثل Maria): si Maria (فاعل)، ni Maria (ملكية/فاعل مفعولية!)، kay Maria (إلى/عند ماريا!) | جمع الأشخاص: sina / nina / kina!" },
        { labelAr: "حرف الـ 'sa' الشامل ومواضع المكان والزمان", pattern: "sa bahay (في/إلى البيت) · mula sa Maynila hanggang sa Baguio (من مانيلا حتى باجيو!) · sa Lunes (في يوم الإثنين!)" },
        { labelAr: "أظرف الموضع المركبة: sa [موقع] ng [اسم]!", pattern: "sa ibabaw ng mesa (فوق الطاولة) · sa ilalim ng kama (تحت السرير) · sa harap ng tindahan (أمام الدكان) · sa tabi mo (بجانبك — يسقط ng مع ضمائر مثل sa tabi ko!)." },
      ],
      examples: [
        { target: "Naglakbay kami mula sa Maynila hanggang sa Tagaytay sa pamamagitan ng bus.", phonetic: "/muˈlaʔ sa ... haŋˈɡaŋ sa/", ar: "سافرنا من مانيلا (mula sa) حتى تاجايتاي (hanggang sa) بواسطة الحافلة (sa pamamagitan ng)." },
        { target: "Nasa ibabaw ng mesa ang mga susi na ibinigay ni Juan kay Maria.", phonetic: "/naˈsa iˈbabaw ŋ ˈmesa/", ar: "توجد المفاتيح فوق الطاولة (Nasa ibabaw ng) التي أعطاها خوان (فاعل بـ ni!) لماريا (مستلم بـ kay!)." },
        { target: "Pupunta ako kina Pedro bukas para magdala ng pagkain para sa kanila.", phonetic: "/kiˈna ˈpedro/", ar: "سأذهب إلى بيت بيدرو وعائلته (kina + شخص للجمع!) غداً لإحضار طعام من أجلهم (para sa kanila)." },
      ],
      wrong: {
        wrong: "Binigay ko ang regalo sa Juan (استعمال sa لاسم علم شخص؛ الصواب kay Juan!). / Bahay ni ang bata (جمع الأعلام فقط بـ ni، أما العامة فتأخذ ng!).",
        right: "Ibinigay ko ang regalo kay Juan. / Bahay ng bata.",
        whyAr: "تفرض التاغالوغية علامات خاصة لأسماء الأشخاص الأعلام (si/ni/kay في المفرد و sina/nina/kina في الجمع) بدلاً من علامات الأسماء العامة (ang/ng/sa).",
      },
      quiz: {
        promptAr: "اختر العلامات التاغالوغية السليمة لعبارة 'أرسلَتْ آنا (Ana - علم مفرد) الكتابَ إلى بيدرو وأصدقائه (kina Pedro) في داخل الغرفة (loob... kwarto)':",
        correct: "Ipinadala ni Ana ang libro kina Pedro sa loob ng kwarto.",
        distractors: ["Ipinadala ng Ana ang libro sa Pedro sa loob sa kwarto.", "Ipinadala si Ana ang libro kay Pedro sa loob ng kwarto.", "Ipinadala kay Ana ang libro nina Pedro sa loob ng kwarto."],
        explanationAr: "الفاعل علم شخصي مع فعل بؤرة المفعول يأخذ ni (ni Ana)، والوجهة الجمعية لعائلة شخص تأخذ kina (kina Pedro)، وداخل الغرفة sa loob ng.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الرابط العبقري **Pang-angkop (`na` أو اللاحقة `-ng`)** الذي يربط الصفة بالاسم بمرونة الترتيب، والمقارنة بـ **mas ... kaysa sa**، والتفضيل بالسابقة **pinaka-**، والشدة بـ **napaka-**!",
      formulas: [
        { labelAr: "قانون الرابط السحري Pang-angkop (`-ng` مقابل `-g` مقابل `na` منفصلة)!", pattern: "1) إذا انتهت الكلمة الأولى بمتحرك (a,e,i,o,u): ألحق بها -ng مباشرة! (malaki + bahay = malaking bahay | bahay na malaki!). 2) إذا انتهت بحرف n: ألحق -g فقط! (bayan + malaki = bayang malaki!). 3) إذا انتهت بأي صامت آخر: افصل بـ na! (bagong bahay vs mahal na libro!)." },
        { labelAr: "القاعدة الذهبية للجمع والصفة: الصفة مع `mga` تأخذ تكرار الجذر!", pattern: "مفرد: magandang bulaklak (زهرة جميلة) vs جمع: mga magagandang bulaklak (تكرار المقطع الأول من الصفة maganda → magaganda مع mga!)" },
        { labelAr: "التفضيل والتعظيم بالسوابق (mas / pinaka- / napaka-)", pattern: "mas mabilis kaysa sa (أسرع من) · pinakamaganda (الأجمل) · napakaganda! (جميل للغاية — تتحول الصفة لحال تعجب ولا تأخذ ang بعدها بل ng: Napakaganda ng tanawin!)." },
      ],
      examples: [
        { target: "Nakakita kami ng mga matataas na gusali at magagandang parke sa lungsod.", phonetic: "/maːtataːˈas na ɡuˈsaliʔ/", ar: "رأينا بناياتٍ عالية (مقطع متكرر matataas للجمع!) وحدائق جميلة (magaganda + -ng!) في المدينة." },
        { target: "Mas mabilis ang tren kaysa sa bus, pero napakamahal ng pamasahe.", phonetic: "/mas maˈbilis ... napakamaˈhal/", ar: "القطار أسرع (mas mabilis) من الحافلة (kaysa sa)، ولكن التذكرة باهظة للغاية (napakamahal + ng!)." },
        { target: "Magsalita ka nang dahan-dahan at malinaw upang maintindihan ka nila.", phonetic: "/naŋ ˈdahan ˈdahan/", ar: "تحدث ببطء (ظرف مسبوق بـ nang!) وبوضوح لكي يفهموك." },
      ],
      wrong: {
        wrong: "maganda na bahay (ترك na منفصلة بعد كلمة منتهية بمتحرك a؛ يجب دمجها إلى -ng: magandang bahay!). / Pinakamaganda ang tanawin مع napaka (خطأ: Napakaganda ang tanawin! — الصحيح ng tanawin!).",
        right: "magandang bahay (o bahay na maganda). / Napakaganda ng tanawin!",
        whyAr: "تُلزم القواعد الإملائية التاغالوغية دمج الرابط na في نهاية الكلمات المنتهية بحرف علة ليصير -ng (magandang)، وبحرف n ليصير -g (mayamang / bayang)؛ كما يتبع صفات التعجب napaka- علامة ng لا ang!",
      },
      quiz: {
        promptAr: "طبّق قانون Pang-angkop والجمع والتعجب بدقة في العبارات التالية: 1) بيت نظيف (malinis + bahay)، 2) أصدقاء طيبون (mabait جمع + kaibigan)، 3) الجو حار جداً! (napakainit):",
        correct: "malinis na bahay · mga mababait na kaibigan · Napakainit ng panahon!",
        distractors: ["malinisng bahay · mga mabait na kaibigan · Napakainit ang panahon!", "malinis na bahay · mga mababaitng kaibigan · Pinakainit ng panahon!", "malinising bahay · mababait sa kaibigan · Mas mainit ang panahon!"],
        explanationAr: "تنتهي malinis بحرف s (صامت غير n) فتأخذ na منفصلة؛ وتتكرر الصفة في الجمع (mababait)؛ وتأخذ صيغة التعجب napaka- علامة ng بعده.",
      },
    },
    aspectPastHabits: {
      summaryAr: "أكبر صدمة مفيدة للمتعلمين: الأفعال التاغالوغية **لا تُصنَّف للماضي والحاضر والمستقبل بالمعنى الأوروبي، بل وفق ثلاثة جوانب (Aspekto: مكتمل، مستمر، ومتوقع!)** بواسطة تكرار المقطع الأول (**CV Reduplication**) والتبادل الصوتي `m-/n-`!",
      formulas: [
        { labelAr: "الجوانب الثلاثة الفولاذية في الفعل التاغالوغي (لازمن مضارع ولا ماضي، بل إنجاز وبدء!)", pattern: "المصدر (مثال sulat مع -um- أو mag-): sumulat (مكتمل/حدث وقع!) · sumusulat (وقع ولم ينتهِ: يكتب/كان يكتب!) · susulat (لم يبدأ بعد: سيكتب!)" },
        { labelAr: "قاعدة m- → n- للسوابق (mag-, ma-, mang-): الماضي والمستمر يأخذان n-!", pattern: "مصدر: mag-aral (يدرس) | مكتمل: nag-aral (درس!) | مستمر (حاضر أو ماضٍ مستمر!): nag-aaral (بتكرار أول حرفين a-a!) | مستقبل: mag-aaral (بدون n- مع تكرار أول مقطع!)." },
        { labelAr: "مثال السحر الفطري للعادة الماضية والمستمر الماضي", pattern: "Noong bata pa ako, madalas akong naglalaro sa labas (عندما كنت صغيراً، كنت معتاداً أن ألعب — الجانب غير المكتمل naglalaro مع مؤشر زمني ماضٍ noong!)." },
      ],
      examples: [
        { target: "Nagbabasa ako ngayon, pero nagbasa na ako kagabi at magbabasa ulit bukas.", phonetic: "/naɡbaˈbasa ... naɡˈbasa ... maɡbaˈbasa/", ar: "أقرأُ الآن (nagbabasa: n+تكرار!)، وقد قرأتُ البارحة (nagbasa: n فقط!)، وسأقرأ مجدداً غداً (magbabasa: m+تكرار!)." },
        { target: "Noong nasa probinsya pa kami, araw-araw kaming lumalangoy sa dagat.", phonetic: "/noˈoŋ ... lumaˈlaŋoj/", ar: "عندما كنا في الريف (noong)، كنا نسبح يومياً في البحر (استمرارية ماضية بـ lumalangoy!)." },
        { target: "Katatapos ko lang kumain nang dumating ang mga bisita.", phonetic: "/kataˈtapos laŋ/", ar: "كنتُ قد انتهيتُ للتوّ (التوّ الكامل السحري: ka + تكرار المقطع الأول + جذع = katatapos!) من الأكل حين وصل الضيوف." },
      ],
      wrong: {
        wrong: "Magbasa ako kahapon (استعمال ميم المصدر/المستقبل مع أمس؛ الصواب nagbasa!). / Nagbasa ako bukas (استعمال الماضي مع الغد؛ الصواب magbabasa!).",
        right: "Nagbasa ako kahapon. / Magbabasa ako bukas.",
        whyAr: "تتحول البادئات التي تبدأ بحرف m- (mag-, ma-, mang-) إلى n- في الجوانب التي بدأت بالفعل (المكتمل والمستمر)، وتحتفظ بـ m- في المصدر والمستقبل (الجانب المتوقع) مع تكرار أول مقطع.",
      },
      quiz: {
        promptAr: "اختر التصريف الجانبي الصحيح لفعل 'luto' (يطبخ، مع mag-) في الجوانب الثلاثة: 1) طبخَ أمس، 2) يطبخُ الآن، 3) سيطبخُ غداً:",
        correct: "1) nagluto · 2) nagluluto · 3) magluluto",
        distractors: ["1) magluto · 2) nagluto · 3) nagluluto", "1) nagluluto · 2) magluluto · 3) nagluto", "1) lumuto · 2) luluto · 3) magluto"],
        explanationAr: "المكتمل يقلب m→n بدون تكرار (nagluto)، والمستمر يقلب m→n ويكرر أول مقطع (nagluluto)، والمستقبل يبقي m ويكرر أول مقطع (magluluto).",
      },
    },
    quantifiersAgreement: {
      summaryAr: "الجمع في التاغالوغية عبر الكلمة السحرية **mga** (/maŋa/، توضع دائماً قبل الاسم ولا تُلفظ كما تُكتب!)، وتناوب الأرقام الأصيلة (**isa, dalawa, tatlo**) مقابل الإسبانية للساعات والنقود (**alas tres, dos pesos**)، وحالة التكرار!",
      formulas: [
        { labelAr: "الجمع التاغالوغي بـ 'mga' (تلفظ maŋa وتبقى مفرداً عند وجود عدد أو بصفة الجمع!)", pattern: "mga bahay (بيوت) · mga libro (كتب) — لكن عند وجود رقم: tatlong libro أو tatlong mga libro (الأشهر إسقاط mga مع العدد المباشر: tatlong libro!)." },
        { labelAr: "ازدواجية العدّ في التاغالوغية (تاغالوغي أصيل للأشياء vs إسباني للساعات والعمر والأسعار!)", pattern: "الأشياء والأفراد: isa, dalawa, tatlo, apat, lima (dalawang lapis = قلمان!) | الساعات والأثمان والتواريخ: alas dos (الثانية), alas kuwatro y media (4:30), bente pesos!" },
        { labelAr: "أدوات الكمية (kaunti قليل، marami كثير، ilan كم عدد، bawat كل)", pattern: "maraming tao (أناس كثيرون: marami + -ng!) · kaunting tubig (قليل من الماء) · bawat araw (كل يوم — مفرد!)." },
      ],
      examples: [
        { target: "Mayroon akong tatlong bagong libro at dalawang aso sa bahay.", phonetic: "/tatˈloŋ ... dalaˈwaŋ/", ar: "لديّ ثلاثة كتب جديدة (tatlo + -ng، بدون mga!) وكلبان (dalawa + -ng) في البيت." },
        { target: "Magsisimula ang klase nang alas otso ng umaga at matatapos nang alas dose.", phonetic: "/aˈlas ˈotʃo/", ar: "يبدأ الدرس في الساعة الثامنة صباحاً (نظام الساعات الإسباني alas otso!) وينتهي في الثانية عشرة." },
        { target: "Maraming estudyante ang nag-aaral sa aklatan kahit kaunti lang ang upuan.", phonetic: "/maˈramiŋ estudˈjante/", ar: "يدرس طلاب كثيرون (maraming + مفرد، مضاف لـ -ng!) في المكتبة رغم قلة الكراسي (kaunti + -ng)." },
      ],
      wrong: {
        wrong: "tatlo libro (نسيان رابط -ng بعد الأرقام: dalawang/tatlong/apat na!). / Marami estudyante (نسيان -ng بين marami والاسم!).",
        right: "tatlong libro · apat na upuan · maraming estudyante.",
        whyAr: "تُعامل الأرقام ومحددات الكمية (marami, kaunti, ilan, lahat ng) كصفات تُربط بالاسم التالي برابط Pang-angkop (-ng أو na، أو ng بعد lahat: lahat ng tao).",
      },
      quiz: {
        promptAr: "اختر التركيب العددي والكمي التاغالوغي السليم لعبارة 'أربعة معلمين (apat + guro)، وكثير من الماء (marami + tubig)، وكل الطلاب (lahat + estudyante)':",
        correct: "apat na guro · maraming tubig · lahat ng estudyante",
        distractors: ["apatng guro · marami na tubig · lahat na estudyante", "apat na mga guro · marami tubig · lahat estudyante", "apat ng guro · maraming mga tubig · lahat ang estudyante"],
        explanationAr: "يأخذ الرقم المنتهي بصامت (apat) رابط na منفصلاً (apat na guro)، وتأخذ marami رابط -ng (maraming tubig)، وتأخذ lahat اللاحقة ng (lahat ng).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "تلازم البؤرة مع **النظام التاغالوغي الفذ للأصوات (Pokus / Focus System)**: اختيار لاحقة الفعل (**-um- / mag-** لبؤرة الفاعل، مقابل **-in / i- / -an** لبؤرة المفعول أو الأداة أو المستفيد!) يحدد فوراً أين توضع **ang** و **ng** و **sa**!",
      formulas: [
        { labelAr: "قانون البؤرة المحوري في التاغالوغية (المفعول به المعرف بـ 'الـ' يُمنع فيه استخدام Actor Focus!!)", pattern: "خطأ قاتل في التاغالوغية: *Kumain ako ang mansanas! (لا تجتمع -um-/mag- مع المفعول المعرف بـ ang!) | خياران صحيحان فقط: 1) نكرة ← Kumain ako ng mansanas (أكلتُ تفاحةً — نجيب بـ ng!). 2) معرفة محددة ← Kinain ko ang mansanas (أكلتُ التفاحةَ — فعل بـ -in- يجعل التفاحة ang والفاعل ko!)." },
        { labelAr: "توزيع بؤر المفعولية الثلاث (Patient -in، Instrument/Beneficiary i-، Location/Direction -an!)", pattern: "basahin (اقرأْ الشيء نفسه) · ibigay (أعطِ الشيء المنقول بـ i-!) · buksan / bigyan (افتحْ أو أعطِ المستفيد بـ -an: Binigyan ko siya ng libro!)." },
        { labelAr: "الملازمات الشعورية (takot sa يخاف من، tiwala sa يثق بـ، hilig sa شغوف بـ)", pattern: "May tiwala ako sa iyo (أثق بك) · Natatakot siya sa dilim (يخاف من الظلام: sa!)." },
      ],
      examples: [
        { target: "Bumili ako ng kape sa tindahan, pero binili ko ang kape na gusto mo.", phonetic: "/bumiˈli aˈko ŋ kaˈpe ... biniˈli ko aŋ kaˈpe/", ar: "اشتريتُ قهوةً نكرة (bumili + ng)، لكني اشتريتُ القهوةَ التي تحبها بعينها (binili + ang كفعل مفعولي!)." },
        { target: "Ibinigay ko kay Ana ang sulat, at binigyan ko siya ng regalo.", phonetic: "/ɪbɪnɪˈɡaj ... bɪnɪɡˈjan/", ar: "أعطيتُ الرسالةَ (بؤرة المنقول i- ← ang sulat!) لآنا (kay Ana)، وأعطيتُها هي (بؤرة المستفيد -an ← siya!) هديةً (ng regalo)." },
        { target: "Huwag kang matakot sa pagsubok; may tiwala ako sa kakayahan mo.", phonetic: "/maˈtakot sa/", ar: "لا تخفْ من التجربة (-sa)؛ لدي ثقة بقدرتك (-sa)." },
      ],
      wrong: {
        wrong: "Uminom ako ang tubig. / Nagbigay ako kay Pedro ang libro.",
        right: "Uminom ako ng tubig (o Ininom ko ang tubig). / Ibinigay ko kay Pedro ang libro.",
        whyAr: "تُحوّل الأفعال الموجهة بالفاعل (-um-, mag-, ma-) المفعولَ إلى نكرة مسبوقة بـ ng، بينما إذا أردتَ تعيين المفعول المحدّد بـ ang ('الكتابَ') وجب نقل الفعل إلى صيغة بؤرة المفعول (-in-, i-, -an) وتحويل الفاعل إلى ng/ko!",
      },
      quiz: {
        promptAr: "أراد متكلم تاغالوغي القول: 'قرأتُ ذلك الكتابَ بعينه (ang librong iyon) في المكتبة'. أي صياغة سليمة نحوياً؟",
        correct: "Binasa ko ang librong iyon sa aklatan.",
        distractors: ["Nagbasa ako ang librong iyon sa aklatan.", "Bumasa ako ang librong iyon sa aklatan.", "Binasa ako ng librong iyon sa aklatan."],
        explanationAr: "المفعول به المعرّف بالإشارة (ang librong iyon) يفرض استخدام صيغة بؤرة المفعول (binasa) وتغيير الفاعل إلى صيغة Ng (ko).",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط التاغالوغية الدقيقة للأزمنة والأسباب والغايات: **para / upang** (لكي)، **dahil / sapagkat** (لأن)، **kaya** (لذلك)، **kahit (na)** (رغم أن)، والربط الفارق في التوقيت بين **nang** (عندما للماضي) و **kapag / kung** (عندما للعادة والمستقبل)!",
      formulas: [
        { labelAr: "فرق التوقيت الجوهري: nang (حدث وقع في الماضي مرة!) مقابل kapag / pag (كلما/عندما للمضارع أو المستقبل!)", pattern: "Nang dumating siya, umalis ako (عندما وصل أمس، غادرتُ — ماضٍ محدد ← nang!) vs Kapag umulan, hindi kami aalis (عندما/كلما تمطر، لن نذهب — عادة أو مستقبل ← kapag!)." },
        { labelAr: "روابط السبب والنتيجة والغاية في الفصحى والمحكية", pattern: "dahil / kasi (لأن) · kaya (لذلك) · para / upang + فعل (لكي — مع اختلاف الفاعل تستعمل para/upang + فعل بالمصدر!)." },
        { labelAr: "الاستدراك بالصيغة المركبة (kahit na ... ay ... pa rin / gayunman)", pattern: "Kahit na pagod siya, nagpatuloy pa rin siya sa trabaho (رغم أنه متعب، واصل العمل على أي حال — لاحظ pa rin!)." },
      ],
      examples: [
        { target: "Nag-aaral ako araw-araw upang matuto ng Tagalog nang mabilis.", phonetic: "/ˈupaŋ maˈtuto naŋ maˈbilis/", ar: "أدرس كل يوم لكي (upang) أتعلم التاغالوغية بسرعة (ظرف بـ nang!)." },
        { target: "Nang umalis ang tren kahapon, biglang umulan nang malakas.", phonetic: "/naŋ umaˈlis aŋ tren/", ar: "عندما غادر القطار أمس (ماضٍ محدد ← nang!)، أمطرت فجأة بغزارة." },
        { target: "Kahit na malakas ang ulan, pumasok pa rin siya sa opisina.", phonetic: "/ˈkahit na ... pa rin/", ar: "على الرغم من أن المطر غزير (Kahit na)، إلا أنه ذهب إلى المكتب مع ذلك (pa rin!)." },
      ],
      wrong: {
        wrong: "Kapag dumating siya kahapon... / Nang darating siya bukas... (الخلط بين nang للماضي المحكي المحدد و kapag للمستقبل/التكرار!).",
        right: "Nang dumating siya kahapon... / Kapag dumating siya bukas...",
        whyAr: "تختص nang بربط الجملة الزمنية الماضية الواقعية ('حينَ حدث أمس')، بينما تختص kapag بالشرط الزمني المتكرر أو المستقبلي ('كلما / عندما يقع غداً').",
      },
      quiz: {
        promptAr: "اختر الأداة الزمنية السليمة في الجملتين: 1) عندما اتصلتَ بي أمس كنت نائماً، 2) عندما تصل غداً إلى المطار اتصل بي فوراً:",
        correct: "1) Nang tumawag ka kahapon · 2) Kapag dumating ka bukas",
        distractors: ["1) Kapag tumawag ka kahapon · 2) Nang dumating ka bukas", "1) Ng tumawag ka kahapon · 2) Kung tumawag ka kahapon", "1) Para tumawag ka kahapon · 2) Dahil dumating ka bukas"],
        explanationAr: "تتطلب الجملة الزمنية الماضية المحددة nang، بينما تتطلب الجملة المستقبلية الشرطية kapag.",
      },
    },
    wishesConditionals: {
      summaryAr: "الشرط والتمني التاغالوغي عبر **kung** (إذا/لو)، وصياغة الندم والشرط الماضي غير الواقع بواسطة الملحق السحري **sana** (بمعنى ليت/لو كان ممكناً)، و **maliban kung / basta't**!",
      formulas: [
        { labelAr: "حالة التمني والشرط المستحيل بالكلمة السحرية المُلْحَقَة 'sana'!", pattern: "الموضع: الموضع الثاني أو نهاية الفعل! ← Kung nalaman ko sana nang maaga, natulungan kita sana (لو كنتُ علمتُ باكراً، لكنتُ ساعدتُك! — تدل sana على غير الواقع والندم والتمني!)." },
        { labelAr: "التمني المأمول والدعاء الحميم بـ Sana + فعل/جملة", pattern: "Sana makapunta ka sa salu-salo bukas! (آمل/ليتك تستطيع الحضور للحفلة غداً!) · Sana ay gumaling ka na!" },
        { labelAr: "شروط التقييد والاستثناء (basta't بشرط أن، maliban kung ما لم)", pattern: "Tutulungan kita, basta't magpakatotoo ka (سأساعدك بشرط أن تكون صادقاً)." },
      ],
      examples: [
        { target: "Kung sinabi mo lang sana sa akin kahapon, hindi sana nangyari ito.", phonetic: "/saˈna sa ˈakin/", ar: "لو كنتَ أخبرتني فقط (sana في جملة الشرط!) أمس، لما حدث هذا (hindi sana في الجواب!)." },
        { target: "Sana ay maging masaya at matagumpay ang bagong proyekto natin.", phonetic: "/ˈsana aj/", ar: "أتمنى (Sana) أن يكون مشروعنا الجديد سعيداً وناجحاً." },
        { target: "Lalabas tayo ng alas singko, maliban kung umulan nang malakas.", phonetic: "/maˈliban kuŋ/", ar: "سنخرج في الخامسة، ما لم (maliban kung) تمطر بغزارة." },
      ],
      wrong: {
        wrong: "Kung mayaman ako, bibili ako ng bahay kahapon (غياب علامة الافتراض الندمي sana عند الكلام عن ماضٍ لم يحدث!).",
        right: "Kung mayaman lang sana ako, bumili na sana ako ng bahay kahapon.",
        whyAr: "يعتمد الشرط المخالف للواقع في التاغالوغية على الملحق الافتراضي sana مضافاً إلى الصيغة التامة أو المتوقعة لبيان أن الحدث لم يقع فعلاً.",
      },
      quiz: {
        promptAr: "اختر الصيغة التاغالوغية السليمة للندم الماضي 'لو لم أتأخر أمس، لَركبتُ الحافلة الأولى (nakasakay sa unang bus)':",
        correct: "Kung hindi lang sana ako nahuli kahapon, nakasakay na sana ako sa unang bus.",
        distractors: ["Kung hindi ako nahuli bukas, sasakay ako kahapon.", "Basta't nahuli ako kahapon, hindi nakasakay.", "Dahil nahuli sana ako, kaya nakasakay."],
        explanationAr: "يستعمل الشرط المخالف للماضي (kung + نفي + sana + صيغة تامة nahuli) مع (صيغة تامة + na sana) في الجواب.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "نظام التركيز والبلاغة التاغالوغية: الجملة المعكوسة بالرابط **ay** (مقابل الترتيب الفعلي الطبيعي VSO/VOS!)، وإبراز الفاعل بـ **ang** في جملة معرّفة، وفعل المصادفة والقدرة التاغالوغي العجيب (**maka-/ma-** مقابل **nakapag-**!)!",
      formulas: [
        { labelAr: "الترتيب الطبيعي (الفعل أولاً!) مقابل الترتيب العكسي الرصين بـ 'ay'!", pattern: "طبيعي حواري (فعل + فاعل + مفعول): Kumakain si Maria ng mangga | رسمي/إخباري بعكس الفاعل (مبتدأ + ay + خبر): Si Maria ay kumakain ng mangga (الرابط ay لا يُترجم 'يكون' في الحقيقة بل هو علامة انعكاس الجملة!)." },
        { labelAr: "القدرة والعفوية بـ 'maka-/naka-' مقابل 'ma-/na-' (أفعال المصادفة والاستطاعة!)", pattern: "Nabili ko (تمكنت من شرائه / اشتريتُه أخيراً، بدل مجرد binili!) · Nahulog ang baso (سقط الكوب سهواً — غير متعمد بـ na-!) · Nakakita (تمكن من الرؤية/شاهد مصادفة!)." },
        { labelAr: "تأكيد الجملة المقطوعة (Ikaw ang... / Ito ang...)", pattern: "Ikaw ang nagligtas sa akin! (أنتَ مَن أنقذني! — استخدام اسم الفاعل الاسمي بـ ang!)." },
      ],
      examples: [
        { target: "Si Rizal ay isinilang sa Calamba, at maraming Pilipino ang humahanga sa kanya.", phonetic: "/aj ɪsɪˈnilaŋ/", ar: "وُلد ريزال في كالامبا (Si Rizal ay... لـ الترتيب العكسي الرسمي)، وكثير من الفلبينيين معجبون به." },
        { target: "Nabasag nang hindi sinasadya ang plato nang mahulog ito sa sahig.", phonetic: "/naˈbasag ... maˈhulog/", ar: "انكسر الصحنُ دون قصد (المطاوع اللاإرادي na-basag!) حين سقط على الأرض (mahulog)." },
        { target: "Sa wakas, nakabili na rin ako ng tiket para sa konsyerto!", phonetic: "/nakabiˈli na rin/", ar: "أخيراً تمكنتُ من شراء (الاستطاعة التامة naka-!) تذكرة للحفل!" },
      ],
      wrong: {
        wrong: "Siya ay ay mabait? لا، الخطأ الشائع: Ang pangalan ko ay si Juan (وجود si غير لازم هنا، بل Ang pangalan ko ay Juan)؛ أو الخلط بين binasag (كسره متعمداً) و nabasag (انكسر عرضاً!).",
        right: "Nabasag ang baso nang aksidente. / Ang pangalan ko ay Juan.",
        whyAr: "تميّز البادئات التاغالوغية بدقة بين الفاعل المتعمّد (-um- / -in-: binasag = كَسَرَ عن قصد) وبين الحدث العرضي/الممكن (ma-/na-: nabasag = انكسرَ عرضاً، أو nabili = تسنّى له شراؤه).",
      },
      quiz: {
        promptAr: "اختر الفرق المعنوي السليم بين 'Inihulog ko ang papel' و 'Nahulog ang papel':",
        correct: "الأولى تعني 'ألقيتُ/أسقطتُ الورقة عمداً'، والثانية 'سقطت الورقة عرضاً/مصادفة'",
        distractors: ["الأولى مستقبل والثانية ماضٍ منتهٍ", "الأولى تعني 'قرأتُ' والثانية 'مزّقتُ'", "كلاهما بمعنى واحد ولا فرق بينهما"],
        explanationAr: "البادئة i- تعبر عن فعل موجه متعمّد لمفعول منقول، بينما تحوّل السوابق na-/ma- الجذر إلى فعل عرضي غير متعمّد أو ممكن.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "العمق الصرفي للتاغالوغية الأوسترونيزية: تحويل الصفات والأسماء المجردة بمحيط **ka-...-an** (`kabutihan, kalayaan`)، وأدوات المهنة والمحل (**mag-/man-, taga-, pampa-**)، وإبدال الصوامت الأنفي (**pang- + b/p → pam-, pang- + d/l/r/s/t → pan-**)!",
      formulas: [
        { labelAr: "المحيط التجريدي الأصيل 'ka-...-an' (تحوّل الصفة إلى اسم مجرد)", pattern: "mabuti (جيد) → kabutihan (الطِيبة/الخير) · malaya (حر) → kalayaan (الحرية!) · maganda → kagandahan (الجمال!) · bayan → kababayan (مواطن/ابن البلد!)." },
        { labelAr: "التناغم الصوتي لقانون 'pang-' و 'mang-' (m / n / ng حسب الحرف التالي!)", pattern: "قبل b/p تصبح m (مع سقوط الحرف أحياناً): pang + bili = pambili / pamili · pang + bansa = pambansa (وطني!) | قبل d,l,r,s,t تصبح n: pang + tapon = pantapon / panapon · mang + tahi = mananahi (خياط!)." },
        { labelAr: "سوابق الأماكن والمنشأ والمِهَن (taga-, mang-, -an/-han)", pattern: "taga-Maynila (من أهل مانيلا!) · tagapagsalita (متحدث رسمي!) · aklatan (مكتبة ← aklat+an!) · tindahan (متجر ← tinda+han!)." },
      ],
      examples: [
        { target: "Ang kagandahan ng ating bansa at ang kabutihan ng mga mamamayan ay kahanga-hanga.", phonetic: "/kaɡanˈdahan ... kabuˈtihan/", ar: "جمال (ka-ganda-han) بلدنا وطيبة (ka-buti-han) المواطنين رائعان." },
        { target: "Ang wikang Filipino ay ating wikang pambansa at simbolo ng kalayaan.", phonetic: "/pamˈbansa ... kalaˈjaan/", ar: "اللغة الفلبينية هي لغتنا الوطنية (pang + bansa = pambansa بتحول ng→m!) ورمز الحرية (ka-laya-an)." },
        { target: "Pupunta ako sa aklatan upang makausap ang mga tagapag-alaga roon.", phonetic: "/akˈlatan ... roˈon/", ar: "سأذهب إلى المكتبة (-an المكانية على aklat) لأحدث المسؤولين عن الرعاية (taga-) هناك (تتبدل d إلى r بين متحركين!)." },
      ],
      wrong: {
        wrong: "pangbansa / panglinis (ترك ng دون قلبها إلى m قبل b/p وإلى n قبل d/l/r/s/t في الكلمات المندمجة القياسية!). / kabutian (إهمال -han بعد متحرك!).",
        right: "pambansa · panlinis · kabutihan.",
        whyAr: "تفرض قواعد الصرف الفلبينية التناغم الأنفي: تقلب ng إلى m قبل p/b (pambansa, pampubliko)، وإلى n قبل d/l/r/s/t (panlinis, pandiwa)؛ كما يلحق حرف h أحياناً بين الصوائت في -han (kabutihan).",
      },
      quiz: {
        promptAr: "طبّق قواعد الصرف والتناغم الأنفي على التراكيب التاغالوغية التالية: 1) وطني (pang + bansa)، 2) أداة تنظيف (pang + linis)، 3) الجمال (ka- + ganda + -an):",
        correct: "pambansa · panlinis · kagandahan",
        distractors: ["pangbansa · panglinis · kagandaan", "panbansa · pamlinis · kagandhan", "pambansa · panlinis · kagandaan"],
        explanationAr: "تقلب ng أمام b إلى m (pambansa)، وأمام l إلى n (panlinis)، وتُقحم h بين صائتَين في محيط ka-...-an لتصير kagandahan.",
      },
    },
    punctuationMechanics: {
      summaryAr: "أشهر قاعدة إملائية تُمتَحن في الفلبينية (**Komisyon sa Wikang Filipino — KWF Ortograpiyang Pambansa**): التمييز القطعي بين **ng** (مقطعين لا صوت واحد /naŋ/) و **nang**، وقاعدة **d ↔ r** (مثل `din/rin`, `daw/raw`, `dito/rito`)، والشرطة مع سوابق `mag-` قبل متحرك (`mag-aral`)!",
      formulas: [
        { labelAr: "القاعدة الذهبية الفاصلة: 'ng' مقابل 'nang' (تُنطقان /naŋ/ معاً لكن تختلفان كلياً!)", pattern: "تُكتب 'nang' في حالات محددة فقط: 1) بمعنى 'عندما/حين' (Nang dumating siya). 2) بمعنى 'لكي' (Mag-aral nang makapasa). 3) للظرف والكرار والكيف (lumakad nang mabilis = مشى بسرعة، naghintay nang matagal، takbo nang takbo!). | وفي ما عدا ذلك (المفعول به النكرة والملكية والساعة!) تُكتب 'ng': kumain ng mangga, bahay ng guro, alas tres ng hapon!" },
        { labelAr: "قاعدة إبدال D إلى R (Palitang D at R: din/rin، daw/raw، dito/rito)!", pattern: "تتحول d → r إذا سبقتها الكلمة مباشرة بحرف علة أو شبه علة (w, y) — مثال: ako rin (أنا أيضاً — بعد o!)، ikaw raw (يُقال أنت — بعد w!)، dito أو rito (pumunta rito!) | وتبقى d بعد الصامت: mahal din، aalis daw!" },
        { labelAr: "الشرطة الإجبارية في الوصل (Gitling / -) — قواعد KWF الحديثة!", pattern: "1) التقاء سابقة منتهية بصامت مع جذر يبدأ بمتحرك لمنع الخلط المقطعي: mag-aral, pag-ibig, nag-iisip (ممنوع *magaral!). 2) الكلمات المكررة: araw-araw, gabi-gabi. 3) مع الكلمات الأجنبية غير المتأقلمة: mag-email, i-delete!" },
      ],
      examples: [
        { target: "Nang bumili ako ng pagkain, kumain kami nang mabilis at nag-aral din.", phonetic: "/naŋ ... ŋ ... naŋ maˈbilis/", ar: "عندما (nang الزمنية) اشتريتُ طعاماً (ng المفعولية!)، أكلنا بسرعة (nang الظرفية!) ودرسنا (mag-aral بالشرطة!) أيضاً (din بعد صامت لـ t/l!)." },
        { target: "Ikaw rin pala ang nagsulat ng magandang tula na ito!", phonetic: "/iˈkaw rin ... naɡˈsulat ŋ/", ar: "أنتَ أيضاً إذاً (ikaw + rin لأن w شبه علة!) مَن كتبَ القصيدة (ng المفعولية!)." },
        { target: "Halika rito at mag-usap tayo nang masinsinan.", phonetic: "/haˈlika ˈrito ... maɡˈʔusap/", ar: "تعالَ إلى هنا (rito بعد حرف العلة a!) ولنتحدث (mag-usap بشرطة بعد g وقبل u!) بجدية (nang الظرفية!)." },
      ],
      wrong: {
        wrong: "Kumain siya ng mabilis. / Nang hapon (ممنوع!). / Magaral tayo dito (حذف الشرطة من mag-aral وعدم إبدال d→r في rito بعد متحرك، وإن أجازت KWF حديثاً المرونة في بعض مواضع d/r لكن القاعدة الفصحى r بعد العلة!).",
        right: "Kumain siya nang mabilis. / Alas kuwatro ng hapon. / Mag-aral tayo rito.",
        whyAr: "تستوجب الظروف والكيفية (بسرعة، ببطء) وربط التكرار استخدام nang، بينما تأخذ المفعولية والملكية والزمان 'ng'؛ كما تفرض قواعد KWF الشرطة بين صامت السابقة ومتحرك الجذر (mag-aral, pag-ibig).",
      },
      quiz: {
        promptAr: "اختر الجملة التاغالوغية التي تطبق قواعد KWF بدقة في (ng vs nang، والشرطة، وإبدال d/r):",
        correct: "Nang dumating siya sa bahay, nagluto siya ng adobo at kumain nang mabagal kasama rin ng pamilya.",
        distractors: ["Ng dumating siya sa bahay, nagluto siya nang adobo at kumain ng mabagal kasama din ng pamilya.", "Nang dumating siya, nag-luto siya ng adobo at kumain ng mabagal.", "Ng dumating siya sa bahay, nagluto nang adobo, nagusap din sila."],
        explanationAr: "تأخذ أداة الزمان الظرفية (عندما) وأداة الكيفية (ببطء) إملاء nang؛ بينما المفعولية (الطعام adobo) والملكية تأخذ ng؛ وتقلب din إلى rin بعد المتحرك a في kasama.",
      },
    },
  },
  {
    lang: "my",
    nameAr: "البورمية",
    pronounMatrix: {
      summaryAr: "الضمائر البورمية في نظامها الصارم للجنس والأدب والسن: **ကျွန်တော်** (أنا للذكر)، **ကျွန်မ** (أنا للأنثى)، **ခင်ဗျား / ရှင် / မင်း** للمخاطب، وتذييل الأدب الإجباري **ခင်ဗျာ / ရှင့်** (مقابل الرجل/المرأة) مع ثبات الفعل للجميع!",
      formulas: [
        { labelAr: "ضمائر المتكلم والمخاطب المحددة للجنس والاحترام (لا تتغير في الفعل!)", pattern: "متكلم ذكر: ကျွန်တော် (تُنطق tɕənɔ̀!) | متكلم أنثى: ကျွန်မ (تُنطق tɕəmɑ̰!) | مخاطَب رسمي من رجل: ခင်ဗျား · من امرأة: ရှင် (أو مخاطبة الود/الأصغر: မင်း / နင်)!" },
        { labelAr: "تحوّل الضمائر في الملكية بنغمة عالية أو باطشة (Creaky Tone — سمة بورمية خارقة!!)", pattern: "ကျွန်တော် → ကျွန်တော့် (كتابي/لي: أُضيفت نقطة تحتية ့ لخفض النغمة! لاحظ ငါ → ငါ့، သူ → သူ့ = ملكُه! بدون كلمة إضافية حتى!)" },
        { labelAr: "صيغ الاحترام النهائية في الحديث", pattern: "للرجل: ... ခင်ဗျာ (تُنطق khəmjɑ̀ مثل نعم سيدي) | للمرأة: ... ရှင့် (ʃɪ̰ɴ) · وللغائب: သူ (هو/هي) / သူတို့ (هم/هن، لاحقة الجمع -တို့!)" },
      ],
      examples: [
        { target: "ကျွန်တော် မြန်မာစာ သင်နေပါတယ် ခင်ဗျာ။", phonetic: "/tɕəˈnɔ̀ mjəˈmà-zà θɪ̀ɴ-nè-bà-dɛ̀ khəˈmjɑ̀/", ar: "أنا (رجل: ကျွန်တော်) أدرس البورمية الآن (الأدب في الفعل -ပါ-، والتذييل المهذب للرجل ခင်ဗျာ!)." },
        { target: "ကျွန်မ သူ့စာအုပ်ကို ဖတ်ပြီးပါပြီ ရှင့်။", phonetic: "/tɕəˈmɑ̰ θṵ sà-ʔoʊʔ-ɡò/", ar: "أنا (امرأة: ကျွန်မ) قرأتُ كتابه/ها بالفعل (သူ بنغمة باطشة သူ့ = له/لها!!)." },
        { target: "ခင်ဗျားတို့ မနက်ဖြန် ဘယ်သွားကြမလဲ ခင်ဗျာ။", phonetic: "/khəˈmjɑ́-dò/", ar: "إلى أين ستذهبون أنتم (جمع المخاطب -တို့!) غداً؟" },
      ],
      wrong: {
        wrong: "ကျွန်တော် مَرْأَة تقول ကျွန်တော် ရှင့် (خلط ضمير الرجل ကျွန်တော် مع تذييل المرأة ရှင့်!). / သူ رဲ့ စာအုပ် (رغم وجود ရဲ့، فالأصيل والأصح الفصيح جعل الضمير في النغمة الباطشة သူ့ عدا الأسماء!).",
        right: "ကျွန်မ စာဖတ်နေပါတယ် ရှင့်။ / သူ့စာအုပ် (أو သူရဲ့ عادياً لكن النطق الفصيح المتقن थु့!).",
        whyAr: "يلزم التوافق الجندري الصارم في المتكلم والمخاطب والتذييل (ذكر: ကျွန်တော် + ခင်ဗျာ؛ أنثى: ကျွန်မ + ရှင့်)؛ كما تُحوّل الضمائر والأسماء منتهية بنغمة منخفضة/مستوية إلى النغمة الباطشة (့) للدلالة المباشرة على التملك (ငါ→ငါ့, သူ→သူ့).",
      },
      quiz: {
        promptAr: "سيدة بورمية تتحدث باحترام وتقول: 'هذا كتابي أنا (ملكية مؤنثة لنفسها: ကျွန်မ)، وذاك كتابُهُ هو (သူ့)'. اختر الجملة السليمة:",
        correct: "ဒါက ကျွန်မရဲ့ စာအုပ်ပါ ရှင့်၊ အဲဒါက သူ့စာအုပ်ပါ။",
        distractors: ["ဒါက ကျွန်တော်ရဲ့ စာအုပ်ပါ ရှင့်၊ အဲဒါက သူရဲ့ စာအုပ်ပါ।", "ဒါက ကျွန်မ စာအုပ်ပါ ခင်ဗျာ၊ အဲဒါက သူ့။", "ဒါက ငါ့ စာအုပ် ခင်ဗျာ၊ အဲဒါက ငါ။"],
        explanationAr: "تستعمل المرأة ကျွန်မ للمتكلم و ရှင့် للاحترام الأنثوي في ختام الحديث، ويُختزل تملك الغائب بالنغمة الباطشة على သူ ليصير သူ့.",
      },
    },
    questionMatrix: {
      summaryAr: "القاعدة الاستفهامية الصارمة في البورمية (الأكثر إشراقاً ووضوحاً!): التمييز المقطوع في نهاية الجملة بين **လား (-lá)** لأسئلة (نعم/لا) و **လဲ (-lɛ́)** لأسئلة الاستفهام المعلوماتي (`ဘယ်، ဘာ، ဘယ်သူ، ဘယ်တော့` — لا يصح الخلط بينهما أبداً!)، والنغمة التفسيرية المبدلة في الفعل قبلها (`တယ် → သလား` / `မလား`!)!",
      formulas: [
        { labelAr: "قاعدة لازمة: လား (لأسئلة نعم/لا فقط) مقابل လဲ (لأسئلة أين/ماذا/متى فقط)!!", pattern: "بلا كلمة استفهام (نعم/لا): မင်း သွားမလား? (هل ستذهب؟ — لاحقة المستقبل မ- + လား!) | بوجود كلمة استفهام (ဘယ်/ဘာ): မင်း ဘယ်သွားမလဲ? (إلى أين ستذهب؟ — المستقبل မ- + လဲ!)" },
        { labelAr: "التحول الفصيح للاحقة الفعل قبل السؤال (حذف ت- وإبدالها بـ သ-/မ-)", pattern: "خبر الحاضر/الماضي: သွားတယ် (يذهب/ذهب) → في السؤال: သွားသလား? / ဘယ်သွားသလဲ? (يتحول التام/الحالي တယ် إلى သလား و သလဲ — في الأدب: သနည်း!!)." },
        { labelAr: "خريطة كلمات 'ဘ-' الاستفهامية (الموضوعة مكان الإجابة تماماً)", pattern: "ဘယ်သူ? (مَن) · ဘာ? (ماذا) · ဘယ်မှာ? (أين) · ဘယ်တော့? (متى مستقبل) · ဘယ်တုန်းက? (متى ماضٍ!) · ဘာလို့/ဘာကြောင့်? (لماذا) · ဘယ်လို? (كيف)" },
      ],
      examples: [
        { target: "ခင်ဗျား မြန်မာစကား ပြောတတ်သလား၊ ဒါမှမဟုတ် အခုမှ သင်နေတာလား။", phonetic: "/pjɔ́-dʌʔ θəˈlá ... θɪ̀ɴ-nè-dà-lá/", ar: "هل تجيد التحدث بالبورمية (တတ်တယ် → တတ်သလား!)، أم أنك تتعلّم للتو؟ (سؤال نعم/لا ← لاحقة လား!)." },
        { target: "ဒီစာအုပ်ကို ဘယ်သူ ရေးခဲ့သလဲ၊ ဘယ်မှာ ဝယ်လို့ ရနိုင်မလဲ။", phonetic: "/bə-ðù jé-ɡɛ̰ θəˈlɛ́/", ar: "مَن ألّفَ هذا الكتاب (كلمة ဘယ်သူ تفرض လဲ: ရေးခဲ့သလဲ!)، وأين يمكن شراؤه (ဘယ်မှာ تفرض လဲ: ရနိုင်မလဲ!)؟" },
        { target: "မနက်ဖြန် ဘယ်နှနာရီလောက် အစည်းအဝေး စမလဲ ခင်ဗျာ။", phonetic: "/bɛ̀-nə nà-jì ... sɑ̰ məˈlɛ́/", ar: "في حوالي أي ساعة (ဘယ်နှနာရီ) سيبدأ الاجتماع غداً (المستقبل مع استفهام: စမလဲ!)؟" },
      ],
      wrong: {
        wrong: "မင်း ဘယ်သွားသလား? (جمع كلمة ဘယ် مع لاحقة လား!!). / မင်း ထမင်း စားပြီးပြီလဲ? (استخدام လဲ في سؤال نعم/لا بدون أداة 'ماذا/أين'!).",
        right: "မင်း ဘယ်သွားသလဲ? / မင်း ထမင်း စားပြီးပြီလား?",
        whyAr: "يتحدد انتهاء الجملة البورمية في السؤال بقانون حديدي: وجود أداة استفهام (ဘယ်, ဘာ...) يحتم الختم بـ လဲ، وغيابها يحتم الختم بـ လား؛ كما يتحول တယ် في الخبر إلى သ- عند السؤال (သလား/သလဲ).",
      },
      quiz: {
        promptAr: "اختر التطابق الاستفهامي البورمي السليم لـ: 1) هل جئتَ اليوم؟ (ဒီနေ့ လာ...)، 2) متى جئتَ (متى ماضٍ: ဘယ်တုန်းက လာ...)؟:",
        correct: "1) ဒီနေ့ လာသလား · 2) ဘယ်တုန်းက လာသလဲ",
        distractors: ["1) ဒီနေ့ လာသလဲ · 2) ဘယ်တုန်းက လာသလား", "1) ဒီနေ့ လာတယ်လား · 2) ဘယ်တုန်းက လာတယ်လဲ", "1) ဘာ လာသလား · 2) ဘယ်တုန်းက လာပြီ"],
        explanationAr: "السؤال التصديقي بلا أداة يختم بـ သလား، والسؤال بأداة (ဘယ်တုန်းက) يختم بـ သလဲ، وكلاهما يستبدل တယ် بـ သ-.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "الـ Postpositions (اللواحق الجرّية) في البورمية الترتيبية (SOV): **မှာ** (في/عند سكون ووقت)، **ကို** (إلى اتجاه ومفعول به!)، **က / ကနေ** (من مكان/الفاعل التوكيدي)، **နဲ့** (مع/بواسطة الآلة!)، **အတွက်** (لأجل)، وتغيير الصوت بالـ **Voicing (الألفاظ المجهورة المتأثرة!)**!",
      formulas: [
        { labelAr: "حروف الجر اللاحقة وتغيّر نطقها الصوتي (Voicing Sandhi — رغم ثبات رسمها!)", pattern: "အိမ်မှာ (في البيت: -မှာ /mà/ ثابتة!) · ရန်ကုန်ကို (إلى يانغون: -ကို تُنطق /-ɡò/ بعد صائت!) · ဘတ်စ်ကားနဲ့ (بالحافلة: -နဲ့ مع/وسيلة!) · ကျောင်းကနေ (من المدرسة: -ကနေ!)." },
        { labelAr: "حالات أظرف المكان المتبوعة بالملكية/الـ ရဲ့ (أو المائلة الساقطة '့'!)", pattern: "စားပွဲပေါ်မှာ (فوق الطاولة — عطف السكونမှာ مع ပေါ်!) · စားပွဲအောက်မှာ (تحت الطاولة) · အခန်းထဲမှာ (داخل الغرفة — لاحظ ထဲ+မှာ = في داخل!)" },
        { labelAr: "استعمال الفاعل كحرف جر توكيدي بـ 'က' (للفاعل أو منع الالتباس!)", pattern: "ကျွန်တော်က ဆရာပါ (أما أنا فـ معلم — تحصر الفاعل و تسلّط الضوء عليه!)." },
      ],
      examples: [
        { target: "မနက်က အိမ်ကနေ ရုံးကို ရထားနဲ့ လာခဲ့ပါတယ်။", phonetic: "/ʔèɪɴ-ɡə-nè jón-ɡò jə-tʰá-nɛ̰/", ar: "جئتُ صباحاً من البيت (-ကနေ) إلى المكتب (-ကို) بالقطار (-နဲ့ للوسيلة!)." },
        { target: "မင်းရဲ့ စာအုပ်က စားပွဲပေါ်မှာ မရှိဘူး၊ အိတ်ထဲမှာ ရှိတယ်။", phonetic: "/sɑ́-bwɛ́-bɔ̀-mà ... ʔeɪʔ-tʰɛ́-mà/", ar: "كتابُك ليس فوق الطاولة (ပေါ်မှာ)، بل داخل الحقيبة (ထဲမှာ)." },
        { target: "ဒီမုန့်တွေကို သူငယ်ချင်းတွေအတွက် ဈေးထဲက ဝယ်လာတာပါ။", phonetic: "/ðə-ŋɛ̀-dʑín-dwè-ʔətwɛʔ/", ar: "اشتريت هذه الحلويات (-ကို مفعول!) لأجل الأصدقاء (-အတွက်) من داخل السوق (ထဲက!)." },
      ],
      wrong: {
        wrong: "မှာ အိမ် ရှိတယ် (وضع حرف الجر قبل الاسم تقليداً للإنجليزية!). / ကျောင်းမှာ သွားမယ် (خلط السكون မှာ مع وجهة الذهاب ကို!).",
        right: "အိမ်မှာ ရှိတယ်။ / ကျောင်းကို သွားမယ်।",
        whyAr: "تلتصق جميع الأدوات الجرية البورمية في نهاية الاسم (Postpositions)؛ وتختص မှာ بالموقع الثابت والزمان بينما تختص ကို بالاتجاه والمفعول.",
      },
      quiz: {
        promptAr: "اختر التركيب البورمي السليم لعبارة 'القلم موجود داخل الصندوق (သေတ္တာ + ထဲမှာ)، وأذهب من هنا (ဒီကနေ) إلى المكتبة (စာကြည့်တိုက် + ကို) بالحافلة (ဘတ်စ်ကား + နဲ့)':",
        correct: "ဘောပင်က သေတ္တာထဲမှာ ရှိတယ်၊ ဒီကနေ စာကြည့်တိုက်ကို ဘတ်စ်ကားနဲ့ သွားမယ်။",
        distractors: ["ဘောပင် ထဲမှာ သေတ္တာ ရှိတယ်၊ ကို စာကြည့်တိုက် ကနေ ဘတ်စ်ကား។", "ဘောပင် သေတ္တာကို ရှိတယ်، စာကြည့်တိုက်မှာ ဘတ်စ်ကားက သွားမယ်။", "သေတ္တာ ဘောပင်မှာ ရှိတယ်، ဒီနဲ့ စာကြည့်တိုက်က ဘတ်စ်ကားကို។"],
        explanationAr: "يقع الموضع داخل الصندوق باللاحقة المركبة ထဲမှာ، ونقطة الانطلاق بـ ကနေ، والوجهة بـ ကို، والوسيلة بـ နဲ့.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الصفات البورمية هي أفعال وصفية أصيلة! (بلا فعل كينونة معها: `ကောင်းတယ်` = جيدٌ، و`ကောင်းတဲ့ + اسم` = جيد قبل الاسم مع رابط الوصل **တဲ့/သော**!)، والمقارنة بـ **ထက် ပို**، واشتقاق الظروف بالتكرار أو البادئة **တ-** و **-စွာ**!",
      formulas: [
        { labelAr: "حيلتان لاستخدام الصفة البورمية (الصفة بعد الاسم مجردة، أو قبله مع الرابط التابع 'တဲ့ / သော'!)", pattern: "1) الصفة متأخرة ملتصقة بالاسم: အိမ်ကြီး (بيت كبير) · စာအုပ်သစ် (كتاب جديد — تحذف الـ အ- الأولية مثل အသစ်→သစ်!). 2) الصفة متقدمة بجملة موصولة (محكياً တဲ့ / فصحى သော): ကြီးတဲ့ အိမ် / သန့်ရှင်းသော အခန်း!" },
        { labelAr: "المقارنة بـ ... ထက် ပို... (أكثر من) والتفضيل بـ အ-...-ဆုံး!", pattern: "ဒီလမ်းက ဟိုလမ်းထက် ပိုဝေးတယ် (هذا الطريق أبعد من ذاك — ထက် = من، و ပို = أكثر!) · အကောင်းဆုံး (الأفضل على الإطلاق: အ- + جذر + -ဆုံး!)" },
        { labelAr: "صوغ الظروف الفصيح والمحكي (تكرار مسبوق بـ ခပ်-/တ-، أو فصحى بـ -စွာ!)", pattern: "ဖြည်းဖြည်း ပြောပါ (تحدث ببطء — تكرار!) · ကောင်းကောင်း အိပ်ပါ (نم جيداً!) · သေသေချာချာ (بدقة — تكرار رباعي!) · ပျော်ရွှင်စွာ (بسعادة في الأدب بـ -စွာ!)." },
      ],
      examples: [
        { target: "ဒီစားသောက်ဆိုင်က ဟိုဆိုင်ထက် ပိုကောင်းပြီး ဈေးလည်း အသက်သာဆုံးပဲ။", phonetic: "/hò sʰàɪɴ-dɛʔ pò kaʊ́ɴ-bí/", ar: "هذا المطعم أفضل من (ထက် ပို) ذاك المطعم وأسعاره أيضاً هي الأرخص (تفضيل: အ-...-ဆုံး!)." },
        { target: "ကျေးဇူးပြုပြီး ဖြည်းဖြည်းနဲ့ ရှင်းရှင်းလင်းလင်း ပြောပေးပါ ခင်ဗျာ။", phonetic: "/pʰjé-bjé nɛ̰ ʃɪ́ɴ-ʃɪ́ɴ-lɪ́ɴ-lɪ́ɴ/", ar: "من فضلك تحدث لي (-ပေး) ببطء (ဖြည်းဖြည်း) وبوضوح (التكرار الأنيق ရှင်းရှင်းလင်းလင်း!)." },
        { target: "သန့်ရှင်းလှပတဲ့ (သို့မဟုတ် လှပသော) ပန်းခြံထဲမှာ လူတွေ လမ်းလျှောက်နေကြတယ်။", phonetic: "/θa̰ɴ-ʃɪ́ɴ lɑ̰-pɑ̰-dɛ̰/", ar: "يتنزه الناس في الحديقة النظيفة والجميلة (الصفة قبل الاسم موصولة بالرابط التابع တဲ့ في المحكية أو သော في المكتوبة!)." },
      ],
      wrong: {
        wrong: "ကောင်း အိမ် (وضع صفة مستقلة قبل الاسم دون ربطها بـ တဲ့/သော أو دمجها بعده!). / ပို အကောင်းဆုံး (جمع ပို 'أكثر' مع صيغة التفضيل المطلقة အ-...-ဆုံး!).",
        right: "ကောင်းတဲ့ အိမ် (သို့ အိမ်ကောင်း) · အကောင်းဆုံး।",
        whyAr: "الصفة في البورمية فعل حالة، لذا متى سبقت الاسم وجب وصْلها بالرابط التابع (တဲ့ محكياً أو သော فصحى) وإلا تلت الاسم مباشرةً في مركب؛ ولا تجتمع ပို مع صيغة التفضيل المطلقة အ-...-ဆုံး.",
      },
      quiz: {
        promptAr: "اختر التشكيل البورمي السليم لـ: 1) أكبر من ذاك (ထက်)، 2) الأجمل على الإطلاق (လှ = جميل)، 3) تحدث بوضوح وهدوء (ظرف بالتكرار):",
        correct: "ဟိုဟာထက် ပိုကြီးတယ် · အလှဆုံး · ဖြည်းဖြည်းနဲ့ ရှင်းရှင်း ပြောပါ",
        distractors: ["ဟိုဟာက အကြီးဆုံး · ပိုအလှဆုံး · ဖြည်း ပြောပါ", "ဟိုဟာမှာ ပိုကြီးတယ် · လှတဲ့ဆုံး · ရှင်း ပြောတယ်", "ဟိုဟာထက် ကြီးတယ်ဆုံး · အပိုလှ · ဖြည်းစွာ ประ"],
        explanationAr: "المقارنة تستعمل ထက် ပို (أكثر من)، والتفضيل المطلق يحيط الجذر بـ အ-...-ဆုံး (အလှဆုံး)، والظرف الحواري يتكرر مرتين (ဖြည်းဖြည်း).",
      },
    },
    aspectPastHabits: {
      summaryAr: "النظام الجانبي للفعل البورمي (**Realis `-တယ်` للواقع والحاضر والماضي مقابل Irrealis `-မယ်` للمستقبل والاحتمال، و`-ပြီ` للتوّ/التحوّل الجديد**)، والفرق الجوهري بين اللواحق الزمنية-الجانبية مثل **-နေ (مستمر)**، **-ပြီး (مكتمل)**، **-ဖူး (تجربة سابقة!)**، و **-လေ့ရှိ (عادة ماضية أو حاضرة!)**!",
      formulas: [
        { labelAr: "الازدواج الأساسي لأطر الفعل (محكي ↔ أدبي مكتوب!)", pattern: "محكي: သွားတယ် (أذهب/ذهبت) · သွားမယ် (سأذهب) · သွားပြီ (انطلقتُ الآن/بالفعل!) | مكتوب فصيح (كتب/صحف): သွားသည် · သွားမည် · သွားပြီ (الأدبي يُبدل تـ بـ ثـ والميم ذ- بميم-دَ!)." },
        { labelAr: "العلامات الجانبية الدقيقة قبل نهاية الفعل!", pattern: "-နေတယ် (يفعل الآن مستمراً) · -ဖူးတယ် (سبق لي في حياتي — النفي: မ-...-ဖူးဘူး!) · -လေ့ရှိတယ် (معتاد على الفعل — عادةً!)" },
        { labelAr: "إحاطة النفي الفولاذية 'မ-...-ဘူး' (مَحْذُوف فيها တယ်/မယ် تماماً!)", pattern: "မသွားဘူး (لا/لم/لن أذهب — تدخل မ- قبل الجذر وتُستبدل نهايات တယ်/မယ် بـ ဘူး دائماً! وفي الفصحى المكتوبة بـ မ-...-ပေ / မ-...-ပါ!)." },
      ],
      examples: [
        { target: "ငယ်ငယ်တုန်းက ညနေတိုင်း မြစ်ကမ်းမှာ ရေကူးလေ့ရှိခဲ့ပါတယ်။", phonetic: "/jè-kú-lɛ̰-ʃɪ̰-ɡɛ̰/", ar: "عندما كنت صغيراً، كنت معتاداً كل مساء (-လေ့ရှိ للعادة، مع ခဲ့ للماضي البعيد!) على السباحة في ضفة النهر." },
        { target: "ကျွန်တော် ပုဂံကို မရောက်ဖူးသေးဘူး၊ ဒါပေမဲ့ နောက်လ သွားမယ်။", phonetic: "/mə-jaʊʔ-pʰú-ðé-bú/", ar: "لم يسبق لي بعدُ (မ-...-ဖူး-သေး-ဘူး = لا-تجربة-بعد!) الوصول إلى باغان، لكني سأذهب الشهر القادم (မယ်)." },
        { target: "အခု မိုးရွာနေတယ်၊ ထမင်းလည်း ချက်ပြီးပြီ။", phonetic: "/mó-jwà-nè-dɛ̀ ... tʃʰɛʔ-pí-bì/", ar: "تمطر الآن (-နေတယ်)، وقد تمّ طهي الأرز بالفعل (-ပြီးပြီ!)." },
      ],
      wrong: {
        wrong: "မသွားတယ်ဘူး (بقاء တယ်/မယ် مع أداة النفي မ-...-ဘူး!). / မြန်မာနိုင်ငံကို သွားပြီးဖူးတယ် (وضع ပြီး قبل ဖူး بدون سياق تجربة صحيح).",
        right: "မသွားဘူး (သို့မဟုတ် မသွားသေးဘူး). / ရောက်ဖူးတယ်။",
        whyAr: "عند إدخال سابقة النفي မ-، يُحذف التذييل الخبري တယ်/မယ် ويلتصق مكانه التذييل المنفي -ဘူး (في المحكية و الفصحى الحديثة؛ وفي الجمل الاسمية مع ဟုတ် تكون မဟုတ်ဘူး).",
      },
      quiz: {
        promptAr: "اختر التصريف البورمي السليم لـ: 1) أقرأُ الآن (ဖတ်)، 2) لم أقرأ بعدُ (نفي + بعدُ သေး)، 3) سبق لي أن زرتُ ماندالاي (ရောက်):",
        correct: "1) ဖတ်နေတယ် · 2) မဖတ်ရသေးဘူး (أو မဖတ်သေးဘူး) · 3) ရောက်ဖူးတယ်",
        distractors: ["1) ဖတ်ဖူးတယ် · 2) မဖတ်တယ်ဘူး · 3) ရောက်နေမယ်", "1) ဖတ်မယ် · 2) ဖတ်မသေးဘူး · 3) ရောက်ပြီးဘူး", "1) ဖတ်သေးတယ် · 2) မဖတ်မယ်ဘူး · 3) ရောက်မယ်"],
        explanationAr: "الاستمرار يأخذ -နေတယ်، والنفي بـ 'لم بعدُ' يحيط الفعل بـ မ-...-သေးဘူး، والتجربة الحياتية السابقة تأخذ -ဖူးတယ်.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "النظام البورمي للجمع والمصنفات العددية (**မျိုးစိတ်ပြပုဒ် / Classifiers**): الترتيب الصارم `[الاسم] + [العدد] + [المصنف]` (`လူ ၃ ယောက်`)، ومفاجأة العدد **١٠ ومضاعفاته (١٠، ٢٠، ١٠٠) التي تستغني أحياناً عن المصنف وتستبدله بلاحقة التقريب غير المتغيرة أو تحفظ قوالبها الخاصة!**",
      formulas: [
        { labelAr: "الترتيب الفولاذي للعدّ والمصنفات الأساسية!", pattern: "ကလေး နှစ်ယောက် (طفلان: ယောက် للبشر!) · ကြောင် သုံးကောင် (3 قطط: ကောင် للحيوان!) · စာအုပ် လေးအုပ် (4 كتب: အုပ် للكتب!) · အိမ် တစ်လုံး (بيت واحد: လုံး للمستدير/المكعب والبيوت/السيارات؟ السيارات စီး، البيوت လုံး أو အိမ်!)." },
        { labelAr: "ظاهرة 'عشرة فأكثر' (حذف المصنف في أعداد المجموع العشري الكاملة مثل 10, 20, 30!)", pattern: "စာအုပ် ဆယ်အုပ် (بالمصنف أو: လူ နှစ်ဆယ် / စာအုပ် သုံးဆယ် — مع 20/30/100 غالباً ما يختفي المصنف إن لم يُرد التفصيل وتوضع ယောက် اختيارياً في الشائع، عدا الأرقام المركبة كـ 21!)." },
        { labelAr: "تلفظ وتطابق لاحقة الجمع (-တွေ في المحكية و -များ في الفصحى!)", pattern: "စာအုပ်တွေ (كتب — تحذف عند وجود رقم!) · နည်းနည်း (قليل) · အများကြီး (كثير جداً) · တချို့ (بعض!)" },
      ],
      examples: [
        { target: "ကျွန်တော့်မှာ ညီအစ်ကို နှစ်ယောက်နဲ့ ခွေးတစ်ကောင် ရှိပါတယ်။", phonetic: "/ɲì-ʔəkò n̥ə-jaʊʔ ... kʰwé tə-ɡaʊ̀ɴ/", ar: "لديّ أخوان (နှစ်-ယောက် للبشر!) وكلب واحد (တစ်-ကောင် للحيوانات!)." },
        { target: "စားပွဲပေါ်မှာ စာအုပ် ငါးအုပ်နဲ့ ဘောပင် သုံးချောင်း တင်ထားတယ်။", phonetic: "/sà-ʔoʊʔ ŋá-ʔoʊʔ ... θóʊɴ-dʑaʊ́ɴ/", ar: "على الطاولة خمسة كتب (-အုပ် للكتب!) وثلاثة أقلام (-ချောင်း للأسطواني الرفيع!)." },
        { target: "စာသင်ခန်းထဲမှာ ကျောင်းသား အများကြီး ရှိပေမဲ့ ထိုင်ခုံ နည်းနည်းပဲ ကျန်တော့တယ်။", phonetic: "/ʔəmjá-dʑí ... nɛ́-nɛ́/", ar: "في الصف طلاب كثيرون جداً (အများကြီး)، لكن لم يتبقَّ إلا قليل من الكراسي (နည်းနည်း)." },
      ],
      wrong: {
        wrong: "နှစ်ယောက် ကျောင်းသား (وضع العدد والمصنف قبل الاسم!). / စာအုပ်တွေ ငါးအုပ် (جمع لاحقة الجمع -တွေ مع عدد صريح!).",
        right: "ကျောင်းသား နှစ်ယောက်. / စာအုပ် ငါးအုပ်.",
        whyAr: "تسبق الكلمةُ المعدودةُ العددَ والمصنفَ في البورمية دائماً؛ وعند ذكر عدد معين (مثل ငါးအုပ်) تُحذف علامة الجمع (-တွေ / -များ).",
      },
      quiz: {
        promptAr: "اختر الترتيب والمصنف البورمي السليم لعبارة 'اشتريتُ ثلاث سيارات (ကား ← စီး)، ودفترين (ဗလာစာအုပ် ← အုပ်)، وفنجانين (ခွက် ← လုံး)':",
        correct: "ကား သုံးစီး၊ ဗလာစာအုပ် နှစ်အုပ်နဲ့ ခွက် နှစ်လုံး ဝယ်ခဲ့တယ်။",
        distractors: ["သုံးစီး ကား၊ နှစ်အုပ် ဗလာစာအုပ်နဲ့ နှစ်လုံး ခွက်।", "ကားတွေ သုံးယောက်، စာအုပ် နှစ်ချောင်း، ခွက် နှစ်ကောင်।", "ကား သုံးလုံး، စာအုပ် နှစ်စီး، ခွက် နှစ်အုပ်।"],
        explanationAr: "الترتيب: الاسم ثم العدد ثم المصنف (ကား သုံးစီး للمركبات، စာအုပ် နှစ်အုပ် للكتب والدفاتر، ခွက် နှစ်လုံး للأكواب والأشياء المستديرة/المجسمة) بلا جمع -တွေ.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "تركيب الأفعال المتعدية والتأثيرية في البورمية عبر **حشوات الاتجاه والأسلوب (Verb Particles قبل نهاية الجملة مثل `-ပေး` لأجلك، `-ထား` للإبقاء في حالة، `-ချင်` للرغبة، `-တတ်` للمهارة، `-နိုင်` للاستطاعة!)** وحروف الجر الفعلية!",
      formulas: [
        { labelAr: "قوة اللواحق الفاعلية المركبة (Pre-verbal / Auxiliary Modifiers داخل الجملة الفردية!)", pattern: "ပြောပြပေးပါ (تفضّل بالشرح لي: ပြော يقول + ပြ يُري + ပေး لأجلي + ပါ التماس!) · ရေးထားတယ် (كتبه وأبقاه مكتوباً جاهزاً: ထား!) · ဝယ်ချင်တယ် (أريد أن أشتري: -ချင်!)." },
        { labelAr: "حروف الجر الخاصة مع أفعال الشعور والعقل (ကို / နဲ့ / က / အပေါ်)", pattern: "သူ့ကို ယုံကြည်တယ် (أثق به: -ကို!) · ခွေးကို ကြောက်တယ် (أخاف من الكلب: -ကို!) · သီချင်းနားထောင်ရတာ ကြိုက်တယ် (أحب الاستماع للأغاني!)." },
        { labelAr: "الفروق الدقيقة بين التمكن العقلي (-တတ် معرفة المهارة) و الاستطاعة الظرفية (-နိုင် القدرة)", pattern: "ကားမောင်းတတ်တယ် (يجيد قيادة السيارة — مهارة مكتسبة: -တတ်!) vs အခု ကားမောင်းနိုင်တယ် (يستطيع القيادة الآن ظروفاً: -နိုင်!)." },
      ],
      examples: [
        { target: "ဒီစာကြောင်းရဲ့ အဓိပ္ပာယ်ကို ကျွန်တော့်ကို ရှင်းပြပေးလို့ ရမလား ခင်ဗျာ။", phonetic: "/ʃɪ́ɴ-pjɑ̰-pé-lò/", ar: "هل يمكنك شرح (-ရှင်း-ပြ-ပေး = يشرح + يوضح + لأجلي!) معنى هذه الجملة لي؟" },
        { target: "တံခါးကို ဖွင့်ထားခဲ့ပါ၊ ကျွန်တော် ခဏနေရင် ပြန်လာမယ်။", phonetic: "/pʰwɪ̰ɴ-tʰá-ɡɛ̰-bà/", ar: "اترك الباب مفتوحاً (ဖွင့်-ထား = يفتح ويُبقيه على تلك الحالة!)، وسأعود بعد قليل." },
        { target: "ကျွန်တော် ဗမာစကား နည်းနည်း ပြောတတ်ပေမဲ့ အများကြီး မရေးနိုင်သေးပါဘူး။", phonetic: "/pjɔ́-dʌʔ ... jé-nàɪɴ-ðé/", ar: "أجيد التحدث بالبورمية قليلاً (مهارة -တတ်)، لكنني لا أستطيع الكتابة كثيراً بعدُ (-နိုင်-)." },
      ],
      wrong: {
        wrong: "ကျွန်တော် မြန်မာစကား ပြောနိုင်တယ် (عند سؤال 'هل تعلمت واجدت اللغة'؛ الأصح مهنياً مهارياً ပြောတတ်တယ်!). / ခွေးကနေ ကြောက်တယ် (استعمال ကနေ مع الخوف؛ المفعول المخشى يأخذ ကို أو ما يُعبر عنه مباشرة: ခွေးကြောက်တယ်).",
        right: "မြန်မာစကား ပြောတတ်တယ်။ / ခွေးကို ကြောက်တယ်။",
        whyAr: "تفرق البورمية بين المهارة المتعلَّمة (-တတ် مثل العزف والسباحة واللغات) والاستطاعة البدنية/الظرفية (-နိုင်)؛ والمفعول في جملة الخوف يأخذ -ကို لا -ကနေ.",
      },
      quiz: {
        promptAr: "اختر التركيب الفعلي البورمي السليم لـ: 1) أريد أن أكتب رسالة (ရေး)، 2) وضعتُ المفاتيح وأبقيتُها على الطاولة (တင် + ထား)، 3) أجيد الطبخ (ချက် + တတ်):",
        correct: "ရေးချင်တယ် · တင်ထားတယ် · ချက်တတ်တယ်",
        distractors: ["ရေးထားတယ် · တင်ချင်တယ် · ချက်နိုင်တယ်", "ရေးတတ်တယ် · တင်ပေးတယ် · ချက်ပြီးတယ်", "ချင်ရေးတယ် · ထားတင်တယ် · တတ်ချက်တယ်"],
        explanationAr: "تلتصق المعاني الإضافية مباشرة بعد جذر الفعل: -ချင် للرغبة، -ထား لإبقاء النتيجة قائمة، و -တတ် للمهارة المتعلَّمة.",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط البورمية الملتصقة بنهاية الجملة الفرعية (قبل الرئيسية دائماً!!): تسلسل التتابع **-ပြီး (بعد أن... ثم...)**، والغاية بـ **-ဖို့ / -ရန်**، والسبب بـ **-လို့ / -သောကြောင့်**، والاستدراك بـ **-ပေမဲ့ / -သော်လည်း**!",
      formulas: [
        { labelAr: "الترتيب البورمي الفولاذي: الجملة التابعة + الرابط في نهايتها ← ثم الجملة الرئيسية!", pattern: "မိုးရွာလို့ မသွားဘူး (بما أن المطر يهطل، لن أذهب — تلتصق လို့ بنهاية سببِ 'المطر يهطل'!) · ဈေးသွားပြီး အိမ်ပြန်လာတယ် (بعد أن ذهبتُ للسوق عدتُ: -ပြီး!)." },
        { labelAr: "الغاية المحكية (-ဖို့) والأدبية (-ရန် / -အတွက်)", pattern: "မြန်မာစာ သင်ဖို့ ရန်ကုန်ကို လာခဲ့တယ် (جئت إلى يانغون لأتعلم البورمية — التصقت -ဖို့ في نهاية الهدف!)." },
        { labelAr: "التفريق في الاستدراك بين المحكي (-ပေမဲ့) والأدبي المكتوب (-သော်လည်း)", pattern: "အလုပ်များပေမဲ့ လာခဲ့တယ် (رغم كثرة العمل، حضرتُ — في الكتب: အလုပ်များသော်လည်း လာခဲ့သည်!)." },
      ],
      examples: [
        { target: "မနက်စာ စားပြီး အဝတ်အစား လဲပြီး ရုံးကို ထွက်လာခဲ့ပါတယ်။", phonetic: "/sá-bí ... lɛ́-bí/", ar: "بعد أن تناولتُ الفطور (-ပြီး) وبدلتُ ملابسي (-ပြီး)، خرجتُ متجهاً إلى المكتب." },
        { target: "ကျန်းမာရေး ကောင်းမွန်စေဖို့ နေ့တိုင်း လမ်းလျှောက်သင့်ပါတယ်။", phonetic: "/kaʊ́ɴ-mʊ̀ɴ-zè-bò/", ar: "لكي تكون الصحة جيدة (-စေ-ဖို့ للسبب والغاية!)، ينبغي المشي يومياً (-သင့်!)." },
        { target: "မိုးအရမ်း ရွာနေပေမဲ့ အစည်းအဝေးကို အချိန်မီ ရောက်အောင် လာခဲ့တယ်။", phonetic: "/jwà-nè-bèmɛ̰/", ar: "رغم أن المطر يهطل بغزارة (-ပေမဲ့)، جئتُ للاجتماع بحيث أصل (-အောင် = لكي/لدرجة أن!) في الموعد." },
      ],
      wrong: {
        wrong: "လို့ မိုးရွာ မသွားဘူး (وضع الرابط လို့ أو ပေမဲ့ في بداية الجملة كالإنجليزية!).",
        right: "မိုးရွာလို့ မသွားဘူး။ / ပင်ပန်းပေမဲ့ ဆက်လုပ်မယ်။",
        whyAr: "جميع أدوات الربط في البورمية أدوات لاحقة (Clause-final Subordinators) تلتصق دائماً بنهاية الفعل الأول في الجملة التابعة قبل بدء الجملة الرئيسية.",
      },
      quiz: {
        promptAr: "اختر الجملة البورمية السليمة لعبارة 'لأنني متعب جداً (-လို့)، لن أخرج اليوم، ورغم ذلك (-ပေမဲ့) سأكمل هذا العمل غداً':",
        correct: "အရမ်း ပင်ပန်းနေလို့ ဒီနေ့ အပြင် မထွက်တော့ဘူး၊ ဒါပေမဲ့ မနက်ဖြန် ဒီအလုပ်ကို ပြီးအောင် လုပ်မယ်။",
        distractors: ["လို့ အရမ်း ပင်ပန်းတယ် ဒီနေ့ မထွက်ဘူး، ပေမဲ့ မနက်ဖြန် လုပ်မယ်။", "အရမ်း ပင်ပန်းနေပေမဲ့ ဒီနေ့ အပြင် မထွက်ဘူး، ဒါလို့ မနက်ဖြန် လုပ်မယ်။", "ပင်ပန်းနေပြီးလို့ မထွက်ဘူး، သို့သော် မနက်ဖြန် ပြီးဘူး။"],
        explanationAr: "يُختتم السبب بـ -လို့، ويُربط الاستدراك في جملة مستقلة بـ ဒါပေမဲ့ ('مع ذلك/لكن') مع صيغة الغاية والإتمام -အောင်.",
      },
    },
    wishesConditionals: {
      summaryAr: "بنية الشرط والتمني البورمية باللاحقة الحتمية **-ရင် (-yìn)** في المحكية (و **-လျှင် / -ပါက** في الفصحى المكتوبة!)، ونفي الشرط بـ **မ-...-ရင်**, والشرط الخيالي الماضي بـ **-ခဲ့ရင် ... -မှာပဲ / -မိမှာမဟုတ်ဘူး**، والتمني بـ **-ပါစေ / ဖြစ်ချင်တယ်**!",
      formulas: [
        { labelAr: "الشرط الحقيقي المدمج في المحكية (-ရင်) والأدب (-လျှင် / -ပါက)", pattern: "အချိန်ရှိရင် သွားမယ် (إن وُجد وقت، سأذهب — التصقت -ရင် بدل တယ်/မယ်!) | نفي الشرط: မိုးမရွာရင် (إن لم تمطر: မ- + جذر + -ရင်!)." },
        { labelAr: "الشرط الماضي المستحيل والندم (جذر + ခဲ့ရင် ... في الجواب + မှာ للنتيجة المحتومة!)", pattern: "မနေ့က မင်း စောစော ပြောခဲ့ရင် ငါ ကူညီနိုင်ခဲ့မှာပဲ (لو كنتَ أخبرتني مبكراً أمس، لكنتُ قد استطعتُ المساعدة!)." },
        { labelAr: "الدعاء والتمني باللاحقة الفصيحة -ပါစေ (ليكن / ليت)", pattern: "အားလုံး ကျန်းမာ ချမ်းသာကြပါစေ! (أتمنى أن ينعم الجميع بالصحة والسعادة — الدعاء البورمي الكلاسيكي!)." },
      ],
      examples: [
        { target: "မနက်ဖြန် မိုးမရွာဘူးဆိုရင် (သို့ မရွာရင်) ငါတို့ ပန်းခြံကို သွားကြမယ်။", phonetic: "/mó mə-jwà-jɪ̀ɴ/", ar: "إن لم تمطر غداً (မိုးမရွာရင်!)، فسنذهب إلى الحديقة." },
        { target: "အဲဒီတုန်းက ငါ သတိထားခဲ့မိရင် အခုလို မှားမှာ မဟုတ်ဘူး။", phonetic: "/θədḭ tʰá-ɡɛ̰-mɪ̰-jɪ̀ɴ/", ar: "لو كنتُ انتبهتُ يومها (-ခဲ့-မိ-ရင်!)، لما كنتُ لأخطئ هكذا الآن (မှားမှာ မဟုတ်ဘူး!)." },
        { target: "ခရီးစဉ်တစ်လျှောက်လုံး ဘေးကင်း အေးချမ်းပါစေလို့ ဆုတောင်းပေးပါတယ်။", phonetic: "/ʔé-dʑáɴ-bà-zè/", ar: "أدعو لكم أن تنعموا بالأمان والسلام (-ပါစေ) طوال الرحلة." },
      ],
      wrong: {
        wrong: "မိုးရွာတယ်ရင် (إبقاء တယ်/မယ် قبل علامة الشرط -ရင် أو -လျှင်!). / မသွားဘူးရင် (بقاء ဘူး في صيغة الشرط؛ النفي الشرطي القياسي الموحد هو မ-...-ရင်، أو بصيغة النفي الكامل မသွားဘူးဆိုရင်!).",
        right: "မိုးရွာရင် / မသွားရင် (သို့ မသွားဘူးဆိုရင်).",
        whyAr: "تلتصق لاحقة الشرط -ရင် مباشرةً بجذر الفعل (بعد إسقاط တယ်/မယ်/ဘူး)، وعند استخدام الكلمة البادئة للنفي မ- يُحذف ဘူး تماماً مثل မသွားရင် أو يوضع جسر النقل ဆို قبلها: မသွားဘူးဆိုရင်.",
      },
      quiz: {
        promptAr: "اختر التركيب الشرطي البورمي السليم لـ: 1) إن جئتَ (လာ)، 2) إن لم تأتِ (نفي مختصر)، 3) لو كنتُ أعلم مسبقاً (သိခဲ့ရင်) لساعدتُك:",
        correct: "1) လာရင် · 2) မလာရင် · 3) ကြိုသိခဲ့ရင် ကူညီခဲ့မှာပဲ",
        distractors: ["1) လာတယ်ရင် · 2) မလာဘူးရင် · 3) သိတယ်မှာ ကူညီမယ်", "1) ရင်လာ · 2) ရင်မလာ · 3) သိရင်ခဲ့ ကူညီ", "1) လာလား · 2) မလာလဲ · 3) သိပါစေ ကူညီ"],
        explanationAr: "تُلصق علامة الشرط (-ရင်) مباشرة بالجذر (လာရင်، မလာရင်)، والشرط المستحيل الماضي يضع ခဲ့ قبل ရင်، ويشير في الجواب بـ မှာ.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "تركيز المعلومة في البورمية بتحويل الجملة إلى اسم حدثي عبر **-တာ (-dà)** أو **-မှာ (-mà)** (مثل الإنجاز الحتمي التركيزي: `သူ ရေးတာပါ` = هو بالذات الذي كتبه!)، وتقليل دور المبني للمجهول الأوروبي في مقابل المبني للمجهول الشعوري **ခံရ- (-kʰàɴ-yɑ̰)** عند التضرر!",
      formulas: [
        { labelAr: "حذف 'الذي' وتشكيل جملة التركيز البورمية عبر '-တာ / -မှာ' (الأهم في المحادثة!)", pattern: "العملية المنتهية أو الحالية التركيزية: ကျွန်တော် ဝယ်တာ (ما اشتريتُه أنا بالذات!) | من يشتري؟: မင်း ဝယ်တာလား? (أأنتَ مَن اشتراه؟) | المستقبل المؤكد: မနက်ဖြန် သွားမှာပါ (الذهاب مؤكد غداً!)." },
        { labelAr: "المبني للمجهول بالتأثر والألم بـ 'ခံရ-' (كَمْ يا) مقابل الفاعلية المنسية!", pattern: "عند السرقة أو العقوبة أو المدح أحياناً: သူ ခိုးခံရတယ် (تعرّض للسرقة!) · ဆူခံရတယ် (وُبّخ — الفعل + ခံရတယ်!) | وعند عدم تسمية فاعل في الحاضر: ဒီစာအုပ်ကို ကောင်းကောင်း ရေးထားတယ် (وُضعت/كُتبت بشكل جيد باستخدام -ထား مجرداً!)." },
        { labelAr: "حصر البؤرة بلاحقة الفاعل 'က' أو حرف 'ပဲ' (بالذات/فقط!)", pattern: "ဒီနေ့ပဲ (اليومَ بالذات!) · သူပဲ (هو بالذات!)" },
      ],
      examples: [
        { target: "ဒီမုန့်ကို ကျွန်မ ကိုယ်တိုင် ဖုတ်ထားတာပါ ရှင့်။", phonetic: "/tɕəˈmɑ̰ kò-dàɪɴ pʰoʊʔ-tʰá-dà-bà/", ar: "هذه الكعكة خبزتُها أنا بنفسي (التركيز الاسمي عبر -တာပါ: ဖုတ်ထား-တာ-ပါ!) يا سيدي." },
        { target: "မနေ့က သူ့ဖုန်း ခိုးခံလိုက်ရလို့ အရမ်း စိတ်မကောင်း ဖြစ်နေတယ်။", phonetic: "/kʰó-ɡàɴ-laɪʔ-jɑ̰-lò/", ar: "لأن هاتفه سُرقَ أمس (المجهول التضرري ခိုး-ခံ-ရ!)، فهو يشعر بحزن شديد." },
        { target: "မနေ့က ကျွန်တော် ဝယ်လာတဲ့ စာအုပ်ကို ဒီနေ့ပဲ ဖတ်ပြီးသွားပြီ။", phonetic: "/wɛ̀-là-dɛ̰ ... dì-nɛ̰-bɛ́/", ar: "الكتاب الذي اشتريتُه وجلبتُه أمس (نعت فعلي سابق للاسم بـ -တဲ့!) أنهيتُ قراءته اليومَ بالذات (ဒီနေ့-ပဲ!)." },
      ],
      wrong: {
        wrong: "ကျွန်မ ဖုတ်တယ် ပါ (تذييل الجملة الفعلية المباشرة بـ ပါ من دون التركيب التركيزي -တာ أو وضع ပါ داخل الفعل فـ ဖုတ်ပါတယ်!). / دمج الفعل بغير ခံရ للسرقة بفاعله الضحية.",
        right: "ကျွန်မ ဖုတ်ထားတာပါ။ / ပိုက်ဆံအိတ် ခိုးခံရတယ်။",
        whyAr: "تقع علامة الأدب ပါ في الفعل العادي قبل التذييل (ဖုတ်ပါတယ်)، أما في التركيز البؤري فتختم الفعل الاسمية المقطوعة (-တာ / -မှာ) ثم تلحقها ပါ لتصبح -တာပါ.",
      },
      quiz: {
        promptAr: "اختر الجملة البورمية التي تصيغ التركيز الصحيح لعبارة 'الكتابُ الذي أهديتَني إياه (ပေးတဲ့) قرأتُه أمسَ بالذات (မနေ့ကပဲ + ဖတ်တာ)':",
        correct: "မင်း ပေးတဲ့ စာအုပ်ကို ငါ မနေ့ကပဲ ဖတ်ပြီးခဲ့တာ။",
        distractors: ["မင်း ပေးတယ် စာအုပ် ငါ မနေ့က ဖတ်ပါတယ်။", "စာအုပ် မင်း ပေးတာ المفعول به ငါ ဖတ်பဲ។", "မင်း ပေးခဲ့ဘူး စာအုပ်ကို မနေ့ကပဲ ဖတ်မယ်।"],
        explanationAr: "يسبق النعت الفعلي المرتبط بـ -တဲ့ الاسم الموصوف (ပေးတဲ့ စာအုပ်)، وتختص البؤرة بإضافة التوكيد -ပဲ للزمان والنهاية الاسمية التركيزية -တာ للفعل.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "الكيمياء المورفولوجية للبورمية: البادئة التثقيفية السحرية **အ- (ʔə-)** التي تقلب الأفعال والصفات فوراً إلى أسماء (`သိ → အသိ، ချစ် → အချစ်، ပူ → အပူ`)، وأزواج الـ **الهمس/النفث مقابل التجهير** الفريدة في البورمية لتحويل اللازم لمتعدٍ (**ကျ vs ချ، ပျက် vs ဖျက်، နိုး vs နှိုး**)!",
      formulas: [
        { labelAr: "معجزة البورمية الصوتية الصرفية (اللازم المجهور/العادي → المتعدي المهموس بالـ ဟ/نفث!)", pattern: "ကျ (يسقط هو — لازم) → ချ (يُسقِطُه غيرُه — بنفث الصوت!) · ပေါက် (ينفجر) → ဖောက် (يفجّر!) · ပျက် (يخرب) → ဖျက် (يخرّب!) · နိုး (يستيقظ) → နှိုး (يوقظ!) · လွတ် → လွှတ် (يطلق سراحه!)." },
        { labelAr: "صناعة الأسماء المجردة والمعدودة بالبادئة السهلة 'အ-' (أو المحيط 'အ-...-မှု / -ချက်')", pattern: "လုပ် (يعمل) → အလုပ် (عمل) · ပြော → အပြော (حديث) · လှ → အလှ (جمال!) · ရည်ရွယ် → ရည်ရွယ်ချက် (هدف/نية!) · ဖွံ့ဖြိုး → ဖွံ့ဖြိုးမှု (تنمية!)." },
        { labelAr: "سوابق الأماكن والمهن والأدوات (-သမား، -သူ، -ရာ، စရာ)", pattern: "အလုပ်သမား (عامل: -သမား!) · စာရေးဆရာ (كاتب/مؤلف: -ဆရာ!) · စားစရာ (طعام/شيء للأكل: -စရာ!) · ကြည့်စရာ (مشهد للفرجة!)." },
      ],
      examples: [
        { target: "မနက် ၆ နာရီကျရင် ကျွန်တော့်ကို နှိုးပေးပါ၊ ကျွန်တော် အိပ်ရာက မနိုးမှာ စိုးလို့ပါ။", phonetic: "/n̥ó-pé-bà ... mə-nó/", ar: "عند السادسة صباحاً أيقظني من فضلك (المتعدي بالهاء المنفوثة နှိုး!)، لأني أخشى ألا أستيقظ (اللازم بدون هاء နိုး!) من الفراش." },
        { target: "သူ့ရဲ့ ကြိုးစားမှုနဲ့ အောင်မြင်မှုအတွက် ကျွန်တော်တို့ ဂုဏ်ယူပါတယ်။", phonetic: "/tɕó-zá-m̥ṵ ... ʔàʊɴ-mjɪ̀ɴ-m̥ṵ/", ar: "نفتخر باجتهاده (-မှု) ونجاحه (-မှု لاحقة التجريد!)." },
        { target: "ဈေးထဲမှာ စားစရာတွေရော သောက်စရာတွေပါ အစုံ ရှိပါတယ်။", phonetic: "/sá-zə-jà ... θaʊʔ-sə-jà/", ar: "في السوق تتوافر المأكولات (စားစရာ = صالح للأكل!) والمشروبات (သောက်စရာ) بكافة أنواعها." },
      ],
      wrong: {
        wrong: "မနက် ၆ နာရီ ကျွန်တော့်ကို နိုးပေးပါ (استخدام اللازم နိုး 'يستيقظ بنفسه' بمعنى 'يوقظ'!). / دمج الـ အ- في المركب بعد صفة مثل အသစ် الأفضل مع سقوطها عند التركيب (စာအုပ်အသစ် → စာအုပ်သစ်).",
        right: "မနက် ၆ နာရီ ကျွန်တော့်ကို နှိုးပေးပါ။ / စာအုပ်သစ်။",
        whyAr: "تفرّق البورمية في جذور كثيرة بين الفعل اللازم (غير منفوث: နိုး, ကျ, ပျက်) والمتعدي السببي (منفوث بـ حشر هاء ဟ مثل နှိုး، أو حرف منفوث مثل ချ, ဖျက်).",
      },
      quiz: {
        promptAr: "اختر التمييز البورمي السليم بين اللازم (يحدث تلقائياً) والمتعدي (يفعله شخص بآخر): 1) ينكسر/يكسر (كسر كوب)، 2) يستيقظ/يوقظ، 3) اسم مفعول للأكل 'طعام/شيء يؤكل':",
        correct: "ကွဲ (ينكسر) · ခွဲ (يكسر) | နိုး (يستيقظ) · နှိုး (يوقظ) | စားစရာ",
        distractors: ["ခွဲ (ينكسر) · កွဲ (يكسر) | နှိုး (يستيقظ) · နိုး (يوقظ) | အစားမှု", "ကွဲတယ် · နိုးချက် · စားသမား", "ပျက် · ဖျက် · စားချက်"],
        explanationAr: "يحافظ اللازم على الصامت غير المنفوث (ကွဲ, နိုး)، ويحوّل المتعدي الصامت إلى منفوث (ခွဲ, နှိုး)، وتبني لاحقة -စရာ معنى 'ما يُفعل به كذا' (စားစရာ = طعام للأكل).",
      },
    },
    punctuationMechanics: {
      summaryAr: "ضوابط الكتابة والترقيم في الخط البورمي الدائري (**မြန်မာစာလုံးပေါင်းသတ်ပုံကျမ်း**): علامتا التوقف الحصريتان **ပုဒ်ကလေး (၊)** كفاصلة و **ပုဒ်မ (။)** كنقطة ختام لا النقطة اللاتينية، وقواعد **အသတ် (علامة السكون القاتل ် — مثل က်, င်, တ်, န်)** و **ပါဌ်ဆင့် (تراكب الصوامت المزدوجة فوق بعضها)** وقاعدة **توحيد الحرف الأخير الصامت لا الكلمات الدخيلة فقط**!",
      formulas: [
        { labelAr: "علامتا الترقيم البورميتان الأصيلتان: ၊ (فاصلة صغرى পود كالے) و ။ (نقطة كبرى پود ما)!", pattern: "لا تستخدم النقطة اللاتينية (.) ولا الفاصلة (,) في النصوص البورمية الفصحى، بل الفواصل العمودية: خط واحد ၊ للوقفة الوسطى، وخطان متوازيان ။ لنهاية الجملة الكاملة!" },
        { labelAr: "سلاح الـ အသတ် (علامة السكون القاتل ် فوق الحرف الأخير — يغلق المقطع ويحدد النغمة والصوت!)", pattern: "تختلف النهاية الصوتية حسب نوع القاتل: -က် (أَك/إيْك بوقفة حنجرية: မနက် الصباح!) vs -တ် (سريع مقفول مثل နတ်!) vs -င်/-န် (مقطع غنوي أنفي مثل မြန်မာ, ရန်ကုန်!)." },
        { labelAr: "حساسية الـ النغمات الثلاث في الكتابة (الفتحة المستوية، النقطة الباطشة تحت ့، والهمسة المزدوجة التنتهي بـ း ဝစ္စနှစ်လုံးပေါက်!)", pattern: "مثال قاتل للمعنى باختلاف علامة النغمة فقط: သာ (مشرق/فائق، نغمة منخفضة) vs သား (ابن/لحم، نغمة عالية بنقطتين း!) vs စာ (رسالة/كتابة) vs စား (يأكل بنقطتين း!) · ما (صعب) vs မာ vs မား!" },
      ],
      examples: [
        { target: "မနက်စောစော ထပြီးနောက်၊ ကျွန်တော် စာဖတ်တယ်၊ ပြီးတော့ မုန့်စားတယ်။", phonetic: "/mə-nɛʔ sɔ́-zɔ́ ... sá-dɛ̀/", ar: "بعد الاستيقاظ باكراً في الصباح (فاصلة بورمية ၊!)، أقرأ الكتاب (စာ بلا نقطتين)، ثم آكل الكعك (စား بنقطتين عاليتين း! وختام بـ ။)." },
        { target: "ရန်ကုန်မြို့နှင့် မန္တလေးမြို့တို့သည် မြန်မာနိုင်ငံ၏ အကြီးဆုံးမြို့များ ဖြစ်ကြသည်။", phonetic: "/jàɴ-ɡòʊɴ mjo̰ ... mʌ̀ɴ-də-lé/", ar: "مدينتا يانغون وماندالاي (تراكب مزدوج ပါဌ်ဆင့် في မန္တလေး = ن + ت عمودياً!) هما أكبر مدن ميانمار (ختم الجملة بـ ပုဒ်မ ။!)." },
        { target: "သားလေးက အိမ်ရှေ့မှာ ကစားနေပါတယ် ခင်ဗျာ။", phonetic: "/θá-lé-ɡɑ̰/", ar: "الابن الصغير (သား بنقطتين း!) يلعب أمام البيت يا سيدي." },
      ],
      wrong: {
        wrong: "မနက်စောစော စာ စားတယ်. (وضع النقطة اللاتينية . بدل ။، أو حذف النقطتين း عن الفعل စား ليصير المعنى 'كتاب/نص' စာ بدل 'يأكل'!). / မန်တလေး (فصل التراكب الإملائي الرسمي ပါဌ်ဆင့် في မန္တလေး).",
        right: "မနက်စောစော မုန့်စားတယ်၊ စာလည်း ဖတ်တယ်။",
        whyAr: "يعتمد الإملاء البورمي على التمييز الصارم لعلامات النغمة (الـ ့ التحتية والـ း المزدوجة الجانبية)، وعلى التراكب العمودي للكلمات البالية/التاريخية (မန္တလေး, တက္ကသိုလ်, ဗုဒ္ဓ)، وعلامتي الترقيم ၊ و ။.",
      },
      quiz: {
        promptAr: "اختر الإملاء والترقيم البورمي السليم تماماً من حيث علامات الترقيم (၊ / ။) والتمييز النغمي لـ 'رسالة/نص (စာ)' مقابل 'يأكل (စား)' و 'ابن (သား)':",
        correct: "ကျွန်တော့်သားက မနက်တိုင်း စာဖတ်ပြီးမှ ထမင်းစားတယ်၊ ပြီးရင် ကျောင်းသွားတယ်။",
        distractors: ["ကျွန်တော်သာက မနက်တိုင်း စားဖတ်ပြီးမှ ထမင်းစာတယ်. ပြီးရင် ကျောင်းသွားတယ်.", "ကျွန်တော့်သားက မနက်တိုင်း စာဖတ်ပြီးမှ ထမင်းစားတယ်, ပြီးရင် ကျောင်းသွားတယ်?", "ကျွန်တော့်သာက မနက်တိုင်း စာဖတ်ပြီးမှ ထမင်းစာတယ်၊ ပြီးရင် ကျောင်းသွားတယ်။"],
        explanationAr: "تتبع الجملة الصحيحة الملكية بالنقطة الباطشة (ကျွန်တော့်)، والابن بالنقطتين (သား)، والكتابة/الرسالة بدون نقطتين (စာ)، والأكل بنقطتين (စား)، وعلامتي الترقيم ၊ و ။.",
      },
    },
  },
  {
    lang: "km",
    nameAr: "الخميرية",
    pronounMatrix: {
      summaryAr: "الضمائر الخميرية القائمة على العمر والمكانة الاجتماعية والمظهر السلمي (**ខ្ញុំ** محايد عام، **លោក/អ្នកស្រី** رسمي باحترام، **បង/អូន** للأكبر/الأصغر عمراً، **គាត់** هو/هي للاحترام)، مع ذيل الأدب الجنسي الحتمي **បាទ (ذكر) / ចាស (أنثى)**!",
      formulas: [
        { labelAr: "حساب الضمائر حسب السنّ والمكانة (توازي تماماً الثقافة الكمبودية)", pattern: "ខ្ញុំ (أنا محايد مهذّب لكل المواقف) · លោក (أنت/السيد باحترام) · អ្នកស្រី (سيدتي) · បង (الأخ/الأخت الأكبر — يُخاطَب به الموظف والسائق والصديق الأكبر!) · អូន (الأصغر!) · គាត់ (هو/هي باحترام، مقابل វា لغير العاقل والأصغر جداً!)." },
        { labelAr: "الجمع بإضافة ពួក أو យើង", pattern: "យើង / ពួកយើង (نحن) · ពួកគាត់ (هم باحترام) · អ្នកទាំងអស់គ្នា (أنتم جميعاً!) · ខ្លួនឯង (بنفسه — الانعكاس!)." },
        { labelAr: "كلمتا الجنس المهذب في الرد والالتماس (بلا فعل خاص بهما!)", pattern: "المتكلم الذكر يضيف: បាទ (bɑːt) | المتكلمة الأنثى تضيف: ចាស (tɕɑːh) — في البداية بمعنى 'نعم'، وفي النهاية للتأدب!" },
      ],
      examples: [
        { target: "ជម្រាបសួរលោក! ខ្ញុំឈ្មោះសុខា បាទ។ តើលោកអញ្ជើញមកពីណាដែរ?", phonetic: "/tɕʊəm-riəp suə loːk kʰɲom ... bɑːt/", ar: "مرحباً سيدي (លោក)! اسمي سوخا (أدب الذكر: បាទ). من أين أتيتم حضرتكم؟" },
        { target: "បងស្រី! អូនសូមសួរផ្លូវទៅផ្សារបន្តិចបានទេ ចាស?", phonetic: "/bɑːŋ srəj ... tɕɑːh/", ar: "يا أختي الكبرى (បងស្រី)! هل لي أنا الصغيرة (អូន) أن أسأل قليلاً عن طريق السوق (أدب الأنثى: ចាស)؟" },
        { target: "គាត់កំពុងអានសៀវភៅរបស់គាត់ផ្ទាល់ខ្លួនឯង។", phonetic: "/kɔət ... kʰluən ʔaɛŋ/", ar: "هو/هي باحترام (គាត់) يقرأ كتابه الخاص بنفسه (ផ្ទាល់ខ្លួនឯង!)." },
      ],
      wrong: {
        wrong: "វាជាគ្រូបង្រៀនរបស់ខ្ញុំ (استخدام វា المنحط للأشياء/الأطفال لوصف أستاذ!). / ស្ត្រីនិយាយ បាទ (استعمال المرأة لكلمة الذكر បាទ بدل ចាស!).",
        right: "គាត់ជាគ្រូបង្រៀនរបស់ខ្ញុំ។ / ចាស، ខ្ញុំយល់ហើយ។",
        whyAr: "الضمير វា مخصص للحيوانات والجمادات (أو الأطفال حميمياً) ولا يصح مطلقاً للمعلمين والبالغين بل نستخدم គាត់؛ وتتوزع كلمات الأدب بين បាទ (ذكور) و ចាស (إناث).",
      },
      quiz: {
        promptAr: "سيدة كمبودية تُحيي معلمها (លោកគ្រូ) وتقول 'نعم، أنا أفهم الدرس جيداً'. اختر الجملة السليمة:",
        correct: "ចាសលោកគ្រូ! ខ្ញុំយល់មេរៀននេះច្បាស់ណាស់។",
        distractors: ["បាទលោកគ្រូ! វាយល់មេរៀននេះច្បាស់ណាស់។", "ចាសឯង! អូនយល់មេរៀនគាត់។", "បាទអ្នក! គាត់យល់មេរៀននេះណាស់។"],
        explanationAr: "المتحدثة أنثى فتستخدم ចាស، وتخاطب المعلم باحترام លោកគ្រូ، وتشير إلى نفسها بـ ខ្ញុំ المهذبة.",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام الخميري البنيوي: البدء الاختياري بأداة الاستفهام الشكلية **តើ (tae)** لتنبيه السامع أنه سؤال، وختم سؤال (نعم/لا) بأداة **ទេ (te)** أو **ឬនៅ (أمْ بعدُ؟)**، وإبقاء أدوات الاستفهام (**ណា، អ្វី، ហេតុអ្វី، យ៉ាងណា**) مكان الإجابة!",
      formulas: [
        { labelAr: "الإطار المميز للسؤال الخميري: (តើ...) في البداية + الجملة الخبرية + ...ទេ? في النهاية!", pattern: "(តើ) អ្នកនិយាយភាសាខ្មែរបានទេ? (هل تستطيع تحدث الخميرية؟ — ទេ هنا أداة استفهام لا نفي!) | أو للسؤال 'هل تم حتى الآن؟': អ្នកញ៉ាំបាយហើយឬនៅ? (هل أكلت بعدُ؟ الجواب: ហើយ = بالفعل، នៅ = ليس بعد!)." },
        { labelAr: "منع وضع 'ទេ' إذا وُجدت كلمة استفهام معلوماتية (تؤخذ ដែរឬទេ أو تكتفى بالكلمة!)", pattern: "អ្នកទៅណា? (إلى أين تذهب؟ — لا نضيف ទេ!) · នេះជាអ្វី? (ما هذا؟) · ពេលណា? (متى؟) · ហេតុអ្វី? (لماذا — في الأول عادة!)." },
        { labelAr: "التذييل السهل (មែនទេ? = أليس كذلك؟)", pattern: "ថ្ងៃនេះមេឃស្រឡះស្អាតណាស់ មែនទេ? (السماء صافية وجميلة جداً اليوم، أليس كذلك؟)" },
      ],
      examples: [
        { target: "តើអ្នកបានអានសៀវភៅថ្មីនេះហើយឬនៅ បាទ?", phonetic: "/taə nɛəʔ baːn ʔaːn ... haəj rɨː nɨw/", ar: "هل (តើ) قرأتَ هذا الكتاب الجديد بالفعل أم بعدُ (ហើយឬនៅ)؟" },
        { target: "តើអ្នកមានគម្រោងទៅលេងខេត្តសៀមរាបនៅពេលណាដែរ?", phonetic: "/nɨw peːl naː daɛ/", ar: "متى (នៅពេលណា + تلطيف ដែរ!) تخطط لزيارة محافظة سيم ريب؟" },
        { target: "អ្នកណាជាអ្នកសរសេរអត្ថបទនេះ ហើយសរសេរនៅទីណា?", phonetic: "/nɛəʔ naː ... nɨw tiː naː/", ar: "مَن (អ្នកណា) كاتب هذا المقال، وأين (នៅទីណា) كُتب؟" },
      ],
      wrong: {
        wrong: "តើអ្នកទៅណាទេ? (إدخال ទេ الاستفهامية في جملة فيها أداة استفهام ណា!). / អ្នកញ៉ាំបាយទេ? (عند قصد 'هل أكلت بعدُ للتو' الأصح ហើយឬនៅ!).",
        right: "តើអ្នកទៅណា? / អ្នកញ៉ាំបាយហើយឬនៅ?",
        whyAr: "تُستخدم ទេ في نهاية سؤال نعم/لا الخالي من أدوات (អ្វី, ណា, ពេលណា)، بينما يُمنع إلحاق ទេ عند وجود أداة استفهام أخرى كـ ទៅណា.",
      },
      quiz: {
        promptAr: "اختر السؤالين الخميريين السليمين لـ: 1) هل انتهيتَ من العمل بعدُ؟ 2) أين يسكن صديقك؟:",
        correct: "1) តើអ្នកធ្វើការរួចហើយឬនៅ? · 2) តើមិត្តរបស់អ្នករស់នៅឯណា?",
        distractors: ["1) តើអ្នកធ្វើការទេឬនៅអ្វី? · 2) តើមិត្តរបស់អ្នករស់នៅឯណាទេ?", "1) ឬនៅអ្នកធ្វើការហើយ? · 2) ណា តើមិត្តរបស់អ្នករស់នៅ?", "1) អ្នកធ្វើការមិនទេ? · 2) មិត្តអ្នករស់អ្វី?"],
        explanationAr: "السؤال عن الإتمام حتى اللحظة يختم بـ ហើយឬនៅ، أما السؤال بأداة (ឯណា) فلا يلحق بـ ទេ.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "حروف الجر الخميرية الواضحة والمباشرة: **នៅ** (في/عند للموقع الثابت أو التواجد)، **ទៅ** (إلى في الحركة بعيداً)، **មក** (نحوي)، **ពី** (من)، **ជាមួយ** (مع)، **សម្រាប់** (من أجل)، ومركبات **នៅលើ / នៅក្នុង / នៅក្រោម**!",
      formulas: [
        { labelAr: "عمل الأفعال والحروف المتداخلة في المكان (នៅ في/موجود، លើ فوق، ក្នុង داخل، ក្រោម تحت!)", pattern: "នៅផ្ទះ (في البيت) · នៅលើតុ (فوق الطاولة) · នៅក្នុងកាបូប (في الحقيبة) · នៅខាងមុខសាលា (أمام المدرسة) · នៅជិតផ្សារ (قرب السوق!)." },
        { labelAr: "حروف الحركة والوسيلة والمستفيد", pattern: "ធ្វើដំណើរពីភ្នំពេញទៅកំពតតាមរថយន្ត (سافر من بنوم بنه ពី إلى كامبوت ទៅ بواسطة السيارة តាម / ដោយ!)" },
        { labelAr: "المعية والملكية والتخصيص", pattern: "ជាមួយមិត្តភក្តិ (مع الأصدقاء) · សម្រាប់គ្រួសារ (لأجل العائلة) · សៀវភៅរបស់ខ្ញុំ (كتابي — أداة الملكية របស់!)." },
      ],
      examples: [
        { target: "រៀងរាល់ព្រឹក ខ្ញុំធ្វើដំណើរពីផ្ទះទៅសាកលវិទ្យាល័យតាមឡានក្រុង។", phonetic: "/piː ptɛəh tɨw ... taːm laːn kroŋ/", ar: "كل صباح أتنقل من البيت (ពី) إلى الجامعة (ទៅ) بالحافلة (តាម!)." },
        { target: "សោរថយន្តដាក់នៅលើតុ ក្បែរកែវកាហ្វេក្នុងបន្ទប់ទទួលភ្ញៀវ។", phonetic: "/nɨw ləː toʔ ... knoŋ bɑntup/", ar: "مفتاح السيارة موضوع على الطاولة (នៅលើតុ) بجانب (ក្បែរ) فنجان القهوة في غرفة الضيوف." },
        { target: "ខ្ញុំបានទិញផ្កាស្រស់ទាំងនេះពីផ្សារសម្រាប់ម្តាយរបស់ខ្ញុំ។", phonetic: "/sɑmrap mdaːj rəbɑh kʰɲom/", ar: "اشتريتُ هذه الزهور الطازجة من السوق (ពី) من أجل (សម្រាប់) أمي (របស់ខ្ញុំ)." },
      ],
      wrong: {
        wrong: "ខ្ញុំទៅផ្សារជាមួយឡានក្រុង (استعمال ជាមួយ 'مع البشر' بدل តាម أو ដោយ لوسائل النقل!). / នៅលើរបស់តុ (حشو របស់ بعد លើ!).",
        right: "ខ្ញុំទៅផ្សារតាមឡានក្រុង (ឬ ដោយឡានក្រុង). / នៅលើតុ.",
        whyAr: "تستخدم الخميرية តាម أو ដោយ أو فعل الركوب ជិះ لوسيلة المواصلات لا ជាមួយ؛ وتُتبع أظرف المكان (លើ, ក្នុង, ក្រោម) بالاسم مباشرة دون كلمة الملكية របស់.",
      },
      quiz: {
        promptAr: "اختر الترتيب الخميري السليم لعبارة 'أسافر من بيتي إلى كيب (ពី...ទៅ) مع عائلتي (ជាមួយ) بالقطار (តាមរថភ្លើង)':",
        correct: "ខ្ញុំធ្វើដំណើរពីផ្ទះទៅកែបជាមួយគ្រួសារតាមរថភ្លើង។",
        distractors: ["ខ្ញុំធ្វើដំណើរទៅផ្ទះពីកែបតាមគ្រួសារជាមួយរថភ្លើង។", "ខ្ញុំធ្វើដំណើរក្នុងផ្ទះលើកែបសម្រាប់គ្រួសាររបស់រថភ្លើង។", "ខ្ញុំទៅតាមគ្រួសារពីរថភ្លើងនៅកែប។"],
        explanationAr: "حرف الابتداء ពី، وحرف الوجهة ទៅ، والمصاحبة البشرية ជាមួយ، والوسيلة តាម.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الصفات الخميرية تتبع الاسم الموصوف مباشرة (**ផ្ទះធំ** = بيت كبير)، وتعمل كأفعال حالية بدون فعل كينونة (لا نضع **ជា** قبل الصفة!!)، والمقارنة بـ **ជាង** والتفضيل بـ **ជាងគេ / បំផុត**، والظروف بـ **យ៉ាង + صفة**!",
      formulas: [
        { labelAr: "حظر 'ជា' (يكون) قبل الصفات الخبرية (تعمل كفعل وصفي مباشر!)", pattern: "صحيح: ផ្ទះនេះធំណាស់ (هذا البيت كبير جداً!) | خطأ: *ផ្ទះនេះជាធំណាស់ (តُستعمل ជា للأسماء فقط مثل: គាត់ជាគ្រូបង្រៀន = هو معلم!)." },
        { labelAr: "المقارنة بـ ជាង (أكثر من) والتفضيل بـ ជាងគេ / បំផុត", pattern: "ទីក្រុងនេះស្អាតជាងទីក្រុងនោះ (أجمل من: ស្អាត + ជាង!) · ល្អជាងគេ / ល្អបំផុត (الأفضل على الإطلاق!)." },
        { labelAr: "اشتقاق الظروف الأنيق بإضافة យ៉ាង (بشكل) أو التكرار!", pattern: "និយាយយឺតៗ (تحدث ببطء — علامة التكرار ៗ!) · ពន្យល់យ៉ាងច្បាស់លាស់ (يشرح بوضوح تام: យ៉ាង + صفة!)." },
      ],
      examples: [
        { target: "សណ្ឋាគារថ្មីនេះធំទូលាយនិងស្អាតជាងសណ្ឋាគារចាស់នោះឆ្ងាយណាស់។", phonetic: "/tʰom tuːliəj nɨŋ sʔaːt tɕiəŋ/", ar: "هذا الفندق الجديد فسيح وأنظف بكثير من (ជាង!) ذلك الفندق القديم (بلا ជា قبل الصفة!)." },
        { target: "សូមមេត្តានិយាយយឺតៗ និងពន្យល់យ៉ាងក្បោះក្បាយដើម្បីឱ្យយើងងាយយល់។", phonetic: "/jɨːt jɨːt ... jɑːŋ kbah kbaːj/", ar: "من فضلك تحدث ببطء (យឺតៗ!) واشرح بتفصيل ووضوح (យ៉ាង + صفة!) لكي نفهم بسهولة." },
        { target: "អង្គរវត្តគឺជាប្រាសាទបុរាណដ៏ល្បីល្បាញបំផុតនៅលើពិភពលោក។", phonetic: "/dɑː lbəj lbaːɲ bɑmpʰot/", ar: "أنغكور وات هو المعبد الأثري الأشهر على الإطلاق (បំផុត؛ مع الحرف التزييني الجمالي ដ៏ للصفات الأدبية!)." },
      ],
      wrong: {
        wrong: "អាកាសធាតុថ្ងៃនេះជាក្តៅណាស់ (وضع ជា قبل الصفة ក្តៅ!). / ល្អជាងគេបំផុត (الجمع الحشوي بين ជាងគេ و បំផុត!).",
        right: "អាកាសធាតុថ្ងៃនេះក្តៅណាស់។ / ល្អបំផុត (ឬ ល្អជាងគេ).",
        whyAr: "لا تحتاج الصفات الخميرية إلى فعل ربط (ជា) عندما تكون خبراً؛ كما يُكتفى بصيغة تفضيل واحدة (បំផុត أو ជាងគេ) ولا يُجمعان.",
      },
      quiz: {
        promptAr: "اختر الجملة الخميرية الفصيحة لعبارة 'أخي الصغير طويل جداً وأطول مني، وهو طالب ذكي':",
        correct: "ប្អូនប្រុសខ្ញុំខ្ពស់ណាស់ ខ្ពស់ជាងខ្ញុំ ហើយគាត់ជាសិស្សឆ្លាតម្នាក់។",
        distractors: ["ប្អូនប្រុសខ្ញុំជាខ្ពស់ណាស់ ជាខ្ពស់ជាងខ្ញុំ ហើយគាត់សិស្សឆ្លាត។", "ប្អូនប្រុសខ្ញុំខ្ពស់ជាងគេបំផុតពីខ្ញុំ ហើយឆ្លាតសិស្ស។", "ប្អូនប្រុសខ្ញុំជាខ្ពស់ ហើយយ៉ាងជាងខ្ញុំ។"],
        explanationAr: "تقع الصفات الخبرية (ខ្ពស់ណាស់، ខ្ពស់ជាង) بلا ជា، ويأخذ الاسم (សិស្សឆ្លាត) فعل الهوية ជា مع تأخير الصفة ឆ្លាត بعد الاسم សិស្ស.",
      },
    },
    aspectPastHabits: {
      summaryAr: "الفعل الخميري الثابت كلياً (لا تصريف للأزمنة أو الأشخاص!): التوقيت بالظروف الجانبية (**កំពុង** للمستمر الآن، **បាន** للحدث المنتهي في الماضي أو التمكّن، **នឹង** للمستقبل، **ធ្លាប់** للتجربة والعادة الماضية، و **តែងតែ** للمعتاد!).",
      formulas: [
        { labelAr: "تأطير الأزمنة والجوانب بأدوات واضحة قبل الفعل", pattern: "កំពុងធ្វើ (يعمل الآن — مستمر!) · បានទៅហើយ (ذهب بالفعل — ماضٍ تام مع បាន وហើយ!) · នឹងទៅ (سيذهب!) · កាលពីក្មេង ខ្ញុំធ្លាប់លេង (في صغري اعتدتُ اللعب / سبق لي اللعب — ធ្លាប់!)." },
        { labelAr: "ملاحظة فائقة الذكاء عن 'បាន': تعني 'الماضي المنجز' قبل الفعل، و'يستطيع' بعد الفعل!!", pattern: "ខ្ញុំបានទិញផ្ទះ (اشتريتُ بيتاً — قبل الفعل: ماضٍ/إنجاز!) vs ខ្ញុំទិញផ្ទះបាន (أستطيع شراء بيت — بعد الفعل: استطاعة/إمكانية!!)." },
        { labelAr: "إطار النفي الثنائي المميز للخميرية: 'មិន ... ទេ' (في المحيطيَن المتزامنَين!)", pattern: "មិនទៅទេ (لا/لم/لن أذهب — نفي عام لـ មិន + فعل + ទេ!) · មិនមែនជា...ទេ (ليس اسماً كذا!)" },
      ],
      examples: [
        { target: "កាលពីខ្ញុំនៅតូច ខ្ញុំធ្លាប់ទៅលេងផ្ទះជីតារៀងរាល់ចុងសប្តាហ៍។", phonetic: "/kaːl piː ... tʰloəp tɨw/", ar: "عندما كنتُ صغيراً، كنت معتاداً أن أذهب (ធ្លាប់!) لزيارة بيت جدي كل عطلة نهاية أسبوع." },
        { target: "ឥឡូវនេះភ្លៀងកំពុងធ្លាក់ខ្លាំង ដូច្នេះយើងនឹងមិនចេញទៅក្រៅទេ។", phonetic: "/kɑmpoŋ tʰlɛəʔ ... mɨn tɕəɲ tɨw teː/", ar: "الآن المطر ينهمر بغزارة (កំពុងធ្លាក់)، ولذلك لن نخرج (នឹង + មិន ... ទេ للمستقبل المنفي!)." },
        { target: "ខ្ញុំបានអានសៀវភៅនេះរួចហើយ ហើយអ្នកក៏អាចអានវាបានដែរ។", phonetic: "/baːn ʔaːn ... ʔaːn viə baːn/", ar: "لقد قرأتُ (បាន قبل الفعل!) هذا الكتاب بالفعل، وأنت أيضاً يمكنك قراءته (បាន بعد الفعل للاستطاعة!)." },
      ],
      wrong: {
        wrong: "ខ្ញុំមិនធ្លាប់ទៅទេហើយ (بقاء ហើយ الإيجابية مع النفي؛ يُقال មិនទាន់...នៅឡើយទេ = ليس بعد حتى الآن!). / ខ្ញុំមិនគ្រូបង្រៀនទេ (نفي الاسم لا يكون بـ មិន + اسم بل بـ មិនមែនជា + اسم + ទេ!).",
        right: "ខ្ញុំមិនទាន់បានទៅនៅឡើយទេ។ / គាត់មិនមែនជាគ្រូបង្រៀនទេ។",
        whyAr: "تنفي الخميرية الأسماء والهويات بإطار មិនមែនជា ... ទេ؛ وتنفي 'لم يحدث بعد' بإطار មិនទាន់ ... នៅឡើយទេ لا الجمع المتناقض مع ហើយ.",
      },
      quiz: {
        promptAr: "اختر التركيب الخميري السليم لـ: 1) لم أشاهد ذلك الفيلم بعدُ (មិនទាន់...នៅឡើយទេ)، 2) هو ليس طبيباً (មិនមែនជា)، 3) يكتب رسالةً الآن:",
        correct: "1) មិនទាន់បានមើលនៅឡើយទេ · 2) មិនមែនជាវេជ្ជបណ្ឌិតទេ · 3) កំពុងសរសេរសំបុត្រ",
        distractors: ["1) មិនមើលហើយទេ · 2) មិនវេជ្ជបណ្ឌិតទេ · 3) បានសរសេរនឹង", "1) មិនមែនមើលទេ · 2) មិនទាន់វេជ្ជបណ្ឌិតទេ · 3) ធ្លាប់សរសេរហើយ", "1) មិនកំពុងមើលហើយ · 2) មិនជាវេជ្ជបណ្ឌិត · 3) នឹងសរសេរកំពុង"],
        explanationAr: "الإطار المستقر لـ 'لم بعد' هو មិនទាន់...នៅឡើយទេ، ولنفي الاسم هو មិនមែនជា...ទេ، وللاستمرار الحاضر កំពុង.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "أسلوب العدّ والمصنفات الخميرية (**នាក់** للبشر، **ក្បាល** للحيوانات والكتب، **ដើម** للأشجار والأقلام، **ខ្នង** للبيوت، **គ្រឿង** للأجهزة) في الترتيب الثابت `[الاسم] + [العدد] + [المصنف]`، وخصوصية **نظام العد الخُمَاسي (5+1=6)** في الخميرية!",
      formulas: [
        { labelAr: "الترتيب المعكوس (مثل التايلاندية والبورمية): الاسم + العدد + المصنف!", pattern: "សិស្ស ៥ នាក់ (5 طلاب: នាក់ للبشر!) · សៀវភៅ ៣ ក្បាល (3 كتب: ក្បាល للكتب والحيوانات الأليفة — حرفياً 'رأس'!) · ផ្ទះ ២ ខ្នង (بيتان: ខ្នង للبيوت!) · ឡាន ១ គ្រឿង (سيارة واحدة!)." },
        { labelAr: "عبقرية الأرقام الخميرية من 6 إلى 9 (مركبة من 5 + 1..4!)", pattern: "១ (មួយ = 1) · ២ (ពីរ = 2) · ៣ (បី = 3) · ៤ (បួន = 4) · ៥ (ប្រាំ = 5) | ៦ (ប្រាំមួយ = 5+1!) · ៧ (ប្រាំពីរ = 5+2!) · ៨ (ប្រាំបី = 5+3!) · ៩ (ប្រាំបួន = 5+4!)." },
        { labelAr: "التعبير عن الجمع والكمية بدون تصريف الاسم (ទាំងអស់, ខ្លះ, ច្រើន, បន្តិច)", pattern: "សៀវភៅទាំងនេះ (هذه الكتب — أداة الجمع والجمع المحدد ទាំង!) · ទឹកបន្តិច (قليل من الماء) · មនុស្សច្រើន (أناس كُثر — اسم مفرد دائماً!)." },
      ],
      examples: [
        { target: "នៅក្នុងបន្ទប់មានតុ ២ គ្រឿង កៅអី ៦ គ្រឿង និងសិស្ស ៨ នាក់។", phonetic: "/toʔ piː krɨəŋ ... sɑh prɑm-bəj nɛəʔ/", ar: "في الغرفة طاولتان (គ្រឿង)، وستة كراسٍ (៦ = 5+1)، وثمانية طلاب (៨ = 5+3 + នាក់ للبشر!)." },
        { target: "ខ្ញុំបានទិញសៀវភៅ ៤ ក្បាល និងប៊ិច ៣ ដើមពីហាងសៀវភៅ។", phonetic: "/siəw-pʰɨw buən kbaːl ... bəj daəm/", ar: "اشتريتُ 4 كتب (-ក្បាល!) و3 أقلام (-ដើម للأجسام العصوية والأشجار!) من المكتبة." },
        { target: "ខ្ញុំត្រូវការពេលវេលាបន្តិចទៀត និងព័ត៌មានខ្លះៗបន្ថែម។", phonetic: "/bɑntətɕ ... kʰlah kʰlah/", ar: "أحتاج إلى قليل من الوقت (បន្តិច) وبعض المعلومات (ខ្លះៗ) الإضافية." },
      ],
      wrong: {
        wrong: "បីនាក់សិស្ស (وضع العدد والمصنف قبل الاسم!). / ឆ្កែ ២ នាក់ (إعطاء مصنف البشر នាក់ للحيوان!).",
        right: "សិស្ស ៣ នាក់។ / ឆ្កែ ២ ក្បាល។",
        whyAr: "تُلزم الخميرية بترتيب [الاسم + العدد + المصنف]؛ وتخصّ المصنف នាក់ للبشر، بينما تأخذ الحيوانات والكتب المصنف ក្បាល.",
      },
      quiz: {
        promptAr: "اختر الترتيب والمصنف الخميري السليم لعبارة 'سبعة أشخاص (មនុស្ស ← នាក់)، وشجرتا مانجو (ដើមស្វាយ ← ដើម)، وقطتان (ឆ្មា ← ក្បាល)':",
        correct: "មនុស្ស ៧ នាក់ ដើមស្វាយ ២ ដើម និងឆ្មា ២ ក្បាល",
        distractors: ["៧ នាក់មនុស្ស ២ ដើមស្វាយ និង ២ ក្បាលឆ្មា", "មនុស្ស ៧ ក្បាល ដើមស្វាយ ២ ខ្នង និងឆ្មា ២ នាក់", "មនុស្សទាំង ៧ ខ្នង ដើមស្វាយ ២ គ្រឿង"],
        explanationAr: "الترتيب القياسي هو الاسم أولاً، ثم العدد، ثم المصنف الموافق للفئة (នាក់ للبشر، ដើម للأشجار، ក្បាល للحيوانات).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "تلازم الأفعال الخميرية والـ **Serial Verbs الاتجاهية** (`ដើរចូលមក`, `យកទៅឱ្យ`)، وتعدّي الأفعال الشعورية والعقلية مع حروفها الثابتة (**ជឿលើ** يثق بـ، **ចាប់អារម្មណ៍នឹង/លើ** يهتم بـ، **រង់ចាំ** ينتظر مباشرة، **ខ្លាច** يخاف مباشرة!)، ومفصل **ឱ្យ** (يعطي/يجعل).",
      formulas: [
        { labelAr: "تسلسل الأفعال الاتجاهية (الفاعل يتحكم بحركة មក نحوي مقابل ទៅ بعيداً عني!)", pattern: "យកសៀវភៅមកឱ្យខ្ញុំ (أحضِر الكتاب إليّ: يأخذ + يأتي نحوي + يعطي!) · ដើរចេញទៅក្រៅ (اخرج مشياً بعيداً عني: يمشي + يخرج + يذهب!)." },
        { labelAr: "حروف التلازم الفعلية وتعدي بعضها مباشرة بدون حرف جر", pattern: "ខ្លាចខ្មោច / ខ្លាចឆ្កែ (يخاف الكلب — مباشر بلا ពី!) · រង់ចាំមិត្តភក្តិ (ينتظر الصديق — مباشر بلا សម្រាប់!) vs ជឿលើ / ទុកចិត្តលើ (يثق بـ: លើ!) · អាស្រ័យលើ (يعتمد على: លើ!)." },
        { labelAr: "الكلمة المتعددة الوجوه 'ឱ្យ' (يعطي / لكي / يأمر/يدع!)", pattern: "ខ្ញុំឱ្យសៀវភៅទៅគាត់ (أعطي له) · គ្រូឱ្យសិស្សអាន (يجعل/يطلب المعلم من الطالب القراءة: ឱ្យ + شخص + فعل!)." },
      ],
      examples: [
        { target: "សូមជួយយកកាបូបនោះមកដាក់លើតុឱ្យខ្ញុំបន្តិចបានទេ?", phonetic: "/jɔːk ... mɔːk daʔ ləː toʔ ʔaoj kʰɲom/", ar: "هل يمكنك أخذ تلك الحقيبة وإحضارها لوضعها على الطاولة من أجلي (5 أفعال وحروف متسلسلة: យក+មក+ដាក់+ឱ្យ!)؟" },
        { target: "ភាពជោគជ័យនៃការងារនេះអាស្រ័យលើការខិតខំប្រឹងប្រែងរបស់យើងទាំងអស់គ្នា។", phonetic: "/ʔaːsraj ləː/", ar: "يعتمد نجاح هذا العمل على (អាស្រ័យលើ!) اجتهادنا جميعاً." },
        { target: "ខ្ញុំទុកចិត្តលើអ្នក ហើយកំពុងរង់ចាំដំណឹងល្អពីអ្នក។", phonetic: "/tuk tɕət ləː ... rɔːŋ tɕɑm/", ar: "أثق بك (ទុកចិត្តលើ!) وأنتظر خبراً ساراً منك (រង់ចាំ مباشرة بلا حرف!)." },
      ],
      wrong: {
        wrong: "ខ្ញុំខ្លាចពីឆ្កែ (إقحام ពី 'من' بعد ខ្លាច!). / ខ្ញុំរង់ចាំសម្រាប់ឡានក្រុង (حشو សម្រាប់ بعد រង់ចាំ!).",
        right: "ខ្ញុំខ្លាចឆ្កែ។ / ខ្ញុំរង់ចាំឡានក្រុង។",
        whyAr: "تتعدى أفعال الخوف (ខ្លាច) والانتظار (រង់ចាំ) والشتم/الشكر في الخميرية مباشرةً إلى مفعولها دون حروف الجر المترجمة كـ ពី أو សម្រាប់؛ بينما تتطلب الثقة والاعتماد حرف លើ.",
      },
      quiz: {
        promptAr: "اختر الجملة الخميرية السليمة لعبارة 'أختي تخاف من الظلام (ងងឹត)، وتثق بأصدقائها (មិត្តភក្តិ)، وتنتظر القطار':",
        correct: "ប្អូនស្រីខ្ញុំខ្លាចភាពងងឹត ជឿជាក់លើមិត្តភក្តិ ហើយកំពុងរង់ចាំរថភ្លើង។",
        distractors: ["ប្អូនស្រីខ្ញុំខ្លាចពីភាពងងឹត ជឿជាក់សម្រាប់មិត្តភក្តិ រង់ចាំលើរថភ្លើង។", "ប្អូនស្រីខ្ញុំខ្លាចនឹងភាពងងឹត ជឿជាក់ពីមិត្តភក្តិ រង់ចាំសម្រាប់រថភ្លើង។", "ប្អូនស្រីខ្ញុំខ្លាចក្នុងភាពងងឹត ជឿជាក់ជាមួយមិត្តភក្តិ រង់ចាំដល់រថភ្លើង។"],
        explanationAr: "يتعدى ខ្លាច و រង់ចាំ مباشرة بلا حرف جر، بينما تأخذ أفعال الثقة (ជឿជាក់ / ទុកចិត្ត) حرف លើ.",
      },
    },
    adverbialClauses: {
      summaryAr: "أنساق الربط المنطقي الخميرية: الغاية الموحّدة **ដើម្បី** (لكي + فعل، أو **ដើម្បីឱ្យ** عند تغيير الفاعل!)، والسبب والنتيجة (**ពីព្រោះ / ដោយសារ ... ដូច្នេះ**)، والاستدراك الصارم (**ទោះបីជា ... ក៏ដោយ / ប៉ុន្តែ**).",
      formulas: [
        { labelAr: "الفرق في الغاية: ដើម្បី (فاعل موحد!) مقابل ដើម្បីឱ្យ (فاعل جديد!)", pattern: "ខ្ញុំរៀនភាសាខ្មែរដើម្បីធ្វើការនៅទីនេះ (أدرس لكي أعمل — الفاعل أنا نفسه!) vs ខ្ញុំនិយាយយឺតៗដើម្បីឱ្យអ្នកទាំងអស់គ្នាយល់ (أتحدث ببطء لكي يفهم الجميع — دخل فاعل جديد ← ដើម្បីឱ្យ!)." },
        { labelAr: "إطار الاستدراك المميز في الخميرية (ទោះបីជា ... ក៏ដោយ!)", pattern: "ទោះបីជាភ្លៀងធ្លាក់ខ្លាំងក៏ដោយ ក៏យើងនៅតែទៅប្រជុំដែរ (رغم أن المطر يهطل بغزارة، لا نزال نذهب — تحصر ក៏ដោយ جملة الاستدراك في آخرها وتتبعها ក៏នៅតែ!)." },
        { labelAr: "تمييز ដោយសារ (بسبب اسم/جملة موضوعية) عن ពីព្រោះ (لأن تفسيراً)", pattern: "ដោយសារការស្ទះចរាចរណ៍ ខ្ញុំមកយឺត (بسبب الازدحام تأخرتُ — تسبق الاسم فوراً!)." },
      ],
      examples: [
        { target: "ទោះបីជាការងារនេះពិបាកបន្តិចក៏ដោយ ក៏គាត់នៅតែប្រឹងប្រែងធ្វើឱ្យបានសម្រេចដែរ។", phonetic: "/tʊəh bəj tɕiə ... kɑː daoj/", ar: "على الرغم من أن هذا العمل صعب قليلاً (ទោះបីជា...ក៏ដោយ)، إلا أنه لا يزال (ក៏នៅតែ...ដែរ) يجتهد لإنجازه." },
        { target: "ដោយសារភ្លៀងធ្លាក់ខ្លាំង ដូច្នេះកម្មវិធីត្រូវបានពន្យារពេលទៅថ្ងៃស្អែក។", phonetic: "/daoj saː ... doːtɕnɛh/", ar: "بسبب هطول المطر الغزير (ដោយសារ)، لذلك (ដូច្នេះ) أُجّل البرنامج إلى الغد." },
        { target: "គ្រូបង្ហាញឧទាហរណ៍ច្រើនដើម្បីឱ្យសិស្សងាយស្រួលយល់មេរៀន។", phonetic: "/daəmbəj ʔaoj səh/", ar: "يعرض المعلم أمثلة كثيرة لكي (ដើម្បីឱ្យ لوجود فاعل جديد 'الطلاب'!) يسهل على الطلاب فهم الدرس." },
      ],
      wrong: {
        wrong: "ខ្ញុំនិយាយច្បាស់ដើម្បីអ្នកយល់ (نسيان ឱ្យ بعد ដើម្បី عند تغير الفاعل من المتكلم للمخاطب!). / ទោះបីជាភ្លៀងធ្លាក់ ដូច្នេះយើងទៅ (خلط أدوات الاستدراك والنتيجة!).",
        right: "ខ្ញុំនិយាយច្បាស់ដើម្បីឱ្យអ្នកយល់។ / ទោះបីជាភ្លៀងធ្លាក់ក៏ដោយ ក៏យើងនៅតែទៅដែរ។",
        whyAr: "عند اختلاف الفاعل في جملة الغاية يجب إقحام السببية ឱ្យ بعد ដើម្បី (ដើម្បីឱ្យ)؛ وتلتزم جملة الاستدراك إطار (ទោះបីជា ... ក៏ដោយ).",
      },
      quiz: {
        promptAr: "اختر الجملة الخميرية السليمة لعبارة 'أتدرب كل يوم لكي يفهم أصدقائي كلامي، ورغم التعب سأستمر':",
        correct: "ខ្ញុំហាត់រាល់ថ្ងៃដើម្បីឱ្យមិត្តយល់ពាក្យខ្ញុំ ហើយទោះបីជាហត់ក៏ដោយ ក៏ខ្ញុំនៅតែបន្តដែរ។",
        distractors: ["ខ្ញុំហាត់រាល់ថ្ងៃដើម្បីមិត្តយល់ ហើយព្រោះហត់ក៏ដោយប៉ុន្តែ។", "ដោយសារហាត់រាល់ថ្ងៃ ដើម្បីឱ្យហត់ក៏ដោយ។", "ទោះបីជាហាត់រាល់ថ្ងៃ ដូច្នេះមិត្តយល់ហើយបន្ត។"],
        explanationAr: "تأخذ الغاية بوجود فاعل جديد الصيغة ដើម្បីឱ្យ، ويتكامل الاستدراك بالزوج ទោះបីជា ... ក៏ដោយ ... ក៏នៅតែ.",
      },
    },
    wishesConditionals: {
      summaryAr: "بنية الشرط والتمني في الخميرية: الشرط الواقعي والاحتمالي بـ **ប្រសិនបើ / បើ ... នោះ**، والشرط الخيالي الماضي المستحيل بـ **ប្រសិនបើកាលនោះ ... ម្ល៉េះ (mles = لكان حتمياً!)**، والتمني بـ **សូមឱ្យ / សង្ឃឹមថា / បើសិនជា...តើល្អប៉ុណ្ណា!**",
      formulas: [
        { labelAr: "أداة الندم والشرط الخيالي الجوهري في الخميرية: 'ម្ល៉េះ' (ឬ ក៏មិន...ដែរ!)", pattern: "ប្រសិនបើអ្នកប្រាប់ខ្ញុំពីម្សិលមិញ ម្ល៉េះខ្ញុំបានជួយអ្នករួចហើយ! (لو كنتَ أخبرتني أمس، لكنتُ قد ساعدتُك بالفعل — تبرز ម្ល៉េះ في صدر الجواب دالةً على استحالة أو عدم وقوع الشيء!)." },
        { labelAr: "بدائل الشرط (លុះត្រាតែ ما لم / بشرط أن؟ لا، លុះត្រាតែ تعني 'إلا إذا / بشرط أن فقط'، و លើកលែងតែ تعني 'ما لم'!)", pattern: "យើងនឹងចេញដំណើរ លើកលែងតែមានព្យុះធំ (سننطلق ما لم تكن هناك عاصفة) · លុះត្រាតែមានការអនុញ្ញាត (فقط إن وُجد إذن!)." },
        { labelAr: "التمني والدعاء الرسمي والأخوي (សូមឱ្យ / សូមជូនពរ)", pattern: "សូមឱ្យអ្នកមានសុខភាពល្អនិងសំណាងល្អ! (أتمنى لك صحة جيدة وحظاً سعيداً!)." },
      ],
      examples: [
        { target: "ប្រសិនបើថ្ងៃស្អែកមេឃមិនភ្លៀងទេ នោះយើងនឹងទៅលេងឆ្នេរសមុទ្រ។", phonetic: "/prɑ-sən-baə ... nuh/", ar: "إن لم تمطر السماء غداً (ប្រសិនបើ ... ទេ)، عندها (នោះ) سنذهب للعب على شاطئ البحر." },
        { target: "បើកាលនោះខ្ញុំប្រុងប្រយ័ត្នជាងនេះ ម្ល៉េះរឿងនេះមិនកើតឡើងទេ។", phonetic: "/baə kaːl nuh ... mlɛh/", ar: "لو كنتُ أكثر حذراً يومها (បើកាលនោះ)، لما حدث هذا الأمر (ម្ល៉េះ ... មិនកើតឡើងទេ!)." },
        { target: "សូមឱ្យឆ្នាំថ្មីនេះនាំមកនូវសេចក្តីសុខ និងភាពជោគជ័យជូនគ្រួសារអ្នក!", phonetic: "/soːm ʔaoj/", ar: "أتمنى (សូមឱ្យ) أن يجلب هذا العام الجديد السعادة والنجاح لعائلتك!" },
      ],
      wrong: {
        wrong: "សូមឱ្យម្សិលមិញខ្ញុំមិនទៅ (استعمال الدعاء សូមឱ្យ على فعل ماضٍ مستحيل!). / បើថ្ងៃនេះខ្ញុំមានស្លាប دون علامة تخيل أو ندم في السياق.",
        right: "ប្រសិនបើកាលនោះខ្ញុំមិនបានទៅ ម្ល៉េះ... / បើសិនជាខ្ញុំមានស្លាប ខ្ញុំនឹងហោះ...",
        whyAr: "لا تُصاغ الأمنية المستحيلة أو الندم الماضي بـ សូមឱ្យ (المحصورة في الدعاء للمستقبل)، بل بأداة الشرط مع الظرف الماضي والنتيجة الافتراضية المدمجة بكلمة ម្ល៉េះ.",
      },
      quiz: {
        promptAr: "اختر الصيغة الخميرية السليمة للندم الماضي 'لو لم أترك مظلتي في البيت، لما ابتللتُ بالمطر (ម្ល៉េះ ... មិនទទឹកទឹកភ្លៀង)':",
        correct: "បើខ្ញុំមិនភ្លេចឆត្រនៅផ្ទះទេ ម្ល៉េះខ្ញុំមិនទទឹកទឹកភ្លៀងឡើយ។",
        distractors: ["សូមឱ្យខ្ញុំមិនភ្លេចឆត្រ ខ្ញុំមិនទទឹក។", "បើស្អែកខ្ញុំភ្លេចឆត្រ ម្ល៉េះខ្ញុំទទឹកម្សិលមិញ។", "លើកលែងតែខ្ញុំភ្លេចឆត្រ ដូច្នេះទទឹក។"],
        explanationAr: "يعتمد الشرط غير الواقع في الماضي على បើ ... ទេ في الشطر الأول، و ម្ល៉េះ + النفي (لا/لم ឡើយ أو ទេ) في الشطر الثاني.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "الترتيب البلاغي في الخميرية: المبني للمجهول بـ **ត្រូវបាន** (الوقائع والمواقف المحايدة والسلبية!) مقابل **ទទួលបាន** (التكريم والمنح الإيجابية)، والوصل الدقيق بـ **ដែល** (الذي/التي)، وإبراز البؤرة بـ **គឺ / ហ្នឹងហើយដែល**!",
      formulas: [
        { labelAr: "القاعدة الشعورية للمبني للمجهول الخميري: ត្រូវបាន (محايد/سلبي) مقابل ទទួលបាន (إيجابي/مكافأة)!", pattern: "អត្ថបទនេះត្រូវបានបោះពុម្ពនៅឆ្នាំមុន (طُبع هذا المقال العام الماضي — ត្រូវបាន!) · គាត់ត្រូវបានចោរលួចកាបូប (سُرقت حقيبته!) vs គាត់ទទួលបានរង្វាន់ធំ (نال جائزة كبرى — ទទួលបាន!)." },
        { labelAr: "اسم الموصول الثابت 'ដែល' (لا يتغير بجنس أو عدد)", pattern: "សៀវភៅដែលខ្ញុំទិញពីម្សិលមិញល្អណាស់ (الكتاب الذي اشتريتُه أمس رائع جداً — តقع ដែល فوراً بعد الاسم!)." },
        { labelAr: "حصر البؤرة بـ គឺ / ហើយដែល (هو بالذات الذي)", pattern: "គាត់នេះហើយដែលបានជួយខ្ញុំ (هذا الشخص بالذات هو الذي ساعدني!)." },
      ],
      examples: [
        { target: "ប្រាសាទបុរាណនេះត្រូវបានកសាងឡើងតាំងពីសតវត្សទី១២មកម្ល៉េះ។", phonetic: "/trəw baːn kɑːsaːŋ/", ar: "شُيّد هذا المعبدُ الأثري (ត្រូវបាន + فعل مبني للمجهول!) منذ القرن الثاني عشر." },
        { target: "គម្រោងថ្មីរបស់ក្រុមហ៊ុនទទួលបានការគាំទ្រយ៉ាងច្រើនពីអតិថិជន។", phonetic: "/tɔtuəl baːn kaː kɔəmtrɔː/", ar: "حظي المشروع الجديد للشركة (ទទួលបាន لمردود إيجابي محمود!) بدعم كبير من العملاء." },
        { target: "មិត្តភក្តិដែលខ្ញុំបានជួបនៅបាត់ដំបងគឺជាមនុស្សរួសរាយណាស់។", phonetic: "/daɛl kʰɲom baːn tɕuəp/", ar: "الصديق الذي (ដែល) التقيتُ به في باتامبانغ شخص لطيف جداً." },
      ],
      wrong: {
        wrong: "ក្រុមយើងត្រូវបានឈ្នះរង្វាន់ធំ (استعمال أداة المجهول/التعرض ត្រូវបាន قبل فعل الفوز والجائزة الإيجابية بدل ទទួលបាន أو صيغة المعلوم!). / សៀវភៅដែលខ្ញុំទិញវា (حشو الضمير វា بعد الوصل بدون حاجة!).",
        right: "ក្រុមយើងទទួលបានរង្វាន់ធំ។ / សៀវភៅដែលខ្ញុំទិញ។",
        whyAr: "يُخصص ទទួលបាន للجوائز والدعم والمزايا الممنوحة، بينما يُستعمل ត្រូវបាន للأفعال المتأثرة أو الوقائع الرسمية العامة؛ ويُسقط العائد في جملة الوصل البسيطة مع ដែល.",
      },
      quiz: {
        promptAr: "اختر الجملة الخميرية السليمة لعبارة 'الكتابُ الذي ألفه (ដែល ... សរសេរ) ذلك الأستاذُ تُرجِمَ (ត្រូវបានបកប្រែ) إلى لغات كثيرة':",
        correct: "សៀវភៅដែលលោកគ្រូនោះបានសរសេរត្រូវបានបកប្រែជាច្រើនភាសា។",
        distractors: ["សៀវភៅដែលលោកគ្រូសរសេរវាត្រូវបានបកប្រែ វាជាភាសា।", "សៀវភៅទទួលបានសរសេរត្រូវបានភាសា।", "សៀវភៅជាសរសេរដែលលោកគ្រូទទួលបានបកប្រែ।"],
        explanationAr: "أداة الوصل الثابتة هي ដែល (دون حشو عائد វា)، والبناء للمجهول في ترجمة الكتاب واقع رسمي فيستعمل ត្រូវបាន.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "الكنز الأسترو-آسيوي الفريد في الخميرية: **السوابق (ផ្នត់ដើម) والحشوات وسط الجذر (ផ្នត់ជែក / Infixes!!)** كـ **-អំន- / -ម- / -ន- / പំ-** التي تقلب الجذر الأحادي إلى اسم ومهنة وسببية، بالإضافة للسوابق الحديثة (**ការ-، ភាព-، សេចក្តី-**)!",
      formulas: [
        { labelAr: "حشوات الخميرية التراثية المدهشة (Infixes inside the consonant cluster!!)", pattern: "គិត (يفكر) → គំនិត (فكرة — حشو -ម្ន- بين ក و ត!!) · ចាំ (ينتظر/يحفظ) → ចំណាំ (ملاحظة!) · ចេះ (يعرف) → ចំណេះ (معرفة!) · ល្បី → ល្បឿន? لا: លឿន (سريع) → ល្បឿន (السرعة — حشو -ប-!!)." },
        { labelAr: "الثلاثي الحديث لتوليد الأسماء المجردة (ការ- / ភាព- / សេចក្តី- — مثل التايلاندية!)", pattern: "ការ- + فعل عملي: ការអាន (القراءة)، ការងារ (العمل) | ភាព- + صفة/سنسكريت: ភាពស្រស់ស្អាត (الجمال)، ភាពជោគជ័យ (النجاح) | សេចក្តី- + شعور/خُلُق: សេចក្តីសុខ (السعادة!)، សេចក្តីស្រឡាញ់ (الحب!)." },
        { labelAr: "البادئات السببية التراثية (បំ-/ពំ-/បង្-/ផ្គ-)", pattern: "រៀន (يتعلّم) → បង្រៀន (يُعلّم — البادئة បង្- حولت រៀន إلى បង្រៀន!) · ចប់ (ينتهي) → បញ្ចប់ (يُنهي!) · កើត (يُولد/ينشأ) → បង្កើត (يخلق/ينشئ!)." },
      ],
      examples: [
        { target: "គំនិតល្អនិងចំណេះដឹងទូលំទូលាយជួយឱ្យការងាររបស់យើងមានភាពជោគជ័យ។", phonetic: "/kumnɨt ... tɕɑmnɛh dɨŋ/", ar: "الفكرة الجيدة (គិត → គំនិត بحشو داخلي!) والمعرفة (ចេះ → ចំណេះ!) تساعدان عملَنا (ការងារ) على النجاح (ភាពជោគជ័យ)." },
        { target: "លោកគ្រូកំពុងបង្រៀនភាសាខ្មែរដល់សិស្ស និងជួយបង្កើតបរិយាកាសរីករាយ។", phonetic: "/bɑŋriən ... bɑŋkaət/", ar: "الأستاذ يعلّم (រៀន ← បង្រៀន بالسابقة السببية!) الخميرية للطلاب ويساعد على خلق (កើត ← បង្កើត!) أجواء سعيدة." },
        { target: "សេចក្តីស្រឡាញ់និងការយោគយល់គ្នាជាគ្រឹះនៃសុភមង្គលក្នុងគ្រួសារ។", phonetic: "/setɕkdəj srɑlaɲ/", ar: "الحب (សេចក្តីស្រឡាញ់) والتفاهم المتبادل هما أساس السعادة في العائلة." },
      ],
      wrong: {
        wrong: "ខ្ញុំរៀនសិស្ស (استعمال اللازم រៀន 'يتعلّم هو' بمعنى 'يعلّم غيره' — الصواب السببي បង្រៀន!). / ការស្រស់ស្អាត (الصفة تأخذ ភាព لا ការ).",
        right: "ខ្ញុំបង្រៀនសិស្ស។ / ភាពស្រស់ស្អាត (ឬ សម្រស់).",
        whyAr: "تصنع البادئة បង្- والـ បញ្- الأفعال السببية (រៀន ← បង្រៀន، កើត ← បង្កើត، ចប់ ← បញ្ចប់)؛ وتتحول الصفات إلى أسماء بـ ភាព- (أو الحشو التراثي مثل ស្អាត/សម្អាត) والمشاعر بـ សេចក្តី- والأفعال بـ ការ-.",
      },
      quiz: {
        promptAr: "اختر التطابق الصرفي الخميري السليم لـ: 1) يُعلّم (سببي من រៀន)، 2) فكرة (مشتقة بحشو داخلي من គិត)، 3) السعادة/المحبة (បន្ថែម لـ សុខ / ស្រឡាញ់):",
        correct: "បង្រៀន · គំនិត · សេចក្តីសុខ / សេចក្តីស្រឡាញ់",
        distractors: ["បង្រៀន · ការគិតតែ · ការសុខ", "រៀនបង · គិតភាព · សេចក្តីការ", "ពំរៀន · កំគិត · ភាពរៀន"],
        explanationAr: "تأخذ السببية سابقة បង្- (បង្រៀន)، وتولّد الحشوة الأنفية -ម្ន- الاسم گُمنیت (គំនិត) من الجذر گِت، وتبني សេចក្តី- مصادر المشاعر.",
      },
    },
    punctuationMechanics: {
      summaryAr: "أسرار الكتابة والترقيم الخميري (**អក្ខរាវិរុទ្ធខ្មែរ**): غياب المسافة بين الكلمات داخل العبارة (الفراغ للفواصل فقط!)، نظام **ជើង (Coeng — الأرجل التحتية)** عند تلاقي الصوامت (مثل `ក្តៅ` = ក+្+តៅ، و `ខ្មែរ` = ខ+្+មែរ!)، والفرق النطقي الخطير بين **អឃោសៈ (أول سلسلة -ô/a) و ឃោសៈ (ثاني سلسلة -o/ea)** مع أداتَي **មូសិកទន្ត (៉)** و **ត្រីស័ព្ទ (៊)**، وعلامة الختام **ខណ្ឌ (។)**!",
      formulas: [
        { labelAr: "حقيقة المسافات وعلامة التوقف الخميرية الخالصة 'ខណ្ឌ (។)'!", pattern: "تُكتب الكلمات داخل الجملة الواحدة متصلة دون مسافات (مثل: ខ្ញុំស្រឡាញ់ភាសាខ្មែរ។)، وتوضع المسافات فقط بين الجمل أو بعد علامة التوقف الخميرية ។ (خَان)! كما توجد علامة ៗ للتكرار (លឿនៗ = بسرعة)." },
        { labelAr: "انقلاب الصائت وفق سلسلة الصامت (សំឡេង អ vs សំឡេង អ៊ — عبقرية الخميرية!)", pattern: "نفس الرمز 'ា' يُقرأ /aː/ بعد سلسلة-អ الأولى (កា = /kaː/) ويُقرأ /iə/ بعد سلسلة-អ៊ الثانية (គា = /kiə/!) | ولتحويل نطق الحرف نستخدم فوقه មូសិកទន្ត (៉ مثل ប៉ា /paː/!) أو ត្រីស័ព្ទ (៊ مثل ស៊ូ /suː/ — ولكن مع وجود حركة فوقه تنقلب هذه العلامة لتصبح شرطة ضمّ سفلية ុ مثل ស៊ី /siː/!!)." },
        { labelAr: "قانون ជើង (الأرجل التحتية لـ Coeng!) مع التمييز الصارم عن خط العادية!", pattern: "في العناقيد الصامتة يرتفع الحرف الأول ويُرسَم الحرف الثاني تحته كرِجل تابعة بالرمز الكامن ្: ខ + ្ + ម = ខ្មែរ · ស + ្ + ត = ស្តាប់ · ព + ្ + រ = ព្រឹក (حرف រ له ជើង مميز يحيط باليسار مثل ្រ!)." },
      ],
      examples: [
        { target: "ពេលព្រឹកខ្ញុំទៅផ្សារទិញផ្លែឈើស្រស់ៗហើយត្រឡប់មកផ្ទះវិញ។", phonetic: "/peːl prɨk ... srɑh srɑh/", ar: "لاحظ تراصّ الكلمات دون فراغ حتى الختام بعلامة ខណ្ឌ (។)، وتكرار ៗ على ផ្លែឈើស្រស់ៗ، ورِجل ្រ في ព្រឹក وត្រឡប់!" },
        { target: "ស៊ីបាយហើយឬនៅ? ប៉ា និងម៉ាក់កំពុងចាំនៅបន្ទប់បាយ។", phonetic: "/siː baːj ... paː nɨŋ maʔ/", ar: "لاحظ تحوّل ត្រីស័ព្ទ إلى ضمّة سفلية ុ تحت ស៊ី بسبب الكسرة ី العلوية، وبقاء មូសិកទន្ត (៉) واضحة في ប៉ា (أب) و ម៉ាក់ (أم)!" },
        { target: "ពាក្យថា «សួស្តី» ជាការស្វាគមន៍ដ៏កក់ក្តៅបំផុត។", phonetic: "/suəs-dəj/", ar: "كلمة 'سواسداي' (علامتا الاقتباس الخميريتان « »، وعنقود ស្ត في សួស្តី، و ក្ត في កក់ក្តៅ!) هي تحية دافئة للغاية." },
      ],
      wrong: {
        wrong: "ខ្ញុំ ទៅ ផ្សារ. (تقطيع الجملة بمسافات بين كل كلمة مثل الإنجليزية والختم بنقطة لاتينية . بدل ។!). / ស៊ូ និង ស៊ី كتبها *ស៊ើ (عند وجود حركة علوية ី/ើ لا يجوز وضع ៊ فوقها معاً في الإملاء الحديث بل تستبدل ៊/៉ بـ ុ سفلية لـ ត្រីស័ព្ទ و មូសិកទន្ត لتلافي التصادم!).",
        right: "ខ្ញុំទៅផ្សារ។ / ស៊ីបាយ (تحوّل ៊ إلى ុ أسفل الحرف عند وجود حركة ី/ើ فوقه!).",
        whyAr: "تلتزم الكتابة الخميرية وصل الكلمات في الجملة الواحدة مع ختمها برمز ខណ្ឌ (។)؛ وبقواعد الحركات العلوية التي تنزِل علامتَي ៉ و ៊ تحت السطر على شكل ុ في كلمات مثل ស៊ី و ម៉ី/ម៉ឺន.",
      },
      quiz: {
        promptAr: "اختر الكتابة والترقيم الخميري السليم تماماً من حيث وصل الكلمات، وتطبيق ុ במקום ៊، وعلامة ខណ្ឌ (។):",
        correct: "ប៉ានិងម៉ាក់កំពុងស៊ីបាយនៅផ្ទះយ៉ាងសប្បាយរីករាយ។",
        distractors: ["ប៉ា និង ម៉ាក់ កំពុង ស៊ូី បាយ នៅ ផ្ទះ.", "បា និង មាក់ កំពុង សីបាយ នៅ ផ្ទះ។", "ប៉ានិងម៉ាក់កំពុងស៊៊ីបាយនៅផ្ទះ?."],
        explanationAr: "يُكتب النص متصلاً بدون مسافات عشوائية ويُختم بـ ។، وتحمل ប៉ា و ម៉ាក់ علامة ៉ (التحويل الصوتي)، كما تتحول ៊ في ស៊ី إلى ضمة سفلية ុ لوجود الحركة ី فوقها.",
      },
    },
  },
  {
    lang: "yue",
    nameAr: "الكانتونية",
    pronounMatrix: {
      summaryAr: "الضمائر الكانتونية الأصيلة والمتميزة تماماً عن الماندرين (المستخدمة في هونغ كونغ وماكاو): **我 ngo5 (أنا)، 你 nei5 (أنت)، 佢 keoi5 (هو/هي/غير العاقل غالباً!)**، والجمع الإلزامي باللاحقة **-哋 dei6** (**我哋, 你哋, 佢哋** لا *-們*)!",
      formulas: [
        { labelAr: "المقارنة الحاسمة بين الكانتونية والماندرين في الضمائر!", pattern: "الكانتونية الأصيلة: 佢 (هو/هي — لا 他/她!) · 佢哋 (هم — اللاحقة 哋 لا 們!) · 我哋 (نحن) · 你哋 (أنتم!) · 人哋 (الآخرون/شخص ما!)." },
        { labelAr: "إثبات الملكية عبر '嘅' مقابل إسقاطها المباشر مع القرابة والألفة", pattern: "我嘅書 (كتابي — 嘅 مقابل 的!) · 我爸爸 (أبي — بلا 嘅 في القرابة اللصيقة!) · 或 عبر المصنف: 我本書 (كتابي المحدّد: ضمير + مصنف + اسم!)." },
        { labelAr: "الضمائر الانعكاسية بـ 自己 (zi6 gei2)", pattern: "我自己做 (أفعلها بنفسي) · 佢自己去 (ذهب بنفسه)." },
      ],
      examples: [
        { target: "我哋聽日一齊去飲茶，你哋去唔去呀？", phonetic: "ngo5 dei6 ting1 jat6 jat1 cai4 heoi3 jam2 caa4, nei5 dei6 heoi3 m4 heoi3 aa3?", ar: "نحن (我哋) سنذهب غداً لشرب الشاي وتناول الديم سام معاً، هل تذهبون أنتم (你哋)؟" },
        { target: "佢係我嘅好朋友，佢哋一家人都住喺香港。", phonetic: "keoi5 hai6 ngo5 ge3 hou2 pang4 jau5", ar: "هو/هي (佢) صديقي المقرب (嘅)، وعائلتهم جميعاً (佢哋) يعيشون في هونغ كونغ." },
        { target: "我支筆唔見咗，借你嗰支嚟用下得唔得呀？", phonetic: "ngo5 zi1 bat1 m4 gin3 zo2", ar: "قلمي (我支筆 — الملكية بالمصنف 支 مباشرةً!) ضاع، هل أستعير قلمك ذاك للاستعمال قليلاً؟" },
      ],
      wrong: {
        wrong: "他們是我的朋友 (هذه ماندرين فصحى مكتوبة، وليست كانتونية منطوقة! في الكانتونية: 佢哋係我嘅朋友!). / 我嘅爸爸 (الأنسب طبيعياً حذف 嘅 في القرابة القريبة: 我爸爸!).",
        right: "佢哋係我嘅朋友。 / 我阿爸 / 我爸爸。",
        whyAr: "تستبدل الكانتونية كلاً من 他 و 們 و 是 و 的 في الماندرين بألفاظها الخاصة الأصيلة: 佢 و 哋 و 係 و 嘅 على الترتيب.",
      },
      quiz: {
        promptAr: "اختر الجملة الكانتونية الأصيلة لعبارة 'هم (佢哋) يريدون أن يشتروا لي هديتي الجديدة (我份新禮物)':",
        correct: "佢哋想買份新禮物畀我。",
        distractors: ["他們想買的禮物給我。", "佢們想買我嘅禮物比我哋。", "你哋想買的份新禮物给我。"],
        explanationAr: "تستخدم الكانتونية الأصيلة 佢哋 (هم) و 畀 (يعطي/لـ، بدل 給)، وتصوغ الحصر بـ المصنف قبل الاسم مباشرة (份新禮物).",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام الكانتوني المتنوّع: أسئلة الخيار الموجب-السالب (**A-not-A**: `係唔係`, `去唔去`, `好唔好`, وخاصة **`有冇` = هل يوجد/هل سبق؟**)، وأدوات النغمات النهائية الاستفهامية (**嗎 / 呀 / 咩 / 呢**)!",
      formulas: [
        { labelAr: "القاعدة الصارمة: سؤال الوجود/الماضي الحصري في الكانتونية هو '有冇 (jau5 mou5)'!", pattern: "你有冇去過廣州? (هل سبق لك الذهاب إلى قوانغتشو؟ — ممنوع *有不有 أو *有唔有 في الكانتونية!! لأن نفي 有 هو 冇 دائماً!)" },
        { labelAr: "نموذج A-not-A الكانتوني باللاحقة السالبة '唔' (m4)", pattern: "你鍾唔鍾意飲咖啡? (هل تحب شرب القهوة؟ — تشطر الصفة/الفعل المركب 鍾意 لتصير 鍾-唔-鍾意!) · 係唔係呀? (أليس كذلك / أحقاً؟)." },
        { labelAr: "نغمة التساؤل والتعجب النهائية الحاسمة (呀 aa3 vs 咩 me1 vs 呢 ne1!)", pattern: "邊個 (مَن) · 乜嘢 / 咩 (ماذا؟ — تقع في موضع الإجابة!) · 邊度 (أين؟) · 幾時 (متى؟) · 點解 (لماذا؟) · 點樣 (كيف؟) · 幾多錢 (بكم؟) + أداة 呀، أما الاستنكار والتعجب المتشكك: 真係㗎咩? (حقاً؟! غير معقول!)." },
      ],
      examples: [
        { target: "請問你講唔講廣東話呀？有冇時間幫我睇吓呀？", phonetic: "ceng2 man6 nei5 gong2 m4 gong2 gwong2 dung1 waa2 aa3? jau5 mou5 si4 gaan3?", ar: "عفواً، هل تتحدث الكانتونية (講唔講...呀)؟ وهل لديك وقت (有冇...؟) لتلقي نظرة لي؟" },
        { target: "呢本書係邊個寫嘅？喺邊度買得到呀？", phonetic: "ni1 bun2 syu1 hai6 bin1 go3 se2 ge3?", ar: "مَن (邊個 في موضع الإجابة!) الذي كتب هذا الكتاب؟ وأين (喺邊度) يمكن شراؤه؟" },
        { target: "你食咗飯未呀？點解咁遲先嚟嘅？", phonetic: "nei5 sik6 zo2 faan6 mei6 aa3? dim2 gaai2 gam3 ci4?", ar: "هل تناولتَ الطعامَ بعدُ (الماضي + 未呀 = ...أمْ بعدُ؟)؟ ولماذا (點解) أتيتَ متأخراً هكذا؟" },
      ],
      wrong: {
        wrong: "你有唔有錢？ (نفي 有 ليس 唔有 بل 冇: 有冇!). / 你講廣東話嗎？ (嗎 الرسمية ثقيلة جداً في الكلام اليومي؛ في الكانتونية 呀 أو 講唔講!).",
        right: "你有冇錢呀？ / 你識唔識講廣東話呀？",
        whyAr: "تنفرد الكانتونية بفعل الوجود والملكية المنفي 冇 (mou5) فتصبح صيغة السؤال الحتمية هي 有冇؛ وتُستخدم في المحادثة صيغ A-唔-A مع 呀 أو الصيغة التامة 咗...未؟.",
      },
      quiz: {
        promptAr: "اختر السؤال الكانتوني الأصيل لعبارة 'هل ذهبتَ (去過) إلى ماكاو (澳門) من قبل، ومتى (幾時) ستعود (返嚟)؟':",
        correct: "你有冇去過澳門呀？你幾時返嚟呀？",
        distractors: ["你去不去了澳門嗎？你什麼時候回來？", "你有唔有去過澳門？幾時你返嚟嗎？", "係唔係去過澳門未？邊度返嚟？"],
        explanationAr: "السؤال عن الخبرة السابقة يستعمل 有冇...過، و'متى' في الكانتونية هي 幾時 تقع قبل الفعل مباشرة وتُختم السؤال بـ 呀.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "الترتيب المكاني الثابت في الكانتونية (الظرف المكاني يسبق الفعل الرئيسي دائماً!): **喺 (hai2)** (في/عند بدل الماندرين *在*)، **去 / 到** (إلى)، **由 / 從** (من)، **同** (مع)، **畀** (لـ)، وألفاظ الموقع اللاحقة (**上面, 下面, 入面, 出面, 隔離**)!",
      formulas: [
        { labelAr: "موقع الكينونة والحرف '喺' (hai2 = في/موجود في — لا في آخر الجملة كالإنجليزية!)", pattern: "佢喺屋企睇書 (هو يقرأ في البيت — 喺屋企 قبل الفعل 睇書!!) · 我喺香港住 (أعيش في هونغ كونغ!)." },
        { labelAr: "حروف الموضع بعد الاسم (تنتهي بـ 面 min6 عادة في الكانتونية بدل 邊/裏!)", pattern: "張枱上面 (فوق الطاولة) · 間房入面 (داخل الغرفة — 入面 لا 裏面!) · 學校隔離 (بجانب المدرسة — 隔離 gaa3 lei4!)." },
        { labelAr: "توجّه الفعل بالزمان والوسيلة والمصاحبة", pattern: "搭地鐵去 (يذهب بمترو الأنفاق — 搭 = يركب كوسيلة!) · 同朋友一齊 (مع الصديق — 同 بدل 和/跟!) · 由朝到晚 (من الصباح حتى المساء: 由...到!)." },
      ],
      examples: [
        { target: "我朝早八點由屋企出發，搭地鐵去中環返工。", phonetic: "ngo5 ziu1 zou2 baat3 dim2 jau4 uk1 kei2 ceot1 faat3, daap3 dei6 tit3", ar: "في الثامنة صباحاً أنطلق من البيت (由...出發)، وأركب المترو (搭地鐵) للذهاب إلى سنترال للعمل." },
        { target: "條鎖匙就擺喺張枱上面，電腦隔離。", phonetic: "tiu4 so2 si4 zau6 baai2 hai2 zoeng1 toi2 soeng6 min6", ar: "المفتاح موضوع في (喺 بعد فعل الوضع 擺!) فوق الطاولة (上面)، بجانب الحاسوب (隔離)." },
        { target: "我同個朋友喺餐廳入面傾緊偈。", phonetic: "ngo5 tung4 go3 pang4 jau5 hai2 caan1 teng1 jap6 min6", ar: "أنا مع صديق (同) نتحدث داخل (喺...入面!) المطعم." },
      ],
      wrong: {
        wrong: "我睇書喺圖書館 (وضع المكان 喺圖書館 بعد الفعل!). / 我在房間裏面 (ألفاظ الماندرين 在/裏面؛ الكانتونية الطبيعية 喺房間入面!).",
        right: "我喺圖書館睇書。 / 我喺間房入面。",
        whyAr: "تقع شبه الجملة المكانية المبدوءة بـ 喺 (في) قبل الفعل الرئيسي دائماً في الكانتونية (ما عدا أفعال الاستقرار الدائم كـ 擺喺/住喺)، وتُستبدل 在 و 裏面 بـ 喺 و 入面.",
      },
      quiz: {
        promptAr: "اختر الترتيب الكانتوني الطبيعي لعبارة 'أتناول الفطور مع أمي (同媽媽) في البيت (喺屋企) ثم أذهب بالباص (搭巴士) إلى المدرسة':",
        correct: "我同媽媽喺屋企食完早餐，跟住搭巴士返學。",
        distractors: ["我食早餐同媽媽喺屋企，跟住去學校坐巴士。", "喺屋企我食早餐同媽媽，用巴士ទៅ學校。", "媽媽同我在家裏吃早飯然後用巴士去。"],
        explanationAr: "يسبق المكان (喺屋企) والمصاحب (同媽媽) الفعلَ الرئيسي (食)، وتستعمل الوسيلة فعل الركوب 搭 (搭巴士).",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الصفات الكانتونية التي تتصرف كأفعال وصفية بدون **係** (لا نقول *好係靚* بل **好靚**!)، والتأكيد الظرفي الصارخ عبر الملحق المميّز **得滯** (أكثر من اللازم = too!) و **鬼咁**، والمقارنة بـ **過 (gwo3 = أكثر من!)**!",
      formulas: [
        { labelAr: "حظر '係' قبل الصفات الوصفية وإلزام '好' (جداً) كوسادة إخبارية محايدة!", pattern: "今日好凍 (اليوم بارد جداً — الصفة وحدها بدون 好 تبدو مقارنة: 今日凍 = اليوم أبرد!) | ممنوع: *今日係凍!" },
        { labelAr: "عبقرية المقارنة الكانتونية (الصفة + 過 + المقارن به — معكوسة عن الماندرين 比!!)", pattern: "佢高過我 (هو أطول مني — حرفياً: هو طويل يتجاوز أنا: 高過我!) · 今次好過上次好多 (هذه المرة أفضل بكثير من السابقة — بدلاً من الماندرين *他比我高*!)." },
        { labelAr: "إفراط الدرجة باللاحقة '得滯' (dak1 zai6 = جداً فوق اللازم) واشتقاق الظرف بـ '得' بعد الفعل!", pattern: "貴得滯 (غالٍ أكثر من اللازم!) · 行得好快 (يمشي بسرعة كبيرة — فعل + 得 + حال!)." },
      ],
      examples: [
        { target: "呢間新餐廳好靚，啲嘢食仲好味過以前嗰間添！", phonetic: "ni1 gaan1 san1 caan1 teng1 hou2 leng3, di1 je5 sik6 zung6 hou2 mei6 gwo3", ar: "هذا المطعم الجديد جميل جداً (好靚 بلا 係!)، وأطعمته ألذ من (好味過!) ذاك المطعم السابق أيضاً (仲...添!)." },
        { target: "呢對鞋細得滯，有冇大少少嘅碼呀？", phonetic: "ni1 deoi3 haai4 sai3 dak1 zai6", ar: "هذا الحذاء صغير أكثر من اللازم (細得滯!)، هل يوجد مقاس أكبر قليلاً؟" },
        { target: "唔該你講慢少少，同埋講得清楚啲，好唔好呀？", phonetic: "gong2 maan6 siu2 siu2, tung4 maai4 gong2 dak1 cing1 co2 di1", ar: "من فضلك تحدث أبطأ قليلاً، وتحدث بوضوح أكبر (فعل + 得 + صفة + 啲!)." },
      ],
      wrong: {
        wrong: "佢係好高 (إقحام 係 قبل الصفة!). / 我高比佢 (خلط أداة الماندرين 比 بعد الصفة؛ في الكانتونية الصفة تليها 過، أو لو استخدمت 比 فترتب 比佢高!).",
        right: "佢好高。 / 我高過佢。",
        whyAr: "تأخذ الصفة الخبرية الظرف الموازن 好 دون فعل الكينونة 係؛ وتُبنى المقارنة الكانتونية الطبيعية بوضع 過 مباشرة بعد الصفة (高過佢، 快過架巴士).",
      },
      quiz: {
        promptAr: "اختر الجملة الكانتونية السليمة لعبارة 'هذا القطار أسرع بكثير من الحافلة (架巴士)، ولكنه غالٍ أكثر من اللازم':",
        correct: "架火車快過架巴士好多，不過貴得滯。",
        distractors: ["架火車係快過架巴士، 不過太貴係。", "架火車比快架巴士، 不過太貴過。", "火車快比巴士، 貴是得滯。"],
        explanationAr: "تأتي المقارنة بالترتيب [الصفة + 過 + المقارَن به] (快過架巴士)، و'أكثر من اللازم' باللاحقة الحصرية 得滯 (貴得滯)، دون 係.",
      },
    },
    aspectPastHabits: {
      summaryAr: "الـ Aspect Particles الخمسمئة جوهرة في الكانتونية (لواحق مدمجة بعد الفعل فوراً دون تصريف زمني!): **咗 (zo2)** للتمام، **緊 (gan2)** للاستمرار الآني، **過 (gwo3)** للتجربة الحياتية السابقة، **住 (zyu6)** لثبات الحالة، و **開 (hoi1)** للعادة المتكررة!",
      formulas: [
        { labelAr: "موسوعة الجوانب الفعلية الخمسة بعد الفعل الكانتوني مباشرة!", pattern: "食咗 (أكل وانتهى — نفيها: 未食 / 冇食!) · 食緊 (يأكل الآن مستمراً!) · 食過 (سبق أن أكل في حياته!) · 記住 (يحفظ في ذهنه — حالة ثابتة!) · 食開 (معتاد أن يأكل هنا أو يفعله دورياً — العادة!)." },
        { labelAr: "قاعدة التناقض في النفي التام: لا تجتمع '唔/冇' مع اللاحقة '咗' أبداً!!", pattern: "ممنوع: *我冇食咗飯! | الصحيح: 我冇食飯 (لم آكل) أو 我仲未食飯 (لم آكل بعدُ — تسقط 咗 فوراً عند النفي بـ 冇 أو 未!!)." },
        { labelAr: "التعبير الصحيح عن العادة الماضية المستمرة", pattern: "細個嗰陣我成日去公園玩 (أو 玩開 — عندما كنت صغيراً كنتُ كثيراً 成日 أذهب للحديقة للعب)." },
      ],
      examples: [
        { target: "我細個嗰陣成日喺樓下同鄰居踢波，而家已經好少踢喇。", phonetic: "ngo5 sai3 go3 go2 zan6 sing4 jat6 ... tek3 bo1", ar: "عندما كنت صغيراً، كنت معتاداً دائماً (成日!) على لعب الكرة في الأسفل مع الجيران." },
        { target: "出面落緊大雨，好彩我出門口之前拎咗把遮。", phonetic: "ceot1 min6 lok6 gan2 daai6 jyu5 ... ling1 zo2", ar: "تمطر بغزارة في الخارج الآن (落緊)، ولحسن الحظ أخذتُ المظلة (拎咗) قبل خروجي." },
        { target: "我從來未去過日本，但我聽日就會買機票出發。", phonetic: "cung4 loi4 mei6 heoi3 gwo3", ar: "لم يسبق لي أبداً الذهاب (未去過) إلى اليابان، ولكني غداً سأشتري التذكرة (會) وأنطلق." },
      ],
      wrong: {
        wrong: "我冇去咗學校 (الجمع المستحيل بين 冇 واللاحقة التمامية 咗!). / 我喺度食咗緊 (دمج 喺度 و 緊 مع 咗!).",
        right: "我冇返學 (atau 我仲未返學)。 / 我食緊飯。",
        whyAr: "يُثبت الحدث التام بـ 咗، فإذا نُفي بـ 冇 أو 未 أو 唔 وجب إسقاط 咗 فوراً؛ كما يكفي التزام 緊 للاستمرار الآني.",
      },
      quiz: {
        promptAr: "اختر التطابق الجانبي الكانتوني الصحيح لـ: 1) أقرأُ الكتاب الآن (睇)، 2) لم أقرأه (نفي من دون 咗!)، 3) سبق لي أن قرأتُه:",
        correct: "1) 睇緊書 · 2) 冇睇書 (أو 未睇) · 3) 睇過呢本書",
        distractors: ["1) 睇咗書 · 2) 冇睇咗書 · 3) 睇開過", "1) 睇過書 · 2) 唔睇咗 · 3) 睇緊過", "1) 睇住書 · 2) 未睇咗 · 3) 睇開"],
        explanationAr: "الاستمرار الآني يأخذ 緊، والنفي يُسقط 咗 مستخدماً 冇/未، والتجربة الحياتية تأخذ 過.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "النظام الحيوي للـ **量詞 (المصنفات الكانتونية)** التي لا تقتصر على الأرقام (`三本書`) بل تُغني كلياً عن أداة التعريف **`架車` = السيارة** وعن أداة الملكية **`我架車` = سيارتي**، وتستخدم **啲 (di1)** لأداة الجمع والتقريب!",
      formulas: [
        { labelAr: "الاستخدام الكانتوني الفريد للمصنف وحده كـ 'الـ' التعريف (عكس الماندرين!!)", pattern: "الماندرين تقول *我看書، أما الكانتونية فتحلّل الاسم بوضع المصنف في بدايته للمحدد الحاضر: 本書好睇 (الكتابُ المحدد ممتع!) · 架巴士嚟緊 (الباص قادم!) · 個仔好乖 (الابن مطيع!)." },
        { labelAr: "أشهر المصنفات الكانتونية الحتمية", pattern: "個 (عام/بشر) · 隻 (حيوانات/فردات زوج) · 本 (كتب) · 張 (طاولات/أوراق/تذاكر/صور!) · 條 (طرق/أسماك/بناطيل) · 架 (سيارات/طائرات/آلات!) · 間 (غرف/متاجر/مدارس!) · 件 (ملابس علوية/قضايا!)." },
        { labelAr: "الجمع عبر '啲 (di1)' و المحددات (呢啲، 嗰啲، 少少، 好多)", pattern: "呢啲書 (هذه الكتب — 呢 + 啲!) · 嗰啲人 (أولئك الناس) · 飲少少水 (اشرب قليلاً من الماء) · 有幾個人 (بضعة أشخاص: 幾 + مصنف!)." },
      ],
      examples: [
        { target: "張枱上面有五本書、兩張飛同埋一架新相機。", phonetic: "zoeng1 toi2 soeng6 min6 jau5 ng5 bun2 syu1", ar: "على الطاولة (張枱 كتعريف!) خمسة كتب (本)، وتذكرتان (張)، وكاميرا جديدة واحدة (架 للآلات!)." },
        { target: "間房入面啲空氣好清新，仲有幾張好舒服嘅梳化。", phonetic: "gaan1 fong2 jap6 min6 di1 hung1 hei3", ar: "الهواء (啲空氣 للكمية!) داخل الغرفة (間房!) منعش جداً، وهناك أيضاً بضع (幾張) أرائك مريحة." },
        { target: "啲小朋友去晒公園玩，而家得返兩個大人喺度。", phonetic: "di1 siu2 pang4 jau5 heoi3 saai3", ar: "ذهب جميع الأطفال (啲小朋友 + 晒!) إلى الحديقة للعب، ولم يبقَ سوى بالغَين اثنين (兩個)." },
      ],
      wrong: {
        wrong: "嗰張書 (خلط المصنف 張 بالكتب التي تأخذ 本!). / 呢本書啲 (وضع 啲 جمع الكتلة بعد الاسم بدل قبله!). / 三隻人 (إعطاء 隻 الحيواني للبشر!).",
        right: "嗰本書 · 呢啲書 · 三個人.",
        whyAr: "تأخذ الكتب 本، والورق والتذاكر والطاولات 張، والبشر 個 (أو 位 باحترام)؛ ويسبق مصنّف الجمع 啲 الاسمَ دائماً (呢啲書، 啲人).",
      },
      quiz: {
        promptAr: "اختر المصنفات الكانتونية السليمة لـ: 1) سيارتان (車 ← 架)، 2) ثلاث قطط (貓 ← 隻)، 3) هذه المدارس الثلاث (呢 + 3 + 學校 ← 間):",
        correct: "兩架車 · 三隻貓 · 呢三間學校",
        distractors: ["兩本車 · 三條貓 · 呢三個學校", "兩張車 · 三架貓 · 呢三本學校", "兩條車 · 三間貓 · 呢三隻學校"],
        explanationAr: "تستخدم الكانتونية 架 للمركبات والآلات (兩架車)، و 隻 للحيوانات (三隻貓)، و 間 للمباني والمؤسسات والمدارس (三間學校).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "القاعدة الخارقة في ترتيب المفعولين بالكانتونية (**Double-Object Word Order** — المعكوس تماماً عن الماندرين والإنجليزية!!): **[الفعل] + [المفعول المباشر (الشيء)] + [المفعول غير المباشر (الشخص)]** في مثل **`我畀本書你`** (أعطيتُ كتاباً لك!)، وتلازم الأفعال مع حروفها!",
      formulas: [
        { labelAr: "الترتيب الكانتوني المعكوس مع فعل الإعطاء '畀 (bei2)' — فخر الكانتونية!!", pattern: "ماندرين: 我給你一本書 (شخص ثم شيء) | كانتونية أصيلة إلزامية: 我畀本書你! (أعطي + الكتاب [مباشر!] + لك [مستلم آخر الجملة!] — وإذا استخدمت 過 في المقارنة أو النقل، مثل 遞過杯茶我!)." },
        { labelAr: "فروق الأفعال مع حروفها ومركباتها الاتجاهية (返 / 出 / 入 / 起 / 埋)", pattern: "信佢 (يثق به — مباشر أو 相信佢!) · 驚黑 / 驚狗 (يخاف الظلام — مباشر بلا حروف!) · 等緊你 (ينتظر — مباشر!) · 關佢事 (يتعلق به!) · 靠佢 (يعتمد عليه!)." },
        { labelAr: "إضافة الإكمال الكلّي '-晒 (saai3)' و '-埋 (maai4)' داخل الفعل!", pattern: "食晒 (أكل الكل ولم يُبقِ شيئاً!) · 買埋呢件 (اشترِ هذا أيضاً بالمرة!)." },
      ],
      examples: [
        { target: "唔該你遞支筆畀我，我寫完即刻畀返本書你。", phonetic: "m4 goi1 nei5 dai6 zi1 bat1 bei2 ngo5 ... bei2 faan1 bun2 syu1 nei5", ar: "من فضلك ناولني القلم، وبعد انتهائي سأعيد الكتاب لك فوراً (畀返 + 本書 [الشيء!] + 你 [الشخص!]!)." },
        { target: "我好信佢，但係今次件事真係靠晒佢一個人搞掂喇。", phonetic: "ngo5 hou2 seon3 keoi5 ... kaau3 saai3", ar: "أثق به جداً (信佢 مباشرة!)، لكن هذه المرة يعتمد الأمر كله (靠晒!) عليه وحده لإنجازه." },
        { target: "唔使驚，我喺度等緊你，一齊做埋最後嗰份功課啦。", phonetic: "dang2 gan2 nei5 ... zou6 maai4", ar: "لا داعي للخوف، أنا هنا أنتظرك (等緊你 مباشرة!)، لنُنهِ معاً (做埋!) الواجب الأخير أيضاً." },
      ],
      wrong: {
        wrong: "我畀你一本書 (ترتيب الماندرين 给 مع تقديم الشخص قبل الكتاب — في الكانتونية تبدو غير طبيعية إذا كان المفعول نكرة أو قصيراً مع 畀؛ الأصيل المفعول أولاً ثم 你: 我畀本書你!). / 我等緊為你.",
        right: "我畀本書你。 / 我等緊你。",
        whyAr: "تضع الكانتونية المفعول به الشيئي قبل المفعول به الشخصي مع فعل 畀 (畀錢你 = أعطيك مالاً، 借本書我 = أعرني كتاباً)؛ كما أن 等 و 驚 و 信 متعدية مباشرة.",
      },
      quiz: {
        promptAr: "اختر الترتيب الكانتوني الأصيل لعبارة 'أعطِني (我) هذا الكوبَ من الشاي (杯茶)، وسأعطي أنا هاتين التذكرتين (兩張飛) لكَ (你)':",
        correct: "遞杯茶畀我（或畀杯茶我），我又畀兩張飛你。",
        distractors: ["畀我一杯茶，我畀你兩張飛。", "為我遞杯茶，向你畀兩張飛。", "畀杯茶在佢، 我給你飛兩張。"],
        explanationAr: "يأتي المفعول المباشر الشيئي (杯茶، 兩張飛) مباشرة بعد الفعل 畀 وقبل الشخص المتلقّي (我، 你).",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط المركبة الكانتونية للمحادثة والصحافة: **因為...所以** (لأن...لذلك)، **雖然...但係** (رغم أن...لكن)، **為咗** (من أجل/لكي)، **除非...否則** (ما لم...وإلا)، واستعمال **先 (sin1)** ('أولاً / فقط عندئذٍ') الجوهرية!",
      formulas: [
        { labelAr: "التوازن الزوجي المعتمد في الكانتونية (عكس الإنجليزية: الزوج محبّذ!)", pattern: "雖然落緊雨，但係佢仲係準時到 (رغم أن المطر ينزل، لكنه لا يزال يصل في الموعد — لاحظ 但係 مقابل 可是!)." },
        { labelAr: "حرف الترتيب والشرط الدقيق '先 (sin1 = ثم/فقط حينها!)' و '就 (zau6 = فوراً/عندها!)'", pattern: "食完飯先出街 (بعد أن تأكل أولاً اخرج! — 先 يوضح أولوية الفعل الأول) · 佢好快就嚟到 (سيصل فوراً!)." },
        { labelAr: "الغاية مع 為咗 / 嚟 (فعل1 + 嚟 + فعل2 = لكي تفعل الثاني!)", pattern: "我學廣東話嚟同香港人傾偈 (أتعلم الكانتونية لكي أتحدث مع أهل هونغ كونغ — 嚟 رابطة غاية مختصرة أنيقة!)." },
      ],
      examples: [
        { target: "因為今日塞車塞得好緊要，所以我特登早半個鐘出門口。", phonetic: "jan1 wai6 ... sak1 ce1 ... so2 ji5", ar: "لأن الزحام اليوم شديد للغاية (因為...所以!)، لذا خرجتُ متعمداً قبل بنصف ساعة." },
        { target: "雖然呢份工好辛苦，但係人工高，所以我都係決定留低。", phonetic: "seoi1 jin4 ... daan6 hai6", ar: "رغم أن هذا العمل شاق جداً (雖然)، لكن (但係) أجره عالٍ، لذا قررتُ البقاء على أي حال." },
        { target: "我要做晒啲功課先至可以安心去睇戲。", phonetic: "sin1 zi3 ho2 ji5", ar: "عليّ إنهاء كل الواجبات أولاً (先至 = عندها فقط أستطيع!) كي أطمئن وأذهب لمشاهدة الفيلم." },
      ],
      wrong: {
        wrong: "雖然落雨，所以我唔去 (خلط الاستدراك 雖然 مع نتيجة 所以!). / 我做完先去... لو قلت *先做完我再去 بدون ترطيب؛ الترتيب الصحيح: 做完先去!",
        right: "雖然落雨，但係我都仲去。 / 做完功課先去睇戲。",
        whyAr: "يلتزم الزوج (雖然...但係) بالاستدراك و(因為...所以) بالسببية؛ وتقع أداة التتابع 先 بعد الحدث الأول المشروط إتمامه (做完先去) لا قبله.",
      },
      quiz: {
        promptAr: "اختر الجملة الكانتونية السليمة لعبارة 'يجب أن نشتري التذاكر أولاً (買飛先) لكي نستطيع الدخول، ورغم بُعد المسافة سأذهب':",
        correct: "我哋要買咗飛先至入得去，雖然好遠，但係我都會去。",
        distractors: ["雖然買咗飛，所以我先入去，因為好遠但係去。", "先至買咗飛為咗入去، 因為遠但係去。", "我哋要先買飛入去雖然，所以都去。"],
        explanationAr: "تأخذ الأسبقية الضرورية 先至 بعد الحدث الأول (買咗飛先至)، وتستعمل جملة الاستدراك 雖然...但係.",
      },
    },
    wishesConditionals: {
      summaryAr: "الشرط والتمني في الكانتونية: أداة الشرط **如果 / 假如 ... 就**، وبدائل الشرط الدقيق **只要 ... 就** (بشرط أن / ما دام)، **除非 ... 唔係嘅話** (ما لم ... وإلا)، والتعبير عن الندم الماضي بـ **早知 ... 就 ... 啦**!",
      formulas: [
        { labelAr: "الشرط اليومي المرن: 如果 + شرط ... 就 + جواب", pattern: "如果聽日唔落雨，我哋就去行山 (إن لم تمطر غداً، فسنذهب لتسلق الجبل — تتوسط 就 الجواب!)." },
        { labelAr: "الأسلوب الكانتوني الأصيل للندم على الماضي: '早知 ... 就 ... 啦!' (لو علمتُ باكراً!)", pattern: "早知今日會塞車，我就搭地鐵嚟啦! (لو علمتُ أن اليوم سيزدحم، لركبتُ المترو! — تعبير ذهبي كانتوني حيّ لـ counterfactual!)." },
        { labelAr: "التمني والرجاء (希望 / 但願 / 如果...就好啦!)", pattern: "如果我有假放就好啦! (كم سيكون رائعاً لو كان لدي إجازة!) · 祝你一路順風! (رحلة موفقة!)." },
      ],
      examples: [
        { target: "如果你早啲話我知，我就一定會幫你手安排妥當。", phonetic: "jyu4 gwo2 nei5 zou2 di1 waa6 ngo5 zi1", ar: "لو كنتَ أخبرتني أبكر قليلاً، لكنتُ بالتأكيد (就一定會) ساعدتك في الترتيب." },
        { target: "早知呢間鋪頭今日休息，我就唔使專登行過嚟啦！", phonetic: "zou2 zi1 ... zau6 m4 sai2", ar: "لو علمتُ مسبقاً (早知!) أن هذا المحل مغلق اليوم، لما تكبدتُ عناء (就唔使) المجيء خصيصاً!" },
        { target: "只要你肯努力練習，就一定可以講得一口流利嘅廣東話。", phonetic: "zi2 jiu3 ... zau6 jat1 ding6", ar: "بشرط أن / ما دمتَ مستعداً للتدرب باجتهاد (只要)، فبالتأكيد ستتحدث كانتونية بطلاقة." },
      ],
      wrong: {
        wrong: "早知我現在很有錢 (خلط 早知 المختص بندم الماضي الواضح مع رغبة خيالية حالية؛ للرغبة الحالية نستعمل 如果...就好啦!).",
        right: "如果我有錢就好啦！ / 早知我就唔買呢件衫啦！",
        whyAr: "تستعمل 早知 ('لو كنتُ أعلم مسبقاً') لندم وقع وانتهى في الماضي، بينما يستعمل التمني الحالم الحاضر إذا...就好啦.",
      },
      quiz: {
        promptAr: "اختر الجملة الكانتونية الأصيلة للتعبير عن الندم 'لو كنتُ أعلم أن الفيلم طويل هكذا، لما اشتريتُ فشاراً (爆谷) قليلاً':",
        correct: "早知套戲咁長，我就買大桶啲爆谷啦！",
        distractors: ["祝你套戲咁長，唔係嘅話買爆谷。", "只要套戲長，否則我早知買爆谷。", "雖然套戲長، 所以早知買爆谷嗎？"],
        explanationAr: "الندم الكانتوني السائد على قرار ماضٍ يُصاغ بـ 早知 ... 就 ... 啦.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "السمات المتقدمة في الكانتونية: أداة المبني للمجهول الأصيلة **畀 (bei2) + فاعل** (ممنوع حذف الفاعل! بل إذا كان مجهولاً نضع **畀人** = 'من قِبل أحدهم'!)، وأداة التركيز المزدوج **係...嘅** (تثبيت الزمن/الفاعل)، وحساسية **جزيئات النهاية (句末助詞)**!",
      formulas: [
        { labelAr: "القاعدة الذهبية للمبني للمجهول الكانتوني: 畀 + [الفاعل إلزامياً: 畀人 / 畀老闆] + الفعل!", pattern: "خطأ قاتل في الكانتونية: *我畀鬧咗 (لا يمكن أن تتلو 畀 الفعل مباشرةً دون فاعل!!) | الصحيح الإلزامي: 我畀老闆鬧咗 / 我畀人偷咗個銀包 (إذا لم يُعرف الفاعل يُملأ بكلمة 人 'شخص ما': 畀人!)." },
        { labelAr: "جزيئات النهاية الحاسمة للاتجاه النفسي (唔同嘅語氣助詞 تغير المعنى جذرياً!)", pattern: "囉 (lo1 — أمر بديهي واضح) · 喎 (wo3 — تفاجؤ أو نقل خبر من الغير: 原來係咁喎!) · 㗎 (gaa3 — تأكيد عام = 嘅+呀!) · 咋 (zaa3 — فقط/لا غير: 五蚊咋 = 5 دولارات فقط!)." },
        { labelAr: "تركيز الفاعل/الظرف بإطار '係 ... 嘅'", pattern: "佢係搭的士嚟嘅 (لقد جاء بسيارة الأجرة بالذات — 係...嘅 تحصر كيفية المجيء!)." },
      ],
      examples: [
        { target: "我架單車尋晚畀人偷咗，真係唔好彩呀！", phonetic: "ngo5 gaa3 daan1 ce1 ... bei2 jan4 tau1 zo2", ar: "دراجتي سُرقت الليلة الماضية (مبني للمجهول بذكر كلمة الفاعل العام 畀人 + 偷咗!)، يا لسوء الحظ!" },
        { target: "原來佢已經去咗外國讀書喎，我都唔知添！", phonetic: "jyun4 loi4 ... wo3", ar: "تبيّن أنه سافر للدراسة في الخارج (喎 لإظهار الدهشة والاكتشاف الجديد!)، لم أكن أعلم حتى (添!)." },
        { target: "呢度去機場只需半個鐘咋，好方便㗎。", phonetic: "bun3 go3 zung1 zaa3 ... gaa3", ar: "من هنا إلى المطار يستغرق نصف ساعة فقط (咋)، إنه مريح جداً (㗎 للإعلام الودود!)." },
      ],
      wrong: {
        wrong: "我個銀包畀偷咗 (ترك 畀 دون فاعل مثل 被 في الماندرين!). / 五十蚊㗎 (استعمال 㗎 عندما المقصود القلة 'فقط خمسون'؛ الصحيح 咋 zaa3!).",
        right: "我個銀包畀人偷咗。 / 五十蚊咋！",
        whyAr: "يُلزم نحو الكانتونية أن يلي أداة المجهول 畀 اسمٌ فاعل (إما شخص محدد كـ 畀阿媽، أو كلمة 人 عند المجهولية 畀人)؛ وتفيد الجزيئة النهائية 咋 القلة ('فقط').",
      },
      quiz: {
        promptAr: "اختر الجملة الكانتونية السليمة لعبارة 'ضُيّعت/أُكِلت التفاحة من قِبَل أحدهم (أُكلت)، ولم يتبقَّ سوى تفاحة واحدة فقط (咋)':",
        correct: "個蘋果畀人食咗，而家淨返一個咋！",
        distractors: ["個蘋果畀食咗، 而家淨返一個喎！", "個蘋果被食了، 淨返一個㗎！", "個蘋果食人咗، 淨返一個咩！"],
        explanationAr: "المبني للمجهول المجهول فاعله يجب أن يُشغَل بـ 畀人 (畀人食咗)، والتقليل ('واحدة فقط') يأخذ الجزيئة 咋.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "الابتكار الصرفي الكانتوني: **مكملات النتيجة والاحتمال (得/唔)**، والأفعال المكررة الخفيفة (**睇吓 / 行吓 / 傾吓** = قليلاً بلطف!)، واللواحق التوكيدية الكانتونية (**-親** = كلما/بأذى، **-埋** = بالمرة، **-翻** = عودةً)، والسوابق (**阿-** للأسماء الأليفة)!",
      formulas: [
        { labelAr: "التخفيف اللطيف والتقليل بإلحاق '吓 (haa5)' أو تكرار الصفة!", pattern: "睇吓 (ألقي نظرة قصيرة!) · 坐吓 (اجلس قليلاً!) · 傾吓偈 (تحدث قليلاً!) · 紅卜卜 / 白雪雪 (التصوير الشعري بصفات ثلاثية المقطع ABB!)." },
        { labelAr: "أدوات التصريف الدلالية خلف الجذر الفعلي (الكانتونية تفوّق الماندرين في هذه اللواحق!)", pattern: "-埋 (إضافة بالمرة: 帶埋 = أحضر معك أيضاً!) · -返 (استعادة/تحسن: 好返 = شُفي تماماً! · 買返 = اشترِ مجدداً!) · -親 (تعرض لضرر أو حدوث كذا كل مرة: 整親 = تأذى/جرح نفسه، 見親 = كلما رآه!)." },
        { labelAr: "سوابق الألفة العائلية والاحترام (阿 aa3 + اسم، مثل 阿哥، 阿媽، 阿陳)", pattern: "阿媽 (أمي) · 阿哥 (أخي الكبير) · 阿婆 (الجدة العجوز بود) · 阿Sir (الأستاذ/الضابط بود!)." },
      ],
      examples: [
        { target: "出街記得帶埋把遮呀，唔好整親自己呀！", phonetic: "daai3 maai4 baa2 ze1 ... zing2 can1", ar: "تذكّر عند الخروج أن تأخذ معك المظلة أيضاً (-埋!)، ولا تؤذِ نفسك (整-親 للضرر العرضي!)." },
        { target: "入嚟坐吓飲杯茶啦，等阿媽買完餸返嚟先。", phonetic: "co5 haa5 ... aa3 maa1", ar: "ادخل واجلس قليلاً (坐吓) لتشرب كوب شاي، ريثما تعود أمي (阿媽 بسابقة الألفة 阿!) من شراء البقالة." },
        { target: "佢病咗幾日，食咗藥之後終於好返晒喇！", phonetic: "hou2 faan1 saai3", ar: "مرض لبضعة أيام، وبعد تناول الدواء شُفي أخيراً تماماً (好-返-晒 = عاد جيداً بالكامل!)." },
      ],
      wrong: {
        wrong: "佢病好了回 (ترجمة آلية لفكرة الشفاء، الصواب الكانتوني اللصيق هو 好返!). / 請你坐坐 (ماندرين؛ الكانتونية الطبيعية 坐吓!).",
        right: "佢好返晒喇。 / 請入嚟坐吓。",
        whyAr: "تدمج الكانتونية لواحق فعلية فائقة الإيجاز بعد الفعل مباشرة لتحديد الاتجاه والاستعادة (-返)، والشمول التام (-埋، -晒)، والتلطف القصير (-吓).",
      },
      quiz: {
        promptAr: "اختر التركيب الصرفي الكانتوني الدقيق لـ: 1) اقرأ قليلاً بلطف (睇)، 2) خذ معك صديقك بالمرة (帶)، 3) تعافى وعاد بصحة جيدة (好):",
        correct: "睇吓 · 帶埋 · 好返",
        distractors: ["睇親 · 帶吓 · 好埋", "睇埋 · 帶返 · 好吓", "睇睇 · 帶咗 · 好親"],
        explanationAr: "تخفف -吓 الفعل لـ 'قليلاً' (睇吓)، وتضم -埋 الشمول 'أيضاً بالمرة' (帶埋)، وتعيد -返 الحالة إلى ما كانت عليه (好返).",
      },
    },
    punctuationMechanics: {
      summaryAr: "إملاء الكانتونية المعياري وتفريق المقاطع المكتوبة (**粵語書面語與口語規範** — وفق جدول اللسانيات بجامعة هونغ كونغ / **LSHK Jyutping** والقاموس المعياري الكانتوني): التفريق الإملائي الصارم بين **喺 (في)** مقابل **係 (يكون)**، **咗 (تمام)** مقابل **左 (يسار)**، **嘅 (ملكية)** مقابل **既 (الـ...إذ)**، وعلامات الترقيم الصينية الكاملة (**。 ، ？ ！ 「 」**)!",
      formulas: [
        { labelAr: "فخاخ الهجاء الكانتوني المتشابه نطقاً (口部偏旁 بـ 'فم 口' للأدوات والمحكية!)", pattern: "كل أدوات الاستفهام والضمائر واللواحق الكانتونية الأصيلة غالباً تزداد براديكال الفم '口' على اليسار تمييزاً عن الأصل المعجمي: 係 (يكون) vs 喺 (في، بـ 口!) | 咗 (علامة الماضي بـ 口!) vs 左 (يسار!) | 嘅 (ملكية بـ 口!) vs 既 (بالفعل!) | 嗰 (ذاك بـ 口!) vs 個 (مصنف!) | 啲 (قليل/جمع بـ 口!) | 唔 (لا/نفي بـ 口!)." },
        { labelAr: "نبرة الصوت الست في Jyutping وتحديد المعنى بالكامل عبر الرقم 1–6!", pattern: "詩 si1 (قصيدة - عالٍ مستوٍ) · 史 si2 (تاريخ - عالٍ صاعد) · 試 si3 (يجرب - متوسط مستوٍ) · 時 si4 (وقت - منخفض هابط) · 市 si5 (سوق - منخفض صاعد) · 事 si6 (عمل/شأن - منخفض مستوٍ)!" },
        { labelAr: "قواعد الترقيم الصيني/الهونغ كونغي التقليدي (الخط التراثي لا اللاتيني!)", pattern: "توضع النقطة الدائرية المجوفة (。) للختام، والفاصلة الكاملة (،)، وعلامات التعداد التمهيدية السلسة (、) بين الأسماء المعطوفة، وعلامتا الاقتباس المربعتان (「 」) في هونغ كونغ وتايوان!" },
      ],
      examples: [
        { target: "佢喺左邊嗰間舖頭買咗三個蘋果、兩條香蕉同埋一盒餅乾。", phonetic: "keoi5 hai2 zo2 bin1 go2 gaan1 ... maai5 zo2", ar: "اشترى (買咗 بـ 口!) في (喺 بـ 口!) ذاك (嗰 بـ 口!) الدكان على الجهة اليسرى (左 بلا 口!) ثلاث تفاحات وموزتين وبسكويتاً (لاحظ الفاصلة التعدادية 、 بين المشتريات وختم 。!)." },
        { target: "呢個係我嘅書包，嗰個先係你嘅，唔好拎錯喎！", phonetic: "ni1 go3 hai6 ngo5 ge3", ar: "هذه هي (係 بلا 口) حقيبتي (嘅 بـ 口)، وتلك (嗰 بـ 口) هي لك، لا (唔 بـ 口) تأخذها خطأ!" },
        { target: "老師話：「只要用心學習，成績一定會進步。」", phonetic: "lou5 si1 waa6", ar: "قال المعلم: «ما دمت تتعلم بإخلاص، فسيتحسن مستواك بالتأكيد.» (علامات التنصيص الكانتونية التقليدية 「 」 مع الترقيم الكامل!)." },
      ],
      wrong: {
        wrong: "佢系左邊個間舖頭買左蘋果. (استخدام 系 أو 係 في مكان 喺، وكتابة 左 بدل 咗، و 個 بدل 嗰، ونقطة لاتينية صغيرة بدل 。!).",
        right: "佢喺左邊嗰間舖頭買咗蘋果。",
        whyAr: "تتطلب الكتابة الكانتونية الدقيقة رسم راديكال الفم (口) في الأدوات النحوية والصرفية (喺، 咗، 嘅، 嗰، 唔، 啲، 咩) لتمييزها بصرياً عن نظائرها المتطابقة صوتياً (係، 左، 既، 個)، واستخدام الترقيم الكامل (。 ، 、 「 」).",
      },
      quiz: {
        promptAr: "اختر الجملة المكتوبة بالرسم الكانتوني والترقيم الصيني الهونغ كونغي السليم تماماً:",
        correct: "佢喺右邊嗰間書店買咗一本書、兩支筆，唔係左邊嗰間。",
        distractors: ["佢係右邊個間書店買左一本書, 兩支筆. 唔喺左邊個間.", "佢喺右邊個間書店買咗一本書、兩支筆، 唔喺左邊嗰間.", "佢系右邊嗰間書店買左一本書، 兩支筆، 不係左邊嗰間。"],
        explanationAr: "تفرّق الجملة الصحيحة بدقة بين 喺 (في) و 係 (يكون)، وبين 嗰 (ذاك) و 個 (واحد)، وبين 咗 (التمام) و 左 (اليسار)، وتستعمل الفاصلة التعدادية 、 وختام 。.",
      },
    },
  },
];

export const SE_ASIAN_CANTONESE_GRAMMAR_B: Record<string, GrammarRule[]> = Object.fromEntries(
  PACKS.map((pack) => [pack.lang, buildGrammarSupplements(pack)]),
);
