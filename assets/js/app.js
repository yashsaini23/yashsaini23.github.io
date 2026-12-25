/**
 * MAIN APPLICATION LOGIC
 * Manages animations, modals, command palette, ambient canvas, and state.
 */

document.addEventListener("DOMContentLoaded", () => {
  const config = window.PORTFOLIO_CONFIG;
  if (!config) {
    console.error("Configuration file portfolio-config.js not loaded.");
    return;
  }

  // --------------------------------------------------------------------------
  // 1. Dynamic Typing Effect (Hero Section)
  // --------------------------------------------------------------------------
  const typingElement = document.getElementById("hero-dynamic-role");
  if (typingElement && config.profile.rolesArray && config.profile.rolesArray.length > 0) {
    const roles = config.profile.rolesArray;
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typeSpeed = 90;

    function typeLoop() {
      const currentRole = roles[roleIndex];

      if (isDeleting) {
        typingElement.textContent = currentRole.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 45;
      } else {
        typingElement.textContent = currentRole.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 90;
      }

      if (!isDeleting && charIndex === currentRole.length) {
        // Pause at end of word
        isDeleting = true;
        typeSpeed = 1800;
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
        typeSpeed = 400;
      }

      setTimeout(typeLoop, typeSpeed);
    }

    typeLoop();
  }

  // --------------------------------------------------------------------------
  // 2. Scroll Progress & Sticky Navigation
  // --------------------------------------------------------------------------
  const scrollProgress = document.getElementById("scroll-progress");
  const siteHeader = document.getElementById("site-header");
  const navLinks = document.querySelectorAll(".nav-link[data-nav-target]");

  function handleScroll() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (siteHeader) {
      if (scrollTop > 25) {
        siteHeader.classList.add("scrolled");
      } else {
        siteHeader.classList.remove("scrolled");
      }
    }
  }

  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Active section indicator via IntersectionObserver
  const sections = document.querySelectorAll("section[id]");
  const observerOptions = {
    root: null,
    rootMargin: "-20% 0px -60% 0px",
    threshold: 0
  };

  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute("id");
        navLinks.forEach(link => {
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          } else {
            link.classList.remove("active");
          }
        });
      }
    });
  }, observerOptions);

  sections.forEach(section => sectionObserver.observe(section));

  // --------------------------------------------------------------------------
  // 3. Mobile Navigation Drawer
  // --------------------------------------------------------------------------
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

  function toggleMobileMenu(forceClose = false) {
    if (!mobileDrawer) return;
    const isOpen = mobileDrawer.classList.contains("translate-x-0");
    if (forceClose || isOpen) {
      mobileDrawer.classList.remove("translate-x-0");
      mobileDrawer.classList.add("translate-x-full");
      document.body.classList.remove("overflow-hidden");
    } else {
      mobileDrawer.classList.remove("translate-x-full");
      mobileDrawer.classList.add("translate-x-0");
      document.body.classList.add("overflow-hidden");
    }
  }

  if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener("click", () => toggleMobileMenu());
  }

  mobileNavLinks.forEach(link => {
    link.addEventListener("click", () => toggleMobileMenu(true));
  });

  // --------------------------------------------------------------------------
  // 4. Ambient Neural Constellation Canvas
  // --------------------------------------------------------------------------
  const canvas = document.getElementById("ambient-canvas");
  if (canvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouse = { x: -1000, y: -1000 };
    window.addEventListener("mousemove", (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initParticles();
    });

    const particles = [];
    const count = Math.min(Math.floor((width * height) / 22000), 55);

    function initParticles() {
      particles.length = 0;
      for (let i = 0; i < count; i++) {
        particles.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          radius: Math.random() * 1.5 + 0.8
        });
      }
    }

    initParticles();

    function renderCanvas() {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        const p1 = particles[i];
        p1.x += p1.vx;
        p1.y += p1.vy;

        if (p1.x < 0 || p1.x > width) p1.vx *= -1;
        if (p1.y < 0 || p1.y > height) p1.vy *= -1;

        // Draw particle node
        ctx.beginPath();
        ctx.arc(p1.x, p1.y, p1.radius, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(124, 140, 255, 0.4)";
        ctx.fill();

        // Connect nearby particles
        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j];
          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
            ctx.strokeStyle = `rgba(124, 140, 255, ${0.12 * (1 - dist / 130)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Mouse proximity connection
        const mdx = p1.x - mouse.x;
        const mdy = p1.y - mouse.y;
        const mdist = Math.sqrt(mdx * mdx + mdy * mdy);
        if (mdist < 140) {
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(56, 189, 248, ${0.2 * (1 - mdist / 140)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      requestAnimationFrame(renderCanvas);
    }

    renderCanvas();
  }

  // --------------------------------------------------------------------------
  // 5. Skills Interactive Filtering & Live Search
  // --------------------------------------------------------------------------
  const skillCategoryBtns = document.querySelectorAll(".skill-category-btn");
  const skillSearchInput = document.getElementById("skill-search-input");
  const skillCards = document.querySelectorAll(".skill-card");

  let activeCategory = "all";
  let searchQuery = "";

  function filterSkills() {
    skillCards.forEach(card => {
      const cardCat = card.getAttribute("data-category");
      const cardName = card.getAttribute("data-name").toLowerCase();
      const cardDesc = card.getAttribute("data-desc").toLowerCase();

      const matchesCat = activeCategory === "all" || cardCat === activeCategory;
      const matchesSearch = !searchQuery || cardName.includes(searchQuery) || cardDesc.includes(searchQuery);

      if (matchesCat && matchesSearch) {
        card.style.display = "flex";
      } else {
        card.style.display = "none";
      }
    });
  }

  skillCategoryBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      skillCategoryBtns.forEach(b => {
        b.classList.remove("bg-[#7C8CFF]/15", "text-[#7C8CFF]", "border-[#7C8CFF]/40");
        b.classList.add("bg-white/[0.04]", "text-[#9CA3AF]", "border-white/10");
      });
      btn.classList.remove("bg-white/[0.04]", "text-[#9CA3AF]", "border-white/10");
      btn.classList.add("bg-[#7C8CFF]/15", "text-[#7C8CFF]", "border-[#7C8CFF]/40");

      activeCategory = btn.getAttribute("data-category");
      filterSkills();
    });
  });

  if (skillSearchInput) {
    skillSearchInput.addEventListener("input", (e) => {
      searchQuery = e.target.value.trim().toLowerCase();
      filterSkills();
    });
  }

  // --------------------------------------------------------------------------
  // 6. Project Architecture & Deep-Dive Modal
  // --------------------------------------------------------------------------
  const projectModal = document.getElementById("project-modal");
  const projectModalClose = document.getElementById("project-modal-close");
  const projectModalBody = document.getElementById("project-modal-body");

  const projectArchitectures = {
    sentiverse: `
┌─────────────────────────────────────────────────────────────┐
│                 SENTIVERSE SYSTEM ARCHITECTURE              │
└─────────────────────────────────────────────────────────────┘
  [Client / Consumer]
        │   • User Query & Mood Context
        ▼
  [FastAPI REST API Gateway]
        │   • Async Request Routing & Pydantic Validation
        │   • Clean OpenAPI Contract
        ▼
  [NLP & ML Inference Pipeline]
        ├───► [Emotion Classifier (Scikit-learn)]
        │        • 15+ Emotion Classes · 87% Prediction Accuracy
        │
        └───► [Entertainment Recommendation Engine]
                 • Emotion-Weighted Content Ranking
        │
  [Deployment]
        └───► [Docker Containerized Service]
    `,
    skycastai: `
┌─────────────────────────────────────────────────────────────┐
│                SKYCASTAI LIVE WEATHER DASHBOARD             │
└─────────────────────────────────────────────────────────────┘
  [Live Streamlit Cloud Frontend]
        │   • Global City Search (1,000+ Cities)
        │   • Interactive Forecast & Trend Charts
        ▼
  [Data Processing & Analytics Layer]
        ├───► [Pandas] (Response Normalization & Time-Series Prep)
        └───► [Scikit-learn] (Forecast Trend Analytics)
        │
  [External Meteorological Integration]
        └───► [WeatherAPI] (Real-Time Weather Telemetry)
    `,
    "house-price-prediction": `
┌─────────────────────────────────────────────────────────────┐
│          HOUSE PRICE PREDICTION ANALYTIC PIPELINE           │
└─────────────────────────────────────────────────────────────┘
  [Raw Housing Data]
        │   • Historical Property Transactions
        │   • Structural & Geographic Features
        ▼
  [Data Preprocessing & Feature Engineering]
        ├───► Missing Value Imputation (Median / Mode)
        ├───► Categorical Encoding (One-Hot & Target Encoding)
        ├───► Outlier Detection & Log Normalization
        ▼
  [Model Training & Cross-Validation]
        ├───► Ridge / Lasso Regularization
        ├───► Random Forest & Gradient Boosting Regressor
        ▼
  [Evaluation & Diagnostics]
        │   • Residual Error Plotting
        │   • R² Score, RMSE & MAE Benchmarking
        │   • Feature Importance Extraction
    `,
    "weather-web-app": `
┌─────────────────────────────────────────────────────────────┐
│             WEATHER WEB APP ARCHITECTURE                    │
└─────────────────────────────────────────────────────────────┘
  [Frontend Client]
        │   • Modern Semantic HTML5 / CSS3 / Vanilla JS
        │   • Dynamic Weather Cards & Meteorological Icons
        │   • Real-Time Local Geolocation Lookup
        ▼
  [FastAPI Backend Middleware]
        │   • Asynchronous Proxy & API Key Obfuscation
        │   • Client Rate Limiting & Graceful Degrade
        │   • Response In-Memory TTL Caching
        ▼
  [External Meteorological APIs]
        │   • Real-Time Temperature, Humidity, UV, Wind
        └───► JSON Response Transformation & Error Handling
    `
  };

  window.openProjectModal = function(projectId) {
    const project = config.projects.find(p => p.id === projectId);
    if (!project || !projectModal || !projectModalBody) return;

    const archDiagram = projectArchitectures[projectId] || "Detailed system design diagram available on repository.";

    projectModalBody.innerHTML = `
      <div class="space-y-6">
        <div>
          <span class="chip chip-accent text-xs mb-2 inline-block">${project.category}</span>
          <h2 class="text-2xl font-bold font-display text-white tracking-tight">${project.title}</h2>
          <p class="text-sm text-[#38BDF8] font-mono mt-0.5">${project.subtitle}</p>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div class="p-4 rounded-lg bg-white/[0.02] border border-white/5">
            <h4 class="text-xs uppercase font-mono tracking-wider text-[#9CA3AF] mb-1">Problem Statement</h4>
            <p class="text-sm text-[#F5F7FA] leading-relaxed">${project.problemStatement}</p>
          </div>
          <div class="p-4 rounded-lg bg-white/[0.02] border border-white/5">
            <h4 class="text-xs uppercase font-mono tracking-wider text-[#9CA3AF] mb-1">Solution Overview</h4>
            <p class="text-sm text-[#F5F7FA] leading-relaxed">${project.solutionOverview}</p>
          </div>
        </div>

        <div>
          <h4 class="text-xs uppercase font-mono tracking-wider text-[#9CA3AF] mb-2">Key Technical Contributions</h4>
          <ul class="space-y-2">
            ${project.highlights.map(h => `
              <li class="flex items-start gap-2 text-sm text-[#D1D5DB]">
                <span class="text-[#7C8CFF] mt-1">▸</span>
                <span>${h}</span>
              </li>
            `).join("")}
          </ul>
        </div>

        <div>
          <h4 class="text-xs uppercase font-mono tracking-wider text-[#9CA3AF] mb-2">System Architecture Blueprint</h4>
          <div class="bg-[#0B0F19] p-4 rounded-lg border border-white/10 font-mono text-xs text-[#38BDF8] overflow-x-auto whitespace-pre leading-snug">
${archDiagram.trim()}
          </div>
        </div>

        <div>
          <h4 class="text-xs uppercase font-mono tracking-wider text-[#9CA3AF] mb-2">Technologies Used</h4>
          <div class="flex flex-wrap gap-2">
            ${project.techStack.map(t => `<span class="chip">${t}</span>`).join("")}
          </div>
        </div>

        <div class="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
          <div class="text-xs text-[#9CA3AF]">
            Note: All project links are fully editable in <code class="font-mono text-white">portfolio-config.js</code>.
          </div>
          <div class="flex items-center gap-3">
            <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn-secondary text-xs">
              <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z"/></svg>
              View Repository
            </a>
            <a href="${project.demoUrl}" target="_blank" rel="noopener noreferrer" class="btn-primary text-xs">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              Live Demo
            </a>
          </div>
        </div>
      </div>
    `;

    projectModal.classList.add("active");
    document.body.classList.add("overflow-hidden");
  };

  function closeProjectModal() {
    if (!projectModal) return;
    projectModal.classList.remove("active");
    document.body.classList.remove("overflow-hidden");
  }

  if (projectModalClose) {
    projectModalClose.addEventListener("click", closeProjectModal);
  }

  if (projectModal) {
    projectModal.addEventListener("click", (e) => {
      if (e.target === projectModal) closeProjectModal();
    });
  }

  // --------------------------------------------------------------------------
  // 7. ATS Resume Viewer & Print Generator Modal
  // --------------------------------------------------------------------------
  const resumeModal = document.getElementById("resume-modal");
  const resumeModalClose = document.getElementById("resume-modal-close");
  const resumePrintBtn = document.getElementById("resume-print-btn");

  window.openResumeModal = function() {
    if (!resumeModal) return;
    resumeModal.classList.add("active");
    document.body.classList.add("overflow-hidden");
  };

  function closeResumeModal() {
    if (!resumeModal) return;
    resumeModal.classList.remove("active");
    document.body.classList.remove("overflow-hidden");
  }

  if (resumeModalClose) {
    resumeModalClose.addEventListener("click", closeResumeModal);
  }

  if (resumeModal) {
    resumeModal.addEventListener("click", (e) => {
      if (e.target === resumeModal) closeResumeModal();
    });
  }

  if (resumePrintBtn) {
    resumePrintBtn.addEventListener("click", () => {
      window.print();
    });
  }

  // Bind all resume trigger buttons
  document.querySelectorAll("[data-action='open-resume']").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      window.openResumeModal();
    });
  });

  // --------------------------------------------------------------------------
  // 8. Command Palette (Ctrl+K / Cmd+K)
  // --------------------------------------------------------------------------
  const cmdPalette = document.getElementById("cmd-palette-modal");
  const cmdInput = document.getElementById("cmd-palette-input");
  const cmdItems = document.querySelectorAll(".cmd-item");

  function openCommandPalette() {
    if (!cmdPalette) return;
    cmdPalette.classList.add("active");
    document.body.classList.add("overflow-hidden");
    if (cmdInput) {
      cmdInput.value = "";
      cmdInput.focus();
    }
  }

  function closeCommandPalette() {
    if (!cmdPalette) return;
    cmdPalette.classList.remove("active");
    document.body.classList.remove("overflow-hidden");
  }

  window.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdPalette && cmdPalette.classList.contains("active")) {
        closeCommandPalette();
      } else {
        openCommandPalette();
      }
    } else if (e.key === "Escape") {
      closeCommandPalette();
      closeProjectModal();
      closeResumeModal();
    }
  });

  document.querySelectorAll("[data-action='open-cmd']").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      openCommandPalette();
    });
  });

  if (cmdPalette) {
    cmdPalette.addEventListener("click", (e) => {
      if (e.target === cmdPalette) closeCommandPalette();
    });
  }

  if (cmdInput) {
    cmdInput.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      cmdItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (!q || text.includes(q)) {
          item.style.display = "flex";
        } else {
          item.style.display = "none";
        }
      });
    });
  }

  cmdItems.forEach(item => {
    item.addEventListener("click", () => {
      const action = item.getAttribute("data-action");
      const target = item.getAttribute("data-target");

      closeCommandPalette();

      if (action === "navigate" && target) {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      } else if (action === "copy-email") {
        window.copyEmail();
      } else if (action === "open-resume") {
        window.openResumeModal();
      } else if (action === "open-project" && target) {
        window.openProjectModal(target);
      }
    });
  });

  // --------------------------------------------------------------------------
  // 9. Toast Notification System & Copy to Clipboard
  // --------------------------------------------------------------------------
  const toastContainer = document.getElementById("toast-container");

  window.showToast = function(message, type = "info") {
    if (!toastContainer) return;

    const toast = document.createElement("div");
    toast.className = "toast";

    let icon = `
      <svg class="w-4 h-4 text-[#7C8CFF]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
      </svg>
    `;
    if (type === "success") {
      icon = `
        <svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
        </svg>
      `;
    }

    toast.innerHTML = `
      ${icon}
      <span class="font-medium">${message}</span>
    `;

    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("toast-exit");
      setTimeout(() => toast.remove(), 250);
    }, 3200);
  };

  window.copyEmail = function() {
    const email = config.profile.email;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(() => {
        window.showToast(`Email copied: ${email}`, "success");
      }).catch(() => {
        fallbackCopy(email);
      });
    } else {
      fallbackCopy(email);
    }
  };

  function fallbackCopy(text) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
      window.showToast(`Email copied: ${text}`, "success");
    } catch (e) {
      window.showToast(`Email: ${text}`, "info");
    }
    ta.remove();
  }

  // --------------------------------------------------------------------------
  // 10. Contact Form with Validation & Feedback
  // --------------------------------------------------------------------------
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status-alert");
  const submitBtn = document.getElementById("contact-submit-btn");

  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const nameInput = document.getElementById("contact-name");
      const emailInput = document.getElementById("contact-email");
      const subjectInput = document.getElementById("contact-subject");
      const messageInput = document.getElementById("contact-message");

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const subject = subjectInput.value.trim();
      const message = messageInput.value.trim();

      // Form validation
      if (!name || !email || !subject || !message) {
        showFormAlert("Please complete all fields before sending.", "error");
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        showFormAlert("Please provide a valid email address.", "error");
        emailInput.focus();
        return;
      }

      if (message.length < 15) {
        showFormAlert("Message must be at least 15 characters long.", "error");
        messageInput.focus();
        return;
      }

      // Enter loading state
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <svg class="w-4 h-4 animate-spin text-white" fill="none" viewBox="0 0 24 24">
            <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
            <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Processing Dispatch...
        `;
      }

      // Simulate network request or construct real mailto link
      setTimeout(() => {
        // Prepare structured mailto fallback
        const mailtoSubject = encodeURIComponent(`[Portfolio Inquiry] ${subject}`);
        const mailtoBody = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
        const mailtoUrl = `mailto:${config.profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

        // Save inquiry locally for record
        try {
          const inquiries = JSON.parse(localStorage.getItem("portfolio_inquiries") || "[]");
          inquiries.push({ name, email, subject, message, timestamp: new Date().toISOString() });
          localStorage.setItem("portfolio_inquiries", JSON.stringify(inquiries));
        } catch (err) {}

        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `
            <span>Message Dispatched</span>
            <svg class="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/>
            </svg>
          `;
        }

        showFormAlert(`Thank you, ${name}! Your message has been prepared. Clicking below will open your email client directly if needed, or you can email directly to ${config.profile.email}.`, "success", mailtoUrl);
        window.showToast("Message processed successfully!", "success");

        contactForm.reset();
      }, 700);
    });
  }

  function showFormAlert(msg, type = "info", mailtoUrl = null) {
    if (!formStatus) return;
    formStatus.style.display = "block";

    if (type === "error") {
      formStatus.className = "p-4 rounded-lg bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm";
      formStatus.innerHTML = `
        <div class="flex items-center gap-2">
          <svg class="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
          <span>${msg}</span>
        </div>
      `;
    } else if (type === "success") {
      formStatus.className = "p-4 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-200 text-sm";
      let actionBtn = "";
      if (mailtoUrl) {
        actionBtn = `
          <div class="mt-2.5">
            <a href="${mailtoUrl}" class="inline-flex items-center gap-1.5 text-xs font-semibold text-white bg-emerald-600 hover:bg-emerald-500 px-3 py-1.5 rounded-md transition-colors">
              <svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
              Open in Email App
            </a>
          </div>
        `;
      }
      formStatus.innerHTML = `
        <div class="flex items-start gap-2">
          <svg class="w-4 h-4 flex-shrink-0 text-emerald-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"/></svg>
          <div>
            <p>${msg}</p>
            ${actionBtn}
          </div>
        </div>
      `;
    }
  }

  // --------------------------------------------------------------------------
  // 11. Dynamic Local Time & Copyright Year
  // --------------------------------------------------------------------------
  const copyrightYearEl = document.getElementById("copyright-year");
  if (copyrightYearEl) {
    copyrightYearEl.textContent = new Date().getFullYear();
  }

  const localTimeEl = document.getElementById("live-local-time");
  if (localTimeEl) {
    function updateLocalTime() {
      try {
        const now = new Date();
        const options = {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: true
        };
        const timeString = new Intl.DateTimeFormat("en-US", options).format(now);
        localTimeEl.textContent = `${timeString} IST`;
      } catch (e) {
        localTimeEl.textContent = "UTC +5:30";
      }
    }
    updateLocalTime();
    setInterval(updateLocalTime, 1000);
  }
});
