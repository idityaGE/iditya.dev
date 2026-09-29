import { getAllPublishedBlogPosts } from "@/features/blog/posts";
import { PageHeader } from "@/components/shared/PageHeader";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Rss } from "lucide-react";
import Link from "next/link";
import type { Metadata } from "next";
import { SectionLabel } from "@/components/ui/display";
import { BlogSearchView } from "@/features/blog/components/blog-search-view";

export const metadata: Metadata = {
  title: "Blogs",
  description:
    "My thoughts, solutions, and discoveries from my coding journey - technical articles and tutorials",
};

const Blogs = async () => {
  const posts = await getAllPublishedBlogPosts();

  // Extract unique tags across all posts, sorted alphabetically
  const allTags = Array.from(
    new Set(posts.flatMap((post) => post.tags)),
  ).sort();

  return (
    <div>
      <PageHeader
        title="Blogs"
        subtitle={`(${posts.length} posts)`}
        actions={
          <Tooltip delayDuration={200}>
            <TooltipTrigger asChild>
              <Link
                href="/blogs/rss.xml"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Subscribe to blog RSS feed"
              >
                <Rss size={14} aria-hidden="true" />
              </Link>
            </TooltipTrigger>
            <TooltipContent>
              <p className="text-xs font-mono">Subscribe via RSS</p>
            </TooltipContent>
          </Tooltip>
        }
      />

      <div className="mb-6 border-b bg-background px-6 py-7 sm:px-8">
        <SectionLabel className="mb-2.5">Overview</SectionLabel>
        <p className="max-w-xl text-sm leading-7 text-muted-foreground">
          I like to write when I get stuck into some problem or learn something
          new which might help others. Here you'll find my thoughts, solutions,
          and discoveries from my coding journey.
        </p>
      </div>

      {/* Search, Filter & Blog List */}
      <BlogSearchView posts={posts} allTags={allTags} />
    </div>
  );
};

export default Blogs;
