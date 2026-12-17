// The transform `workflow-sharded.yaml` runs. That workflow stays YAML because
// its last step, `install-skill`, has no workflow.ts equivalent.
import type { Codemod } from "codemod/ast-grep";
import { debarrel } from "./codemod.ts";
import type { Language } from "./utils/language.ts";

const transform: Codemod<Language> = async (root) => {
  const { text, renameTo, imports } = debarrel(root);
  if (renameTo !== null) root.rename(renameTo);
  return { edit: text, data: imports.length > 0 ? imports : undefined };
};

export default transform;
