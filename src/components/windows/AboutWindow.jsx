import { useState } from "react";
import { profile, socials } from "../../data/site";
import { stats } from "../../data/home";
import { useWindowManager } from "../../os/WindowManagerContext";
import Icon from "../Icon";

export default function AboutWindow() {
  const { openWindow } = useWindowManager();
  const [tab, setTab] = useState("overview");

  return (
    <div className="win-split">
      <aside className="win-sidebar">
        <div className="win-sidebar__group">
          <p className="win-sidebar__heading">Favorites</p>
          <button
            type="button"
            className={`win-sidebar__item${tab === "overview" ? " is-active" : ""}`}
            onClick={() => setTab("overview")}
          >
            Overview
          </button>
          <button
            type="button"
            className={`win-sidebar__item${tab === "story" ? " is-active" : ""}`}
            onClick={() => setTab("story")}
          >
            My Story
          </button>
        </div>

        <div className="win-sidebar__group">
          <p className="win-sidebar__heading">Quick Open</p>
          <button type="button" className="win-sidebar__item" onClick={() => openWindow("projects")}>
            Projects
          </button>
          <button type="button" className="win-sidebar__item" onClick={() => openWindow("skills")}>
            Skills &amp; Experience
          </button>
          <button type="button" className="win-sidebar__item" onClick={() => openWindow("edits")}>
            Video Edits
          </button>
          <button type="button" className="win-sidebar__item" onClick={() => openWindow("resume")}>
            Resume.pdf
          </button>
          <button type="button" className="win-sidebar__item" onClick={() => openWindow("contact")}>
            Mail (Contact)
          </button>
          <button type="button" className="win-sidebar__item" onClick={() => openWindow("terminal")}>
            Terminal
          </button>
        </div>
      </aside>

      <div className="win-main">
        {tab === "overview" ? (
          <div className="about-mac">
            <div className="about-mac__hero">
              <img
                src={profile.avatar}
                alt={profile.name}
                className="about-mac__avatar"
                width="88"
                height="88"
              />
              <div className="about-mac__intro">
                <span className="mac-pill">
                  <span className="mac-pill__dot" /> Available for work
                </span>
                <h1>
                  Hi, I&apos;m <span className="grad">Ayan Mahboob</span>
                </h1>
                <p className="about-mac__subtitle">
                  Software engineer building scalable web applications with React, Node.js, Python
                  and cloud technologies.
                </p>
                <div className="about-mac__actions">
                  <button
                    type="button"
                    className="mac-btn mac-btn--primary"
                    onClick={() => openWindow("projects")}
                  >
                    See my work
                    <Icon name="arrow-right" />
                  </button>
                  <button
                    type="button"
                    className="mac-btn mac-btn--ghost"
                    onClick={() => openWindow("resume")}
                  >
                    View Resume
                  </button>
                  <button
                    type="button"
                    className="mac-btn mac-btn--ghost"
                    onClick={() => openWindow("contact")}
                  >
                    Say hi
                  </button>
                </div>
              </div>
            </div>

            <div className="mac-stats">
              {stats.map((stat) => (
                <div className="mac-stat" key={stat.label}>
                  <strong>{stat.value}</strong>
                  <span>{stat.label}</span>
                </div>
              ))}
            </div>

            <div className="mac-info-grid">
              <div className="mac-info-card">
                <span>Name</span>
                <strong>{profile.name}</strong>
              </div>
              <div className="mac-info-card">
                <span>Birthday</span>
                <strong>Oct 23, 2004</strong>
              </div>
              <div className="mac-info-card">
                <span>Education</span>
                <strong>B.E. Computer Engineering, SPPU</strong>
              </div>
              <div className="mac-info-card">
                <span>Email</span>
                <a href={`mailto:${profile.email}`}>{profile.email}</a>
              </div>
            </div>

            <div className="about-mac__socials">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener"
                  className="mac-social-pill"
                >
                  <Icon name={s.icon} />
                  <span>{s.label}</span>
                </a>
              ))}
            </div>
          </div>
        ) : (
          <div className="about-story">
            <h2>
              My <span className="grad">Story</span>
            </h2>
            <p>
              I&apos;m a software engineer from India, finishing a B.E. in Computer Engineering in
              2026. I enjoy building things that look great and work even better — whether
              it&apos;s a backend service, a web app, or a video edit.
            </p>
            <p>
              I work across the stack: React and Node.js on the front, Python and cloud tooling when
              a problem calls for it. Clean code and considered design matter equally to me, and I
              make sure everything looks just right before I share it.
            </p>
            <p>
              Lately I&apos;ve been exploring applied machine learning — Wi-Fi sensing, pose
              estimation and federated learning — and writing papers about what I find.
            </p>
            <p>
              So, if you need something built or designed, I&apos;m here to help. Let&apos;s bring
              your ideas to life, together!
            </p>
            <div className="about-story__cta">
              <button
                type="button"
                className="mac-btn mac-btn--primary"
                onClick={() => openWindow("contact")}
              >
                Start a project
                <Icon name="arrow-right" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
