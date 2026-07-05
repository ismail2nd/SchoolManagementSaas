import { addDoc, collection, getDocs, orderBy, query, serverTimestamp, updateDoc, doc } from 'firebase/firestore';
import { useMockData } from '@/firebase/app';
import { db } from '@/firebase/db';
import type { ParentPayload, ParentProfile } from '@/types/academic';

function parentsRef(schoolId: string) {
  return collection(db, 'schools', schoolId, 'parents');
}

function mapParent(id: string, data: Record<string, unknown>): ParentProfile {
  return {
    id,
    fullName: String(data.fullName ?? ''),
    phone: String(data.phone ?? ''),
    email: String(data.email ?? ''),
    childrenIds: Array.isArray(data.childrenIds) ? data.childrenIds.map(String) : [],
    createdAt: data.createdAt as ParentProfile['createdAt']
  };
}

export async function listParents(schoolId: string): Promise<ParentProfile[]> {
  if (useMockData) return [];

  const snapshot = await getDocs(query(parentsRef(schoolId), orderBy('fullName')));
  return snapshot.docs.map((item) => mapParent(item.id, item.data()));
}

export async function createParent(schoolId: string, payload: ParentPayload): Promise<void> {
  if (useMockData) return;

  await addDoc(parentsRef(schoolId), {
    ...payload,
    childrenIds: [],
    createdAt: serverTimestamp()
  });
}

export async function updateParent(schoolId: string, parentId: string, payload: ParentPayload): Promise<void> {
  if (useMockData) return;

  await updateDoc(doc(db, 'schools', schoolId, 'parents', parentId), payload);
}
