import React from 'react';
import { Calendar,
  LayoutDashboard,
  BarChart3,
  Receipt,
  Target,
  PlusCircle,
  MessageSquare,
  Bell,
  FileCheck2,
  Settings,
  Sparkles,
  Zap,
  ShieldCheck,
} from 'lucide-react';

export type NavTab =
  | 'dashboard'
  | 'calendar'
  | 'combined-analysis'
  | 'analytics'
  | 'transactions'
  | 'goals'
  | 'manual-entry'
  | 'alerts'
  | 'tax'
  | 'aa-sandbox'
  | 'settings'
  | 'privacy-center';

interface SidebarProps {
  activeTab: NavTab;
  setActiveTab: (tab: NavTab) => void;
  isOpenMobile: boolean;
  setIsOpenMobile: (open: boolean) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  setActiveTab,
  isOpenMobile,
  setIsOpenMobile,
}) => {
  const navItems = [
    { id: 'dashboard' as NavTab, label: 'Dashboard', icon: LayoutDashboard },
    { id: 'calendar' as NavTab, label: 'Calendar', icon: Calendar },
    { id: 'combined-analysis' as NavTab, label: 'Combined Banks', icon: Zap, isFlagship: true },
    { id: 'transactions' as NavTab, label: 'Transactions', icon: Receipt },
    { id: 'analytics' as NavTab, label: 'Analytics', icon: BarChart3 },
    { id: 'goals' as NavTab, label: 'Goals', icon: Target },
    { id: 'manual-entry' as NavTab, label: 'Manual Entry', icon: PlusCircle },
    { id: 'alerts' as NavTab, label: 'Alerts & Insights', icon: Bell, isFlagship: true },
    { id: 'tax' as NavTab, label: 'Tax Module', icon: FileCheck2, isFlagship: true },
    { id: 'privacy-center' as NavTab, label: 'Privacy Center', icon: ShieldCheck, isFlagship: true },
    { id: 'aa-sandbox' as NavTab, label: 'AA Sandbox', icon: Sparkles },
    { id: 'settings' as NavTab, label: 'Settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-xs lg:hidden"
          onClick={() => setIsOpenMobile(false)}
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-40 w-64 bg-white text-slate-700 border-r border-slate-200 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand Header */}
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center shadow-md shadow-indigo-500/20">
              <div className="w-3.5 h-3.5 bg-white rounded-full animate-pulse" />
            </div>
            <div>
              <h1 className="font-bold text-xl text-slate-900 tracking-tight flex items-center gap-1.5">
                FinPulse
                <span className="text-[10px] font-semibold bg-indigo-50 text-indigo-700 px-2 py-0.5 rounded-full border border-indigo-200/60">
                  v2.0
                </span>
              </h1>
              <p className="text-[11px] text-slate-400 font-medium">Financial Pulse Engine</p>
            </div>
          </div>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;

            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  setIsOpenMobile(false);
                }}
                className={`w-full flex items-center justify-between px-3 py-2.5 rounded-lg font-medium text-sm transition-all duration-150 ${
                  isActive
                    ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-2xs'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${isActive ? 'text-indigo-600' : 'text-slate-400'}`} />
                  <span>{item.label}</span>
                </div>

                {item.isFlagship && (
                  <span
                    className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full ${
                      isActive
                        ? 'bg-indigo-600 text-white'
                        : 'bg-indigo-100 text-indigo-700 border border-indigo-200/60'
                    }`}
                  >
                    Flagship
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Bottom Card - Supabase & Tax Sync Status */}
        <div className="p-4 mt-auto border-t border-slate-100">
          <div className="bg-slate-900 rounded-xl p-4 text-white space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                Engine & Tax Sync
              </span>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <div className="w-2 h-2 rounded-full bg-emerald-500" />
              </div>
            </div>
            <div className="text-xs font-semibold text-slate-200">
              Connected & Synchronized
            </div>
            <button
              onClick={() => {
                setActiveTab('tax');
                setIsOpenMobile(false);
              }}
              className="w-full text-xs font-semibold py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg transition shadow-xs mt-1"
            >
              Tax Optimization →
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
