# factory-fixture

Throwaway install target for [adu-factory](https://github.com/Herman-Adu/adu-factory) Phase 1 acceptance. Nothing here is a product.

Three seeded tickets exercise the spine:

- **A** is plain work.
- **B** is blocked by A, so it must not start until A's PR is merged.
- **C** fails the gate on purpose.

`src/greet.ts` exports `greet`, `shout`, `shoutAll` and `repeat`.

`factory.lock.json` pins the template commit this was installed from.
