import { PullRequestCard } from "@/features/open-source/pull-request-card";
import { fetchPullRequests } from "@/features/open-source/pull-requests";
import { ExternalLink, Github, GitPullRequest } from "lucide-react";
import Link from "next/link";

export async function OpenSourceContributions() {
  const { pullRequests, error } = await fetchPullRequests();
  const topContributions = pullRequests.slice(0, 4);

  return (
    <section className="mt-10 border">
      <div className="flex items-center justify-between border-b bg-muted/70 px-3 py-2">
        <div className="flex items-center gap-2">
          <Github size={13} className="text-muted-foreground" />
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Open source contributions
          </h2>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">
          top {topContributions.length.toString().padStart(2, "0")}
        </span>
      </div>

      {error ? (
        <div className="flex items-start gap-2 p-4 text-xs text-muted-foreground sm:p-5">
          <GitPullRequest size={13} className="mt-0.5 shrink-0" />
          <p>
            GitHub contributions are temporarily unavailable. Try the
            open-source page again shortly.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-px bg-border p-px">
          {topContributions.map((pullRequest) => (
            <div
              key={`${pullRequest.repo}#${pullRequest.number}`}
              className="group/contribution bg-background transition-colors hover:bg-muted/30"
            >
              <Link
                href={`https://github.com/${pullRequest.repo}`}
                target="_blank"
                rel="noopener noreferrer"
                className="group/repo flex w-fit items-center gap-1.5 px-3 pt-2 font-mono text-[10px] text-muted-foreground transition-colors group-hover/contribution:text-green-500"
                aria-label={`Open ${pullRequest.repo} repository on GitHub`}
              >
                <Github size={11} className="shrink-0" />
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
        className="group flex items-center justify-between border-t bg-muted/10 px-3 py-2 transition-colors hover:bg-muted/30"
      >
        <span className="font-mono text-xs text-muted-foreground">
          Explore contribution history
        </span>
        <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors group-hover:text-green-500">
          view all
          <ExternalLink size={12} />
        </span>
      </Link>
    </section>
  );
}
