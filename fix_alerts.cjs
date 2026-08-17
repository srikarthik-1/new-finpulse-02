const fs = require('fs');

const extraAlerts = `
  {
    id: 'alert-fest-1',
    type: 'festival',
    title: 'Diwali Spending Insight 🪔',
    message: 'Last year, you spent ₹42,000 during the Diwali season (Gifts, Clothes, Sweets). Based on your current savings rate, allocating a ₹45,000 festive budget for this October is safe and will not impact your emergency fund.',
    date: '2026-08-15',
    read: false,
    severity: 'info',
  },
  {
    id: 'alert-fest-2',
    type: 'festival',
    title: 'Upcoming Wedding Season Alert 💍',
    message: 'You have 3 family weddings in the next 2 months. Historically, you spend ~₹15,000 per wedding on travel and gifts. Consider moving ₹45,000 to a liquid fund now.',
    date: '2026-08-14',
    read: false,
    severity: 'warning',
  },
  {
    id: 'alert-insight-1',
    type: 'insight',
    title: 'Weekend Dining Spike 🍔',
    message: 'Your food delivery expenses surge by 300% on weekends. Cooking one extra meal at home on Sundays could save you ~₹3,500/month.',
    date: '2026-08-12',
    read: false,
    severity: 'info',
  },`;

let data = fs.readFileSync('src/data/mockData.ts', 'utf8');
data = data.replace('export const INITIAL_ALERTS: AlertNotification[] = [', 'export const INITIAL_ALERTS: AlertNotification[] = [' + extraAlerts);
fs.writeFileSync('src/data/mockData.ts', data);

