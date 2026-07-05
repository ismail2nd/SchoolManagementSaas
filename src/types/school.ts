import type { Timestamp } from 'firebase/firestore';

export type SchoolStatus = 'pending' | 'active' | 'suspended';
export type SubscriptionStatus = 'trial' | 'active' | 'expired';

export interface School {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  logoUrl: string;
  status: SchoolStatus;
  subscriptionStatus: SubscriptionStatus;
  createdAt: Timestamp;
  createdBy: string;
  adminFullName?: string;
  adminEmail?: string;
  adminPhone?: string;
  approvedAt?: Timestamp;
  approvedBy?: string;
  suspendedAt?: Timestamp;
  suspendedBy?: string;
  reactivatedAt?: Timestamp;
  reactivatedBy?: string;
}

export interface SchoolStats {
  total: number;
  pending: number;
  active: number;
  suspended: number;
}
