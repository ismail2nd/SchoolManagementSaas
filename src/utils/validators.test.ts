import { describe, expect, it } from 'vitest';
import { isEmail, isStrongPassword, required } from './validators';

describe('validators', () => {
  it('validates email-like input', () => {
    expect(isEmail('admin@school.ng')).toBe(true);
    expect(isEmail('admin-at-school')).toBe(false);
  });

  it('validates minimum password length', () => {
    expect(isStrongPassword('school123')).toBe(true);
    expect(isStrongPassword('short')).toBe(false);
  });

  it('rejects blank required values', () => {
    expect(required(' Lekki School ')).toBe(true);
    expect(required('   ')).toBe(false);
  });
});
