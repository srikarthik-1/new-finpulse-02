import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { calculateIndianTax } from '../utils/taxCalculator';
import { generateTaxReadinessPDF } from '../utils/pdfGenerator';
import {
  FileCheck2,
  Calendar,
  Sparkles,
  HelpCircle,
  Download,
  Mail,
  CheckSquare,
  Square,
  AlertTriangle,
  Clock,
  ArrowRight,
  TrendingDown,
  ShieldCheck,
  Send,
} from 'lucide-react';

export const TaxPage: React.FC = () => {
  const {
    transactions,
    profile,
    financialYear,
    setFinancialYear,
    openWhatIsThisModal,
    openExplainableModal,
    testResendEmail,
  } = useApp();

  const [grossIncome, setGrossIncome] = useState<number>(1500000); // 15 Lakhs default salary
  const [docChecklist, setDocChecklist] = useState<Record<string, boolean>>({
    form16: true,
    ais: true,
    bankCert: false,
    elssProof: true,
    healthInsuranceReceipt: false,
  });

  const [emailSending, setEmailSending] = useState(false);
  const [emailSentStatus, setEmailSentStatus] = useState<string | null>(null);

  // Calculate Tax Result
  const taxResult = calculateIndianTax(grossIncome, transactions, financialYear);

  // Countdown to July 31
  const calculateDaysToJuly31 = () => {
    const today = new Date();
    const deadline = new Date(today.getFullYear(), 6, 31); // Month 6 = July
    if (today > deadline) {
      deadline.setFullYear(today.getFullYear() + 1);
    }
    const diffTime = Math.abs(deadline.getTime() - today.getTime());
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  const daysRemaining = calculateDaysToJuly31();

  const handleExportPDF = () => {
    generateTaxReadinessPDF(taxResult, profile, financialYear);
  };

  const handleSendEmailReport = async () => {
    setEmailSending(true);
    setEmailSentStatus(null);
    const subject = `FinPulse Tax Readiness Report FY${financialYear}`;
    const body = `
      <h2>FinPulse Tax Readiness Summary</h2>
      <p>Dear ${profile.name},</p>
      <p>Here is your estimated tax summary for FY ${financialYear}:</p>
      <ul>
        <li>Gross Income: ₹${grossIncome.toLocaleString('en-IN')}</li>
        <li>Recommended Regime: <strong>${taxResult.recommendedRegime} Regime</strong></li>
        <li>Estimated Tax Savings: ₹${taxResult.savingsAmount.toLocaleString('en-IN')}</li>
        <li>Estimated Tax Liability: ₹${(taxResult.recommendedRegime === 'Old' ? taxResult.oldRegime.totalTax : taxResult.newRegime.totalTax).toLocaleString('en-IN')}</li>
      </ul>
      <p><em>Note: This is an automated readiness estimate from FinPulse.</em></p>
    `;

    const res = await testResendEmail(profile.email, subject, body);
    setEmailSending(false);
    setEmailSentStatus(res.message);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Disclaimer Banner - Persistent at Top as mandated in PDF */}
      <div className="p-3.5 bg-amber-500/15 border border-amber-500/40 text-amber-900  rounded-2xl flex items-center justify-between text-xs font-semibold">
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600  shrink-0" />
          <span>
            FinPulse Tax Readiness Estimate — Not a certified tax filing or professional advice. Always verify with a CA.
          </span>
        </div>
        <button
          onClick={() => openWhatIsThisModal('old_vs_new')}
          className="underline font-bold text-amber-700  hover:opacity-80 shrink-0"
        >
          Regimes Guide
        </button>
      </div>

      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-bold text-slate-900  flex items-center gap-2">
              <FileCheck2 className="w-5 h-5 text-indigo-600" />
              Tax Optimization & Readiness Module
            </h2>
            <span className="px-2 py-0.5 bg-indigo-600/20 text-indigo-500 font-bold text-[10px] rounded-full uppercase border border-indigo-600/30">
              Flagship
            </span>
          </div>
          <p className="text-xs text-slate-500">
            Plain-language tax regime comparison based on your actual tagged transactions
          </p>
        </div>

        {/* Financial Year Selector + PDF Export */}
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white  border border-slate-200  rounded-xl p-1 text-xs font-bold">
            <Calendar className="w-4 h-4 text-indigo-600 ml-2 mr-1" />
            <select
              value={financialYear}
              onChange={(e) => setFinancialYear(e.target.value)}
              className="bg-transparent p-1 font-bold text-slate-900 "
            >
              <option value="2025-26">FY 2025-26 (Current)</option>
              <option value="2024-25">FY 2024-25</option>
              <option value="2023-24">FY 2023-24</option>
            </select>
          </div>

          <button
            onClick={handleExportPDF}
            className="px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-slate-950 rounded-xl text-xs font-bold flex items-center gap-2 shadow-xs transition"
          >
            <Download className="w-4 h-4" />
            Export Tax Summary PDF
          </button>
        </div>
      </div>

      {/* Gross Income Input Bar */}
      <div className="p-4 bg-white  border border-slate-200  rounded-2xl shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs">
        <div>
          <label className="block text-slate-400 font-bold uppercase tracking-wider mb-1">
            Annual Gross Salary / Income (₹)
          </label>
          <input
            type="number"
            value={grossIncome}
            onChange={(e) => setGrossIncome(Number(e.target.value))}
            className="p-2 bg-slate-50  border border-slate-200  rounded-xl text-slate-900  font-extrabold text-base w-60"
          />
        </div>

        {/* Countdown Timer Widget */}
        <div className="p-3 bg-slate-900 text-white rounded-xl border border-slate-800 flex items-center gap-3">
          <Clock className="w-5 h-5 text-indigo-500" />
          <div>
            <div className="text-[10px] text-slate-400 font-bold uppercase">July 31 Filing Deadline</div>
            <div className="text-sm font-black text-indigo-500">{daysRemaining} Days Countdown</div>
          </div>
        </div>
      </div>

      {/* Side-by-Side Regime Comparison Card (PDF Flagship Spec) */}
      <div className="p-6 bg-gradient-to-r from-slate-900 via-slate-850 to-slate-900 text-white rounded-3xl border border-slate-800 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-500 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" /> Recommended Regime Recommendation
            </div>
            <h3 className="text-2xl font-black text-white mt-1">
              Use {taxResult.recommendedRegime} Tax Regime
            </h3>
          </div>

          <div className="text-right">
            <span className="text-xs text-slate-400">Estimated Tax Savings</span>
            <div className="text-2xl font-black text-indigo-500">
              ₹{taxResult.savingsAmount.toLocaleString('en-IN')}
            </div>
          </div>
        </div>

        <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-800/60 p-3.5 rounded-xl border border-slate-700/60">
          💡 {taxResult.recommendationReason}
        </p>

        {/* Side-by-Side Comparison Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          {/* Old Regime Box */}
          <div
            className={`p-5 rounded-2xl border transition ${
              taxResult.recommendedRegime === 'Old'
                ? 'bg-emerald-950/40 border-indigo-600/80 shadow-lg shadow-indigo-600/10'
                : 'bg-slate-800/40 border-slate-700/60'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-base text-white">Old Tax Regime</h4>
              {taxResult.recommendedRegime === 'Old' && (
                <span className="text-[10px] bg-indigo-600 text-slate-950 font-black px-2 py-0.5 rounded-full uppercase">
                  Best Match
                </span>
              )}
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Standard Deduction:</span>
                <span>₹{taxResult.oldRegime.standardDeduction.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Total 80C/80D/24b Deductions:</span>
                <span className="text-indigo-500 font-bold">
                  ₹{taxResult.oldRegime.totalDeductions.toLocaleString('en-IN')}
                </span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Taxable Salary Income:</span>
                <span>₹{taxResult.oldRegime.taxableIncome.toLocaleString('en-IN')}</span>
              </div>
              <div className="pt-2 border-t border-slate-700/60 flex justify-between font-extrabold text-sm text-white">
                <span>Est. Total Tax Payable:</span>
                <span className="text-indigo-500">
                  ₹{taxResult.oldRegime.totalTax.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>

          {/* New Regime Box */}
          <div
            className={`p-5 rounded-2xl border transition ${
              taxResult.recommendedRegime === 'New'
                ? 'bg-emerald-950/40 border-indigo-600/80 shadow-lg shadow-indigo-600/10'
                : 'bg-slate-800/40 border-slate-700/60'
            }`}
          >
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-bold text-base text-white">New Tax Regime</h4>
              {taxResult.recommendedRegime === 'New' && (
                <span className="text-[10px] bg-indigo-600 text-slate-950 font-black px-2 py-0.5 rounded-full uppercase">
                  Best Match
                </span>
              )}
            </div>

            <div className="space-y-2 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Standard Deduction:</span>
                <span>₹{taxResult.newRegime.standardDeduction.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Deductions Allowed:</span>
                <span className="text-slate-500">None (Lower Slab Rates)</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Taxable Salary Income:</span>
                <span>₹{taxResult.newRegime.taxableIncome.toLocaleString('en-IN')}</span>
              </div>
              <div className="pt-2 border-t border-slate-700/60 flex justify-between font-extrabold text-sm text-white">
                <span>Est. Total Tax Payable:</span>
                <span className="text-indigo-500">
                  ₹{taxResult.newRegime.totalTax.toLocaleString('en-IN')}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Deduction Category Cards (80C, 80D, 24b, 80G, 80TTA) - Styled like Goals Progress Bars! */}
      <div className="p-5 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-900 ">
            Tax Deduction Limits & Progress (Old Regime)
          </h3>
          <span className="text-xs text-slate-400">Auto-calculated from your tagged spends</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              key: '80C',
              name: 'Section 80C (ELSS / PPF)',
              spent: taxResult.oldRegime.sec80CDeduction,
              limit: 150000,
            },
            {
              key: '80D',
              name: 'Section 80D (Health Insurance)',
              spent: taxResult.oldRegime.sec80DDeduction,
              limit: 25000,
            },
            {
              key: '24b',
              name: 'Section 24(b) (Home Loan Interest)',
              spent: taxResult.oldRegime.sec24bDeduction,
              limit: 200000,
            },
            {
              key: '80G',
              name: 'Section 80G (Donations)',
              spent: taxResult.oldRegime.sec80GDeduction,
              limit: 50000,
            },
            {
              key: '80TTA',
              name: 'Section 80TTA (Savings Interest)',
              spent: taxResult.oldRegime.sec80TTADeduction,
              limit: 10000,
            },
          ].map((item) => {
            const pct = Math.round((item.spent / item.limit) * 100);
            const remainingRoom = Math.max(0, item.limit - item.spent);

            return (
              <div
                key={item.key}
                className="p-4 bg-slate-50  border border-slate-200  rounded-xl space-y-2.5"
              >
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-900  flex items-center gap-1.5">
                    {item.name}
                    <button
                      onClick={() => openWhatIsThisModal(item.key)}
                      className="text-slate-400 hover:text-indigo-600"
                      title="What is this?"
                    >
                      <HelpCircle className="w-3.5 h-3.5" />
                    </button>
                  </span>
                </div>

                <div className="w-full h-2.5 bg-slate-200  rounded-full overflow-hidden">
                  <div
                    className="h-full bg-indigo-600 transition-all duration-300"
                    style={{ width: `${Math.min(pct, 100)}%` }}
                  />
                </div>

                <div className="flex justify-between text-[11px] text-slate-500 font-semibold">
                  <span>
                    ₹{item.spent.toLocaleString('en-IN')} used of ₹{item.limit.toLocaleString('en-IN')}
                  </span>
                  <span className="text-indigo-700 font-bold">
                    ₹{remainingRoom.toLocaleString('en-IN')} Room Left
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Actionable Deduction Opportunity Tips */}
      <div className="p-5 bg-indigo-50  border border-indigo-200  rounded-2xl space-y-3">
        <h3 className="text-xs font-bold text-indigo-900  uppercase tracking-wider flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-indigo-700 " />
          Actionable Tax Optimization Nudges
        </h3>

        <div className="space-y-2 text-xs text-indigo-950 ">
          {150000 - taxResult.oldRegime.sec80CDeduction > 0 && (
            <div className="p-3 bg-white  rounded-xl border border-indigo-200  flex items-center justify-between">
              <span>
                💡 You have ₹{(150000 - taxResult.oldRegime.sec80CDeduction).toLocaleString('en-IN')} of room left in Section 80C. Investments in ELSS Mutual Funds before March 31 could reduce your tax by up to ₹{( (150000 - taxResult.oldRegime.sec80CDeduction) * 0.208 ).toLocaleString('en-IN')}!
              </span>
            </div>
          )}

          {25000 - taxResult.oldRegime.sec80DDeduction > 0 && (
            <div className="p-3 bg-white  rounded-xl border border-indigo-200  flex items-center justify-between">
              <span>
                🏥 Health Insurance 80D: Buying a health policy for parents can unlock up to ₹25,000 in additional deductions.
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Document Checklist & Email Report trigger */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Document Checklist */}
        <div className="p-5 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4">
          <h3 className="text-sm font-bold text-slate-900 ">
            Tax Filing Readiness Document Checklist
          </h3>

          <div className="space-y-2.5 text-xs">
            {[
              { id: 'form16', label: 'Form 16 from Employer' },
              { id: 'ais', label: 'Annual Information Statement (AIS / TIS)' },
              { id: 'bankCert', label: 'Bank Savings Interest Certificate (80TTA)' },
              { id: 'elssProof', label: 'ELSS / PPF Mutual Fund Investment Proof (80C)' },
              { id: 'healthInsuranceReceipt', label: 'Health Insurance Premium Receipts (80D)' },
            ].map((doc) => (
              <div
                key={doc.id}
                onClick={() =>
                  setDocChecklist({ ...docChecklist, [doc.id]: !docChecklist[doc.id] })
                }
                className="p-3 bg-slate-50  rounded-xl flex items-center justify-between cursor-pointer"
              >
                <span className="font-semibold text-slate-800 ">
                  {doc.label}
                </span>
                {docChecklist[doc.id] ? (
                  <CheckSquare className="w-4 h-4 text-indigo-600" />
                ) : (
                  <Square className="w-4 h-4 text-slate-400" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Send Email Readiness Report via Resend */}
        <div className="p-5 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900  flex items-center gap-2">
              <Mail className="w-4 h-4 text-indigo-600" />
              Email Tax Readiness Report (Resend API)
            </h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Send a copy of your calculated Tax Readiness Summary directly to your registered email ({profile.email}) or your Chartered Accountant (CA).
            </p>

            {emailSentStatus && (
              <div className="p-3 bg-indigo-50  text-indigo-900  rounded-xl text-xs font-bold">
                {emailSentStatus}
              </div>
            )}
          </div>

          <button
            onClick={handleSendEmailReport}
            disabled={emailSending}
            className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition"
          >
            <Send className="w-4 h-4" />
            {emailSending ? 'Sending Email via Resend...' : 'Email Tax Report to Me'}
          </button>
        </div>
      </div>
    </div>
  );
};
