
import React, { useState, useEffect } from 'react';

const PandaAssistant: React.FC = () => {
  const [mood, setMood] = useState<'happy' | 'thinking' | 'sleeping' | 'excited'>('happy');
  const [message, setMessage] = useState<string | null>("أهلاً بك! أنا باندا، مساعدك الذكي.");
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const moods: ('happy' | 'thinking' | 'sleeping' | 'excited')[] = ['happy', 'thinking', 'excited'];
    const interval = setInterval(() => {
      setMood(moods[Math.floor(Math.random() * moods.length)]);
    }, 10000);
    return () => clearInterval(interval);
  }, []);

  const getEmoji = () => {
    switch(mood) {
      case 'happy': return '🐼';
      case 'thinking': return '🧐';
      case 'sleeping': return '😴';
      case 'excited': return '🤩';
      default: return '🐼';
    }
  };

  return (
    <div className={`fixed bottom-6 right-6 z-[100] transition-all duration-500 ${isVisible ? 'scale-100' : 'scale-0'}`}>
      {message && (
        <div className="absolute bottom-20 right-0 w-48 bg-white text-slate-900 p-3 rounded-2xl rounded-br-none shadow-2xl text-xs font-bold animate-bounce border-2 border-emerald-500">
          {message}
          <div className="absolute -bottom-2 right-0 w-4 h-4 bg-white rotate-45 border-r-2 border-b-2 border-emerald-500"></div>
        </div>
      )}
      
      <button 
        onClick={() => setMessage(message ? null : "هل تحتاج مساعدة في حل مسألة أو توليد صورة؟")}
        className="w-16 h-16 bg-slate-900 border-4 border-emerald-500 rounded-full flex items-center justify-center text-4xl shadow-[0_0_20px_rgba(16,185,129,0.4)] hover:scale-110 transition-transform relative overflow-hidden group"
      >
        <div className="absolute inset-0 bg-emerald-500/10 group-hover:bg-emerald-500/20 transition-colors"></div>
        <span className="relative z-10">{getEmoji()}</span>
      </button>
    </div>
  );
};

export default PandaAssistant;
