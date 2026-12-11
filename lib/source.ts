import type { InferPageType } from "fumadocs-core/source";
import { loader } from "fumadocs-core/source";
import { metaSchema, pageSchema } from "fumadocs-core/source/schema";
import { defineDocs } from "fumadocs-mdx/macro";
import { z } from "zod";

import { ROUTES } from "@/constants/routes";
import { AGENT_DOCS_DIRECTIVE_MARKDOWN } from "@/lib/agent-discovery/directive";
import { docsContentRoute } from "@/lib/docs";

/*
 * Fumadocs MDX 16 macro: `dir` must be a literal (it is `DOCS_DIR` from
 * lib/docs.ts). `async: false` keeps every page's content loaded upfront, so
 * `page.data.body` and `page.data.toc` stay synchronous.
 */
const docs = defineDocs({
  dir: "content/docs",
  docs: {
    async: false,
    schema: pageSchema.extend({
      date: z.string().or(z.date()).optional(),
    }),
  },
  meta: {
    schema: metaSchema,
  },
});

export const source = loader({
  baseUrl: ROUTES.DOCS,
  source: docs.toFumadocsSource(),
});

export const getPageMarkdownUrl = (page: InferPageType<typeof source>) => {
  const segments = [...page.slugs, "content.md"];

  return {
    segments,
    url: `${docsContentRoute}/${segments.join("/")}`,
  };
};

export const getLLMText = async (page: InferPageType<typeof source>) => {
  const processed = await page.data.getText("processed");

  const sections = [
    page.data.description,
    AGENT_DOCS_DIRECTIVE_MARKDOWN,
    processed,
  ].filter(Boolean);

  return `# ${page.data.title}

${sections.join("\n\n")}`;
};
