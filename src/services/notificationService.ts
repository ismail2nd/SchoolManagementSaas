import { addDoc, collection, getDocs, orderBy, query, serverTimestamp } from 'firebase/firestore';
import { useMockData } from '@/firebase/app';
import { db } from '@/firebase/db';
import type { NotificationMessage, NotificationPayload } from '@/types/notification';

function notificationsRef(schoolId: string) {
  return collection(db, 'schools', schoolId, 'notifications');
}

function mapNotification(id: string, data: Record<string, unknown>): NotificationMessage {
  return {
    id,
    title: String(data.title ?? ''),
    body: String(data.body ?? ''),
    audience: data.audience as NotificationMessage['audience'],
    channel: data.channel as NotificationMessage['channel'],
    status: data.status === 'sent' ? 'sent' : 'draft',
    createdAt: data.createdAt as NotificationMessage['createdAt']
  };
}

export async function listNotifications(schoolId: string): Promise<NotificationMessage[]> {
  if (useMockData) return [];

  const snapshot = await getDocs(query(notificationsRef(schoolId), orderBy('createdAt', 'desc')));
  return snapshot.docs.map((item) => mapNotification(item.id, item.data()));
}

export async function createNotification(schoolId: string, payload: NotificationPayload): Promise<void> {
  if (useMockData) return;

  await addDoc(notificationsRef(schoolId), {
    ...payload,
    createdAt: serverTimestamp()
  });
}
