
import React, { useState } from 'react';

const LOCAL_ACADEMY: Record<string, any> = {
  'قواعد النحو': {
    title: 'كنز القواعد العربية',
    explanation: 'اللغة العربية تعتمد على الإعراب. المرفوعات (المبتدأ، الخبر، الفاعل) والمنصوبات (المفاعيل) والمجرورات. هذا النظام يضمن دقة المعنى حتى لو تغير ترتيب الكلمات.',
    examples: ['شربَ الولدُ اللبنَ', 'الجوُّ جميلٌ في مدينة القاهرة']
  },
  'المفردات الشائعة': {
    title: 'القاموس اليومي الذكي',
    explanation: 'توسيع حصيلتك اللغوية هو مفتاح التواصل. الكلمات العربية تمتاز بجذورها الثلاثية التي يتفرع منها مئات المعاني.',
    examples: ['استيعاب: فهم كامل', 'مبادرة: البدء بالفعل', 'ابتكار: خلق شيء جديد']
  },
  'البلاغة': {
    title: 'فنون البيان والبديع',
    explanation: 'البلاغة هي مطابقة الكلام لمقتضى الحال. تشمل التشبيه، الاستعارة، والكناية. هي ما يجعل النص العربي نابضاً بالحياة والخيال.',
    examples: ['العلم نور (تشبيه بليغ)', 'ضحكت الأرض بمطرها (استعارة مكنية)']
  },
  'الخط العربي': {
    title: 'هندسة الحروف الروحية',
    explanation: 'الخط العربي ليس مجرد كتابة، بل هو فن بصري. أشهر الأنواع: النسخ (للكتب)، الرقعة (للكتابة السريعة)، والثلث (للزينة والعمارة).',
    examples: ['خط النسخ: واضح وسهل القراءة', 'خط الرقعة: عملي وسريع']
  }
};

const LanguageLearn: React.FC = () => {
  const [topic, setTopic] = useState('قواعد النحو');
  const [content, setContent] = useState<any>(LOCAL_ACADEMY['قواعد النحو']);

  const topics = [
    { name: 'قواعد النحو', icon: 'fa-spell-check' },
    { name: 'المفردات الشائعة', icon: 'fa-list-ol' },
    { name: 'البلاغة', icon: 'fa-feather-pointed' },
    { name: 'الخط العربي', icon: 'fa-pen-nib' }
  ];

  return (
    <div className="h-full bg-slate-900 p-6 overflow-y-auto custom-scrollbar">
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          {topics.map((t) => (
            <button
              key={t.name}
              onClick={() => { setTopic(t.name); setContent(LOCAL_ACADEMY[t.name]); }}
              className={`p-4 rounded-2xl border transition-all flex flex-col items-center gap-2 ${
                topic === t.name ? 'bg-blue-600 border-blue-500 text-white' : 'bg-slate-800 border-slate-700 text-slate-400'
              }`}
            >
              <i className={`fas ${t.icon} text-xl`}></i>
              <span className="text-xs font-bold">{t.name}</span>
            </button>
          ))}
        </div>

        <div className="bg-slate-800 rounded-3xl p-8 border border-slate-700 shadow-xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/5 rounded-full -mr-16 -mt-16 blur-3xl"></div>
          <h2 className="text-3xl font-bold text-blue-400 mb-6 flex items-center gap-3">
             <i className="fas fa-graduation-cap text-blue-500"></i>
             {content.title}
          </h2>
          <p className="text-slate-300 leading-relaxed text-lg mb-8 border-r-2 border-slate-700 pr-6">
            {content.explanation}
          </p>
          <div className="space-y-4">
            <h4 className="text-white font-bold text-sm uppercase tracking-widest opacity-50">تطبيقات عملية</h4>
            {content.examples.map((ex: string, i: number) => (
              <div key={i} className="bg-slate-900/80 p-5 rounded-2xl border border-slate-700/50 text-blue-100 flex items-center gap-4 hover:border-blue-500/30 transition-colors">
                <span className="w-8 h-8 rounded-full bg-blue-900/30 flex items-center justify-center text-xs text-blue-400 font-mono">{i+1}</span>
                {ex}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default LanguageLearn;
