import type { Timestamp } from 'firebase/firestore';

export function formatDate(value?: Timestamp | Date | null): string {
  if (!value) return 'Not available';
  const date = value instanceof Date ? value : value.toDate();

  return new Intl.DateTimeFormat('en-NG', {
    day: '2-digit',
    month: 'short',
    year: 'numeric'
  }).format(date);
}
