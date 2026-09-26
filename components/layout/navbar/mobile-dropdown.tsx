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
import { GreenArrow } from "@/components/ui/display";

export const MobileDropdown = () => {
  return (
    <div className="sm:hidden">
      <DropdownMenu>
        <DropdownMenuTrigger className="w-10 h-10 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors" aria-label="Open navigation menu">
          <Menu size={16} />
        </DropdownMenuTrigger>
        <DropdownMenuContent
          align="end"
          className="border rounded-none min-w-[160px] p-0"
        >
          {/* Links */}
          <div className="py-1">
            {NAV_LINKS.map((link) => (
              <DropdownMenuItem key={link.to} className="px-2 py-2 rounded-none focus:bg-muted/50">
                <Link href={link.to} className="flex items-center gap-2 w-full font-mono text-xs">
                  <GreenArrow />
                  <span>{link.label}</span>
                </Link>
              </DropdownMenuItem>
            ))}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
};
