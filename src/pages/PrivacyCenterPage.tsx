import React from 'react';
import { ShieldCheck, Info, Lock, Eye, AlertCircle, RefreshCw, Network, Banknote } from 'lucide-react';

export const PrivacyCenterPage: React.FC = () => {
  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Page Header */}
      <div>
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-indigo-500" />
          Privacy Center & Consent Manager
        </h2>
        <p className="text-xs text-slate-500 mt-1 max-w-2xl">
          Show me every platform with permission to access my bank information.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Content - Educational Explanation */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-6">
            <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 bg-indigo-50 rounded-xl flex items-center justify-center shrink-0">
                <Network className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  The Vision: A Single View of All Your Data Consents
                </h3>
                <p className="text-xs text-slate-500">
                  Where the industry is heading and why it's not fully here yet.
                </p>
              </div>
            </div>

            <div className="prose prose-sm text-slate-600">
              <p>
                The exact experience you described — <strong>“show me every platform with permission to access my bank information”</strong> — is not fully live anywhere today across the entire financial ecosystem, but it is closer to reality than it looked a week ago.
              </p>
              <p>
                Right now, two real systems do parts of it:
              </p>
              <ul className="space-y-3 mt-4">
                <li className="flex items-start gap-2">
                  <div className="mt-1 bg-emerald-100 p-1 rounded">
                    <Banknote className="w-3.5 h-3.5 text-emerald-700" />
                  </div>
                  <div>
                    <strong>1. Account Aggregator (AA) Network (Regulated by RBI)</strong>
                    <p className="text-xs mt-1">This network already gives each user a per-AA consent dashboard, letting you see who has access to your bank statements through that specific aggregator.</p>
                  </div>
                </li>
                <li className="flex items-start gap-2">
                  <div className="mt-1 bg-blue-100 p-1 rounded">
                    <Lock className="w-3.5 h-3.5 text-blue-700" />
                  </div>
                  <div>
                    <strong>2. The DPDP Act's Consent Manager Regime</strong>
                    <p className="text-xs mt-1">The Digital Personal Data Protection Act, 2023 (DPDP Act) introduces a Consent Manager regime — a government-mandated, cross-industry version of exactly this idea. <strong>Its registration window opens on 14 November 2026.</strong></p>
                  </div>
                </li>
              </ul>

              <div className="mt-6 p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
                <h4 className="text-sm font-bold text-indigo-900 flex items-center gap-2 mb-2">
                  <AlertCircle className="w-4 h-4" />
                  The Gap & The Future Opportunity
                </h4>
                <p className="text-xs text-indigo-800">
                  Neither system currently stitches together a single view across <em>every</em> AA and <em>every</em> data fiduciary a user has ever consented to. That gap is the genuine “future opportunity” — but it is now a regulatory timeline, not just a wish. Once the DPDP Consent Manager rules mature after November 2026, building a unified cross-platform view becomes technically and legally viable.
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
             <div className="flex items-center gap-3 border-b border-slate-100 pb-4">
              <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center shrink-0">
                <RefreshCw className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  How FinPulse Fits In
                </h3>
                <p className="text-xs text-slate-500">
                  Implementation details & regulatory constraints.
                </p>
              </div>
            </div>
            
            <div className="prose prose-sm text-slate-600">
              <p>
                What FinPulse can build today does not require a new government API. It requires becoming a <strong>Financial Information User (FIU)</strong> in the AA network — or partnering with a party that already holds that status.
              </p>
              <p>
                The hardest constraint is not technical; it is regulatory eligibility. FIU status is restricted to entities regulated by RBI, SEBI, IRDAI, or PFRDA. A standalone fintech app cannot register as an FIU on its own; it needs a license or a regulated partner.
              </p>
              
              <div className="mt-4 p-4 bg-slate-50 border border-slate-200 rounded-xl">
                <p className="text-xs text-slate-700 font-medium">
                  <strong>Recommendation:</strong> Build the Privacy Center UI and consent model now against FinPulse's own (partner-mediated) AA integration, ship the “coming when infrastructure allows” framing for the cross-platform view, and revisit scope once the DPDP Consent Manager rules mature after November 2026.
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Sidebar Status Area */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Eye className="w-4 h-4 text-slate-400" />
              Active Consents (Simulated)
            </h3>
            
            <div className="space-y-3">
              {/* Mock Consent Item 1 */}
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-slate-900">FinPulse Insights</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-bold">Active</span>
                </div>
                <p className="text-[11px] text-slate-500">Read-only access to transaction history for budgeting.</p>
                <div className="mt-3 flex gap-2">
                  <button className="flex-1 py-1.5 text-[11px] font-bold text-rose-600 bg-rose-50 rounded-lg hover:bg-rose-100 transition">Revoke</button>
                  <button className="flex-1 py-1.5 text-[11px] font-bold text-slate-600 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition">Details</button>
                </div>
              </div>

              {/* Mock Consent Item 2 */}
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl opacity-60">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-xs font-bold text-slate-900 line-through">WealthApp</span>
                  <span className="text-[10px] bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full font-bold">Revoked</span>
                </div>
                <p className="text-[11px] text-slate-500">Access to investment portfolio data.</p>
                <div className="mt-2 text-[10px] text-slate-400 font-medium">Revoked on 12 Oct 2025</div>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 text-center">
              <p className="text-[10px] text-slate-400">
                Cross-platform view coming after DPDP Consent Manager rules mature (Post-Nov 2026).
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
