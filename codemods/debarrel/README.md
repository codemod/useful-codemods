# debarrel

Removes barrel files (index re-export files) from JavaScript and TypeScript codebases, rewriting imports to point directly at the source modules.

## Before / After

```ts
// Before — importing through a barrel
import { Button } from "./components";

// After — importing directly from the source
import { Button } from "./components/Button";
```

Pure barrel files (files that only re-export) are renamed to `index.barrel.bak.ts` for review.

## What it handles

- Named re-exports (`export { X } from './X'`)
- Aliased re-exports (`export { X as Y } from './X'`)
- Default-as-named re-exports (`export { default as X } from './X'`)
- Namespace re-exports (`export * as X from './X'`)
- Import-then-reexport patterns
- Mixed barrel files that contain their own declarations (only the re-exported imports are rewritten; the barrel is kept)

## Usage

```bash
# Run from the registry
npx codemod debarrel --target .

# Run locally during development
npx codemod workflow run -w workflow.ts --target <repo>
```

Needs Codemod CLI 2.2 or later. On CLI 1.x, use `debarrel@0.7.13`.

Point `--target` at the repository root. debarrel only reads files inside the target, so it can't see a `tsconfig.json` or `package.json` above it.

To split the migration into one pull request per group of files, pick the `sharded` workflow. It is still a `workflow.yaml`, because its last step installs an agent skill and `workflow.ts` can't do that.

## Development

```bash
# Run tests
pnpm test

# Type-check
pnpm check-types
```

## License

MIT
