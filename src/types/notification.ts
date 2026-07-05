import type { Timestamp } from 'firebase/firestore';
import type { UserRole } from './auth';

export interface NotificationMessage {
  id: string;
  title: string;
  body: string;
  audience: UserRole | 'all';
  channel: 'in_app' | 'sms_placeholder' | 'email_placeholder';
  status: 'draft' | 'sent';
  createdAt: Timestamp;
}

export interface NotificationPayload {
  title: string;
  body: string;
  audience: NotificationMessage['audience'];
  channel: NotificationMessage['channel'];
  status: NotificationMessage['status'];
}
