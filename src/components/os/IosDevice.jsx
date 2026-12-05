import { useEffect, useState } from "react";
import { APP_LIST, APPS, WALLPAPERS } from "../../os/appsRegistry";
import { useWindowManager } from "../../os/WindowManagerContext";
import { profile } from "../../data/site";
import { stats } from "../../data/home";
import MacAppIcon from "./MacAppIcon";
import AboutWindow from "../windows/AboutWindow";
import ProjectsWindow from "../windows/ProjectsWindow";
import SkillsWindow from "../windows/SkillsWindow";
import VideoEditsWindow from "../windows/VideoEditsWindow";
import ResumeWindow from "../windows/ResumeWindow";
import ContactWindow from "../windows/ContactWindow";
import TerminalWindow from "../windows/TerminalWindow";
import SettingsWindow from "../windows/SettingsWindow";

const IOS_DOCK_IDS = ["about", "projects", "edits", "contact"];

const APP_COMPONENTS = {
  about: AboutWindow,
  projects: ProjectsWindow,
  skills: SkillsWindow,
  edits: VideoEditsWindow,
  resume: ResumeWindow,
  contact: ContactWindow,
  terminal: TerminalWindow,
  settings: SettingsWindow,
};

function formatIosTime(date) {
  return date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: false,
  });
}

export default function IosDevice({ startOnHome = true }) {
  const { wallpaper, activeWindowId, openWindow, minimizeAllWindows } = useWindowManager();
  const [now, setNow] = useState(() => new Date());
  const [homeMode, setHomeMode] = useState(startOnHome);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  // When an app is triggered programmatically (e.g. from About or Terminal), show it full-screen
  useEffect(() => {
    if (activeWindowId && (!startOnHome || !homeMode)) {
      setHomeMode(false);
    }
  }, [activeWindowId, startOnHome, homeMode]);

  const activeWp = WALLPAPERS.find((w) => w.id === wallpaper) ?? WALLPAPERS[0];
  const currentApp = !homeMode && activeWindowId ? APPS[activeWindowId] : null;
  const ActiveComponent = currentApp ? APP_COMPONENTS[currentApp.id] : null;

  function launchApp(id) {
    openWindow(id);
    setHomeMode(false);
  }

  function goHome() {
    setHomeMode(true);
    minimizeAllWindows();
  }

  return (
    <div className="ios-shell" style={{ background: activeWp.preview }}>
      {/* iOS Status Bar with Dynamic Island */}
      <header className="ios-statusbar">
        <time className="ios-statusbar__time">{formatIosTime(now)}</time>
        <div className="ios-dynamic-island" aria-hidden="true">
          <span className="ios-dynamic-island__cam" />
        </div>
        <div className="ios-statusbar__icons" aria-hidden="true">
          <svg viewBox="0 0 20 14" width="16" height="11" fill="currentColor">
            <rect x="1" y="9" width="3" height="4" rx="1" />
            <rect x="6" y="6" width="3" height="7" rx="1" />
            <rect x="11" y="3" width="3" height="10" rx="1" />
            <rect x="16" y="0" width="3" height="13" rx="1" />
          </svg>
          <svg viewBox="0 0 24 14" width="22" height="12" fill="none" stroke="currentColor" strokeWidth="1.8">
            <rect x="1" y="2" width="19" height="10" rx="3" />
            <rect x="3" y="4" width="14" height="6" rx="1.2" fill="currentColor" stroke="none" />
            <path d="M22 5v4" strokeLinecap="round" />
          </svg>
        </div>
      </header>

      {currentApp && ActiveComponent ? (
        <div className="ios-app-view">
          <div className="ios-app-header">
            <button type="button" className="ios-back-btn" onClick={goHome}>
              ‹ Home
            </button>
            <h1 className="ios-app-header__title">{currentApp.appName}</h1>
            <span className="ios-app-header__spacer" />
          </div>

          <div className="ios-app-content">
            <ActiveComponent />
          </div>
        </div>
      ) : (
        <main className="ios-home">
          {/* iOS Profile Widget */}
          <button type="button" className="ios-widget" onClick={() => launchApp("about")}>
            <div className="ios-widget__top">
              <img src={profile.avatar} alt={profile.name} className="ios-widget__avatar" />
              <div className="ios-widget__meta">
                <span className="ios-widget__badge">
                  <span className="mac-pill__dot" /> Available for work
                </span>
                <strong>{profile.name}</strong>
                <small>{profile.role}</small>
              </div>
            </div>
            <div className="ios-widget__stats">
              {stats.slice(0, 3).map((s) => (
                <div key={s.label}>
                  <strong>{s.value}</strong>
                  <span>{s.label.split("·")[0].trim()}</span>
                </div>
              ))}
            </div>
          </button>

          {/* iOS App Grid */}
          <div className="ios-grid">
            {APP_LIST.map((app) => (
              <button
                key={app.id}
                type="button"
                className="ios-app-icon"
                onClick={() => launchApp(app.id)}
              >
                <span className="ios-app-icon__art">
                  <MacAppIcon name={app.icon} size={58} />
                </span>
                <span className="ios-app-icon__label">{app.appName}</span>
              </button>
            ))}
          </div>

          {/* iOS Bottom Dock */}
          <nav className="ios-dock" aria-label="iPhone Dock">
            {IOS_DOCK_IDS.map((id) => {
              const app = APPS[id];
              return (
                <button
                  key={id}
                  type="button"
                  className="ios-dock__item"
                  onClick={() => launchApp(id)}
                  aria-label={app.appName}
                >
                  <MacAppIcon name={app.icon} size={54} />
                </button>
              );
            })}
          </nav>
        </main>
      )}

      {/* iOS Home Indicator */}
      <div className="ios-home-indicator-wrap">
        <button
          type="button"
          className="ios-home-indicator"
          onClick={goHome}
          aria-label="Return to Home Screen"
          title="Home"
        />
      </div>
    </div>
  );
}
