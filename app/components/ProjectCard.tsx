import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Github } from "lucide-react";
import type { Project } from "../data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const href = "/projects/" + project.slug;
  const cover = project.screenshots[0];

  return (
    <article className="project-card">
      <Link href={href} className="project-preview" aria-label={"View " + project.name + " case study"} prefetch={false}>
        <Image
          src={"/projects/" + project.slug + "/" + cover.file}
          alt={cover.alt}
          fill
          sizes="(max-width: 680px) 92vw, (max-width: 1150px) 46vw, 540px"
        />
      </Link>
      <div className="project-card-body">
        <p className="project-card-subtitle">{project.categories.join(" · ")}</p>
        <h3><Link href={href} prefetch={false}>{project.name}</Link></h3>
        {project.subtitle && <p className="project-card-focus">{project.subtitle}</p>}
        <p className="project-card-desc">{project.description}</p>
        <dl className="project-metrics">
          {project.metrics.slice(0, project.slug === "agentguard-ai" ? 4 : 2).map(({ value, label }) => (
            <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <ul className="pills" aria-label="Technology stack">
          {project.stack.slice(0, 5).map((tech) => <li key={tech}>{tech}</li>)}
        </ul>
        <div className="project-card-actions">
          <Link href={href} className="button button-primary" aria-label={project.name + " case study"} prefetch={false}>
            Case study <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
          {!project.repositoryUnavailable && (
            <a href={project.repository} className="button" aria-label={project.name + " GitHub repository"}>
              <Github size={16} aria-hidden="true" /> GitHub
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
