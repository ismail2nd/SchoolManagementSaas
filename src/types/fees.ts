import type { Timestamp } from 'firebase/firestore';

export type FeeStatus = 'unpaid' | 'partial' | 'paid' | 'overdue';

export interface PaymentRecord {
  id: string;
  amount: number;
  method: 'cash' | 'transfer' | 'pos' | 'bank_deposit';
  reference: string;
  paidAt: string;
}

export interface Fee {
  id: string;
  studentId: string;
  amount: number;
  amountPaid: number;
  balance: number;
  term: string;
  session: string;
  status: FeeStatus;
  payments: PaymentRecord[];
  createdAt: Timestamp;
}

export interface FeePayload {
  studentId: string;
  amount: number;
  term: string;
  session: string;
  status?: FeeStatus;
}

export interface PaymentPayload {
  amount: number;
  method: PaymentRecord['method'];
  reference: string;
  paidAt: string;
}

export interface FeeStats {
  expected: number;
  collected: number;
  outstanding: number;
  paidInvoices: number;
}
