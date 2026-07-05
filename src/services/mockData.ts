import { Timestamp } from 'firebase/firestore';
import type { School } from '@/types/school';

export const demoSchool: School = {
  id: 'demo-school',
  name: 'Crescent Heights Academy',
  address: '15 Admiralty Way, Lekki Phase 1, Lagos',
  phone: '0803 555 0101',
  email: 'info@crescentheights.sch.ng',
  logoUrl: '',
  status: 'active',
  subscriptionStatus: 'trial',
  createdAt: Timestamp.now(),
  createdBy: 'dev-school-admin',
  adminFullName: 'Ada Nwosu',
  adminEmail: 'admin@crescentheights.sch.ng',
  adminPhone: '0803 555 0102'
};
