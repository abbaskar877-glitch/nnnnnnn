import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const rawWords = JSON.parse(fs.readFileSync(path.join(ROOT, "public/en-words.json"), "utf8"));
const rawSentences = JSON.parse(fs.readFileSync(path.join(ROOT, "data/sentences-full.json"), "utf8"));
const oxData = JSON.parse(fs.readFileSync(path.join(ROOT, "data/oxford-5000.json"), "utf8"));

// =========================================================================
// 1. STRICT SAFETY & CLEANLINESS FILTERS (NO NSFW / PROFANITY / DRUGS / SLURS)
// =========================================================================
const UNSAFE_EN_RE =
  /\b(sex|sexual|sexually|sexuality|sexy|sexist|sensual\w*|erotic\w*|porn|porno|pornography|pornographic|xxx|nude|nudity|naked|fetish\w*|orgasm\w*|orgy|threesome|masturbat\w*|penis|vagina|vulva|clitoris|boob|boobs|tit|tits|nipple|nipples|breast|breasts|breastfeed\w*|anal|oral|fuck\w*|shit\w*|bitch\w*|whore\w*|slut\w*|bastard\w*|dick\w*|cock\w*|pussy|pussies|cunt\w*|asshole\w*|hooker\w*|prostitut\w*|escort|stripper|stripped|condom\w*|viagra|dildo\w*|hentai|incest\w*|rape|raped|raping|rapist|molest\w*|pedophil\w*|paedophil\w*|bdsm|kinky|kink\w*|horny|lesbian\w*|gay|gays|homosexual\w*|bisexual\w*|transgender\w*|queer|queerer|lgbt\w*|sodomy|adultery|fornicat\w*|cum|jizz|sperm|semen|ejaculat\w*|erection|libido|arousal|foreplay|caress\w*|bestiality|coitus|hymen|nymphomaniac\w*|raunchy|saucy|randy|eunuch\w*|testicle\w*|scrotum|genital\w*|pubic|lust|lustful|seduc\w*|brothel|brothels|playboy|lingerie|bikini|panties|thong|bra|bras|underwear|intercourse|virgin|virgins|virginity|virgo|maiden\w*|promiscuous|harlot|concubine|pimp|pervert\w*|deviant|obscene|obscenity|vulgar|lewd|indecent|copulat\w*|circumcis\w*|foreskin|buttock\w*|butt|ass|asses|crotch|insemination|peyote|tryst|shag|shags|shagging|pee|peed|peeing|piss\w*|poop\w*|feces|excrement|urine|urinary|urology|menstrual|menstruat\w*|urinat\w*|squirt\w*|spank\w*|muff|crap\w*|turd\w*|fart\w*|ganja|marijuana|cannabis|cocaine|heroin|meth|methamphetamine|opium|ecstasy|lsd|narcotic\w*|vodka|whiskey|whisky|beer|beers|wine|wines|tequila|cocktail\w*|martini\w*|manhattan|mead|liquor|champagne|rum|gin|brewery|drunk|drunken|drunkard|hangover|intoxicat\w*|wino|winos|casino|gambl\w*|poker|roulette|cigarette\w*|cigar\w*|tobacco|vape|vaping|rollie|kkk|nazi\w*|swastika|whitey|midget\w*|cutthroat|slur\w*)\b/i;

const UNSAFE_AR_RE =
  /(جنس|جنسي|جنسية|إباح|اباح|عاري|عارية|تعرّي|تعري|ثدي|أثداء|نهد|قضيب|مهبل|شرج|شرجي|مؤخرة|أرداف|عاهر|عاهرة|زنا|الزنا|شاذ|شواذ|شذوذ|مثلي|مثلية|سحاق|لوطي|لواط|نكاح|دعارة|بغاء|سكس|نيك|ينكح|شهوة|شهواني|شبق|إغتصاب|اغتصاب|مواقعة|مجامعة|الجماع|مداعب|واقي ذكري|حلمة|مني|حيض|طمث|بظر|قلفة|خصية|خصي|مخصي|فرج المرأة|غشاء البكارة|عذراء|بهيمي|خمر|خمور|كحول|نبيذ|بيرة|جعة|ويسكي|فودكا|مارتيني|كوكتيل|مخمور|ثمل|سكران|قمار|مقامر|كازينو|بوكر|حشيش|ماريجوانا|كوكايين|هيروين|مخدرات|أفيون|السيجارة الملفوفة|سجائر|سيجارة|ملابس داخلية|سوتيان|إخصاء|نذل|سافل|بذيء|بذاء|مخنث|دياثة|ماخور|تبول|البول|المبولة|غائط|براز|سفاح)/i;

function isUnsafeEntry(en, ar) {
  const low = String(en || "").trim().toLowerCase();
  const singular =
    low.endsWith("ies") && low.length > 4
      ? low.slice(0, -3) + "y"
      : low.endsWith("es") && low.length > 4
        ? low.slice(0, -2)
        : low.endsWith("s") && low.length > 3
          ? low.slice(0, -1)
          : low;
  return UNSAFE_EN_RE.test(low) || UNSAFE_EN_RE.test(singular) || UNSAFE_AR_RE.test(ar || "");
}

// =========================================================================
// 2. VALID PROPER NOUNS (ALWAYS CAPITALIZED & STRICTLY PLACED IN A1/A2)
// =========================================================================
const PROPER_NOUN_LEVEL = new Map();
const addProper = (list, lvl) => {
  for (const w of list) PROPER_NOUN_LEVEL.set(w.toLowerCase(), { canonical: w, level: lvl });
};

addProper(
  [
    "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday",
    "January", "February", "April", "June", "July", "September", "October", "November", "December",
    "English", "Arabic", "French", "Spanish", "German", "Italian", "Turkish", "Japanese", "Chinese", "Korean", "Russian",
    "Africa", "Asia", "Europe", "America", "Australia",
    "Egypt", "Iraq", "Syria", "Jordan", "Lebanon", "Palestine", "Morocco", "Algeria", "Tunisia", "Libya", "Sudan",
    "Yemen", "Oman", "Qatar", "Kuwait", "Bahrain", "Turkey", "India", "Pakistan", "China", "Japan", "Korea",
    "Russia", "Germany", "France", "Italy", "Spain", "England", "Britain", "Canada", "Brazil", "Mexico",
  ],
  0,
);

addProper(
  [
    "American", "British", "European", "Asian", "African", "Canadian", "Australian", "Greek", "Latin",
    "Arab", "Arabian", "Brazilian", "Mexican", "Thai", "Polish", "Turkish", "Russian", "Indian",
    "Egyptian", "Iraqi", "Syrian", "Jordanian", "Lebanese", "Palestinian", "Moroccan", "Algerian",
    "Tunisian", "Libyan", "Sudanese", "Yemeni", "Omani", "Qatari", "Kuwaiti", "Bahraini", "Saudi",
    "Emirati", "Pakistani", "Indonesian", "Malaysian", "Vietnamese", "Nigerian", "Kenyan", "Ethiopian",
    "Iranian", "Dutch", "Danish", "Swedish", "Norwegian", "Finnish", "Belgian", "Swiss", "Austrian",
    "Portuguese", "Hungarian", "Czech", "Romanian", "Ukrainian", "Estonian", "Filipino", "Armenian",
    "Scandinavian",
    "Portugal", "Greece", "Sweden", "Norway", "Denmark", "Finland", "Poland", "Austria", "Switzerland",
    "Belgium", "Netherlands", "Ireland", "Scotland", "Wales", "Argentina", "Chile", "Colombia", "Peru",
    "Ecuador", "Guatemala", "Togo", "Thailand", "Vietnam", "Malaysia", "Indonesia", "Philippines",
    "Nigeria", "Kenya", "Ethiopia", "Iran", "Niger", "Somalia", "Grenada", "Mongolia",
  ],
  1,
);

const AMBIGUOUS_MONTH_AR = new Map([
  ["march", /مارس|آذار/],
  ["august", /أغسطس|آب/],
]);

// =========================================================================
// 3. BLOCKED GARBAGE (NAMES, US STATES, CITIES, BRANDS, ABBREVIATIONS, WEB SLANG)
// =========================================================================
const CORE_2LETTER_WORDS = new Set([
  "am", "an", "as", "at", "be", "by", "do", "go", "he", "hi", "if", "in", "is", "it",
  "me", "my", "no", "of", "on", "or", "so", "to", "up", "us", "we",
]);

const BANNED_NON_VOCAB = new Set([
  "hong", "kong", "iowa", "diego", "dave", "massachusetts", "maryland", "pittsburgh", "samoa",
  "missouri", "philadelphia", "california", "texas", "florida", "virginia", "carolina", "georgia",
  "colorado", "illinois", "arizona", "pennsylvania", "minnesota", "ontario", "houston", "vegas",
  "francisco", "london", "paris", "york", "san", "los", "michigan", "ohio", "alabama", "alaska",
  "arkansas", "connecticut", "delaware", "hawaii", "idaho", "indiana", "kansas", "kentucky",
  "louisiana", "maine", "mississippi", "montana", "nebraska", "nevada", "hampshire", "oregon",
  "dakota", "tennessee", "utah", "vermont", "wisconsin", "wyoming", "oklahoma", "rhode",
  "fujitsu", "medicaid", "microsoft", "sony", "motorola", "ibm", "dell", "ebay", "yahoo", "google",
  "linux", "windows", "oracle", "cisco", "adobe", "intel", "nokia", "samsung", "toyota", "honda",
  "ford", "nissan", "canon", "epson", "xerox", "kodak", "walmart", "amazon", "netflix", "disney",
  "boeing", "yuba", "ephesus", "massey", "siberian", "morrissey", "greensboro", "dutton", "ryder",
  "francesca", "bailey", "joshua", "ada", "aus", "mortimer", "hodge", "brant", "comanche", "tamil",
  "las", "yang", "paso", "gustav", "renoir", "bowery", "jeffersonian", "yangtze", "kabuki",
  // Person names & surnames
  "john", "david", "michael", "paul", "robert", "george", "thomas", "william", "peter", "mary",
  "richard", "mike", "tom", "jack", "chris", "charles", "steve", "scott", "johnson", "jones", "jim",
  "louis", "williams", "jackson", "simon", "frederick", "cohen", "kathy", "emma", "chen", "nicholas",
  "bob", "ann", "ben", "ken", "kelly", "robin", "sandy", "marjorie", "maguire", "maloney", "madsen",
  "walcott", "gustafson", "jansen", "susanne", "whittaker", "schubert", "ito", "abu", "ibn", "han",
  "shu", "bowie", "droopy", "jello", "elvis", "madonna", "charlie", "sarah", "jennifer", "jessica",
  "daniel", "matthew", "anthony", "mark", "steven", "andrew", "kevin", "brian", "edward", "ronald",
  "timothy", "jason", "jeffrey", "ryan", "jacob", "gary", "eric", "stephen", "larry", "justin",
  "brandon", "frank", "gregory", "raymond", "samuel", "patrick", "alexander", "dennis", "jerry",
  "tyler", "aaron", "jose", "henry", "douglas", "adam", "nathan", "zachary", "walter", "kyle",
  "harold", "carl", "arthur", "gerald", "roger", "keith", "jeremy", "terry", "lawrence", "sean",
  "christian", "albert", "joe", "ethan", "austin", "jesse", "willie", "billy", "bryan", "bruce",
  "jordan", "ralph", "roy", "noah", "dylan", "eugene", "wayne", "alan", "juan", "gabriel",
  "lisa", "nancy", "karen", "betty", "helen", "sandra", "donna", "carol", "ruth", "sharon",
  "michelle", "laura", "kimberly", "deborah", "stephanie", "rebecca", "shannon", "kathleen",
  "shirley", "angela", "melissa", "brenda", "amy", "anna", "pamela", "martha", "debra", "amanda",
  "catherine", "christine", "samantha", "janet", "rachel", "carolyn", "maria", "heather", "diane",
  "julie", "joyce", "victoria", "christina", "lauren", "evelyn", "joan", "judith", "megan",
  "cheryl", "andrea", "hannah", "jacqueline", "gloria", "teresa", "sara", "janice", "julia",
  "grace", "judy", "theresa", "beverly", "denise", "marilyn", "amber", "danielle", "brittany",
  "diana", "abigail", "natalie", "sophia", "alexis", "kayla",
  // Abbreviations, short month codes, internet & tech noise, interjections
  "jan", "feb", "mar", "apr", "jun", "jul", "aug", "sep", "sept", "oct", "nov", "dec",
  "mon", "tue", "wed", "thu", "fri", "sat", "sun",
  "res", "info", "html", "http", "https", "php", "sql", "xml", "css", "url", "usb", "pdf",
  "jpg", "png", "gif", "avi", "mp3", "dvd", "vhs", "faq", "ceo", "cfo", "cto", "vip", "diy",
  "atm", "sms", "mms", "gps", "rsvp", "asap", "aka", "etc", "inc", "ltd", "corp", "llc",
  "usa", "uk", "nato", "unesco", "unicef", "fbi", "cia", "non", "pre", "sub", "re", "un",
  "eh", "ow", "wow", "huh", "bah", "boo", "oops", "uh", "um", "ah", "oh", "ha", "hey",
  "web", "blog", "online", "click", "login", "logout", "email", "e-mail", "username", "wifi", "doc", "tech",
  "pcs", "phd", "nasa", "ansi", "noaa", "osha", "usda", "cern", "yuck", "pooh",
  "yale", "owen", "ali", "joey", "gail", "amos", "lowe", "webb", "bach", "khan", "pitt", "polk",
  "kerr", "lange", "locke", "otis", "caine", "tristan", "odin", "hera", "luna", "pegasus",
  "aphrodite", "hercules", "janus", "gatsby", "jeremiah", "andre", "brent", "rodriguez",
  "pasadena", "sheraton", "thames", "usenet", "tibet", "babylon", "chiang", "bordeaux",
  "scarborough", "wimbledon", "pretoria", "siam", "erie", "maya", "mayans", "yuan", "velcro",
  "pong", "pogo", "chevy", "deere", "scylla", "bolshevik", "samaritan", "mack", "bart", "hank",
  "beck", "gage", "lang", "levine", "sutherland", "keynes", "cheyenne", "monmouth", "patti",
  "richter", "chinatown", "acapulco", "polynesia", "neapolitan", "pullman", "tate", "bridgeport",
  "terre", "jive", "kosher", "jewish", "christianity", "tibetan", "lutheran", "protestant",
  "gaelic", "mayo", "nile", "yank", "gospel", "jesus", "christ", "jesuits", "bible", "rabbi",
  "talmud", "biblical",
  "immorality", "debauchery", "jess", "mcmahon", "mcnulty", "effie", "finn", "cochran",
  "pandora", "dade", "haifa", "min", "cheerleaders", "goodwin", "goodyear", "goodrich", "goodman", "goodies",
]);

const VALID_LOANWORD_WHITELIST = new Set([
  "computer", "internet", "video", "camera", "telephone", "television", "radio", "coffee", "pizza",
  "salad", "soup", "cake", "sandwich", "chocolate", "banana", "mango", "lemon", "orange", "tomato",
  "potato", "hotel", "taxi", "bus", "metro", "tram", "bank", "museum", "stadium", "cinema",
  "theater", "theatre", "hospital", "microscope", "telescope", "thermometer", "barometer", "oxygen",
  "hydrogen", "nitrogen", "carbon", "calcium", "sodium", "potassium", "protein", "vitamin", "hormone",
  "enzyme", "bacteria", "virus", "antibiotic", "vaccine", "atom", "electron", "proton", "neutron",
  "photon", "laser", "radar", "sonar", "algorithm", "protocol", "parameter", "syntax", "pixel",
  "matrix", "tensor", "genome", "chromosome", "philosophy", "psychology", "biology", "chemistry",
  "physics", "mathematics", "geometry", "algebra", "geography", "democracy", "diplomacy", "strategy",
  "tactic", "theory", "hypothesis", "synthesis", "analysis", "methodology", "infrastructure",
  "logistics", "bureaucracy", "technology", "engineering", "architecture", "syndrome", "symptom",
  "dollar", "euro", "million", "billion", "trillion", "percent", "gram", "kilogram", "meter",
  "kilometer", "liter", "centimeter", "millimeter", "milliliter", "second", "minute", "hour",
  "classic", "classical", "romantic", "dramatic", "dynamic", "static", "plastic", "elastic",
  "ceramic", "organic", "mechanic", "mechanical", "electronic", "automatic", "acoustic", "magnetic",
  "geometric", "symmetric", "authentic", "chronic", "toxic", "exotic", "logic", "logical", "ethic",
  "ethical", "critic", "critical", "tactical", "clinic", "clinical", "panic", "topic", "cosmic",
  "basic", "public", "republic", "academy", "academic", "economy", "economic", "economics",
  "politics", "political", "policy", "police", "system", "problem", "program", "project", "process",
  "factor", "vector", "sector", "doctor", "actor", "author", "mentor", "sensor", "reactor",
  "monitor", "operator", "generator", "dictator", "senator", "governor", "director", "inspector",
  "professor", "amateur", "premier", "gourmet", "budget", "target", "rocket", "packet", "jacket",
  "ticket", "pocket", "market", "carpet", "blanket", "cabinet", "planet", "comet", "magnet",
  "helmet", "tablet", "bullet", "ballet", "buffet", "desert", "dessert", "medal", "metal", "petal",
  "canal", "panel", "tunnel", "model", "level", "novel", "travel", "marvel", "jewel", "towel",
  "vowel", "symbol", "control", "patrol", "petrol", "crystal", "pistol", "format", "combat",
  "climate", "pirate", "senate", "estate", "mandate", "candidate", "certificate", "duplicate",
  "delicate", "intricate", "adequate", "accurate", "moderate", "separate", "desperate",
  "deliberate", "elaborate", "collaborate", "negotiate", "celebrate", "decorate", "generate",
  "operate", "tolerate", "accelerate", "exaggerate", "evaluate", "regulate", "simulate",
  "stimulate", "formulate", "articulate", "manipulate", "speculate", "calculate", "circulate",
  "populate", "isolate", "translate", "relate", "debate", "create", "locate", "donate", "rotate",
  "migrate", "vibrate", "frustrate", "illustrate", "demonstrate", "concentrate", "integrate",
  "compensate", "investigate", "communicate", "participate", "appreciate", "associate", "eliminate",
  "illuminate", "dominate", "nominate", "estimate", "ultimate", "intimate", "legitimate",
  "approximate", "immediate", "intermediate", "subordinate", "coordinate", "corporate", "advocate",
  "dedicate", "indicate", "replicate", "complicate", "implicate", "fabricate", "lubricate",
  "eradicate", "medicate", "educate", "guitar", "piano", "violin", "cello", "flute", "trumpet",
  "orchestra", "symphony", "opera", "sonata", "koala", "panda", "zebra", "giraffe", "kangaroo",
  "penguin", "dolphin", "gorilla", "chimpanzee", "crocodile", "octopus", "flamingo", "avocado",
  "broccoli", "spinach", "zucchini", "spaghetti", "macaroni", "lasagna", "yogurt", "vanilla",
  "cinnamon", "saffron", "cardamom", "basil", "oregano", "paprika", "jasmine", "lavender", "orchid",
  "tulip", "cactus", "bamboo", "eucalyptus", "mahogany", "platinum", "titanium", "uranium",
  "silicon", "helium", "neon", "argon", "chlorine", "fluorine", "mercury", "cobalt", "nickel",
  "zinc", "copper", "bronze", "granite", "marble", "quartz", "diamond", "emerald", "sapphire",
  "ruby", "amber", "coral", "ivory", "velvet", "cotton", "linen", "denim", "nylon", "polyester",
  "kiosk", "studio", "gallery", "campus", "semester", "diploma", "thesis", "syllabus", "forum",
  "agenda", "quota", "visa", "passport", "tariff", "embargo", "referendum", "coalition",
  "parliament", "constitution", "charter", "tribunal", "verdict", "paradox",
  "metaphor", "irony", "satire", "genre", "cliche", "facade", "nuance", "empathy", "apathy",
  "sympathy", "euphoria", "nostalgia", "phobia", "trauma", "stigma", "karma", "dogma", "dilemma",
  "enigma", "charisma", "utopia", "dystopia", "anarchy", "hierarchy", "monarchy", "oligarchy",
  "autonomy", "economy", "astronomy", "anatomy", "botany", "geology", "ecology", "sociology",
  "anthropology", "archaeology", "meteorology", "chronology", "mythology", "ideology", "theology",
  "pedagogy", "etymology", "cosmology", "radiology", "cardiology", "neurology", "dermatology",
  "oncology", "pathology", "pharmacy", "therapy", "diagnosis", "prognosis", "anesthesia",
  "diabetes", "asthma", "allergy", "migraine", "arthritis", "anemia", "cholera", "malaria",
  "typhoid", "pneumonia", "hepatitis", "influenza", "quarantine", "ambulance", "stethoscope",
  "syringe", "capsule", "optics", "acoustics", "thermodynamics", "aerodynamics",
  "kinetics", "quantum", "relativity", "gravity", "entropy", "catalyst", "molecule", "isotope",
  "polymer", "solution", "osmosis", "photosynthesis", "ecosystem", "habitat", "biodiversity",
  "ozone", "methane", "ammonia", "ethanol", "glucose", "insulin", "cholesterol", "hemoglobin",
  "metabolism", "immunity", "genetics", "mutation", "evolution", "fossil",
  "continent", "archipelago", "peninsula", "glacier", "volcano", "tsunami", "hurricane", "typhoon",
  "cyclone", "monsoon", "equator", "meridian", "latitude", "longitude", "horizon", "eclipse",
  "solstice", "equinox", "aurora", "nebula", "galaxy", "supernova", "asteroid", "meteor",
  "satellite", "telemetry", "bandwidth", "firmware", "software", "hardware", "database",
  "encryption", "cryptography", "firewall", "server", "router", "modem", "terminal", "compiler",
  "binary", "decimal", "fraction", "equation", "theorem", "axiom", "logarithm", "calculus",
  "statistics", "probability", "histogram", "median", "variance", "correlation", "regression",
  "amortization", "inflation", "recession", "dividend", "equity", "mortgage", "portfolio",
  "audit", "ledger", "invoice", "revenue", "monopoly", "oligopoly", "subsidy", "franchise",
  "entrepreneur", "conglomerate", "syndicate", "benchmark", "milestone", "deliverable",
  "compliance", "governance", "transparency", "accountability", "sustainability", "resilience",
  "altruism", "pragmatism", "realism", "idealism", "skepticism", "optimism", "pessimism",
  "stochastic", "empirical", "anecdotal", "arbitrary", "ambiguous", "ubiquitous", "ephemeral",
  "eloquent", "ineffable", "pernicious", "meticulous", "inherent", "coherent", "redundant",
  "abundant", "relevant", "prevalent", "benevolent", "malevolent", "negligent", "diligent",
  "vigilant", "reluctant", "significant", "dominant", "prominent", "imminent", "eminent",
  "permanent", "transient", "persistent", "consistent", "resistant", "compliant", "defiant",
  "brilliant", "vibrant", "tolerant", "ignorant", "arrogant", "elegant", "extravagant",
  "magnificent", "sufficient", "efficient", "proficient", "deficient", "competent", "confident",
  "independent", "equivalent", "ambivalent", "unprecedented", "comprehensive", "controversial",
  "substantial", "essential", "potential", "confidential", "influential", "credential",
  "residential", "commercial", "industrial", "financial", "artificial", "superficial", "beneficial",
  "crucial", "spatial", "partial", "martial", "initial", "official", "judicial", "social",
]);

function arSkeleton(s) {
  return String(s || "")
    .replace(/[ًٌٍَُِّْـاأإآىيوةءئؤ ]/g, "")
    .replace(/[پب]/g, "ب")
    .replace(/[ڤف]/g, "ف")
    .replace(/[گجقك]/g, "ك")
    .replace(/[چش]/g, "س")
    .replace(/[زصضظذثس]/g, "س")
    .replace(/[تطد]/g, "ت")
    .replace(/(.)\1+/g, "$1");
}

function isRandomProperOrAbbr(en, pron, ar) {
  const low = en.toLowerCase();
  const singular = low.endsWith("s") && low.length > 3 ? low.slice(0, -1) : low;
  if (PROPER_NOUN_LEVEL.has(low)) return false;
  if (VALID_LOANWORD_WHITELIST.has(low)) return false;
  if (BANNED_NON_VOCAB.has(low) || BANNED_NON_VOCAB.has(singular)) return true;
  if (
    /إختصار|اختصار|ولاية|مدينة |مدينة في|مقاطعة |جزيرة في|اسم علم|رسّام |رسام |شاعر |ممثل |مغني |سياسي أمريكي|لاعب /.test(
      ar || "",
    )
  ) {
    return true;
  }

  // Catch encyclopedic biographical / brand / geographical / mythological glosses like "Name - American..."
  if (
    /(?: - |: )(?:عازف|قانوني|مخترع|زعيم|رئيس|مصوّر|فيلسوف|روائي|مطرب|فيزيائي|ملحن|نحات|إمبراطور|قبيلة|شعب يقطن|ضاحية|ميناء |منتجع |عاصمة|بحيرة|أحد بحيرات|البحيرات العظمى|أسرة |الأسرة الإمبريالية|ماركة تجاري|لعبة إلكترونية|لعبة الكترونية|لعبة أطفال|إله |آلهة |مؤسسة الأمريكية|المؤسسة الأمريكية|إدارة القومية|الادارة القومية|منظمة الأمان|الوكالة الوطنية|شركة أمريكية|سيّارة ركّاب|سيارة ركاب)/.test(
      ar || "",
    ) ||
    / - .*(?:أمريكي|بريطاني|فرنسي|إنجليزي|إيطالي|أسباني|ألماني|صيني|ياباني)/.test(ar || "")
  ) {
    return true;
  }

  if (low.length === 2 && !CORE_2LETTER_WORDS.has(low)) return true;

  if (ar && !ar.includes(" ") && !ar.includes("،") && !ar.includes("-")) {
    const s1 = arSkeleton(pron);
    const s2 = arSkeleton(ar);
    if (s1.length >= 2 && s1 === s2) return true;
  }
  return false;
}

const VALID_ICS_NOUNS = new Set([
  "physics", "mathematics", "politics", "economics", "ethics", "statistics", "electronics",
  "mechanics", "genetics", "linguistics", "optics", "acoustics", "dynamics", "logistics",
  "robotics", "analytics", "graphics", "athletics", "aesthetics", "classics", "comics",
  "tactics", "ceramics", "cosmetics", "antibiotics", "ergonomics", "forensics",
  "demographics", "semantics", "pragmatics", "aerobics", "gymnastics", "pediatrics",
  "obstetrics", "psychiatry", "informatics", "cybernetics", "thermodynamics", "aerodynamics",
]);

const VALID_IER_NOUNS = new Set([
  "supplier", "carrier", "identifier", "amplifier", "barrier", "frontier", "premier", "soldier",
  "courier", "cashier", "glacier", "terrier", "rapier", "chandelier", "financier", "dossier",
  "pier", "tier",
]);

const IRREGULAR_SIMPLE_FORMS = new Set([
  "said", "made", "found", "got", "met", "won", "ran", "ate", "hid", "dug", "went", "came", "saw",
  "took", "gave", "knew", "thought", "told", "felt", "left", "kept", "held", "brought", "wrote",
  "stood", "lost", "paid", "sent", "built", "fell", "spoke", "broke", "spent", "grew", "drew",
  "chose", "sold", "bought", "caught", "taught", "fought", "wore", "slept", "sang", "rang",
  "swam", "flew", "threw", "blew", "shot", "shut", "bent", "lent", "wept", "swept",
  "crept", "knelt", "spelt", "meant", "dealt", "dreamt", "burnt", "learnt", "smelt",
  "lit", "hung", "sped", "trod", "sewn", "bled", "bred", "fed", "fled", "pled", "outdone", "overdid",
  "taken", "known", "given", "written", "spoken", "broken", "driven", "eaten", "chosen", "fallen",
  "forgotten", "hidden", "stolen", "sworn", "torn", "worn", "woken", "seen", "been", "done", "gone",
  "shown", "drawn", "grown", "thrown", "blown", "flown", "begun", "sung", "rung", "swum",
  "getting", "hitting", "sitting", "running", "stopping", "cutting", "putting", "setting", "wrapped", "scarred",
  "men", "women", "children", "people", "feet", "teeth", "mice", "geese", "oxen",
  "rods", "vans", "jerseys", "anomalies", "martinis", "personalities",
  "better", "best", "worse", "worst", "older", "oldest", "bigger", "biggest", "smaller", "smallest",
  "cheaper", "cheapest", "faster", "fastest", "longer", "longest", "higher", "highest",
  "easier", "easiest", "harder", "hardest", "larger", "largest", "earlier", "earliest",
]);

const rawLowerSet = new Set(rawWords.map((w) => String(w[0]).toLowerCase()));

function isInflectedDuplicate(en, lvl) {
  const low = en.toLowerCase();
  if (IRREGULAR_SIMPLE_FORMS.has(low)) return true;
  if (lvl < 1 && CORE_2LETTER_WORDS.has(low)) return false;

  if (
    low.endsWith("s") &&
    !low.endsWith("ss") &&
    !low.endsWith("us") &&
    !low.endsWith("is") &&
    (!low.endsWith("ics") || !VALID_ICS_NOUNS.has(low)) &&
    rawLowerSet.has(low.slice(0, -1))
  ) {
    return true;
  }
  if (low.endsWith("es") && !low.endsWith("ies") && rawLowerSet.has(low.slice(0, -2))) {
    return true;
  }
  if (low.endsWith("ies") && rawLowerSet.has(low.slice(0, -3) + "y")) {
    return true;
  }
  if (
    low.endsWith("ed") &&
    (rawLowerSet.has(low.slice(0, -2)) ||
      rawLowerSet.has(low.slice(0, -1)) ||
      (low.length > 4 && low[low.length - 3] === low[low.length - 4] && rawLowerSet.has(low.slice(0, -3))))
  ) {
    return true;
  }
  if (low.endsWith("ied") && low.length > 4 && rawLowerSet.has(low.slice(0, -3) + "y")) {
    return true;
  }
  if (
    low.endsWith("ing") &&
    (rawLowerSet.has(low.slice(0, -3)) ||
      rawLowerSet.has(low.slice(0, -3) + "e") ||
      (lvl >= 1 &&
        low.length > 5 &&
        low[low.length - 4] === low[low.length - 5] &&
        rawLowerSet.has(low.slice(0, -4))))
  ) {
    return true;
  }
  if (
    lvl >= 2 &&
    low.endsWith("er") &&
    (rawLowerSet.has(low.slice(0, -2)) || rawLowerSet.has(low.slice(0, -1)))
  ) {
    return true;
  }
  if (
    lvl >= 2 &&
    low.endsWith("ier") &&
    !VALID_IER_NOUNS.has(low) &&
    low.length > 4 &&
    rawLowerSet.has(low.slice(0, -3) + "y")
  ) {
    return true;
  }
  if (
    lvl >= 2 &&
    (low.endsWith("est") &&
      (rawLowerSet.has(low.slice(0, -3)) || rawLowerSet.has(low.slice(0, -2))) ||
      (low.endsWith("iest") && low.length > 5 && rawLowerSet.has(low.slice(0, -4) + "y")))
  ) {
    return true;
  }
  return false;
}

// =========================================================================
// 4. OXFORD ANCHOR LIST IN EXACT PEDAGOGICAL ORDER
// =========================================================================
const oxfordOrderedByLevel = [[], [], [], [], [], []];
const oxfordAnchorByLower = new Map();

oxData.levels.forEach((lvlObj, lvlIdx) => {
  for (const unit of lvlObj.units) {
    for (const w of unit.words) {
      const low = w.target.toLowerCase();
      if (isUnsafeEntry(w.target, w.meaningAr)) continue;
      if (isRandomProperOrAbbr(w.target, w.pronAr, w.meaningAr)) continue;
      if (lvlIdx >= 2 && isInflectedDuplicate(w.target, lvlIdx)) continue;
      if (!oxfordAnchorByLower.has(low)) {
        const canonical = PROPER_NOUN_LEVEL.has(low) ? PROPER_NOUN_LEVEL.get(low).canonical : low;
        const targetLvl = PROPER_NOUN_LEVEL.has(low) ? PROPER_NOUN_LEVEL.get(low).level : lvlIdx;
        const info = {
          target: canonical,
          pron: w.pronAr || "",
          meaning: w.meaningAr || "",
          level: targetLvl,
        };
        oxfordAnchorByLower.set(low, info);
        oxfordOrderedByLevel[targetLvl].push(info);
      }
    }
  }
});

// =========================================================================
// 5. SANITIZE public/en-words.json + COLLECT CLEAN LEMMAS
// =========================================================================
const cleanDictWords = [];
const cleanLemmasByTier = [[], [], [], [], [], []];
const seenDictLower = new Set();

for (const row of rawWords) {
  let en = String(row[0] ?? "").trim();
  const pron = String(row[1] ?? "").trim();
  let ar = String(row[2] ?? "").trim();
  let lvl = Math.min(5, Math.max(0, Number(row[3] ?? 0)));

  if (!/^[a-zA-Z]{2,22}(?:-[a-zA-Z]{2,12})?$/.test(en)) continue;
  const low = en.toLowerCase();
  if (seenDictLower.has(low)) continue;
  if (isUnsafeEntry(low, ar)) continue;
  if (isRandomProperOrAbbr(low, pron, ar)) continue;

  if (AMBIGUOUS_MONTH_AR.has(low) && AMBIGUOUS_MONTH_AR.get(low).test(ar)) {
    en = low[0].toUpperCase() + low.slice(1);
    lvl = 0;
  } else if (PROPER_NOUN_LEVEL.has(low)) {
    const info = PROPER_NOUN_LEVEL.get(low);
    en = info.canonical;
    lvl = info.level;
  } else {
    en = low;
  }

  const ox = oxfordAnchorByLower.get(low);
  if (ox) {
    lvl = ox.level;
    if (!ar || ar.length < 2) ar = ox.meaning;
  }

  if (low === "general" && ar === "الجنرال") ar = "عام / شامل";
  if (low === "state" && ar.includes("يقرّ")) ar = "حالة / دولة / يصرّح";
  if (low === "steer" && ar.includes("مخصي")) ar = "يوجّه / يقود";

  seenDictLower.add(low);

  const entry = [en, pron, ar, lvl];
  cleanDictWords.push(entry);

  if (!isInflectedDuplicate(low, lvl)) {
    cleanLemmasByTier[lvl].push(entry);
  }
}

const RESTORED_CORE_WORDS = [
  ["good", "گُد", "جيّد / صالح", 0],
  ["goodbye", "گُدباي", "مع السّلامة، وداعاً", 0],
  ["main", "مِين", "رئيسي / أساسي", 1],
  ["major", "ميجِر", "رئيسي / تخصّص", 2],
  ["legal", "ليگَل", "قانوني / شرعي", 2],
  ["mayor", "ميِر", "رئيس البلدية / العمدة", 2],
  ["goddess", "گادِس", "إلهة", 2],
  ["guitarist", "گِتارِست", "عازف غيتار", 2],
  ["pianist", "پيانِست", "عازف بيانو", 2],
  ["violinist", "ڤايَلِنِست", "عازف كمان", 2],
  ["lawful", "لوفُل", "قانوني / مشروع", 2],
];

for (const rw of RESTORED_CORE_WORDS) {
  const low = rw[0].toLowerCase();
  if (!seenDictLower.has(low)) {
    cleanDictWords.push(rw);
    cleanLemmasByTier[rw[3]].push(rw);
    seenDictLower.add(low);
  }
}

for (const [low, ox] of oxfordAnchorByLower.entries()) {
  if (!seenDictLower.has(low)) {
    const entry = [ox.target, ox.pron, ox.meaning, ox.level];
    cleanDictWords.push(entry);
    cleanLemmasByTier[ox.level].push(entry);
    seenDictLower.add(low);
  }
}

// =========================================================================
// 6. ALLOCATE 2,600 AUTHENTIC WORDS PER LEVEL (A1..C2 -> 15,600 TOTAL)
// =========================================================================
const TARGET_PER_LEVEL = 2600;
const pathLevels = [[], [], [], [], [], []];
const usedInPath = new Set();
const dictLookup = new Map(cleanDictWords.map((w) => [w[0].toLowerCase(), w]));

// Force essential overrides (e.g. goodbye -> A1)
if (dictLookup.has("goodbye")) {
  dictLookup.get("goodbye")[3] = 0;
}

// Step 6A: Put essential A1 survival function words FIRST in A1 (so Stage 1 starts from true basics)
const A1_STARTERS = [
  "the", "of", "and", "to", "in", "for", "is", "on", "that", "by", "this", "with", "you", "it",
  "not", "or", "be", "are", "from", "at", "as", "your", "all", "have", "we", "they", "he", "she",
  "my", "his", "her", "our", "their", "one", "two", "three", "four", "five", "yes", "no", "hello",
  "goodbye", "please", "thank", "sorry", "welcome", "good", "bad", "big", "small", "hot", "cold",
  "new", "old", "young", "happy", "sad", "fast", "slow", "easy", "hard", "morning", "evening",
  "night", "today", "tomorrow", "yesterday", "eat", "drink", "sleep", "walk", "run", "read",
  "write", "speak", "listen", "learn", "study", "work", "play", "live", "love", "like", "want",
  "need", "know", "think", "feel", "see", "look", "hear", "come", "go", "give", "take", "make",
  "do", "say", "tell", "ask", "answer", "water", "food", "bread", "milk", "tea", "coffee",
  "house", "home", "school", "book", "pen", "car", "bus", "train", "time", "day", "week",
  "month", "year", "man", "woman", "child", "boy", "girl", "family", "friend", "name", "city",
  "country", "world",
];
for (const starter of A1_STARTERS) {
  const found = dictLookup.get(starter);
  if (found && !usedInPath.has(starter)) {
    usedInPath.add(starter);
    pathLevels[0].push([found[0], found[1], found[2], 0]);
  }
}

// Step 6B: Seed each CEFR level with its exact Oxford anchors in pedagogical order
for (let lvl = 0; lvl <= 5; lvl++) {
  for (const ox of oxfordOrderedByLevel[lvl]) {
    if (pathLevels[lvl].length >= TARGET_PER_LEVEL) break;
    const low = ox.target.toLowerCase();
    if (usedInPath.has(low)) continue;
    const dictRow = dictLookup.get(low);
    const pron = dictRow ? dictRow[1] : ox.pron;
    const ar = dictRow ? dictRow[2] : ox.meaning;
    usedInPath.add(low);
    pathLevels[lvl].push([ox.target, pron, ar, lvl]);
  }
}

// Step 6C: Build non-Oxford queue sorted by (sourceTier 0..5, difficulty/frequency)
// Higher academic/morphological score pushes hard words slightly later inside each tier
const ACADEMIC_SUFFIX_RE = /(tion|sion|ment|ness|ity|ance|ence|ology|graphy|istic|ious|eous|able|ible|ize|ise)$/;

const nonOxfordQueue = [];
for (let tier = 0; tier <= 5; tier++) {
  const tierItems = cleanLemmasByTier[tier]
    .filter((w) => !usedInPath.has(w[0].toLowerCase()))
    .map((w, idx) => {
      const low = w[0].toLowerCase();
      const freqRatio = idx / Math.max(1, cleanLemmasByTier[tier].length);
      const lenBias = Math.min(1, w[0].length / 14) * 0.18;
      const morphBias = ACADEMIC_SUFFIX_RE.test(low) ? 0.12 : 0;
      const properBias = PROPER_NOUN_LEVEL.has(low) ? -0.35 : 0;
      return {
        entry: w,
        tier,
        score: tier * 10 + freqRatio * 6 + lenBias + morphBias + properBias,
      };
    });
  tierItems.sort((a, b) => a.score - b.score);
  nonOxfordQueue.push(...tierItems);
}

let qCursor = 0;
for (let lvl = 0; lvl <= 5; lvl++) {
  while (pathLevels[lvl].length < TARGET_PER_LEVEL && qCursor < nonOxfordQueue.length) {
    const { entry } = nonOxfordQueue[qCursor++];
    const low = entry[0].toLowerCase();
    if (usedInPath.has(low)) continue;
    if (lvl >= 3 && entry[0].length < 4) continue;
    usedInPath.add(low);
    pathLevels[lvl].push([entry[0], entry[1], entry[2], lvl]);
  }
}

const regularPathWords = pathLevels.flat();

// Sync updated CEFR levels back onto cleanDictWords
const pathLevelLookup = new Map(regularPathWords.map((w) => [w[0].toLowerCase(), w[3]]));
const finalDictWords = cleanDictWords.map((w) => {
  const newLvl = pathLevelLookup.get(w[0].toLowerCase());
  return newLvl !== undefined ? [w[0], w[1], w[2], newLvl] : w;
});

// =========================================================================
// 7. SANITIZE data/sentences-full.json
// =========================================================================
const cleanSentences = rawSentences.filter((s) => !isUnsafeEntry(s.text, s.meaning));

fs.writeFileSync(path.join(ROOT, "public/en-words.json"), JSON.stringify(finalDictWords), "utf8");
fs.writeFileSync(
  path.join(ROOT, "data/regular-path-words.json"),
  JSON.stringify(regularPathWords),
  "utf8",
);
fs.writeFileSync(path.join(ROOT, "data/sentences-full.json"), JSON.stringify(cleanSentences), "utf8");

console.log("Sanitized en-words.json:", rawWords.length, "->", finalDictWords.length);
console.log("Sanitized sentences-full.json:", rawSentences.length, "->", cleanSentences.length);
console.log(
  "Built regular-path-words.json:",
  regularPathWords.length,
  "per level:",
  pathLevels.map((a) => a.length),
);
for (let l = 0; l <= 5; l++) {
  console.log(`L${l} first 12:`, pathLevels[l].slice(0, 12).map((w) => w[0]).join(", "));
  console.log(`L${l} last 12:`, pathLevels[l].slice(-12).map((w) => w[0]).join(", "));
}
