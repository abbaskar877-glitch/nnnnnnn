import type { GrammarRule } from "../types";
import { buildGrammarSupplements, type GrammarSupplementPack } from "./builder";

const PACKS: GrammarSupplementPack[] = [
  {
    lang: "uz",
    nameAr: "الأوزبكية",
    pronounMatrix: {
      summaryAr: "خريطة الضمائر الأوزبكية (**men, sen, u, biz, siz, ular**) وإلحاقها المباشر بنهاية الفعل والاسم المملوك، مع التمييز الصارم في المخاطبة بين **sen** (للمفرد المقرب) و **siz** (للاحترام المفرد والجمع)، والضمير الانعكاسي **oʻz + ملكية** (`oʻzim, oʻzingiz`)!",
      formulas: [
        { labelAr: "منظومة الضمائر الستة ولواحق الملكية الإلزامية (Egalik qoʻshimchalari)", pattern: "men (أنا) → -(i)m · sen (أنتَ) → -(i)ng · u (هو/هي) → -(s)i | biz (نحن) → -(i)miz · siz (أنتم/حضرتكم) → -(i)ngiz · ular (هم) → -lari / -(s)i!" },
        { labelAr: "حذف الضمير الشخصي مع التركيز وقاعدة 'oʻz' الانعكاسية", pattern: "Mening kitobim = kitobim (يجوز حذف mening لأن اللاحقة -im تحدّد المالك!) | oʻzim (بنفسي) · oʻzing (بنفسك) · oʻzi (بنفسه) · oʻzimiz (بأنفسنا)!" },
        { labelAr: "تصرّف الضمير 'siz' مع الاحترام المفرد مقابل الجمع الحقيقي", pattern: "Siz keldingizmi? (هل حضرتك أتيتَ؟ — فعل مع -ngiz!) | Sizlar (أنتم جمع صريح بإلحاق -lar بـ siz!)" },
      ],
      examples: [
        { target: "Men oʻzimning yangi kitobimni doʻstimga berdim.", phonetic: "/men ozuˈmniŋ jæŋˈɡi kitobimˈni dostimˈɡæ berˈdim/", ar: "أعطيتُ أنا بنفسي (oʻzimning) كتابي الجديد (kitobim + -ni للمفعول المحدّد!) لصديقي (doʻstim + -ga)." },
        { target: "Siz bugun ishxonangizga ertaroq borasizmi?", phonetic: "/siz buˈɡun iʃxonæŋizˈɡæ ertæˈroq boræsizˈmi/", ar: "هل ستذهبون حضرتكم اليوم إلى مكتبكم أبكر قليلاً؟" },
        { target: "Ular oʻzaro kelishib, har kim oʻz vazifasini bajardi.", phonetic: "/uˈlær ozæˈro keliˈʃib/", ar: "اتفقوا فيما بينهم (oʻzaro) وأدى كل واحد (har kim) واجبه الخاص (oʻz vazifasi)." },
      ],
      wrong: {
        wrong: "Mening kitob (إسقاط لاحقة الملكية -im بعد mening؛ يجب ربط طرفي الإضافة!). / Men keldingiz (خلط لاحقة المخاطب -ngiz مع الفاعل men؛ الصواب keldim!).",
        right: "Mening kitobim (o Kitobim). / Men keldim.",
        whyAr: "الإضافة الأوزبكية تتطلب تطابقاً إلزامياً بين المضاف إليه واللاحقة على المملوك (mening kitob-im، sizning uy-ingiz)، كما يجب مطابقة لاحقة الفعل للفاعل.",
      },
      quiz: {
        promptAr: "اختر الصيغة الأوزبكية الصحيحة لعبارة 'بيتنا (bizning uy...) وكتابي لنفسي (oʻz... kitob...)':",
        correct: "Bizning uyimiz va oʻzimning kitobim.",
        distractors: ["Bizning uy va oʻz kitob.", "Bizning uyingiz va oʻzimizning kitob.", "Mening uyimiz va oʻzingning kitobim."],
        explanationAr: "تأخذ الإضافة بعد bizning لاحقة -(i)miz (uyimiz)، وتأخذ الضمير الانعكاسي للمتكلم oʻzim + -ning + kitob-im.",
      },
    },
    questionMatrix: {
      summaryAr: "تكوين السؤال الأوزبكي البسيط والدقيق: أداة الاستفهام التصديقي اللاحقة **-mi** (تُلصق دائماً بالكلمة الأخيرة أو الكلمة المستهدفة!) دون أي تغيير في ترتيب SOV، مع حذف **-mi** وجوباً عند وجود أداة سؤال (**kim, nima, qayerda, qachon, nega**)!",
      formulas: [
        { labelAr: "اللاحقة السؤالية المُلصقة '-mi' (بلا مسافة أبداً — عكس التركية والأذرية!!)", pattern: "Keldikmi? (هل وصلنا؟) · Bu sizning kitobingizmi? (هل هذا كتابكم؟) · Siz choy ichasizmi yoki qahva? (لاحظ: في الأوزبكية تُكتب -mi متصلة بالكلمة مباشرة دون مسافة وبدون توافق صوتي!)." },
        { labelAr: "أدوات الاستفهام الأساسية (لا تُجمع مع -mi أبداً!)", pattern: "Kim? (مَن) · Nima? (ماذا) · Qayerda / Qayerga / Qayerdan? (أين / إلى أين / من أين) · Qachon? (متى) · Qanday? (كيف) · Nega / Nima uchun? (لماذا) · Necha / Qancha? (كم)" },
        { labelAr: "سؤال التركيز بنقل '-mi' من الفعل إلى الاسم أو الظرف", pattern: "Siz bugun ketasizmi? (هل تذهب اليوم؟) vs Siz bugunmi ketasiz? (أفي اليوم تحديداً تذهب؟ — نقل البؤرة بـ -mi!)." },
      ],
      examples: [
        { target: "Kechirasiz, eng yaqin metro bekati qayerda joylashgan?", phonetic: "/keʧiræˈsiz eŋ jæˈqin metro bekæˈti qæjerˈdæ/", ar: "عفواً، أين تقع (qayerda — مع بقاء الفعل في النهاية!) أقرب محطة مترو؟" },
        { target: "Siz oʻzbek tilini qanchadan beri oʻrganyapsiz?", phonetic: "/qænʧæˈdæn beˈri orɡænjæpˈsiz/", ar: "منذ متى (qanchadan beri) وأنت تتعلم اللغة الأوزبكية؟" },
        { target: "Bu xabarni ertaga aytamizmi yoki hozirroq joʻnatamizmi?", phonetic: "/æjtæmizˈmi joki/", ar: "هل نخبر بهذا الخبر غداً (-mi ملصقة بالفعل!) أم نرسله الآن حالاً؟" },
      ],
      wrong: {
        wrong: "Siz qayerda borasizmi? (الجمع بين أداة استفهام qayerda ولاحقة -mi خطأ نحوي، كما أن الاتجاه يأخذ qayerga لا qayerda!). / Keldingiz mi? (فصل -mi بمسافة كما في التركية — خطأ إملائي في الأوزبكية!).",
        right: "Siz qayerga borasiz? / Keldingizmi?",
        whyAr: "في الأوزبكية تُلصق -mi بالكلمة تماماً دون مسافة ودون تغير صوتي، وتُسقط تماماً إذا احتوت الجملة على أداة استفهام مثل kim أو qayerga؛ كما يفرّق بين qayerda (موقع) و qayerga (اتجاه).",
      },
      quiz: {
        promptAr: "اختر الجملة الاستفهامية الأوزبكية السليمة إملائياً ونحوياً لـ 'هل اشتريتَ الخبز؟ وإلى أين تذهب الآن؟':",
        correct: "Non oldingizmi? Hozir qayerga ketyapsiz?",
        distractors: ["Non oldingiz mi? Hozir qayerda ketyapsizmi?", "Non oldingizmi? Hozir qayerga ketyapsizmi?", "Nonni mi oldingiz? Hozir qayerdan ketyapsiz?"],
        explanationAr: "تُلصق -mi بلا مسافة في السؤال التصديقي (oldingizmi?)، وتُسقط مع أداة السؤال (qayerga) المستخدمة للاتجاه مع فعل الذهاب ketyapsiz.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "الحالات الإعرابية الست (Kelishiklar) واللواحق المكانية في الأوزبكية التي تغني عن حروف الجر: **-da** (المكان الثابت/في/عند)، **-ga / -ka / -qa** (الاتجاه/إلى)، **-dan** (المنشأ/من/عن)، مع حروف ما بعد الاسم (**uchun, bilan, haqida, oldida**)!",
      formulas: [
        { labelAr: "حالات المكان والحركة الثلاثية وتبدل حرف البداية في '-ga'", pattern: "ثابت (في/عند): -da (uyimda = في بيتي) · منشأ (من): -dan (uydan = من البيت) · اتجاه (إلى): -ga، وتقلب إلى -ka بعد k (eshik + ka = eshikka!) وإلى -qa بعد q أو gʻ (qishloq + qa = qishloqqa! bogʻ + qa = boqqa/bogʻga حسب القاعدة: بعد q→-qa، بعد gʻ→-qa مثل togʻ+qa=togʻga/toqqa لا في الأوزبكية الحديثة: togʻ+ga=togʻga، لكن qishloq+qa=qishloqqa و eshik+ka=eshikka!)." },
        { labelAr: "المكانية الدقيقة عبر الإضافة: [اسم]-ning [موضع]+-i+-da/-ga/-dan!", pattern: "stol ustida (فوق الطاولة) · stol ostida (تحت الطاولة) · uy oldida (أمام البيت) · doʻkon yonida (بجانب المتجر) · xona ichida (داخل الغرفة)." },
        { labelAr: "أدوات ما بعد الاسم (Koʻmakchilar — بعد الاسم دائماً!)", pattern: "doʻstim bilan (مع صديقي) · siz uchun (من أجلك) · Oʻzbekiston haqida (عن أوزبكستان) · soat beshdan keyin (بعد الساعة الخامسة — تتطلب кейин/oldin/boshqa حالة -dan!)." },
      ],
      examples: [
        { target: "Men har kuni ertalab uydan soat sakkizda chiqib, ishga ketaman.", phonetic: "/ujˈdæn soˈæt sækkizˈdæ ʧiˈqib iʃˈɡæ/", ar: "أخرج كل صباح من البيت (-dan) في الساعة الثامنة (-da) وأذهب إلى العمل (-ga)." },
        { target: "Kitob va daftarlaringiz stolning ustida, ruchka esa sumkaning ichida turibdi.", phonetic: "/stolˈniŋ ustiˈdæ ... itʃiˈdæ/", ar: "كتابك ودفاترك فوق الطاولة (ustida)، أما القلم فداخل الحقيبة (ichida)." },
        { target: "Darsdan keyin doʻstlarim bilan kutubxonaga borib, tarix haqida oʻqiymiz.", phonetic: "/dærsˈdæn kejin ... bilæn/", ar: "بعد الدرس (-dan keyin) سنذهب مع أصدقائي (bilan) إلى المكتبة لنقرأ عن التاريخ (haqida)." },
      ],
      wrong: {
        wrong: "Qishloqga boraman (إغفال قلب -ga إلى -qa بعد القاف q!). / Uyda boraman (استعمال لاحقة السكون -da بدلاً من اتجاه -ga مع فعل الذهاب!). / Keyin dars (وضع keyin قبل الاسم!).",
        right: "Qishloqqa boraman. / Uyga boraman. / Darsdan keyin.",
        whyAr: "في الإملاء الأوزبكي تنسجم اللاحقة -ga صوتياً مع الصامت اللهوي q لتصبح -qa (qishloqqa) ومع k لتصبح -ka (bilakka)؛ كما أن أدوات ما بعد الاسم مثل keyin/oldin/bilan تأتي بعد الاسم وتأخذ keyin/oldin حالة -dan قبله.",
      },
      quiz: {
        promptAr: "اختر اللواحق الأوزبكية الصحيحة لعبارة 'من القرية (qishloq) إلى الحديقة (bogʻ) في الصباح، والاجتماع بعد العمل (ish)':",
        correct: "Qishloqdan bogʻga ertalab borib, ishdan keyin uchrashamiz.",
        distractors: ["Qishloqga bogʻdan ertalab borib, keyin ish uchrashamiz.", "Qishloqdan bogʻqa ertalabda borib, ishgacha keyin uchrashamiz.", "Qishloqda bogʻda ertalab borib, ish bilan keyin uchrashamiz."],
        explanationAr: "المنشأ 'من القرية' يأخذ -dan (qishloqdan)، والوجهة 'إلى الحديقة' (bogʻ لا ينتهي بـ k/q فتأخذ -ga في الكتابة الحديثة bogʻga)، و'بعد العمل' يفرض حالة -dan قبل keyin (ishdan keyin).",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الصفات الأوزبكية التي **لا تتغير جنساً ولا عدداً ولا إعراباً** قبل الاسم، ومحددات المبالغة بـ **juda / haddan tashqari / yetarli**، والمقارنة باللاحقة **-roq** وحالة الفصل **-dan**، وصياغة الظروف باللاحقة **-cha / -larcha** أو باشتراك الصفة والظرف (`yaxshi`)!",
      formulas: [
        { labelAr: "ثبات الصفة الأوزبكية والمقارنة باللاحقة '-roq' والتفضيل بـ 'eng'", pattern: "katta uy (بيت كبير) · katta uylar (بيوت كبيرة — لا تُجمع الصفة!) | kattaroq (أكبر) · eng katta (الأكبر) | Sen mendan kattaroqsan (أنت أكبر مني — -dan للمقارن به!)." },
        { labelAr: "التكثيف والصفة المشبهة واللون المضاعف (Kuchaytiruv sifatlari!)", pattern: "juda chiroyli (جميل جداً) · haddan tashqari qimmat (غالٍ أكثر من اللازم) | تكرار المقطع الأول مع p/m/s للمبالغة: qip-qizil (أحمر قانٍ!) · op-oq (أبيض ناصع!) · yam-yashil (أخضر يانع!)." },
        { labelAr: "تحويل الصفة والاسم إلى ظرف (Ravish yasovchi qoʻshimchalar)", pattern: "doʻstona (بودية) · oʻzbekcha (بالأوزبكية) · tezda / tez (بسرعة) · yaxshi gapiradi (يتكلم جيداً — الصفة والظرف متطابقان في yaxshi, tez, koʻp!)." },
      ],
      examples: [
        { target: "Toshkent Samarqanddan kattaroq, lekin ikkalasi ham juda chiroyli shaharlar.", phonetic: "/sæmærqændˈdæn kættæˈroq/", ar: "طشقند أكبر (-roq) من سمرقند (-dan)، لكن كلتاهما مدينتان جميلتان جداً (ثبات الصفة chiroyli مع الجمع shaharlar!)." },
        { target: "Bahorda togʻlarning bagʻri yam-yashil maysalar bilan qoplanadi.", phonetic: "/jæm-jæˈʃil mæjsæˈlær/", ar: "في الربيع تكسى سفوح الجبال بأعشابٍ خضراء يانعة (yam-yashil للمبالغة الشديدة!)." },
        { target: "U oʻzbekcha juda ravon va xatosiz gaplashadi.", phonetic: "/ozbekˈʧæ ræˈvon/", ar: "هو يتحدث بالأوزبكية (oʻzbekcha) بطلاقة تامة ودون أخطاء (-siz)." },
      ],
      wrong: {
        wrong: "kattalar uylar (جمع الصفة katta قبل الاسم الجمع uylar؛ الصفة في الأوزبكية لا تُجمع أبداً!). / Mendan eng yaxshi (خلط eng التفضيل مع حالة المقارنة -dan؛ الصواب yaxshiroq!).",
        right: "katta uylar. / Mendan yaxshiroq.",
        whyAr: "تبقى الصفة الأوزبكية جامدة بصيغتها المفردة مهما تغير عدد الاسم أو حالته الإعرابية، وتستعمل -roq (لا eng) عند المقارنة بين طرفين بحرف -dan.",
      },
      quiz: {
        promptAr: "اختر الصيغة الأوزبكية السليمة لعبارة 'هذه الكتب الجديدة أغلى من تلك، لكنها الأجمل في المكتبة':",
        correct: "Bu yangi kitoblar ulardan qimmatroq, lekin kutubxonadagi eng chiroylisi.",
        distractors: ["Bu yangilar kitoblar ularga eng qimmat, lekin kutubxona chiroylisi.", "Bu yangi kitoblar ulardan eng qimmatroq, lekin chiroyliroq.", "Bu yangi kitob ulardan qimmat, lekin eng chiroyli kitoblar."],
        explanationAr: "الصفة yangi تبقى مفردة قبل الجمع (kitoblar)، والمقارنة تأخذ (ulardan + qimmatroq)، والتفضيل المطلق يأخذ eng chiroylisi.",
      },
    },
    aspectPastHabits: {
      summaryAr: "منظومة الجوانب الزمنية في الأوزبكية من الألف إلى الياء: التفريق الدقيق بين المضارع المستمر الراهن **-yap-**، والمضارع العادي/المستقبلي **-a/-y-**، والماضي الشهودي **-di**، والماضي السردي/الاستنتاجي **-gan**، والعادة الماضية الممتدة **-ar edi / -yotgan edi**!",
      formulas: [
        { labelAr: "صيغتا الحاضر والماضي الأساسية والعادة الماضية", pattern: "يحدث الآن بالضبط: oʻqiyapman (لاحقة -yap- = أقرأ الآن!) | عادة/حقيقة/مستقبل قريب: oʻqiyman (أقرأ عادة/سأقرأ) | ماضٍ متكرر/عادة منقطعة: Har kuni oʻqir edim (كنتُ أقرأ كل يوم — لاحقة -r/-ar + edi!)!" },
        { labelAr: "الفرق الجوهري بين الماضي المؤكد '-di' والماضي غير المشهود '-gan / -ibdi'", pattern: "Keldi (جاء — رأيته بعيني / حدث قاطع!) vs Kelgan / Kelibdi (لقد جاء فيما يبدو / سمعت أنه جاء / خبر مفاجئ بـ -ibdi!)." },
        { labelAr: "محددات الزمن الدقيقة (hali ham ما زال، allaqachon بالفعل، -dan beri منذ)", pattern: "Ikki yildan beri ishlayapman (أعمل منذ عامين — يظل المضارع مستمراً بـ -yap-!)." },
      ],
      examples: [
        { target: "Bolaligimda buvimning uyida har yozda dam olar edik.", phonetic: "/bolæliɡimˈdæ ... oˈlær eˈdik/", ar: "في طفولتي كنا نقضي العطلة (olar edik — عادة ماضية!) كل صيف في بيت جدتي." },
        { target: "Men uch yildan beri Toshkentda yashayapman va hali ham koʻp joylarni koʻrmaganman.", phonetic: "/uʧ jilˈdæn beri jæʃæjæpˈmæn/", ar: "أعيش في طشقند منذ ثلاث سنوات (-dan beri + -yapman!) وما زلتُ (hali ham) لم أرَ أماكن كثيرة (-maganman)." },
        { target: "Kecha kechqurun men uyga kelganimda, akam allaqachon uxlab qolgan ekan.", phonetic: "/kelɡænimˈdæ ... uxˈlæb qolˈɡæn ekæn/", ar: "مساء أمس حين عدتُ للبيت، اتضح أن أخي قد نام بالفعل (allaqachon + -gan ekan للاكتشاف المفاجئ!)." },
      ],
      wrong: {
        wrong: "Men uch yildan beri yashadim (استخدام الماضي التام للحدث المستمر حتى الآن؛ الصواب -yapman!). / Kecha koʻchada doʻstimni koʻrar edim (لاستعمال الحدث المفرد أمس يجب -di لا عادة -ar edim!).",
        right: "Men uch yildan beri yashayapman. / Kecha doʻstimni koʻrdim.",
        whyAr: "تستمر حالة '-dan beri' إلى الحاضر فتستعمل المضارع المستمر (-yap-)؛ أما الحدث المرة الواحدة في الماضي المشهود فيأخذ '-di'، بينما تختص '-ar edi' بالعادة الماضية المتكررة.",
      },
      quiz: {
        promptAr: "اختر التصريف الأوزبكي الدقيق لعبارة 'كنا نسير كل صباح إلى المدرسة، أما الآن فما زلنا نعمل منذ الصباح':",
        correct: "Har ertalab maktabga borar edik, hozir esa ertalabdan beri ishlayapmiz.",
        distractors: ["Har ertalab maktabga bordik, hozir esa ertalabdan beri ishladik.", "Har ertalab maktabga boryapmiz, hozir esa ertalabdan beri ishlar edik.", "Har ertalab maktabga boribdi, hozir esa ishlaymiz edi."],
        explanationAr: "العادة الماضية المتكررة تأخذ '-ar edi' (borar edik)، والاستمرار من نقطة ماضية للحاضر (-dan beri) يأخذ '-yap-' (ishlayapmiz).",
      },
    },
    quantifiersAgreement: {
      summaryAr: "قاعدة العدد والمعدود الصارمة في الأوزبكية والتركيات: **الاسم بعد أي عدد أو محدد كمية (`koʻp, bir necha, har bir`) يبقى مفرداً دائماً دون لاحقة الجمع `-lar`!**، مع صياغة الأعداد التجميعية بـ **-ta / -tadan** والتوافق العددي مع الفعل!",
      formulas: [
        { labelAr: "قانون إفراد المعدود الحديدي (Sanoq sonlardan keyin koʻplik qoʻyilmaydi!)", pattern: "beshta kitob (خمسة كتب — ممنوع *beshta kitoblar!) · koʻp odam (كثير من الناس — مفرد!) · bir necha kun (بضعة أيام — مفرد!) · hamma narsa (كل شيء!)." },
        { labelAr: "اللاحقة العددية التمييزية '-ta' والتوزيعية '-tadan'", pattern: "uchta olma (ثلاث تفاحات — تضاف -ta قبل المعدود الملموس!) vs uchinchi uy (البيت الثالث — ترتيبي بـ -(i)nchi!) | ikkitadan (اثنين اثنين / لكل شخص اثنان!)." },
        { labelAr: "مطابقة الفعل مع الجمع والجماد والاحترام", pattern: "مع الفاعل غير العاقل أو عند وجود رقم كبير: Koʻp odamlar keldi أو keldilar (يجوز إفراد الفعل keldi مع الفاعل الجمع لغير العاقل وأسماء العدد!)؛ أما مع biz/siz/ular غير محذوف: biz keldik!" },
      ],
      examples: [
        { target: "Stol ustida beshta qiziqarli kitob va bir nechta qalam bor.", phonetic: "/beʃˈtæ qiziqærˈli kiˈtob/", ar: "على الطاولة خمسة كتبٍ شيّقة (beshta kitob — مفرد دون -lar!) وبضعة أقلام (bir nechta qalam)." },
        { target: "Har bir talabaga ikkitadan yangi daftar berildi.", phonetic: "/hær bir tælæbæˈɡæ ikkitæˈdæn/", ar: "أُعطيَ لكل طالب (har bir talaba — مفرد!) دفتران جديدان لكلٍّ منهم (ikkitadan!)." },
        { target: "Bu yerda koʻp odam yashaydi, lekin koʻchalari juda tinch.", phonetic: "/kop oˈdæm jæʃæjˈdi/", ar: "يعيش هنا أناس كثيرون (koʻp odam — مفرد!) لكن شوارعها هادئة جداً." },
      ],
      wrong: {
        wrong: "uchta kitoblar / koʻp odamlarlar / har bir talabalar (إضافة -lar بعد عدد أو محدد كمية!).",
        right: "uchta kitob · koʻp odam (o koʻplab odamlar) · har bir talaba.",
        whyAr: "تمنع القاعدة الأوزبكية تكرير علامة الجمع بعد الأرقام أو محددات الكمية مثل bir necha, har bir, koʻp, bir qancha، ويبقى الاسم المعدود مفرداً تماماً.",
      },
      quiz: {
        promptAr: "اختر التركيب الصحيح في الأوزبكية لعبارة 'سبعة طلاب، وبضعة أيام، وكل مدينة':",
        correct: "Yetti nafar talaba, bir necha kun, har bir shahar.",
        distractors: ["Yetti talabalar, bir necha kunlar, har bir shaharlar.", "Yettita talabalar, koʻp kunlari, hamma shaharlarim.", "Yetti nafar talabalar, bir nechta kunlar, har shahar."],
        explanationAr: "يبقى المعدود مفرداً دائماً بعد الأعداد (yetti nafar talaba) وبعد bir necha (kun) وبعد har bir (shahar) دون أي لاحقة جمع -lar.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "إعراب الأفعال المتلازمة في الأوزبكية (Feʼl boshqaruvi): الأفعال التي تحكم حالة **المفعول المحدّد (-ni)**، مقابل الأفعال التي تفرض **حالة التوجه (-ga)** مثل الثقة والنظر والبدء، مقابل **حالة المنشأ (-dan)** مثل الخوف والفخر والتعب والاعتذار!",
      formulas: [
        { labelAr: "حكم الحالة -ga (Yönalish kelishigi) على عكس العربية أو الإنجليزية!", pattern: "ishonmoq → ...-ga ishonmoq (يثق بـ!) · qaramoq → ...-ga qaramoq (ينظر إلى!) · yordam bermoq → ...-ga yordam bermoq (يساعد شخصاً!) · boshlamoq → (عمل)-ga kirishmoq / (مصدر)-ni boshlamoq! · qiziqmoq → ...-ga qiziqmoq (يهتم بـ!)." },
        { labelAr: "حكم الحالة -dan (Chiqish kelishigi: 'من/عن' رغم معاني متنوعة!)", pattern: "qoʻrqmoq → ...-dan qoʻrqmoq (يخاف من!) · xursand boʻlmoq → ...-dan xursand boʻlmoq (يسعد بـ!) · charchamoq → ...-dan charchamoq (يتعب من!) · faxrlanmoq → ...-dan/-bilan faxrlanmoq (يفخر بـ!) · kechirim soʻramoq → ...-dan (يعتذر لـ شخص!)." },
        { labelAr: "الفرق الجبار في المفعول به: نكرة (مجرد) vs معرّف/محدّد (-ni)!", pattern: "Men kitob oʻqiyapman (أقرأ كتاباً ما — عام دون -ni!) vs Men bu kitobni oʻqiyapman (أقرأ هذا الكتاب تحديداً — مع -ni وجوباً مع bu / oʻz / ملكية!)." },
      ],
      examples: [
        { target: "Men senga toʻliq ishonaman va bu qiyin ishda senga yordam beraman.", phonetic: "/senˈɡæ ... iʃonæˈmæn/", ar: "أثقُ بكَ (senga بحالة -ga!) تماماً وسأساعدك (senga بحالة -ga!) في هذا العمل الصعب." },
        { target: "U balandlikdan qoʻrqadi, lekin yangi tajribadan juda xursand boʻldi.", phonetic: "/bælændlikˈdæn qorqæˈdi/", ar: "هو يخاف من المرتفعات (-dan)، لكنه سُعدَ كثيراً بالتجربة الجديدة (-dan)." },
        { target: "Akam mendan kechirim soʻradi va oʻsha xatoni boshqa qilmaslikka vaʼda berdi.", phonetic: "/menˈdæn keʧiˈrim soræˈdi/", ar: "طلب أخي مني المعذرة (mendan بحالة -dan!) ووعد بعدم تكرار ذلك الخطأ (xatoni بـ -ni لأن قبله oʻsha!)." },
      ],
      wrong: {
        wrong: "Seni yordam beraman / Seni ishonaman (إعطاء المفعول المباشر -ni لأفعال تحكم الحالة -ga!). / Men bu kitob oʻqidim (ترك اسم الإشارة المحدّد دون لاحقة -ni!).",
        right: "Senga yordam beraman / Senga ishonaman. / Men bu kitobni oʻqidim.",
        whyAr: "يتطلب فعلا المساعدة (yordam bermoq) والثقة (ishonmoq) والاهتمام (qiziqmoq) حالة الاتجاه -ga، بينما تأخذ أفعال الخوف والفرح والاعتذار حالة -dan، ويُلزم أي مفعول معرف (بإشارة أو ملكية) بإلحاق -ni.",
      },
      quiz: {
        promptAr: "اختر حالات الإعراب السليمة للأفعال الثلاثة: 'أهتم باللغات (tillar + qiziqmoq)، أخاف من الكلب (it + qoʻrqmoq)، أقرأ هذه الرسالة (bu xat + oʻqimoq)':",
        correct: "Tillarga qiziqaman, itdan qoʻrqaman, bu xatni oʻqiyapman.",
        distractors: ["Tillarni qiziqaman, itga qoʻrqaman, bu xat oʻqiyapman.", "Tillardan qiziqaman, itni qoʻrqaman, bu xatga oʻqiyapman.", "Tillar bilan qiziqaman, itda qoʻrqaman, bu xatni oʻqiyapman."],
        explanationAr: "يحكم qiziqmoq حالة -ga (tillarga)، ويحكم qoʻrqmoq حالة -dan (itdan)، ويلزم المفعول المعرّف بـ bu لاحقة -ni (bu xatni).",
      },
    },
    adverbialClauses: {
      summaryAr: "الربط المركب في الأوزبكية عبر أدوات العلة والغاية والاستدراك (**chunki, shuning uchun, garchi ... boʻlsa ham**) وعبر الصياغة التركية الأوزبكية الأنيقة من دون حرف ربط أحياناً باستخدام **أشباه الجمل الفعلية (Sifatdosh / Ravishdosh: `-gani uchun`, `-ish uchun`, `-ganda`, `-sa ham`)**!",
      formulas: [
        { labelAr: "السبب بالاسم الفعلي '-gani / -ganligi uchun' (لأنه/بسبب أن...) مقابل 'chunki'!", pattern: "أسلوب حواري: Kelmadim, chunki kasal edim (لم آتِ، لأنني كنت مريضاً) | أسلوب رصين متكامل في النهاية: Kasal boʻlganim uchun kelmadim (بسبب كوني مريضاً لم آتِ — الفاعل يتصل كملكية -im في boʻlgan-im!)." },
        { labelAr: "الغاية والهدف بـ '-ish uchun' (لكي — فاعل واحد) مقابل '-(i)shi uchun' (لكي — فاعلان مختلفان!)", pattern: "Oʻqish uchun keldim (جئتُ لكي أدرس — فاعل واحد!) vs Sen yaxshi oʻqishing uchun senga kitob oldim (اشتريتُ لك كتاباً لكي تدرسَ أنتَ جيداً — لاحظ -(i)ng في oʻqishing!)." },
        { labelAr: "الاستدراك المتقدم بـ '-sa ham / garchi ... -sa ham / -ishiga qaramay' (رغم أن)", pattern: "Yomgʻir yogʻsa ham (أو Yomgʻir yogʻishiga qaramay), biz yoʻlga chiqdik (رغم هطول المطر، انطلقنا في الطريق!)." },
      ],
      examples: [
        { target: "Kech qolganim uchun uzr soʻrayman, chunki yoʻlda tirbandlik katta edi.", phonetic: "/ketʃ qolɡæˈnim uˈtʃun/", ar: "أعتذر لأنني تأخرت (kech qolganim uchun)، إذ (chunki) كان الازدحام شديداً في الطريق." },
        { target: "Ota-onam xursand boʻlishi uchun imtihonlardan aʼlo baho olishga harakat qilyapman.", phonetic: "/xursænd boliˈʃi utʃun/", ar: "أسعى لنيل درجات ممتازة لكي يسعد والداي (اختلاف الفاعل ← boʻlish-i uchun!)." },
        { target: "Garchi vaqt kam boʻlsa ham, barcha vazifalarni oʻz vaqtida tugatdik.", phonetic: "/ˈɡærʧi væqt kæm bolˈsæ hæm/", ar: "على الرغم من أن الوقت كان قليلاً (Garchi ... boʻlsa ham)، أنهينا جميع المهام في وقتها." },
      ],
      wrong: {
        wrong: "Men seni koʻrish uchun senga pul berdim (إسناد الفاعل لغيره بلا ملكية؛ والصواب: sen dam olishing uchun أو seni koʻrishim uchun!).",
        right: "Sen dam olishing uchun senga taʼtil berdim.",
        whyAr: "عند اختلاف فاعل الغاية عن فاعل الجملة الرئيسية في الأوزبكية، يلزم إلحاق ضمير الملكية الخاص بالفاعل الثاني على المصدر (olish-ing uchun = لكي تأخذ أنت).",
      },
      quiz: {
        promptAr: "اختر الربط الأوزبكي السليم لمعنى 'رغم أن الطقس كان بارداً (-sa ham)، فتحتُ النافذة لكي يدخل الهواء النقي (toza havo kirishi uchun)':",
        correct: "Havo sovuq boʻlsa ham, toza havo kirishi uchun derazani ochdim.",
        distractors: ["Havo sovuq chunki, toza havo kirish uchun derazani ochdim.", "Havo sovuq boʻlgani uchun, toza havo kirishi ham derazani ochdim.", "Garchi havo sovuq boʻlib, toza havo kirish uchun deraza ochdim."],
        explanationAr: "يستعمل الاستدراك صيغة boʻlsa ham، وتتطلب الغاية مع فاعل مختلف (الهواء النقي) إلحاق ملكية الغائب -i بالمصدر (kirishi uchun).",
      },
    },
    wishesConditionals: {
      summaryAr: "صيغ التمني والندم والشرط الحقيقي والافتراضي في الأوزبكية: اللاحقة الشرطية الأساسية **-sa** (تحمل معها التمني أيضاً بـ **-sa edi / koshki**)، ومطابقتها للأزمنة المختلفة مع **edim/edi** للشرط المخالف للواقع والندم!",
      formulas: [
        { labelAr: "الشرط الحقيقي/المحتمل (-(i)b/-sa + مضارع/أمر) مقابل الافتراضي والندم الماضي (-sa edi + -(a)r edi!)", pattern: "واقعي: Agar vaqting boʻlsa, kel (إن كان لديك وقت، تعالَ!) | افتراضي أو ندم غير متحقق: Agar kecha vaqtim boʻlganida edi (أو boʻlsa edi), albatta kelar edim (لو كان لدي وقت أمس، لكنتُ جئتُ بالتأكيد — لاحظ -r edi في الجواب!)." },
        { labelAr: "التمني والرجاء ('ليتني' بـ Koshki ... -sa edi / -sam edi!)", pattern: "Koshki hozir yoz boʻlsa edi! (ليت الصيف الآن!) · Koshki u bilan gaplashgan boʻlsam edi! (يا ليتني تحدثتُ معه!)." },
        { labelAr: "شرط الاستثناء والحصر (agar ... -masa / faqat ... sharti bilan)", pattern: "Agar yordam bermasangiz (ما لم تساعدونا)، bu ish bitmaydi (لن ينتهي هذا العمل)." },
      ],
      examples: [
        { target: "Agar kecha biroz ertaroq chiqqanimda edi, poyezdga kech qolmas edim.", phonetic: "/ʧiqqænimˈdæ eˈdi ... qolˈmæs eˈdim/", ar: "لو كنتُ خرجتُ أمس أبكر قليلاً (-ganimda edi)، لما تأخرتُ عن القطار (-mas edim!)." },
        { target: "Koshki barcha insonlar bir-birini tushunib, tinchlikda yashasa edi!", phonetic: "/ˈkoʃki ... jæʃæˈsæ eˈdi/", ar: "ليت (Koshki) جميع البشر يتفاهمون ويعيشون بسلام (-sa edi!)." },
        { target: "Men siz bilan boraman, faqat kechqurun qaytib kelishimiz sharti bilan.", phonetic: "/ˈʃærti biˈlæn/", ar: "سأذهب معكم، بشرط أن (sharti bilan) نعود في المساء." },
      ],
      wrong: {
        wrong: "Agar kecha kelding, men xursand boʻldim (إهمال اللاحقة الشرطية -sa في جملة الشرط!).",
        right: "Agar kecha kelganingda edi, men juda xursand boʻlar edim.",
        whyAr: "لا يُكتفى بـ agar مع صيغة ماضية عادية؛ يجب دائماً إلحاق علامة الشرط (-sa / -ganida edi) بفعل الشرط، وإلحاق (-r edi / -mas edi) بجواب الشرط الافتراضي.",
      },
      quiz: {
        promptAr: "اختر صيغة الندم والشرط المخالف للواقع السليمة لـ 'لو كنتُ أعلمُ هذا سابقاً (-ganimda edi)، لما قلتُ تلك الكلمة (-mas edim)':",
        correct: "Agar buni oldinroq bilganimda edi, bu gapni aytmas edim.",
        distractors: ["Agar buni oldinroq bildim, bu gapni aytmadim.", "Agar buni oldinroq bilaman, bu gapni aytmayman edi.", "Koshki buni bilib, bu gapni aytgan boʻlardim."],
        explanationAr: "تتكون بنية الندم الماضي الأوزبكية من (-gan+ملكيه+da edi) في الشرط و (-mas/-ar + edi) في الجواب.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "تراكيب الإبراز والبنية الفعلية المتقدمة في الأوزبكية: **الأفعال المساعدة المركبة (Koʻmakchi feʼllar)** مثل `olmoq / bermoq / qolmoq / yubormoq` التي تُكسب الفعل ظلال القدرة والفجائية والاكتساب، إضافةً إلى صياغة اسم الفاعل والمفعول بـ **-gan / -adigan** كبديل كامل لجمل الموصول، وتقديم **Bؤرة الكلام (Focus)** مباشرةً قبل الفعل!",
      formulas: [
        { labelAr: "ثورة الأفعال المساعدة المركبة (جذر + `-a/-y` أو `-ib` + فعل مساعد)!", pattern: "1) القدرة: yoza olaman (أستطيع الكتابة — -a + olmoq!) vs yoza olmayman (لا أستطيع!). 2) لصالح الغير: oʻqib beraman (أقرأ له/لها!). 3) المفاجأة/الاكتمال: uxlab qoldi (غفا فجأة!) · yozib qoʻydi (دوّنه مسبقاً!) · aytib yubordi (بادر بإخبارنا/أفلتت منه!)." },
        { labelAr: "حذف 'الذي/التي' عبر الوصف الفعلي (-gan للماضي، -yotgan للحاضر، -adigan للمستقبل!)", pattern: "Men oʻqigan kitob (الكتابُ الذي قرأتُه!) · Kelayotgan mehmon (الضيفُ الذي هو قادم!) · Ertaga boʻladigan majlis (الاجتماعُ الذي سيعقد غداً!)." },
        { labelAr: "قانون الإبراز الأوزبكي (الموضع الذهبي مباشرة قبل الفعل!)", pattern: "Kitobni kecha MEN oldim (أنا مَن أخذتُ الكتاب أمس — إسناد البؤرة لـ MEN بوضعه قبل الفعل مباشرة!)." },
      ],
      examples: [
        { target: "Kechagi majlisda qabul qilingan qarorni barchaga tushuntirib bera olasizmi?", phonetic: "/qæbul qilinˈɡæn ... tuʃuntiˈrib beˈræ olæsizˈmi/", ar: "هل تستطيعون (-a olasizmi) أن تشرحوا للجميع (tushuntirib bermoq — فعل مركب لفائدة الغير!) القرارَ الذي اتُّخذ في اجتماع أمس (-gan!)؟" },
        { target: "Charchaganidan u divanda oʻtirgan joyida uxlab qolibdi.", phonetic: "/uxˈlæb qolibˈdi/", ar: "من شدة تعبه نام فجأةً (uxlab qolmoq + -ibdi!) في مكانه جالساً على الأريكة." },
        { target: "Bu muhim xabarni birinchi boʻlib menga sen aytib berding.", phonetic: "/menˈɡæ sen æjˈtib berˈdiŋ/", ar: "أنتَ (تركيز قبل الفعل!) أول مَن أخبرَني بهذا الخبر المهم." },
      ],
      wrong: {
        wrong: "Men oʻqish olaman (استخدام المصدر -ish مع olmoq للاستطاعة؛ يجب صيغة -a/-y مثل oʻqiy olaman!). / Kitob qaysiki men oʻqidim (محاكاة أسلوب أوروبي ركيك بدل -gan: men oʻqigan kitob!).",
        right: "Men oʻqiy olaman. / Men oʻqigan kitob.",
        whyAr: "تُركّب صيغة القدرة بدمج (-a/-y) مع olmoq لا بالمصدر (-ish)، وتُعبر الأوزبكية الفصحى عن جملة الصفة والموصول بالصفة الفعلية (-gan / -adigan) قبل الموصوف لا بأدوات وصل متأخرة.",
      },
      quiz: {
        promptAr: "اختر الترجمة الأوزبكية الرصينة والأصلية لعبارة 'هل يمكنك أن تقرأ لي الرسالة التي وصلت للتو؟':",
        correct: "Hozirgina kelgan xatni menga oʻqib bera olasizmi?",
        distractors: ["Hozirgina keldi xat qaysiki menga oʻqish olamanmi?", "Hozir keladigan xatni meni oʻqib qolasizmi?", "Xatni hozirgina kelib, oʻqish berasizmi?"],
        explanationAr: "توصف الرسالة التي وصلت بالصفة الفعلية (kelgan xat)، ويتركب 'تقرأ لي' + 'هل يمكنك' من oʻqib ber- + -a olasizmi.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "الآلة الصرفية الإلصاقية (Agglutination) في الأوزبكية: بناء سلاسل معنوية كاملة من جذر واحد باللواحق المتتابعة (**-chi, -lik, -siz, -dosh, -kor, -xona, -lashtir-**)، حيث تحافظ الجذور على وضوحها مع تلاحق اللواحق في ترتيب هندسي ثابت!",
      formulas: [
        { labelAr: "لواحق المِهَن والتجريد والانتماء والرفقة (-chi / -lik / -dosh / -siz)", pattern: "ish (عمل) → ishchi (عامل) · doʻst → doʻstlik (صداقة) · yaxshi → yaxshilik (الخير) · vatan → vatandosh (مواطن/ابن وطن) · suv → suvsiz (بلا ماء) · baxt → baxtli / baxtsiz (سعيد/تعيس!)." },
        { labelAr: "لواحق الأماكن المقتبسة من الفارسية والسلاسل الفعلية المعقدة", pattern: "kutubxona (مكتبة) · kasalxona (مستشفى) · oshxona (مطعم/مطبخ) | سلسلة إلصاقية: bil (اعرف) → bil-im (علم) → bilim-don (عالم) → bilimdon-lik (العالمية) → bilimdonlig-imiz-ni (معرفتنا في حالة النصب!)." },
        { labelAr: "أوزان التعدية والتبادل والمشاركة على جذر الفعل (-tir/-dir، -ish، -il/-in)", pattern: "yoz (اكتب) → yoz-dir (أملِ/اجعله يكتب) · yoz-ish (تكاتبا) · yoz-il (كُتب — مبني للمجهول!)." },
      ],
      examples: [
        { target: "Vatandoshlarimiz orasidagi doʻstlik va hamkorlik yildan-yilga mustahkamlanmoqda.", phonetic: "/vætændoʃlæriˈmiz ... mustæhkæmlænmoqˈdæ/", ar: "تترسخ (-lan-moqda) الصداقة (doʻst-lik) والتعاون (hamkor-lik) بين مواطنينا (vatan-dosh-lar-imiz) عاماً بعد عام." },
        { target: "Bu maʼlumotlarning aniqligini tekshirtirish uchun mutaxassislarga murojaat qildik.", phonetic: "/æniqliɡiˈni tekʃirtiˈriʃ/", ar: "توجّهنا للمختصين لفحص والتثبت عبرهم (تعدية tekshir-tir-ish!) من دقة (aniq-lik) هذه المعلومات." },
        { target: "Shifoxonadagi shifokorlar va hamshiralar bemorlarga gʻamxoʻrlik qilishmoqda.", phonetic: "/ʃifoxoˈnæ ... ʃifoˈkorlær/", ar: "يعتني الأطباء (-kor) والممرضات في المستشفى (-xona) بالمرضى." },
      ],
      wrong: {
        wrong: "doʻst-lar-lik (ترتيب اللواحق خاطئ: تأتي لاحقة الاشتقاق -lik قبل الجمع -lar والملكية -imiz: doʻstliklarimiz!). / yaxshtirmoq دون التبادل الصوتي السليم (yaxshilamoq = حسّن، لا yaxshitirmoq!).",
        right: "yaxshiliklarimiz · yaxshilamoq.",
        whyAr: "تخضع السلاسل الإلصاقية الأوزبكية لترتيب صارم: الجذر ← لاحقة اشتقاق الكلمة (-chi, -lik) ← لاحقة الجمع (-lar) ← الملكية (-im) ← حالة الإعراب (-ni/-da).",
      },
      quiz: {
        promptAr: "اختر الترتيب الإلصاقي السليم للّواحق الأوزبكية في كلمة 'مواطنونا (في المفعول المحدد: vatan + dosh + lar + imiz + ni)' وكلمة 'بلا عمل (ish + siz + lik)':",
        correct: "vatandoshlarimizni · ishsizlik",
        distractors: ["vatanlarimizdoshni · ishsizlarlik", "vatandoshimizlarni · sizishlik", "vatandoshnilarmiz · ishliksiz"],
        explanationAr: "الترتيب القياسي: الجذر (vatan) ← لاحقة الاشتقاق (-dosh) ← الجمع (-lar) ← الملكية (-imiz) ← الإعراب (-ni)؛ وكذلك ish-siz-lik (البطالة).",
      },
    },
    punctuationMechanics: {
      summaryAr: "إملاء الأوزبكية اللاتينية الرسمية وضوابطها الحساسة: الفرق الفاصل بين الحرفين **oʻ** و **o** (والإجبار على استعمال العلامة المقلوبة `ʻ` لا الفاصلة العليا)، وعلامة السكتة الحنجرية/العربية **ʼ** (*tutuq belgisi*) مثل `maʼno` و `aʼlo` التي تغير المعنى كلياً، وتليين الحروف `k→g / q→gʻ`!",
      formulas: [
        { labelAr: "الفرق الكتابي المصيري بين 'oʻ' (واو مضمومة) و 'gʻ' و 'ʼ' (الهمزة/العين — Tutuq belgisi)!", pattern: "1) ʻ (oʻzbek, toʻgʻri, oʻqimoq = يقرأ، gʻalaba = نصر): حرف خاص يتبع o أو g فقط ليصنع حرفاً جديداً! | 2) ʼ (maʼno = معنى، sanʼat = فن، moʻjiza vs taʼlim = تعليم): يمد المتحرك أو يفصل الصامت عن المتحرك (مثل surʼat = سرعة vs surat = صورة!!)." },
        { labelAr: "قانون تليين الصامت الأخير 'k → g' و 'q → gʻ' عند إضافة متحرك!", pattern: "kitob + im = kitobim (لا يتغير) | لكن: yurak (قلب) + im = yuragim (انقلبت k إلى g!!) · oʻrtoq (رفيق) + im = oʻrtogʻim (انقلبت q إلى gʻ!!) · qishloq + i = qishlogʻi!" },
        { labelAr: "كتابة الكلمات المركبة بالربط التام أو المسافة (Qoʻshma va juft soʻzlar)", pattern: "المتزاوجات المتضادة أو المزدوجة تأخذ شرطة (-): ota-ona (الوالدان) · katta-kichik · kecha-kunduz · tez-tez | أما لاحقة الاستفهام -mi و -chi و -a/-ya فتُكتب متصلة: Keldingizmi? / Siz-chi? (-chi للربط يسبقها شرطة!)." },
      ],
      examples: [
        { target: "Bu soʻzning maʼnosi bilan talaffuzini toʻgʻri oʻrganish juda muhimdir.", phonetic: "/sozˈniŋ mæːnoˈsi ... toɣˈri/", ar: "من المهم جداً تعلم معنى (maʼno بالهمزة!) هذه الكلمة ونطقها بشكل صحيح (toʻgʻri بحرفَي oʻ و gʻ!)." },
        { target: "Mening aziz oʻrtogʻim yuragimdagi barcha sirlarni yaxshi biladi.", phonetic: "/ortoɣˈim juræɡimˈdæɡi/", ar: "رفيقي العزيز (oʻrtoq + im → oʻrtogʻim!) يعرف جيداً كل أسرار قلبي (yurak + im → yuragim!)." },
        { target: "Ota-onangizning sogʻligʻi yaxshimi? Men-chi, bugun biroz bandman.", phonetic: "/otæ-onæŋizˈniŋ soɣliɣˈi/", ar: "هل صحة (sogʻliq → sogʻligʻi) والديكم (ota-ona بالشرطة!) جيدة؟ أما أنا (Men-chi بالشرطة مع -chi!) فمشغول قليلاً اليوم." },
      ],
      wrong: {
        wrong: "surat (صورة) بدلاً من surʼat (سرعة — إسقاط tutuq belgisi يقلب المعنى!). / oʻrtoqim و yurakim (إهمال إبدال q→gʻ و k→g!). / Menchi (إغفال الشرطة في -chi، أو كتابة Keldingiz-mi بالشرطة!).",
        right: "surʼat (سرعة) · oʻrtogʻim · yuragim · Men-chi · Keldingizmi?",
        whyAr: "تلتزم الأوزبكية إبدال صامتي q/k إلى gʻ/g عند لحوق بادئة تبدأ بمتحرك (yurak→yuragim، oʻrtoq→oʻrtogʻim) باستثناء بعض الكلمات المستعارة؛ كما تفصل اللاحقة التأكيدية -chi بشرطة (Men-chi?) بينما تلتصق -mi بلا شرطة ولا مسافة.",
      },
      quiz: {
        promptAr: "اختر التصريف الإملائي السليم للكلمات الأوزبكية التالية: 1) قلبي (yurak + im)، 2) صديقي (oʻrtoq + im)، 3) سرعة مقابل صورة:",
        correct: "yuragim · oʻrtogʻim · surʼat / surat",
        distractors: ["yurakim · oʻrtoqim · surat / surʼat", "yuragʻim · oʻrtogim · surat / surat", "yurakim · oʻrtogʻim · surʼat / surʼat"],
        explanationAr: "يتلين k إلى g (yuragim) و q إلى gʻ (oʻrtogʻim) قبل اللاحقة المتحركة؛ وتفصل علامة ʼ كلمة surʼat (سرعة) عن surat (صورة).",
      },
    },
  },
  {
    lang: "az",
    nameAr: "الأذربيجانية",
    pronounMatrix: {
      summaryAr: "الضمائر الشخصية والأدبية الأذربيجانية (**mən, sən, o, biz, siz, onlar**) في حالاتها الست، مع **ملكية الأسماء وفق قانون التناغم الصوتي الرباعي (`-ım/-im/-um/-üm`)**، وقاعدة **n** الحاجزة العجيبة في ضمائر الإشارة والمفعول (`bunu, ona, məndə`)!",
      formulas: [
        { labelAr: "الضمائر الستة وتصريفها مع اللواحق الفعلية والاسمية", pattern: "mən → mənim (ملكي) / mənə (لي — لاحظ: ben→bana في التركية تصبح mən→mənə في الأذرية بدون شذوذ!) | sən → sənə | o → ona (إقحام n الوقائي!) / onu / ondan!" },
        { labelAr: "حاجز الصوائت الصامت في الملكية (لواحق -ım⁴ بعد صامت، -m بعد متحرك + s في الغائب!)", pattern: "kitab → kitabım (كتابي) / kitabı (كتابه) | ana (أم) → anam (أمي) / anası (أمه — إقحام s قبل ı!) | qələm → qələmim · göz → gözüm!" },
        { labelAr: "الانعكاس بـ 'öz' والمخاطبة المهذبة بـ 'Siz'", pattern: "özüm (بنفسي) · özünüz (بنفسك/بنفسكم) · Sizə təşəkkür edirəm (أشكرك حضرتك — فعل مع -əm ومخاطبة sizə!)." },
      ],
      examples: [
        { target: "Mən öz yeni kitabımı dostuma verdim, o isə onu diqqətlə oxudu.", phonetic: "/mæn øz jeˈni kitɑbɯˈmɯ dostuˈmɑ verˈdim/", ar: "أعطيتُ كتابي الجديد الخاص بي (öz kitabım-ı) لصديقي (dost-um-a)، أما هو فقرأه (onu — بحاجز n!) باهتمام." },
        { target: "Anası ona hər səhər isti çay hazırlayır.", phonetic: "/ɑnɑˈsɯ oˈnɑ/", ar: "أمه (ana + sı!) تحضّر له (o + n + a!) شاياً ساخناً كل صباح." },
        { target: "Siz özünüz bu məsələni həll edə bilərsinizmi?", phonetic: "/siz øzyˈnyz/", ar: "هل تستطيعون حضرتكم أنفسكم (Siz özünüz) حل هذه المسألة؟" },
      ],
      wrong: {
        wrong: "Oa / Ou (إهمال حرف الوقاية n عند تصريف الغائب o إلى المفعول والإشارة؛ الصواب ona / onu!). / Mənim kitab (حذف لاحقة الملكية -ım؛ الصواب mənim kitabım!).",
        right: "ona / onu · mənim kitabım.",
        whyAr: "تُلزم الأذربيجانية إقحام الصامت الوقائي n عند إلحاق حالات الإعراب بضمائر o, bu, şu (ona, onu, buna, bundan)، وإلزام مطابقة لاحقة الملكية في المضاف إليه.",
      },
      quiz: {
        promptAr: "اختر التصريف السليم لعبارة 'أعطيتُه (o → المفعول به) كتابَ أخي (qardaşım-ın kitab-ı)':",
        correct: "Qardaşımın kitabını ona verdim.",
        distractors: ["Qardaşımın kitab oa verdim.", "Qardaşım kitabı on verdim.", "Mənim qardaş kitabını oya verdim."],
        explanationAr: "يتصل بالمملوك المضاف إليه في المفعول المحدّد لاحقة الغائب + حاجز n + لاحقة المفعول (kitab-ı-n-ı)، ويأخذ الضمير o حاجز n في التوجه ليصبح ona.",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام الأذربيجاني المتميز بقاعدتين إملائيتين ونحويتين حاسمتين: الأداة **-mı / -mi / -mu / -mü** المتصلة بالفعل (عكس التركية التي تفصلها بمسافة!!)، وقوة النغمة التقريرية في الأسئلة السريعة، وأدوات الاستفهام المتصرفة (**kim, nə, hara, harada, niyə, necə**).",
      formulas: [
        { labelAr: "التوافق الصوتي الرباعي للأداة '-mı/-mi/-mu/-mü' — متصلة مباشرة بالكلمة في الأذرية!", pattern: "a/ı → -mı (Gəldilərmı? لا، ə→-mi: Gəldilərmi? · Aldınızmı? = هل أخذتم؟) | e/ə/i → -mi (Bildinmi? = هل علمتَ؟) | o/u → -mu (Oxudunmu? = هل قرأتَ؟) | ö/ü → -mü (Gördünmü? = هل رأيتَ؟) — متصلة بلا مسافة في الأذرية الرسمية!" },
        { labelAr: "حالات أداة المكان 'hara' (أين) الدقيقة في الأذرية (تختلف عن التركية nerede!)", pattern: "Harada? (أين في موقع؟) · Haraya? (إلى أين؟) · Haradan? (من أين؟) · Kim? (مَن) · Nə? (ماذا) · Niyə / Nə üçün? (لماذا) · Nə vaxt / Haçan? (متى) · Neçə / Nə qədər? (كم)." },
        { labelAr: "انظر الفارق الدقيق في الترتيب مع الشك في الفعل المضارع: Gəlirsənmi? مقابل Gəlirsinizmi?", pattern: "لاحظ أن اللاحقة الشخصية (-sən/-siniz) تسبق أداة الاستفهام (-mı⁴) في الأذرية (عكس التركية Geliyor musun? إذ الأذرية Gəlirsənmi?!!)." },
      ],
      examples: [
        { target: "Siz dünənki konserti bəyəndinizmi və harada oturdunuz?", phonetic: "/bæjændiˈnizmi væ hɑrɑˈdɑ/", ar: "هل أعجبتكم حفلة الأمس (bəyəndinizmi — متصل، والشخصية -niz تسبق -mi!) وأين جلستم؟" },
        { target: "Bu xəbəri haradan eşitdin və niyə mənə əvvəl demədin?", phonetic: "/hɑrɑˈdɑn eʃitˈdin/", ar: "من أين (haradan) سمعتَ هذا الخبر ولماذا (niyə) لم تقل لي من قبل؟" },
        { target: "Sabah Bakıya qatarla gedəcəksinizmi, yoxsa təyyarə ilə?", phonetic: "/ɡedædʒæksiˈnizmi/", ar: "هل ستذهبون إلى باكو غداً بالقطار (-cəksinizmi!) أم بالطائرة؟" },
      ],
      wrong: {
        wrong: "Gəlir mi sən? / Gəlirsən mi? (فصل -mı⁴ بمسافة أو وضعها قبل اللاحقة الشخصية كما في التركية! الصواب الأذري متصل بعد الشخصية: Gəlirsənmi?).",
        right: "Gəlirsənmi? / Oxudunuzmu?",
        whyAr: "على عكس التركية الإسطنبولية، تُكتب أداة الاستفهام الأذربيجانية (-mı/-mi/-mu/-mü) متصلةً تماماً بنهاية الكلمة وتأتي بعد اللاحقة الشخصية مباشرةً (Gəlir-sən-mi?، Gördü-nüz-mü?).",
      },
      quiz: {
        promptAr: "اختر التصريف الاستفهامي الأذربيجاني السليم إملائياً وصوتياً للأفعال: 'هل رأيتَ (görmək → gördün + ؟)'، و'هل قرأتُم (oxumaq → oxudunuz + ؟)':",
        correct: "Gördünmü? · Oxudunuzmu?",
        distractors: ["Gördün mü? · Oxudunuz mu?", "Gördü mü sən? · Oxudu mu siz?", "Gördünmi? · Oxudunuzmı?"],
        explanationAr: "تتبع -mı⁴ التوافق الرباعي وتُلصق في الأذرية بعد علامة الشخص: الحرف ü يأخذ -mü (Gördünmü?) والحرف u يأخذ -mu (Oxudunuzmu?).",
      },
    },
    prepositionsMatrix: {
      summaryAr: "الإعراب المكاني والزماني في الأذربيجانية عبر التوافق الصوتي الثنائي **(a/ı/o/u → -a/-da/-dan) مقابل (e/ə/i/ö/ü → -ə/-də/-dən)**، والحروف المقلوبة من الساكن للصوتي **(k→y, q→ğ)** قبل **-a/-ə**، وأسماء المواضع الإضافية (`üstündə, altında, yanında`)!",
      formulas: [
        { labelAr: "التوافق الثنائي الصارم (-a/-ə و -da/-də و -dan/-dən) وحماية 'y' بعد العلة!", pattern: "متحركات خلفية (a,ı,o,u): ev? لا ev أمامي! kitab → kitaba / kitabda / kitabdan | otaq → otağa (تليين q→ğ!!)! | متحركات أمامية (e,ə,i,ö,ü): ev → evə / evdə / evdən | küçə → küçəyə (حاجز y بعد متحرك: küçə+y+ə!)." },
        { labelAr: "تليين الصامت الأخير قبل حروف الجر التي تبدأ بمتحرك (-a/-ə/-ı⁴)", pattern: "otaq + a = otağa (إلى الغرفة: q→ğ!) · çörək + ə = çörəyə (إلى الخبز: k→y!! — علامة فارقة في الأذرية، مثل ürək→ürəyim و küçə→küçəyə!)." },
        { labelAr: "تحديد المكان بالاسم المضاف وأدوات ما بعد الاسم (ilə / üçün / kimi / qədər)", pattern: "masanın üstündə (على الطاولة) · binanın qarşısında (أمام المبنى) · məktəbdən sonra (بعد المدرسة — -dan قبل sonra/əvvəl!) · evə qədər (حتى البيت — -a/-ə قبل qədər/kimi!)." },
      ],
      examples: [
        { target: "Uşaqlar səhər tezdən evdən çıxıb məktəbə getdilər.", phonetic: "/evˈdæn ʧɯˈxɯb mæktæˈbæ/", ar: "خرج الأطفال صباحاً باكراً من البيت (-dən) وذهبوا إلى المدرسة (-ə)." },
        { target: "Qələm masanın üstündədir, çanta isə stulun altındadır.", phonetic: "/mɑsɑˈnɯn ystynˈdædir/", ar: "القلم فوق الطاولة (masanın üstündə)، أما الحقيبة فتحت الكرسي (altında)." },
        { target: "Dərsdən sonra kitabxanaya gedib, axşama qədər orada qaldıq.", phonetic: "/dærsˈdæn sonˈrɑ ... ɑxʃɑˈmɑ qæˈdær/", ar: "بعد الدرس (-dən sonra) ذهبنا إلى المكتبة (kitabxana + y + a) وبقينا هناك حتى المساء (-a qədər!)." },
      ],
      wrong: {
        wrong: "otaqa / evda / məktəbə qədər dərs sonra (تجاهل التوافق الثنائي وتليين q→ğ، ونسيان -dən قبل sonra!).",
        right: "otağa · evdə · dərsdən sonra · axşama qədər.",
        whyAr: "يفرض التناغم الثنائي (e/ə/i/ö/ü → -ə/-də/-dən) بقاء ev مع -də لا -da؛ كما يتلين القاف q إلى ğ (otaq → otağa) والكاف k إلى y (ürək → ürəyə) قبل حروف العلة.",
      },
      quiz: {
        promptAr: "طبّق التوافق الصوتي والتليين الصحيح في العبارات التالية: 'إلى الغرفة (otaq)، في الجامعة (universitet)، بعد العمل (iş + sonra)':",
        correct: "otağa · universitetdə · işdən sonra",
        distractors: ["otaqa · universitetda · işə sonra", "otağə · universitetdə · iş sonra", "otaqa · universitetdə · işdə sonra"],
        explanationAr: "تتلين q في otaq إلى ğ وتأخذ -a الخلفية (otağa)، وآخر مقطع في universitet هو e الأمامي فيأخذ -də، وتفرض sonra حالة -dən قبلها (işdən sonra).",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الصفات الأذربيجانية الثابتة (بلا جنس أو جمع قبل الاسم)، والتدرج بالمقارنة **(isim)-dən daha [صفة]** أو **(isim)-dən [صفة]** (دون الحاجة الحتمية لـ daha!)، والتفضيل بـ **ən**، وصياغة المبالغة والتكرار وتكوين الظروف بـ **-ca / -la / -cə**!",
      formulas: [
        { labelAr: "المقارنة بـ '-dan/-dən (daha)' والتفضيل المطلق بـ 'ən'", pattern: "Bakı Gəncədən (daha) böyükdür (باكو أكبر من گنجة — يكفي -dən لإنتاج معنى التفضيل المقارن!) | ən böyük şəhər (أكبر مدينة — ən!)." },
        { labelAr: "درجات الكثرة والشدة والمضاعفة الصوتية المذهلة (çox / olduqca / lap / həddindən artıq)", pattern: "çox dadlı (لذيذ جداً) · həddindən artıq bahalı (باهظ فوق الحد) · قوالب التكثيف بالحرف الشبيه: qap-qara → qapqara (أسود حالك، متصل بدون شرطة في الأذرية الحديثة!!) · yamyaşıl (أخضر فاقع!) · ağappaq (أبيض ناصع!)." },
        { labelAr: "الصفات التي تعمل كظروف مقابل الظروف المشتقة (-ca² / -casına / ilə)", pattern: "yaxşı oxuyur (يقرأ جيداً) · tez gəldi (جاء سريعاً) · türkcə / azərbaycanca danışmaq (يتحدث بالتركية/الأذربيجانية — متصل!) · diqqətlə (باهتمام ← diqqət + ilə/lə!)." },
      ],
      examples: [
        { target: "Bu yol o birindən daha qısa və daha rahatdır, ətrafı isə yamyaşıl meşəlikdir.", phonetic: "/o biriˈndæn dɑˈhɑ qɯˈsɑ ... jɑmjɑˈʃɯl/", ar: "هذا الطريق أقصر وأريح من ذاك الآخر (-ndən daha)، ومحيطه غابة خضراء ناصعة (yamyaşıl — كلمة واحدة متصلّة!)." },
        { target: "Xəzər dənizi dünyanın ən böyük gölüdür.", phonetic: "/æn bøˈjyk ɡølyˈdyr/", ar: "بحر قزوين هو أكبر (ən böyük) بحيرة في العالم." },
        { target: "O, Azərbaycan dilində çox səlis və diqqətlə danışır.", phonetic: "/tʃox sæˈlis væ diqqætˈlæ/", ar: "هو يتحدث اللغة الأذربيجانية بطلاقة كبيرة وبعناية (diqqətlə)." },
      ],
      wrong: {
        wrong: "gözəllər qızlar (جمع الصفة قبل الاسم؛ الصفة الأذرية لا تُجمع!). / qap-qara / yam-yaşıl (استعمال الشرطة مع المبالغة المتصلة في الإملاء الأذري — في التركية والأذرية تُكتب كلمة واحدة: qapqara, yamyaşıl، عكس الأوزبكية qop-qora!).",
        right: "gözəl qızlar · qapqara · yamyaşıl.",
        whyAr: "تبقى الصفة في الأذربيجانية مفردة دائماً قبل الأسماء الجمع؛ كما يُلصق مقطع الشدة المضعف في الصفات اللونية ككلمة واحدة متصلة (qapqara, ağappaq, yamyaşıl).",
      },
      quiz: {
        promptAr: "اختر الجملة الأذربيجانية الصحيحة لعبارة 'هذه الكتب الجديدة أجمل من تلك الكتب، وهي الأرخص في المتجر':",
        correct: "Bu yeni kitablar o kitablardan daha gözəldir və mağazada ən ucuzudur.",
        distractors: ["Bu yenilər kitablar o kitablara ən gözəldir və daha ucuz.", "Bu yeni kitablar o kitablardan ən gözəldir və ucuzlar.", "Bu yeni kitablardan o kitablar daha gözəl və ən ucuzudur."],
        explanationAr: "الصفة yeni لا تُجمع قبل kitablar، والمقارنة تأخذ (-dan daha + صفة)، والتفضيل المطلق يأخذ (ən + صفة).",
      },
    },
    aspectPastHabits: {
      summaryAr: "الكنز الأذربيجاني المدهش للأزمنة: التفريق الصارم بين **المضارع العام والمستمر `-ır⁴`** (`oxuyuram` — أقرأ الآن وأقرأ عادة)، والماضي المشهود **`-dı⁴`**، والماضي النقلي أو الاكتشافي **`-mış⁴ / -ıb⁴`** (خصوصية أذرية فائقة للغائب: `gəlib` = لقد جاء كما يبدو!)، والعادة الماضية **`-ardı / -ərdi`**!",
      formulas: [
        { labelAr: "حالة الغائب الخبرية المميزة للأذرية: '-ıb / -ib / -ub / -üb' مقابل '-mış⁴'!", pattern: "لاحظ أن لاحقة '-mış⁴' تُستعمل في الماضي النقلي مع الضمائر المتصلة (gəlmişəm = يبدو أنني جئتُ)، بينما في الغائب (هو/هم) يغلب في الأذرية استخدام '-ıb⁴' بكثافة مذهلة: O artıq gedib! (لقد ذهب بالفعل/أخبروني أنه ذهب!) مقابل Gəldi (جاء أمام عيني!)." },
        { labelAr: "المضارع (بلا فارق مستمر وعادة إلا بالسياق أو '-maqda') مقابل العادة الماضية '-ardı / -ərdi'", pattern: "Hər səhər qaçıram (أركض كل صباح / أركض الآن) | Uşaq olanda hər gün parkda oynayardıq (عندما كنا صغاراً كنا نلعب يومياً — جذع + -(y)ar/-(y)ər + -dı/di!)." },
        { labelAr: "المدة المستمرة من الماضي للحاضر ('-dan/-dən bəri' مع الحاضر -ır⁴!)", pattern: "Üç ildir (və ya üç ildən bəri) Bakıda yaşayıram (أعيش في باكو منذ ثلاث سنوات — مضارع!)." },
      ],
      examples: [
        { target: "Uşaqlıqda babam bizə hər axşam maraqlı nağıllar danışardı.", phonetic: "/uʃɑqlɯqˈdɑ ... dɑnɯˈʃɑrdɯ/", ar: "في الطفولة كان جدي يروي لنا (danışardı — عادة ماضية!) كل مساء قصصاً شيقة." },
        { target: "Dostum hələ gəlməyib, amma xəbər verib ki, yoldadır.", phonetic: "/hæˈlæ ɡælˈmæjib ... veˈrib ki/", ar: "لم يأتِ صديقي بعد (hələ gəlməyib — نفي نقلي/راهن!)، ولكنه أخبرَ (verib) أنه في الطريق." },
        { target: "Beş ildir ki, bu universitetdə dərs deyirəm və işimdən çox razıyam.", phonetic: "/beʃ ilˈdir ki ... dejiræm/", ar: "أُدرّس (deyirəm — مضارع مستمر من خمس سنوات!) في هذه الجامعة منذ خمس سنوات وأنا راضٍ جداً عن عملي." },
      ],
      wrong: {
        wrong: "Üç ildir Bakıda yaşadım (استعمال الماضي لحدث لم ينقطع عن الحاضر!). / Dünən hər gün gedirdim (الجمع بين ظرف ماضٍ واحد 'أمس' وعادة!).",
        right: "Üç ildir ki, Bakıda yaşayıram. / Əvvəllər hər gün gedərdim (o gedirdim).",
        whyAr: "تستلزم المدة الممتدة حتى لحظة الكلام (üç ildir ki / -dən bəri) صيغة المضارع (-ır⁴)، بينما تعبر (-ardı/-ərdi و -ırdı/-irdi) عن العادة أو الاستمرارية الماضية.",
      },
      quiz: {
        promptAr: "اختر الصيغة الأذربيجانية الدقيقة لمعنى 'كنا نشرب الشاي معاً كل مساء في الماضي، وما زلتُ أعمل هنا منذ سنتين':",
        correct: "Əvvəllər hər axşam birlikdə çay içərdik, indi isə iki ildir burada işləyirəm.",
        distractors: ["Əvvəllər hər axşam çay içəcəyik, indi iki ildir burada işlədim.", "Əvvəllər çay içib, indi iki ildir burada işləyərdim.", "Hər axşam çay içirəm, iki ildir burada işləmişəm idi."],
        explanationAr: "تدل '-ərdik' (içərdik) على العادة الماضية المتكررة، ويدل المضارع 'işləyirəm' مع 'iki ildir' على حدث بدأ في الماضي ولا يزال مستمراً.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "حساب الكمية والمعدود والمطابقة في الأذربيجانية: القاعدة الحازمة لإفراد المعدود بعد الأعداد والمحددات (**beş kitab, bir neçə gün, çox adam**)، واستخدام الكلمات التصنيفية (**dənə, nəfər, baş**)، ومطابقة الفعل مع الفاعل الجمع العاقل مقابل غير العاقل!",
      formulas: [
        { labelAr: "ممنوع جمع الاسم بعد الرقم أو محددات الكمية!", pattern: "üç alma (ثلاث تفاحات — مفرد!) · bir neçə sual (بضعة أسئلة — مفرد!) · hər tələbə (كل طالب — مفرد!) · xeyli kitab (كثير من الكتب — مفرد!)." },
        { labelAr: "مصنّفات العدد في الحديث الأذري (nəfər للبشر، dənə للأشياء، baş للماشية)", pattern: "beş nəfər qonaq (خمسة ضيوف) · iki dənə kitab (كتابان اثنان — şifahi/طبيعي جدا في الحوار!) · üç dəstə gül (ثلاث باقات ورد!)." },
        { labelAr: "مطابقة الفعل مع الجمع (الفاعل غير العاقل = فعل مفرد وجوباً في الفصحى!)", pattern: "عاقل جمع: Tələbələr gəldilər (أو gəldi في المحكية) | غير عاقل جمع: Yarpaqlar töküldü (سقطت الأوراق — فعل مفرد töküldü لا *töküldülər!) · Quşlar uçdu (طارت الطيور!)." },
      ],
      examples: [
        { target: "Səhnəyə üç nəfər müğənni çıxdı və dörd dənə mahnı oxudu.", phonetic: "/ytʃ næˈfær myɣænˈni/", ar: "صعد إلى المسرح ثلاثة مطربين (üç nəfər müğənni — مفرد!) وغنّوا أربع أغنيات (dörd dənə mahnı — مفرد!)." },
        { target: "Payız gələndə ağacların bütün yarpaqları saralıb töküldü.", phonetic: "/jɑrpɑqlɑˈrɯ ... tøkylˈdy/", ar: "حين حلّ الخريف اصفرّت كل أوراق الأشجار وتساقطت (فعل مفرد töküldü رغم جمع yarpaqları لغير العاقل!)." },
        { target: "Bu mövzuda bir neçə vacib sual və xeyli məlumat var.", phonetic: "/bir netʃæ vɑˈdʒib suˈɑl/", ar: "في هذا الموضوع بضعة أسئلةٍ مهمّة (bir neçə sual — مفرد!) ومعلومات وفيرة." },
      ],
      wrong: {
        wrong: "beş kitablar / bir neçə adamlar (جمع الاسم بعد عدد أو محدد كمية!). / Yarpaqlar töküldülər (جمع الفعل مع فاعل جماد/غير عاقل — ركيك وغير قياسي في الأذرية الفصحى!).",
        right: "beş kitab · bir neçə adam · Yarpaqlar töküldü.",
        whyAr: "يبقى المعدود مفرداً تماماً بعد أي عدد أو كلمة كمية في الأذربيجانية؛ كما تأخذ الأفعال مع الأسماء غير العاقلة الجمعية صيغة المفرد في الفصحى.",
      },
      quiz: {
        promptAr: "اختر الجملة الأذربيجانية المطابقة لقواعد العدد وإفراد الفعل مع غير العاقل:",
        correct: "Masada dörd kitab var, ağacların yarpaqları isə küləkdən yerə düşdü.",
        distractors: ["Masada dörd kitablar var, ağacların yarpaqları yerə düşdülər.", "Masada dördlər kitab var, bir neçə uşaqlar gəldi.", "Masada çox kitablar var və quşlar cənuba uçdularlar."],
        explanationAr: "الاسم بعد العدد dörd يبقى مفرداً (kitab)، والفعل مع الفاعل غير العاقل الجمع (yarpaqları) يأتي مفرداً (düşdü).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "إدارة الحالات الإعرابية للأفعال في الأذربيجانية (**Feilin idarəsi**): متى يتطلب الفعل حالة الاتجاه **-a/-ə** (`baxmaq, başlamaq, inanmaq, kömək etmək`)، ومتى يتطلب **-dan/-dən** (`qorxmaq, utanmaq, xoşu gəlmək`)، ومتى يتطلب المفعول به المحدد **-ı/-i/-u/-ü** مقابل النكرة المجردة!",
      formulas: [
        { labelAr: "أفعال تأخذ حالة الاتجاه '-a/-ə' (خلافا للمفعول المباشر العربي أو الإنجليزي!)", pattern: "...-a/-ə baxmaq (ينظر إلى) · ...-a/-ə inanmaq (يؤمن/يثق بـ) · ...-a/-ə kömək etmək (يساعد شخصاً!) · ...-a/-ə başlamaq (يبدأ بـ) · ...-a/-ə qulaq asmaq (يستمع إلى!) · ...-a/-ə çatmaq (يصل إلى!)." },
        { labelAr: "أفعال تأخذ حالة المنشأ '-dan/-dən' (تغني عن حروف متعددة)", pattern: "...-dan/-dən qorxmaq (يخاف من) · ...-dan/-dən xoşu gəlmək (يعجب بـ: Mənim kitabdan xoşum gəlir!) · ...-dan/-dən razı qalmaq (يرضى عن!) · ...-dan/-dən asılı olmaq (يعتمد على!)." },
        { labelAr: "المفعول به المعرف بـ '-ı⁴' مقابل النكرة المجردة", pattern: "Kitab oxuyuram (أقرأ كتاباً ما — عام مجرد) vs Bu kitabı oxuyuram (أقرأ هذا الكتاب تحديداً — لاحقة -ı لأن قبله bu/o/sənin!)." },
      ],
      examples: [
        { target: "Mən sənə tam inanıram və bu layihədə sənə kömək edəcəyəm.", phonetic: "/sæˈnæ tɑm inɑˈnɯrɑm/", ar: "أثقُ بكَ (sənə بحالة -ə!) تماماً وسأساعدك (sənə بحالة -ə!) في هذا المشروع." },
        { target: "Müəllimin izahına diqqətlə qulaq asın və qeydlər aparın.", phonetic: "/izɑhɯˈnɑ qulɑq ɑˈsɯn/", ar: "استمعوا (qulaq asmaq يحكم -a!) باهتمام إلى شرح المعلم (izah-ı-n-a!)." },
        { target: "Mənim bu sakit şəhərdən çox xoşum gəlir və nəticədən razıyam.", phonetic: "/ʃæhærˈdæn xoˈʃum ɡælir/", ar: "تعجبني هذه المدينة الهادئة (xoşum gəlir يحكم -dən!) وأنا راضٍ عن النتيجة (nəticədən!)." },
      ],
      wrong: {
        wrong: "Səni kömək edirəm / Səni inanıram / Musiqini qulaq asıram (إعطاء المفعول المباشر -i لهذه الأفعال، وهي تحكم حالة -a/-ə!).",
        right: "Sənə kömək edirəm · Sənə inanıram · Musiqiyə qulaq asıram.",
        whyAr: "تأخذ أفعال المساعدة والثقة والإنصات والبداية والوصول في الأذربيجانية حالة التوجه (-a/-ə) بدلاً من المفعول المباشر (-ı/-i).",
      },
      quiz: {
        promptAr: "اختر الحالات الإعرابية الصحيحة لأفعال الجملة: 'أستمع إلى المعلم (müəllim + qulaq asmaq)، وأخاف من الامتحان (imtahan + qorxmaq)، وأقرأ هذه القصة (bu hekayə + oxumaq)':",
        correct: "Müəllimə qulaq asıram, imtahandan qorxuram, bu hekayəni oxuyuram.",
        distractors: ["Müəllimi qulaq asıram, imtahana qorxuram, bu hekayə oxuyuram.", "Müəllimdən qulaq asıram, imtahandan qorxuram, bu hekayəyə oxuyuram.", "Müəllimə qulaq asıram, imtahanı qorxuram, bu hekayə oxuyuram."],
        explanationAr: "يحكم qulaq asmaq حالة -ə (müəllimə)، ويحكم qorxmaq حالة -dan (imtahandan)، ويلزم المفعول المعرف بإشارة bu لاحقة المفعول -i مع حاجز n (hekayəni).",
      },
    },
    adverbialClauses: {
      summaryAr: "بناء الجمل التابعة المعقدة في الأذربيجانية بربط جمل السبب والغاية والزمن والاستدراك بطريقتين: الأدوات التحليلية المستقلة (**çünki, ona görə ki, baxmayaraq ki**)، والصياغة التركية الأذرية الإعرابية المتقدمة عبر المصادر الفعلية (**`-dığı üçün`, `-maq üçün`, `-anda/-əndə`, `-sa da`**)!",
      formulas: [
        { labelAr: "التعبير الزمني السريع '-anda / -əndə' و '-dıqca' مقابل 'nə vaxt ki'", pattern: "Evə gələndə mənə zəng et (عندما تصل للبيت اتصل بي — -anda/-əndə تغني عن جملة كاملة!) | Oxuduqca anlayırsan (كلما قرأتَ أكثر فهمتَ!)." },
        { labelAr: "السبب والغاية الصرفية (-dığı üçün = لأن، مقابل -ması üçün للمفعول الثاني!)", pattern: "Xəstə olduğum üçün gəlmədim (لم آتِ بسبب كوني مريضاً: ol-duğ-um üçün!) | Sənin uğur qazanmağın üçün çalışıram (أجتهد لكي تحقّق أنت النجاح: qazan-mağ-ın üçün!)." },
        { labelAr: "الاستدراك المزدوج (baxmayaraq ki ... -sa da / -mağına baxmayaraq!)", pattern: "Yağış yağsa da (أو Yağış yağmağına baxmayaraq), biz gəzintiyə çıxdıq (رغم هطول المطر، خرجنا للتنزه!)." },
      ],
      examples: [
        { target: "Hava soyuq olmasına baxmayaraq, biz şəhərin mərkəzində gəzdik.", phonetic: "/olmasɯˈnɑ bɑxmɑjɑˈrɑq/", ar: "على الرغم من كون الطقس بارداً (olmasına baxmayaraq)، تجوّلنا في مركز المدينة." },
        { target: "Bakıya çatanda dərhal mənə xəbər ver ki, rahat olum.", phonetic: "/tʃɑtɑnˈdɑ/", ar: "عندما تصل (-anda) إلى باكو أخبرني فوراً لكي (ki) أطمئن." },
        { target: "Gecikdiyim üçün üzr istəyirəm, çünki yolda böyük tıxac var idi.", phonetic: "/ɡedʒikdiˈjim ytʃyn/", ar: "أعتذر لأنني تأخرت (gecik-diy-im üçün)، إذ (çünki) كان هناك زحام كبير في الطريق." },
      ],
      wrong: {
        wrong: "Yağış yağmaq baxmayaraq (حذف حالة الاتجاه والملكية قبل baxmayaraq؛ الصواب yağmağına baxmayaraq!).",
        right: "Yağış yağmağına baxmayaraq (o Yağış yağsa da).",
        whyAr: "تفرض أداة الاستدراك baxmayaraq وجود اسم فعلي مضاف للملكية وفي حالة التوجه (-mağına/-dığına baxmayaraq)، أو استخدام الأسلوب الأبسط بـ -sa da / -sə də.",
      },
      quiz: {
        promptAr: "اختر الجملة الأذربيجانية الرصينة لمعنى 'عندما وصلتُ إلى العمل، فتحتُ النافذة رغم أن الطقس كان بارداً':",
        correct: "İşə çatanda, hava soyuq olsa da, pəncərəni açdım.",
        distractors: ["İşə çatmaq üçün, hava soyuq çünki, pəncərə açdım.", "İşdə çatdıqca, hava soyuq baxmayaraq, pəncərəni açdım.", "İşə çatıb ki, hava soyuq olmaqdan, pəncərəni açdım."],
        explanationAr: "يؤدي اسم الزمان الفعلي '-anda' (çatanda) معنى 'عندما وصلتُ' وتؤدي '-sa da' (olsa da) معنى الاستدراك 'رغم أنه كان'.",
      },
    },
    wishesConditionals: {
      summaryAr: "منظومة الشرط والتمني والندم في الأذربيجانية عبر اللاحقة الشرطية **-sa / -sə** (وتكوين **-saydı / -səydi** للشرط الافتراضي والندم الماضي!) وأداتي التمني **kaş (ki)** و **əgər**!",
      formulas: [
        { labelAr: "أنواع الشرط الأذربيجاني الثلاثة (الحقيقي، المحتمل، والندم غير الواقع!)", pattern: "1) حقيقي: Vaxtın varsa, gəl! (إن كان لديك وقت، تعالَ!). 2) افتراضي غير واقع أو ندم: Əgər dünən vaxtım olsaydı, mütləq gələrdim! (لو كان لدي وقت أمس، لجئتُ بالتأكيد — ol-say-dı → gəl-ər-dim!)." },
        { labelAr: "التمني المؤلم أو المأمول بأداة 'Kaş (ki)' + '-aydı/-əydi' أو '-sa/-sə'!", pattern: "Kaş ki indi burada olaydı! (يا ليته كان هنا الآن — صيغة التمني -aydı/-əydi الخاصة بالأذرية!!) · Kaş ki bunu əvvəldən biləydim! (يا ليتني علمتُ بهذا من البداية!)." },
        { labelAr: "الشرط السلبي والاحترازي ('yoxsa' وإلا، '-masa' ما لم، 'şərti ilə' بشرط)", pattern: "Tələs, yoxsa qatara gecikərsən! (أسرع وإلا تأخرت عن القطار!) · Kömək etməsən, bitməyəcək (ما لم تساعد، لن ينتهي)." },
      ],
      examples: [
        { target: "Əgər o vaxt daha çox çalışsaydım, indi daha yaxşı nəticə əldə edərdim.", phonetic: "/tʃɑlɯʃsɑjˈdɯm ... edærˈdim/", ar: "لو كنتُ اجتهدتُ أكثر آنذاك (çalışsaydım)، لحققتُ الآن نتيجة أفضل (edərdim!)." },
        { target: "Kaş ki bütün arzuların gerçəkləşsin və həyatın həmişə xoş keçsin!", phonetic: "/kɑʃ ki ... ɡertʃæklæʃˈsin/", ar: "أتمنى (Kaş ki) أن تتحقق كل أمانيك وتمرّ حياتك بسعادة دائمة!" },
        { target: "Sənə kömək edərəm, bir şərtlə ki, sözünün üstündə durasan.", phonetic: "/bir ʃærtˈlæ ki/", ar: "سأساعدك، بشرط واحد وهو أن (bir şərtlə ki) تفي بوعدك." },
      ],
      wrong: {
        wrong: "Əgər dünən gəldin, mən getmədim (ترك الشرط غير الواقعي بصيغة الماضي البسيط بدون لاحقة الشرط -saydı وجوابه -ərdim!).",
        right: "Əgər dünən gəlsəydin, mən getməzdim.",
        whyAr: "تتطلب الفرضية غير الواقعة والندم الماضي إلحاق مركب الشرط الماضي (-saydı/-səydi) بفعل الشرط، والزمن غير المحدود الماضي (-ardı/-məzdim) بجواب الشرط.",
      },
      quiz: {
        promptAr: "اختر الصيغة الأذربيجانية السليمة للندم الماضي 'لو لم تنسَ المظلة (unutmaq → unutmasaydın)، لما تبللتَ (islanmaq → islanmazdın)':",
        correct: "Əgər çətiri unutmasaydın, yağışda islanmazdın.",
        distractors: ["Əgər çətiri unutmadın, yağışda islanmadın.", "Kaş çətiri unudub, yağışda islanacaqsan.", "Əgər çətiri unudursan, yağışda islanmırsan."],
        explanationAr: "صيغة النفي الشرطي المخالف للواقع هي الجذر + -ma/-mə + -saydı/-səydi (unutmasaydın)، وجوابه المنفي -mazdın/-məzdin (islanmazdın).",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "تراكيب الإبراز والبلاغة الأذربيجانية: **الصفات الفعلية (Feli sifət: `-an/-ən`, `-dığım`, `-acaq`)** التي تغني عن جمل الموصول، وصيغ **القدرة والمشاركة والمفاجأة (`-a bilmək`, `gəlib çıxmaq`, `yatıb qalmaq`)**، وقانون البؤرة النحوية قبل الفعل مباشرة!",
      formulas: [
        { labelAr: "حذف 'الذي/التي' بالصفات الفعلية الثلاثة (Feli sifətlər!)", pattern: "1) الفاعل في الحاضر/العام: gələn qonaq (الضيف القادم/الذي يأتي) · oxuyan tələbə. 2) المفعول أو الماضي ذو الفاعل المعروف: mənim oxuduğum kitab (الكتابُ الذي قرأتُه!). 3) المستقبل: sabah gələcək qonaqlar (الضيوف الذين سيأتون غداً!)." },
        { labelAr: "أسلوب الاستطاعة الدائم '-(y)a/-ə bilmək' ونفيه الفذ '-(y)a/-ə bilməmək'!", pattern: "yaza bilirəm (أستطيع الكتابة!) vs yaza bilmirəm (لا أستطيع الكتابة — أو بالإمكاني المختصر yazammıram في المحكية، الفصحى yaza bilmirəm!)." },
        { labelAr: "إبراز الفاعل أو الظرف بتقديمه إلى الموضع الذهبي قبل الفعل مباشرة (Focus)!", pattern: "Bu kitabı mənə DÜNƏN dostum verdi (صديقي أعطاني الكتاب!) vs Bu kitabı mənə dostum MƏHZ DÜNƏN verdi / Bu kitabı dünən mənə DOSTUM verdi (صديقي لا غيره!)." },
      ],
      examples: [
        { target: "Dünən aldığım kitabları bu gün rəfə düzə bildim.", phonetic: "/ɑldɯˈɣɯm ... dyˈzæ bilˈdim/", ar: "تمكنتُ اليوم من ترتيب (düzə bildim!) الكتب التي اشتريتُها أمس (aldığım kitablar — الفاعل أنا مدمج بلاحقة -ım على aldığım!)." },
        { target: "Qapıda gözləyən adam mənim köhnə sinif yoldaşımdır.", phonetic: "/ɡøzlæˈjæn ɑˈdɑm/", ar: "الشخص الذي ينتظر عند الباب (gözləyən adam) هو زميل صفي القديم." },
        { target: "Bu çətin məsələni yalnız sən həll edə bilərsən.", phonetic: "/hæll eˈdæ bilærˈsæn/", ar: "وحده أنتَ (المقدّم قرب الفعل!) تستطيع حلّ (edə bilərsən!) هذه المسألة الصعبة." },
      ],
      wrong: {
        wrong: "Kitab hansı ki mən dünən oxudum (تركيب مترجم عن الإنجليزية/الروسية بدل الفصحى الأذرية: dünən oxuduğum kitab!). / Mən yazmaq bilirəm (للاستطاعة تضاف -a/-ə لا المصدر -maq؛ الصواب yaza bilirəm، أما yazmaq bilirəm فمعناه 'أجيد الكتابة' لا 'أقدر الآن'!).",
        right: "dünən oxuduğum kitab · yaza bilirəm.",
        whyAr: "تستبدل الأذربيجانية الفصحى جملة الموصول بالصفة الفعلية (-dığım / -ən / -əcək) قبل الاسم الموصوف مباشرةً، وتُصاغ القدرة بإلحاق -a/-ə للفعل متبوعاً بفعل bilmək.",
      },
      quiz: {
        promptAr: "اختر الصياغة الأذربيجانية الفصيحة والأصلية لعبارة 'لم أستطع قراءة الرسالة التي كتبتَها لي (sənin yazmaq → yazdığın)':",
        correct: "Sənin mənə yazdığın məktubu oxuya bilmədim.",
        distractors: ["Məktub hansı ki sən yazdın, mən oxumaq bilmədim.", "Sənin yazan məktubunu oxuyub qalmadım.", "Mənə yazacaq məktubu oxuya bilirdim yox."],
        explanationAr: "'التي كتبتَها' تُصاغ بالصفة الفعلية ذات الملكية (yazdığın məktubu)، و'لم أستطع قراءتها' بصيغة الاستطاعة المنفية (oxuya bilmədim).",
      },
    },
    wordFormationMorphology: {
      summaryAr: "قواعد الاشتقاق والصرف القياسي في الأذربيجانية (**Söz yaradıcılığı**): تكوين الأسماء المجردة والمِهَن والأدوات بلواحق رباعية متناغمة صوتياً (**-lıq⁴, -çı⁴, -lı⁴, -sız⁴, -daş, -xana**)، وأبنية تعدية الفعل والمجهول والمطاوعة والمشاركة (**-dır⁴/-t, -ıl⁴/-ın⁴, -ış⁴**).",
      formulas: [
        { labelAr: "اللواحق الاسمية والوصفية الأربعة الذهبية (بأربعة وجوه صوتية!)", pattern: "1) تجريد/مهنة/مكان: -lıq / -lik / -luq / -lük (dostluq = صداقة · gözəllik = جمال · müəllimlik = مهنة التعليم). 2) صاحب الصنعة: -çı/-çi/-çu/-çü (işçi = عامل · dənizçi = بحار). 3) ذو/متصف بـ: -lı⁴ (duzlu = مالح · ağıllı = ذكي). 4) عدم/بلا: -sız⁴ (duzsuz = بلا ملح · işsiz = عاطل!)." },
        { labelAr: "التعدية والمبني للمجهول والمشاركة على الفعل (Feilin qrammatik məna növləri!)", pattern: "yazmaq (يكتب) → yazılmaq (يُكتب — مجهول -ıl!) → yazdırmaq (يجعل غيره يكتب — متعدٍّ -dır!) → yazışmaq (يتراسلان — مشاركة -ış!)." },
        { labelAr: "النفي الداخلي والاشتقاق من الضمائر والرفقة (-daş, -gil)", pattern: "vətəndaş (مواطن) · sinifdaş (زميل صف) · əmimgil (عائلة عمي — لاحقة -gil للجمع العائلي!)." },
      ],
      examples: [
        { target: "Gənclər arasındakı dostluq və əməkdaşlıq gündən-günə güclənir.", phonetic: "/dostˈluq væ æmækdɑʃˈlɯq/", ar: "تتقوى (-lən-ir) الصداقة (dost-luq) والتعاون (əməkdaş-lıq) بين الشباب يوماً بعد يوم." },
        { target: "Bu mühüm qərar dünənki iclasda təsdiqləndi və bütün işçilərə çatdırıldı.", phonetic: "/tæsdiqlænˈdi ... ʧɑtdɯrɯlˈdɯ/", ar: "صودقَ على (-lən-di مجهول) هذا القرار المهم في اجتماع الأمس وأُبلغَ (-dır-ıl-dı متعدٍّ ثم مجهول!) لجميع العمال (iş-çi-lər-ə)." },
        { target: "Qonaqlar gələndə süfrəyə şəkərsiz çay və duzlu qoğal qoyuldu.", phonetic: "/ʃækərˈsiz tʃɑj væ duzˈlu/", ar: "عند قدوم الضيوف وُضعَ على المائدة شايٌ بلا سكر (şəkər-siz) وفطائر مالحة (duz-lu)." },
      ],
      wrong: {
        wrong: "gözəlluq / işçu / şəkərsız (مخالفة التوافق الصوتي الرباعي في اللواحق! الحرف الأمامي ö/ə/e/i لا يأخذ u/ı بل ü/i!).",
        right: "gözəllik · işçi · şəkərsiz · duzlu.",
        whyAr: "تلتزم جميع لواحق الاشتقاق في الأذربيجانية (-lıq⁴, -çı⁴, -lı⁴, -sız⁴) بقانون التوافق الصوتي الرباعي حسب آخر صوت علة في الكلمة (مثل: ə→i في gözəllik, şəkərsiz; u→u في duzlu).",
      },
      quiz: {
        promptAr: "طبّق التوافق الصوتي الرباعي بدقة على اللواحق الأذرية: 1) الطفولة (uşaq + -lıq⁴)، 2) بلا ماء (su + -sız⁴)، 3) الصحفي/الخبرجي (xəbər + -çı⁴):",
        correct: "uşaqlıq · susuz · xəbərçi",
        distractors: ["uşaqlik · susız · xəbərçu", "uşaqlıq · susiz · xəbərçı", "uşaqluq · suzsuz · xəbərçü"],
        explanationAr: "الحرف الخلفي a يأخذ -lıq (uşaqlıq)، والمضموم الخلفي u يأخذ -suz (susuz)، والأمامي غير المضموم ə يأخذ -çi (xəbərçi).",
      },
    },
    punctuationMechanics: {
      summaryAr: "الضوابط الإملائية والخطية الحاسمة في الأذربيجانية الحديثة: سر **الأحرف الخاصة السبعة (`ə, ğ, ı, ö, ş, ç, ü`)**، والقاعدة الصارمة لنقطة حرف **`İ/i` مقابل `I/ı`** (وهما حرفان مختلفان تماماً!)، وحذف **الهمزة والوقوف (الأبوستروف الساقط)** منذ 2004 و**قواعد الترقيم المقتبسة والوصل والفصل**!",
      formulas: [
        { labelAr: "الفارق القاتل في الحرف الكبير والصغير: 'I / ı' (بلا نقطة) مقابل 'İ / i' (بنقطة دائماً)!", pattern: "I (كبير) ↔ ı (صغير، يُنطق /ɯ/ مثل: İş = لا! غلط!! الصواب: İş = عمل بالكبير İ؛ أما Ilıq = دافئ بالـ I بلا نقطة!!) | İ (كبير بنقطة!) ↔ i (صغير بنقطة، مثل: İlan = أفعى، Bakı = باكو بالـ ı!)." },
        { labelAr: "حرف 'Ə ə' الفريد (أشهر حروف الأذرية) مقابل 'E e' (فرق جذري في المعنى!)", pattern: "ə /æ/ مثل sən (أنتَ) و qələm (قلم) | e /e/ مثل ev (بيت) و elə (هكذا) | تنبيه: يكتب كثير من المتعلمين e بدل ə فيفسدون المعنى تماماً (mən ≠ men، sən ≠ sen!)." },
        { labelAr: "علامات الترقيم الأذربيجانية (الشرطة والفاصلة قبل ki/amma وكتابة المركبات دون همزة قديمة)", pattern: "1) وضع فاصلة بعد أداة الربط ki دائماً (Bilirəm ki, sən gələcəksən!) — بخلاف العربية! 2) حُذفت الفاصلة العليا من الكلمات العربية في الأذرية الحديثة: şeir (شعر), məna (معنى), sürət (سرعة), tələbə! 3) تضع الكلمات المتزاوجة شرطة: ata-ana, gec-tez, addım-addım." },
      ],
      examples: [
        { target: "İndi İsmayıl Bakıda işləyir və hər il İstanbula səfər edir.", phonetic: "/inˈdi ismɑˈjɯl bɑkɯˈdɑ/", ar: "الآن يعمل إسماعيل (İsmayıl بحرف İ الكبير المنقوط!) في باكو (Bakıda بحرف ı غير المنقوط!) ويسافر كل عام إلى إسطنبول." },
        { target: "Mən əminəm ki, bu əsər gələcək nəsillər üçün çox dəyərli olacaqdır.", phonetic: "/mæn æmiˈnæm ki/", ar: "أنا واثق من أن (فاصلة بعد ki!) هذا العمل (əsər بحرف ə!) سيكون قيّماً جداً للأجيال القادمة." },
        { target: "Ata-anam tez-tez mənə baş çəkir, amma qardaşım uzaqda yaşayır.", phonetic: "/ɑtɑ-ɑnɑm tez-tez/", ar: "يزورني والداي (ata-anam بالشرطة) كثيراً (tez-tez بالشرطة)، لكن (فاصلة قبل amma!) أخي يعيش بعيداً." },
      ],
      wrong: {
        wrong: "Isim / Istanbul / Indi (استعمال I الكبيرة غير المنقوطة بدل İ الكبيرة المنقوطة في كلمات تبدأ بصوت i!). / me'na / se'ir (وضع أبوستروف مهجور في الإملاء الأذري المعاصر!). / Bilirəm ki sən... (حذف الفاصلة الإلزامية بعد ki و قبل amma/lakin/çünki!).",
        right: "İsim · İstanbul · İndi · məna · şeir · Bilirəm ki, sən...",
        whyAr: "تفرّق الأبجدية الأذربيجانية بين زوجي الأحرف I/ı و İ/i حتى في الحروف الاستهلالية الكبيرة (İndi لا *Indi)؛ كما تفرض القواعد المعاصرة إسقاط الفاصلة العليا من الكلمات العربية الأصل (məna, şeir) ووضع فاصلة بعد ki وقبل أدوات الربط (amma, çünki, lakin).",
      },
      quiz: {
        promptAr: "اختر الجملة الأذربيجانية التي تطبق الإملاء المعاصر وقواعد I/İ والترقيم بدقة تامة:",
        correct: "İnanıram ki, Bakıdakı işlər tez-tez inkişaf edəcək, amma səbir lazımdır.",
        distractors: ["Inanıram ki Bakidaki işlər tez tez inkişaf edəcək amma səbir lazımdır.", "İnanıram ki, Bakıdaki işler tez-tez inkişaf edəcək, amma seb'ir lazimdir.", "Inanıram ki, Bakıda kı işlər teztez inkişaf edəcək amma səbir lazımdır."],
        explanationAr: "تبدأ İnanıram بحرف İ المنقوط، وتأخذ Bakıdakı لاحقة خلفية (-ı)، وتُفصل الفاصلة بعد ki وقبل amma، وتُكتب tez-tez بالشرطة.",
      },
    },
  },
  {
    lang: "kk",
    nameAr: "الكازاخية",
    pronounMatrix: {
      summaryAr: "الضمائر الشخصية السبعة في الكازاخية (**мен, сен, сіз, ол, біз, сендер, сіздер, олар**) وحفظ التدرج الأدبي الصارم بين **сен** و **сіз**، ولواحق الإسناد الشخصي (**-мын/-мін/-бын/-бін/-пын/-пін**) وملكية الأسماء مع الشذوذ الكازاخي المشهور في المضاف للغائب (**-сы/-сі** مع حذف النون قبل الحالات الأخرى ما عدا التوجه **`баласына`**)!",
      formulas: [
        { labelAr: "الضمائر ولواحق الملكية (Тәуелдік жалғауы) المتغيرة بالتوافق الصوتي", pattern: "менің (لي) → -(ы)м/-(і)м (кітабым = كتابي، үйім = بيتي) | сенің → -(ы)ң/-(і)ң | сіздің (لحضرتكم) → -(ы)ңыз/-(і)ңіз | оның (له) → -(с)ы/-(с)і (бала-сы = ابنه، кітаб-ы = كتابه!)." },
        { labelAr: "التقاء الملكية الغائبة مع حالة التوجه والظرف (قانون إقحام النون -н-!!)", pattern: "бала + сы + на (إلى ابنه — لاحظ: في حالة التوجه فقط بعد ملكية الغائب -(с)ы/-(с)і لا نأخذ -ға بل نأخذ -на/-не!! ومثله: үйі-нде = في بيته، үйі-нен = من بيته، үйі-н = بيته مفعولاً!)." },
        { labelAr: "مبدأ الاحترام 'Сіз' (للمفرد المهذب) و 'Сіздер' (للجمع المهذب!) والانعكاس 'өз'", pattern: "Сіз келдіңіз бе? (هل أتيتم حضرتكم؟) · Сіздер дайынсыздар ма? (هل أنتم مستعدون؟) · өзім (بنفسي) · өзіңіз (بنفس حضرتكم)." },
      ],
      examples: [
        { target: "Менің досым өзінің жаңа кітабын маған берді, ал мен оны үстеліме қойдым.", phonetic: "/menɪŋ doˈsɯm øzɪˈnɪŋ ʒɑˈŋɑ kɪtɑˈbɯn mɑˈʁɑn berˈdɪ/", ar: "أعطاني صديقي (Менің досым) كتابه الجديد (кітаб-ы-н بالمفعول!)، وأنا وضعتُه على طاولتي (үстеліме)." },
        { target: "Ол ертең ата-анасының үйіне барып, інісіне көмектеседі.", phonetic: "/ol erˈteŋ ɑtɑ-ɑnɑsɯˈnɯŋ yjɪˈne/", ar: "سيذهب غداً إلى بيت والديه (үй-і-не — التوجه بعد ملكية الغائب يأخذ -не لا -ге!) وسيساعد أخاه الأصغر (іні-сі-не!)." },
        { target: "Сіз өзіңіз бұл жобаны қашан бастайсыз?", phonetic: "/sɪz øzɪˈŋɪz/", ar: "متى تبدؤون حضرتكم بأنفسكم (Сіз өзіңіз) هذا المشروع؟" },
      ],
      wrong: {
        wrong: "үйіге / баласыға (استعمال -ге/-ға بعد لاحقة ملكية الغائب -і/-сы؛ الصواب -не/-на مثل үйіне و баласына!). / Мен оқушысың (خلط لاحقة الشخص مع الفاعل мен؛ الصواب мен оқушымын!).",
        right: "үйіне · баласына · Мен оқушымын.",
        whyAr: "يُجبر النحو الكازاخي كل اسم مختوم بملكية الغائب (-(с)ы/-(с)і) على أخذ -на/-не في التوجه، و-нда/-нде في الظرف، و-нан/-нен في المنشأ، و-н في المفعول.",
      },
      quiz: {
        promptAr: "اختر التصريف الكازاخي السليم لعبارة 'في بيته (үй + і + مكان)، وإلى صديقه (дос + ы + توجه)، وكتابي (менің кітап)':",
        correct: "үйінде · досына · менің кітабым",
        distractors: ["үйіде · досыға · менің кітап", "үйінда · досықа · менің кітапым", "үйінде · досыға · менің кітабың"],
        explanationAr: "ملكية الغائب (-і/-ы) تستوجب حرف نون الحاجز في الحالات اللاحقة فتصبح үйінде (في بيته) و досына (إلى صديقه)، وتتغير п إلى б في кітап → кітабым.",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام الكازاخي الأنيق الخاضع لقوانين تناغم الصوت وتجانس الصوامت: الجزيئات الست **ма / ме / ба / бе / па / пе** (تُكتب **منفصلة دائماً** بمسافة!)، وأدوات الاستفهام المتقدمة (**кім, не, қайда, қашан, неге, қалай**) التي تمنع استخدام **ма/ме** معها!",
      formulas: [
        { labelAr: "القاعدة الحاسمة لأداة السؤال المنفصلة 'ма / ме / ба / бе / па / пе'!", pattern: "1) تُكتب منفصلة دائماً عن الكلمة! 2) يعتمد الحرف الأول على نهاية الكلمة السابقة (مهم! يختلف عن التركية!): بعد علة أو р/л/й/у ← ма/ме (Келді ме?، Барасың ба? لا! انتهت بـ ң الأنفية!). 3) بعد м/н/ң/ж/з ← ба/бе (Бардың ба? = هل ذهبتَ؟، Сен бе? = أأنتَ؟!). 4) بعد الصوامت المهموسة п/т/қ/к/с/ш ← па/пе (Көп пе? = أكثير؟، Жас па? = أشاب؟!)." },
        { labelAr: "القاعدة الثانية المذهلة: أين تأتي الشخصية '-сың/-сіз' مع 'ба/бе'؟", pattern: "تسبق اللاحقة الشخصية أداةَ السؤال في الكازاخية (مثل الأذرية!): Сіз келдіңіз бе? (هل حضرتكم وصلتم؟) · Оқисың ба? (هل تقرأ؟ — ң + ба!)." },
        { labelAr: "أدوات السؤال الكازاخية (لا تجتمع مع ма/ме/ба/па أبداً!)", pattern: "Кім? (مَن) · Не? (ماذا) · Қайда? (أين / إلى أين) · Қайдан? (من أين) · Қашан? (متى) · Неге / Неліктен? (لماذا) · Қалай? (كيف) · Неше / Қанша? (كم)" },
      ],
      examples: [
        { target: "Кешіріңіз, сіз қазақ тілін бұрыннан үйреніп жүрсіз бе?", phonetic: "/keʃɪrɪˈŋɪz sɪz ... ʒʏrsɪz be/", ar: "عفواً، هل تتعلمون (жүр-сіз → صامت з يتبع بـ бе!) اللغة الكازاخية منذ زمن؟" },
        { target: "Бүгін кешке бос уақытыңыз көп пе, әлде жұмысыңыз бар ма?", phonetic: "/køp pe ... bɑr mɑ/", ar: "هل لديكم وقت فراغ كثير (көп انتهت بمهموس п ← пе!) مساء اليوم، أم (әлде) لديكم عمل (бар انتهت بـ р ← ма!)؟" },
        { target: "Сіздер демалыс күндері қайда барасыздар және қашан қайтасыздар?", phonetic: "/qɑjˈdɑ bɑrɑsɯzˈdɑr/", ar: "إلى أين تذهبون (қайда) في أيام العطلة ومتى (қашан) تعودون؟" },
      ],
      wrong: {
        wrong: "Сіз келдіңіз ма? (عدم مراعاة تجانس الصامت з مع ба/бе، أو لصقها ككلمة واحدة: келдіңізба!). / Қайда барасың ба? (جمع أداة السؤال قайда مع با!).",
        right: "Сіз келдіңіз бе? / Қайда барасың?",
        whyAr: "في الكازاخية تُفصل أداة الاستفهام بمسافة، وتطابق الكلمة السابقة صوتاً وهمساً: بعد з/ж/м/н/ң نأخذ ба/бе (келдіңіз бе?)، وبعد الصوامت المهموسة نأخذ па/пе (көп пе?)، وبعد العلة والراء/اللام نأخذ ма/ме (бар ма?).",
      },
      quiz: {
        promptAr: "اختر أداة الاستفهام الكازاخية الصحيحة لكل كلمة: 1) Көп (كثير — ينتهي بـ п)، 2) Сен (أنت — ينتهي بـ н)، 3) Бар (يوجد — ينتهي بـ р):",
        correct: "Көп пе? · Сен бе? · Бар ма?",
        distractors: ["Көп ма? · Сен ме? · Бар ба?", "Көп бе? · Сен пе? · Бар па?", "Көппе? · Сенбе? · Барма?"],
        explanationAr: "الصامت المهموس п يفرض па/пе (көп пе)، والأنفي н يفرض ба/бе (сен бе)، والراء р والأحرف الأمامية/الخلفية تفرض ма/ме (бар ма)، وتُكتب جميعها منفصلة بمسافة.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "نظام الحالات السبع الفولاذي في الكازاخية (**Жеті септік**) الذي يُعطي للكازاخية حالتها السابعة المميزة: **Көмектес септік (حالة الأداة والمعية `-мен/-бен/-пен`)** التي لا تخضع للتوافق الأمامي/الخلفي (نعم، `-мен` تأتي مع الكلمات الخلفية أيضاً!!)، وحروف الجر الخلفية (**туралы, үшін, дейін, кейін**)!",
      formulas: [
        { labelAr: "القانون المذهل لحالة الأداة والمعية (Көмектес септік: -мен / -бен / -пен) — بدون تناغم أمامي/خلفي!!", pattern: "بعد علة أو р/л/й/м/н/ң ← -мен (доспен؟ لا! с مهموسة ← -пен! ана-мен = مع الأم، қалам-мен = بالقلم، пойыз-бен لا з→-бен!). بعد ж/з ← -бен (қағаз-бен = بالورق، теңіз-бен!). بعد مهموس п/т/қ/к/с/ш ← -пен (дос-пен = مع الصديق، кезек-пен!)." },
        { labelAr: "حالتا الظرف (-да/-де/-та/-те) والتوجه (-ға/-ге/-қа/-ке) والمنشأ (-дан/-ден/-тан/-тен/-нан/-нен)", pattern: "Таразда (في تاراز)، Алматыда (في ألماتي)، Астанаға (إلى أستانا)، Түркістаннан (من تركستان — نون н تفرض -нан/-нен في المنشأ!)." },
        { labelAr: "محددات المكان والأدوات الخلفية (Септеулік шылаулар!)", pattern: "үстелдің үстінде (فوق الطاولة) · есіктің алдында (أمام الباب) · сабақтан кейін (بعد الدرس: -дан/-тан قبل кейін/бұрын!) · үйге дейін (حتى البيت: -ға/-ге قبل дейін/шейін!)." },
      ],
      examples: [
        { target: "Мен досыммен бірге Алматыдан Астанаға пойызбен бардым.", phonetic: "/dosɯmˈmen ... poˈjɯzben/", ar: "ذهبتُ مع صديقي (-мен!) من ألماتي (-дан) إلى أستانا (-ға) بالقطار (пойыз-бен — لأن з يأخذ -бен!)." },
        { target: "Сабақтан кейін кітапханаға дейін жаяу барып, тарих туралы оқыдық.", phonetic: "/sɑbɑqˈtɑn kejɪn ... dejɪn/", ar: "بعد الدرس (-тан кейін) مشينا سيراً حتى المكتبة (-ға дейін) وقرأنا عن التاريخ (туралы)." },
        { target: "Кілт үстелдің үстінде, ал сөмке орындықтың астында жатыр.", phonetic: "/ystelˈdɪŋ ystɪnˈde/", ar: "المفتاح فوق الطاولة (үстінде)، أما الحقيبة فموضوعة تحت الكرسي (астында)." },
      ],
      wrong: {
        wrong: "пойызмен / досымман / Астанақа (إهمال أن з يفرض -бен لا -мен، وأن -мен لا تتحول إلى -ман أبداً في الكازاخية، وأن الألف لا تأخذ -қа بل -ға!).",
        right: "пойызбен · досыммен · Астанаға · мектепке.",
        whyAr: "تتبع لاحقة المعية الكازاخية (-мен/-бен/-пен) تجانس الصوامت فقط دون التناغم الصوتي الخلفي/الأمامي (ممنوع *-ман/*-бан!)؛ كما يأخذ المنشأ -нан/-нен بعد м/н/ң.",
      },
      quiz: {
        promptAr: "اختر التصريف الصحيح للحالات السبع: 1) بالقطار (пойыз + أداة)، 2) مع الأخت (әпке + أداة)، 3) إلى المدرسة (мектеп + توجه)، 4) بعد العمل (жұмыс + منشأ + кейін):",
        correct: "пойызбен · әпкемен · мектепке · жұмыстан кейін",
        distractors: ["пойызмен · әпкепен · мектепге · жұмыс кейін", "пойызбен · әпкебен · мектепке · жұмыста кейін", "пойызпен · әпкемен · мектепқа · жұмыстан дейін"],
        explanationAr: "يأخذ пойыз المنتهي بـ з اللاحقة -бен، وتأخذ әпке المنتهية بعلة -мен، ويأخذ мектеп المنتهي بمهموس п التوجه -ке، وتفرض кейін حالة المنشأ -тан (жұмыстан кейін).",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الصفات الكازاخية (ثابتة لا تُجمع ولا تؤنث قبل الاسم)، وبناء درجات المقارنة المتنوعة بـ **-рақ / -рек / -ырақ / -ірек** أو **-лау / -леу** (أكثر قليلاً)، والتفضيل المطلق بـ **ең**, وشدة الألوان الكازاخية المميزة (**қап-қара, аппақ, қып-қызыл** بالشرطة ما عدا `аппақ`!), والظروف!",
      formulas: [
        { labelAr: "درجات المقارنة الأربع باللاحقة '-рақ/-рек/-ырақ/-ірек' مع حالة المنشأ '-дан/-тан'!", pattern: "Ол менен үлкенірек (هو أكبر مني: үлкен + ірек مع менен!) · Мынау анаудан жақсырақ (هذا أفضل من ذاك!) | صيغة التقليل اللطيف: суықтау (بارد بعض الشيء — -тау/-теу/-дау/-деу/-лау/-леу!)." },
        { labelAr: "التفضيل الأعلى 'ең' وتكثيف الصفة بالشرطة (Күшейтпелі шырай!)", pattern: "ең биік тау (أعلى جبل) · қып-қызыл (أحمر قانٍ — بالشرطة!) · жап-жасыл (أخضر يانع — بالشرطة!) · استثناء متصل واحد مشهور: аппақ (أبيض ناصع — بلا شرطة!)." },
        { labelAr: "اشتقاق الظرف الكازاخي (-ша/-ше، -дай/-дей، وارتباط الصفة بالظرف)", pattern: "қазақша сөйлейді (يتحدث بالكازاخية) · жақсы оқиды (يدرس جيداً — صفة وظرف!) · тез (بسرعة) · ақырын (بهدوء)." },
      ],
      examples: [
        { target: "Алматы көктемде жап-жасыл болады, ал оның ауасы бұрынғыдан тазарақ.", phonetic: "/ʒɑp-ʒɑˈsɯl ... tɑzɑˈrɑq/", ar: "تصبح ألماتي خضراء يانعة (жап-жасыл بالشرطة!) في الربيع، وهواؤها أنقى (таза-рақ) من السابق (бұрынғы-дан)." },
        { target: "Хан Тәңірі — Қазақстандағы ең биік шыңдардың бірі.", phonetic: "/eŋ bɪˈjɪk ʃɯŋdɑrˈdɯŋ/", ar: "قمة خان تنغري هي إحدى أعلى (ең биік) القمم في كازاخستان." },
        { target: "Сіз қазақша өте таза және еркін сөйлейсіз!", phonetic: "/qɑzɑqˈʃɑ øˈte tɑˈzɑ/", ar: "أنتم تتحدثون بالكازاخية (қазақша) بفصاحةٍ تامة (өте таза) وطلاقة!" },
      ],
      wrong: {
        wrong: "жақсылар балалар (جمع الصفة قبل الاسم؛ الصواب жақсы балалар!). / ақ-ақ أو ап-пақ (الصيغة القياسية للمبالغة من ақ هي аппақ كلمة واحدة!).",
        right: "жақсы балалар · аппақ · қып-қызыл.",
        whyAr: "تبقى الصفات الكازاخية جامدة بلا لاحقة جمع قبل الأسماء الجمع؛ وفي الصفات المكثفة تُوضع الشرطة دائماً (қып-қызыл, жап-жасыл) ما عدا كلمة аппақ (أبيض ناصع) التي تُكتب متصلة.",
      },
      quiz: {
        promptAr: "اختر الصياغة الكازاخية السليمة لعبارة 'هذا الكتاب الجيد أرخص (-рақ/-ырақ) من ذاك، وثلج الجبال أبيض ناصع':",
        correct: "Мына жақсы кітап анаудан арзанырақ, ал таудың қары аппақ.",
        distractors: ["Мына жақсылар кітап анауға ең арзан, ал қар ақ-ақ.", "Мына жақсы кітап анаудан ең арзанырақ, ал қар қып-ақ.", "Мына жақсы кітап анауда арзанлау, ал қар ап-ақ."],
        explanationAr: "المقارنة بين شيئين تأخذ (-дан/-нан + -ырақ/-ірек: анаудан арзанырақ)، والمبالغة اللونية من ақ تُكتب متصلة аппақ.",
      },
    },
    aspectPastHabits: {
      summaryAr: "نظام الجوانب والأزمنة في الكازاخية الذي يُدهش دارسيها: **الحاضر المركّب الضروري بأفعال الوضع الأربعة (`отыр, тұр, жүр, жатыр`!)** — فلا يكفي قول `жазамын` لـ 'أنا أكتب الآن' بل يلزم **`жазып отырмын`** (جالس أكتب) أو **`оқып жатырмын`**, إضافةً إلى العادة الماضية بـ **-атын/-етін/-йтын/-йтін (еді)**!",
      formulas: [
        { labelAr: "حتمية الأفعال الوضعية الأربعة (Нақ осы шақ: отыр / тұр / жүр / жатыр) للمضارع اللحظي!", pattern: "تقول لمن يقرأ وهو جالس: оқып отырмын! (للمستقر/الجالس) · оқып тұрмын! (للواقف/القصير) · жүріп жүрмін / оқып жүрмін! (للمتنقل والمعتاد هذه الفترة!) · жатырмын (للعام والممتد مثل жаңбыр жауып жатыр / келе жатыр = قادم الآن!)." },
        { labelAr: "المضارع والمستقبل العام '-а / -е / -й + жақ' مقابل العادة الماضية '-атын / -етін / -йтын / -йтін'!", pattern: "Күнде таңертең жүгіремін (أركض كل صباح — عادة حالية ومستقبل!) vs Бұрын күнде таңертең жүгіретінмін (كنتُ أركض كل صباح سابقاً — عادة ماضية منقطعة بـ -етін + мен!)." },
        { labelAr: "الماضي النقلي أو الحصيلة السابقة '-ған / -ген / -қан / -кен' مقابل الشهودي '-ды/-ді'", pattern: "Келдім (أتيتُ للتو/مشاهد!) vs Бұл қалада бұрын болғанмын (لقد زرتُ هذه المدينة من قبلُ في حياتي — تجربة -ған + мын!)." },
      ],
      examples: [
        { target: "Қазір мен үстелде хат жазып отырмын, ал сыртта жаңбыр жауып тұр.", phonetic: "/ʒɑˈzɯp otɯrˈmɯn ... ʒɑˈwɯp tʊr/", ar: "الآن أنا جالس أكتب (жазып отырмын!) رسالةً على الطاولة، وفي الخارج المطر يهطل (жауып тұр!)." },
        { target: "Бала кезімізде біз жазда ауылға жиі барып тұратынбыз.", phonetic: "/ʒɪˈjɪ bɑˈrɯp tʊrɑˈtɯnbɯz/", ar: "في طفولتنا كنا نسافر إلى القرية كثيراً في الصيف (عادة ماضية بـ -атынбыз!)." },
        { target: "Мен екі жылдан бері қазақ тілін үйреніп жүрмін.", phonetic: "/ekɪ ʒɯlˈdɑn berɪ yjrenɪˈp ʒʏrˈmɪn/", ar: "أتعلم اللغة الكازاخية منذ سنتين (-дан бері + -іп жүрмін!)." },
      ],
      wrong: {
        wrong: "Қазір мен хат жазамын (معناه 'سأكتب' أو 'أكتب عادة'؛ للآن اللحظي يلزم فعل الوضع жазып отырмын/жатырмын!). / Кеше күнде бардым (للعادة الماضية تُستعمل -атын/-етін لا -ды!).",
        right: "Қазір мен хат жазып отырмын. / Бұрын күнде баратынмын.",
        whyAr: "يُميز النحو الكازاخي بدقة بين الزمن الحاضر المتصل باللحظة (الذي يُبنى بفعل على صيغة -ып/-іп/-п + أحد أفعال الوضع الأربعة отыр/тұр/жүр/жатыр)، وبين المضارع العادي والمستقبل (-а/-е/-й)، والعادة الماضية (-атын/-етін/-йтын).",
      },
      quiz: {
        promptAr: "اختر التصريف الكازاخي السليم لعبارة 'كنا نلتقي كل يوم في الماضي (кездесу → кездесетінбіз)، أما الآن فنتحدث عبر الهاتف (сөйлесіп отырмыз/тұрмыз)':",
        correct: "Бұрын күнде кездесетінбіз, ал қазір телефонмен сөйлесіп отырмыз.",
        distractors: ["Бұрын күнде кездестік, ал қазір телефонмен сөйлесеміз.", "Бұрын кездесіп жүрміз, ал қазір сөйлесетінбіз.", "Бұрын кездесеміз еді, ал қазір сөйлесіп жазылды."],
        explanationAr: "العادة الماضية المتكررة تأخذ '-етінбіз' (кездесетінбіз)، والحدث الراهن اللحظي يأخذ صيغة -іп + فعل الوضع отырмыз.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "أحكام العدد والمعدود والكمية في الكازاخية: **إفراد المعدود التام** بعد أي عدد أو محدد كمية (`бес кітап, бірнеше күн`)، والتفريق بين الأعداد الأصلية والتجميعية (**екеу, үшеу, төртеу — سبعة أعداد تجميعية فقط!**)، ومطابقة الفعل للجمع غير العاقل!",
      formulas: [
        { labelAr: "حظر لاحقة الجمع '-лар/-лер' بعد الأرقام ومحددات الكمية (көп, аз, біраз, бірнеше, әрбір)!", pattern: "он оқушы (عشرة طلاب — ممنوع *он оқушылар!) · бірнеше адам (بضعة أشخاص) · әрбір қала (كل مدينة) · қанша уақыт (كم من الوقت)." },
        { labelAr: "الأعداد التجميعية الفريدة '-ау / -еу' (Жинақтық сан есім: 1 إلى 7 فقط!!)", pattern: "біреу (واحد/أحد ما) · екеу (اثنان معاً) · үшеу (ثلاثة) · төртеу (أربعة) · бесеу (خمسة) · алтау (ستة) · жетеу (سبعة) — تأتي دون معدود بعدها: Біз бесеуміз! (نحن خمسة أشخاص!)." },
        { labelAr: "مطابقة الفعل والفاعل الجمع (غير العاقل يأخذ غالباً فعلاً مفرداً في الفصحى!)", pattern: "Оқушылар келді (أو келді — لاحظ: في الكازاخية الغائب الجمع олар يكتفي غالباً بالفعل المفرد دون -лар على الفعل! عكس Сіздер келдіңіздер!)." },
      ],
      examples: [
        { target: "Біздің отбасымызда бесеуміз: ата-анам, екі ағам және мен.", phonetic: "/beseˈwˈmɪz ... ekɪ ɑˈʁɑm/", ar: "نحن خمسة في عائلتنا (бесеу-міз!): والداي، وأخواي الاثنان (екі аға — مفرد!) وأنا." },
        { target: "Үстелдің үстінде бірнеше жаңа дәптер мен алты қалам жатыр.", phonetic: "/bɪrneˈʃe ... ɑlˈtɯ qɑˈlɑm/", ar: "على الطاولة بضعة دفاتر جديدة (бірнеше дәптер — مفرد!) وستة أقلام (алты қалам — مفرد!)." },
        { target: "Бақтағы ағаштардың жапырақтары сарғайып, жерге түсті.", phonetic: "/ʒɑpɯrɑqtɑˈrɯ ... tʏsˈtɪ/", ar: "اصفرت أوراق أشجار الحديقة وسقطت على الأرض (فعل مفرد түсті مع جمع غير عاقل!)." },
      ],
      wrong: {
        wrong: "екі кітаптар / бірнеше күндер / сегізеу (الأعداد التجميعية تقف عند السبعة فقط жетеу، ويمتنع جمع المعدود بعد العدد أو бірнеше!).",
        right: "екі кітап · бірнеше күн · жетеу · сегіз адам.",
        whyAr: "يبقى الاسم بعد الأعداد ومحددات الكمية مفرداً تماماً في الكازاخية؛ كما أن صيغة الأعداد التجميعية (-ау/-еу) لا تصاغ إلا من 1 إلى 7 وتستعمل مستقلة بلا اسم بعدها.",
      },
      quiz: {
        promptAr: "اختر الجملة الكازاخية الصحيحة نحوياً وعدداً لمحاكاة 'لدينا سبعة ضيوف ونحن ثلاثة أصدقاء معاً':",
        correct: "Бізде жеті қонақ бар, ал біз үшеуміз.",
        distractors: ["Бізде жеті қонақтар бар, ал біз үшміз.", "Бізде жетеу қонақ бар, ал біз үшеу достармыз.", "Бізде көп қонақтар келділер, ал біз үшеулеріміз."],
        explanationAr: "الاسم بعد العدد жеті يبقى مفرداً (қонақ)، بينما يأتي العدد التجميعي مستقلّاً عن المعدود مع لاحقة الضمير (үшеу-міз).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "تلازم الأفعال الكازاخية مع الحالات الإعرابية (Меңгеру): الأفعال التي تطلب **حالة التوجه `-ға/-ге`** (`сену, көмектесу, қарау, үйрену? لا، үйрену = -ды/-ді أو -ға?`) مقابل **حالة المنشأ `-дан/-тан`** (`қорқу, ұялу, шаршау`) وحالة المعية **`-мен/-пен`** (`кездесу, сөйлесу, танысу`)!",
      formulas: [
        { labelAr: "حكم التوجه (-ға/-ге) والأداة (-мен/-пен) على أفعال أساسية", pattern: "саған сенемін (أثق بك — -ға/-ге!) · досыма көмектесемін (أساعد صديقي — -ға/-ге!) · оған қараймын (أنظر إليه!) | атаммен сөйлесемін (أتحدث مع جدي — -мен!) · досыммен кездестім (قابلتُ صديقي — -мен/-пен!!)." },
        { labelAr: "حكم المنشأ (-дан/-ден/-тан/-тен) في الشعور والطلب", pattern: "иттен қорқады (يخاف من الكلب — -тен!) · досымнан сұрадым (سألتُ صديقي / طلبتُ من صديقي — -нан!) · жұмыстан шаршадым (تعبتُ من العمل!)." },
        { labelAr: "تمييز المفعول المحدّد (-ны/-ні/-ды/-ді/-ты/-ті) مقابل العام المجرد", pattern: "Алма жеймін (آكل تفاحة ما — مجرد) vs Мына алманы жеймін (آكل هذه التفاحة — معرّف بالإشارة ← алма-ны!)." },
      ],
      examples: [
        { target: "Мен саған сенемін және осы қиын істе саған көмектескім келеді.", phonetic: "/sɑˈʁɑn seneˈmɪn ... kømekteskɪm/", ar: "أثقُ بكَ (саған!) وأريد مساعدتك (саған!) في هذا العمل الصعب." },
        { target: "Кеше мен бұрынғы мұғаліміммен кездесіп, онымен көп әңгімелестім.", phonetic: "/mʊʁɑlɪmɪmˈmen kezdeˈsɪp/", ar: "التقيتُ أمس بمعلمي السابق (-мен — لأن кездесу يحكم حالة المعية!) وتحدثتُ معه طويلاً (онымен)." },
        { target: "Ол қараңғыдан қорықпайды, бірақ кешігуден ұялады.", phonetic: "/qɑrɑŋʁɯˈdɑn qorɯqpɑjˈdɯ/", ar: "هو لا يخاف من الظلام (-дан)، لكنه يخجل من التأخر (-ден)." },
      ],
      wrong: {
        wrong: "сені көмектесемін / досымды кездестім / сені сұрадым (الخلط بين المفعول المباشر وحالات -ға/-мен/-дан!).",
        right: "саған көмектесемін · досыммен кездестім · сенен сұрадым.",
        whyAr: "يتطلب فعل المساعدة көмектесу حالة التوجه (-ға/-ге)، ويتطلب فعل اللقاء кездесу حالة المعية (-мен/-бен/-пен)، ويتطلب السؤال/الطلب сұрау حالة المنشأ (-дан/-нен) لمن نُسأله.",
      },
      quiz: {
        promptAr: "اختر الحالات الإعرابية الكازاخية السليمة للأفعال: 'التقيتُ بأخي (аға + кездесу)، وسأساعد صديقي (дос + көмектесу)، وأخاف من البرد (суық + қорқу)':",
        correct: "Ағаммен кездестім, досыма көмектесемін, суықтан қорқамын.",
        distractors: ["Ағамды кездестім, досымды көмектесемін, суықты қорқамын.", "Ағама кездестім, досыммен көмектесемін, суыққа қорқамын.", "Ағамнан кездестім, досымнан көмектесемін, суықпен қорқамын."],
        explanationAr: "فعل اللقاء кездесу يأخذ المعية (ағаммен)، والمساعدة көмектесу تأخذ التوجه (досыма)، والخوف қорқу يأخذ المنشأ (суықтан).",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط الكازاخية الظرفية والسببية والاستدراكية: استخدام **أدوات الربط التحليلية (`өйткені, сондықтан, бірақ`)** جنباً إلى جنب مع **المشتقات الظرفية الإلزامية (`-ғандықтан` للسبب، `-у үшін` للغاية، `-ғанда` للزمن، `-са да` للاستدراك)** التي تجعل الجملة مترابطة في آخرها بـ SOV الأصيلة!",
      formulas: [
        { labelAr: "السبب الدقيق بـ '-ғандықтан/-гендіктен' (بسبب أن) مقابل 'өйткені / себебі'!", pattern: "Жұмысым көп болғандықтан, бара алмадым (بسبب كثرة عملي لم أتمكن من الذهاب!) أو: Бара алмадым, өйткені жұмысым көп болды." },
        { labelAr: "الغاية الفاعلية بـ '-у үшін' مقابل اختلاف الفاعلين (ملكيه + -у үшін!)", pattern: "Қазақша үйрену үшін Астанаға келдім (جئتُ لأتعلم الكازاخية — فاعل واحد!) vs Сіздер жақсы демалуыңыз үшін бәрін дайындадық (هيأنا كل شيء لكي تستريحوا أنتم — لاحظ -у-ыңыз үшін!)." },
        { labelAr: "الاستدراك القاطع بـ '-са да / -се де' أو '-ғанына қарамастан'", pattern: "Күн суық болса да (أو суық болғанына қарамастан), біз саябаққа шықтық (رغم برودة الجو خرجنا للحديقة!)." },
      ],
      examples: [
        { target: "Ауа райы нашар болғандықтан, ұшақ уақытында ұша алмады.", phonetic: "/bolʁɑndɯqˈtɑn/", ar: "بسبب سوء الأحوال الجوية (болғандықтан)، لم تتمكن الطائرة من الإقلاع في موعدها." },
        { target: "Шаршасақ та, бастаған ісімізді соңына дейін жеткіздік.", phonetic: "/ʃɑrʃɑˈsɑq tɑ/", ar: "رغم أننا تعبنا (шарша-са-қ та)، أوصلنا عملنا الذي بدأناه حتى نهايته." },
        { target: "Балалар сапалы білім алуы үшін жаңа мектеп салынды.", phonetic: "/ɑˈluwɯ ʏˈʃɪn/", ar: "بُنيت مدرسة جديدة لكي يتلقى الأطفال (اختلاف الفاعل ← алу-ы үшін!) تعليماً ذا جودة." },
      ],
      wrong: {
        wrong: "Шаршасақ да (نسيان تجانس صامت ق к مع ت ← да يصبح та بعد к/т/п! والصواب шаршасақ та!). / Суық болған үшін (للسبب القائم نأخذ -ған-дық-тан لا مجرد -ған үшін!).",
        right: "Шаршасақ та · Суық болғандықтан.",
        whyAr: "بعد الضمير الجمعي -қ/-к في صيغة الاستدراك '-са/-се' تصبح الأداة да مهموسة إلى та (шаршасақ та)؛ وللسببية الجازمة تستخدم اللاحقة الكاملة '-ғандықтан/-гендіктен/-қандықтан/-кендіктен'.",
      },
      quiz: {
        promptAr: "اختر التركيب الكازاخي السليم لمعنى 'على الرغم من أننا تأخرنا (кешігу → кешіксек те)، دخلنا القاعة للاستماع إلى المحاضرة (тыңдау үшін)':",
        correct: "Кешіксек те, дәрісті тыңдау үшін залға кірдік.",
        distractors: ["Кешіксек де, дәріс тыңдағандықтан залға кірдік.", "Кешіккендіктен де, дәрісті тыңдауға залға кірдік.", "Кешіксек пен, дәрісті тыңдау үшін залға кірдік."],
        explanationAr: "ينقلب الحرف д في де إلى т بعد المهموس к (кешіксек те)، وتأخذ الغاية صيغة المصدر مع үшін (тыңдау үшін).",
      },
    },
    wishesConditionals: {
      summaryAr: "الشرط والندم والتمني في الكازاخية عبر ثلاثية الصيغ الدقيقة: الشرط الحقيقي والمحتمل بـ **-са / -се**، والشرط الافتراضي غير الواقع والندم الماضي بـ **-ғанда ... -ар еді** (أو **-са ... еді**)، والتمني الحار بـ **Шіркін ... -са ғой / екен**!",
      formulas: [
        { labelAr: "فارق الذهب بين الحقيقي ('-са/-се') والمخالف للواقع والندم ('-ғанда/-генде + еді' مع '-ар/-ер/-р еді'!)", pattern: "واقعي: Уақытың болса, кел! (إن كان لديك وقت، تعالَ!) | ندم ماضٍ وافتراض: Егер кеше уақытым болғанда (أو болса), міндетті түрде барар едім! (لو كان لدي وقت أمس، لكنتُ ذهبتُ بالتأكيد — -ғанда → -ар едім!)." },
        { labelAr: "أسلوب التمني الكازاخي الساحر: 'Шіркін ... -са екен / -са ғой!'", pattern: "Шіркін, қазір демалыс болса ғой! (يا ليت الآن عطلة!) · Менің осыны ертерек білгенімде ғой! (آه لو كنتُ قد علمتُ هذا أبكر!)." },
        { labelAr: "الشرط السلبي والتقييد ('әйтпесе' وإلا، '-маса/-месе' ما لم، 'тек ... жағдайда ғана')", pattern: "Асықпасаң, пойызға үлгермейсің, әйтпесе кешігесің! (إن لم تسرع، لن تلحق بالقطار، وإلا ستتأخر!)." },
      ],
      examples: [
        { target: "Егер сол кезде ақылдырақ болғанымда, мұндай қателік жібермес едім.", phonetic: "/bolʁɑnɯmˈdɑ ... ʒɪberˈmes eˈdɪm/", ar: "لو كنتُ أكثر حكمة في ذلك الوقت (-ғанымда)، لما ارتكبتُ مثل هذا الخطأ (-мес едім!)." },
        { target: "Шіркін, барлық адамдар бейбітшілік пен келісімде өмір сүрсе екен!", phonetic: "/ʃɪrˈkɪn ... sʏrˈse ekæn/", ar: "يا ليت (Шіркін) جميع الناس يعيشون في سلام ووئام (-се екен!)." },
        { target: "Біз бұл жобаны тек сен көмектескен жағдайда ғана аяқтай аламыз.", phonetic: "/kømektesˈken ʒɑʁdɑjˈdɑ/", ar: "لا نستطيع إنهاء هذا المشروع إلا في حالة أن (жағдайда ғана) تساعدنا أنت." },
      ],
      wrong: {
        wrong: "Егер кеше келдің, мен қуандым (إغفال لاحقة الشرط -са أو -ғанда والزمن غير المحدود الماضي -ар едім!).",
        right: "Егер кеше келгеніңде, мен қатты қуанар едім.",
        whyAr: "لا تأتي الصيغة الماضية البسيطة -ды بعد егер للندم، بل يجب تركيب جملة الشرط بـ (-ған-ملكية-да/-де أو -са) وجواب الشرط بـ (-ар/-ер/-р + еді).",
      },
      quiz: {
        promptAr: "اختر صيغة الندم الكازاخية السليمة لمعنى 'لو درستُ بجد أكبر أمس (оқығанымда)، لنجحتُ في الامتحان بسهولة (тапсырар едім)':",
        correct: "Егер кеше мұқият оқығанымда, емтиханды оңай тапсырар едім.",
        distractors: ["Егер кеше мұқият оқыдым, емтиханды оңай тапсырдым.", "Егер кеше оқимын болса, емтихан тапсырып отырмын еді.", "Шіркін кеше оқыса екен, емтиханды тапсырмас едім."],
        explanationAr: "يعتمد الشرط المخالف للماضي على صيغة (оқы-ған-ым-да) في الشرط، وصيغة (тапсыр-ар едім) في الجواب.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "تراكيب الفعل والتركيز العليا في الكازاخية: **الصفات الفعلية الحاذفة للموصول (`-ған`, `-атын`, `-ушы`)**، و**أفعال القدرة بالصيغة المركبة مع `алу` و `білу` (`жаза аламын`, `оқи алмадым`)**، والأفعال المساعدة للتعبير عن المحاولة والفجائية والاكتمال (`көру, қалу, жіберу, тастау`)!",
      formulas: [
        { labelAr: "حذف 'الذي/التي' عبر الصفات الفعلية (Есімше: -ған/-ген, -атын/-етін, -ушы/-уші)", pattern: "1) ماضٍ معروف فاعله: Мен оқыған кітап (الكتابُ الذي قرأتُه!) · Анау келген адам (ذاك الشخص الذي جاء!). 2) معتاد أو مستقبلي: Ертең болатын жиналыс (الاجتماعُ الذي سيعقد غداً!) · Сен жақсы көретін ән (الأغنيةُ التي تحبها!)." },
        { labelAr: "أفعال الاستطاعة والإجادة المركبة: '-а / -е / -й + алу' (مقابل 'білу' للمهارة!)", pattern: "Жүзе аламын (أستطيع أن أسبح الآن/إمكانية!) vs Жүзу білемін (أجيد السباحة مهارةً!) | Нақты نفي لا يأخذ -ма على الفعل بل على أлу: Бара алмадым (لم أتمكن من الذهاب — لاحقة النفي في ал-ма-дым!)." },
        { labelAr: "الأفعال المساعدة الظلالية (Көмекші етістіктер): -іп көру (تجربة)، -іп қалу (مفاجأة/اكتمال)، -іп жіберу (سرعة/حسم)", pattern: "Дәмін татып көрші! (تذوّقه جرّباً!) · Ол кенеттен ұйықтап қалды! (غفا فجأة!) · Хатты жазып жібер! (اكتب الرسالة وأرسلها سريعاً!)." },
      ],
      examples: [
        { target: "Сіз маған кеше жіберген құжаттарды бүгін ғана оқи алдым.", phonetic: "/ʒɪberˈɡen qʊʒɑttɑrˈdɯ ... oˈqɯj ɑlˈdɯm/", ar: "لم أتمكن من قراءة (оқи алдым!) الوثائق التي أرسلتَها لي أمس (жіберген құжаттар!) إلا اليوم فقط." },
        { target: "Мына жаңа тағамның дәмін татып көріңіз, өте дәмді!", phonetic: "/tɑˈtɯp kørɪˈŋɪz/", ar: "جرّب أن تتذوق (татып көріңіз!) هذا الطبق الجديد، إنه لذيذ جداً!" },
        { target: "Ертең өтетін кездесуге тек арнайы шақырылған қонақтар ғана қатысады.", phonetic: "/øteˈtɪn kezdesuˈɡe/", ar: "لن يشارك في اللقاء الذي سيُعقد غداً (өтетін кездесу!) إلا الضيوف المدعوون خصيصاً فقط (ғана)." },
      ],
      wrong: {
        wrong: "Мен оқимын алмадым (نسيان صيغة -а/-е/-й قبل алу!). / Мен барма алдым (وضع النفي -ма على الفعل الأول بدل الفعل المساعد алу؛ الصواب бара алмадым!).",
        right: "Мен оқи алмадым · Мен бара алмадым.",
        whyAr: "تتكون بنية الاستطاعة بوضع الفعل الأساسي على صيغة (-а/-е/-й) ثم فعل алу؛ وعند النفي تلحق أداة النفي بالفعل المساعد алу ليصير (ал-ма-дым) لا بالفعل الرئيسي.",
      },
      quiz: {
        promptAr: "اختر الترجمة الكازاخية الدقيقة لـ 'لم أستطع المجيء إلى الاجتماع الذي أخبرتني عنه':",
        correct: "Сіз маған айтқан жиналысқа келе алмадым.",
        distractors: ["Сіз маған айту жиналысқа келме алдым.", "Жиналыс қайсы сіз айттыңыз, мен келемін алмадым.", "Сіз айтса жиналысқа келіп көре алдым."],
        explanationAr: "'الذي أخبرتني عنه' تُصاغ بالصفة الفعلية (сіз маған айтқан)، و'لم أستطع المجيء' بوضع النفي على فعل الاستطاعة (келе алмадым).",
      },
    },
    wordFormationMorphology: {
      summaryAr: "المنظومة الصرفية والاشتقاقية للكازاخية (**Сөзжасам**): سلاسل الإلصاق الدقيقة ذات الوجوه الستة للجمع **(лар/лер/дар/дер/тар/тер)**، واشتقاق المهن والأدوات والصفات والمجردات (**-шы/-ші, -лық/-лік/-дық/-дік/-тық/-тік, -лы/-лі/-ды/-ді/-ты/-ті, -сыз/-сіз, -хана**)، وتعدية الفعل ومجهوله!",
      formulas: [
        { labelAr: "لواحق التجريد والصنعة المتطابقة صوتاً وهمساً (لها 6 أو 4 أوجه حسب الصامت الأخير!)", pattern: "1) التجريد/الجنسية: -лық/-лік/-дық/-дік/-тық/-тік (дос-тық = صداقة، жақсы-лық = خير، бауырлас-тық = أخوّة، білім-ді-лік = ثقافة!). 2) المهنة: -шы/-ші (жұмыс-шы = عامل، жазу-шы = كاتب، ән-ші = مغنٍّ!). 3) الاتصاف: -лы/-лі/-ды/-ді/-ты/-ті (ақыл-ды = ذكي، күш-ті = قوي، дәм-ді = لذيذ!). 4) السلب: -сыз/-сіз (су-сыз = بلا ماء، шек-сіз = بلا حدود!)." },
        { labelAr: "حالة التوجه الصوتي السداسي في الجمع (-лар/-лер/-дар/-дер/-тар/-тер)", pattern: "бала-лар (أولاد) · көл-дер (بحيرات — بعد м/н/ң/л/ж/з!) · кітап-тар (كتب — بعد المهموس п/т/қ/к/с/ш!)." },
        { labelAr: "بنية التعدية والمبني للمجهول والمشاركة في الأفعال", pattern: "білу (يعرف) → біл-діру (يُعلِم/يعبّر) · жазу → жаз-ылу (يُكتب — مجهول) · сөйлеу → сөйле-су (يتحادثان — مشاركة -с!)." },
      ],
      examples: [
        { target: "Қаладағы кітапханалар мен оқу орындарында білімді жастар көп.", phonetic: "/kɪtɑpxɑnɑˈlɑr ... bɪlɪmˈdɪ ʒɑsˈtɑr/", ar: "في مكتبات (-хана + -лар) ومعاهد المدينة الكثير من الشباب المثقفين (білім-ді؛ жас-тар)." },
        { target: "Екі ел арасындағы достық пен ынтымақтастық жыл сайын нығайып келеді.", phonetic: "/dosˈtɯq pen ɯntɯmɑqtɑsˈtɯq/", ar: "تتعزز الصداقة (дос-тық!) والتضامن (ынтымақтас-тық!) بين البلدين عاماً بعد عام." },
        { target: "Бұл кітаптар өте қызықты және түсінікті тілмен жазылған.", phonetic: "/kɪtɑpˈtɑr ... qɯzɯqˈtɯ ... ʒɑzɯlˈʁɑn/", ar: "هذه الكتب (кітап-тар) مشوقة جداً (қызық-ты) ومكتوبة (жаз-ыл-ған مجهول!) بلغة مفهومة (түсінік-ті!)." },
      ],
      wrong: {
        wrong: "кітаплар / дослық / ақыллы / күшлы (إهمال قوانين تجانس الصوامت السداسي في الجمع والتجريد والصفة: بعد المهموس نأخذ -тар/-тық/-ты لا -лар/-лық/-лы؛ وبعد л نأخذ -дар/-дық/-ды لا -лы!).",
        right: "кітаптар · достық · ақылды · күшті · білімді.",
        whyAr: "تطبق الكازاخية تجانس الصوامت بصرامة أوسع من التركية والأوزبكية: بعد المهموسات (п, қ, к, т, с, ш) تبدأ اللاحقة بمهموس (т: кітаптар, достық, күшті)، وبعد الرنانة (л, м, н, ң, ж, з) تبدأ بـ д (ақылды, білімді, көлдер).",
      },
      quiz: {
        promptAr: "طبّق قواعد الصرف الكازاخي السداسية بدقة على: 1) كتب (кітап + جمع)، 2) ذكي (ақыл + صفة)، 3) قوي (күш + صفة)، 4) صداقة (дос + تجريد):",
        correct: "кітаптар · ақылды · күшті · достық",
        distractors: ["кітаплар · ақыллы · күшлі · дослық", "кітапдар · ақылты · күшді · досдық", "кітаптер · ақылді · күшты · досдік"],
        explanationAr: "المهموسات п/ш/с تأخذ т في البداية (кітаптар, күшті, достық)، واللام л تأخذ д في البداية (ақылды) مع الحفاظ على التناغم الصوتي الأمامي/الخلفي.",
      },
    },
    punctuationMechanics: {
      summaryAr: "الضوابط الإملائية والخطية الدقيقة للغة الكازاخية السيريلية المعتمدة: **الأحرف التسعة الخاصة (`ә, і, ң, ғ, ү, ұ, қ, ө, һ`)** التي تفرّق المعنى جذرياً عن نظائرها الروسية، وقاعدة كتابة **`и` و `у` المزدوجة الصوت** في المورفولوجيا، والترقيم الكازاخي (`сызықша` بدل المبتدأ المحذوف يكون)!",
      formulas: [
        { labelAr: "حروف التمييز القاتلة للمعنى (أزواج `ү/ұ/у`, `қ/к`, `ғ/г`, `ә/а`, `ө/о`, `і/ы`)", pattern: "ү (أمامي ضيق: үй = بيت، күн = يوم) vs ұ (خلفي قصير: ұл = ابن، тұз = ملح) vs у (مديّ /uw/: су = ماء، оқу = قراءة)!! | қал (ابقَ) vs көл (بحيرة) | сән (أناقة) vs сан (رقم) | өс (انمُ) vs ос...!" },
        { labelAr: "سر الحرفين 'и' و 'у' في قواعد الإضافة الكازاخية (لا تظنهما حرفي علة واحد فقط!)", pattern: "1) يحتوي حرف 'у' بعد صامت على متحرك خفي /ɯw/ أو /ɪw/ (оқу + ым = оқуым) وإذا أضفنا 'у' لفعل ينتهي بـ е/й تسقط أو تدغم: сөйле + у = сөйлеу، оқы + у = оқу!! 2) الحرف 'и' يحوي /ɪj/ أو /ɯj/: оқи + ды = оқиды (تختفي ы في оқы وتصبح и!)." },
        { labelAr: "شرطة الإسناد (Сызықша / —) في الجملة الاسمية الخالية من فعل الكينونة!", pattern: "Астана — Қазақстанның астанасы. (أستانا هي عاصمة كازاخستان — تُوضع شرطة طويلة (—) وجوباً بين المبتدأ والخبر الاسمي في الغائب دون فعل يكون!)." },
      ],
      examples: [
        { target: "Алматы — еліміздің ең ірі мәдени және ғылыми орталығы.", phonetic: "/ɑlmɑˈtɯ — elɪmɪzˈdɪŋ/", ar: "ألماتي (— شرطة بدل الكينونة!) هي أكبر مركز ثقافي وعلمي في بلدنا (ірі بحرف і الأمامي، ғылыми بحرف ғ!)." },
        { target: "Балалар қызық кітаптарды сүйсініп оқиды және оқудан жалықпайды.", phonetic: "/oˈqɯjdɯ ʒæˈne oquwˈdɑn/", ar: "يقرأ الأطفال (оқы + йды = оқиды!) الكتب المشوقة بشغف ولا يملّون من القراءة (оқы + у = оқу!)." },
        { target: "Үстел үстінде тұз бен ұн, ал сөреде үш қызыл алма тұр.", phonetic: "/ʏsˈtel ... tʊz ben ʊn ... ʏʃ/", ar: "على الطاولة ملح (тұз بحرف ұ!) ودقيق (ұн)، وعلى الرف ثلاث (үш بحرف ү!) تفاحات حمراء." },
      ],
      wrong: {
        wrong: "оқыйды / сөйлеу لا، خطأ شائع: оқыу (كتابة оқы + у بدل دمجها إلى оқу!). / суйді لا سүйді! / Астана Қазақстанның астанасы (إهمال شرطة Сызықша '—' بين المبتدأ والخبر الاسمي!). / уй / туз (خلط ү/ұ بـ у الروسية!).",
        right: "оқу · оқиды · үй · тұз · Астана — Қазақстанның астанасы.",
        whyAr: "يفرض الإملاء الكازاخي السيريلي اندماج (ы+у → у: оқу) و (ы+й → и: оқиды)، والتمييز الصوتي والكتابي الصارم بين ү و ұ و у، ووضع الشرطة الطويلة (—) للفصل بين المبتدأ الاسمي وخبره الاسمي.",
      },
      quiz: {
        promptAr: "اختر الجملة الكازاخية السليمة إملائياً وترقيمياً (مع مراعاة اندماج оқы+у/й، وأحرف ү/ұ، وشرطة المبتدأ والخبر):",
        correct: "Оқу — білім бұлағы, сондықтан балалар күн сайын қызығып оқиды.",
        distractors: ["Оқыу білім бұлағы, сондықтан балалар кун сайын оқыйды.", "Оқу — білім бұлағы, сондықтан балалар кұн сайын оқыйды.", "Оқыу — былым бұлағы, сондықтан балалар кун сайын оқиды."],
        explanationAr: "تندمج оқы + у إلى Оқу، وتوضع الشرطة (—) بين المبتدأ والخبر الاسمي، وتُكتب 'يوم' بحرف ү الأمامي (күн)، وتندمج оқы + йды إلى оқиды.",
      },
    },
  },
  {
    lang: "am",
    nameAr: "الأمهرية",
    pronounMatrix: {
      summaryAr: "الضمائر الأمهرية السامية الكاملة في حالة الرفع (**እኔ, አንተ, አንቺ, እሱ, እሷ, እኛ, እናንተ, እነሱ**) مع التفريق الصارم في المخاطب والمخاطَبة المفردَين (**አንተ / አንቺ**)، وصيغ الاحترام الفريدة بالضمير الخاص (**እርስዎ** لحضرتك، **እሳቸው** لحضرته/حضرتها — مع أخذ فعل الجمع في الغائب!)، ولواحق الملكية والمفعول المتصلة بالفعل!",
      formulas: [
        { labelAr: "الضمائر العشرة (بضمنها المؤنث المفرد والاحترام!) ولواحق الملكية على الاسم", pattern: "እኔ (أنا) → -ኤ (-e، بيتي: ቤቴ) | አንተ (أنتَ) → -ህ (-h، ቤትህ) | አንቺ (أنتِ) → -ሽ (-sh، ቤትሽ) | እሱ (هو) → -ኡ (-u، ቤቱ) | እሷ (هي) → -ዋ (-wa، ቤቷ) | እርስዎ (حضرتك) → -ዎ (-wo، ቤትዎ) | እኛ (نحن) → -አችን (-achin) | እናንተ (أنتم) → -አችሁ (-achihu) | እነሱ / እሳቸው → -አቸው (-achew)!" },
        { labelAr: "اتصال ضمير المفعول به بنهاية الفعل الأمْهَري (لا ينفصل في الأفعال المتعدية!)", pattern: "አየሁ (رأيتُ) + ህ (ك) = አየሁህ (رأيتُكَ!) · ነገርኩ (أخبرتُ) + ሽ (كِ) = ነገርኩሽ (أخبرتُكِ!) · ሰጠሁ + ት (ه) = ሰጠሁት (أعطيتُه!)." },
        { labelAr: "الضمير الانعكاسي والتوكيد بـ 'ራስ-' + لاحقة الملكية", pattern: "ራሴ (نفسي) · ራስህ (نفسك) · ራሷ (نفسها) · ራሳችን (أنفسنا)." },
      ],
      examples: [
        { target: "እኔ መጽሐፌን ለአንተ ሰጠሁህ፤ አንቺ ደግሞ ቦርሳሽን ውሰጂ።", phonetic: "/ɨˈne mət͡sʼhafˈen ləˈantə sətʼːəˈhuh/", ar: "أعطيتُك (ሰጠሁ-ህ!) كتابي (መጽሐፌን — ملكية -ኤ + مفعول -ን!)؛ وأنتِ (አንቺ) خُذي حقيبتكِ (ቦርሳሽን)." },
        { target: "እርስዎ ቤትዎ የት ነው? እሳቸውም ዛሬ አልመጡም።", phonetic: "/ɨrsˈwo betˈwo jət nəw/", ar: "أين بيتُ حضرتكم (እርስዎ ቤትዎ)؟ وحضرتُه/ـا (እሳቸው — يُعامل فعله معاملة الجمع እነሱ: አልመጡም!) لم يحضر اليوم أيضاً." },
        { target: "ይህን ሥራ እኔ ራሴ በጥንቃቄ ጨረስኩት።", phonetic: "/jɨˈhɨn sɨˈra ɨˈne raˈse/", ar: "أنهيتُ هذا العمل بنفسي (ራሴ) بعناية (-ት للضمير العائد على العمل!)." },
      ],
      wrong: {
        wrong: "አንተ መጽሐፍሽ (إلحاق مؤنث -ሽ بمخاطب مذكر አንተ!). / እሳቸው አልመጣም (استعمال فعل المفرد مع ضمير الاحترام እሳቸው؛ يجب أخذ فعل الجمع الغائب አልመጡም!).",
        right: "አንተ መጽሐፍህ · እሳቸው አልመጡም።",
        whyAr: "تفرض الأمهرية تطابق التذكير والتأنيث بدقة في المخاطب (አንተ/-ህ للمذكر، አንቺ/-ሽ للمؤنث)، كما يُصرف ضمير الاحترام الغائب (እሳቸው) دائماً مع صيغة الجمع للفعل (መጡ / አልመጡም).",
      },
      quiz: {
        promptAr: "اختر التصريف الأمهري السليم لـ 'كتابكِ أنتِ (አንቺ: መጽሐፍ...)، وبيت حضرتك (እርስዎ: ቤት...)، ورأيتُه (አየሁ + هو)':",
        correct: "መጽሐፍሽ · ቤትዎ · አየሁት",
        distractors: ["መጽሐፍህ · ቤቱ · አየሁህ", "መጽሐፏ · ቤታቸው · አየኋት", "መጽሐፍሽ · ቤትሽ · አየሁት"],
        explanationAr: "المخاطَبة المؤنثة (አንቺ) تأخذ -ሽ (መጽሐፍሽ)، وضمائر الاحترام للمخاطب (እርስዎ) تأخذ -ዎ (ቤትዎ)، والمفعول المذكر الغائب بعد صوت متحرك يأخذ -ት (አየሁት).",
      },
    },
    questionMatrix: {
      summaryAr: "تركيب السؤال في الأمهرية: سؤال (نعم/لا) عبر **النغمة الصاعدة** أو إضافة الجزيئة الاختيارية **ወይ?** في نهاية الجملة مع بقاء ترتيب **SOV** الثابت، ووضع **أداة الاستفهام (ማን, ምን, የት, መቼ, ለምን, እንዴት, ስንት)** في موقع العنصر المسؤول عنه غالباً قبل الفعل أو الكينونة **ነው**!",
      formulas: [
        { labelAr: "موضع أداة الاستفهام الذهبي في الأمهرية (لا تُنقل لبداية الجملة مثل الإنجليزية، بل تسبق الفعل/ነው!)", pattern: "سِمُكَ ما هو؟: ስምህ ማን ነው? (حرفياً: اسمك من يكون!) | أين ذهب؟: የት ሄደ? (حرفياً: أين ذهب؟) | لماذا تأخرتَ؟: ለምን ዘገየህ?." },
        { labelAr: "قائمة أدوات الاستفهام الأساسية (الاسمية والزمنية والعددية)", pattern: "ማን? (مَن — وجمعها እነማን!) · ምን? (ماذا) · የት? (أين) · ወደ የት / ወዴት? (إلى أين) · ከየት? (من أين) · መቼ? (متى) · ለምን? (لماذا) · እንዴት? (كيف) · ስንት? (كم عدد/سعر)." },
        { labelAr: "الاستفهام التصديقي (نعم/لا) والسؤال البديل 'ወይስ?'", pattern: "ቡና ትጠጣለህ ወይ? (هل تشرب قهوة؟ — بنغمة صاعدة أو ወይ) · ሻይ ትፈልጋለህ ወይስ ቡና? (أتريد شاياً أم قهوة؟)." },
      ],
      examples: [
        { target: "ይቅርታ፣ የአውቶቡስ መናኸሪያው የት ነው? ወደ ገበያ በየት በኩል ልሂድ?", phonetic: "/jɨˈqɨrta ... jət nəw/", ar: "عفواً، أين تقع (የት ነው — في النهاية!) محطة الحافلات؟ وبأي اتجاه أذهب إلى السوق؟" },
        { target: "ትናንትና ወደ ቤተ መጻሕፍት ለምን አልመጣሽም ነበር?", phonetic: "/ləˈmɨn almətʼːaˈʃɨm nəbːər/", ar: "لماذا (ለምን) لم تحضري (አልመጣሽም — مؤنث!) إلى المكتبة أمس؟" },
        { target: "ስምዎ ማን ነው እና ከየት አገር መጡ?", phonetic: "/sɨˈmwo man nəw ... kəˈjet/", ar: "ما اسم حضرتكم (ስምዎ ማን ነው) ومن أي بلد (ከየት አገር) أتيتم؟" },
      ],
      wrong: {
        wrong: "ምን ስምህ ነው? / የት ነው የአውቶቡስ መናኸሪያው? (نقل أداة السؤال لبداية الجملة وتقديم ነው على المسند إليه في أسلوب ركيك مترجم من الإنجليزية!).",
        right: "ስምህ ማን ነው? / የአውቶቡስ መናኸሪያው የት ነው?",
        whyAr: "يُلزم ترتيب SOV الأمهري بقاء الفعل أو رابط الكينونة (ነው) في نهاية السؤال، وتسبق أداة الاستفهام الفعل أو ነው مباشرة (سِمُك مَن يكون؟)، كما يُسأل عن الاسم بـ ማን (مَن) لا ምን (ماذا)!",
      },
      quiz: {
        promptAr: "اختر الترتيب واللفظ الأمهري الطبيعي السليم لـ 'ما اسمكَ (لرجل)؟ ومن أين أتيتَ؟':",
        correct: "ስምህ ማን ነው? ከየት መጣህ?",
        distractors: ["ምን ስምህ ነው? መጣህ ከየት?", "ነው ስምህ ማን? የት ከመጣህ?", "ስምህ ምን አለ? ወዴት መጣህ?"],
        explanationAr: "يسأل الأمهريون عن الاسم بأداة 'ማን' (ስምህ ማን ነው?) وليس 'ምን'، وتسبق أداة السؤال ከየት (من أين) الفعلَ في النهاية.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "منظومة حروف الجر الملتصقة (**በ-، ለ-، ከ-، ወደ**) والأطر الظرفية المزدوجة في الأمهرية (**Preposition + Noun + Postposition**: مثل `ከቤት ውጭ` = خارج البيت، `በጠረጴዛው ላይ` = على الطاولة)، مع قاعدة تكييف المكان لبيان السكون أو الاتجاه أو المنشأ!",
      formulas: [
        { labelAr: "البادئات الجرّية الأربعة الملتصقة بالاسم بلا مسافة! (በ / ለ / ከ / እ)", pattern: "በ- (في/بواسطة: በቤት = في البيت، በአውቶቡስ = بالحافلة!) · ለ- (لـ/من أجل: ለእኔ/ለኔ = لي!) · ከ- (من/مع/أكثر من: ከከተማ = من المدينة، ከጓደኛዬ ጋር = مع صديقي!) · ወደ (منفصلة! = إلى اتجاهاً: ወደ ትምህርት ቤት)." },
        { labelAr: "التركيبة الظرفية المزدوجة المميزة للأمهرية (በ/ከ [اسم] [ظرف مؤخر]!)", pattern: "በጠረጴዛው ላይ (فوق الطاولة — በ + ... + ላይ!) · በወንበሩ ሥር (تحت الكرسي — በ + ... + ሥር!) · በቤቱ ውስጥ (داخل البيت — በ + ... + ውስጥ!) · ከቤቱ ፊት ለፊት (أمام البيت!) · ከጓደኛዬ ጋር (مع صديقي — ከ + ... + ጋር!)." },
        { labelAr: "لواحق الزمان الدقيق (-ን በ- / ከ-... በኋላ / ከ-... በፊት)", pattern: "ከሥራ በኋላ (بعد العمل — ከ-... በኋላ!) · ከምሳ በፊት (قبل الغداء — ከ-... በፊት!) · በሦስት ሰዓት (في الساعة 9 صباحاً — انتبه للتوقيت الإثيوبي!)." },
      ],
      examples: [
        { target: "መጽሐፉ በጠረጴዛው ላይ ነው፣ ቦርሳው ግን በወንበሩ ሥር አለ።", phonetic: "/bətʼərəˈpʼezaw laj ... bəwənbəˈru sɨr/", ar: "الكتاب فوق الطاولة (በጠረጴዛው ላይ)، أما الحقيبة فموجودة تحت الكرسي (በወንበሩ ሥር)." },
        { target: "ከትምህርት በኋላ ከጓደኞቼ ጋር ወደ ቤተ መጻሕፍት እንሄዳለን።", phonetic: "/kətɨmˈhɨrt bəhwaˈla ... kəɡwadəɲoˈtʃe ɡar/", ar: "بعد الدراسة (ከትምህርት በኋላ) نذهب مع أصدقائي (ከጓደኞቼ ጋር) إلى المكتبة (ወደ...)." },
        { target: "በአውሮፕላን ከአዲስ አበባ ወደ ጎንደር በአንድ ሰዓት ውስጥ ደረስን።", phonetic: "/bəawroˈplan kəadːis abəba/", ar: "وصلنا بالطائرة (በአውሮፕላን) من أديس أبابا (ከ-) إلى غوندار (ወደ) في غضون ساعة واحدة (በ... ውስጥ)." },
      ],
      wrong: {
        wrong: "ጠረጴዛው ላይ فقط في الفصحى دون በ- عند بدء أو تحديد / ጓደኛዬ ጋር (إسقاط البادئة الإلزامية ከ- من تركيب ከ-... ጋር!). / በ ወደ (إلصاق ወደ أو فصل በ- بمسافة؛ الصواب በ- ملصقة و ወደ منفصلة!).",
        right: "በጠረጴዛው ላይ · ከጓደኛዬ ጋር · ወደ ቤት · በቤት ውስጥ።",
        whyAr: "تلتصق أحرف الجر الأحادية (በ-, ለ-, ከ-) بالاسم التالي بلا مسافة، بينما تبقى كلمة ወደ منفصلة؛ كما تأتي كثير من الظروف المكانية والزمانية (ጋር, በኋላ, በፊት, ላይ, ውስጥ) في إطار ثنائي مسبوق بـ ከ- أو በ-.",
      },
      quiz: {
        promptAr: "اختر الإطارات الظرفية الأمهرية السليمة لعبارة 'مع أخي (ወንድሜ)، وبعد العمل (ሥራ)، وتحت الطاولة (ጠረጴዛ)':",
        correct: "ከወንድሜ ጋር · ከሥራ በኋላ · በጠረጴዛው ሥር",
        distractors: ["ለወንድሜ ጋር · ወደ ሥራ በኋላ · ከጠረጴዛው ሥር", "ወንድሜ ጋር · በሥራ በኋላ · ለጠረጴዛው ሥር", "በወንድሜ ጋር · ለሥራ በኋላ · ወደ ጠረጴዛው ሥር"],
        explanationAr: "تستوجب المعية إطار (ከ-... ጋር)، والزمان البعدي (ከ-... በኋላ)، والموضع التحتي إطار (በ-... ሥር).",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الصفات الأمهرية التي **تسبق الاسم الموصوف دائماً** وقد تأخذ اللاحقة **-ኦች** للجمع أو علامة التعريف **-ኡ/-ዋ** بدلاً من الاسم!، مع بناء المقارنة بإطار **ከ-... ይልቅ / ከ-... የበለጠ** والتفضيل بـ **ከሁሉም በላይ / በጣም**!",
      formulas: [
        { labelAr: "انتقال أداة التعريف (-ኡ/-ዋ) والجمع (-ኦች) والجر إلى الصفة السابقة للاسم!!", pattern: "تِلْكَ سمة أمهرية مذهلة: ትልቅ ቤት (بيت كبير) ← البيتُ الكبيرُ: ትልቅ-ኡ ቤት = ትልቁ ቤት! (تلتصق -ኡ بالصفة لا بالاسم!) · في بيتي الكبير: በትልቁ ቤቴ ውስጥ! (البادئة በ- والـ -ኡ على الصفة!)." },
        { labelAr: "المقارنة بـ 'ከ-[اسم]' والشدة بـ 'በጣም / እጅግ / በቂ'", pattern: "ይህ ቤት ከዚያኛው (ቤት) ይበልጣል / ትልቅ ነው (هذا البيت أكبر من ذاك — يكفي ከ- مع الصفة المجردة لتأدية التفضيل! مثل: ቡና ከሻይ ይልቅ ጥሩ ነው = القهوة أطيب من الشاي!) | በጣም ቆንጆ (جميل جداً) · ከመጠን በላይ ውድ (غالٍ أكثر من اللازم) · በቂ (كافٍ)." },
        { labelAr: "بناء الظروف (በ + اسم/صفة مثل በደንብ, በፍጥነት, በጥንቃቄ)", pattern: "በደንብ (جيداً) · በፍጥነት (بسرعة) · በቀስታ (ببطء) · አማርኛ በጥሩ ሁኔታ ትናገራለች (تتحدث الأمهرية بشكل جيد)." },
      ],
      examples: [
        { target: "አዲሱ ቤት ከአሮጌው ቤት ይልቅ በጣም ሰፊና ብሩህ ነው።", phonetic: "/adːiˈsu bet kəaroɡeˈwu/", ar: "البيت الجديد (አዲስ-ኡ ቤት — التعريف -ኡ على الصفة!) أوسع وأكثر إشراقاً بكثير (በጣም) من البيت القديم (ከ-አሮጌ-ው!)." },
        { target: "እባክህ በቀስታ እና በግልጽ ተናገር፤ በደንብ እንድረዳህ እፈልጋለሁ።", phonetic: "/bəqəsˈta ɨnːa bəɡɨlt͡sʼ/", ar: "من فضلك تحدث ببطء (በቀስታ) وبوضوح (በግልጽ)؛ أريد أن أفهمك جيداً (በደንብ)." },
        { target: "በትላልቆቹ የከተማው ጎዳናዎች ላይ ብዙ መኪኖች አሉ።", phonetic: "/bətɨlalːɨqotʃˈtʃu/", ar: "في شوارع المدينة الكبيرة (تضاعفت الصفة ትልቅ ← ትላልቅ وأخذت الجمع والتعريف -ኦቹ وحرف الجر በ-!)." },
      ],
      wrong: {
        wrong: "አዲስ ቤቱ (إلحاق أداة التعريف بالاسم عندما تسبقه صفة؛ الصواب إلحاقها بالصفة: አዲሱ ቤት!). / ቤት ትልቅ (تأخير الصفة بعد الاسم كالعربية؛ الأمهرية تضع الصفة قبل الاسم دائماً!).",
        right: "አዲሱ ቤት · ትልቁ ቤት · ጥቁሩ ድመት።",
        whyAr: "تلتزم الأمهرية تقديم الصفة قبل الاسم دائماً (صفة + اسم)، وعند تعريف العبارة أو جرّها تلتصق بادئة الجر (በ-/ለ-/ከ-) وأداة التعريف (-ኡ/-ዋ) بالصفة الأولى لا بالاسم الأخير.",
      },
      quiz: {
        promptAr: "اختر التركيب الأمهري السليم لعبارة 'الكتابُ الجديدُ (አዲስ + መጽሐፍ) أكبرُ من الكتاب القديم (አሮጌ)':",
        correct: "አዲሱ መጽሐፍ ከአሮጌው መጽሐፍ ይልቅ ትልቅ ነው።",
        distractors: ["መጽሐፉ አዲስ ከመጽሐፍ አሮጌ ትልቅ ነው።", "አዲስ መጽሐፉ ከአሮጌ መጽሐፉ የበለጠ ነው።", "ትልቅ አዲስ መጽሐፍ በአሮጌው ላይ ነው።"],
        explanationAr: "تسبق الصفةُ الاسمَ، وتنتقل أداة التعريف (-ኡ/-ው) إلى الصفة الأولى (አዲሱ መጽሐፍ، ከአሮጌው መጽሐፍ)، وتُعبّر ከ-... ይልቅ عن المقارنة.",
      },
    },
    aspectPastHabits: {
      summaryAr: "العمود الفقري للفعل الأمهري السامي الجنوبي (SOV): **الماضي التام (Perfective: جذع + لاحقة)** مقابل **غير التام المركب (Compound Imperfective: بادئة + جذع + `-ኣለሁ/-ኣል` للحاضر والمستقبل!)**، وتركيب **العادة الماضية والماضي المستمر بإلحاق الفعل المساعد `ነበር` على غير التام البسيط (`ይሄድ ነበር` = كان يذهب دائماً!)**!",
      formulas: [
        { labelAr: "حقيقة المضارع والأمر الأمهري: البادئات (እ-/ት-/ይ-/እን-) + لاحقة الكينونة (-ኣለሁ / -ኣለህ / -ኣል)!", pattern: "መሄድ (الذهاب): እሄዳለሁ (أذهب/سأذهب) · ትሄዳለህ (تذهب أنتَ) · ትሄጃለሽ (تذهبين أنتِ — قلب د→ጅ!) · ይሄዳል (يذهب) · ትሄዳለች (تذهب هي) · እንሄዳለን (نذهب) · ይሄዳሉ (يذهبون)!" },
        { labelAr: "صيغة الاستمرارية والعادة الماضية: المضارع البسيط (دون -ኣል!) + ነበር!", pattern: "በልጅነቴ በየቀኑ እጫወት ነበር (في طفولتي كنتُ ألعب كل يوم — لاحظ سقوط -ኣለሁ وبقاء البسيط እጫወት قبل ነበር!) | እየ- + ماضٍ = كان يفعل لحظتها: እየበላሁ ነበር (كنتُ آكلُ!)." },
        { labelAr: "الفارق الزمني لمضارع الكينونة المستمر حتى الآن ('ከ-... ጀምሮ')", pattern: "ከሁለት ዓመት ጀምሮ አዲስ አበባ እኖራለሁ (أعيش في أديس أبابا منذ سنتين — يستعمل غير التام እኖራለሁ!)." },
      ],
      examples: [
        { target: "ልጅ ሳለሁ በየቀኑ ከጓደኞቼ ጋር በሜዳ ላይ እጫወት ነበር።", phonetic: "/lɨd͡ʒ salːəhu ... ɨt͡ʃʼːawːət nəbːər/", ar: "عندما كنتُ طفلاً (ልጅ ሳለሁ) كنتُ ألعبُ يومياً (عادة ماضية: እጫወት ነበር!) في الساحة مع أصدقائي." },
        { target: "ከሦስት ዓመት ጀምሮ አማርኛ እየተማርኩ ነው እና አሁንም እቀጥላለሁ።", phonetic: "/ɨjːətəmarˈku nəw/", ar: "أتعلم (مستمر راهناً بـ እየተማርኩ ነው!) الأمهرية منذ ثلاث سنوات (-ጀምሮ) وما زلتُ أواصل." },
        { target: "ትናንት በደወልክልኝ ጊዜ እራት እየበላሁ ነበር።", phonetic: "/ɨrat ɨjːəbəlːaˈhu nəbːər/", ar: "أمس حين اتصلتَ بي كنتُ أتناول العشاء (ماضٍ مستمر لحظي: እየ- + ماضٍ + ነበር!)." },
      ],
      wrong: {
        wrong: "እጫወታለሁ ነበር (ترك لاحقة الكينونة -ኣለሁ على الفعل قبل ነበር؛ يجب إسقاطها ليصير البسيط እጫወት ነበር!). / ከሁለት ዓመት ጀምሮ ኖርኩ (الماضي التام لحدث مستمر للحاضر خطأ؛ الصواب እኖራለሁ أو እየኖርኩ ነው!).",
        right: "እጫወት ነበር · ከሁለት ዓመት ጀምሮ እኖራለሁ።",
        whyAr: "عند إضافة الفعل المساعد الماضي ነበር لصنع العادة أو الاستمرار الماضي، يُستعمل الفعل غير التام المجرد (دون لاحقة الحاضر -ኣል/-ኣለሁ: ይመጣ ነበር لا *ይመጣል ነበር)، وتُستعمل صيغة እየ- + ماضٍ + ነበር للحدث القاطع أثناء استمراره.",
      },
      quiz: {
        promptAr: "اختر التصريف الأمهري السليم لعبارة 'كنا نسافر كل صيف إلى القرية (እንሄድ ነበር)، وحين وصلتَ كنتُ أقرأ (እያነበብኩ ነበር)':",
        correct: "በየክረምቱ ወደ ገጠር እንሄድ ነበር፤ ስትደርስ ደግሞ እያነበብኩ ነበር።",
        distractors: ["በየክረምቱ እንሄዳለን ነበር፤ ስትደርስ አነባለሁ ነበር።", "በየክረምቱ ሄድን ነበር፤ ስትደርስ እየነበብኩ ነው።", "በየክረምቱ እየሄድን ነበር፤ ስትደርስ እናነባለን ነበር።"],
        explanationAr: "العادة الماضية تأخذ غير التام المجرد بدون -ኣለን + ነበር (እንሄድ ነበር)، والحدث المستمر المقطوع بالماضي يأخذ እየ- + ماضٍ + ነበር (እያነበብኩ ነበር).",
      },
    },
    quantifiersAgreement: {
      summaryAr: "إعراب العدد والكمية ومطابقة الفعل في الأمهرية: **إفراد المعدود الاختياري أو المفضّل بعد الأرقام (>1)** ومحددات مثل **ብዙ (كثير), ጥቂት (قليل), እያንዳንዱ (كل فرد)**، ومطابقة **الفعل الجمع مع الفاعل الجمع العاقل مقابل المفرد مع غير العاقل أو الفاعل الجمعي أحياناً**!",
      formulas: [
        { labelAr: "القاعدة الأمهرية الذهبية مع الأرقام: يظل الاسم المعدود مفرداً في الغالب (بلا -ኦች)!", pattern: "ሦስት መጽሐፍ (ثلاثة كتب — الأكثر طبيعية!) أو ሦስት መጽሐፎች (مقبول أيضاً للتشديد) | ብዙ ሰው / ብዙ ሰዎች (أناس كثيرون) | ጥቂት ጊዜ (وقت قليل — مفرد!) | እያንዳንዱ ተማሪ (كل طالب — مفرد + فعل مفرد!)." },
        { labelAr: "القاعدة الحاسمة في مطابقة الفعل للفاعل الجمع في الأمهرية!", pattern: "1) عاقل جمع: ተማሪዎቹ መጡ (حضر الطلاب — فعل جمع!). 2) غير عاقل جمع أو مجرد: መጽሐፎቹ በጠረጴዛው ላይ አሉ (أو ይገኛሉ / አለ — في غير العاقل غير المتشخص قد يأتي مفرداً مثل ብዙ ችግር አለ!). 3) بعد 'እያንዳንዱ': فعل مفرد وجوباً (እያንዳንዱ ሰው ይመጣል)!" },
        { labelAr: "أدوات التعداد والجمع (-ኦች بعد صامت، -ዎች بعد متحرك مثل ጓደኛ → ጓደኞች / ከተሞች!)", pattern: "ቤት → ቤቶች · ዛፍ → ዛፎች · ሠራተኛ → ሠራተኞች (ملاحظة: يسقط الحرف الأخير أحياناً عند جمع -ኞች!) · ጓደኛ → ጓደኞች." },
      ],
      examples: [
        { target: "በክፍሉ ውስጥ አምስት ተማሪዎች እና አሥር ወንበር አሉ።", phonetic: "/amːɨst təmariˈwotʃ ɨnːa asːɨr wənbər/", ar: "في الصف خمسة طلاب وعشرة كراسٍ (لاحظ جواز إفراد ወንበር بعد العدد أሥር!)." },
        { target: "እያንዳንዱ ተማሪ የራሱን ደብተር እና ጥቂት እርሳሶች ይዞ መጥቷል።", phonetic: "/ɨjːanˈdanˈdu təmari ... jɨˈzo mətʼːtˈwal/", ar: "أحضر كل طالبٍ (እያንዳንዱ ተማሪ + فعل مفرد መጥቷል!) دفتره الخاص وقليلاً من الأقلام." },
        { target: "በአሁኑ ጊዜ ብዙ ሰዎች አዲስ ቋንቋ መማር ይፈልጋሉ።", phonetic: "/bɨˈzu səˈwotʃ ... jɨfəlːɨˈɡalːu/", ar: "يرغب (فعل جمع ይፈልጋሉ!) كثير من الناس (ብዙ ሰዎች) في تعلم لغة جديدة الآن." },
      ],
      wrong: {
        wrong: "እያንዳንዱ ተማሪ መጡ (استخدام فعل جمع مع እያንዳንዱ؛ يجب فعل مفرد!). / ሦስት መጽሐፍቶች (خطأ إضافة تاء زائدة عند الجمع: መጽሐፍ → መጽሐፎች أو መጽሐፍት الفصحى القديمة، لا خلطهما!).",
        right: "እያንዳንዱ ተማሪ መጣ · ሦስት መጽሐፎች (o ሦስት መጽሐፍ)።",
        whyAr: "يفرض المحدّد 'እያንዳንዱ' (كل فرد) إفراد الاسم والفعل معاً، كما أن جمع الأسماء بعد الأعداد يجوز تركه مفرداً أو جمعه باللاحقة القياسية (-ኦች/-ዎች) فقط.",
      },
      quiz: {
        promptAr: "اختر الجملة الأمهرية المطابقة لقواعد العدد والتوافق مع 'كل طالب (እያንዳንዱ ተማሪ)' و'أربعة كتب':",
        correct: "እያንዳንዱ ተማሪ አራት መጽሐፍ አለው፤ ብዙ ተማሪዎችም ወደ ክፍል ገቡ።",
        distractors: ["እያንዳንዱ ተማሪዎች አራት መጽሐፍቶች አሏቸው፤ ብዙ ተማሪ ገቡ።", "እያንዳንዱ ተማሪ አራት መጽሐፍ አሏቸው፤ ብዙ ሰዎች ገባ።", "ሁሉም ተማሪ አራት መጽሐፎች አለው፤ እያንዳንዱ ገቡ።"],
        explanationAr: "تأخذ እያንዳንዱ ተማሪ فعلاً مفرداً (አለው)، ويجوز إفراد المعدود بعد العدد አራት (አራት መጽሐፍ)، ويأخذ الجمع العاقل ብዙ ተማሪዎች فعلاً جمعاً (ገቡ).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "تلازم الأفعال الأمهرية وحالة المفعول به المحدّد باللاحقة **-ን** (الممنوعة على النكرات!)، وحكم البادئات الملتصقة (**በ-, ለ-, ከ-**) وأشباه المفعول المضافة إلى الفعل (**-ል- لِصالح/لـِ** مقابل **-ብ- ضد/بِسبب/بواسطة** المتصلة داخل الفعل نفسه!!).",
      formulas: [
        { labelAr: "حالة المفعول المحدّد باللاحقة '-ን' (تُسقط وجوباً مع النكرة غير المعرّفة!)", pattern: "መጽሐፍ አነበብኩ (قرأتُ كتاباً نكرة — دون -ን!) vs መጽሐፉን አነበብኩ (قرأتُ الكتابَ المعرّف بـ -ኡ ← لازم -ን!) · يوهانس-ን አየሁት (رأيتُ يوحنا — الأسماء الأعلام والضمائر المحددة تأخذ -ን دائماً!)." },
        { labelAr: "الإضافة المذهلة داخل الفعل الأمهري: '-ል-' (لصالحه/من أجله) مقابل '-ብ-' (عليه/بسبب/ضده)!!", pattern: "ሰጠ-ል-ኝ = ሰጠልኝ? لا: ነገረ-ል-ኝ (أخبرَ بدلاً عني / من أجلي!) · በራፉን ከፈተ-ል-ኝ = ከፈተልኝ (فتح لي الباب من أجلي!) | مقابل '-ብ-': ተበላሸ-ብ-ኝ = ተበላሸብኝ (تعطّل عليّ/ضد مصلحتي!! — لاحظ الفرق الحرفي بين መጣልኝ ومጣብኝ!)." },
        { labelAr: "الأفعال المتلازمة مع حروف الجر المحددة", pattern: "በ... ማመን (يثق/يؤمن بـ: በአንተ አምናለሁ) · ከ... መፍራት (يخاف من: ከውሻ ይፈራል) · ለ... መርዳት? لا، 'መርዳት' متعدٍّ مباشر بـ -ን: ጓደኛዬን ረዳሁት (ساعدتُ صديقي!)." },
      ],
      examples: [
        { target: "ወንድሜ በሩን ከፈተልኝ፣ ነገር ግን ስልኬ በድንገት ተሰበረብኝ።", phonetic: "/bəˈrun kəfːətəlˈlɨɲ ... təsəbːərəˈbːɨɲ/", ar: "فتح أخي لي (لصالحي: -ልኝ!) البابَ (በሩ-ን)، لكن هاتفي انكسر عليّ (تضرراً لي: -ብኝ!) فجأةً." },
        { target: "እባክህ እኔን እመነኝ፤ በችሎታህ ሙሉ በሙሉ አምናለሁ።", phonetic: "/ɨˈnen ɨməˈnəɲ ... bətʃɨloˈtah amˈnalːəhu/", ar: "من فضلك صدّقني (እኔን مفعول بـ -ን!)؛ فأنا أؤمن/أثق بقدرتك (በ-ችሎታህ!) تماماً." },
        { target: "አስተማሪዋ ለተማሪዎቹ አዲሱን ትምህርት በግልጽ አብራራችላቸው።", phonetic: "/adːiˈsun tɨmˈhɨrt ... abrarat͡ʃːɨlˈlat͡ʃːəw/", ar: "شرحت المعلمةُ الدرسَ الجديدَ (አዲሱ-ን!) بوضوحٍ من أجل طلابها (-ላቸው على الفعل!)." },
      ],
      wrong: {
        wrong: "መጽሐፍን አነበብኩ (إلحاق -ን بالمفعول النكرة غير المعرّف!). / ለአንተ ረዳሁ (فعل መርዳት متعدٍّ مباشر بـ -ን لا بـ ለ-!).",
        right: "መጽሐፍ አነበብኩ (نكرة) · መጽሐፉን አነበብኩ (معرفة) · አንተን ረዳሁህ።",
        whyAr: "تُميّز علامة المفعول (-ን) في الأمهرية الأسماء المعرّفة أو المملوكة أو الأعلام فقط، بينما يسقط -ን تماماً عن الاسم النكرة؛ كما يفرّق الفعل بوضوح بين لاحقة المنفعة (-ል-) ولاحقة الضرر/الأداة (-ብ-).",
      },
      quiz: {
        promptAr: "اختر الصيغتين الفعليتين المعاكستين بدقة: 1) اشترى لي كتاباً (لنفعي: ገዛ + -ል- + ኝ)، 2) ضاع مني/عليّ القلم (لضرري: ጠፋ + -ብ- + ኝ):",
        correct: "ገዛልኝ · ጠፋብኝ",
        distractors: ["ገዛብኝ · ጠፋልኝ", "ገዛሁት · ጠፋሁት", "ለገዛኝ · በጠፋኝ"],
        explanationAr: "تُدخل اللاحقة -ል- (l) معنى المنفعة (اشترى لأجلي: ገዛልኝ)، بينما تُدخل -ብ- (b) معنى الضرر أو الخسارة (ضاع عليّ: ጠፋብኝ).",
      },
    },
    adverbialClauses: {
      summaryAr: "تركيب الجمل التابعة الظرفية والسببية في الأمهرية بنظامها الفريد القائم على **دمج الحروف الجرّية مع الجذر الفعلي مباشرةً بلا أداة منفصلة (`ስ-`, `በ-... ጊዜ`, `እንድ-`, `ምክንያቱም / ስለ-`, `ብ- ... -ም`)** مع إبقاء الجملة التابعة قبل الفعل الرئيسي!",
      formulas: [
        { labelAr: "حزم السوابق الفعلية التي تحل محل أدوات الربط (Conjunction Prefixes on Verbs!)", pattern: "1) عندما (ساعة حدوثه): ስ- + فعل مضارع (ስመጣ = عندما أتى/آتي، ስትደርስ = عندما تصل هي!). 2) لكي (الغاية!): እንድ- + مضارع منصوب/مجرد (እንዲማር = لكي يتعلم هو، እንድትረዳኝ = لكي تساعدني!). 3) لأن (السبب!): ስለ- + ماضٍ/مضارع (ስለ ዘገየሁ = لأنني تأخرتُ!)." },
        { labelAr: "الاستدراك الممزوج (ምንም እንኳን ... ብ- ... -ም: رغم أن)", pattern: "ምንም እንኳን ዝናብ ቢዘንብም (رغم أنه يمطر — ብ- الشرطية + فعل + -ም!)، ወደ ሥራ ሄድን (ذهبنا للعمل!)." },
        { labelAr: "المُعاقبة والسببية المستقلة (ስለዚህ لذلك، ምክንያቱም لأن)", pattern: "በጣም ስለ ደከመኝ ቀድሜ ተኛሁ (أو: ቀድሜ ተኛሁ፣ ምክንያቱም በጣም ደክሞኝ ነበር)." },
      ],
      examples: [
        { target: "አማርኛ በደንብ እንድናገር በየቀኑ ብዙ እለማመዳለሁ።", phonetic: "/ɨndɨˈnːaɡːər ... ɨlːəmamːəˈdalːəhu/", ar: "أتدرب كل يوم كثيراً لكي (እንድ-!) أتحدث الأمهرية جيداً." },
        { target: "ትናንት በጣም ስለ ዘነበ ወደ መናፈሻው መሄድ አልቻልንም።", phonetic: "/sɨlə zənːəˈbə/", ar: "لأنه (ስለ + ماضٍ!) أمطرتْ بغزارة أمس، لم نتمكن من الذهاب إلى المتنزه." },
        { target: "ምንም እንኳን ጊዜው አጭር ቢሆንም፣ ሥራውን በሙሉ ጨረስን።", phonetic: "/mɨnɨm ɨnkwan ... biˈhonɨm/", ar: "على الرغم من أن (ምንም እንኳን ... ብ-...-ም!) الوقت كان قصيراً، أنهينا العمل بالكامل." },
      ],
      wrong: {
        wrong: "ምክንያቱም ስለ ዘነበ (الجمع بين ምክንያቱም وስለ معاً!). / እንዲማር አለ (ترك لاحقة الحاضر -ኣል في جملة الغاية بعد እንድ-؛ الصواب حذف -ኣል واستعمال الصيغة البسيطة እንዲማር!).",
        right: "ስለ ዘነበ (o ምክንያቱም ዘነበ) · እንዲማር።",
        whyAr: "تأخذ جمل الغاية بـ እንድ- والسببية بـ ስለ- والاستدراك بـ ብ-...-ም الصيغة البسيطة غير التامة (دون لاحقة -ኣል) أو الماضية المجردة، ولا تجتمع أداتا سبب معاً.",
      },
      quiz: {
        promptAr: "اختر التراكيب الفعلية الأمهرية السليمة لعبارة 'لأنني تأخرتُ (ዘገየሁ) لم أسمعْ، وسأجتهد لكي أنجح (ላልፍ/እንድ- + ማለፍ)':",
        correct: "ስለ ዘገየሁ አልሰማሁም፤ በፈተናው እንዳልፍ ደግሞ በርትቼ አጠናለሁ።",
        distractors: ["ስለ እዘገያለሁ አልሰማሁም፤ እንዳልፋለሁ ደግሞ አጠናለሁ።", "ምክንያቱም ስለ ዘገየሁ አልሰማሁም፤ እንድማለፍ አጠናለሁ።", "ብዘገይም አልሰማሁም፤ ስላልፍ ደግሞ አጠናለሁ።"],
        explanationAr: "تُلصق السابقة السببية ስለ بالفعل الماضي (ስለ ዘገየሁ)، وتُلصق بادئة الغاية እንድ- بالمضارع المجرد بلا لاحقة -ኣለሁ (እንዳልፍ).",
      },
    },
    wishesConditionals: {
      summaryAr: "الشرط والتمني والندم في الأمهرية: الجملة الشرطية الواقعية بالبادئة **ከ-** (أو **እንደሆነ** للشك)، والشرط غير الواقعي والندم الماضي بـ **ብ-** مع **ኖሮ** والفعل المساعد **ነበር**، وصيغ التمني بـ **ምነው ... በሆነ / ብ-... ኖሮ**!",
      formulas: [
        { labelAr: "الفرق الجوهري بين 'ከ-' (شرط واقعي محتمل: إن حدث) و 'ብ-' (شرط افتراضي أو غير واقع: لو حدث!!)", pattern: "واقعي/حقيقي (ከ- + ماضٍ، وجواب مضارع/أمر): ጊዜ ካገኘህ ና! (إن وجدتَ وقتاً، تعالَ — ከ+አገኘህ = ካገኘህ!) | غير واقعي/ندم (ብ- + غير تام + ኖሮ، وجواب على -ኣል + ነበር): ትናንት ጊዜ ቢኖረኝ ኖሮ፣ እመጣ ነበር (لو كان عندي وقت أمس، لجئتُ!)." },
        { labelAr: "التمني والندم الدرامي بأداة 'ምነው (يا ليت!)' + 'ብ-... ኖሮ' أو 'በሆነ!'", pattern: "ምነው አሁን እዚህ በሆነ! (يا ليته كان هنا الآن!) · ምነው ቀድሜ ባወቅኩት ኖሮ! (يا ليتني علمتُ بذلك مسبقاً!)." },
        { labelAr: "الشرط الاستثنائي ('ካልሆነ በስተቀር' ما لم، 'እንጂ / አለበለዚያ' وإلا)", pattern: "ካልተባበርን በስተቀር (ما لم نتعاون)، ይህ ሥራ አይሳካም." },
      ],
      examples: [
        { target: "ነገ ጊዜ ካገኘሁ ቤተ መጻሕፍት እሄዳለሁ፤ ካልሆነ ግን ቤት እቆያለሁ።", phonetic: "/ɡiˈze kaɡəˈɲəhu ... kalˈhonə/", ar: "إن وجدتُ وقتاً غداً (ካገኘሁ = ከ- + አገኘሁ!) سأذهب للمكتبة؛ وإلا (ካልሆነ) فسأبقى في البيت." },
        { target: "ትናንት ዝናብ ባይዘንብ ኖሮ፣ በፓርኩ ውስጥ እንጓዝ ነበር።", phonetic: "/bajzənɨb ˈnoro ... ɨnˈɡwaz nəbːər/", ar: "لو لم تمطر أمس (ባይዘንብ ኖሮ = ብ+አይ+ዘንብ ኖሮ!)، لكنّا تنزهنا في الحديقة (እንጓዝ ነበር!)." },
        { target: "ምነው በልጅነቴ ብዙ ቋንቋዎችን ተምሬ ቢሆን ኖሮ!", phonetic: "/mɨˈnəw ... biˈhon ˈnoro/", ar: "يا ليتني (ምነው) تعلمتُ لغات كثيرة في طفولتي!" },
      ],
      wrong: {
        wrong: "ከመጣህ እመጣ ነበር (خلط ከ- الواقعية مع ነበር غير الواقعية؛ الصواب للشرط غير الواقعي بـ ብ- لا ከ-: ብትመጣ ኖሮ እመጣ ነበር، وللواقعي ከመጣህ አብረን እንበላለን!).",
        right: "ብትመጣ ኖሮ እመጣ ነበር (افتراض) · ከመጣህ አብረን እንበላለን (واقع)።",
        whyAr: "تختص البادئة ከ- بالشرط الواقعي الحقيقي (مع صيغة الماضي وجوابها مضارع أو أمر)، بينما تختص البادئة ብ- مع ኖሮ بالشرط الافتراضي غير الواقعي والندم وجوابه على غير التام + ነበር.",
      },
      quiz: {
        promptAr: "اختر الجملة الأمهرية الصحيحة للشرط المخالف للماضي 'لو كنتُ أعرفُ رقمَه (ባውቀው ኖሮ)، لاتصلتُ به (እደውልለት ነበር)':",
        correct: "ስልኩን ባውቀው ኖሮ ትናንት እደውልለት ነበር።",
        distractors: ["ስልኩን ካወቅኩት ትናንት እደውላለሁ ነበር።", "ስልኩን ብታውቀው አሁን ደወልኩለት ኖሮ።", "ምነው ስልኩን ከአወቅኩት እደውልለት ነበር።"],
        explanationAr: "الشرط غير الواقعي يتكون من البادئة ብ- على الفعل مع ኖሮ (ባውቀው ኖሮ)، والجواب من غير التام المجرد دون -ኣለሁ + ነበር (እደውልለት ነበር).",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "مفتاح الفهم العميق للأمهرية المكتوبة: **جملة الموصول الملصقة بالفعل (`የ-` للماضي و `የም-` للمضارع — دون كلمة منفصلة لـ 'الذي'!)** مع تحول علامة الإضافة **የ-** إلى **ለ-/በ-/ከ-** عند دخول حرف جر عليها، والـ **Gerund / Converb (ቦዝ አንቀጽ: مثل `በልቶ`, `መጥቼ`, `ገብታ`)** لربط تسلسل الأفعال في جملة واحدة!",
      formulas: [
        { labelAr: "حذف 'የ-' من الموصول عند دخول حرف جر (قانون أمْهَري عبقري صارم!!)", pattern: "1) ماضٍ موصول: የመጣው ሰው (الرجلُ الذي جاء — የ + መጣ + ው!) | مضارع موصول: የሚመጣው ሰው (الذي يأتي — የ+ም+ይመጣ+ው!). 2) عند دخول حرف جر على الاسم الموصول تسقط የ- وتحل مكانها በ-/ለ-/ከ-!: ለመጣው ሰው (للرجل الذي جاء — ممنوع *ለየመጣው!) · በምትኖርበት ከተማ (في المدينة التي تعيش فيها — لاحظ -በት داخل الفعل!!)." },
        { labelAr: "صيغة الفعل العاطف المتتابع (Converb / Gerund: مثل ሰምቶ, አይቼ, አንብበን) لربط أحداث متعاقبة!", pattern: "መጽሐፉን ገዝቼ ወደ ቤት ገብቼ አነበብኩት (اشتريتُ الكتابَ (ገዝቼ!) ودخلتُ البيتَ (ገብቼ!) وقرأتُه — لا نكرر 'و' بل نلصق المتتابع على صيغة ቦዝ አንቀጽ!)." },
        { labelAr: "الأسلوب الإبرازي (Cleft Sentence: 'የ-...-ው ... ነው') للتركيز الحاد!", pattern: "መጽሐፉን የወሰደው እሱ ነው (هو مَن أخذ الكتابَ! — لاحظ بدء الجملة بـ የወሰደው وإنهاءها بالتركيز እሱ ነው!)." },
      ],
      examples: [
        { target: "ትናንት የገዛሁት መጽሐፍ በጣም አስደሳች ስለሆነ፣ ጓደኞቼም ፈልገውታል።", phonetic: "/jəɡəzːaˈhut mət͡sʼˈhaf/", ar: "بما أن الكتابَ الذي اشتريتُه أمس (የ-ገዛሁ-ት) ممتعٌ جداً، فقد طلبه أصدقائي أيضاً." },
        { target: "ጠዋት ተነስቼ፣ ቁርሴን በልቼ፣ ቡና ጠጥቼ ወደ ሥራ ሄድኩ።", phonetic: "/tənəsɨt͡ʃːe ... bəlɨt͡ʃːe ... tʼətʼːɨt͡ʃːe/", ar: "نهضتُ صباحاً (ተነስቼ!)، وتناولتُ فطوري (በልቼ!)، وشربتُ القهوة (ጠጥቼ!)، ثم ذهبتُ للعمل." },
        { target: "ይህን ድንቅ ሀሳብ ያቀረበው ወጣት የኛ ቡድን መሪ ነው።", phonetic: "/jaqərːəˈbəw wətʼːat/", ar: "الشاب الذي قدّم (የ+አቀረበ+ው = ያቀረበው) هذه الفكرة الرائعة هو قائد فريقنا." },
      ],
      wrong: {
        wrong: "ለየመጣው ሰው (الجمع بين حرف الجر ለ- وبادئة الموصول የ- خطأ؛ تسقط የ- أمام حروف الجر فتصير ለመጣው!). / በየምትኖርበት ቤት (إبقاء የ- مع በ-؛ الصواب በምትኖርበት!).",
        right: "ለመጣው ሰው · በምትኖርበት ቤት · ከገዛሁት መጽሐፍ።",
        whyAr: "تلتهم حروف الجر (በ-, ለ-, ከ-, ወደ, ስለ) علامة الموصول والإضافة የ- تماماً في الإملاء والنطق الأمهري (ለየመጣው ❌ ← ለመጣው ✅).",
      },
      quiz: {
        promptAr: "طبّق قاعدة سقوط 'የ-' بعد حروف الجر وأسلوب التسلسل (Converb) في العبارة التالية: 'ذهبتُ إلى المكان الذي التقينا فيه (የተገናኘንበት ← ከ/ወደ...) وتناولتُ الغداء وخرجتُ (በልቼ + ወጣሁ)':",
        correct: "ወደ ተገናኘንበት ቦታ ሄጄ፣ ምሳዬን በልቼ ወጣሁ።",
        distractors: ["ወደ የተገናኘንበት ቦታ ሄድኩ፣ ምሳዬን በላሁ ወጣሁ።", "ለየተገናኘንበት ቦታ ሄጄ፣ ምሳዬን በልቶ ወጣሁ።", "በየምገናኝበት ቦታ እሄጄ፣ ምሳዬን በልቼ ወጣን።"],
        explanationAr: "يسقط የ- بعد حرف الجر ወደ ليصير ወደ ተገናኘንበት، وتتابع أفعال الفاعل المفرد المتكلم بصيغة ቦዝ አንቀጽ (-ቼ / -ጄ: ሄጄ، በልቼ) قبل الفعل الأخير.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "النظام الصرفي للجذر الثلاثي السامي في الأمهرية: **تحويل الجذر بالأوزان السامية والبادئات واللواحق (`መ-...-ያ` للآلات والأماكن، `ተ-` للمبني للمجهول والمطاوعة، `አ-/አስ-` للتعدية والإجبار، `ተ-...-ኣ-` للمشاركة، و`-ነት` للتجريد والأسماء المعنوية)**!",
      formulas: [
        { labelAr: "صياغة أسماء الزمان والمكان والآلة والمصادر القياسية من الأفعال", pattern: "መ- + الجذر (المصدر العام: መብላት = الأكل، መጻፍ = الكتابة) | መ- + جذر + -ያ (اسم الآلة أو المكان!: መጽሐፊያ = أداة كتابة، መኖሪያ = مسكن، መናፈሻ = متنزه، መቀመጫ = مقعد!)." },
        { labelAr: "سلسلة الاشتقاق المذهلة على جذر واحد (مثلاً ስብር 'كسر' أو ነግር 'كلام')", pattern: "ሰበረ (كسرَ) → ተሰበረ (انكسر — مطاوعة ومجهول بـ ተ-!) → አሰበረ (أكسرَ/سبّب) | መለሰ (أجاب/أعاد) → ተመለሰ (عاد!) → ተመላለሰ (تردّد ذهاباً وإياباً — تكرار السامي!)." },
        { labelAr: "لاحقة التجريد '-ነት' (-nnät) ولاحقة الصفة/النسبة '-አዊ / -ኛ'", pattern: "ሰው (إنسان) → ሰውነት (جسم/إنسانية) · ነጻ (حر) → ነጻነት (حرية!) · ጓደኛ → ጓደኝነት (صداقة!) · ኢትዮጵያ → ኢትዮጵያዊ (إثيوبي) · አማራ → አማርኛ (اللغة الأمهرية — لاحقة -ኛ للغات والمهن: ሠራተኛ!)." },
      ],
      examples: [
        { target: "የነጻነትና የጓደኝነት መንፈስ በተማሪዎቹ መካከል በግልጽ ይታያል።", phonetic: "/jənət͡sʼanːəˈtɨnːa jəɡwadəɲːɨˈnːət/", ar: "تتجلى (-ታያል مجهول من አየ!) روحُ الحرية (ነጻ-ነት) والصداقة (ጓደኝ-ነት) بوضوح بين الطلاب." },
        { target: "በአዲሱ የመኖሪያ ቤታችን ውስጥ ምቹ የመቀመጫ ቦታ አዘጋጀን።", phonetic: "/jəmənoˈrija bet ... məqːəmət͡ʃʼːa/", ar: "جهزنا مكان جلوسٍ مريح (መ-ቀመጫ بآلة/مكان -ያ!) في بيت سكننا (መ-ኖር-ያ!) الجديد." },
        { target: "መስኮቱ በነፋሱ ስለ ተሰበረ፣ በጠጋኙ እንዲጠገን አስደረግን።", phonetic: "/təsəbːəˈrə ... asdərːəɡɨn/", ar: "لأن النافذة انكسرت (ተ-ሰበረ مجهول!) بسبب الريح، جعلنا المصلح يصلحها (أمر مسبب አስ-!)." },
      ],
      wrong: {
        wrong: "መኖር ቤት (إغفال لاحقة الآلة/المكان -ያ في أسماء المواضع والغرض؛ الصواب መኖሪያ ቤት، وتُميز اسم المكان بالقلب الصوتي مثل ድ/ር→ጅ/ርያ، ت→ች مثل ተቀመጠ→መቀመጫ!). / ነጻልነት (تُصاغ الصفة المجردة بـ -ነት مباشرة: ነጻነት!).",
        right: "መኖሪያ ቤት · መቀመጫ · ነጻነት · ጓደኝነት።",
        whyAr: "تُكوّن الأمهرية أسماء الأماكن والأدوات بإطار (መ-...-ያ) مع إبدال صامت الحنك (Palatalization) إن لزم (ቀመጠ → መቀመጫ)، وتُكوّن الأسماء المجردة بإلحاق (-ነት) فقط.",
      },
      quiz: {
        promptAr: "اختر الصيغ الصرفية الأمهرية السليمة: 1) الحرية (ነጻ + تجريد)، 2) مكان السكن (መ- + ኖር + مكان)، 3) انكسر (ተ- + ሰበረ):",
        correct: "ነጻነት · መኖሪያ · ተሰበረ",
        distractors: ["ነጻዊ · መኖራት · አሰበረ", "ነጻኛ · መኖርኛ · ሰበራለ", "ነጻነት · መኖሪያት · ተሰባበረ"],
        explanationAr: "يُبنى المصدر المجرد بـ -ነት (ነጻነት)، ومكان السكن بإطار መ-...-ያ (መኖሪያ)، والمجهول/المطاوع بـ ተ- (ተሰበረ).",
      },
    },
    punctuationMechanics: {
      summaryAr: "الكتابة والترقيم الأمهري الأصيل بنظام **ፊደል (Ge'ez Abugida)**: سر **العلامات الإثيوبية التقليدية (`።` النقطة المربعة *Arat Netib*، `፣` الفاصلة *Netela Serez*، `፤` الفاصلة المنقوطة، `፡` فاصل الكلمات القديم *Hulet Netib*)**، وقاعدة **الدمج الإجباري لحرف الجر עם الأداة والمحرف (مثل `የ+አ = ያ`, `በ+እ = በ`, `ከ+አ = ካ`)**، ومشكلة الحروف المتشابهة صوتياً (**ሀ/ሐ/ኀ، ሰ/ሠ، አ/ዐ، ጸ/ፀ**)!",
      formulas: [
        { labelAr: "علامات الترقيم الإثيوبية الأصيلة (لا تُستبدل بالنقطة اللاتينية . والفاصلة , في النصوص الرسمية!)", pattern: "። (Arat Netib = نقطة نهاية الجملة!) · ፣ (Netela Serez = فاصلة!) · ፤ (Dereb Serez = فاصلة منقوطة!) · ? / ! (تستعمل للاستفهام والتعجب!) · ፡ (Hulet Netib = يُستعمل تاريخياً بين الكلمات أو كـ : الحديثة!)." },
        { labelAr: "الإدغام الصوتي الحرفي عند التقاء البادئات بالهمزة (أ/إ — قانون لا مفر منه في Fidel!)", pattern: "1) التقاء مع የ/ከ/በ/ለ + አ (فئة أولى أو رابعة): ከ + አዲስ = ካዲስ (أو ከአዲስ منفصلة في بعض الأسماء، لكن مع الأفعال يُدمج وجوباً: ከ + አገኘሁ = ካገኘሁ! የ + አነበበ = ያነበበ! በ + አል = ባል!). 2) التقاء مع እ (فئة سادسة): ከ + እኔ = ከኔ (أو ከእኔ) · ለ + እኔ = ለኔ · በ + እርግጥ = በርግጥ!" },
        { labelAr: "أزواج الحروف المتطابقة نطقاً في الأمهرية الحديثة (ሞክሼ ፊደላት — تفرق الكلمات كتابياً!!)", pattern: "በር (باب) vs ሠርг? لا: ሰዓት (ساعة) بالـ ሰ مقابل ሠራ (عملَ!) بالـ ሠ | አለ (قالَ) بالـ አ مقابل ዓለም (عالم) بالـ ዐ | ጸሐይ (شمس) بالـ ጸ مقابل ፀጉር (شعر) بالـ ፀ!" },
      ],
      examples: [
        { target: "ዛሬ ጠዋት ፀሐይ ወጥታለች፣ አየሩም በጣም ደስ ይላል፤ ነገር ግን ነገ ዝናብ ይኖራል።", phonetic: "/zare tʼəwat t͡sʼəhaj wətʼtʼalːət͡ʃː/", ar: "أشرقت الشمس (ፀሐይ بالـ ፀ!) صباح اليوم، والجو جميل جداً (، فاصلة Netela Serez!)؛ ولكن (፤ فاصلة منقوطة!) غداً سيمطر (። نقطة نهاية الجملة Arat Netib!)." },
        { target: "ጓደኛዬ ያቀረበውን ሀሳብ ሰምቼ በጣም ተደስቻለሁ።", phonetic: "/jaqərːəbəˈwɨn hasːab/", ar: "بعد أن سمعتُ الفكرة التي قدّمها (የ + አቀረበ = ያቀረበ!) صديقي، سُررتُ كثيراً (።)." },
        { target: "ለእኔ (ለኔ) እና ለአንተ ትምህርቱ በርግጥ ጠቃሚ ነው።", phonetic: "/ləˈne ɨnːa ləˈantə/", ar: "بالنسبة لي ولَكَ (ለኔ / ለአንተ) الدرسُ مفيدٌ حقاً (በ- + እርግጥ = በርግጥ!)." },
      ],
      wrong: {
        wrong: "ዛሬ ጠዋት ሰራሁ. (استخدام النقطة الغربية '.' بدل '።' وترك 'ሠ' في الفعل ሠራሁ!). / የአየሁት ሰው (في الفعل الموصول يُكتب ملتصقاً ومُدغماً: ያየሁት لا *የአየሁት!).",
        right: "ዛሬ ጠዋት ሠራሁ። · ያየሁት ሰው።",
        whyAr: "تستخدم النصوص الأمهرية الرصينة علامات الترقيم الإثيوبية (። لنهاية الجملة و ፣ للفاصلة و ፤ للمنقوطة)؛ وتلتزم دمج البادئة የ-/ከ-/በ-/ለ- مع الفعل المبدوء بـ አ ليصير حرفاً من الفئة الرابعة (የ + አየ = ያየ، ከ + አለ = ካለ).",
      },
      quiz: {
        promptAr: "اختر الجملة الأمهرية التي تراعي ترقيم ፊደል الأصيل (። و ፣) وإدغام البادئة مع الفعل المبدوء بـ አ (የ+አየ):",
        correct: "ትናንት ያየሁት ፊልም በጣም ጥሩ ነበር፣ ጓደኞቼም ወደውታል።",
        distractors: ["ትናንት የአየሁት ፊልም በጣም ጥሩ ነበር, ጓደኞቼም ወደውታል.", "ትናንት ያየሁት ፊልም በጣም ጥሩ ነበር፡ ጓደኞቼም ወደውታል,", "ትናንት የአየሁት ፊልም በጣም ጥሩ ነበር፤ ጓደኞቼም ወደውታል።"],
        explanationAr: "يندمج የ + አየ إلى ያየ (ያየሁት)، وتستعمل الفاصلة الإثيوبية (،) للربط ونقطة Arat Netib (።) في ختام الجملة.",
      },
    },
  },
];

export const TURKIC_AFRICAN_GRAMMAR_A: Record<string, GrammarRule[]> = Object.fromEntries(
  PACKS.map((pack) => [pack.lang, buildGrammarSupplements(pack)]),
);
