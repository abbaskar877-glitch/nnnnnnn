import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import zlib from "node:zlib";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "..", "data");
const EN_FILE = path.join(DATA_DIR, "real-cartoons.json");
const FOREIGN_DIR = path.join(DATA_DIR, "foreign-cartoons");

const MAX_VIDEOS_PER_LANG = 2000;
const SCENE_SEC = 60;
const MIN_VIDEO_SEC = 180; // 3 minutes
const TARGET_VIDEO_SEC = 240; // 4 minutes
const MAX_VIDEO_SEC = 300; // 5 minutes

// Series to remove from legacy foreign-cartoons (ancient 1940s/50s, broken H265, or non-series clips)
const LEGACY_DROP_SERIES = new Set([
  "de-donald", // 1944 ancient cartoon
  "es-don-quijote", // H265 12-bit unplayable in Chrome/Safari
  "fa-tor-anim", // 135s single non-cartoon clip
  "zh-iron-fan", // 1941 ancient black & white cartoon
  "ru-snowman", // 1955 ancient cartoon
  "ja-mario", // 1986 low quality VHS single
]);

// Curated, verified, famous modern cartoon collections on Archive.org per language
// Every single identifier was live-checked against Archive.org metadata for H.264 MP4 availability
const LANG_SOURCES = {
  ar: [
    {
      seriesId: "ar-conan",
      seriesAr: "المحقق كونان (مدبلج عربي)",
      seriesEn: "Detective Conan (Arabic)",
      taglineAr: "حلقات المحقق كونان باللغة العربية الفصحى — حوارات واضحة ومشوقة",
      levelBias: 2,
      identifiers: ["anime-detective-conan-season10-arabic-dub"],
    },
    {
      seriesId: "ar-digimon-adv",
      seriesAr: "أبطال الديجيتال — الجزء الأول",
      seriesEn: "Digimon Adventure (Arabic)",
      taglineAr: "مغامرات أبطال الديجيتال بدبلجة عربية واضحة وجودة عالية",
      levelBias: 1,
      identifiers: ["digimon-adventure-01-arabic-dub-1080p-by-skylight-hd"],
    },
    {
      seriesId: "ar-digimon-tamers",
      seriesAr: "أبطال الديجيتال — الجزء الثالث",
      seriesEn: "Digimon Tamers (Arabic)",
      taglineAr: "حلقات أبطال الديجيتال المدبلجة للعربية الفصحى",
      levelBias: 1,
      identifiers: ["DigimonTamersAR01"],
    },
    {
      seriesId: "ar-spacetoon-dbz",
      seriesAr: "مختارات سبيستون الكرتونية",
      seriesEn: "Spacetoon Arabic Classics",
      taglineAr: "أشهر حلقات كرتون سبيستون المدبلجة بالعربية الفصحى السلسة",
      levelBias: 1,
      identifiers: ["www.arabp-2p.net-space-toon-part-4_202305"],
    },
    {
      seriesId: "ar-pokemon",
      seriesAr: "بوكيمون (مدبلج عربي)",
      seriesEn: "Pokémon (Arabic)",
      taglineAr: "مغامرات بوكيمون باللغة العربية الفصحى",
      levelBias: 0,
      identifiers: ["pokemonmodblej"],
    },
  ],

  es: [
    {
      seriesId: "es-pokemon",
      seriesAr: "بوكيمون (إسباني)",
      seriesEn: "Pokémon (Español Latino)",
      taglineAr: "مغامرات آش وبيكاتشو بإسبانية لاتينية واضحة وممتعة",
      levelBias: 0,
      identifiers: [
        "pokemon-latino-ftw",
        "coleccion-de-peliculas-pokemon-en-espanol-latino",
        "pokemon-en-espanol-1998-vhs",
      ],
    },
    {
      seriesId: "es-naruto",
      seriesAr: "ناروتو (إسباني لاتيني)",
      seriesEn: "Naruto (Español Latino)",
      taglineAr: "حلقات ناروتو الشهيرة بدبلجة إسبانية لاتينية طبيعية",
      levelBias: 2,
      identifiers: ["naruto-completo"],
    },
    {
      seriesId: "es-dbz",
      seriesAr: "دراغون بول Z (إسباني)",
      seriesEn: "Dragon Ball Z (Español Latino)",
      taglineAr: "مغامرات دراغون بول Z بإسبانية يومية مشوقة",
      levelBias: 1,
      identifiers: [
        "Dragon-Ball-Z-Latino-JP",
        "dragon-ball-heroes-capitulos-1-al-20-en-espanol-completos-full-hd",
      ],
    },
    {
      seriesId: "es-doraemon",
      seriesAr: "دورايمون (إسباني)",
      seriesEn: "Doraemon (Español)",
      taglineAr: "حكايات دورايمون ونوبيتا بلغة إسبانية سهلة وواضحة",
      levelBias: 0,
      identifiers: [
        "26.-doraemon-doraemon-y-el-pequeno-dinosaurio-espanol",
        "18.-doraemon-y-la-fabrica-de-los-juguetes-espanol",
      ],
    },
  ],

  fr: [
    {
      seriesId: "fr-pokemon-series",
      seriesAr: "بوكيمون (فرنسي VF)",
      seriesEn: "Pokémon (VF)",
      taglineAr: "حلقات وأفلام بوكيمون الشهيرة بالفرنسية الأصلية الواضحة",
      levelBias: 0,
      identifiers: ["pokemon-fr-vhs", "pokemon_le_film_tvrip", "pokemon-2-vhs-vf"],
    },
    {
      seriesId: "fr-dbz",
      seriesAr: "دراغون بول Z (فرنسي VF)",
      seriesEn: "Dragon Ball Z (VF)",
      taglineAr: "مغامرات دراغون بول بالفرنسية الدرامية واليومية",
      levelBias: 1,
      identifiers: ["dragon-ball-z-master-fr-censure", "Dragon-Ball-French-Dub-Movies-1-4-Collection"],
    },
    {
      seriesId: "fr-miraculous",
      seriesAr: "ميراكولوس: الدعسوقة (فرنسي)",
      seriesEn: "Miraculous Ladybug (VF)",
      taglineAr: "حوارات باريسية عصرية ممتعة بالفرنسية الحديثة",
      levelBias: 1,
      identifiers: ["fr-dub-eng-sub-s-5e-26-re-creation-re-creation-pt.-2"],
    },
    {
      seriesId: "fr-wakfu",
      seriesAr: "واكفو (فرنسي أصلي)",
      seriesEn: "Wakfu (VF)",
      taglineAr: "كرتون فرنسي حديث مشهور برسوم عالية الجودة",
      levelBias: 2,
      identifiers: ["wakfu.-oropo.-special.-1080p.-french.-subbed.-web-dl.x-264-bernd-lauert"],
    },
  ],

  de: [
    {
      seriesId: "de-pokemon",
      seriesAr: "بوكيمون (ألماني)",
      seriesEn: "Pokémon (Deutsch)",
      taglineAr: "مغامرات بوكيمون بالألمانية الواضحة والمألوفة",
      levelBias: 0,
      identifiers: ["pokemon-german", "design-ohne-titel_202405", "pokemon-der-film-1998-deutsch"],
    },
    {
      seriesId: "de-doremi-full",
      seriesAr: "دوريمي السحرية (ألماني)",
      seriesEn: "Magical DoReMi (Deutsch)",
      taglineAr: "حوارات مدرسية وصداقة بألمانية يومية سلسة",
      levelBias: 1,
      identifiers: ["magical-doremi-deutsch", "magical-doremi-sharp-deutsch"],
    },
    {
      seriesId: "de-dbz",
      seriesAr: "دراغون بول Z (ألماني)",
      seriesEn: "Dragon Ball Z (Deutsch)",
      taglineAr: "مشاهد حماسية وحوارات بالألمانية الفصحى",
      levelBias: 2,
      identifiers: ["dbz-movie-8-german-dub"],
    },
  ],

  ja: [
    {
      seriesId: "ja-anpanman-hd",
      seriesAr: "أنبانمان (ياباني أصلي)",
      seriesEn: "Anpanman (それいけ！アンパンマン)",
      taglineAr: "أشهر كرتون ياباني لتعلّم اليابانية اليومية بنطق واضح وبسيط",
      levelBias: 0,
      identifiers: ["anpanman-episodes-1-600", "anpanman-episodes-601-present"],
    },
  ],

  ko: [
    {
      seriesId: "ko-dooly-full",
      seriesAr: "الديناصور الصغير دولي (كوري)",
      seriesEn: "Little Dinosaur Dooly (아기공룡 둘리)",
      taglineAr: "أشهر كرتون كوري عائلي بحوارات كورية يومية ممتعة",
      levelBias: 0,
      identifiers: ["01_20231010_20231010_0909", "20241110_20241110_0259"],
    },
    {
      seriesId: "ko-pororo",
      seriesAr: "بورورو البطريق الصغير (كوري)",
      seriesEn: "Pororo (뽀로로)",
      taglineAr: "الكرتون الكوري الأشهر عالمياً بكلمات كورية سهلة للمبتدئين",
      levelBias: 0,
      identifiers: ["20250101_20250101_0139", "20241110_20241110_0333"],
    },
    {
      seriesId: "ko-doraemon-mbc",
      seriesAr: "دورايمون (كوري مدبلج)",
      seriesEn: "Doraemon (도라에몽 한국어)",
      taglineAr: "حلقات دورايمون المدبلجة بالكورية الواضحة",
      levelBias: 1,
      identifiers: ["mbc-doraemon"],
    },
  ],

  zh: [
    {
      seriesId: "zh-doraemon-mandarin",
      seriesAr: "دورايمون (صيني ماندارين)",
      seriesEn: "Doraemon (哆啦A梦 国语)",
      taglineAr: "مئات حلقات دورايمون بالصينية الماندارين الواضحة والممتعة",
      levelBias: 0,
      identifiers: ["214_20250418", "0879_20250419", "1885_20250419", "2500_20250425", "DoraemonDVD"],
    },
    {
      seriesId: "zh-pokemon-mandarin",
      seriesAr: "بوكيمون (صيني ماندارين)",
      seriesEn: "Pokémon (宠物小精灵 国语)",
      taglineAr: "مغامرات بوكيمون بالصينية الفصحى الماندارين مع ترجمات أصلية",
      levelBias: 1,
      identifiers: ["pokemon-liaoyi"],
    },
  ],

  ru: [
    {
      seriesId: "ru-pokemon",
      seriesAr: "بوكيمون (روسي مدبلج)",
      seriesEn: "Покемон (Русский дубляж)",
      taglineAr: "الموسمان الأول والثاني من بوكيمون بالروسية الواضحة",
      levelBias: 1,
      identifiers: ["1-2-pokemon-indigo-league-pokemon-adventures-in-the-orange-islands-tv-1-17-19-34"],
    },
    {
      seriesId: "ru-fiksiki-full",
      seriesAr: "فيكسيكي (روسي حديث)",
      seriesEn: "Фиксики (The Fixies)",
      taglineAr: "أشهر كرتون روسي تعليمي حديث بمواقف يومية رائعة",
      levelBias: 0,
      identifiers: ["Fiksiki.029"],
    },
    {
      seriesId: "ru-smeshariki",
      seriesAr: "سميشاريكي (روسي)",
      seriesEn: "Смешарики (Kikoriki)",
      taglineAr: "كرتون روسي محبوب جداً بحوارات ذكية وطبيعية",
      levelBias: 1,
      identifiers: ["smeshariki-novogodnyaya-pochta-2007-ntsc-korrektsiya-originalno-vysota"],
    },
    {
      seriesId: "ru-nupogodi",
      seriesAr: "نو بوغودي (روسي)",
      seriesEn: "Ну, погоди!",
      taglineAr: "مغامرات الذئب والأرنب الكرتونية الشهيرة",
      levelBias: 0,
      identifiers: ["NuPogody", "Cheburashka-soviet"],
    },
  ],

  tr: [
    {
      seriesId: "tr-gravity-falls",
      seriesAr: "غرافيتي فولز (تركي مدبلج)",
      seriesEn: "Esrarengiz Kasaba (Gravity Falls)",
      taglineAr: "الموسمان الكاملان من غرافيتي فولز بتركية عصرية ومشوقة",
      levelBias: 1,
      identifiers: ["gravity-falls-turkish-all-episodes-s1ands2"],
    },
    {
      seriesId: "tr-digimon-adv",
      seriesAr: "أبطال الديجيتال (تركي)",
      seriesEn: "Digimon Adventure (Türkçe)",
      taglineAr: "مغامرات ديجيمون بالدبلجة التركية الواضحة",
      levelBias: 1,
      identifiers: ["digimon-turkce-dublaj-kanal-d", "digimon-zero-two-turkce-dublaj-kanal-d"],
    },
    {
      seriesId: "tr-pucca-full",
      seriesAr: "بوكا (تركي مدبلج)",
      seriesEn: "Pucca (Türkçe Dublaj)",
      taglineAr: "حلقات كوميدية خفيفة وممتعة باللغة التركية",
      levelBias: 0,
      identifiers: ["the-sooga-showdown-sooga-yarisi"],
    },
    {
      seriesId: "tr-keloglan-movie",
      seriesAr: "كيل أوغلان (تركي)",
      seriesEn: "Keloğlan (Türkçe)",
      taglineAr: "أشهر كرتون تركي عائلي بحوارات تركية أصيلة",
      levelBias: 0,
      identifiers: ["keloglan-ve-yedi-cuceler_movie"],
    },
  ],

  it: [
    {
      seriesId: "it-geronimo",
      seriesAr: "جيرونيمو ستيلتون (إيطالي)",
      seriesEn: "Geronimo Stilton (Italiano)",
      taglineAr: "كرتون إيطالي شهير وحديث بلغة إيطالية واضحة وممتعة",
      levelBias: 0,
      identifiers: ["italian-geronimo"],
    },
    {
      seriesId: "it-dragonball",
      seriesAr: "دراغون بول (إيطالي)",
      seriesEn: "Dragon Ball (Italiano)",
      taglineAr: "حلقات دراغون بول الكاملة بالإيطالية الأصيلة",
      levelBias: 1,
      identifiers: ["Dragon-Ball-Italian-DVD", "dragonballz_ita_2", "dragonballz_ita_3", "dragonball-gt-ita"],
    },
    {
      seriesId: "it-doraemon",
      seriesAr: "دورايمون (إيطالي)",
      seriesEn: "Doraemon (Italiano)",
      taglineAr: "مغامرات دورايمون بالإيطالية السلسة",
      levelBias: 0,
      identifiers: ["doraemon-film-12-le-mille-e-una-notte"],
    },
    {
      seriesId: "it-sailor-moon",
      seriesAr: "سيلور مون (إيطالي)",
      seriesEn: "Sailor Moon (Italiano)",
      taglineAr: "حوارات واضحة ودرامية باللغة الإيطالية",
      levelBias: 2,
      identifiers: ["sailor-moon-cosmos_202401"],
    },
  ],

  pt: [
    {
      seriesId: "pt-bluey",
      seriesAr: "بلوي (برتغالي برازيلي)",
      seriesEn: "Bluey (Português BR)",
      taglineAr: "المواسم الثلاثة من بلوي الحديث ببرتغالية يومية رائعة للعائلة",
      levelBias: 0,
      identifiers: [
        "bluey-dublado-ptbr-temporada1",
        "bluey-dublado-ptbr-temporada2",
        "bluey-dublado-ptbr-temporada3",
      ],
    },
    {
      seriesId: "pt-pokemon",
      seriesAr: "بوكيمون (برتغالي)",
      seriesEn: "Pokémon (Dublado PT-BR)",
      taglineAr: "مغامرات آش وبيكاتشو بالبرتغالية البرازيلية",
      levelBias: 1,
      identifiers: ["1997-pokemon-s-01", "pokemo-dublado-PT-BR"],
    },
    {
      seriesId: "pt-digimon",
      seriesAr: "أبطال الديجيتال (برتغالي)",
      seriesEn: "Digimon Adventure (PT-BR)",
      taglineAr: "مغامرات ديجيمون الشهيرة بالدبلجة البرتغالية",
      levelBias: 1,
      identifiers: ["1999-digimon-adventure-s-01"],
    },
    {
      seriesId: "pt-dragonball",
      seriesAr: "دراغون بول (برتغالي)",
      seriesEn: "Dragon Ball (PT-BR)",
      taglineAr: "حلقات دراغون بول ودراغون بول Z بالبرتغالية البرازيلية",
      levelBias: 2,
      identifiers: ["1986-dragon-ball-s-01", "1989-dragon-ball-z-s-01", "1989-dragon-ball-z-s-02", "anime_20220908"],
    },
  ],

  hi: [
    {
      seriesId: "hi-doraemon",
      seriesAr: "دورايمون (هندي مدبلج)",
      seriesEn: "Doraemon (Hindi Dub)",
      taglineAr: "أشهر كرتون في الهند — مواسم دورايمون بالهندية اليومية السلسة",
      levelBias: 0,
      identifiers: [
        "doraemon-hindi-dub-s01-s10-complete-collection-og-1979-animation.",
        "full-toons-india-doraemon-movie-06-doraemon-nobita-39-s-three-visionary-swordsme",
      ],
    },
    {
      seriesId: "hi-perman",
      seriesAr: "بيرمان (هندي مدبلج)",
      seriesEn: "Perman (Hindi Dub)",
      taglineAr: "مغامرات بيرمان الشهيرة بلغة هندية بسيطة وممتعة",
      levelBias: 0,
      identifiers: ["perman-all-episode-hindi"],
    },
    {
      seriesId: "hi-ben10-motu",
      seriesAr: "بن 10 وموتو باتلو وبوكيمون (هندي)",
      seriesEn: "Ben 10, Motu Patlu & Pokémon (Hindi)",
      taglineAr: "أشهر الكرتونات الحديثة باللغة الهندية",
      levelBias: 1,
      identifiers: [
        "ben-10-secret-of-the-omnitrix-2007-in-hindi-full-movie",
        "motu-patlu-new-episodes-2023-the-race-to-howrah-bridge-motu-patlu-in-hindi-legend-kidz",
        "poke-s-01-e-01-rare-toons-india",
      ],
    },
  ],

  id: [
    {
      seriesId: "id-boboiboy",
      seriesAr: "بوبوي بوي (إندونيسي)",
      seriesEn: "BoBoiBoy (Bahasa Indonesia)",
      taglineAr: "أشهر كرتون حديث في جنوب شرق آسيا بالإندونيسية الواضحة",
      levelBias: 0,
      identifiers: ["BoboiboyMusim12011"],
    },
    {
      seriesId: "id-upin-spacetoon",
      seriesAr: "أوبين وإيبين وكرتون سبيستون (إندونيسي)",
      seriesEn: "Upin & Ipin & Spacetoon (Indonesia)",
      taglineAr: "حوارات يومية ممتعة باللغة الإندونيسية",
      levelBias: 1,
      identifiers: ["upin-ipin-musim-14-terbaru-l-eps-ragam-ramadhan-sub-indo", "gggnk-spacetoon-indo-dub"],
    },
  ],

  ms: [
    {
      seriesId: "ms-doraemon",
      seriesAr: "دورايمون (ملايوي مدبلج)",
      seriesEn: "Doraemon (Bahasa Melayu)",
      taglineAr: "مجموعة دورايمون المدبلجة بالملايوية الواضحة",
      levelBias: 0,
      identifiers: ["doraemonmoviebm", "nobita-dinasour-malay-1080p", "DoraemonMovie2018PulauHartaKarunNobitaMalaySub"],
    },
  ],

  pl: [
    {
      seriesId: "pl-bluey",
      seriesAr: "بلوي (بولندي حديث)",
      seriesEn: "Bluey (Polski Dubbing)",
      taglineAr: "المواسم الثلاثة من بلوي الحديث بلغة بولندية يومية رائعة",
      levelBias: 0,
      identifiers: ["bluey_s01-pl_dubbing"],
    },
    {
      seriesId: "pl-thomas",
      seriesAr: "توماس والأصدقاء (بولندي)",
      seriesEn: "Tomek i Przyjaciele (Polski)",
      taglineAr: "مغامرات توماس والأصدقاء بالدبلجة البولندية الواضحة",
      levelBias: 0,
      identifiers: ["004.-tomek-przybywa-na-ratunek"],
    },
    {
      seriesId: "pl-reksio",
      seriesAr: "ريكسو وبوكيمون (بولندي)",
      seriesEn: "Reksio & Pokémon (Polski)",
      taglineAr: "أشهر كرتون بولندي محبوب إلى جانب بوكيمون",
      levelBias: 1,
      identifiers: ["reksio-full-series", "pokemon-s-18-e-05-u-progu-zlowrogiego-krolestwa-dubbing-pl"],
    },
  ],

  nl: [
    {
      seriesId: "nl-pokemon-xyz",
      seriesAr: "بوكيمون XY/Z (هولندي)",
      seriesEn: "Pokémon XY/Z (Nederlands)",
      taglineAr: "مغامرات بوكيمون الحديثة بالهولندية الواضحة",
      levelBias: 0,
      identifiers: ["pokemon-the-series-xy-z-dutch"],
    },
    {
      seriesId: "nl-pokemon-sm",
      seriesAr: "بوكيمون الشمس والقمر (هولندي)",
      seriesEn: "Pokémon Sun & Moon (Nederlands)",
      taglineAr: "حلقات بوكيمون الشمس والقمر العصرية بالهولندية",
      levelBias: 1,
      identifiers: ["pokemon-the-series-sun-and-moon-dutch"],
    },
  ],

  sv: [
    {
      seriesId: "sv-pokemon",
      seriesAr: "بوكيمون (سويدي مدبلج)",
      seriesEn: "Pokémon (Svenskt tal)",
      taglineAr: "مواسم وأفلام بوكيمون بالدبلجة السويدية الواضحة",
      levelBias: 0,
      identifiers: [
        "avsnitt-358-jungfruresan",
        "pokemon-season-3-swedish-dub",
        "pokemondpswedish",
        "pokemon-filmen-svenskt-tal",
      ],
    },
    {
      seriesId: "sv-bamse",
      seriesAr: "بامسي الدب القوي (سويدي)",
      seriesEn: "Bamse (Svenska)",
      taglineAr: "أشهر شخصية كرتونية سويدية محبوبة",
      levelBias: 0,
      identifiers: ["bamse-i-trollskogen-1992-swesub-svenska"],
    },
  ],

  fi: [
    {
      seriesId: "fi-pokemon",
      seriesAr: "بوكيمون (فنلندي مدبلج)",
      seriesEn: "Pokémon (Suomi Dub)",
      taglineAr: "مغامرات بوكيمون عبر المواسم باللغة الفنلندية الواضحة",
      levelBias: 0,
      identifiers: ["pokemon-seasons-1-16-finnish", "pokemon-movies-finnish-dub"],
    },
    {
      seriesId: "fi-avatar",
      seriesAr: "أفاتار: أسطورة آنج (فنلندي)",
      seriesEn: "Avatar (Suomi Dub)",
      taglineAr: "مغامرات أفاتار آنج بالدبلجة الفنلندية الممتعة",
      levelBias: 1,
      identifiers: ["avatar-suomi-dub-2008"],
    },
  ],

  no: [
    {
      seriesId: "no-pokemon",
      seriesAr: "بوكيمون (نرويجي مدبلج)",
      seriesEn: "Pokémon (Norsk tale)",
      taglineAr: "الموسم الأول وأفلام بوكيمون بالنرويجية الواضحة",
      levelBias: 0,
      identifiers: ["pokemon-sesong-1-norsk", "pokemon-norsk-remastered"],
    },
    {
      seriesId: "no-smurfs",
      seriesAr: "السنافر 2021 (نرويجي حديث)",
      seriesEn: "Smurfene 2021 (Norsk)",
      taglineAr: "نسخة السنافر الحديثة 2021 بالنرويجية اليومية",
      levelBias: 0,
      identifiers: ["the-smurfs-2021-norwegian-smurfene"],
    },
  ],

  da: [
    {
      seriesId: "da-tintin",
      seriesAr: "مغامرات تان تان (دنماركي)",
      seriesEn: "Tintin (Dansk tale)",
      taglineAr: "المواسم الثلاثة من مغامرات تان تان بالدنماركية الواضحة",
      levelBias: 1,
      identifiers: [
        "tournesolmysteriet-episode-2",
        "rute-714-til-sydney-episode-1",
        "castafiores-juveler-episode-2",
      ],
    },
    {
      seriesId: "da-smurfs",
      seriesAr: "السنافر 2021 (دنماركي حديث)",
      seriesEn: "Smølferne 2021 (Dansk)",
      taglineAr: "حلقات السنافر الحديثة 2021 باللغة الدنماركية",
      levelBias: 0,
      identifiers: ["the-smurfs-smolferne-2021-danish"],
    },
  ],

  el: [
    {
      seriesId: "el-digimon",
      seriesAr: "أبطال الديجيتال (يوناني)",
      seriesEn: "Digimon Adventure (Ελληνικά)",
      taglineAr: "حلقات ديجيمون أدفنتشر بالدبلجة اليونانية",
      levelBias: 1,
      identifiers: ["digimon-adventure-greek-dub"],
    },
    {
      seriesId: "el-pokemon",
      seriesAr: "بوكيمون (يوناني)",
      seriesEn: "Pokémon (Ελληνικά)",
      taglineAr: "مغامرات بوكيمون باللغة اليونانية الواضحة",
      levelBias: 0,
      identifiers: ["pokemon-greek-dvdrip", "pokemon-greek-dubbed-vcd", "pokemon-greek-vhsrip"],
    },
  ],

  hu: [
    {
      seriesId: "hu-pokemon",
      seriesAr: "بوكيمون (مجري مدبلج)",
      seriesEn: "Pokémon (Magyar szinkron)",
      taglineAr: "مواسم بوكيمون بالدبلجة المجرية الواضحة",
      levelBias: 0,
      identifiers: [
        "pocketmonsters-s01-hun",
        "pocketmonsters-s02-hun",
        "pocketmonsters-s03-hun",
        "pocketmonsters-s06-hun",
      ],
    },
    {
      seriesId: "hu-spongebob-vuk",
      seriesAr: "سبونج بوب والثعلب فوك (مجري)",
      seriesEn: "SpongyaBob & Vuk (Magyar)",
      taglineAr: "فيلم سبونج بوب والثعلب فوك باللغة المجرية",
      levelBias: 1,
      identifiers: ["the-spongebob-squarepants-movie-2004-full-movie-hungarian-fh-hungary", "vuk_20191118"],
    },
  ],

  cs: [
    {
      seriesId: "cs-pokemon",
      seriesAr: "بوكيمون (تشيكي مدبلج)",
      seriesEn: "Pokémon DP (Český dabing)",
      taglineAr: "مئات حلقات بوكيمون باللغة التشيكية الواضحة",
      levelBias: 0,
      identifiers: ["PokemonDPCzech"],
    },
    {
      seriesId: "cs-krtek",
      seriesAr: "الخلد الصغير كرتيك (تشيكي)",
      seriesEn: "Krteček (Česky)",
      taglineAr: "الكرتون التشيكي الأشهر عالمياً",
      levelBias: 0,
      identifiers: ["krtecek"],
    },
  ],

  ro: [
    {
      seriesId: "ro-scooby",
      seriesAr: "سكوبي دو (روماني مدبلج)",
      seriesEn: "Scooby-Doo (Dublat în Română)",
      taglineAr: "مغامرات سكوبي دو وألغازه بالرومانية الواضحة",
      levelBias: 1,
      identifiers: ["scooby-doo-mystery-incorporated-in-romana", "scooby-doo-si-echipa-misterelor"],
    },
  ],

  uk: [
    {
      seriesId: "uk-smisharyky",
      seriesAr: "سميشاريكي (أوكراني)",
      seriesEn: "Смішарики (Українською)",
      taglineAr: "أشهر كرتون محبوب باللغة الأوكرانية — مئات الحلقات الممتعة",
      levelBias: 0,
      identifiers: ["smisharyky_481", "smisharyky.-novi-prygody", "smisharyky-pin-kod-1sezon"],
    },
    {
      seriesId: "uk-luntyk",
      seriesAr: "لونتيك وأصدقاؤه (أوكراني)",
      seriesEn: "Лунтик та його друзі (Українською)",
      taglineAr: "مواسم لونتيك 1–7 بلغة أوكرانية سهلة ومحببة للمبتدئين",
      levelBias: 0,
      identifiers: ["2-113.-.-webrip-mazepa"],
    },
  ],

  vi: [
    {
      seriesId: "vi-pokemon",
      seriesAr: "بوكيمون هورايزونز (فيتنامي حديث)",
      seriesEn: "Pokémon Horizons (Tiếng Việt)",
      taglineAr: "أحدث مواسم بوكيمون باللغة الفيتنامية الواضحة",
      levelBias: 0,
      identifiers: ["pokemon-horizon"],
    },
    {
      seriesId: "vi-naruto",
      seriesAr: "ناروتو (فيتنامي مدبلج)",
      seriesEn: "Naruto (Thuyết Minh Tiếng Việt)",
      taglineAr: "حلقات ناروتو وناروتو شيبودن باللغة الفيتنامية",
      levelBias: 1,
      identifiers: ["naruto-070-tm", "naruto-shippuuden-tm-ep-188"],
    },
    {
      seriesId: "vi-doraemon",
      seriesAr: "دورايمون (فيتنامي)",
      seriesEn: "Doraemon (Tiếng Việt)",
      taglineAr: "حلقات دورايمون الشهيرة بالفيتنامية",
      levelBias: 0,
      identifiers: ["doremon-2000-vtv-1-tap-9-b-ruoi-hoi-loi"],
    },
  ],

  tl: [
    {
      seriesId: "tl-dbz",
      seriesAr: "دراغون بول Z (تاغالوغ)",
      seriesEn: "Dragon Ball Z (Tagalog Dub)",
      taglineAr: "حلقات دراغون بول Z بدبلجة فلبينية تاغالوغية واضحة",
      levelBias: 1,
      identifiers: ["mqs-dragon-ball-z-064-2022-gma-tv-tagalog-dub-480p", "dragon-ball-z-episodes-0179-0180-1st-tagalog-dub"],
    },
    {
      seriesId: "tl-ghost-fighter",
      seriesAr: "غوست فايتر (تاغالوغ)",
      seriesEn: "Ghost Fighter (Tagalog Dub)",
      taglineAr: "الكرتون الأشهر في الفلبين بالدبلجة التاغالوغية",
      levelBias: 1,
      identifiers: ["ghost-fighter-yu-yu-hakusho-episode-1"],
    },
  ],

  yue: [
    {
      seriesId: "yue-pokemon",
      seriesAr: "بوكيمون هورايزونز (كانتوني حديث)",
      seriesEn: "Pokémon Horizons (粵語配音)",
      taglineAr: "أحدث حلقات بوكيمون باللهجة الكانتونية الواضحة",
      levelBias: 0,
      identifiers: ["2-qn-gku-1-ou-0-i"],
    },
    {
      seriesId: "yue-shinchan",
      seriesAr: "شين تشان (كانتوني)",
      seriesEn: "Crayon Shin-chan (粵語)",
      taglineAr: "مغامرات شين تشان الكوميدية بالكانتونية",
      levelBias: 1,
      identifiers: ["crayon-shin-chan-1993-film-vcd-cantonese-asia-video"],
    },
  ],

  sr: [
    {
      seriesId: "sr-spongebob",
      seriesAr: "سبونج بوب (صربي مدبلج)",
      seriesEn: "Sunđer Bob (Srpski)",
      taglineAr: "الموسمان الأول والثاني من سبونج بوب بالصربية الممتعة",
      levelBias: 0,
      identifiers: ["sundjer-bob-s-02-19-sr", "sundjer-bob-s-01-11-sr"],
    },
    {
      seriesId: "sr-dbz",
      seriesAr: "دراغون بول Z (صربي)",
      seriesEn: "Dragon Ball Z (Srpski)",
      taglineAr: "حلقات دراغون بول Z بالدبلجة الصربية",
      levelBias: 1,
      identifiers: ["DBZ-Old-Serbian-Episodes-VHS"],
    },
  ],

  bg: [
    {
      seriesId: "bg-pokemon",
      seriesAr: "بوكيمون (بلغاري مدبلج)",
      seriesEn: "Покемон (Български дублаж)",
      taglineAr: "مغامرات بوكيمون الماس واللؤلؤ باللغة البلغارية",
      levelBias: 0,
      identifiers: ["dp-anime-bg-audio"],
    },
  ],

  sk: [
    {
      seriesId: "sk-pokemon",
      seriesAr: "بوكيمون (سلوفاكي مدبلج)",
      seriesEn: "Pokémon (Slovenský dabing)",
      taglineAr: "مغامرات بوكيمون بالدبلجة السلوفاكية",
      levelBias: 0,
      identifiers: ["pokemon-s-01-diely-1-2-3-sk-dabing-vhsrip"],
    },
  ],

  th: [
    {
      seriesId: "th-ben10",
      seriesAr: "بن 10 (تايلاندي مدبلج)",
      seriesEn: "Ben 10 Classic (พากย์ไทย)",
      taglineAr: "مغامرات بن 10 بالدبلجة التايلاندية",
      levelBias: 1,
      identifiers: ["ben-10-classic-thai-s-4-e-01"],
    },
  ],
};

function readBrJson(basePath) {
  const brPath = `${basePath}.br`;
  if (fs.existsSync(brPath)) {
    return JSON.parse(zlib.brotliDecompressSync(fs.readFileSync(brPath)).toString("utf8"));
  }
  if (fs.existsSync(basePath)) {
    return JSON.parse(fs.readFileSync(basePath, "utf8"));
  }
  return null;
}

function writeBrJson(basePath, data) {
  fs.mkdirSync(path.dirname(basePath), { recursive: true });
  const raw = Buffer.from(JSON.stringify(data), "utf8");
  const br = zlib.brotliCompressSync(raw, {
    params: {
      [zlib.constants.BROTLI_PARAM_MODE]: zlib.constants.BROTLI_MODE_TEXT,
      [zlib.constants.BROTLI_PARAM_QUALITY]: 9,
    },
  });
  fs.writeFileSync(`${basePath}.br`, br);
  if (fs.existsSync(basePath)) {
    try {
      fs.unlinkSync(basePath);
    } catch {}
  }
  return { rawKB: Math.round(raw.length / 1024), brKB: Math.round(br.length / 1024) };
}

function parseLen(v) {
  if (!v) return 0;
  if (typeof v === "number") return Number.isFinite(v) ? v : 0;
  const s = String(v).trim();
  if (/^\d+(\.\d+)?$/.test(s)) return parseFloat(s);
  const parts = s.split(":").map(Number);
  if (parts.some((n) => !Number.isFinite(n))) return 0;
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return 0;
}

function cleanEpisodeTitle(filename) {
  const base = path.basename(filename).replace(/\.ia\.mp4$/i, "").replace(/\.mp4$/i, "");
  return base
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/\((?:720p|1080p|480p|360p|x264|h264|aac|dvdrip|webrip|vhsrip)[^)]*\)/gi, " ")
    .replace(/\b(?:720p|1080p|480p|360p|x264|h\.?264|aac|web-?dl|webrip|dvdrip|vhsrip|bluray|bdrip|remastered)\b/gi, " ")
    .replace(/[_]+/g, " ")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function encodeArchivePath(filePath) {
  return filePath
    .split("/")
    .map((seg) => encodeURIComponent(seg))
    .join("/");
}

/**
 * Compute consecutive 3-to-5-minute windows (each split into 1-minute scenes)
 * for a full cartoon episode of length `fullSec`.
 */
function build3to5MinWindows(fullSec) {
  const dur = Math.floor(Number(fullSec) || 0);
  if (dur < MIN_VIDEO_SEC) return [];

  // For short episodes (3–6.5 min, e.g. Bluey 7m / Fixiki 6m / Pimpa 5m):
  // Take 1 clean 3–5 min video (or 2 if >= 7.5 min)
  let bodyStart = 0;
  let bodyEnd = dur;
  if (dur >= 900) {
    // Standard 15-25+ min cartoon: skip intro (~50s) & end credits (~45s)
    bodyStart = 50;
    bodyEnd = dur - 45;
  } else if (dur >= 420) {
    // 7-14 min cartoon: skip short intro (~20s) & credits (~15s)
    bodyStart = 20;
    bodyEnd = dur - 15;
  } else if (dur >= 320) {
    // 5.5-7 min cartoon: skip tiny intro (~12s)
    bodyStart = 12;
    bodyEnd = dur - 10;
  }

  const usable = bodyEnd - bodyStart;
  if (usable < MIN_VIDEO_SEC) {
    const end = Math.min(dur, Math.max(MIN_VIDEO_SEC, dur));
    const start = Math.max(0, end - Math.min(MAX_VIDEO_SEC, end));
    return [{ startSec: start, endSec: end }];
  }

  // Cap max windows per single movie/long compilation file to 12 so one 2h movie doesn't dominate a series
  const rawCount = Math.max(1, Math.round(usable / TARGET_VIDEO_SEC));
  const winCount = Math.min(12, rawCount);

  const windows = [];
  let cursor = bodyStart;
  for (let i = 0; i < winCount; i++) {
    const remaining = bodyEnd - cursor;
    if (remaining < MIN_VIDEO_SEC) break;

    const slicesLeft = winCount - i;
    let winDur;
    if (slicesLeft === 1) {
      winDur = Math.min(MAX_VIDEO_SEC, Math.max(MIN_VIDEO_SEC, remaining));
    } else {
      const ideal = Math.round(remaining / slicesLeft);
      // Snap to clean 60s multiples (180, 240, or 300) for crisp 1-minute scenes
      if (ideal >= 270) winDur = 300; // 5 min = 5 scenes
      else if (ideal >= 210) winDur = 240; // 4 min = 4 scenes
      else winDur = 180; // 3 min = 3 scenes
      if (cursor + winDur > bodyEnd) {
        winDur = Math.min(MAX_VIDEO_SEC, bodyEnd - cursor);
      }
    }
    if (winDur < MIN_VIDEO_SEC) break;
    windows.push({
      startSec: Math.round(cursor),
      endSec: Math.round(cursor + winDur),
    });
    cursor += winDur;
  }
  return windows;
}

/**
 * Split a 3–5 minute video window into 1-minute scenes (3 to 5 scenes × ~60s).
 * Attach any real synced subtitle cues that fall inside each scene.
 */
function buildMinuteScenes(winStart, winEnd, seriesAr, seriesEn, allCues = []) {
  const totalDur = Math.max(MIN_VIDEO_SEC, winEnd - winStart);
  const sceneCount = Math.max(3, Math.min(5, Math.round(totalDur / SCENE_SEC)));
  const exactSceneDur = totalDur / sceneCount;

  const parts = [];
  for (let s = 0; s < sceneCount; s++) {
    const pStart = Number((winStart + s * exactSceneDur).toFixed(2));
    const pEnd = Number((s === sceneCount - 1 ? winEnd : winStart + (s + 1) * exactSceneDur).toFixed(2));
    const pDur = Math.round(pEnd - pStart);
    const matchingCues = allCues
      .filter((c) => {
        const mid = (c.startSec + c.endSec) / 2;
        return mid >= pStart - 0.5 && mid <= pEnd + 0.5;
      })
      .map((c) => ({
        ...c,
        startSec: Number(Math.max(pStart, c.startSec).toFixed(2)),
        endSec: Number(Math.min(pEnd, Math.max(c.startSec + 0.4, c.endSec)).toFixed(2)),
      }));

    parts.push({
      partNumber: s + 1,
      partTitleAr: `${seriesAr} · المشهد ${s + 1}`,
      partTitleEn: `${seriesEn} · Scene ${s + 1}`,
      startSec: pStart,
      endSec: pEnd,
      durationSec: pDur,
      lines: matchingCues,
    });
  }
  return parts;
}

function parseSrtTime(t) {
  const m = String(t || "").trim().match(/(?:(\d+):)?(\d+):(\d+)[,.](\d+)/);
  if (!m) return NaN;
  const h = Number(m[1] || 0);
  const mi = Number(m[2] || 0);
  const s = Number(m[3] || 0);
  const ms = Number(m[4].padEnd(3, "0").slice(0, 3));
  return h * 3600 + mi * 60 + s + ms / 1000;
}

function parseSrtOrVtt(text) {
  const blocks = String(text || "")
    .replace(/\uFEFF/g, "")
    .replace(/\r\n/g, "\n")
    .split(/\n{2,}/);
  const cues = [];
  for (const block of blocks) {
    const lines = block.split("\n").map((l) => l.trim()).filter(Boolean);
    const timeIdx = lines.findIndex((l) => l.includes("-->"));
    if (timeIdx === -1) continue;
    const [rawS, rawE] = lines[timeIdx].split("-->").map((p) => p.trim().split(/\s+/)[0]);
    const startSec = parseSrtTime(rawS);
    const endSec = parseSrtTime(rawE);
    if (!Number.isFinite(startSec) || !Number.isFinite(endSec) || endSec <= startSec) continue;
    const txt = lines
      .slice(timeIdx + 1)
      .join(" ")
      .replace(/<[^>]+>/g, "")
      .replace(/\{[^}]+\}/g, "")
      .replace(/\s+/g, " ")
      .trim();
    if (!txt || txt.length < 2 || /^[♪♫\[\]()\-–—\s]+$/.test(txt)) continue;
    cues.push({
      startSec: Number(startSec.toFixed(2)),
      endSec: Number(endSec.toFixed(2)),
      en: txt,
      pron: "",
      ar: "",
    });
  }
  return cues;
}

function interleaveBySeries(buckets, maxTotal) {
  const active = buckets.filter((b) => b.length > 0);
  const out = [];
  const cursors = active.map(() => 0);
  while (out.length < maxTotal) {
    let progressed = false;
    for (let i = 0; i < active.length && out.length < maxTotal; i++) {
      const idx = cursors[i];
      if (idx < active[i].length) {
        out.push(active[i][idx]);
        cursors[i]++;
        progressed = true;
      }
    }
    if (!progressed) break;
  }
  return out;
}

// ============================================================
// STEP 1: Upgrade English real-cartoons.json.br to 3-5 min / 1 scene per min
// ============================================================
function upgradeEnglishCatalog() {
  const existing = readBrJson(EN_FILE);
  if (!existing || !Array.isArray(existing.episodes)) {
    console.warn("No existing English real-cartoons found!");
    return null;
  }

  // Group all existing cues and metadata by unique videoUrl
  const byUrl = new Map();
  for (const ep of existing.episodes) {
    if (!ep.videoUrl || /h265|hevc|x265|10bit|12bit/i.test(ep.videoUrl)) continue;
    let rec = byUrl.get(ep.videoUrl);
    if (!rec) {
      rec = {
        seriesId: ep.seriesId,
        seriesAr: ep.seriesAr,
        seriesEn: ep.seriesEn,
        level: ep.level,
        title: String(ep.title || "").replace(/\s*—\s*Part\s*\d+\/\d+$/i, "").trim(),
        arabicTitle: String(ep.arabicTitle || "").replace(/\s*·\s*الجزء\s*\d+$/i, "").trim(),
        videoUrl: ep.videoUrl,
        posterUrl: ep.posterUrl,
        fullEpisodeDurationSec: Number(ep.fullEpisodeDurationSec) || 0,
        cues: [],
      };
      byUrl.set(ep.videoUrl, rec);
    }
    if ((Number(ep.fullEpisodeDurationSec) || 0) > rec.fullEpisodeDurationSec) {
      rec.fullEpisodeDurationSec = Number(ep.fullEpisodeDurationSec);
    }
    for (const part of ep.parts || []) {
      for (const line of part.lines || []) {
        rec.cues.push(line);
      }
    }
  }

  const bySeries = new Map();
  for (const rec of byUrl.values()) {
    // Deduplicate & sort cues by startSec
    rec.cues.sort((a, b) => a.startSec - b.startSec);
    const dedupCues = [];
    for (const c of rec.cues) {
      const prev = dedupCues[dedupCues.length - 1];
      if (!prev || Math.abs(prev.startSec - c.startSec) > 0.3 || prev.en !== c.en) {
        dedupCues.push(c);
      }
    }

    const maxCueEnd = dedupCues.length ? dedupCues[dedupCues.length - 1].endSec : 0;
    const effectiveFull = Math.max(rec.fullEpisodeDurationSec, Math.ceil(maxCueEnd + 30));
    const windows = build3to5MinWindows(effectiveFull);
    if (windows.length === 0) continue;

    // Prioritize windows that already contain real synced subtitles first
    const scoredWindows = windows.map((w, wIdx) => {
      const cueCount = dedupCues.filter((c) => {
        const m = (c.startSec + c.endSec) / 2;
        return m >= w.startSec && m <= w.endSec;
      }).length;
      return { ...w, wIdx, cueCount };
    });
    // Keep natural episode order for windows with subtitles; sort subtitle-rich ones first only if > 4 windows
    scoredWindows.sort((a, b) => (b.cueCount > 0 ? 1 : 0) - (a.cueCount > 0 ? 1 : 0) || a.wIdx - b.wIdx);

    const arr = bySeries.get(rec.seriesId) || [];
    for (const w of scoredWindows) {
      const parts = buildMinuteScenes(w.startSec, w.endSec, rec.seriesAr, rec.seriesEn, dedupCues);
      const totalClipSec = Math.round(w.endSec - w.startSec);
      const partLabel = windows.length > 1 ? ` — المقطع ${w.wIdx + 1}/${windows.length}` : "";
      const partLabelEn = windows.length > 1 ? ` — Clip ${w.wIdx + 1}/${windows.length}` : "";
      const baseTitle = rec.title || rec.seriesEn;
      const baseArTitle = rec.arabicTitle || rec.seriesAr;
      arr.push({
        seriesId: rec.seriesId,
        seriesAr: rec.seriesAr,
        seriesEn: rec.seriesEn,
        level: rec.level,
        title: `${baseTitle}${partLabelEn}`,
        arabicTitle: `${baseArTitle}${partLabel}`,
        descriptionAr: `${rec.seriesAr} — ${parts.length} مشاهد متتالية (${Math.round(totalClipSec / 60)} دقائق · مشهد كل دقيقة).`,
        videoUrl: rec.videoUrl,
        posterUrl: rec.posterUrl,
        totalClipDurationSec: totalClipSec,
        fullEpisodeDurationSec: effectiveFull,
        partCount: parts.length,
        mode: "video",
        nativeAudioMatchesLang: true,
        parts,
      });
    }
    bySeries.set(rec.seriesId, arr);
  }

  // Sort each series so episodes with real pre-loaded subtitles come first
  for (const arr of bySeries.values()) {
    arr.sort((a, b) => {
      const aLines = a.parts.reduce((s, p) => s + p.lines.length, 0);
      const bLines = b.parts.reduce((s, p) => s + p.lines.length, 0);
      return (bLines > 0 ? 1 : 0) - (aLines > 0 ? 1 : 0) || bLines - aLines;
    });
  }

  const interleaved = interleaveBySeries([...bySeries.values()], MAX_VIDEOS_PER_LANG);
  const levelCounts = [0, 0, 0, 0];
  const episodes = interleaved.map((ep, idx) => {
    const lvl = Math.min(3, Math.max(0, Number(ep.level) || (idx % 4)));
    levelCounts[lvl]++;
    return {
      ...ep,
      id: `real-${String(idx + 1).padStart(5, "0")}`,
      index: idx + 1,
      level: lvl,
    };
  });

  const seriesMetaMap = new Map((existing.series || []).map((s) => [s.id, s]));
  const series = [...bySeries.keys()]
    .map((sid) => {
      const count = episodes.filter((e) => e.seriesId === sid).length;
      if (count === 0) return null;
      const base = seriesMetaMap.get(sid);
      const sample = episodes.find((e) => e.seriesId === sid);
      return {
        id: sid,
        nameAr: base?.nameAr || sample?.seriesAr || sid,
        nameEn: base?.nameEn || sample?.seriesEn || sid,
        taglineAr: base?.taglineAr || sample?.seriesAr || "",
        episodeCount: count,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.episodeCount - a.episodeCount);

  const totalClips = episodes.reduce((s, e) => s + e.partCount, 0);
  const withRealSubs = episodes.filter((e) => e.parts.some((p) => p.lines.length > 0)).length;

  const payload = {
    generatedAt: new Date().toISOString(),
    totalEpisodes: episodes.length,
    totalClips,
    levelCounts,
    series,
    episodes,
  };

  const size = writeBrJson(EN_FILE, payload);
  console.log(
    `[en] UPGRADED: ${episodes.length} videos (${totalClips} 1-min scenes, ${withRealSubs} with preloaded SRTs, ${series.length} series) -> ${size.brKB}KB .br`,
  );
  return { lang: "en", videos: episodes.length, scenes: totalClips, seriesCount: series.length };
}

// ============================================================
// STEP 2: Fetch Archive.org metadata & harvest all foreign languages
// ============================================================
async function fetchArchiveItem(identifier) {
  const url = `https://archive.org/metadata/${encodeURIComponent(identifier)}`;
  const r = await fetch(url, {
    headers: { "User-Agent": "NearfaLanguageApp/1.0" },
    signal: AbortSignal.timeout(15000),
  });
  if (!r.ok) return null;
  const meta = await r.json();
  if (meta.is_dark || !Array.isArray(meta.files)) return null;

  // Deduplicate .ia.mp4 vs .mp4 by base path; prefer .ia.mp4 (guaranteed faststart H.264 + AAC)
  const byBase = new Map();
  const srtFiles = new Map();

  for (const f of meta.files) {
    const name = String(f.name || "");
    if (!name) continue;
    if (/\.(srt|vtt)$/i.test(name)) {
      const baseKey = name.replace(/\.[a-z]{2,3}\.(srt|vtt)$/i, "").replace(/\.(srt|vtt)$/i, "").toLowerCase();
      if (!srtFiles.has(baseKey)) srtFiles.set(baseKey, name);
      continue;
    }
    if (!/\.mp4$/i.test(name)) continue;
    const fmt = String(f.format || "");
    if (!/h\.264|mpeg4/i.test(fmt)) continue;
    if (
      /h265|hevc|x265|10bit|12bit|trailer|promo|commercial|intro|opening|ending|sample|preview|\bop\d*\b|\bed\d*\b|menu|bonus|teaser|credits/i.test(
        name,
      )
    ) {
      continue;
    }
    const len = parseLen(f.length);
    if (len < MIN_VIDEO_SEC || len > 14400) continue;

    const isIa = /\.ia\.mp4$/i.test(name);
    const baseKey = name.replace(/\.ia\.mp4$/i, "").replace(/\.mp4$/i, "").toLowerCase();
    const existing = byBase.get(baseKey);
    if (!existing) {
      byBase.set(baseKey, { name, len, isIa, baseKey });
    } else if (isIa && !existing.isIa) {
      // Prefer .ia.mp4 for guaranteed H.264 faststart streaming
      byBase.set(baseKey, { name, len: len || existing.len, isIa, baseKey });
    }
  }

  const files = [...byBase.values()].sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
  return {
    identifier,
    posterUrl: `https://archive.org/services/img/${encodeURIComponent(identifier)}`,
    files,
    srtFiles,
  };
}

async function fetchSrtIfPresent(identifier, srtName) {
  if (!srtName) return [];
  try {
    const url = `https://archive.org/download/${encodeURIComponent(identifier)}/${encodeArchivePath(srtName)}`;
    const r = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!r.ok) return [];
    const txt = await r.text();
    return parseSrtOrVtt(txt);
  } catch {
    return [];
  }
}

async function buildForeignLanguage(lang, sources) {
  const existingPath = path.join(FOREIGN_DIR, `${lang}.json`);
  const legacy = readBrJson(existingPath);

  const bySeries = new Map();
  const seriesMeta = new Map();
  const seenVideoKeys = new Set();

  // 1) Import clean, modern legacy series (re-sliced cleanly to 3–5 min, 1 scene per min)
  if (legacy && Array.isArray(legacy.episodes)) {
    const legacySeriesMap = new Map((legacy.series || []).map((s) => [s.id, s]));
    const legacyByUrl = new Map();
    for (const ep of legacy.episodes) {
      if (!ep.videoUrl || LEGACY_DROP_SERIES.has(ep.seriesId)) continue;
      if (/h265|hevc|x265|10bit|12bit/i.test(ep.videoUrl)) continue;
      let rec = legacyByUrl.get(ep.videoUrl);
      if (!rec) {
        rec = {
          seriesId: ep.seriesId,
          seriesAr: ep.seriesAr,
          seriesEn: ep.seriesEn,
          taglineAr: legacySeriesMap.get(ep.seriesId)?.taglineAr || ep.seriesAr,
          level: ep.level,
          title: ep.title,
          arabicTitle: ep.arabicTitle,
          videoUrl: ep.videoUrl,
          posterUrl: ep.posterUrl,
          fullDur: Number(ep.fullEpisodeDurationSec) || Number(ep.totalClipDurationSec) || 0,
          cues: [],
        };
        legacyByUrl.set(ep.videoUrl, rec);
      }
      for (const p of ep.parts || []) {
        for (const l of p.lines || []) {
          rec.cues.push(l);
        }
      }
    }

    for (const rec of legacyByUrl.values()) {
      const windows = build3to5MinWindows(rec.fullDur);
      if (windows.length === 0) continue;
      seriesMeta.set(rec.seriesId, {
        id: rec.seriesId,
        nameAr: rec.seriesAr,
        nameEn: rec.seriesEn,
        taglineAr: rec.taglineAr,
      });
      const arr = bySeries.get(rec.seriesId) || [];
      windows.forEach((w, wIdx) => {
        const key = `${rec.videoUrl}#${w.startSec}-${w.endSec}`;
        if (seenVideoKeys.has(key)) return;
        seenVideoKeys.add(key);
        const parts = buildMinuteScenes(w.startSec, w.endSec, rec.seriesAr, rec.seriesEn, rec.cues);
        const totalClipSec = Math.round(w.endSec - w.startSec);
        const partSuffix = windows.length > 1 ? ` — المقطع ${wIdx + 1}/${windows.length}` : "";
        const partSuffixEn = windows.length > 1 ? ` — Part ${wIdx + 1}/${windows.length}` : "";
        arr.push({
          seriesId: rec.seriesId,
          seriesAr: rec.seriesAr,
          seriesEn: rec.seriesEn,
          level: Number.isFinite(rec.level) ? rec.level : wIdx % 4,
          title: `${rec.title}${partSuffixEn}`,
          arabicTitle: `${rec.arabicTitle || rec.seriesAr}${partSuffix}`,
          descriptionAr: `${rec.seriesAr} — ${parts.length} مشاهد متتالية (${Math.round(totalClipSec / 60)} دقائق · مشهد كل دقيقة).`,
          videoUrl: rec.videoUrl,
          posterUrl: rec.posterUrl,
          totalClipDurationSec: totalClipSec,
          fullEpisodeDurationSec: Math.round(rec.fullDur),
          partCount: parts.length,
          mode: "video",
          nativeAudioMatchesLang: true,
          parts,
        });
      });
      bySeries.set(rec.seriesId, arr);
    }
  }

  // 2) Harvest newly curated Archive.org famous modern cartoon collections
  const maxPerSeriesRaw = Math.max(400, Math.ceil((MAX_VIDEOS_PER_LANG * 1.4) / Math.max(1, sources.length)));
  let fetchedSrtCount = 0;

  for (const src of sources) {
    seriesMeta.set(src.seriesId, {
      id: src.seriesId,
      nameAr: src.seriesAr,
      nameEn: src.seriesEn,
      taglineAr: src.taglineAr,
    });
    const arr = bySeries.get(src.seriesId) || [];

    for (const identifier of src.identifiers) {
      if (arr.length >= maxPerSeriesRaw) break;
      const item = await fetchArchiveItem(identifier);
      if (!item || item.files.length === 0) continue;

      let epSeq = 0;
      for (const f of item.files) {
        if (arr.length >= maxPerSeriesRaw) break;
        const videoUrl = `https://archive.org/download/${encodeURIComponent(identifier)}/${encodeArchivePath(f.name)}`;
        const windows = build3to5MinWindows(f.len);
        if (windows.length === 0) continue;

        epSeq++;
        let cues = [];
        const srtName = item.srtFiles.get(f.baseKey);
        if (srtName && fetchedSrtCount < 45) {
          cues = await fetchSrtIfPresent(identifier, srtName);
          if (cues.length > 0) fetchedSrtCount++;
        }

        const cleanTitle = cleanEpisodeTitle(f.name) || `${src.seriesEn} Ep ${epSeq}`;
        windows.forEach((w, wIdx) => {
          if (arr.length >= maxPerSeriesRaw) return;
          const key = `${videoUrl}#${w.startSec}-${w.endSec}`;
          if (seenVideoKeys.has(key)) return;
          seenVideoKeys.add(key);

          const parts = buildMinuteScenes(w.startSec, w.endSec, src.seriesAr, src.seriesEn, cues);
          const totalClipSec = Math.round(w.endSec - w.startSec);
          const partSuffix = windows.length > 1 ? ` · المقطع ${wIdx + 1}/${windows.length}` : "";
          const partSuffixEn = windows.length > 1 ? ` (Part ${wIdx + 1}/${windows.length})` : "";
          const lvl = Math.min(3, Math.max(0, (src.levelBias + (epSeq % 3)) % 4));

          arr.push({
            seriesId: src.seriesId,
            seriesAr: src.seriesAr,
            seriesEn: src.seriesEn,
            level: lvl,
            title: `${cleanTitle}${partSuffixEn}`,
            arabicTitle: `${src.seriesAr} · حلقة ${epSeq}${partSuffix}`,
            descriptionAr: `${src.taglineAr} — ${parts.length} مشاهد متتالية (${Math.round(totalClipSec / 60)} دقائق · مشهد كل دقيقة).`,
            videoUrl,
            posterUrl: item.posterUrl,
            totalClipDurationSec: totalClipSec,
            fullEpisodeDurationSec: Math.round(f.len),
            partCount: parts.length,
            mode: "video",
            nativeAudioMatchesLang: true,
            parts,
          });
        });
      }
    }

    if (arr.length > 0) {
      bySeries.set(src.seriesId, arr);
    }
  }

  // Interleave evenly across all series so every page shows rich variety
  const interleaved = interleaveBySeries([...bySeries.values()], MAX_VIDEOS_PER_LANG);
  if (interleaved.length === 0) {
    console.log(`[${lang}] skipped (0 verified videos)`);
    return null;
  }

  const levelCounts = [0, 0, 0, 0];
  const episodes = interleaved.map((ep, idx) => {
    const lvl = Math.min(3, Math.max(0, Number(ep.level) || 0));
    levelCounts[lvl]++;
    return {
      ...ep,
      id: `${lang}-${String(idx + 1).padStart(4, "0")}`,
      index: idx + 1,
      level: lvl,
    };
  });

  const series = [...bySeries.keys()]
    .map((sid) => {
      const count = episodes.filter((e) => e.seriesId === sid).length;
      if (count === 0) return null;
      const meta = seriesMeta.get(sid);
      return {
        id: sid,
        nameAr: meta?.nameAr || sid,
        nameEn: meta?.nameEn || sid,
        taglineAr: meta?.taglineAr || "",
        episodeCount: count,
      };
    })
    .filter(Boolean)
    .sort((a, b) => b.episodeCount - a.episodeCount);

  const totalClips = episodes.reduce((s, e) => s + e.partCount, 0);
  const withSrt = episodes.filter((e) => e.parts.some((p) => p.lines.length > 0)).length;

  const payload = {
    lang,
    generatedAt: new Date().toISOString(),
    totalEpisodes: episodes.length,
    totalClips,
    levelCounts,
    series,
    episodes,
  };

  const size = writeBrJson(existingPath, payload);
  console.log(
    `[${lang}] BUILT: ${episodes.length} videos (${totalClips} scenes, ${series.length} series, ${withSrt} preloaded SRTs) -> ${size.brKB}KB .br`,
  );
  return { lang, videos: episodes.length, scenes: totalClips, seriesCount: series.length };
}

async function run() {
  console.log("=== Building 3-5 min (1 scene/min) Famous Real Cartoons Catalog Across Languages ===");
  const summary = [];

  const enRes = upgradeEnglishCatalog();
  if (enRes) summary.push(enRes);

  // Include 'fa' from legacy (keeping Shakarestan, Alvin, Big & Small, Bobinogs, Kirby)
  const allLangEntries = [
    ...Object.entries(LANG_SOURCES),
    ["fa", []],
  ];

  // Process 4 languages at a time for fast & polite Archive.org metadata fetching
  const CONCURRENCY = 4;
  for (let i = 0; i < allLangEntries.length; i += CONCURRENCY) {
    const batch = allLangEntries.slice(i, i + CONCURRENCY);
    const results = await Promise.all(
      batch.map(([lang, sources]) => buildForeignLanguage(lang, sources)),
    );
    for (const r of results) {
      if (r) summary.push(r);
    }
  }

  summary.sort((a, b) => b.videos - a.videos);
  const manifest = {
    generatedAt: new Date().toISOString(),
    totalLanguages: summary.length,
    totalVideos: summary.reduce((s, r) => s + r.videos, 0),
    totalScenes: summary.reduce((s, r) => s + r.scenes, 0),
    languages: summary,
  };
  writeBrJson(path.join(FOREIGN_DIR, "manifest.json"), manifest);
  console.log("\n=== FINAL SUMMARY ===");
  console.log(
    `Total Languages: ${manifest.totalLanguages} (+ en-gb = ${manifest.totalLanguages + 1}) | Total Videos: ${manifest.totalVideos} | Total 1-min Scenes: ${manifest.totalScenes}`,
  );
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
