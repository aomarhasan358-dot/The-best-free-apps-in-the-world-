
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

const CalisthenicsPro: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'schedule' | 'skills' | 'nutrition' | 'ai-coach'>('schedule');
  const [isGenerating, setIsGenerating] = useState(false);
  const [aiResponse, setAiResponse] = useState('');

  const schedule = [
    { day: 'السبت', type: 'دفع (Push)', focus: 'الصدر والأكتاف', exercises: ['Pushups (3x15)', 'Dips (3x10)', 'Pike Pushups (3x10)'] },
    { day: 'الأحد', type: 'سحب (Pull)', focus: 'الظهر والبايسبس', exercises: ['Pullups (3x Max)', 'Australian Rows (3x12)', 'Chin-ups (3x8)'] },
    { day: 'الاثنين', type: 'أرجل (Legs)', focus: 'الأفخاذ والبطات', exercises: ['Squats (3x25)', 'Bulgarian Split Squats (3x12)', 'Calf Raises (3x30)'] },
    { day: 'الثلاثاء', type: 'راحة نشطة', focus: 'معدة وتوازن', exercises: ['Plank (1:30 min)', 'Leg Raises (3x15)', 'L-Sit Prep'] },
    { day: 'الأربعاء', type: 'دفع (Push)', focus: 'تكرار عالي', exercises: ['Diamond Pushups (3x12)', 'Wide Pushups (3x15)', 'Dips'] },
    { day: 'الخميس', type: 'سحب (Pull)', focus: 'قوة قصوى', exercises: ['Explosive Pullups (3x5)', 'Negative Pullups (3x8)'] },
    { day: 'الجمعة', type: 'راحة تامة', focus: 'استشفاء عضلي', exercises: ['Deep Sleep (9 hours)', 'Hydration'] },
  ];

  const nutritionPlan = [
    { meal: 'الإفطار (الطاقة)', items: '3 بيضات مسلوقة + شوفان بالحليب والموز + ملعقة عسل.', icon: 'fa-egg' },
    { meal: 'وجبة خفيفة 1', items: 'حفنة مكسرات (لوز/جوز) + تفاحة.', icon: 'fa-apple-whole' },
    { meal: 'الغداء (بناء)', items: 'صدر دجاج مشوي أو سمك + أرز بني أو مكرونة + سلطة خضراء كبيرة.', icon: 'fa-bowl-rice' },
    { meal: 'قبل التمرين', items: 'بطاطس حلوة مسلوقة أو موزة + قهوة خفيفة (اختياري).', icon: 'fa-bolt' },
    { meal: 'العشاء (استشفاء)', items: 'علبة تونة أو جبنة قريش + زيت زيتون + خبز كامل الحبوب.', icon: 'fa-moon' },
  ];

  const handleCoachRequest = async () => {
    setIsGenerating(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = "أنا بطل عمري 15 عاماً، أريد نصيحة ذهبية اليوم لزيادة عدد العدات في تمارين الضغط والعقلة، وكيف أأكل بشكل يجعلني ضخماً وقوياً طبيعياً.";
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
        config: { thinkingConfig: { thinkingBudget: 15000 } }
      });
      setAiResponse(response.text || "حدث خطأ في المدرب.");
    } catch (err) {
      setAiResponse("فشل الاتصال بالمدرب.");
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="h-full bg-slate-950 p-6 md:p-10 overflow-y-auto custom-scrollbar">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8 border-b border-white/5 pb-10">
           <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-orange-600 rounded-[22px] flex items-center justify-center shadow-[0_0_30px_rgba(234,88,12,0.3)]">
                 <i className="fas fa-fire-burner text-white text-3xl"></i>
              </div>
              <div>
                <h2 className="text-3xl font-black text-white italic tracking-widest uppercase">Panda <span className="text-orange-500">Titan Elite</span></h2>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Advanced Calisthenics & Nutrition Program</p>
              </div>
           </div>

           <div className="flex flex-wrap gap-2 bg-slate-900 p-1 rounded-2xl border border-white/5 justify-center">
              {(['schedule', 'skills', 'nutrition', 'ai-coach'] as const).map(tab => (
                <button 
                  key={tab} 
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${activeTab === tab ? 'bg-orange-600 text-white shadow-lg' : 'text-slate-600 hover:text-white'}`}
                >
                  {tab === 'schedule' ? 'الجدول التدريبي' : tab === 'skills' ? 'المهارات' : tab === 'nutrition' ? 'جدول الأكل' : 'المدرب الذكي'}
                </button>
              ))}
           </div>
        </div>

        {activeTab === 'schedule' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-in slide-in-from-bottom-5">
             {schedule.map((day, i) => (
               <div key={i} className="bg-slate-900 border border-white/5 p-6 rounded-3xl hover:border-orange-500 transition-all group">
                  <div className="flex justify-between items-start mb-4">
                     <span className="text-orange-500 font-black text-sm">{day.day}</span>
                     <span className="text-[9px] bg-white/5 px-2 py-0.5 rounded text-slate-500 group-hover:text-white transition-colors">{day.type}</span>
                  </div>
                  <h4 className="text-white font-bold text-lg mb-4">{day.focus}</h4>
                  <ul className="space-y-3">
                     {day.exercises.map((ex, idx) => (
                       <li key={idx} className="text-xs text-slate-400 flex items-center gap-2">
                          <i className="fas fa-circle-play text-orange-600/50 text-[10px]"></i>
                          {ex}
                       </li>
                     ))}
                  </ul>
               </div>
             ))}
          </div>
        )}

        {activeTab === 'nutrition' && (
          <div className="space-y-8 animate-in fade-in">
             <div className="bg-emerald-600/10 border border-emerald-500/20 p-8 rounded-[40px] flex items-center gap-8">
                <i className="fas fa-wheat-awn text-5xl text-emerald-500"></i>
                <div>
                   <h3 className="text-2xl font-black text-white">خطة "الوحش الصغير" للتغذية</h3>
                   <p className="text-slate-400 text-sm mt-2 font-tajawal">هذا الجدول مصمم لزيادة كتلتك العضلية وتوفير طاقة جبارة للتمارين دون زيادة دهون غير مرغوب فيها.</p>
                </div>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {nutritionPlan.map((m, i) => (
                  <div key={i} className="bg-slate-900/50 border border-white/5 p-8 rounded-[35px] hover:bg-slate-900 transition-all">
                     <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-emerald-600 rounded-2xl flex items-center justify-center text-white">
                           <i className={`fas ${m.icon}`}></i>
                        </div>
                        <h4 className="text-emerald-500 font-black uppercase text-xs tracking-widest">{m.meal}</h4>
                     </div>
                     <p className="text-white font-bold text-lg leading-relaxed font-tajawal">{m.items}</p>
                  </div>
                ))}
             </div>

             <div className="p-8 bg-amber-600/5 border border-amber-600/20 rounded-[35px] flex items-start gap-6">
                <i className="fas fa-triangle-exclamation text-amber-500 text-3xl"></i>
                <div>
                   <h5 className="text-amber-500 font-black text-xs uppercase mb-2">قاعدة تيتان الذهبية لسن الـ 15</h5>
                   <p className="text-[11px] text-slate-500 leading-relaxed font-bold uppercase">
                     ابتعد عن <span className="text-red-500">السكريات المصنعة</span> والمشروبات الغازية. أنت في قمة هرمونات النمو الطبيعية، استغلها بالأكل الصحي والنوم العميق. لا تحتاج لمكملات (Whey Protein) حالياً، أكلك الطبيعي كافٍ جداً لتصبح ضخماً.
                   </p>
                </div>
             </div>
          </div>
        )}

        {activeTab === 'skills' && (
           <div className="grid grid-cols-1 md:grid-cols-3 gap-10 animate-in zoom-in">
              <div className="bg-slate-900 border border-white/5 p-8 rounded-[40px] text-center space-y-6">
                 <div className="w-20 h-20 bg-blue-600/10 rounded-full flex items-center justify-center mx-auto text-blue-500 text-3xl">
                    <i className="fas fa-hand-holding-hand"></i>
                 </div>
                 <h3 className="text-xl font-black text-white">العقلة الانفجارية</h3>
                 <p className="text-xs text-slate-500 leading-relaxed">الهدف هو سحب صدرك فوق العارضة بقوة. هذه أول خطوة نحو Muscle-up.</p>
              </div>
              <div className="bg-slate-900 border border-white/5 p-8 rounded-[40px] text-center space-y-6">
                 <div className="w-20 h-20 bg-purple-600/10 rounded-full flex items-center justify-center mx-auto text-purple-500 text-3xl">
                    <i className="fas fa-person-falling-burst"></i>
                 </div>
                 <h3 className="text-xl font-black text-white">الوقوف على اليدين</h3>
                 <p className="text-xs text-slate-500 leading-relaxed">أقوى مهارة للسيطرة على الجسم. تدرب على الرأس أولاً (Headstand).</p>
              </div>
              <div className="bg-slate-900 border border-white/5 p-8 rounded-[40px] text-center space-y-6">
                 <div className="w-20 h-20 bg-emerald-600/10 rounded-full flex items-center justify-center mx-auto text-emerald-500 text-3xl">
                    <i className="fas fa-bolt"></i>
                 </div>
                 <h3 className="text-xl font-black text-white">بلانش (Planche)</h3>
                 <p className="text-xs text-slate-500 leading-relaxed">أصعب مهارة كاليثنيكس. ابدأ بوضعية الـ Tuck Planche لثوانٍ قليلة.</p>
              </div>
           </div>
        )}

        {activeTab === 'ai-coach' && (
           <div className="bg-slate-900 border border-white/5 rounded-[45px] p-10 shadow-2xl relative overflow-hidden">
              <div className="relative z-10 text-center space-y-8">
                 <h3 className="text-2xl font-black text-white">مدرب باندا تيتان <span className="text-orange-500 italic">(Unchained)</span></h3>
                 <button 
                   onClick={handleCoachRequest}
                   disabled={isGenerating}
                   className="px-12 py-5 bg-orange-600 hover:bg-orange-500 text-white font-black rounded-2xl shadow-xl transition-all flex items-center justify-center gap-4 mx-auto"
                 >
                    {isGenerating ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-dumbbell"></i>}
                    {isGenerating ? 'جاري تحليل بروتوكول القوة...' : 'احصل على نصيحة اليوم'}
                 </button>

                 {aiResponse && (
                   <div className="mt-12 p-8 bg-black/50 border border-orange-500/20 rounded-3xl text-right animate-in fade-in">
                      <div className="text-slate-200 leading-relaxed font-tajawal text-lg whitespace-pre-wrap">
                         {aiResponse}
                      </div>
                   </div>
                 )}
              </div>
           </div>
        )}
      </div>
    </div>
  );
};

export default CalisthenicsPro;
