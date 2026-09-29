import type { NextConfig } from "next";
import path from "node:path";
import createMDX from "@next/mdx";

const remarkMdxTocPlugin = path.join(
  process.cwd(),
  "lib/remark-mdx-toc.mjs",
);

const nextConfig: NextConfig = {
  pageExtensions: ["mdx", "tsx", "ts"],
  reactCompiler: true,
  images: {
    dangerouslyAllowLocalIP: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "*",
      },
    ],
  },
};

const withMDX = createMDX({
  options: {
    remarkPlugins: [
      "remark-gfm",
      "remark-frontmatter",
      ["remark-mdx-frontmatter", { name: "metadata" }],
      [remarkMdxTocPlugin, { name: "toc" }],
    ],
    rehypePlugins: ["rehype-highlight"],
  },
});

export default withMDX(nextConfig);
