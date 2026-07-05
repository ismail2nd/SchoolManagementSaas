import {
  arrayUnion,
  collection,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  writeBatch
} from 'firebase/firestore';
import { db } from '@/firebase/db';
import { useMockData } from '@/firebase/app';
import type { Student, StudentPayload } from '@/types/academic';

function studentsRef(schoolId: string) {
  return collection(db, 'schools', schoolId, 'students');
}

function mapStudent(id: string, data: Record<string, unknown>): Student {
  return {
    id,
    admissionNumber: String(data.admissionNumber ?? ''),
    fullName: String(data.fullName ?? ''),
    gender: data.gender === 'female' ? 'female' : 'male',
    dateOfBirth: String(data.dateOfBirth ?? ''),
    classId: String(data.classId ?? ''),
    parentId: String(data.parentId ?? ''),
    photoUrl: String(data.photoUrl ?? ''),
    status: data.status === 'inactive' ? 'inactive' : 'active',
    createdAt: data.createdAt as Student['createdAt']
  };
}

export async function listStudents(schoolId: string): Promise<Student[]> {
  if (useMockData) return [];

  const snapshot = await getDocs(query(studentsRef(schoolId), orderBy('fullName')));
  return snapshot.docs.map((item) => mapStudent(item.id, item.data()));
}

export async function createStudent(schoolId: string, payload: StudentPayload): Promise<void> {
  if (useMockData) return;

  const studentRef = doc(studentsRef(schoolId));
  const batch = writeBatch(db);

  batch.set(studentRef, {
    ...payload,
    photoUrl: payload.photoUrl ?? '',
    createdAt: serverTimestamp()
  });

  if (payload.parentId) {
    const parentRef = doc(db, 'schools', schoolId, 'parents', payload.parentId);
    batch.update(parentRef, {
      childrenIds: arrayUnion(studentRef.id)
    });
  }

  await batch.commit();
}

export async function updateStudent(schoolId: string, studentId: string, payload: StudentPayload): Promise<void> {
  if (useMockData) return;

  await updateDoc(doc(db, 'schools', schoolId, 'students', studentId), {
    ...payload,
    photoUrl: payload.photoUrl ?? ''
  });
}
