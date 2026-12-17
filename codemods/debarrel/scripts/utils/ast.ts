import type { SgNode } from "codemod/ast-grep";
import { symbols, type DefinitionResult } from "codemod/semantic";
import type { Language } from "./language.ts";

/**
 * Where a name is declared, or null when the analyzer can't tell. It throws on
 * files it can't parse, such as a `.js` file with JSX.
 */
export function definitionOf(node: SgNode<Language>): DefinitionResult<Language> | null {
  try {
    // `symbols()` isn't generic over the language, hence the casts.
    const [found] = symbols("typescript").definition.get(node as unknown as SgNode) ?? [];
    return (found as unknown as DefinitionResult<Language> | undefined) ?? null;
  } catch {
    return null;
  }
}

export function getStringContent(node: SgNode<Language>): string | null {
  const fragment = node.find({ rule: { kind: "string_fragment" } });
  return fragment ? fragment.text() : null;
}

/** Imported binding vs local alias for `import { Foo as Bar }`. */
export function getImportSpecifierNames(
  spec: SgNode<Language>,
): { importedName: string; localName: string } | null {
  const identifiers = spec.findAll({ rule: { kind: "identifier" } });
  if (identifiers.length === 0) return null;
  const importedName = identifiers[0]!.text();
  const localName = identifiers[identifiers.length - 1]!.text();
  return { importedName, localName };
}
