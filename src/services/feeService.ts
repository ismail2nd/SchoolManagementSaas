import { addDoc, collection, doc, getDocs, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import { useMockData } from '@/firebase/app';
import { db } from '@/firebase/db';
import type { Fee, FeePayload, FeeStats, PaymentPayload, PaymentRecord } from '@/types/fees';

function feesRef(schoolId: string) {
  return collection(db, 'schools', schoolId, 'fees');
}

function toNumber(value: unknown): number {
  return typeof value === 'number' && Number.isFinite(value) ? value : 0;
}

function calculateStatus(amount: number, amountPaid: number): Fee['status'] {
  if (amountPaid <= 0) return 'unpaid';
  if (amountPaid >= amount) return 'paid';
  return 'partial';
}

function mapFee(id: string, data: Record<string, unknown>): Fee {
  const amount = toNumber(data.amount);
  const amountPaid = toNumber(data.amountPaid);
  return {
    id,
    studentId: String(data.studentId ?? ''),
    amount,
    amountPaid,
    balance: toNumber(data.balance),
    term: String(data.term ?? ''),
    session: String(data.session ?? ''),
    status: (data.status as Fee['status']) ?? calculateStatus(amount, amountPaid),
    payments: Array.isArray(data.payments) ? (data.payments as PaymentRecord[]) : [],
    createdAt: data.createdAt as Fee['createdAt']
  };
}

export async function listFees(schoolId: string): Promise<Fee[]> {
  if (useMockData) return [];

  const snapshot = await getDocs(query(feesRef(schoolId), orderBy('createdAt', 'desc')));
  return snapshot.docs.map((item) => mapFee(item.id, item.data()));
}

export async function createFee(schoolId: string, payload: FeePayload): Promise<void> {
  if (useMockData) return;

  await addDoc(feesRef(schoolId), {
    studentId: payload.studentId,
    amount: payload.amount,
    amountPaid: 0,
    balance: payload.amount,
    term: payload.term,
    session: payload.session,
    status: payload.status ?? 'unpaid',
    payments: [],
    createdAt: serverTimestamp()
  });
}

export async function addPayment(schoolId: string, fee: Fee, payload: PaymentPayload): Promise<void> {
  if (useMockData) return;

  const payments: PaymentRecord[] = [
    ...fee.payments,
    {
      id: crypto.randomUUID(),
      ...payload
    }
  ];
  const amountPaid = payments.reduce((total, payment) => total + payment.amount, 0);
  const balance = Math.max(fee.amount - amountPaid, 0);

  await updateDoc(doc(db, 'schools', schoolId, 'fees', fee.id), {
    payments,
    amountPaid,
    balance,
    status: calculateStatus(fee.amount, amountPaid)
  });
}

export function getFeeStats(fees: Fee[]): FeeStats {
  return fees.reduce<FeeStats>(
    (stats, fee) => {
      stats.expected += fee.amount;
      stats.collected += fee.amountPaid;
      stats.outstanding += fee.balance;
      if (fee.status === 'paid') stats.paidInvoices += 1;
      return stats;
    },
    {
      expected: 0,
      collected: 0,
      outstanding: 0,
      paidInvoices: 0
    }
  );
}
