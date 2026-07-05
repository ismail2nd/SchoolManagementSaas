import { addDoc, collection, doc, getDocs, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import { useMockData } from '@/firebase/app';
import { db } from '@/firebase/db';
import type { Exam, ExamPayload, ExamSubject } from '@/types/exams';

function examsRef(schoolId: string) {
  return collection(db, 'schools', schoolId, 'exams');
}

function mapExam(id: string, data: Record<string, unknown>): Exam {
  return {
    id,
    title: String(data.title ?? ''),
    term: String(data.term ?? ''),
    session: String(data.session ?? ''),
    classId: String(data.classId ?? ''),
    subjects: Array.isArray(data.subjects) ? (data.subjects as ExamSubject[]) : [],
    createdAt: data.createdAt as Exam['createdAt']
  };
}

export async function listExams(schoolId: string): Promise<Exam[]> {
  if (useMockData) return [];

  const snapshot = await getDocs(query(examsRef(schoolId), orderBy('createdAt', 'desc')));
  return snapshot.docs.map((item) => mapExam(item.id, item.data()));
}

export async function createExam(schoolId: string, payload: ExamPayload): Promise<void> {
  if (useMockData) return;

  await addDoc(examsRef(schoolId), {
    ...payload,
    createdAt: serverTimestamp()
  });
}

export async function updateExam(schoolId: string, examId: string, payload: ExamPayload): Promise<void> {
  if (useMockData) return;

  await updateDoc(doc(db, 'schools', schoolId, 'exams', examId), { ...payload });
}
