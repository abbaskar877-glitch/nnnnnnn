import {
  buildPronunciationSupplements,
  type PronunciationSupplementPack,
} from "./builder";
import type { PronunciationRule } from "../types";

const PACKS: Record<string, PronunciationSupplementPack> = {
  id: {
    lang: "id",
    nameAr: "الإندونيسية",
    nativeName: "Bahasa Indonesia",
    scriptNameAr: "الأبجدية الإندونيسية اللاتينية",
    alphabetPart1: {
      summaryAr: "التمييز التام لـ C (/tʃ/) وJ (/dʒ/) وG (/ɡ/) وSY (/ʃ/) وNG (/ŋ/) وNY (/ɲ/) في النصف الأول.",
      items: [
        { grapheme: "C = /tʃ/ & J = /dʒ/ & G = /ɡ/ دائماً", ipa: "tʃ / dʒ / ɡ", approxAr: "C دائماً تش! J دائماً جيم معطشة! G دائماً جيم قاهرية صلبة حتى قبل e/i!", word: "cinta (حب — تشينتا), jalan (طريق), pergi (/ɡi/ يذهب), pagi", meaningAr: "حب، طريق، يذهب، صباح" },
        { grapheme: "NG (/ŋ/) vs NGG (/ŋɡ/) & NY (/ɲ/)", ipa: "ŋ / ŋɡ / ɲ", approxAr: "ng أنفية ناعمة مثل sing؛ أما ngg فجيم واضحة؛ ny تساوي نيا", word: "bunga (زهرة — بلا ج), minggu (أسبوع — بالجيم!), nyanyi (يغني)", meaningAr: "زهرة، أسبوع، يغني" },
      ],
      wrong: { wrong: "قراءة C في cuci أو cinta كـ /s/ أو /k/", right: "في الإندونيسية والملايوية حرف C هو تش /tʃ/ فقط في كل المواقع!", whyAr: "انظر: cuci (يغسل) = /ˈtʃutʃi/ — قاعدة C=/tʃ/ بلا استثناء." },
    },
    alphabetPart2: {
      summaryAr: "الراء المدحرجة الصافية، حرف E المزدوج (شوا vs إيه صريحة)، والـ K الموقوفة النهائية (همزة قطع!).",
      items: [
        { grapheme: "Final K = /ʔ/ (وقفة حنجرية!)", ipa: "ʔ", approxAr: "الـ k في نهاية الكلمة الإندونيسية لا تنفجر كافاً بل همزة وقف خفيفة!", word: "tidak (/ˈtidaʔ/ لا), bapak (/ˈbapaʔ/ أب), enak (/ˈenaʔ/ لذيذ), anak", meaningAr: "لا، أب، لذيذ، طفل" },
        { grapheme: "KH (/x/) & SY (/ʃ/)", ipa: "x / ʃ", approxAr: "خاء وشين في المفردات ذات الأصل العربي!", word: "khusus (خاص), akhir (آخر), syarat (شرط), syukur (شكر)", meaningAr: "خاص، آخر، شرط، شكر" },
      ],
      wrong: { wrong: "إطلاق كاف قوية انفجارية آخر tidak أو anak", right: "/ˈtidaʔ/, /ˈanaʔ/ بإغلاق الحنجرة بهمز غير منطلق", whyAr: "ترك نهاية tidak همزية غير منطلقة هو بصمة المتحدث الأصلي." },
    },
    vowelMatrix: {
      summaryAr: "الفرق غير المرسوم في الخط بين e الصريحة (/e/) وe الشوا (/ə/ — E pepet) والأزواج الصائتية ai/au/oi.",
      items: [
        { grapheme: "e (Pepet /ə/) vs é (Taling /e/)", ipa: "ə / e~ɛ", approxAr: "تكتبان e معاً: شوا سريعة في selamat/benar، وإيه صريحة في sate/meja!", word: "selamat (/səˈlamat/), empat (/əmˈpat/) vs sate (/ˈsate/), enak (/ˈenaʔ/)", meaningAr: "سلام، أربعة vs ساتيه، لذيذ" },
        { grapheme: "True Diphthongs ai / au (آخر الكلمة) vs Hiatus", ipa: "aj~e / aw~o", approxAr: "مدغومان في akhir المقطع vs مقطعين إذا لحقتهما لاحقة", word: "pulau (جزيرة), pantai (شاطئ), kalau (إذا)", meaningAr: "جزيرة، شاطئ، إذا" },
      ],
      wrong: { wrong: "فتح الـ e الأولى في selamat أو belajar إلى /e/", right: "تُنطق شوا سريعة /səˈlamat/, /bəˈladʒar/", whyAr: "التعرف على موضع الشوا يحمي الإيقاع الإندونيسي من الثقل." },
    },
    positionalConsonants: {
      summaryAr: "عدم النفث في p/t/k (Unaspirated)، والياء اللينة والواو، والوقوف على p/t/k بدون إطلاق.",
      items: [
        { grapheme: "Unexploded Final p, t, k", ipa: "p̚ / t̚ / ʔ", approxAr: "حبس النهاية دون إطلاق هواء في terakhir", word: "siap (جاهز), cepat (سريع), tepat (دقيق)", meaningAr: "جاهز، سريع، دقيق" },
      ],
      wrong: { wrong: "نفخ هواء قوي بعد t في cepat أو p في siap", right: "أغلق الشفتين أو طرف اللسان آخر الكلمة بلا نفخة", whyAr: "انعدام النفث النهائي يعطي الإندونيسية استقرارها الإيقاعي." },
    },
    clusters: {
      summaryAr: "التآلف الأنفي في بادئات الأفعال الشهيرة (meN-: meng-, meny-, mem-, men-) والتجمعات الدخيلة.",
      items: [
        { grapheme: "meN- Prefix Assimilation (حذف الحرف الأصلي!)", ipa: "m / n / ɲ / ŋ", approxAr: "عند إضافة meN- يسقط الحرف الأول (k/p/s/t) ويندمج بالأنفي!", word: "meN + tulis → menulis / meN + sapu → menyapu / meN + kirim → mengirim", meaningAr: "يكتب / يكنس / يرسل" },
      ],
      wrong: { wrong: "نطق k أو s في men- أو meng- مثل 'mengkirim'", right: "تختفي k/t/p/s وتنوب عنها الأنفية نفسها: mengirim, menulis, memakai, menyapu!", whyAr: "هذه القاعدة الصوتية-الصرفية أصل تصاريف الأفعال الإندونيسية كلها!" },
    },
    syllablesSilent: {
      summaryAr: "مبدأ المقاطع المتساوية الزمن وغياب الحروف الصامتة عدا H الضعيفة في بعض المواضع بين حركتين.",
      items: [
        { grapheme: "Equal Syllable Timing & Clear H", ipa: "CV.CVC", approxAr: "نطق هادئ متوازن لكل مقطع مع هاء خفيفة آخر rumah/kasih", word: "terima kasih, Indonesia, rumah (/ˈrumah/), tahun (/ˈtahun/)", meaningAr: "شكراً، إندونيسيا، بيت، سنة" },
      ],
      wrong: { wrong: "حذف الهاء من akhir rumah أو kasih ('ruma')", right: "أخرج نفساً هوائياً خفيفاً جداً في آخر kasih وrumah في الفصحى الإندونيسية", whyAr: "نطق h النهائية بوضوح لطيف يحفظ الجرس الفصيح." },
    },
    suffixStress: {
      summaryAr: "النبر الخفيف جداً على المقطع قبل الأخير (ما لم يكن قبل الأخير شواً فينتقل للأخير!)؛ لا تشديد صاخباً!",
      items: [
        { grapheme: "Light Penultimate Stress (Schwa-Avoiding)", ipa: "...ˈσ.σ", approxAr: "خفيف قبل الأخير، وإن احتوى شواً /ə/ يهرب النبر للأخير!", word: "ma-KA-nan, ru-MAH-nya vs se-ko-LAH / be-NAR", meaningAr: "طعام، بيته vs مدرسة / صحيح" },
      ],
      wrong: { wrong: "تشديد كلمة الإندونيسية كاللغة الإنجليزية أو العربية بعنف", right: "اجعل الإندونيسية متساوية النبض مع رفعة لطيفة غير بارزة على قبل الأخير", whyAr: "الإندونيسية تميل للإيقاع المقطعي المسطح المتزن." },
    },
    connectedSpeech: {
      summaryAr: "لغة جاكرتا المحكية (Bahasa Gaul): tidak→nggak، sudah→udah، kalau→kalo، ai→e وau→o!",
      items: [
        { grapheme: "Spoken Monophthongization (-au→-o, -ai→-e)", ipa: "o / e", approxAr: "في الشارع: kalau → kalo، sampai → sampe، tidak → nggak!", word: "kalau (= kalo), sampai (= sampe), pakai (= pake)", meaningAr: "إذا، حتى، يستخدم" },
      ],
      wrong: { wrong: "استخدام nggak وgue وsampe في الرسائل الرسمية أو الخطاب المرموق", right: "احتفظ بالصيغ القياسية tidak/sampai للمكاتب، وافهم kalo/sampe للشارع", whyAr: "فهم الازدواج بين الإندونيسية القياسية (Baku) والمحكية ضروري للتواصل الحقيقي." },
    },
    intonation: {
      summaryAr: "التنغيم المتصاعد في الأسئلة مع kah/apa/tidak وهدوء النغمة في اللطف الإندونيسي.",
      items: [
        { grapheme: "Question Curves & Particle 'ya'/'kan'", ipa: "↗", approxAr: "ختام الجمل بـ ya? أو kan? برفعة ودية لطيفة", word: "Sudah makan? ↗ / Enak, kan? ↗", meaningAr: "هل أكلت؟ / لذيذ، أليس كذلك؟" },
      ],
      wrong: { wrong: "نبرة قاطعة جافة في الأسئلة", right: "ارفع نهاية الجملة بنغمة مشرقة ناعمة تُشعر المخاطب بالود", whyAr: "اللين في النبرة الصوتية جزء عميق من آداب إندونيسيا." },
    },
    exceptionsLoanwords: {
      summaryAr: "تأقلم الكلمات العربية والسنسكريتية والهولندية (kantor, gratis, waktu, syarat) بأحرف قياسية.",
      items: [
        { grapheme: "Arabic & Dutch Loan Adaptation", ipa: "f~p / x / z", approxAr: "حفظ التهجئة الرسمية الحديثة في الكلمات المستعارة", word: "kabar (خبر), waktu (وقت), kantor (مكتب), maaf (معذرة/عفواً — بمقطعين)", meaningAr: "خبر، وقت، مكتب، عذراً" },
      ],
      wrong: { wrong: "نطق maaf كمقطع واحد قصير", right: "/ma.ʔaf/ بمقطعين واضحين مفصولين بهمزة لطيفة بين الألفين", whyAr: "أكثر الكلمات العربية تداولاً مثل maaf وsaat (لحظة) تُقرأ بمقطعين." },
    },
  },

  ms: {
    lang: "ms",
    nameAr: "الملايوية",
    nativeName: "Bahasa Melayu",
    scriptNameAr: "الأبجدية الملايوية (Rumi)",
    alphabetPart1: {
      summaryAr: "نظام الحروف الملايوي المشترك مع الإندونيسية مع تميز الصوائت النهائية (الفارق الماليزي!).",
      items: [
        { grapheme: "C (/tʃ/), J (/dʒ/), NY (/ɲ/), NG (/ŋ/)", ipa: "tʃ / dʒ / ɲ / ŋ", approxAr: "تطابق تام في السواكن الأساسية مع الإندونيسية", word: "cinta, jalan, nyawa (روح), bunga (زهرة)", meaningAr: "حب، طريق، روح، زهرة" },
        { grapheme: "KH, SY, Z, F (في المفردات العربية-الماليزية)", ipa: "x / ʃ / z / f", approxAr: "تظهر بكثرة في مفردات الحياة الماليزية اليومية", word: "khabar, syukur, zaman, faham (يفهم)", meaningAr: "خبر، شكر، زمن، يفهم" },
      ],
      wrong: { wrong: "نطق khabar بـ كاف كما قد يفعل البعض", right: "النطق المعياري الماليزي يحتفظ بصوت الخاء والشين والفاء واضحة في khabar, syukur, faham", whyAr: "الثقافة الماليزية تحافظ على مخارج الحروف العربية المقتبسة بدقة ملموسة." },
    },
    alphabetPart2: {
      summaryAr: "أهم فارق صوتي بين الملايوية الماليزية والإندونيسية: نطق حرف A الأخير شوا /ə/ وخصائص R وK.",
      items: [
        { grapheme: "Baku /a/ vs Johor-Riau Spoken Final -a → /ə/", ipa: "a → ə", approxAr: "في اللغة الشفهية الماليزية القياسية، تنقلب الـ A آخر الكلمة إلى شوا خفيفة /ə/!", word: "saya (/ˈsa.jə/ أنا), apa (/ˈa.pə/ ماذا), nama (/ˈna.mə/ اسم), kita (/ˈki.tə/)", meaningAr: "أنا، ماذا، اسم، نحن" },
        { grapheme: "Silent Final R in Johor-Riau Speech", ipa: "∅~ʁ", approxAr: "الـ R في آخر الكلمة غالباً تسقط أو تلين بعد الحركة: besar→besa, keluar→kelua!", word: "besar (/bəˈsaː/), tidur (/tiˈdoː/), air (/aˈjeː/)", meaningAr: "كبير، ينام، ماء" },
      ],
      wrong: { wrong: "نطق apa وsaya آخرها /a/ مفتوحة حادة في محاكاة المحادثة الماليزية اليومية", right: "في كوالالمبور وجوهور تُسمع saya وapa بشوا لطيفة آخرها (/sajə/, /apə/)؛ بينما في نشرات الأخبار الرسمية والشرق (صباح) تُنطق /a/!", whyAr: "معرفة الفرق بين نطق 'جوهر-رياو' ونطق 'باكو' الإذاعي هو سر فهم الماليزيين!" },
    },
    vowelMatrix: {
      summaryAr: "تخفيض I وU في المقطع المغلق الأخير نحو /e/ و/o/ في ماليزيا (مثل: batik→bateʔ، tidur→tido).",
      items: [
        { grapheme: "Closed Final Syllable Lowering (-ik→-eʔ, -uk→-oʔ, -ur→-o)", ipa: "eʔ / oʔ", approxAr: "تنفتح الكسرة إلى إيه والضمة إلى أو في نهاية الكلمة المغلقة!", word: "balik (/baleʔ/ يرجع), duduk (/dudoʔ/ يجلس), telur (/təlo/ بيض)", meaningAr: "يرجع، يجلس، بيض" },
      ],
      wrong: { wrong: "نطق tidur بـ أوو ضيقة مشدودة وراء واضحة", right: "النطق الماليزي الطبيعي لـ tidur هو /ti.do/ ولـ duduk هو /du.doʔ/", whyAr: "هذه القاعدة تضفي الجرس الماليزي الأصيل مباشرة." },
    },
    positionalConsonants: {
      summaryAr: "وقفة الحنجرة النهائية على K (/ʔ/)، وعدم إطلاق P وT آخر الكلمة.",
      items: [
        { grapheme: "Glottal Stop Final K", ipa: "ʔ", approxAr: "انغلاق حنجري سريع غير منطوق للـ K الأخيرة", word: "tidak (/ˈtidaʔ/), budak (طفل), kakak (أخت كبرى)", meaningAr: "لا، طفل، أخت كبرى" },
      ],
      wrong: { wrong: "تفجير الكاف في tidak أو nak", right: "أغلق الصوت في الحنجرة: /naʔ/, /tidaʔ/", whyAr: "كل صيغ الكلام مثل tak (/taʔ/ لا) وnak (/naʔ/ أريد) تختم بالهمز الموقوف." },
    },
    clusters: {
      summaryAr: "أحكام تصريف الإدغام الأنفي (meN-: mem, men, meng, meny) وحماية الجذر.",
      items: [
        { grapheme: "meN- & peN- Nasal Substitutions", ipa: "m / n / ɲ / ŋ", approxAr: "استبدال p→m، t→n، s→ny، k→ng عند التصريف", word: "membantu (p→m لا تحذف لأنها b), menulis (t سقطت), menyapu (s سقطت), mengambil (k سقطت)", meaningAr: "يساعد، يكتب، يكنس، يأخذ" },
      ],
      wrong: { wrong: "حذف b أو d أو g أو j بعد meN-", right: "المجهورات b/d/g/j تبقى، فقط المهموسات p/t/k/s هي التي تسقط عند التآلف الأنفي!", whyAr: "قانون الإبقاء للمجهور vs الحذف للمهموس قانون صرفي-لفظي دقيق 100%." },
    },
    syllablesSilent: {
      summaryAr: "نطق المقطع المزدوج في التضعيف الملايوي (Kata Ganda: buku-buku, jalan-jalan) بإيقاع متكافئ.",
      items: [
        { grapheme: "Reduplication Rhythm", ipa: "ˈXX-ˈXX", approxAr: "تكرار الكلمة يضاعف الإيقاع بنغمة واضحة لكل شق", word: "jalan-jalan (تنزه), sama-sama (عفواً), pagi-pagi", meaningAr: "تنزه، عفواً، باكراً جداً" },
      ],
      wrong: { wrong: "دمج شقي التكرار بإسقاط أول حرف من الثاني", right: "حافظ على وضوح الكلمتين المترابطتين بالشرطة", whyAr: "الملايوية تعتمد على التضعيف الكلي في الجمع والتصغير والتخفيف." },
    },
    suffixStress: {
      summaryAr: "المرونة اللحنية وغياب النبر الثقيل، مع انتقال التركيز عند إضافة اللاحقتين -kan و-i والضمائر -nya.",
      items: [
        { grapheme: "Soft Penultimate Flow", ipa: "...ˈσ.σ", approxAr: "إيقاع ناعم لطيف مع لاحقة الملكية -nya/-ku/-mu", word: "ru-MAH-nya, ma-KA-nan, ke-ba-ha-gi-A-an", meaningAr: "بيته، طعام، سعادة" },
      ],
      wrong: { wrong: "نبر قاسٍ يهشم المقاطع الأخرى", right: "وزع الجهد الصوتي باعتدال عبر المقاطع الملايوية", whyAr: "الملايوية تشتهر بلطف إيقاعها وسلاستها السماعية." },
    },
    connectedSpeech: {
      summaryAr: "الاختزالات الماليزية اليومية (Bahasa Pasar): tak (tidak), nak (hendak), dah (sudah), ni (ini), tu (itu).",
      items: [
        { grapheme: "Malaysian Daily Particles & Contractions", ipa: "taʔ / naʔ / dah / lah", approxAr: "تختصر الكلمات اليومية إلى مقطع واحد وتختم بـ lah وke وje", word: "Tak nak lah! / Dah makan ke belum? / Boleh je!", meaningAr: "لا أريد حقاً! / هل أكلت أم بعد؟ / يمكن ببساطة!" },
      ],
      wrong: { wrong: "فهم tak وnak كألفاظ غريبة عن Grammar الكتب", right: "هي التبسيط الشفهي القياسي لـ tidak وhendak في ماليزيا وسنغافورة وبروناي", whyAr: "كلمات dah/tak/nak/ni/tu تصنع نصف الكلام اليومي في ماليزيا." },
    },
    intonation: {
      summaryAr: "أدوات الخاتمة العاطفية (lah, kah→ke, pun, je) وتنغيم اللطف الماليزي.",
      items: [
        { grapheme: "Malaysian Discourse Particles", ipa: "lah / ke ↗ / kan ↗", approxAr: "نبرة lah تتغير بين الاستلطاف (مبسوطة/منخفضة) والاستغراب؛ وke تصنع السؤال", word: "Datang lah! (تفضل بالمجيء!) / Betul ke? ↗ (أحقاً؟) / Jom lah!", meaningAr: "تفضل! / أحقاً؟ / هيا بنا!" },
      ],
      wrong: { wrong: "جعل نبرة lah قاطعة غليظة دائماً", right: "مددها برقة ومودة لإظهار القرب، واقتصد منها في الخطاب الرسمي", whyAr: "استعمال lah في غير موضعه الرسمي خطأ أسلوبي، وفي الدردشة ضرورة ودية." },
    },
    exceptionsLoanwords: {
      summaryAr: "تمييز اللفظ العربي المحفوظ (Doa, Maaf, Ilmu, Solat, Masjid) عن التكييف الملايوي.",
      items: [
        { grapheme: "Arabic Vocabulary in Malay", ipa: "ʔ / x / ʃ", approxAr: "كلمات عربية كثيرة متداولة يومياً بصوتها القريب ونبرتها الملايوية", word: "masjid, solat, ilmu, doa (/doˈa/), rezeki (/rəzəki/)", meaningAr: "مسجد، صلاة، علم، دعاء، رزق" },
      ],
      wrong: { wrong: "قراءة doa بمقطع واحد أو إسقاط قاف rezeki", right: "تحفظ قراءة doa بمقطعين (/do.ʔa/) وrezeki بثلاثة مقاطع (/rə.zə.ki/)!", whyAr: "تفكيك تجمعات العربية الوسطى بشوا (مثل r-z-q ← re-ze-ki وs-b-r ← sa-bar) قانون ملايوي مطرد." },
    },
  },

  vi: {
    lang: "vi",
    nameAr: "الفيتنامية",
    nativeName: "Tiếng Việt",
    scriptNameAr: "الأبجدية الفيتنامية (Chữ Quốc Ngữ)",
    alphabetPart1: {
      summaryAr: "حروف البداية المدهشة في الفيتنامية: Đ (/ɗ/ دال مشفوطة!) مقابل D (/z/ بالشمال أو /j/ بالجنوب!)، وGi، وR، وPh، وTh.",
      items: [
        { grapheme: "Đ (/ɗ/) vs D (/z~j/) & GI (/z~j/)", ipa: "ɗ / z~j", approxAr: "D بشرطة (Đ) هي الدال؛ أما D بدون شرطة وGI فتُنطقان زاي (في هانوي) أو ياء (في سايغون)!", word: "đi (/ɗi/ يذهب), đọc (يقرأ) vs da (جلد), gia đình (عائلة)", meaningAr: "يذهب، يقرأ vs جلد، عائلة" },
        { grapheme: "Ph (/f/), Th (/tʰ/), Kh (/x/), Nh (/ɲ/), Ng (/ŋ/)", ipa: "f / tʰ / x / ɲ / ŋ", approxAr: "Th تاء منفوسة بقوة (ليست ثاء!)؛ Kh خاء؛ Ng أنفية حتى في أول الكلمة!", word: "phở, thích (يحب — بتاء منفوسة!), không (لا), ngon (لذيذ)", meaningAr: "فو، يحب، لا، لذيذ" },
      ],
      wrong: { wrong: "نطق Th كـ ث الإنجليزية أو D بدون شرطة كدال في đi/da أو Ph كـ p+h", right: "Đ = د، D/Gi = ز (شمال) أو ي (جنوب)، Th = تـ بنفخ هواء، Ph = ف!", whyAr: "هذه الفروق الخمسة تحل 90% من صعوبة قراءة الأبجدية الفيتنامية." },
    },
    alphabetPart2: {
      summaryAr: "الصوائت الـ 12 في الفيتنامية والفرق الفاصل بين ă/â، ê/e، ô/o/ơ، وư المبتسمة!",
      items: [
        { grapheme: "Ơ (/əː/) & Ư (/ɨ/) — Unrounded Back Vowels", ipa: "əː / ɨ", approxAr: "لا تزمّ الشفتين أبداً في ơ وư! افتحهما واسترخِ", word: "phở (/fəː˧˩˧/), cảm ơn (شكراً), nước (/nɨək/ ماء), sữa (حليب)", meaningAr: "فو، شكراً، ماء، حليب" },
        { grapheme: "A vs Ă (قصيرة) vs Â (مركزية)", ipa: "aː / ă / ə", approxAr: "ا مفتوحة؛ ă قصيرة جداً； â شوا مركزية خاطفة", word: "ba (ثلاثة), ăn (يأكل), bận (مشغول)", meaningAr: "ثلاثة، يأكل، مشغول" },
      ],
      wrong: { wrong: "تدوير الشفتين في ơ أو ư (مثل 'cảm ôn' أو 'nuoc')", right: "افرد الشفتين تماماً عند نطق phở وcảm ơn وnước!", whyAr: "انفراج الشفتين يفصل تماماً بين ô (/o/) وơ (/əː/)، وبين u (/u/) وư (/ɨ/)." },
    },
    vowelMatrix: {
      summaryAr: "النغمات الست في الفيتنامية الشمالية (Thanh điệu): مستوية، هابطة، صاعدة، متقطعة، مكسورة، وثقيلة!",
      items: [
        { grapheme: "The 6 Northern Tones (ma, mà, má, mả, mã, mạ)", ipa: "33 / 21 / 35 / 313 / 3ˀ5 / 21ˀ", approxAr: "النغمة المكسورة بالهمزة الحنجرية في ã (Ngã) وạ (Nặng) هي سر دقة المعنى!", word: "ma (شبح) / mà (لكن) / má (أم) / mả (قبر) / mã (حصان/رمز) / mạ (شتلة)", meaningAr: "شبح / لكن / أم / قبر / حصان / شتلة" },
      ],
      wrong: { wrong: "الخلط بين النغمة الخامسة السائلة (Hỏi: ả) والسادسة المنقطعة همزياً (Ngã: ã)", right: "في الشمال، Ngã (ã) تتضمن انقطاعة حنجرية مفاجئة في وسط الحركة ثم صعوداً حاداً!", whyAr: "حتى لو أتقنت كل السواكن، خطأ النغمة في الفيتنامية يغير الكلمة بالكامل." },
    },
    positionalConsonants: {
      summaryAr: "حرف G/Ng/C يكتب Gh/Ngh/K قبل e, ê, i وقاعدة السواكن الثمانية المسموحة آخر المقطع (غير المنفجرة!).",
      items: [
        { grapheme: "c/k, g/gh, ng/ngh Spelling Pairs", ipa: "k / ɣ / ŋ", approxAr: "نفس الصوت تماماً؛ تضاف h قبل i/e/ê لحماية الصوت الصلب!", word: "ghế (كرسي), nghe (يسمع), nghỉ (يستريح), kính", meaningAr: "كرسي، يسمع، يستريح، نظارة" },
        { grapheme: "Final Unreleased Stops (-p, -t, -c, -ch)", ipa: "p̚ / t̚ / k̚", approxAr: "السواكن الموقوفة آخر الكلمة مكتومة بلا نفس، ولا تأخذ سوى نغمة صاعدة (´) أو ثقيلة (.)", word: "đẹp (جميل), tốt (جيد), học (يدرس), thích", meaningAr: "جميل، جيد، يدرس، يحب" },
      ],
      wrong: { wrong: "نفخ هواء آخر đẹp أو tốt أو học ('توت-ها!')", right: "أطبق الشفتين أو اللسان في الآخر واحبس الصوت فوراً!", whyAr: "انظر للقاعدة المدهشة: أي كلمة تنتهي بـ p, t, c, ch لا تحمل إلا نغمة Sắc (´) أو Nặng (.) فقط!" },
    },
    clusters: {
      summaryAr: "انتفاخ الشفتين بنهاية الكلمات (Ch/Nh → /c, ɲ/ ثم p/k بعد o/u/ô تنفخ الشفتين عند الإغلاق مثل học/công!).",
      items: [
        { grapheme: "Labial-Velar Co-articulation (-oc, -ôc, -uc, -ong, -ông, -ung)", ipa: "k͡p̚ / ŋ͡m", approxAr: "عندما يسبق c/ng أحد صوائت الضم (o, ô, u) تغلق شفتيك معاً في الختام!", word: "học (/hawk͡p̚/ يدرس), không (/xowŋ͡m/ لا), đúng (صحيح)", meaningAr: "يدرس، لا، صحيح" },
      ],
      wrong: { wrong: "نسيان إغلاق الشفتين اللطيف آخر không أو học في الفيتنامية", right: "اسمح لشفتيك بالانطباق الخفيف مع الآخر في học/ông/không — هذا ما يفسر سماعها أحياناً كأنها تنتهي بـ 'م'!", whyAr: "هذه الظاهرة التلفظية الفريدة سر النطق الفيتنامي المتقن." },
    },
    syllablesSilent: {
      summaryAr: "بنية المقطع الأحادي الصارمة (1-Syllable-Morpheme) وتسهيل المركبات الصوتية قيد الوصل.",
      items: [
        { grapheme: "Monosyllabic Morpheme Clarity (Q + u = kw)", ipa: "kw / ŋw", approxAr: "لا تجمعات ساكنة معقدة: كل مسافة تفصل مقطعاً واحداً مستقلاً", word: "quê (الريف), quốc (دولة), nguyễn (/ŋwiən/), hoàng", meaningAr: "الريف، دولة، نغوين، أصفر/إمبراطور" },
      ],
      wrong: { wrong: "دمج كلمتين متتاليتين حتى تنطمس نغمتهما", right: "حافظ على استقلال كل مقطع ونغمته حتى في الكلام السريع", whyAr: "كل مقطع يحمل معناه النغمي المستقل." },
    },
    suffixStress: {
      summaryAr: "لا نبر معجمي يحرك النغمات، بل تركيز على الكلمة الثانية في المركبات التوصيفية والتشديد المزدوج (Từ láy).",
      items: [
        { grapheme: "Reduplicatives Rhythm (Từ láy)", ipa: "ˈ...", approxAr: "التركيز التوكيدي في التكرار الإبداعي يبرز المقطع الحامل للمعنى", word: "đo đỏ (مائل للحمرة), vui vui (مرح قليلاً), từ từ (رويداً رويداً)", meaningAr: "محمر، مرح، رويداً" },
      ],
      wrong: { wrong: "تغيير نغمة أحد الشقين في الـ từ láy عمداً", right: "تحافظ الكلمات المتكررة على نغمتها المرسومة بالضبط (مثل đo đỏ لها قواعد تناوب سابقة مرسومة)", whyAr: "التناوب النغمي المرسوم في từ láy مظهر جمالي شعري يومي." },
    },
    connectedSpeech: {
      summaryAr: "الفروق اللهجية اليومية بين الشمال (هانوي: القياسية التعليمية) والجنوب (سايغون: d/gi/v=/j/, نهايات t/c تندمج!).",
      items: [
        { grapheme: "Hanoi vs Saigon Systematic Correspondences", ipa: "z~j / ˧˩˧", approxAr: "الشمال يميز بدقة بين s/x, ch/tr, r/d/gi، والجنوب يدمج النغمة ~ و؟!", word: "xin chào / rất vui (هانوي /z/ vs سايغون /ʐ~j/)", meaningAr: "مرحباً / سعيد جداً" },
      ],
      wrong: { wrong: "الخلط العشوائي بين نطق سايغون وهانوي في نفس الجملة", right: "ابدأ باتقان معيار هانوي في النغمات الست ثم تعرّف على لهجة سايغون للاستماع", whyAr: "إدراك الفارق بين اللكنتين يجعلك تفهم جميع الفيتناميين في كل أنحاء البلاد." },
    },
    intonation: {
      summaryAr: "استخدام جزيئات ختام الجملة العاطفية (nhé, nha, à, ạ, chứ, đấy) لتحقيق اللطف والتساؤل دون تدمير النغمات!",
      items: [
        { grapheme: "Final Particles Carrying Mood Over Tones", ipa: "ạ / nhé / à?", approxAr: "بدل رفع نهاية الجملة فقط، تضيف الفيتنامية أداة ناعمة في الآخر!", word: "Vâng ạ. (نعم باحترام) / Thế à? (أحقاً؟) / Đi nhé! (هيا نذهب!)", meaningAr: "نعم / أحقاً؟ / هيا بنا!" },
      ],
      wrong: { wrong: "رفع الطبقة بشدة على الفعل في نهاية سؤال نعم/لا", right: "أضف ...không? أو ...à? أو ...phải không? في الآخر واحفظ نغمة الفعل نفسها!", whyAr: "الأدوات الختامية في الفيتنامية تحمي النغمات المعجمية من التشوه التنغيمي." },
    },
    exceptionsLoanwords: {
      summaryAr: "الحروف المستحدثة أو الكلمات الفرنسية المؤقلمة بمقاطع فيتنامية (cà phê, xà phòng, ga, sô cô la).",
      items: [
        { grapheme: "Gallicized Vietnamese Phonetic Loans", ipa: "kaː feː / sɔ kɔ laː", approxAr: "تحول الكلمات الفرنسية إلى مقاطع أحادية بنغماتها الفيتنامية!", word: "cà phê (قهوة — café), ga (محطة — gare), bơ (زبدة — beurre), ô tô (سيارة)", meaningAr: "قهوة، محطة، زبدة، سيارة" },
      ],
      wrong: { wrong: "نطق cà phê بالـ /p/ في phê أو ga بالفرنسية بدون نغمات", right: "phê = /fe˧˧/ بالفاء التامة مع النغمة المستوية!", whyAr: "تكييف الكلمات الفرنسية لصوتيات الفيتنامية يسهل مفردات المطاعم والحياة اليومية." },
    },
  },

  th: {
    lang: "th",
    nameAr: "التايلاندية",
    nativeName: "ไทย",
    scriptNameAr: "الأبجدية التايلاندية (44 ساكناً + 32 حركة بدون مسافات!)",
    alphabetPart1: {
      summaryAr: "تقسيم السواكن التايلاندية الذكي إلى 3 طبقات نغمية (عالية، متوسطة، منخفضة) وبدايات الـ ก, จ, ด, ต, บ, ป, อ!",
      items: [
        { grapheme: "طبقة الوسط (9 حروف ذهبية: ก จ ด ต ฎ ฏ บ ป อ)", ipa: "k / tɕ / d / t / b / p / ʔ", approxAr: "السواكن التسعة الوسطى غير المنفوسة هي أبسط قاعدة نغمية لأنها تنطق جميع النغمات الخمس!", word: "ไก่ (دجاجة), จาน (طبق), ดี (جيد), ปลา (سمكة), อ่าน (يقرأ)", meaningAr: "دجاجة، طبق، جيد، سمكة، يقرأ" },
        { grapheme: "الطبقة العالية (ข ฉ ถ ผ ฝ ศ ษ ส ห) مقابل المنخفضة (ค ช ท พ ฟ ซ ฮ...)", ipa: "kʰ / tɕʰ / tʰ / pʰ / f / s / h", approxAr: "المتماثلة صوتياً لكنها تختلف في الطبقة النغمية التي تولّد النغمات الصاعدة والهابطة!", word: "ข้าว (أرز — نغمة هابطة), ไฟ (نار — مستوية), สวย (جميل — صاعدة!)", meaningAr: "أرز، نار، جميل" },
      ],
      wrong: { wrong: "محاولة حفظ 44 ساكناً بدون معرفة تصنيفها الثلاثي (กลาง/สูง/ต่ำ)", right: "حفظ طبقة الحرف (عالي/وسط/منخفض) يخبرك فوراً بالنغمة التايلاندية دون تخمين!", whyAr: "الخط التايلاندي مصمم عبقرياً لتمثيل النغمة عبر طبقة الساكن الأول!" },
    },
    alphabetPart2: {
      summaryAr: "الفصل التام بين القوة غير المنفوسة (ก, ป, ต) والمنفوسة (ค, พ, ท)، والراء الراقية (ร) مقابل اللام (ล).",
      items: [
        { grapheme: "Unaspirated ก/ป/ต vs Aspirated ค/พ/ท", ipa: "k~kʰ / p~pʰ / t~tʰ", approxAr: "فرق نفث الهواء يغير المعنى: ป่า (غابة) vs ผ้า (قماش)!", word: "ป้า (عمة) / พ่อ (أب) — ตา (عين) / ทา (يدهن)", meaningAr: "عمة / أب — عين / يدهن" },
      ],
      wrong: { wrong: "نطق ป في ปลา أو ป้า مثل پـ منفوسة إنجليزية", right: "ป وต وก التايلاندية غير منفوسة إطلاقاً كالفرنسية واليابانية!", whyAr: "ضع ورقة أمام الفم: لا تتحرك مع ป/ต/ก، وتطير مع พ/ท/ค!" },
    },
    vowelMatrix: {
      summaryAr: "النظام التايلاندي الغني بالصوائت المركبة والممدودة، وتوضع حول الساكن (يميناً، يساراً، فوقاً، وتحتاً!)، والنغمات الخمس.",
      items: [
        { grapheme: "Left/Wrap-Around Vowels (เ- โ- ไ- เ-า เ-ีย เ-ือ)", ipa: "eː / oː / aj / aw / ia / ɯa", approxAr: "حركات تُكتب قبل الساكن لكن تُلفظ بعده! وتفرق الطويل عن القصير", word: "ไทย (تايلاند), โต๊ะ (طاولة), เรียน (يدرس), เมือง (مدينة)", meaningAr: "تايلاند، طاولة، يدرس، مدينة" },
        { grapheme: "The 5 Tones (สามัญ, เอก, โท, ตรี, จัตวา)", ipa: "33 / 21 / 41 / 45 / 214", approxAr: "مستوية / منخفضة / هابطة / عالية / صاعدة", word: "มา (يأتي) / ม้า (حصان) / หมา (كلب) — ใกล้ (قريب) vs ไกล (بعيد)", meaningAr: "يأتي / حصان / كلب — قريب vs بعيد" },
      ],
      wrong: { wrong: "قراءة ไ/เ كحرف يسبق الساكن نطقاً", right: "انطق الساكن الأول دائماً ثم الصائت المكتوب على يساره: ไ-ท = /tʰaj/!", whyAr: "الترتيب البصري للحركات التايلاندية حول الحرف يتطلب التدريب المبكر عليه." },
    },
    positionalConsonants: {
      summaryAr: "نهايات المقاطع الساكنة في التايلاندية (แม่สะกด 8 مجموعات فقط!) — تلاشي الأصوات المتنوعة إلى 6 مخارج نهائية مسدودة!",
      items: [
        { grapheme: "Final Stop Collapse (k, t, p Unreleased + ng, n, m)", ipa: "k̚ / t̚ / p̚ / ŋ / n / m", approxAr: "في الآخر: ร/ล/ญ/ณ/น تساوي N! وจ/ช/ซ/ศ/ษ/ส/ด/ต كلها تساوي T مكتومة!", word: "อาหาร (/ʔaːˈhaːn/ طعام — ر تصبح نون!), สวัสดี (/saˈwat.diː/ س تصبح ت!)", meaningAr: "طعام، مرحباً" },
      ],
      wrong: { wrong: "نطق ر آخر อาหาร أو ل آخر ผลไม้ أو س آخر สวัสดี!", right: "في نهاية المقطع التايلاندي: ร/ล = /n/! وส/ช/จ/ท = /t̚/! وب/พ/ฟ = /p̚/! لذلك السوَتْدي بالـ t واهان بالنون!", whyAr: "هذه القاعدة هي أعظم اكتشاف عند تعلم القراءة التايلاندية!" },
    },
    clusters: {
      summaryAr: "التقاء السواكن (ควบกล้ำ: กร, คร, ปร, ปล, ตร, พร) الحقيقي مقابل الكاذب (ทร = /s/ والصامت ร!).",
      items: [
        { grapheme: "True vs False Clusters (ทร = /s/ & อักษรนำ)", ipa: "kr / pl / s", approxAr: "تجمعات مثل ปร/กล تقرأ معاً؛ لكن ทร تُنطق سيناً /s/ وتَسقُط र في ศรี/จริง!", word: "ครับ (/kʰráp/ — ر تسقط بالشارع), ปลา (/plaː/), ทราย (/saːj/ رمل), จริง (/tɕiŋ/ حقاً!)", meaningAr: "حاضر، سمكة، رمل، حقاً" },
      ],
      wrong: { wrong: "نطق راء واضحة في จริง (جـ-رينغ) أو ทร في ทราบ ('تراب')", right: "จริง = /tɕiŋ/ بدون R، وทราบ (يعلم باحترام) = /saːp/ بالسين!", whyAr: "التفريق بين التجمع الحقيقي والمزيّف هو سر القراءة السليمة." },
    },
    syllablesSilent: {
      summaryAr: "علامة الإماتة الصامتة الكاران (การันต์ — ์) والساكن الصامت ร/ห الموجه للنغمة (ห นำ)!",
      items: [
        { grapheme: "Karan (์) Silent Marker", ipa: "∅", approxAr: "الحرف الحامل لعلامة ์ فوقه (وأحياناً ما قبله) صامت تماماً كلياً!", word: "คอมพิวเตอร์ (تير صامتة), เบียร์ (ر صامتة), ศูนย์ (/suːn/ صفر)", meaningAr: "حاسوب، جعة، صفر" },
        { grapheme: "Silent Leading ห (ห นำ: หม, หน, หล, หว, หย)", ipa: "Tone-only", approxAr: "الهاء قبل السواكن المنخفضة الصوت لا تُنطق بل ترفعها نغمياً كالطبقة العالية!", word: "หมา (/mǎː/ كلب), หนาว (/nǎːw/ بارد), หวาน (/wǎːn/ حلو)", meaningAr: "كلب، بارد، حلو" },
      ],
      wrong: { wrong: "نطق هاء أول حـما (หมา) أو نطق الحرف تحت ์ في ฟิล์ม", right: "ห قبل م/ن/ل/و/ي صامتة وتحوّل الكلمة للنغمة الصاعدة؛ والكاران ์ يمحو نطق الحرف!", whyAr: "أغلب كلمات اللغة التايلاندية اليومية تستخدم ห นำ لصناعة النغمات!" },
    },
    suffixStress: {
      summaryAr: "النبر الأخير الخاطف للمقاطع في المركبات التايلاندية، وتخفيض الحركات في المقطع غير المنبور الأول.",
      items: [
        { grapheme: "Final Syllable Stress & First-Syllable Shortening", ipa: "...ˈσ", approxAr: "تُمط النغمة في المقطع الأخير من الكلمة/العبارة، وتُخفف الصوائت الأولى", word: "ประเทศไทย (/pratʰeːt tʰaj/), สบายดี (/saˈbaːj diː/), อาหาร", meaningAr: "تايلاند، بخير، طعام" },
      ],
      wrong: { wrong: "نبر المقطع الأول في สวัสดี أو สบาย بعنف كما بالإنجليزية", right: "خفف أولاً وشدّد وأطل المقطع الأخير: sa-baaj-DEE، sa-wat-DEE", whyAr: "النبر التايلاندي يميل لآخر الكلمة، وهذا عكس السواحيلية أو التشيكية." },
    },
    connectedSpeech: {
      summaryAr: "تبسيط المحادثة التايلاندية: إسقاط ร وล في ครับ→คับ وเปล่า→ป่าว، وتقصير นะ-ครับ→นะครับ.",
      items: [
        { grapheme: "Casual Bangkok Speech Drops (ร/ล Drop)", ipa: "kʰáp / pàːw", approxAr: "في بانكوك تسقط الـ R من ครับ (/kʰráp/ → /kʰáp/) وครึ่ง", word: "ครับ → คับ / อร่อย → อ่อย (أو ر خفيفة) / หรือเปล่า → ป่าว", meaningAr: "نعم للرجل / لذيذ / أم لا" },
      ],
      wrong: { wrong: "استخدام قراءة إذاعية مدحرجة بـ /r/ عنيفة في ครับ طول الدردشة", right: "تدرب على فهم الكلمتين: ครับ المعياري بالراء الخفيفة وคับ السريع في الشارع", whyAr: "سماع هذه التحولات يجعل المسلسلات والحوار التايلاندي مألوفاً جداً." },
    },
    intonation: {
      summaryAr: "الأحرف النغمية الختامية للود والسؤال (ไหม، เหรอ، นะ، สิ، เลย) التي تحكم اللباقة بدون تغيير نغمة الجذر!",
      items: [
        { grapheme: "Mood Endings Over Lexical Tones", ipa: "máj / rə̌ː / ná", approxAr: "كلمات قصيرة حاسمة تحمل الأدب والحنان والسؤال والتأكيد", word: "ดีไหมครับ? (أجيدٌ هو؟) — จริงเหรอ? (أحقاً؟) — ไปด้วยกันนะ (لنذهب معاً)", meaningAr: "أجيدٌ هو؟ — أحقاً؟ — لنذهب معاً" },
      ],
      wrong: { wrong: "تغيير نغمة كلمة ดี (جيد) لصنع سؤال", right: "اترك ดี بنغمتها المستوية وألحق ไหม (عالية) لصنع السؤال!", whyAr: "الجسيمات الختامية هي روح الذوق والأدب في تايلاند." },
    },
    exceptionsLoanwords: {
      summaryAr: "القراءات السنسكريتية-البالية المركبة (เช่น รร = an/a! وฤ = ri/ru) وتكييف الكلمات الإنجليزية بنغمات ثابتة.",
      items: [
        { grapheme: "Double R (รร = /an/ or /a/) & ฤ", ipa: "an / a / rɯ", approxAr: "راء مزدوجة في الكلمات الرسمية تقرأ أَنْ أو فتحة!", word: "ธรรมดา (/tʰammaˈdaː/ عادي), สวรรค์ (/saˈwǎn/ جنة), อังกฤษ (/ʔaŋˈkrìt/ إنجليزي)", meaningAr: "عادي، جنة، إنجليزي" },
      ],
      wrong: { wrong: "قراءة ธรรม كـ 'ثار-ما' أو อังกฤษ بالسين", right: "รร وسط الكلمة = فتحة+م/ن: ธรรม = /tʰam/، والساقط تحت ษ نهاية อังกฤษ = /t̚/!", whyAr: "قوانين قراءة الكلمات البالية-السنسكريتية في التايلاندية ممتعة ومنظمة." },
    },
  },

  tl: {
    lang: "tl",
    nameAr: "التاغالوغية",
    nativeName: "Tagalog",
    scriptNameAr: "الأبجدية الفلبينية (28 حرفاً — الأبجدية والتقاليد الأصلية)",
    alphabetPart1: {
      summaryAr: "القاعدة الصوتية النقية في التاغالوغية: حروف بلا نفث، الصوائت الخمسة، والأهمية الجوهرية للـ NG (/ŋ/) أول الكلمة!",
      items: [
        { grapheme: "Initial & Medial NG (/ŋ/) + C/G = /ɡ/", ipa: "ŋ / ɡ", approxAr: "تبدأ كلمات أساسية بـ ng (/ŋ/) بمفرده كأنه ساكن عادي! وG جيم قاهرية دائماً", word: "ngayon (/ŋaˈjon/ الآن), ngipin (/ˈŋipin/ سن), maganda (/maˈɡanda/ جميل)", meaningAr: "الآن، سن، جميل" },
        { grapheme: "Unaspirated P, T, K", ipa: "p / t / k", approxAr: "خالية تماماً من نفث الهواء القوي كالإسبانية", word: "tubig (ماء), bahay (بيت), kain (أكل), puso (قلب)", meaningAr: "ماء، بيت، أكل، قلب" },
      ],
      wrong: { wrong: "إدخال غين أو همزة قبل ng في ngayon أو ngiti ('إن-غايون')", right: "ابدأ مباشرة بصوت الخيشوم /ŋ/ ثم انتقل للصائت: /ŋaˈjon/, /ŋiˈtiʔ/", whyAr: "كلمات مثل ng (الـ/بـ), mga (/maˈŋa/), ngayon, ngunit تستدعي إتقان NG الابتدائية!" },
    },
    alphabetPart2: {
      summaryAr: "الرموز الإضافية في الفلبينية (Ñ, Ng, وC, F, J, Q, V, X, Z للدخيل) وقراءة 'mga' = /maˈŋa/.",
      items: [
        { grapheme: "Special Abbreviations: mga = /maˈŋa/ & ng = /naŋ/", ipa: "maˈŋa / naŋ", approxAr: "أشهر كلمتين في التاغالوغية لا يُكتبان كما يُنطقان صوتياً!", word: "mga kaibigan (/maˈŋa/ أصدقاء), bahay ng bata (/naŋ/)", meaningAr: "أصدقاء، بيت الطفل" },
      ],
      wrong: { wrong: "تهجئة mga حرفاً بحرف مثل 'م-غ-ا'", right: "دائماً وأبداً: mga = /maˈŋa/ (أداة الجمع) وng = /naŋ/ (الرابط)!", whyAr: "ستظهر هاتان الكلمتان في كل جملة تاغالوغية تقرؤها." },
    },
    vowelMatrix: {
      summaryAr: "النطق الواضح والوقفة الحنجرية القاطعة آخر الكلمات (Glottal Stop /ʔ/) التي تفرق المعاني تماماً!",
      items: [
        { grapheme: "4 Word Stress & Glottal Contrast Classes (Malumay, Malumi, Mabilis, Maragsa)", ipa: "V vs Vʔ × Stress", approxAr: "النبر (أول/أخير) + وجود همزة وقف آخر الكلمة يميز 4 كلمات متطابقة الحروف!", word: "báta (عباءة) vs bátaʔ (طفل) — búkas (غداً) vs bukás (مفتوح) — pasoʔ vs pasô", meaningAr: "عباءة vs طفل — غداً vs مفتوح" },
      ],
      wrong: { wrong: "نسيان الوقفة الحنجرية /ʔ/ في آخر слова مثل hindiʔ, oo, bataʔ, pusoʔ", right: "اقطع الصوت فجأة بحبس الحنجرة عند الكلمات المختومة بـ Maragsa/Malumi مثل hindi (/hinˈdiʔ/) وbata (/ˈbaːtaʔ/)!", whyAr: "الهمزة النهائية في التاغالوغية فونيم حقيقي يغير معنى الكلمة تماماً كالعربية!" },
    },
    positionalConsonants: {
      summaryAr: "تناوب D وR بين الحركات (D تتقلب R عند الصرف أو الوصل!) وR المنقورة الصافية.",
      items: [
        { grapheme: "D ↔ R Intervocalic Alternation", ipa: "d~ɾ", approxAr: "إذا سبقت أو وقعت D بين حركتين تتحول غالباً إلى R نقرية!", word: "dating → darating (سيصل) — dito → rito (هنا بعد صائت) — din → rin (أيضاً)", meaningAr: "يصل←سيصل — هنا — أيضاً" },
      ],
      wrong: { wrong: "استعمال din/dito بعد صائت ('ikaw din' صح، لكن 'ako rin' و'siya rito'!)", right: "بعد صائت (أو y/w) بدّل din/daw/dito إلى rin/raw/rito لتدفق النطق الفلبيني", whyAr: "قاعدة d↔r تجري في الأفعال والضمائر واللواحق التاغالوغية يومياً." },
    },
    clusters: {
      summaryAr: "اندماج التجمعات الأجنبية وتركيب TS/SY/DY في التهجئة الحديثة (tsinelas, tiyan, dyip, siyudad).",
      items: [
        { grapheme: "Palatalized Clusters (tiy/ts, diy/dy, siy)", ipa: "tʃ / dʒ / ʃ", approxAr: "تدغم t+i/y إلى تش، وd+i/y إلى ج، وs+i/y إلى ش", word: "tsaa (/tʃaː/ شاي), dyip (/dʒip/ جيب), tiyan (/tʃan/ بطن), siya (/ʃa/ هو/هي)", meaningAr: "شاي، جيب، بطن، هو/هي" },
      ],
      wrong: { wrong: "نطق siya ببطء على مقطعين ('سي-يا') أو tsaa بتاء وسين مفصولتين", right: "الحديث السريع يدمجها إلى /ʃa/ و/tʃaː/ بكل طبيعية!", whyAr: "كلمة siya (هو/هي) وكلمة niyan تندمجان تلقائياً في الكلام الحي." },
    },
    syllablesSilent: {
      summaryAr: "غياب الحروف الصامتة وتقطيع المقاطع المتساوي + فصل الصائتين المتتاليين بهمزة خفيفة (oo = /ˈoːʔo/, kain = /ˈkaːʔin/).",
      items: [
        { grapheme: "Medial Vowel-Hiatus Glottal Stop", ipa: "VʔV", approxAr: "لا تُدغم الحركات المتماثلة؛ افصلها بهمزة لطيفة واضحة!", word: "oo (/ˈoːʔo/ نعم), kain (/ˈkaːʔin/ يأكل), tao (/ˈtaːʔo/ إنسان), saan (/saˈʔan/ أين)", meaningAr: "نعم، يأكل، إنسان، أين" },
      ],
      wrong: { wrong: "نطق oo كـ أو طويلة واحدة ('oː') أو saan كـ 'san'", right: "اظهر الهمزة اللطيفة في الوسط: o-o, sa-an, ka-in!", whyAr: "الإملاء الفلبيني يكتب المقطع دون رمز همزة، لكن نطقها إلزامي." },
    },
    suffixStress: {
      summaryAr: "تأثير اللواحق والسوابق (-in, -an, ka-...-an) في إزاحة موضع النبر وطول المقطع.",
      items: [
        { grapheme: "Suffix Stress Shift & Lengthening", ipa: "ˈ...", approxAr: "إضافة اللاحقة يحرك النبر خطوة نحو اليمين غالباً", word: "bása (قراءة) → basáhin (اقرأه) — gawá → gawaín", meaningAr: "قراءة ← اقرأه — عمل ← مهمة" },
      ],
      wrong: { wrong: "تثبيت النبر على نفس المقطع القديم عند إضافة -in/-an", right: "انقل النبر مع اللاحقة وتدرب على الأزواج: áral → arálin / lúto → lutúin", whyAr: "انزياح النبر يصنع الفرق الدلالي بين الفعل والمفعول والصفة." },
    },
    connectedSpeech: {
      summaryAr: "الرابط النحوي -ng مقابل na، والاختصارات الشائعة (ay→'y, at→'t, hindi→di, saan→san).",
      items: [
        { grapheme: "Linker -ng & Clitic Contractions", ipa: "-ŋ / j / t", approxAr: "تلصق الرابطة -ng بنهاية أي كلمة منتهية بصائت أو n لتصنع جسر إيقاع ناعم!", word: "magandang umaga / ako'y masaya / hindi → 'di / nasaan → nasan", meaningAr: "صباح جميل / أنا سعيد / ليس / أين" },
      ],
      wrong: { wrong: "الوقوف قبل رابطة na إذا انتهت الكلمة بصائت", right: "ألغِ na واستعمل لاحقة -ng مباشرة: maganda + na + umaga → magandang umaga!", whyAr: "الرابط الصوتي -ng عمود سلاسة الجملة الفلبينية." },
    },
    intonation: {
      summaryAr: "استعمال الجسيمات الإخبارية والاستفهامية (ba, po, ho, na, pa, pala, naman) التي تبني إيقاع التهذيب!",
      items: [
        { grapheme: "Enclitic Particle Order (ba + po)", ipa: "ba po ↗", approxAr: "أداة السؤال ba وأداة الاحترام po تأتيان بعد الكلمة الأولى منبورةً وتُرفع النهاية", word: "Kumain ka na ba? ↗ / Opo, salamat po! ↘", meaningAr: "هل أكلت بعد؟ / نعم سيدي، شكراً لكم!" },
      ],
      wrong: { wrong: "وضع po في ختام الكلمة الطويلة فقط مع إغفال موضعها بعد أداة السؤال ba", right: "أداة الاستفهام ba تسبق po غالباً: Tama po ba? / Kumusta na po kayo?", whyAr: "ترتيب الجسيمات والتنغيم الودي يرسخان الانطباع المهذب في الفلبين." },
    },
    exceptionsLoanwords: {
      summaryAr: "الازدواج اللفظي للإسبانية والإنجليزية (Taglish) ونطق الأسماء والمصطلحات الإسبانية بالتشكيل التاغالوغي.",
      items: [
        { grapheme: "Hispanized & Taglish Loans", ipa: "k / s / ɲ / ʃ", approxAr: "كلمات إسبانية تكيفت بالكتابة التاغالوغية وإنجليزية بنغمة واضحة", word: "kutsara (ملعقة — cuchara), silya (كرسي — silla), bintana (نافذة), kompyuter", meaningAr: "ملعقة، كرسي، نافذة، حاسوب" },
      ],
      wrong: { wrong: "قراءة silya بالإنجليزية أو تلفظ c في kutsara كسين", right: "اقرأ المفردات الإسبانية المؤقلمة بالنظام التاغالوغي الذي استبدل c بـ k/ts وll بـ ly!", whyAr: "40% من أدوات المنزل والوقت في التاغالوغية ذات أصل إسباني مؤقلم." },
    },
  },

  my: {
    lang: "my",
    nameAr: "البورمية",
    nativeName: "မြန်မာစာ",
    scriptNameAr: "الخط البورمي الدائري (မြန်မာအက္ခရာ — 33 حرفاً)",
    alphabetPart1: {
      summaryAr: "الأحرف البورمية الدائرية: السواكن الأساسية من الحلق للشفتين مع خاصية النفث الثلاثي (مهموس/منفوس/مجهور)!",
      items: [
        { grapheme: "က ခ ဂ / စ ဆ ဇ / တ ထ ဒ / ပ ផ ဗ", ipa: "k~kʰ~ɡ / s~sʰ~z / t~tʰ~d / p~pʰ~b", approxAr: "صافي بلا هواء / منفوس بقوة / مجهور دافئ؛ لاحظ أن စ وဆ في البورمية تساويان S/Sʰ لا تش!", word: "ကောင်း (جيد), ခဏ (لحظة), စား (يأكل), ဆရာ (معلم), ပန်း (زهرة)", meaningAr: "جيد، لحظة، يأكل، معلم، زهرة" },
        { grapheme: "ည (/ɲ/) & င (/ŋ/) — بداية الكلمة!", ipa: "ɲ / ŋ", approxAr: "أصوات أنفية تأتي في أول الكلمة كـ ငါ (أنا) وည (ليل)!", word: "ငါ (/ŋà/ أنا), ည (/ɲa̰/ ليل), ငှက် (/ŋ̊ɛʔ/ طائر — أنفية مهموسة!)", meaningAr: "أنا، ليل، طائر" },
      ],
      wrong: { wrong: "نطق စ وဆ كـ ch أو j مثل الهندية والتايلاندية", right: "في البورمية: စ=/s/، ဆ=/sʰ/، ဇ=/z/! أما صوت ch فيمثّله ကျ/ချ!", whyAr: "هذا الفارق الصوتي مهم جداً لمن يعرف الخطوط الهندية والجنوب شرق آسيوية الأخرى." },
    },
    alphabetPart2: {
      summaryAr: "سواكن الحروف المهموسة (الأنفية واللثوية المسبوقة بـ h: မှ, နှ, หล/လှ, ငှ) والصوت الدائري الفريد သ (/θ~ð/)!",
      items: [
        { grapheme: "သ (/θ/ أو /ð/)", ipa: "θ / ð", approxAr: "كحرف الثاء (في ثوب) والذال (في ذهب) العربية تماماً!", word: "သွား (/θwá/ يذهب), သူငယ်ချင်း (صديق), သိ (/θḭ/ يعرف)", meaningAr: "يذهب، صديق، يعرف" },
        { grapheme: "Pre-aspirated (Voiceless) Nasals & L (မှ, နှ, လှ, ငှ)", ipa: "m̥ / n̥ / l̥ / ŋ̊", approxAr: "الدمج مع هاء صغرى يصنع نفخ هواء من الأنف قبل نطق النون أو الميم أو اللام!", word: "မှာ (/m̥à/ في), နှစ် (/n̥ɪʔ/ اثنان), လှ (/l̥a̰/ جميل), မြန်မာ (ميانمار)", meaningAr: "في، اثنان، جميل، ميانمار" },
      ],
      wrong: { wrong: "نطق သ كـ S أو T ('سوا' بدلاً من 'ثوا' في သွား)", right: "أخرج طرف اللسان قليلاً بين الأسنان لنطق الثاء والذال في သ!", whyAr: "البورمية من القلائل في آسيا التي تحتفظ بصوت الثاء والذال بوضوح تام." },
    },
    vowelMatrix: {
      summaryAr: "النغمات الأربع البورمية وتكوّنها التلقائي عبر العلامات اللاحقة (း / ့ / الصوائت المقيدة والمحذوفة)!",
      items: [
        { grapheme: "The 4 Burmese Tones (منخفض، عالٍ، طقطقة/حنجري، مسدود)", ipa: "à / á / a̰ / aʔ", approxAr: "بلا علامة = منخفض؛ بنقطتين (း) = عالٍ؛ بنقطة تحت (့) = مقطوع حنجرياً (Creaky)؛ بنهاية مقيدة = مسدود!", word: "မာ (صلب) / မား (يمتد) / မာ့ / မတ်", meaningAr: "أمثلة النغمات الأربع" },
      ],
      wrong: { wrong: "تجاهل النقطتين (ဝစ္စနှစ်လုံးပေါက် း) أو النقطة السفلية (အောက်မြစ် ့)", right: "تلك النقاط تغير معنى الكلمة جذرياً عن طريق تغيير النغمة والتوقف الحنجري", whyAr: "علامات النغمات في البورمية واضحة الرؤية في آخر المقطع مباشرة." },
    },
    positionalConsonants: {
      summaryAr: "القانون البورمي الأعظم: التجاهر العابر (Sandhi Voicing) في المركبات! (က→ဂ، စ→ဇ، တ→ဒ، ပ→ဗ، သ→ð، ခ→ဂ، ထ→ဒ).",
      items: [
        { grapheme: "Intervocalic/Post-Weak Voicing Rule", ipa: "k→ɡ / t→d / p→b / s→z / θ→ð", approxAr: "الحرف المهموس وسط الكلمة أو بعد صائت مفتوح أو أنفي يتجاهر نطقاً (رغم بقاء كتابته مهموسة)!", word: "မင်္ဂလာပါ (/ba/ مع أن كُتبت ပ!), ကျေးဇူးတင်ပါတယ် (/din ba dɛ/ رغم كتابة တ, ပ, တ!)", meaningAr: "مرحباً، شكراً جزيلاً" },
      ],
      wrong: { wrong: "نطق पा وတ وတ كأصوات مهمةوسة ('با-تا-تي') في ကျေးဇူးတင်ပါတယ် أو مـينـغـالا-پـا", right: "في البورمية المحكية تُجاهر اللواحق المتصلة: mingala-BA، kyeizu-TIN-BA-DE!", whyAr: "معرفة قانون التجاهر يفسر فوراً الفرق الهائل بين الحرف المرسوم والنطق البورمي الحي!" },
    },
    clusters: {
      summaryAr: "المُلحقات البورمية (Medials: ျ -y-, ြ -r-, ွ -w-, ှ -h-) وتحوّل ကျ/ချ إلى /tʃ/ والمذهلة ကြ/ခြ إلى /tʃ/ أيضاً!",
      items: [
        { grapheme: "Medials -y- / -r- Merger (ကျ/ကြ = /tʃ/, ချ/ခြ = /tʃʰ/)", ipa: "tʃ / tʃʰ / dʒ", approxAr: "أكثر المفاجآت السارة: الرقعة اليائية والمجترة تحوّل k إلى ch وp إلى py!", word: "ကျွန်တော် (/tʃənɔ̀/ أنا-ذكر), ချစ် (حب — تشيت), ကြောင် (قطة — تشاون), မြန်မာ (/mjəmà/ ميانمار!)", meaningAr: "أنا، حب، قطة، ميانمار" },
      ],
      wrong: { wrong: "نطق حرف R في ကြ أو မြ في ميانمار ('مرانمار')", right: "في البورمية القياسية بيَانغون، اندمجت -r- (ြ) تماماً في -y- (ျ) فتقرأ မြန်မာ = ميانما وကြ = تش!", whyAr: "هذا هو السر في أن دولة 'Myanma' تنطق بالياء رغم رسم حرف r التاريخي (မြ)!" },
    },
    syllablesSilent: {
      summaryAr: "إملاء المحذوفات والقوافي البورمية (အသတ် ْ — القاتل فوق الساكن الأخير الذي لا يُلفظ نفسه بل يغيّر الصائت قبله!)",
      items: [
        { grapheme: "Killed Finals (Asat ်) Vowel Shifts", ipa: "iʔ / eɪʔ / oʊʔ / ɛʔ / aʊɴ", approxAr: "السكون فوق الساكن الأخير لا يُقرأ كـ k/p/t أصلية دائماً، بل يغيّر الصائت قبله لمدغوم مغلق!", word: "စိတ် (/seɪʔ/ عقل), အိမ် (/eɪɴ/ بيت), ကောင်း (/kaʊɴ/ جيد), လုပ် (/loʊʔ/ يعمل)", meaningAr: "عقل، بيت، جيد، يعمل" },
      ],
      wrong: { wrong: "قراءة كل ساكن تحته ် بنفس صوته الأولي (مثل كاف في ရန်ကုန် أو قاف في တ်)", right: "النهايات الـ Asat تُصنّف في مجموعات قوافي: نهايات k/c/t/p تنتهي بهمزة حنجرية /ʔ/، ونهايات ng/ny/n/m تنتهي بأَنْفَنَة ناعمة الصائت /ɴ/!", whyAr: "إدراك القوافي البورمية الـ 12 (أي الحرف مع الما-تاك) هو بوابة قراءة البورمية كاملة." },
    },
    suffixStress: {
      summaryAr: "تخفيف المقطع الأول إلى الشوا الخاطفة (/ə/) في عشرات الكلمات الثنائية (Major vs Minor Syllable).",
      items: [
        { grapheme: "Minor First Syllable Weakening (ə-)", ipa: "əˈσ", approxAr: "يتحول المقطع الأول من الكلمة المركبة إلى شوا قصيرة جداً تقصر الصائت وتسقط النغمة!", word: "စကား (/zəɡá/ كلام), မြန်မာ (/mjəmà/), ခဏ (/kʰəna̰/), ထမင်း (/tʰəmɪ́ɴ/ أرز)", meaningAr: "كلام، ميانمار، لحظة، أرز" },
      ],
      wrong: { wrong: "إشباع المقطع الأول في မြန်မာ أو ထမင်း أو စကား", right: "اقصر المقطع الأول إلى شوا خفيفة سريعاً وانبر المقطع الثاني بقوة ووضوح", whyAr: "نمط 'مقطع قصير بشوا + مقطع رئيسي' (Sesquisyllabic) هو عصب إيقاع جنوب شرق آسيا." },
    },
    connectedSpeech: {
      summaryAr: "التباين التام بين لغة الأدب والصحف (စာစကား) ولغة المحادثة اليومية (ပြောစကား): သည်→တယ်، ၏→ရဲ့، ၌→မှာ!",
      items: [
        { grapheme: "Spoken vs Literary Particles", ipa: "-dɛ / -mɛ / -bù", approxAr: "تستعمل المحادثة اللواحق الصوتية الحية المترابطة بدلاً من الأدوات الكتابية الكلاسيكية", word: "သွားတယ် (أذهب), မသွားဘူး (لا أذهب), ဟုတ်ကဲ့ (نعم/حاضر بلطف)", meaningAr: "أذهب، لا أذهب، نعم بلطف" },
      ],
      wrong: { wrong: "إلقاء قواعد الصرف الكتابي (သည်، មិន/မည်) في المقاهي والأسواق", right: "في الحديث اليومي البورمي استخدم نهاية التقرير -တယ် (-dɛ) ونهاية النفي -ဘူး (-bú)!", whyAr: "الازدواج الأسلوبي في البورمية واضح جداً، واللواحق التلفظية تيسّر الكلام للغاية." },
    },
    intonation: {
      summaryAr: "الفرق النغمي بين سؤال 'هل' بالأداة النهائية -လား (-lá) وأسئلة المحتوى بالأداة -လဲ (-lɛ́)!",
      items: [
        { grapheme: "Yes/No (-လား) vs Wh-Question (-လဲ)", ipa: "-lá ↗ / -lɛ́ ↘", approxAr: "تلصق لاس في آخر الفعل لسؤال نعم/لا، ولَـيْ لسؤال أين/ماذا/من/متى!", word: "ကောင်းလား? ↗ (هل هو جيد؟) vs ဘယ်မှာလဲ? ↘ (أين؟) / ဘာလဲ? (ماذا؟)", meaningAr: "هل هو جيد؟ vs أين؟ / ماذا؟" },
      ],
      wrong: { wrong: "وضع လား في أسئلة الاستفهام المفتوحة أو نسيان النفي السؤالي", right: "-လား لنعم/لا دائماً، و-လဲ عند وجود أداة استفهام مثل ဘယ်/ဘာ/ဘယ်လို!", whyAr: "ثنائية လား/လဲ هي القطب المنظم لجميع الأسئلة البورمية." },
    },
    exceptionsLoanwords: {
      summaryAr: "دمج الكلمات البالية والأوروبية في البورمية وتطويع النبر بالوقوف أو الفتح على الدخيل.",
      items: [
        { grapheme: "Pali & English Loanwords in Burmese", ipa: "bə / tɛ / si", approxAr: "كلمات يومية مقتبسة بكثافة تُلفظ بالنسق البورمي المحافظ على اللحن", word: "ဘတ်စ်ကား (حافلة), တက္ကသိုလ် (جامعة — من البالية!), ကော်ဖီ (قهوة), ဟိုတယ်", meaningAr: "حافلة، جامعة، قهوة، فندق" },
      ],
      wrong: { wrong: "قراءة الكلمات البالية-البورمية الطويلة بالتهجئة السطحية", right: "انتبه لتجاهر المقاطع وتخفيف المقاطع غير المنبورة في الكلمات البالية", whyAr: "التعرف على الكلمات البالية والإنجليزية المؤقلمة يمنحك رصيداً فورياً." },
    },
  },

  km: {
    lang: "km",
    nameAr: "الخميرية",
    nativeName: "ភាសាខ្មែរ",
    scriptNameAr: "الخط الخميري (33 ساكناً في صفين + حروف تابعة بدون مسافات)",
    alphabetPart1: {
      summaryAr: "عبقرية الخط الخميري: تقسيم الـ 33 ساكناً إلى سلسلتين (A-Series وO-Series) هما اللتان تقرران نطق الصائت التالي!",
      items: [
        { grapheme: "A-Series (អ) vs O-Series (អ៊)", ipa: "aː vs iə~ɔː", approxAr: "الساكن من السلسلة الأولى يقرأ الصائت مفتوحاً، ومن الثانية يقرؤه مرفوعاً مضموماً! الخمير لا يحتاج نغمات بفضل هذا!", word: "កា (/kaː/) vs គា (/kiə/) — បា (/baː/) vs ពា (/piə/)", meaningAr: "اختلاف السلسلة يغير قيمة الحركة المكتوبة نفسها!" },
        { grapheme: "Implosive ដ (/ɗ/) & ប (/ɓ/)", ipa: "ɗ / ɓ", approxAr: "أصوات شفوية ولثوية بشفط لطيف جداً للهواء للداخل (مثل Б/Д البداية)!", word: "ដី (/ɗəj/ أرض), បី (/ɓəj/ ثلاثة), ដៃ (يد)", meaningAr: "أرض، ثلاثة، يد" },
      ],
      wrong: { wrong: "توقع صوت صائت واحد لكل حركة خميرية بدون التحقق من سلسلة الساكن قبلها!", right: "دائماً اسأل أولاً: هل الساكن أ-سيريز (អ) أم أو-سيريز (អ៊)؟ لأن نفس رسم الصائت يُنطق بطريقتين مختلفتين تماماً!", whyAr: "انشطار السواكن إلى A وO هو جوهر القراءة الخميرية وعلة خلوها من النغمات." },
    },
    alphabetPart2: {
      summaryAr: "السواكن المهموسة مقابل المنفوسة والحروف الشبيهة بالتابعة التحتية (ជើងអក្សរ — أرجل الحروف!).",
      items: [
        { grapheme: "Unaspirated vs Aspirated & Subscript Consonants (ជើង)", ipa: "k~kʰ / p~pʰ / t~tʰ", approxAr: "كل ساكن ثانٍ في تجمع يكتب صغيراً تحت الأول (رجل الحرف!)", word: "ខ្មែរ (/kʰmaːe/ خمير), ស្រី (/srəj/ امرأة), ភ្នំពេញ (/pʰnum pɨɲ/ بنوم بنه)", meaningAr: "خمير، امرأة، بنوم بنه" },
      ],
      wrong: { wrong: "قراءة ส/ផ/ភ دون تمييز شكل الرجل السفلية للحرف الثاني", right: "السواكن المرسومة تحت الحرف تُلفظ فوراً بعد الساكن الأول بلا حركة بينهما!", whyAr: "إدراك أشكال 'أرجل الحروف' يفتح باب قراءة الخميرية المكتوبة كلها." },
    },
    vowelMatrix: {
      summaryAr: "أوسع نظام حركي في العالم! أكثر من 24 حركة أساسية ومركبة + علامات تقصير، وتتضاعف بالسلسلتين!",
      items: [
        { grapheme: "Dual Vowel Realization + Breathy/Clear History", ipa: "aː~iə / aj~ɨj / aw~ɨw", approxAr: "نفس الرمز الحركي ينقسم تبعاً لسلسلة الساكن، مع غياب النغمات الصينية/التايلاندية!", word: "កូន (طفل), ទៅ (/tɨw/ يذهب), មក (/mɔːk/ يأتي), ស្អាត (/sʔaːt/ جميل)", meaningAr: "طفل، يذهب، يأتي، جميل" },
      ],
      wrong: { wrong: "فرض نغمات تايلاندية أو فيتنامية على الخميرية", right: "الخميرية القياسية ليست لغة نغمات (Non-tonal)! التركيز على دقة الصوائت الطويلة والقصيرة والمدغومات", whyAr: "خلو الخميرية من النغمات المعجمية يريّح المتعلم ويجعل تركيزه على ألوان الصوائت." },
    },
    positionalConsonants: {
      summaryAr: "نظام نهاية المقطع الخميري المحافظ على V/S المحذوفتين! هنا تنتهي الكلمات بتاء/كاف/باء غير مطلقة + ر/هـ صامتة أو هامسة + /c/ و/ɲ/!",
      items: [
        { grapheme: "Palatal Finals -ច (-c) & -ញ (-ɲ) + Aspirated -ហ (-h)", ipa: "c̚ / ɲ / h", approxAr: "على عكس التايلاندية، الخميرية لها نهايات حنكية (تش/ني مكتومة!) وهاء نهائية!", word: "ភ្នំពេញ (/ɲ/ نهائية!), តិច (/təc/ قليل — نهاية حنكية), ចាស់ (/cah/ قديم — الـ ស الأخيرة تلفظ هاءً /h/!)", meaningAr: "بنوم بنه، قليل، قديم" },
      ],
      wrong: { wrong: "نطق ស آخر الكلمة كـ /t/ مثل التايلاندية أو كـ /s/", right: "في الخميرية: حرف ស وآخر ច/ឆ أحياناً يُنطقان في نهاية الكلمة هاءً ناعمةً /h/ كما في ស្រស់/ចាស់/មនុស្ស!", whyAr: "هذا من أبرز خصائص الخميرية الأصيلة: الـ s النهائية صارت /h/ والمقاطع الحنكية -ញ و-ច حية!" },
    },
    clusters: {
      summaryAr: "تجمعات البداية المتنوعة: الكامير لها أوسع مجموعات بدائية (kh-, ph-, sr-, tr-, kʔ-, sʔ-, mʔ-، وحتى lʔ-!).",
      items: [
        { grapheme: "Rich Initial Clusters Including Stop+Stop & C+Glottal", ipa: "kʰm / lʔ / sʔ / tʰn", approxAr: "يمكن اجتماع ساكنين قاسيين في الأول مع همزة أو شوا فائقة القصر للتمكن من إطلاقها", word: "ល្អ (/lʔɑː/ جيد!), ស្អាត (/sʔaːt/ نظيف), ថ្ងៃ (/tʰŋaj/ يوم), ផ្ទះ (/pʰteəh/ بيت)", meaningAr: "جيد، نظيف، يوم، بيت" },
      ],
      wrong: { wrong: "تحويل ល្អ أو ថ្ងៃ إلى مقطعين منفصلين طويلين", right: "اربط الأول بسرعة جداً قبل الهمزة أو النون: l'or, t'ngai, p'teah!", whyAr: "كل المفردات الأساسية للخميرية (جيد، يوم، بيت، اسم) تبدأ بهذه التجمعات الجميلة." },
    },
    syllablesSilent: {
      summaryAr: "تأثير الساكن الأخير الصامت أو غير المنطوق (រ النهائية صامتة في بنوم بنه!)، وعلامة الحذف រ៉ុប៉ាត/កាកបាទ/ទណ្ឌឃាដ (៍).",
      items: [
        { grapheme: "Silent Final រ (/r/) in Phnom Penh Standard", ipa: "∅", approxAr: "حرف រ (R) في نهاية الكلمة صامت تماماً في النطق القياسي الحديث!", word: "ខ្មែរ (/kʰmaːe/ خمير — بدون r!), សរសេរ (/sɑːseː/ يكتب), ការ (/kaː/ عمل)", meaningAr: "خمير، يكتب، عمل" },
        { grapheme: "Tandu-kheat (៍) Silent Final Marker", ipa: "∅", approxAr: "علامة تعليق توضع على الحروف الأجنبية/السنسكريتية لتعطيل نطقها تماماً", word: "ទូរសព្ទ (هاتف — თ/ទ صامتة في الآخر), ប្រយោជន៍", meaningAr: "هاتف، فائدة" },
      ],
      wrong: { wrong: "نطق ر آخر كلمة ខ្មែរ ('خمير') أو ការ ('كار')", right: "في كمبوديا الحديثة រ النهائية صامتة مطلقاً: 'خماي'، 'كا'، 'صو-سي'!", whyAr: "بقاء រ في الإملاء وسقوطها في النطق من أهم قواعد القراءة الكمبودية." },
    },
    suffixStress: {
      summaryAr: "نبر المقطع النهائي في الثنائي (Sesquisyllabic: قصير أول + منبور أخير)، مع إسقاط الـ R في بنوم بنه.",
      items: [
        { grapheme: "Iambic / Sesquisyllabic Stress", ipa: "Cə.ˈCVC", approxAr: "المقطع الفرعي الأول خاطف، والضغط والنغمة الواضحة على المقطع الأخير", word: "សួស្តី (/suə.ˈsdəj/), អរគុណ (/ʔɑː.ˈkun/), កំពុង (مستمر)", meaningAr: "مرحباً، شكراً، في طور" },
      ],
      wrong: { wrong: "نبر المقطع الأول في កាហ្វេ أو សប្បាយ أو អរគុណ", right: "اضغط بلطف على المقطع الأخير: or-KUN، sab-BAY، ka-FE!", whyAr: "الإيقاع الخميري يبني جذبه الموسيقي على نهاية الكلمة." },
    },
    connectedSpeech: {
      summaryAr: "تكييف لهجة بنوم بنه المدنية: سقوط ر وتغيرها إلى نغمة حنجرية صاعدة-هابطة في الكلمات مثل រៀន / រត់ / រក!",
      items: [
        { grapheme: "Phnom Penh Casual Register (R-Drop → Creaky/Low-Rise)", ipa: "ɾ → V̌", approxAr: "في حديث الشارع في بنوم بنه، تسقط r الأولى أحياناً وتتأثر الحركة بنبرة انعطافية!", word: "ត្រី (سمك → t'ey في الشارع), រួចហើយ (انتهيت), ប្រាប់ (يخبر)", meaningAr: "سمك، انتهيت، يخبر" },
      ],
      wrong: { wrong: "الدهشة من اختفاء r في الشارع مقابل ثباتها في الأخبار", right: "انطق r نقرية خفيفة في المحادثة القياسية، وافهم إسقاطها في شوارع بنوم بنه", whyAr: "التعرف على سمة بنوم بنه اللطيفة ييسر فهم الحديث الطبيعي." },
    },
    intonation: {
      summaryAr: "أدوات الخاتمة (ទេ للاستفهام أو النفي؟، ណា للطف، មែនទេ أليس كذلك؟) مع التنغيم الهادئ.",
      items: [
        { grapheme: "Final Interrogative 'ទេ?' vs Negative 'មិន...ទេ'", ipa: "teː ↗ / ↘", approxAr: "كلمة ទេ آخر الجملة بنغمة مرتفعة تصنع السؤال؛ ومع មិន/អត់ في البداية تعني النفي!", word: "អ្នកទៅទេ? ↗ (هل ستذهب؟) — ខ្ញុំមិនទៅទេ ↘ (لن أذهب)", meaningAr: "هل ستذهب؟ — لن أذهب" },
      ],
      wrong: { wrong: "الخلط بين ទេ السؤال وទេ النفي", right: "السؤال = ទេ وحدها في الآخر بنبرة صاعدة؛ النفي = មិន/អត់ قبل الفعل + ទេ في الآخر هابطة!", whyAr: "إدراك الإطار الثنائي (មិន...ទេ) واضح للغاية فور تعلمه." },
    },
    exceptionsLoanwords: {
      summaryAr: "معالجة السنسكريتية والبالية والفرنسية (ម៉ោង، ប៉ុស្តិ៍، កាហ្វេ، ឡាន) باستعمال علامات تبديل السلسلة (មូសិកទន្ត ៉ وត្រីស័ព្ទ ៊)!",
      items: [
        { grapheme: "Series Shifters (៉ و៊) for Loan Consonants", ipa: "b→p / s→z / m→m", approxAr: "إضافة شرطتين لتغيير الفئة الصوتية للرمز كي يكتب پ، ف، باءً فرنسية، وهكذا!", word: "ប៉ា (أب /p/), ហ្វ្រាំង (فرامل), កាហ្វេ (قهوة /f/), ម៉ោង (ساعة)", meaningAr: "أب، فرامل، قهوة، ساعة" },
      ],
      wrong: { wrong: "إغفال الشرطتين فوق ប៉ أو قراءة ហ្វ كهاء", right: "ប + ៉ = /p/؛ ហ + ្វ = /f/؛ العلامات تحول التراث الخميري لكتابة كل صوت عالمي!", whyAr: "هذه المحددات الإملائية العبقرية تجعل الخميرية قادرة على تمثيل أي كلمة حديثة." },
    },
  },

  yue: {
    lang: "yue",
    nameAr: "الكانتونية",
    nativeName: "粵語",
    scriptNameAr: "نظام الجوتبينغ (Jyutping — 6 نغمات أساسية + 3 نغمات مقيدة)",
    alphabetPart1: {
      summaryAr: "السواكن الـ 19 في الكانتونية: غياب الارتداديات الماندرينية (لا zh/ch/sh!) ووجود أزواج النفث وGW/KW الشفتانية!",
      items: [
        { grapheme: "z/c/s vs j وgw/kw", ipa: "ts / tsʰ / s / j / kʷ / kʷʰ", approxAr: "z=تس غير منفوسة، c=تس منفوسة، s=س (تصير ش خفيفة قبل i/yu)؛ j=ياء! وgw/kw بنطق ك+و معاً!", word: "早 (zou2 صباح), 茶 (caa4 شاي), 香港 (Hoeng1 gong2 هونغ كونغ), 廣東 (gwong2 dung1)", meaningAr: "صباح، شاي، هونغ كونغ، غوانغدونغ" },
        { grapheme: "ng- الأولية (/ŋ/) vs n-/l-", ipa: "ŋ / n~l", approxAr: "أغلب المتحدثين في هونغ كونغ يدمجون n-/l- أول الكلمة نحو l- أحياناً، وng قد تسقط أو تبقى مثل 我 ngo5/o5!", word: "我 (ngo5 أنا), 你 (nei5 أنت), 好 (hou2 جيد), 食 (sik6 يأكل)", meaningAr: "أنا، أنت، جيد، يأكل" },
      ],
      wrong: { wrong: "قراءة Jyutping الحرف j كجيم إنجليزية في jiu أو jat!", right: "في نظام Jyutping حرف j دائماً /j/ (مثل y في yes)! وحرف z هو /ts/!", whyAr: "خطأ قراءة j في Jyutping أشهر فخ يقع فيه من تعلّم الصينية بنظام Pinyin." },
    },
    alphabetPart2: {
      summaryAr: "السواكن الموقوفة الختامية المحفوظة في الكانتونية (عكس الماندرين: -p, -t, -k, -m, -n, -ng كاملة غير محذوفة!).",
      items: [
        { grapheme: "6 Preserved Codas (-m, -n, -ng, -p, -t, -k)", ipa: "m / n / ŋ / p̚ / t̚ / k̚", approxAr: "السمة الأبرز للكانتونية: بقاء نهايات الميم (飲 jam2، 心 sam1) والموقوفات المكتومة p/t/k (一 jat1, 六 luk6, 十 sap6)!", word: "點 (dim2 كيف), 心 (sam1 قلب), 一 (jat1 واحد), 八 (baat3 ثمانية), 六 (luk6 ستة)", meaningAr: "كيف، قلب، واحد، ثمانية، ستة" },
      ],
      wrong: { wrong: "نسيان إغلاق الشفتين بالميم في 飲 (jam2) أو 점 (dim2) وإبدالها بنون، أو إطلاق p/t/k", right: "أغلق شفتيك تماماً في آخر -m و-p؛ واجعل -p/-t/-k مكتومة بلا انفجار هوائي!", whyAr: "الاحتفاظ بالنهايات الست هو ما يمنح الكانتونية جرسها الكلاسيكي الغني (مثل قوافي أسرة تانغ!)." },
    },
    vowelMatrix: {
      summaryAr: "أطوال الصوائت المميزة للمعنى في الكانتونية (aa الطويلة مقابل a القصيرة في المقطع المغلق مثل 三 saam1 مقابل 心 sam1)!",
      items: [
        { grapheme: "aa (/aː/) vs a (/ɐ/) & eo vs oe & yu (/y/)", ipa: "aː~ɐ / ɵ~œː / y", approxAr: "aa مفتوحة طويلة، a قصيرة مركزية! وyu تساوي ü الماندرينية", word: "三 (saam1 ثلاثة) vs 心 (sam1 قلب) — 書 (syu1 كتاب) vs 水 (seoi2 ماء) — 街 (gaai1 شارع) vs 雞 (gai1 دجاج)", meaningAr: "ثلاثة vs قلب — كتاب vs ماء — شارع vs دجاج" },
      ],
      wrong: { wrong: "الخلط بين gai1 (دجاج) وgaai1 (شارع) أو saam1 وsam1", right: "افتح الفم طويلاً في aa (gaai1, saam1) واقصره خاطفاً لمنتصف الفم في a (gai1, sam1)!", whyAr: "الفرق بين a وaa يفصل مئات الكلمات اليومية في هونغ كونغ." },
    },
    positionalConsonants: {
      summaryAr: "الفرق الصوتي السمعي بين 6 نغمات (مستوية عالية، صاعدة، متوسطة، منخفضة هابطة، منخفضة صاعدة، منخفضة مستوية)!",
      items: [
        { grapheme: "The 6 Cantonese Tones (1–6)", ipa: "55 / 25 / 33 / 21 / 23 / 22", approxAr: "3 طبقات ارتفاع أساسية + حركتان صاعدتان + هابطة عميقة (4)؛ والمقطع المغلق بـ p/t/k يدعى نغمات داخلة (7/8/9 ≡ 1/3/6 قصيرة)!", word: "詩 (si1 قصيدة) / 史 (si2 تاريخ) / 試 (si3 يجرب) / 時 (si4 وقت) / 市 (si5 سوق) / 事 (si6 أمر)", meaningAr: "النغمات الست بنفس المقطع" },
      ],
      wrong: { wrong: "الخلط بين النغمة 2 (صاعدة عالية 25) والنغمة 5 (صاعدة منخفضة 23) أو 3 (وسط) و6 (منخفضة)", right: "حافظ على مستوى منخفض واضح في النغمة 5/6 وابدأ النغمة 4 بالهبوط المنخفض المبحوح!", whyAr: "التدرب على الطبقات السلمية الثلاث (عالي 1، وسط 3، منخفض 6) أساس الموسيقى الكانتونية." },
    },
    clusters: {
      summaryAr: "غياب تجمعات السواكن المعقدة مع خصوصية الشفتنة في gw-/kw- والصوت المقطعي m4/ng5!",
      items: [
        { grapheme: "Syllabic Nasals (m4 / ng5 — بدون أي صائت!)", ipa: "m̩ / ŋ̩", approxAr: "الميم والغين تحملا الكلمة والنغمة وحدها بلا صائت في أهم كلمتين!", word: "唔 (m4 لا / النفي!), 五 (ng5 خمسة), 唔該 (m4 goi1 شكراً/عفواً!)", meaningAr: "لا، خمسة، شكراً للخدمة" },
      ],
      wrong: { wrong: "نطق 'إم-غوي' أو 'نغ' متفككة في 唔該", right: "أطبق الشفتين بهمس منخفض لحميمة m4 ثم انتقل لـ goi1: /m̩˨˩ kɔːi˥˥/", whyAr: "النفي في الكانتونية (唔 m4) عبارة عن ميم خالصة ذات نغمة هابطة!" },
    },
    syllablesSilent: {
      summaryAr: "النغمات المغيرة للمعنى (Pin Jam 變音): رفع آخر الكلمة إلى النغمة 2 (صاعدة عالية) للإشارة للتصغير أو الألفة!",
      items: [
        { grapheme: "Changed Tone (變音 — Rise to Tone 2)", ipa: "→ 25", approxAr: "كلمات يومية كثيرة تُرفع نغمتها الأصلية من 4/6 إلى 2 في الحديث المحبب أو الأعيان!", word: "銀 (ngan4 فضة → ngan2 مال!) / 蛋 (daan6 → daan2 بيضة!) / 女 (neoi5 → neoi2 ابنة)", meaningAr: "فضة→نقود / بيضة / بنت" },
      ],
      wrong: { wrong: "نطق جميع أسماء الأطعمة والأدوات بنغمتها الكتابية الصرف", right: "الانتباه لرفع النغمة (Ping Jam) إلى 2 في الدردشة اليومية مثل 老細, 朋友, 電話 (din6 waa2)", whyAr: "أشهر علامات إتقان لهجة هونغ كونغ الحقيقية هو إجادة الـ Pin Jam." },
    },
    suffixStress: {
      summaryAr: "إيقاع المقاطع المركبة وتكرار الصفات مع تغيير النغمة للتمييز التعبيري (AABB / ABB).",
      items: [
        { grapheme: "Reduplication Tone Modulation", ipa: "ˈ...", approxAr: "رفع نغمة التكرار لإظهار التقريب أو التكثيف التعبيري", word: "紅噹噹 (أحمر فاقع), 慢慢 (رويداً رويداً), 試下 (si3 haa5 جرب قليلاً)", meaningAr: "أحمر فاقع، رويداً، جرب" },
      ],
      wrong: { wrong: "فقدان نبرة الأداة المصاحبة 下 (haa5) أو 咗 (zo2) بعد الفعل", right: "حافظ على الخفة والانزلاق السريع للأدوات المتصلة بالفعل", whyAr: "لاحقات الفعل في الكانتونية (咗, 緊, 過, 埋, 晒) سريعة ومنغمة بإيقاع متراص." },
    },
    connectedSpeech: {
      summaryAr: "الاندماجات المحكية الشهيرة في هونغ كونغ (啲 di1, 喺 hai2, 係 hai6) وتأنيب الأصوات المدمجة مثل 廿 (jaa6 = 20) و卅 (saa1 aa6 = 30)!",
      items: [
        { grapheme: "Rapid Fusion Words (係咪, 有冇, 二十→廿)", ipa: "hai6 mai6 / jau5 mou5 / jaa6", approxAr: "دمج السلب والإيجاب في كلمتين سريعتين بالأحاديث", word: "係唔係 → 係咪 (hai6 mai6 أليس كذلك؟) / 有冇 (jau5 mou5 هل يوجد؟) / 點解 (dim2 gaai2 لماذا؟)", meaningAr: "أليس كذلك؟ / هل يوجد؟ / لماذا؟" },
      ],
      wrong: { wrong: "سؤال المتحدث بإسهاب كتابي مثل '是不是' الماندريني", right: "استعمل ثنائيات A-not-A السريعة الكانتونية مثل 好唔好 (hou2 m4 hou2), 得唔得 (dak1 m4 dak1)!", whyAr: "سر المحادثة الكانتونية المتصلة يكمن في انسياب صيغ الأسئلة هذه." },
    },
    intonation: {
      summaryAr: "كنز أدوات ختام الجملة الكانتونية (Sentence-Final Particles — 30+ أداة!) التي تحل محل التنغيم الغربي بالكامل!",
      items: [
        { grapheme: "Expressive Sentence-Final Particles", ipa: "aa3 / laa1 / lo1 / gaa3 / me1", approxAr: "لكل أداة نغمة ثابتة تحول الشعور: aa3 للودّ، laa3 للتغيير، me1 للتعجب الاستنكاري، wo3 للدهشة!", word: "係呀 (hai6 aa3 نعم بلطف) / 好啦 (hou2 laa1 حسناً) / 係咩? (hai6 me1 أهو كذلك حقاً؟)", meaningAr: "نعم / حسناً / أحقاً؟" },
      ],
      wrong: { wrong: "تجاهل أدوات النهاية ونطق الجملة جافة بالفاعل والفعل فقط", right: "ألحق aa3 أو laa1 أو gaa3 بآخر كل عبارة لتبدو جملتك إنسانية ودافئة في هونغ كونغ!", whyAr: "الجملة بدون أداة ختام في الكانتونية تبدو حادة أو آلية جداً!" },
    },
    exceptionsLoanwords: {
      summaryAr: "تكييف الإنجليزية في هونغ كونغ بمقاطع كانتونية موسيقية شهيرة (的士 dik1 si2، 巴士 baa1 si2، 芝士 zi1 si2)!",
      items: [
        { grapheme: "Cantonese-English Phonetic Transliterations", ipa: "dik1 si2 / baa1 si2 / tsi1 si2", approxAr: "تبني مئات المصطلحات اليومية برسم كانتوني ذكي مع نغماتها الخاصة", word: "巴士 (baa1 si2 حافلة), 的士 (dik1 si2 تاكسي), 士多啤梨 (فراولة!), 三文治 (ساندويتش)", meaningAr: "حافلة، تاكسي، فراولة، شطيرة" },
      ],
      wrong: { wrong: "قراءة حروف الكلمات المقترضة بالماندرينية أو بمعانيها الحرفية", right: "اقرأها بنطقها الكانتوني الصوتي لأنها اعتُمدت صوتياً فقط في هونغ كونغ", whyAr: "هذه المفردات الكانتونية المستعارة جزء لا يتجزأ من القوائم والشوارع." },
    },
  },
};

export const SE_ASIAN_CANTONESE_PRON_SUPP: Record<string, PronunciationRule[]> =
  Object.fromEntries(
    Object.entries(PACKS).map(([code, pack]) => [code, buildPronunciationSupplements(pack)]),
  );
