
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

const APP_TEMPLATES = [
  { 
    name: 'آلة حاسبة بسيطة', 
    icon: 'fa-calculator', 
    code: `<!DOCTYPE html><html><head><style>body{background:#1e293b;color:white;font-family:sans-serif;display:flex;justify-content:center;align-items:center;height:90vh} .calc{background:#334155;padding:20px;border-radius:20px;box-shadow:0 10px 20px rgba(0,0,0,0.3)} input{width:100%;height:50px;font-size:24px;text-align:right;margin-bottom:10px;padding:10px;box-sizing:border-box;border-radius:10px;border:none} .btns{display:grid;grid-template-columns:repeat(4,1fr);gap:10px} button{padding:15px;font-size:18px;border-radius:10px;border:none;background:#475569;color:white;cursor:pointer} button:hover{background:#64748b}</style></head><body><div class="calc"><input id="r" readonly><div class="btns"><button onclick="a('7')">7</button><button onclick="a('8')">8</button><button onclick="a('9')">9</button><button onclick="c()">C</button><button onclick="a('4')">4</button><button onclick="a('5')">5</button><button onclick="a('6')">6</button><button onclick="a('*')">*</button><button onclick="a('1')">1</button><button onclick="a('2')">2</button><button onclick="a('3')">3</button><button onclick="a('-')">-</button><button onclick="a('0')">0</button><button onclick="a('.')">.</button><button onclick="e()">=</button><button onclick="a('+')">+</button></div></div><script>let i=document.getElementById('r');function a(v){i.value+=v}function c(){i.value=''}function e(){try{i.value=eval(i.value)}catch{i.value='Error'}}</script></body></html>`
  },
  { 
    name: 'قائمة مهام (Todo)', 
    icon: 'fa-list-check', 
    code: `<!DOCTYPE html><html><head><style>body{background:#0f172a;color:white;font-family:sans-serif;padding:20px} .box{max-width:400px;margin:0 auto;background:#1e293b;padding:20px;border-radius:20px} input{width:70%;padding:10px;border-radius:10px;border:none} button{padding:10px;background:blue;color:white;border:none;border-radius:10px;cursor:pointer} ul{list-style:none;padding:0} li{background:#334155;margin-top:10px;padding:10px;border-radius:10px;display:flex;justify-content:space-between}</style></head><body><div class="box"><h3>قائمة مهامي</h3><input id="in" placeholder="أضف مهمة.."><button onclick="add()">إضافة</button><ul id="list"></ul></div><script>function add(){let v=document.getElementById('in').value;if(!v)return;let li=document.createElement('li');li.innerHTML=v+'<button onclick="this.parentElement.remove()">حذف</button>';document.getElementById('list').appendChild(li);document.getElementById('in').value=''}</script></body></html>`
  }
];

const AppBuilder: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [code, setCode] = useState(APP_TEMPLATES[0].code);
  const [isBuilding, setIsBuilding] = useState(false);
  const [activeTab, setActiveTab] = useState<'editor' | 'preview'>('preview');
  const isOnline = navigator.onLine;

  const handleBuild = async () => {
    if (!prompt.trim() || !isOnline) return;
    setIsBuilding(true);
    setActiveTab('preview');
    
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-pro-preview',
        contents: `Build a single-file HTML/CSS/JS application based on this description: "${prompt}". Return ONLY the full HTML code including <style> and <script> tags. Do not explain anything else. Ensure it has a modern, dark-themed UI matching a professional app.`,
      });
      
      const generatedCode = response.text || '';
      // تنظيف الكود من علامات markdown إذا وجدت
      const cleanCode = generatedCode.replace(/```html/g, '').replace(/```/g, '').trim();
      setCode(cleanCode);
    } catch (err) {
      console.error(err);
      alert("فشل في توليد الكود. تأكد من الاتصال.");
    } finally {
      setIsBuilding(false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
    alert("تم نسخ الكود إلى الحافظة!");
  };

  return (
    <div className="h-full bg-slate-900 flex flex-col md:flex-row overflow-hidden">
      {/* التحكم والمدخلات */}
      <div className="w-full md:w-96 border-l border-slate-800 p-6 flex flex-col gap-6 bg-slate-900/50">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2 flex items-center gap-2">
            <i className="fas fa-laptop-code text-blue-500"></i>
            معمل التطبيقات
          </h2>
          <p className="text-slate-500 text-xs">اصنع تطبيقك الخاص بالذكاء الاصطناعي</p>
        </div>

        <div className="space-y-4 flex-1 overflow-y-auto custom-scrollbar pr-1">
          <div className="bg-slate-800 rounded-2xl p-4 border border-slate-700 shadow-xl">
            <label className="text-xs font-bold text-slate-500 uppercase block mb-3">ماذا تريد أن تبني؟</label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="مثال: تطبيق منبه مع واجهة زجاجية، أو معرض صور ذكي.."
              className="w-full h-32 bg-slate-900 border border-slate-700 rounded-xl p-3 text-sm text-white outline-none focus:border-blue-500 transition-all resize-none"
            />
            <button
              onClick={handleBuild}
              disabled={isBuilding || !prompt.trim() || !isOnline}
              className="w-full mt-4 py-3 bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 text-white rounded-xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-900/20"
            >
              {isBuilding ? <i className="fas fa-circle-notch fa-spin"></i> : <i className="fas fa-magic"></i>}
              {isBuilding ? 'جاري البرمجة...' : 'بناء التطبيق بالذكاء'}
            </button>
            {!isOnline && (
              <p className="text-[10px] text-amber-500 mt-2 text-center">
                <i className="fas fa-wifi-slash ml-1"></i> التوليد بالذكاء يتطلب إنترنت. استخدم القوالب أدناه أوفلاين.
              </p>
            )}
          </div>

          <div>
            <label className="text-xs font-bold text-slate-500 uppercase block mb-3">قوالب أوفلاين سريعة</label>
            <div className="grid grid-cols-1 gap-2">
              {APP_TEMPLATES.map((tmpl, i) => (
                <button
                  key={i}
                  onClick={() => { setCode(tmpl.code); setActiveTab('preview'); }}
                  className="w-full text-right p-3 bg-slate-800/40 border border-slate-700 rounded-xl hover:border-blue-500 transition-all flex items-center gap-3 text-slate-300 group"
                >
                  <i className={`fas ${tmpl.icon} text-slate-500 group-hover:text-blue-400`}></i>
                  <span className="text-sm font-medium">{tmpl.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="p-4 bg-blue-900/10 border border-blue-900/20 rounded-2xl">
          <p className="text-[11px] text-blue-400 leading-tight italic">
            "البرمجة ليست مجرد كود، إنها طريقة تفكير لحل المشكلات."
          </p>
        </div>
      </div>

      {/* منطقة العمل والمعاينة */}
      <div className="flex-1 flex flex-col bg-slate-950">
        <div className="h-14 bg-slate-900 border-b border-slate-800 flex items-center justify-between px-6">
          <div className="flex gap-4">
            <button 
              onClick={() => setActiveTab('preview')}
              className={`text-sm font-bold pb-4 transition-all relative ${activeTab === 'preview' ? 'text-blue-500' : 'text-slate-500 hover:text-slate-300'}`}
            >
              المعاينة الحية
              {activeTab === 'preview' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500"></div>}
            </button>
            <button 
              onClick={() => setActiveTab('editor')}
              className={`text-sm font-bold pb-4 transition-all relative ${activeTab === 'editor' ? 'text-blue-500' : 'text-slate-500 hover:text-slate-300'}`}
            >
              محرر الكود
              {activeTab === 'editor' && <div className="absolute bottom-0 left-0 w-full h-0.5 bg-blue-500"></div>}
            </button>
          </div>
          
          <button 
            onClick={copyCode}
            className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-300 px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-2"
          >
            <i className="fas fa-copy"></i>
            نسخ الكود الكامل
          </button>
        </div>

        <div className="flex-1 relative">
          {activeTab === 'preview' ? (
            <div className="h-full w-full bg-white">
               {isBuilding ? (
                 <div className="h-full w-full bg-slate-900 flex flex-col items-center justify-center gap-4">
                    <div className="relative">
                       <div className="w-20 h-20 border-4 border-blue-500/20 border-t-blue-500 rounded-full animate-spin"></div>
                       <i className="fas fa-code absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-blue-500 text-xl animate-pulse"></i>
                    </div>
                    <p className="text-blue-400 font-bold animate-pulse">المعالج الذكي يقوم بالبناء والربط..</p>
                 </div>
               ) : (
                 <iframe 
                   title="App Preview"
                   srcDoc={code}
                   className="w-full h-full border-none"
                   sandbox="allow-scripts"
                 />
               )}
            </div>
          ) : (
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              className="w-full h-full bg-slate-950 text-blue-300 p-6 font-mono text-sm outline-none resize-none leading-relaxed custom-scrollbar"
              spellCheck={false}
            />
          )}
        </div>
      </div>
    </div>
  );
};

export default AppBuilder;
