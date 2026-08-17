import React, { useState } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar, NavTab } from './components/Sidebar';
import { Header } from './components/Header';
import { ExplainableModal } from './components/ExplainableModal';
import { WhatIsThisModal } from './components/WhatIsThisModal';

import { DashboardPage } from './pages/DashboardPage';
import { CalendarPage } from './pages/CalendarPage';
import { AnalyticsPage } from './pages/AnalyticsPage';
import { CombinedAnalysisPage } from './pages/CombinedAnalysisPage';
import { TransactionsPage } from './pages/TransactionsPage';
import { GoalsPage } from './pages/GoalsPage';
import { ManualEntryPage } from './pages/ManualEntryPage';
import { AlertsPage } from './pages/AlertsPage';
import { TaxPage } from './pages/TaxPage';
import { SettingsPage } from './pages/SettingsPage';
import { AccountAggregatorSandboxPage } from './pages/AccountAggregatorSandboxPage';
import { PrivacyCenterPage } from './pages/PrivacyCenterPage';

import { AuthPage } from './pages/AuthPage';

function MainAppContent() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false);
  const { isAuthenticated } = useApp();

  if (!isAuthenticated) {
    return <AuthPage />;
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex font-sans antialiased selection:bg-indigo-600 selection:text-white">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOpenMobile={isMobileNavOpen}
        setIsOpenMobile={setIsMobileNavOpen}
      />

      {/* Main Viewport Container */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0 min-h-screen">
        {/* Persistent Header */}
        <Header
          onOpenMobileNav={() => setIsMobileNavOpen(true)}
          onNavigateTab={(tab) => setActiveTab(tab)}
        />

        {/* Page Content Viewport */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {activeTab === 'dashboard' && <DashboardPage onNavigateTab={setActiveTab} />}
          {activeTab === 'calendar' && <CalendarPage />}
          {activeTab === 'combined-analysis' && <CombinedAnalysisPage />}
          {activeTab === 'analytics' && <AnalyticsPage />}
          {activeTab === 'transactions' && <TransactionsPage />}
          {activeTab === 'goals' && <GoalsPage />}
          {activeTab === 'manual-entry' && <ManualEntryPage />}
          {activeTab === 'alerts' && <AlertsPage />}
          {activeTab === 'tax' && <TaxPage />}
          {activeTab === 'aa-sandbox' && <AccountAggregatorSandboxPage />}
          {activeTab === 'privacy-center' && <PrivacyCenterPage />}
          {activeTab === 'settings' && <SettingsPage />}
        </main>
      </div>

      {/* Global Explainer & Number Breakdown Modals */}
      <ExplainableModal />
      <WhatIsThisModal />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
