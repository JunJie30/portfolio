import Section from "./Section";
import FadeIn from "./FadeIn";
import { projects } from "@/data/projects";

function GitHubIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-cyan-400"
    >
      <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z" />
    </svg>
  );
}

interface CardProps {
  project: (typeof projects)[number];
  className?: string;
}

function ProjectCard({ project, className = "" }: CardProps) {
  return (
    <div
      className={`group bg-slate-900 border border-slate-800 rounded-xl p-6 flex flex-col hover:border-cyan-400/30 transition-all duration-300 hover:shadow-[0_0_20px_rgba(34,211,238,0.05)] ${className}`}
    >
      <div className="flex items-start justify-between mb-4">
        <FolderIcon />
        <div className="flex gap-3">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="text-slate-500 hover:text-slate-300 transition-colors"
            >
              <GitHubIcon />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Live demo"
              className="text-slate-500 hover:text-slate-300 transition-colors"
            >
              <ExternalLinkIcon />
            </a>
          )}
        </div>
      </div>
      <h3 className="text-base font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition-colors">
        {project.title}
      </h3>
      <p className="text-slate-500 text-sm leading-relaxed mb-5 flex-1">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-3">
        {project.tags.map((tag) => (
          <span key={tag} className="font-mono text-xs text-slate-500">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Projects() {
  const topRow = projects.filter((p) => p.span !== undefined);
  const bottomRow = projects.filter((p) => p.span === undefined);

  return (
    <Section id="projects">
      <FadeIn>
        <p className="font-mono text-cyan-400 text-xs tracking-[0.25em] uppercase mb-4">
          02. Projects
        </p>
        <h2 className="text-3xl md:text-4xl font-bold text-slate-100 mb-12">
          Things I&apos;ve built
        </h2>
      </FadeIn>

      <div className="flex flex-col gap-5">
        {/* Top row — 3-col grid with span support */}
        {topRow.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {topRow.map((project, i) => (
              <FadeIn
                key={project.title}
                delay={i * 0.1}
                className={
                  project.span === 2
                    ? "sm:col-span-2 lg:col-span-2"
                    : ""
                }
              >
                <ProjectCard project={project} className="h-full" />
              </FadeIn>
            ))}
          </div>
        )}

        {/* Bottom row — equal 3-col grid */}
        {bottomRow.length > 0 && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {bottomRow.map((project, i) => (
              <FadeIn key={project.title} delay={i * 0.1}>
                <ProjectCard project={project} />
              </FadeIn>
            ))}
          </div>
        )}
      </div>
    </Section>
  );
}
