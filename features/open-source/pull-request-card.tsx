import { Tag } from "@/components/ui/display";
import type {
  PullRequestItem,
  PullRequestStatus,
} from "@/features/open-source/pull-requests";
import { cn } from "@/lib/utils";
import {
  ExternalLink,
  GitMerge,
  GitPullRequest,
  GitPullRequestClosed,
} from "lucide-react";
import Link from "next/link";

const dateFormatter = new Intl.DateTimeFormat("en", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function PullRequestCard({
  pullRequest,
  showLabels = true,
  embedded = false,
}: {
  pullRequest: PullRequestItem;
  showLabels?: boolean;
  embedded?: boolean;
}) {
  return (
    <Link
      href={pullRequest.href}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        "group/card block px-3 py-2 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring",
        embedded
          ? "bg-transparent"
          : "bg-background hover:bg-muted/30",
      )}
      aria-label={`Open pull request ${pullRequest.repo} #${pullRequest.number}`}
    >
      <div className="grid grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-2">
        <StatusIcon status={pullRequest.status} />

        <div className="min-w-0">
          <div className="flex min-w-0 items-baseline gap-2">
            <span className="shrink-0 font-mono text-[13px] font-bold leading-5 text-foreground transition-colors group-hover/card:text-green-500 group-hover/contribution:text-green-500">
              #{pullRequest.number}
            </span>
            <h3 className="min-w-0 flex-1 font-mono text-[13px] font-bold leading-5 text-foreground transition-colors group-hover/card:text-green-500 group-hover/contribution:text-green-500 sm:truncate">
              {pullRequest.title}
            </h3>
          </div>

          <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-muted-foreground">
            <StatusTag status={pullRequest.status} />
            <span>
              updated {dateFormatter.format(new Date(pullRequest.updatedAt))}
            </span>
            <span>
              created {dateFormatter.format(new Date(pullRequest.createdAt))}
            </span>
            <span>
              {pullRequest.comments} {pullRequest.comments === 1 ? "comment" : "comments"}
            </span>
          </div>

          {showLabels && pullRequest.labels.length > 0 && (
            <div className="mt-1.5 flex flex-wrap gap-1">
              {pullRequest.labels.slice(0, 4).map((label) => (
                <Tag key={label} size="sm" className="bg-muted/60">
                  {label}
                </Tag>
              ))}
            </div>
          )}
        </div>

        <ExternalLink
          size={13}
          className="mt-0.5 shrink-0 text-muted-foreground transition-colors group-hover/card:text-foreground group-hover/contribution:text-foreground"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}

export function StatusIcon({
  status,
  size = 14,
}: {
  status: PullRequestStatus;
  size?: number;
}) {
  const Icon =
    status === "merged"
      ? GitMerge
      : status === "closed"
        ? GitPullRequestClosed
        : GitPullRequest;

  return (
    <Icon
      size={size}
      className={`mt-px shrink-0 ${getStatusTextClass(status)}`}
    />
  );
}

function StatusTag({ status }: { status: PullRequestStatus }) {
  return (
    <Tag
      size="sm"
      className={
        status === "merged"
          ? "inline-flex shrink-0 items-center gap-1 border-[#8250df]/30 bg-[#8250df]/10 text-[#8250df] dark:border-[#a371f7]/35 dark:bg-[#a371f7]/10 dark:text-[#a371f7]"
          : status === "closed"
            ? "inline-flex shrink-0 items-center gap-1 border-destructive/30 bg-destructive/10 text-destructive"
            : "inline-flex shrink-0 items-center gap-1 border-green-500/20 bg-green-500/10 text-green-500"
      }
    >
      {status}
    </Tag>
  );
}

export function getStatusTextClass(status?: PullRequestStatus) {
  if (status === "merged") {
    return "text-[#8250df] dark:text-[#a371f7]";
  }

  if (status === "closed") {
    return "text-destructive";
  }

  if (status === "open") {
    return "text-green-500";
  }

  return "text-foreground";
}
