/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Navigation, Heart, Shield, Award, Sparkles, CircleCheck } from 'lucide-react';
import { translations } from '../translations';

interface DiagramProps {
  lang?: 'en' | 'el' | 'ar';
}

// --- INTERACTIVE SCENIC TRAIL MAP ---
export const SurfaceCodeDiagram: React.FC<DiagramProps> = ({ lang = 'ar' }) => {
  const t = translations[lang];
  const [selectedTrail, setSelectedTrail] = useState<'beach' | 'canyon' | 'sunset'>('beach');

  const trails = {
    beach: {
      name: t.trailNameVourvoulos,
      distance: "4.5 km",
      duration: "1.5 Hrs",
      difficulty: lang === 'ar' ? "سهل / مريح" : lang === 'en' ? "Easy / Relaxed" : "Εύκολη / Χαλαρωτική",
      highlights: lang === 'ar' 
        ? ["ساحل رملي أسود", "أمواج بحر إيجة", "مرسى وميناء الصيادين"]
        : lang === 'en' 
        ? ["Black Sand Coastline", "Aegean Waves", "Fisherman's Port"]
        : ["Ακτογραμμή με Μαύρη Άμμο", "Κύματα του Αιγαίου", "Λιμανάκι Ψαράδων"],
      color: "from-blue-500 to-indigo-600",
      bgPos: "bg-blue-50",
      description: lang === 'ar'
        ? "جولة ممتعة بمحاذاة خط الساحل الهادئ لقرية فورفولوس. نسيم البحر المنعش وإيقاع حوافر الخيول وهي تلامس الأمواج يصنع تجربة مريحة لا تنسى."
        : lang === 'en'
        ? "Ride along the quiet shoreline of Vourvoulos. The cool ocean breeze and the rhythm of hooves touching the waves create an unforgettable, relaxing experience."
        : "Ιππεύστε κατά μήκος της ήσυχης ακτής του Βουρβούλου. Το δροσερό θαλασσινό αεράκι και ο ρυθμός των οπλών που αγγίζουν τα κύματα δημιουργούν μια αξέχαστη, χαλαρωτική εμπειρία."
    },
    canyon: {
      name: t.trailNameCanyon,
      distance: "6.0 km",
      duration: "2.0 Hrs",
      difficulty: lang === 'ar' ? "مغامرة متوسطة" : lang === 'en' ? "Moderate Adventure" : "Ήπια Περιπέτεια",
      highlights: lang === 'ar'
        ? ["الأودية البركانية", "الحقول الحجرية التاريخية", "تلال الزعتر البري"]
        : lang === 'en'
        ? ["Volcanic Gorges", "Ancient Terraced Fields", "Wild Thyme Hills"]
        : ["Ηφαιστειακά Φαράγγια", "Αρχαία Πεζούλια", "Λόφοι με Άγριο Θυμάρι"],
      color: "from-amber-600 to-orange-700",
      bgPos: "bg-amber-50",
      description: lang === 'ar'
        ? "انطلق في مغامرة عميقة داخل القلب الجيولوجي لجزيرة سانتوريني. تجول عبر المنحدرات الصخرية الشاهقة والشقوق البركانية المحفورة عبر آلاف السنين من النشاط الجيولوجي."
        : lang === 'en'
        ? "Adventure deep into Santorini's geological core. Ride through monumental stone-cut cliffs carved by thousands of years of volcanic activity."
        : "Περιπλανηθείτε βαθιά στον γεωλογικό πυρήνα της Σαντορίνης. Ιππεύστε ανάμεσα σε μνημειώδεις πέτρινους γκρεμούς σμιλεμένους από χιλιάδες χρόνια ηφαιστειακής δραστηριότητας."
    },
    sunset: {
      name: t.trailNameSunset,
      distance: "5.2 km",
      duration: "2.0 Hrs",
      difficulty: lang === 'ar' ? "انسجام مع الطبيعة" : lang === 'en' ? "Scenic Harmony" : "Πανοραμική Αρμονία",
      highlights: lang === 'ar'
        ? ["قمة تلة فورفولوس", "رؤية بانورامية 360° للغروب", "محطة تذوق الفواكه المحلية"]
        : lang === 'en'
        ? ["Highest Vourvoulos Hill", "360° Sunset Views", "Wine Tasting Stop"]
        : ["Υψηλότερος Λόφος Βουρβούλου", "360° Θέα στο Ηλιοβασίλεμα", "Στάση για Δοκιμή Κρασιού"],
      color: "from-red-500 to-amber-500",
      bgPos: "bg-red-50",
      description: lang === 'ar'
        ? "الجولة الأسطورية الأروع وجوهرة رحلاتنا الفريدة. اصعد لأعلى نقطة مطلة في شمال شرق سانتوريني لتشهد الغروب الساحر وهو يكسو الأفق والبحر بلون الذهب السائل."
        : lang === 'en'
        ? "The absolute crown jewel session. Climb to the highest vantage point in northeastern Santorini to witness the famous golden hour paint the Aegean in liquid light."
        : "Η απόλυτη εμπειρία-κόσμημα. Ανεβείτε στο υψηλότερο σημείο της βορειοανατολικής Σαντορίνης για να δείτε τη διάσημη χρυσή ώρα να βάφει το Αιγαίο με υγρό φως."
    }
  };

  const active = trails[selectedTrail];

  return (
    <div className="flex flex-col items-center p-8 bg-white rounded-xl shadow-sm border border-stone-200 my-8 text-left">
      <div className="flex items-center gap-2 mb-3">
        <Navigation className="text-nobel-gold animate-bounce" size={24} />
        <h3 className="font-serif text-2xl text-stone-900 font-bold">{t.interactiveTrailsTitle}</h3>
      </div>
      <p className="text-sm text-stone-500 mb-8 text-center max-w-lg leading-relaxed">
        {t.interactiveTrailsDesc}
      </p>

      {/* SVG Interactive Map */}
      <div className="relative w-full aspect-[16/9] mb-8 bg-[#FAF9F5] rounded-xl border border-stone-200 overflow-hidden flex items-center justify-center p-4">
        {/* Dynamic Background Pattern represent Trails Grid */}
        <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
          {/* Sea */}
          <path d="M 0,100 Q 150,150 300,50 T 600,120 L 600,0 L 0,0 Z" fill="#D6E6F2" />
          {/* Mountain Grid */}
          <path d="M 50,220 L 150,130 L 250,200 L 400,100 L 550,230" stroke="#BBB29B" strokeWidth="2" strokeDasharray="5,5" fill="none" />
          {/* Farm Spot */}
          <circle cx="280" cy="140" r="10" fill="#C5A059" opacity="0.4" />
        </svg>

        {/* Dynamic Interactive Trail Lines */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 500 250">
          {/* Trail 1: Beach Trail (Blue, runs flat near the sea) */}
          <motion.path 
            d="M 120,130 Q 180,95 240,80 T 380,50" 
            fill="none" 
            stroke="#10B981" 
            strokeWidth={selectedTrail === 'beach' ? "5" : "3"} 
            className="cursor-pointer"
            onClick={() => setSelectedTrail('beach')}
            animate={{ strokeDashoffset: [0, -20] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
            strokeDasharray="6,6"
            style={{ opacity: selectedTrail === 'beach' ? 1 : 0.4 }}
          />

          {/* Trail 2: Canyon Trail (Brown, jagged, inside) */}
          <motion.path 
            d="M 120,130 L 180,180 L 260,170 L 320,210 L 410,160" 
            fill="none" 
            stroke="#D97706" 
            strokeWidth={selectedTrail === 'canyon' ? "5" : "3"} 
            className="cursor-pointer"
            onClick={() => setSelectedTrail('canyon')}
            animate={{ strokeDashoffset: [0, -20] }}
            transition={{ repeat: Infinity, duration: 2.5, ease: "linear" }}
            strokeDasharray="8,5"
            style={{ opacity: selectedTrail === 'canyon' ? 1 : 0.4 }}
          />

          {/* Trail 3: Sunset Trail (Red/Orange, climbing peak) */}
          <motion.path 
            d="M 120,130 Q 160,80 250,110 T 370,120 T 450,60" 
            fill="none" 
            stroke="#EF4444" 
            strokeWidth={selectedTrail === 'sunset' ? "5" : "3"} 
            className="cursor-pointer"
            onClick={() => setSelectedTrail('sunset')}
            animate={{ strokeDashoffset: [0, -20] }}
            transition={{ repeat: Infinity, duration: 1.8, ease: "linear" }}
            strokeDasharray="5,5"
            style={{ opacity: selectedTrail === 'sunset' ? 1 : 0.4 }}
          />

          {/* Interactive Nodes */}
          {/* Farm Base */}
          <g transform="translate(120,130)" className="cursor-pointer" onClick={() => setSelectedTrail('beach')}>
            <circle r="12" fill="#1A1A1A" />
            <circle r="6" fill="#C5A059" />
            <text y="-18" textAnchor="middle" className="text-[10px] font-sans font-bold fill-stone-800 uppercase tracking-widest">
              {lang === 'ar' ? "المزرعة الرئيسية" : lang === 'en' ? "Base Farm" : "Κεντρική Φάρμα"}
            </text>
          </g>

          {/* Beach Point */}
          <g transform="translate(380,50)" className="cursor-pointer" onClick={() => setSelectedTrail('beach')}>
            <circle r="8" fill="#10B981" />
            <text y="-15" textAnchor="middle" className="text-[9px] font-sans font-medium fill-stone-700">
              {lang === 'ar' ? "شاطئ فورفولوس" : lang === 'en' ? "Vourvoulos Beach" : "Παραλία Βουρβούλου"}
            </text>
          </g>

          {/* Canyon Point */}
          <g transform="translate(320,210)" className="cursor-pointer" onClick={() => setSelectedTrail('canyon')}>
            <circle r="8" fill="#D97706" />
            <text y="18" textAnchor="middle" className="text-[9px] font-sans font-medium fill-stone-700">
              {lang === 'ar' ? "الوادي الخلاب" : lang === 'en' ? "Gorge Canyon" : "Φαράγγι της Γης"}
            </text>
          </g>

          {/* Sunset Hill Point */}
          <g transform="translate(450,60)" className="cursor-pointer" onClick={() => setSelectedTrail('sunset')}>
            <circle r="8" fill="#EF4444" />
            <text y="-15" textAnchor="middle" className="text-[9px] font-sans font-medium fill-stone-700">
              {lang === 'ar' ? "قمة جبل الغروب" : lang === 'en' ? "Sunrise Ridge" : "Κορυφή Ανατολής"}
            </text>
          </g>
        </svg>

        {/* Dynamic overlay label */}
        <div className="absolute top-4 right-4 bg-stone-900/90 py-1.5 px-3 rounded-md text-[11px] font-bold tracking-wider text-white flex items-center gap-2 backdrop-blur-sm border border-stone-800">
          <span className="w-2.5 h-2.5 rounded-full bg-nobel-gold animate-ping"></span>
          <span>{lang === 'ar' ? "خارطة المسارات التفاعلية" : lang === 'en' ? "INTERACTIVE SATELLITE MAP" : "ΔΙΑΔΡΑΣΤΙΚΟΣ ΧΑΡΤΗΣ ΔΙΑΔΡΟΜΩΝ"}</span>
        </div>
      </div>

      {/* Selector Tabs and Details */}
      <div className="w-full">
         <div className="grid grid-cols-3 gap-2 mb-6">
            {(['beach', 'canyon', 'sunset'] as const).map(style => (
               <button
                 key={style}
                 onClick={() => setSelectedTrail(style)}
                 className={`px-3 py-2.5 rounded-lg text-xs font-bold font-sans transition-all duration-300 text-center border cursor-pointer ${selectedTrail === style ? 'bg-stone-900 text-white border-stone-900 shadow-md' : 'bg-stone-50 text-stone-600 border-stone-200 hover:bg-stone-100 hover:border-stone-400'}`}
               >
                 {style === 'beach' ? t.trailNameVourvoulos : style === 'canyon' ? t.trailNameCanyon : t.trailNameSunset}
               </button>
            ))}
         </div>

         <div className={`p-6 rounded-xl border border-stone-200 bg-[#FAF9F5] transition-all duration-500 text-left`}>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-stone-200 pb-4 mb-4">
               <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-[#C5A059]">{t.trailSelectorTitle}</span>
                  <h4 className="font-serif text-2xl text-stone-900 font-bold leading-tight">{active.name}</h4>
               </div>
               <div className="flex flex-wrap gap-4 text-xs font-sans">
                  <div className="flex items-center gap-1.5 p-2 bg-white rounded-md border border-stone-100">
                     <span className="text-stone-400 text-[10px] uppercase font-bold tracking-wider">{t.trailDistance}:</span>
                     <span className="font-bold text-stone-800">{active.distance}</span>
                  </div>
                  <div className="flex items-center gap-1.5 p-2 bg-white rounded-md border border-stone-100">
                     <span className="text-stone-400 text-[10px] uppercase font-bold tracking-wider">{t.trailDuration}:</span>
                     <span className="font-bold text-stone-800">{active.duration}</span>
                  </div>
               </div>
            </div>

            <p className="text-stone-600 text-[15px] mb-4 leading-relaxed italic font-serif">
              "{active.description}"
            </p>

            <div className="flex flex-col gap-2">
               <span className="text-[10px] uppercase font-bold tracking-widest text-stone-500 font-sans">{t.trailHighlight}:</span>
               <div className="flex flex-wrap gap-2">
                  {active.highlights.map((h, i) => (
                     <span key={i} className="px-3 py-1 bg-stone-900 text-stone-100 rounded-full text-xs font-medium font-sans">
                       ✦ {h}
                     </span>
                  ))}
               </div>
            </div>
         </div>
      </div>
    </div>
  );
};

// --- INTERACTIVE HORSE MATCHER ---
export const TransformerDecoderDiagram: React.FC<DiagramProps> = ({ lang = 'ar' }) => {
  const t = translations[lang];
  const [levelFilter, setLevelFilter] = useState<'all' | 'beg' | 'int' | 'exp'>('all');

  const horses = [
    {
      name: "Artemis",
      level: 'beg',
      levelLabel: t.horseLevelBeg,
      trait: t.horseTraitGentle,
      color: "bg-amber-100 border-amber-300",
      breed: lang === 'ar' ? "هجين الأندلسي الأصيل" : lang === 'en' ? "Andalusian Mix" : "Μίξη Ανδαλουσιανού",
      accent: "#B45309",
      emoji: "🐴",
      personality: lang === 'ar' 
        ? "صبورة ومطيعة للغاية، ممتازة مع الأطفال الخائفين وتستجيب فوراً لتبعات وتوجيهات الفارس برفق." 
        : lang === 'en' 
        ? "Extremely patient, loves children, and stops instantly if you say 'ho'." 
        : "Εξαιρετικά υπομονετική, λατρεύει τα παιδιά και σταματά αμέσως αν της πείτε 'χο'."
    },
    {
      name: "Pegasus",
      level: 'int',
      levelLabel: t.horseLevelInt,
      trait: t.horseTraitPlayful,
      color: "bg-blue-50 border-blue-300",
      breed: lang === 'ar' ? "حصان أبيض يوناني مطيع" : lang === 'en' ? "Pure White Stallion" : "Καθαρόαιμο Λευκό Επιβήτορα",
      accent: "#2563EB",
      emoji: "🦄",
      personality: lang === 'ar' 
        ? "حصان رائع وجذاب ومرح للغاية، يهوى الجري والعدو الخفيف بجوار الرمال وشواطئ المياه النقية بروح حماسية." 
        : lang === 'en' 
        ? "Enjoys cantering near the ocean. Spirited, expressive, and full of natural joy." 
        : "Της αρέσει να τρέχει κοντά στη θάλασσα. Ζωηρή, εκφραστική και γεμάτη φυσική χαρά."
    },
    {
      name: "Socrates",
      level: 'beg',
      levelLabel: t.horseLevelBeg,
      trait: t.horseTraitCalm,
      color: "bg-emerald-50 border-emerald-300",
      breed: lang === 'ar' ? "كوب آيرلندي هادئ للغاية" : lang === 'en' ? "Therapeutic Irish Cob" : "Θεραπευτικό Irish Cob",
      accent: "#059669",
      emoji: "🐴",
      personality: lang === 'ar' 
        ? "ثابت ومطمئن كالحجر، وهو النجم المعتمد لدينا للعلاج وإزالة المخاوف لدى الزوار لأول مرة." 
        : lang === 'en' 
        ? "Steady as a mountain. Our senior therapy star, perfect for anxious first-time riders." 
        : "Σταθερός σαν βουνό. Ο έμπειρος θεραπευτικός μας αστέρας, ιδανικός για όσους αγχώνονται για πρώτη φορά."
    },
    {
      name: "Hermes",
      level: 'exp',
      levelLabel: t.horseLevelExp,
      trait: t.horseTraitLeader,
      color: "bg-purple-50 border-purple-300",
      breed: lang === 'ar' ? "الخيل الثيسالي الأحمر النادر" : lang === 'en' ? "Greek Thessalian Red" : "Ελληνικό Θεσσαλικό Κόκκινο",
      accent: "#7C3AED",
      emoji: "🐎",
      personality: lang === 'ar' 
        ? "سرعة ملحوظة ورشاقة بالغة، يعشق قيادة القطيع بنشاط على رمال الشواطئ المفتوحة؛ يتطلب تحكماً واثقاً." 
        : lang === 'en' 
        ? "Fast, agile, and loves leading the pack on open sands. Requires confident hands." 
        : "Γρήγορος, ευκίνητος και του αρέσει να οδηγεί την ομάδα στην άμμο. Απαιτεί σίγουρα χέρια."
    }
  ];

  const filtered = levelFilter === 'all' ? horses : horses.filter(h => h.level === levelFilter);

  return (
    <div className="flex flex-col items-center p-8 bg-[#F5F4F0] rounded-xl border border-stone-200 my-8 text-left">
      <div className="flex items-center gap-2 mb-3">
        <Heart className="text-red-500 animate-pulse" size={24} />
        <h3 className="font-serif text-2xl text-stone-900 font-bold">{t.horsesTitle}</h3>
      </div>
      <p className="text-sm text-stone-600 mb-6 text-center max-w-md leading-relaxed font-sans">
        {t.horsesDesc}
      </p>

      {/* Filter Tabs */}
      <div className="flex flex-wrap justify-center gap-2 mb-8 font-sans">
         {[
           { id: 'all', label: lang === 'ar' ? "جميع الخيول" : lang === 'en' ? "All Horses" : "Όλα τα Άλογα" },
           { id: 'beg', label: t.horseLevelBeg },
           { id: 'int', label: t.horseLevelInt },
           { id: 'exp', label: t.horseLevelExp }
         ].map((btn) => (
             <button
               key={btn.id}
               onClick={() => setLevelFilter(btn.id as any)}
               className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer border ${levelFilter === btn.id ? 'bg-stone-900 text-white border-stone-900 shadow-sm' : 'bg-white text-stone-600 border-stone-300 hover:bg-stone-100'}`}
             >
               {btn.label}
             </button>
         ))}
      </div>

      {/* Grid of Horses */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
         {filtered.map((horse, idx) => (
            <motion.div
               key={idx}
               layout
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 0.3 }}
               className={`p-5 rounded-xl border bg-white shadow-sm flex flex-col justify-between`}
            >
               <div>
                  <div className="flex items-center justify-between mb-3">
                     <span className="text-3xl">{horse.emoji}</span>
                     <span className="text-[10px] uppercase font-bold px-2 py-1 rounded bg-stone-100 text-stone-500 border border-stone-200 font-sans">
                        {horse.breed}
                     </span>
                  </div>
                  <h4 className="font-serif text-xl font-bold text-stone-900 mb-1">{horse.name}</h4>
                  <p className="text-[10px] font-sans font-bold tracking-wider mb-3 uppercase" style={{ color: horse.accent }}>
                    {horse.trait}
                  </p>
                  <p className="text-xs text-stone-600 leading-relaxed font-sans min-h-[40px]">
                    {horse.personality}
                  </p>
               </div>
               
               <div className="border-t border-stone-100 mt-4 pt-3 flex items-center justify-between">
                  <span className="text-[10px] text-stone-400 font-sans uppercase tracking-wider">
                    {lang === 'ar' ? "طباع الحصان" : lang === 'en' ? "TEMPERAMENT" : "ΙΔΙΟΣΥΓΚΡΑΣΙΑ"}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full text-stone-800 font-sans border" style={{ borderColor: horse.accent + '20', backgroundColor: horse.accent + '10' }}>
                     {horse.levelLabel}
                  </span>
               </div>
            </motion.div>
         ))}
      </div>
    </div>
  );
};

// --- EQUINE BOOKING ESTIMATOR / CALCULATOR ---
export const PerformanceMetricDiagram: React.FC<DiagramProps> = ({ lang = 'ar' }) => {
    const t = translations[lang];
    const [riders, setRiders] = useState<number>(2);
    const [selectedTour, setSelectedTour] = useState<'beach' | 'canyon' | 'sunset'>('sunset');
    const [isPrivate, setIsPrivate] = useState<boolean>(false);
    const [bookingSuccess, setBookingSuccess] = useState<boolean>(false);

    // Dynamic pricing matrix
    const rates = {
       beach: { group: 80, private: 150 },
       canyon: { group: 90, private: 170 },
       sunset: { group: 110, private: 195 }
    };

    const currentRate = rates[selectedTour];
    const perRiderPrice = isPrivate ? currentRate.private : currentRate.group;
    const rawSubtotal = perRiderPrice * riders;
    
    // Group discount: 10% for 4 or more riders
    const discount = riders >= 4 ? rawSubtotal * 0.1 : 0;
    const finalTotal = rawSubtotal - discount;

    const tourNames = {
      beach: t.trailNameVourvoulos,
      canyon: t.trailNameCanyon,
      sunset: t.trailNameSunset
    };

    const handleBook = (e: React.FormEvent) => {
       e.preventDefault();
       setBookingSuccess(true);
       setTimeout(() => {
          setBookingSuccess(false);
       }, 7000);
    };

    // dynamically mapping person suffix
    const perPersonTerm = lang === 'ar' ? ' للشخص' : lang === 'en' ? '/person' : '/άτομο';

    return (
        <div className="flex flex-col lg:flex-row gap-8 items-stretch p-8 bg-stone-900 text-stone-100 rounded-xl my-8 border border-stone-800 shadow-2xl">
            {/* Form Section */}
            <div className="flex-1 min-w-[280px] text-left flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-3">
                     <Sparkles className="text-[#C5A059]" size={20} />
                     <h3 className="font-serif text-2xl text-nobel-gold font-bold">{t.calculatorTitle}</h3>
                  </div>
                  <p className="text-stone-400 text-sm mb-6 leading-relaxed font-sans">
                     {t.calculatorDesc}
                  </p>

                  <form onSubmit={handleBook} className="space-y-5 font-sans">
                     {/* Number of Riders */}
                     <div>
                        <label className="text-xs font-bold text-stone-400 uppercase tracking-wider block mb-2">
                           {t.calcRidersLabel}: <span className="text-nobel-gold font-bold text-sm bg-stone-800 px-2 py-0.5 rounded border border-stone-700">{riders}</span>
                        </label>
                        <input 
                           type="range" 
                           min="1" 
                           max="10" 
                           value={riders}
                           onChange={(e) => setRiders(parseInt(e.target.value))}
                           className="w-full accent-nobel-gold cursor-pointer bg-stone-800 rounded-lg height-2"
                        />
                        <div className="flex justify-between text-[10px] text-stone-500 font-bold mt-1">
                           <span>{lang === 'ar' ? "فارس واحد" : lang === 'en' ? "1 Rider" : "1 Αναβάτης"}</span>
                           <span>{lang === 'ar' ? "5 فرسان" : lang === 'en' ? "5 Riders" : "5 Αναβάτες"}</span>
                           <span>{lang === 'ar' ? "10 فرسان" : lang === 'en' ? "10 Riders" : "10 Αναβάτες"}</span>
                        </div>
                     </div>

                     {/* Select Tour */}
                     <div>
                        <label className="text-xs font-bold text-stone-400 uppercase tracking-wider block mb-2">{t.calcTourLabel}</label>
                        <select 
                           value={selectedTour}
                           onChange={(e: any) => setSelectedTour(e.target.value)}
                           className="w-full bg-stone-800 text-stone-100 border border-stone-700 py-2.5 px-3 rounded-lg text-xs font-medium cursor-pointer focus:outline-none focus:ring-1 focus:ring-nobel-gold"
                        >
                           <option value="beach">{t.trailNameVourvoulos} (€{rates.beach.group}{perPersonTerm})</option>
                           <option value="canyon">{t.trailNameCanyon} (€{rates.canyon.group}{perPersonTerm})</option>
                           <option value="sunset">{t.trailNameSunset} (€{rates.sunset.group}{perPersonTerm})</option>
                        </select>
                     </div>

                     {/* Exclusive Private Toggle */}
                     <div>
                        <label className="text-xs font-bold text-stone-400 uppercase tracking-wider block mb-2.5">{t.calcTypeLabel}</label>
                        <div className="grid grid-cols-2 gap-2 text-xs">
                           <button 
                             type="button"
                             onClick={() => setIsPrivate(false)}
                             className={`p-2.5 rounded-lg border cursor-pointer font-bold ${!isPrivate ? 'bg-stone-100 text-stone-900 border-white' : 'bg-transparent text-stone-400 border-stone-700 hover:bg-stone-800/50'}`}
                           >
                              {t.calcTypeShared}
                           </button>
                           <button 
                             type="button"
                             onClick={() => setIsPrivate(true)}
                             className={`p-2.5 rounded-lg border cursor-pointer font-bold ${isPrivate ? 'bg-stone-105 text-stone-900 bg-[#C5A059] border-[#C5A059]' : 'bg-transparent text-stone-400 border-stone-700 hover:bg-stone-800/50'}`}
                           >
                              {t.calcTypePrivate}
                           </button>
                        </div>
                     </div>

                     {/* Button */}
                     <button
                        type="submit"
                        className="w-full py-3 bg-[#C5A059] hover:bg-stone-100 text-stone-900 transition-colors duration-250 rounded-lg text-xs font-bold uppercase tracking-widest cursor-pointer mt-4 font-sans"
                     >
                        {t.calcSubmitBtn}
                     </button>
                  </form>
               </div>

                {/* Feedback message */}
                {bookingSuccess && (
                  <motion.div 
                     initial={{ opacity: 0, y: 10 }}
                     animate={{ opacity: 1, y: 0 }}
                     className="mt-4 p-4 bg-emerald-950/80 border border-emerald-500/30 rounded-lg text-xs block text-emerald-200 text-left"
                  >
                     <div className="flex items-center gap-2 font-bold font-sans">
                        <CircleCheck size={16} className="text-emerald-400" />
                        <span>{lang === 'ar' ? "تم تسجيل الحسبة والتفاصيل" : lang === 'en' ? "ESTIMATION REGISTERED" : "H ΕΚΤΙΜΗΣΗ ΚΑΤΑΧΩΡΗΘΗΚΕ"}</span>
                     </div>
                     <p className="mt-1 leading-relaxed font-sans">{t.calcSuccessMsg}</p>
                  </motion.div>
                )}
            </div>
            
            {/* Elegant Receipt Panel */}
            <div className="relative w-full lg:w-72 bg-stone-950 rounded-xl border border-stone-800 p-6 flex flex-col justify-between text-left">
                {/* Decorative cutouts of a luxury ticket */}
                <div className="absolute top-0 left-0 right-0 p-6 flex justify-between pointer-events-none opacity-20">
                   <div className="w-full text-center border-b border-dashed border-stone-400"></div>
                </div>

                <div className="space-y-6 pt-4 font-sans">
                   <div className="text-center pb-4 border-b border-stone-800">
                      <span className="text-[10px] font-bold tracking-widest text-[#C5A059] block uppercase">{lang === 'ar' ? "البيان التقديري للحجز" : lang === 'en' ? "ESTIMATED SUMMARY" : "ΕΚΤΙΜΩΜΕΝΗ ΣΥΝΟΨΗ"}</span>
                      <span className="text-[10px] text-stone-500 block uppercase font-mono mt-1">HS-{Math.floor(Math.random() * 90000 + 10000)}</span>
                   </div>

                   <div className="space-y-3 text-xs">
                      <div className="flex justify-between">
                        <span className="text-stone-400 font-bold">{lang === 'ar' ? "المسار المختار:" : lang === 'en' ? "Selected Trail:" : "Επιλεγμένη Διαδρομή:"}</span>
                        <span className="text-stone-200 text-right max-w-[130px] line-clamp-2">{tourNames[selectedTour]}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400 font-bold">{lang === 'ar' ? "عدد الفرسان:" : lang === 'en' ? "Riders:" : "Αναβάτες:"}</span>
                        <span className="text-stone-200">{riders}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400 font-bold">{lang === 'ar' ? "تصنيف الجولة:" : lang === 'en' ? "Type:" : "Τύπος:"}</span>
                        <span className="text-stone-200">{isPrivate ? (lang === 'ar' ? "خاص وحصري" : lang === 'en' ? "Private" : "Ιδιωτική") : (lang === 'ar' ? "مشترك بمجموعة" : lang === 'en' ? "Shared" : "Κοινή")}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-stone-400 font-bold">{lang === 'ar' ? "التكلفة للفارس الواحد:" : lang === 'en' ? "Rate per rider:" : "Τιμή ανά αναβάτη:"}</span>
                        <span className="text-stone-200">€{perRiderPrice}</span>
                      </div>
                   </div>

                   <div className="border-t border-stone-800 pt-3 text-xs space-y-2">
                       <div className="flex justify-between text-stone-400">
                          <span>{t.calcSubTotal}</span>
                          <span>€{rawSubtotal}</span>
                       </div>
                       
                       {discount > 0 && (
                          <div className="flex justify-between text-emerald-400 bg-emerald-950/40 p-1.5 rounded border border-emerald-900/30 text-[10px]">
                             <span className="font-bold">{lang === 'ar' ? "خصم المجموعات 10%" : lang === 'en' ? "10% Group Discount" : "10% Έκπτωση Γκρουπ"}</span>
                             <span>-€{discount}</span>
                          </div>
                       )}
                   </div>
                </div>

                <div className="mt-8 border-t-2 border-dashed border-stone-800 pt-4 flex flex-col items-center">
                   <span className="text-[10px] text-stone-500 font-sans tracking-widest uppercase block mb-1">{t.calcTotal}</span>
                   <div className="flex items-baseline gap-1">
                      <span className="text-xs text-[#C5A059] font-bold">€</span>
                      <span className="text-4xl text-[#C5A059] font-serif font-bold text-stone-105">{finalTotal.toFixed(0)}</span>
                      <span className="text-[10px] text-stone-500 font-bold">EUR</span>
                   </div>
                   <span className="text-[9px] text-[#C5A059] block tracking-wide text-center mt-2 font-medium">
                      {riders >= 4 ? t.calcDiscount : (lang === 'ar' ? "أفضل سعر مضمون مباشرة من الفارم" : lang === 'en' ? "Best price guaranteed directly from farm" : "Εγγύηση καλύτερης τιμής απευθείας από τη φάρμα")}
                   </span>
                </div>
            </div>
        </div>
    )
}
