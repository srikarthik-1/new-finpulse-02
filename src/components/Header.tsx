import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SourceType } from '../types';
import { LinkAccountModal } from './LinkAccountModal';
import {
  Menu,
  Bell,
  Search,
  Plus,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  X,
  CreditCard,
  Wallet,
  Globe,
} from 'lucide-react';

interface HeaderProps {
  onOpenMobileNav: () => void;
  onNavigateTab: (tab: any) => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenMobileNav, onNavigateTab }) => {
  const {
    sourceView,
    setSourceView,
    alerts,
    markAlertRead,
    clearAllAlerts,
    profile,
    openExplainableModal,
  } = useApp();

  const [isAlertsOpen, setIsAlertsOpen] = useState(false);
  const [isLinkModalOpen, setIsLinkModalOpen] = useState(false);
  const unreadAlertsCount = alerts.filter((a) => !a.read).length;

  return (
    <>
    <header className="sticky top-0 z-30 bg-white border-b border-slate-200 px-4 lg:px-8 py-3 flex items-center justify-between gap-4">
      {/* Left section: Mobile menu + Source Switcher */}
      <div className="flex items-center gap-3">
        <button
          onClick={onOpenMobileNav}
          className="p-2 rounded-xl text-slate-600  hover:bg-slate-100 :bg-slate-800 lg:hidden"
        >
          <Menu className="w-6 h-6" />
        </button>

        {/* Source Toggle */}
        <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200">
          {(['online', 'offline', 'combined'] as SourceType[]).map((src) => {
            const isActive = sourceView === src;
            return ( <button
                key={src}
                onClick={() => setSourceView(src)}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all duration-150 flex items-center gap-1.5 ${
                  isActive
                    ? 'bg-white text-indigo-700 shadow-2xs font-bold'
                    : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {src === 'online' && <CreditCard className="w-3.5 h-3.5 text-indigo-600" />}
                {src === 'offline' && <Wallet className="w-3.5 h-3.5 text-amber-500" />}
                {src === 'combined' && <Globe className="w-3.5 h-3.5 text-emerald-500" />}
                <span>{src}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Section: Score badge + Quick Actions + Notifications + Avatar */}
      <div className="flex items-center gap-2.5 sm:gap-3">
        {/* Health Score Clickable Badge */}
        <button
          onClick={() =>
            openExplainableModal({
              title: 'Financial Health Score Calculation',
              totalAmount: profile.financialScore,
              description: profile.scoreReason,
              breakdown: [
                { label: 'Budget Adherence Pillar (35%)', amount: profile.scoreBreakdown.budgetAdherence, source: 'online' },
                { label: 'Savings Rate Pillar (25%)', amount: profile.scoreBreakdown.savingsRate, source: 'online' },
                { label: 'Tax Optimization Pillar (20%)', amount: profile.scoreBreakdown.taxOptimization, source: 'online' },
                { label: 'Offline Cash Ratio Pillar (20%)', amount: profile.scoreBreakdown.cashTrackingRatio, source: 'offline' },
              ],
            })
          }
          className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-indigo-50/70 border border-indigo-200/80 rounded-xl hover:bg-indigo-100/70 transition"
        >
          <ShieldCheck className="w-4 h-4 text-indigo-600" />
          <div className="text-left">
            <div className="text-[10px] uppercase font-bold text-indigo-700">
              Score: {profile.financialScore}/100
            </div>
            <div className="text-[10px] text-slate-500 truncate max-w-[120px]">
              Tap to see breakdown
            </div>
          </div>
        </button>

                {/* Link Account Button */}
        <button
          onClick={() => setIsLinkModalOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl shadow-xs transition"
        >
          <Globe className="w-4 h-4 text-indigo-600" />
          <span className="hidden sm:inline">Link Account</span>
        </button>

        {/* Quick Add Button */}
        <button
          onClick={() => onNavigateTab('manual-entry')}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold rounded-xl shadow-xs transition"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          <span className="hidden sm:inline">Manual Entry</span>
        </button>

        {/* Alerts Popover */}
        <div className="relative">
          <button
            onClick={() => setIsAlertsOpen(!isAlertsOpen)}
            className="p-2 rounded-xl text-slate-600 hover:bg-slate-100 transition relative"
          >
            <Bell className="w-5 h-5 text-slate-500" />
            {unreadAlertsCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center ring-2 ring-white">
                {unreadAlertsCount}
              </span>
            )}
          </button>

          {isAlertsOpen && (
            <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white border border-slate-200 rounded-2xl shadow-2xl overflow-hidden z-50 animate-in fade-in slide-in-from-top-2 duration-150">
              <div className="p-3.5 bg-slate-900 text-white flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bell className="w-4 h-4 text-indigo-400" />
                  <span className="text-xs font-bold">System Alerts & Notifications</span>
                </div>
                {alerts.length > 0 && (
                  <button
                    onClick={clearAllAlerts}
                    className="text-[11px] text-slate-400 hover:text-white underline"
                  >
                    Clear All
                  </button>
                )}
              </div>

              <div className="max-h-80 overflow-y-auto divide-y divide-slate-100">
                {alerts.length === 0 ? (
                  <div className="p-6 text-center text-xs text-slate-400">
                    No active notifications.
                  </div>
                ) : (
                  alerts.map((alert) => (
                    <div
                      key={alert.id}
                      onClick={() => markAlertRead(alert.id)}
                      className={`p-3.5 flex items-start gap-3 cursor-pointer hover:bg-slate-50 transition ${
                        !alert.read ? 'bg-indigo-50/40' : ''
                      }`}
                    >
                      {alert.severity === 'danger' && (
                        <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                      )}
                      {alert.severity === 'warning' && (
                        <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      )}
                      {alert.severity === 'info' && (
                        <CheckCircle2 className="w-5 h-5 text-indigo-500 shrink-0 mt-0.5" />
                      )}

                      <div className="flex-1 space-y-0.5">
                        <div className="flex items-center justify-between">
                          <h5 className="text-xs font-bold text-slate-900">
                            {alert.title}
                          </h5>
                          <span className="text-[10px] text-slate-400">{alert.date}</span>
                        </div>
                        <p className="text-xs text-slate-600 leading-snug">
                          {alert.message}
                        </p>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Avatar badge matching Sleek Interface design */}
        <div className="h-8 w-8 rounded-full bg-indigo-100 border border-indigo-200 flex items-center justify-center text-indigo-700 font-bold text-xs shrink-0 shadow-2xs">
          {profile.name
            ? profile.name
                .split(' ')
                .map((n) => n[0])
                .join('')
                .substring(0, 2)
                .toUpperCase()
            : 'FP'}
        </div>
      </div>
    </header>
      <LinkAccountModal isOpen={isLinkModalOpen} onClose={() => setIsLinkModalOpen(false)} />
    </>
  );
};
