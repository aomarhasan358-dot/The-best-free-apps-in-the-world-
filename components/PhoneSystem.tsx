
import React, { useState, useEffect, useCallback } from 'react';
import { AppView } from '../types';

interface PhoneSystemProps {
  setView: (view: AppView) => void;
}

const PhoneSystem: React.FC<PhoneSystemProps> = ({ setView }) => {
  const [time, setTime] = useState(new Date());
  const [batteryLevel, setBatteryLevel] = useState<number | null>(null);

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    if ('getBattery' in navigator) {
      (navigator as any).getBattery().then((batt: any) => {
        setBatteryLevel(Math.round(batt.level * 100));
      });
    }
    return () => clearInterval(timer);
  }, []);

  const systemApps = [
    { id: AppView.CHAT, icon: 'fa-robot', name: 'المساعد الذكي', color: 'bg-blue-600' },
    { id: AppView.CALISTHENICS, icon: 'fa-dumbbell', name: 'وحش الكاليثنيكس', color: 'bg-orange-600' },
    { id: AppView.IMAGE, icon: 'fa-wand-magic-sparkles', name: 'مولد الصور', color: 'bg-purple-600' },
    { id: AppView.ACADEMIC, icon: 'fa-graduation-cap', name: 'مساعد الدراسة', color: 'bg-indigo-600' },
    { id: AppView.LEGAL, icon: 'fa-scale-balanced', name: 'المستشار الإداري', color: 'bg-amber-600' },
    { id: AppView.ZEN, icon: 'fa-leaf', name: 'واحة الهدوء', color: 'bg-emerald-600' },
    { id: AppView.FAITH_CENTER, icon: 'fa-kaaba', name: 'نور الإيمان', color: 'bg-emerald-700' },
    { id: AppView.LIVE, icon: 'fa-microphone', name: 'تواصل صوتي', color: 'bg-red-600' },
  ];

  return (
    <div className="h-full bg-slate-950 overflow-y-auto custom-scrollbar p-6 md:p-10 relative">
      <div className="max-w-6xl mx-auto space-y-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-b border-white/5 pb-10">
          <div>
            <h1 className="text-6xl font-black italic text-white leading-none">PANDA <span className="text-blue-600 underline">TITAN</span></h1>
            <p className="text-slate-500 font-bold mt-4 uppercase tracking-[0.3em]">Advanced AI Dashboard V13</p>
          </div>
          <div className="text-center md:text-right">
             <div className="text-7xl font-mono font-black text-white">
                {time.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}
             </div>
             <div className="text-blue-500 font-bold tracking-widest uppercase text-sm mt-2">
                {time.toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long' })}
             </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
           <div className="bg-white/5 border border-white/10 p-8 rounded-[40px] flex justify-between items-center">
              <div>
                 <p className="text-slate-500 text-[10px] font-black uppercase mb-1">Battery Status</p>
                 <p className="text-white font-black text-2xl">{batteryLevel ?? '100'}%</p>
              </div>
              <i className="fas fa-bolt text-amber-500 text-3xl"></i>
           </div>
           <div className="bg-white/5 border border-white/10 p-8 rounded-[40px] flex justify-between items-center">
              <div>
                 <p className="text-slate-500 text-[10px] font-black uppercase mb-1">Training Mode</p>
                 <p className="text-white font-black text-2xl">HyperActive</p>
              </div>
              <i className="fas fa-fire text-orange-500 text-3xl"></i>
           </div>
           <div className="bg-white/5 border border-white/10 p-8 rounded-[40px] flex justify-between items-center">
              <div>
                 <p className="text-slate-500 text-[10px] font-black uppercase mb-1">Global Node</p>
                 <p className="text-white font-black text-2xl">Titan-Stable</p>
              </div>
              <i className="fas fa-dna text-purple-500 text-3xl"></i>
           </div>
        </div>

        <div>
           <h3 className="text-white font-black text-xl mb-10 flex items-center gap-4 px-2">
              <i className="fas fa-layer-group text-blue-500"></i>
              بوابة النخبة الذكية
           </h3>
           <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-8">
              {systemApps.map((app) => (
                <button 
                  key={app.id} 
                  onClick={() => setView(app.id)} 
                  className="bg-white/5 border border-white/10 p-8 rounded-[45px] flex flex-col items-center group hover:bg-white/10 transition-all hover:-translate-y-2 shadow-xl"
                >
                  <div className={`w-24 h-24 ${app.color} rounded-[32px] flex items-center justify-center text-white text-4xl shadow-2xl transition-all group-hover:scale-110 group-hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]`}>
                    <i className={`fas ${app.icon}`}></i>
                  </div>
                  <span className="mt-6 text-sm font-black text-white">{app.name}</span>
                </button>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
};

export default PhoneSystem;
