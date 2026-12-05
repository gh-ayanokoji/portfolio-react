import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { APPS, WALLPAPERS } from "./appsRegistry";

const WindowManagerContext = createContext(null);

const MENU_BAR_HEIGHT = 28;
const DOCK_CLEARANCE = 76;

function clampWindowRect(x, y, width, height) {
  if (typeof window === "undefined") return { x, y, width, height };
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const maxWidth = Math.max(320, vw - 24);
  const maxHeight = Math.max(260, vh - MENU_BAR_HEIGHT - DOCK_CLEARANCE - 16);
  const nextWidth = Math.min(width, maxWidth);
  const nextHeight = Math.min(height, maxHeight);
  const maxX = Math.max(8, vw - nextWidth - 8);
  const maxY = Math.max(MENU_BAR_HEIGHT + 6, vh - DOCK_CLEARANCE - nextHeight - 8);
  return {
    x: Math.max(8, Math.min(x, maxX)),
    y: Math.max(MENU_BAR_HEIGHT + 6, Math.min(y, maxY)),
    width: nextWidth,
    height: nextHeight,
  };
}

function buildInitialWindows(initialAppId = "about") {
  const initial = {};
  let z = 10;
  for (const app of Object.values(APPS)) {
    const isOpen = app.id === initialAppId;
    const rect = clampWindowRect(
      app.defaultPos.x,
      app.defaultPos.y,
      app.defaultSize.width,
      app.defaultSize.height
    );
    initial[app.id] = {
      id: app.id,
      isOpen,
      isMinimized: false,
      isMaximized: false,
      zIndex: isOpen ? ++z : 1,
      x: rect.x,
      y: rect.y,
      width: rect.width,
      height: rect.height,
      payload: null,
    };
  }
  return initial;
}

export function WindowManagerProvider({ children, initialAppId = "about" }) {
  const [windows, setWindows] = useState(() => buildInitialWindows(initialAppId));
  const [topZ, setTopZ] = useState(20);
  const [activeWindowId, setActiveWindowId] = useState(initialAppId);
  const [wallpaper, setWallpaper] = useState(WALLPAPERS[0].id);
  const [theme, setTheme] = useState("dark");
  const [dockMagnify, setDockMagnify] = useState(true);
  const [spotlightOpen, setSpotlightOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
  }, [theme]);

  useEffect(() => {
    function handleKeyDown(e) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSpotlightOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setSpotlightOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const openWindow = useCallback(
    (id, payload = null) => {
      if (!APPS[id]) return;
      setTopZ((prevZ) => {
        const nextZ = prevZ + 1;
        setWindows((prev) => {
          const current = prev[id];
          const clamped = clampWindowRect(current.x, current.y, current.width, current.height);
          return {
            ...prev,
            [id]: {
              ...current,
              isOpen: true,
              isMinimized: false,
              zIndex: nextZ,
              x: clamped.x,
              y: clamped.y,
              width: clamped.width,
              height: clamped.height,
              payload: payload !== null ? payload : current.payload,
            },
          };
        });
        return nextZ;
      });
      setActiveWindowId(id);
    },
    []
  );

  const focusWindow = useCallback((id) => {
    if (!APPS[id]) return;
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setWindows((prev) => {
        if (!prev[id]?.isOpen) return prev;
        return {
          ...prev,
          [id]: {
            ...prev[id],
            isMinimized: false,
            zIndex: nextZ,
          },
        };
      });
      return nextZ;
    });
    setActiveWindowId(id);
  }, []);

  const closeWindow = useCallback((id) => {
    setWindows((prev) => {
      const next = {
        ...prev,
        [id]: {
          ...prev[id],
          isOpen: false,
          isMinimized: false,
          isMaximized: false,
          payload: null,
        },
      };
      const remaining = Object.values(next)
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);
      setActiveWindowId(remaining[0]?.id ?? null);
      return next;
    });
  }, []);

  const minimizeWindow = useCallback((id) => {
    setWindows((prev) => {
      const next = {
        ...prev,
        [id]: {
          ...prev[id],
          isMinimized: true,
        },
      };
      const remaining = Object.values(next)
        .filter((w) => w.isOpen && !w.isMinimized)
        .sort((a, b) => b.zIndex - a.zIndex);
      setActiveWindowId(remaining[0]?.id ?? null);
      return next;
    });
  }, []);

  const toggleMaximizeWindow = useCallback((id) => {
    setTopZ((prevZ) => {
      const nextZ = prevZ + 1;
      setWindows((prev) => ({
        ...prev,
        [id]: {
          ...prev[id],
          isMaximized: !prev[id].isMaximized,
          isMinimized: false,
          zIndex: nextZ,
        },
      }));
      return nextZ;
    });
    setActiveWindowId(id);
  }, []);

  const updateWindowRect = useCallback((id, rect) => {
    setWindows((prev) => ({
      ...prev,
      [id]: {
        ...prev[id],
        ...rect,
      },
    }));
  }, []);

  const minimizeAllWindows = useCallback(() => {
    setWindows((prev) => {
      const next = {};
      for (const [k, w] of Object.entries(prev)) {
        next[k] = w.isOpen ? { ...w, isMinimized: true } : w;
      }
      return next;
    });
    setActiveWindowId(null);
  }, []);

  const resetWindows = useCallback(() => {
    setWindows(buildInitialWindows("about"));
    setTopZ(20);
    setActiveWindowId("about");
  }, []);

  const value = useMemo(
    () => ({
      windows,
      activeWindowId,
      openWindow,
      closeWindow,
      minimizeWindow,
      toggleMaximizeWindow,
      focusWindow,
      updateWindowRect,
      minimizeAllWindows,
      resetWindows,
      wallpaper,
      setWallpaper,
      theme,
      setTheme,
      dockMagnify,
      setDockMagnify,
      spotlightOpen,
      setSpotlightOpen,
    }),
    [
      windows,
      activeWindowId,
      openWindow,
      closeWindow,
      minimizeWindow,
      toggleMaximizeWindow,
      focusWindow,
      updateWindowRect,
      minimizeAllWindows,
      resetWindows,
      wallpaper,
      theme,
      dockMagnify,
      spotlightOpen,
    ]
  );

  return <WindowManagerContext.Provider value={value}>{children}</WindowManagerContext.Provider>;
}

export function useWindowManager() {
  const ctx = useContext(WindowManagerContext);
  if (!ctx) {
    throw new Error("useWindowManager must be used within WindowManagerProvider");
  }
  return ctx;
}
