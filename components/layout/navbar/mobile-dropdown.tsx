"use client";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Menu } from "lucide-react";
import { NAV_LINKS } from "./config";
import { Link } from "next-view-transitions";

export const MobileDropdown = () => {
  return (
    <div className="sm:hidden">
      <DropdownMenu>
        <DropdownMenuTrigger className="flex size-9 items-center justify-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground" aria-label="Open navigation menu">
          <Menu size={16} />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="min-w-[160px] border p-1"
        >
          {/* Links */}
          <div className="py-1">
            {NAV_LINKS.map((link) => (
              <DropdownMenuItem key={link.to} className="px-2 py-2 focus:bg-muted/50">
                <Link href={link.to} className="w-full text-xs">
                  {link.label}
                </Link>
              </DropdownMenuItem>
            ))}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
