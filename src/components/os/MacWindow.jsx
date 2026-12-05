import { useEffect, useRef } from "react";
import { APPS } from "../../os/appsRegistry";
import { useWindowManager } from "../../os/WindowManagerContext";

const MENU_BAR_HEIGHT = 28;

export default function MacWindow({ appId, children }) {
  const {
    windows,
    activeWindowId,
    closeWindow,
    minimizeWindow,
    toggleMaximizeWindow,
    focusWindow,
    updateWindowRect,
  } = useWindowManager();

  const win = windows[appId];
  const app = APPS[appId];
  const dragState = useRef(null);
  const resizeState = useRef(null);

  useEffect(() => {
    function handlePointerMove(e) {
      if (dragState.current) {
        const { startX, startY, origX, origY, width } = dragState.current;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const nextX = Math.max(8 - width + 120, Math.min(vw - 120, origX + dx));
        const nextY = Math.max(MENU_BAR_HEIGHT + 2, Math.min(vh - 90, origY + dy));
        updateWindowRect(appId, { x: nextX, y: nextY });
      } else if (resizeState.current) {
        const { startX, startY, origW, origH, dir } = resizeState.current;
        const minW = app.minSize?.width ?? 420;
        const minH = app.minSize?.height ?? 320;
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        const next = {};
        if (dir.includes("e")) {
          next.width = Math.max(minW, Math.min(window.innerWidth - 24, origW + dx));
        }
        if (dir.includes("s")) {
          next.height = Math.max(minH, Math.min(window.innerHeight - MENU_BAR_HEIGHT - 80, origH + dy));
        }
        updateWindowRect(appId, next);
      }
    }

    function handlePointerUp() {
      dragState.current = null;
      resizeState.current = null;
    }

    window.addEventListener("pointermove", handlePointerMove);
    window.addEventListener("pointerup", handlePointerUp);
    return () => {
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
    };
  }, [appId, app.minSize, updateWindowRect]);

  if (!win || !win.isOpen || win.isMinimized) return null;

  const isActive = activeWindowId === appId;

  function startDrag(e) {
    if (win.isMaximized) return;
    if (e.target.closest(".mac-window__controls")) return;
    focusWindow(appId);
    dragState.current = {
      startX: e.clientX,
      startY: e.clientY,
      origX: win.x,
      origY: win.y,
      width: win.width,
    };
  }

  function startResize(dir, e) {
    if (win.isMaximized) return;
    e.stopPropagation();
    focusWindow(appId);
    resizeState.current = {
      dir,
      startX: e.clientX,
      startY: e.clientY,
      origW: win.width,
      origH: win.height,
    };
  }

  const style = win.isMaximized
    ? {
        zIndex: win.zIndex,
        top: MENU_BAR_HEIGHT + 6,
        left: 10,
        width: "calc(100vw - 20px)",
        height: "calc(100vh - 112px)",
      }
    : {
        zIndex: win.zIndex,
        top: win.y,
        left: win.x,
        width: win.width,
        height: win.height,
      };

  return (
    <section
      className={`mac-window${isActive ? " is-active" : ""}${win.isMaximized ? " is-maximized" : ""}`}
      style={style}
      onPointerDown={() => {
        if (!isActive) focusWindow(appId);
      }}
      aria-label={app.title}
    >
      <header
        className="mac-window__titlebar"
        onPointerDown={startDrag}
        onDoubleClick={(e) => {
          if (!e.target.closest(".mac-window__controls")) {
            toggleMaximizeWindow(appId);
          }
        }}
      >
        <div className="mac-window__controls">
          <button
            type="button"
            className="traffic traffic--close"
            onClick={(e) => {
              e.stopPropagation();
              closeWindow(appId);
            }}
            aria-label={`Close ${app.title}`}
            title="Close"
          >
            <span>×</span>
          </button>
          <button
            type="button"
            className="traffic traffic--min"
            onClick={(e) => {
              e.stopPropagation();
              minimizeWindow(appId);
            }}
            aria-label={`Minimize ${app.title}`}
            title="Minimize"
          >
            <span>−</span>
          </button>
          <button
            type="button"
            className="traffic traffic--max"
            onClick={(e) => {
              e.stopPropagation();
              toggleMaximizeWindow(appId);
            }}
            aria-label={`Maximize ${app.title}`}
            title={win.isMaximized ? "Restore" : "Zoom"}
          >
            <span>+</span>
          </button>
        </div>

        <div className="mac-window__title">
          <span className="mac-window__title-main">{app.title}</span>
          {app.subtitle && <span className="mac-window__title-sub">{app.subtitle}</span>}
        </div>

        <div className="mac-window__spacer" />
      </header>

      <div className="mac-window__body">{children}</div>

      {!win.isMaximized && (
        <>
          <div
            className="mac-window__resize mac-window__resize--e"
            onPointerDown={(e) => startResize("e", e)}
          />
          <div
            className="mac-window__resize mac-window__resize--s"
            onPointerDown={(e) => startResize("s", e)}
          />
          <div
            className="mac-window__resize mac-window__resize--se"
            onPointerDown={(e) => startResize("se", e)}
          />
        </>
      )}
    </section>
  );
}
