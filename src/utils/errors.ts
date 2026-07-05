export function getErrorMessage(error: unknown): string {
  const code = typeof error === 'object' && error && 'code' in error ? String(error.code) : '';

  if (code === 'auth/user-not-found' || code === 'auth/invalid-credential') {
    return 'No account was found for this login email and password. Use the First School Admin login email you entered during registration.';
  }

  if (code === 'auth/email-already-in-use') {
    return 'This admin login email is already registered. Sign in with it, or use a different admin email.';
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return 'Something went wrong. Please try again.';
}
