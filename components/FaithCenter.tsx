
import React, { useState, useEffect } from 'react';
import { ISLAMIC_CONTENT } from '../utils/local-ai-engine';

const FaithCenter: React.FC = () => {
  const [completedPrayers, setCompletedPrayers] = useState<string[]>(() => {
    const saved = localStorage.getItem('completed_prayers');
    return saved ? JSON.parse(saved) : [];
  });
  
  const [tasbihCount, setTasbihCount] = useState(0);
  const [activeTab, setActiveTab] = useState<'salah' | 'sawm' | 'zikr'>('salah');

  useEffect(() => {
    localStorage.setItem('completed_prayers', JSON.stringify(completedPrayers));
  }, [completedPrayers]);

  const togglePrayer = (name: string) => {
    setCompletedPrayers(prev => 
      prev.includes(name) ? prev.filter(p => p !== name) : [...prev, name]
    );
  };

  return (
    <div className="h-full bg-emerald-950/20 p-6 overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-10">
          <div className="inline-block bg-emerald-600/20 text-emerald-400 px-4 py-1 rounded-full text-xs font-bold mb-4 border border-emerald-500/20">
             <i className="fas fa-moon ml-2"></i> مركز نور الهداية - أوفلاين
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">قوِّ إيمانك وعزيمتك</h2>
          <p className="text-slate-400">رفيقك الروحي للثبات على الطاعات في كل وقت ومكان</p>
        </div>

        {/* Navigation Tabs */}
        <div className="flex justify-center gap-2 mb-8 p-1 bg-emerald-900/20 rounded-2xl border border-emerald-900/30">
          <button 
            onClick={() => setActiveTab('salah')}
            className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'salah' ? 'bg-emerald-600 text-white shadow-lg' : 'text-emerald-500 hover:bg-emerald-800/20'}`}
          >
            <i className="fas fa-mosque text-sm"></i>
            <span>الصلاة</span>
          </button>
          <button 
            onClick={() => setActiveTab('sawm')}
            className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'sawm' ? 'bg-emerald-600 text-white shadow-lg' : 'text-emerald-500 hover:bg-emerald-800/20'}`}
          >
            <i className="fas fa-cloud-sun text-sm"></i>
            <span>الصيام</span>
          </button>
          <button 
            onClick={() => setActiveTab('zikr')}
            className={`flex-1 py-3 px-4 rounded-xl font-bold transition-all flex items-center justify-center gap-2 ${activeTab === 'zikr' ? 'bg-emerald-600 text-white shadow-lg' : 'text-emerald-500 hover:bg-emerald-800/20'}`}
          >
            <i className="fas fa-hand-holding-heart text-sm"></i>
            <span>الذكر</span>
          </button>
        </div>

        {/* Content Area */}
        <div className="animate-in fade-in duration-500">
          {activeTab === 'salah' && (
            <div className="space-y-4">
              <div className="bg-emerald-900/10 border border-emerald-500/20 p-6 rounded-3xl mb-6 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full -mr-16 -mt-16 blur-3xl"></div>
                <h3 className="text-xl font-bold text-emerald-400 mb-2 flex items-center gap-2">
                  <i className="fas fa-star text-xs"></i>
                  متتبع الصلوات اليومي
                </h3>
                <p className="text-slate-400 text-sm italic">{ISLAMIC_CONTENT.daily_verse}</p>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {ISLAMIC_CONTENT.prayers.map((prayer) => (
                  <div 
                    key={prayer.name}
                    onClick={() => togglePrayer(prayer.name)}
                    className={`p-5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between group ${
                      completedPrayers.includes(prayer.name) 
                        ? 'bg-emerald-600/20 border-emerald-500 text-white' 
                        : 'bg-slate-800/50 border-slate-700 text-slate-400 hover:border-emerald-500/50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${completedPrayers.includes(prayer.name) ? 'bg-emerald-500 text-white shadow-lg' : 'bg-slate-700 text-slate-500'}`}>
                        <i className={`fas ${completedPrayers.includes(prayer.name) ? 'fa-check' : 'fa-clock'}`}></i>
                      </div>
                      <div>
                        <h4 className="font-bold text-lg">{prayer.name}</h4>
                        <p className="text-[10px] opacity-60 font-medium">{prayer.merit}</p>
                      </div>
                    </div>
                    <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${completedPrayers.includes(prayer.name) ? 'border-emerald-500 bg-emerald-500 text-white' : 'border-slate-600'}`}>
                      {completedPrayers.includes(prayer.name) && <i className="fas fa-check text-[10px]"></i>}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'sawm' && (
            <div className="space-y-6">
               <div className="bg-emerald-900/10 border border-emerald-500/20 p-8 rounded-3xl text-center shadow-xl">
                  <h3 className="text-2xl font-bold text-emerald-400 mb-4">الصوم عبادة السر</h3>
                  <p className="text-slate-300 leading-relaxed mb-6">
                    "كل عمل ابن آدم له إلا الصوم فإنه لي وأنا أجزي به" - حديث قدسي.
                  </p>
                  <div className="flex justify-center gap-4">
                     <div className="bg-slate-800 p-4 rounded-2xl border border-slate-700 w-24">
                        <span className="block text-2xl font-bold text-white">2</span>
                        <span className="text-[10px] text-slate-500 uppercase">يوم باقٍ</span>
                     </div>
                     <div className="bg-emerald-600 p-4 rounded-2xl shadow-lg w-24">
                        <span className="block text-2xl font-bold text-white">0</span>
                        <span className="text-[10px] text-emerald-100 uppercase">أيام صمت</span>
                     </div>
                  </div>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {ISLAMIC_CONTENT.fasting_tips.map((tip, i) => (
                    <div key={i} className="bg-slate-800/40 border border-slate-700 p-5 rounded-2xl hover:border-emerald-500/30 transition-all">
                       <i className="fas fa-lightbulb text-emerald-500 mb-3 block"></i>
                       <h4 className="font-bold text-white mb-1">{tip.title}</h4>
                       <p className="text-xs text-slate-400 leading-tight">{tip.text}</p>
                    </div>
                  ))}
               </div>
            </div>
          )}

          {activeTab === 'zikr' && (
            <div className="flex flex-col items-center justify-center py-10">
               <div className="relative mb-8">
                  <div className="w-56 h-56 rounded-full border-8 border-emerald-900/30 flex flex-col items-center justify-center relative overflow-hidden bg-slate-800/50 shadow-2xl">
                     <span className="text-slate-500 text-sm mb-2">سبّح لله</span>
                     <span className="text-6xl font-bold text-emerald-400 font-mono">{tasbihCount}</span>
                  </div>
                  <button 
                    onClick={() => setTasbihCount(0)}
                    className="absolute -bottom-2 -right-2 w-12 h-12 rounded-full bg-slate-700 text-slate-300 flex items-center justify-center border-4 border-slate-900 hover:bg-red-900/20 hover:text-red-500 transition-all"
                  >
                    <i className="fas fa-undo text-xs"></i>
                  </button>
               </div>
               
               <button 
                onClick={() => {
                  setTasbihCount(c => c + 1);
                  if (window.navigator.vibrate) window.navigator.vibrate(50);
                }}
                className="w-full max-w-xs py-10 bg-emerald-600 hover:bg-emerald-500 text-white rounded-3xl font-bold text-2xl shadow-xl shadow-emerald-900/40 active:scale-95 transition-all"
               >
                 اضغط للذِّكر
               </button>
            </div>
          )}
        </div>

        {/* Encouragement Footer */}
        <div className="mt-12 p-6 bg-slate-800/30 rounded-3xl border border-slate-800 flex items-center gap-4">
           <div className="w-12 h-12 bg-amber-500/10 rounded-full flex items-center justify-center text-amber-500">
             <i className="fas fa-heart"></i>
           </div>
           <p className="text-xs text-slate-400 leading-relaxed">
             تذكر أن "أحب الأعمال إلى الله أدومها وإن قل". استمر في طريقك الروحاني، وهذا التطبيق سيظل بجانبك يذكرك بالله دائماً حتى بدون اتصال بالإنترنت.
           </p>
        </div>
      </div>
    </div>
  );
};

export default FaithCenter;
