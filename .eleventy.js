import { katex } from "@mdit/plugin-katex";

export default function (eleventyConfig) {
  eleventyConfig.ignores.add("README.md");
  eleventyConfig.addPassthroughCopy("assets");

  eleventyConfig.amendLibrary("md", (markdown) => {
    // 1. Enable LaTeX rendering via KaTeX
    // markdown.use(katex);

    // 2. Your existing custom heading IDs rule
    markdown.core.ruler.push("curriculum_heading_ids", (state) => {
      const usedIds = new Set();

      for (let index = 0; index < state.tokens.length; index += 1) {
        const heading = state.tokens[index];
        if (heading.type !== "heading_open") continue;

        const text = state.tokens[index + 1]?.content ?? "";
        const baseId = text
          .toLowerCase()
          .normalize("NFKD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/[^\p{L}\p{N}\s-]/gu, "")
          .trim()
          .replace(/\s+/g, "-") || "section";
        let id = baseId;
        let suffix = 1;

        while (usedIds.has(id)) {
          id = `${baseId}-${suffix}`;
          suffix += 1;
        }

        usedIds.add(id);
        heading.attrSet("id", id);
      }
    });
  });
}
