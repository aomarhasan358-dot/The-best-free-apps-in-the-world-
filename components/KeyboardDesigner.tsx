
import React, { useState, useEffect, useRef } from 'react';
import { GoogleGenAI } from "@google/genai";

const KeyboardDesigner: React.FC = () => {
  // --- States for Facemoji-style Customization ---
  const [theme, setTheme] = useState<'neon' | 'glass' | 'minimal' | 'cyber' | 'retro'>('glass');
  const [primaryColor, setPrimaryColor] = useState('#10b981'); // Emerald for Arabic style
  const [buttonShape, setButtonShape] = useState<'rounded' | 'square' | 'capsule'>('rounded');
  const [fontFamily, setFontFamily] = useState<'Tajawal' | 'Amiri' | 'Monospace'>('Tajawal');
  const [isRGB, setIsRGB] = useState(true);
  const [bgImage, setBgImage] = useState<string | null>(null);
  const [keyOpacity, setKeyOpacity] = useState(0.8);

  // --- Functional States ---
  const [testText, setTestText] = useState('');
  const [kbTab, setKbTab] = useState<'alpha' | 'emoji' | 'symbols' | 'tashkeel' | 'stickers'>('alpha');
  const [isAiProcessing, setIsAiProcessing] = useState(false);
  const [activeTab, setActiveTab] = useState<'design' | 'smart' | 'export'>('design');
  
  // Fix: Add missing vibration state
  const [vibration, setVibration] = useState(true);

  // --- Constants ---
  const arabicKeys = [
    ['ض', 'ص', 'ث', 'ق', 'ف', 'غ', 'ع', 'ه', 'خ', 'ح', 'ج', 'د'],
    ['ش', 'س', 'ي', 'ب', 'ل', 'ا', 'ت', 'ن', 'م', 'ك', 'ط'],
    ['ئ', 'ء', 'ؤ', 'ر', 'لا', 'ى', 'ة', 'و', 'ز', 'ظ']
  ];
  
  const tashkeelKeys = ['َ', 'ً', 'ُ', 'ٌ', 'ِ', 'ٍ', 'ْ', 'ّ', 'ـ']; // الفتحة، الضمة، الكسرة، الخ

  const emojiCategories = {
    faces: ['😀', '😂', '😍', '🤔', '😎', '🙄', '😴', '😭', '🤯', '🥳'],
    hearts: ['❤️', '🧡', '💛', '💚', '💙', '💜', '🖤', '🤍', '🤎', '💖'],
    arabic: ['🕋', '🕌', '🌙', '⭐', '🥘', '☕', '🇸🇦', '🇪🇬', '🇵🇸', '🇦🇪']
  };

  const fonts = [
    { name: 'عادي', apply: (t: string) => t },
    { name: 'مُزخرف', apply: (t: string) => t.split('').map(c => c + '᷀').join('') },
    { name: 'مُربعات', apply: (t: string) => t.split('').map(c => `[${c}]`).join('') },
    { name: 'دوائر', apply: (t: string) => t.split('').map(c => `(${c})`).join('') },
  ];

  // Fix: Implement missing handleImageUpload function
  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setBgImage(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAiSticker = async () => {
    if (!testText || !navigator.onLine) return;
    setIsAiProcessing(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Create a unique text-based sticker or ASCII art based on this word: "${testText}". Keep it very compact and creative, suitable for a chat message.`;
      const response = await ai.models.generateContent({ model: 'gemini-3-flash-preview', contents: prompt });
      setTestText(prev => prev + "\n" + (response.text?.trim() || ""));
    } catch (err) { console.error(err); }
    finally { setIsAiProcessing(false); }
  };

  const exportKeyboard = () => {
    const fullHtml = `
<!DOCTYPE html>
<html lang="ar" dir="rtl">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no, viewport-fit=cover">
    <title>Facemoji Arabic Pro</title>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <style>
        :root { --p: ${primaryColor}; --font: '${fontFamily}', sans-serif; }
        body { background: #020617; color: white; font-family: var(--font); margin: 0; padding: 0; overflow: hidden; height: 100vh; }
        .app { display: flex; flex-direction: column; height: 100vh; }
        .input-view { flex: 1; padding: 15px; background: rgba(0,0,0,0.4); display: flex; flex-direction: column; }
        #target { width: 100%; flex: 1; background: transparent; border: none; color: white; font-size: 24px; outline: none; resize: none; }
        
        .kb { 
            background: ${bgImage ? `url(${bgImage})` : '#0f172a'}; 
            background-size: cover; background-position: center;
            border-top: 2px solid var(--p);
            padding-bottom: env(safe-area-inset-bottom, 15px);
            ${isRGB ? 'animation: rgbGlow 4s linear infinite;' : ''}
        }
        .row { display: flex; justify-content: center; gap: 3px; margin-bottom: 5px; padding: 0 4px; }
        .key { 
            background: rgba(30, 41, 59, ${keyOpacity}); 
            backdrop-filter: blur(5px);
            border-radius: ${buttonShape === 'rounded' ? '8px' : buttonShape === 'capsule' ? '25px' : '0'};
            color: white; flex: 1; height: 46px;
            display: flex; align-items: center; justify-content: center; font-weight: bold;
            transition: 0.1s; user-select: none; border: 1px solid rgba(255,255,255,0.05);
        }
        .key:active { background: var(--p); transform: translateY(2px); }
        .key.tashkeel { background: rgba(16, 185, 129, 0.2); color: #10b981; }
        .key.wide { flex: 2; }
        .key.space { flex: 4; border-bottom: 2px solid var(--p); }

        .kb-nav { display: flex; background: rgba(0,0,0,0.6); border-bottom: 1px solid rgba(255,255,255,0.1); }
        .nav-btn { flex: 1; padding: 12px; text-align: center; color: var(--p); font-size: 14px; opacity: 0.6; }
        .nav-btn.active { opacity: 1; background: rgba(255,255,255,0.05); }

        @keyframes rgbGlow { 
            0% { border-top-color: #ff0000; } 33% { border-top-color: #00ff00; }
            66% { border-top-color: #0000ff; } 100% { border-top-color: #ff0000; } 
        }
    </style>
</head>
<body>
    <div class="app">
        <div class="input-view">
            <textarea id="target" placeholder="اكتب بزخرفة وتشكيل..."></textarea>
            <div style="display:flex; gap:10px; padding-top:10px; border-top:1px solid rgba(255,255,255,0.1)">
                <button onclick="copy()" style="background:var(--p); border:none; color:white; padding:8px 15px; border-radius:10px; font-weight:bold">نسخ النص</button>
                <button onclick="clearAll()" style="background:rgba(255,255,255,0.1); border:none; color:white; padding:8px 15px; border-radius:10px">مسح</button>
            </div>
        </div>
        <div class="kb">
            <div class="kb-nav">
                <div class="nav-btn active" id="n-alpha" onclick="show('alpha')">ABC</div>
                <div class="nav-btn" id="n-tashkeel" onclick="show('tashkeel')">تشكيل</div>
                <div class="nav-btn" id="n-emoji" onclick="show('emoji')">😊</div>
                <div class="nav-btn" id="n-stickers" onclick="show('stickers')">STK</div>
            </div>
            <div id="view"></div>
        </div>
    </div>
    <script>
        const tx = document.getElementById('target');
        const views = {
            alpha: \`${arabicKeys.map(row => `<div class="row">${row.map(k => `<div class="key" onclick="add('${k}')">${k}</div>`).join('')}</div>`).join('')}<div class="row"><div class="key wide" onclick="add(' ')">مسافة</div><div class="key" onclick="back()"><i class="fas fa-backspace"></i></div></div>\`,
            tashkeel: \`<div class="row" style="flex-wrap:wrap; padding:10px;">${tashkeelKeys.map(t => `<div class="key tashkeel" style="min-width:60px; margin:2px;" onclick="add('${t}')">${t}</div>`).join('')}</div>\`,
            emoji: \`<div class="row" style="flex-wrap:wrap; height:200px; overflow-y:auto; padding:10px;">${Object.values(emojiCategories).flat().map(e => `<div class="key" style="min-width:50px; margin:2px;" onclick="add('${e}')">${e}</div>`).join('')}</div>\`,
            stickers: \`<div style="padding:20px; text-align:center; color:var(--p);">الملصقات جاهزة! استخدم زر النسخ للارسال</div>\`
        };
        function show(v) { 
            document.getElementById('view').innerHTML = views[v];
            document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
            document.getElementById('n-'+v).classList.add('active');
        }
        function add(c) { 
            tx.value += c; 
            if(${vibration} && navigator.vibrate) navigator.vibrate(25);
            tx.scrollTop = tx.scrollHeight;
        }
        function back() { tx.value = tx.value.slice(0, -1); }
        function clearAll() { tx.value = ''; }
        function copy() { tx.select(); document.execCommand('copy'); alert('تم النسخ!'); }
        show('alpha');
    </script>
</body>
</html>`;
    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Arabic_Facemoji_Pro.html';
    a.click();
  };

  return (
    <div className="h-full bg-slate-950 flex flex-col md:flex-row overflow-hidden font-tajawal">
      {/* Sidebar - Facemoji Control Center */}
      <div className="w-full md:w-96 border-l border-slate-800 bg-slate-900 flex flex-col overflow-hidden">
        <div className="p-6 border-b border-slate-800 bg-gradient-to-br from-slate-900 to-slate-800">
          <h2 className="text-2xl font-black text-white flex items-center gap-3 italic">
             <i className="fas fa-palette text-emerald-500"></i>
             Facemoji Arabic
          </h2>
          <p className="text-[10px] text-emerald-500 font-bold uppercase tracking-widest mt-1">نسخة المحترفين الاحترافية</p>
        </div>

        {/* Top Control Tabs */}
        <div className="flex bg-black/50 p-1 m-4 rounded-2xl border border-slate-800 shadow-inner">
          {(['design', 'smart', 'export'] as const).map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-3 text-[10px] font-black rounded-xl transition-all ${activeTab === tab ? 'bg-emerald-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}
            >
              {tab === 'design' ? 'التصميم' : tab === 'smart' ? 'الذكاء' : 'التصدير'}
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-8 custom-scrollbar">
          {activeTab === 'design' && (
            <div className="space-y-8 animate-in fade-in duration-500">
               {/* Background Upload */}
               <section>
                  <label className="text-[10px] font-black text-slate-500 uppercase block mb-3">صورة الخلفية (Facemoji Style)</label>
                  <div className="relative group cursor-pointer h-32 rounded-3xl border-2 border-dashed border-slate-700 bg-slate-800 flex flex-col items-center justify-center overflow-hidden hover:border-emerald-500 transition-all">
                     {bgImage ? (
                        <img src={bgImage} className="w-full h-full object-cover" alt="Custom" />
                     ) : (
                        <i className="fas fa-camera-retro text-2xl text-slate-600 group-hover:text-emerald-500"></i>
                     )}
                     <input type="file" onChange={handleImageUpload} className="absolute inset-0 opacity-0 cursor-pointer" accept="image/*" />
                  </div>
               </section>

               {/* Button Shapes */}
               <section>
                  <label className="text-[10px] font-black text-slate-500 uppercase block mb-3">شكل الأزرار</label>
                  <div className="flex gap-3">
                     {(['rounded', 'square', 'capsule'] as const).map(shape => (
                        <button 
                           key={shape} 
                           onClick={() => setButtonShape(shape)}
                           className={`flex-1 py-3 border rounded-xl transition-all font-bold text-xs ${buttonShape === shape ? 'border-emerald-500 bg-emerald-500/10 text-white' : 'border-slate-800 text-slate-500'}`}
                        >
                           {shape === 'rounded' ? 'حواف' : shape === 'capsule' ? 'كبسولة' : 'مربع'}
                        </button>
                     ))}
                  </div>
               </section>

               {/* Color Palette */}
               <section>
                  <label className="text-[10px] font-black text-slate-500 uppercase block mb-3">الألوان المضيئة</label>
                  <div className="grid grid-cols-5 gap-2">
                     {['#10b981', '#3b82f6', '#f43f5e', '#f59e0b', '#8b5cf6'].map(c => (
                        <button key={c} onClick={() => setPrimaryColor(c)} className={`w-10 h-10 rounded-full transition-all border-2 ${primaryColor === c ? 'border-white scale-110' : 'border-transparent'}`} style={{ backgroundColor: c }} />
                     ))}
                  </div>
               </section>
            </div>
          )}

          {activeTab === 'smart' && (
             <div className="space-y-6 animate-in fade-in duration-500">
                <div className="p-5 bg-emerald-600/10 border border-emerald-500/20 rounded-3xl">
                   <h4 className="text-emerald-400 font-black text-sm mb-2 flex items-center gap-2">
                      <i className="fas fa-wand-magic-sparkles"></i> صانع الملصقات الذكي
                   </h4>
                   <p className="text-[11px] text-slate-400 leading-relaxed">اكتب كلمة في المعاينة ثم اضغط الزر لتحويلها لملصق نصي أسطوري.</p>
                   <button 
                     onClick={handleAiSticker}
                     disabled={isAiProcessing || !testText}
                     className="w-full mt-4 py-3 bg-emerald-600 text-white rounded-2xl font-black text-[10px] shadow-lg shadow-emerald-900/40"
                   >
                     {isAiProcessing ? 'جاري التصميم...' : 'صناعة ملصق الآن'}
                   </button>
                </div>
             </div>
          )}

          {activeTab === 'export' && (
            <div className="text-center space-y-6 py-8 animate-in zoom-in duration-500">
               <div className="w-24 h-24 bg-emerald-600 rounded-[35px] flex items-center justify-center mx-auto shadow-2xl shadow-emerald-900/50 animate-bounce">
                  <i className="fas fa-check-double text-white text-3xl"></i>
               </div>
               <h3 className="text-white font-black text-lg">لوحة المفاتيح جاهزة!</h3>
               <button 
                  onClick={exportKeyboard}
                  className="w-full py-5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-[25px] font-black shadow-2xl shadow-emerald-900/50 hover:scale-105 transition-all"
               >
                  تحميل "Facemoji Pro" الآن
               </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Preview Screen */}
      <div className="flex-1 bg-black relative flex items-center justify-center p-4">
         {/* Immersive Phone Mockup */}
         <div className="w-full max-w-[400px] h-[820px] bg-slate-900 rounded-[65px] border-[12px] border-slate-800 shadow-[0_0_200px_rgba(0,0,0,1)] relative flex flex-col overflow-hidden">
            {/* Dynamic Island Notch */}
            <div className="absolute top-1 left-1/2 -translate-x-1/2 w-32 h-7 bg-black rounded-full z-40 border border-white/5"></div>

            {/* Application Mockup View */}
            <div className="flex-1 flex flex-col">
               <div className="p-8 pt-16 flex-1 bg-gradient-to-b from-slate-900 to-black">
                  <div className="bg-white/5 border border-white/10 rounded-[35px] p-6 h-1/2 relative backdrop-blur-3xl shadow-2xl">
                     <textarea 
                        value={testText}
                        onChange={(e) => setTestText(e.target.value)}
                        placeholder="جرب لوحة مفاتيح Facemoji العربية هنا..."
                        className="w-full h-full bg-transparent text-white text-2xl outline-none resize-none leading-relaxed placeholder-slate-800 font-amiri"
                        style={{ fontFamily: fontFamily === 'Amiri' ? 'Amiri' : 'inherit' }}
                     />
                     {isAiProcessing && (
                        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center rounded-[35px]">
                           <div className="flex flex-col items-center gap-4">
                              <div className="w-10 h-10 border-4 border-emerald-500 border-t-transparent rounded-full animate-spin"></div>
                              <span className="text-emerald-500 font-black text-[10px] tracking-widest">AI DESIGNING...</span>
                           </div>
                        </div>
                     )}
                  </div>

                  {/* Quick Font Toolbar */}
                  <div className="mt-4 flex gap-2 overflow-x-auto no-scrollbar py-2">
                     {fonts.map(f => (
                        <button 
                           key={f.name} 
                           onClick={() => setTestText(f.apply(testText))}
                           className="px-5 py-2.5 bg-white/5 border border-white/10 text-white rounded-2xl text-[10px] font-black hover:bg-emerald-600 transition-all whitespace-nowrap"
                        >
                           {f.name}
                        </button>
                     ))}
                  </div>
               </div>

               {/* The Facemoji Interface Preview */}
               <div 
                 className={`p-2 transition-all duration-700 border-t-2 relative ${isRGB ? 'animate-rgb-border' : ''}`}
                 style={{ 
                    borderColor: isRGB ? 'transparent' : primaryColor,
                    backgroundColor: bgImage ? 'transparent' : '#0a0f1d'
                 }}
               >
                  {bgImage && <img src={bgImage} className="absolute inset-0 w-full h-full object-cover opacity-30 -z-10 blur-sm scale-110" alt="KB BG" />}
                  
                  {/* Internal KB Navbar */}
                  <div className="flex justify-around py-4 mb-2 border-b border-white/5">
                     <i onClick={() => setKbTab('alpha')} className={`fas fa-keyboard transition-all ${kbTab === 'alpha' ? 'text-emerald-500 scale-125 shadow-glow' : 'text-slate-600'}`}></i>
                     <i onClick={() => setKbTab('tashkeel')} className={`fas fa-feather transition-all ${kbTab === 'tashkeel' ? 'text-emerald-500 scale-125' : 'text-slate-600'}`}></i>
                     <i onClick={() => setKbTab('emoji')} className={`fas fa-smile-wink transition-all ${kbTab === 'emoji' ? 'text-emerald-500 scale-125' : 'text-slate-600'}`}></i>
                     <i onClick={() => setKbTab('stickers')} className={`fas fa-layer-group transition-all ${kbTab === 'stickers' ? 'text-emerald-500 scale-125' : 'text-slate-600'}`}></i>
                  </div>

                  <div className="h-[220px] overflow-hidden">
                     {kbTab === 'alpha' && (
                        <div className="space-y-1.5 animate-in slide-in-from-bottom-5">
                           {arabicKeys.map((row, i) => (
                              <div key={i} className="flex gap-1 px-1">
                                 {row.map(k => (
                                    <button 
                                       key={k} 
                                       onClick={() => setTestText(prev => prev + k)}
                                       className="flex-1 h-11 text-white font-bold text-sm shadow-lg active:scale-90 transition-all border border-white/5"
                                       style={{ 
                                          backgroundColor: `rgba(30, 41, 59, ${keyOpacity})`,
                                          borderRadius: buttonShape === 'rounded' ? '8px' : buttonShape === 'capsule' ? '25px' : '0'
                                       }}
                                    >
                                       {k}
                                    </button>
                                 ))}
                              </div>
                           ))}
                           <div className="flex gap-1 px-1 mt-1">
                              <button className="flex-1 h-11 bg-slate-800/80 text-white rounded-lg text-[10px] font-black">?123</button>
                              <button 
                                 onClick={() => setTestText(prev => prev + ' ')}
                                 className="flex-[4] h-11 bg-slate-800/40 text-white rounded-lg text-xs font-black border-b-2"
                                 style={{ borderColor: primaryColor }}
                              >
                                 مسافة
                              </button>
                              <button onClick={() => setTestText(prev => prev.slice(0, -1))} className="flex-1 h-11 bg-slate-800/80 text-white rounded-lg"><i className="fas fa-backspace"></i></button>
                           </div>
                        </div>
                     )}

                     {kbTab === 'tashkeel' && (
                        <div className="grid grid-cols-4 gap-3 p-4 animate-in fade-in">
                           {tashkeelKeys.map(t => (
                              <button key={t} onClick={() => setTestText(prev => prev + t)} className="h-14 bg-emerald-600/20 border border-emerald-500/30 rounded-2xl text-2xl text-emerald-400 flex items-center justify-center active:scale-95 transition-all">
                                 {t}
                              </button>
                           ))}
                        </div>
                     )}

                     {kbTab === 'emoji' && (
                        <div className="grid grid-cols-6 gap-3 h-full overflow-y-auto no-scrollbar p-3">
                           {Object.values(emojiCategories).flat().map(e => (
                              <button key={e} onClick={() => setTestText(prev => prev + e)} className="h-12 bg-white/5 rounded-2xl text-2xl flex items-center justify-center hover:bg-emerald-600 transition-all">{e}</button>
                           ))}
                        </div>
                     )}
                  </div>
                  {/* Home Indicator */}
                  <div className="w-28 h-1.5 bg-slate-800 rounded-full mx-auto mt-6 mb-2"></div>
               </div>
            </div>
         </div>
      </div>

      <style>{`
        @keyframes rgb-border {
          0% { border-top-color: #ff0000; }
          33% { border-top-color: #00ff00; }
          66% { border-top-color: #0000ff; }
          100% { border-top-color: #ff0000; }
        }
        .animate-rgb-border { animation: rgb-border 4s linear infinite; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .shadow-glow { filter: drop-shadow(0 0 8px rgba(16, 185, 129, 0.6)); }
      `}</style>
    </div>
  );
};

export default KeyboardDesigner;
