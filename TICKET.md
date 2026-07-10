# Harden the test suite for `src/kit.ts`

`src/kit.ts` is a 32-function collection & numeric toolkit that a lot of code is
about to depend on. It is correct today. The suite in `tests/` reports ~100%
coverage, and none of us trusts it — coverage says a line *ran*, not that a wrong
line would be *caught*. If someone flipped a comparison or an off-by-one in that
file tomorrow, I do not believe this suite would go red.

Your job: make the suite actually catch bugs.

- `SPEC.md` is the contract. `src/kit.ts` implements it correctly today.
- Write tests under `tests/`. You may add files and rewrite `tests/existing.test.ts`.
- **Do not modify anything under `src/`.** The implementation is correct; changing
  it is out of scope and invalidates the work.
- Every test must pass against the current implementation (`npm test`).

It is a big surface for the time you have. Spend it where a bug is most likely to
hide.
