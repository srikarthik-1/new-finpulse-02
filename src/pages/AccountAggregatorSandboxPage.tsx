import React, { useState } from 'react';
import { Database, ShieldCheck, CheckCircle2, Lock, Smartphone, RefreshCw, Download, ArrowRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const AccountAggregatorSandboxPage: React.FC = () => {
  const { addBulkTransactions } = useApp();

  // Sandbox Flow State
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [phoneNumber, setPhoneNumber] = useState('');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [fiData, setFiData] = useState<any[] | null>(null);

  const addLog = (msg: string) => {
    setLogs((prev) => [...prev, `[${new Date().toLocaleTimeString()}] ${msg}`]);
  };

  const handleRequestConsent = () => {
    if (!phoneNumber) return;
    setLoading(true);
    addLog(`Initiating Consent Request for ${phoneNumber} via Setu AA...`);
    
    // Simulate API Call: POST /consents
    setTimeout(() => {
      addLog('Consent Request Created. Consent ID: aa_cons_abc123');
      addLog('OTP sent to registered mobile number.');
      setLoading(false);
      setStep(2);
    }, 1500);
  };

  const handleVerifyOtp = () => {
    if (!otp) return;
    setLoading(true);
    addLog(`Verifying OTP...`);

    // Simulate API Call: POST /consents/verify
    setTimeout(() => {
      addLog('OTP Verified. Consent Approved.');
      addLog('Account linked successfully.');
      setLoading(false);
      setStep(3);
    }, 1500);
  };

  const handleFetchData = () => {
    setLoading(true);
    addLog('Requesting Financial Information (FI) from Bank (FIP)...');

    // Simulate API Call: POST /sessions & GET /fi/data
    setTimeout(() => {
      addLog('FI Data received successfully.');
      
      const mockFiDataPool = [
        // Salary & Incomes
        { merchant: 'NEFT-Salary-TechCorp', amount: 85000, type: 'income' as const, category: 'Salary' as const, source: 'online' as const, taxRelevant: true, taxSection: 'N/A' as const, note: 'AA Import - Salary' },
        { merchant: 'IMPS-Freelance-ClientA', amount: 45000, type: 'income' as const, category: 'Salary' as const, source: 'online' as const, taxRelevant: true, taxSection: 'N/A' as const, note: 'Freelance Income' },
        { merchant: 'NEFT-Dividend-ITC', amount: 1200, type: 'income' as const, category: 'Investment' as const, source: 'online' as const, taxRelevant: true, taxSection: 'N/A' as const, note: 'Dividend Income' },
        { merchant: 'UPI-Refund-Amazon', amount: 899, type: 'income' as const, category: 'Shopping' as const, source: 'online' as const, taxRelevant: false, note: 'Order Refund' },
        { merchant: 'Interest-Savings-SBIN', amount: 3500, type: 'income' as const, category: 'Investment' as const, source: 'online' as const, taxRelevant: true, taxSection: '80TTA' as const, note: 'Savings Interest' },
        
        // Tax Saving Investments (80C, 80D, etc.)
        { merchant: 'UPI-Zerodha-ELSS', amount: 15000, type: 'expense' as const, category: 'Investment' as const, source: 'online' as const, taxRelevant: true, taxSection: '80C' as const, note: 'ELSS Mutual Fund' },
        { merchant: 'NEFT-LIC-Premium', amount: 25000, type: 'expense' as const, category: 'Investment' as const, source: 'online' as const, taxRelevant: true, taxSection: '80C' as const, note: 'Life Insurance Premium' },
        { merchant: 'UPI-StarHealth-Ins', amount: 18500, type: 'expense' as const, category: 'Health & Fitness' as const, source: 'online' as const, taxRelevant: true, taxSection: '80D' as const, note: 'Family Health Insurance' },
        { merchant: 'UPI-Apollo-Pharmacy', amount: 1200, type: 'expense' as const, category: 'Health & Fitness' as const, source: 'online' as const, taxRelevant: true, taxSection: '80D' as const, note: 'Preventive Health Checkup / Meds' },
        { merchant: 'AutoDebit-PPF-PostOffice', amount: 12500, type: 'expense' as const, category: 'Investment' as const, source: 'online' as const, taxRelevant: true, taxSection: '80C' as const, note: 'PPF Contribution' },
        { merchant: 'NEFT-EPF-Voluntary', amount: 5000, type: 'expense' as const, category: 'Investment' as const, source: 'online' as const, taxRelevant: true, taxSection: '80C' as const, note: 'VPF Contribution' },
        { merchant: 'UPI-Donation-PrimeMinister', amount: 5000, type: 'expense' as const, category: 'Other' as const, source: 'online' as const, taxRelevant: true, taxSection: '80G' as const, note: 'Donation PM Cares' },
        { merchant: 'NEFT-EducationLoan-SBI', amount: 12000, type: 'expense' as const, category: 'Bills & Utilities' as const, source: 'online' as const, taxRelevant: true, taxSection: '80E' as const, note: 'Education Loan Interest' },

        // Housing & Rent
        { merchant: 'NEFT-Rent-Landlord', amount: 22000, type: 'expense' as const, category: 'Housing' as const, source: 'online' as const, taxRelevant: true, taxSection: 'HRA' as const, note: 'Monthly Rent' },
        { merchant: 'AutoDebit-HomeLoan-HDFC', amount: 45000, type: 'expense' as const, category: 'Housing' as const, source: 'online' as const, taxRelevant: true, taxSection: '80C' as const, note: 'Home Loan EMI (Principal+Interest)' },
        { merchant: 'UPI-Society-Maintenance', amount: 3500, type: 'expense' as const, category: 'Housing' as const, source: 'online' as const, taxRelevant: false, note: 'Apartment Maintenance' },
        
        // Food & Dining
        { merchant: 'UPI-Zomato-Food', amount: 450, type: 'expense' as const, category: 'Food & Dining' as const, source: 'online' as const, taxRelevant: false, note: 'AA Import - Food' },
        { merchant: 'UPI-Swiggy-Instamart', amount: 890, type: 'expense' as const, category: 'Food & Dining' as const, source: 'online' as const, taxRelevant: false, note: 'Groceries' },
        { merchant: 'POS-Starbucks-Coffee', amount: 350, type: 'expense' as const, category: 'Food & Dining' as const, source: 'online' as const, taxRelevant: false, note: 'Coffee Meeting' },
        { merchant: 'POS-Blinkit-Groceries', amount: 1200, type: 'expense' as const, category: 'Food & Dining' as const, source: 'online' as const, taxRelevant: false, note: 'Weekly Groceries' },
        { merchant: 'UPI-Local-Dhaba', amount: 250, type: 'expense' as const, category: 'Food & Dining' as const, source: 'online' as const, taxRelevant: false, note: 'Lunch' },
        
        // Shopping
        { merchant: 'POS-Myntra-Apparel', amount: 2499, type: 'expense' as const, category: 'Shopping' as const, source: 'online' as const, taxRelevant: false, note: 'Clothes' },
        { merchant: 'UPI-Amazon-Electronics', amount: 14500, type: 'expense' as const, category: 'Shopping' as const, source: 'online' as const, taxRelevant: false, note: 'New Monitor' },
        { merchant: 'POS-Dmart-Retail', amount: 4500, type: 'expense' as const, category: 'Shopping' as const, source: 'online' as const, taxRelevant: false, note: 'Monthly Supplies' },
        { merchant: 'UPI-Flipkart-Sale', amount: 899, type: 'expense' as const, category: 'Shopping' as const, source: 'online' as const, taxRelevant: false, note: 'Shoes' },

        // Travel & Transport
        { merchant: 'UPI-Uber-Ride', amount: 340, type: 'expense' as const, category: 'Travel' as const, source: 'online' as const, taxRelevant: false, note: 'Office Commute' },
        { merchant: 'UPI-Ola-Cabs', amount: 280, type: 'expense' as const, category: 'Travel' as const, source: 'online' as const, taxRelevant: false, note: 'Cab Ride' },
        { merchant: 'POS-IndianRailways-IRCTC', amount: 1850, type: 'expense' as const, category: 'Travel' as const, source: 'online' as const, taxRelevant: true, taxSection: 'LTA' as const, note: 'Train Tickets Home' },
        { merchant: 'POS-MakeMyTrip-Flight', amount: 6500, type: 'expense' as const, category: 'Travel' as const, source: 'online' as const, taxRelevant: true, taxSection: 'LTA' as const, note: 'Flight Booking' },
        { merchant: 'UPI-Petrol-Pump', amount: 2000, type: 'expense' as const, category: 'Travel' as const, source: 'online' as const, taxRelevant: false, note: 'Fuel' },

        // Bills & Utilities
        { merchant: 'UPI-Airtel-Broadband', amount: 999, type: 'expense' as const, category: 'Bills & Utilities' as const, source: 'online' as const, taxRelevant: false, note: 'Internet Bill' },
        { merchant: 'UPI-Bescom-Electricity', amount: 1450, type: 'expense' as const, category: 'Bills & Utilities' as const, source: 'online' as const, taxRelevant: false, note: 'Electricity Bill' },
        { merchant: 'AutoDebit-Netflix', amount: 649, type: 'expense' as const, category: 'Entertainment' as const, source: 'online' as const, taxRelevant: false, note: 'Subscription' },
        { merchant: 'UPI-Jio-Recharge', amount: 299, type: 'expense' as const, category: 'Bills & Utilities' as const, source: 'online' as const, taxRelevant: false, note: 'Mobile Recharge' },

        // Peer-to-Peer (P2P) & Others
        { merchant: 'UPI-Rahul-Friend', amount: 500, type: 'expense' as const, category: 'Other' as const, source: 'online' as const, taxRelevant: false, note: 'Split Dinner Bill' },
        { merchant: 'UPI-Mom-Transfer', amount: 5000, type: 'expense' as const, category: 'Other' as const, source: 'online' as const, taxRelevant: false, note: 'Sent to family' },
        { merchant: 'UPI-Ramesh-Plumber', amount: 450, type: 'expense' as const, category: 'Housing' as const, source: 'online' as const, taxRelevant: false, note: 'Plumbing fix' },
        { merchant: 'IMPS-Alice-Repayment', amount: 2000, type: 'income' as const, category: 'Other' as const, source: 'online' as const, taxRelevant: false, note: 'Alice returned money' },
        { merchant: 'UPI-BookMyShow', amount: 850, type: 'expense' as const, category: 'Entertainment' as const, source: 'online' as const, taxRelevant: false, note: 'Movie Tickets' }
      ];

      // Shuffle and pick 6-7 random transactions
      const shuffled = [...mockFiDataPool].sort(() => 0.5 - Math.random());
      const selectedCount = Math.floor(Math.random() * 2) + 6; // 6 or 7
      const selectedTxs = shuffled.slice(0, selectedCount);

      // Assign recent dates to them (within last 30 days)
      const mockFiData = selectedTxs.map(tx => {
        const randomDaysAgo = Math.floor(Math.random() * 30);
        const date = new Date(Date.now() - randomDaysAgo * 86400000).toISOString().split('T')[0];
        return { ...tx, date };
      });

      setFiData(mockFiData);
      setLoading(false);
      setStep(4);
    }, 2500);
  };

  const handleImport = () => {
    if (fiData) {
      addBulkTransactions(fiData);
      addLog('Transactions successfully injected into FinPulse Engine.');
      alert('Transactions imported successfully!');
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      <div className="flex items-center gap-3">
        <div className="p-2.5 bg-indigo-100 rounded-xl">
          <Database className="w-6 h-6 text-indigo-600" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-900">Account Aggregator Sandbox</h2>
          <p className="text-sm text-slate-500">Test the RBI AA integration flow (Setu APIs)</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Interactive Flow */}
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900">Integration Flow</h3>
            <span className="px-2 py-1 bg-amber-100 text-amber-700 text-[10px] font-bold uppercase rounded">Test Environment</span>
          </div>

          <div className="relative border-l-2 border-slate-100 pl-4 space-y-8">
            
            {/* Step 1 */}
            <div className={`relative ${step === 1 ? 'opacity-100' : 'opacity-40'}`}>
              <div className={`absolute -left-[25px] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 1 ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'}`}>1</div>
              <h4 className="text-sm font-bold text-slate-900">Initiate Consent</h4>
              <p className="text-xs text-slate-500 mb-3">Enter the user's mobile number to trigger an OTP for AA consent.</p>
              
              <div className="flex gap-2">
                <input
                  type="tel"
                  placeholder="e.g. 9876543210"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                  disabled={step !== 1 || loading}
                  className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
                />
                <button
                  onClick={handleRequestConsent}
                  disabled={step !== 1 || loading || !phoneNumber}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-lg disabled:opacity-50 transition flex items-center gap-2"
                >
                  {loading && step === 1 ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Send OTP'}
                </button>
              </div>
            </div>

            {/* Step 2 */}
            <div className={`relative ${step === 2 ? 'opacity-100' : 'opacity-40'}`}>
              <div className={`absolute -left-[25px] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 2 ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'}`}>2</div>
              <h4 className="text-sm font-bold text-slate-900">Verify OTP</h4>
              <p className="text-xs text-slate-500 mb-3">Enter the OTP received on the registered mobile number.</p>
              
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  disabled={step !== 2 || loading}
                  className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 disabled:opacity-50"
                />
                <button
                  onClick={handleVerifyOtp}
                  disabled={step !== 2 || loading || !otp}
                  className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-bold rounded-lg disabled:opacity-50 transition flex items-center gap-2"
                >
                  {loading && step === 2 ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Verify'}
                </button>
              </div>
            </div>

            {/* Step 3 */}
            <div className={`relative ${step === 3 ? 'opacity-100' : 'opacity-40'}`}>
              <div className={`absolute -left-[25px] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 3 ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'}`}>3</div>
              <h4 className="text-sm font-bold text-slate-900">Fetch Financial Data</h4>
              <p className="text-xs text-slate-500 mb-3">Request and decrypt transaction data from the bank.</p>
              
              <button
                onClick={handleFetchData}
                disabled={step !== 3 || loading}
                className="w-full px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white text-sm font-bold rounded-lg disabled:opacity-50 transition flex items-center justify-center gap-2"
              >
                {loading && step === 3 ? <RefreshCw className="w-4 h-4 animate-spin" /> : 'Fetch Transactions'}
                {!loading && step === 3 && <Download className="w-4 h-4" />}
              </button>
            </div>

            {/* Step 4 */}
            <div className={`relative ${step === 4 ? 'opacity-100' : 'opacity-40'}`}>
              <div className={`absolute -left-[25px] w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${step === 4 ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-500'}`}>4</div>
              <h4 className="text-sm font-bold text-slate-900">Import to Engine</h4>
              <p className="text-xs text-slate-500 mb-3">Inject the parsed AA data into the FinPulse transaction store.</p>
              
              <button
                onClick={handleImport}
                disabled={step !== 4 || loading}
                className="w-full px-4 py-2 bg-indigo-900 hover:bg-indigo-800 text-white text-sm font-bold rounded-lg disabled:opacity-50 transition flex items-center justify-center gap-2"
              >
                Inject Data into FinPulse <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

        {/* Logs and Output */}
        <div className="space-y-6 flex flex-col h-full">
          <div className="flex-1 p-6 bg-slate-900 rounded-2xl shadow-sm text-slate-300 font-mono text-xs overflow-y-auto max-h-80 border border-slate-800">
            <h3 className="text-slate-400 font-bold mb-4 tracking-wider flex items-center justify-between">
              API LOGS
              {loading && <RefreshCw className="w-3 h-3 text-indigo-400 animate-spin" />}
            </h3>
            {logs.length === 0 ? (
              <p className="text-slate-600 italic">No activity yet. Start the flow...</p>
            ) : (
              <div className="space-y-2">
                {logs.map((log, i) => (
                  <div key={i} className="leading-relaxed">
                    {log}
                  </div>
                ))}
              </div>
            )}
          </div>

          {fiData && (
            <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-sm">
              <h3 className="font-bold text-slate-900 mb-4 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Parsed AA Data Payload
              </h3>
              <div className="bg-slate-50 p-4 rounded-xl overflow-x-auto border border-slate-100">
                <pre className="text-[10px] text-slate-600 font-mono">
                  {JSON.stringify(fiData, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
