export interface TermExplainer {
  id: string;
  title: string;
  shortSummary: string;
  simpleExplanation: string;
  example: string;
  maxLimitText?: string;
}

export const EXPLAINERS_DATA: Record<string, TermExplainer> = {
  '80C': {
    id: '80C',
    title: 'Section 80C Deductions',
    shortSummary: 'Invest or spend in approved options to lower taxable income up to ₹1,50,000.',
    simpleExplanation: 'Think of 80C as a discount code for your tax bill. Every rupee you put into investments like ELSS Mutual Funds, PPF, Provident Fund (EPF), or Term Insurance lowers your taxable salary.',
    example: 'If your salary is ₹8,000,000 and you invest ₹1,50,000 in ELSS funds, the government taxes you on only ₹6,50,000!',
    maxLimitText: 'Maximum ₹1,50,000 per financial year'
  },
  '80D': {
    id: '80D',
    title: 'Section 80D Health Insurance',
    shortSummary: 'Tax exemption for health insurance premiums paid for yourself and your parents.',
    simpleExplanation: 'When you buy health insurance to protect yourself or your family against medical emergencies, you can deduct the premium cost directly from your taxable income.',
    example: 'Paying ₹18,000 yearly for your health policy reduces your taxable income by ₹18,000.',
    maxLimitText: 'Up to ₹25,000 for self/family (+ extra ₹25,000/₹50,000 for parents)'
  },
  '24b': {
    id: '24b',
    title: 'Section 24(b) Home Loan Interest',
    shortSummary: 'Deduction on interest paid towards a home loan for self-occupied property.',
    simpleExplanation: 'If you bought or built a house using a home loan, the interest part of your EMI payments can be subtracted from your income.',
    example: 'Paying ₹1,80,000 interest on your home loan in a year saves you tax on that full ₹1,80,000.',
    maxLimitText: 'Up to ₹2,00,000 per year'
  },
  '80G': {
    id: '80G',
    title: 'Section 80G Charitable Donations',
    shortSummary: 'Tax benefit for donations made to registered charitable funds & NGOs.',
    simpleExplanation: 'Donating money to eligible relief funds (like PM CARES or recognized charities) rewards you with a tax deduction of either 50% or 100% of the donated amount.',
    example: 'Donating ₹10,000 to an eligible NGO gives you a ₹5,000 deduction on your tax return.',
    maxLimitText: 'Depends on NGO (50% or 100% of donation amount)'
  },
  '80TTA': {
    id: '80TTA',
    title: 'Section 80TTA Savings Interest',
    shortSummary: 'Tax relief on interest earned from bank savings accounts.',
    simpleExplanation: 'Interest earned from your regular bank savings account is completely tax-free up to ₹10,000 every year.',
    example: 'If your savings accounts pay you ₹6,500 in total annual interest, you pay ZERO tax on it.',
    maxLimitText: 'Up to ₹10,000 per year'
  },
  'old_vs_new': {
    id: 'old_vs_new',
    title: 'Old Regime vs. New Regime',
    shortSummary: 'Two different ways the Indian government calculates your income tax.',
    simpleExplanation: '• New Tax Regime: Lower tax rates, but NO deductions (no 80C, 80D, HRA deductions).\n• Old Tax Regime: Higher tax rates, but lets you use all tax deductions to reduce taxable income.\n\nFinPulse automatically calculates both regimes using your tagged transactions and recommends whichever saves you more real money!',
    example: 'If you have zero investments, New Regime is usually cheaper. If you invest in 80C & pay health insurance, Old Regime often wins!',
  },
  'financial_health_score': {
    id: 'financial_health_score',
    title: 'Financial Health Score (0-100)',
    shortSummary: 'A single index representing your overall financial discipline.',
    simpleExplanation: 'Calculated from 4 core pillars:\n1. Budget Adherence (35%): Staying under set category goals.\n2. Savings Rate (25%): Saving at least 20% of monthly income.\n3. Offline Cash Tracking (20%): Logging cash/unlinked spends regularly.\n4. Tax Optimization (20%): Utilizing tax deduction limits effectively.',
    example: 'Score > 80 means excellent control; < 60 highlights overspending in non-essential categories.',
  },
  'archetype': {
    id: 'archetype',
    title: 'Needs / Wants / Savings / Unexpected',
    shortSummary: 'Classifying transactions by human purpose rather than just merchant names.',
    simpleExplanation: '• Needs: Essentials like rent, groceries, electricity.\n• Wants: Lifestyle spends like movies, shopping, eating out.\n• Savings: ELSS investments, SIPs, emergency fund deposits.\n• Unexpected: Sudden vehicle repairs, emergency medical visits.',
    example: 'Aiming for a 50/30/20 balance (50% Needs, 30% Wants, 20% Savings) ensures financial stability.',
  }
};
