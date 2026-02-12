
import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import ChatInterface from './components/ChatInterface';
import LiveInterface from './components/LiveInterface';
import ImageGenerator from './components/ImageGenerator';
import LanguageLearn from './components/LanguageLearn';
import SafetyCenter from './components/SafetyCenter';
import Translator from './components/Translator';
import FaithCenter from './components/FaithCenter';
import RecipeBook from './components/RecipeBook';
import PhoneSystem from './components/PhoneSystem';
import PandaLabs from './components/PandaLabs';
import PandaAssistant from './components/PandaAssistant';
import AcademicHub from './components/AcademicHub';
import ZenGarden from './components/ZenGarden';
import LegalGuide from './components/LegalGuide';
import CalisthenicsPro from './components/CalisthenicsPro';
import { AppView } from './types';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<AppView>(AppView.PHONE_SYSTEM);
  
  const renderView = () => {
    switch (currentView) {
      case AppView.PHONE_SYSTEM: return <PhoneSystem setView={setCurrentView} />;
      case AppView.CHAT: return <ChatInterface />;
      case AppView.IMAGE: return <ImageGenerator />;
      case AppView.ACADEMIC: return <AcademicHub />;
      case AppView.LEGAL: return <LegalGuide />;
      case AppView.ZEN: return <ZenGarden />;
      case AppView.FAITH_CENTER: return <FaithCenter />;
      case AppView.RECIPE_BOOK: return <RecipeBook />;
      case AppView.TRANSLATE: return <Translator />;
      case AppView.PANDA_LABS: return <PandaLabs />;
      case AppView.LIVE: return <LiveInterface />;
      case AppView.CALISTHENICS: return <CalisthenicsPro />;
      default: return <PhoneSystem setView={setCurrentView} />;
    }
  };

  return (
    <div className="flex h-screen bg-slate-950 text-slate-100 overflow-hidden font-sans" dir="rtl">
      <Sidebar currentView={currentView} setView={setCurrentView} />
      <main className="flex-1 flex flex-col relative">
        <PandaAssistant />
        <header className="h-16 bg-slate-900 border-b border-white/5 px-4 md:px-8 flex items-center justify-between z-10">
           <div className="flex items-center gap-4">
              <div className="bg-black border border-white/10 px-6 py-2 rounded-full flex items-center gap-3">
                 <span className="w-2 h-2 bg-emerald-600 rounded-full animate-pulse"></span>
                 <span className="text-[10px] font-black uppercase text-slate-400">Panda Pro Engine V13 - Titan Update</span>
              </div>
           </div>
        </header>
        <div className="flex-1 relative overflow-hidden">
          {renderView()}
        </div>
      </main>
    </div>
  );
};

export default App;
