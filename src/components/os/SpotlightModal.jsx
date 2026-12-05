import { useEffect, useMemo, useRef, useState } from "react";
import { APP_LIST } from "../../os/appsRegistry";
import { useWindowManager } from "../../os/WindowManagerContext";
import { allProjects } from "../../data/projects";
import { shortFormVideos, longFormVideos } from "../../data/videos";
import MacAppIcon from "./MacAppIcon";

export default function SpotlightModal() {
  const { spotlightOpen, setSpotlightOpen, openWindow } = useWindowManager();
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef(null);

  useEffect(() => {
    if (spotlightOpen) {
      setQuery("");
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [spotlightOpen]);

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = [];

    for (const app of APP_LIST) {
      list.push({
        key: `app-${app.id}`,
        title: app.appName,
        subtitle: app.title,
        kind: "Application",
        icon: app.icon,
        action: () => openWindow(app.id),
      });
    }

    for (const proj of allProjects) {
      list.push({
        key: `proj-${proj.id}`,
        title: proj.title,
        subtitle: proj.tag,
        kind: "Project",
        icon: "folder-code",
        action: () => openWindow("projects", { selectedId: proj.id }),
      });
    }

    for (const vid of [...shortFormVideos.slice(0, 6), ...longFormVideos]) {
      list.push({
        key: `vid-${vid.id}`,
        title: vid.title,
        subtitle: "Video Edit",
        kind: "Media",
        icon: "film",
        action: () => openWindow("edits", { videoId: vid.id }),
      });
    }

    if (!q) return list.slice(0, 8);
    return list
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.kind.toLowerCase().includes(q)
      )
      .slice(0, 10);
  }, [query, openWindow]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  if (!spotlightOpen) return null;

  function handleKeyDown(e) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setSelectedIndex((i) => Math.min(items.length - 1, i + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setSelectedIndex((i) => Math.max(0, i - 1));
    } else if (e.key === "Enter" && items[selectedIndex]) {
      e.preventDefault();
      items[selectedIndex].action();
      setSpotlightOpen(false);
    }
  }

  return (
    <div
      className="spotlight-backdrop"
      onPointerDown={(e) => {
        if (e.target === e.currentTarget) setSpotlightOpen(false);
      }}
    >
      <div className="spotlight" role="dialog" aria-label="Spotlight Search">
        <div className="spotlight__input-row">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" strokeLinecap="round" />
          </svg>
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Spotlight Search — apps, projects, edits…"
            aria-label="Search portfolio"
          />
          <kbd className="spotlight__kbd">ESC</kbd>
        </div>

        <ul className="spotlight__results">
          {items.length === 0 ? (
            <li className="spotlight__empty">No results for “{query}”</li>
          ) : (
            items.map((item, idx) => (
              <li key={item.key}>
                <button
                  type="button"
                  className={`spotlight__item${idx === selectedIndex ? " is-selected" : ""}`}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  onClick={() => {
                    item.action();
                    setSpotlightOpen(false);
                  }}
                >
                  <MacAppIcon name={item.icon} size={28} />
                  <div className="spotlight__item-text">
                    <strong>{item.title}</strong>
                    <span>{item.subtitle}</span>
                  </div>
                  <span className="spotlight__kind">{item.kind}</span>
                </button>
              </li>
            ))
          )}
        </ul>
      </div>
    </div>
  );
}
