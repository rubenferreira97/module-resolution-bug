In this repository, `lib/run.ts` does `import { piNumber } from ".";` expecting the directory index `lib/index.ts` to be resolved. Instead, the resolver picks the top-level `lib.ts` file which exports different symbols (`eulerNumber`). This leads to incorrect imports and surprising runtime behavior.

Reproduction (minimal):

1. `lib/run.ts` contains: `import { piNumber } from ".";`
2. `lib/index.ts` exports `piNumber = 3.14159`.
3. `lib.ts` at project root exports `eulerNumber = 2.71828`.
4. Running `bun lib/run.ts` loads `lib.ts` instead of `lib/index.ts`.

Expected: `"."` inside `lib/` resolves to `lib/index.ts`.
Actual: it resolves to the root `lib.ts`, likely due to resolver precedence when a same-named file exists at project root.

Workarounds: use `./index` in the import, or rename/remove the root `lib.ts`.
