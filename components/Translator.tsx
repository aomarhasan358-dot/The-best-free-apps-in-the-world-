
import React, { useState, useEffect } from 'react';
import { translateLocal } from '../utils/local-ai-engine';

const Translator: React.FC = () => {
  const [inputText, setInputText] = useState('');
  const [translatedText, setTranslatedText] = useState('');
  const [isArabic, setIsArabic] = useState(true); // اتجاه الترجمة

  const handleTranslate = () => {
    if (!inputText.trim()) return;
    const result = translateLocal(inputText, isArabic);
    setTranslatedText(result);
  };

  const speak = (text: string, lang: string) => {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    window.speechSynthesis.speak(utterance);
  };

  const toggleLanguage = () => {
    setIsArabic(!isArabic);
    setInputText('');
    setTranslatedText('');
  };

  return (
    <div className="h-full bg-slate-900 p-6 overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center mb-10">
          <div className="bg-blue-600/10 text-blue-500 px-4 py-1 rounded-full text-xs font-bold mb-4 border border-blue-500/20">
            <i className="fas fa-globe-americas ml-2"></i> مترجم النخبة - أوفلاين
          </div>
          <h2 className="text-3xl font-bold text-white">ترجمة فورية ذكية</h2>
          <p className="text-slate-400 mt-2">ترجمة دقيقة ونطق صوتي بدون الحاجة للاتصال بالشبكة</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-center mb-8">
          {/* من */}
          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl">
             <div className="text-xs font-bold text-slate-500 uppercase mb-4 flex justify-between">
                <span>{isArabic ? 'الإنجليزية' : 'العربية'}</span>
                <i className="fas fa-keyboard"></i>
             </div>
             <textarea
               value={inputText}
               onChange={(e) => setInputText(e.target.value)}
               placeholder="اكتب هنا..."
               className="w-full h-32 bg-transparent text-xl text-white outline-none resize-none placeholder-slate-600"
             />
             <div className="mt-4 flex gap-2">
                <button onClick={() => speak(inputText, isArabic ? 'en-US' : 'ar-SA')} className="w-10 h-10 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-slate-300">
                  <i className="fas fa-volume-up"></i>
                </button>
             </div>
          </div>

          {/* تبديل */}
          <button 
            onClick={toggleLanguage}
            className="w-12 h-12 rounded-full bg-blue-600 hover:bg-blue-500 text-white flex items-center justify-center shadow-lg shadow-blue-900/40 transition-transform active:scale-90"
          >
            <i className={`fas ${isArabic ? 'fa-arrow-left' : 'fa-arrow-right'} md:rotate-0 rotate-90`}></i>
          </button>

          {/* إلى */}
          <div className="bg-slate-800 rounded-2xl p-6 border border-slate-700 shadow-xl min-h-[12rem]">
             <div className="text-xs font-bold text-slate-500 uppercase mb-4 flex justify-between">
                <span>{isArabic ? 'العربية' : 'الإنجليزية'}</span>
                <i className="fas fa-language"></i>
             </div>
             <div className="text-xl text-blue-400 font-medium whitespace-pre-wrap">
               {translatedText || 'الترجمة ستظهر هنا...'}
             </div>
             {translatedText && (
               <div className="mt-4 flex gap-2">
                  <button onClick={() => speak(translatedText, isArabic ? 'ar-SA' : 'en-US')} className="w-10 h-10 rounded-full bg-slate-700 hover:bg-slate-600 flex items-center justify-center text-slate-300">
                    <i className="fas fa-volume-up"></i>
                  </button>
               </div>
             )}
          </div>
        </div>

        <button
          onClick={handleTranslate}
          className="w-full py-4 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 text-white rounded-2xl font-bold text-lg shadow-xl shadow-blue-900/20 transition-all flex items-center justify-center gap-3"
        >
          <i className="fas fa-wand-sparkles"></i>
          ترجمة فورية (أوفلاين)
        </button>

        <div className="mt-12">
          <h3 className="text-white font-bold mb-4 flex items-center gap-2">
            <i className="fas fa-bolt text-amber-500"></i>
            جمل سريعة للمسافرين
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {['Where is the airport?', 'I need a doctor', 'How much is this?', 'Thank you'].map((phrase) => (
              <button
                key={phrase}
                onClick={() => { setInputText(phrase); setIsArabic(true); }}
                className="p-3 bg-slate-800 border border-slate-700 rounded-xl text-xs text-slate-400 hover:border-blue-500 hover:text-white transition-all text-right"
              >
                {phrase}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Translator;
