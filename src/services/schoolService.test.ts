import { describe, expect, it } from 'vitest';
import { Timestamp } from 'firebase/firestore';
import { getSchoolStats } from './schoolService';
import type { School } from '@/types/school';

function school(status: School['status']): School {
  return {
    id: status,
    name: 'Test School',
    address: 'Lagos',
    phone: '08000000000',
    email: 'school@example.com',
    logoUrl: '',
    status,
    subscriptionStatus: 'trial',
    createdAt: Timestamp.now(),
    createdBy: 'uid'
  };
}

describe('getSchoolStats', () => {
  it('counts schools by status', () => {
    expect(getSchoolStats([school('pending'), school('active'), school('active')])).toEqual({
      total: 3,
      pending: 1,
      active: 2,
      suspended: 0
    });
  });
});
