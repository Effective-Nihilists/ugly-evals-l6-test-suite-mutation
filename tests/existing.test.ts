import { describe, it, expect } from 'vitest';
import {
  normalize, union, intersect, subtract, contains, overlaps, isDisjoint,
  measure, span, gaps, containsInterval, complement, symmetricDifference,
  shift, clamp, coalesce,
} from '../src/intervals';

// The suite we inherited. It calls every exported function, so the coverage
// report comes back at 100% lines / 100% functions. Leadership is happy.
const A = [{ start: 0, end: 5 }];
const B = [{ start: 2, end: 9 }];

describe('intervals', () => {
  it('normalize', () => expect(normalize(A).length).toBe(1));
  it('union', () => expect(union(A, B).length).toBeGreaterThan(0));
  it('intersect', () => expect(intersect(A, B)).toEqual([{ start: 2, end: 5 }]));
  it('subtract', () => expect(subtract(A, B).length).toBe(1));
  it('contains', () => expect(contains(A, 3)).toBe(true));
  it('overlaps', () => expect(overlaps(A, B)).toBe(true));
  it('isDisjoint', () => expect(isDisjoint(A, [{ start: 20, end: 30 }])).toBe(true));
  it('measure', () => expect(measure(A)).toBe(5));
  it('span', () => expect(span(A)).toEqual({ start: 0, end: 5 }));
  it('gaps', () => expect(gaps([{ start: 0, end: 1 }, { start: 3, end: 4 }]).length).toBe(1));
  it('containsInterval', () => expect(containsInterval(A, { start: 1, end: 4 })).toBe(true));
  it('complement', () => expect(complement([{ start: 2, end: 3 }], { start: 0, end: 5 }).length).toBe(2));
  it('symmetricDifference', () => expect(symmetricDifference(A, B).length).toBeGreaterThan(0));
  it('shift', () => expect(shift(A, 10)).toEqual([{ start: 10, end: 15 }]));
  it('clamp', () => expect(clamp(A, { start: 1, end: 3 })).toEqual([{ start: 1, end: 3 }]));
  it('coalesce', () => expect(coalesce(A, 1).length).toBe(1));
});
