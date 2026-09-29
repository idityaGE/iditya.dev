import {
  blogDateLongFormatter,
  getAllPublishedBlogPosts,
  loadBlogPost,
} from "@/features/blog/posts";
import { notFound } from "next/navigation";
import { TableOfContents } from "@/components/content/toc";
import { BackButton } from "@/components/shared/back-button";
import type { Metadata } from "next/types";
import { siteConfig } from "@/config/site.config";
import { LinkData } from "@/config/personal.config";
import { ScrollProgress } from "@/components/ui/magicui/scroll-progress";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { ThemeImage } from "@/components/theme/theme-image";
import { Calendar, User } from "lucide-react";
import {
  AccentMark,
  SectionLabel,
  Tag,
} from "@/components/ui/display";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await loadBlogPost(slug);

  if (!post) notFound();

  const { metadata } = post;

  return {
    title: `${metadata.title} | ${siteConfig.name} | ${siteConfig.creator.name}`,
    description: metadata.excerpt,
    keywords: [...metadata.tags, ...siteConfig.keywords],
    authors: [
      {
        name: metadata.author || siteConfig.creator.name,
        url: siteConfig.creator.url,
      },
    ],
    creator: metadata.author || siteConfig.creator.name,
    ...(metadata.favicon ? { icons: metadata.favicon } : {}),
    openGraph: {
      title: `${metadata.title} | ${siteConfig.name} | ${siteConfig.creator.name}`,
      description: metadata.excerpt,
      type: "article",
      publishedTime: metadata.date,
      authors: [metadata.author || siteConfig.creator.name],
      tags: metadata.tags,
      images: [
        {
          url: metadata.darkImage || siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: metadata.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${metadata.title} | ${siteConfig.name}`,
      description: metadata.excerpt,
      site: LinkData.x.handle,
      creator: LinkData.x.handle,
      images: [
        {
          url: metadata.darkImage || siteConfig.ogImage,
          width: 1200,
          height: 630,
          alt: metadata.title,
        },
      ],
    },
  };
}

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const post = await loadBlogPost(slug);
  if (!post) notFound();

  const { default: Post, metadata, toc } = post;

  return (
    <div className="flex flex-col mt-10">
      <ScrollProgress className="min-[1400px]:hidden" />

      {/* Fixed Back Button */}
      <div className="fixed top-24 border-y border-l px-3 py-1.5 right-[calc(50%+24rem)] z-50 hidden lg:inline-flex bg-background">
        <BackButton href="/blogs" label="← Back" />
      </div>

      {/* Fixed TOC */}
      <aside className="hidden text-sm min-[1400px]:inline-flex">
        <div className="fixed top-24 left-[calc(50%+24rem)] z-50 border-y border-r bg-background">
          <div className="px-3 py-2 border-b">
            <span className="text-xs font-mono font-medium text-muted-foreground uppercase tracking-wider">
              Contents
            </span>
          </div>
          <ScrollProgress
            orientation="vertical"
            className="left-[calc(49.9%+24rem)]"
          />
          <div className="p-3">
            <TableOfContents toc={toc} />
          </div>
        </div>
      </aside>


      {/* Meta Info Block */}
      <div className="border-b bg-background p-3">
        <SectionLabel className="mb-2">Published</SectionLabel>
        <div
          className="flex items-center gap-4 text-xs font-mono"
          style={
            { viewTransitionName: `blog-meta-${slug}` } as React.CSSProperties
          }
        >
          <div className="flex items-center gap-1.5">
            <Calendar size={12} className="text-muted-foreground" />
            <span className="text-muted-foreground">
              {blogDateLongFormatter.format(new Date(metadata.date))}
            </span>
          </div>
          <div className="flex items-center gap-1.5">
            <User size={12} className="text-muted-foreground" />
            <span className="text-muted-foreground">{metadata.author}</span>
          </div>
        </div>
      </div>

      {/* Title Block */}
      <div className="border-b bg-background p-3">
        <div className="flex items-start gap-2">
          <AccentMark className="mt-2" />
          <h1
            className="text-xl font-mono font-bold leading-tight wrap-break-word min-w-0"
            style={
              {
                viewTransitionName: `blog-title-${slug}`,
              } as React.CSSProperties
            }
          >
            {metadata.title}
          </h1>
        </div>
        {metadata.tags && metadata.tags.length > 0 && (
          <div
            className="flex flex-wrap gap-1 mt-2 pl-5"
            style={
              { viewTransitionName: `blog-tags-${slug}` } as React.CSSProperties
            }
          >
            {metadata.tags.map((tag: string) => (
              <Tag key={tag}>{tag}</Tag>
            ))}
          </div>
        )}
      </div>

      {/* Image Block */}
      {(metadata.darkImage || metadata.lightImage) && (
        <div className="border-b bg-background p-3">
          <SectionLabel className="mb-2">Cover</SectionLabel>
          <div
            style={
              {
                viewTransitionName: `blog-image-${slug}`,
              } as React.CSSProperties
            }
          >
            <ThemeImage
              darkSrc={metadata.darkImage}
              lightSrc={metadata.lightImage}
              alt={metadata.title}
              width={1200}
              height={630}
              className="w-full"
              priority
            />
          </div>
        </div>
      )}

      {/* Content Block */}
      <div className="bg-background">
        <article className="w-full leading-relaxed p-4">
          <Post />
        </article>
      </div>

      {/* Footer */}
      <div className="border-b bg-background px-3 py-2 flex items-center justify-center">
        <BackButton href="/blogs" label="← Back to blogs" />
      </div>

      {/* Scroll to top */}
      <ScrollToTop />
    </div>
  );
}

export async function generateStaticParams() {
  const posts = await getAllPublishedBlogPosts();
  return posts.map(({ slug }) => ({ slug }));
}

export const dynamicParams = false;
