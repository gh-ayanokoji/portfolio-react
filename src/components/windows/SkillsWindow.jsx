import { useState } from "react";
import { experience, services, skillGroups } from "../../data/home";
import { useWindowManager } from "../../os/WindowManagerContext";
import Icon from "../Icon";

export default function SkillsWindow() {
  const { openWindow } = useWindowManager();
  const [tab, setTab] = useState("skills");
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <div className="win-skills">
      <div className="win-toolbar">
        <div className="win-segmented">
          <button
            type="button"
            className={tab === "skills" ? "is-active" : ""}
            onClick={() => setTab("skills")}
          >
            Skills &amp; Stack
          </button>
          <button
            type="button"
            className={tab === "experience" ? "is-active" : ""}
            onClick={() => setTab("experience")}
          >
            Experience
          </button>
          <button
            type="button"
            className={tab === "services" ? "is-active" : ""}
            onClick={() => setTab("services")}
          >
            Services
          </button>
        </div>
      </div>

      <div className="win-scroll">
        {tab === "skills" && (
          <div className="skills-mac">
            {selectedSkill && (
              <div className="skills-mac__banner">
                <span>
                  Selected skill: <strong>{selectedSkill}</strong>
                </span>
                <button
                  type="button"
                  className="mac-btn mac-btn--ghost"
                  onClick={() => openWindow("projects")}
                >
                  Browse Projects
                </button>
              </div>
            )}
            <div className="skills-mac__grid">
              {skillGroups.map((group) => (
                <div className="mac-panel" key={group.label}>
                  <p className="mac-panel__label">{group.label}</p>
                  <div className="mac-tags">
                    {group.items.map((item) => (
                      <button
                        type="button"
                        key={item}
                        className={`mac-tag mac-tag--btn${selectedSkill === item ? " is-active" : ""}`}
                        onClick={() => setSelectedSkill(selectedSkill === item ? null : item)}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === "experience" && (
          <div className="exp-mac">
            {experience.map((job) => (
              <article className="mac-panel exp-mac__item" key={job.id}>
                <div className="exp-mac__head">
                  <div>
                    <h3>{job.role}</h3>
                    <p className="exp-mac__org">{job.org}</p>
                  </div>
                  <div className="exp-mac__when">
                    <span>{job.when.date}</span>
                    <small>{job.when.place}</small>
                  </div>
                </div>
                <ul className="mac-bullets">
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="mac-tags">
                  {job.tags.map((tag) => (
                    <span className="mac-tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        )}

        {tab === "services" && (
          <div className="services-mac">
            {services.map((svc) => (
              <article className="mac-panel service-mac" key={svc.title}>
                <div className="service-mac__top">
                  <span className="service-mac__icon">
                    <Icon name={svc.icon} />
                  </span>
                  <span className="service-mac__index">{svc.index}</span>
                </div>
                <h3>{svc.title}</h3>
                <p>{svc.text}</p>
                <button
                  type="button"
                  className="mac-btn mac-btn--ghost"
                  onClick={() => openWindow("contact")}
                >
                  Inquire →
                </button>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
