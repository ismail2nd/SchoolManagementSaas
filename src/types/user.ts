import type { Timestamp } from 'firebase/firestore';
import type { UserRole, UserStatus } from './auth';

export interface GlobalUserProfile {
  uid: string;
  email: string;
  role: UserRole;
  schoolId?: string;
  status: UserStatus;
  fullName?: string;
  createdAt: Timestamp;
}

export interface SchoolUserProfile {
  uid: string;
  fullName: string;
  email: string;
  phone: string;
  role: UserRole;
  status: UserStatus;
  createdAt: Timestamp;
}
