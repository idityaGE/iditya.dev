import { AvailabilityDot, GreenArrow, SectionLabel } from "@/components/ui/display";
import { LinkData, PersonalData } from "@/config/personal.config";
import { FileText } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BLUR_DATA_URL } from "@/lib/utils";

export const Hero = () => {
  const xHandle = LinkData.x.split("/").pop();

  return (
    <section>
      <div
        aria-hidden="true"
        className="home-dot-grid h-16 border-b sm:h-20"
      />

      <div className="border-b bg-background px-4 py-5 sm:px-6 sm:py-6">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 font-mono text-xs text-muted-foreground">
          <div className="flex items-center gap-2">
            <GreenArrow />
            <span>hey, it&apos;s me</span>
          </div>
          <div className="flex items-center gap-2">
            <AvailabilityDot ping />
            <span>Ajmer, India</span>
          </div>
        </div>

        <div className="flex items-end justify-between gap-3">
          <div className="flex min-w-0 items-center gap-4">
            <div className="relative size-16 shrink-0 overflow-hidden border bg-muted sm:size-20">
              <Image
                src={PersonalData.avatar}
                alt={`${PersonalData.name} profile illustration`}
                fill
                priority
                sizes="(max-width: 640px) 64px, 80px"
                className="object-cover"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
              />
            </div>

            <div className="min-w-0">
              <h1 className="truncate font-mono text-2xl font-bold uppercase leading-none tracking-tight sm:text-4xl">
                {PersonalData.name}
              </h1>
              <a
                href={LinkData.x}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`X profile @${xHandle}`}
                className="mt-2 inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-green-500"
              >
                <span className="text-green-500">@</span>
                <span>{xHandle}</span>
              </a>
            </div>
          </div>

          <Link
            href="/resume.pdf"
            download="Aditya_Resume.pdf"
            aria-label="Download resume"
            className="group flex shrink-0 items-center gap-2 border border-l-2 border-l-green-500 bg-muted/20 px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground"
          >
            <FileText
              size={14}
              className="transition-colors group-hover:text-green-500"
            />
            <span className="hidden sm:inline">resume.pdf</span>
          </Link>
        </div>
      </div>

      <div className="grid border-b bg-background sm:grid-cols-[7rem_1fr]">
        <div className="border-b px-4 py-3 sm:border-b-0 sm:border-r sm:px-6 sm:py-5">
          <SectionLabel>About</SectionLabel>
        </div>
        <p className="flex items-start gap-2 px-4 py-4 font-mono text-xs leading-relaxed text-muted-foreground sm:px-6 sm:py-5 sm:text-sm">
          <GreenArrow className="mt-0.5" />
          <span>
            Hey, I&apos;m Aditya. I&apos;m a{" "}
            <span className="text-foreground">product-first builder</span> who
            balances out-of-the-box creativity with serious, fast execution. I
            run on that impractical SWE energy to craft polished,{" "}
            <span className="text-foreground">high-performance products</span>.
          </span>
        </p>
      </div>
    </section>
  );
};
