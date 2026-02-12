
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

const AcademicHub: React.FC = () => {
  const [query, setQuery] = useState('');
  const [response, setResponse] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [activeSubTab, setActiveSubTab] = useState<'solve' | 'summarize' | 'research'>('solve');

  const handleAcademicRequest = async () => {
    if (!query.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let instruction = "";
      if (activeSubTab === 'solve') instruction = "أنت بروفيسور خبير. حل المسألة التالية مع شرح الخطوات بالتفصيل باللغة العربية: ";
      if (activeSubTab === 'summarize') instruction = "قم بتلخيص النص التالي بأسلوب نقاط واضحة ومبسطة باللغة العربية: ";
      if (activeSubTab === 'research') instruction = "ساعدني في وضع هيكل بحث علمي كامل حول الموضوع التالي مع ذكر المصادر المحتملة: ";

      const result = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: instruction + query,
        config: { thinkingConfig: { thinkingBudget: 32768 } }
      });
      setResponse(result.text || "");
    } catch (err) {
      setResponse("عذراً، حدث خطأ في معالجة طلبك الأكاديمي.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full bg-slate-900 p-6 md:p-10 overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-blue-600 rounded-[30px] flex items-center justify-center mx-auto mb-4 shadow-xl">
            <i className="fas fa-graduation-cap text-white text-4xl"></i>
          </div>
          <h2 className="text-3xl font-black text-white italic tracking-widest">Panda <span className="text-blue-500 underline">Academic Hub</span></h2>
          <p className="text-slate-500 text-xs font-bold mt-2 uppercase">رفيقك في رحلة النجاح والبحث العلمي</p>
        </div>

        <div className="flex bg-slate-800 p-1 rounded-2xl border border-white/5 mb-8">
          {(['solve', 'summarize', 'research'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveSubTab(tab)}
              className={`flex-1 py-4 text-[10px] font-black rounded-xl transition-all uppercase tracking-widest ${activeSubTab === tab ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
            >
              {tab === 'solve' ? 'حل المسائل' : tab === 'summarize' ? 'تلخيص الكتب' : 'هيكلة البحوث'}
            </button>
          ))}
        </div>

        <div className="space-y-6">
           <textarea 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="اكتب المسألة، النص المراد تلخيصه، أو عنوان البحث هنا..."
              className="w-full h-44 bg-black/50 border border-white/10 rounded-3xl p-6 text-white text-lg outline-none focus:border-blue-500 transition-all font-tajawal resize-none"
           />
           <button 
             onClick={handleAcademicRequest}
             disabled={isLoading || !query.trim()}
             className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white font-black rounded-2xl shadow-xl flex items-center justify-center gap-4 transition-all"
           >
              {isLoading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-brain"></i>}
              {isLoading ? 'جاري التفكير بعمق...' : 'ابدأ المعالجة الأكاديمية'}
           </button>
        </div>

        {response && (
          <div className="mt-10 p-8 bg-slate-800/50 border-r-4 border-blue-600 rounded-3xl animate-in slide-in-from-bottom-5">
             <div className="text-slate-200 leading-relaxed font-tajawal text-lg whitespace-pre-wrap">
                {response}
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AcademicHub;
