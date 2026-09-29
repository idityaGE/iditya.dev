import { AvailabilityDot } from "@/components/ui/display";
import { LinkData, PersonalData } from "@/config/personal.config";
import { FileText, Mail, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { BLUR_DATA_URL } from "@/lib/utils";

export const Hero = () => {

  return (
    <section>
      <div
        aria-hidden="true"
        className="home-dot-grid h-28 border-b sm:h-40"
      />

      <div className="border-b px-6 py-8 sm:px-8 sm:py-10">
        <div className="flex items-start justify-between gap-5">
          <div className="flex min-w-0 items-center gap-4">
            <div className="relative size-16 shrink-0">
              <div className="relative size-full overflow-hidden border bg-muted">
                <Image
                  src={PersonalData.avatar}
                  alt={`${PersonalData.name} profile illustration`}
                  fill
                  priority
                  sizes="64px"
                  className="object-cover"
                  placeholder="blur"
                  blurDataURL={BLUR_DATA_URL}
                />
              </div>
              <AvailabilityDot className="absolute bottom-0.5 right-0.5 size-3 border-2 border-background" />
            </div>

            <div className="min-w-0">
              <h1 className="truncate text-xl font-semibold tracking-tight">
                {PersonalData.name}
              </h1>
              <p className="mt-1 text-sm text-muted-foreground">
                {PersonalData.title}
              </p>
            </div>
          </div>

          <span className="flex shrink-0 items-center gap-1.5 pt-1 text-xs text-muted-foreground">
            <MapPin size={12} aria-hidden="true" />
            Ajmer
          </span>
        </div>

        <div className="mt-8 max-w-xl space-y-4 text-sm leading-7 text-muted-foreground sm:text-[15px]">
          <p>
            Hey, I&apos;m Aditya. I&apos;m a{" "}
            <span className="font-medium text-foreground">
              product-first builder
            </span>{" "}
            who balances out-of-the-box creativity with serious, fast
            execution.
          </p>
          <p>
            I bring impractical SWE energy to polished,{" "}
            <span className="font-medium text-foreground">
              high-performance products
            </span>{" "}
            and share what I learn while building them.
          </p>
        </div>

        <div className="mt-7 flex flex-wrap gap-2.5">
          <Link
            href="/aditya_resume.pdf"
            download="aditya_resume.pdf"
            className="inline-flex items-center gap-2 bg-foreground px-4 py-2.5 text-sm font-medium text-background transition-opacity hover:opacity-85"
          >
            <FileText size={14} aria-hidden="true" />
            View resume
          </Link>
          <Link
            href={LinkData.mail}
            className="inline-flex items-center gap-2 border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
          >
            <Mail size={14} aria-hidden="true" />
            Send email
          </Link>
        </div>

        <div className="mt-8">
          <p className="text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            Elsewhere
          </p>
          <Link
            href={LinkData.x.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`X profile ${LinkData.x.handle}`}
            className="mt-2 inline-flex border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            {LinkData.x.handle}
          </Link>
        </div>
      </div>
    </section>
  );
};
