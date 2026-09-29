import type { Project } from "@/config/project.config";
import { Link } from "next-view-transitions";
import Image from "next/image";
import { ProjectButtons } from "./project-card-parts";
import { Tag } from "@/components/ui/display";
import { BLUR_DATA_URL } from "@/lib/utils";

const ProjectCard = ({
  title,
  description,
  images,
  liveLink,
  githubLink,
  techStack,
  slug,
}: Project) => {
  const projectUrl = `/projects/${slug}`;
  const projectAriaLabel = `View details of ${title} project`;
  const visibleTech = techStack.slice(0, 3);

  return (
    <article className="group/project-card">

      <div className="relative flex flex-col-reverse overflow-hidden border bg-background transition-colors hover:bg-muted/30 sm:grid sm:grid-cols-[minmax(0,1fr)_20rem]">
        <div className="flex min-h-48 flex-col p-4 sm:p-5">
          <Link
            href={projectUrl}
            aria-label={projectAriaLabel}
            className="w-fit focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <h2
              className="text-base font-semibold leading-snug transition-colors"
              style={
                {
                  viewTransitionName: `project-title-${slug}`,
                } as React.CSSProperties
              }
            >
              {title}
            </h2>
          </Link>

          <p
            className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground"
            style={
              {
                viewTransitionName: `project-desc-${slug}`,
              } as React.CSSProperties
            }
          >
            {description}
          </p>

          <div
            className="mt-3 flex flex-wrap gap-1.5"
            style={
              {
                viewTransitionName: `project-tags-${slug}`,
              } as React.CSSProperties
            }
          >
            {visibleTech.map((tag) => (
              <Tag key={tag} size="sm" className="cursor-default">
                {tag}
              </Tag>
            ))}
            {techStack.length > visibleTech.length && (
              <Tag size="sm" className="cursor-default">
                +{techStack.length - visibleTech.length}
              </Tag>
            )}
          </div>

          <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-3">
            <ProjectButtons
              githubLink={githubLink}
              liveLink={liveLink}
              title={title}
              slug={slug}
            />
            <Link
              href={projectUrl}
              className="ml-auto text-xs font-medium text-foreground underline-offset-4 transition-colors hover:underline focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-foreground"
            >
              View project
            </Link>
          </div>
        </div>

        <div className="relative aspect-[5/2] overflow-hidden border-b bg-background sm:aspect-auto sm:min-h-full sm:border-b-0 sm:border-l">
          <Link
            href={projectUrl}
            aria-label={projectAriaLabel}
            className="absolute inset-0 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-foreground"
          >
            <Image
              src={images[0]}
              fill
              alt={`${title} project screenshot`}
              sizes="(max-width: 639px) calc(100vw - 56px), 320px"
              className="object-cover"
              style={
                {
                  viewTransitionName: `project-image-${slug}`,
                } as React.CSSProperties
              }
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
            />
          </Link>
        </div>
      </div>
    </article>
  );
};

export { ProjectCard };
