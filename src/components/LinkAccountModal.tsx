import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { X, Globe, Smartphone, ShieldCheck, CheckCircle2, Loader2, Landmark } from 'lucide-react';
import { LinkedAccount, Transaction } from '../types';

interface LinkAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const LinkAccountModal: React.FC<LinkAccountModalProps> = ({ isOpen, onClose }) => {
  const { addLinkedAccounts, addBulkTransactions, profile } = useApp();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [phone, setPhone] = useState(profile.phone || '');
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [discoveredAccounts, setDiscoveredAccounts] = useState<LinkedAccount[]>([]);
  const [generatedOtp, setGeneratedOtp] = useState('');

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setPhone(profile.phone || '');
      setOtp('');
      setGeneratedOtp('');
      setLoading(false);
    }
  }, [isOpen, profile.phone]);

  if (!isOpen) return null;

  const handleDiscover = async () => {
    if (phone.length < 10) return;
    setLoading(true);
    
    // Generate a 6-digit OTP
    const newOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(newOtp);

    try {
      const res = await fetch('/api/twilio/send-sms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          to: phone.startsWith('+') ? phone : '+91' + phone.replace(/\D/g, '').slice(-10),
          message: `Your Setu Account Aggregator verification OTP is: ${newOtp}. Do not share this with anyone.`,
        })
      });
      const data = await res.json();
      console.log('Twilio response:', data);
    } catch (e) {
      console.error('Failed to send OTP', e);
    }

    setLoading(false);
    setStep(2);
  };

  const handleVerifyOtp = async () => {
    if (otp.length < 4) return;
    setLoading(true);

    if (otp !== generatedOtp) {
      alert("Invalid OTP. Please try again.");
      setLoading(false);
      return;
    }

    // Simulate AA Linking & Consent approval
    await new Promise(r => setTimeout(r, 2500));
    
    // Generate mock accounts based on the Setu sandbox persona
    const newAccounts: LinkedAccount[] = [
      {
        id: `aa-${Date.now()}-1`,
        bankName: 'Setu Sandbox Bank',
        accountType: 'Savings Account',
        accountNumberLast4: '4321',
        consentStatus: 'Active',
        consentExpiryDate: '2028-12-31',
        balance: 154200,
      },
      {
        id: `aa-${Date.now()}-2`,
        bankName: 'Fictitious Finance',
        accountType: 'Credit Card',
        accountNumberLast4: '9988',
        consentStatus: 'Active',
        consentExpiryDate: '2028-12-31',
        balance: -23400,
      }
    ];
    setDiscoveredAccounts(newAccounts);
    setLoading(false);
    setStep(3);
  };

  const handleFetchData = async () => {
    setLoading(true);
    // Simulate fetching FI Data
    await new Promise(r => setTimeout(r, 2000));
    
    addLinkedAccounts(discoveredAccounts);
    
    // Add some mock transactions from these accounts
    const mockTransactions: Omit<Transaction, 'id'>[] = [
      {
        date: new Date().toISOString().split('T')[0],
        amount: 4500,
        merchant: 'Amazon India',
        category: 'Shopping',
        archetype: 'Wants',
        type: 'expense',
        source: 'online',
        paymentMethod: 'card',
        taxRelevant: false,
        accountName: 'Fictitious Finance (*9988)',
      },
      {
        date: new Date(Date.now() - 86400000).toISOString().split('T')[0], // yesterday
        amount: 85000,
        merchant: 'Tech Innovations Ltd',
        category: 'Salary & Income',
        archetype: 'Savings',
        type: 'income',
        source: 'online',
        paymentMethod: 'bank_linked',
        taxRelevant: true,
        taxSection: 'None',
        accountName: 'Setu Sandbox Bank (*4321)',
      }
    ];
    
    addBulkTransactions(mockTransactions);
    
    setLoading(false);
    setStep(4);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50/50">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center">
              <Globe className="w-4 h-4 text-indigo-600" />
            </div>
            <h3 className="font-bold text-slate-900">Setu Account Aggregator</h3>
          </div>
          <button onClick={onClose} className="p-2 rounded-full hover:bg-slate-200 text-slate-500 transition">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div className="space-y-5 animate-in fade-in slide-in-from-right-4">
              <div className="text-center space-y-2 mb-6">
                <div className="w-16 h-16 bg-slate-100 rounded-full mx-auto flex items-center justify-center border-4 border-white shadow-sm">
                  <Landmark className="w-8 h-8 text-indigo-600" />
                </div>
                <h4 className="font-bold text-lg text-slate-900">Link Bank Accounts</h4>
                <p className="text-sm text-slate-500">
                  Connect your banks securely via Account Aggregator to auto-sync transactions and balances.
                </p>
              </div>

              <div className="space-y-4">
                <div className="relative">
                  <Smartphone className="w-5 h-5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    placeholder="Mobile Number linked to banks"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium"
                  />
                </div>
                <button
                  onClick={handleDiscover}
                  disabled={loading || phone.length < 10}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition disabled:opacity-50"
                >
                  {loading ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Discovering...</>
                  ) : (
                    'Discover Accounts'
                  )}
                </button>
              </div>
              
              <div className="flex items-center justify-center gap-1.5 text-[10px] font-bold uppercase text-slate-400 tracking-wider">
                <ShieldCheck className="w-4 h-4 text-emerald-500" />
                RBI Regulated • Secure & Encrypted
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-5 animate-in fade-in slide-in-from-right-4">
              <div className="text-center space-y-2 mb-6">
                <h4 className="font-bold text-lg text-slate-900">Verify Identity</h4>
                <p className="text-sm text-slate-500">
                  Enter the OTP sent by your Account Aggregator to {phone}.
                </p>
              </div>

              <div className="space-y-4">
                <input
                  type="text"
                  placeholder="Enter 6-digit OTP"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 font-medium tracking-widest text-center"
                />
                <button
                  onClick={handleVerifyOtp}
                  disabled={loading || otp.length < 4}
                  className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition disabled:opacity-50"
                >
                  {loading ? (
                    <><Loader2 className="w-5 h-5 animate-spin" /> Authorizing...</>
                  ) : (
                    'Verify & Link'
                  )}
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-5 animate-in fade-in slide-in-from-right-4">
              <div className="text-center space-y-2 mb-6">
                <div className="w-16 h-16 bg-emerald-100 rounded-full mx-auto flex items-center justify-center border-4 border-white shadow-sm mb-4">
                  <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                </div>
                <h4 className="font-bold text-lg text-slate-900">Accounts Linked!</h4>
                <p className="text-sm text-slate-500">
                  Successfully linked {discoveredAccounts.length} accounts.
                </p>
              </div>

              <div className="space-y-3 mb-6">
                {discoveredAccounts.map(acc => (
                  <div key={acc.id} className="p-3 bg-slate-50 border border-slate-200 rounded-xl flex justify-between items-center">
                    <div>
                      <p className="font-bold text-slate-900 text-sm">{acc.bankName}</p>
                      <p className="text-xs text-slate-500">{acc.accountType} • {acc.accountNumberLast4}</p>
                    </div>
                    <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                  </div>
                ))}
              </div>

              <button
                onClick={handleFetchData}
                disabled={loading}
                className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold flex items-center justify-center gap-2 transition disabled:opacity-50"
              >
                {loading ? (
                  <><Loader2 className="w-5 h-5 animate-spin" /> Syncing Data...</>
                ) : (
                  'Sync Transactions Now'
                )}
              </button>
            </div>
          )}

          {step === 4 && (
            <div className="text-center space-y-5 animate-in fade-in zoom-in-95">
              <div className="w-20 h-20 bg-indigo-100 rounded-full mx-auto flex items-center justify-center">
                <Globe className="w-10 h-10 text-indigo-600" />
              </div>
              <div>
                <h4 className="font-bold text-2xl text-slate-900">All Set!</h4>
                <p className="text-slate-500 mt-2">
                  Your transactions and balances have been imported successfully.
                </p>
              </div>
              <button
                onClick={onClose}
                className="w-full py-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl font-bold transition mt-4"
              >
                Go to Dashboard
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
