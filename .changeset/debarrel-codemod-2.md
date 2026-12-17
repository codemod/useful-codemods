---
"debarrel": minor
---

Move debarrel to Codemod CLI 2.2. The main workflow is now `workflow.ts`, and each run reports how many imports it rewrote and barrels it removed. On CLI 1.x, use 0.7.13.

- Import a default export as a default when a barrel imports it and re-exports it by name. Before, the rewritten import named an export that didn't exist.
- Rewrite barrel imports in `.js` files that contain JSX.
- Only read files inside the target, so run it from the repository root.
