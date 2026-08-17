import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SmsLog, TransactionCategory } from '../types';
import {
  MessageSquare,
  ShieldCheck,
  CheckCircle2,
  AlertCircle,
  AlertTriangle,
  HelpCircle,
  Plus,
  Trash2,
  X,
  Play,
  RotateCcw,
  Smartphone,
  Bell,
  Sparkles,
  Info
} from 'lucide-react';

export const AlertsPage: React.FC = () => {
  const {
    smsLogs,
    updateSmsStatus,
    approvedSenders,
    addSmsSender,
    removeSmsSender,
    simulateIncomingSms,
    alerts,
    markAlertRead
  } = useApp();

  const [activeTab, setActiveTab] = useState<'insights' | 'sms'>('insights');
  const [newSender, setNewSender] = useState('');
  const [correctingSms, setCorrectingSms] = useState<SmsLog | null>(null);
  const [correctCategory, setCorrectCategory] = useState<TransactionCategory>('Food & Dining');

  const handleAddSender = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSender) {
      addSmsSender(newSender);
      setNewSender('');
    }
  };

  const festivalAlerts = alerts.filter(a => a.type === 'festival' || a.type === 'insight');
  const systemAlerts = alerts.filter(a => a.type !== 'festival' && a.type !== 'insight');

  const renderAlertIcon = (type: string, severity: string) => {
    if (type === 'festival' || type === 'insight') return <Sparkles className="w-5 h-5 text-indigo-500" />;
    if (severity === 'danger') return <AlertTriangle className="w-5 h-5 text-rose-500" />;
    if (severity === 'warning') return <AlertCircle className="w-5 h-5 text-amber-500" />;
    return <Info className="w-5 h-5 text-sky-500" />;
  };

  const renderAlertCard = (alert: any) => {
    let bgClass = "bg-white border-slate-200";
    if (alert.severity === 'danger') bgClass = "bg-rose-50 border-rose-100";
    if (alert.severity === 'warning') bgClass = "bg-amber-50 border-amber-100";
    if (alert.type === 'festival' || alert.type === 'insight') bgClass = "bg-indigo-50 border-indigo-100";

    return (
      <div key={alert.id} className={`p-5 border rounded-2xl shadow-xs space-y-3 relative ${bgClass}`}>
        {!alert.read && (
          <div className="absolute top-5 right-5 w-2 h-2 rounded-full bg-emerald-500" />
        )}
        <div className="flex items-start gap-4">
          <div className={`p-2 rounded-xl bg-white shadow-sm shrink-0`}>
            {renderAlertIcon(alert.type, alert.severity)}
          </div>
          <div className="space-y-1 text-xs">
            <h4 className="font-bold text-slate-900 text-sm">{alert.title}</h4>
            <p className="text-slate-600 leading-relaxed text-[13px]">{alert.message}</p>
            <div className="pt-2 flex items-center justify-between">
              <span className="text-slate-400 font-medium">{alert.date}</span>
              {!alert.read && (
                <button 
                  onClick={() => markAlertRead(alert.id)}
                  className="text-emerald-600 font-bold hover:text-emerald-700"
                >
                  Mark as Read
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Bell className="w-6 h-6 text-emerald-500" />
            Alerts & AI Insights
          </h1>
          <p className="text-sm text-slate-500 mt-1">
            Smart budgeting insights, festive tracking, and system alerts.
          </p>
        </div>

        <div className="flex bg-slate-200/60 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('insights')}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition ${
              activeTab === 'insights'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Smart Insights
          </button>
          <button
            onClick={() => setActiveTab('sms')}
            className={`px-4 py-2 text-sm font-bold rounded-lg transition ${
              activeTab === 'sms'
                ? 'bg-white text-slate-900 shadow-sm'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            Raw SMS Logs
          </button>
        </div>
      </div>

      {activeTab === 'insights' && (
        <div className="space-y-8 animate-in fade-in duration-300">
          {/* AI Festival & Trends */}
          <div className="space-y-4">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-indigo-500" />
              Festive & Behavioral Insights
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {festivalAlerts.map(renderAlertCard)}
              {festivalAlerts.length === 0 && (
                <p className="text-sm text-slate-400">No new insights generated yet.</p>
              )}
            </div>
          </div>

          {/* Budget & System Warnings */}
          <div className="space-y-4 pt-4 border-t border-slate-200">
            <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-rose-500" />
              Budget & System Alerts
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {systemAlerts.map(renderAlertCard)}
              {systemAlerts.length === 0 && (
                <p className="text-sm text-slate-400">All good! No system alerts.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === 'sms' && (
        <div className="space-y-6 animate-in fade-in duration-300">
          <div className="p-4 bg-emerald-50 border border-emerald-200 rounded-2xl flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="text-xs text-emerald-900 space-y-1">
              <span className="font-bold uppercase tracking-wider text-[10px]">
                Privacy Guarantee & Local Storage Policy
              </span>
              <p className="leading-relaxed">
                SMS access is one of the most sensitive Android permissions. This page is transparent — message contents are parsed entirely on-device to extract amount & merchant, and raw text is never transmitted to external cloud servers.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Parsed SMS Log Table */}
            <div className="lg:col-span-2 p-5 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-slate-900">
                  Parsed SMS Activity Log ({smsLogs.length})
                </h3>
                <span className="text-xs text-slate-400">Automatic On-Device Matching</span>
              </div>
              <div className="divide-y divide-slate-100">
                {smsLogs.map((sms) => (
                  <div key={sms.id} className="py-3.5 space-y-2">
                    <div className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-700 font-bold rounded">
                          {sms.sender}
                        </span>
                        <span className="text-slate-400">{sms.date}</span>
                      </div>
                      {/* Parse Status Badge */}
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                          sms.status === 'matched'
                            ? 'bg-emerald-100 text-emerald-800'
                            : sms.status === 'unmatched'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {sms.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 font-mono bg-slate-50 p-2.5 rounded-xl border border-slate-100 leading-relaxed">
                      "{sms.rawMessage}"
                    </p>
                    {/* Extracted Details & Actions */}
                    <div className="flex items-center justify-between text-xs pt-1">
                      <div className="flex items-center gap-3">
                        {sms.extractedAmount && (
                          <span className="font-extrabold text-slate-900">
                            Extracted: ₹{sms.extractedAmount.toLocaleString('en-IN')}
                          </span>
                        )}
                        {sms.extractedMerchant && (
                          <span className="text-slate-500 font-semibold">
                            @ {sms.extractedMerchant}
                          </span>
                        )}
                      </div>
                      {/* Manual Correction Button */}
                      {sms.status === 'unmatched' && (
                        <button
                          onClick={() => {
                            setCorrectingSms(sms);
                            setCorrectCategory('Food & Dining');
                          }}
                          className="px-2.5 py-1 bg-emerald-500 text-slate-950 rounded-lg font-bold text-[11px] flex items-center gap-1 shadow-xs hover:bg-emerald-400"
                        >
                          <RotateCcw className="w-3 h-3" />
                          Convert to Transaction
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Sender List Manager */}
            <div className="space-y-5">
              <div className="p-5 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-4">
                <h3 className="text-sm font-bold text-slate-900">
                  Approved Bank Senders
                </h3>
                <p className="text-xs text-slate-400">
                  Only SMS messages from these bank codes will be processed for financial extraction.
                </p>
                <form onSubmit={handleAddSender} className="flex gap-2 text-xs">
                  <input
                    type="text"
                    placeholder="Sender ID (e.g. AXISBK)"
                    value={newSender}
                    onChange={(e) => setNewSender(e.target.value)}
                    className="flex-1 p-2 bg-slate-50 border border-slate-200 rounded-xl uppercase font-bold"
                  />
                  <button
                    type="submit"
                    className="px-3 py-2 bg-emerald-500 text-slate-950 rounded-xl font-bold"
                  >
                    Add
                  </button>
                </form>
                <div className="space-y-1.5 pt-2">
                  {approvedSenders.map((sender) => (
                    <div
                      key={sender}
                      className="p-2.5 bg-slate-50 rounded-xl flex items-center justify-between text-xs font-bold text-slate-800"
                    >
                      <span className="flex items-center gap-2">
                        <Smartphone className="w-3.5 h-3.5 text-emerald-500" />
                        {sender}
                      </span>
                      <button
                        onClick={() => removeSmsSender(sender)}
                        className="p-1 text-slate-400 hover:text-rose-500"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Manual Correction Modal */}
          {correctingSms && (
            <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-xs p-4 animate-in fade-in">
              <div className="bg-white border border-slate-200 rounded-2xl shadow-2xl max-w-md w-full overflow-hidden">
                <div className="p-4 bg-slate-900 text-white flex items-center justify-between">
                  <h3 className="font-bold text-sm">Convert Misparsed SMS to Transaction</h3>
                  <button onClick={() => setCorrectingSms(null)}>
                    <X className="w-4 h-4 text-slate-400" />
                  </button>
                </div>
                <div className="p-5 space-y-4 text-xs">
                  <p className="text-slate-600 font-mono bg-slate-50 p-2.5 rounded-xl">
                    "{correctingSms.rawMessage}"
                  </p>
                  <div>
                    <label className="block text-slate-400 font-semibold mb-1">Assign Category</label>
                    <select
                      value={correctCategory}
                      onChange={(e) => setCorrectCategory(e.target.value as TransactionCategory)}
                      className="w-full p-2 bg-slate-50 border border-slate-200 rounded-xl text-slate-900"
                    >
                      <option value="Food & Dining">Food & Dining</option>
                      <option value="Shopping">Shopping</option>
                      <option value="Transport">Transport</option>
                      <option value="Bills & Utilities">Bills & Utilities</option>
                      <option value="Investments & ELSS">Investments & ELSS</option>
                    </select>
                  </div>
                  <div className="pt-2 flex justify-end gap-2">
                    <button
                      onClick={() => setCorrectingSms(null)}
                      className="px-4 py-2 bg-slate-100 text-slate-600 rounded-xl font-bold"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        updateSmsStatus(correctingSms.id, 'matched', correctCategory);
                        setCorrectingSms(null);
                      }}
                      className="px-4 py-2 bg-emerald-500 text-slate-950 rounded-xl font-bold"
                    >
                      Convert & Save
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
