
import React, { useState } from 'react';
import { RECIPE_DATABASE } from '../utils/local-ai-engine';

const RecipeBook: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('الكل');
  const [selectedRecipe, setSelectedRecipe] = useState<any>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const categories = ['الكل', 'أطباق رئيسية', 'حلويات', 'معجنات'];
  
  const filteredRecipes = RECIPE_DATABASE.filter(r => 
    (selectedCategory === 'الكل' || r.category === selectedCategory) &&
    (r.name.includes(searchTerm))
  );

  return (
    <div className="h-full bg-slate-900 overflow-hidden flex flex-col md:flex-row">
      {/* القائمة الجانبية للوصفات */}
      <div className="w-full md:w-80 bg-slate-800/50 border-l border-slate-700 flex flex-col">
        <div className="p-4 border-b border-slate-700">
          <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
            <i className="fas fa-utensils text-orange-500"></i>
            مطبخ الهناء
          </h2>
          <div className="relative mb-4">
            <input 
              type="text" 
              placeholder="ابحث عن وصفة..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-2 text-sm text-white outline-none focus:border-orange-500 transition-all"
            />
            <i className="fas fa-search absolute left-3 top-2.5 text-slate-500 text-xs"></i>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                  selectedCategory === cat ? 'bg-orange-600 text-white shadow-lg' : 'bg-slate-700 text-slate-400 hover:bg-slate-600'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 custom-scrollbar">
          {filteredRecipes.map(recipe => (
            <button
              key={recipe.id}
              onClick={() => setSelectedRecipe(recipe)}
              className={`w-full text-right p-4 rounded-2xl border transition-all flex flex-col gap-1 ${
                selectedRecipe?.id === recipe.id 
                  ? 'bg-orange-600/10 border-orange-500 text-white' 
                  : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="font-bold">{recipe.name}</span>
                <span className="text-[10px] bg-slate-900/50 px-2 py-0.5 rounded text-orange-400">{recipe.difficulty}</span>
              </div>
              <span className="text-[11px] text-slate-500 italic">{recipe.time}</span>
            </button>
          ))}
        </div>
      </div>

      {/* عرض تفاصيل الوصفة */}
      <div className="flex-1 overflow-y-auto p-8 custom-scrollbar bg-slate-900 relative">
        {selectedRecipe ? (
          <div className="max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center justify-between mb-8">
               <div>
                  <h1 className="text-4xl font-bold text-white mb-2">{selectedRecipe.name}</h1>
                  <span className="px-3 py-1 bg-orange-600/20 text-orange-400 rounded-full text-xs font-bold border border-orange-500/20">
                    {selectedRecipe.category}
                  </span>
               </div>
               <div className="text-left">
                  <div className="text-slate-500 text-xs mb-1">وقت التحضير</div>
                  <div className="text-xl font-bold text-white flex items-center gap-2">
                    <i className="far fa-clock text-orange-500"></i>
                    {selectedRecipe.time}
                  </div>
               </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
               <div>
                  <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-700 pb-2">المقادير</h3>
                  <ul className="space-y-3">
                    {selectedRecipe.ingredients.map((ing: string, i: number) => (
                      <li key={i} className="flex items-center gap-3 text-slate-300 bg-slate-800/40 p-3 rounded-xl border border-slate-800">
                        <span className="w-2 h-2 bg-orange-500 rounded-full"></span>
                        {ing}
                      </li>
                    ))}
                  </ul>
               </div>
               <div>
                  <h3 className="text-lg font-bold text-white mb-4 border-b border-slate-700 pb-2">خطوات التحضير</h3>
                  <div className="space-y-6">
                    {selectedRecipe.steps.map((step: string, i: number) => (
                      <div key={i} className="flex gap-4">
                        <span className="flex-shrink-0 w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center font-bold text-white shadow-lg">
                          {i + 1}
                        </span>
                        <p className="text-slate-300 leading-relaxed pt-1">{step}</p>
                      </div>
                    ))}
                  </div>
               </div>
            </div>

            <div className="bg-blue-900/20 border border-blue-900/30 p-6 rounded-3xl flex items-center gap-4">
              <i className="fas fa-lightbulb text-amber-500 text-2xl"></i>
              <p className="text-sm text-slate-400">
                <b>نصيحة أوفلاين:</b> يمكنك حفظ هذه الوصفة في عقلك أو كتابتها، فالتطبيق متاح لك دائماً حتى لو كنت في مخيم بعيد عن الشبكة!
              </p>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-600">
             <i className="fas fa-pizza-slice text-8xl mb-6 opacity-10"></i>
             <h2 className="text-2xl font-bold opacity-30">اختر وصفة من القائمة لتبدأ الإبداع</h2>
             <p className="text-sm opacity-20">عشرات الوصفات بانتظارك بدون إنترنت</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeBook;
