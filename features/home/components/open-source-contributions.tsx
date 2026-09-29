import { PullRequestCard } from "@/features/open-source/pull-request-card";
import { fetchPullRequests } from "@/features/open-source/pull-requests";
import { ExternalLink, GitPullRequest } from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import Link from "next/link";

export async function OpenSourceContributions() {
  const { pullRequests, error } = await fetchPullRequests();
  const topContributions = pullRequests.slice(0, 4);

  return (
    <section className="mx-6 mt-10 overflow-hidden border bg-muted/20 sm:mx-8">
      <div className="flex items-center justify-between border-b bg-muted/60 px-5 py-3.5">
        <div className="flex items-center gap-2">
          <GitHubIcon size={13} className="text-muted-foreground" />
          <h2 className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Open source contributions
          </h2>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">
          top {topContributions.length.toString().padStart(2, "0")}
        </span>
      </div>

      {error ? (
        <div className="flex items-start gap-2 p-5 text-xs text-muted-foreground">
          <GitPullRequest size={13} className="mt-0.5 shrink-0" />
          <p>
            GitHub contributions are temporarily unavailable. Try the
            open-source page again shortly.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-px bg-border">
          {topContributions.map((pullRequest) => (
            <div
              key={`${pullRequest.repo}#${pullRequest.number}`}
              className="group/contribution bg-background transition-colors hover:bg-muted/30"
            >
              <Link
                href={`https://github.com/${pullRequest.repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group/repo flex w-fit items-center gap-1.5 px-5 pt-3 text-[10px] text-muted-foreground transition-colors group-hover/contribution:text-foreground"
                aria-label={`Open ${pullRequest.repo} repository on GitHub`}
              >
                <GitHubIcon size={11} className="shrink-0" />
                <span className="truncate">{pullRequest.repo}</span>
                <ExternalLink
                  size={10}
                  className="shrink-0 opacity-60 transition-opacity group-hover/contribution:opacity-100"
                />
              </Link>
              <PullRequestCard
                pullRequest={pullRequest}
                showLabels={false}
                embedded
              />
            </div>
          ))}
        </div>
      )}

      <Link
        href="/pow/open-source"
        className="group flex items-center justify-between border-t px-5 py-3 transition-colors hover:bg-muted/30"
      >
        <span className="text-xs text-muted-foreground">
          Explore contribution history
        </span>
        <span className="flex items-center gap-1 text-xs text-muted-foreground transition-colors group-hover:text-foreground">
          view all
          <ExternalLink size={12} />
        </span>
      </Link>
    </section>
  );
}
