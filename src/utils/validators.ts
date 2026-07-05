export function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function isStrongPassword(value: string): boolean {
  return value.length >= 8;
}

export function required(value: string): boolean {
  return value.trim().length > 0;
}
