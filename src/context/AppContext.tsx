import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  SourceType,
  Transaction,
  Goal,
  SmsLog,
  LinkedAccount,
  UserProfile,
  IntegrationsConfig,
  AlertNotification,
  TransactionCategory,
  TaxSectionType,
} from '../types';
import {
  INITIAL_USER_PROFILE,
  INITIAL_INTEGRATIONS_CONFIG,
  INITIAL_LINKED_ACCOUNTS,
  INITIAL_TRANSACTIONS,
  INITIAL_GOALS,
  INITIAL_SMS_LOGS,
  INITIAL_ALERTS,
} from '../data/mockData';
import { createClient } from '@supabase/supabase-js';

interface ExplainableDetails {
  title: string;
  totalAmount: number;
  breakdown: { label: string; amount: number; source: 'online' | 'offline'; percentage?: number }[];
  description?: string;
}

interface AppContextType {
  isAuthenticated: boolean;
  accountType: 'none' | 'mock' | 'zero' | 'real';
  login: (type: 'mock' | 'zero' | 'real', phone?: string) => void;
  logout: () => void;
  resetData: () => void;
  
  sourceView: SourceType;
  setSourceView: (source: SourceType) => void;
  transactions: Transaction[];
  filteredTransactions: Transaction[];
  addTransaction: (tx: Omit<Transaction, 'id'>) => void;
  addBulkTransactions: (txs: Omit<Transaction, 'id'>[]) => void;
  updateTransaction: (id: string, updated: Partial<Transaction>) => void;
  deleteTransaction: (id: string) => void;
  bulkUpdateCategory: (ids: string[], newCategory: TransactionCategory) => void;
  bulkTagTaxSection: (ids: string[], section: TaxSectionType, taxRelevant: boolean) => void;

  goals: Goal[];
  addGoal: (goal: Omit<Goal, 'id' | 'spentAmount' | 'historySparkline'>) => void;
  updateGoal: (id: string, updated: Partial<Goal>) => void;
  deleteGoal: (id: string) => void;
  toggleGoalMute: (id: string) => void;

  smsLogs: SmsLog[];
  updateSmsStatus: (id: string, status: SmsLog['status'], category?: TransactionCategory) => void;
  approvedSenders: string[];
  addSmsSender: (sender: string) => void;
  removeSmsSender: (sender: string) => void;
  simulateIncomingSms: (customMsg?: string) => void;

  linkedAccounts: LinkedAccount[];
  addLinkedAccounts: (accounts: LinkedAccount[]) => void;
  revokeConsent: (id: string) => void;

  profile: UserProfile;
  updateProfile: (updated: Partial<UserProfile>) => void;

  integrations: IntegrationsConfig;
  updateIntegrations: (updated: Partial<IntegrationsConfig>) => void;
  testTwilioSms: (phone: string, text: string) => Promise<{ success: boolean; message: string }>;
  testResendEmail: (email: string, subject: string, body: string) => Promise<{ success: boolean; message: string }>;

  alerts: AlertNotification[];
  markAlertRead: (id: string) => void;
  clearAllAlerts: () => void;

  aiInsight: string;
  isAiLoading: boolean;
  refreshAiInsight: (promptType?: 'budget' | 'tax') => Promise<void>;

  financialYear: string;
  setFinancialYear: (fy: string) => void;

  // Explainable Number & Youth-first Explainers
  explainableData: ExplainableDetails | null;
  openExplainableModal: (data: ExplainableDetails) => void;
  closeExplainableModal: () => void;

  whatIsThisKey: string | null;
  openWhatIsThisModal: (key: string) => void;
  closeWhatIsThisModal: () => void;

  // Search & Filter state for global transactions view
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  categoryFilter: string;
  setCategoryFilter: (cat: string) => void;
  dateRangeFilter: { start: string; end: string };
  setDateRangeFilter: (range: { start: string; end: string }) => void;
  amountRangeFilter: { min: number; max: number };
  setAmountRangeFilter: (range: { min: number; max: number }) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [accountType, setAccountType] = useState<'none' | 'mock' | 'zero' | 'real'>('none');
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const login = (type: 'mock' | 'zero' | 'real', phone?: string) => {
    setAccountType(type);
    setIsAuthenticated(true);
    if (type === 'zero') {
      resetData();
    } else if (type === 'mock') {
      setTransactions(INITIAL_TRANSACTIONS);
      setGoals(INITIAL_GOALS);
      setSmsLogs(INITIAL_SMS_LOGS);
      setLinkedAccounts(INITIAL_LINKED_ACCOUNTS);
      setAlerts(INITIAL_ALERTS);
      setAiInsight("Your spending on Shopping increased by 22% compared to last month. Consider reallocating ₹3,000 to your 80C ELSS Mutual Fund goal to optimize taxes before March 31.");
    }
  };

  const logout = () => {
    setIsAuthenticated(false);
    setAccountType('none');
  };

  const resetData = () => {
    setTransactions([]);
    setGoals([]);
    setSmsLogs([]);
    setLinkedAccounts([]);
    setAlerts([]);
    setAiInsight("No data available yet. Add transactions or connect an account to generate insights.");
  };

  // 1. Source View state (Persisted in LocalStorage)
  const [sourceView, setSourceViewState] = useState<SourceType>(() => {
    const saved = localStorage.getItem('finpulse_source_view');
    return (saved as SourceType) || 'combined';
  });

  const setSourceView = (source: SourceType) => {
    setSourceViewState(source);
    localStorage.setItem('finpulse_source_view', source);
  };

  // 2. Main Collections
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem('finpulse_transactions_v2');
    return saved ? JSON.parse(saved) : [];
  });

  const [goals, setGoals] = useState<Goal[]>(() => {
    const saved = localStorage.getItem('finpulse_goals_v2');
    return saved ? JSON.parse(saved) : [];
  });

  const [smsLogs, setSmsLogs] = useState<SmsLog[]>(() => {
    const saved = localStorage.getItem('finpulse_sms_logs_v2');
    return saved ? JSON.parse(saved) : [];
  });

  const [approvedSenders, setApprovedSenders] = useState<string[]>(['HDFCBK', 'SBIUPI', 'ICICIB', 'AXISBK']);

  const [linkedAccounts,
        setLinkedAccounts] = useState<LinkedAccount[]>(() => {
    const saved = localStorage.getItem('finpulse_linked_accounts_v2');
    return saved ? JSON.parse(saved) : [];
  });
  const [profile, setProfile] = useState<UserProfile>(INITIAL_USER_PROFILE);
  const [integrations, setIntegrations] = useState<IntegrationsConfig>(INITIAL_INTEGRATIONS_CONFIG);
  const [alerts, setAlerts] = useState<AlertNotification[]>(() => {
    const saved = localStorage.getItem('finpulse_alerts_v3');
    return saved ? JSON.parse(saved) : [];
  });

  const [financialYear, setFinancialYear] = useState<string>('2025-26');

  // Explainers Modal state
  const [explainableData, setExplainableData] = useState<ExplainableDetails | null>(null);
  const [whatIsThisKey, setWhatIsThisKey] = useState<string | null>(null);

  // Filters State
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [dateRangeFilter, setDateRangeFilter] = useState({ start: '', end: '' });
  const [amountRangeFilter, setAmountRangeFilter] = useState({ min: 0, max: 200000 });

  // AI Insights State
  const [aiInsight, setAiInsight] = useState<string>(
    "Your spending on Shopping increased by 22% compared to last month. Consider reallocating ₹3,000 to your 80C ELSS Mutual Fund goal to optimize taxes before March 31."
  );
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Persistence Sync
  useEffect(() => {
    localStorage.setItem('finpulse_transactions_v2', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('finpulse_goals_v2', JSON.stringify(goals));
  }, [goals]);

  useEffect(() => {
    localStorage.setItem('finpulse_sms_logs_v2', JSON.stringify(smsLogs));
  }, [smsLogs]);

  useEffect(() => {
    localStorage.setItem('finpulse_linked_accounts_v2', JSON.stringify(linkedAccounts));
  }, [linkedAccounts]);

  useEffect(() => {
    localStorage.setItem('finpulse_alerts_v3', JSON.stringify(alerts));
  }, [alerts]);

  // Recalculate goal spent amounts based on current transactions
  useEffect(() => {
    setGoals((prevGoals) =>
      prevGoals.map((goal) => {
        const matchingTxs = transactions.filter(
          (t) => t.category === goal.category && t.type === 'expense'
        );
        const totalSpent = matchingTxs.reduce((sum, t) => sum + t.amount, 0);
        return { ...goal, spentAmount: totalSpent };
      })
    );
  }, [transactions]);

  // Filtered Transactions derived helper
  const filteredTransactions = transactions.filter((tx) => {
    // Source filter
    if (sourceView === 'online' && tx.source !== 'online') return false;
    if (sourceView === 'offline' && tx.source !== 'offline') return false;

    // Category filter
    if (categoryFilter !== 'All' && tx.category !== categoryFilter) return false;

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      const matchMerchant = tx.merchant.toLowerCase().includes(term);
      const matchCat = tx.category.toLowerCase().includes(term);
      const matchNote = tx.note?.toLowerCase().includes(term) || false;
      if (!matchMerchant && !matchCat && !matchNote) return false;
    }

    // Date range filter
    if (dateRangeFilter.start && tx.date < dateRangeFilter.start) return false;
    if (dateRangeFilter.end && tx.date > dateRangeFilter.end) return false;

    // Amount range filter
    if (tx.amount < amountRangeFilter.min || tx.amount > amountRangeFilter.max) return false;

    return true;
  });

  // Action Handlers
  const addTransaction = (newTxData: Omit<Transaction, 'id'>) => {
    const newTx: Transaction = {
      ...newTxData,
      id: `tx-${Date.now()}`,
    };
    setTransactions((prev) => [newTx, ...prev]);
  };

  const addBulkTransactions = (newTxsData: Omit<Transaction, 'id'>[]) => {
    const newTxs: Transaction[] = newTxsData.map((data, index) => ({
      ...data,
      id: `tx-${Date.now()}-${index}`,
    }));
    setTransactions((prev) => [...newTxs, ...prev]);
  };

  const updateTransaction = (id: string, updated: Partial<Transaction>) => {
    setTransactions((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t))
    );
  };

  const deleteTransaction = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  const bulkUpdateCategory = (ids: string[], newCategory: TransactionCategory) => {
    setTransactions((prev) =>
      prev.map((t) => (ids.includes(t.id) ? { ...t, category: newCategory } : t))
    );
  };

  const bulkTagTaxSection = (ids: string[], section: TaxSectionType, taxRelevant: boolean) => {
    setTransactions((prev) =>
      prev.map((t) =>
        ids.includes(t.id) ? { ...t, taxSection: section, taxRelevant } : t
      )
    );
  };

  const addGoal = (goalData: Omit<Goal, 'id' | 'spentAmount' | 'historySparkline'>) => {
    const newGoal: Goal = {
      ...goalData,
      id: `goal-${Date.now()}`,
      spentAmount: 0,
      historySparkline: [goalData.targetAmount * 0.7, goalData.targetAmount * 0.85, 0],
    };
    setGoals((prev) => [...prev, newGoal]);
  };

  const updateGoal = (id: string, updated: Partial<Goal>) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, ...updated } : g)));
  };

  const deleteGoal = (id: string) => {
    setGoals((prev) => prev.filter((g) => g.id !== id));
  };

  const toggleGoalMute = (id: string) => {
    setGoals((prev) => prev.map((g) => (g.id === id ? { ...g, muted: !g.muted } : g)));
  };

  const updateSmsStatus = (id: string, status: SmsLog['status'], category?: TransactionCategory) => {
    setSmsLogs((prev) =>
      prev.map((sms) => {
        if (sms.id === id) {
          // If status converted to matched, optionally create a new transaction!
          if (status === 'matched' && sms.extractedAmount && sms.extractedMerchant) {
            const newTxId = `tx-${Date.now()}`;
            addTransaction({
              date: sms.date.split(' ')[0] || new Date().toISOString().split('T')[0],
              amount: sms.extractedAmount,
              merchant: sms.extractedMerchant,
              category: category || 'Food & Dining',
              archetype: 'Needs',
              type: 'expense',
              source: 'online',
              paymentMethod: 'bank_linked',
              note: `Auto-extracted from Bank SMS (${sms.sender})`,
              taxRelevant: false,
            });
            return { ...sms, status: 'matched', linkedTransactionId: newTxId };
          }
          return { ...sms, status };
        }
        return sms;
      })
    );
  };

  const addSmsSender = (sender: string) => {
    if (sender && !approvedSenders.includes(sender.toUpperCase())) {
      setApprovedSenders((prev) => [...prev, sender.toUpperCase()]);
    }
  };

  const removeSmsSender = (sender: string) => {
    setApprovedSenders((prev) => prev.filter((s) => s !== sender));
  };

  const simulateIncomingSms = (customMsg?: string) => {
    const randomAmount = Math.floor(Math.random() * 1200) + 150;
    const merchants = ['Zomato Food', 'BookMyShow', 'Airtel Recharge', 'Metro Card Topup', 'Starbucks Coffee'];
    const merchant = merchants[Math.floor(Math.random() * merchants.length)];
    const sender = approvedSenders[Math.floor(Math.random() * approvedSenders.length)] || 'HDFCBK';

    const rawMessage = customMsg || `Alert! INR ${randomAmount}.00 spent at ${merchant} on ${new Date().toLocaleDateString('en-IN')}. A/C xx4892.`;

    const newSms: SmsLog = {
      id: `sms-${Date.now()}`,
      sender,
      rawMessage,
      extractedAmount: randomAmount,
      extractedMerchant: merchant,
      date: new Date().toISOString().replace('T', ' ').substring(0, 16),
      status: 'unmatched', // Needs manual review initially
    };

    setSmsLogs((prev) => [newSms, ...prev]);
  };

  const addLinkedAccounts = (accounts: LinkedAccount[]) => {
    setLinkedAccounts(prev => [...prev, ...accounts]);
  };

  const revokeConsent = (id: string) => {
    setLinkedAccounts((prev) =>
      prev.map((acc) => (acc.id === id ? { ...acc, consentStatus: 'Revoked' } : acc))
    );
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  const updateIntegrations = (updated: Partial<IntegrationsConfig>) => {
    setIntegrations((prev) => ({ ...prev, ...updated }));
  };

  const testTwilioSms = async (phone: string, text: string) => {
    try {
      const res = await fetch('/api/twilio/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: phone || integrations.userPhone,
          message: text,
          accountSid: integrations.twilioAccountSid,
          authToken: integrations.twilioAuthToken,
          fromPhone: integrations.twilioPhoneNumber,
        }),
      });
      const data = await res.json();
      return { success: data.success, message: data.message || data.note || 'SMS triggered' };
    } catch (e: any) {
      return { success: false, message: e.message || 'Twilio trigger failed' };
    }
  };

  const testResendEmail = async (email: string, subject: string, body: string) => {
    try {
      const res = await fetch('/api/resend/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: email || integrations.userEmail,
          subject,
          html: `<p>${body}</p>`,
          apiKey: integrations.resendApiKey,
        }),
      });
      const data = await res.json();
      return { success: data.success, message: data.message || data.note || 'Email triggered' };
    } catch (e: any) {
      return { success: false, message: e.message || 'Resend trigger failed' };
    }
  };

  const markAlertRead = (id: string) => {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, read: true } : a)));
  };

  const clearAllAlerts = () => {
    setAlerts([]);
  };

  const refreshAiInsight = async (promptType: 'budget' | 'tax' = 'budget') => {
    setIsAiLoading(true);
    try {
      const totalIncome = transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0);
      const totalExpense = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
      const foodSpending = transactions.filter(t => t.category === 'Food & Dining' && t.type === 'expense').reduce((a, b) => a + b.amount, 0);
      
      const res = await fetch('/api/gemini/insights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Analyze Indian young adult spending: total transactions ${transactions.length}, total income ₹${totalIncome}, total expenses ₹${totalExpense}, food spending ₹${foodSpending}. Provide 1 concise actionable tip for ${promptType}.`,
          type: promptType,
        }),
      });
      const data = await res.json();
      if (data.insight) setAiInsight(data.insight);
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiLoading(false);
    }
  };

  const openExplainableModal = (data: ExplainableDetails) => setExplainableData(data);
  const closeExplainableModal = () => setExplainableData(null);

  const openWhatIsThisModal = (key: string) => setWhatIsThisKey(key);
  const closeWhatIsThisModal = () => setWhatIsThisKey(null);

  return (
    <AppContext.Provider
      value={{
        isAuthenticated,
        accountType,
        login,
        logout,
        resetData,
        sourceView,
        setSourceView,
        transactions,
        filteredTransactions,
        addTransaction,
        addBulkTransactions,
        updateTransaction,
        deleteTransaction,
        bulkUpdateCategory,
        bulkTagTaxSection,

        goals,
        addGoal,
        updateGoal,
        deleteGoal,
        toggleGoalMute,

        smsLogs,
        updateSmsStatus,
        approvedSenders,
        addSmsSender,
        removeSmsSender,
        simulateIncomingSms,

        linkedAccounts,
        addLinkedAccounts,
        revokeConsent,

        profile,
        updateProfile,

        integrations,
        updateIntegrations,
        testTwilioSms,
        testResendEmail,

        alerts,
        markAlertRead,
        clearAllAlerts,

        aiInsight,
        isAiLoading,
        refreshAiInsight,

        financialYear,
        setFinancialYear,

        explainableData,
        openExplainableModal,
        closeExplainableModal,

        whatIsThisKey,
        openWhatIsThisModal,
        closeWhatIsThisModal,

        searchTerm,
        setSearchTerm,
        categoryFilter,
        setCategoryFilter,
        dateRangeFilter,
        setDateRangeFilter,
        amountRangeFilter,
        setAmountRangeFilter,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useApp must be used within an AppProvider');
  return context;
};
