
import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";

const ImageGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [aspectRatio, setAspectRatio] = useState<'1:1' | '16:9' | '9:16'>('1:1');

  const generateImage = async () => {
    if (!prompt.trim() || isGenerating) return;
    setIsGenerating(true);
    setImageUrl(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: [{ parts: [{ text: prompt }] }],
        config: {
          imageConfig: {
            aspectRatio: aspectRatio,
          },
        },
      });

      // البحث عن جزء الصورة في الرد
      for (const part of response.candidates?.[0]?.content?.parts || []) {
        if (part.inlineData) {
          const base64 = part.inlineData.data;
          setImageUrl(`data:image/png;base64,${base64}`);
          break;
        }
      }
    } catch (error) {
      console.error("Generation error:", error);
      alert("حدث خطأ أثناء توليد الصورة. تأكد من اتصالك بالإنترنت.");
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadImage = () => {
    if (!imageUrl) return;
    const link = document.createElement('a');
    link.href = imageUrl;
    link.download = `panda-ai-${Date.now()}.png`;
    link.click();
  };

  return (
    <div className="h-full bg-slate-950 p-6 md:p-10 overflow-y-auto custom-scrollbar">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 border-b border-white/5 pb-8">
           <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-purple-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-purple-500/30">
                 <i className="fas fa-wand-magic-sparkles text-white text-3xl"></i>
              </div>
              <div>
                <h2 className="text-3xl font-black text-white italic">Panda <span className="text-purple-500">Vision</span></h2>
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest mt-1">Powered by Gemini 2.5 Flash Image</p>
              </div>
           </div>
           
           <div className="flex bg-slate-900 p-1 rounded-xl border border-white/5">
              {(['1:1', '16:9', '9:16'] as const).map(ratio => (
                <button 
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`px-4 py-2 text-[10px] font-black rounded-lg transition-all ${aspectRatio === ratio ? 'bg-purple-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
                >
                  {ratio}
                </button>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
           {/* Editor Section */}
           <div className="space-y-6">
              <div className="bg-slate-900 border border-white/10 rounded-[40px] p-8 shadow-2xl relative overflow-hidden group">
                 <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/5 rounded-full blur-3xl group-hover:bg-purple-500/10 transition-all"></div>
                 <label className="text-xs font-black text-purple-500 uppercase mb-4 block tracking-widest">وصف الصورة (بالعربية أو الإنجليزية)</label>
                 <textarea
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="مثال: رائد فضاء يركب جملاً في الفضاء، بأسلوب السينما الواقعية..."
                    className="w-full h-44 bg-black/40 border border-white/5 rounded-2xl p-6 text-white text-lg outline-none focus:border-purple-500 transition-all resize-none placeholder-slate-700 font-tajawal"
                 />
                 
                 <button
                    onClick={generateImage}
                    disabled={isGenerating || !prompt.trim()}
                    className="w-full mt-6 py-5 bg-purple-600 hover:bg-purple-500 disabled:bg-slate-800 text-white font-black rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 active:scale-95"
                 >
                    {isGenerating ? <i className="fas fa-circle-notch fa-spin"></i> : <i className="fas fa-bolt"></i>}
                    {isGenerating ? 'جاري تحويل الكلمات إلى فن...' : 'توليد الصورة الآن'}
                 </button>
              </div>

              <div className="p-6 bg-blue-900/10 border border-blue-900/20 rounded-3xl flex items-start gap-4">
                 <i className="fas fa-lightbulb text-amber-500 mt-1"></i>
                 <div className="text-xs text-slate-400 leading-relaxed font-bold">
                    نصيحة: كلما زادت تفاصيل الوصف (الإضاءة، الألوان، الأسلوب)، زادت جودة النتيجة. يمكنك كتابة "بجودة 4K" أو "رسم زيتي" للحصول على نتائج مبهرة.
                 </div>
              </div>
           </div>

           {/* Preview Section */}
           <div className="flex flex-col items-center">
              <div className={`relative bg-slate-900 border-4 border-slate-800 rounded-[50px] overflow-hidden shadow-[0_0_100px_rgba(0,0,0,0.5)] flex items-center justify-center transition-all ${aspectRatio === '1:1' ? 'aspect-square w-full max-w-md' : aspectRatio === '16:9' ? 'aspect-video w-full' : 'aspect-[9/16] w-full max-w-sm'}`}>
                 {imageUrl ? (
                    <img src={imageUrl} className="w-full h-full object-cover animate-in fade-in zoom-in duration-1000" alt="Generated" />
                 ) : (
                    <div className="flex flex-col items-center gap-4 text-slate-700">
                       <i className={`fas ${isGenerating ? 'fa-wand-sparkles animate-pulse' : 'fa-image'} text-8xl opacity-10`}></i>
                       {!isGenerating && <span className="text-[10px] font-black uppercase tracking-[0.3em]">Ready for Creation</span>}
                    </div>
                 )}
                 
                 {isGenerating && (
                    <div className="absolute inset-0 bg-black/80 flex flex-col items-center justify-center gap-6">
                       <div className="w-16 h-16 border-4 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
                       <div className="text-purple-500 font-black text-xs uppercase tracking-[0.5em] animate-pulse">Neural Imaging Active</div>
                    </div>
                 )}
              </div>

              {imageUrl && !isGenerating && (
                <div className="mt-8 flex gap-4">
                   <button 
                     onClick={downloadImage}
                     className="px-10 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-black rounded-2xl shadow-xl flex items-center gap-3 transition-all active:scale-95"
                   >
                      <i className="fas fa-download"></i>
                      حفظ الصورة
                   </button>
                   <button 
                     onClick={() => setImageUrl(null)}
                     className="px-10 py-4 bg-slate-800 hover:bg-slate-700 text-white font-black rounded-2xl shadow-xl flex items-center gap-3 transition-all"
                   >
                      إعادة البدء
                   </button>
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default ImageGenerator;
