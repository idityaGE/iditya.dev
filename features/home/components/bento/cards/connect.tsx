import { LinkData } from "@/config/personal.config";
import { Github, Twitter, Linkedin, Mail } from "lucide-react";
import Link from "next/link";

const socialLinks = [
  {
    name: "github",
    url: LinkData.github,
    icon: Github,
    handle: "idityaGE",
  },
  {
    name: "x",
    url: LinkData.x,
    icon: Twitter,
    handle: "@" + LinkData.x.split("/").pop(),
  },
  {
    name: "linkedin",
    url: LinkData.linkedin,
    icon: Linkedin,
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
    <div className="grid h-full grid-cols-2 gap-px bg-border md:grid-cols-4">
      {socialLinks.map((link) => (
        <Link
          key={link.name}
          href={link.url}
          target={link.name !== "email" ? "_blank" : undefined}
          rel={link.name !== "email" ? "noopener noreferrer" : undefined}
          className="group relative z-0 flex min-w-0 items-center gap-3 bg-background p-4 transition-[transform,box-shadow,background-color] duration-150 hover:z-10 hover:-translate-x-px hover:-translate-y-px hover:bg-muted/30 hover:shadow-[1px_1px_0_0_var(--border)] sm:p-5"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center border bg-muted/20 text-muted-foreground transition-colors group-hover:border-green-500/50 group-hover:text-green-500">
            <link.icon size={14} />
          </span>
          <span className="min-w-0">
            <span className="block font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              {link.name}
            </span>
            <span className="mt-0.5 flex min-w-0 items-center gap-1.5">
              <span className="font-mono text-xs text-green-500">→</span>
              <span className="truncate font-mono text-xs text-foreground transition-colors group-hover:text-green-500">
                {link.handle}
              </span>
            </span>
          </span>
        </Link>
      ))}
    </div>
  );
}
