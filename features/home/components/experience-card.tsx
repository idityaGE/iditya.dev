import { GreenArrow, SectionLabel, Tag } from "@/components/ui/display";
import { ExperienceData } from "@/config/personal.config";
import type { ExperienceItemProps } from "@/types";
import { Briefcase, Calendar, ChevronRight, Globe, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

function ExperienceDetails({
  experience,
  index,
}: {
  experience: ExperienceItemProps;
  index: number;
}) {
  const duration = `${experience.startDate} — ${experience.endDate}`;

  return (
    <article className="bg-background">
      <div className="flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative flex size-12 shrink-0 items-center justify-center overflow-hidden border bg-muted">
            {experience.logo ? (
              <Image
                src={experience.logo}
                alt={`${experience.company} logo`}
                fill
                sizes="48px"
                className="object-contain bg-white p-2 dark:bg-card"
              />
            ) : (
              <span className="font-mono text-sm font-bold">
                {experience.company.charAt(0)}
              </span>
            )}
          </div>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="font-mono text-[10px] text-green-500">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="truncate font-mono text-base font-bold">
                {experience.company}
              </h3>
              {experience.companyUrl && (
                <Link
                  href={experience.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${experience.company} website`}
                  className="text-muted-foreground transition-colors hover:text-green-500"
                >
                  <Globe size={13} />
                </Link>
              )}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <p className="font-mono text-xs text-muted-foreground">
                {experience.position}
              </p>
              <Tag size="xs">{experience.type}</Tag>
            </div>
          </div>
        </div>

        <div className="grid shrink-0 grid-cols-1 gap-1.5 border-l-2 border-green-500 pl-3 font-mono text-[11px] text-muted-foreground">
          <span className="flex items-center gap-2">
            <Calendar size={12} />
            {duration}
          </span>
          <span className="flex items-center gap-2">
            <MapPin size={12} />
            {experience.location}
          </span>
        </div>
      </div>

      <details className="experience-disclosure group border-t">
        <summary className="flex cursor-pointer items-center justify-between gap-3 px-4 py-3 transition-colors hover:bg-muted/30">
          <span className="flex items-center gap-2">
            <ChevronRight
              size={13}
              className="text-green-500 transition-transform group-open:rotate-90"
            />
            <SectionLabel>Role overview</SectionLabel>
          </span>
          <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
            {experience.description.length.toString().padStart(2, "0")} highlights
            {" · "}
            {experience.techStack.length.toString().padStart(2, "0")} tools
          </span>
        </summary>

        <div className="border-t">
          <div className="p-4 sm:p-5">
            <SectionLabel className="mb-3">What I worked on</SectionLabel>
            <ul className="space-y-2.5">
              {experience.description.map((item) => (
                <li
                  key={item}
                  className="flex gap-2 font-mono text-xs leading-relaxed text-muted-foreground"
                >
                  <GreenArrow className="mt-0.5" />
                  <span className="min-w-0 break-words">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-t p-4 sm:p-5">
            <SectionLabel className="mb-3">
              Tools &amp; technologies
            </SectionLabel>
            <div className="flex flex-wrap gap-1.5">
              {experience.techStack.map((tech) => (
                <Tag key={tech} size="sm">
                  {tech}
                </Tag>
              ))}
            </div>
          </div>
        </div>
      </details>
    </article>
  );
}

export function ExperienceSection() {
  if (ExperienceData.length === 0) return null;

  return (
    <section className="mt-10 border">
      <div className="flex items-center justify-between border-b bg-muted/70 px-3 py-2">
        <div className="flex items-center gap-2">
          <Briefcase size={13} className="text-muted-foreground" />
          <h2 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Experience
          </h2>
        </div>
        <span className="font-mono text-[10px] text-muted-foreground">
          {ExperienceData.length.toString().padStart(2, "0")}{" "}
          {ExperienceData.length === 1 ? "entry" : "entries"}
        </span>
      </div>

      <div className="flex flex-col gap-px bg-border">
        {ExperienceData.map((experience, index) => (
          <ExperienceDetails
            key={`${experience.company}-${experience.startDate}`}
            experience={experience}
            index={index}
          />
        ))}
      </div>
    </section>
  );
}
