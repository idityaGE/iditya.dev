import type { BlogPostSummary } from "@/features/blog/posts";
import { Link } from "next-view-transitions";
import Image from "next/image";
import { getImageSrc, BLUR_DATA_URL } from "@/lib/utils";
import { Tag } from "@/components/ui/display";

export function BlogCard({ blog }: { blog: BlogPostSummary }) {
  const darkSrc = getImageSrc(blog.darkImage);
  const lightSrc = getImageSrc(blog.lightImage);
  const blogUrl = `/blogs/${blog.slug}`;
  const publishedAt = new Date(blog.date).toLocaleDateString("en-US", {
    timeZone: "UTC",
    year: "numeric",
    month: "short",
    day: "numeric",
  });

  return (
    <article className="group/blog-card">

      <Link
        href={blogUrl}
        aria-label={`Read blog post: ${blog.title}`}
        className="relative flex flex-col-reverse overflow-hidden border bg-background transition-colors hover:bg-muted/30 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:grid sm:grid-cols-[minmax(0,1fr)_15rem]"
      >
        <div className="flex min-h-44 flex-col p-4 sm:p-5">
          <div
            className="text-xs text-muted-foreground"
            style={
              {
                viewTransitionName: `blog-meta-${blog.slug}`,
              } as React.CSSProperties
            }
          >
            <time dateTime={blog.date}>{publishedAt}</time>
            <span className="px-2 text-border" aria-hidden="true">
              /
            </span>
            <span>{blog.author}</span>
          </div>

          <h2
            className="mt-3 text-base font-semibold leading-snug transition-colors"
            style={
              {
                viewTransitionName: `blog-title-${blog.slug}`,
              } as React.CSSProperties
            }
          >
            {blog.title}
          </h2>

          <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
            {blog.excerpt}
          </p>

          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <div
              className="flex flex-wrap gap-1.5"
              style={
                {
                  viewTransitionName: `blog-tags-${blog.slug}`,
                } as React.CSSProperties
              }
            >
              {blog.tags.slice(0, 2).map((tag) => (
                <Tag key={tag} size="sm" className="cursor-default">
                  {tag}
                </Tag>
              ))}
              {blog.tags.length > 2 && (
                <Tag size="sm" className="cursor-default">
                  +{blog.tags.length - 2}
                </Tag>
              )}
            </div>

            <span className="ml-auto hidden pl-3 text-xs font-medium text-foreground sm:inline">
              Read article
            </span>
          </div>
        </div>

        <div className="relative min-h-32 border-b bg-background sm:min-h-full sm:border-b-0 sm:border-l">
          <div
            className="absolute inset-0"
            style={
              {
                viewTransitionName: `blog-image-${blog.slug}`,
              } as React.CSSProperties
            }
          >
            <Image
              src={darkSrc}
              alt=""
              fill
              className="hidden object-cover sm:object-contain dark:block"
              sizes="(max-width: 639px) calc(100vw - 56px), 240px"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
            />
            <Image
              src={lightSrc}
              alt=""
              fill
              className="block object-cover sm:object-contain dark:hidden"
              sizes="(max-width: 639px) calc(100vw - 56px), 240px"
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
            />
          </div>
        </div>
      </Link>
    </article>
  );
}
