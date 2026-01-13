
import React, { useState } from 'react';
import { KetoResponse, DailyMenu } from '../types';

interface Props {
  data: KetoResponse;
  onReset: () => void;
}

export const MenuDisplay: React.FC<Props> = ({ data, onReset }) => {
  const [selectedDay, setSelectedDay] = useState(1);
  const [view, setView] = useState<'menu' | 'shopping' | 'tips'>('menu');

  const currentDayMenu = data.menu.find(m => m.day === selectedDay);

  return (
    <div className="max-w-6xl mx-auto w-full px-4 py-8">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        {/* Header Tabs */}
        <div className="flex bg-slate-50 border-b border-slate-200">
          <button 
            onClick={() => setView('menu')}
            className={`flex-1 py-4 font-semibold text-sm transition-all ${view === 'menu' ? 'text-emerald-600 border-b-2 border-emerald-600 bg-white' : 'text-slate-500 hover:text-slate-700'}`}
          >
            📅 Plano 14 Dias
          </button>
          <button 
            onClick={() => setView('shopping')}
            className={`flex-1 py-4 font-semibold text-sm transition-all ${view === 'shopping' ? 'text-emerald-600 border-b-2 border-emerald-600 bg-white' : 'text-slate-500 hover:text-slate-700'}`}
          >
            🛒 Lista de Compras
          </button>
          <button 
            onClick={() => setView('tips')}
            className={`flex-1 py-4 font-semibold text-sm transition-all ${view === 'tips' ? 'text-emerald-600 border-b-2 border-emerald-600 bg-white' : 'text-slate-500 hover:text-slate-700'}`}
          >
            💡 Dicas
          </button>
        </div>

        <div className="p-6 md:p-8">
          {view === 'menu' && (
            <div className="space-y-8">
              {/* Day Selector */}
              <div className="flex overflow-x-auto pb-4 gap-2 custom-scrollbar">
                {Array.from({ length: 14 }).map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedDay(i + 1)}
                    className={`min-w-[60px] h-[60px] rounded-2xl flex flex-col items-center justify-center transition-all ${
                      selectedDay === i + 1 
                        ? 'bg-emerald-600 text-white shadow-lg scale-105' 
                        : 'bg-slate-100 text-slate-500 hover:bg-slate-200'
                    }`}
                  >
                    <span className="text-[10px] uppercase font-bold">Dia</span>
                    <span className="text-lg font-bold">{i + 1}</span>
                  </button>
                ))}
              </div>

              {/* Day Content */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                {currentDayMenu?.meals.map((meal, idx) => (
                  <div key={idx} className="bg-slate-50 rounded-2xl p-6 border border-slate-200 hover:shadow-md transition-shadow">
                    <div className="flex justify-between items-start mb-4">
                      <span className="bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-1 rounded-lg uppercase">
                        {meal.type}
                      </span>
                      <span className="text-slate-400 font-medium text-sm">{meal.calories} kcal</span>
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-slate-800">{meal.name}</h3>
                    <p className="text-slate-600 text-sm mb-6 leading-relaxed">{meal.description}</p>
                    
                    <div className="grid grid-cols-3 gap-2 bg-white rounded-xl p-3 border border-slate-100">
                      <div className="text-center">
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Prot</p>
                        <p className="text-sm font-bold text-slate-700">{meal.macros.protein}g</p>
                      </div>
                      <div className="text-center border-x border-slate-100">
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Gord</p>
                        <p className="text-sm font-bold text-slate-700">{meal.macros.fat}g</p>
                      </div>
                      <div className="text-center">
                        <p className="text-[10px] text-slate-400 font-bold uppercase">Carbs</p>
                        <p className="text-sm font-bold text-emerald-600">{meal.macros.carbs}g</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === 'shopping' && (
            <div className="animate-in fade-in duration-300">
              <h2 className="text-2xl font-bold mb-6 text-slate-800">Sua Lista de Compras Keto</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {data.shoppingList.map((item, idx) => (
                  <div key={idx} className="flex items-center space-x-3 p-4 bg-slate-50 rounded-xl border border-slate-100">
                    <div className="w-5 h-5 rounded border border-emerald-300 flex-shrink-0" />
                    <span className="text-slate-700">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {view === 'tips' && (
            <div className="animate-in fade-in duration-300 space-y-6">
              <h2 className="text-2xl font-bold text-slate-800">Dicas para o Sucesso na Keto</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {data.recommendations.map((rec, idx) => (
                  <div key={idx} className="bg-emerald-50 rounded-2xl p-6 border border-emerald-100">
                    <div className="flex items-center space-x-3 mb-3">
                      <div className="w-8 h-8 bg-emerald-600 rounded-full flex items-center justify-center text-white font-bold">
                        {idx + 1}
                      </div>
                      <h4 className="font-bold text-emerald-900">Importante</h4>
                    </div>
                    <p className="text-emerald-800/80 leading-relaxed text-sm">{rec}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="bg-slate-50 p-6 flex justify-center border-t border-slate-200">
          <button
            onClick={onReset}
            className="px-8 py-3 bg-slate-800 text-white font-bold rounded-xl hover:bg-slate-900 transition-colors shadow-lg"
          >
            Refazer Plano
          </button>
        </div>
      </div>
    </div>
  );
};
