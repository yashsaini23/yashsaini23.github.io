/**
 * TERMINAL COMPONENT
 * Interactive terminal emulator with command parser, history, and autocomplete.
 */

(function () {
  const terminalBody = document.getElementById("terminal-output-container");
  const terminalForm = document.getElementById("terminal-form");
  const terminalInput = document.getElementById("terminal-input");

  if (!terminalBody || !terminalForm || !terminalInput) return;

  const history = [];
  let historyIndex = -1;

  const commands = {
    help: () => [
      { text: "Available Commands:", type: "info" },
      { text: "  whoami         - View developer bio and current focus", type: "text" },
      { text: "  skills         - List technical skills and competencies", type: "text" },
      { text: "  projects       - Display featured AI/ML & Web projects", type: "text" },
      { text: "  experience     - Show internship history and contributions", type: "text" },
      { text: "  education      - View degree, university, and coursework", type: "text" },
      { text: "  certifications - Display verified technical credentials", type: "text" },
      { text: "  contact        - Get email and contact details", type: "text" },
      { text: "  resume         - Open printable ATS resume viewer", type: "text" },
      { text: "  clear          - Clear terminal history", type: "text" },
      { text: "  sudo hire      - Process immediate developer recruitment", type: "text" }
    ],

    whoami: () => {
      const p = window.PORTFOLIO_CONFIG.profile;
      return [
        { text: `${p.fullName} - ${p.role}`, type: "info" },
        { text: `Location: ${p.location} | Availability: ${p.availability}`, type: "text" },
        { text: `Specialization: B.Tech CSE (AI & ML) @ IIMT University`, type: "text" },
        { text: `Bio: ${p.bio}`, type: "text" }
      ];
    },

    skills: () => {
      const skills = window.PORTFOLIO_CONFIG.skills.items;
      const grouped = {};
      skills.forEach(s => {
        if (!grouped[s.category]) grouped[s.category] = [];
        grouped[s.category].push(s.name);
      });

      const lines = [{ text: "=== Technical Skill Matrix ===", type: "info" }];
      for (const [cat, items] of Object.entries(grouped)) {
        lines.push({ text: `[${cat.toUpperCase()}]: ${items.join(", ")}`, type: "text" });
      }
      return lines;
    },

    projects: () => {
      const projects = window.PORTFOLIO_CONFIG.projects;
      const lines = [{ text: "=== Featured Projects ===", type: "info" }];
      projects.forEach(p => {
        lines.push({ text: `• ${p.number}. ${p.title} - ${p.subtitle}`, type: "info" });
        lines.push({ text: `  Stack: ${p.techStack.join(" | ")}`, type: "text" });
        lines.push({ text: `  Desc:  ${p.description}`, type: "text" });
      });
      lines.push({ text: "Tip: Scroll to #projects or click on cards for architecture diagrams.", type: "text" });
      return lines;
    },

    experience: () => {
      const exp = window.PORTFOLIO_CONFIG.experience;
      const lines = [{ text: "=== Professional Experience & Internships ===", type: "info" }];
      exp.forEach(e => {
        lines.push({ text: `• ${e.role} @ ${e.organization}`, type: "info" });
        lines.push({ text: `  Duration: ${e.duration} | Location: ${e.location}`, type: "text" });
        lines.push({ text: `  Tech: ${e.technologies.join(", ")}`, type: "text" });
      });
      return lines;
    },

    education: () => {
      const edu = window.PORTFOLIO_CONFIG.education;
      return [
        { text: "=== Education ===", type: "info" },
        { text: `Degree:         ${edu.degree}`, type: "text" },
        { text: `Specialization: ${edu.specialization}`, type: "text" },
        { text: `Institution:    ${edu.institution}`, type: "text" },
        { text: `Status:         ${edu.status} (${edu.duration})`, type: "text" },
        { text: `CGPA:           ${edu.cgpa}`, type: "text" }
      ];
    },

    certifications: () => {
      const certs = window.PORTFOLIO_CONFIG.certifications;
      const lines = [{ text: "=== Verified Technical Certifications ===", type: "info" }];
      certs.forEach(c => {
        lines.push({ text: `• ${c.name} - Issued by ${c.issuer}`, type: "info" });
        lines.push({ text: `  Status: Verified | Skills: ${c.skillsCovered.join(", ")}`, type: "text" });
      });
      return lines;
    },

    contact: () => {
      const c = window.PORTFOLIO_CONFIG.contact;
      return [
        { text: "=== Contact & Inquiries ===", type: "info" },
        { text: `Email:    ${c.email}`, type: "info" },
        { text: `Location: ${c.location}`, type: "text" },
        { text: `Status:   ${c.availabilityNote}`, type: "text" },
        { text: "Feel free to use the contact form below or email directly.", type: "text" }
      ];
    },

    resume: () => {
      if (typeof window.openResumeModal === "function") {
        window.openResumeModal();
      }
      return [
        { text: "Opening printable ATS resume viewer...", type: "success" }
      ];
    },

    "sudo hire": () => [
      { text: "[SUDO] Authentication authorized. Recruiter privilege granted.", type: "success" },
      { text: ">> Status: Ready to accept high-impact internship / entry-level role.", type: "success" },
      { text: ">> Fast-track: Email sent to contact queue. Let's schedule an interview!", type: "info" }
    ],

    clear: () => "CLEAR"
  };

  function appendLine(content, type = "text") {
    const line = document.createElement("div");
    line.className = "terminal-line";

    if (type === "prompt") {
      line.innerHTML = `<span class="terminal-prompt">guest@yash-dev:~$</span> <span class="text-white font-semibold">${escapeHtml(content)}</span>`;
    } else {
      let colorClass = "terminal-output";
      if (type === "info") colorClass = "terminal-output-info";
      if (type === "success") colorClass = "terminal-output-success";
      if (type === "error") colorClass = "text-rose-400";

      line.innerHTML = `<span class="${colorClass}">${escapeHtml(content)}</span>`;
    }

    terminalBody.appendChild(line);
    terminalBody.scrollTop = terminalBody.scrollHeight;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
  }

  // Render initial boot lines
  function renderInitialLogs() {
    terminalBody.innerHTML = "";
    const logs = window.PORTFOLIO_CONFIG.terminalInitialLog || [];
    logs.forEach(log => {
      appendLine(log, "info");
    });
    appendLine("Type 'help' or click one of the quick command badges below to interact.", "text");
  }

  window.executeTerminalCommand = function(rawCmd) {
    const cmd = rawCmd.trim();
    if (!cmd) return;

    appendLine(cmd, "prompt");
    history.push(cmd);
    historyIndex = history.length;

    const lowerCmd = cmd.toLowerCase();

    if (commands[lowerCmd]) {
      const res = commands[lowerCmd]();
      if (res === "CLEAR") {
        terminalBody.innerHTML = "";
        return;
      }
      if (Array.isArray(res)) {
        res.forEach(item => appendLine(item.text, item.type));
      }
    } else {
      appendLine(`command not found: "${cmd}". Type 'help' to view valid commands.`, "error");
    }
  };

  terminalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = terminalInput.value;
    terminalInput.value = "";
    window.executeTerminalCommand(val);
  });

  // History cycling with up/down arrows
  terminalInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      e.preventDefault();
      if (historyIndex > 0) {
        historyIndex--;
        terminalInput.value = history[historyIndex];
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex < history.length - 1) {
        historyIndex++;
        terminalInput.value = history[historyIndex];
      } else {
        historyIndex = history.length;
        terminalInput.value = "";
      }
    }
  });

  // Expose reset
  window.resetTerminal = renderInitialLogs;

  // Initialize
  renderInitialLogs();
})();
