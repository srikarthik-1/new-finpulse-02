import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Goal, TransactionCategory } from '../types';
import {
  Target,
  Plus,
  Bell,
  BellOff,
  Edit3,
  Trash2,
  TrendingUp,
  X,
  CheckCircle2,
  AlertTriangle,
  Flame,
} from 'lucide-react';

export const GoalsPage: React.FC = () => {
  const { goals, addGoal, updateGoal, deleteGoal, toggleGoalMute } = useApp();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingGoal, setEditingGoal] = useState<Goal | null>(null);

  // Form state
  const [name, setName] = useState('');
  const [category, setCategory] = useState<TransactionCategory>('Food & Dining');
  const [targetAmount, setTargetAmount] = useState<number>(10000);
  const [frequency, setFrequency] = useState<'Monthly' | 'Weekly'>('Monthly');
  const [threshold, setThreshold] = useState<number>(80);

  // Summary Strip Totals
  const totalBudget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const totalSpent = goals.reduce((sum, g) => sum + g.spentAmount, 0);

  const countOnTrack = goals.filter((g) => g.spentAmount <= g.targetAmount * 0.8).length;
  const countApproaching = goals.filter(
    (g) => g.spentAmount > g.targetAmount * 0.8 && g.spentAmount <= g.targetAmount
  ).length;
  const countOverBudget = goals.filter((g) => g.spentAmount > g.targetAmount).length;

  const handleCreateGoal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || targetAmount <= 0) return;

    addGoal({
      name,
      category,
      targetAmount,
      frequency,
      notificationThreshold: threshold,
      muted: false,
    });

    setIsAddModalOpen(false);
    setName('');
    setTargetAmount(10000);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-slate-900  flex items-center gap-2">
            <Target className="w-5 h-5 text-emerald-500" />
            Category Budget Goals & Limits
          </h2>
          <p className="text-xs text-slate-500">
            Set budget targets, track spending thresholds, and monitor 3-month history trends
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[3]" />
          Set New Goal
        </button>
      </div>

      {/* Summary Strip Card */}
      <div className="p-5 bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 text-white rounded-2xl border border-slate-800 shadow-xl grid grid-cols-2 md:grid-cols-4 gap-4">
        <div>
          <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Total Monthly Budget</span>
          <div className="text-2xl font-black text-white mt-1">₹{totalBudget.toLocaleString('en-IN')}</div>
        </div>

        <div>
          <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Total Spent</span>
          <div className="text-2xl font-black text-emerald-400 mt-1">₹{totalSpent.toLocaleString('en-IN')}</div>
        </div>

        <div>
          <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Goals On Track</span>
          <div className="text-2xl font-black text-emerald-400 mt-1">{countOnTrack} Goals</div>
        </div>

        <div>
          <span className="text-[11px] text-slate-400 uppercase font-bold tracking-wider">Approaching / Over</span>
          <div className="text-2xl font-black text-amber-400 mt-1">
            {countApproaching} <span className="text-rose-400">/ {countOverBudget}</span>
          </div>
        </div>
      </div>

      {/* Goal Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {goals.map((goal) => {
          const pct = Math.round((goal.spentAmount / goal.targetAmount) * 100);
          const isOver = goal.spentAmount > goal.targetAmount;
          const isApproaching = pct >= goal.notificationThreshold && !isOver;

          const amountDiff = Math.abs(goal.targetAmount - goal.spentAmount);

          return (
            <div
              key={goal.id}
              className={`p-5 bg-white  border rounded-2xl shadow-xs space-y-4 transition ${
                isOver
                  ? 'border-rose-300  bg-rose-50/10'
                  : isApproaching
                  ? 'border-amber-300  bg-amber-50/10'
                  : 'border-slate-200 '
              }`}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-sm text-slate-900  flex items-center gap-1.5">
                    {goal.name}
                  </h3>
                  <p className="text-[11px] text-slate-400">{goal.frequency} Budget</p>
                </div>

                {/* Status Badge */}
                <div className="flex items-center gap-2">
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

                  {/* Per-goal Notification Toggle */}
                  <button
                    onClick={() => toggleGoalMute(goal.id)}
                    className="p-1 rounded text-slate-400 hover:text-slate-900 :text-white"
                    title={goal.muted ? 'Unmute Alerts' : 'Mute Alerts'}
                  >
                    {goal.muted ? (
                      <BellOff className="w-3.5 h-3.5 text-slate-400" />
                    ) : (
                      <Bell className="w-3.5 h-3.5 text-emerald-500" />
                    )}
                  </button>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs font-bold text-slate-700 ">
                  <span>₹{goal.spentAmount.toLocaleString('en-IN')}</span>
                  <span>Target: ₹{goal.targetAmount.toLocaleString('en-IN')}</span>
                </div>

                <div className="w-full h-2.5 bg-slate-100  rounded-full overflow-hidden">
                  <div
                    className={`h-full transition-all duration-300 ${
                      isOver ? 'bg-rose-500' : isApproaching ? 'bg-amber-500' : 'bg-emerald-500'
                    }`}
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>

                <div className="flex justify-between text-[11px] text-slate-500">
                  <span>{pct}% Used</span>
                  <span>
                    {isOver
                      ? `Over by ₹${amountDiff.toLocaleString('en-IN')}`
                      : `₹${amountDiff.toLocaleString('en-IN')} Left`}
                  </span>
                </div>
              </div>

              {/* Goal 3-Month Sparkline Trend */}
              <div className="p-2.5 bg-slate-50  rounded-xl space-y-1">
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-bold uppercase">
                  <span className="flex items-center gap-1">
                    <TrendingUp className="w-3 h-3 text-emerald-500" /> 3-Month History
                  </span>
                  <span>
                    M1: ₹{goal.historySparkline[0]} | M2: ₹{goal.historySparkline[1]}
                  </span>
                </div>
              </div>

              {/* Inline Actions */}
              <div className="pt-2 border-t border-slate-100  flex items-center justify-end gap-2 text-xs">
                <button
                  onClick={() => setEditingGoal(goal)}
                  className="px-2.5 py-1 bg-slate-100  text-slate-600  rounded-lg hover:bg-slate-200 transition font-medium flex items-center gap-1"
                >
                  <Edit3 className="w-3 h-3" /> Edit
                </button>
                <button
                  onClick={() => deleteGoal(goal.id)}
                  className="px-2.5 py-1 bg-rose-50  text-rose-600 rounded-lg hover:bg-rose-100 transition font-medium flex items-center gap-1"
                >
                  <Trash2 className="w-3 h-3" /> Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Set Goal Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white  border border-slate-200  rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">Set New Category Goal</h3>
              <button onClick={() => setIsAddModalOpen(false)}>
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            <form onSubmit={handleCreateGoal} className="p-5 space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Goal Name</label>
                <input
                  type="text"
                  placeholder="e.g., Dining Out Limit"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full p-2 bg-slate-50  border border-slate-200  rounded-xl"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as TransactionCategory)}
                  className="w-full p-2 bg-slate-50  border border-slate-200  rounded-xl"
                >
                  <option value="Food & Dining">Food & Dining</option>
                  <option value="Shopping">Shopping</option>
                  <option value="Transport">Transport</option>
                  <option value="Investments & ELSS">Investments & ELSS</option>
                  <option value="Entertainment">Entertainment</option>
                  <option value="Bills & Utilities">Bills & Utilities</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Target Amount (₹)</label>
                  <input
                    type="number"
                    value={targetAmount}
                    onChange={(e) => setTargetAmount(Number(e.target.value))}
                    className="w-full p-2 bg-slate-50  border border-slate-200  rounded-xl"
                    required
                  />
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Frequency</label>
                  <select
                    value={frequency}
                    onChange={(e) => setFrequency(e.target.value as 'Monthly' | 'Weekly')}
                    className="w-full p-2 bg-slate-50  border border-slate-200  rounded-xl"
                  >
                    <option value="Monthly">Monthly</option>
                    <option value="Weekly">Weekly</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">
                  Alert Threshold (% of budget)
                </label>
                <input
                  type="number"
                  value={threshold}
                  onChange={(e) => setThreshold(Number(e.target.value))}
                  className="w-full p-2 bg-slate-50  border border-slate-200  rounded-xl"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="px-4 py-2 bg-slate-100  text-slate-600 rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-emerald-500 text-slate-950 rounded-xl font-bold"
                >
                  Create Goal
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
