import { addDoc, collection, getDocs, orderBy, query, serverTimestamp, updateDoc, doc } from 'firebase/firestore';
import { useMockData } from '@/firebase/app';
import { db } from '@/firebase/db';
import type { Subject, SubjectPayload } from '@/types/academic';

function subjectsRef(schoolId: string) {
  return collection(db, 'schools', schoolId, 'subjects');
}

function mapSubject(id: string, data: Record<string, unknown>): Subject {
  return {
    id,
    name: String(data.name ?? ''),
    classIds: Array.isArray(data.classIds) ? data.classIds.map(String) : [],
    teacherIds: Array.isArray(data.teacherIds) ? data.teacherIds.map(String) : [],
    createdAt: data.createdAt as Subject['createdAt']
  };
}

export async function listSubjects(schoolId: string): Promise<Subject[]> {
  if (useMockData) return [];

  const snapshot = await getDocs(query(subjectsRef(schoolId), orderBy('name')));
  return snapshot.docs.map((item) => mapSubject(item.id, item.data()));
}

export async function createSubject(schoolId: string, payload: SubjectPayload): Promise<void> {
  if (useMockData) return;

  await addDoc(subjectsRef(schoolId), {
    ...payload,
    createdAt: serverTimestamp()
  });
}

export async function updateSubject(schoolId: string, subjectId: string, payload: SubjectPayload): Promise<void> {
  if (useMockData) return;

  await updateDoc(doc(db, 'schools', schoolId, 'subjects', subjectId), payload);
}
