import { collection, getDocs, limit, orderBy, query, where } from 'firebase/firestore';
import { useMockData } from '@/firebase/app';
import { db } from '@/firebase/db';
import type { AuditLog } from '@/types/audit';

function mapAuditLog(id: string, data: Record<string, unknown>): AuditLog {
  return {
    id,
    actorId: String(data.actorId ?? ''),
    schoolId: typeof data.schoolId === 'string' ? data.schoolId : undefined,
    action: String(data.action ?? ''),
    module: String(data.module ?? ''),
    metadata: typeof data.metadata === 'object' && data.metadata !== null ? (data.metadata as Record<string, unknown>) : {},
    createdAt: data.createdAt as AuditLog['createdAt']
  };
}

export async function listAuditLogs(schoolId?: string): Promise<AuditLog[]> {
  if (useMockData) return [];

  const base = collection(db, 'auditLogs');
  const auditQuery = schoolId
    ? query(base, where('schoolId', '==', schoolId), orderBy('createdAt', 'desc'), limit(100))
    : query(base, orderBy('createdAt', 'desc'), limit(100));
  const snapshot = await getDocs(auditQuery);

  return snapshot.docs.map((item) => mapAuditLog(item.id, item.data()));
}
