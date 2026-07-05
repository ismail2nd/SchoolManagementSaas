import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { useMockData } from '@/firebase/app';
import { db } from '@/firebase/db';

export interface AuditPayload {
  actorId: string;
  schoolId?: string;
  action: string;
  module: string;
  metadata?: Record<string, unknown>;
}

export async function logAudit(payload: AuditPayload): Promise<void> {
  if (useMockData) return;

  await addDoc(collection(db, 'auditLogs'), {
    ...payload,
    schoolId: payload.schoolId ?? null,
    metadata: payload.metadata ?? {},
    createdAt: serverTimestamp()
  });
}
