const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

if (!code.includes('CalendarPage')) {
  code = code.replace(
    "import { DashboardPage } from './pages/DashboardPage';",
    "import { DashboardPage } from './pages/DashboardPage';\nimport { CalendarPage } from './pages/CalendarPage';"
  );
  
  code = code.replace(
    "{activeTab === 'dashboard' && <DashboardPage onNavigateTab={setActiveTab} />}",
    "{activeTab === 'dashboard' && <DashboardPage onNavigateTab={setActiveTab} />}\n          {activeTab === 'calendar' && <CalendarPage />}"
  );
  
  fs.writeFileSync('src/App.tsx', code);
}
