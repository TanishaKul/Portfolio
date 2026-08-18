"use client";

import { useState, useRef, useEffect, KeyboardEvent } from "react";

interface HistoryItem {
  id: string;
  command?: string;
  result?: string;
  isInitial?: boolean;
}

const COMMAND_MAP: Record<string, string> = {
  help: `about     → quick intro
skills    → technical skills
projects  → security projects
certs     → certification
learning  → current focus
contact   → email, GitHub & LinkedIn
whoami    → who I am
clear     → clear terminal`,
  about: `Tanisha Kulshrestha
B.Tech CSE student focused on cybersecurity,
Linux, networking and security automation.`,
  skills: `Security: vulnerability assessment, hardening, log analysis, OWASP
Linux: Ubuntu, Kali, shell scripting, permissions
Network: TCP/IP, DNS, HTTP/HTTPS, subnetting, firewalls
Code: Python, Bash, C
Tools: Nmap, Wireshark, Burp Suite, Git`,
  projects: `01  Linux Security Audit Tool
    Python + Bash + Linux
02  Home Network Scanner & Traffic Analyzer
    Nmap + Wireshark`,
  certs: `Complete Cybersecurity Course — Online Certification (2026)
Network security · vulnerability management · cryptography
System hardening · security operations`,
  learning: `Linux security & system hardening
Network security & packet analysis
Vulnerability assessment & OWASP fundamentals
Python security automation
CTF-style practical labs`,
  contact: `Email: tanishakul0822@gmail.com
GitHub: github.com/TanishaKul
LinkedIn: linkedin.com/in/tanisha-kulshrestha-60790b2a5`,
  whoami: `Tanisha Kulshrestha
B.Tech CSE · cybersecurity learner · builder`,
  ls: `about.txt  certs.pem  learning.md  projects/  skills.sh`,
  sudo: `Permission denied: Root access is restricted in guest session.`,
};

export default function Terminal() {
  const [inputVal, setInputVal] = useState("");
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);

  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom on output update
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [history, inputVal]);

  const handleTerminalClick = (e: React.MouseEvent) => {
    // Avoid re-focusing if user clicked a link
    const target = e.target as HTMLElement;
    if (target.tagName.toLowerCase() !== "a" && target.tagName.toLowerCase() !== "button") {
      inputRef.current?.focus();
    }
  };

  const executeCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    // Save to command history for up/down navigation
    setCommandHistory((prev) => [...prev, trimmed]);
    setHistoryIndex(-1);

    if (trimmed === "clear") {
      setHistory([]);
      setInputVal("");
      return;
    }

    const output =
      COMMAND_MAP[trimmed] ||
      `command not found: ${trimmed}\nType "help" to see available commands.`;

    setHistory((prev) => [
      ...prev,
      {
        id: Math.random().toString(36).substring(2, 9),
        command: trimmed,
        result: output,
      },
    ]);

    setInputVal("");
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      executeCommand(inputVal);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const nextIndex =
          historyIndex === -1
            ? commandHistory.length - 1
            : Math.max(0, historyIndex - 1);
        setHistoryIndex(nextIndex);
        setInputVal(commandHistory[nextIndex]);
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex !== -1) {
        const nextIndex = historyIndex + 1;
        if (nextIndex < commandHistory.length) {
          setHistoryIndex(nextIndex);
          setInputVal(commandHistory[nextIndex]);
        } else {
          setHistoryIndex(-1);
          setInputVal("");
        }
      }
    }
  };

  const quickCommands = ["help", "about", "skills", "projects", "contact", "clear"];

  return (
    <div className="hero-side">
      <div
        className="terminal"
        onClick={handleTerminalClick}
        role="region"
        aria-label="Interactive Terminal"
      >
        <div className="terminal-top">
          <div className="traffic">
            <i />
            <i />
            <i />
          </div>
          <span className="terminal-title">tanisha@cybersec:~</span>
          <span className="terminal-live">LIVE</span>
        </div>

        <div className="terminal-body">
          <div className="terminal-scroll" ref={scrollRef}>
            <div className="t-line">
              <span className="green">Welcome.</span> Type <b>help</b> to see
              available commands.
            </div>
            <div className="t-line muted">
              Try: <span className="cyan">about</span> ·{" "}
              <span className="cyan">skills</span> ·{" "}
              <span className="cyan">projects</span> ·{" "}
              <span className="cyan">contact</span>
            </div>

            {history.map((item) => (
              <div key={item.id}>
                {item.command && (
                  <div className="t-command">
                    tanisha@cybersec:~$ {item.command}
                  </div>
                )}
                {item.result && <div className="t-result">{item.result}</div>}
              </div>
            ))}
          </div>

          <div className="terminal-input-container">
            <span className="prompt">tanisha@cybersec</span>
            <span className="path">:~$</span>
            <div className="input-visual">
              <span className="typed-text">{inputVal}</span>
              <span className="block-cursor" />
              <input
                ref={inputRef}
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                onKeyDown={handleKeyDown}
                className="hidden-terminal-input"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="off"
                spellCheck="false"
                aria-label="Terminal command input"
                autoFocus
              />
            </div>
          </div>

          {/* Quick command buttons for mobile or fast clicking */}
          <div className="mt-3 pt-3 border-t border-[rgba(126,255,165,0.08)] flex flex-wrap gap-1.5 items-center">
            <span className="text-[10px] text-[#526057] mr-1">Quick run:</span>
            {quickCommands.map((cmd) => (
              <button
                key={cmd}
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  executeCommand(cmd);
                }}
                className="px-2 py-0.5 text-[10px] bg-[rgba(114,243,154,0.06)] hover:bg-[rgba(114,243,154,0.15)] text-[#72f39a] border border-[rgba(114,243,154,0.2)] rounded transition-all cursor-pointer"
              >
                {cmd}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="terminal-note">
        <span>01</span> interactive system profile · type <b>help</b> or use quick chips
      </div>
    </div>
  );
}
