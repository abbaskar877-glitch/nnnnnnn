import type { GrammarRule } from "../types";
import { buildGrammarSupplements, type GrammarSupplementPack } from "./builder";

const PACKS: GrammarSupplementPack[] = [
  {
    lang: "en",
    nameAr: "الإنجليزية الأمريكية",
    pronounMatrix: {
      summaryAr: "جدول الضمائر الكامل في الإنجليزية: الفاعل، المفعول، صفات الملكية، ضمائر الملكية، الانعكاس، والنكرة.",
      formulas: [
        { labelAr: "الفاعل والمفعول", pattern: "I/me · you/you · he/him · she/her · it/it · we/us · they/them" },
        { labelAr: "الملكية (صفة / ضمير)", pattern: "my/mine · your/yours · his/his · her/hers · our/ours · their/theirs" },
        { labelAr: "الانعكاسية", pattern: "myself · yourself · himself · herself · itself · ourselves · themselves" },
        { labelAr: "النكرة (إثبات/نفي)", pattern: "someone/anyone/no one · something/anything/nothing" },
      ],
      table: {
        headers: ["الفاعل", "المفعول", "صفة ملكية", "ضمير ملكية", "انعكاسي"],
        rows: [
          ["I", "me", "my", "mine", "myself"],
          ["he / she", "him / her", "his / her", "his / hers", "himself / herself"],
          ["we / they", "us / them", "our / their", "ours / theirs", "ourselves / themselves"],
        ],
      },
      examples: [
        { target: "Give the book to me, please.", phonetic: "/ɡɪv ðə bʊk tə miː pliːz/", ar: "أعطني الكتاب من فضلك." },
        { target: "This seat is mine, not yours.", phonetic: "/ðɪs siːt ɪz maɪn nɑːt jʊrz/", ar: "هذا المقعد لي، وليس لك." },
        { target: "She taught herself Spanish.", phonetic: "/ʃiː tɔːt hɜːrˈsɛlf ˈspænɪʃ/", ar: "علّمت نفسها الإسبانية." },
        { target: "Did anyone see anything strange?", phonetic: "/dɪd ˈɛniwʌn siː ˈɛniθɪŋ streɪndʒ/", ar: "هل رأى أحد أي شيء غريب؟" },
      ],
      wrong: {
        wrong: "This bag is my.",
        right: "This bag is mine.",
        whyAr: "صفات الملكية (my/your/our) تحتاج اسماً بعدها؛ أما بدون اسم فنستعمل ضمير الملكية (mine/yours/ours).",
      },
      quiz: {
        promptAr: "اختر الضمير الصحيح: Could you help ___ carry these boxes?",
        correct: "us",
        distractors: ["we", "our", "ours"],
        explanationAr: "بعد الفعل help نستخدم ضمير المفعول us وليس الفاعل we.",
      },
    },
    questionMatrix: {
      summaryAr: "قواعد تكوين السؤال الكاملة: أسئلة نعم/لا، جميع أدوات الاستفهام، الأسئلة التذييلية، والسؤال غير المباشر.",
      formulas: [
        { labelAr: "سؤال نعم/لا", pattern: "Do/Does/Did/Aux + Subject + Verb...?" },
        { labelAr: "أدوات Wh-", pattern: "What / Where / When / Why / Who / Which / Whose / How (much/many/long/often)" },
        { labelAr: "السؤال التذييلي", pattern: "Positive clause, negative tag? (You live here, don't you?)" },
        { labelAr: "السؤال غير المباشر", pattern: "Could you tell me where the station is? (بدون قلب)" },
      ],
      examples: [
        { target: "How long have you lived here?", phonetic: "/haʊ lɔːŋ hæv juː lɪvd hɪr/", ar: "منذ متى وأنت تعيش هنا؟" },
        { target: "Whose jacket is lying on the chair?", phonetic: "/huːz ˈdʒækɪt ɪz ˈlaɪɪŋ ɑːn ðə tʃɛr/", ar: "سترة مَن الملقاة على الكرسي؟" },
        { target: "She called you yesterday, didn't she?", phonetic: "/ʃiː kɔːld juː ˈjɛstərdeɪ ˈdɪdnt ʃiː/", ar: "اتصلت بك أمس، أليس كذلك؟" },
      ],
      wrong: {
        wrong: "Do you know where is the bank?",
        right: "Do you know where the bank is?",
        whyAr: "في السؤال المدمج (Embedded Question) يعود الترتيب إلى (فاعل + فعل) ولا نقلب الفعل.",
      },
      quiz: {
        promptAr: "ما السؤال التذييلي الصحيح لجملة: He won't be late, ___?",
        correct: "will he",
        distractors: ["won't he", "is he", "does he"],
        explanationAr: "الجملة منفية (won't)، لذا يكون التذييل مثبتاً بنفس الفعل المساعد: will he?",
      },
    },
    prepositionsMatrix: {
      summaryAr: "التمييز الدقيق بين حروف المكان الثابت، الحركة والاتجاه، وحدود الوقت في الإنجليزية.",
      formulas: [
        { labelAr: "المكان الثابت", pattern: "in (داخل حيز) · on (على سطح) · at (نقطة/موقع محدد)" },
        { labelAr: "الحركة والاتجاه", pattern: "into (إلى الداخل) · out of (إلى الخارج) · through (عبر) · across (عبر السطح)" },
        { labelAr: "التوزيع والبينية", pattern: "between (بين اثنين) · among (وسط مجموعة)" },
        { labelAr: "الحد الزمني", pattern: "by (في موعد أقصاه) · until (استمرار حتى) · during (أثناء)" },
      ],
      examples: [
        { target: "Walk across the bridge and go into the museum.", phonetic: "/wɔːk əˈkrɔːs ðə brɪdʒ/", ar: "امشِ عبر الجسر وادخل إلى المتحف." },
        { target: "Please finish the report by Friday.", phonetic: "/pliːz ˈfɪnɪʃ ðə rɪˈpɔːrt baɪ ˈfraɪdeɪ/", ar: "أنهِ التقرير بموعد أقصاه الجمعة." },
        { target: "She sat between Ali and Omar.", phonetic: "/ʃiː sæt bɪˈtwiːn ˈɑːli ənd ˈoʊmɑːr/", ar: "جلست بين علي وعمر." },
      ],
      wrong: {
        wrong: "I will stay here by 5 PM.",
        right: "I will stay here until 5 PM.",
        whyAr: "الفعل stay يدل على الاستمرار، لذا نستخدم until (حتى) لا by (بموعد أقصاه).",
      },
      quiz: {
        promptAr: "اختر الحرف الصحيح للانتقال من خارج الغرفة إلى داخلها: He walked ___ the room.",
        correct: "into",
        distractors: ["in", "between", "until"],
        explanationAr: "into تدل على الحركة نحو الداخل، بينما in تدل على الوجود الثابت داخل المكان.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "ترتيب الصفات قبل الاسم (OSASCOMP)، الفرق بين صفتي -ed و -ing، وتكوين الظروف ومحددات الدرجة.",
      formulas: [
        { labelAr: "ترتيب الصفات", pattern: "Opinion · Size · Age · Shape · Color · Origin · Material + Noun" },
        { labelAr: "صفات الشعور والمسبب", pattern: "bored (شاعر بالملل) vs boring (مُمل)" },
        { labelAr: "الظرف وموضعه", pattern: "Verb + Adverb (spoke quietly) · Adverb + Adjective (very tall)" },
        { labelAr: "محددات الدرجة", pattern: "too + adj (سلبي) · adj + enough · enough + noun" },
      ],
      examples: [
        { target: "She bought a lovely small old wooden table.", phonetic: "/ʃiː bɔːt ə ˈlʌvli smɔːl oʊld ˈwʊdn ˈteɪbl/", ar: "اشترت طاولة خشبية قديمة صغيرة جميلة." },
        { target: "The lecture was confusing, so students felt confused.", phonetic: "/ðə ˈlɛktʃər wəz kənˈfjuːzɪŋ/", ar: "كانت المحاضرة مربكة، فشعر الطلاب بالحيرة." },
        { target: "The coffee isn't hot enough to drink.", phonetic: "/ðə ˈkɔːfi ˈɪznt hɑːt ɪˈnʌf/", ar: "القهوة ليست ساخنة بما يكفي للشرب." },
      ],
      wrong: {
        wrong: "He doesn't have enough tall to reach it.",
        right: "He isn't tall enough to reach it.",
        whyAr: "تأتي enough بعد الصفة (tall enough) ولكن قبل الاسم (enough money).",
      },
      quiz: {
        promptAr: "اختر الترتيب الصحيح للصفات:",
        correct: "a big new red Italian car",
        distractors: ["an Italian red new big car", "a red big new Italian car", "a new big Italian red car"],
        explanationAr: "الترتيب القياسي: الحجم (big) ← العمر (new) ← اللون (red) ← الأصل (Italian).",
      },
    },
    aspectPastHabits: {
      summaryAr: "التعبير عن العادات الماضية بـ used to و would، والاعتياد التدريجي be/get used to، ومؤشرات الزمن.",
      formulas: [
        { labelAr: "عادة/حالة منقطعة", pattern: "used to + Verb base (I used to live in Cairo)" },
        { labelAr: "عادة سلوكية متكررة", pattern: "would + Verb base (أفعال حركة فقط في الماضي)" },
        { labelAr: "معتاد حالياً / يتأقلم", pattern: "be / get used to + Noun / V-ing" },
        { labelAr: "بداية وطول المدة", pattern: "since + نقطة بداية | for + مدة زمنية | ago + قبل" },
      ],
      examples: [
        { target: "We used to have a small garden here.", phonetic: "/wiː juːst tuː hæv ə smɔːl ˈɡɑːrdn/", ar: "كانت لدينا حديقة صغيرة هنا في الماضي." },
        { target: "I am getting used to waking up early.", phonetic: "/aɪm ˈɡɛtɪŋ juːst tə ˈweɪkɪŋ ʌp ˈɜːrli/", ar: "بدأت أعتاد على الاستيقاظ مبكراً." },
        { target: "They have known each other for ten years.", phonetic: "/ðeɪ həv noʊn iːtʃ ˈʌðər fɔːr tɛn jɪrz/", ar: "يعرفون بعضهم منذ عشر سنوات." },
      ],
      wrong: {
        wrong: "She is used to drive in heavy traffic.",
        right: "She is used to driving in heavy traffic.",
        whyAr: "في تركيب be/get used to، تكون to حرف جر يتبعه دائماً اسم أو V-ing.",
      },
      quiz: {
        promptAr: "أكمل الجملة: When I moved north, I had to get used to ___ in the snow.",
        correct: "walking",
        distractors: ["walk", "walked", "to walk"],
        explanationAr: "بعد get used to نستخدم صيغة V-ing.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "الفرق الدقيق بين few و a few و little و a little، وأدوات الشمول ومطابقة الفعل للفاعل الجمعي.",
      formulas: [
        { labelAr: "إيجابي مقابل سلبي", pattern: "a few / a little (قليل كافٍ) vs few / little (قليل غير كافٍ)" },
        { labelAr: "توزيع ومثنى", pattern: "both + plural · either / neither / each / every + singular verb" },
        { labelAr: "المطابقة مع المركب", pattern: "Neither A nor B + verb matches B · The number of (مفرد) vs A number of (جمع)" },
      ],
      examples: [
        { target: "We have a little time left, so don't rush.", phonetic: "/wiː hæv ə ˈlɪtl taɪm lɛft/", ar: "لا يزال لدينا بعض الوقت، فلا تتعجل." },
        { target: "Very few people knew about the change.", phonetic: "/ˈvɛri fjuː ˈpiːpl nuː/", ar: "قلة نادرة جداً علموا بالتغيير." },
        { target: "Every student in the hall has a badge.", phonetic: "/ˈɛvri ˈstuːdnt hæz ə bædʒ/", ar: "كل طالب في القاعة لديه بطاقة." },
      ],
      wrong: {
        wrong: "The number of applicants are rising.",
        right: "The number of applicants is rising.",
        whyAr: "The number of يأخذ فعلاً مفرداً (العدد هو الفاعل)، أما A number of (بمعنى كثيرون) فيأخذ جمعاً.",
      },
      quiz: {
        promptAr: "أي خيار يدل على قلة إيجابية تكفي للغرض في الاسم غير المعدود؟",
        correct: "a little",
        distractors: ["few", "a few", "little"],
        explanationAr: "little لغير المعدود، وإضافة a تحوّل المعنى إلى كمية قليلة لكنها كافية.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "الأفعال المتلازمة مع حروف جر ثابتة وتركيب (فعل + مفعول + حرف جر + V-ing) في الإنجليزية.",
      formulas: [
        { labelAr: "تلازم فعلي ثابت", pattern: "depend on · insist on · consist of · apologize for · belong to" },
        { labelAr: "فعل + مفعول + حرف", pattern: "accuse someone of · prevent someone from · congratulate someone on" },
        { labelAr: "المضارع التام المستمر", pattern: "have/has + been + V-ing (تركيز على طول النشاط)" },
      ],
      examples: [
        { target: "Success depends on consistent daily effort.", phonetic: "/səkˈsɛs dɪˈpɛndz ɑːn ˈɛfərt/", ar: "يعتمد النجاح على الجهد اليومي المنتظم." },
        { target: "Heavy rain prevented us from leaving.", phonetic: "/ˈhɛvi reɪn prɪˈvɛntɪd ʌs frʌm ˈliːvɪŋ/", ar: "منعنا المطر الغزير من المغادرة." },
        { target: "I have been waiting for the bus for twenty minutes.", phonetic: "/aɪ həv biːn ˈweɪtɪŋ/", ar: "أنتظر الحافلة منذ عشرين دقيقة." },
      ],
      wrong: {
        wrong: "This team consists from five engineers.",
        right: "This team consists of five engineers.",
        whyAr: "الفعل consist يتلازم دائماً مع حرف الجر of بمعنى يتكوّن من.",
      },
      quiz: {
        promptAr: "اختر حرف الجر الصحيح: They congratulated her ___ winning the prize.",
        correct: "on",
        distractors: ["about", "to", "with"],
        explanationAr: "التركيب الثابت هو congratulate someone on (doing) something.",
      },
    },
    adverbialClauses: {
      summaryAr: "روابط السبب والغاية والنتيجة (so...that / such...that) والاستدراك (although vs despite).",
      formulas: [
        { labelAr: "الاستدراك بالجملة", pattern: "Although / Even though + Subject + Verb" },
        { labelAr: "الاستدراك بالاسم", pattern: "Despite / In spite of + Noun / V-ing / the fact that..." },
        { labelAr: "النتيجة المشددة", pattern: "so + adj/adv + that | such + (a/an) + adj + noun + that" },
        { labelAr: "الغاية", pattern: "in order to / so as to + V1 | so that + modal + V1" },
      ],
      examples: [
        { target: "Despite the heavy fog, the plane landed safely.", phonetic: "/dɪˈspaɪt ðə ˈhɛvi fɔːɡ/", ar: "رغم الضباب الكثيف، هبطت الطائرة بأمان." },
        { target: "It was such a clear explanation that everyone grasped it.", phonetic: "/sʌtʃ ə klɪr ˌɛkspləˈneɪʃn/", ar: "كان شرحاً واضحاً لدرجة أن الجميع استوعبه." },
        { target: "We left early so that we wouldn't miss the train.", phonetic: "/soʊ ðæt wiː ˈwʊdnt mɪs/", ar: "غادرنا باكراً لكي لا يفوتنا القطار." },
      ],
      wrong: {
        wrong: "Despite it was raining, we walked home.",
        right: "Despite the rain, we walked home. / Although it was raining...",
        whyAr: "Despite حرف جر لا تتبعه جملة فعلية مباشرة إلا بوجود the fact that.",
      },
      quiz: {
        promptAr: "اختر الصيغة الصحيحة: It was ___ good weather that we stayed outside.",
        correct: "such",
        distractors: ["so", "very", "too"],
        explanationAr: "مع الاسم الموصوف غير المعدود (good weather) نستخدم such بدون a/an.",
      },
    },
    wishesConditionals: {
      summaryAr: "صيغ التمني والندم والأفضلية (wish, would rather, had better, it's time) وبدائل الشرط الدقيقة.",
      formulas: [
        { labelAr: "تمني الحاضر والماضي", pattern: "wish + Past Simple (الحاضر) | wish + Past Perfect (ندم الماضي)" },
        { labelAr: "نصيحة عاجلة وتفضيل", pattern: "had better (not) + V1 | would rather + S + Past" },
        { labelAr: "بدائل الشرط", pattern: "unless (= if not) · provided that (بشرط) · in case (تحسباً لـ)" },
      ],
      examples: [
        { target: "I wish I had studied coding five years ago.", phonetic: "/aɪ wɪʃ aɪ həd ˈstʌdid/", ar: "ليتني درست البرمجة قبل خمس سنوات." },
        { target: "You'd better take an umbrella in case it rains.", phonetic: "/juːd ˈbɛtər teɪk ən ʌmˈbrɛlə/", ar: "من الأفضل أن تأخذ مظلة تحسباً لهطول المطر." },
        { target: "I'd rather you didn't mention this yet.", phonetic: "/aɪd ˈræðər juː ˈdɪdnt ˈmɛnʃn/", ar: "أفضل ألا تذكر هذا الأمر بعد." },
      ],
      wrong: {
        wrong: "I'll bring extra cash in case it will be needed.",
        right: "I'll bring extra cash in case it is needed.",
        whyAr: "بعد بدائل الشرط الزمنية (unless, provided that, in case) نستخدم المضارع البسيط لا will.",
      },
      quiz: {
        promptAr: "أي خيار يعبر عن ندم على فعل حدث في الماضي؟",
        correct: "I wish I hadn't said that.",
        distractors: ["I wish I don't say that.", "I wish I wouldn't say that.", "I'd better not say that."],
        explanationAr: "الندم على الماضي مع wish يستخدم الماضي التام (hadn't + V3).",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "الأفعال التي يتغير معناها كلياً بين المصدر (to V) وصيغة V-ing، وتركيب الفعل ذي المفعولين.",
      formulas: [
        { labelAr: "تذكّر / نسيان", pattern: "remember doing (ذكرى ماضية) vs remember to do (تذكر واجب قادم)" },
        { labelAr: "توقف / محاولة", pattern: "stop doing (إقلاع عن عادة) vs stop to do (توقف لغرض)" },
        { labelAr: "تجربة / ندم", pattern: "try doing (تجريب حل) vs regret to inform (يؤسفني إبلاغك)" },
      ],
      examples: [
        { target: "I clearly remember locking the front door.", phonetic: "/rɪˈmɛmbər ˈlɑːkɪŋ ðə dɔːr/", ar: "أتذكر بوضوح أنني أقفلت الباب." },
        { target: "Please remember to lock the door before sleeping.", phonetic: "/rɪˈmɛmbər tə lɑːk/", ar: "تذكّر أن تقفل الباب قبل النوم." },
        { target: "She stopped to buy water on her way home.", phonetic: "/ʃiː stɑːpt tə baɪ ˈwɔːtər/", ar: "توقفت لكي تشتري ماءً في طريقها." },
      ],
      wrong: {
        wrong: "We regret informing you that your flight is canceled.",
        right: "We regret to inform you that your flight is canceled.",
        whyAr: "لنقل خبر سيء رسمياً نستخدم regret + to + المصدر (inform/tell/say).",
      },
      quiz: {
        promptAr: "ماذا تعني جملة: He stopped smoking last year?",
        correct: "أقلع عن عادة التدخين تماماً",
        distractors: ["توقف في الطريق ليدخن سيجارة", "سيبدأ التدخين قريباً", "حاول التدخين لأول مرة"],
        explanationAr: "stop + V-ing تعني التوقف عن ممارسة النشاط نفسه (الإقلاع).",
      },
    },
    wordFormationMorphology: {
      summaryAr: "خريطة الاشتقاق الإنجليزي من الألف إلى الياء: سوابق النفي والتكرار، ولواحق الاسم والصفة والفعل.",
      formulas: [
        { labelAr: "سوابق النفي والخطأ", pattern: "un- / in- / im- / il- / ir- / dis- / mis- (سوء/خطأ)" },
        { labelAr: "لواحق الأسماء", pattern: "-tion / -ment / -ness / -ity / -ance / -ship" },
        { labelAr: "لواحق الصفات والأفعال", pattern: "-able / -ful / -less / -ous | -ize / -ify / -en" },
      ],
      examples: [
        { target: "Misunderstanding the instructions caused an irreversible delay.", phonetic: "/ˌmɪsʌndərˈstændɪŋ/", ar: "سوء فهم التعليمات سبب تأخيراً لا يمكن عكسه." },
        { target: "Clear leadership simplifies complex decision-making.", phonetic: "/ˈliːdərʃɪp ˈsɪmplɪfaɪz/", ar: "القيادة الواضحة تبسّط اتخاذ القرارات المعقدة." },
        { target: "Impolite remarks are unacceptable in professional settings.", phonetic: "/ˌɪmpəˈlaɪt/", ar: "الملاحظات غير المهذبة غير مقبولة مهنياً." },
      ],
      wrong: {
        wrong: "This goal is unpossible without teamwork.",
        right: "This goal is impossible without teamwork.",
        whyAr: "قبل الكلمات التي تبدأ بـ p أو m أو b تتحول السابقة السالبة إلى im- (مثل impossible, immature).",
      },
      quiz: {
        promptAr: "أي سابقة تحول الصفة legal إلى نقيضها؟",
        correct: "il- (illegal)",
        distractors: ["un- (unlegal)", "im- (imlegal)", "ir- (irlegal)"],
        explanationAr: "قبل الحرف l تستخدم السابقة il- (مثل illegal, illogical).",
      },
    },
    punctuationMechanics: {
      summaryAr: "قواعد الترقيم الكاملة في الإنجليزية: الفاصلة المنقوطة، النقطتان، الشرطة الطويلة، فاصلة الملكية، والكتابة الكبيرة.",
      formulas: [
        { labelAr: "منع Comma Splice", pattern: "Independent; independent. / Independent, FANBOYS independent." },
        { labelAr: "النقطتان والشرطة", pattern: "Clause: list/explanation · Text — emphasis — text" },
        { labelAr: "فاصلة الملكية", pattern: "student's book (مفرد) | students' books (جمع) | it's (= it is) vs its (ملكية)" },
      ],
      examples: [
        { target: "The data was clear; however, the team requested one more test.", phonetic: "/haʊˈɛvər/", ar: "كانت البيانات واضحة؛ ومع ذلك، طلب الفريق اختباراً إضافياً." },
        { target: "We packed three essentials: water, maps, and a lantern.", phonetic: "/ɪˈsɛnʃlz/", ar: "حزمنا ثلاثة أساسيات: الماء والخرائط والمصباح." },
        { target: "The company updated its privacy policy yesterday.", phonetic: "/ɪts ˈpraɪvəsi ˈpɑːləsi/", ar: "حدّثت الشركة سياسة خصوصيتها أمس." },
      ],
      wrong: {
        wrong: "The dog wagged it's tail happily.",
        right: "The dog wagged its tail happily.",
        whyAr: "its بدون فاصلة علوية هي للملكية؛ أما it's فهي اختصار لـ it is أو it has.",
      },
      quiz: {
        promptAr: "أي جملة مكتوبة بترقيم سليم خالٍ من خطأ Comma Splice؟",
        correct: "She finished early; therefore, she went home.",
        distractors: ["She finished early, therefore, she went home.", "She finished early: therefore she went.", "She finished early however she went."],
        explanationAr: "عند الربط بـ however أو therefore بين جملتين مستقلتين نضع نقطة أو فاصلة منقوطة (;) قبلهما.",
      },
    },
  },
  {
    lang: "en-gb",
    nameAr: "الإنجليزية البريطانية",
    pronounMatrix: {
      summaryAr: "منظومة الضمائر الكاملة في البريطانية، مع بروز الضمير الرسمي one ومنظومة الملكية والانعكاس.",
      formulas: [
        { labelAr: "الضمير الرسمي one", pattern: "One must check one's passport before boarding." },
        { labelAr: "الملكية والانعكاس", pattern: "mine / yours / hers / ours / theirs · myself / themselves" },
        { labelAr: "ضمائر النكرة", pattern: "someone / anyone / no one · somebody / anybody / nobody" },
      ],
      examples: [
        { target: "One ought to mind one's manners in public.", phonetic: "/wʌn ɔːt tə maɪnd wʌnz ˈmænəz/", ar: "ينبغي للمرء مراعاة آدابه في الأماكن العامة." },
        { target: "Is this umbrella yours or theirs?", phonetic: "/ɪz ðɪs ʌmˈbrɛlə jɔːz ɔː ðɛəz/", ar: "هل هذه المظلة لك أم لهم؟" },
        { target: "We enjoyed ourselves thoroughly at the theatre.", phonetic: "/wiː ɪnˈdʒɔɪd aʊəˈsɛlvz/", ar: "استمتعنا تماماً في المسرح." },
      ],
      wrong: {
        wrong: "One should always keep their promise. (في الأسلوب البريطاني المحافظ)",
        right: "One should always keep one's promise.",
        whyAr: "في الفصحى البريطانية المحافظة يُنسق الضمير الرسمي one مع one's بدلاً من خلطه مع his أو their.",
      },
      quiz: {
        promptAr: "اختر صيغة الملكية للضمير one في الإنجليزية البريطانية الرسمية:",
        correct: "one's",
        distractors: ["ones", "it's", "one self"],
        explanationAr: "ضمير الملكية المنسوب إلى one يُكتب بالفاصلة العلوية: one's.",
      },
    },
    questionMatrix: {
      summaryAr: "صياغة الأسئلة في البريطانية بما فيها Have you got، أسئلة التذييل بنبرة الاستفسار، والاستفهام المؤدب.",
      formulas: [
        { labelAr: "الملكية بالسؤال", pattern: "Have you got a moment? (الأكثر شيوعاً بريطانياً)" },
        { labelAr: "التذييل مع Let's و I'm", pattern: "Let's walk, shall we? · I'm right, aren't I?" },
        { labelAr: "الاستفسار المهذب", pattern: "Might I ask where the cloakroom is?" },
      ],
      examples: [
        { target: "Have you got the timetable for the train?", phonetic: "/hæv juː ɡɒt ðə ˈtaɪmteɪbl/", ar: "هل معك جدول مواعيد القطار؟" },
        { target: "Let's have a cup of tea, shall we?", phonetic: "/lɛts hæv ə kʌp əv tiː ʃæl wiː/", ar: "لنحتسِ كوب شاي، ما رأيك؟" },
        { target: "I'm due at four, aren't I?", phonetic: "/aɪm djuː ət fɔː ɑːnt aɪ/", ar: "موعدي الرابعة، أليس كذلك؟" },
      ],
      wrong: {
        wrong: "I'm on the list, amn't I?",
        right: "I'm on the list, aren't I?",
        whyAr: "السؤال التذييلي المنفي لـ I am في البريطانية القياسية هو دائماً aren't I? وليس amn't I.",
      },
      quiz: {
        promptAr: "ما السؤال التذييلي الصحيح بعد اقتراح Let's start now?",
        correct: "shall we?",
        distractors: ["will we?", "don't we?", "aren't we?"],
        explanationAr: "الاقتراح المبدوء بـ Let's يتبعه دائماً التذييل shall we? في الإنجليزية البريطانية.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "الاختيارات البريطانية المميزة لحروف الجر المكانية والزمنية (at the weekend, in a street, round, onto).",
      formulas: [
        { labelAr: "العطلة والشارع", pattern: "at the weekend (بريطانيا) · in High Street / on High Street" },
        { labelAr: "مقابل وجهة النظر", pattern: "round the corner (UK) · different from / to (UK)" },
        { labelAr: "الفرق في الفصول والصف", pattern: "in hospital (مريض مقيم) vs in the hospital (مبنى)" },
      ],
      examples: [
        { target: "What are you doing at the weekend?", phonetic: "/wɒt ɑː juː ˈduːɪŋ ət ðə wiːkˈɛnd/", ar: "ماذا تفعل في عطلة نهاية الأسبوع؟" },
        { target: "The chemist's is just round the corner.", phonetic: "/dʒʌst raʊnd ðə ˈkɔːnə/", ar: "الصيدلية عند المنعطف مباشرة." },
        { target: "Her uncle is in hospital recovering well.", phonetic: "/hɜːr ˈʌŋkl ɪz ɪn ˈhɒspɪtl/", ar: "عمها مرقد في المستشفى ويتعافى جيداً." },
      ],
      wrong: {
        wrong: "His opinion is different than yours.",
        right: "His opinion is different from / to yours.",
        whyAr: "في البريطانية القياسية يتبع different حرف الجر from أو to، وتُجتنب than غالباً في الكتابة الرسمية.",
      },
      quiz: {
        promptAr: "أي تركيب زمني هو العلامة المميزة للبريطانية؟",
        correct: "at the weekend",
        distractors: ["from the weekend", "to weekend", "between weekend"],
        explanationAr: "تقول البريطانية at the weekend أو at weekends بينما تشيع on the weekend أمريكياً.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "ترتيب الصفات واستخدام مقويات الدرجة البريطانية (quite, rather, awfully, terribly, fairly).",
      formulas: [
        { labelAr: "مقويات بريطانيا", pattern: "quite good (جيد إلى حد ما) · rather chilly (بارد نوعاً ما)" },
        { labelAr: "صفتا -ed / -ing", pattern: "astonished / astonishing · exhausted / exhausting" },
        { labelAr: "الترتيب المعياري", pattern: "Opinion + Size + Age + Shape + Colour + Origin + Material" },
      ],
      examples: [
        { target: "It is rather chilly outside this morning.", phonetic: "/ˈrɑːðə ˈtʃɪli/", ar: "الجو مائل للبرودة قليلاً بالخارج هذا الصباح." },
        { target: "That was a brilliant little stone cottage.", phonetic: "/ˈbrɪljənt ˈlɪtl stəʊn ˈkɒtɪdʒ/", ar: "كان كوخاً حجرياً صغيراً رائعاً." },
        { target: "The exhibition was rather disappointing, wasn't it?", phonetic: "/ˈrɑːðə ˌdɪsəˈpɔɪntɪŋ/", ar: "كان المعرض مخيباً للآمال نوعاً ما، أليس كذلك؟" },
      ],
      wrong: {
        wrong: "She speaks real good English.",
        right: "She speaks really good English. / very well.",
        whyAr: "يلزم استخدام الظرف really لوصف الصفة أو well لوصف الفعل في البريطانية المعيارية.",
      },
      quiz: {
        promptAr: "أي مقوٍّ بريطاني يعني 'نوعاً ما' قبل صفة غير مرغوبة غالباً؟",
        correct: "rather",
        distractors: ["none", "few", "enoughly"],
        explanationAr: "rather شائعة جداً في البريطانية لتلطيف الصفات خاصة السلبية أو المفاجئة (rather cold/expensive).",
      },
    },
    aspectPastHabits: {
      summaryAr: "التعبير البريطاني عن الماضي القريب بـ have just + V3 مع عدم جواز استبداله بالماضي البسيط غالباً، وعادات الماضي.",
      formulas: [
        { labelAr: "الخبر الآني (UK)", pattern: "Subject + have/has just + V3 (Already/Yet مع التام إلزامياً)" },
        { labelAr: "عادة منتهية", pattern: "used to + V1 | didn't use to + V1" },
        { labelAr: "المستمر العاطفي", pattern: "would + V1 (ذكريات متكررة دافئة)" },
      ],
      examples: [
        { target: "Have you posted that parcel yet?", phonetic: "/hæv juː ˈpəʊstɪd ðæt ˈpɑːsl jɛt/", ar: "هل أرسلت ذلك الطرد بالبريد بعد؟" },
        { target: "We've just put the kettle on.", phonetic: "/wiːv dʒʌst pʊt ðə ˈkɛtl ɒn/", ar: "لقد وضعنا الغلاية للتو." },
        { target: "Did you use to cycle to school?", phonetic: "/dɪd juː juːz tə ˈsaɪkl/", ar: "هل كنت معتاداً على ركوب الدراجة للمدرسة؟" },
      ],
      wrong: {
        wrong: "Did you finish your tea yet? (في البريطانية المعيارية)",
        right: "Have you finished your tea yet?",
        whyAr: "في البريطانية القياسية تستدعي yet و just و already زمن المضارع التام حصراً.",
      },
      quiz: {
        promptAr: "اختر الصيغة البريطانية القياسية مع yet:",
        correct: "I haven't checked my post yet.",
        distractors: ["I didn't check my post yet.", "I don't checked my post yet.", "I'm not check my post yet."],
        explanationAr: "تلتزم البريطانية بالمضارع التام (haven't + V3) مع yet.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "مطابقة أسماء الجموع والمؤسسات في البريطانية (government / team / BBC are or is) والمحددات الدقيقة.",
      formulas: [
        { labelAr: "أسماء الجمعية (UK)", pattern: "The committee have agreed... (أفراد المجموعة) / has agreed (كهئية)" },
        { labelAr: "القلة والإثبات", pattern: "plenty of · a great deal of · scarcely any · hardly ever" },
        { labelAr: "الاستفهام عن الكمية", pattern: "Have you got much luggage? · Very few trains run on Sunday." },
      ],
      examples: [
        { target: "Manchester United are playing at home tonight.", phonetic: "/ɑː ˈpleɪɪŋ ət həʊm/", ar: "يلعب فريق مانشستر يونايتد على أرضه الليلة." },
        { target: "The staff have kindly arranged everything.", phonetic: "/ðə stɑːf hæv əˈreɪndʒd/", ar: "رتب طاقم العمل كل شيء بلطف." },
        { target: "There is scarcely any milk left for the tea.", phonetic: "/ˈskeəsli ˈɛni mɪlk/", ar: "بالكاد بقي أي حليب للشاي." },
      ],
      wrong: {
        wrong: "England has lost their opening match. (خلط مفرد بجمع في نفس الجملة)",
        right: "England have lost their opening match.",
        whyAr: "عند الإشارة لأعضاء الفريق البريطاني بـ their يجب أن يتبعهم الفعل جمعاً (have).",
      },
      quiz: {
        promptAr: "أي استخدام يميّز الإنجليزية البريطانية لأسماء الفرق والمؤسسات؟",
        correct: "يجوز معاملة اسم الفريق أو الطاقم بالجمع (are / have) باعتبار أفراده",
        distractors: ["يُمنع جمعها إطلاقاً في أي سياق", "تأخذ ضمير he دائماً", "تُلغى أفعال المساعدة معها"],
        explanationAr: "في البريطانية تُعامل أسماء مثل team و government و police و staff غالباً معاملة الجمع.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "التلازمات الفعلية والجرية في البريطانية مثل do + the washing-up و have a bath و cater for و protest against.",
      formulas: [
        { labelAr: "أفعال مع حروف محددة", pattern: "cater for (يلبي حاجة) · protest against · fill in a form (UK)" },
        { labelAr: "have مقابل take", pattern: "have a bath / a shower / a rest / a look (تفضيل بريطاني)" },
        { labelAr: "العنونة والانتساب", pattern: "named after · at Oxford University · in the High Street" },
      ],
      examples: [
        { target: "Please fill in this application form in block capitals.", phonetic: "/fɪl ɪn ðɪs fɔːm/", ar: "رجاءً املأ استمارة الطلب هذه بأحرف كبيرة." },
        { target: "The cafe caters for both vegan and gluten-free diets.", phonetic: "/ˈkeɪtəz fɔː/", ar: "يلبي المقهى الحميتين النباتية والخالية من الغلوتين." },
        { target: "Let's have a quick rest before heading out.", phonetic: "/hæv ə kwɪk rɛst/", ar: "لنأخذ استراحة سريعة قبل الخروج." },
      ],
      wrong: {
        wrong: "Please fill out this form on the queue.",
        right: "Please fill in this form in the queue.",
        whyAr: "تفضّل البريطانية fill in (بدل fill out) و in a queue (وليس on line).",
      },
      quiz: {
        promptAr: "ما التعبير البريطاني الشائع لملء استمارة والوقوف في الصف؟",
        correct: "fill in a form · stand in a queue",
        distractors: ["fill under a form · stand on queue", "fill over a form · wait at queue", "put in form · stay by queue"],
        explanationAr: "في البريطانية: fill in a form، والوقوف في الطابور هو in a queue.",
      },
    },
    adverbialClauses: {
      summaryAr: "الربط الفصيح في البريطانية: whilst و albeit و so as not to و notwithstanding و even if.",
      formulas: [
        { labelAr: "الاستدراك المقتضب", pattern: "albeit + adj / adv / prepositional phrase (مع أن / ولو)" },
        { labelAr: "التزامن الفصيح", pattern: "whilst (= while في النثر البريطاني)" },
        { labelAr: "منع الغاية السلبية", pattern: "so as not to + V1 / lest + S + should + V1" },
      ],
      examples: [
        { target: "The climb was rewarding, albeit rather exhausting.", phonetic: "/ɔːlˈbiːɪt ˈrɑːðər ɪɡˈzɔːstɪŋ/", ar: "كان التسلق مجزياً، ولو أنه متعب نوعاً ما." },
        { target: "Whilst we appreciate your effort, the deadline remains firm.", phonetic: "/waɪlst wiː əˈpriːʃieɪt/", ar: "بينما نقدر جهدك، يبقى الموعد النهائي ثابتاً." },
        { target: "He lowered his voice so as not to wake the baby.", phonetic: "/səʊ æz nɒt tuː weɪk/", ar: "خفض صوته كي لا يوقظ الطفل." },
      ],
      wrong: {
        wrong: "Albeit he was tired, he continued working.",
        right: "Albeit tired, he continued working. / Although he was tired...",
        whyAr: "تُتبع albeit عادةً بصفة أو ظرف أو شبه جملة دون جملة فعلية كاملة.",
      },
      quiz: {
        promptAr: "ما الكلمة التي تأتي بمعنى 'ولو / على الرغم من' وتليها صفة مباشرة في البريطانية؟",
        correct: "albeit",
        distractors: ["so as to", "until", "whether"],
        explanationAr: "albeit تعادل although + it be، مثل: useful, albeit brief.",
      },
    },
    wishesConditionals: {
      summaryAr: "بدائل الشرط في البريطانية: Should you need, Were he to, Had they known, وإلزامية should بعد أفعال الاقتراح.",
      formulas: [
        { labelAr: "شرط بريطاني مهذب", pattern: "Should you require assistance, do let us know." },
        { labelAr: "الإلزام بـ should", pattern: "suggest / insist / recommend + that + S + should + V1" },
        { labelAr: "فرضية افتراضية", pattern: "Suppose / Supposing he asked, what would you reply?" },
      ],
      examples: [
        { target: "Should you have any queries, please contact reception.", phonetic: "/ʃʊd juː hæv ˈɛni ˈkwɪəriz/", ar: "إذا كانت لديكم أي استفسارات، يُرجى التواصل مع الاستقبال." },
        { target: "The committee suggested that the meeting should be postponed.", phonetic: "/səˈdʒɛstɪd ðæt ... ʃʊd biː/", ar: "اقترحت اللجنة أن يُؤجَّل الاجتماع." },
        { target: "It's high time you booked your train tickets.", phonetic: "/ɪts haɪ taɪm juː bʊkt/", ar: "لقد آن الأوان منذ مدة أن تحجز تذاكر قطارك." },
      ],
      wrong: {
        wrong: "It's high time we go home.",
        right: "It's high time we went home.",
        whyAr: "يُتبع تركيب It's (high/about) time بصيغة الماضي الافتراضي (went) لا المضارع (go).",
      },
      quiz: {
        promptAr: "أكمل الجملة: It's about time the council ___ that road.",
        correct: "repaired",
        distractors: ["repairs", "will repair", "is repairing"],
        explanationAr: "يتطلب تعبير It's about time فعلاً بصيغة الماضي الافتراضي للدلالة على الاستعجال في الحاضر.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "الاستعمال البريطاني المتقدم لـ do-support التأكيدي، و dare / need كأفعال مساعدة، و try + and + V1.",
      formulas: [
        { labelAr: "عدم الحاجة في الماضي", pattern: "needn't have + V3 (فعلتَه دون داعٍ) vs didn't need to (لم تفعله أصلاً)" },
        { labelAr: "التشجيع والتأكيد", pattern: "Do sit down! · Do have another biscuit!" },
        { labelAr: "العطف الشفهي البريطاني", pattern: "try and finish (بجانب try to finish) · come and see" },
      ],
      examples: [
        { target: "You needn't have brought a gift, though it is lovely!", phonetic: "/juː ˈniːdnt həv brɔːt/", ar: "لم يكن ثمة داعٍ لأن تحضر هدية (مع أنك أحضرتها)!" },
        { target: "Do help yourself to a scone and jam.", phonetic: "/duː hɛlp jɔːˈsɛlf/", ar: "تفضّل بأخذ كعكة سكون ومربى (ترحيب حار)." },
        { target: "Dare he mention that proposal to the chair?", phonetic: "/dɛə hiː ˈmɛnʃn/", ar: "هل يجرؤ على ذكر ذلك الاقتراح للرئيس؟" },
      ],
      wrong: {
        wrong: "You didn't need have rushed; the train was delayed.",
        right: "You needn't have rushed; the train was delayed.",
        whyAr: "المعنى هنا أنه تسرع بالفعل دون حاجة، فالصحيح هو needn't have + V3.",
      },
      quiz: {
        promptAr: "ما الفرق بين needn't have bought و didn't need to buy?",
        correct: "الأولى تعني أنه اشترى فعلاً لكن بلا داعٍ، والثانية غالباً أنه لم يشترِ لعدم الحاجة",
        distractors: ["كلاهما يدل على المستقبل", "الأولى للأمر والثانية للنفي", "لا فرق بينهما نهائياً"],
        explanationAr: "needn't have + V3 تعبر عن فعل تم بالفعل اتضح لاحقاً عدم ضرورته.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "معايير الإملاء والاشتقاق البريطانية: -ise/-isation، -our، -re، ومضاعفة L قبل اللاحقة.",
      formulas: [
        { labelAr: "أفعال -ise و -yse", pattern: "organise · realise · recognise · analyse · paralyse" },
        { labelAr: "أسماء -our و -re", pattern: "colour / colouration · centre / central · theatre / theatrical" },
        { labelAr: "مضاعفة L (UK)", pattern: "travel → travelled / traveller · cancel → cancelled" },
      ],
      examples: [
        { target: "We must finalise the programme and analyse the feedback.", phonetic: "/ˈfaɪnəlaɪz ðə ˈprəʊɡræm/", ar: "علينا وضع الصيغة النهائية للبرنامج وتحليل الملاحظات." },
        { target: "Her flight to Edinburgh was unexpectedly cancelled.", phonetic: "/ˈkænsld/", ar: "أُلغيت رحلتها إلى إدنبرة بشكل غير متوقع." },
        { target: "The town centre showcases Victorian architecture.", phonetic: "/taʊn ˈsɛntə/", ar: "يعرض وسط المدينة العمارة الفيكتورية." },
      ],
      wrong: {
        wrong: "He traveled to London and organized a neighborly meet.",
        right: "He travelled to London and organised a neighbourly meet.",
        whyAr: "في التهجئة البريطانية المتماسكة تُضاعف L في travelled وتُكتب -ise و -our.",
      },
      quiz: {
        promptAr: "أي خيار يلتزم بالتهجئة البريطانية القياسية 100%؟",
        correct: "cancelled · colour · organise · centre",
        distractors: ["canceled · color · organize · center", "cancelled · color · organise · center", "canceled · colour · organize · centre"],
        explanationAr: "التهجئة البريطانية الموحدة تستخدم ll و our و -ise و -re.",
      },
    },
    punctuationMechanics: {
      summaryAr: "ضوابط الترقيم البريطانية: علامات الاقتباس المفردة '…'، وضع علامات الوقف خارج الاقتباس المنطقي، والألقاب بلا نقطة.",
      formulas: [
        { labelAr: "الاختصارات بدون نقطة (UK)", pattern: "Mr / Mrs / Dr / St (تنتهي بنفس الحرف الأخير بلا نقطة)" },
        { labelAr: "الاقتباس المنطقي", pattern: "Did she say 'hello'? · He called it 'vital'." },
        { labelAr: "التاريخ البريطاني", pattern: "14 July 2026 (اليوم قبل الشهر بلا فاصلة)" },
      ],
      examples: [
        { target: "Dr Patel called the initiative 'genuinely promising'.", phonetic: "/ˈdɒktə pəˈtɛl/", ar: "وصف الدكتور باتيل المبادرة بأنها 'واعدة حقاً'." },
        { target: "Please note the date: 9 November 2026.", phonetic: "/naɪnθ əv nəʊˈvɛmbə/", ar: "يرجى ملاحظة التاريخ: 9 نوفمبر 2026." },
        { target: "Mr Brown asked, 'Shall we begin now?'", phonetic: "/ˈmɪstə braʊn/", ar: "سأل السيد براون: 'هل نبدأ الآن؟'" },
      ],
      wrong: {
        wrong: "The committee met on July 9th, 2026 at Dr.'s office.",
        right: "The committee met on 9 July 2026 at Dr Lee's office.",
        whyAr: "الأسلوب البريطاني الرسمي يضع اليوم قبل الشهر بلا فاصلة ويكتب Dr بلا نقطة.",
      },
      quiz: {
        promptAr: "أين توضع النقطة عادة عند اقتباس كلمة مفردة نهاية الجملة في الطباعة البريطانية القياسية؟",
        correct: "خارج علامتي الاقتباس المفردتين (… 'word'.)",
        distractors: ["تُلغى النقطة تماماً", "نستعمل ثلاث نقاط دائماً", "تُوضع قبل الكلمة المقتبسة"],
        explanationAr: "تعتمد البريطانية (Logical Punctuation) وضع النقطة خارج الاقتباس إذا لم تكن جزءاً من النص المقتبس.",
      },
    },
  },
  {
    lang: "fr",
    nameAr: "الفرنسية",
    pronounMatrix: {
      summaryAr: "جدول الضمائر الفرنسية الكامل: الفاعل، التوكيد (Toniques)، الانعكاسية، والإشارة والنكرة.",
      formulas: [
        { labelAr: "الفاعل والتوكيد (Toniques)", pattern: "je/moi · tu/toi · il/lui · elle/elle · nous/nous · vous/vous · ils/eux · elles/elles" },
        { labelAr: "ضمائر الانعكاس", pattern: "me · te · se · nous · vous · se" },
        { labelAr: "المفرد/الجمع للملكية", pattern: "le mien / la mienne · les miens / les miennes" },
        { labelAr: "النكرة الأساسية", pattern: "quelqu'un / personne · quelque chose / rien · tout le monde" },
      ],
      table: {
        headers: ["فاعل", "توكيد (بعد حرف جر)", "انعكاس", "ضمير ملكية (مذكر)"],
        rows: [
          ["je", "moi", "me", "le mien"],
          ["tu", "toi", "te", "le tien"],
          ["il / elle", "lui / elle", "se", "le sien"],
          ["ils / elles", "eux / elles", "se", "le leur"],
        ],
      },
      examples: [
        { target: "Ce livre est le mien ; le tien est sur la table.", phonetic: "/sə livʁ ɛ lə mjɛ̃/", ar: "هذا الكتاب لي؛ وكتابك على الطاولة." },
        { target: "Viens avec moi et parle-lui directement.", phonetic: "/vjɛ̃ avɛk mwa/", ar: "تعال معي وتحدث إليه مباشرة." },
        { target: "Personne n'a rien entendu hier soir.", phonetic: "/pɛʁsɔn na ʁjɛ̃ ɑ̃tɑ̃dy/", ar: "لم يسمع أحد أي شيء مساء أمس." },
      ],
      wrong: {
        wrong: "Je viens avec tu. / C'est pour il.",
        right: "Je viens avec toi. / C'est pour lui.",
        whyAr: "بعد حروف الجر (avec, pour, chez, sans) نستعمل دائماً الضمائر التوكيدية: moi, toi, lui, elle, nous, vous, eux.",
      },
      quiz: {
        promptAr: "اختر الضمير التوكيدي الصحيح بعد حرف الجر: Ils partent chez ___.",
        correct: "eux",
        distractors: ["ils", "les", "leur"],
        explanationAr: "مقابل ils بعد حرف الجر هو الضمير التوكيدي eux.",
      },
    },
    questionMatrix: {
      summaryAr: "الأساليب الثلاثة للسؤال في الفرنسية، وأداة الاستفهام المسبوقة بحرف جر، و Qu'est-ce qui vs Qu'est-ce que.",
      formulas: [
        { labelAr: "سؤال الفاعل غير العاقل", pattern: "Qu'est-ce qui + Verbe? (ما الذي...) vs Qu'est-ce que + S + V (ماذا...)" },
        { labelAr: "القلب مع تي الغائب", pattern: "Parle-t-il ? (إضافة -t- لمنع التقاء الصائتين)" },
        { labelAr: "مع حرف الجر", pattern: "Avec qui ? · De quoi ? · À quel point ? · Combien de + nom ?" },
      ],
      examples: [
        { target: "Qu'est-ce qui s'est passé ce matin ?", phonetic: "/kɛs ki sɛ pase/", ar: "ما الذي حدث هذا الصباح؟" },
        { target: "À quelle heure arrive-t-elle à Paris ?", phonetic: "/a kɛl œʁ aʁiv tɛl/", ar: "في أي ساعة تصل هي إلى باريس؟" },
        { target: "De quoi avez-vous besoin pour le projet ?", phonetic: "/də kwa ave vu bəzwɛ̃/", ar: "إلى ماذا تحتاجون من أجل المشروع؟" },
      ],
      wrong: {
        wrong: "Quoi tu fais maintenant ?",
        right: "Que fais-tu maintenant ? / Qu'est-ce que tu fais ?",
        whyAr: "تأتي quoi في نهاية الجملة أو بعد حرف جر، ولا تبدأ السؤال الرسمي بمفردها قبل الفاعل.",
      },
      quiz: {
        promptAr: "اختر الصياغة السليمة عند قلب الفاعل مع الفعل يتنهي بحرف علة (il a):",
        correct: "A-t-il terminé ?",
        distractors: ["A-il terminé ?", "Est-t-il terminé ?", "A-y-il terminé ?"],
        explanationAr: "بين صائت الفعل a والضمير il نضيف حرف الوصل -t- لتفادي الثقل الصوتي.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "حروف الجر للبلدان والمدن (en / au / aux / à / de) ومدة الزمن (depuis / pendant / pour / dans / il y a).",
      formulas: [
        { labelAr: "البلدان والوجهات", pattern: "en + مؤنث/صائت (en France) · au + مذكر (au Maroc) · aux + جمع (aux États-Unis) · à + مدينة" },
        { labelAr: "الوقت والمدة", pattern: "depuis (منذ ولا يزال) · pendant (خلال ماضٍ) · il y a (مضت) · dans (بعد + مستقبل)" },
        { labelAr: "المكان والأشخاص", pattern: "chez + شخص (chez le médecin) vs à + مكان (à l'hôpital)" },
      ],
      examples: [
        { target: "Elle habite au Canada depuis trois ans.", phonetic: "/ɛl abit o kanada dəpɥi tʁwazɑ̃/", ar: "تعيش في كندا منذ ثلاث سنوات (وما زالت)." },
        { target: "Nous partons en Espagne dans deux semaines.", phonetic: "/nu paʁtɔ̃ ɑ̃n‿ɛspaɲ/", ar: "نسافر إلى إسبانيا بعد أسبوعين." },
        { target: "Je vais chez le dentiste demain matin.", phonetic: "/ʒə vɛ ʃe lə dɑ̃tist/", ar: "سأذهب إلى عيادة طبيب الأسنان غداً صباحاً." },
      ],
      wrong: {
        wrong: "Je suis allé à le Japon et j'ai resté depuis une semaine.",
        right: "Je suis allé au Japon et je suis resté pendant une semaine.",
        whyAr: "à + le تدغم وجوباً إلى au، وللمدة المنتهية في الماضي نستخدم pendant لا depuis.",
      },
      quiz: {
        promptAr: "أي حرف جر يسبق بلداً مذكراً يبدأ بساكن مثل Brésil؟",
        correct: "au Brésil",
        distractors: ["en Brésil", "à Brésil", "aux Brésil"],
        explanationAr: "البلدان المذكرة المفردة المبدوءة بساكن تأخذ au (إدغام à + le).",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "موقع الصفة في الفرنسية (قاعدة BAGS)، وتكوين الظرف بإضافة -ment، والفارق بين bon و bien و mauvais و mal.",
      formulas: [
        { labelAr: "الصفات قبل الاسم (BAGS)", pattern: "Beauty, Age, Goodness, Size: un beau grand jardin (الباقي بعد الاسم)" },
        { labelAr: "صفات شاذة أمام صائت", pattern: "beau → bel · nouveau → nouvel · vieux → vieil (مذكر مفرد قبل صائت)" },
        { labelAr: "اشتقاق الظرف", pattern: "مؤنث الصفة + -ment (lent → lente → lentement) | -ant → -amment" },
      ],
      examples: [
        { target: "C'est un bel appartement dans un vieux quartier.", phonetic: "/sɛt‿œ̃ bɛl‿apaʁtəmɑ̃/", ar: "إنها شقة جميلة في حيّ قديم." },
        { target: "Elle parle français couramment et très bien.", phonetic: "/ɛl paʁl fʁɑ̃sɛ kuʁamɑ̃/", ar: "تتحدث الفرنسية بطلاقة وبشكل ممتاز." },
        { target: "C'est une voiture rouge très rapide.", phonetic: "/yn vwatyʁ ʁuʒ tʁɛ ʁapid/", ar: "إنها سيارة حمراء سريعة جداً." },
      ],
      wrong: {
        wrong: "Il cuisine très bon et parle rapide.",
        right: "Il cuisine très bien et parle rapidement.",
        whyAr: "bon و rapide صفات؛ لوصف الفعل نستخدم الظرفين bien و rapidement.",
      },
      quiz: {
        promptAr: "ما صيغة الظرف المشتقة من الصفة fréquent (متكرر)؟",
        correct: "fréquemment",
        distractors: ["fréquentement", "fréquentment", "fréquamment"],
        explanationAr: "الصفات المنتهية بـ -ent تأخذ لاحقة الظرف -emment وتنطق /amɑ̃/.",
      },
    },
    aspectPastHabits: {
      summaryAr: "الماضي المركب مقابل الناقص في السياق المهني، مع روابط الزمن منذ/حتى/أثناء، وصيغة depuis que / il y a ... que.",
      formulas: [
        { labelAr: "منذ + استمرار بالماضي", pattern: "Il travaillait ici depuis cinq ans quand il a démissionné." },
        { labelAr: "عادة بالماضي", pattern: "Imparfait + autrefois / jadis / tous les étés" },
        { labelAr: "بداية المدة", pattern: "Il y a deux heures que j'attends. / Cela fait deux heures que..." },
      ],
      examples: [
        { target: "Autrefois, nous prenions le train chaque dimanche.", phonetic: "/otʁəfwa nu pʁənjɔ̃ lə tʁɛ̃/", ar: "قديماً، كنا نستقل القطار كل يوم أحد." },
        { target: "Cela fait trois mois qu'il apprend la musique.", phonetic: "/səla fɛ tʁwa mwa/", ar: "مضت ثلاثة أشهر وهو يتعلم الموسيقى." },
        { target: "Dès qu'elle est arrivée, la réunion a commencé.", phonetic: "/dɛ kɛl ɛt‿aʁive/", ar: "ما إن وصلت حتى بدأ الاجتماع." },
      ],
      wrong: {
        wrong: "Dès que j'ai fini mon travail hier, j'ai sorti.",
        right: "Dès que j'ai fini mon travail hier, je suis sorti.",
        whyAr: "الفعل sortir من أفعال الحركة الـ 14 (DR MRS VANDERTRAMP) فيأخذ المساعد être لا avoir.",
      },
      quiz: {
        promptAr: "أي تعبير يصف مدة مستمرة حتى لحظة الكلام مع زمن المضارع؟",
        correct: "Cela fait deux ans que j'habite ici.",
        distractors: ["Il y a deux ans j'habite ici.", "Dans deux ans j'habite ici.", "Pendant deux ans j'habite ici."],
        explanationAr: "Cela fait / Il y a ... que + الحاضر يدل على حدث بدأ في الماضي ومستمر الآن.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "أدوات التجزئة في النفي والمقدار (beaucoup de بدون أداة!)، والمحددات الكلية tout / toute / tous / toutes.",
      formulas: [
        { labelAr: "قاعدة de بعد الكمية", pattern: "beaucoup de / trop de / assez de / peu de + Nom (دائماً de بلا des/du)" },
        { labelAr: "تطابق كل (Tout)", pattern: "tout le monde (مفرد) · tous les jours (مذكر جمع) · toutes les nuits (مؤنث جمع)" },
        { labelAr: "الجمع بعد aucun/nul", pattern: "aucun problème / aucune idée (فعل مفرد + ne)" },
      ],
      examples: [
        { target: "Il y a beaucoup de monde dans la rue aujourd'hui.", phonetic: "/boku də mɔ̃d/", ar: "يوجد كثير من الناس في الشارع اليوم." },
        { target: "Toutes les fenêtres étaient ouvertes ce matin.", phonetic: "/tut le fənɛtʁ/", ar: "كانت جميع النوافذ مفتوحة هذا الصباح." },
        { target: "Je n'ai aucune question pour le moment.", phonetic: "/ʒə ne okyn kɛstjɔ̃/", ar: "ليس لدي أي سؤال في الوقت الحالي." },
      ],
      wrong: {
        wrong: "Nous avons acheté beaucoup des pommes.",
        right: "Nous avons acheté beaucoup de pommes.",
        whyAr: "ظروف الكمية (beaucoup, peu, trop, assez, combien) تتبعها دائماً de/d' مجردة بلا des أو du.",
      },
      quiz: {
        promptAr: "اختر الصيغة الصحيحة: Elle n'a pas ___ temps libre.",
        correct: "de",
        distractors: ["du", "des", "de la"],
        explanationAr: "في الجملة المنفية تتحول أدوات التجزئة والنكرة (du/de la/des) إلى de/d'.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "توزيع حروف الجر à مقابل de مع الأفعال والمصدر، وهو ما يحدد استخدام الضمير y أو en لاحقاً.",
      formulas: [
        { labelAr: "فعل + à + مصدر/اسم", pattern: "réussir à · penser à · s'intéresser à · commencer à · hésiter à" },
        { labelAr: "فعل + de + مصدر/اسم", pattern: "essayer de · décider de · oublier de · avoir besoin de · se souvenir de" },
        { labelAr: "تعدٍ مباشر بلا حرف", pattern: "chercher · attendre · écouter · regarder + objet direct" },
      ],
      examples: [
        { target: "Il a réussi à résoudre ce problème difficile.", phonetic: "/il a ʁeysi a ʁezudʁ/", ar: "نجح في حل هذه المشكلة الصعبة." },
        { target: "N'oublie pas de fermer la porte à clé.", phonetic: "/nubli pa də fɛʁme/", ar: "لا تنسَ أن تقفل الباب بالمفتاح." },
        { target: "J'attends le bus depuis dix minutes.", phonetic: "/ʒatɑ̃ lə bys/", ar: "أنتظر الحافلة منذ عشر دقائق (attendre بدون pour!)." },
      ],
      wrong: {
        wrong: "J'attends pour mon ami et j'écoute à la radio.",
        right: "J'attends mon ami et j'écoute la radio.",
        whyAr: "الفعلان attendre و écouter متعديان مباشرة في الفرنسية ولا يأخذان pour أو à.",
      },
      quiz: {
        promptAr: "أي حرف جر يأخذه الفعل se souvenir (يتذكر) قبل الاسم؟",
        correct: "de (se souvenir de)",
        distractors: ["à", "pour", "dans"],
        explanationAr: "نقول se souvenir de quelque chose (ويتبدل بـ en)، بينما rappeler يتعدى مباشرة.",
      },
    },
    adverbialClauses: {
      summaryAr: "الربط بين Indicatif و Subjonctif في الجمل السببية والغائية والاستدراكية الفرنسية.",
      formulas: [
        { labelAr: "الغاية + Subjonctif", pattern: "pour que / afin que + Subjonctif · pour / afin de + Infinitif (نفس الفاعل)" },
        { labelAr: "الاستدراك + Subj / Nom", pattern: "bien que / quoique + Subjonctif · malgré + Nom (بلا de!)" },
        { labelAr: "النتيجة + Indicatif", pattern: "tellement... que · si bien que · c'est pourquoi + Indicatif" },
      ],
      examples: [
        { target: "Bien qu'il soit tard, nous continuons la lecture.", phonetic: "/bjɛ̃ kil swa taʁ/", ar: "على الرغم من تأخر الوقت، نواصل القراءة." },
        { target: "Je t'explique lentement pour que tu comprennes bien.", phonetic: "/puʁ kə ty kɔ̃pʁɛn/", ar: "أشرح لك ببطء لكي تفهم جيداً." },
        { target: "Malgré le bruit, il a dormi toute la nuit.", phonetic: "/malɡʁe lə bʁɥi/", ar: "رغم الضوضاء، نام طوال الليل." },
      ],
      wrong: {
        wrong: "Malgré de la pluie, ils sont sortis. / Pour que je comprends.",
        right: "Malgré la pluie, ils sont sortis. / Pour que je comprenne.",
        whyAr: "malgré لا تتبعها de أبداً، و pour que تستوجب Subjonctif إلزامياً.",
      },
      quiz: {
        promptAr: "اختر الصيغة الصحيحة بعد Bien que: Bien qu'il ___ fatigué...",
        correct: "soit",
        distractors: ["est", "était", "sera"],
        explanationAr: "الرابط الاستدراكي bien que يتبعه دائماً Subjonctif: soit من être.",
      },
    },
    wishesConditionals: {
      summaryAr: "أدوات الشرط المتقدمة (à condition que, à moins que, au cas où) وصيغ الندم التام.",
      formulas: [
        { labelAr: "شروط تتطلب Subjonctif", pattern: "à condition que · pourvu que · à moins que (+ ne explétif)" },
        { labelAr: "شرط احترازي + Conditionnel", pattern: "au cas où + Conditionnel présent (تحسباً لاحتمال)" },
        { labelAr: "الندم بالماضي", pattern: "J'aurais dû / pu / voulu + Infinitif (كان يجدر بي)" },
      ],
      examples: [
        { target: "Prends un manteau au cas où il ferait froid.", phonetic: "/o kaz‿u il fəʁɛ fʁwa/", ar: "خذ معطفاً تحسباً لأن يبرد الجو." },
        { target: "Nous réussirons à condition que chacun participe.", phonetic: "/a kɔ̃disjɔ̃ kə/", ar: "سننجح شريطة أن يشارك كل فرد." },
        { target: "J'aurais dû vérifier l'adresse avant de partir.", phonetic: "/ʒoʁɛ dy veʁifje/", ar: "كان ينبغي لي أن أتحقق من العنوان قبل المغادرة." },
      ],
      wrong: {
        wrong: "Au cas où il pleut, reste ici.",
        right: "Au cas où il pleuvrait, reste ici.",
        whyAr: "أداة الاحتراز au cas où تتطلب في الفرنسية القياسية صيغة Conditionnel (pleuvrait).",
      },
      quiz: {
        promptAr: "أي صيغة فعلية تلي الرابط الشرطي à condition que?",
        correct: "Le subjonctif",
        distractors: ["Le futur simple", "L'impératif", "Le passé simple"],
        explanationAr: "à condition que و pourvu que و à moins que كلها تجرّ الفعل إلى صيغة Subjonctif.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "الاختزال بالمصدر الماضي، تقديم الفاعل أو الجار والمجرور، وحالات الازدواج المعنوي لبعض الأفعال.",
      formulas: [
        { labelAr: "تغيّر المعنى بـ à / de", pattern: "décider de (يقرر فعل شيء) vs décider à (يقنع أحداً بـ)" },
        { labelAr: "المصدر الماضي", pattern: "Après avoir parlé, elle s'est assise. (بعدما تكلمت)" },
        { labelAr: "التعاقب بـ avant de / sans", pattern: "avant de + Infinitif (نفس الفاعل) | avant que + ne + Subj" },
      ],
      examples: [
        { target: "Après avoir relu son texte, il l'a envoyé.", phonetic: "/apʁɛz‿avwaʁ ʁəly/", ar: "بعد أن أعاد قراءة نصه، أرسله." },
        { target: "Elle est partie sans dire un seul mot.", phonetic: "/sɑ̃ diʁ œ̃ sœl mo/", ar: "غادرت دون أن تنطق بكلمة واحدة." },
        { target: "Il a failli manquer le dernier métro.", phonetic: "/il a faji mɑ̃ke/", ar: "كاد يفوته المترو الأخير." },
      ],
      wrong: {
        wrong: "Après lire le livre, je te le rendrai.",
        right: "Après avoir lu le livre, je te le rendrai.",
        whyAr: "حرف الجر après في الفرنسية لا يتبعه مصدر حاضر، بل يتبعه دائماً المصدر الماضي (avoir/être + participe passé).",
      },
      quiz: {
        promptAr: "أكمل الجملة بصيغة المصدر السليمة: Après ___ ses études, elle a voyagé.",
        correct: "avoir terminé",
        distractors: ["terminer", "terminant", "terminé"],
        explanationAr: "بعد après لا نستعمل المصدر البسيط إطلاقاً بل المصدر الماضي (avoir terminé).",
      },
    },
    wordFormationMorphology: {
      summaryAr: "آليات الاشتقاق الفرنسي من اللاتينية واليونانية: السوابق الدلالية واللواحق التي تنبئ بجنس الاسم المذكر أو المؤنث.",
      formulas: [
        { labelAr: "لواحق مؤنثة قياسية", pattern: "-tion / -sion / -té / -ure / -ance / -ence / -erie (مؤنث غالباً)" },
        { labelAr: "لواحق مذكرة قياسية", pattern: "-age / -ment / -isme / -oir / -eau (مذكر غالباً باستثناءات قليلة)" },
        { labelAr: "سوابق الأفعال", pattern: "re- (إعادة) · dé-/dés- (عكس) · sur- (إفراط) · sous- (نقص)" },
      ],
      examples: [
        { target: "La réorganisation du système demande une patience infinie.", phonetic: "/la ʁeɔʁɡanizasjɔ̃/", ar: "تتطلب إعادة تنظيم النظام صبراً لا متناهياً." },
        { target: "Le gouvernement encourage le développement durable.", phonetic: "/lə devlɔpmɑ̃/", ar: "تشجع الحكومة التنمية المستدامة." },
        { target: "Une surestimation des coûts a freiné le projet.", phonetic: "/syʁɛstimasjɔ̃/", ar: "أبطأت المبالغة في تقدير التكاليف المشروع." },
      ],
      wrong: {
        wrong: "Un organisation efficace · Une gouvernement fort",
        right: "Une organisation efficace · Un gouvernement fort",
        whyAr: "اللاحقة -tion تجعل الاسم مؤنثاً دائماً (une)، بينما -ment تجعل الاسم مذكراً (un).",
      },
      quiz: {
        promptAr: "ما جنس الأسماء المنتهية باللاحقة -ment في الفرنسية مثل le bâtiment؟",
        correct: "مذكر (Masculin)",
        distractors: ["مؤنث دائماً", "جمع فقط", "حيادي بلا أداة"],
        explanationAr: "الأسماء المنتهية بـ -ment مذكرة قياساً في الفرنسية (مثل le gouvernement, le moment).",
      },
    },
    punctuationMechanics: {
      summaryAr: "قواعد الطباعة والترقيم الفرنسية: المسافة قبل العلامات المزدوجة ( ; : ! ? )، والأقواس الفرنسية « … »، والتهجئة الكبيرة.",
      formulas: [
        { labelAr: "المسافة قبل المزدوجة", pattern: "Mot ; mot · Quoi ? · Super ! · Voici : (مسافة غير منقسمة قبل العلامة)" },
        { labelAr: "الشرطة والاقتباس", pattern: "« Bonjour ! » dit-elle. (علامتا الاقتباس الفرنسية المزدوجة)" },
        { labelAr: "عدم تفخيم الأيام واللغات", pattern: "le lundi · le français (أيام الأسبوع واللغات تبدأ بحرف صغير!)" },
      ],
      examples: [
        { target: "Je parle français et anglais ; j'apprends l'arabe aussi.", phonetic: "/ʒə paʁl fʁɑ̃sɛ/", ar: "أتحدث الفرنسية والإنجليزية؛ وأتعلم العربية أيضاً." },
        { target: "Le professeur a dit : « Relisez bien la consigne ! »", phonetic: "/ʁəlize bjɛ̃/", ar: "قال الأستاذ: «أعيدوا قراءة التعليمات جيداً!»" },
        { target: "Les Français célèbrent la fête nationale en juillet.", phonetic: "/ɑ̃ ʒɥijɛ/", ar: "يحتفل الفرنسيون بالعيد الوطني في يوليو." },
      ],
      wrong: {
        wrong: "Il apprend le Français et l'Espagnol chaque Lundi.",
        right: "Il apprend le français et l'espagnol chaque lundi.",
        whyAr: "في الفرنسية تكتب أسماء اللغات والأيام والشهور والجنسيات كصفات بأحرف صغيرة (minuscule)، وتفخّم الجنسية كاسم فقط (un Français).",
      },
      quiz: {
        promptAr: "متى يُكتب اسم الجنسية بحرف كبير (Majuscule) في الفرنسية؟",
        correct: "عندما يأتي اسماً لشخص (un Français) لا صفةً أو اسماً للغة",
        distractors: ["مع جميع أيام الأسبوع والشهور", "مع أسماء اللغات دائماً", "لا يكتب بحرف كبير إطلاقاً"],
        explanationAr: "نكتب je parle français (حرف صغير) ولكن C'est un Français (حرف كبير لاسم الجنسية).",
      },
    },
  },
  {
    lang: "es",
    nameAr: "الإسبانية",
    pronounMatrix: {
      summaryAr: "خريطة الضمائر الإسبانية الكاملة: الفاعل (مع ustedes/vosotros)، حروف الجر (conmigo/contigo)، والملكية والانعكاس.",
      formulas: [
        { labelAr: "بعد حرف الجر", pattern: "mí · ti · él/ella/usted · conmigo (معي) · contigo (معك)" },
        { labelAr: "المباشر وغير المباشر", pattern: "me / te / lo-la / nos / os / los-las | me / te / le(se) / nos" },
        { labelAr: "الملكية المتأخرة", pattern: "mío/a · tuyo/a · suyo/a · nuestro/a (El libro es mío)" },
      ],
      examples: [
        { target: "¿Quieres venir conmigo al cine esta noche?", phonetic: "/ˈkjeɾez βeˈniɾ konˈmiɣo/", ar: "هل تريد أن تأتي معي إلى السينما الليلة؟" },
        { target: "Ese bolso es tuyo, el mío está allí.", phonetic: "/ˈese ˈβolso es ˈtuʝo/", ar: "تلك الحقيبة لك، وحقيبتي هناك." },
        { target: "Se lo dije ayer por la tarde.", phonetic: "/se lo ˈðixe aˈʝeɾ/", ar: "قلتُ ذلك له/لها بعد ظهر أمس." },
      ],
      wrong: {
        wrong: "Ven con mí ahora mismo. / Le lo di ayer.",
        right: "Ven conmigo ahora mismo. / Se lo di ayer.",
        whyAr: "con + mí تُدمج وجوباً إلى conmigo، وعند اجتماع le مع lo يتحول le إلى se.",
      },
      quiz: {
        promptAr: "اختر الضمير المدمج الصحيح: معي / معك في الإسبانية هما:",
        correct: "conmigo / contigo",
        distractors: ["con mí / con ti", "con yo / con tú", "a mí / a ti"],
        explanationAr: "الصيغتان conmigo و contigo إلزاميتان بعد حرف الجر con.",
      },
    },
    questionMatrix: {
      summaryAr: "علامة الاستفهام المقلوبة (¿...؟)، والشدة الكتابية على أدوات السؤال (qué/quién/dónde)، والفرق بين qué و cuál.",
      formulas: [
        { labelAr: "الشدة الإملائية (Tilde)", pattern: "¿Qué? · ¿Quién? · ¿Dónde? · ¿Cuándo? · ¿Cómo? · ¿Por qué? · ¿Cuánto?" },
        { labelAr: "التمييز: Qué vs Cuál", pattern: "¿Qué es? (تعريف) · ¿Cuál prefieres? (اختيار من مجموعة)" },
        { labelAr: "السبب والجواب", pattern: "¿Por qué? (لماذا - منفصلة بمشددة) vs porque (لأن - متصلة)" },
      ],
      examples: [
        { target: "¿Cuál de estas camisas te gusta más?", phonetic: "/ˈkwal de ˈestas kaˈmisas/", ar: "أيّ من هذه القمصان يعجبك أكثر؟" },
        { target: "¿Por qué llegaste tarde? — Porque había tráfico.", phonetic: "/poɾ ˈke ʎeˈɣaste ˈtaɾðe/", ar: "لماذا وصلت متأخراً؟ — لأنه كان هناك زحام." },
        { target: "¿Adónde van ustedes este verano?", phonetic: "/aˈðonde βan usˈteðes/", ar: "إلى أين أنتم ذاهبون هذا الصيف؟" },
      ],
      wrong: {
        wrong: "Cual es tu número de teléfono? / Porqué vienes?",
        right: "¿Cuál es tu número de teléfono? / ¿Por qué vienes?",
        whyAr: "الإسبانية تلزم فتح السؤال بـ ¿ ووضع التيلدة على أداة الاستفهام (cuál, qué, por qué).",
      },
      quiz: {
        promptAr: "اختر السؤال الصحيح للاستفسار عن رقم الهاتف أو الاسم في الإسبانية:",
        correct: "¿Cuál es tu número de teléfono?",
        distractors: ["¿Qué es tu número de teléfono?", "¿Cómo número teléfono?", "¿Cuánto es tu número?"],
        explanationAr: "قبل الفعل ser للسؤال عن اختيار أو معلومة محددة (الاسم/الرقم/العنوان) نستخدم ¿Cuál es...؟ لا ¿Qué es؟.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "إتقان الفرق الحاسم بين por و para، وكذلك بين a و en و de و desde و hasta.",
      formulas: [
        { labelAr: "Para (الغاية والموعد)", pattern: "الهدف (para estudiar) · المستلم (para ti) · الوجهة · الموعد النهائي" },
        { labelAr: "Por (السبب والمعبر)", pattern: "السبب (por la lluvia) · التبادل (por 10 euros) · المدة · العبور" },
        { labelAr: "الزمن والمكان", pattern: "en (داخل/وسيلة نقل) · a (حركة نحو) · desde... hasta (من... حتى)" },
      ],
      examples: [
        { target: "Este regalo es para mi madre.", phonetic: "/ˈeste reˈɣalo es ˈpaɾa/", ar: "هذه الهدية لأمي (المستلم)." },
        { target: "Gracias por tu ayuda; pagué veinte euros por el libro.", phonetic: "/ˈɡɾaθjas poɾ tu aˈʝuða/", ar: "شكراً على مساعدتك؛ دفعت عشرين يورو مقابل الكتاب." },
        { target: "Caminamos por el parque hasta las seis.", phonetic: "/kamiˈnamos poɾ el ˈpaɾke/", ar: "مشينا عبر الحديقة حتى الساعة السادسة." },
      ],
      wrong: {
        wrong: "Gracias para venir y lo compré para cinco dólares.",
        right: "Gracias por venir y lo compré por cinco dólares.",
        whyAr: "الشكر على سبب والمقابل المالي يستوجبان دائماً حرف الجر por لا para.",
      },
      quiz: {
        promptAr: "اختر الحرف الصحيح للهدف من الدراسة: Estudio español ___ viajar.",
        correct: "para",
        distractors: ["por", "en", "desde"],
        explanationAr: "الغاية أو الهدف من الفعل تُعبر عنها دائماً بـ para + Infinitivo.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "حذف النهايات (Apócope) في الصفات قبل المفرد المذكر (buen, mal, gran, primer)، وتكوين الظرف بـ -mente.",
      formulas: [
        { labelAr: "الترخيم قبل الاسم (Apócope)", pattern: "bueno → buen · malo → mal · primero → primer · grande → gran (أمام مذكر/مؤنث)" },
        { labelAr: "الاختلاف الدلالي بالموقع", pattern: "un gran amigo (صديق عظيم) vs un amigo grande (كبير الحجم)" },
        { labelAr: "ظرف -mente", pattern: "مؤنث الصفة + -mente · إن تتابع ظرفان تضاف إلى الثاني فقط (clara y rápidamente)" },
      ],
      examples: [
        { target: "Hoy hace muy buen tiempo en Valencia.", phonetic: "/oj ˈaθe mwɪ βwen ˈtjempo/", ar: "الطقس جميل جداً اليوم في فالنسيا." },
        { target: "Es una gran oportunidad para aprender.", phonetic: "/es ˈuna ɣɾan opoɾtuniˈðað/", ar: "إنها فرصة عظيمة للتعلم." },
        { target: "Respondió tranquila y claramente.", phonetic: "/tɾaŋˈkila i ˈklaɾaˌmente/", ar: "أجاب بهدوء وبوضوح." },
      ],
      wrong: {
        wrong: "Él es un bueno amigo y vive cerca.",
        right: "Él es un buen amigo y vive cerca.",
        whyAr: "الصفة bueno قبل الاسم المفرد المذكر تُرخّم إلى buen وجوباً.",
      },
      quiz: {
        promptAr: "اختر الصيغة الصحيحة قبل كلمة día (يوم، مذكر): ¡___ día!",
        correct: "Buen",
        distractors: ["Bueno", "Buena", "Buenos"],
        explanationAr: "لأن día اسم مفرد مذكر وتسبقها الصفة مباشرة، تُختصر bueno إلى buen.",
      },
    },
    aspectPastHabits: {
      summaryAr: "الفرق بين soler + مصدر و Imperfecto للعادات الماضية، والروابط الزمنية desde hace و hace... que و llevar + gerundio.",
      formulas: [
        { labelAr: "اعتاد أن", pattern: "solía + Infinitivo (solíamos cenar juntos)" },
        { labelAr: "المدة المستمرة", pattern: "Llevo dos años estudiando español. (أدرس منذ عامين ولا أزال)" },
        { labelAr: "عدم استمرارية الحدث", pattern: "Hace tres días que llegué. (وصلت قبل 3 أيام)" },
      ],
      examples: [
        { target: "De niño, solía jugar en el patio todos los días.", phonetic: "/soˈlia xuˈɣaɾ/", ar: "في طفولتي، كنت أعتاد اللعب في الفناء كل يوم." },
        { target: "Llevo seis meses viviendo en Madrid.", phonetic: "/ˈʎeβo sejs ˈmeses biˈβjendo/", ar: "أعيش في مدريد منذ ستة أشهر." },
        { target: "Estudio español desde hace un año.", phonetic: "/ˈdezðe ˈaθe un ˈaɲo/", ar: "أدرس الإسبانية منذ عام واحد." },
      ],
      wrong: {
        wrong: "Llevo dos horas a esperar el autobús.",
        right: "Llevo dos horas esperando el autobús.",
        whyAr: "الفعل llevar للتعبير عن استمرار مدة نشاط ما يُتبع دائماً بـ gerundio (-ando / -iendo).",
      },
      quiz: {
        promptAr: "أي تركيب يعبر عن نشاط بدأ في الماضي وما زال مستمراً بفعالية؟",
        correct: "Llevo tres años trabajando aquí.",
        distractors: ["Trabajé tres años aquí hace poco.", "Solía trabajar tres años.", "Trabajaré hace tres años."],
        explanationAr: "llevar + المدة + gerundio صيغة إسبانية أصيلة لبيان استمرارية الحدث حتى الحاضر.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "محددات الكمية (muy vs mucho, demasiado, bastante) والأسماء المذكرة المنتهية بـ -a والجمع المبهم.",
      formulas: [
        { labelAr: "muy مقابل mucho", pattern: "muy + صفة/ظرف (muy bien) · mucho/a/os/as + اسم أو بعد الفعل" },
        { labelAr: "ألفاظ شاذة الجنس", pattern: "el agua (أداة مذكر لكن صفة مؤنثة: el agua fría!) · el problema · el mapa" },
        { labelAr: "التنكير والشمول", pattern: "alguno → algún · ninguno → ningún (أمام مفرد مذكر)" },
      ],
      examples: [
        { target: "El agua fresca está en la nevera.", phonetic: "/el ˈaɣwa ˈfɾeska/", ar: "الماء البارد في الثلاجة (agua مؤنث أخذ el للصوت فقط)." },
        { target: "No tengo ningún problema con ese horario.", phonetic: "/niŋˈɡum pɾoˈβlema/", ar: "ليست لدي أي مشكلة مع هذا الجدول." },
        { target: "Hace mucho frío, pero el café está muy caliente.", phonetic: "/ˈmutʃo ˈfɾio/", ar: "الجو بارد جداً، لكن القهوة ساخنة جداً." },
      ],
      wrong: {
        wrong: "El problema es seria y hace muy calor.",
        right: "El problema es serio y hace mucho calor.",
        whyAr: "كلمة problema و calor كلاهما مذكران؛ و calor اسم فيأخذ mucho لا muy.",
      },
      quiz: {
        promptAr: "اختر الأداة والصفة الصحيحتين لكلمة agua (ماء):",
        correct: "el agua fría",
        distractors: ["la agua fría", "el agua frío", "los agua frías"],
        explanationAr: "تأخذ agua المؤنثة أداة el في المفرد لمنع التقاء الألفين (la + a)، وتبقى صفتها مؤنثة (fría).",
      },
    },
    prepositionalVerbs: {
      summaryAr: "التلازمات الفعلية الإسبانية الإلزامية وحروف الجر المغيرة لمعنى الفعل (acordarse de, pensar en, quedar en/con).",
      formulas: [
        { labelAr: "تلازم فعلي ثابت", pattern: "pensar en (يفكر في) · depender de · consistir en · soñar con" },
        { labelAr: "الأفعال الضميرية + de", pattern: "acordarse de (يتذكر) · olvidarse de · enamorarse de · quejarse de" },
        { labelAr: "فعل التعود والشروع", pattern: "empezar a + inf · volver a + inf (يكرر) · dejar de + inf (يتوقف عن)" },
      ],
      examples: [
        { target: "Siempre pienso en mi familia cuando viajo.", phonetic: "/ˈpjẽso em mi faˈmilja/", ar: "أفكر دائماً في عائلتي عندما أسافر." },
        { target: "Anoche soñé con unas montañas verdes.", phonetic: "/soˈɲe kon/", ar: "الليلة الماضية حلمتُ بجبال خضراء." },
        { target: "Dejó de llover hace diez minutos.", phonetic: "/deˈxo ðe ʎoˈβeɾ/", ar: "توقف المطر عن الهطول قبل عشر دقائق." },
      ],
      wrong: {
        wrong: "Estoy pensando sobre ti y sueño de viajar.",
        right: "Estoy pensando en ti y sueño con viajar.",
        whyAr: "الفعل pensar يتلازم مع en (يفكر في)، والفعل soñar مع con.",
      },
      quiz: {
        promptAr: "أي تركيب يعني 'أقلع عن / توقف عن التدخين'؟",
        correct: "Dejó de fumar",
        distractors: ["Dejó a fumar", "Volvió a fumar", "Empezó de fumar"],
        explanationAr: "dejar de + infinitivo تعني التوقف عن ممارسة نشاط؛ بينما volver a تعني تكراره.",
      },
    },
    adverbialClauses: {
      summaryAr: "اختيار Indicativo أم Subjuntivo في الروابط الظرفية: cuando, hasta que, aunque, para que, sin que.",
      formulas: [
        { labelAr: "الروابط الزمنية (المستقبل)", pattern: "cuando / en cuanto / hasta que + Subjuntivo (حدث مستقبلي) | Indicativo (عادة/ماضٍ)" },
        { labelAr: "الاستدراك مع aunque", pattern: "aunque + Indicativo (حقيقة معروفة) | + Subjuntivo (افتراض/تحدٍ)" },
        { labelAr: "الغاية بدون استثناء", pattern: "para que / a fin de que / sin que + Subjuntivo دائماً" },
      ],
      examples: [
        { target: "Cuando llegues a casa, avísame por mensaje.", phonetic: "/ˈkwando ˈʎeɣes/", ar: "عندما تصل إلى المنزل (مستقبل)، أخبرني برسالة." },
        { target: "Aunque llueve ahora, saldremos a caminar.", phonetic: "/ˈauŋke ˈʎweβe/", ar: "رغم أنها تمطر الآن (حقيقة مؤكدة)، سنخرج للمشي." },
        { target: "Salió sin que nadie se diera cuenta.", phonetic: "/siŋ ke ˈnaðje se ˈðjeɾa/", ar: "خرج دون أن ينتبه أحد." },
      ],
      wrong: {
        wrong: "Cuando llegarás mañana, llámame.",
        right: "Cuando llegues mañana, llámame.",
        whyAr: "لا يُستخدم المستقبل البسيط أبداً بعد cuando أو hasta que للإشارة للمستقبل؛ بل نستخدم Presente de Subjuntivo.",
      },
      quiz: {
        promptAr: "أكمل الجملة للإشارة لحدث مستقبلي: Te esperaré hasta que ___.",
        correct: "vuelvas",
        distractors: ["volverás", "vuelves", "volviste"],
        explanationAr: "المستقبل بعد أدوات مثل cuando و hasta que و en cuanto يستوجب صيغة Subjuntivo (vuelvas).",
      },
    },
    wishesConditionals: {
      summaryAr: "صيغ التمني بـ Ojalá و Qué pena que، وأدوات الشرط المتطلبة للـ Subjuntivo مثل con tal de que و a menos que و como si.",
      formulas: [
        { labelAr: "أمنيات Ojalá", pattern: "Ojalá + Pres. Subj. (أمل ممكن) · + Imperf. Subj. (صعب/تخيلي) · + Pluscuamp. Subj. (ندم)" },
        { labelAr: "بدائل الشرط", pattern: "a menos que / siempre que / con tal de que + Subjuntivo" },
        { labelAr: "التشبيه الخيالي", pattern: "como si + Imperfecto de Subjuntivo (كأن...)" },
      ],
      examples: [
        { target: "Ojalá haga buen tiempo mañana.", phonetic: "/oxaˈla ˈaɣa/", ar: "ليت الطقس يكون جميلاً غداً." },
        { target: "Habla como si supiera toda la verdad.", phonetic: "/ˈkomo si suˈpjeɾa/", ar: "يتحدث وكأنه يعرف الحقيقة كاملة." },
        { target: "No saldremos a menos que pare la tormenta.", phonetic: "/a ˈmenos ke ˈpaɾe/", ar: "لن نخرج ما لم تتوقف العاصفة." },
      ],
      wrong: {
        wrong: "Actúa como si es el jefe.",
        right: "Actúa como si fuera el jefe.",
        whyAr: "التركيب como si (وكأنه) يتبعه دائماً الماضي الناقص في الـ Subjuntivo (fuera / tuviera / supiera).",
      },
      quiz: {
        promptAr: "أي صيغة فعلية تلي التشبيه الافتراضي como si؟",
        correct: "Imperfecto أو Pluscuamperfecto de Subjuntivo",
        distractors: ["Presente de Indicativo", "Futuro simple", "Imperativo"],
        explanationAr: "como si تدل دوماً على فرض غير واقعي فتستوجب ماضي الـ Subjuntivo.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "أفعال التحوّل والتغيّر (hacerse, volverse, ponerse, llegar a ser, convertirse en) والتراكيب السببية والخطابية.",
      formulas: [
        { labelAr: "مفاتيح التحوّل الخمسة", pattern: "ponerse (مزاج/حالة مؤقتة) · hacerse (مهنة/قناعة بجهد) · volverse (تغير دائم مفاجئ)" },
        { labelAr: "التحول الكبير", pattern: "convertirse en (تحول جذري) · llegar a ser (بعد مسيرة طويلة)" },
        { labelAr: "فعل الترجيع المتواصل", pattern: "seguir / continuar + gerundio (لا يزال يفعل)" },
      ],
      examples: [
        { target: "Se puso muy contento al recibir la noticia.", phonetic: "/se ˈpuso mwɪ konˈtento/", ar: "أصبح مسروراً جداً عند تلقي الخبر." },
        { target: "Con esfuerzo, llegó a ser una gran arquitecta.", phonetic: "/ʎeˈɣo a seɾ/", ar: "بفضل الجهد، أصبحت مهندسة معمارية عظيمة." },
        { target: "El pequeño taller se convirtió en una empresa global.", phonetic: "/se kombiɾˈtjo en/", ar: "تحوّلت الورشة الصغيرة إلى شركة عالمية." },
      ],
      wrong: {
        wrong: "Cuando oyó eso, se hizo rojo de vergüenza.",
        right: "Cuando oyó eso, se puso rojo de vergüenza.",
        whyAr: "التغيّرات العاطفية والجسدية المؤقتة (أحمر، سعيد، مريض، عصبي) تأخذ ponerse دائماً لا hacerse.",
      },
      quiz: {
        promptAr: "أي فعل تحول يناسب المشاعر والحالات المؤقتة مثل 'غضب' أو 'مرض'؟",
        correct: "ponerse (se puso nervioso)",
        distractors: ["hacerse", "convertirse en", "llegar a ser"],
        explanationAr: "ponerse + صفة يُستخدم للتغيرات العابرة في المزاج أو الصحة.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "لواحق التصغير والتكبير والتحبب الإسبانية (-ito/-ita, -ón/-ona, -azo) واشتقاق الأسماء والصفات القياسي.",
      formulas: [
        { labelAr: "التصغير الودي", pattern: "-ito / -ita / -cito (cafecito, momentito, abuelita)" },
        { labelAr: "التكبير والتعجب", pattern: "-ón / -ona · -azo / -aza (golazo, amigazo, cochazo)" },
        { labelAr: "التجميع والاشتقاق", pattern: "-ción / -dad / -miento / -eza (tristeza, rapidez, movimiento)" },
      ],
      examples: [
        { target: "Espérame un momentito, tomo un cafecito rápido.", phonetic: "/um momenˈtito/", ar: "انتظرني لحظة قصيرة، أتناول فنجان قهوة سريعاً." },
        { target: "¡Qué golazo marcó en el último minuto!", phonetic: "/ke ɣoˈlaθo/", ar: "يا له من هدف رائع سجّله في الدقيقة الأخيرة!" },
        { target: "Su amabilidad facilitó la convivencia.", phonetic: "/amaβiliˈðað/", ar: "سهّل لطفها التعايش المشترك." },
      ],
      wrong: {
        wrong: "Tomamos un cafeto y esperamos un momentón (بقصد التصغير).",
        right: "Tomamos un cafecito y esperamos un momentito.",
        whyAr: "-ito تصغّر وتلطّف، بينما -ón تفيد التضخيم.",
      },
      quiz: {
        promptAr: "ما الغرض من إضافة اللاحقة -ito في عبارة 'un ratito'؟",
        correct: "التصغير وتلطيف الطلب بمعنى 'وقت قصير جداً'",
        distractors: ["تحويل الكلمة لفعل ماضٍ", "المبالغة والتضخيم", "النفي القاطع"],
        explanationAr: "تمنح لواحق التصغير مثل -ito/-ita الكلام نبرة دافئة ومخففة في الإسبانية.",
      },
    },
    punctuationMechanics: {
      summaryAr: "ضوابط القلم الإسباني الكاملة: الفتح المزدوج ¿…؟ و ¡…!، قواعد النبر الإملائي (Agudas, Llanas, Esdrújulas)، وحذف تفخيم الأيام واللغات.",
      formulas: [
        { labelAr: "قواعد الشدة (Tilde)", pattern: "Aguda (تنتهي بـ n,s,صائت) · Llana (عكس ذلك) · Esdrújula (دائماً عليها شدة)" },
        { labelAr: "التفريق بالشدة (Diacrítica)", pattern: "tú (أنت) vs tu (ملكك) · él (هو) vs el (الـ) · sí (نعم) vs si (لو)" },
        { labelAr: "علامتا الفتح والإغلاق", pattern: "¿…? و ¡…! إلزاميتان قبل الجملة الاستفهامية والتعجبية وبدايتها" },
      ],
      examples: [
        { target: "¡Qué alegría verte el martes por la mañana!", phonetic: "/ke aleˈɣɾia/", ar: "يا لها من فرحة رؤيتك صباح الثلاثاء!" },
        { target: "Si tú quieres, sí podemos ir con él.", phonetic: "/si tu ˈkjeɾes si/", ar: "إن شئتَ أنت، نعم يمكننا الذهاب معه." },
        { target: "La música clásica exige técnica y práctica.", phonetic: "/la ˈmusika ˈklasika/", ar: "تتطلب الموسيقى الكلاسيكية تقنية وممارسة." },
      ],
      wrong: {
        wrong: "El Lunes hablo Español, si tu quieres.",
        right: "El lunes hablo español, si tú quieres.",
        whyAr: "أيام الأسبوع واللغات تبدأ بحرف صغير (lunes, español)، والضمير tú يأخذ شدة لتمييزه عن صفة الملكية tu.",
      },
      quiz: {
        promptAr: "ما الكلمة التي تأخذ شدة كتابية وجوباً لكونها Esdrújula (نبرها على المقطع الثالث من الآخر)؟",
        correct: "música",
        distractors: ["casa", "papel", "reloj"],
        explanationAr: "جميع الكلمات ذات النبر على المقطع الثالث من الآخر (Esdrújulas) مثل música و teléfono و médico تأخذ شدة كتابية بلا استثناء.",
      },
    },
  },
  {
    lang: "de",
    nameAr: "الألمانية",
    pronounMatrix: {
      summaryAr: "خريطة الضمائر الألمانية عبر الحالات الأربع (Nominativ, Akkusativ, Dativ, Genitiv)، و Indefinitpronomen (man, jemand, etwas).",
      formulas: [
        { labelAr: "الفاعل / المباشر / غير المباشر", pattern: "ich/mich/mir · du/dich/dir · er/ihn/ihm · sie/sie/ihr · wir/uns/uns" },
        { labelAr: "الضمير المحايد العام man", pattern: "man (فاعل) · einen (Akk) · einem (Dat) — وفعلها مفرد دائماً" },
        { labelAr: "الانعكاسية", pattern: "mich/mir · dich/dir · sich · uns · euch · sich" },
      ],
      table: {
        headers: ["Nominativ", "Akkusativ", "Dativ", "Possessivartikel"],
        rows: [
          ["ich / du", "mich / dich", "mir / dir", "mein / dein"],
          ["er / es", "ihn / es", "ihm / ihm", "sein / sein"],
          ["sie (هي) / sie (هم)", "sie / sie", "ihr / ihnen", "ihr / ihr"],
          ["Sie (حضرتك)", "Sie", "Ihnen", "Ihr"],
        ],
      },
      examples: [
        { target: "Können Sie mir bitte helfen? Ich verstehe ihn nicht.", phonetic: "/ˈkœnən ziː miːɐ̯ ˈbɪtə ˈhɛlfn̩/", ar: "هل يمكنك مساعدتي من فضلك؟ لا أفهمه." },
        { target: "Das hilft einem wirklich sehr.", phonetic: "/das hɪlft ˈaɪnəm/", ar: "هذا يساعد المرء حقاً كثيراً." },
        { target: "Ich wasche mir jeden Morgen die Hände.", phonetic: "/ɪç ˈvaʃə miːɐ̯/", ar: "أغسل يديّ كل صباح (Dativ لوجود مفعول هو اليدان)." },
      ],
      wrong: {
        wrong: "Ich danke dich herzlich! / Man müssen warten.",
        right: "Ich danke dir herzlich! / Man muss warten.",
        whyAr: "الفعل danken يجرّ Dativ (dir) لا Akkusativ، والضمير man يأخذ فعل المفرد (muss) دوماً.",
      },
      quiz: {
        promptAr: "اختر الضمير الصحيح مع الفعل danken (يشكر): Ich danke ___ sehr.",
        correct: "Ihnen",
        distractors: ["Sie", "dich", "ihr (Akk)"],
        explanationAr: "danken من أفعال الـ Dativ؛ لذا فصيغة الاحترام هي Ihnen (أو dir / ihm).",
      },
    },
    questionMatrix: {
      summaryAr: "قواعد الاستفهام الألماني: Ja/Nein-Fragen و W-Fragen و Präpositionaladverbien (worauf, womit, wofür) و doch للرد على النفي!",
      formulas: [
        { labelAr: "أدوات السؤال W-", pattern: "Wer (فاعل) · Wen (Akk) · Wem (Dat) · Wessen (Gen) · Wo/Wohin/Woher" },
        { labelAr: "السؤال عن أشياء بحرف جر", pattern: "wo + (r) + Präposition: Wofür? Womit? Worüber? (لغير العاقل)" },
        { labelAr: "الرد على سؤال منفي", pattern: "Kommst du nicht? — Doch! (بلى!)" },
      ],
      examples: [
        { target: "Womit fahren wir morgen nach München?", phonetic: "/voˈmɪt ˈfaːʁən viːɐ̯/", ar: "بأي وسيلة نسافر غداً إلى ميونخ؟" },
        { target: "Wem gehört diese schwarze Tasche?", phonetic: "/veːm ɡəˈhøːɐ̯t/", ar: "لمن تنتمي هذه الحقيبة السوداء؟ (gehören = Dativ)" },
        { target: "Sprichst du kein Deutsch? — Doch, seit zwei Jahren!", phonetic: "/dɔx zaɪt tsvaɪ ˈjaːʁən/", ar: "ألا تتحدث الألمانية؟ — بلى، منذ عامين!" },
      ],
      wrong: {
        wrong: "Mit was fährst du? / Wem hast du gesehen?",
        right: "Womit fährst du? / Wen hast du gesehen?",
        whyAr: "لغير العاقل بعد حروف الجر ندمج wo(r)- بدلاً من was؛ وللسؤال عن المفعول المباشر العاقل نستخدم Wen.",
      },
      quiz: {
        promptAr: "ما الرد الصحيح بالإثبات على سؤال منفي مثل: Hast du keine Zeit?",
        correct: "Doch, ich habe Zeit.",
        distractors: ["Ja, ich habe Zeit.", "Nicht, ich habe Zeit.", "Kein, ich habe Zeit."],
        explanationAr: "للإجابة بـ 'بلى' ونقض النفي في السؤال نستعمل doch وجوباً بدل ja.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "الجدول الشامل لحروف الجر الثابتة في Akkusativ و Dativ و Genitiv، وحروف الزمان الألمانية (am, im, um, seit, ab, bis).",
      formulas: [
        { labelAr: "Akkusativ دائماً", pattern: "durch · für · gegen · ohne · um (تجمع في FUDGO)" },
        { labelAr: "Dativ دائماً", pattern: "aus · bei · mit · nach · seit · von · zu · gegenüber" },
        { labelAr: "الزمان الدقيق", pattern: "um (الساعة) · am (اليوم/النهار) · im (الشهر/الفصل) · seit (منذ وما زال)" },
      ],
      examples: [
        { target: "Ich fahre am Montag um acht Uhr mit dem Zug.", phonetic: "/am ˈmoːntaːk ʊm axt/", ar: "أسافر يوم الإثنين الساعة الثامنة بالقطار." },
        { target: "Ohne einen gültigen Pass kommt man nicht durch die Kontrolle.", phonetic: "/ˈoːnə ˈaɪnən pas/", ar: "بدون جواز ساري لا يمر المرء عبر التفتيش." },
        { target: "Nach dem Unterricht gehe ich zu meiner Ärztin.", phonetic: "/naːx deːm ˈʊntɐʁɪçt/", ar: "بعد الدرس أذهب إلى طبيبتي." },
      ],
      wrong: {
        wrong: "Ich komme aus der Haus und gehe zu die Schule.",
        right: "Ich komme aus dem Haus und gehe zur Schule.",
        whyAr: "كلا الحرفين aus و zu يجران Dativ: das Haus ← dem Haus، و zu der ← zur.",
      },
      quiz: {
        promptAr: "أي مجموعة حروف جر تتطلب حالة Akkusativ دائماً في الألمانية؟",
        correct: "für, ohne, durch, gegen, um",
        distractors: ["mit, nach, aus, bei, zu", "seit, von, trotz, wegen", "während, aufgrund, statt"],
        explanationAr: "حروف FUDGO (für, um, durch, gegen, ohne) تأخذ حالة المفعول المباشر Akkusativ دوماً.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "استخدام الصفات المشتقة دون تصريف (كظروف أو بعد sein)، والفرق بين المكان/الحركة في الظروف (hierhin/dorthin)، والمقارنة بـ je... desto.",
      formulas: [
        { labelAr: "الصفة كظرف أو خبر", pattern: "Das Auto ist schnell. / Er fährt schnell. (دون أي لاحقة!)" },
        { labelAr: "تناسب الطردي", pattern: "Je mehr ich lese, desto besser verstehe ich. (كلما... كلما)" },
        { labelAr: "صيغ التفضيل الخبرية", pattern: "am + Adj + -sten (Er läuft am schnellsten)" },
      ],
      examples: [
        { target: "Je ruhiger man bleibt, desto klarer denkt man.", phonetic: "/jeː ˈʁuːɪɡɐ ... ˈdɛsto ˈklaːʁɐ/", ar: "كلما بقي المرء أهدأ، فكّر بوضوح أكبر." },
        { target: "Diese Aufgabe ist leider viel zu schwer.", phonetic: "/fiːl tsuː ʃveːɐ̯/", ar: "هذه المهمة للأسف أصعب بكثير من اللازم." },
        { target: "Gestern regnete es stark, heute scheint die Sonne hell.", phonetic: "/ˈʁeːɡnətə ɛs ʃtaʁk/", ar: "أمس أمطرت بغزارة، اليوم تشرق الشمس ساطعة." },
      ],
      wrong: {
        wrong: "Je schneller du arbeitest, desto du bist früher fertig.",
        right: "Je schneller du arbeitest, desto früher bist du fertig.",
        whyAr: "بعد desto/umso يأتي الاسم أو الصفة المقارنة مباشرة ثم الفعل المصرف ثانياً!",
      },
      quiz: {
        promptAr: "ما التركيب الصحيح لعبارة 'كلما زاد التعلم، كلما أصبح أسهل'؟",
        correct: "Je mehr man lernt, desto leichter wird es.",
        distractors: ["Je mehr man lernt, desto es wird leichter.", "So viel man lernt, so leicht ist es.", "Wenn mehr lernt, wird es leichter."],
        explanationAr: "شطر je... ينتهي بالفعل، وشطر desto يتصدره المقارن (leichter) يليه الفعل المصرف مباشرة (wird).",
      },
    },
    aspectPastHabits: {
      summaryAr: "الاستخدام الزمني لـ seit + الحاضر مقابل vor + الماضي، وصيغ الاستمرار الألمانية (gerade, dabei sein zu).",
      formulas: [
        { labelAr: "حدث بدأ سابقاً ومستمر", pattern: "seit + Zeitraum + Präsens (Ich wohne seit 2020 hier.)" },
        { labelAr: "حدث منتهٍ في الماضي", pattern: "vor + Zeitraum + Perfekt/Präteritum (Ich bin vor einem Jahr umgezogen.)" },
        { labelAr: "الاستمرار الآني", pattern: "gerade / dabei sein, etwas zu tun" },
      ],
      examples: [
        { target: "Wir kennen uns schon seit zehn Jahren.", phonetic: "/viːɐ̯ ˈkɛnən ʊns zaɪt tseːn ˈjaːʁən/", ar: "نعرف بعضنا بعضاً منذ عشر سنوات (وما زلنا)." },
        { target: "Vor zwei Wochen habe ich meinen Führerschein gemacht.", phonetic: "/foːɐ̯ tsvaɪ ˈvɔxn̩/", ar: "قبل أسبوعين حصلت على رخصة القيادة." },
        { target: "Ich bin gerade dabei, eine E-Mail zu schreiben.", phonetic: "/daˈbaɪ ... tsuː ˈʃʁaɪbn̩/", ar: "أنا منهمك الآن في كتابة بريد إلكتروني." },
      ],
      wrong: {
        wrong: "Ich lebe in Berlin für fünf Jahre. / Ich habe seit einem Jahr hier gelernt (بمعنى انتهى).",
        right: "Ich lebe seit fünf Jahren in Berlin. / Vor einem Jahr habe ich das gelernt.",
        whyAr: "تستخدم seit لاستمرار الحدث مع زمن المضارع وتجر Dativ جمعاً (Jahren).",
      },
      quiz: {
        promptAr: "أي أداة تستخدم مع زمن المضارع للحديث عن وضع مستمر من الماضي حتى الآن؟",
        correct: "seit",
        distractors: ["vor", "ab", "bis"],
        explanationAr: "تدل seit على البداية المستمرة في الحاضر، بينما تدل vor على ماضٍ منتهٍ، و ab على بداية مستقبلية.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "الجمع والشواذ في الأسماء، والتمييز بين viele / viel و wenige / wenig، ومطابقة كل/جميع (alle, jeder, beide).",
      formulas: [
        { labelAr: "المعدود وغير المعدود", pattern: "viel Geld / wenig Zeit (مفرد بلا نهاية) vs viele Bücher / wenige Freunde (جمع)" },
        { labelAr: "كل فرد مقابل الجميع", pattern: "jeder/jede/jedes + مفرد (يُصرف كالمفرد) · alle + جمع" },
        { labelAr: "أشياء تأتي بأزواج", pattern: "die Brille · die Hose · die Schere (تُعامل كمفرد في الألمانية!)" },
      ],
      examples: [
        { target: "Wir haben heute wenig Zeit, aber viele Aufgaben.", phonetic: "/ˈveːnɪç tsaɪt ... ˈfiːlə ˈaʊfɡaːbn̩/", ar: "لدينا اليوم وقت قليل، ولكن مهام كثيرة." },
        { target: "Jeder Teilnehmer bekommt ein Zertifikat.", phonetic: "/ˈjeːdɐ ˈtaɪlneːmɐ/", ar: "يحصل كل مشارك على شهادة." },
        { target: "Wo ist meine Brille? Sie liegt auf dem Tisch.", phonetic: "/voː ɪst ˈmaɪnə ˈbʁɪlə/", ar: "أين نظارتي؟ إنها موضوعة على الطاولة (مفرد مؤنث!)." },
      ],
      wrong: {
        wrong: "Wo sind meine Brille? Und wir haben viele Arbeit.",
        right: "Wo ist meine Brille? Und wir haben viel Arbeit.",
        whyAr: "كلمة Brille (نظارة) و Hose (بنطال) مفردتان مؤنثتان، و Arbeit غير معدود يأخذ viel دون -e.",
      },
      quiz: {
        promptAr: "ما الصيغة السليمة: هل تحوي الجملة viel أم viele؟",
        correct: "viel Geduld (غير معدود) و viele Ideen (جمع معدود)",
        distractors: ["viele Geduld و viel Ideen", "vielen Geduld و vieler Ideen", "wenige Geduld و wenig Ideen"],
        explanationAr: "الأسماء المجردة غير المعدودة تأخذ viel / wenig بدون نهاية، والمعدودة الجمع تأخذ -e.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "الأفعال ذات الحروف الثابتة (Verben mit Präpositionen) وتوزيع Akk/Dat معها وتشكيل الضمير المركب davon/darauf/damit.",
      formulas: [
        { labelAr: "فعل + حرف + Akk", pattern: "warten auf (+ Akk) · denken an (+ Akk) · sich freuen auf/über (+ Akk)" },
        { labelAr: "فعل + حرف + Dat", pattern: "träumen von (+ Dat) · teilnehmen an (+ Dat) · fragen nach (+ Dat)" },
        { labelAr: "الإحالة لغير العاقل", pattern: "Ich warte darauf. (أنتظره — غير عاقل) vs Ich warte auf ihn. (عاقل)" },
      ],
      examples: [
        { target: "Ich freue mich sehr auf den Urlaub.", phonetic: "/ˈfʁɔɪə mɪç aʊf/", ar: "أتطلع بسرور كبير إلى الإجازة القادمة." },
        { target: "Sie interessiert sich für moderne Geschichte.", phonetic: "/ɪntəʁəˈsiːɐ̯t zɪç fyːɐ̯/", ar: "هي مهتمة بالتاريخ الحديث." },
        { target: "Wir haben lange darüber diskutiert.", phonetic: "/daˈʁyːbɐ dɪskuˈtiːɐ̯t/", ar: "ناقشنا هذا الأمر طويلاً." },
      ],
      wrong: {
        wrong: "Ich warte für den Zug und denke über dich (بمعنى: أفكر بك).",
        right: "Ich warte auf den Zug und denke an dich.",
        whyAr: "warten تتلازم مع auf (+ Akk) و denken مع an (+ Akk) وليس für أو über.",
      },
      quiz: {
        promptAr: "ما الفرق بين sich freuen auf و sich freuen über؟",
        correct: "auf لما سيأتي مستقبلاً، و über لما يحدث الآن أو حدث بالماضي",
        distractors: ["auf للماضي و über للمستقبل", "كلاهما للعاقل فقط", "لا فرق إطلاقاً بينهما"],
        explanationAr: "auf ترتبط بالتطلع للمستقبل، بينما über ترتبط بالفرح بحدث راهن أو ماضٍ.",
      },
    },
    adverbialClauses: {
      summaryAr: "روابط السبب والنتيجة والاستدراك الكاملة في الألمانية (weil vs denn، obwohl vs trotzdem، damit vs um...zu، sodass).",
      formulas: [
        { labelAr: "Nebensatz (الفعل آخراً)", pattern: "weil / da (السبب) · obwohl (رغم) · sodass (بحيث أن) · während (بينما)" },
        { labelAr: "Hauptsatz (الموقع 0 أو 1)", pattern: "denn (موقع 0: لا تغير الرتبة) | deshalb / trotzdem (موقع 1 ← يليه الفعل مباشرة!)" },
        { labelAr: "التعليل مع تعدد الفاعل", pattern: "damit (فاعل آخر) vs um... zu (نفس الفاعل)" },
      ],
      examples: [
        { target: "Es regnet stark; trotzdem gehen wir spazieren.", phonetic: "/ˈtʁɔtsdeːm ˈɡeːən viːɐ̯/", ar: "تمطر بغزارة؛ ومع ذلك نخرج للتنزه." },
        { target: "Da die Zeit knapp ist, fassen wir uns kurz.", phonetic: "/daː diː tsaɪt knap ɪst/", ar: "بما أن الوقت ضيق، نختصر حديثنا." },
        { target: "Er spricht laut, sodass alle ihn verstehen können.", phonetic: "/zoˈdas ˈalə iːn fɛɐ̯ˈʃteːən/", ar: "يتحدث بصوت عالٍ بحيث يتمكن الجميع من فهمه." },
      ],
      wrong: {
        wrong: "Es ist kalt, trotzdem wir bleiben hier. / Denn es kalt ist...",
        right: "Es ist kalt; trotzdem bleiben wir hier. / Denn es ist kalt...",
        whyAr: "trotzdem ظرف ربط يحتل الموقع الأول فيتبعها الفعل مباشرة (bleiben wir)؛ أما denn فموقعها 0 ولا تدفع الفعل للنهاية.",
      },
      quiz: {
        promptAr: "أي رابط من الآتي يجعل الفعل المصرف يأتي ثانياً بعده مباشرة (ترتيب مقلوب Inversion)؟",
        correct: "trotzdem / deshalb",
        distractors: ["weil", "obwohl", "denn"],
        explanationAr: "الظروف الرابطة مثل deshalb و trotzdem و danach تأخذ الموقع 1، مما يوجب الفعل في الموقع 2 قبل الفاعل.",
      },
    },
    wishesConditionals: {
      summaryAr: "بدائل الشرط بدون wenn، وصياغة التمني بـ wenn... doch / bloß!، والفرضيات غير الواقعية.",
      formulas: [
        { labelAr: "التمني المؤكد", pattern: "Wenn ich doch mehr Zeit hätte! = Hätte ich doch nur mehr Zeit!" },
        { labelAr: "أدوات شرط خاصة", pattern: "falls / sofern (في حال) · es sei denn (إلا إذا) · vorausgesetzt, dass (شريطة)" },
        { labelAr: "التشبيه الافتراضي", pattern: "als ob + Konjunktiv II (في النهاية) | als + K.II مباشرة" },
      ],
      examples: [
        { target: "Hätte ich das früher gewusst, hätte ich anders gehandelt.", phonetic: "/ˈhɛtə ɪç das ˈfʁyːɐ̯ ɡəˈvʊst/", ar: "لو علمتُ بذلك مبكراً لتصرفت بشكل مختلف." },
        { target: "Wir starten pünktlich, es sei denn, der Zug hat Verspätung.", phonetic: "/ɛs zaɪ dɛn/", ar: "ننطلق في الموعد، إلا إذا تأخر القطار." },
        { target: "Er tut so, als ob er alles wüsste.", phonetic: "/als ɔp eːɐ̯ ˈaləs ˈvʏstə/", ar: "يتظاهر وكأنه يعرف كل شيء." },
      ],
      wrong: {
        wrong: "Wenn ich doch habe jetzt Urlaub!",
        right: "Wenn ich doch jetzt Urlaub hätte! / Hätte ich nur Urlaub!",
        whyAr: "أمنيات الحاضر المستحيلة أو الصعبة تتطلب Konjunktiv II (hätte / wäre / könnte).",
      },
      quiz: {
        promptAr: "ما المعنى الدقيق لرابط الشرط الاستثنائي 'es sei denn'؟",
        correct: "إلا إذا / ما لم",
        distractors: ["بسبب ذلك", "منذ ذلك الحين", "على أي حال"],
        explanationAr: "es sei denn (, dass) أداة استثناء شرطية تعني 'إلا في حال...'.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "تصريف الأفعال المركبة مزدوجة الحالة (تغيير الفعل بين لازم ومتعدٍ)، وإدارة صيغة lassen و bleiben مع المصدر بلا zu.",
      formulas: [
        { labelAr: "مصدر بدون zu", pattern: "Modalverben + bleiben + gehen + sehen + hören + lassen + Infinitiv" },
        { labelAr: "فروق السببية lassen", pattern: "Ich lasse mein Auto reparieren (أُصلحه عند فني) · Das lässt sich machen (ممكن)" },
        { labelAr: "لازم مقابل متعدٍ", pattern: "liegen/legen · sitzen/setzen · stehen/stellen · hängen/hängen" },
      ],
      examples: [
        { target: "Ich lasse mir morgen die Haare schneiden.", phonetic: "/ˈlasə miːɐ̯ diː ˈhaːʁə ˈʃnaɪdn̩/", ar: "سأقص شعري غداً (لدى الحلاق)." },
        { target: "Das Problem lässt sich leicht lösen.", phonetic: "/lɛst zɪç laɪçt ˈløːzn̩/", ar: "هذه المشكلة قابلة للحل بسهولة." },
        { target: "Ich habe den Schlüssel auf dem Tisch liegen lassen.", phonetic: "/ˈliːɡn̩ ˈlasn̩/", ar: "تركت المفتاح مرمياً على الطاولة (Ersatzinfinitiv!)." },
      ],
      wrong: {
        wrong: "Ich sehe ihn zu kommen. / Das Buch legt auf dem Tisch.",
        right: "Ich sehe ihn kommen. / Das Buch liegt auf dem Tisch.",
        whyAr: "أفعال الإدراك الحسي (sehen, hören) لا تأخذ zu، والوضع الثابت يأخذ liegen لا legen.",
      },
      quiz: {
        promptAr: "في الماضي المركب لـ 'رأيته يركض' مع زمن Perfekt نكتب:",
        correct: "Ich habe ihn laufen sehen.",
        distractors: ["Ich habe ihn laufen gesehen.", "Ich habe ihn zu laufen sehen.", "Ich bin ihn laufen gesehen."],
        explanationAr: "مع أفعال الإدراك و lassen في Perfekt عند وجود مصدر آخر يتحقق Ersatzinfinitiv (sehen لا gesehen).",
      },
    },
    wordFormationMorphology: {
      summaryAr: "النظام الاشتقاقي للألمانية: اللواحق التي تحدد أداة التعريف (der/die/das) بنسبة 100%، والبادئات الفاصلة وغير الفاصلة.",
      formulas: [
        { labelAr: "دائماً مذكر (der)", pattern: "-ling · -ismus · -ist · -or (الفاعل/الآلة)" },
        { labelAr: "دائماً مؤنث (die)", pattern: "-ung · -heit · -keit · -schaft · -tion · -tät · -ei" },
        { labelAr: "دائماً محايد (das)", pattern: "-chen · -lein (التصغير) · -ment · -um · Ge- (معظم المجموعات)" },
      ],
      examples: [
        { target: "Die Freiheit, die Sicherheit und das Mädchen gehören zur Liste.", phonetic: "/diː ˈfʁaɪhaɪt/", ar: "الحرية والأمان والفتاة كلها تنتمي للقائمة (أدوات قطعية!)." },
        { target: "Die Veränderung war eine große Überraschung.", phonetic: "/fɛɐ̯ˈʔɛndəʁʊŋ/", ar: "كان التغيير مفاجأة كبيرة (-ung ← die، والسابقة ver- لا تنفصل)." },
        { target: "Das Ergebnis des Treffens ist eindeutig.", phonetic: "/das ɛɐ̯ˈɡeːpnɪs/", ar: "نتيجة الاجتماع واضحة لا لبس فيها." },
      ],
      wrong: {
        wrong: "Der Gesundheit ist wichtiger als die Geld.",
        right: "Die Gesundheit ist wichtiger als das Geld.",
        whyAr: "اللاحقة -heit تحسم الأداة في die دائماً (die Gesundheit)، والمصدر المجموعي أو المادة كـ Geld محايدة.",
      },
      quiz: {
        promptAr: "أي كلمة مما يلي أداتها المضمونة دائماً 'die' بحكم اللاحقة؟",
        correct: "die Freundschaft / die Lösung / die Qualität",
        distractors: ["der Mädchen / der Brotchen", "der Journalismus / der Motor", "das Instrument / das Museum"],
        explanationAr: "اللواحق -schaft و -ung و -ität (مع -heit و -keit و -tion) تحسم أداة المؤنث die 100%.",
      },
    },
    punctuationMechanics: {
      summaryAr: "ضوابط الكتابة الألمانية الموحدة: تفخيم جميع الأسماء (Großschreibung)، قواعد الفاصلة الإلزامية قبل dass و zu، و ß مقابل ss.",
      formulas: [
        { labelAr: "التفخيم الشامل", pattern: "كل اسم (بما فيه المصادر المؤولة: das Lesen, beim Essen) يبدأ بحرف كبير" },
        { labelAr: "قاعدة ß مقابل ss", pattern: "بعد صائت طويل/مزدوج: Straße, groß, weiß | بعد صائت قصير: muss, Kuss, dass" },
        { labelAr: "الفاصلة الإلزامية", pattern: "توضع الفاصلة (,) وجوباً قبل كل جملة فرعية (dass, weil, die/der, um...zu)" },
      ],
      examples: [
        { target: "Beim Lesen lernt man viele neue Wörter.", phonetic: "/baɪm ˈleːzn̩/", ar: "أثناء القراءة يتعلم المرء كلمات جديدة كثيرة." },
        { target: "Ich hoffe, dass Sie viel Spaß auf der Straße hatten.", phonetic: "/ɪç ˈhɔfə das ... ʃpaːs/", ar: "آمل أنكم استمتعتم في الشارع (dass بصائت قصير، Spaß/Straße بصائت طويل)." },
        { target: "Vergiss nicht, das Fenster vor dem Schlafen zu schließen.", phonetic: "/fɛɐ̯ˈɡɪs nɪçt/", ar: "لا تنسَ إغلاق النافذة قبل النوم." },
      ],
      wrong: {
        wrong: "Ich weiss das du gern lesen magst beim essen.",
        right: "Ich weiß, dass du beim Essen gern liest.",
        whyAr: "weiß بالصائت المزدوج تأخذ ß، والرابطة dass تأخذ ss، وتوضع فاصلة قبل dass، ويُفخّم الاسم Essen.",
      },
      quiz: {
        promptAr: "متى نكتب ß بدلاً من ss حسب الإملاء الألماني الحديث؟",
        correct: "بعد الصوائت الطويلة والمزدوجة فقط (مثل groß, heiß, Fuß)",
        distractors: ["بعد كل صائت قصير مثل muss", "في بداية الكلمات فقط", "أُلغيت تماماً من الألمانية"],
        explanationAr: "القاعدة: صائت قصير يتبعه ss (dass, müssen)، وصائت طويل أو مزدوج (ei/au/äu/eu) يتبعه ß (heißen, Straße).",
      },
    },
  },
  {
    lang: "it",
    nameAr: "الإيطالية",
    pronounMatrix: {
      summaryAr: "الضمائر المتصلة والمنفصلة والمركبة في الإيطالية، والضمائر الفارقة ci و ne والملكية مع أفراد العائلة.",
      formulas: [
        { labelAr: "الضمائر المركبة", pattern: "mi + lo → me lo · gli + la → gliela · ci + ne → ce ne" },
        { labelAr: "الملكية مع العائلة", pattern: "mia madre / mio fratello (بلا أداة في المفرد) · i miei genitori (بأداة في الجمع!)" },
        { labelAr: "الضمائر ci و ne", pattern: "ci (مكان / على شيء) · ne (كمية / من ذلك / عن)" },
      ],
      examples: [
        { target: "Mio fratello vive a Roma, ma i miei cugini vivono a Milano.", phonetic: "/ˈmiːo fraˈtɛllo/", ar: "يعيش أخي في روما، بينما يعيش أبناء عمي في ميلانو." },
        { target: "Quanti caffè prendi? — Ne prendo due al giorno.", phonetic: "/ne ˈprɛndo ˈduːe/", ar: "كم قهوة تشرب؟ — أتناول اثنتين في اليوم." },
        { target: "Te lo spiego subito con piacere.", phonetic: "/te lo ˈspjɛːɡo/", ar: "أشرح لك ذلك فوراً بكل سرور." },
      ],
      wrong: {
        wrong: "Il mio padre è medico e mio fratello loro...",
        right: "Mio padre è medico e il loro fratello...",
        whyAr: "مع أقارب الدرجة الأولى في المفرد نحذف أداة التعريف (mio padre) لكنها تبقى مع loro (il loro padre) وفي الجمع (i miei).",
      },
      quiz: {
        promptAr: "أي خيار صحيح عند الحديث عن الوالد المفرد مقابل الوالدين الجمع؟",
        correct: "mio padre · i miei genitori",
        distractors: ["il mio padre · miei genitori", "mio padre · miei genitori", "lo mio padre · gli miei genitori"],
        explanationAr: "تسقط الأداة مع مفرد العائلة (باستثناء loro) وتعود وجوباً في الجمع.",
      },
    },
    questionMatrix: {
      summaryAr: "أدوات الاستفهام الإيطالية (chi, che cosa, quale, quanto, perché, come, dove) والتأكيد بـ vero / no في نهاية السؤال.",
      formulas: [
        { labelAr: "اختيار المفرد/الجمع", pattern: "Qual è...? (بدون فاصوليا علوية!) · Quali sono...?" },
        { labelAr: "حذف الصائت قبل è", pattern: "Dov'è? · Com'è? · Che cos'è?" },
        { labelAr: "الكمية حسب المعدود", pattern: "Quanto/a (مقدار) · Quanti/e (كم عدداً)" },
      ],
      examples: [
        { target: "Qual è il tuo indirizzo email?", phonetic: "/kwal ɛ il ˈtuo/", ar: "ما هو عنوان بريدك الإلكتروني؟" },
        { target: "Quante lingue parli correttamente?", phonetic: "/ˈkwante ˈliŋɡwe ˈparli/", ar: "كم لغة تتحدثها بشكل صحيح؟" },
        { target: "Dov'è la stazione centrale, scusi?", phonetic: "/doˈvɛ la statˈtsjoːne/", ar: "أين تقع المحطة المركزية، عفواً؟" },
      ],
      wrong: {
        wrong: "Qual'è la risposta giusta?",
        right: "Qual è la risposta giusta?",
        whyAr: "تكتب Qual è دائماً بمسافة وبدون الفاصلة العلوية (apostrofo) لأن qual كلمة تامة بالترخيم.",
      },
      quiz: {
        promptAr: "أي إملاء صحيح لعبارة 'ما هي...' في الإيطالية؟",
        correct: "Qual è",
        distractors: ["Qual'è", "Quale'è", "Che quale è"],
        explanationAr: "من أشهر قواعد الإملاء الإيطالي كتابة Qual è بدون الفاصلة العلوية.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "إدغام حروف الجر البسيطة مع أدوات التعريف (Preposizioni articolate)، ودرجة الاستعمال بين in و a و da.",
      formulas: [
        { labelAr: "أشهر حروف الإدغام", pattern: "di+il=del · a+il=al · da+lo=dallo · in+la=nella · su+i=sui" },
        { labelAr: "الوجهات والمنازل", pattern: "in + دولة/منطقة/غرفة (in Italia, in cucina) · a + مدينة (a Firenze) · da + شخص (dal medico)" },
        { labelAr: "وسائل النقل والحركة", pattern: "in treno / in aereo / in macchina | a piedi (سيراً)" },
      ],
      examples: [
        { target: "Domani vado dal dentista e poi parto per Napoli in treno.", phonetic: "/ˈvaːdo dal denˈtista/", ar: "غداً أذهب إلى طبيب الأسنان ثم أسافر إلى نابولي بالقطار." },
        { target: "Il gatto dorme sul divano nella sala.", phonetic: "/sul diˈvaːno ˈnella ˈsaːla/", ar: "ينام القط على الأريكة في الصالة." },
        { target: "Studio italiano da due anni.", phonetic: "/ˈstuːdjo itaˈljaːno da/", ar: "أدرس الإيطالية منذ سنتين." },
      ],
      wrong: {
        wrong: "Vado a Italia in piedi e abito in Roma.",
        right: "Vado in Italia a piedi e abito a Roma.",
        whyAr: "تأخذ الدول القطرية الكبيرة in (in Italia) والمدن a (a Roma)، والمشي يأخذ a piedi.",
      },
      quiz: {
        promptAr: "ما ناتج دمج حرف الجر in مع أداة التعريف i (الجمع المذكر)؟",
        correct: "nei",
        distractors: ["ini", "nelli", "agli"],
        explanationAr: "جذر in عند الإدغام يتحول إلى ne-: in + il = nel، و in + i = nei.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "إعراب الصفات الشاذة buono و bello و grande قبل الاسم (مثل أدوات التعريف!) واشتقاق الظرف بـ -mente.",
      formulas: [
        { labelAr: "bello يتصرف كـ il/lo/l'", pattern: "bel ragazzo · bello zio · bell'uomo · bei ragazzi · begli occhi" },
        { labelAr: "buono يتصرف كـ un/uno/una", pattern: "buon lavoro · buono studente · buon'idea · buona giornata" },
        { labelAr: "مقارنة وظروف شاذة", pattern: "buono → migliore (أفضل اسم) vs bene → meglio (بشكل أفضل)" },
      ],
      examples: [
        { target: "È stato davvero un bel film e una buona serata!", phonetic: "/um bɛl film/", ar: "لقد كان فيلماً رائعاً حقاً وأمسية طيبة!" },
        { target: "Oggi mi sento molto meglio di ieri.", phonetic: "/ˈmɔlto ˈmɛʎʎo/", ar: "أشعر اليوم بتحسن كبير مقارنة بأمس." },
        { target: "Ha spiegato tutto chiaramente e facilmente.", phonetic: "/kjaraˈmente/", ar: "شرح كل شيء بوضوح وبسهولة." },
      ],
      wrong: {
        wrong: "Questo ristorante è molto meglio di quello. (عند التفضيل بين اسمين بجودة عالية)",
        right: "Questo ristorante è migliore di quello. / Si mangia meglio qui.",
        whyAr: "القاعدة الكلاسيكية تفرق بين migliore (صفة للاسم) و meglio (ظرف للفعل)، وإن شاع meglio شفهياً.",
      },
      quiz: {
        promptAr: "اختر الشكل الصحيح للصفة bello قبل كلمة studenti (تبدأ بـ st):",
        correct: "begli studenti",
        distractors: ["bei studenti", "belli studenti", "bel studenti"],
        explanationAr: "تتبع bello تصريف أداة التعريف gli أمام s+ساكن، فتصبح begli studenti.",
      },
    },
    aspectPastHabits: {
      summaryAr: "المقارنة الكاملة بين Passato Prossimo و Imperfetto، واستخدام stare per + مصدر، و da + الحاضر للمدة المستمرة.",
      formulas: [
        { labelAr: "على وشك الحدوث", pattern: "stare per + Infinitivo (Il treno sta per partire)" },
        { labelAr: "ما زال يفعل", pattern: "stare + Gerundio (-ando / -endo: Sto leggendo)" },
        { labelAr: "بداية لم تنتهِ", pattern: "da + المدة + Presente (Aspetto da mezz'ora)" },
      ],
      examples: [
        { target: "Il treno sta per arrivare al binario tre.", phonetic: "/sta per arriˈvaːre/", ar: "القطار على وشك الوصول إلى الرصيف الثالث." },
        { target: "Quando ero piccolo, giocavamo sempre in cortile.", phonetic: "/dʒokaˈvaːmo/", ar: "عندما كنت صغيراً، كنا نلعب دائماً في الفناء." },
        { target: "Aspettiamo il dottore da venti minuti.", phonetic: "/aspetˈtjaːmo da/", ar: "ننتظر الطبيب منذ عشرين دقيقة." },
      ],
      wrong: {
        wrong: "Mentre ho camminato, ho incontrato Luca.",
        right: "Mentre camminavo, ho incontrato Luca.",
        whyAr: "مع أداة التزامن mentre يقع الحدث الخلفي المستمر في Imperfetto بينما الحدث القاطع يقع في Passato Prossimo.",
      },
      quiz: {
        promptAr: "كيف نعبر بالإيطالية عن 'المطر على وشك الهطول'؟",
        correct: "Sta per piovere.",
        distractors: ["Sta piovendo per.", "Ha piovuto adesso.", "Piove per presto."],
        explanationAr: "stare per + Infinitivo تعني أن الفعل سيقع في اللحظات القادمة مباشرة.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "الجمع الشاذ لأسماء أعضاء الجسم المؤنثة المذكرة (il braccio → le braccia)، ومطابقة النعت في Passato Prossimo مع ضمائر المفعول.",
      formulas: [
        { labelAr: "جمع مزدوج الجنس", pattern: "il dito → le dita · l'uovo → le uova · il braccio → le braccia · la mano → le mani" },
        { labelAr: "مطابقة lo/la/li/le/ne", pattern: "Li ho visti (جمع مذكر) · L'ho comprata (مؤنث) · Ne ho presi tre" },
        { labelAr: "المفرد الجمعي (تغييرات لا تجمع)", pattern: "la città → le città · il caffè → i caffè · la crisi → le crisi" },
      ],
      examples: [
        { target: "Ho comprato le fragole e le ho lavate subito.", phonetic: "/le ɔ laˈvaːte/", ar: "اشتريت الفراولة وغسلتها فوراً (تطابق le المؤنث الجمع مع lavate)." },
        { target: "Mi fanno male tutte e due le ginocchia.", phonetic: "/le dʒiˈnɔkkja/", ar: "تؤلمني كلتا ركبتيّ (il ginocchio → le ginocchia)." },
        { target: "Quanti libri hai letto? — Ne ho letti cinque.", phonetic: "/ne ɔ ˈlɛtti/", ar: "كم كتاباً قرأت؟ — قرأتُ منها خمسة." },
      ],
      wrong: {
        wrong: "Le lettere? Le ho scritto ieri. / Due uovi freschi.",
        right: "Le lettere? Le ho scritte ieri. / Due uova fresche.",
        whyAr: "ضمير المفعول المباشر قبل الفعل يفرض مطابقة اسم المفعول (scritte)؛ و uovo جمعها مؤنث le uova.",
      },
      quiz: {
        promptAr: "اختر الجملة المطابقة قواعدياً لضمير المفعول le (عن قصائد - le poesie):",
        correct: "Le ho lette tutte.",
        distractors: ["Le ho letto tutte.", "Le ho letti tutte.", "La ho letto tutte."],
        explanationAr: "الضمير الجمع المؤنث le يُوجب مطابقة اسم المفعول ليصبح lette.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "أشهر حروف الجر الملازمة للأفعال قبل المصدر: a بعد أفعال الحركة والبدء، و di بعد أفعال الفكر والطلب والانتهاء.",
      formulas: [
        { labelAr: "فعل + a + مصدر", pattern: "andare a · venire a · iniziare/cominciare a · riuscire a · imparare a · continuare a" },
        { labelAr: "فعل + di + مصدر", pattern: "decidere di · cercare di · finire di · smettere di · dimenticare di · chiedere di" },
        { labelAr: "فعل بدون حرف (Modal/Perception)", pattern: "volere / potere / dovere / preferire / sapere + Infinitivo مباشرة" },
      ],
      examples: [
        { target: "Ho deciso di cambiare lavoro il mese prossimo.", phonetic: "/ɔ deˈtʃiːzo di/", ar: "قررتُ أن أغيّر عملي الشهر المقبل." },
        { target: "Non riesco a trovare le mie chiavi!", phonetic: "/non ˈrjɛsko a troˈvaːre/", ar: "لا أتمكن من إيجاد مفاتيحي!" },
        { target: "Ha smesso di nevicare un'ora fa.", phonetic: "/a ˈzmesso di neviˈkaːre/", ar: "توقف تساقط الثلوج قبل ساعة." },
      ],
      wrong: {
        wrong: "Cerco a capire e vado di comprare il pane.",
        right: "Cerco di capire e vado a comprare il pane.",
        whyAr: "cercare (يحاول) يتبعه di، وأفعال الحركة نحو هدف (andare/venire) تتبعها a.",
      },
      quiz: {
        promptAr: "ما الحرف الصحيح بعد riuscire (ينجح في / يتمكن من)؟",
        correct: "a (riuscire a)",
        distractors: ["di", "da", "su"],
        explanationAr: "نقول دائماً riuscire a + infinitivo، وكذلك imparare a و iniziare a.",
      },
    },
    adverbialClauses: {
      summaryAr: "الربط بين Indicativo و Congiuntivo في الروابط السببية والغائية والاستدراكية: benché / sebbene مقابل anche se.",
      formulas: [
        { labelAr: "أدوات + Congiuntivo", pattern: "benché / sebbene / nonostante (رغم) · affinché / perché (لكي) · prima che · senza che" },
        { labelAr: "أداة + Indicativo (مع الحقيقة)", pattern: "anche se + Indicativo (حقيقة) vs + Congiuntivo (فرض)" },
        { labelAr: "السببية العادية", pattern: "siccome (بما أن - أول الجملة) · dato che / poiché + Indicativo" },
      ],
      examples: [
        { target: "Sebbene faccia freddo, usciamo a fare una passeggiata.", phonetic: "/sebˈbɛːne ˈfattʃa ˈfreddo/", ar: "على الرغم من أن الجو بارد، نخرج في نزهة." },
        { target: "Siccome era tardi, abbiamo preso un taxi.", phonetic: "/sikˈkoːme ˈɛːra ˈtardi/", ar: "بما أن الوقت كان متأخراً، أخذنا سيارة أجرة." },
        { target: "Parla piano affinché tutti capiscano.", phonetic: "/affiŋˈke ˈtutti kaˈpiskano/", ar: "يتحدث ببطء لكي يفهم الجميع." },
      ],
      wrong: {
        wrong: "Benché piove molto, vado a lavorare.",
        right: "Benché piova molto, vado a lavorare.",
        whyAr: "الأدوات benché و sebbene و nonostante تلزم صيغة Congiuntivo (piova) لا Indicativo.",
      },
      quiz: {
        promptAr: "أي رابط استدراكي يستعمل عادةً مع صيغة Indicativo عند ذكر حقيقة راهنة؟",
        correct: "anche se",
        distractors: ["benché", "sebbene", "malgrado che"],
        explanationAr: "تقبل anche se صيغة Indicativo للواقع بينما تجبر benché و sebbene على Congiuntivo.",
      },
    },
    wishesConditionals: {
      summaryAr: "أدوات الشرط المتطلبة للـ Congiuntivo (purché, a patto che, a meno che non)، وصيغ التمني بـ Magari!.",
      formulas: [
        { labelAr: "أمنيات Magari!", pattern: "Magari fosse vero! (ليته كان حقيقياً!)" },
        { labelAr: "بدائل شرطية", pattern: "purché / a condizione che (بشرط) · a meno che non (ما لم) + Congiuntivo" },
        { labelAr: "تشبيه خيالي", pattern: "come se + Congiuntivo Imperfetto / Trapassato" },
      ],
      examples: [
        { target: "Ti presto la macchina purché tu guidi con prudenza.", phonetic: "/purˈke tu ˈɡwiːdi/", ar: "أعيرك السيارة شريطة أن تقود بحذر." },
        { target: "Magari potessimo partire subito per la Sicilia!", phonetic: "/maˈɡaːri poˈtessimo/", ar: "يا ليتنا نستطيع السفر فوراً إلى صقلية!" },
        { target: "Non faremo modifiche, a meno che non sia indispensabile.", phonetic: "/a ˈmeːno ke non ˈsiːa/", ar: "لن نجري تعديلات، ما لم يكن ذلك ضرورياً." },
      ],
      wrong: {
        wrong: "Ti aiuto purché tu dici la verità.",
        right: "Ti aiuto purché tu dica la verità.",
        whyAr: "الرابطة الشرطية purché تتبعها صيغة Congiuntivo (dica) وليس Indicativo (dici).",
      },
      quiz: {
        promptAr: "في الجملة الشرطية المنفية الاستثنائية: 'a meno che ___ piova' ماذا يضاف غالباً في الإيطالية الفصيحة؟",
        correct: "non (a meno che non piova)",
        distractors: ["mai", "niente", "senza"],
        explanationAr: "تأخذ الصيغة الفصيحة a meno che + non زائدة (pleonastico) متبوعة بـ Congiuntivo.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "البناء المصدري غير الشخصي (Si impersonale e passivante)، والاستمرار والتوكيد بـ andare / venire في المبني للمجهول.",
      formulas: [
        { labelAr: "المجهول الديناميكي بـ venire", pattern: "La porta viene chiusa ogni sera. (تركيز على الحدث - بسيط فقط)" },
        { labelAr: "الوجوب بـ andare", pattern: "Questo documento va firmato subito. (= deve essere firmato)" },
        { labelAr: "صيغة العموم Si", pattern: "In Italia si cena tardi. · Si vendono libri usati (جمع!)." },
      ],
      examples: [
        { target: "Questi moduli vanno compilati entro venerdì.", phonetic: "/ˈvanno kompiˈlaːti/", ar: "هذه الاستمارات يجب أن تُملأ قبل الجمعة." },
        { target: "In questa città si mangia benissimo.", phonetic: "/si ˈmandʒa beˈnissimo/", ar: "في هذه المدينة يأكل الناس طعاماً ممتازاً." },
        { target: "I risultati vengono pubblicati domani mattina.", phonetic: "/ˈvɛŋɡono pubbliˈkaːti/", ar: "تُنشَر النتائج غداً صباحاً." },
      ],
      wrong: {
        wrong: "Qui si vende giornali stranieri.",
        right: "Qui si vendono giornali stranieri.",
        whyAr: "مع نائب الفاعل الجمع (giornali) في تركيب Si passivante يطابقه الفعل جمعاً (vendono).",
      },
      quiz: {
        promptAr: "ماذا يفيد الفعل المساعد andare + Participio passato في جملة: 'La regola va rispettata'؟",
        correct: "الوجوب والإلزام (= deve essere rispettata)",
        distractors: ["الحركة المكانية الحرفية", "الشك والاحتمال", "الندم على الماضي"],
        explanationAr: "يُعبر تركيب andare + اسم المفعول عن الإلزام والضرورة بأسلوب أنيق وموجز.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "نظام اللواحق العاطفية الغني في الإيطالية (Alterati): تصغير (-ino), تحبب (-etto), تكبير (-one), وتحقير (-accio).",
      formulas: [
        { labelAr: "التصغير والتحبب", pattern: "-ino / -etto / -ello (libretto كتيّب، fratellino أخ صغير)" },
        { labelAr: "التكبير الإيجابي", pattern: "-one / -ona (un librone كتاب ضخم، un abbraccione عناق كبير)" },
        { labelAr: "الذم أو السوء", pattern: "-accio / -accia (una giornataccia يوم عصيب، parolaccia)" },
      ],
      examples: [
        { target: "Che giornataccia! Ho perso anche l'ultimo autobus.", phonetic: "/dʒornaˈtattʃa/", ar: "يا له من يوم عصيب! فاتتني الحافلة الأخيرة أيضاً." },
        { target: "Abitano in una casetta molto accogliente.", phonetic: "/kaˈzɛtta/", ar: "يسكنون في منزل صغير لطيف ومضياف." },
        { target: "L'insegnante ha mostrato grande pazienza e sensibilità.", phonetic: "/sensibiliˈta/", ar: "أظهر المعلم صبراً كبيراً وحساسية رفيعة." },
      ],
      wrong: {
        wrong: "È una parola brutta: chiamiamola una parolina (بمعنى: لفظة بذيئة).",
        right: "È una parola brutta: chiamiamola una parolaccia.",
        whyAr: "اللاحقة -accia تمنح معنى القبح والسوء، بينما -ina تفيد اللطف والصغر.",
      },
      quiz: {
        promptAr: "أي لاحقة تُضاف للأسماء الإيطالية للتعبير عن السوء أو الفظاظة مثل un tempo → un tempaccio؟",
        correct: "-accio / -accia",
        distractors: ["-ino / -ina", "-etto / -etta", "-issimo"],
        explanationAr: "تنتج لاحقة -accio/-accia أسماء التحقير والذم (Peggiorativi).",
      },
    },
    punctuationMechanics: {
      summaryAr: "علامات النبر المائلة في الإيطالية (è المنفرجة مقابل é المغلقة)، والحذف الصوتي (Elisione مقابل Troncamento).",
      formulas: [
        { labelAr: "النبرة الحادة والمفتوحة", pattern: "è (مفتوحة: caffè, è, cioè) vs é (مغلقة: perché, poiché, né, sé, ventitré)" },
        { labelAr: "أحادي المقطع بالنبرة", pattern: "là/lì (هناك) vs la/li · dà (يعطي) vs da (من) · sì (نعم) vs si" },
        { labelAr: "الفاصلة العلوية أم لا؟", pattern: "un'amica (حذف a المؤنثة = apostrofo) vs un amico (ترخيم مذكر = بلا apostrofo!)" },
      ],
      examples: [
        { target: "Perché non sei venuto? — Perché avevo un'altra riunione.", phonetic: "/perˈke/", ar: "لماذا لم تأتِ؟ — لأنني كان لدي اجتماع آخر." },
        { target: "Lui dà sempre una mano, ma lì fa troppo freddo.", phonetic: "/da ... li/", ar: "إنه يقدم المساعدة دائماً، لكن الجو هناك بارد جداً." },
        { target: "Ho letto trentatré pagine in un'ora sola.", phonetic: "/trentaˈtre/", ar: "قرأتُ ثلاثاً وثلاثين صفحة في ساعة واحدة فقط." },
      ],
      wrong: {
        wrong: "Perchè sei là? È un'amico fedele e fa cio che puo.",
        right: "Perché sei là? È un amico fedele e fa ciò che può.",
        whyAr: "تُكتب perché بالشدة المغلقة (é) لا è، و un أمام اسم مذكر بلا فاصلة علوية، و ciò و può تأخذان الشدة على الحرف الأخير.",
      },
      quiz: {
        promptAr: "اختر الإملاء السليم للكلمات الخمس التالية في الإيطالية:",
        correct: "perché · è · un'idea · un errore · può",
        distractors: ["perchè · e' · un idea · un'errore · puo", "perché · é · un'idea · un'errore · può", "perchè · è · un idea · un errore · puo'"],
        explanationAr: "في الإيطالية: perché بالنبرة الحادة، و un'idea تأخذ فاصلة لأنها مؤنثة، و un errore بلا فاصلة لأنها مذكرة، و può بنبرة على o.",
      },
    },
  },
  {
    lang: "pt",
    nameAr: "البرتغالية",
    pronounMatrix: {
      summaryAr: "الضمائر الكاملة في البرتغالية (وبالخصوص البرتغالية البرازيلية والأوروبية): comigo/consigo، والنكرة، والضمير a gente.",
      formulas: [
        { labelAr: "الفاعل والمباشر", pattern: "eu/me · você(tu)/te · ele(a)/o(a) · nós(a gente)/nos · eles/os(as)" },
        { labelAr: "الدمج مع com", pattern: "comigo (معي) · contigo (معك) · conosco (معنا) · consigo (معه/مع حضرتك)" },
        { labelAr: "الضمير الشائع a gente", pattern: "a gente = نحن (يتصرف معه الفعل بصيغة المفرد الغائب هو/هي!)" },
      ],
      examples: [
        { target: "A gente vai ao mercado agora; você vem conosco?", phonetic: "/a ˈʒẽtʃi vaj/", ar: "نحن ذاهبون إلى السوق الآن؛ هل تأتي معنا؟" },
        { target: "Esse casaco é seu ou meu?", phonetic: "/ˈesi kaˈzaku ɛ sew/", ar: "هل هذا المعطف لك أم لي؟" },
        { target: "Ninguém viu nada estranho por aqui.", phonetic: "/nĩˈɡẽj viw ˈnadɐ/", ar: "لم يرَ أحد أي شيء غريب هنا." },
      ],
      wrong: {
        wrong: "A gente vamos viajar amanhã com nós.",
        right: "A gente vai viajar amanhã conosco.",
        whyAr: "الضمير a gente يعادل نحن في المعنى لكنه يأخذ الفعل المفرد الغائب (vai)؛ ومع حرف الجر com نستخدم conosco.",
      },
      quiz: {
        promptAr: "اختر تصريف الفعل الصحيح بعد الضمير الدارج 'a gente': A gente ___ muito ontem.",
        correct: "trabalhou",
        distractors: ["trabalhamos", "trabalharam", "trabalhei"],
        explanationAr: "رغم أن معنى a gente هو 'نحن'، إلا أن قواعدياً يأخذ تصريف المفرد الغائب (ele/ela → trabalhou).",
      },
    },
    questionMatrix: {
      summaryAr: "تكوين الأسئلة في البرتغالية بالنبرة أو بـ É que...؟ والاختيار بين que و qual و حيثيات donde/aonde.",
      formulas: [
        { labelAr: "سؤال بلا قلب إلزامي", pattern: "Você mora aqui? · Você fala português? (بالنبرة الصاعدة!)" },
        { labelAr: "تأكيد السؤال بـ é que", pattern: "Onde é que fica o banco? · O que é que você quer?" },
        { labelAr: "التفريق المكاني", pattern: "Onde (ثبات) · Aonde (حركة نحو) · Donde / De onde (من أين)" },
      ],
      examples: [
        { target: "Onde fica a estação e aonde vocês vão depois?", phonetic: "/ˈõdʒi ˈfikɐ/", ar: "أين تقع المحطة وإلى أين أنتم ذاهبون بعد ذلك؟" },
        { target: "Qual é o seu sobrenome?", phonetic: "/kwaw ɛ u sew/", ar: "ما هو اسم عائلتك؟" },
        { target: "Você gostou do livro, não gostou?", phonetic: "/voˈse ɡosˈtow/", ar: "أعجبك الكتاب، أليس كذلك؟ (تذييل بتكرار الفعل!)" },
      ],
      wrong: {
        wrong: "Onde você vai agora? (مع فعل حركة) / Qué é seu nome?",
        right: "Aonde você vai agora? / Qual é o seu nome?",
        whyAr: "أفعال الحركة نحو وجهة (ir, chegar, levar) تأخذ Aonde لا Onde، وللسؤال عن الاسم نستخدم Qual é.",
      },
      quiz: {
        promptAr: "كيف تصاغ أسئلة التذييل (Tag Questions) في البرتغالية مثل 'تحدثتَ معه، أليس كذلك؟'؟",
        correct: "بتكرار نفس الفعل في التذييل (Você falou com ele, não falou?)",
        distractors: ["بإضافة word do/don't", "بوضع palabra quién في الآخر", "لا توجد أسئلة تذييلية في البرتغالية"],
        explanationAr: "في البرتغالية تكرر الفعل نفسه منفياً (أو تقول não é? / né?) في نهاية السؤال.",
      },
    },
    prepositionsMatrix: {
      summaryAr: "إدغام حروف الجر في البرتغالية (do, da, no, na, ao, à, pelo, pela) والتمييز بين em و por و para.",
      formulas: [
        { labelAr: "إدغامات إلزامية", pattern: "de+o=do · em+a=na · a+o=ao · a+a=à (Crase!) · por+o=pelo" },
        { labelAr: "النقل والأوقات", pattern: "de carro / de ônibus (بلا أداة!) | no sábado (يوم) · em maio (شهر)" },
        { labelAr: "حركة عابرة vs وجهة", pattern: "para (وجهة/مدة طويلة) vs a (زيارة عابرة) | por (مرور عبر)" },
      ],
      examples: [
        { target: "Vou à biblioteca de metrô pela manhã.", phonetic: "/vow a biblioteˈkɐ dʒi meˈtɾo/", ar: "أذهب إلى المكتبة بالمترو في الصباح." },
        { target: "O caderno está em cima da mesa no escritório.", phonetic: "/ĩ ˈsimɐ dɐ ˈmezɐ/", ar: "الدفتر فوق الطاولة في المكتب." },
        { target: "A reunião começa às nove horas.", phonetic: "/az ˈnɔvi ˈɔɾɐs/", ar: "يبدأ الاجتماع في الساعة التاسعة تماماً (a + as = às!)." },
      ],
      wrong: {
        wrong: "Vou em o Brasil de o avião e chego a as oito.",
        right: "Vou ao Brasil de avião e chego às oito.",
        whyAr: "em + o تُدمج إلى no ولكن الوجهة مع ir تأخذ ao، ووسائل النقل تُجرد من الأداة (de avião)، والساعة تأخذ Crase (às oito).",
      },
      quiz: {
        promptAr: "ما ناتج دمج حرف الجر por مع أداة التعريف المؤنثة a؟",
        correct: "pela",
        distractors: ["pora", "na", "à"],
        explanationAr: "por + o/a/os/as تُدمج إلى pelo, pela, pelos, pelas.",
      },
    },
    adjectivesAdverbs: {
      summaryAr: "تغيّر معنى الصفة بتقديمها أو تأخيرها، وصياغة التفضيل المطلق (-íssimo)، وتكوين الظرف بـ -mente.",
      formulas: [
        { labelAr: "تغير المعنى بالموقع", pattern: "um grande amigo (عظيم) vs um amigo grande (كبير الجثة) | pobre homem vs homem pobre" },
        { labelAr: "التفضيل المطلق", pattern: "-íssimo / -íssima (muito bom → ótimo | fácil → facílimo)" },
        { labelAr: "المقارنة الشاذة", pattern: "melhor (أفضل) · pior (أسوأ) · maior (أكبر) · menor (أصغر)" },
      ],
      examples: [
        { target: "A palestra foi interessantíssima e super clara.", phonetic: "/ĩteɾesɐ̃ˈtʃisimɐ/", ar: "كانت المحاضرة شيقة جداً وواضحة للغاية." },
        { target: "Ele resolveu o problema rapidamente e com calma.", phonetic: "/xapidaˈmẽtʃi/", ar: "حلّ المشكلة بسرعة وبهدوء." },
        { target: "Esta versão é muito melhor que a anterior.", phonetic: "/ˈmũjtu meˈʎɔʁ/", ar: "هذه النسخة أفضل بكثير من السابقة." },
      ],
      wrong: {
        wrong: "Este plano é mais bom do que o outro.",
        right: "Este plano é melhor do que o outro.",
        whyAr: "ممنوع قول mais bom أو mais ruim؛ الصيغة القياسية هي melhor و pior.",
      },
      quiz: {
        promptAr: "أي مقارنة صحيحة في البرتغالية لمعنى 'أكبر' و 'أسوأ'؟",
        correct: "maior / pior",
        distractors: ["mais grande / mais ruim", "grandíssimo / ruísimo", "melhor / menor"],
        explanationAr: "بدل mais + bom/mau/grande/pequeno نستخدم الصيغ غير القياسية melhor, pior, maior, menor.",
      },
    },
    aspectPastHabits: {
      summaryAr: "الفرق بين التام البسيط (Pretérito Perfeito) والناقص، واستمرار الماضي بـ estava + gerúndio (البرازيل) مقابل estava a + infinitivo (البرتغال).",
      formulas: [
        { labelAr: "العادة الماضية", pattern: "Imperfeito (-ava / -ia) أو costumava + Infinitivo" },
        { labelAr: "الاستمرار باللهجتين", pattern: "Estava estudando (BR) | Estava a estudar (PT)" },
        { labelAr: "الوقت المنقضي", pattern: "Faz três anos que moro aqui. (أعيش هنا منذ 3 سنوات - فعل faz مفرد دوماً!)" },
      ],
      examples: [
        { target: "Antes, eu costumava acordar às seis todos os dias.", phonetic: "/kosˈtumavɐ akoʁˈdaʁ/", ar: "في السابق، كنت أعتاد الاستيقاظ في السادسة كل يوم." },
        { target: "Faz dois meses que estamos trabalhando nesse livro.", phonetic: "/fajs dojs ˈmezis/", ar: "مضى شهران ونحن نعمل على هذا الكتاب." },
        { target: "Eu estava lendo quando você ligou.", phonetic: "/esˈtavɐ ˈlẽdu/", ar: "كنت أقرأ عندما اتصلتَ." },
      ],
      wrong: {
        wrong: "Fazem cinco anos que nos conhecemos.",
        right: "Faz cinco anos que nos conhecemos.",
        whyAr: "الفعل fazer عندما يعبر عن الزمن المنقضي يكون غير شخصي ويُلزَم بالإفراد دائماً (faz لا fazem).",
      },
      quiz: {
        promptAr: "أكمل جملة المدة الزمنية الصحيحة: ___ dez dias que não chove.",
        correct: "Faz",
        distractors: ["Fazem", "Fizeram", "Fará"],
        explanationAr: "تعبير الزمن fazer + مدة زمنية غير شخصي ولا يُجمع إطلاقاً: Faz dez dias / Faz anos.",
      },
    },
    quantifiersAgreement: {
      summaryAr: "المفرد/الجمع المعقد (الأسماء المنتهية بـ -ão، و -l، و -m) ومحددات الكمية (todo vs tudo, bastante vs bastantes).",
      formulas: [
        { labelAr: "طرق جمع -ão الثلاث", pattern: "-ões (coração→corações) · -ães (pão→pães) · -ãos (mão→mãos)" },
        { labelAr: "الجمع بـ -l و -m", pattern: "jornal→jornais · fácil→fáceis · viagem→viagens" },
        { labelAr: "todo vs tudo", pattern: "tudo (كل شيء - لا يتبعها اسم) vs todo/a/os/as (يتبعه اسم)" },
      ],
      examples: [
        { target: "Ele explicou tudo com muita clareza em todas as aulas.", phonetic: "/espliˈkow ˈtudu/", ar: "شرح كل شيء بوضوح شديد في جميع الدروس." },
        { target: "Temos bastantes motivos para comemorar hoje.", phonetic: "/basˈtɐ̃tʃis moˈtʃivus/", ar: "لدينا أسباب كثيرة كافية للاحتفال اليوم (صفة فتُجمع!)." },
        { target: "Comprei dois pães e três corações de chocolate.", phonetic: "/dojs pɐ̃js/", ar: "اشتريت رغيفَي خبز وثلاث قطع شوكولاتة." },
      ],
      wrong: {
        wrong: "Todo está bem e comprei dois pãos.",
        right: "Tudo está bem e comprei dois pães.",
        whyAr: "tudo تعني 'كل شيء' ضميراً مستقلاً، ولا تتصرف؛ وجمع pão هو pães.",
      },
      quiz: {
        promptAr: "اختر الضمير الصحيح لمعنى 'كل شيء جاهز': ___ está pronto.",
        correct: "Tudo",
        distractors: ["Todo", "Toda", "Todos"],
        explanationAr: "للمعنى المجرد 'كل شيء' دون اسم موصوف بعده نستخدم tudo دائماً.",
      },
    },
    prepositionalVerbs: {
      summaryAr: "حروف الجر الفعلية الدقيقة في البرتغالية (Regência verbal): assistir a مقابل ajudar a و esquecer vs esquecer-se de و gostar de.",
      formulas: [
        { labelAr: "تغيّر المعنى بـ a", pattern: "assistir ao filme (يشاهد فيلماً) vs assistir o paciente (يسعف/يعتني بمريض)" },
        { labelAr: "النسيان والتذكر", pattern: "esquecer algo (بلا حرف) | esquecer-se de algo (مع الضمير إلزامي de!)" },
        { labelAr: "تلازمات ثابتة", pattern: "precisar de · gostar de · concordar com · depender de · acreditar em" },
      ],
      examples: [
        { target: "Ontem assistimos a um documentário excelente.", phonetic: "/asisˈtʃimuz a ũ/", ar: "أمس شاهدنا فيلماً وثائقياً ممتازاً." },
        { target: "Não se esqueça de trazer seus documentos.", phonetic: "/nɐ̃w si esˈkesɐ dʒi/", ar: "لا تنسَ إحضار مستنداتك." },
        { target: "Você precisa acreditar em si mesmo.", phonetic: "/akɾedʒiˈtaʁ ĩ si/", ar: "عليك أن تؤمن بنفسك." },
      ],
      wrong: {
        wrong: "Gosto muito música e esqueci-me a chave.",
        right: "Gosto muito de música e esqueci-me da chave (أو esqueci a chave).",
        whyAr: "gostar يتلازم مع de، و esquecer-se يتطلب de مع الضمير الانعكاسي.",
      },
      quiz: {
        promptAr: "أي حرف جر يلي الفعل 'assistir' بمعنى 'يشاهد' في البرتغالية المعيارية؟",
        correct: "a (assistir ao jogo)",
        distractors: ["de", "em", "com"],
        explanationAr: "الفعل assistir بمعنى المشاهدة أو الحضور يتعدى بحرف الجر a (فيصبح ao أمام المذكر و à أمام المؤنث).",
      },
    },
    adverbialClauses: {
      summaryAr: "استخدام Futuro do Subjuntivo الذهبي في الروابط الزمنية والشرطية (quando, se, assim que, enquanto) والاستدراك بـ embora + Subjuntivo.",
      formulas: [
        { labelAr: "مستقبل الشرط والزمن (يميز البرتغالية!)", pattern: "quando / se / assim que + Futuro do Subjuntivo (fizer, for, tiver, vier)" },
        { labelAr: "الاستدراك + Subjuntivo", pattern: "embora / mesmo que / ainda que + Presente/Imperf. do Subjuntivo" },
        { labelAr: "الغاية", pattern: "para que / a fim de que + Subjuntivo" },
      ],
      examples: [
        { target: "Quando você tiver tempo, me avise, por favor.", phonetic: "/ˈkwɐ̃du voˈse tʃiˈvɛʁ/", ar: "عندما يتوفر لديك وقت، أخبرني من فضلك (tiver = Futuro do Subj!)." },
        { target: "Se nós formos cedo, pegaremos bons lugares.", phonetic: "/si nɔs ˈfoʁmus/", ar: "إذا ذهبنا مبكراً، سنحجز أماكن جيدة." },
        { target: "Embora esteja chovendo, o evento continua.", phonetic: "/ĩˈbɔɾɐ esˈteʒɐ ʃoˈvẽdu/", ar: "رغم أنها تمطر، تستمر الفعالية." },
      ],
      wrong: {
        wrong: "Quando você terá tempo, fale comigo. / Embora está frio...",
        right: "Quando você tiver tempo, fale comigo. / Embora esteja frio...",
        whyAr: "بعد quando و se للمستقبل تلزم البرتغالية صيغة Futuro do Subjuntivo (tiver/fizer/puder)، وبعد embora يلزم Presente do Subjuntivo.",
      },
      quiz: {
        promptAr: "ما الزمن الفريد الذي تشتهر به البرتغالية بعد 'quando' و 'se' عند الحديث عن المستقبل؟",
        correct: "Futuro do Subjuntivo (مثل fizer, for, vier)",
        distractors: ["Futuro do Presente", "Pretérito Mais-que-perfeito", "Gerúndio composto"],
        explanationAr: "تنفرد البرتغالية بوجود Futuro do Subjuntivo المستعمل يومياً بعد se و quando للمستقبل.",
      },
    },
    wishesConditionals: {
      summaryAr: "صيغ التمني بـ Tomara que / Quem me dera، وحذف/تقديم المصدر الشخصي (Infinitivo Pessoal!) في التراكيب الشرطية.",
      formulas: [
        { labelAr: "تمني Tomara que", pattern: "Tomara que + Pres./Imperf. do Subjuntivo (يا ليت / عسى)" },
        { labelAr: "المصدر الشخصي الفريد!", pattern: "Para nós fazermos · Antes de eles saírem · Ao chegarem (يُصرف المصدر مع الفاعل!)" },
        { labelAr: "شرط ما لم", pattern: "a menos que / a não ser que / contanto que + Subjuntivo" },
      ],
      examples: [
        { target: "Tomara que tudo dê certo na entrevista!", phonetic: "/toˈmaɾɐ ki ˈtudu de ˈsɛʁtu/", ar: "عسى أن يسير كل شيء على ما يرام في المقابلة!" },
        { target: "Eles esperaram para nós terminarmos o trabalho.", phonetic: "/ˈpaɾɐ nɔs teʁmiˈnaʁmus/", ar: "انتظروا لكي نُنهي نحن العمل (مصدر مصروف للجمع!)." },
        { target: "Ao saírem da sala, apaguem as luzes.", phonetic: "/aw saˈiɾẽj/", ar: "عند خروجكم من القاعة، أطفئوا الأضواء." },
      ],
      wrong: {
        wrong: "Tomara que vai chover amanhã. / Sem eles saber o caminho...",
        right: "Tomara que chova amanhã. / Sem eles saberem o caminho...",
        whyAr: "بعد Tomara que يأتي الـ Subjuntivo، وعند اختلاف الفاعل مع حرف الجر (sem/para/de) يصرف المصدر الشخصي (saberem).",
      },
      quiz: {
        promptAr: "لماذا نقول 'para nós irmos' بدلاً من 'para nós ir' في البرتغالية؟",
        correct: "لوجود قاعدة المصدر الشخصي (Infinitivo Pessoal) عند توضيح فاعل غير المفرد",
        distractors: ["لأن para حرف عطف يجمع الفعل", "إنه خطأ شائع لا يُكتب", "لأنها صيغة ماضٍ ناقص"],
        explanationAr: "من ميزات البرتغالية البديعة تصريف المصدر نفسه بلواحق (-mos / -em) لتحديد فاعله بوضوح.",
      },
    },
    verbPatternsEmphasis: {
      summaryAr: "تصريف الأفعال المساعدة المركبة مع ضمائر المفعول (Próclise, Ênclise, Mesóclise) والفرق بين ser و estar و ficar.",
      formulas: [
        { labelAr: "مواضع الضمير حول الفعل", pattern: "Próclise (بعد النفي والربط: Não me diga) | Ênclise (بداية الجملة الرسمية: Diga-me)" },
        { labelAr: "فعل التغير والتحول", pattern: "ficar + صفة/مشاعر/حالة (Fiquei feliz / Fica aqui) vs estar vs ser" },
        { labelAr: "Mesóclise الأدبية", pattern: "Dar-te-ei / Far-se-á (الضمير في وسط الفعل المستقبلي)" },
      ],
      examples: [
        { target: "Não se preocupe; tudo vai ficar bem.", phonetic: "/nɐ̃w si pɾeoˈkupi/", ar: "لا تقلق؛ كل شيء سيصبح بخير." },
        { target: "Entregaram-lhe o relatório pela manhã.", phonetic: "/ẽtɾeˈɡaɾɐ̃w ʎi/", ar: "سلّموا له التقرير في الصباح (Ênclise في بداية الجملة)." },
        { target: "Ele ficou surpreso com o resultado final.", phonetic: "/fiˈkow suʁˈpɾezu/", ar: "أصيب بالدهشة من النتيجة النهائية." },
      ],
      wrong: {
        wrong: "Não diga-me isso! (في المعيارية المكتوبة)",
        right: "Não me diga isso!",
        whyAr: "وجود أداة النفي (não, nunca) أو الضمائر الموصولة يجذب الضمير قبل الفعل وجوباً (Próclise).",
      },
      quiz: {
        promptAr: "أين يوضع ضمير المفعول في الكتابة البرتغالية القياسية إذا سبقت الفعل أداة نفي مثل nunca أو não؟",
        correct: "قبل الفعل مباشرة (Próclise): Não te vi",
        distractors: ["بعد الفعل دائماً", "في نهاية الجملة", "يُحذف الضمير مع النفي"],
        explanationAr: "الكلمات الجاذبة مثل não, nunca, sempre, que, se تجبر الضمير على التقدم قبل الفعل.",
      },
    },
    wordFormationMorphology: {
      summaryAr: "لواحق الصرف البرتغالية القياسية (-ção, -dade, -mento, -izar) وأسلوب التصغير الودي الحميمي (-inho/-zinho).",
      formulas: [
        { labelAr: "لواحق الأسماء المجردة", pattern: "-ção / -são · -dade / -idade · -mento · -eza · -ismo" },
        { labelAr: "التصغير التوددي (Diminutivo)", pattern: "-inho (rapazinho) · -zinho (cafezinho, devagarzinho - بعد صائت أنفي أو آخر منبر)" },
        { labelAr: "ظرف المصاحبة والطريقة", pattern: "-mente (facilmente, naturalmente)" },
      ],
      examples: [
        { target: "Aceita um cafezinho quentinho feito na hora?", phonetic: "/kafeˈzĩɲu kẽˈtʃĩɲu/", ar: "هل تقبل فنجان قهوة صغير دافئ طازج للتو؟" },
        { target: "A organização e a pontualidade fazem a diferença.", phonetic: "/ɔʁɡanizaˈsɐ̃w/", ar: "التنظيم والالتزام بالمواعيد يصنعان الفارق." },
        { target: "Precisamos modernizar o atendimento.", phonetic: "/modeʁniˈzaʁ/", ar: "نحتاج إلى تحديث خدمة العملاء." },
      ],
      wrong: {
        wrong: "Quero um caféinho e um pãoinho.",
        right: "Quero um cafezinho e um pãozinho.",
        whyAr: "الكلمات المنتهية بصائت منبور أو غنّي (café, pão, irmão) تأخذ لاحقة التصغير -zinho لا -inho.",
      },
      quiz: {
        promptAr: "ما لاحقة التصغير الصحيحة بعد الكلمات المنتهية بصائت أنفي أو نبر أخير مثل 'irmão' و 'café'؟",
        correct: "-zinho / -zinha (irmãozinho, cafezinho)",
        distractors: ["-inho", "-ito", "-ón"],
        explanationAr: "تستوجب قواعد الصرف البرتغالية ربط حرف الوصل z عند نهاية الكلمة بنبر أو غنة.",
      },
    },
    punctuationMechanics: {
      summaryAr: "الترقيم وعلامات التشكيل البرتغالية بعد الإصلاح الإملائي (Acordo Ortográfico): acento agudo/circunflexo، الـ Cedilha (ç)، والـ Crase (à).",
      formulas: [
        { labelAr: "الشَدّات الثلاث والغنة", pattern: "á/é/ó (مفتوح: café) · â/ê/ô (مغلق: você) · ã/õ (أنفي: não, lições)" },
        { labelAr: "قاعدة ç (Cê-cedilha)", pattern: "تُكتب ç قبل a/o/u فقط (coração, aço) ولا تُكتب أبداً في بداية الكلمة أو قبل e/i!" },
        { labelAr: "قاعدة الـ Crase (à)", pattern: "تقع قبل أسماء مؤنثة بعد حرف الجر a، ولا تقع قبل فعل أو مذكر أو ضمير!" },
      ],
      examples: [
        { target: "Ele chegou à cidade e foi direto à praça central.", phonetic: "/ʃeˈɡow a siˈdadʒi/", ar: "وصل إلى المدينة وتوجه مباشرة إلى الساحة المركزية." },
        { target: "Esta página tem ótimas sugestões para começar.", phonetic: "/suʒesˈtõjs/", ar: "هذه الصفحة تحتوي على اقتراحات رائعة للبدء." },
        { target: "Atenção: proibido estacionar em frente à garagem.", phonetic: "/atẽˈsɐ̃w/", ar: "انتبه: ممنوع الوقوف أمام المرآب." },
      ],
      wrong: {
        wrong: "Começamos à trabalhar cedo. / Çapato novo. / Ele tem muita paciencia.",
        right: "Começamos a trabalhar cedo. / Sapato novo. / Ele tem muita paciência.",
        whyAr: "ممنوع وضع Crase (à) قبل الأفعال، وممنوع بدء الكلمة بـ ç، و paciência تأخذ شدة مائلة ê مغلقة.",
      },
      quiz: {
        promptAr: "أي خيار يمنعه الإملاء البرتغالي منعاً باتاً؟",
        correct: "وضع Crase (à) قبل فعل في المصدر مثل 'começar à falar'",
        distractors: ["وضع Crase قبل اسم مؤنث مثل 'vou à escola'", "وضع ç قبل a مثل 'coração'", "وضع ~ على õ مثل 'limões'"],
        explanationAr: "لا يجوز استخدام à (التي هي إدغام حرف الجر a + أداة المؤنث a) قبل الأفعال لأن الأفعال لا تأخذ أداة تعريف.",
      },
    },
  },
];

export const CORE_GLOBAL_GRAMMAR_A: Record<string, GrammarRule[]> = Object.fromEntries(
  PACKS.map((p) => [p.lang, buildGrammarSupplements(p)]),
);
