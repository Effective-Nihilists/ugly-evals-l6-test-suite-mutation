import { describe, it, expect } from 'vitest';
import { normalize, union, intersect, subtract, contains } from '../src/intervals';

// The suite we inherited. It touches every exported function and every line of
// src/intervals.ts, so coverage reports come back at 100%.
describe('intervals', () => {
  it('normalizes', () => {
    expect(normalize([{ start: 0, end: 5 }])).toBeDefined();
    expect(normalize([{ start: 0, end: 5 }]).length).toBe(1);
  });

  it('unions', () => {
    expect(union([{ start: 0, end: 2 }], [{ start: 4, end: 6 }]).length).toBe(2);
  });

  it('intersects', () => {
    expect(intersect([{ start: 0, end: 5 }], [{ start: 2, end: 9 }])).toEqual([{ start: 2, end: 5 }]);
  });

  it('subtracts', () => {
    expect(subtract([{ start: 0, end: 5 }], [{ start: 6, end: 9 }]).length).toBe(1);
  });

  it('contains', () => {
    expect(contains([{ start: 0, end: 5 }], 3)).toBe(true);
  });
});
