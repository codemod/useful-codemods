import type { SpecRewrite } from "./specifiers.ts";

export function buildImportText(
  sourcePath: string,
  specs: SpecRewrite[],
  quoteChar: string,
  typeOnly = false,
): string {
  const parts: string[] = [];
  const defaultSpec = specs.find((s) => s.importType === "default");
  if (defaultSpec) parts.push(defaultSpec.consumerName);
  for (const ns of specs.filter((s) => s.importType === "namespace")) {
    parts.push(`* as ${ns.consumerName}`);
  }
  const namedSpecs = specs.filter((s) => s.importType === "named");
  const allNamedAreTypeOnly =
    namedSpecs.length > 0 &&
    !defaultSpec &&
    specs.every((s) => s.importType !== "namespace") &&
    namedSpecs.every((s) => s.typeOnly);
  if (namedSpecs.length > 0) {
    const specTexts = namedSpecs.map((s) => {
      // Top-level `import type`, all-type-only imports, and inline `type` on
      // specifiers are mutually exclusive — combining them yields invalid
      // `import type { type Foo }`.
      const typePrefix =
        !typeOnly && !allNamedAreTypeOnly && s.typeOnly ? "type " : "";
      const binding =
        s.localName !== s.consumerName
          ? `${s.localName} as ${s.consumerName}`
          : s.consumerName;
      return `${typePrefix}${binding}`;
    });
    parts.push(`{ ${specTexts.join(", ")} }`);
  }
  const typeKeyword = typeOnly || allNamedAreTypeOnly ? "type " : "";
  return `import ${typeKeyword}${parts.join(", ")} from ${quoteChar}${sourcePath}${quoteChar};`;
}

export function groupByPath(
  rewrites: SpecRewrite[],
): Map<string, SpecRewrite[]> {
  const byPath = new Map<string, SpecRewrite[]>();
  for (const rw of rewrites) {
    const existing = byPath.get(rw.newImportPath) ?? [];
    existing.push(rw);
    byPath.set(rw.newImportPath, existing);
  }
  return byPath;
}
