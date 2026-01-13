
import React, { useState, useEffect } from 'react';
import { UserProfile, QuizStep, KetoResponse } from './types';
import { MEDICAL_CONTRAINDICATIONS, ACTIVITY_LEVELS, GOALS, DIETARY_RESTRICTIONS } from './constants';
import { MedicalConsentModal } from './components/MedicalConsentModal';
import { MenuDisplay } from './components/MenuDisplay';
import { generateKetoMenu } from './services/geminiService';

const INITIAL_PROFILE: UserProfile = {
  age: '',
  gender: 'female',
  weight: '',
  height: '',
  activityLevel: 'sedentary',
  goal: 'weight-loss',
  dietaryRestrictions: [],
  dislikedFoods: '',
  mealFrequency: '3',
  hasMedicalConditions: false,
  medicalConditions: []
};

const App: React.FC = () => {
  const [step, setStep] = useState<QuizStep>(QuizStep.INTRO);
  const [profile, setProfile] = useState<UserProfile>(INITIAL_PROFILE);
  const [showMedicalConsent, setShowMedicalConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [menuData, setMenuData] = useState<KetoResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const updateProfile = (updates: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (step === QuizStep.MEDICAL && profile.medicalConditions.length > 0) {
      setShowMedicalConsent(true);
      return;
    }
    setStep(prev => prev + 1);
  };

  const prevStep = () => setStep(prev => prev - 1);

  const startGeneration = async () => {
    setLoading(true);
    setStep(QuizStep.GENERATING);
    try {
      const data = await generateKetoMenu(profile);
      setMenuData(data);
      setStep(QuizStep.RESULT);
    } catch (err) {
      console.error(err);
      setError("Houve um erro ao gerar o cardápio. Verifique sua conexão ou tente novamente.");
      setStep(QuizStep.PREFERENCES);
    } finally {
      setLoading(false);
    }
  };

  const resetAll = () => {
    setProfile(INITIAL_PROFILE);
    setStep(QuizStep.INTRO);
    setMenuData(null);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center">
      {/* Navbar / Header */}
      <header className="w-full bg-white border-b border-slate-200 py-4 px-6 mb-8 flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white text-xl font-bold">K</div>
          <span className="text-xl font-black text-slate-800 tracking-tight">KetoMaster<span className="text-emerald-600">14</span></span>
        </div>
        {step > QuizStep.INTRO && step < QuizStep.RESULT && (
          <div className="hidden md:flex flex-col items-end">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Progresso</span>
            <div className="w-48 h-2 bg-slate-100 rounded-full overflow-hidden">
              <div 
                className="h-full bg-emerald-500 transition-all duration-500" 
                style={{ width: `${(step / 6) * 100}%` }}
              />
            </div>
          </div>
        )}
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl px-4 flex-1 pb-12">
        
        {step === QuizStep.INTRO && (
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-slate-100 text-center animate-in fade-in zoom-in duration-500">
            <div className="mb-6 inline-block bg-emerald-50 p-4 rounded-3xl">
              <span className="text-5xl">🥑</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 leading-tight">
              Seu Plano Cetogênico de <span className="text-emerald-600">14 Dias</span> sob medida.
            </h1>
            <p className="text-slate-600 text-lg mb-10 max-w-2xl mx-auto leading-relaxed">
              Responda a algumas perguntas rápidas e usaremos IA para criar um cardápio cetogênico completo, levando em conta seus objetivos, restrições e preferências.
            </p>
            <button 
              onClick={nextStep}
              className="px-10 py-5 bg-emerald-600 text-white font-bold text-xl rounded-2xl hover:bg-emerald-700 transition-all shadow-xl hover:shadow-emerald-200 active:scale-95"
            >
              Começar Meu Quiz 🚀
            </button>
          </div>
        )}

        {step === QuizStep.MEDICAL && (
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 animate-in slide-in-from-right-8 duration-300">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <span className="mr-3 text-2xl">🏥</span> Saúde & Histórico
            </h2>
            <p className="text-slate-600 mb-6">A dieta cetogênica é poderosa, mas requer cuidado. Você possui alguma das condições abaixo?</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mb-8">
              {MEDICAL_CONTRAINDICATIONS.map((condition) => (
                <button
                  key={condition}
                  onClick={() => {
                    const exists = profile.medicalConditions.includes(condition);
                    updateProfile({
                      medicalConditions: exists 
                        ? profile.medicalConditions.filter(c => c !== condition)
                        : [...profile.medicalConditions, condition]
                    });
                  }}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    profile.medicalConditions.includes(condition)
                      ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/20'
                      : 'border-slate-200 hover:border-emerald-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-5 h-5 rounded-md mr-3 border flex items-center justify-center transition-colors ${
                       profile.medicalConditions.includes(condition) ? 'bg-emerald-600 border-emerald-600' : 'border-slate-300 bg-white'
                    }`}>
                      {profile.medicalConditions.includes(condition) && <span className="text-white text-[10px]">✓</span>}
                    </div>
                    <span className={`text-sm font-semibold ${profile.medicalConditions.includes(condition) ? 'text-emerald-700' : 'text-slate-600'}`}>
                      {condition}
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <div className="flex justify-between">
              <button onClick={prevStep} className="px-6 py-3 font-bold text-slate-500 hover:text-slate-800">Voltar</button>
              <button onClick={nextStep} className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-200">Próximo</button>
            </div>
          </div>
        )}

        {step === QuizStep.PROFILE && (
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 animate-in slide-in-from-right-8 duration-300">
            <h2 className="text-2xl font-bold mb-6 flex items-center">
              <span className="mr-3 text-2xl">👤</span> Perfil Físico
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Gênero Biológico</label>
                <div className="grid grid-cols-2 gap-2">
                  <button 
                    onClick={() => updateProfile({ gender: 'female' })}
                    className={`py-3 rounded-xl border font-bold transition-all ${profile.gender === 'female' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-500 border-slate-200'}`}
                  >Feminino</button>
                  <button 
                    onClick={() => updateProfile({ gender: 'male' })}
                    className={`py-3 rounded-xl border font-bold transition-all ${profile.gender === 'male' ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-slate-50 text-slate-500 border-slate-200'}`}
                  >Masculino</button>
                </div>
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Idade</label>
                <input 
                  type="number" 
                  value={profile.age} 
                  onChange={(e) => updateProfile({ age: e.target.value })}
                  placeholder="Ex: 30"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Peso (kg)</label>
                <input 
                  type="number" 
                  value={profile.weight} 
                  onChange={(e) => updateProfile({ weight: e.target.value })}
                  placeholder="Ex: 85"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Altura (cm)</label>
                <input 
                  type="number" 
                  value={profile.height} 
                  onChange={(e) => updateProfile({ height: e.target.value })}
                  placeholder="Ex: 175"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                />
              </div>
            </div>
            
            <label className="block text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">Nível de Atividade</label>
            <div className="grid grid-cols-1 gap-3 mb-8">
              {ACTIVITY_LEVELS.map((level) => (
                <button
                  key={level.value}
                  onClick={() => updateProfile({ activityLevel: level.value as any })}
                  className={`p-4 rounded-xl border text-left transition-all flex items-center justify-between ${
                    profile.activityLevel === level.value 
                      ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/10' 
                      : 'bg-white border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div>
                    <span className="block font-bold text-slate-800">{level.label}</span>
                    <span className="text-xs text-slate-500">{level.desc}</span>
                  </div>
                  <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${profile.activityLevel === level.value ? 'border-emerald-600' : 'border-slate-300'}`}>
                    {profile.activityLevel === level.value && <div className="w-3 h-3 bg-emerald-600 rounded-full" />}
                  </div>
                </button>
              ))}
            </div>

            <div className="flex justify-between">
              <button onClick={prevStep} className="px-6 py-3 font-bold text-slate-500 hover:text-slate-800">Voltar</button>
              <button 
                disabled={!profile.age || !profile.weight || !profile.height}
                onClick={nextStep} 
                className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-lg disabled:bg-slate-200 disabled:text-slate-400"
              >Próximo</button>
            </div>
          </div>
        )}

        {step === QuizStep.GOALS && (
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 animate-in slide-in-from-right-8 duration-300">
             <h2 className="text-2xl font-bold mb-6 flex items-center">
              <span className="mr-3 text-2xl">🎯</span> Qual o seu Objetivo?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              {GOALS.map((g) => (
                <button
                  key={g.value}
                  onClick={() => updateProfile({ goal: g.value as any })}
                  className={`p-8 rounded-3xl border text-center transition-all ${
                    profile.goal === g.value 
                      ? 'bg-emerald-50 border-emerald-500 shadow-inner' 
                      : 'bg-slate-50 border-slate-200 hover:border-emerald-200'
                  }`}
                >
                  <span className="text-4xl block mb-4">{g.icon}</span>
                  <span className={`text-lg font-bold ${profile.goal === g.value ? 'text-emerald-700' : 'text-slate-700'}`}>{g.label}</span>
                </button>
              ))}
            </div>

            <div className="mb-8">
              <label className="block text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">Frequência de Refeições</label>
              <div className="flex space-x-4">
                {['3', '4', '5'].map(num => (
                  <button
                    key={num}
                    onClick={() => updateProfile({ mealFrequency: num as any })}
                    className={`flex-1 py-4 rounded-xl border font-bold transition-all ${
                      profile.mealFrequency === num 
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-lg' 
                        : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {num} Refeições
                  </button>
                ))}
              </div>
              <p className="text-xs text-slate-400 mt-2 text-center italic">Isso ajudará a dividir as calorias ao longo do dia.</p>
            </div>

            <div className="flex justify-between">
              <button onClick={prevStep} className="px-6 py-3 font-bold text-slate-500 hover:text-slate-800">Voltar</button>
              <button onClick={nextStep} className="px-8 py-3 bg-emerald-600 text-white font-bold rounded-xl shadow-lg">Próximo</button>
            </div>
          </div>
        )}

        {step === QuizStep.PREFERENCES && (
          <div className="bg-white rounded-3xl p-8 shadow-xl border border-slate-100 animate-in slide-in-from-right-8 duration-300">
             <h2 className="text-2xl font-bold mb-6 flex items-center">
              <span className="mr-3 text-2xl">🍽️</span> Preferências & Restrições
            </h2>
            
            <label className="block text-sm font-bold text-slate-700 mb-4 uppercase tracking-wide">Restrições Alimentares</label>
            <div className="flex flex-wrap gap-2 mb-8">
              {DIETARY_RESTRICTIONS.map((res) => (
                <button
                  key={res}
                  onClick={() => {
                    const exists = profile.dietaryRestrictions.includes(res);
                    updateProfile({
                      dietaryRestrictions: exists 
                        ? profile.dietaryRestrictions.filter(r => r !== res)
                        : [...profile.dietaryRestrictions, res]
                    });
                  }}
                  className={`px-4 py-2 rounded-full border text-sm font-semibold transition-all ${
                    profile.dietaryRestrictions.includes(res)
                      ? 'bg-emerald-600 text-white border-emerald-600'
                      : 'bg-slate-50 text-slate-600 border-slate-200 hover:border-emerald-300'
                  }`}
                >
                  {res}
                </button>
              ))}
            </div>

            <div className="mb-8">
              <label className="block text-sm font-bold text-slate-700 mb-2 uppercase tracking-wide">Algo que você NÃO come de jeito nenhum?</label>
              <textarea 
                value={profile.dislikedFoods}
                onChange={(e) => updateProfile({ dislikedFoods: e.target.value })}
                placeholder="Ex: Coentro, Berinjela, Peixe de rio..."
                className="w-full h-32 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none resize-none placeholder:text-slate-300"
              />
              <p className="text-xs text-slate-400 mt-2">Nossa IA evitará esses ingredientes no seu cardápio.</p>
            </div>

            <div className="flex justify-between">
              <button onClick={prevStep} className="px-6 py-3 font-bold text-slate-500 hover:text-slate-800">Voltar</button>
              <button 
                onClick={startGeneration} 
                className="px-10 py-4 bg-emerald-600 text-white font-black text-lg rounded-2xl shadow-xl shadow-emerald-100 hover:scale-105 active:scale-95 transition-all"
              >
                Gerar Meu Cardápio ✨
              </button>
            </div>
          </div>
        )}

        {step === QuizStep.GENERATING && (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse text-center">
            <div className="w-24 h-24 border-8 border-emerald-100 border-t-emerald-600 rounded-full animate-spin mb-8" />
            <h2 className="text-3xl font-black text-slate-800 mb-4">Cozinhando seu plano...</h2>
            <p className="text-slate-500 max-w-md mx-auto leading-relaxed">
              Nossa IA está analisando seu perfil biológico, metas e restrições para criar a estratégia cetogênica perfeita de 14 dias. Quase lá!
            </p>
          </div>
        )}

        {step === QuizStep.RESULT && menuData && (
          <MenuDisplay data={menuData} onReset={resetAll} />
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 p-6 rounded-2xl text-center mt-8">
            <p className="text-red-700 font-bold mb-4">{error}</p>
            <button 
              onClick={() => setStep(QuizStep.PREFERENCES)}
              className="px-6 py-2 bg-red-600 text-white rounded-xl font-bold"
            >
              Tentar Novamente
            </button>
          </div>
        )}
      </main>

      {showMedicalConsent && (
        <MedicalConsentModal 
          onConfirm={() => {
            setShowMedicalConsent(false);
            setStep(QuizStep.PROFILE);
          }}
          onCancel={() => setShowMedicalConsent(false)}
        />
      )}

      {/* Footer Info */}
      <footer className="w-full py-8 text-center text-slate-400 text-xs border-t border-slate-100">
        <p>© 2026 KetoMaster 14. Este plano é gerado por IA para fins informativos. Sempre consulte um nutricionista ou médico antes de dietas restritivas.</p>
      </footer>
    </div>
  );
};

export default App;
