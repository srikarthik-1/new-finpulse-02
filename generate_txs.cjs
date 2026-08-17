const fs = require('fs');

const merchants = [
  { merchant: 'Zomato', category: 'Food & Dining', min: 200, max: 1500, type: 'expense', archetype: 'Wants', method: 'upi', source: 'online' },
  { merchant: 'Swiggy', category: 'Food & Dining', min: 150, max: 1200, type: 'expense', archetype: 'Wants', method: 'upi', source: 'online' },
  { merchant: 'Uber', category: 'Transport', min: 100, max: 800, type: 'expense', archetype: 'Needs', method: 'upi', source: 'online' },
  { merchant: 'Ola', category: 'Transport', min: 100, max: 700, type: 'expense', archetype: 'Needs', method: 'upi', source: 'online' },
  { merchant: 'Amazon', category: 'Shopping', min: 500, max: 5000, type: 'expense', archetype: 'Wants', method: 'card', source: 'online' },
  { merchant: 'Flipkart', category: 'Shopping', min: 500, max: 4000, type: 'expense', archetype: 'Wants', method: 'card', source: 'online' },
  { merchant: 'D-Mart', category: 'Shopping', min: 2000, max: 8000, type: 'expense', archetype: 'Needs', method: 'card', source: 'offline' },
  { merchant: 'Jio Prepaid', category: 'Bills & Utilities', min: 299, max: 719, type: 'expense', archetype: 'Needs', method: 'upi', source: 'online' },
  { merchant: 'Bescom', category: 'Bills & Utilities', min: 500, max: 2500, type: 'expense', archetype: 'Needs', method: 'bank_linked', source: 'online' },
  { merchant: 'PVR Cinemas', category: 'Entertainment', min: 400, max: 1500, type: 'expense', archetype: 'Wants', method: 'upi', source: 'offline' },
  { merchant: 'Cult.fit', category: 'Health & Fitness', min: 1500, max: 2000, type: 'expense', archetype: 'Needs', method: 'card', source: 'online' },
  { merchant: 'Apollo Pharmacy', category: 'Health & Fitness', min: 100, max: 1000, type: 'expense', archetype: 'Needs', method: 'upi', source: 'offline' },
  { merchant: 'Groww SIP', category: 'Investments & ELSS', min: 5000, max: 5000, type: 'expense', archetype: 'Savings', method: 'bank_linked', source: 'online' },
  { merchant: 'Zerodha', category: 'Investments & ELSS', min: 2000, max: 10000, type: 'expense', archetype: 'Savings', method: 'bank_linked', source: 'online' },
  { merchant: 'TechCorp Pvt Ltd', category: 'Salary & Income', min: 125000, max: 125000, type: 'income', archetype: 'Savings', method: 'bank_linked', source: 'online', isSalary: true },
  { merchant: 'Local Grocery', category: 'Food & Dining', min: 50, max: 800, type: 'expense', archetype: 'Needs', method: 'cash', source: 'offline' },
];

function randomDate(start, end) {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

const generatedTxs = [];
let txIdCounter = 100;

// Gen for April, May, June, July, August 2026
const startDate = new Date('2026-04-01');
const endDate = new Date('2026-08-16');

// Generate 120 random transactions
for (let i = 0; i < 120; i++) {
  const m = merchants[Math.floor(Math.random() * merchants.length)];
  const date = randomDate(startDate, endDate);
  const dateStr = date.toISOString().split('T')[0];
  const amount = Math.floor(Math.random() * (m.max - m.min + 1)) + m.min;
  
  generatedTxs.push({
    id: 'tx-gen-' + (txIdCounter++),
    date: dateStr,
    amount: amount,
    merchant: m.merchant,
    category: m.category,
    archetype: m.archetype,
    type: m.type,
    source: m.source,
    paymentMethod: m.method,
    taxRelevant: m.category === 'Investments & ELSS',
    accountName: m.method === 'cash' ? 'Cash Wallet' : 'HDFC Bank (*4892)'
  });
}

// Add a few regular salaries
const salaries = ['2026-04-01', '2026-05-01', '2026-06-01', '2026-08-01'];
salaries.forEach(d => {
  generatedTxs.push({
    id: 'tx-gen-' + (txIdCounter++),
    date: d,
    amount: 125000,
    merchant: 'TechCorp Pvt Ltd',
    category: 'Salary & Income',
    archetype: 'Savings',
    type: 'income',
    source: 'online',
    paymentMethod: 'bank_linked',
    taxRelevant: true,
    accountName: 'HDFC Bank (*4892)'
  });
});

// Sort transactions by date descending
generatedTxs.sort((a, b) => new Date(b.date) - new Date(a.date));

let fileContent = fs.readFileSync('src/data/mockData.ts', 'utf8');

const insertStr = generatedTxs.map(t => JSON.stringify(t, null, 2)).join(',\n  ') + ',\n  ';

fileContent = fileContent.replace('export const INITIAL_TRANSACTIONS: Transaction[] = [', 'export const INITIAL_TRANSACTIONS: Transaction[] = [\n  ' + insertStr);

fs.writeFileSync('src/data/mockData.ts', fileContent);
console.log('Injected generated transactions into mockData.ts');
