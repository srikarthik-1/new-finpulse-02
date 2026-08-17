const fs = require('fs');
let code = fs.readFileSync('src/pages/DashboardPage.tsx', 'utf8');

const cibilCalc = `  const savingsRate = thisMonthIncome > 0 ? Math.round(((thisMonthIncome - thisMonthExpenses) / thisMonthIncome) * 100) : 0;
  
  // Calculate a simulated CIBIL score based on user data (financial score & savings rate)
  const estimatedCibil = Math.min(900, 650 + Math.floor(profile.financialScore * 2) + (savingsRate > 20 ? 40 : 0));
  const cibilColor = estimatedCibil >= 750 ? 'text-emerald-600' : estimatedCibil >= 650 ? 'text-amber-500' : 'text-rose-500';`;

code = code.replace(
  "const savingsRate = thisMonthIncome > 0 ? Math.round(((thisMonthIncome - thisMonthExpenses) / thisMonthIncome) * 100) : 0;",
  cibilCalc
);

const oldDaysLeft = `        <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl">
          <div className="text-xs font-medium text-slate-500">Days Left in Month</div>
          <div className="text-xl font-bold text-slate-900 mt-1">5 Days</div>
          <div className="text-[10px] text-slate-400 mt-0.5">Current Cycle</div>
        </div>`;

const newCibilCard = `        <div className="p-4 bg-slate-50 border border-slate-200/80 rounded-2xl">
          <div className="text-xs font-medium text-slate-500 flex items-center justify-between">
             CIBIL Score
             <span className="text-[8px] bg-indigo-100 text-indigo-700 px-1 py-0.5 rounded">EST</span>
          </div>
          <div className={\`text-xl font-bold mt-1 \${cibilColor}\`}>
            {estimatedCibil}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Based on your activity</div>
        </div>`;

code = code.replace(oldDaysLeft, newCibilCard);

fs.writeFileSync('src/pages/DashboardPage.tsx', code);
