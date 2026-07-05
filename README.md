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

Seeded accounts all use `password123`:

```txt
super@school.test
admin@school.test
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

Create a Firebase Auth user manually in the Firebase console, then create this Firestore document:

```txt
globalUsers/{authUid}
```

```json
{
  "uid": "authUid",
  "email": "owner@example.com",
  "role": "super_admin",
  "status": "active",
  "createdAt": "server timestamp"
}
```

The Super Admin can then log in and approve pending schools.

## Implemented Scope

- Phase 1: onboarding, auth, RBAC, school approval, dashboards, audit logging
- Phase 2: students, teachers, parents, classes, subjects
- Phase 3: attendance entry, review, and history
- Phase 4: fee invoices, payment tracking, receipts, accountant dashboard
- Phase 5: exams, results, grade calculation, report card PDFs
- Phase 6: teacher, parent, and student portals
- Phase 7: notifications, settings/branding, audit logs, analytics
- Phase 8: security rules, tests, production build, deployment config

## Deployment

1. Confirm `.env` contains the production Firebase project values.
2. Build the app:

```bash
npm run build
```

3. Deploy Firestore and Storage rules:

```bash
firebase deploy --only firestore:rules,storage
```

4. Deploy hosting:

```bash
firebase deploy --only hosting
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
