const fs = require('fs');

// Sidebar.tsx
let sidebar = fs.readFileSync('src/components/Sidebar.tsx', 'utf8');
sidebar = sidebar.replace(/\| 'sms-logs'/g, "| 'alerts'");
sidebar = sidebar.replace(
  "{ id: 'sms-logs' as NavTab, label: 'SMS Logs', icon: MessageSquare },",
  "{ id: 'alerts' as NavTab, label: 'Alerts & Insights', icon: Bell, isFlagship: true },"
);
sidebar = sidebar.replace("MessageSquare,", "MessageSquare, Bell,");
fs.writeFileSync('src/components/Sidebar.tsx', sidebar);

// App.tsx
let app = fs.readFileSync('src/App.tsx', 'utf8');
app = app.replace("import { SmsLogsPage } from './pages/SmsLogsPage';", "import { AlertsPage } from './pages/AlertsPage';");
app = app.replace("{activeTab === 'sms-logs' && <SmsLogsPage />}", "{activeTab === 'alerts' && <AlertsPage />}");
fs.writeFileSync('src/App.tsx', app);

