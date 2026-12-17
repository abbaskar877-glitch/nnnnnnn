import type { GrammarRule } from "../types";
import { buildGrammarSupplements, type GrammarSupplementPack } from "./builder";

const PACKS: GrammarSupplementPack[] = [
  {
    lang: "sw",
    nameAr: "السواحيلية",
    pronounMatrix: {
      summaryAr: "منظومة الضمائر السواحيلية في مستويين: **الضمائر المنفصلة الستة للتوكيد (`mimi, wewe, yeye, sisi, ninyi, wao`)**، و**سوابق الفاعل ومقحمات المفعول داخل الفعل نفسه (`ni-, u-, a-, tu-, m-, wa-` للفاعل، و `-ni-, -ku-, -m-/-mw-, -tu-, -wa-` للمفعول!)**، مع تطابق ضمائر الملكية حسب فئات الأسماء الـ 18 (`wangu/yangu/changu/vyangu`)!",
      formulas: [
        { labelAr: "خريطة الفاعل والمفعول المدمج داخل الفعل (الترتيب الحديدي: فاعل + زمن + مفعول + جذر!)", pattern: "Ninakupenda = ni (أنا) + na (الآن) + ku (أنتَ مفعول!) + penda (أحب)! | Ananisaidia = a (هو) + na + ni (أنا مفعول!) + saidia (يساعد) | للمفعول المفرد الغائب: -m- قبل صامت (ninampenda) و -mw- قبل متحرك (ninamwona)!" },
        { labelAr: "حذارِ من مطابقة الملكية ('-angu / -ako / -ake' لا تتغير جذورها بل تتغير بادئتها وفق فئة الاسم!!)", pattern: "M-WA (عاقل): mtoto wangu (طفلي) / watoto wangu | KI-VI (أشياء): kitabu changu (كتابي!) / vitabu vyangu (كتبي!) | N-N (منازل/أخبار): nyumba yangu (بيتي) / nyumba zangu (بيوتي!)." },
        { labelAr: "الضمير الانعكاسي (-ji- داخل موضع المفعول!) والذاتي (mwenyewe)", pattern: "Ninajifunza (أعلّم نفسي = أتعلم! لاحظ -ji- موضع المفعول!) · Mimi mwenyewe (أنا بنفسي) · Sisi wenyewe (نحن بأنفسنا)." },
      ],
      examples: [
        { target: "Mimi ninakupenda wewe sana, nawe unanisaidia katika kazi zangu zote.", phonetic: "/ˈmimi ninakuˈpenda ˈwewe/", ar: "أنا أحبك (ni-na-ku-penda) أنتَ كثيراً، وأنتَ تساعدني (u-na-ni-saidia) في كل أعمالي (kazi zangu — فئة N-N جمع تأخذ z-!)." },
        { target: "Kitabu changu kiko mezani, lakini vitabu vyake viko chumbani.", phonetic: "/kiˈtabu ˈtʃaŋɡu ... viˈtabu ˈvjake/", ar: "كتابي (ch-angu لفئة KI!) على الطاولة، لكن كتبه (vy-ake لفئة VI جمع!) في الغرفة." },
        { target: "Wanafunzi wanajifunza Kiswahili na wanasaidiana wao wenyewe.", phonetic: "/wanadʒiˈfunza ... wenˈjewe/", ar: "الطلاب يتعلّمون (-ji- انعكاس داخل الفعل!) السواحيلية ويتساعدون بأنفسهم (wenyew-e)." },
      ],
      wrong: {
        wrong: "Kitabu wangu / Vitabu changu (إهمال مطابقة بادئة ضمير الملكية مع فئة الاسم KI-VI؛ الصواب changu مع المفرد kitabu و vyangu مع الجمع vitabu!). / Nina-m-ona (يجب -mw- قبل الفعل المبدوء بمتحرك مثل ona: ninamwona!).",
        right: "kitabu changu · vitabu vyangu · ninamwona.",
        whyAr: "تخضع ضمائر الملكية والصفات في السواحيلية لنظام الفئات الاسمية (Noun Classes): فئة KI تأخذ ch- وجمعها VI يأخذ vy-، وفئة M-WA تأخذ w-؛ كما تتحول علامة المفعول الغائب -m- إلى -mw- قبل الأفعال المبدوءة بحرف علة.",
      },
      quiz: {
        promptAr: "اختر التركيب السواحيلي السليم لعبارة 'كراسيَّ (viti من kiti في فئة VI جمع) في الغرفة، وأنا أراه هو الآن (kuona)':",
        correct: "Viti vyangu viko chumbani, na mimi ninamwona.",
        distractors: ["Viti wangu iko chumbani, na ninamona.", "Viti changu ziko chumbani, na ninamuona.", "Viti yangu viko chumbani, na ninaaona."],
        explanationAr: "الجمع viti من فئة KI-VI يفرض بادئة الملكية vy- (vyangu) والفعل vi- (viko)، وضمير المفعول الغائب قبل ona يصبح -mw- (ninamwona).",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام السواحيلي فائق الوضوح والمرونة: **لا يُقلب الفاعل والفعل أبداً في سؤال (نعم/لا)** بل تُرفع النغمة أو تُضاف الأداة الاختيارية **Je,** في البداية؛ كما تُوضع أدوات الاستفهام (**nini, nani, wapi, lini, vipi, kwanini, ngapi**) غالباً في **نهاية الجملة مكان المسؤول عنه**!",
      formulas: [
        { labelAr: "القاعدة الفريدة لسؤال 'نعم/لا': النغمة أو بادئة 'Je,' في أول الجملة!", pattern: "Unasema Kiswahili? أو بإبراز مؤدب: Je, unasema Kiswahili? (هل تتكلم السواحيلية؟ — تبقى بنية SVO كما هي تماماً دون قلب!)." },
        { labelAr: "موضع أدوات الاستفهام (تأتي في مكان المفعول أو الظرف آخر الجملة أو بعد الفعل!)", pattern: "Unakwenda wapi? (إلى أين تذهب؟ — wapi في النهاية!) · Unaitwa nani? (ما اسمك؟ — حرفياً: تُدعى مَن!) · Utarudi lini? (متى ستعود؟) · Unafanya nini? (ماذا تفعل؟) · Bei gani? (كم السعر؟) · Kwa nini? (لماذا — الوحيدة التي تبدأ غالباً!)." },
        { labelAr: "تطابق 'كيف/كم' مع فئات الأسماء (-pi? و -ngapi?)", pattern: "Kitabu kipi? (أيُّ كتاب؟ — فئة KI!) · Mtu yupi? (أيُّ شخص؟) · Vitabu vingapi? (كم كتاباً؟ — فئة VI + -ngapi!) · Watu wangapi? (كم شخصاً؟)." },
      ],
      examples: [
        { target: "Je, unasoma vitabu vingapi kila mwezi, na unavinunua wapi?", phonetic: "/dʒe unaˈsoma viˈtabu viŋˈɡapi/", ar: "كم كتاباً (vi-ngapi مطابقة لفئة vitabu!) تقرأ كل شهر، وأين (wapi في النهاية!) تشتريها؟" },
        { target: "Samahani, jina lako ni nani na unatoka nchi gani?", phonetic: "/ˈdʒina ˈlako ni ˈnani ... ˈɡani/", ar: "عفواً، ما اسمُكَ (ni nani = مَن، وليس nini!) ومن أيّ بلدٍ (nchi gani) أنتَ قادم؟" },
        { target: "Kwa nini hukumwambia rafiki yako kwamba tutaondoka kesho?", phonetic: "/kwa ˈnini hukumwamˈbia/", ar: "لماذا (Kwa nini) لم تخبر صديقك بأننا سنغادر غداً؟" },
      ],
      wrong: {
        wrong: "Wapi unakwenda? / Nini unafanya? (نقل أدوات wapi و nini إلى مقدمة الجملة في الحوار السواحيلي الطبيعي؛ مكانها الطبيعي بعد الفعل!). / Jina lako ni nini? (للسؤال عن الاسم يُقال nani لا nini!).",
        right: "Unakwenda wapi? · Unafanya nini? · Jina lako ni nani?",
        whyAr: "تحافظ السواحيلية على موضع أدوات الاستفهام (wapi, nini, lini, nani) في مكان العنصر المسؤول عنه بعد الفعل؛ كما أن السؤال عن اسم الشخص يستخدم nani (مَن) لا nini (ماذا).",
      },
      quiz: {
        promptAr: "اختر الأسئلة السواحيلية الطبيعية السليمة لـ 'ما اسمك؟ أين تذهب؟ وكم شخصاً (watu) جاء؟':",
        correct: "Jina lako ni nani? Unakwenda wapi? Watu wangapi wamekuja?",
        distractors: ["Jina lako ni nini? Wapi unakwenda? Watu ngapi wamekuja?", "Je nani jina lako? Unakwenda gani? Watu vingapi wamekuja?", "Unaitwa nini? Unakwenda lini? Watu wangapi imekuja?"],
        explanationAr: "يسأل عن الاسم بـ nani، وتأتي wapi بعد الفعل (Unakwenda wapi?)، ويطابق محدد العدد -ngapi فئة البشر الجمع wa- (Watu wangapi wa-mekuja).",
      },
    },
    prepositionsMatrix: {
      summaryAr: "النظام المكاني العبقري في السواحيلية: اللاحقة المكانية **-ni** (`nyumbani, shuleni, mezani`) التي تحوّل أي اسم إلى ظرف مكان، مع **ثلاثية علامات الموقع والحيز الدقيق (`-po` للمكان المحدّد، `-ko` للمكان العام، `-mo` للداخل!)**، وحروف الجر التركيبية (**juu ya, chini ya, mbele ya, karibu na**)!",
      formulas: [
        { labelAr: "حذف حروف الجر باللاحقة '-ni' ثلاثية الدلالة (في / على / إلى — يحدّدها الفعل!)", pattern: "nyumba → nyumbani (في البيت / إلى البيت / من البيت حسب الفعل!) · shule → shuleni (في/إلى المدرسة) · meza → mezani (على الطاولة!) — ملاحظة: لا تُستعمل -ni مع أسماء المدن أو الدول ولا تأخذ حرف جرّ آخر مثل *katika nyumbani!" },
        { labelAr: "فعل التواجد المكاني الثلاثي: '-po / -ko / -mo' (للفاعل + علامة المكان — بدلاً من 'ni' في الأماكن!!)", pattern: "1) -ko (عام/واسع/أين؟): Kitabu kiko wapi? (أين الكتاب؟) · Niko Nairobi (أنا في نيروبي!). 2) -po (نقطة محددة قريبة): Niko? لا: Nipo hapa! (أنا هنا في هذه النقطة!). 3) -mo (في الداخل تماماً!): Chakula kimo jikoni (الطعام في داخل المطبخ!)." },
        { labelAr: "عبارات الموضع المزدوجة (يا -ya- مقابل نا -na-!)", pattern: "juu ya (فوق) · chini ya (تحت) · ndani ya (داخل) · nje ya (خارج) · mbele ya (أمام) · nyuma ya (خلف) | انتبه للثابتتين مع 'na': karibu na (قريب من — بـ na لا ya!) · mbali na (بعيد عن — بـ na لا ya!)." },
      ],
      examples: [
        { target: "Watoto wako shuleni, lakini mama yumo jikoni anapika chakula.", phonetic: "/waˈtoto ˈwako ʃuˈleni ... ˈjumo dʒiˈkoni/", ar: "الأطفال في المدرسة (wa-ko shule-ni)، أما الأم ففي داخل المطبخ (yu-mo jiko-ni — لاحظ تغير a إلى yu في a-mo → yumo!) تطبخ الطعام." },
        { target: "Kalamu iko juu ya meza, karibu na daftari langu jipya.", phonetic: "/ˈiko dʒuː ja ˈmeza kaˈribu na/", ar: "القلم موجود فوق الطاولة (juu ya)، قريباً من (karibu na — بـ na لا ya!) دفتري الجديد." },
        { target: "Tunasafiri kwa basi kutoka Mombasa hadi Nairobi asubuhi.", phonetic: "/kwa ˈbasi kuˈtoka ... ˈhadi/", ar: "نسافر بالحافلة (kwa للأداة/الوسيلة!) من مومباسا (kutoka) حتى نيروبي (hadi) صباحاً." },
      ],
      wrong: {
        wrong: "Kitabu ni mezani (استعمال ni بدل علامة المكان kiko/kipo في الجملة المكانية!). / katika nyumbani / katika Nairobi (جمع katika مع لاحقة -ni أو مع اسم علم مدينة؛ الصواب nyumbani فقط أو katika nyumba!). / karibu ya (تأخذ karibu و mbali حرف na لا ya!).",
        right: "Kitabu kiko mezani. · nyumbani (o katika nyumba) · Nairobi · karibu na.",
        whyAr: "لا يُستعمل رابط الكينونة الأساسي ni للدلالة على المكان أبداً، بل يلزم استعمال جذر التواجد المكاني المتطابق مع فئة الاسم (-ko / -po / -mo)؛ كما يمتنع جمع katika مع اللاحقة -ni وتأخذ karibu/mbali حرف na دائماً.",
      },
      quiz: {
        promptAr: "اختر الجملة السواحيلية السليمة التي تراعي قواعد المكان (-ko / -mo)، واللاحقة -ni، وحرف الجر مع karibu:",
        correct: "Maji yamo ndani ya chupa, na chupa iko mezani karibu na kikombe.",
        distractors: ["Maji ni ndani ya chupa, na chupa ni katika mezani karibu ya kikombe.", "Maji yako chupani, na chupa kiko kwa meza karibu ya kikombe.", "Maji iko ndani ya chupa, na chupa yamo mezani mbali ya kikombe."],
        explanationAr: "الماء (fئة MA غير المعدودة تأخذ ya-) داخل الزجاجة (yamo ndani ya)، والزجاجة (فئة N تأخذ i-) على الطاولة (iko mezani)، وقريب من يأخذ karibu na.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الصفات في السواحيلية تأتي **دائماً بعد الاسم الموصوف وتأخذ بادئة فئته (`mtoto mzuri / watoto wazuri / kitabu kizuri / vitabu vizuri`)**، بينما تبقى **الصفات المستعارة من العربية جامدة لا تتغير (`safi, bora, ghali, muhimu, rahisi`)**؛ وتُبنى المقارنة بـ **kuliko** والتفضيل بـ **kuliko zote / zaidi ya**!",
      formulas: [
        { labelAr: "التفريق الجوهري بين الصفات البانتوية المتغيرة والصفات العربية الثابتة!", pattern: "صفات متغيرة البادئة (-zuri, -kubwa, -dogo, -refu, -pya): mtu mkubwa / watu wakubwa · kitabu kipya / vitabu vipya | صفات عربية الأصل تبقى كما هي بلا أي بادئة!: kitabu safi / vitabu safi · bei ghali (غالي) · kazi muhimu · habari nzuri vs habari njema / bora (أفضل — جامد!)." },
        { labelAr: "بناء المقارنة ('أكثر من' بـ kuliko أو zaidi ya) والتفضيل المطلق ('-ote')", pattern: "Dar es Salaam ni kubwa kuliko Dodoma (دار السلام أكبر من دودوما — kuliko!) | Mlima Kilimanjaro ni mrefu kuliko milima yote Afrika (جبل كليمنجارو أطول من كل الجبال = الأطول!)." },
        { labelAr: "صياغة الظروف بحرف 'ki-' (على طريقة) و 'kwa' (بـ) والمضاعفة", pattern: "vizuri (جيداً — من فئة vi!) · haraka / kwa haraka (بسرعة) · polepole (ببطء — مضاعفة!) · kiswahili (على الطريقة السواحيلية) · sana (جداً — بعد الصفة/الفعل دائماً!) · mno (أكثر من اللازم!)." },
      ],
      examples: [
        { target: "Tulinunua vitabu vipya vizuri ambavyo ni ghali kidogo lakini ni muhimu sana.", phonetic: "/viˈtabu ˈvipja viˈzuri ... ˈɡali/", ar: "اشترينا كتباً جديدةً جميلة (vipya vizuri — تطابقان فئة VI!) وهي غالية قليلاً لكنها مهمّة جداً (ghali و muhimu جامدتان من أصل عربي!)." },
        { target: "Trenni hii ni ya kisasa na inaenda haraka kuliko basi lile kuukuu.", phonetic: "/hɑˈraka kuˈliko/", ar: "هذا القطار عصري ويسير أسرع (haraka kuliko) من تلك الحافلة القديمة." },
        { target: "Tafadhali sema polepole na kwa sauti kubwa ili sote tukuelewe vizuri.", phonetic: "/poleˈpole ... viˈzuri/", ar: "من فضلك تحدث ببطء (polepole) وبصوتٍ عالٍ (sauti kubwa) لكي نفهمك جميعاً جيداً (vizuri)." },
      ],
      wrong: {
        wrong: "kizuri kitabu (تقديم الصفة على الاسم؛ الصفة السواحيلية تأتي بعد الاسم!). / vitabu vighali / kazi mmuhimu (إضافة بادئات فئات البانتو إلى صفات عربية الأصل ثابتة مثل ghali و muhimu و safi!).",
        right: "kitabu kizuri · vitabu ghali · kazi muhimu.",
        whyAr: "تتبع الصفة السواحيلية الاسمَ الموصوف دائماً؛ وتأخذ الصفات البانتوية الأصيلة (-zuri, -pya, -kubwa) بادئة الفئة الاسمية، بينما تظل الصفات المستعارة من العربية (safi, ghali, rahisi, bora, muhimu) جامدة دون بادئة.",
      },
      quiz: {
        promptAr: "اختر العبارة السواحيلية الصحيحة لعبارة 'كراسيَّ الجديدة الجميلة (viti + -pya + -zuri) النظيفة (safi) أغلى من هذه':",
        correct: "Viti vyangu vipya vizuri safi ni ghali kuliko hivi.",
        distractors: ["Vipya vizuri viti vyangu visafi ni ghali kuliko hivi.", "Viti vyangu kipya kizuri safi ni vighali zaidi.", "Vyangu viti vipya mzuri visafi kuliko hivi."],
        explanationAr: "تتبع الصفات الاسم وتطابق جمع viti (فئة VI) في الصفات الأصيلة (vipya vizuri)، وتبقى الصفة العربية (safi, ghali) جامدة بلا بادئة، وتستعمل kuliko للمقارنة.",
      },
    },
    aspectPastHabits: {
      summaryAr: "النظام السواحيلي الكريستالي للدلالة الزمنية في قلب الفعل: **البادئات الزمنية الثابتة (`-na-` الحاضر، `-li-` الماضي، `-ta-` المستقبل، `-me-` التام المكتمل، `-ku-` الماضي المنفي، و `-ki-` للحال المستمر والشرط!)** مع لاحقة العادة الكلاسيكية العامة **`hu-`** (التي تسقط بادئة الفاعل تماماً!!) وصيغة العادة الماضية **`tulikuwa tukisoma`**!",
      formulas: [
        { labelAr: "المعجزة السواحيلية: البادئة 'hu-' للعادة العامة (تُسقط ضمير الفاعل تماماً!)", pattern: "Mimi husoma kila asubuhi (أنا أقرأ كل صباح عادةً — ممنوع *ninahusoma! تأتي hu- وحدها قبل الجذر بدون ni- وبدون -na-!) · Paka hupenda maziwa (القطط تحب الحليب عموماً!)." },
        { labelAr: "الفرق القاطع بين '-na-' (الآن/مستمر)، و '-me-' (حصل وانتهى وأثره باقٍ!)، و '-li-' (ماضٍ انتهى)", pattern: "Ninakula (آكلُ الآن) · Nimekula (قد أكلتُ بالفعل / أنا شبعان الآن — تام حاضر!) · Nilikula jana (أكلتُ أمس — ماضٍ تاريخي محدّد!)." },
        { labelAr: "العادة الماضية والماضي المستمر المركب: 'kuwa (-li-) + (فاعل + ki + جذر!)'", pattern: "Nilikuwa nikisoma uliponipigia simu (كنتُ أقرأُ حين اتصلتَ بي!) · Zamani tulikuwa tukienda kijijini kila likizo (في الماضي كنا نذهب للقرية كل عطلة — نفيها وشرطها بـ -ki- للحال المستمر!)." },
      ],
      examples: [
        { target: "Nilipokuwa mdogo, tulikuwa tukiogelea baharini kila wikendi na baba yangu.", phonetic: "/tulikuˈwa tukioɡeˈlea/", ar: "عندما كنتُ صغيراً (ni-li-po-kuwa)، كنا نسبحُ (عادة ماضية: tulikuwa tukiogelea!) في البحر كل عطلة نهاية أسبوع." },
        { target: "Jua huchomoza mashariki kila siku, na sasa limeshachomoza tayari.", phonetic: "/hutʃoˈmoza ... limeʃatʃoˈmoza/", ar: "تشرق الشمسُ (hu- للعادة الدائمة بلا ضمير فاعل!) من الشرق كل يوم، والآن قد أشرقتْ بالفعل (li-me-sha-chomoza!)." },
        { target: "Nimeishi Arusha kwa miaka mitano na bado ninaendelea kufanya kazi hapa.", phonetic: "/nimeˈiʃi ... ˈbado ninaendeˈlea/", ar: "لقد عشتُ (nimeishi — التام الممتد!) في أروشا منذ خمس سنوات وما زلتُ (bado) مستمراً في العمل هنا." },
      ],
      wrong: {
        wrong: "Mimi ninahusoma kila siku (جمع ضمير الفاعل أو الزمن -na- مع بادئة العادة hu-؛ الصواب husoma فقط!). / Sijakula bado no? — بل: Sikula؟ تنبيه: نفي -li- يقلب إلى -ku- مع بادئة النفي si/hu/ha: Sikula jana (لا *Silikula!).",
        right: "Mimi husoma kila siku. · Sikula jana. · Sijakula bado.",
        whyAr: "تستغني صيغة العادة المستمرة hu- في السواحيلية عن سابقة الفاعل والزمن تماماً؛ كما يتبدل علامة الماضي -li- عند النفي إلى -ku- (أو -ja- لـ 'لم يفعل بعد' مع bado!).",
      },
      quiz: {
        promptAr: "اختر التصريف السواحيلي الصحيح لمعنى: 1) الطيور تغرد كل صباح (عادة عامة hu-)، 2) لم أرَه أمس (ماضٍ منفي)، 3) لم يصل بعد (haja-):",
        correct: "Ndege huimba kila asubuhi, sikumwona jana, na hajafika bado.",
        distractors: ["Ndege wahuimba kila asubuhi, silimwona jana, na hamefika bado.", "Ndege wameimba kila siku, sikukuona jana, na hakufika bado.", "Ndege wanahuimba kila asubuhi, hapamwona jana, na hajafika."],
        explanationAr: "العادة العامة تأخذ hu- بلا ضمير (huimba)، والماضي المنفي يبدل -li- إلى -ku- (si-ku-mw-ona)، والتام المنفي 'لم ... بعد' يأخذ -ja- (ha-ja-fika bado).",
      },
    },
    quantifiersAgreement: {
      summaryAr: "القاعدة الدقيقة للعدد والمعدود ومطابقة الفعل في السواحيلية: **العدد يتبع الاسم دائماً ويأخذ بادئة فئة الاسم المعدود** (`watu watatu` / `vitabu vitatu`) في الأرقام 1–5 و8 (`-moja, -wili, -tatu, -nne, -tano, -nane`)، بينما **تبقى الأرقام 6، 7، 9، 10 والمئات جامدة (`sita, saba, tisa, kumi`)**!",
      formulas: [
        { labelAr: "التقسيم العجيب للأرقام في المطابقة: (1, 2, 3, 4, 5, 8 متغيرة!) مقابل (6, 7, 9, 10 جامدة بلا بادئة!)", pattern: "mtoto mmoja (طفل واحد) · watoto watatu (3 أطفال — wa-!) · vitabu vinne (4 كتب — vi-!) · viti vinane (8 كراسٍ — vi-!) | مقابل: watoto sita (6 أطفال — لا تقل *wasita!) · vitabu kumi (10 كتب — لا تقل *vikumi!) · vitabu saba / tisa!" },
        { labelAr: "الفروق الدقيقة في محددات الكمية (-ingi كثير، -chache قليل، -ote كل، kila كل مفرد)", pattern: "kila (تسبق الاسم المفرد دائماً!): kila mwanafunzi ana kitabu (كل طالب لديه كتاب — مفرد!) | -ote (تتبع الاسم الجمع وتأخذ بادئة الفئة!): wanafunzi wote (كل الطلاب)، vitabu vyote (كل الكتب) | -ingi / -chache: watu wengi (أناس كثيرون) · maji mengi (ماء كثير — m- + ingi = mengi!) · viti vichache (كراسٍ قليلة)." },
        { labelAr: "حذارِ من فئة N-N في الرقم 2 و 3 و 4 و 5!", pattern: "nyumba mbili (بيتان اثنان: n + wili → mbili!) · siku tatu / nne / tano (تخفف البادئة في فئة N-N!)." },
      ],
      examples: [
        { target: "Kila mwanafunzi alileta vitabu vitatu na kalamu mbili darasani.", phonetic: "/ˈkila mwanaˈfunzi ... viˈtatu ... ˈmbili/", ar: "أحضر كل طالب (kila + مفرد + فعل مفرد a-li-leta!) ثلاثة كتب (vitabu vi-tatu) وقلمين (kalamu mbili لفئة N-N!)." },
        { target: "Watu wengi walifika kwenye mkutano, lakini wachache tu walizungumza.", phonetic: "/ˈwatu ˈweŋɡi ... waˈtʃatʃe/", ar: "وصل أناس كثيرون (wa-tu we-ngi) إلى الاجتماع، ولكن قليلين فقط (wa-chache) تحدثوا." },
        { target: "Kuna wanafunzi saba na walimu wanane katika shule hii mpya.", phonetic: "/wanaˈfunzi ˈsaba ... waˈnane/", ar: "يوجد سبعة طلاب (saba جامد بلا wa-!) وثمانية معلمين (wa-nane يأخذ wa- لأنه 8!) في هذه المدرسة الجديدة." },
      ],
      wrong: {
        wrong: "watoto wasita / vitabu visaba (إلحاق بادئة الفئة بالأرقام الجامدة 6, 7, 9, 10؛ الصواب sita, saba, tisa, kumi بلا بادئة!). / Kila wanafunzi wana (تأخذ kila اسماً مفرداً وفعلاً مفرداً دائماً!).",
        right: "watoto sita · vitabu saba · kila mwanafunzi ana.",
        whyAr: "تطابق الأرقام السواحيلية (1–5 و 8 فقط) فئة الاسم المعدود، في حين تبقى (6 sita، 7 saba، 9 tisa، 10 kumi) جامدة دوماً؛ كما تفرض kila إفراد الاسم والفعل معاً.",
      },
      quiz: {
        promptAr: "طبّق قواعد مطابقة الأعداد والمحددات السواحيلية في الجملة: 'سبعة كتب، وأربعة كراسٍ (viti)، وكل طفل (kila mtoto)':",
        correct: "Vitabu saba, viti vinne, na kila mtoto ana kiti chake.",
        distractors: ["Vitabu visaba, viti nne, na kila watoto wana viti vyao.", "Vitabu saba, viti vinne, na wote mtoto ana kiti.", "Saba vitabu, viti nne, na kila mtoto wana kiti yake."],
        explanationAr: "الرقم 7 (saba) جامد بلا بادئة (vitabu saba)، والرقم 4 (-nne) يتغير لفئة VI (viti vinne)، وتلزم kila الاسم المفرد والفعل المفرد (kila mtoto ana).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "إثراء المعنى الفعلي بالامتدادات الاشتقاقية السواحيلية (**Vinyambulisho vya Vitenzi**) التي تحوّل الأفعال لتلازم مستفيديها أو آلاتها بلا حروف جر إضافية: **صيغة المنفعة Applicative (`-i- / -e-`)** ('لـِ/من أجل')، و**المبني للمجهول (`-w- / -lw- / -liw-`)** متبوعاً بـ **na** ('بواسطة')، وتلازم الأفعال والصفات الثابت (`kuamini katika`, `kuogopa`)!",
      formulas: [
        { labelAr: "تحويل الفعل ليحمل حرف الجر بداخله: لاحقة التعدية المنفعية (Kauli ya Kutendea: '-i- / -e-')!", pattern: "قانون التناغم الخماسي (من أشهر قوانين السواحيلية!): إذا احتوى الجذر على (a, i, u) أضف -i-! وإن احتوى على (e, o) أضف -e-!! مثال: kupika (يطبخ) → kupikia (يطبخ لِـ: Mama ananipikia chakula = أمي تطبخ لي الطعام!) | kusoma (يقرأ) → kusomea (يقرأ لِـ: Nilisomea mtoto = قرأتُ للطفل — يحتوي soma على o فأخذ -e-!). (وإذا انتهى بحرف علة مسبق مثل nunua تصير nunulia، zungumza → zungumzia!)." },
        { labelAr: "المبني للمجهول (Kauli ya Kutendwa: '-w- / -iw- / -ew-') وحرف الوكيل 'na'", pattern: "penda → pendwa (مُحَبّ) · fanya → fanywa (مُعمول) · nunua → nunuliwa (اُشتُرِيَ) · soma → somewa | Barua iliandikwa na Amina (كُتبت الرسالة بواسطة أمينة — na!)." },
        { labelAr: "التلازم المباشر المفاجئ مقابل حروف الجر (لطفاً انتبه لعدم وجود حرف جر حيث لا يلزم!)", pattern: "Ninakusubiri (أنتظرك — متعدٍّ مباشر بلا *kwa wewe!) · Ninaogopa giza (أخاف الظلام — مباشر!) · Ninapendezwa na muziki (معجب بـ: na!) · Ninategemea msaada wako (أعتمد على — مباشر!)." },
      ],
      examples: [
        { target: "Rafiki yangu alininunulia zawadi nzuri na aliniletea nyumbani jana.", phonetic: "/alininunuˈlia ... aliniˈletea/", ar: "اشترى لي صديقي (a-li-ni-nunul-i-a — لصالحي بـ -i-!) هدية جميلة وأحضرها لي (a-li-ni-let-e-a — أخذ -e- بسبب حرف e في leta!) للبيت أمس." },
        { target: "Chakula hiki kitamu kilipikwa na bibi kwa upendo mwingi.", phonetic: "/kiliˈpikwa na ˈbibi/", ar: "طُهيَ هذا الطعام اللذيذ (ki-li-pik-w-a — مجهول!) بواسطة جدتي (na bibi) بحبٍ كبير." },
        { target: "Tunamwamini mwalimu wetu na tunasubiri matokeo mazuri.", phonetic: "/tunamwaˈmini ... tunasuˈbiri/", ar: "نثق بـ معلمنا (متعدٍّ مباشر -mw-amini!) وننتظر (متعدٍّ مباشر!) نتائج جيدة." },
      ],
      wrong: {
        wrong: "Alinunua zawadi kwa mimi (التركيب الطبيعي والقياسي لنقل المنفعة هو لاحقة -i-/-e- مع مفعول مدمج: alininunulia!). / Alisomeia (عدم مراعاة توافق العلة: الفعل soma فيه o فيأخذ -e- لا -i-: alinisomea!). / Ninasubiri kwa wewe (فعل subiri يتعدى مباشرة: ninakusubiri!).",
        right: "alininunulia · alinisomea · ninakusubiri.",
        whyAr: "تدمج السواحيلية معنى 'من أجل شخص' داخل بنية الفعل نفسه بـ -i- (بعد جذر فيه a/i/u) أو -e- (بعد جذر فيه e/o)؛ كما أن أفعال subiri (ينتظر) و ogopa (يخاف) و amini (يثق) متعدية مباشرة بمفعول مدمج.",
      },
      quiz: {
        promptAr: "اختر الصيغ السواحيلية السليمة: 1) كتبَ لي رسالة (andika + من أجلي)، 2) أرسل لي طرداً (leta + من أجلي)، 3) أنتظرك (subiri):",
        correct: "aliniandikia barua · aliniletea kifurushi · ninakusubiri",
        distractors: ["aliniandikea barua · aliniletia kifurushi · ninasubiri kwa wewe", "aliandika kwa mimi · alileta mimi · ninakusubiria", "aliniandikwa barua · aliniletewa kifurushi · ninawasubiri wewe"],
        explanationAr: "يحتوي andika على a/i فيأخذ -i- (aliniandikia)، ويحتوي leta على e فيأخذ -e- (aliniletea)، ويتعدى subiri مباشرة بضمير المفعول -ku- (ninakusubiri).",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط السواحيلية للجمل المعقدة (السبب والنتيجة والغاية والاستدراك) بثنائية لافتة: الروابط المستقلة مثل **kwa sababu / kwa kuwa** (لأن)، **ili** (لكي)، **ingawa / ijapokuwa** (رغم أن)، مع توظيف **المضارع المنصوب (Subjunctive `-e`)** وجوباً بعد `ili`، و**سابقة الزمان `-po-`** داخل الفعل للربط الزمني!",
      formulas: [
        { labelAr: "حتمية الصيغة المنصوبة '-e' (Hali ya Kuomba / Subjunctive) بعد أداة الغاية 'ili' (إذا كان هناك فاعل!)", pattern: "Ninasoma kwa bidii ili nifaulu mtihani! (أدرس بجد لكي أنجح — لاحظ: سقطت -na- وتحولت -a إلى -e فقط: ni-faul-e? لا، الفعل العربي الأصل faulu ينتهي بـ u فيبقى nifaulu! أما الأفعال البانتوية فتتحول من -a إلى -e: ili niende / ili tusome / ili uelewe!!). ومع المصدر للفاعل الواحد يجوز ili + ku-: ili kufaulu." },
        { labelAr: "السبب والاستدراك المزدوج (kwa sababu / kwa kuwa للسبب، ingawa ... lakini/bado للاستدراك)", pattern: "Ingawa mvua ilinyesha sana, tulifika mkutanoni kwa wakati (رغم أن المطر هطل بغزارة، وصلنا للاجتماع في الوقت — لاحظ أحيانا حذف lakini بعد ingawa في الفصحى السواحيلية أو إبقاء bado!)." },
        { labelAr: "رابط 'عندما' المدمج داخل الفعل: '-po-' الزمني (مع -na- / -li- / -ta-)", pattern: "Nilipofika nyumbani (عندما وصلتُ للبيت: ni-li-po-fika!) · Utakaporudi (عندما ستعود: u-ta-ka-po-rudi — تدخل -ka- وجوباً بين -ta- و -po-!!)." },
      ],
      examples: [
        { target: "Ninatoka mapema ili niwahi treni ya asubuhi kabla haijaondoka.", phonetic: "/ˈili niˈwahi ... haidʒaonˈdoka/", ar: "أخرج باكراً لكي ألحق (ili + منصوب niwahi!) بقطار الصباح قبل أن يغادر." },
        { target: "Ingawa kazi ilikuwa ngumu sana, tuliimaliza kwa sababu tulishirikiana.", phonetic: "/iŋˈɡawa ˈkazi ... kwa saˈbabu/", ar: "على الرغم من أن (Ingawa) العمل كان شاقاً جداً، أنهيناه لأننا (kwa sababu) تعاونّا." },
        { target: "Utakapofika uwanja wa ndege, nipigie simu mara moja.", phonetic: "/utakapoˈfika ... nipiˈɡie/", ar: "عندما ستصل (u-ta-ka-po-fika — لاحظ إقحام -ka- مع المستقبل -ta-!) إلى المطار، اتصل بي فوراً." },
      ],
      wrong: {
        wrong: "ili ninaenda / ili nitaenda (إبقاء لاحقة الزمن -na- أو -ta- بعد ili عند التصريف الشخصي؛ الصواب إسقاط الزمن وقلب -a إلى -e: ili niende!). / Utapofika (إسقاط مقطع -ka- الإلزامي بين -ta- و -po-؛ الصواب Utakapofika!).",
        right: "ili niende (o ili kwenda) · Utakapofika.",
        whyAr: "يلزم في الغاية المصرّح بفاعلها بعد ili حذف علامة الزمن (-na-/-ta-) وتحويل آخر الفعل من -a إلى -e (الصيغة الإنشائية Subjunctive: ili tusome)؛ كما تتطلب اللاحقة النسبية/الزمانية -po- مع المستقبل -ta- إدخال المقطع -ka- (utakapofika).",
      },
      quiz: {
        promptAr: "اختر الجملة السواحيلية الصحيحة نحوياً لـ 'تحدث بوضوح لكي يفهموك (ili + wa + elewa)، وعندما ستعود (u + ta + po + rudi) أخبرني':",
        correct: "Sema waziwazi ili wakuelewe, na utakaporudi niambie.",
        distractors: ["Sema waziwazi ili wanakuelewa, na utaporudi niambie.", "Ingawa wakuelewe waziwazi, utapokuja rudi niambie.", "Sema waziwazi ili watakuelewa, na uliporudi kesho niambie."],
        explanationAr: "تأخذ الغاية بعد ili الصيغة الإنشائية دون علامة زمن مع قلب -a إلى -e (wakuelewe)، ويستلزم رابط المستقبل الزمني مع -po- مقطع -ka- (utakaporudi).",
      },
    },
    wishesConditionals: {
      summaryAr: "أحكام الشرط والتمني والندم في السواحيلية عبر ثنائية المقاطع الزمنية الساحرة داخل الفعل نفسه: **-ki-** للشرط الواقعي المحتمل ('إن/إذا')، و**-nge-** للشرط الافتراضي الحاضر ('لو الآن')، و**-ngali-** (أو **-nge-** أحياناً) للشرط الماضي غير الواقع والندم ('لو كان أمس!')!",
      formulas: [
        { labelAr: "مثلث الشرط السواحيلي المتصاعد داخل الفعل (بلا حاجة حتى لـ 'kama'، وإن جاز ذكرها!)", pattern: "1) واقعي محتمل (-ki- في الشرط، مستقبل -ta- في الجواب): Ukisoma kwa bidii, utafaulu! (إن تدرسْ بجد، ستنجح!). 2) افتراضي حاضر (-nge- في الشرط والجواب!): Kama ningekuwa na pesa, ningenunua nyumba (لو كان لديّ مال، لاشتريتُ بيتاً!). 3) ندم ماضٍ مستحيل (-ngali- في الاثنين!): Ningalijua mapema, nisingalifanya kosa hilo (لو كنتُ علمتُ باكراً، لما ارتكبتُ ذلك الخطأ!)." },
        { labelAr: "حذارِ من نفي الشرط السواحيلي: كيف ننفي '-ki-', '-nge-', '-ngali-'؟", pattern: "1) نفي -ki- يصبح -sipo-! (Usiposoma = إن لم تدرسْ — لا تقل *Hukisomi!). 2) نفي -nge- / -ngali- يدخل -si- بعد الفاعل!: Nisingeenda (لو لم أذهب!) · Nisingalijua (لو لم أعرف!)." },
        { labelAr: "أسلوب التمني والرغبة ('Laiti ningejua! / Natamani...')", pattern: "Laiti ningekuwa na wakati zaidi! (يا ليتني كان عندي وقت أكثر — أداة الندم والتمني الكلاسيكية Laiti + -nge-/-ngali-!)." },
      ],
      examples: [
        { target: "Kama ungelifika mapema jana, tungaliweza kuzungumza pamoja kabla hajaondoka.", phonetic: "/uŋɡaliˈfika ... tuŋɡaliˈweza/", ar: "لو كنتَ وصلتَ مبكراً أمس (-ngali-)، لاستطعنا التحدث معاً (-ngali-) قبل أن يغادر." },
        { target: "Usipowahi uwanja wa ndege mapema, utakosa safari yako ya asubuhi.", phonetic: "/usipoˈwahi ... utaˈkosa/", ar: "ما لم (نفي -ki- هو -sipo-!) تلحق بالمطار باكراً، ستفوّت رحلتك الصباحية." },
        { target: "Laiti ningejua Kiswahili kwa ufasaha zaidi, ningefanya kazi Zanzibar!", phonetic: "/ˈlaiti niŋɡeˈdʒua/", ar: "ليتني (Laiti) أعرفُ (-nge-) السواحيلية بطلاقة أكبر، لعملتُ (-nge-) في زنجبار!" },
      ],
      wrong: {
        wrong: "Kama hukisomi, hutafaulu (نفي الشرط -ki- بـ ha/hu غير سليم؛ نفي -ki- إجباري عبر -sipo-: usiposoma!). / Kama ningekuwa tajiri, nitanunua gari (خلط -nge- الافتراضية مع -ta- المستقبلية في الجواب؛ يجب التناغم -nge- في الشرط والجواب!).",
        right: "Usiposoma, hutafaulu. · Kama ningekuwa tajiri, ningenunua gari.",
        whyAr: "يتبدل المقطع الشرطي الواقعي -ki- عند النفي إلى -sipo-؛ وفي الشرط الافتراضي غير الواقعي تتطابق بادئتا جملة الشرط والجواب على -nge- (للحاضر) أو -ngali- (للماضي).",
      },
      quiz: {
        promptAr: "اختر الجملة السواحيلية السليمة التي تعبّر عن 'لو لم أكن متعباً أمس (نفي الشرط الماضي)، لذهبتُ معكم (المثبت الماضي)':",
        correct: "Nisingalikuwa mchovu jana, ningalienda pamoja nanyi.",
        distractors: ["Singalikuwa mchovu jana, nitaenda pamoja nanyi.", "Nisingekuwa mchovu jana, nilikwenda pamoja nanyi.", "Usipokuwa mchovu jana, ningekuja pamoja nanyi."],
        explanationAr: "الشرط غير الواقعي في الماضي ونفيه يتركبان من (ضمير الفاعل + -si- + -ngali-) في الجملة المنفية (Nisingalikuwa) و(ضمير + -ngali-) في الجواب (ningalienda).",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "التراكيب الأسلوبية الرفيعة في السواحيلية: **الموصول المدمج المذهل في الفعل (`-ye-`, `-o-`, `-cho-`, `-vyo-` بتطابق كامل مع الفئات الـ 18!)** أو بالموصول المستقل **`amba-`** (`ambaye, ambao, ambacho, ambavyo`)، وبناء أسلوب الارتباط النسبي والحصر والتركيز (**Ndiye / Ndicho / Ndiyo** = 'هو بالذات الذي!')!",
      formulas: [
        { labelAr: "حساب الوصل السواحيلي بطريقتين: مدمج داخل الفعل vs موصول 'amba-' (الأمر متطابق في الدقة!)", pattern: "1) مدمج (بعد الزمن مباشرة في المثبت -na-/-li-/-ta-ka-، وبـ -ye/-o في الممنوعات، ولا يدخل مع -me- أبداً!!): Kitabu kilichopotea (الكتاب الذي ضاع: ki-li-cho-potea!) · Watu wanaosoma (الناس الذين يقرؤون: wa-na-o-soma!). 2) أمّا مع -me- (التام) أو النفي الطويل فاستعمل 'amba-' وجوباً!: Kitabu ambacho kimepotea (لأن *-kimecho- غير موجود!)." },
        { labelAr: "أسلوب الإبراز والتأكيد المشدد: 'Ndi- + علامة الفئة!' ('إنه هو بالذات!')", pattern: "Mwalimu huyu ndiye aliyenisaidia! (هذا المعلم هو تحديداً مَن ساعدني — ndiye للغائب العاقل!) · Hiki ndicho kitabu ninachokitafuta! (هذا هو بالذات الكتاب الذي أبحث عنه — ndicho لفئة KI!)." },
        { labelAr: "صيغة الكل والإحاطة والحال الفعلية '-ki-' (بينما هو يفعل)", pattern: "Nilimwona akisoma gazetini (رأيتُه وهو يقرأ الجريدة — لاحظ a-ki-soma بمعنى 'وهو يفعل'!)." },
      ],
      examples: [
        { target: "Kitabu ambacho umekinunua leo ndicho ninachokitafuta tangu mwaka jana.", phonetic: "/amˈbatʃo umekinuˈnua ˈnditʃo/", ar: "الكتابُ الذي اشتريتَه اليوم (ambacho + -me- لأن -me- لا تقبل الدمج!) هو بالضبط ما أبحث عنه (ndicho + ni-na-cho-ki-tafuta!) منذ العام الماضي." },
        { target: "Mgeni aliyewasili asubuhi alikuta familia yote ikimsubiri uwanjani.", phonetic: "/alijewaˈsili ... ikimsuˈbiri/", ar: "الضيف الذي وصل (a-li-ye-wasili — -ye- للمفرد العاقل!) صباحاً وجد العائلة كلها في انتظاره (i-ki-m-subiri!)." },
        { target: "Wanafunzi wasiopenda kusoma mara nyingi hukabiliwa na matatizo mtihanini.", phonetic: "/wasiˈopenda/", ar: "الطلاب الذين لا يحبون (النفي الموصولي: wa-si-o-penda بلا علامة زمن!) القراءة يواجهون غالباً صعوبات في الامتحان." },
      ],
      wrong: {
        wrong: "Kitabu kimechopotea (إقحام علامة الموصول -cho- مع الزمن التام -me-؛ ممنوع في السواحيلية! مع -me- نستعمل ambacho kimepotea!). / Hiki ni ndicho (تكرار ni و ndicho معاً خطأ؛ تغني ndicho عن ni!).",
        right: "Kitabu ambacho kimepotea (o kilichopotea) · Hiki ndicho kitabu.",
        whyAr: "لا يقبل الزمن التام (-me-) أبداً دمج لاحقة الموصول (-cho-/-ye-/-o-) داخله؛ بل يجب في هذه الحالة نقل الموصولية إلى الحامل المستقل 'amba-' (مثل ambaye, ambacho, ambavyo) متبوعاً بالفعل التام.",
      },
      quiz: {
        promptAr: "اختر التركيب الموصولي والإبرازي السواحيلي السليم لعبارة 'الأطفال الذين قد وصلوا (فئة WA + زمن -me-) هم تحديداً الذين سيساعدوننا':",
        correct: "Watoto ambao wamefika ndio watakaotusaidia.",
        distractors: ["Watoto wameofika ndio watatusaidia.", "Watoto ambao waliofika ni ndio watusaidia.", "Watoto waliofika ambao ndiye watakaotusaidia."],
        explanationAr: "وجود الزمن التام (-me-: wamefika) يمنع دمج -o- في الفعل ويفرض استعمال ambao، والتوكيد للجمع العاقل هو ndio، والموصول المستقبلي المدمج هو wa-ta-ka-o-tu-saidia.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "العمق الصرفي للغة السواحيلية عبر نظام **تصريف الجذر بالبادئات الفئوية (`m-/wa-` للإنسان، `u-` للتجريد، `ki-` للغة والطريقة)** مع **الاشتقاق الفعلي الصرفي (`-ish-/-esh-` للتعدية والسببية، `-an-` للمشاركة، `-ik-/-ek-` للممكن/الحالة، و`-ji` لاسم الفاعل `-a → -ji`!)**!",
      formulas: [
        { labelAr: "حساب اشتقاق الأسماء الذكي من جذر واحد بالبادئات الفئوية واللاحقة '-ji'!", pattern: "من جذر 'soma' (اقرأ): msomaji (قارئ — م+جذر+جي!) / wasomaji (قُرّاء) · somo / masomo (درس/دروس!) · kusoma (القراءة مصدراً!) | من جذر 'andika' (اكتب): mwandishi (كاتب!) / waandishi (كُتّاب) · uandishi (مهنة/فن الكتابة — بادئة u- للتجريد!). | ومن صفات مثل 'zuri': uzuri (الجمال!) · safi → usafi (النظافة!)." },
        { labelAr: "توليد أفعال جديدة من جذر واحد بالاشتقاق الفعلي (Mnyambuliko)!", pattern: "1) سببية '-ish-/-esh-' ('يجعله يفعل'): soma → somesha (علّمْ/درّسْ!) · andika → andikisha (سجِّل!). 2) مشاركة '-an-' ('بعضهم البعض'): penda → pendana (يتحابون!) · saidia → saidiana (يتعاونون!). 3) حالة وإمكانية '-ik-/-ek-': soma → someka (مقروء/يُقرأ!) · vunja → vunjika (انكسر/قابل للكسر!)." },
        { labelAr: "الأسماء المركبة الموصوفة بـ 'mwenye / wenye' (صاحب/ذو)", pattern: "mwenye akili (عاقل/ذو عقل) · wenye nguvu (أقوياء) · mwenyeji (مضيف/ابن البلد)." },
      ],
      examples: [
        { target: "Waandishi wenye uzoefu wanaweza kuelezea mawazo yao kwa uwazi na usafi wa lugha.", phonetic: "/waːnˈdiʃi ... uˈwazi na uˈsafi/", ar: "يستطيع الكُتّاب (wa-andik-shi) ذوو الخبرة (wenye uzoefu) التعبير عن أفكارهم بوضوح (u-wazi) ونقاءٍ (u-safi — بادئة التجريد u-!) في اللغة." },
        { target: "Darasa linasomeka kwa urahisi na wanafunzi wanasaidiana katika mazoezi.", phonetic: "/linasoˈmeka ... wanasaidiˈana/", ar: "الدرس سهل القراءة/يُقرأ بسهولة (lina-som-ek-a!) والطلاب يتعاونون فيما بينهم (wana-saidi-an-a!) في التمارين." },
        { target: "Kioo kilivunjika ghafla, hivyo fundi anajaribu kukirekebisha.", phonetic: "/kilivunˈdʒika ... kukirekeˈbiʃa/", ar: "انكسر الزجاج (ki-li-vunj-ik-a — انكسار تلقائي/حالة!) فجأة، لذلك يحاول الفني إصلاحه (تعدية rekeb-ish-a!)." },
      ],
      wrong: {
        wrong: "vunjwa ghafla bila mtendaji (استعمال المجهول -wa عندما لا يكون هناك فاعل قاصد بل حصل الكسر تلقائياً؛ للأخير تُستعمل حالة المطاوعة/الإمكانية -ik-/-ek-: kilivunjika!). / mwandikaji (الصيغة الشائعة والأصيلة من andika هي mwandishi لا *mwandikaji!).",
        right: "Kikombe kilivunjika. · mwandishi / waandishi.",
        whyAr: "تفرّق السواحيلية بدقة بين المجهول الذي يفترض فاعلاً (-w-: kilivunjwa na mtoto = كُسِرَ من قِبل الطفل) وبين حالة الكسر التلقائي أو القابلية (-ik-/-ek-: kilivunjika = انكسرَ)، كما تُشتق المجرّدات والصفات المعنوية ببادئة u- (uzuri, uhuru, usafi).",
      },
      quiz: {
        promptAr: "اختر المشتقات السواحيلية القياسية السليمة: 1) الحرية (من huru)، 2) يُقرأ بسهولة/مقروء (soma + حالة)، 3) يتعاونون (saidia + مشاركة):",
        correct: "uhuru · someka · saidiana",
        distractors: ["kihuru · somesha · saidiwa", "mahuru · somwa · saidika", "mhuru · somia · saidisha"],
        explanationAr: "تبني بادئة u- الاسم المجرد (uhuru)، وتصنع -ek- بعد حرف o صفة الإمكانية والحالة (someka)، وتصنع -an- فعل المشاركة المتبادلة (saidiana).",
      },
    },
    punctuationMechanics: {
      summaryAr: "الإملاء القياسي والتنغيم والترقيم في السواحيلية المعيارية (**Kiswahili Sanifu**): القاعدة الصارمة بأن **كل حرف علة يُنطق مستقلاً دون إدغام (`ki-a`, `na-o`, `m-w-e-u-p-e`)**، وحساب **التنغيم الثابت على المقطع قبل الأخير دائماً**، وكتابة المركبات الشرطية والفعلية كـ **كلمة واحدة متصلة** مقابل فصل **التعبير بالوسيلة `kwa` والإضافة `wa/ya/cha/za`**!",
      formulas: [
        { labelAr: "حساب الكلمة الواحدة المتصلة في الفعل مقابل الفصل في الإضافة 'a' (لا تحول الفعل لمقاطع منفصلة!)", pattern: "الفعل بكامل ضمائره وأزمنته ومفعولاته وموصوولاته يُكتب كلمة واحدة متصلة دائماً: hatutakuonana (لن نلتقي بعد اليوم) · walichotuambia (ما أخبرونا به) | بينما رابط الإضافة (wa, ya, la, cha, za) والوسيلة (kwa) وأداة التواجد (ni) تُكتب كلمات مستقلة منفصلة!" },
        { labelAr: "قاعدة الحرف المكرر والأنفي المقطعي في الإملاء: `ng'` (أنفي طبقي /ŋ/) مقابل `ng` (/ŋɡ/)!", pattern: "تختلف الكتابة والنطق كلياً بالفاصلة العليا بعد ng!: ng'ombe (/ˈŋombe/ = بقرة) و ng'ambo (الضفة الأخرى) vs ngoja (/ˈŋɡodʒa/ = انتظر!) و nguvu (قوة!). سقوط الفاصلة من ng' يفسد المعنى والنطق في المعجم السواحيلي!" },
        { labelAr: "كتابة الميم الساكنة كمقطع نغمي مستقل (Syllabic M-) مثل 'mtu, mti, mji' وتأثيرها على الترقيم الشعري والنثري", pattern: "M-tu = مقطعا نطق (M + tu) لذلك يقع النبر على الـ m قبل الأخيرة: /ˈm̩tu/! وكذلك في الترقيم: تسبق 'kwamba / kuwa' (أنَّ) أو تُفصل العبارات المعترضة بفاصلة واضحة، ولا تُوضع فاصلة بعد 'Je' أحياناً أو تُوضع ('Je, ...?' — المعيار الحديث يفضل الفاصلة بعد Je!)." },
      ],
      examples: [
        { target: "Je, unajua kuwa ng'ombe wa mjomba wangu walikuwa malishoni ng'ambo ya mto?", phonetic: "/dʒe unaˈdʒua ˈkuwa ˈŋombe ... ˈŋambo/", ar: "هل تعلم أن أبقار (ng'ombe بعلامة ng' الطبقية!) عمي كانت في المرعى على الضفة الأخرى (ng'ambo!) من النهر؟ (مع وضع الفاصلة بعد Je!)." },
        { target: "Waliotupa msaada huo hawatasahaulika kamwe na jamii yetu.", phonetic: "/walioˈtupa ... hawatasahauˈlika/", ar: "أولئك الذين قدّموا لنا ذلك العون (كلمة فعلية واحدة متصلة: wa-li-o-tu-pa!) لن يُنسَوا (ha-wa-ta-sahaulika!) أبداً من مجتمعنا." },
        { target: "Tulitembea kwa miguu kutoka nyumba ya mwalimu hadi kituo cha basi.", phonetic: "/kwa miˈɡuː ... ˈnjumba ja/", ar: "مشينا على الأقدام (kwa منفصلة!) من بيت المعلم (ya منفصلة!) حتى محطة الحافلات (cha منفصلة!)." },
      ],
      wrong: {
        wrong: "ngombe / ngambo (إسقاط الفاصلة العليا من ng' في الكلمات الأنفية مثل ng'ombe و ng'ambo و kung'aa!). / wa li o tu pa (تقطيع الفعل السواحيلي المتصل إلى مقاطع متفرقة!). / chakitabu (إلصاق أداة الإضافة cha بالاسم التالي!).",
        right: "ng'ombe · ng'ambo · waliotupa · kituo cha basi.",
        whyAr: "تلتزم السواحيلية القياسية إثبات الفاصلة العليا في الصامت الأنفي المزدوج ng' (/ŋ/) لتمييزه عن ng (/ŋɡ/)؛ ودمج جميع سوابق الفعل ولواحقه في كلمة واحدة متصلة، مقابل فصل حروف الجر والربط الإضافي (cha, ya, wa, kwa).",
      },
      quiz: {
        promptAr: "اختر الجملة السواحيلية الملتزمة بالإملاء القياسي (اتصال الفعل المركب، وفصل الإضافة والوسيلة، وكتابة ng' الصحيحة):",
        correct: "Je, walichotuambia ni kweli kuhusu ng'ombe wa jirani yetu?",
        distractors: ["Je walicho tuambia nikweli kuhusu ngombe wajirani yetu?", "Je, wa licho tuambia ni kweli kuhusu ngombe wa jirani yetu?", "Je, walichotuambia nikweli kuhusu ng'ombe wajirani yetu?"],
        explanationAr: "تتبع Je فاصلة واضحة، ويُكتب الفعل بكل سوابقِه وموصوولاته متصلاً (walichotuambia)، وتُفصل ni و wa، وتُثبت الفاصلة العليا في ng'ombe.",
      },
    },
  },
  {
    lang: "zu",
    nameAr: "الزولوية",
    pronounMatrix: {
      summaryAr: "الضمائر الزولوية (Isizulu) ببنيتها البانتوية الغنية: **الضمائر المنفصلة المطلقة (`mina, wena, yena, thina, nina, bona`)**، وسوابق الفاعل ومقحمات المفعول داخل الفعل (`ngi-, u-, u-/a-, si-, ni-, ba-` للفاعل، و `-ngi-, -ku-, -m-, -si-, -ni-, -ba-` للمفعول)، مع قواعد الملكية الفائقة الحساسية لإدغام الصوت (`wa- + i- → we-`, `ya- + u- → yo-`!!).",
      formulas: [
        { labelAr: "الضمائر المطلقة (Izabizwana zoqobo — للتوكيد لا للربط الوجوبي!) وسوابق الفاعل والمفعول", pattern: "Ngiyakuthanda = ngi (أنا) + ya + ku (أنتَ مفعول!) + thanda (أحب)! | Uyangisiza = u (أنتَ/هو!) + ya + ngi (أنا مفعول!) + siza | لاحظ نغمة u- (منخفضة للمخاطب 'أنتَ'، وعالية للغائب 'هو'؛ ومع المفعول والجمع تصير سابقة الغائب -m- مثل Ngiyamsiza!)." },
        { labelAr: "الاندماج الصوتي الإجباري في الملكية (Possessive Concord + المالك بدون بادئة a/u/i على حالها!)", pattern: "a + i → e! · a + u → o! · a + a → a! مثال: umfana (ولد، فئة 1) + wami (لي) = umfana wami | لكن مع اسم مالك يبدأ بحرف علة أولي: incwadi (كتاب) + ya + umfana (كتاب الولد) → incwadi yomfana (a+u→o!) · indlu yenkosi (بيت الملك ← ya + inkosi: a+i→e!!)." },
        { labelAr: "الضمير الانعكاسي '-zi-' وضمير الذات '-dwa / ngokw-'", pattern: "Ngiyazifundisa (أعلّم نفسي — -zi- في موضع المفعول!) · Mina ngedwa (أنا وحدي!) · Ngokwami (بنفسي/شخصياً)." },
      ],
      examples: [
        { target: "Mina ngiyakusiza wena namhlanje, nawe uzongisiza kusasa.", phonetic: "/ˈmina ŋɡijakuˈsiːza ˈwena/", ar: "أنا أساعدك (ngi-ya-ku-siza) أنتَ اليوم، وأنتَ ستساعدني (u-zo-ngi-siza) غداً." },
        { target: "Incwadi yomfundi isetafuleni, kodwa izincwadi zothisha zisekhabetheni.", phonetic: "/inˈtʃʼwaːdi jomˈfundi ... zotʰiˈʃa/", ar: "كتاب الطالب (ya + umfundi → yomfundi بالدمج a+u→o!) على الطاولة، أما كتب المعلم (za + uthisha → zothisha!) ففي الخزانة." },
        { target: "Abafundi bazifundisa bona ngokwabo futhi bayazisiza.", phonetic: "/bazifunˈdiːsa ˈbona ŋɡoˈkwabo/", ar: "الطلاب يعلّمون أنفسهم (-zi- انعكاس!) بأنفسهم (ngokwabo) ويساعدون أنفسهم." },
      ],
      wrong: {
        wrong: "incwadi ya umfundi / indlu ya inkosi (إبقاء a و u/i منفصلتين في الإضافة والملكية؛ يجب الإدغام الصوتي الحديدي a+u→o و a+i→e: yomfundi و yenkosi!). / Ngiyamubona دائماً؟ الأصح Ngiyambona (تسقط u من -mu- إلا في جذور أحادية المقطع أو للتمييز، والغالب -m-!).",
        right: "incwadi yomfundi · indlu yenkosi · Ngiyambona.",
        whyAr: "يفرض قانون اندماج الحروف الصائتة في الزولوية تحوّل (a+u إلى o) و(a+i إلى e) عند اتصال أداة الملكية بالبادئة الأولية للاسم المالك (yomfundi, yenkosi)، كما يدل المقطع -zi- داخل الفعل على الانعكاس.",
      },
      quiz: {
        promptAr: "طبّق قانون اندماج الصوائت والانعكاس الزولوي في عبارات: 'بيت الطفل (indlu + ya + umntwana)، كتاب المعلمة (incwadi + ya + inkosikazi)، وأنا أساعد نفسي':",
        correct: "indlu yomntwana · incwadi yenkosikazi · ngiyazisiza",
        distractors: ["indlu ya umntwana · incwadi ya inkosikazi · ngiyamzisiza", "indlu yumntwana · incwadi yinkosikazi · ngizingisiza", "indlu womntwana · incwadi zenkosikazi · ngisizazona"],
        explanationAr: "يتحول ya + umntwana إلى yomntwana (a+u→o)، و ya + inkosikazi إلى yenkosikazi (a+i→e)، ويعبر -zi- في الفعل عن الانعكاس (ngiyazisiza).",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام الزولوي وتنغيمه المميز: سؤال (نعم/لا) بأداة التصديق البادئة **Ingabe** أو اللاحقة **na?** في نهاية الجملة دون تغيير ترتيب الفاعل والفعل، ووضع أدوات الاستفهام (**bani, -ni, kuphi, nini, kanjani, -ngaki**) في موضع العنصر المستهدف مع **إلزام الصيغة المتصلة (Conjoint بدون `-ya-`!)** قبل أداة الاستفهام!!",
      formulas: [
        { labelAr: "القاعدة الزولوية الذهبية الخطيرة: تسقط '-ya-' وجوباً عند السؤال بأداة استفهام بعد الفعل!!", pattern: "جواب عادي في النهاية: Ngiyahamba (أذهب — هنا -ya- واجبة!). سؤال: Uyaphi? (إلى أين تذهب؟ — u-ya-phi هنا من الجذر ya! أما مع hamba: Uhamba nini? = متى تذهب؟ — ممنوع *Uyahamba nini?! وUfuna-ni? = ماذا تريد؟ — ممنوع *Uyafunani?!)." },
        { labelAr: "أدوات الاستفهام الأساسية (لصق -ni و -phi بالفعل!)", pattern: "-ni? (ماذا — تلصق بنهاية الفعل: Wenzani? / Ufunani?!) · Ubani? / Obani? (مَن للفاعل والمفعول!) · Kuphi / -phi? (أين: Uhlalaphi? أين تسكن؟!) · Nini? (متى) · Kanjani? (كيف) · Ngani? (لماذا / بماذا) · -ngaki? (كم: abantu abangaki?)." },
        { labelAr: "سؤال 'نعم/لا' باللاحقة 'na?' أو البادئة 'Ingabe'", pattern: "Uyalazi iGoli na? (أتعرف جوهانسبرغ؟) · Ingabe uzofika kusasa? (هل سيصل غداً؟)." },
      ],
      examples: [
        { target: "Uhlalaphi manje, futhi ufunda ini esikoleni sakho?", phonetic: "/uɬalaːˈpʰi ˈmandʒe ... uˈfunda ˈini/", ar: "أين تسكن الآن (Uhlala-phi — بدون -ya- لأن -phi بعدها!)، وماذا تدرس (ufunda ini — بدون -ya-!) في مدرستك؟" },
        { target: "Ingabe nizohamba nini ukuya eThekwini, futhi nihamba nobani?", phonetic: "/iŋˈɡaːbe ... ukuˈja etʰeˈkwiːni/", ar: "متى ستسافرون (ni-zo-hamba nini) للذهاب إلى ديربان (eThekwini)، ومع مَن (nobani = na + ubani!) تسافرون؟" },
        { target: "Kukhona abafundi abangaki ekilasini namhlanje?", phonetic: "/abaˈfundi abaŋˈɡaːki/", ar: "كم طالباً (aba-ngaki مطابق لفئة الجمع العاقل aba-!) يوجد في الصف اليوم؟" },
      ],
      wrong: {
        wrong: "Uyahambaphi? / Uyafunani? / Uyasifunda nini? (إبقاء المقطع المنفصل -ya- في المضارع عندما يتبع الفعل بأداة استفهام أو مفعول/ظرف متصل!).",
        right: "Uhambaphi? (o Uyaphi?) · Ufunani? · Usifunda nini?",
        whyAr: "يُستعمل المقطع -ya- في المضارع الزولوي فقط حين يكون الفعل آخر ما في الكلام أو قبل مفعول مضمّن (Disjoint)؛ أما عند تبعه بأداة استفهام (-phi, -ni, nini, kanjani) أو بمفعول به صريح فيجب إسقاط -ya- واستعمال الصيغة المتصلة (Conjoint).",
      },
      quiz: {
        promptAr: "اختر الأسئلة الزولوية السليمة التي تحذف -ya- عند اللزوم وتطابق الأدوات: 'أين تسكن؟ ماذا تريد؟ ومع مَن تتحدث؟':",
        correct: "Uhlalaphi? Ufunani? Ukhuluma nobani?",
        distractors: ["Uyahlalaphi? Uyafunani? Uyakhuluma nabani?", "Uhlala kuphi na? Ufunani ya? Ukhuluma kubani?", "Uya uhlalaphi? Uya funa ini? Ukhuluma ubani?"],
        explanationAr: "عند تبع الفعل بأدوات الاستفهام (-phi, -ni, nobani) تسقط -ya- تماماً (Uhlalaphi, Ufunani, Ukhuluma nobani = na+ubani).",
      },
    },
    prepositionsMatrix: {
      summaryAr: "الحالات المكانية والأداتية في الزولوية عبر **محيط الموقع المزدوج `e-...-ini` (بدل حروف الجر 'في / على / إلى / من'!!)**، وقواعد **تحوّل الصوائت والصوامت عند لحوق `-ini`** (مثل `indlu → endlini`, `ikhaya → ekhaya`, `umfula → emfuleni`)، وأداة الجر الإجبارية **`kwa-`** للمكان لدى الأشخاص!",
      formulas: [
        { labelAr: "معجزة المحيط المكاني 'e-...-ini' وتحويل البادئة والحرف الأخير!", pattern: "تسقط البادئة الأولية للاسم وتُوضع 'e-' مكانها (أو 'o-' لأسماء الفئة 11 u-/o-!)، وتتصل '-ini' بالنهاية مع تغير الصوت الأخير: a+i→e، e+i→e، i+i→i، o+i→we، u+i→wi! أمثلة: isikole → esikoleni (في/إلى المدرسة) · umfula → emfuleni (في/إلى النهر: a→e!) · intaba → entabeni (في الجبل!) · لكن مع أسماء مثل ekhaya (في البيت — من ikhaya، تسقط -ini في 10 كلمات شهيرة مثل ekhaya, emnyango, ebusuku!)." },
        { labelAr: "حالة التوكيد بالـ 'l-' أو الحرف الرابط '-s-' بعد أفعال أو مع الضمائر (`ngisekhaya` = أنا في البيت!)", pattern: "مهم جداً: لا تبدأ الأماكن بحرف 'e-' مباشرة بعد بادئة الفاعل بل يُقحم حرف '-s-' للوقاية!! ngi + e-khaya = ngi-s-ekhaya (أنا في البيت! لا *ngiekhaya!) · u-s-esikoleni (هو في المدرسة!)." },
        { labelAr: "حروف الجر المستقلة المسبوقة بـ 'ku-' أو 'kwa-' وأدوات الموضع", pattern: "kuthisha (إلى/عند المعلم — ku- بدل e-...-ini مع البشر!!) · kwaGogo (عند بيت الجدة — kwa-!) · phezu kwetafula (فوق الطاولة) · phansi kwesihlalo (تحت الكرسي) · ngaphambi kwesikole (أمام المدرسة) · eduze kwaso / eduze ne- (قريب من: eduze kwethu أو eduze nesikole!)." },
      ],
      examples: [
        { target: "Umfana usekhaya manje, kodwa udadewabo usafunda esikoleni esedolobheni.", phonetic: "/useˈkʰaːja ... esikoˈleni esedoloˈbʰeni/", ar: "الولد في البيت الآن (u-s-ekhaya بحرف الوقاية s!)، أما أخته فما زالت تدرس في المدرسة التي في المدينة (esikoleni esedolobheni)." },
        { target: "Ibhuku liphezu kwetafula, kanti isikhwama siphansi kwesihlalo.", phonetic: "/lipʰeˈzu kwetaːˈfula/", ar: "الكتاب فوق الطاولة (phezu kwa + itafula = kwetafula)، بينما الحقيبة تحت الكرسي (phansi kwesihlalo)." },
        { target: "Ngizoya kudokotela ekuseni, bese ngidlula kwaMalume ntambama.", phonetic: "/kudokoˈteːla ... kwamaluˈme/", ar: "سأذهب إلى الطبيب (ku-dokotela للبشر لا *edokoteleni!) صباحاً، ثم أمرُّ ببيت خالي (kwaMalume!) مساءً." },
      ],
      wrong: {
        wrong: "Ngi-ekhaya (نسيان حرف الوقاية -s- قبل الموقع e-...؛ الصواب ngisekhaya!). / edokoteleni (استعمال المحيط المكاني للأسماء البشرية؛ مع البشر والعاقل نلزم ku- مثل kudokotela أو kwa- مثل kwaMalume!).",
        right: "Ngisekhaya · kudokotela · kwaMalume · esikoleni.",
        whyAr: "يتكوّن ظرف المكان لغير العاقل بالمحيط (e-...-ini) مع إدغام الصائت الأخير (a→e، o→we، u→wi)، وتُقحم -s- بين سابقة الفاعل والمكان المبدوء بـ e- (ngisekhaya)؛ بينما تأخذ الأسماء العاقلة السابقة ku- أو kwa-.",
      },
      quiz: {
        promptAr: "طبّق قواعد المحيط المكاني والوقاية على العبارات التالية: 'أنا في المدرسة (ngi + isikole)، وهو في المدينة (u + idolobha)، وأنا ذاهب إلى المعلم (uthisha)':",
        correct: "Ngisesikoleni, yena usedolobheni, nami ngiya kuthisha.",
        distractors: ["Ngiekhaya isikole, yena uedolobha, ngiya ethisheni.", "Ngisikoleni, yena udolobheni, ngiya kuthisheni.", "Ngisesikoleni, yena usekhaya idolobha, ngiya kwathisha."],
        explanationAr: "يتصل ضمير الفاعل بـ e-...-ini عبر حرف الوقاية -s- (ngi-s-esikoleni، u-s-edolobheni)، ويأخذ الاسم العاقل المعلم السابقة ku- (kuthisha).",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الصفات في الزولوية تأتي بعد الاسم ولكن بنظام **السلسلة التطابقية الضعيفة والقوية**: تمييز حاد بين **الصفات الحقيقية القليلة (`Adjectives: -khulu, -ncane, -hle, -de, -sha, -bi` تأخذ سوابق نسبية + أنفية مثل `omkhulu / abakhulu / ezinhle`!)** مقابل **النسب/الصفات الوصفيّة (`Relatives: -mnandi, -qotho, -banzi, -nzima` تأخذ `o- / e- / aba-` فقط بلا نون!)**!",
      formulas: [
        { labelAr: "الفرق الجوهري الحاسم بين القائمتين: الصفات الحقيقية (-khulu) vs الصفات النسبية (-nzima)", pattern: "الصفات الحقيقية (أشهرها 14 جذراً فقط: -khulu كبير، -ncane صغير، -hle جميل، -bi قبيح، -de طويل، -fushane قصير، -sha جديد، -dala قديم، -ningi كثير، وأعداد 2-5): تأخذ النعت المركب + أنفية في الفئات (umfana omkhulu، incwadi enhle = جميلة في فئة N، izincwadi ezinhle!). | أما الصفات النسبية (-banzi واسع، -mnandi لذيذ، -nzima صعب، -qotho صادق): فتأخذ فقط النعت النسبي بلا ميم ولا نون! (umsebenzi onzima = عمل صعب — لا *omnzima! indaba emnandi = قصة ممتعة!)." },
        { labelAr: "المقارنة بـ 'kuna-' (أكثر من — تندمج مع الاسم التالي: a+u→o، a+i→e!!)", pattern: "UThabo mkhulu kunoSipho (ثابو أكبر من سيبو: kuna + uSipho = kunoSipho!) · Le ndlu inkulu kunaleyo (هذا البيت أكبر من ذاك!)." },
        { labelAr: "توليد الظروف بـ 'ka-' (مشهور جداً!) و 'nga-' و 'kakhulu'", pattern: "kahle (جيداً/حسناً ← من -hle!) · kabi (بشكل سيئ) · kakhulu (كثيراً/جداً) · kancane (قليلاً/ببطء) · ngokushesha (بسرعة!)." },
      ],
      examples: [
        { target: "Umfana omkhulu ufunda incwadi enhle, kodwa umsebenzi wakhe unzima kakhulu.", phonetic: "/omˈkʰuːlu ... enˈɬe ... unˈziːma/", ar: "الولد الكبير (o-m-khulu — صفة حقيقية بميم!) يقرأ كتاباً جميلاً (e-n-hle — بنون!)، لكن عمله صعب جداً (unzima — صفة نسبية بلا ميم، مع ظرف kakhulu!)." },
        { target: "Leli dolobha likhulu kunelakho, futhi imigwaqo yalo ibanzi kakhulu.", phonetic: "/liˈkʰuːlu kunelaˈkʰo ... iˈbanzi/", ar: "هذه المدينة أكبر من مدينتك (kuna- + elakho)، وشوارعها واسعة جداً (i-banzi)." },
        { target: "Khuluma kancane futhi kahle ukuze sikuzwe ngokucacile.", phonetic: "/kanˈtʃʼaːne ... kaˈɬe/", ar: "تحدث ببطء (kancane) وبشكل واضح (kahle) لكي نسمعك بوضوح (ngokucacile)." },
      ],
      wrong: {
        wrong: "umsebenzi omnima (إدخال حرف الميم m إلى صفة نسبية -nzima؛ الصواب onzima لا *omnzima!). / indlu ebanzi لا، صحيح، لكن الخلط في إنقاص النون من -hle: *incwadi ehle (الصواب enhle!).",
        right: "umsebenzi onzima · incwadi enhle · umfana omkhulu.",
        whyAr: "تأخذ الصفات الحقيقية (-khulu, -hle, -sha, -ncane) السابقة الكاملة مسبوقة بميم أو نون الفئة (omkhulu, enhle)، بينما تكتفي الصفات النسبية (-nzima, -mnandi, -banzi) بالصائت النسبي فقط دون ميم ولا نون (onzima, emnandi).",
      },
      quiz: {
        promptAr: "اختر التطابق الصحيح للصفة الحقيقية (-hle) والصفة النسبية (-nzima) والمقارنة (kuna-): 'مسألة صعبة (indaba + -nzima)، بيت جميل (indlu + -hle)، أكبر من بيتي (kunendlu yami)':",
        correct: "indaba enzima · indlu enhle · inkulu kunendlu yami",
        distractors: ["indaba ennzima · indlu ehle · mkhulu kuna indlu yami", "indaba emnzima · indlu emhle · inkulu kundlu yami", "indaba onzima · indlu onhle · inkulu kunindlu yami"],
        explanationAr: "الصفة النسبية -nzima تأخذ e فقط (enzima) والصفة الحقيقية -hle تأخذ en- في فئة N (enhle)، وتندمج kuna + indlu لتصبح kunendlu (a+i→e).",
      },
    },
    aspectPastHabits: {
      summaryAr: "العمق الزمني والأسلوبي للفعل الزولوي: التمييز الفولاذي بين **صيغة المضارع المنفصل `-ya-` (Disjoint)** مقابل **المتصل بلا `-ya-` (Conjoint)**، وبين **الماضي القريب (`-ile / -e` المكتمل وأثره باقٍ)** والماضي البعيد السردي (**`a-` بضمير طويل مدمج مثل `nga-, wa-, sa-, ba-`!**) مع العادة الماضية بـ **bengi- / kade + فعل**!",
      formulas: [
        { labelAr: "قانون '-ya-' الحاسم في المضارع (أخطر قاعدة زولوية للمبتدئين!!)", pattern: "1) إذا لم يتبع الفعل مفعول أو ظرف أو وقف الكلام عنده: لا بدّ من '-ya-'! مثل: Ngiyahamba (أنا ذاهب الآن!). 2) إذا تبع الفعل مفعول به صريح أو ظرف مكان/زمان، **تسقط '-ya-' وجوباً** (إلا إذا اتصل بالفعل ضمير مفعول سابق له)! مثل: Ngihamba ekuseni (أسير صباحاً — سقطت -ya-!) · Ngifunda incwadi (أقرأ كتاباً — سقطت -ya-!) مقابل: Ngiyayifunda incwadi (أقرؤه الكتابَ — وجود ضمير المفعول -yi- يعيد -ya- للتوكيد!)." },
        { labelAr: "ثلاثية الماضي والعادة الماضية: قريب (-ile) مقابل بعيد تاريخي (nga-/wa-/sa-!) مقابل عادة ماضية (bengivame uku- / ngangihlala)", pattern: "1) قريب: Ngifundile (قرأتُ اليوم — و'أثره حاضر'، أو متبوعاً بمفعول يصبح قصيراً بـ -e: Ngifunde incwadi!). 2) ماضٍ بعيد: Ngafunda nyakenye (قرأتُ العام الماضي — ngi+a → nga- بنغمة مد!). 3) عادة ماضية: Ngangivame ukuya khona (كنتُ معتاداً أن أذهب هناك — ngangi-!) أو Kade ngifunda!" },
        { labelAr: "حالة 'ما زال' و 'لم يعد' الفذتان داخل الفعل الزولوي ('-sa-' مقابل 'a-...-sa-')!", pattern: "Ngisafunda (ما زلتُ أقرأ — لاحظ إدخال -sa-!) vs Angisafundi (لم أعد أقرأ — نفي -sa- يوقف العمل!)." },
      ],
      examples: [
        { target: "Ekutheni bengisemncane, ngangivame ukudlala nabangani bami nsuku zonke.", phonetic: "/ŋɡaŋɡiˈvaːme ukud͡ɮaːla/", ar: "عندما كنتُ صغيراً (bengi-)، كنتُ معتاداً على اللعب (ngangi-vame uku-!) مع أصدقائي كل يوم." },
        { target: "Ngiyadla manje, kodwa ngizofunda incwadi yami emva kwalokho.", phonetic: "/ŋɡiˈjad͡ɮa ... ŋɡizoˈfunda inˈtʃʼwaːdi/", ar: "آكلُ الآن (ngiyadla مع -ya- لعدم وجود مفعول بعده!)، ثم سأقرأُ كتابي (ngizofunda incwadi)." },
        { target: "Ngisahlezi eThekwini okwamanje, nakuba umfowethu engasahlali lapha.", phonetic: "/ŋɡisaˈɬeːzi ... eŋɡasaˈɬaːli/", ar: "ما زلتُ (ngi-sa-hlezi) مقيماً في ديربان حالياً، رغم أن أخي لم يعد يعيش (e-nga-sa-hlali) هنا." },
      ],
      wrong: {
        wrong: "Ngiyafunda incwadi manje (إبقاء -ya- مع وجود مفعول به صريح نكرة أو غير مدمج الضمير بعد الفعل؛ الصواب Ngifunda incwadi!). / Ngifunda (وحيدة بلا شيء بعدها وبدون -ya-؛ الصواب Ngiyafunda!).",
        right: "Ngifunda incwadi (متصل) · Ngiyafunda (منفصل في النهاية) · Ngiyayifunda incwadi (بضمير المفعول).",
        whyAr: "يضبط تناوب الصيغتين المتصلة والمنفصلة بنية الفعل المضارع الزولوي: تُوضع -ya- حين يكون الفعل نهاية العبارة أو يحمل ضمير مفعول مؤكّداً، وتُسقط تماماً متى تبعه مفعول صريح أو ظرف أو أداة استفهام.",
      },
      quiz: {
        promptAr: "طبّق قانون (-ya- المنفصل مقابل المتصل) و(-sa- للمواصلة) في الجمل الثلاث: 1) أدرس الآن (منتهى الكلام)، 2) أدرسُ الزولوية الآن (مع مفعول صريح isiZulu)، 3) ما زلتُ أعمل (sebenza):",
        correct: "Ngiyafunda. · Ngifunda isiZulu. · Ngisasebenza.",
        distractors: ["Ngifunda. · Ngiyafunda isiZulu. · Ngiyasasebenza.", "Ngiyafunda. · Ngiyayafunda isiZulu. · Ngisebenza sa.", "Ngifunda ya. · Ngifunda ngesizulu. · Angisasebenza."],
        explanationAr: "الفعل المنفرد يأخذ -ya- (Ngiyafunda)، والمتبوع بمفعول به مباشر يسقط -ya- (Ngifunda isiZulu)، والاستمرار 'ما زال' يأخذ -sa- دون -ya- (Ngisasebenza).",
      },
    },
    quantifiersAgreement: {
      summaryAr: "العدّ والكميات وتطابق الفاعل في الزولوية: تطابق الأعداد الأساسية **-bili (2), -thathu (3), -ne (4), -hlanu (5)** في صيغتها الوصفية أو الخبرية مع الفئة الاسمية (`abantu abathathu`, `izincwadi ezimbili` مع تغير `n+b → mb` و`n+th → nt` و`n+hl → nhl`!!)، مقابل ثبات الأعداد من 6 فأعلى بنظام التوافق الخاص أو الاستعارة!",
      formulas: [
        { labelAr: "تقلّب الحرف الأول للأرقام (2, 3, 4, 5) في فئة N/IZI- (9/10) بفعل الأنفية 'n-'!!", pattern: "abantu ababili / abathathu / abane / abahlanu (فئة 2 عاقل — طبيعية) | لكن في الجمع izi- (أشياء مثل izincwadi كتب، izinja كلاب): n + b → mb (ezimbili = اثنان!) · n + th → nt (ezintathu = ثلاثة!) · n + hl → nhl (ezinhlanu = خمسة!) · n + n → n (ezine = أربعة!)." },
        { labelAr: "الرقم 'واحد' (-nye مقابل -dwa!) والرقم 'كل' (-nke)!", pattern: "umuntu munye / oyedwa (شخص واحد — oyedwa = 'الواحد فقط'!) · abantu bonke (كل الناس: ba + onke = bonke!) · izinto zonke (كل الأشياء: za + onke = zonke!) · into yonke (كل الشيء!)." },
        { labelAr: "الفرق الحاسم بين 'bonke' (الكل جمعاً) و 'ngamunye' (كل واحد على حدة، إفراد الفعل!)", pattern: "Umfundi ngamunye unencwadi (كل طالب على حدة لديه كتاب — مفرد!) مقابل Bonke abafundi banezincwadi (كل الطلاب لديهم كتب — جمع!)." },
      ],
      examples: [
        { target: "Kukhona izincwadi ezintathu nezimbili ezinkulu phezu kwetafula.", phonetic: "/ezinˈtʼaːtʰu nezimˈbiːli/", ar: "توجد ثلاثة كتب (-zintathu بقلب th→nt!) واثنان كبيران (ezimbili بقلب b→mb!) فوق الطاولة." },
        { target: "Abantu bonke babonga umsebenzi omuhle, futhi umuntu ngamunye wathola isipho.", phonetic: "/ˈboŋke ... ŋɡaˈmunje/", ar: "شكر كل الناس (bonke) العمل الجيد، وتلقى كل فرد على حدة (umuntu ngamunye + فعل مفرد wa-!) هدية." },
        { target: "Kufike abafundi abahlanu kuphela, kodwa izivakashi ezinye azikafiki.", phonetic: "/abaˈfundi abaˈɬaːnu/", ar: "حضر خمسة طلاب فقط (abahlanu لفئة aba-)، أما الضيوف الآخرون فلم يصلوا بعد (azikafiki)." },
      ],
      wrong: {
        wrong: "izincwadi ezibhili / ezithathu (إهمال الإبدال الصوتي الأنفي في فئة izi-/izin- للأرقام 2 و 3 و 4؛ الصواب ezimbili و ezintathu و ezine!). / Abantu ngamunye (صيغة ngamunye تُستعمل مع المفرد: umuntu ngamunye!).",
        right: "izincwadi ezimbili · izincwadi ezintathu · umuntu ngamunye.",
        whyAr: "تُلزم الفئة العاشرة (izin-/izi-) الأنفيةَ الصوتية عند دخولها على جذور الأعداد والصفات، فتتحول n+b إلى mb (ezimbili) و n+th إلى nt (ezintathu)؛ وتلازم ngamunye الاسمَ والفعلَ المفردَين.",
      },
      quiz: {
        promptAr: "طبّق قواعد الأعداد الأنفيّة والتطابق مع 'أربعة كتب (izincwadi)، وخمسة أطفال (abantwana)، وكل شيء (izinto + -nke)':",
        correct: "izincwadi ezine, abantwana abahlanu, nezinto zonke",
        distractors: ["izincwadi ezine, abantwana ezinhlanu, nezinto bonke", "izincwadi ezimbili, abantwana abane, nezinto lonke", "izincwadi ezinne, abantwana abanhlanu, nezinto yonke"],
        explanationAr: "فئة izincwadi تأخذ ezine (الأربعة) وفئة abantwana تأخذ abahlanu (الخمسة) وفئة izinto تجمع الكل على zonke.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "إدارة المفعول والامتدادات الفعلية في الزولوية: **الممدود المنفعي `-el-`** (بمعنى لـ/من أجل/إلى داخل الفعل!)، و**المبني للمجهول `-w-` المصحوب بتأنيث الصامت الحنكي (Palatalization — تحويل `b→tsh`, `p→tsh`, `m→ny`!!)** ووكيل الفاعل **yi- / ngu- / nga-**، وتلازم الأفعال والجر **`na-` / `ku-`**!",
      formulas: [
        { labelAr: "حالة 'لـ / من أجل / نحو' بداخل الفعل نفسها: الامتداد '-el-' (Applicative)", pattern: "thenga (اشترِ) → thengela (اشترِ لِـ: Ngithengele amanzi = اشترِ لي ماءً!) · bhala → bhalela (اكتب لِـ: Ngikubhalele incwadi = كتبتُ لك رسالة!) · fika → fikela (يصل إلى/لأجل) · sebenzela (يعمل لصالح!)." },
        { labelAr: "أكبر مفاجأة في الزولوية: المبني للمجهول '-w-' مع حنّكَة الصوامت الشفوية (Palatalization) ووكيل 'ngu-/yi-'!!", pattern: "عند إضافة -w- لفعل يحتوي على b / bh / p / ph / m في آخره أو جذره، تنقلب الشفوية إلى حنكية!!: bopa → botshwa (يُربط!) · hlupha → hlutshwa (يُضايَق!) · thuma → thunywa (يُرسَل: m→ny!) · bamba → banjwa (يُمسك: mb→nj!!) · luma → lunywa (يُلدغ!). والفاعل المجهول يسبقه Copula (ngu-/ng-/yi-) لا 'na'!!: Uthunywe nguthisha (أُرسِلَ من قِبل المعلم!)." },
        { labelAr: "الملازمات الحرفية: thandana na- (يحب/يتوافق مع) · khuluma na- (يتحدث مع) · saba (يخاف مباشرة بلا حرف جر!)", pattern: "Ngiyamesaba (أخافه — متعدٍّ مباشر!) · Ngikhuluma nomngani wami (أتحدث مع صديقي: na+umngani = nomngani!)." },
      ],
      examples: [
        { target: "Umama wangithengela isipho esihle futhi wangibhalela incwadi ende.", phonetic: "/waŋɡitʰeŋˈɡeːla ... waŋɡibʰaˈleːla/", ar: "اشترتْ لي أمي (wa-ngi-theng-el-a!) هديةً جميلة وكتبتْ لي (wa-ngi-bhal-el-a!) رسالة طويلة." },
        { target: "Isela labanjwa ngamaphoyisa izolo ntambama edolobheni.", phonetic: "/laˈbandʒwa ŋɡamapʰoˈjiːsa/", ar: "قُبض على اللص (bamba → -banjwa بقلب mb→nj!) من قِبل الشرطة (ng-amaphoyisa — كوبولا التوكيد ng-!) مساء أمس في المدينة." },
        { target: "Ngikhuluma nothisha wami manje, kodwa angiyisabi imibuzo enzima.", phonetic: "/noˈtʰiːʃa ... aŋɡijiˈsaːbi/", ar: "أتحدث مع معلمي (na + uthisha = nothisha) الآن، لكنني لا أخشى الأسئلة الصعبة (-saba متعدٍّ مباشر!)." },
      ],
      wrong: {
        wrong: "Isela labambwa namaphoyisa (ترك mb دون قلبها إلى nj في المجهول banjwa، واستخدام na بدل أداة الوكيل الكوبولية ng-/ngu-/yi-!).",
        right: "Isela labanjwa ngamaphoyisa.",
        whyAr: "تتحول الصوامت الشفوية (b, p, m, mb) عند بناء الفعل للمجهول باللاحقة -w- إلى صوامت حنكية (tsh, ny, nj: bamba→banjwa، thuma→thunywa)؛ كما يُسبق الفاعل الحقيقي في الجملة المبنية للمجهول ببادئة الإسناد Copulative (ng-, ngu-, y-, w-) لا بـ na.",
      },
      quiz: {
        promptAr: "اختر التصريف الزولوي السليم للمجهول (من bamba 'يمسك' و thuma 'يرسل' مع وكيلهما) ولمعنى 'كتبَ لي رسالة (bhala + من أجلي)':",
        correct: "wabanjwa ngamaphoyisa · wathunywa nguthisha · wangibhalela incwadi",
        distractors: ["wabambwa namaphoyisa · wathumwa nathisha · wabhalwa mna incwadi", "wabambwa ngamaphoyisa · wathunwa yithisha · wangibhala incwadi", "wabanja kuamaphoyisa · wathunja kuthisha · wangibhalisa incwadi"],
        explanationAr: "تتحول mb إلى nj في المجهول (wabanjwa)، و m إلى ny (wathunywa)، ويأتي الوكيل بعلامة الإسناد (ngamaphoyisa / nguthisha)، ويدخل المنفعة -el- في الفعل (wangibhalela).",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط المعقدة في الزولوية: إدخال **الصيغة الإنشائية (Subjunctive `-e`)** بعد **`ukuba / ukuze`** ('لكي')، واستعمال **الصيغة النعتية التشاركية (Participial Mood: تحويل `u-` الغائب إلى `e-` و `ba-` إلى `be-` و `a-` إلى `e-`!!)** بعد روابط الزمن والاستدراك (**`lapho`, `uma`, `nakuba`**)!",
      formulas: [
        { labelAr: "حساب الصيغة المشاركة الإلزامية بعد 'lapho' (عندما) و 'nakuba' (رغم أن) — سر احتراف الزولوية!!", pattern: "في الجمل العادية نقول: Uhamba (هو يذهب) و Abafundi bafunda (الطلاب يدرسون). لكن بعد 'nakuba' أو 'lapho' أو في حال المرافقة، ينقلب غائب المفرد u- → e-، وغائب الجمع ba- → be-، والجمع التكميلي a- → e-!! مثال: Nakuba ehamba (رغم أنه ذاهب — e- لا u-!) · Lapho befika (عندما وصلوا/يصلون — be- لا ba-!) · Ngiyambona efunda (أراه وهو يقرأ — e-!)." },
        { labelAr: "الغاية والهدف بصيغة Subjunctive '-e' بعد 'ukuze' أو 'ukuba'!", pattern: "Ngimthumelela incwadi ukuze afunde kahle (أرسل له رسالة لكي يدرسَ جيداً — تحول u- إلى a- في المنصوب، وتحول -a الأخير إلى -e: afunde!! لاحظ هذا الفرق المذهل: مشاركة = e- مع بقاء -a، منصوب بعد ukuze = a- مع قلب آخره إلى -e!!)." },
        { labelAr: "روابط السبب والنتيجة (ngoba لأن، ngakho-ke لذلك)", pattern: "Angihambanga ngoba bengigula (لم أذهب لأنني كنتُ مريضاً) · Izulu liyana, ngakho-ke sizohlala ekhaya." },
      ],
      examples: [
        { target: "Nakuba bekhuluma kancane, ngiyabezwa kahle ukuze ngibaphendule ngokufanele.", phonetic: "/naˈkuba bekʰuˈluːma ... uˈkuze ŋɡibapʰenˈduːle/", ar: "رغم أنهم يتحدثون ببطء (مشاركة: be-khuluma لا *ba-!)، أسمعهم جيداً لكي أرد عليهم (منصوب: ukuze ngi-ba-phendul-e!) بشكل مناسب." },
        { target: "Lapho efika ekhaya ntambama, uzophathelwa itiye elishisayo.", phonetic: "/ˈlapʰo eˈfiːka/", ar: "عندما يصل هو (مشاركة: e-fika لا *u-!) للبيت مساءً، سيُقدّم له شاي ساخن." },
        { target: "Angizange ngize izolo ngoba imvula yayina kakhulu.", phonetic: "/ŋɡoːba imˈvuːla jaːˈjiːna/", ar: "لم أتمكن من المجيء أمس لأن (ngoba) المطر كان يهطل بغزارة." },
      ],
      wrong: {
        wrong: "Nakuba bakhuluma (استعمال ba- الخبرية بعد nakuba بدل صيغة المشاركة be-!). / Ukuze ufunda kahle (إبقاء الفعل في الحاضر -a بعد ukuze بدل المنصوب ukuze ufunde أو مع الغائب ukuze afunde!).",
        right: "Nakuba bekhuluma · Lapho efika · ukuze afunde.",
        whyAr: "تفرض أدوات الاستدراك والزمن والحال (nakuba, lapho) تحويل سوابق الغائب (u→e, ba→be, a→e) ونفيها عبر -nga-...-i؛ بينما تفرض أداة الغاية (ukuze) الصيغة الإنشائية بتحويل غائب المفرد إلى a- ونهاية الفعل إلى -e (ukuze afunde).",
      },
      quiz: {
        promptAr: "اختر التطابقين الصحيحين في الزولوية: 'رغم أنه مريض (nakuba + u- + gula)، يعمل بجد لكي ينجح (ukuze + u- + phumelela)':",
        correct: "Nakuba egula, usebenza kanzima ukuze aphumelele.",
        distractors: ["Nakuba ugula, usebenza kanzima ukuze uphumelela.", "Nakuba agula, usebenza kanzima ukuze ephumelele.", "Ngoba egula, usebenza kanzima ukuze aphumelela."],
        explanationAr: "تأخذ nakuba صيغة المشاركة (u- تصبح e- ← egula)، وتأخذ ukuze الصيغة الإنشائية المنصوبة (u- تصبح a- والنهاية -a تصبح -e ← aphumelele).",
      },
    },
    wishesConditionals: {
      summaryAr: "التعبير عن الشرط والتمني والندم في الزولوية عبر **مقاطع الشرط الزمنية وأفعال المساعدة المركبة (`uma` + مشاركة للواقعي، و`ukuba / aluba / ngabe` + الماضي الافتراضي `-be-` لغير الواقع والندم!)** والتمني بالصيغة الحارة **`Sengathi ... nga- / ngabe`**!",
      formulas: [
        { labelAr: "الشرط الواقعي المحتمل ('uma' + صيغة المشاركة، ونفيه بـ -nga-...-i!)", pattern: "Uma esebenza kanzima, uzophumelela (إن يجتهد هو — e-sebenza مشاركة لا u-! — سينجح!) | نفي الشرط: Uma engasebenzi... (إن لم يجتهد — لاحظ -nga-...-i في النفي!)." },
        { labelAr: "الشرط غير الواقع والندم الماضي بـ 'Ukuba / Aluba / Ngabe' + الصيغة المركبة مع 'ngabe'!", pattern: "Ukuba bengazi (أو Ukuba ngibe ngazi / Ngabe bengazi) izolo, ngabe ngikutshelile! (لو كنتُ أعلمُ أمس، لكنتُ أخبرتُك! — تدل 'ngabe' في الجواب على افتراض غير واقع في الماضي أو الحاضر!)." },
        { labelAr: "أسلوب التمني والدعاء الحار بـ 'Sengathi... (ngabe / nga-)' ('يا ليت / أتمنى أن!')", pattern: "Sengathi ngabe ukhona manje! (يا ليته كان موجوداً الآن!) · Sengathi ungaphumelela! (أتمنى لك النجاح — nga- الإمكانية!)." },
      ],
      examples: [
        { target: "Uma ufika kusasa ekuseni, sizokwazi ukukhuluma kahle ngalolu daba.", phonetic: "/ˈuma uˈfiːka ... sizoˈkwaːzi/", ar: "إن تصلْ (uma + فاعل) غداً صباحاً، سنتمكن من التحدث جيداً حول هذا الموضوع." },
        { target: "Ukuba benginemali eyanele nyakenye, ngabe ngithenge indlu enkulu.", phonetic: "/uˈkuba beŋɡinemaːˈli ... ˈŋɡabe ŋɡitʰeŋˈɡe/", ar: "لو كان لديّ مال كافٍ العام الماضي (ukuba bengi-ne-mali)، لكنتُ اشتريتُ (ngabe ngithenge!) بيتاً كبيراً." },
        { target: "Sengathi imvula ingana namhlanje ukuze izitshalo zikhule kahle!", phonetic: "/seŋˈɡatʰi ... iŋˈɡaːna/", ar: "يا ليت (Sengathi) المطر يهطلُ (-nga- الإمكانية!) اليوم لكي تنمو المحاصيل جيداً!" },
      ],
      wrong: {
        wrong: "Uma akafiki (نفي صيغة الشرط بعد uma بأداة الإخبار aka- بدل أداة المشاركة المنفية enga- / unga-...-i: Uma engafiki!).",
        right: "Uma engafiki kusasa, ngizohamba ngedwa.",
        whyAr: "تأخذ جملة الشرط بعد uma صيغة المشاركة (Participial Mood) دائماً، وبالتالي يُنفى فعل الشرط بـ -nga- (وليس a-...-i الإخبارية)، مثل uma engafiki (إن لم يصل) أو uma ungasebenzi (إن لم تعمل).",
      },
      quiz: {
        promptAr: "اختر الجملة الزولوية السليمة لـ 'إن لم يأتِ (فعل الضيوف abafundi + fika) غداً، فسأذهب وحدي' و'لو كنتُ أعرف أمس، لأخبرتُك':",
        correct: "Uma abafundi bengafiki kusasa, ngizohamba ngedwa. · Ukuba bengazi izolo, ngabe ngikutshelile.",
        distractors: ["Uma abafundi abafiki kusasa, ngizohamba ngedwa. · Uma ngiyazi izolo, ngizokutshela.", "Uma abafundi bafiki kusasa, ngiyohamba. · Ngabe ngiyazi izolo, ngabe ngakutshela.", "Sengathi abafundi abazufika kusasa, ngahamba ngedwa."],
        explanationAr: "نفي المشاركة الجمع العاقل بعد uma هو be-nga-fiki، والندم والشرط المخالف للماضي يُصاغ بـ ukuba bengazi + ngabe + ماضٍ.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "الذروة البلاغية والنحوية في الزولوية: **الجملة الموصولية ذات النعت الصوتي المميز (Relative Concords `o-, aba-, e-, esi-, o-...-yo`)** بقاعدة إلحاق **`-yo`** عند ختام الفعل الموصول، وبناء **أسلوب الحصر والإبراز بـ Copulative (`Yimi engikwenzile` = أنا بالذات مَن فعل ذلك!)**!",
      formulas: [
        { labelAr: "حساب الجملة الموصولية الزولوية واللاحقة النهائية الإلزامية '-yo' عندما يقف الفعل الموصول في الآخر!", pattern: "1) فاعل عاقل مفرد: umuntu ohamba-yo (الشخصُ الذي يمشي — تضاف -yo عند نهاية الجملة الموصولية!) vs umuntu ohamba kancane (الشخصُ الذي يمشي ببطء — سقطت -yo لوجود ظرف بعدها، وإن جاز بقاؤها أحياً). 2) مفعول موصول (فارق الفاعل!): incwadi engiyifundayo (الكتابُ الذي أقرؤه: e-ngi-yi-funda-yo — فئة N تمنح e- الأولى!)." },
        { labelAr: "أسلوب التشديد والإبراز (Cleft Copulative): 'Yi- / Ngu- + ضمير/اسم + جملة موصولية'!", pattern: "Yimi engikufundile! (أنا بالذات مَن قرأَه!) · Nguye owasiza abantwana! (هو بالذات مَن ساعد الأطفال!) · Yiyo le ncwadi engiyithandayo! (هذا بالذات هو الكتاب الذي أحبه!)." },
        { labelAr: "الأفعال المساعدة الظلالية (phinde تكرار، qeda فور، fanele وجوب)", pattern: "Ngisanda kufika (وصلتُ للتو — فعل -sanda uku-!) · Ngifanele ngihambe / Kufanele ngihambe (ينبغي أن أذهب — يلحقها منصوب -e!)." },
      ],
      examples: [
        { target: "Incwadi engiyifundayo manje ibhalwe ngumbhali engimhloniphayo kakhulu.", phonetic: "/inˈtʃʼwaːdi eŋɡijifunˈdaːjo/", ar: "الكتابُ الذي أقرؤه الآن (incwadi e-ngi-yi-funda-yo!) كُتبَ بقلم كاتبٍ أحترمُه جداً (e-ngi-m-hlonipha-yo)." },
        { target: "Yibo abafundi abasebenza kanzima abazothola imiphumela emihle.", phonetic: "/ˈjiːbo abaˈfundi abaseˈbenza/", ar: "هم بالذات الطلاب (Yibo abafundi — أسلوب الحصر والتوكيد!) الذين يعملون بجدٍّ هم مَن سينالون النتائج الجيدة." },
        { target: "Ngisanda kubuya edolobheni lapho ngihlangane khona nomngani wami.", phonetic: "/ŋɡiˈsaːnda kuˈbuːja/", ar: "عدتُ للتوّ (ngi-sanda ku-!) من المدينة حيث (-khona في مكانها!) التقيتُ بصديقي." },
      ],
      wrong: {
        wrong: "Incwadi ngiyifunda (غياب السابقة النسبية الموصولية e- على رأس الفعل الموصول؛ فالموصول لفئة N يجب أن يبدأ بـ e- ليصير engiyifundayo!). / Mina ngikwenzile (بدون Copula التشديد Yimi لا تعطي معنى الحصر 'أنا بالذات').",
        right: "Incwadi engiyifundayo · Yimi engikwenzile.",
        whyAr: "يُبنى الفعل الموصول في الزولوية بتعديل السابقة الأولى بصائت الموصول المطابق لفئة الموصوف (a- للجمع aba-، o- لفئة um-، e- لفئة in-/izi-) مع إلحاق -yo عند نهاية العبارة الموصولية؛ وللتوكيد الحصري يُسبق الفاعل ببادئة Copulative (Yimi, Nguwe, Nguye, Yibo).",
      },
      quiz: {
        promptAr: "اختر التركيب الموصولي والإبرازي الزولوي السليم لعبارة 'الرسالة التي كتبتَها لي (incwadi + e- + wa- + ngi + bhalel-a)، وأنا بالذات مَن قرأها':",
        correct: "Incwadi owangibhalela yona, yimi engiyifundileyo.",
        distractors: ["Incwadi wangibhalela, mina ngiyifundile.", "Incwadi obhalela mna, nguye ayifundayo.", "Incwadi ewangibhalela, yimi ukufundayo."],
        explanationAr: "عندما يكون ضمير المفعول الموصول مخاطباً أو غائباً مع الفاعل المفرد في الماضي البعيد تندمج السابقة النسبية لتصبح o-wangibhalela yona، والتوكيد 'أنا بالذات' هو yimi engiyifundileyo.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "الماكينة الصرفية البانتوية في الزولوية: توليد مئات المفردات من جذر واحد بإبدال بادئات الفئات (**um-/aba-** للفاعل الشخصي مع النهاية **`-i`**, و**isi-/izi-** للأداة واللغة، و**ubu-** للتجريد، و**uku-** للمصدر)، والتصغير المزدوج الشائع جداً (**`-ana`** مع **تحنّك الصوامت** كما في `inkosi → inkosana`، `imbuzi → imbuzana`، `umfazi → umfazana` أو `umntwana`) والتضخيم والتأنيث (**`-kazi`**)!",
      formulas: [
        { labelAr: "حساب الاشتقاق القياسي على جذر الفعل 'funda' (يتعلم) و 'bhala' (يكتب)", pattern: "1) الفاعل البشري (-i): umfundi (طالب) / abafundi (طلاب) · umfundisi (معلم/قسيس — من السببية fund-isa = يدرّس!) · umbhali (كاتب!). 2) الأداة/المكان/اللغة (isi- / im-): isifundo (درس!) · isiZulu (اللغة الزولوية!) · umbhalo (نص مكتوب — لاحظ -o للأثر غير العاقل!). 3) الاسم المجرد (ubu-): ubuhle (الجمال!) · ubuntu (الإنسانية — من umuntu!) · ubudlelwano (العلاقة!)." },
        { labelAr: "الامتدادات الفعلية المشتقة (-is- للتعدية، -an- للمشاركة، -ek- للإمكانية، -isis- للإتقان!)", pattern: "funda → fundisa (علّمْ!) → fundisisa (تعمّق في الدراسة — مضاعفة -isis- للمبالغة والإتقان!!) · bona → bonana (تراءيا/التقيا!) · zwa → zwakala (مسموع!)." },
        { labelAr: "لواحق التصغير (-ana/-nyana) والتأنيث/التعظيم (-kazi)!", pattern: "indlu → indlwana (بيت صغير: u→w!) · intaba → intatshana (جبل صغير: b→tsh بالحنكة!!) · inkosi → inkosikazi (ملكة/سيدة — لاحقة -kazi للمؤنث أو الضخم: itshekazi = صخرة ضخمة!)." },
      ],
      examples: [
        { target: "Ubuntu nokubambisana phakathi kwabafundi nabafundisi kuletha impumelelo.", phonetic: "/uˈbuntu nokubambiˈsaːna/", ar: "الإنسانية (ubu-ntu) والتعاون (uku-bamb-is-an-a!) بين الطلاب (aba-fund-i) والمعلمين (aba-fund-is-i) يجلبان النجاح (im-phumelelo من phumelela!)." },
        { target: "Umama uthenge indlwana enhle yezinyoni kanye nengubo emhlophe.", phonetic: "/indˈlwaːna/", ar: "اشترت أمي بيتاً صغيراً جميلاً (indlu + -ana = indlwana بالتصغير!) للطيور وثوباً أبيض." },
        { target: "Kufanele sifundisise lesi sifundo ukuze sizwakale kahle emhlanganweni.", phonetic: "/sifundiˈsiːse ... sizwaˈkaːle/", ar: "ينبغي أن ندرس بعمق وتدقيق (fund-isisa بالمضاعفة!) هذا الدرس (isi-fundo) لكي نكون مفهومين بوضوح (zwa-kala)." },
      ],
      wrong: {
        wrong: "umfunda / ubafundi (استعمال نهاية الفعل -a لاسم الفاعل البشري؛ يجب تحويل آخره إلى -i في الفاعل العاقل: umfundi, umbhali, umculi، وإلى -o في الأشياء المجردة: isifundo, umculo!).",
        right: "umfundi · umbhali · isifundo · ubuntu.",
        whyAr: "تشتق الزولوية اسم الفاعل الشخصي من الفعل بوضع البادئة um-/aba- وتحويل -a إلى -i (umfundi, umbhali)، بينما يُشتق المفعول أو الأثر غير العاقل بـ isi-/um- وتحويل -a إلى -o (isifundo, umbhalo)، وتصنع البادئة ubu- الأسماء المجردة (ubuntu, ubuhle).",
      },
      quiz: {
        promptAr: "اختر المشتقات الزولوية السليمة: 1) الكاتب (من bhala)، 2) النص/الكتابة كشيء (من bhala + um-)، 3) الإنسانية (من -ntu + تجريد)، 4) التعمّق في القراءة (من funda):",
        correct: "umbhali · umbhalo · ubuntu · fundisisa",
        distractors: ["umbhala · umbhali · umuntu · fundana", "isibhali · ubhali · ibuntu · fundela", "umbhalo · umbhali · isintu · fundeka"],
        explanationAr: "الفاعل العاقل ينتهي بـ -i (umbhali)، والشيء الناتج ينتهي بـ -o (umbhalo)، والتجريد يأخذ بادئة ubu- (ubuntu)، والمبالغة والإتقان الفعلي يأخذ -isisa (fundisisa).",
      },
    },
    punctuationMechanics: {
      summaryAr: "القواعد الإملائية الصارمة والخطية في الزولوية المعيارية (**IsiZulu Standard Orthography**): قانون **فصل الكلمات المربوطة كتابياً بالنظام المدمج (Conjunctive Writing!)** (لا تفصل البادئات أبداً!)، وقانون **إبدال الكلمات الدخيلة بالضوابط الصوتية (`i-`, `u-`)**، و**عدم تلاقي صائتين أبداً دون حذف أو دمج (`Nga- + u → Ngo-`, إسقاط الحرف الاستهلالي في النداء!)**!",
      formulas: [
        { labelAr: "القاعدة الذهبية للنظام المتصل (Conjunctive Orthography — عكس السوثو!!)", pattern: "تُكتب جميع سوابق الاسم والفعل والجر والعطف والملكية في الزولوية متصلة تماماً في كلمة واحدة!! مثال: 'وعندما كانوا يذهبون معهم': futhi lapho behamba nabo (4 كلمات فقط! لاحظ na + bona = nabo متصل!). وكذلك حرف العطف 'و' مع الاسم 'na-': uSipho noThabo (نا + أوثابو = نوثابو — متصل بلا مسافة!)." },
        { labelAr: "حذف الحرف الصائت الأولي (Pre-prefix / Augment Drop) في النداء، وبعد 'akukho / kukhona'، وفي النفي القاطع!", pattern: "مذهل وحتمي!: في الجملة المثبتة: Ngifuna imali (أريد مالاً — توجد i- في imali!). لكن في النفي العام: Angifuni mali! (لا أريد مالاً بتاتاً — سقطت البادئة i- من imali فصارت mali!!) · في النداء: Baba! / Mama! / Mfundi! (سقطت u- من ubaba و umfundi!!)." },
        { labelAr: "الترقيم والاختلاف الدقيق في علامات النقر (Clicks: c, q, x) والشفوية المهموسة والمزفورة (bh vs b, ph vs p, th vs t)!", pattern: "كتابة h تغيّر المعنى تماماً!: bona (انظرْ!) vs bhona! / bala (احسبْ!) vs bhala (اكتبْ!!)! · thanda (أحبّ) vs tanda! · phuza (اشربْ) vs puza! | ولا تكتب فاصلة عليا في الوسط عادةً إلا في حالات حذف شعري، كما يُكتب الحرف الأول كبير في اسم العلم داخل الكلمة المبدوءة بالسابقة عند الحرف الاستهلالي للعلم لا البادئة!!: uSipho, eGoli, kwaZulu (الحرف الثاني كبير عند وجود بادئة صغيرة!!)." },
      ],
      examples: [
        { target: "Anginayo imali namhlanje, futhi angifuni mali yakho, baba!", phonetic: "/aŋɡiˈnaːjo iˈmaːli ... aŋɡiˈfuːni ˈmaːli ˈbaːba/", ar: "ليس عندي مال (ngi-na-yo + imali)، ولا أريدُ مالاً (سقوط i- في النفي القاطع ← mali بلا بادئة!) منك يا أبي (سقوط u- في النداء ← baba!)." },
        { target: "USipho noThabo bahlala eGoli, kodwa ngiyabhala ebhukwini lami.", phonetic: "/uˈsiːpʰo notʰaːbo ... eˈɡoːli ... ŋɡijaˈbʰaːla/", ar: "يعيش سيبو وتابو (أول الكلمة كبير USipho، وفي الوسط بحرف العلم الكبير eGoli / noThabo!) في جوهانسبرغ، وأنا أكتب (bhala بالـ bh المهموسة المغلقة لا bala يحسب!) في دفتري." },
        { target: "Sizohlangana kusasa ekuseni, ngoba kumele sixoxe ngomsebenzi.", phonetic: "/sizoɬaŋˈɡaːna ... sixoˈxʼe/", ar: "سنلتقي غداً صباحاً، لأنه يجب أن نتناقش (sixoxe بنقرة x المزدوجة!) بشأن العمل (nga + umsebenzi = ngomsebenzi)." },
      ],
      wrong: {
        wrong: "u Sipho na uThabo / Angifuni imali (فصل البادئات na/u كما في لغات السوثو؛ في الزولوية تندمج وتُكتب متصلة noThabo؛ وإبقاء البادئة i- في النفي العام لغير المحدد يعدل الدلالة، والأفصح إسقاطها: Angifuni mali!). / E-goli / Egoli (في بداية الجملة يُكبّر حرف E: EGoli، وفي وسطها eGoli بحرف علم كبير بعد السابقة الصغيرة!).",
        right: "uSipho noThabo · eGoli (في الوسط) / EGoli (أول الجملة) · Angifuni mali · ngiyabhala.",
        whyAr: "يلتزم الإملاء الزولوي القياسي وصلَ السوابق بالأسماء والأفعال في كلمة واحدة (noThabo, ngomsebenzi)، وإبقاء الحرف الاستهلالي للاسم العلم كبيراً بعد البادئة الصغيرة (eGoli, kwaZulu)، وحذف البادئة الصوتية الأولية للأسماء في النداء والنفي العام (Angifuni mali).",
      },
      quiz: {
        promptAr: "اختر الجملة الزولوية الملتزمة بضوابط الإملاء القياسي (الكتابة المتصلة، وأسماء الأعلام مع البادئات، وحذف البادئة في النداء والنفي العام):",
        correct: "Mngani wami, uSipho noThabo baye eGoli ngoba abanayo mali.",
        distractors: ["Umngani wami, u Sipho na uThabo baye Egoli ngoba abanayo imali.", "Mngani wami, Usipho nothabo baye e-Goli ngoba abanayo u-mali.", "Mngani wami, uSipho noThabo ba ye egoli ngoba abana mali."],
        explanationAr: "يسقط الحرف الأولي u- في النداء (Mngani wami!) وفي النفي العام (mali)، وتكتب noThabo متصلة مع تكبير حرف العلم، وتكتب eGoli بحرف G كبير بعد السابقة e.",
      },
    },
  },
  {
    lang: "so",
    nameAr: "الصومالية",
    pronounMatrix: {
      summaryAr: "منظومة الضمائر الثنائية الفذة في الصومالية الكوشية: **الضمائر المنفصلة الطويلة للتوكيد (`aniga, adiga, isaga, iyada, annaga, innaga, idinka, iyaga`)**، و**الضمائر المختصرة الإلزامية قبل الفعل (`aan, aad, uu, ay, aanu/aannu, aynu, aydin, ay`)** التي تندمج مع أداة التركيز `waa` لتصير **`waan, waad, wuu, way`!**، مع التفريق الحاسم بين **`innaga` (نحن معك) و `annaga` (نحن دونك)**!",
      formulas: [
        { labelAr: "أزواج الضمائر والتفريق بين 'نحن الشاملة (innaga/aynu)' و'نحن الحصرية (annaga/aanu)'!", pattern: "aniga → aan (واحد: waa + aan = waan!) | adiga → aad (waad) | isaga (هو) → uu (wuu) | iyada (هي) → ay (way) | innaga (نحن مع المستمع!) → aynu / weynu (واحد شامل!) | annaga (نحن دون المستمع!) → aanu / waanu! | idinka → aydin / waad...tiin | iyaga → ay (way)." },
        { labelAr: "حالة الضمير المفعول المدمج قبل الفعل (Object Pronouns + Prepositions i / ku / na / la!!)", pattern: "i (أنا مفعول: Wuu i arkaa = يراني!) · ku (أنتَ: Waan ku jecelahay = أحبك!) · na (نحن دونك: Wuu na caawiyaa) · ina (نحن معك!) · idin (أنتم!) · أما الغائب (هو/هي/هم) فلا ضمير مفعول منفصل له إلا قبل حرف الجر عند غيابه!!." },
        { labelAr: "ملكية الأسماء الملحقة (تتبع جنس الاسم المملوك: k للمذكر، t للمؤنث!)", pattern: "مذكر (buug = كتاب): buug-gayga (كتابي) / buug-gaaga (كتابك) / buug-giisa (كتابه) | مؤنث (hooyo = أم): hooya-dayda (أمي — d/t للمؤنث!) / hooya-daada / hooya-deeda (أمها!)." },
      ],
      examples: [
        { target: "Anigu waan ku caawinayaa, laakiin innagu waa inaan wada shaqayno.", phonetic: "/aˈniɡu waːn ku tʃaːwinaˈjaː ... inˈnaɡu/", ar: "أنا سأساعدك (waan ku — مفعول قبل الفعل!)، لكن نحن جميعاً معك (innagu الشاملة!) يجب أن نعمل معاً." },
        { target: "Buuggayga cusub wuxuu yaallaa miiska, hooyadaydana way timid.", phonetic: "/buːɡˈɡajɡa ... hoːjadaˈjda/", ar: "كتابي الجديد (مذكر ← -gayga!) موجود على الطاولة، وأمي (مؤنث ← -dayda!) قد حضرتْ." },
        { target: "Annagu berri ayaan safri doonnaa, iyaguna way na sugaan.", phonetic: "/anˈnaɡu ... iˈjaɡu/", ar: "نحن (عائلتنا دونك: annagu الحصرية!) سنسافر غداً، وهم ينتظروننا (way na sugaan)." },
      ],
      wrong: {
        wrong: "Aniga waan caawiyaa adiga (تأخير ضمير المفعول المختصر بعد الفعل؛ الضمير المفعول ku/i/na يسبق الفعل دائماً في الصومالية: Waan ku caawiyaa!). / Hooyagayga (تذكير لاحقة الملكية -gayga مع اسم مؤنث hooyo؛ الصواب hooyadayda بـ t/d!).",
        right: "Waan ku caawiyaa · hooyadayda · buuggayga.",
        whyAr: "تأتي ضمائر المفعول المختصرة (i, ku, na, ina, idin) دائماً في التجمع ما قبل الفعل (Preverbal Complex) قبل الفعل مباشرةً؛ وتطابق لواحق الملكية جنس الاسم المملوك (-k- للمذكر مقابل -d-/-t- للمؤنث).",
      },
      quiz: {
        promptAr: "اختر التركيب الصومالي السليم لعبارة 'أنتَ تساعدني (adiga → i)، ونحن جميعاً معك (innaga) نقرأ كتابنا (مذكر: buug + gayaga/geenna)':",
        correct: "Waad i caawisaa, innaguna waxaan akhrinnaa buuggeenna.",
        distractors: ["Waad caawisaa aniga, annaguna akhrinnaa buugtayda.", "Wuu i caawisaa, innagu waxaan akhriyaa buugteena.", "Waad ku caawisaa, innaguna waad akhrinnaa buuggeenna."],
        explanationAr: "يسبق مفعول المتكلم (i) الفعل في waad i caawisaa، وتشمل innagu المستمع مع لاحقة ملكية الشمول المذكر buug-g-eenna (عكس buug-g-ayaga الحصرية!).",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام الصومالي المنضبط بنظام **جزيئة السؤال الإلزامية `ma` في البداية أو في حزمة الفعل** (وليس علامة استفهام صوتية فقط!)، وعند استخدام أدوات السؤال (**yaa, maxaa, xaggee, goorma, sidee, immisa**) تندمج أداة التركيز **`baa / ayaa`** في قلب أداة الاستفهام نفسها (مثل **`yuu / maxaa = maxay`**, **`xaggee bay`!**)!",
      formulas: [
        { labelAr: "حتمية أداة التصديق 'ma' (تُحل مكان waa في السؤال!! ممنوع جمع *ma waa!)", pattern: "خبر: Waad fiican tahay (أنت بخير — تبدأ بـ waa+aad = waad!). سؤال: Ma fiican tahay? أو Ma nabad baa? (هل أنت بخير؟ — دخلت ma بدل waa!!). ومع الضمير: Ma tagaysaa? (هل أنت ذاهب؟) / Ma aragtay? (هل رأيتَ؟)." },
        { labelAr: "أدوات الاستفهام المندمجة مع أداة التركيز (الجمع المعجز!)", pattern: "Yaa? (= ya + baa = مَن؟ فاعلاً، لاحظ تغير الفعل للمختصر!) · Yuu/Yay? (لمَن/مَن مفعولاً!) · Maxaa / Maxay? (= max + baa = ماذا؟ لاحظ: Maxaad samaynaysaa? = ماذا تفعل أنت؟ — maxaa + aad = maxaad!!) · Xaggee / Halkee? (أين؟) · Goorma? (متى؟) · Sidee? (كيف؟) · Immisa? (كم؟)." },
        { labelAr: "تحوّل أداة السؤال مع الضمير المختصر داخلها!", pattern: "Maxaad rabtaa? (ماذا تريد أنتَ؟ — maxaa + aad!) · Xaggee baad ku nooshahay? (أين تسكن؟) · Goormaad imaanaysaa? (متى ستأتي؟ — goorma + aad!)." },
      ],
      examples: [
        { target: "Magacaa, xaggee baad ka timid, goormaadse baxaysaa?", phonetic: "/maˈɡatʃaː xɑɡˈɡeː baːd/", ar: "ما اسمك (Magacaa = ما اسمك؟ من غير maxaa في التحية الدارجة!)، من أين أتيتَ (xaggee baad ka timid)، ومتى (goormaad-se = goorma+aad+se!) ستغادر؟" },
        { target: "Ma fahamtay casharkii maanta, mise su'aalo ayaad qabtaa?", phonetic: "/ma faˈhamtaj ... miˈse/", ar: "هل فهمتَ (Ma بدلاً من waa!) درسَ اليوم، أم (mise للسؤال الخياري لا ama!) لديك أسئلة؟" },
        { target: "Maxaad samaynaysaa berri, yaana kula shaqaynaya?", phonetic: "/maˈħaːd samajnajˈsaː/", ar: "ماذا (maxaa + aad = maxaad!) تفعل غداً، ومَن (yaa-na!) يعمل معك؟" },
      ],
      wrong: {
        wrong: "Ma waad fiican tahay? (الجمع بين أداة السؤال ma وأداة الإخبار waa؛ تحل ma محل waa!). / Maxaa aad rabtaa ama aad? (للاستفهام البديل 'أم' تُستعمل mise لا ama؛ وتندمج maxaa + aad إلى maxaad في الخطاب الطبيعي!).",
        right: "Ma fiican tahay? · Ma shaah mise qaxwe? · Maxaad rabtaa?",
        whyAr: "يستحيل اجتماع أداة التصديق الإخبارية waa مع أداة السؤال ma في الجملة الصومالية، إذ تحل ma موضع waa؛ كما تتحد أدوات السؤال بأداة التركيز والضمير المختصر (maxaa+aad → maxaad)، وتُستعمل mise (لا ama) للتخيير في الأسئلة.",
      },
      quiz: {
        promptAr: "اختر الأسئلة الصومالية السليمة: 'هل تشرب الشاي أم القهوة؟ وماذا تريد (أنتَ) الآن؟':",
        correct: "Ma shaah baad cabtaa mise qaxwe? Maxaad hadda rabtaa?",
        distractors: ["Ma waad cabtaa shaah ama qaxwe? Maxaa waad rabtaa?", "Waa ma cabtaa shaah mise qaxwe? Maxaa aad waa rabtaa?", "Ma cabtaa shaah ama qaxwe? Maxay ku rabtaa?"],
        explanationAr: "تستبعد أداة السؤال ma وجود waa وتأخذ التركيز بعد الاسم (Ma shaah baad cabtaa)، وتستعمل mise للتخيير في السؤال، وتندمج maxaa + aad إلى maxaad.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "سر الصومالية المذهل الذي يجهله معظم الأجانب: **حروف الجر الصومالية الأربعة الأساسية (`u` لـ/إلى، `ku` في/على/بـ، `ka` من/عن، `la` مع) لا تقف قبل الاسم مثل العربية والإنجليزية، بل تندمج داخل الحزمة الفعلية قبل الفعل مباشرةً (`u / ku / ka / la`)!!**، مع تركيب **أسماء الموضع المضافة (`dushiisa, hoostiisa, agtiisa, gudihiisa`)**!",
      formulas: [
        { labelAr: "حروف الجر الأربعة المهاجرة إلى ما قبل الفعل! (Prepositional Clitics before Verb!)", pattern: "لا تقل أبداً *Waxaan aadayaa u suuqa! (غلط!) — الصواب: Suuqa ayaan ku/u... مثلاً: 'أتيتُ من المنزل' ← Guriga ayaan KA imid! (جاءت ka = 'من' قبل الفعل imid لا قبل guriga!!). 'أكتب بالقلم' ← Qalinka ayaan KU qorayaa! (ku = 'بـ' قبل qorayaa!). 'أتحدث مع صديقي' ← Saaxiibkay ayaan LA hadlayaa! (la = 'مع' قبل الفعل!). 'أعطيته لـِ' ← U dhiib (u = 'إلى/لـِ' قبل الفعل!)." },
        { labelAr: "قاعدة الدمج الساحرة عندما يجتمع ضمير المفعول بحرف الجر قبل الفعل (i+ku=igu, ku+la=kula, u+la=ula!!)", pattern: "i + ku = igu (فيّ/عليّ/بي) · ku + la = kula (معكَ: Waan kula hadlayaa = أتحدث معك!) · i + ka = iga (مني: Iga raalli ahow = اعذرني!) · u + la = ula (من أجل + مع) · ku + ku = kugu!" },
        { labelAr: "أسماء المواضع الدقيقة المشتقة بملكية الغائب (-iisa مذكر / -eeda مؤنث!)", pattern: "miiska dushiisa (فوق الطاولة — dusha = السطح مؤنث أم مذكر? dul مذكر ← dushiisa / dusheeda!) · miiska hoostiisa (تحت الطاولة) · guriga hortiisa (أمام البيت) · guriga dhexdiisa (داخل البيت)." },
      ],
      examples: [
        { target: "Saaxiibkay ayaan maanta la hadlay, waxaana u sheegay warka cusub.", phonetic: "/saːˈħiːbkaj ... la hadˈlaj ... u ʃeːˈɡaj/", ar: "تحدثتُ اليوم مع (la قبل hadlay!) صديقي، وأخبرتُه (u قبل sheegay = أخبرته لـِ!) بالخبر الجديد." },
        { target: "Qalinka cusub ayaan warqadda ku qoray, gurigana waan ka baxay.", phonetic: "/ku qoˈraj ... ka baˈħaj/", ar: "كتبتُ الرسالةَ بالقلم الجديد (ku قبل qoray لا قبل qalinka!)، وخرجتُ من البيت (ka قبل baxay لا قبل guriga!)." },
        { target: "Buuggu wuxuu saaran yahay miiska dushiisa, shandadduna waa kursiga hoostiisa.", phonetic: "/ˈmiːska duˈʃiːsa ... hoːsˈtiːsa/", ar: "الكتاب موضوع فوق الطاولة (miiska dushiisa)، والحقيبة تحت الكرسي (kursiga hoostiisa)." },
      ],
      wrong: {
        wrong: "Waxaan ku qorayaa ku qalinka / Waan hadlayaa la saaxiibkay (وضع حروف الجر ku, ka, la, u قبل الاسم بدل وضعها في الحزمة الفعلية مباشرةً قبل الفعل!).",
        right: "Qalinka ayaan ku qorayaa. · Saaxiibkay ayaan la hadlayaa.",
        whyAr: "لا تسبق حروف الجر الأربعة (u, ku, ka, la) الأسماءَ المجرورة في الصومالية أبداً، بل تستقر حصراً داخل كتلة الصدارة الفعلية قبل الفعل مباشرة، وتندمج مع ضمائر المفعول (مثل ku+la → kula).",
      },
      quiz: {
        promptAr: "اختر الترتيب الصومالي السليم لعبارات 'خرجتُ من المدينة (magaalo + ka)، وتحدثتُ معكَ (ku + la)، وكتبتُ بالقلم (qalin + ku)':",
        correct: "Magaalada waan ka baxay, waan kula hadlay, qalinkana waan ku qoray.",
        distractors: ["Waan baxay ka magaalada, waan hadlay la adiga, waan qoray ku qalinka.", "Ka magaalada waan baxay, kula waan hadlay, ku qalinka waan qoray.", "Magaalada waan ku baxay, waan ula hadlay, qalinkana waan ka qoray."],
        explanationAr: "تأتي حروف الجر (ka = من، kula = معك، ku = بـ) داخل الحزمة قبل الفعل مباشرة لا قبل الاسم.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الصفات الصومالية تتبع الاسم وتأخذ لاحقة خاصة عندما تكون **نعتاً يتبع اسماً معرفاً أو يتضاعف أول مقطع فيها للجمع (`wanaagsan → wanaagsan / yar → yaryar / weyn → waaweyn / dheer → dhaadheer`!)**، كما تعمل الظروف بصياغة **si + صفة** (`si wanaagsan` = بشكل جيد) والمقارنة عبر حرف الجر الفعلي **`ka`** قبل الصفة!",
      formulas: [
        { labelAr: "الجمع بتكرار أول مقطع في الصفة الصومالية (Reduplication — من أجمل خصائص الصومالية!)", pattern: "مفرد: weyn (كبير) → جمع: waaweyn (كبار!) · yar (صغير) → yaryar (صغار!) · dheer (طويل) → dhaadheer (طوال!) · cusub → cuscusub · wanaagsan → wanwanaagsan! مثال: guryo waaweyn (بيوت كبيرة) · carruur yaryar (أطفال صغار)." },
        { labelAr: "المقارنة المدهشة باستخدام حرف الجر 'ka' (من/أكثر من) مباشرةً قبل الفعل الوصفي 'yahay'!", pattern: "لاحظ أن كثيراً من صفات الصومالية أفعال وصفية (Hybrid Adjectives)! ← Cali wuu ka dheer yahay Axmed (علي أطول من أحمد — دخول ka قبل الصفة!). وأكثر: ka wanaagsan (أفضل من) · ugu wanaagsan (الأفضل إطلاقاً — u + ku = ugu!!)." },
        { labelAr: "تكوين الظروف التام والقياسي: 'si [صفة]' (بطريقة...)!", pattern: "si fiican (جيداً) · si degdeg ah (بسرعة) · si tartiib ah (ببطء — عند الصفة الجامدة أو الاسمية نضيف أحياناً رابط الكينونة ah مثل si xirfad leh / si degdeg ah!)." },
      ],
      examples: [
        { target: "Magaaladan waxay leedahay guryo waaweyn iyo waddooyin dhaadheer oo nadiif ah.", phonetic: "/ˈɡurjo waːˈwejn ... dʰaːˈdʰeːr/", ar: "هذه المدينة فيها بيوت كبيرة (waaweyn مضاعف لجمع guryo!) وشوارع طويلة (dhaadheer لجمع waddooyin!) ونظيفة." },
        { target: "Cali wuu ka dheer yahay Axmed, laakiin Axmed baa ugu orod badan fasalka.", phonetic: "/ka dʰeːr jaˈhaj ... uˈɡu oˈrod baˈdan/", ar: "علي أطولُ من (ka قبل الصفة!) أحمد، لكن أحمد هو الأسرع ركضاً (ugu ... badan للتفضيل المطلق!) في الصف." },
        { target: "Fadlan si tartiib ah oo cad u hadal si aan kuu fahmo.", phonetic: "/si tarˈtiːb ah ... u haˈdal/", ar: "من فضلك تحدث (u قبل hadal!) ببطء (si tartiib ah) وبوضوح لكي أفهمك." },
      ],
      wrong: {
        wrong: "guryo weyn (إغفال مضاعفة الصفات الشائعة مع الجمع مثل waaweyn, yaryar, dhaadheer!). / wuu dheer yahay ka Axmed (وضع ka بعد الصفة؛ حرف الجر ka يسبق الصفة والفعل: wuu ka dheer yahay Axmed!).",
        right: "guryo waaweyn · carruur yaryar · Cali wuu ka dheer yahay Axmed.",
        whyAr: "تتضاعف المقاطع الأولى للصفات الأساسية الصومالية عند وصف أسماء جمع (weyn→waaweyn, yar→yaryar, dheer→dhaadheer)، ويسبق حرفا الجر ka (للمقارنة) و ugu (للتفضيل المطلق) الصفةَ والفعلَ مباشرة.",
      },
      quiz: {
        promptAr: "اختر التركيب الصومالي السليم لعبارة 'أولاد صغار (wiilal + yar جمع)، هذا البيت أكبر من ذاك (ka weyn)، وأفضل كتاب (ugu wanaagsan)':",
        correct: "Wiilal yaryar, gurigan wuu ka weyn yahay kaasi, buugga ugu wanaagsan.",
        distractors: ["Wiilal yar, gurigan wuu weyn yahay ka kaasi, buugga ka wanaagsan.", "Wiilal yaryar, gurigan wuu ugu weyn yahay kaasi, buugga oo wanaagsan.", "Wiilal waaweyn, gurigan wuu ku weyn yahay kaasi, buugga ka yar."],
        explanationAr: "تُجمع yar إلى yaryar، وتأتي أداة المقارنة ka قبل الصفة (ka weyn yahay)، وتأتي أداة التفضيل المطلق ugu (u+ku) قبل الصفة (ugu wanaagsan).",
      },
    },
    aspectPastHabits: {
      summaryAr: "النظام الزمني والجانبي الصومالي المدهش: التمييز بين **المضارع العام والعادة (`-aa`)** و**المضارع المستمر الراهن (`-ayaa`)**، و**الماضي البسيط (`-ay`)** مقابل **العادة الماضية الكلاسيكية بلاحقة `-i jiray` ('كنتُ معتاداً أن أفعل'!)** و**الماضي المستمر (`-ayay`)**!",
      formulas: [
        { labelAr: "الفرق الجوهري بين المضارع العام '-aa' والمضارع المستمر الراهن '-ayaa'", pattern: "Waxaan akhriyaa buugag (أقرأ كتباً عادةً/هوايةً — لاحقة -aa!) vs Waxaan akhrinayaa buug (أقرأ كتاباً الآن هذه اللحظة — لاحقة -ayaa!)." },
        { labelAr: "صيغة العادة الماضية الحصرية: 'المصدر (-i/-n) + jiray' ('كان معتاداً أن...')!", pattern: "Markii aan yaraa, maalin kasta waan ordi jiray (عندما كنتُ صغيراً، كنتُ أركضُ كل يوم — الجذر + لاحقة المصدر مع الفعل المساعد الجامد jiray/jirtay/jireen!). ونفيها: Ma ordi jirin (لم أكن معتاداً أن أركض — كل الأفعال الماضية المنفية تنتهي بـ -in!!)." },
        { labelAr: "الماضي المستمر '-ayay / -aysay' مقابل الاستمرار إلى الآن ('tan iyo' / 'muddo ... ah')", pattern: "Shalay markaad soo wacday, casho ayaan karinayay (أمس حين اتصلتَ كنتُ أطبخ العشاء — -ayay!) | Saddex sano ayaan halkan ku noolahay (أعيش هنا منذ 3 سنوات!)." },
      ],
      examples: [
        { target: "Carruurnimadaydii, xagaaga kasta badda ayaan ku dabaalan jirnay.", phonetic: "/dabaːˈlan dʒirˈnaj/", ar: "في طفولتي، كنا نعتاد السباحة (dabaalan jirnay — عادة ماضية!) في البحر كل صيف." },
        { target: "Hadda waxaan qorayaa warqad, laakiin subax kasta joornaalka ayaan akhriyaa.", phonetic: "/qoˈraːjaː ... aħriˈjaː/", ar: "الآن أكتب (مضارع مستمر -ayaa!) رسالة، ولكن كل صباح أقرأ (-aa عادة حاضرة!) الصحيفة." },
        { target: "Shan sano ayaan Muqdisho ku noolaa, haddana waxaan joogaa Nairobi.", phonetic: "/ʃan ˈsano ... ku noːˈlaː/", ar: "عشتُ خمس سنوات في مقديشو، والآن أقيمُ في نيروبي." },
      ],
      wrong: {
        wrong: "Ma orday jirin / Shalay ma tagay (في الصومالية تُسلب جميع علامات التصريف الشخصي في الماضي المنفي وتُختم كل الأشخاص بصيغة واحدة موحدة منتهية بـ -in بعد ma: Ma tegin / Ma arag / Ma jirin!). / Waan ordaa jiray (قبل jiray يأتي المصدر لا صيغة الحاضر -aa: ordi jiray!).",
        right: "Waan ordi jiray · Ma aan ordi jirin (o Ma ordi jirin) · Shalay ma tegin.",
        whyAr: "تتكون صيغة العادة الماضية في الصومالية من المصدر (-i أو -n) متبوعاً بالفعل المساعد المتصرف jiray/jirtay/jirnay؛ وفي النفي الماضي تتوحد كل الضمائر في صيغة جامدة مختومة بـ -in (مثل ma tegin, ma samayn, ma jirin).",
      },
      quiz: {
        promptAr: "اختر التصريف الصومالي السليم لـ 'كنا نذهب إلى المدرسة كل صباح (teg + عادة ماضية)، أما أمس فلم نذهب (ماضٍ منفي)':",
        correct: "Subax kasta dugsiga ayaan tegi jirnay, shalayse ma aannu tegin.",
        distractors: ["Subax kasta dugsiga waan tagnaa jirnay, shalay ma tagnay.", "Subax kasta dugsiga waan tegaynaa, shalay ma aannu tegay.", "Subax kasta dugsiga waan tegi jirin, shalay waan ma tegin."],
        explanationAr: "العادة الماضية تأخذ المصدر (tegi) + jirnay، والماضي المنفي يأخذ الصيغة الموحدة المختومة بـ -in (ma aannu tegin).",
      },
    },
    quantifiersAgreement: {
      summaryAr: "إعراب العدد والمعدود ومفاجآته الكوشية في الصومالية: **الاسم المعدود بعد أي رقم من 2 فأكثر يبقى مفرداً تماماً لا يُجمع أبداً!! (`shan buug` = خمسة كتب، لا *shan buugaag!)، غير أن المعدود بعد الرقم يتبع قواعد مطابقة جنسية مدهشة مع الفعل (`laba nin way yimaaddeen` مقابل صيغ أخرى)**، مع التمييز الصارم لجنس المفرد والجمع في الصومالية (**Polarity / تحوّل الجنس بالجمع!**)!",
      formulas: [
        { labelAr: "حتمية إفراد الاسم بعد الأعداد (2+) وأهمية 'hal / mid' للواحد!", pattern: "hal buug (كتاب واحد) · laba buug (كتابان — مفرد! ممنوع *laba buugaag!) · toban maalmood (عشرة أيام — لاحظ لاحقة المعدود الخاص -ood التي تضاف غالباً لأسماء الزمن والمقاييس المؤنثة: laba saacadood, saddex bilood, afar sano!)." },
        { labelAr: "ظاهرة القلب الجنسي المذهلة (Gender Polarity!) — المؤنث مفرداً قد يصبح مذكراً جمعاً والعكس!!", pattern: "buug (مذكر: buugga) ← جمع: buugaag (مذكر أو مؤنث? بوجه عام الأسماء المذكرة المكسرة والجمع بـ -o من مذكر تنقلب مؤنثة!! مثال: nin = رجل (مذكر: ninka) ← جمع: niman (مذكر: nimanka)؛ أما wiil = ولد (مذكر: wiilka) ← wiilal (مذكر)؛ لكن: baabuur (سيارة، مذكر: baabuurka) ← baabuurro (مؤنث: baabuurrada!) · hooyo (مؤنث: hooyada) ← hooyooyin (مذكر: hooyooyinka!!))." },
        { labelAr: "محددات الكمية والإفراد (mid kasta كل واحد، dhammaan جميع، in yar قليل، wax badan كثير)", pattern: "Arday kasta wuxuu haystaa hal buug (كل طالب لديه كتاب واحد — مفرد + فعل مفرد!) · Dad badan baa yimid (حضر أناس كثيرون — Dad اسم جمعي مذكر يأخذ فعلاً مفرداً مذكراً: dadku wuu yimid!!)." },
      ],
      examples: [
        { target: "Miiska waxaa saaran shan buug, saddex qalin, iyo laba saacadood.", phonetic: "/ʃan buːɡ ... ˈlaba saːʕaˈdoːd/", ar: "على الطاولة خمسة كتب (shan buug — مفرد!)، وثلاثة أقلام (saddex qalin — مفرد!)، وساعتان (ساعات وشهور وأيام تأخذ -ood: laba saacadood!)." },
        { target: "Dad badan baa shirka yimid, arday kastana su'aal buu weydiiyay.", phonetic: "/dad baˈdan baː ˈjimid/", ar: "حضر أناس كثيرون (Dad badan + فعل مفرد مذكر yimid!) للاجتماع، وسأل كل طالبٍ (arday kasta + فعل مفرد!) سؤالاً." },
        { target: "Hooyada wanaagsan iyo hooyooyinka kaleba way kulmeen.", phonetic: "/hoːˈjada ... hoːjoːˈjiŋka/", ar: "التقت الأم الطيبة (مؤنث: hooya-da!) والأمهات الأخريات (انقلب الجنس في الجمع لمذكر: hooyooyin-ka!!)." },
      ],
      wrong: {
        wrong: "shan buugaag / afar qalimaan (جمع الاسم بعد رقم من 2 فأعلى؛ يجب إفراد الاسم المعدود بعد الأعداد في الصومالية: shan buug, afar qalin!). / Arday kasta way yimaaddeen (استعمال فعل الجمع مع kasta أو مع dad الاسم الجمعي الذي يعامل مفرداً مذكراً: Dadku wuu yimid!).",
        right: "shan buug · afar qalin · laba bilood · Arday kasta wuu yimid.",
        whyAr: "يُجبر النحو الصومالي كل اسم معدود بعد رقم على البقاء بصيغته المفردة (مع إضافة -ood فقط لأسماء الوقت والمقاييس المؤنثة مثل bilood, saacadood)، كما يعامل كلمة dad (الناس) واسم التوزيع kasta بضمير المفرد.",
      },
      quiz: {
        promptAr: "طبّق قواعد العدد وإفراد المعدود والمقاييس الزمنية الصومالية في 'ثلاثة كتب، أربعة أشهر (bil)، وكل معلم (macallin kasta)':",
        correct: "Saddex buug, afar bilood, iyo macallin kasta wuu joogaa.",
        distractors: ["Saddex buugaag, afar bilo, iyo macallin kasta way joogaan.", "Saddex buugood, afar bil, iyo macallimiin kasta wuu joogaa.", "Saddex buugaagta, afar bilood, iyo dadka way joogaan."],
        explanationAr: "يبقى الاسم بعد الرقم مفرداً (saddex buug)، وتأخذ أسماء الشهور والوحدات بعد العدد اللاحقة -ood (afar bilood)، وتأخذ kasta فعلاً مفرداً (wuu joogaa).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "تحكّم حروف الجر المدمجة داخل الصومالية (**u / ku / ka / la**) في معاني الأفعال، حيث يقلب حرف الجر معنى الفعل جذرياً: مثلاً **`sheeg` (قل)** مع **`u`** ('أخبرْه')، **`tag` (اذهبْ)** مع **`ka`** ('غادرْ من')، **`ka hadal` ('تحدث عن') مقابل `la hadal` ('تحدث مع')**, و**`ka hel` ('يُعجب بـ' حرفياً: يحصل من!)** و**`ka cabso` ('يخاف من')**!",
      formulas: [
        { labelAr: "حساب تغير معنى الفعل بتغير حرف الجر المدمج قبله (المعجم الذهبي للمتعلم!)", pattern: "hadal (تكلم): la hadal (تحدث مع) vs ka hadal (تحدث عن موضوع!) · fiiri / eeg (انظر إلى — متعدٍّ مباشر!) · raadi (ابحث عن — متعدٍّ مباشر! لا تقل *u raadi?) vs sug (انتظر — مباشر!) · hel (جدْ!) vs ka hel (أحبَّ / أُعجب بـ: Waan ka helay = أعجبني جداً!!)." },
        { labelAr: "أفعال المشاعر والاعتماد بحرف الجر المسبق 'ka' و 'ku'", pattern: "ka baqo / ka cabso (يخاف من: Waxaan ka baqaa...!) · ku tiirsanow (يعتمد على!) · ku faraxsanow (يسعد بـ!) · ku kalsoonow (يثق بـ: Waan kugu kalsoonahay = أثق بك ← ku+ku = kugu!!)." },
        { labelAr: "توالي حرفَي جر مدمجَين داخل الحزمة (Cluster Rules: u+ka→uga، ku+ku→kugu، u+la→ula!)", pattern: "u + ka = uga (لأجل من / عن من: Maxaad uga tagtay? = لماذا غادرتَ منه؟!) · ku + ka = kaga! · i + ka = iga!" },
      ],
      examples: [
        { target: "Filimkii xalay waan ka helay, saaxiibkayna aad buu ugu farxay.", phonetic: "/waːn ka heˈlaj ... uˈɡu farˈħaj/", ar: "أعجبني جداً (ka helay = حصلتُ منه على استحسان!) فيلم البارحة، وفرح صديقي به كثيراً (u+ku → ugu farxay!)." },
        { target: "Waan kugu kalsoonahay, arrintana waan kaa caawin doonaa.", phonetic: "/waːn kuˈɡu kalsoːnaˈhaj ... kaː tʃaːˈwin/", ar: "أثقُ بكَ (ku+ku → kugu!)، وسأساعدك في (ku+ka → kaa!) هذا الأمر." },
        { target: "Ardaygu wuxuu ka baqayaa imtixaanka, laakiin macallinkiisu wuu u naxariistay.", phonetic: "/ka baqɑˈjaː ... u naħariːsˈtaj/", ar: "يخاف الطالب من (ka قبل baqayaa!) الامتحان، لكن معلمه تعاطف معه (u قبل فعل التعاطف!)." },
      ],
      wrong: {
        wrong: "Waan ka helayaa? لا، بل الخطأ الشهير: Waan uga helay أو Waan ku kalsoonahay adiga (تكرار الضمير المستقل بعد الفعل بدل دمجه داخل الحزمة kugu = أنتَ + في: Waan kugu kalsoonahay!). / u + ka بقاءهما منفصلين (يجب إدغام u+ka → uga و ku+ku → kugu!).",
        right: "Waan kugu kalsoonahay · Waan ka helay · Maxaad uga baxday?",
        whyAr: "تندمج حروف الجر المدمجة مع الضمائر وبعضها وفق قواعد صوتية إلزامية قبل الفعل: ku+ku تصير kugu، و u+ka تصير uga، و ku+ka تصير kaa؛ كما أن 'ka hel' تعني 'أُعجب بـ' لا 'أخذ من' فقط.",
      },
      quiz: {
        promptAr: "اختر الإدغامات وتلازم الأفعال الصومالية السليمة لعبارة 'أعجبني كتابُك (ka hel)، وأثق بكَ (ku + ku + kalsoonahay)، وسأتحدث معكَ (ku + la + hadli doonaa)':",
        correct: "Buuggaaga waan ka helay, waan kugu kalsoonahay, waana kula hadli doonaa.",
        distractors: ["Buuggaaga waan u helay, waan kuku kalsoonahay, waana la adiga hadli doonaa.", "Buuggaaga waan ku helay, waan uga kalsoonahay, waana kugu hadli doonaa.", "Buuggaaga waan la helay, waan kaa kalsoonahay, waana kula hadlaa."],
        explanationAr: "الإعجاب هو ka hel، والثقة بـ 'أنتَ' تدمج الضمير وحرف الجر ku+ku → kugu، والحديث معكَ يدمج ku+la → kula.",
      },
    },
    adverbialClauses: {
      summaryAr: "الربط المركب في الصومالية لجمل السبب والغاية والزمن والاستدراك: **السببية بـ `sababtoo ah / maxaa yeelay / maadaama`**، و**الغاية بـ `si (aan / aad / uu / ay)` متبوعةً حتماً بالمضارع المنصوب (Subjunctive `-o`!!)**، و**الاستدراك بـ `inkastoo`**، و**الزمن بـ `markii / markay`** مع بقاء أداة التركيز الإجبارية في الجملة الرئيسية!",
      formulas: [
        { labelAr: "الصيغة المنصوبة الإجبارية (-o/-aan/-id/-no) بعد أداة الغاية 'si' ('لكي') و'waa in' ('يجب أن')!", pattern: "لاحظ التحول الصوتي الفذ للمضارع بعد si / waa in: Waan baranayaa (أدرس — -aa) → si aan u barto! (لكي أدرسَ — تحول آخر الفعل إلى -o مع وجود u قبل الجذر أحياناً أو حذف -aa: aan tago، aad tagto، uu tago، aynu tagno، ay tagaan!!)." },
        { labelAr: "الزمن والسبب والاستدراك المنسق (marka/markii عندما، maadaama بما أن، inkastoo رغم أن!)", pattern: "Inkastoo roobku da'ayay, haddana waan baxnay (رغم أن المطر كان يهطل، إلا أننا خرجنا مع ذلك — لاحظ haddana في الجواب!) · Markii aan guriga imid, waan seexday (عندما وصلتُ للبيت، نمتُ — الجملة الرئيسية تحافظ على waa/baa!)." },
        { labelAr: "رابط 'sababtoo ah / maxaa yeelay' ('لأن' في وسط الجملة!)", pattern: "Ma imaan karin shalay, sababtoo ah waan xanuunsanaa (لم أستطع المجيء أمس لأنني كنتُ مريضاً)." },
      ],
      examples: [
        { target: "Maalin kasta waan dadaalaa si aan af-Soomaaliga si fiican ugu hadlo.", phonetic: "/si aːn ... uˈɡu hadˈlo/", ar: "أجتهد كل يوم لكي (si aan + منصوب منتهٍ بـ -o: hadlo!) أتحدث الصومالية جيداً." },
        { target: "Inkastoo wakhtigu koobnaa, haddana hawsha oo dhan waan dhammaynay.", phonetic: "/iŋkasˈtoː ... hadˈdana/", ar: "على الرغم من أن الوقت كان ضيقاً (Inkastoo)، إلا أننا مع ذلك (haddana) أنهينا كل العمل." },
        { target: "Maadaama aad daalan tahay, waxaa habboon inaad maanta nasato.", phonetic: "/maːˈdaːma aːd ... nasaˈto/", ar: "بما أنك (Maadaama) متعب، من المستحسن أن تستريح (ينا-أد + منصوب nasat-o!) اليوم." },
      ],
      wrong: {
        wrong: "si aan u hadlaa (إبقاء صيغة الإخبار -aa بعد أداة الغاية si؛ الصواب الصيغة المنصوبة منتهية بـ -o: si aan u hadlo / si aad u hadasho!). / Markii aan imid, waan? لا، بل نسيان أداة التصديق waa/baa في الجملة الرئيسية: *Markii aan imid, seexday (لا تخلو جملة رئيسية صومالية من waa/baa/ayaa!).",
        right: "si aan ugu hadlo · Markii aan imid, waan seexday.",
        whyAr: "تستوجب أداة الغاية 'si + ضمير' الصيغة الإنشائية (Subjunctive) المختومة بـ -o (للمفرد ونحن بـ -no)، وتلتزم الجملة الرئيسية بعدها وجود علامة الإخبار والتركيز (waa / waxaa / baa).",
      },
      quiz: {
        promptAr: "اختر الجملة الصومالية الصحيحة لـ 'على الرغم من أن الجو بارد (inkastoo قريب)، أخرجُ لكي أشتري خبزاً (si aan + iibsado)':",
        correct: "Inkastoo cimiladu qabow tahay, haddana waan baxayaa si aan rooti u soo iibsado.",
        distractors: ["Inkastoo cimiladu qabow tahay, baxayaa si aan rooti iibsadaa.", "Sababtoo ah cimiladu qabow tahay, haddana bixi si aad u iibsado.", "Maadaama cimiladu qabow weeye, waan baxaa si waa iibsaday."],
        explanationAr: "يُجيب الاستدراك بـ haddana مع أداة التصديق waan في الجملة الرئيسية، وتأخذ الغاية بعد si aan الصيغة المنصوبة المنتهية بـ -o (iibsado).",
      },
    },
    wishesConditionals: {
      summaryAr: "الشرط والتمني والندم في الصومالية عبر بنية **Haddii ('إذا/لو')** للشرط الواقعي بـ **-o (منصوب!)**، والشرط غير الواقعي والندم الماضي بـ **Haddii ... lahaa / lahayd (`would have` — باستخدام الفعل المساعد الشرطي `-i lahaa` في الجواب!!)**، وصيغ التمني بـ **Alla maxaan jeclaan lahaa / Hadday suurtogal tahay**!",
      formulas: [
        { labelAr: "حساب الشرطين الصوماليين: الواقعي (haddii + منصوب، جواب مستقبل -i doonaa) vs الندم المستحيل (haddii + ماضٍ، جواب -i lahaa!!)", pattern: "1) واقعي محتمل: Haddii aad timaaddo, waan ku sugayaa (إن تأتِ — منصوب من iman: aad timaaddo! — فسأنتظرك). 2) غير واقع أو ندم ماضٍ: Haddii aan shalay ogaan lahaa, ma aan sameeyeen! (لو كنتُ أعلم أمس، لما فعلتُ ذلك — لاحظ: المصدر + lahaa = 'لكانَ فعلَ'، وفي النفي: ma ... -een!! مثلاً: ma aan sameeyeen / ma aan tegeen = لما ذهبتُ!)." },
        { labelAr: "تمني المستحيل والآمال بـ 'Waxaan jeclaan lahaa inaan...' و 'Ilaahay ha...'", pattern: "Waxaan jeclaan lahaa inaan hadda fasax ku jiro! (كنتُ أودّ لو كنتُ في إجازة الآن!) · Ilaahay ha kuu fududeeyo! (يسّر الله لك!)." },
        { labelAr: "الشرط الاستثنائي ('haddii kale' وإلا، 'haddii aan ... -in' ما لم)", pattern: "Horay u soco, haddii kale waad habsaami doontaa! (تقدّم سريعاً، وإلا فستتأخر!) · Haddii aanad caawin (ما لم تساعد)، ma dhammaanayo." },
      ],
      examples: [
        { target: "Haddii aan waqti heli lahaa, safarkaas dheer waan kula raaci lahaa.", phonetic: "/hadˈdiː aːn ... heˈli laˈhaː ... raːtʃi laˈhaː/", ar: "لو كنتُ سأجد وقتاً (heli lahaa)، لرافقتُك (raaci lahaa!) في تلك الرحلة الطويلة." },
        { target: "Haddii aad berrito wakhti hesho, fadlan ila soo xiriir si aan u kulanno.", phonetic: "/hadˈdiː aːd ... heˈʃo/", ar: "إن وجدتَ وقتاً غداً (منصوب hesh-o بعد haddii!)، من فضلك تواصل معي لكي نلتقي." },
        { target: "Haddii aanan shalay ku arag, warqadda ma aan helaynin (أو ma heleen).", phonetic: "/ma aːn heˈleːn/", ar: "لو لم أرك أمس، لما حصلتُ (النفي غير الواقعي بلاحقة -een: ma heleen!) على الرسالة." },
      ],
      wrong: {
        wrong: "Haddii aan heli jiray (خلط العادة الماضية jiray مع الشرط الافتراضي lahaa؛ الشرط والندم يستعملان المصدر + lahaa/lahayd/lahayn لا jiray!). / Haddii aad helaysaa (بعد haddii للشرط المحتمل نأخذ الصيغة المنصوبة -o مثل hesho لا -aysaa!).",
        right: "Haddii aan heli lahaa, waan tagi lahaa. · Haddii aad hesho.",
        whyAr: "تأخذ أداة الشرط haddii في الاحتمال المستقبلي الفعلَ بصيغته المنصوبة (-o: hesho, timaaddo)؛ وفي الشرط المستحيل أو الندم تأخذ التركيب المركب (المصدر + lahaa) في المثبت، واللاحقة (-een) مع أداة النفي في المنفي (ma tegeen).",
      },
      quiz: {
        promptAr: "اختر الصيغة الصومالية السليمة للندم الماضي 'لو كنتُ أعلمُ هذا (ogaan lahaa)، لما جئتُ أمس (ماضٍ افتراضي منفي)':",
        correct: "Haddii aan taas ogaan lahaa, shalay ma aan imaadeen.",
        distractors: ["Haddii aan taas ogaan jiray, shalay ma aan iman.", "Haddii aan taas ogahay, shalay waan imaan doonaa.", "Haddii aad taas ogaato, shalay ma aad tegeen lahaa."],
        explanationAr: "يتركب الشرط غير الواقعي المثبت من المصدر + lahaa (ogaan lahaa)، وجوابه المنفي في الندم باللاحقة الصومالية الافتراضية -een (ma aan imaadeen).",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "تاجُ النحو الصومالي الذي يفسّر 90% من بنية الجملة: **نظام جزيئات التركيز الإجبارية (`waa` للخبر الفعلي، `baa / ayaa` لتأكيد الاسم السابق لها، `waxaa` لتقديم التركيز لآخر الجملة مثل الجملة المقطوعة!)**؛ كل جملة صومالية خبرية لا بدّ فيها من إحدى هذه الجزيئات الثلاث وتأثيرها الصارم على مطابقة الفعل!!",
      formulas: [
        { labelAr: "تغير مطابقة الفعل العجيب عندما تُركّز الفاعل بـ 'baa / ayaa' (قاعدة الاختزال Anti-Agreement!!)", pattern: "قانون صومالي ذهبي فريد!: 1) الجملة العادية (waa): Wiilashu way imaanayaan (الأولاد قادمون — الفعل بالجمع!). 2) لكن إذا ركّزتَ الفاعل الجمعي بـ baa/ayaa وقلت 'الأولادُ هُم القادمون' (Wiilasha ayaa...): يتجمد الفعل ويصبح بصيغة المفرد المذكر المختصرة تماماً!! مثال: Wiilasha ayaa yimid (لا *yimaaddeen!!) · Gabdhaha baa wax akhriya (لا *akhriyaan!!)." },
        { labelAr: "حساب 'waxaa' العبقري لتأخير الفكرة المهمة إلى آخر الجملة (Clefting with waxaa!)", pattern: "Waxaan doonayaa inaan tago = أريد أن أذهب | Waxaa yimid macallinka! (حضرَ المعلمُ — بوضع المعلم في نهاية الجملة ووضع علامة رفع/فاعل -u عليه إن لزم أو الإبقاء بالتركيز: Waxaa buugga qoray Cali = الذي كتب الكتاب هو علي!)." },
        { labelAr: "حذف أداة الوصل: الموصول بالصومالية ليس له 'الذي' غالباً بل علامة الفاعل والربط 'oo' (للتوضيح غير المقيّد) أو وصل مباشر!", pattern: "Ninka buugga qoray (الرجل الذي كتب الكتاب — بدون أداة وصل بينهما!) مقابل Ninkii oo faraxsan (الرجل، وهو سعيد — بـ oo!)." },
      ],
      examples: [
        { target: "Ardayda fasalkan ayaa maanta ku guulaystay abaalmarinta koowaad.", phonetic: "/ardajˈda ... aˈjaː ... ku ɡuːlajˈstaj/", ar: "طلاب هذا الصف هم مَن فازوا (فعل مفرد مختزل guulaystay رغم جمع الفاعل ardayda لأن baa/ayaa ركزت الفاعل!) بالجائزة الأولى اليوم." },
        { target: "Waxaa mashruucan muhiimka ah hirgeliyay dhalinyarada magaalada.", phonetic: "/waˈħaː ... hirɡeliˈjaj/", ar: "إن مَن نفّذ هذا المشروع المهم هم شباب المدينة (صيغة waxaa المبرزة للفاعل في آخر الجملة!)." },
        { target: "Qofka sida daacadda ah u shaqeeya mar walba wuu guulaystaa.", phonetic: "/ˈqofka ... u ʃaqeːˈja/", ar: "الشخص الذي يعمل (وصل مباشر دون كلمة 'الذي' مع تغير النغمة والتنغيم!) بإخلاص ينجح دائماً." },
      ],
      wrong: {
        wrong: "Ardayda baa maanta yimaaddeen / guulaysteen (تصريف الفعل بالجمع عندما يكون الفاعل الجمعي مركزاً مباشرةً بـ baa/ayaa؛ يجب أن يأتي الفعل بصيغة التركيز المختزلة المفردة: yimid / guulaystay!). / Ninka shaqeeyay ayaa wuu yimid (دمج baa/ayaa مع waa في جملة رئيسية واحدة — ممنوع وجود أداتي تركيز في جملة رئيسية!).",
        right: "Ardayda ayaa guulaystay (مختزل مفرد) · Ninka shaqeeyay ayaa yimid.",
        whyAr: "تمنع الصومالية وجود أداتي تركيز (waa + baa/ayaa/waxaa) معاً في جملة بسيطة واحدة؛ وعندما يكون الفاعل هو الجزء المركّز بـ baa/ayaa (حتى لو كان جمعاً أو مؤنثاً)، يتقلص الفعل إلى صيغته المفردة المذكرة المختزلة (yimid، guulaystay، qoray).",
      },
      quiz: {
        promptAr: "اختر الجملة الصومالية التي تطبق قانون تركيز الفاعل الجمعي (macallimiinta + ayaa) وتجنب تكرار أدوات التركيز:",
        correct: "Macallimiinta dugsigan ayaa carruurta wax u dhiga.",
        distractors: ["Macallimiinta dugsigan ayaa carruurta way u dhigaan.", "Macallimiinta dugsigan baa carruurta wax u dhigaan.", "Waxaa macallimiinta waa carruurta wax u dhiga."],
        explanationAr: "وجود أداة التركيز ayaa على الفاعل الجمعي (macallimiinta) يلزم الفعل بصيغة المفرد المختزلة (dhiga لا *dhigaan)، ويمنع وضع waa معه.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "العمق الصرفي للغة الصومالية في الاشتقاق القياسي من الجذور: تحويل الأفعال إلى أسماء مجردة ومِهَن بـ **`-nimo`** (مثل `Soomaalinimo, madaxbannaanimo`), وبـ **`-tooy-o / -aansho / -itaan`**, وأبنية الأفعال الأربعة الكوشية (**المجرد -0، التعدية `-i / -is`، المطاوعة لنفسه `-o / -so`، والانعكاس/الصفة `-san / -ow`**)!",
      formulas: [
        { labelAr: "حساب الأوزان الفعلية الكوشية الأربعة من جذر واحد (مثال 'bar' يعلم / 'nadiif' نظيف)", pattern: "1) مجرد/متعدٍّ: bar (علّمْ) vs baro (تعلّمْ لنفسك — لاحقة -o/-t-o للمصلحة الذاتية الوسطية!). 2) تعدية وسببية '-i / -si': fahan (افهمْ) → fahamsii (فهّمْ غيرك!) · nadiif (نظيف) → nadiifi (نظّفْ!). 3) الصفة المتصفة/المبنية بـ '-san / -an': fur (افتحْ) → furan (مفتوح!) · xir → xiran (مغلق!) · buux → buuxa (ممتلئ!)." },
        { labelAr: "لواحق التجريد والصفة والانتماء (-nimo, -daro, -la'aan, -le)", pattern: "madaxbannaani / xorriyad (حرية) · saaxiibtinimo (صداقة: saaxiib + nimo!) · nabadgelyo (أمان) · aqoon-daro / biyo-la'aan (انعدام المياه — -la'aan = بلا/انعدام!) · xirfadle (ماهر/حرفي — -le = صاحب!)." },
        { labelAr: "أسماء المصدر المصاغة من أفعال الفئتين الأولى والثانية (-id, -in, -sho)", pattern: "qor → qorid / qoraal (كتابة) · baro → barasho (تعلُّم: -sho للمنتهي بـ -o!) · akhri → akhris (قراءة)." },
      ],
      examples: [
        { target: "Waxbarashada iyo saaxiibtinimadu waxay xoojiyaan horumarka bulshada.", phonetic: "/waħbaraˈʃada ijo saːħiːbtinimaˈdu/", ar: "التعليم/التعلم (wax-bar-asho-da!) والصداقة (saaxiibti-nimo!) يقوّيان تقدّم (horu-mar) المجتمع." },
        { target: "Albaabku wuu furan yahay, laakiin daaqaduhu way xiran yihiin.", phonetic: "/fuˈran jaˈhaj ... ħiˈran jiˈhiːn/", ar: "الباب مفتوح (fur + -an!)، لكن النوافذ مغلقة (xir + -an!)." },
        { target: "Macallinku ardayda wuu fahamsiiyay casharka, kaddibna wuu u nadiifiyay sabbuuradda.", phonetic: "/fahamsiːˈjaj ... nadiːfiˈjaj/", ar: "فهّم المعلمُ (faham-sii-yay بالتعدية!) الطلابَ الدرسَ، ثم نظّفَ (nadiif-iy-ay بالتعدية من صفة!) السبورة." },
      ],
      wrong: {
        wrong: "Waan baraa af-Soomaali (الخلط بين bar 'علّم غيرك' و baro 'تعلّم لنفسك': من يتعلم يقول Waan bartaa أو Waan baranayaa بالوسطية، لا *baraa = أعلّم!). / furan? لا، من xir نقول xiran لا *xirsan.",
        right: "Waan baranayaa (أتعلم) vs Waan ku barayaa (أعلّمك) · Albaabku wuu xiran yahay.",
        whyAr: "يفرّق الصرف الصومالي بصرامة بين الفعل المتعدي للغير (-0 / -i: bar = علّمْ) وبين الصيغة الوسطية للمنفعة الذاتية (-o / -at / -an: baro = تعلّمْ، iibso = اشترِ لنفسك)، كما تُبنى أسماء المفعول الوصفية غالباً بـ -an أو -san.",
      },
      quiz: {
        promptAr: "اختر المشتقات الصومالية السليمة: 1) أتعلّمُ الآن (من baro)، 2) أفهّمكَ (من faham + تعدية)، 3) الصداقة (saaxiib + تجريد)، 4) الباب مغلق (xir):",
        correct: "Waan baranayaa · Waan ku fahamsiinayaa · Saaxiibtinimo · Albaabku wuu xiran yahay",
        distractors: ["Waan barayaa · Waan ku fahmayaa · Saaxiibla'aan · Albaabku wuu xirsan yahay", "Waan barooyaa · Waan kugu fahmayaa · Saaxiibsheeg · Albaabku wuu xiray", "Waan baranayaa · Waan ku fahansan · Saaxiibnimo · Albaabku wuu xiriyay"],
        explanationAr: "التعلم الذاتي يأتي بالوسطية (baranayaa)، والتفهيم بالتعدية (fahamsiinayaa)، والتجريد بـ -nimo (saaxiibtinimo)، وحالة الإغلاق بـ -an (xiran).",
      },
    },
    punctuationMechanics: {
      summaryAr: "الكتابة الصومالية اللاتينية الرسمية المعتمدة عام 1972 وقواعدها التمييزية الدقيقة: **سر الحروف الصوتية المزدوجة للطول (`aa, ee, ii, oo, uu`) التي تقلب المعنى تماماً (`bar` علّم vs `baar` فتش؛ `kor` فوق vs `koor` جرس)**، وتهجئة الصوت الحلقي **`c` (ع)** و **`x` (ح)** و **`q` (ق)** و **`kh` (خ)** و **`dh` (د مطبقة)**، والهمزة المقطعة **`'`** (`su'aal, go'aan`)، مع قواعد **إعراب الفاعل (`-u` / `-i`) وعطف الإضافة (`oo` مقابل `iyo`)**!",
      formulas: [
        { labelAr: "حساب التمييز القاطع بالصوائت الطويلة (Double Vowels) والصامتَين 'c / x / dh'!", pattern: "لا يُهمل التضعيف أبداً في الصومالية: bari (شرق/نَجُوَ) vs baari (بارّ/باحث) vs barri/berri (غداً!) | dhib (مصيبة) vs dib (إلى الوراء) | cali / Caasha (c = عين عربية!) · Xasan / xafiis (x = حاء عربية!) · Quraan / qalin (q = قاف) · khamis (خ)." },
        { labelAr: "متى تتحول أداة التعريف '-ka/-ta' إلى '-ku/-tu'؟ (قانون إعراب الفاعل الصومالي: Subject Case!)", pattern: "اسم فاعل لم يُركز بـ baa/ayaa ويجيء قبل waa أو بعدها يأخذ علامة الفاعل -u (أو -i للمنتهية بمتحرك مؤنث أو صفة!!): Nin-ka (مفعول/مضاف) ← Nin-ku wuu yimid (الرجل جاء — تحولت -ka إلى -ku لأنه فاعل غير مركز بـ baa!) · Hooya-da → Hooya-du way timid (-da → -du!) · إذا كانت الكلمة نعتاً مؤنثاً في محل فاعل تنتهي بـ -i: Naag dheer-i way timid!." },
        { labelAr: "أخطر خطأ إملائي ونحوي: متى نربط بـ 'iyo' ومتى نربط بـ 'oo' ومتى بـ '-na'؟!", pattern: "1) 'iyo' = تربط اسمين معاً فقط! (Cali iyo Axmed = علي وأحمد، كتاب وقلم!). 2) 'oo' = تربط صفتين، أو اسماً بصفته، أو فعلين متعاقبين للفاعل نفسه (dheer oo qurux badan = طويل وجميل! — ممنوع *iyo هنا!). 3) '-na' = 'و/أما' لربط جملتين كاملتين (ملصقة بنهاية الكلمة الأولى!): Anigu waan tegay, adiguna waad joogtay!" },
      ],
      examples: [
        { target: "Macallinku wuxuu qoray cashar cusub oo muhiim ah, ardayduna way akhriyeen.", phonetic: "/maʕalːiŋˈku ... iːjo? naː ... ˈardajˈduna/", ar: "كتب المعلمُ (macallin-ku بحرف -u للفاعل!) درساً جديداً ومهماً (ربط صفتين بـ oo لا iyo!)، وقرأه الطلاب (ربط جملتين بملحق -na: ardaydu-na!)." },
        { target: "Xasan iyo Caasha waxay ka wada hadleen su'aalihii imtixaanka iyo go'aanka cusub.", phonetic: "/ħaˈsan iˈjo ʕaːˈʃa ... suˈʔaːlihii/", ar: "تحدث حسن (X) وعائشة (C) — ربط اسمين بـ iyo! — عن أسئلة (الهمزة ' في su'aal!) الامتحان والقرار (go'aan بالهمزة!) الجديد." },
        { target: "Berrito waxaan booqan doonaa xafiiska cusub ee magaalada dhexe.", phonetic: "/berːiˈto ... boːˈqan/", ar: "غداً (berrito بمضاعفة r!) سأزور (booqan بطول oo!) المكتب الجديد للمدينة (ربط نعت معرّف بـ ee لا oo!)." },
      ],
      wrong: {
        wrong: "Cali oo Axmed way yimaaddeen (استعمال oo لربط اسمين مستقلين؛ ربط الأسماء يستوجب iyo!). / Wanaagsan iyo qurux badan (استعمال iyo لربط صفتين؛ ربط الصفات أو الجمل الفعلية المتعاقبة يستوجب oo!). / Macallinka wuu yimid (إهمال قلب -ka إلى علامة الفاعل -ku عند ورود الفاعل مع waa!).",
        right: "Cali iyo Axmed · wanaagsan oo qurux badan · Macallinku wuu yimid.",
        whyAr: "تفرّق الصومالية بصرامة بين عطف الأسماء (iyo) وعطف الصفات والأفعال (oo) وعطف الجمل (-na)، كما تُظهر علامة إعراب الفاعل (-u/-i) على الاسم الفاعل غير المركّز بـ baa/ayaa، وتلتزم كتابة الصوائت الطويلة مزدوجةً والهمزة المقطعة بالفاصلة العليا.",
      },
      quiz: {
        promptAr: "اختر الجملة الصومالية التي تراعي إعراب الفاعل (-u)، والفرق بين iyo / oo / -na، والإملاء الرسمي بدقة:",
        correct: "Wiilku wuxuu akhriyay buug dheer oo xiiso leh, walaashiisna way dhagaysatay.",
        distractors: ["Wiilka wuxuu akhriyay buug dher iyo xiiso leh, walaashiis iyo way dhagaysatay.", "Wiilku wuxuu akhriyay buug dheer iyo xiiso leh, walaashiis oo way dhagaysatay.", "Wiilka oo wuxuu akhriyay buug dheer na xiiso leh, walaashiisna dhagaysatay."],
        explanationAr: "يأخذ الفاعل غير المركّز بـ baa اللاحقة -u (Wiilku)، وتربط oo بين الصفتين (dheer oo xiiso leh)، وتربط -na الجملة الثانية المعطوفة (walaashiis-na).",
      },
    },
  },
  {
    lang: "pcm",
    nameAr: "البدجن النيجيرية",
    pronounMatrix: {
      summaryAr: "الضمائر الواضحة والمبسطة في البدجن النيجيرية (**Naija — WAZOBIA/Standard Orthography**): **لا تغير جنساً في الغائب أبداً** (**`e / im`** للهو والهي وغير العاقل!)، مع التفريق الحاد بين ضمير الفاعل والمفعول (**`I/me`, `you/you`, `e/am`, `we/us`, `una/una`, `dem/dem`**!) والجمع التام للمخاطَبين بالكنز النيجيري **`una`**!",
      formulas: [
        { labelAr: "الجدول الحديدي للضمائر الستة (لاحظ: ضمير المخاطَب الجمع الفذ 'una'، والمفعول الغائب 'am'!)", pattern: "1) فاعل: I (أنا) · you (أنتَ/أنتِ) · e / im (هو/هي/هو لغير العاقل — وتأتي e قبل الفعل!) · we (نحن) · una (أنتم! من الإيغبو/الأصلية، مهمة جداً!) · dem (هم/هن!). 2) مفعول: me · you · am (هو/هي/ه: I see am = رأيتُه/ـا/ـه! تُكتب am منفصلة!) · us · una · dem!" },
        { labelAr: "ضمائر الملكية أمام الاسم وبعده (my, your, im, our, una, dem!)", pattern: "my house (بيتي) · your book (كتابك) · im phone (هاتفه/هاتفها — im لا *his/her في البدجن الأصيلة!) · our mama (أمنا) · una school (مدرستكم!) · dem pikin (أبناؤهم!). وللملكية المستقلة: my own / your own / im own (ملكي/ملكه)." },
        { labelAr: "التوكيد والانعكاس بـ 'sef' (بدون تغيير الجذر: myself → mysef / myself، والناس: demsef!)", pattern: "I do am myself (فعلتُه بنفسي) · E dey talk to imsef (يتحدث مع نفسه) · Una do am unaself / unasef!." },
      ],
      examples: [
        { target: "I don see am for market, and e tell me say una go come tomorrow.", phonetic: "/aɪ dɔn si am fɔ ˈmakɛt ... ˈuna ɡo kʌm/", ar: "لقد رأيتُه/رأيتُها (I don see am!) في السوق، وأخبرني (e tell me say) أنكم أنتم جميعاً (una) ستأتون غداً." },
        { target: "Im mama dey cook for house while dem papa dey wash im car.", phonetic: "/im ˈmama de kuk ... dɛm ˈpapa/", ar: "أمُّه/أمُّها (im mama!) تطبخ في البيت بينما أبوهم (dem papa!) يغسل سيارته (im car)." },
        { target: "No worry, we go fix dis problem by oursef, no need to call dem.", phonetic: "/wi ɡo fiks ... aˈwasɛf/", ar: "لا تقلق، سنصلح هذه المشكلة بأنفسنا (by oursef)، لا داعي للاتصال بهم (call dem)." },
      ],
      wrong: {
        wrong: "She tell I / I see im yesterday (في ضمير الفاعل الأصيل نستعمل e أو im، أما في موضع المفعول المفرد الغائب فنستعمل am وليس him/her/im: I see am! ولا تقل *I see he!). / Your all come (المخاطب الجمع النيجيري القياسي هو una، لا *y'all أو *you guys في البدجن الأصيلة!).",
        right: "E tell me · I see am · Una welcome! · Dem house.",
        whyAr: "يستعمل ضمير المفعول الغائب المفرد في البدجن النيجيرية الكلمة المميزة am (للعاقل وغير العاقل والمذكر والمؤنث)، ويُعبر عن الجمع المخاطَب بالضمير الصريح una، وتسبق im (للملكية الغائبة) و dem (للملكية الجمع) الاسمَ مباشرة.",
      },
      quiz: {
        promptAr: "اختر الضمائر البدجنية الأصيلة لعبارة 'أعطيتُه (am) كتابَهم (dem book)، ومتى ستأتون أنتم (una)؟':",
        correct: "I give am dem book, and when una go come?",
        distractors: ["I give him their book, and when yous go come?", "Me give he dem book, and when una come?", "I give im they book, and when them go come?"],
        explanationAr: "ضمير المفعول الغائب المفرد هو am، وملكية الجمع dem (dem book)، وضمير المخاطب الجمع هو una.",
      },
    },
    questionMatrix: {
      summaryAr: "تركيب الأسئلة في البدجن النيجيرية بأسلوب مباشر فصيح لا يقلب الفاعل والفعل أبداً: سؤال (نعم/لا) عبر **النغمة الصاعدة في النهاية أو إضافة التذييل `abi?` / `no be so?`**، وأدوات الاستفهام المتصدرة بمرونة أو المؤخرة للتوكيد (**who, wetin, where, when, how, why, which, how many/much**), وأشهر تحية بدجنية: **How you dey?**!",
      formulas: [
        { labelAr: "حظر 'do/does/did' المساعدة الإنجليزية! سؤال (نعم/لا) بدون قلب ولا do!", pattern: "خطأ مترجم من الإنجليزية: *Do you sabi am? (لا!). الصواب البدجني المباشر: You sabi am? / You don chop? (هل أكلتَ؟ — فقط رفع نغمة الصوت أو تذييل: You don chop, abi? = أكلتَ، أليس كذلك؟!)." },
        { labelAr: "أدوات الاستفهام البدجنية الثابتة (وخصوصاً 'wetin' = ماذا، و 'which kind' / 'how far'!)", pattern: "Wetin? (ماذا! — من أشهر كلمات البدجن: Wetin dey happen? = ما الذي يحدث؟ Wetin be your name?) · Who? (مَن: Who be dat?!) · Where? (أين: Where you dey go?) · How? (كيف: How you dey? / How body?) · Why? (لماذا: Why you dey laugh?) · How much / How many?." },
        { labelAr: "السؤال التذييلي المحبوب 'abi?' و 'shey?' (بداية أو نهاية للتأكيد!)", pattern: "Shey you go come tomorrow? (أحقاً ستأتي غداً؟ — shey في البداية!) · You dey go house now, abi? (أنت ذاهب للبيت الآن، صحيح؟ — abi في النهاية!)." },
      ],
      examples: [
        { target: "Wetin you dey find for inside my bag since morning?", phonetic: "/ˈwetin ju de faɪnd/", ar: "ماذا (Wetin — بدون do/are!) تبحثُ عنه داخل حقيبتي منذ الصباح؟" },
        { target: "Shey una don finish di work wey oga give una, abi?", phonetic: "/ʃe ˈuna dɔn ˈfiniʃ ... aˈbi/", ar: "هل أنهيتم (Shey... دون have/did!) العمل الذي أعطاه لكم المدير (oga)، أليس كذلك (abi)؟" },
        { target: "Where you dey go now, and when you go come back?", phonetic: "/wɛ ju de ɡo ... wɛn ju ɡo/", ar: "إلى أين أنت ذاهب الآن (Where you dey go — بلا قلب ولا are!) ومتى ستعود (when you go come back)؟" },
      ],
      wrong: {
        wrong: "What are you doing? / Did you eat? / Where are you going? (استعمال أفعال مساعدة إنجليزية do/did/are داخل البدجن بدلاً من أدوات البدجن wetin و مؤشرات الزمن dey/don/bin!).",
        right: "Wetin you dey do? · You don chop? · Where you dey go?",
        whyAr: "تستغني البدجن النيجيرية عن انقلاب الفاعل والفعل وعن الأفعال المساعدة الإنجليزية (do/did/is/are) في السؤال، وتعتمد حصراً على wetin وأدوات التوكيد البدجنية (shey, abi) وعلامات الزمن (dey, don, go).",
      },
      quiz: {
        promptAr: "اختر الأسئلة البدجنية الأصيلة لمعنى 'ماذا تفعل هنا؟ وهل تناولتَ الغداء بالفعل، أليس كذلك؟':",
        correct: "Wetin you dey do here, and you don chop, abi?",
        distractors: ["What are you doing here, and did you ate, isn't it?", "Wetin are you do here, and you have chop, abi?", "How you dey do here, and do you don chop, shey?"],
        explanationAr: "تُستخدم wetin + فاعل + dey + فعل لـ 'ماذا تفعل'، و don لـ 'فعلَ بالفعل'، و abi للتذييل 'أليس كذلك' بدون do/are.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "النظام الفذ لحروف الجر في البدجن النيجيرية: **حرف الجر الشامل متعدد المهام `for` (يحل محل in, on, at, to, from أحياناً!)**، المدعوم بأسماء المواضع المباشرة (`for inside`, `for top`, `for under`, `for front`, `for back`)، وحروف **`make`** / **`give`** / **`reach`** / **`from`**, حيث يبقى الفعل والضمير بسيطين واضحين!",
      formulas: [
        { labelAr: "معجزة 'for' الجامعة في البدجن النيجيرية (في / على / إلى / عند!)", pattern: "E dey for house (هو في البيت — مكان ثابت!) · Put am for table (ضعه على الطاولة!) · I dey go for market / I dey go market (مع أفعال الحركة، قد تُذكر for أو تسقط!) · Come for evening (تعالَ في المساء — زمان أيضاً!)." },
        { labelAr: "حروف الموضع المركبة بـ 'for + موضع' (سهلة ودقيقة لا تخطئ أبداً!)", pattern: "for top (فوق: for top table أو on top of → for top di table!) · for under (تحت: for under bed!) · for inside (داخل: for inside room!) · for outside (خارج) · for front / for back (أمام/خلف) · near / close to (قريب من)." },
        { labelAr: "من - إلى - بواسطة - مع (from / reach / with / take)", pattern: "from Lagos go Abuja (من لاغوس إلى أبوجا) · Use key / Take key open door (بدل with بالأداة التسلسلية take: I take key open di door = فتحتُ الباب بالمفتاح!!)." },
      ],
      examples: [
        { target: "My phone dey for top table, while my shoes dey for under bed.", phonetic: "/maɪ fon de fɔ tɔp ˈtebu/", ar: "هاتفي فوق الطاولة (for top table)، بينما حذائي تحت السرير (for under bed)." },
        { target: "We comot from Ibadan for morning reach Lagos for afternoon.", phonetic: "/wi kɔˈmɔt frɔm ... ritʃ/", ar: "غادرنا من (comot from) إبادان في الصباح (for morning!) ووصلنا (reach) لاغوس في الظهيرة (for afternoon!)." },
        { target: "Make you wait for me for front of di school gate after class.", phonetic: "/wet fɔ mi fɔ frɔnt/", ar: "انتظرني (wait for me!) أمام (for front of) بوابة المدرسة بعد الدرس." },
      ],
      wrong: {
        wrong: "My phone dey in di table / on top of the table باللهجة المتكلفة فقط، أو حذف dey في الجملة المكانية: *My phone for table (لا تسقط copula المكان dey مع الجملة المكانية!).",
        right: "My phone dey for top di table. · E dey for house.",
        whyAr: "تؤدي 'for' وظائف حروف الجر المكانية والزمانية (in/on/at/to)، وتُحدَّد بالتحديد عبر (for top, for under, for inside)؛ لكن لا بدّ في الجمل الخبرية المكانية من وجود فعل التواجد المكاني الثابت dey.",
      },
      quiz: {
        promptAr: "اختر العبارة البدجنية الأصيلة لعبارة 'الكتاب داخل الحقيبة (bag)، والقلم فوق الطاولة في الغرفة':",
        correct: "Di book dey for inside bag, and di pen dey for top table for room.",
        distractors: ["Di book is inside bag, and di pen at on table at room.", "Di book for inside bag, and di pen for top table.", "Di book na inside bag, and di pen bin for table."],
        explanationAr: "تستوجب جملة التواجد المكاني الفعل dey (وليس na أو حذفه)، مع حرف الجر الشامل for ومحددات الموضع (for inside / for top).",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الصفات والظروف في البدجن النيجيرية بنظامها الإبداعي الجميل: **تعمل الصفة كـ 'فعل وصفي' يقبل علامات الزمن (`E fine!`, `E don big!`, `Di food dey sweet!`) بدون الحاجة لـ is/are!**، مع **التكثيف الأبرز بمضاعفة الصفة أو الظرف (`well-well`, `small-small`, `plenty-plenty`, `fine-fine`)** والمقارنة عبر الفعل المتسلسل **`pass`** (`E fine pass me` = هو أجمل مني!!).",
      formulas: [
        { labelAr: "حظر 'is / are' قبل الصفة! الصفة البدجنية تحمل الفعل في داخلها (Stative Verbs)!", pattern: "ممنوع: *Di house is big! *She is fine! ← الصواب البدجني الأصيل: Di house big! (أو Di house dey fine!) · She fine well-well! (هي جميلة جداً!) · Di water cold (الماء بارد!) · Di soup sweet! (الحساء لذيذ!)." },
        { labelAr: "المقارنة والتفضيل السحري بالفعل 'pass' ('يتفوق على / أكثر من'!)", pattern: "Lagos big pass Abuja (لاغوس أكبر من أبوجا — حرفياً: تكبر وتتجاوز أبوجا!) · Dis shirt fine pass dat one (هذا القميص أجمل من ذاك!) | التفضيل المطلق: big pass all / best among all!" },
        { labelAr: "التكثيف والظروف عبر التضعيف البدجني الشهير (Reduplication: X-X)", pattern: "well-well (جيداً جداً!) · small-small (ببطء / شيئاً فشيئاً!) · quick-quick (بسرعة فائقة!) · sharp-sharp (فوراً!) · plenty-plenty (بكثرة كبيرة!) · fine-fine pikin (أولاد جميلون — التكرار قد يدل على الجمع أيضاً!)." },
      ],
      examples: [
        { target: "Dis new phone fine pass my old one, and di battery dey last well-well.", phonetic: "/faɪn pas ... wɛl-wɛl/", ar: "هذا الهاتف الجديد أجمل من (fine pass!) هاتفي القديم، وبطاريته تدوم جيداً جداً (well-well)." },
        { target: "Abeg drive small-small because di road bad small for front.", phonetic: "/draɪv smɔl-smɔl/", ar: "رجاءً (Abeg) قُدْ ببطء وحذر (small-small!) لأن الطريق سيئة قليلاً (bad small) في الأمام." },
        { target: "Di food wey she cook sweet pass all di food wey I don chop this year!", phonetic: "/swiːt pas ɔl/", ar: "الطعام الذي طبختْه ألذّ من كل (sweet pass all!) الطعام الذي أكلته هذا العام!" },
      ],
      wrong: {
        wrong: "Di house is very bigger than my own (نقل قواعد الإنجليزية بحذافيرها into Pidgin؛ الصواب البدجني الأصيل: Di house big pass my own well-well!). / E dey very fine-well (تستعمل well-well بعد الفعل أو الصفة لا *very fine-well!).",
        right: "Di house big pass my own. · E fine well-well. · Walk small-small.",
        whyAr: "تعمل الصفات البدجنية كأفعال وصفية لا تحتاج إلى is/are وتقبل علامات الزمن (don big, go fine)، وتُصاغ المقارنة عبر الفعل التسلسلي pass (لا -er than)، وتُبنى الشدة والظرفية عبر المضاعفة (well-well, small-small, sharp-sharp).",
      },
      quiz: {
        promptAr: "اختر الجمل البدجنية الأصيلة لمعنى 'هذا الطريق أطول من ذاك، لذلك امشِ ببطء وهدوء':",
        correct: "Dis road long pass dat one, so waka small-small.",
        distractors: ["Dis road is longer than dat one, so walk slowly.", "Dis road na long more dan dat one, waka well.", "Dis road dey pass long dat one, so drive quick-quick."],
        explanationAr: "تأخذ الصفة البدجنية وضع الفعل الوصفي مباشرة وتقارن بالفعل pass (long pass)، ويُصاغ الظرف 'ببطء/رويداً' بالتضعيف small-small.",
      },
    },
    aspectPastHabits: {
      summaryAr: "العمود الفقري الفعلي للبدجن النيجيرية عبر **نظام علامات الزمن والجانب ما قبل الفعل (Preverbal TMA Markers)** بدون أي تصريف لنهاية الفعل أبداً (`walk / come / go / chop` تبقى ثابتة!): **`dey`** للاستمرارية والعادة، **`don`** للإنجاز التام (`already`)، **`bin`** للماضي السابق البعيد، **`go`** للمستقبل، و**`never`** لنفي 'لم يسبق أبداً / لم بعد'!",
      formulas: [
        { labelAr: "رباعية العلامات الفولاذية قبل الفعل الثابت (TMA Markers — لا -ed ولا -ing ولا -s أبداً!!)", pattern: "1) فعل مجرد (لحدث ماضٍ بسيط حُكي تواً أو حقيقة): Yesterday I go market (ذهبتُ أمس — ماضٍ بسياق yesterday أو مجرد!). 2) dey + فعل (يحدث الآن أو عادة مستمرة/عادة ماضية مع bin dey!!): I dey read (أقرأ الآن / أقرأ عادة) · When I small, I bin dey play football (عندما كنت صغيراً كنتُ ألعب الكرة — bin + dey للعادة الماضية!). 3) don + فعل (أتمّ بالفعل / ما زال أثره): I don reach! (وصلتُ للتو/بالفعل!). 4) go + فعل (مستقبل): We go talk (سنتحدث!)." },
        { labelAr: "حساب النفي في الماضي والتام والمستقبل: 'no' مقابل 'never' السحرية!", pattern: "نفي dey/go/مجرد بـ no: I no dey come (لن آتي/لستُ قادماً) · I no go come (لن آتي!) · I no see am (لم أره!). | لكن نفي 'don' (لم يفعل بعد / لم يسبق) لا يأخذ *no don بل يأخذ NEVER وجوباً!!: I never chop! (لم آكل بعد!! — خطأ فادح قول *I no don chop!)." },
        { labelAr: "المدة المستمرة من الماضي للحاضر ('since' / 'dey... since')", pattern: "I dey live for Abuja since three years now (أعيش في أبوجا منذ ثلاث سنوات — يستعمل dey مع since!)." },
      ],
      examples: [
        { target: "When we small, we bin dey go river every weekend go swim.", phonetic: "/wi bin de ɡo ˈriva/", ar: "عندما كنا صغاراً، كنا معتادين الذهاب (عادة ماضية: bin dey go!) إلى النهر كل عطلة أسبوع للسباحة." },
        { target: "I don finish my assignment, but my brother never start im own yet.", phonetic: "/aɪ dɔn ˈfiniʃ ... ˈnɛva stat/", ar: "لقد أنهيتُ (don finish) واجبي بالفعل، لكن أخي لم يبدأ واجبه بعد (نفي التام عبر never لا *no don!)." },
        { target: "Since morning e dey rain, so we no fit go out till e stop.", phonetic: "/sins ˈmɔnin e de ren/", ar: "منذ الصباح والمطر يهطل (e dey rain)، لذلك لا نستطيع الخروج (no fit) حتى يتوقف." },
      ],
      wrong: {
        wrong: "I no don chop yet (الجمع بين no و don في نفي التام 'لم آكل بعد'؛ نفي التام القاطع في البدجن هو never: I never chop!). / Yesterday I wented / I am deying come (إدخال -ed أو am على أفعال وعلامات البدجن؛ الفعل ثابت والتصريف بـ dey/bin/don/go فقط!).",
        right: "I never chop. · I bin dey come. · Yesterday I go market.",
        whyAr: "تستبدل البدجن النيجيرية تصريفات النهاية الإنجليزية (-ed/-ing/-s) تماماً بعلامات ما قبل الفعل (bin, dey, don, go)؛ وعند نفي التام (don = فعل بالفعل) تتحول أداة النفي وجوباً إلى never (بمعنى لم يفعل بعد أو قط) وليس *no don.",
      },
      quiz: {
        promptAr: "اختر الصيغة البدجنية السليمة لعبارة 'عندما كنتُ طفلاً كنتُ أقرأ كل يوم، أما الآن فقد وصلتُ للعمل ولكني لم أتناول فطوري بعد':",
        correct: "When I small, I bin dey read every day; now I don reach work but I never chop.",
        distractors: ["When I was small, I was read every day; now I am reach work but I no don chop.", "When I bin small, I go dey read every day; now I dey finish reach but I no chop never.", "When I small, I don dey read every day; now I bin reach work but I never don chop."],
        explanationAr: "العادة الماضية تأخذ (bin dey + فعل مجرد)، والإنجاز الراهن (وصلتُ بالفعل) يأخذ (don + فعل)، ونفي التام 'لم أفعل بعد' يأخذ (never + فعل) بلا no ولا don.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "الجمع والكمية في البدجن النيجيرية: **لا توجد لاحقة `-s` للجمع في البدجن الأصيلة!**، بل تُترك الأسماء كما هي مع **إلحاق الكلمة الدالة على الجمع البشري أو المحدد `dem` بعد الاسم (`di pikin dem` = الأطفال)** أو الاعتماد على الأعداد ومحددات الكثرة (**`plenty`, `some`, `every`, `all di`**) مع **عدم تغيّر الفعل إطلاقاً مع الفاعل المفرد أو الجمع (`I dey / dem dey`)**!",
      formulas: [
        { labelAr: "صناعة الجمع في البدجن بـ 'dem' بعد الاسم (Associative & Definite Plural!) مقابل 'plenty'!", pattern: "مفرد: di pikin (الطفل) · my friend (صديقي) | جمع معرّف: di pikin dem (الأطفال — كلمة dem بعد الاسم المعرّف بـ di!) · my friend dem (أصدقائي ورفاقي!) | جمع غير محدد: plenty people (كثير من الناس) · three book / five house (بلا -s للجمع في الأسلوب الأصيل!)." },
        { labelAr: "حذارِ من تكرار 'plenty of' — الكلمة 'plenty' تسبق الاسم مباشرةً أو تعمل كحال!", pattern: "plenty money (كثير من المال — دون of!) · plenty wahala (مشاكل كثيرة) · small water (قليل من الماء) · one-one (واحد واحد / فُرادى / قلة نادرة!)." },
        { labelAr: "ثبات الفعل التام للجميع (Zero Subject-Verb Agreement — سهولة مطلقة!)", pattern: "Everybody dey here (الجميع هنا — فعل dey!) · All di student dem don come (كل الطلاب وصلوا — نفس don!) · One person no fit carry am." },
      ],
      examples: [
        { target: "All di student dem don enter class, and every person get two book for table.", phonetic: "/ɔl di ˈstudɛnt dɛm/", ar: "دخل كل الطلاب (di student dem — الجمع بـ dem وبلا -s!) إلى الصف، وكل شخص معه كتابان (two book — بلا -s!) على الطاولة." },
        { target: "Plenty people come market today, so plenty food don finish quick.", phonetic: "/ˈplɛnti ˈpipu/", ar: "جاء أناس كثيرون (plenty people — بدون of!) للسوق اليوم، لذلك نفد كثير من الطعام بسرعة." },
        { target: "Make una share di orange give di pikin dem one-one so nobody go complain.", phonetic: "/di pɪˈkɪn dɛm wʌn-wʌn/", ar: "وزّعوا البرتقال على الأطفال (di pikin dem) واحداً واحداً (one-one) كي لا يشتكي أحد." },
      ],
      wrong: {
        wrong: "plenty of peoples are / di pikins (إدخال -s الإنجليزية إلى البدجن واستعمال of بعد plenty في البدجن الخالصة؛ للجمع المعرف نضع dem بعد الاسم وللمعدود بعد رقم أو plenty لا نضع -s!).",
        right: "di pikin dem · plenty people · five book.",
        whyAr: "تستغني البدجن النيجيرية عن لاحقة الجمع -s؛ فتجمع الأسماء المعرّفة بإضافة dem بعدها (di pikin dem, my friend dem)، وتُترك المعدودات بعد الأرقام و plenty بصيغتها المفردة (five book, plenty money).",
      },
      quiz: {
        promptAr: "اختر الجمل البدجنية الأصيلة التي تراعي قواعد الجمع بـ dem وإفراد المعدود و plenty:",
        correct: "Di boy dem buy three mango and plenty bread for mama.",
        distractors: ["Di boys bought three mangoes and plenty of breads for mama.", "Dem boys buy three mangoes and plenty bread.", "Di boy dem buys three mango and plenty of bread."],
        explanationAr: "يُجمع الاسم المعرف بإلحاق dem بعده (di boy dem)، ويبقى المعدود بعد الرقم مفرداً (three mango)، وتسبق plenty الاسم مباشرة دون of، ولا يتغير الفعل (-s) للمفرد أو الجمع.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "تلازم الأفعال البدجنية وبنية **السلاسل الفعلية العجيبة (Serial Verb Constructions — SVC!!)** التي تعوّض حروف الجر الأوروبية: مثل استخدام **`give`** بمعنى 'لـِ/إلى'، و**`take`** بمعنى 'بـ/بواسطة'، و**`follow`** بمعنى 'مع'، واستخدام **`say`** الإجبارية بعد أفعال القول والظن (**`tell am say`, `think say`, `know say`**)!",
      formulas: [
        { labelAr: "حساب السلاسل الفعلية (Serial Verbs): فعلان أو ثلاثة بلا أداة ربط لتحمل معنى 'لـ' و'بـ' و'من'!", pattern: "1) فعل + مفعول + GIVE + مستلم (= 'من أجل/إلى'): Buy food give me (اشترِ طعاماً لي — give تحل محل for/to!) · Cook rice give di visitor dem! 2) TAKE + أداة + فعل (= 'باستخدام/بـ'): Take spoon chop di rice (كُل الأرز بالملعقة — لا with!) · E take stick beat di snake (ضرب الثعبان بالعصا!). 3) FOLLOW + شخص + فعل (= 'مع'): Follow me go market (اذهب معي إلى السوق!)." },
        { labelAr: "الرابط المعرفي 'say' (= 'أنَّ' — مستحيل حذفه بعد القول والفكر والمشاعر!!)", pattern: "I know say e go come (أعلم أنه سيأتي — say = that!!) · E tell me say im phone spoil (أخبرني أن هاتفه تعطل!) · I think say you dey house (أظن أنك في البيت!)." },
        { labelAr: "ثابتات التلازم الخاصة في البدجن ('vex for', 'fear', 'dash', 'dey for')", pattern: "No vex for me! (لا تغضب مني! — vex for!) · E dey fear dog (يخاف من الكلب — متعدٍّ مباشر!) · Dash me money (أعطني/امنحني مالاً!)." },
      ],
      examples: [
        { target: "Abeg take my phone call am, tell am say I don reach office.", phonetic: "/tek maɪ fon kɔl am tɛl am se/", ar: "من فضلك اتصل به بهاتفي (take my phone call am — سلسلة فعلية للأداة!)، وأخبرْه أنني (tell am say — الرابط say!) قد وصلتُ المكتب." },
        { target: "My sister cook better jollof rice give all of us yesterday.", phonetic: "/kuk ˈbɛta dʒɔˈlɔf raɪs ɡiv ɔl/", ar: "طبختْ أختي أرز جولوف رائعاً لنا جميعاً (سلسلة cook ... give للمستفيد!) أمس." },
        { target: "No vex for me abeg; I think say na tomorrow we get meeting.", phonetic: "/no vɛks fɔ mi ... θɪŋk se/", ar: "رجاءً لا تغضب مني (vex for me!)؛ ظننتُ أن (think say!) اجتماعنا غداً." },
      ],
      wrong: {
        wrong: "E tell me that im phone spoil / Eat rice with spoon (في البدجن الأصيلة تفضل الوصلة say بدل that، والأسلوب التسلسلي take spoon chop بدل with spoon، و buy am give me بدل buy it to me!). / No vex with me (مع vex يقال vex for لا with!).",
        right: "E tell me say... · Take spoon chop... · Buy am give me. · No vex for me.",
        whyAr: "تستثمر البدجن النيجيرية البنية الإفريقية الأصلية لـ Serial Verbs: تستخدم take للأداة ('بواسطة') و give للمستفيد ('لـ/إلى') و follow للمعية ('مع')، كما تفرض say كأداة ربط بعد أفعال القول والظن والحفظ.",
      },
      quiz: {
        promptAr: "اختر التراكيب التسلسلية والروابط البدجنية السليمة لعبارة 'اكتب رسالةً لي (give me) بالقلم (take pen)، وأخبرني أنها وصلت (tell me say)':",
        correct: "Take pen write letter give me, and tell me say e don reach.",
        distractors: ["With pen write letter to me, and tell me that it has reached.", "Take pen for write letter give I, and tell I say e don reach.", "Use pen write letter for me, and speak say e don reach."],
        explanationAr: "تُؤدّي take للأداة ('بالقلم') و give للمستفيد ('لي') البنية التسلسلية الأصيلة، وتؤدي say دور رابط القول ('أخبرني أنها').",
      },
    },
    adverbialClauses: {
      summaryAr: "الربط المركب في البدجن النيجيرية لأدوات السبب والغاية والاستدراك: **`make`** للهدف والأمر غير المباشر (`so that`), **`because / since / na im make`** للسبب والنتيجة ('وهذا ما جعل!' — تعبير بدجني ذكي للنتيجة!), **`even though / despite say`** للاستدراك متبوعةً بـ **`still`**!",
      formulas: [
        { labelAr: "حساب الغاية والأمر بـ 'make' (تحل محل in order to / so that / let!)", pattern: "I come early make I no miss di bus! (جئتُ باكراً لكي لا يفوتني الباص — لاحظ: make + فاعل + no + فعل في النفي الغائي!!) · Tell am make e wait! (أخبره أن ينتظر! — لا تقل *tell him to wait!)." },
        { labelAr: "أسلوب النتيجة البدجني الرائع 'na im make' (= 'ولذلك / هذا ما جعل'!) مقابل 'because say'", pattern: "Rain bin dey fall, na im make I no come! (كان المطر يهطل، وهذا ما جعلني لم آتِ / لذلك لم آتِ!) · I no go because say I tire (لم أذهب لأنني تعبتُ!)." },
        { labelAr: "الاستدراك مع say و still: 'even though say / even as ... still'", pattern: "Even though say di work hard, we still finish am on time! (رغم أن العمل صعب، أنجزناه مع ذلك في الوقت المحدد!)." },
      ],
      examples: [
        { target: "I wake up early today make I fit catch di first bus go work.", phonetic: "/mek aɪ fɪt katʃ/", ar: "استيقظتُ باكراً اليوم لكي أتمكن من (make I fit!) اللحاق بأول حافلة إلى العمل." },
        { target: "Traffic hold us for Third Mainland Bridge, na im make we late small.", phonetic: "/na ɪm mek wi let/", ar: "حبسنا الزحام في الجسر، وهذا ما جعلنا (na im make = لذلك!) نتأخر قليلاً." },
        { target: "Even though say e no get plenty money, e still help di old woman.", phonetic: "/ˈivɪn ðo se ... e stɪl hɛlp/", ar: "على الرغم من أنه (Even though say) لم يكن يملك مالاً كثيراً، إلا أنه ساعد المرأة العجوز مع ذلك (still)." },
      ],
      wrong: {
        wrong: "Tell him to wait / I come early to not miss bus (استخدام الصيغة المصدرية الإنجليزية to + verb للهدف أو الأمر غير المباشر؛ البدجن النيجيرية تستعمل حتماً make + فاعل + فعل: Tell am make e wait / make I no miss am!).",
        right: "Tell am make e wait. · I come early make I no miss am.",
        whyAr: "تستبدل البدجن النيجيرية بنية (to + infinitive) في الغاية والطلب غير المباشر بأداة الإنشاء make متبوعةً بفاعلها ثم الفعل (مثل: Tell am make e come، و make we go!).",
      },
      quiz: {
        promptAr: "اختر التركيب البدجني السليم لعبارة 'أخبره أن يأتي باكراً كي لا يتأخر، فقد هطل المطر ولذلك بقينا في البيت':",
        correct: "Tell am make e come early make e no late; rain fall, na im make we stay house.",
        distractors: ["Tell him to come early for not to late; rain fall, so that we stay house.", "Tell am for e come early make e don't late; rain bin fall make we stayed.", "Tell im say to come early so e no late; because rain fall we stay house."],
        explanationAr: "يُعبر عن الطلب غير المباشر والغاية بـ (make + فاعل + فعل)، وتُؤدي (na im make) دور 'لذلك / هذا ما جعل'.",
      },
    },
    wishesConditionals: {
      summaryAr: "الشرط والندم والتمني في البدجن النيجيرية باستخدام **`if` / `suppose say`** في الشرط، ودمج **`bin for` / `for don`** للتعبير الحصري عن الشرط الماضي المستحيل والندم (**'لو كان حدث ... لكانَ حدث!'** — العلامة البدجنية الذهبية **`for`** = *would have*!!) والتمني بـ **`I wish say`**!",
      formulas: [
        { labelAr: "الكلمة الذهبية الحصرية للشرط غير الواقع والندم الماضي: 'for' (مع bin أو don)!!", pattern: "مذهل وفريد في البدجن: If I bin know earlier, I for tell you! (لو كنتُ علمتُ أبكر، لكنتُ أخبرتُك!! — الكلمة 'for' قبل الفعل هي أداة الندم والافتراض غير الواقع بمعنى would / would have!!). ونفيها: I for no go! أو I no for go! (لما كنتُ ذهبتُ!). ومع التام: E for don finish by now (لكان قد انتهى الآن!)." },
        { labelAr: "الشرط الواقعي الحقيقي ('If' + مضارع/مجرد، جواب بـ 'go' أو أمر بـ 'make')", pattern: "If you see am, tell am make e call me (إن رأيتَه، أخبره أن يتصل بي!) · If rain fall, we no go go out." },
        { labelAr: "التمني والندم الدافئ ('I wish say' + bin / fit / for!)", pattern: "I wish say I bin listen to my mama advice! (ليتني كنتُ استمعتُ لنصيحة أمي!) · I wish say I fit fly go see dem now!" },
      ],
      examples: [
        { target: "If I bin know say traffic go dey today, I for comot house by six o'clock.", phonetic: "/ɪf aɪ bɪn no ... aɪ fɔ kɔˈmɔt/", ar: "لو كنتُ أعلم (If I bin know) أن الزحام سيحدث اليوم، لكنتُ خرجتُ (I for comot!) من البيت عند السادسة." },
        { target: "If you no study well, you for no pass dat hard exam, abi?", phonetic: "/ju fɔ no pas/", ar: "لو لم تدرس جيداً، لما كنتَ لتنجح (for no pass!) في ذلك الامتحان الصعب، أليس كذلك؟" },
        { target: "I wish say I get plenty money now, I for don buy big house give my parents!", phonetic: "/aɪ wɪʃ se ... aɪ fɔ dɔn baɪ/", ar: "ليتني (I wish say) أملك مالاً كثيراً الآن، لكنتُ قد اشتريتُ (for don buy!) بيتاً كبيراً لوالديّ!" },
      ],
      wrong: {
        wrong: "If I knew, I would have told you (استعارة صيغ الإنجليزية القياسية knew / would have بدل البنية البدجنية الأصيلة bin + فعل في الشرط و for + فعل في الجواب: If I bin know, I for tell you!).",
        right: "If I bin know, I for tell you. · E for no happen.",
        whyAr: "يعتمد الشرط الافتراضي المخالف للواقع والندم في البدجن النيجيرية على الأداة التمهيدية bin في جملة الشرط وعلى الجزيئة الافتراضية for (أو for don) في جواب الشرط ('لكانَ حصل').",
      },
      quiz: {
        promptAr: "اختر الجملة البدجنية الأصيلة للندم الماضي 'لو اتصلتَ بي أمس (bin call me)، لكنتُ ساعدتُك (for help you)':",
        correct: "If you bin call me yesterday, I for help you.",
        distractors: ["If you called me yesterday, I would have helped you.", "If you dey call me yesterday, I go help you.", "When you don call me yesterday, I bin help you."],
        explanationAr: "يُعبر عن الشرط الماضي المستحيل بـ bin في جملة if وبأداة الافتراض for قبل الفعل الثابت في جواب الشرط (I for help you).",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "الروعة البلاغية والتركيبية في البدجن النيجيرية عبر **التركيز الحصري بالأداة السحرية `na` (`Na me do am!` = أنا بالذات مَن فعله!)**، والتمييز القاطع بين **`na` (يكون للأسماء والهوية والتوكيد!)** و **`dey` (يكون للأماكن والحالات!)**، و**أداة الموصول الوحيدة الثابتة `wey`** (`who/which/that/where` كلها تتحول إلى `wey`!)!",
      formulas: [
        { labelAr: "أكبر قاعدة فاصلة في البدجن: متى تستعمل 'na' ومتى تستعمل 'dey' ومتى لا تستعمل شيئاً؟!", pattern: "1) هوية / اسم / ملكية / إبراز = NA! (I be teacher أو Na teacher I be! · Na my book be dis! · Na you do am = أنتَ بالذات مَن فعله!!). 2) مكان / حالة / فعل مستمر = DEY! (I dey house · How you dey? I dey fine! · I dey eat!). 3) صفة وصفية مستقلة = لا شيء! (E fine! · Di bag heavy!). ممنوع تماماً *Na house I dey؟ لا، هذا صحيح في التوكيد: Na for house I dey! لكن ممنوع *I na dey house أو *He dey teacher!!." },
        { labelAr: "حساب الوصل البسيط العبقري بالأداة الشاملة 'wey' (للعاقل والجماد والزمان والمكان!)", pattern: "Di man wey come yesterday (الرجل الذي جاء أمس) · Di book wey you buy (الكتاب الذي اشتريتَه) · Di place wey we meet (المكان حيث التقينا — لاحظ: قد يأتي مع المفعول المتأخر الضمير العائد: Di man wey I see am! أو بدونه)." },
        { labelAr: "التقديم للتركيز بـ 'Na [بؤرة] + [فاعل] + [فعل]' (Focus Clefting!)", pattern: "Na rice we chop yesterday! (الأرز هو ما أكلناه أمس!) · Na yesterday e arrive! (بالأمس تحديداً وصل!)." },
      ],
      examples: [
        { target: "Na di girl wey wear red gown na im win di competition yesterday.", phonetic: "/na di ɡɛl we wɛ rɛd ɡaʊn na ɪm wɪn/", ar: "تلك الفتاة (Na di girl!) التي ارتدت (wey!) الفستان الأحمر هي بالذات مَن (na im!) فازت بالمسابقة أمس." },
        { target: "My brother na engineer, and right now e dey for Port Harcourt.", phonetic: "/maɪ ˈbrʌda na ɛndʒɪˈnɪə ... e de fɔ/", ar: "أخي مهندس (هوية ← na!)، وحالياً هو موجود في (مكان ← dey!) بورت هاركورت." },
        { target: "Na you I bin dey find since morning! Where you dey?", phonetic: "/na ju aɪ bɪn de faɪnd/", ar: "أنتَ تحديداً (Na you!) مَن كنتُ أبحث عنه منذ الصباح! أين كنت/أين أنت؟" },
      ],
      wrong: {
        wrong: "My brother dey engineer / I dey fine boy? لا، للمهنة والهوية نأخذ na أو be (My brother na engineer / I be doctor)، وللمكان والحالة العارضة نأخذ dey (I dey office)! / Di man who/which come (البدجن تستعمل wey لكل الموصولات!).",
        right: "My brother na engineer. · E dey office. · Di man wey come.",
        whyAr: "توزّع البدجن النيجيرية معنى فعل الكينونة 'يكون' بدقة تامة: تستعمل na (أو be) للهوية والاسم والتركيز الحصري (Na me)، وتستعمل dey للتواجد المكاني والحالة والفعل المستمر، وتستغني بـ wey عن كل أسماء الموصول الإنجليزية.",
      },
      quiz: {
        promptAr: "اختر التمييز السليم بين na و dey و wey لعبارة 'صديقي طبيب (هوية)، وهو في المستشفى الآن (مكان)، والرجل الذي رأيتُه بالأمس هو أخي (تركيز)':",
        correct: "My friend na doctor, e dey for hospital now, and na my brother be di man wey I see yesterday.",
        distractors: ["My friend dey doctor, e na for hospital now, and di man who I see yesterday is my brother.", "My friend be dey doctor, e be for hospital now, and na my brother dey di man wey I see.", "My friend na doctor, e no dey hospital now, and di man which I see yesterday na my brother."],
        explanationAr: "الهوية تأخذ na (na doctor) والتوكيد كذلك (na my brother be...)، والمكان يأخذ dey (e dey for hospital)، والموصول يأخذ wey.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "الإبداع الصرفي في البدجن النيجيرية لتوليد مفردات جديدة حية: **المضاعفة التامة (Reduplication)** لصناعة الكثرة والشدة والتوزيع والتمييز الدلالي، و**التراكيب الاسمية المباشرة بالوصف (`pikin`, `man`, `woman`, `person`, `moto` = مركبة مثل `area boy`, `okada man`, `house girl`)**، وإبداع **المصطلحات المركبة والألفاظ المستعارة المدمجة من اليوروبا والإيغبو والهوسا والبرتغالية (`sabi`, `pikin`, `wahala`, `palava`, `chop`, `dash`)**!",
      formulas: [
        { labelAr: "حساب تغير المعنى بالمضاعفة الصرفية (جذر واحد يصنع فئة نحوية جديدة!)", pattern: "1) تقوية الصفات وتشكيل الظرف: fast-fast (بسرعة فائقة!) · well-well (جيداً جداً!) · true-true (حقيقياً/بصدق!). 2) الدلالة التوزيعية من الأرقام: one-one (واحداً واحداً) · two-two (اثنين اثنين!). 3) الجمع/التكرار في الاسم والوصف: kata-kata (فوضى عارمة!) · chuku-chuku (أشواك/إبر كثيرة!) · nyama-nyama (خردة/قذارة/هراء!)." },
        { labelAr: "تكوين أسماء المهن والأشخاص والصفات بنظام الـ Compounding المباشر (كلمة + man/woman/person/boy/place!)", pattern: "workman (عامل) · market woman (بائعة السوق) · big man (شخصية مرموقة/ثري!) · bad belle (حسود/حقود — حرفياً 'بطن سيئة'!) · long throat (شرِه/طماع!) · sharp guy (شخص ذكي نبيه!)." },
        { labelAr: "التحويل الوظيفي الحر (Conversion — الكلمة نفسها تعمل اسماً وفعلاً وصفة بحسب موقعها!)", pattern: "chop (اسم: أكل 'Better chop!'، وفعل: يأكل 'Make we chop!') · sabi (فعل: يعرف 'I sabi am'، وصفة: ذكي/خبير 'Na sabi boy!') · waka (فعل: يمشي، اسم: مشي/رحلة 'Long waka!')." },
      ],
      examples: [
        { target: "Make we no start any kata-kata here; true-true I just wan peace and better chop.", phonetic: "/ˈkata-ˈkata ... tru-tru/", ar: "دعونا لا نبدأ أي فوضى (kata-kata!) هنا؛ بصدق شديد (true-true!) أريد فقط السلام وطعاماً طيباً (chop اسماً!)." },
        { target: "Dat market woman sabi bargain well-well, nobody fit cheat am.", phonetic: "/ˈmakɛt ˈwumæn ˈsabi/", ar: "بائعة السوق تلك (compound noun: market woman!) بارعة جداً في المساومة (sabi bargain well-well)، لا أحد يستطيع خداعها." },
        { target: "Leave bad belle alone; abeg focus on your work make you become big man.", phonetic: "/bad ˈbɛlɛ ... bɪɡ mæn/", ar: "اترك الحقد والحسد (bad belle!) جانباً؛ رجاءً ركّز على عملك لتصير ذا شأن (big man)." },
      ],
      wrong: {
        wrong: "bad bellyful / chopment / sabiness (اختراع لواحق إنجليزية ركيكة مثل -ness و -ment لا تشتق في البدجن؛ البدجن تعتمد التحويل المباشر والتضعيف والمركبات الحيوية!).",
        right: "sabi · chop · bad belle · true-true · kata-kata.",
        whyAr: "لا تعتمد البدجن النيجيرية على السوابق واللواحق الاشتقاقية (-ness, -ly, -tion)، بل على التحويل الوظيفي للكلمة بين اسم وفعل وصفة، والمركبات المجازية المباشرة (bad belle, big man)، والمضاعفة التامة للمعنى والشدة (true-true, one-one, kata-kata).",
      },
      quiz: {
        promptAr: "اختر التعابير الاشتقاقية والتركيبية البدجنية الأصيلة لمعنى 'حسود/حقد (بدجن مركب)، بصدقٍ تام (تضعيف)، وطعام لذيذ (تحويل فعل لاسم)':",
        correct: "bad belle · true-true · sweet chop",
        distractors: ["jealousness · truely · chopment", "bad stomachy · trueness · eatings", "bad belle-ness · well-true · chopping"],
        explanationAr: "تُبنى هذه المفردات في البدجن عبر المركبات المجازية (bad belle)، والتضعيف الظرفي (true-true)، والتحويل الوظيفي من فعل chop إلى اسم الطعام (sweet chop).",
      },
    },
    punctuationMechanics: {
      summaryAr: "الضوابط الإملائية والخطية المعيارية للبدجن النيجيرية (**Standard Naija Orthography — كما تقرها لغة الإذاعة والصحافة واللغويات النيجيرية الحديثة**): توحيد كتابة الحروف الصوتية الثابتة (**`dey`, `wey`, `sef`, `abeg`, `comot`, `sabi`, `pikin`, `wahala`** بدلاً من التهجئة العشوائية)، ووضع **الشرطة الموحدة في المضاعفات (`well-well`, `small-small`)**، والتفرقة الإملائية الدقيقة بين الكلمات المتشابهة في النطق (**`dey` vs `day`، `wey` vs `way`، `im` vs `him`، `na` vs `nah`**)!",
      formulas: [
        { labelAr: "حساب الإملاء التمييزي الحاسم بين أزواج النطق المتطابق في البدجن!!", pattern: "1) dey (فعل الكينونة والاستمرار: I dey come!) vs day (يوم: every day!). 2) wey (أداة الموصول 'الذي': di man wey come!) vs way (طريق/أسلوب: dis way!). 3) for (حرف الجر وشرط الندم: for house / I for tell you) vs four (رقم ٤!). 4) na (رابط الهوية والتوكيد: Na me!) vs nah (اختصار لا/رفض عامي!)." },
        { labelAr: "توحيد الهجاء البدجني الصوتي للمصطلحات القياسية (تجنب تشتت الكتابة الفردية!)", pattern: "تُكتب علامات التضعيف بشرطة في وسطها دائماً: well-well · small-small · sharp-sharp · one-one · kata-kata · jaga-jaga | وتُكتب الكلمات الأساسية وفق النطق الصوتي البدجني لا الإنجليزي القديم إذا وُجد اصطلاح راسخ: comot (يغادر — وليس come out إلا إذا أريد الفعل المركب حرفياً!) · abeg (رجاءً — كلمة واحدة لا a beg!) · sabi (يعرف) · pikin (طفل) · dem (هم)." },
        { labelAr: "قواعد الترقيم قبل 'say' و 'abi?' والفواصل في السرد البدجني", pattern: "1) لا تُوضع فاصلة قبل 'say' عند استعمالها كأداة وصل ('أخبرني أنَّ': E tell me say e dey come!). 2) تُوضع فاصلة قبل التذييل الاستفهامي 'abi?': You dey hear me, abi?! 3) يلتزم ضمير المتكلم المنفصل الحرف الكبير 'I' مثل الإنجليزية، وتبقى 'am' مكتوبة منفصلة تماماً عن الفعل (لا *seeam بل see am!)." },
      ],
      examples: [
        { target: "Every day I dey thank God say I sabi di right way wey go bring peace.", phonetic: "/ˈɛvri de aɪ de ... weɪ we/", ar: "كل يوم (day) أحمدُ الله (dey للاستمرار!) أنني (say بلا فاصلة!) أعرف (sabi) الطريق الصحيح (way) الذي (wey للموصول!) سيجلب السلام." },
        { target: "Abeg no comot from house yet; wait for me small-small, abi?", phonetic: "/aˈbɛɡ no kɔˈmɔt ... smɔl-smɔl aˈbi/", ar: "من فضلك (Abeg كلمة واحدة!) لا تغادر (comot!) البيت بعد؛ انتظرني قليلاً (small-small بالشرطة!)، أليس كذلك (فاصلة قبل abi?)؟" },
        { target: "I see am with my own eye; na im tell me say di pikin dem dey play well-well.", phonetic: "/aɪ si am ... na ɪm/", ar: "رأيتُه (see am منفصلتان و I كبيرة!) بعيني؛ هو بالذات أخبرني أن الأطفال (di pikin dem) يلعبون جيداً جداً (well-well بالشرطة!)." },
      ],
      wrong: {
        wrong: "Every dey I day thank God say I seeam / way go bring peace (الخلط الإملائي بين dey للاستمرار و day لليوم، وبين wey للموصول و way للطريق، ولصق المفعول am بالفعل seeam!). / small small / well well (ترك المضاعفات القياسية بلا شرطة!).",
        right: "Every day I dey thank God · di way wey · I see am · small-small · well-well · abeg.",
        whyAr: "تعتمد الكتابة المعيارية للبدجن النيجيرية على التمييز الصارم بين المتجانسات صوتياً (dey للفعل مقابل day لليوم، وwey للموصول مقابل way للطريق)، ووصل المضاعفات بشرطة (small-small, well-well)، وفصل الضمير am عن الفعل (see am).",
      },
      quiz: {
        promptAr: "اختر الجملة البدجنية الملتزمة بالإملاء القياسي والتمييز الصحيح بين (dey/day و wey/way والشرطة والفاصلة):",
        correct: "That day, di man wey dey show us di way talk well-well, abi?",
        distractors: ["That dey, di man way day show us di wey talk well well abi?", "That day, di man way dey show us di way talk wellwell, abi?", "That dey, di man wey dey show us di way talk, say well-well abi?"],
        explanationAr: "يُكتب اليوم day، والموصول wey، وفعل الكينونة/الاستمرار dey، والطريق way، وتُرسم الشرطة في well-well، وتُوضع فاصلة قبل التذييل abi?.",
      },
    },
  },
];

export const TURKIC_AFRICAN_GRAMMAR_B: Record<string, GrammarRule[]> = Object.fromEntries(
  PACKS.map((pack) => [pack.lang, buildGrammarSupplements(pack)]),
);
