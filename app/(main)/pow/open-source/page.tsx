import type { Metadata } from "next";
import Link from "next/link";
import { ChevronRight, GitPullRequest } from "lucide-react";
import { GitHubIcon } from "@/components/ui/brand-icons";
import { BackButton } from "@/components/shared/back-button";
import { PageHeader } from "@/components/shared/PageHeader";
import { SectionLabel } from "@/components/ui/display";
import { GITHUB_USERNAME } from "@/config/personal.config";
import {
  fetchPullRequests,
  groupPullRequests,
  type PullRequestGroup,
  type PullRequestStatus,
} from "@/features/open-source/pull-requests";
import {
  getStatusTextClass,
  PullRequestCard,
  StatusIcon,
} from "@/features/open-source/pull-request-card";

export const metadata: Metadata = {
  title: "Open Source Proof of Work",
  description: "Public pull requests authored by Aditya across open source projects.",
};

export const revalidate = 21600;


const OpenSourcePage = async () => {
  const { pullRequests, totalCount, error } = await fetchPullRequests();
  const groupedPullRequests = groupPullRequests(pullRequests);
  const counts = pullRequests.reduce(
    (acc, pr) => {
      acc[pr.status] += 1;
      return acc;
    },
    { open: 0, merged: 0, closed: 0 } as Record<PullRequestStatus, number>,
  );

  return (
    <div className="mt-10">
      <PageHeader
        title="Open Source"
        subtitle={`(${pullRequests.length} prs)`}
        actions={
          <Link
            href={`https://github.com/search?q=author%3A${GITHUB_USERNAME}+type%3Apr&type=pullrequests`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="View pull requests on GitHub"
          >
            <GitHubIcon size={14} aria-hidden="true" />
          </Link>
        }
      />

      <div className="border-b bg-background p-3">
        <SectionLabel className="mb-1.5">Overview</SectionLabel>
        <p className="text-xs font-mono text-muted-foreground leading-relaxed">
          Public pull requests authored across GitHub, fetched from the REST
          Search API and cached with ISR. Open PRs, merged PRs, and closed
          unmerged PRs are labeled explicitly.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-px border-b bg-border sm:grid-cols-4">
        <StatCell label="total" value={totalCount || pullRequests.length} />
        <StatCell label="open" value={counts.open} tone="open" />
        <StatCell label="merged" value={counts.merged} tone="merged" />
        <StatCell label="closed" value={counts.closed} tone="closed" />
      </div>

      {error && <GitHubError message={error} />}

      <div className="mt-6 p-2">
        {pullRequests.length > 0 ? (
          <div className="flex flex-col gap-2">
            {groupedPullRequests.map((group) => (
              <PullRequestRepoGroup key={group.repo} group={group} />
            ))}
          </div>
        ) : (
          <EmptyState />
        )}
      </div>

      <div className="border-b bg-background px-3 py-2 flex items-center justify-between">
        <BackButton href="/pow" label="← Back" />
        <span className="text-xs font-mono text-muted-foreground">
          Source: GitHub Search API
        </span>
      </div>
    </div>
  );
};

const PullRequestRepoGroup = ({ group }: { group: PullRequestGroup }) => {
  return (
    <details className="group/repo border bg-background">
      <summary className="block cursor-pointer list-none bg-muted/20 px-3 py-2 transition-colors hover:bg-muted/35 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring [&::-webkit-details-marker]:hidden [&::marker]:content-['']">
        <div className="flex min-w-0 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <ChevronRight
              size={14}
              className="shrink-0 text-muted-foreground transition-transform group-open/repo:rotate-90"
              aria-hidden="true"
            />
            <GitHubIcon
              size={13}
              className="shrink-0 text-muted-foreground"
              aria-hidden="true"
            />
            <h2 className="truncate text-xs font-mono font-bold leading-5 text-foreground">
              {group.repo}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            {group.counts.open > 0 && (
              <MiniStatus status="open" count={group.counts.open} />
            )}
            {group.counts.merged > 0 && (
              <MiniStatus status="merged" count={group.counts.merged} />
            )}
            {group.counts.closed > 0 && (
              <MiniStatus status="closed" count={group.counts.closed} />
            )}
            <span className="border bg-background px-1.5 py-0.5 text-xs font-mono text-muted-foreground">
              {group.pullRequests.length} prs
            </span>
          </div>
        </div>
      </summary>

      <div className="bg-border p-px">
        <div className="flex flex-col gap-px">
          {group.pullRequests.map((pullRequest) => (
            <PullRequestCard
              key={`${pullRequest.repo}#${pullRequest.number}`}
              pullRequest={pullRequest}
            />
          ))}
        </div>
      </div>
    </details>
  );
};

const MiniStatus = ({
  status,
  count,
}: {
  status: PullRequestStatus;
  count: number;
}) => {
  return (
    <span
      className={`hidden items-center gap-1 text-xs font-mono sm:inline-flex ${getStatusTextClass(status)}`}
    >
      <StatusIcon status={status} size={12} />
      {count}
    </span>
  );
};

const StatCell = ({
  label,
  value,
  tone,
}: {
  label: string;
  value: number;
  tone?: PullRequestStatus;
}) => {
  return (
    <div className="bg-background px-3 py-2">
      <div
        className={`text-xs font-mono font-bold tabular-nums ${getStatusTextClass(tone)}`}
      >
        {value}
      </div>
      <span className="text-xs font-mono text-muted-foreground">{label}</span>
    </div>
  );
};

const GitHubError = ({ message }: { message: string }) => {
  return (
    <div className="border-b bg-background p-3">
      <div className="flex items-start gap-2">
        <GitPullRequest size={12} className="mt-0.5 shrink-0 text-muted-foreground" />
        <div>
          <SectionLabel className="mb-1">Warning</SectionLabel>
          <p className="text-xs font-mono text-muted-foreground leading-relaxed">
            Could not load GitHub PRs right now: {message}. Public requests work
            without a token, but a token raises the rate limit.
          </p>
        </div>
      </div>
    </div>
  );
};


const EmptyState = () => {
  return (
    <div className="border bg-background p-6 text-center">
      <SectionLabel className="mb-2">No results</SectionLabel>
      <p className="text-xs font-mono text-muted-foreground">
        No pull requests available from GitHub right now.
      </p>
    </div>
  );
};

export default OpenSourcePage;
