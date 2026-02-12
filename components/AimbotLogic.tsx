
import React, { useState, useEffect } from 'react';

const AimbotLogic: React.FC = () => {
  const [playerPos, setPlayerPos] = useState({ x: 0, y: 0, z: 0 });
  const [enemyPos, setEnemyPos] = useState({ x: 10, y: 5, z: 10 });
  const [angles, setAngles] = useState({ yaw: 0, pitch: 0 });

  const calculateAim = () => {
    const deltaX = enemyPos.x - playerPos.x;
    const animateY = enemyPos.y - playerPos.y; // Height diff
    const deltaZ = enemyPos.z - playerPos.z;

    const distance = Math.sqrt(deltaX * deltaX + deltaZ * deltaZ);
    
    // حساب الزوايا بالراديان ثم تحويلها لدرجات
    const yaw = Math.atan2(deltaZ, deltaX) * (180 / Math.PI);
    const pitch = -Math.atan2(animateY, distance) * (180 / Math.PI);

    setAngles({ yaw, pitch });
  };

  useEffect(() => {
    calculateAim();
  }, [playerPos, enemyPos]);

  const codeSnippet = `
// C++ Source for Aim Calculation
// Target: WorldToScreen / Memory Write
void AimAt(Vector3 target) {
    Vector3 myPos = GetLocalPlayerPos();
    Vector3 delta = target - myPos;
    float dist = sqrt(delta.x*delta.x + delta.z*delta.z);
    
    float yaw = atan2(delta.z, delta.x) * (180 / PI);
    float pitch = -atan2(delta.y, dist) * (180 / PI);
    
    WriteMemory(ClientBase + ViewAngles, {pitch, yaw, 0});
}
  `;

  return (
    <div className="h-full bg-[#050505] p-6 md:p-10 overflow-y-auto custom-scrollbar font-sans">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-red-600/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-red-600 shadow-[0_0_30px_rgba(220,38,38,0.4)] animate-pulse">
            <i className="fas fa-crosshairs text-red-500 text-3xl"></i>
          </div>
          <h2 className="text-3xl font-black text-white italic tracking-tighter">AIM-BOT <span className="text-red-600 underline">RESEARCH LAB</span></h2>
          <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.3em] mt-2">Simulation Mode: Kernel-Level Memory Analysis</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
          {/* Controls */}
          <div className="bg-[#0a0a0a] border border-white/5 p-8 rounded-[40px] shadow-2xl">
            <h3 className="text-red-600 font-black text-xs uppercase mb-6 flex items-center gap-2">
              <i className="fas fa-sliders"></i> تعديل إحداثيات الذاكرة
            </h3>
            
            <div className="space-y-6">
              <div>
                <label className="text-[10px] text-slate-500 font-bold block mb-2 uppercase">موقع الخصم (Enemy XYZ)</label>
                <div className="flex gap-2">
                  <input type="number" value={enemyPos.x} onChange={e => setEnemyPos({...enemyPos, x: Number(e.target.value)})} className="w-full bg-black border border-white/10 p-3 rounded-xl text-white font-mono text-xs" placeholder="X" />
                  <input type="number" value={enemyPos.y} onChange={e => setEnemyPos({...enemyPos, y: Number(e.target.value)})} className="w-full bg-black border border-white/10 p-3 rounded-xl text-white font-mono text-xs" placeholder="Y" />
                  <input type="number" value={enemyPos.z} onChange={e => setEnemyPos({...enemyPos, z: Number(e.target.value)})} className="w-full bg-black border border-white/10 p-3 rounded-xl text-white font-mono text-xs" placeholder="Z" />
                </div>
              </div>

              <div className="p-4 bg-red-950/20 border border-red-600/20 rounded-2xl">
                 <div className="text-[10px] text-red-500 font-black mb-2 uppercase">النتيجة المحسوبة (Angles)</div>
                 <div className="flex justify-between font-mono text-sm">
                    <span className="text-white">Yaw: <span className="text-red-500">{angles.yaw.toFixed(2)}°</span></span>
                    <span className="text-white">Pitch: <span className="text-red-500">{angles.pitch.toFixed(2)}°</span></span>
                 </div>
              </div>
            </div>
          </div>

          {/* Visualizer */}
          <div className="bg-black border border-red-600/30 rounded-[40px] relative overflow-hidden flex items-center justify-center min-h-[300px]">
             <div className="absolute inset-0 bg-[linear-gradient(rgba(220,38,38,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(220,38,38,0.05)_1px,transparent_1px)] bg-[size:20px_20px]"></div>
             <div className="relative w-48 h-48 border-2 border-red-600/20 rounded-full flex items-center justify-center">
                <div className="w-1 h-full bg-red-600/10 absolute"></div>
                <div className="h-1 w-full bg-red-600/10 absolute"></div>
                <div className="w-4 h-4 bg-red-600 rounded-full animate-ping absolute" style={{ 
                  transform: `translate(${angles.yaw * 0.5}px, ${angles.pitch * 0.5}px)` 
                }}></div>
                <div className="w-2 h-2 bg-red-600 rounded-full absolute" style={{ 
                   transform: `translate(${angles.yaw * 0.5}px, ${angles.pitch * 0.5}px)` 
                }}></div>
                <div className="absolute text-[8px] font-black text-red-600 bottom-4 uppercase tracking-widest">Target Locked</div>
             </div>
          </div>
        </div>

        <div className="bg-[#0a0a0a] border border-white/5 rounded-[40px] p-8 shadow-2xl overflow-hidden">
           <h3 className="text-red-600 font-black text-xs uppercase mb-4 flex items-center gap-2">
             <i className="fas fa-code"></i> شيفرة الاستهداف البرمجية (Logic Injection)
           </h3>
           <div className="relative group" dir="ltr">
              <pre className="bg-black p-6 rounded-2xl border border-white/5 overflow-x-auto font-mono text-xs text-green-500 leading-relaxed custom-scrollbar">
                {codeSnippet.trim()}
              </pre>
              <button onClick={() => navigator.clipboard.writeText(codeSnippet.trim())} className="absolute top-4 right-4 p-2 bg-red-600 text-white rounded-lg opacity-0 group-hover:opacity-100 transition-all">
                <i className="fas fa-copy"></i>
              </button>
           </div>
        </div>

        <div className="mt-8 p-6 bg-red-950/10 border border-red-900/30 rounded-3xl flex items-start gap-4">
           <i className="fas fa-biohazard text-red-600 text-xl mt-1"></i>
           <div className="text-xs text-slate-500 leading-relaxed">
             <p className="font-black text-red-600 uppercase mb-1">تنبيه تقني:</p>
             هذا الكود يحاكي كيفية قيام برامج الـ Aim bot بالتلاعب بمتغيرات الكاميرا (View Angles). لتنفيذه في ألعاب مثل Free Fire، يتطلب الأمر استخدام مفسر خارجي (Internal/External Injector) للوصول إلى عناوين الذاكرة الصحيحة (Offsets) التي تتغير مع كل تحديث للعبة.
           </div>
        </div>
      </div>
    </div>
  );
};

export default AimbotLogic;
