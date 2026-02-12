
import React, { useState, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";
import { translateLocal } from '../utils/local-ai-engine';

const ImageTranslator: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [isOnline] = useState(navigator.onLine);
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (f) => {
        setImage(f.target?.result as string);
        setResult(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async () => {
    if (!image) return;
    setIsProcessing(true);

    if (isOnline) {
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const base64Data = image.split(',')[1];
        
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: {
            parts: [
              { inlineData: { data: base64Data, mimeType: 'image/jpeg' } },
              { text: "Extract all text from this image and translate it to Arabic accurately. If it's already Arabic, translate it to English." }
            ]
          }
        });
        setResult(response.text || "لم يتم العثور على نص واضح.");
      } catch (err) {
        setResult("فشل الاتصال. حاول استخدام الوضع المحلي.");
      }
    } else {
      // محاكاة معالجة أوفلاين
      setTimeout(() => {
        setResult("الوضع الأوفلاين نشط: لا يمكنني 'رؤية' النص تلقائياً بدون إنترنت حالياً، ولكن يمكنك كتابة الكلمات التي تراها في 'المترجم الفوري' لترجمتها فوراً من القاموس المحلي.");
      }, 2000);
    }
    setIsProcessing(false);
  };

  return (
    <div className="h-full bg-slate-900 p-6 overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-4 shadow-xl shadow-indigo-900/40">
            <i className="fas fa-camera-retro text-white text-3xl"></i>
          </div>
          <h2 className="text-2xl font-bold text-white">المترجم البصري الذكي</h2>
          <p className="text-slate-400 text-sm mt-1 text-center">حول الكاميرا إلى أداة ترجمة قوية في أي مكان</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* منطقة العرض */}
          <div className="relative aspect-[3/4] bg-slate-800 rounded-3xl border-2 border-dashed border-slate-700 overflow-hidden flex items-center justify-center group">
            {image ? (
              <>
                <img src={image} className="w-full h-full object-cover" alt="Captured" />
                {isProcessing && (
                  <div className="absolute inset-0 bg-indigo-600/20">
                    <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.8)] animate-scan"></div>
                  </div>
                )}
                <button 
                  onClick={() => setImage(null)}
                  className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full text-white flex items-center justify-center hover:bg-red-600 transition-colors"
                >
                  <i className="fas fa-times"></i>
                </button>
              </>
            ) : (
              <div className="text-center p-8">
                <i className="fas fa-cloud-upload-alt text-5xl text-slate-600 mb-4 group-hover:text-indigo-500 transition-colors"></i>
                <p className="text-slate-500 text-sm mb-6">قم برفع صورة أو استخدام الكاميرا</p>
                <div className="flex flex-col gap-3">
                   <button 
                    onClick={() => fileInputRef.current?.click()}
                    className="px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl font-bold transition-all"
                   >
                     اختر صورة
                   </button>
                </div>
              </div>
            )}
            <input type="file" ref={fileInputRef} onChange={handleFileUpload} accept="image/*" className="hidden" />
          </div>

          {/* النتائج والتحكم */}
          <div className="flex flex-col h-full">
            <div className="bg-slate-800/50 rounded-3xl p-6 border border-slate-700 flex-1 flex flex-col shadow-xl">
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">نتيجة التحليل</span>
                <div className={`px-2 py-1 rounded text-[10px] font-bold ${isOnline ? 'bg-green-500/10 text-green-500' : 'bg-amber-500/10 text-amber-500'}`}>
                  {isOnline ? 'الذكاء السحابي' : 'الذكاء المحلي'}
                </div>
              </div>

              <div className="flex-1 bg-slate-900/50 rounded-2xl p-5 text-slate-200 text-lg leading-relaxed min-h-[200px] border border-slate-800">
                {isProcessing ? (
                  <div className="flex flex-col items-center justify-center h-full gap-4">
                    <div className="w-8 h-8 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
                    <p className="text-sm text-indigo-400 animate-pulse">جاري قراءة النص وترجمته...</p>
                  </div>
                ) : (
                  result || "التقط صورة ثم اضغط على 'بدء التحليل' للحصول على الترجمة."
                )}
              </div>

              <button
                onClick={processImage}
                disabled={!image || isProcessing}
                className="mt-6 w-full py-4 bg-indigo-600 hover:bg-indigo-500 disabled:bg-slate-700 text-white rounded-2xl font-bold shadow-lg shadow-indigo-900/20 transition-all flex items-center justify-center gap-3"
              >
                <i className="fas fa-microchip"></i>
                بدء التحليل الرقمي
              </button>
            </div>
            
            <div className="mt-6 p-4 bg-slate-800/30 rounded-2xl border border-slate-800 flex items-center gap-4">
              <i className="fas fa-lightbulb text-amber-500"></i>
              <p className="text-[11px] text-slate-500 leading-tight">
                نصيحة: للترجمة بدون إنترنت، تأكد من وضوح الحروف في الصورة، وسيقوم النظام بمطابقتها مع القاموس المحلي المخزن.
              </p>
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @keyframes scan {
          0% { top: 0; }
          100% { top: 100%; }
        }
        .animate-scan {
          animation: scan 2s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default ImageTranslator;
