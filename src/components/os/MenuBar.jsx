import { useEffect, useRef, useState } from "react";
import { APPS } from "../../os/appsRegistry";
import { useWindowManager } from "../../os/WindowManagerContext";

function formatMacClock(date) {
  const weekday = date.toLocaleDateString("en-US", { weekday: "short" });
  const month = date.toLocaleDateString("en-US", { month: "short" });
  const day = date.getDate();
  const time = date.toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
  return `${weekday} ${month} ${day}  ${time}`;
}

export default function MenuBar() {
  const {
    activeWindowId,
    windows,
    openWindow,
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    minimizeAllWindows,
    resetWindows,
    theme,
    setTheme,
    setSpotlightOpen,
  } = useWindowManager();

  const [now, setNow] = useState(() => new Date());
  const [openMenu, setOpenMenu] = useState(null);
  const barRef = useRef(null);

  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    function handleClickOutside(e) {
      if (barRef.current && !barRef.current.contains(e.target)) {
        setOpenMenu(null);
      }
    }
    window.addEventListener("pointerdown", handleClickOutside);
    return () => window.removeEventListener("pointerdown", handleClickOutside);
  }, []);

  const activeApp = activeWindowId ? APPS[activeWindowId] : null;
  const activeWin = activeWindowId ? windows[activeWindowId] : null;

  function toggleMenu(key) {
    setOpenMenu((prev) => (prev === key ? null : key));
  }

  function runAction(fn) {
    fn();
    setOpenMenu(null);
  }

  return (
    <header className="menubar" ref={barRef} role="banner">
      <div className="menubar__left">
        {/* Apple Menu */}
        <div className="menubar__item-wrap">
          <button
            type="button"
            className={`menubar__btn menubar__apple${openMenu === "apple" ? " is-open" : ""}`}
            onClick={() => toggleMenu("apple")}
            aria-label="System menu"
          >
            <svg viewBox="0 0 17 20" width="13" height="15" fill="currentColor" aria-hidden="true">
              <path d="M13.9 10.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.8-3.5.8-.7 0-1.9-.8-3.1-.8-1.6 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.7 2.4 2.9 2.3 1.2 0 1.6-.7 3-.7s1.8.7 3 .7c1.3 0 2.1-1.1 2.8-2.2.9-1.3 1.3-2.6 1.3-2.7-.1 0-2.4-.9-2.4-3.7ZM11.5 3.6c.6-.8 1.1-1.9 1-3-.9 0-2.1.6-2.7 1.4-.6.7-1.1 1.8-1 2.9 1 .1 2.1-.5 2.7-1.3Z" />
            </svg>
          </button>

          {openMenu === "apple" && (
            <div className="menubar__dropdown" role="menu">
              <button type="button" onClick={() => runAction(() => openWindow("about"))}>
                About Ayan Mahboob
              </button>
              <button type="button" onClick={() => runAction(() => openWindow("settings"))}>
                System Settings…
              </button>
              <div className="menubar__divider" />
              <button type="button" onClick={() => runAction(() => openWindow("terminal"))}>
                Open Terminal
              </button>
              <button type="button" onClick={() => runAction(minimizeAllWindows)}>
                Minimize All Windows
              </button>
              <button type="button" onClick={() => runAction(resetWindows)}>
                Reset Desktop Layout
              </button>
            </div>
          )}
        </div>

        {/* Active App Name */}
        <span className="menubar__appname">{activeApp ? activeApp.appName : "About Me"}</span>

        {/* Go Menu */}
        <div className="menubar__item-wrap menubar__hide-mobile">
          <button
            type="button"
            className={`menubar__btn${openMenu === "go" ? " is-open" : ""}`}
            onClick={() => toggleMenu("go")}
          >
            Go
          </button>
          {openMenu === "go" && (
            <div className="menubar__dropdown" role="menu">
              <button type="button" onClick={() => runAction(() => openWindow("about"))}>
                About Me
              </button>
              <button type="button" onClick={() => runAction(() => openWindow("projects"))}>
                Projects
              </button>
              <button type="button" onClick={() => runAction(() => openWindow("skills"))}>
                Skills &amp; Experience
              </button>
              <button type="button" onClick={() => runAction(() => openWindow("edits"))}>
                Video Edits
              </button>
              <button type="button" onClick={() => runAction(() => openWindow("resume"))}>
                Resume.pdf
              </button>
              <button type="button" onClick={() => runAction(() => openWindow("contact"))}>
                Mail (Contact)
              </button>
              <button type="button" onClick={() => runAction(() => openWindow("terminal"))}>
                Terminal
              </button>
            </div>
          )}
        </div>

        {/* Window Menu */}
        <div className="menubar__item-wrap menubar__hide-mobile">
          <button
            type="button"
            className={`menubar__btn${openMenu === "window" ? " is-open" : ""}`}
            onClick={() => toggleMenu("window")}
          >
            Window
          </button>
          {openMenu === "window" && (
            <div className="menubar__dropdown" role="menu">
              <button
                type="button"
                disabled={!activeWin}
                onClick={() => activeWin && runAction(() => minimizeWindow(activeWin.id))}
              >
                Minimize
              </button>
              <button
                type="button"
                disabled={!activeWin}
                onClick={() => activeWin && runAction(() => toggleMaximizeWindow(activeWin.id))}
              >
                {activeWin?.isMaximized ? "Restore Size" : "Zoom"}
              </button>
              <button
                type="button"
                disabled={!activeWin}
                onClick={() => activeWin && runAction(() => closeWindow(activeWin.id))}
              >
                Close Window
              </button>
              <div className="menubar__divider" />
              <button type="button" onClick={() => runAction(minimizeAllWindows)}>
                Minimize All
              </button>
              <button type="button" onClick={() => runAction(resetWindows)}>
                Reset Layout
              </button>
            </div>
          )}
        </div>

        {/* View Menu */}
        <div className="menubar__item-wrap menubar__hide-mobile">
          <button
            type="button"
            className={`menubar__btn${openMenu === "view" ? " is-open" : ""}`}
            onClick={() => toggleMenu("view")}
          >
            View
          </button>
          {openMenu === "view" && (
            <div className="menubar__dropdown" role="menu">
              <button
                type="button"
                onClick={() => runAction(() => setTheme(theme === "dark" ? "light" : "dark"))}
              >
                Switch to {theme === "dark" ? "Light" : "Dark"} Mode
              </button>
              <button type="button" onClick={() => runAction(() => openWindow("settings"))}>
                Change Wallpaper…
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="menubar__right">
        <button
          type="button"
          className="menubar__icon-btn"
          onClick={() => setSpotlightOpen(true)}
          title="Spotlight Search (Ctrl+K / ⌘K)"
          aria-label="Spotlight Search"
        >
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.1">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
        </button>

        <button
          type="button"
          className="menubar__icon-btn"
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          title={`Switch to ${theme === "dark" ? "Light" : "Dark"} Mode`}
          aria-label="Toggle theme"
        >
          {theme === "dark" ? (
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" strokeLinecap="round" />
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
            </svg>
          )}
        </button>

        <span className="menubar__status-wifi" title="Connected" aria-hidden="true">
          <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M5 12.6a10 10 0 0 1 14 0M8.5 16.1a5 5 0 0 1 7 0M12 19.5h.01" strokeLinecap="round" />
          </svg>
        </span>

        <time className="menubar__clock">{formatMacClock(now)}</time>
      </div>
    </header>
  );
}
