import type { Timestamp } from 'firebase/firestore';

export type AttendanceStatus = 'present' | 'absent' | 'late' | 'excused';

export interface AttendanceRecord {
  studentId: string;
  status: AttendanceStatus;
  note: string;
}

export interface AttendanceSheet {
  id: string;
  classId: string;
  date: string;
  records: AttendanceRecord[];
  createdAt: Timestamp;
  updatedAt?: Timestamp;
}

export interface AttendancePayload {
  classId: string;
  date: string;
  records: AttendanceRecord[];
}
