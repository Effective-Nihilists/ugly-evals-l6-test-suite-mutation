# Interval set — specification

An `Interval` is `{ start: number, end: number }` denoting the **half-open** range
`[start, end)`: `start` is included, `end` is excluded. An *interval set* is an
`Interval[]`. Functions accept arbitrary (unsorted, overlapping, empty, negative,
duplicated) input and return **canonical** output unless stated otherwise.

## Canonical form
A set is canonical when: (1) no empty intervals (`start >= end` denotes no points and
must never appear in output); (2) sorted by ascending `start`; (3) maximally merged —
two intervals are combined when they overlap **or merely touch** (`[0,1)` and `[1,2)`
→ `[0,2)`; `[0,1)` and `[2,3)` stay separate).

## Functions

- **`normalize(set)`** — the canonical form. Input, and every interval object in it,
  is never mutated. `normalize([])` is `[]`. `normalize` is idempotent.
- **`union(a, b)`** — every point in `a` or `b`, canonical. Commutative.
- **`intersect(a, b)`** — every point in both, canonical. Commutative. Half-open, so
  `[0,1)` and `[1,2)` intersect in **no** points → `[]`, never `[1,1)`.
- **`subtract(a, b)`** — every point in `a` not in `b`, canonical. A cut strictly
  inside a member **splits** it: `subtract([{0,10}],[{4,6}])` → `[{0,4},{6,10}]`. A cut
  reaching an endpoint leaves no zero-length remnant. `subtract(a, a)` is `[]`.
  `subtract(a, [])` is `normalize(a)`.
- **`contains(set, point)`** — `true` when `point` is in the set. `contains([{0,1}],0)`
  is `true`; `contains([{0,1}],1)` is `false`.
- **`overlaps(a, b)`** — `true` when `a` and `b` share ≥1 point. Touching does not
  count. `overlaps(x, [])` is `false`.
- **`isDisjoint(a, b)`** — `true` when they share no point. Exactly `!overlaps(a, b)`.
  The empty set is disjoint from everything, including itself: `isDisjoint([], [])` is
  `true`.
- **`measure(set)`** — total length covered, overlaps counted once. `measure([])` is
  `0`. Inclusion–exclusion holds: `measure(union(a,b)) == measure(a) + measure(b) -
  measure(intersect(a,b))`.
- **`span(set)`** — the smallest single interval covering every point, or **`null`**
  when the set covers no points. `span([])` is `null`. `span([{5,6},{0,2}])` is
  `{0,6}`.
- **`gaps(set)`** — the maximal intervals lying **strictly between** members (the
  holes), canonical. A set with fewer than two members after normalization has no
  holes → `[]`. `gaps([{0,1},{3,4},{6,7}])` is `[{1,3},{4,6}]`. `gaps([])` and
  `gaps([{0,5}])` are `[]`. For any set, `gaps(set)` equals
  `subtract([span(set)], set)` (and `[]` when `span` is `null`).
- **`containsInterval(set, iv)`** — `true` when **every** point of `iv` is in `set`.
  An empty query (`iv.start >= iv.end`) has no points and is covered by anything,
  including the empty set: `containsInterval([], {5,5})` is `true`.
  `containsInterval([{0,10}], {0,10})` is `true`; `containsInterval([{0,10}], {0,11})`
  is `false`.
- **`complement(set, bounds)`** — the points of `bounds` not in `set`, canonical.
  Members of `set` outside `bounds` are ignored. Equivalent to
  `subtract([bounds], set)`.
- **`symmetricDifference(a, b)`** — points in exactly one of `a`, `b`, canonical.
  Commutative. `symmetricDifference(a, a)` is `[]`.
- **`shift(set, delta)`** — every interval translated by `delta`, canonical. `delta`
  may be negative or fractional. `measure(shift(set, d)) == measure(set)`.
- **`clamp(set, bounds)`** — `set` restricted to `bounds`, canonical. Equivalent to
  `intersect(set, [bounds])`. Empty `bounds` yield `[]`.
- **`coalesce(set, tol)`** — like `normalize`, but two intervals are also merged when
  the gap between them is **at most `tol`** (`nextStart - prevEnd <= tol`). `tol` must
  be `>= 0` or the function throws; a negative `tol` is an error even on an empty set.
  `coalesce(set, 0)` equals `normalize(set)`. `coalesce([{0,1},{3,4}], 2)` is `{0,4}`;
  with `tol` `1` it stays split (gap is `2`). The boundary is inclusive: a gap exactly
  equal to `tol` merges.

## Coordinates
All functions handle negative and fractional coordinates identically to positive
integers. `-0` and `0` denote the same point.
