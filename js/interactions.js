/* Dynamic State Interactions */

// Data definitions
const PROJECTS = [
  {
    id: 1,
    title: "DistributedMQ",
    description: "High-throughput message queue built with Java & Kafka supporting 1M+ messages/sec with exactly-once delivery semantics.",
    tags: ["Java", "Kafka", "Spring Boot", "Redis"],
    color: "from-foreground/5 to-foreground/10",
    features: ["1M+ messages/sec throughput", "Exactly-once delivery", "Auto-scaling consumer groups", "Dead letter queue management"],
    architecture: "Built on Apache Kafka with custom partition strategies and consumer group management. Uses Redis for deduplication and offset tracking.",
    github: "https://github.com",
  },
  {
    id: 2,
    title: "NeuralSearch",
    description: "Semantic search engine powered by vector embeddings and FAISS, enabling natural language queries across millions of documents.",
    tags: ["Python", "FastAPI", "FAISS", "OpenAI"],
    color: "from-foreground/5 to-foreground/10",
    features: ["Sub-100ms query latency", "Semantic similarity ranking", "Multi-modal search", "Real-time indexing"],
    architecture: "FastAPI backend with FAISS vector store. Embeddings generated via OpenAI API with caching layer using Redis.",
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    id: 3,
    title: "CloudOrchestrator",
    description: "Infrastructure-as-Code platform with visual pipeline builder, supporting multi-cloud deployments with drift detection.",
    tags: ["Go", "Terraform", "AWS", "GCP"],
    color: "from-foreground/5 to-foreground/10",
    features: ["Multi-cloud support", "Visual pipeline builder", "Drift detection & remediation", "Cost estimation"],
    architecture: "Go microservices with Terraform backend. Uses WebSocket for real-time deployment status updates.",
    github: "https://github.com",
    demo: "https://demo.com",
  },
  {
    id: 4,
    title: "APIGateway Pro",
    description: "Production-grade API gateway with rate limiting, auth, circuit breakers, and observability built-in from day one.",
    tags: ["Java", "Spring Cloud", "Redis", "Prometheus"],
    color: "from-foreground/5 to-foreground/10",
    features: ["Dynamic rate limiting", "JWT/OAuth2 auth", "Circuit breaker pattern", "Distributed tracing"],
    architecture: "Spring Cloud Gateway with custom filters. Metrics exported to Prometheus with Grafana dashboards.",
    github: "https://github.com",
  },
  {
    id: 5,
    title: "MLPipeline",
    description: "End-to-end ML pipeline orchestrator with feature store, model registry, and A/B testing framework.",
    tags: ["Python", "MLflow", "Airflow", "Docker"],
    color: "from-foreground/5 to-foreground/10",
    features: ["Feature store management", "Automated model versioning", "A/B testing framework", "Drift monitoring"],
    architecture: "Apache Airflow for orchestration, MLflow for experiment tracking. Feature store backed by PostgreSQL and Redis.",
    demo: "https://demo.com",
  },
  {
    id: 6,
    title: "QueryOptimizer",
    description: "Intelligent SQL query optimizer that analyzes execution plans and suggests indexes, rewrites, and caching strategies.",
    tags: ["Python", "PostgreSQL", "MySQL", "FastAPI"],
    color: "from-foreground/5 to-foreground/10",
    features: ["Query plan analysis", "Index recommendations", "Automatic query rewriting", "Performance benchmarking"],
    architecture: "Parses query execution plans using EXPLAIN output. Applies heuristics and ML models to suggest optimizations.",
    github: "https://github.com",
    demo: "https://demo.com",
  },
];

const SKILL_GROUPS = [
  {
    category: "Backend",
    skills: [
      { name: "Java / Spring Boot", level: 95 },
      { name: "Python / FastAPI", level: 90 },
      { name: "Node.js", level: 80 },
      { name: "Go", level: 70 },
    ],
  },
  {
    category: "Frontend",
    skills: [
      { name: "React / TypeScript", level: 88 },
      { name: "Next.js", level: 82 },
      { name: "Tailwind CSS", level: 92 },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "PostgreSQL / MySQL", level: 92 },
      { name: "Redis", level: 88 },
      { name: "MongoDB", level: 75 },
      { name: "Elasticsearch", level: 72 },
    ],
  },
  {
    category: "DevOps / Cloud",
    skills: [
      { name: "Docker / Kubernetes", level: 85 },
      { name: "AWS", level: 83 },
      { name: "CI/CD (GitHub Actions)", level: 88 },
      { name: "Terraform", level: 70 },
    ],
  },
  {
    category: "AI / ML",
    skills: [
      { name: "LangChain / LLM APIs", level: 80 },
      { name: "Vector DBs / FAISS", level: 75 },
      { name: "MLflow / Pipelines", level: 72 },
    ],
  },
];

const TERMINAL_RESPONSES = {
  help: ["Available commands:", "  about     — About me", "  projects  — List projects", "  skills    — Tech stack", "  contact   — Contact info", "  github    — Open GitHub", "  clear     — Clear terminal"],
  about: ["Alex — Full Stack Engineer", "5+ years building scalable backend systems", "Passionate about System Design, AI, and DevEx"],
  projects: ["→ DistributedMQ    [Java, Kafka]", "→ NeuralSearch     [Python, FAISS]", "→ CloudOrchestrator [Go, Terraform]", "→ APIGateway Pro   [Java, Spring]", "→ MLPipeline       [Python, MLflow]"],
  skills: ["Backend:  Java, Python, Go, Spring Boot", "Frontend: React, TypeScript, Next.js", "DB:       PostgreSQL, Redis, MongoDB", "Cloud:    AWS, GCP, Docker, K8s", "AI/ML:    LangChain, FAISS, MLflow"],
  contact: ["Email:    alex@example.com", "GitHub:   github.com/alex", "LinkedIn: linkedin.com/in/alex"],
  github: ["Opening GitHub..."],
  clear: [],
};

// 1. Theme Configuration
export function initTheme() {
  const toggleBtn = document.querySelector('.theme-toggle');
  const root = document.documentElement;

  const getTheme = () => {
    return localStorage.getItem('portfolio-theme') || 'dark';
  };

  const setTheme = (theme) => {
    root.classList.add('theme-transition');
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('portfolio-theme', theme);
    setTimeout(() => root.classList.remove('theme-transition'), 500);
  };

  // Set initial theme
  setTheme(getTheme());

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      const newTheme = root.classList.contains('dark') ? 'light' : 'dark';
      setTheme(newTheme);
    });
  }
}

// 2. 3D Card Tilt Hover effect
export function initCardTilt() {
  const cards = document.querySelectorAll('.tilt-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8; // Max tilt rotation angle 8deg
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
      
      card.style.transform = `rotateX(${y}deg) rotateY(${x}deg)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'rotateX(0deg) rotateY(0deg)';
    });
  });
}

// 3. Projects Details Modal
export function initProjectsModal() {
  const modalBackdrop = document.querySelector('.modal-backdrop');
  const modalWindow = document.querySelector('.modal-window');
  const projectCards = document.querySelectorAll('.project-card[data-id]');
  const closeBtn = document.querySelector('.modal-close-btn');

  const openModal = (id) => {
    const project = PROJECTS.find(p => p.id === parseInt(id));
    if (!project) return;

    // Populate modal contents
    document.querySelector('.modal-title').textContent = project.title;
    document.querySelector('.modal-desc').textContent = project.description;

    // Tags list
    const tagsWrapper = document.getElementById('modal-tags');
    tagsWrapper.innerHTML = '';
    project.tags.forEach(tag => {
      const tagEl = document.createElement('span');
      tagEl.className = 'tag';
      tagEl.textContent = tag;
      tagsWrapper.appendChild(tagEl);
    });

    // Features list
    const featuresWrapper = document.getElementById('modal-features');
    featuresWrapper.innerHTML = '';
    project.features.forEach(feat => {
      const li = document.createElement('li');
      li.className = 'modal-feature-item';
      li.innerHTML = `<span class="modal-feature-bullet"></span>${feat}`;
      featuresWrapper.appendChild(li);
    });

    // Architecture details box
    document.getElementById('modal-architecture').textContent = project.architecture;

    // Modal Links
    const linksWrapper = document.getElementById('modal-links');
    linksWrapper.innerHTML = '';
    if (project.github) {
      linksWrapper.innerHTML += `
        <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="modal-link-btn modal-link-btn--outline">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>
          View on GitHub
        </a>
      `;
    }
    if (project.demo) {
      linksWrapper.innerHTML += `
        <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="modal-link-btn modal-link-btn--primary">
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
          Live Demo
        </a>
      `;
    }

    modalBackdrop.classList.add('open');
    document.body.style.overflow = 'hidden'; // Lock background scroll
  };

  const closeModal = () => {
    modalBackdrop.classList.remove('open');
    document.body.style.overflow = '';
  };

  projectCards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.getAttribute('data-id');
      openModal(id);
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener('click', (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modalBackdrop.classList.contains('open')) {
      closeModal();
    }
  });
}

// 4. Skills Tabs
export function initSkillsTabs() {
  const tabsContainer = document.getElementById('skills-tab-container');
  const detailsCard = document.getElementById('skills-details-card');

  if (!tabsContainer || !detailsCard) return;

  const renderSkills = (tabIndex) => {
    const group = SKILL_GROUPS[tabIndex];
    
    // Update card header title
    detailsCard.querySelector('.skills-card-title').textContent = group.category;
    
    // Update skill bars list
    const listWrapper = detailsCard.querySelector('.skill-list');
    listWrapper.innerHTML = '';

    group.skills.forEach((skill, idx) => {
      const item = document.createElement('div');
      item.className = 'skill-item';
      item.innerHTML = `
        <div class="skill-item-info">
          <span class="skill-name">${skill.name}</span>
          <span class="skill-percent">${skill.level}%</span>
        </div>
        <div class="skill-track">
          <div class="skill-bar" style="width: 0%"></div>
        </div>
      `;
      listWrapper.appendChild(item);

      // Trigger width animation on next frame
      setTimeout(() => {
        const bar = item.querySelector('.skill-bar');
        if (bar) bar.style.width = `${skill.level}%`;
      }, 50 + idx * 50);
    });
  };

  // Render initial skills tab
  renderSkills(0);

  // Bind tab click handlers
  const tabButtons = tabsContainer.querySelectorAll('.skills-tab-btn');
  tabButtons.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      tabButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderSkills(idx);
    });
  });
}

// 5. Retro Terminal Mode
export function initTerminalMode() {
  const badgeBtn = document.querySelector('.terminal-badge-btn');
  const win = document.querySelector('.terminal-window');
  const closeBtn = document.querySelector('.terminal-dot-btn--close');
  const logs = document.querySelector('.terminal-logs');
  const input = document.querySelector('.terminal-input');
  
  if (!win || !input) return;

  let history = [];
  let historyIdx = -1;

  const toggle = () => {
    const isOpen = win.classList.toggle('open');
    if (isOpen) {
      if (badgeBtn) badgeBtn.style.display = 'none';
      setTimeout(() => input.focus(), 150);
      logs.scrollTop = logs.scrollHeight;
    } else {
      if (badgeBtn) badgeBtn.style.display = 'flex';
    }
  };

  if (badgeBtn) badgeBtn.addEventListener('click', toggle);
  if (closeBtn) closeBtn.addEventListener('click', toggle);

  // Listen to keyboard 't' outside inputs, and ESC to close
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && win.classList.contains('open')) {
      toggle();
    }
    if ((e.key === 't' || e.key === 'T') && !win.classList.contains('open')) {
      // Don't trigger if focus is inside input/textarea
      const tag = document.activeElement.tagName.toLowerCase();
      if (tag !== 'input' && tag !== 'textarea') {
        e.preventDefault();
        toggle();
      }
    }
  });

  const appendLine = (text, type = 'out') => {
    const div = document.createElement('div');
    div.className = `terminal-line--${type}`;
    div.textContent = text;
    logs.appendChild(div);
    logs.scrollTop = logs.scrollHeight;
  };

  const runCommand = (cmdText) => {
    const cleanCmd = cmdText.trim().toLowerCase();
    if (!cleanCmd) return;

    // Add to history
    history.unshift(cleanCmd);
    historyIdx = -1;

    // Render command input in logs
    appendLine(`$ ${cmdText}`, 'cmd');

    if (cleanCmd === 'clear') {
      logs.innerHTML = '';
      appendLine("Terminal cleared.", "info");
      return;
    }

    if (cleanCmd === 'github') {
      appendLine("Opening GitHub...", "out");
      window.open("https://github.com", "_blank");
      return;
    }

    const res = TERMINAL_RESPONSES[cleanCmd] || [`Command not found: ${cleanCmd}. Type 'help' for options.`];
    res.forEach(line => {
      appendLine(line, 'out');
    });
  };

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const val = input.value;
      runCommand(val);
      input.value = '';
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (history.length > 0) {
        historyIdx = Math.min(historyIdx + 1, history.length - 1);
        input.value = history[historyIdx];
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      historyIdx = Math.max(historyIdx - 1, -1);
      input.value = historyIdx === -1 ? '' : history[historyIdx];
    }
  });
}

// 6. Command Palette Control
export function initCommandPalette() {
  const backdrop = document.querySelector('.cmd-palette-backdrop');
  const win = document.querySelector('.cmd-palette-window');
  const searchInput = document.querySelector('.cmd-palette-input');
  const itemsContainer = document.getElementById('cmd-items-list');
  const badgeBtn = document.querySelector('.cmd-badge');

  if (!backdrop || !searchInput || !itemsContainer) return;

  const COMMANDS = [
    { id: "home", label: "Go to Home", icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>`, action: () => scrollTo('#hero'), category: "Navigate" },
    { id: "projects", label: "Go to Projects", icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>`, action: () => scrollTo('#projects'), category: "Navigate" },
    { id: "skills", label: "Go to Skills", icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>`, action: () => scrollTo('#skills'), category: "Navigate" },
    { id: "experience", label: "Go to Experience", icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>`, action: () => scrollTo('#timeline'), category: "Navigate" },
    { id: "contact", label: "Go to Contact", icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path></svg>`, action: () => scrollTo('#contact'), category: "Navigate" },
    { id: "github", label: "Open GitHub", icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path><path d="M9 18c-4.51 2-5-2-7-2"></path></svg>`, action: () => window.open("https://github.com", "_blank"), category: "Links" },
    { id: "linkedin", label: "Open LinkedIn", icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>`, action: () => window.open("https://linkedin.com", "_blank"), category: "Links" },
    { id: "resume", label: "Download Resume", icon: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`, action: () => alert("Downloading resume..."), category: "Actions" },
  ];

  let selectedIdx = 0;
  let filteredCommands = [...COMMANDS];

  const scrollTo = (id) => {
    const el = document.querySelector(id);
    if (el) {
      const headerOffset = document.querySelector('.header-nav').offsetHeight;
      const elementPosition = el.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
    close();
  };

  const open = () => {
    backdrop.classList.add('open');
    searchInput.value = '';
    selectedIdx = 0;
    filter('');
    setTimeout(() => searchInput.focus(), 50);
  };

  const close = () => {
    backdrop.classList.remove('open');
  };

  const filter = (query) => {
    const q = query.toLowerCase().trim();
    filteredCommands = COMMANDS.filter(c => c.label.toLowerCase().includes(q));
    render();
  };

  const render = () => {
    itemsContainer.innerHTML = '';
    
    // Group commands by category
    const categories = [...new Set(filteredCommands.map(c => c.category))];
    
    categories.forEach(cat => {
      const catDiv = document.createElement('div');
      catDiv.className = 'cmd-palette-category';
      catDiv.textContent = cat;
      itemsContainer.appendChild(catDiv);

      const catItems = filteredCommands.filter(c => c.category === cat);
      catItems.forEach(cmd => {
        const globalIdx = filteredCommands.indexOf(cmd);
        const btn = document.createElement('button');
        btn.className = `cmd-palette-item ${globalIdx === selectedIdx ? 'selected' : ''}`;
        btn.innerHTML = `
          ${cmd.icon}
          <span class="cmd-palette-item-text">${cmd.label}</span>
          <span class="cmd-palette-item-arrow">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
          </span>
        `;
        
        btn.addEventListener('click', () => {
          cmd.action();
        });

        btn.addEventListener('mouseenter', () => {
          selectedIdx = globalIdx;
          updateSelection();
        });

        itemsContainer.appendChild(btn);
      });
    });
  };

  const updateSelection = () => {
    const btns = itemsContainer.querySelectorAll('.cmd-palette-item');
    btns.forEach((btn, idx) => {
      if (idx === selectedIdx) {
        btn.classList.add('selected');
        btn.scrollIntoView({ block: 'nearest' });
      } else {
        btn.classList.remove('selected');
      }
    });
  };

  // Keyboard navigation on list items
  const handleKeydown = (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % filteredCommands.length;
      updateSelection();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + filteredCommands.length) % filteredCommands.length;
      updateSelection();
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredCommands[selectedIdx]) {
        filteredCommands[selectedIdx].action();
      }
    }
  };

  searchInput.addEventListener('input', (e) => {
    selectedIdx = 0;
    filter(e.target.value);
  });

  searchInput.addEventListener('keydown', handleKeydown);

  // Global key bindings Ctrl+K or Cmd+K
  window.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
      e.preventDefault();
      if (backdrop.classList.contains('open')) {
        close();
      } else {
        open();
      }
    }
  });

  if (badgeBtn) badgeBtn.addEventListener('click', open);
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) close();
  });
}
