"use client";

import * as React from "react";
import Fuse from "fuse.js";
import { BlogCard } from "@/features/blog/components/blog-card";
import { Kbd } from "@/components/ui/kbd";
import { SectionLabel,
Tag, } from "@/components/ui/display";
import type { BlogPostSummary } from "@/features/blog/posts";

interface BlogSearchViewProps {
  posts: BlogPostSummary[];
  allTags: string[];
}

export function BlogSearchView({ posts, allTags }: BlogSearchViewProps) {
  const [query, setQuery] = React.useState("");
  const [activeTags, setActiveTags] = React.useState<Set<string>>(new Set());
  const inputRef = React.useRef<HTMLInputElement>(null);

  // Fuse.js instance — searches title, excerpt, and tags
  const fuse = React.useMemo(
    () =>
      new Fuse(posts, {
        keys: [
          { name: "title", weight: 0.5 },
          { name: "excerpt", weight: 0.3 },
          { name: "tags", weight: 0.2 },
        ],
        threshold: 0.3,
        includeScore: true,
        ignoreLocation: true,
      }),
    [posts],
  );

  // "/" shortcut to focus search, Escape to blur
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in an input/textarea/contenteditable
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement).isContentEditable
      ) {
        // Allow Escape to blur from the search input
        if (e.key === "Escape" && e.target === inputRef.current) {
          e.preventDefault();
          inputRef.current?.blur();
        }
        return;
      }

      // "/" focuses the search input
      if (e.key === "/" && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Toggle a tag filter
  const toggleTag = React.useCallback((tag: string) => {
    setActiveTags((prev) => {
      const next = new Set(prev);
      if (next.has(tag)) {
        next.delete(tag);
      } else {
        next.add(tag);
      }
      return next;
    });
  }, []);

  // Clear all filters
  const clearFilters = React.useCallback(() => {
    setActiveTags(new Set());
    setQuery("");
    inputRef.current?.blur();
  }, []);

  // Compute filtered posts
  const filteredPosts = React.useMemo(() => {
    let results = posts;

    // Apply text search via Fuse.js
    if (query.trim()) {
      results = fuse.search(query).map((r) => r.item);
    }

    // Apply tag filter (OR logic — match ANY selected tag)
    if (activeTags.size > 0) {
      results = results.filter((post) =>
        post.tags.some((tag) => activeTags.has(tag)),
      );
    }

    return results;
  }, [posts, query, activeTags, fuse]);

  const hasActiveFilters = query.trim().length > 0 || activeTags.size > 0;

  return (
    <div>
      {/* Search & Filters */}
      <div className="mb-6 border-b bg-background px-6 py-7 sm:px-8">
        <SectionLabel className="mb-2.5">Search</SectionLabel>
        <div className="relative">
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="search posts..."
            aria-label="Search blog posts"
            role="searchbox"
            className="w-full border bg-muted/50 py-2.5 pl-3 pr-12 text-sm text-foreground placeholder:text-muted-foreground transition-colors focus:border-foreground/40 focus:outline-none focus:ring-1 focus:ring-foreground/15"
          />
          <div className="absolute right-2.5 top-1/2 -translate-y-1/2 pointer-events-none">
            <Kbd className="text-[10px]">/</Kbd>
          </div>
        </div>
        <div
          className="scrollbar-none mt-3 flex items-center gap-2 overflow-x-auto pb-0.5"
          role="group"
          aria-label="Filter by tags"
        >
          <button
            onClick={clearFilters}
            aria-pressed={!hasActiveFilters}
            className="transition-colors shrink-0"
          >
            <Tag
              size="sm"
              className={
                !hasActiveFilters
                  ? "cursor-pointer border-foreground bg-foreground text-background"
                  : "cursor-pointer hover:border-foreground/30 hover:text-foreground"
              }
            >
              all
            </Tag>
          </button>
          {allTags.map((tag) => {
            const isActive = activeTags.has(tag);
            return (
              <button
                key={tag}
                onClick={() => toggleTag(tag)}
                aria-pressed={isActive}
                className="transition-colors shrink-0"
              >
                <Tag
                  size="sm"
                  className={
                    isActive
                      ? "cursor-pointer border-foreground bg-foreground text-background"
                      : "cursor-pointer hover:border-foreground/30 hover:text-foreground"
                  }
                >
                  {tag}
                </Tag>
              </button>
            );
          })}
        </div>
      </div>

      {/* Results */}
      <div aria-live="polite" aria-atomic="false">
        {filteredPosts.length === 0 ? (
          <div className="border-b bg-background p-6 text-center">
            <p className="text-xs text-muted-foreground">
              No matching posts found.
            </p>
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="mt-2 text-xs text-foreground underline underline-offset-4"
              >
                clear filters
              </button>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-4 px-6 sm:px-8">
            {filteredPosts.map((post) => (
              <BlogCard key={post.slug} blog={post} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 border-y bg-background px-6 py-4 sm:px-8">
        <span className="text-xs text-muted-foreground">
          {filteredPosts.length} of {posts.length} posts
        </span>
      </div>
    </div>
  );
}
