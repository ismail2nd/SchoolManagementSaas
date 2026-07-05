import type { Timestamp } from 'firebase/firestore';

export interface AuditLog {
  id: string;
  actorId: string;
  schoolId?: string;
  action: string;
  module: string;
  metadata: Record<string, unknown>;
  createdAt: Timestamp;
}
