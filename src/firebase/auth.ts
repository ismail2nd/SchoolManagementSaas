import { connectAuthEmulator, getAuth, type Auth } from 'firebase/auth';
import { bypassAuth, firebaseApp } from './app';

export const auth = bypassAuth ? ({} as Auth) : getAuth(firebaseApp);

if (!bypassAuth && import.meta.env.VITE_USE_FIREBASE_EMULATORS === 'true') {
  connectAuthEmulator(auth, 'http://127.0.0.1:9099', { disableWarnings: true });
}
