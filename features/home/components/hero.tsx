import { PersonalData, LinkData } from "@/config/personal.config";
import { FileText } from "lucide-react";
import Link from "next/link";
import { AvailabilityDot,
GreenArrow,
SectionLabel, } from "@/components/ui/display";

export const Hero = () => {
  return (
    <div className="mt-10">

      {/* Name Block */}
      <div className="border-y bg-background p-3">
        <div className="flex items-center justify-between gap-3 text-xs font-mono text-muted-foreground mb-1">
          <div className="flex items-center gap-2">
            <GreenArrow />
            <span>hey, it&apos;s me</span>
          </div>
          <div className="flex items-center gap-1.5">
            <AvailabilityDot ping />
            <span>Ajmer, India</span>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-baseline gap-2 flex-wrap">
            <h1 className="text-xl font-mono font-bold uppercase tracking-wide">
              {PersonalData.name}
            </h1>
            <a
              href={LinkData.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`X profile @${LinkData.x.split("/").pop()}`}
              className="flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-green-500 transition-colors"
            >
              <span>@{LinkData.x.split("/").pop()}</span>
            </a>
          </div>
          <Link
            href="/resume.pdf"
            download="Aditya_Resume.pdf"
            className="flex items-center gap-1 pl-2 pr-1 py-0.5 border-l-2 border-green-500 bg-green-500/5 hover:bg-green-500/10 text-muted-foreground hover:text-green-500 font-mono text-xs transition-colors group"
          >
            <FileText
              size={14}
              className="group-hover:scale-110 transition-transform"
            />
            <span>resume.pdf</span>
          </Link>
        </div>
      </div>

      {/* About Block */}
      <div className="border-b bg-background p-3">
        <SectionLabel className="mb-2">About</SectionLabel>
        <p className="flex items-start gap-2 text-xs font-mono text-muted-foreground leading-relaxed">
          <GreenArrow />
          <span>
            Hey, I&apos;m Aditya! I&apos;m a{" "}
            <span className="text-foreground">product-first builder</span> who
            balances out-of-the-box creativity with serious, fast execution. I
            run on that impractical SWE energy to craft polished,{" "}
            <span className="text-foreground">high-performance products</span>.
          </span>
        </p>
      </div>
    </div>
  );
};
