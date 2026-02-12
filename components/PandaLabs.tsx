
import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";

const PandaLabs: React.FC = () => {
  const [activeTool, setActiveTool] = useState<'math' | 'code' | 'files' | 'vision'>('math');
  const [input, setInput] = useState('');
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const tools = [
    { id: 'math', icon: 'fa-square-root-variable', label: 'حل المسائل', color: 'bg-blue-600' },
    { id: 'code', icon: 'fa-terminal', label: 'عبقري الكود', color: 'bg-slate-900' },
    { id: 'files', icon: 'fa-file-pdf', label: 'محلل الملفات', color: 'bg-red-600' },
    { id: 'vision', icon: 'fa-eye', label: 'البصيرة', color: 'bg-purple-600' },
  ];

  const handleAction = async () => {
    if (!input.trim()) return;
    setIsLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      let prompt = input;
      if (activeTool === 'math') prompt = `Act as a math genius. Solve this step by step in Arabic: ${input}`;
      if (activeTool === 'code') prompt = `Act as a senior developer. Optimize or write this code and explain in Arabic: ${input}`;
      
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: prompt,
      });
      setResult(response.text || "لا يمكن معالجة الطلب حالياً.");
    } catch (err) {
      setResult("حدث خطأ في المختبر. تأكد من الاتصال بالإنترنت.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="h-full bg-slate-950 p-6 overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-emerald-500 rounded-[30px] flex items-center justify-center mx-auto mb-4 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
            <span className="text-4xl">🐼</span>
          </div>
          <h2 className="text-3xl font-black text-white italic">PANDA <span className="text-emerald-500">LABS</span></h2>
          <p className="text-slate-500 text-sm font-bold mt-2 uppercase tracking-widest">أدوات الذكاء الخارق في مكان واحد</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => setActiveTool(tool.id as any)}
              className={`p-6 rounded-[35px] border-2 transition-all flex flex-col items-center gap-3 ${
                activeTool === tool.id ? 'border-emerald-500 bg-emerald-500/10 shadow-lg' : 'border-white/5 bg-white/5 hover:bg-white/10'
              }`}
            >
              <div className={`w-12 h-12 ${tool.color} rounded-2xl flex items-center justify-center text-white text-xl`}>
                <i className={`fas ${tool.icon}`}></i>
              </div>
              <span className="text-xs font-black text-white">{tool.label}</span>
            </button>
          ))}
        </div>

        <div className="bg-slate-900 border border-white/5 rounded-[45px] p-8 shadow-2xl overflow-hidden relative">
          <div className="absolute top-0 right-0 p-10 opacity-5">
             <i className="fas fa-atom text-9xl text-white"></i>
          </div>
          
          <div className="relative z-10">
            <label className="text-xs font-black text-emerald-500 uppercase mb-4 block tracking-tighter">أدخل البيانات للمعالجة العمياء</label>
            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={activeTool === 'math' ? "اكتب المسألة هنا.. مثال: اشتقاق x^2 + 5x..." : "صف ما تريده من مختبرات الباندا.."}
              className="w-full h-40 bg-black/50 border border-white/10 rounded-3xl p-5 text-white outline-none focus:border-emerald-500 transition-all resize-none font-mono"
            />
            
            <button
              onClick={handleAction}
              disabled={isLoading || !input.trim()}
              className="w-full mt-6 py-4 bg-emerald-600 hover:bg-emerald-500 text-slate-950 font-black rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95"
            >
              {isLoading ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-bolt"></i>}
              {isLoading ? 'جاري المعالجة الفائقة...' : 'بدء تشغيل محرك الباندا'}
            </button>
          </div>

          {result && (
            <div className="mt-8 p-6 bg-black rounded-3xl border border-emerald-500/30 animate-in fade-in slide-in-from-bottom-5">
              <div className="flex items-center gap-2 mb-4 text-emerald-500 font-bold text-xs uppercase">
                <i className="fas fa-robot"></i> نتيجة المختبر:
              </div>
              <div className="text-slate-200 whitespace-pre-wrap leading-relaxed font-tajawal">
                {result}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PandaLabs;
