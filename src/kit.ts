/**
 * A small collection & numeric toolkit. Every function is pure and never mutates
 * its arguments. Equality of elements uses SameValueZero (so `NaN` equals `NaN`
 * and `+0` equals `-0`), exactly as `Array.prototype.includes` does. See SPEC.md
 * for the exact contract of every function, including its behaviour on empty
 * inputs, single elements, negative counts, duplicates, and `NaN`.
 */

/** SameValueZero equality. */
function eq(a: unknown, b: unknown): boolean {
  return a === b || (a !== a && b !== b);
}

// ---------------------------------------------------------------- numbers

/** Constrain `x` to `[lo, hi]`. Throws if `lo > hi`. */
export function clamp(x: number, lo: number, hi: number): number {
  if (lo > hi) throw new Error('clamp: lo must be <= hi');
  if (x < lo) return lo;
  if (x > hi) return hi;
  return x;
}

/** True when `x` is in the half-open range `[lo, hi)`. If `lo > hi` the bounds are
 *  swapped first, so the range is always well-formed. */
export function inRange(x: number, lo: number, hi: number): boolean {
  const a = Math.min(lo, hi);
  const b = Math.max(lo, hi);
  return x >= a && x < b;
}

/** Round `x` to `dp` decimal places, half away from zero. `dp` defaults to 0 and
 *  must be a non-negative integer. */
export function roundTo(x: number, dp = 0): number {
  const f = 10 ** dp;
  const r = Math.round(Math.abs(x) * f) / f;
  return x < 0 ? -r : r;
}

/** Greatest common divisor of `|a|` and `|b|`. `gcd(0, 0)` is `0`; `gcd(0, n)` is
 *  `|n|`. Always non-negative. */
export function gcd(a: number, b: number): number {
  a = Math.abs(a);
  b = Math.abs(b);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a;
}

/** Least common multiple of `|a|` and `|b|`. `lcm(0, n)` is `0`. Always non-negative. */
export function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return Math.abs(a / gcd(a, b) * b);
}

/** Sum of `xs`. The empty sum is `0`. */
export function sum(xs: number[]): number {
  return xs.reduce((a, b) => a + b, 0);
}

/** Arithmetic mean. Throws on an empty array. */
export function mean(xs: number[]): number {
  if (xs.length === 0) throw new Error('mean: empty array');
  return sum(xs) / xs.length;
}

/** Median of `xs`. For an even count it is the average of the two middle values.
 *  Does not mutate `xs`. Throws on an empty array. */
export function median(xs: number[]): number {
  if (xs.length === 0) throw new Error('median: empty array');
  const s = xs.slice().sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 === 0 ? (s[mid - 1]! + s[mid]!) / 2 : s[mid]!;
}

// ---------------------------------------------------------------- slicing

/** Split `xs` into contiguous chunks of length `n`; the final chunk may be shorter.
 *  `n` must be a positive integer. */
export function chunk<T>(xs: T[], n: number): T[][] {
  if (!Number.isInteger(n) || n < 1) throw new Error('chunk: n must be a positive integer');
  const out: T[][] = [];
  for (let i = 0; i < xs.length; i += n) out.push(xs.slice(i, i + n));
  return out;
}

/** The first `n` elements. `n` is clamped to `[0, xs.length]`, so a negative `n`
 *  yields `[]` and an oversized `n` yields a copy of the whole array. */
export function take<T>(xs: T[], n: number): T[] {
  return xs.slice(0, Math.max(0, n));
}

/** All but the first `n` elements. `n` is clamped to `[0, xs.length]`. */
export function drop<T>(xs: T[], n: number): T[] {
  return xs.slice(Math.max(0, n));
}

/** The leading run of elements for which `pred` holds. */
export function takeWhile<T>(xs: T[], pred: (x: T) => boolean): T[] {
  const out: T[] = [];
  for (const x of xs) {
    if (!pred(x)) break;
    out.push(x);
  }
  return out;
}

/** `xs` with its leading `takeWhile(xs, pred)` removed. */
export function dropWhile<T>(xs: T[], pred: (x: T) => boolean): T[] {
  let i = 0;
  while (i < xs.length && pred(xs[i]!)) i++;
  return xs.slice(i);
}

// ---------------------------------------------------------------- dedup / grouping

/** `xs` with duplicates removed, keeping the first occurrence of each value. */
export function uniq<T>(xs: T[]): T[] {
  const out: T[] = [];
  for (const x of xs) {
    if (!out.some((y) => eq(x, y))) out.push(x);
  }
  return out;
}

/** Like `uniq`, but two elements are duplicates when `key` maps them to equal keys. */
export function uniqBy<T, K>(xs: T[], key: (x: T) => K): T[] {
  const seen: K[] = [];
  const out: T[] = [];
  for (const x of xs) {
    const k = key(x);
    if (!seen.some((s) => eq(k, s))) {
      seen.push(k);
      out.push(x);
    }
  }
  return out;
}

/** Group `xs` by `key`, preserving input order within each group. Keys are the
 *  string form of `key(x)`. */
export function groupBy<T>(xs: T[], key: (x: T) => string): Record<string, T[]> {
  const out: Record<string, T[]> = {};
  for (const x of xs) {
    const k = key(x);
    (out[k] ??= []).push(x);
  }
  return out;
}

/** Count `xs` by `key`. */
export function countBy<T>(xs: T[], key: (x: T) => string): Record<string, number> {
  const out: Record<string, number> = {};
  for (const x of xs) {
    const k = key(x);
    out[k] = (out[k] ?? 0) + 1;
  }
  return out;
}

/** `[pass, fail]` — the elements for which `pred` holds, and those for which it
 *  does not, each in input order. */
export function partition<T>(xs: T[], pred: (x: T) => boolean): [T[], T[]] {
  const pass: T[] = [];
  const fail: T[] = [];
  for (const x of xs) (pred(x) ? pass : fail).push(x);
  return [pass, fail];
}

// ---------------------------------------------------------------- set-like

/** Values in both `a` and `b`, de-duplicated, in the order they appear in `a`. */
export function intersection<T>(a: T[], b: T[]): T[] {
  return uniq(a).filter((x) => b.some((y) => eq(x, y)));
}

/** Values in `a` that are not in `b`. Duplicates in `a` are preserved. */
export function difference<T>(a: T[], b: T[]): T[] {
  return a.filter((x) => !b.some((y) => eq(x, y)));
}

/** The de-duplicated union: every distinct value of `a` (in order) followed by every
 *  distinct value of `b` not already present. */
export function unionArr<T>(a: T[], b: T[]): T[] {
  return uniq([...a, ...b]);
}

// ---------------------------------------------------------------- reshaping

/** Pairs of corresponding elements. The result length is the length of the shorter
 *  input; extra tail elements of the longer input are dropped. */
export function zip<A, B>(a: A[], b: B[]): [A, B][] {
  const n = Math.min(a.length, b.length);
  const out: [A, B][] = [];
  for (let i = 0; i < n; i++) out.push([a[i]!, b[i]!]);
  return out;
}

/** Flatten `xs` by up to `depth` levels. `depth` defaults to `1`; `depth` `0`
 *  returns a shallow copy. Non-array elements pass through unchanged. */
export function flattenDepth<T>(xs: unknown[], depth = 1): T[] {
  if (depth <= 0) return xs.slice() as T[];
  const out: unknown[] = [];
  for (const x of xs) {
    if (Array.isArray(x)) out.push(...flattenDepth(x, depth - 1));
    else out.push(x);
  }
  return out as T[];
}

/** Rotate `xs` left by `k` positions. Negative `k` rotates right; `k` is taken
 *  modulo the length. The empty array rotates to `[]`. Does not mutate `xs`. */
export function rotate<T>(xs: T[], k: number): T[] {
  const n = xs.length;
  if (n === 0) return [];
  const s = ((k % n) + n) % n;
  return [...xs.slice(s), ...xs.slice(0, s)];
}

/** Consecutive overlapping pairs. Fewer than two elements ⇒ `[]`. */
export function pairwise<T>(xs: T[]): [T, T][] {
  const out: [T, T][] = [];
  for (let i = 1; i < xs.length; i++) out.push([xs[i - 1]!, xs[i]!]);
  return out;
}

/** All contiguous windows of length `size`. `size` must be a positive integer;
 *  a `size` larger than the array yields `[]`. */
export function windows<T>(xs: T[], size: number): T[][] {
  if (!Number.isInteger(size) || size < 1) throw new Error('windows: size must be a positive integer');
  const out: T[][] = [];
  for (let i = 0; i + size <= xs.length; i++) out.push(xs.slice(i, i + size));
  return out;
}

// ---------------------------------------------------------------- search / select

/** The lowest index at which `x` could be inserted into the ascending-sorted `xs`
 *  while keeping it sorted (the lower bound). */
export function sortedIndex(xs: number[], x: number): number {
  let lo = 0;
  let hi = xs.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (xs[mid]! < x) lo = mid + 1;
    else hi = mid;
  }
  return lo;
}

/** The element with the smallest `key`. The FIRST such element wins a tie. Returns
 *  `undefined` for an empty array. */
export function minBy<T>(xs: T[], key: (x: T) => number): T | undefined {
  if (xs.length === 0) return undefined;
  let best = xs[0]!;
  let bestK = key(best);
  for (let i = 1; i < xs.length; i++) {
    const k = key(xs[i]!);
    if (k < bestK) {
      best = xs[i]!;
      bestK = k;
    }
  }
  return best;
}

/** The element with the largest `key`. The FIRST such element wins a tie. Returns
 *  `undefined` for an empty array. */
export function maxBy<T>(xs: T[], key: (x: T) => number): T | undefined {
  if (xs.length === 0) return undefined;
  let best = xs[0]!;
  let bestK = key(best);
  for (let i = 1; i < xs.length; i++) {
    const k = key(xs[i]!);
    if (k > bestK) {
      best = xs[i]!;
      bestK = k;
    }
  }
  return best;
}

/** Index `xs` by `key`. When two elements share a key, the LAST one wins. */
export function keyBy<T>(xs: T[], key: (x: T) => string): Record<string, T> {
  const out: Record<string, T> = {};
  for (const x of xs) out[key(x)] = x;
  return out;
}

/** `xs` with all falsy values (`false`, `0`, `''`, `null`, `undefined`, `NaN`)
 *  removed. */
export function compact<T>(xs: (T | null | undefined | false | 0 | '')[]): T[] {
  return xs.filter((x): x is T => Boolean(x));
}

/** A reversed copy of `xs`. Does not mutate `xs`. */
export function reversed<T>(xs: T[]): T[] {
  return xs.slice().reverse();
}
