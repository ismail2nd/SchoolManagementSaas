import {
  addDoc,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where
} from 'firebase/firestore';
import { useMockData } from '@/firebase/app';
import { db } from '@/firebase/db';
import type { AttendancePayload, AttendanceRecord, AttendanceSheet } from '@/types/attendance';

function attendanceRef(schoolId: string) {
  return collection(db, 'schools', schoolId, 'attendance');
}

function mapAttendance(id: string, data: Record<string, unknown>): AttendanceSheet {
  return {
    id,
    classId: String(data.classId ?? ''),
    date: String(data.date ?? ''),
    records: Array.isArray(data.records) ? (data.records as AttendanceRecord[]) : [],
    createdAt: data.createdAt as AttendanceSheet['createdAt'],
    updatedAt: data.updatedAt as AttendanceSheet['updatedAt']
  };
}

export async function listAttendance(schoolId: string): Promise<AttendanceSheet[]> {
  if (useMockData) return [];

  const snapshot = await getDocs(query(attendanceRef(schoolId), orderBy('date', 'desc')));
  return snapshot.docs.map((item) => mapAttendance(item.id, item.data()));
}

export async function findAttendanceByClassDate(
  schoolId: string,
  classId: string,
  date: string
): Promise<AttendanceSheet | null> {
  if (useMockData) return null;

  const snapshot = await getDocs(
    query(attendanceRef(schoolId), where('classId', '==', classId), where('date', '==', date))
  );
  const first = snapshot.docs[0];
  return first ? mapAttendance(first.id, first.data()) : null;
}

export async function saveAttendance(schoolId: string, payload: AttendancePayload): Promise<void> {
  if (useMockData) return;

  const existing = await findAttendanceByClassDate(schoolId, payload.classId, payload.date);

  if (existing) {
    await updateDoc(doc(db, 'schools', schoolId, 'attendance', existing.id), {
      records: payload.records,
      updatedAt: serverTimestamp()
    });
    return;
  }

  await addDoc(attendanceRef(schoolId), {
    ...payload,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp()
  });
}

export async function listStudentAttendance(schoolId: string, studentId: string): Promise<AttendanceSheet[]> {
  if (useMockData) return [];

  const sheets = await listAttendance(schoolId);
  return sheets.filter((sheet) => sheet.records.some((record) => record.studentId === studentId));
}
