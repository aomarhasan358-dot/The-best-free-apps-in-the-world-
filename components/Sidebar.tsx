
import React from 'react';
import { AppView } from '../types';

interface SidebarProps {
  currentView: AppView;
  setView: (view: AppView) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const navItems = [
    { id: AppView.PHONE_SYSTEM, icon: 'fa-house', label: 'الرئيسية' },
    { id: AppView.CHAT, icon: 'fa-robot', label: 'المساعد الذكي', special_blue: true },
    { id: AppView.CALISTHENICS, icon: 'fa-dumbbell', label: 'وحش الكاليثنيكس', special_orange: true },
    { id: AppView.IMAGE, icon: 'fa-wand-magic-sparkles', label: 'توليد الصور', special_purple: true },
    { id: AppView.ACADEMIC, icon: 'fa-graduation-cap', label: 'مساعد الدراسة' },
    { id: AppView.LEGAL, icon: 'fa-scale-balanced', label: 'المستشار الإداري' },
    { id: AppView.ZEN, icon: 'fa-leaf', label: 'واحة الهدوء' },
    { id: AppView.FAITH_CENTER, icon: 'fa-kaaba', label: 'نور الإيمان', special_emerald: true },
    { id: AppView.LIVE, icon: 'fa-microphone', label: 'تواصل صوتي مباشر' },
  ];

  return (
    <aside className="w-20 md:w-64 bg-slate-900 border-l border-slate-800 flex flex-col h-full transition-all duration-300 z-50">
      <div className="p-6 flex items-center gap-3">
        <div className="w-10 h-10 bg-emerald-500 rounded-xl flex items-center justify-center shadow-lg shadow-emerald-500/20">
          <span className="text-xl">🐼</span>
        </div>
        <div className="hidden md:block">
          <h1 className="font-bold text-lg text-white leading-none tracking-tighter italic">PANDA <span className="text-emerald-500">PRO</span></h1>
        </div>
      </div>
      <nav className="flex-1 px-4 space-y-1 mt-4 overflow-y-auto custom-scrollbar">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setView(item.id)}
            className={`w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-200 ${
              currentView === item.id
                ? 'bg-blue-600 text-white shadow-lg'
                : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <i className={`fas ${item.icon} w-6 text-center text-lg`}></i>
            <span className="hidden md:block font-bold text-sm">{item.label}</span>
          </button>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
