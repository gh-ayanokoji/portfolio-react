import { useEffect, useRef, useState } from "react";
import { profile } from "../../data/site";
import { skillGroups } from "../../data/home";
import { allProjects } from "../../data/projects";
import { useWindowManager } from "../../os/WindowManagerContext";

const INITIAL_LINES = [
  {
    type: "system",
    text: "Last login: " + new Date().toLocaleString() + " on ttys001",
  },
  {
    type: "system",
    text: "Welcome to AyanOS (macOS X Portfolio Shell). Type 'help' to see available commands.",
  },
];

const QUICK_COMMANDS = ["help", "neofetch", "ls", "open projects", "open resume", "cat skills.json"];

export default function TerminalWindow() {
  const { openWindow } = useWindowManager();
  const [lines, setLines] = useState(INITIAL_LINES);
  const [input, setInput] = useState("");
  const endRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  function runCommand(raw) {
    const cmd = raw.trim();
    if (!cmd) return;

    const nextLines = [...lines, { type: "cmd", text: cmd }];
    const [head, ...rest] = cmd.split(/\s+/);
    const arg = rest.join(" ").toLowerCase();

    switch (head.toLowerCase()) {
      case "help":
        nextLines.push({
          type: "out",
          text: [
            "Available commands:",
            "  help              Show this help message",
            "  whoami            Display engineer profile",
            "  neofetch          System & portfolio summary",
            "  ls                List portfolio sections & files",
            "  cat about.txt     Read bio",
            "  cat skills.json   Print technical stack",
            "  open <app>        Open window (about, projects, skills, edits, resume, contact, settings)",
            "  clear             Clear terminal output",
          ].join("\n"),
        });
        break;

      case "whoami":
        nextLines.push({
          type: "out",
          text: `${profile.name} — ${profile.role} (${profile.email})`,
        });
        break;

      case "ls":
        nextLines.push({
          type: "out",
          text: "about.txt   projects/   skills.json   video-edits/   Ayan-Mahboob-Resume.pdf   contact.app",
        });
        break;

      case "cat":
        if (arg === "about.txt") {
          nextLines.push({
            type: "out",
            text: "Software Engineer from India (B.E. Computer Engineering, SPPU, 2026).\nBuilds scalable web apps with React, Node.js, Python & cloud technologies, plus applied ML research and video editing.",
          });
        } else if (arg === "skills.json") {
          const obj = Object.fromEntries(skillGroups.map((g) => [g.label, g.items]));
          nextLines.push({ type: "out", text: JSON.stringify(obj, null, 2) });
        } else {
          nextLines.push({ type: "err", text: `cat: ${arg || "(missing file)"}: No such file` });
        }
        break;

      case "neofetch":
        nextLines.push({
          type: "out",
          text: [
            "  ayan@macbook-pro",
            "  -----------------",
            "  OS:       AyanOS X (React 19 + Vite)",
            "  Role:     Software Engineer",
            "  Degree:   B.E. Computer Engineering (8.2 CGPA)",
            `  Projects: ${allProjects.length} featured builds`,
            "  Edits:    17 short-form + 2 long-form cuts",
            "  Status:   Available for work",
          ].join("\n"),
        });
        break;

      case "open": {
        const map = {
          about: "about",
          projects: "projects",
          skills: "skills",
          edits: "edits",
          "video-edits": "edits",
          resume: "resume",
          "resume.pdf": "resume",
          contact: "contact",
          mail: "contact",
          settings: "settings",
        };
        const target = map[arg];
        if (target) {
          openWindow(target);
          nextLines.push({ type: "out", text: `Opening ${target}…` });
        } else {
          nextLines.push({
            type: "err",
            text: `open: unknown target '${arg}'. Try: about, projects, skills, edits, resume, contact, settings`,
          });
        }
        break;
      }

      case "date":
        nextLines.push({ type: "out", text: new Date().toString() });
        break;

      case "echo":
        nextLines.push({ type: "out", text: rest.join(" ") });
        break;

      case "clear":
        setLines([]);
        return;

      default:
        nextLines.push({
          type: "err",
          text: `zsh: command not found: ${head}. Type 'help' for commands.`,
        });
    }

    setLines(nextLines);
  }

  function handleSubmit(e) {
    e.preventDefault();
    runCommand(input);
    setInput("");
  }

  return (
    <div className="win-terminal" onClick={() => inputRef.current?.focus()}>
      <div className="terminal-quick">
        {QUICK_COMMANDS.map((cmd) => (
          <button
            key={cmd}
            type="button"
            className="terminal-quick__chip"
            onClick={(e) => {
              e.stopPropagation();
              runCommand(cmd);
            }}
          >
            {cmd}
          </button>
        ))}
      </div>

      <div className="terminal-body">
        {lines.map((line, i) => (
          <div key={i} className={`terminal-line is-${line.type}`}>
            {line.type === "cmd" ? (
              <>
                <span className="terminal-prompt">ayan@macbook-pro ~ %</span> {line.text}
              </>
            ) : (
              <pre>{line.text}</pre>
            )}
          </div>
        ))}

        <form className="terminal-input-row" onSubmit={handleSubmit}>
          <span className="terminal-prompt">ayan@macbook-pro ~ %</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Type a command…"
            autoFocus
            spellCheck={false}
            autoComplete="off"
          />
        </form>
        <div ref={endRef} />
      </div>
    </div>
  );
}
