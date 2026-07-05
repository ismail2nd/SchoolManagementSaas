import {
  collection,
  doc,
  getDoc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  writeBatch
} from 'firebase/firestore';
import { db } from '@/firebase/db';
import { useMockData } from '@/firebase/app';
import type { School, SchoolStats } from '@/types/school';
import { logAudit } from './auditService';
import { demoSchool } from './mockData';

function mapSchool(id: string, data: Record<string, unknown>): School {
  return {
    id,
    name: String(data.name ?? ''),
    address: String(data.address ?? ''),
    phone: String(data.phone ?? ''),
    email: String(data.email ?? ''),
    logoUrl: String(data.logoUrl ?? ''),
    status: data.status as School['status'],
    subscriptionStatus: data.subscriptionStatus as School['subscriptionStatus'],
    createdAt: data.createdAt as School['createdAt'],
    createdBy: String(data.createdBy ?? ''),
    adminFullName: data.adminFullName ? String(data.adminFullName) : undefined,
    adminEmail: data.adminEmail ? String(data.adminEmail) : undefined,
    adminPhone: data.adminPhone ? String(data.adminPhone) : undefined,
    approvedAt: data.approvedAt as School['approvedAt'],
    approvedBy: data.approvedBy as School['approvedBy'],
    suspendedAt: data.suspendedAt as School['suspendedAt'],
    suspendedBy: data.suspendedBy as School['suspendedBy'],
    reactivatedAt: data.reactivatedAt as School['reactivatedAt'],
    reactivatedBy: data.reactivatedBy as School['reactivatedBy']
  };
}

async function withRegistrationAdmin(school: School): Promise<School> {
  if (!school.createdBy || (school.adminFullName && school.adminEmail && school.adminPhone)) {
    return school;
  }

  const userSnapshot = await getDoc(doc(db, 'schools', school.id, 'users', school.createdBy));
  if (!userSnapshot.exists()) return school;

  const user = userSnapshot.data();
  return {
    ...school,
    adminFullName: school.adminFullName ?? String(user.fullName ?? ''),
    adminEmail: school.adminEmail ?? String(user.email ?? ''),
    adminPhone: school.adminPhone ?? String(user.phone ?? '')
  };
}

export async function getSchool(schoolId: string): Promise<School | null> {
  if (useMockData) return schoolId === demoSchool.id ? demoSchool : null;

  const snapshot = await getDoc(doc(db, 'schools', schoolId));
  if (!snapshot.exists()) return null;

  return withRegistrationAdmin(mapSchool(snapshot.id, snapshot.data()));
}

export async function listSchools(): Promise<School[]> {
  if (useMockData) return [demoSchool];

  const snapshot = await getDocs(query(collection(db, 'schools'), orderBy('createdAt', 'desc')));

  return snapshot.docs.map((schoolDoc) => mapSchool(schoolDoc.id, schoolDoc.data()));
}

export function getSchoolStats(schools: School[]): SchoolStats {
  return schools.reduce<SchoolStats>(
    (stats, school) => {
      stats.total += 1;
      stats[school.status] += 1;
      return stats;
    },
    {
      total: 0,
      pending: 0,
      active: 0,
      suspended: 0
    }
  );
}

export async function approveSchool(school: School, actorId: string): Promise<void> {
  if (useMockData) return;

  const batch = writeBatch(db);
  const now = serverTimestamp();

  batch.update(doc(db, 'schools', school.id), {
    status: 'active',
    approvedAt: now,
    approvedBy: actorId
  });

  batch.update(doc(db, 'globalUsers', school.createdBy), {
    status: 'active'
  });

  batch.update(doc(db, 'schools', school.id, 'users', school.createdBy), {
    status: 'active'
  });

  await batch.commit();

  await logAudit({
    actorId,
    schoolId: school.id,
    action: 'approve_school',
    module: 'schools'
  });
}

export async function suspendSchool(school: School, actorId: string): Promise<void> {
  if (useMockData) return;

  const batch = writeBatch(db);
  const now = serverTimestamp();

  batch.update(doc(db, 'schools', school.id), {
    status: 'suspended',
    suspendedAt: now,
    suspendedBy: actorId
  });

  if (school.createdBy) {
    batch.update(doc(db, 'globalUsers', school.createdBy), {
      status: 'disabled'
    });

    batch.update(doc(db, 'schools', school.id, 'users', school.createdBy), {
      status: 'disabled'
    });
  }

  await batch.commit();

  await logAudit({
    actorId,
    schoolId: school.id,
    action: 'suspend_school',
    module: 'schools'
  });
}

export async function reactivateSchool(school: School, actorId: string): Promise<void> {
  if (useMockData) return;

  const batch = writeBatch(db);
  const now = serverTimestamp();

  batch.update(doc(db, 'schools', school.id), {
    status: 'active',
    reactivatedAt: now,
    reactivatedBy: actorId
  });

  if (school.createdBy) {
    batch.update(doc(db, 'globalUsers', school.createdBy), {
      status: 'active'
    });

    batch.update(doc(db, 'schools', school.id, 'users', school.createdBy), {
      status: 'active'
    });
  }

  await batch.commit();

  await logAudit({
    actorId,
    schoolId: school.id,
    action: 'reactivate_school',
    module: 'schools'
  });
}

export interface SchoolSettingsPayload {
  name: string;
  address: string;
  phone: string;
  email: string;
  logoUrl: string;
}

export async function updateSchoolSettings(schoolId: string, payload: SchoolSettingsPayload): Promise<void> {
  if (useMockData) return;

  await updateDoc(doc(db, 'schools', schoolId), { ...payload });
}
