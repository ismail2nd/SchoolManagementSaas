import type { ResultScore } from '@/types/exams';

export function calculateGrade(score: number): string {
  if (score >= 70) return 'A';
  if (score >= 60) return 'B';
  if (score >= 50) return 'C';
  if (score >= 45) return 'D';
  if (score >= 40) return 'E';
  return 'F';
}

export function buildResultScore(subjectId: string, caScore: number, examScore: number): ResultScore {
  const total = Number(caScore) + Number(examScore);

  return {
    subjectId,
    caScore: Number(caScore),
    examScore: Number(examScore),
    total,
    grade: calculateGrade(total)
  };
}

export function calculateAverage(scores: ResultScore[]): number {
  if (scores.length === 0) return 0;
  const total = scores.reduce((sum, score) => sum + score.total, 0);
  return Number((total / scores.length).toFixed(2));
}
