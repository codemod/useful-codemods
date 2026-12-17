import { forEachFile, step } from "codemod/workflow";
import debarrelFile from "./scripts/codemod.ts";

export default async function main() {
  const { outputs, changes } = await step(
    "Debarrel: rewrite imports and clean up barrels",
    forEachFile({ language: "tsx" }, debarrelFile),
  );
  return {
    rewrittenImports: outputs.flat().length,
    removedBarrels: changes.renamed.length,
  };
}
