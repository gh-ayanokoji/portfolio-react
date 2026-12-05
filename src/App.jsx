import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { WindowManagerProvider } from "./os/WindowManagerContext";
import MacDesktop from "./components/os/MacDesktop";
import IosDevice from "./components/os/IosDevice";

function useIsMobileOrTablet() {
  const [isMobileOrTablet, setIsMobileOrTablet] = useState(() =>
    typeof window !== "undefined" ? window.matchMedia("(max-width: 1024px)").matches : false
  );

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 1024px)");
    const onChange = (e) => setIsMobileOrTablet(e.matches);
    setIsMobileOrTablet(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return isMobileOrTablet;
}

function DesktopRoute({ initialAppId = "about" }) {
  const isMobileOrTablet = useIsMobileOrTablet();

  return (
    <WindowManagerProvider initialAppId={initialAppId}>
      {isMobileOrTablet ? (
        <IosDevice startOnHome={initialAppId === "about"} />
      ) : (
        <MacDesktop />
      )}
    </WindowManagerProvider>
  );
}

export default function App() {
  return (
    <Routes>
      <Route index element={<DesktopRoute initialAppId="about" />} />
      <Route path="projects" element={<DesktopRoute initialAppId="projects" />} />
      <Route path="resume" element={<DesktopRoute initialAppId="resume" />} />
      <Route path="video-edits" element={<DesktopRoute initialAppId="edits" />} />
      <Route path="*" element={<DesktopRoute initialAppId="about" />} />
    </Routes>
  );
}
