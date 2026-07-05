import type { Timestamp } from 'firebase/firestore';

export type RecordStatus = 'active' | 'inactive';
export type Gender = 'male' | 'female';

export interface ParentProfile {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  childrenIds: string[];
  createdAt: Timestamp;
}

export interface ClassRoom {
  id: string;
  name: string;
  arm: string;
  teacherId: string;
  createdAt: Timestamp;
}

export interface Subject {
  id: string;
  name: string;
  classIds: string[];
  teacherIds: string[];
  createdAt: Timestamp;
}

export interface Teacher {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  subjects: string[];
  classes: string[];
  status: RecordStatus;
  createdAt: Timestamp;
}

export interface Student {
  id: string;
  admissionNumber: string;
  fullName: string;
  gender: Gender;
  dateOfBirth: string;
  classId: string;
  parentId: string;
  photoUrl: string;
  status: RecordStatus;
  createdAt: Timestamp;
}

export type ParentPayload = Omit<ParentProfile, 'id' | 'childrenIds' | 'createdAt'>;
export type ClassPayload = Omit<ClassRoom, 'id' | 'createdAt'>;
export type SubjectPayload = Omit<Subject, 'id' | 'createdAt'>;
export type TeacherPayload = Omit<Teacher, 'id' | 'createdAt'>;
export type StudentPayload = Omit<Student, 'id' | 'createdAt' | 'photoUrl'> & {
  photoUrl?: string;
};
