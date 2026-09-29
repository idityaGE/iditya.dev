import type { Project } from "@/config/project.config";
import Image from "next/image";
import { ProjectButtons, TechStackList } from "./project-card-parts";
import {
  AccentMark,
  SectionLabel,
} from "@/components/ui/display";
import { BLUR_DATA_URL } from "@/lib/utils";

/**
 * Horizontal detail card used on the /projects/[slug] page.
 * Uses the old blog-card-style layout: content (2/3) + image (1/3).
 */
const ProjectDetailCard = ({
  title,
  description,
  images,
  liveLink,
  githubLink,
  techStack,
  slug,
}: Project) => {
  return (
    <div className="relative flex flex-col overflow-hidden bg-background border-y">

      <div className="flex flex-col-reverse md:flex-row">
        {/* Content Section */}
        <div className="flex flex-col w-full md:w-2/3 min-h-0 gap-px">
          {/* Title & Description Block */}
          <div className="bg-background p-1.5 h-full">
            <SectionLabel className="mb-1">Overview</SectionLabel>
            <div>
              <div className="flex items-start gap-2 mb-1">
                <AccentMark className="mt-1" />
                <h2
                  className="text-sm font-mono font-bold line-clamp-1"
                  style={{ viewTransitionName: `project-title-${slug}` } as React.CSSProperties}
                >
                  {title}
                </h2>
              </div>
              <p
                className="text-xs font-mono text-muted-foreground line-clamp-2 pl-4"
                style={{ viewTransitionName: `project-desc-${slug}` } as React.CSSProperties}
              >
                {description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-px border-t">
            {/* Tech Stack Block */}
            <div className="bg-background p-1.5 border-r">
              <SectionLabel className="mb-1">Stack</SectionLabel>
              <TechStackList techStack={techStack} maxVisible={3} slug={slug} />
            </div>

            {/* Actions Block */}
            <div className="bg-background p-1.5 border-t md:border-t-0">
              <SectionLabel className="mb-1">Links</SectionLabel>
              <ProjectButtons
                githubLink={githubLink}
                liveLink={liveLink}
                title={title}
                slug={slug}
              />
            </div>
          </div>
        </div>

        {/* Image Section */}
        <div className="w-full md:w-1/3 h-40 md:h-auto flex-shrink-0 border-b md:border-b-0 md:border-l">
          <div className="relative w-full h-full min-h-[120px]">
            <Image
              src={images[0]}
              alt={`${title} project screenshot`}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 40vw"
              priority={false}
              style={{ viewTransitionName: `project-image-${slug}` } as React.CSSProperties}
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export { ProjectDetailCard };
