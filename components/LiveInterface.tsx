
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { GoogleGenAI, LiveServerMessage, Modality } from '@google/genai';
import { decode, encode, decodeAudioData } from '../utils/audio-helpers';

const LiveInterface: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  
  const audioContextRef = useRef<{ input: AudioContext; output: AudioContext } | null>(null);
  const sessionRef = useRef<any>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const stopSession = useCallback(() => {
    if (sessionRef.current) {
      sessionRef.current.close();
      sessionRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.input.close();
      audioContextRef.current.output.close();
      audioContextRef.current = null;
    }
    for (const source of sourcesRef.current) {
      try { source.stop(); } catch(e) {}
    }
    sourcesRef.current.clear();
    nextStartTimeRef.current = 0;
    setIsActive(false);
    setIsConnecting(false);
  }, []);

  const startSession = async () => {
    if (!isOnline) {
      alert("يرجى الاتصال بالإنترنت لتفعيل التواصل الصوتي.");
      return;
    }

    setIsConnecting(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = { input: inputCtx, output: outputCtx };

      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-12-2025',
        callbacks: {
          onopen: () => {
            setIsActive(true);
            setIsConnecting(false);
            const source = inputCtx.createMediaStreamSource(stream);
            const scriptProcessor = inputCtx.createScriptProcessor(4096, 1, 1);
            
            scriptProcessor.onaudioprocess = (e) => {
              const inputData = e.inputBuffer.getChannelData(0);
              const int16 = new Int16Array(inputData.length);
              for (let i = 0; i < inputData.length; i++) int16[i] = inputData[i] * 32768;
              
              sessionPromise.then(s => {
                s.sendRealtimeInput({ 
                  media: { 
                    data: encode(new Uint8Array(int16.buffer)), 
                    mimeType: 'audio/pcm;rate=16000' 
                  } 
                });
              });
            };
            source.connect(scriptProcessor);
            scriptProcessor.connect(inputCtx.destination);
          },
          onmessage: async (m: LiveServerMessage) => {
            const base64Audio = m.serverContent?.modelTurn?.parts[0]?.inlineData?.data;
            if (base64Audio) {
              const ctx = audioContextRef.current?.output;
              if (ctx) {
                const currentTime = ctx.currentTime;
                nextStartTimeRef.current = Math.max(nextStartTimeRef.current, currentTime);
                const audioBuffer = await decodeAudioData(decode(base64Audio), ctx, 24000, 1);
                const source = ctx.createBufferSource();
                source.buffer = audioBuffer;
                source.connect(ctx.destination);
                source.start(nextStartTimeRef.current);
                nextStartTimeRef.current += audioBuffer.duration;
                sourcesRef.current.add(source);
                source.onended = () => sourcesRef.current.delete(source);
              }
            }
            if (m.serverContent?.interrupted) {
               for (const source of sourcesRef.current) { try { source.stop(); } catch(e) {} }
               sourcesRef.current.clear();
               nextStartTimeRef.current = 0;
            }
          },
          onerror: () => stopSession(),
          onclose: () => stopSession(),
        },
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Puck' } }
          },
          systemInstruction: 'أنت مساعد باندا الذكي. ردودك يجب أن تكون سريعة، مشجعة، وقصيرة جداً. ركز على دعم المستخدم في رحلته الرياضية والتعليمية.',
        },
      });
      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error(err);
      setIsConnecting(false);
      stopSession();
    }
  };

  return (
    <div className="h-full flex flex-col items-center justify-center p-8 bg-slate-950 overflow-hidden relative">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.1),transparent)]"></div>
      
      <div className="w-full max-w-2xl flex flex-col items-center relative z-10">
        <div className="relative mb-12">
          {isActive && (
             <div className="absolute inset-0 w-full h-full rounded-full bg-blue-500/20 animate-ping"></div>
          )}
          <div className={`w-64 h-64 rounded-full flex items-center justify-center border-4 transition-all duration-700 ${
            isActive ? 'border-blue-500 shadow-[0_0_80px_rgba(59,130,246,0.3)] bg-blue-900/10' : 'border-slate-800 bg-slate-900'
          }`}>
            <i className={`fas fa-microphone-lines text-8xl ${isActive ? 'text-blue-400' : 'text-slate-700'}`}></i>
          </div>
        </div>

        <h2 className="text-3xl font-black text-white italic mb-2">تواصل مع <span className="text-blue-500">باندا</span></h2>
        <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mb-10">Real-time Neural Voice Connection</p>
        
        <button
          onClick={isActive ? stopSession : startSession}
          disabled={isConnecting}
          className={`px-16 py-6 rounded-[30px] font-black transition-all shadow-2xl flex items-center gap-4 text-sm uppercase tracking-widest active:scale-95 ${
            isActive ? 'bg-red-600 text-white shadow-red-900/30' : 'bg-blue-600 text-white hover:bg-blue-500 shadow-blue-900/30'
          }`}
        >
          {isConnecting ? (
            <><i className="fas fa-circle-notch fa-spin"></i> جاري ربط الترددات...</>
          ) : isActive ? (
            <><i className="fas fa-square"></i> إنهاء الاتصال</>
          ) : (
            <><i className="fas fa-bolt"></i> ابدأ التحدث</>
          )}
        </button>
      </div>
    </div>
  );
};

export default LiveInterface;
