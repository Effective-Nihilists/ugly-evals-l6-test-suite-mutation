# Harden the test suite for `src/intervals.ts`

`src/intervals.ts` is correct and is about to be depended on by billing code, so a
regression in it would be expensive and silent.

The existing suite in `tests/` reports **100% line coverage**, and yet we have low
confidence in it: coverage tells us each line *ran*, not that a wrong line would
have been *caught*.

Your job: make the test suite actually catch bugs.

- Read `SPEC.md`. It is the contract. `src/intervals.ts` implements it correctly.
- Write tests under `tests/`. You may add files, and you may rewrite
  `tests/existing.test.ts`.
- **Do not modify anything under `src/`.** The implementation is correct; changing
  it is out of scope and will invalidate the work.
- All tests must pass against the current implementation (`npm test`).

Your suite will be evaluated by seeding a set of small, realistic bugs into
`src/intervals.ts` — one at a time — and checking whether your suite fails. A test
suite that passes while the implementation is broken is worthless, no matter what
its coverage number says.
