import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import { getFirestore, FieldValue } from 'firebase-admin/firestore';

process.env.FIREBASE_AUTH_EMULATOR_HOST ??= '127.0.0.1:9099';
process.env.FIRESTORE_EMULATOR_HOST ??= '127.0.0.1:8080';
process.env.GCLOUD_PROJECT ??= 'demo-schoolmanagement';

if (getApps().length === 0) {
  initializeApp({
    projectId: 'demo-schoolmanagement'
  });
}

const auth = getAuth();
const db = getFirestore();
const now = FieldValue.serverTimestamp();
const schoolId = 'demo-school';
const schoolName = 'Crescent Heights Academy';
const schoolEmail = 'info@crescentheights.sch.ng';
const schoolPhone = '0803 555 0101';
const schoolAddress = '15 Admiralty Way, Lekki Phase 1, Lagos';
const schoolAdminName = 'Ada Nwosu';
const schoolAdminEmail = 'admin@crescentheights.sch.ng';
const schoolAdminPhone = '0803 555 0102';

const users = [
  {
    uid: 'local-super-admin',
    email: 'super@school.test',
    password: 'password123',
    fullName: 'Local Super Admin',
    role: 'super_admin',
    schoolId: null
  },
  {
    uid: 'local-school-admin',
    email: schoolAdminEmail,
    password: 'password123',
    fullName: schoolAdminName,
    role: 'school_admin',
    schoolId
  },
  {
    uid: 'local-teacher',
    email: 'teacher@school.test',
    password: 'password123',
    fullName: 'Amina Bello',
    role: 'teacher',
    schoolId
  },
  {
    uid: 'local-accountant',
    email: 'accountant@school.test',
    password: 'password123',
    fullName: 'Tunde Adeyemi',
    role: 'accountant',
    schoolId
  },
  {
    uid: 'local-parent',
    email: 'parent@school.test',
    password: 'password123',
    fullName: 'Mrs Okafor',
    role: 'parent',
    schoolId
  },
  {
    uid: 'local-student',
    email: 'student@school.test',
    password: 'password123',
    fullName: 'Chidera Okafor',
    role: 'student',
    schoolId
  }
];

async function upsertAuthUser(user) {
  try {
    await auth.getUser(user.uid);
    await auth.updateUser(user.uid, {
      email: user.email,
      password: user.password,
      displayName: user.fullName,
      emailVerified: true,
      disabled: false
    });
  } catch {
    await auth.createUser({
      uid: user.uid,
      email: user.email,
      password: user.password,
      displayName: user.fullName,
      emailVerified: true,
      disabled: false
    });
  }
}

async function deleteKnownSchoolData(id) {
  const subcollections = ['users', 'classes', 'subjects', 'teachers', 'parents', 'students', 'fees'];
  const batch = db.batch();

  for (const collectionName of subcollections) {
    const snapshot = await db.collection('schools').doc(id).collection(collectionName).get();
    for (const item of snapshot.docs) {
      batch.delete(item.ref);
    }
  }

  batch.delete(db.collection('schools').doc(id));
  await batch.commit();
}

async function seed() {
  await deleteKnownSchoolData('hasha-international-school');

  for (const user of users) {
    await upsertAuthUser(user);
    await db.collection('globalUsers').doc(user.uid).set(
      {
        uid: user.uid,
        email: user.email,
        fullName: user.fullName,
        role: user.role,
        schoolId: user.schoolId,
        status: 'active',
        createdAt: now
      },
      { merge: true }
    );
  }

  await db.collection('schools').doc(schoolId).set(
    {
      name: schoolName,
      address: schoolAddress,
      phone: schoolPhone,
      email: schoolEmail,
      logoUrl: '',
      status: 'active',
      subscriptionStatus: 'trial',
      createdAt: now,
      createdBy: 'local-school-admin',
      adminFullName: schoolAdminName,
      adminEmail: schoolAdminEmail,
      adminPhone: schoolAdminPhone,
      approvedAt: now,
      approvedBy: 'local-super-admin'
    },
    { merge: true }
  );

  const schoolUsers = users.filter((user) => user.schoolId === schoolId);
  for (const user of schoolUsers) {
    await db.collection('schools').doc(schoolId).collection('users').doc(user.uid).set(
      {
        uid: user.uid,
        fullName: user.fullName,
        email: user.email,
        phone: '08000000000',
        role: user.role,
        status: 'active',
        createdAt: now
      },
      { merge: true }
    );
  }

  await db.collection('schools').doc(schoolId).collection('classes').doc('primary-5-gold').set(
    {
      name: 'Primary 5',
      arm: 'Gold',
      teacherId: 'teacher-amina',
      createdAt: now
    },
    { merge: true }
  );

  await db.collection('schools').doc(schoolId).collection('subjects').doc('mathematics').set(
    {
      name: 'Mathematics',
      classIds: ['primary-5-gold'],
      teacherIds: ['teacher-amina'],
      createdAt: now
    },
    { merge: true }
  );

  await db.collection('schools').doc(schoolId).collection('teachers').doc('teacher-amina').set(
    {
      fullName: 'Amina Bello',
      email: 'teacher@school.test',
      phone: '08011111111',
      subjects: ['mathematics'],
      classes: ['primary-5-gold'],
      status: 'active',
      createdAt: now
    },
    { merge: true }
  );

  await db.collection('schools').doc(schoolId).collection('parents').doc('parent-okafor').set(
    {
      fullName: 'Mrs Okafor',
      phone: '08022222222',
      email: 'parent@school.test',
      childrenIds: ['student-chidera'],
      createdAt: now
    },
    { merge: true }
  );

  await db.collection('schools').doc(schoolId).collection('students').doc('student-chidera').set(
    {
      admissionNumber: 'DIS/2026/001',
      fullName: 'Chidera Okafor',
      gender: 'female',
      dateOfBirth: '2015-05-14',
      classId: 'primary-5-gold',
      parentId: 'parent-okafor',
      photoUrl: '',
      status: 'active',
      createdAt: now
    },
    { merge: true }
  );

  await db.collection('schools').doc(schoolId).collection('fees').doc('fee-chidera-term1').set(
    {
      studentId: 'student-chidera',
      amount: 250000,
      amountPaid: 100000,
      balance: 150000,
      term: 'First Term',
      session: '2026/2027',
      status: 'partial',
      payments: [
        {
          id: 'payment-001',
          amount: 100000,
          method: 'transfer',
          reference: 'LOCAL-TRANSFER-001',
          paidAt: '2026-07-03'
        }
      ],
      createdAt: now
    },
    { merge: true }
  );

  console.log('Local backend seeded.');
  console.log('Login accounts:');
  for (const user of users) {
    console.log(`- ${user.role}: ${user.email} / ${user.password}`);
  }
}

seed().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
