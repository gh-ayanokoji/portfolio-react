import { useRef, useState } from "react";
import { profile, resume } from "../../data/site";
import Icon from "../Icon";

const SECTIONS = [
  { id: "res-summary", label: "Summary" },
  { id: "res-experience", label: "Experience" },
  { id: "res-education", label: "Education" },
  { id: "res-skills", label: "Skills" },
  { id: "res-projects", label: "Projects" },
  { id: "res-papers", label: "Research Papers" },
  { id: "res-certs", label: "Certifications" },
  { id: "res-achievements", label: "Achievements" },
];

export default function ResumeWindow() {
  const [zoom, setZoom] = useState(100);
  const sheetRef = useRef(null);

  function jumpTo(id) {
    const el = sheetRef.current?.querySelector(`#${id}`);
    el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="win-resume">
      <div className="win-toolbar">
        <div className="win-toolbar__pills">
          <button
            type="button"
            className="mac-btn mac-btn--ghost"
            onClick={() => setZoom((z) => Math.max(80, z - 10))}
            title="Zoom out"
          >
            −
          </button>
          <span className="resume-zoom-label">{zoom}%</span>
          <button
            type="button"
            className="mac-btn mac-btn--ghost"
            onClick={() => setZoom((z) => Math.min(125, z + 10))}
            title="Zoom in"
          >
            +
          </button>
        </div>

        <div className="win-toolbar__pills">
          <a
            className="mac-btn mac-btn--primary"
            href={profile.resumeFile}
            download={profile.resumeDownloadName}
          >
            Download PDF
            <Icon name="download" />
          </a>
        </div>
      </div>

      <div className="win-split win-split--resume">
        <aside className="win-sidebar">
          <div className="win-sidebar__group">
            <p className="win-sidebar__heading">Table of Contents</p>
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                type="button"
                className="win-sidebar__item"
                onClick={() => jumpTo(sec.id)}
              >
                {sec.label}
              </button>
            ))}
          </div>
        </aside>

        <div className="win-scroll resume-canvas" ref={sheetRef}>
          <article
            className="resume-sheet"
            style={{ transform: `scale(${zoom / 100})`, transformOrigin: "top center" }}
          >
            <header className="resume-sheet__header">
              <div>
                <h2>{profile.name}</h2>
                <p>{profile.role}</p>
              </div>
              <ul>
                {resume.headerContacts.map((c) => (
                  <li key={c.label}>
                    <a href={c.href} target={c.external ? "_blank" : undefined} rel="noopener">
                      {c.label}
                    </a>
                  </li>
                ))}
              </ul>
            </header>

            <section id="res-summary" className="resume-sheet__sec">
              <h3>Summary</h3>
              <p>{resume.summary}</p>
            </section>

            <section id="res-experience" className="resume-sheet__sec">
              <h3>Experience</h3>
              {resume.experience.map((job) => (
                <div className="resume-sheet__entry" key={job.role}>
                  <div className="resume-sheet__row">
                    <strong>{job.role}</strong>
                    <span>{job.meta}</span>
                  </div>
                  <p className="resume-sheet__org">{job.org}</p>
                  <ul>
                    {job.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section id="res-education" className="resume-sheet__sec">
              <h3>Education</h3>
              {resume.education.map((edu) => (
                <div className="resume-sheet__entry" key={edu.title}>
                  <div className="resume-sheet__row">
                    <strong>{edu.title}</strong>
                    <span>{edu.meta}</span>
                  </div>
                  <p className="resume-sheet__org">
                    {edu.org} · {edu.detail}
                  </p>
                </div>
              ))}
            </section>

            <section id="res-skills" className="resume-sheet__sec">
              <h3>Skills</h3>
              <dl className="resume-sheet__dl">
                {resume.skills.map((sk) => (
                  <div key={sk.label}>
                    <dt>{sk.label}</dt>
                    <dd>{sk.value}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section id="res-projects" className="resume-sheet__sec">
              <h3>Projects</h3>
              {resume.projects.map((proj) => (
                <div className="resume-sheet__entry" key={proj.title}>
                  <div className="resume-sheet__row">
                    <strong>{proj.title}</strong>
                    <span>{proj.meta}</span>
                  </div>
                  <p className="resume-sheet__stack">{proj.stack}</p>
                  <ul>
                    {proj.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>

            <section id="res-papers" className="resume-sheet__sec">
              <h3>Research Papers</h3>
              {resume.papers.map((paper) => (
                <div className="resume-sheet__entry" key={paper.title}>
                  <div className="resume-sheet__row">
                    <strong>{paper.title}</strong>
                    <span>{paper.meta}</span>
                  </div>
                  {paper.stack && <p className="resume-sheet__stack">{paper.stack}</p>}
                </div>
              ))}
            </section>

            <section id="res-certs" className="resume-sheet__sec">
              <h3>Certifications</h3>
              <ul className="resume-sheet__bullets">
                {resume.certifications.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section id="res-achievements" className="resume-sheet__sec">
              <h3>Achievements</h3>
              <ul className="resume-sheet__bullets">
                {resume.achievements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          </article>
        </div>
      </div>
    </div>
  );
}
