import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Github } from "lucide-react";
import SiteHeader from "../../components/SiteHeader";
import { projects } from "../../data/projects";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) notFound();

  const url = "/projects/" + project.slug;

  const cover = project.screenshots[0];
  const image = { url: url + "/" + cover.file, alt: cover.alt };

  return {
    title: project.name,
    description: project.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      url,
      title: project.name,
      description: project.description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: project.name, description: project.description, images: [image] },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  const project = projects[index];
  if (!project) notFound();
  const next = projects[index + 1];

  return (
    <div className="case-study-page">
      <SiteHeader />
      <main id="main-content" tabIndex={-1} className="wrap case-study">
        <div className="case-study-hero">
          <Link href="/#projects" className="back-link"><ArrowLeft size={17} aria-hidden="true" /> All projects</Link>
          <p className="project-card-subtitle">{project.categories.join(" · ")}</p>
          <h1>{project.name}</h1>
          {project.subtitle && <p className="case-study-subtitle">{project.subtitle}</p>}
          <p className="case-study-lead">{project.description}</p>
          <div className="case-study-actions">
            {!project.repositoryUnavailable && (
              <a href={project.repository} className="button button-primary"><Github size={17} aria-hidden="true" /> GitHub repository</a>
            )}
            {project.demo && <a href={project.demo} className="button">Live demo <ArrowUpRight size={16} aria-hidden="true" /></a>}
            {project.release && <a href={project.release.url} className="button">{project.release.label} <ArrowUpRight size={16} aria-hidden="true" /></a>}
          </div>
          {project.repositoryUnavailable && <p className="project-access">GitHub public access is unavailable. The evidence below is from the v1.0.0 Git tag.</p>}
          <dl className="case-study-metrics project-metrics">
            {project.metrics.map(({ value, label }) => (
              <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
            ))}
          </dl>
          <ul className="pills" aria-label="Technology stack">
            {project.stack.map((tech) => <li key={tech}>{tech}</li>)}
          </ul>
        </div>

        <section className="case-study-section" aria-labelledby="screenshots">
          <h2 id="screenshots">Application Screenshots</h2>
          <div className="screenshot-showcase-grid">
            {project.screenshots.map((shot, shotIndex) => {
              const src = "/projects/" + project.slug + "/" + shot.file;
              return (
                <figure key={shot.file} className="screenshot-card">
                  <a href={src} className="screenshot-img-container" aria-label={"Open full screenshot. " + shot.alt}>
                    <Image src={src} alt={shot.alt} fill priority={shotIndex === 0} sizes="(max-width: 680px) 92vw, (max-width: 1150px) 46vw, 540px" />
                  </a>
                  <figcaption>{shot.caption}</figcaption>
                </figure>
              );
            })}
          </div>
        </section>

        <div className="case-study-content">
          {project.sections.map(({ heading, paragraphs, flow }) => (
            <section className="case-study-section" key={heading}>
              <h2>{heading}</h2>
              {paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              {flow && (
                <ol className="architecture-flow" aria-label="System flow">
                  {flow.map((step) => <li key={step}>{step}</li>)}
                </ol>
              )}
            </section>
          ))}
          {project.evidence && (
            <section className="case-study-section">
              <h2>Repository Evidence</h2>
              <ul className="evidence-links">
                {project.evidence.map(({ label, url }) => (
                  <li key={url}><a href={url} className="button">{label} <ArrowUpRight size={16} aria-hidden="true" /></a></li>
                ))}
              </ul>
            </section>
          )}
        </div>
        <nav aria-label="Case study navigation" className="case-study-footer">
          <Link href="/#projects" className="back-link"><ArrowLeft size={17} aria-hidden="true" /> All projects</Link>
          {next && <Link href={"/projects/" + next.slug} className="back-link">Next project: {next.name} <ArrowUpRight size={16} aria-hidden="true" /></Link>}
        </nav>
      </main>
    </div>
  );
}
