import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.join(__dirname, "..", "data", "engineering-data.json");
const SPECIALTIES_DIR = path.join(__dirname, "..", "data", "specialties");
const TARGET_COUNT = 5000;

const ENG_PRON = new Map([
  ["the", "ذَ"],
  ["a", "أَ"],
  ["an", "أن"],
  ["is", "إز"],
  ["are", "آر"],
  ["was", "ووز"],
  ["in", "إن"],
  ["on", "أون"],
  ["at", "أت"],
  ["to", "تو"],
  ["for", "فور"],
  ["of", "أوڤ"],
  ["with", "وِذ"],
  ["and", "أند"],
  ["or", "أور"],
  ["from", "فروم"],
  ["by", "باي"],
  ["concrete", "كونكريت"],
  ["steel", "ستيل"],
  ["beam", "بيم"],
  ["column", "كولوم"],
  ["foundation", "فاونديشن"],
  ["voltage", "ڤولتج"],
  ["current", "كارنت"],
  ["circuit", "سيركت"],
  ["transformer", "ترانسفورمر"],
  ["generator", "جينيريتر"],
  ["capacitor", "كاباسيتر"],
  ["resistor", "ريزيستر"],
  ["inductor", "إنداكتر"],
  ["transistor", "ترانزيستر"],
  ["turbine", "تورباين"],
  ["compressor", "كومبريسر"],
  ["thermodynamics", "ثيرموداينامكس"],
  ["hydraulics", "هايدروليكس"],
  ["algorithm", "ألگوريثم"],
  ["database", "داتابيس"],
  ["software", "سوفتوير"],
  ["hardware", "هاردوير"],
  ["network", "نيتوورك"],
  ["server", "سيرڤر"],
  ["protocol", "بروتوكول"],
  ["architecture", "آركيتكتشر"],
  ["facade", "فاساد"],
  ["elevation", "إليڤيشن"],
  ["blueprint", "بلوبرينت"],
  ["reservoir", "ريزرڤوار"],
  ["pipeline", "بايبلاين"],
  ["distillation", "ديستليشن"],
  ["catalyst", "كاتاليست"],
  ["antenna", "أنتينا"],
  ["frequency", "فريكوينسي"],
  ["bandwidth", "باندويث"],
  ["modulation", "موديوليشن"],
  ["fiber", "فايبر"],
  ["optic", "أوبتيك"],
  ["sensor", "سينسر"],
  ["actuator", "أكتشويتر"],
  ["robotics", "روبوتيكس"],
  ["automation", "أوتوميشن"],
  ["controller", "كونترولر"],
  ["calibration", "كاليبريشن"],
  ["maintenance", "مينتينانس"],
  ["inspection", "إنسبكشن"],
  ["load", "لود"],
  ["stress", "ستريس"],
  ["strain", "سترين"],
  ["pressure", "بريشر"],
  ["flow", "فلو"],
  ["temperature", "تمبرتشر"],
  ["efficiency", "إفيشنسي"],
  ["system", "سيستم"],
  ["design", "ديزاين"],
  ["analysis", "أناليسيس"],
  ["testing", "تستينگ"],
  ["project", "بروجكت"],
  ["engineer", "إنجينير"],
  ["safety", "سيفتي"],
  ["quality", "كواليتي"],
  ["standard", "ستاندرد"],
]);

function wordToArabicPron(rawWord) {
  const clean = rawWord.replace(/[^a-zA-Z0-9-]/g, "");
  if (!clean) return "";
  const lower = clean.toLowerCase();
  if (ENG_PRON.has(lower)) return ENG_PRON.get(lower);
  if (lower.includes("-")) {
    return lower
      .split("-")
      .map((p) => wordToArabicPron(p))
      .filter(Boolean)
      .join(" ");
  }
  if (lower.endsWith("s") && lower.length > 4 && !lower.endsWith("ss")) {
    const base = lower.slice(0, -1);
    if (ENG_PRON.has(base)) return `${ENG_PRON.get(base)}ز`;
  }

  let w = lower
    .replace(/^kn/, "ن")
    .replace(/^wr/, "ر")
    .replace(/tion$/, "شن")
    .replace(/sion$/, "جن")
    .replace(/ment$/, "منت")
    .replace(/ness$/, "نس")
    .replace(/able$/, "يبل")
    .replace(/ing$/, "ينگ")
    .replace(/ology$/, "ولوجي");

  const digraphs = [
    ["sch", "سك"],
    ["tch", "تش"],
    ["ph", "ف"],
    ["sh", "ش"],
    ["ch", "تش"],
    ["th", "ث"],
    ["wh", "و"],
    ["qu", "كو"],
    ["ck", "ك"],
    ["ng", "نگ"],
    ["oo", "و"],
    ["ee", "ي"],
    ["ea", "ي"],
    ["ai", "اي"],
    ["ay", "اي"],
    ["oa", "و"],
    ["ou", "او"],
    ["ow", "او"],
  ];

  let out = "";
  let i = 0;
  while (i < w.length) {
    const ch = w[i];
    if (/[\u0600-\u06FF]/.test(ch)) {
      out += ch;
      i++;
      continue;
    }
    let matched = false;
    for (const [dg, ar] of digraphs) {
      if (w.startsWith(dg, i)) {
        out += ar;
        i += dg.length;
        matched = true;
        break;
      }
    }
    if (matched) continue;
    const next = w[i + 1] ?? "";
    if (ch === "c") out += /[eiy]/.test(next) ? "س" : "ك";
    else if (ch === "g") out += /[eiy]/.test(next) ? "ج" : "گ";
    else if (ch === "a") out += i === 0 ? "أ" : "ا";
    else if (ch === "e") {
      if (i === 0) out += "إ";
      else if (i < w.length - 1) out += "ي";
    } else if (ch === "i") out += i === 0 ? "إ" : "ي";
    else if (ch === "o") out += i === 0 ? "أو" : "و";
    else if (ch === "u") out += i === 0 ? "أ" : "و";
    else {
      const map = {
        b: "ب", d: "د", f: "ف", h: "هـ", j: "ج", k: "ك", l: "ل", m: "م",
        n: "ن", p: "ب", r: "ر", s: "س", t: "ت", v: "ڤ", w: "و", x: "كس", y: "ي", z: "ز",
      };
      out += map[ch] ?? ch;
    }
    i++;
  }
  return out || clean;
}

function toArabicPron(text) {
  return text
    .split(/\s+/)
    .map((tok) => wordToArabicPron(tok))
    .filter(Boolean)
    .join(" ");
}

const ENG_MODIFIERS = [
  ["structural", "إنشائي", 2],
  ["dynamic", "ديناميكي", 2],
  ["static", "سكوني", 2],
  ["thermal", "حراري", 2],
  ["automated", "آلي", 2],
  ["optimal", "أمثلي", 3],
  ["continuous", "مستمر", 2],
  ["precision", "عالي الدقة", 2],
  ["high-capacity", "عالي السعة", 2],
  ["standardized", "معياري", 2],
  ["industrial", "صناعي", 1],
  ["predictive", "تنبؤي", 3],
  ["critical", "حرج", 2],
  ["verified", "مُتحقَّق منه", 2],
  ["integrated", "متكامل", 2],
];

const ENG_ACTIONS = [
  ["design calculation", "حسابات التصميم", 2],
  ["load testing", "اختبار التحميل", 2],
  ["finite element analysis", "تحليل العناصر المحددة", 4],
  ["quality inspection", "فحص الجودة", 1],
  ["performance optimization", "تحسين الأداء", 3],
  ["preventive maintenance", "الصيانة الوقائية", 2],
  ["safety verification", "التحقق من السلامة", 2],
  ["field commissioning", "التشغيل والتسليم الميداني", 3],
  ["fault diagnosis", "تشخيص الأعطال", 2],
  ["technical specification", "المواصفات الفنية", 2],
  ["standard compliance", "المطابقة للمعايير", 2],
  ["real-time monitoring", "المراقبة بالزمن الحقيقي", 2],
  ["reliability assessment", "تقييم الموثوقية", 3],
  ["cost estimation", "تخمين الكلفة", 2],
  ["simulation model", "نموذج المحاكاة", 3],
];

const ENG_CONTEXTS = [
  ["approved in engineering drawings", "معتمد في المخططات الهندسية", 2],
  ["verified against international code", "مُطابق للمواصفة القياسية العالمية", 2],
  ["inspected before site handover", "مفحوص قبل استلام الموقع", 2],
  ["monitored throughout peak operation", "مُراقب خلال ذروة التشغيل", 2],
  ["documented in technical report", "موثق في التقرير الفني", 1],
  ["calibrated to exact tolerance", "معاير وفق السماحية الدقيقة", 3],
  ["tested under full load", "مختبر تحت الحمل الكامل", 2],
  ["scheduled for routine maintenance", "مجدول للصيانة الدورية", 1],
  ["reviewed by senior engineer", "مراجع من المهندس الأقدم", 2],
  ["validated through lab simulation", "مُتحقَّق منه بالمحاكاة المختبرية", 3],
  ["upgraded for higher efficiency", "مُحدّث لرفع الكفاءة", 2],
  ["checked for operational safety", "مفحوص لضمان سلامة التشغيل", 2],
];

function createEngineeringSpecs() {
  return [
    {
      id: "civil-engineering",
      nameAr: "الهندسة المدنية",
      nameEn: "Civil Engineering",
      taglineAr: "الخرسانة، الإنشاءات، التربة والأساسات، الطرق والجسور والمساحة",
      categories: [
        "الخرسانة والإنشاءات",
        "ميكانيكا التربة والأساسات",
        "الطرق والجسور",
        "المساحة والجيوماتكس",
        "الهيدروليك والمياه",
        "إدارة المشاريع الإنشائية",
      ],
      terms: [
        ["reinforced concrete", "الخرسانة المسلحة", 1, 0],
        ["prestressed concrete", "الخرسانة مسبقة الإجهاد", 3, 0],
        ["compressive strength", "مقاومة الانضغاط", 2, 0],
        ["slump test", "فحص الهطول للخرسانة", 2, 0],
        ["water-cement ratio", "نسبة الماء إلى الإسمنت", 2, 0],
        ["rebar reinforcement", "تسليح حديد البناء", 1, 0],
        ["bending moment", "عزم الانحناء", 2, 0],
        ["shear force", "قوة القص", 2, 0],
        ["cantilever beam", "العتبة الكابولية (المعلقة)", 3, 0],
        ["load-bearing wall", "الجدار الحامل", 2, 0],
        ["bearing capacity", "قدرة تحمل التربة", 2, 1],
        ["pile foundation", "أساس الركائز", 2, 1],
        ["raft foundation", "الأساس الحصيري", 2, 1],
        ["soil compaction", "حدل ورص التربة", 2, 1],
        ["geotechnical borehole", "جسة فحص التربة الجيوتقنية", 3, 1],
        ["settlement monitoring", "مراقبة هبوط التربة", 3, 1],
        ["asphalt pavement", "التبليط الإسفلتي", 1, 2],
        ["bridge abutment", "دعامة طرف الجسر", 3, 2],
        ["expansion joint", "مفصل التمدد", 2, 2],
        ["traffic volume study", "دراسة الكثافة المرورية", 2, 2],
        ["total station survey", "المسح بجهاز المحطة الشاملة", 2, 3],
        ["contour map", "الخريطة الكنتورية", 2, 3],
        ["benchmark elevation", "نقطة المنسوب المرجعية", 3, 3],
        ["stormwater drainage", "تصريف مياه الأمطار", 2, 4],
        ["open channel flow", "الجريان في القنوات المفتوحة", 3, 4],
        ["hydraulic jump", "القفزة الهيدروليكية", 3, 4],
        ["bill of quantities", "جدول الكميات BOQ", 2, 5],
        ["critical path method", "طريقة المسار الحرج CPM", 3, 5],
        ["site safety inspection", "تفتيش السلامة في الموقع", 1, 5],
        ["formwork scaffolding", "قوالب الصب والسقالات", 2, 0],
      ],
      directSentences: [
        ["Verify the concrete slump before pouring the slab.", "تحقق من هطول الخرسانة قبل صب السقف.", 2, 0],
        ["The geotechnical report specifies pile foundations at twelve meters.", "يحدد تقرير التربة استخدام ركائز بعمق اثني عشر متراً.", 3, 1],
        ["Allow twenty-eight days to reach design compressive strength.", "اترك الخرسانة ثمانية وعشرين يوماً للوصول لمقاومة الانضغاط التصميمية.", 2, 0],
        ["Check rebar spacing and concrete cover prior to casting.", "افحص مسافات حديد التسليح والغطاء الخرساني قبل الصب.", 2, 0],
        ["Inspect all expansion joints along the highway bridge deck.", "افحص جميع مفاصل التمدد على سطح جسر الطريق السريع.", 2, 2],
        ["Update the bill of quantities after the structural revision.", "حدّث جدول الكميات بعد التعديل الإنشائي.", 2, 5],
      ],
    },
    {
      id: "electrical-engineering",
      nameAr: "الهندسة الكهربائية",
      nameEn: "Electrical Engineering",
      taglineAr: "أنظمة القدرة، المحولات والمحركات، الإلكترونيات، الحماية والتحكم",
      categories: [
        "أنظمة القدرة والطاقة",
        "المحولات والمحركات",
        "الإلكترونيات والدوائر",
        "الحماية والتوزيع",
        "القياسات والأجهزة",
        "التحكم الآلي",
      ],
      terms: [
        ["three-phase power", "القدرة ثلاثية الطور", 2, 0],
        ["power factor correction", "تصحيح معامل القدرة", 3, 0],
        ["active and reactive power", "القدرة الفعالة وغير الفعالة", 3, 0],
        ["high-voltage transmission", "نقل الطاقة عالي الجهد", 2, 0],
        ["step-down transformer", "محولة خفض الجهد", 2, 1],
        ["induction motor", "محرك حثي", 2, 1],
        ["synchronous generator", "مولد تزامني", 3, 1],
        ["variable frequency drive", "مغير السرعة بالتردد VFD", 3, 1],
        ["operational amplifier", "مضخم العمليات Op-Amp", 3, 2],
        ["printed circuit board", "لوحة الدوائر المطبوعة PCB", 2, 2],
        ["silicon rectifier diode", "ثنائي التقويم السيليكوني", 3, 2],
        ["MOSFET power switch", "مفتاح القدرة MOSFET", 3, 2],
        ["circuit breaker", "قاطع الدورة الكهربائية", 1, 3],
        ["earth leakage relay", "مرحل التسرب الأرضي", 3, 3],
        ["earthing grounding grid", "شبكة التأريض الأرضي", 2, 3],
        ["surge arrester", "مانع الصواعق والجهد الزائد", 3, 3],
        ["digital oscilloscope", "راسم الإشارة الرقمي", 2, 4],
        ["clamp ammeter", "جهاز قياس التيار بالكلاب", 2, 4],
        ["insulation resistance tester", "جهاز فحص مقاومة العزل (ميغر)", 3, 4],
        ["PID feedback loop", "حلقة التحكم التناسبي التكاملي التفاضلي", 4, 5],
        ["harmonic distortion", "التشوه التوافقي", 3, 0],
        ["short-circuit fault", "عطل الدائرة القصيرة", 2, 3],
        ["solar photovoltaic array", "منظومة الألواح الشمسية الكهروضوئية", 2, 0],
        ["uninterruptible power supply", "مزود الطاقة غير المنقطع UPS", 2, 3],
        ["busbar distribution panel", "لوحة توزيع قضبان التوصيل", 3, 3],
        ["automatic transfer switch", "مفتاح التحويل التلقائي ATS", 2, 3],
        ["armature winding", "ملفات العضو الدوار", 3, 1],
        ["load flow study", "دراسة تدفق الأحمال", 3, 0],
      ],
      directSentences: [
        ["Isolate the main circuit breaker before servicing the panel.", "افصل القاطع الرئيسي قبل صيانة لوحة التوزيع.", 1, 3],
        ["Measure insulation resistance across all three motor phases.", "قس مقاومة العزل بين أطوار المحرك الثلاثة.", 2, 4],
        ["Install capacitor banks to improve the plant power factor.", "ركّب بنوك المكثفات لتحسين معامل القدرة في المصنع.", 3, 0],
        ["Check transformer oil temperature and Buchholz relay alarm.", "افحص حرارة زيت المحولة وإنذار مرحل بوخهولتز.", 3, 1],
        ["Verify grounding continuity across the substation equipment.", "تحقق من استمرارية التأريض في جميع معدات المحطة الفرعية.", 2, 3],
      ],
    },
    {
      id: "mechanical-engineering",
      nameAr: "الهندسة الميكانيكية",
      nameEn: "Mechanical Engineering",
      taglineAr: "الديناميكا الحرارية، ميكانيكا الموائع، التصميم، التصنيع والتبريد",
      categories: [
        "الديناميكا الحرارية والتبريد",
        "ميكانيكا الموائع",
        "التصميم الميكانيكي CAD",
        "التصنيع والمعادن",
        "المضخات والتوربينات",
        "الاهتزازات والصيانة",
      ],
      terms: [
        ["heat exchanger", "المبادل الحراري", 2, 0],
        ["thermal conductivity", "الموصلية الحرارية", 2, 0],
        ["vapor compression cycle", "دورة التبريد بضغط البخار", 3, 0],
        ["chilled water HVAC", "منظومة التكييف بالماء المبرد", 2, 0],
        ["laminar and turbulent flow", "الجريان الصفائحي والمضطرب", 3, 1],
        ["Reynolds number", "عدد رينولدز", 3, 1],
        ["Bernoulli equation", "معادلة برنولي", 2, 1],
        ["cavitation phenomenon", "ظاهرة التكهف في المضخات", 3, 1],
        ["finite element mesh", "شبكة العناصر المحددة", 3, 2],
        ["geometric dimensioning and tolerance", "الأبعاد والسماحيات الهندسية GD&T", 4, 2],
        ["helical spur gear", "الترس الحلزوني", 3, 2],
        ["ball bearing assembly", "مجموعة المحمل الكروي (رولمان)", 2, 2],
        ["CNC milling machine", "ماكينة التفريز الرقمية CNC", 2, 3],
        ["lathe turning operation", "عملية الخراطة الميكانيكية", 2, 3],
        ["tensile yield strength", "إجهاد الخضوع بالشد", 3, 3],
        ["non-destructive ultrasonic test", "الفحص اللاإتلافي بالموجات فوق الصوتية", 3, 3],
        ["centrifugal pump", "المضخة الطاردة المركزية", 2, 4],
        ["steam gas turbine", "التوربين البخاري والغازي", 2, 4],
        ["hydraulic cylinder actuator", "الأسطوانة الهيدروليكية", 2, 4],
        ["vibration spectrum analysis", "تحليل طيف الاهتزازات", 3, 5],
        ["shaft laser alignment", "موازنة المحاور بالليزر", 3, 5],
        ["lubrication viscosity", "لزوجة زيت التزييت", 2, 5],
        ["fatigue failure limit", "حد الفشل بالكلال", 3, 2],
        ["internal combustion engine", "محرك الاحتراق الداخلي", 2, 4],
      ],
      directSentences: [
        ["Check centrifugal pump suction pressure to avoid cavitation.", "افحص ضغط السحب للمضخة الطاردة المركزية لتجنب التكهف.", 3, 4],
        ["Perform laser shaft alignment after replacing the bearing.", "أجرِ موازنة المحور بالليزر بعد استبدال المحمل.", 3, 5],
        ["Clean heat exchanger plates to restore thermal efficiency.", "نظّف ألواح المبادل الحراري لاستعادة الكفاءة الحرارية.", 2, 0],
        ["Calibrate the CNC lathe spindle before machining batches.", "عاير محور مخرطة CNC قبل تشغيل الدفعات.", 2, 3],
        ["Monitor bearing vibration levels during continuous operation.", "راقب مستويات اهتزاز المحامل أثناء التشغيل المستمر.", 2, 5],
      ],
    },
    {
      id: "software-engineering",
      nameAr: "هندسة الحاسوب والبرمجيات",
      nameEn: "Computer & Software Engineering",
      taglineAr: "الخوارزميات، قواعد البيانات، الشبكات، الأمن السيبراني والذكاء الاصطناعي",
      categories: [
        "هندسة البرمجيات",
        "الخوارزميات وهياكل البيانات",
        "قواعد البيانات والسحابة",
        "الشبكات والأمن السيبراني",
        "معمارية الحاسوب والأنظمة",
        "الذكاء الاصطناعي والبيانات",
      ],
      terms: [
        ["RESTful API endpoint", "واجهة برمجة التطبيقات REST", 2, 0],
        ["microservices architecture", "معمارية الخدمات المصغرة", 3, 0],
        ["continuous integration pipeline", "خط التكامل المستمر CI/CD", 3, 0],
        ["version control commit", "حفظ التعديلات في نظام الإصدارات", 2, 0],
        ["binary search tree", "شجرة البحث الثنائية", 2, 1],
        ["time complexity Big-O", "التعقيد الزمني للخوارزمية", 3, 1],
        ["dynamic programming", "البرمجة الديناميكية", 3, 1],
        ["hash table lookup", "البحث في جدول التجزئة", 2, 1],
        ["relational SQL schema", "مخطط قاعدة البيانات العلائقية", 2, 2],
        ["database index optimization", "تحسين فهارس قواعد البيانات", 3, 2],
        ["distributed cloud cluster", "عنقود سحابي موزع", 3, 2],
        ["container orchestration", "إدارة الحاويات السحابية", 3, 2],
        ["TLS encryption handshake", "مصافحة التشفير الآمن TLS", 3, 3],
        ["firewall packet filtering", "تصفية الحزم بجدار الحماية", 2, 3],
        ["TCP/IP subnet mask", "قناع الشبكة الفرعية TCP/IP", 2, 3],
        ["penetration testing audit", "تدقيق اختبار الاختراق", 3, 3],
        ["multithreaded concurrency", "التنفيذ المتزامن متعدد الخيوط", 3, 4],
        ["cache memory latency", "زمن استجابة الذاكرة المخبئية", 3, 4],
        ["embedded microcontroller firmware", "البرمجيات المدمجة للمتحكمات", 3, 4],
        ["neural network inference", "استدلال الشبكات العصبية", 3, 5],
        ["machine learning training set", "مجموعة تدريب تعلم الآلة", 2, 5],
        ["unit test coverage", "تغطية اختبارات الوحدات", 2, 0],
        ["load balancer failover", "موازنة الأحمال والتعافي التلقائي", 3, 2],
        ["authentication token", "رمز التحقق والمصادقة", 2, 3],
      ],
      directSentences: [
        ["Add a database index on user email to speed up queries.", "أضف فهرساً لعمود البريد في قاعدة البيانات لتسريع الاستعلامات.", 2, 2],
        ["Enforce HTTPS and validate every input on the API server.", "فعّل بروتوكول HTTPS وتحقق من كل مدخل على خادم الواجهة البرمجية.", 2, 3],
        ["Run automated unit tests before merging the pull request.", "شغّل اختبارات الوحدات التلقائية قبل دمج التعديلات.", 2, 0],
        ["Monitor CPU utilization and memory leaks across production pods.", "راقب استهلاك المعالج وتسرب الذاكرة في بيئة التشغيل.", 3, 2],
        ["Encrypt sensitive credentials using environment variables.", "شفّر بيانات الاعتماد الحساسة عبر متغيرات البيئة.", 2, 3],
      ],
    },
    {
      id: "architecture-engineering",
      nameAr: "الهندسة المعمارية",
      nameEn: "Architectural Engineering",
      taglineAr: "التصميم المعماري، المخططات التنفيذية، مواد البناء، الاستدامة والتخطيط",
      categories: [
        "التصميم والتشكيل المعماري",
        "المخططات والـ BIM",
        "مواد البناء والتشطيبات",
        "الاستدامة والبيئة",
        "التخطيط الحضري والعمران",
      ],
      terms: [
        ["architectural floor plan", "المسقط الأفقي المعماري", 1, 0],
        ["cross-section elevation", "المقطع العرضي والواجهة", 2, 0],
        ["spatial circulation flow", "حركة وانسيابية الفضاءات", 3, 0],
        ["BIM 3D modeling", "نمذجة معلومات البناء BIM", 2, 1],
        ["clash detection review", "فحص تعارض المخططات", 3, 1],
        ["shop drawing details", "المخططات التنفيذية التفصيلية", 2, 1],
        ["curtain wall glazing", "الواجهات الزجاجية الستائرية", 2, 2],
        ["acoustic insulation panel", "ألواح العزل الصوتي", 2, 2],
        ["thermal facade cladding", "تغليف الواجهات بالعزل الحراري", 2, 2],
        ["travertine stone finish", "إنهاءات حجر الترافرتين", 3, 2],
        ["natural daylight harvesting", "الاستفادة من الإضاءة الطبيعية", 2, 3],
        ["passive solar shading", "التظليل الشمسي السلبي", 3, 3],
        ["green building certification", "شهادة المباني الخضراء المستدامة", 2, 3],
        ["urban zoning regulation", "أنظمة التقسيم والتخطيط الحضري", 3, 4],
        ["pedestrian plaza landscape", "تصميم الساحات والمساحات الخضراء", 2, 4],
        ["fire egress staircase", "سلالم الهروب من الحريق", 2, 0],
        ["ceiling gypsum soffit", "سقف الجبس المعلق والإنارة", 2, 2],
        ["architectural scale model", "المجسم المعماري بمقياس رسم", 2, 0],
      ],
      directSentences: [
        ["Align structural columns with the architectural floor plan grid.", "طابق الأعمدة الإنشائية مع شبكة المسقط الأفقي المعماري.", 2, 1],
        ["Optimize north-facing glazing to maximize natural daylight.", "حسّن الواجهات الزجاجية الشمالية لتعزيز الإضاءة الطبيعية.", 2, 3],
        ["Run BIM clash detection between HVAC ducts and beams.", "شغّل فحص التعارض في نموذج BIM بين مجاري التكييف والجسور.", 3, 1],
        ["Check fire exit corridor widths against municipal building codes.", "تحقق من عرض ممرات الهروب وفق كود البناء البلدي.", 2, 0],
        ["Specify acoustic insulation panels for the auditorium walls.", "اعتمد ألواح العزل الصوتي لجدران قاعة المؤتمرات.", 2, 2],
      ],
    },
    {
      id: "petroleum-chemical-engineering",
      nameAr: "هندسة النفط والكيمياويات",
      nameEn: "Petroleum & Chemical Engineering",
      taglineAr: "المكامن والحفر، التكرير، العمليات الكيميائية، الأنابيب والسلامة الصناعية",
      categories: [
        "هندسة المكامن والإنتاج",
        "الحفر والآبار النفطية",
        "التكرير والبتروكيماويات",
        "العمليات والمفاعلات الكيميائية",
        "معالجة الغاز والأنابيب",
        "السلامة والبيئة HSE",
      ],
      terms: [
        ["reservoir porosity permeability", "مسامية ونفاذية المكمن", 3, 0],
        ["oil well completion", "إكمال البئر النفطي", 2, 1],
        ["drilling mud density", "كثافة طين الحفر", 2, 1],
        ["blowout preventer stack", "منظومة مانع الانفجار BOP", 3, 1],
        ["fractional distillation tower", "برج التقطير التجزيئي", 2, 2],
        ["catalytic cracking unit", "وحدة التكسير الحفزي", 3, 2],
        ["crude oil desalting", "إزالة الأملاح من النفط الخام", 3, 2],
        ["chemical batch reactor", "المفاعل الكيميائي الدفعي", 2, 3],
        ["mass transfer coefficient", "معامل انتقال الكتلة", 3, 3],
        ["pH neutralization tank", "خزان معادلة الحموضة", 2, 3],
        ["gas sweetening amine unit", "وحدة تحلية الغاز بالأمين", 4, 4],
        ["corrosion inhibitor injection", "حقن مثبطات التآكل", 3, 4],
        ["pipeline pigging inspection", "فحص الأنابيب بكاشط الاختبار", 3, 4],
        ["pressure relief valve", "صمام تنفيس الضغط", 2, 5],
        ["hydrogen sulfide H2S detector", "كاشف غاز كبريتيد الهيدروجين", 2, 5],
        ["process flow diagram PFD", "مخطط تدفق العمليات PFD", 2, 3],
        ["piping and instrumentation diagram", "مخطط الأنابيب والسيطرة P&ID", 3, 3],
        ["enhanced oil recovery", "الاستخلاص المعزز للنفط EOR", 3, 0],
      ],
      directSentences: [
        ["Monitor drilling mud weight closely to maintain well control.", "راقب وزن طين الحفر بدقة للحفاظ على السيطرة على البئر.", 2, 1],
        ["Test all hydrogen sulfide detectors before entering the refinery unit.", "افحص جميع أجهزة كشف غاز H2S قبل دخول وحدة التكرير.", 2, 5],
        ["Calibrate the pressure relief valves during planned shutdown.", "عاير صمامات تنفيس الضغط خلال فترة الصيانة المبرمجة.", 2, 5],
        ["Inject corrosion inhibitor into the wet gas export pipeline.", "احقن مثبط التآكل في خط أنابيب تصدير الغاز الرطب.", 3, 4],
        ["Review the P&ID diagram before commissioning the distillation column.", "راجع مخطط P&ID قبل تشغيل برج التقطير.", 3, 3],
      ],
    },
    {
      id: "communications-engineering",
      nameAr: "هندسة الاتصالات",
      nameEn: "Telecommunications Engineering",
      taglineAr: "الإشارات الرقمية، الشبكات اللاسلكية 5G، الألياف الضوئية، الهوائيات والأقمار",
      categories: [
        "معالجة الإشارات الرقمية",
        "الشبكات اللاسلكية والـ 5G",
        "الألياف الضوئية",
        "الهوائيات والموجات",
        "الأقمار الصناعية والرادار",
      ],
      terms: [
        ["signal-to-noise ratio", "نسبة الإشارة إلى الضوضاء SNR", 2, 0],
        ["fast Fourier transform", "تحويل فورييه السريع FFT", 3, 0],
        ["analog-to-digital converter", "محول الإشارة التماثلية إلى رقمية", 2, 0],
        ["MIMO antenna array", "مصفوفة هوائيات MIMO", 3, 1],
        ["orthogonal frequency division", "تعدد الإرسال بتقسيم التردد المتعامد OFDM", 4, 1],
        ["cellular base station tower", "برج المحطة القاعدية للاتصالات", 1, 1],
        ["single-mode optical fiber", "الألياف الضوئية أحادية النمط", 3, 2],
        ["optical time domain reflectometer", "جهاز فحص الأعطال الضوئية OTDR", 4, 2],
        ["fusion splicing loss", "فقد التوصيل باللحام الضوئي", 3, 2],
        ["parabolic dish reflector", "عاكس الهوائي المكافئ", 2, 3],
        ["impedance matching network", "دائرة مطابقة الممانعة", 3, 3],
        ["standing wave ratio VSWR", "نسبة الموجة الواقفة VSWR", 3, 3],
        ["geostationary satellite link", "رابط القمر الصناعي الثابت", 3, 4],
        ["link budget calculation", "حساب ميزانية الرابط اللاسلكي", 3, 4],
        ["RF spectrum analyzer", "محلل طيف الترددات الراديوية", 3, 3],
        ["packet latency jitter", "زمن التأخير وتذبذب الحزم", 3, 1],
        ["microwave point-to-point link", "رابط الميكروويف بين نقطتين", 2, 3],
        ["coaxial shielded cable", "الكابل المحوري المعزول", 1, 3],
      ],
      directSentences: [
        ["Measure optical fiber attenuation using the OTDR tester.", "قس توهين الألياف الضوئية باستخدام جهاز OTDR.", 3, 2],
        ["Check antenna VSWR before energizing the RF transmitter.", "افحص نسبة الموجة الواقفة للهوائي قبل تشغيل المرسل.", 3, 3],
        ["Optimize base station tilt to eliminate coverage dead zones.", "اضبط ميلان هوائي البرج لإلغاء مناطق ضعف التغطية.", 2, 1],
        ["Analyze frequency interference on the RF spectrum analyzer.", "حلّل التداخل الترددي على جهاز محلل الطيف.", 3, 3],
        ["Calculate the satellite link budget including rain fade margin.", "احسب ميزانية رابط القمر الصناعي متضمناً هامش المطر.", 3, 4],
      ],
    },
    {
      id: "mechatronics-engineering",
      nameAr: "هندسة الميكاترونكس والسيطرة",
      nameEn: "Mechatronics & Control Engineering",
      taglineAr: "الروبوتات، المتحكمات المنطقية PLC، الحساسات، المشغلات والأتمتة الذكية",
      categories: [
        "الروبوتات والحركة",
        "المتحكمات المنطقية PLC",
        "الحساسات والمجسات",
        "المشغلات والمحركات الخطوية",
        "الأتمتة والأنظمة الذكية",
      ],
      terms: [
        ["programmable logic controller", "المتحكم المنطقي القابل للبرمجة PLC", 2, 1],
        ["ladder logic diagram", "مخطط السلم المنطقي للبرمجة", 2, 1],
        ["SCADA supervisory control", "نظام المراقبة والتحكم SCADA", 3, 1],
        ["six-axis robotic arm", "ذراع روبوتية بستة محاور", 2, 0],
        ["inverse kinematics solver", "حساب الكينماتيكا العكسية للروبوت", 4, 0],
        ["stepper motor driver", "مشغل المحرك الخطوي", 2, 3],
        ["closed-loop servo motor", "محرك سيرفو بحلقة مغلقة", 3, 3],
        ["rotary optical encoder", "المشفر الضوئي الدوار للسرعة والموضع", 3, 2],
        ["ultrasonic proximity sensor", "حساس القرب بالموجات فوق الصوتية", 2, 2],
        ["load cell strain gauge", "خلية قياس الوزن بالإجهاد", 3, 2],
        ["pneumatic solenoid valve", "صمام هوائي كهرومغناطيسي", 2, 3],
        ["conveyor belt automation", "أتمتة السيور الناقلة الصناعية", 2, 4],
        ["machine vision inspection", "الفحص الصناعي بالرؤية الحاسوبية", 3, 4],
        ["PWM speed modulation", "تعديل عرض النبضة PWM للتحكم", 3, 3],
        ["emergency stop interlock", "قاطع الطوارئ التشابكي", 2, 4],
        ["HMI touchscreen operator panel", "شاشة واجهة المشغّل HMI", 2, 1],
        ["Kalman sensor fusion filter", "مرشح كالمان لدمج الحساسات", 4, 0],
        ["autonomous mobile robot", "روبوت متحرك ذاتي القيادة", 2, 0],
      ],
      directSentences: [
        ["Upload the updated ladder logic program to the PLC.", "ارفع برنامج السلم المنطقي المحدّث إلى وحدة PLC.", 2, 1],
        ["Calibrate the load cell sensor before starting the packaging line.", "عاير حساس خلية الوزن قبل تشغيل خط التعبئة.", 2, 2],
        ["Test the emergency stop interlock on every robotic cell.", "اختبر قاطع الطوارئ في كل خلية روبوتية.", 2, 4],
        ["Tune servo PID gains to eliminate mechanical overshoot.", "اضبط معاملات PID لمحرك السيرفو لإزالة التجاوز الحركي.", 3, 3],
        ["Verify encoder feedback signals on the SCADA operator screen.", "تحقق من إشارات المشفر على شاشة نظام SCADA.", 3, 1],
      ],
    },
  ];
}

function buildSpecialty(spec) {
  const words = [];
  const sentences = [];
  const seenW = new Set();
  const seenS = new Set();

  const addW = (en, ar, lvl, cat) => {
    const k = en.trim();
    const l = k.toLowerCase();
    if (!k || seenW.has(l)) return false;
    seenW.add(l);
    words.push([k, toArabicPron(k), ar.trim(), Math.min(5, Math.max(0, lvl)), cat]);
    return true;
  };

  const addS = (en, ar, lvl, cat) => {
    const k = en.trim();
    const l = k.toLowerCase();
    if (!k || seenS.has(l)) return false;
    seenS.add(l);
    sentences.push([k, toArabicPron(k), ar.trim(), Math.min(5, Math.max(0, lvl)), cat]);
    return true;
  };

  // Direct terms and sentences first
  for (const t of spec.terms) addW(t[0], t[1], t[2], t[3]);
  for (const s of spec.directSentences) addS(s[0], s[1], s[2], s[3]);

  // Structured modifier + term & term + action combinations
  for (const t of spec.terms) {
    if (words.length >= TARGET_COUNT) break;
    for (const m of ENG_MODIFIERS) {
      if (words.length >= TARGET_COUNT) break;
      addW(`${m[0]} ${t[0]}`, `${t[1]} (${m[1]})`, Math.max(t[2], m[2]), t[3]);
    }
  }

  for (const t of spec.terms) {
    if (words.length >= TARGET_COUNT) break;
    for (const act of ENG_ACTIONS) {
      if (words.length >= TARGET_COUNT) break;
      addW(`${t[0]} — ${act[0]}`, `${act[1]} لـ ${t[1]}`, Math.max(t[2], act[2]), t[3]);
    }
  }

  outerW: for (const t of spec.terms) {
    for (const m of ENG_MODIFIERS) {
      for (const act of ENG_ACTIONS) {
        if (words.length >= TARGET_COUNT) break outerW;
        addW(`${m[0]} ${t[0]} ${act[0]}`, `${act[1]} لـ ${t[1]} (${m[1]})`, Math.max(t[2], act[2]), t[3]);
      }
    }
  }

  outerW2: for (const t of spec.terms) {
    for (const ctx of ENG_CONTEXTS) {
      if (words.length >= TARGET_COUNT) break outerW2;
      addW(`${t[0]} (${ctx[0]})`, `${t[1]} — ${ctx[1]}`, Math.max(t[2], ctx[2]), t[3]);
    }
  }

  outerW3: for (const t of spec.terms) {
    for (const act of ENG_ACTIONS) {
      for (const ctx of ENG_CONTEXTS) {
        if (words.length >= TARGET_COUNT) break outerW3;
        addW(`${act[0]}: ${t[0]} — ${ctx[0]}`, `${act[1]} لـ ${t[1]} (${ctx[1]})`, Math.max(t[2], ctx[2]), t[3]);
      }
    }
  }

  // Diverse clinical/engineering sentence generation
  const frames = [
    (t, ctx) => [
      `The ${t[0]} must be ${ctx[0]}.`,
      `يجب أن يكون ${t[1]} ${ctx[1]}.`,
      Math.max(t[2], ctx[2]),
      t[3],
    ],
    (t, act, m) => [
      `Perform ${m[0]} ${act[0]} on the ${t[0]}.`,
      `أجرِ ${act[1]} (${m[1]}) على ${t[1]}.`,
      Math.max(t[2], act[2]),
      t[3],
    ],
    (t, ctx, act) => [
      `Complete ${act[0]} for ${t[0]} until ${ctx[0]}.`,
      `أتمّ ${act[1]} لـ ${t[1]} حتى يكون ${ctx[1]}.`,
      Math.max(t[2], ctx[2]),
      t[3],
    ],
  ];

  for (const t of spec.terms) {
    if (sentences.length >= TARGET_COUNT) break;
    for (const ctx of ENG_CONTEXTS) {
      if (sentences.length >= TARGET_COUNT) break;
      const r = frames[0](t, ctx);
      addS(r[0], r[1], r[2], r[3]);
    }
  }

  outerS1: for (const t of spec.terms) {
    for (const act of ENG_ACTIONS) {
      for (const m of ENG_MODIFIERS) {
        if (sentences.length >= TARGET_COUNT) break outerS1;
        const r = frames[1](t, act, m);
        addS(r[0], r[1], r[2], r[3]);
      }
    }
  }

  outerS2: for (const t of spec.terms) {
    for (const ctx of ENG_CONTEXTS) {
      for (const act of ENG_ACTIONS) {
        if (sentences.length >= TARGET_COUNT) break outerS2;
        const r = frames[2](t, ctx, act);
        addS(r[0], r[1], r[2], r[3]);
      }
    }
  }

  return { words: words.slice(0, TARGET_COUNT), sentences: sentences.slice(0, TARGET_COUNT) };
}

function main() {
  const specs = createEngineeringSpecs();
  const metadataList = [];

  fs.mkdirSync(SPECIALTIES_DIR, { recursive: true });

  for (const spec of specs) {
    const { words, sentences } = buildSpecialty(spec);
    const meta = {
      id: spec.id,
      domain: "engineering",
      nameAr: spec.nameAr,
      nameEn: spec.nameEn,
      taglineAr: spec.taglineAr,
      categories: spec.categories,
      wordCount: words.length,
      sentenceCount: sentences.length,
      totalCount: words.length + sentences.length,
    };
    metadataList.push(meta);

    fs.writeFileSync(
      path.join(SPECIALTIES_DIR, `${spec.id}.json`),
      JSON.stringify({ meta, words, sentences }),
    );
    console.log(
      `${spec.id} (${spec.nameAr}): ${words.length} words + ${sentences.length} sentences = ${meta.totalCount} items`,
    );
  }

  fs.writeFileSync(OUT_FILE, JSON.stringify({ specialties: metadataList, items: {} }));
  console.log(`Saved ${metadataList.length} engineering specialty files in ${SPECIALTIES_DIR}`);
}

main();
