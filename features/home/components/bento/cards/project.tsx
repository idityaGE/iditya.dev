import { GreenArrow, Tag } from "@/components/ui/display";
import { ProjectData } from "@/config/project.config";
import { BLUR_DATA_URL } from "@/lib/utils";
import { ExternalLink } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export function Projects() {
  const featuredProjects = ProjectData.slice(0, 4);

  return (
    <div className="flex h-full flex-col">
      <div className="grid flex-1 grid-cols-1 gap-3 bg-background p-3 sm:grid-cols-2">
        {featuredProjects.map((project) => (
          <Link
            key={project.slug}
            href={`/projects/${project.slug}`}
            aria-label={`View ${project.title} project`}
            className="group/project flex min-w-0 flex-col border bg-background transition-[transform,box-shadow,background-color] duration-150 hover:-translate-x-px hover:-translate-y-px hover:bg-muted/30 hover:shadow-[1px_1px_0_0_var(--border)]"
          >
            <div className="relative aspect-[2/1] overflow-hidden border-b bg-muted">
              <Image
                src={project.images[0]}
                alt={`${project.title} project screenshot`}
                fill
                sizes="(max-width: 640px) 100vw, 384px"
                className="object-cover transition-transform duration-300 group-hover/project:scale-[1.02]"
                placeholder="blur"
                blurDataURL={BLUR_DATA_URL}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 transition-opacity group-hover/project:opacity-100" />
            </div>

            <div className="flex flex-1 flex-col p-3">
              <div className="mb-1.5 flex items-start gap-2">
                <GreenArrow className="mt-0.5" />
                <h3 className="line-clamp-1 font-mono text-xs font-bold transition-colors group-hover/project:text-green-500">
                  {project.title}
                </h3>
              </div>
              <p className="line-clamp-1 flex-1 pl-5 font-mono text-[11px] leading-relaxed text-muted-foreground">
                {project.description}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-1 pl-5">
                {project.techStack.slice(0, 2).map((tech) => (
                  <Tag key={tech} size="xs">
                    {tech}
                  </Tag>
                ))}
                {project.techStack.length > 2 && (
                  <span className="font-mono text-xs text-muted-foreground">
                    +{project.techStack.length - 2}
                  </span>
                )}
              </div>
            </div>
          </Link>
        ))}
      </div>

      <Link
        href="/projects"
        className="group flex items-center justify-between border-t bg-muted/10 px-3 py-2 transition-colors hover:bg-muted/30"
      >
        <span className="font-mono text-xs text-muted-foreground">
          View all projects
        </span>
        <div className="flex items-center gap-1">
          <span className="font-mono text-xs text-muted-foreground transition-colors group-hover:text-green-500">
            show all ({ProjectData.length})
          </span>
          <ExternalLink
            size={12}
            className="text-muted-foreground transition-colors group-hover:text-green-500"
          />
        </div>
      </Link>
    </div>
  );
}
