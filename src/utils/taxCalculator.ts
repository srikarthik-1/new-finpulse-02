import { Transaction } from '../types';

export interface TaxCalculationResult {
  grossIncome: number;
  oldRegime: {
    standardDeduction: number;
    sec80CDeduction: number;
    sec80DDeduction: number;
    sec24bDeduction: number;
    sec80GDeduction: number;
    sec80TTADeduction: number;
    totalDeductions: number;
    taxableIncome: number;
    baseTax: number;
    cess: number;
    totalTax: number;
  };
  newRegime: {
    standardDeduction: number;
    taxableIncome: number;
    baseTax: number;
    cess: number;
    totalTax: number;
  };
  recommendedRegime: 'Old' | 'New';
  savingsAmount: number;
  recommendationReason: string;
}

export function calculateIndianTax(
  grossIncome: number,
  transactions: Transaction[],
  financialYear: string = '2025-26'
): TaxCalculationResult {
  // Aggregate actual tagged tax-relevant transactions from user history
  let sec80CSpent = 0;
  let sec80DSpent = 0;
  let sec24bSpent = 0;
  let sec80GSpent = 0;
  let sec80TTASpent = 0;

  transactions.forEach((tx) => {
    if (tx.taxRelevant || tx.category === 'Investments & ELSS') {
      const section = tx.taxSection || (tx.category === 'Investments & ELSS' ? '80C' : 'None');
      if (section === '80C') sec80CSpent += tx.amount;
      else if (section === '80D') sec80DSpent += tx.amount;
      else if (section === '24b') sec24bSpent += tx.amount;
      else if (section === '80G') sec80GSpent += tx.amount;
      else if (section === '80TTA') sec80TTASpent += tx.amount;
    }
  });

  // Limits enforcement
  const actual80C = Math.min(sec80CSpent, 150000);
  const actual80D = Math.min(sec80DSpent, 25000);
  const actual24b = Math.min(sec24bSpent, 200000);
  const actual80G = Math.min(sec80GSpent, 50000);
  const actual80TTA = Math.min(sec80TTASpent, 10000);

  // --- Old Regime Calculation ---
  const oldStdDeduction = 50000;
  const oldTotalDeductions =
    oldStdDeduction + actual80C + actual80D + actual24b + actual80G + actual80TTA;

  const oldTaxableIncome = Math.max(0, grossIncome - oldTotalDeductions);

  let oldBaseTax = 0;
  if (oldTaxableIncome <= 250000) {
    oldBaseTax = 0;
  } else if (oldTaxableIncome <= 500000) {
    oldBaseTax = (oldTaxableIncome - 250000) * 0.05;
  } else if (oldTaxableIncome <= 1000000) {
    oldBaseTax = 12500 + (oldTaxableIncome - 500000) * 0.2;
  } else {
    oldBaseTax = 112500 + (oldTaxableIncome - 1000000) * 0.3;
  }

  // Section 87A rebate for Old Regime
  if (oldTaxableIncome <= 500000) {
    oldBaseTax = 0;
  }

  const oldCess = oldBaseTax * 0.04;
  const oldTotalTax = Math.round(oldBaseTax + oldCess);

  // --- New Regime Calculation (FY 2025-26) ---
  const newStdDeduction = 75000;
  const newTaxableIncome = Math.max(0, grossIncome - newStdDeduction);

  let newBaseTax = 0;
  if (newTaxableIncome <= 400000) {
    newBaseTax = 0;
  } else if (newTaxableIncome <= 800000) {
    newBaseTax = (newTaxableIncome - 400000) * 0.05;
  } else if (newTaxableIncome <= 1200000) {
    newBaseTax = 20000 + (newTaxableIncome - 800000) * 0.1;
  } else if (newTaxableIncome <= 1600000) {
    newBaseTax = 60000 + (newTaxableIncome - 1200000) * 0.15;
  } else if (newTaxableIncome <= 2000000) {
    newBaseTax = 120000 + (newTaxableIncome - 1600000) * 0.2;
  } else if (newTaxableIncome <= 2400000) {
    newBaseTax = 200000 + (newTaxableIncome - 2000000) * 0.25;
  } else {
    newBaseTax = 300000 + (newTaxableIncome - 2400000) * 0.3;
  }

  // Section 87A rebate for New Regime (up to 7 Lakhs)
  if (newTaxableIncome <= 700000) {
    newBaseTax = 0;
  }

  const newCess = newBaseTax * 0.04;
  const newTotalTax = Math.round(newBaseTax + newCess);

  // Recommendation logic
  let recommendedRegime: 'Old' | 'New' = 'New';
  let savingsAmount = Math.abs(oldTotalTax - newTotalTax);
  let recommendationReason = '';

  if (oldTotalTax < newTotalTax) {
    recommendedRegime = 'Old';
    recommendationReason = `The Old Regime saves you ₹${savingsAmount.toLocaleString('en-IN')} because of your ₹${(actual80C + actual80D + actual24b).toLocaleString('en-IN')} tax deductions in 80C and health insurance.`;
  } else if (newTotalTax < oldTotalTax) {
    recommendedRegime = 'New';
    recommendationReason = `The New Regime saves you ₹${savingsAmount.toLocaleString('en-IN')} with lower tax slab rates and a higher ₹75,000 standard deduction.`;
  } else {
    recommendedRegime = 'New';
    recommendationReason = `Both regimes result in identical tax of ₹${newTotalTax.toLocaleString('en-IN')}. New Regime is recommended for simpler compliance.`;
  }

  return {
    grossIncome,
    oldRegime: {
      standardDeduction: oldStdDeduction,
      sec80CDeduction: actual80C,
      sec80DDeduction: actual80D,
      sec24bDeduction: actual24b,
      sec80GDeduction: actual80G,
      sec80TTADeduction: actual80TTA,
      totalDeductions: oldTotalDeductions,
      taxableIncome: oldTaxableIncome,
      baseTax: oldBaseTax,
      cess: oldCess,
      totalTax: oldTotalTax,
    },
    newRegime: {
      standardDeduction: newStdDeduction,
      taxableIncome: newTaxableIncome,
      baseTax: newBaseTax,
      cess: newCess,
      totalTax: newTotalTax,
    },
    recommendedRegime,
    savingsAmount,
    recommendationReason,
  };
}
