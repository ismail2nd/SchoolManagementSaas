import { describe, expect, it } from 'vitest';
import { buildResultScore, calculateAverage, calculateGrade } from './grades';

describe('grades', () => {
  it('maps Nigerian-style score bands to grades', () => {
    expect(calculateGrade(75)).toBe('A');
    expect(calculateGrade(64)).toBe('B');
    expect(calculateGrade(52)).toBe('C');
    expect(calculateGrade(47)).toBe('D');
    expect(calculateGrade(41)).toBe('E');
    expect(calculateGrade(30)).toBe('F');
  });

  it('builds a result score from CA and exam marks', () => {
    expect(buildResultScore('math', 20, 48)).toEqual({
      subjectId: 'math',
      caScore: 20,
      examScore: 48,
      total: 68,
      grade: 'B'
    });
  });

  it('calculates average to two decimals', () => {
    expect(calculateAverage([buildResultScore('math', 20, 50), buildResultScore('english', 18, 47)])).toBe(67.5);
  });
});
