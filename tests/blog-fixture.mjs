import { readFileSync } from "node:fs";
import ts from "typescript";
export function moduleUrl(path, replacements = {}) {
  let source = ts.transpileModule(
    readFileSync(new URL(path, import.meta.url), "utf8"),
    {
      compilerOptions: {
        module: ts.ModuleKind.ESNext,
        target: ts.ScriptTarget.ES2022,
      },
    },
  ).outputText;
  for (const [from, to] of Object.entries(replacements))
    source = source.replace(JSON.stringify(from), JSON.stringify(to));
  return (
    "data:text/javascript;base64," + Buffer.from(source).toString("base64")
  );
}
const slug = moduleUrl("../src/lib/slug.ts");
const types = moduleUrl("../src/features/blog/types.ts", {
  "@/lib/slug": slug,
});
export const { emptyPost, slugify, validSlug } = await import(types);
export const { validateBlog, validMediaUrl } = await import(
  moduleUrl("../src/features/blog/validation.ts", { "./types": types })
);
export const { enquiryCsv } = await import(
  moduleUrl("../src/features/enquiries/admin/export.ts")
);
export function completePost(slug = "test-article") {
  return {
    ...emptyPost(),
    slug,
    title: "A complete test article",
    excerpt: "A short editorial summary.",
    author: "Test Editor",
    publishedAt: "2026-12-02T12:00:00.000Z",
    blocks: [
      {
        id: "intro",
        type: "paragraph",
        text: "Example article text used only for automated tests.",
      },
    ],
  };
}
