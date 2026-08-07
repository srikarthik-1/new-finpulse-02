import jsPDF from 'jspdf';
import { TaxCalculationResult } from './taxCalculator';
import { UserProfile } from '../types';

export function generateTaxReadinessPDF(
  taxResult: TaxCalculationResult,
  profile: UserProfile,
  financialYear: string
): void {
  const doc = new jsPDF();

  // Color palette
  const primaryColor = [15, 23, 42]; // Slate 900
  const accentColor = [16, 185, 129]; // Emerald 500
  const textColor = [51, 65, 85]; // Slate 700

  // Header Banner
  doc.setFillColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.rect(0, 0, 210, 32, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text('FinPulse', 14, 18);

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.text('Tax Readiness & Tax Optimization Summary Report', 14, 26);
  doc.text(`Financial Year: FY ${financialYear}`, 140, 26);

  // User Profile Info
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  doc.setFontSize(11);
  doc.setFont('helvetica', 'bold');
  doc.text('Taxpayer Information', 14, 42);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(10);
  doc.text(`Name: ${profile.name}`, 14, 49);
  doc.text(`Email: ${profile.email}`, 14, 55);
  doc.text(`Report Date: ${new Date().toLocaleDateString('en-IN')}`, 130, 49);
  doc.text(`Financial Health Score: ${profile.financialScore}/100`, 130, 55);

  doc.setDrawColor(226, 232, 240);
  doc.line(14, 62, 196, 62);

  // Summary Comparison Table Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('Tax Regimes Comparison Summary', 14, 72);

  doc.setFillColor(241, 245, 249); // Slate 100
  doc.rect(14, 77, 182, 10, 'F');

  doc.setFontSize(10);
  doc.setFont('helvetica', 'bold');
  doc.text('Particulars', 18, 83);
  doc.text('Old Regime (₹)', 100, 83);
  doc.text('New Regime (₹)', 150, 83);

  let y = 92;
  const rows = [
    ['Gross Annual Salary / Income', taxResult.grossIncome.toLocaleString('en-IN'), taxResult.grossIncome.toLocaleString('en-IN')],
    ['Standard Deduction', taxResult.oldRegime.standardDeduction.toLocaleString('en-IN'), taxResult.newRegime.standardDeduction.toLocaleString('en-IN')],
    ['Section 80C Deductions (ELSS/PPF/EPF)', taxResult.oldRegime.sec80CDeduction.toLocaleString('en-IN'), 'Not Applicable'],
    ['Section 80D Health Insurance', taxResult.oldRegime.sec80DDeduction.toLocaleString('en-IN'), 'Not Applicable'],
    ['Section 24(b) Home Loan Interest', taxResult.oldRegime.sec24bDeduction.toLocaleString('en-IN'), 'Not Applicable'],
    ['Total Taxable Income', taxResult.oldRegime.taxableIncome.toLocaleString('en-IN'), taxResult.newRegime.taxableIncome.toLocaleString('en-IN')],
    ['Estimated Base Tax', taxResult.oldRegime.baseTax.toLocaleString('en-IN'), taxResult.newRegime.baseTax.toLocaleString('en-IN')],
    ['Health & Education Cess (4%)', taxResult.oldRegime.cess.toLocaleString('en-IN'), taxResult.newRegime.cess.toLocaleString('en-IN')],
    ['Total Estimated Tax Payable', taxResult.oldRegime.totalTax.toLocaleString('en-IN'), taxResult.newRegime.totalTax.toLocaleString('en-IN')],
  ];

  doc.setFont('helvetica', 'normal');
  rows.forEach(([part, oldVal, newVal], idx) => {
    const isBold = idx === rows.length - 1 || idx === 0;
    if (isBold) doc.setFont('helvetica', 'bold');
    else doc.setFont('helvetica', 'normal');

    if (idx % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(14, y - 5, 182, 7, 'F');
    }

    doc.text(part, 18, y);
    doc.text(oldVal, 100, y);
    doc.text(newVal, 150, y);
    y += 8;
  });

  // Recommendation Box
  y += 5;
  doc.setFillColor(236, 253, 245); // Emerald 50
  doc.setDrawColor(16, 185, 129);
  doc.roundedRect(14, y, 182, 22, 2, 2, 'FD');

  doc.setTextColor(6, 95, 70); // Emerald 800
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text(`Recommended Choice: ${taxResult.recommendedRegime} Tax Regime`, 20, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.text(taxResult.recommendationReason, 20, y + 16, { maxWidth: 170 });

  // Document Checklist section
  y += 30;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(primaryColor[0], primaryColor[1], primaryColor[2]);
  doc.text('Key Documents Checklist for CA / Filing', 14, y);

  y += 6;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(textColor[0], textColor[1], textColor[2]);
  const docs = [
    '[  ] Form 16 from Employer',
    '[  ] Annual Information Statement (AIS) & TIS',
    '[  ] Bank Account Savings Interest Certificates',
    '[  ] ELSS Mutual Fund / PPF / EPF Investment Statements (80C)',
    '[  ] Health Insurance Premium Receipts (80D)'
  ];

  docs.forEach((item) => {
    doc.text(item, 18, y);
    y += 6;
  });

  // Disclaimer Banner at the bottom
  doc.setFillColor(254, 242, 242); // Red 50
  doc.setDrawColor(248, 113, 113);
  doc.roundedRect(14, 260, 182, 18, 2, 2, 'FD');

  doc.setTextColor(153, 27, 27);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.text('IMPORTANT DISCLAIMER', 18, 266);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text('This document is an automated tax readiness estimate prepared by FinPulse based on user-provided transaction tags. It does not constitute certified tax advice or a officially filed return. Consult a certified Chartered Accountant (CA) for official filing.', 18, 271, { maxWidth: 174 });

  // Save PDF
  doc.save(`FinPulse_Tax_Readiness_FY${financialYear}.pdf`);
}
