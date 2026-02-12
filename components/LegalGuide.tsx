
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

const LegalGuide: React.FC = () => {
  const [query, setQuery] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleLegalRequest = async () => {
    if (!query.trim() || isLoading) return;
    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `أنت مستشار قانوني وإداري عربي محترف. ساعدني في الطلب التالي بدقة ومصداقية (صياغة عقود، نصائح قانونية عامة، كتابة خطابات رسمية): ${query}`;
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
      });
      setResult(response.text || "");
    } catch (err) {
      setResult("عذراً، لا يمكن معالجة الطلب حالياً.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full bg-[#0a0a0a] p-6 md:p-10 overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-slate-900 to-black p-10 rounded-[50px] border border-white/5 shadow-2xl">
           <div className="flex items-center gap-6 mb-10">
              <div className="w-16 h-16 bg-amber-600 rounded-2xl flex items-center justify-center">
                 <i className="fas fa-scale-balanced text-white text-3xl"></i>
              </div>
              <h2 className="text-3xl font-black text-white italic">المستشار <span className="text-amber-500 underline">الإداري</span></h2>
           </div>

           <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              اطلب صياغة عقد بيع، إيجار، أو خطاب رسمي لجهة حكومية، أو استفسر عن إجراءات إدارية عامة.
           </p>

           <textarea 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="اكتب طلبك هنا (مثال: صياغة عقد عمل بسيط، خطاب تظلم، إجراءات تأسيس شركة...)"
              className="w-full h-40 bg-black/40 border border-white/10 rounded-3xl p-6 text-white text-lg outline-none focus:border-amber-500 transition-all font-tajawal resize-none mb-6"
           />

           <button 
             onClick={handleLegalRequest}
             disabled={isLoading || !query.trim()}
             className="w-full py-5 bg-amber-600 hover:bg-amber-500 text-black font-black rounded-2xl shadow-xl flex items-center justify-center gap-4 transition-all"
           >
              {isLoading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-gavel"></i>}
              {isLoading ? 'جاري الصياغة القانونية...' : 'بدء الاستشارة الآن'}
           </button>

           {result && (
             <div className="mt-10 p-8 bg-black/50 border border-white/5 rounded-3xl animate-in fade-in">
                <div className="text-slate-200 leading-relaxed font-tajawal text-lg whitespace-pre-wrap">
                   {result}
                </div>
             </div>
           )}
        </div>
      </div>
    </div>
  );
};

export default LegalGuide;
