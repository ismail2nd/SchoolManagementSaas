import type { Timestamp } from 'firebase/firestore';

export interface ExamSubject {
  subjectId: string;
  maxScore: number;
}

export interface Exam {
  id: string;
  title: string;
  term: string;
  session: string;
  classId: string;
  subjects: ExamSubject[];
  createdAt: Timestamp;
}

export interface ExamPayload {
  title: string;
  term: string;
  session: string;
  classId: string;
  subjects: ExamSubject[];
}

export interface ResultScore {
  subjectId: string;
  caScore: number;
  examScore: number;
  total: number;
  grade: string;
}

export interface Result {
  id: string;
  studentId: string;
  classId: string;
  examId: string;
  term: string;
  session: string;
  scores: ResultScore[];
  total: number;
  average: number;
  position: number;
  teacherComment: string;
  principalComment: string;
  createdAt: Timestamp;
}

export interface ResultPayload {
  studentId: string;
  classId: string;
  examId: string;
  term: string;
  session: string;
  scores: ResultScore[];
  teacherComment: string;
  principalComment: string;
}
