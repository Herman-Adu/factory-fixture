# factory-fixture

The proof target of [adu-factory](https://github.com/Herman-Adu/adu-factory): the factory's live runs happen here, never on a product repo. Nothing here is a product. The runbook and the record of each run are in that repo's `docs/e2e-proof.md`.

- `src/` holds small functions, each with a test, that tickets add or change.
- `src/page.ts` is a status page and `src/page-server.ts` serves it, so that a UI job has something to look at. `worktree.config.json` starts it as `devServer`; by hand it is `node src/page-server.ts 3000`.
- `src/frozen.test.ts` is a protected path, for the runs that need one.

`factory.lock.json` pins the template commit this was installed from.
