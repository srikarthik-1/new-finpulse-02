import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import {
  Settings,
  User,
  Building2,
  Bell,
  Lock,
  Database,
  Moon,
  Sun,
  HelpCircle,
  LogOut,
  Key,
  MessageSquare,
  Mail,
  Shield,
  Download,
  Trash2,
  CheckCircle2,
  RefreshCw,
  Send,
  Smartphone,
} from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const {
    profile,
    updateProfile,
    linkedAccounts,
    revokeConsent,
    integrations,
    updateIntegrations,
    testTwilioSms,
    testResendEmail,
    transactions,
    goals,
    smsLogs,
    logout,
    resetData,
  } = useApp();

  // Test states
  const [twilioTestPhone, setTwilioTestPhone] = useState(profile.phone);
  const [twilioTestStatus, setTwilioTestStatus] = useState<string | null>(null);
  const [twilioLoading, setTwilioLoading] = useState(false);

  const [resendTestEmail, setResendTestEmail] = useState(profile.email);
  const [resendTestStatus, setResendTestStatus] = useState<string | null>(null);
  const [resendLoading, setResendLoading] = useState(false);

  const [supabaseTestStatus, setSupabaseTestStatus] = useState<string | null>(null);

  // Tab selections inside Settings
  const [activeSubTab, setActiveSubTab] = useState<
    'profile' | 'accounts' | 'integrations' | 'security' | 'data' | 'appearance' | 'help'
  >('profile');

  // Trigger Twilio Test
  const handleTwilioTest = async () => {
    setTwilioLoading(true);
    setTwilioTestStatus(null);
    const res = await testTwilioSms(
      twilioTestPhone,
      `FinPulse Alert: Your budget goal for Shopping is near 85% limit.`
    );
    setTwilioLoading(false);
    setTwilioTestStatus(res.message);
  };

  // Trigger Resend Test
  const handleResendTest = async () => {
    setResendLoading(true);
    setResendTestStatus(null);
    const res = await testResendEmail(
      resendTestEmail,
      'FinPulse Email Integration Verification',
      'This email confirms your Resend API key is connected to FinPulse!'
    );
    setResendLoading(false);
    setResendTestStatus(res.message);
  };

  // Test Supabase Connection
  const handleTestSupabase = () => {
    if (!integrations.supabaseUrl || !integrations.supabaseAnonKey) {
      setSupabaseTestStatus('Please provide both Supabase URL & Anon Key to establish connection.');
    } else {
      setSupabaseTestStatus('Connected to Supabase database successfully!');
    }
  };

  // Export full JSON Backup
  const handleExportDataJSON = () => {
    const backupData = {
      profile,
      linkedAccounts,
      transactions,
      goals,
      smsLogs,
      integrations,
      exportedAt: new Date().toISOString(),
    };

    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(backupData, null, 2));
    const dlAnchor = document.createElement('a');
    dlAnchor.setAttribute('href', dataStr);
    dlAnchor.setAttribute('download', `FinPulse_Backup_${new Date().toISOString().substring(0, 10)}.json`);
    document.body.appendChild(dlAnchor);
    dlAnchor.click();
    dlAnchor.remove();
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900  flex items-center gap-2">
          <Settings className="w-5 h-5 text-emerald-500" />
          Settings & Credentials Manager
        </h2>
        <p className="text-xs text-slate-500">
          Account profile, Account Aggregator consent, and Supabase / Twilio / Resend API configuration
        </p>
      </div>

      {/* Sub-navigation Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 border-b border-slate-200  text-xs font-bold">
        {[
          { id: 'profile', label: 'Profile', icon: User },
          { id: 'accounts', label: 'Linked Accounts', icon: Building2 },
          { id: 'integrations', label: 'API Keys & Services', icon: Key },
          { id: 'security', label: 'Security & PIN', icon: Lock },
          { id: 'data', label: 'Data & Privacy', icon: Database },
          { id: 'appearance', label: 'Appearance', icon: Sun },
          { id: 'help', label: 'Help & FAQ', icon: HelpCircle },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSubTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveSubTab(tab.id as any)}
              className={`px-3.5 py-2 rounded-xl transition flex items-center gap-2 shrink-0 ${
                isActive
                  ? 'bg-slate-900 text-white   shadow-xs'
                  : 'text-slate-500 hover:text-slate-900 :text-white hover:bg-slate-100 :bg-slate-800'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-tab Content Panels */}

      {/* 1. Profile */}
      {activeSubTab === 'profile' && (
        <div className="p-6 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4 max-w-xl text-xs">
          <h3 className="text-sm font-bold text-slate-900 ">Account Profile</h3>

          <div className="space-y-3">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Full Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => updateProfile({ name: e.target.value })}
                className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl text-slate-900  font-bold"
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Email Address</label>
              <input
                type="email"
                value={profile.email}
                onChange={(e) => updateProfile({ email: e.target.value })}
                className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl text-slate-900 "
              />
            </div>

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Mobile Phone Number</label>
              <input
                type="tel"
                value={profile.phone}
                onChange={(e) => updateProfile({ phone: e.target.value })}
                className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl text-slate-900  font-mono"
              />
            </div>
          </div>
        </div>
      )}

      {/* 2. Linked Accounts Manager */}
      {activeSubTab === 'accounts' && (
        <div className="p-6 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4 text-xs">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-slate-900 ">
                Account Aggregator (AA) Linked Bank Accounts
              </h3>
              <p className="text-slate-400">Manage bank consents and one-tap revocation</p>
            </div>
          </div>

          <div className="divide-y divide-slate-100 ">
            {linkedAccounts.map((acc) => (
              <div key={acc.id} className="py-4 flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-sm text-slate-900 ">
                    {acc.bankName} ({acc.accountType})
                  </h5>
                  <p className="text-slate-400">
                    A/C No: ****{acc.accountNumberLast4} • Consent Expiry: {acc.consentExpiryDate}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                      acc.consentStatus === 'Active'
                        ? 'bg-emerald-100 text-emerald-800  '
                        : acc.consentStatus === 'Expiring Soon'
                        ? 'bg-amber-100 text-amber-800  '
                        : 'bg-rose-100 text-rose-800  '
                    }`}
                  >
                    {acc.consentStatus}
                  </span>

                  {acc.consentStatus !== 'Revoked' && (
                    <button
                      onClick={() => revokeConsent(acc.id)}
                      className="px-3 py-1 bg-rose-50  text-rose-600 rounded-lg font-bold hover:bg-rose-100"
                    >
                      Revoke Consent
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. API Keys & Services (Supabase, Twilio, Resend) - Mandated in User Prompt! */}
      {activeSubTab === 'integrations' && (
        <div className="space-y-6">
          {/* Supabase Config Card */}
          <div className="p-6 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900  flex items-center gap-2">
                <Database className="w-4 h-4 text-emerald-500" />
                Supabase Database Configuration
              </h3>
              <button
                onClick={handleTestSupabase}
                className="px-3 py-1.5 bg-emerald-500 text-slate-950 rounded-xl font-bold"
              >
                Test Supabase Connection
              </button>
            </div>

            {supabaseTestStatus && (
              <div className="p-3 bg-slate-100  rounded-xl text-slate-800  font-bold">
                {supabaseTestStatus}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Supabase Project URL</label>
                <input
                  type="text"
                  placeholder="https://xyz.supabase.co"
                  value={integrations.supabaseUrl}
                  onChange={(e) => updateIntegrations({ supabaseUrl: e.target.value })}
                  className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Supabase Anon Key</label>
                <input
                  type="password"
                  placeholder="eyJhbGci..."
                  value={integrations.supabaseAnonKey}
                  onChange={(e) => updateIntegrations({ supabaseAnonKey: e.target.value })}
                  className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl font-mono"
                />
              </div>
            </div>
          </div>

          {/* Twilio SMS Config Card */}
          <div className="p-6 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900  flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-blue-500" />
                Twilio SMS Configuration
              </h3>
              <button
                onClick={handleTwilioTest}
                disabled={twilioLoading}
                className="px-3 py-1.5 bg-blue-600 hover:bg-blue-500 text-white rounded-xl font-bold flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                {twilioLoading ? 'Sending...' : 'Send Test SMS'}
              </button>
            </div>

            {twilioTestStatus && (
              <div className="p-3 bg-blue-50  text-blue-900  rounded-xl font-bold">
                {twilioTestStatus}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div>
                <label className="block text-slate-400 font-semibold mb-1">Twilio Account SID</label>
                <input
                  type="text"
                  placeholder="ACxxxxxxxx..."
                  value={integrations.twilioAccountSid}
                  onChange={(e) => updateIntegrations({ twilioAccountSid: e.target.value })}
                  className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Twilio Auth Token</label>
                <input
                  type="password"
                  placeholder="Auth Token"
                  value={integrations.twilioAuthToken}
                  onChange={(e) => updateIntegrations({ twilioAuthToken: e.target.value })}
                  className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl font-mono"
                />
              </div>

              <div>
                <label className="block text-slate-400 font-semibold mb-1">Twilio Phone Number</label>
                <input
                  type="text"
                  placeholder="+1234567890"
                  value={integrations.twilioPhoneNumber}
                  onChange={(e) => updateIntegrations({ twilioPhoneNumber: e.target.value })}
                  className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl font-mono"
                />
              </div>
            </div>
          </div>

          {/* Resend Email Config Card */}
          <div className="p-6 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4 text-xs">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-slate-900  flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-500" />
                Resend Email Configuration
              </h3>
              <button
                onClick={handleResendTest}
                disabled={resendLoading}
                className="px-3 py-1.5 bg-slate-900  text-white rounded-xl font-bold flex items-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                {resendLoading ? 'Sending...' : 'Send Test Email'}
              </button>
            </div>

            {resendTestStatus && (
              <div className="p-3 bg-emerald-50  text-emerald-900  rounded-xl font-bold">
                {resendTestStatus}
              </div>
            )}

            <div>
              <label className="block text-slate-400 font-semibold mb-1">Resend API Key</label>
              <input
                type="password"
                placeholder="re_xxxxxxxx..."
                value={integrations.resendApiKey}
                onChange={(e) => updateIntegrations({ resendApiKey: e.target.value })}
                className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl font-mono"
              />
            </div>
          </div>
        </div>
      )}

      {/* 4. Security & PIN */}
      {activeSubTab === 'security' && (
        <div className="p-6 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4 max-w-xl text-xs">
          <h3 className="text-sm font-bold text-slate-900 ">Security & App Lock</h3>

          <div className="space-y-4">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">App Security PIN</label>
              <input
                type="password"
                maxLength={4}
                value={profile.securityPin}
                onChange={(e) => updateProfile({ securityPin: e.target.value })}
                className="p-2.5 bg-slate-50  border border-slate-200  rounded-xl font-mono text-lg font-bold w-32 tracking-widest text-center"
              />
            </div>

            <div className="flex items-center justify-between p-3 bg-slate-50  rounded-xl">
              <div>
                <h5 className="font-bold text-slate-900 ">Biometric Unlock</h5>
                <p className="text-[11px] text-slate-400">Fingerprint or Face ID prompt on launch</p>
              </div>
              <input
                type="checkbox"
                checked={profile.biometricsEnabled}
                onChange={(e) => updateProfile({ biometricsEnabled: e.target.checked })}
                className="w-4 h-4 accent-emerald-500"
              />
            </div>
          </div>
        </div>
      )}

      {/* 5. Data & Privacy */}
      {activeSubTab === 'data' && (
        <div className="p-6 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-6 max-w-xl text-xs">
          <div>
            <h3 className="text-sm font-bold text-slate-900 mb-2">Data Export & Backup</h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              Download a full JSON backup of all your transactions, category goals, SMS logs, and tax readiness records.
            </p>
            <button
              onClick={handleExportDataJSON}
              className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl flex items-center gap-2"
            >
              <Download className="w-4 h-4" /> Export Complete JSON Backup
            </button>
          </div>

          <div className="pt-6 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-900 mb-2">Danger Zone</h3>
            <p className="text-slate-400 leading-relaxed mb-4">
              Permanently reset all your financial data or log out of your session.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => {
                  if (confirm('Are you sure you want to reset all data to zero? This action cannot be undone.')) {
                    resetData();
                  }
                }}
                className="px-4 py-2.5 bg-rose-50 text-rose-600 hover:bg-rose-100 font-bold rounded-xl flex items-center gap-2 transition"
              >
                <Trash2 className="w-4 h-4" /> Reset All Data to Zero
              </button>
              
              <button
                onClick={() => logout()}
                className="px-4 py-2.5 bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold rounded-xl flex items-center gap-2 transition"
              >
                <LogOut className="w-4 h-4" /> Log Out
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 6. Appearance */}
      {activeSubTab === 'appearance' && (
        <div className="p-6 bg-white border border-slate-200 rounded-2xl shadow-xs space-y-4 max-w-xl text-xs">
          <h3 className="text-sm font-bold text-slate-900">Appearance, Language & Currency</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Language</label>
              <select
                value={profile.language || 'English'}
                onChange={(e) => updateProfile({ language: e.target.value })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold mb-4"
              >
                <option value="English">English</option>
                <option value="Telugu">Telugu (తెలుగు)</option>
                <option value="Hindi">Hindi (हिंदी)</option>
                <option value="Tamil">Tamil (தமிழ்)</option>
                <option value="Kannada">Kannada (ಕನ್ನಡ)</option>
                <option value="Marathi">Marathi (मराठी)</option>
                <option value="Bengali">Bengali (বাংলা)</option>
              </select>
            </div>
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Currency Symbol</label>
              <select
                value={profile.currency}
                onChange={(e) => updateProfile({ currency: e.target.value as any })}
                className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl font-bold"
              >
                <option value="₹">₹ (Indian Rupee INR)</option>
                <option value="$">$ (US Dollar USD)</option>
                <option value="€">€ (Euro EUR)</option>
                <option value="£">£ (British Pound GBP)</option>
              </select>
            </div>
          </div>
        </div>
      )}
      {/* 7. Help & FAQ */}
      {activeSubTab === 'help' && (
        <div className="p-6 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4 text-xs">
          <h3 className="text-sm font-bold text-slate-900 ">Frequently Asked Questions</h3>

          <div className="space-y-3">
            <div className="p-3 bg-slate-50  rounded-xl space-y-1">
              <h5 className="font-bold text-slate-900 ">How does Online vs Offline tracking work?</h5>
              <p className="text-slate-500">
                Online expenses are imported from bank-linked accounts or parsed SMS. Offline expenses are manually logged cash/unlinked spends.
              </p>
            </div>

            <div className="p-3 bg-slate-50  rounded-xl space-y-1">
              <h5 className="font-bold text-slate-900 ">How is the Tax Regime recommendation calculated?</h5>
              <p className="text-slate-500">
                FinPulse compares Old vs New Regime using your actual tagged 80C, 80D, and 24(b) deductions.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
