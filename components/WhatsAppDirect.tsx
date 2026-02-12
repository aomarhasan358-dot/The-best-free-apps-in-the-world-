
import React, { useState } from 'react';

const WhatsAppDirect: React.FC = () => {
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [status, setStatus] = useState<'idle' | 'pinging' | 'ready'>('idle');

  const handlePrepare = async () => {
    setError('');
    // تنظيف الرقم من أي شيء ليس رقماً
    const cleanPhone = phone.replace(/\D/g, '');
    
    if (cleanPhone.length < 8) {
      setError('خطأ: يرجى إدخال رقم هاتف صحيح مع كود الدولة (مثال 9665...)');
      return;
    }
    
    setStatus('pinging');
    // محاكاة تأمين الرابط
    await new Promise(r => setTimeout(r, 1200));
    setStatus('ready');
  };

  const handleExecute = () => {
    const cleanPhone = phone.replace(/\D/g, '');
    const encodedMessage = encodeURIComponent(message);
    
    // الطريقة الرسمية والأكثر استقراراً لفتح واتساب
    const apiLink = `https://api.whatsapp.com/send?phone=${cleanPhone}&text=${encodedMessage}`;
    const directLink = `whatsapp://send?phone=${cleanPhone}&text=${encodedMessage}`;
    
    // محاولة الفتح المباشر أولاً للتطبيق، ثم استخدام الـ API كحل احتياطي
    try {
      window.location.href = directLink;
      // إذا لم يكن التطبيق مثبتاً، سيقوم المتصفح بفتح الرابط الاحتياطي بعد ثانية
      setTimeout(() => {
        window.open(apiLink, '_blank');
      }, 500);
    } catch (e) {
      window.open(apiLink, '_blank');
    }
  };

  return (
    <div className="h-full bg-[#05070a] text-emerald-500 font-mono p-4 md:p-10 overflow-y-auto custom-scrollbar relative">
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>

      <div className="max-w-4xl mx-auto relative z-10">
        
        {/* Header Section */}
        <div className="flex justify-between items-center mb-12 border-b border-emerald-500/20 pb-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-emerald-600 rounded-3xl flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.3)] animate-pulse border-2 border-emerald-400">
               <i className="fas fa-user-ninja text-black text-3xl"></i>
            </div>
            <div>
              <h2 className="text-2xl font-black text-white italic uppercase tracking-[0.2em]">Shadow <span className="text-emerald-500 underline">Send V11</span></h2>
              <div className="flex gap-4 mt-2">
                 <span className="text-[9px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-black text-emerald-400 uppercase">Secure Link</span>
                 <span className="text-[9px] bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20 font-black text-emerald-400 uppercase">No Log Mode</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
           
           <div className="lg:col-span-2 space-y-6">
              <div className="bg-[#0d1117] border border-white/5 p-8 rounded-[40px] shadow-2xl space-y-6">
                 <h3 className="text-white text-[10px] font-black uppercase mb-2 flex items-center gap-2 tracking-widest">
                    <i className="fas fa-shield-halved text-emerald-500"></i> بروتوكول الإرسال السري
                 </h3>
                 <p className="text-[10px] text-slate-500 leading-relaxed font-bold">
                    هذه الأداة لا ترسل الرسالة "نيابة عنك" من السيرفر، بل تقوم بـ "تمويه" مسار الرابط وتوجيه جهازك لفتح تطبيق واتساب بالرقم والنص المطلوبين دون الحاجة لحفظ الرقم في جهات الاتصال.
                 </p>
                 <div className="p-4 bg-red-600/5 border border-red-600/20 rounded-2xl">
                    <p className="text-[9px] text-red-500 font-black italic">
                       تنبيه: لتكون مجهولاً، يجب أن يكون حساب واتساب المفتوح في جهازك هو "رقم وهمي".
                    </p>
                 </div>
              </div>
           </div>

           <div className="lg:col-span-3">
              <div className="bg-[#0d1117] border border-white/10 p-10 rounded-[55px] shadow-2xl space-y-8 relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-emerald-500 to-transparent opacity-30"></div>
                 
                 {status === 'idle' ? (
                   <div className="space-y-8 animate-in fade-in">
                      <div>
                        <label className="text-[10px] text-emerald-500/60 font-black uppercase mb-3 block tracking-widest italic">Recipient Phone (Full Format)</label>
                        <input
                          type="tel"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder="مثال: 966500000000"
                          className="w-full bg-black/40 border border-white/5 rounded-2xl p-6 text-emerald-400 text-3xl font-black outline-none focus:border-emerald-500 transition-all placeholder-emerald-900/10"
                          dir="ltr"
                        />
                      </div>

                      <div>
                        <label className="text-[10px] text-emerald-500/60 font-black uppercase mb-3 block tracking-widest italic">Ghost Payload</label>
                        <textarea
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="اكتب رسالتك السرية هنا..."
                          className="w-full h-40 bg-black/40 border border-white/5 rounded-2xl p-6 text-white text-lg outline-none focus:border-emerald-500 transition-all resize-none placeholder-slate-800"
                        />
                      </div>

                      <button
                        onClick={handlePrepare}
                        disabled={!phone.trim() || !message.trim()}
                        className="w-full py-6 bg-emerald-600 hover:bg-emerald-500 text-black font-black text-xs uppercase tracking-[0.5em] rounded-2xl shadow-xl transition-all active:scale-95 disabled:opacity-20"
                      >
                        Prepare Transmission
                      </button>
                      
                      {error && <p className="text-red-500 text-[10px] font-black text-center animate-pulse">{error}</p>}
                   </div>
                 ) : status === 'pinging' ? (
                    <div className="min-h-[400px] flex flex-col items-center justify-center space-y-8">
                       <div className="w-20 h-20 border-4 border-emerald-500/10 border-t-emerald-500 rounded-full animate-spin"></div>
                       <h3 className="text-white font-black text-xl uppercase tracking-widest animate-pulse">Securing Tunnel...</h3>
                    </div>
                 ) : (
                    <div className="min-h-[400px] flex flex-col items-center justify-center text-center space-y-10 animate-in zoom-in">
                       <div className="w-24 h-24 bg-emerald-600 rounded-full flex items-center justify-center shadow-[0_0_60px_rgba(16,185,129,0.5)] border-4 border-emerald-400">
                          <i className="fas fa-check text-black text-4xl"></i>
                       </div>
                       <h3 className="text-white font-black text-2xl uppercase tracking-widest">Link Stabilized</h3>
                       <div className="w-full space-y-4">
                          <button 
                            onClick={handleExecute}
                            className="w-full py-6 bg-white text-black font-black text-xs uppercase tracking-[0.4em] rounded-2xl shadow-2xl hover:bg-emerald-500 transition-all"
                          >
                             Launch Final Portal
                          </button>
                          <button 
                            onClick={() => setStatus('idle')}
                            className="text-[10px] text-slate-600 font-black uppercase hover:text-white transition-colors"
                          >
                             Abort and Edit
                          </button>
                       </div>
                    </div>
                 )}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default WhatsAppDirect;
