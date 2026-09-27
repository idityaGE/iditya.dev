import { GITHUB_USERNAME } from "@/config/personal.config";

export type PullRequestStatus = "open" | "merged" | "closed";

interface GitHubSearchResponse {
  total_count: number;
  items: GitHubPullRequestSearchItem[];
}

interface GitHubPullRequestSearchItem {
  html_url: string;
  number: number;
  title: string;
  repository_url: string;
  state: "open" | "closed";
  labels: { name: string }[];
  comments: number;
  created_at: string;
  updated_at: string;
  pull_request: {
    html_url: string;
    merged_at: string | null;
  };
}

export interface PullRequestItem {
  title: string;
  repo: string;
  number: number;
  href: string;
  status: PullRequestStatus;
  labels: string[];
  comments: number;
  createdAt: string;
  updatedAt: string;
}

export interface PullRequestResult {
  pullRequests: PullRequestItem[];
  totalCount: number;
  error?: string;
}

export interface PullRequestGroup {
  repo: string;
  pullRequests: PullRequestItem[];
  counts: Record<PullRequestStatus, number>;
}

const EXCLUDED_REPOSITORIES: Record<string, true> = {
  "evalixa-ai/.github": true,
  "zzzzshawn/gitwrapped": true,
  "pradeep434680/dsa": true,
  "its-id/100x-cohort-programs": true,
  "exp-intro-to-github-flow-cohort-2/series-intro-to-github-flow-idityage": true,
  "idityage/discord-app": true,
  "idityage/class-codes": true,
};

const getGitHubHeaders = () => {
  const token = process.env.GITHUB_TOKEN || process.env.GH_TOKEN;
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  return headers;
};


export const groupPullRequests = (pullRequests: PullRequestItem[]) => {
  const groups = new Map<string, PullRequestItem[]>();

  for (const pullRequest of pullRequests) {
    const repoPullRequests = groups.get(pullRequest.repo) || [];
    repoPullRequests.push(pullRequest);
    groups.set(pullRequest.repo, repoPullRequests);
  }

  return Array.from(groups, ([repo, repoPullRequests]) => ({
    repo,
    pullRequests: repoPullRequests,
    counts: repoPullRequests.reduce(
      (acc, pullRequest) => {
        acc[pullRequest.status] += 1;
        return acc;
      },
      { open: 0, merged: 0, closed: 0 } as Record<PullRequestStatus, number>,
    ),
  }));
};

export const fetchPullRequests = async (): Promise<PullRequestResult> => {
  const url = new URL("https://api.github.com/search/issues");
  url.searchParams.set("q", `author:${GITHUB_USERNAME} type:pr`);
  url.searchParams.set("per_page", "100");
  url.searchParams.set("sort", "updated");
  url.searchParams.set("order", "desc");

  try {
    const response = await fetch(url, {
      headers: getGitHubHeaders(),
      next: { revalidate: 21600 },
    });

    if (!response.ok) {
      return {
        pullRequests: [],
        totalCount: 0,
        error: `GitHub API returned ${response.status}`,
      };
    }

    const data = (await response.json()) as GitHubSearchResponse;
    const pullRequests = data.items
      .map<PullRequestItem>((item) => ({
        title: item.title,
        repo: item.repository_url.replace("https://api.github.com/repos/", ""),
        number: item.number,
        href: item.pull_request.html_url || item.html_url,
        status:
          item.state === "open"
            ? "open"
            : item.pull_request.merged_at
              ? "merged"
              : "closed",
        labels: item.labels.map((label) => label.name),
        comments: item.comments,
        createdAt: item.created_at,
        updatedAt: item.updated_at,
      }))
      .filter(
        (pullRequest) =>
          !EXCLUDED_REPOSITORIES[pullRequest.repo.toLowerCase()],
      );

    return {
      totalCount: pullRequests.length,
      pullRequests,
    };
  } catch (error) {
    return {
      pullRequests: [],
      totalCount: 0,
      error: error instanceof Error ? error.message : "Failed to reach GitHub",
    };
  }
};
