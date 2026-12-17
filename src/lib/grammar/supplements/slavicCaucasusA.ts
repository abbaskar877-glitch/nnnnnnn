import type { GrammarRule } from "../types";
import { buildGrammarSupplements, type GrammarSupplementPack } from "./builder";

const PACKS: GrammarSupplementPack[] = [
  {
    lang: "pl",
    nameAr: "البولندية",
    pronounMatrix: {
      summaryAr: "الضمائر البولندية في الحالات السبع (خصوصاً الفرق بين الصيغ الطويلة والقصيرة: mnie/mi, ciebie/cię, jego/go) وضمير الملكية الانعكاسي swój.",
      formulas: [
        { labelAr: "الصيغة القصيرة مقابل الطويلة", pattern: "Widzę cię / go (وسط الجملة) vs Widzę właśnie ciebie / jego (أول الجملة، بعد حرف جر، أو للتأكيد!)" },
        { labelAr: "حرف n- بعد حروف الجر", pattern: "jego/jej/ich → do niego, z nią, dla nich (تُضاف n بعد حروف الجر!)" },
        { labelAr: "الانعكاس अपना / swój", pattern: "Czytam swoją książkę (كتابي أنا — للعودة على الفاعل دائماً!)" },
      ],
      examples: [
        { target: "Idę do niego dzisiaj i biorę ze sobą swój słownik.", phonetic: "/ˈidɛ dɔ ˈɲɛɡɔ/", ar: "أنا ذاهب إليه اليوم وآخذ معي قاموسي (swojego/swój، و do niego بـ n!)." },
        { target: "Lubię cię bardzo, ale to dla ciebie jest niespodzianka.", phonetic: "/ˈlubjɛ tɕɛ ... dla ˈtɕɛbjɛ/", ar: "أحبك كثيراً (cię في الوسط)، ولكن هذه مفاجأة لك (ciebie بعد dla!)." },
        { target: "Oni rozmawiają ze swoimi przyjaciółmi.", phonetic: "/zɛ sfɔˈimʲi/", ar: "إنهم يتحدثون مع أصدقائهم." },
      ],
      wrong: {
        wrong: "To jest dla cię. / Dzwonię do jego.",
        right: "To jest dla ciebie. / Dzwonię do niego.",
        whyAr: "بعد حروف الجر يُمنع استعمال الصيغ القصيرة (cię, mi, go) بل الطويلة (ciebie, mnie, niego)؛ وتُضاف n لـ jego/jej/ich.",
      },
      quiz: {
        promptAr: "أي ضمير يصح بعد حرف الجر 'bez' (بدون + Dopełniacz) للضمير الغائب المذكر (هو)؟",
        correct: "bez niego",
        distractors: ["bez go", "bez jego", "bez nim"],
        explanationAr: "بعد حروف الجر يُضاف الحرف n للغائب (jego ← niego, jej ← niej, ich ← nich).",
      },
    },
    questionMatrix: {
      summaryAr: "صياغة السؤال البولندي بـ Czy (هل)، وأدوات الاستفهام المتصرفة عبر الحالات السبع (kto/kogo/komu، który، czyj)، و prawda?.",
      formulas: [
        { labelAr: "السؤال التصديقي بـ Czy", pattern: "Czy mówisz po polsku? (ممنوع وضع czy مع أدوات استفهام أخرى مثل gdzie/kiedy!)" },
        { labelAr: "إعراب أدوات البشر والشيء", pattern: "Kto? (فاعل) · Kogo? (مفعول/مضاف) · Komu? (مقصود) · Z kim? (آلة) · O kim? (موضع)" },
        { labelAr: "الملكية بـ czyj", pattern: "Czyj (مذكر) · Czyja (مؤنث) · Czyje (محايد/جمع) — لمن هذا؟" },
      ],
      examples: [
        { target: "Czyja to jest torba i komu ją oddać?", phonetic: "/ˈtʂɨja tɔ jɛst ˈtɔrba/", ar: "حقيبة مَن هذه ولمن أعطيها؟" },
        { target: "Z kim rozmawiałeś przed chwilą?", phonetic: "/s kʲim rɔzmaˈvjawɛɕ/", ar: "مع مَن كنتَ تتحدث قبل لحظة؟ (z + Narzędnik ← kim!)." },
        { target: "Czy wiesz, o której zaczyna się koncert?", phonetic: "/ɔ ˈkturɛj/", ar: "هل تعرف في أي ساعة يبدأ الحفل؟" },
      ],
      wrong: {
        wrong: "Czy gdzie mieszkasz? / Z kto idziesz?",
        right: "Gdzie mieszkasz? / Z kim idziesz?",
        whyAr: "تُلغى czy عند وجود أي أداة استفهام أخرى؛ والحرف z يجر Narzędnik فيحول kto إلى kim.",
      },
      quiz: {
        promptAr: "ما الصيغة السليمة للسؤال 'إلى مَن تتصل؟ (dzwonić do + Dopełniacz)' في البولندية؟",
        correct: "Do kogo dzwonisz?",
        distractors: ["Do kto dzwonisz?", "Do kim dzwonisz?", "Czy do kogo dzwonisz?"],
        explanationAr: "حرف الجر do يطلب حالة Dopełniacz (Genitive)، وحالة Dopełniacz من kto هي kogo.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "توزّع الحالات السبع خلف حروف الجر البولندية: الموضع الثابت في Miejscownik (w/na/o/przy)، والحركة بـ do/na (+ Dop/Biernik)، والعودة بـ z.",
      formulas: [
        { labelAr: "الذهاب والعودة في البولندية", pattern: "do + Dop (ذهاب لـ: do pracy, do kina) · z + Dop (عودة من: z pracy, z kina)!" },
        { labelAr: "السكون مقابل الحركة لـ w/na/pod/nad", pattern: "Gdzie? (سكون): w Warszawie (Miejscownik) · pod stołem (Narzędnik) | Dokąd? (حركة): do Warszawy · pod stół (Biernik)" },
        { labelAr: "الحركة بوسائل النقل", pattern: "jechać pociągiem / autobusem / metrem (حالة Narzędnik بلا حرف جر!)" },
      ],
      examples: [
        { target: "Wracam z uniwersytetu pociągiem i idę na zakupy.", phonetic: "/ˈvratsam z uɲivɛrsɨˈtɛtu/", ar: "أعود من الجامعة بالقطار (Narzędnik بلا حرف!) وأذهب للتسوق." },
        { target: "Klucz leży na stole w małym pokoju.", phonetic: "/na ˈstɔlɛ v ˈmawɨm/", ar: "المفتاح موضوع على الطاولة في الغرفة الصغيرة." },
        { target: "Po pracy spotkamy się przy wejściu do parku.", phonetic: "/pɔ ˈpratsɨ/", ar: "بعد العمل نلتقي عند مدخل الحديقة." },
      ],
      wrong: {
        wrong: "Jadę z pociągiem do praca.",
        right: "Jadę pociągiem do pracy.",
        whyAr: "وسيلة النقل تأخذ Narzędnik دون z (jechać autem/samolotem)؛ وحرف do يجر Dopełniacz (pracy).",
      },
      quiz: {
        promptAr: "ما التركيب البولندي السليم لعبارة 'أسافر بالطائرة إلى بولندا'؟",
        correct: "Lecę samolotem do Polski.",
        distractors: ["Lecę z samolotem w Polska.", "Lecę na samolot do Polska.", "Lecę od samolotem na Polski."],
        explanationAr: "وسائل النقل بالآلة بدون حرف جر (samolotem)، والذهاب إلى بلد بـ do + حالة Dopełniacz (Polski).",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "ملاحظة فائقة الأهمية في البولندية: جمع المذكر العاقل (Męskoosobowy) وتليين الصامت الأخير فيه، مقابل جمع غير العاقل!",
      formulas: [
        { labelAr: "جمع المذكر العاقل مقابل الباقي (المعيار الأبرز!)", pattern: "عاقل مذكر (الجمع مع رجل واحد يكفي!): ci nowi studenci (-i/-y مع تليين t→ci, k→cy, r→rzy, ł→li!) | باقي الجمع (نساء/أشياء/حيوانات): te nowe książki / koty (-e!)" },
        { labelAr: "الصفة في حالة الخبر بعد zostać/być!", pattern: "باسم ← Narzędnik (Jestem dobrym nauczycielem) | بالصفة وحدها ← Mianownik (Jestem zmęczony)" },
        { labelAr: "الظروف المشتقة بـ -o و -e", pattern: "dobry → dobrze · zły → źle · szybki → szybko · tani → tanio" },
      ],
      examples: [
        { target: "Nasi dobrzy przyjaciele są bardzo mili, a te stare książki są ciekawe.", phonetic: "/ˈnaɕi ˈdɔbʐɨ pʂɨjaˈtɕɛlɛ/", ar: "أصدقاؤنا الطيبون لطفاء جداً (جمع مذكر عاقل ← dobrzy/mili)، وتلك الكتب القديمة ممتعة (غير عاقل ← stare/ciekawe)." },
        { target: "Mój starszy brat jest znanym lekarzem w Krakowie.", phonetic: "/ˈznanɨm lɛˈkaʐɛm/", ar: "أخي الأكبر طبيب معروف في كراكوف (اسم خبر بعد jest ← Narzędnik: znanym lekarzem!)." },
        { target: "Ten pociąg jedzie wyjątkowo szybko i cicho.", phonetic: "/ˈʂɨpkɔ i ˈtɕixɔ/", ar: "يسير هذا القطار بسرعة وهدوء استثنائيين." },
      ],
      wrong: {
        wrong: "Moi dobre studenci są zmęczone. / On jest dobry lekarz.",
        right: "Moi dobrzy studenci są zmęczeni. / On jest dobrym lekarzem.",
        whyAr: "تأخذ جمع المذكر العاقل صفات لينة (dobrzy, zmęczeni) لا -e؛ والاسم الخبر بعد być يوضع في Narzędnik (dobrym lekarzem).",
      },
      quiz: {
        promptAr: "اختر التطابق الصحيح لعبارة 'الأصدقاء البولنديون الجدد' (عاقل مذكر جمع) مقابل 'السيارات البولندية الجديدة' (غير عاقل جمع):",
        correct: "nowi polscy koledzy · nowe polskie samochody",
        distractors: ["nowe polskie koledzy · nowi polscy samochody", "nowi polskie koledzy · nowe polscy samochody", "nowych polskich koledzy"],
        explanationAr: "تنفرد البولندية بفصل جمع المذكر العاقل (nowi polscy koledzy) عن جميع الجموع الأخرى غير المذكرة العاقلة (nowe polskie samochody).",
      },
    },
    aspectPastHabits: {
      summaryAr: "التمييز الفريد للجنس في الماضي البولندي (-łem/-łam/-liśmy/-łyśmy) والعادات المتكررة بـ często/zwykle و Niedokonany مقابل المكتمل Dokonany.",
      formulas: [
        { labelAr: "تأنيث وتذكير الماضي مع المتكلم!", pattern: "مذكر: czytałem (قرأتُ) · czytałeś · czytał | مؤنث: czytałam · czytałaś · czytała | جمع مذكر عاقل: czytaliśmy vs الباقي: czytałyśmy!" },
        { labelAr: "الزمن المستقبلي المزدوج", pattern: "المكتمل بـ المضارع: Zrobię to jutro (سأنجزه) | الناقص المركب: Będę robić / robił (سأفعل عادةً/باستمرار)" },
        { labelAr: "النبر على المقطع قبل الأخير مع استثناء!", pattern: "czytaliśmy تشدد نبرها على المقطع قبل -liśmy (czytá-liśmy!) أي الثالث من الآخر!" },
      ],
      examples: [
        { target: "Kiedy byłam dzieckiem, często czytałam bajki przed snem.", phonetic: "/ˈbɨwam ... tʂɨˈtawam/", ar: "عندما كنتُ طفلة (بصيغة مؤنث ← byłam/czytałam)، كنتُ أقرأ القصص قبل النوم." },
        { target: "Jutro od rana będziemy przygotowywać prezentację.", phonetic: "/bɛɲˈdʑɛmɨ/", ar: "غداً منذ الصباح سنكون نُعدّ العرض التقديمي (مستقبل ناقص!)." },
        { target: "Napiszę do ciebie wiadomość, jak tylko wrócę.", phonetic: "/naˈpʲiʂɛ/", ar: "سأكتب لك رسالة فور عودتي (فعل مكتمل بصيغة الحاضر = مستقبل منجز!)." },
      ],
      wrong: {
        wrong: "Kobieta powiedziała: Wczoraj byłem w kinie. / Będę napisać list.",
        right: "Kobieta powiedziała: Wczoraj byłam w kinie. / Napiszę list (أو Będę pisać).",
        whyAr: "تتكلم المرأة في الماضي بلاحقة المؤنث -łam/-łabym؛ والمستقبل المركب بـ będę يأخذ الفعل الناقص (Niedokonany) لا المكتمل.",
      },
      quiz: {
        promptAr: "أي خيار صحيح إذا كانت مجموعة من الطالبات (بلا رجال) تقلن 'نحن قرأنا هذا الكتاب أمس'؟",
        correct: "Przeczytałyśmy tę książkę wczoraj.",
        distractors: ["Przeczytaliśmy tę książkę wczoraj.", "Przeczytałam tę książkę wczoraj.", "Przeczytali tę książkę wczoraj."],
        explanationAr: "في جمع الماضي للنساء والأشياء (Niemęskoosobowy) نستخدم -łyśmy لا -liśmy.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "إعراب الأرقام البولندية: قاعدة 2-4 (+ Mianownik جمع) مقابل 5+ (+ Dopełniacz جمع مع فعل مفرد محايد -ło!).",
      formulas: [
        { labelAr: "حكم الأعداد 2, 3, 4 vs 5 فأعلى!", pattern: "2, 3, 4: dwie książki, trzej panowie (رفع جمع وفعل جمع!) | 5 فأعلى (و dużo/kilka/wiele): pięć książek, pięciu studentów (+ Dop جمع وفعل مفرد محايد!)" },
        { labelAr: "تذكّر خمس صيغ للعدد 2!", pattern: "dwa (مذكر غير عاقل ومحايد) · dwie (مؤنث) · dwaj (مذكر عاقل) · dwóch (في 2+ أو Dop) · dwoje (مختلط رجال ونساء!)" },
        { labelAr: "الأعداد الجماعية لـ جنسين مختلطين!", pattern: "dwoje dzieci / troje przyjaciół (عند اختلاط رجال ونساء أو مع 'أطفال' ← أعداد جماعية!)" },
      ],
      examples: [
        { target: "Na spotkaniu było pięciu studentów i trzy studentki.", phonetic: "/ˈbɨwɔ ˈpʲɛɲtɕu stuˈdɛntuf/", ar: "كان في الاجتماع خمسة طلاب (فعل مفرد محايد było مع Dop جمع!) وثلاث طالبات." },
        { target: "Mam dwoje dzieci i dwa małe koty.", phonetic: "/ˈdvɔjɛ ˈdʑɛtɕi/", ar: "لدي طفلان وقطتان صغيرتان." },
        { target: "W sali stoi tylko kilka krzeseł.", phonetic: "/ˈstɔji ˈtɨlkɔ ˈkʲilka/", ar: "يقف في القاعة بضعة كراسٍ فقط (فعل مفرد stoi بعد kilka!)." },
      ],
      wrong: {
        wrong: "Pięć studenci byli w klasie. / Dwa dzieci.",
        right: "Pięciu studentów było w klasie. / Dwoje dzieci.",
        whyAr: "بعد 5 فما فوق يُعرب المعدود في Dopełniacz جمع ويُفرَد الفعل محايداً (było)، ومع dzieci نستخدم العدد الجماعي dwoje/troje.",
      },
      quiz: {
        promptAr: "ما الصيغة السليمة لعبارة 'كان هناك ستة أصدقاء في المقهى' (6 + جمع + ماضي)؟",
        correct: "W kawiarni było sześciu przyjaciół.",
        distractors: ["W kawiarni byli sześć przyjaciele.", "W kawiarni było sześć przyjaciele.", "W kawiarni były sześciu przyjaciół."],
        explanationAr: "الرقم 5 فأعلى مع العاقل المذكر يأخذ sześciu + Dopełniacz جمع + الفعل في المفرد المحايد (było).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "تحكم الأفعال البولندية في الحالات (Rekcja): البقاء في Dopełniacz مع النفي دائماً، وآلة Narzędnik لأفعال الاهتمام، وحروف مثل czekać na.",
      formulas: [
        { labelAr: "قاعدة النفي في البولندية (الـ Dop الإجباري!)", pattern: "كل فعل يتطلب مفعولاً منصوباً (Biernik) يتحول مفعوله وجوباً إلى Dopełniacz عند النفي: Mam czas ↔ Nie mam czasu!" },
        { labelAr: "أشهر تلازمات Narzędnik / Dop", pattern: "interesować się (+ Narzędnik: muzyką) · zajmować się (+ Narz) | szukać (+ Dop) · słuchać (+ Dop) · uczyć się (+ Dop)" },
        { labelAr: "تلازمات بحروف جر", pattern: "czekać na (+ Biernik: na autobus) · dziękować za (+ Biernik) · myśleć o (+ Miejscownik)" },
      ],
      examples: [
        { target: "Lubię kawę, ale dzisiaj nie piję kawy.", phonetic: "/ˈlubjɛ ˈkavɛ ... ɲɛ ˈpʲijɛ ˈkavɨ/", ar: "أحب القهوة (Biernik: kawę)، لكنني اليوم لا أشرب القهوة (نفي ← Dopełniacz: kawy!)." },
        { target: "Interesuję się historią i uczę się języka polskiego.", phonetic: "/intɛrɛˈsujɛ ɕɛ xʲisˈtɔrjɔ̃/", ar: "أهتم بالتاريخ (Narzędnik) وأتعلم اللغة البولندية (Dop: języka polskiego!)." },
        { target: "Dziękuję bardzo za szybką odpowiedź.", phonetic: "/dʑɛŋˈkujɛ za/", ar: "شكراً جزيلاً على الرد السريع." },
      ],
      wrong: {
        wrong: "Nie mam czas. / Uczę się język polski.",
        right: "Nie mam czasu. / Uczę się języka polskiego.",
        whyAr: "النفي يحول Biernik إلى Dopełniacz (czas ← czasu)؛ و uczyć się يفرض Dopełniacz حتى في الإثبات.",
      },
      quiz: {
        promptAr: "كيف يتغير المفعول 'kawa' في جملة: 'لا أشرب قهوة الآن (Nie piję ___)'؟",
        correct: "kawy (حالة Dopełniacz بسبب النفي!)",
        distractors: ["kawę (Biernik — للإثبات فقط)", "kawą (Narzędnik)", "kawie (Celownik)"],
        explanationAr: "من القواعد الصارمة في البولندية تحول المفعول المباشر Biernik إلى Dopełniacz بمجرد نفي الفعل.",
      },
    },
    adverbialClauses: {
      summaryAr: "حكم الأداة الشرطية والغائية «żeby / aby» في إجبار الفعل على صيغة الماضي أو المصدر حسب اتحاد الفاعل أو اختلافه!",
      formulas: [
        { labelAr: "سر الأداة żeby / aby!", pattern: "نفس الفاعل ← żeby + مصدر (Uczę się, żeby dobrze mówić) | فاعلان مختلفان ← żeby + جذر الماضي (Chcę, żebyś tu został — تُلصق -ś/-m/-śmy بـ żeby!)" },
        { labelAr: "الاستدراك والسبب", pattern: "mimo że (رغم أن + جملة) · mimo (+ Dop + اسم: mimo deszczu) · ponieważ / bo (لأن)" },
        { labelAr: "النفي مع żeby", pattern: "żeby nie + Infinitiv / ماضٍ (لكي لا)" },
      ],
      examples: [
        { target: "Chciałbym, żebyś mi pomógł w tym zadaniu.", phonetic: "/ˈxtɕawbɨm ˈʐɛbɨɕ/", ar: "أود أن تساعدني في هذه المهمة (اتصلت نهاية أنت -ś بـ żeby ← żebyś!)." },
        { target: "Uczę się codziennie, żeby mówić płynnie po polsku.", phonetic: "/ˈʐɛbɨ ˈmuvʲitɕ/", ar: "أدرس يومياً لكي أتحدث بطلاقة (نفس الفاعل ← مصدر mówić)." },
        { target: "Mimo złej pogody wyszliśmy na spacer.", phonetic: "/ˈmʲimɔ zwɛj pɔˈɡɔdɨ/", ar: "رغم الطقس السيئ خرجنا للنزهة." },
      ],
      wrong: {
        wrong: "Chcę, żeby ty przyjdziesz jutro.",
        right: "Chcę, żebyś przyszedł (أو przyszła) jutro.",
        whyAr: "عند اختلاف الفاعل، تنفصل علامة الشخص (m/ś/śmy/ście) عن الفعل وتلتصق بـ żeby ويتحول الفعل إلى صيغة الماضي لا المستقبل!",
      },
      quiz: {
        promptAr: "اختر الصيغة السليمة لعبارة 'أريدك أن تعرف ذلك' (نفس الفاعل = لا؛ فاعلان: أنا وأنت مذكر):",
        correct: "Chcę, żebyś to wiedział.",
        distractors: ["Chcę, żeby ty to wiesz.", "Chcę, żebyś to wiedzieć.", "Chcę, że ty to będziesz wiedzieć."],
        explanationAr: "القاعدة البولندية: żeby + نهاية الشخص (-ś) + صيغة الماضي (wiedział/wiedziała).",
      },
    },
    wishesConditionals: {
      summaryAr: "أسلوب التمني والشرط الافتراضي بجُسيم «by» المتحرك (chciałbym, gdybyś, obym!) والتصريف المؤنث/المذكر لـ Gdybym + الماضي.",
      formulas: [
        { labelAr: "أين يلتصق الجسيم 'by'؟", pattern: "مع الجذر الماضي للفعل (chciałbym, poszłaby) أو يلتصق بالرابط Gdyby / Żeby / Oby (Gdybym miał, poszedłbym!)" },
        { labelAr: "النبر الخاص مع by!", pattern: "لاحظ نبر الكلمات: po-SZEDŁ-bym (النبر على المقطع ما قبل by، وليس على by!)" },
        { labelAr: "صيغة التمني بـ Oby / Gdyby tylko", pattern: "Oby się udało! (عسى أن ينجح!) · Chciałbym umieć grać na gitarze." },
      ],
      examples: [
        { target: "Gdybym miał więcej wolnego czasu, nauczyłbym się grać na pianinie.", phonetic: "/ˈɡdɨbɨm mjaw/", ar: "لو كان عندي وقت فراغ أكثر، لتعلمتُ العزف على البيانو." },
        { target: "Czy mógłby pan mówić trochę wolniej?", phonetic: "/tʂɨ ˈmuɡwbɨ pan/", ar: "هل يمكنكم التحدث أبطأ قليلاً؟ (صيغة احترافية لائقة)." },
        { target: "Oby jutro świeciło słońce!", phonetic: "/ˈɔbɨ ˈjutrɔ/", ar: "ليت الشمس تشرق غداً!" },
      ],
      wrong: {
        wrong: "Gdyby ja miał czas, ja bym poszedł. / Ona chciałabyść.",
        right: "Gdybym miał czas, poszedłbym. / Ona chciałaby.",
        whyAr: "تلتصق لاحقة الشخص (-m, -ś, -śmy, -ście) مباشرةً بأداة الشرط gdyby أو بالحرف by ولا تُترك منفصلة في الكلام الفصيح.",
      },
      quiz: {
        promptAr: "كيف تقولين 'كنتُ سأساعدكِ (المتكلمة مؤنث، الفاعل أنا)' بصيغة الشرطية البولندية؟",
        correct: "Pomogłabym ci.",
        distractors: ["Pomógłbym ci.", "Pomogłabyś ci.", "Bym pomogła ci."],
        explanationAr: "مؤنث الجذر الماضي (pomogła) + الجسيم الشرطي المتصل بالضمير (-bym) ← pomogłabym.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "المبني للمجهول البولندي الدقيق بين zostać (+ اسم المفعول المكتمل) و być (+ اسم المفعول الناقص) والتعبير غير الشخصي بـ -no/-to و się.",
      formulas: [
        { labelAr: "المجهول: być vs zostać!", pattern: "zostać + اسم مفعول (حدث وقع وأُنجز: List został wysłany أُرسلت الرسالة!) vs być (حالة دائمة: Sklep jest otwarty المتجر مفتوح الآن!)" },
        { labelAr: "أسلوب العموم بلا فاعل في الماضي بـ -no / -to!", pattern: "Zbudowano nowy most. (بُني جسر جديد من غير ذكر الفاعل — مفعوله يبقى في Biernik: most!)" },
        { labelAr: "التوكيد بـ Właśnie / To ... właśnie", pattern: "To właśnie Piotr znalazł rozwiązanie." },
      ],
      examples: [
        { target: "W zeszłym roku zbudowano tutaj nowoczesną bibliotekę.", phonetic: "/zbudɔˈvanɔ/", ar: "في العام الماضي بُنيت هنا مكتبة حديثة (مبني لغير مسمى بـ -no مع بقاء المفعول bibliotekę منصوباً!)." },
        { target: "Decyzja została podjęta bardzo szybko.", phonetic: "/zɔsˈtawa pɔdˈjɛnta/", ar: "اتُّخذ القرار بسرعة كبيرة." },
        { target: "Jak to się mówi po polsku?", phonetic: "/jak tɔ ɕɛ ˈmuvʲi/", ar: "كيف يُقال هذا بالبولندية؟" },
      ],
      wrong: {
        wrong: "Wczoraj napisano nowy artykuł został.",
        right: "Wczoraj napisano nowy artykuł. (أو Artykuł został napisany wczoraj.)",
        whyAr: "صيغة -no/-to قائمة بذاتها لعدم تسمية الفاعل البشري ولا تجتمع مع zostać.",
      },
      quiz: {
        promptAr: "ما الفرق الدقيق بين 'Mówi się po polsku' و 'Powiedziano to wczoraj'؟",
        correct: "الأولى تعبير عمومي مضارع بـ się ('يُقال')، والثانية ماضٍ منتهٍ لفاعل بشري مجهول بـ -no/-to",
        distractors: ["الثانية صيغة أمر", "الأولى للجمع فقط", "كلاهما للمستقبل البعيد"],
        explanationAr: "اللاحقة -no/-to تصنع أسلوباً حيوياً راقياً في الأخبار والتاريخ لوصف ما فُعل في الماضي دون تعيين الفاعل.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "السوابق الفعلية التي تحول الفعل الناقص إلى مكتمل وتغير معناه جذرياً في البولندية (pisać ← napisać / przepisać / podpisać / zapisać / opisać) والتصغير العاطفي.",
      formulas: [
        { labelAr: "تحولات الجذر الواحد بالسوابق", pattern: "pisać (يكتب) → napisać (يُنهي كتابة) · podpisać (يوقع) · zapisać (يدوّن) · przepisać (ينسخ/يصف دواءً) · opisać (يصف)" },
        { labelAr: "التصغير المرن لكل جنس", pattern: "-ek / -ik (kotek, stolik) · -ka (książeczka, kawka) · -ko (okienko, słonko)" },
        { labelAr: "تطابق الحروف الأجنبية واللواحق", pattern: "-ość (مؤنث دائماً: wolność, radość) · -enie/-anie (محايد: czytanie, pytanie)" },
      ],
      examples: [
        { target: "Proszę podpisać dokument i zapisać swój numer telefonu.", phonetic: "/ˈpɔdpʲisatɕ ... zaˈpʲisatɕ/", ar: "رجاءً وقّع المستند ودوّن رقم هاتفك." },
        { target: "Wypijemy małą kawkę przy tym okrągłym stoliku?", phonetic: "/ˈkafkɛ ... stɔˈlʲiku/", ar: "هل نشرب قهوة صغيرة لطيفة على هذه الطاولة الصغيرة الدائرية؟" },
        { target: "Cierpliwość i systematyczność przynoszą wielką radość.", phonetic: "/tɕɛrˈplʲivɔɕtɕ/", ar: "الصبر والمثابرة يجلبان فرحة كبيرة (كلها مؤنثة بـ -ość!)." },
      ],
      wrong: {
        wrong: "ten radość / ta pytanie",
        right: "ta radość (مؤنث بـ -ość) / to pytanie (محايد بـ -anie)",
        whyAr: "الأسماء المنتهية بـ -ość دائماً مؤنثة (ta)، والأسماء الفعلية بـ -nie/-cie دائماً محايدة (to).",
      },
      quiz: {
        promptAr: "أي كلمة بولندية مما يلي جنسها دائماً 'مؤنث (ta)' بحكم لاحقتها الصرفية؟",
        correct: "możliwość / wolność / wartość (-ość)",
        distractors: ["czytanie / spotkanie (-anie)", "krzesło / okno (-o)", "stolik / kotek (-ik/-ek)"],
        explanationAr: "جميع الأسماء المجردة ذات اللاحقة -ość مؤنثة قياسياً، بينما الأسماء المصدرية بـ -anie/-enie محايدة.",
      },
    },
    punctuationMechanics: {
      summaryAr: "إملاء البولندية المعقد: ثنائيات الصوامت المتماثلة نطقاً والمختلفة كتابةً (ó vs u، rz vs ż، ch vs h)، والفاصلة الصارمة قبل że و żeby و który.",
      formulas: [
        { labelAr: "مفتاح الإملاء التبادلي (Wymiana!)", pattern: "اكتب ó إذا تبدلت في تصريف آخر إلى o/e (stół ← stoły, mój ← moje) | واكتب rz إذا تبدلت إلى r (morze ← morski, rowerzysta ← rower)!" },
        { labelAr: "موضع الفاصلة الإلزامي", pattern: "قبل كل من: że, żeby, który, bo, ponieważ, ale, lecz, chociaż — ولا فاصلة قبل 'i' أو 'lub' المفردتين!" },
        { labelAr: "حذف كَبر الحرف في أيام/لغات وكتابة 'nie'!", pattern: "nie مع الأفعال = منفصلة (nie wiem) | nie مع الصفات والأسماء = متصلة (niemiły, nieszczęście)!" },
      ],
      examples: [
        { target: "Nie wiem, czy ten stół stoi nad morzem już od dawna.", phonetic: "/ɲɛ vʲɛm ... stuw ... ˈmɔʐɛm/", ar: "لا أعلم (nie منفصلة + فاصلة قبل czy) إن كانت هذه الطاولة (stół←stoły) عند البحر (morze←morski)." },
        { target: "To jest niemożliwe, ale spróbujemy jeszcze raz.", phonetic: "/ɲɛmɔʐˈlʲivɛ/", ar: "هذا مستحيل (nie متصلة بالصفة!)، لكننا سنحاول مجدداً (فاصلة قبل ale)." },
        { target: "W poniedziałek mówimy po polsku i po angielsku.", phonetic: "/pɔɲɛˈdʑawɛk/", ar: "يوم الإثنين نتحدث البولندية والإنجليزية (حروف صغيرة للأيام واللغات وبلا فاصلة قبل i)." },
      ],
      wrong: {
        wrong: "niewiem czy stul jest duży ale jest nie ładny.",
        right: "Nie wiem, czy stół jest duży, ale nie jest ładny (أو jest nieładny).",
        whyAr: "تُفصل nie عن الأفعال (nie wiem) وتُوصل بالصفات (nieładny)؛ وتكتب stół بالـ ó لظهور o في stoły؛ وتوضع الفواصل قبل czy و ale.",
      },
      quiz: {
        promptAr: "أي خيار يطبّق قاعدة كتابة أداة النفي 'nie' بصورة صحيحة في البولندية؟",
        correct: "nie rozumiem (منفصلة مع الفعل) · niedobry (متصلة مع الصفة)",
        distractors: ["nierozumiem · nie dobry", "nierozumiem · niedobry", "nie rozumiem · nie dobry"],
        explanationAr: "تُكتب nie منفصلةً قبل الأفعال (باستثناء قلة جامدة كـ nienawidzić)، ومتصلةً مع الأسماء والصفات الموصوفة في الدرجة العادية.",
      },
    },
  },
  {
    lang: "uk",
    nameAr: "الأوكرانية",
    pronounMatrix: {
      summaryAr: "الضمائر الأوكرانية في الحالات السبع مع سقوط نون قبل الغائب في حالة عدم التقاء صائت أحياناً وتفريق він/його ← у нього / до нього.",
      formulas: [
        { labelAr: "تحول ن في الغائب بعد حروف الجر!", pattern: "його/її/їх → до нього, від неї, з ними (أو عند الأداء في التملك: у нього є / у неї є!)" },
        { labelAr: "الضمير الشامل अपना / свій", pattern: "Я люблю своє місто. (للملكية العائدة للفاعل مهما كان شخصه)" },
        { labelAr: "النكرة والتعيين بـ -сь مقابل -небудь", pattern: "хтось (أحدهم المجهول) · хто-небудь / будь-хто (أيّ أحد كان)" },
      ],
      examples: [
        { target: "У нього є цікава ідея, але він тримає її при собі.", phonetic: "/u ˈnʲɔɦɔ jɛ/", ar: "لديه فكرة شيقة، لكنه يحتفظ بها لنفسه." },
        { target: "Візьми із собою свій паспорт і телефон.", phonetic: "/vʲizʲˈmɪ iz sɔˈbɔju/", ar: "خذ معك جواز سفرك وهاتفك." },
        { target: "Зателефонуйте будь ласка комусь із менеджерів.", phonetic: "/kɔˈmusʲ/", ar: "اتصلوا من فضلكم بأحد المديرين." },
      ],
      wrong: {
        wrong: "У його є машина. / Я йду до її.",
        right: "У нього є машина. / Я йду до неї.",
        whyAr: "حروف الجر تجلب ن قبل ضمير الغائب في الأوكرانية أيضاً: у нього، у неї، до них، з ним.",
      },
      quiz: {
        promptAr: "اختر الضمير الأوكراني الصحيح في عبارة 'لديها وقت (عبارة الملكية بـ У + Родовий відмінок)':",
        correct: "У неї є час.",
        distractors: ["У її є час.", "У вона є час.", "У їй є час."],
        explanationAr: "يستعمل الضمير المؤنث الغائب بعد حرف الجر у في حالة الملكية بزيادة н: у неї.",
      },
    },
    questionMatrix: {
      summaryAr: "صيغة الاستفهام بـ Чи (أو الخالية بالتنغيم)، والنداء المباشر للأسماء والصفات في صيغة Кличний відмінок الفريدة في السلافية المعاصرة!",
      formulas: [
        { labelAr: "صيغة النداء (Кличний відмінок - الحالة السابعة الحية!)", pattern: "Друже! (يا صديقي!) · Мамо! · Брате! · Пане Тарасе! · Олено! (إلزامية عند مخاطبة أي شخص!)" },
        { labelAr: "سؤال نعم/لا و التساؤل الحائر", pattern: "Чи знаєте ви...? (هل تعرفون...) · А як щодо...? · Чи не так?" },
        { labelAr: "التنقل في الاستفهام المكاني", pattern: "Де (أين — ثبات) · Куди (إلى أين — حركة) · Звідки (من أين)" },
      ],
      examples: [
        { target: "Пане Андрію, чи не підкажете, де тут зупинка?", phonetic: "/ˈpanɛ anˈdriju/", ar: "يا سيد أندريي (حالة النداء!)، هلا تخبرني أين الموقف هنا؟" },
        { target: "Мамо, куди ти поклала мої ключі?", phonetic: "/ˈmamɔ kuˈdɪ/", ar: "يا أمي (مامو نداء!)، إلى أين وضعتِ مفاتيحي؟" },
        { target: "Звідки ви приїхали і скільки часу тут будете?", phonetic: "/ˈzvʲidkɪ/", ar: "من أين جئتم وكم من الوقت ستبقون هنا؟" },
      ],
      wrong: {
        wrong: "Привіт, друг! Де ти йдеш? (تجاهل حالة النداء، وخلط Де مع Куди)",
        right: "Привіт, друже! Куди ти йдеш?",
        whyAr: "في الأوكرانية الفصحى تُستعمل حالة النداء الحية دوماً مع المخاطب (друже, колего, Іване)، وللوجهة الحركية نستخدم Куди لا Де.",
      },
      quiz: {
        promptAr: "أي خيار يُظهر حالة النداء الأوكرانية الصحيحة (Кличний відмінок) عند مخاطبة 'брат (أخ)' و 'сестра (أخت)' و 'друг (صديق)'؟",
        correct: "брате! · сестро! · друже!",
        distractors: ["брат! · сестра! · друг!", "брата! · сестру! · друга!", "брату! · сестрі! · другу!"],
        explanationAr: "تأخذ حالة النداء في الأوكرانية نهايات -е/-у للمذكر و -о/-е للمؤنث، مع تناوب گ/ж في друг ← друже!",
      },
    },
    prepositionsMatrix: {
      summaryAr: "قواعد التناوب الصوتي «у / в» و «і / й / з / із / зі» في الأوكرانية لمنع التقاء السواكن وتحقيق الانسياب الموسيقي (Милозвучність)!",
      formulas: [
        { labelAr: "قانون الانسياب الصوتي у مقابل в (نفس المعنى!)", pattern: "بين ساكنين أو أول الجملة قبل ساكن ← у (Я живу у Львові) | بين صائتين أو بعد صائت ← в (Вона була в Києві)!" },
        { labelAr: "تبدّل з / із / зі (حرف من/مع)", pattern: "عادي ← з | بين سواكن أو قبل с/ш/з/ч ← із / зі (зі школи، зі мною، із друзями)!" },
        { labelAr: "الأزمنة وحالة Місцевий", pattern: "о восьмій годині (الساعة بـ о + Місцевий!) · у понеділок (الأيام بـ у + Знахідний)" },
      ],
      examples: [
        { target: "Вона працює у Львові, а він живе в Одесі.", phonetic: "/prɐˈt͡sʲujɛ u lʲˈvɔvʲi ... v ɔˈdɛsʲi/", ar: "هي تعمل في لفيف (قُبلт у لأن слово Львові يبدأ بسواكن وتسبقها علة/ساكن، وأوديسا بصائت ← в!)." },
        { target: "Зустрінемося о дев'ятій годині біля входу.", phonetic: "/ɔ dɛˈvjɑtʲij/", ar: "نلتقي في الساعة التاسعة عند المدخل (الساعة بحرف о!)." },
        { target: "Зі мною завжди маленький словник.", phonetic: "/zʲi ˈmnɔju/", ar: "معي دائماً قاموس صغير." },
      ],
      wrong: {
        wrong: "В Лvivі в мене в неділю в 5 годин. (نسيان Милозвучність و حرف الساعة о)",
        right: "У Львові в мене в неділю о п'ятій годині.",
        whyAr: "يُمنع تكديس السواكن في الأوكرانية فيُختار у قبل تجمعات السواكن (у Львові)، والساعات تسبق بحرف الجر о دائماً (о п'ятій).",
      },
      quiz: {
        promptAr: "أي حرف جر يسبق الساعة المحددة في الأوكرانية مثل 'في الساعة الثالثة تماماً'؟",
        correct: "о (о третій годині)",
        distractors: ["в (в три години)", "на (на третю)", "з (з трьох)"],
        explanationAr: "الساعات في الأوكرانية القياسية تُصاغ بـ о/об (ob перед одинадцять) متبوعة بالعدد الترتيبي المؤنث في Місцевий: о третій.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "الأشكال الناعمة والصلبة للصفات الأوكرانية، وقاعدة عدم تطويل -ій/-ій مقابل -ий، وتكوين المقارنة بـ -іший / більш لا самой!",
      formulas: [
        { labelAr: "فصيلة صفات ناعمة (-ній) vs صلبة (-ий)", pattern: "синій (أزرق ← синя، синє، сині) vs новий (جديد ← нова، нове، нові)" },
        { labelAr: "التفضيل الأعلى بـ най- لا самий!", pattern: "найкращий (الأفضل) · найцікавіший (الأكثر تشويقاً) · щонайменше (على الأقل) — كلمة واحدة!" },
        { labelAr: "الظرف ومقارنة الظروف", pattern: "швидко → швидше · добре → краще (وليس лучше!) · багато → більше" },
      ],
      examples: [
        { target: "Це найкращий і найсучасніший музей у місті.", phonetic: "/najˈkrɑʃt͡ʃɪj/", ar: "هذا أفضل وأحدث متحف في المدينة (السابقة най- بدلاً من الخلط بالعامي самий!)." },
        { target: "Вона одягла синє пальто й зелену сукню.", phonetic: "/ˈsɪnʲɛ pɐlʲˈtɔ/", ar: "ارتدت معطفاً أزرق (ناعم ← синє) وفستاناً أخضر." },
        { target: "Сьогодні ми зробили завдання набагато швидше.", phonetic: "/nɐbɐˈɦɑtɔ ˈʃvɪdʃɛ/", ar: "اليوم أنجزنا المهمة أسرع بكثير." },
      ],
      wrong: {
        wrong: "самий кращий день (كالك روسي!) / синєй небі.",
        right: "найкращий день / у синьому небі.",
        whyAr: "تستعمل الأوكرانية الفصحى السابقة най- حصراً لصيغة التفضيل الأعلى ولا تقبل كلمة самий مع الصفة.",
      },
      quiz: {
        promptAr: "ما صيغة التفضيل الأعلى السليمة في الأوكرانية الفصحى لمعنى 'الأكثر أهمية' (важливий)؟",
        correct: "найважливіший",
        distractors: ["самий важливий", "більш найважливіший", "очень важливий"],
        explanationAr: "تُبنى صيغة التفضيل الأعلى بإلصاق السابقة най- بصيغة المقارنة (-іший/-ший).",
      },
    },
    aspectPastHabits: {
      summaryAr: "الزمن المستقبلي الفريد في السلافية: المستقبل البسيط المُركّب المنتهي بـ -му/-меш/-ме (робитиму = سأفعل!) بالإضافة إلى буду روбити!",
      formulas: [
        { labelAr: "المستقبل التركيبي الناقص (الأصيل الأوكراني!)", pattern: "المصدر + -му/-меш/-ме/-мемо/-мете/-муть: писатиму (سأكتب) · читатимемо (سنقرأ) = буду читати!" },
        { labelAr: "التناوب في الماضي المذكر", pattern: "читав (قرأ) — يتغير -л إلى -в في المذكر المفرد، وتبقى -л- في المؤنث (читала) والجمع (читали)!" },
        { labelAr: "العادة والانتهاء", pattern: "раніше я часто ходив туди (ناقص للعادة) vs нарешті зробив (مكتمل للإنجاز)" },
      ],
      examples: [
        { target: "Завтра я працюватиму вдома й готуватиму доповідь.", phonetic: "/prɐt͡sʲʊˈvɑtɪmu/", ar: "غداً سأعمل في البيت وسأُعدّ التقرير (صيغة -тиму الفصيحة الأوكرانية!)." },
        { target: "Мій брат прочитав цю книгу за два вечори.", phonetic: "/prɔt͡ʃɪˈtɑw/", ar: "قرأ أخي هذا الكتاب في مساءين (نهاية -в!)." },
        { target: "У дитинстві ми щоліта їздили до бабусі в село.", phonetic: "/ʃt͡ʃɔˈlʲitɑ ˈjizdɪlɪ/", ar: "في الطفولة كنا نسافر كل صيف إلى جدتنا في القرية." },
      ],
      wrong: {
        wrong: "Завтра я буду прочитати лист. / Він читал книгу.",
        right: "Завтра я прочитаю лист (أو читатиму / буду читати). / Він читав книгу.",
        whyAr: "لا يُستخدم المساعد буду أبداً مع الفعل المكتمل (прочитати)، وتُكتب نهاية المذكر الماضي بـ -в لا -л.",
      },
      quiz: {
        promptAr: "أي خيار يُعد صيغة مستقبلية ناقصة سليمة وأصيلة في الأوكرانية لفعل 'відпочивати (يرتاح)'؟",
        correct: "Я відпочиватиму (أو Я буду відпочивати)",
        distractors: ["Я відпочинув буду", "Я буду відпочити", "Я відпочинуму"],
        explanationAr: "تسمح الأوكرانية بالصيغتين: التحليلية (буду + مصدر ناقص) والتركيبية (المصدر الناقص + му/меш/ме).",
      },
    },
    quantifiersAgreement: {
      summaryAr: "إعراب الأعداد في الأوكرانية (قاعدة 2-4 + الرفع الجمع لا المفرد المجرور!) ووجوب جمع الكلمات مع الإمالة الإعرابية من 5 فأعلى.",
      formulas: [
        { labelAr: "فارق جوهري عن الروسية مع 2، 3، 4!", pattern: "في الأوكرانية: два брати / три книги / чотири вікна (Називний відмінок الجمع مع نقل النبر!) وليس مضاف إليه مفرد!" },
        { labelAr: "5 فأعلى و багато/кілька", pattern: "п'ять книжок · десять студентів · багато людей (Родовий جمع + فعل مفرد محايد: було!)" },
        { labelAr: "два (مذكر ومحايد) vs дві (مؤنث)", pattern: "два столи / два вікна vs дві книжки / дві хвилини" },
      ],
      examples: [
        { target: "На столі лежать три книжки й дві ручки.", phonetic: "/trɪ ˈknɪʒkɪ j dvʲi ˈrut͡ʃkɪ/", ar: "على الطاولة ثلاثة كتب وقلمان (فعل جمع лежать مع ٢-٤!)." },
        { target: "Сьогодні прийшло сім нових студентів.", phonetic: "/prɪjˈʃlɔ sʲim/", ar: "حضر اليوم سبعة طلاب جدد (فعل مفرد محايد прийшло مع ٧!)." },
        { target: "У нас є два квитки на вечірній сеанс.", phonetic: "/dvɑ kvɪtˈkɪ/", ar: "لدينا تذكرتان للعرض المسائي." },
      ],
      wrong: {
        wrong: "два книжки / три студента (تقليد الروسية في المفرد المضاف إليه بدل الجمع الأوكراني)",
        right: "дві книжки / три студенти",
        whyAr: "تجمع الأوكرانية المعدود بعد ٢ و ٣ و ٤ في حالة الرفع الجمع (два дні، три роки، чотири студенти) لا المضاف المفرد.",
      },
      quiz: {
        promptAr: "ما الصيغة الأوكرانية السليمة لعبارة 'ثلاث سنوات' و 'ثلاث مدن (місто محايد ← جمعها міста)'؟",
        correct: "три роки · три міста (رفع الجمع!)",
        distractors: ["три року · три міст", "три років · три міст", "трьох роки · трьох міст"],
        explanationAr: "على عكس الروسية، تطلب الأرقام ٢ و ٣ و ٤ في الأوكرانية حالة الرفع الجمع للمعدود (роки، міста، книги).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "إدارة الأفعال الأوكرانية وتجنب الكالكات الشائعة: дякувати (+ Давальний لك: Дякую вам لا вас!)، чекати на (+ Знахідний)، і сміятися з.",
      formulas: [
        { labelAr: "فعل الشكر والتهنئة بالضبط الدلالي!", pattern: "дякувати кому? (+ Dative: Дякую тобі، Дякую вам — لا вас!) · вибачати кому? (أعذر لك!)" },
        { labelAr: "حروف الجر الفارقة", pattern: "сміятися з кого (يضحك على — بـ з!) · чекати на (+ Знахідний أو Родовий) · хворіти на (+ Знах: хворіти на грип)" },
        { labelAr: "التعلم والاهتمام", pattern: "вчитися чого / навчатися (+ Dative: في مهنة/لغة!) · цікавитися (+ Орудний: музикою)" },
      ],
      examples: [
        { target: "Щиро дякую вам за допомогу й підтримку!", phonetic: "/ˈdʲɑkuju vɑm zɑ/", ar: "أشكركم بصدق على المساعدة والدعم (вам بالـ Давальний لا вас!)." },
        { target: "Він часто сміється з моїх жартів, але по-доброму.", phonetic: "/smʲiˈjɛt͡sʲːɑ z mɔˈjix/", ar: "غالباً ما يضحك من نكاتي، لكن بود." },
        { target: "Я цікавлюся українською архітектурою та культурою.", phonetic: "/t͡sʲiˈkɑwlʲusʲɑ/", ar: "أنا مهتم بالعمارة والثقافة الأوكرانية." },
      ],
      wrong: {
        wrong: "Дякую вас! / Вибачте мене (إذا قصدت: اعذروني = Вибачте мені).",
        right: "Дякую вам! / Вибачте мені!",
        whyAr: "يتطلب الفعل дякувати وكذلك вибачати حالة المقصود (Давальний: вам، тобі، мені، колегам).",
      },
      quiz: {
        promptAr: "ما الصيغة السليمة لعبارة 'شكراً لك يا صديقي' باستعمال ضمير المخاطب المفرد 'ти'؟",
        correct: "Дякую тобі, друже!",
        distractors: ["Дякую тебе, друг!", "Дякую ти, друже!", "Дякую на тебе!"],
        explanationAr: "الفعل дякувати يحكم الحالة المقصودة Давальний (кому? — тобі)؛ وصديق بالنداء друже.",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط الظرفية الأوكرانية الأصيلة (тому що, оскільки, хоча, незважаючи на, щоб + ماضٍ/مصدر) وتأكيد عدم استخدام попри للضد بغير مكانها.",
      formulas: [
        { labelAr: "الغاية مع żeby/щоб", pattern: "نفس الفاعل ← щоб + مصدر | فاعلان مختلفان ← щоб + صيغة الماضي: Я хочу, щоб ти прийшов!" },
        { labelAr: "السبب والنتيجة", pattern: "тому що (وسط غالباً) · оскільки / позаяк (بداية الجملة = بما أن) · отже (لذلك/إذاً)" },
        { labelAr: "الاستدراك بالجملة والاسم", pattern: "хоча / хоч (على الرغم من أن + جملة) · попри (+ Знахідний) / незважаючи на + اسم" },
      ],
      examples: [
        { target: "Попри дощову погоду, ми чудово провели час у Карпатах.", phonetic: "/ˈpɔprɪ dɔʃt͡ʃɔˈvu/", ar: "على الرغم من الطقس الممطر، قضينا وقتاً رائعاً في الكاربات (попри + Знахідний!)." },
        { target: "Оскільки часу обмаль, перейдімо до головного питання.", phonetic: "/ɔsˈkʲilʲkɪ ˈt͡ʃɑsu/", ar: "بما أن الوقت ضيق، فلننتقل إلى المسألة الرئيسية." },
        { target: "Напиши список, щоб нічого не забути в магазині.", phonetic: "/ʃt͡ʃɔb nʲiˈt͡ʃɔɦɔ nɛ zɑˈbutɪ/", ar: "اكتب قائمةً كي لا تنسى شيئاً في المتجر." },
      ],
      wrong: {
        wrong: "Тому що йшов дощ, ми залишились. (الأفصح وضع Оскільки في الصدر وتقسيم 'тому, що' أحياناً للتوكيد لا بغير توطئة) / Попри дощ, хоча...",
        right: "Оскільки йшов дощ, ми залишилися вдома.",
        whyAr: "تتصدر оскільки و через те що الجملة بأناقة، و попри تتبعها اسم منصوب بينما хоча تتبعها جملة فعلية.",
      },
      quiz: {
        promptAr: "أي أداة استدراك أوكرانية تأتي متبوعةً باسمٍ منصوب (لا جملة كاملة) بمعنى 'على الرغم من (despite)'؟",
        correct: "попри (+ Знахідний: попри труднощі)",
        distractors: ["хоча", "оскільки", "тому що"],
        explanationAr: "حرف الجر попри يُعادل despite فيُتبع باسم منصوب (попри втому)، بينما хоча أداة ربط لجملة فعلية.",
      },
    },
    wishesConditionals: {
      summaryAr: "صياغة الشرط غير الواقعي والتمني بالأداة б / би (متحركة صوتياً!) وصيغ الدعاء والتمني الخالصة بـ Бодай / Хай / Якби.",
      formulas: [
        { labelAr: "قاعدة б مقابل би في الشرط!", pattern: "بعد صائت ← б (якщо б, я б хотів, вона б сказала) | بعد ساكن ← би (він би, якби، хотів би)!" },
        { labelAr: "التمني والشرط المستحيل", pattern: "Якби я знав, я б не пішов! · От якби...! (يا ليت!)" },
        { labelAr: "الأمنية بـ Нехай / Хай + الحاضر/المستقبل!", pattern: "Хай щастить! (حظاً موفقاً!) · Нехай здійсняться мрії! (فلتتحقق الأحلام!)" },
      ],
      examples: [
        { target: "Якби в мене було більше часу, я б вивчив ще одну мову.", phonetic: "/jɑkˈbɪ ... jɑ b ˈvɪwt͡ʃɪw/", ar: "لو كان لدي وقت أكثر، لتعلمتُ لغةً إضافية (би مدمجة في якби، و б بعد الصائت я!)." },
        { target: "Чи не могли б ви зачинити вікно, будь ласка?", phonetic: "/t͡ʃɪ nɛ mɔɦˈlɪ b vɪ/", ar: "هلّا تفضلتم بإغلاق النافذة من فضلكم؟ (صيغة طلب راقية!)." },
        { target: "Хай завжди буде мир і радість у вашому домі!", phonetic: "/xɑj ˈzɑwʒdɪ ˈbudɛ/", ar: "ليكن هناك دائماً سلام وفرح في بيتكم!" },
      ],
      wrong: {
        wrong: "Він б прийшов. / Вона би прийшла.",
        right: "Він би прийшов. / Вона б прийшла.",
        whyAr: "يلتزم الأوكرانيون بتبديل би (بعد ساكن مثل він/прийшов) و б (بعد صائت مثل вона/я).",
      },
      quiz: {
        promptAr: "اختر الجملة التي تطبق قاعدة 'б مقابل би' الصحيحة صوتياً:",
        correct: "Вона б хотіла прийти, але він би не встиг.",
        distractors: ["Вона би хотіла, але він б не встиг.", "Вона б хотіла, але він б не встиг.", "Він я б хотів прийти."],
        explanationAr: "بعد الصائت (вона) نستعمل б، وبعد الساكن (він) نستعمل би تحقيقاً للانسيابية الصوتية.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "القاعدة الأوكرانية الصارمة لمكافحة الصيغ النشطة الخاطئة باسم الفاعل (-учий/-ючий!) واستخدام الجملة الموصولية بـ який أو الشكل غير الشخصي بـ -но/-то!",
      formulas: [
        { labelAr: "تجنب اسم الفاعل الحاضر -учий/-ючий (غير فصيح قياسياً!)", pattern: "لا تقل: читаючий студент ← قل: студент, який читає (أو صفات -альний / читальний للمهنة)!" },
        { labelAr: "المجهول والأحداث المنجزة بـ -но/-то", pattern: "Лист надіслано вчора. (أُرسلت الرسالة أمس — без ذِكر فاعل، مع بقاء المفعول منصوباً или مرفوعاً: Листа надіслано!)" },
        { labelAr: "الحال الفعلية (Дієприслівник)", pattern: "-учи/-ючи (читаючи = أثناء القراءة) · -вши (прочитавши = بعد أن قرأ)" },
      ],
      examples: [
        { target: "Прочитавши інструкцію, ми швидко зібрали пристрій.", phonetic: "/prɔt͡ʃɪˈtɑwʃɪ/", ar: "بعد أن قرأنا التعليمات، جمعنا الجهاز بسرعة." },
        { target: "Люди, які вивчають мови, тренують свою пам'ять.", phonetic: "/ˈlʲudɪ jɑˈkɪ vɪwˈt͡ʃɑjutʲ/", ar: "الناس الذين يتعلمون اللغات يدربون ذاكرتهم (جملة який بدل اسم الفاعل!)." },
        { target: "У нашому районі нещодавно відкрито нову школу.", phonetic: "/vʲidˈkrɪtɔ nɔˈvu ˈʃkɔlu/", ar: "فُتحت مؤخراً مدرسة جديدة في حينا (بـ -то + المفعول المنصوب!)." },
      ],
      wrong: {
        wrong: "Студент, працюючий у банку... (صيغة مستعارة غير مقبولة في الفصحى الحديثة!)",
        right: "Студент, який працює у банку...",
        whyAr: "تتجنب الأوكرانية المعيارية المعاصرة أسماء الفاعل المنتهية بـ -учий/-ючий وتستعيض عنها بـ який + فعل أو بصيغة الحال.",
      },
      quiz: {
        promptAr: "كيف تصوغ الأوكرانية الفصحى المعاصرة معنى 'الزبون المنتظر في الصالة' بدلاً من الصفة المستحدثة 'чекаючий клієнт'؟",
        correct: "Клієнт, який чекає в залі",
        distractors: ["Чекаючий клієнт у залі", "Клієнт що чекано в залі", "Чекавши клієнт в залі"],
        explanationAr: "استعمال الجملة الموصولية بـ який/що (الذي ينتظر) هو الأسلوب الأنيق والأصيل في الأوكرانية القياسية.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "البدائل الصوتية الداخلية للأوكرانية عند الاشتقاق والإعراب: تبدّل і ← о/е، وتبدّل г/к/х ← з/ц/с (у дорозі, в оці, на вусі!) و -ство.",
      formulas: [
        { labelAr: "التبدل المثلث السحري г/к/х أمام -і!", pattern: "г → з (нога → на нозі · дорога → на дорозі!) · к → ц (рука → у руці · бік → на боці!) · х → с (вухо → у вусі!)" },
        { labelAr: "إيالة المقطع المغلق і ← о/е", pattern: "стіл (طاولة) → стола · ніч → ночі · Київ → Києва · Львів → Львова!" },
        { labelAr: "المعاني الدالة باللاحقة -ство و -ість", pattern: "братерство · суспільство (محايد) · радість · можливість (مؤنث ← التبديل في المضاف: радості لا رادوسيا!)" },
      ],
      examples: [
        { target: "Я йду по дорозі в Києві та тримаю сумку в руці.", phonetic: "/pɔ dɔˈrɔzʲi w ˈkɪjɛvʲi ... w ruˈt͡sʲi/", ar: "أمشي على الطريق (дорога←дорозі) في كييف (Київ←Києві) وأحمل الحقيبة في يدي (рука←руці!)." },
        { target: "У Львові зараз дуже сонячно й затишно.", phonetic: "/u lʲˈvɔvʲi/", ar: "في لفيف الآن الجو مشمس ومريح جداً (Львів ← Львові)." },
        { target: "Його щирість і працьовитість викликають повагу.", phonetic: "/ˈʃt͡ʃɪrʲisʲtʲ/", ar: "صدقه واجتهاده يثيران الاحترام." },
      ],
      wrong: {
        wrong: "у рукі / на дорогі / у Львіве",
        right: "у руці / на дорозі / у Львові",
        whyAr: "من أرسخ قوانين الأوكرانية التاريخية: تليّن الصوامت الحلقية г/к/х قبل علامة الموضع -і لتصبح з/ц/с؛ ويتبدل і في المقطع المغلق إلى о/е بمجرد انفتاحه.",
      },
      quiz: {
        promptAr: "ما الصيغة السليمة للاسم 'ріка / річка' (نهر) و 'допомога' (مساعدة) بعد حرف الجر 'у' في حالة Місцевий؟",
        correct: "у річці · у допомозі",
        distractors: ["у річкі · у допомогі", "у річсі · у допомосі", "у річця · у допоможа"],
        explanationAr: "к تتحول إلى ц (у річці)، و г تتحول إلى з (у допомозі، на нозі).",
      },
    },
    punctuationMechanics: {
      summaryAr: "الضوابط الإملائية في الأوكرانية الحديثة (Правопис 2019): قواعد الفاصلة العلوية Апостроф (') قبل я, ю, є, ї بعد ب/پ/م/ف/و/ر، واستخدام حروف گ و ї!",
      formulas: [
        { labelAr: "متى يُكتب الأپوستروف (')؟", pattern: "بعد السواكن الشفوية (б, п, в, м, ф) والـ р في المقطع القاسي قبل я, ю, є, ї: п'ять, ім'я, сім'я, кар'єра, м'ясо (ومع البادئات: з'їзд, під'їзд)!" },
        { labelAr: "حرف ґ مقابل г!", pattern: "г صوت حلقي جهري /ɦ/ (година, місто گ/غ؟ غالباً هـ مفخمة) | ґ صوت انفجاري صلب /ɡ/ (ґудзик زر، аґрус، ґрунт تربة)!" },
        { labelAr: "غياب علامة التصلب ъ كلياً!", pattern: "لا يوجد الحرف الروسي ъ في الأبجدية الأوكرانية؛ يحل محله الأپوستروف (') دوماً، وتُلفظ الـ ї دائماً /ji/ (Україна)!" },
      ],
      examples: [
        { target: "Сім'я зібралася в неділю о п'ятій на святковий обід.", phonetic: "/sʲimˈjɑ ... pˈjɑtʲij/", ar: "اجتمعت العائلة يوم الأحد في الخامسة على غداء احتفالي (الأبوستروف في сім'я و п'ятій!)." },
        { target: "На моєму пальті відірвався зелений ґудзик.", phonetic: "/ˈɡud͡zɪk/", ar: "انقطع زرٌّ أخضر في معطفي (ґ الانفجارية الصلبة!)." },
        { target: "Я під'їхав до під'їзду з великим м'ячем.", phonetic: "/pʲidˈjixɐw ... mjɑˈt͡ʃɛm/", ar: "اقتربتُ بسيارتي من المدخل بكرة كبيرة." },
      ],
      wrong: {
        wrong: "пять / сімя / зїзд / Украіна",
        right: "п'ять / сім'я / з'їзд / Україна",
        whyAr: "تتطلب الفاصلة العلوية فصل الصامت القاسي عن الصوت المركب، وتكتب ї في Україна لتُلفظ /ji/.",
      },
      quiz: {
        promptAr: "أي مجموعة كلمات ملتزمة بقواعد الأپوستروف (') الصحيحة في الأوكرانية؟",
        correct: "ім'я · сім'я · п'ять · здоров'я · з'їзд",
        distractors: ["імья · сімя · пять · здоровя · зъїзд", "им'я · сїм'я · п'ят · здоров'я · зїзд", "ім'я · сім'я · пьять · здоров'я · з'ізд"],
        explanationAr: "تستبدل الأوكرانية الحرف الصلب القديم ъ واللين قبل الصوائت المزدوجة في الحالات القياسية برمز الأپوستروف (').",
      },
    },
  },
  {
    lang: "cs",
    nameAr: "التشيكية",
    pronounMatrix: {
      summaryAr: "الضمائر التشيكية وموضع الضمائر القصيرة الصارم في المرتبة الثانية من الجملة (Pravidlo druhé pozice / Wackernagel!)، والضمير الانعكاسي se/si في الموقع الثاني!",
      formulas: [
        { labelAr: "القاعدة الصارمة للموقع الثاني (2. pozice!)", pattern: "جميع الضمائر القصيرة (se, si, mi, tě, ho, mu) + المساعد (jsem, jsi, by) تلتزم دائماً بالمرتبة الثانية! الترتيب الداخلي: المساعد ← se/si ← Dat ← Acc!" },
        { labelAr: "الدمج في المخاطب الممنوع التكرار: jsi + se = ses / jsi + si = sis!", pattern: "هل غسلت يديك؟ ← Umyl ses? (وليس Umyl jsi se!) · Koupil sis lístek? (لا jsi si!)" },
        { labelAr: "حرف n- في الغائب بعد حرف جر", pattern: "bez něj (بدونه) · pro ni (لها) · s nimi (معهم) · o něm (عنه)" },
      ],
      examples: [
        { target: "Včera jsem se mu to snažil vysvětlit.", phonetic: "/ˈftʃɛra jsɛm sɛ mu tɔ/", ar: "أمس حاولتُ أن أشرح له ذلك (انظر للترتيب الذهبي بالمرتبة الثانية: jsem ← se ← mu ← to!)." },
        { target: "Už ses na tu zkoušku dobře připravil?", phonetic: "/uʃ sɛs na tu ˈzkouʃku/", ar: "هل استعددتَ جيداً بالفعل لذلك الامتحان؟ (jsi + se = ses!)." },
        { target: "Jdu s ním do kina a pak si k němu sednu.", phonetic: "/s ɲiːm ... k ɲɛmu/", ar: "أذهب معه إلى السينما ثم أجلس عنده." },
      ],
      wrong: {
        wrong: "Včera jsem vysvětlil se to mu. / Jak jsi se měl? (بلا دمج مسموح رسمياً أحياناً، لكن الترتيب الخطأ بالمؤخرة ممنوع!)",
        right: "Včera jsem mu to vysvětlil. / Jak ses měl?",
        whyAr: "لا يجوز إلقاء الضمائر المتصلة (se, si, mi, mu, to, ho) آخر الجملة في التشيكية؛ يجب تجميعها بالترتيب الصحيح في المرتبة الثانية فوراً!",
      },
      quiz: {
        promptAr: "ما الترتيب المعياري للمرتبة الثانية عند اجتماع الماضي المساعد 'jsem' والانعكاسي 'se' والمفعول غير المباشر 'ti'؟",
        correct: "jsem se ti (مثل: Já jsem se ti omluvil)",
        distractors: ["ti se jsem", "se ti jsem", "jsem ti se"],
        explanationAr: "الترتيب الثابت للمرتبة الثانية (Klitika): 1) المساعد (jsem/bych) ← 2) الانعكاسي (se/si) ← 3) غير المباشر (mi/ti/mu) ← 4) المباشر (ho/to).",
      },
    },
    questionMatrix: {
      summaryAr: "الأسئلة التشيكية بدون أداة 'هل' (بالنبرة الصاعدة أو تقديم الفعل)، والاختيار بين Jaký (أيّ صفة/نوع) و Který (أيّ محدد)، وأين تقع الـ se/jsem!",
      formulas: [
        { labelAr: "حماية المرتبة الثانية في السؤال!", pattern: "Kde jsi byl? · Co sis koupil? (الضمير المتصل يأتي فوراً بعد أداة الاستفهام الأولى!)" },
        { labelAr: "الفرق بين Jaký و Který", pattern: "Jaký je tvůj byt? (كيف وصفه؟ كبير؟ جديد؟) vs Který byt je tvůj? (أي شقة منهما تحديداً؟ الثانية؟)" },
        { labelAr: "السؤال بدون أداة هل", pattern: "Mluvíte česky? · Jste připraveni, že ano? / ne?" },
      ],
      examples: [
        { target: "Kterou z těch dvou knih si chceš půjčit?", phonetic: "/ˈktɛrou s cɛx dvɔu knɪx/", ar: "أيّاً من هذين الكتابين تريد استعارته؟ (اختيار محدد ← Kterou)." },
        { target: "Jaké bylo dnes počasí v Praze?", phonetic: "/ˈjakɛː ˈbɪlɔ ˈdnɛs/", ar: "كيف كان الطقس اليوم في براغ؟ (وصف عام ← Jaké)." },
        { target: "Proč jsi mi to neřekl dříve?", phonetic: "/prɔtʃ jsɪ mɪ tɔ/", ar: "لماذا لم تقل لي ذلك أبكر؟ (ترتيب دقيق في المرتبة الثانية!)." },
      ],
      wrong: {
        wrong: "Které je počasí dnes? / Proč neřekl jsi mi to?",
        right: "Jaké je počasí dnes? / Proč jsi mi to neřekl?",
        whyAr: "السؤال عن وصف وخصائص شيء يستوجب jaký/jaká/jaké، والمرتبة الثانية تحتفظ بـ jsi mi فوراً بعد Proč.",
      },
      quiz: {
        promptAr: "أي جملة تسأل التشيكية فيها عن صفات ومواصفات سيارة شخص ما ('كيف/ما نوع سيارتك') لا تعيينها؟",
        correct: "Jaké máš auto?",
        distractors: ["Které máš auto?", "Co jsi auto?", "Kdo má auto?"],
        explanationAr: "تستفهم jaký عن الوصف والنوع، بينما تستفهم který عن التمييز والاختيار من بين خيارات محددة.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "نظام حروف الجر التشيكي السباعي: الحروف ذات النطق الصوتي المزاد (-e: ve, se, ke, ze!)، وثنائية في/على (v/na vs do/na و z/ze) والاتجاه للأشخاص (k + Dativ).",
      formulas: [
        { labelAr: "قانون زيادة الـ -e الصوتية!", pattern: "v → ve (أمام v/f أو تجمع سواكن صعب: ve škole، ve vodě، ve středu!) · z → ze (ze školy!) · s → se (se mnou!) · k → ke (ke mně!)" },
        { labelAr: "ثنائية الأماكن: do vs na (حركة) و v vs na (ثبات)", pattern: "مغلقات ومدن ← do (حركة) / v (سكون): do Prahy، v Praze | أسطح، جزر، فعاليات، محطات، بريد ← na (حركة بـ Acc / سكون بـ Lokál!): na poštu، na poště!" },
        { labelAr: "الأوقات والتواريخ", pattern: "v pondělí (يوم) · v pět hodin (ساعة!) · v lednu (شهر) · před týdnem (+ Inst = قبل أسبوع) · za týden (+ Acc = بعد أسبوع)" },
      ],
      examples: [
        { target: "Ve středu v pět hodin jedu ke kamarádovi na Moravu.", phonetic: "/vɛ ˈstr̝ɛdu f pjɛt/", ar: "يوم الأربعاء في الخامسة أسافر إلى صديقي (ke + Dativ) في مورافيا (na للمنطقة التاريخية!)." },
        { target: "Kniha leží pod stolem, dej ji zpátky na stůl.", phonetic: "/pɔt ˈstɔlɛm ... na stuːl/", ar: "الكتاب موضوع تحت الطاولة (Instrumentál)، أعده على الطاولة (Akuzativ)." },
        { target: "Vrátil jsem se ze školy před hodinou.", phonetic: "/zɛ ˈʃkɔlɪ/", ar: "عدتُ من المدرسة قبل ساعة (ze قبل šk-)." },
      ],
      wrong: {
        wrong: "V středu jdu v poštu s mnou.",
        right: "Ve středu jdu na poštu se mnou (أو s tebou).",
        whyAr: "تتحول v إلى ve قبل str-، والبريد والمحطات تأخذ na، و s قبل تجمّع mn- تصبح se.",
      },
      quiz: {
        promptAr: "اختر التوافق التشيكي السليم لحروف الجر في: 'في المدرسة (1)' و 'من المدرسة (2)' و 'إلى البريد (3)':",
        correct: "1: ve škole · 2: ze školy · 3: na poštu",
        distractors: ["1: v škole · 2: z školy · 3: do poštu", "1: na škole · 2: od školy · 3: v poštu", "1: ve školy · 2: ze škole · 3: k poště"],
        explanationAr: "تتطلب škola المبدوءة بـ šk- زيادة e (ve škole, ze školy)؛ والخدمات البريدية والفعاليات تأخذ na.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "النوعان القياسيان للصفة التشيكية (الصلبة -ý/-á/-é مقابل الناعمة -í لكل الأجناس!) وتطابق جمع المذكر الحي (Mužský životný: t→ti, r→ři, k→ci, h→zi!).",
      formulas: [
        { labelAr: "الصفات الصلبة (-ý) مقابل الناعمة (-í)", pattern: "mladý kluk / mladá dívka / mladé město | ناعمة: moderní muž / moderní žena / moderní město (الناعمة موحدة بـ -í في الرفع المفرد!)" },
        { labelAr: "تليين الجمع المذكر الحي (عاقل وحيوان!)", pattern: "dobrý kamarád → dobří kamarádi (r→ř!) · velký pes → velcí psi (k→c!) · český → čeští (sk→št!)" },
        { labelAr: "الظرف المشتق بـ -e/-ě أو -o", pattern: "hezký → hezky · dobrý → dobře · levný → levně · rychlý → rychle" },
      ],
      examples: [
        { target: "Naši noví čeští kolegové jsou velmi milí a ochotní.", phonetic: "/ˈnaʃɪ ˈnɔviː ˈtʃɛʃcɪː/", ar: "زملاؤنا التشيكيون الجدد لطفاء ومتعاونون جداً (sk←št في čeští!)." },
        { target: "Koupili jsme moderní dům a drahá auta.", phonetic: "/ˈmɔdɛrɲiː duːm ... ˈdraɦaː ˈauta/", ar: "اشترينا بيتاً حديثاً وسيارات غالية (جمع المحايد -á مع auta!)." },
        { target: "Mluvíte plynule a srozumitelně.", phonetic: "/ˈplɪnulɛ/", ar: "تتحدثون بطلاقة وبوضوح." },
      ],
      wrong: {
        wrong: "český studenti / moderná budova / mladý psi",
        right: "čeští studenti / moderní budova / mladí psi",
        whyAr: "صفات -ní مثل moderní/jarní تظل -í حتى في المؤنث (moderní budova لا moderná!)؛ والجمع الحي يلين الصوامت (čeští, mladí).",
      },
      quiz: {
        promptAr: "ما صيغة الجمع المذكر الحي (الرفع) لعبارة 'الطلاب التشيكيون الجيدون' (dobrý + český + student)؟",
        correct: "dobří čeští studenti",
        distractors: ["dobré české studenti", "dobrý český studenti", "dobří českí studenty"],
        explanationAr: "يتلين r إلى ř (dobří) و sk إلى št (čeští) أمام نهاية الرفع المذكر الحي -í.",
      },
    },
    aspectPastHabits: {
      summaryAr: "التمييز الفريد للمعتاد المتكرر بـ -vat (bývat, chodívat, míval jsem) وعكس الإثبات والمستقبل بين المكتمل والناقص.",
      formulas: [
        { labelAr: "الأفعال التكرارية الأصيلة بـ -vat (Frequentatives!)", pattern: "být → bývat (أكون عادةً) · chodit → chodívat (أعتاد الذهاب) · mít → mívat" },
        { labelAr: "قاعدة الترقيم الشخصي في الماضي (بدون он/ona مع 1/2!)", pattern: "Dělal jsem (فعلتُ — без я! مع حذف jsem في الغائب: Dělal لا Dělal je!)" },
        { labelAr: "المستقبل المكتمل في الحاضر vs الناقص بـ budu + مصدر", pattern: "Napišu to (سأكتبه وأنهيه) vs Budu psát (سأكتب مستمراً — لا تقل Budu napsat!)" },
      ],
      examples: [
        { target: "Když jsem byl malý, chodíval jsem tam každé léto.", phonetic: "/ˈxɔɟiːval jsɛm/", ar: "عندما كنتُ صغيراً، كنت أعتاد الذهاب إلى هناك كل صيف (توكيد العادة بـ -íval!)." },
        { target: "Zítra budu pracovat z domova a večer zavolám mamince.", phonetic: "/ˈbudu ˈpratsɔvat ... ˈzavɔlaːm/", ar: "غداً سأعمل من البيت (مستمر ناقص) وفي المساء سأتصل بأمي (مكتمل!)." },
        { target: "Petr už přišel domů, ale Jana ještě nepřišla.", phonetic: "/pɛtr̩ uʃ ˈpr̝ɪʃɛl/", ar: "بيتر قد وصل إلى البيت، لكن يانا لم تصل بعد (لا يوجد je في الماضي الغائب!)." },
      ],
      wrong: {
        wrong: "Petr je přišel domů. / Budu udělat ten úkol.",
        right: "Petr přišel domů. / Udělám ten úkol (أو Budu dělat).",
        whyAr: "في الشخص الثالث للماضي (هو/هي/هم) تسقط jsem/jsi تماماً ولا توضع je/jsou؛ والمساعد budu يأخذ الناقص فقط.",
      },
      quiz: {
        promptAr: "أي خيار صحيح في الماضي التشيكي مع الغائبة المفردة 'Ona' (هي قرأت الكتاب)؟",
        correct: "Přečetla tu knihu. (بلا je أو jsou!)",
        distractors: ["Přečetla je tu knihu.", "Je přečetla tu knihu.", "Přečetla jsou tu knihu."],
        explanationAr: "تحذف التشيكية والسلوفاكية المساعد být في الغائب المفرد والجمع في الماضي، وتحتفظ به للمتكلم والمخاطب فقط (jsem/jsi/jsme/jste).",
      },
    },
    quantifiersAgreement: {
      summaryAr: "حكم الأعداد التشيكية المنسجمة (2-4 تأخذ الرفع الجمع، و 5+ تأخذ Genitive الجمع مع فعل مفرد محايد -lo!)، وتصريف oba/obě و dva/dvě.",
      formulas: [
        { labelAr: "تطابق 1-4 مقابل 5+ و hodně/málo", pattern: "2, 3, 4: dva dny, dvě ženy, tři auta (جمع رفع!) | 5+: pět dní, deset žen, hodně aut (+ Gen جمع + فعل مفرد محايد -o!)" },
        { labelAr: "الرقم 2 وكلاهما (المذكر vs المؤنث/المحايد)", pattern: "dva (مذكر: dva stoly) vs dvě (مؤنث ومحايد معاً!: dvě židle, dvě okna!) — كذلك oba vs obě!" },
        { labelAr: "مقاسات الأرقام الكبيرة والوقت", pattern: "V kolik hodin? — Ve dvě hodiny (الساعتان مؤنثتان ← dvě) · V pět hodin" },
      ],
      examples: [
        { target: "Mám dva bratry, dvě sestry a dvě malá okna v pokoji.", phonetic: "/dva ˈbratrɪ dvʲɛ ˈsɛstrɪ/", ar: "لدي أخوان (dva) وأختان (dvě) ونافذتان صغيرتان (محايد ← dvě أيضاً!)." },
        { target: "Na poradě bylo osm kolegů a čtyři kolegyně.", phonetic: "/ˈbɪlɔ ˈɔsm̩ kɔˈlɛɡuː/", ar: "كان في الاجتماع ثمانية زملاء (فعل مفرد محايد bylo + Gen جمع!) وأربع زميلات (4 ← kolegyně رفع جمع)." },
        { target: "Máme jen málo času, ale hodně práce.", phonetic: "/ˈmaːlɔ ˈt͡ʃasu/", ar: "لدينا وقت قليل فقط، ولكن عمل كثير." },
      ],
      wrong: {
        wrong: "dvě páni / dva města / Pět lidi přišli.",
        right: "dva páni / dvě města / Pět lidí přišlo.",
        whyAr: "المحايد (město ← města) يأخذ dvě لا dva؛ والأعداد 5+ تفرض Genitive الجمع مع فعل مفرد محايد (přišlo).",
      },
      quiz: {
        promptAr: "أي شكل للعدد ٢ يناسب الاسمين المحايد والمؤنث (مثل okno نافذة محايدة، و kniha كتاب مؤنث)؟",
        correct: "dvě (لكل من المؤنث والمحايد: dvě okna, dvě knihy)",
        distractors: ["dva للمحايد و dvě للمؤنث", "dvoji لكليهما", "dvoje для كل الكلمات"],
        explanationAr: "يميز التشيك dwa للمذكر فقط، و dvě للمؤنث والمحايد كليهما.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "التلازم الحالاتي التشيكي الدقيق: أفعال تأخذ آلة Instrumentál بدون حرف (být něčím، stát se)، وأفعال بـ Genitive (bát se، ptát se) و Dative (rozumět، věřit، pomáhat).",
      formulas: [
        { labelAr: "أفعال تأخذ Genitive بلا حرف!", pattern: "bát se (يخاف من: Bojím se tmy) · ptát se (يسأل) · dotýkat se (يلمس) · dočkat se" },
        { labelAr: "أفعال تأخذ Dative (لمن/لماذا)", pattern: "rozumět (يفهم: Rozumím češtině!) · děkovat (يشكر) · věřit (يثق/يؤمن) · vadit (يزعج: Nevadí mi to)" },
        { labelAr: "أفعال تأخذ Instrumentál (بدون حرف)", pattern: "stát se (يصبح: Stal se lékařem) · zabývat se (ينشغل بـ) · jet autem" },
      ],
      examples: [
        { target: "Už trochu rozumím češtině a nebojím se mluvit.", phonetic: "/ˈrɔzumiːm ˈtʃɛʃcɪɲɛ/", ar: "صرتُ أفهم التشيكية قليلاً ولا أخاف الكلام (rozumět يأخذ Dativ: češtině!)." },
        { target: "Děkuji vám za pomoc; vůbec mi to nevadí.", phonetic: "/ˈvubɛt͡s mɪ tɔ/", ar: "أشكركم على المساعدة؛ لا يزعجني هذا إطلاقاً." },
        { target: "Moje sestra se stala výbornou architektkou.", phonetic: "/ˈstala ˈviːbɔrnɔu/", ar: "أصبحت أختي مهندسة معمارية ممتازة (Instrumentál بعد stát se!)." },
      ],
      wrong: {
        wrong: "Rozumím češtinu. / Bojím se o tmu (بمعنى: أخاف من الظلام).",
        right: "Rozumím češtině. / Bojím se tmy.",
        whyAr: "الفعل rozumět يحكم Dative (češtině, tobě)، بينما bát se يحكم Genitive مباشرةً (tmy, psů).",
      },
      quiz: {
        promptAr: "أي حالة إعرابية يستدعيها الفعل التشيكي 'rozumět' (يفهم) لمفعوله مثل 'أفهم اللغة التشيكية' أو 'أفهمك'؟",
        correct: "Dativ (3. pád: Rozumím češtině / Rozumím ti)",
        distractors: ["Akuzativ (4. pád: Rozumím tě)", "Genitiv (2. pád)", "Vokativ (5. pád)"],
        explanationAr: "أفعال الفهم والإيمان والضرر والشكر والنصيحة (rozumět, věřit, pomáhat, děkovat, radit) في التشيكية تجر Dativ (3. pád).",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط الظرفية في التشيكية وحكم الصيغة بعد aby/kdyby (دمج المساعد بالمصدر الماضي والشرطية في الصدر: abych, abys, aby, abychom, abyste!).",
      formulas: [
        { labelAr: "جُسيم الغاية aby متصرف الشخص!", pattern: "abych (لكي أفعل) · abys (لكي تفعل) · aby (هو/هي/هم) · abychom (لكي نفعل!) · abyste (لكي تفعلوا!) + صيغة الماضي -l دائمًا!" },
        { labelAr: "حظر 'bychom' مقابل الشائع المحكي 'bysme'", pattern: "الفصحى المكتوبة تتطلب abychom / kdybychom (لا abysme الدارجة شفهياً!)." },
        { labelAr: "الاستدراك بالجملة والاسم", pattern: "přestože / ačkoliv / i když (رغم أن + جملة) · navzdory (+ Dat) / i přes (+ Acc)" },
      ],
      examples: [
        { target: "Řekl jsem to nahlas, abyste to všichni dobře slyšeli.", phonetic: "/ˈabɪstɛ tɔ ˈfʃɪxɲɪ/", ar: "قلتُ ذلك بصوت عالٍ لكي تسمعوه جميعاً جيداً (abyste + صيغة الماضي الجمع slyšeli!)." },
        { target: "Přestože pršelo celý den, šli jsme na výlet.", phonetic: "/ˈpr̝ɛstɔʒɛ ˈpr̩ʃɛlɔ/", ar: "رغم أنها أمطرت طوال اليوم، ذهبنا في نزهة." },
        { target: "Musím si vzít diář, abych na nic nezapomněl.", phonetic: "/ˈabɪx na ɲɪt͡s/", ar: "يجب أن آخذ مفكرتي لكي لا أنسى أي شيء." },
      ],
      wrong: {
        wrong: "Abych to budu vědět... / abysme šli (في الكتابة الرسمية)",
        right: "Abych to věděl... / abychom šli",
        whyAr: "بعد aby أو kdyby يأتي الفعل حتماً في صيغة الماضي (-l) لا الحاضر ولا المستقبل؛ وفي المتكلم الجمع الفصيح نستخدم abychom/kdybychom.",
      },
      quiz: {
        promptAr: "ما الصيغة السليمة في الكتابة التشيكية الفصيحة لعبارة 'أتينا باكراً لكي نتمكن من الجلوس معاً'؟",
        correct: "Přišli jsme brzy, abychom si mohli sednout spolu.",
        distractors: ["Přišli jsme brzy, aby můžeme sednout spolu.", "Přišli jsme brzy, abysme mohli sednout spolu.", "Přišli jsme brzy, abychom budeme moci."],
        explanationAr: "تأخذ الغاية للمتكلم الجمع الفصيح abychom + صيغة الماضي (mohli) حتى وإن دلت على الحاضر أو المستقبل.",
      },
    },
    wishesConditionals: {
      summaryAr: "التمني والندم والشرط التخيلي عبر kdybych / kdybys / kdyby / kdybychom و Kiež / Kéž (يا ليت!) والتمييز التام بين الماضي الشرطي والحاضر الشرطي.",
      formulas: [
        { labelAr: "الشرط الحاضر والتمني", pattern: "Kdybych měl čas, šel bych! (لو كان عندي وقت، لذهبتُ) · Kéž by pršelo! (يا ليت تمطر!)" },
        { labelAr: "الندم في الماضي (الماضي التام الشرطي)", pattern: "Kdybych to byl věděl, nebyl bych tam chodil. (إضافة byl/byla لمشارفة الندم الماضي — أو تركها للسياق!)" },
        { labelAr: "الرتبة الحتمية لـ bych/bys/by", pattern: "في المرتبة الثانية دوماً! (Já bych chtěl أو Chtěl bych — ممنوع آخر الجملة!)" },
      ],
      examples: [
        { target: "Kdybych to byl býval věděl, poradil bych ti jinak.", phonetic: "/ˈɡdɪbɪx tɔ bɪl/", ar: "لو كنتُ قد علمتُ ذلك مسبقاً، لنصحتك بشكل آخر." },
        { target: "Kéž bychom měli více času na odpočinek!", phonetic: "/ˈkɛːʒ ˈbɪxɔm/", ar: "يا ليت كان لدينا مزيد من الوقت للراحة!" },
        { target: "Chtěl bych si objednat ještě jeden čaj, prosím.", phonetic: "/ˈxt͡ʃɛl bɪx sɪ/", ar: "أود أن أطلب كوب شاي آخر، من فضلك." },
      ],
      wrong: {
        wrong: "Když bych měl čas, já bych šel.",
        right: "Kdybych měl čas, šel bych.",
        whyAr: "تندمج když + by دوماً في كلمة واحدة هي kdyby- (kdybych, kdybys, kdyby, kdybychom, kdybyste) لا když bych.",
      },
      quiz: {
        promptAr: "ما الصيغة المدمجة الصحيحة لشرط الخيال 'لو كنتُ أستطيع (المتكلم أنا)' في التشيكية؟",
        correct: "Kdybych mohl / mohla",
        distractors: ["Když bych mohl", "Kdyby jsem mohl", "Jestli bych mohl"],
        explanationAr: "تندمج أداة الشرط الخيالي مع bych لتصبح kdybych، kdybys، kdyby، kdybychom، kdybyste، kdyby.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "إعراب الأفعال السلافية المزدوجة في الحركة (jít/chodit, jet/jezdit, nést/nosit) مع البادئات الاتجاهية والـ přechodníky الأدبية (الحال الفعلية).",
      formulas: [
        { labelAr: "أفعال الحركة التشيكية الذهبية", pattern: "jít (الآن ماشياً — والمستقبل المنجز: půjdu!) vs chodit (عادةً) · jet (بمركبة — مستقبل: pojedu!) vs jezdit" },
        { labelAr: "أفعال المستقبل الخاصة ببادئة po- بدون буду!", pattern: "půjdu (سأذهب مشياً) · pojedu (سأسافر بمركبة) · ponesu (سأحمل) · poběžím (سأركض) — مستقبل بسيط ببادئة po-!" },
        { labelAr: "الجملة المجهولة المنعكسة أو التامة", pattern: "Obchod se zavírá v osm. (يُغلق المتجر) · Okno bylo otevřeno. (فُتحت النافذة)" },
      ],
      examples: [
        { target: "Zítra pojedu do Brna, ale obvykle tam jezdím v pátek.", phonetic: "/ˈpɔjɛdu ... ˈjɛzɟiːm/", ar: "غداً سأسافر إلى برنو (مستقبل محدد pojedu)، لكنني عادةً أسافر إلى هناك يوم الجمعة (jezdit!)." },
        { target: "Odpoledne půjdeme pěšky do centra.", phonetic: "/ˈpuːjdɛmɛ ˈpjɛʃkɪ/", ar: "بعد الظهر سنذهب مشياً إلى المركز." },
        { target: "Muzeum bylo postaveno před sto lety.", phonetic: "/ˈbɪlɔ ˈpɔstavɛnɔ/", ar: "بُنيَ المتحف قبل مئة عام." },
      ],
      wrong: {
        wrong: "Zítra budu jít do práce. / Zítra jedu do práce vlakem (جيد للسرد الآني، ولكن الصيغة المستقبلية الحقيقية: pojedu!).",
        right: "Zítra půjdu do práce. / Zítra pojedu vlakem.",
        whyAr: "لا تُصاغ مستقبلات jít/jet بـ budu؛ بل بأشكالها المخصصة ذات السابقة po-/pů- أي půjdu و pojedu و ponesu.",
      },
      quiz: {
        promptAr: "أي جملة تعبر عن 'سأذهب غداً سيراً على الأقدام (استعمال المستقبل السليم لفعل الحركة jít)' في التشيكية؟",
        correct: "Zítra půjdu pěšky.",
        distractors: ["Zítra budu jít pěšky.", "Zítra půjdu autem.", "Zítra chodím pěšky."],
        explanationAr: "المستقبل الفعلي لـ jít هو půjdu، ولـ jet (بالمركبة) هو pojedu.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "الاختلاف التشيكي المميز للـ Přechylování (تأنيث الألقاب والمهن والكنى بـ -ová/-ka!) والبادئات الاتجاهية الفاصلة (při-, od-, vy-, v-, pře-).",
      formulas: [
        { labelAr: "تأنيث المهن والكنى التشيكي الإلزامي!", pattern: "učitel → učitelka · lékař → lékařka · Novák → paní Nováková (ألقاب العائلة المؤنثة بـ -ová!)" },
        { labelAr: "سوابق تغيير معنى الحركة بدقة", pattern: "přijít (وصول إلى هنا) · odejít (مغادرة) · vejít (دخول — لاحظ e في vejít!) · vyjít (خروج/صعود) · přejít (عبور!)" },
        { labelAr: "لواحق التجريد والصفات", pattern: "-ost (مؤنث دائماً: rychlost، radost) · -ství/-ctví (محايد: přátelství)" },
      ],
      examples: [
        { target: "Paní profesorka Dvořáková právě vešla do přednáškového sálu.", phonetic: "/ˈdvɔr̝aːkɔvaː ... ˈvɛʃla/", ar: "دخلت الأستاذة دفوجاكوفا للتو إلى قاعة المحاضرات (اللقب مؤنث بـ -ová، والماضي المشتق vešla!)." },
        { target: "Přešli jsme přes most a vyšli na kopec.", phonetic: "/ˈpr̝ɛʃlɪ ... ˈvɪʃlɪ/", ar: "عبرنا الجسر وصعدنا إلى التلة." },
        { target: "Přátelství a upřímnost jsou pro nás klíčové.", phonetic: "/ˈpr̝aːtɛlstviː/", ar: "الصداقة والصراحة أساسيتان بالنسبة لنا." },
      ],
      wrong: {
        wrong: "Paní učitel Novák přišel (عدم تأنيث المهنة واللقب والفعل) / vjít do pokoje.",
        right: "Paní učitelka Nováková přišla. / vejít do pokoje.",
        whyAr: "يلتزم التشيك بتأنيث المهن (-ka/-kyně) وألقاب العائلة (-ová) وتطابق الفعل (přišla)؛ ودخول المكان هو vejít (وليس vjít في التشيكية).",
      },
      quiz: {
        promptAr: "أي فعل يعني 'دخلَ إلى (into)' مقابل 'خرجَ من (out of)' عند جمع البادئة مع جذر المشي 'jít'؟",
        correct: "vejít (دخل) · vyjít (خرج)",
        distractors: ["přijít · přejít", "odejít · zajít", "ujít · sejít"],
        explanationAr: "v-/ve- تدل على الدخول (vejít)، و vy- تدل على الخروج أو الصعود (vyjít).",
      },
    },
    punctuationMechanics: {
      summaryAr: "إملاء التشيكية الصارم (Pravopis): قواعد التمييز بين i/í (الناعمة) و y/ý (الصلبة) بعد السواكن، والتفريق الإملائي لـ mě مقابل mně، وحرف ě و ř و ů!",
      formulas: [
        { labelAr: "قاعدة الحروف الصلبة والناعمة و Vyjmenovaná slova!", pattern: "بعد الصلبة (h, ch, k, r, d, t, n) → y/ý! | بعد الناعمة (ž, š, č, ř, c, j, ď, ť, ň) → i/í! | بعد المزدوجة (b, f, l, m, p, s, v, z): احفظ الكلمات الشاذة بالـ y مثل být, myslet, slyšet, vysoký!" },
        { labelAr: "حكم الفاعل في نهايات الجمع الماضي: -i vs -y!", pattern: "الجمع المذكر الحي: Muži přišli (-i!) | الجمع المؤنث أو الأشياء أو المحايد: Ženy/Knihy přišly (-y!) | جمع المحايد المفرد: Děti přišly (-y!)!" },
        { labelAr: "لغز mě vs mně والواو الطويلة ů vs ú!", pattern: "mě (في Akuzativ و Genitiv: Vidíš mě!) vs mně (في Dativ و Lokál: Dej to mně!، o mně) | ú في بداية الكلمة (úterý)، ů في الوسط/النهاية (dům، domů)!" },
      ],
      examples: [
        { target: "Kluci šli do kina a dívky šly do divadla v úterý.", phonetic: "/ˈklut͡sɪ ʃlɪ ... ˈɟiːfkɪ ʃlɪ/", ar: "ذهب الأولاد (-i للحي المذكر) إلى السينما وذهبت الفتيات (-y للمؤنث) إلى المسرح يوم الثلاثاء (ú أول الكلمة!)." },
        { target: "Dům stojí v klidné ulici; pojďme už domů!", phonetic: "/duːm ... ˈdɔmuː/", ar: "البيت يقع في شارع هادئ؛ فلنعد إلى البيت (ů في الوسط والآخر!)." },
        { target: "Řekl jsi to mně, protože jsi mě viděl včas.", phonetic: "/ˈr̝ɛkl̩ jsɪ tɔ mɲɛ ... mɲɛ/", ar: "قلتَ ذلك لي (Dativ ← mně)، لأنك رأيتَني في الوقت المناسب (Akuzativ ← mě)." },
      ],
      wrong: {
        wrong: "Dívky přišli pozdě. / Pojďme do důmu (خطأ: من dům ← domu قصيرة!). / Dej to mě.",
        right: "Dívky přišly pozdě. / Pojďme domů. / Dej to mně.",
        whyAr: "تطابق نهايات الجمع الماضي: -i للمذكر الحي و -y للمؤنث والأشياء؛ وفي المجرور/المقصود نستعمل mně؛ و dům تقصر في الإعراب إلى domu.",
      },
      quiz: {
        promptAr: "اختر الإملاء السليم للجملة: 'قرأ المعلمون (مذكر حي) والطلاب والطالبات (عند وجود مذكر واحد يغلب المذكر الحي -i؛ لكن 'النساء والزهور')': 'کتبتِ الطالباتُ واجباتهن'؟",
        correct: "Studentky napsaly své úkoly.",
        distractors: ["Studentky napsali své úkoly.", "Studentky napsala své úkoly.", "Studentki napsaly své úkoly."],
        explanationAr: "الفاعل الجمع المؤنث 'Studentky' يفرض نهاية الماضي '-y' (napsaly) وفق قاعدة مطابقة الجنس الحية في التشيكية.",
      },
    },
  },
  {
    lang: "sk",
    nameAr: "السلوفاكية",
    pronounMatrix: {
      summaryAr: "الضمائر السلوفاكية مع قاعدة المرتبة الثانية للضمائر القصيرة (sa, si, ma, ťa, mu, ho) وحروف التنبيه والانعكاس свой/svoj.",
      formulas: [
        { labelAr: "الاختلاف عن التشيكية في الضمائر القصيرة!", pattern: "في السلوفاكية الضمير القصير لـ 'أنا/أنت' هو ma / ťa (وليس mě / tě التشيكية!): Vidíš ma? Milujem ťa!" },
        { labelAr: "حالة التملك والانعكاس svoj", pattern: "svoj / moja / tvoj — يعود svůj/svoj على فاعل الجملة دوماً!" },
        { labelAr: "المرتبة الثانية الصارمة", pattern: "Včera som sa mu to snažil vysvetliť. (المساعد som ← الانعكاسي sa/si ← Dat ← Acc!)" },
      ],
      examples: [
        { target: "Vidíš ma? Daj mi prosím svoje pero.", phonetic: "/ˈvɪɟiːʃ ma/", ar: "هل تراني؟ أعطني من فضلك قلمك (ma = me، svoj قلمك!)." },
        { target: "Včera som si kúpil nový bicykel.", phonetic: "/ˈftʃɛra sɔm sɪ ˈkuːpɪl/", ar: "أمس اشتريتُ لنفسي دراجة جديدة." },
        { target: "Bol som u nich doma celý večer.", phonetic: "/u ɲɪx ˈdɔma/", ar: "كنتُ عندهم في البيت طوال المساء." },
      ],
      wrong: {
        wrong: "Vidíš mě? (تشيكية) / Včera kúpil som si auto.",
        right: "Vidíš ma? / Včera som si kúpil auto.",
        whyAr: "المفعول القصير لـ ja في السلوفاكية هو ma (والمقصود mi) ولـ ty هو ťa (و ti)؛ وتُجمع som + si في المرتبة الثانية مباشرة بعد Včera.",
      },
      quiz: {
        promptAr: "ما الضمير السلوفاكي الصحيح لعبارة 'أسمعك جيداً (حالة مفعول من ty)'؟",
        correct: "Počujem ťa dobre.",
        distractors: ["Počujem tě dobre.", "Počujem ti dobre.", "Počujem tvoje dobre."],
        explanationAr: "على عكس التشيكية (tě)، تستعمل السلوفاكية المفعول القصير ťa و ma.",
      },
    },
    questionMatrix: {
      summaryAr: "الأسئلة السلوفاكية بترتيب المرتبة الثانية، وأدوات الاستفهام المتصرفة (Kto/Koho, Ktorý vs Aký)، وسؤال الاستنكار بـ Či و však?.",
      formulas: [
        { labelAr: "الفرق في أدوات التمييز: Aký vs Ktorý!", pattern: "Aký je? (كيف وصفه/نوعه — بدون j الأولية بخلاف التشيكية jaký!) vs Ktorý? (أيّ واحد محدد من مجموعة؟)" },
        { labelAr: "دمج التساؤل والتذييل", pattern: "Máš čas, však? / ..., nie? (أليس كذلك؟) · Kde (أين) · Kam (إلى أين — حركة!) · Odkiaľ (من أين!)" },
        { labelAr: "موضع الأداة المساعدة", pattern: "Kde si bol? · Prečo si mi nezavolal? (si فوراً بعد أداة الاستفهام!)" },
      ],
      examples: [
        { target: "Aký film si včera pozeral a ktorý sa ti páčil najviac?", phonetic: "/ˈakiː fɪlm ... ˈktɔriː/", ar: "أي نوع من الأفلام شاهدتَ أمس وأيّ فيلمٍ أعجبك أكثر؟ (Aký للنوع و ktorý للاختيار!)." },
        { target: "Odkiaľ prichádzate a kam teraz cestujete?", phonetic: "/ˈɔtkɪɐʎ/", ar: "من أين أنتم قادمون وإلى أين تسافرون الآن؟" },
        { target: "To bol krásny koncert, však?", phonetic: "/fʃak/", ar: "لقد كان حفلاً جميلاً، أليس كذلك؟" },
      ],
      wrong: {
        wrong: "Jaký je tvoj brat? (التشيكية بـ J) / Odkud jste?",
        right: "Aký je tvoj brat? / Odkiaľ ste?",
        whyAr: "السلوفاكية تستخدم Aký (بلا j) للوصف، و Odkiaľ لـ 'من أين'، و Kam لـ 'إلى أين'.",
      },
      quiz: {
        promptAr: "ما الكلمة السلوفاكية الصحيحة لـ 'من أين' و 'كيف هو (وصف)'؟",
        correct: "Odkiaľ · Aký",
        distractors: ["Odkud · Jaký", "Zde · Který", "Kam · Čo"],
        explanationAr: "أدوات الاستفهام السلوفاكية المميزة تشمل aký (كيف نوعه) و odkiaľ (من أين) و prečo (لماذا).",
      },
    },
    prepositionsMatrix: {
      summaryAr: "تناغم حروف الجر السلوفاكية مع التنويم الصوتي (vo, zo, so, ku!) وحكم المفعول والحالات بعد v/na و do/na.",
      formulas: [
        { labelAr: "المد الصوتي بـ -o (عكس التشيكية التي تزيد -e!)", pattern: "v → vo (vo vode, vo Francúzsku!) · z → zo (zo školy!) · s → so (so mnou, so sestrou!) · k → ku (ku mne!)" },
        { labelAr: "الحركة مقابل السكون", pattern: "do (+ Gen: do práce، do Bratislavy) · z/zo (+ Gen) · v/vo (+ Lokál: v práci، vo vnútri) · na (+ Acc/Lok)" },
        { labelAr: "الزمن السلوفاكي", pattern: "v pondelok (يوم) · o piatej hodine (الساعة بـ o + Lokál!) · v januári · pred týždňom · o týždeň (بعد أسبوع = o + Acc!)" },
      ],
      examples: [
        { target: "Vo štvrtok o siedmej idem zo školy k lekárovi.", phonetic: "/vɔ ˈʃtvr̩tɔk ɔ ˈsɪɛdmɛj/", ar: "يوم الخميس في الساعة السابعة أذهب من المدرسة إلى الطبيب (vo و zo و o للوقت!)." },
        { target: "O dva týždne odlietame do Košíc.", phonetic: "/ɔ dva ˈtiːʒdɲɛ/", ar: "بعد أسبوعين نطير إلى كوشيتسه (للزمن المستقبلي 'بعد X وقت': o + Accusative لا za!)." },
        { target: "Kniha je na stole vedľa lampy.", phonetic: "/ˈvɛdʎa ˈlampɪ/", ar: "الكتاب على الطاولة بجانب المصباح (vedľa + Genitive!)." },
      ],
      wrong: {
        wrong: "Ve štvrtok som prišiel ze školy. (تشيكيزم!) / Prídem za päť minút (بالمعنى المستقبلي يُفضَّل o päť minút في المعيار السلوفاكي!).",
        right: "Vo štvrtok som prišiel zo školy. / Prídem o päť minút.",
        whyAr: "تزيد السلوفاكية حرف -o لحروف الجر (vo, zo, so, ku) لا -e؛ وللمستقبل بمعنى 'بعد X دقيقة/يوم' تفضل السلوفاكية الفصحى o لا za.",
      },
      quiz: {
        promptAr: "اختر الصيغة السلوفاكية القياسية للعبارات: 'في الماء (voda)' و 'مع أخي (brat)' و 'بعد ساعة (hodina)':",
        correct: "vo vode · s bratom (أو so sestrou) · o hodinu",
        distractors: ["ve vode · se sestrou · za hodinu", "v vode · z bratom · v hodinu", "na vode · ku bratu · po hodinu"],
        explanationAr: "المد الصوتي السلوفاكي في حروف الجر يضيف -o (vo, zo, so, ku)، وزمن 'بعد X وقت' يُبنى بـ o + Akuzatív (o hodinu).",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "القانون الإيقاعي السلوفاكي العظيم (Rytmický zákon!) داخل تصريف الصفات والأفعال: منع تتابع مقطعين طويلين متلاصقين!",
      formulas: [
        { labelAr: "القانون الإيقاعي الفريد (Rytmický zákon!)", pattern: "إذا كان المقطع السابق في الجذر طويلاً (á, é, í, ó, ú, ô, ia, ie, iu)، تُقصَر نهاية اللاحقة التالية وجوباً: pekný → pekná (عادي) ولكن krásny → krásna (لا krásná!) · biely → biela (لا bielá!)!" },
        { labelAr: "فصيلتا الصفة: -ý (صلب) vs -í (ناعم)", pattern: "الصلبة (-ý, -á, -é) مقابل الناعمة (-í, -ia, -ie: cudzí, cudzia, cudzie = أجنبي)" },
        { labelAr: "الظروف بـ -o / -e وجمع المذكر الحي", pattern: "rýchly → rýchlo · dobrý → dobre · جمع المذكر الحي: dobrí priatelia، veľkí muži (-í / تليين d,t,n,l، لكن تبقى r/k/h أحياناً مختلفة عن التشيكية مثل slovenskí!)." },
      ],
      examples: [
        { target: "To je krásna pieseň a veľmi múdra kniha.", phonetic: "/ˈkraːsna ˈpɪɛsɛɲ/", ar: "تلك أغنية جميلة وكتاب حكيم جداً (قُصرت النهاية -á إلى -a بسبب طول المقطع السابق á/ú!)." },
        { target: "Naši slovenskí kamaráti hovoria veľmi dobre po nemecky.", phonetic: "/ˈslɔvɛnskiː/", ar: "أصدقاؤنا السلوفاك يتحدثون الألمانية جيداً جداً (لاحظ بقاء sk في جمع المذكر الحي slovenskí لا slovenští!)." },
        { target: "Poznáme cudzie jazyky a nové kultúry.", phonetic: "/ˈt͡sud͡zɪɛ jɐˈzɪkɪ/", ar: "نعرف لغات أجنبية وثقافات جديدة." },
      ],
      wrong: {
        wrong: "krásná žena / bílý dům (تشيكيزم!) / slovenští ľudia",
        right: "krásna žena / biely dom / slovenskí ľudia",
        whyAr: "يقضي القانون الإيقاعي السلوفاكي بتقصير النهاية بعد مقطع طويل (krásna لا krásná)؛ والمقابل للـ í التشيكي الطويل هو الثنائي الصوتي ie (biely).",
      },
      quiz: {
        promptAr: "لماذا تُكتب نهاية الصفة المؤنثة 'krásna' و 'múdra' بـ 'a' قصيرة بدلاً من 'á' طويلة مثل 'pekná' و 'dobrá'؟",
        correct: "تطبيقاً للقانون الإيقاعي السلوفاكي الذي يمنع تتابع مقطعين طويلين متجاورين",
        distractors: ["لأنهما صفتان ناعمتان", "لأنهما في حالة المفعول", "لأنهما جمع محايد"],
        explanationAr: "Rytmický zákon (قانون التناوب الإيقاعي) يُلغي طول اللاحقة إذا كان المقطع الذي قبلها مباشرةً يحوي صائتاً طويلاً أو مزدوجاً.",
      },
    },
    aspectPastHabits: {
      summaryAr: "المستقبل والأزمنة الماضية السلوفاكية، وغياب الجسيم som/si في الشخص الثالث (هو/هي/هم)، والأفعال التكرارية بـ -ávať (chodievať, bývať).",
      formulas: [
        { labelAr: "حاضر صريح وبناء الماضي", pattern: "Čítal som (قرأتُ) · Čítala si (قرأتِ) · Čítal / Čítala / Čítali (بدون je/sú في الغائب!)" },
        { labelAr: "التكرار في الماضي بـ -ávať/-ievať", pattern: "Keď som bol malý, chodieval som k babke. (كنتُ أعتاد الذهاب...)" },
        { labelAr: "الفرق في المستقبل مع الحركة", pattern: "pôjdem (سأذهب مشياً — مع ô!) · pôjdeš · pôjdeme | pôjdem autom / budem cestovať" },
      ],
      examples: [
        { target: "Zajtra pôjdeme do Tatier a zostaneme tam tri dni.", phonetic: "/ˈpu̯ɔjdɛmɛ dɔ ˈtacɪɛr/", ar: "غداً سنذهب إلى جبال تاترا وسنبقى هناك ثلاثة أيام (مستقبل pôjdeme بالصائت المزدوج ô!)." },
        { target: "V lete sme chodievali každý týždeň k jazeru.", phonetic: "/ˈxɔɟɪɛvalɪ/", ar: "في الصيف كنا نعتاد الذهاب كل أسبوع إلى البحيرة." },
        { target: "Kolegovia už odišli z kancelárie.", phonetic: "/ˈkɔlɛɡɔvɪɐ uʃ ˈɔdɪʃlɪ/", ar: "لقد غادر الزملاء المكتب بالفعل (بدون sú في الغائب!)." },
      ],
      wrong: {
        wrong: "On je prišiel skoro. / Budem pôjdem domov.",
        right: "On prišiel skoro. / Pôjdem domov (أو Budem chodiť).",
        whyAr: "لا يُضاف المساعد je/sú للماضي في الشخص الثالث؛ ولا يجتمع budem مع الفعل المكتمل أو pôjdem.",
      },
      quiz: {
        promptAr: "ما الصيغة السلوفاكية لمستقبل فعل الحركة 'ísť (يذهب)' للمتكلم المفرد 'أنا'؟",
        correct: "pôjdem",
        distractors: ["budem ísť", "půjdu", "chodím"],
        explanationAr: "المستقبل المستقل لـ ísť في السلوفاكية هو pôjdem (بنفس الحرف المميز ô).",
      },
    },
    quantifiersAgreement: {
      summaryAr: "قواعد الأرقام والمعدود في السلوفاكية: توحد ٢–٤ في الرفع الجمع، وقاعدة ١٠-٢٠ و 5+ (+ Gen جمع ومفرد محايد -lo!)، وشواذ جمع الأعداد الجنسية (dvaja vs dve).",
      formulas: [
        { labelAr: "تطابق العدد ٢-٤ للمذكر العاقل (فريدة السلوفاكية!)", pattern: "dvaja muži / traja študenti / štyria bratia (الأرقام 2-4 لها صيغة خاصة -ia للعاقل المذكر!) vs dve ženy / dve autá!" },
        { labelAr: "فوق 5 (päť فأعلى) و veľa / málo", pattern: "päť kníh / veľa ľudí / koľko hodín (+ Gen جمع مع فعل مفرد محايد: bolo!)" },
        { labelAr: "تصريف الجنسية في الترتيب", pattern: "prvý, druhý, tretí, štvrtý, piaty" },
      ],
      examples: [
        { target: "Dvaja bratia a tri sestry prišli na návštevu.", phonetic: "/ˈdvaja ˈbratɪɐ/", ar: "جاء أخوان (عاقل مذكر ← dvaja!) وثلاث أخوات (غير عاقل/مؤنث ← tri) في زيارة." },
        { target: "Na koncerte bolo dvesto divákov.", phonetic: "/ˈbɔlɔ ˈdvɛstɔ dɪˈvaːkɔw/", ar: "كان في الحفل مئتا متفرج (فعل مفرد محايد bolo!)." },
        { target: "Kúpil som si päť nových zošitov.", phonetic: "/pɛc ˈnɔviːx/", ar: "اشتريتُ خمسة دفاتر جديدة." },
      ],
      wrong: {
        wrong: "Dva bratia prišli. / Päť ľudia tu bolo.",
        right: "Dvaja bratia prišli. / Päť ľudí tu bolo.",
        whyAr: "مع المذكر العاقل الحي تأخذ الأرقام ٢-٤ الصيغ dvaja, traja, štyria؛ وبعد ٥ يوضع المعدود في Genitive الجمع.",
      },
      quiz: {
        promptAr: "اختر العدد السلوفاكي الصحيح أمام المذكر العاقل 'študenti (طلاب)' لـ ٢ و ٣ و ٤:",
        correct: "dvaja · traja · štyria študenti",
        distractors: ["dva · tri · štyri študenti", "dve · troje · štvoro študenti", "dvoch · troch · štyroch študenti"],
        explanationAr: "تأخذ ٢ و ٣ و ٤ مع المذكر العاقل صيغ الرفع الخاصة dvaja/traja/štyria (عكس dve/tri/štyri للباقي).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "إدارة الأفعال السلوفاكية للحالات، واستخدام الجر بعد الأفعال مثل hrať na (+ اللعب على آلة بـ Lokál أو Akuzatív) و rozprávať sa s، و tešiť sa na.",
      formulas: [
        { labelAr: "التشوق والانتظار والحوار", pattern: "tešiť sa na (+ Acc: نا على القادم) vs tešiť sa z (+ Gen: فرح بالماضي/الحاضر) · čakať na (+ Acc)" },
        { labelAr: "النسيان والبحث", pattern: "hľadať (+ Acc: كـ Hľadám kľúče — لا Gen مثل البولندية!) · zabudnúť na (+ Acc)" },
        { labelAr: "الاهتمام والمزاولة", pattern: "zaujímať sa o (+ Acc: O čo sa zaujímaš?) · venovať sa (+ Dativ!)" },
      ],
      examples: [
        { target: "Veľmi sa teším na víkend v horách.", phonetic: "/ˈcɛʃiːm sa na ˈviːkɛnt/", ar: "أتطلع كثيراً إلى عطلة نهاية الأسبوع في الجبال (tešiť sa na)." },
        { target: "Môj kamarát sa zaujíma o moderné umenie.", phonetic: "/zɐˈuːjiːma ɔ/", ar: "صديقي مهتم بالفن الحديث (zaujímať sa o + Acc!)." },
        { target: "Rozumiem všetkému, čo ste mi povedali.", phonetic: "/ˈrɔzumɪɛm ˈfʃɛtkeːmu/", ar: "أفهم كل ما قلتموه لي (rozumieť + Dativ!)." },
      ],
      wrong: {
        wrong: "Zaujímam sa s umením. (تأثر بالبولندية/الروسية) / Teším sa o víkend.",
        right: "Zaujímam sa o umenie. / Teším sa na víkend.",
        whyAr: "zaujímať sa في السلوفاكية (والتشيكية) يأخذ حرف الجر o + حالة المفعول (Accusative) لا الآلة؛ والتشوق لحدث قادم يأخذ na.",
      },
      quiz: {
        promptAr: "أي حرف جر يلي الفعل السلوفاكي 'zaujímať sa (يهتم بـ)' وحالته الإعرابية؟",
        correct: "o + Akuzatív (مثل: zaujímať sa o hudbu / o šport)",
        distractors: ["z + Genitív", "s + Inštrumentál", "bez + Genitív"],
        explanationAr: "تقول السلوفاكية zaujímať sa o niečo (على عكس الروسية والبولندية اللتين تستخدمان Instrumental بلا حرف جر).",
      },
    },
    adverbialClauses: {
      summaryAr: "جمل الغاية والسبب والاستدراك السلوفاكية مع صيغة aby (abychom/aby sme!) والانتباه لتباين الكتابة 'aby sme' منفصلةً عن التشيكية!",
      formulas: [
        { labelAr: "فرق إملائي شهير مع التشيكية: aby sme منفصلة!", pattern: "في السلوفاكية تُكتب بصورة منفصلة: aby som · aby si · aby · aby sme · aby ste! (بينما التشيكية تصلها abych/abychom!)" },
        { labelAr: "الشرط والغاية + صيغة الماضي", pattern: "دائماً + الماضي (-l): Prišiel som, aby sme sa dohodli. (جئتُ لكي نتفق!)" },
        { labelAr: "السبب والاستدراك", pattern: "pretože / lebo (لأن — لهجياً lebo شائعة جداً) · hoci / aj keď (رغم أن) · napriek (+ Dativ: napriek dažďu!)" },
      ],
      examples: [
        { target: "Zavolal som mu, aby sme sa stretli pred prácou.", phonetic: "/ˈabɪ smɛ sɐ ˈstrɛtlɪ/", ar: "اتصلتُ به لكي نلتقي قبل العمل (aby + sme + الماضي stretli!)." },
        { target: "Hoci bola zima, vyšli sme na prechádzku napriek vetru.", phonetic: "/ˈɦɔt͡sɪ ˈbɔla ˈzɪma/", ar: "رغم أنه كان برداً، خرجنا في نزهة رغم الريح (napriek + Dativ!)." },
        { target: "Neprišiel na stretnutie, pretože mu meškal vlak.", phonetic: "/ˈprɛtɔʒɛ/", ar: "لم يأتِ للاجتماع لأن قطاره تأخر." },
      ],
      wrong: {
        wrong: "abychom sa stretli (تشيكية!) / aby prídeš zajtra.",
        right: "aby sme sa stretli / aby si prišiel zajtra.",
        whyAr: "تُفصل som/si/sme/ste بعد aby في السلوفاكية (aby som، aby si، aby sme، aby ste)، ويُوضع الفعل في الماضي بعدها!",
      },
      quiz: {
        promptAr: "كيف تُكتب عبارة الغاية 'لكي نكون (نحن)' بصورة صحيحة في السلوفاكية؟",
        correct: "aby sme boli",
        distractors: ["abychom byli", "aby sme budeme", "abysme boli"],
        explanationAr: "السلوفاكية تفصل aby عن som/si/sme/ste وتُلحقها بصيغة الماضي للفعل.",
      },
    },
    wishesConditionals: {
      summaryAr: "بنية الشرط والتمني السلوفاكية باستخدام keby + som/si/sme/ste المنفصلة دائماً، والتمني بـ Keby len / Bodaj by!.",
      formulas: [
        { labelAr: "بنية الشرط التخيلي: keby + الضمير المساعد", pattern: "keby som · keby si · keby · keby sme · keby ste + صيغة الماضي ← (جواب الشرط: الفاعل/الفعل + by som/si/sme/ste!)" },
        { labelAr: "الندم في الماضي", pattern: "Keby som bol vedel, bol by som prišiel. (إضافة bol لندم الماضي!)" },
        { labelAr: "التمني المؤثر", pattern: "Kiež by... / Keby len... (يا ليت!)" },
      ],
      examples: [
        { target: "Keby som mal viac času, naučil by som sa po arabsky.", phonetic: "/ˈkɛbɪ sɔm mal/", ar: "لو كان عندي وقت أكثر، لتعلمتُ العربية (لاحظ: keby som، ثم naučil by som sa!)." },
        { target: "Kiež by už prišla jar a oteplilo sa!", phonetic: "/ˈkɪɛʃ bɪ uʃ/", ar: "ليت الربيع يأتي بالفعل ويدفأ الجو!" },
        { target: "Mohli by ste mi prosím zopakovať tú vetu?", phonetic: "/ˈmɔɦlɪ bɪ scɛ/", ar: "هل يمكنكم من فضلكم إعادة تلك الجملة لي؟" },
      ],
      wrong: {
        wrong: "Keby som mal peniaze, kúpil bych dom. (خطأ تشيكي)",
        right: "Keby som mal peniaze, kúpil by som dom.",
        whyAr: "تُبنى الشرطية للمتكلم المفرد في السلوفاكية بـ by som وليس bych؛ وللمخاطب المفرد بـ by si لا bys.",
      },
      quiz: {
        promptAr: "اختر الإجابة السلوفاكية الصحيحة لجملة 'كنتُ سأساعدكم بكل سرور (الفعل pomócť)':",
        correct: "Rád by som vám pomohol.",
        distractors: ["Rád bych vám pomohl.", "Rád som by vám pomohol.", "Rád by vám pomohol som."],
        explanationAr: "في السلوفاكية تتألف الشرطية في المتكلم من كلمة by ثم som في المرتبة الثانية من الجملة.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "العمل غير الشخصي والمجهول في السلوفاكية، ونقل الكلام، والصياغات الإخبارية المعتمدة على الضمير המوصولي ktorý و čo.",
      formulas: [
        { labelAr: "المبني للمجهول (Trpný rod)", pattern: "byť + اسم مفعول (-ný / -tý): List bol odoslaný · Zmluva sa podpisuje (انعكاسي!)." },
        { labelAr: "التركيز بالربط بـ práve / to je ... ktorý", pattern: "To je ten problém, ktorý musíme vyriešiť." },
        { labelAr: "نقل السؤال والشرط المدمج بـ či", pattern: "Opýtal sa, či už odchádzame. (سأل ما إذا كنا نغادر — أداة هل المدمجة هي či!)" },
      ],
      examples: [
        { target: "Neviem, či budú mať zajtra otvorené.", phonetic: "/ˈɲɛvɪɛm t͡ʃɪ ˈbuduː/", ar: "لا أعرف ما إذا كانوا سيفتحون غداً (či = whether!)." },
        { target: "Nová knižnica sa práve otvára pre verejnosť.", phonetic: "/sa ˈprɑːvɛ ˈɔtvaːra/", ar: "تُفتح المكتبة الجديدة الآن للجمهور." },
        { target: "Dom bol postavený v minulom storočí.", phonetic: "/bɔl ˈpɔstavɛniː/", ar: "بُنيَ البيت في القرن الماضي." },
      ],
      wrong: {
        wrong: "Neviem, ak príde zajtra. (كالك إنجليزي بـ if!)",
        right: "Neviem, či príde zajtra.",
        whyAr: "السؤال غير المباشر بمعنى (whether / ما إذا كان) يستخدم الأداة či حصراً، بينما ak تعني (لو/إن الشرطية).",
      },
      quiz: {
        promptAr: "أي أداة تستخدم لربط السؤال المدمج 'سألتُه هل فهمَ (whether he understood)' في السلوفاكية؟",
        correct: "či (Spýtal som sa ho, či rozumel.)",
        distractors: ["ak", "keď", "že"],
        explanationAr: "تستعمل السلوفاكية či للسؤال غير المباشر، بينما ak للشرط الحقيقي، و že لـ 'أن' التقريرية.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "نظام الاشتقاق في السلوفاكية: السوابق واللواحق المهنية (-ár, -ník, -ka)، والأسماء الفعلية بـ -nie/-tie، والقانون الإيقاعي في التكوين.",
      formulas: [
        { labelAr: "المكان والعمل والمهنة", pattern: "-áreň (مخبز pekáreň، مقهى kaviareň — مؤنث بـ ň!) · -ník (عامل/قاموس slovník) · -ka (تأنيث المهنة)" },
        { labelAr: "الأسماء المصدرية بـ -ie", pattern: "čítanie (قراءة) · písanie · učenie (دائماً محايدة + قصر النهاية إن وجد طول سابق مثل videnie!)" },
        { labelAr: "تليين الحروف d, t, n, l أمام -e, -i, -í, -ia, -ie!", pattern: "لفظياً تُرقّق التاء والدال والنون واللام تلقائياً قبل i/e رغم كتابتها بلا علامة فوقها: deti [ďeci], tenký, nie [ňie]!" },
      ],
      examples: [
        { target: "Stretli sme sa v novej kaviarni vedľa pekárne.", phonetic: "/ˈkavɪɐrɲɪ ... ˈpɛkaːrɲɛ/", ar: "التقينا في المقهى الجديد بجانب المخبز (-áreň تخضع للقانون الإيقاعي بعد káva←kaviareň ولكن pekár←pekáreň!)." },
        { target: "Učenie sa cudzích jazykov rozvíja myslenie.", phonetic: "/ˈut͡ʃɛɲɪɛ sa/", ar: "تعلم اللغات الأجنبية يطوّر التفكير." },
        { target: "Priateľstvo a dôvera sú základom dobrých vzťahov.", phonetic: "/ˈprɪɐcɛʎstvɔ/", ar: "الصداقة والثقة هما أساس العلاقات الجيدة." },
      ],
      wrong: {
        wrong: "kaviáreň (مخالفة القانون الإيقاعي بعد ia الطويلة!) / ten kaviareň (مذكر خطأ)",
        right: "kaviareň (تأخذ مؤنثاً بـ tá: tá kaviareň!)",
        whyAr: "وجود المقطع المزدوج الطويل ia في kaviareň يجبر اللاحقة -eň على التقصير (لا -áreň)؛ وأماكن -áreň/-iareň كلها مؤنثة.",
      },
      quiz: {
        promptAr: "ما الجنس النحوي الثابت لأسماء الأماكن السلوفاكية المنتهية بـ '-áreň / -iareň' (مثل kaviareň, lekáreň, cukráreň)؟",
        correct: "مؤنث دائماً (tá kaviareň, tá lekáreň)",
        distractors: ["مذكر دائماً", "محايد دائماً", "جمع لا مفرد له"],
        explanationAr: "الأسماء المنتهية بـ -áreň/-iareň تشكل أماكن بيع أو تقديم خدمات وهي مؤنثة قياسياً.",
      },
    },
    punctuationMechanics: {
      summaryAr: "الخصائص الإملائية الفريدة للسلوفاكية: الحروف الأربعة الفارقة عن التشيكية (ä, ô, ĺ, ŕ!)، وحظر حرف ě و ř كلياً، وقواعد التليين والتباعد.",
      formulas: [
        { labelAr: "الحروف السلوفاكية الفارقة!", pattern: "ä (بعد b/p/m/v: mäso, päť, deväť) · ô (تُلفظ /u̯o/: stôl, kôň, môj) · ĺ / ŕ (اللام والراء الطويلتان كحرفي علة: vĺča, kŕmiť)!" },
        { labelAr: "عدم وجود ř أو ě أو ů في السلوفاكية!", pattern: "مكان ě ← ie أو e (mesto لا město) · مكان ř ← r أو ž · مكان ů ← ô (stôl لا stůl)!" },
        { labelAr: "قانون الفواصل والنفي", pattern: "لا تضاف فاصلة قبل a/ale؟ انتبه: قبل ale/no/že/aby/keby توضع فاصلة دائماً؛ وتفصل nie عن الفعل: neviem (متصلة بالأفعال في السلوفاكية و التشيكية كليهما! عكس البولندية!)." },
      ],
      examples: [
        { target: "Na stole leží päť kníh a môj nový slovník.", phonetic: "/pɛc kɲiːx ... mu̯ɔj/", ar: "على الطاولة خمسة كتب وقاموسي الجديد (ä في päť و ô في môj؛ ويُلاحظ أن stôl تتحول إلى stole عندما يفتح المقطع!)." },
        { target: "Včera som nevedel, kde si bol, ale dnes to už viem.", phonetic: "/ˈɲɛvɛɟɛl/", ar: "أمس لم أعلم (nevedel متصلة!) أين كنتَ، ولكنني أعرف ذلك اليوم (فاصلة قبل kde و ale)." },
        { target: "Kúpil som si drahý stôl, vŕtačku a červené jablko.", phonetic: "/stu̯ɔl ... ˈvr̩ːtat͡ʃku/", ar: "اشتريتُ طاولة غالية ومثقاباً (ŕ كصائت طويل!) وتفاحة حمراء." },
      ],
      wrong: {
        wrong: "ne vedel (فصل أداة النفي عن الفعل!) / stůl / město (حروف تشيكية في نص سلوفاكي!)",
        right: "nevedel / stôl / mesto",
        whyAr: "تلتصق سابقة النفي ne- بالفعل في السلوفاكية والتشيكية (neviem, nebol, nechcem)، وتُستبدل ů و ě بـ ô و e/ie.",
      },
      quiz: {
        promptAr: "أي كلمة مما يلي مكتوبة بإملاء سلوفاكي أصيل 100% (وليس تشيكياً أو بولندياً)؟",
        correct: "môj stôl · deväť · neviem",
        distractors: ["můj stůl · devět · nie wiem", "môj stůl · deväť · ne viem", "můj stůl · deväť · nevedieť"],
        explanationAr: "الرموز ô (في môj/stôl) و ä (في päť/deväť) واتصال ne بالفعل (neviem) هي البصمات الذهبية للسلوفاكية.",
      },
    },
  },
  {
    lang: "hu",
    nameAr: "المجرية",
    pronounMatrix: {
      summaryAr: "الضمائر المجرية: تصريف حروف الجر نفسها بضمائر الملكية (nekem، velem، rólam، hozzám!) والضمير المباشر الخاص للمخاطب من المتكلم «-lak/-lek»!",
      formulas: [
        { labelAr: "حروف الجر المتصرفة مع الضمائر (فريدة!)", pattern: "nekem/neked/neki (لي/لك/له) · velem/veled/vele (معي/معك/معه) · rólam/rólad (عني) · bennem/benned (فيّ)" },
        { labelAr: "اللاحقة المدمجة -lak / -lek (أنا ← أنتَ/أنتم!)", pattern: "Látlak! (أنا أراك!) · Szeretlek! (أنا أحبك!) · Várlak! (أنا أنتظرك! — تختصر الفاعل والمفعول في كلمة واحدة!)" },
        { labelAr: "التأكيد والملكية المستقلة", pattern: "enyém (لي) · tied (لك) · övé (له/لها) · miénk · tietek · övék · magam (بنفسي)" },
      ],
      examples: [
        { target: "Holnap meglátogatlak téged, és viszek neked egy könyvet.", phonetic: "/ˈmɛɡlaːtoɡɒtlɒk/", ar: "غداً سأزورك أنا (نهاية -lak!)، وسأحضر لك كتاباً (neked!)." },
        { target: "Eljössz velem a moziba? — Szívesen megyek veled!", phonetic: "/ˈvɛlɛm ... ˈvɛlɛd/", ar: "هل تأتي معي إلى السينما؟ — أذهب معك بكل سرور!" },
        { target: "Ez a kulcs az enyém, az pedig a tied.", phonetic: "/ɒz ˈɛɲeːm/", ar: "هذا المفتاح لي، وذلك لك (تسبقها أداة التعريف a/az!)." },
      ],
      wrong: {
        wrong: "Én látom téged (الأفصح والأصيل -lak!) / Én megyek -val te (بدون دمج الحرف بالضمير).",
        right: "Látlak (téged). / Veled megyek.",
        whyAr: "لا تأتي حروف الجر/اللواحق كـ -val أو -nak أمام الضمير الشخصي أبداً؛ بل يمتص الحرفُ لاحقةَ الضمير (velem, veled, veletek).",
      },
      quiz: {
        promptAr: "ماذا تعني اللاحقة المجرية '-lak / -lek' في آخر الفعل مثل 'Várlak!' أو 'Megértelek!'؟",
        correct: "الفاعل 'أنا' والمفعول به 'أنت/أنتم' مدمجان في فعل واحد ('أنتظرك' / 'أفهمك')",
        distractors: ["صيغة الماضي البعيد", "الجمع المبني للمجهول", "النفي القاطع"],
        explanationAr: "تنفرد المجرية بتصريف خاص حين يكون الفاعل المتكلم (én) والمفعول المخاطب (téged/titeket) عبر اللاحقة -lak/-lek.",
      },
    },
    questionMatrix: {
      summaryAr: "الاستفهام المجري: وضع أداة السؤال أو البؤرة قبل الفعل مباشرةً، وإلزام الأداة -e المتصلة بشرطة للسؤال بنعم/لا (الاختيارية شفهياً واللازمة في المدمج!).",
      formulas: [
        { labelAr: "الجسيم السؤالي -e المفصول بشرطة", pattern: "Tudsz-e magyarul? (في الرسمي والشرط المدمج: Nem tudom, jön-e = لا أعرف هل سيأتي!)" },
        { labelAr: "حظر تعدد 'e' في الغائب وحكم البؤرة!", pattern: "تُحذف الكلمة التي فيها السؤال في الموقع قبل الفعل مباشرة: Mikor mész haza? · Ki volt ott?" },
        { labelAr: "التكرار في الجواب بدل نعم أحياناً", pattern: "Eljössz? — El! (فصل السابقة الفعلية el للتأكيد بالإثبات!)" },
      ],
      examples: [
        { target: "Megkérdeztem tőle, hogy ráér-e holnap délután.", phonetic: "/ˈraːeːr ɛ/", ar: "سألتُه ما إذا كان متفرغاً غداً بعد الظهر (-e في السؤال المدمج وجوبية!)." },
        { target: "Melyik busz megy a repülőtérre?", phonetic: "/ˈmɛjik bus/", ar: "أيّ حافلة تتجه إلى المطار؟" },
        { target: "Elolvastad a cikket? — El, nagyon tetszett.", phonetic: "/ˈɛlolvɒʃtɒd ... ɛl/", ar: "هل قرأتَ المقال؟ — نعم قرأته (الإجابة بتكرار السابقة el!)." },
      ],
      wrong: {
        wrong: "Nem tudom, ha ő jön holnap. (ترجمة إنجليزية لـ if بدل -e!)",
        right: "Nem tudom, hogy eljön-e holnap.",
        whyAr: "السؤال المدمج بمعنى (whether / هل) لا يستعمل الأداة ha (إن الشرطية) بل (hogy ...) + الفعل ملحقاً به -e.",
      },
      quiz: {
        promptAr: "كيف تصاغ جملة 'لا أعلم ما إذا كان الطقس سيكون جميلاً (whether)' في المجرية؟",
        correct: "Nem tudom, hogy szép lesz-e az idő.",
        distractors: ["Nem tudom, ha szép lesz az idő.", "Nem tudom, mikor szép-e az idő.", "Nem tudom, hogy szép lesz hogy."],
        explanationAr: "تستوجب أسئلة (هل/ما إذا كان) غير المباشرة وضع -e (متصلة بشرطة بالفعل أو الكلمة الرئيسية) لا ha.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "النظام المكاني المجري التساعي المذهل (الداخل -ban/-ba/-ból، السطح -on/-ra/-ról، الجوار -nál/-hoz/-tól) وحروف الجر الخلفية ثلاثية الاتجاه (alatt/alá/alól)!",
      formulas: [
        { labelAr: "المثلث المكاني الثلاثي: أين؟ ← إلى أين؟ ← من أين؟", pattern: "داخلي: -ban/-ben · -ba/-be · -ból/-ből | سطحي: -on/-en/-ön · -ra/-re · -ról/-ről | مجاور: -nál/-nél · -hoz/-hez/-höz · -tól/-től!" },
        { labelAr: "حروف مكانية خلفية تتصرف بنفس المثلث!", pattern: "فوق: felett (ثبات) / fölé (حركة نحو) / fölül (من تحت/فوق) · تحت: alatt / alá / alól · أمام: előtt / elé / elől!" },
        { labelAr: "المواصلات واللواحق ذات الإدغام v→الصامت الأخير!", pattern: "-val/-vel (مع/بـ: busz + val = busszal! · taxi + val = taxival · kéz + vel = kézzel!)" },
      ],
      table: {
        headers: ["المجال", "الثبات (Hol?)", "الاتجاه (Hova?)", "الانطلاق (Honnan?)"],
        rows: [
          ["داخل (ház)", "ház-ban", "ház-ba", "ház-ból"],
          ["سطح (asztal)", "asztal-on", "asztal-ra", "asztal-ról"],
          ["قرب/شخص (orvos)", "orvos-nál", "orvos-hoz", "orvos-tól"],
        ],
      },
      examples: [
        { target: "Kiveszem a kulcsot a táskából és leteszem az asztalra.", phonetic: "/ˈtaːʃkaːboːl ... ˈɒstɒlrɒ/", ar: "أُخرج المفتاح من داخل الحقيبة (-ból) وأضعه على الطاولة (-ra!)." },
        { target: "Metróval járok dolgozni, nem busszal.", phonetic: "/ˈmɛtroːvɒl ... ˈbusːɒl/", ar: "أذهب للعمل بالمترو لا بالحافلة (تضاعف sz+v ← ssz في busszal!)." },
        { target: "A macska bement a kanapé alá, most pedig ott alszik a kanapé alatt.", phonetic: "/ˈɒlaː ... ˈɒlɒtː/", ar: "دخلت القطة إلى تحت الأريكة (حركة alá)، والآن تنام تحت الأريكة (ثبات alatt!)." },
      ],
      wrong: {
        wrong: "Bemegyek a szobában. (استخدام -ban للثبات بدل -ba للحركة!) / buszval.",
        right: "Bemegyek a szobába. / busszal.",
        whyAr: "يميز المجريون بصرامة بين الثبات (-ban/-on/-nál) والحركة نحو المكان (-ba/-ra/-hoz)؛ ويندمج الحرف v من -val مع الصامت الأخير.",
      },
      quiz: {
        promptAr: "اختر اللواحق السليمة لـ 'الكتاب في الحقيبة (ثبات)' و 'أضع الكتاب في الحقيبة (حركة)' لاسم الحقيبة (táska — خلفية):",
        correct: "a táskában (ثبات -ban) · a táskába (حركة -ba)",
        distractors: ["a táskába · a táskában", "a táskán · a táskára", "a táskából · a táskában"],
        explanationAr: "يتذكرها المتعلم بحرف n الساكن للثبات (-ban/-on) وغيابه للحركة (-ba/-ra): táskában (في) ↔ táskába (إلى داخل)، وملاحظة إطالة a←á عند الإلحاق!",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "قاعدة مفاجئة في المجرية: الصفة قبل الاسم لا تُجمع ولا تأخذ لاحقة حالة أبداً! بل تظل مفردة جامدة، ولكنها تأخذها فقط عندما تأتي خبراً!",
      formulas: [
        { labelAr: "ثبات الصفة قبل الاسم!", pattern: "piros almák (تفاحات حمراء — الصفة piros مفردة!) · a nagy házakban (في البيوت الكبيرة — csak على الاسم!)!" },
        { labelAr: "تطابق الصفة في الخبر بعد lenni!", pattern: "Az almák pirosak. · A könyvek érdekesek. (عندما تكون خبراً مستقلاً، تأخذ علامة الجمع فقط!)." },
        { labelAr: "تكوين الظرف بـ -an/-en و -ul/-ül", pattern: "gyors → gyorsan · szép → szépen · jó → jól · magyar → magyarul (بلغة ما بـ -ul/-ül!)" },
      ],
      examples: [
        { target: "Három új, érdekes magyar könyvet vettem a boltban.", phonetic: "/ˈhaːrom uːj ˈeːrdɛkɛʃ/", ar: "اشتريتُ ثلاثة كتب مجرية جديدة شيقة (الصفات تبقى مفردة بلا لاحقة -t أو -k!)." },
        { target: "Ezek a feladatok nagyon könnyűek és hasznosak.", phonetic: "/ˈkøɲːyːɛk/", ar: "هذه المهام سهلة ومفيدة جداً (في الخبر أخذت علامة الجمع -ek/-ak!)." },
        { target: "Már elég jól és gyorsan beszélek magyarul.", phonetic: "/ˈmɒɟɒrul/", ar: "صرتُ أتحدث المجرية بشكل جيد وسريع بما يكفي." },
      ],
      wrong: {
        wrong: "pirosak almákat ettem / beszélek magyarnak.",
        right: "piros almákat ettem / beszélek magyarul.",
        whyAr: "ممنوع وضع علامات الجمع أو الحالة على الصفات الواقعة قبل الاسم في المجرية؛ واللغات مع التحدث والقراءة والكتابة تأخذ -ul/-ül.",
      },
      quiz: {
        promptAr: "كيف نصوغ العبارة المجرية 'رأيتُ منازل جميلة (szép + ház + جمع ومفعول به)'؟",
        correct: "Szép házakat láttam. (الصفة szép تبقى جامدة بلا جمع وبلا -t!)",
        distractors: ["Szépeket házakat láttam.", "Szépek házak láttam.", "Szépt házt láttam."],
        explanationAr: "الصفة المنسوبة للاسم في المجرية ثابتة الشكل تماماً وتحمل الكلمة الاسمية وحدها لاحقة الجمع (-k) والمفعول (-t).",
      },
    },
    aspectPastHabits: {
      summaryAr: "إعجاز البؤرة والسابقة الفعلية (Igekötők: meg-, el-, be-, ki-, fel-, le-) وانفصالها عند النفي والسؤال والتوكيد!",
      formulas: [
        { labelAr: "قانون انفصال السابقة (Igekötő elválása!)", pattern: "في الإثبات العادي تتصل السابقة: Elolvastam. (أنهيتُ قراءتها) | مع النفي (nem) أو البؤرة أو السؤال ← تنفصل السابقة وتقف بعد الفعل!: Nem olvastam el! / Mikor olvastad el?" },
        { labelAr: "توسّط الفعل المساعد!", pattern: "عند وجود akar/tud/kell/fog ← يدخل الفعل المساعد بين السابقة والمصدر: Meg akarom nézni! (أريد مشاهدتها!)" },
        { labelAr: "التفريق بين الناقص والمكتمل بالسابقة", pattern: "írtam (كنت أكتب) vs megírtam (كتبتُ وأتممتُ) · szoktam + مصدر (أعتاد أن — تفيد العادة الحاضرة والماضية!)" },
      ],
      examples: [
        { target: "Elmentem a boltba, de sajnos nem vettem meg a kenyeret.", phonetic: "/ˈɛlmɛntɛm ... nɛm ˈvɛtːɛm mɛɡ/", ar: "ذهبتُ إلى المتجر (متصلة elmentem)، لكنني للأسف لم أشترِ الخبز (انفصلت meg بعد vettem بسبب nem!)." },
        { target: "Hétvégén mindig szoktam futni egy kicsit.", phonetic: "/ˈsoktɒm ˈfutni/", ar: "في عطلة نهاية الأسبوع أعتاد دائماً الركض قليلاً (szoktam تفيد العادة!)." },
        { target: "Meg kell tanulnom ezeket a szabályokat.", phonetic: "/mɛɡ kɛlː ˈtɒnulnom/", ar: "يجب عليّ أن أتعلم هذه القواعد (توسّطت kell بين meg والمصدر الشخصي!)." },
      ],
      wrong: {
        wrong: "Nem elmentem tegnap. / Akarok megnézni ezt.",
        right: "Nem mentem el tegnap. / Meg akarom nézni ezt.",
        whyAr: "تأمر أداة النفي nem والـ -e والسؤال والأمر والتركيز (فقط X) بانفصال السابقة الفعلية إلى ما بعد الفعل المصرف؛ ويتوسط akar/tud/kell/szeretne بينهما.",
      },
      quiz: {
        promptAr: "اختر الترتيب السليم لعبارة 'لم أستطع أن أُنهي (befejezni) العمل أمس' في المجرية:",
        correct: "Tegnap nem tudtam befejezni a munkát. (أو من غير مساعد: Tegnap nem fejeztem be)",
        distractors: ["Tegnap nem befejeztem a munkát.", "Tegnap be nem fejeztem a munkát.", "Tegnap nem tudtam fejezni be."],
        explanationAr: "عند النفي (nem) ينفصل البادئ قبل الفعل المصرف (nem fejeztem be)، وعند وجود المساعد ينتقل البادئ أحياناً قبل غير المنفي أو يبقى متصلاً بالمصدر بعد tudtam.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "أعجب قواعد الكمية المجرية: بعد أي رقم أو كلمة كمية (sok, néhány, hány) يظل الاسم مفرداً دائماً وكذلك الفعل! (ألف طالب = ezer diák لا diákok!).",
      formulas: [
        { labelAr: "المفرد الإلزامي بعد الأعداد والكميات!", pattern: "két könyv · tíz ház · sok ember · néhány nap · hány diák (ممنوع جمع الاسم بـ -k بعد عدد أو محدد كمية!)" },
        { labelAr: "تصريف kettő vs két!", pattern: "قبل الاسم نستخدم két دوماً (két barát، két óra)؛ بينما عند الوقوف وحيداً في الجواب/الحساب نقول kettő!" },
        { labelAr: "أعضاء الجسم الزوجية مفردة!", pattern: "szem (عينان!) · kéz (يدان!) · láb (قدمان!) — Fáj a szemem (= عيناي تؤلماني!؛ وإذا أريدت واحدة: az egyik szemem!)." },
      ],
      examples: [
        { target: "Öt új szót és sok hasznos kifejezést tanultam ma.", phonetic: "/øt uːj soːt/", ar: "تعلمتُ اليوم خمس كلمات جديدة وتعبيرات مفيدة كثيرة (كلها مفردة بـ -t فقط بلا -k!)." },
        { target: "Hány testvéred van? — Kettő, két nővérem van.", phonetic: "/ˈkɛtːøː ... keːt ˈnøːveːrɛm/", ar: "كم أخاً/أختاً لديك؟ — اثنان (kettő منفردة!)، لدي أختان كبريان (két أمام الاسم!)." },
        { target: "Mindkét kezem tele van csomagokkal.", phonetic: "/ˈmindkeːt ˈkɛzɛm/", ar: "كلتا يديّ ممتلئة بالطرود (مفرد kezem = يداي الاثنتان!)." },
      ],
      wrong: {
        wrong: "három könyvek / sok emberek vannak itt / kettő alma",
        right: "három könyv / sok ember van itt / két alma",
        whyAr: "تلتزم المجرية بإفراد المعدود وفعله بعد أي عدد أو كمية (sok, több, kevés, néhány, hány)؛ ونقول két أمام الاسم و kettő مستقلة.",
      },
      quiz: {
        promptAr: "اختر الترجمة المجرية الصحيحة لعبارة 'في المدينة الكثير من السياح (sok + turista + van/vannak)':",
        correct: "A városban sok turista van.",
        distractors: ["A városban sok turisták vannak.", "A városban sok turista vannak.", "A városban sokat turisták van."],
        explanationAr: "تُبقي المجرية كلاً من الاسم المعدود (turista) والفعل (van) في حالة المفرد تماماً بعد الأرقام ومحددات الكمية.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "الازدواج العظيم في المجرية: التصريف غير المعرّف مقابل المعرّف (Alanyi vs Tárgyas ragozás!) حسب تعريف المفعول به!",
      formulas: [
        { labelAr: "قانون التصريفين المجريين (أهم قاعدة في المجرية!)", pattern: "1) غير معرّف (Alanyi: olvasok, kérek): مفعول نكرة (egy könyvet)، غير موجود، أو ضمير استفهام/نكرة، أو متكلم/مخاطب! | 2) معرّف (Tárgyas: olvasom, kérem): مفعول بأداة a/az، اسم علم، ضمير ملكية (-m/-d)، غائب ضمير (őt/azt/ezt)، أو جملة hogy!" },
        { labelAr: "مثال تطبيقي فوري (نكرة vs معرفة)", pattern: "Látok egy autót (أرى سيارةً ما — -ok) vs Látom az autót / Látom Pétert (أرى السيارة / بيتر — -om!)" },
        { labelAr: "تلازمات الأفعال باللواحق", pattern: "gondol + -ra/-re (يفكر في) · vár + -ra/-re (ينتظر) · fél + -tól/-től (يخاف من) · örül + -nak/-nek (يفرح لـ)" },
      ],
      examples: [
        { target: "Kérek egy kávét, és kérem a számlát is.", phonetic: "/ˈkeːrɛk ɛɟ ˈkaːveːt ... ˈkeːrɛm/", ar: "أطلب قهوةً (نكرة ← kérek!)، وأطلب الفاتورة أيضاً (معرف a ← kérem!)." },
        { target: "Már régóta várom a válaszodat, és örülök a hírnek.", phonetic: "/ˈvaːrom ... ˈøryløk/", ar: "أنتظر جوابك منذ مدة طويلة (vár على -ra والمفعول معرف ملكية ← várom!)، وأفرح بالخبر (örül + -nek)." },
        { target: "Tudod, hogy hol találkozunk holnap?", phonetic: "/ˈtudod hoɟ/", ar: "هل تعلم أين نلتقي غداً؟ (مفعول الجملة بـ hogy يستوجب التصريف المعرف tudod لا tudsz!)." },
      ],
      wrong: {
        wrong: "Olvasok a könyvet. / Olvasom egy könyvet. / Várok téged (صحيح مع -lak! Várlak، لا várom!).",
        right: "Olvasom a könyvet. / Olvasok egy könyvet.",
        whyAr: "إذا عُرّف المفعول الغائب (a könyvet, ezt, Péter-t) وجب التصريف المعرّف (-om, -od, -ja)؛ وإذا نُكّر أو ذُكر للمخاطب/المتكلم وجب غير المعرف (-ok, -sz, Ø) أو -lak.",
      },
      quiz: {
        promptAr: "أي خيار يستخدم التصريف السليم للفعل 'ismer (يعرف)' مع 'شخص ما (valakit)' مقابل 'المدينة (Budapestet)'؟",
        correct: "Ismerek valakit · Ismerem Budapestet",
        distractors: ["Ismerem valakit · Ismerek Budapestet", "Ismerek valakit · Ismerek Budapestet", "Ismerem valakit · Ismerem Budapestet"],
        explanationAr: "اسم النكرة والمبهم (valakit) يأخذ التصريف غير المعرف (Ismerek)، بينما اسم العلم (Budapestet) معرّف فيأخذ التصريف المعرف (Ismerem).",
      },
    },
    adverbialClauses: {
      summaryAr: "الروابط الظرفية المجرية مع صيغ المصدر الشخصي (Főnévi igenév személyragozása!) بوجود kell / szabad / tilos و żeby / hogy + Felszólító mód!",
      formulas: [
        { labelAr: "المصدر المتصرّف شخصياً (فريدة المجرية!)", pattern: "Nekem mennem kell (يجب أن أذهب: menni + em = mennem!) · Neked látnod kell · Nekünk tanulnunk kell!" },
        { labelAr: "الغاية مع hogy + صيغة الأمر (Felszólító mód -j-)!", pattern: "Azért jöttem, hogy segítsek (تأخذ الجملة الغائية بعد hogy صيغة الأمر/الالتزامي -j- دائماً!)" },
        { labelAr: "الاستدراك بالجملة والاسم", pattern: "bár / noha / habár (رغم أن) · annak ellenére, hogy... · ellenére (+ المسبوق، بـ m/d أحياناً)" },
      ],
      examples: [
        { target: "Korán kell kelnem, hogy elérjem az első vonatot.", phonetic: "/ˈkɛlnɛm hoɟ ˈɛleːrjɛm/", ar: "يجب أن أستيقظ باكراً (kelnem شخصي!) لكي ألحق بالقطار الأول (elérjem بصيغة الأمر الالتزامية!)." },
        { target: "Bár nagyon fáradt volt, mégis befejezte a munkát.", phonetic: "/baːr ˈnɒɟon ˈfaːrɒtː/", ar: "على الرغم من أنه كان متعباً جداً، فقد أنهى العمل مع ذلك." },
        { target: "Nem szabad itt parkolnunk.", phonetic: "/ˈpɒrkolnuŋk/", ar: "لا يجوز لنا أن نركن هنا." },
      ],
      wrong: {
        wrong: "Nekem kell menni (مقبولة بالعامية، لكن في الفصحى مع تحديد الفاعل nekem الأجمل والأدق: mennem!) / Azért tanulok, hogy jól beszélek.",
        right: "Nekem mennem kell. / Azért tanulok, hogy jól beszéljek.",
        whyAr: "جملة الغاية بـ (azért) hogy تتطلب تحويل الفعل إلى الصيغة الالتزامية الأمرية (beszéljek لا beszélek)!",
      },
      quiz: {
        promptAr: "كيف تصاغ الجملة المجرية 'يجب علينا أن نذهب الآن' بتصريف المصدر الشخصي مع الضمير 'نحن (nekünk)'؟",
        correct: "(Nekünk) most mennünk kell.",
        distractors: ["Mi kell megyünk.", "Nekünk kellünk menni.", "Mi most menni kellünk."],
        explanationAr: "مع كلمات الإلزام غير الشخصية (kell, lehet, tilos, érdemes) يتلقى المصدر نفسُه لاحقة الملكية للشخص: mennem, menned, mennie, mennünk.",
      },
    },
    wishesConditionals: {
      summaryAr: "الشرطية التخيّلية المجرية بـ -na/-ne و -ná/-né (التناوب وفق الصوائت والتصريفين!)، وصيغة الندم الماضي بإضافة «volna»!",
      formulas: [
        { labelAr: "تكوين الحاضر التخيلي (Feltételes mód)", pattern: "غير معرّف: -nék / -nál / -na / -nánk (أو -nék/-nél/-ne/-nénk للرقائق) | معرف: -nám/-nád/-ná/-nánk (Szeretném = أودّ، Tudnám = لكنت أعلم)!" },
        { labelAr: "الندم في الماضي = الماضي العادي + volna!", pattern: "Ha tudtam volna, elmentem volna! (أسهل طريقة في العالم: الماضي العادي + كلمة volna غير المتغيرة في الشطرين!)" },
        { labelAr: "التمني المؤثر بـ Bárcsak!", pattern: "Bárcsak itt lennél! (ليتك كنت هنا!) · Bárcsak eljött volna! (ليته أتى!)" },
      ],
      examples: [
        { target: "Ha több időm lenne, többet olvasnék.", phonetic: "/hɒ tøbː ˈidøːm ˈlɛnːɛ/", ar: "لو كان لدي وقت أكثر، لقرأتُ أكثر (أداة -ne/-nék في الحاضر الشرطي!)." },
        { target: "Ha korábban szóltál volna, segíthettem volna neked.", phonetic: "/ˈsoːltaːl ˈvolnɒ/", ar: "لو كنتَ قد أخبرتني أبكر، لكنتُ استطعتُ مساعدتك (volna للندم الماضي!)." },
        { target: "Bárcsak holnap is ilyen szép idő lenne!", phonetic: "/ˈbaːrt͡ʃɒk/", ar: "يا ليت غداً أيضاً يكون مثل هذا الطقس الجميل!" },
      ],
      wrong: {
        wrong: "Szeretnék kérni egy kávét → صحيح، لكن خطأ: Ha tudnék tegnap, segítettem volna (خلط ماضٍ بـ -nék بدل tudtam volna).",
        right: "Ha tegnap tudtam volna, segítettem volna.",
        whyAr: "للإشارة لشرطٍ وندمٍ في الماضي نضع الماضي العادي متبوعاً بكلمة volna الثابتة في كلتا الجملتين لا لاحقة -na/-ne.",
      },
      quiz: {
        promptAr: "ما الصيغة السليمة في المجرية لجملة الشرط الماضي 'لو كنتُ في البيت أمس (وتخيل ندم)'؟",
        correct: "Ha tegnap otthon lettem volna...",
        distractors: ["Ha tegnap otthon lennék...", "Ha tegnap otthon leszek...", "Ha tegnap otthon volt volna..."],
        explanationAr: "ماضي الشرط من lenni (يكون) هو lettem volna / lettél volna / lett volna (نستعمل جذر lett- مع volna لا volt volna!).",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "أسرار ترتيب الكلمات في الجملة المجرية القائم على البؤرة (Fókusz: ما يأتي مباشرةً قبل الفعل المصرف هو المعلومة الجديدة والأهم!).",
      formulas: [
        { labelAr: "قاعدة البؤرة الذهبية (المرتبة قبل الفعل مباشرة!)", pattern: "Péter tegnap ment Pestre (التركيز: ذهب أمس، لا اليوم!) vs Péter Pestre ment tegnap (التركيز: إلى بيشت، لا إلى غيرها!) — العنصر المشدد يجذب الفعل نحوه وتنفصل السابقة الفعلية!" },
        { labelAr: "المضارع والتكملة بالأداة التمكينية -hat/-het (يمكن أن...)", pattern: "Mehetek (يمكنني الذهاب) · Beszélhetünk (يمكننا التحدث) · Segíthetek? (هل يمكنني المساعدة؟)" },
        { labelAr: "السببية بـ -tat/-tet (يجعل شخصاً يفعل / يفصل عند صالون)", pattern: "Levágatom a hajam (أقص شعري عند الحلاق) · Megjavíttattam az autót (جعلت السيارة تُصلَح!)" },
      ],
      examples: [
        { target: "Már megjavíttattam a laptopomat, most tökéletesen működik.", phonetic: "/ˈmɛɡjɒviːtːɒtːɒm/", ar: "لقد أصلحتُ حاسوبي المحمول (عند مختص ← المضعفة -tat-)، والآن يعمل بشكل ممتاز." },
        { target: "Nem én törtem el a poharat, hanem a szél!", phonetic: "/nɛm eːn ˈtørtɛm ɛl/", ar: "لستُ أنا من كسر الكأس، بل الريح (البؤرة المنفية 'nem én' فصلت السابقة el عن törtem!)." },
        { target: "Bemehetek egy percre? — Persze, tessék!", phonetic: "/ˈbɛmɛhɛtɛk/", ar: "هل يمكنني الدخول لدقيقة؟ (اللاحقة التمكينية -het داخل الكلمة قبل لاحقة الشخص!)." },
      ],
      wrong: {
        wrong: "Csak Péter elment a buliba. (عدم فصل el مع كلمة الحصر csak!)",
        right: "Csak Péter ment el a buliba.",
        whyAr: "كلمات الحصر والاستفهام والنفي (csak, nem, ki, mikor) تحتل بؤرة الجملة مباشرةً قبل الفعل فتدفع السابقة الفعلية إلى ما بعده وجوباً.",
      },
      quiz: {
        promptAr: "ماذا تضيف اللاحقة المجرية '-hat / -het' داخل الفعل مثل 'olvas-hat-ok' أو 'bejö-het-ek'؟",
        correct: "الاستطاعة والإذن ('يمكنني / يُسمح لي أن...')",
        distractors: ["الوجوب والإلزام", "التكرار في الماضي", "المبني للمجهول"],
        explanationAr: "اللاحقة -hat/-het (المتوافقة صوتياً) تحول أي فعل إلى صيغة الإمكان والجواز أو الاستئذان اللبق.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "إثراء المفردات المجرية الصرفي: اللواحق المنتجة للتجريد (-ság/-ség)، والنفي بـ -talan/-telen (معدوم)، وأسماء الأفعال -ás/-és، والأسماء الجماعية.",
      formulas: [
        { labelAr: "أسماء المجردات والصفات المعدومة", pattern: "-ság / -ség (szabadság الحرية، egészség الصحة) · -talan/-telen/-atlan/-etlen (بدون: sikertelen فاشل، hibátlan خالٍ من الأخطاء!)" },
        { labelAr: "اسم الحدث المصدري بـ -ás/-és", pattern: "olvasás (قراءة) · tanulás (تعلم) · találkozás (لقاء)" },
        { labelAr: "تكوين الصفات من الأماكن والأسماء بـ -i و -s", pattern: "budapesti (من بودابست — بحرف صغير!) · arab nyelvű · cukros (بحلي بسكر) vs cukormentes (خالٍ من السكر)" },
      ],
      examples: [
        { target: "A sikeres vizsga után nagy boldogságot és megkönnyebbülést éreztem.", phonetic: "/ˈboldoɡʃaːɡot/", ar: "بعد الامتحان الناجح شعرت بسعادة كبيرة وارتياح (-ság للتجريد)." },
        { target: "Ez a megoldás teljesen hibátlan és egyszerű.", phonetic: "/ˈhibaːtlɒn/", ar: "هذا الحل خالٍ من الأخطاء تماماً وبسيط (hiba + tlan = hibátlan، مع تطويل a←á!)." },
        { target: "A budapesti és a bécsi vonatok pontosan indulnak.", phonetic: "/ˈbudɒpɛʃti/", ar: "قطارات بودابست وفيينا تنطلق في الموعد (الصفات المنسوبة للمدن تبدأ بحرف صغير!)." },
      ],
      wrong: {
        wrong: "Budapesti egyetem / egy cukornélküli tea (ركيكة).",
        right: "budapesti egyetem / egy cukormentes (vagy cukor nélküli) tea.",
        whyAr: "تُكتب الصفات المشتقة من أسماء العلم (-i) بحرف صغير دوماً في المجرية (budapesti, magyar)، وتُصاغ الصفة بـ -mentes أو -talan.",
      },
      quiz: {
        promptAr: "أي خيار يُظهر الإملاء المجري الصحيح لعبارة 'الأدب المجري' و 'القهوة البودابستية (المنسوبة لمدينة Budapest)'؟",
        correct: "magyar irodalom · budapesti kávé (أحرف صغيرة!)",
        distractors: ["Magyar irodalom · Budapesti kávé", "Magyar Irodalom · budapesti Kávé", "magyarság · Budapestes"],
        explanationAr: "تُكتب أسماء اللغات، والجنسيات، والصفات المشتقة من المدن والدول بأحرف صغيرة دائماً وسط الجملة المجرية.",
      },
    },
    punctuationMechanics: {
      summaryAr: "إملاء المجرية المتقن (Helyesírás): الـ التوأمان الصوتيّان «j» مقابل «ly» (الموحّدان نطقاً كـ /j/)، التطويل في أواخر a→á و e→é قبل اللواحق، والفاصلة الإلزامية قبل hogy.",
      formulas: [
        { labelAr: "حقيقة الصوت الواحد لحرفي 'j' و 'ly'!", pattern: "كلاهما يُنطق حالياً /j/ (مثل y في yes)! لا توجد قاعدة بسيطة مطلقة — بل يُحفظ كل منهما (في الأفعال دائماً j ما عدا folyik/mosolyog/süllyed، وفي الضمائر/الكلمات مثل hely, király, lyuk, személy, milyen, ilyen يُكتب ly!)." },
        { labelAr: "قانون تطويل a←á و e←é في آخر الجذر!", pattern: "عند إلحاق أي لاحقة على اسم ينتهي بـ -a أو -e يتطاول تلقائياً إلى -á/-é: alma → almát، fekete → feketék، utca → utcán!" },
        { labelAr: "الفاصلة المجرية الإلزامية قبل hogy / mert / aki", pattern: "لا تُسقط الفاصلة أبداً قبل أدوات الربط الفرعية أو الجمل التي فيها فعل جديد (بما فيها mint للمقارنة إن تلاها فعل!)." },
      ],
      examples: [
        { target: "Tudom, hogy milyen szép ez a hely a folyó mellett.", phonetic: "/ˈtudom hoɟ ˈmijɛn ... fɔjoː/", ar: "أعلم كم هو جميل هذا المكان بجانب النهر (ly في milyen و hely و folyó؛ وفاصلة قبل hogy!)." },
        { target: "Vettem két piros almát a kis utcában.", phonetic: "/ˈɒlmaːt ... ˈut͡sːaːbɒn/", ar: "اشتريتُ تفاحتين حمراوين في الزقاق الصغير (alma ← almát، utca ← utcában!)." },
        { target: "Kérek egy jó feketekávét tejjel és mézzel.", phonetic: "/ˈtɛjːɛl eːʃ ˈmeːzːɛl/", ar: "أطلب قهوة سوداء جيدة بالحليب والعسل (tej + vel = tejjel بـ jj لا ly!)." },
      ],
      wrong: {
        wrong: "Tudom hogy mijen szép alma-t ettem az utcaban.",
        right: "Tudom, hogy milyen szép almát ettem az utcában.",
        whyAr: "تُلزم المجرية بالفاصلة قبل hogy، وكتابة ly في milyen، وإطالة a←á قبل اللواحق (almát, utcában).",
      },
      quiz: {
        promptAr: "ماذا يحدث للحرفين القصيرين 'a' و 'e' في نهاية الاسم المجري مثل 'macska' و 'lecke' عند إضافة لاحقة المفعول '-t' أو الحالة '-ban'؟",
        correct: "يتطاولان وجوباً إلى á و é: macskát · leckében",
        distractors: ["يسقطان كلياً", "يتحولان إلى o و ö", "يبقيان قصيرين دوماً"],
        explanationAr: "قاعدة التطويل النهائي (Tővégi magánhangzó nyúlása) تحول a←á و e←é قبل معظم اللواحق الصرفية.",
      },
    },
  },
];

export const SLAVIC_CAUCASUS_GRAMMAR_A: Record<string, GrammarRule[]> = Object.fromEntries(
  PACKS.map((p) => [p.lang, buildGrammarSupplements(p)]),
);
