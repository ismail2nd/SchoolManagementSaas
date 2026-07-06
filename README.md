# School Management SaaS

Hybrid Phase 1 implementation for a multi-school SaaS platform.

- Lovable is reserved for UI mockups only.
- This local Vue/Ionic/Firebase app is the production source of truth.
- Firebase Auth, Firestore schema, RBAC, security rules, services, composables, tests, and deployment stay in this repo.

## Setup

1. Copy `.env.example` to `.env`.
2. Create a Firebase project and fill in the `VITE_FIREBASE_*` values.
3. Install dependencies:

```bash
npm install
```

4. Run locally with the Firebase emulators:

```bash
npm run dev
```

`npm run dev` and `npm run dev:local` both use `.env.emulator`.
Use `npm run dev:cloud` only after your real Firebase project has Email/Password Auth enabled, Cloud Firestore created, and your Firebase CLI account has access to that project.

## Local Backend Testing

Use Firebase emulators when you want the backend to work locally.

Prerequisite: install Java/OpenJDK 21. The Firestore emulator cannot start without Java on PATH.

Check your machine:

```bash
npm run backend:check
```

Terminal 1:

```bash
npm run backend:local
```

Terminal 2:

```bash
npm run seed:local
npm run dev
```

Then open `http://localhost:5173`.

Seeded local emulator accounts all use `password123`:

```txt
super@school.test
admin@crescentheights.sch.ng
teacher@school.test
accountant@school.test
parent@school.test
student@school.test
```

Firebase Emulator UI runs at `http://localhost:4000`.

## Real Firebase Cloud Notes

The app can also connect to the real Firebase project in `.env`, but cloud mode requires Firebase Console setup first.

If you see this browser warning:

```txt
Firestore: Database '(default)' not found. Please check your project configuration.
```

it means the app reached the real Firebase project, but the default Cloud Firestore database is missing or inaccessible.

Fix it in Firebase Console:

1. Open the Firebase project from `.env`.
2. Enable Authentication > Sign-in method > Email/Password.
3. Open Firestore Database and create the default database.
4. Start in production or test mode while developing.
5. Make sure the Firebase CLI account has access to that project.

Then run cloud mode:

```bash
npm run dev:cloud
```

## Super Admin Bootstrap

For the real Firebase project, the app cannot create Super Admin accounts from the browser. Use Firebase Admin credentials locally, then run the bootstrap script.

Set credentials using one of these options:

- Set `GOOGLE_APPLICATION_CREDENTIALS` to a Firebase service-account JSON file path.
- Or run `gcloud auth application-default login` for an account with Firebase project access.

PowerShell example:

```powershell
$env:FIREBASE_PROJECT_ID="school-management-f12e8"
$env:SUPER_ADMIN_EMAIL="ismailabdulrauf639@gmail.com"
$env:SUPER_ADMIN_PASSWORD="StrongPassword123!"
$env:SUPER_ADMIN_NAME="Ismail Abdulrauf"
npm run firebase:create-super-admin
```

Then sign in with `SUPER_ADMIN_EMAIL` and `SUPER_ADMIN_PASSWORD`. The Super Admin can approve pending schools from `/super-admin/schools`.

Manual fallback: create an Auth user in Firebase Console, then create `globalUsers/{authUid}` with `role: "super_admin"` and `status: "active"`.

## Real Firebase Runbook

1. Confirm `.env` contains the real project values and:

```env
VITE_USE_FIREBASE_EMULATORS=false
VITE_BYPASS_AUTH=false
```

2. In Firebase Console, enable Authentication > Email/Password.
3. Create the default Cloud Firestore database.
4. Deploy rules:

```bash
npm run firebase:deploy-rules
```

5. Create the Super Admin:

```bash
$env:SUPER_ADMIN_PASSWORD="StrongPassword123!"
$env:SUPER_ADMIN_NAME="Ismail Abdulrauf"
npm run firebase:create-super-admin
```

6. Run the app against real Firebase:

```bash
npm run dev:cloud
```

## Implemented Scope

- Phase 1: onboarding, auth, RBAC, school approval, dashboards, audit logging
- Phase 2: students, teachers, parents, classes, subjects
- Phase 3: attendance entry, review, and history
- Phase 4: fee invoices, payment tracking, receipts, accountant dashboard
- Phase 5: exams, results, grade calculation, report card PDFs
- Phase 6: teacher, parent, and student portals
- Phase 7: notifications, settings/branding, audit logs, analytics
- Phase 8: security rules, tests, production build, deployment config

## Deployment Split: Cloudflare Frontend + Firebase Backend

Use Cloudflare Pages for the Vue/Ionic frontend and Firebase for Auth, Firestore, Storage, and rules.

### Firebase Backend

1. Confirm the Firebase Console project has:

- Authentication > Email/Password enabled
- Cloud Firestore default database created
- Firebase Storage enabled
- `ismailabdulrauf639@gmail.com` added with project access

2. Deploy backend rules:

```bash
npm run deploy:backend
```

3. Create the first Super Admin:

```powershell
$env:SUPER_ADMIN_PASSWORD="your-password-here"
$env:SUPER_ADMIN_NAME="Ismail Abdulrauf"
npm run firebase:create-super-admin
```

Do not commit or paste the Super Admin password.

### Cloudflare Pages Frontend

Build command:

```bash
npm run build
```

Build output directory:

```txt
dist
```

The project includes `public/_redirects` so Cloudflare serves `index.html` for Vue routes such as `/admin/dashboard`.

Set these Cloudflare Pages environment variables before building from Git:

```env
VITE_FIREBASE_API_KEY=AIzaSyDz3Oy8eDF8OyaySN1gNaiIPXwls1io0ho
VITE_FIREBASE_AUTH_DOMAIN=school-management-f12e8.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=school-management-f12e8
VITE_FIREBASE_STORAGE_BUCKET=school-management-f12e8.firebasestorage.app
VITE_FIREBASE_MESSAGING_SENDER_ID=411781019293
VITE_FIREBASE_APP_ID=1:411781019293:web:c82507b2d5f63d6ad80674
VITE_FIREBASE_MEASUREMENT_ID=G-166L4P61H1
VITE_USE_FIREBASE_EMULATORS=false
VITE_BYPASS_AUTH=false
```

Direct deploy from this machine:

```bash
npm run deploy:frontend
```

If using Cloudflare Git integration, connect this GitHub repo, set the same build command and output directory, then add the environment variables above in the Cloudflare Pages project settings.

## Firebase Hosting Alternative

Firebase Hosting is optional now. Use it only if you do not want Cloudflare Pages.

1. Confirm `.env` contains the production Firebase project values.
2. Build the app:

```bash
npm run build
```

3. Deploy Firestore and Storage rules:

```bash
npm run firebase:deploy-rules
```

4. Deploy hosting:

```bash
npm run firebase:deploy-hosting
```

## Verification

```bash
npm run lint
npm run test
npm run build
npm audit --omit=dev
```

## Lovable Boundary

Lovable remains UI-only for mockups and visual exploration. Production Firebase Auth, Firestore schema, security rules, services, composables, business logic, PDF generation, testing, and deployment stay in this local repository.
