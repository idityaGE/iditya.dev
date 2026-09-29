import { GITHUB_USERNAME, LinkData } from "@/config/personal.config";
import { GitHubIcon } from "@/components/ui/brand-icons";
import Link from "next/link";

const currentYear = new Date().getFullYear();

export const Footer = () => {
  return (
    <footer className="mt-12 w-full shrink-0 border-t">
      <div className="flex items-center justify-between px-6 py-4 text-xs text-muted-foreground sm:px-8">
        <p className="flex items-center gap-1">
          <span>© {currentYear}</span>
          <span aria-hidden="true">·</span>
          <Link
            href={LinkData.x.url}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-foreground"
          >
            {LinkData.x.handle}
          </Link>
        </p>
        <Link
          href={`https://github.com/${GITHUB_USERNAME}/iditya.dev`}
          aria-label="View this site's source code on GitHub"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-1 transition-colors hover:text-foreground"
        >
          <GitHubIcon size={12} aria-hidden="true" />
          <span className="hidden sm:inline">source</span>
        </Link>
      </div>
    </footer>
  );
};
