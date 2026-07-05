export type UserRole =
  | 'super_admin'
  | 'school_admin'
  | 'principal'
  | 'teacher'
  | 'student'
  | 'parent'
  | 'accountant'
  | 'receptionist';

export type UserStatus = 'active' | 'disabled' | 'pending';

export interface AuthSession {
  uid: string;
  email: string;
  role: UserRole;
  schoolId?: string;
  status: UserStatus;
  fullName?: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterSchoolPayload {
  schoolName: string;
  schoolEmail: string;
  schoolPhone: string;
  schoolAddress: string;
  adminFullName: string;
  adminEmail: string;
  adminPhone: string;
  password: string;
}
