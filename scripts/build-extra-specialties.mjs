import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const SPECIALTIES_DIR = path.join(__dirname, "..", "data", "specialties");
const TARGET_COUNT = 5000;

const COMMON_PRON = new Map([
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
  ["must", "ماست"],
  ["be", "بي"],
  ["before", "بيفور"],
  ["during", "ديورينگ"],
  ["after", "آفتر"],
  ["system", "سيستم"],
  ["data", "ديتا"],
  ["model", "موديل"],
  ["security", "سيكيوريتي"],
  ["network", "نيتوورك"],
  ["server", "سيرڤر"],
  ["cloud", "كلاود"],
  ["code", "كود"],
  ["design", "ديزاين"],
  ["contract", "كونتراكت"],
  ["audit", "أوديت"],
  ["finance", "فاينانس"],
  ["budget", "بادجيت"],
  ["market", "ماركت"],
  ["strategy", "ستراتيجي"],
  ["supply", "سابلاي"],
  ["logistics", "لوجستيكس"],
  ["psychology", "سايكولوجي"],
  ["therapy", "ثيرابي"],
  ["curriculum", "كيريكيولوم"],
  ["journalism", "جورناليزم"],
  ["soil", "سويل"],
  ["climate", "كلايمت"],
  ["hotel", "هوتيل"],
  ["guest", "گيست"],
  ["patient", "بيشنت"],
  ["flight", "فلايت"],
  ["aircraft", "إيركرافت"],
  ["sensor", "سينسر"],
  ["protocol", "بروتوكول"],
  ["analysis", "أناليسيس"],
  ["review", "ريڤيو"],
  ["report", "ريبورت"],
  ["quality", "كواليتي"],
  ["compliance", "كومبلاينس"],
]);

function wordToArabicPron(rawWord) {
  const clean = rawWord.replace(/[^a-zA-Z0-9-]/g, "");
  if (!clean) return "";
  const lower = clean.toLowerCase();
  if (COMMON_PRON.has(lower)) return COMMON_PRON.get(lower);
  if (lower.includes("-")) {
    return lower
      .split("-")
      .map((p) => wordToArabicPron(p))
      .filter(Boolean)
      .join(" ");
  }
  if (lower.endsWith("s") && lower.length > 4 && !lower.endsWith("ss")) {
    const base = lower.slice(0, -1);
    if (COMMON_PRON.has(base)) return `${COMMON_PRON.get(base)}ز`;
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
    else if (ch === "e") out += i === w.length - 1 ? "" : "ي";
    else if (ch === "i") out += "ي";
    else if (ch === "o") out += "و";
    else if (ch === "u") out += "و";
    else if (ch === "y") out += "ي";
    else if (ch === "p") out += "ب";
    else if (ch === "b") out += "ب";
    else if (ch === "t") out += "ت";
    else if (ch === "d") out += "د";
    else if (ch === "f") out += "ف";
    else if (ch === "v") out += "ڤ";
    else if (ch === "k" || ch === "q") out += "ك";
    else if (ch === "l") out += "ل";
    else if (ch === "m") out += "م";
    else if (ch === "n") out += "ن";
    else if (ch === "r") out += "ر";
    else if (ch === "s") out += "س";
    else if (ch === "z") out += "ز";
    else if (ch === "h") out += "هـ";
    else if (ch === "j") out += "ج";
    else if (ch === "w") out += "و";
    else if (ch === "x") out += "كس";
    else if (/[0-9]/.test(ch)) out += ch;
    i++;
  }
  return out;
}

function toArabicPron(text) {
  return text
    .split(/\s+/)
    .map((tok) => wordToArabicPron(tok))
    .filter(Boolean)
    .join(" ");
}

const MODIFIERS = [
  ["advanced", "متقدم", 2],
  ["automated", "مؤتمت", 2],
  ["digital", "رقمي", 1],
  ["standardized", "معياري", 2],
  ["integrated", "متكامل", 2],
  ["operational", "تشغيلي", 2],
  ["strategic", "استراتيجي", 2],
  ["continuous", "مستمر", 2],
  ["comprehensive", "شامل", 2],
  ["scalable", "قابل للتوسع", 3],
  ["real-time", "بالزمن الحقيقي", 2],
  ["predictive", "تنبؤي", 3],
  ["verified", "مُتحقَّق منه", 2],
  ["sustainable", "مستدام", 2],
  ["regulated", "منظم قانونياً", 3],
  ["high-precision", "عالي الدقة", 2],
  ["cloud-based", "سحابي", 2],
  ["interactive", "تفاعلي", 1],
];

const ACTIONS = [
  ["planning", "التخطيط", 1],
  ["assessment", "التقييم", 2],
  ["optimization", "التحسين", 3],
  ["monitoring", "المراقبة", 2],
  ["auditing", "التدقيق", 2],
  ["implementation", "التنفيذ", 2],
  ["verification", "التحقق", 2],
  ["documentation", "التوثيق", 1],
  ["simulation", "المحاكاة", 3],
  ["reporting", "إعداد التقارير", 1],
  ["calibration", "المعايرة", 3],
  ["risk analysis", "تحليل المخاطر", 2],
  ["quality control", "ضبط الجودة", 2],
  ["compliance review", "مراجعة الامتثال", 3],
  ["troubleshooting", "حل الأعطال", 2],
  ["forecasting", "التنبؤ", 3],
];

const CONTEXTS = [
  ["approved according to global standards", "معتمد وفق المعايير العالمية", 2],
  ["documented in the official register", "موثق في السجل الرسمي", 2],
  ["reviewed during the quarterly audit", "مراجع خلال التدقيق الدوري", 2],
  ["verified before final deployment", "مُتحقَّق منه قبل الاعتماد النهائي", 2],
  ["updated to improve efficiency", "مُحدّث لتحسين الكفاءة", 1],
  ["monitored continuously for anomalies", "مُراقب باستمرار لرصد أي خلل", 2],
  ["validated through empirical data", "مثبت عبر البيانات الفعلية", 3],
  ["aligned with organizational policy", "متوافق مع سياسة المؤسسة", 2],
  ["checked for safety and reliability", "مفحوص لضمان السلامة والموثوقية", 2],
  ["scheduled for periodic evaluation", "مجدول للتقييم الدوري", 1],
  ["assessed by the lead specialist", "مُقيّم من الاختصاصي المسؤول", 2],
  ["protected under privacy rules", "محمي بموجب قواعد الخصوصية", 2],
];

const EXTRA_SPECS = [
  {
    id: "biomedical-engineering",
    domain: "engineering",
    nameAr: "الهندسة الطبية الحيوية",
    nameEn: "Biomedical Engineering",
    taglineAr: "الأجهزة الطبية، الإشارات الحيوية، الأطراف الصناعية والصيانة السريرية",
    categories: ["الأجهزة الطبية", "معالجة الإشارات الحيوية", "المواد الحيوية والأطراف", "التصوير الطبي", "السلامة السريرية"],
    terms: [
      ["patient monitor", "جهاز مراقبة المريض", 1, 0],
      ["defibrillator unit", "جهاز الصدمة الكهربائية للقلب", 2, 0],
      ["infusion pump", "مضخة التسريب الدوائي", 2, 0],
      ["mechanical ventilator", "جهاز التنفس الاصطناعي", 2, 0],
      ["electrocardiogram signal", "إشارة تخطيط القلب الكهربائي", 2, 1],
      ["electromyography sensor", "حساس تخطيط العضلات", 3, 1],
      ["biomedical transducer", "محوّل الإشارة الحيوية", 3, 1],
      ["prosthetic limb socket", "تجويف الطرف الصناعي", 2, 2],
      ["biocompatible titanium alloy", "سبيكة التيتانيوم المتوافقة حيوياً", 4, 2],
      ["cardiac pacemaker lead", "سلك منظم ضربات القلب", 3, 2],
      ["dialysis membrane", "غشاء جهاز الغسيل الكلوي", 3, 0],
      ["pulse oximetry probe", "مجس قياس الأكسجين", 2, 0],
      ["anesthesia workstation", "محطة التخدير الجراحية", 3, 0],
      ["ultrasound piezoelectric array", "مصفوفة بلورات السونار", 4, 3],
      ["MRI superconducting magnet", "مغناطيس الرنين فائق التوصيل", 4, 3],
      ["electrical leakage test", "فحص التسرب الكهربائي الطبي", 3, 4],
      ["medical device calibration", "معايرة الأجهزة الطبية", 2, 4],
      ["preventive hospital maintenance", "الصيانة الوقائية بالمستشفيات", 2, 4],
      ["biosignal noise filtering", "تصفية الضوضاء عن الإشارة الحيوية", 3, 1],
      ["tissue engineering scaffold", "دعامة هندسة الأنسجة", 4, 2],
      ["orthotic brace design", "تصميم الدعامات التقويمية", 2, 2],
      ["surgical laser optics", "بصريات الليزر الجراحي", 3, 3],
      ["autoclave pressure cycle", "دورة ضغط جهاز التعقيم", 2, 4],
      ["ISO 13485 quality standard", "معيار جودة الأجهزة الطبية", 3, 4],
      ["wearable biosensor", "حساس حيوي قابل للارتداء", 2, 1],
      ["syringe driver accuracy", "دقة مضخة الحقن", 2, 0],
    ],
    directSentences: [
      ["Test medical devices for electrical leakage current annually.", "افحص الأجهزة الطبية سنوياً للتأكد من عدم وجود تسرب كهربائي.", 2, 4],
      ["Calibrate the infusion pump flow rate before ICU deployment.", "عاير معدل تدفق مضخة التسريب قبل وضعها في العناية المركزة.", 2, 0],
      ["Filter powerline interference out of the ECG waveform.", "رشّح تداخل التيار الكهربائي من موجة تخطيط القلب.", 3, 1],
      ["Ensure titanium implants meet biocompatibility testing.", "تأكد من اجتياز غرسات التيتانيوم فحوصات التوافق الحيوي.", 3, 2],
    ],
  },
  {
    id: "aerospace-engineering",
    domain: "engineering",
    nameAr: "هندسة الطيران والفضاء",
    nameEn: "Aerospace Engineering",
    taglineAr: "الديناميكا الهوائية، المحركات النفاثة، هياكل الطائرات والملاحة الفضائية",
    categories: ["الديناميكا الهوائية", "الدفع والمحركات", "هياكل الطائرات", "إلكترونيات الطيران", "الفضاء والمدارات"],
    terms: [
      ["aerodynamic lift coefficient", "معامل الرفع الهوائي", 3, 0],
      ["boundary layer separation", "انفصال الطبقة الحدودية للهواء", 4, 0],
      ["supersonic shock wave", "موجة الصدمة فوق الصوتية", 3, 0],
      ["turbofan jet engine", "محرك نفاث عنفي مروحي", 2, 1],
      ["afterburner thrust nozzle", "فوهة الدفع بالحارق اللاحق", 3, 1],
      ["specific fuel consumption", "استهلاك الوقود النوعي", 3, 1],
      ["carbon-fiber fuselage", "هيكل الطائرة من ألياف الكربون", 3, 2],
      ["wing spar fatigue", "إجهاد عارضة الجناح", 3, 2],
      ["landing gear hydraulics", "هيدروليك عجلات الهبوط", 2, 2],
      ["avionics flight computer", "حاسوب الطيران والإلكترونيات", 2, 3],
      ["inertial navigation unit", "وحدة الملاحة بالقصور الذاتي", 3, 3],
      ["fly-by-wire control loop", "نظام التحكم بالطيران الإلكتروني", 3, 3],
      ["orbital transfer maneuver", "مناورة الانتقال المداري", 4, 4],
      ["apogee and perigee", "الأوج والحضيض المداري", 4, 4],
      ["thermal protection shield", "درع الحماية الحرارية", 3, 4],
      ["wind tunnel testing", "اختبار نفق الرياح", 2, 0],
      ["stall angle of attack", "زاوية السقوط الحرجة", 3, 0],
      ["pressurized aircraft cabin", "مقصورة الطائرة المضغوطة", 2, 2],
      ["black box flight recorder", "مسجل بيانات الرحلة", 1, 3],
      ["radar cross section", "المقطع الراداري للطائرة", 4, 3],
      ["cryogenic rocket propellant", "وقود الصواريخ المبرد", 4, 1],
      ["telemetry downlink signal", "إشارة البيانات المرسلة من الفضاء", 3, 4],
      ["composite honeycomb panel", "ألواح خلايا النحل المركبة", 3, 2],
      ["autopilot pitch trim", "ضبط ميل الطيار الآلي", 2, 3],
      ["airframe structural inspection", "الفحص الهيكلي لبدن الطائرة", 2, 2],
      ["drag reduction winglet", "جنيح تقليل السحب الهوائي", 3, 0],
    ],
    directSentences: [
      ["Conduct wind tunnel testing to measure lift-to-drag ratio.", "أجرِ اختبار نفق الرياح لقياس نسبة الرفع إلى السحب.", 2, 0],
      ["Inspect wing spars regularly for microscopic fatigue cracks.", "افحص عوارض الجناح بانتظام للكشف عن تشققات الإجهاد الدقيقة.", 3, 2],
      ["Verify redundancy across all fly-by-wire flight channels.", "تحقق من وجود نسخ احتياطية لجميع قنوات التحكم الإلكتروني بالطيران.", 3, 3],
      ["Calculate delta-v requirements before launching orbital insertion.", "احسب متطلبات تغيّر السرعة قبل تنفيذ الدخول المداري.", 4, 4],
    ],
  },
  {
    id: "ai-data-science",
    domain: "tech",
    nameAr: "الذكاء الاصطناعي والبيانات",
    nameEn: "AI & Data Science",
    taglineAr: "تعلم الآلة، الشبكات العصبية، معالجة اللغات وتحليل البيانات الضخمة",
    categories: ["تعلم الآلة", "التعلم العميق", "معالجة اللغة والرؤية", "هندسة البيانات", "الأخلاقيات والنشر"],
    terms: [
      ["neural network weights", "أوزان الشبكة العصبية", 2, 1],
      ["gradient descent optimization", "تحسين الانحدار التدرجي", 3, 0],
      ["supervised learning dataset", "بيانات التعلم الخاضع للإشراف", 2, 0],
      ["overfitting regularization", "معالجة فرط التخصيص", 3, 0],
      ["transformer attention layer", "طبقة الانتباه في المحولات", 4, 1],
      ["large language model", "النموذج اللغوي الكبير", 2, 2],
      ["token embedding vector", "متجه تضمين الكلمات", 3, 2],
      ["computer vision classifier", "مصنف الرؤية الحاسوبية", 2, 2],
      ["feature engineering pipeline", "خط هندسة الخصائص", 3, 3],
      ["exploratory data analysis", "التحليل الاستكشافي للبيانات", 2, 3],
      ["confusion matrix metrics", "مقاييس مصفوفة الالتباس", 3, 0],
      ["precision and recall", "الدقة والاستدعاء", 3, 0],
      ["cross-validation fold", "طية التحقق المتقاطع", 3, 0],
      ["vector similarity search", "البحث بتشابه المتجهات", 3, 2],
      ["fine-tuning hyperparameters", "ضبط المعاملات الفائقة", 3, 1],
      ["data cleaning pipeline", "خط تنظيف البيانات", 2, 3],
      ["GPU tensor acceleration", "تسريع المصفوفات عبر المعالج الرسومي", 3, 1],
      ["model drift detection", "اكتشاف انحراف أداء النموذج", 3, 4],
      ["explainable AI attribution", "تفسير قرارات الذكاء الاصطناعي", 3, 4],
      ["bias mitigation audit", "فحص وتقليل التحيز", 3, 4],
      ["time series forecasting", "التنبؤ بالسلاسل الزمنية", 3, 0],
      ["reinforcement learning reward", "مكافأة التعلم المعزز", 3, 1],
      ["semantic retrieval index", "فهرس الاسترجاع الدلالي", 3, 2],
      ["synthetic training data", "بيانات التدريب الاصطناعية", 2, 3],
      ["batch normalization layer", "طبقة تطبيع الدفعات", 4, 1],
      ["model inference latency", "زمن استجابة النموذج", 3, 4],
    ],
    directSentences: [
      ["Split the dataset into training, validation, and test sets.", "قسّم مجموعة البيانات إلى بيانات تدريب وتحقق واختبار.", 2, 0],
      ["Monitor model drift after deploying predictions into production.", "راقب انحراف النموذج بعد نشره في بيئة الإنتاج.", 3, 4],
      ["Normalize numerical features before feeding them into the neural network.", "طبّع القيم العددية قبل إدخالها إلى الشبكة العصبية.", 3, 3],
      ["Evaluate precision and recall on imbalanced classification tasks.", "قيّم الدقة والاستدعاء في مهام التصنيف غير المتوازنة.", 3, 0],
    ],
  },
  {
    id: "cybersecurity",
    domain: "tech",
    nameAr: "الأمن السيبراني",
    nameEn: "Cybersecurity",
    taglineAr: "أمن الشبكات، التشفير، اختبار الاختراق والاستجابة للحوادث الأمنية",
    categories: ["أمن الشبكات والجدران", "اختبار الاختراق", "التشفير والهوية", "مراقبة الحوادث SOC", "الحوكمة والامتثال"],
    terms: [
      ["zero-trust architecture", "بنية انعدام الثقة الأمنية", 3, 0],
      ["firewall packet filtering", "ترشيح الحزم بجدار الحماية", 2, 0],
      ["intrusion detection system", "نظام كشف التسلل", 2, 3],
      ["vulnerability assessment scan", "فحص تقييم الثغرات الأمنية", 2, 1],
      ["penetration testing report", "تقرير اختبار الاختراق", 2, 1],
      ["SQL injection defense", "الحماية من حقن قواعد البيانات", 3, 1],
      ["cross-site scripting patch", "ترقيع ثغرة البرمجة عبر المواقع", 3, 1],
      ["end-to-end encryption", "التشفير التام بين الطرفين", 2, 2],
      ["public key infrastructure", "البنية التحتية للمفاتيح العامة", 3, 2],
      ["multi-factor authentication", "المصادقة متعددة العوامل", 1, 2],
      ["ransomware containment", "احتواء برمجيات الفدية", 3, 3],
      ["incident response playbook", "دليل الاستجابة للحوادث الأمنية", 3, 3],
      ["SIEM log correlation", "ربط سجلات الحماية المركزية", 4, 3],
      ["phishing awareness drill", "تدريب التوعية ضد التصيد", 1, 4],
      ["privilege escalation flaw", "ثغرة تصعيد الصلاحيات", 3, 1],
      ["distributed denial of service", "هجوم حجب الخدمة الموزع", 2, 0],
      ["digital forensics timeline", "الجدول الزمني للتحقيق الرقمي", 3, 3],
      ["hash checksum verification", "التحقق من بصمة الملف", 2, 2],
      ["least privilege policy", "سياسة أقل صلاحية ممكنة", 2, 4],
      ["threat intelligence feed", "مؤشرات التهديدات السيبرانية", 3, 3],
      ["SSL certificate renewal", "تجديد شهادة الأمان", 2, 2],
      ["malware sandbox analysis", "تحليل البرمجيات الخبيثة بعزل", 3, 3],
      ["access control list", "قائمة التحكم بالوصول", 2, 0],
      ["password hashing salt", "تمليح تشفير كلمات المرور", 3, 2],
      ["data breach notification", "الإبلاغ عن خرق البيانات", 2, 4],
      ["network segmentation rule", "قاعدة تقسيم الشبكة الأمني", 3, 0],
    ],
    directSentences: [
      ["Enable multi-factor authentication on all administrative accounts.", "فعّل المصادقة متعددة العوامل على جميع حسابات الإدارة.", 1, 2],
      ["Patch critical vulnerabilities within twenty-four hours of disclosure.", "عالج الثغرات الحرجة خلال أربع وعشرين ساعة من الإعلان عنها.", 2, 1],
      ["Isolate infected endpoints immediately to stop ransomware spread.", "اعزل الأجهزة المصابة فوراً لإيقاف انتشار برمجيات الفدية.", 2, 3],
      ["Enforce least privilege access across internal databases.", "طبّق سياسة أقل صلاحية على قواعد البيانات الداخلية.", 2, 4],
    ],
  },
  {
    id: "it-networking",
    domain: "tech",
    nameAr: "تقنية المعلومات والشبكات",
    nameEn: "IT & Networking",
    taglineAr: "إدارة الأنظمة، الموجهات والمبدلات، البروتوكولات والدعم التقني",
    categories: ["التوجيه والتبديل", "بروتوكولات الشبكة", "إدارة الخوادم", "الدعم الفني والصيانة", "الألياف والبنية التحتية"],
    terms: [
      ["subnet mask calculation", "حساب قناع الشبكة الفرعية", 2, 0],
      ["VLAN trunk configuration", "إعداد مسار الشبكات الافتراضية", 3, 0],
      ["dynamic routing protocol", "بروتوكول التوجيه الديناميكي", 3, 1],
      ["domain name resolution", "ترجمة أسماء النطاقات DNS", 2, 1],
      ["DHCP address lease", "تأجير عنوان الشبكة التلقائي", 2, 1],
      ["fiber optic patch panel", "لوحة ربط الألياف الضوئية", 2, 4],
      ["load balancer cluster", "تجمع موازن الأحمال", 3, 2],
      ["active directory domain", "دليل إدارة المستخدمين المركزي", 2, 2],
      ["virtual machine snapshot", "لقطة حفظ للآلة الافتراضية", 2, 2],
      ["backup disaster recovery", "النسخ الاحتياطي والتعافي من الكوارث", 2, 2],
      ["packet loss diagnostics", "تشخيص فقدان حزم البيانات", 2, 3],
      ["ping latency benchmark", "قياس زمن استجابة الشبكة", 1, 3],
      ["rack server cooling", "تبريد خزانات الخوادم", 2, 4],
      ["uninterruptible power supply", "مزود الطاقة غير المنقطع UPS", 2, 4],
      ["TCP handshake connection", "مصافحة الاتصال الشبكي TCP", 3, 1],
      ["port forwarding rule", "قاعدة توجيه المنافذ", 2, 0],
      ["wireless access point", "نقطة الاتصال اللاسلكية", 1, 4],
      ["network switch firmware", "النظام التشغيلي لمبدل الشبكة", 2, 0],
      ["remote desktop support", "الدعم الفني عن بُعد", 1, 3],
      ["RAID storage redundancy", "تكرار مصفوفة أقراص التخزين", 3, 2],
      ["bandwidth utilization chart", "مخطط استهلاك سعة الشبكة", 2, 3],
      ["gateway default route", "المسار الافتراضي للبوابة", 2, 0],
      ["ethernet RJ45 crimping", "كبس كابل الشبكة", 1, 4],
      ["SLA uptime guarantee", "اتفاقية نسبة جاهزية الخدمة", 2, 3],
      ["system log rotation", "تدوير سجلات النظام", 3, 2],
      ["hardware asset inventory", "جرد الأجهزة والمعدات التقنية", 1, 3],
    ],
    directSentences: [
      ["Verify the subnet mask and default gateway on the router.", "تحقق من قناع الشبكة والبوابة الافتراضية في الموجه.", 2, 0],
      ["Schedule automated daily backups for all production servers.", "جدول نسخاً احتياطياً يومياً آلياً لجميع خوادم الإنتاج.", 1, 2],
      ["Check the fiber patch cord if packet loss exceeds normal thresholds.", "افحص كابل الألياف الضوئية إذا تجاوز فقدان الحزم الحد الطبيعي.", 2, 4],
      ["Test failover switching on the backup power supply unit.", "اختبر التحويل التلقائي لوحدة الطاقة الاحتياطية.", 2, 4],
    ],
  },
  {
    id: "web-mobile-dev",
    domain: "tech",
    nameAr: "تطوير الويب والتطبيقات",
    nameEn: "Web & Mobile Development",
    taglineAr: "واجهات المستخدم، البرمجة الخلفية، تطبيقات الهواتف وجودة الأداء",
    categories: ["واجهات المستخدم Frontend", "البرمجة الخلفية Backend", "تطبيقات الهواتف Mobile", "واجهات البرمجة APIs", "الاختبار والنشر"],
    terms: [
      ["responsive layout grid", "شبكة التصميم المتجاوب", 1, 0],
      ["state management store", "مخزن إدارة الحالة", 2, 0],
      ["component lifecycle hook", "خطاف دورة حياة المكون", 3, 0],
      ["RESTful API endpoint", "نقطة نهاية واجهة البرمجة", 2, 3],
      ["JSON payload validation", "التحقق من حزمة البيانات", 2, 3],
      ["authentication JWT token", "رمز المصادقة الرقمي JWT", 3, 1],
      ["database query indexing", "فهرسة استعلامات قاعدة البيانات", 3, 1],
      ["asynchronous promise queue", "طابور العمليات غير المتزامنة", 3, 1],
      ["push notification service", "خدمة الإشعارات الفورية", 2, 2],
      ["offline local caching", "التخزين المؤقت للعمل دون إنترنت", 2, 2],
      ["mobile gesture navigation", "التنقل بالإيماءات في الهاتف", 2, 2],
      ["semantic HTML accessibility", "إمكانية الوصول الدلالية للويب", 2, 0],
      ["server-side rendering speed", "سرعة التصيير من جهة الخادم", 3, 1],
      ["cross-browser compatibility", "التوافق مع مختلف المتصفحات", 2, 0],
      ["unit and integration tests", "اختبارات الوحدات والتكامل", 2, 4],
      ["code bundle minification", "ضغط وتقليص حزمة الشيفرة", 3, 4],
      ["rate limiting middleware", "وسيط تحديد معدل الطلبات", 3, 3],
      ["webhook event listener", "مستمع أحداث الروابط التلقائية", 3, 3],
      ["progressive web manifest", "ملف تطبيق الويب التقدمي", 2, 0],
      ["app store release build", "بناء نسخة النشر للمتجر", 2, 2],
      ["pagination cursor query", "استعلام تقسيم الصفحات بالمؤشر", 3, 1],
      ["CSS theme variables", "متغيرات الألوان والسمات", 1, 0],
      ["error boundary fallback", "شاشة احتواء الأخطاء البرمجية", 2, 0],
      ["memory leak profiling", "رصد تسرب الذاكرة", 3, 4],
      ["biometric app login", "تسجيل الدخول بالبصمة", 2, 2],
      ["WebSocket live stream", "اتصال البث المباشر الفوري", 3, 3],
    ],
    directSentences: [
      ["Optimize mobile images to improve page loading speed.", "حسّن صور الهاتف لتسريع تحميل الصفحة.", 1, 0],
      ["Validate incoming JSON payloads on every backend endpoint.", "تحقق من صحة البيانات الواردة في كل نقطة برمجية خلفية.", 2, 3],
      ["Run automated integration tests before releasing the mobile update.", "شغّل اختبارات التكامل الآلية قبل إطلاق تحديث التطبيق.", 2, 4],
      ["Cache essential user data locally for seamless offline browsing.", "خزّن البيانات الأساسية محلياً لتصفح سلس دون إنترنت.", 2, 2],
    ],
  },
  {
    id: "cloud-devops",
    domain: "tech",
    nameAr: "الحوسبة السحابية",
    nameEn: "Cloud & DevOps",
    taglineAr: "الحاويات، التكامل المستمر CI/CD، البنية البرمجية والمراقبة السحابية",
    categories: ["الحاويات وKubernetes", "التكامل والنشر المستمر", "البنية كشيفرة IaC", "المراقبة والسجلات", "الشبكات السحابية"],
    terms: [
      ["Docker container image", "صورة حاوية التطبيقات Docker", 2, 0],
      ["Kubernetes pod autoscaling", "التوسع التلقائي لوحدات Kubernetes", 3, 0],
      ["continuous integration pipeline", "خط التكامل المستمر", 2, 1],
      ["zero-downtime blue-green deploy", "النشر دون توقف للخدمة", 3, 1],
      ["infrastructure as code template", "قالب البنية التحتية كشيفرة", 3, 2],
      ["object storage bucket", "حاوية تخزين الكائنات السحابية", 2, 4],
      ["serverless cloud function", "دالة سحابية بلا خادم", 2, 2],
      ["telemetry metrics dashboard", "لوحة قياس ومراقبة الأداء", 2, 3],
      ["distributed request tracing", "تتبع الطلبات الموزع", 3, 3],
      ["cloud IAM permission role", "دور صلاحيات الهوية السحابية", 3, 4],
      ["environment secrets manager", "مدير مفاتيح وأسرار البيئة", 2, 1],
      ["multi-region high availability", "التوفر العالي متعدد المناطق", 3, 4],
      ["artifact container registry", "مستودع صور الحاويات", 2, 0],
      ["rolling version rollback", "التراجع الآمن عن الإصدار", 2, 1],
      ["health check readiness probe", "فحص جاهزية الحاوية للعمل", 3, 0],
      ["virtual private cloud peering", "ربط الشبكات السحابية الخاصة", 3, 4],
      ["cost quota billing alert", "تنبيه حد كلفة الاستهلاك السحابي", 2, 3],
      ["immutable server image", "صورة خادم ثابتة غير قابلة للتعديل", 3, 2],
      ["centralized log aggregation", "تجميع السجلات المركزي", 3, 3],
      ["CDN edge caching network", "شبكة توزيع المحتوى الطرفية", 2, 4],
      ["automated canary release", "الإطلاق التدريجي الاختباري", 3, 1],
      ["persistent storage volume", "قرص تخزين دائم للحاويات", 3, 0],
      ["terraform state locking", "قفل حالة البنية التحتية", 4, 2],
      ["service mesh traffic proxy", "وسيط توجيه حركة الخدمات", 4, 4],
      ["incident uptime alert", "تنبيه انقطاع الجاهزية", 2, 3],
      ["automated schema migration", "ترحيل بنية قاعدة البيانات آلياً", 3, 1],
    ],
    directSentences: [
      ["Store API keys inside the secrets manager instead of source files.", "احفظ المفاتيح السرية في مدير الأسرار وليس داخل الملفات البرمجية.", 2, 1],
      ["Configure horizontal pod autoscaling based on CPU utilization.", "اضبط التوسع الأفقي التلقائي بناءً على استهلاك المعالج.", 3, 0],
      ["Use readiness probes so traffic reaches only healthy containers.", "استخدم فحوصات الجاهزية لتوجيه الطلبات إلى الحاويات السليمة فقط.", 3, 0],
      ["Verify the rollback plan before starting any production deployment.", "تحقق من خطة التراجع قبل بدء أي نشر على بيئة الإنتاج.", 2, 1],
    ],
  },
  {
    id: "graphic-motion-design",
    domain: "tech",
    nameAr: "التصميم الجرافيكي والموشن",
    nameEn: "Graphic & Motion Design",
    taglineAr: "الهوية البصرية، التايبوغرافيا، تصميم الواجهات والتحريك الإبداعي",
    categories: ["الهوية البصرية والشعارات", "التايبوغرافيا والألوان", "الموشن والتحريك", "تصميم المنتجات الرقمية", "الطباعة والإخراج"],
    terms: [
      ["brand visual identity guide", "دليل الهوية البصرية للعلامة", 2, 0],
      ["vector logo scalability", "مرونة تكبير الشعار المتجهي", 2, 0],
      ["typography hierarchy scale", "تدرج أحجام الخطوط البصري", 2, 1],
      ["kerning and leading spacing", "ضبط المسافة بين الحروف والأسطر", 3, 1],
      ["color contrast accessibility ratio", "نسبة تباين الألوان لوضوح القراءة", 2, 1],
      ["CMYK print color profile", "ملف ألوان الطباعة CMYK", 2, 4],
      ["keyframe easing curve", "منحنى نعومة حركة الإطارات", 3, 2],
      ["storyboard frame sequence", "تسلسل لوحة القصة المصورة", 2, 2],
      ["wireframe user flow", "مخطط تدفق تجربة المستخدم", 2, 3],
      ["interactive Figma prototype", "نموذج تفاعلي لتصميم الواجهات", 2, 3],
      ["bleed and trim print margin", "هوامش القص والزيادة للطباعة", 3, 4],
      ["grid alignment system", "نظام محاذاة الشبكة البصرية", 2, 0],
      ["alpha channel transparency", "قناة الشفافية الخلفية", 3, 2],
      ["render queue export codec", "صيغة التصدير في معالج الفيديو", 3, 2],
      ["moodboard visual direction", "لوحة الإلهام والتوجه البصري", 2, 0],
      ["negative space balance", "توازن المساحة السلبية البيضاء", 3, 1],
      ["micro-interaction animation", "حركات التفاعل الدقيقة", 2, 3],
      ["high-resolution packaging mockup", "نموذج عرض التغليف عالي الدقة", 2, 4],
      ["SVG icon stroke consistency", "تناسق سماكة خطوط الأيقونات", 2, 3],
      ["bezier path anchor handle", "مقبض مسار الرسم المنحني", 3, 0],
      ["palette harmonious saturation", "تناسق تشبع لوحة الألوان", 2, 1],
      ["frame rate sixty FPS", "معدل ستين إطاراً في الثانية", 2, 2],
      ["serif and sans-serif pairing", "توافق الخطوط المزخرفة والبسيطة", 3, 1],
      ["design system component token", "رموز مكونات نظام التصميم", 3, 3],
      ["print-ready PDF preflight", "فحص ملف الطباعة النهائي", 3, 4],
      ["kinetic typography animation", "تحريك النصوص الإبداعي", 3, 2],
    ],
    directSentences: [
      ["Maintain clear contrast between foreground text and background colors.", "حافظ على تباين واضح بين لون النص ولون الخلفية.", 2, 1],
      ["Include three-millimeter bleed margins before sending artwork to print.", "أضف هوامش زيادة ثلاثة مليمتر قبل إرسال التصميم للمطبعة.", 3, 4],
      ["Apply smooth easing curves to all motion keyframes.", "طبّق منحنيات حركة ناعمة على جميع إطارات التحريك.", 3, 2],
      ["Test interactive prototypes with real users before final handoff.", "اختبر النماذج التفاعلية مع مستخدمين فعليين قبل التسليم.", 2, 3],
    ],
  },
  {
    id: "law-legal",
    domain: "business",
    nameAr: "القانون والمحاماة",
    nameEn: "Law & Legal Practice",
    taglineAr: "العقود التجارية، المرافعات، التحكيم الدولي والقانون المدني",
    categories: ["العقود والاتفاقيات", "التقاضي والمرافعات", "القانون التجاري والشركات", "التحكيم والوساطة", "الحقوق والملكية الفكرية"],
    terms: [
      ["binding legal contract", "عقد قانوني ملزم", 2, 0],
      ["indemnity liability clause", "بند التعويض والمسؤولية القانونية", 3, 0],
      ["force majeure provision", "شرط القوة القاهرة", 3, 0],
      ["non-disclosure agreement NDA", "اتفاقية عدم الإفصاح", 2, 0],
      ["power of attorney document", "سند الوكالة القانونية", 2, 1],
      ["court summons hearing", "جلسة استدعاء المحكمة", 2, 1],
      ["burden of proof standard", "معيار عبء الإثبات", 3, 1],
      ["appellate court verdict", "حكم محكمة الاستئناف", 3, 1],
      ["articles of incorporation", "عقد تأسيس الشركة", 3, 2],
      ["shareholder fiduciary duty", "الواجب الائتماني تجاه المساهمين", 4, 2],
      ["commercial arbitration tribunal", "هيئة التحكيم التجاري", 3, 3],
      ["out-of-court settlement offer", "عرض تسوية ودية خارج المحكمة", 2, 3],
      ["intellectual property trademark", "العلامة التجارية والملكية الفكرية", 2, 4],
      ["patent infringement claim", "دعوى انتهاك براءة اختراع", 3, 4],
      ["breach of contract notice", "إشعار الإخلال بالعقد", 2, 0],
      ["governing jurisdiction law", "القانون واجب التطبيق والاختصاص", 3, 0],
      ["statutory limitation period", "مدة التقادم القانوني", 3, 1],
      ["due diligence investigation", "الفحص القانوني النافي للجهالة", 3, 2],
      ["witness sworn testimony", "شهادة الشاهد تحت القسم", 2, 1],
      ["bailiff legal service", "التبليغ القضائي الرسمي", 3, 1],
      ["copyright licensing terms", "شروط ترخيص حقوق النشر", 2, 4],
      ["employment termination severance", "مكافأة نهاية الخدمة عند الإنهاء", 2, 2],
      ["escrow guarantee release", "تحرير ضمان حساب الأمانة", 3, 0],
      ["anti-money laundering compliance", "الامتثال لمكافحة غسل الأموال", 3, 2],
      ["mediation confidentiality rule", "قاعدة سرية جلسات الوساطة", 3, 3],
      ["notarized authentic deed", "محرر رسمي موثق بالعدل", 2, 0],
    ],
    directSentences: [
      ["Review the indemnity clause carefully before signing the agreement.", "راجع بند التعويض بدقة قبل التوقيع على الاتفاقية.", 2, 0],
      ["Both parties agreed to settle commercial disputes through arbitration.", "اتفق الطرفان على تسوية النزاعات التجارية عبر التحكيم.", 2, 3],
      ["Register the company trademark to prevent unauthorized usage.", "سجّل العلامة التجارية للشركة لمنع أي استخدام غير مصرح به.", 2, 4],
      ["Submit documentary evidence before the statutory deadline expires.", "قدّم الأدلة المستندية قبل انتهاء المهلة القانونية.", 2, 1],
    ],
  },
  {
    id: "accounting-finance",
    domain: "business",
    nameAr: "المحاسبة والمالية",
    nameEn: "Accounting & Finance",
    taglineAr: "القوائم المالية، التدقيق المحاسبي، الموازنات، الضرائب والتمويل",
    categories: ["القوائم والتقارير المالية", "المحاسبة اليومية والقيود", "التدقيق والرقابة", "الموازنة والتكاليف", "الضرائب والاستثمار"],
    terms: [
      ["balance sheet statement", "قائمة المركز المالي (الميزانية)", 2, 0],
      ["income profit and loss", "قائمة الدخل والأرباح والخسائر", 2, 0],
      ["cash flow statement", "قائمة التدفقات النقدية", 2, 0],
      ["accounts receivable ledger", "دفتر حسابات الذمم المدينة", 2, 1],
      ["accounts payable aging", "أعمار حسابات الذمم الدائنة", 2, 1],
      ["double-entry bookkeeping", "نظام القيد المزدوج المحاسبي", 2, 1],
      ["accrual basis accounting", "المحاسبة على أساس الاستحقاق", 3, 1],
      ["asset depreciation schedule", "جدول إهلاك الأصول الثابتة", 2, 1],
      ["internal audit control", "الرقابة والتدقيق الداخلي", 2, 2],
      ["bank statement reconciliation", "تسوية كشف الحساب البنكي", 2, 2],
      ["quarterly variance analysis", "تحليل الانحرافات ربع السنوي", 3, 3],
      ["break-even sales point", "نقطة التعادل للمبيعات", 2, 3],
      ["gross profit margin", "هامش الربح الإجمالي", 2, 0],
      ["return on investment ROI", "العائد على الاستثمار", 2, 4],
      ["working capital liquidity", "سيولة رأس المال العامل", 3, 4],
      ["corporate tax filing", "الإقرار الضريبي للشركات", 2, 4],
      ["value added tax VAT", "ضريبة القيمة المضافة", 1, 4],
      ["IFRS international standard", "المعايير الدولية للتقارير المالية", 3, 0],
      ["general ledger trial balance", "ميزان المراجعة للأستاذ العام", 2, 1],
      ["payroll tax deduction", "استقطاع ضريبة الرواتب", 2, 4],
      ["capital expenditure CAPEX", "النفقات الرأسمالية", 3, 3],
      ["operating expense budget", "موازنة المصروفات التشغيلية", 2, 3],
      ["external auditor opinion", "رأي مدقق الحسابات الخارجي", 3, 2],
      ["amortization intangible asset", "إطفاء الأصول غير الملموسة", 3, 1],
      ["dividend payout ratio", "نسبة توزيع الأرباح", 3, 4],
      ["petty cash voucher", "سند صرف النثرية", 1, 1],
    ],
    directSentences: [
      ["Reconcile bank statements at the end of every accounting month.", "طابق كشوفات الحساب البنكي في نهاية كل شهر محاسبي.", 2, 2],
      ["Calculate the break-even point before approving the product budget.", "احسب نقطة التعادل قبل اعتماد موازنة المنتج.", 2, 3],
      ["Record accrued expenses accurately to keep financial statements compliant.", "سجّل المصروفات المستحقة بدقة لضمان مطابقة القوائم المالية.", 3, 1],
      ["Maintain supporting invoices for all quarterly tax filings.", "احتفظ بالفواتير المؤيدة لجميع الإقرارات الضريبية.", 2, 4],
    ],
  },
  {
    id: "business-management",
    domain: "business",
    nameAr: "إدارة الأعمال والموارد",
    nameEn: "Business & HR Management",
    taglineAr: "القيادة الإدارية، مؤشرات الأداء KPIs، الموارد البشرية وإدارة المشاريع",
    categories: ["التخطيط الاستراتيجي", "الموارد البشرية والتوظيف", "إدارة المشاريع", "العمليات والجودة", "القيادة والتفاوض"],
    terms: [
      ["key performance indicator", "مؤشر الأداء الرئيسي KPI", 2, 0],
      ["SWOT strategic matrix", "تحليل نقاط القوة والضعف والفرص", 2, 0],
      ["annual operational roadmap", "خارطة الطريق التشغيلية السنوية", 2, 0],
      ["talent acquisition pipeline", "مسار استقطاب الكفاءات", 2, 1],
      ["employee onboarding checklist", "قائمة تهيئة الموظف الجديد", 1, 1],
      ["annual performance appraisal", "تقييم الأداء السنوي", 2, 1],
      ["project scope baseline", "نطاق المشروع المرجعي", 2, 2],
      ["critical path milestone", "محطة المسار الحرج للمشروع", 3, 2],
      ["stakeholder alignment meeting", "اجتماع مواءمة أصحاب المصلحة", 2, 2],
      ["standard operating procedure", "إجراء التشغيل القياسي SOP", 2, 3],
      ["continuous process improvement", "التحسين المستمر للعمليات", 2, 3],
      ["executive decision delegation", "تفويض الصلاحيات الإدارية", 2, 4],
      ["conflict resolution session", "جلسة فض النزاعات المهنية", 2, 4],
      ["retention turnover rate", "معدل دوران واستبقاء الموظفين", 2, 1],
      ["cross-functional team sprint", "تعاون الفرق متعددة التخصصات", 2, 2],
      ["quarterly board presentation", "العرض الربع سنوي لمجلس الإدارة", 2, 0],
      ["employee compensation package", "حزمة الرواتب والمزايا الوظيفية", 2, 1],
      ["risk mitigation register", "سجل تخفيف مخاطر المشروع", 3, 2],
      ["customer satisfaction benchmark", "معيار قياس رضا العملاء", 2, 3],
      ["change management rollout", "تطبيق إدارة التغيير المؤسسي", 3, 0],
      ["resource capacity planning", "تخطيط طاقة الموارد المتاحة", 3, 2],
      ["succession leadership plan", "خطة التعاقب الوظيفي والقيادي", 3, 1],
      ["lean workflow bottleneck", "اختناق سير العمل الرشيق", 3, 3],
      ["contract renewal negotiation", "مفاوضات تجديد العقود", 2, 4],
      ["corporate governance charter", "ميثاق الحوكمة المؤسسية", 3, 0],
      ["team productivity metric", "مقياس إنتاجية الفريق", 2, 3],
    ],
    directSentences: [
      ["Define clear key performance indicators for every department goal.", "حدّد مؤشرات أداء واضحة لكل هدف من أهداف الأقسام.", 2, 0],
      ["Prevent scope creep by approving project changes formally.", "امنع تمدد نطاق المشروع باعتماد التغييرات رسمياً.", 2, 2],
      ["Provide structured onboarding during the employee's first ninety days.", "قدّم تهيئة منظمة للموظف خلال أول تسعين يوماً.", 2, 1],
      ["Review the risk register weekly with all project stakeholders.", "راجع سجل المخاطر أسبوعياً مع أصحاب المصلحة.", 2, 2],
    ],
  },
  {
    id: "marketing-ecommerce",
    domain: "business",
    nameAr: "التسويق والتجارة الإلكترونية",
    nameEn: "Marketing & E-Commerce",
    taglineAr: "التسويق الرقمي، التحويلات، تحسين محركات البحث وإدارة المتاجر",
    categories: ["التسويق الرقمي والإعلانات", "تحسين محركات البحث SEO", "المتاجر والتحويلات", "المحتوى والعلامة", "تحليلات المبيعات"],
    terms: [
      ["conversion rate optimization", "تحسين معدل التحويل الشرائي", 2, 2],
      ["customer acquisition cost", "تكلفة اكتساب العميل الواحد", 2, 4],
      ["customer lifetime value", "القيمة الدائمة للعميل", 2, 4],
      ["search engine optimization", "تحسين الظهور في محركات البحث", 1, 1],
      ["organic keyword ranking", "ترتيب الكلمات المفتاحية المجاني", 2, 1],
      ["return on ad spend", "العائد على الإنفاق الإعلاني", 2, 0],
      ["click-through rate CTR", "نسبة النقر إلى الظهور", 2, 0],
      ["target audience segmentation", "تقسيم الجمهور المستهدف", 2, 0],
      ["abandoned cart recovery", "استرجاع سلات التسوق المتروكة", 2, 2],
      ["checkout funnel drop-off", "التسرب في خطوات إتمام الشراء", 3, 2],
      ["email automation sequence", "سلسلة البريد الإلكتروني التلقائية", 2, 0],
      ["social media engagement", "التفاعل على منصات التواصل", 1, 3],
      ["brand positioning statement", "رسالة تموضع العلامة التجارية", 3, 3],
      ["A/B split landing test", "اختبار مقارنة صفحتي الهبوط", 2, 2],
      ["backlink domain authority", "قوة الروابط الخلفية للموقع", 3, 1],
      ["product upsell bundle", "حزمة بيع المنتجات التكميلية", 2, 2],
      ["influencer campaign brief", "ملخص حملة المؤثرين", 2, 3],
      ["average order value", "متوسط قيمة الطلب الشرائي", 2, 4],
      ["retention loyalty program", "برنامج ولاء واحتفاظ العملاء", 2, 4],
      ["pay-per-click bidding", "المزايدة بالإعلان مقابل النقرة", 2, 0],
      ["mobile checkout speed", "سرعة إتمام الدفع بالهاتف", 1, 2],
      ["content editorial calendar", "جدول نشر المحتوى التسويقي", 2, 3],
      ["retargeting pixel event", "إشارة تتبع إعادة الاستهداف", 3, 0],
      ["market demand trend", "اتجاه الطلب في السوق", 2, 4],
      ["product description copywriting", "كتابة وصف المنتجات التسويقي", 2, 3],
      ["cash on delivery conversion", "نسبة الدفع عند الاستلام", 2, 2],
    ],
    directSentences: [
      ["Measure return on ad spend before scaling campaign budgets.", "قِس العائد على الإنفاق الإعلاني قبل زيادة ميزانية الحملات.", 2, 0],
      ["Send an automated reminder to recover abandoned shopping carts.", "أرسل تذكيراً تلقائياً لاستعادة سلات الشراء المتروكة.", 2, 2],
      ["Simplify the checkout form to reduce customer drop-off.", "بسّط نموذج الدفع لتقليل خروج العملاء قبل إتمام الطلب.", 1, 2],
      ["Conduct keyword research to rank higher in organic search.", "أجرِ بحث الكلمات المفتاحية لتحسين الظهور المجاني في البحث.", 2, 1],
    ],
  },
  {
    id: "economics-banking",
    domain: "business",
    nameAr: "الاقتصاد والمصارف",
    nameEn: "Economics & Banking",
    taglineAr: "السياسات النقدية، التضخم، أسواق المال، الاعتمادات والتمويل المصرفي",
    categories: ["الاقتصاد الكلي", "العمليات المصرفية", "الائتمان والقروض", "الأسواق المالية", "التجارة الدولية"],
    terms: [
      ["gross domestic product GDP", "الناتج المحلي الإجمالي", 2, 0],
      ["inflation consumer index", "مؤشر تضخم أسعار المستهلك", 2, 0],
      ["central bank interest rate", "سعر فائدة البنك المركزي", 2, 0],
      ["monetary tightening policy", "سياسة التشديد النقدي", 3, 0],
      ["foreign exchange reserve", "احتياطي العملات الأجنبية", 2, 0],
      ["letter of credit LC", "خطاب الاعتماد المستندي", 3, 4],
      ["SWIFT wire transfer", "التحويل المصرفي الدولي سويفت", 2, 1],
      ["credit risk underwriting", "تقييم مخاطر الائتمان المصرفي", 3, 2],
      ["collateral mortgage guarantee", "ضمان الرهن العقاري للقرض", 2, 2],
      ["non-performing loan ratio", "نسبة القروض المتعثرة", 3, 2],
      ["capital adequacy ratio", "نسبة كفاية رأس المال المصرفي", 4, 1],
      ["sovereign government bond", "سندات الدين الحكومية السيادية", 3, 3],
      ["equity stock dividend", "أرباح أسهم الشركات", 2, 3],
      ["portfolio diversification hedge", "التحوط بتنويع المحفظة الاستثمارية", 3, 3],
      ["balance of trade surplus", "فائض الميزان التجاري", 2, 4],
      ["know your customer KYC", "قاعدة اعرف عميلك المصرفية", 2, 1],
      ["fiscal deficit financing", "تمويل العجز المالي للموازنة", 3, 0],
      ["supply and demand equilibrium", "توازن العرض والطلب", 1, 0],
      ["loan amortization schedule", "جدول سداد أقساط القرض", 3, 2],
      ["exchange rate volatility", "تقلبات سعر الصرف", 2, 4],
      ["treasury bill maturity", "استحقاق أذونات الخزانة", 3, 3],
      ["clearing house settlement", "تسوية غرفة المقاصة المصرفية", 3, 1],
      ["commercial tariff duty", "الرسوم الجمركية التجارية", 2, 4],
      ["purchasing power parity", "تعادل القوة الشرائية", 3, 0],
      ["microfinance small credit", "التمويل الأصغر للمشاريع", 2, 2],
      ["liquidity coverage reserve", "احتياطي تغطية السيولة", 3, 1],
    ],
    directSentences: [
      ["Verify customer identity documents under strict KYC banking rules.", "تحقق من مستندات العميل وفق قواعد اعرف عميلك المصرفية.", 2, 1],
      ["Issue an irrevocable letter of credit to secure international trade.", "أصدر خطاب اعتماد غير قابل للإلغاء لتأمين التجارة الدولية.", 3, 4],
      ["Monitor inflation trends before adjusting central interest rates.", "راقب اتجاهات التضخم قبل تعديل أسعار الفائدة.", 2, 0],
      ["Diversify investment assets across bonds and equities to lower risk.", "نوّع الأصول الاستثمارية بين السندات والأسهم لتقليل المخاطر.", 3, 3],
    ],
  },
  {
    id: "logistics-supply-chain",
    domain: "business",
    nameAr: "اللوجستيك وسلاسل الإمداد",
    nameEn: "Logistics & Supply Chain",
    taglineAr: "الشحن البحري والجوي، إدارة المستودعات، التخليص الجمركي والتوريد",
    categories: ["إدارة المخزون والمستودعات", "الشحن والنقل الدولي", "التخليص الجمركي", "المشتريات والموردين", "تخطيط التوريد"],
    terms: [
      ["bill of lading document", "بوليصة الشحن البحري", 2, 1],
      ["customs clearance manifest", "بيان التخليص الجمركي", 2, 2],
      ["warehouse inventory turnover", "معدل دوران مخزون المستودع", 2, 0],
      ["first-in first-out FIFO", "نظام الوارد أولاً يصرف أولاً", 2, 0],
      ["freight forwarder booking", "حجز وكيل الشحن الدولي", 2, 1],
      ["container twenty-foot TEU", "حاوية شحن قياسية 20 قدم", 2, 1],
      ["cold chain temperature log", "سجل حرارة سلسلة التبريد", 2, 0],
      ["last-mile delivery route", "مسار التوصيل للوجهة الأخيرة", 2, 1],
      ["procurement purchase order", "أمر الشراء التوريدي", 1, 3],
      ["vendor lead time SLA", "مدة التوريد المتفق عليها مع المورد", 2, 3],
      ["safety stock reorder level", "حد إعادة الطلب لمخزون الأمان", 2, 0],
      ["barcode pallet tracking", "تتبع الطبليات بالباركود", 1, 0],
      ["incoterms FOB and CIF", "شروط التجارة الدولية FOB وCIF", 3, 2],
      ["demand forecasting plan", "خطة التنبؤ بحجم الطلب", 2, 4],
      ["cross-docking transfer", "التحميل العابر المباشر دون تخزين", 3, 0],
      ["certificate of origin", "شهادة المنشأ الجمركية", 2, 2],
      ["fleet GPS dispatch", "توجيه أسطول النقل بالتتبع", 2, 1],
      ["reverse logistics return", "اللوجستيك العكسي للمرتجعات", 3, 4],
      ["supplier quality audit", "تدقيق جودة الموردين", 2, 3],
      ["airway freight cargo", "الشحن الجوي للبضائع", 1, 1],
      ["demurrage port storage fee", "رسوم تأخير الحاويات بالميناء", 3, 2],
      ["cycle count stock check", "الجرد الدوري المستمر للمخزون", 2, 0],
      ["bottleneck capacity delay", "تأخير بسبب اختناق السعة", 2, 4],
      ["pallet forklift staging", "تجهيز الطبليات بالرافعة الشوكية", 1, 0],
      ["single-source supplier risk", "مخاطر الاعتماد على مورد واحد", 3, 3],
      ["real-time shipment tracking", "تتبع الشحنة بالزمن الحقيقي", 1, 1],
    ],
    directSentences: [
      ["Prepare the commercial invoice and certificate of origin before shipping.", "جهّز الفاتورة التجارية وشهادة المنشأ قبل الشحن.", 2, 2],
      ["Maintain safety stock levels for critical items with long lead times.", "حافظ على مخزون أمان للسلع الحرجة ذات فترات التوريد الطويلة.", 2, 0],
      ["Monitor cold chain sensors continuously for perishable cargo.", "راقب حساسات التبريد باستمرار للشحنات سريعة التلف.", 2, 0],
      ["Confirm Incoterms responsibilities between buyer and seller early.", "حدّد مسؤوليات الشحن الدولية بين المشتري والبائع مبكراً.", 3, 2],
    ],
  },
  {
    id: "psychology",
    domain: "sciences",
    nameAr: "علم النفس والصحة النفسية",
    nameEn: "Psychology & Mental Health",
    taglineAr: "العلاج المعرفي السلوكي، القياس النفسي، النمو والسلوك التنظيمي",
    categories: ["العلاج النفسي السريري", "علم النفس المعرفي", "علم نفس النمو والأسرة", "القياس والاختبارات", "الصحة النفسية والضغوط"],
    terms: [
      ["cognitive behavioral therapy", "العلاج المعرفي السلوكي CBT", 2, 0],
      ["emotional regulation skill", "مهارة تنظيم الانفعالات", 2, 0],
      ["panic attack grounding", "تهدئة نوبة الهلع بالتركيز", 2, 0],
      ["working memory capacity", "سعة الذاكرة العاملة", 2, 1],
      ["attention deficit screening", "فحص تشتت الانتباه", 2, 3],
      ["child developmental stage", "مرحلة النمو النفسي للطفل", 1, 2],
      ["secure attachment style", "نمط التعلق العاطفي الآمن", 2, 2],
      ["psychometric personality scale", "مقياس الشخصية النفسي", 3, 3],
      ["burnout chronic exhaustion", "الاحتراق النفسي المهني", 2, 4],
      ["post-traumatic stress disorder", "اضطراب ما بعد الصدمة", 3, 0],
      ["mindfulness breathing exercise", "تمرين التنفس واليقظة الذهنية", 1, 4],
      ["sleep hygiene routine", "عادات النوم الصحي المنتظم", 1, 4],
      ["confirmation cognitive bias", "التحيز المعرفي التأكيدي", 3, 1],
      ["positive behavioral reinforcement", "التعزيز السلوكي الإيجابي", 2, 2],
      ["therapeutic client confidentiality", "سرية الجلسة النفسية العلاجية", 2, 0],
      ["empathy active listening", "التعاطف والاستماع الفعال", 1, 0],
      ["intrinsic goal motivation", "الدافعية الذاتية الداخلية", 2, 1],
      ["social anxiety exposure", "العلاج بالتعرض للقلق الاجتماعي", 3, 0],
      ["grief bereavement counseling", "إرشاد التعامل مع الفقد والحداد", 2, 0],
      ["psychological resilience factor", "عامل المرونة النفسية", 2, 4],
      ["depression severity inventory", "مقياس شدة الاكتئاب", 3, 3],
      ["family systemic dynamics", "ديناميكيات الأسرة التفاعلية", 3, 2],
      ["impulse control strategy", "استراتيجية ضبط الاندفاع", 2, 1],
      ["group support session", "جلسة الدعم النفسي الجماعي", 1, 4],
      ["clinical intake interview", "المقابلة النفسية التشخيصية الأولى", 2, 3],
      ["stress coping mechanism", "آلية التكيف مع الضغوط", 2, 4],
    ],
    directSentences: [
      ["Practice active listening without judgment during therapy sessions.", "مارس الاستماع الفعال دون إطلاق أحكام خلال الجلسات العلاجية.", 2, 0],
      ["Identify negative automatic thoughts and reframe them realistically.", "حدّد الأفكار التلقائية السلبية وأعد صياغتها بواقعية.", 2, 0],
      ["Keep all client psychological records strictly confidential.", "حافظ على سرية جميع السجلات النفسية للمستفيدين.", 2, 0],
      ["Encourage consistent sleep hygiene to reduce daytime anxiety.", "شجّع على روتين نوم منتظم لتقليل القلق النهاري.", 1, 4],
    ],
  },
  {
    id: "education-pedagogy",
    domain: "sciences",
    nameAr: "التربية وطرائق التدريس",
    nameEn: "Education & Pedagogy",
    taglineAr: "تصميم المناهج، التقييم التربوي، التعليم النشط والإرشاد الصفي",
    categories: ["المناهج والتدريس", "التقييم والاختبارات", "التعليم الإلكتروني", "إدارة الصف", "التربية الخاصة"],
    terms: [
      ["learning objective taxonomy", "تصنيف الأهداف التعليمية", 2, 0],
      ["lesson plan rubric", "مصفوفة تقييم وخطة الدرس", 2, 0],
      ["active classroom engagement", "التفاعل الصفي النشط", 1, 0],
      ["formative quiz assessment", "التقويم التكويني المرحلي", 2, 1],
      ["summative final examination", "التقييم الختامي النهائي", 2, 1],
      ["differentiated instruction strategy", "التدريس المتمايز حسب الفروق", 3, 0],
      ["interactive smartboard tool", "السبورة التفاعلية الذكية", 1, 2],
      ["blended e-learning module", "وحدة التعليم المدمج الإلكتروني", 2, 2],
      ["classroom behavior management", "إدارة السلوك داخل الصف", 2, 3],
      ["inclusive learning accommodation", "تسهيلات التعليم الدامج الشامل", 3, 4],
      ["individualized education plan", "الخطة التربوية الفردية", 3, 4],
      ["critical thinking prompt", "سؤال محفز للتفكير الناقد", 2, 0],
      ["peer group collaboration", "التعلم التعاوني بين الأقران", 2, 3],
      ["student portfolio feedback", "تغذية راجعة لملف إنجاز الطالب", 2, 1],
      ["curriculum alignment standard", "مواءمة المنهج مع المعايير", 3, 0],
      ["early literacy phonics", "تدريس القراءة والهجاء المبكر", 2, 0],
      ["project-based learning task", "التعلم القائم على المشاريع", 2, 0],
      ["academic integrity guideline", "ضوابط الأمانة العلمية", 2, 1],
      ["parent-teacher conference", "لقاء أولياء الأمور بالمعلم", 1, 3],
      ["dyslexia reading support", "دعم صعوبات القراءة", 3, 4],
      ["gamified learning badge", "شارات التحفيز بالتعلم التفاعلي", 2, 2],
      ["stem laboratory activity", "نشاط مختبر العلوم والتقنية", 2, 0],
      ["attendance progress tracker", "متابعة الحضور والتقدم الدراسي", 1, 3],
      ["constructive feedback comment", "تعليق تقويمي بنّاء", 2, 1],
      ["scaffolded guided practice", "التدريب المتدرج الموجّه", 3, 0],
      ["higher-order Bloom question", "سؤال مهارات التفكير العليا", 3, 1],
    ],
    directSentences: [
      ["Align every classroom assessment directly with stated learning objectives.", "اربط كل اختبار صفي مباشرة بأهداف التعلم المحددة.", 2, 1],
      ["Use formative checks mid-lesson to catch student misconceptions early.", "استخدم التقييم التكويني وسط الدرس لاكتشاف الأخطاء مبكراً.", 2, 1],
      ["Adapt teaching materials for diverse learning speeds inside class.", "كيّف المواد التعليمية لتناسب تفاوت سرعات التعلم في الصف.", 2, 0],
      ["Provide timely constructive feedback on all student projects.", "قدّم تغذية راجعة بنّاءة وفي وقتها لجميع مشاريع الطلبة.", 2, 1],
    ],
  },
  {
    id: "journalism-media",
    domain: "sciences",
    nameAr: "الإعلام والصحافة",
    nameEn: "Journalism & Media",
    taglineAr: "التحرير الصحفي، التغطية الإخبارية، الإذاعة، البودكاست والتحقق الرقمي",
    categories: ["التحرير وصياغة الخبر", "التقارير الاستقصائية", "الإذاعة والتلفزيون", "الإعلام الرقمي والبودكاست", "أخلاقيات المهنة والتحقق"],
    terms: [
      ["breaking news headline", "عنوان الخبر العاجل", 1, 0],
      ["inverted pyramid structure", "أسلوب الهرم المقلوب الإخباري", 2, 0],
      ["fact-checking primary source", "التحقق من المصدر الأولي للخبر", 2, 4],
      ["investigative journalism dossier", "ملف التحقيق الصحفي الاستقصائي", 3, 1],
      ["press conference briefing", "المؤتمر الصحفي الإحاطي", 1, 0],
      ["on-camera live standup", "المراسل الميداني على الهواء", 2, 2],
      ["teleprompter studio script", "نص المذيع على الملقّن الآلي", 2, 2],
      ["editorial board approval", "موافقة هيئة التحرير", 2, 0],
      ["podcast episode transcript", "النص المكتوب لحلقة البودكاست", 2, 3],
      ["interview soundbite clip", "مقتطف صوتي من المقابلة", 2, 2],
      ["right of reply statement", "بيان حق الرد الصحفي", 3, 4],
      ["anonymous whistleblower protection", "حماية المصدر المجهول", 3, 4],
      ["viral misinformation debunking", "تفنيد الأخبار المضللة المنتشرة", 2, 4],
      ["documentary B-roll footage", "لقطات الفيديو الداعمة للوثائقي", 3, 2],
      ["social media newsroom desk", "مكتب التحرير الرقمي والتواصل", 2, 3],
      ["media defamation libel check", "مراجعة التشهير والمسؤولية القانونية", 3, 4],
      ["lead paragraph summary", "الفقرة الافتتاحية الموجزة للخبر", 2, 0],
      ["field reporter press pass", "بطاقة المراسل الصحفي الميداني", 1, 1],
      ["broadcast audio mixing desk", "وحدة مزج الصوت الإذاعي", 2, 2],
      ["editorial opinion column", "عمود الرأي والمقال التحليلي", 2, 0],
      ["photojournalism caption line", "التعليق التوضيحي للصورة الصحفية", 2, 3],
      ["embargoed press release", "بيان صحفي محظور النشر قبل موعده", 3, 1],
      ["headline clickbait avoidance", "تجنب العناوين المضللة المثيرة", 2, 4],
      ["multi-platform live coverage", "تغطية مباشرة متعددة المنصات", 2, 3],
      ["archive metadata tagging", "أرشفة ووسم المواد الإخبارية", 2, 3],
      ["neutral balanced reporting", "التغطية الإخبارية المتوازنة المحايدة", 2, 4],
    ],
    directSentences: [
      ["Verify information with at least two independent sources before publishing.", "تحقق من المعلومة عبر مصدرين مستقلين على الأقل قبل النشر.", 2, 4],
      ["Put the most essential facts inside the opening lead paragraph.", "ضع أهم الحقائق في الفقرة الافتتاحية للخبر.", 2, 0],
      ["Obtain written permission before airing private interview clips.", "احصل على إذن خطي قبل بث مقاطع المقابلات الخاصة.", 2, 4],
      ["Label opinion columns clearly so readers distinguish news from commentary.", "ميّز مقالات الرأي بوضوح ليفصل القارئ بين الخبر والتعليق.", 2, 0],
    ],
  },
  {
    id: "agriculture-veterinary",
    domain: "sciences",
    nameAr: "الزراعة والطب البيطري",
    nameEn: "Agriculture & Veterinary",
    taglineAr: "إدارة المحاصيل، الري الحديث، الثروة الحيوانية وصحة الحيوانات",
    categories: ["المحاصيل والتربة", "الري والبيوت المحمية", "الوقاية والآفات", "الثروة الحيوانية", "الطب البيطري"],
    terms: [
      ["drip irrigation network", "شبكة الري بالتنقيط الحديث", 1, 1],
      ["soil pH fertility test", "فحص حموضة وخصوبة التربة", 2, 0],
      ["hydroponic greenhouse system", "نظام الزراعة المائية بالبيوت المحمية", 2, 1],
      ["nitrogen phosphorus potassium NPK", "السماد المركب NPK", 2, 0],
      ["integrated pest management", "الإدارة المتكاملة للآفات الزراعية", 3, 2],
      ["organic crop rotation", "الدورة الزراعية للمحاصيل", 2, 0],
      ["seed germination rate", "نسبة إنبات البذور", 2, 0],
      ["livestock herd vaccination", "تلقيح قطعان المواشي", 2, 4],
      ["veterinary clinical exam", "الفحص السريري البيطري", 2, 4],
      ["dairy cattle nutrition ration", "عليقة تغذية أبقار الحليب", 2, 3],
      ["poultry coop biosecurity", "الأمن الحيوي لحقول الدواجن", 3, 3],
      ["post-harvest cold storage", "التخزين المبرد بعد الحصاد", 2, 0],
      ["fungal blight spray schedule", "برنامج رش الآفات الفطرية", 2, 2],
      ["soil salinity drainage", "بزل وتقليل ملوحة التربة", 3, 0],
      ["drone precision agriculture", "الزراعة الدقيقة بالطائرات المسيرة", 3, 1],
      ["zoonotic disease quarantine", "الحجر الصحي للأمراض المشتركة", 3, 4],
      ["rumen digestive health", "صحة الهضم لدى المجترات", 3, 4],
      ["yield per hectare metric", "معدل الإنتاج لكل هكتار", 2, 0],
      ["drip emitter clog flush", "غسل وتنظيف منقطات الري", 2, 1],
      ["biological predator control", "المكافحة الحيوية بالأعداء الطبيعية", 3, 2],
      ["veterinary surgical suture", "خياطة الجروح البيطرية", 2, 4],
      ["silage fermentation feed", "أعلاف السيلاج المخمرة", 3, 3],
      ["grafted fruit rootstock", "أصل تطعيم الأشجار المثمرة", 3, 0],
      ["antibiotic withdrawal period", "فترة سحب المضاد الحيوي قبل الذبح", 3, 4],
      ["greenhouse humidity ventilation", "تهوية ورطوبة البيوت المحمية", 2, 1],
      ["animal artificial insemination", "التلقيح الاصطناعي للماشية", 3, 3],
    ],
    directSentences: [
      ["Test soil salinity and moisture before scheduling crop irrigation.", "افحص ملوحة ورطوبة التربة قبل جدولة ري المحاصيل.", 2, 0],
      ["Observe antibiotic withdrawal periods strictly in dairy livestock.", "التزم بفترة سحب المضاد الحيوي بدقة في أبقار الحليب.", 3, 4],
      ["Maintain strict biosecurity entry rules at poultry farms.", "طبّق قواعد الأمن الحيوي الصارمة عند مداخل حقول الدواجن.", 3, 3],
      ["Rotate seasonal crops annually to preserve soil nutrients naturally.", "بدّل المحاصيل الموسمية سنوياً للحفاظ على خصوبة التربة طبيعياً.", 2, 0],
    ],
  },
  {
    id: "environmental-geology",
    domain: "sciences",
    nameAr: "علوم البيئة والجيولوجيا",
    nameEn: "Environment & Geology",
    taglineAr: "الاستدامة البيئية، الموارد المائية، الطبقات الجيولوجية والطاقة النظيفة",
    categories: ["التلوث وجودة الهواء", "الموارد المائية", "الجيولوجيا والمعادن", "التغير المناخي", "تقييم الأثر البيئي"],
    terms: [
      ["environmental impact assessment", "تقييم الأثر البيئي للمشاريع", 2, 4],
      ["carbon footprint emission", "البصمة والانبعاثات الكربونية", 2, 3],
      ["air quality particulate PM2.5", "جودة الهواء والجسيمات الدقيقة", 3, 0],
      ["groundwater aquifer recharge", "تغذية المياه الجوفية", 3, 1],
      ["wastewater treatment sludge", "معالجة مياه الصرف والحمأة", 2, 1],
      ["sedimentary rock stratigraphy", "علم طبقات الصخور الرسوبية", 3, 2],
      ["seismic fault line survey", "مسح الصدوع الزلزالية", 3, 2],
      ["mineral core sample assay", "فحص عينات الصخور المعدنية", 3, 2],
      ["solar renewable transition", "التحول نحو الطاقة الشمسية المتجددة", 2, 3],
      ["hazardous waste containment", "احتواء النفايات الخطرة", 2, 0],
      ["ecosystem biodiversity index", "مؤشر التنوع البيولوجي البيئي", 3, 4],
      ["soil erosion prevention", "منع تعرية وانجراف التربة", 2, 2],
      ["desalination brine discharge", "تصريف محاليل تحلية المياه", 3, 1],
      ["greenhouse gas inventory", "جرد غازات الاحتباس الحراري", 3, 3],
      ["GIS satellite land mapping", "رسم الخرائط البيئية بالأقمار الصناعية", 3, 4],
      ["industrial effluent monitoring", "مراقبة المخلفات السائلة الصناعية", 3, 0],
      ["tectonic plate boundary", "حدود الصفائح التكتونية", 2, 2],
      ["recycling circular economy", "التدوير والاقتصاد الدائري", 2, 3],
      ["watershed flood risk map", "خريطة مخاطر فيضان الأحواض", 3, 1],
      ["acid rain neutralization", "معادلة الأمطار الحمضية", 3, 0],
      ["hydrogeology borehole test", "اختبار الآبار الهيدروجيولوجية", 3, 1],
      ["noise decibel limit compliance", "الالتزام بحدود الضوضاء البيئية", 2, 0],
      ["reforestation carbon sink", "التشجير وامتصاص الكربون", 2, 3],
      ["oil spill shoreline cleanup", "تنظيف السواحل من التلوث النفطي", 2, 0],
      ["geothermal heat gradient", "التدرج الحراري الأرضي", 3, 2],
      ["ISO 14001 environmental audit", "التدقيق البيئي القياسي", 3, 4],
    ],
    directSentences: [
      ["Complete an environmental impact assessment before breaking ground.", "أتمم دراسة تقييم الأثر البيئي قبل البدء بأعمال الموقع.", 2, 4],
      ["Monitor industrial wastewater discharge parameters daily.", "راقب خصائص مياه الصرف الصناعي يومياً.", 2, 1],
      ["Protect groundwater aquifers from chemical seepage and over-pumping.", "احمِ خزانات المياه الجوفية من التسرب الكيميائي والسحب الجائر.", 3, 1],
      ["Log core mineral samples accurately with depth and coordinates.", "سجّل عينات الصخور اللبية بدقة مع العمق والإحداثيات.", 3, 2],
    ],
  },
  {
    id: "tourism-hospitality",
    domain: "sciences",
    nameAr: "السياحة وإدارة الضيافة",
    nameEn: "Tourism & Hospitality",
    taglineAr: "إدارة الفنادق، الحجوزات، خدمة الضيوف، الطيران والسياحة الثقافية",
    categories: ["الاستقبال والحجوزات", "إدارة الغرف والفنادق", "الضيافة والأغذية", "الرحلات والإرشاد", "خدمة كبار الشخصيات"],
    terms: [
      ["hotel front desk check-in", "إجراءات تسجيل الدخول الفندقي", 1, 0],
      ["reservation booking confirmation", "تأكيد الحجز المسبق", 1, 0],
      ["occupancy rate forecast", "توقعات نسبة الإشغال الفندقي", 2, 1],
      ["housekeeping room inspection", "تفتيش جاهزية الغرف الفندقية", 1, 1],
      ["concierge city tour guide", "خدمة الإرشاد السياحي للنزلاء", 2, 3],
      ["VIP suite complimentary upgrade", "ترقية مجانية لجناح كبار الشخصيات", 2, 4],
      ["boarding pass gate lounge", "بطاقة الصعود وصالة البوابة", 1, 3],
      ["all-inclusive resort package", "باقة المنتجع الشاملة", 2, 3],
      ["food safety HACCP hygiene", "سلامة الغذاء وفق معيار HACCP", 3, 2],
      ["banquet conference catering", "ضيافة المؤتمرات والمآدب", 2, 2],
      ["late checkout extension request", "طلب تمديد وقت المغادرة", 1, 0],
      ["guest satisfaction survey score", "تقييم استبيان رضا النزلاء", 2, 4],
      ["itinerary heritage sightseeing", "برنامج زيارة المواقع التراثية", 2, 3],
      ["valet luggage bellhop service", "خدمة صف السيارات وحمل الأمتعة", 1, 0],
      ["cancellation refund policy", "سياسة الإلغاء واسترداد الرسوم", 2, 0],
      ["airport shuttle transfer", "خدمة التوصيل من وإلى المطار", 1, 3],
      ["multi-lingual tour operator", "منظم الرحلات متعدد اللغات", 2, 3],
      ["revenue per available room", "الإيراد لكل غرفة متاحة", 3, 1],
      ["dietary allergy menu note", "ملاحظة حساسية الطعام في القائمة", 2, 2],
      ["seasonal peak tariff rate", "تسعيرة موسم الذروة السياحي", 2, 1],
      ["passport visa verification desk", "تدقيق الجوازات والتأشيرات عند الوصول", 2, 0],
      ["cruise terminal embarkation", "صعود السفن السياحية", 2, 3],
      ["complimentary welcome refreshment", "مشروب الترحيب المجاني للنزيل", 1, 4],
      ["hotel maintenance work order", "طلب صيانة سريعة للغرفة", 1, 1],
      ["ecotourism nature reserve guide", "دليل السياحة البيئية والمحميات", 2, 3],
      ["group travel charter booking", "حجز رحلات المجموعات السياحية", 2, 3],
    ],
    directSentences: [
      ["Verify the guest reservation and passport details during check-in.", "تحقق من تفاصيل الحجز وجواز السفر أثناء تسجيل الدخول.", 1, 0],
      ["Inspect every room checklist before marking it ready for arrival.", "تفقد قائمة جاهزية كل غرفة قبل اعتمادها لاستقبال الضيف.", 1, 1],
      ["Confirm dietary allergy notes with the kitchen before serving guests.", "أكد ملاحظات حساسية الطعام مع المطبخ قبل التقديم للضيوف.", 2, 2],
      ["Provide a clear city map and confirmed transfer time upon arrival.", "قدّم خريطة واضحة وموعد التوصيل المؤكد عند الوصول.", 1, 3],
    ],
  },
];

function buildExtraSpecialty(spec) {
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

  for (const t of spec.terms) addW(t[0], t[1], t[2], t[3]);
  for (const s of spec.directSentences) addS(s[0], s[1], s[2], s[3]);

  for (const t of spec.terms) {
    if (words.length >= TARGET_COUNT) break;
    for (const m of MODIFIERS) {
      if (words.length >= TARGET_COUNT) break;
      addW(`${m[0]} ${t[0]}`, `${t[1]} (${m[1]})`, Math.max(t[2], m[2]), t[3]);
    }
  }

  for (const t of spec.terms) {
    if (words.length >= TARGET_COUNT) break;
    for (const act of ACTIONS) {
      if (words.length >= TARGET_COUNT) break;
      addW(`${t[0]} — ${act[0]}`, `${act[1]} لـ ${t[1]}`, Math.max(t[2], act[2]), t[3]);
    }
  }

  outerW: for (const t of spec.terms) {
    for (const m of MODIFIERS) {
      for (const act of ACTIONS) {
        if (words.length >= TARGET_COUNT) break outerW;
        addW(`${m[0]} ${t[0]} ${act[0]}`, `${act[1]} لـ ${t[1]} (${m[1]})`, Math.max(t[2], act[2]), t[3]);
      }
    }
  }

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
    for (const ctx of CONTEXTS) {
      if (sentences.length >= TARGET_COUNT) break;
      const r = frames[0](t, ctx);
      addS(r[0], r[1], r[2], r[3]);
    }
  }

  outerS1: for (const t of spec.terms) {
    for (const act of ACTIONS) {
      for (const m of MODIFIERS) {
        if (sentences.length >= TARGET_COUNT) break outerS1;
        const r = frames[1](t, act, m);
        addS(r[0], r[1], r[2], r[3]);
      }
    }
  }

  outerS2: for (const t of spec.terms) {
    for (const ctx of CONTEXTS) {
      for (const act of ACTIONS) {
        if (sentences.length >= TARGET_COUNT) break outerS2;
        const r = frames[2](t, ctx, act);
        addS(r[0], r[1], r[2], r[3]);
      }
    }
  }

  return { words: words.slice(0, TARGET_COUNT), sentences: sentences.slice(0, TARGET_COUNT) };
}

function main() {
  fs.mkdirSync(SPECIALTIES_DIR, { recursive: true });

  for (const spec of EXTRA_SPECS) {
    const { words, sentences } = buildExtraSpecialty(spec);
    const meta = {
      id: spec.id,
      domain: spec.domain,
      nameAr: spec.nameAr,
      nameEn: spec.nameEn,
      taglineAr: spec.taglineAr,
      categories: spec.categories,
      wordCount: words.length,
      sentenceCount: sentences.length,
      totalCount: words.length + sentences.length,
    };
    fs.writeFileSync(
      path.join(SPECIALTIES_DIR, `${spec.id}.json`),
      JSON.stringify({ meta, words, sentences }),
    );
    console.log(
      `${spec.id} (${spec.nameAr}): ${words.length} words + ${sentences.length} sentences = ${meta.totalCount} items`,
    );
  }

  // Build unified index.json ordered cleanly across all 36 specialties
  const orderedIds = [
    // 8 Medical
    "lab-analysis",
    "general-medicine",
    "pharmacy",
    "nursing",
    "dentistry",
    "surgery",
    "radiology",
    "pediatrics-obgyn",
    // 10 Engineering
    "civil-engineering",
    "electrical-engineering",
    "mechanical-engineering",
    "software-engineering",
    "architecture-engineering",
    "petroleum-chemical-engineering",
    "communications-engineering",
    "mechatronics-engineering",
    "biomedical-engineering",
    "aerospace-engineering",
    // 6 Tech
    "ai-data-science",
    "cybersecurity",
    "it-networking",
    "web-mobile-dev",
    "cloud-devops",
    "graphic-motion-design",
    // 6 Business & Law
    "law-legal",
    "accounting-finance",
    "business-management",
    "marketing-ecommerce",
    "economics-banking",
    "logistics-supply-chain",
    // 6 Sciences & Society
    "psychology",
    "education-pedagogy",
    "journalism-media",
    "agriculture-veterinary",
    "environmental-geology",
    "tourism-hospitality",
  ];

  const allMeta = orderedIds.map((id) => {
    const file = path.join(SPECIALTIES_DIR, `${id}.json`);
    const parsed = JSON.parse(fs.readFileSync(file, "utf8"));
    return parsed.meta;
  });

  fs.writeFileSync(path.join(SPECIALTIES_DIR, "index.json"), JSON.stringify(allMeta, null, 2));
  console.log(`Unified index.json saved with ${allMeta.length} specialties!`);
}

main();
