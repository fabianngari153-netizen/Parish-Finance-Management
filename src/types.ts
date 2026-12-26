export interface Church {
  id: string;
  church_name: string;
  target_amount: number;
}

export interface Deposit {
  id: string;
  church_id: string;
  church_name: string;
  amount_paid: number;
  date_paid: string;
  verified_by: string;
  financial_year: string;
}

export interface OtherSource {
  id: string;
  source_name: string;
  amount: number;
  date_received: string;
  financial_year: string;
}

export interface Withdrawal {
  id: string;
  amount: number;
  purpose: string;
  approved_by: string;
  date_spent: string;
  financial_year: string;
}

export interface SystemSecurity {
  assistant_password?: string;
}

export type ThemeType = 'light' | 'dark' | 'slate';
export type FontSizeScale = 'small' | 'normal' | 'large';
