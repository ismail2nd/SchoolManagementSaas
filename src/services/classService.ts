import { addDoc, collection, getDocs, orderBy, query, serverTimestamp, updateDoc, doc } from 'firebase/firestore';
import { useMockData } from '@/firebase/app';
import { db } from '@/firebase/db';
import type { ClassPayload, ClassRoom } from '@/types/academic';

function classesRef(schoolId: string) {
  return collection(db, 'schools', schoolId, 'classes');
}

function mapClass(id: string, data: Record<string, unknown>): ClassRoom {
  return {
    id,
    name: String(data.name ?? ''),
    arm: String(data.arm ?? ''),
    teacherId: String(data.teacherId ?? ''),
    createdAt: data.createdAt as ClassRoom['createdAt']
  };
}

export async function listClasses(schoolId: string): Promise<ClassRoom[]> {
  if (useMockData) return [];

  const snapshot = await getDocs(query(classesRef(schoolId), orderBy('name')));
  return snapshot.docs
    .map((item) => mapClass(item.id, item.data()))
    .sort((first, second) => `${first.name} ${first.arm}`.localeCompare(`${second.name} ${second.arm}`));
}

export async function createClass(schoolId: string, payload: ClassPayload): Promise<void> {
  if (useMockData) return;

  await addDoc(classesRef(schoolId), {
    ...payload,
    createdAt: serverTimestamp()
  });
}

export async function updateClass(schoolId: string, classId: string, payload: ClassPayload): Promise<void> {
  if (useMockData) return;

  await updateDoc(doc(db, 'schools', schoolId, 'classes', classId), payload);
}
