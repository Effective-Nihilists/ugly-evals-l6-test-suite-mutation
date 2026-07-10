# Interval set — specification

An `Interval` is `{ start: number, end: number }` and denotes the **half-open**
range `[start, end)`: `start` is included, `end` is excluded.

An *interval set* is an `Interval[]`. Functions accept arbitrary (unsorted,
overlapping, empty) input and return **canonical** output.

## Canonical form

A set is canonical when:

1. **No empty intervals.** An interval with `start >= end` contains no points and
   must not appear in output.
2. **Sorted** by ascending `start`.
3. **Maximally merged.** Two intervals must be combined when they overlap **or
   merely touch**. `[0,1)` and `[1,2)` share no point but are contiguous, so
   `normalize` returns `[0,2)`. `[0,1)` and `[2,3)` are NOT contiguous and stay separate.

## Functions

### `normalize(intervals)`
Returns the canonical form of `intervals`. Input is never mutated.

### `union(a, b)`
Every point in `a` or `b`, canonical.

### `intersect(a, b)`
Every point in **both** `a` and `b`, canonical. Because intervals are half-open,
`[0,1)` and `[1,2)` intersect in **no** points — the result is `[]`, not `[1,1)`.

### `subtract(a, b)`
Every point in `a` that is not in `b`, canonical. When `b` falls strictly inside a
member of `a`, that member **splits into two** intervals:
`subtract([{0,10}], [{4,6}])` is `[{0,4},{6,10}]`.
A cut that reaches an endpoint leaves no zero-length remnant:
`subtract([{0,10}], [{0,4}])` is `[{4,10}]`.

### `contains(set, point)`
`true` when `point` lies in the set. Half-open: `contains([{0,1}], 0)` is `true`,
`contains([{0,1}], 1)` is `false`.

### `overlaps(a, b)`
`true` when `a` and `b` share at least one point. Half-open, so `[0,1)` and `[1,2)`
do **not** overlap.

### `measure(set)`
Total length covered, counting any overlapping region once.

### `complement(set, bounds)`
The points of `bounds` that are not in `set`, canonical.

### `symmetricDifference(a, b)`
The points in exactly one of `a`, `b`, canonical.

### `shift(set, delta)`
Every interval translated by `delta`, canonical.

### `clamp(set, bounds)`
`set` restricted to `bounds`, canonical.
