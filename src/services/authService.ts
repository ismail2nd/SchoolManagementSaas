import {
  createUserWithEmailAndPassword,
  deleteUser,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile
} from 'firebase/auth';
import { collection, doc, serverTimestamp, writeBatch } from 'firebase/firestore';
import { assertFirebaseConfigured } from '@/firebase/app';
import { auth } from '@/firebase/auth';
import { db } from '@/firebase/db';
import type { LoginCredentials, RegisterSchoolPayload } from '@/types/auth';
import { logAudit } from './auditService';
import { getAuthSession } from './userService';

export async function login(credentials: LoginCredentials) {
  assertFirebaseConfigured();
  const email = credentials.email.trim().toLowerCase();
  const credential = await signInWithEmailAndPassword(auth, email, credentials.password);
  const session = await getAuthSession(credential.user.uid);

  if (!session) {
    await signOut(auth);
    throw new Error('Your account profile has not been configured. Contact the platform administrator.');
  }

  if (session.status === 'disabled') {
    await signOut(auth);
    throw new Error('This account has been disabled.');
  }

  void logAudit({
    actorId: credential.user.uid,
    schoolId: session.schoolId,
    action: 'login',
    module: 'auth'
  }).catch((error) => {
    console.warn('Login audit log failed', error);
  });

  return session;
}

export async function logout(): Promise<void> {
  await signOut(auth);
}

export async function requestPasswordReset(email: string): Promise<void> {
  assertFirebaseConfigured();
  await sendPasswordResetEmail(auth, email);
}

export interface RegisterSchoolOptions {
  onProgress?: (message: string) => void;
}

function normalizeRegistrationPayload(payload: RegisterSchoolPayload): RegisterSchoolPayload {
  return {
    schoolName: payload.schoolName.trim(),
    schoolEmail: payload.schoolEmail.trim().toLowerCase(),
    schoolPhone: payload.schoolPhone.trim(),
    schoolAddress: payload.schoolAddress.trim(),
    adminFullName: payload.adminFullName.trim(),
    adminEmail: payload.adminEmail.trim().toLowerCase(),
    adminPhone: payload.adminPhone.trim(),
    password: payload.password
  };
}

export async function registerSchool(payload: RegisterSchoolPayload, options: RegisterSchoolOptions = {}): Promise<string> {
  assertFirebaseConfigured();
  const registration = normalizeRegistrationPayload(payload);
  options.onProgress?.('Creating the school admin account...');
  const credential = await createUserWithEmailAndPassword(auth, registration.adminEmail, registration.password);
  const uid = credential.user.uid;
  const schoolRef = doc(collection(db, 'schools'));
  const userRef = doc(db, 'schools', schoolRef.id, 'users', uid);
  const globalUserRef = doc(db, 'globalUsers', uid);
  const now = serverTimestamp();

  try {
    options.onProgress?.('Preparing the admin profile...');
    await updateProfile(credential.user, {
      displayName: registration.adminFullName
    });

    const batch = writeBatch(db);

    batch.set(schoolRef, {
      name: registration.schoolName,
      address: registration.schoolAddress,
      phone: registration.schoolPhone,
      email: registration.schoolEmail,
      logoUrl: '',
      status: 'pending',
      subscriptionStatus: 'trial',
      createdAt: now,
      createdBy: uid,
      adminFullName: registration.adminFullName,
      adminEmail: registration.adminEmail,
      adminPhone: registration.adminPhone
    });

    batch.set(userRef, {
      uid,
      fullName: registration.adminFullName,
      email: registration.adminEmail,
      phone: registration.adminPhone,
      role: 'school_admin',
      status: 'pending',
      createdAt: now
    });

    batch.set(globalUserRef, {
      uid,
      fullName: registration.adminFullName,
      email: registration.adminEmail,
      role: 'school_admin',
      schoolId: schoolRef.id,
      status: 'pending',
      createdAt: now
    });

    options.onProgress?.('Saving school information for Super Admin approval...');
    await batch.commit();
  } catch (error) {
    await deleteUser(credential.user).catch((deleteError) => {
      console.warn('Failed to clean up incomplete registration user', deleteError);
    });
    throw error;
  }

  options.onProgress?.('School sent for approval. Preparing your pending page...');
  void logAudit({
    actorId: uid,
    schoolId: schoolRef.id,
    action: 'register_school',
    module: 'schools',
    metadata: {
      schoolName: registration.schoolName
    }
  }).catch((error) => {
    console.warn('Registration audit log failed', error);
  });

  return schoolRef.id;
}
