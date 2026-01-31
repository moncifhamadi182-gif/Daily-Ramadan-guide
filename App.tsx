
import React, { useState, useEffect } from 'react';
import Navigation from './components/Navigation';
import { Page, Category, Hadith } from './types';
import { CATEGORY_DATA, GENERAL_TIPS, QUOTES, COUNTRIES_INFO, QURAN_PLANS, SAHIH_HADITHS, SPORTS_PLANS, MORNING_ADHKAR, EVENING_ADHKAR } from './constants';
import { getRamadanMotivation } from './services/geminiService';

// Moved outside to prevent re-creation on every render (Performance Fix)
const Lantern = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 200" className={`w-24 h-48 drop-shadow-[0_0_15px_rgba(251,191,36,0.8)] ${className}`} xmlns="http://www.w3.org/2000/svg">
    {/* String */}
    <line x1="50" y1="0" x2="50" y2="20" stroke="#d4af37" strokeWidth="2" />
    {/* Ring */}
    <circle cx="50" cy="25" r="5" stroke="#d4af37" strokeWidth="2" fill="none" />
    {/* Top Cap */}
    <path d="M30 40 L70 40 L60 30 L40 30 Z" fill="#b45309" stroke="#d4af37" />
    {/* Body */}
    <path d="M30 40 L20 80 L30 140 L70 140 L80 80 L70 40 Z" fill="rgba(251, 191, 36, 0.2)" stroke="#d4af37" strokeWidth="2" />
    {/* Inner Light */}
    <circle cx="50" cy="90" r="15" fill="#fbbf24" filter="blur(5px)" className="animate-pulse" />
    {/* Bottom */}
    <path d="M30 140 L40 160 L60 160 L70 140 Z" fill="#b45309" stroke="#d4af37" />
  </svg>
);

const Moon = () => (
  <div className="absolute top-10 left-10 text-9xl filter drop-shadow-[0_0_30px_rgba(255,255,255,0.6)] animate-pulse opacity-80 pointer-events-none">
    🌙
  </div>
);

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);
  const [aiQuote, setAiQuote] = useState<string>('');
  const [isLoadingQuote, setIsLoadingQuote] = useState(false);
  
  // Hadith State
  const [currentHadith, setCurrentHadith] = useState<Hadith>(SAHIH_HADITHS[0]);
  const [isHadithAnimating, setIsHadithAnimating] = useState(false);

  // Adhkar State
  const [adhkarType, setAdhkarType] = useState<'morning' | 'evening'>('morning');
  const [adhkarCounts, setAdhkarCounts] = useState<{[key: number]: number}>({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  // Reset counts when switching adhkar type
  useEffect(() => {
    setAdhkarCounts({});
  }, [adhkarType]);

  const handleFetchQuote = async () => {
    setIsLoadingQuote(true);
    const quote = await getRamadanMotivation();
    setAiQuote(quote);
    setIsLoadingQuote(false);
  };

  const handleRandomHadith = () => {
    setIsHadithAnimating(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * SAHIH_HADITHS.length);
      setCurrentHadith(SAHIH_HADITHS[randomIndex]);
      setIsHadithAnimating(false);
    }, 300); // Short delay for animation effect
  };

  const handleDhikrClick = (index: number, maxCount: number) => {
    setAdhkarCounts(prev => {
      const current = prev[index] || 0;
      if (current >= maxCount) return prev;
      return { ...prev, [index]: current + 1 };
    });
  };

  const renderHome = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 relative">
      <Moon />
      
      {/* Lanterns Decoration */}
      <div className="absolute top-0 right-10 hidden md:block animate-bounce duration-[3000ms]">
        <Lantern />
      </div>
      <div className="absolute top-[-20px] left-1/4 hidden md:block animate-bounce duration-[4000ms]">
         <Lantern className="w-16 h-32 opacity-80" />
      </div>

      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-indigo-950 via-slate-900 to-black text-white p-8 md:p-16 mb-12 shadow-2xl border border-amber-500/30">
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <h1 className="text-4xl md:text-7xl font-black mb-6 leading-tight traditional-font text-amber-400 text-glow">
            رمضان كريم
          </h1>
          <p className="text-lg md:text-2xl text-indigo-100 mb-8 leading-relaxed font-light">
            دليلك الرمضاني الشامل. عادات، عبادات، وتقاليد تجمعنا من المحيط إلى الخليج تحت ضوء الهلال.
          </p>
          <div className="flex flex-wrap gap-4 justify-center">
            <button 
              onClick={() => setCurrentPage('categories')}
              className="px-8 py-3 bg-amber-500 hover:bg-amber-400 text-amber-950 font-bold rounded-full transition-all transform hover:scale-105 shadow-[0_0_20px_rgba(245,158,11,0.5)] border border-amber-300"
            >
              نظم وقتك
            </button>
             <button 
              onClick={() => setCurrentPage('adhkar')}
              className="px-8 py-3 bg-blue-700/50 hover:bg-blue-600/50 backdrop-blur-sm text-blue-100 font-bold rounded-full transition-all border border-blue-500/50"
            >
              الأذكار 📿
            </button>
            <button 
              onClick={() => setCurrentPage('khatam')}
              className="px-8 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-sm text-amber-100 font-bold rounded-full transition-all border border-amber-500/50"
            >
              ختم القرآن 📖
            </button>
             <button 
              onClick={() => setCurrentPage('hadith')}
              className="px-8 py-3 bg-emerald-700/50 hover:bg-emerald-600/50 backdrop-blur-sm text-emerald-100 font-bold rounded-full transition-all border border-emerald-500/50"
            >
              حديث اليوم 📜
            </button>
             <button 
              onClick={() => setCurrentPage('sports')}
              className="px-8 py-3 bg-red-900/50 hover:bg-red-800/50 backdrop-blur-sm text-red-100 font-bold rounded-full transition-all border border-red-500/50"
            >
              رياضة 🥊
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-amber-500/20 hover:border-amber-400 hover:shadow-[0_0_15px_rgba(251,191,36,0.2)] transition-all">
          <div className="text-5xl mb-4 text-center">🕌</div>
          <h3 className="text-2xl font-bold text-amber-400 mb-2 traditional-font text-center">روحانيات</h3>
          <p className="text-slate-300 text-center">برامج عبادة متوازنة لكافة الفئات لتعمير الأوقات بالطاعات.</p>
        </div>
        <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-amber-500/20 hover:border-amber-400 hover:shadow-[0_0_15px_rgba(251,191,36,0.2)] transition-all">
          <div className="text-5xl mb-4 text-center">🌍</div>
          <h3 className="text-2xl font-bold text-amber-400 mb-2 traditional-font text-center">عاداتنا</h3>
          <p className="text-slate-300 text-center">اكتشف تنوع الموائد والتقاليد الرمضانية في وطننا العربي الكبير.</p>
        </div>
        <div className="bg-slate-900/50 backdrop-blur-sm p-8 rounded-2xl border border-amber-500/20 hover:border-amber-400 hover:shadow-[0_0_15px_rgba(251,191,36,0.2)] transition-all">
          <div className="text-5xl mb-4 text-center">✨</div>
          <h3 className="text-2xl font-bold text-amber-400 mb-2 traditional-font text-center">زاد الصائم</h3>
          <p className="text-slate-300 text-center">نصائح صحية وحكم يومية تعينك على الصيام والقيام.</p>
        </div>
      </div>

      <div className="bg-gradient-to-r from-amber-900/80 to-indigo-950/80 rounded-2xl p-8 shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6 border border-amber-500/40 relative overflow-hidden">
        <div className="relative z-10 w-full">
          <h4 className="text-2xl font-bold text-amber-300 mb-2 traditional-font">محتاج دفعة معنوية؟</h4>
          <p className="text-amber-100 mb-4">اطلب نصيحة أو حكمة رمضانية ملهمة.</p>
          
          <div className="flex gap-4 items-center">
             <button 
              onClick={handleFetchQuote}
              disabled={isLoadingQuote}
              className="whitespace-nowrap px-6 py-3 bg-amber-500 text-amber-950 rounded-xl font-bold hover:bg-amber-400 transition-colors disabled:opacity-50 shadow-lg"
            >
              {isLoadingQuote ? 'جاري التحضير...' : 'تحفيز ✨'}
            </button>
          </div>

          {aiQuote && (
            <div className="mt-6 p-6 bg-black/40 backdrop-blur-md rounded-xl border-r-4 border-amber-400 text-white font-medium italic text-lg leading-relaxed shadow-inner">
              "{aiQuote}"
            </div>
          )}
        </div>
      </div>
    </div>
  );

  const renderAdhkar = () => {
    const data = adhkarType === 'morning' ? MORNING_ADHKAR : EVENING_ADHKAR;
    const themeColor = adhkarType === 'morning' ? 'amber' : 'indigo';
    
    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="text-center mb-10">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-400 mb-4 traditional-font text-glow">
            {adhkarType === 'morning' ? 'أذكار الصباح' : 'أذكار المساء'}
          </h2>
          <p className="text-slate-300">
            {adhkarType === 'morning' ? 'ابدأ يومك بذكر الله والانشراح.' : 'اختم يومك بالتحصين والتوكل على الله.'}
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="bg-slate-900/50 p-2 rounded-full border border-slate-700 backdrop-blur-sm inline-flex">
            <button
              onClick={() => setAdhkarType('morning')}
              className={`px-8 py-3 rounded-full text-lg font-bold transition-all duration-300 flex items-center gap-2 ${
                adhkarType === 'morning'
                  ? 'bg-amber-500 text-amber-950 shadow-[0_0_15px_rgba(245,158,11,0.5)]'
                  : 'text-slate-400 hover:text-amber-400'
              }`}
            >
              <span>☀️</span> الصباح
            </button>
            <button
              onClick={() => setAdhkarType('evening')}
              className={`px-8 py-3 rounded-full text-lg font-bold transition-all duration-300 flex items-center gap-2 ${
                adhkarType === 'evening'
                  ? 'bg-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]'
                  : 'text-slate-400 hover:text-indigo-400'
              }`}
            >
              <span>🌙</span> المساء
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {data.map((dhikr, idx) => {
            const currentCount = adhkarCounts[idx] || 0;
            const isComplete = currentCount >= dhikr.count;
            
            return (
              <div 
                key={idx}
                onClick={() => handleDhikrClick(idx, dhikr.count)}
                className={`relative overflow-hidden rounded-2xl border transition-all duration-300 cursor-pointer select-none
                  ${isComplete 
                    ? 'bg-emerald-900/20 border-emerald-500/30' 
                    : `bg-slate-900/80 border-${themeColor}-500/20 hover:border-${themeColor}-400 hover:bg-slate-800`
                  }
                  shadow-lg backdrop-blur-md p-6 group
                `}
              >
                {/* Progress Bar Background */}
                <div 
                  className={`absolute bottom-0 left-0 h-1 transition-all duration-500
                    ${isComplete ? 'bg-emerald-500' : `bg-${themeColor}-500`}
                  `}
                  style={{ width: `${(currentCount / dhikr.count) * 100}%` }}
                ></div>

                <div className="relative z-10">
                  <p className={`text-xl md:text-2xl font-medium leading-relaxed mb-6 traditional-font
                    ${isComplete ? 'text-emerald-100/70' : 'text-white'}
                  `}>
                    {dhikr.text}
                  </p>
                  
                  <div className="flex justify-between items-end">
                    <span className={`text-xs md:text-sm font-bold px-3 py-1 rounded-full border
                      ${isComplete 
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' 
                        : `bg-${themeColor}-500/10 text-${themeColor}-200 border-${themeColor}-500/20`
                      }
                    `}>
                      {dhikr.reward || "ذكر ودعاء"}
                    </span>

                    <div className="flex flex-col items-end">
                      <span className="text-slate-400 text-xs mb-1">العدد</span>
                      <div className={`text-3xl font-bold traditional-font
                        ${isComplete ? 'text-emerald-400' : `text-${themeColor}-400`}
                      `}>
                        {dhikr.count - currentCount}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Click Ripple Effect Hint */}
                {!isComplete && (
                  <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white/20 text-4xl font-bold">اضغط للعد</span>
                  </div>
                )}
                
                {isComplete && (
                  <div className="absolute top-4 left-4 text-emerald-500 text-2xl animate-in zoom-in spin-in-12 duration-300">
                    ✓
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    );
  };

  const renderHadith = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-bold text-amber-400 mb-4 traditional-font text-glow">من هدي النبوة</h2>
        <p className="text-slate-300">أحاديث صحيحة تنير درب الصائم وتزيد الإيمان.</p>
      </div>

      <div className="relative bg-[#0f172a] rounded-[2rem] p-2 shadow-2xl border border-amber-500/30 overflow-hidden">
        {/* Decorative Borders */}
        <div className="absolute top-0 left-0 w-24 h-24 border-t-4 border-l-4 border-amber-500 rounded-tl-3xl z-10 opacity-60"></div>
        <div className="absolute top-0 right-0 w-24 h-24 border-t-4 border-r-4 border-amber-500 rounded-tr-3xl z-10 opacity-60"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 border-b-4 border-l-4 border-amber-500 rounded-bl-3xl z-10 opacity-60"></div>
        <div className="absolute bottom-0 right-0 w-24 h-24 border-b-4 border-r-4 border-amber-500 rounded-br-3xl z-10 opacity-60"></div>
        
        {/* Content Container */}
        <div className="bg-slate-900/80 backdrop-blur-md rounded-[1.8rem] p-8 md:p-16 text-center min-h-[400px] flex flex-col items-center justify-center relative z-20">
          <div className="text-5xl mb-8 animate-pulse text-amber-400">📜</div>
          
          <div className={`transition-all duration-500 ${isHadithAnimating ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'}`}>
            <h3 className="text-2xl md:text-4xl font-bold text-white mb-8 leading-loose traditional-font">
              {currentHadith.text}
            </h3>
            <p className="text-amber-400/80 text-lg font-medium border-t border-amber-500/20 inline-block pt-4 px-8">
              {currentHadith.source}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-12 text-center">
        <button 
          onClick={handleRandomHadith}
          className="px-10 py-4 bg-gradient-to-r from-amber-600 to-amber-500 text-amber-950 text-xl font-bold rounded-full hover:from-amber-500 hover:to-amber-400 transition-all transform hover:scale-105 shadow-[0_0_30px_rgba(245,158,11,0.4)] border border-amber-300/50 flex items-center gap-3 mx-auto"
        >
          <span>حديث آخر</span>
          <span className="text-2xl">↺</span>
        </button>
      </div>
    </div>
  );

  const renderKhatam = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center mb-12">
        <h2 className="text-4xl md:text-5xl font-bold text-amber-400 mb-4 traditional-font text-glow">جداول ختم القرآن الكريم</h2>
        <p className="text-slate-300 max-w-2xl mx-auto">
          قال رسول الله صلى الله عليه وسلم: "اقرؤوا القرآن فإنه يأتي يوم القيامة شفيعاً لأصحابه".
          اختر الجدول الذي يناسب همتك ووقتك.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-8">
        {QURAN_PLANS.map((plan, idx) => (
          <div key={idx} className="bg-slate-900/80 backdrop-blur-md rounded-2xl overflow-hidden border border-amber-500/30 hover:border-amber-400 transition-all shadow-lg flex flex-col">
            <div className="bg-gradient-to-l from-amber-900/50 to-slate-900 p-6 border-b border-amber-500/20">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-2xl font-bold text-amber-300 traditional-font mb-1">{plan.title}</h3>
                  <span className="text-sm px-3 py-1 bg-amber-500/20 text-amber-200 rounded-full border border-amber-500/20 inline-block">
                    {plan.intensity}
                  </span>
                </div>
                <div className="text-4xl">📖</div>
              </div>
              <p className="text-slate-400 mt-4 text-sm">{plan.description}</p>
            </div>
            
            <div className="p-6 flex-grow">
               <div className="flex items-center justify-between bg-black/40 p-4 rounded-xl mb-6">
                 <span className="text-slate-300">المجموع اليومي:</span>
                 <span className="text-xl font-bold text-white">{plan.totalDailyPages} صفحة (جزء)</span>
               </div>
               
               <div className="space-y-3">
                 {plan.distribution.map((dist, i) => (
                   <div key={i} className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg hover:bg-slate-700/50 transition-colors">
                     <span className="text-amber-100 font-medium flex items-center gap-2">
                       <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                       بعد {dist.prayer}
                     </span>
                     <span className="text-white font-bold">{dist.amount}</span>
                   </div>
                 ))}
               </div>
            </div>
          </div>
        ))}
      </div>
      
      <div className="mt-12 p-6 bg-indigo-950/40 rounded-2xl border border-indigo-500/30 text-center">
        <p className="text-indigo-200">
          💡 <strong>نصيحة:</strong> هذه التقسيمات تعتمد على مصحف المدينة (604 صفحة). يمكنك قراءة المقدار قبل الصلاة أو بعدها حسب ما يتيسر لك.
        </p>
      </div>
    </div>
  );

  const renderSports = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700 relative -mx-4 sm:-mx-6 lg:-mx-8 px-4 sm:px-6 lg:px-8 py-10 min-h-screen">
      {/* Background Image - Full visibility with minimal bottom gradient */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=1974&auto=format&fit=crop')] bg-cover bg-center"></div>
        {/* Gradient starting from black at bottom to transparent at 40% height to show image clearly */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/70 to-transparent z-10"></div>
      </div>

      <div className="relative z-20 pt-10">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-7xl font-black text-white mb-4 traditional-font tracking-wide drop-shadow-[0_4px_4px_rgba(0,0,0,0.8)]" style={{textShadow: '2px 2px 0 #991b1b'}}>
            رياضة الصائم
          </h2>
          <div className="inline-flex items-center justify-center gap-2 text-white font-mono text-sm tracking-widest uppercase bg-black/60 px-4 py-2 rounded-full backdrop-blur-sm border border-red-500/30">
            <span className="text-gray-300">Designed by</span>
            <a 
              href="https://www.instagram.com/nr_sidahmad/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-red-500 font-bold hover:text-red-400 transition-colors hover:underline"
            >
              nr_sidahmad
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
          {SPORTS_PLANS.map((plan, idx) => (
            <div key={idx} className="group relative bg-black/70 backdrop-blur-md rounded-3xl overflow-hidden border border-red-500/30 hover:border-red-500/80 transition-all duration-500 hover:shadow-[0_0_30px_rgba(220,38,38,0.3)]">
              <div className="absolute inset-0 bg-gradient-to-br from-red-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="p-8">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h3 className="text-3xl font-bold text-white mb-2 traditional-font">{plan.name}</h3>
                    <div className="inline-flex items-center px-3 py-1 rounded-full bg-red-600/20 border border-red-500/50 text-red-200 text-xs font-bold">
                      {plan.intensity}
                    </div>
                  </div>
                  <div className="text-6xl filter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">{plan.image}</div>
                </div>

                <div className="mb-6 p-4 bg-red-950/40 rounded-xl border-l-4 border-red-600">
                  <span className="block text-red-400 text-xs font-bold uppercase mb-1">الوقت المناسب</span>
                  <p className="text-white font-medium">{plan.bestTime}</p>
                </div>

                <p className="text-gray-300 mb-6 leading-relaxed font-medium">{plan.description}</p>

                <div className="space-y-3">
                  <h4 className="text-white font-bold text-lg mb-2 flex items-center gap-2">
                    <span className="w-1.5 h-6 bg-red-600 rounded-full"></span>
                    نصائح المدرب
                  </h4>
                  {plan.tips.map((tip, i) => (
                    <div key={i} className="flex items-start gap-3 text-sm text-gray-200 group-hover:text-white transition-colors">
                      <span className="text-red-500 mt-1">➢</span>
                      <span>{tip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center max-w-2xl mx-auto pb-10">
          <div className="bg-black/60 backdrop-blur-sm p-6 rounded-2xl border border-red-900/30">
            <p className="text-gray-300 text-sm italic">
              "القوة لا تأتي من المقدرة الجسدية، بل تأتي من إرادة لا تقهر."
              <br />
              <a 
                href="https://www.instagram.com/nr_sidahmad/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-red-500 not-italic font-bold mt-2 block hover:text-red-400 transition-colors hover:underline"
              >
                nr_sidahmad
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  const renderCountries = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h2 className="text-4xl md:text-5xl font-bold text-amber-400 mb-4 text-center traditional-font text-glow">رمضان حول العالم العربي</h2>
      <p className="text-slate-300 text-center mb-12 max-w-2xl mx-auto">اختلاف الثقافات ووحدة القلوب. تعرف على أبرز الأطباق والعادات التي تميز كل بلد في الشهر الفضيل.</p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {COUNTRIES_INFO.map((country, idx) => (
          <div key={idx} className="bg-slate-800/60 backdrop-blur-md rounded-xl p-6 border border-white/5 hover:border-amber-500/50 hover:bg-slate-800 transition-all group">
            <div className="flex items-center justify-between mb-4 border-b border-white/10 pb-2">
              <h3 className="text-2xl font-bold text-white traditional-font">{country.name}</h3>
              <span className="text-4xl shadow-sm">{country.flag}</span>
            </div>
            <div className="space-y-4">
              <div>
                <span className="text-amber-400 font-bold text-sm block mb-1">أشهر الأطباق:</span>
                <p className="text-gray-300 text-sm">{country.food}</p>
              </div>
              <div>
                <span className="text-amber-400 font-bold text-sm block mb-1">عادات مميزة:</span>
                <p className="text-gray-300 text-sm">{country.tradition}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderCategories = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h2 className="text-4xl font-bold text-amber-400 mb-10 text-center traditional-font text-glow">اختر البرنامج المناسب لك</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {Object.entries(CATEGORY_DATA).map(([key, data]) => (
          <div 
            key={key}
            onClick={() => {
              setSelectedCategory(key as Category);
              setCurrentPage('schedule');
            }}
            className="group cursor-pointer bg-slate-800/80 backdrop-blur-md rounded-2xl p-8 shadow-lg border border-slate-700 hover:border-amber-500 transition-all text-center relative overflow-hidden"
          >
             <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-500 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
            <div className="text-6xl mb-6 transition-transform group-hover:scale-110 filter drop-shadow-[0_0_10px_rgba(255,255,255,0.3)]">
              {key === Category.STUDENT ? '🎓' : key === Category.WORKER ? '💼' : '🏠'}
            </div>
            <h3 className="text-2xl font-bold text-white mb-3 traditional-font">{data.title}</h3>
            <p className="text-gray-400 mb-8">{data.description}</p>
            <span className="inline-block px-8 py-3 bg-amber-500/10 text-amber-400 border border-amber-500/30 font-bold rounded-full group-hover:bg-amber-500 group-hover:text-amber-950 transition-colors">
              عرض الجدول
            </span>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTips = () => (
    <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
      <h2 className="text-4xl font-bold text-amber-400 mb-12 text-center traditional-font text-glow">زاد الصائم الصحي والإيماني</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {GENERAL_TIPS.map((tip, idx) => (
          <div key={idx} className="bg-slate-900/60 backdrop-blur-md p-8 rounded-2xl shadow-sm border-r-4 border-amber-500 flex gap-6 hover:bg-slate-800 transition-colors">
            <div className="text-5xl shrink-0 filter drop-shadow-md">{tip.icon}</div>
            <div>
              <h3 className="text-2xl font-bold text-amber-200 mb-3 traditional-font">{tip.title}</h3>
              <p className="text-gray-300 leading-relaxed font-medium">{tip.content}</p>
            </div>
          </div>
        ))}
      </div>
      
      <div className="bg-[#0f172a] rounded-3xl p-10 text-white relative overflow-hidden shadow-2xl border border-amber-500/20">
        <h3 className="text-3xl font-bold mb-8 text-amber-400 traditional-font">مقتطفات رمضانية</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
          {QUOTES.map((quote, idx) => (
            <div key={idx} className="bg-white/5 p-6 rounded-xl border border-white/5 backdrop-blur-sm italic text-lg hover:bg-white/10 transition-colors">
              <span className="text-amber-400 text-2xl ml-2">❝</span>
              {quote}
            </div>
          ))}
        </div>
        <div className="absolute top-[-10%] right-[-5%] text-9xl opacity-5 rotate-12">☪️</div>
      </div>
    </div>
  );

  const renderSchedule = () => {
    const category = selectedCategory || Category.STUDENT;
    const data = CATEGORY_DATA[category];

    return (
      <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-bold text-amber-400 traditional-font">{data.title}</h2>
            <p className="text-gray-300">مقترح لجدول يومي يعينك على الطاعة والإنجاز.</p>
          </div>
          <button 
            onClick={() => setCurrentPage('categories')}
            className="px-6 py-2 rounded-full border border-amber-500 text-amber-400 font-bold hover:bg-amber-500 hover:text-amber-950 transition-colors flex items-center gap-2"
          >
            تغيير الفئة ↺
          </button>
        </div>

        <div className="bg-slate-900/80 backdrop-blur-md rounded-3xl shadow-xl overflow-hidden border border-slate-700">
          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-amber-900/40 text-amber-200">
                  <th className="px-6 py-5 font-bold text-lg traditional-font">التوقيت</th>
                  <th className="px-6 py-5 font-bold text-lg traditional-font">النشاط</th>
                  <th className="px-6 py-5 font-bold w-20 text-center">الرمز</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {data.schedule.map((item, idx) => (
                  <tr key={idx} className="hover:bg-amber-500/10 transition-colors group">
                    <td className="px-6 py-5 font-bold text-amber-400/80 whitespace-nowrap border-l border-slate-700">
                      {item.time}
                    </td>
                    <td className="px-6 py-5 text-gray-200 font-medium">
                      {item.activity}
                    </td>
                    <td className="px-6 py-5 text-3xl text-center group-hover:scale-110 transition-transform filter drop-shadow-sm">
                      {item.icon}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="mt-8 p-6 bg-amber-900/20 rounded-2xl border border-amber-500/30 shadow-sm flex items-start gap-4">
          <div className="text-3xl">💡</div>
          <p className="text-amber-100/80 text-sm leading-loose">
            <strong>تذكير:</strong> هذه الجداول مقترحة ويمكن تعديلها حسب توقيت مدينتك وظروفك الخاصة. العبرة بالكيف لا بالكم. تقبل الله منا ومنكم.
          </p>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 w-full relative z-10">
        {currentPage === 'home' && renderHome()}
        {currentPage === 'hadith' && renderHadith()}
        {currentPage === 'khatam' && renderKhatam()}
        {currentPage === 'sports' && renderSports()}
        {currentPage === 'adhkar' && renderAdhkar()}
        {currentPage === 'categories' && renderCategories()}
        {currentPage === 'tips' && renderTips()}
        {currentPage === 'schedule' && renderSchedule()}
        {currentPage === 'countries' && renderCountries()}
      </main>

      <footer className="bg-black/80 backdrop-blur-lg text-white py-12 border-t border-amber-500/30 relative z-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="text-4xl mb-4 text-amber-400 animate-pulse">☪️</div>
          <h2 className="text-2xl font-bold mb-4 traditional-font text-amber-100">رمضان يجمعنا على الخير</h2>
          <p className="text-slate-400 mb-8 max-w-md mx-auto">نسأل الله أن يجعل هذا العمل خالصاً لوجهه الكريم.</p>
          <div className="flex justify-center space-x-reverse space-x-6 mb-8 text-sm text-slate-300">
            <button onClick={() => setCurrentPage('home')} className="hover:text-amber-400 transition-colors">الرئيسية</button>
            <button onClick={() => setCurrentPage('countries')} className="hover:text-amber-400 transition-colors">الدول</button>
            <button onClick={() => setCurrentPage('categories')} className="hover:text-amber-400 transition-colors">الجداول</button>
          </div>
          <p className="text-amber-600/60 text-xs">© {new Date().getFullYear()} رمضان كريم.</p>
          <p className="text-amber-500 text-xs mt-2 font-mono">Designed by Fares Lite & LiteRix</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
