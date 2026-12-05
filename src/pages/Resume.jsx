import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import Reveal from "../components/Reveal";
import Icon from "../components/Icon";
import usePageMeta from "../hooks/usePageMeta";
import { profile, resume } from "../data/site";

function DownloadButton({ small = false }) {
  return (
    <a
      className={`btn btn--primary${small ? " btn--small" : ""}`}
      href={profile.resumeFile}
      download={profile.resumeDownloadName}
    >
      Download PDF
      <Icon name="download" />
    </a>
  );
}

export default function Resume() {
  usePageMeta(
    "Resume — Ayan Mahboob",
    "Resume of Ayan Mahboob, software engineer — experience, education, skills, projects and research."
  );

  return (
    <>
      <PageHero
        backTo="/"
        index="01"
        eyebrow="Resume"
        title={
          <>
            Ayan Mahboob<span className="grad">.</span>
          </>
        }
        lede="Software engineer focused on scalable web applications, clean code and system design — currently finishing a B.E. in Computer Engineering."
        actionsClassName="resume__actions"
        actions={
          <>
            <DownloadButton />
            <Link className="btn btn--ghost" to="/#contact">
              Get in touch
            </Link>
          </>
        }
      />

      <section className="section section--flush">
        <div className="container">
          <Reveal as="article" className="resume">
            <header className="resume__header">
              <div>
                <h2 className="resume__name">{profile.name}</h2>
                <p className="resume__role">{profile.role}</p>
              </div>
              <ul className="resume__contact">
                {resume.headerContacts.map((contact) => (
                  <li key={contact.label}>
                    {contact.external ? (
                      <a href={contact.href} target="_blank" rel="noopener">
                        {contact.label}
                      </a>
                    ) : (
                      <a href={contact.href}>{contact.label}</a>
                    )}
                  </li>
                ))}
              </ul>
            </header>

            <section className="resume__section">
              <h3 className="resume__section-title">Summary</h3>
              <p>{resume.summary}</p>
            </section>

            <section className="resume__section">
              <h3 className="resume__section-title">Experience</h3>
              {resume.experience.map((job) => (
                <div className="resume__entry" key={job.role}>
                  <div className="resume__entry-head">
                    <h4>{job.role}</h4>
                    <span className="resume__meta">{job.meta}</span>
                  </div>
                  <p className="resume__org">{job.org}</p>
                  <ul className="resume__list">
                    {job.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className="resume__section">
              <h3 className="resume__section-title">Education</h3>
              {resume.education.map((entry) => (
                <div className="resume__entry" key={entry.title}>
                  <div className="resume__entry-head">
                    <h4>{entry.title}</h4>
                    <span className="resume__meta">{entry.meta}</span>
                  </div>
                  <p className="resume__org">{entry.org}</p>
                  <p className="resume__stack">{entry.detail}</p>
                </div>
              ))}
            </section>

            <section className="resume__section">
              <h3 className="resume__section-title">Skills</h3>
              <dl className="resume__skills">
                {resume.skills.map((skill) => (
                  <div key={skill.label}>
                    <dt>{skill.label}</dt>
                    <dd>{skill.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="resume__section">
              <h3 className="resume__section-title">Projects</h3>
              {resume.projects.map((project) => (
                <div className="resume__entry" key={project.title}>
                  <div className="resume__entry-head">
                    <h4>{project.title}</h4>
                    <span className="resume__meta">{project.meta}</span>
                  </div>
                  <p className="resume__stack">{project.stack}</p>
                  <ul className="resume__list">
                    {project.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section className="resume__section">
              <h3 className="resume__section-title">Research Papers</h3>
              {resume.papers.map((paper) => (
                <div className="resume__entry" key={paper.title}>
                  <div className="resume__entry-head">
                    <h4>{paper.title}</h4>
                    <span className="resume__meta">{paper.meta}</span>
                  </div>
                  {paper.stack ? <p className="resume__stack">{paper.stack}</p> : null}
                </div>
              ))}
            </section>

            <section className="resume__section">
              <h3 className="resume__section-title">Certifications</h3>
              <ul className="resume__list">
                {resume.certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="resume__section">
              <h3 className="resume__section-title">Achievements</h3>
              <ul className="resume__list">
                {resume.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <footer className="resume__footer">
              <p>Want a copy for your records?</p>
              <DownloadButton small />
            </footer>
          </Reveal>
        </div>
      </section>
    </>
  );
}
