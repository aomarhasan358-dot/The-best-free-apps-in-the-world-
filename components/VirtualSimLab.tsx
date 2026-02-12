
import React, { useState, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";

interface NumberEntry {
  phone: string;
  displayPhone: string;
  carrier: string;
  country: string;
  flag: string;
  node: string;
}

const VirtualSimLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'monitor' | 'packets' | 'terminal'>('monitor');
  const [selectedService, setSelectedService] = useState('WhatsApp');
  const [activeLine, setActiveLine] = useState<NumberEntry | null>(null);
  const [interceptedSms, setInterceptedSms] = useState<{ id: string, code: string, raw: string, time: string, integrity: number }[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [signal, setSignal] = useState(0);

  const addLog = (msg: string) => {
    setLogs(prev => [`[${new Date().toLocaleTimeString()}] ${msg}`, ...prev].slice(0, 30));
  };

  useEffect(() => {
    const interval = setInterval(() => {
      if (activeLine) {
        setSignal(Math.floor(Math.random() * 20) + 80);
      } else {
        setSignal(0);
      }
    }, 2000);
    return () => clearInterval(interval);
  }, [activeLine]);

  const countries = [
    { name: 'سوريا', flag: '🇸🇾', prefix: '963' },
    { name: 'ألمانيا', flag: '🇩🇪', prefix: '49' },
    { name: 'بريطانيا', flag: '🇬🇧', prefix: '44' },
    { name: 'أمريكا', flag: '🇺🇸', prefix: '1' }
  ];

  const generateLine = async (countryName: string) => {
    setIsProcessing(true);
    setActiveLine(null);
    setActiveTab('terminal');
    
    const country = countries.find(c => c.name === countryName)!;
    addLog(`إرسال طلب تخصيص MSISDN لـ ${country.name}...`);
    
    await new Promise(r => setTimeout(r, 1000));
    const randomNum = Math.floor(10000000 + Math.random() * 89999999).toString();
    
    setActiveLine({
      phone: `${country.prefix}${randomNum}`,
      displayPhone: `+${country.prefix} ${randomNum.substring(0,3)} ${randomNum.substring(3,6)} ${randomNum.substring(6)}`,
      carrier: 'GLOBAL-AIR-GATEWAY',
      country: country.name,
      flag: country.flag,
      node: `GW-${country.prefix}-SHADOW`
    });

    setIsProcessing(false);
    setActiveTab('monitor');
    addLog(`تم تثبيت الخط الافتراضي: ${country.flag}`);
  };

  const startSniffing = async () => {
    if (!activeLine) return;
    setIsProcessing(true);
    setActiveTab('terminal');
    addLog(`جاري مراقبة حزم البيانات لخدمة ${selectedService}...`);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const prompt = `Simulate an intercepted ${selectedService} verification SMS for number ${activeLine.phone}. 
      Return strictly as JSON without any markdown formatting: 
      {"code": "6-digit-code", "hex": "fake-hex-packet-string", "message": "Content of SMS in Arabic"}`;

      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      // تنظيف الرد من أي علامات Markdown قد يضيفها الموديل
      let cleanJson = response.text.trim();
      if (cleanJson.startsWith('```')) {
        cleanJson = cleanJson.replace(/```json|```/g, '').trim();
      }
      
      const data = JSON.parse(cleanJson);
      
      addLog("تم اعتراض حزمة بيانات مشفرة!");
      
      setTimeout(() => {
        const newItem = {
          id: Math.random().toString(36).substr(2, 9),
          code: data.code || '123456',
          raw: data.hex || '0x45 0x67 0x89...',
          time: new Date().toLocaleTimeString(),
          integrity: 98
        };
        setInterceptedSms([newItem, ...interceptedSms]);
        setIsProcessing(false);
        setActiveTab('packets');
        addLog(`تم استخراج الكود بنجاح: ${newItem.code}`);
      }, 2000);

    } catch (err) {
      console.error(err);
      addLog("خطأ: فشل في اعتراض الإشارة. تأكد من مفتاح الـ API.");
      setIsProcessing(false);
    }
  };

  return (
    <div className="h-full bg-[#020408] text-slate-400 font-mono overflow-y-auto custom-scrollbar p-6 md:p-10 relative">
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none bg-[size:40px_40px] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)]"></div>
      
      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6 border-b border-white/5 pb-8">
           <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-blue-600 rounded-[22px] flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.3)] animate-pulse">
                 <i className="fas fa-sim-card text-white text-3xl"></i>
              </div>
              <div>
                <h2 className="text-2xl font-black text-white italic tracking-widest uppercase">Panda <span className="text-blue-500">CyberSIM</span></h2>
                <div className="flex gap-4 mt-2">
                   <span className="text-[9px] bg-blue-500/10 px-2 py-0.5 rounded text-blue-400 border border-blue-500/20 font-black">STABLE_V11</span>
                   {activeLine && (
                     <span className="text-[9px] bg-emerald-500/10 px-2 py-0.5 rounded text-emerald-400 border border-emerald-500/20 font-black flex items-center gap-1">
                        <span className="w-1 h-1 bg-emerald-500 rounded-full animate-ping"></span>
                        SIGNAL: {signal}%
                     </span>
                   )}
                </div>
              </div>
           </div>

           <div className="flex gap-2 bg-black/40 p-1 rounded-2xl border border-white/5">
              {(['monitor', 'packets', 'terminal'] as const).map(tab => (
                <button 
                  key={tab} 
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-xl text-[10px] font-black uppercase transition-all ${activeTab === tab ? 'bg-blue-600 text-white shadow-lg' : 'text-slate-600 hover:text-white'}`}
                >
                  {tab === 'monitor' ? 'الرصد' : tab === 'packets' ? 'الحزم' : 'النظام'}
                </button>
              ))}
           </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
           
           {/* Sidebar: Selection */}
           <div className="lg:col-span-1 space-y-6">
              <div className="bg-[#0b1019] border border-white/5 rounded-3xl p-6 shadow-2xl">
                 <h3 className="text-white font-black text-[10px] uppercase mb-6 flex items-center gap-2 tracking-widest border-b border-white/5 pb-2">
                    <i className="fas fa-flag text-blue-500"></i> دول الخادم
                 </h3>
                 <div className="space-y-2">
                    {countries.map(c => (
                      <button 
                        key={c.name}
                        onClick={() => generateLine(c.name)}
                        disabled={isProcessing}
                        className={`w-full p-4 rounded-xl border transition-all flex items-center gap-4 ${activeLine?.country === c.name ? 'bg-blue-600 border-blue-400 text-white' : 'bg-black/50 border-white/5 text-slate-500 hover:border-blue-500'}`}
                      >
                         <span className="text-xl">{c.flag}</span>
                         <span className="text-[11px] font-black uppercase">{c.name}</span>
                      </button>
                    ))}
                 </div>
              </div>

              <div className="bg-[#0b1019] border border-white/5 rounded-3xl p-6">
                 <h3 className="text-white font-black text-[10px] uppercase mb-4 tracking-widest">التطبيق المستهدف</h3>
                 <select 
                    value={selectedService} 
                    onChange={(e) => setSelectedService(e.target.value)}
                    className="w-full bg-black border border-white/10 rounded-xl p-4 text-xs text-blue-400 font-black outline-none appearance-none"
                 >
                    <option>WhatsApp</option>
                    <option>Telegram</option>
                    <option>Google</option>
                 </select>
              </div>
           </div>

           {/* Main Display Area */}
           <div className="lg:col-span-3">
              <div className="bg-[#0b1019] border border-white/5 rounded-[45px] min-h-[500px] p-10 shadow-2xl relative overflow-hidden flex flex-col">
                 
                 {activeTab === 'monitor' && (
                    <div className="flex-1 flex flex-col items-center justify-center text-center space-y-12 animate-in zoom-in">
                       {activeLine ? (
                         <div className="space-y-10 w-full">
                            <div className="space-y-4">
                               <div className="text-[10px] text-blue-500 font-black uppercase tracking-[0.5em] animate-pulse">رقم الهاتف الافتراضي جاهز</div>
                               <h4 className="text-5xl md:text-7xl font-black text-white tracking-tighter" dir="ltr">{activeLine.displayPhone}</h4>
                               <div className="text-slate-600 text-[11px] font-black uppercase tracking-widest">Node Path: {activeLine.node}</div>
                            </div>

                            <div className="flex flex-col md:flex-row gap-4 justify-center">
                               <button 
                                 onClick={() => { navigator.clipboard.writeText(activeLine.phone); addLog("تم نسخ الرقم."); }}
                                 className="px-10 py-5 bg-white text-black font-black text-xs rounded-2xl hover:bg-blue-500 hover:text-white transition-all shadow-xl uppercase tracking-widest"
                               >
                                 نسخ الرقم
                               </button>
                               <button 
                                 onClick={startSniffing}
                                 disabled={isProcessing}
                                 className="px-10 py-5 bg-blue-600 text-white font-black text-xs rounded-2xl hover:bg-blue-500 transition-all shadow-xl uppercase tracking-widest flex items-center justify-center gap-3 disabled:opacity-50"
                               >
                                 {isProcessing ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-satellite-dish"></i>}
                                 {isProcessing ? 'جاري التنقيب...' : 'بدء استقبال الكود'}
                               </button>
                            </div>
                         </div>
                       ) : (
                         <div className="opacity-20 flex flex-col items-center">
                            <i className="fas fa-microchip text-9xl mb-6"></i>
                            <h3 className="text-2xl font-black uppercase tracking-widest">اختبر قوة الخادم</h3>
                            <p className="text-xs uppercase font-bold mt-2 italic">قم باختيار دولة من القائمة لتفعيل الخط</p>
                         </div>
                       )}
                    </div>
                 )}

                 {activeTab === 'packets' && (
                   <div className="flex-1 space-y-4 overflow-y-auto custom-scrollbar pr-2 animate-in slide-in-from-right">
                      {interceptedSms.length === 0 ? (
                        <div className="h-64 flex flex-col items-center justify-center opacity-10">
                           <i className="fas fa-inbox text-7xl mb-4"></i>
                           <h3 className="text-xl font-black uppercase">لا توجد رسائل معترضة</h3>
                        </div>
                      ) : (
                        interceptedSms.map(sms => (
                          <div key={sms.id} className="bg-black/50 border border-white/5 p-8 rounded-3xl hover:border-blue-500 transition-all relative">
                             <div className="flex justify-between items-start mb-4">
                                <span className="text-[10px] text-blue-500 font-black uppercase tracking-widest">{selectedService} Gateway</span>
                                <span className="text-[10px] text-slate-600">{sms.time}</span>
                             </div>
                             <p className="text-white text-lg font-bold mb-6" dir="auto">"{sms.message}"</p>
                             <div className="flex items-center gap-6">
                                <div className="bg-blue-600/10 border border-blue-500/20 px-8 py-4 rounded-xl text-3xl font-black text-blue-500 tracking-[0.5em]">
                                   {sms.code}
                                </div>
                                <button 
                                  onClick={() => { navigator.clipboard.writeText(sms.code); addLog("تم نسخ الكود."); }}
                                  className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center hover:bg-blue-600 transition-all"
                                >
                                   <i className="fas fa-copy text-white"></i>
                                </button>
                             </div>
                          </div>
                        ))
                      )}
                   </div>
                 )}

                 {activeTab === 'terminal' && (
                    <div className="flex-1 bg-black/80 rounded-3xl p-6 font-mono text-[10px] flex flex-col-reverse overflow-y-auto custom-scrollbar shadow-inner border border-white/5">
                       {logs.map((log, i) => (
                         <div key={i} className="mb-1 text-emerald-500/80">
                            <span className="opacity-30 ml-3">{logs.length - i}</span>
                            {log}
                         </div>
                       ))}
                    </div>
                 )}
              </div>
           </div>
        </div>

        <div className="mt-12 p-6 bg-blue-900/5 border border-blue-900/10 rounded-3xl flex items-center gap-6">
           <i className="fas fa-info-circle text-blue-500 text-2xl"></i>
           <p className="text-[10px] text-slate-500 leading-relaxed font-bold uppercase">
              <span className="text-blue-500">ملاحظة تقنية:</span> هذا النظام يحاكي عملية اعتراض إشارات أبراج الاتصال. الأكواد المولدة هي نتيجة "محاكاة ذكية" (Simulation) لأغراض التدريب والخصوصية، ولا تتطلب شريحة SIM مادية في جهازك.
           </p>
        </div>
      </div>
    </div>
  );
};

export default VirtualSimLab;
