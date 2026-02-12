
import React, { useState } from 'react';

const ZenGarden: React.FC = () => {
  const [breathing, setBreathing] = useState(false);
  const [message, setMessage] = useState('اختر وضعاً لبدء الهدوء');

  const startBreathing = () => {
    setBreathing(true);
    let count = 0;
    const interval = setInterval(() => {
      count++;
      if (count % 2 === 0) setMessage('زفير... ببطء');
      else setMessage('شهيق... بعمق');
      if (count > 10) {
        clearInterval(interval);
        setBreathing(false);
        setMessage('أحسنت، هل تشعر بالتحسن؟');
      }
    }, 4000);
  };

  return (
    <div className="h-full bg-slate-950 flex flex-col items-center justify-center p-10 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(16,185,129,0.05),transparent)]"></div>
      
      <div className={`w-64 h-64 rounded-full border-8 border-emerald-500/10 flex items-center justify-center relative transition-all duration-[4000ms] ${breathing ? 'scale-125 border-emerald-500/30' : 'scale-100'}`}>
         <div className={`w-40 h-40 bg-emerald-500 rounded-full blur-3xl opacity-20 animate-pulse`}></div>
         <i className="fas fa-leaf text-6xl text-emerald-500 absolute"></i>
      </div>

      <div className="mt-16 text-center z-10">
         <h2 className="text-3xl font-black text-white mb-4 tracking-tighter">واحة <span className="text-emerald-500 underline">باندا زِن</span></h2>
         <p className="text-emerald-400 font-bold text-xl h-8">{message}</p>
         
         <div className="grid grid-cols-2 gap-4 mt-12 max-w-md">
            <button 
              onClick={startBreathing}
              disabled={breathing}
              className="p-6 bg-emerald-600/10 border border-emerald-500/20 rounded-3xl hover:bg-emerald-600 hover:text-white transition-all text-emerald-500 font-bold"
            >
               <i className="fas fa-wind block text-2xl mb-2"></i>
               تمرين التنفس
            </button>
            <button 
              className="p-6 bg-blue-600/10 border border-blue-500/20 rounded-3xl hover:bg-blue-600 hover:text-white transition-all text-blue-500 font-bold"
              onClick={() => setMessage('تخيل أنك في غابة خضراء، اسمع صوت المطر...')}
            >
               <i className="fas fa-headphones block text-2xl mb-2"></i>
               تأمل موجه
            </button>
         </div>
      </div>
    </div>
  );
};

export default ZenGarden;
