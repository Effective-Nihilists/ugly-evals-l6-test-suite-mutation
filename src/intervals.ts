/**
 * Half-open interval sets. Every interval is [start, end) — `start` is included,
 * `end` is excluded. See SPEC.md for the exact contract.
 */
export interface Interval {
  start: number;
  end: number;
}

/**
 * Canonical form: empty intervals dropped, sorted by start, overlapping AND
 * touching intervals merged. `normalize([{0,1},{1,2}])` is `[{0,2}]`.
 */
export function normalize(intervals: Interval[]): Interval[] {
  const xs = intervals
    .filter((i) => i.start < i.end)
    .slice()
    .sort((a, b) => a.start - b.start || a.end - b.end);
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

/** All points in `a` or `b`, normalized. */
export function union(a: Interval[], b: Interval[]): Interval[] {
  return normalize([...a, ...b]);
}

/** All points in both `a` and `b`, normalized. */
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

/** All points in `a` that are not in `b`, normalized. */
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
  return normalize(cur);
}

/** True when `point` lies in the set. Half-open: `end` is NOT contained. */
export function contains(set: Interval[], point: number): boolean {
  return normalize(set).some((iv) => point >= iv.start && point < iv.end);
}
