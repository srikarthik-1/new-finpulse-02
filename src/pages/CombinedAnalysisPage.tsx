import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { Layers, CheckCircle2, Circle, TrendingUp, TrendingDown, Wallet, Activity, PieChart as PieChartIcon } from 'lucide-react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell
} from 'recharts';
import { TransactionCategory } from '../types';

const CATEGORY_COLORS: Record<string, string> = {
  'Food & Dining': '#f59e0b',
  Shopping: '#ec4899',
  Transport: '#3b82f6',
  'Housing & Rent': '#8b5cf6',
  'Bills & Utilities': '#06b6d4',
  Entertainment: '#10b981',
  'Health & Fitness': '#ef4444',
  'Investments & ELSS': '#10b981',
  'Salary & Income': '#10b981',
  'Freelance': '#14b8a6',
  'Miscellaneous': '#64748b',
};

export const CombinedAnalysisPage: React.FC = () => {
  const { linkedAccounts, transactions, profile } = useApp();
  
  // Default all linked accounts to be selected
  const [selectedAccountIds, setSelectedAccountIds] = useState<Set<string>>(
    new Set(linkedAccounts.map(a => a.id))
  );

  const toggleAccount = (id: string) => {
    const newSet = new Set(selectedAccountIds);
    if (newSet.has(id)) {
      newSet.delete(id);
    } else {
      newSet.add(id);
    }
    setSelectedAccountIds(newSet);
  };

  // Map selected accounts to their last 4 digits for filtering transactions
  const selectedLast4s = useMemo(() => {
    return linkedAccounts
      .filter(a => selectedAccountIds.has(a.id))
      .map(a => a.accountNumberLast4);
  }, [linkedAccounts, selectedAccountIds]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(tx => {
      if (!tx.accountName) return false; // Offline or unlinked
      // Simple matcher: if accountName contains the last 4 digits of a selected account
      return selectedLast4s.some(last4 => tx.accountName!.includes(last4));
    });
  }, [transactions, selectedLast4s]);

  // Aggregate stats
  const stats = useMemo(() => {
    let combinedBalance = 0;
    linkedAccounts.forEach(a => {
      if (selectedAccountIds.has(a.id)) combinedBalance += a.balance;
    });

    let totalIncome = 0;
    let totalExpense = 0;
    const categoryTotals: Record<string, number> = {};

    filteredTransactions.forEach(tx => {
      if (tx.type === 'income') {
        totalIncome += tx.amount;
      } else {
        totalExpense += tx.amount;
        categoryTotals[tx.category] = (categoryTotals[tx.category] || 0) + tx.amount;
      }
    });

    const categoryData = Object.entries(categoryTotals)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);

    return { combinedBalance, totalIncome, totalExpense, categoryData };
  }, [linkedAccounts, selectedAccountIds, filteredTransactions]);

  // Trend data by date
  const trendData = useMemo(() => {
    const dates: Record<string, { income: number; expense: number }> = {};
    filteredTransactions.forEach(tx => {
      if (!dates[tx.date]) dates[tx.date] = { income: 0, expense: 0 };
      if (tx.type === 'income') {
        dates[tx.date].income += tx.amount;
      } else {
        dates[tx.date].expense += tx.amount;
      }
    });
    
    return Object.entries(dates)
      .map(([date, data]) => ({ date, ...data }))
      .sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredTransactions]);

  return (
    <div className="space-y-6 max-w-7xl mx-auto pb-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center gap-2">
            <Layers className="w-6 h-6 text-indigo-600" />
            Combined Bank Analysis
          </h1>
          <p className="text-slate-500 text-sm">
            Aggregate your balances, income, and expenses across multiple accounts.
          </p>
        </div>
      </div>

      {/* Account Selection */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-4">
        <h2 className="font-semibold text-slate-900 text-sm uppercase tracking-wider flex items-center gap-2">
          Select Accounts to Aggregate
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {linkedAccounts.map(account => {
            const isSelected = selectedAccountIds.has(account.id);
            return (
              <button
                key={account.id}
                onClick={() => toggleAccount(account.id)}
                className={`flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                  isSelected 
                    ? 'border-indigo-600 bg-indigo-50/50' 
                    : 'border-slate-100 hover:border-slate-300 bg-white'
                }`}
              >
                <div className="flex flex-col items-start text-left">
                  <span className="font-semibold text-slate-900 text-sm">{account.bankName}</span>
                  <span className="text-xs text-slate-500">*{account.accountNumberLast4} • {account.accountType}</span>
                </div>
                {isSelected ? (
                  <CheckCircle2 className="w-5 h-5 text-indigo-600" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center">
            <Wallet className="w-6 h-6 text-indigo-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Combined Balance</p>
            <h3 className="text-2xl font-bold text-slate-900">
              {profile.currency}{stats.combinedBalance.toLocaleString()}
            </h3>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-emerald-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center">
            <TrendingUp className="w-6 h-6 text-emerald-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Inflow</p>
            <h3 className="text-2xl font-bold text-emerald-600">
              {profile.currency}{stats.totalIncome.toLocaleString()}
            </h3>
          </div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-rose-100 shadow-sm flex items-center gap-4">
          <div className="w-12 h-12 bg-rose-100 rounded-full flex items-center justify-center">
            <TrendingDown className="w-6 h-6 text-rose-600" />
          </div>
          <div>
            <p className="text-sm font-medium text-slate-500">Total Outflow</p>
            <h3 className="text-2xl font-bold text-rose-600">
              {profile.currency}{stats.totalExpense.toLocaleString()}
            </h3>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Trend Bar Chart */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h2 className="font-bold text-slate-900 flex items-center gap-2">
            <Activity className="w-5 h-5 text-indigo-500" />
            Income vs Expense Trend
          </h2>
          <div className="h-72 w-full">
            {trendData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trendData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="date" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} tickFormatter={(v) => `₹${v/1000}k`} />
                  <Tooltip 
                    cursor={{ fill: '#f8fafc' }}
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                  />
                  <Legend iconType="circle" />
                  <Bar dataKey="income" name="Income" fill="#10b981" radius={[4, 4, 0, 0]} barSize={20} />
                  <Bar dataKey="expense" name="Expense" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={20} />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 text-sm">
                No transaction data for selected accounts
              </div>
            )}
          </div>
        </div>

        {/* Expense Category Pie Chart */}
        <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-6">
          <h2 className="font-bold text-slate-900 flex items-center gap-2">
            <PieChartIcon className="w-5 h-5 text-indigo-500" />
            Spending Breakdown
          </h2>
          <div className="h-72 w-full">
            {stats.categoryData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    formatter={(value: number) => [`${profile.currency}${value.toLocaleString()}`, 'Amount']}
                  />
                  <Pie
                    data={stats.categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={2}
                    dataKey="value"
                  >
                    {stats.categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[entry.name] || '#94a3b8'} />
                    ))}
                  </Pie>
                  <Legend 
                    layout="vertical" 
                    verticalAlign="middle" 
                    align="right"
                    wrapperStyle={{ fontSize: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-slate-400 text-sm">
                No expense data for selected accounts
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
