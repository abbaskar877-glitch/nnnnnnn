import type { LanguageGrammarCurriculum } from "./types";

export const CS_GRAMMAR: LanguageGrammarCurriculum = {
  lang: "cs",
  nameAr: "التشيكية",
  nativeName: "Čeština",
  flag: "🇨🇿",
  dir: "ltr",
  overviewAr:
    "منهج قواعد التشيكية الكامل من A1 إلى C2: نظام الأجناس الأربعة عملياً (مذكر حي، مذكر جماد، مؤنث، محايد)، الحالات الإعرابية السبع (Pády) شاملة حالة النداء (Vokativ)، قاعدة اللواصق في الموضع الثاني (Druhá pozice: se, si, jsem, by)، أفعال الحركة والهيئة التامة وغير التامة (Vid)، صيغة الشرط (Kondicionál)، التصغير والتعظيم، والفارق الأسلوبي الدقيق بين الفصحى (Spisovná) والمحكية (Obecná čeština).",
  rules: [
    // ==================== A1 ====================
    {
      id: "cs-a1-four-genders-and-demonstratives",
      level: "A1",
      titleAr: "الأجناس النحوية في التشيكية وتمييز المذكر الحي عن الجماد",
      titleTarget: "Rod podstatných jmen (životný vs. neživotný)",
      summaryAr: "لا توجد أدوات تعريف في التشيكية، بل يحدد آخر الكلمة جنسها: مذكر (ساكن)، مؤنث (-a/-e)، محايد (-o/-e/-í)، مع فصل المذكر الحي عن الجماد!",
      formulas: [
        { labelAr: "المذكر الحي (Mužský životný) ↔ الجماد (neživotný)", pattern: "ten student / ten pán (حي) · ten stůl / ten dům (جماد) — يتمايزان في النصب والجمع!" },
        { labelAr: "المؤنث (Ženský) والمحايد (Střední)", pattern: "ta kniha / ta ulice (مؤنث) · to okno / to moře / to město (محايد)" },
      ],
      explanationAr: [
        "رغم عدم وجود (a/the)، تستخدم التشيكية أسماء الإشارة (ten / ta / to) بكثرة لتحديد المرجع، وتطابق الصفات جنس الاسم: dobrý student (طالب جيد)، dobrá kniha (كتاب جيد — لاحظ أنه مؤنث بالتشيكية!)، dobré okno (نافذة جيدة).",
        "الأسماء المنتهية بحرف ساكن تكون مذكرة في الغالب، لكن ثمة كلمات مؤنثة شهيرة تنتهي بساكن ليّن أو ساكن مثل (noc = ليل، věc = شيء، radost = فرح، tramvaj = ترام) يجب حفظ جنسها.",
      ],
      table: {
        titleAr: "ضمائر الإشارة والصفات في الرفع المفرد",
        headers: ["الجنس", "الإشارة", "صفة صلبة (dobrý)", "مثال"],
        rows: [
          ["مذكر حي", "ten", "dobrý", "ten dobrý učitel"],
          ["مذكر جماد", "ten", "dobrý", "ten dobrý film"],
          ["مؤنث", "ta", "dobrá", "ta dobrá káva"],
          ["محايد", "to", "dobré", "to dobré pivo"],
        ],
      },
      examples: [
        { target: "Ten nový slovník je na stole vedle té černé tašky.", ar: "القاموس الجديد على الطاولة بجانب الحقيبة السوداء." },
        { target: "Praha je krásné historické město.", ar: "براغ مدينة تاريخية جميلة (město محايد ← krásné)." },
      ],
      mistakes: [
        { wrong: "Praha je krásná město.", right: "Praha je krásné město.", whyAr: "المبتدأ Praha مؤنث، لكن الخبر město (مدينة) محايد فتتبعه الصفات بالمحايد (-é)." },
      ],
      quiz: [
        {
          promptAr: "اختر الصفة الصحيحة لاسم (auto = سيارة) المحايد في التشيكية:",
          options: ["nové auto", "nová auto", "nový auto", "noví auto"],
          answerIndex: 0,
          explanationAr: "الأسماء المنتهية بـ -o مثل auto و město محايدة وتأخذ صفة تنتهي بـ -é.",
        },
      ],
    },
    {
      id: "cs-a1-present-tense-být-and-classes",
      level: "A1",
      titleAr: "فعل الكينونة (být) وتصريف الأفعال في الحاضر وإسقاط الضمير",
      titleTarget: "Časování sloves v přítomném čase",
      summaryAr: "الفعل التشيكي يحدد الفاعل بنهايته الواضحة (-m, -š, -me, -te)، لذا يُحذف الضمير الشخصي (já, ty, my, vy) في الكلام الطبيعي إلا عند التوكيد.",
      formulas: [
        { labelAr: "فعل být (يكون)", pattern: "jsem (أنا) · jsi (أنت) · je (هو/هي) · jsme (نحن) · jste (أنتم/حضرتك) · jsou (هم)" },
        { labelAr: "النفي المباشر (بادئة ne-)", pattern: "nejsem · nejsi · není (شاذ! لا *neje) · nejsme · nejste · nejsou" },
        { labelAr: "نماذج الحاضر", pattern: "-á: dělám, děláš, dělá · -í: mluvím, mluvíš, mluví · -uje: pracuju/-ji, pracuješ" },
      ],
      explanationAr: [
        "نفي أي فعل تشيكي في الحاضر والمستقبل أسهل ما يمكن: ألصق البادئة (ne-) بأول الفعل مباشرة في كلمة واحدة! mluvím → nemluvím، vím → nevím، mám → nemám.",
        "الاستثناء الوحيد في الحاضر هو صيغة الغائب المفرد من (být): فتتحول (je) في النفي إلى (není)!",
      ],
      examples: [
        { target: "Jsem z Egypta, ale teď bydlím a pracuji v Brně.", ar: "أنا من مصر، لكنني الآن أسكن وأعمل في برنو." },
        { target: "Promiňte, ale nerozumím. Nemluvím ještě dobře česky.", ar: "عذراً، لا أفهم. لا أتحدث التشيكية جيداً بعد." },
      ],
      mistakes: [
        { wrong: "To neje můj problém.", right: "To není můj problém.", whyAr: "نفي (je) هو (není) دائماً، لا *neje." },
      ],
      quiz: [
        {
          promptAr: "كيف تنفي جملة: (Rozumím tomu = أفهم ذلك)؟",
          options: ["Nerozumím tomu.", "Ne rozumím tomu.", "Rozumím ne tomu.", "Nejsem rozumět tomu."],
          answerIndex: 0,
          explanationAr: "تلتصق البادئة ne- بأول الفعل مباشرة بدون مسافة لتصبح Nerozumím.",
        },
      ],
    },
    {
      id: "cs-a1-accusative-case-4th-pad",
      level: "A1",
      titleAr: "المفعول به المباشر (4. pád — Akuzativ): المؤنث (-u) والمذكر الحي (-a)",
      titleTarget: "Čtvrtý pád (akuzativ) v jednotném čísle",
      summaryAr: "عندما يقع الفعل على مفعول مباشر، يتغير آخر المؤنث من (-a) إلى (-u) والمذكر الحي بأخذ (-a)، بينما يبقى الجماد والمحايد كما هما!",
      formulas: [
        { labelAr: "المؤنث (-a → -u / -e → -i)", pattern: "káva → Dám si kávu · ta nová kniha → Čtu tu novou knihu" },
        { labelAr: "المذكر الحي (يأخذ -a)", pattern: "bratr → Vidím bratra · ten dobrý doktor → Hledám toho dobrého doktora" },
        { labelAr: "المذكر الجماد والمحايد (لا يتغيران!)", pattern: "čaj → Piju čaj · okno → Otevírám okno" },
      ],
      explanationAr: [
        "انظر للسرّ الذي يسهّل النصب في التشيكية: المذكر الجماد (stůl, čaj, dům, mobil) والمحايد (okno, auto, pivo) لا يتغيّران نهائياً بين الرفع والنصب!",
        "فقط المؤنث (-a → -u، والصفة -á → -ou) والمذكر الحي (الذي ينتهي بـ -a كالمضاف، والصفة -ý → -ého) هما اللذان يتغيران.",
      ],
      examples: [
        { target: "Mám dobrou práci, malý byt a hodného psa.", ar: "لدي عمل جيد (جماد)، شقة صغيرة (byt جماد!)، وكلب لطيف (pes حي ← hodného psa)." },
        { target: "Potřebuji novou učebnici a velký sešit.", ar: "أحتاج إلى كتاب مدرسي جديد (مؤنث -e → -i) ودفتر كبير (جماد)." },
      ],
      mistakes: [
        { wrong: "Piju černá káva.", right: "Piju černou kávu.", whyAr: "الفعل piju يتطلب المفعول به في الحالة الرابعة؛ الصفة -á تصبح -ou والاسم -a يصبح -u." },
      ],
      quiz: [
        {
          promptAr: "أكمل النصب الصحيح: Vidím ___ (ten starý profesor — مذكر حي).",
          options: ["toho starého profesora", "ten starý profesor", "tu starou profesoru", "tom starém profesorovi"],
          answerIndex: 0,
          explanationAr: "المذكر الحي في Akuzativ يأخذ toho للضمير، و -ého للصفة، و -a للاسم.",
        },
      ],
    },
    {
      id: "cs-a1-vocative-calling-people",
      level: "A1",
      titleAr: "حالة النداء الحيّة (5. pád — Vokativ) عند مخاطبة الأشخاص",
      titleTarget: "Pátý pád (vokativ) při oslovování",
      summaryAr: "لا يجوز في التشيكية مناداة شخص باسمه المجرد؛ بل يجب تغيير نهاية الاسم إلى حالة النداء، وإلا بدا الخطاب جافاً أو مستفزاً!",
      formulas: [
        { labelAr: "المذكر المنتهي بساكن صلب (-e / -u)", pattern: "Petr → Petře! · pan Novák → pane Nováku! · doktor → doktore!" },
        { labelAr: "المذكر المنتهي بـ k/h/ch/r أو ليّن (-u / -i)", pattern: "Tomáš → Tomáši! · Marek → Marku! · Martin → Martine!" },
        { labelAr: "المؤنث (-a → -o)", pattern: "Jana → Jano! · Eva → Evo! · paní (تبقى كما هي: paní Nováková!)" },
      ],
      explanationAr: [
        "هذه الحالة الخامسة (Vokativ) ميزة سلافية غربية تحافظ عليها التشيكية والبولندية بحيوية تامة كل يوم: صباح الخير يا سيد نوفاك = Dobrý den, pane Nováku!، مرحباً يا بيتر = Ahoj Petře!.",
        "الأسماء المؤنثة المنتهية بـ (-a) تصبح غالباً (-o) مثل maminka → maminko!، والمنتهية بـ (-e) تبقى (-e) مثل Lucie!، وصفة اللقب (paní = سيدة) والألقاب المؤنثة (-ová) لا تتغير.",
      ],
      examples: [
        { target: "Dobrý den, pane profesore, máte chvilku?", ar: "نهاركم سعيد، يا أستاذ، هل لديكم لحظة؟" },
        { target: "Katko, počkej na mě prosím!", ar: "يا كاتكا، انتظريني من فضلك!" },
      ],
      mistakes: [
        { wrong: "Ahoj Petr, jak se máš?", right: "Ahoj Petře, jak se máš?", whyAr: "عند مناداة شخص أو مخاطبته مباشرة في التشيكية يجب وضع الاسم في Vokativ (هنا r → ře)." },
      ],
      quiz: [
        {
          promptAr: "كيف تنادي صديقتك (Hana) وصديقك (Jakub) في التشيكية؟",
          options: ["Hano / Jakube", "Hana / Jakub", "Hanu / Jakuba", "Hany / Jakubovi"],
          answerIndex: 0,
          explanationAr: "في Vokativ يصبح المؤنث المنتهي بـ a إلى -o (Hano)، والمذكر ذو الساكن b إلى -e (Jakube).",
        },
      ],
    },
    {
      id: "cs-a1-second-position-clitics-intro",
      level: "A1",
      titleAr: "مقدمة قانون الموضع الثاني (Druhá pozice) مع se و jsem",
      titleTarget: "Druhá pozice příklonek (se, si, jsem, jsi)",
      summaryAr: "القيد النحوي الأهم في التشيكية: الكلمات القصيرة الخفيفة (se, si, jsem, jsi, jsme, jste) لا تقف أبداً في أول الجملة؛ بل تجلس دائماً في الخانة الثانية!",
      formulas: [
        { labelAr: "مع الضمير في أول الجملة", pattern: "Já se jmenuju Ali. (الخانة 1: Já ← الخانة 2: se)" },
        { labelAr: "مع حذف الضمير (يرتفع الفعل للخانة 1!)", pattern: "Jmenuju se Ali. (الخانة 1: Jmenuju ← الخانة 2: se)" },
      ],
      explanationAr: [
        "الخانة الأولى تعني *أول وحدة نحوية كاملة* (وليس كلمة واحدة فقط!): مثلاً (Můj dobrý kamarád) تعد خانة واحدة، لذا تأتي se بعدها: Můj dobrý kamarád se jmenuje Jan.",
        "انتبه لهذه القاعدة في الماضي أيضاً: (Já jsem studoval → Studoval jsem). لا يجوز أبداً البدء بـ *Jsem studoval أو *Se jmenuji!",
      ],
      examples: [
        { target: "Jak se máte? — Děkuji, mám se dobře.", ar: "كيف حالكم؟ — شكراً، حالي بخير." },
        { target: "Včera jsme byli v divadle.", ar: "أمس كنا في المسرح (jsme في الموضع الثاني بعد Včera)." },
      ],
      mistakes: [
        { wrong: "Se učím česky každý den.", right: "Učím se česky každý den.", whyAr: "لا يُسمح أبداً ببدء الجملة بالكلمة الانعكاسية se؛ بل تأتي في الموضع الثاني بعد الفعل Učím." },
      ],
      quiz: [
        {
          promptAr: "رتّب الكلمات بشكل صحيح (البارحةِ نسيتُ = včera / jsem / zapomněl / to):",
          options: ["Včera jsem to zapomněl.", "Včera zapomněl jsem to.", "Jsem včera to zapomněl.", "To zapomněl včera jsem."],
          answerIndex: 0,
          explanationAr: "تقع jsem وجوباً في الموضع الثاني بعد الظرف Včera (ويتبعها الضمير to في ترتيب اللواصق الثابت!).",
        },
      ],
    },
    // ==================== A2 ====================
    {
      id: "cs-a2-past-tense-minuly-cas",
      level: "A2",
      titleAr: "الماضي (Minulý čas): اسم المفعول بـ (-l) ومطابقته للفاعل + jsem",
      titleTarget: "Minulý čas a shoda příčestí činného (-l)",
      summaryAr: "يُصاغ الماضي من المصدر بحذف -t وإضافة -l مع تغيير الجنس والجمع، مع وجود المساعد (jsem/jsi/jsme/jste) للمتكلم والمخاطب فقط!",
      formulas: [
        { labelAr: "المفرد والجمع في (-l)", pattern: "مذكر: dělal · مؤنث: dělala · محايد: dělalo · جمع حي: dělali · جمع غير حي/مؤنث: dělaly" },
        { labelAr: "مع المساعد (يسقط مع الغائب!)", pattern: "Byl jsem doma · Byla jsi doma ↔ Byl doma / Byli doma (بلا je أو jsou!)" },
      ],
      explanationAr: [
        "نقطة فارقة مهمة جداً: في الغائب المفرد (on, ona, ono) والجمع الغائب (oni, ony) يُحذف الفعل المساعد (je / jsou) تماماً! فلا تقل أبداً *On je dělal؛ بل قل On dělal فقط.",
        "وفي الغائب الجمع نضع (-i) إذا كان هناك ذكر حي واحد على الأقل في المجموعة (Studenti a studentky studovali)، ونضع (-y) إذا كان الجمع نساءً فقط أو جمادات (Ženy šly / Knihy ležely).",
      ],
      examples: [
        { target: "Kde jsi včera byl? — Celý den jsem pracovala z domova (تتحدث أنثى).", ar: "أين كنتَ أمس؟ — طوال اليوم عملتُ من المنزل." },
        { target: "Děti si hrály v parku a rodiče se dívali.", ar: "لعب الأطفال في الحديقة وشاهد الآباء (في الجمع المحايد للأطفال: děti مؤنث نحوياً ← hrály!)." },
      ],
      mistakes: [
        { wrong: "Ona je přišla pozdě.", right: "Ona přišla pozdě.", whyAr: "في الماضي التشيكي للغائب المفرد والجمع لا يُستخدم الفعل المساعد být إطلاقاً." },
      ],
      quiz: [
        {
          promptAr: "اختر صيغة الماضي الصحيحة لعبارة: (نحن — مجموعة طالبات فقط — زرنا متحفاً):",
          options: ["Navštívily jsme muzeum.", "Navštívili jsme muzeum.", "Jsme navštívily muzeum.", "Navštívily jsou muzeum."],
          answerIndex: 0,
          explanationAr: "تأخذ المجموعة المؤنثة الخالصة النهاية (-y): Navštívily، وتأتي jsme في الموضع الثاني.",
        },
      ],
    },
    {
      id: "cs-a2-genitive-and-locative-2nd-6th",
      level: "A2",
      titleAr: "المضاف إليه (2. pád) وحالة الموضع (6. pád — Lokál) مع حروف الجر",
      titleTarget: "Genitiv (2. pád) a Lokál (6. pád) v jednotném čísle",
      summaryAr: "لا تأتي حالة Lokál أبداً بدون حرف جر! بينما يسيطر Genitiv على الإضافة والكميات وحروف الجر من وإلى وبجانب (z, do, od, u, bez).",
      formulas: [
        { labelAr: "أشهر حروف الجر لـ 2. pád (Genitiv)", pattern: "z/ze (من داخل) · do (إلى داخل) · od (من عند) · u (عند/بجانب) · bez (بدون)" },
        { labelAr: "حروف الجر الستة لـ 6. pád (Lokál)", pattern: "v/ve (في) · na (على/في سكون) · o (عن) · po (بعد/على طول) · při (أثناء)" },
      ],
      explanationAr: [
        "نهايات Genitiv في المفرد: المذكر جماد (-u أو -a؛ مثل do obchodu, bez cukru, z lesa)، المذكر حي (-a)، المؤنث (-y / -e؛ مثل do školy, bez kávy, z ulice)، المحايد (-a؛ مثل do města, z okna).",
        "أما في Lokál فينتهي المؤنث بـ (-e/-ě أو -i) مع قاعدة تحول الصوامت الشهيرة (k→c, h→z, ch→š, r→ř): Praha → v Praze (في براغ!), řeka → v řece (في النهر), Čechy → v Čechách، والمذكر الجماد بـ (-u/-e/-ě): na stole, v hotelu, v obchodě.",
      ],
      examples: [
        { target: "Bydlím v Praze blízko centra a chodím pěšky do kanceláře.", ar: "أسكن في براغ قرب المركز وأمشي على الأقدام إلى المكتب." },
        { target: "Mluvíme o naší nové knize a o životě v Brně.", ar: "نتحدث عن كتابنا الجديد وعن الحياة في برنو (kniha → o knize، حيث h → z!)." },
      ],
      mistakes: [
        { wrong: "Bydlím v Praha / v Prahu.", right: "Bydlím v Praze.", whyAr: "حرف الجر v للسكون يفرض Lokál، ومع مؤنث Praha ينقلب الساكن h إلى z فتصبح v Praze." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة بعد حرف الجر (do = إلى داخل، يفرض Genitiv) لـ (škola = مدرسة):",
          options: ["do školy", "do školu", "do škole", "do škola"],
          answerIndex: 0,
          explanationAr: "do تفرض الحالة الثانية (Genitiv)، والمؤنث ذو النهاية -a يأخذ -y: do školy.",
        },
      ],
    },
    {
      id: "cs-a2-dative-and-instrumental-3rd-7th",
      level: "A2",
      titleAr: "المجرور لـ (إلى شخص) (3. pád) وحالة الآلة والمعية (7. pád)",
      titleTarget: "Dativ (3. pád) a Instrumentál (7. pád)",
      summaryAr: "الحالة الثالثة للمتلقي والإهداء (dát, říct, pomoct, líbit se)؛ والحالة السابعة لوسائل النقل، الأدوات، والمهن بعد stát se!",
      formulas: [
        { labelAr: "حروف ونهايات Dativ (3. pád)", pattern: "k/ke (نحو شخص) · kvůli (بسبب) · naproti (مقابل) | حي: -ovi · مؤنث: -e/-ě · محايد: -u" },
        { labelAr: "حروف ونهايات Instrumentál (7. pád)", pattern: "s/se (مع) · před · za · nad · pod · mezi | مذكر/محايد: -em · مؤنث: -ou" },
      ],
      explanationAr: [
        "استعمالات رائعة للحالة السابعة (Instrumentál): أولاً بلا حرف جر للوسيلة والآلة (Jedu vlakem / tramvají / metrem = أذهب بالقطار/الترام/المترو)، وثانياً للوظائف والمهن بعد أفعال الكينونة والتحول والعمل: Chci být lékařem (أريد أن أكون طبيباً) أو Stal se ředitelem.",
        "أما الحالة الثالثة (Dativ) فيتطلبها المفعول غير المباشر للشخص وتعبير الإعجاب: Líbí se mi Praha (تعجبني براغ — حرفياً: براغ تُعجِب لي mi!).",
      ],
      examples: [
        { target: "Koupil jsem své sestře dárek a šel jsem s kamarádem na kávu.", ar: "اشتريتُ لأختي هديةً (sestra → sestře) وذهبتُ مع صديقي لتناول القهوة (s kamarádem)." },
        { target: "Pojedeme do Ostravy rychlým vlakem.", ar: "سنذهب إلى أوسترافا بالقطار السريع." },
      ],
      mistakes: [
        { wrong: "Jedu s tramvají (أو s autem) للتعبير عن وسيلة النقل.", right: "Jedu tramvají / autem (بدون s!).", whyAr: "مع وسائل المواصلات تُستخدم الحالة السابعة Instrumentál مباشرة دون حرف الجر s (التي تعني المرافقة البشرية/الشيئية لا الوسيلة!)." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول: (أعمل معلماً učitel / أنا معلم) باستخدام Instrumentál؟",
          options: ["Pracuji jako učitel / Jsem učitelem.", "Jsem s učitelem.", "Jsem učitele.", "Jsem učiteli."],
          answerIndex: 0,
          explanationAr: "حالة Instrumentál للمذكر المنتهي بساكن هي -em: Jsem učitelem (أو مع jako + nominativ).",
        },
      ],
    },
    {
      id: "cs-a2-future-tense-být-and-perfective",
      level: "A2",
      titleAr: "الزمن المستقبل: (budu + مصدر) مقابل أفعال الحركة والمستقبل التام",
      titleTarget: "Budoucí čas (budu + infinitiv vs. pohyby a dokonavá slovesa)",
      summaryAr: "لا تستخدم التشيكية (budu) مع كل الأفعال! هناك أفعال تأخذ بادئة po- (půjdu, pojedu)، وأفعال تامة يعبر حاضرها نفسه عن المستقبل.",
      formulas: [
        { labelAr: "أفعال غير تامة عادية", pattern: "budu / budeš / bude / budeme / budete / budou + مصدر (Budu pracovat)" },
        { labelAr: "أفعال الحركة الأساسية (بلا budu!)", pattern: "jít → půjdu (سأمشي) · jet → pojedu (سأسافر بمركبة) · letět → poletím (سأطير)" },
      ],
      explanationAr: [
        "تحذير كلاسيكي: من الخطأ الشائع قول *budu jít أو *budu jet! أفعال الحركة الأساسية تصوغ مستقبلها بإضافة البادئة (po- / pů-) في أول تصريف الحاضر: Zítra půjdu do kina (غداً سأذهب إلى السينما)، V létě pojedeme k moři (في الصيف سنسافر إلى البحر).",
        "وكذلك الحال مع (mít = يملك) ← مستقبلها (budu mít)، و (chtít = يريد) ← (budu chtít).",
      ],
      examples: [
        { target: "Příští týden budeme mít důležitou schůzku a pak pojedeme do Plzně.", ar: "الأسبوع القادم سيكون لدينا اجتماع مهم وبعد ذلك سنسافر إلى بلزن." },
        { target: "Večer nebudu doma, půjdu na koncert.", ar: "في المساء لن أكون في البيت، سأذهب إلى حفل موسيقي." },
      ],
      mistakes: [
        { wrong: "Zítra budu jít do práce.", right: "Zítra půjdu do práce.", whyAr: "الفعل jít يصوغ مستقبله بـ půjdu ولا يقبل budu." },
      ],
      quiz: [
        {
          promptAr: "كيف تقول: (سأسافر بالسيارة غداً إلى فيينا)؟",
          options: ["Zítra pojedu autem do Vídně.", "Zítra budu jet autem do Vídně.", "Zítra půjdu autem do Vídně.", "Zítra jedu budu do Vídně."],
          answerIndex: 0,
          explanationAr: "الذهاب بالمركبة (jet) له مستقبل خاص بدون budu وهو pojedu.",
        },
      ],
    },
    {
      id: "cs-a2-modal-verbs-and-reflexive-pronouns",
      level: "A2",
      titleAr: "الأفعال الناقصة (muset, moct, smět, chtít) والفروق بينها",
      titleTarget: "Modální slovesa a jejich zápor",
      summaryAr: "انقلاب المعنى عند النفي في التشيكية: (muset = يجب)، لكن (nemuset = لا يلزم/لست مضطراً)، بينما المنع التام هو (nesmět)!",
      formulas: [
        { labelAr: "الوجوب vs انتفاء الضرورة", pattern: "Musíš to udělat (يجب أن تفعله) ↔ Nemusíš to dělat (لست مضطراً لفعله)" },
        { labelAr: "الإذن vs التحريم (المنع)", pattern: "Smím tady kouřit? (هل يُسمح لي؟) ↔ Tady se nesmí kouřit (ممنوع التدخين هنا!)" },
      ],
      explanationAr: [
        "انتبه جداً! إذا قلت بالخطأ للضيف *Nemusíte tady kouřit فكأنك تقول له (لست مضطراً للتدخين هنا، إذا شئت دخّن!)؛ أما المنع والتحريم القانوني فهو دائماً (nesmět): Nesmíš tam chodit! (ممنوع عليك الذهاب إلى هناك!).",
        "وتذكر فعل (moct / moci = يستطيع): můžu / mohu, můžeš, může, můžeme, můžete, můžou / mohou.",
      ],
      examples: [
        { target: "V nemocnici se nesmí telefonovat, ale v čekárně nemusíte mít mobil vypnutý.", ar: "في المستشفى يُمنع التحدث بالهاتف (nesmí)، لكن في صالة الانتظار لست مضطراً لإغلاقه (nemusíte)." },
        { target: "Můžeš mi prosím podat tu sůl?", ar: "هل يمكنك مناولتي الملح من فضلك؟" },
      ],
      mistakes: [
        { wrong: "Tady nemusíte parkovat! (قاصداً: ممنوع الركن).", right: "Tady nesmíte parkovat!", whyAr: "nemusíte تعني 'ليس واجباً عليك'، بينما المنع والتحريم يُعبر عنه بـ nesmíte." },
      ],
      quiz: [
        {
          promptAr: "ماذا تعني اللوحة الإرشادية: (Vstup zakázán — sem se nesmí vstupovat)؟",
          options: ["ممنوع الدخول إلى هنا", "لستَ مضطراً للدخول إلى هنا", "تستطيع الدخول إلى هنا", "من المفضل أن تدخل هنا"],
          answerIndex: 0,
          explanationAr: "نفي الفعل smět (يُسمح) وهو nesmí يفيد التحريم والمنع التام.",
        },
      ],
    },
    // ==================== B1 ====================
    {
      id: "cs-b1-verbal-aspect-vid-pairs",
      level: "B1",
      titleAr: "الهيئة الفعلية التامة وغير التامة (Slovesný vid: Nedokonavá vs. Dokonavá)",
      titleTarget: "Slovesný vid (dělat vs. udělat, psát vs. napsat)",
      summaryAr: "كل معنى فعلي في التشيكية يأتي غالباً في زوجين: فعل غير تام (للاستمرار والتكرار والمستقبل بـ budu)، وفعل تام (للإنجاز الواحد والنتيجة، وحاضره يعني المستقبل فوراً!).",
      formulas: [
        { labelAr: "أزواج بالبادئة (غير تام ← تام)", pattern: "dělat → udělat · psát → napsat · číst → přečíst · pít → vypít" },
        { labelAr: "أزواج بتغيير الجذر", pattern: "kupovat → koupit · dávat → dát · brát → vzít · říkat → říct" },
        { labelAr: "القاعدة الذهبية للمستقبل", pattern: "الفعل التام لا يدخل عليه budu أبداً! (Napišu e-mail = سأكتب الإيميل وأنهيه)" },
      ],
      explanationAr: [
        "هذه أهم ميزة في اللغات السلافية: الفعل غير التام له 3 أزمنة (حاضر Dělám، ماضٍ Dělal jsem، مستقبل Budu dělat). أما الفعل التام فله زمنان فقط: ماضٍ (Udělal jsem = أنجزته) ومستقبل بصيغة الحاضر (Udělám = سأنجزه)! ولا يمكن أن يصف الفعل التام حدثاً جارياً في الحاضر الآن.",
        "كذلك بعد أفعال البدء والاستمرار والانتهاء (začít, přestat, pokračovat) لا يجوز استخدام الفعل التام أبداً! تقول: Začal jsem číst (لا *Začal jsem přečíst!).",
      ],
      examples: [
        { target: "Včera jsem četl knihu dvě hodiny, ale ještě jsem ji nepřečetl.", ar: "قرأتُ في الكتاب أمس ساعتين (عملية مستمرة)، لكنني لم أُتمّ قراءته بعد (إنجاز)." },
        { target: "Zítra vám určitě zavolám a všechno vysvětlím.", ar: "غداً سأتصل بكم بالتأكيد وأشرح كل شيء (تامة بلا budu!)." },
      ],
      mistakes: [
        { wrong: "Zítra budu napsat dopis.", right: "Zítra napíšu dopis (تام) أو Zítra budu psát dopis (عملية).", whyAr: "الفعل التام napsat يعبر حاضره (napíšu) عن المستقبل بنفسه ويُحظر سبقه بـ budu." },
      ],
      quiz: [
        {
          promptAr: "أي خيار صحيح تماماً بعد الفعل (začal = بدأ)؟",
          options: ["Začal pracovat.", "Začal zapracovat.", "Budu udělat to.", "Přestal napsat."],
          answerIndex: 0,
          explanationAr: "بعد أفعال الأطوار الزمنية (začít, přestat, zůstat) يأتي المصدر غير التام حصراً (pracovat).",
        },
      ],
    },
    {
      id: "cs-b1-conditional-bych-bys-by",
      level: "B1",
      titleAr: "صيغة الشرط (Kondicionál: bych, bys, by, bychom, byste) مع V2",
      titleTarget: "Podmiňovací způsob přítomný a minulý",
      summaryAr: "تلتصق أداة الشرط (bych, bys, by, bychom, byste) بالموضع الثاني للجملة، ولا بد أن يكون الفعل بعدها في صيغة الماضي (-l)!",
      formulas: [
        { labelAr: "المفرد والجمع", pattern: "bych (أنا) · bys (أنت) · by (هو/هي/هم) · bychom (نحن) · byste (أنتم)" },
        { labelAr: "قالب الشرط الكامل (kdybych)", pattern: "Kdybych měl čas, jel bych s tebou (تندمج kdy + bych في kdybych!)" },
      ],
      explanationAr: [
        "انتبه لخطأ متكرر لدى المبتدئين: في جملة الشرط مع (kdyby) لا تضف كلمة (by) مرة ثانية مع الفعل الأول! فتقول (Kdybych měl)، ولا تقل *Kdybych by měl! أما في جواب الشرط فتضع (bych) في الموضع الثاني.",
        "وفي الخطاب المهذب: Chtěl bych kávu (أود قهوة)، Mohl byste mi pomoct? (هل لك أن تساعدني؟). وتُحفظ صيغة المتكلمين الفصحى (bychom) رغم انتشار العامية (bysme) في الشارع.",
      ],
      examples: [
        { target: "Kdybychom věděli dřív, určitě bychom ti pomohli.", ar: "لو كنا نعلم في وقت أبكر، لساعدناك بالتأكيد." },
        { target: "Rád bych se objednal na příští středu.", ar: "أود حجز موعد ليوم الأربعاء القادم." },
      ],
      mistakes: [
        { wrong: "Já bysem šel domů / Kdybys jsi přišel.", right: "Já bych šel domů / Kdybys přišel.", whyAr: "للمتكلم المفرد الفصيح نستخدم bych (وليس *bysem)، وفي kdybys تندمج jsi مع by فلا تتكرر." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة الفصحى السليمة لمعنى: (لو كنتِ تعرفين الحقيقة، لما كنتِ غاضبة):",
          options: ["Kdybys znala pravdu, nezlobila by ses.", "Kdyby jsi znala pravdu, nezlobila bys se.", "Kdybys by znala pravdu, nezlobíš se.", "Pokud znala bys pravdu, nezlobila se."],
          answerIndex: 0,
          explanationAr: "عند مخاطبة المفرد بـ se الانعكاسية تندمج bys + se في شكل (by ses) أو (bys se)، وتسبقها kdybys؛ ويكون الفعل في صيغة (-l).",
        },
      ],
    },
    {
      id: "cs-b1-clitic-cluster-order",
      level: "B1",
      titleAr: "الترتيب الصارم لعنقود اللواصق في الموضع الثاني (Pořadí příklonek)",
      titleTarget: "Přesné pořadí příklonek na druhé pozici",
      summaryAr: "عندما تجتمع عدة كلمات خفيفة في الموضع الثاني (مثل jsme + se + mu + to)، فإنها تصطف بنظام عسكري لا يتبدل!",
      formulas: [
        { labelAr: "القائمة الحديدية (من اليسار لليمين)", pattern: "1) المساعد الماضي/الشرط (jsem / bych) ← 2) الانعكاسي (se / si) ← 3) المجرور (mi/ti/mu) ← 4) النصب (ho/ji/to)" },
        { labelAr: "تطبيق مدهش (لاحظ دمج jsi + se → ses!)", pattern: "Proč jsi se mu to neřekl? → في المخاطب: Proč ses mu to neřekl? / Kdy bychom se ho zeptali?" },
      ],
      explanationAr: [
        "من قواعد التشيكية الفذة أن الضمير (jsi) يندمج مع (se) ليصبح (ses)، ويندمج (jsi) مع (si) ليصبح (sis) في الموضع الثاني! مثلاً: Kdy ses vrátil? (متى عدتَ؟)، Co sis koupil? (ماذا اشتريتَ لنفسك؟).",
        "وكذلك في الشرط: (bys + se → by ses / bys sis)، ويجب الحفاظ على تسلسل الخانات الأربع: المساعد أولاً، ثم الانعكاسي، ثم Dativ، ثم Akuzativ في آخر العنقود.",
      ],
      examples: [
        { target: "Konečně jsem se mu to odvážil říct.", ar: "أخيراً تجرأتُ على قول ذلك له (jsem ← se ← mu ← to)." },
        { target: "Proč ses na mě tak podíval?", ar: "لماذا نظرتَ إليّ هكذا؟ (ses = jsi + se)." },
      ],
      mistakes: [
        { wrong: "Já se jsem mu to omluvil.", right: "Já jsem se mu za to omluvil.", whyAr: "المساعد (jsem) يسبق الانعكاسي (se) دائماً في عنقود الموضع الثاني." },
      ],
      quiz: [
        {
          promptAr: "اختر الترتيب الصحيح للواصق: (لقد اشتريتُ لنفسي ذلك الكتاب أمْسِ: koupil / jsem / si / ho / včera):",
          options: ["Včera jsem si ho koupil.", "Včera si jsem ho koupil.", "Včera ho si jsem koupil.", "Jsem si ho včera koupil."],
          answerIndex: 0,
          explanationAr: "الترتيب الصارم بعد Včera هو: المساعد (jsem) ثم الانعكاسي (si) ثم المفعول (ho).",
        },
      ],
    },
    {
      id: "cs-b1-plural-nominative-accusative-animate",
      level: "B1",
      titleAr: "الجمع في الرفع والنصب والتحولات الصامتة (k→c, h→z, r→ř, ch→š)",
      titleTarget: "Množné číslo (1. a 4. pád) a měkčení souhlásek",
      summaryAr: "المذكر الحي يأخذ (-i/-ové) في الجمع ويلين الحرف الذي قبله، بينما يأخذ الجماد والمؤنث (-y/-e) وتنتهي المحايدة بـ (-a)!",
      formulas: [
        { labelAr: "جمع الرفع المذكر الحي (-i مع التليين!)", pattern: "kluk → kluci · Čech → Češi · doktor → doktoři · kamarád → kamarádi · profesor → profesoři" },
        { labelAr: "جمع النصب الحي يختلف عن الرفع (-y/-e)", pattern: "Vidím ty dobré studenty / ty nové profesory (لا *studenti في النصب!)" },
      ],
      explanationAr: [
        "انتبه لهذه النقطة الجوهرية في B1: يطابق المذكر الحي الرفع بـ (-i) والصفة بـ (-í) مثل: ti dobří studenti (الطلاب الجيدون)، لكن عندما يصيرون مفعولاً به في الجمع ينقلبون إلى (-y) والصفة إلى (-é): Vidím ty dobré studenty!",
        "كما تضم الأسماء العاقلة الشهيرة نهايات خاصة مثل (-ové): pán → pánové، učitel → učitelé، Čech → Češi، kolega → kolegové.",
      ],
      examples: [
        { target: "Naši noví sousedé jsou velmi přátelští, ale jejich psy neznám.", ar: "جيراننا الجدد ودودون جداً، لكنني لا أعرف كلابهم (المفعول الحي الجمع ← psy لا psi!)." },
        { target: "V létě jsou dny dlouhé a noci krátké.", ar: "في الصيف تكون الأيام طويلة والليالي قصيرة." },
      ],
      mistakes: [
        { wrong: "Potkal jsem moji kamarádi.", right: "Potkal jsem své/moje kamarády.", whyAr: "الجمع المذكر الحي في حالة النصب (Akuzativ) يأخذ النهاية (-y) لا (-i)." },
      ],
      quiz: [
        {
          promptAr: "ما الجمع المرفوع الصحيح لعبارة: (الأطباء التشيكيون الجيدون = ten dobrý český lékař)؟",
          options: ["ti dobří čeští lékaři", "ty dobré české lékaři", "ti dobrí českí lékaři", "ty dobří čeští lékařy"],
          answerIndex: 0,
          explanationAr: "الرفع الحي الجمع يفرض تليين الصامت في الصفة أيضاً (sk → ští، r → ří): ti dobří čeští lékaři.",
        },
      ],
    },
    {
      id: "cs-b1-verbs-of-motion-chodit-vs-jit-nosit",
      level: "B1",
      titleAr: "ثنائيات الحركة التشيكية (jít/chodit، jet/jezdit، nést/nosit)",
      titleTarget: "Určitá a neurčitá slovesa pohybu",
      summaryAr: "تميّز التشيكية داخل الأفعال غير التامة نفسها بين حركة في اتجاه واحد الآن (jít/jet) وحركة متكررة أو ذهاب وإياب (chodit/jezdit).",
      formulas: [
        { labelAr: "ذهاب واحد / خطة الآن (Determinovaná)", pattern: "jít (مشياً) · jet (مركبة) · nést (يحمل) · vést (يقود) · letět (يطير)" },
        { labelAr: "تعود / تكرار / في الاتجاهين (Indeterminovaná)", pattern: "chodit · jezdit · nosit · vodit · létat" },
      ],
      explanationAr: [
        "إذا كنت في الطريق إلى الجامعة الآن تقول: Teď jdu na univerzitu. أما إذا كنت تصف عادتك كل أسبوع فتقول: Chodím na univerzitu každé pondělí.",
        "وبإضافة البادئات الاتجاهية إلى أفعال الحركة (při- = قدوم، od- = رحيل، v- = دخول، vy- = خروج، pře- = عبور) تصبح هذه الأفعال تامة ومدهشة الدقة: přijít (يصل مشياً) ↔ přijet (يصل بمركبة) ↔ odejít (يغادر).",
      ],
      examples: [
        { target: "Každý den jezdím do práce metrem, ale dnes jedu autem.", ar: "كل يوم أذهب للعمل بالمترو (عادة: jezdím)، لكنني اليوم ذاهب بالسيارة (رحلة واحدة الآن: jedu)." },
        { target: "Kdy přijedete na návštěvu? — Přijdeme kolem páté.", ar: "متى ستصلون (بمركبة) للزيارة؟ — سنصل (مشياً) قرابة الخامسة." },
      ],
      mistakes: [
        { wrong: "Každý pátek jdu do bazénu.", right: "Každý pátek chodím do bazénu.", whyAr: "التكرار والروتين الأسبوعي يفرضان الفعل الدال على العادة والتكرار (chodit) لا jít." },
      ],
      quiz: [
        {
          promptAr: "اختر الفعل الصحيح للجملة: (أخي معتاد على السفر بالقطار إلى العمل):",
          options: ["Můj bratr jezdí do práce vlakem.", "Můj bratr jede do práce vlakem.", "Můj bratr chodí vlakem.", "Můj bratr pojede každé ráno."],
          answerIndex: 0,
          explanationAr: "السفر المعتاد بمركبة يعبر عنه بالفعل المتكرر jezdit ← jezdí.",
        },
      ],
    },
    // ==================== B2 ====================
    {
      id: "cs-b2-relative-pronouns-který-jenž-což",
      level: "B2",
      titleAr: "الأسماء الموصولة المتصرفة (který, jenž, což) وصيغ الربط المعقدة",
      titleTarget: "Vztažná zájmena: který, jenž, což",
      summaryAr: "الاسم الموصول (který) يتبع الموصوف السابق له في الجنس والعدد، ولكنه يأخذ حالته الإعرابية من وظيفته داخل جملته الفرعية!",
      formulas: [
        { labelAr: "حكم který", pattern: "Muž, kterého jsem potkal (مفعول ← kterého) · Žena, o které mluvíme (Lokál ← o které)" },
        { labelAr: "تعميم الجملة السابقة بأكملها (což)", pattern: "Přišel včas, což mě příjemně překvapilo (الأمر الذي فاجأني بسرور)" },
      ],
      explanationAr: [
        "لاحظ الفارق الحاسم بين (který) و (což): تعود který على اسم معين، أما (což — المجرور منه čehož، čež، čemuž، čímž) فتعود على الجملة الكاملة السابقة لتعني (وهو الأمر الذي...).",
        "وفي الأسلوب الرفيع يظهر الاسم الموصول الأدبي (jenž / jež / již / jehož = الذي/التي، أو ما يقابل whose: jehož كتابه/jejichž)، مثل: Spisovatel, jehož knihu čtu (الكاتب الذي أقرأ كتابه — لاحظ jehož لا تتغير نهايتها!).",
      ],
      examples: [
        { target: "Získala stipendium, což jí umožnilo studovat v zahraničí.", ar: "حصلت على منحة، وهو ما أتاح لها الدراسة في الخارج." },
        { target: "Město, ve kterém jsem vyrostl, se za posledních deset let změnilo.", ar: "المدينة التي ترعرعتُ فيها تغيرت خلال السنوات العشر الأخيرة." },
      ],
      mistakes: [
        { wrong: "Kniha, kterou jsem o ní mluvil / která jsem četl.", right: "Kniha, o které jsem mluvil / kterou jsem četl.", whyAr: "يجب إعراب který حسب دورها داخل جملتها الموصولة، والبدء بحرف الجر قبلها مباشرة." },
      ],
      quiz: [
        {
          promptAr: "اختر الصيغة الصحيحة: (الأصدقاء الذين أعطيناهم التذاكر = kamarádi, ___ jsme dali lístky — حالة 3. pád جمع):",
          options: ["kterým", "kterých", "které", "koho"],
          answerIndex: 0,
          explanationAr: "الفعل dát يتطلب Dativ، وصيغة Dativ الجمع من který هي kterým.",
        },
      ],
    },
    {
      id: "cs-b2-reflexive-svůj-possessive",
      level: "B2",
      titleAr: "ضمير الملكية الانعكاسي (svůj / svá / své) مقابل jeho / její / jejich",
      titleTarget: "Zvratné přivlastňovací zájmeno «svůj»",
      summaryAr: "في التشيكية يعود (svůj) إلى فاعل الجملة أيّاً كان (أنا، أنت، هو، نحن، هم!) ليحسم التباس الملكية.",
      formulas: [
        { labelAr: "القاعدة الشاملة", pattern: "إذا عاد المملوك للفاعل: svůj / svá / své / sví (Mám rád svou práci · Čtou svou knihu)" },
        { labelAr: "تعود لشخص غير الفاعل", pattern: "Potkal jsem jeho bratra (قابلته أخا ذلك الرجل الآخر، لا أخي أنا!)" },
      ],
      explanationAr: [
        "بعكس الدنماركية، فإن (svůj) في التشيكية تشمل جميع الضمائر بما فيها المتكلم والمخاطب والجمع (já, ty, my, vy, oni)! رغم أن المتكلم والمخاطب يجوز فيهما أحياناً (můj/tvůj)، فإن استخدام (svůj) مع الغائب (on, ona, oni) واجبٌ لإزالة اللبس الجوهري: Petr vzal své klíče (مفاتيح بيتر) ↔ Petr vzal jeho klíče (مفاتيح رجل آخر!).",
        "يتصرف (svůj) تماماً مثل (můj): في النصب المؤنث svá → svou / svoji.",
      ],
      examples: [
        { target: "Každý by měl znát svá práva i své povinnosti.", ar: "ينبغي على كل فرد أن يعرف حقوقه وواجباته." },
        { target: "Jana navštívila svou sestru a pak šla do její kanceláře.", ar: "زارت يانا أختها (أخت يانا) ثم ذهبت إلى مكتبها (مكتب الأخت!)." },
      ],
      mistakes: [
        { wrong: "Karel miluje jeho ženu (قاصداً زوجة كارل نفسه).", right: "Karel miluje svou ženu.", whyAr: "استخدام jeho هنا يفهمه التشيكي على أنه يحب زوجة رجل آخر! الواجب استخدام svou." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة لتعني (الطلاب يكتبون واجبهم هم): Studenti píšou ___ domácí úkol.",
          options: ["svůj", "jejich", "jeho", "svých"],
          answerIndex: 0,
          explanationAr: "المملوك (úkol) مذكر مفرد مفعول به ويعود على الفاعل (Studenti)، فنستخدم svůj.",
        },
      ],
    },
    {
      id: "cs-b2-passive-voice-reflexive-and-participle",
      level: "B2",
      titleAr: "المبني للمجهول التشيكي: الصيغة الانعكاسية (se) مقابل اسم المفعول (být + příčestí trpné)",
      titleTarget: "Trpný rod (opisný a zvratný)",
      summaryAr: "تفضّل التشيكية في الإجراءات العامة الصيغة الانعكاسية بـ (se) مع الفعل، وفي الأحداث والنتائج الفعل (být + -n/-t).",
      formulas: [
        { labelAr: "المجهول الانعكاسي (للقواعد والعملية العامة)", pattern: "Tady se mluví česky · Obchod se otevírá v osm (لا يأخذ فاعلاً!)" },
        { labelAr: "المجهول الوصفي (být + -n/-t)", pattern: "Dopis byl napsán včera · Kniha byla přeložena · Okno je zavřeno" },
        { labelAr: "نسبة الفاعل (بالحالة السابعة!)", pattern: "Kniha byla napsána známým autorem (لا *od + اسم في الفصحى!)." },
      ],
      explanationAr: [
        "انتبه لطريقة ذكر الفاعل في المبني للمجهول التشيكي: لا تقل *Kniha byla napsána od Kafky (تلك ترجمة ألمانية عامية)، بل ضع الفاعل في الحالة السابعة (Instrumentál) دون أي حرف جر: Kniha byla napsána Franzem Kafkou.",
        "وفي الصفات المشتقة من اسم المفعول، تُمدّد نهاية (-n/-t) لتصبح (-ný/-tý): zavřené okno (نافذة مغلقة)، napsaný dopis (رسالة مكتوبة).",
      ],
      examples: [
        { target: "Tento hrad byl postaven ve čtrnáctém století královskými staviteli.", ar: "بُنيت هذه القلعة في القرن الرابع عشر على يد البنّائين الملكيين (7. pád!)." },
        { target: "V České republice se platí českou korunou.", ar: "في جمهورية التشيك يُدفع بالكرونة التشيكية." },
      ],
      mistakes: [
        { wrong: "Projekt byl připraven od našeho týmu.", right: "Projekt byl připraven naším týmem.", whyAr: "الفاعل الحقيقي في المبني للمجهول يوضع في Instrumentál بدون حرف الجر od." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة الفصحى السليمة لـ (المتحف مُغلق aujourd'hui في يوم الاثنين):",
          options: ["Muzeum je v pondělí zavřeno (أو zavřené).", "Muzeum se zavřelo od pondělí.", "Muzeum byl zavřený.", "Muzeum jsou zavřeny."],
          answerIndex: 0,
          explanationAr: "كلمة muzeum محايدة مفرد، واسم المفعول الوصفي يطابقها بـ -o (المختصر التقريري) أو -é (الصفة): zavřeno.",
        },
      ],
    },
    {
      id: "cs-b2-plural-genitive-dative-locative-instrumental",
      level: "B2",
      titleAr: "إعراب الجمع في الحالات المتبقية (2. -ů/-Ø، 3. -ům، 6. -ech، 7. -y/-mi)",
      titleTarget: "Skloňování v množném čísle (2., 3., 6., 7. pád)",
      summaryAr: "إتمام منظومة الإعراب السبع في الجمع: خاصةً المضاف إليه الجمع (الصفر الصوتي عند المؤنث مثل mnoho žen!) والموضع السابع.",
      formulas: [
        { labelAr: "2. pád (Genitiv الجمع بعد الأرقام 5+ والكميات)", pattern: "مذكر: -ů (pět studentů) · مؤنث/محايد صلب: النهاية الصفرية Ø! (pět žen · deset oken · sto korun!)" },
        { labelAr: "3., 6., 7. pád (مذكر ← مؤنث)", pattern: "3: -ům/-ám · 6: -ech/-ích/-ách · 7: -y/-ami (-emi)" },
      ],
      explanationAr: [
        "أشهر صدمة وميزة في التشيكية: بعد الأرقام (2, 3, 4) تأخذ الاسم الجمع المرفوع العادي (dvě koruny, tři studenti)، لكن بدءاً من الرقم (5) فصاعداً، ومع (mnoho, málo, kolik)، يجب وضع الاسم في الجمع المضاف إليه (2. pád) ووضع الفعل في المفرد المحايد (-lo)! تقول: Pět studentů přišlo včas (جاء خمسة طلاب في الموعد!).",
        "وفي المؤنث والمحايد الصلب مثل (žena, koruna, město, okno) لا نضيف شيئاً في 2. pád الجمع بل نحذف النهاية الأخيرة كلياً (مع إدخال حرف -e- أحياناً بين ساكنين): pět korun, hodně knih, mnoho oken, několik měst!",
      ],
      examples: [
        { target: "Na konferenci přijelo více než sto padesát vědců z dvaceti zemí.", ar: "وصل إلى المؤتمر أكثر من مئة وخمسين عالماً من عشرين دولة (لاحظ الفعل المفرد المحايد přijelo!)." },
        { target: "Bavili jsme se o zajímavých knihách a nových projektech.", ar: "تحدثنا عن كتب شيقة ومشاريع جديدة (6. pád جمع)." },
      ],
      mistakes: [
        { wrong: "Mám pět kamarádi / pět koruny.", right: "Mám pět kamarádů / pět korun.", whyAr: "الأرقام من 5 فما فوق تفرض حالة Genitiv الجمع على المعدود." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة السليمة إملائياً ونحوياً لمعنى: (مرّ ستة أسابيع týden):",
          options: ["Uplynulo šest týdnů.", "Uplynuli šest týdny.", "Uplynuly šest týdnů.", "Uplynul šest týdnů."],
          answerIndex: 0,
          explanationAr: "المعدود بعد šest في 2. pád الجمع (týdnů)، والفعل في الماضي يأخذ المفرد المحايد (-o): Uplynulo.",
        },
      ],
    },
    {
      id: "cs-b2-verbal-nouns-ni-ti-and-purpose-aby",
      level: "B2",
      titleAr: "المصادر الصريحة (-ní / -tí) وجملة الغرض (aby + ماضٍ -l!)",
      titleTarget: "Podstatná jména slovesná a věty účelové se spojkou «aby»",
      summaryAr: "لا يتبع أداة الغرض والتمني (aby = لكي / أن) فعل مضارع أبداً! بل يندمج aby مع علامة المخاطب وتتبعه صيغة (-l) الإخبارية!",
      formulas: [
        { labelAr: "تصريف aby (نفس تصريف by!)", pattern: "abych · abys · aby · abychom · abyste + الفعل بصيغة الماضي (-l)" },
        { labelAr: "اسم الحدث المشتق (Podstatné jméno slovesné)", pattern: "učení (التعلّم) · psaní (الكتابة) · čtení (القراءة) · rozhodnutí (القرار)" },
      ],
      explanationAr: [
        "إذا طلبتَ من شخص فعل شيء أو ذكرتَ الغرض من فعلك، تستخدم (aby) لا المصدر العادي: Chci, abys mi pomohl (أريدك أن تساعدني — حرفياً: أريد لكي أنت ساعدتني!). ولاحِظ استحالة قول *Chci tě pomoct في الفصحى!",
        "تُصاغ الأسماء المشتقة من الأفعال دائماً بجنس محايد ينتهي بـ (-í) مثل (plavání = السباحة، parkování = الوقوف)، وتقبل كل الحالات الإعرابية: Děkuji za pochopení (شكراً على التفهم).",
      ],
      examples: [
        { target: "Řekl mi, abych zůstal v klidu a počkal na další pokyny.", ar: "طلب مني أن أبقى هادئاً وأنتظر التعليمات التالية." },
        { target: "Učení cizích jazyků vyžaduje pravidelné opakování.", ar: "يتطلب تعلم اللغات الأجنبية تكراراً منتظماً (المفعول يتحول لـ Genitiv مع اسم الحدث!)." },
      ],
      mistakes: [
        { wrong: "Chci, aby přijdeš zítra.", right: "Chci, abys přišel / přišla zítra.", whyAr: "الرابط aby يدمج تصريف المخاطب (abys) ولا يتبعه أبداً مضارع بل صيغة (-l)." },
      ],
      quiz: [
        {
          promptAr: "كيف تطلب مهذباً من صديقتك: (أريدك أن تأتي غداً)؟",
          options: ["Chci, abys zítra přišla.", "Chci tě přijít zítra.", "Chci, aby přijdeš zítra.", "Chci, aby přišla jsi zítra."],
          answerIndex: 0,
          explanationAr: "للغرض والرغبة الموجهة لشخص آخر تُستخدم abys + صيغة (-l) المؤنثة (přišla).",
        },
      ],
    },
    // ==================== C1 ====================
    {
      id: "cs-c1-transgressives-prechodniky",
      level: "C1",
      titleAr: "الحال الفعلية الأدبية (Přechodníky): صياغتها وفهمها في النثر الرفيع",
      titleTarget: "Přechodník přítomný a minulý v literární češtině",
      summaryAr: "تُبنى الجمل الأدبية والقانونية المكثفة باستخدام صيغة الحال المتصرفة مع الفاعل (-a/-íc/-íce للحاضر، -v/-vši/-vše للماضي).",
      formulas: [
        { labelAr: "الحال الحاضر (مزامنة الفعلين)", pattern: "جذر الغائب الجمع: nesou → nesa (مذكر) · nesouc (مؤنث/محايد) · nesouce (جمع)" },
        { labelAr: "حاضر صلب (-ě/-e): dělají → dělaje, dělajíc, dělajíce", pattern: "Sedíc u okna, četla dopis (وهي جالسة عند النافذة، كانت تقرأ الرسالة)" },
        { labelAr: "الحال الماضي (أسبقية الحدث التام)", pattern: "udělati → udělal → udělav (مذكر) · udělavši (مؤنث) · udělavše (جمع)" },
      ],
      explanationAr: [
        "رغم ندرة (Přechodníky) في المحادثة اليومية، إلا أنها حيّة في الأدب التشيكي، والشعر، والوثائق القانونية، وبعض التعابير المتحجرة مثل (takříkajíc = إن جاز التعبير، počínaje = بدءاً من، nehledě na = بصرف النظر عن).",
        "الشرط الذهبي لاستعمال Přechodník صحيحاً: يجب أن يكون فاعله هو نفسه فاعل الجملة الرئيسية! ويطابق الفاعل جنساً وعدداً.",
      ],
      examples: [
        { target: "Procházeje se starým městem, obdivoval architekturu barokních paláců.", ar: "وبينما كان يتجول في المدينة القديمة، أُعجب بعمارة القصور الباروكية." },
        { target: "Vzhledem k uvedeným skutečnostem, a nehledě na počáteční potíže, byl návrh schválen.", ar: "نظراً للمعطيات المذكورة، وبصرف النظر عن الصعوبات الأولية، تمت الموافقة على المقترح." },
      ],
      mistakes: [
        { wrong: "Jdouc domů, začalo pršet (الفاعل مختلف: من يمشي أنا والفاعل للرئيسية المطر!).", right: "Když jsem šel domů, začalo pršet.", whyAr: "يجب تطابق الفاعل في Přechodník مع فاعل الجملة الرئيسية؛ وإلا عدّ خطأً أسلوبياً كلاسيكياً." },
      ],
      quiz: [
        {
          promptAr: "أي تعبير متجمد من أصل Přechodník يعني (بصرف النظر عن / بغض النظر عن)؟",
          options: ["nehledě na", "ačkoliv", "poněvadž", "jakmile"],
          answerIndex: 0,
          explanationAr: "تعبير (nehledě na + Akuzativ) حال متجمد شائع جداً في النصوص التحليلية.",
        },
      ],
    },
    {
      id: "cs-c1-spisovna-vs-obecna-cestina",
      level: "C1",
      titleAr: "الازدواجية اللغوية: الفصحى (Spisovná) مقابل التشيكية العامة (Obecná čeština)",
      titleTarget: "Spisovná vs. obecná čeština: fonologické a morfologické posuny",
      summaryAr: "إدراك التحولات الصوتية والنحوية الدقيقة بين لغة الكتب والإعلام ولغة الشارع في بوهيميا (ý→ej, é→ý, v- قبل o-).",
      formulas: [
        { labelAr: "التحول الصوتي الصائتي في المحكية", pattern: "فصحى: dobrý, dobré mléko ↔ محكية: dobrej, dobrý mlíko" },
        { labelAr: "توحيد جمع الصفات (-ý) و 7. pád (-ama)", pattern: "فصحى: dobří přátelé / s novými lidmi ↔ محكية: dobrý kámoši / s novejma lidma" },
      ],
      explanationAr: [
        "تختلف الحالة اللغوية في بوهيميا وبراغ عنها في مورافيا؛ وتُعد (Obecná čeština) لهجة فوق-إقليمية مفهومة في كل البلاد في الحديث غير الرسمي، ومن سماتها إضافة (v-) أمام الكلمات المبدوءة بـ (o-): okno → vokno، on → von، أو تغيير (mohu → můžu, chtějí → chtěj).",
        "في المستوى C1–C2 يُطلب منك الكتابة والخطابة بالفصحى النقية (Spisovná čeština) أو بـ (Hovorová čeština — الفصحى المخففة المقبولة مثل můžu/řekl بدلاً من mohu/říci) دون الانزلاق إلى العامية في الوثائق.",
      ],
      examples: [
        { target: "فصحى: Mohu vám pomoci s těmi těžkými zavazadly?", ar: "فصحى: هل يمكنني مساعدتكم في هذه الأمتعة الثقيلة؟" },
        { target: "محكية: Můžu vám pomoct s těma těžkejma kuframa?", ar: "محكية: أقدر أساعدكم بهالشنط الثقيلة؟" },
      ],
      mistakes: [
        { wrong: "كتابة (dobrej nápad / ty lidi šli / bysme) في رسالة دكتوراه أو خطاب رسمي.", right: "استعمال (dobrý nápad / ti lidé šli / bychom) في السجل الرسمي.", whyAr: "الحفاظ على نقاء Spisovná čeština ضروري في السياقات المهنية والأكاديمية." },
      ],
      quiz: [
        {
          promptAr: "أي صيغة للمتكلمين في الشرط تعد فصحى قياسية (Spisovná) لا عامية؟",
          options: ["bychom", "bysme", "bychme", "jsme by"],
          answerIndex: 0,
          explanationAr: "الفصحى القياسية هي bychom (وليس bysme المتداولة في الحديث العامي).",
        },
      ],
    },
    {
      id: "cs-c1-academic-connectors-and-subordination",
      level: "C1",
      titleAr: "الروابط الاستدلالية والتنازلية الرفيعة (přestože, ačkoliv, jelikož, vzhledem k)",
      titleTarget: "Pokročilé spojky a předložkové vazby",
      summaryAr: "توسيع الترسانة الحجاجية لربط السبب المعلوم، والتنازل المشروط، والاستنتاج الموضوعي في المقالات النقدية.",
      formulas: [
        { labelAr: "السبب والنتيجة الرفيعة", pattern: "jelikož / poněvadž (نظراً لأن) · vzhledem k tomu, že ... · v důsledku + Genitiv" },
        { labelAr: "التنازل والاستدراك", pattern: "ačkoliv / přestože (رغم أن) · navzdory + Dativ (رغم...) · nicméně (ومع ذلك)" },
      ],
      explanationAr: [
        "حروف الجر التنازلية في التشيكية تحتاج انتباهاً دقيقاً لحالتها الإعرابية: (navzdory + 3. pád Dativ) مثل navzdory všem překážkám (رغم كل العقبات)، بينما (navzdory tomu, že + جملة)، و (vzhledem k + 3. pád) مثل vzhledem k okolnostem.",
        "وفي بداية الجملة المقابلة، تقع (nicméně) و (avšak) غالباً في الصدارة أو الخانة الثانية، ولا تتطلب قلباً آلياً كما في الألمانية، بل تحافظ على انسيابية الموضوع والتركيز.",
      ],
      examples: [
        { target: "Navzdory nepříznivé předpovědi se konference zúčastnili odborníci z celé Evropy.", ar: "رغم التوقعات غير المواتية، شارك في المؤتمر خبراء من جميع أنحاء أوروبا." },
        { target: "Jelikož nebyla předložena žádná přesvědčivá data, nelze tuto hypotézu potvrdit.", ar: "نظراً لعدم تقديم أي بيانات مقنعة، لا يمكن تأكيد هذه الفرضية." },
      ],
      mistakes: [
        { wrong: "Navzdory špatného počasí.", right: "Navzdory špatnému počasí.", whyAr: "حرف الجر navzdory يفرض الحالة الثالثة (Dativ)، لا الثانية (Genitiv)." },
      ],
      quiz: [
        {
          promptAr: "اختر الإعراب الصحيح بعد (vzhledem k = نظراً لـ) لكلمة (situace = وضع، مؤنث):",
          options: ["vzhledem k dané situaci", "vzhledem k daná situace", "vzhledem k danou situaci", "vzhledem k dané situace"],
          answerIndex: 0,
          explanationAr: "k تفرض الحالة الثالثة (Dativ)، وتنتهي الصفة والموصوف المؤنث اللين بـ dané situaci.",
        },
      ],
    },
    {
      id: "cs-c1-genitive-and-partitive-negation-and-quantity",
      level: "C1",
      titleAr: "إعراب المضاف إليه في النفي الأدبي والمقارنة (než) والمقاييس",
      titleTarget: "Genitiv záporový, srovnávací a partitivní",
      summaryAr: "ظهور بقايا المضاف إليه في النفي التوكيدي والأمثال، وصياغة الكميات المجردة باستخدام (málo, dost, přibývat).",
      formulas: [
        { labelAr: "النفي التوكيدي الأدبي (Genitiv záporový)", pattern: "Není pochyb o tom (لا شك في ذلك) · Neměl ani ponětí (لم يكن لديه أدنى فكرة) · Bez ohledu na to" },
        { labelAr: "أفعال الزيادة والنقصان + Genitiv", pattern: "Vody ubývá (ينقص الماء) · Práce přibývá (يتزايد العمل) · Dost času (ما يكفي من الوقت)" },
      ],
      explanationAr: [
        "بعض الأفعال المتخصصة بالتغير الكمي مثل (přibývat = يتزايد، ubývat = يتناقص، dosáhnout = يبلغ، využít = يستغل، zbavit se = يتخلص من، zúčastnit se = يشارك في) تطلب مفعولاً في الحالة الثانية (Genitiv) دون حرف جر!",
        "كذلك في المقارنة غير المباشرة بالأسلوب الراقي، يمكن استبدال (větší než ty) بصيغة أدبية رصينة، رغم أن (větší než + الحالة الموازية) هو القياس المعتمد دوماً.",
      ],
      examples: [
        { target: "Zúčastnili jsme se mezinárodního sympozia a využili jsme této příležitosti k výměně názorů.", ar: "شاركنا في الندوة الدولية واستغللنا هذه الفرصة لتبادل الآراء (الكل في 2. pád!)." },
        { target: "Není divu, že zájemců o tento obor neustále přibývá.", ar: "لا عجب أن المهتمين بهذا التخصص في تزايد مستمر (فعل مفرد + zájemců في 2. pád!)." },
      ],
      mistakes: [
        { wrong: "Využili jsme tuto příležitost (مقبول دارجاً، لكن في الامتحانات المتقدمة ينبه على Genitiv).", right: "Využili jsme této příležitosti / Zúčastnili jsme se konference.", whyAr: "الفعل zúčastnit se و dosáhnout في الفصحى التشيكية يطلبان الحالة الثانية (Genitiv) التزاماً." },
      ],
      quiz: [
        {
          promptAr: "أي فعل يتطلب وجوباً الحالة الثانية (2. pád Genitiv)؟",
          options: ["zúčastnit se (يشارك في)", "pomoct (يساعد)", "věřit (يؤمن/يثق بـ)", "rozumět (يفهم)"],
          answerIndex: 0,
          explanationAr: "الأفعال المركبة بـ se مثل zúčastnit se و bát se و dotknout se تطلب 2. pád (أما pomoct/věřit/rozumět فتطلب 3. pád Dativ).",
        },
      ],
    },
    {
      id: "cs-c1-functional-sentence-perspective-fsp",
      level: "C1",
      titleAr: "المنظور الوظيفي للجملة التشيكية (Aktuální členění větné: Východisko–Jádro)",
      titleTarget: "Aktuální členění větné (téma a réma)",
      summaryAr: "الترتيب التشيكي للكلمات ليس عشوائياً؛ بل يمشي من المعلومة القديمة (Téma) في البداية إلى المعلومة الجديدة المحورية (Réma) في النهاية.",
      formulas: [
        { labelAr: "القاعدة التشيكية للمعلومة الجديدة", pattern: "معلومة معروفة (Téma) + فعل + المعلومة الجديدة المقصودة (Réma)" },
        { labelAr: "تأثيرها في ترجمة (a vs the)", pattern: "Na stole leží kniha (على الطاولة كتابٌ ما) ↔ Kniha leží na stole (الكتابُ المعروفُ على الطاولة)" },
      ],
      explanationAr: [
        "مدرسة براغ اللغوية هي من صاغت نظرية (المنظور الوظيفي للجملة)! فالإنسان الناطق بالتشيكية يضع في آخر الجملة دائماً ما يريد المستمع أن يلتفت إليه كخبر جديد، حتى لو تطلب ذلك وضع الفاعل في آخر الجملة: Tuto knihu napsal Karel Čapek (هذه الكتابة ألّفها كاريل تشابيك — السؤال الضمني هنا: مَن المؤلف؟).",
        "وإذا خالفت هذا الترتيب دون نبر صوتي تعويضي، غيّرتَ الإجابة عن السؤال الضمني الذي تجيب عليه جملتك!",
      ],
      examples: [
        { target: "Včera přijel do Prahy prezident sousední země.", ar: "أمس وصل إلى براغ رئيسُ الدولة المجاورة (الحدث الجديد وهو الرئيس يقع في الخاتمة للتركيز)." },
        { target: "Ten dopis jsem napsal já, nikoli můj kolega.", ar: "تلك الرسالة كتبتُها أنا (التركيز على الفاعل بتأخيره)، وليس زميلي." },
      ],
      mistakes: [
        { wrong: "Karel Čapek napsal tu knihu (عندما يكون الجواب رداً على: من كتب هذا الكتاب تحديداً؟).", right: "Tu knihu napsal Karel Čapek.", whyAr: "لجعل المؤلف هو بؤرة الخبر الجديد (Réma) يجب تأخيره إلى نهاية الجملة." },
      ],
      quiz: [
        {
          promptAr: "أي ترتيب يجيب بدقة تشيكية طبيعية عن السؤال: (أين يقع جسر تشارلز Karlův most؟)؟",
          options: ["Karlův most leží v centru Prahy.", "V centru Prahy leží Karlův most.", "Leží v centru Prahy Karlův most.", "V centru Karlův most Prahy leží."],
          answerIndex: 0,
          explanationAr: "السؤال يجعل (جسر تشارلز) هو المعلومة المعروفة (Téma أولاً) و (في وسط براغ) هو الخبر الجديد (Réma أخيراً).",
        },
      ],
    },
    // ==================== C2 ====================
    {
      id: "cs-c2-diminutives-augmentatives-stylistic-shades",
      level: "C2",
      titleAr: "دقائق التصغير والتعظيم والدلالة العاطفية (Zdrobněliny a zveličeliny)",
      titleTarget: "Deminutiva, augmentativa a expresivita",
      summaryAr: "تستطيع التشيكية ثني كل اسم وصفة وحتى ظرف إلى درجات تصغير مضاعفة تعبّر عن الحنان أو التواضع أو التهكم!",
      formulas: [
        { labelAr: "سلم التصغير المتدرج", pattern: "dům (بيت) → domek (بيت صغير) → domeček (كويخ لطيف/بيت دمى) · káva → kávička" },
        { labelAr: "التصغير في الصفات والأحوال", pattern: "malý → malinký / maličký · pomalu → pomalinku / pomaličku · trochu → trošičku" },
      ],
      explanationAr: [
        "ليس التصغير (Zdrobnělina) للحديث مع الأطفال فقط! بل يستخدمه التشيكيون يومياً للّباقة في المطاعم والمقاهي (Prosím jedno kafíčko a účet، أو Mohu poprosit o chviličku? = هل لي بلحظة لطيفة؟)، كما قد يحمل أحياناً سخرية خفيفة إذا قيل بجدية في سياق سياسي أو نقدي.",
        "وفي المقابل تعبّر اللواحق (-ák, -isko, -isko/-isko) عن الضخامة أو الفظاظة: chlap → chlapák (رجل مفتول)، dům → barabizna / obrovský barák.",
      ],
      examples: [
        { target: "Počkejte ještě chviličku, přinesu vám čerstvou kávičku a kousek koláčku.", ar: "انتظروا لحظة لطيفة، سأحضر لكم قهوة طازجة وقطعة كعكة صغيرة (لباقة ودفء لغوي)." },
        { target: "Bylo tam takové tichoučko, až člověk slyšel vlastní dech.", ar: "كان ثمة سكونٌ رهيب لطيف لدرجة أن المرء يسمع أنفاسه." },
      ],
      mistakes: [
        { wrong: "ترجمة chvilička أو sluníčko حرفياً بـ 'دقيقة مجهرية' أو 'شمس قزمة'.", right: "فهم الوظيفة البلاغية الحميمية أو التلطيفية للتصغير في السياق.", whyAr: "كثير من المصغرات يحمل قيمة عاطفية وتهذيبية أكثر من الدلالة الحجمية." },
      ],
      quiz: [
        {
          promptAr: "أي خيار يمثّل درجة التصغير الثانية المزدوجة من كلمة (okno = نافذة)؟",
          options: ["okénko / okýnko → okénečko", "oknisko", "oknovec", "oknová"],
          answerIndex: 0,
          explanationAr: "اللاحقة -ečko/-íčko تصنع تصغيراً مضاعفاً دافئاً مثل okénko → okénečko.",
        },
      ],
    },
    {
      id: "cs-c2-aspectual-nuances-iterative-frequentative",
      level: "C2",
      titleAr: "الأفعال التكرارية الممتدة (Násobená slovesa: chodívat, dělávat, bývat)",
      titleTarget: "Násobená (frekventativní) slovesa",
      summaryAr: "إدراج اللاحقة (-va- / -íva-) يضيف معنى (كان معتاداً على / اعتاد أن يفعل مراراً في الماضي البعيد)، بدلالة حنينية متفردة.",
      formulas: [
        { labelAr: "التكوين", pattern: "dělat → dělávat · být → bývat · chodit → chodívat · psát → psávat · mít → mívat" },
        { labelAr: "التأكيد التاريخي", pattern: "الماضي من التكراري (Bývalo to jinak = كانت الأحوال تجري على نحو مختلف في قديم الزمان)" },
      ],
      explanationAr: [
        "هذه الطبقة الفعلية الثالثة (فوق التام وغير التام!) خاصة جداً بالتشيكية والسلوفاكية: فالفعل (chodit) يعني يذهب مراراً، لكن (chodívat) يعني كان يتردد على المكان بين الفينة والأخرى عبر الزمن (used to go every now and then).",
        "بل يمكن في الأدب مضاعفة التكرار للتأكيد الأقصى: chodívávat / bývávat!",
      ],
      examples: [
        { target: "Jako malý jsem každé prázdniny trávíval u babičky na venkově.", ar: "حين كنت صغيراً اعتدتُ قضاء كل عطلة صيفية لدى جدتي في الريف." },
        { target: "V tomto domě prý kdysi bydlíval slavný skladatel.", ar: "يُقال إن مؤلفاً موسيقياً شهيراً كان يسكن هذا البيت في زمن مضى." },
      ],
      mistakes: [
        { wrong: "Právě teď dělávám úkol.", right: "Právě teď dělám úkol.", whyAr: "الفعل التكراري (-va-) لا يصف لحظة راهنة وحيدة؛ بل يصف عادة ممتدة متكررة عبر الزمن." },
      ],
      quiz: [
        {
          promptAr: "ما الدلالة الدقيقة للفعل (bývávalo) في العبارة التشيكية الشهيرة (To bývávalo!)?",
          options: ["كان ذلك يحدث أحياناً في زمن مضى وانقضى", "سيحدث ذلك بعد لحظة", "يحدث الآن بالضبط", "لن يحدث أبداً في المستقبل"],
          answerIndex: 0,
          explanationAr: "التكراري المضاعف bývávat في الماضي يعبر بحنين عن حال مضت وانقطعت.",
        },
      ],
    },
    {
      id: "cs-c2-nominal-style-and-double-negation",
      level: "C2",
      titleAr: "قانون النفي المتعدّد (Záporová shoda) والتكثيف الاسمي الإداري",
      titleTarget: "Vícenásobný zápor a jmenný styl",
      summaryAr: "تفرض التشيكية الفصحى تطابقاً تاماً للنفي (كل العناصر غير المحددة تتحول للنفي مع الفعل)، عكس الإنجليزية؛ مع ضبط التوازن ضد الجفاف الاسمي.",
      formulas: [
        { labelAr: "التطابق الحتمي للنفي (الكل ne-/ni-!)", pattern: "Nikdy jsem nikomu nic neřekl (لم أقل أبداً لأي أحد أي شيء — أربع أدوات نفي!)" },
        { labelAr: "الإثبات المتدرج (nikdo vs. někdo)", pattern: "الخلط بين *Nikdy jsem někomu neřekl خطأ قاتل في التشيكية!" },
      ],
      explanationAr: [
        "النفي في التشيكية لا يُلغي بعضه كما في الرياضيات أو الإنجليزية! بل كلما وُجد نفي في الفعل (ne-)، وجب تحويل كل ضمائر الشمول والشك إلى نظائرها المنفية (nikdo لا أحد، nic لا شيء، nikdy أبداً، nikde في أي مكان، žádný أيّ).",
        "وفي الأسلوب الرسمي، حذار من مرض (الاسمانية المفرطة - Kancelářština) مثل *provádět realizaci kontroly؛ بل اكتب مباشرة zkontrolovat لتحقيق أسلوب صحفي وبحثي رشيق.",
      ],
      examples: [
        { target: "Nikdo z přítomných si na nic takového nikdy nevzpomněl.", ar: "لم يتذكر أي أحد من الحاضرين شيئاً كهذا إطلاقاً." },
        { target: "Žádné z předložených opatření nepřineslo okamžitý výsledek.", ar: "لم يأتِ أيٌّ من التدابير المقدمة بنتيجة فورية." },
      ],
      mistakes: [
        { wrong: "Neviděl jsem někoho v místnosti.", right: "Neviděl jsem nikoho v místnosti.", whyAr: "بوجود فعل منفي (Neviděl jsem) لا بد من قلب někdo إلى nikoho." },
      ],
      quiz: [
        {
          promptAr: "اختر الجملة التشيكية السليمة لمعنى: (لم يذهب إلى أي مكان أبداً):",
          options: ["Nikdy nikam nešel.", "Nikdy někam šel.", "Nikdy nikde šel.", "Někdy nikam nešel."],
          answerIndex: 0,
          explanationAr: "تتطابق جميع الظروف في النفي (nikdy + nikam للوجهة + nešel للفعل).",
        },
      ],
    },
    {
      id: "cs-c2-verbal-valence-rare-constructions",
      level: "C2",
      titleAr: "الاقتران الفعلي النادر وحروف الجر عالية الدقة (Valence sloves)",
      titleTarget: "Pokročilá slovesná a jmenná valence",
      summaryAr: "إتقان مستوى C2 يظهر في ضبط الحالة الإعرابية الدقيقة بعد الأفعال والصفات الخاصة التي يخطئ فيها حتى بعض المتقدمين.",
      formulas: [
        { labelAr: "أفعال تطلب Instrumentál (7. pád)", pattern: "oplývat čím (يزخر بـ) · disponovat čím (يملك/يتصرف في) · pohrdat čím (يحتقر) · pyšnit se čím (يفخر بـ)" },
        { labelAr: "أفعال تطلب Dativ (3. pád) أو Genitiv (2. pád)", pattern: "čelit čemu (يواجه) · přispět k čemu (يسهم في) ↔ vzdát se čeho (يتخلى عن) · dočkat se čeho (يدرك/ينال)" },
      ],
      explanationAr: [
        "الفارق بين الخطاب الأكاديمي المصقول والعامّي يظهر في مثل هذا الاقتران الدقيق: (čelit výzvám = يواجه التحديات — الحالة 3، لا *čelit výzvy!)، و (disponovat značnými prostředky = يمتلك موارد كبيرة — الحالة 7، لا 4!).",
        "كما تأخذ بعض الصفات إعراباً لازماً: věrný zásadám (مخلص للمبادئ: 3. pád)، plný naděje (مفعم بالأمل: 2. pád)، hodný obdivu (جدير بالإعجاب: 2. pád).",
      ],
      examples: [
        { target: "Instituce musí čelit novým výzvám a zároveň disponovat dostatečnými zdroji.", ar: "يجب على المؤسسة أن تواجه التحديات الجديدة وأن تتوفر في الوقت ذاته على موارد كافية." },
        { target: "Autor se nevzdal svých původních záměrů a dočkal se zaslouženého uznání.", ar: "لم يتخلَّ المؤلف عن مقاصده الأصلية ونال التقدير المستحق (كلاهما 2. pád!)." },
      ],
      mistakes: [
        { wrong: "Musíme čelit tyto problémy.", right: "Musíme čelit těmto problémům.", whyAr: "الفعل čelit يتعدى بالضرورة عبر الحالة الثالثة (Dativ)، وليس النصب." },
      ],
      quiz: [
        {
          promptAr: "أكمل الجملة بالاقتران الدقيق: Knihovna disponuje ___ (vzácné rukopisy = مخطوطات نادرة).",
          options: ["vzácnými rukopisy", "vzácné rukopisy", "vzácných rukopisů", "vzácným rukopisům"],
          answerIndex: 0,
          explanationAr: "الفعل disponovat يتطلب الحالة السابعة (7. pád Instrumentál): vzácnými rukopisy.",
        },
      ],
    },
    {
      id: "cs-c2-unmarked-particles-and-idiomatic-syntax",
      level: "C2",
      titleAr: "جسيمات الدلالة والحذف البلاغي وأمثال الجملة التشيكية",
      titleTarget: "Modální částice (prý, totiž, ostatně, ba) a elipsa",
      summaryAr: "إدارة الإيحاء والتنصل من المسؤولية (prý = يُقال) وتأكيد التحول التصاعدي (ba dokonce) في البلاغة التشيكية الراقية.",
      formulas: [
        { labelAr: "التبليغ غير المباشر (prý)", pattern: "Prý se brzy přestěhuje (يُشاع أنه سينتقل قريباً — تنصل لطيف من الجزم!)" },
        { labelAr: "الترقّي والتوضيح والربط", pattern: "totiž (وذلك لأن — تقع في الموضع الثاني!) · ostatně (وعلى أية حال) · ba dokonce (بل وحتى)" },
      ],
      explanationAr: [
        "انتبه للموقع الصارم لكلمة (totiž = وذلك لأن/في الواقع): لا تقف totiž في بداية الجملة أبداً في الفصحى! بل تجلس في الخانة الثانية مثل اللواصق: Nemohl přijít, onemocněl totiž (لم يستطع المجيء، وذلك لأنه مرض) أو On totiž zapomněl.",
        "أما (prý) و (údajně) فتعبّران عن السماع غير المؤكد؛ بينما (ba / ba dokonce / ba naopak) ترتقي بالحجة خطوة أعلى أو تقلبها رأساً على عقب في النقاش الفلسفي والصحفي.",
      ],
      examples: [
        { target: "Návrh nebyl zamítnut pro nedostatek kvality; byl totiž předložen až po uzávěrce.", ar: "لم يُرفض المقترح لنقص الجودة؛ بل لأنه قُدّم بعد انتهاء الموعد." },
        { target: "Ostatně i samotní kritici uznali, ba dokonce vyzdvihli originální styl díla.", ar: "وعلى كل حال، فقد أقرّ النقاد أنفسهم، بل وأشادوا أيضاً بالأسلوب الأصيل للعمل." },
      ],
      mistakes: [
        { wrong: "Totiž já jsem nevěděl, že přijdeš.", right: "Já jsem totiž nevěděl, že přijdeš.", whyAr: "في التشيكية المعيارية تُوضع totiž بعد العنصر الأول أو داخل الجملة لا في صدارتها." },
      ],
      quiz: [
        {
          promptAr: "أي جسيم تشيكي يوضع لنسبة معلومة للغير بمعنى (يُقال / كما سمعت)؟",
          options: ["prý", "totiž", "ba", "přece"],
          answerIndex: 0,
          explanationAr: "prý أداة مختزلة أصيلة تفيد الإخبار السماعي (hearsay) بمعنى 'قيل لي / يُشاع'.",
        },
      ],
    },
  ],
};
