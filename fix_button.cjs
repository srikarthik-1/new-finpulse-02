const fs = require('fs');
let code = fs.readFileSync('src/components/Header.tsx', 'utf8');

const buttonCode = `        {/* Link Account Button */}
        <button
          onClick={() => setIsLinkModalOpen(true)}
          className="flex items-center gap-1.5 px-3.5 py-1.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold rounded-xl shadow-xs transition"
        >
          <Globe className="w-4 h-4 text-indigo-600" />
          <span className="hidden sm:inline">Link Account</span>
        </button>

        {/* Quick Add Button */}`;

code = code.replace('{/* Quick Add Button */}', buttonCode);

fs.writeFileSync('src/components/Header.tsx', code);
