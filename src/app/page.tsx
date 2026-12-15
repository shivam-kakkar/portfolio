import {
  ArrowUpRight,
  ArrowUp,
  Download,
  Mail,
  Terminal,
  MapPin,
  ScanFace,
  Map,
  HeartPulse,
  GraduationCap,
} from "lucide-react";
import { Header } from "./header";
import { StackArt } from "./stack-art";
import { email, experience, projects, resume, skills } from "./profile";

const icons: Record<string, typeof Map> = {
  Evality: ScanFace,
  Spontaa: Map,
  KnowThyWithin: HeartPulse,
  Lifedemy: GraduationCap,
};

export default function Home() {
  return (
    <>
      <Header />
      <main className="wrap">
        <section id="overview">
          <div className="intro">
            <p className="eyebrow flex items-center gap-3">
              <Terminal size={23} strokeWidth={2.6} />
              Full-Stack Software Engineer
            </p>
            <h1>
              Shivam Kakkar<span>.</span>
            </h1>
            <p className="summary">
              I’m a software engineer based in New Delhi with 5+ years of
              experience building web and mobile apps with React, Node.js and
              AWS.
            </p>
            <div className="flex gap-3">
              <a
                className="action primary"
                href={resume}
                target="_blank"
                rel="noopener"
              >
                View résumé <ArrowUpRight size={18} />
              </a>
              <a className="action" href={"mailto:" + email}>
                <Mail size={17} /> Get in touch
              </a>
            </div>
          </div>
          <StackArt />
        </section>
        <section id="experience">
          <h2>Experience</h2>
          {experience.map((job) => (
            <article key={job.company} className="job">
              <div className="when">
                <div>{job.period}</div>
                <p className="flex items-center gap-1.5">
                  <MapPin size={14} />
                  {job.location}
                </p>
              </div>
              <div className="work">
                <h3>{job.role}</h3>
                <strong>{job.company}</strong>
                <p>{job.summary}</p>
              </div>
            </article>
          ))}
        </section>
        <section id="projects">
          <h2>Selected projects</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => {
              const Icon = icons[project.name];
              return (
                <article key={project.name} className="project">
                  <Icon size={28} strokeWidth={1.7} />
                  <h3>
                    {project.url ? (
                      <a href={project.url} target="_blank" rel="noopener">
                        {project.name}
                        <ArrowUpRight size={19} />
                      </a>
                    ) : (
                      project.name
                    )}
                  </h3>
                  <strong>{project.category}</strong>
                  <p>{project.summary}</p>
                  <ul className="tags">
                    {project.tools.map((tool) => (
                      <li key={tool}>{tool}</li>
                    ))}
                  </ul>
                </article>
              );
            })}
          </div>
        </section>
        <section id="skills">
          <h2>Technical skills</h2>
          {skills.map(([category, ...tools]) => (
            <div className="skill" key={category}>
              <h3>{category}</h3>
              <ul className="tags">
                {tools.map((tool) => (
                  <li key={tool}>{tool}</li>
                ))}
              </ul>
            </div>
          ))}
        </section>
        <section id="education">
          <h2>Education</h2>
          <article className="job">
            <div className="when">2017 – 2021</div>
            <div className="work">
              <h3>B.Tech in Information Technology</h3>
              <strong>
                Maharaja Surajmal Institute of Technology, New Delhi
              </strong>
              <p>CGPA 8.5</p>
            </div>
          </article>
        </section>
        <section id="contact">
          <h2>Get in touch</h2>
          <a href={"mailto:" + email}>
            {email} <ArrowUpRight />
          </a>
          <p>I speak English, Hindi and Punjabi.</p>
        </section>
      </main>
      <footer className="wrap flex flex-wrap items-center justify-between gap-5">
        <a href={resume} download>
          <Download size={16} /> Download résumé
        </a>
        <a href="#overview">
          Back to top <ArrowUp size={16} />
        </a>
      </footer>
    </>
  );
}
