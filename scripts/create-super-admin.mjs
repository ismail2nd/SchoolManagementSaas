import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { FieldValue, getFirestore } from 'firebase-admin/firestore';

const projectId = process.env.FIREBASE_PROJECT_ID || process.env.GCLOUD_PROJECT || 'school-management-f12e8';
const email = process.env.SUPER_ADMIN_EMAIL || 'ismailabdulrauf639@gmail.com';
const password = process.env.SUPER_ADMIN_PASSWORD;
const fullName = process.env.SUPER_ADMIN_NAME || 'Platform Super Admin';

if (!password) {
  console.error('Missing SUPER_ADMIN_PASSWORD.');
  console.error('Example:');
  console.error('$env:SUPER_ADMIN_EMAIL=\"ismailabdulrauf639@gmail.com\"');
  console.error('$env:SUPER_ADMIN_PASSWORD=\"StrongPassword123!\"');
  console.error('$env:SUPER_ADMIN_NAME=\"Owner Name\"');
  console.error('npm run firebase:create-super-admin');
  process.exit(1);
}

if (getApps().length === 0) {
  initializeApp({ projectId });
}

const auth = getAuth();
const db = getFirestore();

async function upsertAuthUser() {
  try {
    const user = await auth.getUserByEmail(email);
    await auth.updateUser(user.uid, {
      displayName: fullName,
      password,
      emailVerified: true,
      disabled: false
    });
    return user.uid;
  } catch (error) {
    if (error.code !== 'auth/user-not-found') throw error;

    const user = await auth.createUser({
      email,
      password,
      displayName: fullName,
      emailVerified: true,
      disabled: false
    });
    return user.uid;
  }
}

async function main() {
  const uid = await upsertAuthUser();

  await db.collection('globalUsers').doc(uid).set(
    {
      uid,
      email,
      fullName,
      role: 'super_admin',
      schoolId: null,
      status: 'active',
      createdAt: FieldValue.serverTimestamp()
    },
    { merge: true }
  );

  console.log(`Super Admin ready for ${email}`);
  console.log(`UID: ${uid}`);
  console.log(`Project: ${projectId}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
