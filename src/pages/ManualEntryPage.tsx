import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TransactionCategory, PaymentMethod, SpendingArchetype } from '../types';
import {
  PlusCircle,
  Camera,
  Repeat,
  CheckCircle2,
  Trash2,
  Clock,
  Sparkles,
  Zap,
  Wallet,
  Receipt,
} from 'lucide-react';

export const ManualEntryPage: React.FC = () => {
  const { addTransaction, transactions, deleteTransaction } = useApp();

  // Form fields
  const [txType, setTxType] = useState<'expense' | 'income'>('expense');
  const [amount, setAmount] = useState<string>('');
  const [merchant, setMerchant] = useState<string>('');
  const [category, setCategory] = useState<TransactionCategory>('Food & Dining');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cash');
  const [date, setDate] = useState<string>(new Date().toISOString().split('T')[0]);
  const [note, setNote] = useState<string>('');
  const [isRecurring, setIsRecurring] = useState<boolean>(false);
  const [receiptPhoto, setReceiptPhoto] = useState<string | null>(null);

  const [savedSuccess, setSavedSuccess] = useState(false);

  // Quick-add presets
  const quickCategories: { label: string; cat: TransactionCategory; icon: string }[] = [
    { label: 'Food & Dining', cat: 'Food & Dining', icon: '🍽️' },
    { label: 'Transport / Auto', cat: 'Transport', icon: '🛺' },
    { label: 'Groceries / Kirana', cat: 'Shopping', icon: '🛒' },
    { label: 'Bills & Utilities', cat: 'Bills & Utilities', icon: '⚡' },
  ];

  const handleQuickAdd = (cat: TransactionCategory) => {
    setCategory(cat);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = Number(amount);
    if (!numAmount || !merchant) return;

    // Archetype auto-categorization helper
    let archetype: SpendingArchetype = 'Wants';
    if (['Housing & Rent', 'Bills & Utilities', 'Health & Fitness'].includes(category)) {
      archetype = 'Needs';
    } else if (category === 'Investments & ELSS') {
      archetype = 'Savings';
    }

    addTransaction({
      amount: numAmount,
      merchant,
      category,
      archetype,
      type: txType,
      source: 'offline', // Feeds offline analytics view!
      paymentMethod,
      date,
      note: note + (isRecurring ? ' (Recurring Cash Entry)' : ''),
      taxRelevant: category === 'Investments & ELSS' || category === 'Health & Fitness',
      taxSection: category === 'Investments & ELSS' ? '80C' : category === 'Health & Fitness' ? '80D' : 'None',
      receiptUrl: receiptPhoto || undefined,
    });

    // Reset Form
    setAmount('');
    setMerchant('');
    setNote('');
    setReceiptPhoto(null);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  // Filter today's offline entries
  const todaysOfflineEntries = transactions.filter(
    (t) => t.source === 'offline' && t.date === date
  );

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900  flex items-center gap-2">
          <PlusCircle className="w-5 h-5 text-emerald-500" />
          Manual Entry Module
        </h2>
        <p className="text-xs text-slate-500">
          Quickly log cash spends, unlinked UPI payments, and physical receipts
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Entry Form */}
        <div className="lg:col-span-2 p-6 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-5">
          {savedSuccess && (
            <div className="p-3.5 bg-emerald-500 text-slate-950 rounded-xl font-bold text-xs flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4" />
              Transaction saved! Automatically synchronized with Offline Analytics & Transaction History.
            </div>
          )}

          {/* Transaction Type Toggle */}
          <div className="flex bg-slate-100 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => {
                setTxType('expense');
                setCategory('Food & Dining');
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${txType === 'expense' ? 'bg-white text-rose-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Expense
            </button>
            <button
              type="button"
              onClick={() => {
                setTxType('income');
                setCategory('Salary & Income');
              }}
              className={`flex-1 py-2 text-xs font-bold rounded-lg transition ${txType === 'income' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Income
            </button>
          </div>

          {/* Quick Add Buttons */}
          {txType === 'expense' && (
            <div>
              <label className="block text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">
                Quick-Add Category Presets
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {quickCategories.map((q) => (
                  <button
                    type="button"
                    key={q.label}
                    onClick={() => handleQuickAdd(q.cat)}
                    className={`p-2.5 rounded-xl border text-xs font-bold flex items-center gap-2 transition ${
                      category === q.cat
                        ? 'bg-emerald-500 text-slate-950 border-emerald-500 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    <span>{q.icon}</span>
                    <span className="truncate">{q.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Amount (₹)</label>
                <input
                  type="number"
                  placeholder="e.g. 350"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl text-slate-900  font-extrabold text-base"
                  required
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Merchant / Person</label>
                <input
                  type="text"
                  placeholder="e.g. Local Kirana, Chai Stall"
                  value={merchant}
                  onChange={(e) => setMerchant(e.target.value)}
                  className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl text-slate-900  font-bold"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as TransactionCategory)}
                  className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 font-medium"
                >
                  {txType === 'expense' ? (
                    <>
                      <option value="Food & Dining">Food & Dining</option>
                      <option value="Shopping">Shopping</option>
                      <option value="Transport">Transport</option>
                      <option value="Housing & Rent">Housing & Rent</option>
                      <option value="Bills & Utilities">Bills & Utilities</option>
                      <option value="Health & Fitness">Health & Fitness</option>
                      <option value="Investments & ELSS">Investments & ELSS</option>
                      <option value="Miscellaneous">Miscellaneous</option>
                    </>
                  ) : (
                    <>
                      <option value="Salary & Income">Salary & Income</option>
                      <option value="Freelance">Freelance</option>
                      <option value="Miscellaneous">Miscellaneous</option>
                    </>
                  )}
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Payment Method</label>
                <select
                  value={paymentMethod}
                  onChange={(e) => setPaymentMethod(e.target.value as PaymentMethod)}
                  className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl text-slate-900  font-medium"
                >
                  <option value="cash">Physical Cash</option>
                  <option value="upi">UPI (Unlinked)</option>
                  <option value="other">Other / Wallet</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Date</label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl text-slate-900 "
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Note / Description</label>
              <input
                type="text"
                placeholder="Optional notes or tax reference..."
                value={note}
                onChange={(e) => setNote(e.target.value)}
                className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl text-slate-900 "
              />
            </div>

            {/* Recurring Toggle & Receipt Photo */}
            <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <label className="flex items-center gap-2 cursor-pointer text-slate-700  font-semibold">
                <input
                  type="checkbox"
                  checked={isRecurring}
                  onChange={(e) => setIsRecurring(e.target.checked)}
                  className="w-4 h-4 accent-emerald-500 rounded"
                />
                <Repeat className="w-4 h-4 text-emerald-500" />
                Mark as Recurring Expense (e.g. Cash Rent)
              </label>

              {/* Mock Receipt Upload */}
              <div className="flex items-center gap-2">
                <input
                  type="file"
                  id="receipt-upload"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) => {
                    if (e.target.files && e.target.files[0]) {
                      setReceiptPhoto(URL.createObjectURL(e.target.files[0]));
                    }
                  }}
                />
                <label
                  htmlFor="receipt-upload"
                  className="px-3 py-1.5 bg-slate-100  hover:bg-slate-200 text-slate-600  rounded-xl font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" />
                  {receiptPhoto ? 'Receipt Attached ✓' : 'Attach Receipt Photo'}
                </label>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 ">
              <button
                type="submit"
                className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl font-bold text-sm shadow-md shadow-emerald-500/20 transition"
              >
                Save Manual Entry
              </button>
            </div>
          </form>
        </div>

        {/* Today's Running List */}
        <div className="p-5 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900  flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-500" />
              Today's Session Entries
            </h3>
            <span className="text-xs font-bold text-slate-400">
              {todaysOfflineEntries.length} Items
            </span>
          </div>

          <div className="divide-y divide-slate-100  max-h-96 overflow-y-auto">
            {todaysOfflineEntries.length === 0 ? (
              <div className="p-6 text-center text-xs text-slate-400">
                No manual cash entries logged today yet.
              </div>
            ) : (
              todaysOfflineEntries.map((item) => (
                <div key={item.id} className="py-3 flex items-center justify-between">
                  <div>
                    <h5 className="text-xs font-bold text-slate-900 ">
                      {item.merchant}
                    </h5>
                    <p className="text-[11px] text-slate-400">
                      {item.category} • {item.paymentMethod.toUpperCase()}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-xs font-extrabold ${item.type === 'income' ? 'text-emerald-600' : 'text-slate-900'}`}>
                      {item.type === 'income' ? '+' : '-'}₹{item.amount.toLocaleString('en-IN')}
                    </span>
                    <button
                      onClick={() => deleteTransaction(item.id)}
                      className="p-1 text-slate-400 hover:text-rose-500"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
