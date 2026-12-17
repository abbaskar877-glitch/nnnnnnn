import type { GrammarRule } from "../types";
import { buildGrammarSupplements, type GrammarSupplementPack } from "./builder";

const PACKS: GrammarSupplementPack[] = [
  {
    lang: "nl",
    nameAr: "الهولندية",
    pronounMatrix: {
      summaryAr: "الضمائر الهولندية المشددة مقابل غير المشددة (jij/je, wij/we, zij/ze)، وضمير المفعول hun مقابل hen، و er الإشاري.",
      formulas: [
        { labelAr: "تأكيد مقابل عادي", pattern: "ik/'k · jij/je · hij/ie · zij/ze · wij/we · jullie · u (احترام)" },
        { labelAr: "المفعول: hun vs hen", pattern: "hen (بعد حرف جر ومفعول مباشر) · hun (مفعول غير مباشر بلا حرف جر)" },
        { labelAr: "الملكية والانعكاس", pattern: "mijn/m'n · jouw/je · zijn/z'n · haar/d'r · ons/onze · zich (انعكاسي)" },
      ],
      examples: [
        { target: "Ik geef hun het boek en stuur het naar hen.", phonetic: "/ɪk xeːf hʏn ... naːr hɛn/", ar: "أعطيهم الكتاب (غير مباشر) وأرسله إليهم (بعد حرف جر)." },
        { target: "Hij vergist zich wel eens.", phonetic: "/hɛi vərˈxɪst zɪx/", ar: "هو يخطئ أحياناً (انعكاس بـ zich)." },
        { target: "Onze stad heeft mooie grachten.", phonetic: "/ˈɔnzə stɑt/", ar: "مدينتنا بها قنوات جميلة (onze مع de-woorden، و ons مع het)." },
      ],
      wrong: {
        wrong: "Het boek is naar hun gestuurd.",
        right: "Het boek is naar hen gestuurd.",
        whyAr: "بعد حروف الجر (naar, met, voor, van) نستعمل hen دائماً وليس hun.",
      },
      quiz: {
        promptAr: "اختر الضمير الهولندي الصحيح بعد حرف الجر: Dit is voor ___.",
        correct: "hen",
        distractors: ["hun", "zij", "zich"],
        explanationAr: "hen تُستخدم بعد حروف الجر وللمفعول المباشر، بينما hun للمفعول غير المباشر دون حرف جر.",
      },
    },
    questionMatrix: {
      summaryAr: "قلب الفاعل والفعل في الهولندية، وسقوط حرف -t من jij/je عند القلب (Loop je?)، ودمج waar + حرف الجر.",
      formulas: [
        { labelAr: "قلب الفعل مع jij/je", pattern: "Jij werkt ↔ Werk jij? (تُسقط -t عند تقدم الفعل على jij/je فقط!)" },
        { labelAr: "السؤال عن غير العاقل بحرف جر", pattern: "waar + (r) + voorzetsel: Waarover? Waarmee? Waarop?" },
        { labelAr: "أدوات السؤال", pattern: "Wie? Wat? Waar? Wanneer? Waarom? Hoe? Welk(e)?" },
      ],
      examples: [
        { target: "Spreek je Nederlands? — Ja, een beetje.", phonetic: "/spreːk jə ˈneːdərlɑnts/", ar: "هل تتحدث الهولندية؟ (حُذفت t من spreekt لأن je تلتها)." },
        { target: "Waarop wacht je precies?", phonetic: "/waːˈrɔp wɑxt jə/", ar: "ما الذي تنتظره بالضبط؟" },
        { target: "Welke trein gaat naar Utrecht?", phonetic: "/ˈwɛlkə trɛin/", ar: "أي قطار يتجه إلى أوتريخت؟" },
      ],
      wrong: {
        wrong: "Hebt jij tijd vandaag? / Op wat wacht je?",
        right: "Heb jij tijd vandaag? / Waarop wacht je?",
        whyAr: "عند تقدم الفعل على jij/je تسقط t النهائية؛ ولغير العاقل بعد حرف جر ندمج waar-.",
      },
      quiz: {
        promptAr: "أي صيغة سؤال صحيحة مع jij والفعل lopen (يركض/يمشي)؟",
        correct: "Loop jij naar huis?",
        distractors: ["Loopt jij naar huis?", "Lopen jij naar huis?", "Jij loop naar huis?"],
        explanationAr: "تسقط الـ -t من تصريف المفرد عندما يتبعه الضمير jij أو je مباشرة في السؤال.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "الفرق في الهولندية بين حروف الجر للوضع والمكان (liggen/staan/zitten)، وللوقت (om, op, in, sinds, tot)، والتعبير عن er + حرف جر.",
      formulas: [
        { labelAr: "الوضع المحدد", pattern: "staan (عمودي) · liggen (أفقي) · zitten (داخل حيز/حقيبة) · hangen (معلق)" },
        { labelAr: "الزمن", pattern: "om 8 uur · op maandag · in mei · sinds twee jaar (ما زال) · voor (لمدة قادمة)" },
        { labelAr: "دمج er + حرف", pattern: "erop (عليه) · erin (فيه) · ervoor (من أجله) — met تصبح ermee، و tot تصبح ertoe" },
      ],
      examples: [
        { target: "De sleutels liggen op tafel, de tas staat onder de stoel.", phonetic: "/ˈlɪxə(n) ɔp ˈtaːfəl/", ar: "المفاتيح موضوعة أفقياً على الطاولة، والحقيبة قائمة تحت الكرسي." },
        { target: "Ik woon hier sinds drie jaar.", phonetic: "/sɪnts dri jaːr/", ar: "أعيش هنا منذ ثلاث سنوات." },
        { target: "Wat zit er in deze doos? — Er zit niets in.", phonetic: "/ɛr zɪt nits ɪn/", ar: "ماذا يوجد داخل هذا الصندوق؟ — لا شيء فيه." },
      ],
      wrong: {
        wrong: "Het boek is op de tafel (ركيكة) / Ik ben mee er blij.",
        right: "Het boek ligt op de tafel. / Ik ben er blij mee.",
        whyAr: "تفضل الهولندية أفعال الوضعية liggen/staan بدل zijn، ويتحول met مع er إلى ermee في النهاية غالباً.",
      },
      quiz: {
        promptAr: "ماذا يصبح حرف الجر 'met' عند دمجه مع 'er' أو 'waar' في الهولندية؟",
        correct: "ermee / waarmee",
        distractors: ["ermet / waarmet", "ermede / waarmede", "eruit / waaruit"],
        explanationAr: "يتغير met إلى -mee و tot إلى -toe عند التركيب مع er/hier/daar/waar.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "قاعدة إضافة -e للصفة قبل الاسم (متى تُضاف ومتى تسقط مع een + het-woord!) وتشكيل المقارنة والظرف.",
      formulas: [
        { labelAr: "إلزامية -e إلا في حالة واحدة!", pattern: "دائماً صفة + -e قبل الاسم (de grote man, het grote huis, een grote man) إلا: een + صفة بلا e + اسم het مفرد نكرة!" },
        { labelAr: "استثناء عدم إضافة -e", pattern: "een groot huis (مفرد محايد نكرة!) · مادة الصنع -en (houten, gouden)" },
        { labelAr: "المقارنة والتفضيل", pattern: "groot → groter → grootst · goed → beter → best" },
      ],
      examples: [
        { target: "Hij kocht een nieuw huis en een nieuwe auto.", phonetic: "/ən niu hœys ... ˈniwə ˈɔutoː/", ar: "اشترى بيتاً جديداً (het huis ← بلا e) وسيارة جديدة (de auto ← مع e!)." },
        { target: "We hebben een houten tafel uitgekozen.", phonetic: "/ən ˈhɔutə ˈtaːfəl/", ar: "اخترنا طاولة خشبية (صفات المواد بـ -en لا تأخذ e أخرى)." },
        { target: "Deze stad is drukker dan gisteren.", phonetic: "/ˈdrʏkər dɑn/", ar: "هذه المدينة أكثر ازدحاماً من أمس." },
      ],
      wrong: {
        wrong: "een nieuwe boek / een groot stad",
        right: "een nieuw boek (het boek) / een grote stad (de stad)",
        whyAr: "boek محايدة ونكرة فتسقط -e، بينما stad مؤنثة/مذكرة (de) فتأخذ -e دائماً.",
      },
      quiz: {
        promptAr: "اختر الشكل الصحيح للصفة 'oud (قديم)' قبل كلمة 'boek' المحايدة النكرة (een ___ boek):",
        correct: "een oud boek",
        distractors: ["een oude boek", "een ouden boek", "een ouds boek"],
        explanationAr: "في المفرد النكرة للأسماء المحايدة (het-woorden) بعد een/geen/mijn/zo'n تسقط الـ -e.",
      },
    },
    aspectPastHabits: {
      summaryAr: "المستمر بـ aan het + مصدر، وأفعال الوضع المستمر (zitten/liggen/staan te + مصدر)، والفرق بين zijn و hebben في Perfektum.",
      formulas: [
        { labelAr: "المستمر الدارج", pattern: "Ik ben aan het koken. (أنا أطبخ الآن) · Ik zat te lezen. (كنتُ أقرأ جالساً)" },
        { labelAr: "اختيار zijn مقابل hebben", pattern: "تغير الحالة أو الانتقال بوجهة محددة ← zijn (Ik ben naar huis gelopen) · بدون وجهة ← hebben" },
        { labelAr: "العادة الماضية", pattern: "vroeger + Imperfectum (Vroeger fietste ik elke dag)" },
      ],
      examples: [
        { target: "Ze is de hele middag aan het studeren.", phonetic: "/aːn ət styˈdeːrə(n)/", ar: "إنها تدرس طوال فترة ما بعد الظهر." },
        { target: "We zijn gisteren naar Rotterdam gereden.", phonetic: "/zɛin ... xəˈreːdə(n)/", ar: "قدنا أمس إلى روتردام (لوجود وجهة أخذ zijn!)." },
        { target: "Hij zit al een uur naar muziek te luisteren.", phonetic: "/zɪt ... tə ˈlœystərə(n)/", ar: "إنه جالس يستمع إلى الموسيقى منذ ساعة." },
      ],
      wrong: {
        wrong: "Ik heb gisteren naar Amsterdam gefietst.",
        right: "Ik ben gisteren naar Amsterdam gefietst.",
        whyAr: "أفعال الحركة تأخذ المساعد zijn عندما تشير الجملة إلى اتجاه أو وجهة سفر محددة (naar Amsterdam).",
      },
      quiz: {
        promptAr: "أي تعبير يصف فعلًا جارياً الآن باستخدام aan het؟",
        correct: "Wij zijn een brief aan het schrijven.",
        distractors: ["Wij schrijven aan het een brief.", "Wij aan het zijn schrijven.", "Wij hebben aan het geschreven."],
        explanationAr: "يسبق المفعول به عادةً عبارة aan het + Infinitif في نهاية الجملة.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "التمييز بين alle و alles و allemaal، واستخدام veel/weinig مقابل vele/weinige، والأسماء الجمعية والمثناة.",
      formulas: [
        { labelAr: "توزيع all-", pattern: "alle (+ جمع/غير معدود) · alles (كل شيء) · allemaal (جميعاً — بعد الفعل!)" },
        { labelAr: "veel و weinig", pattern: "veel mensen (بدون e في الغالب) · heel wat (كثير جداً) · een paar (بضعة)" },
        { labelAr: "الأفعال اللازمة للمفرد", pattern: "iedereen (الجميع — فعل مفرد) · niemand (لا أحد — فعل مفرد)" },
      ],
      examples: [
        { target: "De gasten zijn allemaal op tijd gekomen.", phonetic: "/ˈɑləmaːl ɔp tɛit/", ar: "حضر الضيوف جميعاً في الموعد (allemaal تعود على الجمع)." },
        { target: "Iedereen heeft zijn best gedaan.", phonetic: "/ˈiːdəreːn heːft/", ar: "بذل الجميع قصارى جهدهم (फعل مفرد heeft!)." },
        { target: "We hebben alles goed voorbereid.", phonetic: "/ˈɑləs xut ˈvoːrbərɛit/", ar: "جهّزنا كل شيء بشكل جيد." },
      ],
      wrong: {
        wrong: "Iedereen hebben dat gehoord. / Alle is klaar.",
        right: "Iedereen heeft dat gehoord. / Alles is klaar.",
        whyAr: "iedereen ضمير مفرد يأخذ heeft/is؛ و 'كل شيء' تُقال alles لا alle.",
      },
      quiz: {
        promptAr: "اختر الضمير السليم لإتمام: '___ zijn blij met het nieuws' (الطلاب جميعاً سعداء بالخبر):",
        correct: "Ze zijn allemaal blij",
        distractors: ["Ze zijn alles blij", "Ze zijn iedere blij", "Ze is allemaal blij"],
        explanationAr: "للتأكيد الجمعي على الفاعل الجمع في موقع الخبر نستعمل allemaal.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "الأفعال الهولندية ذات الحروف الملازمة الثابتة (houden van, denken aan, wachten op) والإحالة إليها بـ er + حرف جر.",
      formulas: [
        { labelAr: "أشهر التلازمات", pattern: "houden van (يحب) · denken aan (يفكر في) · wachten op (ينتظر) · luisteren naar (يستمع لـ) · lachen om" },
        { labelAr: "صيغة الاستبدال غير العاقل", pattern: "Ik wacht op de bus → Ik wacht erop. (تحل er محل غير العاقل!)" },
        { labelAr: "الجملة المصدرية الملازمة", pattern: "Ik denk erover om te verhuizen. (تظهر er + حرف + om te!)" },
      ],
      examples: [
        { target: "Ze houdt heel veel van klassieke muziek.", phonetic: "/hɔut ... vɑn/", ar: "إنها تحب الموسيقى الكلاسيكية كثيراً." },
        { target: "Ben je tevreden over het resultaat? — Ja, ik ben er blij mee.", phonetic: "/bɛn ɛr blɛi meː/", ar: "هل أنت راضٍ عن النتيجة؟ — نعم، أنا سعيد بها." },
        { target: "Luister goed naar de uitleg van de docent.", phonetic: "/ˈlœystər ... naːr/", ar: "استمع جيداً إلى شرح المعلم." },
      ],
      wrong: {
        wrong: "Ik houd over thee en wacht voor de tram.",
        right: "Ik houd van thee en wacht op de tram.",
        whyAr: "houden يتلازم مع van و wachten يتلازم مع op و luisteren مع naar.",
      },
      quiz: {
        promptAr: "أي حرف جر يلازم الفعل 'denken' بمعنى 'يفكر في'؟",
        correct: "aan (Ik denk aan jou)",
        distractors: ["voor", "met", "uit"],
        explanationAr: "نستخدم denken aan للتفكير في شخص أو شيء، و denken over لإبداء الرأي حول موضوع.",
      },
    },
    adverbialClauses: {
      summaryAr: "التمييز الصارم في رتبة الفعل الهولندي: السلمية (V2) مع want/maar مقابل التنحية للنهاية (SOV) مع omdat/hoewel/zodat/als.",
      formulas: [
        { labelAr: "عطف لا يغير الرتبة", pattern: "en · maar · want (لأن) · of (أو) → S + V + rest" },
        { labelAr: "روابط فرعية ترسل الفعل للنهاية!", pattern: "omdat (لأن) · hoewel (رغم أن) · voordat · nadat · zodat · als → S + rest + V" },
        { labelAr: "قاعدة القلْب (Inversie)", pattern: "تبدأ الجملة بفرعية ← الفعل الرئيسي يتصدر الرئيسية فوراً قبل فاعلها!" },
      ],
      examples: [
        { target: "Ik bleef thuis, want ik was ziek. (= omdat ik ziek was.)", phonetic: "/wɑnt ɪk wɑs zik/", ar: "بقيتُ في البيت لأنني كنتُ مريضاً (لاحظ موقع was مع want مقابل omdat)." },
        { target: "Hoewel het regende, gingen we toch naar buiten.", phonetic: "/huˈwɛl ət ˈreːxəndə ˈxɪŋə(n) wə/", ar: "رغم أنها كانت تمطر، خرجنا رغم ذلك (الفعل gingen يسبق we!)." },
        { target: "Ik spaar geld zodat ik een fiets kan kopen.", phonetic: "/zoːˈdɑt ɪk ... kɑn ˈkoːpə/", ar: "أدخر المال لكي أستطيع شراء دراجة." },
      ],
      wrong: {
        wrong: "Omdat ik was moe, ik ging slapen.",
        right: "Omdat ik moe was, ging ik slapen.",
        whyAr: "في الشطر الفرعي مع omdat يذهب الفعل للآخر (moe was)، وفي الرئيسي يسبق الفعل الفاعل مباشرة (ging ik) التزاماً بـ V2.",
      },
      quiz: {
        promptAr: "ما الفرق النحوي بين الرابطتين السببيتين 'want' و 'omdat' في الهولندية؟",
        correct: "want تحافظ على الترتيب العادي (الفاعل ثم الفعل)، أما omdat فتدفع الفعل لنهاية الجملة الفرعية",
        distractors: ["want للماضي فقط و omdat للمستقبل", "omdat تأتي فقط في الأسئلة", "لا يوجد أي فرق في ترتيب الفعل"],
        explanationAr: "want أداة عطف رئيسية، بينما omdat أداة ربط فرعية تسبب قوس الفعل في النهاية.",
      },
    },
    wishesConditionals: {
      summaryAr: "الشرط غير الواقعي والتمني باستخدام zou/zouden أو الماضي الناقص، وصيغة الندم مع had + اسم المفعول، و tenzij (ما لم).",
      formulas: [
        { labelAr: "تمني الحاضر والشرط الخيالي", pattern: "Als ik meer tijd had, zou ik meer lezen. (أو Was ik maar rijk!)" },
        { labelAr: "الندم بالماضي التام", pattern: "Had ik maar geluisterd! / Als ik dat geweten had, had ik het niet gedaan." },
        { labelAr: "شرط ما لم", pattern: "tenzij (+ فعل للنهاية: tenzij het regent) · mits (بشرط أن)" },
      ],
      examples: [
        { target: "Was ik maar wat eerder vertrokken!", phonetic: "/wɑs ɪk maːr ... vərˈtrɔkə(n)/", ar: "يا ليتني غادرتُ أبكر قليلاً!" },
        { target: "We gaan morgen wandelen, tenzij het hard waait.", phonetic: "/tɛnˈzɛi ət hɑrt waːit/", ar: "سنذهب للمشي غداً، ما لم تهب رياح قوية." },
        { target: "Als jij me zou helpen, waren we sneller klaar.", phonetic: "/zɔu ˈhɛlpə/", ar: "لو كنتَ لتساعدني، لأنجزنا بشكل أسرع." },
      ],
      wrong: {
        wrong: "Als ik jou ben, zou ik het doen.",
        right: "Als ik jou was, zou ik het doen.",
        whyAr: "للفرض الخيالي نستخدم الماضي (was/had/wist) في شطر الشرط لا المضارع.",
      },
      quiz: {
        promptAr: "ما معنى أداة الشرط الهولندية 'tenzij'؟",
        correct: "ما لم / إلا إذا (unless)",
        distractors: ["بينما", "منذ ذلك الحين", "رغم أن"],
        explanationAr: "tenzij تفيد الاستثناء الشرطي (= tenware / behalve als) وتحيل الفعل لنهاية الجملة.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "انفصال الأفعال البادئية (Scheidbare werkwoorden مثل opbellen و meenemen) في الحاضر والماضي التام (ge- في الوسط!) والفرعية.",
      formulas: [
        { labelAr: "في الجملة الرئيسية والفرعية", pattern: "Ik bel je op. (ينفصل في الرئيسية) vs Ik denk dat ik je opbel. (يجتمعان معاً في الفرعية!)" },
        { labelAr: "اسم المفعول والمصدر بـ te", pattern: "opgebeld (ge في الوسط!) · om op te bellen (te في الوسط!)" },
        { labelAr: "المبني للمجهول بـ worden / zijn", pattern: "De deur wordt geopend (تُفتح الآن) vs De deur is geopend (فُتحت ومفتوحة)" },
      ],
      examples: [
        { target: "Vergeet niet je paspoort mee te nemen!", phonetic: "/ˈmeː tə ˈneːmə(n)/", ar: "لا تنسَ أن تأخذ جواز سفرك معك (تتوسط te الفعل المنفصل!)." },
        { target: "Hij heeft me gisteren meteen teruggebeld.", phonetic: "/təˈrʏxxəbɛlt/", ar: "عاود الاتصال بي فوراً أمس (تتوسط ge!)." },
        { target: "Ik hoop dat hij op tijd aankomt.", phonetic: "/ɑp tɛit ˈaːnkɔmt/", ar: "آمل أن يصل في الموعد (يجتمع aan + komt في الفرعية)." },
      ],
      wrong: {
        wrong: "Hij heeft geterugbeld en hij zei dat hij komt aan.",
        right: "Hij heeft teruggebeld (ترخيم عند التشديد؟ عفواً: teruggebeld!) و dat hij aankomt.",
        whyAr: "تقع ge بين السابقة والجذر (teruggebeld, opgestaan)، وفي الجمل الفرعية المبدوءة بـ dat يلتئم الجزآن في الآخر (aankomt).",
      },
      quiz: {
        promptAr: "أين توضع اللاحقة te مع الفعل المنفصل مثل 'afspreken' (يتواعد) في تركيب 'أريد أن أتواعد' أو 'om ...'؟",
        correct: "بين السابقة والفعل: af te spreken",
        distractors: ["قبل الكلمة كاملة: te afspreken", "في نهاية الفعل: afsprekente", "تُحذف te مع المنفصل"],
        explanationAr: "مع الأفعال المنفصلة (النبر على السابقة) تتوسط كل من ge- و te بين السابقة والجذر: afgesproken / af te spreken.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "قاعدة التصغير الهولندية المحورية (-je / -tje / -pje / -etje) وتحوّل جنس أي اسم مصغّر إلى المحايد (het) مع جمعه بـ -s.",
      formulas: [
        { labelAr: "التحول الإلزامي إلى het!", pattern: "de tafel → het tafeltje · de man → het mannetje (كل مصغّر يصبح het-woord دائماً!)" },
        { labelAr: "قواعد اللواحق الخمس", pattern: "عادي: -je (huisje) · صائت طويل/l,r,n: -tje (vrouwtje) · -m: -pje (boompje) · صائت قصير+سائل/أنفي: -etje (mannetje)" },
        { labelAr: "السوابق غير المنفصلة (بلا ge-)", pattern: "be-, er-, ge-, her-, ont-, ver- (في الماضي التام لا تأخذ ge-: ik heb betaald لا gebetaald!)" },
      ],
      examples: [
        { target: "Zullen we een kopje koffie drinken in het cafeetje?", phonetic: "/ən ˈkɔpjə ˈkɔfi/", ar: "هل نشرب فنجان قهوة صغيراً في المقهى اللطيف؟" },
        { target: "Hij heeft een klein boompje in zijn tuintje geplant.", phonetic: "/ən ˈboːmpjə/", ar: "زرع شجيرة صغيرة في حديقته الصغيرة." },
        { target: "Ik heb de rekening al betaald en het probleem vergeten.", phonetic: "/bəˈtaːlt/", ar: "دفعت الفاتورة بالفعل ونسيت المشكلة (بلا ge- قبل be- و ver-!)." },
      ],
      wrong: {
        wrong: "de huisje / het boomje / ik heb gebetaald",
        right: "het huisje / het boompje / ik heb betaald",
        whyAr: "جميع الأسماء المصغرة تأخذ أداة التعريف المحايدة het؛ وكلمات تنتهي بـ m بعد صائت طويل تأخذ -pje؛ وبادئة be- تمنع ge-.",
      },
      quiz: {
        promptAr: "ما أداة التعريف الخاصة بالاسم المصغر 'meisje' (فتاة، من meid) أو 'tafeltje' (طاولة صغيرة)؟",
        correct: "het (للمحايد دائماً مهما كان أصل الكلمة)",
        distractors: ["de (للمذكر والمؤنث)", "het للمفرد فقط و een محظورة", "يحتفظ بأداة الاسم الأصلي"],
        explanationAr: "قاعدة ذهبية في الهولندية: كل اسم ينتهي بلاحقة التصغير (-je/-tje) يتحول جنسه حتماً إلى het.",
      },
    },
    punctuationMechanics: {
      summaryAr: "ضوابط التهجئة الهولندية المزدوجة (فتح وقفل المقاطع: a مقابل aa و k مقابل kk) وقواعد الفاصلة العلوية 's في الجمع والمفرد.",
      formulas: [
        { labelAr: "الهندسة الصوتية للكتابة الهولندية!", pattern: "مقطع مفتوح = صائت طويل بحرف واحد (manen، lopen، bomen) | مقطع مغلق = مضاعفة الصائت (maan، loop) أو الساكن (mannen، kippen)!" },
        { labelAr: "لغز T/D و F/V و S/Z (قاعـدة 't kofschip)", pattern: "في نهايات الجمع والماضي: huis → huizen · brief → brieven (f/s بين صائتين تتلين v/z)" },
        { labelAr: "الجمع بـ 's مقابل s", pattern: "auto's · foto's · baby's (الجمع بعد صائت a, i, o, u, y يأخذ فاصلة علوية 's لحفظ المد!)" },
      ],
      examples: [
        { target: "We hebben mooie foto's van de huizen en bomen gemaakt.", phonetic: "/ˈfoːtoːs ... ˈhœyzə/", ar: "التقطنا صوراً جميلة للمنازل والأشجار (تمديد o بـ 's، وتليين s←z في huizen!)." },
        { target: "Eén maan aan de hemel, en vele mannen op het plein.", phonetic: "/maːn ... ˈmɑnə(n)/", ar: "قمر واحد في السماء، ورجال كثيرون في الساحة (man→mannen، maan→manen)." },
        { target: "'s Morgens drink ik twee koppen thee.", phonetic: "/smɔrxəns/", ar: "في الصباح أشرب كوبين من الشاي ('s تبقى صغيرة في أول الجملة وتفخّم الكلمة التالية: 's Morgens!)." },
      ],
      wrong: {
        wrong: "twee fotos / twee boomen / ik heb gewerked",
        right: "twee foto's / twee bomen / ik heb gewerkt",
        whyAr: "الصائت الطويل في مقطع مفتوح (bo-men) لا يكرر o بل يكفي حرف واحد؛ و k من 't kofschip تأخذ -t لا -d؛ والجمع بعد o يأخذ 's.",
      },
      quiz: {
        promptAr: "لماذا تُكتب كلمة 'bomen' (أشجار) بحرف o واحد رغم أن مفردها 'boom' يكتب بـ oo؟",
        correct: "لأن المقطع الأول (bo-men) مفتوح ينتهي بالصائت، فيُنطق طويلاً تلقائياً بحرف واحد",
        distractors: ["لأن الصائت يصبح قصيراً في الجمع", "لأنها كلمة شاذة مستثناة", "لحذف حرف o عند وجود m"],
        explanationAr: "الاقتصاد الكتابي الهولندي: صائت واحد في مقطع مفتوح (lo-pen, ma-ken, bo-men) يكفي للدلالة على الطول.",
      },
    },
  },
  {
    lang: "sv",
    nameAr: "السويدية",
    pronounMatrix: {
      summaryAr: "الضمائر السويدية ومطابقة الانعكاس الفريد للغائب: sin / sitt / sina مقابل hans / hennes / deras!",
      formulas: [
        { labelAr: "الفرق القاتل: sin/sitt/sina vs hans/hennes", pattern: "Han älskar sin fru. (زوجته هو!) vs Han älskar hans fru. (زوجة رجل آخر!)" },
        { labelAr: "ضمائر الفاعل والمفعول", pattern: "jag/mig · du/dig · han/honom · hon/henne · den/det · vi/oss · ni/er · de/dem" },
        { labelAr: "ضمير العموم والنكرة", pattern: "man / en / ens (المرء) · någon / något / några · ingen / inget / inga" },
      ],
      examples: [
        { target: "Hon tog sin egen väska och gick till sitt kontor.", phonetic: "/hʊn tuːɡ sɪn ˈeːɡɛn ˈvɛska/", ar: "أخذت حقيبتها (الخاصة بها) وذهبت إلى مكتبها (مكتبها هي: sitt مع ett)." },
        { target: "Erik ringde sin bror, inte hans bror.", phonetic: "/ˈeːrɪk ˈrɪŋdɛ sɪn bruːr/", ar: "اتصل إريك بأخيه هو، لا بأخ رجل آخر." },
        { target: "Jag känner ingen här ännu.", phonetic: "/jɑːɡ ˈɕɛnːɛr ˈɪŋːɛn/", ar: "لا أعرف أحداً هنا بعد." },
      ],
      wrong: {
        wrong: "Sara gillar hennes hund (تقصد كلبها هي) / Vi måste tänka på deras (تقصد أنفسنا).",
        right: "Sara gillar sin hund. / Vi måste tänka på oss själva.",
        whyAr: "عندما يملك فاعلُ الغائب (han/hon/de) الشيء في المفعول يجب استخدام sin (en), sitt (ett), sina (جمع)، لا hans/hennes/deras!",
      },
      quiz: {
        promptAr: "ماذا تعني جملة: 'Johan kör hans bil till jobbet'؟",
        correct: "يقود يوهان سيارة رجل آخر (ليس سيارته هو) إلى العمل",
        distractors: ["يقود يوهان سيارته الخاصة", "يبيع يوهان سيارته", "يوهان ليس لديه رخصة"],
        explanationAr: "استخدام hans بدلاً من sin يشير إلى مالك خارج الفاعل جوهرياً في السويدية واللغات الإسكندنافية.",
      },
    },
    questionMatrix: {
      summaryAr: "السؤال السويدي بقاعدة V2 (تقديم الفعل)، وأداة النكرة السؤالية vilken/vilket/vilka، وسؤال التذييل القلبي.",
      formulas: [
        { labelAr: "قلب الفعل والسؤال", pattern: "Bor du i Stockholm? · Varför kom du inte? (لاحظ موقع inte بعد الفاعل مباشرة!)" },
        { labelAr: "أيّ / ما نوع (مطابقة الجنس)", pattern: "vilken (en) · vilket (ett) · vilka (جمع) · vad för (slags)" },
        { labelAr: "التذييل العام", pattern: "..., eller hur? (أليس كذلك؟) · ..., visst?" },
      ],
      examples: [
        { target: "Vilket hus är äldst i den här staden?", phonetic: "/ˈvɪlːkɛt hʉːs/", ar: "أيّ منزل هو الأقدم في هذه المدينة؟ (ett hus ← vilket)." },
        { target: "Vad heter du i efternamn?", phonetic: "/vɑː ˈheːtɛr dʉː/", ar: "ما هو اسم عائلتك؟" },
        { target: "Det blir regn i morgon, eller hur?", phonetic: "/ɛlːɛr hʉːr/", ar: "سيمطر الجو غداً، أليس كذلك؟" },
      ],
      wrong: {
        wrong: "Varför du inte kom i går? / Vilken hus bor du i?",
        right: "Varför kom du inte i går? / Vilket hus bor du i?",
        whyAr: "الفعل يتلو أداة الاستفهام وجوباً (V2)، و hus محايدة (ett) فتأخذ vilket لا vilken.",
      },
      quiz: {
        promptAr: "اختر الترتيب السويدي السليم للسؤال: 'لماذا لم تأكل؟':",
        correct: "Varför åt du inte?",
        distractors: ["Varför du åt inte?", "Varför inte åt du?", "Åt varför du inte?"],
        explanationAr: "في السؤال المباشر يأتي الفعل في المرتبة الثانية بعد أداة الاستفهام ثم الفاعل ثم النفي inte.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "الفروق السويدية الدقيقة لحروف المكان والزمان: i vs på، و om (بعد وقت مستقبلي) vs för... sedan (قبل وقت مضى)، و till vs hos.",
      formulas: [
        { labelAr: "اختيار i مقابل på", pattern: "i (مدن، دول، داخل غرفة/ماء) vs på (جزر، شوارع، عمل، جامعة، طاولة، محطة)" },
        { labelAr: "المستقبل مقابل الماضي والمدة", pattern: "om en vecka (بعد أسبوع من الآن) · för en vecka sedan (قبل أسبوع) · i en vecka (لمدة أسبوع)" },
        { labelAr: "الأشخاص: till vs hos", pattern: "gå till läkaren (حركة نحو) vs vara hos läkaren (الوجود عند)" },
      ],
      examples: [
        { target: "Jag flyttade hit för tre år sedan och åker hem om två dagar.", phonetic: "/fœr treː oːr ˈseːdan/", ar: "انتقلتُ إلى هنا قبل ثلاث سنوات وسأسافر للبيت بعد يومين." },
        { target: "Han jobbar på sjukhuset men bor i Göteborg.", phonetic: "/poː ˈɧʉːkhʉːsɛt/", ar: "يعمل في المستشفى لكنه يعيش في يوتوبوري." },
        { target: "Jag är hos min syster nu.", phonetic: "/huːs mɪn ˈsʏsːtɛr/", ar: "أنا عند أختي الآن (ثبات عند شخص = hos)." },
      ],
      wrong: {
        wrong: "Jag reser efter två dagar och är i skolan/på kontoret — صحيح، ولكن خطأ: Jag var till doktorn.",
        right: "Jag reser om två dagar och jag var hos doktorn.",
        whyAr: "للمستقبل بمعنى 'بعد X وقت' نستخدم om لا efter؛ ومع الأشخاص عند الثبات نستخدم hos.",
      },
      quiz: {
        promptAr: "ماذا تعني جملة 'Mötet börjar om tio minuter'؟",
        correct: "يبدأ الاجتماع بعد عشر دقائق (من الآن)",
        distractors: ["بدأ الاجتماع قبل عشر دقائق", "استمر الاجتماع لمدة عشر دقائق", "أُلغي الاجتماع"],
        explanationAr: "om + مدة زمنية تشير إلى لحظة مستقبلية من الحاضر؛ بينما för ... sedan تشير للماضي.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "إعراب الصفة السويدية بين النكرة والمعرفة (اللاحقة -t للمحايد و -a للجمع والتعريف!) والتحديد المزدوج المميز للسويدية (den röda bilen).",
      formulas: [
        { labelAr: "التصريف النكرة للصفة", pattern: "en stor bil · ett stort hus (-t للمحايد!) · stora hus/bilar (-a للجمع!)" },
        { labelAr: "التعريف المزدوج الفريد!", pattern: "den stora bilen · det stora huset · de stora husen (أداة قبل + لاحقة على الصفة -a + لاحقة التعريف على الاسم!)" },
        { labelAr: "تحويل الصفة إلى ظرف", pattern: "بإلحاق -t بها: snabb → snabbt (بسرعة) · lugn → lugnt (بهدوء)" },
      ],
      examples: [
        { target: "Den nya gula jackan hänger i det stora skåpet.", phonetic: "/dɛn ˈnyːa ˈɡʉːla ˈjakːan/", ar: "السترة الصفراء الجديدة معلّقة في الخزانة الكبيرة (التعريف المزدوج الكامل!)." },
        { target: "Det är ett mycket intressant och gammalt slott.", phonetic: "/ˈɡamːalt slɔtː/", ar: "إنه قصر قديم ومثير جداً للاهتمام." },
        { target: "Tåget gick snabbt och tyst genom skogen.", phonetic: "/snapt ɔ tʏst/", ar: "سار القطار بسرعة وهدوء عبر الغابة." },
      ],
      wrong: {
        wrong: "den nya bil / stor huset / en nytt bil",
        right: "den nya bilen / det stora huset / en ny bil",
        whyAr: "في المعرفة السويدية تلتقي الثلاثة معاً: den/det + الصفة بـ -a + الاسم بلاحقته التعريفية (-en/-et).",
      },
      quiz: {
        promptAr: "اختر الصيغة السويدية السليمة لعبارة 'الكتاب الأحمر (معرفة — كتاب = en bok، أحمر = röd)':",
        correct: "den röda boken",
        distractors: ["den röd bok", "det röda boket", "röda boken (بلا den؛ مسموح فقط مع الأعلام والاتجاهات كاستثناء)"],
        explanationAr: "التعريف القياسي للاسم الموصوف يتكون من: den/det/de + الصفة بـ -a + الاسم بلاحقته التعريفية (-en/-et/-na).",
      },
    },
    aspectPastHabits: {
      summaryAr: "الاستمرارية في السويدية بـ håller på att و sitter/står och، وعادة الماضي بـ brukade + مصدر، والمشروع القريب بـ ska / tänker / kommer att.",
      formulas: [
        { labelAr: "العادة المعتادة", pattern: "brukar + Infinitiv (عادة حاضرة) · brukade + Infinitiv (اعتاد بالماضي)" },
        { labelAr: "الحاضر المستمر", pattern: "håller på att + V / sitter och + Vمصرف (يجلس ويفعل الآن!)" },
        { labelAr: "التنبؤ المستقبلي vs النية", pattern: "kommer att + V (توقع طبيعي لا نية) vs ska + V (نية/قرار شخصي/وعد)" },
      ],
      examples: [
        { target: "På somrarna brukade vi bada varje morgon.", phonetic: "/ˈbrʉːkadɛ viː ˈbɑːda/", ar: "في فصول الصيف كنا نعتاد السباحة كل صباح." },
        { target: "Han sitter och läser morgontidningen just nu.", phonetic: "/ˈsɪtːɛr ɔ ˈlɛːsɛr/", ar: "إنه يجلس يقرأ جريدة الصباح الآن (ربط الفعلين بـ och بنفس الزمن!)." },
        { target: "Det kommer att snöa i natt, tror meteorologen.", phonetic: "/ˈkɔmːɛr at ˈsnøːa/", ar: "ستثلج الليلة، كما يتوقع الراصد الجوي (توقع بـ kommer att)." },
      ],
      wrong: {
        wrong: "Det ska regna i morgon (بقصد تنبؤ جوي بلا إرادة) / Jag håller på läsa.",
        right: "Det kommer att regna i morgon. / Jag håller på att läsa.",
        whyAr: "الطقس والتوقعات الخارجة عن إرادة الفاعل تأخذ kommer att لا ska؛ و håller på تتطلب att قبل المصدر.",
      },
      quiz: {
        promptAr: "أي فعل مساعد يعبر عن العادة المتكررة في الحاضر والماضي مثل 'اعتدتُ أن أسافر بالقطار'؟",
        correct: "brukar / brukade (+ Infinitiv)",
        distractors: ["kommer att", "får lov att", "råkar"],
        explanationAr: "الفعل bruka يُستخدم حصرياً في السويدية للتعبير عن العادات المنتظمة (Jag brukar dricka te).",
      },
    },
    quantifiersAgreement: {
      summaryAr: "أحكام المعدود وغير المعدود (mycket vs många، lite vs få)، ونظام جمع الأسماء في السويدية في التصريفات الخمسة، والضمائر اللازمة للمحايد.",
      formulas: [
        { labelAr: "مقابل الكثرة والقلة", pattern: "mycket / lite (غير معدود: kaffe, tid) vs många / få (معدود جمع: böcker, vänner)" },
        { labelAr: "النهايات الخمس للجمع النكرة", pattern: "-or (مؤنث -a: flicka→flickor) · -ar (bilar) · -er (katter/länder) · -n (äpplen) · بلا نهاية (ett-كلمات ساكنة: hus→hus!)" },
        { labelAr: "الاسم التعريفي للمحايد بلا نهاية", pattern: "ett barn → barn (جمع نكرة) → barnen (الأطفال معرفة بـ -en!)" },
      ],
      examples: [
        { target: "Det finns många parker men väldigt lite tid i dag.", phonetic: "/ˈmɔŋːa ˈparkɛr/", ar: "يوجد حدائق كثيرة ولكن وقت قليل جداً اليوم." },
        { target: "Barnen leker med sina nya äpplen och böcker.", phonetic: "/ˈbɑːrnɛn ˈleːkɛr/", ar: "الأطفال يلعبون بتفاحاتهم وكتبهم الجديدة." },
        { target: "Få personer visste att tåget var inställt.", phonetic: "/foː pɛˈʂuːnɛr/", ar: "قليل من الأشخاص علموا بإلغاء القطار." },
      ],
      wrong: {
        wrong: "Jag har mycket vänner och dricker många mjölk.",
        right: "Jag har många vänner och dricker mycket mjölk.",
        whyAr: "många/få للجمع المعدود و mycket/lite للكمية غير المعدودة.",
      },
      quiz: {
        promptAr: "ما الصيغة السليمة لمعنى 'قليل من الأصدقاء' و 'قليل من القهوة' في السويدية؟",
        correct: "få vänner · lite kaffe",
        distractors: ["lite vänner · få kaffe", "mycket vänner · många kaffe", "få vänner · få kaffe"],
        explanationAr: "الأسماء المعدودة تأخذ få، وغير المعدودة تأخذ lite.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "الأفعال المركبة الجسيمية السويدية (Partikelverb: نبر صوتي على الحرف الملحق لا على الفعل!) وتأثيرها الحاسم على المعنى والترتيب.",
      formulas: [
        { labelAr: "قاعـدة النبر الحاسمة!", pattern: "التشديد الصوتي يقع دائماً على الجسيم لا الفعل: tycka OM (يحب) · stänga AV (يطفئ) · gå PÅ" },
        { labelAr: "التفريق عبر النبر!", pattern: "gå IN (يدخل بالجسيم) vs GÅ in (يدل على طريقة المشي!) · hälsa PÅ (يزور شخصاً) vs HÄLSA på (يلقي تحية!)" },
        { labelAr: "موقع الضمير مع الجسيم", pattern: "يتبع الجسيمُ الفعلَ مباشرةً قبل الضمير والمفعول: Jag slog på den. (عكس الإنجليزية!)" },
      ],
      examples: [
        { target: "Vi ska hälsa på vår mormor på söndag.", phonetic: "/ˈhɛlsa ˈpoː/", ar: "سنزور جدتنا يوم الأحد (النبر على på = يزور!)." },
        { target: "Glöm inte att stänga av lampan innan du går.", phonetic: "/ˈstɛŋːa ˈɑːv ˈlampan/", ar: "لا تنسَ إطفاء المصباح قبل أن تغادر (lampan تأتي بعد av!)." },
        { target: "Han tycker mycket om svensk natur.", phonetic: "/ˈtʏkːɛr ˈɔmː/", ar: "إنه يحب الطبيعة السويدية كثيراً." },
      ],
      wrong: {
        wrong: "Stäng lampan av! / Jag slår den på.",
        right: "Stäng av lampan! / Jag slår på den.",
        whyAr: "عكس الإنجليزية والألمانية، لا ينفصل الجسيم أبداً عن الفعل بسبب الضمير المفعول في السويدية؛ بل يبقى مباشرة بعد الفعل (slår på den).",
      },
      quiz: {
        promptAr: "أين يقع ضمير المفعول 'den' مع الفعل الجسيمي 'stänga av' (يطفئ) في السويدية؟",
        correct: "بعد الجسيم مباشرةً: Stäng av den!",
        distractors: ["بين الفعل والجسيم: Stäng den av!", "قبل الفعل: Den stäng av!", "تُحذف av مع الضمير"],
        explanationAr: "تلتزم السويدية بإبقاء الفعل والبارتكل (stäng av) متجاورين متبوعين بالمفعول اسماً كان أو ضميراً.",
      },
    },
    adverbialClauses: {
      summaryAr: "القاعدة الذهبية للـ BIFF-regeln في الجمل الفرعية: انتقال inte و alltid و aldrig لـ قبل الفعل المصرف مباشرة داخل Bisats!",
      formulas: [
        { labelAr: "قاعـدة BIFF الأيقونية!", pattern: "I Bisats kommer Inte Före Första verbet: Om du INTE kommer... / Därför att han ALDRIG ringer..." },
        { labelAr: "أشهر روابط الجملة الفرعية", pattern: "att · om · när · därför att · fastän / trots att (رغم أن) · innan · så att" },
        { labelAr: "المقارنة بالرئيسية", pattern: "رئيسية: Han kommer INTE i dag. ↔ فرعية: Jag vet att han INTE kommer i dag." },
      ],
      examples: [
        { target: "Jag vet att hon inte kan komma i kväll.", phonetic: "/at hʊn ˈɪntɛ kan/", ar: "أعلم أنها لا تستطيع المجيء الليلة (inte قبل kan وجوباً!)." },
        { target: "Trots att vädret var dåligt, gick vi ut ändå.", phonetic: "/trɔts at/", ar: "على الرغم من سوء الطقس، خرجنا رغم ذلك." },
        { target: "Eftersom tåget aldrig kom, tog vi bussen.", phonetic: "/ˈɛftɛʂɔm ˈtoːɡɛt ˈaldrɪɡ kɔm/", ar: "بما أن القطار لم يأتِ قط، أخذنا الحافلة (aldrig قبل kom!)." },
      ],
      wrong: {
        wrong: "Hon sa att hon kommer inte i morgon.",
        right: "Hon sa att hon inte kommer i morgon.",
        whyAr: "داخل الجمل الفرعية المبدوءة بـ att/som/när/om/eftersom تسبق الظروفُ الجملية (inte, alltid, ofta, kanske) الفعلَ المصرف مباشرة (BIFF).",
      },
      quiz: {
        promptAr: "أي جملة تطبق قاعدة BIFF السويدية داخل الجملة الفرعية؟",
        correct: "Han sa att han ofta läser svenska tidningar.",
        distractors: ["Han sa att han läser ofta svenska tidningar.", "Han ofta läser svenska tidningar.", "Att han läser aldrig svenska tidningar."],
        explanationAr: "الظرف ofta يسبق الفعل läser داخل الجملة الفرعية المبدوءة بـ att.",
      },
    },
    wishesConditionals: {
      summaryAr: "صيغة الأمل والتمني (Önskesats: Om jag ändå hade...) واستخدام الماضي الشرطي بـ skulle + مصدر وبناء الندم بـ skulle ha + Supinum.",
      formulas: [
        { labelAr: "التمني في السويدية", pattern: "Om jag bara vore rik! · Tänk om det vore sant! (صيغة الماضي الافتراضي التقليدية vore من vara!)" },
        { labelAr: "ندم الماضي", pattern: "skulle ha + Supinum (Jag skulle ha stannat hemma كان ينبغي أن أبقى)" },
        { labelAr: "الأمل التقريري", pattern: "Jag önskar att... · Hoppas att..." },
      ],
      examples: [
        { target: "Om jag bara hade mer tid, skulle jag lära mig spela piano.", phonetic: "/ɔm jɑːɡ ˈbɑːra ˈhadːɛ/", ar: "لو كان لدي وقت أكثر فقط، لتعلمت العزف على البيانو." },
        { target: "Det vore trevligt om du kunde följa med.", phonetic: "/deː ˈvuːrɛ ˈtreːvlɪt/", ar: "سيكون من اللطيف لو تمكنتَ من مرافقتنا (استعمال vore المهذب!)." },
        { target: "Jag borde ha tagit med ett paraply i morse.", phonetic: "/ˈbuːɖɛ hɑː ˈtɑːɡɪt/", ar: "كان ينبغي لي أن آخذ مظلة هذا الصباح." },
      ],
      wrong: {
        wrong: "Om jag har vingar nu, ska jag flyga.",
        right: "Om jag hade vingar, skulle jag flyga.",
        whyAr: "الفرض التخيلي يوجب الماضي (hade) مع skulle + Infinitiv.",
      },
      quiz: {
        promptAr: "ما صيغة الفعل 'vara' (يكون) الفصيحة المهذبة في التمني والفرض مثل 'سيكون رائعاً لو...'؟",
        correct: "vore (Det vore fantastiskt!)",
        distractors: ["varit", "är", "blir"],
        explanationAr: "تُعد vore صيغة التمني الشرطية الحية الباقية من الفعل vara في السويدية المعاصرة.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "إسقاط المساعد ha في الجملة الفرعية (ha-strykning)، وأسلوب المجهول بـ -s مقابل bli، والتركيز المنقسم بـ Det är... som.",
      formulas: [
        { labelAr: "حذف ha الفصيح في الفرعية", pattern: "När jag (hade) ätit, gick jag ut. · Boken som jag (har) läst..." },
        { labelAr: "المجهول السويدي بـ -s مقابل bli", pattern: "-s للروتين والقوانين واللافتات (Affären öppnas kl 9) vs bli للتغير المفاجئ (Han blev sjuk/vald)" },
        { labelAr: "صيغة الأفعال الشبيهة بالمجهول (Deponens)", pattern: "finnas (يوجد) · hoppas (يأمل) · lyckas (ينجح) · minnas (يتذكر) — آخرها -s ومعناها مبني للمعلوم!" },
      ],
      examples: [
        { target: "Jag lyckades lösa problemet innan mötet började.", phonetic: "/ˈlʏkːadɛs ˈløːsa/", ar: "نجحتُ في حل المشكلة قبل بدء الاجتماع (lyckas فعل Deponens!)." },
        { target: "Det var min syster som vann priset i går.", phonetic: "/deː vɑːr mɪn ˈsʏsːtɛr sɔm/", ar: "كانت أختي هي التي فازت بالجائزة أمس." },
        { target: "Dörren öppnas automatiskt när man kommer nära.", phonetic: "/ˈdœrːɛn ˈœpːnas/", ar: "يُفتح الباب تلقائياً عند الاقتراب منه." },
      ],
      wrong: {
        wrong: "Jag hoppar att allt går bra. (بإسقاط -s من hoppas) / Vem som vann?",
        right: "Jag hoppas att allt går bra. / Vem vann?",
        whyAr: "الفعل hoppas (يأمل) ينتهي دائماً بـ -s حتى في المعنى المعلوم، لأن hoppa تعني 'يقفز'؛ وفي السؤال عن الفاعل نستخدم som في التوكيد أو نحذفه.",
      },
      quiz: {
        promptAr: "ما تصنيف أفعال مثل 'finnas' و 'trivas' و 'hoppas' التي تنتهي دائماً بـ -s رغم أن معناها فاعلي طبيعي؟",
        correct: "أفعال Deponens — شكلها يشبه المجهول (-s) ومعناها مبني للمعلوم",
        distractors: ["مبني للمجهول فقط", "أفعال ماضية شاذة", "صفات مشتقة من أسماء"],
        explanationAr: "أفعال Deponens تحتفظ باللاحقة -s في جميع أزمنتها (من الماضي للأمر) مع كونها مبنية للمعلوم.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "أصول النحت والتركيب في السويدية (Sammansatta ord: كلمة متصلة واحدة بلا مسافة أو شرطة!) وإضافة حرف الربط -s بين جزأين.",
      formulas: [
        { labelAr: "قاعدة التركيب المتصل", pattern: "الموصوف + الموصّف = كلمة واحدة: sjuk + hus = sjukhus · sommar + lov = sommarlov (يحدد آخر جزء جنس الكلمة!)" },
        { labelAr: "متى يُضاف حرف الوصل -s- (Foge-s)؟", pattern: "عند تركيب اسم مركب أصلاً مع كلمة ثالثة: fotboll + match → fotbollsmatch · barn + bok → barnbok (بلا s)" },
        { labelAr: "سوابق الأفعال المتضادة", pattern: "o- (نفي: omöjlig، lycklig→olycklig) · miss- (سوء: missförstå) · åter- (إعادة: återvända)" },
      ],
      examples: [
        { target: "Vi ska titta på en spännande fotbollsmatch i kväll.", phonetic: "/ˈfuːtbɔlsˌmatʃ/", ar: "سنشاهد مباراة كرة قدم مثيرة الليلة (كلمة واحدة بحرف الوصل s!)." },
        { target: "Det var tyvärr ett oavsiktligt missförstånd.", phonetic: "/uːˈɑːvsɪktlɪkt ˈmɪsːfœˌʂtɔnd/", ar: "كان للأسف سوء فهم غير مقصود." },
        { target: "Min nya mobiltelefon har ett väldigt bra batteri.", phonetic: "/mʊˈbiːltɛlɛˌfoːn/", ar: "هاتفي المحمول الجديد لديه بطارية جيدة جداً." },
      ],
      wrong: {
        wrong: "en kaffe kopp / en barn bok (كتابة الأسماء المركبة منفصلة - särskrivning!)",
        right: "en kaffekopp / en barnbok",
        whyAr: "فصل الكلمات المركبة بالمسافات (särskrivning) من أكبر أخطاء السويدية وأحياناً يغير المعنى تماماً (en brun hårig tjej vs en brunhårig tjej!).",
      },
      quiz: {
        promptAr: "أي صيغة هي الكتابة السويدية القياسية لعبارة 'تقرير طوارئ' أو 'معجم سويدي' بالتركيب المتصل؟",
        correct: "كلمة واحدة متصلة (أو بحرف وصل -s- عند الحاجة): ordbok · arbetsplats",
        distractors: ["كلمتان منفصلتان بمسافة دوماً", "الاسم الأول جمع والثاني مفرد منفصل", "ربطهما دائماً بواصلة -"],
        explanationAr: "تُلصق الكلمات المركبة في السويدية في كلمة واحدة يحدد الجزء الأخير منها جنسها (ord+bok → en ordbok).",
      },
    },
    punctuationMechanics: {
      summaryAr: "الترقيم والإملاء السويدي: حذف الأقواس عند الأجناس والجنسيات والشهور (أحرف صغيرة!)، واستخدام نقطتي الفرز والتبسيط من الإنجليزية.",
      formulas: [
        { labelAr: "حروف صغيرة إلزامية!", pattern: "أيام الأسبوع (måndag)، الشهور (juli)، اللغات (svenska)، والجنسيات (en svensk) تُكتب بحرف صغير دوماً!" },
        { labelAr: "الفاصلة البسيطة و colon", pattern: "لا نضع فاصلة أكسفورد قبل och · نضع : قبل الأرقام/التكملة المباشرة (100:e للترتيب، 10:30 للساعات)" },
        { labelAr: "شخصية ä/ö و å + تفادي مضاعفة م المكررة", pattern: "لا تأتي ثلاثة صوامت مكررة أبداً: glass + strut → glasstrut · sommar + morgon → sommarmorgon (لا مزدوجة m في النهاية: rum، hem!)." },
      ],
      examples: [
        { target: "På fredag åker den svenska gruppen till Malmö kl. 10:30.", phonetic: "/poː ˈfreːdaɡ/", ar: "يوم الجمعة تسافر المجموعة السويدية إلى مالمو الساعة ١٠:٣٠ (صغير في fredag و svenska!)." },
        { target: "Hon läser svenska, engelska och arabiska.", phonetic: "/ˈsvɛnska ˈɛŋːɛlska/", ar: "تقرأ السويدية والإنجليزية والعربية (بلا حرف كبير ولا فاصلة قبل och)." },
        { target: "Vi köpte ett nytt nummer i ett trevligt rum.", phonetic: "/ˈnʏtː ˈnɵmːɛr ... rɵmː/", ar: "اشترينا عدداً جديداً في غرفة لطيفة (twee m في nummer ولكن m واحدة فقط في آخر كلمة rum!)." },
      ],
      wrong: {
        wrong: "På Måndag ska jag läsa Svenska i ett nytt rumm.",
        right: "På måndag ska jag läsa svenska i ett nytt rum.",
        whyAr: "تكتب måndag و svenska بحرف صغير، ولا تنتهي الكلمة السويدية بحرف m مضعّف في آخرها (rum, hem, program بـ m واحدة!).",
      },
      quiz: {
        promptAr: "أي قاعدة إملائية صحيحة في كتابة حرف 'm' في الكلمات السويدية القصيرة؟",
        correct: "تُكتب m مفردة في آخر الكلمة (مثل rum, hem, kom) ولكن تُضاعَف عند إضافة لاحقة صائتية (rummet, hemma, komma)",
        distractors: ["تُضاعف mm في آخر كل كلمة قصيرة", "تُكتب m مفردة دائماً حتى في الوسط", "تُبدل إلى n في النهاية"],
        explanationAr: "تمنع السويدية نهايات mm و nn بعد بعض الصوائت إلا وسط الكلمة: rum ↔ rummet.",
      },
    },
  },
  {
    lang: "da",
    nameAr: "الدنماركية",
    pronounMatrix: {
      summaryAr: "الضمائر الدنماركية وتفريق sin/sit/sine (العودة على فاعل الغائب المفرد فقط!) مقابل deres للجمع في المعيارية!",
      formulas: [
        { labelAr: "ملاحظة فائقة الأهمية في الدنماركية!", pattern: "sin/sit/sine يعود فقط على فاعل مفرد (han/hun) ولا يعود على الجمع (de)! مع الجمع نستخدم deres دوماً!" },
        { labelAr: "الفاعل مقابل المفعول", pattern: "jeg/mig · du/dig · han/ham · hon/hende · vi/os · I/jer (بحرف كبير I!) · de/dem" },
        { labelAr: "الضمير غير الشخصي", pattern: "man (الفاعل) · en (المفعول) · ens (الملكية)" },
      ],
      examples: [
        { target: "Hun elsker sin hund, men de elsker deres hunde.", phonetic: "/hun ˈɛlskɐ siːn hun/", ar: "هي تحب كلبها (مفرد ← sin)، لكنهم يحبون كلابهم (جمع ← deres لا sine!)." },
        { target: "Kan I hjælpe os med at bære kasserne?", phonetic: "/kæn iː ˈjɛlbə ʌs/", ar: "هل يمكنكم (I بحرف كبير) مساعدتنا في حمل الصناديق؟" },
        { target: "Man skal altid passe på sine egne ting.", phonetic: "/mæn sɡæl ˈɑlˌtiðˀ/", ar: "يجب على المرء دائماً الانتباه لأغراضه." },
      ],
      wrong: {
        wrong: "Børnene leger med sine bolde. / Kan i komme?",
        right: "Børnene leger med deres bolde. / Kan I komme?",
        whyAr: "على عكس السويدية والنرويجية، تمنع الدنماركية المعيارية sin/sine مع الفاعل الجمع وتستخدم deres فقط؛ والضمير I (أنتم) يُكتب كبيراً دوماً.",
      },
      quiz: {
        promptAr: "اختر الضمير الدنماركي السليم لعبارة 'الطلاب قرؤوا كتبهم (bøger)':",
        correct: "Eleverne læste deres bøger.",
        distractors: ["Eleverne læste sine bøger.", "Eleverne læste sits bøger.", "Eleverne læste hendes bøger."],
        explanationAr: "عندما يكون الفاعل جمعاً (Eleverne / de) تستخدم الدنماركية المعيارية deres بدلاً من sine.",
      },
    },
    questionMatrix: {
      summaryAr: "الأسئلة الدنماركية بقاعدة V2، والتمييز بين hvilken/hvilket/hvilke و hvem/hvis، وصيغ الرد (Jo للبلى بعد النفي!).",
      formulas: [
        { labelAr: "الرد على النفي بـ Jo!", pattern: "Kommer du ikke? — Jo, det gør jeg! (نعم بلى!) · Har du en pen? — Ja." },
        { labelAr: "توزيع أدوات الاستفهام", pattern: "Hvem (مَن) · Hvad (ماذا) · Hvor (أين/كم) · Hvornår (متى) · Hvorfor (لماذا) · Hvis (لمَن ملكاً)" },
        { labelAr: "تأكيد التذييل", pattern: "Det er godt, ikke? / ikke også?" },
      ],
      examples: [
        { target: "Kan du ikke lide kaffe? — Jo, jeg elsker kaffe!", phonetic: "/joː jɑ ˈɛlskɐ ˈkafə/", ar: "ألا تحب القهوة؟ — بلى، أعشق القهوة!" },
        { target: "Hvis jakke hænger der på stolen?", phonetic: "/ves ˈjɑɡə/", ar: "سترة من المعلقة هناك على الكرسي؟" },
        { target: "Hvornår skal vi mødes i morgen?", phonetic: "/vɒˈnɒːˀ sɡæl viː/", ar: "متى سنلتقي غداً؟" },
      ],
      wrong: {
        wrong: "Taler du ikke dansk? — Ja, jeg taler dansk. / Hvordan siger du? (بمعنى: ماذا قلت؟)",
        right: "Taler du ikke dansk? — Jo, jeg taler dansk. / Hvad siger du?",
        whyAr: "نقض سؤال منفي يقتضي كلمة Jo وجوباً بدل Ja؛ و 'ماذا قلت' تُقال Hvad أو Undskyld, hvad?",
      },
      quiz: {
        promptAr: "ما الجواب الصحيح بـ 'بلى' عندما يُطرح عليك سؤال منفي: 'Bor du ikke i Aarhus?'؟",
        correct: "Jo, det gør jeg.",
        distractors: ["Ja, det gør jeg.", "Nej, det gør jeg.", "Ikke, det gør jeg."],
        explanationAr: "في الدنماركية والنرويجية والسويدية، تجيب على سؤال منفي بالإيجاب بكلمة Jo (النسخة الإيجابية المضادة للنفي).",
      },
    },
    prepositionsMatrix: {
      summaryAr: "الفرق بين på و i للأماكن والأوقات الدنماركية، والحركة بـ ind i / ud af / op på، والوقت بـ om vs for... siden.",
      formulas: [
        { labelAr: "الاستقرار مقابل الحركة المكانية!", pattern: "الثبات (ساكن): her (هنا)، der (هناك)، hjemme، ude، inde | الحركة: herhen، derhen، hjem، ud، ind!" },
        { labelAr: "på مقابل i", pattern: "på: جزر، مكاتب، مؤسسات، أيام الأسبوع (på mandag القادم) | i: مدن، دول، شهور، ساعات، مدة!" },
        { labelAr: "المستقبل والماضي", pattern: "om + وقت (بعد كذا في المستقبل) · for + وقت + siden (قبل كذا)" },
      ],
      examples: [
        { target: "Jeg er hjemme nu, men jeg går hjemmefra om lidt.", phonetic: "/jɛmːə ... jɛmːəfʁɑ/", ar: "أنا في البيت الآن (hjemme ثبات)، لكنني سأغادر من البيت بعد قليل (hjemmefra حركة!)." },
        { target: "Kom ind i stuen! Jeg venter allerede inde i stuen.", phonetic: "/kʌm en i ˈsduːən/", ar: "ادخل إلى الصالة (حركة ind)؛ أنا أنتظر بالفعل في الداخل (سكون inde)." },
        { target: "Vi skal mødes på biblioteket på fredag.", phonetic: "/poː bibliɔˈteːˀɡəð/", ar: "سنلتقي في المكتبة يوم الجمعة القادم." },
      ],
      wrong: {
        wrong: "Jeg går hjemme nu. / Jeg er hjem nu.",
        right: "Jeg går hjem nu. / Jeg er hjemme nu.",
        whyAr: "تضيف الدنماركية -e للظروف المكانية عند الثبات (hjemme, inde, ude, oppe, nede) وتزيله عند الحركة (hjem, ind, ud, op, ned)!",
      },
      quiz: {
        promptAr: "اختر الظرف الدنماركي السليم لحالة الثبات مقابل الحركة: 'أنا في الخارج (1) والآن أدخل للداخل (2)':",
        correct: "1: ude (ثبات) · 2: ind (حركة)",
        distractors: ["1: ud · 2: inde", "1: ude · 2: inde", "1: ud · 2: ind"],
        explanationAr: "القاعدة الدنماركية الصارمة: السكون والحال ينتهيان بـ -e (ude/inde/hjemme)، والاتجاه والحركة بدون -e (ud/ind/hjem).",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "تصريف الصفة الدنماركية (-t للمحايد و -e للجمع والتعريف!) دون تكرار الأداة أمام الاسم (التعريف الأحادي: det røde hus لا det røde huset!).",
      formulas: [
        { labelAr: "سر التمييز الدنماركي: التعريف الأحادي!", pattern: "التعريف بلا صفة: huset (بلاحقة) | التعريف مع صفة: det store hus (بدون -et على الاسم!)" },
        { labelAr: "تطابق النكرة", pattern: "en varm kop · et varmt rum · varme dage" },
        { labelAr: "الظروف المكانية الثابتة vs الحركية و -t الظرفية", pattern: "صفـة + -t تصبح ظرفاً للفعل: Han synger smukt (يغني بشكل جميل)" },
      ],
      examples: [
        { target: "Det gamle slot ligger ved den smukke sø.", phonetic: "/de ˈɡɑmlə slʌt/", ar: "يقع القصر القديم عند البحيرة الجميلة (بلا لاحقة -et/-en على slot/sø لوجود den/det قبل الصفة!)." },
        { target: "Det var et meget spændende og langt foredrag.", phonetic: "/et lɑŋt ˈfɒːˌdʁɑˀw/", ar: "كانت محاضرة مشوقة جداً وطويلة (مع ملاحظة أن صفات -ende مثل spændende لا تأخذ -t!)." },
        { target: "Hun kører altid forsigtigt i sneen.", phonetic: "/fɒˈseɡdit/", ar: "إنها تقود دائماً بحذر في الثلج." },
      ],
      wrong: {
        wrong: "det store huset / en spændendet bog",
        right: "det store hus / en spændende bog",
        whyAr: "في الدنماركية تسقط لاحقة التعريف من الاسم عند وجود أداة تعريف + صفة قبله (بعكس السويدية والنرويجية!)؛ والصفات المنتهية بـ -ende لا تضاف لها t.",
      },
      quiz: {
        promptAr: "ما الصيغة الدنماركية الصحيحة لعبارة 'الكتاب الأخضر' (en bog، grøn)؟",
        correct: "den grønne bog",
        distractors: ["den grønne bogen", "det grønne bog", "grønne bogen"],
        explanationAr: "تمتاز الدنماركية عن السويدية والنرويجية بالتعريف الأحادي: عند وجود den/det/de قبل الصفة، تبقى الكلمة نفسها دون لاحقة -en/-et.",
      },
    },
    aspectPastHabits: {
      summaryAr: "أشكال الاستمرار الدنماركية (sidder og / står og / er ved at)، واختيار er أو har في الأزمنة التامة، والعادات الماضية بـ plejede at.",
      formulas: [
        { labelAr: "اعتاد أن يفعل", pattern: "plejer at + Infinitiv (حاضر) · plejede at + Infinitiv (عادة ماضية)" },
        { labelAr: "الاستمرار بالوضع أو بـ ved at", pattern: "Jeg er ved at lave mad. (أقوم بالطبخ الآن) · Jeg sidder og læser." },
        { labelAr: "المساعد er للمكان والتغيّر", pattern: "er kommet / er rejst / er blevet / er flyttet (انتقال لمكان جديد أو تحول حال!)" },
      ],
      examples: [
        { target: "Som barn plejede jeg at besøge min bedstemor hver weekend.", phonetic: "/ˈplɑjðə jɑ/", ar: "في طفولتي كنت أعتاد زيارة جدتي كل عطلة نهاية أسبوع." },
        { target: "Vi er ved at forberede præsentationen.", phonetic: "/veð æt ˈfɒːbəˌʁeːˀðə/", ar: "نحن بصدد تحضير العرض التقديمي الآن." },
        { target: "Min ven er lige flyttet til København.", phonetic: "/æː ˈliːə ˈflydəð/", ar: "انتقل صديقي للتو إلى كوبنهاغن (تغيير موقع ← er)." },
      ],
      wrong: {
        wrong: "Jeg har gået hjem (بمعنى: وصلتُ البيت للتو). / Jeg er ved lave mad.",
        right: "Jeg er gået hjem. / Jeg er ved at lave mad.",
        whyAr: "انتقال الوجهة يأخذ er (er gået / er kommet)؛ و er ved تتطلب علامة المصدر at قبل الفعل.",
      },
      quiz: {
        promptAr: "أي تعبير يدل على أنك الآن وسط إنجاز عمل ما ('أنا بصدد فعل كذا')؟",
        correct: "Jeg er ved at + Infinitiv",
        distractors: ["Jeg plejer at + Infinitiv", "Jeg kommer til at + Infinitiv", "Jeg har tænkt at + Infinitiv"],
        explanationAr: "er ved at تعبر عن الفعل المستمر في اللحظة الراهنة (مثل am doing في الإنجليزية).",
      },
    },
    quantifiersAgreement: {
      summaryAr: "تمييز meget مقابل mange، و lidt مقابل få، واللازم الإلزامي لـ det كفاعل شكلي عند التعميم، وقواعد الجمع.",
      formulas: [
        { labelAr: "المعدود وغير المعدود", pattern: "meget (مقدار: tid, vand) / lidt (قليل غير معدود) vs mange (أعداد) / få (قلة معدودة)" },
        { labelAr: "جملة الوجود بـ Der er!", pattern: "Der er mange mennesker her. (نستخدم Der er للوجود وليس Det er!)" },
        { labelAr: "عدم تصريف الفعل بالجمع", pattern: "jeg er / vi er / de er — الفعل الدنماركي لا يتغير أبداً حسب الشخص أو العدد!" },
      ],
      examples: [
        { target: "Der er meget sne, men få biler på gaden.", phonetic: "/dɛɐ̯ æː ˈmɑjəð sneːˀ/", ar: "هناك ثلج كثير، ولكن سيارات قليلة في الشارع (Der er للوجود!)." },
        { target: "Vil du have lidt mere kaffe?", phonetic: "/let ˈmeːɐ̯ ˈkafə/", ar: "هل تريد مزيداً قليلاً من القهوة؟" },
        { target: "Alle billetterne var allerede udsolgt.", phonetic: "/ˈɑlə biˈlɛdɐnə/", ar: "كانت جميع التذاكر قد نفدت بالفعل." },
      ],
      wrong: {
        wrong: "Det er mange stole i lokalet. / Vi har meget bøger.",
        right: "Der er mange stole i lokalet. / Vi har mange bøger.",
        whyAr: "للإشارة إلى وجود شيء في مكان (There is/are) تستعمل الدنماركية Der er دائماً لا Det er.",
      },
      quiz: {
        promptAr: "اختر الصيغة الصحيحة للتعبير الدنماركي عن 'يوجد طلاب كثيرون في الصف' (There are...):",
        correct: "Der er mange studerende i klassen.",
        distractors: ["Det er mange studerende i klassen.", "Der har mange studerende i klassen.", "Det er meget studerende i klassen."],
        explanationAr: "تعتمد الدنماركية Der er/var للوجود المكاني و mange للمعدود.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "تلازمات الأفعال الدنماركية مع حروف الجر، والفارق بين syntes/tror و kende/vide، والتلازم بـ til at / med at / på at.",
      formulas: [
        { labelAr: "tro vs synes (الظن مقابل التذوق)", pattern: "jeg tror (توقع/اعتقاد قابل للتحقق) vs jeg synes (رأي شخصي وتذوّق جمالي)" },
        { labelAr: "vide vs kende", pattern: "vide (معلومة وحقيقة) vs kende (معرفة شخص أو مدينة أو شيء بالخبرة)" },
        { labelAr: "فعل + حرف + at + مصدر", pattern: "glæde sig til at (يتشوق لـ) · tænke på at · holde op med at (يتوقف عن)" },
      ],
      examples: [
        { target: "Jeg glæder mig rigtig meget til at se dig igen.", phonetic: "/ˈɡlɛːðɐ mɑ ... tel æt/", ar: "أتطلع كثيراً لرؤيتك مجدداً (حرف الجر قبل المصدر at إلزامي!)." },
        { target: "Jeg tror det regner i morgen, men jeg synes byen er smuk.", phonetic: "/jɑ tʁoːˀɐ ... jɑ syns/", ar: "أظن أنها ستمطر غداً (توقع = tror)، وأرى أن المدينة جميلة (رأي = synes)." },
        { target: "Han holdt op med at ryge sidste år.", phonetic: "/hʌlt ʌp mɛð æt/", ar: "أقلع عن التدخين العام الماضي." },
      ],
      wrong: {
        wrong: "Jeg synes det regner i morgen. / Jeg glæder mig at se dig.",
        right: "Jeg tror det regner i morgen. / Jeg glæder mig til at se dig.",
        whyAr: "synes يُعبر عن حكم تقييمي عن تجربة، و tror عن توقع واقعي؛ والفعل glæde sig يستلزم til قبل المصدر.",
      },
      quiz: {
        promptAr: "متى تستخدم الفعل الدنماركي 'synes' بدلاً من 'tro'؟",
        correct: "عند التعبير عن رأي أو انطباع شخصي عن شيء جربته أو تراه (مثل جودة فيلم أو طعام)",
        distractors: ["عند التخمين عن طقس الغد", "عند عدم التيقن من رقم هاتف", "للإشارة للمعرفة الجغرافية"],
        explanationAr: "tro للحقائق والظنون القابلة للخطأ والصواب، و synes للانطباع الشخصي والذوق.",
      },
    },
    adverbialClauses: {
      summaryAr: "رتبة الجملة الفرعية الدنماركية (Ledsætning): قاعدة تقدم النفي ikke/aldrig على الفعل، واستخدام at الإجباري أو الاختياري، و selvom / fordi / hvis.",
      formulas: [
        { labelAr: "ترتيب الجملة الفرعية الدنماركية", pattern: "رابط + فاعل + ظرف جملي (ikke/altid/gerne) + فعل (Han ved, at jeg IKKE kan)" },
        { labelAr: "السببية بـ fordi vs for", pattern: "for (عطف رئيسي) vs fordi (فرعي: fordi han ikke var klar)" },
        { labelAr: "الاستدراك", pattern: "selvom (رغم أن — كلمة واحدة أو منفصلة) · på trods af + اسم (رغم)" },
      ],
      examples: [
        { target: "Selvom vejret var koldt, gik vi en lang tur.", phonetic: "/ˈsɛlˌʌmˀ ˈvɛˀɐð vɑ ˈkʌlt/", ar: "رغم برودة الطقس، خرجنا في نزهة طويلة (انقلاب في الشطر الثاني gik vi!)." },
        { target: "Jeg blev hjemme, fordi jeg ikke følte mig rask.", phonetic: "/fɒˈdiːˀ jɑ eɡə ˈføːldə/", ar: "بقيت في المنزل لأنني لم أشعر أنني بخير (ikke قبل følte!)." },
        { target: "Når jeg får tid, ringer jeg til dig.", phonetic: "/nɒːˀ jɑ fɒːˀ tiðˀ/", ar: "عندما أجد وقتاً، سأتصل بك." },
      ],
      wrong: {
        wrong: "Jeg tror, fordi han var træt, han tog tidligt hjem.",
        right: "Fordi han var træt, tog han tidligt hjem.",
        whyAr: "عند بدء الجملة بجملة فرعية يجب قلب الفاعل والفعل في الجملة الرئيسية (tog han لا han tog).",
      },
      quiz: {
        promptAr: "أين يقع ظرف النفي 'ikke' داخل جملة فرعية تبدأ بـ 'fordi' أو 'hvis'؟",
        correct: "قبل الفعل المصرف مباشرةً (fordi han ikke kommer)",
        distractors: ["بعد الفعل المصرف مباشرة", "في آخر الجملة بعد المفعول", "قبل الفاعل"],
        explanationAr: "تشترك الدنماركية مع الإسكندنافية في سبق الظروف الوسطية (Centraladverbier) للفعل المصرف في الجمل الفرعية.",
      },
    },
    wishesConditionals: {
      summaryAr: "التعبير عن الفرض والندم بالدنماركية عبر ville + مصدر و ville have + صيغة التام، وصيغ التمني بـ Bare / Gid / Hvis bare!",
      formulas: [
        { labelAr: "حرف التمني العاطفي الدنماركي Gid!", pattern: "Gid jeg havde mere tid! (يا ليت كان لدي وقت أكبر — خاصة بالدنماركية!)" },
        { labelAr: "الشرط غير الواقعي", pattern: "Hvis jeg var dig, ville jeg sige nej. · Hvis han havde vidst det, ville han have hjulpet." },
        { labelAr: "الأمل بالماضي/الحاضر", pattern: "Jeg ville ønske, at..." },
      ],
      examples: [
        { target: "Gid sommeren snart ville komme tilbage!", phonetic: "/ɡiðˀ ˈsʌmɐn snɑːˀt/", ar: "ليت الصيف يعود قريباً!" },
        { target: "Hvis jeg havde haft dine oplysninger, ville jeg have ringet.", phonetic: "/hæːðə hɑft/", ar: "لو كانت معي بياناتك، لكنتُ اتصلتُ بك." },
        { target: "Jeg ville ønske, at jeg kunne tale perfekt dansk.", phonetic: "/jɑ velə ˈønskə/", ar: "أتمنى لو كنت أستطيع التحدث بالدنماركية بإتقان." },
      ],
      wrong: {
        wrong: "Gid jeg er millionær nu!",
        right: "Gid jeg var millionær nu!",
        whyAr: "تستعمل Gid صيغة الماضي للتمني خلاف الواقع في الحاضر (var/havde/kunne).",
      },
      quiz: {
        promptAr: "أي كلمة دنماركية قصيرة تتصدر الجملة بمعنى 'ليتَ / عسى أن...' (مثل Oh I wish!)؟",
        correct: "Gid (مشتقة تاريخياً من Gud)",
        distractors: ["Hvis (لو فقط)", "Selvom", "Fordi"],
        explanationAr: "كلمة Gid (اختصار قديم لدعاء يا إلهي/عسى) هي أداة التمني الأيقونية في الدنماركية اليومية.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "الاختيار بين المجهول الدنماركي بـ -s ومجهول الحدث بـ blive، وأفعال التحول المعنوي (blive إلى مقابل være، و få إلى)، والـ Kløvning للتوكيد.",
      formulas: [
        { labelAr: "مجهول -s مقابل blive", pattern: "Der tales dansk her (تُستخدم/للقوانين والحقائق) vs Bogen blev solgt i går (حدث واقع منتهٍ بـ blive!)" },
        { labelAr: "التحول بـ blive و التركيب المنقسم", pattern: "Det var Peter, der vandt! (استعمل der للفاعل بعد التوكيد المنقسم، أو som لغيره!)" },
        { labelAr: "استخدام få للمنفعة أو التحقيق", pattern: "Jeg fik læst bogen (أتممت قراءة الكتاب بنجاح!) · Vi fik repareret bilen" },
      ],
      examples: [
        { target: "Døren bliver låst klokken ti hver aften.", phonetic: "/ˈbliːˀvɐ ˈlɔːˀst/", ar: "يُقفل الباب في العاشرة كل مساء." },
        { target: "Det var i København, at vi mødtes første gang.", phonetic: "/i kʰøb̥m̩ˈhɑwˀn/", ar: "كان في كوبنهاغن أن التقينا لأول مرة." },
        { target: "Endelig fik jeg skrevet hele rapporten færdig.", phonetic: "/fek jɑ ˈsɡʁeːˀvəð/", ar: "أخيراً تمكنتُ من كتابة التقرير بأكمله." },
      ],
      wrong: {
        wrong: "Huset bygges i går af arbejderne.",
        right: "Huset blev bygget i går af arbejderne.",
        whyAr: "في الماضي البسيط لحدث فردي مكتمل يستعمل الدنماركيون blev + اسم المفعول بكثرة بدلاً من صيغة -s.",
      },
      quiz: {
        promptAr: "ماذا يفيد الفعل 'få' قبل اسم المفعول في جملة: 'Jeg fik sendt mailen'؟",
        correct: "أنه تمكن أخيراً من إرسال البريد أو أنجز المهمة (إتمام بنجاح)",
        distractors: ["أنه نسي إرسال البريد", "أنه مجبر على الإلغاء", "أنه مستقبل قريب"],
        explanationAr: "التركيب få + اسم المفعول يدل على إتمام الفعل أو توكيله بنجاح (أنجزتُ/استلمتُ جاهزاً).",
      },
    },
    wordFormationMorphology: {
      summaryAr: "تركيب الكلمات الدنماركية (Sammensatte ord) وأحرف الربط (-s- و -e-)، واللواحق المحددة للجنس التنظيمي (en vs et).",
      formulas: [
        { labelAr: "الوصل المتصل وحروف الوصل", pattern: "hund + e + hus = hundehus · land + s + by = landsby (قرية) · togstation (بلا فاصل)" },
        { labelAr: "سوابق الأفعال المتضادة", pattern: "u- (نفي: umulig، uheldig) · mis- (خطأ: misforstå) · gen- (إعادة: gentage يكرر)" },
        { labelAr: "جنس اللاحقة", pattern: "-hed / -ning / -else / -tion ← en دائماً · -eri / -um / -skab (متنوع غالباً et مع skab مثل venskab)" },
      ],
      examples: [
        { target: "Et godt venskab er bygget på ærlighed og respekt.", phonetic: "/et ɡʌt ˈvɛnˌsɡɑˀb/", ar: "الصداقة الجيدة مبنية على الصدق والاحترام (-skab ← et، -hed ← en)." },
        { target: "Det må være en beklagelig misforståelse.", phonetic: "/ˈmisfʌˌsdɔːˀəlsə/", ar: "لابد أن هذا سوء تفاهم مؤسف." },
        { target: "Han bor i en hyggelig lille landsby.", phonetic: "/ˈlænˀsˌbyːˀ/", ar: "يسكن في قرية صغيرة دافئة." },
      ],
      wrong: {
        wrong: "en venskab / et mulighed / en børne have (مفصولة)",
        right: "et venskab / en mulighed / en børnehave",
        whyAr: "تأخذ لواحق -hed و -ning أداة en (en mulighed)، وتُوصل المركبات كـ børnehave في كلمة واحدة.",
      },
      quiz: {
        promptAr: "ما الأداة المضمونة في الدنماركية لكل الكلمات المنتهية باللاحقة -hed (مثل frihed, sundhed, mulighed)؟",
        correct: "en (المشترك — Fælleskøn)",
        distractors: ["et (المحايد)", "de (الجمع فقط)", "لا تأخذ أداة أبداً"],
        explanationAr: "جميع الأسماء المجردة بلاحقة -hed أو -ning هي en-ord بلا استثناء.",
      },
    },
    punctuationMechanics: {
      summaryAr: "النظامان المعياريان للفاصلة الدنماركية (Startkomma مقابل Nyt komma بدون فاصلة قبل الفرعية!) وقواعد الحروف الصغيرة للشهور والأيام.",
      formulas: [
        { labelAr: "خيارا الفاصلة الدنماركيان!", pattern: "نظام بلا فاصلة افتتاحية (الموصى به رسمياً): لا نضع فاصلة قبل أن/التي بل فقط بعد الجملة الفرعية التمهيدية!" },
        { labelAr: "ثلاثية الحروف الصغيرة", pattern: "الأيام (tirsdag)، الشهور (marts)، اللغات (dansk)، والجنسيات (en dansker) كلها بحروف صغيرة!" },
        { labelAr: "الترتيب بـ punktum بعد الرقم", pattern: "den 5. maj (الخامس من مايو — النقطة تعني 'الترتيبي' -te!)" },
      ],
      examples: [
        { target: "Jeg rejser til Odense på fredag den 12. april.", phonetic: "/dɛn ˈtʌldə aˈpʁiːˀl/", ar: "أسافر إلى أودنسه يوم الجمعة ١٢ أبريل (النقطة بعد ١٢ للترتيب، وأبريل وجمعة بحرف صغير)." },
        { target: "Hvis du har lyst, kan vi spise frokost sammen.", phonetic: "/ves duː hɑːˀ løst/", ar: "إذا رغبتَ، يمكننا تناول الغداء معاً (فاصلة بعد الشرط المتقدم)." },
        { target: "Hun studerer dansk, tysk og engelsk.", phonetic: "/dænsk tysk ʌ ˈɛŋˀəlsk/", ar: "تدرس الدنماركية والألمانية والإنجليزية." },
      ],
      wrong: {
        wrong: "På Tirsdag lærer jeg Dansk i Danmark.",
        right: "På tirsdag lærer jeg dansk i Danmark.",
        whyAr: "تُكتب أسماء الأعلام مثل Danmark بحرف كبير، أما أيام الأسبوع (tirsdag) واللغات (dansk) فتكتب بأحرف صغيرة تماماً.",
      },
      quiz: {
        promptAr: "ماذا تدل النقطة الموضوعة مباشرةً بعد الرقم في التاريخ الدنماركي 'den 3. oktober'؟",
        correct: "العدد الترتيبي ('الثالث من أكتوبر' — tredje)",
        distractors: ["نهاية الجملة وإعادة السطر", "الساعة الثالثة عصراً", "فاصلة عشرية رقمية"],
        explanationAr: "في الدنماركية والألمانية تدل النقطة بعد الرقم قبل الشهر على العدد الترتيبي (1., 2., 3. = første, anden, tredje).",
      },
    },
  },
  {
    lang: "no",
    nameAr: "النرويجية (بوكمول)",
    pronounMatrix: {
      summaryAr: "الضمائر النرويجية (jeg/meg, du/deg, dere أنتم) وتفريق sin/sitt/sine (تعود للغائب المفرد والجمع! عكس الدنماركية) و seg الانعكاسي.",
      formulas: [
        { labelAr: "انعكاس الملكية (المفرد والجمع!)", pattern: "Han tok boka si. / De tok bøkene sine. (sin/si/sitt/sine تعود للمفرد والجمع في النرويجية!)" },
        { labelAr: "تذكير بوجود المؤنث الثلاثي (ei/a)", pattern: "min/mi · din/di · sin/si (يجوز ei jente / jenta mi أو en jente / jenten min في بوكمول)" },
        { labelAr: "ضمير المفعول العام", pattern: "jeg/meg · du/deg · han/ham · hun/henne · vi/oss · dere/dere · de/dem" },
      ],
      examples: [
        { target: "Barna elsker foreldrene sine.", phonetic: "/ˈbɑːɳɑ ˈɛlskər fɔˈrɛldrənə ˈsiːnə/", ar: "الأطفال يحبون والديهم (الانعكاس الجمع يعود على Barna بـ sine!)." },
        { target: "Det er ei fin bok, og det er boka mi.", phonetic: "/ˈbuːkɑ miː/", ar: "إنه كتاب جميل، وهو كتابي (المؤنث المؤكد بـ -a mi)." },
        { target: "Kan dere hjelpe oss litt i dag?", phonetic: "/kɑn ˈdeːrə ˈjɛlpə ɔs/", ar: "هل يمكنكم مساعدتنا قليلاً اليوم؟" },
      ],
      wrong: {
        wrong: "Han glemte jakka hans (قاصداً سترته هو لا سترة رجل آخر).",
        right: "Han glemte jakka si (أو jakken sin).",
        whyAr: "إذا كان الفاعل هو نفسه مالك المفعول به في الغائب فيلزم استخدام sin/si/sitt/sine وليس hans/hennes.",
      },
      quiz: {
        promptAr: "اختر الضمير الانعكاسي للملكية السليم في الجملة: 'Lise fant ikke nøklene ___' (مفاتيحها الخاصة):",
        correct: "sine",
        distractors: ["hennes", "sitt", "deres"],
        explanationAr: "nøklene جمع وتعود على الفاعلة Lise فتأخذ sine؛ أما hennes فتشير إلى امرأة أخرى!",
      },
    },
    questionMatrix: {
      summaryAr: "التنغيم وأدوات السؤال النرويجية التي تبدأ غالباً بـ hv- (hva, hvem, hvor, hvordan, hvilken)، وصيغ الرد بـ Jo و Ja و Det gjør jeg.",
      formulas: [
        { labelAr: "سلسلة hv- الاستفهامية", pattern: "Hva (ماذا) · Hvem (من) · Hvor (أين/كم) · Når (متى) · Hvordan (كيف) · Hvorfor (لماذا) · Hvilken/Hvilket/Hvilke" },
        { labelAr: "حظر 'er' المباشرة في جواب قصير!", pattern: "Liker du musikk? — Ja, det gjør jeg! (نعم أفعل بـ gjøre للرد، إلا مع يكون/يملك/مساعد)" },
        { labelAr: "نقض السؤال المنفي", pattern: "Skal du ikke reise? — Jo, jeg skal det!" },
      ],
      examples: [
        { target: "Bor du ikke i Bergen lenger? — Jo, det gjør jeg!", phonetic: "/juː deː jøːr jæɪ/", ar: "ألم تعد تعيش في بيرغن؟ — بلى، ما زلتُ!" },
        { target: "Hvilket språk snakker dere hjemme?", phonetic: "/ˈvɪlkət sproːk/", ar: "أي لغة تتحدثون في البيت؟ (et språk ← hvilket)." },
        { target: "Hvordan kommer jeg meg til sentrum?", phonetic: "/ˈvʊrdɑn/", ar: "كيف أصل إلى وسط المدينة؟" },
      ],
      wrong: {
        wrong: "Snakker du norsk? — Ja, det er jeg. / Hvem bok er det?",
        right: "Snakker du norsk? — Ja, det gjør jeg. / Hvilken bok er det?",
        whyAr: "في الإجابة القصيرة عن فعل عادي يُناب عنه بـ gjør لا er؛ وللسؤال عن شيء أو أيّ نستخدم hvilken لا hvem (للبشر).",
      },
      quiz: {
        promptAr: "ما الإجابة القصيرة الطبيعية على السؤال 'Jobber du her?' (هل تعمل هنا)؟",
        correct: "Ja, det gjør jeg.",
        distractors: ["Ja, det er jeg.", "Ja, det har jeg.", "Ja, det jobber."],
        explanationAr: "يحل الفعل البديل gjøre (أفعل) محل أي فعل عادي في الإجابات القصيرة الإسكندنافية.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "الفروق الحاسمة بين i و på للمدن والأماكن والأزمنة، والتمييز النرويجي بين nå/her (ثبات -e) مقابل nå/hit (حركة)، و hos / til.",
      formulas: [
        { labelAr: "حيرة i مقابل på في النرويج!", pattern: "i للمدن والبلدان وأغلب المدن الكبرى (i Oslo, i Norge) | på للمؤسسات والجزر والعديد من المدن الداخلية/التاريخية (på Lillehammer, på Hamar, på jobb)" },
        { labelAr: "الأحداث والمدد الزمنية", pattern: "om + مدة (بعد كذا مستقبلاً) · for + مدة + siden (قبل كذا) · i + مدة (لمدة) · på + سرعة الإنجاز (على قد وقت)" },
        { labelAr: "الحركة والثبات في الظروف", pattern: "her/hit (هنا/إلى هنا) · der/dit (هناك/إلى هناك) · hjemme/hjem" },
      ],
      examples: [
        { target: "Kom hit! Jeg sitter her og venter på bussen.", phonetic: "/kɔm hiːt ... ˈsɪtːər hæːr/", ar: "تعال إلى هنا (حركة hit)؛ أنا جالس هنا (سكون her) أنتظر الحافلة." },
        { target: "Jeg lærte å gå på ski på to dager.", phonetic: "/poː tuː ˈdɑːɡər/", ar: "تعلمت التزلج في غضون يومين (سرعة الإنجاز på، والاستمرار العادي i)." },
        { target: "Hun studerer i Trondheim men vokste opp på Gjøvik.", phonetic: "/i ˈtrɔnhɛim/", ar: "تدرس في تروندهايم ولكنها نشأت في يوفيك." },
      ],
      wrong: {
        wrong: "Kom her! (بمعنى: تعال إلى هذا المكان) / Jeg var dit i går.",
        right: "Kom hit! / Jeg var der i går.",
        whyAr: "hit و dit للحركة نحو الوجهة (مثل Kom hit!)؛ و her و der للسكون في المكان (Jeg bor her).",
      },
      quiz: {
        promptAr: "أي ظرف مكان يناسب جملة الحركة 'Gå ___!' (اذهب إلى هناك) مقارنة بجملة الثبات 'Jeg bor ___' (أعيش هناك)؟",
        correct: "dit (حركة) · der (ثبات)",
        distractors: ["der (حركة) · dit (ثبات)", "hit (حركة) · der (ثبات)", "derfra · dit"],
        explanationAr: "her/der تدل على المكان الثابت، بينما hit/dit تدل على الحركة نحو ذلك المكان.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "ظاهرة التعريف المزدوج (Dobbel bestemthet) مع الصفة في النرويجية، وشواذ صيغ الصفة لـ liten (lita/lite/små) والتصريف للمحايد -t.",
      formulas: [
        { labelAr: "التعريف المزدوج في بوكمول", pattern: "den grønne genseren · det store fjellet · de høye fjellene (أداة + صفة بـ -e + اسم بلاحقة!)" },
        { labelAr: "إعراب الصفة الشاذة liten (صغير)", pattern: "en liten gutt · ei lita jente · et lite barn · (التعريف المفرد: lille) · (الجمع دوماً: små!)" },
        { labelAr: "المقارنة باللاحقة أو بـ mer/mest", pattern: "-ere / -est (قصيرة) · mer / mest (الصفات المنتهية بـ -sk أو طويلة: mer praktisk!)" },
      ],
      examples: [
        { target: "Det lille gule huset har mange små vinduer.", phonetic: "/deː ˈlɪlːə ˈɡʉːlə ˈhʉːsə/", ar: "البيت الأصفر الصغير فيه نوافذ صغيرة كثيرة (من liten ← lille في المفرد المعرف و små في الجمع!)." },
        { target: "Den nye boka er mer spennende enn den gamle.", phonetic: "/meːr ˈspɛnːənə/", ar: "الكتاب الجديد أكثر تشويقاً من القديم (الصفات بـ -ende تأخذ mer/mest)." },
        { target: "Vi kjøpte et nytt bord i går.", phonetic: "/et nʏtː buːr/", ar: "اشترينا طاولة جديدة أمس (ny ← nytt بمضاعفة t)." },
      ],
      wrong: {
        wrong: "en liten barn / det liten huset / mange litene katter",
        right: "et lite barn / det lille huset / mange små katter",
        whyAr: "تتغير الصفة liten عبر خمسة أشكال محفوظة: liten (مذكر)، lita (مؤنث)، lite (محايد نكرة)، lille (مفرد معرف)، små (الجمع كلها!).",
      },
      quiz: {
        promptAr: "ما جمع الصفة النرويجية 'liten' (صغير) في جملة 'أطفال صغار (___ barn)'؟",
        correct: "små (små barn)",
        distractors: ["litene (litene barn)", "lille (lille barn)", "småe"],
        explanationAr: "الجمع الوحيد والمباشر لـ liten هو små في النرويجية (والسويدية والدنماركية).",
      },
    },
    aspectPastHabits: {
      summaryAr: "المستمر بالجلوس/الوقوف/التحضر (driver og / sitter og / holder på å)، والتعبير عن العادة الماضية بـ pleide å، والفرق بين ha و være في Perfektum.",
      formulas: [
        { labelAr: "الاستمرار الجاري", pattern: "driver og + فعل مصرف / sitter og + فعل مصرف / holder på å + مصدر" },
        { labelAr: "العادة والماضي", pattern: "pleide å + Infinitiv (اعتاد أن) · pleier å (عادة حاضرة)" },
        { labelAr: "اختيار ha مقابل være", pattern: "بشكل عام ha مع الجميع؛ ولكن يجوز være للتحول المكاني والحالي: Han er reist / blitt syk." },
      ],
      examples: [
        { target: "Jeg holder på å lage middag nå; kan jeg ringe tilbake?", phonetic: "/ˈhɔlːər poː oː ˈlɑːɡə/", ar: "أنا مشغول بصنع العشاء الآن؛ هل يمكنني معاودة الاتصال؟" },
        { target: "Før i tiden pleide vi å gå på hytta hver påske.", phonetic: "/ˈplɛidə viː oː/", ar: "سابقاً كنا نعتاد الذهاب إلى الكوخ الجبلي كل عيد فصح." },
        { target: "De står og snakker sammen utenfor inngangen.", phonetic: "/stoːr oː ˈsnɑkːər/", ar: "إنهم واقفون يتحدثون معاً خارج المدخل." },
      ],
      wrong: {
        wrong: "Jeg holder på med å lage middag... (أقل رشاقة) / Han sitter å spise.",
        right: "Jeg holder på å lage middag. / Han sitter og spiser.",
        whyAr: "عند ربط فعل الوضعية بفعل مستمر (sitter og spiser) نستخدم أداة العطف og + نفس زمن الفعل؛ أما مع holder på فنستخدم å + مصدر.",
      },
      quiz: {
        promptAr: "ما الفرق الكتابي الصوتي بين 'og' و 'å' في جملة مثل 'Hun står og snakker, og liker å synge'؟",
        correct: "og رابط عطف بين كلمتين أو فعلين متشابهي الزمن، بينما å أداة مصدر قبل الفعل المجرد",
        distractors: ["og للجمع و å للمفرد", "كلاهما بمعنى حرف الجر إلى", "å تُستعمل فقط في الأسئلة"],
        explanationAr: "رغم تماثل نطقهما تقريباً /ɔ/، فإن og (= و) تعطف، بينما å (= to) تسبق المصدر فقط.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "القاعدة النرويجية للمعدود وغير المعدود (mye vs mange، lite vs få)، والأعداد الترتيبية والجمع غير المنتظم (mann→menn, bok→bøker).",
      formulas: [
        { labelAr: "الكميات", pattern: "mye / lite (غير معدود: mye snø, lite kaffe) vs mange / få (معدود: mange biler, få dager)" },
        { labelAr: "جمع التحويل الصوتي (Omlyd)", pattern: "en bok → bøker · en fot → føtter · ei hand → hender · et barn → barn" },
        { labelAr: "الوجود بـ Det er / Det finnes", pattern: "تستعمل النرويجية Det er و Det finnes للوجود (عكس Der er الدنماركية!)" },
      ],
      examples: [
        { target: "Det er mange flotte bøker her, men jeg har lite tid.", phonetic: "/deː æːr ˈmɑŋːə ˈflɔtːə ˈbøːkər/", ar: "يوجد هنا كتب رائعة كثيرة، لكن لدي وقت قليل (Det er للوجود في النرويجية!)." },
        { target: "Jeg leser tre bøker i måneden.", phonetic: "/treː ˈbøːkər/", ar: "أقرأ ثلاثة كتب في الشهر." },
        { target: "Ingen av forslagene var helt klare.", phonetic: "/ˈɪŋːən ɑv/", ar: "لم يكن أيّ من الاقتراحات واضحاً تماماً." },
      ],
      wrong: {
        wrong: "Det er mye stoler her. / Der er mange fjell i Norge.",
        right: "Det er mange stoler her. / Det er mange fjell i Norge.",
        whyAr: "الوجود في النرويجية القياسية هو Det er / Det finnes لا Der er؛ والمعدود الجمع يأخذ mange لا mye.",
      },
      quiz: {
        promptAr: "ما ضمير الوجود القياسي في النرويجية (بمعنى There is/are)؟",
        correct: "Det er (أو Det finnes)",
        distractors: ["Der er (مستخدم في الدنماركية)", "De er", "Det har"],
        explanationAr: "من أبرز الفروق بين النرويجية والدنماركية أن النرويجية تستخدم Det er / Det var للوجود بدل Der er.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "التلازمات الفعلية النرويجية (glede seg til, være glad i, tenke på, høre på, vente på) والفعل المركب الجسيمي.",
      formulas: [
        { labelAr: "تلازمات القلب والاهتمام", pattern: "være glad i (يحب/يرتاح لـ) · glede seg til (يتشوق لـ + مستقبل) · se fram til" },
        { labelAr: "الانتظار والفكر والترك", pattern: "vente på (ينتظر) · tenke på (يفكر في) · slutte med (يتوقف عن) · begynne med/å" },
        { labelAr: "الفرق بين glede seg over و til", pattern: "glede seg til (لشيء قادم) vs glede seg over (يفرح بشيء حدث/موجود الآن)" },
      ],
      examples: [
        { target: "Vi gleder oss veldig til å feire nasjonaldagen.", phonetic: "/ˈɡleːdər ɔs tɪl/", ar: "نتشوق كثيراً للاحتفال باليوم الوطني." },
        { target: "Han er veldig glad i naturen og norsk mat.", phonetic: "/ˈɡlɑː iː/", ar: "إنه يحب الطبيعة والطعام النرويجي كثيراً." },
        { target: "Jeg skal slutte med å drikke så mye sukker.", phonetic: "/ˈslʉtːə meː oː/", ar: "سأتوقف عن شرب هذا القدر من السكر." },
      ],
      wrong: {
        wrong: "Jeg venter for bussen og tenker om deg.",
        right: "Jeg venter på bussen og tenker på deg.",
        whyAr: "تستعمل أفعال الانتظار والاستماع والتفكير حرف الجر på غالباً (vente på, høre på, tenke på).",
      },
      quiz: {
        promptAr: "أي حرف جر يلي صفة 'glad' للتعبير عن محبة شيء أو شخص؟",
        correct: "i (være glad i noen/noe)",
        distractors: ["på", "til", "om"],
        explanationAr: "التعبير الشائع للمحبة والمودة في النرويجية هو være glad i.",
      },
    },
    adverbialClauses: {
      summaryAr: "الترتيب في الجمل الفرعية النرويجية (Leddsetning) مع تقدم ikke دائماً على الفعل، وتفريق derfor vs fordi و hvis vs om.",
      formulas: [
        { labelAr: "مبدأ ledsetning", pattern: "رابط (at/fordi/når/hvis/selv om) + فاعل + ikke/alltid/kanskje + فعل" },
        { labelAr: "السبب: fordi vs for", pattern: "fordi (يقلب ترتيب ikke: fordi jeg ikke vil) vs for (رئيسي: for jeg vil ikke)" },
        { labelAr: "لو/هل: hvis vs om", pattern: "hvis (لو شرطي فقط!) vs om (هل في السؤال المدمج أو لو في السرد)" },
      ],
      examples: [
        { target: "Jeg lurer på om hun kommer i kveld.", phonetic: "/ˈlʉːrər poː ɔm/", ar: "أتساءل ما إذا كانت ستأتي الليلة (السؤال المدمج يأخذ om دائماً!)." },
        { target: "Hvis vi ikke drar nå, mister vi ferga.", phonetic: "/vɪs viː ˈɪkːə drɑːr/", ar: "إذا لم ننطلق الآن، فستفوتنا العبّارة (ikke قبل drar!)." },
        { target: "Selv om det snødde mye, var veiene åpne.", phonetic: "/sɛl ɔm/", ar: "رغم تساقط الثلوج بكثرة، كانت الطرق مفتوحة." },
      ],
      wrong: {
        wrong: "Jeg vet ikke hvis hun kommer. / Fordi jeg har ikke bil...",
        right: "Jeg vet ikke om hun kommer. / Fordi jeg ikke har bil...",
        whyAr: "السؤال غير المباشر (whether) في النرويجية هو om فقط وليس hvis؛ وفي الفرعية تسبق ikke الفعل (ikke har).",
      },
      quiz: {
        promptAr: "أي أداة تُستخدم لربط سؤال مدمج بمعنى 'ما إذا كان / هل' مثل: 'لا أدري ___ كان سيأتي'؟",
        correct: "om (Jeg vet ikke om han kommer)",
        distractors: ["hvis", "at", "derfor"],
        explanationAr: "تُخصص hvis للشرط (if)، بينما تُستخدم om لـ 'هل/ما إذا كان' (whether) وغالباً للشرط أيضاً.",
      },
    },
    wishesConditionals: {
      summaryAr: "بناء الأمنيات والتخيل بـ bare و skulle ønske، واستخدام الماضي لتأدية الشرط التخيلي والندم.",
      formulas: [
        { labelAr: "صيغة التمني", pattern: "Jeg skulle ønske (at) + ماضٍ (ليتني كنت...) · Tenk om + ماضٍ (تخيّل لو!)" },
        { labelAr: "ندم الماضي", pattern: "skulle ha + Perfektum partisipp · burde ha + partisipp (كان ينبغي لي)" },
        { labelAr: "الأمل المستقبلي", pattern: "Jeg håper at + مضارع/مستقبل (للممكن)" },
      ],
      examples: [
        { target: "Jeg skulle ønske at jeg kunne svømme bedre.", phonetic: "/ˈskʉlːə ˈønskə/", ar: "أتمنى لو كنتُ أستطيع السباحة بشكل أفضل." },
        { target: "Du burde ha tatt på deg en varmere jakke!", phonetic: "/ˈbʉːɖə hɑː tɑtː/", ar: "كان الأجدر بك أن ترتدي سترة أدفأ!" },
        { target: "Tenk om vi vant hovedpremien!", phonetic: "/tɛŋk ɔm viː vɑnt/", ar: "تخيل لو فزنا بالجائزة الكبرى!" },
      ],
      wrong: {
        wrong: "Jeg skulle ønske jeg kan fly nå.",
        right: "Jeg skulle ønske jeg kunne fly.",
        whyAr: "التمني غير الواقعي بـ skulle ønske يستوجب الزمن الماضي الافتراضي (kunne/var/hadde).",
      },
      quiz: {
        promptAr: "ما التعبير الصحيح للوم اللطيف أو النصيحة المتأخرة 'كان ينبغي لك أن تتصل بي أمس'؟",
        correct: "Du burde ha ringt meg i går.",
        distractors: ["Du må ringe meg i går.", "Du vil ha ringt meg.", "Du pleide å ringe."],
        explanationAr: "burde ha + اسم المفعول تعبّر عن واجب فائت أو نصيحة متأخرة (should have done).",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "الفرق بين المبني للمجهول بـ bli و -s-passiv، والتركيز المنقسم (Utbrytning: Det er ... som)، وحذف som عندما يكون مفعولاً به.",
      formulas: [
        { labelAr: "المجهول العام مقابل الحدث", pattern: "Brev sendes hver dag (-s للعموم والروتين أو مع كان/يجب) vs Brevet ble sendt i går (ble للماضي والحدث المفرد)" },
        { labelAr: "الموصولية وتخصيص الفاعل", pattern: "Mannen som står der (فاعل ← som إلزامي!) vs Boka (som) jeg kjøpte (مفعول ← يجوز حذف som!)" },
        { labelAr: "التوكيد بالانقسام", pattern: "Det var i fjor (at) vi flyttet." },
      ],
      examples: [
        { target: "Filmen som vi så i går, ble laget i Bergen.", phonetic: "/ˈfɪlmən sɔm viː soː/", ar: "الفيلم الذي شاهدناه أمس صُنع في بيرغن (ble + اسم المفعول في الماضي!)." },
        { target: "Her snakkes det både bokmål og nynorsk.", phonetic: "/ˈsnɑkːəs deː/", ar: "هنا يُتحدث بكل من البوكمول والنينورشك (مجهول روتيني بـ -s مع ضمير شكلي det)." },
        { target: "Det var katten som veltet vasen.", phonetic: "/deː vɑr ˈkɑtːən sɔm/", ar: "كانت القطة هي التي قلبت المزهرية (ممنوع حذف som هنا لأنها فاعل!)." },
      ],
      wrong: {
        wrong: "Mannen står der er læreren min. (بحذف som الفاعل!)",
        right: "Mannen som står der, er læreren min.",
        whyAr: "في اللغات الإسكندنافية مثل الإنجليزية لا يجوز حذف ضمير الوصل som إذا حل محل الفاعل؛ ويُحذف فقط إذا حل محل المفعول به.",
      },
      quiz: {
        promptAr: "متى يمكن حذف ضمير الوصل 'som' في الجملة النرويجية؟",
        correct: "فقط عندما يحل محل المفعول به (مثل Huset jeg kjøpte)، ويُمنع حذفه إذا حل محل الفاعل",
        distractors: ["في كل الجمل الموصولية", "فقط إذا كان الاسم مؤنثاً", "عند وجود فعل ماضٍ"],
        explanationAr: "تشترط النرويجية إبقاء som إذا تبعها فعل مباشرة كفاعل (den som leser).",
      },
    },
    wordFormationMorphology: {
      summaryAr: "التركيب النرويجي المتصل للكلمات (Sammensatte ord)، وإعادة الترتيب بين الجنسين في بوكمول، وبناء السوابق u- و mis- و gjenn-.",
      formulas: [
        { labelAr: "قانون الكلمات المركبة", pattern: "نلصق الأسماء: vinter + jakke = vinterjakke | إضافة -s- أو -e-: ungdomsskole، barnehage" },
        { labelAr: "قاعدة الثلاثة صوامت", pattern: "لا تأتي ثلاثة حروف ساكنة متماثلة في الكلمة المركبة (takk + kort → takkekort أو تخفيف)" },
        { labelAr: "سوابق الأفعال والصفات", pattern: "u- (نفي: umulig، uvenn) · gjen- (إعادة: gjenta يكرر، gjenbruk إعادة تدوير)" },
      ],
      examples: [
        { target: "Vi støtter gjenbruk og miljøvennlig transport.", phonetic: "/ˈjɛnbrʉːk ... mɪlˈjøːvɛnli/", ar: "نحن ندعم إعادة التدوير والنقل الصديق للبيئة (كلمات مركبة متصلة!)." },
        { target: "Alle barna trives i den nye barnehagen.", phonetic: "/ˈbɑːɳəˌhɑːɡən/", ar: "يستمتع جميع الأطفال في روضة الأطفال الجديدة." },
        { target: "Det må ha vært en liten misforståelse.", phonetic: "/ˈmɪsfɔʂˌʈoːəlsə/", ar: "لابد أنها كانت سوء تفاهم بسيط." },
      ],
      wrong: {
        wrong: "et ananas ringer (فصل الكلمة: يغير المعنى!) / en sykkel tur",
        right: "ananasringer / en sykkeltur",
        whyAr: "أخطاء الفصل بالمسافة (Orddelingsfeil مثل lammekjøtt مقابل lamme kjøtt) تحول الاسم المركب إلى صفة مضحكة!",
      },
      quiz: {
        promptAr: "ماذا يفيد المقطع البادئ 'gjen-' في كلمات مثل 'gjenta' و 'gjenbruk' و 'gjenkjenne'؟",
        correct: "إعادة الفعل أو التكرار أو الاسترجاع (مثل re-)",
        distractors: ["النفي التام", "التقليل والتصغير", "النهاية والقطع"],
        explanationAr: "السابقة gjen- تعادل re- الإنجليزية: gjenta (يعيد القول/يكرر)، gjenbruk (إعادة الاستخدام).",
      },
    },
    punctuationMechanics: {
      summaryAr: "أحكام كتابة النرويجية (Bokmål): أحرف صغيرة دائمة للشهور والجنسيات واللغات، الفواصل الإلزامية بعد الفرعية التمهيدية، والتنويع المسموح بين -a و -en في المؤنث.",
      formulas: [
        { labelAr: "حروف صغيرة لكل من", pattern: "torsdag (أيام) · mai (شهور) · norsk (لغات) · en nordmann (جنسية بحرف صغير!)" },
        { labelAr: "فاصلة النرويجية (الأربع قواعد الكبرى!)", pattern: "توضع الفاصلة: 1) بعد الجملة الفرعية المبدوءة في الأول 2) قبل men دائماً 3) بعد جملة فرعية معترضة 4) بين جملتين رئيسيتين بعطف" },
        { labelAr: "الترتيب والتاريخ", pattern: "17. mai (السابع عشر من مايو — نقطة الترتيب واليوم قبل الشهر)" },
      ],
      examples: [
        { target: "På torsdag den 17. mai feirer nordmenn nasjonaldagen.", phonetic: "/ˈsʏtːnə mɑɪ/", ar: "يوم الخميس السابع عشر من مايو يحتفل النرويجيون باليوم الوطني (حروف صغيرة!)." },
        { target: "Da vi kom fram til hytta, begynte det å snø.", phonetic: "/dɑː viː kɔm frɑm/", ar: "عندما وصلنا إلى الكوخ، بدأ الثلج بالتساقط (فاصلة بعد الفرعية!)." },
        { target: "Jeg snakker litt norsk, men jeg forstår mye mer.", phonetic: "/mɛn jæɪ fɔˈʂʈoːr/", ar: "أتحدث قليلاً من النرويجية، لكنني أفهم أكثر بكثير (فاصلة قبل men)." },
      ],
      wrong: {
        wrong: "På Fredag skal jeg snakke Norsk med en Nordmann.",
        right: "På fredag skal jeg snakke norsk med en nordmann.",
        whyAr: "تُكتب fredag و norsk و nordmann كلها بأحرف صغيرة في وسط الجملة؛ فقط اسم العلم Norge يُفخّم.",
      },
      quiz: {
        promptAr: "أي كلمة في الجملة التالية يجب أن تبدأ بحرف صغير دائماً وسط الجملة في النرويجية؟",
        correct: "أسماء الأيام والشهور واللغات والجنسيات (fredag, mai, norsk, araber)",
        distractors: ["أسماء المدن والعواصم", "أسماء الدول مثل Norge", "الأسماء الشخصية للأفراد"],
        explanationAr: "تقتصر الأحرف الكبيرة وسط الجملة في النرويجية على الأعلام الجغرافية والشخصية والمؤسسات دون اللغات أو الأزمنة أو الجنسيات.",
      },
    },
  },
  {
    lang: "fi",
    nameAr: "الفنلندية",
    pronounMatrix: {
      summaryAr: "الضمائر الفنلندية وإعرابها في الحالات الخمس عشرة (خاصة minä→minun/minua/minulla) والضمير غير العاقل se لـ 'هو/هي' في العامية، والمفعول الخاص الضمائري -t.",
      formulas: [
        { labelAr: "ضمائر الفاعل والملكية والحالة!", pattern: "minä/minun/minua · sinä/sinun · hän/hänen (للجنسين: لا فرق بين هو وهي!) · me · te · he" },
        { labelAr: "مفعول الضمائر بـ -t!", pattern: "minut (إيّاي) · sinut · hänet · meidät · teidät · heidät (علامة مفعول خاص بالضمائر: Näen sinut!)" },
        { labelAr: "الانعكاس بـ itse + لاحقة ملكية!", pattern: "itseni (نفسي) · itsesi (نفسك) · itsensä (نفسه/نفسها/أنفسهم)" },
      ],
      examples: [
        { target: "Minä näen sinut ja hän auttaa minua.", phonetic: "/ˈminæ ˈnæen ˈsinut/", ar: "أنا أراك (مفعول تام sinut) وهو/هي يساعدني (أفعال المشاعر/المساعدة تأخذ Partitive: minua!)." },
        { target: "Hän osti itselleen uuden puhelimen.", phonetic: "/hæn ˈosti ˈitselːeːn/", ar: "اشترى/اشترت لنفسه هاتفاً جديداً (Hän محايدة للجنسين!)." },
        { target: "Joku soitti minulle, mutta kukaan ei vastannut.", phonetic: "/ˈjoku ˈsoitːi ˈminulːe/", ar: "اتصل بي شخص ما، لكن لم يجب أحد." },
      ],
      wrong: {
        wrong: "Minä autan sinut. / Sinä rakastat minä.",
        right: "Minä autan sinua. / Sinä rakastat minua.",
        whyAr: "الأفعال المستمرة أو غير التامة النتائج والأفعال العاطفية (auttaa، rakastaa، odottaa) تطلب Partitive (-ua) لا التام (-ut).",
      },
      quiz: {
        promptAr: "ما الصيغة السليمة للمفعول به لضمير المخاطب 'sinä' مع الفعل التام الإدراكي 'nähdä (يرى)'؟",
        correct: "sinut (Näen sinut!)",
        distractors: ["sinun", "sinä", "sinulle"],
        explanationAr: "تأخذ الضمائر الشخصية في الفنلندية حالة المفعول الخاصة المنتهية بـ -t (minut/sinut/hänet) مع الأفعال التامة غير الجُزئية.",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام الفنلندي بإلحاق اللاحقة -ko/-kö في الكلمة المراد الاستفهام عنها (مع التوافق الصوتي!) والرد بـ تكرار الفعل نفسه لا كلمة نعم فقط!",
      formulas: [
        { labelAr: "اللاحقة السؤالية -ko/-kö", pattern: "تلتصق بأول كلمة في السؤال (التي يُسأل عنها!): Puhutko suomea? · Sinäkö sen teit? (أأنتَ فعلتها؟)" },
        { labelAr: "الرد الفنلندي الأصيل = تكرار الفعل!", pattern: "Puhutko suomea? — Puhun. / En puhu. (أقوى وأكثر طبيعية من Kyllä فقط!)" },
        { labelAr: "أدوات الاستفهام الأساسية", pattern: "Kuka (من) · Mikä/Mitä (ما) · Missä/Mistä/Mihin (أين/من أين/إلى أين) · Milloin · Miksi · Kuinka" },
      ],
      examples: [
        { target: "Tuletko huomenna kurssille? — Tulen, entä sinä?", phonetic: "/ˈtuletko ˈhuomenːa/", ar: "هل ستأتي غداً للدورة؟ — نعم سآتي (بتكرار الفعل Tulen!)." },
        { target: "Missä asut, mistä olet kotoisin ja mihin olet menossa?", phonetic: "/ˈmisːæ ˈasut ˈmistæ/", ar: "أين تسكن، ومن أين أصلك، وإلى أين تتجه؟" },
        { target: "Kenen tämä sateenvarjo on?", phonetic: "/ˈkenen ˈtæmæ/", ar: "لمن هذه المظلة؟ (Kuka في المضاف إليه تصبح Kenen!)." },
      ],
      wrong: {
        wrong: "Sinä puhutko suomea? (وضع اللاحقة على الفعل بعد تصدر الضمير عند طلب التصديق العادي)",
        right: "Puhutko (sinä) suomea?",
        whyAr: "في سؤال نعم/لا المحايد يتصدر الفعل المصرف الجملة ملتصقاً به -ko/-kö.",
      },
      quiz: {
        promptAr: "كيف تُجيب بإثباتٍ طبيعي أصيل على السؤال الفنلندي 'Oletko kotona?' (هل أنت في البيت)؟",
        correct: "Olen. (بتكرار الفعل نفسه)",
        distractors: ["Ja, olen.", "Onko.", "Ei olen."],
        explanationAr: "السؤال الفنلندي المبدوء بفعل + -ko/-kö يُجاب عليه تقليدياً بتكرار نفس الفعل المصرف (أو فعل النفي En).",
      },
    },
    prepositionsMatrix: {
      summaryAr: "النظام المكاني الفنلندي السداسي المدهش (الداخلي -ssa/-sta/-Vn مقابل الخارجي -lla/-lta/-lle) ولماذا تقول المدن الفنلندية على طراز Tampereella بدل Tampereessa!",
      formulas: [
        { labelAr: "الداخل (في، من، إلى داخل)", pattern: "Inessive (-ssa/-ssä في) · Elative (-sta/-stä من) · Illative (-Vn/-hVn/-seen إلى داخل)" },
        { labelAr: "السطح والخارج (على، من عند، إلى على)", pattern: "Adessive (-lla/-llä على/عند) · Ablative (-lta/-ltä من على) · Allative (-lle إلى)" },
        { labelAr: "مدن تستعمل الخارج -lla استثناءً!", pattern: "Tampereella · Vantaalla · Rovaniemellä (بخلاف Helsingissä، Turussa، Oulussa!)" },
      ],
      table: {
        headers: ["النوع", "الثبات (أين؟)", "الخروج (من أين؟)", "الدخول (إلى أين؟)"],
        rows: [
          ["داخلي (غرفة/صندوق)", "talo-ssa (في البيت)", "talo-sta (من البيت)", "talo-on (إلى داخل البيت)"],
          ["خارجي (سطح/عند)", "pöydä-llä (على الطاولة)", "pöydä-ltä (من الطاولة)", "pöydä-lle (إلى الطاولة)"],
        ],
      },
      examples: [
        { target: "Kävelen kotoa kouluun ja palaan koulusta kotiin.", phonetic: "/ˈkotoɑ ˈkouluːn/", ar: "أمشي من البيت إلى المدرسة وأعود من المدرسة إلى البيت (لاحظ kotoa/kotiin!)." },
        { target: "Asun Helsingissä, mutta ystäväni asuu Tampereella.", phonetic: "/ˈhelsiŋɡisːæ ... ˈtɑmpereːlːɑ/", ar: "أسكن في هلسنكي، بينما يسكن صديقي في تامبيري." },
        { target: "Laita kirja pöydälle; se oli äsken hyllyllä.", phonetic: "/ˈpøydælːe/", ar: "ضع الكتاب على الطاولة؛ كان للتو على الرف." },
      ],
      wrong: {
        wrong: "Menen Helsinkiin ja asun Tampereessa.",
        right: "Menen Helsinkiin ja asun Tampereella.",
        whyAr: "كثير من المدن الفنلندية ومنها Tampere و Vantaa و Seinäjoki تستعمل الحالات الخارجية (-lla/-lta/-lle) لأسباب تاريخية.",
      },
      quiz: {
        promptAr: "إذا كان الحدث هو 'الدخول إلى داخل المكتبة (kirjasto)'، فأي حالة مكانية تضاف لكلمة kirjasto؟",
        correct: "Illative (kirjastoon)",
        distractors: ["Inessive (kirjastossa)", "Elative (kirjastosta)", "Allative (kirjastolle)"],
        explanationAr: "تدخل إلى الداخل بحالة Illative (تطويل الصائت الأخير + n ← kirjastoon)، وتخرج بـ -sta، وتستقر بـ -ssa.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "تطابق الصفة الفنلندية التام في الحالة والعدد مع الاسم الموصوف، وتكوين الظرف بـ -sti، وتليين الصوامت (Astevaihtelu: k-p-t!).",
      formulas: [
        { labelAr: "التطابق الكامل في الحالة والعدد!", pattern: "isossa kauniissa talossa (في البيت الكبير الجميل — نفس اللاحقة على كل صفة!)" },
        { labelAr: "استثناء من التطابق (صفات جامدة)", pattern: "eri (مختلف) · pikku (صغير) · koko (بأكمله) · viime (الماضي) · ensi (القادم)" },
        { labelAr: "الظرف بـ -sti وتليين الصوامت", pattern: "nopea → nopeasti · helppo → helposti (pp←p، kk←k، tt←t قبل المقاطع المغلقة!)" },
      ],
      examples: [
        { target: "Asumme pienessä ja hiljaisessa kylässä.", phonetic: "/ˈpienesːæ jɑ ˈhiljɑisesːɑ/", ar: "نسكن في قرية صغيرة وهادئة (الصفات والاسم تحمل جميعها -ssä!)." },
        { target: "Suomen kieli voi aluksi tuntua vaikealta, mutta opit nopeasti.", phonetic: "/ˈnopeɑsti/", ar: "قد تبدو الفنلندية صعبة في البداية، لكنك ستتعلم بسرعة." },
        { target: "Koko perhe matkusti viime kesänä Lappiin.", phonetic: "/ˈkoko ˈperhe/", ar: "سافرت العائلة بأكملها الصيف الماضي إلى لابلاند (koko و viime لا تتصرفان!)." },
      ],
      wrong: {
        wrong: "pieni kylässä / helpposti / kokoassa maassa",
        right: "pienessä kylässä / helposti / koko maassa",
        whyAr: "تتطابق الصفات القياسية كلياً في الحالة (-ssä) والجمع، ويتلين الجذر في helposti (pp←p)؛ أما koko فلا تتصرف.",
      },
      quiz: {
        promptAr: "اختر الصيغة السليمة للتركيب 'من بيتٍ جديدٍ' (uusi talo ← المخرج Elative بـ -sta):",
        correct: "uudesta talosta",
        distractors: ["uusi talosta", "uuteen talosta", "uusia talosta"],
        explanationAr: "الصفة uusi جذرها الصوتي هو uude- ثم تتطابق في نفس حالة الاسم الموصوف: uudesta talosta.",
      },
    },
    aspectPastHabits: {
      summaryAr: "الزمن الفنلندي للأفعال: الحاضر للمستقبل (لا يوجد زمن مستقبل مستقل!)، والماضي بـ -i-، وتأثير الجمل المنفية على المساعد (en ole + ماضٍ!).",
      formulas: [
        { labelAr: "الماضي المنفي والمضارع التام المنفي!", pattern: "En mennyt (لم أذهب: en + الجذر المفعول -nut/-nyt!) | En ole mennyt (لم يسبق أن ذهبت)" },
        { labelAr: "الاستمرار الآني بمفعول Partitive", pattern: "Olen lukemassa (أنا الآن في وضع القراءة في المكان) · Luen kirjaa (أقرأ الكتاب ولم أنهِه بعد!)" },
        { labelAr: "الماضي الوصفي العادي", pattern: "Ennen kävin aina uimassa kesäisin. (في السابق كنت أذهب للسباحة دائماً صيفاً)" },
      ],
      examples: [
        { target: "Huomenna matkustamme junalla pohjoiseen.", phonetic: "/ˈhuomenːɑ ˈmɑtkustɑmːe/", ar: "غداً سنسافر بالقطار شمالاً (المضارع يؤدي المستقبل كلياً في الفنلندية)." },
        { target: "En ole vielä käynyt Rovaniemellä, mutta haluan mennä.", phonetic: "/en ˈole ˈkæynyt/", ar: "لم أزر روفانييمي بعد، ولكنني أريد الذهاب." },
        { target: "Lapsena asuimme maalla ja leikimme paljon ulkona.", phonetic: "/ˈɑsuimːe mɑːlːɑ/", ar: "في طفولتنا سكنا في الريف ولعبنا كثيراً بالخارج." },
      ],
      wrong: {
        wrong: "En menin eilen. / Minä tulen menemään (ترجمة ركيكة للمستقبل).",
        right: "En mennyt eilen. / Minä menen huomenna.",
        whyAr: "النفي في الماضي يستعمل فعل النفي (en/et/ei...) متبوعاً باسم المفعول (-nut/-nyt/-lut...) لا بصيغة -i.",
      },
      quiz: {
        promptAr: "كيف ننفي الجملة الماضية 'Ostin kahvia' (اشتريتُ قهوة) بصورة صحيحة في الفنلندية؟",
        correct: "En ostanut kahvia.",
        distractors: ["En ostin kahvia.", "Ei ostan kahvia.", "Minä ei ostin kahvia."],
        explanationAr: "في الماضي المنفي يتحول الفعل بعد en/et/ei/emme/ette/eivät إلى صيغة النعت النشط الماضي (-nut/-nyt في المفرد، -neet في الجمع).",
      },
    },
    quantifiersAgreement: {
      summaryAr: "القاعدة الفنلندية العظمى: الرقم فوق ١ يفرض حالة Partitive المفرد على الاسم (kaksi taloa لا talot!) وفعل مفرد دائماً!",
      formulas: [
        { labelAr: "بعد الأعداد (> 1) و montako / monta", pattern: "kaksi kirjaa · viisi autoa · monta päivää (الاسم في Partitive المفرد + الفعل في المفرد!)" },
        { labelAr: "فروق كثيرة وقليلة", pattern: "paljon (+ Partitive) · vähän (قليل) · muutama (بضعة — في المفرد عادة أو جمع!)" },
        { labelAr: "توزيع الكل والجميع", pattern: "kaikki (الجميع/كل شيء — فعل جمع: kaikki tulevat) · jokainen (كل فرد — فعل مفرد)" },
      ],
      examples: [
        { target: "Pöydällä on kolme kuppia teetä ja viisi omenaa.", phonetic: "/ˈkolme ˈkupːiɑ ˈteːtæ/", ar: "على الطاولة ثلاثة أكواب شاي وخمس تفاحات (فعل مفرد on رغم الجمع المعنوي!)." },
        { target: "Kurssilla on paljon uusia opiskelijoita.", phonetic: "/ˈpɑljon ˈuːsiɑ/", ar: "يوجد في الدورة كثير من الطلاب الجدد (جمع Partitive بعد paljon مع معدود)." },
        { target: "Jokainen osallistuja saa oman todistuksen.", phonetic: "/ˈjokɑinen ˈosɑlːistujɑ/", ar: "يحصل كل مشارك على شهادته الخاصة." },
      ],
      wrong: {
        wrong: "Pöydällä ovat kolme kirjat. / Minulla on kaksi autot.",
        right: "Pöydällä on kolme kirjaa. / Minulla on kaksi autoa.",
        whyAr: "العدد ٢ فأكثر يُلزم الفاعل بأن يكون Partitive مفرداً، والجملة الوجودية تأخذ الفعل المفرد on دائماً!",
      },
      quiz: {
        promptAr: "ما الصيغة السليمة لعبارة 'أربعة أيام' (neljä + päivä) و 'خمسة أشخاص' (viisi + ihminen) في الفنلندية؟",
        correct: "neljä päivää · viisi ihmistä (Partitive مفرد!)",
        distractors: ["neljä päivät · viisi ihmiset", "neljä päivä · viisi ihminen", "neljät päivät · viidet ihmiset"],
        explanationAr: "القاعدة الفولاذية في الفنلندية: كل عدد أكبر من ١ يتبعه Partitive المفرد (-a/-ä/-ta/-tä).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "الـ Rektio في الفنلندية (حالة الاسم التي يفرضها الفعل!): أفعال الحب والانتظار (+ Partitive) مقابل العثور/التأثر/المس (+ Elative/Illative)، وشبه الجملة ما بعدي Postpositiot.",
      formulas: [
        { labelAr: "أشهر Rektio (حكم الأفعال)", pattern: "pitää / tykätä + -sta/-stä (يحب: Pidän tästä!) · tutustua + Illative (يتعرف على) · osallistua + Illative (يشارك في)" },
        { labelAr: "حروف الجر الخلفية (Postpositiot) + Genitive!", pattern: "talon edessä (أمام البيت) · pöydän alla (تحت) · oven takana (خلف) · ennen + Partitive (قبل)!" },
        { labelAr: "النسيان والبحث والعثور", pattern: "etsiä + Partitive (يبحث عن — غير مكتمل) vs löytää + Accusative (يعثر على — مكتمل)" },
      ],
      examples: [
        { target: "Pidän todella paljon suomalaisesta luonnosta.", phonetic: "/ˈpidæn ... ˈluonːostɑ/", ar: "أحب الطبيعة الفنلندية كثيراً جداً (pitää يفرض حالة -sta!)." },
        { target: "Kissa nukkuu sohvan alla ja lamppu on pöydän päällä.", phonetic: "/ˈsohvɑn ˈɑlːɑ/", ar: "ينام القط تحت الأريكة والمصباح فوق الطاولة (الموصوف مضاف إليه -n قبل alla/päällä!)." },
        { target: "Osallistun mielelläni ensi viikon kokoukseen.", phonetic: "/ˈosɑlːistun ... ˈkokoukseːn/", ar: "أشارك بكل سرور في اجتماع الأسبوع القادم (Illative!)." },
      ],
      wrong: {
        wrong: "Pidän kahvi. / Menen ystävän kanssa edessä talo.",
        right: "Pidän kahvista. / Tapaan ystävän talon edessä.",
        whyAr: "الفعل pitää (يحوز/يعجب بـ) يفرض حالة Elative (-sta/-stä)؛ ومع معظم أدوات المكان يسبقها الاسم المجرور بالـ Genitive (-n).",
      },
      quiz: {
        promptAr: "أي حالة نحوية يفرضها الفعلان 'pitää' و 'tykätä' (يحب/يعجبه) على الاسم التالي لهما؟",
        correct: "Elative (-sta / -stä): مثل Pidän musiikista",
        distractors: ["Inessive (-ssa / -ssä)", "Illative (-Vn)", "Nominative"],
        explanationAr: "تُشتهر الفنلندية بأن 'أحب الموسيقى' تُصاغ حرفياً 'أتمسك بالموسيقى من' بحالة Elative (-sta/-stä).",
      },
    },
    adverbialClauses: {
      summaryAr: "تركيب المصادر اللفظية الثلاثة بالـ Infinitive/Lauseenvastikkeet (kun/koska/vaikka مقابل مصدرية الزمن/الغاية -akseen و -malla).",
      formulas: [
        { labelAr: "الغاية المختصرة (لكي)", pattern: "-akseen / -äkseen (+ لاحقة ملكية: oppiakseen suomea لكي يتعلم الفنلندية)" },
        { labelAr: "الوسيلة بـ 'عن طريق / بـ'", pattern: "الجذر + -malla/-mällä (lukemalla = عن طريق القراءة · harjoittelemalla = بالتمرن)" },
        { labelAr: "أدوات ربط الجمل", pattern: "koska (لأن) · vaikka (مع أن / ولو) · jotta (لكي) · kun (عندما/بينما)" },
      ],
      examples: [
        { target: "Opit puhumaan nopeasti kuuntelemalla ja harjoittelemalla.", phonetic: "/ˈkuːntelemɑlːɑ/", ar: "تتعلم التحدث بسرعة عن طريق الاستماع والتمرين (-malla)." },
        { target: "Muutin tänne opiskellakseni tekniikkaa.", phonetic: "/ˈopiskelːɑkseni/", ar: "انتقلتُ إلى هنا لكي أدرس التكنولوجيا (الغاية مع الفاعل نفسه -akseni!)." },
        { target: "Vaikka satoi rankasti, lähdimme lenkille.", phonetic: "/ˈvɑikːɑ ˈsɑtoi/", ar: "مع أن المطر هطل بغزارة، خرجنا للركض." },
      ],
      wrong: {
        wrong: "Harjoittelemalla ilman (بوضع ilman بعد) / Lähdin kotiin että nukun.",
        right: "Harjoittelemalla säännöllisesti / Lähdin kotiin nukkuakseni (tai koska halusin nukkua).",
        whyAr: "الرابطة jotta (وليس että) تفيد الغاية، أما صيغة -akseen فتمثل أرقى تعبير موجز عن الغاية.",
      },
      quiz: {
        promptAr: "ما معنى لاحقة الفعل '-malla / -mällä' مثل 'lukemalla kirjaa'؟",
        correct: "عن طريق / بواسطة فعل ذلك (عن طريق قراءة كتاب)",
        distractors: ["بدون أن يقرأ", "بعد أن قرأ", "رغبةً في القراءة"],
        explanationAr: "المصدر الثالث في حالة Adessive (-malla/-mällä) يترجم إلى 'بـ / من خلال ممارسة الفعل'.",
      },
    },
    wishesConditionals: {
      summaryAr: "صيغة الشرطية الفنلندية الموحدة بـ -isi- (Konditionaali)، وصيغة الندم بـ olisi + اسم المفعول، واستعمال Kunpa / Jospa! للتمني.",
      formulas: [
        { labelAr: "علامة الشرطية -isi- في الحاضر", pattern: "الجذر + isi + النهاية: haluaisin (أودّ) · olisin (سأكون) · tulisin · söisin (في الشطرين مع jos!)" },
        { labelAr: "الندم في الماضي", pattern: "olisin tehnyt (لكنت فعلت) · en olisi mennyt (لما ذهبت) — حتى بعد jos: Jos olisin tiennyt..." },
        { labelAr: "أدوات التمني القلبية", pattern: "Kunpa + -isi-! / Jospa + -isi-! (يا ليت!)" },
      ],
      examples: [
        { target: "Kunpa voisin matkustaa pohjoiseen tänä talvena!", phonetic: "/ˈkunpɑ ˈvoisin/", ar: "ليتني أستطيع السفر شمالاً هذا الشتاء!" },
        { target: "Jos olisin tiennyt aikaisemmin, olisin auttanut sinua.", phonetic: "/jos ˈolisin ˈtienːyt/", ar: "لو علمتُ أبكر من ذلك، لكنتُ ساعدتك." },
        { target: "Saisinko kupin kahvia, kiitos?", phonetic: "/ˈsɑisiŋko/", ar: "هل لي بفنجان قهوة، شكراً؟ (Konditionaali للطلب شديد اللطف!)." },
      ],
      wrong: {
        wrong: "Jos minulla on enemmän aikaa, minä menisin. / Haluan sanoisin.",
        right: "Jos minulla olisi enemmän aikaa, menisin. / Haluaisin sanoa.",
        whyAr: "تستوجب الفنلندية وضع علامة الشرطية -isi- في كل من جملة الشرط (jos) وجواب الشرط معاً!",
      },
      quiz: {
        promptAr: "أي لاحقة داخل الفعل الفنلندي تُنتج الشرطية والتمني والطلب المهذب؟",
        correct: "-isi- (مثل haluaisin, olisin, voisitko)",
        distractors: ["-nut / -nyt", "-ttu / -tty", "-kaa / -kää"],
        explanationAr: "تُدس -isi- قبل لاحقة الشخص في كل الأفعال لصنع Konditionaali دون الحاجة لكلمات مثل would.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "نظام المفعول الفنلندي التام مقابل الجزئي (Total object vs Partitive object) وصيغة المبني للمجهول/العموم (Passiivi: tehdään / tehtiin).",
      formulas: [
        { labelAr: "قانون Partitive للمفعول (أساس الفنلندية!)", pattern: "يأخذ المفعول Partitive في 3 مواضع: 1) كل فعل منفي 2) حدث جارٍ غير مكتمل 3) كمية غير محددة (juon maitoa)!" },
        { labelAr: "المفعول التام (مكتمل الإثبات)", pattern: "في الأمر/مع الفاعل: Ostin auton (بلا -n في غير الشخصي/الأمر: Osta auto!)، ومع جملة بفاعل عادي: Ostin auto-n (-n!)" },
        { labelAr: "المجهول الفنلندي = صيغة نحن في المحادثة!", pattern: "Mennään! (لنذهب!) · Suomessa puhutaan suomea (يُتحدث بالفنلندية: مفعولها في Partitive!)" },
      ],
      examples: [
        { target: "Luen kirjaa juuri nyt, mutta luen koko kirjan tänään.", phonetic: "/ˈluen ˈkirjɑː ... ˈkirjɑn/", ar: "أقرأ كتاباً الآن (غير منتهٍ ← kirjaa)، ولكنني سأنهي الكتاب كله اليوم (نتيجة مكتملة ← kirjan!)." },
        { target: "En ostanut uutta takkia tänään.", phonetic: "/en ˈostɑnut ˈuːtːɑ ˈtɑkːiɑ/", ar: "لم أشترِ معطفاً جديداً اليوم (نفي ← إلزام Partitive!)." },
        { target: "Lähdetään yhdessä kahville!", phonetic: "/ˈlæhdetæːn/", ar: "لننطلق معاً لشرب القهوة (استخدام Passiivi للاقتراح الجمعي!)." },
      ],
      wrong: {
        wrong: "En ostanut auton. / Osta auton! (وضع -n للمفعول بعد أمر أو نفي!)",
        right: "En ostanut autoa. / Osta auto!",
        whyAr: "النفي يفرض دائماً Partitive (autoa)، والأمر المفرد المفروض يجرّد المفعول التام من اللاحقة -n ليظهر بصيغة الرفع (Osta auto!).",
      },
      quiz: {
        promptAr: "لماذا نقول 'En lukenut kirjaa' بدلاً من 'En lukenut kirjan'؟",
        correct: "لأن الجملة المنفية تفرض وجوباً حالة Partitive (-a/-ä) على المفعول به في الفنلندية",
        distractors: ["لأن الفعل في الماضي", "لأن كلمة كتاب جمع", "لأن الفاعل غائب"],
        explanationAr: "القاعدة غير قابلة للاستثناء: كل مفعول به في جملة منفية يوضع في حالة Partitive.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "إثراء المفردات بالاشتقاق الفنلندي: السوابق واللواحق التخصصية (-ja/-jä للفعل، -us/-ys للتجريد، -la/-lä للمكان، -ton/-tön للسلب).",
      formulas: [
        { labelAr: "سلب الاسم والصفة", pattern: "-ton / -tön (بدون: työtön عاطل عن العمل، ilmainen مجاني، sokeriton خالٍ من السكر)" },
        { labelAr: "الفاعل والمكان", pattern: "-ja / -jä (opiskelija طالب، opettaja معلم) · -la / -lä / -mo (kahvila مقهى، leipomo مخبز، ravintola)" },
        { labelAr: "الصفات والمبالغة", pattern: "-inen (suomalainen، iloinen) · -llinen (mahdollinen ممكن) · سابقة epä- (عدم: epäselvä غير واضح)" },
      ],
      examples: [
        { target: "Haluan kahvia ilman maitoa tai sokeritonta teetä.", phonetic: "/ˈsokeritontɑ ˈteːtæ/", ar: "أريد قهوة بدون حليب أو شاياً خالياً من السكر (-ton!)." },
        { target: "Opettaja ja opiskelijat tapasivat yliopiston kahvilassa.", phonetic: "/ˈopetːɑjɑ jɑ ˈkɑhvilɑsːɑ/", ar: "التقى المعلم والطلاب في مقهى الجامعة." },
        { target: "Selitys oli hieman epäselvä, joten kysyin uudelleen.", phonetic: "/ˈepæselvæ/", ar: "كان الشرح غير واضح قليلاً، لذا سألتُ مجدداً." },
      ],
      wrong: {
        wrong: "ei-selvä / sokerii-ilman (ترجمة حرفية)",
        right: "epäselvä / sokeriton",
        whyAr: "تملك الفنلندية سابقة epä- لنفي الصفات ولاحقة -ton/-tön بمعنى '-less' (-خالي من).",
      },
      quiz: {
        promptAr: "ما معنى اللاحقة '-ton / -tön' في نهاية كلمة مثل 'työtön' أو 'onneton'؟",
        correct: "بلا / خالٍ من / فاقد لـ ('عاطل عن العمل' / 'تعيس فاقد الحظ')",
        distractors: ["مليء بـ", "اسم مكان للمهنة", "أداة تصغير"],
        explanationAr: "-ton (للمفخمات) و -tön (للمرققات مثل työ→työtön) تفيد انعدام الشيء (= -less).",
      },
    },
    punctuationMechanics: {
      summaryAr: "الأحكام الصارمة في الكتابة الفنلندية: قانون التوافق الصوتي (Vokaaliharmonia)، قاعدة الفاصلة البنيوية قبل كل جملة فرعية، والأحرف الصغيرة.",
      formulas: [
        { labelAr: "قانون التوافق الصوتي المانع (Vokaaliharmonia)", pattern: "المجموعة الخلفية (a, o, u) لا تجتمع مع الأمامية (ä, ö, y) في اللواحق! والمحايدان (e, i) يتوافقان مع كلاهما (والعبرة في المختلط بأصل اللواحق على الأمامي إن خلا من الخلفي مثل kesä→kesällä؛ وإذا وُجد أي خلفية تغلب -a/-o/-u مثل talo→talossa، helppo→helposti؛ والمركبات تتبع الكلمة الأخيرة فقط: jääkaapissa!)." },
        { labelAr: "فاصلة كل جملة فعلية!", pattern: "تُفصل كل جملة فرعية أو معطوفة ذات فعل مصرف بفاصلة: Tiedän, että olet täällä. (إلزامي قبل että/kun/koska/joka!)" },
        { labelAr: "حروف صغيرة للأزمنة واللغات", pattern: "maanantai · tammikuu · suomi · suomalainen (بحرف صغير؛ وتفخم الأعلام فقط: Suomi كاسم الدولة!)." },
      ],
      examples: [
        { target: "Tiedän, että puhut suomea hyvin, koska harjoittelet joka maanantai.", phonetic: "/ˈtiedæn ˈetːæ ˈpuhut/", ar: "أعلم أنك تتحدث الفنلندية جيداً لأنك تتدرب كل يوم إثنين (فواصل قبل että و koska، وأحرف صغيرة!)." },
        { target: "Suomi on kaunis maa, jossa on paljon jääkaappeja ja metsiä.", phonetic: "/ˈsuomi ɔn ˈkɑunis/", ar: "فنلندا بلد جميل (Suomi البلد = كبير، suomi اللغة = صغير!)." },
        { target: "Kysyin opettajalta, missä uusi kirjasto sijaitsee.", phonetic: "/ˈkysyin ˈopetːɑjɑltɑ/", ar: "سألتُ المعلم أين تقع المكتبة الجديدة." },
      ],
      wrong: {
        wrong: "Tiedän että sinä asut Helsingissä ja Suomi on vaikea kieli. (حذف الفاصلة وتكبير اللغة)",
        right: "Tiedän, että sinä asut Helsingissä, ja suomi on mukava kieli.",
        whyAr: "تلتزم الفنلندية بالفاصلة قبل الروابط الفرعية (että, joka, kun) دائماً، وتُفرّق بالحرف الكبير بين البلد Suomi واللغة suomi.",
      },
      quiz: {
        promptAr: "أي لاحقة تناسب كلمة 'hyöty' (فائدة — حروف أمامية مرققة y, ö) وكلمة 'jääkaappi' (ثلاجة — مركبة تنتهي بـ kaappi ذات خلفية a) على الترتيب في حالة Inessive؟",
        correct: "hyödyssä (-ssä) · jääkaapissa (-ssa لأن الجزء الأخير خلفي!)",
        distractors: ["hyödyssa · jääkaapissä", "hyötyssä · jääkaapissä", "hyödyssa · jääkaapissa"],
        explanationAr: "الكلمات المرققة تأخذ -ssä/-stä؛ وفي المركبات (jää + kaappi) تخضع اللاحقة لأصوات الجزء الأخير (kaappi ← a ← -ssa).",
      },
    },
  },
];

export const EUROPEAN_NORDIC_GRAMMAR_A: Record<string, GrammarRule[]> = Object.fromEntries(
  PACKS.map((p) => [p.lang, buildGrammarSupplements(p)]),
);
