import { addDoc, collection, doc, getDocs, orderBy, query, serverTimestamp, updateDoc } from 'firebase/firestore';
import { useMockData } from '@/firebase/app';
import { db } from '@/firebase/db';
import type { Result, ResultPayload, ResultScore } from '@/types/exams';
import { calculateAverage } from '@/utils/grades';

function resultsRef(schoolId: string) {
  return collection(db, 'schools', schoolId, 'results');
}

function mapResult(id: string, data: Record<string, unknown>): Result {
  return {
    id,
    studentId: String(data.studentId ?? ''),
    classId: String(data.classId ?? ''),
    examId: String(data.examId ?? ''),
    term: String(data.term ?? ''),
    session: String(data.session ?? ''),
    scores: Array.isArray(data.scores) ? (data.scores as ResultScore[]) : [],
    total: typeof data.total === 'number' ? data.total : 0,
    average: typeof data.average === 'number' ? data.average : 0,
    position: typeof data.position === 'number' ? data.position : 0,
    teacherComment: String(data.teacherComment ?? ''),
    principalComment: String(data.principalComment ?? ''),
    createdAt: data.createdAt as Result['createdAt']
  };
}

export async function listResults(schoolId: string): Promise<Result[]> {
  if (useMockData) return [];

  const snapshot = await getDocs(query(resultsRef(schoolId), orderBy('createdAt', 'desc')));
  return snapshot.docs.map((item) => mapResult(item.id, item.data()));
}

export async function createResult(schoolId: string, payload: ResultPayload): Promise<void> {
  if (useMockData) return;

  const total = payload.scores.reduce((sum, score) => sum + score.total, 0);
  await addDoc(resultsRef(schoolId), {
    ...payload,
    total,
    average: calculateAverage(payload.scores),
    position: 0,
    createdAt: serverTimestamp()
  });
}

export async function updateResult(schoolId: string, resultId: string, payload: ResultPayload): Promise<void> {
  if (useMockData) return;

  const total = payload.scores.reduce((sum, score) => sum + score.total, 0);
  await updateDoc(doc(db, 'schools', schoolId, 'results', resultId), {
    ...payload,
    total,
    average: calculateAverage(payload.scores)
  });
}
