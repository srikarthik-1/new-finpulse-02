export type SourceType = 'online' | 'offline' | 'combined';

export type PaymentMethod = 'bank_linked' | 'cash' | 'upi' | 'card' | 'other';

export type TransactionCategory =
  | 'Food & Dining'
  | 'Shopping'
  | 'Transport'
  | 'Housing & Rent'
  | 'Bills & Utilities'
  | 'Entertainment'
  | 'Health & Fitness'
  | 'Education'
  | 'Investments & ELSS'
  | 'Salary & Income'
  | 'Freelance'
  | 'Person-to-Person'
  | 'Miscellaneous';

export type SpendingArchetype = 'Needs' | 'Wants' | 'Savings' | 'Unexpected';

export type TaxSectionType = '80C' | '80D' | '24b' | '80G' | '80TTA' | 'None';

export interface Transaction {
  id: string;
  date: string; // YYYY-MM-DD
  amount: number;
  merchant: string;
  category: TransactionCategory;
  archetype: SpendingArchetype;
  type: 'expense' | 'income';
  source: 'online' | 'offline';
  paymentMethod: PaymentMethod;
  note?: string;
  taxRelevant: boolean;
  taxSection?: TaxSectionType;
  receiptUrl?: string;
  accountName?: string;
}

export interface Goal {
  id: string;
  category: TransactionCategory;
  name: string;
  targetAmount: number;
  spentAmount: number;
  frequency: 'Monthly' | 'Weekly';
  notificationThreshold: number; // e.g. 80 for 80%
  muted: boolean;
  historySparkline: number[]; // e.g. last 3 months spent: [12000, 14500, 13800]
}

export interface SmsLog {
  id: string;
  sender: string; // e.g. "HDFCBK", "SBIUPI", "ICICIB"
  rawMessage: string;
  extractedAmount?: number;
  extractedMerchant?: string;
  date: string;
  status: 'matched' | 'unmatched' | 'ignored';
  linkedTransactionId?: string;
}

export interface LinkedAccount {
  id: string;
  bankName: string;
  accountType: string;
  accountNumberLast4: string;
  consentStatus: 'Active' | 'Expiring Soon' | 'Revoked';
  consentExpiryDate: string;
  balance: number;
}

export interface TaxDeductionLimit {
  section: TaxSectionType;
  name: string;
  limit: number;
  currentAmount: number;
  description: string;
  eligibleCategory: TransactionCategory[];
}

export interface AlertNotification {
  id: string;
  type: 'budget' | 'tax' | 'system' | 'insight' | 'festival';
  title: string;
  message: string;
  date: string;
  read: boolean;
  severity: 'info' | 'warning' | 'danger';
}

export interface IntegrationsConfig {
  supabaseUrl: string;
  supabaseAnonKey: string;
  twilioAccountSid: string;
  twilioAuthToken: string;
  twilioPhoneNumber: string;
  resendApiKey: string;
  userEmail: string;
  userPhone: string;
  autoSyncSupabase: boolean;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  financialScore: number;
  scoreReason: string;
  scoreBreakdown: {
    budgetAdherence: number;
    savingsRate: number;
    taxOptimization: number;
    cashTrackingRatio: number;
  };
  securityPin: string;
  biometricsEnabled: boolean;
  theme: 'light' | 'dark' | 'system';
  currency: '₹' | '
}
 | '€' | '£';
  language: string;
}
