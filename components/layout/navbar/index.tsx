import { ModeToggle } from "@/components/theme/theme-toggle";
import { MobileDropdown } from "@/components/layout/navbar/mobile-dropdown";
import { Link } from "next-view-transitions";
import { NAV_LINKS, type NavLink } from "./config";

export const Navbar = ({ children }: { children?: React.ReactNode }) => {
  return (
    <nav aria-label="Primary navigation" className="sticky top-0 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-3xl">
      <div className="h-12 border bg-background">
        <div className="mx-auto flex h-full w-full items-center justify-between px-4 sm:px-5">
          <Logo />
          <div className="flex items-center gap-3 sm:gap-5">
            {children}
            <DesktopLinks />
            <div className="flex items-center">
              <ModeToggle />
              <MobileDropdown />
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

const Logo = () => {
  return (
    <Link
      href="/"
      aria-label="iditya.dev — Home"
      className="group flex items-center gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    >
      <span className="flex size-7 shrink-0 items-center justify-center border bg-muted/40 text-foreground transition-colors group-hover:bg-foreground group-hover:text-background">
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          aria-hidden="true"
        >
          <path d="M5 9h3v10H5zM5 5h3v3H5z" fill="currentColor" />
          <path d="m11 19 6-14h2l-6 14z" fill="currentColor" />
        </svg>
      </span>
      <span className="font-mono text-[13px] font-semibold tracking-[-0.04em]">
        iditya
        <span className="text-muted-foreground transition-colors group-hover:text-foreground">
          .dev
        </span>
      </span>
    </Link>
  );
};

const DesktopLinks = () => {
  return (
    <div className="hidden gap-4 sm:flex">
      {NAV_LINKS.map((link) => (
        <NavItem key={link.to} to={link.to} label={link.label} />
      ))}
    </div>
  );
};

const NavItem = ({ to, label }: NavLink) => {
  return (
    <Link
      href={to}
      className="text-[13px] text-muted-foreground transition-colors hover:text-foreground"
    >
      {label}
    </Link>
  );
};
