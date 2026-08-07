import React from 'react';
import { useApp } from '../context/AppContext';
import { EXPLAINERS_DATA, TermExplainer } from '../utils/explainersData';
import { X, HelpCircle, BookOpen, Lightbulb } from 'lucide-react';

export const WhatIsThisModal: React.FC = () => {
  const { whatIsThisKey, closeWhatIsThisModal } = useApp();

  if (!whatIsThisKey) return null;

  const explainer: TermExplainer = EXPLAINERS_DATA[whatIsThisKey] || {
    id: 'default',
    title: 'Financial Concept',
    shortSummary: 'Plain language explanation',
    simpleExplanation: 'This term represents a standard financial or tax calculation used in FinPulse.',
    example: 'For example, tracking this helps keep your overall budget balanced.',
    maxLimitText: undefined,
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in duration-200">
      <div className="bg-white  border border-slate-200  rounded-2xl shadow-2xl max-w-lg w-full overflow-hidden">
        {/* Header */}
        <div className="p-5 bg-gradient-to-r from-blue-600 to-indigo-700 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/20 text-white rounded-xl backdrop-blur-xs">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-semibold text-base text-white">{explainer.title}</h3>
              <p className="text-xs text-blue-100">Youth-First Plain-Language Guide</p>
            </div>
          </div>
          <button
            onClick={closeWhatIsThisModal}
            className="p-1.5 rounded-lg text-white/80 hover:text-white hover:bg-white/10 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          <div className="p-3.5 bg-blue-50  border border-blue-200  rounded-xl">
            <p className="text-xs font-semibold text-blue-800 ">
              💡 TL;DR Summary: {explainer.shortSummary}
            </p>
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-bold text-slate-400  uppercase tracking-wider">
              Simple Explanation
            </h4>
            <p className="text-sm text-slate-700  leading-relaxed whitespace-pre-line">
              {explainer.simpleExplanation}
            </p>
          </div>

          {explainer.example && (
            <div className="p-4 bg-emerald-50  border border-emerald-200  rounded-xl space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-800 ">
                <Lightbulb className="w-4 h-4 text-emerald-600 " />
                Real Life Example
              </div>
              <p className="text-xs text-emerald-900  leading-normal">
                {explainer.example}
              </p>
            </div>
          )}

          {explainer.maxLimitText && (
            <div className="text-xs text-slate-500  font-medium pt-1">
              📌 <span className="font-semibold text-slate-700 ">Limit:</span> {explainer.maxLimitText}
            </div>
          )}

          <div className="pt-3 border-t border-slate-100  text-center">
            <button
              onClick={closeWhatIsThisModal}
              className="w-full py-2.5 bg-slate-900 hover:bg-slate-800  :bg-slate-700 text-white rounded-xl text-sm font-semibold transition"
            >
              Got it, thanks!
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
