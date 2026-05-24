/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { HeroScene, QuantumComputerScene } from './components/QuantumScene';
import { SurfaceCodeDiagram, TransformerDecoderDiagram, PerformanceMetricDiagram } from './components/Diagrams';
import { 
  ArrowDown, 
  Menu, 
  X, 
  MapPin, 
  Compass, 
  Info, 
  Award, 
  ShieldAlert, 
  HeartHandshake, 
  Star, 
  Phone, 
  Mail, 
  Facebook, 
  Instagram, 
  Clock, 
  Euro,
  MessageCircle,
  Sparkles,
  Shield,
  CheckCircle,
  ThumbsUp
} from 'lucide-react';
import { translations } from './translations';

const TeamCard = ({ name, role, description, emoji }: { name: string, role: string, description: string, emoji: string }) => {
  return (
    <div className="flex flex-col group animate-fade-in-up items-center p-8 bg-white rounded-xl border border-stone-200 shadow-sm hover:shadow-md transition-all duration-300 w-full max-w-sm hover:border-[#C5A059]/50">
      <div className="text-4xl mb-4 p-3 bg-stone-50 rounded-full">{emoji}</div>
      <h3 className="font-serif text-2xl text-stone-900 text-center mb-1 leading-tight">{name}</h3>
      <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest text-center leading-relaxed mb-4 font-sans">{role}</p>
      <div className="w-12 h-0.5 bg-[#C5A059] mb-4 opacity-50"></div>
      <p className="text-xs text-stone-600 text-center leading-relaxed font-sans">{description}</p>
    </div>
  );
};

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  
  const [lang, setLang] = useState<'ar' | 'en' | 'el'>(() => {
    const saved = localStorage.getItem('alphaqubit_lang');
    if (saved === 'el' || saved === 'en' || saved === 'ar') return saved;
    if (navigator.language?.startsWith('ar')) return 'ar';
    if (navigator.language?.startsWith('el')) return 'el';
    return 'ar'; // Default to Arabic as requested
  });

  useEffect(() => {
    localStorage.setItem('alphaqubit_lang', lang);
  }, [lang]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 90;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  const t = translations[lang];
  const isRtl = lang === 'ar';

  const guides = {
    ar: [
      { name: "أغابي", role: "المؤسِسة والمدربة الرئيسية", description: "شغوفة للغاية بحماية الحيوانات وإيوائها. أسست أغابي هيرسلاند لإنقاذ الخيول المهجورة والمصابة ومشاركة الطبيعة الريفية الأصيلة لسانتوريني مع الزوار.", emoji: "👩‍🌾" },
      { name: "ديميتريس", role: "طبيب المزرعة والمشرف", description: "يضمن رعاية فائقة المستوى لكل حصان من الناحية الصحية والنفسية. يشرف ديميتريس على التغذية السليمة ولديه خبرة 15 عاماً في سلالات خيول اليونان.", emoji: "👨‍⚕️" },
      { name: "إيليني", role: "مرشدة جولات الفروسية", description: "ولدت وترعرعت في ربوع سانتوريني وحقولها البركانية. تعرف إيليني المسارات الحجرية الخفية والوديان السرية في فورفولوس أفضل من أي شخص آخر.", emoji: "👩" }
    ],
    en: [
      { name: "Agapi", role: "FOUNDER & HEAD TRAINER", description: "Deeply passionate about animal shelter. Agapi established Horseland to rescue sick/abandoned horses and share Santorini's authentic countryside with guests.", emoji: "👩‍🌾" },
      { name: "Dimitris", role: "VET & STABLE MASTER", description: "Ensures every horse lives in optimal bio-ethical comfort. Dimitris monitors nutrition, herd pacing, and has spent 15 years studying Greek horse breeds.", emoji: "👨‍⚕️" },
      { name: "Eleni", role: "LEAD ADVENTURE GUIDE", description: "Born and raised in Santorini. Eleni knows the hidden stone canyons and secret beaches of Vourvoulos better than anyone.", emoji: "👩" }
    ],
    el: [
      { name: "Αγάπη", role: "ΙΔΡΥΤΡΙΑ & ΚΥΡΙΑ ΕΚΠΑΙΔΕΥΤΡΙΑ", description: "Με βαθύ πάθος για τη διάσωση ζώων, η Αγάπη ίδρυσε το Horseland για να σώσει άρρωστα ή εγκαταλελειμμένα άλογα και να μοιραστεί με τους επισκέπτες την αυθεντική ύπαριθρο της Σαντορίνης.", emoji: "👩‍🌾" },
      { name: "Δημήτρης", role: "ΚΤΗΝΙΑΤΡΟΣ & ΥΠΕΥΘΥΝΟΣ ΣΤΑΥΛΩΝ", description: "Διασφαλίζει ότι κάθε άλογο ζει σε συνθήκες απόλυτης βιοηθικής άνεσης. Ο Δημήτρης παρακολουθεί τη διατροφή και έχει μελετήσει τις ελληνικές φυλές αλόγων για 15 χρόνια.", emoji: "👨‍⚕️" },
      { name: "Ελένη", role: "ΚΥΡΙΑ ΟΔΗΓΟΣ ΠΕΡΙΠΕΤΕΙΑΣ", description: "Γεννημένη και μεγαλωμένη στη Σαντορίνη. Η Ελένη γνωρίζει τα κρυφά πέτρινα φαράγγια και τις μυστικές παραλίες του Βουρβούλου καλύτερα από οποιονδήποτε άλλον.", emoji: "👩" }
    ]
  };

  return (
    <div className="min-h-screen bg-[#F9F8F4] text-stone-800 selection:bg-[#C5A059] selection:text-white" dir={isRtl ? 'rtl' : 'ltr'}>
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[#F9F8F4]/95 backdrop-blur-md shadow-sm py-4 border-b border-stone-200/40' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <div className="w-9 h-9 bg-stone-900 text-[#C5A059] rounded-full flex items-center justify-center font-serif font-bold text-xl shadow-md">H</div>
            <span className="font-serif font-black text-xl tracking-wider text-stone-900">
               {t.heroTitleMain.split(' ')[0].toUpperCase()}
            </span>
          </div>
          
          <div className="hidden lg:flex items-center gap-8 text-xs font-bold tracking-widest text-stone-600 font-sans">
            <a href="#about" onClick={scrollToSection('about')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{t.navAbout}</a>
            <a href="#trails" onClick={scrollToSection('trails')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{t.navTrails}</a>
            <a href="#meet-horses" onClick={scrollToSection('meet-horses')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{t.navMeetHorses}</a>
            <a href="#pricing" onClick={scrollToSection('pricing')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{t.pricingCategory.split(' ')[0]}</a>
            <a href="#calculator" onClick={scrollToSection('calculator')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{t.navCalculator}</a>
            <a href="#reviews" onClick={scrollToSection('reviews')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{t.navReviews}</a>
            <a href="#contact" onClick={scrollToSection('contact')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{lang === 'ar' ? 'اتصل بنا' : lang === 'en' ? 'Contact' : 'Επικοινωνία'}</a>
            
            {/* Language Selection Buttons */}
            <div className="flex items-center gap-1.5 border border-stone-300 rounded-full px-2 py-0.5 bg-white/50">
              <button 
                onClick={() => setLang('ar')}
                className={`text-[10px] uppercase font-bold py-1 px-2 rounded-full cursor-pointer transition-colors ${lang === 'ar' ? 'bg-[#C5A059] text-white' : 'text-stone-500 hover:text-stone-900'}`}
              >
                عربي
              </button>
              <button 
                onClick={() => setLang('en')}
                className={`text-[10px] uppercase font-bold py-1 px-2 rounded-full cursor-pointer transition-colors ${lang === 'en' ? 'bg-[#C5A059] text-white' : 'text-stone-500 hover:text-stone-900'}`}
              >
                EN
              </button>
              <button 
                onClick={() => setLang('el')}
                className={`text-[10px] uppercase font-bold py-1 px-2 rounded-full cursor-pointer transition-colors ${lang === 'el' ? 'bg-[#C5A059] text-white' : 'text-stone-500 hover:text-stone-900'}`}
              >
                GR
              </button>
            </div>

            <a 
              href="#calculator" 
              onClick={scrollToSection('calculator')}
              className="px-5 py-2.5 bg-stone-900 text-white rounded-full hover:bg-stone-800 transition-all font-bold shadow-md cursor-pointer hover:scale-105 duration-200"
            >
              {t.navBookNow}
            </a>
          </div>

          <div className="flex lg:hidden items-center gap-4">
            <div className="flex items-center border border-stone-300 rounded-full px-1.5 py-0.5 bg-white/40">
              <button onClick={() => setLang('ar')} className={`text-[9px] font-bold p-1 ${lang === 'ar' ? 'font-black text-[#C5A059]' : 'text-stone-400'}`}>عربي</button>
              <button onClick={() => setLang('en')} className={`text-[9px] font-bold p-1 ${lang === 'en' ? 'font-black text-[#C5A059]' : 'text-stone-400'}`}>EN</button>
              <button onClick={() => setLang('el')} className={`text-[9px] font-bold p-1 ${lang === 'el' ? 'font-black text-[#C5A059]' : 'text-stone-400'}`}>GR</button>
            </div>
            <button className="text-stone-900 p-2 cursor-pointer" onClick={() => setMenuOpen(!menuOpen)}>
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-[#F9F8F4] flex flex-col items-center justify-center gap-6 text-xl font-serif animate-fade-in" dir="ltr">
            <a href="#about" onClick={scrollToSection('about')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{t.navAbout}</a>
            <a href="#trails" onClick={scrollToSection('trails')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{t.navTrails}</a>
            <a href="#meet-horses" onClick={scrollToSection('meet-horses')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{t.navMeetHorses}</a>
            <a href="#pricing" onClick={scrollToSection('pricing')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{t.pricingCategory.split(' ')[0]}</a>
            <a href="#calculator" onClick={scrollToSection('calculator')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{t.navCalculator}</a>
            <a href="#reviews" onClick={scrollToSection('reviews')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{t.navReviews}</a>
            <a href="#contact" onClick={scrollToSection('contact')} className="hover:text-[#C5A059] transition-colors cursor-pointer uppercase">{lang === 'ar' ? 'اتصل بنا' : 'Contact'}</a>
            
            <a 
              href="#calculator" 
              onClick={scrollToSection('calculator')}
              className="px-8 py-3.5 bg-stone-900 text-white rounded-full shadow-lg cursor-pointer text-sm font-sans font-bold uppercase mt-4"
            >
              {t.navBookNow}
            </a>
        </div>
      )}

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <HeroScene />
        
        {/* Elegant Radial Gradient Overlay */}
        <div className="absolute inset-0 z-0 pointer-events-none bg-[radial-gradient(circle_at_center,rgba(249,248,244,0.85)_0%,rgba(249,248,244,0.5)_50%,rgba(249,248,244,0.2)_100%)]" />

        <div className="relative z-10 container mx-auto px-6 text-center mt-12">
          <div className="inline-block mb-4 px-3 py-1.5 border border-[#C5A059] text-[#C5A059] text-[10px] tracking-[0.25em] uppercase font-bold rounded-full backdrop-blur-sm bg-white/30 font-sans">
            {t.heroSub}
          </div>
          <h1 className="font-serif text-4xl md:text-6xl lg:text-[90px] font-black leading-tight md:leading-[1.1] mb-8 text-stone-900 tracking-tight">
            {t.heroTitleMain} 
            <br/>
            <span className="text-stone-600 block text-xl md:text-3xl lg:text-4xl font-light font-serif italic mt-4">{t.heroTitleSub}</span>
          </h1>
          <p className="max-w-2xl mx-auto text-base md:text-lg text-stone-700 font-light leading-relaxed mb-12 font-sans px-4">
            {t.heroDesc}
          </p>
          
          <div className="flex justify-center">
             <a href="#about" onClick={scrollToSection('about')} className="group flex flex-col items-center gap-2 text-xs font-bold text-stone-500 hover:text-stone-900 transition-colors cursor-pointer tracking-widest font-sans">
                <span>{t.heroDiscover}</span>
                <span className="p-2 border border-stone-300 rounded-full group-hover:border-stone-950 transition-colors bg-white/50 animate-bounce">
                    <ArrowDown size={14} />
                </span>
             </a>
          </div>
        </div>
      </header>

      <main>
        {/* Introduction / About Section */}
        <section id="about" className="py-24 bg-white">
          <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className={`md:col-span-5 ${isRtl ? 'text-right' : 'text-left'}`}>
              <div className="inline-block mb-3 text-[10px] font-bold tracking-widest text-[#C5A059] uppercase font-sans">{t.aboutCategory}</div>
              <h2 className="font-serif text-3xl lg:text-5xl mb-6 leading-tight text-stone-900 font-bold">{t.aboutTitle}</h2>
              <div className="w-16 h-1 bg-[#C5A059] mb-6"></div>
            </div>
            <div className={`md:col-span-7 text-[16px] text-stone-600 leading-relaxed space-y-6 ${isRtl ? 'text-right' : 'text-left'} font-sans`}>
              <p>
                <span className={`text-6xl font-serif text-[#C5A059] font-bold ${isRtl ? 'float-right ml-3' : 'float-left mr-3'} mt-[-8px]`}>{t.aboutDropcapLabel}</span>{t.aboutText1}
              </p>
              <p>
                {t.aboutText2}
              </p>
              <div className={`pt-4 flex flex-wrap gap-6 text-stone-500 text-xs font-bold tracking-wider uppercase`}>
                 <div className="flex items-center gap-1.5"><Award size={18} className="text-[#C5A059]" /> {lang === 'ar' ? "اعتماد رسمي لرعاية الخيول وإنقاذها" : lang === 'en' ? "Rescue Welfare Certified" : "Πιστοποίηση Προστασίας Ζώων"}</div>
                 <div className="flex items-center gap-1.5"><HeartHandshake size={18} className="text-[#C5A059]" /> {lang === 'ar' ? "ملجأ بيئي طبيعي 100%" : lang === 'en' ? "100% Eco Sanctuary" : "100% Οικολογικό Καταφύγιο"}</div>
              </div>
            </div>
          </div>
        </section>

        {/* The Equine Life Intro with Cyclades 3D visual */}
        <section className="py-24 bg-white border-t border-stone-100">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    <div className={isRtl ? 'text-right' : 'text-left'}>
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-stone-100 text-stone-600 text-[10px] font-bold tracking-widest uppercase rounded-full mb-6 border border-stone-200 font-sans">
                            <Compass size={14} className="text-[#C5A059]"/> {t.farmSectionCategory}
                        </div>
                        <h2 className="font-serif text-3xl md:text-5xl mb-6 text-stone-900 font-bold">{t.farmSectionTitle}</h2>
                        <p className="text-[15px] text-stone-600 mb-6 leading-relaxed font-sans">
                           {t.farmSectionDesc1}
                        </p>
                        <p className="text-[15px] text-stone-600 mb-6 leading-relaxed font-sans">
                           {t.farmSectionDesc2}
                        </p>
                    </div>
                    
                    {/* Embedded interactive 3D windmill visual */}
                    <div className="relative aspect-square max-w-lg mx-auto w-full">
                       <QuantumComputerScene />
                       <div className="absolute top-4 left-4 bg-stone-950/90 py-1.5 px-3 rounded-md text-[10px] tracking-wider text-white font-bold backdrop-blur-sm border border-stone-850">
                          {lang === 'ar' ? "نموذج ريفي تفاعلي ثلاثي الأبعاد" : lang === 'en' ? "3D CYCLADIC MODEL" : "3D ΜΟΝΤΕΛΟ ΑΝΕΜΟΜΥΛΟΥ"}
                       </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Riding Trails Section */}
        <section id="trails" className="py-24 bg-[#F9F8F4] border-t border-stone-200">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-4">
                   <span className="text-[10px] font-bold tracking-widest text-[#C5A059] uppercase font-sans block mb-2">{lang === 'ar' ? "مسارات ركوب الخيل في سانتوريني" : "SANTORINI PATHWAYS"}</span>
                   <h2 className="font-serif text-3xl md:text-5xl mb-6 text-stone-900 font-bold">{lang === 'ar' ? "تضاريس سانوتوريني ومسارات جولاتنا" : "Santorini Scenic Horse Trails"}</h2>
                </div>
                <div className="max-w-4xl mx-auto">
                    <SurfaceCodeDiagram lang={lang} />
                </div>
            </div>
        </section>

        {/* Our Horses Section */}
        <section id="meet-horses" className="py-24 bg-white border-t border-stone-200 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
                <div className="w-96 h-96 rounded-full bg-stone-500 blur-[100px] absolute top-[-100px] left-[-100px]"></div>
                <div className="w-96 h-96 rounded-full bg-[#C5A059] blur-[100px] absolute bottom-[-100px] right-[-100px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl mx-auto text-center mb-4">
                   <span className="text-[10px] font-bold tracking-widest text-[#C5A059] uppercase font-sans block mb-2">{lang === 'ar' ? "عائلتنا النبيلة المستخرجة والمدربة برفق" : "MAJESTIC COMPANIONS"}</span>
                </div>
                <div className="max-w-4xl mx-auto">
                    <TransformerDecoderDiagram lang={lang} />
                </div>
            </div>
        </section>

        {/* NEW DETAIL SECTION: Official Pricing Excursion Matrix */}
        <section id="pricing" className="py-24 bg-white border-t border-stone-200">
          <div className="container mx-auto px-6">
            <div className="max-w-4xl mx-auto text-center mb-16">
              <span className="text-[10px] font-bold tracking-widest text-[#C5A059] uppercase font-sans block mb-2">{t.pricingCategory}</span>
              <h2 className="font-serif text-3xl md:text-5xl mb-6 text-stone-900 font-bold">{t.pricingTitle}</h2>
              <p className="text-stone-600 font-sans max-w-2xl mx-auto text-sm leading-relaxed">
                {t.pricingDesc}
              </p>
            </div>

            {/* Pricing Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto items-stretch">
              
              {/* Tour 1: Beach Trail */}
              <div className="bg-[#FAF9F5] border border-stone-200 p-8 rounded-xl flex flex-col justify-between hover:border-[#C5A059] transition-all group shadow-sm hover:shadow-md">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-serif font-black text-xs tracking-wider text-stone-400 block uppercase">{lang === 'ar' ? "مسار الساحل" : "Beach Excursion"}</span>
                    <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold uppercase rounded border border-emerald-100">{lang === 'ar' ? "الأكثر استرخاءً" : "Most Relaxing"}</span>
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-stone-900 mb-4">{t.trailNameVourvoulos}</h4>
                  
                  <div className="space-y-3 mb-8 border-t border-stone-200/60 pt-4 font-sans text-xs text-stone-600">
                    <div className="flex justify-between">
                      <span>{t.priceGroupLabel}:</span>
                      <span className="font-bold text-stone-900">€80 <span className="text-[10px] text-stone-400 font-normal">{t.pricePerPerson}</span></span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t.pricePrivateLabel}:</span>
                      <span className="font-bold text-[#C5A059]">€150 <span className="text-[10px] text-stone-400 font-normal">{t.pricePerPerson}</span></span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-stone-200/60 pt-6 mt-4 font-sans text-left">
                  <span className="text-[10px] text-stone-400 font-bold uppercase block mb-3 tracking-wider">{lang === 'ar' ? "الميزات والشمولات المشمولة" : "Included Benefits"}</span>
                  <ul className="space-y-2 text-xs text-stone-600 font-sans">
                    <li className="flex items-center gap-2">✔ {lang === 'ar' ? "نظارة وقفازات وحجاب حماية الرأس" : "Supplied Helmets & Protection"}</li>
                    <li className="flex items-center gap-2">✔ {lang === 'ar' ? "مرشد خبير متاح طوال الجولة" : "Certified Guide Support"}</li>
                    <li className="flex items-center gap-2">✔ {lang === 'ar' ? "ركوب رملي بمحاذاة الشاطئ المفتوح" : "Beach Sand Riding Walk"}</li>
                  </ul>
                </div>
              </div>

              {/* Tour 2: Canyon Route */}
              <div className="bg-[#FAF9F5] border border-stone-200 p-8 rounded-xl flex flex-col justify-between hover:border-[#C5A059] transition-all group shadow-sm hover:shadow-md">
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="font-serif font-black text-xs tracking-wider text-stone-400 block uppercase">{lang === 'ar' ? "مسار الأودية" : "Canyon Route"}</span>
                    <span className="px-2.5 py-1 bg-amber-50 text-amber-700 text-[10px] font-bold uppercase rounded border border-amber-100">{lang === 'ar' ? "مغامرة جيولوجية" : "Geological Adventure"}</span>
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-stone-900 mb-4">{t.trailNameCanyon}</h4>
                  
                  <div className="space-y-3 mb-8 border-t border-stone-200/60 pt-4 font-sans text-xs text-stone-600">
                    <div className="flex justify-between">
                      <span>{t.priceGroupLabel}:</span>
                      <span className="font-bold text-stone-900">€90 <span className="text-[10px] text-stone-400 font-normal">{t.pricePerPerson}</span></span>
                    </div>
                    <div className="flex justify-between">
                      <span>{t.pricePrivateLabel}:</span>
                      <span className="font-bold text-[#C5A059]">€170 <span className="text-[10px] text-stone-400 font-normal">{t.pricePerPerson}</span></span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-stone-200/60 pt-6 mt-4 font-sans text-left">
                  <span className="text-[10px] text-stone-400 font-bold uppercase block mb-3 tracking-wider">{lang === 'ar' ? "الميزات والشمولات المشمولة" : "Included Benefits"}</span>
                  <ul className="space-y-2 text-xs text-stone-600 font-sans">
                    <li className="flex items-center gap-2">✔ {lang === 'ar' ? "نظارة وقفازات وحجاب حماية الرأس" : "Supplied Helmets & Protection"}</li>
                    <li className="flex items-center gap-2">✔ {lang === 'ar' ? "دخول إلى الشقوق والوديان البركانية العميقة" : "Passage via Volcanic Cliffways"}</li>
                    <li className="flex items-center gap-2">✔ {lang === 'ar' ? "تدريب كامل للمبتدئين مجاناً" : "Free Rookie Riding Induction"}</li>
                  </ul>
                </div>
              </div>

              {/* Tour 3: Sunset Tour */}
              <div className="bg-[#FAF9F5] border-[#C5A059]/40 border-2 p-8 rounded-xl flex flex-col justify-between hover:border-[#C5A059] transition-all group relative shadow-md">
                <div className="absolute top-0 right-1/2 translate-x-1/2 -translate-y-1/2 bg-[#C5A059] text-stone-950 font-bold font-sans text-[9px] uppercase tracking-widest py-1 px-3 rounded-full border border-[#FAF9F5]">
                  {lang === 'ar' ? "الحجز الأفضل لعام 2026" : "CROWN JEWEL EXCURSION"}
                </div>
                
                <div>
                  <div className="flex justify-between items-center mb-6 mt-2">
                    <span className="font-serif font-black text-xs tracking-wider text-[#C5A059] block uppercase">{lang === 'ar' ? "جولة الغروب الأسطورية" : "Sunset Summit"}</span>
                    <span className="px-2.5 py-1 bg-[#C5A059]/20 text-[#c57d59] text-[10px] font-bold uppercase rounded border border-[#C5A059]/30">{lang === 'ar' ? "الأكثر شعبية" : "Most Popular"}</span>
                  </div>
                  <h4 className="font-serif text-2xl font-bold text-stone-900 mb-4">{t.trailNameSunset}</h4>
                  
                  <div className="space-y-3 mb-8 border-t border-[#C5A059]/20 pt-4 font-sans text-xs text-stone-700">
                    <div className="flex justify-between">
                      <span className="font-medium text-stone-800">{t.priceGroupLabel}:</span>
                      <span className="font-bold text-stone-950">€110 <span className="text-[10px] text-stone-500 font-normal">{t.pricePerPerson}</span></span>
                    </div>
                    <div className="flex justify-between">
                      <span className="font-medium text-stone-800">{t.pricePrivateLabel}:</span>
                      <span className="font-black text-[#C5A059]">€195 <span className="text-[10px] text-stone-500 font-normal">{t.pricePerPerson}</span></span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#C5A059]/20 pt-6 mt-4 font-sans text-left">
                  <span className="text-[10px] text-stone-400 font-bold uppercase block mb-3 tracking-wider">{lang === 'ar' ? "الميزات والشمولات المشمولة" : "Included Benefits"}</span>
                  <ul className="space-y-2 text-xs text-stone-700 font-sans">
                    <li className="flex items-center gap-2">✔ {lang === 'ar' ? "نظارة وقفازات وحجاب حماية الرأس" : "Supplied Helmets & Protection"}</li>
                    <li className="flex items-center gap-2">✔ {lang === 'ar' ? "توقف لالتقاط الصور تحت ضوء الغروب الذهبي" : "Full Sunset Photography Break"}</li>
                    <li className="flex items-center gap-2">✔ {lang === 'ar' ? "عصير وسناكس تقليدية يونانية ضيافة مجانية" : "Free Local Refreshments & Fruit"}</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Booking Estimator Section */}
        <section id="calculator" className="py-24 bg-[#F9F8F4] border-t border-[#C5A059]/20">
            <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center mb-12">
                    <span className="text-[10px] font-bold tracking-widest text-[#C5A059] uppercase font-sans block mb-2">{lang === 'ar' ? "احسب وجدول تكلفة رحلتك" : "PLAN YOUR OUTING"}</span>
                    <h2 className="font-serif text-3xl md:text-5xl mb-4 text-stone-900 font-bold">{lang === 'ar' ? "حاسبة رحلات الخيل بأسعار فورية" : "Equestrian Tour Custom Rate Builder"}</h2>
                    <p className="text-stone-600 font-sans max-w-xl mx-auto text-sm leading-relaxed">
                        {lang === 'ar' 
                          ? "خطط لإنشاء رحلة مخصصة واحصل على التكلفة الفورية. نطبق خصماً قدره 10% تلقائياً عند طلب الجولة لأربع زوار فأكثر."
                          : "Adjust the parameters to determine Group Rates with a 10% discount for 4+ riders. Experience types include shared or completely exclusive private runs."}
                    </p>
                </div>
                <div className="max-w-4xl mx-auto">
                    <PerformanceMetricDiagram lang={lang} />
                </div>
            </div>
        </section>

        {/* NEW DETAIL SECTION: Genuine Guest Reviews */}
        <section id="reviews" className="py-24 bg-stone-50 border-t border-stone-200">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="text-center mb-16">
              <span className="text-[10px] font-bold tracking-widest text-[#C5A059] uppercase font-sans block mb-2">{t.reviewsCategory}</span>
              <h2 className="font-serif text-3xl md:text-4xl mb-4 text-stone-900 font-bold">{t.reviewsTitle}</h2>
              <p className="text-stone-500 max-w-xl mx-auto font-sans text-sm">
                {t.reviewsDesc}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {/* Review 1 */}
              <div className="bg-[#FAF9F5] p-8 border border-stone-200 rounded-xl flex flex-col justify-between shadow-sm relative">
                <div className="absolute top-6 right-8 text-amber-500 flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#F59E0B" stroke="#F59E0B" />)}
                </div>
                <p className="text-stone-700 italic text-sm leading-relaxed mb-6 font-serif pt-4">
                  "{t.review1Text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-stone-200/60 mt-2">
                  <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center font-bold text-stone-700 font-sans">SM</div>
                  <div>
                    <h5 className="font-sans font-bold text-xs text-stone-900">{t.review1Author.split(' - ')[0]}</h5>
                    <span className="text-[10px] text-stone-400 block uppercase font-sans font-medium">{t.review1Author.split(' - ')[1]}</span>
                  </div>
                </div>
              </div>

              {/* Review 2 */}
              <div className="bg-[#FAF9F5] p-8 border border-stone-200 rounded-xl flex flex-col justify-between shadow-sm relative">
                <div className="absolute top-6 right-8 text-amber-500 flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#F59E0B" stroke="#F59E0B" />)}
                </div>
                <p className="text-stone-700 italic text-sm leading-relaxed mb-6 font-serif pt-4">
                  "{t.review2Text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-stone-200/60 mt-2">
                  <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center font-bold text-stone-700 font-sans">JD</div>
                  <div>
                    <h5 className="font-sans font-bold text-xs text-stone-900">{t.review2Author.split(' - ')[0]}</h5>
                    <span className="text-[10px] text-stone-400 block uppercase font-sans font-medium">{t.review2Author.split(' - ')[1]}</span>
                  </div>
                </div>
              </div>

              {/* Review 3 */}
              <div className="bg-[#FAF9F5] p-8 border border-stone-200 rounded-xl flex flex-col justify-between shadow-sm relative">
                <div className="absolute top-6 right-8 text-amber-500 flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#F59E0B" stroke="#F59E0B" />)}
                </div>
                <p className="text-stone-700 italic text-sm leading-relaxed mb-6 font-serif pt-4">
                  "{t.review3Text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-stone-200/60 mt-2">
                  <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center font-bold text-stone-700 font-sans">AT</div>
                  <div>
                    <h5 className="font-sans font-bold text-xs text-stone-900">{t.review3Author.split(' - ')[0]}</h5>
                    <span className="text-[10px] text-stone-400 block uppercase font-sans font-medium">{t.review3Author.split(' - ')[1]}</span>
                  </div>
                </div>
              </div>

              {/* Review 4 */}
              <div className="bg-[#FAF9F5] p-8 border border-stone-200 rounded-xl flex flex-col justify-between shadow-sm relative">
                <div className="absolute top-6 right-8 text-amber-500 flex gap-0.5">
                  {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#F59E0B" stroke="#F59E0B" />)}
                </div>
                <p className="text-stone-700 italic text-sm leading-relaxed mb-6 font-serif pt-4">
                  "{t.review4Text}"
                </p>
                <div className="flex items-center gap-3 pt-4 border-t border-stone-200/60 mt-2">
                  <div className="w-10 h-10 rounded-full bg-stone-200 flex items-center justify-center font-bold text-stone-700 font-sans">EL</div>
                  <div>
                    <h5 className="font-sans font-bold text-xs text-stone-900">{t.review4Author.split(' - ')[0]}</h5>
                    <span className="text-[10px] text-stone-400 block uppercase font-sans font-medium">{t.review4Author.split(' - ')[1]}</span>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* NEW DETAIL SECTION: Direct Verified Contact & Google Maps Sourced Contacts */}
        <section id="contact" className="py-24 bg-stone-900 text-stone-100 border-t border-[#C5A059]/20">
          <div className="container mx-auto px-6 max-w-5xl">
            <div className="text-center mb-16">
              <span className="text-[10px] font-bold tracking-widest text-[#C5A059] uppercase font-sans block mb-2">{t.contactCategory}</span>
              <h2 className="font-serif text-3xl md:text-5xl mb-4 text-white font-bold">{t.contactTitle}</h2>
              <p className="text-stone-400 max-w-2xl mx-auto font-sans text-sm leading-relaxed">
                {t.contactSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              
              {/* Contact Information Card */}
              <div className="lg:col-span-5 bg-stone-950 p-8 rounded-xl border border-stone-800 flex flex-col justify-between text-left">
                <div className="space-y-6 pt-2">
                  
                  {/* Address */}
                  <div>
                    <div className="flex items-center gap-2 text-[#C5A059] font-bold text-xs font-sans uppercase mb-1.5">
                      <MapPin size={16} />
                      <span>{t.contactAddressLabel}</span>
                    </div>
                    <p className="text-stone-300 text-sm font-sans leading-relaxed">{t.locationAddress}</p>
                  </div>

                  {/* Telephone Numbers */}
                  <div>
                    <div className="flex items-center gap-2 text-[#C5A059] font-bold text-xs font-sans uppercase mb-2">
                      <Phone size={16} />
                      <span>{t.contactPhoneLabel}</span>
                    </div>
                    <div className="space-y-2 font-mono text-sm">
                      <a href="tel:+306975065800" className="flex items-center gap-2 p-3 bg-stone-900 hover:bg-stone-850 rounded-lg border border-stone-800 transition-colors cursor-pointer text-stone-200">
                        <span className="text-[#C5A059] font-bold text-xs bg-[#C5A059]/10 px-2 py-0.5 rounded uppercase font-sans">{lang === 'ar' ? 'موبايل/الأغابي' : 'Mobile'}</span>
                        <span>+30 697 506 5800</span>
                      </a>
                      <a href="tel:+302286025251" className="flex items-center gap-2 p-3 bg-stone-900 hover:bg-stone-850 rounded-lg border border-stone-800 transition-colors cursor-pointer text-stone-200">
                        <span className="text-[#C5A059] font-bold text-xs bg-[#C5A059]/10 px-2 py-0.5 rounded uppercase font-sans">{lang === 'ar' ? 'أرضي المزرعة' : 'Landline'}</span>
                        <span>+30 22860 25251</span>
                      </a>
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <div className="flex items-center gap-2 text-[#C5A059] font-bold text-xs font-sans uppercase mb-2">
                      <Mail size={16} />
                      <span>{t.contactEmailLabel}</span>
                    </div>
                    <a href="mailto:info@horseland.gr" className="flex items-center gap-2.5 p-3 bg-stone-900 hover:bg-stone-850 rounded-lg border border-stone-800 transition-colors font-mono text-sm text-stone-200 cursor-pointer">
                      <span>info@horseland.gr</span>
                    </a>
                  </div>

                </div>

                {/* Direct Action Call buttons */}
                <div className="mt-8 pt-6 border-t border-stone-800 space-y-3 font-sans">
                  {/* WhatsApp click */}
                  <a 
                    href="https://wa.me/306975065800" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="flex justify-center items-center gap-2 py-3 bg-[#25D366] hover:bg-emerald-600 text-[#1a1a1a] transition-colors duration-250 rounded-lg text-xs font-black uppercase tracking-wider cursor-pointer font-sans shadow-lg text-stone-105"
                  >
                    <MessageCircle size={16} fill="#1a1a1a" />
                    <span>{lang === 'ar' ? 'راسلنا مباشرة عبر الوتساب' : 'Chat via WhatsApp'}</span>
                  </a>
                  <span className="text-[10px] text-stone-500 text-center block leading-normal">{t.contactWhatsAppTip}</span>
                </div>
              </div>

              {/* Dynamic Map and Guidelines */}
              <div className="lg:col-span-7 bg-stone-950 p-8 rounded-xl border border-stone-800 flex flex-col justify-between text-left">
                <div>
                  <div className="flex items-center gap-2 text-[#C5A059] font-bold text-xs font-sans uppercase mb-1.5">
                    <Compass size={16} />
                    <span>{t.contactSocialsLabel}</span>
                  </div>
                  <h4 className="font-serif text-2xl text-white mb-6 font-bold leading-tight">{lang === 'ar' ? "تابع مجتمع هيرسلاند لإنقاذ الخيول" : "Follow Horseland Rescue Community"}</h4>
                  
                  {/* Real Verified Social link cards Sourced directly from google map listings */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans text-xs">
                    
                    {/* Facebook Sourced */}
                    <a 
                      href="https://www.facebook.com/santorini.horseland/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-4 rounded-lg bg-stone-900 hover:bg-stone-850 border border-stone-800 block transition-all hover:border-slate-600 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 font-bold text-stone-100 mb-2">
                        <Facebook size={18} className="text-blue-500" />
                        <span>Facebook</span>
                      </div>
                      <p className="text-stone-400 text-[11px] leading-relaxed">
                        {lang === 'ar' ? "صفحتنا المعتمدة لليوميات وأخبار الخيول." : "Our authenticated profile and rescue updates."}
                      </p>
                    </a>

                    {/* Instagram Sourced */}
                    <a 
                      href="https://www.instagram.com/santorini.horseland/" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-4 rounded-lg bg-stone-900 hover:bg-stone-850 border border-stone-800 block transition-all hover:border-pink-600 cursor-pointer"
                    >
                      <div className="flex items-center gap-2 font-bold text-stone-100 mb-2">
                        <Instagram size={18} className="text-pink-500" />
                        <span>Instagram</span>
                      </div>
                      <p className="text-stone-400 text-[11px] leading-relaxed">
                        {lang === 'ar' ? "لقطات الغروب ووراء الكواليس مع خيولنا." : "Glorious sunsets and behind-the-scenes content."}
                      </p>
                    </a>

                    {/* TripAdvisor Listing */}
                    <a 
                      href="https://www.tripadvisor.com/Attraction_Review-g482937-d11928095-Reviews-Horseland_Santorini-Firostefani_Santorini_Cyclades_South_Aegean.html" 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="p-4 rounded-lg bg-stone-900 hover:bg-stone-850 border border-stone-800 block transition-all hover:border-emerald-600 cursor-pointer sm:col-span-2"
                    >
                      <div className="flex items-center gap-2 font-bold text-stone-100 mb-2">
                        <Award size={18} className="text-emerald-500" />
                        <span>TripAdvisor (5/5 Certificate of Excellence)</span>
                      </div>
                      <p className="text-stone-400 text-[11px] leading-relaxed">
                        {lang === 'ar' ? "ابحث عنا وتأكد من تقييم ضيوفنا السابقين وتصنيفنا الذهبي." : "Read comprehensive ratings, traveler stories, and verified welfare reviews from our past riders."}
                      </p>
                    </a>

                  </div>
                </div>

                <div className="border-t border-stone-800/80 pt-6 mt-8">
                  {/* Google Map launching button */}
                  <a 
                     href="https://maps.google.com/?q=Horseland-+Farm+Horse+Riding,+Vourvoulos,+Greece" 
                     target="_blank" 
                     rel="noopener noreferrer" 
                     className="flex justify-center items-center gap-2 py-3 bg-[#C5A059] hover:bg-white text-stone-900 transition-colors duration-250 rounded-lg text-xs font-bold uppercase tracking-widest cursor-pointer font-sans"
                  >
                     <Compass size={14} />
                     {lang === 'ar' ? "فتح موقعنا ومكاننا مباشرة على خرائط جوجل" : "Launch Google Maps Directions"}
                  </a>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section id="faq" className="py-24 bg-[#F5F4F0] border-t border-stone-200">
           <div className="container mx-auto px-6 max-w-3xl">
               <div className="text-center mb-12">
                   <span className="text-[10px] font-bold tracking-widest text-[#C5A059] uppercase font-sans block mb-2">{t.faqCategory}</span>
                   <h2 className="font-serif text-3xl md:text-4xl mb-4 text-stone-900 font-bold">{t.faqTitle}</h2>
               </div>

               <div className="space-y-4 font-sans text-left">
                  {[
                     { q: t.faq1Q, a: t.faq1A },
                     { q: t.faq2Q, a: t.faq2A },
                     { q: t.faq3Q, a: t.faq3A }
                  ].map((item, idx) => (
                     <div key={idx} className="bg-white rounded-lg border border-stone-200 overflow-hidden">
                        <button 
                           onClick={() => setOpenFaq(openFaq === idx ? null : idx)}
                           className="w-full p-5 text-left flex justify-between items-center font-bold text-stone-800 hover:text-stone-900 cursor-pointer text-sm"
                        >
                           <span className="pr-4">{item.q}</span>
                           <span className="text-[#C5A059] font-bold text-lg">{openFaq === idx ? '−' : '+'}</span>
                        </button>
                        {openFaq === idx && (
                           <div className="p-5 border-t border-stone-100 text-stone-600 text-xs leading-relaxed bg-[#FAF9F5]">
                               {item.a}
                           </div>
                        )}
                     </div>
                  ))}
               </div>
           </div>
        </section>

        {/* Local Greek Hospitality Team (Our Rescue Family) */}
        <section className="py-24 bg-[#FAF9F5] border-t border-stone-200">
           <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <span className="text-[10px] font-bold tracking-widest text-[#C5A059] uppercase font-sans block mb-2">{lang === 'ar' ? "تعرف على عائلتنا النبيلة" : t.aboutCategory}</span>
                    <h2 className="font-serif text-3xl md:text-5xl mb-4 text-stone-900 font-bold">{lang === 'ar' ? "فريق الإنقاذ في هيرسلاند" : "Our Rescue Team"}</h2>
                    <p className="text-stone-500 max-w-xl mx-auto font-sans text-sm">
                      {lang === 'ar'
                        ? "كل جولة تشارك بها معنا تدعم مباشرة مزرعتنا ومدخولها الخيري، مما يمكننا من تغذية وطبابة الخيول المهجورة والضالة بالكامل."
                        : "Every tour supports our rescue farm, enabling medical aid and food securement for local abandoned and injured horses."}
                    </p>
                </div>
                
                <div className="flex flex-col md:flex-row gap-8 justify-center items-stretch flex-wrap">
                    {guides[lang].map((guide, i) => (
                      <TeamCard 
                        key={i}
                        name={guide.name} 
                        role={guide.role} 
                        description={guide.description} 
                        emoji={guide.emoji}
                      />
                    ))}
                </div>
           </div>
        </section>

      </main>

      <footer className="bg-stone-900 text-stone-400 py-16 border-t border-stone-850">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-8 font-sans">
            <div className="text-center md:text-left">
                <div className="text-white font-serif font-black text-2xl mb-2">{t.footerTitle}</div>
                <p className="text-xs text-stone-500">{t.footerDesc}</p>
            </div>
            <div className="flex gap-4 text-xs font-bold text-[#C5A059]">
               <a href="#about" onClick={scrollToSection('about')} className="hover:underline">{t.navAbout}</a>
               <span>•</span>
               <a href="#trails" onClick={scrollToSection('trails')} className="hover:underline">{t.navTrails}</a>
               <span>•</span>
               <a href="#calculator" onClick={scrollToSection('calculator')} className="hover:underline">{t.navCalculator}</a>
            </div>
        </div>
        <div className="text-center mt-12 text-[10px] text-stone-600 font-sans border-t border-stone-850 pt-8 max-w-xl mx-auto px-4">
            {t.footerNote}
        </div>
      </footer>
    </div>
  );
};

export default App;
