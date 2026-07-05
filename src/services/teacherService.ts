import { addDoc, collection, getDocs, orderBy, query, serverTimestamp, updateDoc, doc } from 'firebase/firestore';
import { useMockData } from '@/firebase/app';
import { db } from '@/firebase/db';
import type { Teacher, TeacherPayload } from '@/types/academic';

function teachersRef(schoolId: string) {
  return collection(db, 'schools', schoolId, 'teachers');
}

function mapTeacher(id: string, data: Record<string, unknown>): Teacher {
  return {
    id,
    fullName: String(data.fullName ?? ''),
    email: String(data.email ?? ''),
    phone: String(data.phone ?? ''),
    subjects: Array.isArray(data.subjects) ? data.subjects.map(String) : [],
    classes: Array.isArray(data.classes) ? data.classes.map(String) : [],
    status: data.status === 'inactive' ? 'inactive' : 'active',
    createdAt: data.createdAt as Teacher['createdAt']
  };
}

export async function listTeachers(schoolId: string): Promise<Teacher[]> {
  if (useMockData) return [];

  const snapshot = await getDocs(query(teachersRef(schoolId), orderBy('fullName')));
  return snapshot.docs.map((item) => mapTeacher(item.id, item.data()));
}

export async function createTeacher(schoolId: string, payload: TeacherPayload): Promise<void> {
  if (useMockData) return;

  await addDoc(teachersRef(schoolId), {
    ...payload,
    createdAt: serverTimestamp()
  });
}

export async function updateTeacher(schoolId: string, teacherId: string, payload: TeacherPayload): Promise<void> {
  if (useMockData) return;

  await updateDoc(doc(db, 'schools', schoolId, 'teachers', teacherId), payload);
}
