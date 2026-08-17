const fs = require('fs');

// Update mockData.ts
let mockData = fs.readFileSync('src/data/mockData.ts', 'utf8');
mockData = mockData.replace(
  "  currency: '₹',",
  "  currency: '₹',\n  language: 'English',"
);
fs.writeFileSync('src/data/mockData.ts', mockData);

// Update SettingsPage.tsx
let settingsPage = fs.readFileSync('src/pages/SettingsPage.tsx', 'utf8');
const appearanceSectionMatch = `        <div className="p-6 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4 max-w-xl text-xs">
          <h3 className="text-sm font-bold text-slate-900 ">Appearance & Currency</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Currency Symbol</label>`;

const newAppearanceSection = `        <div className="p-6 bg-white  border border-slate-200  rounded-2xl shadow-xs space-y-4 max-w-xl text-xs">
          <h3 className="text-sm font-bold text-slate-900 ">Appearance, Language & Currency</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-slate-400 font-semibold mb-1">Language</label>
              <select
                value={profile.language || 'English'}
                onChange={(e) => updateProfile({ language: e.target.value })}
                className="w-full p-2.5 bg-slate-50  border border-slate-200  rounded-xl font-bold mb-4"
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
              <label className="block text-slate-400 font-semibold mb-1">Currency Symbol</label>`;

settingsPage = settingsPage.replace(appearanceSectionMatch, newAppearanceSection);
fs.writeFileSync('src/pages/SettingsPage.tsx', settingsPage);

