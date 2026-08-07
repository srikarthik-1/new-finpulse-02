import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Transaction, TransactionCategory, TaxSectionType, SourceType } from '../types';
import {
  Search,
  Download,
  Filter,
  CheckSquare,
  Square,
  Edit2,
  Trash2,
  Tag,
  Receipt,
  X,
  FileCheck2,
  Plus,
  SlidersHorizontal,
  Mail,
} from 'lucide-react';

export const TransactionsPage: React.FC = () => {
  const {
    sourceView,
    setSourceView,
    filteredTransactions,
    transactions,
    profile,
    updateTransaction,
    deleteTransaction,
    bulkUpdateCategory,
    bulkTagTaxSection,
    searchTerm,
    setSearchTerm,
    categoryFilter,
    setCategoryFilter,
    dateRangeFilter,
    setDateRangeFilter,
    amountRangeFilter,
    setAmountRangeFilter,
  } = useApp();

  // Selected for Bulk Actions
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [editingTx, setEditingTx] = useState<Transaction | null>(null);

  // Bulk action states
  const [bulkCategory, setBulkCategory] = useState<TransactionCategory | ''>('');
  const [bulkTaxSection, setBulkTaxSection] = useState<TaxSectionType | ''>('');

  // Email states
  const [isEmailing, setIsEmailing] = useState(false);
  const [emailStatus, setEmailStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  const totalPages = Math.ceil(filteredTransactions.length / itemsPerPage);
  const paginatedTxs = filteredTransactions.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  // Toggle selection
  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === paginatedTxs.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(paginatedTxs.map((t) => t.id));
    }
  };

  // Export CSV
  const handleExportCSV = () => {
    const headers = ['ID,Date,Merchant,Category,Amount,Type,Source,PaymentMethod,TaxRelevant,TaxSection,Note'];
    const rows = filteredTransactions.map((t) =>
      [
        t.id,
        t.date,
        `"${t.merchant.replace(/"/g, '""')}"`,
        t.category,
        t.amount,
        t.type,
        t.source,
        t.paymentMethod,
        t.taxRelevant ? 'Yes' : 'No',
        t.taxSection || 'None',
        `"${(t.note || '').replace(/"/g, '""')}"`,
      ].join(',')
    );

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...rows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `FinPulse_Transactions_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleEmailTransactions = async () => {
    setIsEmailing(true);
    setEmailStatus(null);
    try {
      const last5 = transactions.slice(0, 5);
      let htmlBody = '<h3>Your Last 5 Transactions:</h3><table border="1" cellpadding="5" style="border-collapse: collapse;"><tr><th>Date</th><th>Merchant</th><th>Type</th><th>Amount</th><th>Tax Tag</th></tr>';
      
      last5.forEach((t) => {
        const typeLabel = t.type === 'income' ? 'Income' : 'Expense';
        const taxTag = t.taxRelevant ? (t.taxSection || 'Yes') : 'None';
        htmlBody += `<tr><td>${t.date}</td><td>${t.merchant}</td><td>${typeLabel}</td><td>₹${t.amount}</td><td>${taxTag}</td></tr>`;
      });
      htmlBody += '</table>';
      
      const res = await fetch('/api/resend/send-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: profile.email || 'user@example.com',
          subject: 'FinPulse: Your Last 5 Transactions',
          html: htmlBody,
        }),
      });

      const data = await res.json();
      if (data.success) {
        setEmailStatus({ type: 'success', msg: data.simulated ? data.message : 'Email sent successfully!' });
      } else {
        setEmailStatus({ type: 'error', msg: data.error || 'Failed to send email' });
      }
    } catch (err: any) {
      setEmailStatus({ type: 'error', msg: err.message || 'An error occurred while sending email.' });
    } finally {
      setIsEmailing(false);
      setTimeout(() => setEmailStatus(null), 5000); // Clear message after 5 seconds
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header & Search Bar */}
      <div className="p-5 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900  flex items-center gap-2">
              <Receipt className="w-5 h-5 text-emerald-500" />
              Unified Transaction History
            </h2>
            <p className="text-xs text-slate-500">
              Chronological log of Online (Bank-Linked) and Offline (Cash) transactions. Note: Person-to-Person (P2P) transfers like bill splits, loan repayments, and rent are categorized under the "Person-to-Person" category.
            </p>
          </div>

          <div className="flex gap-2 items-center">
            {emailStatus && (
              <span className={`text-[10px] font-bold px-2 py-1 rounded ${emailStatus.type === 'success' ? 'bg-emerald-100 text-emerald-700' : 'bg-rose-100 text-rose-700'}`}>
                {emailStatus.msg}
              </span>
            )}
            <button
              onClick={handleEmailTransactions}
              disabled={isEmailing}
              className={`px-4 py-2 bg-indigo-500 hover:bg-indigo-400 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition shrink-0 ${isEmailing ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              <Mail className="w-4 h-4" />
              {isEmailing ? 'Sending...' : 'Email Last 5'}
            </button>
            <button
              onClick={handleExportCSV}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition shrink-0"
            >
              <Download className="w-4 h-4" />
              Export CSV ({filteredTransactions.length})
            </button>
          </div>
        </div>

        {/* Combinable Search & Filters Row */}
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
          {/* Free text search */}
          <div className="relative sm:col-span-2">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Search merchant, category, note..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 bg-slate-50  border border-slate-200  rounded-xl text-slate-900 "
            />
          </div>

          {/* Category Filter */}
          <div>
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              className="w-full p-2 bg-slate-50  border border-slate-200  rounded-xl text-slate-900  font-medium"
            >
              <option value="All">All Categories</option>
              <option value="Food & Dining">Food & Dining</option>
              <option value="Shopping">Shopping</option>
              <option value="Transport">Transport</option>
              <option value="Housing & Rent">Housing & Rent</option>
              <option value="Bills & Utilities">Bills & Utilities</option>
              <option value="Investments & ELSS">Investments & ELSS (80C)</option>
              <option value="Health & Fitness">Health & Fitness (80D)</option>
              <option value="Salary & Income">Salary & Income</option>
            </select>
          </div>

          {/* Source Filter Switcher */}
          <div className="flex items-center bg-slate-100  p-1 rounded-xl">
            {(['combined', 'online', 'offline'] as SourceType[]).map((src) => (
              <button
                key={src}
                onClick={() => setSourceView(src)}
                className={`flex-1 py-1 rounded-lg font-bold capitalize text-[11px] transition ${
                  sourceView === src ? 'bg-white  text-slate-900  shadow-xs' : 'text-slate-500'
                }`}
              >
                {src}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Bulk Actions Bar (Shown when items selected) */}
      {selectedIds.length > 0 && (
        <div className="p-4 bg-emerald-950 text-white border border-emerald-500/40 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3 animate-in fade-in duration-150">
          <div className="text-xs font-bold text-emerald-400 flex items-center gap-2">
            <CheckSquare className="w-4 h-4 text-emerald-400" />
            {selectedIds.length} transactions selected
          </div>

          <div className="flex items-center gap-2 text-xs flex-wrap">
            {/* Bulk Category Change */}
            <select
              value={bulkCategory}
              onChange={(e) => {
                const cat = e.target.value as TransactionCategory;
                setBulkCategory(cat);
                if (cat) {
                  bulkUpdateCategory(selectedIds, cat);
                  setSelectedIds([]);
                  setBulkCategory('');
                }
              }}
              className="p-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white"
            >
              <option value="">Re-categorize All...</option>
              <option value="Food & Dining">Food & Dining</option>
              <option value="Shopping">Shopping</option>
              <option value="Transport">Transport</option>
              <option value="Investments & ELSS">Investments & ELSS</option>
            </select>

            {/* Bulk Tax Tag */}
            <select
              value={bulkTaxSection}
              onChange={(e) => {
                const sec = e.target.value as TaxSectionType;
                setBulkTaxSection(sec);
                if (sec) {
                  bulkTagTaxSection(selectedIds, sec, sec !== 'None');
                  setSelectedIds([]);
                  setBulkTaxSection('');
                }
              }}
              className="p-1.5 bg-slate-900 border border-slate-700 rounded-lg text-white"
            >
              <option value="">Tag Tax Section...</option>
              <option value="80C">Section 80C</option>
              <option value="80D">Section 80D</option>
              <option value="24b">Section 24(b)</option>
              <option value="None">Remove Tax Tag</option>
            </select>

            <button
              onClick={() => setSelectedIds([])}
              className="p-1.5 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg"
            >
              Deselect
            </button>
          </div>
        </div>
      )}

      {/* Transactions Table / List */}
      <div className="bg-white  border border-slate-200  rounded-2xl shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50  text-slate-500 font-bold uppercase tracking-wider border-b border-slate-100 ">
              <tr>
                <th className="p-3.5 w-10 text-center">
                  <button onClick={toggleSelectAll}>
                    {selectedIds.length > 0 && selectedIds.length === paginatedTxs.length ? (
                      <CheckSquare className="w-4 h-4 text-emerald-500" />
                    ) : (
                      <Square className="w-4 h-4 text-slate-400" />
                    )}
                  </button>
                </th>
                <th className="p-3.5">Source & Date</th>
                <th className="p-3.5">Merchant</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Tax Tag</th>
                <th className="p-3.5 text-right">Amount</th>
                <th className="p-3.5 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 ">
              {paginatedTxs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    No transactions match the selected filters.
                  </td>
                </tr>
              ) : (
                paginatedTxs.map((tx) => {
                  const isSelected = selectedIds.includes(tx.id);
                  return (
                    <tr
                      key={tx.id}
                      className={`hover:bg-slate-50 :bg-slate-800/50 transition ${
                        isSelected ? 'bg-emerald-50/50 ' : ''
                      }`}
                    >
                      <td className="p-3.5 text-center">
                        <button onClick={() => toggleSelect(tx.id)}>
                          {isSelected ? (
                            <CheckSquare className="w-4 h-4 text-emerald-500" />
                          ) : (
                            <Square className="w-4 h-4 text-slate-400" />
                          )}
                        </button>
                      </td>
                      <td className="p-3.5">
                        <div className="flex items-center gap-2">
                          <span
                            className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                              tx.source === 'online'
                                ? 'bg-blue-100 text-blue-700  '
                                : 'bg-amber-100 text-amber-700  '
                            }`}
                          >
                            {tx.source}
                          </span>
                          <span className="text-slate-500  font-medium">
                            {tx.date}
                          </span>
                        </div>
                      </td>
                      <td className="p-3.5 font-bold text-slate-900 ">
                        {tx.merchant}
                        {tx.note && <div className="text-[10px] font-normal text-slate-400">{tx.note}</div>}
                      </td>
                      <td className="p-3.5 font-semibold text-slate-700 ">
                        {tx.category}
                      </td>
                      <td className="p-3.5">
                        {tx.taxRelevant ? (
                          <span className="px-2 py-0.5 bg-emerald-100  text-emerald-700  rounded font-bold text-[10px]">
                            {tx.taxSection || 'Tax Relevant'}
                          </span>
                        ) : (
                          <span className="text-slate-400 text-[10px]">None</span>
                        )}
                      </td>
                      <td
                        className={`p-3.5 text-right font-extrabold ${
                          tx.type === 'income' ? 'text-emerald-600' : 'text-slate-900 '
                        }`}
                      >
                        {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString('en-IN')}
                      </td>
                      <td className="p-3.5 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <button
                            onClick={() => setEditingTx(tx)}
                            className="p-1 text-slate-400 hover:text-emerald-500"
                            title="Edit Transaction Detail"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => deleteTransaction(tx.id)}
                            className="p-1 text-slate-400 hover:text-rose-500"
                            title="Delete"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Footer */}
        {totalPages > 1 && (
          <div className="p-4 border-t border-slate-100  flex items-center justify-between text-xs text-slate-500">
            <span>
              Page {currentPage} of {totalPages}
            </span>
            <div className="flex gap-1">
              <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => p - 1)}
                className="px-3 py-1 bg-slate-100  rounded disabled:opacity-50"
              >
                Prev
              </button>
              <button
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => p + 1)}
                className="px-3 py-1 bg-slate-100  rounded disabled:opacity-50"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Transaction Detail Edit Modal */}
      {editingTx && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in">
          <div className="bg-white  border border-slate-200  rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
            <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
              <h3 className="font-bold text-sm">Edit Transaction Detail</h3>
              <button onClick={() => setEditingTx(null)}>
                <X className="w-4 h-4 text-slate-400" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Merchant Name</label>
                <input
                  type="text"
                  value={editingTx.merchant}
                  onChange={(e) => setEditingTx({ ...editingTx, merchant: e.target.value })}
                  className="w-full p-2 bg-slate-50  border border-slate-200  rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Category</label>
                  <select
                    value={editingTx.category}
                    onChange={(e) =>
                      setEditingTx({ ...editingTx, category: e.target.value as TransactionCategory })
                    }
                    className="w-full p-2 bg-slate-50  border border-slate-200  rounded-xl"
                  >
                    <option value="Food & Dining">Food & Dining</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Transport">Transport</option>
                    <option value="Housing & Rent">Housing & Rent</option>
                    <option value="Investments & ELSS">Investments & ELSS</option>
                    <option value="Health & Fitness">Health & Fitness</option>
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 font-semibold mb-1">Amount (₹)</label>
                  <input
                    type="number"
                    value={editingTx.amount}
                    onChange={(e) => setEditingTx({ ...editingTx, amount: Number(e.target.value) })}
                    className="w-full p-2 bg-slate-50  border border-slate-200  rounded-xl"
                  />
                </div>
              </div>

              {/* Tax relevance tagging */}
              <div className="p-3 bg-emerald-50  border border-emerald-200  rounded-xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-emerald-800 ">
                    Tax Deduction Relevance
                  </span>
                  <input
                    type="checkbox"
                    checked={editingTx.taxRelevant}
                    onChange={(e) =>
                      setEditingTx({ ...editingTx, taxRelevant: e.target.checked })
                    }
                    className="w-4 h-4 accent-emerald-500"
                  />
                </div>

                {editingTx.taxRelevant && (
                  <div>
                    <label className="block text-[11px] text-slate-500 mb-1">Tax Section</label>
                    <select
                      value={editingTx.taxSection || '80C'}
                      onChange={(e) =>
                        setEditingTx({ ...editingTx, taxSection: e.target.value as TaxSectionType })
                      }
                      className="w-full p-1.5 bg-white  border border-slate-200  rounded-lg"
                    >
                      <option value="80C">Section 80C (ELSS / PPF / LIC)</option>
                      <option value="80D">Section 80D (Health Insurance)</option>
                      <option value="24b">Section 24(b) (Home Loan Interest)</option>
                      <option value="80G">Section 80G (Charitable Donation)</option>
                      <option value="80TTA">Section 80TTA (Savings Interest)</option>
                    </select>
                  </div>
                )}
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Note / Description</label>
                <input
                  type="text"
                  value={editingTx.note || ''}
                  onChange={(e) => setEditingTx({ ...editingTx, note: e.target.value })}
                  className="w-full p-2 bg-slate-50  border border-slate-200  rounded-xl"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  onClick={() => setEditingTx(null)}
                  className="px-4 py-2 bg-slate-100  text-slate-600  rounded-xl font-bold"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    updateTransaction(editingTx.id, editingTx);
                    setEditingTx(null);
                  }}
                  className="px-4 py-2 bg-emerald-500 text-slate-950 rounded-xl font-bold"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
