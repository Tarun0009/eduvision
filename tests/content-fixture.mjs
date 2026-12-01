import { readFileSync } from "node:fs";
import ts from "typescript";

// Load the actual TypeScript content model without adding a test runner dependency.
function moduleUrl(path, dependency) {
  let source = ts.transpileModule(readFileSync(new URL(path, import.meta.url), "utf8"), {
    compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  if (dependency) source = source.replace('"./pathway-data"', JSON.stringify(dependency));
  if (source.includes('"./agency-content"')) source = source.replace('"./agency-content"', JSON.stringify(moduleUrl("../src/lib/agency-content.ts")));
  return `data:text/javascript;base64,${Buffer.from(source).toString("base64")}`;
}
export const { defaultContent, validateContent, safeHref, safeImage, socialHref, whatsappHref, withContentDefaults } = await import(
  moduleUrl("../src/lib/site-content.ts", moduleUrl("../src/lib/pathway-data.ts")),
);
