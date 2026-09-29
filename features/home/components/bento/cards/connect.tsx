import { LinkData } from "@/config/personal.config";
import { Mail } from "lucide-react";
import {
  GitHubIcon,
  LeetCodeIcon,
  LinkedInIcon,
  XIcon,
} from "@/components/ui/brand-icons";
import Link from "next/link";

const socialLinks = [
  {
    name: "github",
    url: LinkData.github,
    icon: GitHubIcon,
    handle: "idityaGE",
  },
  {
    name: "x",
    url: LinkData.x.url,
    icon: XIcon,
    handle: LinkData.x.handle,
  },
  {
    name: "linkedin",
    url: LinkData.linkedin,
    icon: LinkedInIcon,
    handle: "idityage",
  },
  {
    name: "leetcode",
    url: LinkData.leetcode,
    icon: LeetCodeIcon,
    handle: "idityage",
  },
  {
    name: "email",
    url: LinkData.mail,
    icon: Mail,
    handle: LinkData.gmail,
  },
];

export function ConnectCard() {
  return (
    <div className="grid h-full grid-cols-1 gap-px bg-border sm:grid-cols-2 md:grid-cols-6">
      {socialLinks.map((link, index) => (
        <Link
          key={link.name}
          href={link.url}
          target={link.name !== "email" ? "_blank" : undefined}
          rel={link.name !== "email" ? "noopener noreferrer" : undefined}
          className={`group relative z-0 flex min-h-24 min-w-0 items-center gap-4 bg-background p-5 transition-colors hover:z-10 hover:bg-muted/60 ${
            index < 3 ? "md:col-span-2" : "md:col-span-3"
          }`}
        >
          <span className="flex size-10 shrink-0 items-center justify-center border bg-muted/50 text-foreground transition-colors group-hover:bg-muted">
            <link.icon size={16} aria-hidden="true" />
          </span>
          <span className="min-w-0">
            <span className="block text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
              {link.name}
            </span>
            <span className="mt-1.5 block truncate text-sm font-medium text-foreground">
              {link.handle}
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
