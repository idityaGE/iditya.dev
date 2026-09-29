import { Tag } from "@/components/ui/display";
import {
  blogDateShortFormatter,
  getAllPublishedBlogPosts,
} from "@/features/blog/posts";
import { Calendar, ExternalLink } from "lucide-react";
import Link from "next/link";


export const BlogCard = async () => {
  const blogs = await getAllPublishedBlogPosts();

  return (
    <div className="flex h-full flex-col">
      <ol className="flex-1 space-y-2.5 bg-muted/40 p-3">
        {blogs.slice(0, 4).map((blog, index) => (
          <li key={blog.slug} className="overflow-hidden border">
            <Link
              href={`/blogs/${blog.slug}`}
              className="group grid grid-cols-[1.5rem_minmax(0,1fr)] gap-1.5 bg-background px-3.5 py-3 transition-colors hover:bg-muted/40"
            >
              <span className="pt-px font-mono text-[10px] tabular-nums text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <h3 className="line-clamp-1 text-sm font-semibold">
                    {blog.title}
                  </h3>
                  <ExternalLink
                    size={12}
                    className="mt-0.5 shrink-0 text-muted-foreground transition-colors group-hover:text-brand"
                  />
                </div>

                <p className="mt-1 line-clamp-1 max-w-[62ch] text-xs leading-relaxed text-muted-foreground">
                  {blog.excerpt}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] tabular-nums text-muted-foreground">
                    <Calendar size={11} />
                    {blogDateShortFormatter.format(new Date(blog.date))}
                  </span>
                  {blog.tags?.slice(0, 1).map((tag) => (
                    <Tag key={tag} size="xs">
                      {tag}
                    </Tag>
                  ))}
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ol>

      <Link
        href="/blogs"
        className="group flex items-center justify-between border-t px-5 py-3 transition-colors hover:bg-muted/30"
      >
        <span className="text-xs text-muted-foreground">
          Read all writing
        </span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground transition-colors group-hover:text-foreground">
          {blogs.length} posts
          <ExternalLink size={12} />
        </span>
      </Link>
    </div>
  );
};
