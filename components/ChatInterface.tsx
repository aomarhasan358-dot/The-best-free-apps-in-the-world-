
import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI } from "@google/genai";
import { Message } from '../types';
import { processLocalQuery } from '../utils/local-ai-engine';

const ChatInterface: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('chat_history');
    if (saved) {
      try {
        return JSON.parse(saved).map((m: any) => ({ ...m, timestamp: new Date(m.timestamp) }));
      } catch (e) {
        return [];
      }
    }
    return [
      { role: 'model', text: 'أهلاً بك في نسختك المجانية بالكامل من المساعد الذكي! 🚀\n\nأنا هنا لخدمتك 24/7 بدون أي رسوم، وبخصوصية تامة. يمكنك سؤالي عن أي شيء، أو تجربة الميزات الأخرى في القائمة الجانبية.', timestamp: new Date() }
    ];
  });
  
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleStatusChange = () => setIsOnline(navigator.onLine);
    window.addEventListener('online', handleStatusChange);
    window.addEventListener('offline', handleStatusChange);
    return () => {
      window.removeEventListener('online', handleStatusChange);
      window.removeEventListener('offline', handleStatusChange);
    };
  }, []);

  useEffect(() => {
    localStorage.setItem('chat_history', JSON.stringify(messages));
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = { role: 'user', text: input, timestamp: new Date() };
    setMessages(prev => [...prev, userMessage]);
    const currentInput = input;
    setInput('');
    setIsLoading(true);

    if (!isOnline) {
      setTimeout(() => {
        const localResponse = processLocalQuery(currentInput);
        const modelMessage: Message = { 
          role: 'model', 
          text: localResponse, 
          timestamp: new Date() 
        };
        setMessages(prev => [...prev, modelMessage]);
        setIsLoading(false);
      }, 500);
      return;
    }

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const response = await ai.models.generateContent({
        model: 'gemini-3-flash-preview',
        contents: currentInput,
        config: {
          systemInstruction: 'You are a helpful, culturally-aware Arabic AI assistant. Respond in Arabic. You are part of a 100% free community project.',
        },
      });

      const modelMessage: Message = { 
        role: 'model', 
        text: response.text || 'عذراً، لم أتمكن من معالجة الطلب.', 
        timestamp: new Date() 
      };
      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error("Chat error:", error);
      const localFallback = processLocalQuery(currentInput);
      setMessages(prev => [...prev, { 
        role: 'model', 
        text: `(فشل الاتصال - تفعيل الذكاء المحلي المجاني): ${localFallback}`, 
        timestamp: new Date() 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-slate-900 relative">
      {!isOnline && (
        <div className="bg-amber-600/20 border-b border-amber-600/50 p-2 text-center text-amber-500 text-xs font-bold shadow-lg z-20">
          <i className="fas fa-microchip ml-2"></i>
          الوضع المحلي نشط - الميزات الأساسية مجانية أوفلاين
        </div>
      )}
      
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar"
      >
        {messages.map((msg, i) => (
          <div 
            key={i} 
            className={`flex ${msg.role === 'user' ? 'justify-start' : 'justify-end'}`}
          >
            <div className={`max-w-[85%] md:max-w-[70%] rounded-2xl p-4 shadow-md relative ${
              msg.role === 'user' 
                ? 'bg-blue-600 text-white rounded-tr-none' 
                : 'bg-slate-800 text-slate-100 rounded-tl-none border border-slate-700'
            }`}>
              <p dir="auto" className="whitespace-pre-wrap leading-relaxed text-sm md:text-base text-start" style={{ unicodeBidi: 'plaintext' }}>
                {msg.text}
              </p>
              <div className="flex justify-between items-center mt-3 opacity-40 text-[10px]">
                <span>{msg.timestamp.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' })}</span>
                <span className="flex items-center gap-1">
                  <i className="fas fa-check-double text-blue-400"></i>
                  {msg.role === 'model' && (isOnline ? 'ذكاء سحابي' : 'ذكاء محلي')}
                </span>
              </div>
            </div>
          </div>
        ))}
        {isLoading && (
          <div className="flex justify-end">
            <div className="bg-slate-800 text-slate-100 rounded-2xl p-4 rounded-tl-none border border-slate-700 animate-pulse flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce"></div>
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.15s]"></div>
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full animate-bounce [animation-delay:-0.3s]"></div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 bg-slate-900 border-t border-slate-800">
        <div className="max-w-4xl mx-auto flex items-center gap-3 bg-slate-800 rounded-2xl p-2 shadow-inner border border-slate-700 focus-within:border-blue-500/50 transition-all">
          <input
            type="text"
            value={input}
            dir="auto"
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={isOnline ? "اكتب سؤالك هنا..." : "أنا أسمعك.. (الوضع المحلي مجاني دائماً)"}
            className="flex-1 bg-transparent border-none outline-none px-4 py-2 text-slate-100 placeholder-slate-500 text-sm md:text-base"
            style={{ textAlign: 'start' }}
          />
          <button 
            onClick={handleSend}
            disabled={isLoading || !input.trim()}
            className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
              !isOnline ? 'bg-amber-600 hover:bg-amber-500 shadow-amber-900/20' : 'bg-blue-600 hover:bg-blue-500 shadow-blue-900/20'
            } disabled:bg-slate-700 disabled:shadow-none text-white shadow-lg`}
          >
            <i className={`fas ${isLoading ? 'fa-spinner fa-spin' : (!isOnline ? 'fa-bolt' : 'fa-paper-plane-top rotate-180')}`}></i>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatInterface;
