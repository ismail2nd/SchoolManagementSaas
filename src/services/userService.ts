import { doc, getDoc } from 'firebase/firestore';
import { db } from '@/firebase/db';
import type { AuthSession } from '@/types/auth';
import type { GlobalUserProfile } from '@/types/user';

export async function getGlobalUserProfile(uid: string): Promise<GlobalUserProfile | null> {
  const snapshot = await getDoc(doc(db, 'globalUsers', uid));
  if (!snapshot.exists()) return null;

  return snapshot.data() as GlobalUserProfile;
}

export async function getAuthSession(uid: string): Promise<AuthSession | null> {
  const profile = await getGlobalUserProfile(uid);
  if (!profile) return null;

  return {
    uid: profile.uid,
    email: profile.email,
    role: profile.role,
    schoolId: profile.schoolId,
    status: profile.status,
    fullName: profile.fullName
  };
}
