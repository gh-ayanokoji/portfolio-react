import { WALLPAPERS } from "../../os/appsRegistry";
import { useWindowManager } from "../../os/WindowManagerContext";

export default function SettingsWindow() {
  const {
    wallpaper,
    setWallpaper,
    theme,
    setTheme,
    dockMagnify,
    setDockMagnify,
    resetWindows,
  } = useWindowManager();

  return (
    <div className="win-scroll settings-mac">
      <section className="mac-panel settings-mac__section">
        <h3>Appearance</h3>
        <div className="settings-mac__row">
          <div>
            <strong>Theme Mode</strong>
            <p>Switch between macOS Dark and Light window surfaces.</p>
          </div>
          <div className="win-segmented">
            <button
              type="button"
              className={theme === "dark" ? "is-active" : ""}
              onClick={() => setTheme("dark")}
            >
              Dark
            </button>
            <button
              type="button"
              className={theme === "light" ? "is-active" : ""}
              onClick={() => setTheme("light")}
            >
              Light
            </button>
          </div>
        </div>
      </section>

      <section className="mac-panel settings-mac__section">
        <h3>Desktop Wallpaper</h3>
        <div className="wallpaper-grid">
          {WALLPAPERS.map((wp) => (
            <button
              key={wp.id}
              type="button"
              className={`wallpaper-card${wallpaper === wp.id ? " is-active" : ""}`}
              onClick={() => setWallpaper(wp.id)}
            >
              <span className="wallpaper-card__swatch" style={{ background: wp.preview }} />
              <span className="wallpaper-card__name">{wp.name}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="mac-panel settings-mac__section">
        <h3>Dock &amp; Windows</h3>
        <div className="settings-mac__row">
          <div>
            <strong>Dock Magnification</strong>
            <p>Smoothly scale Dock icons on hover.</p>
          </div>
          <button
            type="button"
            className={`mac-switch${dockMagnify ? " is-on" : ""}`}
            onClick={() => setDockMagnify((v) => !v)}
            role="switch"
            aria-checked={dockMagnify}
          >
            <span />
          </button>
        </div>

        <div className="settings-mac__row">
          <div>
            <strong>Reset Window Positions</strong>
            <p>Restore default window sizes and positions.</p>
          </div>
          <button type="button" className="mac-btn mac-btn--ghost" onClick={resetWindows}>
            Reset Layout
          </button>
        </div>
      </section>
    </div>
  );
}
