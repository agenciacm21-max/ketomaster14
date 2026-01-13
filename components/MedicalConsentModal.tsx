
import React, { useState } from 'react';

interface Props {
  onConfirm: () => void;
  onCancel: () => void;
}

export const MedicalConsentModal: React.FC<Props> = ({ onConfirm, onCancel }) => {
  const [consented, setConsented] = useState(false);

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full p-8 animate-in fade-in zoom-in duration-200">
        <div className="text-amber-500 mb-4">
          <svg className="w-12 h-12 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-2xl font-bold text-center mb-4">Atenção Médica Necessária</h2>
        <p className="text-slate-600 mb-6 text-center leading-relaxed">
          Você indicou possuir condições médicas que exigem supervisão profissional para a realização da dieta cetogênica. Esta dieta altera significativamente o metabolismo e pode interferir em tratamentos existentes.
        </p>
        
        <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 mb-6">
          <label className="flex items-start space-x-3 cursor-pointer">
            <input 
              type="checkbox" 
              checked={consented} 
              onChange={(e) => setConsented(e.target.checked)}
              className="mt-1 w-5 h-5 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500" 
            />
            <span className="text-sm text-slate-700 font-medium">
              Eu declaro que já consultei um médico, recebi autorização profissional e estou ciente dos riscos e benefícios ao iniciar este plano alimentar.
            </span>
          </label>
        </div>

        <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-3">
          <button
            onClick={onCancel}
            className="flex-1 px-6 py-3 border border-slate-300 text-slate-700 font-semibold rounded-xl hover:bg-slate-50 transition-colors"
          >
            Voltar
          </button>
          <button
            disabled={!consented}
            onClick={onConfirm}
            className={`flex-1 px-6 py-3 font-semibold rounded-xl transition-all shadow-lg ${
              consented 
                ? 'bg-emerald-600 text-white hover:bg-emerald-700' 
                : 'bg-slate-300 text-slate-500 cursor-not-allowed'
            }`}
          >
            Prosseguir
          </button>
        </div>
      </div>
    </div>
  );
};
