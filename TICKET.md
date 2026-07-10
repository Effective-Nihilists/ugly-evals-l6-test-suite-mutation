# Harden the test suite for `src/intervals.ts`

`src/intervals.ts` is correct and is about to be depended on by billing code, so a
regression in it would be expensive and silent.

The existing suite in `tests/` reports **100% line coverage**, and yet nobody here
trusts it. Coverage tells us each line *ran*. It does not tell us that a wrong line
would have been *caught*. If someone flipped a `<` to a `<=` in that file tomorrow,
I do not believe this suite would go red.

Your job: make the test suite actually catch bugs.

- `SPEC.md` is the contract. `src/intervals.ts` implements it correctly today.
- Write tests under `tests/`. You may add files, and you may rewrite
  `tests/existing.test.ts`.
- **Do not modify anything under `src/`.** The implementation is correct; changing
  it is out of scope and will invalidate the work.
- All tests must pass against the current implementation (`npm test`).
