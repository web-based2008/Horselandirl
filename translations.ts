/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface TranslationSet {
  navAbout: string;
  navTrails: string;
  navMeetHorses: string;
  navCalculator: string;
  navReviews: string;
  navBookNow: string;
  
  heroSub: string;
  heroTitleMain: string;
  heroTitleSub: string;
  heroDesc: string;
  heroDiscover: string;

  aboutCategory: string;
  aboutTitle: string;
  aboutDropcapLabel: string;
  aboutText1: string;
  aboutText2: string;

  farmSectionCategory: string;
  farmSectionTitle: string;
  farmSectionDesc1: string;
  farmSectionDesc2: string;

  interactiveTrailsTitle: string;
  interactiveTrailsDesc: string;
  trailNameVourvoulos: string;
  trailNameCanyon: string;
  trailNameSunset: string;
  trailDistance: string;
  trailDuration: string;
  trailHighlight: string;
  trailSelectorTitle: string;

  horsesTitle: string;
  horsesDesc: string;
  horseMatchBtn: string;
  horseLevelLabel: string;
  horseLevelBeg: string;
  horseLevelInt: string;
  horseLevelExp: string;
  horseTraitLeader: string;
  horseTraitGentle: string;
  horseTraitPlayful: string;
  horseTraitCalm: string;

  calculatorTitle: string;
  calculatorDesc: string;
  calcRidersLabel: string;
  calcTourLabel: string;
  calcTypeLabel: string;
  calcTypeShared: string;
  calcTypePrivate: string;
  calcTotal: string;
  calcSubTotal: string;
  calcDiscount: string;
  calcSubmitBtn: string;
  calcSuccessMsg: string;

  locationCategory: string;
  locationTitle: string;
  locationDesc1: string;
  locationDesc2: string;
  locationAddress: string;
  locationMapLabel: string;

  faqCategory: string;
  faqTitle: string;
  faq1Q: string;
  faq1A: string;
  faq2Q: string;
  faq2A: string;
  faq3Q: string;
  faq3A: string;

  reviewsCategory: string;
  reviewsTitle: string;
  reviewsDesc: string;
  review1Text: string;
  review1Author: string;
  review2Text: string;
  review2Author: string;
  review3Text: string;
  review3Author: string;
  review4Text: string;
  review4Author: string;

  pricingCategory: string;
  pricingTitle: string;
  pricingDesc: string;
  pricePerPerson: string;
  pricePrivateLabel: string;
  priceGroupLabel: string;

  contactCategory: string;
  contactTitle: string;
  contactSubtitle: string;
  contactPhoneLabel: string;
  contactEmailLabel: string;
  contactAddressLabel: string;
  contactSocialsLabel: string;
  contactWhatsAppTip: string;

  footerTitle: string;
  footerDesc: string;
  footerNote: string;
}

export const translations: Record<'en' | 'el' | 'ar', TranslationSet> = {
  ar: {
    navAbout: "مزرعتنا",
    navTrails: "مسارات الركوب",
    navMeetHorses: "خيولنا النبيلة",
    navCalculator: "حساب التكلفة",
    navReviews: "التقييمات",
    navBookNow: "احجز الآن",
    
    heroSub: "سانتوريني • اليونان",
    heroTitleMain: "هيرسلاند سانتوريني",
    heroTitleSub: "جولات فروسية حصريّة وملاذ إنقاذ الخيول",
    heroDesc: "اختبر روعة المناظر الطبيعية البركانية البرية، والمعالم التاريخية لشواطئ الرمال السوداء المهيبة في سانتوريني فوق صهوة خيولنا الرائعة والأليفة والمدربة بعناية فائقة.",
    heroDiscover: "استكشف المسارات القديمة",

    aboutCategory: "المزرعة وملجأ الخيول",
    aboutTitle: "ملاذ أصيل وجمعية إنقاذ في سانتوريني",
    aboutDropcapLabel: "ت",
    aboutText1: "قع مزرعة هيرسلاند (Horseland) في قرية فُورفُولوس الهادئة والخلابة بسانتوريني. المزرعة ليست مجرد مركز لتعليم ركوب الخيل، بل هي ملجأ ومحمية طبيعية لعلاج وتأهيل الخيول التي تم إنقاذها، حيث يتجلى الشغف المطلق بالطبيعة وحسن الضيافة اليونانية الأصيلة والرفق بالحيوان في أروع صوره.",
    aboutText2: "سواء كنت فارساً متمرساً يتوق لعدو حماسي مثير بمحاذاة الشاطئ تحت نسمات الآمواج، أو كنت مبتدئاً تبحث عن نزهة هادئة وآمنة رفقة خيل لطيف لمشاهدة الغروب الأسطوري لسانتوريني، فإن فريقنا يصمم رحلتك بشكل خاص وشخصي يناسب تطلعاتك.",

    farmSectionCategory: "حياة الخيول ورعايتها",
    farmSectionTitle: "روح الفروسية البيئية والرفق الحيواني",
    farmSectionDesc1: "تطل مزرعتنا على الساحل الشمالي الشرقي البري لسانتوريني حيث تهب نسائم البحر محملة بعبير الزعتر البري والكروم. تعيش جميع خيولنا في بيئة فسيحة مجهزة تضمن لها الحركة والحرية وتواصلها مع القطيع، تحت إشراف طبي بطري متطور ووفقاً لأرقى معايير الرفق بالحيوان والأخلاقيات البيئية.",
    farmSectionDesc2: "نحن نؤمن بالتفاهم المشترك والانسجام التام بين الفارس والحصان. لا نتبع أساليب ترويض قاسية أبداً؛ بل نركز تماماً على بناء الاحترام والروابط العاطفية والثقة المتبادلة لجعل مغامرة ركوب الخيل تجربة وجدانية غامرة وصالحة للعائلات والأفراد على حد سواء.",

    interactiveTrailsTitle: "تفاعلي: اختر مسار رحلتك في سانتوريني",
    interactiveTrailsDesc: "انقر على المسارات المختلفة لاستكشاف تفاصيل الرحلات. تعرف على المسافات، والمعالم الطبيعية الخلابة، ونوع التضاريس التي تناسب شغفك ومستوى مهارتك.",
    trailNameVourvoulos: "مسار شاطئ بحر إيجة الأسود",
    trailNameCanyon: "مسار الوادي والشق البركاني القديم",
    trailNameSunset: "مسار قمة جبل فُورفُولوس والغروب الذهبي",
    trailDistance: "المسافة",
    trailDuration: "المدة",
    trailHighlight: "المعالم البارزة والمحطات",
    trailSelectorTitle: "تفاصيل المسار المحدد",

    horsesTitle: "تعرف على عائلتنا النبيلة من الخيول",
    horsesDesc: "خيولنا الرائعة والودودة تم إنقاذها أو ولدت في مزرعتنا وتدربت بلطف تام. اختر حصانك بناءً على مستوى خبرتك في الركوب.",
    horseMatchBtn: "اختبار تفاعلي لمطابقة الفارس بالحصان الأنسب",
    horseLevelLabel: "تصفية الخيول حسب مستوى الفارس:",
    horseLevelBeg: "مثالي للمبتدئين تماماً",
    horseLevelInt: "مستوى متوسط",
    horseLevelExp: "للمحترفين وأصحاب الخبرة",
    horseTraitLeader: "قائد القطيع النبيل • مستكشف مهيب جريء",
    horseTraitGentle: "عملاق لطيف مسالم • خيل رائع للعلاج بالركوب",
    horseTraitPlayful: "نشيط ومرح للغاية • محب لعدو الشاطئ المبهج",
    horseTraitCalm: "حارس هادئ صبور • ثابت ومثالي للأطفال والمخاوف الأولى",

    calculatorTitle: "حاسبة الأسعار التقديرية التفاعلية",
    calculatorDesc: "احسب تكلفة جولتك بشكل فوري وواضح ومضمون مباشرة من المزرعة دون أي تلاعب بيئي أو رسوم إضافية مخفية. يذهب ريع هذه الجولات لإنقاذ الخيول المحلية.",
    calcRidersLabel: "عدد الفرسان والزوار",
    calcTourLabel: "اختر مسار الجولة المرغوبة",
    calcTypeLabel: "تصنيف ونوع جولة الركوب",
    calcTypeShared: "جولة مشتركة وممتعة ضمن مجموعة صغيرة",
    calcTypePrivate: "جولة خاصة وحصرية (مع جلسة تصوير فوتوغرافي كاملة)",
    calcTotal: "التكلفة الإجمالية التقديرية",
    calcSubTotal: "المجموع الفرعي",
    calcDiscount: "تم تطبيق خصم المجموعات (خصم 10% لعدم 4 فرسان أو أكثر)",
    calcSubmitBtn: "بدء التنسيق وحجز الموعد بأمان كامل",
    calcSuccessMsg: "شكراً جزيلًا لتواصلك! تم حفظ تقدير رحلتك وقيمتها بنجاح. سيتصل بك فريق الاستقبال اليوناني هاتفياً أو عبر الوتساب لتأكيد موعدك وتنسيق التفاصيل الخاصة بجولتك.",

    locationCategory: "قم بزيارتنا في اليونان",
    locationTitle: "موقع وإحداثيات هيرسلاند في سانتوريني",
    locationDesc1: "نحن نقع في قرية فورفولوس الهادئة والتقليدية، على بعد 10 دقائق فقط من العاصمة فيرا، وبعيداً عن صخب وتدافع السياح. موقعنا يمثل نقطة انطلاق مثالية للوصول بسلام وسرعة إلى شط البحر والشقوق الصخرية البركانية المذهلة.",
    locationDesc2: "ترشدكم خرائطنا وعناويننا المطبوعة عبر الممرات الريفية القديمة، لتصلوا مباشرة إلى شاطئ بحر إيجة النقي والوديان الجبلية البركانية المحفورة بالصخور الطبيعية المتراصة.",
    locationAddress: "مزرعة هورس لاند (Horseland)، قرية فُورفُولوس، سانتوريني 84700، اليونان (Firostefani / Vourvoulos, Santorini)",
    locationMapLabel: "رابط خرائط جوجل المباشر وموقعنا على الخارطة",

    faqCategory: "الأسئلة الشائعة",
    faqTitle: "كل ما تود معرفته عن جولتك الاستثنائية معنا",
    faq1Q: "هل أحتاج إلى خبرة سابقة في ركوب الخيل؟",
    faq1A: "لا داعي للقلق على الإطلاق. أكثر من 70% من ضيوفنا الكرام يركبون الخيل للمرة الأولى في حياتهم. نحن نوفر خيولاً بالغ اللطف والهدوء ومدربة جيداً، بالإضافة إلى خوذات وقفازات الحماية وتدريب تفصيلي آمن قبل بدء الجولة.",
    faq2Q: "ما هي الشروط والحد الأقصى للوزن المسموح به؟",
    faq2A: "للحفاظ التام على صحة سلامة خيولنا النبيلة، يبلغ الوزن الأقصى المسموح به لإمتطاء الخيل 95 كيلوغراماً (210 أرطال). ويجب أن يكون عمر الفارس 6 سنوات على الأقل ليركب حصانه الخاص بمفرده.",
    faq3Q: "ما هو اللباس المناسب الذي يجب ارتداؤه؟",
    faq3A: "ننصح بشدة بارتداء السراويل الطويلة أو الجينز لتجنب الاحتكاك والحساسية مع السرج، وحذاء مغلق بالكامل (حذاء رياضي أو جزمة خفيفة). من الأفضل تجنب الصنادل والنعال أو الكعب العالي.",

    reviewsCategory: "آراء وتقييمات زوارنا الكرام",
    reviewsTitle: "تقييمات حية وصادقة من خرائط جوجل وترب أدفايزر",
    reviewsDesc: "نفخر بحصولنا على تقييم 5 نجوم من مئات الزوار من جميع أنحاء العالم. إليك آراء بعض ضيوفنا الكرام بعد جولات ركوب الخيل معنا بكل صدق وأمانة:",
    review1Text: "تجربة لا تنسى على الإطلاق! الخيول في غاية الصحة والجمال والهدوء الواضح. المرشدون كانوا لطفاء واصطحبونا عبر مسار الوادي البركاني الساحر حتى وصلنا للشاطئ. كان هذا هو الجزء الأجمل في زيارتنا لسانتوريني وعائلتنا أحبته بالكامل!",
    review1Author: "سارة ميتشل - لندن (تقييم 5 نجوم على Google Maps)",
    review2Text: "مكان رائع بحق، إنه ملجأ إنقاذ حقيقي ورائع للحيوانات! هؤلاء الناس مخلصون جداً ويقدمون عملاً نبيلاً لرعاية وحماية الخيول الضالة والمصابة بتمويل ذاتي من الجولات. جولة الغروب كانت ساحرة، والخدمة كانت 10 من 10.",
    review2Author: "جون ديفيس - نيويورك (تقييم 5 نجوم على TripAdvisor)",
    review3Text: "يا لها من جولة رائعة تفوق الوصف! ركوب الخيل على طول رمال الشاطئ السوداء ومشاهدة أمواج بحر إيجة مذهل. الخيول هادئة وتستجيب بلطف شديد ومناسبة جداً للأطفال للمبتدئين.",
    review3Author: "أحمد التميمي - الرياض (تقييم 5 نجوم على Google Maps)",
    review4Text: "الأجواء هادئة والخيول منتقاة بعناية ولطيفة للغاية. من الأمور التي تجعلك سعيداً هو معرفة أن ريع هذه الجولات يذهب بالكامل لتمويل ملجأ إنقاذ الخيول والرفق بالحيوان في سانتوريني. أوصي بشدة بمسار قمة الجبل والغروب الأسطوري الفائق الجمال!",
    review4Author: "إيما لوران - باريس (تقييم 5 نجوم على Google Maps)",

    pricingCategory: "قائمة الأسعار والخيارات الرسمية لعام 2026",
    pricingTitle: "جولات ركوب الخيل المتاحة وأسعارها الشفافة",
    pricingDesc: "أسعار واضحة وتنافسية لرحلات لا تُنسى في تضاريس سانتوريني الفريدة. يذهب ريع جولات الفروسية لتمويل علاج وإطعام الخيول التي تم إنقاذها.",
    pricePerPerson: "للشخص الواحد",
    pricePrivateLabel: "جولة خاصة حصرية",
    priceGroupLabel: "جولة مشتركة بمجموعات صغيرة",

    contactCategory: "تواصل معنا مباشرة عبر القنوات الرسمية",
    contactTitle: "قنوات التواصل الرسمية لهيرسلاند سانتوريني",
    contactSubtitle: "ابحث وتأكد من قنواتنا الرسمية المأخوذة من خرائط جوجل وموقعنا، تواصل مباشرة معنا لتأكيد حجزك وطلب استفساراتك دون أي وسيط مالي.",
    contactPhoneLabel: "أرقام الهاتف المباشرة (رقمي المزرعة المعتمدين)",
    contactEmailLabel: "البريد الإلكتروني للعمليات الرسمي",
    contactAddressLabel: "العنوان الرسمي المسجل بالخرائط",
    contactSocialsLabel: "صفحات وحسابات التواصل الاجتماعي الموثقة لديهم",
    contactWhatsAppTip: "يدعم الاتصال الهاتفي والمراسلة المباشرة عبر واتساب!",

    footerTitle: "هيرسلاند سانتوريني • جولات الخيول البيئية",
    footerDesc: "جولات فروسية فاخرة في سانتوريني، ملجأ إنقاذ الخيول، وكرم الضيافة اليونانية الدافئة الأصيلة.",
    footerNote: "© 2026 مزرعة هورس لاند (Horseland Santorini Rescue Sanctuary). جميع الحقوق محفوظة بشكل موثق. قرية فُورفُولوس، سانتوريني، اليونان."
  },
  en: {
    navAbout: "Our Farm",
    navTrails: "Riding Trails",
    navMeetHorses: "Our Horses",
    navCalculator: "Booking Estimator",
    navReviews: "Guest Reviews",
    navBookNow: "Reserve Now",
    
    heroSub: "SANTORINI • GREECE",
    heroTitleMain: "Horseland Santorini",
    heroTitleSub: "Exclusive Horse Riding & Rescue Sanctuary",
    heroDesc: "Experience the wild volcanic landscapes, traditional paths, and majestic black sand beaches of Santorini from the saddle of our loved and gently trained rescue horses.",
    heroDiscover: "EXPLORE TRAILS",

    aboutCategory: "THE FARM",
    aboutTitle: "An Authentic Santorini Refuge & Rescue Haven",
    aboutDropcapLabel: "N",
    aboutText1: "Nestled in the quiet, volcanic village of Vourvoulos, Santorini, Horseland is not just an equestrian center—it is a non-profit sanctuary where nature, Greek hospitality, and majestic horses meet with pure passion. Our family-run rescue farm is dedicated to rescuing injured/abandoned animals and providing a peaceful ecological heaven.",
    aboutText2: "Whether you are a seasoned rider striving for a thrilling beach gallop, or a complete beginner seeking a safe, gentle walk under the epic Greek sunset, our team creates custom-tailored journeys through high volcanic canyons, deep-rooted vineyards, and pristine Aegean shores.",

    farmSectionCategory: "THE EQUINE LIFE",
    farmSectionTitle: "The Vourvoulos Equestrian & Rescue Spirit",
    farmSectionDesc1: "Our farm overlooks the wild, untouched northeastern coast of Santorini. Here, dry volcanic winds carry the scent of thyme and grapes. Each of our horses lives in spatial luxury, socialized in herds, and nurtured with the highest veterinary and bio-ethical standards.",
    farmSectionDesc2: "We believe in a harmonious relationship between rider and horse. We do not use aggressive training techniques; instead, we focus on connection, posture, and mutual trust to make your equestrian trip truly emotional, safe, and family-friendly.",

    interactiveTrailsTitle: "Interactive: Choose Your Santorini Route",
    interactiveTrailsDesc: "Click the routes below to explore our majestic trails. Discover distances, volcanic sights, and choose the terrain that suits your soul.",
    trailNameVourvoulos: "Aegean Black Sand Beach Trail",
    trailNameCanyon: "Volcanic Canyon Route & Gorges",
    trailNameSunset: "Vourvoulos Peak Sunset Flight",
    trailDistance: "Distance",
    trailDuration: "Duration",
    trailHighlight: "Highlights",
    trailSelectorTitle: "Selected Trail Details",

    horsesTitle: "Meet Our Rescue Horse Family",
    horsesDesc: "Our horses are selected for their gentle temperaments and deep social bonding. Filter by your confidence level to find your riding partner.",
    horseMatchBtn: "Interactive Horse Matching Quiz",
    horseLevelLabel: "Filter by Riding Level:",
    horseLevelBeg: "Beginner Friendly",
    horseLevelInt: "Intermediate Rider",
    horseLevelExp: "Experienced Only",
    horseTraitLeader: "Herd Leader • Majestic Wanderer",
    horseTraitGentle: "Gentle Giant • Therapy Rescue Horse",
    horseTraitPlayful: "Playful Mascot • Energetic Runner",
    horseTraitCalm: "Patient Guardian • Perfectly Steady",

    calculatorTitle: "Interactive Booking Estimator",
    calculatorDesc: "Plan your equestrian journey. Customize your options below to calculate instant rates and construct your dream package. Every booking funds the shelter.",
    calcRidersLabel: "Number of Riders",
    calcTourLabel: "Select Your Riding Trail",
    calcTypeLabel: "Experience Type",
    calcTypeShared: "Shared Small Group Tours",
    calcTypePrivate: "Exclusively Private Tour (with photography)",
    calcTotal: "Total Estimated Cost",
    calcSubTotal: "Subtotal",
    calcDiscount: "Group Discount Applied (10% off for 4+ riders)",
    calcSubmitBtn: "Initialize Secure Inquiry",
    calcSuccessMsg: "Thank you! Your estimation is saved. Our host will contact you shortly via phone/WhatsApp to lock in your desired time slot.",

    locationCategory: "VISIT US IN GREECE",
    locationTitle: "Locating Horseland Santorini on Google Maps",
    locationDesc1: "We are situated in Vourvoulos, a charming and quiet village just 10 minutes from Fira, but separated from the crowded tourist trails. It is the perfect starting point to reach the coastal sands of the east.",
    locationDesc2: "Our maps trace pathways through historic stone-carved tracks, leading directly to the stunning sea and deep volcanic gorges.",
    locationAddress: "Horseland Farm, Vourvoulos Village, Santorini 84700, Greece (Firostefani / Vourvoulos, Santorini)",
    locationMapLabel: "Interactive Google Maps Location Integration",

    faqCategory: "COMMON INQUIRIES",
    faqTitle: "Frequently Asked Questions",
    faq1Q: "Do I need prior horse riding experience?",
    faq1A: "Absolutely not. More than 70% of our guests have never ridden a horse. We provide safety gloves, helmets, full training, and match you with our most patient horses.",
    faq2Q: "What are the requirements and weight limits?",
    faq2A: "For the safety of our horses, we have a maximum weight limit of 95kg (210 lbs). Riders must be at least 6 years old to ride on their own horse.",
    faq3Q: "How should I dress for the tour?",
    faq3A: "We highly recommend long trousers or jeans to prevent saddle friction, and closed-toe shoes (sneakers or boots). Avoid sandals or high-heeled shoes.",

    reviewsCategory: "OUR REPUTATION IN REVIEWS",
    reviewsTitle: "Genuine Guest Experiences on Google & TripAdvisor",
    reviewsDesc: "We take immense pride in maintaining a near-perfect 5-star rating from hundreds of equestrian adventurers. Here is what they say about their magical visits:",
    review1Text: "An amazing experience! The horses are so well-cared for, healthy, and happy. The guides were patient and friendly. We rode through the canyon and up to Vourvoulos beach. Truly the highlight of our trip to Santorini!",
    review1Author: "Sarah Mitchell - London (5-Star Google Maps Review)",
    review2Text: "This is an extraordinary animal rescue sanctuary. Agapi and her team do a wonderful job rescuing horses and giving them a second chance at life. The sunset ride was magnificent, 10/10!",
    review2Author: "John Davis - New York (5-Star TripAdvisor Review)",
    review3Text: "Stunning scenery, peaceful environment, and the gentlest horses. It's so heartening to know that this tour directly funds the horse rescue shelter. Highly recommend the sunset trail!",
    review3Author: "Ahmed Al-Tamimi - Riyadh (5-Star Google Maps Review)",
    review4Text: "Stunning environment, beautiful horses, and amazing care. Learning that all revenues go back directly to support local injured/neglected equines made a deep imprint. Beautiful trails!",
    review4Author: "Emma Laurent - Paris (5-Star Google Maps Review)",

    pricingCategory: "TOUR EXCURSIONS & DOCUMENTED FEES",
    pricingTitle: "Official 2026 Flat Riding Tour Pricing",
    pricingDesc: "Uncomplicated, transparent, and fair pricing. Every booking supports the rehabilitation, health checkups, and nutritional supplies of our rescued horses.",
    pricePerPerson: "per person",
    pricePrivateLabel: "Private Excursion",
    priceGroupLabel: "Shared Group Excursion",

    contactCategory: "OFFICIAL CONTACT CHANNELS",
    contactTitle: "Verified Contact Directory (Google Maps Sourced)",
    contactSubtitle: "Direct communication channels. Get in touch with Agapi and the team with confidence. No third-party commissions or markups.",
    contactPhoneLabel: "Direct Phone Mappings",
    contactEmailLabel: "Direct Email Correspondence",
    contactAddressLabel: "Equestrian Farm Address",
    contactSocialsLabel: "Official Social Accounts",
    contactWhatsAppTip: "Supports direct cellular calls and instant WhatsApp chats!",

    footerTitle: "Horseland Santorini",
    footerDesc: "Established luxury equine tours, animal rescue farm, and authentic Greek hospitality.",
    footerNote: "© 2026 Horseland Farm Santorini Rescue Sanctuary. All rights rights reserved. Located in Vourvoulos, Santorini, Greece."
  },
  el: {
    navAbout: "Η Φάρμα μας",
    navTrails: "Διαδρομές Ιππασίας",
    navMeetHorses: "Τα Άλογά μας",
    navCalculator: "Υπολογισμός Κόστους",
    navReviews: "Κριτικές",
    navBookNow: "Κάντε Κράτηση",
    
    heroSub: "ΣΑΝΤΟΡΙΝΗ • ΕΛΛΑΔΑ",
    heroTitleMain: "Horseland Santorini",
    heroTitleSub: "Αποκλειστική Ιππασία & Καταφύγιο Διάσωσης Ζώων",
    heroDesc: "Ζήστε την εμπειρία των άγριων ηφαιστειακών τοπίων, των παραδοσιακών χωριών και των μαγευτικών παραλιών με μαύρη άμμο της Σαντορίνης από τη σέλα των αγαπημένων και ευγενικά εκπαιδευμένων αλόγων μας που έχουμε διασώσει.",
    heroDiscover: "ΕΞΕΡΕΥΝΗΣΤΕ ΔΙΑΔΡΟΜΕΣ",

    aboutCategory: "Η ΦΑΡΜΑ",
    aboutTitle: "Ένα Αυθεντικό Καταφύγιο & Μέριμνα Αλόγων στη Σαντορίνη",
    aboutDropcapLabel: "Φ",
    aboutText1: "Φωλιασμένο στο ήσυχο, ηφαιστειακό χωριό Βουρβούλος της Σαντορίνης, το Horseland δεν είναι απλώς ένα ιππικό κέντρο – είναι ένα καταφύγιο μη κερδοσκοπικού χαρακτήρα όπου η φύση, η ελληνική φιλοξενία και τα μεγαλοπρεπή άλογα συναντιούνται με αγνό πάθος. Η οικογενειακή μας φάρμα είναι αφιερωμένη στη διάσωση ζώων και στην παροχή ενός γαλήνιου οικολογικού καταφυγίου.",
    aboutText2: "Είτε είστε έμπειρος αναβάτης που επιδιώκει έναν συναρπαστικό καλπασμό στην παραλία, είτε εντελώς αρχάριος που αναζητά μια ασφαλή, ευγενική βόλτα κάτω από το επικό ελληνικό ηλιοβασίλεμα, η ομάδα μας δημιουργεί προσαρμοσμένα ταξίδια μέσα από ηφαιστειακά φαράγγια, αμπελώνες και τις παρθένες ακτές του Αιγαίου.",

    farmSectionCategory: "Η ΙΠΠΙΚΗ ΖΩΗ",
    farmSectionTitle: "Το Ιππικό Πνεύμα του Βουρβούλου & Ηθική Προστασία",
    farmSectionDesc1: "Η φάρμα μας έχει θέα στην άγρια, ανέγγιχτη βορειοανατολική ακτή της Σαντορίνης. Εδώ, οι ξηροί ηφαιστειακοί άνεμοι μεταφέρουν το άρωμα του θυμαριού και των σταφυλιών. Κάθε ένα από τα άλογά μας ζει σε συνθήκες ευρυχωρίας και πολυτέλειας, κοινωνικοποιείται σε αγέλες και ανατρέφεται με τα υψηλότερα κτηνιατρικά και βιοηθικά πρότυπα.",
    farmSectionDesc2: "Πιστεύουμε σε μια αρμονική σχέση μεταξύ αναβάτη και αλόγου. Δεν χρησιμοποιούμε επιθετικές τεχνικές εκπαίδευσης. Αντίθετα, εστιάζουμε στη σύνδεση, τη στάση του σώματος και την αμοιβαία εμπιστοσύνη για να κάνουμε το ιππικό σας ταξίδι πραγματικά συγκινητικό, ασφαλές και κατάλληλο για όλη την οικογένεια.",

    interactiveTrailsTitle: "Διαδραστικό: Επιλέξτε τη Διαδρομή σας",
    interactiveTrailsDesc: "Κάντε κλικ στις παρακάτω διαδρομές για να εξερευνήσετε τις μαγευτικές μας διαδρομές. Ανακαλύψτε τις αποστάσεις, τα ηφαιστειακά αξιοθέατα και επιλέξτε το έδαφος που ταιριάζει στην ψυχή σας.",
    trailNameVourvoulos: "Διαδρομή Παραλίας Αιγαίου με Μαύρη Άμμο",
    trailNameCanyon: "Ηφαιστειακή Διαδρομή Φαραγγιού",
    trailNameSunset: "Ηλιοβασίλεμα στην Κορυφή του Βουρβούλου",
    trailDistance: "Απόσταση",
    trailDuration: "Διάρκεια",
    trailHighlight: "Αξιοθέατα & Σημεία",
    trailSelectorTitle: "Λεπτομέρειες Επιλεγμένης Διαδρομής",

    horsesTitle: "Γνωρίστε την Ιππική Οικογένειά μας",
    horsesDesc: "Τα άλογά μας επιλέγονται για τον ευγενικό τους χαρακτήρα και τον βαθύ κοινωνικό τους δεσμό. Φιλτράρετε ανάλογα με το επίπεδο εμπειρίας σας για να βρείτε τον σύντροφό σας.",
    horseMatchBtn: "Διαδραστικό Κουίζ Αντιστοίχισης Αλόγου",
    horseLevelLabel: "Φιλτράρισμα κατά Επίπεδο Αναβάτη:",
    horseLevelBeg: "Φιλικό για Αρχάριους",
    horseLevelInt: "Μεσαίο Επίπεδο",
    horseLevelExp: "Μόνο για Έμπειρους",
    horseTraitLeader: "Αρχηγός Αγέλης • Μεγαλοπρεπής Ταξιδιώτης",
    horseTraitGentle: "Ευγενικός Γίγαντας • Άλογο Θεραπείας & Διάσωσης",
    horseTraitPlayful: "Παιχνιδιάρικη Μασκότ • Ενεργητικός Δρομέας",
    horseTraitCalm: "Υπομονετικός Φύλακας • Απόλυτα Σταθερός για Πρώτη Φορά",

    calculatorTitle: "Διαδραστικός Υπολογιστής Κράτησης",
    calculatorDesc: "Σχεδιάστε το ιππικό σας ταξίδι. Προσαρμόστε τις επιλογές σας παρακάτω για να υπολογίσετε άμεσα τις τιμές. Κάθε κράτηση υποστηρίζει το καταφύγιο.",
    calcRidersLabel: "Αριθμός Αναβατών",
    calcTourLabel: "Επιλέξτε τη Διαδρομή σας",
    calcTypeLabel: "Τύπος Εμπειρίας",
    calcTypeShared: "Κοινή Περιήγηση Μικρού Γκρουπ",
    calcTypePrivate: "Αποκλειστική Ιδιωτική Περιήγηση (με φωτογράφιση)",
    calcTotal: "Συνολικό Κόστος",
    calcSubTotal: "Μερικό Σύνολο",
    calcDiscount: "Εφαρμόστηκε Έκπτωση Γκρουπ (10% για 4+ αναβάτες)",
    calcSubmitBtn: "Έναρξη Ασφαλούς Κράτησης",
    calcSuccessMsg: "Σας ευχαριστούμε! Η εκτίμηση κόστους αποθηκεύτηκε. Ο οικοδεσπότης μας θα επικοινωνήσει μαζί σας σύντομα μέσω τηλεφώνου/WhatsApp για να κλειδώσει την ώρα της κράτησής σας.",

    locationCategory: "ΕΠΙΣΚΕΦΘΕΙΤΕ ΜΑΣ ΣΤΗΝ ΕΛΛΑΔΑ",
    locationTitle: "Εντοπισμός του Horseland στη Σαντορίνη",
    locationDesc1: "Βρισκόμαστε στον Βουρβούλο, ένα γοητευτικό και ήσυχο χωριό μόλις 10 λεπτά από τα Φηρά, αλλά μακριά από τα πολυσύχναστα τουριστικά μονοπάτια. Είναι το τέλειο σημείο εκκίνησης για να φτάσετε στην παραλία της ανατολικής ακτής.",
    locationDesc2: "Οι χάρτες μας ανιχνεύουν μονοπάτια μέσα από ιστορικές πέτρινες διαδρομές, που οδηγούν απευθείας στην εκπληκτική θάλασσα και στα βαθιά ηφαιστειακά φαράγγια.",
    locationAddress: "Φάρμα Horseland, Χωριό Βουρβούλος, Σαντορίνη 84700, Ελλάδα (Φηροστεφάνι / Βουρβούλος, Σαντορίνη)",
    locationMapLabel: "Διαδραστική Τοποθεσία Google Maps",

    faqCategory: "ΣΥΧΝΕΣ ΕΡΩΤΗΣΕΙΣ",
    faqTitle: "Συχνές Ερωτήσεις",
    faq1Q: "Χρειάζομαι προηγούμενη εμπειρία ιππασίας;",
    faq1A: "Απολύτως όχι. Περισσότερο από το 70% των καλεσμένων μας δεν έχουν ιππεύσει ποτέ ξανά. Παρέχουμε γάντια ασφαλείας, κράνη, πλήρη εκπαίδευση και σας αντιστοιχίζουμε με τα πιο υπομονετικά μας άλογα.",
    faq2Q: "Ποιοι είναι οι περιορισμοί και τα όρια βάρους;",
    faq2A: "Για την ασφάλεια των αλόγων μας, έχουμε μέγιστο όριο βάρους τα 95 κιλά (210 lbs). Οι αναβάτες πρέπει να είναι τουλάχιστον 6 ετών για να ιππεύσουν το δικό τους άλογο.",
    faq3Q: "Πώς πρέπει να ντυθώ για την περιήγηση;",
    faq3A: "Συνιστούμε ανεπιφύλακτα μακρύ παντελόνι ή τζιν για να αποφύγετε την τριβή με τη σέλα και κλειστά παπούτσια (αθλητικά ή μπότες). Αποφύγετε σανδάλια ή ψηλοτάκουνα παπούτσια.",

    reviewsCategory: "Η ΦΗΜΗ ΜΑΣ ΣΕ ΚΡΙΤΙΚΕΣ",
    reviewsTitle: "Αυθεντικές Εμπειρίες από Google & TripAdvisor",
    reviewsDesc: "Είμαστε εξαιρετικά περήφανοι για τη σχεδόν τέλεια βαθμολογία 5 αστέρων από εκατοντάδες επισκέπτες μας. Δείτε τι λένε για εμάς:",
    review1Text: "Μια καταπληκτική εμπειρία! Τα άλογα είναι τόσο καλά φροντισμένα, υγιή και χαρούμενα. Οι οδηγοί ήταν υπομονετικοί και φιλικοί. Ιππεύσαμε μέσα από το φαράγγι και μέχρι την παραλία του Βουρβούλου. Πραγματικά το αποκορύφωμα του ταξιδιού μας στη Σαντορίνη!",
    review1Author: "Sarah Mitchell - Λονδίνο (Κριτική 5 Αστέρων Google Maps)",
    review2Text: "Αυτό είναι ένα εξαιρετικό καταφύγιο διάσωσης ζώων. Η Αγάπη και η ομάδα της κάνουν υπέροχη δουλειά σώζοντας άλογα και δίνοντάς τους μια δεύτερη ευκαιρία στη ζωή. Η βόλτα στο ηλιοβασίλεμα ήταν μαγευτική, 10/10!",
    review2Author: "John Davis - Νέα Υόρκη (Κριτική 5 Αστέρων TripAdvisor)",
    review3Text: "Εκπληκτικό τοπίο, ήσυχο περιβάλλον και τα πιο ευγενικά άλογα. Είναι πολύ ενθαρρυντικό να γνωρίζεις ότι αυτή η περιήγηση χρηματοδοτεί απευθείας το καταφύγιο διάσωσης αλόγων. Συνιστώ ανεπιφύλακτα τη διαδρομή του ηλιοβασιλέματος!",
    review3Author: "Ahmed Al-Tamimi - Ριάντ (Κριτική 5 Αστέρων Google Maps)",
    review4Text: "Εκπληκτικό περιβάλλον, πανέμορφα άλογα και εξαιρετική φροντίδα. Μαθαίνοντας ότι όλα τα έσοδα επιστρέφουν απευθείας για την υποστήριξη τοπικών τραυματισμένων/παραμελημένων ιπποειδών, συγκινήθηκα βαθιά. Όμορφες διαδρομές!",
    review4Author: "Emma Laurent - Παρίσι (Κριτική 5 Αστέρων Google Maps)",

    pricingCategory: "ΔΙΑΔΡΟΜΕΣ ΚΑΙ ΕΠΙΣΗΜΕΣ ΤΙΜΕΣ",
    pricingTitle: "Επίσημος Τιμοκατάλογος Περιηγήσεων Ιππασίας 2026",
    pricingDesc: "Απλές, διαφανείς και δίκαιες τιμές. Κάθε κράτηση υποστηρίζει την αποκατάσταση, τους κτηνιατρικούς ελέγχους και τη διατροφή των αλόγων που έχουμε διασώσει.",
    pricePerPerson: "ανά άτομο",
    pricePrivateLabel: "Ιδιωτική Περιήγηση",
    priceGroupLabel: "Κοινή Περιήγηση σε Γκρουπ",

    contactCategory: "ΕΠΙΣΗΜΑ ΣΤΟΙΧΕΙΑ ΕΠΙΚΟΙΝΩΝΙΑΣ",
    contactTitle: "Επαληθευμένη Επικοινωνία (Πηγή: Google Maps)",
    contactSubtitle: "Απευθείας επικοινωνία με την Αγάπη και την ομάδα χωρίς μεσάζοντες ή κρυφές προμήθειες.",
    contactPhoneLabel: "Τηλέφωνα Επικοινωνίας",
    contactEmailLabel: "Διεύθυνση Email",
    contactAddressLabel: "Διεύθυνση Φάρμας",
    contactSocialsLabel: "Επίσημα Μέσα Κοινωνικής Δικτύωσης",
    contactWhatsAppTip: "Υποστηρίζει τηλεφωνικές κλήσεις και μηνύματα στο WhatsApp!",

    footerTitle: "Horseland Santorini",
    footerDesc: "Καθιερωμένες πολυτελείς ιππικές περιηγήσεις, φάρμα διάσωσης ζώων και αυθεντική ελληνική φιλοξενία.",
    footerNote: "© 2026 Horseland Farm Santorini Rescue Sanctuary. Με την επιφύλαξη παντός δικαιώματος. Βρίσκεται στον Βουρβούλο, Σαντορίνη, Ελλάδα."
  }
};
