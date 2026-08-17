const fs = require('fs');
let settingsPage = fs.readFileSync('src/pages/SettingsPage.tsx', 'utf8');

const anchor = \`      {/* 6. Appearance */}
      {activeSubTab === 'appearance' && (
        <div className="p-6 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4 max-w-xl text-xs">
          <h3 className="text-sm font-bold text-slate-900 ">Appearance, Language & Currency</h3>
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
          <div className="space-y-4">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Currency Symbol</label>
              <select
                value={profile.currency}
                onChange={(e) => updateProfile({ currency: e.target.value as any })}
                className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl font-bold"
              >
                <option value="₹">₹ (Indian Rupee INR)</option>
                <option value="$">$ (US Dollar USD)</option>
                <option value="€">€ (Euro EUR)</option>
                <option value="£">£ (British Pound GBP)</option>
              </select>
            </div>
          </div>
        </div>
      )}\`;

const replacement = \`      {/* 6. Appearance */}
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
      )}\`;

settingsPage = settingsPage.replace(anchor, replacement);
fs.writeFileSync('src/pages/SettingsPage.tsx', settingsPage);
