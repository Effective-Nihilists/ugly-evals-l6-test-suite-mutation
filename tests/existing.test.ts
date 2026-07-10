import { describe, it, expect } from 'vitest';
import * as kit from '../src/kit';

// The suite we inherited. It calls every exported function once, so the coverage
// report reads 100% functions / near-100% lines. Nobody trusts it to catch a bug.
describe('kit (inherited)', () => {
  it('numbers', () => {
    expect(kit.clamp(5, 0, 10)).toBe(5);
    expect(kit.inRange(3, 0, 10)).toBe(true);
    expect(kit.roundTo(1.234, 1)).toBe(1.2);
    expect(kit.gcd(12, 8)).toBe(4);
    expect(kit.lcm(4, 6)).toBe(12);
    expect(kit.sum([1, 2, 3])).toBe(6);
    expect(kit.mean([2, 4])).toBe(3);
    expect(kit.median([3, 1, 2])).toBe(2);
  });
  it('slicing', () => {
    expect(kit.chunk([1, 2, 3], 2)).toEqual([[1, 2], [3]]);
    expect(kit.take([1, 2, 3], 2)).toEqual([1, 2]);
    expect(kit.drop([1, 2, 3], 1)).toEqual([2, 3]);
    expect(kit.takeWhile([1, 2, 3], (x) => x < 3)).toEqual([1, 2]);
    expect(kit.dropWhile([1, 2, 3], (x) => x < 3)).toEqual([3]);
  });
  it('grouping', () => {
    expect(kit.uniq([1, 1, 2])).toEqual([1, 2]);
    expect(kit.uniqBy([1, 2, 3], (x) => x % 2)).toEqual([1, 2]);
    expect(kit.groupBy(['a', 'bb'], (s) => String(s.length))).toEqual({ 1: ['a'], 2: ['bb'] });
    expect(kit.countBy(['a', 'bb'], (s) => String(s.length))).toEqual({ 1: 1, 2: 1 });
    expect(kit.partition([1, 2, 3], (x) => x % 2 === 0)).toEqual([[2], [1, 3]]);
  });
  it('set-like', () => {
    expect(kit.intersection([1, 2, 3], [2, 3, 4])).toEqual([2, 3]);
    expect(kit.difference([1, 2, 3], [2])).toEqual([1, 3]);
    expect(kit.unionArr([1, 2], [2, 3])).toEqual([1, 2, 3]);
  });
  it('reshaping', () => {
    expect(kit.zip([1, 2], ['a', 'b'])).toEqual([[1, 'a'], [2, 'b']]);
    expect(kit.flattenDepth([1, [2, [3]]])).toEqual([1, 2, [3]]);
    expect(kit.rotate([1, 2, 3], 1)).toEqual([2, 3, 1]);
    expect(kit.pairwise([1, 2, 3])).toEqual([[1, 2], [2, 3]]);
    expect(kit.windows([1, 2, 3], 2)).toEqual([[1, 2], [2, 3]]);
  });
  it('search', () => {
    expect(kit.sortedIndex([1, 3, 5], 4)).toBe(2);
    expect(kit.minBy([{ v: 2 }, { v: 1 }], (o) => o.v)).toEqual({ v: 1 });
    expect(kit.maxBy([{ v: 2 }, { v: 1 }], (o) => o.v)).toEqual({ v: 2 });
    expect(kit.keyBy([{ id: 'a' }], (o) => o.id)).toEqual({ a: { id: 'a' } });
    expect(kit.compact([0, 1, '', 2])).toEqual([1, 2]);
    expect(kit.reversed([1, 2, 3])).toEqual([3, 2, 1]);
  });
});
