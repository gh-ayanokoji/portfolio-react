import { WALLPAPERS } from "../../os/appsRegistry";
import { useWindowManager } from "../../os/WindowManagerContext";
import MenuBar from "./MenuBar";
import DesktopIcons from "./DesktopIcons";
import Dock from "./Dock";
import MacWindow from "./MacWindow";
import SpotlightModal from "./SpotlightModal";
import AboutWindow from "../windows/AboutWindow";
import ProjectsWindow from "../windows/ProjectsWindow";
import SkillsWindow from "../windows/SkillsWindow";
import VideoEditsWindow from "../windows/VideoEditsWindow";
import ResumeWindow from "../windows/ResumeWindow";
import ContactWindow from "../windows/ContactWindow";
import TerminalWindow from "../windows/TerminalWindow";
import SettingsWindow from "../windows/SettingsWindow";

export default function MacDesktop() {
  const { wallpaper } = useWindowManager();
  const activeWp = WALLPAPERS.find((w) => w.id === wallpaper) ?? WALLPAPERS[0];

  return (
    <div className="mac-desktop" style={{ background: activeWp.preview }}>
      <MenuBar />

      <main className="mac-workspace">
        <DesktopIcons />

        <MacWindow appId="about">
          <AboutWindow />
        </MacWindow>
        <MacWindow appId="projects">
          <ProjectsWindow />
        </MacWindow>
        <MacWindow appId="skills">
          <SkillsWindow />
        </MacWindow>
        <MacWindow appId="edits">
          <VideoEditsWindow />
        </MacWindow>
        <MacWindow appId="resume">
          <ResumeWindow />
        </MacWindow>
        <MacWindow appId="contact">
          <ContactWindow />
        </MacWindow>
        <MacWindow appId="terminal">
          <TerminalWindow />
        </MacWindow>
        <MacWindow appId="settings">
          <SettingsWindow />
        </MacWindow>
      </main>

      <Dock />
      <SpotlightModal />
    </div>
  );
}
