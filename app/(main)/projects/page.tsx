import { ProjectCard } from "@/features/project/components/project-card";
import { ProjectData } from "@/config/project.config";
import { LinkData } from "@/config/personal.config";
import { Mail, AlertTriangle, Rss } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/shared/PageHeader";
import type { Metadata } from "next";
import { AccentMark, SectionLabel } from "@/components/ui/display";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Explore my portfolio of side projects - web applications, tools, and open source contributions",
};


const Projects = () => {

  return (
    <div>
      <PageHeader
        title="Projects"
        subtitle={`(${ProjectData.length} repos)`}
        actions={
          <Link
            href="/projects/rss.xml"
            target="_blank"
            rel="noopener noreferrer"
            title="Subscribe via RSS"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Subscribe to projects RSS feed"
          >
            <Rss size={14} aria-hidden="true" />
          </Link>
        }
      />

      <div className="mb-8 border-b bg-background px-6 py-7 sm:px-8">
        <SectionLabel className="mb-2.5">Overview</SectionLabel>
        <p className="max-w-xl text-sm leading-7 text-muted-foreground">
          I love building side projects that solve either my own or someone
          else's problems. Here is an extensive list of all the stuff I have
          built.
        </p>

        <div className="mt-4 flex flex-col gap-2.5 text-xs text-muted-foreground sm:flex-row sm:items-center sm:gap-5">
          <p>
            <AccentMark /> Want to collaborate?{" "}
            <Link
              href={LinkData.x.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline underline-offset-4 transition-colors hover:text-brand"
            >
              {LinkData.x.handle}
            </Link>
          </p>
          <p className="flex items-start gap-1.5">
            <AlertTriangle size={12} className="mt-0.5 shrink-0" />
            <span>
              Free-hosted projects may need a moment to wake.{" "}
              <Link
                href={LinkData.mail}
                className="inline-flex items-center gap-1 text-foreground underline underline-offset-4 transition-colors hover:text-brand"
              >
                contact me <Mail size={10} />
              </Link>
            </span>
          </p>
        </div>
      </div>

      {/* Project List */}
      <div>
        {ProjectData.length === 0 ? (
          <div className="bg-background p-6 text-center">
            <p className="text-sm font-mono text-muted-foreground mt-2">
              No projects found
            </p>
            <p className="text-xs font-mono text-muted-foreground mt-1">
              Check back soon for new builds!
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-4 px-6 sm:px-8">
            {ProjectData.map((project) => (
              <ProjectCard key={project.slug || project.title} {...project} />
            ))}
          </div>
        )}
      </div>

      <div className="mt-8 border-y bg-background px-6 py-4 sm:px-8">
        <span className="text-xs text-muted-foreground">
          {ProjectData.length} projects
        </span>
      </div>
    </div>
  );
};

export default Projects;
