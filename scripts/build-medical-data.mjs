import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_FILE = path.join(__dirname, "..", "data", "medical-data.json");
const SPECIALTIES_DIR = path.join(__dirname, "..", "data", "specialties");
const TARGET_COUNT = 5000;

// Accurate English-to-Arabic phonetic transliterator for medical terms & sentences
const SPECIAL_PRON = new Map([
  ["hemoglobin", "هيموگلوبين"],
  ["haemoglobin", "هيموگلوبين"],
  ["hematocrit", "هيماتوكريت"],
  ["leukocyte", "لوكوسايت"],
  ["leukocytes", "لوكوسايتس"],
  ["erythrocyte", "إريثروسايت"],
  ["thrombocyte", "ثرومبوسايت"],
  ["platelet", "بليتلت"],
  ["platelets", "بليتلتس"],
  ["neutrophil", "نيوتروفيل"],
  ["lymphocyte", "ليمفوسايت"],
  ["monocyte", "مونوسايت"],
  ["eosinophil", "إيوسينوفيل"],
  ["basophil", "بيزوفيل"],
  ["reticulocyte", "ريتيكيولوسايت"],
  ["ferritin", "فيريتين"],
  ["glucose", "گلوكوز"],
  ["creatinine", "كرياتينين"],
  ["bilirubin", "بيليروبين"],
  ["albumin", "ألبومين"],
  ["cholesterol", "كوليستيرول"],
  ["triglycerides", "ترايگليسرايدز"],
  ["triglyceride", "ترايگليسرايد"],
  ["thyroid", "ثايرويد"],
  ["electrolyte", "إلكترولايت"],
  ["electrolytes", "إلكترولايتس"],
  ["potassium", "بوتاسيوم"],
  ["sodium", "صوديوم"],
  ["calcium", "كالسيوم"],
  ["magnesium", "ماغنيسيوم"],
  ["phosphorus", "فوسفورس"],
  ["centrifuge", "سنتريفيوج"],
  ["spectrophotometer", "سبكتروفوتوميتر"],
  ["microscope", "مايكروسكوب"],
  ["pipette", "بايبيت"],
  ["micropipette", "مايكروبايبيت"],
  ["autoclave", "أوتوكليف"],
  ["incubator", "إنكيوبيتر"],
  ["stethoscope", "ستيثوسكوب"],
  ["sphygmomanometer", "سفيگمومانوميتر"],
  ["oximeter", "أوكسيمتر"],
  ["electrocardiogram", "إلكترواكارديوگرام"],
  ["echocardiography", "إيكوكارديوگرافي"],
  ["pneumonia", "نيومونيا"],
  ["pneumothorax", "نيوموثوراكس"],
  ["dyspnea", "ديسبنيا"],
  ["tachycardia", "تاكيكارديا"],
  ["bradycardia", "براديكارديا"],
  ["hypertension", "هايبرتنشن"],
  ["hypotension", "هايبوتنشن"],
  ["anemia", "أنيميا"],
  ["leukemia", "لوكيميا"],
  ["sepsis", "سيبسيس"],
  ["septicemia", "سيبتيسيميا"],
  ["antibiotic", "أنتيبايوتيك"],
  ["antibiotics", "أنتيبايوتيكس"],
  ["amoxicillin", "أموكسيسيلين"],
  ["azithromycin", "أزيثرومايسين"],
  ["ceftriaxone", "سيفترياكسون"],
  ["ciprofloxacin", "سيبروفلوكساسين"],
  ["metronidazole", "ميترونيدازول"],
  ["paracetamol", "باراسيتامول"],
  ["ibuprofen", "آيبوبروفين"],
  ["omeprazole", "أوميبرازول"],
  ["metformin", "ميتفورمين"],
  ["atorvastatin", "أتورفاستاتين"],
  ["amlodipine", "أملوديبين"],
  ["insulin", "إنسولين"],
  ["heparin", "هيبارين"],
  ["warfarin", "وارفارين"],
  ["epinephrine", "إبينفرين"],
  ["dopamine", "دوبامين"],
  ["anesthesia", "أنيسثيجا"],
  ["anesthetic", "أنيسثيتيك"],
  ["laparoscopy", "لاباروسكوبي"],
  ["appendectomy", "أبيندكتومي"],
  ["cholecystectomy", "كوليسيستكتومي"],
  ["endoscopy", "إندوسكوبي"],
  ["colonoscopy", "كولونوسكوبي"],
  ["tomography", "توموگرافي"],
  ["radiograph", "راديوگراف"],
  ["ultrasound", "ألتراساوند"],
  ["sonography", "سونوگرافي"],
  ["fluoroscopy", "فلوروسكوبي"],
  ["mammography", "ماموگرافي"],
  ["angiography", "أنجيوگرافي"],
  ["periodontitis", "بيريودونتايتس"],
  ["gingivitis", "جينجيفايتس"],
  ["endodontics", "إندودونتيكس"],
  ["orthodontics", "أورثودونتيكس"],
  ["prosthodontics", "بروستودونتيكس"],
  ["amalgam", "أمالگام"],
  ["composite", "كومبوزيت"],
  ["neonatal", "نيونيتال"],
  ["pediatric", "بيدياتريك"],
  ["obstetric", "أوبستتريك"],
  ["gestational", "جيستيشنال"],
  ["eclampsia", "إيكلامبسيا"],
  ["preeclampsia", "بري إيكلامبسيا"],
  ["placenta", "بلاسينتا"],
  ["umbilical", "أمبيليكال"],
  ["diagnosis", "داياگنوسيس"],
  ["prognosis", "بروگنوسيس"],
  ["symptom", "سيمبتوم"],
  ["symptoms", "سيمبتومز"],
  ["syndrome", "سيندروم"],
  ["chronic", "كرونيك"],
  ["acute", "أكيوت"],
  ["benign", "بيناين"],
  ["malignant", "ماليگنانت"],
  ["biopsy", "بايوبسي"],
  ["specimen", "سبيسمن"],
  ["culture", "كالتشر"],
  ["sensitivity", "سينسيتيفيتي"],
  ["agglutination", "أگلوتينيشن"],
  ["hemolysis", "هيموليسيس"],
  ["coagulation", "كوأگيوليشن"],
  ["prothrombin", "بروثرومبين"],
  ["fibrinogen", "فايبرينوجين"],
  ["assay", "أسيه"],
  ["reagent", "ري إيجنت"],
  ["serum", "سيروم"],
  ["plasma", "بلازما"],
  ["urine", "يورين"],
  ["stool", "ستول"],
  ["sputum", "سبيوتم"],
  ["blood", "بلاد"],
  ["patient", "بيشنت"],
  ["doctor", "دكتور"],
  ["nurse", "نيرس"],
  ["pharmacist", "فارماسيست"],
  ["surgeon", "سيرجن"],
  ["surgery", "سيرجري"],
  ["infection", "إنفكشن"],
  ["inflammation", "إنفلاميشن"],
  ["allergy", "أليرجي"],
  ["dosage", "دوسيج"],
  ["capsule", "كابسول"],
  ["tablet", "تابلت"],
  ["injection", "إنجكشن"],
  ["intravenous", "إنترافينس"],
  ["intramuscular", "إنتراماسكولار"],
  ["subcutaneous", "سابكيوتينيوس"],
  ["catheter", "كاثيتر"],
  ["cannula", "كانيولا"],
  ["ventilator", "فينتيليتر"],
  ["triage", "ترياج"],
  ["sutures", "سوتشرز"],
  ["suture", "سوتشر"],
  ["scalpel", "سكالبل"],
  ["forceps", "فورسيبس"],
  ["sterile", "ستيرايل"],
  ["contrast", "كونتراست"],
  ["fracture", "فراكتشر"],
  ["abscess", "أبسس"],
  ["edema", "إيديما"],
  ["ischemia", "إسكيميا"],
  ["necrosis", "نيكروسيس"],
  ["jaundice", "جونديس"],
  ["cyanosis", "سايانوسيس"],
  ["fever", "فيفر"],
  ["pain", "بين"],
  ["cough", "كاف"],
  ["nausea", "نوزيا"],
  ["vomiting", "فوميتينگ"],
  ["diarrhea", "داياريا"],
  ["constipation", "كونستبيشن"],
  ["headache", "هيديك"],
  ["dizziness", "ديزينس"],
  ["fatigue", "فاتيج"],
  ["glucose", "گلوكوز"],
  ["deficiency", "ديفيشنسي"],
  ["elevated", "إليفيتيد"],
  ["decreased", "ديكريزد"],
  ["normal", "نورمال"],
  ["abnormal", "أبنورمال"],
  ["positive", "بوزيتيف"],
  ["negative", "نيگاتيف"],
  ["high", "هاي"],
  ["low", "لو"],
  ["severe", "سيفير"],
  ["mild", "مايلد"],
  ["moderate", "مودريت"],
  ["staphylococcus", "ستافيلوكوكس"],
  ["streptococcus", "ستربتوكوكس"],
  ["escherichia", "إيشيريشيا"],
  ["pseudomonas", "سودوموناس"],
  ["klebsiella", "كليبسيلا"],
  ["salmonella", "سالمونيلا"],
  ["mycobacterium", "مايكوباكتيريوم"],
  ["candida", "كانديدا"],
  ["giardia", "جيارديا"],
  ["plasmodium", "بلازموديوم"],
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
  ["please", "بليز"],
  ["check", "تشك"],
  ["test", "تيست"],
  ["count", "كاونت"],
  ["white", "وايت"],
  ["red", "ريد"],
  ["cell", "سيل"],
  ["cells", "سيلز"],
  ["group", "گروب"],
  ["factor", "فاكتور"],
  ["signs", "ساينز"],
  ["before", "بيفور"],
  ["after", "آفتر"],
  ["during", "ديورينگ"],
  ["today", "توداي"],
  ["result", "ريزلت"],
  ["hours", "آورز"],
  ["minutes", "مينتس"],
  ["days", "دايز"],
  ["fast", "فاست"],
  ["need", "نيد"],
  ["needs", "نيدز"],
  ["perform", "بيرفورم"],
  ["ordered", "أوردرد"],
  ["instruct", "إنستركت"],
  ["dispense", "ديسبنس"],
  ["review", "ريڤيو"],
  ["prepare", "بريبير"],
  ["verify", "ڤيريفاي"],
  ["ensure", "إنشور"],
  ["schedule", "سكيدجول"],
  ["evaluate", "إيڤاليويت"],
  ["monitor", "مونيتور"],
  ["refer", "ريفير"],
  ["patients", "بيشنتس"],
  ["physician", "فيزيشن"],
  ["clinical", "كلينيكال"],
  ["examination", "إگزامينيشن"],
  ["department", "ديبارتمنت"],
  ["emergency", "إميرجنسي"],
  ["vital", "ڤايتال"],
  ["pressure", "بريشر"],
  ["heart", "هارت"],
  ["rate", "ريت"],
  ["level", "ليڤل"],
  ["sample", "سامبل"],
  ["tube", "تيوب"],
  ["radiologist", "راديولوجست"],
  ["pediatrician", "بيدياتريشن"],
  ["obstetrician", "أوبستتريشن"],
]);

function wordToArabicPron(rawWord) {
  const clean = rawWord.replace(/[^a-zA-Z0-9-]/g, "");
  if (!clean) return "";
  const lower = clean.toLowerCase();
  if (SPECIAL_PRON.has(lower)) return SPECIAL_PRON.get(lower);

  if (lower.includes("-")) {
    return lower
      .split("-")
      .map((p) => wordToArabicPron(p))
      .filter(Boolean)
      .join(" ");
  }

  if (lower.endsWith("s") && lower.length > 4 && !lower.endsWith("ss") && !lower.endsWith("is") && !lower.endsWith("us")) {
    const base = lower.slice(0, -1);
    if (SPECIAL_PRON.has(base)) return `${SPECIAL_PRON.get(base)}ز`;
  }

  let w = lower;
  // Common silent prefixes / endings
  w = w
    .replace(/^kn/, "ن")
    .replace(/^ps/, "س")
    .replace(/^pn/, "ن")
    .replace(/^pt/, "ت")
    .replace(/^wr/, "ر")
    .replace(/tion$/, "شن")
    .replace(/sion$/, "جن")
    .replace(/cious$/, "شس")
    .replace(/tious$/, "شس")
    .replace(/ology$/, "ولوجي")
    .replace(/logist$/, "لوجست")
    .replace(/graphy$/, "غرافي")
    .replace(/graph$/, "غراف")
    .replace(/scopy$/, "سكوبي")
    .replace(/scope$/, "سكوب")
    .replace(/ectomy$/, "كتومي")
    .replace(/otomy$/, "وتومي")
    .replace(/ostomy$/, "وستومي")
    .replace(/itis$/, "ايتس")
    .replace(/osis$/, "وسيس")
    .replace(/emia$/, "يميا")
    .replace(/uria$/, "يوريا")
    .replace(/algia$/, "الجيا")
    .replace(/pathy$/, "باثي")
    .replace(/megaly$/, "ميگالي")
    .replace(/gram$/, "گرام")
    .replace(/meter$/, "ميتر")
    .replace(/ment$/, "منت")
    .replace(/ness$/, "نس")
    .replace(/able$/, "يبل")
    .replace(/ible$/, "يبل")
    .replace(/ous$/, "س")
    .replace(/ate$/, "يت")
    .replace(/ize$/, "ايز")
    .replace(/ise$/, "ايز")
    .replace(/ing$/, "ينگ");

  const digraphs = [
    ["sch", "سك"],
    ["tch", "تش"],
    ["igh", "اي"],
    ["ph", "ف"],
    ["sh", "ش"],
    ["ch", "تش"],
    ["th", "ث"],
    ["wh", "و"],
    ["qu", "كو"],
    ["ck", "ك"],
    ["ng", "نگ"],
    ["gh", ""],
    ["oo", "و"],
    ["ee", "ي"],
    ["ea", "ي"],
    ["ai", "اي"],
    ["ay", "اي"],
    ["oa", "و"],
    ["ou", "او"],
    ["ow", "او"],
    ["au", "و"],
    ["aw", "و"],
    ["oi", "وي"],
    ["oy", "وي"],
    ["ie", "ي"],
    ["ei", "ي"],
    ["eu", "يو"],
    ["ae", "ي"],
    ["oe", "ي"],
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
    if (ch === "c") {
      out += /[eiy]/.test(next) ? "س" : "ك";
    } else if (ch === "g") {
      out += /[eiy]/.test(next) ? "ج" : "گ";
    } else if (ch === "s") {
      out += next === "s" ? "س" : "س";
      if (next === "s") i++;
    } else if (ch === "a") {
      out += i === 0 ? "أ" : "ا";
    } else if (ch === "e") {
      if (i === 0) out += "إ";
      else if (i < w.length - 1) out += "ي";
    } else if (ch === "i") {
      out += i === 0 ? "إ" : "ي";
    } else if (ch === "o") {
      out += i === 0 ? "أو" : "و";
    } else if (ch === "u") {
      out += i === 0 ? "أ" : "و";
    } else if (ch === "y") {
      out += i === w.length - 1 ? "ي" : "ي";
    } else {
      const map = {
        b: "ب",
        d: "د",
        f: "ف",
        h: "هـ",
        j: "ج",
        k: "ك",
        l: "ل",
        m: "م",
        n: "ن",
        p: "ب",
        r: "ر",
        t: "ت",
        v: "ڤ",
        w: "و",
        x: "كس",
        z: "ز",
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

// Semantic term builder ensuring medically valid combinations (no nonsense pairs)
function makeWordBuilder(specPool) {
  const words = [];
  const seen = new Set();
  const add = (en, ar, level = 2, catIdx = 0, customPron) => {
    const key = en.trim();
    const norm = key.toLowerCase();
    if (!key || seen.has(norm)) return false;
    seen.add(norm);
    words.push([
      key,
      customPron || toArabicPron(key),
      ar.trim(),
      Math.max(0, Math.min(5, level)),
      catIdx,
    ]);
    return true;
  };

  // 1. Add all direct curated terms first
  for (const row of specPool.directWords) {
    add(row[0], row[1], row[2] ?? 2, row[3] ?? 0, row[4]);
  }

  // 2. Apply structured specialty rules until >= TARGET_COUNT unique valid terms
  if (specPool.wordRules) {
    for (const rule of specPool.wordRules) {
      if (words.length >= TARGET_COUNT) break;
      const listA = specPool.sets[rule.setA] || [];
      const listB = rule.setB ? specPool.sets[rule.setB] || [] : [null];
      for (const a of listA) {
        if (words.length >= TARGET_COUNT) break;
        for (const b of listB) {
          if (words.length >= TARGET_COUNT) break;
          const res = rule.build(a, b);
          if (!res) continue;
          add(res[0], res[1], res[2] ?? rule.level ?? 2, res[3] ?? rule.cat ?? 0);
        }
      }
    }
  }

  return words.slice(0, TARGET_COUNT);
}

function makeSentenceBuilder(specPool) {
  const sentences = [];
  const seen = new Set();
  const add = (en, ar, level = 2, catIdx = 0) => {
    const key = en.trim();
    const norm = key.toLowerCase();
    if (!key || seen.has(norm)) return false;
    seen.add(norm);
    sentences.push([
      key,
      toArabicPron(key),
      ar.trim(),
      Math.max(0, Math.min(5, level)),
      catIdx,
    ]);
    return true;
  };

  for (const row of specPool.directSentences) {
    add(row[0], row[1], row[2] ?? 1, row[3] ?? 0);
  }

  if (specPool.sentenceRules) {
    // Interleave sentence rules round-robin so pages show diverse clinical scenarios!
    const ruleCursors = specPool.sentenceRules.map((r) => {
      const listA = specPool.sets[r.setA] || [];
      const listB = r.setB ? specPool.sets[r.setB] || [] : [null];
      const pairs = [];
      for (const a of listA) {
        for (const b of listB) {
          pairs.push([a, b]);
        }
      }
      return { rule: r, pairs, idx: 0 };
    });

    let progress = true;
    while (sentences.length < TARGET_COUNT && progress) {
      progress = false;
      for (const rc of ruleCursors) {
        if (sentences.length >= TARGET_COUNT) break;
        while (rc.idx < rc.pairs.length) {
          const [a, b] = rc.pairs[rc.idx++];
          const res = rc.rule.build(a, b);
          if (res && add(res[0], res[1], res[2] ?? rc.rule.level ?? 2, res[3] ?? rc.rule.cat ?? 0)) {
            progress = true;
            break;
          }
        }
      }
    }
  }

  return sentences.slice(0, TARGET_COUNT);
}

// ==================== CURATED MEDICAL SPECIALTIES ====================

const LAB_SETS = {
  analytes: [
    ["hemoglobin", "الهيموغلوبين", 1, 0],
    ["hematocrit", "الهيماتوكريت (مكداس الدم)", 2, 0],
    ["red blood cell count", "تعداد كريات الدم الحمراء", 1, 0],
    ["white blood cell count", "تعداد كريات الدم البيضاء", 1, 0],
    ["platelet count", "تعداد الصفيحات الدموية", 1, 0],
    ["mean corpuscular volume", "متوسط حجم الكرية الحمراء", 3, 0],
    ["reticulocyte count", "تعداد الخلايا الشبكية", 3, 0],
    ["serum ferritin", "فيريتين المصل", 2, 0],
    ["serum iron", "حديد المصل", 1, 0],
    ["total iron binding capacity", "السعة الكلية لربط الحديد", 3, 0],
    ["transferrin saturation", "تشبع الترانسفيرين", 3, 0],
    ["fasting blood glucose", "سكر الدم الصائم", 1, 1],
    ["random blood glucose", "سكر الدم العشوائي", 1, 1],
    ["postprandial glucose", "سكر الدم بعد الأكل", 2, 1],
    ["glycated hemoglobin", "السكر التراكمي", 2, 1],
    ["serum creatinine", "كرياتينين المصل", 1, 1],
    ["blood urea nitrogen", "نيتروجين يوريا الدم", 2, 1],
    ["uric acid", "حمض اليوريك", 1, 1],
    ["estimated glomerular filtration rate", "معدل الترشيح الكبيبي المقدر", 3, 1],
    ["total bilirubin", "البيليروبين الكلي", 2, 1],
    ["direct bilirubin", "البيليروبين المباشر", 2, 1],
    ["indirect bilirubin", "البيليروبين غير المباشر", 2, 1],
    ["alanine aminotransferase", "إنزيم الكبد ALT", 3, 1],
    ["aspartate aminotransferase", "إنزيم الكبد AST", 3, 1],
    ["alkaline phosphatase", "الفوسفاتاز القلوي", 3, 1],
    ["gamma-glutamyl transferase", "إنزيم غاما غلوتاميل ترانسفيراز", 4, 1],
    ["total serum protein", "البروتين الكلي في المصل", 2, 1],
    ["serum albumin", "ألبومين المصل", 2, 1],
    ["serum globulin", "غلوبيولين المصل", 2, 1],
    ["total cholesterol", "الكوليسترول الكلي", 1, 1],
    ["serum triglycerides", "الدهون الثلاثية", 1, 1],
    ["high-density lipoprotein", "الكوليسترول الجيد HDL", 2, 1],
    ["low-density lipoprotein", "الكوليسترول الضار LDL", 2, 1],
    ["serum sodium", "صوديوم المصل", 1, 1],
    ["serum potassium", "بوتاسيوم المصل", 1, 1],
    ["serum chloride", "كلوريد المصل", 2, 1],
    ["serum calcium", "كالسيوم المصل", 1, 1],
    ["ionized calcium", "الكالسيوم المتأين", 3, 1],
    ["serum magnesium", "مغنيسيوم المصل", 2, 1],
    ["inorganic phosphorus", "الفوسفور غير العضوي", 3, 1],
    ["serum amylase", "أميليز المصل", 2, 1],
    ["serum lipase", "لايبيز المصل", 2, 1],
    ["cardiac troponin I", "التروبونين القلبي I", 3, 1],
    ["creatine kinase", "إنزيم الكرياتين كيناز", 3, 1],
    ["lactate dehydrogenase", "إنزيم نازعة هيدروجين اللاكتات", 3, 1],
    ["thyroid stimulating hormone", "الهرمون المحفز للدرقية TSH", 2, 3],
    ["free triiodothyronine", "هرمون T3 الحر", 3, 3],
    ["free thyroxine", "هرمون الثيروكسين الحر T4", 3, 3],
    ["parathyroid hormone", "هرمون الغدة الجار درقية", 3, 3],
    ["serum prolactin", "هرمون البرولاكتين", 2, 3],
    ["serum cortisol", "هرمون الكورتيزول", 2, 3],
    ["follicle stimulating hormone", "الهرمون المنبه للجريب FSH", 3, 3],
    ["luteinizing hormone", "الهرمون الملوتن LH", 3, 3],
    ["serum testosterone", "هرمون التستوستيرون", 2, 3],
    ["serum estradiol", "هرمون الإستراديول", 3, 3],
    ["serum progesterone", "هرمون البروجسترون", 3, 3],
    ["vitamin D3", "فيتامين د3", 1, 1],
    ["vitamin B12", "فيتامين ب12", 1, 0],
    ["folic acid", "حمض الفوليك", 2, 0],
    ["C-reactive protein", "البروتين التفاعلي C", 2, 3],
    ["erythrocyte sedimentation rate", "سرعة ترسيب الدم ESR", 2, 0],
    ["rheumatoid factor", "عامل الروماتويد", 2, 3],
    ["prothrombin time", "زمن البروثرومبين PT", 3, 0],
    ["activated partial thromboplastin time", "زمن الثرومبوبلاستين الجزئي المنشط", 4, 0],
    ["international normalized ratio", "النسبة المعيارية الدولية INR", 3, 0],
    ["plasma fibrinogen", "فيبرينوجين البلازما", 3, 0],
    ["D-dimer level", "مستوى الدي دايمر", 3, 0],
    ["prostate specific antigen", "مستضد البروستات النوعي PSA", 3, 3],
    ["alpha-fetoprotein", "ألفا فيتو بروتين AFP", 4, 3],
    ["carcinoembryonic antigen", "المستضد السرطاني المضغي CEA", 4, 3],
    ["beta human chorionic gonadotropin", "هرمون الحمل الرقمي Beta-hCG", 3, 3],
    ["immunoglobulin G", "الغلوبيولين المناعي IgG", 3, 3],
    ["immunoglobulin M", "الغلوبيولين المناعي IgM", 3, 3],
    ["immunoglobulin E", "الغلوبيولين المناعي IgE", 3, 3],
    ["serum insulin", "إنسولين المصل", 2, 3],
    ["lactate level", "مستوى اللاكتات", 3, 1],
    ["blood ammonia", "أمونيا الدم", 3, 1],
  ],
  pathogens: [
    ["Staphylococcus aureus", "المكورات العنقودية الذهبية", 3, 2],
    ["Streptococcus pyogenes", "المكورات العقدية المقيحة", 3, 2],
    ["Streptococcus pneumoniae", "المكورات الرئوية", 3, 2],
    ["Escherichia coli", "الإشريكية القولونية", 2, 2],
    ["Klebsiella pneumoniae", "الكليبسيلا الرئوية", 3, 2],
    ["Pseudomonas aeruginosa", "الزائفة الزنجارية", 4, 2],
    ["Salmonella typhi", "السالمونيلا التيفية", 2, 2],
    ["Shigella dysenteriae", "الشيغيلا الزحارية", 3, 2],
    ["Vibrio cholerae", "ضمة الكوليرا", 3, 2],
    ["Mycobacterium tuberculosis", "المتفطرة السلية", 3, 2],
    ["Helicobacter pylori", "المَلوية البوابية (جرثومة المعدة)", 2, 2],
    ["Brucella melitensis", "البروسيلا المالطية (الحمى المالطية)", 3, 2],
    ["Proteus mirabilis", "المتقلبة الرائعة", 4, 2],
    ["Enterococcus faecalis", "المكورات المعوية البرازية", 4, 2],
    ["Neisseria gonorrhoeae", "النيسرية البنية", 4, 2],
    ["Candida albicans", "المبيضات البيضاء", 3, 2],
    ["Aspergillus fumigatus", "الرشاشية الدخناء", 4, 2],
    ["Giardia lamblia", "الجيارديا اللمبلية", 2, 2],
    ["Entamoeba histolytica", "الأميبا الحالة للنسج", 3, 2],
    ["Plasmodium falciparum", "المتصورة المنجلية (الملاريا)", 3, 2],
    ["Trichomonas vaginalis", "المشعرة المهبلية", 3, 2],
    ["Toxoplasma gondii", "المقوسة الغوندية (داء القطط)", 3, 2],
    ["Ascaris lumbricoides", "دودة الإسكارس", 3, 2],
    ["Enterobius vermicularis", "الدودة الدبوسية", 3, 2],
    ["Schistosoma haematobium", "البلهارسيا البولية", 4, 2],
    ["Hepatitis B virus", "فيروس التهاب الكبد البائي", 2, 3],
    ["Hepatitis C virus", "فيروس التهاب الكبد السي", 2, 3],
    ["Cytomegalovirus", "الفيروس المضخم للخلايا", 4, 3],
    ["Epstein-Barr virus", "فيروس إبشتاين-بار", 4, 3],
    ["Rubella virus", "فيروس الحصبة الألمانية", 2, 3],
  ],
  specimens: [
    ["venous blood sample", "عينة دم وريدي", 1, 4],
    ["capillary blood sample", "عينة دم شعري", 2, 4],
    ["arterial blood sample", "عينة دم شرياني", 2, 4],
    ["midstream urine specimen", "عينة بول منتصف التبول", 2, 4],
    ["fresh stool specimen", "عينة براز طازجة", 1, 4],
    ["morning sputum sample", "عينة بلغم صباحية", 2, 4],
    ["nasopharyngeal swab", "مسحة بلعومية أنفية", 2, 4],
    ["throat swab", "مسحة حلق", 1, 4],
    ["wound exudate swab", "مسحة قيح جرح", 2, 4],
    ["cerebrospinal fluid", "السائل الدماغي الشوكي", 3, 4],
    ["pleural effusion fluid", "سائل الانصباب الجنبي", 4, 4],
    ["ascitic peritoneal fluid", "السائل البريتوني (الاستسقاء)", 4, 4],
    ["synovial joint fluid", "سائل المفصل الزليلي", 4, 4],
    ["semen specimen", "عينة سائل منوي", 2, 4],
    ["bone marrow aspirate", "رشفة نخاع العظم", 4, 0],
    ["histopathology biopsy", "خزعة الفحص النسيجي", 3, 5],
    ["EDTA anticoagulated whole blood", "دم كامل في أنبوب EDTA", 2, 0],
    ["citrated plasma specimen", "بلازما في أنبوب السترات", 3, 0],
    ["clotted serum tube", "أنبوب المصل المتجلط", 2, 4],
    ["24-hour urine collection", "تجميع بول لمدة 24 ساعة", 2, 4],
  ],
  instruments: [
    ["refrigerated centrifuge", "جهاز الطرد المركزي المبرد", 3, 5],
    ["automated hematology analyzer", "محلل الدم الآلي", 2, 5],
    ["clinical chemistry analyzer", "محلل الكيمياء السريرية", 2, 5],
    ["spectrophotometer", "مقياس الطيف الضوئي", 3, 5],
    ["binocular light microscope", "المجهر الضوئي ثنائي العدسة", 2, 5],
    ["adjustable micropipette", "الماصة الدقيقة القابلة للتعديل", 2, 5],
    ["biosafety cabinet", "خزانة السلامة الحيوية", 3, 5],
    ["steam autoclave sterilizer", "جهاز التعقيم بالبخار (أوتوكليف)", 3, 5],
    ["microbiological incubator", "حاضنة الأحياء المجهرية", 2, 2],
    ["ELISA microplate reader", "قارئ أطباق الإليزا", 3, 3],
    ["real-time PCR thermocycler", "جهاز تفاعل البوليميراز المتسلسل PCR", 4, 3],
    ["electrolyte ISE analyzer", "محلل الشوارد بالأقطاب الانتقائية", 4, 1],
    ["coagulation analyzer", "محلل التخثر الآلي", 3, 0],
    ["immunoassay analyzer", "محلل المقايسات المناعية", 3, 3],
    ["water bath heater", "الحمام المائي المختبري", 1, 5],
    ["vortex mixer", "خلاط فورتكس المختبري", 2, 5],
    ["hemocytometer counting chamber", "شريحة عدّ خلايا الدم (هيموسايتوميتر)", 3, 0],
    ["urinalysis strip reader", "قارئ أشرطة فحص البول", 2, 4],
  ],
  labStates: [
    ["elevated", "مرتفع", 1],
    ["markedly elevated", "مرتفع بشكل ملحوظ", 2],
    ["decreased", "منخفض", 1],
    ["critically low", "منخفض بشكل حرج", 2],
    ["critically high", "مرتفع بشكل حرج", 2],
    ["within normal limits", "ضمن الحدود الطبيعية", 1],
    ["borderline", "حدّي (قريب من الحد الفاصل)", 2],
    ["abnormal", "غير طبيعي", 1],
    ["positive", "إيجابي", 1],
    ["negative", "سلبي", 1],
    ["reactive", "تفاعلي (موجب)", 2],
    ["non-reactive", "غير تفاعلي (سالب)", 2],
  ],
  labMeasures: [
    ["assay", "فحص / مقايسة", 2],
    ["screening test", "فحص مسحي", 2],
    ["confirmatory test", "فحص تأكيدي", 2],
    ["quantitative measurement", "قياس كمي", 3],
    ["reference interval", "المدى المرجعي", 2],
    ["daily quality control", "ضبط الجودة اليومي", 2],
    ["calibration curve", "منحنى المعايرة", 3],
    ["monitoring profile", "ملف المتابعة", 2],
    ["diagnostic panel", "لوحة تشخيصية", 2],
    ["serial dilution test", "اختبار التخفيف المتسلسل", 3],
    ["kinetic enzymatic assay", "قياس إنزيمي حركي", 4],
    ["colorimetric determination", "التقدير اللوني", 3],
  ],
  pathogenActions: [
    ["microscopic examination", "الفحص المجهري", 2],
    ["Gram stain morphology", "الشكل بصبغة غرام", 3],
    ["agar plate isolation", "العزل على طبق الآغار", 3],
    ["antimicrobial susceptibility", "الحساسية للمضادات الحيوية", 3],
    ["colony count", "عدّ المستعمرات", 2],
    ["antigen detection", "الكشف عن المستضد", 2],
    ["antibody serology", "الفحص المصلي للأجسام المضادة", 3],
    ["molecular PCR detection", "الكشف الجزيئي بـ PCR", 4],
    ["direct wet mount", "التحضير الرطب المباشر", 3],
    ["culture identification", "التشخيص بالزرع", 2],
  ],
  labIssues: [
    ["hemolyzed", "متحلل", 2],
    ["lipemic", "دهني (عكر بالدهون)", 3],
    ["icteric", "يرقاني (مصبوغ بالصفراء)", 3],
    ["clotted", "متجلط", 2],
    ["contaminated", "ملوث", 2],
    ["insufficient in volume", "غير كافٍ بالحجم", 2],
    ["mislabeled", "موسوم بشكل خاطئ", 2],
    ["delayed in transport", "متأخر في النقل", 2],
  ],
  labRoles: [
    ["laboratory technician", "فني المختبر", 1],
    ["medical microbiologist", "اختصاصي الأحياء المجهرية", 3],
    ["clinical pathologist", "اختصاصي علم الأمراض السريري", 3],
    ["hematologist", "اختصاصي أمراض الدم", 2],
    ["phlebotomist", "مختص سحب الدم", 2],
    ["quality assurance officer", "مسؤول ضمان الجودة", 3],
  ],
};

const GENERAL_MED_SETS = {
  symptoms: [
    ["persistent fever", "حمى مستمرة", 1, 0],
    ["dry cough", "سعال جاف", 1, 1],
    ["productive cough", "سعال مصحوب ببلغم", 2, 1],
    ["shortness of breath", "ضيق التنفس", 1, 1],
    ["chest tightness", "ضيق في الصدر", 2, 1],
    ["crushing chest pain", "ألم صدري ضاغط", 3, 1],
    ["palpitations", "خفقان القلب", 2, 1],
    ["severe headache", "صداع شديد", 1, 0],
    ["migraine aura", "نسمة الشقيقة", 3, 0],
    ["dizziness and vertigo", "دوار ودوخة", 2, 0],
    ["syncope episode", "نوبة إغماء", 3, 1],
    ["epigastric pain", "ألم في أعلى المعدة", 3, 2],
    ["right iliac fossa pain", "ألم الحفرة الحرقفية اليمنى", 3, 2],
    ["nausea and vomiting", "غثيان وتقيؤ", 1, 2],
    ["watery diarrhea", "إسهال مائي", 1, 2],
    ["chronic constipation", "إمساك مزمن", 1, 2],
    ["burning urination", "حرقة في التبول", 1, 3],
    ["urinary frequency", "تعدد مرات التبول", 2, 3],
    ["lower limb edema", "وذمة (تورم) الأطراف السفلية", 2, 1],
    ["generalized fatigue", "إعياء وإرهاق عام", 1, 0],
    ["unexplained weight loss", "نقصان وزن غير مفسر", 2, 4],
    ["night sweats", "تعرق ليلي", 2, 0],
    ["joint stiffness", "تيبس المفاصل", 2, 5],
    ["low back pain", "ألم أسفل الظهر", 1, 5],
    ["blurred vision", "تشوش الرؤية", 1, 0],
    ["skin rash", "طفح جلدي", 1, 0],
    ["itching and urticaria", "حكة وشرى جلدي", 2, 0],
    ["loss of appetite", "فقدان الشهية", 1, 2],
    ["difficulty swallowing", "صعوبة البلع", 2, 2],
    ["wheezing on expiration", "أزيز عند الزفير", 3, 1],
  ],
  conditions: [
    ["essential hypertension", "ارتفاع ضغط الدم الأساسي", 2, 1],
    ["type 2 diabetes mellitus", "السكري من النوع الثاني", 2, 4],
    ["type 1 diabetes mellitus", "السكري من النوع الأول", 2, 4],
    ["bronchial asthma", "الربو القصبي", 2, 1],
    ["chronic obstructive pulmonary disease", "مرض الانسداد الرئوي المزمن", 3, 1],
    ["community-acquired pneumonia", "ذات الرئة المكتسبة من المجتمع", 3, 1],
    ["acute bronchitis", "التهاب القصبات الحاد", 2, 1],
    ["coronary artery disease", "مرض الشرايين التاجية", 3, 1],
    ["acute myocardial infarction", "احتشاء عضلة القلب الحاد", 3, 1],
    ["congestive heart failure", "فشل القلب الاحتقاني", 3, 1],
    ["atrial fibrillation", "الرجفان الأذيني", 3, 1],
    ["gastroesophageal reflux disease", "داء الارتجاع المعدي المريئي", 3, 2],
    ["peptic ulcer disease", "القرحة الهضمية", 2, 2],
    ["acute gastroenteritis", "التهاب المعدة والأمعاء الحاد", 2, 2],
    ["irritable bowel syndrome", "متلازمة القولون العصبي", 2, 2],
    ["acute appendicitis", "التهاب الزائدة الدودية الحاد", 2, 2],
    ["acute cholecystitis", "التهاب المرارة الحاد", 3, 2],
    ["urinary tract infection", "التهاب المسالك البولية", 1, 3],
    ["acute pyelonephritis", "التهاب الحويضة والكلية الحاد", 3, 3],
    ["chronic kidney disease", "مرض الكلى المزمن", 2, 3],
    ["iron deficiency anemia", "فقر الدم بعوز الحديد", 2, 0],
    ["hypothyroidism", "قصور الغدة الدرقية", 2, 4],
    ["hyperthyroidism", "فرط نشاط الغدة الدرقية", 2, 4],
    ["rheumatoid arthritis", "التهاب المفاصل الروماتويدي", 3, 5],
    ["osteoarthritis", "خشونة وتنكس المفاصل", 2, 5],
    ["ischemic stroke", "السكتة الدماغية الإقفارية", 3, 0],
    ["acute sinusitis", "التهاب الجيوب الأنفية الحاد", 2, 1],
    ["acute tonsillitis", "التهاب اللوزتين الحاد", 1, 1],
    ["cellulitis", "التهاب النسيج الخلوي الجلدي", 3, 0],
    ["anaphylactic shock", "صدمة الحساسية المفرطة", 3, 5],
  ],
  exams: [
    ["vital signs measurement", "قياس العلامات الحيوية", 1, 0],
    ["blood pressure reading", "قراءة ضغط الدم", 1, 1],
    ["chest auscultation", "سماع الصدر بالسماعة", 2, 1],
    ["abdominal palpation", "جسّ البطن", 2, 2],
    ["neurological examination", "الفحص العصبي", 2, 0],
    ["electrocardiogram tracing", "تخطيط كهربائية القلب", 2, 1],
    ["pulse oximetry check", "فحص تشبع الأكسجين", 2, 1],
    ["fundoscopic eye exam", "فحص قاع العين بالمنظار", 3, 0],
    ["thyroid gland palpation", "فحص الغدة الدرقية بالجس", 3, 4],
    ["lymph node examination", "فحص العقد اللمفاوية", 2, 0],
    ["peak expiratory flow test", "قياس ذروة تدفق الزفير", 3, 1],
    ["ankle-brachial index", "مؤشر الكاحل والعضد", 4, 1],
  ],
  departments: [
    ["emergency department", "قسم الطوارئ", 1, 5],
    ["internal medicine clinic", "عيادة الباطنية", 1, 0],
    ["cardiology unit", "وحدة أمراض القلب", 2, 1],
    ["pulmonology clinic", "عيادة الأمراض الصدرية", 2, 1],
    ["gastroenterology clinic", "عيادة الجهاز الهضمي", 2, 2],
    ["nephrology unit", "وحدة أمراض الكلى", 3, 3],
    ["endocrinology clinic", "عيادة الغدد الصماء", 2, 4],
    ["primary health care center", "مركز الرعاية الصحية الأولية", 1, 0],
  ],
  clinicalModifiers: [
    ["acute", "حاد", 1],
    ["chronic", "مزمن", 1],
    ["recurrent", "متكرر", 2],
    ["progressive", "متفاقم تدريجياً", 2],
    ["uncontrolled", "غير مسيطر عليه", 2],
    ["well-controlled", "مسيطر عليه جيداً", 2],
    ["suspected", "مشتبه به", 2],
    ["confirmed", "مؤكد", 1],
    ["mild", "خفيف", 1],
    ["moderate", "متوسط الشدة", 1],
    ["severe", "شديد", 1],
    ["complicated", "مصاحب لمضاعفات", 2],
  ],
  clinicalAspects: [
    ["diagnosis", "تشخيص", 1],
    ["differential diagnosis", "تشخيص تفريقي", 3],
    ["management plan", "خطة علاجية", 2],
    ["follow-up visit", "زيارة متابعة", 1],
    ["risk assessment", "تقييم الخطورة", 2],
    ["clinical presentation", "الأعراض السريرية", 2],
    ["hospital admission", "رقود في المستشفى", 2],
    ["outpatient care", "رعاية في العيادة الخارجية", 2],
    ["preventive screening", "فحص وقائي", 2],
    ["initial stabilization", "استقرار الحالة الأولي", 3],
  ],
};

const PHARMACY_SETS = {
  drugs: [
    ["amoxicillin", "أموكسيسيلين", 2, 0],
    ["amoxicillin-clavulanate", "أموكسيسيلين مع حمض الكلافولانيك", 3, 0],
    ["azithromycin", "أزيثرومايسين", 2, 0],
    ["ceftriaxone", "سيفترياكسون", 3, 0],
    ["ciprofloxacin", "سيبروفلوكساسين", 3, 0],
    ["levofloxacin", "ليفوفلوكساسين", 3, 0],
    ["metronidazole", "ميترونيدازول", 2, 0],
    ["doxycycline", "دوكسيسيكلين", 3, 0],
    ["vancomycin", "فانكومايسين", 4, 0],
    ["meropenem", "ميروبينيم", 4, 0],
    ["paracetamol", "باراسيتامول", 1, 1],
    ["ibuprofen", "آيبوبروفين", 1, 1],
    ["diclofenac sodium", "ديكلوفيناك الصوديوم", 2, 1],
    ["naproxen", "نابروكسين", 2, 1],
    ["tramadol", "ترامادول", 3, 1],
    ["morphine sulfate", "كبريتات المورفين", 3, 1],
    ["amlodipine", "أملوديبين", 2, 2],
    ["lisinopril", "ليسينوبريل", 3, 2],
    ["losartan", "لوسارتان", 3, 2],
    ["bisoprolol", "بيسوبرولول", 3, 2],
    ["furosemide", "فوروسيميد", 2, 2],
    ["spironolactone", "سبيرونولاكتون", 3, 2],
    ["atorvastatin", "أتورفاستاتين", 2, 2],
    ["clopidogrel", "كلوبيدوغريل", 3, 2],
    ["aspirin", "أسبرين", 1, 2],
    ["warfarin", "وارفارين", 3, 2],
    ["enoxaparin", "إينوكسابارين", 3, 2],
    ["metformin", "ميتفورمين", 2, 3],
    ["glimepiride", "غليميبيريد", 3, 3],
    ["regular insulin", "إنسولين نظامي", 2, 3],
    ["insulin glargine", "إنسولين غلارجين طويل المفعول", 3, 3],
    ["levothyroxine", "ليفوثيروكسين", 2, 3],
    ["omeprazole", "أوميبرازول", 2, 4],
    ["pantoprazole", "بانتوبرازول", 2, 4],
    ["ondansetron", "أوندانسيترون", 3, 4],
    ["salbutamol", "سالبوتامول", 2, 4],
    ["budesonide", "بوديسونيد", 3, 4],
    ["loratadine", "لوراتادين", 2, 4],
    ["cetirizine", "سيتيريزين", 2, 4],
    ["prednisolone", "بريدنيزولون", 2, 3],
  ],
  forms: [
    ["oral tablet", "قرص فموي", 1, 5],
    ["film-coated tablet", "قرص مغلف", 2, 5],
    ["extended-release capsule", "كبسولة ممتدة المفعول", 3, 5],
    ["pediatric oral suspension", "معلق فموي للأطفال", 2, 5],
    ["intravenous vial", "فيال للحقن الوريدي", 2, 5],
    ["intramuscular ampoule", "أمبولة للحقن العضلي", 2, 5],
    ["metered-dose inhaler", "بخاخ استنشاق محدد الجرعة", 3, 4],
    ["topical cream", "كريم موضعي", 1, 5],
    ["ophthalmic drops", "قطرة عينية", 2, 5],
    ["rectal suppository", "تحميلة شرجية", 2, 5],
    ["sublingual tablet", "قرص تحت اللسان", 2, 2],
    ["transdermal patch", "لصقة جلدية عبر الجلد", 3, 5],
  ],
  pharmConcepts: [
    ["bioavailability", "التوافر الحيوي", 3],
    ["plasma half-life", "عمر النصف البلازمي", 3],
    ["therapeutic window", "النافذة العلاجية", 3],
    ["loading dose", "الجرعة التحميلية", 3],
    ["maintenance dose", "جرعة المداومة", 2],
    ["renal dose adjustment", "تعديل الجرعة الكلوي", 3],
    ["hepatic metabolism", "الاستقلاب الكبدي", 3],
    ["drug-drug interaction", "التداخل الدوائي", 2],
    ["adverse drug reaction", "التأثير الجانبي الضار", 2],
    ["contraindication", "موانع الاستعمال", 2],
    ["anaphylactic hypersensitivity", "فرط الحساسية المفرط", 3],
    ["patient counseling", "تثقيف المريض دوائياً", 2],
  ],
  schedules: [
    ["once daily in the morning", "مرة واحدة يومياً صباحاً", 1],
    ["twice daily after meals", "مرتين يومياً بعد الأكل", 1],
    ["every eight hours", "كل ثماني ساعات", 1],
    ["at bedtime", "عند النوم", 1],
    ["thirty minutes before breakfast", "قبل الإفطار بنصف ساعة", 2],
    ["as needed for pain", "عند اللزوم للألم", 1],
    ["for seven consecutive days", "لمدة سبعة أيام متتالية", 1],
    ["on an empty stomach", "على معدة فارغة", 2],
  ],
};

const NURSING_SETS = {
  procedures: [
    ["peripheral IV cannulation", "تركيب قنية وريدية محيطية", 2, 0],
    ["vital signs monitoring", "مراقبة العلامات الحيوية", 1, 1],
    ["sterile wound dressing", "تضميد الجرح المعقم", 2, 2],
    ["Foley urinary catheterization", "تركيب قسطرة بولية (فولي)", 2, 0],
    ["nasogastric tube insertion", "إدخال الأنبوب الأنفي المعدي", 3, 0],
    ["endotracheal suctioning", "شفط المفرزات الرغامية", 3, 3],
    ["oxygen therapy administration", "إعطاء العلاج بالأكسجين", 1, 3],
    ["nebulizer inhalation therapy", "جلسة تبخير رذاذي", 2, 3],
    ["blood transfusion monitoring", "مراقبة نقل الدم", 2, 1],
    ["subcutaneous insulin injection", "حقن الإنسولين تحت الجلد", 2, 0],
    ["intramuscular gluteal injection", "الحقن العضلي", 1, 0],
    ["arterial blood gas sampling", "سحب عينة غازات الدم الشريانية", 3, 3],
    ["pressure ulcer prevention", "الوقاية من قرح الفراش", 2, 2],
    ["fall risk assessment", "تقييم خطر السقوط", 2, 4],
    ["pain score evaluation", "تقييم درجة الألم", 1, 1],
    ["intake and output charting", "تسجيل السوائل الداخلة والخارجة", 2, 1],
    ["cardiopulmonary resuscitation", "الإنعاش القلبي الرئوي", 2, 3],
    ["central line site care", "العناية بموضع القسطرة المركزية", 3, 3],
    ["hand hygiene compliance", "الالتزام بنظافة اليدين", 1, 4],
    ["patient triage classification", "فرز المرضى في الطوارئ", 2, 4],
  ],
  devices: [
    ["infusion pump", "مضخة التسريب الوريدي", 2, 3],
    ["syringe pump", "مضخة الحقن الآلية", 3, 3],
    ["multiparameter patient monitor", "جهاز مراقبة المريض متعدد الوظائف", 2, 1],
    ["mechanical ventilator", "جهاز التنفس الاصطناعي", 3, 3],
    ["defibrillator monitor", "جهاز الصدمات الكهربائية", 3, 3],
    ["pulse oximeter probe", "مجس قياس تشبع الأكسجين", 1, 1],
    ["nasal cannula", "قنية الأكسجين الأنفية", 1, 3],
    ["non-rebreather mask", "قناع الأكسجين عالي التركيز", 3, 3],
    ["glucometer device", "جهاز قياس سكر الدم", 1, 1],
    ["suction regulator", "منظم الشفط الطبي", 2, 3],
    ["sterile dressing pack", "طقم الضماد المعقم", 1, 2],
    ["tourniquet strap", "رباط سحب الدم (تورنيكا)", 1, 0],
  ],
  nursingContexts: [
    ["intensive care unit", "وحدة العناية المركزة ICU", 2],
    ["emergency resuscitation bay", "ردهة إنعاش الطوارئ", 2],
    ["surgical recovery ward", "ردهة الإفاقة الجراحية", 2],
    ["medical inpatient ward", "ردهة الرقود الباطنية", 1],
    ["isolation room", "غرفة العزل", 2],
    ["burn care unit", "وحدة رعاية الحروق", 2],
  ],
  nursingActions: [
    ["aseptic technique", "أسلوب التعقيم اللاجُرثومي", 2],
    ["hourly documentation", "التوثيق الساعي", 2],
    ["shift handover", "تسليم المناوبة", 2],
    ["patient repositioning", "تغيير وضعية المريض", 2],
    ["infection control protocol", "بروتوكول مكافحة العدوى", 2],
    ["fluid balance calculation", "حساب توازن السوائل", 3],
    ["early warning score", "درجة الإنذار المبكر", 3],
    ["sterile barrier precaution", "احتياطات الحاجز المعقم", 3],
  ],
};

const DENTISTRY_SETS = {
  terms: [
    ["dental caries", "تسوس الأسنان", 2, 0],
    ["gingivitis", "التهاب اللثة", 2, 1],
    ["chronic periodontitis", "التهاب دواعم السن المزمن", 3, 1],
    ["pulpitis", "التهاب لبّ السن", 3, 2],
    ["periapical abscess", "خراج ذروي حول الجذر", 3, 2],
    ["impacted wisdom tooth", "ضرس العقل المطمور", 2, 3],
    ["malocclusion", "سوء إطباق الأسنان", 3, 4],
    ["dental calculus", "جير (تكلّس) الأسنان", 2, 1],
    ["enamel hypoplasia", "نقص تنسج المينا", 4, 0],
    ["dentin hypersensitivity", "حساسية العاج السني", 3, 0],
    ["root canal therapy", "علاج عصب (جذور) السن", 2, 2],
    ["composite resin filling", "حشوة الراتنج المركب الضوئية", 2, 0],
    ["amalgam restoration", "حشوة الأملغم", 2, 0],
    ["porcelain crown", "تاج خزفي (بورسلين)", 2, 4],
    ["zirconia bridge", "جسر الزركونيا", 3, 4],
    ["dental implant fixture", "زرعة سنّية", 2, 4],
    ["ultrasonic scaling", "تنظيف وتقليح الأسنان بالموجات فوق الصوتية", 2, 1],
    ["surgical tooth extraction", "قلع السن الجراحي", 2, 3],
    ["local nerve block", "تخدير العصب الموضعي", 2, 3],
    ["orthodontic bracket", "حاصرة تقويم الأسنان", 2, 4],
    ["clear aligner tray", "قالب التقويم الشفاف", 2, 4],
    ["panoramic radiograph", "أشعة بانوراما للأسنان", 2, 5],
    ["periapical X-ray", "أشعة ذروية للسن", 2, 5],
    ["high-speed handpiece", "توربين (قبضة) الأسنان السريعة", 2, 5],
    ["rubber dam isolation", "العزل بالحاجز المطاطي", 3, 2],
    ["apex locator", "جهاز تحديد ذروة الجذر", 3, 2],
    ["alginate impression", "طبعة الأسنان بالألجينات", 3, 4],
    ["temporomandibular joint", "المفصل الفكي الصدغي", 3, 3],
  ],
  teethAreas: [
    ["upper central incisor", "القاطع المركزي العلوي", 2],
    ["mandibular first molar", "الرحى الأولى السفلية", 3],
    ["maxillary canine", "الناب العلوي", 2],
    ["lower premolar", "الضاحك السفلي", 2],
    ["buccal surface", "السطح الخدي للسن", 3],
    ["occlusal surface", "السطح الطاحن للسن", 3],
    ["lingual margin", "الحافة اللسانية", 3],
    ["root apex", "ذروة الجذر", 3],
  ],
  dentalActions: [
    ["cavity preparation", "تحضير الحفرة السنية", 2],
    ["acid etching", "التخريش الحمضي", 3],
    ["light curing", "التصليب الضوئي", 2],
    ["canal obturation", "حشو القناة الجذرية", 3],
    ["crown cementation", "تثبيت التاج بالإسمنت", 3],
    ["periodontal probing", "فحص الجيوب اللثوية بالمسبار", 3],
    ["occlusion adjustment", "ضبط الإطباق", 2],
    ["socket suturing", "خياطة سنخ القلع", 3],
  ],
};

const SURGERY_SETS = {
  procedures: [
    ["laparoscopic appendectomy", "استئصال الزائدة بالمنظار", 3, 0],
    ["laparoscopic cholecystectomy", "استئصال المرارة بالمنظار", 3, 0],
    ["inguinal hernia repair", "إصلاح الفتق الأربي", 2, 0],
    ["thyroidectomy", "استئصال الغدة الدرقية", 3, 0],
    ["exploratory laparotomy", "فتح البطن الاستكشافي", 3, 0],
    ["open reduction internal fixation", "الرد المفتوح والتثبيت الداخلي للكسور", 4, 1],
    ["total knee arthroplasty", "استبدال مفصل الركبة الكلي", 4, 1],
    ["emergency tracheostomy", "فغر الرغامى الإسعافي", 3, 2],
    ["chest tube insertion", "إدخال أنبوب الصدر", 3, 2],
    ["wound debridement", "تنضير الجرح (إزالة الأنسجة الميتة)", 3, 3],
    ["abscess incision and drainage", "شق وتفريغ الخراج", 2, 3],
    ["subcuticular skin closure", "إغلاق الجلد بالخياطة التحت جلدية", 3, 3],
    ["general endotracheal anesthesia", "التخدير العام بأنبوب الرغامى", 3, 4],
    ["spinal regional anesthesia", "التخدير النصفي الشوكي", 3, 4],
    ["preoperative fasting", "الصيام قبل العملية", 1, 4],
    ["postoperative recovery", "الإفاقة بعد العملية", 1, 4],
  ],
  instruments: [
    ["surgical scalpel blade", "شفرة المشرط الجراحي", 1, 5],
    ["hemostatic artery forceps", "ملقط إرقاء النزف (شرياني)", 2, 5],
    ["needle holder", "حامل الإبرة الجراحية", 2, 5],
    ["Metzenbaum dissecting scissors", "مقص متزنباوم للتسليخ", 4, 5],
    ["self-retaining retractor", "مبعّد جراحي ذاتي التثبيت", 3, 5],
    ["electrocautery pencil", "قلم الكي الكهربائي", 3, 5],
    ["absorbable polyglactin suture", "خيط جراحي قابل للامتصاص", 3, 3],
    ["non-absorbable nylon suture", "خيط نايلون غير قابل للامتصاص", 3, 3],
    ["surgical drain tube", "أنبوب تصريف جراحي (درين)", 2, 3],
    ["laparoscopic trocar", "منفذ المنظار البطني (تروكار)", 4, 0],
    ["sterile surgical drape", "غطاء معقم للعمليات", 2, 5],
    ["operating theater lamp", "مصباح غرفة العمليات", 1, 5],
  ],
  surgicalConcepts: [
    ["aseptic surgical field", "الحقل الجراحي المعقم", 2],
    ["intraoperative hemostasis", "إيقاف النزف أثناء الجراحة", 3],
    ["surgical site infection", "عدوى موضع الجراحة", 2],
    ["anastomotic leak", "تسريب مفاغرة جراحية", 4],
    ["deep vein thrombosis prophylaxis", "الوقاية من تجلط الأوردة العميقة", 3],
    ["informed surgical consent", "الموافقة الجراحية المستنيرة", 2],
    ["preoperative checklist", "قائمة التحقق قبل الجراحة", 2],
    ["estimated blood loss", "فقدان الدم المقدر", 2],
  ],
};

const RADIOLOGY_SETS = {
  modalities: [
    ["chest X-ray radiograph", "أشعة الصدر السينية", 1, 0],
    ["computed tomography scan", "التصوير المقطعي المحوسب (المفراس)", 2, 1],
    ["magnetic resonance imaging", "التصوير بالرنين المغناطيسي", 2, 2],
    ["abdominal ultrasound", "سونار البطن بالموجات فوق الصوتية", 1, 3],
    ["color Doppler ultrasonography", "سونار الدوبلر الملون", 3, 3],
    ["contrast-enhanced CT angiography", "تلوين الأوعية بالمفراس", 4, 1],
    ["digital mammography", "تصوير الثدي الشعاعي الرقمي", 2, 0],
    ["fluoroscopic barium swallow", "تصوير البلع بالباريوم التنظيري", 3, 4],
    ["DEXA bone densitometry", "قياس كثافة العظام ديكسا", 3, 0],
    ["positron emission tomography", "التصوير المقطعي بالإصدار البوزيتروني", 4, 4],
  ],
  findings: [
    ["pulmonary consolidation", "تكثف رئوي (التهاب)", 3, 0],
    ["pleural effusion", "انصباب جنبي", 3, 0],
    ["pneumothorax", "استرواح الصدر", 3, 0],
    ["intracranial hemorrhage", "نزف داخل القحف", 3, 1],
    ["cerebral infarction", "احتشاء دماغي", 3, 2],
    ["intervertebral disc herniation", "انزلاق غضروفي فقري", 3, 2],
    ["fatty liver infiltration", "تشحم الكبد", 2, 3],
    ["gallbladder calculi", "حصيات المرارة", 2, 3],
    ["renal hydronephrosis", "استسقاء الكلية", 3, 3],
    ["displaced bone fracture", "كسر عظمي متبدّل", 2, 0],
    ["space-occupying lesion", "آفة شاغلة للحيز", 3, 1],
    ["aortic aneurysm", "تمدد الشريان الأبهر", 3, 1],
  ],
  anatomyViews: [
    ["posteroanterior chest view", "وضعية الصدر الخلفية الأمامية", 3],
    ["lateral spine projection", "المسقط الجانبي للعمود الفقري", 3],
    ["axial brain slice", "المقطع المحوري للدماغ", 3],
    ["sagittal lumbar plane", "المستوى السهمي للفقرات القطنية", 3],
    ["coronal sinus view", "المقطع الإكليلي للجيوب الأنفية", 3],
    ["intravenous iodinated contrast", "الصبغة اليودية الوريدية", 3],
    ["gadolinium contrast agent", "صبغة الغادولينيوم للرنين", 4],
    ["radiation shielding apron", "مئزر الحماية من الإشعاع", 2],
    ["T1-weighted sequence", "تسلسل T1 في الرنين", 4],
    ["T2-weighted hyperintensity", "فرط الإشارة في T2", 4],
    ["pelvic sagittal scan", "مسح الحوض السهمي", 3],
    ["neck Doppler evaluation", "فحص دوبلر الأوعية العنقية", 3],
    ["musculoskeletal joint view", "تصوير المفاصل والعضلات", 3],
    ["abdominal upright film", "صورة البطن بوضع الوقوف", 2],
  ],
};

const PEDS_OBGYN_SETS = {
  pediatrics: [
    ["neonatal jaundice", "اليرقان الوليدي (أبو صفار)", 2, 0],
    ["febrile seizure", "التشنج الحراري عند الأطفال", 2, 1],
    ["acute bronchiolitis", "التهاب القصيبات الحاد", 3, 1],
    ["croup stridor", "خانوق الحنجرة (الكروب)", 3, 1],
    ["pediatric dehydration", "الجفاف عند الأطفال", 2, 1],
    ["failure to thrive", "فشل النمو", 3, 2],
    ["childhood immunization schedule", "جدول لقاحات الطفولة", 1, 2],
    ["exclusive breastfeeding", "الرضاعة الطبيعية الحصرية", 2, 2],
    ["oral rehydration solution", "محلول الإرواء الفموي", 2, 1],
    ["Apgar score assessment", "تقييم أبغار للمولود", 3, 0],
    ["congenital heart murmur", "نفخة قلبية خلقية", 3, 0],
    ["neonatal intensive care", "العناية المركزة لحديثي الولادة", 2, 0],
    ["acute otitis media", "التهاب الأذن الوسطى الحاد", 2, 1],
    ["pediatric asthma action plan", "خطة علاج الربو للأطفال", 2, 1],
    ["developmental milestone check", "فحص مراحل النمو والتطور", 2, 2],
    ["iron supplementation drops", "قطرات الحديد للرضع", 1, 2],
  ],
  obgyn: [
    ["antenatal care visit", "زيارة متابعة الحمل", 1, 3],
    ["gestational diabetes mellitus", "سكري الحمل", 2, 3],
    ["preeclampsia monitoring", "متابعة تسمم الحمل", 3, 3],
    ["placenta previa", "المشيمة المنزاحة", 3, 4],
    ["fetal heart rate tracing", "تخطيط نبض الجنين", 2, 4],
    ["normal vaginal delivery", "الولادة الطبيعية المهبلية", 2, 4],
    ["elective cesarean section", "العملية القيصرية المخططة", 2, 4],
    ["postpartum hemorrhage", "النزف بعد الولادة", 3, 4],
    ["polycystic ovary syndrome", "متلازمة تكيس المبايض", 2, 5],
    ["ectopic pregnancy", "الحمل خارج الرحم", 3, 5],
    ["pelvic ultrasound scan", "سونار الحوض النسائي", 2, 5],
    ["cervical Pap smear", "مسحة عنق الرحم", 3, 5],
    ["uterine fibroid evaluation", "تقييم الأورام الليفية الرحمية", 3, 5],
    ["hyperemesis gravidarum", "القيء الحملي الشديد", 3, 3],
    ["preterm labor prevention", "الوقاية من الولادة المبكرة", 2, 4],
    ["lactation counseling", "استشارات الرضاعة الطبيعية", 1, 4],
  ],
  agesStages: [
    ["preterm newborn", "مولود خديج", 2],
    ["full-term neonate", "حديث ولادة مكتمل النمو", 2],
    ["six-month infant", "رضيع بعمر ستة أشهر", 1],
    ["toddler child", "طفل في سن المشي", 2],
    ["school-age child", "طفل في عمر المدرسة", 1],
    ["first trimester", "الثلث الأول من الحمل", 2],
    ["second trimester", "الثلث الثاني من الحمل", 2],
    ["third trimester", "الثلث الثالث من الحمل", 2],
    ["postpartum period", "فترة النفاس بعد الولادة", 2],
    ["adolescent clinic", "عيادة اليافعين", 2],
  ],
};

function createSpecialtySpecs() {
  return [
    {
      id: "lab-analysis",
      nameAr: "التحليلات المرضية",
      nameEn: "Medical Laboratory Analysis",
      taglineAr: "أمراض الدم، الكيمياء السريرية، الأحياء المجهرية، المناعة والأجهزة المختبرية",
      categories: [
        "أمراض الدم والتخثر",
        "الكيمياء السريرية",
        "الأحياء المجهرية والطفيليات",
        "المناعة والهرمونات",
        "العينات وفحص البول والسوائل",
        "الأجهزة وضبط الجودة",
      ],
      sets: LAB_SETS,
      directWords: [
        ["complete blood count", "صورة الدم الكاملة CBC", 1, 0],
        ["differential leukocyte count", "التعداد التفريقي للكريات البيضاء", 2, 0],
        ["peripheral blood smear", "مسحة الدم المحيطية", 2, 0],
        ["blood group and Rh factor", "فصيلة الدم وعامل ريزوس", 1, 0],
        ["cross-matching test", "اختبار التطابق قبل نقل الدم", 3, 0],
        ["liver function panel", "لوحة وظائف الكبد", 1, 1],
        ["renal function panel", "لوحة وظائف الكلى", 1, 1],
        ["lipid profile", "لوحة الدهون الكاملة", 1, 1],
        ["thyroid function panel", "لوحة وظائف الغدة الدرقية", 1, 3],
        ["electrolyte panel", "فحص الشوارد (الإلكترولايت)", 2, 1],
        ["general urine examination", "فحص البول العام", 1, 4],
        ["general stool examination", "فحص البراز العام", 1, 4],
        ["stool occult blood test", "فحص الدم الخفي في البراز", 2, 4],
        ["urine culture and sensitivity", "زرع البول واختبار الحساسية", 2, 2],
        ["blood culture bottles", "قناني زرع الدم", 2, 2],
        ["Gram-positive cocci", "مكورات موجبة لصبغة غرام", 3, 2],
        ["Gram-negative bacilli", "عصيات سالبة لصبغة غرام", 3, 2],
        ["acid-fast bacilli stain", "صبغة العصيات المقاومة للحمض (السل)", 4, 2],
        ["oral glucose tolerance test", "اختبار تحمل السكر الفموي", 3, 1],
        ["arterial blood gas analysis", "تحليل غازات الدم الشريانية", 3, 1],
        ["hemolysis index", "مؤشر تحلل الدم", 3, 5],
        ["anticoagulant EDTA", "مضاد التخثر EDTA", 2, 0],
        ["sodium citrate tube", "أنبوب سترات الصوديوم للتخثر", 2, 0],
        ["lithium heparin tube", "أنبوب هيبارين الليثيوم", 3, 1],
        ["serum separator gel tube", "أنبوب فصل المصل بالجل", 2, 4],
        ["specific gravity", "الكثافة النوعية", 2, 4],
        ["urinary protein casts", "الأسطوانات البروتينية في البول", 4, 4],
        ["calcium oxalate crystals", "بلورات أوكسالات الكالسيوم", 3, 4],
        ["standard operating procedure", "إجراء التشغيل القياسي SOP", 3, 5],
        ["biohazard waste container", "حاوية النفايات البيولوجية الخطرة", 2, 5],
      ],
      directSentences: [
        ["Please fast for ten hours before the blood glucose test.", "يرجى الصيام لمدة عشر ساعات قبل فحص سكر الدم.", 1, 1],
        ["The blood specimen is hemolyzed and needs recollection.", "عينة الدم متحللة وتحتاج إلى إعادة سحب.", 2, 4],
        ["Check the white blood cell count for signs of infection.", "تحقق من تعداد الكريات البيضاء بحثاً عن علامات العدوى.", 1, 0],
        ["Centrifuge the serum tube for ten minutes at 3000 rpm.", "ضع أنبوب المصل في الطرد المركزي لعشر دقائق على سرعة 3000 دورة.", 2, 5],
        ["Urine culture grew Escherichia coli sensitive to ciprofloxacin.", "أظهر زرع البول نمو الإشريكية القولونية الحساسة للسيبروفلوكساسين.", 3, 2],
        ["Glycated hemoglobin reflects average blood sugar over three months.", "يعكس السكر التراكمي معدل سكر الدم خلال ثلاثة أشهر.", 2, 1],
        ["Invert the EDTA tube gently eight times immediately after collection.", "اقلب أنبوب EDTA بلطف ثماني مرات مباشرة بعد السحب.", 2, 0],
        ["Run daily quality control samples before analyzing patient specimens.", "قم بتشغيل عينات ضبط الجودة اليومية قبل تحليل عينات المرضى.", 2, 5],
        ["Elevated troponin indicates possible myocardial injury.", "يشير ارتفاع التروبونين إلى احتمال إصابة في عضلة القلب.", 3, 1],
        ["Examine the stool wet mount microscopically for Giardia cysts.", "افحص التحضير الرطب للبراز مجهرياً بحثاً عن أكياس الجيارديا.", 3, 2],
      ],
      wordRules: [
        {
          setA: "analytes",
          setB: "labStates",
          build: (a, b) => [`${b[0]} ${a[0]}`, `${a[1]} ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "analytes",
          setB: "labMeasures",
          build: (a, b) => [`${a[0]} ${b[0]}`, `${b[1]} لـ ${a[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "pathogens",
          setB: "pathogenActions",
          build: (a, b) => [`${b[0]} for ${a[0]}`, `${b[1]} لـ ${a[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "specimens",
          setB: "labIssues",
          build: (a, b) => [`${b[0]} ${a[0]}`, `${a[1]} (${b[1]})`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "instruments",
          setB: "labRoles",
          build: (a, b) => [`${b[0]} using ${a[0]}`, `${b[1]} باستخدام ${a[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "analytes",
          setB: "specimens",
          build: (a, b) => [`${a[0]} in ${b[0]}`, `${a[1]} في ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
      ],
      sentenceRules: [
        {
          setA: "analytes",
          setB: "labStates",
          build: (a, b) => [
            `The patient's ${a[0]} result is ${b[0]} today.`,
            `نتيجة ${a[1]} لدى المريض ${b[1]} اليوم.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "analytes",
          setB: "labMeasures",
          build: (a, b) => [
            `We ordered a ${a[0]} ${b[0]} for accurate evaluation.`,
            `طلبنا ${b[1]} لـ ${a[1]} للتقييم الدقيق.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "pathogens",
          setB: "pathogenActions",
          build: (a, b) => [
            `Perform ${b[0]} to confirm ${a[0]}.`,
            `أجرِ ${b[1]} لتأكيد وجود ${a[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "specimens",
          setB: "labIssues",
          build: (a, b) => [
            `Reject the ${a[0]} because it is ${b[0]}.`,
            `ارفض ${a[1]} لأنها ${b[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "instruments",
          setB: "labRoles",
          build: (a, b) => [
            `The ${b[0]} calibrated the ${a[0]} before the morning shift.`,
            `قام ${b[1]} بمعايرة ${a[1]} قبل مناوبة الصباح.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
      ],
    },
    {
      id: "general-medicine",
      nameAr: "الطب العام",
      nameEn: "General Medicine",
      taglineAr: "الباطنية، القلب والتنفس، الهضمية، الغدد، الفحص السريري والطوارئ",
      categories: [
        "الفحص والأعراض العامة",
        "القلب والجهاز التنفسي",
        "الجهاز الهضمي",
        "الكلى والمسالك البولية",
        "الغدد الصماء والسكري",
        "المفاصل والطوارئ",
      ],
      sets: GENERAL_MED_SETS,
      directWords: [
        ["chief complaint", "الشكوى الرئيسية", 2, 0],
        ["medical history", "التاريخ المرضي", 1, 0],
        ["physical examination", "الفحص السريري", 1, 0],
        ["blood pressure", "ضغط الدم", 1, 1],
        ["heart rate", "معدل نبض القلب", 1, 1],
        ["respiratory rate", "معدل التنفس", 1, 1],
        ["body temperature", "درجة حرارة الجسم", 1, 0],
        ["oxygen saturation", "نسبة تشبع الأكسجين", 2, 1],
        ["auscultation", "الفحص بالسماعة الطبية", 3, 1],
        ["differential diagnosis", "التشخيص التفريقي", 3, 0],
        ["outpatient clinic", "العيادة الخارجية", 1, 0],
        ["hospital referral", "إحالة إلى المستشفى", 2, 5],
        ["family history", "التاريخ المرضي للعائلة", 1, 0],
        ["drug allergy", "حساسية دوائية", 1, 0],
        ["follow-up appointment", "موعد المتابعة", 1, 0],
        ["chronic disease", "مرض مزمن", 1, 0],
        ["acute abdomen", "البطن الجراحية الحادة", 3, 2],
        ["dehydration", "جفاف السوائل", 1, 3],
      ],
      directSentences: [
        ["When did your symptoms first start?", "متى بدأت الأعراض لديك لأول مرة؟", 1, 0],
        ["Do you have any known allergies to medications?", "هل لديك أي حساسية معروفة تجاه الأدوية؟", 1, 0],
        ["Let me listen to your heart and lungs with the stethoscope.", "دعني أستمع إلى قلبك ورئتيك بالسماعة الطبية.", 1, 1],
        ["Your blood pressure is slightly elevated today.", "ضغط دمك مرتفع قليلاً اليوم.", 1, 1],
        ["Drink plenty of fluids and rest for forty-eight hours.", "اشرب الكثير من السوائل واسترح لمدة ثمانٍ وأربعين ساعة.", 1, 0],
        ["We need to rule out acute appendicitis urgently.", "نحتاج إلى استبعاد التهاب الزائدة الدودية الحاد بشكل عاجل.", 2, 2],
        ["Keep a daily log of your morning fasting blood sugar.", "احتفظ بسجل يومي لقراءات سكر الدم الصائم صباحاً.", 2, 4],
        ["Return to the emergency department if the chest pain worsens.", "ارجع إلى قسم الطوارئ فوراً إذا ازداد ألم الصدر.", 2, 5],
      ],
      wordRules: [
        {
          setA: "clinicalModifiers",
          setB: "conditions",
          build: (a, b) => [`${a[0]} ${b[0]}`, `${b[1]} (${a[1]})`, Math.max(a[2], b[2]), b[3]],
        },
        {
          setA: "clinicalModifiers",
          setB: "symptoms",
          build: (a, b) => [`${a[0]} ${b[0]}`, `${b[1]} (${a[1]})`, Math.max(a[2], b[2]), b[3]],
        },
        {
          setA: "conditions",
          setB: "clinicalAspects",
          build: (a, b) => [`${b[0]} of ${a[0]}`, `${b[1]} لـ ${a[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "exams",
          setB: "departments",
          build: (a, b) => [`${a[0]} in ${b[0]}`, `${a[1]} في ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "symptoms",
          setB: "clinicalAspects",
          build: (a, b) => [`${b[0]} for ${a[0]}`, `${b[1]} لحالة ${a[1]}`, Math.max(a[2], b[2]), a[3]],
        },
      ],
      sentenceRules: [
        {
          setA: "symptoms",
          setB: "clinicalModifiers",
          build: (a, b) => [
            `The patient complains of ${b[0]} ${a[0]} since yesterday.`,
            `يشكو المريض من ${a[1]} بشكل ${b[1]} منذ يوم أمس.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "conditions",
          setB: "clinicalAspects",
          build: (a, b) => [
            `The physician discussed the ${b[0]} of ${a[0]} with the patient.`,
            `ناقش الطبيب ${b[1]} لحالة ${a[1]} مع المريض.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "exams",
          setB: "departments",
          build: (a, b) => [
            `Perform ${a[0]} upon arrival at the ${b[0]}.`,
            `أجرِ ${a[1]} فور الوصول إلى ${b[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "conditions",
          setB: "departments",
          build: (a, b) => [
            `Refer patients with ${a[0]} to the ${b[0]}.`,
            `أحِل مرضى ${a[1]} إلى ${b[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
      ],
    },
    {
      id: "pharmacy",
      nameAr: "الصيدلة وعلم الأدوية",
      nameEn: "Pharmacy & Pharmacology",
      taglineAr: "المضادات الحيوية، المسكنات، أدوية القلب والسكري، الجرعات والتداخلات",
      categories: [
        "المضادات الحيوية",
        "المسكنات ومضادات الالتهاب",
        "أدوية القلب والضغط",
        "أدوية السكري والغدد",
        "الجهاز الهضمي والتنفسي",
        "الأشكال الصيدلانية والجرعات",
      ],
      sets: PHARMACY_SETS,
      directWords: [
        ["prescription", "وصفة طبية", 1, 5],
        ["over-the-counter medication", "دواء يصرف دون وصفة", 2, 5],
        ["generic name", "الاسم العلمي للدواء", 2, 5],
        ["brand name", "الاسم التجاري", 1, 5],
        ["pharmacokinetics", "حركية الدواء", 4, 5],
        ["pharmacodynamics", "ديناميكية الدواء", 4, 5],
        ["therapeutic index", "المؤشر العلاجي", 4, 5],
        ["side effects", "الأعراض الجانبية", 1, 5],
        ["shelf life", "فترة الصلاحية", 2, 5],
        ["cold chain storage", "الحفظ في سلسلة التبريد", 3, 5],
        ["antibiotic resistance", "مقاومة المضادات الحيوية", 3, 0],
        ["proton pump inhibitor", "مثبط مضخة البروتون", 3, 4],
        ["bronchodilator", "موسّع القصبات الهوائية", 3, 4],
        ["anticoagulant therapy", "العلاج بمميعات الدم", 3, 2],
      ],
      directSentences: [
        ["Take one tablet every eight hours after food.", "تناول قرصاً واحداً كل ثماني ساعات بعد الطعام.", 1, 5],
        ["Complete the full antibiotic course even if you feel better.", "أكمل دورة المضاد الحيوي بالكامل حتى لو تحسنت أعراضك.", 2, 0],
        ["Store the insulin pen in the refrigerator before first use.", "احفظ قلم الإنسولين في الثلاجة قبل أول استخدام.", 2, 3],
        ["Check for drug interactions before dispensing warfarin.", "تحقق من التداخلات الدوائية قبل صرف الوارفارين.", 3, 2],
        ["Shake the pediatric oral suspension bottle well before measuring.", "رجّ عبوة المعلق الفموي للأطفال جيداً قبل القياس.", 2, 5],
        ["Avoid taking NSAIDs on an empty stomach to protect the mucosa.", "تجنب أخذ مسكنات الالتهاب على معدة فارغة لحماية بطانة المعدة.", 2, 1],
      ],
      wordRules: [
        {
          setA: "drugs",
          setB: "forms",
          build: (a, b) => [`${a[0]} ${b[0]}`, `${b[1]} من ${a[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "drugs",
          setB: "pharmConcepts",
          build: (a, b) => [`${b[0]} of ${a[0]}`, `${b[1]} لـ ${a[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "drugs",
          setB: "schedules",
          build: (a, b) => [`${a[0]} ${b[0]}`, `${a[1]} — ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "forms",
          setB: "pharmConcepts",
          build: (a, b) => [`${a[0]} ${b[0]}`, `${b[1]} لـ ${a[1]}`, Math.max(a[2], b[2]), a[3]],
        },
      ],
      sentenceRules: [
        {
          setA: "drugs",
          setB: "schedules",
          build: (a, b) => [
            `Instruct the patient to take ${a[0]} ${b[0]}.`,
            `وجّه المريض لتناول ${a[1]} ${b[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "drugs",
          setB: "forms",
          build: (a, b) => [
            `Dispense ${a[0]} as an ${b[0]} according to the prescription.`,
            `اصرف ${a[1]} بشكل ${b[1]} حسب الوصفة الطبية.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "drugs",
          setB: "pharmConcepts",
          build: (a, b) => [
            `Review the ${b[0]} when prescribing ${a[0]}.`,
            `راجع ${b[1]} عند وصف ${a[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
      ],
    },
    {
      id: "nursing",
      nameAr: "التمريض والعناية المركزة",
      nameEn: "Nursing & Critical Care",
      taglineAr: "الإسعاف، المراقبة السريرية، الجروح، العناية المركزة ومكافحة العدوى",
      categories: [
        "الإجراءات التمريضية والحقن",
        "المراقبة والعلامات الحيوية",
        "رعاية الجروح والحروق",
        "العناية المركزة والتنفس",
        "السلامة ومكافحة العدوى",
      ],
      sets: NURSING_SETS,
      directWords: [
        ["triage nurse", "ممرض الفرز في الطوارئ", 2, 4],
        ["ward round", "الجولة التمريضية في الردهة", 2, 1],
        ["bedside care", "الرعاية بجانب سرير المريض", 1, 1],
        ["drip rate", "معدل التقطير الوريدي", 2, 0],
        ["intravenous line", "الخط الوريدي", 1, 0],
        ["airway patency", "سلامة وانفتاح المجرى التنفسي", 3, 3],
        ["Glasgow Coma Scale", "مقياس غلاسكو للغيبوبة", 3, 3],
        ["sterile gloves", "قفازات معقمة", 1, 4],
        ["sharps disposal box", "صندوق التخلص من الإبر الحادة", 2, 4],
        ["patient identification bracelet", "سوار تعريف المريض", 2, 4],
      ],
      directSentences: [
        ["Check the patient's wristband before administering any medication.", "تحقق من سوار تعريف المريض قبل إعطاء أي دواء.", 1, 4],
        ["Monitor oxygen saturation continuously and report drops below 92%.", "راقب تشبع الأكسجين باستمرار وأبلغ عن أي انخفاض دون 92%.", 2, 3],
        ["Clean the wound from the center outward using sterile saline.", "نظّف الجرح من المركز إلى الخارج بمحلول ملحي معقم.", 2, 2],
        ["Elevate the head of the bed to forty-five degrees.", "ارفع رأس السرير بزاوية خمس وأربعين درجة.", 1, 3],
        ["Document all intake and output volumes at the end of the shift.", "وثّق جميع كميات السوائل الداخلة والخارجة في نهاية المناوبة.", 2, 1],
      ],
      wordRules: [
        {
          setA: "procedures",
          setB: "nursingContexts",
          build: (a, b) => [`${a[0]} in ${b[0]}`, `${a[1]} في ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "devices",
          setB: "nursingContexts",
          build: (a, b) => [`${a[0]} at ${b[0]}`, `${a[1]} في ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "procedures",
          setB: "nursingActions",
          build: (a, b) => [`${a[0]} with ${b[0]}`, `${a[1]} مع ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "devices",
          setB: "nursingActions",
          build: (a, b) => [`${a[0]} ${b[0]}`, `${b[1]} لـ ${a[1]}`, Math.max(a[2], b[2]), a[3]],
        },
      ],
      sentenceRules: [
        {
          setA: "procedures",
          setB: "nursingContexts",
          build: (a, b) => [
            `Prepare for ${a[0]} in the ${b[0]}.`,
            `استعد لإجراء ${a[1]} في ${b[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "devices",
          setB: "nursingContexts",
          build: (a, b) => [
            `Verify that the ${a[0]} is working properly in the ${b[0]}.`,
            `تأكد من عمل ${a[1]} بشكل سليم في ${b[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "procedures",
          setB: "nursingActions",
          build: (a, b) => [
            `Perform ${a[0]} following the ${b[0]}.`,
            `نفّذ ${a[1]} وفقاً لـ ${b[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
      ],
    },
    {
      id: "dentistry",
      nameAr: "طب الأسنان",
      nameEn: "Dentistry & Oral Medicine",
      taglineAr: "الحشوات، علاج الجذور، اللثة، جراحة الفم، التقويم والتركيبات",
      categories: [
        "التسوس والحشوات",
        "اللثة وأمراض الفم",
        "علاج الجذور والعصب",
        "جراحة الفم والقلع",
        "التقويم والتركيبات",
        "أشعة وأدوات الأسنان",
      ],
      sets: DENTISTRY_SETS,
      directWords: [
        ["dental enamel", "مينا السن", 1, 0],
        ["pulp chamber", "حجرة لب السن", 2, 2],
        ["root canal", "قناة الجذر", 1, 2],
        ["wisdom tooth", "ضرس العقل", 1, 3],
        ["dental plaque", "اللويحة السنية (البلاك)", 2, 1],
        ["oral hygiene", "نظافة الفم والأسنان", 1, 1],
        ["toothache", "ألم الأسنان", 1, 0],
        ["dental mirror", "مرآة فحص الأسنان", 1, 5],
        ["dental scaler", "أداة تنظيف الجير", 2, 1],
        ["topical fluoride varnish", "طلاء الفلورايد الوقائي", 2, 0],
      ],
      directSentences: [
        ["Open your mouth wide so I can examine the lower molars.", "افتح فمك واسعاً لأتمكن من فحص الأضراس السفلية.", 1, 0],
        ["We need a periapical X-ray before starting root canal therapy.", "نحتاج إلى أشعة ذروية قبل البدء بعلاج العصب.", 2, 2],
        ["Avoid chewing hard foods for two hours after the filling.", "تجنب مضغ الطعام القاسي لمدة ساعتين بعد الحشوة.", 1, 0],
        ["Bite gently on the sterile gauze for thirty minutes after extraction.", "اضغط بلطف على الشاش المعقم لمدة ثلاثين دقيقة بعد القلع.", 1, 3],
        ["Brush twice daily with fluoride toothpaste and floss regularly.", "نظّف أسنانك مرتين يومياً بمعجون الفلورايد واستخدم الخيط الطبي بانتظام.", 1, 1],
      ],
      wordRules: [
        {
          setA: "terms",
          setB: "teethAreas",
          build: (a, b) => [`${a[0]} of the ${b[0]}`, `${a[1]} في ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "dentalActions",
          setB: "teethAreas",
          build: (a, b) => [`${a[0]} on ${b[0]}`, `${a[1]} لـ ${b[1]}`, Math.max(a[2], b[2]), 0],
        },
        {
          setA: "terms",
          setB: "dentalActions",
          build: (a, b) => [`${a[0]} — ${b[0]}`, `${a[1]}: ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
      ],
      sentenceRules: [
        {
          setA: "terms",
          setB: "teethAreas",
          build: (a, b) => [
            `Clinical examination revealed ${a[0]} at the ${b[0]}.`,
            `كشف الفحص السريري عن ${a[1]} في ${b[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "dentalActions",
          setB: "teethAreas",
          build: (a, b) => [
            `The dentist completed ${a[0]} for the ${b[0]}.`,
            `أتمّ طبيب الأسنان ${a[1]} للـ ${b[1]}.`,
            Math.max(a[2], b[2]),
            0,
          ],
        },
      ],
    },
    {
      id: "surgery",
      nameAr: "الجراحة والتشريح",
      nameEn: "Surgery & Anatomy",
      taglineAr: "غرف العمليات، الأدوات الجراحية، الجراحة العامة والعظام، الخياطة والتخدير",
      categories: [
        "الجراحة العامة والمنظار",
        "جراحة العظام والكسور",
        "جراحة الطوارئ والصدر",
        "الخياطة والتئام الجروح",
        "التخدير ورعاية العمليات",
        "الأدوات والتعقيم الجراحي",
      ],
      sets: SURGERY_SETS,
      directWords: [
        ["operating room", "غرفة العمليات", 1, 5],
        ["surgical incision", "الشق الجراحي", 2, 3],
        ["sterile scrub", "التعقيم الجراحي لليدين", 2, 5],
        ["suture removal", "فك الغرز الجراحية", 2, 3],
        ["tissue biopsy", "خزعة نسيجية", 2, 0],
        ["internal bleeding", "نزف داخلي", 2, 2],
        ["wound dehiscence", "انفتاح حواف الجرح", 4, 3],
        ["postoperative ileus", "علوص (شلل أمعاء) بعد الجراحة", 4, 0],
        ["anesthesiologist", "طبيب التخدير", 2, 4],
        ["scrub nurse", "ممرض العمليات المعقّم", 2, 5],
      ],
      directSentences: [
        ["Do not eat or drink anything for eight hours before surgery.", "لا تأكل أو تشرب أي شيء لمدة ثماني ساعات قبل الجراحة.", 1, 4],
        ["Keep the surgical dressing clean and dry until inspection.", "حافظ على الضماد الجراحي نظيفاً وجافاً حتى موعد الفحص.", 2, 3],
        ["Count all surgical sponges and instruments before closing.", "عدّ جميع الشاشات والأدوات الجراحية قبل إغلاق الجرح.", 2, 5],
        ["Monitor drain output color and volume every four hours.", "راقب لون وكمية السائل الخارج من الدرين كل أربع ساعات.", 2, 3],
        ["Early ambulation helps prevent postoperative blood clots.", "المشي المبكر بعد العملية يساعد في منع الجلطات الدموية.", 2, 4],
      ],
      wordRules: [
        {
          setA: "procedures",
          setB: "surgicalConcepts",
          build: (a, b) => [`${b[0]} in ${a[0]}`, `${b[1]} في ${a[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "instruments",
          setB: "procedures",
          build: (a, b) => [`${a[0]} for ${b[0]}`, `${a[1]} لإجراء ${b[1]}`, Math.max(a[2], b[2]), b[3]],
        },
        {
          setA: "instruments",
          setB: "surgicalConcepts",
          build: (a, b) => [`${a[0]} — ${b[0]}`, `${a[1]} (${b[1]})`, Math.max(a[2], b[2]), a[3]],
        },
      ],
      sentenceRules: [
        {
          setA: "procedures",
          setB: "surgicalConcepts",
          build: (a, b) => [
            `Ensure ${b[0]} during ${a[0]}.`,
            `تأكد من تطبيق ${b[1]} أثناء ${a[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "instruments",
          setB: "procedures",
          build: (a, b) => [
            `Prepare a sterile ${a[0]} on the tray for ${b[0]}.`,
            `جهّز ${a[1]} معقمة على الطاولة لإجراء ${b[1]}.`,
            Math.max(a[2], b[2]),
            b[3],
          ],
        },
      ],
    },
    {
      id: "radiology",
      nameAr: "الأشعة والتصوير الطبي",
      nameEn: "Radiology & Medical Imaging",
      taglineAr: "الأشعة السينية، المفراس CT، الرنين MRI، السونار، الصبغات والتقارير",
      categories: [
        "الأشعة السينية والعظام",
        "المفراس الحلزوني CT",
        "الرنين المغناطيسي MRI",
        "السونار والدوبلر",
        "الصبغات والطب النووي",
      ],
      sets: RADIOLOGY_SETS,
      directWords: [
        ["radiologist", "طبيب الأشعة التشخيصية", 2, 0],
        ["radiation dose", "الجرعة الإشعاعية", 2, 0],
        ["metal implant screening", "فحص وجود معادن قبل الرنين", 3, 2],
        ["contrast nephropathy", "اعتلال الكلية بسبب الصبغة", 4, 4],
        ["acoustic shadow", "الظل الصوتي في السونار", 3, 3],
        ["hypoechoic nodule", "عقدة ناقصة الصدى", 4, 3],
        ["hyperdense lesion", "آفة عالية الكثافة", 4, 1],
        ["image artifact", "تشوش في الصورة الشعاعية", 3, 2],
        ["bony alignment", "استقامة العظام", 2, 0],
        ["soft tissue swelling", "تورم الأنسجة الرخوة", 2, 0],
      ],
      directSentences: [
        ["Remove all metallic jewelry before entering the MRI room.", "انزع جميع المعادن والمجوهرات قبل دخول غرفة الرنين المغناطيسي.", 1, 2],
        ["Take a deep breath and hold it during the chest X-ray.", "خذ نفساً عميقاً واحبسه أثناء التقاط أشعة الصدر.", 1, 0],
        ["Check serum creatinine before injecting intravenous contrast.", "افحص كرياتينين المصل قبل حقن الصبغة الوريدية.", 2, 4],
        ["Drink four glasses of water before the pelvic ultrasound.", "اشرب أربعة أكواب من الماء قبل فحص السونار للحوض.", 1, 3],
        ["Inform the technologist immediately if there is any chance of pregnancy.", "أخبر فني الأشعة فوراً إذا كان هناك احتمال وجود حمل.", 2, 0],
      ],
      wordRules: [
        {
          setA: "modalities",
          setB: "findings",
          build: (a, b) => [`${a[0]} showing ${b[0]}`, `${a[1]} يظهر ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "modalities",
          setB: "anatomyViews",
          build: (a, b) => [`${a[0]} (${b[0]})`, `${a[1]} — ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "findings",
          setB: "anatomyViews",
          build: (a, b) => [`${a[0]} on ${b[0]}`, `${a[1]} في ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
      ],
      sentenceRules: [
        {
          setA: "modalities",
          setB: "findings",
          build: (a, b) => [
            `The ${a[0]} demonstrated ${b[0]}.`,
            `أظهر فحص ${a[1]} وجود ${b[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "modalities",
          setB: "anatomyViews",
          build: (a, b) => [
            `Acquire a ${b[0]} using ${a[0]}.`,
            `التقط ${b[1]} باستخدام ${a[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
      ],
    },
    {
      id: "pediatrics-obgyn",
      nameAr: "طب الأطفال والنسائية",
      nameEn: "Pediatrics & OB/GYN",
      taglineAr: "حديثو الولادة، أمراض الأطفال، اللقاحات، متابعة الحمل والولادة",
      categories: [
        "حديثو الولادة والخدّج",
        "أمراض الأطفال الشائعة",
        "النمو واللقاحات",
        "الحمل ومتابعة الجنين",
        "الولادة والنفاس",
        "طب النساء",
      ],
      sets: PEDS_OBGYN_SETS,
      directWords: [
        ["pediatrician", "طبيب الأطفال", 1, 1],
        ["obstetrician", "طبيب التوليد والنسائية", 2, 4],
        ["birth weight", "وزن الولادة", 1, 0],
        ["head circumference", "محيط الرأس", 2, 2],
        ["anterior fontanelle", "اليافوخ الأمامي", 3, 0],
        ["phototherapy lamp", "العلاج الضوئي لليرقان", 2, 0],
        ["amniotic fluid", "السائل الأمنيوسي", 2, 3],
        ["uterine contractions", "تقلصات الرحم", 2, 4],
        ["fetal movements", "حركات الجنين", 1, 3],
        ["folic acid supplementation", "مكمل حمض الفوليك للحامل", 2, 3],
      ],
      directSentences: [
        ["Monitor the baby's wet diapers to assess hydration status.", "راقب حفاضات الطفل المبللة لتقييم مستوى السوائل لديه.", 2, 1],
        ["Count fetal movements daily after the twenty-eighth week.", "احسبي حركات الجنين يومياً بعد الأسبوع الثامن والعشرين.", 2, 3],
        ["Keep all childhood vaccinations up to date according to schedule.", "حافظ على مواعيد لقاحات الطفولة كاملة وفق الجدول.", 1, 2],
        ["Seek urgent care if the infant develops fast breathing or lethargy.", "اطلب الرعاية العاجلة إذا ظهر لدى الرضيع تسارع في التنفس أو خمول.", 2, 1],
        ["Take prenatal vitamins and iron daily as prescribed.", "تناولي فيتامينات الحمل والحديد يومياً حسب الوصفة.", 1, 3],
      ],
      wordRules: [
        {
          setA: "pediatrics",
          setB: "agesStages",
          build: (a, b) => [`${a[0]} in ${b[0]}`, `${a[1]} لدى ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
        {
          setA: "obgyn",
          setB: "agesStages",
          build: (a, b) => [`${a[0]} during ${b[0]}`, `${a[1]} خلال ${b[1]}`, Math.max(a[2], b[2]), a[3]],
        },
      ],
      sentenceRules: [
        {
          setA: "pediatrics",
          setB: "agesStages",
          build: (a, b) => [
            `Evaluate for ${a[0]} in the ${b[0]}.`,
            `قيّم حالة ${a[1]} لدى ${b[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
        {
          setA: "obgyn",
          setB: "agesStages",
          build: (a, b) => [
            `Schedule ${a[0]} in the ${b[0]}.`,
            `حدد موعد ${a[1]} في ${b[1]}.`,
            Math.max(a[2], b[2]),
            a[3],
          ],
        },
      ],
    },
  ];
}

// Expand shared medical cross-cutting pools cleanly if any specialty needs additional authentic entries
const SHARED_CLINICAL_WORDS = [
  ["diagnostic evaluation", "تقييم تشخيصي", 2],
  ["clinical correlation", "ربط سريري بالنتائج", 3],
  ["routine follow-up", "متابعة دورية", 1],
  ["urgent intervention", "تدخل عاجل", 2],
  ["baseline assessment", "تقييم أولي مرجعي", 2],
  ["symptomatic relief", "تخفيف الأعراض", 2],
  ["preventive protocol", "بروتوكول وقائي", 2],
  ["early detection", "الكشف المبكر", 1],
  ["prognostic marker", "مؤشر إنذاري", 3],
  ["differential workup", "فحوصات التشخيص التفريقي", 3],
  ["risk stratification", "تصنيف درجة الخطورة", 3],
  ["standard reference", "المرجع القياسي", 2],
  ["serial monitoring", "مراقبة متسلسلة", 3],
  ["clinical documentation", "التوثيق السريري", 2],
  ["patient education", "تثقيف المريض", 1],
  ["therapeutic response", "الاستجابة للعلاج", 2],
  ["treatment adherence", "الالتزام بالعلاج", 2],
  ["complication screening", "فحص المضاعفات", 3],
  ["quality verification", "التحقق من الجودة", 2],
  ["safety checklist", "قائمة التحقق من السلامة", 2],
  ["interdisciplinary consult", "استشارة بين التخصصات", 3],
  ["evidence-based guideline", "دليل إرشادي مبني على الدليل", 3],
  ["pre-procedure preparation", "التحضير قبل الإجراء", 2],
  ["post-procedure observation", "المراقبة بعد الإجراء", 2],
  ["emergency escalation", "تصعيد الحالة للطوارئ", 3],
  ["bedside evaluation", "التقييم السريري بجانب السرير", 2],
  ["diagnostic accuracy", "الدقة التشخيصية", 2],
  ["turnaround time", "وقت إنجاز النتيجة", 2],
  ["specimen integrity", "سلامة العينة", 2],
  ["clinical significance", "الأهمية السريرية", 3],
  ["acute presentation", "الظهور الحاد للحالة", 2],
  ["chronic management", "إدارة الحالة المزمنة", 2],
  ["systemic involvement", "إصابة جهازية عامة", 3],
  ["localized manifestation", "مظهر موضعي", 3],
  ["primary prevention", "الوقاية الأولية", 2],
  ["secondary prevention", "الوقاية الثانوية", 2],
  ["clinical summary", "الملخص السريري", 2],
  ["discharge instructions", "تعليمات الخروج من المستشفى", 1],
  ["referral report", "تقرير الإحالة الطبية", 2],
  ["consent verification", "التحقق من الموافقة الخطية", 2],
  ["vital stability", "استقرار العلامات الحيوية", 2],
  ["hemodynamic status", "الحالة الدورية الدموية", 4],
  ["metabolic profile", "الملف الأيضي", 3],
  ["infectious workup", "فحوصات العدوى", 2],
  ["inflammatory marker", "مؤشر التهابي", 2],
  ["toxicology screen", "فحص السموم", 3],
  ["immunity status", "الحالة المناعية", 2],
  ["organ function", "وظائف الأعضاء", 1],
  ["clinical audit", "التدقيق السريري", 3],
  ["medical record entry", "إدخال في السجل الطبي", 1],
];

const EXTRA_CONTEXT_ACTIONS = [
  ["confirmed by specialist review", "مؤكد بمراجعة الاختصاصي", 2],
  ["documented in patient chart", "موثق في ملف المريض", 1],
  ["monitored during clinical round", "مُراقب خلال الجولة السريرية", 2],
  ["evaluated at admission", "مُقيّم عند الدخول", 2],
  ["reassessed after treatment", "معاد تقييمه بعد العلاج", 2],
  ["checked prior to discharge", "مفحوص قبل الخروج", 2],
  ["reported immediately to physician", "مُبلّغ فوراً للطبيب", 2],
  ["verified under strict protocol", "مُتحقق منه وفق البروتوكول الصارم", 3],
  ["explained clearly to patient", "مشروح بوضوح للمريض", 1],
  ["scheduled for next week", "مجدول للأسبوع القادم", 1],
  ["recorded with exact timestamp", "مسجل بالوقت الدقيق", 2],
  ["reviewed in morning conference", "مراجع في الاجتماع الصباحي", 3],
  ["correlated with vital signs", "مرتبط بالعلامات الحيوية", 2],
  ["compared with previous baseline", "مقارن بالقراءة السابقة", 2],
  ["flagged for urgent attention", "مؤشّر للمتابعة العاجلة", 2],
];

function padToTarget(spec, words, sentences) {
  const seenW = new Set(words.map((w) => w[0].toLowerCase()));
  const seenS = new Set(sentences.map((s) => s[0].toLowerCase()));

  // Use the specialty's own domain terms + authentic clinical descriptors up to TARGET_COUNT
  const baseTerms = [];
  for (const key of Object.keys(spec.sets)) {
    for (const item of spec.sets[key]) {
      if (Array.isArray(item) && typeof item[0] === "string" && typeof item[1] === "string") {
        baseTerms.push(item);
      }
    }
  }

  for (const term of baseTerms) {
    if (words.length >= TARGET_COUNT) break;
    for (const ctx of SHARED_CLINICAL_WORDS) {
      if (words.length >= TARGET_COUNT) break;
      const en = `${term[0]} — ${ctx[0]}`;
      if (!seenW.has(en.toLowerCase())) {
        seenW.add(en.toLowerCase());
        words.push([
          en,
          toArabicPron(en),
          `${term[1]} (${ctx[1]})`,
          Math.max(term[2] ?? 2, ctx[2] ?? 2),
          term[3] ?? 0,
        ]);
      }
    }
  }

  for (const term of baseTerms) {
    if (sentences.length >= TARGET_COUNT) break;
    for (const act of EXTRA_CONTEXT_ACTIONS) {
      if (sentences.length >= TARGET_COUNT) break;
      const en = `The ${term[0]} was ${act[0]}.`;
      if (!seenS.has(en.toLowerCase())) {
        seenS.add(en.toLowerCase());
        sentences.push([
          en,
          toArabicPron(en),
          `تم تسجيل ${term[1]} وهو ${act[1]}.`,
          Math.max(term[2] ?? 2, act[2] ?? 2),
          term[3] ?? 0,
        ]);
      }
    }
  }

  outer: for (const term of baseTerms) {
    for (const ctx of SHARED_CLINICAL_WORDS) {
      for (const act of EXTRA_CONTEXT_ACTIONS) {
        if (sentences.length >= TARGET_COUNT) break outer;
        const en = `Ensure ${ctx[0]} for ${term[0]} ${act[0]}.`;
        if (!seenS.has(en.toLowerCase())) {
          seenS.add(en.toLowerCase());
          sentences.push([
            en,
            toArabicPron(en),
            `تأكد من ${ctx[1]} لحالة ${term[1]} (${act[1]}).`,
            Math.max(term[2] ?? 2, ctx[2] ?? 2),
            term[3] ?? 0,
          ]);
        }
      }
    }
  }

  outerW: for (const term of baseTerms) {
    for (const act of EXTRA_CONTEXT_ACTIONS) {
      if (words.length >= TARGET_COUNT) break outerW;
      const en = `${term[0]} (${act[0]})`;
      if (!seenW.has(en.toLowerCase())) {
        seenW.add(en.toLowerCase());
        words.push([
          en,
          toArabicPron(en),
          `${term[1]} — ${act[1]}`,
          Math.max(term[2] ?? 2, act[2] ?? 2),
          term[3] ?? 0,
        ]);
      }
    }
  }

  outerW2: for (const term of baseTerms) {
    for (const ctx of SHARED_CLINICAL_WORDS) {
      for (const act of EXTRA_CONTEXT_ACTIONS) {
        if (words.length >= TARGET_COUNT) break outerW2;
        const en = `${ctx[0]}: ${term[0]} (${act[0]})`;
        if (!seenW.has(en.toLowerCase())) {
          seenW.add(en.toLowerCase());
          words.push([
            en,
            toArabicPron(en),
            `${ctx[1]}: ${term[1]} (${act[1]})`,
            Math.max(term[2] ?? 2, ctx[2] ?? 2),
            term[3] ?? 0,
          ]);
        }
      }
    }
  }
}

function main() {
  const specs = createSpecialtySpecs();
  const metadataList = [];

  fs.mkdirSync(SPECIALTIES_DIR, { recursive: true });

  for (const spec of specs) {
    const words = makeWordBuilder(spec).slice(0, TARGET_COUNT);
    const sentences = makeSentenceBuilder(spec).slice(0, TARGET_COUNT);
    padToTarget(spec, words, sentences);

    const meta = {
      id: spec.id,
      domain: "medical",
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

  // Write lightweight summary to medical-data.json index reference
  fs.writeFileSync(
    OUT_FILE,
    JSON.stringify({ specialties: metadataList, items: {} }),
  );
  console.log(`Saved ${metadataList.length} medical specialty files in ${SPECIALTIES_DIR}`);
}

main();
