import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Code2, Download, Github, Linkedin, Award } from "lucide-react";
import ProjectCard from "./components/ProjectCard";
import ProjectFilters from "./components/ProjectFilters";
import ResumeDownload from "./components/ResumeDownload";
import SiteHeader from "./components/SiteHeader";
import { certifications, leetcodeAchievement, name, profileLinks, resume, siteUrl, skills } from "./data/profile";
import { additionalProjects, projects } from "./data/projects";

function ProfileLinks() {
  return (
    <ul className="profile-links">
      <li><a href={profileLinks.github}><Github size={17} aria-hidden="true" /> GitHub</a></li>
      <li><a href={profileLinks.linkedin}><Linkedin size={17} aria-hidden="true" /> LinkedIn</a></li>
      <li><a href={profileLinks.leetcode}><Code2 size={17} aria-hidden="true" /> LeetCode</a></li>
    </ul>
  );
}

export default function Home() {
  return (
    <div id="top" className="portfolio">
      <SiteHeader home />
      <main id="main-content" tabIndex={-1}>
        <section className="hero wrap" aria-labelledby="hero-name">
          <div className="hero-copy">
            <p className="availability">Available for full-time opportunities</p>
            <h1 id="hero-name">Mukkamalla<br /><em>Karthik Reddy</em></h1>
            <p className="hero-role">AI &amp; Data Science Graduate</p>
            <p className="hero-summary">Building intelligent AI applications, reliable backend systems, and data-driven software solutions.</p>
            <div className="hero-actions">
              <a href="#projects" className="button button-primary">View Projects <ArrowDownRight size={17} aria-hidden="true" /></a>
              <a href={resume.href} download={resume.filename} className="button">Download Resume <Download size={16} aria-hidden="true" /></a>
            </div>
            <ProfileLinks />
            <dl className="hero-meta">
              <div><dt>CGPA</dt><dd>8.27</dd></div>
              <div><dt>B.Tech graduate</dt><dd>2026</dd></div>
              <div><dt>LeetCode problems solved</dt><dd>{leetcodeAchievement.headline}</dd></div>
            </dl>
          </div>
          <div className="hero-portrait">
            <div className="portrait-back" aria-hidden="true" />
            <div className="portrait-photo">
              <Image src="/karthik-reddy.jpeg" alt={name} fill priority sizes="(max-width: 680px) 67vw, (max-width: 1000px) 34vw, 370px" />
            </div>
          </div>
        </section>

        <div className="wrap featured-links" aria-label="Featured engineering projects">
          <Link href="/projects/agentguard-ai" prefetch={false}>
            <span><strong>AgentGuard AI</strong><small>60 benchmark tasks · 7 routing policies</small></span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
          <Link href="/projects/sentinelx" prefetch={false}>
            <span><strong>SentinelX</strong><small>41.42 requests/s in the async ingestion benchmark</small></span>
            <ArrowUpRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <section id="about" className="wrap section-band about">
          <span id="profile" className="anchor-alias" aria-hidden="true" />
          <h2>About</h2>
          <div>
            <p>I earned my B.Tech in Computer Science, specializing in AI &amp; Data Science, from Saveetha School of Engineering, Chennai, in 2026 with an 8.27 CGPA.</p>
            <p>My projects span backend software engineering, generative AI and agentic systems, distributed systems, and data analytics. I’ve worked on API design, software testing, and deployment across those projects.</p>
          </div>
        </section>

        <section id="skills" className="wrap section-band">
          <span id="capabilities" className="anchor-alias" aria-hidden="true" />
          <h2>Technical Skills</h2>
          <div className="ability-grid">
            {skills.map(({ title, items }) => (
              <article key={title} className="ability-card">
                <h3>{title}</h3>
                <ul className="pills">{items.map((item) => <li key={item}>{item}</li>)}</ul>
              </article>
            ))}
          </div>
        </section>

        <section id="experience" className="experience">
          <div className="wrap section-band experience-content">
            <h2>Experience</h2>
            <article>
              <p className="experience-date"><time dateTime="2026-07">July 2026</time> – <time dateTime="2026-10">October 2026</time></p>
              <h3>BLP Industry.AI</h3>
              <p className="experience-role">Intern, Backend Team Support</p>
              <ul>
                <li>Reviewed Django backend code and pull requests to understand service architecture and application workflows.</li>
                <li>Assisted the engineering team with issue investigation and backend debugging.</li>
                <li>Gained practical exposure to Git branching, code review, and collaborative software engineering practices.</li>
              </ul>
            </article>
          </div>
        </section>

        <section id="projects" className="wrap section-band">
          <span id="work" className="anchor-alias" aria-hidden="true" />
          <h2>Projects</h2>
          <ProjectFilters cards={projects.map((project) => ({
            slug: project.slug,
            categories: project.categories,
            content: <ProjectCard project={project} />,
          }))} />
          <details className="additional">
            <summary>Additional Projects</summary>
            <ul>
              {additionalProjects.map((project) => (
                <li key={project.repo}>
                  <a href={project.url}>{project.name} <ArrowUpRight size={14} aria-hidden="true" /></a>
                  <p>{project.description}</p>
                </li>
              ))}
            </ul>
          </details>
        </section>

        <section id="certifications" className="wrap section-band">
          <h2>Certifications</h2>
          <ul className="credential-list">
            {certifications.map(({ title, issuer, url }) => (
              <li key={title}>
                <Award size={24} aria-hidden="true" />
                <div><p>{issuer}</p><h3>{title}</h3></div>
                {url && <a href={url} className="button" aria-label={"View credential for " + title}>Credential <ArrowUpRight size={16} aria-hidden="true" /></a>}
              </li>
            ))}
          </ul>
          <p className="achievement"><a href={profileLinks.leetcode}>{leetcodeAchievement.verifiedCount} LeetCode problems solved</a></p>
        </section>

        <section id="resume" className="wrap section-band">
          <h2>Resume</h2>
          <ResumeDownload />
        </section>

        <section id="contact" className="contact">
          <div className="wrap contact-grid">
            <h2>Contact</h2>
            <div>
              <p>Available for full-time engineering and data analytics opportunities.</p>
              <a className="mail-link" href={"mailto:" + profileLinks.email}>{profileLinks.email} <ArrowUpRight size={18} aria-hidden="true" /></a>
              <ProfileLinks />
            </div>
          </div>
        </section>
      </main>
      <footer className="wrap footer">
        <span>© 2026 {name}</span>
        <a href={siteUrl + "/"}>Portfolio website <ArrowUpRight size={14} aria-hidden="true" /></a>
        <a href="#top">Back to top ↑</a>
      </footer>
    </div>
  );
}
