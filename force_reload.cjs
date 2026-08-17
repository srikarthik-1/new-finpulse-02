const fs = require('fs');
let content = fs.readFileSync('src/context/AppContext.tsx', 'utf8');

// Replace local storage keys to force new state initialization
content = content.replace(/finpulse_transactions/g, 'finpulse_transactions_v2');
content = content.replace(/finpulse_goals/g, 'finpulse_goals_v2');
content = content.replace(/finpulse_sms_logs/g, 'finpulse_sms_logs_v2');
content = content.replace(/finpulse_linked_accounts/g, 'finpulse_linked_accounts_v2');
content = content.replace(/finpulse_alerts/g, 'finpulse_alerts_v2');

fs.writeFileSync('src/context/AppContext.tsx', content);
