import { GreenArrow, Tag } from "@/components/ui/display";
import { getAllBlogPostsMeta } from "@/lib/mdx";
import { Calendar, ExternalLink } from "lucide-react";
import Link from "next/link";

const blogDateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export const BlogCard = async () => {
  const blogs = await getAllBlogPostsMeta();

  return (
    <div className="flex h-full flex-col">
      <ol className="flex-1 space-y-2 bg-background p-3">
        {blogs.slice(0, 4).map((blog, index) => (
          <li key={blog.slug} className="border">
            <Link
              href={`/blogs/${blog.slug}`}
              className="group grid grid-cols-[1.5rem_minmax(0,1fr)] gap-1.5 border-l-2 border-l-transparent bg-background px-3 py-2.5 transition-colors hover:border-l-green-500 hover:bg-muted/30"
            >
              <span className="pt-px font-mono text-[10px] tabular-nums text-muted-foreground transition-colors group-hover:text-green-500">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="min-w-0">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-start gap-2">
                    <GreenArrow className="mt-0.5" />
                    <h4 className="line-clamp-1 font-mono text-xs font-bold transition-colors group-hover:text-green-500">
                      {blog.title}
                    </h4>
                  </div>
                  <ExternalLink
                    size={12}
                    className="mt-0.5 shrink-0 text-muted-foreground transition-colors group-hover:text-green-500"
                  />
                </div>

                <p className="mt-1 line-clamp-1 max-w-[62ch] pl-5 font-mono text-[11px] leading-relaxed text-muted-foreground">
                  {blog.excerpt}
                </p>

                <div className="mt-2 flex flex-wrap items-center gap-2 pl-5">
                  <span className="flex items-center gap-1.5 font-mono text-[10px] tabular-nums text-muted-foreground">
                    <Calendar size={11} />
                    {blogDateFormatter.format(new Date(blog.date))}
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
        className="group flex items-center justify-between border-t bg-muted/10 px-3 py-2 transition-colors hover:bg-muted/30"
      >
        <span className="font-mono text-xs text-muted-foreground">
          Read all writing
        </span>
        <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors group-hover:text-green-500">
          {blogs.length} posts
          <ExternalLink size={12} />
        </span>
      </Link>
    </div>
  );
};
