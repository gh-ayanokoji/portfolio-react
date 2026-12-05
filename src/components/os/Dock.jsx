import { useState } from "react";
import { DOCK_APPS } from "../../os/appsRegistry";
import { useWindowManager } from "../../os/WindowManagerContext";
import MacAppIcon from "./MacAppIcon";

export default function Dock() {
  const { windows, activeWindowId, openWindow, minimizeWindow, focusWindow, dockMagnify } =
    useWindowManager();
  const [hoveredIndex, setHoveredIndex] = useState(null);

  function handleDockClick(appId) {
    const win = windows[appId];
    if (!win?.isOpen) {
      openWindow(appId);
      return;
    }
    if (win.isMinimized) {
      focusWindow(appId);
      return;
    }
    if (activeWindowId === appId) {
      minimizeWindow(appId);
      return;
    }
    focusWindow(appId);
  }

  function getScale(index) {
    if (!dockMagnify || hoveredIndex === null) return 1;
    const dist = Math.abs(hoveredIndex - index);
    if (dist === 0) return 1.38;
    if (dist === 1) return 1.18;
    if (dist === 2) return 1.06;
    return 1;
  }

  return (
    <div className="dock-wrap">
      <nav
        className="dock"
        aria-label="Application Dock"
        onMouseLeave={() => setHoveredIndex(null)}
      >
        {DOCK_APPS.map((app, index) => {
          const win = windows[app.id];
          const isOpen = Boolean(win?.isOpen);
          const isActive = activeWindowId === app.id && !win?.isMinimized;
          const scale = getScale(index);
          const showDivider = app.id === "settings";

          return (
            <div key={app.id} className="dock__slot">
              {showDivider && <span className="dock__divider" aria-hidden="true" />}
              <button
                type="button"
                className={`dock__item${isActive ? " is-active" : ""}${isOpen ? " is-open" : ""}`}
                onMouseEnter={() => setHoveredIndex(index)}
                onClick={() => handleDockClick(app.id)}
                aria-label={app.title}
                style={{
                  transform: `translateY(${(1 - scale) * 14}px) scale(${scale})`,
                }}
              >
                <span className="dock__tooltip">{app.appName}</span>
                <MacAppIcon name={app.icon} size={46} />
                <span className="dock__dot" aria-hidden="true" />
              </button>
            </div>
          );
        })}
      </nav>
    </div>
  );
}
