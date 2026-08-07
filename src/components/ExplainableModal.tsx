import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Calculator, ArrowUpRight, ShieldCheck } from 'lucide-react';

export const ExplainableModal: React.FC = () => {
  const { explainableData, closeExplainableModal } = useApp();

  if (!explainableData) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white  border border-slate-200  rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden">
        {/* Header */}
        <div className="p-5 bg-slate-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-xl">
              <Calculator className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-base text-white">{explainableData.title}</h3>
              <p className="text-xs text-slate-400">Explainable Figure Breakdown</p>
            </div>
          </div>
          <button
            onClick={closeExplainableModal}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div className="p-4 bg-emerald-50  border border-emerald-200  rounded-xl text-center">
            <span className="text-xs font-medium uppercase tracking-wider text-emerald-700 ">
              Total Consolidated Value
            </span>
            <div className="text-3xl font-extrabold text-slate-900  mt-1">
              ₹{explainableData.totalAmount.toLocaleString('en-IN')}
            </div>
          </div>

          {explainableData.description && (
            <p className="text-sm text-slate-600  leading-relaxed bg-slate-50  p-3 rounded-lg border border-slate-100 ">
              {explainableData.description}
            </p>
          )}

          <div>
            <h4 className="text-xs font-bold text-slate-400  uppercase tracking-wider mb-3">
              Source Components & Calculations
            </h4>
            <div className="space-y-2.5 max-h-60 overflow-y-auto pr-1">
              {explainableData.breakdown.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-slate-50  border border-slate-200  rounded-xl flex items-center justify-between"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        item.source === 'online'
                          ? 'bg-blue-100 text-blue-700  '
                          : 'bg-amber-100 text-amber-700  '
                      }`}
                    >
                      {item.source}
                    </span>
                    <span className="text-sm font-medium text-slate-800 ">
                      {item.label}
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-bold text-slate-900 ">
                      ₹{item.amount.toLocaleString('en-IN')}
                    </span>
                    {item.percentage !== undefined && (
                      <div className="text-[11px] text-slate-500 ">
                        {item.percentage}% of total
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-100  flex items-center justify-between text-xs text-slate-500 ">
            <span className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-emerald-500" /> Verified Audit Trail
            </span>
            <span>Tap outside to close</span>
          </div>
        </div>
      </div>
    </div>
  );
};
