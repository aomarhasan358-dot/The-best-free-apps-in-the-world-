
import React, { useState } from 'react';

const SafetyCenter: React.FC = () => {
  const [threatInput, setThreatInput] = useState('');
  const [analysis, setAnalysis] = useState<string | null>(null);

  const protocols = [
    { title: 'لا تدفع أبداً', desc: 'المال لن ينهي الابتزاز، بل سيجعل المبتز يطلب المزيد.', icon: 'fa-money-bill-slash', color: 'text-red-500' },
    { title: 'وثق كل شيء', desc: 'خذ لقطات شاشة لكل التهديدات، الروابط، وأرقام الهواتف.', icon: 'fa-camera', color: 'text-blue-500' },
    { title: 'اقطع التواصل', desc: 'لا تدخل في جدال مع المبتز. صمته سيجعله يفقد السيطرة.', icon: 'fa-comment-slash', color: 'text-amber-500' },
    { title: 'أبلغ فوراً', desc: 'تواصل مع مباحث الإنترنت في بلدك. هم خبراء في التعامل بسرية.', icon: 'fa-shield-halved', color: 'text-green-500' }
  ];

  const analyzeThreat = () => {
    if (!threatInput.trim()) return;
    // تحليل محلي بسيط يعتمد على الكلمات المفتاحية
    let feedback = "هذا المبتز يحاول استخدام الضغط النفسي. ";
    if (threatInput.includes("فلوس") || threatInput.includes("تحويل")) {
      feedback += "الهدف مالي واضح. اقطع الطريق عليه ولا تظهر أي خوف من التهديد المادي.";
    } else if (threatInput.includes("صور") || threatInput.includes("نشر")) {
      feedback += "هذا ابتزاز أخلاقي. تذكر أن القانون يحميك تماماً في هذه الحالات، والجهات الرسمية تتعامل بسرية تامة (دون علم الأهل إن رغبت).";
    } else {
      feedback += "حافظ على هدوئك. المبتز جبان ويختبئ خلف شاشة. خطوتك القادمة يجب أن تكون البلاغ الرسمي.";
    }
    setAnalysis(feedback);
  };

  return (
    <div className="h-full bg-slate-900 p-6 overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8 bg-red-950/20 p-6 rounded-3xl border border-red-900/30">
          <div className="w-16 h-16 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-900/40">
            <i className="fas fa-shield-virus text-white text-3xl"></i>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-red-500">مركز درع الحماية</h2>
            <p className="text-slate-400 text-sm">محاربة الابتزاز والتهديد الإلكتروني بقوة القانون والذكاء.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
          {protocols.map((p, i) => (
            <div key={i} className="bg-slate-800/50 p-5 rounded-2xl border border-slate-700 flex gap-4 hover:bg-slate-800 transition-all">
              <i className={`fas ${p.icon} ${p.color} text-2xl mt-1`}></i>
              <div>
                <h3 className="font-bold text-white mb-1">{p.title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-800 rounded-3xl p-6 border border-slate-700 shadow-xl mb-8">
          <h3 className="text-lg font-bold text-white mb-4">محلل التهديدات المحلي</h3>
          <p className="text-slate-400 text-xs mb-4">اكتب ما يقوله المبتز (بسرية) لنحلل أسلوبه ونوجهك:</p>
          <textarea 
            value={threatInput}
            onChange={(e) => setThreatInput(e.target.value)}
            className="w-full h-32 bg-slate-900 border border-slate-700 rounded-xl p-4 text-slate-100 text-sm outline-none focus:border-red-500 transition-all"
            placeholder="مثال: يهددني بنشر صوري إذا لم أحول له مبلغ..."
          ></textarea>
          <button 
            onClick={analyzeThreat}
            className="mt-4 px-8 py-3 bg-red-600 hover:bg-red-500 text-white font-bold rounded-xl transition-all w-full md:w-auto"
          >
            حلل التهديد ووجهني
          </button>

          {analysis && (
            <div className="mt-6 p-4 bg-red-900/10 border-r-4 border-red-600 rounded-lg text-red-200 text-sm animate-fade-in">
              <i className="fas fa-robot ml-2"></i>
              {analysis}
            </div>
          )}
        </div>

        <div className="bg-blue-900/10 border border-blue-900/30 rounded-3xl p-6">
          <h3 className="font-bold text-blue-400 mb-4 flex items-center gap-2">
            <i className="fas fa-phone-volume"></i>
            أرقام الطوارئ (مكافحة الجرائم المعلوماتية)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-500 block">السعودية</span>
              <span className="text-white font-mono">990 / تطبيق "كلنا أمن"</span>
            </div>
            <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-500 block">مصر</span>
              <span className="text-white font-mono">108 / 0224065051</span>
            </div>
            <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-500 block">الإمارات</span>
              <span className="text-white font-mono">8002626 / eCrime.ae</span>
            </div>
            <div className="bg-slate-900/50 p-3 rounded-xl border border-slate-800">
              <span className="text-slate-500 block">الأردن</span>
              <span className="text-white font-mono">191 / 065608383</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SafetyCenter;
