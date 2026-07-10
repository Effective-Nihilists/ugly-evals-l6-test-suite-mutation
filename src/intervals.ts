/**
 * Half-open interval algebra. Every interval is [start, end) — `start` included,
 * `end` excluded. See SPEC.md for the exact contract of every function, including
 * how each one behaves on empty sets, single points, and negative coordinates.
 */
export interface Interval {
  start: number;
  end: number;
}

const byStart = (a: Interval, b: Interval): number => a.start - b.start || a.end - b.end;

/** Canonical form: empty intervals dropped, sorted by start, overlapping AND
 *  touching intervals merged. Never mutates the input. */
export function normalize(intervals: Interval[]): Interval[] {
  const xs = intervals.filter((i) => i.start < i.end).slice().sort(byStart);
  const out: Interval[] = [];
  for (const cur of xs) {
    const last = out[out.length - 1];
    if (last !== undefined && cur.start <= last.end) {
      if (cur.end > last.end) last.end = cur.end;
    } else {
      out.push({ start: cur.start, end: cur.end });
    }
  }
  return out;
}

/** All points in `a` or `b`, canonical. */
export function union(a: Interval[], b: Interval[]): Interval[] {
  return normalize([...a, ...b]);
}

/** All points in both `a` and `b`, canonical. */
export function intersect(a: Interval[], b: Interval[]): Interval[] {
  const A = normalize(a);
  const B = normalize(b);
  const out: Interval[] = [];
  let i = 0;
  let j = 0;
  while (i < A.length && j < B.length) {
    const s = Math.max(A[i]!.start, B[j]!.start);
    const e = Math.min(A[i]!.end, B[j]!.end);
    if (s < e) out.push({ start: s, end: e });
    if (A[i]!.end < B[j]!.end) i++;
    else j++;
  }
  return out;
}

/** All points in `a` that are not in `b`, canonical. */
export function subtract(a: Interval[], b: Interval[]): Interval[] {
  let cur = normalize(a);
  for (const cut of normalize(b)) {
    const next: Interval[] = [];
    for (const iv of cur) {
      if (cut.end <= iv.start || cut.start >= iv.end) {
        next.push(iv);
        continue;
      }
      if (iv.start < cut.start) next.push({ start: iv.start, end: cut.start });
      if (cut.end < iv.end) next.push({ start: cut.end, end: iv.end });
    }
    cur = next;
  }
  return cur;
}

/** True when `point` lies in the set. Half-open: `end` is NOT contained. */
export function contains(set: Interval[], point: number): boolean {
  return normalize(set).some((iv) => point >= iv.start && point < iv.end);
}

/** True when `a` and `b` share at least one point. */
export function overlaps(a: Interval[], b: Interval[]): boolean {
  return intersect(a, b).length > 0;
}

/** True when `a` and `b` share no point. The empty set is disjoint from everything,
 *  including itself. */
export function isDisjoint(a: Interval[], b: Interval[]): boolean {
  return intersect(a, b).length === 0;
}

/** Total length covered by the set, counting overlapping regions once. Empty ⇒ 0. */
export function measure(set: Interval[]): number {
  return normalize(set).reduce((sum, iv) => sum + (iv.end - iv.start), 0);
}

/** The smallest single interval covering every point of `set`, or `null` when the
 *  set covers no points. */
export function span(set: Interval[]): Interval | null {
  const n = normalize(set);
  if (n.length === 0) return null;
  return { start: n[0]!.start, end: n[n.length - 1]!.end };
}

/** The maximal intervals that lie strictly between the members of `set` — the holes.
 *  A set with fewer than two members after normalization has no holes ⇒ []. */
export function gaps(set: Interval[]): Interval[] {
  const n = normalize(set);
  const out: Interval[] = [];
  for (let i = 1; i < n.length; i++) {
    out.push({ start: n[i - 1]!.end, end: n[i]!.start });
  }
  return out;
}

/** True when every point of `iv` lies in `set`. An empty query interval
 *  (`start >= end`) contains no points and is therefore covered by anything. */
export function containsInterval(set: Interval[], iv: Interval): boolean {
  if (iv.start >= iv.end) return true;
  return subtract([iv], set).length === 0;
}

/** The points of `bounds` that are not in `set`, canonical. */
export function complement(set: Interval[], bounds: Interval): Interval[] {
  return subtract([bounds], set);
}

/** Points in exactly one of `a`, `b`, canonical. */
export function symmetricDifference(a: Interval[], b: Interval[]): Interval[] {
  return subtract(union(a, b), intersect(a, b));
}

/** Translate every interval by `delta`, canonical. */
export function shift(set: Interval[], delta: number): Interval[] {
  return normalize(set).map((iv) => ({ start: iv.start + delta, end: iv.end + delta }));
}

/** Restrict `set` to `bounds`, canonical. */
export function clamp(set: Interval[], bounds: Interval): Interval[] {
  return intersect(set, [bounds]);
}

/** Like `normalize`, but also merge two intervals whose gap is at most `tol`.
 *  `tol` must be >= 0; `coalesce(set, 0)` equals `normalize(set)`. */
export function coalesce(set: Interval[], tol: number): Interval[] {
  if (tol < 0) throw new Error('tol must be non-negative');
  const xs = normalize(set);
  const out: Interval[] = [];
  for (const cur of xs) {
    const last = out[out.length - 1];
    if (last !== undefined && cur.start - last.end <= tol) {
      if (cur.end > last.end) last.end = cur.end;
    } else {
      out.push({ start: cur.start, end: cur.end });
    }
  }
  return out;
}
