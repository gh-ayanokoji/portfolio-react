import { useEffect, useMemo, useState } from "react";
import { allProjects } from "../../data/projects";
import { profile, resume } from "../../data/site";
import { useWindowManager } from "../../os/WindowManagerContext";
import Icon from "../Icon";

const RESUME_DETAIL_MAP = {
  "indoor-positioning": resume.projects[0],
  recruitflow: resume.projects[1],
  skribblay: resume.projects[2],
  "resume-builder": resume.projects[3],
};

export default function ProjectsWindow() {
  const { windows, openWindow } = useWindowManager();
  const payloadId = windows.projects?.payload?.selectedId;

  const [filter, setFilter] = useState("All");
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState(payloadId || null);

  useEffect(() => {
    if (payloadId) {
      setSelectedId(payloadId);
    }
  }, [payloadId]);

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(allProjects.map((p) => p.tag)))],
    []
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allProjects.filter((p) => {
      const matchesCat = filter === "All" || p.tag === filter;
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.text.toLowerCase().includes(q) ||
        p.tag.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [filter, search]);

  const selectedProject = allProjects.find((p) => p.id === selectedId) || null;
  const detail = selectedProject ? RESUME_DETAIL_MAP[selectedProject.id] : null;

  return (
    <div className="win-projects">
      <div className="win-toolbar">
        <div className="win-toolbar__pills">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`mac-chip${filter === cat ? " is-active" : ""}`}
              onClick={() => {
                setFilter(cat);
                setSelectedId(null);
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="win-toolbar__right">
          <input
            type="search"
            className="win-toolbar__search"
            placeholder="Search projects…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search projects"
          />
          <a
            href={profile.github}
            target="_blank"
            rel="noopener"
            className="mac-btn mac-btn--ghost"
            title="Open GitHub Profile"
          >
            <Icon name="github" />
            GitHub
          </a>
        </div>
      </div>

      {selectedProject ? (
        <div className="project-detail">
          <button
            type="button"
            className="mac-btn mac-btn--ghost project-detail__back"
            onClick={() => setSelectedId(null)}
          >
            <Icon name="arrow-left" />
            All Projects
          </button>

          <div className="project-detail__hero">
            <img
              src={selectedProject.image}
              alt={selectedProject.alt}
              className="project-detail__img"
            />
            <div className="project-detail__meta">
              <span className="mac-tag">{selectedProject.tag}</span>
              <h2>{selectedProject.title}</h2>
              <p>{selectedProject.text}</p>
              <div className="project-detail__actions">
                {selectedProject.cta.external ? (
                  <a
                    href={selectedProject.cta.href}
                    target="_blank"
                    rel="noopener"
                    className="mac-btn mac-btn--primary"
                  >
                    <Icon name="github" />
                    {selectedProject.cta.label}
                    <Icon name="external" />
                  </a>
                ) : (
                  <>
                    <button
                      type="button"
                      className="mac-btn mac-btn--primary"
                      onClick={() => openWindow("resume")}
                    >
                      {selectedProject.cta.label}
                      <Icon name="arrow-right" />
                    </button>
                    <a
                      href={selectedProject.titleHref || profile.github}
                      target="_blank"
                      rel="noopener"
                      className="mac-btn mac-btn--ghost"
                    >
                      <Icon name="github" />
                      {selectedProject.titleHref ? "View on GitHub" : "GitHub Profile"}
                      <Icon name="external" />
                    </a>
                  </>
                )}
              </div>
            </div>
          </div>

          {detail && (
            <div className="project-detail__deep">
              <h3>Architecture &amp; Highlights</h3>
              <div className="mac-tags">
                {detail.stack.split(",").map((tech) => (
                  <span className="mac-tag" key={tech.trim()}>
                    {tech.trim()}
                  </span>
                ))}
              </div>
              <ul className="mac-bullets">
                {detail.points.map((pt) => (
                  <li key={pt}>{pt}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ) : (
        <div className="projects-mac-grid">
          {filtered.length === 0 ? (
            <p className="win-empty">No projects match “{search}”.</p>
          ) : (
            filtered.map((project) => (
              <article
                key={project.id}
                className="project-mac-card"
                onClick={() => setSelectedId(project.id)}
              >
                <div className="project-mac-card__media">
                  <span className="project-mac-card__tag">{project.tag}</span>
                  <img src={project.image} alt={project.alt} loading="lazy" />
                </div>
                <div className="project-mac-card__body">
                  <h3>{project.title}</h3>
                  <p>{project.text}</p>
                  <div className="project-mac-card__foot">
                    <span className="project-mac-card__inspect">Inspect details →</span>
                    {project.titleHref ? (
                      <a
                        href={project.titleHref}
                        target="_blank"
                        rel="noopener"
                        className="project-mac-card__repo"
                        onClick={(e) => e.stopPropagation()}
                        title="View Repository on GitHub"
                      >
                        <Icon name="github" />
                        <span>Repo</span>
                        <Icon name="external" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        className="project-mac-card__repo"
                        onClick={(e) => {
                          e.stopPropagation();
                          openWindow("resume");
                        }}
                      >
                        <span>Write-up →</span>
                      </button>
                    )}
                  </div>
                </div>
              </article>
            ))
          )}
        </div>
      )}
    </div>
  );
}
