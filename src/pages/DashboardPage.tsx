import React from 'react';
import { useApp } from '../context/AppContext';
import { NavTab } from '../components/Sidebar';
import {
  ShieldCheck,
  TrendingUp,
  Wallet,
  ArrowUpRight,
  ArrowDownRight,
  PlusCircle,
  Target,
  Sparkles,
  AlertCircle,
  Clock,
  ChevronRight,
  RefreshCw,
  PieChart as PieChartIcon,
  DollarSign,
  Activity,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
} from 'recharts';

interface DashboardPageProps {
  onNavigateTab: (tab: NavTab) => void;
}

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

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigateTab }) => {
  const {
    sourceView,
    filteredTransactions,
    transactions,
    goals,
    profile,
    aiInsight,
    isAiLoading,
    refreshAiInsight,
    alerts,
    openExplainableModal,
    openWhatIsThisModal,
    accountType,
  } = useApp();

  // 1. Calculate Balances
  const onlineBalance = accountType === 'mock' 
    ? 142500 + 38400 - 12800 
    : transactions.filter(t => t.source === 'online').reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount), 0);
    
  const offlineCashBalance = accountType === 'mock'
    ? 4200
    : transactions.filter(t => t.source === 'offline').reduce((sum, t) => sum + (t.type === 'income' ? t.amount : -t.amount), 0);
    
  const combinedBalance = onlineBalance + offlineCashBalance;

  const currentDisplayBalance =
    sourceView === 'online'
      ? onlineBalance
      : sourceView === 'offline'
      ? offlineCashBalance
      : combinedBalance;

  // Health Score Logic
  const hasTransactions = transactions.length > 0;
  const displayScore = accountType === 'mock' ? profile.financialScore : (hasTransactions ? Math.min(100, Math.max(0, 50 + Math.floor(combinedBalance / 10000))) : 0);
  const displayScoreReason = accountType === 'mock' ? profile.scoreReason : (hasTransactions ? 'Based on recent imported transactions.' : 'No data available yet.');
  const scoreBadge = displayScore >= 70 ? { text: 'Good Standing', color: 'text-emerald-300 bg-emerald-500/20' } : (displayScore >= 40 ? { text: 'Average', color: 'text-amber-300 bg-amber-500/20' } : { text: 'Needs Attention', color: 'text-rose-300 bg-rose-500/20' });


  // 2. Income vs Expenses
  const thisMonthIncome = filteredTransactions
    .filter((t) => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const thisMonthExpenses = filteredTransactions
    .filter((t) => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

    const savingsRate = thisMonthIncome > 0 ? Math.round(((thisMonthIncome - thisMonthExpenses) / thisMonthIncome) * 100) : 0;
  
  // Calculate a simulated CIBIL score based on user data (financial score & savings rate)
  const estimatedCibil = Math.min(900, 650 + Math.floor(profile.financialScore * 2) + (savingsRate > 20 ? 40 : 0));
  const cibilColor = estimatedCibil >= 750 ? 'text-emerald-600' : estimatedCibil >= 650 ? 'text-amber-500' : 'text-rose-500';

  // Largest Expense
  const largestExpense = [...filteredTransactions]
    .filter((t) => t.type === 'expense')
    .sort((a, b) => b.amount - a.amount)[0];

  // Category donut data
  const categoryTotals: Record<string, number> = {};
  filteredTransactions
    .filter((t) => t.type === 'expense')
    .forEach((t) => {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    });

  const donutData = Object.entries(categoryTotals).map(([name, value]) => ({
    name,
    value,
  }));

  // Goals Summary Strip metrics
  const goalsOnTrack = goals.filter((g) => g.spentAmount <= g.targetAmount * 0.8).length;
  const goalsApproaching = goals.filter(
    (g) => g.spentAmount > g.targetAmount * 0.8 && g.spentAmount <= g.targetAmount
  ).length;
  const goalsOverBudget = goals.filter((g) => g.spentAmount > g.targetAmount).length;

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Banner: Financial Health Score + Quick Actions */}
      <div className="bg-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-sm relative overflow-hidden border border-slate-800">
        <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none" />

        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
          <div className="space-y-3 max-w-xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-xs font-bold border border-indigo-400/30">
                Financial Health Index
              </span>
              <button
                onClick={() => openWhatIsThisModal('financial_health_score')}
                className="text-slate-400 hover:text-white text-xs underline"
              >
                What is this?
              </button>
            </div>

            <div className="flex items-baseline gap-4">
              <span className="text-4xl sm:text-5xl font-black tracking-tight text-white">
                {displayScore}
                <span className="text-xl text-slate-400 font-normal">/100</span>
              </span>
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-lg ${scoreBadge.color}`}>
                {scoreBadge.text}
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {displayScoreReason}
            </p>
          </div>

          {/* Quick Actions Buttons */}
          <div className="flex flex-wrap sm:flex-nowrap gap-3 shrink-0">
            <button
              onClick={() => onNavigateTab('manual-entry')}
              className="flex-1 sm:flex-initial px-5 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-md shadow-indigo-600/20 transition"
            >
              <PlusCircle className="w-4 h-4 stroke-[2.5]" />
              Add Manual Entry
            </button>
            <button
              onClick={() => onNavigateTab('goals')}
              className="flex-1 sm:flex-initial px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl font-bold text-xs sm:text-sm flex items-center justify-center gap-2 border border-slate-700 transition"
            >
              <Target className="w-4 h-4" />
              Set New Goal
            </button>
          </div>
        </div>
      </div>

      {/* Balance Overview + Income vs Expense Strip */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {/* Balance Card */}
        <div
          onClick={() =>
            openExplainableModal({
              title: 'Total Balance Overview',
              totalAmount: currentDisplayBalance,
              description: 'Consolidated balance calculated across all active bank accounts and tracked cash.',
              breakdown: accountType === 'mock' ? [
                { label: 'HDFC Bank Salary A/C (*4892)', amount: 142500, source: 'online' },
                { label: 'State Bank of India A/C (*9120)', amount: 38400, source: 'online' },
                { label: 'ICICI Credit Card Usage (*3041)', amount: -12800, source: 'online' },
                { label: 'Physical Wallet Cash in Hand', amount: 4200, source: 'offline' },
              ] : [
                { label: 'Calculated Online Balance', amount: onlineBalance, source: 'online' },
                { label: 'Calculated Offline Cash', amount: offlineCashBalance, source: 'offline' },
              ],
            })
          }
          className="p-6 bg-white border border-slate-200 rounded-2xl shadow-2xs hover:border-indigo-400 cursor-pointer transition"
        >
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">
              {sourceView} Balance
            </span>
            <Wallet className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            ₹{currentDisplayBalance.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-slate-400 mt-2 flex items-center gap-1">
            Tap to see account breakdown
          </p>
        </div>

        {/* Monthly Income Card */}
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">This Month Income</span>
            <ArrowUpRight className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-emerald-600">
            ₹{thisMonthIncome.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-slate-400 mt-2">Salary + Freelance Retainers</p>
        </div>

        {/* Monthly Expense Card */}
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-2xs">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">This Month Spent</span>
            <ArrowDownRight className="w-4 h-4 text-rose-500" />
          </div>
          <div className="text-2xl sm:text-3xl font-extrabold text-slate-900">
            ₹{thisMonthExpenses.toLocaleString('en-IN')}
          </div>
          <p className="text-[11px] text-slate-400 mt-2">
            Surplus: <span className="font-bold text-emerald-600">₹{(thisMonthIncome - thisMonthExpenses).toLocaleString('en-IN')}</span>
          </p>
        </div>
      </div>

      {/* Quick Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl">
          <div className="text-xs font-medium text-slate-500">Savings Rate</div>
          <div className="text-xl font-bold text-slate-900 mt-1">
            {savingsRate}%
          </div>
          <div className="text-[10px] text-indigo-600 font-semibold mt-0.5">Target: 20%+</div>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl">
          <div className="text-xs font-medium text-slate-500">Largest Single Expense</div>
          <div className="text-xl font-bold text-slate-900 mt-1 truncate">
            ₹{largestExpense ? largestExpense.amount.toLocaleString('en-IN') : 0}
          </div>
          <div className="text-[10px] text-slate-400 truncate mt-0.5">
            {largestExpense ? largestExpense.merchant : 'None'}
          </div>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl">
          <div className="text-xs font-medium text-slate-500 flex items-center justify-between">
             CIBIL Score
             <span className="text-[8px] bg-indigo-100 text-indigo-700 px-1 py-0.5 rounded">EST</span>
          </div>
          <div className={`text-xl font-bold mt-1 ${cibilColor}`}>
            {estimatedCibil}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Based on your activity</div>
        </div>

        <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl">
          <div className="text-xs font-medium text-slate-500">Active Goals</div>
          <div className="text-xl font-bold text-slate-900 mt-1">
            {goals.length} Goals
          </div>
          <div className="text-[10px] text-emerald-600 font-semibold mt-0.5">
            {goalsOnTrack} On Track
          </div>
        </div>
      </div>

      {/* AI Insight Card */}
      <div className="p-5 bg-slate-900 border border-slate-800 rounded-2xl text-white space-y-3 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-400 uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-indigo-400" /> Gemini AI Spending Observation
          </div>
          <button
            onClick={() => refreshAiInsight('budget')}
            disabled={isAiLoading}
            className="p-1.5 rounded-lg bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 text-xs font-medium flex items-center gap-1 transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isAiLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
        <p className="text-sm text-slate-200 leading-relaxed font-normal">
          "{aiInsight}"
        </p>
      </div>

      {/* Main Grid: Mini Donut Chart + Recent Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Mini Category Donut Chart */}
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <PieChartIcon className="w-4 h-4 text-indigo-600" />
              Category Split
            </h3>
            <button
              onClick={() => onNavigateTab('analytics')}
              className="text-xs font-semibold text-indigo-600 hover:underline flex items-center gap-0.5"
            >
              Full Analytics <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={donutData}
                  cx="50%"
                  cy="50%"
                  innerRadius={50}
                  outerRadius={75}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {donutData.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={CATEGORY_COLORS[entry.name] || '#94a3b8'}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(val: any) => `₹${Number(val).toLocaleString('en-IN')}`}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-1.5 max-h-36 overflow-y-auto pr-1">
            {donutData.map((d) => (
              <div key={d.name} className="flex items-center justify-between text-xs">
                <span className="flex items-center gap-2 text-slate-600">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: CATEGORY_COLORS[d.name] || '#94a3b8' }}
                  />
                  {d.name}
                </span>
                <span className="font-bold text-slate-900">
                  ₹{d.value.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Transactions List */}
        <div className="lg:col-span-2 p-6 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                Recent Transactions
              </h3>
              <p className="text-xs text-slate-400">Tagged with Online or Offline source</p>
            </div>
            <button
              onClick={() => onNavigateTab('transactions')}
              className="text-xs font-semibold text-indigo-600 hover:underline flex items-center gap-0.5"
            >
              View All ({filteredTransactions.length}) <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="divide-y divide-slate-100">
            {filteredTransactions.slice(0, 6).map((tx) => (
              <div
                key={tx.id}
                onClick={() => onNavigateTab('transactions')}
                className="py-3 flex items-center justify-between cursor-pointer hover:bg-slate-50 px-2 rounded-xl transition"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      tx.source === 'online'
                        ? 'bg-indigo-50 text-indigo-700 border border-indigo-100'
                        : 'bg-amber-50 text-amber-700 border border-amber-100'
                    }`}
                  >
                    {tx.source}
                  </span>
                  <div>
                    <h5 className="text-xs font-bold text-slate-900">
                      {tx.merchant}
                    </h5>
                    <p className="text-[11px] text-slate-400">
                      {tx.category} • {tx.date}
                    </p>
                  </div>
                </div>

                <div className="text-right">
                  <div
                    className={`text-xs font-extrabold ${
                      tx.type === 'income' ? 'text-emerald-600' : 'text-slate-900'
                    }`}
                  >
                    {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                  </div>
                  {tx.taxRelevant && (
                    <span className="text-[10px] text-indigo-600 font-semibold bg-indigo-50 px-1.5 py-0.2 rounded">
                      Tax 80C
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Budget Goals Summary Strip */}
      <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-2xs space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h3 className="text-sm font-bold text-slate-900">
              Budget Goals Summary Strip
            </h3>
            <div className="flex gap-2 text-xs">
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">
                {goalsOnTrack} On Track
              </span>
              <span className="px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">
                {goalsApproaching} Nearing Limit
              </span>
              <span className="px-2 py-0.5 rounded-full bg-rose-100 text-rose-800 font-bold">
                {goalsOverBudget} Over Budget
              </span>
            </div>
          </div>

          <button
            onClick={() => onNavigateTab('goals')}
            className="text-xs font-semibold text-indigo-600 hover:underline"
          >
            Manage All Goals →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {goals.slice(0, 3).map((goal) => {
            const pct = Math.round((goal.spentAmount / goal.targetAmount) * 100);
            const isOver = goal.spentAmount > goal.targetAmount;
            const isApproaching = pct >= 80 && !isOver;

            return (
              <div
                key={goal.id}
                className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900">{goal.name}</span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isOver
                        ? 'bg-rose-500 text-white'
                        : isApproaching
                        ? 'bg-amber-500 text-white'
                        : 'bg-emerald-500 text-white'
                    }`}
                  >
                    {isOver ? 'Over Budget' : isApproaching ? 'Approaching' : 'On Track'}
                  </span>
                </div>

                <div className="w-full h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isOver ? 'bg-rose-500' : isApproaching ? 'bg-amber-500' : 'bg-indigo-600'
                    }`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>

                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>₹{goal.spentAmount.toLocaleString('en-IN')} spent</span>
                  <span>Target: ₹{goal.targetAmount.toLocaleString('en-IN')} ({pct}%)</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
