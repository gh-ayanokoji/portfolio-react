import { useState } from "react";
import { DESKTOP_APPS } from "../../os/appsRegistry";
import { useWindowManager } from "../../os/WindowManagerContext";
import MacAppIcon from "./MacAppIcon";

export default function DesktopIcons() {
  const { openWindow } = useWindowManager();
  const [selectedId, setSelectedId] = useState(null);

  return (
    <nav
      className="desktop-icons"
      aria-label="Desktop shortcuts"
      onClick={(e) => {
        if (e.target === e.currentTarget) setSelectedId(null);
      }}
    >
      {DESKTOP_APPS.map((app) => (
        <button
          key={app.id}
          type="button"
          className={`desktop-icon${selectedId === app.id ? " is-selected" : ""}`}
          onClick={(e) => {
            e.stopPropagation();
            setSelectedId(app.id);
            if (window.matchMedia("(pointer: coarse)").matches) {
              openWindow(app.id);
            }
          }}
          onDoubleClick={() => openWindow(app.id)}
          title={`Open ${app.title}`}
        >
          <span className="desktop-icon__art">
            <MacAppIcon name={app.icon} size={48} />
          </span>
          <span className="desktop-icon__label">{app.appName === "Preview" ? "Resume.pdf" : app.appName}</span>
        </button>
      ))}
    </nav>
  );
}
