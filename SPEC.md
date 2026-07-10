# kit — specification

Every function is pure and never mutates its arguments. Element equality is
**SameValueZero**: `NaN` equals `NaN`, `+0` equals `-0` (the same rule
`Array.prototype.includes` uses). This spec is the contract; `src/kit.ts`
implements it correctly. Pay attention to the behaviour on **empty inputs, single
elements, negative counts, ties, duplicates, and `NaN`** — that is where suites
usually go wrong.

## Numbers
- **`clamp(x, lo, hi)`** — constrain `x` to `[lo, hi]`. Throws if `lo > hi`.
- **`inRange(x, lo, hi)`** — `true` when `x` is in the half-open `[lo, hi)`. If
  `lo > hi`, the bounds are swapped first. `inRange(x, a, a)` is always `false`.
- **`roundTo(x, dp=0)`** — round to `dp` decimals, **half away from zero**
  (`roundTo(0.5)===1`, `roundTo(-0.5)===-1`, `roundTo(2.5)===3`). `dp` is a
  non-negative integer.
- **`gcd(a, b)`** — GCD of `|a|`,`|b|`. `gcd(0,0)===0`, `gcd(0,n)===|n|`, never
  negative.
- **`lcm(a, b)`** — LCM of `|a|`,`|b|`. `lcm(0,n)===0`, never negative.
- **`sum(xs)`** — `sum([])===0`.
- **`mean(xs)`** — throws on `[]`.
- **`median(xs)`** — middle of the sorted values; the mean of the two middles for
  an even count. Does not mutate `xs`. Throws on `[]`.

## Slicing
- **`chunk(xs, n)`** — contiguous chunks of length `n`, last may be shorter. `n`
  must be a positive integer or it throws.
- **`take(xs, n)`** / **`drop(xs, n)`** — first / all-but-first `n`. `n` is clamped
  to `[0, xs.length]`: negative ⇒ `[]` / full copy; oversized ⇒ full copy / `[]`.
- **`takeWhile(xs, pred)`** / **`dropWhile(xs, pred)`** — the leading run for which
  `pred` holds, and the remainder. They partition `xs` at the same index.

## Dedup & grouping
- **`uniq(xs)`** — duplicates removed, first occurrence kept. `NaN` de-dups.
- **`uniqBy(xs, key)`** — as `uniq`, comparing `key(x)` by SameValueZero.
- **`groupBy(xs, key)`** — object keyed by `key(x)`, input order kept within groups.
- **`countBy(xs, key)`** — object of counts.
- **`partition(xs, pred)`** — `[pass, fail]`, each in input order.

## Set-like
- **`intersection(a, b)`** — values in both, de-duplicated, in `a`'s order.
- **`difference(a, b)`** — values in `a` not in `b`; duplicates in `a` are kept.
- **`unionArr(a, b)`** — distinct values of `a` in order, then distinct values of
  `b` not already present.

## Reshaping
- **`zip(a, b)`** — pairs; length is the **shorter** input; extra tail dropped.
- **`flattenDepth(xs, depth=1)`** — flatten up to `depth` levels; `depth 0` is a
  shallow copy; non-array elements pass through.
- **`rotate(xs, k)`** — rotate **left** by `k`; negative `k` rotates right; `k` is
  taken modulo length; `rotate([], k)===[]`.
- **`pairwise(xs)`** — consecutive overlapping pairs; `< 2` elements ⇒ `[]`.
- **`windows(xs, size)`** — all contiguous windows of length `size`; a `size`
  larger than the array ⇒ `[]`; `size` must be a positive integer or it throws.

## Search & select
- **`sortedIndex(xs, x)`** — the lowest insertion index keeping ascending `xs`
  sorted (lower bound; ties insert **before** equal elements).
- **`minBy(xs, key)`** / **`maxBy(xs, key)`** — the extreme element; **the first**
  wins a tie; `undefined` for `[]`.
- **`keyBy(xs, key)`** — object keyed by `key(x)`; on a collision the **last** wins.
- **`compact(xs)`** — all falsy values removed.
- **`reversed(xs)`** — a reversed copy; does not mutate `xs`.
