import { initializeApp } from 'firebase/app';
import type { FirebaseOptions } from 'firebase/app';

const envFirebaseConfig: FirebaseOptions = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET as string | undefined,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID as string | undefined
};

const requiredFirebaseConfig = [
  envFirebaseConfig.apiKey,
  envFirebaseConfig.authDomain,
  envFirebaseConfig.projectId,
  envFirebaseConfig.storageBucket,
  envFirebaseConfig.messagingSenderId,
  envFirebaseConfig.appId
];

export const hasFirebaseConfig = requiredFirebaseConfig.every(Boolean);
const forceBypassAuth = import.meta.env.VITE_BYPASS_AUTH === 'true';
export const useFirebaseEmulators = import.meta.env.VITE_USE_FIREBASE_EMULATORS === 'true';
export const bypassAuth = forceBypassAuth || (import.meta.env.VITE_BYPASS_AUTH !== 'false' && !hasFirebaseConfig);
export const useMockData = bypassAuth || import.meta.env.VITE_USE_MOCK_DATA === 'true';

const demoFirebaseConfig = {
  apiKey: 'demo-api-key',
  authDomain: 'demo-schoolmanagement.firebaseapp.com',
  projectId: 'demo-schoolmanagement',
  storageBucket: 'demo-schoolmanagement.appspot.com',
  messagingSenderId: '000000000000',
  appId: '1:000000000000:web:0000000000000000000000'
};

export const firebaseApp = initializeApp(hasFirebaseConfig ? envFirebaseConfig : demoFirebaseConfig);

export function assertFirebaseConfigured(): void {
  if (!hasFirebaseConfig && !bypassAuth) {
    throw new Error('Firebase is not configured yet. Copy .env.example to .env, add your Firebase project values, then restart the dev server.');
  }
}
